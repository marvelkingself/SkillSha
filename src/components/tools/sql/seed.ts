export const SEED_SQL = `
CREATE TABLE departments (
  dept_id INTEGER PRIMARY KEY,
  dept_name TEXT NOT NULL,
  location TEXT
);
INSERT INTO departments VALUES
 (1,'Computer Science','Block A'),(2,'Electronics','Block B'),(3,'Mechanical','Block C'),
 (4,'Management','Block D'),(5,'Data Science','Block A');

CREATE TABLE students (
  student_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT UNIQUE,
  city TEXT,
  dept_id INTEGER REFERENCES departments(dept_id),
  year INTEGER,
  cgpa REAL
);
INSERT INTO students VALUES
 (1,'Aarav Sharma','aarav@example.com','Delhi',1,3,8.7),
 (2,'Diya Patel','diya@example.com','Ahmedabad',5,2,9.1),
 (3,'Rohan Nair','rohan@example.com','Kochi',2,4,7.4),
 (4,'Ananya Iyer','ananya@example.com','Chennai',1,2,8.2),
 (5,'Kabir Singh','kabir@example.com','Chandigarh',3,3,6.9),
 (6,'Meera Reddy','meera@example.com','Hyderabad',5,4,8.9),
 (7,'Arjun Das','arjun@example.com','Kolkata',4,1,7.8),
 (8,'Sara Khan','sara@example.com','Noida',1,1,9.4),
 (9,'Vikram Rao','vikram@example.com','Bengaluru',2,2,7.1),
 (10,'Ishita Gupta','ishita@example.com','Jaipur',5,3,8.4),
 (11,'Nikhil Joshi','nikhil@example.com','Pune',3,4,6.5),
 (12,'Priya Menon','priya@example.com','Kochi',4,2,8.0);

CREATE TABLE courses (
  course_id INTEGER PRIMARY KEY,
  title TEXT NOT NULL,
  dept_id INTEGER REFERENCES departments(dept_id),
  credits INTEGER,
  fee INTEGER
);
INSERT INTO courses VALUES
 (101,'Database Systems',1,4,12000),(102,'Data Structures',1,4,11000),(103,'Machine Learning',5,4,15000),
 (104,'Digital Electronics',2,3,9000),(105,'Thermodynamics',3,3,8500),(106,'Marketing Analytics',4,3,10000),
 (107,'Python for Data Science',5,3,9500),(108,'Embedded Systems',2,4,12500);

CREATE TABLE enrollments (
  enrollment_id INTEGER PRIMARY KEY,
  student_id INTEGER REFERENCES students(student_id),
  course_id INTEGER REFERENCES courses(course_id),
  grade TEXT,
  enrolled_on TEXT
);
INSERT INTO enrollments VALUES
 (1,1,101,'A','2025-07-15'),(2,1,102,'A+','2025-07-15'),(3,2,103,'O','2025-07-16'),(4,2,107,'A+','2025-07-16'),
 (5,3,104,'B','2025-07-17'),(6,3,108,'B+','2025-07-17'),(7,4,101,'A','2025-07-18'),(8,4,107,'B+','2025-07-18'),
 (9,5,105,'C','2025-07-18'),(10,6,103,'A+','2025-07-19'),(11,7,106,'A','2025-07-19'),(12,8,101,'O','2025-07-20'),
 (13,8,103,'O','2025-07-20'),(14,9,104,'B','2025-07-21'),(15,10,107,'A','2025-07-21'),(16,11,105,'C','2025-07-22'),
 (17,12,106,'A','2025-07-22'),(18,10,103,'A+','2025-07-23');

CREATE TABLE employees (
  emp_id INTEGER PRIMARY KEY,
  name TEXT NOT NULL,
  role TEXT,
  dept_id INTEGER REFERENCES departments(dept_id),
  salary INTEGER,
  manager_id INTEGER REFERENCES employees(emp_id),
  hired_on TEXT
);
INSERT INTO employees VALUES
 (1,'Dr. Neha Kapoor','Head of Department',1,180000,NULL,'2015-06-01'),
 (2,'Rahul Verma','Professor',1,140000,1,'2017-08-12'),
 (3,'Sneha Kulkarni','Assistant Professor',1,95000,1,'2021-01-10'),
 (4,'Dr. Imran Ali','Head of Department',2,175000,NULL,'2014-03-20'),
 (5,'Pooja Sinha','Lab Engineer',2,60000,4,'2022-07-01'),
 (6,'Karan Mehta','Professor',3,130000,NULL,'2016-11-05'),
 (7,'Ayesha Siddiqui','Placement Officer',4,85000,NULL,'2019-02-14'),
 (8,'Dr. Suresh Pillai','Head of Department',5,190000,NULL,'2018-09-09'),
 (9,'Tanvi Shah','Data Scientist (Faculty)',5,120000,8,'2020-04-18'),
 (10,'Manish Yadav','Teaching Assistant',5,45000,9,'2024-06-25');
`;

