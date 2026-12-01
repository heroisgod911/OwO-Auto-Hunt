import express from 'express';
import http from 'http';
import { WebSocketServer, WebSocket } from 'ws';
import path from 'path';
import { ConfigManager } from '../config/ConfigManager.js';
import { automationScheduler } from '../core/AutomationScheduler.js';
import { stateTracker } from '../core/StateTracker.js';
import { logger } from '../shared/logger.js';
import { FarmConfig } from '../typings/typings.js';

export class App {
  private app = express();
  private server: http.Server;
  private wss: WebSocketServer;
  private port = 3000;

  constructor() {
    this.server = http.createServer(this.app);
    this.wss = new WebSocketServer({ server: this.server });
  }

  public init(): void {
    const publicPath = path.resolve(process.cwd(), 'public');
    this.app.use(express.static(publicPath));
    this.app.use(express.json());

    // API Routes
    this.app.get('/api/config', (req, res) => {
      res.json(ConfigManager.getInstance().get());
    });

    this.app.post('/api/config', (req, res) => {
      const updated = ConfigManager.getInstance().save(req.body as Partial<FarmConfig>);
      res.json({ success: true, config: updated });
    });

    this.app.post('/api/start', async (req, res) => {
      await automationScheduler.start();
      res.json({ success: true, running: true });
    });

    this.app.post('/api/stop', (req, res) => {
      automationScheduler.stop();
      res.json({ success: true, running: false });
    });

    this.app.get('/api/stats', (req, res) => {
      res.json(stateTracker.getStats());
    });

    // WebSocket Handling
    this.wss.on('connection', (ws: WebSocket) => {
      // Send initial state
      ws.send(JSON.stringify({
        type: 'init',
        config: ConfigManager.getInstance().get(),
        stats: stateTracker.getStats(),
        logs: logger.getLogs()
      }));

      // Handler stats update
      const statsHandler = (stats: any) => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'stats', stats }));
        }
      };

      // Handler log update
      const logHandler = (entry: any) => {
        if (ws.readyState === WebSocket.OPEN) {
          ws.send(JSON.stringify({ type: 'log', entry }));
        }
      };

      stateTracker.addListener(statsHandler);
      logger.addListener(logHandler);

      ws.on('close', () => {
        stateTracker.removeListener(statsHandler);
        logger.removeListener(logHandler);
      });
    });

    this.server.listen(this.port, () => {
      logger.nightmare(`=======================================================`);
      logger.nightmare(`[NIGHTMARE] CONTROL PANEL AKTIF: http://localhost:${this.port}`);
      logger.nightmare(`=======================================================`);
    });
  }
}
