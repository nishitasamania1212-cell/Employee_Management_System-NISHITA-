
const mongoose = require('mongoose')

// Define employee structure
const employeeSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },

  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },

  designation: {
    type: String,
    required: true,
    trim: true
  }

}, {
  timestamps: true
})

// Create Employee model
const Employee = mongoose.model('Employee', employeeSchema)

module.exports = Employee
