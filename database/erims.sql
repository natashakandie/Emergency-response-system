-- ERIMS MySQL database script
CREATE DATABASE IF NOT EXISTS erims;
USE erims;

CREATE TABLE roles (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(50) NOT NULL UNIQUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(150) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  role_id INT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (role_id) REFERENCES roles(id)
);

CREATE TABLE incident_types (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL UNIQUE,
  description TEXT
);

CREATE TABLE incidents (
  id INT AUTO_INCREMENT PRIMARY KEY,
  title VARCHAR(200) NOT NULL,
  description TEXT NOT NULL,
  incident_type_id INT NOT NULL,
  user_id INT NOT NULL,
  responder_id INT NULL,
  latitude DECIMAL(10, 8) NOT NULL,
  longitude DECIMAL(11, 8) NOT NULL,
  severity VARCHAR(30) NOT NULL,
  classification VARCHAR(120),
  resource_recommendation VARCHAR(255),
  image_path VARCHAR(255),
  status VARCHAR(50) NOT NULL DEFAULT 'Pending',
  priority VARCHAR(30) DEFAULT 'Medium',
  reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
  FOREIGN KEY (incident_type_id) REFERENCES incident_types(id),
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (responder_id) REFERENCES users(id)
);

CREATE TABLE responders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  vehicle VARCHAR(100),
  status VARCHAR(50) DEFAULT 'Available',
  last_seen TIMESTAMP NULL,
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE assignments (
  id INT AUTO_INCREMENT PRIMARY KEY,
  incident_id INT NOT NULL,
  responder_id INT NOT NULL,
  assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  status VARCHAR(50) DEFAULT 'Assigned',
  FOREIGN KEY (incident_id) REFERENCES incidents(id),
  FOREIGN KEY (responder_id) REFERENCES responders(id)
);

CREATE TABLE locations (
  id INT AUTO_INCREMENT PRIMARY KEY,
  incident_id INT NULL,
  user_id INT NULL,
  latitude DECIMAL(10,8) NOT NULL,
  longitude DECIMAL(11,8) NOT NULL,
  recorded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (incident_id) REFERENCES incidents(id),
  FOREIGN KEY (user_id) REFERENCES users(id)
);

CREATE TABLE notifications (
  id INT AUTO_INCREMENT PRIMARY KEY,
  user_id INT NOT NULL,
  incident_id INT,
  message VARCHAR(255) NOT NULL,
  type VARCHAR(80),
  is_read TINYINT(1) DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (user_id) REFERENCES users(id),
  FOREIGN KEY (incident_id) REFERENCES incidents(id)
);

CREATE TABLE incident_updates (
  id INT AUTO_INCREMENT PRIMARY KEY,
  incident_id INT NOT NULL,
  responder_id INT NULL,
  status VARCHAR(50) NOT NULL,
  note TEXT,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (incident_id) REFERENCES incidents(id),
  FOREIGN KEY (responder_id) REFERENCES users(id)
);

CREATE TABLE reports (
  id INT AUTO_INCREMENT PRIMARY KEY,
  incident_id INT NOT NULL,
  responder_id INT NOT NULL,
  report_text TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (incident_id) REFERENCES incidents(id),
  FOREIGN KEY (responder_id) REFERENCES users(id)
);

INSERT INTO roles (name) VALUES
('Citizen'),
('Dispatcher'),
('Responder'),
('Administrator');

INSERT INTO incident_types (name, description) VALUES
('Fire', 'Fire-related emergency incidents'),
('Medical', 'Medical emergencies and health crises'),
('Accident', 'Traffic and transport accidents'),
('Security', 'Security-related incidents');

INSERT INTO users (name, email, password, role_id) VALUES
('Admin User', 'admin@erims.local', '$2b$12$uH6GTsfs5m6TvIEeHHe5a.cPMYlQxHi7E6tp6G0QFZzj98L7ur8bG', 4),
('Dispatcher User', 'dispatcher@erims.local', '$2b$12$uH6GTsfs5m6TvIEeHHe5a.cPMYlQxHi7E6tp6G0QFZzj98L7ur8bG', 2),
('Responder User', 'responder@erims.local', '$2b$12$uH6GTsfs5m6TvIEeHHe5a.cPMYlQxHi7E6tp6G0QFZzj98L7ur8bG', 3),
('Citizen User', 'citizen@erims.local', '$2b$12$uH6GTsfs5m6TvIEeHHe5a.cPMYlQxHi7E6tp6G0QFZzj98L7ur8bG', 1);

INSERT INTO incidents (title, description, incident_type_id, user_id, latitude, longitude, severity, classification, resource_recommendation, image_path, status)
VALUES
('Warehouse fire', 'A fire has broken out in the warehouse district.', 1, 4, 34.052235, -118.243683, 'High', 'Structural fire', 'Fire engine squad', NULL, 'Pending'),
('Traffic collision', 'Multiple-vehicle accident on the highway.', 3, 4, 34.040713, -118.246769, 'Medium', 'Road accident', 'Ambulance and tow truck', NULL, 'Pending');
