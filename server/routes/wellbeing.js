const express = require('express');
const router = express.Router();
const { getWellbeing } = require('../controllers/wellbeingController');

router.get('/', getWellbeing);
module.exports = router;
