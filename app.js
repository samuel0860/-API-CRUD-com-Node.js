const express = require('express');
const produtoRoutes = require('./routes/produtoRoutes');
const app = express();
app.use(express.json());
app.use('/produtos', produtoRoutes);
app.get('/', (req, res) => res.json({ status: 'ok' }));
module.exports = app;