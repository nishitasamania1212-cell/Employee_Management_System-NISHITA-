

const express = require('express')
const router = express.Router()
const Employee = require('../models/Employee')

// GET: Fetch all employees
router.get('/', async (req, res) => {
  try {
    const employees = await Employee.find()
    res.status(200).json(employees)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// POST: Add employee
router.post('/', async (req, res) => {
  try {
    const { name, email, designation } = req.body

    if (!name || !email || !designation) {
      return res.status(400).json({
        message: 'Please fill all fields'
      })
    }

    const newEmployee = await Employee.create({
      name,
      email,
      designation
    })

    res.status(201).json({
      message: 'Employee added successfully',
      employee: newEmployee
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Email already exists'
      })
    }

    res.status(500).json({ message: error.message })
  }
})

// PUT: Update employee
router.put('/:id', async (req, res) => {
  try {
    const { name, email, designation } = req.body

    if (!name || !email || !designation) {
      return res.status(400).json({
        message: 'Please fill all fields'
      })
    }

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      { name, email, designation },
      { new: true, runValidators: true }
    )

    if (!employee) {
      return res.status(404).json({
        message: 'Employee not found'
      })
    }

    res.status(200).json({
      message: 'Employee updated successfully',
      employee
    })
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: 'Email already exists'
      })
    }

    res.status(500).json({ message: error.message })
  }
})

// DELETE: Remove employee
router.delete('/:id', async (req, res) => {
  try {
    const employee = await Employee.findByIdAndDelete(
      req.params.id
    )

    if (!employee) {
      return res.status(404).json({
        message: 'Employee not found'
      })
    }

    res.status(200).json({
      message: 'Employee deleted successfully'
    })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

module.exports = router
