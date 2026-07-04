# Medical Help Center (MHC) Platform Documentation
### Production System Architecture & Features
**Created by Antigravity (AI Coding Assistant)**

This document provides a comprehensive technical overview and functional explanation of the MHC Charitable Trust Full-Stack Platform.

---

## 1. High-Level Architecture

The platform is designed with a split architecture to optimize performance, security, and developer speed:

```mermaid
graph TD
    A[Public Next.js Website] -->|Submit Patient Application| B[Node.js Express API]
    C[Vite React Admin Dashboard] -->|Manage & Assign Cases| B
    D[Doctor Portal UI] -->|Submit Pricing Quotes| B
    B -->|Persist Records| E[(PostgreSQL Database)]
    B -->|Save Attachments| F[Local Disk Storage]
    B -->|Monthly Backup| G[HDD Backup /mnt/hdd]
    B -->|Auto-Archive 6M| H[Archive Metadata Tracker]
```

* **Frontend Public Website:** Next.js application that renders fast static pages for users to submit charitable medical help requests.
* **Frontend Admin Dashboard:** React SPA (Single Page Application) built with Vite, serving administrators, managers, and doctors on a responsive, app-like viewport.
* **Backend API Gateway:** Node.js + Express backend hosting secure REST API endpoints, JWT role-based middleware, and cron schedulers.
* **Database Engine:** PostgreSQL running with normalized tables, triggers, and speed-optimized indexes.
* **Hosting environment:** Ubuntu-based Hostinger VPS (`72.61.229.171`) using Nginx reverse proxies, PM2 daemon manager, and Let's Encrypt SSL.

---

## 2. Portal & User Workflows

### A. Patient / Public Website (`mhctrust.in`)
* **Case Creation Form:** Patients or trust staff submit application forms providing Aadhaar numbers, monthly income, family size, medical reasons, housing status (owned/rented), and Zakat eligibility.
* **File Attachment Upload:** Secure multipart forms transmit medical prescriptions or income proofs which are stored locally on the VPS disk.
* **Success Feedback:** Direct database persistence triggers updates instantly on the admin screen without polling.

### B. Admin Dashboard Panel (`mhctrust.in/admin`)
* **Live KPI Cards:** Displays metrics for Total Cases, Pending reviews, Under Review, Approved, Rejected, and Completed counts.
* **Mobile bottom navigation bar:** Switches to a 4-tab mobile tab bar (Home, Analytics, Cases, Commissions) on screens smaller than `768px` for a native application feel.
* **Doctor Assignment:** Allows admins to select verified doctors and assign them to inspect case reports.
* **Doctor Quote Comparison:** Lists all incoming pricing quotes submitted by competing doctors for a case, highlighting the lowest quote.
* **Commission Management:** Automatically calculates a 10% commission on the agreed surgical price. Allows managers to record payment status, payment method (Bank Transfer, Cash, Cheque), and receipt transaction IDs. Also supports downloading monthly csv spreadsheets.
* **Real-time Analytics Dashboard:** Uses the Recharts library to plot interactive 6-month LineCharts (Cases vs. Revenue) and case status breakdowns.

### C. Doctor Portal (`mhctrust.in/admin`)
* **Assigned Cases View:** Doctors log in and inspect reports assigned to them.
* **Pricing Quotes Form:** Allows doctors to securely submit quotes and surgical notes.
* **Commissions tracker:** Summarizes total earnings, pending payouts, and successfully received payments.

---

## 3. Database Schema

All database migrations are located under `project/backend/db/migrations/`.

### Table: `users`
Tracks administrators, staff members, and doctors.
```sql
CREATE TABLE users (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) UNIQUE NOT NULL,
  password_hash VARCHAR(255) NOT NULL,
  role VARCHAR(20) NOT NULL CHECK (role IN ('admin', 'staff', 'doctor')),
  phone VARCHAR(20),
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

### Table: `cases`
Stores patient applications, housing details, status, and assigned reviewer.
```sql
CREATE TABLE cases (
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
```

### Table: `quotes`
Allows doctors to bid on assigned cases.
```sql
CREATE TABLE quotes (
  id SERIAL PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  doctor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  quoted_price NUMERIC(10,2) NOT NULL,
  notes TEXT,
  submitted_at TIMESTAMP DEFAULT NOW(),
  UNIQUE(case_id, doctor_id)
);
```

### Table: `commission`
Tracks the 10% commission payments, tracking receipt numbers and payment methods.
```sql
CREATE TABLE commission (
  id SERIAL PRIMARY KEY,
  case_id INTEGER NOT NULL REFERENCES cases(id) ON DELETE CASCADE,
  doctor_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  quoted_price NUMERIC(10,2) NOT NULL,
  commission_amount NUMERIC(10,2) NOT NULL,
  status VARCHAR(20) DEFAULT 'pending' CHECK (status IN ('pending', 'received')),
  assigned_date TIMESTAMP DEFAULT NOW(),
  received_date TIMESTAMP,
  payment_method VARCHAR(50),
  receipt_number VARCHAR(100),
  notes TEXT
);
```

---

## 4. Backend System Services

### A. Document Upload Module
* Integrates `multer` to capture file uploads and persist them to `project/backend/uploads/`.
* Exposes uploads via static express routes to make files viewable in the admin panel.

### B. Automated Archive & Backup Schedulers (`node-cron`)
* **Archiving (1st of Month @ 2 AM):** Selects cases older than 6 months and moves their files to an archive log to free up fast tables.
* **HDD Backup (1st of Month @ 3 AM):** Exports complete databases tables to JSON formats and copies them directly onto mountable HDDs (`/mnt/hdd/BackupData/`).

### C. Nginx Reverse Proxy Config
Configures routing and proxy connections on the VPS:
```nginx
location /admin/ {
    alias /var/www/mhc-platform/admin/dist/;
    try_files $uri $uri/ /admin/index.html;
}

location /api/ {
    proxy_pass http://127.0.0.1:4000/api/;
    proxy_http_version 1.1;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
}
```

---

## 5. Verification Scripts Written
We added several programmatic test files in the backend directory to make sure the platform runs flawlessly:
1. `test-quotes.js`: Verifies doctor quote submissions, admin listings, and commission generation.
2. `test-commission-payments.js`: Tests database storage of payment methods, receipts, and notes.
3. `test-analytics.js`: Validates metrics aggregation algorithms and trend datasets.
