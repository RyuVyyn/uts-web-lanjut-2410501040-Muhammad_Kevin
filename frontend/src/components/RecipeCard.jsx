import React, { useState } from 'react';
import { FaChevronDown, FaTrash } from 'react-icons/fa';
import RecipeAccordion from './RecipeAccordion';
import '../styles/RecipeCard.css';

const RecipeCard = ({ recipe, onDeleteRecipe }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className={`recipe-card ${isExpanded ? 'expanded' : ''}`}>
      <div className="recipe-card-header">
        <div className="header-title">
          <h3>{recipe.nama}</h3>
          <span className={`difficulty-badge ${recipe.tingkatKesulitan.toLowerCase()}`}>
            {recipe.tingkatKesulitan}
          </span>
        </div>
        <button
          className="delete-btn"
          onClick={() => onDeleteRecipe(recipe.id)}
          title="Hapus resep"
        >
          <FaTrash />
        </button>
      </div>

      <p className="recipe-category">{recipe.kategori}</p>
      <p className="recipe-description">{recipe.deskripsi || 'Tidak ada deskripsi'}</p>

      <div className="recipe-meta">
        <span className="meta-item">Waktu: {recipe.waktuMemasak} menit</span>
        <span className="meta-item">Bahan: {Array.isArray(recipe.bahan) ? recipe.bahan.length : 0} bahan</span>
        <span className="meta-item">Langkah: {Array.isArray(recipe.langkah) ? recipe.langkah.length : 0}</span>
      </div>

      <button 
        className="expand-detail-btn" 
        onClick={() => setIsExpanded(!isExpanded)}
      >
        <span>{isExpanded ? 'Sembunyikan Detail' : 'Lihat Detail'}</span>
        <FaChevronDown className={`chevron ${isExpanded ? 'rotated' : ''}`} />
      </button>

      {isExpanded && (
        <div className="card-detail-section">
          <div className="detail-content">
            <div className="detail-part">
              <h4>Bahan-Bahan</h4>
              <ul className="ingredient-list">
                {Array.isArray(recipe.bahan) ? (
                  recipe.bahan.map((item, idx) => (
                    <li key={idx}>
                      {item.jumlah} {item.satuan} - {item.item}
                    </li>
                  ))
                ) : (
                  <li>Bahan tidak tersedia atau format salah</li>
                )}
              </ul>
            </div>

            <div className="detail-part">
              <RecipeAccordion langkah={recipe.langkah} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default RecipeCard;
