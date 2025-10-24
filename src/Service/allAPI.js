import commonAPI from "./commonAPI";
import BASEURL from "./ServerURL";

// Get all employees
export const getAllEmployeesAPI = async () => {
  return await commonAPI("GET", `${BASEURL}/all-employees`);
};

// Get single employee by ID
export const getAEmployeeAPI = (id) => {
  return commonAPI("GET", `${BASEURL}/all-employees/${id}`);
};

// Add new employee
export const addEmployeeAPI = (body) => {
  return commonAPI("POST", `${BASEURL}/all-employees`, body);
};

// Update employee
export const updateEmployeeAPI = (id, body) => {
  return commonAPI("PUT", `${BASEURL}/all-employees/${id}`, body);
};

// Delete employee
export const deleteEmployeeAPI = (id) => {
  return commonAPI("DELETE", `${BASEURL}/all-employees/${id}`);
};
