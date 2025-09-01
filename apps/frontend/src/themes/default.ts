import { createTheme } from "@mui/material/styles";

export const defaultTheme = createTheme({
  palette: {
    mode: "light",

    // Colores base principales
    primary: {
      main: "#262626", // eerie_black.DEFAULT
      light: "#525252", // eerie_black.600
      dark: "#0f0f0f", // eerie_black.200
      contrastText: "#ffffff",
    },
    secondary: {
      main: "#e6f7ff", // alice_blue.DEFAULT
      light: "#85d8ff", // alice_blue.400
      dark: "#0084c2", // alice_blue.200
      contrastText: "#004261", // alice_blue.100
    },

    background: {
      default: "#f7f8fa", // seasalt.DEFAULT
      paper: "#f2f4f7", // anti-flash_white.DEFAULT
    },
    text: {
      primary: "#262626", // eerie_black.DEFAULT
      secondary: "#7d7d7d", // eerie_black.700
    },
    divider: "#D7DCE6",
  },
});
