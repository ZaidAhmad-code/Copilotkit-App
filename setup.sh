#!/bin/bash

echo "🏥 MediCare AI - Setup Script"
echo "=============================="
echo ""

# Check Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js 18+ first."
    exit 1
fi

echo "✅ Node.js found: $(node --version)"

# Check Python 3.11
if ! command -v python3.11 &> /dev/null; then
    echo "❌ Python 3.11 is not installed. Please install Python 3.11+ first."
    exit 1
fi

echo "✅ Python 3.11 found: $(python3.11 --version)"
echo ""

# Install Node dependencies
echo "📦 Installing Node.js dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install Node.js dependencies"
    exit 1
fi

echo "✅ Node.js dependencies installed"
echo ""

# Setup Python environment
echo "🐍 Setting up Python environment..."
cd agent

if [ -d ".venv" ]; then
    echo "⚠️  Virtual environment already exists. Removing..."
    rm -rf .venv
fi

python3.11 -m venv .venv

if [ $? -ne 0 ]; then
    echo "❌ Failed to create virtual environment"
    exit 1
fi

echo "✅ Virtual environment created"

# Activate and install Python dependencies
source .venv/bin/activate

echo "📦 Installing Python dependencies..."
pip install -r requirements.txt

if [ $? -ne 0 ]; then
    echo "❌ Failed to install Python dependencies"
    exit 1
fi

echo "✅ Python dependencies installed"
cd ..
echo ""

# Check for .env file
if [ ! -f "agent/.env" ]; then
    echo "⚠️  No .env file found in agent directory"
    echo ""
    echo "Please create agent/.env with your Google API key:"
    echo ""
    echo "GOOGLE_API_KEY=your-google-api-key-here"
    echo ""
    echo "Get your API key from: https://makersuite.google.com/app/apikey"
    echo ""
    
    read -p "Do you want to enter your API key now? (y/n) " -n 1 -r
    echo ""
    if [[ $REPLY =~ ^[Yy]$ ]]; then
        read -p "Enter your Google API key: " api_key
        echo "GOOGLE_API_KEY=$api_key" > agent/.env
        echo "PYTHONWARNINGS=ignore" >> agent/.env
        echo "✅ .env file created"
    else
        echo "⚠️  Remember to create agent/.env before running the app"
    fi
else
    echo "✅ .env file found"
fi

echo ""
echo "=============================="
echo "✅ Setup complete!"
echo ""
echo "To start the application:"
echo "  npm run dev"
echo ""
echo "Then open: http://localhost:3000"
echo "=============================="
