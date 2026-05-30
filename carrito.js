// 1. Inicialización y Selección de elementos (Una sola vez)
let productosEnCarrito = JSON.parse(localStorage.getItem("productos-en-carrito")) || [];
const contenedorCarritoVacio = document.querySelector("#carrito-vacio");
const contenedorCarritoProductos = document.querySelector("#carrito-productos");
const contenedorCarritoAcciones = document.querySelector("#carrito-acciones");
const contenedorCarritoComprado = document.querySelector("#carrito-comprado");
const botonComprar = document.querySelector("#carrito-acciones-comprar");
const botonVaciar = document.querySelector("#carrito-acciones-vaciar");
const total = document.querySelector("#total");

// 2. Carga inicial
cargarProductosCarrito();

// 3. Funciones de Carga y Visualización
function cargarProductosCarrito() {
    if (productosEnCarrito && productosEnCarrito.length > 0) {
        contenedorCarritoVacio.classList.add("disabled");
        contenedorCarritoProductos.classList.remove("disabled");
        contenedorCarritoAcciones.classList.remove("disabled");
        contenedorCarritoComprado.classList.add("disabled");
        contenedorCarritoProductos.innerHTML = "";
        
        productosEnCarrito.forEach(producto => {
            const div = document.createElement("div");
            div.classList.add("carrito-producto");
            div.innerHTML = `
                <img class="carrito-producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
                <div class="carrito-producto-titulo"><h3>${producto.titulo}</h3></div>
                <div class="carrito-producto-cantidad">
                    <button class="cantidad-btn cantidad-restar" data-id="${producto.id}">-</button>
                    <p>${producto.cantidad}</p>
                    <button class="cantidad-btn cantidad-sumar" data-id="${producto.id}">+</button>
                </div>
                <div class="carrito-producto-precio"><p>$${producto.precio}</p></div>
                <div class="carrito-producto-subtotal"><p>$${producto.precio * producto.cantidad}</p></div>
                <button class="carrito-producto-eliminar" id="${producto.id}"><i class="bi bi-trash-fill"></i></button>
            `;
            contenedorCarritoProductos.append(div);
        });
        actualizarBotonesEliminar();
        actualizarTotal();
    } else {
        contenedorCarritoVacio.classList.remove("disabled");
        contenedorCarritoProductos.classList.add("disabled");
        contenedorCarritoAcciones.classList.add("disabled");
    }
}

// 4. Lógica del Botón Comprar
botonComprar.addEventListener("click", () => {
    if (!localStorage.getItem("usuario-logueado")) {
        swal("¡Atención!", "Debes iniciar sesión para comprar.", "warning");
        abrirModal();
        return;
    }
    if (!localStorage.getItem("datos-envio")) {
        pedirDatosEnvio();
        return;
    }
    finalizarCompra();
});
function pedirDatosEnvio() {
    // Usamos un elemento div para agrupar los inputs
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
        <input type="text" id="nombre" class="swal-input" placeholder="Nombre completo" style="margin-bottom:10px; width:100%; padding:8px;">
        <input type="text" id="celular" class="swal-input" placeholder="Número de celular" style="margin-bottom:10px; width:100%; padding:8px;">
        <input type="text" id="direccion" class="swal-input" placeholder="Dirección de envío" style="width:100%; padding:8px;">
    `;

    swal({
        title: "Datos de envío",
        content: wrapper,
        buttons: ["Cancelar", "Confirmar"],
    }).then((confirmado) => {
        if (confirmado) {
            const nombre = document.getElementById('nombre').value;
            const celular = document.getElementById('celular').value;
            const direccion = document.getElementById('direccion').value;

            if (nombre && celular && direccion) {
                // Guardamos todo como un objeto JSON
                const datosEnvio = { nombre, celular, direccion };
                localStorage.setItem("datos-envio", JSON.stringify(datosEnvio));
                
                finalizarCompra();
            } else {
                swal("Error", "Debes completar todos los campos", "error");
            }
        }
    });
}

function finalizarCompra() {
    productosEnCarrito = [];
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
    contenedorCarritoProductos.classList.add("disabled");
    contenedorCarritoAcciones.classList.add("disabled");
    contenedorCarritoComprado.classList.remove("disabled");
    swal("¡Compra realizada!", "Gracias por tu compra.", "success");
}

// 5. Funciones auxiliares
function actualizarTotal() {
    const totalCalculado = productosEnCarrito.reduce((acc, p) => acc + (p.precio * p.cantidad), 0);
    total.innerText = `$${totalCalculado}`;
}

function actualizarBotonesEliminar() {
    document.querySelectorAll(".carrito-producto-eliminar").forEach(b => b.addEventListener("click", e => {
        productosEnCarrito = productosEnCarrito.filter(p => p.id !== e.currentTarget.id);
        localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
        cargarProductosCarrito();
    }));
    document.querySelectorAll(".cantidad-btn").forEach(b => b.addEventListener("click", actualizarCantidad));
}

function actualizarCantidad(e) {
    const id = e.currentTarget.dataset.id;
    const producto = productosEnCarrito.find(p => p.id === id);
    if (producto) {
        producto.cantidad += e.currentTarget.classList.contains("cantidad-sumar") ? 1 : -1;
        if (producto.cantidad <= 0) productosEnCarrito = productosEnCarrito.filter(p => p.id !== id);
        localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
        cargarProductosCarrito();
    }
}

botonVaciar.addEventListener("click", () => {
    productosEnCarrito = [];
    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
    cargarProductosCarrito();
});