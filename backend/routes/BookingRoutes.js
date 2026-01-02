const express = require('express')
const Booking = require('../models/Booking')
const router = express.Router()

// Create booking
router.post('/add', async (req, res) => {
  const booking = new Booking(req.body)
  await booking.save()
  res.send(booking)
})

// View bookings
router.get('/', async (req, res) => {
  const bookings = await Booking.find().populate('serviceId')
  res.send(bookings)
})

// Update booking status
router.put('/:id', async (req, res) => {
  const updated = await Booking.findByIdAndUpdate(
    req.params.id,
    req.body,
    { new: true }
  )
  res.send(updated)
})

// ❌ Cancel booking (DELETE)
router.delete('/:id', async (req, res) => {
  try {
    await Booking.findByIdAndDelete(req.params.id)
    res.json({ message: 'Booking cancelled and removed' })
  } catch (err) {
    res.status(500).json({ error: err.message })
  }
})


module.exports = router
