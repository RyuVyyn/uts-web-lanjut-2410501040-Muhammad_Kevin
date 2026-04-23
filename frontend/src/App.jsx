import React, { useEffect } from 'react';
import axios from 'axios';
import { useRecipeFilter } from './hooks/useRecipeFilter';
import RecipeList from './components/RecipeList';
import FilterBar from './components/FilterBar';
import Pagination from './components/Pagination';
import RecipeModal from './components/RecipeModal';
import './App.css';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

function App() {
  const [isModalOpen, setIsModalOpen] = React.useState(false);
  const [toast, setToast] = React.useState(null);
  const {
    recipes,
    setRecipes,
    filters,
    currentPage,
    setPage,
    totalPages,
    setTotalPages,
    loading,
    setLoading,
    error,
    setError,
    addRecipe,
  } = useRecipeFilter();

  // Fetch recipes effect
  useEffect(() => {
    const fetchRecipes = async () => {
      setLoading(true);
      setError(null);

      try {
        const params = new URLSearchParams({
          page: currentPage,
          limit: 4,
          kategori: filters.kategori,
          tingkatKesulitan: filters.tingkatKesulitan,
        });

        const response = await axios.get(`${API_BASE_URL}/resepUMKM?${params}`);

        if (response.data.success) {
          setRecipes(response.data.data);
          setTotalPages(response.data.pagination.totalPages);
        }
      } catch (err) {
        console.error('Fetch error:', err);
        setError('Gagal mengambil data resep. Pastikan backend running.');
        showToast(
          'Error: ' + (err.message || 'Gagal mengambil data'),
          'error'
        );
      } finally {
        setLoading(false);
      }
    };

    fetchRecipes();
  }, [filters, currentPage, setRecipes, setTotalPages, setLoading, setError]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleAddRecipe = async (formData) => {
    try {
      const response = await axios.post(`${API_BASE_URL}/resepUMKM`, formData);

      if (response.data.success) {
        showToast('✓ Resep berhasil ditambahkan!', 'success');
        addRecipe(response.data.data);
        setPage(1);
      }
    } catch (err) {
      const errorMsg =
        err.response?.data?.message ||
        err.message ||
        'Gagal menambahkan resep';
      console.error('Add recipe error:', err);
      showToast('✗ ' + errorMsg, 'error');
      throw err;
    }
  };

  const handleDeleteRecipe = async (recipeId) => {
    if (window.confirm('Apakah Anda yakin ingin menghapus resep ini?')) {
      try {
        const response = await axios.delete(`${API_BASE_URL}/resepUMKM/${recipeId}`);

        if (response.data.success) {
          showToast('✓ Resep berhasil dihapus!', 'success');
          setRecipes((prevRecipes) =>
            prevRecipes.filter((recipe) => recipe.id !== recipeId)
          );
        }
      } catch (err) {
        const errorMsg =
          err.response?.data?.message ||
          err.message ||
          'Gagal menghapus resep';
        console.error('Delete recipe error:', err);
        showToast('✗ ' + errorMsg, 'error');
      }
    }
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <h1>NusaFood</h1>
          <p>Jelajahi koleksi resep tradi`sional Indonesia</p>
        </div>
      </header>

      <main className="app-main">
        <FilterBar onAddClick={() => setIsModalOpen(true)} />

        {loading && <div className="loading-state">Memuat resep...</div>}

        {error && <div className="error-state">{error}</div>}

        {!loading && recipes.length > 0 && (
          <>
            <RecipeList recipes={recipes} onDeleteRecipe={handleDeleteRecipe} />
            <Pagination totalPages={totalPages} />
          </>
        )}

        {!loading && recipes.length === 0 && !error && (
          <div className="empty-state">
            Tidak ada resep ditemukan. Coba ubah filter atau tambah resep baru.
          </div>
        )}
      </main>

      <RecipeModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleAddRecipe}
      />

      {toast && (
        <div className={`toast toast-${toast.type}`}>
          {toast.message}
        </div>
      )}
    </div>
  );
}

export default App;
