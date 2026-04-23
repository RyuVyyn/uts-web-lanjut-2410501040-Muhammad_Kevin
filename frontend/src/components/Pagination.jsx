import React from 'react';
import { useRecipeFilter } from '../hooks/useRecipeFilter';
import '../styles/Pagination.css';

const Pagination = ({ totalPages }) => {
  const { currentPage, setPage } = useRecipeFilter();

  const getPageNumbers = () => {
    const pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
      for (let i = 1; i <= totalPages; i++) {
        pages.push(i);
      }
    } else {
      if (currentPage <= 3) {
        for (let i = 1; i <= maxVisible; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      } else if (currentPage >= totalPages - 2) {
        pages.push(1);
        pages.push('...');
        for (let i = totalPages - maxVisible + 1; i <= totalPages; i++) {
          pages.push(i);
        }
      } else {
        pages.push(1);
        pages.push('...');
        for (let i = currentPage - 1; i <= currentPage + 1; i++) {
          pages.push(i);
        }
        pages.push('...');
        pages.push(totalPages);
      }
    }

    return pages;
  };

  const handlePrevious = () => {
    if (currentPage > 1) setPage(currentPage - 1);
  };

  const handleNext = () => {
    if (currentPage < totalPages) setPage(currentPage + 1);
  };

  if (totalPages <= 1) return null;

  return (
    <div className="pagination">
      <button
        className="pagination-btn prev-btn"
        onClick={handlePrevious}
        disabled={currentPage === 1}
      >
        ← Sebelumnya
      </button>

      <div className="page-numbers">
        {getPageNumbers().map((page, idx) => (
          <React.Fragment key={idx}>
            {page === '...' ? (
              <span className="ellipsis">...</span>
            ) : (
              <button
                className={`page-btn ${
                  currentPage === page ? 'active' : ''
                }`}
                onClick={() => typeof page === 'number' && setPage(page)}
              >
                {page}
              </button>
            )}
          </React.Fragment>
        ))}
      </div>

      <button
        className="pagination-btn next-btn"
        onClick={handleNext}
        disabled={currentPage === totalPages}
      >
        Selanjutnya →
      </button>
    </div>
  );
};

export default Pagination;
