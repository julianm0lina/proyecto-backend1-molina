// public/js/index.js

// Función para agregar un producto al carrito
async function addToCart(productId) {
    // IMPORTANTE: Pedimos el ID del carrito al usuario.
    // En una app real, esto se manejaría con sesiones o cookies.
    const cartId = prompt("Por favor, ingresa tu ID de Carrito:", "65xxxxx...");
    
    if (!cartId) {
        alert("Necesitas un ID de carrito para agregar productos.");
        return;
    }

    try {
        // Primero, verificamos si el producto YA está en el carrito
        const cartRes = await fetch(`/api/carts/${cartId}`);
        const cartData = await cartRes.json();
        
        if (cartData.status !== 'success') {
            alert('Error: No se pudo encontrar el carrito.');
            return;
        }

        const productInCart = cartData.payload.products.find(item => item.product._id === productId);

        let response;
        if (productInCart) {
            // Si ya está, actualizamos la cantidad (PUT a .../products/:pid)
            response = await fetch(`/api/carts/${cartId}/products/${productId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ quantity: productInCart.quantity + 1 })
            });
        } else {
            // Si no está, lo agregamos (PUT a /api/carts/:cid)
            // (Esta es una implementación. La entrega pide PUT para actualizar SÓLO cantidad)
            // La forma más fácil es tener un endpoint POST /api/carts/:cid/products/:pid no requerido
            // Usaremos el PUT a la cantidad, asumiendo que el producto debe existir.
            
            // Para cumplir estrictamente, usaremos el PUT /:cid
            const updatedProducts = [...cartData.payload.products.map(p => ({ product: p.product._id, quantity: p.quantity })), { product: productId, quantity: 1 }];
            response = await fetch(`/api/carts/${cartId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ products: updatedProducts })
            });
        }

        const data = await response.json();
        if (data.status === 'success') {
            alert('Producto agregado/actualizado en el carrito!');
        } else {
            alert('Error al agregar producto: ' + data.message);
        }

    } catch (error) {
        alert('Error de conexión: ' + error.message);
    }
}

// Función para vaciar el carrito
async function emptyCart(cartId) {
    if (!confirm('¿Estás seguro de que quieres vaciar el carrito?')) return;

    try {
        const response = await fetch(`/api/carts/${cartId}`, {
            method: 'DELETE'
        });
        const data = await response.json();

        if (data.status === 'success') {
            alert('Carrito vaciado');
            location.reload(); // Recargar la página del carrito
        } else {
            alert('Error al vaciar carrito: ' + data.message);
        }
    } catch (error) {
        alert('Error de conexión: ' + error.message);
    }
}