@echo off
chcp 65001 >nul
title Deploy Donkden Tracker Worker (Cloudflare)
cd /d "%~dp0tracker-worker"

echo ==============================================================
echo   Donkden 90k Acres - Cloudflare IP Tracker Setup ^& Deploy
echo ==============================================================
echo.

where node >nul 2>nul
if errorlevel 1 (
  echo [ERROR] Node.js is required.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo [1/5] Installing Cloudflare Wrangler dependencies...
  call npm.cmd install
  if errorlevel 1 pause & exit /b 1
)

echo [2/5] Checking Cloudflare login...
call npx.cmd wrangler whoami >nul 2>nul
if errorlevel 1 (
  echo Opening Cloudflare login in browser...
  call npx.cmd wrangler login
  if errorlevel 1 pause & exit /b 1
)

echo [3/5] Provisioning D1 database, ADMIN_SECRET, and deploying Worker...
node setup-and-deploy.mjs
if errorlevel 1 (
  echo [ERROR] Deployment failed.
  pause
  exit /b 1
)

echo.
echo [4/5] Rebuilding frontend with Tracker URL...
cd /d "%~dp0"
call npm.cmd run build
if errorlevel 1 pause & exit /b 1

echo [5/5] Publishing updated build to GitHub Pages...
node scripts/publish-gh-pages.mjs
if errorlevel 1 pause & exit /b 1

echo.
echo All set! Live site and your private /admin IP dashboard are ready.
pause
