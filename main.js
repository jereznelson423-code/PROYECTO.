//CREACION DE CARRO DE COMPRAS CON CATALOGO DE PRODUCTOS PARA PAGO Y ENTREGA A CLIENTES
//CATALOGO DE PRODUCTOS
const productos=[
{
    id:"Portatil-01",
    titulo:"Portatil Lenovo Slim 3 Core I3 1315U 8Gb Ram 512Gb Ssd 15,6 pulgadas Fhd",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/29717601/portatil-lenovo-slim-3-core-i3-1315u-8gb-ram-512gb-ssd-156-pulgadas-fhd.jpg?v=638910078073500000",
    categoria:{
        nombre:"portatil",
        id:"Portatiles"
    },
    precio: 1456900
},
{
    id:"Portatil-02",
    titulo:"Portatil Asus Ryzen 5 7520U Ram 16Gb Ssd 512Gb",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/30873180/portatil-asus-ryzen-5-7520u-ram-16gb-ssd-512gb.jpg?v=638934141619400000",
    categoria:{
        nombre:"portatil",
        id:"Portatiles"
    },
    precio:1976984
},
{
    id:"Portatil-03",
    titulo:"Portátil gamer ASUS TUF A15 AMD Ryzen 7 7445HS RAM 16 GB 512 GB SSD",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/33118089/Portatil-Gaming-ASUS-Gaming-A15-AMD-Ryzen-7-7445HS-RAM-16-GB-512-GB-SSD-FA506NCG-HN186W-3763033_b.jpg?v=639120381865670000",
    categoria:{
        nombre:"portatil",
        id:"Portatiles"
    },
    precio:3893934
},
{
    id:"Portatil-04",
    titulo:"Portátil LENOVO AMD Ryzen 5 7520U RAM 8 GB 512 GB SSD IdeaPad Slim 3",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/31374040/Computador-LENOVO-AMD-Ryzen-5-4-Nucleos-8-GB-RAM-512-GB-SSD-3402892_a.jpg?v=638962487650100000",
    categoria:{
        nombre:"portatil",
        id:"Portatiles"
    },
    precio:1971320
},
{
    id:"Celular-01",
    titulo:"SAMSUNG Galaxy A36 5G 256 GB 8 GB RAM Verde + Cargador",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/33129762/Celular-SAMSUNG-Galaxy-A36-256-GB-8-GB-RAM-VERDE-Buds-Core-3803893_a.jpg?v=639122913618900000",
    categoria:{
        nombre:"Celular",
        id:"Celulares"
    },
    precio:1139000
},
{
    id:"Celular-02",
    titulo:"Iphone 17 Pro Max 256Gb Plata Esim",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/31306665/iphone-17-pro-max-256gb-plata-esim.jpg?v=638961847094500000",
    categoria:{
        nombre:"Celular",
        id:"Celulares"
    },
    precio: 5622900
},
{
    id:"Celular-03",
    titulo:"Celular REALME Realme 12+ 5G 256 GB 8 GB RAM Verde",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/32517410/Celular-REALME-Realme-12-5G-256-GB-8-GB-RAM-Verde-CARGADOR-FUNDA-3539583_a.jpg?v=639065285345530000",
    categoria:{
        nombre:"Celular",
        id:"Celulares"
    },
    precio:1143948
},
{
    id:"Celular-04",
    titulo:"XIAOMI REDMI Note 15 Pro 5G 512 GB 8 GB RAM Morado",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/33188000/Celular-XIAOMI-REDMI-Note-15-Pro-5G-512-GB-8-GB-RAM-3800418_b.jpg?v=639125769887500000",
    categoria:{
        nombre:"Celular",
        id:"Celulares"
    },
    precio:1878453
},
{
    id:"Accesorio-01",
    titulo:"Mouse 530 Inalámbrico LENOVO",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/32657872/Mouse-Bluetooth-LENOVO-3523704_a.jpg?v=639080869959530000",
    categoria:{
        nombre:"Accesorio",
        id:"Accesorios"
    },
    precio: 68170
},
{
    id:"Accesorio-02",
    titulo:"Teclado Gamer Con Iluminación Rgb + Mouse Gamer Dpi",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/16356800/teclado-gamer-con-iluminacion-rgb-mouse-gamer-dpi.jpg?v=638103823138170000",
    categoria:{
        nombre:"Accesorio",
        id:"Accesorios"
    },
    precio:52486
},
{
    id:"Accesorio-03",
    titulo:"Cable De Carga Apple De Usb C A Lightning (1 M)",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/11522714/cable-de-carga-apple-de-usb-c-a-lightning-1-m.jpg?v=637771053223600000",
    categoria:{
        nombre:"Accesorio",
        id:"Accesorios"
    },
    precio:8000
},
{
    id:"Accesorio-04",
    titulo:"Base Profesional Para Portátil X Kim Bsdn Pro Con Doble Ventilador Y Soporte Ajustable",
    imagen:"https://exitocol.vtexassets.com/arquivos/ids/24317958/base-profesional-para-portatil-x-kim-bsdn-pro-con-doble-ventilador-y-soporte-ajustable.jpg?v=638605422759400000",
    categoria:{
        nombre:"Accesorio",
        id:"Accesorios"
    },
    precio:45900
},
{
    id:"Repuesto-01",
    titulo:"Memoria Ram Portátil Kingston Fury Impact Ddr4 8gb 3200mt/s Negro",
    imagen:"https://http2.mlstatic.com/D_NQ_NP_2X_718459-MLA99475101088_112025-F.webp",
    categoria:{
        nombre:"Repuesto",
        id:"Repuestos"
    },
    precio:264900
},
{
    id:"Repuesto-02",
    titulo:"Pantalla Lcd Amoled Con Marco Para Samsung Note 10 Plus N975",
    imagen:"https://http2.mlstatic.com/D_NQ_NP_2X_709847-MCO86028297087_062025-F.webp",
    categoria:{
        nombre:"Repuesto",
        id:"Repuestos"
    },
    precio:619919
},
{
    id:"Repuesto-03",
    titulo:"Ventiladores Asus Tuf Fx506 Fx506l Fx506lh Fx506li Gpu + Cpu",
    imagen:"https://http2.mlstatic.com/D_NQ_NP_2X_722588-MLA82512046013_022025-F.webp",
    categoria:{
        nombre:"Repuesto",
        id:"Repuestos"
    },
    precio:72675
},
{
    id:"Repuesto-04",
    titulo:"Bateria Para Samsung S22",
    imagen:"https://http2.mlstatic.com/D_NQ_NP_2X_641468-MCO99184389064_112025-F.webp",
    categoria:{
        nombre:"Repuesto",
        id:"Repuestos"
    },
    precio: 160000
}
];
//código Js
const contenedorProductos = document.querySelector("#contenedor-productos");
const botonesCategorias = document.querySelectorAll(".boton-categoria");
const tituloPrincipal = document.querySelector("#titulo-principal");
let botonesAgregar = document.querySelectorAll(".producto-agregar");
const numerito = document.querySelector("#numerito");

