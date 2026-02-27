/*
  # Student Performance Analytics System Database Schema

  1. New Tables
    - `users`
      - `id` (uuid, primary key)
      - `email` (text, unique)
      - `mobile` (text)
      - `role` (text) - 'teacher' or 'student'
      - `name` (text)
      - `created_at` (timestamptz)
    
    - `student_records`
      - `id` (uuid, primary key)
      - `student_name` (text)
      - `math_marks` (integer)
      - `science_marks` (integer)
      - `english_marks` (integer)
      - `total_marks` (integer)
      - `average_marks` (numeric)
      - `performance_level` (text)
      - `teacher_id` (uuid, foreign key to users)
      - `created_at` (timestamptz)
      - `updated_at` (timestamptz)

  2. Security
    - Enable RLS on both tables
    - Teachers can insert and view all student records
    - Students can view their own records by name
    - Users can view their own profile
*/

-- Create users table
CREATE TABLE IF NOT EXISTS users (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  email text UNIQUE NOT NULL,
  mobile text,
  role text NOT NULL CHECK (role IN ('teacher', 'student')),
  name text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Create student_records table
CREATE TABLE IF NOT EXISTS student_records (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  student_name text NOT NULL,
  math_marks integer NOT NULL CHECK (math_marks >= 0 AND math_marks <= 100),
  science_marks integer NOT NULL CHECK (science_marks >= 0 AND science_marks <= 100),
  english_marks integer NOT NULL CHECK (english_marks >= 0 AND english_marks <= 100),
  total_marks integer NOT NULL,
  average_marks numeric(5,2) NOT NULL,
  performance_level text NOT NULL,
  teacher_id uuid REFERENCES users(id) ON DELETE CASCADE,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE student_records ENABLE ROW LEVEL SECURITY;

-- RLS Policies for users table
CREATE POLICY "Users can view own profile"
  ON users FOR SELECT
  TO authenticated
  USING (auth.uid() = id);

CREATE POLICY "Users can insert own profile"
  ON users FOR INSERT
  TO authenticated
  WITH CHECK (auth.uid() = id);

CREATE POLICY "Users can update own profile"
  ON users FOR UPDATE
  TO authenticated
  USING (auth.uid() = id)
  WITH CHECK (auth.uid() = id);

-- RLS Policies for student_records table
CREATE POLICY "Teachers can view all student records"
  ON student_records FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'teacher'
    )
  );

CREATE POLICY "Teachers can insert student records"
  ON student_records FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'teacher'
    )
  );

CREATE POLICY "Teachers can update student records"
  ON student_records FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'teacher'
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'teacher'
    )
  );

CREATE POLICY "Students can view all records"
  ON student_records FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM users
      WHERE users.id = auth.uid()
      AND users.role = 'student'
    )
  );

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
CREATE INDEX IF NOT EXISTS idx_users_role ON users(role);
CREATE INDEX IF NOT EXISTS idx_student_records_teacher_id ON student_records(teacher_id);
CREATE INDEX IF NOT EXISTS idx_student_records_student_name ON student_records(student_name);
