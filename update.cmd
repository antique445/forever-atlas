@echo off
rem Sends your changes to GitHub: add, commit, pull, push
cd /d "%~dp0"
rem the calm look is made from style.css and guide.css
where node >nul 2>nul && node look\calm.mjs
git add -A
git diff --cached --quiet && echo Nothing changed since the last update. && goto push
git status --short
echo.
set "MSG="
set /p "MSG=What did you change? "
if not defined MSG set "MSG=Update site"
git commit -m "%MSG%" || goto fail
:push
git pull --rebase || goto fail
git push || goto fail
echo.
echo Done. Your changes are on GitHub.
pause
exit /b 0
:fail
echo.
echo Something went wrong. Read the message above. Nothing was lost.
pause
exit /b 1
