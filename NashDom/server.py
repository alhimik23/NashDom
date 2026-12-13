"""Private household server. Run with Python 3.10+ from the extracted directory."""
from pathlib import Path
from http.server import BaseHTTPRequestHandler,ThreadingHTTPServer
import json, csv, io, secrets, sqlite3, hashlib, webbrowser, re, datetime, zipfile
import xml.etree.ElementTree as ET
from contextlib import closing
from urllib.parse import urlsplit, parse_qs

ROOT=Path(__file__).resolve().parent
PORT=8877
TOKEN=secrets.token_urlsafe(15)
BANKS={'PSB':'ПСБ','Sber':'СберБанк','Ozon':'Ozon Банк','VTB':'ВТБ'}
MAX=5_000_000

def db():
    return sqlite3.connect(ROOT/'family.sqlite3',timeout=6)

def init():
    for bank in BANKS:
        (ROOT/'Inbox'/bank).mkdir(parents=True,exist_ok=True)
    with closing(db()) as con,con:
        con.execute('CREATE TABLE IF NOT EXISTS state (id INTEGER PRIMARY KEY, rev INTEGER, body TEXT)')
        con.execute("""INSERT OR IGNORE INTO state VALUES(1,1,'{"version":1,"items":[]}')""")
        con.execute('CREATE TABLE IF NOT EXISTS photos (id TEXT PRIMARY KEY, mime TEXT NOT NULL, body BLOB NOT NULL)')
        con.execute('CREATE TABLE IF NOT EXISTS processed (token TEXT PRIMARY KEY)')

def available(con):
    done={x[0] for x in con.execute('SELECT token FROM processed')}
    for code,bank in BANKS.items():
        folder=ROOT/'Inbox'/code
        for p in sorted(folder.glob('*')):
            if p.suffix.lower() not in ('.csv','.xlsx') or p.name.startswith(('~','.')):continue
            try:
                if p.is_symlink() or not p.is_file() or p.resolve().parent!=folder or p.stat().st_size>MAX:continue
                raw=p.read_bytes()
                token=hashlib.sha256(code.encode()+raw).hexdigest()
                if token not in done:
                    done.add(token)
                    yield {'token':token,'bank':bank,'name':bank+' · '+p.name},p,raw
            except OSError:continue

def sheet(raw):
    # First worksheet only. Ignore formulas, external links and macros.
    with zipfile.ZipFile(io.BytesIO(raw)) as z:
        if sum(x.file_size for x in z.infolist())>24_000_000:raise ValueError()
        def xml(name):
            body=z.read(name)
            if b'<!' in body or b'\x00' in body:raise ValueError()
            return ET.fromstring(body)
        def txt(node):
            return ''.join(t.text or '' for t in node.iterfind('.//{*}t'))
        strings=[txt(v) for v in xml('xl/sharedStrings.xml')] if 'xl/sharedStrings.xml' in z.namelist() else []
        rows=[]
        for row in xml('xl/worksheets/sheet1.xml').iterfind('.//{*}row'):
            values=[]
            for cell in row.findall('{*}c'):
                idx=0
                for c in re.match('[A-Z]+',cell.get('r',''))[0]:idx=idx*26+ord(c)-64
                if idx>120:continue
                while len(values)<idx:values.append('')
                t=cell.get('t')
                value=cell.findtext('{*}v') or ''
                if cell.find('{*}f') is not None:value=''
                elif t=='s':value=strings[int(value)]
                elif t=='inlineStr':value=txt(cell)
                values[idx-1]=value.strip()
            if any(values):rows.append(values)
            if len(rows)>5000:raise ValueError()
        if 'xl/workbook.xml' in z.namelist():
            prop=xml('xl/workbook.xml').find('{*}workbookPr')
            if prop is not None and prop.get('date1904') in ('1','true'):raise ValueError()
        dates=set()
        for row in rows:
            for i,v in enumerate(row):
                if v.lower().startswith(('дата','date')):dates.add(i)
                elif i in dates and re.fullmatch(r'\d{5}(?:\.\d+)?',v):
                    dt=datetime.datetime(1899,12,30)+datetime.timedelta(days=float(v))
                    row[i]=dt.isoformat(timespec='seconds')
        return rows

