// Variable para saber en qué modo estamos
let modoActual = "login"; 

function cambiarAModoRegistro() {
    modoActual = "registro"; 
    const tituloModal = document.getElementById("titulo-modal");
    const btnAccion = document.getElementById("btn-accion-modal");
    
    if (tituloModal) tituloModal.innerText = "Registrarse";
    if (btnAccion) btnAccion.innerText = "Crear cuenta";
}

function procesarSesion() {
    const email = document.getElementById("user-email").value;
    if (!email) {
        alert("Por favor, ingresa un correo");
        return;
    }

    if (modoActual === "registro") {
        alert("Cuenta creada exitosamente para: " + email);

    } else {
        localStorage.setItem("usuario-logueado", email);
        alert("Sesión iniciada");
    }
    cerrarModal();
}
// 1. Abrir y cerrar modal
function abrirModal() { document.getElementById("modal-sesion").classList.remove("disabled"); }
function cerrarModal() { document.getElementById("modal-sesion").classList.add("disabled"); }

// 2. Procesar Login
function procesarSesion() {
    const email = document.getElementById("user-email").value;
    if(email) {
        localStorage.setItem("usuario-logueado", email);
        alert("Sesión iniciada");
        cerrarModal();
    }
}

// 3. Cambiar a modo registro 
function cambiarAModoRegistro() {
    const tituloModal = document.getElementById("titulo-modal");
    const btnAccion = document.getElementById("btn-accion-modal");
    
    if (tituloModal) tituloModal.innerText = "Registrarse";
    if (btnAccion) btnAccion.innerText = "Crear cuenta";
    console.log("Cambiado a modo registro");
}