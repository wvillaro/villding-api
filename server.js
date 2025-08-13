require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());                 // para pruebas. Luego podemos restringir a tu dominio
app.use(express.json());

// Health check
app.get('/health', (req, res) => {
  res.json({ ok: true });
});

// --- Endpoints de ejemplo (ajústalos al path que uses en tu app) ---
app.get('/project/types', (_req, res) => {
  res.json([{ id: 1, name: 'Tipo A' }, { id: 2, name: 'Tipo B' }]);
});

app.get('/project/subtypes', (_req, res) => {
  res.json([
    { id: 10, project_type_id: 1, name: 'Sub A' },
    { id: 11, project_type_id: 2, name: 'Sub B' },
  ]);
});

// por si tu botón de "Crear cuenta" usa alguno de estos paths
app.post('/auth/register', (req, res) => {
  console.log('register payload:', req.body);
  res.json({ ok: true, userId: Date.now() });
});
app.post('/users', (req, res) => {
  console.log('users payload:', req.body);
  res.json({ ok: true, userId: Date.now() });
});

const PORT = process.env.PORT || 3000;       // Render pondrá PORT
app.listen(PORT, '0.0.0.0', () => {
  console.log(`API listening on http://localhost:${PORT}`);
});
