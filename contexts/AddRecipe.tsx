
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecipes } from '../contexts/RecipeContext';
import { Recipe, NutritionInfo } from '../types';
import { CATEGORY_FILTERS } from '../constants';

const AddRecipe: React.FC = () => {
    const navigate = useNavigate();
    const { addRecipe } = useRecipes();

    const [name, setName] = useState('');
    const [description, setDescription] = useState('');
    const [imageUrl, setImageUrl] = useState('');
    const [ingredients, setIngredients] = useState('');
    const [steps, setSteps] = useState('');
    const [estimatedCost, setEstimatedCost] = useState(0);
    const [cookingTime, setCookingTime] = useState(0);
    const [category, setCategory] = useState(CATEGORY_FILTERS[0]);
    const [nutrition, setNutrition] = useState<NutritionInfo>({
        calories: 0, protein: 0, fat: 0, carbs: 0, fiber: 0,
    });
    const [error, setError] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!name || !description || !ingredients || !steps || !category) {
            setError('Mohon isi semua field yang wajib diisi.');
            return;
        }
        
        const newRecipe: Recipe = {
            id: `new-${Date.now()}`,
            name,
            description,
            imageUrl: imageUrl || `https://picsum.photos/seed/${name.replace(/\s/g, '-')}/400/300`,
            ingredients: ingredients.split('\n').filter(i => i.trim() !== ''),
            steps: steps.split('\n').filter(s => s.trim() !== ''),
            estimatedCost,
            cookingTime,
            nutrition,
            category,
            rating: 0, // New recipes start with 0 rating
        };

        addRecipe(newRecipe);
        navigate('/');
    };

    const handleNutritionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setNutrition(prev => ({ ...prev, [name]: Number(value) }));
    };

    return (
        <div className="max-w-4xl mx-auto bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl">
            <h1 className="text-3xl font-bold text-center mb-6">Tambah Resep Baru</h1>
            <form onSubmit={handleSubmit} className="space-y-6">
                {error && <p className="text-sm text-center text-red-500 bg-red-100 dark:bg-red-900/50 p-3 rounded-lg">{error}</p>}
                
                <div className="p-4 border rounded-lg dark:border-gray-700">
                    <h2 className="text-xl font-semibold mb-4">Informasi Dasar</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label htmlFor="name" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Nama Resep</label>
                            <input type="text" id="name" value={name} onChange={e => setName(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                        <div>
                            <label htmlFor="imageUrl" className="block text-sm font-medium text-gray-700 dark:text-gray-300">URL Gambar (Opsional)</label>
                            <input type="text" id="imageUrl" value={imageUrl} onChange={e => setImageUrl(e.target.value)} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600" placeholder="Akan dibuat otomatis jika kosong"/>
                        </div>
                    </div>
                     <div className="mt-4">
                        <label htmlFor="description" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Deskripsi</label>
                        <textarea id="description" value={description} onChange={e => setDescription(e.target.value)} rows={3} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"></textarea>
                    </div>
                </div>

                <div className="p-4 border rounded-lg dark:border-gray-700">
                     <h2 className="text-xl font-semibold mb-4">Bahan & Langkah</h2>
                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                             <label htmlFor="ingredients" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Bahan-bahan</label>
                             <textarea id="ingredients" value={ingredients} onChange={e => setIngredients(e.target.value)} rows={6} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600" placeholder="Satu bahan per baris"></textarea>
                        </div>
                        <div>
                             <label htmlFor="steps" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Langkah Memasak</label>
                             <textarea id="steps" value={steps} onChange={e => setSteps(e.target.value)} rows={6} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600" placeholder="Satu langkah per baris"></textarea>
                        </div>
                     </div>
                </div>
                
                <div className="p-4 border rounded-lg dark:border-gray-700">
                    <h2 className="text-xl font-semibold mb-4">Detail & Nutrisi</h2>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                        <div>
                            <label htmlFor="cookingTime" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Waktu Masak (menit)</label>
                            <input type="number" id="cookingTime" value={cookingTime} onChange={e => setCookingTime(Number(e.target.value))} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                        <div>
                            <label htmlFor="estimatedCost" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Estimasi Biaya (IDR)</label>
                            <input type="number" id="estimatedCost" value={estimatedCost} onChange={e => setEstimatedCost(Number(e.target.value))} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Kategori</label>
                            <select id="category" value={category} onChange={e => setCategory(e.target.value)} required className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600">
                                {CATEGORY_FILTERS.map(cat => <option key={cat} value={cat}>{cat}</option>)}
                                <option value="Lainnya">Lainnya</option>
                            </select>
                        </div>
                    </div>
                     <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                        <div>
                            <label htmlFor="calories" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Kalori (kcal)</label>
                            <input type="number" id="calories" name="calories" value={nutrition.calories} onChange={handleNutritionChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                         <div>
                            <label htmlFor="protein" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Protein (g)</label>
                            <input type="number" id="protein" name="protein" value={nutrition.protein} onChange={handleNutritionChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                         <div>
                            <label htmlFor="fat" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Lemak (g)</label>
                            <input type="number" id="fat" name="fat" value={nutrition.fat} onChange={handleNutritionChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                        <div>
                            <label htmlFor="carbs" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Karbo (g)</label>
                            <input type="number" id="carbs" name="carbs" value={nutrition.carbs} onChange={handleNutritionChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                         <div>
                            <label htmlFor="fiber" className="block text-sm font-medium text-gray-700 dark:text-gray-300">Serat (g)</label>
                            <input type="number" id="fiber" name="fiber" value={nutrition.fiber} onChange={handleNutritionChange} className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-primary focus:ring-primary sm:text-sm dark:bg-gray-700 dark:border-gray-600"/>
                        </div>
                    </div>
                </div>

                <div className="flex justify-end space-x-4 pt-4">
                    <button type="button" onClick={() => navigate(-1)} className="px-6 py-2 border border-gray-300 dark:border-gray-600 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
                        Batal
                    </button>
                    <button type="submit" className="px-6 py-2 bg-success text-white rounded-lg font-semibold hover:bg-green-600 transition-colors">
                        Simpan Resep
                    </button>
                </div>
            </form>
        </div>
    );
};

export default AddRecipe;
