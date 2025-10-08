import { GoogleGenAI, Type } from '@google/genai';
import { Preferences, Recipe } from '../types';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });

const recipeSchema = {
    type: Type.OBJECT,
    properties: {
        id: { type: Type.STRING, description: 'Unique ID for the recipe, use existing ID if from the provided list, otherwise generate a new one.' },
        name: { type: Type.STRING, description: 'Name of the dish' },
        description: { type: Type.STRING, description: 'A short, enticing description' },
        imageUrl: { type: Type.STRING, description: 'A placeholder image URL from picsum.photos' },
        ingredients: { type: Type.ARRAY, items: { type: Type.STRING } },
        steps: { type: Type.ARRAY, items: { type: Type.STRING } },
        estimatedCost: { type: Type.NUMBER, description: 'Estimated cost in IDR' },
        cookingTime: { type: Type.NUMBER, description: 'Cooking time in minutes' },
        nutrition: {
            type: Type.OBJECT,
            properties: {
                calories: { type: Type.NUMBER },
                protein: { type: Type.NUMBER },
                fat: { type: Type.NUMBER },
                carbs: { type: Type.NUMBER },
                fiber: { type: Type.NUMBER },
            },
        },
        category: { type: Type.STRING, description: 'e.g., Rendah Kalori, Vegan' },
        rating: { type: Type.NUMBER, description: 'A mock rating between 1 and 5' },
    }
};

export const generateRandomRecipe = async (): Promise<Recipe | null> => {
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: 'Generate one random, simple, and healthy Indonesian recipe suitable for a student. Provide a complete recipe details. Use picsum.photos for the image URL.',
            config: {
                responseMimeType: 'application/json',
                responseSchema: recipeSchema,
            },
        });
        const recipe = JSON.parse(response.text);
        return recipe;
    } catch (error) {
        console.error('Error generating random recipe:', error);
        return null;
    }
};

export const generateWeeklyMealPlan = async (preferences: Preferences, existingRecipes: Recipe[]): Promise<Record<string, Recipe[]> | null> => {
    try {
        // Hanya mengirimkan informasi penting untuk menghemat token
        const recipeList = existingRecipes.map(({ id, name, category, description }) => ({ id, name, category, description }));
        
        const prompt = `
        You are a meal planner assistant. Create a 7-day weekly meal plan (Monday to Sunday) for a user based on their preferences and a list of available recipes.

        USER PREFERENCES:
        - Tastes: ${preferences.taste.join(', ')}
        - Budget per serving: under IDR ${preferences.budget}
        - Dietary Restrictions: ${preferences.restrictions.join(', ') || 'none'}
        - Dietary Goals: ${preferences.dietaryGoals.join(', ')}

        AVAILABLE RECIPES:
        ${JSON.stringify(recipeList, null, 2)}

        INSTRUCTIONS:
        1. For each day, provide one recipe idea for Breakfast, Lunch, and Dinner.
        2. **Prioritize using recipes from the "AVAILABLE RECIPES" list if they fit the user's preferences.** Match them based on taste, budget, and dietary goals.
        3. When using an existing recipe, use its exact 'id' and 'name'. You can fill in the other details based on the provided recipe list or your knowledge.
        4. If no suitable recipe is found in the list for a particular meal slot, you are allowed to generate a NEW, simple recipe idea that perfectly matches the user's preferences.
        5. Ensure the final output is a JSON object where top-level keys are the days of the week in English (e.g., "Monday").
        6. The value for each day must be an array of three recipe objects, each conforming to the required JSON schema.
        `;

        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: 'application/json',
                responseSchema: {
                    type: Type.OBJECT,
                    properties: {
                        Monday: { type: Type.ARRAY, items: recipeSchema },
                        Tuesday: { type: Type.ARRAY, items: recipeSchema },
                        Wednesday: { type: Type.ARRAY, items: recipeSchema },
                        Thursday: { type: Type.ARRAY, items: recipeSchema },
                        Friday: { type: Type.ARRAY, items: recipeSchema },
                        Saturday: { type: Type.ARRAY, items: recipeSchema },
                        Sunday: { type: Type.ARRAY, items: recipeSchema },
                    }
                }
            },
        });

        const mealPlan = JSON.parse(response.text);
        return mealPlan;
    } catch (error) {
        console.error('Error generating meal plan:', error);
        return null;
    }
};