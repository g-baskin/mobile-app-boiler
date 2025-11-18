# Expo Mobile App Boilerplate

A production-ready Expo mobile app template with TypeScript, Expo Router, testing, and deployment configured.

## 🚀 Features

- ✅ **Expo SDK 54** - Latest stable version
- ✅ **TypeScript** - Strict mode enabled
- ✅ **Expo Router 6** - File-based navigation with tabs + stack
- ✅ **React Native StyleSheet** - Production styling (NativeWind ready)
- ✅ **Jest + Testing Library** - Complete testing setup
- ✅ **ESLint + Prettier** - Code quality tools
- ✅ **EAS Build & Update** - Deployment ready
- ✅ **Path Aliases** - Clean imports with @/

## 📦 What's Included

### Core Stack
- **Expo SDK**: 54.0.24
- **React**: 19.1.0
- **React Native**: 0.81.5
- **TypeScript**: 5.9.3
- **Expo Router**: 6.0.15

### Navigation
- File-based routing with Expo Router
- Bottom tabs with stack navigation
- 3 default tabs: Home, Explore, Profile
- 404 not-found screen

### Testing
- Jest 29.7.0
- React Native Testing Library 13.3.3
- Example component tests
- Full test coverage setup

### Code Quality
- ESLint 9 with flat config
- Prettier with Tailwind plugin
- TypeScript strict mode
- Pre-configured scripts

### Build & Deploy
- EAS Build configured (development, preview, production)
- EAS Update for OTA updates
- App store configuration ready
- Environment variables template

## 🏃 Quick Start

### 1. Use This Template

```bash
# Clone/copy this project
cp -r mobile-app my-new-app
cd my-new-app

# Install dependencies
bun install
# or: npm install / yarn install / pnpm install

# Start development server
bun run start
```

### 2. Customize Your App

Update these files with your app details:

**app.json:**
```json
{
  "name": "Your App Name",
  "slug": "your-app-slug",
  "scheme": "your-app-scheme",
  "ios": {
    "bundleIdentifier": "com.yourcompany.yourapp"
  },
  "android": {
    "package": "com.yourcompany.yourapp"
  }
}
```

**package.json:**
```json
{
  "name": "your-app-name",
  "version": "1.0.0"
}
```

**.env.example → .env:**
```bash
cp .env.example .env
# Fill in your actual values
```

### 3. Run Your App

```bash
# Start dev server
bun run start

# Press 'w' for web
# Scan QR code with Expo Go app for mobile
```

## 📱 Available Scripts

```bash
# Development
bun run start          # Start Expo dev server
bun run android        # Open on Android
bun run ios            # Open on iOS simulator
bun run web            # Open in web browser

# Testing
bun run test           # Run all tests
bun run test:watch     # Run tests in watch mode
bun run test:coverage  # Generate coverage report

# Code Quality
bun run lint           # Run ESLint
bun run lint:fix       # Auto-fix ESLint issues
bun run format         # Format code with Prettier
bun run type-check     # Check TypeScript types

# Building & Deployment
eas login              # Login to Expo
eas build:configure    # Configure EAS Build
eas update:configure   # Configure EAS Update
eas build --platform ios --profile preview
eas build --platform android --profile preview
eas update --channel production
```

## 📁 Project Structure

```
mobile-app/
├── app/                           # Routes (Expo Router)
│   ├── _layout.tsx               # Root layout
│   ├── index.tsx                 # Entry point
│   ├── (tabs)/                   # Tab navigation
│   │   ├── _layout.tsx           # Tab configuration
│   │   ├── index.tsx             # Home tab
│   │   ├── explore.tsx           # Explore tab
│   │   └── profile.tsx           # Profile tab
│   └── +not-found.tsx            # 404 screen
│
├── components/                    # Reusable components
│   ├── ui/                       # Generic UI components
│   └── common/                   # App-specific components
│
├── hooks/                         # Custom React hooks
├── constants/                     # App constants
├── __tests__/                     # Test files
│   ├── components/
│   └── hooks/
│
├── assets/                        # Images, fonts, etc.
│
├── Configuration Files
├── app.json                       # Expo config
├── eas.json                       # EAS Build/Update
├── package.json                   # Dependencies
├── tsconfig.json                 # TypeScript
├── babel.config.js               # Babel
├── metro.config.js               # Metro bundler
├── jest.config.js                # Jest
├── eslint.config.js              # ESLint
├── .prettierrc                   # Prettier
├── tailwind.config.js            # Tailwind (optional)
└── .env.example                  # Environment variables
```

