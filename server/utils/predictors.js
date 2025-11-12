// lightweight heuristics — replace with trained models later


function simpleRiskScore({ transactions = [] }){
// compute ratio of expenses to income in last period
const income = transactions.filter(t=>t.type==='income').reduce((s,t)=>s+t.amount,0);
const expense = transactions.filter(t=>t.type==='expense').reduce((s,t)=>s+t.amount,0);
if(income === 0) return Math.min(1, expense>0?0.9:0);
const ratio = expense / income; // >1 risky
// normalize to [0,1]
const score = Math.min(1, ratio / 2);
return score;
}


function checkTriggers({ metrics = {} }){
const triggers = [];
if(metrics.sleepHours !== undefined && metrics.sleepHours < 5) triggers.push('Low sleep');
if(metrics.stressLevel !== undefined && metrics.stressLevel > 7) triggers.push('High reported stress');
if(metrics.recentLossesPercent !== undefined && metrics.recentLossesPercent > 0.2) triggers.push('High recent losses');
return triggers;
}


function cognitiveLoadScore({ typingSpeed = 0, mistakesPerMinute = 0, sessionLengthMinutes = 0 }){
// heuristics: high typing speed + high mistakes = cognitive load
const a = Math.tanh(typingSpeed / 50);
const b = Math.tanh(mistakesPerMinute / 5);
const c = Math.tanh(sessionLengthMinutes / 120);
return Math.min(1, (0.5*a + 0.4*b + 0.1*c));
}


function suggestStocks({ businessData = {} }){
// placeholder: returns mocked suggestions
return [
{ ticker: 'ABC', reason: 'Low inventory; could be stock clearance opportunity' },
{ ticker: 'XYZ', reason: 'Rising gross margins past 3 months' }
];
}


function makeNarrative({ summary }){
// combine summary into readable narrative
const s = summary || {};
return `In the past period, revenue was ${s.revenue||'N/A'} and expenses were ${s.expense||'N/A'}. The risk level is ${s.risk||'unknown'}. Recommended next steps: ${s.recommendations||'review expenses and optimize inventory.'}`;
}


module.exports = { simpleRiskScore, checkTriggers, cognitiveLoadScore, suggestStocks, makeNarrative };