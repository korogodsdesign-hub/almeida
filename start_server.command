#!/bin/bash
# Double-click this file on Mac to start the local server
cd "$(dirname "$0")"
echo "Starting Modern Tile Works local server..."
echo "Open your browser at: http://localhost:8080"
python3 -m http.server 8080
