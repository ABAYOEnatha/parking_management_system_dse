-- Users table
CREATE TABLE IF NOT EXISTS users (
  userId INT AUTO_INCREMENT PRIMARY KEY,
  fullName VARCHAR(255) UNIQUE NOT NULL,
  phone VARCHAR(20) NOT NULL,
  password VARCHAR(255) NOT NULL,
  role ENUM('ParkingManager', 'Driver') NOT NULL
);

-- Vehicles table
CREATE TABLE IF NOT EXISTS vehicles (
  vehicleId INT AUTO_INCREMENT PRIMARY KEY,
  plateNumber VARCHAR(20) UNIQUE NOT NULL,
  vehicleType VARCHAR(50) NOT NULL,
  userId INT NOT NULL,
  FOREIGN KEY (userId) REFERENCES users(userId) ON DELETE CASCADE
);

-- Parking records table
CREATE TABLE IF NOT EXISTS parking_records (
  recordId INT AUTO_INCREMENT PRIMARY KEY,
  entryTime DATETIME NOT NULL,
  exitTime DATETIME NULL,
  totalHours INT NULL,
  totalAmount DECIMAL(10,2) NULL,
  vehicleId INT NOT NULL,
  recordedBy INT NOT NULL,
  FOREIGN KEY (vehicleId) REFERENCES vehicles(vehicleId) ON DELETE CASCADE,
  FOREIGN KEY (recordedBy) REFERENCES users(userId) ON DELETE CASCADE
);