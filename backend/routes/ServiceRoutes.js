const express = require('express')
const Service = require('../models/Service')
const router = express.Router()

// Add service
router.post('/add', async (req, res) => {
  const service = new Service(req.body)
  await service.save()
  res.send(service)
})

// Get all services
router.get('/', async (req, res) => {
  const services = await Service.find()
  res.send(services)
})

module.exports = router
