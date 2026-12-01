// Chifa Dragón Dorado - lógica del formulario de pedidos

const formulario = document.getElementById("formPedido");
const mensaje = document.getElementById("mensaje");

formulario.addEventListener("submit", function (evento) {
  evento.preventDefault(); // evita que la página se recargue

  const nombre = document.getElementById("nombre").value.trim();
  const plato = document.getElementById("plato").value;
  const cantidad = document.getElementById("cantidad").value;

  mensaje.textContent =
    "✅ Gracias " + nombre + ", tu pedido de " + cantidad + " x " + plato + " fue registrado.";

  formulario.reset();
});
