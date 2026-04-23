import { useContext } from 'react';
import { RecipeContext } from '../context/RecipeContext';

export const useRecipeFilter = () => {
  const context = useContext(RecipeContext);
  
  if (!context) {
    throw new Error('useRecipeFilter must be used within RecipeProvider');
  }

  return context;
};
