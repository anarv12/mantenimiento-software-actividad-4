document.getElementById("formulario").addEventListener("submit", function (evento) {
  evento.preventDefault();

  const titulo = document.getElementById("titulo").value.trim();
  const fecha = document.getElementById("fecha").value;

  tareas.push({
    id: Date.now(),
    titulo: titulo,
    fecha: fecha,
    estado: "Pendiente"
  });

  guardar();
  this.reset();
  alert("Tarea registrada correctamente");

  if (typeof mostrarTareas === "function") {
    mostrarTareas();
  }
});