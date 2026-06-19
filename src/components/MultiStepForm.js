import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const MultiStepForm = () => {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [formData, setFormData] = useState({
    age: '',
    gender: '',
    weight: '',
    height: '',
    goal: '',
    preferences: [],
    restrictions: '',
  });

  const steps = [
    { id: 1, title: 'Biological Profile' },
    { id: 2, title: 'Fitness Aspiration' },
    { id: 3, title: 'Preferences & Allergies' },
  ];

  const goals = [
    {
      value: 'loss',
      label: 'Weight Loss',
      description: 'Burn fat and improve metabolism',
      icon: '✈️',
    },
    {
      value: 'muscle',
      label: 'Muscle Gain',
      description: 'Build lean mass and strength',
      icon: '💪',
    },
    {
      value: 'maintenance',
      label: 'Maintenance',
      description: 'Optimize health and longevity',
      icon: '⚖️',
    },
  ];

  const dietaryOptions = ['Vegan', 'Keto', 'Paleo', 'Vegetarian'];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleNext = () => {
    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handlePrev = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    sessionStorage.setItem('dietFormData', JSON.stringify(formData));
    navigate('/results', { state: formData });
  };

  const progress = ((currentStep + 1) / steps.length) * 100;

  return (
    <section className="py-xl bg-surface-container-low" id="planner">
      <div className="max-w-3xl mx-auto px-gutter">
        <div className="text-center mb-xl">
          <h2 className="font-headline-lg text-headline-lg text-on-surface mb-sm">
            Let's Build Your Blueprint
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Answer a few questions so our AI can calculate your precise caloric and nutrient needs.
          </p>
        </div>

        <div className="glass-card rounded-3xl p-lg shadow-sm border border-outline-variant relative overflow-hidden">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1 bg-surface-container-high">
            <div
              className="h-full bg-primary transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          <form onSubmit={handleSubmit} className="pt-4">
            {/* Step 1: Biological Profile */}
            {currentStep === 0 && (
              <div className="animate-fadeIn">
                <div className="flex items-center gap-md mb-lg">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold">
                    1
                  </div>
                  <h3 className="font-headline-md text-headline-md">Biological Profile</h3>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-lg">
                  <div className="space-y-sm">
                    <label className="font-label-caps text-label-caps text-on-surface-variant">
                      AGE (YEARS)
                    </label>
                    <input
                      type="number"
                      name="age"
                      value={formData.age}
                      onChange={handleInputChange}
                      placeholder="e.g. 28"
                      className="w-full p-md rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      required
                    />
                  </div>

                  <div className="space-y-sm">
                    <label className="font-label-caps text-label-caps text-on-surface-variant">
                      GENDER
                    </label>
                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleInputChange}
                      className="w-full p-md rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      required
                    >
                      <option value="">Select Gender</option>
                      <option value="male">Male</option>
                      <option value="female">Female</option>
                      <option value="other">Other / Prefer not to say</option>
                    </select>
                  </div>

                  <div className="space-y-sm">
                    <label className="font-label-caps text-label-caps text-on-surface-variant">
                      WEIGHT (KG)
                    </label>
                    <input
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleInputChange}
                      placeholder="e.g. 75"
                      className="w-full p-md rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      required
                    />
                  </div>

                  <div className="space-y-sm">
                    <label className="font-label-caps text-label-caps text-on-surface-variant">
                      HEIGHT (CM)
                    </label>
                    <input
                      type="number"
                      name="height"
                      value={formData.height}
                      onChange={handleInputChange}
                      placeholder="e.g. 180"
                      className="w-full p-md rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Goal */}
            {currentStep === 1 && (
              <div className="animate-fadeIn">
                <div className="flex items-center gap-md mb-lg">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold">
                    2
                  </div>
                  <h3 className="font-headline-md text-headline-md">Fitness Aspiration</h3>
                </div>

                <div className="grid grid-cols-1 gap-md">
                  {goals.map(goal => (
                    <label key={goal.value} className="group cursor-pointer">
                      <input
                        type="radio"
                        name="goal"
                        value={goal.value}
                        checked={formData.goal === goal.value}
                        onChange={handleInputChange}
                        className="hidden peer"
                      />
                      <div className="flex items-center justify-between p-lg rounded-2xl border-2 border-outline-variant peer-checked:border-primary peer-checked:bg-primary-fixed/20 transition-all">
                        <div className="flex items-center gap-md">
                          <span className="text-primary text-3xl">{goal.icon}</span>
                          <div>
                            <p className="font-headline-md text-headline-md leading-tight">{goal.label}</p>
                            <p className="font-body-md text-body-md text-on-surface-variant">
                              {goal.description}
                            </p>
                          </div>
                        </div>
                        <span className={`text-primary transition-all ${formData.goal === goal.value ? 'opacity-100' : 'opacity-0'}`}>
                          ✓
                        </span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>
            )}

            {/* Step 3: Preferences & Allergies */}
            {currentStep === 2 && (
              <div className="animate-fadeIn">
                <div className="flex items-center gap-md mb-lg">
                  <div className="w-10 h-10 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center font-bold">
                    3
                  </div>
                  <h3 className="font-headline-md text-headline-md">Preferences & Allergies</h3>
                </div>

                <div className="space-y-lg">
                  <div className="space-y-sm">
                    <label className="font-label-caps text-label-caps text-on-surface-variant">
                      DIETARY PREFERENCE
                    </label>
                    <div className="flex flex-wrap gap-sm">
                      {dietaryOptions.map(option => (
                        <label key={option} className="cursor-pointer">
                          <input
                            type="checkbox"
                            className="hidden peer"
                          />
                          <span className="px-md py-sm rounded-full border-2 border-outline-variant peer-checked:border-primary peer-checked:bg-primary text-on-surface peer-checked:text-on-primary transition-all inline-block font-label-caps text-label-caps">
                            {option}
                          </span>
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-sm">
                    <label className="font-label-caps text-label-caps text-on-surface-variant">
                      ALLERGIES & RESTRICTIONS
                    </label>
                    <textarea
                      name="restrictions"
                      value={formData.restrictions}
                      onChange={handleInputChange}
                      placeholder="e.g. Peanuts, Gluten-free, No Shellfish..."
                      rows="3"
                      className="w-full p-md rounded-xl border border-outline-variant focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all"
                    ></textarea>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between mt-xl">
              <button
                type="button"
                onClick={handlePrev}
                className={`${
                  currentStep === 0 ? 'hidden' : 'flex'
                } text-on-surface-variant font-headline-md text-headline-md items-center gap-2 px-md py-sm rounded-xl hover:bg-surface-container-high transition-all active:scale-95`}
              >
                ← Back
              </button>

              <div className="flex-grow"></div>

              {currentStep < steps.length - 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  className="bg-primary text-on-primary px-xl py-md rounded-xl font-headline-md text-headline-md hover:opacity-90 active:scale-95 transition-all shadow-md flex items-center gap-2"
                >
                  Next Step
                  <span>→</span>
                </button>
              ) : (
                <button
                  type="submit"
                  className="bg-primary text-on-primary px-xl py-md rounded-xl font-headline-md text-headline-md hover:opacity-90 active:scale-95 transition-all shadow-md"
                >
                  Generate My Plan
                </button>
              )}
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default MultiStepForm;
