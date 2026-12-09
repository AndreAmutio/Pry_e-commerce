const paginas = [
    {
        titulo: "Inicio",
        direccion: "index.html"
    },
    {
        titulo: "Colección",
        direccion: "index.html#productos"
    },
    {
        titulo: "Alquimia",
        direccion: "alquimia.html"
    },
    {
        titulo: "Astral",
        direccion: "astral.html"
    },
    {
        titulo: "Nosotros",
        direccion: "nosotros.html"
    }
];

const navbarLinks = document.getElementById("navbar-links");

if (navbarLinks) {
    paginas.forEach(function (pagina) {
        const enlace = document.createElement("a");

        enlace.textContent = pagina.titulo;
        enlace.href = "./" + pagina.direccion;

        navbarLinks.appendChild(enlace);
    });
}

// MENU HAMBURGUESA

const botonMenu = document.getElementById("menu-toggle");

if (botonMenu && navbarLinks) {
    botonMenu.addEventListener("click", function () {
        const abierto = navbarLinks.classList.toggle("activo");

        botonMenu.setAttribute("aria-expanded", abierto);
        botonMenu.setAttribute(
            "aria-label",
            abierto ? "Cerrar menú" : "Abrir menú"
        );

        botonMenu.innerHTML = abierto
            ? '<i class="bi bi-x-lg"></i>'
            : '<i class="bi bi-list"></i>';
    });
}
