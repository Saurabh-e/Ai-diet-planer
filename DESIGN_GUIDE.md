# NutriMind AI - Frontend Implementation

## 🎨 Design System

This frontend implements a professional design for NutriMind AI - a personalized nutrition planning application. The design uses a comprehensive Material Design 3-inspired color system with custom spacing and typography.

### Color Palette
- **Primary**: #0f5238 (Forest Green)
- **Secondary**: #005fad (Ocean Blue)
- **Tertiary**: #693d00 (Earth Brown)
- **Error**: #ba1a1a (Red)
- **Backgrounds**: Light surface colors with container variants

### Typography
- **Display Large**: Manrope 48px, 800 weight
- **Headline MD**: Manrope 24px, 600 weight
- **Body MD**: Inter 16px, 400 weight
- **Label Caps**: JetBrains Mono 12px, 500 weight (uppercase)

## 📁 Component Structure

```
src/
├── components/
│   ├── Header.js              # Top navigation bar
│   ├── HeroSection.js         # Hero with CTA and image
│   ├── MultiStepForm.js       # 3-step questionnaire form
│   ├── ValueGrid.js           # 3-card feature showcase
│   ├── BottomNav.js           # Mobile bottom navigation
│   └── Footer.js              # Footer with links
├── pages/
│   ├── LandingPage.js         # Main landing page
│   └── ResultsPage.js         # Diet plan results display
├── App.js                     # Main app component with routing
├── App.css                    # Global styles with Tailwind imports
└── index.js                   # React entry point
```

## 🎯 Multi-Step Form

The form is divided into 3 steps with a visual progress bar:

### Step 1: Biological Profile
- Age (years)
- Gender (Male / Female / Other)
- Weight (kg)
- Height (cm)

### Step 2: Fitness Aspiration
- Weight Loss (burn fat & improve metabolism)
- Muscle Gain (build lean mass & strength)
- Maintenance (optimize health & longevity)

### Step 3: Preferences & Allergies
- Dietary preferences: Vegan, Keto, Paleo, Vegetarian
- Allergies & Restrictions (text area)

## 🚀 Getting Started

### Install Dependencies
```bash
cd aidietplaner
npm install
```

### Start Development Server
```bash
npm start
```

The app will open at `http://localhost:3000`

### Build for Production
```bash
npm run build
```

## 🎨 Tailwind Configuration

The project uses an extended Tailwind config with:
- Custom color tokens matching the Material Design 3 palette
- Custom spacing scale (xs, sm, md, lg, xl)
- Custom font families (Inter, Manrope, JetBrains Mono)
- Custom font sizes with complete style definitions

See `tailwind.config.js` for complete configuration.

## 📱 Responsive Design

- **Mobile-first approach** with breakpoint `md:`
- **Mobile-specific elements**: BottomNav hides on desktop, Header nav shows on desktop
- **Flexible grid layouts**: Auto-fit columns with minimum sizes
- **Touch-friendly**: Adequate spacing and tap targets for mobile

## 🔄 Form State Management

The MultiStepForm component manages state with:
- `currentStep`: Tracks which step user is on (0-2)
- `formData`: Stores all form inputs
- Progress bar updates dynamically
- Navigation buttons show/hide based on step

Data is stored in `sessionStorage` when submitted and passed to results page.

## 🎯 Routing

- **`/`**: Landing page with hero and multi-step form
- **`/results`**: Results page showing generated diet plan

Uses React Router v6 for client-side navigation.

## 🎨 CSS Features

### Custom Classes
- `.glass-card`: Frosted glass effect with backdrop blur
- `.animate-fadeIn`: Smooth fade-in animation for form steps
- `.animate-bounce-slow`: Slow bounce animation for floating card

### Global Styles
- Smooth scroll behavior
- Custom select dropdown styling
- Material symbols icon support (emoji fallback)

## 📱 Browser Support

- Chrome/Edge (latest)
- Firefox (latest)
- Safari (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Environment Variables

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENVIRONMENT=development
REACT_APP_API_TIMEOUT=30000
REACT_APP_API_KEY=your_api_key_here
```

## 🔌 API Integration

Currently, the results page generates placeholder meal plans. To integrate with your backend:

1. Update `ResultsPage.js` `generateDietPlan()` function
2. Replace the simulated data with actual API calls
3. Use `process.env.REACT_APP_API_URL` for the endpoint
4. Handle loading and error states

## 🚀 Performance Optimizations

- Lazy component loading with React Router
- CSS-in-JS with Tailwind for minimal bundle size
- Image lazy loading on results page
- Smooth animations using CSS transitions

## 📝 Future Enhancements

- [ ] Dark mode toggle
- [ ] User authentication
- [ ] Save/load meal plans
- [ ] Recipe integration
- [ ] Grocery list generation
- [ ] Progress tracking dashboard
- [ ] Nutrition analytics

## 🐛 Troubleshooting

**Fonts not loading?**
- Check Google Fonts CDN in `public/index.html`
- Verify `.env` file is not causing issues

**Tailwind styles not applying?**
- Ensure `content` path is correct in `tailwind.config.js`
- Check if `App.css` imports Tailwind directives
- Restart dev server after config changes

**Form state not persisting?**
- Check browser console for errors
- Verify `sessionStorage` is enabled
- Check that localStorage isn't disabled

---

**Built with React + Tailwind CSS + React Router**