## 🎨 Styling Options

### Option 1: React Native StyleSheet (Current)
```tsx
const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
  },
});
```

### Option 2: Enable NativeWind (Tailwind CSS)
1. Uncomment in `app/_layout.tsx`:
   ```tsx
   import '../global.css';
   ```

2. Update components to use `className`:
   ```tsx
   <View className="flex-1 justify-center items-center">
   ```

**Note**: NativeWind CSS bundling is currently disabled for compatibility. Re-enable when needed.

## 🧪 Testing

### Run Tests
```bash
bun run test
```

### Write Tests
```tsx
// __tests__/components/MyComponent.test.tsx
import { render, screen } from '@testing-library/react-native';
import MyComponent from '@/components/MyComponent';

describe('MyComponent', () => {
  it('renders correctly', () => {
    render(<MyComponent />);
    expect(screen.getByText('Hello')).toBeTruthy();
  });
});
```

## 🚢 Deployment

### First-Time Setup
```bash
# Login to Expo
eas login

# Initialize EAS
eas build:configure
eas update:configure

# Update app.json with your bundle IDs
```

### Build Apps
```bash
# Development build (for testing)
eas build --platform android --profile development
eas build --platform ios --profile development

# Preview build (internal testing)
eas build --platform android --profile preview
eas build --platform ios --profile preview

# Production build (app stores)
eas build --platform all --profile production
```

### OTA Updates
```bash
# Publish update
eas update --channel preview --message "Bug fixes"
eas update --channel production --message "New features"
```

### Submit to Stores
```bash
eas submit --platform ios
eas submit --platform android
```

## 🔧 Customization Guide

### Adding New Screens
```bash
# Create new tab
app/(tabs)/new-tab.tsx

# Create stack screen in tab
app/(tabs)/home/details.tsx

# Create modal
app/modal.tsx
```

### Adding Icons
```bash
npx expo install @expo/vector-icons

# Use in tabs
import { Ionicons } from '@expo/vector-icons';
<Ionicons name="home" size={24} color={color} />
```

### Adding Navigation
```tsx
import { router } from 'expo-router';

// Navigate
router.push('/profile');
router.back();

// With params
router.push({ pathname: '/details', params: { id: '123' } });
```

### Path Aliases
Configured in `tsconfig.json` and `babel.config.js`:
```tsx
import Button from '@/components/ui/Button';
import { useAuth } from '@/hooks/useAuth';
import { COLORS } from '@/constants/Colors';
```

## 📚 Learn More

- [Expo Documentation](https://docs.expo.dev/)
- [Expo Router](https://docs.expo.dev/router/introduction/)
- [EAS Build](https://docs.expo.dev/build/introduction/)
- [EAS Update](https://docs.expo.dev/eas-update/introduction/)
- [React Native](https://reactnative.dev/)

## 🐛 Troubleshooting

### Clear Cache
```bash
npx expo start --clear
```

### Reset Dependencies
```bash
rm -rf node_modules bun.lock
bun install
```

### TypeScript Errors
```bash
bun run type-check
```

### Port Already in Use
```bash
lsof -ti:8081 | xargs kill -9
```

## 📝 License

MIT - Use this template for any project!

## 🎉 Credits

Built with [Claude Code](https://claude.com/claude-code) - AI pair programming assistant.

---

**Ready to build your next mobile app?** Start by customizing `app.json` and `package.json` with your app details!
