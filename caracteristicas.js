// Esperamos a que los productos estén cargados
const urlParams = new URLSearchParams(window.location.search);
const idProducto = urlParams.get('id');

// Usamos el array 'productos' que viene de main.js
const producto = productos.find(p => p.id === idProducto);

if (producto) {
    document.getElementById('titulo-producto').innerText = producto.titulo;
    document.getElementById('imagen-producto').src = producto.imagen;
    document.getElementById('precio-producto').innerText = `$${producto.precio.toLocaleString()}`;
} else {
    document.querySelector('.contenedor-detalle').innerHTML = "<h1>Producto no encontrado</h1>";
}