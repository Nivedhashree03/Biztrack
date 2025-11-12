const Transaction = require('../models/Transaction');

exports.getWellbeing = async (req, res) => {
  try {
    const transactions = await Transaction.find({ date: { $gte: new Date(Date.now() - 7*24*60*60*1000) } }); // last 7 days
    const totalExpense = transactions.filter(t=>t.type==='expense').reduce((a,b)=>a+b.amount,0);
    const totalIncome = transactions.filter(t=>t.type==='income').reduce((a,b)=>a+b.amount,0);

    let alerts = [];
    if(totalExpense > totalIncome*0.5) alerts.push('⚠️ You spent more than 50% of your income this week!');
    if(totalExpense > 10000) alerts.push('⚠️ High spending alert!');

    res.json({ alerts });
  } catch(err){
    res.status(500).json({ error: err.message });
  }
};
