const mongoose = require('mongoose');

const mahasiswaSchema = new mongoose.Schema({
  _id:   { type: Number },
  nrp:   { type: String, required: true, unique: true, trim: true },
  nama:  { type: String, required: true, trim: true },
  mk:    { type: [String], default: [] },
}, { _id: false });

module.exports = mongoose.model('Mahasiswa', mahasiswaSchema, 'mahasiswa');
