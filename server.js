// server.js
import express from 'express';
import mongoose from 'mongoose';
import { engine } from 'express-handlebars';
import path from 'path';
import { fileURLToPath } from 'url';

// Importación de Routers
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';

// Configuración de __dirname
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Variables de entorno (o valores por defecto)
const PORT = process.env.PORT || 8080;
// IMPORTANTE: Reemplaza esta URL con tu string de conexión de MongoDB Atlas
const MONGO_URL = process.env.MONGO_URL || 'mongodb+srv://julian:julian0301@cluster0.ybhe3bp.mongodb.net/ecommerce';

// Inicialización de la app
const app = express();

// Middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'views'));

// Rutas
app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter); // Rutas de vistas

// Conexión a MongoDB
mongoose.connect(MONGO_URL)
    .then(() => {
        console.log('Conectado a MongoDB');
        // Iniciar el servidor
        app.listen(PORT, () => {
            console.log(`Servidor escuchando en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('Error al conectar a MongoDB:', err.message);
    });