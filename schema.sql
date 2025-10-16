
-- Minimal schema for the backend
CREATE DATABASE IF NOT EXISTS `crypto_mining`;
USE `crypto_mining`;

CREATE TABLE IF NOT EXISTS `users` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `username` VARCHAR(100) NOT NULL UNIQUE,
  `password` VARCHAR(255) NOT NULL,
  `status` ENUM('active','pending','blocked') DEFAULT 'active'
);

CREATE TABLE IF NOT EXISTS `transactions` (
  `id` INT AUTO_INCREMENT PRIMARY KEY,
  `userId` INT NOT NULL,
  `amount` DECIMAL(12,2) NOT NULL,
  `type` ENUM('deposit','withdraw','mining','transfer') NOT NULL,
  `date` DATETIME DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (`userId`) REFERENCES `users`(`id`) ON DELETE CASCADE
);
