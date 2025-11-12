const express = require('express');
const router = express.Router();
const { getMilestones, addMilestone } = require('../controllers/milestoneController');

router.get('/', getMilestones);
router.post('/', addMilestone);

module.exports = router;
