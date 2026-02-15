# Kriti Priya - Personal Portfolio

A modern, responsive personal portfolio website built with Next.js 15, TypeScript, and Tailwind CSS.

## 🚀 Features

- **Modern Design**: Clean, professional design with smooth animations
- **Fully Responsive**: Optimized for all devices and screen sizes
- **SEO Optimized**: Comprehensive metadata, Open Graph tags, and sitemap
- **Performance**: Optimized images, lazy loading, and efficient code splitting
- **Accessibility**: WCAG compliant with proper ARIA labels and keyboard navigation
- **Type-Safe**: Built with TypeScript for reliability

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui
- **Icons**: Lucide React
- **Deployment**: Vercel (recommended)

## 📦 Installation

1. Clone the repository:
```bash
git clone https://github.com/kritipriya12/portfolio.git
cd portfolio
```

2. Install dependencies:
```bash
npm install
```

3. Run the development server:
```bash
npm run dev
```

4. Open [http://localhost:3000](http://localhost:3000) in your browser

## 🏗️ Build for Production

```bash
npm run build
npm run start
```

## 📁 Project Structure

```
├── app/
│   ├── layout.tsx          # Root layout with metadata
│   ├── page.tsx            # Home page
│   ├── globals.css         # Global styles
│   ├── sitemap.ts          # Dynamic sitemap
│   ├── error.tsx           # Error boundary
│   └── not-found.tsx       # 404 page
├── components/
│   ├── navbar.tsx          # Navigation component
│   ├── hero.tsx            # Hero section
│   ├── about.tsx           # About section
│   ├── experience.tsx      # Experience timeline
│   ├── leadership.tsx      # Leadership roles
│   ├── projects.tsx        # Projects showcase
│   ├── skills.tsx          # Skills display
│   ├── achievements.tsx    # Achievements section
│   ├── contact.tsx         # Contact information
│   └── footer.tsx          # Footer component
├── public/
│   ├── hero.png            # Hero image
│   ├── about1.jpeg         # About images
│   ├── about2.jpeg
│   └── robots.txt          # SEO robots file
└── package.json
```

## 🌐 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import your repository on [Vercel](https://vercel.com)
3. Configure your domain (optional)
4. Deploy!

### Other Platforms

The site can be deployed to any platform that supports Next.js:
- Netlify
- AWS Amplify
- Railway
- Render

## 🎨 Customization

1. **Update Personal Information**: Edit content in each component file
2. **Change Colors**: Modify the color scheme in `app/globals.css`
3. **Add Sections**: Create new components in the `components/` directory
4. **Update Metadata**: Edit SEO information in `app/layout.tsx`

## 📝 License

MIT License - feel free to use this template for your own portfolio!

## 👤 Author

**Kriti Priya**
- LinkedIn: [kriti-priya-9ba738279](https://www.linkedin.com/in/kriti-priya-9ba738279/)
- GitHub: [@kritipriya12](https://github.com/kritipriya12)
- Twitter: [@KritiPriya1206](https://x.com/KritiPriya1206)

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- UI components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide](https://lucide.dev/)
