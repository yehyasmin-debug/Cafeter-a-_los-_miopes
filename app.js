// ------------ EFECTOS DE ENTRADA Y SALIDA EN INPUTS ------------
function resaltar(input) {
    input.style.backgroundColor = "#efebe9";
}

function quitarResaltar(input) {
    input.style.backgroundColor = "white";
}

// ------------ CAMBIAR ENTRE OFERTA Y PEDIDO NORMAL ------------
function cambiarTipoPedido() {
    const tipo = document.getElementById("tipoPedido").value;

    document.getElementById("ofertasDiv").classList.add("d-none");
    document.getElementById("bebidaDiv").classList.add("d-none");
    document.getElementById("postreDiv").classList.add("d-none");

    if (tipo === "oferta") {
        document.getElementById("ofertasDiv").classList.remove("d-none");
    }
    if (tipo === "normal") {
        document.getElementById("bebidaDiv").classList.remove("d-none");
        document.getElementById("postreDiv").classList.remove("d-none");
    }
}

// ------------ MENSAJES DINÁMICOS ------------

function mostrarMensaje() {
    const bebida = document.getElementById("bebida").value;
    document.getElementById("mensajeBebida").textContent =
        bebida ? "Elegiste un delicioso " + bebida + " 😋" : "";
}

function mostrarMensajePostre() {
    const postre = document.getElementById("postre").value;
    document.getElementById("mensajePostre").textContent =
        postre ? "¡Buen gusto! " + postre + " 😍" : "";
}

// ----------- MENSAJE DE OFERTA PERSONALIZADO -----------
function mostrarMensajeOferta() {
    const oferta = document.getElementById("oferta").value;
    const mensaje = document.getElementById("mensajeOferta");

    switch (oferta) {
        case "Capuchino + brownie":
            mensaje.textContent = "¡Disfruta de un Capuchino acompañado de un delicioso brownie! 🎉";
            break;
        case "Latte + Latte":
            mensaje.textContent = "¡Dos Latte para duplicar tu energía y sabor! ☕☕";
            break;
        case "Americano + Cheesecake":
            mensaje.textContent = "¡Un Americano con Cheesecake, la combinación perfecta! 😋";
            break;
        default:
            mensaje.textContent = "";
    }
}

// ------------ VALIDACIÓN DEL FORMULARIO ------------
document.getElementById("pedidoForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let valido = true;

    const nombre = document.getElementById("nombre").value.trim();
    const email = document.getElementById("email").value.trim();
    const direccion = document.getElementById("direccion").value.trim();
    const tipo = document.getElementById("tipoPedido").value;

    // MOSTRAR ERRORES
    if (nombre.length < 3) {
        document.getElementById("errorNombre").classList.remove("d-none");
        valido = false;
    } else document.getElementById("errorNombre").classList.add("d-none");

    const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexEmail.test(email)) {
        document.getElementById("errorEmail").classList.remove("d-none");
        valido = false;
    } else document.getElementById("errorEmail").classList.add("d-none");

    if (direccion.length < 5) {
        document.getElementById("errorDireccion").classList.remove("d-none");
        valido = false;
    } else document.getElementById("errorDireccion").classList.add("d-none");

    // VALIDAR TIPO
    if (tipo === "") {
        document.getElementById("errorTipo").classList.remove("d-none");
        valido = false;
    } else document.getElementById("errorTipo").classList.add("d-none");

    // SI ES OFERTA
    if (tipo === "oferta") {
        const oferta = document.getElementById("oferta").value;
        if (oferta === "") {
            document.getElementById("errorOferta").classList.remove("d-none");
            valido = false;
        } else {
            document.getElementById("errorOferta").classList.add("d-none");
        }
    }

    // SI ES NORMAL
    if (tipo === "normal") {
        const bebida = document.getElementById("bebida").value;
        const postre = document.getElementById("postre").value;

        if (bebida === "") {
            document.getElementById("errorBebida").classList.remove("d-none");
            valido = false;
        } else {
            document.getElementById("errorBebida").classList.add("d-none");
        }

        if (postre === "") {
            document.getElementById("errorPostre").classList.remove("d-none");
            valido = false;
        } else {
            document.getElementById("errorPostre").classList.add("d-none");
        }
    }

    // SI TODO BIEN → REDIRECCIONA
    if (valido) window.location.href = "resultado.html";
});
