const Mahasiswa = require('../models/Mahasiswa');
const Matakuliah = require('../models/Matakuliah');

async function getNextId() {
  const last = await Mahasiswa.findOne().sort({ _id: -1 });
  return last ? last._id + 1 : 1;
}

// GET /mahasiswa
exports.index = async (req, res) => {
  try {
    const data = await Mahasiswa.find().sort({ _id: 1 });
    res.render('mahasiswa/index', { data, title: 'Mahasiswa', success: req.query.success || null });
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// GET /mahasiswa/create
exports.createForm = async (req, res) => {
  const matakuliah = await Matakuliah.find().sort({ _id: 1 });
  res.render('mahasiswa/form', { title: 'Tambah Mahasiswa', action: '/mahasiswa', method: 'POST', data: {}, matakuliah });
};

// POST /mahasiswa
exports.store = async (req, res) => {
  try {
    const { nrp, nama, mk } = req.body;
    const _id = await getNextId();
    const mkArray = Array.isArray(mk) ? mk : mk ? [mk] : [];
    await Mahasiswa.create({ _id, nrp, nama, mk: mkArray });
    res.redirect('/mahasiswa?success=Data+berhasil+ditambahkan');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// GET /mahasiswa/:id/edit
exports.editForm = async (req, res) => {
  try {
    const data = await Mahasiswa.findById(req.params.id);
    if (!data) return res.status(404).render('partials/404');
    const matakuliah = await Matakuliah.find().sort({ _id: 1 });
    res.render('mahasiswa/form', {
      title: 'Edit Mahasiswa',
      action: `/mahasiswa/${data._id}?_method=PUT`,
      method: 'POST',
      data,
      matakuliah,
    });
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// PUT /mahasiswa/:id
exports.update = async (req, res) => {
  try {
    const { nrp, nama, mk } = req.body;
    const mkArray = Array.isArray(mk) ? mk : mk ? [mk] : [];
    await Mahasiswa.findByIdAndUpdate(req.params.id, { nrp, nama, mk: mkArray });
    res.redirect('/mahasiswa?success=Data+berhasil+diperbarui');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};

// DELETE /mahasiswa/:id
exports.destroy = async (req, res) => {
  try {
    await Mahasiswa.findByIdAndDelete(req.params.id);
    res.redirect('/mahasiswa?success=Data+berhasil+dihapus');
  } catch (err) {
    res.status(500).render('partials/error', { message: err.message });
  }
};
