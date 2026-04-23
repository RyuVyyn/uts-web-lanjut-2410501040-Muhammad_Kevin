import React from 'react';
import RecipeCard from './RecipeCard';
import '../styles/RecipeList.css';

const RecipeList = ({ recipes, onDeleteRecipe }) => {
  if (!recipes || recipes.length === 0) {
    return (
      <div className="empty-state">
        <p>Tidak ada resep yang ditemukan. Coba ubah filter atau tambah resep baru.</p>
      </div>
    );
  }

  return (
    <div className="recipe-grid">
      {recipes.map((recipe, index) => (
        <RecipeCard 
          key={recipe._id || recipe.id || index} 
          recipe={recipe}
          onDeleteRecipe={onDeleteRecipe}
        />
      ))}
    </div>
  );
};

export default RecipeList;
