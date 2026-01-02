# Quick Start Script
# Run this to install all dependencies

Write-Host "Installing dependencies for all micro frontends..." -ForegroundColor Cyan

Write-Host "`n[1/5] Installing Shell dependencies..." -ForegroundColor Yellow
Set-Location shell
npm install

Write-Host "`n[2/5] Installing Products dependencies..." -ForegroundColor Yellow
Set-Location ../products
npm install

Write-Host "`n[3/5] Installing Cart dependencies..." -ForegroundColor Yellow
Set-Location ../cart
npm install

Write-Host "`n[4/5] Installing Checkout dependencies..." -ForegroundColor Yellow
Set-Location ../checkout
npm install

Write-Host "`n[5/5] Installing User Account dependencies..." -ForegroundColor Yellow
Set-Location ../user-account
npm install

Set-Location ..

Write-Host "`n✅ All dependencies installed successfully!" -ForegroundColor Green
Write-Host "`nTo start the application, run: .\start-all.ps1" -ForegroundColor Cyan
