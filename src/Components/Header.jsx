import React from "react";
import { AppBar, Toolbar, Typography, Button, Box } from "@mui/material";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();
  const isActive = (path) => location.pathname === path;

  return (
    <>
    <AppBar
      position="static"
      elevation={6}
      sx={{
        background: "linear-gradient(90deg, #000000 0%)",
        paddingY: 1,
      }}
    >
      <Toolbar sx={{ display: "flex", justifyContent: "space-between" }}>
        <Typography
          variant="h5"
          component={Link}
          to="/"
          sx={{
            color: "white",
            textDecoration: "none",
            fontWeight: "bold",
            letterSpacing: 1,
          }}
        >
          Employee Directory
        </Typography>

        <Box sx={{ display: "flex", gap: 2 }}>
          {[
            { path: "/", label: "Home" },
            { path: "/addEmployee", label: "Add Employee" },
            { path: "/viewEmployee", label: "View Employees" },
          ].map((item) => (
            <Button
              key={item.path}
              component={Link}
              to={item.path}
              sx={{
                color: "white",
                borderRadius: 3,
                textTransform: "none",
                paddingX: 3,
              }}
            >
              {item.label}
            </Button>
          ))}
        </Box>
      </Toolbar>
    </AppBar>
    </>
    
  );
}

export default Header;
