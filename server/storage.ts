import { type WifiConfig, type InsertWifiConfig, type QrCustomization, type InsertQrCustomization } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getWifiConfig(id: string): Promise<WifiConfig | undefined>;
  createWifiConfig(config: InsertWifiConfig): Promise<WifiConfig>;
  getQrCustomization(id: string): Promise<QrCustomization | undefined>;
  createQrCustomization(customization: InsertQrCustomization): Promise<QrCustomization>;
}

export class MemStorage implements IStorage {
  private wifiConfigs: Map<string, WifiConfig>;
  private qrCustomizations: Map<string, QrCustomization>;

  constructor() {
    this.wifiConfigs = new Map();
    this.qrCustomizations = new Map();
  }

  async getWifiConfig(id: string): Promise<WifiConfig | undefined> {
    return this.wifiConfigs.get(id);
  }

  async createWifiConfig(insertConfig: InsertWifiConfig): Promise<WifiConfig> {
    const id = randomUUID();
    const config: WifiConfig = {
      id,
      ssid: insertConfig.ssid,
      password: insertConfig.password || null,
      security: insertConfig.security || "WPA",
      hidden: insertConfig.hidden || false,
      createdAt: new Date().toISOString(),
    };
    this.wifiConfigs.set(id, config);
    return config;
  }

  async getQrCustomization(id: string): Promise<QrCustomization | undefined> {
    return this.qrCustomizations.get(id);
  }

  async createQrCustomization(insertCustomization: InsertQrCustomization): Promise<QrCustomization> {
    const id = randomUUID();
    const customization: QrCustomization = {
      id,
      configId: insertCustomization.configId || null,
      foregroundColor: insertCustomization.foregroundColor || "#000000",
      backgroundColor: insertCustomization.backgroundColor || "#ffffff",
      size: insertCustomization.size || 512,
      logoSize: insertCustomization.logoSize || 15,
      errorCorrection: insertCustomization.errorCorrection || "M",
      margin: insertCustomization.margin || 4,
      format: insertCustomization.format || "png",
    };
    this.qrCustomizations.set(id, customization);
    return customization;
  }
}

export const storage = new MemStorage();
