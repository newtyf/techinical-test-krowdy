export const resolvers = {
  Query: {
    hello: () => 'Hello World!',
    health: () => ({
      status: 'OK',
      timestamp: new Date().toISOString()
    })
  }
};

