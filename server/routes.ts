import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";

// Configure multer for file uploads
const upload = multer({ 
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 } // 50MB limit
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Audio analysis endpoint
  app.post("/api/analyze", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      // For now, return mock analysis data until a real audio analysis service is set up
      // This allows the frontend to work and test the full workflow
      const mockAnalysis = {
        chords: [
          { chord: "C", start: 0, end: 2, confidence: 0.95 },
          { chord: "Am", start: 2, end: 4, confidence: 0.88 },
          { chord: "F", start: 4, end: 6, confidence: 0.92 },
          { chord: "G", start: 6, end: 8, confidence: 0.90 }
        ],
        key: "C major",
        tempo: 120,
        time_signature: "4/4"
      };

      res.json(mockAnalysis);
    } catch (error) {
      console.error("Analysis error:", error);
      res.status(500).json({ message: "Analysis failed" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
