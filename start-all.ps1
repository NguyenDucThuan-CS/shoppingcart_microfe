# Start All Micro Frontends
# This script starts all 5 applications in separate PowerShell windows

Write-Host "Starting all micro frontends..." -ForegroundColor Cyan
Write-Host "This will open 5 separate PowerShell windows" -ForegroundColor Yellow
Write-Host ""

$currentPath = Get-Location

# Start Shell (Port 3000)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$currentPath\shell'; Write-Host '🚀 Starting Shell (Port 3000)...' -ForegroundColor Cyan; npm start"

# Wait a bit before starting the next one
Start-Sleep -Seconds 2

# Start Products (Port 3001)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$currentPath\products'; Write-Host '🛍️ Starting Products (Port 3001)...' -ForegroundColor Green; npm start"

Start-Sleep -Seconds 2

# Start Cart (Port 3002)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$currentPath\cart'; Write-Host '🛒 Starting Cart (Port 3002)...' -ForegroundColor Magenta; npm start"

Start-Sleep -Seconds 2

# Start Checkout (Port 3003)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$currentPath\checkout'; Write-Host '💳 Starting Checkout (Port 3003)...' -ForegroundColor Yellow; npm start"

Start-Sleep -Seconds 2

# Start User Account (Port 3004)
Start-Process powershell -ArgumentList "-NoExit", "-Command", "cd '$currentPath\user-account'; Write-Host '👤 Starting User Account (Port 3004)...' -ForegroundColor Blue; npm start"

Write-Host ""
Write-Host "✅ All micro frontends are starting!" -ForegroundColor Green
Write-Host ""
Write-Host "Wait for all services to start (30-60 seconds), then visit:" -ForegroundColor Cyan
Write-Host "🌐 http://localhost:3000" -ForegroundColor White -BackgroundColor Blue
Write-Host ""
Write-Host "To stop all services, close all PowerShell windows." -ForegroundColor Yellow
