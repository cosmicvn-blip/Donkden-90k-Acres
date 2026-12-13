@echo off
chcp 65001 >nul
title Donkden 90k Acres - Tactical Codex
cd /d "%~dp0"

echo ========================================================
echo   Donkden 90k Acres - Ninety Thousand Acres Tactical Codex
echo ========================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is not installed or not in PATH.
  echo Please install Node.js 18+ from https://nodejs.org/
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [1/2] Installing dependencies ^(first run only^)...
  call npm.cmd install
  if errorlevel 1 (
    echo [ERROR] npm install failed.
    pause
    exit /b 1
  )
)

if not exist "dist\index.html" (
  echo [2/2] Building production bundle...
  call npm.cmd run build
  if errorlevel 1 (
    echo [ERROR] Build failed.
    pause
    exit /b 1
  )
)

echo.
echo Starting local server and opening browser...
echo Close this window or press Ctrl+C to stop the app.
echo.
call ".\node_modules\.bin\vite.cmd" preview --host 127.0.0.1 --port 4173 --open
if errorlevel 1 (
  echo [ERROR] Failed to start server.
  pause
)
