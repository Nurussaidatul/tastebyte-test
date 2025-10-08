
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from './contexts/ThemeContext';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { RecipeProvider } from './contexts/RecipeContext';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import RecipeDetail from './pages/RecipeDetail';
import Profile from './pages/Profile';
import Onboarding from './pages/Onboarding';
import MealPlanner from './pages/MealPlanner';
import Calendar from './pages/Calendar';
import Header from './components/Header';
import Footer from './components/Footer';
import AddRecipe from './pages/AddRecipe';

// Fix: Replaced JSX.Element with React.ReactElement to resolve "Cannot find namespace 'JSX'" error.
const PrivateRoute: React.FC<{ children: React.ReactElement }> = ({ children }) => {
  const { user } = useAuth();
  return user ? children : <Navigate to="/login" />;
};

const App: React.FC = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <RecipeProvider>
          <HashRouter>
            <div className="flex flex-col min-h-screen font-sans">
              <Header />
              <main className="flex-grow container mx-auto px-4 py-8">
                <Routes>
                  <Route path="/login" element={<Login />} />
                  <Route path="/register" element={<Register />} />
                  <Route path="/" element={<PrivateRoute><Home /></PrivateRoute>} />
                  <Route path="/recipe/:id" element={<PrivateRoute><RecipeDetail /></PrivateRoute>} />
                  <Route path="/profile" element={<PrivateRoute><Profile /></PrivateRoute>} />
                  <Route path="/onboarding" element={<PrivateRoute><Onboarding /></PrivateRoute>} />
                  <Route path="/meal-planner" element={<PrivateRoute><MealPlanner /></PrivateRoute>} />
                  <Route path="/calendar" element={<PrivateRoute><Calendar /></PrivateRoute>} />
                  <Route path="/add-recipe" element={<PrivateRoute><AddRecipe /></PrivateRoute>} />
                </Routes>
              </main>
              <Footer />
            </div>
          </HashRouter>
        </RecipeProvider>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default App;
