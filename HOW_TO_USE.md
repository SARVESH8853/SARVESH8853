# 🎯 How to Use the Blinkit Landing Page Code

## 📖 Table of Contents
1. [Quick Start](#quick-start)
2. [Understanding the Code](#understanding-the-code)
3. [Making Changes](#making-changes)
4. [Testing Your Changes](#testing-your-changes)
5. [Deployment](#deployment)
6. [Common Use Cases](#common-use-cases)

---

## 🚀 Quick Start

### Prerequisites
- **Node.js** 18+ installed ([Download](https://nodejs.org/))
- **npm**, **yarn**, **pnpm**, or **bun** package manager
- Basic knowledge of React/Next.js (helpful but not required)

### Installation (3 commands)

```bash
# 1. Navigate to project
cd /vercel/sandbox/blinkit-landing

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

**Open browser:** http://localhost:3000

✅ **You're done!** The landing page is now running.

---

## 🧠 Understanding the Code

### Technology Stack

| Technology | Purpose | Version |
|------------|---------|---------|
| **Next.js** | React framework | 16.0.1 |
| **React** | UI library | 19.2.0 |
| **TypeScript** | Type safety | 5.x |
| **Tailwind CSS** | Styling | 4.x |

### Project Structure

```
blinkit-landing/
├── app/
│   ├── page.tsx       ← MAIN FILE (edit this!)
│   ├── layout.tsx     ← SEO & fonts
│   ├── globals.css    ← Tailwind styles (DON'T EDIT)
│   └── favicon.ico    ← Browser icon
├── public/            ← Static files (images, etc.)
├── package.json       ← Dependencies
└── next.config.ts     ← Next.js settings
```

### Key Files Explained

#### 1. `app/page.tsx` (Main Component)
This is where **all the magic happens**. Contains:
- Header with logo and login button
- Hero section with location search
- 12 product categories
- Features section (3 benefits)
- App download section
- Footer

**This is the file you'll edit most!**

#### 2. `app/layout.tsx` (Root Layout)
- Sets page title and description (SEO)
- Loads Google Fonts (Geist Sans & Mono)
- Wraps all pages

#### 3. `app/globals.css` (Global Styles)
- Tailwind CSS imports
- **⚠️ DON'T EDIT THIS FILE** (as per project rules)

---

## ✏️ Making Changes

### Change 1: Update Brand Name

**File:** `app/page.tsx`

**Find:**
```tsx
<h1 className="text-3xl font-bold text-yellow-400">blinkit</h1>
```

**Change to:**
```tsx
<h1 className="text-3xl font-bold text-yellow-400">YourBrand</h1>
```

### Change 2: Update Main Headline

**Find:**
```tsx
<h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
  India's last minute app
</h2>
```

**Change to:**
```tsx
<h2 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
  Your Custom Headline
</h2>
```

### Change 3: Add a New Category

**Find the `categories` array:**
```tsx
const categories = [
  { name: "Vegetables & Fruits", emoji: "🥬", color: "bg-green-100" },
  // ... existing categories
];
```

**Add your category:**
```tsx
const categories = [
  { name: "Vegetables & Fruits", emoji: "🥬", color: "bg-green-100" },
  { name: "Your Category", emoji: "🎯", color: "bg-indigo-100" },
  // ... rest
];
```

### Change 4: Update Colors

**Yellow to Blue:**
```tsx
// Before
className="text-yellow-400"
className="bg-yellow-400"

// After
className="text-blue-400"
className="bg-blue-400"
```

**Green to Purple:**
```tsx
// Before
className="text-green-500"
className="bg-green-500"

// After
className="text-purple-500"
className="bg-purple-500"
```

### Change 5: Update Statistics

**Find:**
```tsx
<div className="text-3xl font-bold text-gray-900">10 min</div>
<div className="text-3xl font-bold text-gray-900">1000+</div>
<div className="text-3xl font-bold text-gray-900">20,000+</div>
```

**Change to your numbers:**
```tsx
<div className="text-3xl font-bold text-gray-900">5 min</div>
<div className="text-3xl font-bold text-gray-900">500+</div>
<div className="text-3xl font-bold text-gray-900">10,000+</div>
```

### Change 6: Update SEO (Title & Description)

**File:** `app/layout.tsx`

**Find:**
```tsx
export const metadata: Metadata = {
  title: "Blinkit - India's Last Minute App | Grocery Delivery in 10 Minutes",
  description: "Get groceries, essentials, and more delivered...",
};
```

**Change to:**
```tsx
export const metadata: Metadata = {
  title: "Your Brand - Your Tagline",
  description: "Your custom description for SEO",
};
```

---

## 🧪 Testing Your Changes

### 1. Development Mode (Live Reload)
```bash
npm run dev
```
- Changes appear instantly
- Hot reload enabled
- Check http://localhost:3000

### 2. Production Build
```bash
npm run build
```
- Tests if code compiles
- Checks for errors
- Optimizes for production

### 3. Lint Check
```bash
npm run lint
```
- Checks code quality
- Finds potential issues

### 4. Type Check
```bash
npx tsc --noEmit
```
- Validates TypeScript types
- Catches type errors

---

## 🌐 Deployment

### Option 1: Vercel (Easiest - 2 minutes)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin YOUR_GITHUB_URL
   git push -u origin main
   ```

2. **Deploy on Vercel:**
   - Go to [vercel.com](https://vercel.com)
   - Click "Import Project"
   - Select your GitHub repo
   - Click "Deploy"
   - ✅ Done! Live in 30 seconds

### Option 2: Netlify

1. Build the project:
   ```bash
   npm run build
   ```

2. Deploy:
   - Go to [netlify.com](https://netlify.com)
   - Drag & drop the `.next` folder
   - ✅ Live!

### Option 3: Self-Hosted

```bash
# Build
npm run build

# Start production server
npm start
```

Runs on port 3000 by default.

---

## 💼 Common Use Cases

### Use Case 1: Create Your Own Landing Page

1. Clone the project
2. Change brand name, colors, and text
3. Update categories to match your products
4. Replace emojis with your icons
5. Deploy!

**Time:** 30 minutes

### Use Case 2: Add Real Functionality

**Connect to Backend API:**

```tsx
const handleCheckAvailability = async () => {
  try {
    const response = await fetch('/api/check-location', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ location }),
    });
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.error('Error:', error);
  }
};
```

Add this function to the "Check Availability" button.

### Use Case 3: Add Images

1. **Place image in `public/` folder:**
   ```
   public/
   └── hero-image.png
   ```

2. **Use in component:**
   ```tsx
   import Image from 'next/image'
   
   <Image 
     src="/hero-image.png" 
     alt="Hero" 
     width={500} 
     height={300}
   />
   ```

### Use Case 4: Add More Pages

1. **Create new file:**
   ```
   app/about/page.tsx
   ```

2. **Add content:**
   ```tsx
   export default function About() {
     return <div>About Page</div>
   }
   ```

3. **Access at:** http://localhost:3000/about

### Use Case 5: Add Navigation

**In `page.tsx` header:**
```tsx
<nav className="flex space-x-4">
  <a href="/" className="hover:text-yellow-400">Home</a>
  <a href="/about" className="hover:text-yellow-400">About</a>
  <a href="/contact" className="hover:text-yellow-400">Contact</a>
</nav>
```

---

## 🎓 Learning Path

### Beginner (Week 1)
- ✅ Run the project
- ✅ Change text content
- ✅ Update colors
- ✅ Modify categories

### Intermediate (Week 2-3)
- ✅ Add images
- ✅ Create new sections
- ✅ Add form validation
- ✅ Connect to API

### Advanced (Week 4+)
- ✅ Add authentication
- ✅ Database integration
- ✅ Shopping cart functionality
- ✅ Payment gateway

---

## 📚 Resources

### Official Documentation
- [Next.js Docs](https://nextjs.org/docs)
- [React Docs](https://react.dev)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [TypeScript Docs](https://www.typescriptlang.org/docs)

### Tutorials
- [Next.js Tutorial](https://nextjs.org/learn)
- [React Tutorial](https://react.dev/learn)
- [Tailwind CSS Tutorial](https://tailwindcss.com/docs/utility-first)

### Community
- [Next.js Discord](https://nextjs.org/discord)
- [Stack Overflow](https://stackoverflow.com/questions/tagged/next.js)

---

## 🆘 Troubleshooting

### Problem: Port 3000 already in use
**Solution:**
```bash
# Kill process on port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 npm run dev
```

### Problem: Build fails
**Solution:**
```bash
# Clear cache
rm -rf .next node_modules

# Reinstall
npm install

# Try again
npm run build
```

### Problem: Changes not showing
**Solution:**
- Hard refresh: `Ctrl + Shift + R` (Windows) or `Cmd + Shift + R` (Mac)
- Clear browser cache
- Restart dev server

### Problem: TypeScript errors
**Solution:**
```bash
# Check types
npx tsc --noEmit

# Fix errors shown in output
```

---

## ✅ Checklist: Before Going Live

- [ ] Update all text content
- [ ] Change brand name and colors
- [ ] Update SEO metadata (title, description)
- [ ] Add real images (replace placeholders)
- [ ] Test on mobile, tablet, desktop
- [ ] Run `npm run build` successfully
- [ ] Test all links and buttons
- [ ] Add analytics (Google Analytics, etc.)
- [ ] Set up domain name
- [ ] Deploy to production

---

## 🎉 You're Ready!

You now have everything you need to:
1. ✅ Run the code
2. ✅ Understand the structure
3. ✅ Make changes
4. ✅ Test your work
5. ✅ Deploy to production

**Start with small changes and build up!**

---

## 📞 Need Help?

- Check **USAGE_GUIDE.md** for detailed documentation
- Check **PAGE_STRUCTURE.md** for visual layout
- Check **QUICK_START.md** for fast reference

**Happy coding! 🚀**
