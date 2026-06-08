@echo off
cd /d "%~dp0"
echo === Education Hub DB Setup ===
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
if not exist .env.local (
  copy .env.example .env.local
  echo.
  echo ERROR: Set DATABASE_URL in .env.local first
  echo Get it from https://console.neon.tech
  pause
  exit /b 1
)
call npm run db:push
if errorlevel 1 exit /b 1
call npm run db:seed
echo Done! Admin: eduhubcg40 / EdUHubcg5138
pause
