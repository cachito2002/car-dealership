DROP TABLE IF EXISTS reviews;
DROP TABLE IF EXISTS car_images;
DROP TABLE IF EXISTS cars;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS users;
DROP TABLE IF EXISTS contact_form;


CREATE TABLE contact_form (
	id SERIAL PRIMARY KEY,
	name VARCHAR(50) NOT NULL,
  last_name VARCHAR(50) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone_number VARCHAR(50) NOT NULL,
  reason TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE users (
	id SERIAL PRIMARY KEY,
	name VARCHAR(50) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(225) NOT NULL,
  role VARCHAR(20) DEFAULT 'customer' NOT NULL CHECK (role IN ('customer','employee','owner')),
  created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE categories (
	id SERIAL PRIMARY KEY,
	name VARCHAR(50) UNIQUE NOT NULL
);

CREATE TABLE cars (
	id SERIAL PRIMARY KEY,
	category_id INTEGER REFERENCES categories(id) ON DELETE SET NULL,
	make VARCHAR(50) NOT NULL,
	color VARCHAR(50) NOT NULL,
	year INTEGER NOT NULL,
	model VARCHAR(50) NOT NULL,
	mileage INTEGER NOT NULL,
	description TEXT NOT NULL,
	four_wheel_drive BOOLEAN NOT NULL,
	price NUMERIC(10,2) NOT NULL,
	availability BOOLEAN DEFAULT true NOT NULL,
	featured BOOLEAN NOT NULL DEFAULT false
);

CREATE TABLE reviews (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  car_id INTEGER NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment VARCHAR(500) NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()

);

CREATE TABLE car_images (
	id SERIAL PRIMARY KEY,
	car_id INTEGER NOT NULL REFERENCES cars(id) ON DELETE CASCADE,
	image_url TEXT NOT NULL,
	alt_text TEXT NOT NULL
);


INSERT INTO categories (name)
VAlUES ('Trucks'), ('Vans'), ('Cars'), ('SUVs');

INSERT INTO cars (category_id, make, model, year, color, mileage, description, four_wheel_drive, price, featured)
VALUES
-- Trucks (1)
  (1, 'Ford', 'F-150', 2018, 'Blue', 85000, 'Reliable work truck with a spacious crew cab and towing package.', true, 24500.00, true),
  (1, 'Chevrolet', 'Silverado 1500', 2017, 'Black', 98000, 'Strong V8 engine, bed liner and trailer hitch included.', true, 22900.00, false),
  (1, 'Ram', '1500', 2019, 'Silver', 72000, 'Smooth ride with a large touchscreen and heated seats.', true, 27800.00, false),
  (1, 'Toyota', 'Tacoma', 2016, 'Red', 110000, 'Midsize truck known for lasting a long time. Great off road.', true, 23400.00, false),
  (1, 'GMC', 'Sierra 1500', 2015, 'White', 125000, 'Dependable full size truck with plenty of room for the family.', true, 18900.00, false),

  -- Vans (2)
  (2, 'Honda', 'Odyssey', 2017, 'Gray', 91000, 'Family minivan with seating for eight and rear entertainment screen.', false, 17500.00, true),
  (2, 'Toyota', 'Sienna', 2018, 'Silver', 84000, 'Comfortable minivan with power sliding doors and great reliability.', false, 21900.00, false),
  (2, 'Chrysler', 'Pacifica', 2019, 'White', 68000, 'Stow and go seating makes it easy to haul people or cargo.', false, 20500.00, false),
  (2, 'Dodge', 'Grand Caravan', 2016, 'Blue', 115000, 'Affordable minivan with lots of cargo space.', false, 10900.00, false),
  (2, 'Ford', 'Transit Connect', 2018, 'White', 76000, 'Compact cargo van, perfect for small businesses.', false, 16200.00, false),

  -- Cars (3)
  (3, 'Honda', 'Civic', 2017, 'Black', 79000, 'Fuel efficient sedan with a sporty feel and modern tech.', false, 14900.00, true),
  (3, 'Toyota', 'Corolla', 2019, 'White', 52000, 'Very reliable commuter car with excellent gas mileage.', false, 16800.00, false),
  (3, 'Subaru', 'Impreza', 2018, 'Blue', 64000, 'All wheel drive sedan that handles Idaho winters well.', false, 15700.00, false),
  (3, 'Hyundai', 'Elantra', 2020, 'Red', 41000, 'Low miles, backup camera and Apple CarPlay.', false, 15900.00, false),
  (3, 'Mazda', 'Mazda3', 2016, 'Gray', 98000, 'Fun to drive hatchback with a quality interior.', false, 11500.00, false),

  -- SUVs (4)
  (4, 'Toyota', '4Runner', 2015, 'Green', 132000, 'Rugged SUV built for mountains, snow and camping trips.', true, 23900.00, true),
  (4, 'Jeep', 'Grand Cherokee', 2017, 'Black', 89000, 'Comfortable and capable with leather seats and a sunroof.', true, 20900.00, false),
  (4, 'Honda', 'CR-V', 2016, 'Silver', 101000, 'Practical small SUV with lots of cargo room.', false, 15400.00, false),
  (4, 'Ford', 'Explorer', 2019, 'White', 70000, 'Three rows of seating for larger families.', true, 24800.00, false),
  (4, 'Chevrolet', 'Tahoe', 2014, 'Gray', 145000, 'Full size SUV with seating for eight and strong towing.', true, 21500.00, false);

  INSERT INTO car_images (car_id, image_url, alt_text)
VALUES
  -- Trucks
  (1, '/images/f-150.jpg', '2018 Ford F-150 in blue'),
  (1, '/images/f-150-2.avif', 'Another view of the 2018 Ford F-150'),
  (2, '/images/silverado-1500.avif', '2017 Chevrolet Silverado 1500 in black'),
  (2, '/images/silverado-1500-2.webp', 'Another view of the 2017 Chevrolet Silverado 1500'),
  (3, '/images/ram-1500.webp', '2019 Ram 1500 in silver'),
  (3, '/images/ram-1500-2.jpeg', 'Another view of the 2019 Ram 1500'),
  (4, '/images/tacoma-red.jpg', '2016 Toyota Tacoma in red'),
  (4, '/images/tacoma-red-2.avif', 'Another view of the 2016 Toyota Tacoma'),
  (5, '/images/sierra-1500.avif', '2015 GMC Sierra 1500 in white'),
  (5, '/images/sierra-1500-2.webp', 'Another view of the 2015 GMC Sierra 1500'),

  -- Vans
  (6, '/images/odyssey-honda.avif', '2017 Honda Odyssey in gray'),
  (6, '/images/odyssey-honda-2.jpg', 'Another view of the 2017 Honda Odyssey'),
  (7, '/images/sienna-2018.jpg', '2018 Toyota Sienna in silver'),
  (7, '/images/sienna-2018-2.jpg', 'Another view of the 2018 Toyota Sienna'),
  (8, '/images/pacifica-white.jpg', '2019 Chrysler Pacifica in white'),
  (9, '/images/caravan-blue.jpg', '2016 Dodge Grand Caravan in blue'),
  (9, '/images/caravan-blue-2.jpg', 'Another view of the 2016 Dodge Grand Caravan'),
  (10, '/images/transit-white.jpg', '2018 Ford Transit Connect in white'),
  (10, '/images/transit-white-2.jpg', 'Another view of the 2018 Ford Transit Connect'),

  -- Cars
  (11, '/images/civic-black.jpg', '2017 Honda Civic in black'),
  (11, '/images/civic-black-2.webp', 'Another view of the 2017 Honda Civic'),
  (12, '/images/corolla-2019.jpg', '2019 Toyota Corolla in white'),
  (12, '/images/corolla-2019-2.webp', 'Another view of the 2019 Toyota Corolla'),
  (13, '/images/impreza-blue.jpg', '2018 Subaru Impreza in blue'),
  (13, '/images/impreza-blue-2.webp', 'Another view of the 2018 Subaru Impreza'),
  (14, '/images/elantra-2020.jpg', '2020 Hyundai Elantra in red'),
  (14, '/images/elantra-2020-2.jpg', 'Another view of the 2020 Hyundai Elantra'),
  (15, '/images/mazda3-gray.webp', '2016 Mazda3 in gray'),
  (15, '/images/mazda3-gray-2.webp', 'Another view of the 2016 Mazda3'),

  -- SUVs
  (16, '/images/4runner-green.webp', '2015 Toyota 4Runner in green'),
  (16, '/images/4runner-green-2.webp', 'Another view of the 2015 Toyota 4Runner'),
  (17, '/images/cherokee-2017.jpg', '2017 Jeep Grand Cherokee in black'),
  (17, '/images/cherokee-2017-2.webp', 'Another view of the 2017 Jeep Grand Cherokee'),
  (18, '/images/crv-2016.webp', '2016 Honda CR-V in silver'),
  (18, '/images/crv-2016-2.avif', 'Another view of the 2016 Honda CR-V'),
  (19, '/images/explorer-2019.jpg', '2019 Ford Explorer in white'),
  (19, '/images/explorer-2019-2.jpg', 'Another view of the 2019 Ford Explorer'),
  (20, '/images/tahoe-2014.jpg', '2014 Chevrolet Tahoe in gray'),
  (20, '/images/tahoe-2014-2.webp', 'Another view of the 2014 Chevrolet Tahoe');
