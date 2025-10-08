
export interface NutritionInfo {
  calories: number;
  protein: number;
  fat: number;
  carbs: number;
  fiber: number;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  imageUrl: string;
  ingredients: string[];
  steps: string[];
  estimatedCost: number;
  cookingTime: number; // in minutes
  nutrition: NutritionInfo;
  category: string;
  rating: number;
}

export interface Preferences {
  taste: ('pedas' | 'manis' | 'gurih')[];
  budget: number;
  restrictions: string[];
  dietaryGoals: ('menurunkan berat badan' | 'tinggi protein' | 'vegetarian')[];
}

export interface User {
  id: string;
  email: string;
  name: string;
  preferences: Preferences;
  favorites: string[]; // array of recipe ids
  history: string[]; // array of recipe ids
  hasOnboarded: boolean;
  mealPlans?: Record<string, Recipe[]>; // Key: "YYYY-MM-DD"
}