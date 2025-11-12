const express = require('express');
const router = express.Router();
const { getCognitiveLoad } = require('../controllers/cognitiveController');

router.get('/', getCognitiveLoad);
module.exports = router;
