@echo off
chcp 65001 >nul
rem Try the phone version on this computer: opens http://localhost:8080 (the phone install needs the online link, see GUIDE.md)
cd /d "%~dp0"
start "" http://localhost:8080/
python -m http.server 8080
