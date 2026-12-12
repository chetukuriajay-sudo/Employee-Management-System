
function StatsCards({ employees }) {
  const departmentCount = new Set(
    employees.map((employee) => employee.department)
  ).size;

  return (
    <div className="stats-grid">
      <div className="stat-card purple">
        <span className="stat-icon">♙</span>
        <h2>{employees.length}</h2>
        <p>Total Employees</p>
      </div>

      <div className="stat-card blue">
        <span className="stat-icon">▤</span>
        <h2>{departmentCount}</h2>
        <p>Departments</p>
      </div>

      <div className="stat-card pink">
        <span className="stat-icon">✓</span>
        <h2>{employees.length}</h2>
        <p>Employee Records</p>
      </div>
    </div>
  );
}

export default StatsCards;
