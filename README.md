# AllRounder - Business Directory App

A comprehensive React Native business registration and directory application built with Expo Router.

## Features

### 🏢 Business Registration
- Complete business profile creation
- Category and subcategory selection
- Contact information management
- Address details with city, state, and PIN code
- Business description

### 🔍 Search & Discovery
- Search businesses by name or category
- Filter by business categories
- View detailed business information
- Contact businesses directly
- Rating system

### 👤 Profile Management
- View and edit business profile
- Update contact information
- Manage business details
- Profile photo support

### ⚙️ Settings
- **Notifications**
  - Push notifications
  - Email notifications
- **Privacy**
  - Public profile visibility
  - Phone number visibility
  - Email visibility
- **App Settings**
  - Location services
  - Dark mode support
- **Data Management**
  - Clear cache
  - Account management

## Tech Stack

- **Framework**: React Native with Expo
- **Navigation**: Expo Router with Drawer Navigation
- **UI**: React Native components with custom theming
- **Icons**: Material Icons (Android/Web) with SF Symbols mapping
- **TypeScript**: Full type safety

## Project Structure

```
app/
├── (tabs)/
│   ├── _layout.tsx      # Drawer navigation layout
│   ├── index.tsx        # Home screen
│   ├── explore.tsx      # Search businesses
│   ├── register.tsx     # Register business
│   ├── profile.tsx      # User profile
│   └── settings.tsx     # App settings
└── _layout.tsx          # Root layout

components/
├── ui/
│   └── icon-symbol.tsx  # Icon component
├── themed-text.tsx      # Themed text component
└── themed-view.tsx      # Themed view component

constants/
└── theme.ts             # Theme configuration
```

## Navigation

The app uses a **Drawer Navigation** (sidebar) with the following routes:

1. **Home** - Dashboard with quick actions and popular categories
2. **Search Businesses** - Browse and search business directory
3. **Register Business** - Create new business profile
4. **My Profile** - View and edit your business profile
5. **Settings** - App configuration and preferences

## Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Expo CLI

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm start
```

3. Run on specific platform:
```bash
npm run android  # Android
npm run ios      # iOS
npm run web      # Web
```

## Business Categories

The app supports multiple business categories:

- **Home Services**: Plumber, Electrician, Carpenter, Painter
- **Automotive**: Mechanic, Car Wash, Tyre Shop
- **Professional Services**: Advocate, Accountant, Consultant
- **Healthcare**: Doctor, Dentist, Physiotherapist

## Features in Detail

### Business Registration Form
- Business name (required)
- Category selection (required)
- Subcategory selection (required)
- Owner name
- Phone number (required)
- Email address
- Complete address with city, state, and PIN code
- Business description

### Search Functionality
- Real-time search
- Category filtering
- Business cards with:
  - Business name
  - Category and subcategory
  - Rating
  - Phone number
  - Address
  - Contact button

### Profile Management
- Editable profile fields
- Avatar with photo upload capability
- View/Edit mode toggle
- Save changes functionality

### Settings Options
- Toggle notifications
- Privacy controls
- Theme preferences
- Data management
- Account actions (logout, delete account)

## Color Scheme

The app supports both light and dark themes with automatic switching based on system preferences.

## Future Enhancements

- [ ] Backend integration with database
- [ ] User authentication
- [ ] Real-time messaging
- [ ] Reviews and ratings
- [ ] Photo gallery for businesses
- [ ] Map integration
- [ ] Advanced search filters
- [ ] Business analytics
- [ ] Push notifications
- [ ] Social media integration

## License

Private - All rights reserved