def decode(raw,is_excel):
    if is_excel:return sheet(raw)
    try:text=raw.decode('utf-8-sig')
    except UnicodeError:text=raw.decode('cp1251')
    header=next((x for x in text.splitlines() if re.search('дата|date',x,re.I)),'')
    sep=max(';\t,',key=header.count)
    return [[c.strip() for c in row] for row in csv.reader(io.StringIO(text),delimiter=sep,strict=True) if any(row)]

def valid(data):
    if not isinstance(data,dict) or data.get('version')!=1 or not isinstance(data.get('items'),list):return False
    ids=set()
    for x in data['items']:
        if not isinstance(x,dict) or x.get('k') not in ('task','cost','sub','idea','buy','person','income','bill'):return False
        if not isinstance(x.get('title'),str) or not x['title'].strip() or len(x['title'])>2000:return False
        if not re.fullmatch('[-a-f0-9]{36}',x.get('id','')) or x['id'] in ids:return False
        ids.add(x['id'])
        if x['k'] in ('task','cost','income','sub','bill'):
            if datetime.date.fromisoformat(x['date']).isoformat()!=x['date']:return False
        if x['k'] in ('cost','income','sub','bill') and not (type(x.get('cents')) is int and 0<x['cents']<100_000_000_000):return False
    return True

def image_mime(raw):
    if raw.startswith(b'\xff\xd8\xff'):return 'image/jpeg'
    if raw.startswith(b'\x89PNG\r\n\x1a\n'):return 'image/png'
    if raw.startswith(b'RIFF') and raw[8:12]==b'WEBP':return 'image/webp'
    return None

def photo_list(con):
    return [x[0] for x in con.execute('SELECT id FROM photos ORDER BY rowid DESC')]

def album(self,path,con):
    if path=='/photos' and self.command=='GET':return self.reply(200,{'ids':photo_list(con)})
    if path=='/photos' and self.command=='POST':
        size=int(self.headers.get('Content-Length',0))
        if not (0<size<=12_000_000):return self.reply(413,{'error':'Фото должно быть до 12 МБ.'})
        raw=self.rfile.read(size)
        mime=image_mime(raw)
        if not mime or size!=len(raw):return self.reply(400,{'error':'Допустимы JPG, PNG или WebP.'})
        key=hashlib.sha256(raw).hexdigest()
        con.execute('BEGIN IMMEDIATE')
        if len(photo_list(con))>=40:return self.reply(409,{'error':'В альбоме уже 40 фото.'})
        con.execute('INSERT OR IGNORE INTO photos VALUES(?,?,?)',(key,mime,raw))
        con.commit()
        return self.reply(200,{'ids':photo_list(con)})
    if re.fullmatch(r'/photos/[a-f0-9]{64}',path) and self.command=='GET':
        row=con.execute('SELECT mime,body FROM photos WHERE id=?',(path[8:],)).fetchone()
        if row:return self.reply(200,row[1],row[0])
    if re.fullmatch(r'/photos/[a-f0-9]{64}/remove',path) and self.command=='POST':
        con.execute('DELETE FROM photos WHERE id=?',(path[8:-7],))
        con.commit()
        return self.reply(200,{'ids':photo_list(con)})
    return self.reply(404,{'error':'Фотография не найдена.'})


