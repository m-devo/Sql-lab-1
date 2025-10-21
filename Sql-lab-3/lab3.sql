USE ITI_System;

ALTER TABLE students 
ADD gender ENUM('Male', 'Female') AFTER name;

ALTER TABLE students 
ADD birth_date DATE AFTER gender;

ALTER TABLE students 
ADD first_name VARCHAR(50) AFTER student_id,
ADD last_name VARCHAR(50) AFTER first_name;

UPDATE students 
SET first_name = SUBSTRING_INDEX(name, ' ', 1),
    last_name = SUBSTRING_INDEX(name, ' ', -1);

ALTER TABLE students 
DROP COLUMN name;

ALTER TABLE students 
ADD contact_info JSON AFTER last_name;

UPDATE students 
SET contact_info = JSON_OBJECT(
    'address', address,
    'email', email
);

ALTER TABLE students 
DROP COLUMN address,
DROP COLUMN email;

UPDATE students SET 
    gender = 'Male',
    birth_date = '1995-03-12'
WHERE student_id = 1;

UPDATE students SET 
    gender = 'Male',
    birth_date = '1998-06-05'
WHERE student_id = 2;

UPDATE students SET 
    gender = 'Male',
    birth_date = '2001-09-21'
WHERE student_id = 3;

UPDATE students SET 
    gender = 'Male',
    birth_date = '1993-22-07'
WHERE student_id = 4;

UPDATE students SET 
    gender = 'Male',
    birth_date = '1992-11-15'
WHERE student_id = 5;

SELECT * FROM students;
SELECT * FROM students WHERE gender = 'Male';
SELECT COUNT(*) AS female_count FROM students WHERE gender = 'Female';
SELECT * FROM students WHERE birth_date < '1992-10-01';
SELECT * FROM students WHERE gender = 'Male' AND birth_date < '1991-10-01';
SELECT subject_name, max_score FROM subjects ORDER BY max_score DESC;
SELECT subject_name, max_score FROM subjects ORDER BY max_score DESC LIMIT 1;
SELECT * FROM students WHERE first_name LIKE 'A%';
SELECT COUNT(*) AS mohamed_count FROM students WHERE first_name = 'Mohamed';
SELECT gender, COUNT(*) AS count FROM students GROUP BY gender;
SELECT first_name, COUNT(*) AS name_count FROM students GROUP BY first_name HAVING COUNT(*) > 2;

SELECT 
    CONCAT(s.first_name, ' ', s.last_name) AS student_name,
    sub.subject_name,
    ex.score
FROM exam_results ex
JOIN enroll e ON ex.enrollment_id = e.enrollment_id
JOIN students s ON e.student_id = s.student_id
JOIN subjects sub ON e.subject_id = sub.subject_id;

DELETE s
FROM students s
JOIN enroll e ON s.student_id = e.student_id
JOIN exam_results ex ON e.enrollment_id = ex.enrollment_id
JOIN subjects sub ON e.subject_id = sub.subject_id
WHERE ex.score < 50 AND sub.subject_name = 'C Programming';
