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
} from "@mui/material";
import { Header } from "../components/Header";
import { useStore } from "../../store/store";
import { useQuery } from "@apollo/client/react";
import { GET_PLANT_WITH_OPERATIONS, GET_VOLUME_RANGES } from "../../services/queries";
import type { Plant, VolumeRange } from "../../types";
import { Cyclone } from "@mui/icons-material";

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
  const { data: volumeRangesData } = useQuery<{ volumeRanges: VolumeRange[] }>(
    GET_VOLUME_RANGES
  );

  const {data: plantWithOperationsData} = useQuery<{ plant: Plant }>(
    GET_PLANT_WITH_OPERATIONS, {
      variables: { id: plant?.id },
    }
  );

  if (!plantWithOperationsData || !volumeRangesData) {
    return <p>loading...</p>;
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
                  <StyledTableCell align='right'>{cell.name}</StyledTableCell>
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
                  {row.costs.map((item) => (
                    <StyledTableCell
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
