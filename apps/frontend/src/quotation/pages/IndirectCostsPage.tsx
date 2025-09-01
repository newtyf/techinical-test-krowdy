import {
  Box,
  styled,
  Table,
  TableBody,
  TableCell,
  tableCellClasses,
  TableContainer,
  TableHead,
  TableRow,
  Alert,
} from "@mui/material";
import { Header } from "../components/Header";
import { useStore } from "../../store/store";
import { useQuery } from "@apollo/client/react";
import { GET_PLANT_WITH_OPERATIONS, GET_VOLUME_RANGES } from "../../services/queries";
import type { Plant, VolumeRange } from "../../types";
import { Cyclone } from "@mui/icons-material";
import { TableSkeleton } from "../../components/LoadingSpinner";

const StyledTableCell = styled(TableCell)(({ theme }) => ({
  [`&.${tableCellClasses.head}`]: {
    backgroundColor: theme.palette.common.black,
    color: theme.palette.common.white,
  },
  [`&.${tableCellClasses.body}`]: {
    fontSize: 14,
  },
}));

const StyledTableRow = styled(TableRow)(({ theme }) => ({
  "&:nth-of-type(odd)": {
    backgroundColor: theme.palette.action.hover,
  },
  // hide last border
  "&:last-child td, &:last-child th": {},
}));

export const IndirectCostsPage = () => {
  const plant = useStore((state) => state.plant);
  
  const { 
    data: volumeRangesData, 
    loading: volumeRangesLoading, 
    error: volumeRangesError 
  } = useQuery<{ volumeRanges: VolumeRange[] }>(GET_VOLUME_RANGES);

  const {
    data: plantWithOperationsData,
    loading: plantOperationsLoading,
    error: plantOperationsError
  } = useQuery<{ plant: Plant }>(GET_PLANT_WITH_OPERATIONS, {
    variables: { id: plant?.id },
    skip: !plant?.id, // Skip query if no plant is selected
  });

  // Show error states
  if (volumeRangesError || plantOperationsError) {
    return (
      <Box
        sx={{
          bgcolor: "background.paper",
          width: "100%",
          height: "100%",
        }}
      >
        <Header />
        <Box padding={"10px"}>
          <Alert severity="error" sx={{ borderRadius: "10px" }}>
            Error al cargar los datos: {volumeRangesError?.message || plantOperationsError?.message}
          </Alert>
        </Box>
      </Box>
    );
  }

  // Show loading state with skeleton
  if (volumeRangesLoading || plantOperationsLoading) {
    return (
      <Box
        sx={{
          bgcolor: "background.paper",
          width: "100%",
          height: "100%",
        }}
      >
        <Header />
        <TableSkeleton 
          rows={plantWithOperationsData?.plant?.operations?.length || 5} 
          columns={(volumeRangesData?.volumeRanges?.length || 3) + 1} 
        />
      </Box>
    );
  }

  // Show message if no plant is selected
  if (!plant) {
    return (
      <Box
        sx={{
          bgcolor: "background.paper",
          width: "100%",
          height: "100%",
        }}
      >
        <Header />
        <Box padding={"10px"}>
          <Alert severity="info" sx={{ borderRadius: "10px" }}>
            Por favor seleccione una planta para ver los costos indirectos.
          </Alert>
        </Box>
      </Box>
    );
  }

  // Show message if no data is available
  if (!plantWithOperationsData || !volumeRangesData) {
    return (
      <Box
        sx={{
          bgcolor: "background.paper",
          width: "100%",
          height: "100%",
        }}
      >
        <Header />
        <Box padding={"10px"}>
          <Alert severity="warning" sx={{ borderRadius: "10px" }}>
            No se encontraron datos disponibles.
          </Alert>
        </Box>
      </Box>
    );
  }

  return (
    <Box
      sx={{
        bgcolor: "background.paper",
        width: "100%",
        height: "100%",
      }}
    >
      <Header />
      <Box padding={"10px"}>
        <TableContainer
          component={Box}
          sx={{ border: 2, borderColor: "divider", borderRadius: "10px" }}
        >
          <Table sx={{ minWidth: 700 }} aria-label='customized table'>
            <TableHead>
              <StyledTableRow>
                <StyledTableCell
                  sx={{
                    borderRight: 2,
                    borderColor: "divider",
                  }}
                >
                  Operación
                </StyledTableCell>
                {volumeRangesData.volumeRanges.map((cell) => (
                  <StyledTableCell key={cell.id} align='right'>{cell.name}</StyledTableCell>
                ))}
              </StyledTableRow>
            </TableHead>
            <TableBody>
              {plantWithOperationsData?.plant.operations.map((row) => (
                <StyledTableRow key={row.id}>
                  <StyledTableCell
                    component='th'
                    scope='row'
                    sx={{
                      bgcolor: "background.paper",
                      borderRight: 2,
                      borderColor: "divider",
                      display: "flex",
                      alignItems: "center",
                      color: "text.secondary",
                    }}
                  >
                    <Cyclone sx={{ mr: "5px" }} color='error' />
                    {row.name}
                  </StyledTableCell>
                  {row.costs.map((item, index) => (
                    <StyledTableCell
                      key={index}
                      align='right'
                      sx={{
                        bgcolor: "background.default",
                        borderRight: 1,
                        borderColor: "divider",
                        color: "text.secondary",
                      }}
                    >
                      {item.cost.toFixed(3)}
                    </StyledTableCell>
                  ))}
                </StyledTableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};
