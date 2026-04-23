const mysql = require('mysql2/promise');
require('dotenv').config();

/**
 * Fungsi untuk membuat database yang diperlukan untuk project Resep Makanan Nusantara
 * Fungsi ini akan membuat database MySQL jika belum ada, dan melakukan sync tabel berdasarkan model
 */
async function createDatabase() {
  const dbName = process.env.DB_NAME || 'resep_makanan_nusantara';
  const dbUser = process.env.DB_USER || 'root';
  const dbPassword = process.env.DB_PASSWORD || '';
  const dbHost = process.env.DB_HOST || 'localhost';
  const dbPort = process.env.DB_PORT || 3306;

  let connection;

  try {
    console.log('Mencoba membuat database...');

    // Koneksi ke MySQL tanpa database tertentu untuk membuat database
    connection = await mysql.createConnection({
      host: dbHost,
      port: dbPort,
      user: dbUser,
      password: dbPassword,
    });

    // Buat database jika belum ada
    await connection.execute(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
    console.log(`✓ Database '${dbName}' berhasil dibuat atau sudah ada`);

    // Tutup koneksi awal
    await connection.end();

    // Koneksi ulang untuk sync model
    // Database sudah dibuat, cukup trigger connectDB untuk sync model
    const { connectDB } = require('../db/database');
    await connectDB();

    console.log('Database setup selesai!');

  } catch (error) {
    console.error('Error saat membuat database:', error.message);
    throw error;
  } finally {
    if (connection) {
      await connection.end();
    }
  }
}

// Ekspor fungsi agar bisa digunakan di tempat lain
module.exports = { createDatabase };

// Jika file ini dijalankan langsung (node createDatabase.js)
if (require.main === module) {
  createDatabase()
    .then(() => {
      console.log('Proses pembuatan database berhasil');
      process.exit(0);
    })
    .catch((error) => {
      console.error('Proses pembuatan database gagal:', error);
      process.exit(1);
    });
}