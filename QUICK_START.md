# Quick Start Guide - Portfolio Tools

## Struktur File yang Sudah Ada

```
Portfolio /
├── app/
│   ├── page.tsx                        ← Homepage
│   ├── layout.tsx                      ← Root layout
│   ├── globals.css                     ← Design tokens & styles
│   └── tools/
│       └── [category]/
│           ├── page.tsx                ← Tools category listing
│           └── [toolId]/
│               └── page.tsx            ← Individual tool page (template)
│
├── components/
│   ├── header.tsx                      ← Navigation
│   ├── about-section.tsx               ← About Me section
│   ├── tools-menu.tsx                  ← Tools grid
│   └── contact-section.tsx             ← Contact & footer
│
├── config/
│   └── tools.ts                        ← Tools configuration (centralized)
│
└── public/                             ← Images & assets
```

## URLs & Routing

```
Homepage
  → /

Tools Categories
  → /tools/trading
  → /tools/content
  → /tools/productivity
  → /tools/analytics

Individual Tools
  → /tools/trading/trading-bot
  → /tools/content/copy-writer
  → /tools/productivity/task-automator
  → /tools/analytics/dashboard
```

## Menambah Tools - Step by Step

### Option 1: Menggunakan Config (Recommended)

1. **Edit `/config/tools.ts`:**
```typescript
export const toolCategories: ToolCategory[] = [
  {
    id: 'your-category',
    name: 'Your Category',
    description: 'Description',
    icon: '🎯',
    color: 'from-cyan-500/20 to-cyan-600/20',
    tools: [
      {
        id: 'your-tool',
        name: 'Your Tool Name',
        description: 'Your tool description',
        status: 'active', // atau 'coming-soon'
      },
    ],
  },
]
```

2. **Tools akan langsung appear di:**
   - Homepage (`/`)
   - Category page (`/tools/your-category`)
   - Individual tool page (`/tools/your-category/your-tool`)

### Option 2: Manual Update (Jika ingin custom per kategori)

**Edit `/app/tools/[category]/page.tsx`:**
```typescript
const toolsData: Record<string, ToolCategory> = {
  'trading': {
    id: 'trading',
    name: 'AI Trading Tools',
    tools: [
      // Add your tools here
    ],
  },
}
```

## Implementasi Tool Actual

Setelah tool ditambah, Anda bisa implement tool interface-nya:

1. **Buat folder untuk tool UI:**
```
components/tools/
├── trading/
│   ├── trading-bot/
│   │   ├── page.tsx
│   │   ├── components.tsx
│   │   └── hooks.ts
```

2. **Update `/app/tools/[category]/[toolId]/page.tsx`:**
```jsx
import TradingBotUI from '@/components/tools/trading/trading-bot/page'

export default function ToolPage({ params }) {
  if (params.category === 'trading' && params.toolId === 'trading-bot') {
    return <TradingBotUI />
  }
  // ... fallback template
}
```

## Design Customization

### Edit Theme Colors

File: `/app/globals.css`

```css
:root {
  --primary: oklch(0.35 0.15 250);    /* Blue/Purple */
  --accent: oklch(0.45 0.18 20);      /* Orange/Red */
  --background: oklch(0.98 0.001 70); /* Light bg */
}

.dark {
  --primary: oklch(0.65 0.15 250);    /* Lighter blue for dark mode */
  --accent: oklch(0.7 0.18 20);       /* Lighter orange for dark mode */
  --background: oklch(0.12 0.01 280); /* Dark bg */
}
```

### Edit About Me

File: `/components/about-section.tsx`

```jsx
<p className="text-foreground/70 leading-relaxed text-lg">
  Your personal bio here...
</p>
```

### Edit Contact Info

File: `/components/contact-section.tsx`

```jsx
{
  icon: Mail,
  label: 'Email',
  value: 'your-email@example.com',
  href: 'mailto:your-email@example.com',
}
```

## Helper Functions (dari config/tools.ts)

```typescript
import { 
  getCategoryById, 
  getToolById,
  getActiveTools,
  getTotalToolsCount 
} from '@/config/tools'

// Get category
const category = getCategoryById('trading')

// Get specific tool
const tool = getToolById('trading', 'trading-bot')

// Get all active tools
const activeTools = getActiveTools()

// Get total count
const totalTools = getTotalToolsCount()
```

## Styling Guide

### Common Classes

```jsx
// Containers
<section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-16">

// Headings
<h1 className="text-5xl sm:text-6xl font-bold text-foreground mb-4">

// Cards
<div className="rounded-xl border border-border/50 bg-card p-8">

// Buttons
<button className="px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all">

// Grid Layouts
<div className="grid md:grid-cols-2 gap-6">
```

## Running & Deployment

```bash
# Development
pnpm dev

# Build
pnpm build

# Production
pnpm start

# Lint
pnpm lint
```

### Deploy to Vercel

1. Push to GitHub
2. Go to vercel.com
3. Import project
4. Deploy (auto-deployed on every push)

## Important Files to Know

| File | Purpose |
|------|---------|
| `app/page.tsx` | Homepage - edit here untuk hero/CTA |
| `components/header.tsx` | Navigation bar |
| `components/about-section.tsx` | About me content |
| `components/tools-menu.tsx` | Tools grid display |
| `config/tools.ts` | Central tools database |
| `app/globals.css` | Design tokens & colors |
| `app/layout.tsx` | SEO metadata |

## Troubleshooting

### Styling tidak berubah?
- Clear cache: `pnpm install` then `pnpm dev`
- Pastikan class names benar di `globals.css`

### Tools tidak muncul?
- Check `config/tools.ts` - pastikan tool ID benar
- Verify folder structure untuk dynamic routes

### Link tidak bekerja?
- Double-check category/tool ID spelling
- Pastikan menggunakan lowercase dan dash (-) untuk IDs

---

**Butuh bantuan?** Cek `PORTFOLIO_GUIDE.md` untuk dokumentasi lengkap.