function cargarProductos(productosElegidos) {

    contenedorProductos.innerHTML = "";

    productosElegidos.forEach(producto => {

        const div = document.createElement("div");
        div.classList.add("producto");
        div.innerHTML = `
            <img class="producto-imagen" src="${producto.imagen}" alt="${producto.titulo}">
            <div class="producto-detalles">
                <h3 class="producto-titulo">${producto.titulo}</h3>
                <p class="producto-precio">$${producto.precio}</p>
                <a href="caracteristicas.html?id=${producto.id}" class="Ver-detalles">Ver Detalles</a>
                <button class="producto-agregar" id="${producto.id}">Agregar</button>
            </div>
        `;

        contenedorProductos.append(div);
    })

    actualizarBotonesAgregar();
}

cargarProductos(productos);

botonesCategorias.forEach(boton => {
    boton.addEventListener("click", (e) => {

        botonesCategorias.forEach(boton => boton.classList.remove("active"));
        e.currentTarget.classList.add("active");

        if (e.currentTarget.id != "todos") {
            const productoCategoria = productos.find(producto => producto.categoria.id === e.currentTarget.id);
            tituloPrincipal.innerText = productoCategoria.categoria.nombre;
            const productosBoton = productos.filter(producto => producto.categoria.id === e.currentTarget.id);
            cargarProductos(productosBoton);
        } else {
            tituloPrincipal.innerText = "Todos los productos";
            cargarProductos(productos);
        }

    })
});

function actualizarBotonesAgregar() {
    botonesAgregar = document.querySelectorAll(".producto-agregar");

    botonesAgregar.forEach(boton => {
        boton.addEventListener("click", agregarAlCarrito);
    });
}

let productosEnCarrito;

let productosEnCarritoLS = localStorage.getItem("productos-en-carrito");

if (productosEnCarritoLS) {
    productosEnCarrito = JSON.parse(productosEnCarritoLS);
    actualizarNumerito();
} else {
    productosEnCarrito = [];
}

function agregarAlCarrito(e) {
    const idBoton = e.currentTarget.id;
    const productoAgregado = productos.find(producto => producto.id === idBoton);

    if(productosEnCarrito.some(producto => producto.id === idBoton)) {
        const index = productosEnCarrito.findIndex(producto => producto.id === idBoton);
        productosEnCarrito[index].cantidad++;
    } else {
        productoAgregado.cantidad = 1;
        productosEnCarrito.push(productoAgregado);
    }

    actualizarNumerito();

    localStorage.setItem("productos-en-carrito", JSON.stringify(productosEnCarrito));
}

function actualizarNumerito() {
    let nuevoNumerito = productosEnCarrito.reduce((acc, producto) => acc + producto.cantidad, 0);
    numerito.innerText = nuevoNumerito;
}
