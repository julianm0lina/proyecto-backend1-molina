const express = require('express');
const router = express.Router();
const CartManager = require('../managers/CartManager');
const ProductManager = require('../managers/ProductManager');

const cm = new CartManager();
const pm = new ProductManager();

// Crear carrito
router.post('/', async (req, res) => {
  try {
    const created = await cm.createCart();
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Obtener carrito por id (lista de productos)
router.get('/:cid', async (req, res) => {
  try {
    const cart = await cm.getCartById(req.params.cid);
    if (!cart) return res.status(404).json({ error: 'Carrito no encontrado' });
    res.json(cart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Agregar producto al carrito (incrementa quantity si existe)
router.post('/:cid/product/:pid', async (req, res) => {
  try {
    const { cid, pid } = req.params;

    // opcion: validar que el producto existe
    const product = await pm.getById(pid);
    if (!product) return res.status(404).json({ error: 'Producto no encontrado (no se puede agregar al carrito)' });

    const updatedCart = await cm.addProductToCart(cid, pid, 1);
    if (!updatedCart) return res.status(404).json({ error: 'Carrito no encontrado' });
    res.json(updatedCart);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;
