


import React, { useEffect, useState } from 'react'
import axios from 'axios'

function Bookings() {
  const [bookings, setBookings] = useState([])

  useEffect(() => {
    fetchBookings()
  }, [])

  const fetchBookings = async () => {
    const res = await axios.get('http://localhost:5000/bookings')
    setBookings(res.data)
  }

  const updateStatus = async (id, status) => {
    await axios.put(`http://localhost:5000/bookings/${id}`, { status })
    fetchBookings()
  }

  const cancelBooking = async (id) => {
    await axios.delete(`http://localhost:5000/bookings/${id}`)
    fetchBookings()
  }

  return (
    <div>
      <h2 className="page-title">Manage Bookings</h2>

      {bookings.length === 0 && <p>No bookings found</p>}

      {bookings.map(booking => (
        <div className="card" key={booking._id}>
          <p>
            <strong>{booking.customerName}</strong><br />
            Service: {booking.serviceId?.serviceName}<br />
            Status:{' '}
            <span className={`status ${booking.status}`}>
              {booking.status}
            </span>
          </p>

          <button
            className="btn btn-approve"
            onClick={() => updateStatus(booking._id, 'Approved')}
          >
            Approve
          </button>

          <button
            className="btn btn-complete"
            onClick={() => updateStatus(booking._id, 'Completed')}
          >
            Complete
          </button>

          <button
            className="btn btn-cancel"
            onClick={() => cancelBooking(booking._id)}
          >
            Cancel
          </button>
        </div>
      ))}
    </div>
  )
}

export default Bookings
