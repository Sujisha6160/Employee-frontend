import React, { useEffect, useState } from "react";
import {
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Button,
} from "@mui/material";
import { Link } from "react-router-dom";
import { getAllEmployeesAPI, deleteEmployeeAPI } from "../Service/allAPI";
import Swal from "sweetalert2";

function EmployeeTable() {
  const [employees, setEmployees] = useState([]);

  const getEmployees = async () => {
    try {
      const result = await getAllEmployeesAPI();
      if (result.status >= 200 && result.status < 300) {
        setEmployees(result.data);
      } else {
        console.error("Error fetching employees:", result);
      }
    } catch (error) {
      console.error("API error:", error);
    }
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are you sure?",
      text: "This employee record will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, delete it!",
    }).then(async (result) => {
      if (result.isConfirmed) {
        try {
          const res = await deleteEmployeeAPI(id);
          if (res.status >= 200 && res.status < 300) {
            Swal.fire("Deleted!", "Employee has been deleted.", "success");
            getEmployees();
          } else {
            Swal.fire("Error", "Failed to delete employee.", "error");
          }
        } catch (error) {
          Swal.fire("Error", "Something went wrong while deleting.", "error");
          console.error("Error deleting employee:", error);
        }
      }
    });
  };

  useEffect(() => {
    getEmployees();
  }, []);

  return (
    <Box
      sx={{
        p: 4,
        minHeight: "100vh",
        backgroundImage: "url('https://media.istockphoto.com/id/1423550628/photo/multi-tasking-computer-programmers-working-in-a-modern-office.jpg?s=612x612&w=0&k=20&c=F97-mvWSlg6YG0irMZaY-QOe-VYiAynsKS1ApuuujoI=')", // replace with your image path
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundAttachment: "fixed",
      }}
    >
      <Typography
        variant="h4"
        align="center"
        gutterBottom
        sx={{ fontWeight: "bold", color: "#fff", textShadow: "2px 2px 4px rgba(0,0,0,0.6)" }}
      >
        Employee Directory
      </Typography>

      <Box display="flex" justifyContent="flex-end" mb={2}>
        <Link to="/addEmployee" style={{ textDecoration: "none" }}>
          <Button variant="contained" color="primary">
            + Add Employee
          </Button>
        </Link>
      </Box>

      {employees.length > 0 ? (
        <TableContainer
          component={Paper}
          elevation={6}
          sx={{
            borderRadius: 3,
            overflow: "hidden",
            boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
            backgroundColor: "rgba(255,255,255,0.9)", // slightly transparent to show background
          }}
        >
          <Table>
            <TableHead sx={{ backgroundColor: "#0a0a0aff" }}>
              <TableRow>
                {["#", "Name", "Job Title", "Department", "Location", "Email", "Actions"].map(
                  (head) => (
                    <TableCell key={head} sx={{ color: "#fff", fontWeight: "bold" }}>
                      {head}
                    </TableCell>
                  )
                )}
              </TableRow>
            </TableHead>

            <TableBody>
              {employees.map((emp, index) => (
                <TableRow key={emp.id}>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>{emp.name}</TableCell>
                  <TableCell>{emp.jobTitle}</TableCell>
                  <TableCell>{emp.department}</TableCell>
                  <TableCell>{emp.location}</TableCell>
                  <TableCell>{emp.email}</TableCell>
                  <TableCell>
                    <Link
                      to={`/editEmployee/${emp.id}`}
                      style={{ textDecoration: "none" }}
                    >
                      <Button
                        variant="outlined"
                        color="primary"
                        size="small"
                        sx={{ mr: 1 }}
                      >
                        Edit
                      </Button>
                    </Link>
                    <Button
                      variant="outlined"
                      color="error"
                      size="small"
                      onClick={() => handleDelete(emp.id)}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Typography variant="h6" align="center" sx={{ mt: 5, color: "white", textShadow: "2px 2px 4px rgba(0,0,0,0.6)" }}>
          No employees found. Add your first one!
        </Typography>
      )}
    </Box>
  );
}

export default EmployeeTable;
