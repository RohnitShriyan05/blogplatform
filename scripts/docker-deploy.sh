#!/bin/bash

# Docker deployment script
set -e

echo "🐳 Starting Docker deployment..."

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose not found. Please install Docker Compose."
    exit 1
fi

# Build and start containers
echo "🔨 Building Docker image..."
docker-compose build

echo "🚀 Starting containers..."
docker-compose up -d

echo "✅ Docker deployment complete!"
echo "📊 Application status:"
docker-compose ps

echo "🌐 Application is running at http://localhost:3000"
echo "📝 To view logs: docker-compose logs -f"
echo "🛑 To stop: docker-compose down"
