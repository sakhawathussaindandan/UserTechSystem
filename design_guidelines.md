# Service Marketplace Mobile App - Design Guidelines

## Project Overview
A service marketplace mobile application connecting users with technicians, featuring Google Maps integration, real-time tracking, and dynamic service booking.

## Brand Identity

### Color Palette
- **Primary Orange**: #FF6A00 (used for CTAs, active states, highlights)
- **Primary Black**: #000000 (used for backgrounds, text, navigation)
- **White**: #FFFFFF (for text on dark backgrounds, cards)
- **Gray Scale**: 
  - Light Gray: #F5F5F5 (backgrounds, dividers)
  - Medium Gray: #808080 (secondary text, icons)
  - Dark Gray: #333333 (alternative to pure black)

### Typography
- **Headers**: Bold, 24-32px for screen titles
- **Body Text**: Regular, 16px for main content
- **Secondary Text**: Medium, 14px for labels and captions
- **Buttons**: Semibold, 16px for all CTAs

## Architecture Decisions

### Authentication
**Required** - Multi-role system with:
- Email/password authentication
- Social login (Google Sign-In preferred)
- JWT token-based session management
- Role-based access (User, Technician, Admin)

**Auth Screens:**
- Welcome/Onboarding (3-slide introduction to service marketplace)
- Login with email/password and social options
- Registration with user details
- Profile completion (add location, phone)

### Navigation Structure
**Tab Navigation** (5 tabs):
1. **Home** - Service categories grid
2. **Bookings** - Active and past bookings
3. **Book** (Center FAB) - Core booking action
4. **Notifications** - Job updates and alerts
5. **Profile** - User settings and history

**Navigation Flow:**
- Home → Category → Service Details → Booking Flow → Confirmation
- Bookings → Job Details → Track Technician → Rate & Review
- Profile → Edit Profile / Payment Methods / Settings

## Screen Specifications

### 1. Home Screen
**Purpose:** Browse and select service categories

**Layout:**
- Header: Transparent with location selector (left) and notifications icon (right)
- Search bar: Fixed below header with orange accent on focus
- Content: Scrollable grid (2 columns) of service category cards
- Safe Area: Top inset = headerHeight + Spacing.xl, Bottom = tabBarHeight + Spacing.xl

**Components:**
- Location dropdown with map pin icon
- Service category cards with icon, name, and "Book Now" overlay on tap
- Search input with orange border on focus

### 2. Service Booking Flow
**Purpose:** Complete service request with date, time, and location

**Layout:**
- Multi-step form with progress indicator (orange filled circles)
- Header: Non-transparent black with back button and step title
- Form sections: Service selection, Date/Time picker, Location map, Payment method
- Submit button: Fixed at bottom, orange background with white text
- Safe Area: Bottom = insets.bottom + Spacing.xl (no tab bar during flow)

**Components:**
- Calendar date picker (orange highlights)
- Time slot selector (grid of time buttons)
- Google Maps view with draggable pin and "Confirm Location" button
- Payment method radio buttons (Cash/Card)
- Price summary card with breakdown

### 3. Google Maps Location Selector
**Purpose:** Select service location with pin placement

**Layout:**
- Full-screen map view
- Floating search bar at top with address autocomplete
- Center pin marker (orange color)
- Bottom sheet with "Confirm Location" button (orange)
- "Use Current Location" FAB in bottom-right corner

**Components:**
- Google Maps SDK integration
- Auto-detect location button with GPS icon
- Address search with autocomplete dropdown
- Confirmation button showing selected address

### 4. Active Booking / Tracking Screen
**Purpose:** Track technician location and job status

**Layout:**
- Header: Transparent with back button and "Cancel Booking" (right)
- Map view showing user location (blue) and technician location (orange)
- Bottom drawer with technician details, ETA, and status
- Safe Area: Top = headerHeight + Spacing.xl

