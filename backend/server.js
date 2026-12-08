


const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
require('dotenv').config()

const employeeRoutes = require('./routes/employeeRoutes')

const app = express()

app.use(cors())
app.use(express.json())

app.get('/', (req, res) => {
  res.send('Employee Management Backend is running!')
})

app.use('/api/employees', employeeRoutes)

const startServer = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI)

    console.log('MongoDB Connected Successfully!')

    const PORT = process.env.PORT || 5000

    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`)
    })
  } catch (error) {
    console.error('MongoDB Connection Failed:', error.message)
  }
}

startServer()
