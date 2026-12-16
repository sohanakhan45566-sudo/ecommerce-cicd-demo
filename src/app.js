const express = require('express');
const productsRouter = require('./routes/products');
const healthRouter = require('./routes/health');

module.exports = (pool) => {
  const app = express();
  app.use(express.json());
  app.get('/', (req, res) => res.json({ status: 'Active' }));
  app.use('/health', healthRouter(pool));
  app.use('/api/products', productsRouter(pool));
  return app;
};
