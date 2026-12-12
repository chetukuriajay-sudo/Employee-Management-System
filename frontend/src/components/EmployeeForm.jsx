
function EmployeeForm({
  showForm,
  setShowForm,
  formData,
  setFormData,
  onSubmit,
  editId,
}) {
  if (!showForm) return null;

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-heading">
          <div>
            <h2>{editId ? "Edit Employee" : "Add New Employee"}</h2>
            <p>Enter employee information below.</p>
          </div>

          <button
            className="close-button"
            onClick={() => setShowForm(false)}
          >
            ×
          </button>
        </div>

        <form onSubmit={onSubmit}>
          <label>Employee Name</label>
          <input
            required
            type="text"
            placeholder="Enter full name"
            value={formData.name}
            onChange={(e) =>
              setFormData({ ...formData, name: e.target.value })
            }
          />

          <label>Email Address</label>
          <input
            required
            type="email"
            placeholder="Enter email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
          />

          <label>Phone Number</label>
          <input
            required
            type="tel"
            placeholder="Enter phone number"
            value={formData.phone}
            onChange={(e) =>
              setFormData({ ...formData, phone: e.target.value })
            }
          />

          <label>Department</label>
          <select
            value={formData.department}
            onChange={(e) =>
              setFormData({ ...formData, department: e.target.value })
            }
          >
            <option value="IT">IT</option>
            <option value="HR">HR</option>
            <option value="Finance">Finance</option>
            <option value="Marketing">Marketing</option>
          </select>

          <label>Monthly Salary (₹)</label>
          <input
            required
            type="number"
            min="0"
            placeholder="Enter salary"
            value={formData.salary}
            onChange={(e) =>
              setFormData({ ...formData, salary: e.target.value })
            }
          />

          <div className="modal-actions">
            <button
              type="button"
              className="cancel-button"
              onClick={() => setShowForm(false)}
            >
              Cancel
            </button>

            <button type="submit" className="primary-button">
              {editId ? "Update Employee" : "Save Employee"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default EmployeeForm;
