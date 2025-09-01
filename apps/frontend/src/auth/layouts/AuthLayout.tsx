import { Grid } from "@mui/material";
import { Outlet } from "react-router";

export const AuthLayout = () => {
  return (
    <Grid
      container
      sx={{
        height: "100vh",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      <Grid size={6}>
        <Outlet />
      </Grid>
    </Grid>
  );
};
