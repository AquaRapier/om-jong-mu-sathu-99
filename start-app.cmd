@echo off
setlocal
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 goto node_missing

start "OM JONG MU local server" /min node "%~dp0server.mjs"
timeout /t 2 /nobreak >nul
start "" "http://127.0.0.1:4173"
exit /b 0

:node_missing
echo Node.js is required to run this local app.
echo Install Node.js 20 or newer, then double-click this file again.
pause
exit /b 1
