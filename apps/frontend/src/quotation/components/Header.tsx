import { Box, Button, Drawer, TextField } from "@mui/material";
import { useState } from "react";
import { CreateOperationForm } from "./CreateOperationForm";
import { useStore } from "../../store/store";


export const Header = () => {
  const [openDrawer, setOpenDrawer] = useState(false);

  return (
    <Box
      sx={{
        display: "flex",
        alignItems: "center",
        gap: "20px",
        padding: "10px",
        height: "66px",
        width: "100%",
        borderBottom: 2,
        borderColor: "divider",
        bgcolor: "background.paper",
      }}
    >
      <TextField variant='outlined' label='Buscar operación' size='small' />
      <Button
        variant='contained'
        size='large'
        sx={{
          bgcolor: "secondary.main",
          color: "secondary.contrastText",
          borderRadius: "40px",
          border: 1,
          borderColor: "secondary.light",
        }}
      >
        Buscar
      </Button>
      <Button
        variant='contained'
        size='large'
        sx={{
          bgcolor: "secondary.main",
          color: "secondary.contrastText",
          borderRadius: "40px",
          border: 1,
          borderColor: "secondary.light",
        }}
        onClick={() => {
          setOpenDrawer(true);
        }}
      >
        Crear Operación
      </Button>
      <Drawer
        anchor={"right"}
        open={openDrawer}
        onClose={() => {
          setOpenDrawer(false);
        }}
      >
        <CreateOperationForm />
      </Drawer>
    </Box>
  );
};
