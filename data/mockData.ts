
import { Recipe, User } from '../types';

export const MOCK_RECIPES: Recipe[] = [
  {
    id: '1',
    name: 'Nasi Goreng Sehat',
    description: 'Nasi goreng klasik dengan sentuhan sehat menggunakan beras merah dan sayuran segar.',
    imageUrl: 'https://s6.imgcdn.dev/Yn7UiD.jpg',
    ingredients: ['2 piring nasi merah', '2 siung bawang putih', '1 butir telur', '100g dada ayam', 'Mix vegetables', 'Kecap manis rendah sodium', 'Garam & merica'],
    steps: ['Tumis bawang putih hingga harum.', 'Masukkan ayam, masak hingga matang.', 'Masukkan telur, orak-arik.', 'Masukkan nasi dan sayuran, aduk rata.', 'Bumbui dengan kecap, garam, dan merica. Sajikan hangat.'],
    estimatedCost: 15000,
    cookingTime: 20,
    nutrition: { calories: 350, protein: 20, fat: 10, carbs: 45, fiber: 6 },
    category: 'Cepat Saji Sehat',
    rating: 4.5
  },
  {
    id: '2',
    name: 'Salad Sayur & Buah',
    description: 'Salad segar penuh vitamin dengan dressing yogurt lemon yang menyegarkan.',
    imageUrl: 'https://s6.imgcdn.dev/Yn7thK.jpg', 
    ingredients: ['Selada romaine', 'Tomat cherry', 'Timun', 'Potongan mangga', 'Dada ayam panggang', 'Yogurt plain', 'Jus lemon', 'Madu'],
    steps: ['Potong semua sayuran, buah, dan ayam panggang.', 'Campurkan dalam mangkuk besar.', 'Untuk dressing, campurkan yogurt, jus lemon, dan madu.', 'Siram dressing di atas salad. Aduk rata sebelum disajikan.'],
    estimatedCost: 25000,
    cookingTime: 15,
    nutrition: { calories: 280, protein: 25, fat: 8, carbs: 20, fiber: 8 },
    category: 'Rendah Kalori',
    rating: 4.8
  },
  {
    id: '3',
    name: 'Ayam Bakar Bumbu Rujak',
    description: 'Ayam bakar dengan bumbu rujak pedas manis yang meresap sempurna.',
    imageUrl: 'https://s6.imgcdn.dev/YnB618.jpg',
    ingredients: ['1/2 ekor ayam', '5 buah cabai merah keriting', '3 siung bawang merah', '2 siung bawang putih', '1 sdt terasi', 'Asam jawa', 'Gula merah', 'Garam'],
    steps: ['Haluskan semua bumbu.', 'Ungkep ayam dengan bumbu hingga matang dan bumbu meresap.', 'Bakar ayam sambil diolesi sisa bumbu.', 'Sajikan dengan nasi hangat dan lalapan.'],
    estimatedCost: 30000,
    cookingTime: 60,
    nutrition: { calories: 420, protein: 35, fat: 20, carbs: 15, fiber: 2 },
    category: 'Menu Diet',
    rating: 4.7
  },
   {
    id: '4',
    name: 'Tahu Tumis Tauge',
    description: 'Menu vegan sederhana, cepat, dan bergizi tinggi.',
    imageUrl: 'https://s6.imgcdn.dev/YnBuji.jpg',
    ingredients: ['2 kotak tahu putih', '200g tauge', '2 siung bawang putih', '1 batang daun bawang', 'Saus tiram vegetarian', 'Garam & merica'],
    steps: ['Potong dadu tahu, goreng setengah matang.', 'Tumis bawang putih hingga harum.', 'Masukkan tauge dan tahu, aduk cepat.', 'Bumbui dengan saus tiram, garam, dan merica.', 'Masukkan daun bawang, masak sebentar. Sajikan.'],
    estimatedCost: 10000,
    cookingTime: 15,
    nutrition: { calories: 180, protein: 15, fat: 9, carbs: 10, fiber: 4 },
    category: 'Vegan',
    rating: 4.3
  }
];

export const MOCK_USER: User = {
  id: 'user-123',
  email: 'test@tastebyte.com',
  name: 'Anak Kos Sehat',
  preferences: {
    taste: ['gurih', 'pedas'],
    budget: 20000,
    restrictions: [],
    dietaryGoals: ['tinggi protein']
  },
  favorites: ['1', '3'],
  history: ['2'],
  hasOnboarded: true,
  mealPlans: {}
};