export type Sample = { label: string; sql: string };

export const SAMPLES: Sample[] = [
  { label: "All students", sql: "SELECT * FROM students;" },
  { label: "WHERE + ORDER BY", sql: "SELECT name, city, cgpa\nFROM students\nWHERE cgpa >= 8\nORDER BY cgpa DESC;" },
  { label: "COUNT per department", sql: "SELECT d.dept_name, COUNT(s.student_id) AS total_students\nFROM departments d\nLEFT JOIN students s ON s.dept_id = d.dept_id\nGROUP BY d.dept_name\nORDER BY total_students DESC;" },
  { label: "AVG / MIN / MAX CGPA", sql: "SELECT year,\n       ROUND(AVG(cgpa), 2) AS avg_cgpa,\n       MIN(cgpa) AS min_cgpa,\n       MAX(cgpa) AS max_cgpa\nFROM students\nGROUP BY year;" },
  { label: "INNER JOIN (3 tables)", sql: "SELECT s.name, c.title, e.grade\nFROM enrollments e\nJOIN students s ON s.student_id = e.student_id\nJOIN courses  c ON c.course_id  = e.course_id\nORDER BY s.name;" },
  { label: "SUM fees by department", sql: "SELECT d.dept_name, SUM(c.fee) AS total_fee\nFROM courses c\nJOIN departments d ON d.dept_id = c.dept_id\nGROUP BY d.dept_name;" },
  { label: "HAVING", sql: "SELECT course_id, COUNT(*) AS enrolled\nFROM enrollments\nGROUP BY course_id\nHAVING COUNT(*) >= 3;" },
  { label: "Self join (manager)", sql: "SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.emp_id = e.manager_id;" },
  { label: "Subquery", sql: "SELECT name, salary\nFROM employees\nWHERE salary > (SELECT AVG(salary) FROM employees);" },
  { label: "INSERT", sql: "INSERT INTO students (name, email, city, dept_id, year, cgpa)\nVALUES ('Rhea Bose', 'rhea@example.com', 'Noida', 5, 1, 8.8);\n\nSELECT * FROM students WHERE name = 'Rhea Bose';" },
  { label: "UPDATE", sql: "UPDATE employees SET salary = salary * 1.10 WHERE dept_id = 5;\n\nSELECT name, salary FROM employees WHERE dept_id = 5;" },
  { label: "DELETE", sql: "DELETE FROM enrollments WHERE grade = 'C';\n\nSELECT COUNT(*) AS remaining FROM enrollments;" },
  { label: "CREATE + DROP TABLE", sql: "CREATE TABLE projects (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL,\n  student_id INTEGER REFERENCES students(student_id)\n);\n\nINSERT INTO projects (name, student_id) VALUES ('Chatbot', 1), ('Sales Dashboard', 2);\nSELECT * FROM projects;\n\n-- DROP TABLE projects;" },
];

export const DEFAULT_SQL = SAMPLES[2].sql;
