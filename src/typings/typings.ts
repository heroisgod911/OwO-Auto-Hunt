export interface FarmConfig {
  token: string;
  channelId: string;
  prefix: string;
  
  // Custom Commands
  cmdSendOwo: string;
  cmdHunt: string;
  cmdBattle: string;
  cmdPray: string;
  cmdCurse: string;
  cmdDaily: string;
  cmdUseGem: string;

  // Custom Timing (Intervals in ms or mins)
  delaySendOwoMs: number;
  delayHuntMs: number;
  delayBattleMs: number;
  intervalPrayMins: number;
  intervalGemMins: number;

  // Modul Toggles
  autoSendOwo: boolean;
  autoHunt: boolean;
  autoBattle: boolean;
  autoPray: boolean;
  autoCurse: boolean;
  targetCursePrayId: string;
  autoDaily: boolean;
  autoUseGem: boolean;
  autoSleep: boolean;
  autoResume: boolean;
  autoLevelQuote: boolean;
  
  // Rate Limit & Timing
  minDelayMs: number;
  maxDelayMs: number;
  webhookUrl?: string;

  // Custom Banner
  bannerTitle?: string;
  bannerSubtitle?: string;
  bannerImageUrl?: string;
}

export interface FarmStats {
  owosSent: number;
  hunts: number;
  battles: number;
  prays: number;
  curses: number;
  gemsUsed: number;
  dailyClaimed: boolean;
  quotesSent: number;
  captchasDetected: number;
  captchasSolved: number;
  uptimeSeconds: number;
  startTime: number;
  isRunning: boolean;
  isPaused: boolean;
  pauseReason: string;
}

export interface LogEntry {
  timestamp: string;
  level: 'info' | 'warn' | 'error' | 'success' | 'nightmare';
  message: string;
}
