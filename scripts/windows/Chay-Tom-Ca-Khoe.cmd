@echo off
setlocal
chcp 65001 >nul
cd /d "%~dp0"
"runtime\node.exe" "scripts\chay-noi-bo.js" --windows
if errorlevel 1 pause
