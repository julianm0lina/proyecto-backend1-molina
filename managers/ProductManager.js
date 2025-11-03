const fs = require('fs').promises;

class ProductManager {
  constructor(path) {
    this.path = path;
  }

  async getAll() {
    try {
      const data = await fs.readFile(this.path, 'utf-8');
      return JSON.parse(data);
    } catch {
      return [];
    }
  }

  async saveAll(products) {
    await fs.writeFile(this.path, JSON.stringify(products, null, 2));
  }

  async addProduct(product) {
    const products = await this.getAll();
    const id = products.length ? products[products.length - 1].id + 1 : 1;
    const newProduct = { id, ...product };
    products.push(newProduct);
    await this.saveAll(products);
    return newProduct;
  }

  async deleteProduct(id) {
    const products = await this.getAll();
    const filtered = products.filter(p => p.id !== id);
    await this.saveAll(filtered);
  }
}

module.exports = ProductManager;
