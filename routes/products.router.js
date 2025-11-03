// routes/products.router.js
import { Router } from 'express';
import { ProductModel } from '../models/product.model.js';

const router = Router();

// GET /api/products (con paginación, filtros y sort)
router.get('/', async (req, res) => {
    try {
        const { limit = 10, page = 1, sort, query } = req.query;

        // Opciones de paginación
        const options = {
            page: parseInt(page, 10),
            limit: parseInt(limit, 10),
            lean: true
        };

        // Opciones de ordenamiento
        if (sort) {
            options.sort = { price: sort === 'asc' ? 1 : -1 };
        }

        // Filtro (query)
        // Buscamos por 'category' o por 'status' (disponibilidad)
        const filter = {};
        if (query) {
            filter.$or = [
                { category: query },
                { status: query === 'true' } // Asumiendo 'true' o 'false' para disponibilidad
            ];
        }

        // Paginación con Mongoose Paginate
        const result = await ProductModel.paginate(filter, options);

        // Construir links
        const baseUrl = req.protocol + '://' + req.get('host') + req.originalUrl.split('?')[0];
        
        const response = {
            status: 'success',
            payload: result.docs,
            totalPages: result.totalPages,
            prevPage: result.prevPage,
            nextPage: result.nextPage,
            page: result.page,
            hasPrevPage: result.hasPrevPage,
            hasNextPage: result.hasNextPage,
            prevLink: result.hasPrevPage ? `${baseUrl}?page=${result.prevPage}&limit=${limit}&sort=${sort || ''}&query=${query || ''}` : null,
            nextLink: result.hasNextPage ? `${baseUrl}?page=${result.nextPage}&limit=${limit}&sort=${sort || ''}&query=${query || ''}` : null
        };

        res.json(response);

    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

// --- Otros endpoints de productos (opcionales pero recomendados) ---

router.get('/:pid', async (req, res) => {
    try {
        const product = await ProductModel.findById(req.params.pid);
        if (!product) return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
        res.json({ status: 'success', payload: product });
    } catch (error) {
        res.status(500).json({ status: 'error', message: error.message });
    }
});

router.post('/', async (req, res) => {
    try {
        const newProduct = await ProductModel.create(req.body);
        res.status(201).json({ status: 'success', payload: newProduct });
    } catch (error) {
        res.status(400).json({ status: 'error', message: error.message });
    }
});

// ... (Aquí irían PUT y DELETE si los necesitas)

export default router;