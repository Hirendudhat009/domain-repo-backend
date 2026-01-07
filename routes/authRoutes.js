const express = require('express');
const router = express.Router();
const { login } = require('../controllers/authController');
const { loginValidation } = require('../middleware/validators');

router.post('/login', loginValidation, login);

module.exports = router;

