import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";

export async function registerRoutes(app: Express): Promise<Server> {
  // Account routes
  app.get("/api/account", async (req, res) => {
    try {
      const account = await storage.getAccount();
      res.json(account);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch account" });
    }
  });

  app.patch("/api/account", async (req, res) => {
    try {
      const account = await storage.updateAccount(req.body);
      res.json(account);
    } catch (error) {
      res.status(500).json({ error: "Failed to update account" });
    }
  });

  // Service routes
  app.get("/api/services", async (req, res) => {
    try {
      const services = await storage.getServices();
      res.json(services);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch services" });
    }
  });

  app.get("/api/services/:id", async (req, res) => {
    try {
      const service = await storage.getServiceById(req.params.id);
      if (!service) {
        return res.status(404).json({ error: "Service not found" });
      }
      res.json(service);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch service" });
    }
  });

  // Product routes
  app.get("/api/products", async (req, res) => {
    try {
      const { category } = req.query;
      const products = category
        ? await storage.getProductsByCategory(category as string)
        : await storage.getProducts();
      res.json(products);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch products" });
    }
  });

  // Reward routes
  app.get("/api/rewards", async (req, res) => {
    try {
      const rewards = await storage.getRewards();
      res.json(rewards);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch rewards" });
    }
  });

  // Cashback offer routes
  app.get("/api/cashback-offers", async (req, res) => {
    try {
      const offers = await storage.getCashbackOffers();
      res.json(offers);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch cashback offers" });
    }
  });

  // EMI card routes
  app.get("/api/emi-card", async (req, res) => {
    try {
      const emiCard = await storage.getEmiCard();
      res.json(emiCard);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch EMI card" });
    }
  });

  // Service status routes
  app.get("/api/service-status", async (req, res) => {
    try {
      const status = await storage.getServiceStatus();
      res.json(status);
    } catch (error) {
      res.status(500).json({ error: "Failed to fetch service status" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
