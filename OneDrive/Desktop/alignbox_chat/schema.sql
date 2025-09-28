-- schema.sql
CREATE DATABASE IF NOT EXISTS alignbox_chat CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
USE alignbox_chat;

CREATE TABLE IF NOT EXISTS messages (
  id INT AUTO_INCREMENT PRIMARY KEY,
  sender_name VARCHAR(100) DEFAULT 'Anonymous',
  is_anonymous TINYINT(1) DEFAULT 1,
  content TEXT NOT NULL,
  created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

-- optional sample rows
INSERT INTO messages (sender_name, is_anonymous, content) VALUES
('Abhay Shukla', 0, 'We have Surprise For you!!'),
('Anonymous', 1, 'I''m Excited For this Event! Ho-Ho'),
('You', 0, 'Hi Guysss 👋');
