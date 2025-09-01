import { useQuery, useMutation } from "@apollo/client/react";
import { Box, Button, TextField, Typography, CircularProgress } from "@mui/material";
import type { VolumeRange } from "../../types";
import {
  GET_PLANT_WITH_OPERATIONS,
  GET_VOLUME_RANGES,
} from "../../services/queries";
import {
  CREATE_OPERATION,
  CREATE_INDIRECT_COST,
} from "../../services/mutations";
import { useStore } from "../../store/store";
import { useState } from "react";

// GraphQL Response Types
interface CreateOperationResponse {
  createOperation: {
    id: number;
    name: string;
  };
}

interface CreateIndirectCostResponse {
  createIndirectCost: {
    id: number;
    cost: number;
  };
}

export const CreateOperationForm = () => {
  const [name, setName] = useState("");
  const [costs, setCosts] = useState<{ [key: number]: number }>({});
  const [loading, setLoading] = useState(false);
  const { plant } = useStore((state) => state);

  // Query
  const { data: volumeRangesData } = useQuery<{ volumeRanges: VolumeRange[] }>(
    GET_VOLUME_RANGES
  );

  // Mutations
  const [createOperation] = useMutation<CreateOperationResponse>(
    CREATE_OPERATION,
    {
      refetchQueries: [GET_PLANT_WITH_OPERATIONS],
    }
  );
  const [createIndirectCost] = useMutation<CreateIndirectCostResponse>(
    CREATE_INDIRECT_COST,
    {
      refetchQueries: [GET_PLANT_WITH_OPERATIONS],
    }
  );

  const handleCostChange = (volumeRangeId: number, value: string) => {
    setCosts((prev) => ({
      ...prev,
      [volumeRangeId]: parseFloat(value) || 0,
    }));
  };

  const handleSubmit = async () => {
    if (!name) {
      alert("Ingrese el nombre de la operación");
      return;
    }

    setLoading(true);

    try {
      // Create operation
      const operationResult = await createOperation({
        variables: { name, plantId: plant?.id },
      });

      const operationId = operationResult.data?.createOperation?.id;

      // Create costs (only if > 0)
      const costsToCreate = Object.entries(costs).filter(
        ([, cost]) => cost > 0
      );

      await Promise.all(
        costsToCreate.map(([volumeRangeId, cost]) =>
          createIndirectCost({
            variables: {
              cost,
              operationId,
              volumeRangeId: parseInt(volumeRangeId),
            },
          })
        )
      );

      // Reset form
      setName("");
      setCosts({});
    } catch (error) {
      alert("Error al crear la operación");
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const sortedVolumeRanges = volumeRangesData?.volumeRanges
    ? [...volumeRangesData.volumeRanges].sort((a, b) => a.order - b.order)
    : [];

  return (
    <Box
      sx={{
        padding: "20px",
        maxWidth: "300px",
      }}
    >
      <Typography variant='h5' mb='10px'>
        Crear Operación
      </Typography>

      <TextField
        sx={{ mb: "10px" }}
        label='Nombre de la operación'
        variant='outlined'
        type='text'
        fullWidth
        required
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <Typography variant='h5' mb='10px'>
        Agregue los costos por volumen
      </Typography>

      {sortedVolumeRanges.map((item) => (
        <TextField
          key={item.id}
          sx={{ mb: "10px" }}
          label={`Costo por ${item.name}`}
          variant='outlined'
          type='number'
          fullWidth
          value={costs[item.id] || ""}
          onChange={(e) => handleCostChange(item.id, e.target.value)}
        />
      ))}

      <Button
        variant='contained'
        size='large'
        sx={{
          bgcolor: "secondary.main",
          color: "secondary.contrastText",
          borderRadius: "10px",
          border: 1,
          borderColor: "secondary.light",
          position: "relative",
        }}
        onClick={handleSubmit}
        fullWidth
        disabled={loading}
      >
        {loading && (
          <CircularProgress
            size={20}
            sx={{
              color: "secondary.contrastText",
              position: "absolute",
              left: "12px",
            }}
          />
        )}
        {loading ? "Creando..." : "Crear"}
      </Button>
    </Box>
  );
};
