# Furbishy Bespoke Interiors - Landing Page

A premium, high-converting landing page built for Furbishy Bespoke Interiors to generate consultation bookings from Meta Ads traffic targeting homeowners with ₹30L+ project budgets.

## 🎯 Project Overview

- **Target Audience**: Homeowners with ₹30L+ budgets
- **Primary Goal**: Generate consultation bookings
- **Traffic Source**: Meta Ads (80% mobile)
- **Tech Stack**: Next.js 15, TypeScript, Tailwind CSS, Framer Motion

## ✨ Features

### 12 Landing Page Sections
1. **Hero** - Full-screen with parallax effect and Villa Amara hero image
2. **Trust Bar** - Infinite scroll with media publication logos
3. **Stats Bar** - Animated counters (25+ Experts, 100+ Homes, etc.)
4. **Why Furbishy** - 4 differentiators with icons and hover effects
5. **Project Showcase** - 3-column masonry grid with project details
6. **Testimonial** - Large blockquote format with 5-star rating
7. **Process Timeline** - Responsive 4-step journey (horizontal/vertical)
8. **Founder Credibility** - Two-column layout with bio
9. **Experience Centers** - Split layout with locations (Bangalore/Hyderabad)
10. **FAQ** - Smooth accordion with 6 questions
11. **Lead Form** - Validated form with React Hook Form + Zod
12. **Footer** - Multi-column with contact info and social links

### Technical Features
- ✅ **Performance Optimized**: Next.js Image optimization, lazy loading
- ✅ **SEO**: Meta tags, OpenGraph, structured data (LocalBusiness schema)
- ✅ **Mobile-First**: Responsive design, touch-friendly buttons (44px min)
- ✅ **Animations**: Framer Motion, scroll-triggered reveals, parallax
- ✅ **Form Validation**: Client & server-side with Zod
- ✅ **Email Notifications**: Resend API integration
- ✅ **Rate Limiting**: 5 submissions per IP per hour
- ✅ **Accessibility**: WCAG AA compliant, keyboard navigation, ARIA labels
- ✅ **Analytics Ready**: Meta Pixel & Google Analytics (commented)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ and npm

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and add your keys:
   ```env
   RESEND_API_KEY=re_your_api_key_here
   LEAD_NOTIFICATION_EMAIL=leads@furbishy.com
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   ```

3. **Run the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 📁 Project Structure

```
furbishy/
├── app/
│   ├── api/submit-lead/route.ts    # Form submission API
│   ├── layout.tsx                   # Root layout with SEO
│   ├── page.tsx                     # Main landing page
│   └── globals.css                  # Global styles
├── components/
│   ├── ui/                          # Reusable UI components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   ├── Textarea.tsx
│   │   └── Card.tsx
│   ├── animations/                  # Animation wrappers
│   │   ├── FadeIn.tsx
│   │   ├── ScrollReveal.tsx
│   │   └── Counter.tsx
│   └── sections/                    # Landing page sections
│       ├── Hero.tsx
│       ├── TrustBar.tsx
│       ├── StatsBar.tsx
│       ├── WhyFurbishy.tsx
│       ├── ProjectShowcase.tsx
│       ├── Testimonial.tsx
│       ├── ProcessTimeline.tsx
│       ├── FounderCredibility.tsx
│       ├── ExperienceCenters.tsx
│       ├── FAQ.tsx
│       ├── LeadForm.tsx
│       └── Footer.tsx
├── lib/
│   ├── validations.ts               # Zod schemas
│   ├── utils.ts                     # Helper functions
│   └── resend.ts                    # Email service
├── types/
│   └── index.ts                     # TypeScript interfaces
├── data/
│   └── leads.json                   # Lead storage (created automatically)
└── public/
    └── images/                      # Image assets
```

## 🎨 Brand Colors

Extracted from furbishy.com:

