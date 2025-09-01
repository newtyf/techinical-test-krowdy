import { Grid } from "@mui/material";
import { Outlet } from "react-router";
import { SideBar } from "../components/SideBar";

export const QuotationLayout = () => {
  return (
    <Grid
      container
      sx={{
        height: "100vh",
        bgcolor: "background.default",
      }}
    >
      <Grid size={2} width={"fit-content"}>
        <SideBar />
      </Grid>
      <Grid size={10} flex={1}>
        <Outlet />
      </Grid>
    </Grid>
  );
};
