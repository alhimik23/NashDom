@echo off
chcp 65001 >nul
cd /d "%~dp0"
py -3 -c "import sys; assert sys.version_info >= (3,10)" >nul 2>nul
if not errorlevel 1 (
  py -3 -X utf8 server.py
  goto end
)
python -c "import sys; assert sys.version_info >= (3,10)" >nul 2>nul
if not errorlevel 1 (
  python -X utf8 server.py
  goto end
)
echo Установите Python 3.10 или новее с python.org и снова откройте Start.cmd
:end
pause
