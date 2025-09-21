import express, { type Request, Response, NextFunction } from "express";
import fs from "fs";
import path from "path";
import { registerRoutes } from "./routes";
import { setupVite, log } from "./vite";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

app.use((req, res, next) => {
  const start = Date.now();
  const path = req.path;
  let capturedJsonResponse: Record<string, any> | undefined = undefined;

  const originalResJson = res.json;
  res.json = function (bodyJson, ...args) {
    capturedJsonResponse = bodyJson;
    return originalResJson.apply(res, [bodyJson, ...args]);
  };

  res.on("finish", () => {
    const duration = Date.now() - start;
    if (path.startsWith("/api")) {
      let logLine = `${req.method} ${path} ${res.statusCode} in ${duration}ms`;
      if (capturedJsonResponse) {
        logLine += ` :: ${JSON.stringify(capturedJsonResponse)}`;
      }

      if (logLine.length > 80) {
        logLine = logLine.slice(0, 79) + "…";
      }

      log(logLine);
    }
  });

  next();
});

(async () => {
  try {
    const server = await registerRoutes(app);

    app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
      const status = err.status || err.statusCode || 500;
      const message = err.message || "Internal Server Error";

      log(`Error handled: ${message} (status: ${status})`);
      console.error('Full error details:', err);
      res.status(status).json({ message });
    });

    // importantly only setup vite in development and after
    // setting up all the other routes so the catch-all route
    // doesn't interfere with the other routes
    if (app.get("env") === "development") {
      log("Setting up Vite for development...");
      await setupVite(app, server);
    } else {
      log("Setting up static file serving for production...");
      const staticRoot = path.resolve(process.cwd(), "dist/public");
      log(`Looking for static files at: ${staticRoot}`);
      
      if (!fs.existsSync(staticRoot)) {
        const errorMsg = `Missing client build at ${staticRoot}. Run npm run build.`;
        log(errorMsg);
        throw new Error(errorMsg);
      }
      
      log(`Static files found, setting up express.static for ${staticRoot}`);
      app.use(express.static(staticRoot));
      app.use("*", (_req, res) => {
        const indexPath = path.join(staticRoot, "index.html");
        log(`Serving index.html from: ${indexPath}`);
        res.sendFile(indexPath);
      });
      log("Static file serving configured successfully");
    }

    // ALWAYS serve the app on the port specified in the environment variable PORT
    // Other ports are firewalled. Default to 5000 if not specified.
    // this serves both the API and the client.
    // It is the only port that is not firewalled.
    const port = parseInt(process.env.PORT || '5000', 10);
    
    log(`Environment: ${app.get("env")}`);
    log(`Port: ${port}`);
    log(`Working directory: ${process.cwd()}`);
    
    server.listen({
      port,
      host: "0.0.0.0",
      reusePort: true,
    }, () => {
      log(`serving on port ${port}`);
    }).on('error', (err) => {
      log(`Server startup error: ${err.message}`);
      console.error('Full server error:', err);
      process.exit(1);
    });
  } catch (error) {
    log(`Fatal startup error: ${error instanceof Error ? error.message : String(error)}`);
    console.error('Fatal startup error:', error);
    process.exit(1);
  }
})();
