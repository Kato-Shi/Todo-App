#!/bin/bash

echo "========================================"
echo "   React TODO App - GitHub Upload"
echo "========================================"
echo

echo "Step 1: Checking if Git is installed..."
if ! command -v git &> /dev/null; then
    echo "ERROR: Git is not installed or not in PATH"
    echo "Please install Git from: https://git-scm.com/"
    exit 1
fi
echo "✓ Git is installed"
echo

echo "Step 2: Initializing Git repository..."
if [ -d ".git" ]; then
    echo "✓ Git repository already exists"
else
    git init
    echo "✓ Git repository initialized"
fi
echo

echo "Step 3: Adding files to staging..."
git add .
echo "✓ Files added to staging"
echo

echo "Step 4: Making initial commit..."
git commit -m "Initial commit: React TODO App with priority levels, categories, and filtering"
echo "✓ Initial commit created"
echo

echo "========================================"
echo "   NEXT STEPS:"
echo "========================================"
echo
echo "1. Create a new repository on GitHub:"
echo "   - Go to https://github.com"
echo "   - Click '+' → 'New repository'"
echo "   - Name it: react-todo-app"
echo "   - Make it Public"
echo "   - Don't initialize with README"
echo
echo "2. Add your repository as remote origin:"
echo "   git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git"
echo
echo "3. Push to GitHub:"
echo "   git branch -M main"
echo "   git push -u origin main"
echo
echo "========================================"
echo

