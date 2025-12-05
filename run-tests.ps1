#!/usr/bin/env pwsh
# Script to run tests easily

param (
    [string]$Scope = "all"
)

Write-Host "=== Trustmate Test Runner ===" -ForegroundColor Cyan
Write-Host ""

if ($Scope -eq "api") {
    Write-Host "Running API tests..." -ForegroundColor Yellow
    Set-Location apps/api
    pnpm test
    Set-Location ../..
}
elseif ($Scope -eq "web") {
    Write-Host "Running Web tests..." -ForegroundColor Yellow
    Set-Location apps/web
    pnpm test
    Set-Location ../..
}
else {
    Write-Host "Running ALL tests..." -ForegroundColor Yellow
    pnpm test
}

if ($LASTEXITCODE -eq 0) {
    Write-Host ""
    Write-Host "✓ Tests passed!" -ForegroundColor Green
}
else {
    Write-Host ""
    Write-Host "✗ Tests failed!" -ForegroundColor Red
    exit 1
}
