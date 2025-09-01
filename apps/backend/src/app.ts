import express from "express";
import { ApolloServer } from "@apollo/server";
import { expressMiddleware } from "@as-integrations/express5";
import path from "path";

import { typeDefs } from "./graphql/schema";
import { resolvers } from "./graphql/resolvers";
import { config, logger } from "./config";

// Create Express app
const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logging middleware
app.use((req, res, next) => {
  logger.info({
    method: req.method,
    url: req.url,
    userAgent: req.get("User-Agent"),
  });
  next();
});

// Health check endpoint
app.get("/health", (req, res) => {
  logger.info("Health check requested");
  res.json({ status: "OK", timestamp: new Date().toISOString() });
});

// Apollo GraphQL setup
const apolloServer = new ApolloServer({
  typeDefs,
  resolvers,
  introspection: config.GRAPHQL.PLAYGROUND,
});

// Initialize Apollo Server
const initializeApollo = async () => {
  await apolloServer.start();

  app.use(
    "/graphql",
    expressMiddleware(apolloServer, {
      context: async ({ req }: { req: express.Request }) => {
        logger.info({ query: req.body?.operationName }, "GraphQL request");
        return {};
      },
    })
  );
};
initializeApollo().catch((error) => {
  logger.error(error, "Failed to initialize Apollo Server:");
  process.exit(1);
});

// Serve static files from the React build directory
const frontendBuildPath = path.join(__dirname, "../../frontend/dist");
app.use(express.static(frontendBuildPath));

// Handle SPA routing - serve index.html for any non-API routes
app.get(/^(?!\/graphql|\/health).*$/, (req, res) => {
  res.sendFile(path.join(frontendBuildPath, "index.html"));
});

// Error handling middleware
app.use(
  (
    err: Error,
    req: express.Request,
    res: express.Response,
    next: express.NextFunction
  ) => {
    logger.error(err, "Unhandled error:");
    res.status(500).json({ error: "Internal server error" });
  }
);

export { app };
