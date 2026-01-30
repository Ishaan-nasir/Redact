# Team - Redact (Squid game frontend + login)

DEV RELAY Gitbhub round complete ✅

We turned half remembered UI intructions into a working site and a somehow didn't break the main branch,

This repo is the final proof that team work + deadlines is equal to productivity.



------------------------------------------

A production-ready Next.js 14 application with App Router, featuring a Squid Game themed authentication system and dashboard.

## Project Structure

```
Dev-Relay/
├── app/
│   ├── layout.tsx          # Root layout with Google Fonts
│   ├── page.tsx            # Dashboard (from part2.txt)
│   ├── login/
│   │   └── page.tsx        # Login page (from part1.txt)
│   └── globals.css         # Global styles and animations
├── components/
│   ├── Navbar.tsx          # Reusable navbar component
│   └── GeometricShapes.tsx # Decorative background shapes
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## Features

- **Login Page** (`/login`): Squid Game themed authentication with form inputs
- **Dashboard** (`/`): Interactive dashboard with audio feedback, action cards, and live player count
- **Animations**: Floating geometric shapes, fade-in effects, hover transitions
- **Audio System**: Web Audio API integration with mute toggle
- **Responsive Design**: Mobile-first approach with Tailwind CSS

## Getting Started

1. Install dependencies:
   ```bash
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000/login](http://localhost:3000/login) in your browser

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Fonts**: Google Fonts (Montserrat, Orbitron)
- **Language**: TypeScript

## Routing

- `/login` - Authentication page
- `/` - Main dashboard (post-login)
