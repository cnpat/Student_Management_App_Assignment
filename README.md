# Student Manager

React + TypeScript student manager app built to satisfy the assignment requirements:
- CRUD student records
- Search, sorting, filtering, pagination
- Context API global state
- Form validation for required fields, email, phone, and postal code
- Detailed student view with edit and delete support

## Setup

1. Install dependencies

```bash
npm install
```

2. Run the development server

```bash
npm run dev
```

3. Open the local URL shown in the terminal.

## Project structure

- `src/context/StudentContext.tsx` — global student state and persistence
- `src/pages/StudentListPage.tsx` — list, search, filter, sort, pagination
- `src/pages/StudentFormPage.tsx` — add/edit student form
- `src/pages/StudentDetailPage.tsx` — detailed student profile view
- `src/components/FilterBar.tsx` — search and filter controls
- `src/components/StudentTable.tsx` — student table rows and action buttons
- `src/data/sampleStudents.ts` — initial sample student data
- `src/types.ts` — TypeScript strong typing for the model
