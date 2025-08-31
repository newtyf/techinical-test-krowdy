import dotenv from 'dotenv';

dotenv.config();

interface Config {
  PORT: number;
  NODE_ENV: string;
  LOG_LEVEL: string;
  DATABASE: {
    URL: string;
  };
  GRAPHQL: {
    PLAYGROUND: boolean;
  };
}

const config: Config = {
  PORT: Number(process.env.PORT) || 3000,
  NODE_ENV: process.env.NODE_ENV || 'development',
  LOG_LEVEL: process.env.LOG_LEVEL || 'info',
  DATABASE: {
    URL: process.env.DATABASE_URL || 'postgresql://localhost:5432/budget_config'
  },
  GRAPHQL: {
    PLAYGROUND: (process.env.NODE_ENV || 'development') === 'development'
  }
};

export default config;