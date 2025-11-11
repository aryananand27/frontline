const express = require('express');
const router = express.Router();
const { getCompanies } = require('../controller/companyController');

router.get('/', getCompanies);

module.exports = router;