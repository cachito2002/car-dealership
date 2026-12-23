import pool from "./db.js";

async function getAllVehicles() {
  const result = await pool.query(
    `SELECT cars.*, 
    (SELECT image_url FROM car_images 
    WHERE car_images.car_id = cars.id 
    ORDER BY car_images.id
    LIMIT 1) AS image_url 
    FROM cars 
    ORDER BY cars.id`,
  );
  return result.rows;
}

async function getVehicleById(id) {
  const result = await pool.query(
    `SELECT cars.* FROM cars WHERE cars.id = $1  `,
    [id],
  );
  return result.rows[0];
}

async function getVehicleImages(id) {
  const result = await pool.query(
    `SELECT image_url, alt_text FROM car_images WHERE car_id = $1 ORDER BY id `,
    [id],
  );
  return result.rows;
}

export { getAllVehicles, getVehicleById, getVehicleImages };
