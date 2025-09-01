import { gql } from "@apollo/client";

export const CREATE_OPERATION = gql`
  mutation CreateOperation($name: String!, $plantId: Int!) {
    createOperation(name: $name, plantId: $plantId) {
      id name
    }
  }
`;

export const CREATE_INDIRECT_COST = gql`
  mutation CreateIndirectCost($cost: Float!, $operationId: Int!, $volumeRangeId: Int!) {
    createIndirectCost(cost: $cost, operationId: $operationId, volumeRangeId: $volumeRangeId) {
      id cost
    }
  }
`;