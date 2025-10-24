import React from "react";
import { Box, Typography, Link as MuiLink } from "@mui/material";

function Footer() {
  return (
    <Box
      component="footer"
      sx={{
        background: "linear-gradient(90deg, #000000 0%)",
        color: "white",
        py: 4,
        px: { xs: 3, md: 8 },
        textAlign: "center",
        mt: "auto",
      }}
    >
      <Typography variant="h6" sx={{ mb: 1 }}>
        Employee Directory
      </Typography>
      <Typography variant="body2" sx={{ mb: 1 }}>
        © {new Date().getFullYear()} Employee Directory. All rights reserved.
      </Typography>
    </Box>
  );
}

export default Footer;
