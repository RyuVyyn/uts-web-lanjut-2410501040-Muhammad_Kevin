import React, { useState } from 'react';
import { FaChevronDown } from 'react-icons/fa';
import '../styles/RecipeAccordion.css';

const RecipeAccordion = ({ langkah }) => {
  const [expandedSteps, setExpandedSteps] = useState({});
  const safeLangkah = Array.isArray(langkah) ? langkah : [];

  const toggleStep = (index) => {
    setExpandedSteps((prev) => ({
      ...prev,
      [index]: !prev[index],
    }));
  };

  const toggleAll = () => {
    const expandedCount = Object.values(expandedSteps).filter((v) => v).length;
    const allExpanded = expandedCount === safeLangkah.length && safeLangkah.length > 0;
    
    if (allExpanded) {
      setExpandedSteps({});
    } else {
      const newState = {};
      safeLangkah.forEach((_, index) => {
        newState[index] = true;
      });
      setExpandedSteps(newState);
    }
  };

  const isAllExpanded = () => {
    const expandedCount = Object.values(expandedSteps).filter((v) => v).length;
    return expandedCount === safeLangkah.length && safeLangkah.length > 0;
  };

  return (
    <div className="accordion-container">
      <div className="accordion-header">
        <h3>Langkah-Langkah Memasak</h3>
        <button className="toggle-all-btn" onClick={toggleAll}>
          {isAllExpanded() ? 'Tutup Semua' : 'Buka Semua'}
        </button>
      </div>

      <div className="accordion-items">
        {safeLangkah.length > 0 ? (
          safeLangkah.map((step, index) => (
            <div key={index} className="accordion-item">
              <button
                className={`accordion-button ${
                  expandedSteps[index] ? 'active' : ''
                }`}
                onClick={() => toggleStep(index)}
              >
                <span className="step-number">Langkah {step.urutan}</span>
                <FaChevronDown className="chevron-icon" />
              </button>

              {expandedSteps[index] && (
                <div className="accordion-content">
                  <p>{step.keterangan}</p>
                </div>
              )}
            </div>
          ))
        ) : (
          <div className="accordion-item">
            <div className="accordion-content">Langkah-langkah belum tersedia.</div>
          </div>
        )}
      </div>
    </div>
  );
};

export default RecipeAccordion;
