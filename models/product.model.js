// models/product.model.js
import mongoose from 'mongoose';
import mongoosePaginate from 'mongoose-paginate-v2';

const productSchema = new mongoose.Schema({
    title: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    thumbnail: { type: String, default: 'No image' },
    code: { type: String, required: true, unique: true },
    stock: { type: Number, required: true },
    category: { type: String, required: true },
    status: { type: Boolean, default: true } // Disponibilidad (para el 'query')
});


// models/product.model.js (CÓDIGO CORRECTO FINAL)
// ...
productSchema.plugin(mongoosePaginate);

// Sin el tercer argumento, Mongoose buscará la colección 'products'
export const ProductModel = mongoose.model('products', productSchema);