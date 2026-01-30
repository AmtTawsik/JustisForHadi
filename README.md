# Sharif Osman Hadi Memorial Website

A bilingual (Bengali + English) emotional memorial website dedicated to Sharif Osman Hadi, featuring a dark elegant theme with cinematic design and smooth animations.

## 🌟 Features

- **Bilingual Support**: Full Bengali and English localization using next-intl
- **Dark Elegant Theme**: Sophisticated dark design with gradient backgrounds
- **Cinematic Animations**: Smooth fade-ins, parallax effects, and micro-interactions using Framer Motion
- **Responsive Design**: Mobile-first approach with Tailwind CSS
- **8 Complete Pages**: Home, Biography, Timeline, Gallery, Works, Memorial, News, Sources
- **Interactive Elements**: Candle lighting, tribute messages, lightbox gallery
- **Modern Tech Stack**: Next.js 15, TypeScript, Tailwind CSS v4

## 🚀 Pages Overview

### 1. Home Page (`/`)
- Fullscreen cinematic hero section with emotional quote overlay
- Name, lifespan, and call-to-action button
- Background music toggle UI
- Preview cards for other sections

### 2. Biography Page (`/biography`)
- Timeline-style life story with three main sections:
  - Early Life
  - Activism
  - Legacy
- Alternating image and text layout
- Emotional storytelling approach

### 3. Timeline Page (`/timeline`)
- Vertical scroll timeline with event cards
- Key moments from 1993-2025
- Interactive timeline dots and smooth animations

### 4. Gallery Page (`/gallery`)
- Photo grid with hover effects
- Lightbox preview with navigation
- Caption overlays and image categories

### 5. Works & Contributions Page (`/works`)
- Card-based achievements display
- Impact statistics with animated counters
- Key contributions and legacy highlights

### 6. Memorial Page (`/memorial`)
- Interactive candle lighting feature
- Tribute message submission form
- Quote wall with inspirational messages
- Community remembrance features

### 7. News & Media Page (`/news`)
- Featured article section
- News grid with different media types (article, video, audio)
- Media partner logos
- Press coverage archive

### 8. Sources & Archive Page (`/sources`)
- Document archive with download functionality
- Verification sources and credentials
- Categorized document filtering
- Official source validation

## 🛠 Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS v4
- **Animations**: Framer Motion
- **Internationalization**: next-intl
- **Icons**: Lucide React
- **Image Handling**: Next.js Image component with fallbacks

## 📦 Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd sharif-osman-hadi
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run development server**
   ```bash
   npm run dev
   ```

4. **Open in browser**
   Navigate to `http://localhost:3000`

## 🌐 Language Support

The website supports two languages:
- **English** (`/en`) - Default locale
- **Bengali** (`/bn`) - বাংলা

Language switching is available via the globe icon in the top-right corner.

## 📁 Project Structure

```
├── app/
│   ├── [locale]/           # Localized pages
│   │   ├── biography/      # Biography page
│   │   ├── timeline/       # Timeline page
│   │   ├── gallery/        # Gallery page
│   │   ├── works/          # Works & Contributions
│   │   ├── memorial/       # Memorial page
│   │   ├── news/           # News & Media
│   │   ├── sources/        # Sources & Archive
│   │   ├── layout.tsx      # Locale layout
│   │   └── page.tsx        # Home page
│   ├── globals.css         # Global styles
│   └── layout.tsx          # Root layout
├── components/
│   ├── Navigation.tsx      # Main navigation
│   └── LanguageToggle.tsx  # Language switcher
├── i18n/
│   ├── request.ts          # i18n configuration
│   └── routing.ts          # Routing setup
├── messages/
│   ├── en.json            # English translations
│   └── bn.json            # Bengali translations
└── public/                # Static assets
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Black (#000000)
- **Secondary**: Gray variants (#1f2937, #374151, #4b5563)
- **Accent**: White (#ffffff) with gradients
- **Interactive**: Blue (#3b82f6), Red (#ef4444), Green (#10b981)

### Typography
- **Primary Font**: Geist Sans
- **Monospace**: Geist Mono
- **Responsive sizing**: Mobile-first approach

### Animations
- **Page transitions**: Smooth fade-ins and slide-ups
- **Hover effects**: Scale and color transitions
- **Scroll animations**: Elements animate into view
- **Interactive elements**: Button hovers, card lifts

## 🔧 Customization

### Adding New Content
1. **Update translations** in `messages/en.json` and `messages/bn.json`
2. **Add images** to the `public/` directory
3. **Modify components** to reflect new content structure

### Changing Images
Replace placeholder images in `public/` directory:
- `hero-bg.jpg` - Hero background
- `gallery-*.jpg` - Gallery images
- `news-*.jpg` - News article images
- `early-life.jpg`, `activism.jpg`, `legacy.jpg` - Biography images

### Database Integration
The current structure uses static data arrays that can easily be replaced with:
- **API calls** to fetch dynamic content
- **CMS integration** (Strapi, Contentful, etc.)
- **Database queries** (PostgreSQL, MongoDB, etc.)

Example data structure for easy migration:
```typescript
interface Article {
  id: number;
  title: string;
  content: string;
  date: string;
  category: string;
  featured: boolean;
}
```

## 🚀 Deployment

### Vercel (Recommended)
```bash
npm run build
vercel --prod
```

### Other Platforms
```bash
npm run build
npm start
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is created for memorial purposes. Please respect the memory and legacy of Sharif Osman Hadi.

## 🙏 Acknowledgments

- **Design Inspiration**: Modern memorial websites and cinematic interfaces
- **Technical Stack**: Next.js team for the excellent framework
- **Community**: Open source contributors for the amazing libraries used

---

**In memory of Sharif Osman Hadi (1993-2025)**  
*Voice of Resistance. Legacy of Courage.*