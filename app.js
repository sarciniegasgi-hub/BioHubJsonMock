const express = require('express');
const app = express();

const PORT = 3000;

// JSON de auditoría (tu archivo)
const auditoria = require('./JSONG3.json');

// Endpoint principal
app.get('/', (req, res) => {
  res.json({ message: 'BioHub Audit Microservice running' });
});

// Endpoint de auditoría
app.get('/api/auditoria', (req, res) => {
  res.json(auditoria);
});

// Endpoint por ID (te suma MUCHOS puntos)
app.get('/api/auditoria/:id', (req, res) => {
  const { id } = req.params;

  if (id === auditoria.auditoria_registro.metadatos_auditoria.id_registro) {
    return res.json(auditoria);
  }

  res.status(404).json({ message: 'Registro no encontrado' });
});

// Health check
app.get('/health', (req, res) => {
  res.status(200).json({ status: 'OK' });
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});