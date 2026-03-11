-- Shop.Project Seed Data
-- Run after schema.sql to populate products

USE shop_db;

INSERT INTO products (product_id, title, description, price) VALUES
('34e1a2a7-d0a9-4c7a-99f6-c2d5b5afaa06', 'Galaxy A52', 'A mid-range smartphone with great camera and long battery life', 17999.25),
('36239a24-f71d-4f11-a93e-506775f882e9', 'Pixel 6', 'A high-end smartphone by Google with advanced AI features', 56999.00),
('3a76a453-97ae-46b4-bdd7-822cc1577b35', 'Sony Erricson T100', 'description info', 89223.00),
('4f4b4f16-77cb-4c24-bcae-238cde406fb3', 'Reno6', 'A stylish smartphone by OPPO with SuperVOOC charging', 25999.50),
('5c5f94eb-7e38-45e1-b7c9-57dfb7a2b93c', 'Nova 8i', 'A mid-range smartphone by Huawei with quad-camera system', 12000.99),
('6f1a6b96-6cd2-439c-a648-88b9f287f7d2', 'Moto G60', 'A reliable and durable smartphone with 108MP camera', 15999.00),
('88a3f826-9c3d-4f7c-a56e-156d7c3f3b28', 'Phone X', 'A sleek and powerful smartphone with OLED display', 8499.99),
('9b4d4a1a-5224-4ad4-b4e3-053dcbfa0f3c', 'iPhone SE', 'A compact and affordable iPhone with A15 Bionic chip', 38999.50),
('9b898f43-c05a-48a4-acce-ea167623c2ac', 'Samsung A50', NULL, 1200.50),
('a3d0fa3b-8e2c-4d19-bf2a-950b8c998a58', 'Galaxy Z Flip 3', 'A foldable smartphone by Samsung with unique flip design', 79999.00),
('e144947e-3af7-4d3c-8327-ecf39255617d', 'Zenfone 8', 'A compact flagship smartphone by ASUS', 25999.75),
('efd82d85-8dd6-4979-bf5c-96933d9c2f7d', 'Redmi Note 11', 'A budget-friendly smartphone by Xiaomi with AMOLED display', 7999.00)
ON DUPLICATE KEY UPDATE title=title;

-- Sample similar products relationships
INSERT IGNORE INTO similar_products (product_id, similar_product_id) VALUES
('34e1a2a7-d0a9-4c7a-99f6-c2d5b5afaa06', '88a3f826-9c3d-4f7c-a56e-156d7c3f3b28'),
('34e1a2a7-d0a9-4c7a-99f6-c2d5b5afaa06', '9b4d4a1a-5224-4ad4-b4e3-053dcbfa0f3c'),
('e144947e-3af7-4d3c-8327-ecf39255617d', '6f1a6b96-6cd2-439c-a648-88b9f287f7d2');

-- Sample comments
INSERT INTO comments (comment_id, product_id, title, email, body) VALUES
('c1a00001-0000-0000-0000-000000000001', '34e1a2a7-d0a9-4c7a-99f6-c2d5b5afaa06', 'Great phone!', 'user1@example.com', 'Really happy with this purchase. Camera is amazing.'),
('c1a00002-0000-0000-0000-000000000002', '34e1a2a7-d0a9-4c7a-99f6-c2d5b5afaa06', 'Good value', 'user2@example.com', 'Good mid-range device for the price.'),
('c1a00003-0000-0000-0000-000000000003', '36239a24-f71d-4f11-a93e-506775f882e9', 'Best Android phone', 'pixel_fan@example.com', 'Google Pixel 6 is simply the best Android experience.')
ON DUPLICATE KEY UPDATE title=title;

-- Sample images
INSERT INTO product_images (image_id, product_id, url) VALUES
('i1a00001-0000-0000-0000-000000000001', '34e1a2a7-d0a9-4c7a-99f6-c2d5b5afaa06', 'https://picsum.photos/seed/galaxy-a52/400/400'),
('i1a00002-0000-0000-0000-000000000002', '36239a24-f71d-4f11-a93e-506775f882e9', 'https://picsum.photos/seed/pixel6/400/400'),
('i1a00003-0000-0000-0000-000000000003', '88a3f826-9c3d-4f7c-a56e-156d7c3f3b28', 'https://picsum.photos/seed/phonex/400/400')
ON DUPLICATE KEY UPDATE url=url;
