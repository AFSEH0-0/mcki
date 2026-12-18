# 3D Cybersecurity Portfolio

A modern, interactive cybersecurity portfolio built with React, TypeScript, Vite, and Tailwind CSS. Features a dark cyber-themed interface, animated components, 3D visual effects, and responsive layouts.

## Features

- Modern cybersecurity-inspired UI.
- Interactive hero section.
- Animated horizontal technical skills slider.
- 3D visual effects and CSS animations.
- Responsive navigation.
- About section.
- Skills showcase.
- Experience section.
- Projects showcase.
- Certifications section.
- Contact section.
- Responsive design for desktop, tablet, and mobile.
- Smooth transitions and interactive elements.

## Technologies Used

- React 19
- TypeScript
- Vite 7
- Tailwind CSS 4
- CSS3 Animations
- Lucide Icons

## Project Structure

```text
portfolio/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   │   ├── ui/
│   │   ├── About.tsx
│   │   ├── Contact.tsx
│   │   ├── Experience.tsx
│   │   ├── Hero.tsx
│   │   ├── Projects.tsx
│   │   ├── Skills.tsx
│   │   └── ...
│   ├── data.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

## Installation

### Prerequisites

- Node.js
- npm
- Git

### Clone Repository

```bash
git clone https://github.com/USERNAME/REPOSITORY-NAME.git
```

### Navigate to Project

```bash
cd REPOSITORY-NAME
```

### Install Dependencies

```bash
npm install
```

### Start Development Server

```bash
npm run dev
```

Open the local URL provided by Vite:

```text
http://localhost:5173
```

## Production Build

Build the application:

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

The optimized production files are generated in the `dist/` directory.

## Deployment

The project can be deployed using Vercel.

1. Push the project to GitHub.
2. Import the repository into Vercel.
3. Select Vite as the framework preset.
4. Set the build command to `npm run build`.
5. Set the output directory to `dist`.
6. Click Deploy.

## Git Ignore

The following directories and files should not be committed:

```gitignore
node_modules/
dist/
.env
.env.local
```

## License

This project is available for personal and educational reference. Contact the author before redistributing or reusing the design.

---

**Built with React, TypeScript, and Vite.**
