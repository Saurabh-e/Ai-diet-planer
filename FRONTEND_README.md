# AI Diet Planner - Frontend Setup Guide

## Project Structure

```
src/
├── App.js                 # Main app with routing
├── App.css                # Global styles with Tailwind
├── index.js               # React entry point
├── index.css              # Base styles
├── pages/
│   ├── LandingPage.js     # Form for diet plan inputs
│   └── ResultsPage.js     # Diet plan results display
└── styles/
    ├── LandingPage.css    # Landing page styles
    └── ResultsPage.css    # Results page styles
```

## Features

### 1. **Landing Page** (`LandingPage.js`)
- Clean, modern form interface
- Collects user information:
  - **Basic Info**: Age, Weight (kg), Height (cm), Gender
  - **Diet Goal**: Weight Loss, Muscle Gain, Maintenance, Endurance
  - **Dietary Preferences**: Vegetarian, Vegan, Keto, Low Carb, High Protein
  - **Dietary Restrictions**: Gluten Free, Lactose Free, Allergies, etc.
- Responsive design for mobile, tablet, and desktop
- Form validation
- Data persistence using sessionStorage

### 2. **Results Page** (`ResultsPage.js`)
- Displays personalized diet plan based on inputs
- **Summary Metrics**:
  - BMI calculation
  - Daily calorie requirements (Harris-Benedict equation)
  - Macro distribution (Protein, Carbs, Fats)
- **7-Day Meal Plan**:
  - Interactive day selector
  - Meal options for each day (Breakfast, Lunch, Snack, Dinner)
  - Calorie and macro information per meal
- **Macronutrient Chart**: Visual representation of macro distribution
- Loading animation while generating plan
- Navigation back to form for new plan

## Setup Instructions

### 1. Install Dependencies

```bash
cd aidietplaner
npm install
```

This will install React Router DOM and other required packages.

### 2. Configure Tailwind CSS

The Tailwind configuration is already set up in `tailwind.config.js`. To generate the CSS:

```bash
npm run build:css
```

**Or**, if you want to watch for changes during development, add this script to `package.json`:

```json
"dev": "concurrently \"npm run build:css -- --watch\" \"react-scripts start\""
```

Then run:
```bash
npm run dev
```

### 3. Start Development Server

```bash
npm start
```

The app will open at `http://localhost:3000`

## How It Works

### Data Flow
1. User fills out the form on the **Landing Page**
2. Form data is submitted and stored in `sessionStorage`
3. User is navigated to **Results Page**
4. `ResultsPage` retrieves the data and generates the diet plan using:
   - **BMI Calculation**: `weight (kg) / (height (m))²`
   - **Calorie Calculation**: Harris-Benedict equation based on gender, age, weight, height
   - **Activity Factor**: 1.55 (moderate activity)
   - **Goal Adjustments**: 
     - Weight Loss: -15% calories
     - Muscle Gain: +10% calories
     - Maintenance: No adjustment
   - **Macronutrient Distribution**: Calculated based on goal

### Customization

**To modify daily calorie calculation**, edit `calculateCalories()` in `ResultsPage.js`

**To add more meal options**, update `generateMealOptions()` in `ResultsPage.js`

**To change colors/styling**, update the CSS files or modify Tailwind config in `tailwind.config.js`

## Responsive Design

- **Mobile**: Full-width layout with single-column forms and cards
- **Tablet**: 2-column grid layouts where appropriate
- **Desktop**: Multi-column grids with wider containers

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements

- [ ] Backend integration for AI-powered meal suggestions
- [ ] User authentication and plan saving
- [ ] PDF export for diet plans
- [ ] Recipe suggestions and links
- [ ] Grocery shopping list generation
- [ ] Progress tracking
- [ ] Water intake recommendations
- [ ] Exercise recommendations
- [ ] Multi-language support

## Troubleshooting

### Styles not loading?
Ensure Tailwind CSS is properly compiled. Delete `src/App.css` if it's causing conflicts and regenerate.

### React Router not working?
Make sure `react-router-dom` is installed: `npm install react-router-dom`

### Form data not persisting?
Check browser console for errors and ensure sessionStorage is enabled.

---

**Note**: The meal generation is currently simulated. Connect to a backend API for real AI-powered diet plan generation.
