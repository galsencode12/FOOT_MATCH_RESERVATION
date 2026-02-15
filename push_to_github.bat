@echo off
echo Initialization du repository Git...
git init
git add .
git commit -m "Initial commit: Application de reservation de terrain de foot"
git branch -M main
git remote add origin https://github.com/galsencode12/FOOT_MATCH_RESERVATION.git
echo.
echo Pushing to GitHub...
git push -u origin main
echo.
echo Termine!
pause
