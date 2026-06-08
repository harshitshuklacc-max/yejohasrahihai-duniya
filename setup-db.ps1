# Run this once - sets up database automatically
# Usage: Right-click -> Run with PowerShell (or run from terminal)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

Write-Host "=== Education Hub Chhattisgarh - DB Setup ===" -ForegroundColor Cyan

if (-not (Test-Path "node_modules")) {
  Write-Host "Installing dependencies..." -ForegroundColor Yellow
  npm install
}

if (-not (Test-Path ".env.local")) {
  Write-Host "Creating .env.local from .env.example..." -ForegroundColor Yellow
  Copy-Item ".env.example" ".env.local"
  Write-Host ""
  Write-Host "IMPORTANT: Edit .env.local and set your Neon DATABASE_URL" -ForegroundColor Red
  Write-Host "Get it from: https://console.neon.tech -> your project -> Connection string" -ForegroundColor Red
  Write-Host ""
  $url = Read-Host "Paste your Neon DATABASE_URL here (or press Enter to skip)"
  if ($url) {
    (Get-Content ".env.local") -replace 'DATABASE_URL=.*', "DATABASE_URL=$url" | Set-Content ".env.local"
  } else {
    Write-Host "No DATABASE_URL provided. Exiting." -ForegroundColor Red
    exit 1
  }
}

$dbUrl = (Get-Content ".env.local" | Select-String '^DATABASE_URL=(.+)$').Matches.Groups[1].Value
if ($dbUrl -match 'ep-xxx|user:pass') {
  Write-Host "DATABASE_URL is still placeholder. Set real Neon URL in .env.local" -ForegroundColor Red
  exit 1
}

Write-Host "Pushing database schema..." -ForegroundColor Yellow
npm run db:push
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Seeding database..." -ForegroundColor Yellow
npm run db:seed
if ($LASTEXITCODE -ne 0) { exit $LASTEXITCODE }

Write-Host "Done! Admin: eduhubcg40 / EdUHubcg5138" -ForegroundColor Green
