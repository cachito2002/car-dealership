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

async function deleteReview(reviewId, userId) {
  const result = await pool.query(
    `DELETE FROM reviews WHERE id = $1 AND user_id = $2 RETURNING *`,
    [reviewId, userId],
  );
  return result.rows[0];
}

async function updateReview(reviewId, userId, rating, comment) {
  const result = await pool.query(
    `UPDATE reviews
        SET rating = $1, comment = $2
        WHERE id = $3 AND user_id = $4
        RETURNING *`,
    [rating, comment, reviewId, userId],
  );
  return result.rows[0];
}

async function getReviewById(id) {
  const result = await pool.query(
    `SELECT reviews.* FROM reviews WHERE reviews.id = $1  `,
    [id],
  );
  return result.rows[0];
}

export {
  createReview,
  getReviewsByCar,
  deleteReview,
  getReviewById,
  updateReview,
};
