import { FarmStats } from '../typings/typings.js';

export class StateTracker {
  private static instance: StateTracker;
  private stats: FarmStats = {
    owosSent: 0,
    hunts: 0,
    battles: 0,
    prays: 0,
    curses: 0,
    gemsUsed: 0,
    dailyClaimed: false,
    quotesSent: 0,
    captchasDetected: 0,
    captchasSolved: 0,
    uptimeSeconds: 0,
    startTime: Date.now(),
    isRunning: false,
    isPaused: false,
    pauseReason: ''
  };

  private listeners: ((stats: FarmStats) => void)[] = [];

  private constructor() {
    setInterval(() => {
      if (this.stats.isRunning && !this.stats.isPaused) {
        this.stats.uptimeSeconds = Math.floor((Date.now() - this.stats.startTime) / 1000);
        this.notify();
      }
    }, 1000);
  }

  public static getInstance(): StateTracker {
    if (!StateTracker.instance) {
      StateTracker.instance = new StateTracker();
    }
    return StateTracker.instance;
  }

  public getStats(): FarmStats {
    return { ...this.stats };
  }

  public addListener(listener: (stats: FarmStats) => void): void {
    this.listeners.push(listener);
  }

  public removeListener(listener: (stats: FarmStats) => void): void {
    this.listeners = this.listeners.filter(l => l !== listener);
  }

  public notify(): void {
    const copy = this.getStats();
    this.listeners.forEach(fn => fn(copy));
  }

  public setRunning(running: boolean): void {
    this.stats.isRunning = running;
    if (running) {
      this.stats.startTime = Date.now();
      this.stats.isPaused = false;
      this.stats.pauseReason = '';
    }
    this.notify();
  }

  public pause(reason: string): void {
    this.stats.isPaused = true;
    this.stats.pauseReason = reason;
    this.notify();
  }

  public resume(): void {
    this.stats.isPaused = false;
    this.stats.pauseReason = '';
    this.notify();
  }

  public increment(key: keyof Omit<FarmStats, 'isRunning' | 'isPaused' | 'pauseReason' | 'startTime' | 'uptimeSeconds' | 'dailyClaimed'>, amount = 1): void {
    (this.stats[key] as number) += amount;
    this.notify();
  }

  public setDailyClaimed(val: boolean): void {
    this.stats.dailyClaimed = val;
    this.notify();
  }
}

export const stateTracker = StateTracker.getInstance();
