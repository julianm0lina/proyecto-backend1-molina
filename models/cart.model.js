// models/cart.model.js
import mongoose from 'mongoose';

const cartSchema = new mongoose.Schema({
    products: [
        {
            product: {
                type: mongoose.Schema.Types.ObjectId,
                ref: 'products' // Referencia al modelo de productos
            },
            quantity: {
                type: Number,
                default: 1
            }
        }
    ]
});

// Middleware 'pre' para que 'find' y 'findOne' hagan populate automáticamente
cartSchema.pre('find', function() {
    this.populate('products.product');
});

cartSchema.pre('findOne', function() {
    this.populate('products.product');
});


export const CartModel = mongoose.model('carts', cartSchema);