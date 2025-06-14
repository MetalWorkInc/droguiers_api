const express = require('express');
const router = express.Router();
const { getNombres } = require('../controllers/personDataController');

router.get('/', getNombres);

module.exports = router;