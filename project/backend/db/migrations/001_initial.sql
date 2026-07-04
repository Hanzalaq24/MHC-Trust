-- MHC Trust Database Schema
-- Migration: 001_initial

-- Users table (admin, staff, doctor)
CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'staff', 'doctor')),
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Cases table (patient applications)
CREATE TABLE IF NOT EXISTS cases (
  id SERIAL PRIMARY KEY,
  applicant_name VARCHAR(255) NOT NULL,
  aadhaar VARCHAR(20),
  phone VARCHAR(20),
  address TEXT,
  photo_url TEXT,
  medical_reason TEXT,
  family_adults INTEGER DEFAULT 0,
  family_women INTEGER DEFAULT 0,
  family_children INTEGER DEFAULT 0,
  total_family_members INTEGER DEFAULT 0,
  earning_members INTEGER DEFAULT 0,
  monthly_income NUMERIC(10, 2) DEFAULT 0,
  housing_type VARCHAR(20) CHECK (housing_type IN ('owned', 'rented')),
  monthly_rent NUMERIC(10, 2) DEFAULT 0,
  zakat_eligible BOOLEAN DEFAULT FALSE,
  prev_mhc_aid BOOLEAN DEFAULT FALSE,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'under_review', 'approved', 'rejected', 'completed')),
  assigned_doctor_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  officer_name VARCHAR(255),
  officer_signature_url TEXT,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);

-- Documents table (uploaded files for cases)
CREATE TABLE IF NOT EXISTS documents (
  id SERIAL PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  file_url TEXT NOT NULL,
  file_name VARCHAR(255),
  file_type VARCHAR(50),
  uploaded_at TIMESTAMP DEFAULT NOW()
);

-- Audit log (track all case changes)
CREATE TABLE IF NOT EXISTS audit_log (
  id SERIAL PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  action VARCHAR(100) NOT NULL,
  user_id INTEGER REFERENCES users(id) ON DELETE SET NULL,
  details TEXT,
  timestamp TIMESTAMP DEFAULT NOW()
);

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_cases_status ON cases(status);
CREATE INDEX IF NOT EXISTS idx_cases_assigned_doctor ON cases(assigned_doctor_id);
CREATE INDEX IF NOT EXISTS idx_cases_created_at ON cases(created_at);
CREATE INDEX IF NOT EXISTS idx_documents_case_id ON documents(case_id);
CREATE INDEX IF NOT EXISTS idx_audit_log_case_id ON audit_log(case_id);
CREATE INDEX IF NOT EXISTS idx_users_email ON users(email);
