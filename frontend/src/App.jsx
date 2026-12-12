
import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";

import Navbar from "./components/Navbar";
import StatsCards from "./components/StatsCards";
import EmployeeTable from "./components/EmployeeTable";
import EmployeeForm from "./components/EmployeeForm";

const API_URL = "http://localhost:5000/api/employees";

function App() {
  const [employees, setEmployees] = useState([]);
  const [search, setSearch] = useState("");
  const [department, setDepartment] = useState("All");
  const [activePage, setActivePage] = useState("Dashboard");

  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const emptyForm = {
    name: "",
    email: "",
    phone: "",
    department: "IT",
    salary: "",
  };

  const [formData, setFormData] = useState(emptyForm);

  // Get employees from MongoDB
  const fetchEmployees = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setEmployees(response.data);
      setError("");
    } catch (error) {
      setError("Unable to load employees. Check backend connection.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, []);

  // Search and department filter
  const filteredEmployees = employees.filter((emp) => {
    const matchesSearch =
      emp.name.toLowerCase().includes(search.toLowerCase()) ||
      emp.email.toLowerCase().includes(search.toLowerCase());

    const matchesDepartment =
      department === "All" || emp.department === department;

    return matchesSearch && matchesDepartment;
  });

  // Open add form
  const openAddForm = () => {
    setEditId(null);
    setFormData(emptyForm);
    setShowForm(true);
  };

  // Open edit form
  const openEditForm = (emp) => {
    setEditId(emp._id);
    setFormData({
      name: emp.name,
      email: emp.email,
      phone: emp.phone,
      department: emp.department,
      salary: String(emp.salary),
    });
    setShowForm(true);
  };

  // Add or update employee
  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const employeeData = {
        ...formData,
        salary: Number(formData.salary),
      };

      if (editId) {
        await axios.put(`${API_URL}/${editId}`, employeeData);
      } else {
        await axios.post(API_URL, employeeData);
      }

      setShowForm(false);
      setFormData(emptyForm);
      setEditId(null);

      fetchEmployees();
    } catch (error) {
      alert(error.response?.data?.message || "Unable to save employee.");
    }
  };

  // Delete employee
  const deleteEmployee = async (id) => {
    const confirmDelete = window.confirm(
      "Do you want to delete this employee?"
    );

    if (confirmDelete) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        fetchEmployees();
      } catch (error) {
        alert("Unable to delete employee.");
      }
    }
  };

  return (
    <div className="app-container">
      <Navbar
        activePage={activePage}
        setActivePage={setActivePage}
        onAddEmployee={openAddForm}
      />

      <main className="main-content">
        {activePage === "About" ? (
          <section className="home-section">
            <h1>About EmployEase</h1>
            <p>
              EmployEase is a simple employee management system
              that helps organizations manage employee information easily.
            </p>
          </section>
        ) : activePage === "Home" ? (
          <section className="home-section">
            <h1>Welcome to EmployEase 👋</h1>
            <p>
              Manage your employees and organize your team in one place.
            </p>
            <button
              className="primary-button"
              onClick={() => setActivePage("Dashboard")}
            >
              Go to Dashboard
            </button>
          </section>
        ) : (
          <>
            <header className="page-heading">
              <div>
                <p className="welcome-text">Welcome back, Admin 👋</p>
                <h1>
                  {activePage === "Employees"
                    ? "Employee Directory"
                    : "Dashboard Overview"}
                </h1>
                <p>Manage your employees and their information.</p>
              </div>
            </header>

            {loading ? (
              <p>Loading employees...</p>
            ) : error ? (
              <p>{error}</p>
            ) : (
              <>
                <StatsCards employees={employees} />

                <EmployeeTable
                  employees={filteredEmployees}
                  search={search}
                  setSearch={setSearch}
                  department={department}
                  setDepartment={setDepartment}
                  onAddEmployee={openAddForm}
                  onEditEmployee={openEditForm}
                  onDeleteEmployee={deleteEmployee}
                />
              </>
            )}
          </>
        )}
      </main>

      <EmployeeForm
        showForm={showForm}
        setShowForm={setShowForm}
        formData={formData}
        setFormData={setFormData}
        onSubmit={handleSubmit}
        editId={editId}
      />

      <footer>
        © 2026 EmployEase. Employee Management System.
      </footer>
    </div>
  );
}

export default App;
