-- Test data for providers and appointments
INSERT INTO users (id, first_name, last_name, email, password_hash, phone, user_type) VALUES (1, 'Doctor', 'Strange', 'doctor1@example.com', '.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1234567890', 'PROVIDER');
INSERT INTO users (id, first_name, last_name, email, password_hash, phone, user_type) VALUES (2, 'Doctor', 'Strange', 'doctor2@example.com', '.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1234567891', 'PROVIDER');
INSERT INTO users (id, first_name, last_name, email, password_hash, phone, user_type) VALUES (3, 'John', 'Doe', 'patient@example.com', '.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi', '1234567892', 'PATIENT');
INSERT INTO providers (id, user_id, name, email, specialty, department, experience) VALUES (1, 1, 'Doctor Strange', 'doctor1@example.com', 'Neurosurgery', 'Neurology', '10 years');
INSERT INTO providers (id, user_id, name, email, specialty, department, experience) VALUES (2, 2, 'Doctor Strange', 'doctor2@example.com', 'Cardiology', 'Cardiology', '8 years');
INSERT INTO appointments (id, patient_id, provider_id, start_time, end_time, status, notes) VALUES (1, 3, 1, '2026-03-15 10:00:00', '2026-03-15 11:00:00', 'CONFIRMED', 'Regular checkup');
INSERT INTO appointments (id, patient_id, provider_id, start_time, end_time, status, notes) VALUES (2, 3, 2, '2026-03-15 14:00:00', '2026-03-15 15:00:00', 'CONFIRMED', 'Follow-up visit');
