
import React, { createContext, useState, useContext, ReactNode } from 'react';
import { Recipe } from '../types';
import { MOCK_RECIPES } from '../data/mockData';

interface RecipeContextType {
  recipes: Recipe[];
  addRecipe: (recipe: Recipe) => void;
}

const RecipeContext = createContext<RecipeContextType | undefined>(undefined);

export const RecipeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [recipes, setRecipes] = useState<Recipe[]>(MOCK_RECIPES);

  const addRecipe = (newRecipe: Recipe) => {
    setRecipes(prevRecipes => [newRecipe, ...prevRecipes]);
  };

  return (
    <RecipeContext.Provider value={{ recipes, addRecipe }}>
      {children}
    </RecipeContext.Provider>
  );
};

export const useRecipes = (): RecipeContextType => {
  const context = useContext(RecipeContext);
  if (context === undefined) {
    throw new Error('useRecipes must be used within a RecipeProvider');
  }
  return context;
};
