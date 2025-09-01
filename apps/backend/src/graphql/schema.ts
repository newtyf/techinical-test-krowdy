export const typeDefs = `#graphql

  type HealthStatus {
    status: String!
    timestamp: String!
  }

  type Plant {
    id: Int!
    name: String!
    operations: [Operation!]!
  }

  type Operation {
    id: Int!
    name: String!
    plant: Plant!
    costs: [IndirectCost!]!
  }

  type VolumeRange {
    id: Int!
    name: String!
    order: Int!
    costs: [IndirectCost!]!
  }

  type IndirectCost {
    id: Int!
    cost: Float!
    operation: Operation!
    volumeRange: VolumeRange!
  }

  type Query {
    hello: String
    health: HealthStatus

    plants: [Plant!]!
    plant(id: Int!): Plant

    operations: [Operation!]!
    operation(id: Int!): Operation

    volumeRanges: [VolumeRange!]!
    volumeRange(id: Int!): VolumeRange

    indirectCosts: [IndirectCost!]!
    indirectCost(id: Int!): IndirectCost
  }

  type Mutation {
    createPlant(name: String!): Plant!
    updatePlant(id: Int!, name: String!): Plant!
    deletePlant(id: Int!): Plant!

    createOperation(name: String!, plantId: Int!): Operation!
    updateOperation(id: Int!, name: String!): Operation!
    deleteOperation(id: Int!): Operation!

    createVolumeRange(name: String!, order: Int!): VolumeRange!
    updateVolumeRange(id: Int!, name: String!, order: Int!): VolumeRange!
    deleteVolumeRange(id: Int!): VolumeRange!

    createIndirectCost(cost: Float!, operationId: Int!, volumeRangeId: Int!): IndirectCost!
    updateIndirectCost(id: Int!, cost: Float!): IndirectCost!
    deleteIndirectCost(id: Int!): IndirectCost!
  }
`;

