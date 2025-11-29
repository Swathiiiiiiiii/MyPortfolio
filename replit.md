# A N Swathi - Portfolio Website

## Overview
A stunning, next-generation portfolio website for A N Swathi, a Computer Science Engineering student at SIT with 9.7 CGPA. The portfolio showcases her work experience at Morgan Stanley, academic achievements, projects in AI/ML/Blockchain, and leadership roles.

## Current State
- Fully functional portfolio with dark/light theme toggle
- Custom animated logo with gradient design
- Particle animation background
- Smooth scroll navigation
- All sections implemented: Hero, Experience, Projects, Skills, Achievements, Contact

## Project Architecture
```
client/
├── src/
│   ├── components/
│   │   ├── ui/           # Shadcn UI components
│   │   ├── examples/     # Component examples
│   │   ├── ThemeProvider.tsx
│   │   ├── Logo.tsx      # Custom ANS logo
│   │   ├── ThemeToggle.tsx
│   │   ├── Navigation.tsx
│   │   ├── AnimatedBackground.tsx
│   │   ├── HeroSection.tsx
│   │   ├── SectionHeader.tsx
│   │   ├── ExperienceSection.tsx
│   │   ├── ProjectsSection.tsx
│   │   ├── SkillsSection.tsx
│   │   ├── AchievementsSection.tsx
│   │   ├── ContactSection.tsx
│   │   └── Footer.tsx
│   ├── pages/
│   │   └── Portfolio.tsx # Main portfolio page
│   ├── App.tsx
│   └── index.css        # Theme colors and utilities
server/
├── routes.ts
└── storage.ts
shared/
└── schema.ts
```

## Design System
- **Theme**: Dark-first with purple (#8b5cf6) and cyan (#06b6d4) gradient accents
- **Fonts**: Inter (UI), JetBrains Mono (code)
- **Components**: Shadcn UI with custom glassmorphic styling
- **Animations**: Framer Motion for smooth transitions

## Key Features
1. **Custom Logo**: Geometric hexagonal design with "A" symbol inside
2. **Theme Toggle**: Smooth animated toggle between dark/light themes
3. **Hero Section**: Typing animation for roles, animated gradient profile placeholder
4. **Experience Timeline**: Work at Morgan Stanley + Education history with timeline
5. **Projects Grid**: 4 featured projects with tech stack badges
6. **Skills Matrix**: Categorized skills with progress bars
7. **Achievements**: Awards, certifications, and extracurricular activities
8. **Contact Form**: Functional form with validation and toast notifications

## Recent Changes
- Nov 29, 2025: Initial portfolio creation with all sections

## User Preferences
- Dark theme preferred
- Modern, trending design style
- Profile photo placeholder for later replacement
