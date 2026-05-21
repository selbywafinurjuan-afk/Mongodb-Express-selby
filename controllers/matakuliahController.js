const Matakuliah = require('../models/Matakuliah');

// Helper: auto increment _id
async function getNextId() {
  const last = await Matakuliah.findOne().sort({ _id: -1 });
  return last ? last._id + 1 : 1;
}

// GET /matakuliah
exports.index = async (req, res) => {
  try {
    const data = await Matakuliah.find().sort({ _id: 1 });
    res.render('matakuliah/index', { data, title: 'Mata Kuliah', success: req.query.success || null });
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// GET /matakuliah/create
exports.createForm = (req, res) => {
  res.render('matakuliah/form', { title: 'Tambah Mata Kuliah', action: '/matakuliah', method: 'POST', data: {} });
};

// POST /matakuliah
exports.store = async (req, res) => {
  try {
    const { nama_mk, pengajar } = req.body;
    const _id = await getNextId();
    await Matakuliah.create({ _id, nama_mk, pengajar });
    res.redirect('/matakuliah?success=Data+berhasil+ditambahkan');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// GET /matakuliah/:id/edit
exports.editForm = async (req, res) => {
  try {
    const data = await Matakuliah.findById(req.params.id);
    if (!data) return res.status(404).render('partials/404');
    res.render('matakuliah/form', {
      title: 'Edit Mata Kuliah',
      action: `/matakuliah/${data._id}?_method=PUT`,
      method: 'POST',
      data,
    });
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// PUT /matakuliah/:id
exports.update = async (req, res) => {
  try {
    const { nama_mk, pengajar } = req.body;
    await Matakuliah.findByIdAndUpdate(req.params.id, { nama_mk, pengajar });
    res.redirect('/matakuliah?success=Data+berhasil+diperbarui');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// DELETE /matakuliah/:id
exports.destroy = async (req, res) => {
  try {
    await Matakuliah.findByIdAndDelete(req.params.id);
    res.redirect('/matakuliah?success=Data+berhasil+dihapus');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};
