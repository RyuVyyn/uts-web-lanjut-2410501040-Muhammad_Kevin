const { DataTypes } = require('sequelize');

/**
 * Mendefinisikan model Resep
 * Factory function ini dipanggil setelah database diinisialisasi
 */
const createResepModel = (sequelize) => {
  const Resep = sequelize.define(
    'Resep',
    {
      id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true,
      },
      nama: {
        type: DataTypes.STRING(255),
        allowNull: false,
      },
      deskripsi: {
        type: DataTypes.TEXT,
        allowNull: true,
      },
      kategori: {
        type: DataTypes.ENUM('Makanan Utama', 'Snack', 'Minuman', 'Dessert', 'Sup'),
        allowNull: false,
      },
      tingkatKesulitan: {
        type: DataTypes.ENUM('Mudah', 'Sedang', 'Sulit'),
        allowNull: false,
      },
      waktuMemasak: {
        type: DataTypes.INTEGER,
        defaultValue: 30,
        allowNull: false,
      },
      bahan: {
        type: DataTypes.JSON,
        allowNull: false,
        defaultValue: [],
        comment: 'Array of {item, jumlah, satuan}',
      },
      langkah: {
        type: DataTypes.JSON,
        allowNull: false,
        defaultValue: [],
        comment: 'Array of {urutan, keterangan}',
      },
    },
    {
      tableName: 'reseps',
      timestamps: true,
    }
  );

  return Resep;
};

module.exports = createResepModel;

