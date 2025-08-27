import type { Express } from "express";
import { createServer, type Server } from "http";
import multer from "multer";
import { storage } from "./storage";

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024, // 5MB limit
  },
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith('image/')) {
      cb(null, true);
    } else {
      cb(new Error('Only image files are allowed'));
    }
  },
});

export async function registerRoutes(app: Express): Promise<Server> {
  // Health check endpoint
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", timestamp: new Date().toISOString() });
  });

  // WiFi configuration endpoints
  app.post("/api/wifi-configs", async (req, res) => {
    try {
      const config = await storage.createWifiConfig(req.body);
      res.json(config);
    } catch (error) {
      console.error("Error creating WiFi config:", error);
      res.status(500).json({ error: "Failed to create WiFi configuration" });
    }
  });

  app.get("/api/wifi-configs/:id", async (req, res) => {
    try {
      const config = await storage.getWifiConfig(req.params.id);
      if (!config) {
        return res.status(404).json({ error: "WiFi configuration not found" });
      }
      res.json(config);
    } catch (error) {
      console.error("Error fetching WiFi config:", error);
      res.status(500).json({ error: "Failed to fetch WiFi configuration" });
    }
  });

  // QR customization endpoints
  app.post("/api/qr-customizations", async (req, res) => {
    try {
      const customization = await storage.createQrCustomization(req.body);
      res.json(customization);
    } catch (error) {
      console.error("Error creating QR customization:", error);
      res.status(500).json({ error: "Failed to create QR customization" });
    }
  });

  // Logo upload endpoint
  app.post("/api/upload-logo", upload.single('logo'), (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      // Convert buffer to base64 data URL
      const mimeType = req.file.mimetype;
      const base64Data = req.file.buffer.toString('base64');
      const dataUrl = `data:${mimeType};base64,${base64Data}`;

      res.json({
        success: true,
        dataUrl,
        filename: req.file.originalname,
        size: req.file.size,
        mimeType,
      });
    } catch (error) {
      console.error("Error uploading logo:", error);
      res.status(500).json({ error: "Failed to upload logo" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
