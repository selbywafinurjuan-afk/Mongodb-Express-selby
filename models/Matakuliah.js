const mongoose = require('mongoose');

const matakuliahSchema = new mongoose.Schema({
  _id:      { type: Number },
  nama_mk:  { type: String, required: true, trim: true },
  pengajar: { type: String, required: true, trim: true },
}, { _id: false });

module.exports = mongoose.model('Matakuliah', matakuliahSchema, 'matakuliah');
