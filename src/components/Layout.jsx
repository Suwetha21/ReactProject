import React from "react";
import { Box } from "@mui/material";
import Header from "./Header";
import SideBar from "./SideBar";
import { Outlet } from "react-router-dom";

function Layout() {
  return (
    <Box>
      <Header />

      <Box sx={{ display: "flex" }}>
        <Box
          sx={{
            width: 250,
            minHeight: "100vh",
            backgroundColor: "#f5f5f5",
            p: 2,
          }}
        >
          <SideBar />
        </Box>

        <Box sx={{ flexGrow: 1, p: 3 }}>
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}

export default Layout;
