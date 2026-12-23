import { Pool } from "pg";

const pool = new Pool({
  connectionString: process.env.DB_URL,
  ssl: { rejectUnauthorized: false },
});

export default pool;

const testConnection = async () => {
  try {
    const result = await pool.query("SELECT NOW()");

    console.log(result.rows);
  } catch (error) {
    console.log(error.message);
  }
};

testConnection();
