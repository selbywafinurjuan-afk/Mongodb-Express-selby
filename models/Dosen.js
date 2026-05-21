const mongoose = require('mongoose');

const dosenSchema = new mongoose.Schema({
  _id:  { type: Number },
  nip:  { type: String, required: true, unique: true, trim: true },
  nama: { type: String, required: true, trim: true },
}, { _id: false });

module.exports = mongoose.model('Dosen', dosenSchema, 'dosen');
