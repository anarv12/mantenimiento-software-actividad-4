function mostrarTareas() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  const visibles = tareas.filter(function (t) {
    return filtroActual === "todas" || t.estado === filtroActual;
  });

  if (visibles.length === 0) {
    lista.innerHTML = "<li>No hay tareas para mostrar.</li>";
    return;
  }

  visibles.forEach(function (tarea) {
    const li = document.createElement("li");
    li.textContent = tarea.titulo + " - " + tarea.fecha + " - " + tarea.estado + " ";
    accionesTarea.forEach(function (agregar) {
      agregar(li, tarea);
    });
    lista.appendChild(li);
  });
}

mostrarTareas();