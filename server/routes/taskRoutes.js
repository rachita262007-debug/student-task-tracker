
const express = require('express')
const Task = require('../models/Task')

const router = express.Router()

// GET all tasks
router.get('/', async (req, res, next) => {
  try {
    const tasks = await Task.find().sort({ createdAt: -1 })
    res.json(tasks)
  } catch (error) {
    next(error)
  }
})

// POST a new task
router.post('/', async (req, res, next) => {
  try {
    const { title, subject, dueDate, priority } = req.body

    if (
      typeof title !== 'string' ||
      !title.trim() ||
      typeof subject !== 'string' ||
      !subject.trim() ||
      typeof dueDate !== 'string' ||
      !dueDate.trim()
    ) {
      return res.status(400).json({
        message: 'Title, subject and due date are required.'
      })
    }

    const task = await Task.create({
      title: title.trim(),
      subject: subject.trim(),
      dueDate,
      priority
    })

    res.status(201).json(task)
  } catch (error) {
    next(error)
  }
})

// PUT update a task
router.put('/:id', async (req, res, next) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    )

    if (!updatedTask) {
      return res.status(404).json({ message: 'Task not found.' })
    }

    res.json(updatedTask)
  } catch (error) {
    next(error)
  }
})

// DELETE a task
router.delete('/:id', async (req, res, next) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id)

    if (!deletedTask) {
      return res.status(404).json({ message: 'Task not found.' })
    }

    res.json({ message: 'Task deleted successfully.' })
  } catch (error) {
    next(error)
  }
})

module.exports = router
