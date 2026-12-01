import { LogEntry } from '../typings/typings.js';

export type LogListener = (entry: LogEntry) => void;

class Logger {
  private static instance: Logger;
  private listeners: LogListener[] = [];
  private logs: LogEntry[] = [];
  private maxLogs = 300;

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public addListener(listener: LogListener): void {
    this.listeners.push(listener);
  }

  public removeListener(listener: LogListener): void {
    this.listeners = this.listeners.filter(l => l !== listener);
  }

  public getLogs(): LogEntry[] {
    return this.logs;
  }

  public log(level: LogEntry['level'], message: string): void {
    const timestamp = new Date().toLocaleTimeString('id-ID', { hour12: false });
    const entry: LogEntry = { timestamp, level, message };
    
    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    const prefix = `[${timestamp}] [NIGHTMARE-${level.toUpperCase()}]`;
    console.log(`${prefix} ${message}`);

    this.listeners.forEach(fn => {
      try {
        fn(entry);
      } catch (err) {
        // ignore
      }
    });
  }

  public info(msg: string): void { this.log('info', msg); }
  public warn(msg: string): void { this.log('warn', msg); }
  public error(msg: string): void { this.log('error', msg); }
  public success(msg: string): void { this.log('success', msg); }
  public nightmare(msg: string): void { this.log('nightmare', msg); }
}

export const logger = Logger.getInstance();
