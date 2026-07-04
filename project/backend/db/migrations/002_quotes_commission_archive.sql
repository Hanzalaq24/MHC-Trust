-- Migration 002: Quotes, Commission, Archive tables

-- Quotes table (doctors submit pricing)
CREATE TABLE IF NOT EXISTS quotes (
  id SERIAL PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  doctor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  quoted_price NUMERIC(10,2) NOT NULL,
  notes TEXT,
  submitted_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(case_id, doctor_id)
);

-- Commission tracking
CREATE TABLE IF NOT EXISTS commission (
  id SERIAL PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  doctor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  quoted_price NUMERIC(10,2) NOT NULL,
  commission_amount NUMERIC(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'received')),
  assigned_date TIMESTAMP DEFAULT NOW(),
  received_date TIMESTAMP
);

-- Archive metadata (for 6-month archival)
CREATE TABLE IF NOT EXISTS archive_metadata (
  id SERIAL PRIMARY KEY,
  case_id INTEGER NOT NULL,
  applicant_name VARCHAR(255),
  archive_path VARCHAR(255),
  archived_date TIMESTAMP DEFAULT NOW(),
  last_accessed TIMESTAMP,
  access_count INTEGER DEFAULT 0,
  case_data JSONB
);

-- Indexes
CREATE INDEX IF NOT EXISTS idx_quotes_case_id ON quotes(case_id);
CREATE INDEX IF NOT EXISTS idx_quotes_doctor_id ON quotes(doctor_id);
CREATE INDEX IF NOT EXISTS idx_commission_case_id ON commission(case_id);
CREATE INDEX IF NOT EXISTS idx_commission_status ON commission(status);
CREATE INDEX IF NOT EXISTS idx_archive_case_id ON archive_metadata(case_id);
