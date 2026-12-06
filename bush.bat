
@echo off
title Git Auto Commit and Push
color 0B

echo.
echo =====================================
echo       GIT AUTO COMMIT AND PUSH
echo =====================================
echo.

:: Verifier le depot Git
git rev-parse --is-inside-work-tree >nul 2>&1

if errorlevel 1 (
    echo ERREUR : Ce dossier n'est pas un depot Git.
    pause
    exit /b 1
)

:: Verifier les modifications
git status --short

echo.
set /p com="Commit message : "

:: Verifier le message
if "%com%"=="" (
    echo ERREUR : Le message est obligatoire.
    pause
    exit /b 1
)

:: Ajouter les fichiers
echo.
echo [1/3] Ajout des fichiers...
git add .

if errorlevel 1 goto error

:: Verifier s'il y a des changements
git diff --cached --quiet

if not errorlevel 1 (
    echo.
    echo Aucun changement a enregistrer.
    pause
    exit /b 0
)

:: Creer le commit
echo.
echo [2/3] Creation du commit...
git commit -m "%com%"

if errorlevel 1 goto error

:: Envoyer vers GitHub
echo.
echo [3/3] Envoi vers GitHub...
git push

if errorlevel 1 goto error

echo.
echo =====================================
echo       OPERATION REUSSIE !
echo =====================================
echo.
pause
exit /b 0

:error
echo.
echo =====================================
echo          UNE ERREUR EST SURVENUE
echo =====================================
echo Verifiez le message affiche par Git.
echo.
pause
exit /b 1
