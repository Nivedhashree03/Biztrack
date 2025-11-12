const Transaction = require('../models/Transaction');

exports.getNarrative = async (req, res) => {
  try {
    const transactions = await Transaction.find();
    const income = transactions.filter(t => t.type==='income').reduce((a,b)=>a+b.amount,0);
    const expense = transactions.filter(t => t.type==='expense').reduce((a,b)=>a+b.amount,0);
    const balance = income - expense;
    let narrative = `This month, you earned ₹${income} and spent ₹${expense}. Your current balance is ₹${balance}.`;
    res.json({ narrative });
  } catch(err){ res.status(500).json({ error: err.message }) }
};
