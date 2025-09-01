import { Typography, Box, Button, TextField } from "@mui/material";
import { useNavigate } from "react-router";

export const LoginPage = () => {
  const navigate = useNavigate();

  const login = () => {
    navigate("/");
  };

  return (
    <Box
      sx={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        padding: "30px",
        bgcolor: "secondary.main",
      }}
    >
      <Typography variant='h4' align='center' sx={{ mb: "20px" }}>
        Iniciar Sesión
      </Typography>
      <TextField
        label='Correo electrónico'
        variant='filled'
        focused
        fullWidth
        sx={{ mb: "20px" }}
      />
      <TextField
        label='Contraseña'
        variant='filled'
        focused
        fullWidth
        sx={{ mb: "20px" }}
      />
      <Button variant='contained' onClick={login}>
        Iniciar Sesión
      </Button>
    </Box>
  );
};
