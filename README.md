# Sanjay Dinesh - Personal Portfolio Website

A modern, premium, recruiter-friendly personal portfolio website built with **React**, **TypeScript**, and **Tailwind CSS**. 

This portfolio showcases my background as an MCA graduate and aspiring software developer, detailing my technical skills, academic qualifications, and end-to-end software development and AI/ML project experiences.

---

## 🚀 Key Features

* **Abstract Modern Design**: Designed with high-quality typography (Space Grotesk + Plus Jakarta Sans) and clean layouts (no old YAML/code-editor templates).
* **Fully Responsive & Clean**: Works across all device widths (from 360px mobile screens to 1440px+ desktop resolutions) without horizontal scrollbar overflows.
* **Dual Theme Support**: Class-based Light and Dark mode toggle utilizing a shared HSL CSS variable design system.
* **Vetted Project Grid**: Highlights exactly two end-to-end Python/Flask projects with custom pipeline graphs.
* **Academic Section**: Interactive education timeline mapping BCA and MCA coursework alongside a dedicated card for my co-authored research paper on remote patient health monitoring.
* **Recruiter CTAs**: Dynamic buttons to download my verified resume PDF (`SANJAY'S _CV.pdf`) and an client-side pre-filled email contact form.
* **Static Hover Behavior**: Refined layout with visually static states to maintain clean professional aesthetics.

---

## 🛠️ Technical Stack

* **Core**: React 18, TypeScript, Vite
* **Styling**: Tailwind CSS, PostCSS, Autoprefixer
* **Icons**: Lucide React
* **Dependencies**: Standard npm package management (strict SSL disabled for sandbox compatibility)

---

## 📁 Project Structure

```text
sanjay-portfolio/
├── public/
│   └── SANJAY'S _CV.pdf        # Downloadable resume asset
├── src/
│   ├── components/             # Page components
│   │   ├── About.tsx           # Bio section & info grid
│   │   ├── Certifications.tsx  # Sololearn, NPTEL, and IBM courses
│   │   ├── Contact.tsx         # Contact form using client-side mailto
│   │   ├── Education.tsx       # Timeline & Publications card
│   │   ├── Footer.tsx          # Copyright, location, and social links
│   │   ├── Hero.tsx            # Badges, titles, social icons, floating visual
│   │   ├── Navbar.tsx          # Sticky navigation & theme toggle
│   │   ├── ProjectCard.tsx     # Custom project layout with CSS pipeline chart
│   │   ├── Projects.tsx        # Grid for the two featured project models
│   │   ├── ResumeCTA.tsx       # Resume download CTA container
│   │   └── Skills.tsx          # Category cards with technology badges
│   ├── App.tsx                 # App layout & scroll intersections
│   ├── index.css               # CSS variable configurations & animations
│   ├── main.tsx                # Entry script
│   └── vite-env.d.ts           # Vite TS type configurations
├── index.html                  # SEO head tag configs & Google Fonts
├── package.json                # Project configurations and scripts
├── tailwind.config.js          # Tailwind extensions & custom font styles
└── vite.config.ts              # Vite configurations
```

---

## 💻 Local Development

Follow these steps to run the portfolio website on your local machine:

### 1. Prerequisites
Ensure you have [Node.js](https://nodejs.org/) installed (v18+ recommended).

### 2. Install Dependencies
Navigate to the project root and run:
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to the local address displayed in the terminal (usually `http://localhost:5173`).

### 4. Build for Production
To generate the static bundle optimized for production deploy:
```bash
npm run build
```
This will compile the TypeScript and output the distribution files to the `dist/` directory.

---

## 🌐 Deploying to GitHub / Hosting

This website is ready to be hosted on popular platforms:

### Deploying to Vercel (Recommended)
1. Go to [Vercel](https://vercel.com/) and log in with your GitHub account.
2. Click **Add New** -> **Project**.
3. Import the `sanjay-dinesh-portfolio` repository.
4. Keep the default settings (Vercel automatically detects Vite).
5. Click **Deploy**.

### Deploying to Netlify
1. Log into [Netlify](https://www.netlify.com/).
2. Click **Add new site** -> **Import an existing project**.
3. Link your GitHub account and select the repository.
4. Set Build command to `npm run build` and Publish directory to `dist`.
5. Click **Deploy Site**.
