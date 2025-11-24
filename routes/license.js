const express = require('express');
const router = express.Router();
const { getLicenseInfo } = require('../controllers/licenseController');

router.get('/', getLicenseInfo);

module.exports = router;
