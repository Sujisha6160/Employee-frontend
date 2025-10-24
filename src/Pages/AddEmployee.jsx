import React, { useState, useRef } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
} from "@mui/material";
import { useNavigate } from "react-router-dom";
import { addEmployeeAPI } from "../Service/allAPI";
import Swal from "sweetalert2";

function AddEmployee() {
  const navigate = useNavigate();
  const nameRef = useRef(null);

  const [employee, setEmployee] = useState({
    name: "",
    jobTitle: "",
    department: "",
    location: "",
    email: "",
  });

  // Handle input change
  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  // Handle form submit
  const handleAddEmployee = async (e) => {
    e.preventDefault();
    try {
      const result = await addEmployeeAPI(employee);
      if (result.status >= 200 && result.status < 300) {
        Swal.fire({
          title: "Employee Added!",
          text: "New employee has been successfully added.",
          icon: "success",
          confirmButtonColor: "#1976d2",
        });

        setEmployee({
          name: "",
          jobTitle: "",
          department: "",
          location: "",
          email: "",
        });

        if (nameRef.current) nameRef.current.focus();
      } else {
        Swal.fire({
          icon: "error",
          title: "Oops...",
          text: "Something went wrong while adding the employee.",
        });
      }
    } catch (error) {
      console.error("Error adding employee:", error);
      Swal.fire({
        icon: "error",
        title: "Network Error",
        text: "Please check your server connection.",
      });
    }
  };

  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=1950&q=80')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        p: 2,
        position: "relative",
      }}
    >
      <Box
        sx={{
          position: "absolute",
          top: 0,
          left: 0,
          width: "100%",
          height: "100%",
          bgcolor: "rgba(0, 0, 0, 0.45)",
          zIndex: 0,
        }}
      />

      <Paper
        elevation={6}
        sx={{
          position: "relative",
          zIndex: 1,
          p: 5,
          width: "100%",
          maxWidth: 500,
          borderRadius: 4,
          backdropFilter: "blur(8px)",
          backgroundColor: "rgba(255,255,255,0.9)",
          boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
        }}
      >
        <Typography
          variant="h5"
          align="center"
          gutterBottom
          sx={{
            fontWeight: "bold",
            color: "#080808ff",
            mb: 3,
            textShadow: "1px 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          Add New Employee
        </Typography>

        <form onSubmit={handleAddEmployee}>
          <TextField
            label="Full Name"
            name="name"
            value={employee.name}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
            inputRef={nameRef}
          />
          <TextField
            label="Job Title"
            name="jobTitle"
            value={employee.jobTitle}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Department"
            name="department"
            value={employee.department}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Location"
            name="location"
            value={employee.location}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
          />
          <TextField
            label="Email"
            name="email"
            value={employee.email}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
            type="email"
          />

          <Box sx={{ mt: 4, textAlign: "center" }}>
            <Button
              type="submit"
              variant="contained"
              sx={{
                backgroundColor: "#0a0a0aff",
                px: 4,
                py: 1.2,
                fontWeight: "bold",
                textTransform: "none",
                mr: 2,
              }}
            >
              Add Employee
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/viewEmployee")}
              sx={{
                px: 3,
                py: 1.2,
                fontWeight: "bold",
                textTransform: "none",
              }}
            >
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}

export default AddEmployee;
