# Ophelia Candles Frontend

A beautiful, modern React/Next.js frontend for the Ophelia Candles e-commerce website.

## Features

- **Modern Design**: Clean, elegant interface with warm color palette
- **Responsive Layout**: Fully responsive design that works on all devices
- **Component-Based Architecture**: Modular React components for easy maintenance
- **TypeScript Support**: Full TypeScript integration for better development experience
- **API Integration**: Connected to Node.js backend with comprehensive API service
- **Performance Optimized**: Built with Next.js for optimal performance and SEO

## Components

### Core Components
- **Header**: Navigation with search, cart, and user menu
- **Hero**: Eye-catching landing section with call-to-action
- **FeaturedProducts**: Showcase of featured candle products
- **Categories**: Product category grid with beautiful cards
- **About**: Company story and values section
- **Footer**: Complete footer with links and contact information

### Features
- Product catalog with filtering and search
- Shopping cart functionality
- User authentication integration
- Responsive mobile-first design
- Beautiful animations and transitions
- Accessibility-focused design

## Installation

1. Navigate to the frontend directory:
   ```bash
   cd ophelia-frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create environment file:
   ```bash
   cp .env.local.example .env.local
   ```

4. Update environment variables in `.env.local`

5. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## Development Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

## API Integration

The frontend connects to the backend API through the `src/services/api.ts` service layer, which provides:

- Product management (CRUD operations)
- Category management
- User authentication
- Order processing
- Health checks

## Styling

- **Tailwind CSS**: Utility-first CSS framework
- **Custom Fonts**: Cormorant Garamond (serif) and Inter (sans-serif)
- **Color Palette**: Warm amber and orange tones
- **Responsive Design**: Mobile-first approach
- **Animations**: Smooth transitions and hover effects

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   └── page.tsx        # Home page
├── components/         # React components
│   ├── Header.tsx      # Navigation header
│   ├── Hero.tsx        # Hero section
│   ├── FeaturedProducts.tsx
│   ├── Categories.tsx
│   ├── About.tsx
│   └── Footer.tsx
└── services/           # API services
    └── api.ts          # API integration
```

## Next Steps

1. Add shopping cart functionality
2. Implement user authentication UI
3. Create product detail pages
4. Add checkout process
5. Implement admin dashboard
6. Add product reviews and ratings
7. Integrate payment processing
8. Add wishlist functionality