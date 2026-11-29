function mostrarTareas() {
  const lista = document.getElementById("lista");
  lista.innerHTML = "";

  if (tareas.length === 0) {
    lista.innerHTML = "<li>No hay tareas registradas.</li>";
    return;
  }

  tareas.forEach(function (tarea) {
    const li = document.createElement("li");
    li.textContent = tarea.titulo + " - " + tarea.fecha + " - " + tarea.estado;
    lista.appendChild(li);
  });
}

mostrarTareas();
