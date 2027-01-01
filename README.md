# Tech.Care — Patient Dashboard

A responsive clinical patient dashboard built with **React 19**, **Vite 8**, **Tailwind CSS v4**, and **Chart.js**. Clinicians can browse and search patients, inspect blood pressure trends over selectable timeframes, review vital signs and filtered diagnostic records, view full patient details in a modal, and download lab result summaries.

## Features

- **Patient Directory & Live Search:** Switch between patients with instant updates across the entire dashboard. Toggle the search input to filter by name, gender, or active condition, complete with match counts and an empty state.
- **Blood Pressure Trends & Vital Signs:** Interactive Chart.js line chart with **Last 3 months**, **Last 6 months**, and **All** timeframe options, rich hover tooltips with clinical level labels, synchronized Systolic/Diastolic averages, and summary cards for **Respiratory Rate**, **Temperature**, and **Heart Rate**.
- **Diagnostic List Filtering:** Accessible semantic table with **All**, **Under Observation**, **Stable**, and **Cured** filter pills and live counts per status.
- **Full Patient Profile Modal:** Profile sidebar with formatted dates, photo or colored initials fallback, and a **Show All Information** modal (backdrop and `Escape` key dismissible).
- **Downloadable Lab Reports:** Click any lab result to generate and download a formatted `.txt` summary report with inline **Saved** confirmation feedback.
- **Responsive Navigation:** Pill-style desktop header and a collapsible mobile navigation menu below the `md` breakpoint.

## Tech Stack

- **React 19** (`useState`, `useEffect`, `useRef`)
- **Vite 8** (dev server & production bundler)
- **Tailwind CSS v4** (`@tailwindcss/vite`)
- **Chart.js & `react-chartjs-2`** (interactive line chart & custom tooltips)
- **ESLint 10** (flat config with React Hooks & Refresh rules)

## Project Structure

```text
patient-dashboard/
├── index.html
├── public/
│   ├── favicon.svg
│   └── icons.svg
└── src/
    ├── assets/                  # Icons, logo, and patient/doctor imagery
    ├── Component/
    │   ├── BloodPressureChart.jsx
    │   ├── DiagnosisHistory.jsx
    │   ├── DiagnosticList.jsx
    │   ├── LabResults.jsx
    │   ├── Navbar.jsx
    │   ├── PatientList.jsx
    │   └── ProfileSidebar.jsx
    ├── data/
    │   └── patients.js          # Mock patient records with 6-month history
    ├── Pages/
    │   └── Home.jsx
    ├── App.css
    ├── App.jsx
    ├── index.css                # Tailwind v4 entry & scrollbar utilities
    └── main.jsx
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start the development server:**
   ```bash
   npm run dev
   ```

3. **Run linting:**
   ```bash
   npm run lint
   ```

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview the production build locally:**
   ```bash
   npm run preview
   ```

## License

This project uses placeholder clinical records for portfolio and demonstration purposes.
