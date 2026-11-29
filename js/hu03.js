function completarTarea(id) {
  const tarea = tareas.find(function (t) {
    return t.id === id;
  });

  if (tarea) {
    tarea.estado = "Completada";
    guardar();
    mostrarTareas();
  }
}

accionesTarea.push(function (li, tarea) {
  if (tarea.estado === "Pendiente") {
    const boton = document.createElement("button");
    boton.textContent = "Completar";
    boton.addEventListener("click", function () {
      completarTarea(tarea.id);
    });
    li.appendChild(boton);
  }
});

mostrarTareas();