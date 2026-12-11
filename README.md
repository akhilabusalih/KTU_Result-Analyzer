# KTU Result Analyzer

KTU Result Analyzer is a full-stack application for uploading, parsing, analyzing, and reporting engineering examination results. It provides a public PDF analysis flow and an authenticated private analysis and academic-management dashboard.

The backend is built with FastAPI and MongoDB. The frontend is a React and TypeScript single-page application built with Vite. Processed result data can be viewed in the browser or exported as PDF, Excel, or HTML reports.

## Table of contents

- [Features](#features)
- [Technology stack](#technology-stack)
- [Repository layout](#repository-layout)
- [How the system works](#how-the-system-works)
- [Prerequisites](#prerequisites)
- [Local setup](#local-setup)
- [Environment variables](#environment-variables)
- [Running the application](#running-the-application)
- [API overview](#api-overview)
- [Data and storage](#data-and-storage)
- [Frontend routes](#frontend-routes)
- [Reports](#reports)
- [Security and generated files](#security-and-generated-files)
- [Development notes](#development-notes)
- [Troubleshooting](#troubleshooting)
- [License](#license)

## Features

### Public result analysis

- Upload a KTU-style examination result PDF.
- Select the target department.
- Parse register numbers, subject codes, and grades.
- Detect admission batch and academic scheme.
- Calculate SGPA using configured subject credits.
- View overview metrics, subject pass/fail analysis, charts, and student-level results.
- Export public analysis reports in PDF, Excel, or HTML format.

### Authenticated private analysis

- Sign up or log in with email and password.
- Sign in with Google OAuth.
- Register and verify passkeys through WebAuthn.
- Upload and analyze result PDFs behind JWT authentication.
- Filter result records by the batch and department information stored in MongoDB.
- Export private reports using the authenticated report endpoints.

### Academic management

- Maintain a student master list through CSV import or manual entry.
- Filter students by batch and branch.
- View student and batch dashboards.
- Export student records as CSV.
- Search, create, update, import, and delete subject-credit records.
- Report issues with optional file attachments.
- Use dark mode and an inactivity-session prompt.

### Reporting and analytics

- Generate summary metrics such as pass rate, average SGPA, highest SGPA, and lowest SGPA.
- Analyze pass and fail counts by subject.
- Generate grade-distribution tables.
- Add report metadata and QR codes to generated reports.
- Present PDF, spreadsheet, and HTML versions of the same report data.

## Technology stack

### Backend

| Area | Technology |
| --- | --- |
| API framework | FastAPI |
| ASGI server | Uvicorn |
| Database | MongoDB with PyMongo |
| PDF parsing | pdfplumber, PyPDF2, pdfminer.six |
| Data processing | pandas, NumPy, openpyxl |
| Reports | ReportLab, openpyxl |
| Authentication | PyJWT, Passlib, bcrypt |
| OAuth | Google OAuth 2.0 |
| Passkeys | webauthn |
| AI integration | Google Gemini SDK |
| Configuration | python-dotenv, Pydantic |

### Frontend

| Area | Technology |
| --- | --- |
| Framework | React 18 |
| Language | TypeScript |
| Build tool | Vite 6 |
| Routing | React Router |
| HTTP client | Axios |
| Charts | Recharts |
| UI primitives | Radix UI |
| Styling | Tailwind CSS 4 |
| Icons | Lucide React |
| Animation | Framer Motion / Motion |
| PDF preview | react-pdf |
| Spreadsheet preview | xlsx |

## Repository layout

```text
KTU_Result-Analyzer/
|-- Api.env                         # Local environment configuration
|-- backend/
|   |-- app/
|   |   |-- api/                    # FastAPI route modules
|   |   |-- core/
|   |   |   |-- utils/              # Parsing, grading, DB, filtering, reporting
|   |   |   |-- config.py           # Environment-backed configuration
|   |   |   |-- core.py             # Main result-processing pipeline
|   |   |   `-- security.py         # JWT and password helpers
|   |   |-- dependencies/           # Authentication and database dependencies
|   |   |-- schemas/                # Pydantic request models
|   |   |-- services/               # Auth, analysis, report, issue, and subject logic
|   |   `-- main.py                 # FastAPI application assembly
|   |-- outputs/
|   |   |-- qr/                     # Generated report QR images
|   |   `-- reports/                # Generated PDF, Excel, and HTML reports
|   |-- uploads/                    # Uploaded public and private result files
|   |-- issues_attachments/         # Files attached to issue reports
|   `-- requirements.txt
|-- frontend/
|   |-- src/
|   |   |-- api/client.ts           # Axios instance and API helpers
|   |   |-- components/             # Reusable UI and dashboard components
|   |   |-- context/                # Auth, theme, and notification contexts
|   |   |-- pages/                  # Routed application screens
|   |   |-- imports/                # Imported/generated UI implementations
|   |   |-- App.tsx
|   |   `-- routes.tsx
|   |-- public/
|   |-- package.json
|   `-- vite.config.ts
|-- log/
|-- outputs/
|-- reports/
|-- tmp/
`-- uploads/
```

Some top-level `log`, `outputs`, `reports`, `tmp`, and `uploads` directories are present for runtime or legacy generated data. The backend currently uses directories relative to its own project location for normal upload and report storage.

## How the system works

1. The browser uploads a result file to a public or authenticated private upload endpoint.
2. FastAPI stores the file under `backend/uploads/` and returns a generated upload ID and stored filename.
3. The finalize endpoint invokes the processing pipeline.
4. The PDF parser extracts register-number blocks and subject-grade pairs.
5. The system infers the admission batch and 2019 or 2024 scheme from the register number.
6. Public mode processes the extracted records directly. Private mode also validates/removes records against stored student-batch data.
7. Subject credits are retrieved from the `Subject_Grade` MongoDB collection.
8. SGPA and total credits are calculated for each student.
9. Structured records are stored in `Result_Public` or `Result_Private`.
10. Upload metadata is stored in `Uploads_Metadata`.
11. The browser receives students, headers, overview metrics, and subject analysis.
12. Report endpoints can regenerate PDF, Excel, or HTML output for an upload ID.

## Prerequisites

- Python 3.10 or newer
- Node.js 18 or newer
- npm
- MongoDB running locally or reachable through a connection URI
- Google OAuth credentials if Google login is required
- A Gemini API key if Gemini chatbot functionality is required
- A modern browser for passkey support

MongoDB is required even for public analysis because the application calculates SGPA using MongoDB subject-credit records and stores analysis records.

## Local setup

### 1. Clone the repository

```bash
git clone https://github.com/akhilabusalih/KTU_Result-Analyzer.git
cd KTU_Result-Analyzer
```

### 2. Start MongoDB

Use a local MongoDB installation or a hosted MongoDB deployment. The default connection used by a typical local setup is:

```text
mongodb://localhost:27017/
```

Create the database and subject-grade records according to the application configuration described below.

### 3. Configure the backend

Create or replace `Api.env` in the repository root:

```dotenv
MONGO_URI=mongodb://localhost:27017/
DATABASE_NAME=result_analyzer
CREDIT_COLLECTION=Subject_Grade
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_CLIENT_ID=your_google_oauth_client_id
GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
SECRET_KEY=replace-with-a-long-random-secret
```

Do not commit real secrets.

Create a Python virtual environment and install dependencies:

```bash
cd backend
python3 -m venv .venv
source .venv/bin/activate
pip install --upgrade pip
pip install -r requirements.txt
```

On Windows PowerShell, activate the environment with:

```powershell
.venv\Scripts\Activate.ps1
```

### 4. Install the frontend

Open a second terminal:

```bash
cd frontend
npm install
```

## Environment variables

| Variable | Required | Purpose |
| --- | --- | --- |
| `MONGO_URI` | Yes | MongoDB connection string |
| `DATABASE_NAME` | Yes | MongoDB database name |
| `CREDIT_COLLECTION` | Yes, for configured credit access | Subject-credit collection name |
| `GEMINI_API_KEY` | For Gemini chatbot features | Google Gemini API key |
| `GOOGLE_CLIENT_ID` | For Google login | Google OAuth application client ID |
| `GOOGLE_CLIENT_SECRET` | For Google login | Google OAuth application secret |
| `SECRET_KEY` | Yes for meaningful JWT security | Secret used to sign and verify JWTs |

The backend loads `Api.env` from the repository root. `CREDIT_COLLECTION` is defined in the environment, while SGPA and subject lookup code currently reference `Subject_Grade` directly as well.

For Google OAuth, configure the authorized redirect URI as:

```text
http://localhost:8000/auth/google/callback
```

and allow the frontend origin:

```text
http://localhost:3000
```

The current OAuth redirect URI and frontend callback URL are hardcoded for local development.

## Running the application

### Start MongoDB

Start your local or hosted MongoDB service before starting the backend.

### Start the backend

From the repository root:

```bash
cd backend
source .venv/bin/activate
uvicorn app.main:app --reload --port 8000
```

The API base URL is:

```text
http://localhost:8000
```

Interactive API documentation is available at:

```text
http://localhost:8000/docs
```

Alternative ReDoc documentation:

```text
http://localhost:8000/redoc
```

### Start the frontend

From a second terminal:

```bash
cd frontend
npm run dev
```

Vite serves the application at:

```text
http://localhost:3000
```

The frontend Axios client is also configured to use `http://localhost:8000`.

### Build the frontend

```bash
cd frontend
npm run build
```

The production build is written to `frontend/build/`.

## API overview

Authentication and protected routes use a bearer token in the `Authorization` header.

### Authentication

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/auth/google/login` | Start Google OAuth login |
| `GET` | `/auth/google/callback` | Google OAuth callback |
| `POST` | `/auth/signup` | Create an email/password account |
| `POST` | `/auth/login` | Log in with email/password |
| `GET` | `/auth/passkey/register/options` | Get passkey registration options |
| `POST` | `/auth/passkey/register/verify` | Verify passkey registration |
| `GET` | `/auth/passkey/login/options` | Get passkey login options |
| `POST` | `/auth/passkey/login/verify` | Verify passkey login |

### Public analysis

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/analysis/public/upload-file` | Store an uploaded PDF |
| `POST` | `/analysis/public/finalize` | Parse and finalize analysis |
| `GET` | `/analysis/result/{analysis_id}` | Retrieve stored public results |
| `GET` | `/analysis/report/excel/{analysis_id}` | Download an Excel report |
| `GET` | `/analysis/report/pdf/{analysis_id}` | Download a PDF report |
| `GET` | `/analysis/report/html/{analysis_id}` | Download an HTML report |

### Private analysis

Private upload and finalize routes require JWT authentication.

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/analysis/private/upload-file` | Store an uploaded PDF |
| `POST` | `/analysis/private/finalize` | Parse and finalize private analysis |
| `GET` | `/analysis/private/report/excel/{analysis_id}` | Download an Excel report |
| `GET` | `/analysis/private/report/pdf/{analysis_id}` | Download a PDF report |
| `GET` | `/analysis/private/report/html/{analysis_id}` | Download an HTML report |

### Users

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/users/me` | Get the authenticated user |
| `PUT` | `/users/me` | Update the authenticated user |

### Students

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/students/upload-csv` | Import students from CSV |
| `GET` | `/students/dashboard` | Get dashboard counts |
| `GET` | `/students` | List or filter students |
| `GET` | `/students/batches` | Get batch overview |
| `GET` | `/students/meta/batches` | Get batch and department metadata |
| `POST` | `/students` | Create or upsert a student |
| `GET` | `/students/export` | Export students as CSV |
| `GET` | `/students/{reg_no}` | Get one student |
| `DELETE` | `/students/{reg_no}` | Delete one student |

### Subjects

| Method | Route | Description |
| --- | --- | --- |
| `GET` | `/subjects/stats` | Get subject statistics |
| `GET` | `/subjects/` | Search and filter subjects |
| `POST` | `/subjects/` | Create a subject |
| `PUT` | `/subjects/{code}` | Update a subject |
| `DELETE` | `/subjects/{code}` | Delete a subject |
| `POST` | `/subjects/import` | Import subjects from a file |

### Issues

| Method | Route | Description |
| --- | --- | --- |
| `POST` | `/issues/` | Submit an issue, optionally with an attachment |

## Data and storage

The main MongoDB collections used by the application include:

| Collection | Purpose |
| --- | --- |
| `users` | Email/password, Google, profile, and passkey-related user data |
| `Subject_Grade` | Subject codes, names, credits, departments, schemes, and semesters |
| `Student_data` | Private-mode student master records used for batch filtering |
| `Result_Public` | Processed public-analysis records |
| `Result_Private` | Processed private-analysis records |
| `Uploads_Metadata` | Upload, department, semester, batch, and file metadata |
| `Report_Metadata` | Generated report metadata |
| `issues` | User-submitted issues |
| `passkey_challenges` | Temporary passkey challenge state |
| `passkey_credentials` | Registered passkey credentials |

The parser expects KTU-style PDF text containing department headings ending in `[Full Time]`, a `Register No Course Code (Grade)` section, and register-number formats recognized by the regular expression in `backend/app/core/utils/parser.py`.

Register numbers are used to infer both a four-year batch and a scheme:

- lateral entries beginning with `L` are normalized before parsing;
- admission year is inferred from the register-number year segment;
- years from 2024 onward use the 2024 scheme;
- earlier years use the 2019 scheme.

## Frontend routes

| Route | Access | Purpose |
| --- | --- | --- |
| `/` | Public | Landing page |
| `/analyze` | Public | Public PDF result analysis |
| `/auth` | Public | Login and signup |
| `/dashboard` | Protected | Main dashboard |
| `/dashboard/results` | Protected | Stored and analyzed results |
| `/dashboard/analytics` | Protected | Analytics view |
| `/dashboard/students` | Protected | Student management |
| `/dashboard/subjects` | Protected | Subject-credit configuration |
| `/dashboard/report-issue` | Protected | Issue reporting |
| `/dashboard/help-support` | Protected | Help and support |
| `/dashboard/profile` | Protected | User profile |
| `/dashboard/settings` | Protected | Application settings |

The frontend stores the JWT and a cached user object in `localStorage`.

## GitHub Pages

The project overview is published at <https://akhilabusalih.github.io/KTU_Result-Analyzer/>.
GitHub Actions builds the frontend and deploys it to GitHub Pages whenever changes
are pushed to `main`. The Pages build uses the project overview as its homepage;
the normal local development homepage remains unchanged. This static site presents
the project only—features that call the FastAPI backend are not available there.

## Reports

The report service generates one report at a time and stores it under `backend/outputs/reports/`. A QR image is generated under `backend/outputs/qr/`, and report metadata is saved in MongoDB.

### PDF

- Uses ReportLab.
- Uses landscape A4 pages.
- Includes report metadata, student grades, subject analysis, top performers, and course details.

### Excel

- Uses openpyxl.
- Includes structured student columns and subject-grade information.
- Applies report formatting and styling.

### HTML

- Generates a standalone HTML report.
- Intended for browser viewing and export.

## Security and generated files

- Never commit `Api.env`, API keys, OAuth secrets, JWT secrets, MongoDB credentials, uploaded student documents, or generated student reports.
- Rotate every credential exposed in an existing or shared environment file, including OAuth, Gemini, database, and JWT credentials.
- Replace the placeholder JWT secret with a long random value before deployment.
- The root `.gitignore` excludes `Api.env`, virtual environments, `node_modules`, uploads, generated reports, caches, logs, and temporary files while keeping source files and dependency lockfiles trackable.
- Configure Google OAuth and passkey origins correctly when deploying outside localhost.
- Restrict CORS and allowed frontend origins in production.
- Replace local absolute URLs in the frontend and OAuth callback configuration with environment-backed URLs.
- Review authentication requirements before exposing private endpoints.
- Avoid storing unnecessary personal data and configure retention policies for uploads and reports.

The backend has separate public and private collection paths. Private report routes and analysis routes should remain protected by JWT authorization, and private student filtering depends on correct `Student_data` batch records.

## Development notes

- The FastAPI entry point is `backend/app/main.py`.
- Run backend modules from the `backend/` working directory so imports such as `from app...` resolve correctly.
- The frontend API URL is currently hardcoded in `frontend/src/api/client.ts`.
- The backend CORS configuration currently allows only `http://localhost:3000`.
- Google OAuth callback and frontend URLs are currently hardcoded to localhost.
- The project includes legacy or experimental modules such as Streamlit, advanced analytics, CGPA utilities, and chatbot code.
- The public and private upload flows use two-step upload/finalize handling.
- FastAPI-generated OpenAPI documentation is the most current route reference for request and response shapes.

## Troubleshooting

### MongoDB connection failure

- Confirm MongoDB is running.
- Check `MONGO_URI`.
- Confirm `DATABASE_NAME` exists or can be created by the MongoDB account.
- Check firewall and network access for hosted MongoDB.

### Missing credits or incorrect SGPA

- Confirm subject documents exist in `Subject_Grade`.
- Confirm subject codes match the PDF.
- Confirm the subject record's `scheme_year` and `semester` fields.
- Confirm grades in the database match the supported grade mapping.

### PDF parser finds no students

- Confirm the PDF contains selectable text rather than only scanned images.
- Confirm the department name is selectable and matches a department heading in `[Full Time]` format.
- Confirm register numbers match the supported KTU register-number pattern.
- OCR may be required for scanned PDFs.

### Frontend cannot reach the backend

- Confirm FastAPI is running on port `8000`.
- Confirm Vite is running on port `3000`.
- Check browser CORS errors.
- Confirm `/auth` and `/dashboard` routes use the expected backend origin.

### Google login does not return to the frontend

- Confirm the Google OAuth redirect URI is `http://localhost:8000/auth/google/callback`.
- Confirm `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET` are set.
- Confirm the Google OAuth application permits the localhost frontend and backend URLs.

### Passkey login fails

- Use a browser and origin that support WebAuthn.
- Keep passkey requests on the configured local HTTP or HTTPS origin.
- Confirm the user already has a registered passkey credential.

### Report output is missing

- Confirm the analysis ID exists in `Result_Public` or `Result_Private`.
- Confirm `backend/outputs/reports/` is writable.
- Confirm ReportLab and openpyxl dependencies are installed.

## License

No license file is currently included in this repository. All rights and reuse terms should be confirmed with the repository owner before using the project outside private or internal development.
