
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import RecipeCard from '../components/RecipeCard';
import { generateRandomRecipe } from '../services/geminiService';
import { Recipe } from '../types';
import { CATEGORY_FILTERS } from '../constants';
import { useRecipes } from '../contexts/RecipeContext';

const Home: React.FC = () => {
  const { recipes } = useRecipes();
  const [randomRecipe, setRandomRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const handleRandomize = async () => {
    setIsLoading(true);
    setError(null);
    setRandomRecipe(null);
    try {
      const recipe = await generateRandomRecipe();
      if (recipe) {
        setRandomRecipe(recipe);
      } else {
        setError('Gagal mendapatkan resep acak. Coba lagi nanti.');
      }
    } catch (err) {
      setError('Terjadi kesalahan. Periksa koneksi Anda.');
    } finally {
      setIsLoading(false);
    }
  };
  
  const filteredRecipes = activeFilter === 'All' 
    ? recipes 
    : recipes.filter(r => r.category === activeFilter);
  
  const PlusIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
    </svg>
  );

  return (
    <div className="space-y-12">
      <section className="text-center bg-gradient-to-r from-orange-400 via-red-400 to-yellow-400 p-8 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold text-white mb-2">Mau makan apa hari ini?</h1>
        <p className="text-lg text-white font-light">TasteByte – Bantu kamu pilih makanan cepat, sehat, dan hemat.</p>
      </section>

      <section className="text-center">
        <button
          onClick={handleRandomize}
          disabled={isLoading}
          className="bg-primary text-white font-bold py-3 px-8 rounded-full text-lg hover:bg-primary-600 transition-transform transform hover:scale-105 disabled:bg-primary-300 disabled:cursor-not-allowed"
        >
          {isLoading ? 'Mencari Ide...' : 'Randomizer Makanan'}
        </button>
        {error && <p className="text-red-500 mt-4">{error}</p>}
        {randomRecipe && (
          <div className="mt-8 max-w-md mx-auto">
             <h3 className="text-xl font-semibold mb-4 dark:text-white">Ide Untukmu!</h3>
            <RecipeCard recipe={randomRecipe} />
          </div>
        )}
      </section>
      
      <section>
        <div className="flex justify-between items-center mb-4">
            <h2 className="text-2xl font-bold text-gray-800 dark:text-white">Rekomendasi Untukmu</h2>
            <Link to="/add-recipe" className="flex items-center space-x-2 bg-primary text-white px-4 py-2 rounded-lg font-semibold hover:bg-primary-600 transition-colors text-sm">
                <PlusIcon />
                <span>Tambah Resep</span>
            </Link>
        </div>
        <div className="flex space-x-2 mb-6 overflow-x-auto pb-2">
            <button onClick={() => setActiveFilter('All')} className={`px-4 py-2 text-sm font-medium rounded-full ${activeFilter === 'All' ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>All</button>
            {CATEGORY_FILTERS.map(filter => (
                 <button key={filter} onClick={() => setActiveFilter(filter)} className={`px-4 py-2 text-sm font-medium rounded-full ${activeFilter === filter ? 'bg-primary text-white' : 'bg-gray-200 dark:bg-gray-700'}`}>{filter}</button>
            ))}
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredRecipes.map(recipe => (
            <RecipeCard key={recipe.id} recipe={recipe} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;
