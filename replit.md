# Strooq Audio Analysis Project

## Overview
This is a music analysis application that analyzes audio files (MP3/WAV) and provides chord progression analysis with export capabilities to MIDI and Ableton Live templates. The project has been migrated from Bolt to Replit.

## User Preferences
- No specific preferences documented yet

## Project Architecture
### Frontend (React + TypeScript)
- Single-page application built with React and TypeScript
- File upload interface with drag-and-drop support
- Audio analysis results display
- Export functionality for MIDI and Ableton templates
- Located in `client/` directory

### Backend (Express + Node.js)
- Express.js server handling API routes
- File upload processing
- Integration with external audio analysis service
- Located in `server/` directory

### Key Dependencies
- jszip: For creating Ableton template ZIP files
- midi-writer-js: For MIDI file generation
- React ecosystem for frontend
- Express for backend API

## Recent Changes
- **2025-01-04**: Migrated from Bolt to Replit environment
- **2025-01-04**: Installed missing dependencies (jszip, midi-writer-js)
- **2025-01-04**: Set up progress tracking for migration process

## Migration Status
- [x] Dependencies installed
- [ ] Server configuration updated
- [ ] External API endpoints configured
- [ ] Testing completed