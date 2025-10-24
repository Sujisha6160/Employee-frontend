import React from "react";
import { Box, Typography, Button, Paper, Grid } from "@mui/material";
import { Link } from "react-router-dom";

function LandingPage() {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        // px: 3,
        // py: 8,
        // overflow: "hidden",
      }}
    >

      <Box sx={{ position: "relative", zIndex: 1, textAlign: "center", color: "#fff" }}>
        <Typography
          variant="h3"
          fontWeight="bold"
          gutterBottom
        >
          Welcome to Employee Directory
        </Typography>

        <Typography
          variant="h6"
          sx={{
            maxWidth: 700,
            mx: "auto",
            mb: 6,
            color: "#e0e0e0",
          }}
        >
          Manage your team effortlessly — add, edit, and view employees with ease.
        </Typography>

        <Grid container spacing={4} sx={{ justifyContent: "center" }}>
          <Grid item xs={12} sm={6} md={4}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                borderRadius: 4,
                backgroundColor: "rgba(255, 255, 255, 0.9)",
              }}
            >
              <Typography variant="h6" >
                Add Employees
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Quickly add new employees with complete details.
              </Typography>
              <Button
                variant="contained"
                color="primary"
                component={Link}
                to="/addEmployee"
                sx={{ textTransform: "none", fontWeight: "bold" }}
              >
                Add Employee
              </Button>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={4}>
            <Paper
              elevation={6}
              sx={{
                p: 4,
                borderRadius: 4,
                backgroundColor: "rgba(255, 255, 255, 0.9)",
              }}
            >
              <Typography variant="h6" gutterBottom color="primary">
                View Directory
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Explore your team and manage their profiles easily.
              </Typography>
              <Button
                variant="outlined"
                component={Link}
                to="/viewEmployee"
                sx={{
                  textTransform: "none",
                  fontWeight: "bold",
                  borderWidth: 2,
                }}
              >
                View Employees
              </Button>
            </Paper>
          </Grid>
        </Grid>

        <Box sx={{ mt: 8 }}>
          <Typography variant="body1" sx={{ color: "#e0e0e0" }}>
            Start managing your workforce smarter and faster!
          </Typography>
        </Box>
      </Box>
    </Box>
  );
}

export default LandingPage;
