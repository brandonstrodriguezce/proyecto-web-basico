const productos = [
    { id: 1, nombre: "Laptop", precio: 2500 },
    { id: 2, nombre: "Mouse", precio: 50 },
    { id: 3, nombre: "Teclado", precio: 120 },
    { id: 4, nombre: "Monitor", precio: 800 },
    { id: 5, nombre: "Audífonos", precio: 200 }
];

const contenedor = document.getElementById("contenedor");
const buscador = document.getElementById("buscador");
const total = document.getElementById("total");
const filtrados = document.getElementById("filtrados");

function renderizar(lista) {
    contenedor.innerHTML = "";

    lista.forEach(producto => {
        contenedor.innerHTML += `
            <div class="tarjeta">
                <h3>${producto.nombre}</h3>
                <p>Precio: $${producto.precio}</p>
                <button>Comprar</button>
            </div>
        `;
    });

    filtrados.textContent = lista.length;
}

buscador.addEventListener("input", () => {
    const texto = buscador.value.toLowerCase();

    const resultado = productos.filter(producto =>
        producto.nombre.toLowerCase().includes(texto)
    );

    renderizar(resultado);
});

total.textContent = productos.length;
renderizar(productos);

console.log("Productos cargados correctamente:", productos);