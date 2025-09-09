# Vanguard Architecture Website

A modern, elegant architecture website built with Next.js, TypeScript, and Tailwind CSS. This website showcases architectural projects with smooth animations and contemporary design principles.

## Features

- 🏗️ **Modern Architecture Showcase** - Display projects with beautiful layouts
- ✨ **Smooth Animations** - Powered by Framer Motion for fluid user experience
- 📱 **Responsive Design** - Optimized for all devices and screen sizes
- 🚀 **High Performance** - Built with Next.js 15 and App Router
- 🎨 **Beautiful UI** - Clean, contemporary design with Tailwind CSS
- 🔧 **TypeScript** - Type-safe development experience

## Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
src/
├── app/
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
└── components/
    ├── Navigation.tsx  # Main navigation
    ├── Hero.tsx        # Hero section
    ├── Stats.tsx       # Statistics section
    ├── About.tsx       # About section
    ├── ClientLogos.tsx # Client logos
    └── Projects.tsx    # Projects showcase
```

## Features Overview

### Hero Section
- Gradient background with architectural imagery
- Animated call-to-action
- Scroll indicator

### Statistics
- Key project metrics
- Animated counters
- Responsive grid layout

### About Section
- Team showcase
- Company description
- Interactive elements

### Projects Showcase
- Grid layout for projects
- Project details and metadata
- Hover effects and animations

## Customization

### Colors and Styling
Modify `tailwind.config.ts` to customize:
- Color palette
- Animation timings
- Responsive breakpoints

### Content
Update project data, company information, and content in the respective component files.

### Animations
Animations are implemented using Tailwind CSS classes and can be customized in the global CSS file.

## Development

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

## License

This project is private and proprietary.

## Support

For support and questions, please contact the development team.
