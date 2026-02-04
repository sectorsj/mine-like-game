import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  app.post("/api/worlds", async (req, res) => {
    try {
      const { name, blocksData } = req.body;
      const world = await storage.saveWorld({ name, blocksData });
      res.json(world);
    } catch (error) {
      res.status(500).json({ error: "Failed to save world" });
    }
  });
  
  app.get("/api/worlds", async (req, res) => {
    try {
      const worlds = await storage.getAllWorlds();
      res.json(worlds);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch worlds" });
    }
  });
  
  app.get("/api/worlds/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const world = await storage.getWorld(id);
      if (!world) {
        return res.status(404).json({ error: "World not found" });
      }
      res.json(world);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch world" });
    }
  });
  
  app.put("/api/worlds/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      const { blocksData } = req.body;
      const world = await storage.updateWorld(id, blocksData);
      if (!world) {
        return res.status(404).json({ error: "World not found" });
      }
      res.json(world);
    } catch (error) {
      res.status(500).json({ error: "Failed to update world" });
    }
  });
  
  app.delete("/api/worlds/:id", async (req, res) => {
    try {
      const id = parseInt(req.params.id);
      await storage.deleteWorld(id);
      res.json({ success: true });
    } catch (error) {
      res.status(500).json({ error: "Failed to delete world" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
