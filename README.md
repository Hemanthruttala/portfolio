# Ruttala Hemanth Sri Satya Sai — Developer Portfolio

A modern, interactive 3D developer portfolio built with **React**, **TypeScript**, **Vite**, **Tailwind CSS**, **Framer Motion**, **Three.js / React Three Fiber**, **React Hook Form**, and **Zod**.

## Prerequisites

- **Node.js** 20+ (recommended LTS)
- **npm** 10+

## Installation

```bash
npm install
```

## Development, Build & Preview

```bash
# Start local development server
npm run dev

# Type-check and build for production
npm run build

# Preview the production build locally
npm run preview
```

## Customization Guide

### 1. Personal Information & Shared Settings
Edit `src/config/site.ts` to update:
- Full name, headline, degree, specialization, university, and graduation year
- Email addresses, phone number, LinkedIn URL, and GitHub URL
- `resumePath` (default `/resume.pdf`), `profileImagePath` (default `/images/profile-photo.jpg`), and `logoPath` (default `/images/logo.png`)
- Hero animated roles and introduction text

### 2. Adding Your Custom Logo
1. Place your logo image at `public/images/logo.png` (supports `.png`, `.svg`, `.webp`, `.jpg`).
2. If you use a different filename or extension, update `logoPath` in `src/config/site.ts`.
3. Until an image is placed there, the Navbar, Footer, and Loading Screen display a geometric hexagon placeholder icon.

### 3. Adding Your Profile Photo
1. Place your photo at `public/images/profile-photo.jpg`.
2. Supported formats: `.jpg`, `.jpeg`, `.png`, `.webp`.
3. If you use a different file extension or filename, update `profileImagePath` in `src/config/site.ts`.
4. Until an image is placed there, the circular frame displays `"Your professional photo will appear here."`.

### 4. Adding Your Resume PDF
1. Place your PDF at `public/resume.pdf`.
2. Both Resume buttons (Navbar and Hero) automatically detect the PDF via `useResumeAvailability()` and trigger a download once the file is present.
3. Until `public/resume.pdf` exists, clicking either Resume button displays `"Resume will be available shortly."`.

### 5. Customizing Hobbies ("Beyond the Code")
Edit `src/data/hobbies.ts` to update or reorder your interest cards.

### 6. Adding Projects
1. Place project screenshots in `public/images/projects/` (e.g., `public/images/projects/dapp-preview.png`).
2. Edit `src/data/projects.ts` and update or add `Project` objects with:
   - `title`, `description`, `technologies`, `githubUrl`, `liveUrl`, `image`, `status` (`'completed' | 'in-progress' | 'upcoming'`), and `featured`.

### 7. Adding Certifications
1. Place certificate images or PDFs in `public/images/certificates/`.
2. Edit `src/data/certifications.ts` and update or add `Certification` objects with:
   - `name`, `provider`, `date`, `credentialUrl`, `image`, and `description`.

### 8. Connecting a Contact Form Backend Later
The contact form in `src/components/ContactForm.tsx` validates inputs with **React Hook Form + Zod** and provides an honest frontend-only confirmation with an optional `mailto:` draft button. To connect a real backend later (such as Formspree, EmailJS, Web3Forms, or a custom API), replace the `onSubmit` handler in `src/components/ContactForm.tsx` with an async `fetch` request and add loading/error state handling.

## Deployment

This project builds into static assets in `dist/` via `npm run build` and can be deployed to any static hosting provider:
- **Vercel**: Connect your Git repository or run `vercel` (Build Command: `npm run build`, Output Directory: `dist`).
- **Netlify**: Connect your repository (Build Command: `npm run build`, Publish Directory: `dist`).
- **GitHub Pages / Cloudflare Pages**: Deploy the generated `dist/` folder.
