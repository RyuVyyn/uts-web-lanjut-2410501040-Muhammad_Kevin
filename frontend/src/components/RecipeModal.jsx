import React, { useState } from 'react';
import '../styles/RecipeModal.css';

const RecipeModal = ({ isOpen, onClose, onSubmit }) => {
  const [formData, setFormData] = useState({
    nama: '',
    deskripsi: '',
    kategori: 'Makanan Utama',
    tingkatKesulitan: 'Mudah',
    waktuMemasak: 30,
    bahan: [{ item: '', jumlah: '', satuan: 'gr' }],
    langkah: [{ urutan: 1, keterangan: '' }],
  });

  const [showConfirm, setShowConfirm] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: name === 'waktuMemasak' ? parseInt(value) : value,
    }));
  };

  const handleBahanChange = (index, field, value) => {
    const newBahan = [...formData.bahan];
    newBahan[index][field] = value;
    setFormData((prev) => ({
      ...prev,
      bahan: newBahan,
    }));
  };

  const handleLangkahChange = (index, value) => {
    const newLangkah = [...formData.langkah];
    newLangkah[index].keterangan = value;
    setFormData((prev) => ({
      ...prev,
      langkah: newLangkah,
    }));
  };

  const addBahan = () => {
    setFormData((prev) => ({
      ...prev,
      bahan: [...prev.bahan, { item: '', jumlah: '', satuan: 'gr' }],
    }));
  };

  const removeBahan = (index) => {
    if (formData.bahan.length > 1) {
      setFormData((prev) => ({
        ...prev,
        bahan: prev.bahan.filter((_, i) => i !== index),
      }));
    }
  };

  const addLangkah = () => {
    setFormData((prev) => ({
      ...prev,
      langkah: [
        ...prev.langkah,
        { urutan: prev.langkah.length + 1, keterangan: '' },
      ],
    }));
  };

  const removeLangkah = (index) => {
    if (formData.langkah.length > 1) {
      setFormData((prev) => ({
        ...prev,
        langkah: prev.langkah.filter((_, i) => i !== index),
      }));
    }
  };

  const isFormValid = () => {
    return (
      formData.nama.trim() &&
      formData.bahan.length > 0 &&
      formData.bahan.every((b) => b.item && b.jumlah && b.satuan) &&
      formData.langkah.length > 0 &&
      formData.langkah.every((l) => l.keterangan.trim())
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!isFormValid()) {
      alert('Pastikan semua field terisi dengan benar!');
      return;
    }
    setShowConfirm(true);
  };

  const confirmSubmit = async () => {
    try {
      await onSubmit(formData);
      setShowConfirm(false);
      setFormData({
        nama: '',
        deskripsi: '',
        kategori: 'Makanan Utama',
        tingkatKesulitan: 'Mudah',
        waktuMemasak: 30,
        bahan: [{ item: '', jumlah: '', satuan: 'gr' }],
        langkah: [{ urutan: 1, keterangan: '' }],
      });
      onClose();
    } catch (error) {
      console.error('Submit error:', error);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="modal-overlay-recipe" onClick={onClose}>
        <div className="modal-recipe" onClick={(e) => e.stopPropagation()}>
          <div className="modal-header">
            <h2>Tambah Resep Baru</h2>
            <button className="close-btn" onClick={onClose}>
              ✕
            </button>
          </div>

          <form onSubmit={handleSubmit} className="recipe-form">
            {/* Basic Info */}
            <div className="form-section">
              <h3>Informasi Dasar</h3>

              <div className="form-group">
                <label>Nama Resep *</label>
                <input
                  type="text"
                  name="nama"
                  value={formData.nama}
                  onChange={handleInputChange}
                  placeholder="Masukkan nama resep"
                  required
                />
              </div>

              <div className="form-group">
                <label>Deskripsi</label>
                <textarea
                  name="deskripsi"
                  value={formData.deskripsi}
                  onChange={handleInputChange}
                  placeholder="Deskripsi resep (opsional)"
                  rows="3"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label>Kategori *</label>
                  <select
                    name="kategori"
                    value={formData.kategori}
                    onChange={handleInputChange}
                  >
                    <option>Makanan Utama</option>
                    <option>Snack</option>
                    <option>Minuman</option>
                    <option>Dessert</option>
                    <option>Sup</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Tingkat Kesulitan *</label>
                  <select
                    name="tingkatKesulitan"
                    value={formData.tingkatKesulitan}
                    onChange={handleInputChange}
                  >
                    <option>Mudah</option>
                    <option>Sedang</option>
                    <option>Sulit</option>
                  </select>
                </div>

                <div className="form-group">
                  <label>Waktu Memasak (menit) *</label>
                  <input
                    type="number"
                    name="waktuMemasak"
                    value={formData.waktuMemasak}
                    onChange={handleInputChange}
                    min="5"
                    max="480"
                  />
                </div>
              </div>
            </div>

            {/* Bahan */}
            <div className="form-section">
              <div className="section-header">
                <h3>Bahan-Bahan *</h3>
                <span className="min-alert">
                  {formData.bahan.length < 1
                    ? '❌ Minimal 1 bahan'
                    : '✓ ' + formData.bahan.length}
                </span>
              </div>

              {formData.bahan.map((bahan, idx) => (
                <div key={idx} className="dynamic-form-group">
                  <input
                    type="text"
                    placeholder="Nama bahan"
                    value={bahan.item}
                    onChange={(e) => handleBahanChange(idx, 'item', e.target.value)}
                  />
                  <input
                    type="text"
                    placeholder="Jumlah"
                    value={bahan.jumlah}
                    onChange={(e) => handleBahanChange(idx, 'jumlah', e.target.value)}
                  />
                  <select
                    value={bahan.satuan}
                    onChange={(e) => handleBahanChange(idx, 'satuan', e.target.value)}
                  >
                    <option>gr</option>
                    <option>ml</option>
                    <option>buah</option>
                    <option>siung</option>
                    <option>sdm</option>
                    <option>sdt</option>
                  </select>
                  {formData.bahan.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeBahan(idx)}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}

              <button type="button" className="add-btn" onClick={addBahan}>
                + Tambah Bahan
              </button>
            </div>

            {/* Langkah */}
            <div className="form-section">
              <div className="section-header">
                <h3>Langkah-Langkah *</h3>
                <span className="min-alert">
                  {formData.langkah.length < 1
                    ? '❌ Minimal 1 langkah'
                    : '✓ ' + formData.langkah.length}
                </span>
              </div>

              {formData.langkah.map((langkah, idx) => (
                <div key={idx} className="dynamic-langkah-group">
                  <span className="step-number-input">Langkah {langkah.urutan}</span>
                  <textarea
                    placeholder="Keterangan langkah"
                    value={langkah.keterangan}
                    onChange={(e) => handleLangkahChange(idx, e.target.value)}
                    rows="2"
                  />
                  {formData.langkah.length > 1 && (
                    <button
                      type="button"
                      className="remove-btn"
                      onClick={() => removeLangkah(idx)}
                    >
                      ✕
                    </button>
                  )}
                </div>
              ))}

              <button type="button" className="add-btn" onClick={addLangkah}>
                + Tambah Langkah
              </button>
            </div>

            <div className="form-actions">
              <button type="button" className="cancel-btn" onClick={onClose}>
                Batal
              </button>
              <button
                type="submit"
                className={`submit-btn ${!isFormValid() ? 'disabled' : ''}`}
                disabled={!isFormValid()}
              >
                Tambah Resep
              </button>
            </div>
          </form>
        </div>
      </div>

      {showConfirm && (
        <div className="confirm-overlay" onClick={() => setShowConfirm(false)}>
          <div className="confirm-box" onClick={(e) => e.stopPropagation()}>
            <h3>Konfirmasi</h3>
            <p>Apakah Anda yakin ingin menambahkan resep ini?</p>
            <div className="confirm-actions">
              <button
                className="confirm-cancel"
                onClick={() => setShowConfirm(false)}
              >
                Batal
              </button>
              <button className="confirm-ok" onClick={confirmSubmit}>
                Ya, Tambahkan
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RecipeModal;
