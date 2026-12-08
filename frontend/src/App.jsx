
import { useState, useEffect } from 'react'
import './App.css'

const API_URL = 'http://localhost:5000/api/employees'

function App() {
  const [employees, setEmployees] = useState([])
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [designation, setDesignation] = useState('')
  const [editId, setEditId] = useState(null)
  const [loading, setLoading] = useState(true)

  // GET: Fetch employees from MongoDB
  async function fetchEmployees() {
    try {
      const response = await fetch(API_URL)

      if (!response.ok) {
        throw new Error('Unable to fetch employees')
      }

      const data = await response.json()
      setEmployees(data)
    } catch (error) {
      alert(error.message)
    } finally {
      setLoading(false)
    }
  }

  // Fetch employees when the page loads
  useEffect(() => {
    fetchEmployees()
  }, [])

  function resetForm() {
    setName('')
    setEmail('')
    setDesignation('')
    setEditId(null)
  }

  // POST: Add employee | PUT: Update employee
  async function handleSubmit(e) {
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

    const employeeData = {
      name: cleanName,
      email: cleanEmail,
      designation: cleanDesignation
    }

    try {
      const url = editId
        ? `${API_URL}/${editId}`
        : API_URL

      const method = editId ? 'PUT' : 'POST'

      const response = await fetch(url, {
        method,
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(employeeData)
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Something went wrong')
      }

      alert(data.message)
      resetForm()
      await fetchEmployees()
    } catch (error) {
      alert(error.message)
    }
  }

  function handleEdit(employee) {
    setName(employee.name)
    setEmail(employee.email)
    setDesignation(employee.designation)
    setEditId(employee._id)
  }

  // DELETE: Remove employee from MongoDB
  async function handleDelete(id) {
    const confirmDelete = window.confirm(
      'Are you sure you want to delete this employee?'
    )

    if (!confirmDelete) return

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE'
      })

      const data = await response.json()

      if (!response.ok) {
        throw new Error(data.message || 'Unable to delete employee')
      }

      alert(data.message)

      if (editId === id) {
        resetForm()
      }

      await fetchEmployees()
    } catch (error) {
      alert(error.message)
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
              <h2>{editId ? 'Edit Employee' : 'Add New Employee'}</h2>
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
                {editId ? 'Update Employee' : '+ Add Employee'}
              </button>

              {editId && (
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
            <span className="employee-count">
              {employees.length} Members
            </span>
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
                {loading ? (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      Loading employees...
                    </td>
                  </tr>
                ) : employees.length === 0 ? (
                  <tr>
                    <td colSpan="4" className="empty-state">
                      No employees found. Add your first employee!
                    </td>
                  </tr>
                ) : (
                  employees.map((employee) => (
                    <tr key={employee._id}>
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
                            onClick={() => handleDelete(employee._id)}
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

