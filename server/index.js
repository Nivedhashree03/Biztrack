const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

const transactions = require('./routes/transactions');
const risk = require('./routes/risk');
const wellbeing = require('./routes/wellbeing');
const cognitive = require('./routes/cognitive');
const milestone = require('./routes/milestone');
const stock = require('./routes/stock');
const narrative = require('./routes/narrative');

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log('✅ MongoDB connected'))
  .catch(err => console.error('❌ MongoDB connection error:', err));

// Routes
app.use('/api/transactions', transactions);
app.use('/api/risk', risk);
app.use('/api/wellbeing', wellbeing);
app.use('/api/cognitive', cognitive);
app.use('/api/milestone', milestone);
app.use('/api/stocks', stock);
app.use('/api/narrative', narrative);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));

