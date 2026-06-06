const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// Garantindo mapeamento direto e limpo
router.post('/cadastro', authController.cadastrar);
router.post('/login', authController.login);

module.exports = router;