
import { useState } from 'react'
import './App.css'

function App() {
  const [employees, setEmployees] = useState([
    {
      id: 1,
      name: 'Nishita',
      email: 'nishita@example.com',
      designation: 'Developer'
    }
  ])

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [designation, setDesignation] = useState('')
  const [editId, setEditId] = useState(null)

  function resetForm() {
    setName('')
    setEmail('')
    setDesignation('')
    setEditId(null)
  }

  function handleSubmit(e) {
    e.preventDefault()

    const cleanName = name.trim()
    const cleanEmail = email.trim()
    const cleanDesignation = designation.trim()

    if (!cleanName || !cleanEmail || !cleanDesignation) {
      alert('Please fill all fields')
      return
    }

    if (cleanName.length < 2) {
      alert('Name must contain at least 2 characters')
      return
    }

    if (!/^[a-zA-Z ]+$/.test(cleanName)) {
      alert('Name should contain only letters and spaces')
      return
    }

    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

    if (!emailPattern.test(cleanEmail)) {
      alert('Please enter a valid email address')
      return
    }

    if (cleanDesignation.length < 2) {
      alert('Designation must contain at least 2 characters')
      return
    }

    if (!/^[a-zA-Z ]+$/.test(cleanDesignation)) {
      alert('Designation should contain only letters and spaces')
      return
    }

    if (editId !== null) {
      setEmployees(employees.map((employee) =>
        employee.id === editId
          ? {
              ...employee,
              name: cleanName,
              email: cleanEmail,
              designation: cleanDesignation
            }
          : employee
      ))
    } else {
      setEmployees([
        ...employees,
        {
          id: Date.now(),
          name: cleanName,
          email: cleanEmail,
          designation: cleanDesignation
        }
      ])
    }

    resetForm()
  }

  function handleEdit(employee) {
    setName(employee.name)
    setEmail(employee.email)
    setDesignation(employee.designation)
    setEditId(employee.id)
  }

  function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmDelete) return

    setEmployees(employees.filter((employee) => employee.id !== id))

    if (editId === id) {
      resetForm()
    }
  }

  return (
    <div className="app-layout">
      <aside className="sidebar">
        <div className="brand">
          <div className="brand-icon">E</div>
          <span>Employ<span className="brand-light">Hub</span></span>
        </div>

        <p className="sidebar-label">MENU</p>

        <div className="nav-item active">
          <span>▦</span> Dashboard
        </div>

        <div className="nav-item">
          <span>♙</span> Employees
        </div>

        <div className="sidebar-bottom">
          <div className="profile-avatar">N</div>
          <div>
            <strong>Admin</strong>
            <small>Administrator</small>
          </div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div>
            <p className="welcome-text">Welcome back!</p>
            <h1>Employee Dashboard</h1>
          </div>
          <div className="admin-badge">Admin Panel</div>
        </header>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">♙</div>
            <div>
              <p>Total Employees</p>
              <h2>{employees.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">✓</div>
            <div>
              <p>Active Employees</p>
              <h2>{employees.length}</h2>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">＋</div>
            <div>
              <p>New Employees</p>
              <h2>{employees.length}</h2>
            </div>
          </div>
        </section>

        <section className="content-card">
          <div className="section-heading">
            <div>
              <h2>{editId !== null ? 'Edit Employee' : 'Add New Employee'}</h2>
              <p>Enter employee details below</p>
            </div>
            <span className="form-icon">＋</span>
          </div>

          <form onSubmit={handleSubmit} className="employee-form">
            <div className="form-field">
              <label>Full Name</label>
              <input
                type="text"
                placeholder="Enter employee name"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Email Address</label>
              <input
                type="email"
                placeholder="Enter employee email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="form-field">
              <label>Designation</label>
              <input
                type="text"
                placeholder="Enter designation"
                value={designation}
                onChange={(e) => setDesignation(e.target.value)}
              />
            </div>

            <div className="form-actions">
              <button className="primary-btn" type="submit">
                {editId !== null ? 'Update Employee' : '+ Add Employee'}
              </button>

              {editId !== null && (
                <button
                  className="cancel-btn"
                  type="button"
                  onClick={resetForm}
                >
                  Cancel
                </button>
              )}
            </div>
          </form>
        </section>

        <section className="content-card employee-card">
          <div className="section-heading">
            <div>
              <h2>Employee Directory</h2>
              <p>Manage your team members</p>
            </div>
            <span className="employee-count">{employees.length} Members</span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>EMPLOYEE</th>
                  <th>EMAIL ADDRESS</th>
                  <th>DESIGNATION</th>
                  <th>ACTIONS</th>
                </tr>
              </thead>

              <tbody>
                {employees.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      No employees found. Add your first employee!
                    </td>
                  </tr>
                ) : (
                  employees.map((employee) => (
                    <tr key={employee.id}>
                      <td>
                        <div className="employee-name">
                          <div className="employee-avatar">
                            {employee.name.charAt(0).toUpperCase()}
                          </div>
                          <strong>{employee.name}</strong>
                        </div>
                      </td>
                      <td>{employee.email}</td>
                      <td>
                        <span className="designation-tag">
                          {employee.designation}
                        </span>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button
                            className="edit-btn"
                            type="button"
                            onClick={() => handleEdit(employee)}
                          >
                            Edit
                          </button>
                          <button
                            className="delete-btn"
                            type="button"
                            onClick={() => handleDelete(employee.id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <footer>© 2026 EmployHub · Employee Management System</footer>
      </main>
    </div>
  )
}

export default App
