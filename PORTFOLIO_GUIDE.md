# Portfolio - AI Tools & Experiments

Sebuah portfolio modern yang menampilkan koleksi AI tools dan experiments built dengan Next.js, Tailwind CSS, dan React.

## Struktur Folder

```
app/
├── layout.tsx                          # Root layout dengan metadata
├── globals.css                         # Global styles dan design tokens
├── page.tsx                            # Homepage
└── tools/
    └── [category]/
        ├── page.tsx                    # Category page (e.g., /tools/trading)
        └── [toolId]/
            └── page.tsx                # Individual tool page

components/
├── header.tsx                          # Navigation header
├── about-section.tsx                   # About Me section
├── tools-menu.tsx                      # Tools category menu
└── contact-section.tsx                 # Contact & footer
```

## Fitur Utama

### 1. **Homepage**
- Hero section dengan call-to-action
- About Me section dengan stats
- Tools category menu
- Contact section dengan social links

### 2. **Tools Organization**
- 4 kategori tools: Trading, Content, Productivity, Analytics
- Masing-masing kategori memiliki 3 tools
- Status tracking (Active/Coming Soon)

### 3. **Responsive Design**
- Mobile-first approach
- Smooth animations dan transitions
- Dark/Light mode support

### 4. **Navigation**
- Homepage → `/`
- Category page → `/tools/[category]` (e.g., `/tools/trading`)
- Individual tool → `/tools/[category]/[toolId]` (e.g., `/tools/trading/trading-bot`)

## Cara Menambah Tools

### Tambah Tool Baru ke Kategori Existing

Edit file `/components/tools-menu.tsx` dan `/app/tools/[category]/page.tsx`:

```jsx
// Tambah ke toolsData object
tools: [
  // ... existing tools
  {
    id: 'new-tool-id',
    name: 'Tool Name',
    description: 'Tool description',
    status: 'active', // atau 'coming-soon'
  },
]
```

### Tambah Kategori Tools Baru

1. **Update `/components/tools-menu.tsx`:**
```jsx
const toolCategories: ToolCategory[] = [
  // ... existing categories
  {
    id: 'new-category',
    name: 'Category Name',
    description: 'Description',
    icon: '🎯',
    color: 'from-cyan-500/20 to-cyan-600/20',
    tools: [
      // add tools
    ],
  },
]
```

2. **Update `/app/tools/[category]/page.tsx`:**
```jsx
const toolsData: Record<string, ToolCategory> = {
  // ... existing categories
  'new-category': {
    id: 'new-category',
    name: 'Category Name',
    description: 'Description',
    tools: [
      // add tools
    ],
  },
}
```

## Design System

### Color Palette
- **Primary**: Blue/Purple (AI focus)
- **Accent**: Orange/Red (attention)
- **Neutrals**: Light bg with dark text (light mode), Dark bg with light text (dark mode)

### Typography
- **Headings**: Bold dengan sizing hierarchy
- **Body**: Regular weight untuk readability
- **Accent text**: Font-semibold untuk CTAs

### Spacing
- Menggunakan Tailwind spacing scale (p-4, p-6, p-8, etc.)
- Gap 6 untuk grid layouts

## Deployment

### Deploy ke Vercel

1. **Connect GitHub repository:**
```bash
git init
git add .
git commit -m "Initial commit"
git push origin main
```

2. **Deploy:**
- Buka [vercel.com](https://vercel.com)
- Import project
- Deploy

### Environment Variables
Portfolio ini tidak memerlukan environment variables khusus untuk berfungsi.

## Customization

### Edit About Me
Edit file `/components/about-section.tsx`:
```jsx
// Sesuaikan dengan info pribadi Anda
<p className="text-foreground/70 leading-relaxed text-lg">
  Tulis deskripsi Anda di sini...
</p>
```

### Edit Contact Info
Edit file `/components/contact-section.tsx`:
```jsx
{
  label: 'Email',
  value: 'your-email@example.com',
  href: 'mailto:your-email@example.com',
}
```

### Edit Design Colors
Edit `/app/globals.css` untuk mengubah design tokens:
```css
:root {
  --primary: oklch(0.35 0.15 250);  /* Ubah warna primary */
  --accent: oklch(0.45 0.18 20);    /* Ubah warna accent */
}
```

## Tips untuk Development

### Menjalankan Development Server
```bash
pnpm dev
```
Akses di `http://localhost:3000`

### Build untuk Production
```bash
pnpm build
pnpm start
```

### Format Code
```bash
pnpm lint
```

## Next Steps

1. **Customize personal information** - Update About Me dan Contact sections
2. **Add your tools** - Implementasikan AI tools dari Vibe Code Anda
3. **Update social links** - Tambahkan GitHub, LinkedIn, Twitter links Anda
4. **Deploy to Vercel** - One-click deployment
5. **Add tool interfaces** - Ganti placeholder dengan tool actual
6. **Setup analytics** - Monitor traffic dan engagement

## Struktur Scalable

Portfolio ini dirancang untuk mudah berkembang:
- ✅ Tambah unlimited tools per kategori
- ✅ Tambah unlimited kategori baru
- ✅ Setiap tool bisa punya halaman detail sendiri
- ✅ Mudah integrate dengan external tools atau APIs

---

**Built with Next.js, Tailwind CSS, and React** ✨
