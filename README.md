# User Management Application

A modern, responsive, and fully internationalized user management application built with Next.js 15.5.7, TypeScript, and Tailwind CSS.

## 🌟 Features

### Core Functionality
- **User Data Display**: Clean, professional table/list format for displaying user information
- **REST API Integration**: Fetches user data from [JSONPlaceholder API](https://jsonplaceholder.typicode.com/users)
- **State Management**: Zustand store for scalable and efficient state management
- **Custom Hooks**: Optimized data fetching with loading and error handling

### Internationalization (i18n)
- **Multi-language Support**: English (`/en/`) and French (`/fr/`) language support
- **URL-based Routing**: Language selection via URL routes
- **Fully Localized**: All static text, buttons, labels, and messages are translated
- **Language Switcher**: Easy toggle between languages

### User Experience
- **Loading States**: Animated spinner during data fetching
- **Error Handling**: User-friendly error messages with retry functionality
- **Client-side Search**: Real-time, case-insensitive search by name or email
- **Pagination**: Display 5 users per page with navigation controls
- **Responsive Design**: Optimized for both mobile and desktop devices

### Responsive Design
- **Mobile View**: Card-based layout with stacked information
- **Desktop View**: Full table with all columns visible
- **Adaptive Layout**: Seamless experience across all screen sizes
- **Touch-friendly**: Optimized button sizes and spacing for mobile devices

## 🚀 Tech Stack

- **Framework**: Next.js 15.5.7 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 3.4.18
- **State Management**: Zustand
- **API**: REST API (JSONPlaceholder)

## 📋 Prerequisites

- Node.js 18+ 
- npm or yarn

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd jarik_assignment_task
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)
   - The app will automatically redirect to `/en` (English) or `/fr` (French) based on your browser preferences

## 📁 Project Structure

```
jarik_assignment_task/
├── app/
│   ├── [locale]/              # Dynamic locale routing
│   │   ├── layout.tsx        # Locale-specific layout
│   │   └── page.tsx          # Main page component
│   ├── layout.tsx            # Root layout
│   └── globals.css           # Global styles
├── components/
│   ├── UserTable.tsx         # User data table (responsive)
│   ├── SearchInput.tsx       # Search functionality
│   ├── Pagination.tsx       # Pagination controls
│   ├── LoadingSpinner.tsx   # Loading state
│   ├── ErrorMessage.tsx     # Error state with retry
│   ├── LanguageSwitcher.tsx # Language toggle
│   └── LocaleProvider.tsx   # Locale context provider
├── hooks/
│   └── useUsers.ts          # Custom hook for data fetching
├── store/
│   └── userStore.ts         # Zustand store for state management
├── services/
│   └── api.ts               # API service layer
├── i18n/
│   ├── config.ts            # i18n configuration
│   ├── index.ts             # Translation utilities
│   └── translations/
│       ├── en.json          # English translations
│       └── fr.json          # French translations
├── types/
│   ├── user.ts              # User type definitions
│   ├── api.ts               # API response types
│   └── css.d.ts             # CSS module types
├── middleware.ts            # Next.js middleware for locale routing
└── package.json
```

## 🎯 Usage

### Accessing the Application

- **English**: `http://localhost:3000/en`
- **French**: `http://localhost:3000/fr`
- **Root**: `http://localhost:3000` (auto-redirects based on browser language)

### Features Usage

#### Search
- Type in the search box to filter users by name or email
- Search is case-insensitive and updates in real-time
- Pagination resets when search query changes

#### Pagination
- Navigate through pages using Previous/Next buttons
- Click on page numbers to jump to specific pages
- Shows current range (e.g., "Showing 1 to 5 of 10 results")
- Mobile view shows simplified Previous/Next buttons

#### Language Switching
- Click on language buttons (English/Français) in the header
- URL updates automatically to reflect selected language
- All text on the page updates immediately

## 🔧 Available Scripts

```bash
# Development server
npm run dev

# Production build
npm run build

# Start production server
npm start

# Lint code
npm run lint
```

## 📱 Responsive Breakpoints

- **Mobile**: < 640px (sm)
- **Tablet**: 640px - 768px (sm to md)
- **Desktop**: 768px+ (md)
- **Large Desktop**: 1024px+ (lg)

### Mobile Features
- Card-based layout for user data
- Stacked header and controls
- Touch-friendly button sizes
- Optimized spacing

### Desktop Features
- Full table view with all columns
- Side-by-side header layout
- Complete pagination controls
- Optimal spacing

## 🌐 Internationalization

### Adding New Languages

1. Add locale to `i18n/config.ts`:
   ```typescript
   export const locales = ["en", "fr", "es"] as const;
   ```

2. Create translation file `i18n/translations/es.json`:
   ```json
   {
     "common": {
       "userManagement": "Gestión de usuarios",
       ...
     }
   }
   ```

3. Update `i18n/index.ts` to include new translations

### Translation Keys

All translations are stored in `i18n/translations/` directory:
- `en.json` - English translations
- `fr.json` - French translations

Common translation keys:
- `userManagement` - Page title
- `search` - Search label
- `previous` / `next` - Pagination buttons
- `errorLoadingUsers` - Error message
- `retry` - Retry button

## 🎨 Styling

The project uses Tailwind CSS for styling:
- Utility-first CSS framework
- Responsive design utilities
- Custom color scheme
- Consistent spacing and typography

## 🔌 API Integration

The application fetches user data from:
```
https://jsonplaceholder.typicode.com/users
```

### API Response Structure
```typescript
{
  id: number;
  name: string;
  email: string;
  phone: string;
  address: {
    street: string;
    city: string;
    ...
  };
  company: {
    name: string;
    ...
  };
}
```

## 🏗️ Architecture

### State Management
- **Zustand Store**: Centralized state for users, search, and pagination
- **Custom Hook**: `useUsers` for data fetching logic
- **Reactive Updates**: Automatic UI updates on state changes

### Data Flow
1. Component mounts → `useUsers` hook triggers
2. API service fetches data from JSONPlaceholder
3. Data stored in Zustand store
4. Components subscribe to store updates
5. UI renders with current state

### Component Hierarchy
```
app/[locale]/page.tsx
├── LanguageSwitcher
├── SearchInput
├── LoadingSpinner (conditional)
├── ErrorMessage (conditional)
├── UserTable
└── Pagination
```

## 🐛 Error Handling

- **Network Errors**: Displayed with user-friendly message
- **Retry Functionality**: One-click retry button
- **Loading States**: Clear visual feedback during operations
- **Empty States**: Helpful messages when no data is found

## 📝 TypeScript

The project is fully typed with TypeScript:
- Type-safe API responses
- Component prop types
- Store state types
- Translation key types

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Environment Variables
No environment variables required for basic functionality.

### Deployment Platforms
- **Vercel**: Recommended (optimized for Next.js)
- **Netlify**: Supported
- **Any Node.js hosting**: Compatible

## 📄 License

ISC

## 👨‍💻 Development

### Code Style
- TypeScript strict mode enabled
- ESLint configured
- Consistent code formatting

### Best Practices
- Component-based architecture
- Separation of concerns
- Reusable components
- Type safety throughout
- Responsive-first design

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📞 Support

For issues or questions, please open an issue in the repository.

---

**Built with ❤️ using Next.js, TypeScript, and Tailwind CSS**

