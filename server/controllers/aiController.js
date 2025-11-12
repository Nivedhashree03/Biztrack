const { simpleRiskScore, checkTriggers, cognitiveLoadScore, suggestStocks, makeNarrative } = require('../utils/predictors');
// Expecting recent transactions summary in req.body
try {
const score = simpleRiskScore(req.body);
res.json({ riskScore: score, level: score > 0.6 ? 'HIGH' : score > 0.3 ? 'MEDIUM' : 'LOW' });
} catch (err) {
res.status(500).json({ error: err.message });
}



exports.checkWellbeingTriggers = async (req, res) => {
try {
const triggers = checkTriggers(req.body);
res.json({ triggers });
} catch (err) {
res.status(500).json({ error: err.message });
}
};


exports.detectCognitiveLoad = async (req, res) => {
try {
const score = cognitiveLoadScore(req.body);
res.json({ cognitiveLoad: score, heavy: score > 0.6 });
} catch (err) {
res.status(500).json({ error: err.message });
}
};


exports.createMilestone = async (req, res) => {
// simple plan generator
try {
const { goal, weeks } = req.body;
const plan = [];
const w = Math.max(1, parseInt(weeks || 4));
for (let i=1;i<=w;i++) plan.push({ week: i, task: `Work on ${goal} - step ${i}` });
res.json({ plan });
} catch (err) {
res.status(500).json({ error: err.message });
}
};


exports.stockSuggestion = async (req, res) => {
try {
const suggestions = suggestStocks(req.body);
res.json({ suggestions });
} catch (err) {
res.status(500).json({ error: err.message });
}
};


exports.narrative = async (req, res) => {
try {
const narrative = makeNarrative(req.body);
res.json({ narrative });
} catch (err) {
res.status(500).json({ error: err.message });
}
};