
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { generateWeeklyMealPlan } from '../services/geminiService';
import { Recipe } from '../types';
import { Link } from 'react-router-dom';
import { useRecipes } from '../contexts/RecipeContext';

type MealPlan = Record<string, Recipe[]>;

// Helper to format date to "YYYY-MM-DD"
const formatDateKey = (date: Date): string => {
    const year = date.getFullYear();
    const month = (date.getMonth() + 1).toString().padStart(2, '0');
    const day = date.getDate().toString().padStart(2, '0');
    return `${year}-${month}-${day}`;
};

// Helper function to get dates for the next week starting from the upcoming Monday
const getNextWeekDates = (): Date[] => {
    const dates: Date[] = [];
    const today = new Date();
    const currentDay = today.getDay(); // Sunday - 0, Monday - 1, ...
    const daysUntilMonday = (currentDay === 0) ? 1 : (8 - currentDay);
    const nextMonday = new Date(today);
    nextMonday.setDate(today.getDate() + daysUntilMonday);
    nextMonday.setHours(0, 0, 0, 0);

    for (let i = 0; i < 7; i++) {
        const date = new Date(nextMonday);
        date.setDate(nextMonday.getDate() + i);
        dates.push(date);
    }
    return dates;
};


const MealPlanner: React.FC = () => {
  const { user, updateUser } = useAuth();
  const { recipes } = useRecipes();
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saveSuccess, setSaveSuccess] = useState(false);

  const handleGeneratePlan = async () => {
    if (!user) return;
    setIsLoading(true);
    setError(null);
    setMealPlan(null);
    setSaveSuccess(false);
    try {
      const plan = await generateWeeklyMealPlan(user.preferences, recipes);
      if (plan) {
        setMealPlan(plan);
        const weekDates = getNextWeekDates();
        const englishDays = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        
        const newMealPlanEntries: Record<string, Recipe[]> = {};
        
        weekDates.forEach((date, index) => {
            const dayName = englishDays[index];
            const recipesForDay = plan[dayName];
            if (recipesForDay && recipesForDay.length > 0) {
                const dateKey = formatDateKey(date);
                newMealPlanEntries[dateKey] = recipesForDay;
            }
        });
        
        const updatedUser = {
            ...user,
            mealPlans: {
                ...(user.mealPlans || {}),
                ...newMealPlanEntries
            }
        };
        updateUser(updatedUser);
        setSaveSuccess(true);
      } else {
        setError('Gagal membuat rencana makan. Coba lagi nanti.');
      }
    } catch (err) {
      setError('Terjadi kesalahan. Periksa koneksi Anda.');
    } finally {
      setIsLoading(false);
    }
  };

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
  const daysIndonesian = ["Senin", "Selasa", "Rabu", "Kamis", "Jumat", "Sabtu", "Minggu"];


  return (
    <div className="space-y-8">
      <div className="text-center p-6 bg-white dark:bg-gray-800 rounded-lg shadow-md">
        <h1 className="text-3xl font-bold mb-2">Rencana Makan Mingguan</h1>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Dapatkan rencana makan otomatis selama seminggu berdasarkan preferensi Anda.
        </p>
        <button
          onClick={handleGeneratePlan}
          disabled={isLoading}
          className="bg-primary text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary-600 transition-transform transform hover:scale-105 disabled:bg-primary-300 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Membuat Rencana...' : 'Buat Rencana Makan Saya'}
        </button>
        {error && <p className="text-red-500 mt-4">{error}</p>}
        {saveSuccess && (
          <div className="mt-4 p-3 bg-green-100 border border-green-400 text-green-700 dark:bg-green-900/50 dark:border-green-600 dark:text-green-300 rounded-lg text-center">
              <p>Rencana makan berhasil disimpan ke <Link to="/calendar" className="font-bold underline">kalender</Link> Anda!</p>
          </div>
        )}
      </div>

      {mealPlan && (
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow-md overflow-hidden">
            <div className="grid grid-cols-1 md:grid-cols-7">
                {/* Headers for desktop */}
                {daysIndonesian.map(day => (
                    <div key={day} className="p-2 text-center font-bold border-b border-r dark:border-gray-700 bg-gray-50 dark:bg-gray-700/50 hidden md:block">{day}</div>
                ))}
                
                {/* Calendar Cells */}
                {days.map((day, dayIndex) => (
                    <div key={day} className="border-r last:border-r-0 dark:border-gray-700 p-2 min-h-[200px] border-b md:border-b-0">
                         {/* Header for mobile */}
                        <div className="font-bold text-center text-primary md:hidden mb-2">{daysIndonesian[dayIndex]}</div>
                        {mealPlan[day] && mealPlan[day].length > 0 ? (
                            <ul className="space-y-2">
                                {mealPlan[day].map((recipe, recipeIndex) => (
                                    <li key={recipe.id || `${day}-${recipe.name}`}>
                                        <Link to={`/recipe/${recipe.id}`} state={{ recipe }} className="block p-2 rounded-md bg-primary-50 dark:bg-primary-900/40 hover:bg-primary-100 dark:hover:bg-primary-900/60 transition-colors">
                                            <p className="text-xs font-bold text-primary dark:text-primary-300">
                                                {recipeIndex === 0 ? 'Sarapan' : recipeIndex === 1 ? 'Makan Siang' : 'Makan Malam'}
                                            </p>
                                            <p className="text-sm font-medium text-gray-800 dark:text-gray-200 truncate">{recipe.name}</p>
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                             <div className="flex items-center justify-center h-full">
                                <span className="text-xs text-gray-400">-</span>
                             </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
      )}
    </div>
  );
};

export default MealPlanner;
