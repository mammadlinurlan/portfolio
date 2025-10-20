# Design Guidelines: Nurlan Mammadli - Frontend Developer Portfolio

## Design Approach
**Reference-Based Approach**: Drawing inspiration from Linear's clean minimalism, Vercel's modern developer aesthetic, and contemporary portfolio sites. Focus on showcasing technical expertise through elegant simplicity and purposeful interactions.

## Core Design Principles
- **Developer-First Aesthetic**: Clean, modern, technically sophisticated
- **Content Hierarchy**: Skills and experience take visual priority
- **Professional Polish**: Refined details that reflect frontend expertise
- **Performance-Minded**: Fast, efficient, optimized (mirrors user's work philosophy)

## Color Palette

**Dark Mode** (Primary):
- Background: 12 8% 8% (deep charcoal)
- Surface: 12 8% 12% (elevated panels)
- Primary: 210 100% 65% (professional blue)
- Text Primary: 0 0% 98%
- Text Secondary: 0 0% 70%
- Accent: 160 84% 39% (success green for highlights)
- Border: 0 0% 20%

**Light Mode**:
- Background: 0 0% 98%
- Surface: 0 0% 100%
- Primary: 210 100% 50%
- Text Primary: 0 0% 10%
- Text Secondary: 0 0% 45%

## Typography
**Fonts**: Inter (primary), JetBrains Mono (code snippets, tech stack)

**Hierarchy**:
- Hero Title: text-5xl md:text-6xl lg:text-7xl, font-bold
- Section Headers: text-3xl md:text-4xl, font-bold
- Subsections: text-xl md:text-2xl, font-semibold
- Body: text-base md:text-lg
- Captions/Meta: text-sm

## Layout System
**Spacing Primitives**: Use Tailwind units of 4, 6, 8, 12, 16, 20, 24
- Section padding: py-16 md:py-24 lg:py-32
- Component spacing: gap-8 md:gap-12
- Container: max-w-7xl mx-auto px-6 md:px-12

**Grid System**: 
- Skills: grid-cols-2 md:grid-cols-3 lg:grid-cols-4
- Experience timeline: Single column with side markers
- Education: grid-cols-1 md:grid-cols-2

## Component Library

### Hero Section (80vh min-height)
- Large professional headshot or workspace image (right side)
- Left-aligned content with name, title, and brief intro
- Primary CTA: "View Projects" + Secondary: "Download CV"
- Tech stack ticker/marquee showcasing key technologies
- Subtle gradient overlay on background

### Work Experience Timeline
- Vertical timeline with company logos
- Cards with role, duration, and key achievements
- Tech stack badges for each position
- Expandable details with smooth transitions

### Skills Showcase
- 4-column grid (responsive to 2 columns mobile)
- Technology cards with icons (use simple-icons or devicons)
- Group by category: Frontend, Tools, Languages
- Hover states revealing proficiency levels

### Education Section
- 2-column layout (stacked mobile)
- Institution names with degree types
- Timeline indicators
- Clean typography emphasis

### Languages Display
- Visual proficiency bars (C1, B2, etc.)
- Flag icons or language names
- Compact, scannable format

### Contact Section
- Centered layout with multiple contact methods
- Large, clickable email and LinkedIn buttons
- Location display (Baku, Azerbaijan)
- Social proof: "Available for freelance/full-time opportunities"

## Visual Enhancements

**Micro-interactions** (minimal):
- Smooth scroll reveal animations (fade-up on scroll)
- Hover effects on cards (subtle lift + glow)
- Tech stack badges with gentle pulse on hover
- Button states with smooth color transitions

**Borders & Shadows**:
- Cards: border border-white/10, subtle shadow
- Elevated elements: shadow-lg with colored glow (primary color at 10% opacity)
- Separator lines: border-t border-white/10 between sections

## Images

### Hero Image
**Type**: Professional developer workspace or portrait
**Placement**: Right side of hero (60% width on desktop, full-width background on mobile)
**Style**: Slightly desaturated, subtle gradient overlay from background color
**Alternative**: Abstract tech-themed illustration if no photo available

### Company Logos
Include logos for IKTEX LLC and AzerConnect Group (Bakcell) in experience timeline - use placeholder SVGs if actual logos unavailable

### Tech Stack Icons
Use devicons or simple-icons library via CDN for all technology logos (React, Next.js, TypeScript, etc.)

## Accessibility & Responsiveness
- Maintain consistent dark mode across all elements
- Skip navigation link for keyboard users
- ARIA labels on all interactive elements
- Mobile-first responsive breakpoints: sm (640px), md (768px), lg (1024px), xl (1280px)
- Touch-friendly button sizes (min 44px height)

## Page Structure
1. **Navigation**: Sticky header with smooth scroll links, theme toggle
2. **Hero**: Full-impact introduction with image and CTAs
3. **About**: Brief professional summary (150 words max)
4. **Experience**: Timeline with 2 positions detailed
5. **Skills**: Visual grid of technologies
6. **Education**: Academic background
7. **Languages**: Proficiency display
8. **Contact**: Multiple contact methods with clear CTAs
9. **Footer**: Copyright, social links, "Built with Next.js" badge

**Total Sections**: 9 comprehensive, purposeful sections creating a complete portfolio experience.