import { ConfigManager } from '../config/ConfigManager.js';
import { commandExecutor } from './CommandExecutor.js';
import { logger } from '../shared/logger.js';
import { stateTracker } from './StateTracker.js';

export class AutomationScheduler {
  private static instance: AutomationScheduler;
  private isLoopRunning = false;
  private lastPrayTime = 0;
  private lastDailyTime = 0;
  private lastGemTime = 0;
  private lastQuoteTime = 0;
  private nextSleepThreshold = 90;

  private constructor() {}

  public static getInstance(): AutomationScheduler {
    if (!AutomationScheduler.instance) {
      AutomationScheduler.instance = new AutomationScheduler();
    }
    return AutomationScheduler.instance;
  }

  public async start(): Promise<void> {
    if (this.isLoopRunning) return;
    this.isLoopRunning = true;
    const stats = stateTracker.getStats();
    this.nextSleepThreshold = stats.hunts + stats.battles + 90;
    stateTracker.setRunning(true);
    logger.nightmare('🔥 [NIGHTMARE AUTO FARM] DIAKTIFKAN. MENGINCAR HASIL MAKSIMAL... 🔥');

    await commandExecutor.checkRecentMessages();

    this.runLoop().catch(err => {
      logger.error(`Loop error tak terduga: ${err.message}`);
    });
  }

  public stop(): void {
    this.isLoopRunning = false;
    stateTracker.setRunning(false);
    logger.warn('⛔ [NIGHTMARE AUTO FARM] DIHENTIKAN.');
  }

  private async sleep(ms: number): Promise<void> {
    return new Promise(resolve => setTimeout(resolve, ms));
  }

