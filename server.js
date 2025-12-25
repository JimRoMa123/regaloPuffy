const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

// Servir archivos estáticos
app.use(express.static('public'));

// Ruta principal
app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`✨ Servidor mágico corriendo en http://localhost:${PORT}`);
  console.log(`🎄 La página de Puffy está lista para ser vista 🦉`);
});
