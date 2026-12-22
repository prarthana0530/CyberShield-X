# CyberShield-X

CyberShield-X is a web-based cybersecurity awareness and URL-analysis student project built with React, Vite, PHP, and MySQL.

## Features

- Account registration and login
- URL security analysis
- Security reports and scan history
- Threat information library
- Security alerts
- Email phishing awareness analyzer
- Rule-based security assistant
- Threat intelligence, network-monitor, and audit-log demonstration modules
- Responsive dark professional interface

## Technology stack

- Frontend: React, Vite, React Router
- Backend: PHP
- Database: MySQL
- Local development: XAMPP

## Project structure

```text
CyberShield-X/
|-- backend/
|   |-- api/
|   `-- config/
`-- frontend/
    |-- src/
    |   |-- pages/
    |   `-- components and shared UI
    `-- package.json
```

## Prerequisites

- XAMPP with Apache and MySQL
- Node.js and npm
- A MySQL database named `cybershield_db`
- A compatible `users` and `url_scans` database schema

## Local setup

1. Place the project in the XAMPP web directory, commonly `C:\xampp\htdocs\CyberShield-X`.
2. Start Apache and MySQL from XAMPP.
3. Create/import the project database and update credentials in `backend/config/database.php` if needed.
4. Install frontend dependencies:

   ```bash
   cd frontend
   npm install
   ```

5. Start the frontend:

   ```bash
   npm run dev
   ```

6. Open the Vite URL shown in the terminal, commonly `http://localhost:5173` or `http://localhost:5174`.
7. Ensure the PHP APIs are available through Apache at `http://localhost/CyberShield-X/backend/api/`.

## Build and validation

From `frontend/`:

```bash
npm run build
npm run lint
```

## Demo and safety notes

- Threat feeds, network-device displays, and some dashboards may use demonstration data.
- The network-monitor page must only be used with networks and devices the user is authorized to access.
- The security assistant is rule-based and does not connect to a third-party AI service.
- URL and email analysis are defensive awareness features, not guaranteed malware, phishing, or risk classifications.
- Do not enter passwords, account codes, secrets, or sensitive personal data into demonstration analysis fields.
- Live threat information requires integration with verified public or licensed feeds.

## Security

- Use strong unique credentials for local and deployed environments.
- Do not commit real database passwords, API keys, session secrets, or personal data.
- Review CORS settings and restrict allowed origins before deployment.
- Use HTTPS and secure session-cookie settings outside local development.

## Repository

https://github.com/prarthana0530/CyberShield-X
