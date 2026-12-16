const express = require('express');
const { Pool } = require('pg');
const productsRouter = require('./routes/products');
const healthRouter = require('./routes/health');

const app = express();
app.use(express.json());

// DB Pool (RDS se connect hoga)
const pool = new Pool({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: 5432,
});

const app = require('./app')(pool);
app.listen(...)

app.get('/', (req, res) => {
  res.json({
    message: "🚀 E-commerce CI/CD Demo API is running!",
    status: "Active",
    documentation: {
      healthCheck: "/health",
      productsList: "/api/products"
    }
  });
});

app.use('/health', healthRouter(pool));
app.use('/api/products', productsRouter(pool));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
