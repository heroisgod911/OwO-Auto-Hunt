import { App } from './App.js';
import { logger } from '../shared/logger.js';

export class Bootstrap {
  public static run(): void {
    // Unhandled Rejections Handler
    process.on('unhandledRejection', (reason: any) => {
      logger.error(`[UnhandledRejection] ${reason?.message || reason}`);
    });

    process.on('uncaughtException', (err: Error) => {
      logger.error(`[UncaughtException] ${err.message}`);
    });

    const app = new App();
    app.init();
  }
}
