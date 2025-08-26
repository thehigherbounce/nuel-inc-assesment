# SupplySight - Modern Dashboard Application

A production-ready React application built with Vite, TypeScript, ShadcnUI, Lucide Icons, and TailwindCSS, following clean architecture principles.

## Features

- **Clean Architecture**: Feature-based folder organization with proper separation of concerns
- **Modern Tech Stack**: Vite + React + TypeScript + ShadcnUI + TailwindCSS
- **Lazy Loading**: Route-based code splitting for optimal performance
- **Reusable Components**: Consistent design system with ShadcnUI
- **Icons**: Lucide React icons wrapped as reusable components
- **Dark/Light Theme**: Built-in theme switching
- **Dashboard**: Clean and modern dashboard interface
- **TypeScript**: Full type safety throughout the application
- **Developer Experience**: ESLint, Prettier, path aliases, and hot reload

## Project Structure

```
src/
├── app/                    # App-level setup
│   ├── main.tsx            # Entry point
│   ├── App.tsx             # App root with routing
│   ├── providers/          # Context providers
│   └── routes/             # Route definitions
├── components/             # Reusable UI components
│   ├── ui/                 # ShadcnUI components
│   ├── icons/              # Lucide icon wrappers
│   └── common/             # Shared components
├── features/               # Feature modules
│   └── dashboard/          # Dashboard
├── hooks/                  # Custom React hooks
├── lib/                    # Utilities and helpers
├── styles/                 # Global styles
└── types/                  # TypeScript definitions
```

## 🛠 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd nuel-inc-frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create environment file:
```bash
cp .env.example .env
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint errors
- `npm run type-check` - Run TypeScript type checking

### Performance
- Route-based code splitting
- Optimized bundle chunks
- Tree shaking enabled
- Minimal runtime overhead

## 🔧 Customization

### Adding New Features

1. Create a new feature directory:
```
src/features/new-feature/
├── components/     # Feature-specific components
├── pages/          # Lazy-loaded pages
├── hooks/          # Feature-specific hooks
└── types.ts        # Feature-specific types
```

2. Add routes to `src/app/routes/index.tsx`

3. Import and configure in your app

### Theme Customization

Modify `tailwind.config.js` and `src/styles/globals.css` to customize:
- Color palette
- Typography
- Spacing
- Border radius
- Animations

### Icons

Add new Lucide icons in `src/components/icons/index.tsx`:
```tsx
export const Icons = {
  // existing icons...
  newIcon: NewLucideIcon,
}
```
## Dependencies

### Core
- React 18.2+
- TypeScript 5.2+
- Vite 5.0+

### UI
- ShadcnUI (Radix UI primitives)
- TailwindCSS 3.3+
- Lucide React icons
- Class Variance Authority

### Development
- ESLint + TypeScript ESLint
- Prettier
- PostCSS + Autoprefixer
