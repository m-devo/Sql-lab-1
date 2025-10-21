CREATE DATABASE IF NOT EXISTS ITI_System;
USE ITI_System;

CREATE TABLE students (
    student_id INT PRIMARY KEY AUTO_INCREMENT,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    address TEXT
);

CREATE TABLE student_phones (
    phone_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    phone_number VARCHAR(20) NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE
);

CREATE TABLE subjects (
    subject_id INT PRIMARY KEY AUTO_INCREMENT,
    subject_name VARCHAR(50) UNIQUE NOT NULL,
    description TEXT,
    max_score INT NOT NULL
);

CREATE TABLE enroll (
    enrollment_id INT PRIMARY KEY AUTO_INCREMENT,
    student_id INT NOT NULL,
    subject_id INT NOT NULL,
    FOREIGN KEY (student_id) REFERENCES students(student_id) ON DELETE CASCADE,
    FOREIGN KEY (subject_id) REFERENCES subjects(subject_id) ON DELETE CASCADE
);

CREATE TABLE exam_results (
    exam_id INT PRIMARY KEY AUTO_INCREMENT,
    enrollment_id INT NOT NULL,
    exam_date DATE NOT NULL,
    score DECIMAL(5,2) NOT NULL,
    FOREIGN KEY (enrollment_id) REFERENCES enroll(enrollment_id) ON DELETE CASCADE
);

INSERT INTO students (name, email, address)
VALUES
('Mohamed Ali', 'mohamed.ali@iti.com', 'Cairo, Egypt'),
('Ahmed Essam', 'ahmed.essam@iti.com', 'Cairo, Egypt'),
('Omar Youssef', 'omar.youssef@iti.com', 'Cairo, Egypt'),
('Ali Gamal', 'ali.gamal@iti.com', 'Cairo, Egypt'),
('Mohamed Ahmed', 'mohamed.ahmed@iti.com', 'Cairo, Egypt');

INSERT INTO student_phones (student_id, phone_number)
VALUES
(1, '01100000001'),
(2, '01100000002'),
(2, '01200000002'),
(3, '01100000003'),
(4, '01500000004');

INSERT INTO subjects (subject_name, description, max_score)
VALUES
('C Programming', 'Intro to C language and basics', 100),
('C++', 'Object-Oriented Programming with C++', 100),
('HTML', 'HTML5 and CSS3', 100),
('JavaScript', 'JS fundamentals', 100),
('Database', 'Introduction to SQL', 100);

INSERT INTO enroll (student_id, subject_id)
VALUES
(1, 1),
(1, 2),
(2, 3),
(3, 4),
(4, 5);

INSERT INTO exam_results (enrollment_id, exam_date, score)
VALUES
(1, '2025-05-10', 88.50),
(2, '2025-05-15', 91.00),
(3, '2025-06-01', 85.00),
(4, '2025-06-10', 79.25),
(5, '2025-06-20', 95.75);
