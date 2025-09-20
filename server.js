const express = require('express');
const app = express();
const port = 8080;

app.use(express.json());

// routers
const productsRouter = require('./routes/products.router');
const cartsRouter = require('./routes/carts.router');

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);

// salud simple
app.get('/', (req, res) => {
  res.send('API Productos & Carritos - servidor escuchando en puerto 8080');
});

app.listen(port, () => {
  console.log(`Servidor escuchando en http://localhost:${port}`);
});
