import fs from 'fs';
import path from 'path';
import { FarmConfig } from '../typings/typings.js';

const CONFIG_PATH = path.resolve(process.cwd(), 'config.json');

export const defaultConfig: FarmConfig = {
  token: '',
  channelId: '',
  prefix: 'owo',
  cmdSendOwo: 'owo',
  cmdHunt: 'owo h',
  cmdBattle: 'owo b',
  cmdPray: 'owo pray',
  cmdCurse: 'owo curse',
  cmdDaily: 'owo daily',
  cmdUseGem: 'owo use 51 52 53',
  delaySendOwoMs: 2500,
  delayHuntMs: 2500,
  delayBattleMs: 2500,
  intervalPrayMins: 5,
  intervalGemMins: 15,
  autoSendOwo: true,
  autoHunt: true,
  autoBattle: true,
  autoPray: true,
  autoCurse: false,
  targetCursePrayId: '',
  autoDaily: true,
  autoUseGem: false,
  autoSleep: true,
  autoResume: true,
  autoLevelQuote: true,
  minDelayMs: 14000,
  maxDelayMs: 22000,
  webhookUrl: '',
  bannerTitle: 'NIGHTMARE // HARVESTER 4.0',
  bannerSubtitle: 'ELITE DISCORD OWO AUTO FARM ENGINE',
  bannerImageUrl: 'https://cdn.discordapp.com/attachments/1560512899737190552/1573873757758685224/1795311126571.jpg?ex=6b0397a9&is=6b024629&hm=fce4ae5d6006dbb08a073ae496f15219d040bfacc22fa07cfb142299a9a1cd70&'
};

export class ConfigManager {
  private static instance: ConfigManager;
  private config: FarmConfig = { ...defaultConfig };

  private constructor() {
    this.load();
  }

  public static getInstance(): ConfigManager {
    if (!ConfigManager.instance) {
      ConfigManager.instance = new ConfigManager();
    }
    return ConfigManager.instance;
  }

  public load(): FarmConfig {
    try {
      if (fs.existsSync(CONFIG_PATH)) {
        const raw = fs.readFileSync(CONFIG_PATH, 'utf-8');
        const parsed = JSON.parse(raw);
        this.config = { ...defaultConfig, ...parsed };
      } else {
        this.save(defaultConfig);
      }
    } catch (e) {
      console.error('[NIGHTMARE] Gagal membaca config.json, menggunakan default config:', e);
      this.config = { ...defaultConfig };
    }
    return this.config;
  }

  public save(newConfig: Partial<FarmConfig>): FarmConfig {
    this.config = { ...this.config, ...newConfig };
    try {
      fs.writeFileSync(CONFIG_PATH, JSON.stringify(this.config, null, 2), 'utf-8');
    } catch (e) {
      console.error('[NIGHTMARE] Gagal menyimpan config.json:', e);
    }
    return this.config;
  }

  public get(): FarmConfig {
    return this.config;
  }
}
