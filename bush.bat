@echo off
set /p com="Commit message = "
git add .
git commit -m "%com%"
git branch -M main
git push -u origin main
pause