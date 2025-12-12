CREATE DATABASE IF NOT EXISTS phone_verification_db;
USE phone_verification_db;
CREATE TABLE IF NOT EXISTS registrations (
    id INT AUTO_INCREMENT PRIMARY KEY,          
    name VARCHAR(100) NOT NULL,                
    email VARCHAR(150) NOT NULL,               
    phone CHAR(6) NOT NULL UNIQUE,              
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
);
