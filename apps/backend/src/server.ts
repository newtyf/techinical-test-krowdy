import { app } from './app';
import { config, logger } from './config';

const server = app.listen(config.PORT, () => {
  logger.info(`🚀 Server running on port ${config.PORT}`);
  logger.info(`📊 Health check available at http://localhost:${config.PORT}/health`);
  logger.info(`🔮 GraphQL endpoint available at http://localhost:${config.PORT}/graphql`);
  logger.info(`🌐 React application served at http://localhost:${config.PORT}`);
  logger.info(`🌍 Environment: ${config.NODE_ENV}`);
});

// Graceful shutdown
process.on('SIGTERM', () => {
  logger.info('SIGTERM received, shutting down gracefully');
  server.close(() => {
    logger.info('Process terminated');
    process.exit(0);
  });
});

process.on('SIGINT', () => {
  logger.info('SIGINT received, shutting down gracefully');
  server.close(() => {
    logger.info('Process terminated');
    process.exit(0);
  });
});
