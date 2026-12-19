
require('dotenv').config()

const express = require('express')
const mongoose = require('mongoose')
const cors = require('cors')
const taskRoutes = require('./routes/taskRoutes')

const app = express()

app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://student-task-tracker-sigma.vercel.app'
  ]
}))
app.use(express.json())

app.get('/', (req, res) => {
  res.json({ message: 'Student Task Tracker API is running.' })
})

app.use('/api/tasks', taskRoutes)

app.use((error, req, res, next) => {
  console.error(error.message)

  if (error.name === 'ValidationError' || error.name === 'CastError') {
    return res.status(400).json({ message: error.message })
  }

  if (error instanceof SyntaxError && error.status === 400 && 'body' in error) {
    return res.status(400).json({ message: 'Invalid JSON request body.' })
  }

  res.status(500).json({ message: 'Internal server error.' })
})

const PORT = process.env.PORT || 5000

async function startServer() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing from the .env file.')
    }

    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected successfully.')

    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`)
    })
  } catch (error) {
    console.error('Server startup failed:', error.message)
    process.exit(1)
  }
}

startServer()