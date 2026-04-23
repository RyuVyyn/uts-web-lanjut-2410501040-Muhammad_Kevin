import React from 'react';
import { useRecipeFilter } from '../hooks/useRecipeFilter';
import '../styles/FilterBar.css';

const FilterBar = ({ onAddClick }) => {
  const { filters, updateFilters } = useRecipeFilter();

  const handleKategoriChange = (e) => {
    updateFilters({ kategori: e.target.value });
  };

  const handleDifficultyChange = (e) => {
    updateFilters({ tingkatKesulitan: e.target.value });
  };

  return (
    <div className="filter-bar">
      <div className="filter-controls">
        <div className="filter-group">
          <label htmlFor="kategori">Kategori:</label>
          <select
            id="kategori"
            value={filters.kategori}
            onChange={handleKategoriChange}
          >
            <option>Semua</option>
            <option>Makanan Utama</option>
            <option>Snack</option>
            <option>Minuman</option>
            <option>Dessert</option>
            <option>Sup</option>
          </select>
        </div>

        <div className="filter-group">
          <label htmlFor="difficulty">Tingkat Kesulitan:</label>
          <select
            id="difficulty"
            value={filters.tingkatKesulitan}
            onChange={handleDifficultyChange}
          >
            <option>Semua</option>
            <option>Mudah</option>
            <option>Sedang</option>
            <option>Sulit</option>
          </select>
        </div>
      </div>

      <button className="add-recipe-btn" onClick={onAddClick}>
        + Tambah Resep
      </button>
    </div>
  );
};

export default FilterBar;
