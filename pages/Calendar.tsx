
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Link } from 'react-router-dom';
import { Recipe } from '../types';

const Calendar: React.FC = () => {
    const { user } = useAuth();
    const [currentDate, setCurrentDate] = useState(new Date());

    const daysOfWeek = ['Min', 'Sen', 'Sel', 'Rab', 'Kam', 'Jum', 'Sab'];
    
    const startOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const endOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(startOfMonth);
    startDate.setDate(startDate.getDate() - startOfMonth.getDay());
    const endDate = new Date(endOfMonth);
    if (endDate.getDay() !== 6) {
      endDate.setDate(endDate.getDate() + (6 - endDate.getDay()));
    }

    const changeMonth = (offset: number) => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
    };

    const calendarDays = [];
    let day = new Date(startDate);

    while (day <= endDate) {
        calendarDays.push(new Date(day));
        day.setDate(day.getDate() + 1);
    }
    
    const formatDateKey = (date: Date): string => {
        const year = date.getFullYear();
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const day = date.getDate().toString().padStart(2, '0');
        return `${year}-${month}-${day}`;
    };

    return (
        <div className="bg-white dark:bg-gray-800 p-4 sm:p-6 rounded-lg shadow-md">
            <div className="flex justify-between items-center mb-4">
                <button onClick={() => changeMonth(-1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">&lt;</button>
                <h2 className="text-xl font-bold text-center">{currentDate.toLocaleString('id-ID', { month: 'long', year: 'numeric' })}</h2>
                <button onClick={() => changeMonth(1)} className="px-4 py-2 bg-gray-200 dark:bg-gray-700 rounded-lg hover:bg-gray-300 dark:hover:bg-gray-600 transition-colors">&gt;</button>
            </div>
            <div className="grid grid-cols-7 gap-1 sm:gap-2">
                {daysOfWeek.map(d => <div key={d} className="text-center font-semibold text-gray-600 dark:text-gray-400 p-2 text-sm">{d}</div>)}
                {calendarDays.map((date, index) => {
                    const dateKey = formatDateKey(date);
                    const mealsForDay = user?.mealPlans?.[dateKey] || [];
                    const isCurrentMonth = date.getMonth() === currentDate.getMonth();
                    const isToday = formatDateKey(new Date()) === dateKey;

                    return (
                        <div 
                            key={index} 
                            className={`p-2 border dark:border-gray-700 rounded-md min-h-[120px] transition-colors ${isCurrentMonth ? 'bg-white dark:bg-gray-800' : 'bg-gray-100 dark:bg-gray-800/60'}`}
                        >
                            <span className={`text-sm ${isToday ? 'bg-primary text-white rounded-full h-6 w-6 flex items-center justify-center font-bold' : ''} ${!isCurrentMonth ? 'text-gray-400 dark:text-gray-500' : ''}`}>
                                {date.getDate()}
                            </span>
                            <ul className="mt-1 space-y-1">
                                {mealsForDay.map((recipe: Recipe) => (
                                    <li key={recipe.id || recipe.name}>
                                        <Link 
                                            to={`/recipe/${recipe.id}`} 
                                            state={{ recipe }}
                                            className="block text-xs truncate bg-primary-100 dark:bg-primary-900/40 p-1 rounded hover:bg-primary-200 dark:hover:bg-primary-900/60 text-gray-700 dark:text-gray-200"
                                        >
                                            {recipe.name}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    );
                })}
            </div>
        </div>
    );
};

export default Calendar;
