const express = require('express');

module.exports = (pool) => {
  const router = express.Router();
  router.get('/', async (req, res) => {
    const result = await pool.query('SELECT * FROM products');
    res.json(result.rows);
  });
  return router;
};