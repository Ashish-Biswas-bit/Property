# Real Estate Marketplace Portal

A modern, high-converting real estate marketplace portal built with Next.js 14, Tailwind CSS, and TypeScript. Modeled after Zameen.com, this portal features a clean, responsive design with all essential components for a property listing website.

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Styling**: Tailwind CSS
- **Language**: TypeScript
- **Icons**: Lucide React
- **Database**: Supabase (to be integrated)
- **Image Storage**: Cloudinary (to be integrated)

## Features

### 🎨 Design & UI
- **Deep Emerald Green** primary color scheme
- Clean, modern typography with Inter font
- Fully responsive design (mobile-first approach)
- Glass morphism effects on search console
- Smooth transitions and hover effects

### 📱 Components

1. **Sticky Header**
   - Top utility bar with logo, language toggle, user profile, and "Add Property" button
   - Main navigation with BUY, RENT, PROJECTS (with NEW badge), HOMES, PLOTS, COMMERCIAL, AGENTS
   - Responsive hamburger menu for mobile

2. **Hero Search Section**
   - Full-width hero with cityscape background image
   - Interactive BUY/RENT/PROJECTS toggle tabs
   - Frosted glass search console with city dropdown and location input
   - Sub-filters for More Options, Change Currency, Change Area Unit, Reset Search

3. **Category Quick-Links**
   - Interactive tabs for Homes, Plots, Commercial
   - Grid of popular property filters
   - Hover effects and smooth transitions

4. **Featured Projects Carousel**
   - Horizontally scrollable project cards
   - HOT/NEW badges on project thumbnails
   - Price range, project title, location, property types, and area information
   - Navigation arrows and dot indicators

5. **Popular Locations SEO Grid**
   - Three-column layout for Lahore, Karachi, Islamabad
   - Categorized by Plots, Flats, Houses
   - Count badges for each location
   - SEO-friendly link structure

6. **Multi-Column Footer**
   - Finance partners section with branded logos
   - Company links (About, Contact, Careers, Terms, Privacy)
   - Connect links (Blog, News, Forum, Sitemap, Help Center)
   - Head office contact information
   - App download buttons (App Store, Google Play)
   - QR code placeholder
   - Copyright notice

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser

### Build for Production

```bash
npm run build
npm start
```

## Project Structure

```
property/
├── app/
│   ├── globals.css          # Global styles and Tailwind directives
│   ├── layout.tsx           # Root layout with metadata
│   └── page.tsx             # Home page integrating all components
├── components/
│   ├── Header.tsx           # Sticky header with navigation
│   ├── HeroSearch.tsx       # Hero section with search console
│   ├── CategoryQuickLinks.tsx  # Property type quick links
│   ├── FeaturedProjects.tsx # Projects carousel
│   ├── PopularLocations.tsx # SEO location grid
│   └── Footer.tsx           # Multi-column footer
├── tailwind.config.ts       # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── next.config.js           # Next.js configuration
├── postcss.config.js        # PostCSS configuration
└── package.json             # Dependencies and scripts
```

## Customization

### Colors

The primary color is configured in `tailwind.config.ts`. To change the color scheme:

```typescript
colors: {
  emerald: {
    // Modify these values to change the primary color
  },
}
```

### Images

Replace the placeholder image URLs in the components with your own Cloudinary URLs or local images.

### Data Integration

To connect with Supabase:

1. Install Supabase client:
```bash
npm install @supabase/supabase-js
```

2. Create a Supabase client utility file
3. Replace static data in components with Supabase queries

## Responsive Breakpoints

- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

© Copyright 2007 - 2026 RealEstatePortal.com. All Rights Reserved.
