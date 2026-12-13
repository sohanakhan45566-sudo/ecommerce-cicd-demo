const express = require('express');

module.exports = (pool) => {
  const router = express.Router();
  router.get('/', async (req, res) => {
    try {
      await pool.query('SELECT 1');
      res.status(200).json({ status: 'healthy', timestamp: new Date() });
    } catch (err) {
      res.status(503).json({ status: 'unhealthy', error: err.message });
    }
  });
  return router;
};