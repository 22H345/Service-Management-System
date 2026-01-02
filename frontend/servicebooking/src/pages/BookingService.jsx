

import React, { useEffect, useState } from 'react'
import axios from 'axios'

function BookService() {
  const [services, setServices] = useState([])
  const [customerName, setCustomerName] = useState('')
  const [serviceId, setServiceId] = useState('')

  useEffect(() => {
    fetchServices()
  }, [])

  const fetchServices = async () => {
    const res = await axios.get('http://localhost:5000/services')
    setServices(res.data)
  }

  const addBooking = async () => {
    if (!customerName || !serviceId) {
      alert('Please fill all fields')
      return
    }

    await axios.post('http://localhost:5000/bookings/add', {
      customerName,
      serviceId,
      bookingDate: new Date()
    })

    alert('Service booked successfully')
    setCustomerName('')
    setServiceId('')
  }

  return (
    <div className="card">
      <h2 className="page-title">Book a Service</h2>

      <div className="form-group">
        <input
          type="text"
          placeholder="Customer Name"
          value={customerName}
          onChange={e => setCustomerName(e.target.value)}
        />
      </div>

      <div className="form-group">
        <select value={serviceId} onChange={e => setServiceId(e.target.value)}>
          <option value="">Select Service</option>
          {services.map(service => (
            <option key={service._id} value={service._id}>
              {service.serviceName}
            </option>
          ))}
        </select>
      </div>

      <button className="book-btn" onClick={addBooking}>
        Book Service
      </button>
    </div>
  )
}

export default BookService
