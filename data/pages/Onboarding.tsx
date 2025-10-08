
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Preferences } from '../types';
import { TASTE_OPTIONS, DIETARY_GOALS_OPTIONS } from '../constants';

const Onboarding: React.FC = () => {
    const { user, updateUser } = useAuth();
    const navigate = useNavigate();
    const [step, setStep] = useState(1);
    const [preferences, setPreferences] = useState<Preferences>({
        taste: [],
        budget: 20000,
        restrictions: [],
        dietaryGoals: [],
    });

    const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>, category: keyof Preferences) => {
        const { value, checked } = e.target;
        const currentValues = preferences[category] as string[];
        if (checked) {
            setPreferences({ ...preferences, [category]: [...currentValues, value] });
        } else {
            setPreferences({ ...preferences, [category]: currentValues.filter(item => item !== value) });
        }
    };

    const handleNext = () => {
        setStep(prev => prev + 1);
    };
    
    const handleBack = () => {
        setStep(prev => prev - 1);
    };

    const handleSubmit = () => {
        if (user) {
            updateUser({ ...user, preferences, hasOnboarded: true });
            navigate('/');
        }
    };
    
    const renderStep = () => {
        switch (step) {
            case 1:
                return (
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Apa selera rasamu?</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {TASTE_OPTIONS.map(taste => (
                                <label key={taste} className="p-4 border dark:border-gray-600 rounded-lg flex items-center space-x-3 cursor-pointer has-[:checked]:bg-primary-50 has-[:checked]:border-primary dark:has-[:checked]:bg-primary-900/50">
                                    <input type="checkbox" value={taste} checked={preferences.taste.includes(taste as any)} onChange={(e) => handleCheckboxChange(e, 'taste')} className="rounded text-primary focus:ring-primary" />
                                    <span className="font-medium capitalize">{taste}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                );
            case 2:
                return (
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Berapa anggaranmu per porsi makan?</h3>
                        <input type="range" min="5000" max="100000" step="1000" value={preferences.budget} onChange={e => setPreferences({...preferences, budget: parseInt(e.target.value)})} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer dark:bg-gray-700"/>
                        <p className="text-center font-bold text-primary text-lg mt-2">Rp {preferences.budget.toLocaleString('id-ID')}</p>
                    </div>
                );
            case 3:
                return (
                     <div>
                        <h3 className="text-xl font-semibold mb-4">Apa tujuan dietmu? (opsional)</h3>
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {DIETARY_GOALS_OPTIONS.map(goal => (
                                <label key={goal} className="p-4 border dark:border-gray-600 rounded-lg flex items-center space-x-3 cursor-pointer has-[:checked]:bg-primary-50 has-[:checked]:border-primary dark:has-[:checked]:bg-primary-900/50">
                                    <input type="checkbox" value={goal} checked={preferences.dietaryGoals.includes(goal as any)} onChange={(e) => handleCheckboxChange(e, 'dietaryGoals')} className="rounded text-primary focus:ring-primary" />
                                    <span className="font-medium capitalize">{goal}</span>
                                </label>
                            ))}
                        </div>
                    </div>
                );
            case 4:
                return (
                    <div>
                        <h3 className="text-xl font-semibold mb-4">Apakah ada pantangan makanan?</h3>
                        <input type="text" value={preferences.restrictions.join(', ')} onChange={e => setPreferences({...preferences, restrictions: e.target.value.split(',').map(s => s.trim())})} placeholder="e.g. kacang, seafood, non-halal" className="w-full p-2 border rounded-md dark:bg-gray-700 dark:border-gray-600 focus:ring-primary focus:border-primary"/>
                        <p className="text-xs text-gray-500 mt-1">Pisahkan dengan koma jika lebih dari satu.</p>
                    </div>
                );
            default: return null;
        }
    }

    return (
        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl">
            <h2 className="text-2xl font-bold text-center mb-2">Selamat Datang di TasteByte!</h2>
            <p className="text-center text-gray-600 dark:text-gray-400 mb-8">Bantu kami mengenalmu lebih baik.</p>
            
             <div className="w-full bg-gray-200 rounded-full h-2.5 mb-8 dark:bg-gray-700">
                <div className="bg-primary h-2.5 rounded-full" style={{ width: `${(step / 4) * 100}%` }}></div>
            </div>

            <div className="min-h-[150px]">
                {renderStep()}
            </div>
            
            <div className="flex justify-between mt-8">
                <button onClick={handleBack} disabled={step === 1} className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 disabled:opacity-50">Kembali</button>
                {step < 4 && <button onClick={handleNext} className="px-6 py-2 bg-primary text-white rounded-lg font-semibold hover:bg-primary-600">Lanjut</button>}
                {step === 4 && <button onClick={handleSubmit} className="px-6 py-2 bg-success text-white rounded-lg font-semibold hover:bg-success-600">Selesai!</button>}
            </div>
        </div>
    );
};

export default Onboarding;
