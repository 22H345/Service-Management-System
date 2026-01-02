const mongoose = require('mongoose')

const bookingSchema = new mongoose.Schema({
  customerName: String,
  serviceId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Service'
  },
  bookingDate: Date,
  status: {
    type: String,
    default: 'Pending'
  }
})

module.exports = mongoose.model('Booking', bookingSchema)
