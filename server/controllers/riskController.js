const Transaction = require('../models/Transaction');

exports.getRisk = async (req, res) => {
  try {
    const transactions = await Transaction.find();
    const income = transactions.filter(t => t.type==='income').reduce((a,b)=>a+b.amount,0);
    const expense = transactions.filter(t => t.type==='expense').reduce((a,b)=>a+b.amount,0);
    const balance = income - expense;

    let risk = 'Low Risk';
    if(balance < 1000) risk = 'High Risk';
    else if(balance < 5000) risk = 'Medium Risk';

    res.json({ balance, risk });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
