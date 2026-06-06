const express = require('express');

const router = express.Router();
const usersController = require('../controllers/usersController');

router.get('/', usersController.view);

router.post('/', usersController.register);

router.post('/', usersController.login);

module.exports = router;
