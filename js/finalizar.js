/* ============================================================
PÁGINA DE FINALIZAR RESERVA
Muestra las prácticas seleccionadas, el total y confirma la reserva.
   ============================================================ */

function mostrarCarrito() {
    const carrito = obtenerCarrito();
    const lista = document.getElementById("lista-carrito");
    const total = document.getElementById("total-carrito");

  // Si no hay prácticas reservadas, mostramos un mensaje y salimos
    if (carrito.length === 0) {
    lista.innerHTML = `<p class="carrito-vacio">Aún no seleccionaste ninguna práctica. <a href="index.html">Ver prácticas disponibles</a></p>`;
    total.textContent = formatearPrecio(0);
    return;
    }

    lista.innerHTML = "";

    for (let i = 0; i < carrito.length; i++) {
    const item = carrito[i];

    lista.innerHTML += `
        <div class="item-carrito">
            <span class="item-nombre">${item.nombre}</span>
            <span>x ${item.cantidad} ${item.cantidad === 1 ? "clase" : "clases"}</span>
            <span class="item-precio">${formatearPrecio(item.precio * item.cantidad)}</span>
            <button onclick="quitarYMostrar(${item.id})" title="Quitar práctica">
                🗑️
            </button>
        </div>
    `;
    }

    total.textContent = formatearPrecio(calcularTotal());
}

// Quita la práctica y vuelve a dibujar la lista
function quitarYMostrar(id) {
    eliminarPractica(id);
    mostrarCarrito();
}

function finalizarReserva() {
    const nombre = document.getElementById("nombre").value;
    const email = document.getElementById("email").value;

    if (obtenerCarrito().length === 0) {
    Swal.fire({
        icon: "warning",
        title: "Sin prácticas seleccionadas",
        text: "Todavía no agregaste ninguna práctica a tu reserva.",
        confirmButtonColor: "#819A91"
    });
    return;
    }

    if (nombre === "" || email === "") {
    Swal.fire({
        icon: "error",
        title: "Faltan datos",
        text: "Por favor, completá tu nombre y tu email para confirmar tu lugar.",
        confirmButtonColor: "#819A91"
    });
    return;
    }

  // Guardamos el total ANTES de vaciar las reservas
    const total = calcularTotal();
    vaciarCarrito();

    Swal.fire({
        icon: "success",
        title: "¡Tu lugar está reservado, " + nombre + "!",
        text: "Total a abonar en el estudio: " + formatearPrecio(total),
        confirmButtonText: "Volver al inicio",
        confirmButtonColor: "#819A91"
    }).then(function () {
        // .then se ejecuta cuando el usuario cierra el cartel
        window.location.href = "index.html";
    });
}

mostrarCarrito();
