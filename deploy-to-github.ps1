#!/usr/bin/env pwsh
# Automatic GitHub Deployment with Authentication
# This will push your entire Trustmate project to GitHub

$ErrorActionPreference = "Stop"

Write-Host "=== Trustmate GitHub Deployment ===" -ForegroundColor Cyan
Write-Host ""

# GitHub credentials
$GITHUB_TOKEN = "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"
$GITHUB_USER = "Ahsan1195"
$GITHUB_REPO = "https://github.com/Ahsan1195/Trustmate.git"

# Check if git is installed
try {
    $gitVersion = git --version 2>$null
    Write-Host "✓ Git found: $gitVersion" -ForegroundColor Green
}
catch {
    Write-Host "✗ Git not installed!" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please install Git:" -ForegroundColor Yellow
    Write-Host "1. Download from: https://git-scm.com/download/win"
    Write-Host "2. Run the installer with default settings"
    Write-Host "3. Restart PowerShell"
    Write-Host "4. Run this script again"
    Write-Host ""
    Read-Host "Press Enter to exit"
    exit 1
}

Write-Host ""
Write-Host "Repository: $GITHUB_REPO" -ForegroundColor Cyan
Write-Host ""

# Configure git
Write-Host "Configuring Git..." -ForegroundColor Yellow
git config --global user.name "$GITHUB_USER" 2>$null
git config --global user.email "ahsan@trustmate.com" 2>$null

# Initialize git repository
Write-Host "Initializing Git repository..." -ForegroundColor Yellow
if (-not (Test-Path .git)) {
    git init
}
else {
    Write-Host "  (already initialized)" -ForegroundColor Gray
}

# Add all files
Write-Host "Adding all files..." -ForegroundColor Yellow
git add .

# Check if there are changes to commit
$status = git status --porcelain
if ($status) {
    # Commit
    Write-Host "Creating commit..." -ForegroundColor Yellow
    git commit -m "Initial commit - Trustmate SaaS Platform"
}
else {
    Write-Host "No changes to commit" -ForegroundColor Gray
}

# Add remote with authentication
Write-Host "Setting up remote..." -ForegroundColor Yellow
$authenticatedUrl = "https://${GITHUB_USER}:${GITHUB_TOKEN}@github.com/Ahsan1195/Trustmate.git"

git remote remove origin 2>$null
git remote add origin $authenticatedUrl

# Rename branch to main
Write-Host "Setting branch to main..." -ForegroundColor Yellow
git branch -M main

# Push to GitHub
Write-Host ""
Write-Host "Pushing to GitHub..." -ForegroundColor Yellow
Write-Host ""

try {
    git push -u origin main --force 2>&1 | Out-String | Write-Host
    
    if ($LASTEXITCODE -eq 0) {
        Write-Host ""
        Write-Host "=== SUCCESS! ===" -ForegroundColor Green
        Write-Host ""
        Write-Host "✓ Code successfully pushed to GitHub!" -ForegroundColor Green
        Write-Host "✓ Repository: https://github.com/Ahsan1195/Trustmate" -ForegroundColor Green
        Write-Host ""
        Write-Host "Next steps:" -ForegroundColor Yellow
        Write-Host "1. Visit: https://github.com/Ahsan1195/Trustmate"
        Write-Host "2. Deploy to Render: https://render.com/deploy"
        Write-Host "3. Or click 'Deploy to Render' button in README"
        Write-Host ""
    }
    else {
        throw "Git push failed"
    }
}
catch {
    Write-Host ""
    Write-Host "=== FAILED ===" -ForegroundColor Red
    Write-Host ""
    Write-Host "Error: $_" -ForegroundColor Red
    Write-Host ""
    Write-Host "Please check:" -ForegroundColor Yellow
    Write-Host "1. Repository exists: https://github.com/Ahsan1195/Trustmate"
    Write-Host "2. Token has push access"
    Write-Host "3. Internet connection is working"
    Write-Host ""
    exit 1
}

# Clean up - remove token from git config
Write-Host "Cleaning up..." -ForegroundColor Yellow
git remote remove origin 2>$null
git remote add origin https://github.com/Ahsan1195/Trustmate.git

Write-Host "✓ Done!" -ForegroundColor Green