**Components:**
- Real-time map with route polyline (orange)
- Status pills: "On the way", "Arrived", "In Progress" (orange background)
- Technician card: Photo, name, rating, phone/chat buttons
- "Navigate via Google Maps" button for technician
- Timeline showing booking progress

### 5. Booking History
**Purpose:** View past and active service requests

**Layout:**
- Header: Non-transparent black with "My Bookings" title
- Tab selector: "Active" / "Completed" (orange underline for active)
- List of booking cards (scrollable)
- Safe Area: Top = Spacing.xl, Bottom = tabBarHeight + Spacing.xl

**Components:**
- Booking cards with service icon, date, status, and price
- Status badges with color coding
- "Rebook" and "Rate" action buttons (orange)

### 6. Rating & Review Screen
**Purpose:** Submit feedback for completed service

**Layout:**
- Modal presentation
- Header: "Rate Your Service" with close button
- Star rating component (orange stars)
- Text area for written review
- Submit button at bottom (orange)

**Components:**
- 5-star tap selector (orange filled, gray outline)
- Multi-line text input for comments
- Optional photo upload grid
- Submit button with confirmation toast

### 7. Profile Screen
**Purpose:** Manage account and app settings

**Layout:**
- Header: Transparent with "Profile" title
- User info card: Avatar, name, phone, edit button
- Scrollable list of settings sections
- Safe Area: Top = headerHeight + Spacing.xl, Bottom = tabBarHeight + Spacing.xl

**Components:**
- Circular avatar with orange border
- Settings list items with chevron icons
- Sections: Payment Methods, Addresses, Notifications, Support, Logout
- "Delete Account" nested under Account Settings (red text)

### 8. Notifications Screen
**Purpose:** View booking updates and alerts

**Layout:**
- Header: Non-transparent black with "Notifications" title
- List of notification cards (grouped by date)
- Safe Area: Top = Spacing.xl, Bottom = tabBarHeight + Spacing.xl

**Components:**
- Notification cards with icon, message, timestamp
- Unread indicator (orange dot)
- Tap to navigate to relevant booking

## Design System

### Component Specifications

**Buttons:**
- Primary: Orange background, white text, 48px height, 8px border radius
- Secondary: White background, orange border, orange text
- Floating Action Button: 56px circle, orange, white icon, subtle shadow (shadowOffset: {width: 0, height: 2}, shadowOpacity: 0.10, shadowRadius: 2)

**Cards:**
- Background: White on light theme, dark gray on dark sections
- Border radius: 12px
- Padding: 16px
- Shadow: elevation 2 for Android, subtle iOS shadow

**Forms:**
- Input height: 48px
- Border radius: 8px
- Border color: Light gray (default), Orange (focus)
- Label: Above input, medium gray, 14px

**Icons:**
- Use Feather icons from @expo/vector-icons
- Standard size: 24px
- Color: Black (default), Orange (active/selected)

**Lists:**
- Item height: 72px minimum
- Dividers: 1px light gray line
- Swipe actions: Orange background for primary action

### Visual Feedback
- All touchable elements: 0.7 opacity on press
- Orange ripple effect on Android
- Haptic feedback on important actions (booking confirmation, rating)

### Accessibility
- Minimum touch target: 44x44px
- Color contrast ratio: 4.5:1 for text
- Support for dynamic font sizing
- Screen reader labels for all interactive elements

## Critical Assets

**Service Category Icons:**
- Generate 8-12 minimalist category icons in orange and black
- Examples: Plumbing (wrench), Electrical (lightning bolt), Cleaning (broom), AC Repair (snowflake)
- Style: Line icons, 64x64px, transparent background

**Onboarding Illustrations:**
- 3 illustrations explaining: Browse Services → Book & Track → Rate Experience
- Style: Flat design with orange and black color scheme

**Empty States:**
- No bookings illustration
- No notifications illustration
- Style: Minimal, orange accent elements

**User Avatar Placeholders:**
- 5 geometric avatar patterns with orange/black color variations
- Circular, 120x120px

All assets must maintain the orange and black theme with minimal additional colors.