```javascript
colors: {
  primary: '#390000',      // Deep Burgundy
  accent: '#0A5F54',       // Dark Teal
  neutral: {
    50: '#FFFFFF',
    200: '#E5DDD5',        // Beige
    300: '#B7A89D',        // Sand/Taupe
    800: '#3D3D3D',        // Charcoal
  }
}
```

## 📧 Email Integration

### Using Resend (Recommended)

1. Sign up at [resend.com](https://resend.com)
2. Get your API key
3. Add to `.env.local`:
   ```env
   RESEND_API_KEY=re_your_api_key_here
   LEAD_NOTIFICATION_EMAIL=your-email@furbishy.com
   ```

### Email Template
Located in `lib/resend.ts` - branded HTML email with all lead details.

## 📊 Analytics Setup

### Meta Pixel (Optional)
1. Uncomment Meta Pixel code in `app/layout.tsx`
2. Add your Pixel ID to `.env.local`:
   ```env
   NEXT_PUBLIC_META_PIXEL_ID=your_pixel_id
   ```

### Google Analytics (Optional)
1. Uncomment GA4 code in `app/layout.tsx`
2. Add your GA ID to `.env.local`:
   ```env
   NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
   ```

## 🧪 Testing

### Form Submission Test
```bash
curl -X POST http://localhost:3000/api/submit-lead \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Test User",
    "phone": "9876543210",
    "email": "test@example.com",
    "city": "Bangalore",
    "budgetRange": "30L - 50L",
    "projectType": "Villa",
    "message": "Test message"
  }'
```

### Responsive Testing
Test at these breakpoints:
- Mobile: 375px, 414px
- Tablet: 768px, 1024px
- Desktop: 1280px, 1440px, 1920px

### Performance Testing
```bash
npm run build
npm start
# Run Lighthouse audit in Chrome DevTools
```

**Target Scores:**
- Performance: 90+
- Accessibility: 90+
- Best Practices: 90+
- SEO: 100

## 🚢 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin your-repo-url
   git push -u origin main
   ```

2. **Deploy on Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Add environment variables
   - Deploy!

3. **Configure Custom Domain** (Optional):
   - Add domain in Vercel dashboard
   - Update DNS records
   - Update `NEXT_PUBLIC_SITE_URL` in environment variables

## 📝 Lead Data

Leads are stored in two places:
1. **JSON File**: `data/leads.json` (backup)
2. **Email**: Sent to `LEAD_NOTIFICATION_EMAIL`

### Sample Lead Entry
```json
{
  "id": "1707734400000-abc123def",
  "name": "Rajesh Kumar",
  "phone": "9876543210",
  "email": "rajesh@example.com",
  "city": "Bangalore",
  "budgetRange": "50L - 1Cr",
  "projectType": "Villa",
  "message": "Looking to renovate my villa",
  "createdAt": "2024-02-12T10:00:00.000Z",
  "ipAddress": "123.45.67.89"
}
```

## 🎯 Performance Optimizations

- ✅ Next.js Image component with WebP/AVIF
- ✅ Lazy loading for below-fold content
- ✅ Code splitting per section
- ✅ Preloading hero image and fonts
- ✅ Minimized JavaScript bundle
- ✅ Optimized animations (GPU-accelerated)

## ♿ Accessibility Features

- ✅ Semantic HTML5 elements
- ✅ Proper heading hierarchy (H1 → H6)
- ✅ Alt text for all images
- ✅ ARIA labels for interactive elements
- ✅ Keyboard navigation support
- ✅ Focus visible states
- ✅ Color contrast ratio: 4.5:1+
- ✅ Form labels and error announcements

## 🐛 Troubleshooting

### "RESEND_API_KEY is not defined"
- Add API key to `.env.local`
- Restart dev server

### Form submission fails
- Check API route logs in terminal
- Verify Zod validation errors
- Check rate limiting (5 requests/hour per IP)

### Images not loading
- Verify `next.config.ts` remote patterns
- Check image URLs in components

## 📄 License

Proprietary - © 2024 Furbishy Bespoke Interiors

---

**Built with ❤️ for Furbishy Interiors**

For support, contact: hello@furbishy.com
