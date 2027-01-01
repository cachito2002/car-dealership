import pool from "./db.js";

async function createMessage(f_name, l_name, email, phone, reason) {
  const result = await pool.query(
    `INSERT INTO contact_form (name, last_name, email, phone_number, reason) VALUES ($1, $2, $3, $4, $5) RETURNING*`,
    [f_name, l_name, email, phone, reason],
  );
  return result.rows[0];
}

export { createMessage };
