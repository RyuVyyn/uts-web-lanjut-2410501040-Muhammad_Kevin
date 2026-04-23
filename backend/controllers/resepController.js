const { getResepModel } = require('../db/models');
const { Op } = require('sequelize');

// Helper function untuk parse bahan dan langkah dari JSON string atau object
const parseBahanLangkah = (data) => {
  if (!data) return [];
  
  // Jika sudah array, return langsung
  if (Array.isArray(data)) return data;
  
  // Jika string, coba parse sebagai JSON
  if (typeof data === 'string') {
    try {
      const parsed = JSON.parse(data);
      return Array.isArray(parsed) ? parsed : [];
    } catch (e) {
      return [];
    }
  }
  
  return [];
};

// GET all recipes dengan pagination, filter kategori dan tingkat kesulitan
exports.getAllResep = async (req, res) => {
  try {
    const Resep = getResepModel();
    const { page = 1, limit = 6, kategori, tingkatKesulitan } = req.query;

    // Build filter object
    let where = {};
    if (kategori && kategori !== 'Semua') {
      where.kategori = kategori;
    }
    if (tingkatKesulitan && tingkatKesulitan !== 'Semua') {
      where.tingkatKesulitan = tingkatKesulitan;
    }

    const offset = (page - 1) * limit;

    const { rows, count } = await Resep.findAndCountAll({
      where,
      limit: parseInt(limit),
      offset: offset,
      order: [['createdAt', 'DESC']],
      attributes: ['id', 'nama', 'deskripsi', 'kategori', 'tingkatKesulitan', 'waktuMemasak', 'bahan', 'langkah', 'createdAt', 'updatedAt'],
    });

    res.status(200).json({
      success: true,
      data: rows.map(r => ({
        id: r.id,
        nama: r.nama,
        deskripsi: r.deskripsi,
        kategori: r.kategori,
        tingkatKesulitan: r.tingkatKesulitan,
        waktuMemasak: r.waktuMemasak,
        bahan: parseBahanLangkah(r.bahan),
        langkah: parseBahanLangkah(r.langkah),
        createdAt: r.createdAt,
        updatedAt: r.updatedAt,
      })),
      pagination: {
        currentPage: parseInt(page),
        totalPages: Math.ceil(count / limit),
        totalRecords: count,
        recordsPerPage: parseInt(limit),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error mengambil data resep',
      error: error.message,
    });
  }
};

// GET single recipe by ID
exports.getResepById = async (req, res) => {
  try {
    const Resep = getResepModel();
    const { id } = req.params;
    const resep = await Resep.findByPk(id);

    if (!resep) {
      return res.status(404).json({
        success: false,
        message: 'Resep tidak ditemukan',
      });
    }

    res.status(200).json({
      success: true,
      data: {
        ...resep.dataValues,
        bahan: parseBahanLangkah(resep.bahan),
        langkah: parseBahanLangkah(resep.langkah),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error mengambil detail resep',
      error: error.message,
    });
  }
};

// POST create new recipe
exports.createResep = async (req, res) => {
  try {
    const Resep = getResepModel();
    const { nama, deskripsi, kategori, tingkatKesulitan, waktuMemasak, bahan, langkah } = req.body;

    // Basic field validation
    if (!nama || !kategori || !tingkatKesulitan) {
      return res.status(400).json({
        success: false,
        message: 'Field nama, kategori, dan tingkatKesulitan wajib diisi',
      });
    }

    const resepBaru = await Resep.create({
      nama,
      deskripsi,
      kategori,
      tingkatKesulitan,
      waktuMemasak: waktuMemasak || 30,
      bahan: Array.isArray(bahan) ? bahan : parseBahanLangkah(bahan),
      langkah: Array.isArray(langkah) ? langkah : parseBahanLangkah(langkah),
    });

    res.status(201).json({
      success: true,
      message: 'Resep berhasil ditambahkan',
      data: {
        ...resepBaru.dataValues,
        bahan: parseBahanLangkah(resepBaru.bahan),
        langkah: parseBahanLangkah(resepBaru.langkah),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error membuat resep baru',
      error: error.message,
    });
  }
};

// PUT update recipe
exports.updateResep = async (req, res) => {
  try {
    const Resep = getResepModel();
    const { id } = req.params;
    const updates = req.body;

    const resep = await Resep.findByPk(id);

    if (!resep) {
      return res.status(404).json({
        success: false,
        message: 'Resep tidak ditemukan',
      });
    }

    // Ensure bahan dan langkah are always arrays
    if (updates.bahan) {
      updates.bahan = Array.isArray(updates.bahan) ? updates.bahan : parseBahanLangkah(updates.bahan);
    }
    if (updates.langkah) {
      updates.langkah = Array.isArray(updates.langkah) ? updates.langkah : parseBahanLangkah(updates.langkah);
    }

    await resep.update(updates);

    res.status(200).json({
      success: true,
      message: 'Resep berhasil diperbarui',
      data: {
        ...resep.dataValues,
        bahan: parseBahanLangkah(resep.bahan),
        langkah: parseBahanLangkah(resep.langkah),
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error memperbarui resep',
      error: error.message,
    });
  }
};

// DELETE recipe
exports.deleteResep = async (req, res) => {
  try {
    const Resep = getResepModel();
    const { id } = req.params;

    const resep = await Resep.findByPk(id);

    if (!resep) {
      return res.status(404).json({
        success: false,
        message: 'Resep tidak ditemukan',
      });
    }

    await resep.destroy();

    res.status(200).json({
      success: true,
      message: 'Resep berhasil dihapus',
      data: resep,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error menghapus resep',
      error: error.message,
    });
  }
};