class Handler(BaseHTTPRequestHandler):
    def log_message(self,*args):pass
    def reply(self,status,data,mime=None):
        html=isinstance(data,bytes)
        out=data if html else json.dumps(data,ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header('Content-Type',mime or (('text/html' if html else 'application/json')+'; charset=utf-8'))
        self.send_header('Cache-Control','no-store')
        self.send_header('X-Content-Type-Options','nosniff')
        self.send_header('Referrer-Policy','no-referrer')
        self.send_header('Content-Security-Policy',"default-src 'self'; frame-ancestors 'none'; script-src 'unsafe-inline' 'self'; worker-src 'self'; manifest-src 'self'; style-src 'unsafe-inline'; connect-src 'self' https://api.open-meteo.com; img-src 'self' data: blob:; font-src data:; object-src 'none'; base-uri 'none'; form-action 'none'")
        self.send_header('Content-Length',str(len(out)))
        self.end_headers()
        self.wfile.write(out)
    def handle_app(self):
        u=urlsplit(self.path)
        host=self.headers.get('Host','').lower()
        if host not in (f'127.0.0.1:{PORT}',f'localhost:{PORT}') and not re.fullmatch(r'[a-z0-9.-]+\.ts\.net(:443)?',host):
            return self.reply(403,{})
        resources={'/manifest.webmanifest':'application/manifest+json','/sw.js':'text/javascript; charset=utf-8','/icon192.png':'image/png','/icon512.png':'image/png'}
        if self.command=='GET' and u.path in resources:
            return self.reply(200,(ROOT/u.path[1:]).read_bytes(),resources[u.path])
        if u.path=='/share' and self.command=='POST':
            # No parsing or recording of share payloads on the server.
            self.send_response(303)
            self.send_header('Location','/?manual=1')
            self.end_headers()
            return
        if u.path in ('/','/share') and self.command=='GET':
            page=(ROOT/'NashDom.html').read_bytes().replace(b'<head>',b'<head><meta name="family-server"><link rel="manifest" href="/manifest.webmanifest"><meta name="theme-color" content="#006963"><link rel="icon" href="/icon192.png">',1)
            return self.reply(200,page)
        if not secrets.compare_digest(self.headers.get('X-Family-Key','').encode(),TOKEN.encode()):return self.reply(401,{})
        with closing(db()) as con,con:
            if u.path.startswith('/photos'):return album(self,u.path,con)
            if self.command=='GET':
                if u.path=='/state':
                    rev,body=con.execute('SELECT rev,body FROM state WHERE id=1').fetchone()
                    msg={'rev':rev,'photos':photo_list(con),'inbox':[item for item,_,_ in available(con)]}
                    if parse_qs(u.query).get('rev')!=[str(rev)]:msg['data']=json.loads(body)
                    return self.reply(200,msg)
                if u.path.startswith('/read/'):
                    for item,p,raw in available(con):
                        if u.path=='/read/'+item['token']:
                            return self.reply(200,{'rows':decode(raw,p.suffix.lower()=='.xlsx')})
            elif self.command=='POST':
                n=int(self.headers.get('Content-Length','0'))
                if n<=0 or n>MAX:return self.reply(413,{'error':'Размер запроса должен быть до 5 МБ.'})
                raw=self.rfile.read(n)
                if u.path=='/xlsx':return self.reply(200,{'rows':sheet(raw)})
                if u.path=='/state':
                    payload=json.loads(raw)
                    if not valid(payload['data']):return self.reply(400,{'error':'Ошибка в данных.'})
                    result=con.execute('UPDATE state SET body=?,rev=rev+1 WHERE id=1 AND rev=?',(json.dumps(payload['data'],ensure_ascii=False,separators=(',',':')),payload['rev']))
                    if not result.rowcount:return self.reply(409,{})
                    if payload.get('receipt'):
                        con.execute('INSERT OR IGNORE INTO processed VALUES (?)',(payload['receipt'],))
                    con.commit()
                    return self.reply(200,{'rev':payload['rev']+1})
        return self.reply(404,{'error':'Запись или файл не найдены.'})
    def do_GET(self):
        try:self.handle_app()
        except (BrokenPipeError,ConnectionResetError):pass
        except Exception:self.reply(400,{'error':'Не удалось обработать файл или сохранить данные. Проверьте формат и доступ к папке.'})
    do_POST=do_GET

if __name__=='__main__':
    init()
    with ThreadingHTTPServer(('127.0.0.1',PORT),Handler) as server:
        url=f'http://127.0.0.1:{PORT}/'
        print('Наш дом 0.4.0    ',url,'\nКод входа:',TOKEN,'\nОставьте окно открытым. Для остановки нажмите Ctrl+C.')
        webbrowser.open(url)
        try:server.serve_forever()
        except KeyboardInterrupt:pass
