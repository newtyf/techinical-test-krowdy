import pino from 'pino';
import config from './config';

const loggerConfig = {
  level: config.LOG_LEVEL || 'info',
  transport: config.NODE_ENV !== "production" ? {
    target: 'pino-pretty',
    options: {
      colorize: true,
      translateTime: 'SYS:standard',
      ignore: 'pid,hostname',
      levelFirst: true,
      messageFormat: '{msg}',
      errorLikeObjectKeys: ['err', 'error']
    }
  } : undefined
};

// Create logger instance
const logger = pino(loggerConfig);

export default logger;
