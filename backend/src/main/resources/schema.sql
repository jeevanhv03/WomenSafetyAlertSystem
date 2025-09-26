-- USERS TABLE
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL UNIQUE,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- EMERGENCY CONTACTS TABLE
CREATE TABLE emergency_contacts (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    contact_type ENUM('email', 'sms') DEFAULT 'email',
    contact_value VARCHAR(100) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ALERTS LOG TABLE
CREATE TABLE alerts_log (
    id INT AUTO_INCREMENT PRIMARY KEY,
    user_id INT NOT NULL,
    latitude DOUBLE,
    longitude DOUBLE,
    zone_status ENUM('safe', 'caution', 'unsafe') DEFAULT 'safe',
    alert_time TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);

-- ZONES TABLE (OPTIONAL, for admin)
CREATE TABLE zones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    area_name VARCHAR(100),
    lat DOUBLE,
    lng DOUBLE,
    status ENUM('safe', 'caution', 'unsafe') DEFAULT 'safe'
);