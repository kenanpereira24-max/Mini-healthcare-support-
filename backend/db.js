const { Pool } = require("pg");

const pool = new Pool({
  connectionString:
    process.env.DATABASE_URL ||
    "postgresql://user:password@endpoint.neon.tech/neondb?sslmode=require",
});

module.exports = pool;
