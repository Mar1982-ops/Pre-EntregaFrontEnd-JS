
//Función q trae el carrito guardado. Si no hay nada, devuelve un array vacío.

function obtenerCarrito() {
    const carritoGuardado = localStorage.getItem("carrito");
    if (carritoGuardado === null) {
        return [];
    }
    return JSON.parse(carritoGuardado);  //texto -> array
}


//Guarda el carrito en localStorage.
function guardarCarrito(carrito) {
    localStorage.setItem("carrito", JSON.stringify(carrito)); //array -> texto
    actualizarContador();
}


function agregarPractica(id){
    const carrito = obtenerCarrito();

//Buscamos la práctica en el array de prácticas - Función "find" nativa y propia de JS
    const practica = practicas.find(function (p) {
        return p.id === id;
    });

//Buscamos si ya está en el carrito
    const itemEnCarrito = carrito.find(function (item) {
        return item.id ===id;
    });

    if (itemEnCarrito) {
        itemEnCarrito.cantidad = itemEnCarrito.cantidad + 1;
    } else {
        carrito.push({         //push:función propia de JS q agrega un elemento al array
            id: practica.id,
            nombre: practica.nombre,
            precio: practica.precio,
            cantidad: 1
        });
    }

    guardarCarrito(carrito);
    //Cartelito chico (toast) arriba a la derecha, se va solo, es un modal q aparece al costado durante unos seg.
    Swal.fire({
        toast: true,
        position: "top-end",
        icon: "success",
        title: "Agregaste: " + practica.nombre,
        showConfirmButton: false,
        timer: 1500
    });
}



function eliminarPractica(id) {
    const carrito = obtenerCarrito();

//filter se queda con todos MENOS el q tiene es id
    const carritoNuevo = carrito.filter(function (item) {   //filter:función nativa de JS q me "desprecia" el item q estoy haciendo referencia
        return item.id !== id;
    });

    guardarCarrito(carritoNuevo);
}

function vaciarCarrito() {
    guardarCarrito([]);
}

function calcularTotal(){
    const carrito = obtenerCarrito();
    let total = 0;

    for (let i = 0; i < carrito.length; i++) {
        total = total + carrito[i].precio * carrito[i].cantidad;
    }

    return total;
}


function contarPracticas() {
    const carrito = obtenerCarrito();
    let cantidad = 0;

    for (let i = 0; i < carrito.length; i++) {
        cantidad = cantidad + carrito[i].cantidad;
    }

    return cantidad;
}


function actualizarContador(){
    const contador = document.getElementById("contador-carrito");
    contador.textContent = contarPracticas();
}


function formatearPrecio(numero) {
    return "$" + numero.toLocaleString("es-AR");
}

actualizarContador();