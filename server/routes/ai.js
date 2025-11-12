const express = require('express');
const router = express.Router();
const aiController = require('../Controller/aiController');


// financial risk prediction (placeholder)
router.post('/risk', aiController.predictFinancialRisk);
// well-being trigger check
router.post('/wellbeing', aiController.checkWellbeingTriggers);
// cognitive load detector (accepts metrics from client)
router.post('/cognitivedetect', aiController.detectCognitiveLoad);
// milestone planner (creates simple plan)
router.post('/milestone', aiController.createMilestone);
// stock suggestion (simple heuristic)
router.post('/stock-suggest', aiController.stockSuggestion);
// narrative AI (generates narrative summary)
router.post('/narrative', aiController.narrative);