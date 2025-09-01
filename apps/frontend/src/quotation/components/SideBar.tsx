import {
  Box,
  FormControl,
  InputLabel,
  List,
  ListItem,
  ListItemButton,
  ListItemText,
  MenuItem,
  Select,
  type SelectChangeEvent,
} from "@mui/material";

import { useLazyQuery, useQuery } from "@apollo/client/react";
import { useLocation, useNavigate } from "react-router";
import { useStore } from "../../store/store";

import { GET_PLANT_WITH_OPERATIONS, GET_PLANTS } from "../../services/queries";
import type { Plant } from "../../types";
import { useState } from "react";

const menu = [
  { id: 1, title: "1. Precio Base", to: "/prices" },
  { id: 2, title: "2. Waste", to: "/waste" },
  { id: 3, title: "3. Costos Indirectos", to: "/indirect_costs" },
  { id: 4, title: "4. Tipo de Cliente", to: "/clients" },
  { id: 5, title: "5. Comisiones", to: "/commissions" },
];

export const SideBar = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const [selectedPlant, setSelectedPlant] = useState("");

  const { setPlant } = useStore((state) => state);

  const { data } = useQuery<{ plants: Plant[] }>(GET_PLANTS);
  const [getPlantWithOperations] = useLazyQuery<{ plant: Plant }>(
    GET_PLANT_WITH_OPERATIONS
  );

  const handleChangePlant = async (event: SelectChangeEvent) => {
    setSelectedPlant(event.target.value);

    const { data } = await getPlantWithOperations({
      variables: { id: Number(event.target.value) },
    });

    setPlant(data?.plant);
  };

  const handleListItemClick = (item: {
    id: number;
    title: string;
    to: string;
  }) => {
    navigate(item.to);
  };
  return (
    <Box
      sx={{
        width: "100%",
        height: "100%",
        bgcolor: "background.default",
        minWidth: "240px",
        borderRight: 3,
        borderColor: "divider",
      }}
    >
      <List
        component='nav'
        aria-label='main mailbox folders'
        sx={{ borderBottom: 2, borderBottomColor: "divider" }}
      >
        <ListItem>
          <img
            src='/krowdy.png'
            width={34}
            height={34}
            style={{ marginRight: "20px" }}
            alt='logo krowdy'
          />
          <ListItemText primary='Krowdy Test' />
        </ListItem>
      </List>
      <List component='nav' aria-label='secondary mailbox folder'>
        <ListItem>
          <FormControl fullWidth>
            <InputLabel id='plant-select-label'>
              Seleccione una Planta
            </InputLabel>
            <Select
              value={selectedPlant}
              onChange={handleChangePlant}
              labelId='plant-select-label'
              id='plant-select'
              label='Seleccione una Planta'
              fullWidth
            >
              {data?.plants &&
                data.plants.map((plant) => (
                  <MenuItem key={plant.id} value={plant.id}>
                    {plant.name}
                  </MenuItem>
                ))}
            </Select>
          </FormControl>
        </ListItem>
        {menu.map((item) => (
          <ListItemButton
            key={item.id}
            sx={[
              {
                "&.Mui-selected": {
                  borderTop: 3,
                  borderBottom: 3,
                  borderTopColor: "secondary.light",
                  borderBottomColor: "secondary.light",
                  bgcolor: "secondary.main",
                },
                "&.Mui-selected:hover": {
                  bgcolor: "secondary.main",
                },
                "&:hover": {
                  bgcolor: "secondary.main",
                },
                height: 40,
              },
            ]}
            selected={location.pathname === item.to}
            onClick={() => handleListItemClick(item)}
          >
            <ListItemText
              primary={item.title}
              sx={[
                {
                  "&.MuiListItemText-dense": {
                    fontWeight: "700",
                  },
                },
              ]}
            />
          </ListItemButton>
        ))}
      </List>
    </Box>
  );
};
