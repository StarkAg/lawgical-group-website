# Lawgical Group - Next.js Application

A professional, high-performance, and bilingual web application for Lawgical Group, providing expert corporate and commercial legal services in Dubai, UAE, and the wider GCC region.

## Project Overview

This project is a modern Next.js application designed to showcase Lawgical Group's practice areas, attorney profiles, legal insights, LLA alliances, CSR initiatives, and client success stories. Built using React, Next.js Pages router, Tailwind CSS, and Framer Motion, it features:
- **Bilingual & Bidir support**: Full English (LTR), Arabic (RTL), and Chinese (LTR) support with dynamic translation routing.
- **Dynamic Design Systems**: Two templates (editorial / geometric) with accessibility controls like custom cursor.
- **Premium Performance**: Optimized client asset delivery, responsive CSS layouts, and page routing transitions.

---

## Folder Structure

```
.
├── src/
│   ├── components/
│   │   ├── ui/           # Reusable interactive components (Loading, Cursor, Panels)
│   │   └── sections/     # Main page sections and global layout components (Nav, Footer)
│   ├── pages/            # Next.js page routing configuration (App, Document, Custom pages)
│   ├── lib/              # Static mock databases and data files
│   └── styles/           # Styling files (Tailwind directives + design system CSS rules)
├── public/               # Optimized assets (images, logos, testimonials, and CSR videos)
├── requirements/         # Project requirements and documentation
├── Research/             # Design references and notes
└── brand/                # Brand color definitions
```

---

## Local Setup

### Prerequisites
- Node.js (v18.x or later recommended)
- npm or yarn package manager

### 1. Install Dependencies
Run the following command at the root of the repository to install dependencies:
```bash
npm install
```

### 2. Run the Development Server
Start the local Next.js development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

---

## Build & Production Deployment

### Build Command
To compile a production-ready optimized static bundle, run:
```bash
npm run build
```
The output will be generated in the `.next/` directory.

### Production Start
To start the production server locally after building:
```bash
npm run start
```

### Deployment Instructions
This application can be deployed directly to platform hosts like **Vercel** or **Netlify**:
1. Connect this repository to your Vercel account.
2. Vercel will automatically detect the Next.js setup.
3. Keep default settings:
   - Build Command: `next build`
   - Output Directory: `.next`
   - Install Command: `npm install`
4. Click **Deploy**.

---

## Development Workflow

- **Styling**: Local Tailwind CSS configuration is managed in `tailwind.config.js` and loaded dynamically via `src/styles/globals.css`. Custom CSS overrides can be added at the bottom of `src/styles/globals.css`.
- **Data Customization**: To update attorney bios, practice areas, taglines, or client testimonials, modify the corresponding exports in `src/lib/data.js`.
- **Asset Updates**: Place new images or videos inside the relevant subfolders under the `public/` folder and update their pathways inside `src/lib/data.js`.
