#!/bin/bash

# SwiftCart - Full Project Starter Script

echo "🚀 Starting SwiftCart Development Environment..."

# Check if Root node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing root dependencies..."
    npm install
fi

# Check if Backend node_modules exists
if [ ! -d "backend/node_modules" ]; then
    echo "📦 Installing backend dependencies..."
    cd backend && npm install && cd ..
fi

# Check if Frontend node_modules exists
if [ ! -d "frontend/node_modules" ]; then
    echo "📦 Installing frontend dependencies..."
    cd frontend && npm install && cd ..
fi

echo "✨ All dependencies verified. Launching Frontend and Backend..."

# Run both using the root concurrently script
npm run dev
