import React, { useEffect, useState } from "react";
import { Box, TextField, Button, Typography, Paper } from "@mui/material";
import { useNavigate, useParams } from "react-router-dom";
import { getAEmployeeAPI, updateEmployeeAPI } from "../Service/allAPI";

function EditEmployee() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [employee, setEmployee] = useState({
    name: "",
    jobTitle: "",
    department: "",
    location: "",
    email: "",
  });

  const fetchEmployee = async () => {
    try {
      const result = await getAEmployeeAPI(id);
      if (result.status >= 200 && result.status < 300) {
        setEmployee(result.data);
      } else {
        alert("Failed to fetch employee details");
      }
    } catch (error) {
      console.error("Error fetching employee:", error);
    }
  };

  useEffect(() => {
    fetchEmployee();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEmployee({ ...employee, [name]: value });
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const result = await updateEmployeeAPI(id, employee);
      if (result.status >= 200 && result.status < 300) {
        alert("Employee updated successfully");
        navigate("/viewEmployee");
      } else {
        alert("Failed to update employee");
      }
    } catch (error) {
      console.error("Error updating employee:", error);
    }
  };

  return (
    <Box
      sx={{
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        minHeight: "100vh",
        p: 2,
        backgroundImage: "url('https://vunela.com/wp-content/uploads/2019/04/arlington-research-kN_kViDchA0-unsplash-scaled.jpg')", // replace with your image path
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <Paper
        elevation={3}
        sx={{
          p: 4,
          width: "100%",
          maxWidth: 500,
          borderRadius: 3,
          backgroundColor: "rgba(255, 255, 255, 0.9)", // makes form readable over image
        }}
      >
        <Typography
          variant="h5"
          align="center"
          gutterBottom
          sx={{ fontWeight: "bold", color: "#080808ff" }}
        >
          Edit Employee
        </Typography>

        <form onSubmit={handleUpdate}>
          <TextField
            label="Full Name"
            name="name"
            value={employee.name}
            onChange={handleChange}
            fullWidth
            required
            margin="normal"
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
          />

          <Box sx={{ mt: 3, textAlign: "center" }}>
            <Button
              type="submit"
              variant="contained"
              color="primary"
              sx={{ mr: 2 }}
            >
              Update Employee
            </Button>
            <Button
              variant="outlined"
              color="secondary"
              onClick={() => navigate("/viewEmployee")}
            >
              Cancel
            </Button>
          </Box>
        </form>
      </Paper>
    </Box>
  );
}

export default EditEmployee;
