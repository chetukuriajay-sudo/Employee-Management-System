
function Navbar({ activePage, setActivePage, onAddEmployee }) {
  const pages = ["Home", "Dashboard", "Employees", "About"];

  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="brand-icon">E</div>
        <h2>Employees</h2>
      </div>

      <div className="nav-links">
        {pages.map((page) => (
          <button
            key={page}
            className={
              activePage === page
                ? "nav-link active-link"
                : "nav-link"
            }
            onClick={() => setActivePage(page)}
          >
            {page}
          </button>
        ))}
      </div>

      <div className="nav-right">
        <button className="nav-add-button" onClick={onAddEmployee}>
          + Add Employee
        </button>
        <div className="profile-avatar">A</div>
      </div>
    </nav>
  );
}

export default Navbar;
