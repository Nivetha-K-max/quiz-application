#!/bin/bash
# Start the Quiz Application Frontend

cd "$(dirname "$0")" || exit

echo "🚀 Starting Quiz Application Frontend..."
echo ""

# Check if node_modules exists
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    echo ""
fi

# Start development server
echo "✨ Starting development server on http://localhost:3000"
echo ""
echo "💡 Tip: Make sure your backend is running on http://localhost:5000"
echo ""

npm run dev
