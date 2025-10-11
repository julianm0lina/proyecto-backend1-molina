// managers/ProductManager.js
import { promises as fs } from 'fs';

export default class ProductManager {
    constructor(path) {
        this.path = path;
    }

    async getProducts() {
        try {
            const data = await fs.readFile(this.path, 'utf-8');
            return JSON.parse(data);
        } catch (error) {
            if (error.code === 'ENOENT') {
                return [];
            }
            throw error;
        }
    }

    async addProduct(product) {
        const products = await this.getProducts();
        
        const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;

        const newProduct = {
            id: newId,
            title: product.title,
            description: product.description,
            price: product.price,
            thumbnail: product.thumbnail || [],
            code: product.code,
            stock: product.stock,
            status: true,
        };

        products.push(newProduct);
        await fs.writeFile(this.path, JSON.stringify(products, null, 2));
        return newProduct;
    }

    async deleteProduct(id) {
        let products = await this.getProducts();
        const productIndex = products.findIndex(p => p.id === id);

        if (productIndex === -1) {
            throw new Error(`Producto con ID ${id} no encontrado.`);
        }

        products.splice(productIndex, 1);
        await fs.writeFile(this.path, JSON.stringify(products, null, 2));
    }
}