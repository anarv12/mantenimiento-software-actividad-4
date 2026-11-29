let tareas = JSON.parse(localStorage.getItem("tareas")) || [];
let filtroActual = "todas";
const accionesTarea = [];

function guardar() {
  localStorage.setItem("tareas", JSON.stringify(tareas));
}