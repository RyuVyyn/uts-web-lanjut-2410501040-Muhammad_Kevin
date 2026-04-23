/**
 * Modul untuk mengakses models
 * Models didefinisikan setelah connectDB dipanggil
 */

const getResepModel = () => {
  try {
    const { sequelize } = require('./database');
    // Model Resep sudah didefinisikan di sequelize.models oleh connectDB
    return sequelize.models.Resep;
  } catch (error) {
    throw new Error('Database belum diinisialisasi. Pastikan connectDB() sudah dipanggil.');
  }
};

module.exports = {
  getResepModel,
};
