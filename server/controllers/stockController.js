exports.getStocks = async (req, res) => {
  // Simple demo suggestion
  const suggestions = [
    { symbol: 'AAPL', name: 'Apple Inc', type: 'Tech' },
    { symbol: 'TCS', name: 'Tata Consultancy', type: 'IT' }
  ];
  res.json(suggestions);
};
