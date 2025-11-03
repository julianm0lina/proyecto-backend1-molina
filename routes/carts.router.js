// routes/carts.router.js
import { Router } from 'express';
import { CartModel } from '../models/cart.model.js';

const router = Router();

// POST /api/carts (Crear un carrito nuevo)
router.post('/', async (req, res) => {
    try {
        const newCart = await CartModel.create({ products: [] });
        res.status(201).json({ status: 'success', payload: newCart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// GET /api/carts/:cid (Traer carrito con productos populados)
router.get('/:cid', async (req, res) => {
    try {
        const cart = await CartModel.findById(req.params.cid);
        // Gracias al middleware 'pre' en el modelo, ya viene populado
        if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// --- Requisitos de la Entrega Final ---

// DELETE api/carts/:cid/products/:pid
router.delete('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const cart = await CartModel.findById(cid);
        if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });

        // Filtrar el array de productos para sacar el producto
        cart.products = cart.products.filter(item => item.product.toString() !== pid);
        
        await cart.save();
        res.json({ status: 'success', message: 'Producto eliminado del carrito', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// PUT api/carts/:cid
router.put('/:cid', async (req, res) => {
    try {
        const { cid } = req.params;
        const { products } = req.body; // Espera un array de productos

        if (!Array.isArray(products)) {
            return res.status(400).json({ status: 'error', message: 'El input debe ser un array de productos' });
        }

        const cart = await CartModel.findByIdAndUpdate(
            cid,
            { products: products },
            { new: true } // Devuelve el documento actualizado
        );

        if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
        
        res.json({ status: 'success', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// PUT api/carts/:cid/products/:pid
router.put('/:cid/products/:pid', async (req, res) => {
    try {
        const { cid, pid } = req.params;
        const { quantity } = req.body;

        if (typeof quantity !== 'number' || quantity < 1) {
            return res.status(400).json({ status: 'error', message: 'La cantidad debe ser un número positivo' });
        }

        // Usamos findOneAndUpdate para eficiencia
        const cart = await CartModel.findOneAndUpdate(
            { _id: cid, 'products.product': pid }, // Busca el carrito Y el producto dentro
            { $set: { 'products.$.quantity': quantity } }, // Actualiza la cantidad
            { new: true }
        );

        if (!cart) {
            // Si no lo encuentra, puede ser que el producto no esté en el carrito
            // Opcionalmente, podrías agregarlo aquí
            return res.status(404).json({ status: 'error', message: 'Carrito o producto no encontrado' });
        }
        
        res.json({ status: 'success', payload: cart });

    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// DELETE api/carts/:cid
router.delete('/:cid', async (req, res) => {
    try {
        const { cid } = req.params;
        const cart = await CartModel.findByIdAndUpdate(
            cid,
            { products: [] }, // Establece el array de productos como vacío
            { new: true }
        );

        if (!cart) return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });

        res.json({ status: 'success', message: 'Carrito vaciado', payload: cart });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

export default router;