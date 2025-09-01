import { gql } from "@apollo/client";

export const GET_PLANTS = gql`
  query GetPlants {
    plants {
      id
      name
    }
  }
`;

export const GET_VOLUME_RANGES = gql`
  query GetAllVolumeRanges {
    volumeRanges {
      id
      name
      order
    }
  }
`;

export const GET_PLANT_WITH_OPERATIONS = gql`
  query GetPlantWithOperations($id: Int!) {
    plant(id: $id) {
      id
      name
      operations {
        id
        name
        costs {
          id
          cost
          volumeRange {
            id
            name
            order
          }
        }
      }
    }
  }
`;
