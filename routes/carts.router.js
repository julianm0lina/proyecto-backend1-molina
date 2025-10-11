// routes/carts.router.js
import { Router } from 'express';
import ProductManager from '../managers/ProductManager.js'; // <-- 1. Importación corregida
import path from 'path';
import { fileURLToPath } from 'url';

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// <-- 2. Instancia creada correctamente con la ruta al archivo
const productManager = new ProductManager(path.join(__dirname, '../data/products.json'));
// (Aquí también necesitarías un CartManager, pero por ahora usamos el ProductManager para validar)


// --- Rutas de ejemplo para el carrito ---

// Crear un nuevo carrito
router.post('/', (req, res) => {
    // Aquí iría la lógica para crear un carrito con tu CartManager
    res.status(201).json({ status: 'success', message: 'Carrito creado (lógica pendiente)' });
});

// Obtener un carrito por su ID
router.get('/:cid', (req, res) => {
    // Lógica para obtener un carrito por su ID
    const cartId = req.params.cid;
    res.json({ status: 'success', message: `Mostrando carrito ${cartId} (lógica pendiente)` });
});

// Agregar un producto a un carrito
router.post('/:cid/product/:pid', async (req, res) => {
    try {
        const cartId = parseInt(req.params.cid);
        const productId = parseInt(req.params.pid);

        // Validamos que el producto exista usando el ProductManager
        const products = await productManager.getProducts(); // Usamos la instancia correcta
        const productExists = products.some(p => p.id === productId);

        if (!productExists) {
            return res.status(404).json({ status: 'error', message: `Producto con ID ${productId} no encontrado` });
        }

        // Aquí iría la lógica para agregar el producto al carrito
        res.json({ status: 'success', message: `Producto ${productId} agregado al carrito ${cartId} (lógica pendiente)` });

    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});


export default router;