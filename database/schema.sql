-- Shop.Project Database Schema
-- Run this file to create the database and tables

CREATE DATABASE IF NOT EXISTS shop_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE shop_db;

-- Products table
CREATE TABLE IF NOT EXISTS products (
  product_id VARCHAR(36) PRIMARY KEY,
  title VARCHAR(255) NOT NULL,
  description TEXT,
  price DECIMAL(10,2)
);

-- Product images table
CREATE TABLE IF NOT EXISTS product_images (
  image_id VARCHAR(36) PRIMARY KEY,
  product_id VARCHAR(36) NOT NULL,
  url TEXT NOT NULL,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- Comments table
CREATE TABLE IF NOT EXISTS comments (
  comment_id VARCHAR(36) PRIMARY KEY,
  product_id VARCHAR(36) NOT NULL,
  title VARCHAR(255),
  email VARCHAR(255),
  body TEXT,
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE
);

-- Similar products table (NEW)
-- Stores bidirectional similarity relationships between products.
-- A single row (product_id, similar_product_id) represents that both
-- products are considered "similar" to each other.
CREATE TABLE IF NOT EXISTS similar_products (
  product_id VARCHAR(36) NOT NULL,
  similar_product_id VARCHAR(36) NOT NULL,
  PRIMARY KEY (product_id, similar_product_id),
  FOREIGN KEY (product_id) REFERENCES products(product_id) ON DELETE CASCADE,
  FOREIGN KEY (similar_product_id) REFERENCES products(product_id) ON DELETE CASCADE
);
