let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
let filtroActual = "todas";

function guardar() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}