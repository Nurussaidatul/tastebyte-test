
import React, { useState, useEffect } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import { Recipe, User } from '../types';
import { useAuth } from '../contexts/AuthContext';
import { useRecipes } from '../contexts/RecipeContext';

const NutritionTable: React.FC<{ nutrition: Recipe['nutrition'] }> = ({ nutrition }) => (
    <div className="overflow-x-auto">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
            <thead className="text-xs text-gray-700 uppercase bg-gray-50 dark:bg-gray-700 dark:text-gray-400">
                <tr>
                    <th scope="col" className="px-6 py-3">Kandungan</th>
                    <th scope="col" className="px-6 py-3">Jumlah per Porsi</th>
                </tr>
            </thead>
            <tbody>
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td className="px-6 py-4 font-medium">Kalori</td>
                    <td className="px-6 py-4">{nutrition.calories} kcal</td>
                </tr>
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td className="px-6 py-4 font-medium">Protein</td>
                    <td className="px-6 py-4">{nutrition.protein} g</td>
                </tr>
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td className="px-6 py-4 font-medium">Lemak</td>
                    <td className="px-6 py-4">{nutrition.fat} g</td>
                </tr>
                <tr className="bg-white border-b dark:bg-gray-800 dark:border-gray-700">
                    <td className="px-6 py-4 font-medium">Karbohidrat</td>
                    <td className="px-6 py-4">{nutrition.carbs} g</td>
                </tr>
                 <tr className="bg-white dark:bg-gray-800">
                    <td className="px-6 py-4 font-medium">Serat</td>
                    <td className="px-6 py-4">{nutrition.fiber} g</td>
                </tr>
            </tbody>
        </table>
    </div>
);

const Rating: React.FC<{ rating: number, setRating: (rating: number) => void }> = ({ rating, setRating }) => (
    <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
            <svg
                key={star}
                onClick={() => setRating(star)}
                className={`w-6 h-6 cursor-pointer ${star <= rating ? 'text-yellow-400' : 'text-gray-300 dark:text-gray-500'}`}
                fill="currentColor"
                viewBox="0 0 20 20"
                xmlns="http://www.w3.org/2000/svg"
            >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
            </svg>
        ))}
    </div>
);


const RecipeDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const location = useLocation();
  const recipeFromState = location.state?.recipe as Recipe | undefined;
  
  const { recipes } = useRecipes();
  const [recipe, setRecipe] = useState<Recipe | null>(recipeFromState || null);
  const [userRating, setUserRating] = useState(0);
  const { user, updateUser } = useAuth();
  const [isFavorite, setIsFavorite] = useState(false);

  useEffect(() => {
    let currentRecipe = recipeFromState;
    if (!currentRecipe) {
        currentRecipe = recipes.find(r => r.id === id) || null;
    }
    
    if (currentRecipe) {
        setRecipe(currentRecipe);
        setUserRating(Math.round(currentRecipe.rating));
        if (user?.favorites.includes(id as string)) {
          setIsFavorite(true);
        }
    }
  }, [id, user, recipeFromState, recipes]);
  
  const toggleFavorite = () => {
    if (!user || !recipe) return;
    
    let updatedFavorites: string[];
    if (isFavorite) {
        updatedFavorites = user.favorites.filter(favId => favId !== recipe.id);
    } else {
        updatedFavorites = [...user.favorites, recipe.id];
    }
    
    const updatedUser: User = { ...user, favorites: updatedFavorites };
    updateUser(updatedUser);
    setIsFavorite(!isFavorite);
  };


  if (!recipe) {
    return <div className="text-center p-8">
        <h1 className="text-2xl font-bold">Resep tidak ditemukan.</h1>
        <p className="text-gray-500">Resep ini mungkin tidak ada atau telah dihapus.</p>
    </div>;
  }

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl overflow-hidden">
      <img className="w-full h-64 md:h-96 object-cover" src={recipe.imageUrl} alt={recipe.name} />
      <div className="p-6 md:p-8">
        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-4">{recipe.name}</h1>
        <p className="text-gray-600 dark:text-gray-300 mb-6">{recipe.description}</p>
        
        <div className="flex flex-wrap gap-4 items-center mb-6 text-gray-700 dark:text-gray-200">
            <span>Waktu: {recipe.cookingTime} min</span>
            <span className="text-gray-300 dark:text-gray-600">|</span>
            <span>Biaya: Rp {recipe.estimatedCost.toLocaleString('id-ID')}</span>
            <span className="text-gray-300 dark:text-gray-600">|</span>
            <span>Kategori: {recipe.category}</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
                 <div className="mb-8">
                    <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white border-b-2 border-primary pb-2">Bahan-bahan</h2>
                    <ul className="list-disc list-inside space-y-2 text-gray-600 dark:text-gray-300">
                        {recipe.ingredients.map((ing, i) => <li key={i}>{ing}</li>)}
                    </ul>
                </div>

                <div>
                    <h2 className="text-2xl font-semibold mb-4 text-gray-800 dark:text-white border-b-2 border-primary pb-2">Langkah Memasak</h2>
                    <ol className="list-decimal list-inside space-y-3 text-gray-600 dark:text-gray-300">
                         {recipe.steps.map((step, i) => <li key={i}>{step}</li>)}
                    </ol>
                </div>
            </div>
            <div className="space-y-6">
                <div>
                     <h3 className="text-xl font-semibold mb-3 text-gray-800 dark:text-white">Informasi Gizi</h3>
                     <NutritionTable nutrition={recipe.nutrition} />
                </div>
                
                 <div className="flex flex-col space-y-4">
                    <button 
                        onClick={toggleFavorite}
                        className={`w-full py-2 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center ${isFavorite ? 'bg-red-500 text-white hover:bg-red-600' : 'bg-gray-200 dark:bg-gray-600 text-gray-800 dark:text-white hover:bg-gray-300'}`}>
                        <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M3.172 5.172a4 4 0 015.656 0L10 6.343l1.172-1.171a4 4 0 115.656 5.656L10 17.657l-6.828-6.829a4 4 0 010-5.656z" clipRule="evenodd" /></svg>
                        {isFavorite ? 'Hapus dari Favorit' : 'Simpan ke Favorit'}
                    </button>
                    <div className="p-4 bg-gray-50 dark:bg-gray-700 rounded-lg text-center">
                        <h3 className="font-semibold mb-2 text-gray-800 dark:text-white">Beri Rating</h3>
                        <Rating rating={userRating} setRating={setUserRating} />
                    </div>
                 </div>
            </div>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
