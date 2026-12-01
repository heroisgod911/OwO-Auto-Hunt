import { logger } from '../shared/logger.js';
import { stateTracker } from '../core/StateTracker.js';

export class OwoHandler {
  private static instance: OwoHandler;

  private constructor() {}

  public static getInstance(): OwoHandler {
    if (!OwoHandler.instance) {
      OwoHandler.instance = new OwoHandler();
    }
    return OwoHandler.instance;
  }

  /**
   * Evaluasi pesan masuk dari bot OwO untuk menangani captcha dan event
   */
  public handleMessage(authorId: string, authorUsername: string, content: string): void {
    // OwO bot ID: 408785106942164992
    const isOwo = authorId === '408785106942164992' || authorUsername.toLowerCase().includes('owo');
    if (!isOwo) return;

    const lower = content.toLowerCase();

    // Deteksi Captcha
    if (
      lower.includes('are you a real human') ||
      lower.includes('captcha') ||
      lower.includes('verify that you are human') ||
      lower.includes('banned') ||
      lower.includes('link to confirm') ||
      lower.includes('please complete the captcha')
    ) {
      logger.error('🚨 [ALARM NIGHTMARE] CAPTCHA TERDETEKSI DARI OWO! 🚨');
      logger.error(`Pesan Captcha: ${content}`);
      stateTracker.increment('captchasDetected');
      stateTracker.pause('CAPTCHA Terdeteksi! Selesaikan segera.');
      return;
    }

    // Deteksi Berhasil Daily
    if (lower.includes('daily') && (lower.includes('you claimed') || lower.includes('reward'))) {
      logger.success('Berhasil klaim Daily Reward!');
      stateTracker.setDailyClaimed(true);
    }

    // Deteksi Zoo / Inventory
    if (lower.includes('sold') && lower.includes('animals')) {
      logger.info('Hewan berhasil dijual!');
    }
  }
}

export const owoHandler = OwoHandler.getInstance();
