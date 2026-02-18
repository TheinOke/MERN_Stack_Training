const express = require('express')
const router = express.Router()

const {
    login,
    register
}= require('../controllers/authController');

router.put('/login', login)
router.post('/register', register)

module.exports = router