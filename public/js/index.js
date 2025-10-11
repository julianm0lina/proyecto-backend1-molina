// public/js/index.js
const socket = io();

const productList = document.getElementById('productList');
const addProductForm = document.getElementById('addProductForm');
const deleteProductForm = document.getElementById('deleteProductForm');

socket.on('updateProducts', (products) => {
    productList.innerHTML = '';
    
    products.forEach(product => {
        const li = document.createElement('li');
        li.innerHTML = `
            <strong>ID:</strong> ${product.id} <br>
            <strong>Título:</strong> ${product.title} <br>
            <strong>Precio:</strong> $${product.price}
        `;
        productList.appendChild(li);
    });
});

addProductForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const formData = new FormData(addProductForm);
    const newProduct = {
        title: formData.get('title'),
        description: formData.get('description'),
        price: parseFloat(formData.get('price')),
        code: formData.get('code'),
        stock: parseInt(formData.get('stock')),
    };
    
    socket.emit('addProduct', newProduct);
    addProductForm.reset();
});

deleteProductForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const productId = document.querySelector('#deleteProductForm input[name="id"]').value;
    
    socket.emit('deleteProduct', productId);
    deleteProductForm.reset();
});