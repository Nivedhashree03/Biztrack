const express = require('express');
const router = express.Router();
const { getNarrative } = require('../controllers/narrativeController');

router.get('/', getNarrative);
module.exports = router;
