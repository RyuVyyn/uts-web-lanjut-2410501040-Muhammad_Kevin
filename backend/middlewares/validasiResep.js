const validasiResep = (req, res, next) => {
  const { bahan, langkah } = req.body;

  // Check if bahan array exists and has at least 1 item
  if (!Array.isArray(bahan) || bahan.length < 1) {
    return res.status(400).json({
      success: false,
      message: 'Minimal harus ada 1 item bahan (minimal 1 item di array bahan)',
      code: 'INVALID_BAHAN',
    });
  }

  // Check if langkah array exists and has at least 1 item
  if (!Array.isArray(langkah) || langkah.length < 1) {
    return res.status(400).json({
      success: false,
      message: 'Minimal harus ada 1 item langkah (minimal 1 item di array langkah)',
      code: 'INVALID_LANGKAH',
    });
  }

  next();
};

module.exports = validasiResep;