  private getRandomDelay(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  private async runLoop(): Promise<void> {
    while (this.isLoopRunning) {
      const stats = stateTracker.getStats();
      const config = ConfigManager.getInstance().get();

      // Cek apakah sistem sedang di-pause (misal kena Captcha atau Token invalid)
      if (stats.isPaused) {
        const reason = stats.pauseReason.toLowerCase();
        const isBlockingPause = reason.includes('captcha') || reason.includes('token');
        if (config.autoResume && !isBlockingPause) {
          logger.info('AutoResume aktif, mencoba melanjutkan sesi...');
          stateTracker.resume();
        } else {
          await this.sleep(3000);
          continue;
        }
      }

      // 1. AUTO DAILY (Sekali per 24 jam)
      const now = Date.now();
      if (config.autoDaily && (now - this.lastDailyTime > 24 * 60 * 60 * 1000 || this.lastDailyTime === 0)) {
        logger.info('Mengeksekusi auto daily...');
        const cmdDaily = config.cmdDaily || `${config.prefix} daily`;
        await commandExecutor.sendMessage(cmdDaily);
        this.lastDailyTime = now;
        await this.sleep(this.getRandomDelay(2500, 4500));
      }

      // 2. AUTO PRAY / CURSE
      const prayCooldownMs = ((config.intervalPrayMins || 5) * 60 * 1000) + 10000;
      if ((config.autoPray || config.autoCurse) && now - this.lastPrayTime > prayCooldownMs) {
        const target = config.targetCursePrayId ? ` <@${config.targetCursePrayId}>` : '';
        if (config.autoPray) {
          logger.info('Mengeksekusi auto pray...');
          const cmdPray = (config.cmdPray || `${config.prefix} pray`) + target;
          await commandExecutor.sendMessage(cmdPray);
          stateTracker.increment('prays');
        } else if (config.autoCurse) {
          logger.info('Mengeksekusi auto curse...');
          const cmdCurse = (config.cmdCurse || `${config.prefix} curse`) + target;
          await commandExecutor.sendMessage(cmdCurse);
          stateTracker.increment('curses');
        }
        this.lastPrayTime = now;
        await this.sleep(this.getRandomDelay(2000, 3500));
      }

      // 3. AUTO USE GEMS (Dengan interval acak yang natural)
      const gemCooldownMs = ((config.intervalGemMins || 15) * 60 * 1000);
      if (config.autoUseGem && now - this.lastGemTime > gemCooldownMs) {
        const cmdGem = config.cmdUseGem || 'owo use 51 52 53';
        logger.nightmare(`Mengeksekusi auto use gems: "${cmdGem}"`);
        await commandExecutor.sendMessage(cmdGem);
        stateTracker.increment('gemsUsed');
        this.lastGemTime = now;
        await this.sleep(this.getRandomDelay(2200, 3800));
      }

      // 4. AUTO SEND OWO (Delay dinamis & acak alami)
      if (config.autoSendOwo) {
        const cmdSendOwo = config.cmdSendOwo || 'owo';
        await commandExecutor.sendMessage(cmdSendOwo);
        stateTracker.increment('owosSent');
        const baseWait = config.delaySendOwoMs || 2500;
        const owoJitter = this.getRandomDelay(-700, 1200);
        await this.sleep(Math.max(1400, baseWait + owoJitter));
      }

      // 5. AUTO LEVEL QUOTE (Kirim kutipan acak untuk XP leveling)
      if (config.autoLevelQuote && (now - this.lastQuoteTime > 3 * 60 * 1000)) {
        const quote = commandExecutor.getRandomQuote();
        logger.nightmare(`Mengirim quote leveling Nightmare: "${quote}"`);
        await commandExecutor.sendMessage(quote);
        stateTracker.increment('quotesSent');
        this.lastQuoteTime = now;
        await this.sleep(this.getRandomDelay(2500, 4200));
      }

      // 6. CORE LOOP: AUTO HUNT & AUTO BATTLE (Delay dinamis & acak alami)
      if (config.autoHunt) {
        const cmdHunt = config.cmdHunt || `${config.prefix} h`;
        await commandExecutor.sendMessage(cmdHunt);
        stateTracker.increment('hunts');
        const baseWait = config.delayHuntMs || 2500;
        const huntJitter = this.getRandomDelay(-700, 1300);
        await this.sleep(Math.max(1400, baseWait + huntJitter));
      }

      if (config.autoBattle) {
        const cmdBattle = config.cmdBattle || `${config.prefix} b`;
        await commandExecutor.sendMessage(cmdBattle);
        stateTracker.increment('battles');
        const baseWait = config.delayBattleMs || 2500;
        const battleJitter = this.getRandomDelay(-700, 1300);
        await this.sleep(Math.max(1400, baseWait + battleJitter));
      }

      // 6. AUTO SLEEP (Mencegah deteksi bot dengan istirahat 5-12 menit setiap ~90 cycle)
      const currentStats = stateTracker.getStats();
      const totalCycles = currentStats.hunts + currentStats.battles;
      if (config.autoSleep && totalCycles >= this.nextSleepThreshold) {
        this.nextSleepThreshold = totalCycles + 90;
        const sleepMinutes = this.getRandomDelay(5, 12);
        logger.warn(`💤 [AUTO SLEEP] Memulai istirahat natural selama ${sleepMinutes} menit untuk menghindari deteksi...`);
        stateTracker.pause(`Auto Sleep (${sleepMinutes} menit)`);
        await this.sleep(sleepMinutes * 60 * 1000);
        if (!this.isLoopRunning) break;
        stateTracker.resume();
        logger.nightmare('🔥 Bangkit kembali dari tidur, melanjutkan perburuan Nightmare!');
      }

      // Periksa balasan terbaru dari OwO (Captcha, Daily, dll.)
      await commandExecutor.checkRecentMessages();
      if (!this.isLoopRunning) break;

      // Delay natural sebelum siklus berikutnya
      const cycleDelay = this.getRandomDelay(config.minDelayMs || 14000, config.maxDelayMs || 22000);
      logger.info(`Siklus selesai. Menunggu jeda anti-ban ${Math.round(cycleDelay / 1000)} detik...`);
      await this.sleep(cycleDelay);
    }
  }
}

export const automationScheduler = AutomationScheduler.getInstance();
