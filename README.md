# Folio: React Resume Builder

Live-preview CV builder. No backend: everything stays in the browser.

## Run

```bash
npm install
npm run dev
```

Open the link shown in the terminal (usually http://localhost:5173). Needs Node 20.19+ or 22.12+.

## Features
- Live A4 preview with 3 templates, colours, fonts and text size
- Education, skills, projects, experience, certificates: add, edit, delete, reorder
- Drag and drop section order (mouse, touch, keyboard)
- Photo upload, CV strength score with tips
- Multiple resumes: duplicate, delete, JSON backup and import
- Auto-save to localStorage, PDF through the browser print dialog
- Responsive layout

## PDF tip
In the print window choose "Save as PDF", paper A4, and keep margins on "Default".
Turn off "Headers and footers" if your browser shows them.

## Structure
- `src/features`: Redux store and slice
- `src/data`: section definitions, sample data, import validation
- `src/components/templates`: the three CV layouts
- `src/components/editor`: form panels
- `src/pages`: routes

## Deploy
Push to GitHub and import the repo in Vercel. `vercel.json` handles page refresh on inner routes.
