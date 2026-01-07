#!/bin/bash

# Task Tracker Setup Script
# This script helps you get started with the Task Tracker app

echo "🚀 Task Tracker Setup"
echo "===================="
echo ""

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found!"
    echo "Please run this script from the task-tracker directory:"
    echo "  cd task-tracker"
    echo "  ./setup.sh"
    exit 1
fi

echo "📦 Installing dependencies..."
echo ""

# Try npm install first
if npm install; then
    echo ""
    echo "✅ Installation successful!"
    echo ""
    echo "🎉 Ready to go! Run the app with:"
    echo "   npm run dev"
    echo ""
else
    echo ""
    echo "❌ npm install failed. This is usually due to permission issues."
    echo ""
    echo "Try one of these solutions:"
    echo ""
    echo "1. Fix npm permissions (recommended):"
    echo "   sudo chown -R \$(whoami) ~/.npm"
    echo "   npm install"
    echo ""
    echo "2. Clear npm cache:"
    echo "   npm cache clean --force"
    echo "   npm install"
    echo ""
    echo "3. Use yarn instead:"
    echo "   npm install -g yarn"
    echo "   yarn install"
    echo "   yarn dev"
    echo ""
    exit 1
fi

