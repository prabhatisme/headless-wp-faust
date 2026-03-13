# 🚀 Faust.js Headless WP Portfolio

A premium, high-performance single-page portfolio built with **Next.js**, **Faust.js**, and **Tailwind CSS**, integrated with **WordPress** as a headless CMS.

![Portfolio Preview](public/hero-asset.png)

## ✨ Features

- **Modern UI/UX**: Premium aesthetic with glassmorphism, background gradients, and blur elements.
- **Dynamic Content**: Fetches Projects (Custom Post Types) and Blog Posts directly from WordPress via WPGraphQL.
- **GSAP Animations**: Fluid reveal-on-scroll animations and interactive mouse-parallax effects in the Hero section.
- **Skeleton Loaders**: Custom pulsing skeleton UI for smooth data loading transitions.
- **Dark Mode**: Integrated dark/light mode toggle using `next-themes`.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop viewports.
- **Horizontal Scroll**: Smooth, snap-mandatory horizontal project gallery.

## 🛠️ Tech Stack

- **Frontend**: [Next.js](https://nextjs.org/) (Pages Router)
- **Headless CMS**: [WordPress](https://wordpress.org/)
- **Core Framework**: [Faust.js](https://faustjs.org/)
- **Data Fetching**: [Apollo Client](https://www.apollographql.com/docs/react/) & [WPGraphQL](https://www.wpgraphql.com/)
- **Animations**: [GSAP](https://greensock.com/gsap/) (ScrollTrigger & Parallax)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Themes**: `next-themes`

## 🚀 Getting Started

### 1. WordPress Setup
Ensure you have a WordPress instance running with the following plugins:
- **WPGraphQL**: Exposes your WP data via GraphQL.
- **FaustWP**: Connects WP with the Faust.js frontend.
- **CPT UI**: Used to create the `project` Custom Post Type.

> **Important**: In CPT UI settings, make sure to enable "Show in GraphQL" for your Projects and set the plural/singular names as `projects` and `project`.

### 2. Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_WORDPRESS_URL=http://your-local-wp-site.test
FAUST_SECRET_KEY=your_faust_secret_key_from_wp_settings
```

### 3. Installation
```bash
# Install dependencies
pnpm install

# Run development server
pnpm dev
```
Open [http://localhost:3000](http://localhost:3000) to see your portfolio.

## 📁 Project Structure

```text
├── src/
│   ├── components/      # UI Components (Hero, Navbar, Section, etc.)
│   ├── pages/           # Next.js Pages & API routes
│   ├── styles/          # Global CSS & Tailwind config
│   └── wp-templates/    # Faust.js WordPress templates
├── faust.config.js      # Faust.js configuration
├── public/              # Static assets (images, icons)
└── next.config.js       # Next.js configuration (withFaust)
```

## 📝 Usage

### Adding Projects
1. Go to **Projects** > **Add New** in WordPress.
2. Set a Title and Featured Image.
3. Publish! The frontend will automatically fetch and display it in the **Featured Work** section.

### Dark Mode Toggle
The toggle is located in the top-right corner of the `Navbar`. It uses the `class` strategy in Tailwind CSS for immediate theme switching.

## 🚢 Deployment (Vercel)
The project is optimized for deployment on Vercel:
1. Push your code to GitHub.
2. Connect the repository to Vercel.
3. Add the `NEXT_PUBLIC_WORDPRESS_URL` and `FAUST_SECRET_KEY` environment variables.
4. Deploy!

---

Built with ❤️ by [Pb](https://github.com/yourusername)
