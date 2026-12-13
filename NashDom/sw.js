/* Only operates on one text deliberately supplied by the user. No original text in the result. */
function readNotice(raw){
 const s=String(raw).normalize('NFKC').replace(/[\u200B-\u200F\uFEFF]/g,'').replace(/\s+/g,' ').replace(/−/g,'-').trim();
 if(!s||s.length>1200)return {error:'one'};
 if(/код|парол|подтвер|никому|не сообщ|вход в|авторизац|секрет|однораз|(?:^|[^a-z])(?:otp|pin|cvc|cvv|code|password|passcode|пин)(?![a-zа-я])|https?:|www\.|(?:\d[ -]?){13,19}/i.test(s))return {error:'sensitive'};
 if(/отклон|отказ|не выполн|не прош|недостаточно|отмен|ошибк|заблокир|ожидан|неуспеш|запрос на|оплатите|ожидает|заявк/i.test(s))return {error:'failed'};
 let front=s.split(/(?:баланс|доступн|остаток|осталось|лимит|balance|available)/i)[0].trim();
 if(/покупк|перевод|оплат|зачисл|поступл|списан/i.test(s.slice(front.length)))return {error:'one'};
 let amounts=[...front.matchAll(/(?<![\d.,*+\-])([+-]?\s*(?:\d{1,3}(?: \d{3})+|\d{1,9})(?:[,.]\d{1,2})?)\s*(?:₽|руб(?:ля|лей|ль)?\.?|р\.?|rub|rur)(?![a-zа-яё])/gi)];
 if(amounts.length!==1||/usd|eur|[$€]|доллар|евро/i.test(front))return {error:'amount'};
 let token=amounts[0][1].trim(),n=Math.round(Math.abs(Number(token.replace(/\s+/g,'').replace(',','.')))*100);
 if(!Number.isSafeInteger(n)||n<1||n>99999999999)return {error:'amount'};
 let bankId=[/псб|промсвязь|(?:^|\W)psb/i,/сбер|sber/i,/(?:ozon|озон)\s*(?:банк|bank)/i,/втб|vtb/i].findIndex(x=>x.test(s));
 let bank=['ПСБ','СберБанк','Ozon Банк','ВТБ'][bankId]||'';
 let income=/зачисл|пополн|поступл|зарплат|аванс|возврат|получен|начислен|приход/i.test(front);
 let cost=/покупк|оплат|списан|расход|сняти|плат[её]ж|покупка|перев[её]л|вы отправили/i.test(front);
 let transfer=/перевод|между своими|сбп/i.test(front);
 if(!income&&!cost&&!transfer&&!/^[+-]/.test(token))return {error:'type'};
 let direction=transfer||income&&cost||cost&&token.startsWith('+')||income&&token.startsWith('-')?'':income||token.startsWith('+')?'income':'cost';
 let merchant=[[/магнит|magnit/i,'Магнит','Продукты'],[/пят[её]роч|pyateroch/i,'Пятёрочка','Продукты'],[/перекр[её]ст|perekrest/i,'Перекрёсток','Продукты'],[/вкусвилл|vkusvill/i,'ВкусВилл','Продукты'],[/аптек|apteka/i,'Аптека','Здоровье'],[/яндекс.?такси|yandex.?taxi|яндекс.?go/i,'Такси','Транспорт'],[/жкх|мособлеирц/i,'ЖКХ','ЖКХ'],[/подписк|яндекс плюс/i,'Подписка','Подписки'],[/аренд/i,'Аренда','Квартира']].find(([re])=>re.test(front));
 let title=transfer?'Перевод':/возврат/i.test(front)?'Возврат':/зарплат/i.test(front)?'Зарплата':/аванс/i.test(front)?'Аванс':merchant?.[1]||(direction==='income'?'Поступление':direction==='cost'?'Покупка':'Операция');
 let date='',d=front.match(/(?:^|\s)(\d{1,2})[./](\d{1,2})[./](\d{4})(?!\d)/);
 if(d){date=d[3]+'-'+d[2].padStart(2,'0')+'-'+d[1].padStart(2,'0');let t=new Date(date+'T12:00Z');if(!Number.isFinite(t.getTime())||t.toISOString().slice(0,10)!==date||date<'1900-01-01'||date>'2200-12-31')return {error:'date'}}
 return {cents:n,bank,title,date,direction,cat:merchant?.[2]||'Другое'}
}
self.addEventListener('install',event=>event.waitUntil(self.skipWaiting()));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{
 let req=event.request,u=new URL(req.url);
 if(req.method!=='POST'||u.origin!==self.location.origin||u.pathname!=='/share'||req.mode!=='navigate')return;
 event.respondWith((async()=>{
  let draft={error:'one'};
  try{
   let fd=await req.formData(),title=String(fd.get('title')||''),text=String(fd.get('text')||'');
   draft=readNotice(title===text?text:title+' '+text);
  }catch{}
  try{
   const r=await fetch('/',{cache:'no-store'});
   if(!r.ok)throw Error();
   let page=await r.text(),headers=new Headers(r.headers);
   headers.delete('content-encoding');headers.delete('content-length');
   return new Response(page.replace('<head>','<head><meta name="incoming" content="'+encodeURIComponent(JSON.stringify(draft))+'">'),{headers});
  }catch{return new Response('Нет связи с «Нашим домом». Проверьте подключение и повторите отправку.',{headers:{'Content-Type':'text/plain; charset=utf-8'}})}
 })())
});
