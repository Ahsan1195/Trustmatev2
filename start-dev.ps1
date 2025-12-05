#!/usr/bin/env pwsh
# Quick start script for development

Write-Host "=== Starting Trustmate Development Environment ===" -ForegroundColor Cyan
Write-Host ""

# Start Docker services
Write-Host "Starting Docker services..." -ForegroundColor Yellow
docker-compose up -d

if ($LASTEXITCODE -ne 0) {
    Write-Host "✗ Failed to start Docker services" -ForegroundColor Red
    Write-Host "Make sure Docker Desktop is running" -ForegroundColor Yellow
    exit 1
}
Write-Host "✓ Docker services started" -ForegroundColor Green

# Wait for services to be ready
Write-Host ""
Write-Host "Waiting for services to be ready..." -ForegroundColor Yellow
Start-Sleep -Seconds 5

# Push database schema
Write-Host ""
Write-Host "Pushing database schema..." -ForegroundColor Yellow
Set-Location packages/database
pnpm db:push
Set-Location ../..
Write-Host "✓ Database schema pushed" -ForegroundColor Green

Write-Host ""
Write-Host "=== Development Environment Ready! ===" -ForegroundColor Cyan
Write-Host ""
Write-Host "Starting development servers..." -ForegroundColor Yellow
Write-Host ""
Write-Host "API will run on: http://localhost:3001" -ForegroundColor Cyan
Write-Host "Web will run on: http://localhost:3000" -ForegroundColor Cyan
Write-Host ""
Write-Host "Press Ctrl+C to stop all services" -ForegroundColor Yellow
Write-Host ""

# Start both servers in parallel
$apiJob = Start-Job -ScriptBlock {
    Set-Location $using:PWD/apps/api
    pnpm dev
}

$webJob = Start-Job -ScriptBlock {
    Set-Location $using:PWD/apps/web
    pnpm dev
}

# Wait for jobs and show output
try {
    while ($true) {
        Receive-Job -Job $apiJob
        Receive-Job -Job $webJob
        Start-Sleep -Milliseconds 100
    }
} finally {
    Stop-Job -Job $apiJob, $webJob
    Remove-Job -Job $apiJob, $webJob
    Write-Host ""
    Write-Host "Stopped development servers" -ForegroundColor Yellow
}
