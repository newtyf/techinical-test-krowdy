export const typeDefs = `#graphql
  type Query {
    hello: String
    health: HealthStatus
  }

  type HealthStatus {
    status: String!
    timestamp: String!
  }
`;

