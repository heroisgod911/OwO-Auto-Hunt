import { ConfigManager } from '../config/ConfigManager.js';
import { logger } from '../shared/logger.js';
import { stateTracker } from './StateTracker.js';
import { owoHandler } from '../handlers/owoHandler.js';
import { quotes } from '../typings/quotes.js';

export class CommandExecutor {
  private static instance: CommandExecutor;
  private lastCheckedMessageId: string | null = null;

  private constructor() {}

  public static getInstance(): CommandExecutor {
    if (!CommandExecutor.instance) {
      CommandExecutor.instance = new CommandExecutor();
    }
    return CommandExecutor.instance;
  }

  /**
   * Mengirim pesan Discord melalui API v9 direct HTTPS (menggunakan token user)
   */
  public async sendMessage(content: string): Promise<boolean> {
    const config = ConfigManager.getInstance().get();
    if (!config.token || !config.channelId) {
      logger.error('Token atau Channel ID belum diatur di Control Panel!');
      return false;
    }

    try {
      const url = `https://discord.com/api/v9/channels/${config.channelId}/messages`;
      const response = await fetch(url, {
        method: 'POST',
        headers: {
          'Authorization': config.token,
          'Content-Type': 'application/json',
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        },
        body: JSON.stringify({ content })
      });

      if (!response.ok) {
        if (response.status === 429) {
          const rateLimitData = await response.json().catch(() => ({ retry_after: 5 })) as { retry_after?: number };
          const waitTime = (rateLimitData.retry_after || 5) * 1000;
          logger.warn(`Rate limit terdeteksi! Menunggu ${waitTime / 1000} detik...`);
          await new Promise(r => setTimeout(r, waitTime));
          return false;
        } else if (response.status === 401) {
          logger.error('Discord Token INVALID atau Unauthorized (401)! Cek kembali token di Control Panel.');
          stateTracker.pause('Discord Token Tidak Valid');
          return false;
        } else {
          logger.error(`Discord API error: ${response.status} ${response.statusText}`);
          return false;
        }
      }

      logger.nightmare(`Command Terkirim: "${content}"`);
      return true;
    } catch (err: any) {
      logger.error(`Gagal mengirim command "${content}": ${err.message}`);
      return false;
    }
  }

  public async checkRecentMessages(): Promise<void> {
    const config = ConfigManager.getInstance().get();
    if (!config.token || !config.channelId) return;

    try {
      const query = this.lastCheckedMessageId
        ? `after=${encodeURIComponent(this.lastCheckedMessageId)}&limit=10`
        : 'limit=1';
      const url = `https://discord.com/api/v9/channels/${config.channelId}/messages?${query}`;
      const response = await fetch(url, {
        method: 'GET',
        headers: {
          'Authorization': config.token,
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
        }
      });

      if (!response.ok) {
        if (response.status === 401) {
          logger.error('Discord Token INVALID atau Unauthorized (401)! Cek kembali token di Control Panel.');
          stateTracker.pause('Discord Token Tidak Valid');
        }
        return;
      }

      const messages = (await response.json()) as Array<{
        id: string;
        content?: string;
        author?: { id?: string; username?: string };
      }>;

      if (!Array.isArray(messages) || messages.length === 0) return;

      // Baseline check on startup: record newest message ID without triggering on old history
      if (!this.lastCheckedMessageId) {
        this.lastCheckedMessageId = messages[0].id;
        return;
      }

      // Process oldest-to-newest and advance cursor to newest message ID
      const ordered = [...messages].reverse();
      this.lastCheckedMessageId = messages[0].id;
      for (const msg of ordered) {
        owoHandler.handleMessage(
          msg.author?.id ?? '',
          msg.author?.username ?? '',
          msg.content ?? ''
        );
      }
    } catch {
      // Ignore transient network errors during polling
    }
  }

  public getRandomQuote(): string {
    const idx = Math.floor(Math.random() * quotes.length);
    return quotes[idx];
  }
}

export const commandExecutor = CommandExecutor.getInstance();
