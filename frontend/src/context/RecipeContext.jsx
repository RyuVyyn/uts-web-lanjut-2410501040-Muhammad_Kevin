import React, { createContext, useState, useCallback } from 'react';

export const RecipeContext = createContext();

export const RecipeProvider = ({ children }) => {
  const [recipes, setRecipes] = useState([]);
  const [filters, setFilters] = useState({
    kategori: 'Semua',
    tingkatKesulitan: 'Semua',
  });
  const [currentPage, setCurrentPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const updateFilters = useCallback((newFilters) => {
    setFilters((prev) => ({ ...prev, ...newFilters }));
    setCurrentPage(1);
  }, []);

  const setPage = useCallback((page) => {
    setCurrentPage(page);
  }, []);

  const addRecipe = useCallback((newRecipe) => {
    setRecipes((prev) => [newRecipe, ...prev]);
  }, []);

  const value = {
    recipes,
    setRecipes,
    filters,
    updateFilters,
    currentPage,
    setPage,
    totalPages,
    setTotalPages,
    loading,
    setLoading,
    error,
    setError,
    addRecipe,
  };

  return (
    <RecipeContext.Provider value={value}>
      {children}
    </RecipeContext.Provider>
  );
};
