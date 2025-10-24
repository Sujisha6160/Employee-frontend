import React, { useState } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./Components/Header";
import Footer from "./Components/Footer";
import LandingPage from "./Pages/LandingPage";
import AddEmployee from "./Pages/AddEmployee";
import EmployeeTable from "./Components/EmployeeTable";
import EditEmployee from "./Pages/EditEmployee";

function App() {
  const [employees, setEmployees] = useState([]);

  return (
    <>
      <div className="app-container" style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <Header />

        {/* Main Content */}
        <div style={{ flex: 1, padding: "20px" }}>
          <Routes>
            <Route path="/" element={<LandingPage />} />

            <Route
              path="/addEmployee"
              element={<AddEmployee employees={employees} setEmployees={setEmployees} />}
            />

            <Route
              path="/viewEmployee"
              element={<EmployeeTable employees={employees} setEmployees={setEmployees} />}
            />

            {/* Fixed edit route to match URL like /editEmployee/:id */}
            <Route
              path="/editEmployee/:id"
              element={<EditEmployee employees={employees} setEmployees={setEmployees} />}
            />
          </Routes>
        </div>

        <Footer />
      </div>
    </>
  );
}

export default App;
