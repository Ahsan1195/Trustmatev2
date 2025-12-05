# GitHub Deployment Guide

## Quick Deploy to GitHub

Follow these steps to push your code to GitHub:

### Step 1: Create a GitHub Repository

1. Go to https://github.com/new
2. Repository name: `trustmate`
3. Description: "Review marketplace SaaS platform"
4. Keep it **Private** (or Public if you want)
5. **DO NOT** initialize with README, .gitignore, or license
6. Click **Create repository**

### Step 2: Initialize Git and Push

Open PowerShell in your project directory (`e:/Personal/Gravity/trustmate`) and run:

```powershell
# Initialize git repository (if not already done)
git init

# Add all files
git add .

# Commit your code
git commit -m "Initial commit - Trustmate SaaS Platform"

# Add your GitHub repository as remote
# Replace YOUR_USERNAME with your actual GitHub username
git remote add origin https://github.com/YOUR_USERNAME/trustmate.git

# Push to GitHub
git branch -M main
git push -u origin main
```

### Step 3: Enter GitHub Credentials

When prompted, enter:
- **Username**: Your GitHub username
- **Password**: Your GitHub Personal Access Token (not your password!)

**Don't have a token?** Create one:
1. Go to https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "Trustmate Deploy"
4. Select scopes: `repo` (full control)
5. Click "Generate token"
6. **Copy the token** and use it as your password

### Step 4: Verify Upload

1. Go to your GitHub repository
2. Refresh the page
3. You should see all your code!

---

## Next Steps After GitHub Upload

Once your code is on GitHub, you can:

### Deploy to Render
```powershell
# Just click the button in README.md or go to:
https://render.com/deploy
```

### Deploy to Vercel
```powershell
# Go to vercel.com, import your GitHub repo
```

### Enable Auto-Deploy
Every time you push to GitHub, your app will automatically redeploy!

```powershell
# Make changes
git add .
git commit -m "Updated feature X"
git push origin main
# 🚀 Auto-deploys to Render/Vercel!
```

---

## Troubleshooting

### "fatal: not a git repository"
```powershell
git init
```

### "remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/YOUR_USERNAME/trustmate.git
```

### "failed to push some refs"
```powershell
# Force push (only if this is your first push)
git push -u origin main --force
```

### Authentication Failed
- Make sure you're using a **Personal Access Token**, not your password
- Generate a new token at https://github.com/settings/tokens

---

## Quick Reference

```powershell
# Check git status
git status

# View commit history
git log --oneline

# Create a new branch
git checkout -b feature-name

# Switch branches
git checkout main

# Pull latest changes
git pull origin main

# View remote URL
git remote -v
```

That's it! Your code will be on GitHub and ready to deploy! 🎉
