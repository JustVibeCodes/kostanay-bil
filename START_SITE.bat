@echo off
chcp 65001 >nul
title Kostanay BIL Website Launcher
cd /d "%~dp0"

where python >nul 2>nul
if %errorlevel%==0 (
  echo Starting Kostanay BIL local web server on http://localhost:8090 ...
  start "" "http://localhost:8090/index.html"
  python -m http.server 8090
) else (
  echo Opening index.html directly in your default browser ...
  start "" "%~dp0index.html"
)
