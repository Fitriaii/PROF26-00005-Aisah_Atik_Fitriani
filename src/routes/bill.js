const express = require('express');

const app = express.Router();

const billController = require('../controllers/billController');

app.get('/', billController.cekBill);
app.post('/', billController.createBill);
app.put('/', billController.editBill);

module.exports = app;
