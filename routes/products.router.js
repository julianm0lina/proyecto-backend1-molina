// routes/products.router.js
import { Router } from 'express';
import ProductManager from '../managers/ProductManager.js';
import path from 'path';

const router = Router();
const __dirname = path.dirname(new URL(import.meta.url).pathname.substring(1));
const productManager = new ProductManager(path.join(__dirname, '../data/products.json'));

// Endpoint POST para crear un producto
router.post('/', async (req, res) => {
    try {
        const newProduct = await productManager.addProduct(req.body);
        
        // Emitimos el evento a todos los clientes con la lista actualizada
        const updatedProducts = await productManager.getProducts();
        req.io.emit('updateProducts', updatedProducts);

        res.status(201).json({ status: 'success', payload: newProduct });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// Endpoint DELETE para eliminar un producto
router.delete('/:pid', async (req, res) => {
    try {
        const productId = parseInt(req.params.pid);
        await productManager.deleteProduct(productId);

        // Emitimos el evento a todos los clientes con la lista actualizada
        const updatedProducts = await productManager.getProducts();
        req.io.emit('updateProducts', updatedProducts);

        res.status(200).json({ status: 'success', message: `Producto ID ${productId} eliminado` });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});


export default router;