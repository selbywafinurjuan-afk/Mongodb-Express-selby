const express = require('express');
const mongoose = require('mongoose');
const methodOverride = require('method-override');
const path = require('path');

const app = express();

// ─── Database Connection ───────────────────────────────────────────
mongoose.connect('mongodb://localhost:27017/Kampus', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('✅ MongoDB Connected: localhost:27017/Kampus'))
.catch(err => console.error('❌ MongoDB Error:', err));

// ─── Middleware ────────────────────────────────────────────────────
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(methodOverride('_method'));
app.use(express.static(path.join(__dirname, 'public')));

// ─── Routes ───────────────────────────────────────────────────────
const matakuliahRoutes = require('./routes/matakuliahRoutes');
const mahasiswaRoutes  = require('./routes/mahasiswaRoutes');
const dosenRoutes      = require('./routes/dosenRoutes');

app.get('/', (req, res) => res.redirect('/matakuliah'));
app.use('/matakuliah', matakuliahRoutes);
app.use('/mahasiswa', mahasiswaRoutes);
app.use('/dosen', dosenRoutes);

// ─── 404 Handler ──────────────────────────────────────────────────
app.use((req, res) => {
  res.status(404).render('partials/404');
});

// ─── Start Server ─────────────────────────────────────────────────
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
