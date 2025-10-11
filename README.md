# Yannick's Modern Portfolio

A futuristic, technology-driven portfolio website built with React.js, TailwindCSS, and Three.js. Features advanced particle systems, holographic effects, smooth animations, and a modern tile-based navigation system.

## ✨ Features

### 🎨 Advanced Visual Effects
- **Particle Systems**: Dynamic 3D particle effects with mouse interaction
- **Holographic Grid**: Animated grid background with tech aesthetics
- **Data Flow Visualization**: Flowing data lines with smooth animations
- **Glitch Effects**: Custom shader-based glitch effects
- **Interactive Backgrounds**: Mouse-responsive Three.js scenes

### 🧭 Modern Navigation
- **Tile-Based Navigation**: Beautiful tile interface for page navigation
- **Smooth Transitions**: Framer Motion powered page transitions
- **Responsive Design**: Optimized for all device sizes
- **Custom Cursor**: Interactive cursor follower with hover effects

### 📧 Contact Integration
- **Email Form**: Functional contact form with validation
- **Spam Protection**: Honeypot and validation-based spam prevention
- **Serverless Backend**: Vercel serverless function for email handling
- **Real-time Feedback**: Loading states and success/error notifications

### 🎭 Enhanced Interactivity
- **Micro-interactions**: Hover, focus, and tap animations
- **Scroll Animations**: Scroll-triggered animations using Intersection Observer
- **Floating Action Button**: Quick access to social links
- **Parallax Effects**: Subtle parallax scrolling effects

## 🚀 Tech Stack

- **Frontend**: React 19, Vite
- **Styling**: TailwindCSS
- **3D Graphics**: Three.js, React Three Fiber, React Three Drei
- **Animations**: Framer Motion
- **Routing**: React Router DOM
- **Icons**: React Icons
- **Deployment**: Vercel

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Yackx-tx/yackx-blog.git
   cd yackx-blog
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env.local` file in the root directory:
   ```env
   CONTACT_EMAIL=your-email@example.com
   SENDGRID_API_KEY=your-sendgrid-api-key (optional)
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Build for production**
   ```bash
   npm run build
   ```

## 🎯 Project Structure

```
src/
├── components/
│   ├── three/                 # Three.js components
│   │   ├── ParticleSystem.jsx
│   │   ├── HolographicGrid.jsx
│   │   ├── DataFlow.jsx
│   │   ├── GlitchEffect.jsx
│   │   └── HeroBackground.jsx
│   ├── TileNavigation.jsx     # Tile-based navigation
│   ├── FloatingActionButton.jsx
│   ├── CursorFollower.jsx
│   └── ContactSection.jsx     # Enhanced contact form
├── hooks/
│   ├── useScrollAnimation.js  # Scroll animation hook
│   └── useMousePosition.js    # Mouse tracking hook
├── pages/
│   ├── Home.jsx
│   ├── About.jsx
│   ├── Projects.jsx
│   ├── Blog.jsx
│   └── Contact.jsx
└── App.jsx
```

## 🎨 Customization

### Colors
The color scheme is defined in `tailwind.config.js`:
- **Primary**: Black (#000000)
- **Secondary**: Burgundy (#800000)
- **Accent**: Muted Gold (#B8860B)
- **Text**: White (#FFFFFF)

### 3D Effects
Modify Three.js components in `src/components/three/`:
- Adjust particle counts in `ParticleSystem.jsx`
- Customize grid appearance in `HolographicGrid.jsx`
- Modify data flow patterns in `DataFlow.jsx`

### Animations
Animation settings are in individual components using Framer Motion:
- Page transitions in `App.jsx`
- Scroll animations using `useScrollAnimation` hook
- Micro-interactions throughout components

## 📧 Email Configuration

The contact form uses a serverless function at `api/send-email.js`. To enable email sending:

1. **Option 1: SendGrid (Recommended)**
   ```bash
   npm install @sendgrid/mail
   ```
   Uncomment the SendGrid code in `api/send-email.js` and add your API key.

2. **Option 2: Nodemailer**
   ```bash
   npm install nodemailer
   ```
   Configure SMTP settings in the serverless function.

3. **Option 3: Custom Service**
   Replace the email logic in `api/send-email.js` with your preferred service.

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set environment variables in Vercel dashboard
3. Deploy automatically on push to main branch

### Other Platforms
The app is a standard React SPA and can be deployed to:
- Netlify
- GitHub Pages
- AWS S3 + CloudFront
- Any static hosting service

## 📱 Performance Optimizations

- **GPU Acceleration**: Three.js effects use GPU acceleration
- **Lazy Loading**: Components load on demand
- **Mobile Optimization**: Responsive design with mobile-specific optimizations
- **Bundle Optimization**: Vite's built-in optimizations
- **Image Optimization**: Optimized images and lazy loading

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Contact

- **Email**: yannickgisubizo@gmail.com
- **GitHub**: [@Yackx-tx](https://github.com/Yackx-tx)
- **LinkedIn**: [Yannick Gisubizo](https://linkedin.com/in/yannick-gisubizo)
- **Portfolio**: [yackx.vercel.app](https://yackx.vercel.app)

---

Built with ❤️ by Yannick Gisubizo
