const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');
require('dotenv').config();

const dbName = process.env.DB_NAME || 'resep_makanan_nusantara';
const dbUser = process.env.DB_USER || 'root';
const dbPassword = process.env.DB_PASSWORD || '';
const dbHost = process.env.DB_HOST || 'localhost';
const dbPort = process.env.DB_PORT || 3306;

let sequelize = null;

/**
 * Fungsi untuk membuat database jika tidak ada
 */
const createDatabaseIfNotExists = async () => {
  let connection;
  try {
    // Koneksi ke MySQL tanpa database tertentu
    connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
    });

    // Buat database jika belum ada
    await connection.execute(
      `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    console.log(`✓ Database '${dbName}' berhasil dibuat atau sudah ada`);

    await connection.end();
    return true;
  } catch (error) {
    console.error(`✗ Error saat membuat database: ${error.message}`);
    throw error;
  }
};

/**
 * Inisialisasi Sequelize instance
 */
const initializeSequelize = () => {
  return new Sequelize(
    dbName,
    dbUser,
    dbPassword,
    {
      host: dbHost,
      port: dbPort,
      dialect: 'mysql',
      logging: false,
    }
  );
};

const connectDB = async () => {
  try {
    // Inisialisasi sequelize
    sequelize = initializeSequelize();

    // Coba authenticate
    await sequelize.authenticate();
    console.log(`✓ MySQL Connected: ${dbHost}`);
  } catch (error) {
    if (error.message.includes('Unknown database')) {
      console.log(`⚠ Database '${dbName}' tidak ditemukan, membuat database...`);
      
      try {
        // Buat database
        await createDatabaseIfNotExists();
        
        // Tutup connection lama jika ada
        if (sequelize) {
          await sequelize.close();
        }
        
        // Tunggu sebentar agar database benar-benar tersimpan
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // Inisialisasi sequelize ulang
        sequelize = initializeSequelize();
        
        // Authenticate kembali
        await sequelize.authenticate();
        console.log(`✓ MySQL Connected: ${dbHost}`);
      } catch (createError) {
        console.error(`✗ Error saat membuat database: ${createError.message}`);
        process.exit(1);
      }
    } else {
      console.error(`✗ Error connecting to MySQL: ${error.message}`);
      process.exit(1);
    }
  }

  try {
    // Import dan inisialisasi models
    const createResepModel = require('../models/ResepModel');
    createResepModel(sequelize);
    
    // Sync models dengan database
    await sequelize.sync({ alter: true });
    console.log('✓ Database synced');
    
    return sequelize;
  } catch (error) {
    console.error(`✗ Error syncing database: ${error.message}`);
    process.exit(1);
  }
};

// Export dengan getter untuk mengakses sequelize yang sudah diinisialisasi
module.exports = { 
  connectDB, 
  get sequelize() {
    if (!sequelize) {
      throw new Error('Database belum diinisialisasi. Panggil connectDB() terlebih dahulu.');
    }
    return sequelize;
  }
};

