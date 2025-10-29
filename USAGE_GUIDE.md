# Blinkit Landing Page - Usage Guide

## 📋 Overview

This is a **Next.js 16** landing page for Blinkit (India's 10-minute delivery app). It's built with:
- **Next.js 16.0.1** (React 19.2.0)
- **TypeScript**
- **Tailwind CSS v4**
- Modern, responsive design

## 🚀 Quick Start

### 1. Install Dependencies

First, navigate to the project directory and install dependencies:

```bash
cd /vercel/sandbox/blinkit-landing
npm install
```

Or use your preferred package manager:
```bash
# Using yarn
yarn install

# Using pnpm
pnpm install

# Using bun
bun install
```

### 2. Run Development Server

```bash
npm run dev
```

The application will start at **http://localhost:3000**

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `.next` folder.

### 4. Start Production Server

```bash
npm start
```

Runs the production build (must run `npm run build` first).

### 5. Lint Code

```bash
npm run lint
```

Checks code quality using ESLint.

---

## 📁 Project Structure

```
blinkit-landing/
├── app/
│   ├── page.tsx          # Main landing page component
│   ├── layout.tsx        # Root layout with metadata
│   ├── globals.css       # Global styles (Tailwind)
│   └── favicon.ico       # Site favicon
├── public/               # Static assets
├── package.json          # Dependencies and scripts
├── tsconfig.json         # TypeScript configuration
├── next.config.ts        # Next.js configuration
├── postcss.config.mjs    # PostCSS configuration
└── eslint.config.mjs     # ESLint configuration
```

---

## 🎨 Features

### Current Features:
1. **Hero Section** - Eye-catching intro with location input
2. **Category Grid** - 12 product categories with emojis
3. **Features Section** - 3 key benefits (10-min delivery, fresh products, best prices)
4. **App Download Section** - iOS & Android download buttons
5. **Footer** - Company info, support links, legal links
6. **Responsive Design** - Works on mobile, tablet, and desktop
7. **Interactive Elements** - Hover effects, transitions, form inputs

### Key Components:
- Location search input with state management
- Category cards with hover animations
- Statistics display (10 min, 1000+ cities, 20,000+ products)
- Product card mockup with gradient effects

---

## 🛠️ Customization Guide

### Change Colors

Edit the Tailwind classes in `/vercel/sandbox/blinkit-landing/app/page.tsx`:

```tsx
// Primary brand color (currently yellow)
className="text-yellow-400"  // Change to text-blue-400, text-red-400, etc.

// Accent color (currently green)
className="bg-green-500"     // Change to bg-blue-500, bg-purple-500, etc.
```

### Add New Categories

In `page.tsx`, modify the `categories` array:

```tsx
const categories = [
  { name: "Your Category", emoji: "🎯", color: "bg-indigo-100" },
  // ... add more
];
```

### Modify Text Content

All text is in `page.tsx`. Search for:
- `"India's last minute app"` - Main headline
- `"Get groceries, essentials..."` - Subheadline
- `"10 min"`, `"1000+"`, `"20,000+"` - Statistics

### Add Images

1. Place images in the `public/` folder
2. Import and use in components:

```tsx
import Image from 'next/image'

<Image 
  src="/your-image.png" 
  alt="Description" 
  width={500} 
  height={300}
/>
```

---

## 📱 Responsive Breakpoints

Tailwind CSS breakpoints used:
- `sm:` - 640px and up (mobile landscape)
- `md:` - 768px and up (tablet)
- `lg:` - 1024px and up (desktop)

---

## 🔧 Common Tasks

### Add a New Section

1. Open `/vercel/sandbox/blinkit-landing/app/page.tsx`
2. Add a new `<section>` before the footer:

```tsx
<section className="py-16 bg-white">
  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
    <h2 className="text-3xl font-bold text-gray-900 mb-8">
      Your New Section
    </h2>
    {/* Your content here */}
  </div>
</section>
```

### Connect to Backend API

Add API calls in the component:

```tsx
const handleCheckAvailability = async () => {
  const response = await fetch('/api/check-location', {
    method: 'POST',
    body: JSON.stringify({ location }),
  });
  const data = await response.json();
  // Handle response
};
```

### Add Form Validation

Install a validation library:

```bash
npm install zod react-hook-form @hookform/resolvers
```

Then implement in your component.

---

## 🌐 Deployment

### Deploy to Vercel (Recommended)

1. Push code to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Import your repository
4. Vercel auto-detects Next.js and deploys

### Deploy to Other Platforms

**Netlify:**
```bash
npm run build
# Deploy the .next folder
```

**Docker:**
```dockerfile
FROM node:20-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
RUN npm run build
CMD ["npm", "start"]
```

---

## 🐛 Troubleshooting

### Port 3000 Already in Use
```bash
# Kill the process
lsof -ti:3000 | xargs kill -9

# Or use a different port
PORT=3001 npm run dev
```

### Build Errors
```bash
# Clear cache and reinstall
rm -rf .next node_modules
npm install
npm run build
```

### TypeScript Errors
```bash
# Check types
npx tsc --noEmit
```

---

## 📚 Learn More

- [Next.js Documentation](https://nextjs.org/docs)
- [React Documentation](https://react.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [TypeScript Documentation](https://www.typescriptlang.org/docs)

---

## 💡 Next Steps

1. **Install dependencies**: `cd blinkit-landing && npm install`
2. **Start development**: `npm run dev`
3. **Open browser**: Navigate to http://localhost:3000
4. **Start customizing**: Edit `app/page.tsx` and see changes live!

---

## 📝 Notes

- This is a **frontend-only** landing page (no backend)
- All interactions are client-side (note the `"use client"` directive)
- No database or authentication included
- Perfect starting point for adding real functionality
- SEO-optimized with proper metadata in `layout.tsx`

---

**Need help?** Check the README.md in the blinkit-landing folder or refer to Next.js documentation.
