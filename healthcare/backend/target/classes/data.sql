-- Insert test users (password: password123 - hashed with BCrypt)
INSERT INTO users (first_name, last_name, email, password_hash, phone, user_type) VALUES
('Raj', 'Patel', 'test+dev@example.com', '$2a$10$hWvL6YNqJNX8C3U3BPwJNO.Zv9n7BX4yJ7Z1c0V9e0K5a5K5e5K5e', '9841234567', 'PATIENT');
INSERT INTO users (first_name, last_name, email, password_hash, phone, user_type) VALUES
('Admin', 'User', 'admin@example.com', '$2a$10$hWvL6YNqJNX8C3U3BPwJNO.Zv9n7BX4yJ7Z1c0V9e0K5a5K5e5K5e', '9840000000', 'ADMIN');
INSERT INTO users (first_name, last_name, email, password_hash, phone, user_type) VALUES
('Priya', 'Sharma', 'doctor1@example.com', '$2a$10$hWvL6YNqJNX8C3U3BPwJNO.Zv9n7BX4yJ7Z1c0V9e0K5a5K5e5K5e', '9843333333', 'PROVIDER');
INSERT INTO users (first_name, last_name, email, password_hash, phone, user_type) VALUES
('Rajesh', 'Kumar', 'doctor2@example.com', '$2a$10$hWvL6YNqJNX8C3U3BPwJNO.Zv9n7BX4yJ7Z1c0V9e0K5a5K5e5K5e', '9844444444', 'PROVIDER');
INSERT INTO users (first_name, last_name, email, password_hash, phone, user_type) VALUES
('Anjali', 'Poudel', 'doctor3@example.com', '$2a$10$hWvL6YNqJNX8C3U3BPwJNO.Zv9n7BX4yJ7Z1c0V9e0K5a5K5e5K5e', '9845555555', 'PROVIDER');