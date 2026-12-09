const contadorCarrito = document.getElementById("contador-carrito");
let carrito = JSON.parse(sessionStorage.getItem("carrito")) || [];

function actualizarContadorCarrito() {
    const totalUnidades = carrito.reduce(function (total, producto) {
        return total + producto.cantidad;
    }, 0);

    if (contadorCarrito) {
        contadorCarrito.textContent = totalUnidades;
    }
}
// Detecto clickss en los btn de las cards
document.addEventListener("click", function (event) {
    const boton = event.target.closest(".btn-agregar-carrito");

    if (!boton) {
        return;
    }
    const sesionIniciada = sessionStorage.getItem("sesionIniciada") === "true";

    if (!sesionIniciada) {
        alert("Para agregar productos al carrito, primero debes iniciar sesión.");
        window.location.href = "./login.html";
        return;
    }
    const tarjeta = boton.closest(".producto-card");
    const nombre = tarjeta.querySelector("h3").textContent;
    const precioTexto = tarjeta.querySelector(".producto-precio").textContent;
    const precio = Number(
        precioTexto.replace("$", "").replace(/\./g, "").trim()
    );

    const cantidad = Number(
        tarjeta.querySelector(".cantidad").textContent
    );

    const productoExistente = carrito.find(function (producto) {
        return producto.nombre === nombre;
    });

    if (productoExistente) {
        productoExistente.cantidad += cantidad;
    } else {
        carrito.push({
            nombre: nombre,
            precio: precio,
            cantidad: cantidad
        });
    }
    sessionStorage.setItem("carrito", JSON.stringify(carrito));
    actualizarContadorCarrito();
    alert(nombre + " se agregó al carrito.");
});
actualizarContadorCarrito();
