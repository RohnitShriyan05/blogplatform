#!/bin/bash

# Deployment script for the blogging platform
set -e

echo "🚀 Starting deployment process..."

# Check if .env.local exists
if [ ! -f .env.local ]; then
    echo "⚠️  .env.local not found. Copying from .env.example..."
    cp .env.example .env.local
    echo "✅ Please edit .env.local with your production values"
fi

# Install dependencies
echo "📦 Installing dependencies..."
npm ci --only=production

# Build the application
echo "🔨 Building the application..."
npm run build

# Start the application
echo "🌟 Starting the application..."
npm run start

echo "✅ Deployment complete! Application is running on http://localhost:3000"
