const formularioBusqueda = document.querySelector("#formularioBusqueda");
const campoBusqueda = document.querySelector("#campoBusqueda");

/* Elimina mayúsculas y tildes para facilitar la búsqueda */

function normalizarTexto(texto) {
    return texto
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();
}

/* Palabras relacionadas con cada página */

const paginas = [
    {
        palabras: [
            "inicio", "web", "internet", "navegador",
            "funcionamiento de la web", "url", "dirección web",
            "protocolo", "dominio", "ruta", "flujo general"
        ],
        destino: "index.html"
    },
    {
        palabras: [
            "solicitud", "solicitud http", "http", "https",
            "petición", "get", "post", "método get",
            "método post", "cabeceras"
        ],
        destino: "solicitud.html"
    },
    {
        palabras: [
            "servidor", "servidor web", "respuesta",
            "respuesta http", "código de estado",
            "200", "404", "500", "apache"
        ],
        destino: "servidor.html"
    },
    {
        palabras: [
            "renderizado", "renderizado html5", "html", "html5",
            "etiquetas", "etiquetas semánticas", "semántica",
            "header", "nav", "main", "section", "article", "footer"
        ],
        destino: "renderizado.html"
    },
    {
        palabras: [
            "ejemplo", "ejemplo práctico", "formulario",
            "página web", "página final", "video", "contenido"
        ],
        destino: "ejemplo.html"
    }
];

/* Funcionamiento de la búsqueda */

if (formularioBusqueda && campoBusqueda) {
    formularioBusqueda.addEventListener("submit", function (evento) {
        evento.preventDefault();

        const busqueda = normalizarTexto(campoBusqueda.value);

        if (busqueda === "") {
            campoBusqueda.setCustomValidity(
                "Escribe una palabra para realizar la búsqueda."
            );

            campoBusqueda.reportValidity();
            return;
        }

        const resultadoExacto = paginas.find(function (pagina) {
            return pagina.palabras.some(function (palabra) {
                return normalizarTexto(palabra) === busqueda;
            });
        });

        const resultadoParcial = paginas.find(function (pagina) {
            return pagina.palabras.some(function (palabra) {
                const palabraNormalizada = normalizarTexto(palabra);

                return palabraNormalizada.includes(busqueda) ||
                    busqueda.includes(palabraNormalizada);
            });
        });

        const resultado = resultadoExacto || resultadoParcial;

        if (resultado) {
            window.location.href = resultado.destino;
        } else {
            campoBusqueda.setCustomValidity(
                "No encontramos ese tema. Prueba con Web, URL, HTTP, servidor, HTML o formulario."
            );

            campoBusqueda.reportValidity();
        }
    });

    campoBusqueda.addEventListener("input", function () {
        campoBusqueda.setCustomValidity("");
    });
}


/* Funcionamiento del formulario de ejemplo */

const formularioEjemplo = document.querySelector("#formularioEjemplo");
const mensajeFormulario = document.querySelector("#mensajeFormulario");

if (formularioEjemplo && mensajeFormulario) {
    formularioEjemplo.addEventListener("submit", function (evento) {
        evento.preventDefault();

        if (!formularioEjemplo.checkValidity()) {
            formularioEjemplo.reportValidity();
            return;
        }

        mensajeFormulario.classList.remove("d-none");
        mensajeFormulario.setAttribute("tabindex", "-1");
        mensajeFormulario.focus();

        formularioEjemplo.reset();
    });

    formularioEjemplo.addEventListener("input", function () {
        mensajeFormulario.classList.add("d-none");
    });
}