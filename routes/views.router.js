// routes/views.router.js
import { Router } from 'express';
import ProductManager from '../managers/ProductManager.js';
import path from 'path';
import { fileURLToPath } from 'url';

const router = Router();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const productManager = new ProductManager(path.join(__dirname, '../data/products.json'));


// RUTA MODIFICADA
router.get('/home', async (req, res) => {
    try {
        const products = await productManager.getProducts();
        res.render('home', { products, title: "Lista de Productos" });
    } catch (error) {
        res.status(500).send("Error al obtener los productos");
    }
});

// La otra ruta se mantiene igual
router.get('/realtimeproducts', (req, res) => {
    res.render('realTimeProducts', { 
        title: "Productos en Tiempo Real",
        isRealTime: true 
    });
});

export default router;