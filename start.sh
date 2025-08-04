#!/bin/bash

# Run backend
uvicorn main:app --host=0.0.0.0 --port=8000 --reload &

# Run frontend
npm install
npm run dev -- --host