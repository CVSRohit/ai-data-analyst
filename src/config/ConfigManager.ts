import fs from 'fs';
import path from 'path';
import os from 'os';
import { Config } from '../types';

export class ConfigManager {
  private configPath: string;
  private config: Partial<Config>;

  constructor() {
    this.configPath = path.join(os.homedir(), '.ai-data-analyst', 'config.json');
    this.config = this.loadConfig();
  }

  private ensureConfigDir(): void {
    const configDir = path.dirname(this.configPath);
    if (!fs.existsSync(configDir)) {
      fs.mkdirSync(configDir, { recursive: true });
    }
  }

  private loadConfig(): Partial<Config> {
    try {
      if (fs.existsSync(this.configPath)) {
        const data = fs.readFileSync(this.configPath, 'utf-8');
        return JSON.parse(data);
      }
    } catch (error) {
      console.warn('Could not load config file, using defaults');
    }
    return {};
  }

  public saveConfig(config: Partial<Config>): void {
    this.ensureConfigDir();
    this.config = { ...this.config, ...config };
    fs.writeFileSync(this.configPath, JSON.stringify(this.config, null, 2));
  }

  public getConfig(): Partial<Config> {
    return { ...this.config };
  }

  public setApiKey(apiKey: string, provider: 'openrouter' | 'anthropic'): void {
    this.saveConfig({ apiKey, provider });
  }

  public setModel(model: string): void {
    this.saveConfig({ model });
  }

  public getApiKey(): string | undefined {
    // Priority: config file, then environment variables
    if (this.config.apiKey) {
      return this.config.apiKey;
    }

    if (process.env.OPENROUTER_API_KEY) {
      return process.env.OPENROUTER_API_KEY;
    }

    if (process.env.ANTHROPIC_API_KEY) {
      return process.env.ANTHROPIC_API_KEY;
    }

    return undefined;
  }

  public getProvider(): 'openrouter' | 'anthropic' {
    return this.config.provider || 'openrouter';
  }

  public getModel(): string {
    return this.config.model || process.env.DEFAULT_MODEL || 'anthropic/claude-sonnet-4.5';
  }

  public isConfigured(): boolean {
    return !!this.getApiKey();
  }

  public clearConfig(): void {
    this.config = {};
    if (fs.existsSync(this.configPath)) {
      fs.unlinkSync(this.configPath);
    }
  }
}
