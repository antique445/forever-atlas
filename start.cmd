@echo off
rem Starts the site on this computer and opens it in the browser
cd /d "%~dp0"
start "" http://localhost:4173
node serve.js
pause
