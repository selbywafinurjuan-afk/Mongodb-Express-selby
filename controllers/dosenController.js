const Dosen = require('../models/Dosen');

async function getNextId() {
  const last = await Dosen.findOne().sort({ _id: -1 });
  return last ? last._id + 1 : 1;
}

// GET /dosen
exports.index = async (req, res) => {
  try {
    const data = await Dosen.find().sort({ _id: 1 });
    res.render('dosen/index', { data, title: 'Dosen', success: req.query.success || null });
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// GET /dosen/create
exports.createForm = (req, res) => {
  res.render('dosen/form', { title: 'Tambah Dosen', action: '/dosen', method: 'POST', data: {} });
};

// POST /dosen
exports.store = async (req, res) => {
  try {
    const { nip, nama } = req.body;
    const _id = await getNextId();
    await Dosen.create({ _id, nip, nama });
    res.redirect('/dosen?success=Data+berhasil+ditambahkan');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// GET /dosen/:id/edit
exports.editForm = async (req, res) => {
  try {
    const data = await Dosen.findById(req.params.id);
    if (!data) return res.status(404).render('partials/404');
    res.render('dosen/form', {
      title: 'Edit Dosen',
      action: `/dosen/${data._id}?_method=PUT`,
      method: 'POST',
      data,
    });
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// PUT /dosen/:id
exports.update = async (req, res) => {
  try {
    const { nip, nama } = req.body;
    await Dosen.findByIdAndUpdate(req.params.id, { nip, nama });
    res.redirect('/dosen?success=Data+berhasil+diperbarui');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// DELETE /dosen/:id
exports.destroy = async (req, res) => {
  try {
    await Dosen.findByIdAndDelete(req.params.id);
    res.redirect('/dosen?success=Data+berhasil+dihapus');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};
