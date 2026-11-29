const contenedorFiltros = document.getElementById("filtros");

[
  ["todas", "Todas"],
  ["Pendiente", "Pendientes"],
  ["Completada", "Completadas"]
].forEach(function (filtro) {
  const boton = document.createElement("button");
  boton.textContent = filtro[1];
  boton.addEventListener("click", function () {
    filtroActual = filtro[0];
    mostrarTareas();
  });
  contenedorFiltros.appendChild(boton);
});

mostrarTareas();