#!/bin/bash

# Cyber Intel IQ Deployment Script
# This script handles the deployment process for the Cyber Intel IQ application

set -e

echo "🚀 Starting Cyber Intel IQ deployment..."

# Check if we're in the right directory
if [ ! -f "package.json" ]; then
    echo "❌ Error: package.json not found. Please run this script from the project root."
    exit 1
fi

# Check if required environment variables are set
if [ -z "$DATABASE_URL" ]; then
    echo "❌ Error: DATABASE_URL environment variable is not set."
    exit 1
fi

if [ -z "$NEXTAUTH_SECRET" ]; then
    echo "❌ Error: NEXTAUTH_SECRET environment variable is not set."
    exit 1
fi

echo "✅ Environment variables check passed"

# Install dependencies
echo "📦 Installing dependencies..."
npm ci

# Run linting
echo "🔍 Running linting..."
npm run lint

# Run tests
echo "🧪 Running tests..."
npm run test

# Build the application
echo "🏗️ Building application..."
npm run build

# Run database migrations (if in production)
if [ "$NODE_ENV" = "production" ]; then
    echo "🗄️ Running database migrations..."
    npx prisma db push
    npm run db:seed
fi

echo "✅ Deployment completed successfully!"
echo "🌐 Application is ready to serve requests"
