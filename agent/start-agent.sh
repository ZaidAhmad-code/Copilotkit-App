#!/bin/bash
cd "$(dirname "$0")"
source .venv/bin/activate
langgraph dev --port 8123 --no-browser --allow-blocking
