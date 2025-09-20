const fs = require('fs').promises;
const path = require('path');

class ProductManager {
  constructor(filename = 'data/products.json') {
    this.path = path.resolve(filename);
  }

  async _readFile() {
    try {
      const content = await fs.readFile(this.path, 'utf-8');
      return JSON.parse(content || '[]');
    } catch (err) {
      if (err.code === 'ENOENT') {
        await this._writeFile([]);
        return [];
      }
      throw err;
    }
  }

  async _writeFile(data) {
    await fs.mkdir(path.dirname(this.path), { recursive: true });
    await fs.writeFile(this.path, JSON.stringify(data, null, 2), 'utf-8');
  }

  _generateId() {
    // Id único basado en timestamp + random (string)
    return `${Date.now()}-${Math.floor(Math.random()*1000)}`;
  }

  async getAll() {
    return await this._readFile();
  }

  async getById(id) {
    const items = await this._readFile();
    return items.find(p => String(p.id) === String(id)) || null;
  }

  async addProduct(productData) {
    const required = ['title','description','code','price','status','stock','category'];
    for (const field of required) {
      if (productData[field] === undefined) {
        throw new Error(`Falta campo requerido: ${field}`);
      }
    }

    const items = await this._readFile();

    // check code uniqueness (optional)
    if (items.some(p => p.code === productData.code)) {
      throw new Error('El code del producto ya existe');
    }

    const newProduct = {
      id: this._generateId(),
      title: productData.title,
      description: productData.description,
      code: productData.code,
      price: Number(productData.price),
      status: Boolean(productData.status),
      stock: Number(productData.stock),
      category: productData.category,
      thumbnails: Array.isArray(productData.thumbnails) ? productData.thumbnails : []
    };

    items.push(newProduct);
    await this._writeFile(items);
    return newProduct;
  }

  async updateProduct(id, updateData) {
    const items = await this._readFile();
    const idx = items.findIndex(p => String(p.id) === String(id));
    if (idx === -1) return null;

    // no permitir cambiar id
    const { id: _ignore, ...rest } = updateData;
    const updated = { ...items[idx], ...rest };
    // ensure types
    if (updated.price !== undefined) updated.price = Number(updated.price);
    if (updated.stock !== undefined) updated.stock = Number(updated.stock);
    if (updated.status !== undefined) updated.status = Boolean(updated.status);
    if (updated.thumbnails && !Array.isArray(updated.thumbnails)) {
      updated.thumbnails = [];
    }

    items[idx] = updated;
    await this._writeFile(items);
    return updated;
  }

  async deleteProduct(id) {
    const items = await this._readFile();
    const idx = items.findIndex(p => String(p.id) === String(id));
    if (idx === -1) return false;
    items.splice(idx,1);
    await this._writeFile(items);
    return true;
  }
}

module.exports = ProductManager;
