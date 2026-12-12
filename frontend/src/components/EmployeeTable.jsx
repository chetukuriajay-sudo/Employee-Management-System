
function EmployeeTable({
  employees,
  search,
  setSearch,
  department,
  setDepartment,
  onAddEmployee,
  onEditEmployee,
  onDeleteEmployee,
}) {
  const getInitials = (name) => {
    return name
      .split(" ")
      .map((word) => word[0])
      .join("")
      .toUpperCase();
  };

  return (
    <section className="employee-card">
      <div className="table-heading">
        <div>
          <h2>Employee Directory</h2>
          <p>View and manage your employees.</p>
        </div>

        <span className="count-badge">
          {employees.length} Employees
        </span>
      </div>

      <div className="filters">
        <input
          type="text"
          placeholder="Search employees..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={department}
          onChange={(e) => setDepartment(e.target.value)}
        >
          <option value="All">All Departments</option>
          <option value="IT">IT</option>
          <option value="HR">HR</option>
          <option value="Finance">Finance</option>
          <option value="Marketing">Marketing</option>
        </select>

        <button
          className="primary-button"
          onClick={onAddEmployee}
        >
          + Add Employee
        </button>
      </div>

      <div className="table-wrapper">
        <table>
          <thead>
            <tr>
              <th>EMPLOYEE</th>
              <th>EMPLOYEE ID</th>
              <th>DEPARTMENT</th>
              <th>PHONE</th>
              <th>SALARY</th>
              <th>ACTIONS</th>
            </tr>
          </thead>

          <tbody>
            {employees.length > 0 ? (
              employees.map((emp) => (
                <tr key={emp._id}>
                  <td>
                    <div className="employee-info">
                      <div className="employee-avatar">
                        {getInitials(emp.name)}
                      </div>

                      <div>
                        <strong>{emp.name}</strong>
                        <p>{emp.email}</p>
                      </div>
                    </div>
                  </td>

                  <td>{emp._id.slice(-6).toUpperCase()}</td>

                  <td>
                    <span className="department-badge">
                      {emp.department}
                    </span>
                  </td>

                  <td>{emp.phone}</td>

                  <td>
                    ₹{Number(emp.salary).toLocaleString("en-IN")}
                  </td>

                  <td>
                    <div className="actions">
                      <button
                        className="edit-button"
                        onClick={() => onEditEmployee(emp)}
                        title="Edit"
                      >
                        ✎
                      </button>

                      <button
                        className="delete-button"
                        onClick={() => onDeleteEmployee(emp._id)}
                        title="Delete"
                      >
                        🗑
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="6" className="empty-message">
                  No employees found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      <div className="table-footer">
        Showing {employees.length} employees
      </div>
    </section>
  );
}

export default EmployeeTable;
