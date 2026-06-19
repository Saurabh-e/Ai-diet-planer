import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import '../styles/ResultsPage.css';

const ResultsPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [dietPlan, setDietPlan] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState(null);
  const [activeDay, setActiveDay] = useState(1);

  const generateDietPlan = useCallback((data) => {
    // Simulate API call - Replace with actual backend call
    setTimeout(() => {
      const plan = {
        summary: {
          bmi: (data.weight / ((data.height / 100) ** 2)).toFixed(1),
          dailyCalories: calculateCalories(data),
          macros: calculateMacros(data),
          goal: data.goal,
        },
        days: generateWeekPlan(data),
      };
      setDietPlan(plan);
      setLoading(false);
    }, 1500);
  }, []);

  useEffect(() => {
    // Get form data from location state or sessionStorage
    let data = location.state;
    if (!data) {
      const stored = sessionStorage.getItem('dietFormData');
      data = stored ? JSON.parse(stored) : null;
    }

    if (!data) {
      navigate('/');
      return;
    }

    setFormData(data);
    generateDietPlan(data);
  }, [location.state, navigate, generateDietPlan]);

  const calculateCalories = (data) => {
    // Harris-Benedict equation
    let bmr;
    if (data.gender === 'male') {
      bmr = 88.362 + 13.397 * data.weight + 4.799 * data.height - 5.677 * data.age;
    } else {
      bmr = 447.593 + 9.247 * data.weight + 3.098 * data.height - 4.33 * data.age;
    }

    // Apply activity factor and goal adjustment
    let tdee = bmr * 1.55; // Assuming moderate activity
    
    if (data.goal === 'weight_loss') {
      tdee *= 0.85; // 15% deficit
    } else if (data.goal === 'muscle_gain') {
      tdee *= 1.1; // 10% surplus
    }

    return Math.round(tdee);
  };

  const calculateMacros = (data) => {
    const calories = calculateCalories(data);
    let proteinRatio = 0.3;
    let carbRatio = 0.45;
    let fatRatio = 0.25;

    if (data.goal === 'muscle_gain') {
      proteinRatio = 0.35;
      carbRatio = 0.45;
      fatRatio = 0.2;
    } else if (data.goal === 'weight_loss') {
      proteinRatio = 0.35;
      carbRatio = 0.4;
      fatRatio = 0.25;
    }

    return {
      protein: Math.round((calories * proteinRatio) / 4),
      carbs: Math.round((calories * carbRatio) / 4),
      fats: Math.round((calories * fatRatio) / 9),
    };
  };

  const generateWeekPlan = (data) => {
    const meals = [
      {
        name: 'Breakfast',
        options: generateMealOptions('breakfast', data),
      },
      {
        name: 'Lunch',
        options: generateMealOptions('lunch', data),
      },
      {
        name: 'Snack',
        options: generateMealOptions('snack', data),
      },
      {
        name: 'Dinner',
        options: generateMealOptions('dinner', data),
      },
    ];

    const daysOfWeek = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    return daysOfWeek.map((day, index) => ({
      day,
      dayNumber: index + 1,
      meals: meals,
    }));
  };

  const generateMealOptions = (mealType, data) => {
    const baseOptions = {
      breakfast: [
        { name: 'Oatmeal with Berries', cals: 350, protein: 12, carbs: 55, fats: 8 },
        { name: 'Egg White Omelet with Veggies', cals: 300, protein: 20, carbs: 15, fats: 12 },
        { name: 'Greek Yogurt Parfait', cals: 320, protein: 18, carbs: 45, fats: 7 },
      ],
      lunch: [
        { name: 'Grilled Chicken Breast with Rice', cals: 550, protein: 45, carbs: 60, fats: 12 },
        { name: 'Turkey Wrap with Vegetables', cals: 480, protein: 35, carbs: 50, fats: 15 },
        { name: 'Tuna Salad with Quinoa', cals: 520, protein: 40, carbs: 55, fats: 14 },
      ],
      snack: [
        { name: 'Apple with Almond Butter', cals: 200, protein: 8, carbs: 25, fats: 9 },
        { name: 'Protein Bar', cals: 220, protein: 20, carbs: 22, fats: 6 },
        { name: 'Mixed Nuts', cals: 180, protein: 6, carbs: 10, fats: 14 },
      ],
      dinner: [
        { name: 'Grilled Salmon with Sweet Potato', cals: 600, protein: 40, carbs: 65, fats: 18 },
        { name: 'Lean Beef with Broccoli', cals: 580, protein: 45, carbs: 50, fats: 16 },
        { name: 'Baked Tilapia with Vegetables', cals: 520, protein: 42, carbs: 48, fats: 12 },
      ],
    };

    return baseOptions[mealType] || [];
  };

  if (loading) {
    return (
      <div className="results-loading">
        <div className="spinner"></div>
        <p>Generating your personalized diet plan...</p>
      </div>
    );
  }

  if (!dietPlan || !formData) {
    return (
      <div className="results-container">
        <p>Error loading diet plan. Please try again.</p>
      </div>
    );
  }

  const currentDayPlan = dietPlan.days[activeDay - 1];

  return (
    <div className="results-container">
      {/* Header */}
      <div className="results-header">
        <h1>Your Personalized Diet Plan</h1>
        <button onClick={() => navigate('/')} className="btn-secondary">
          ← Back to Form
        </button>
      </div>

      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="card summary-card">
          <h3>BMI</h3>
          <p className="card-value">{dietPlan.summary.bmi}</p>
          <p className="card-label">Body Mass Index</p>
        </div>
        <div className="card summary-card">
          <h3>Daily Calories</h3>
          <p className="card-value">{dietPlan.summary.dailyCalories}</p>
          <p className="card-label">kcal</p>
        </div>
        <div className="card summary-card">
          <h3>Protein</h3>
          <p className="card-value">{dietPlan.summary.macros.protein}g</p>
          <p className="card-label">Daily Target</p>
        </div>
        <div className="card summary-card">
          <h3>Carbs</h3>
          <p className="card-value">{dietPlan.summary.macros.carbs}g</p>
          <p className="card-label">Daily Target</p>
        </div>
        <div className="card summary-card">
          <h3>Fats</h3>
          <p className="card-value">{dietPlan.summary.macros.fats}g</p>
          <p className="card-label">Daily Target</p>
        </div>
      </div>

      {/* Day Selection */}
      <div className="day-selector">
        <h2>Weekly Plan</h2>
        <div className="day-buttons">
          {dietPlan.days.map((day) => (
            <button
              key={day.dayNumber}
              onClick={() => setActiveDay(day.dayNumber)}
              className={`day-btn ${activeDay === day.dayNumber ? 'active' : ''}`}
            >
              {day.day.substring(0, 3)}
            </button>
          ))}
        </div>
      </div>

      {/* Meals for Selected Day */}
      <div className="meals-section">
        <h2>{currentDayPlan.day}'s Meals</h2>
        <div className="meals-grid">
          {currentDayPlan.meals.map((meal, index) => (
            <div key={index} className="card meal-card">
              <h3>{meal.name}</h3>
              <div className="meal-options">
                {meal.options.map((option, optIndex) => (
                  <div key={optIndex} className="meal-option">
                    <h4>{option.name}</h4>
                    <div className="meal-macros">
                      <span>🔥 {option.cals} kcal</span>
                      <span>💪 {option.protein}g P</span>
                      <span>🌾 {option.carbs}g C</span>
                      <span>🧈 {option.fats}g F</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Macro Chart */}
      <div className="card macro-chart">
        <h3>Macronutrient Distribution</h3>
        <div className="macro-bars">
          <div className="macro-bar">
            <div className="bar-label">Protein</div>
            <div className="bar-container">
              <div
                className="bar-fill protein-bar"
                style={{
                  width: `${(dietPlan.summary.macros.protein / (dietPlan.summary.macros.protein + dietPlan.summary.macros.carbs + dietPlan.summary.macros.fats)) * 100}%`,
                }}
              ></div>
            </div>
            <div className="bar-value">{dietPlan.summary.macros.protein}g</div>
          </div>
          <div className="macro-bar">
            <div className="bar-label">Carbs</div>
            <div className="bar-container">
              <div
                className="bar-fill carbs-bar"
                style={{
                  width: `${(dietPlan.summary.macros.carbs / (dietPlan.summary.macros.protein + dietPlan.summary.macros.carbs + dietPlan.summary.macros.fats)) * 100}%`,
                }}
              ></div>
            </div>
            <div className="bar-value">{dietPlan.summary.macros.carbs}g</div>
          </div>
          <div className="macro-bar">
            <div className="bar-label">Fats</div>
            <div className="bar-container">
              <div
                className="bar-fill fats-bar"
                style={{
                  width: `${(dietPlan.summary.macros.fats / (dietPlan.summary.macros.protein + dietPlan.summary.macros.carbs + dietPlan.summary.macros.fats)) * 100}%`,
                }}
              ></div>
            </div>
            <div className="bar-value">{dietPlan.summary.macros.fats}g</div>
          </div>
        </div>
      </div>

      {/* Download Section */}
      <div className="actions">
        <button onClick={() => navigate('/')} className="btn-primary">
          Create New Plan
        </button>
      </div>
    </div>
  );
};

export default ResultsPage;
