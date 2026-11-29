function eliminarTarea(id) {
  tareas = tareas.filter(function (t) {
    return t.id !== id;
  });
  guardar();
  mostrarTareas();
}

accionesTarea.push(function (li, tarea) {
  const boton = document.createElement("button");
  boton.textContent = "Eliminar";
  boton.addEventListener("click", function () {
    eliminarTarea(tarea.id);
  });
  li.appendChild(boton);
});

mostrarTareas();