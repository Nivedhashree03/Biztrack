const Transaction = require('../models/Transaction');

exports.getCognitiveLoad = async (req, res) => {
  try {
    const recentTx = await Transaction.find({ date: { $gte: new Date(Date.now() - 24*60*60*1000) } }); // last 24h
    let load = 'Low';
    if(recentTx.length > 10) load = 'High';
    else if(recentTx.length > 5) load = 'Medium';

    res.json({ cognitiveLoad: load });
  } catch(err){
    res.status(500).json({ error: err.message });
  }
};
