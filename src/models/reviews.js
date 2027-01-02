import pool from "./db.js";

async function createReview(userId, carId, rating, comment) {
  const result = await pool.query(
    `INSERT INTO reviews (user_id, car_id, rating, comment) VALUES ($1, $2, $3, $4) RETURNING*`,
    [userId, carId, rating, comment],
  );
  return result.rows[0];
}

async function getReviewsByCar(car_id) {
  const result = await pool.query(
    `SELECT reviews.*, users.name as user_name FROM reviews JOIN users ON reviews.user_id = users.id WHERE car_id = $1 ORDER BY reviews.created_at DESC`,
    [car_id],
  );
  return result.rows;
}

export { createReview, getReviewsByCar };
