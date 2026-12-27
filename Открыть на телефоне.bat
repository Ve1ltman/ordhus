@echo off
chcp 65001 >nul
cd /d "%~dp0"
where node >nul 2>nul || (echo Нужен Node.js: https://nodejs.org & pause & exit /b)
echo Не закрывай это окно, пока занимаешься на телефоне.
node tools\server.js --lan
pause
