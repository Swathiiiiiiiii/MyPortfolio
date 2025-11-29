# Design Guidelines: A N Swathi Portfolio

## Design Approach
**Reference-Based**: Drawing inspiration from modern developer portfolios (Linear, Stripe, Vercel) combined with next-generation UI patterns featuring glassmorphism, smooth animations, and bold typography. This portfolio will set a new benchmark with cutting-edge design elements.

## Core Design Principles
1. **Dark-First Design**: Rich dark theme (#0a0a0f base) with deep purple/blue accents, complemented by a clean light theme
2. **Glassmorphism & Depth**: Frosted glass cards with backdrop blur, subtle borders, and layered shadows
3. **Fluid Animations**: Smooth scroll-triggered reveals, parallax effects, and micro-interactions throughout
4. **Bold Typography**: Large, confident headlines with elegant font pairings

## Typography System
**Primary Font**: Inter or DM Sans (headers, UI)
**Secondary Font**: JetBrains Mono (code snippets, technical details)

**Scale**:
- Hero Name: text-6xl to text-8xl (96-128px)
- Section Headings: text-4xl to text-5xl (48-64px)
- Subsections: text-2xl to text-3xl (24-36px)
- Body: text-base to text-lg (16-18px)
- Captions: text-sm (14px)

## Layout System
**Spacing**: Tailwind units of 4, 8, 12, 16, 24, 32 (p-4, m-8, gap-12, etc.)
**Container**: max-w-7xl centered with px-6 to px-12 responsive padding

## Component Library

### 1. Logo & Branding
**Custom Logo for "A N Swathi"**: Geometric, minimalist design combining initials "ANS" in an interlocking pattern. Modern sans-serif with gradient accent (purple to cyan). Animated on load with subtle glow effect.

### 2. Navigation
Sticky header with glassmorphic background, logo left, nav links center/right, theme toggle (moon/sun icon) far right. Smooth scroll anchors. Mobile: Hamburger menu with slide-in panel.

### 3. Hero Section
**Layout**: Full viewport height (min-h-screen), centered content
- Profile photo placeholder: Large circular frame (w-48 to w-64) with animated gradient border, subtle pulse glow
- Name: Extra large gradient text (purple to cyan)
- Title: "Computer Science Engineer | ML Enthusiast | IEEE Leader"
- Animated typing effect or fade-in text
- Dual CTA buttons: "View Projects" (primary gradient) + "Download Resume" (outlined glass)
- Floating particle background or animated gradient mesh

**Image**: Profile photo placeholder - circular with elegant glowing border

### 4. Experience Timeline
Vertical timeline with glassmorphic cards:
- Morgan Stanley Apprentice (featured with company logo space)
- SIT Education (CGPA 9.7 prominently displayed)
- JNV Education entries
Interactive hover states with card lift and glow

### 5. Projects Showcase
**Grid**: 2x2 masonry layout (responsive to single column mobile)
Each project card includes:
- Gradient overlay on hover
- Project title (bold)
- 2-3 line description
- Tech stack pills/tags (glassmorphic badges)
- GitHub link icon + Live demo link
- Hover: Card rises, border glow intensifies

Featured projects: Secured Evidence Chain, AI Ambulance, Cyber Attack Prediction, Plant Disease Detection

### 6. Skills Matrix
**Layout**: Grouped by category with visual hierarchy
- Category cards with icons
- Animated skill bars or tag clouds
- Languages, Frameworks, Databases, Tools, Concepts
- Hover reveals proficiency level with smooth fill animation

### 7. Achievements & Certifications
**Grid**: Bento box layout mixing sizes
- Achievement cards: Trophy icons, award titles (3rd HackkShetra, Best Ambassador IEEE)
- Certification cards: Badge icons, course names, platforms
- Glassmorphic cards with colored accent borders

### 8. Extracurricular
Compact section with icon-based cards:
- IEEE Joint Secretary role (prominent)
- Hackathon counter: "7 Hackathons" with animated number
- Badge-style pills for SIH 2023/24

### 9. Contact Section
**Layout**: Two-column split
- Left: Interactive contact form (glassmorphic inputs, gradient submit button)
- Right: Contact details with icons (email, LinkedIn, GitHub) + animated CTA text
- Form inputs: Floating labels, focus glow states

### 10. Footer
Minimal: Logo, social links, copyright, back-to-top button (smooth scroll)

## Theme System
**Dark Theme**:
- Background: #0a0a0f to #1a1a2e gradient
- Cards: rgba(255,255,255,0.05) with blur
- Text: #ffffff primary, #a0a0b0 secondary
- Accents: Purple (#8b5cf6) to Cyan (#06b6d4) gradients

**Light Theme**:
- Background: #fafafa to #ffffff
- Cards: rgba(255,255,255,0.9) with subtle shadow
- Text: #1a1a2e primary, #6b7280 secondary
- Accents: Same gradient but slightly muted

**Toggle**: Smooth theme transition (300ms), persistent localStorage

## Animations
- Scroll-triggered fade-in-up for all sections
- Parallax on hero background elements
- Card hover: translateY(-8px) + shadow increase
- Button hovers: Gradient shift + scale(1.05)
- Theme toggle: Rotate and color morph
- Typing effect on hero introduction
- Particle system background (canvas or CSS)

## Images Required
1. **Hero Profile Photo**: Circular placeholder (512x512px minimum), professional headshot with clean background
2. **Company Logo Space**: Morgan Stanley logo placeholder (optional enhancement)

## Accessibility
- ARIA labels on all interactive elements
- Focus states with visible outlines (gradient borders)
- Sufficient contrast ratios (WCAG AA minimum)
- Semantic HTML structure
- Keyboard navigation support
- Theme toggle accessible via keyboard

## Unique Next-Gen Elements
- Glassmorphic cards throughout
- Gradient text effects on headings
- Animated gradient mesh background
- Smooth scroll snap sections
- Interactive cursor trail (desktop)
- Micro-interactions on every clickable element
- CSS Grid + Flexbox hybrid layouts
- Responsive typography with clamp()

This portfolio will showcase exceptional modern design while maintaining professional credibility and technical excellence.