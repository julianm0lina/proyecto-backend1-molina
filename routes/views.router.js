// routes/views.router.js
import { Router } from 'express';
import { ProductModel } from '../models/product.model.js';
import { CartModel } from '../models/cart.model.js';

const router = Router();

// Vista de Productos (con paginación)
router.get('/products', async (req, res) => {
    try {
        const { limit = 10, page = 1, sort, query } = req.query;

        // Misma lógica de paginación que la API
        const options = {
            page: parseInt(page, 10),
            limit: parseInt(limit, 10),
            lean: true
        };
        if (sort) {
            options.sort = { price: sort === 'asc' ? 1 : -1 };
        }
        const filter = {};
        if (query) {
            filter.$or = [
                { category: query },
                { status: query === 'true' }
            ];
        }

        const result = await ProductModel.paginate(filter, options);

        // Construir links para la vista
        const baseUrl = '/products';
        result.prevLink = result.hasPrevPage ? `${baseUrl}?page=${result.prevPage}&limit=${limit}&sort=${sort || ''}&query=${query || ''}` : null;
        result.nextLink = result.hasNextPage ? `${baseUrl}?page=${result.nextPage}&limit=${limit}&sort=${sort || ''}&query=${query || ''}` : null;
        
        res.render('products', {
            title: 'Lista de Productos',
            products: result.docs,
            pagination: result // Pasamos todo el objeto de paginación
        });

    } catch (error) {
        res.status(500).send('Error al cargar productos: ' + error.message);
    }
});

// Vista de Detalle de Producto
router.get('/products/:pid', async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.pid).lean();
        if (!product) return res.status(404).send('Producto no encontrado');
        
        res.render('productDetail', {
            title: product.title,
            product: product
        });
    } catch (error) {
        res.status(500).send('Error al cargar producto: ' + error.message);
    }
});

// Vista de Carrito Específico
router.get('/carts/:cid', async (req, res) => {
    try {
        const cart = await CartModel.findById(req.params.cid).lean();
        if (!cart) return res.status(404).send('Carrito no encontrado');
        
        res.render('cart', {
            title: 'Mi Carrito',
            cart: cart
        });
    } catch (error) {
        res.status(500).send('Error al cargar carrito: ' + error.message);
    }
});

// Redirección base
router.get('/', (req, res) => {
    res.redirect('/products');
});

export default router;