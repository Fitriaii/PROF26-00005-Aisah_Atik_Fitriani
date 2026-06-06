const express = require('express');

const app = express.Router();

const accController = require('../controllers/accController');

app.get('/', accController.cekSaldo);

app.post('/', accController.riwayatTransaksi);

module.exports = app;
