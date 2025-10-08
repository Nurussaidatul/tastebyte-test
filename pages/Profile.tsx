
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { Preferences } from '../types';
import { TASTE_OPTIONS, DIETARY_GOALS_OPTIONS } from '../constants';
import { useRecipes } from '../contexts/RecipeContext';

const SaveIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3l-4-4-4 4z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M15 9h-6" />
    </svg>
);

const CheckIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
);

const Profile: React.FC = () => {
  const { user, updateUser, logout } = useAuth();
  const { recipes } = useRecipes();
  const navigate = useNavigate();
  
  const [preferences, setPreferences] = useState<Preferences | undefined>(user?.preferences);
  const [activeTab, setActiveTab] = useState('favorites');
  
  // State for editing profile
  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState(user?.name || '');
  const [successMessage, setSuccessMessage] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);


  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  // --- Profile Edit Handlers ---
  const handleEdit = () => {
      setIsEditing(true);
  };

  const handleCancel = () => {
      setName(user?.name || '');
      setIsEditing(false);
  };

  const handleSave = () => {
      if (user) {
          updateUser({ ...user, name });
          setIsEditing(false);
          setSuccessMessage('Profil berhasil diperbarui!');
          setTimeout(() => setSuccessMessage(''), 3000);
      }
  };

  // --- Preferences Handlers ---
  const handlePreferencesChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    if (!preferences) return;
    const { name, value } = e.target;
    // Handle budget as a number
    if (name === 'budget') {
        setPreferences({ ...preferences, [name]: Number(value) });
    } else {
        setPreferences({ ...preferences, [name]: value });
    }
  };
  
  const handleCheckboxChange = (e: React.ChangeEvent<HTMLInputElement>) => {
      if (!preferences) return;
      const { name, value, checked } = e.target;
      const currentValues = preferences[name as keyof Preferences] as string[] || [];
      if (checked) {
          setPreferences({ ...preferences, [name]: [...currentValues, value] });
      } else {
          setPreferences({ ...preferences, [name]: currentValues.filter(item => item !== value) });
      }
  };

  const savePreferences = () => {
      if (user && preferences) {
          updateUser({ ...user, preferences });
          setSaveSuccess(true);
          setTimeout(() => setSaveSuccess(false), 2000);
      }
  };
  
  if (!user || !preferences) return <p>Loading...</p>;

  const favoriteRecipes = recipes.filter(r => user.favorites.includes(r.id));
  const historyRecipes = recipes.filter(r => user.history.includes(r.id));

  return (
    <div className="space-y-8">
       {successMessage && (
            <div className="bg-green-100 border border-green-400 text-green-700 dark:bg-green-900/50 dark:border-green-600 dark:text-green-300 px-4 py-3 rounded-lg relative" role="alert">
                <span className="block sm:inline">{successMessage}</span>
            </div>
        )}
      <div className="flex flex-col md:flex-row items-center md:items-start space-y-4 md:space-y-0 md:space-x-6 bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <img src={`https://i.pravatar.cc/150?u=${user.id}`} alt="User Avatar" className="w-24 h-24 rounded-full" />
        <div className="flex-grow text-center md:text-left">
           {isEditing ? (
                <input 
                    type="text" 
                    value={name} 
                    onChange={(e) => setName(e.target.value)}
                    className="text-3xl font-bold bg-gray-100 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-md p-2 w-full md:w-auto"
                />
            ) : (
                <h1 className="text-3xl font-bold">{user.name}</h1>
            )}
          <p className="text-gray-500 dark:text-gray-400">{user.email}</p>
        </div>
        <div className="flex items-center space-x-2">
            {isEditing ? (
                <>
                    <button onClick={handleSave} className="bg-success text-white px-4 py-2 rounded-lg font-semibold hover:bg-green-600 transition-colors">
                        Simpan
                    </button>
                    <button onClick={handleCancel} className="bg-gray-500 text-white px-4 py-2 rounded-lg font-semibold hover:bg-gray-600 transition-colors">
                        Batal
                    </button>
                </>
            ) : (
                <button onClick={handleEdit} className="bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-600 transition-colors">
                    Edit Profil
                </button>
            )}
            <button onClick={handleLogout} className="bg-danger text-white px-4 py-2 rounded-lg font-semibold hover:bg-red-600 transition-colors">
                Logout
            </button>
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
        <h2 className="text-2xl font-bold mb-4">Preferensi Makanan</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Selera Rasa</label>
                <div className="flex flex-wrap gap-4">
                    {TASTE_OPTIONS.map(taste => (
                        <label key={taste} className="flex items-center space-x-2">
                           <input type="checkbox" name="taste" value={taste} checked={preferences.taste.includes(taste as any)} onChange={handleCheckboxChange} className="rounded text-primary focus:ring-primary"/>
                           <span className="capitalize">{taste}</span>
                        </label>
                    ))}
                </div>
            </div>
             <div>
                <label htmlFor="budget" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Budget per Porsi (IDR)</label>
                <input type="number" name="budget" id="budget" value={preferences.budget} onChange={handlePreferencesChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Tujuan Diet</label>
                 <div className="flex flex-wrap gap-4">
                    {DIETARY_GOALS_OPTIONS.map(goal => (
                        <label key={goal} className="flex items-center space-x-2">
                           <input type="checkbox" name="dietaryGoals" value={goal} checked={preferences.dietaryGoals.includes(goal as any)} onChange={handleCheckboxChange} className="rounded text-primary focus:ring-primary"/>
                           <span className="capitalize">{goal}</span>
                        </label>
                    ))}
                </div>
            </div>
            <div>
                <label htmlFor="restrictions" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Pantangan Makanan</label>
                <input type="text" name="restrictions" id="restrictions" value={preferences.restrictions.join(', ')} onChange={e => setPreferences({...preferences, restrictions: e.target.value.split(',').map(s => s.trim())})} placeholder="e.g. kacang, seafood" className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
            </div>
        </div>
        <button 
            onClick={savePreferences} 
            disabled={saveSuccess}
            className={`mt-6 flex items-center justify-center px-6 py-2 rounded-lg font-semibold transition-colors w-full sm:w-auto ${saveSuccess ? 'bg-green-500 text-white' : 'bg-success text-white hover:bg-green-600'}`}
            >
            {saveSuccess ? (
                <>
                    <CheckIcon /> Tersimpan!
                </>
            ) : (
                <>
                    <SaveIcon /> Simpan Preferensi
                </>
            )}
        </button>
      </div>

       <div className="bg-white dark:bg-gray-800 p-6 rounded-lg shadow-md">
         <div className="border-b border-gray-200 dark:border-gray-700 mb-4">
            <nav className="-mb-px flex space-x-8" aria-label="Tabs">
              <button onClick={() => setActiveTab('favorites')} className={`${activeTab === 'favorites' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                Favorit ({favoriteRecipes.length})
              </button>
              <button onClick={() => setActiveTab('history')} className={`${activeTab === 'history' ? 'border-primary text-primary' : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'} whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm`}>
                Riwayat ({historyRecipes.length})
              </button>
            </nav>
        </div>
        <div>
           {activeTab === 'favorites' && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {favoriteRecipes.length > 0 ? favoriteRecipes.map(r => <RecipeCard key={r.id} recipe={r} />) : <p>Belum ada resep favorit.</p>}
              </div>
           )}
           {activeTab === 'history' && (
               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {historyRecipes.length > 0 ? historyRecipes.map(r => <RecipeCard key={r.id} recipe={r} />) : <p>Belum ada riwayat resep.</p>}
              </div>
           )}
        </div>
       </div>
    </div>
  );
};

export default Profile;
