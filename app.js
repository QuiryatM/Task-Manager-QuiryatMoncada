let tareas = [];
let tareasCompletadas = 0;
let totalTareas = 0;

const emojis = {
  Trabajo: "💼",
  Estudio: "📚",
  Personal: "🏠",
  Urgente: "🔴",
};

//Llamar al HTML

const inputNombTarea = document.getElementById("nombreTarea");
const btnSelecCategoria = document.getElementById("categoriaTareas");
const btnCrearT = document.getElementById("crearTarea");
const error = document.getElementById("mensajeError");
const limpiarT = document.getElementById("limpiarTareas");
const mensajeLimpiar = document.getElementById("mensajeLimpiar");
const listTareas = document.getElementById("listaTareas");
const totalT = document.getElementById("totalTareas");
const tareasCompl = document.getElementById("tareasCompletadas");
const categoriaO = document.getElementById("categoriaOtra");
const inputOtraCat = document.getElementById("otraCategoria");

btnCrearT.addEventListener("click", guardarTarea);

function guardarTarea() {
  error.textContent = "";
  error.style.display = "none";

  let tarea = inputNombTarea.value.trim();
  let categoria = btnSelecCategoria.value;

  if (categoria === "Otra") {
    categoria = document.getElementById("otraCategoria").value.trim();
  }

  if (tarea === "") {
    error.textContent = "Ingresa una tarea";
    error.style.display = "inline";
    return;
  } else {
    error.style.display = "none";
  }

  if (categoria === "") {
    error.textContent = "Selecciona una categoría";
    error.style.display = "inline";

    return;
  }

  //Agregar la tarea
  tareas.push(tarea + "/" + categoria + "/normal");

  console.log("Tarea agregada: " + tarea);
  console.log("Lista de tareas: " + tareas);

  inputNombTarea.value = "";
  btnSelecCategoria.value = "";
  inputOtraCat.value = "";
  categoriaO.style.display = "none";

  mostrarTareas();
}

function mostrarTareas() {
  // Limpiar lista
  listTareas.innerHTML = "";

  totalTareas = tareas.length;
  tareasCompletadas = 0;

  for (let i = 0; i < tareas.length; i++) {
    let partes = tareas[i].split("/");
    let texto = partes[0];
    let categoria = partes[1];
    let emoji = emojis[categoria] || "📌";
    let estado = partes[2];

    if (estado === "hecha") {
      tareasCompletadas++;
    }

    let clase = "";

    if (estado === "hecha") {
      clase = "marcarHecha";
    } else if (estado === "urgente") {
      clase = "urgente";
    }

    // Crear el <li> con los botones
    listTareas.innerHTML += 
    "<li class='" + clase + "'>" + emoji + " " + texto + " (" + categoria + ")" +
    " <button onclick='marcarHecha(" + i + ")'>Hecha</button>" +   
    " <button onclick='marcarUrgente(" + i + ")'>Urgente</button>" +
    " <button onclick='eliminarTarea(" + i + ")'>Eliminar</button>" + "</li>";
  }

  totalT.textContent = totalTareas;
  tareasCompl.textContent = tareasCompletadas;
}

function marcarHecha(i) {
  let partes = tareas[i].split("/");
  let texto = partes[0];
  let categoria = partes[1];
  let estado = partes[2];

  if (estado === "hecha") {
    estado = "normal";
  } else {
    estado = "hecha";
  }

  tareas[i] = texto + "/" + categoria + "/" + estado;

  mostrarTareas();
}

function marcarUrgente(i) {
  let partes = tareas[i].split("/");
  let texto = partes[0];
  let categoria = partes[1];
  let estado = partes[2];

  if (estado === "urgente") {
    estado = "normal";
  } else {
    estado = "urgente";
  }

  tareas[i] = texto + "/" + categoria + "/" + estado;

  mostrarTareas();
}

function eliminarTarea(i) {
  let confirmar = confirm("¿Seguro que quieres eliminar esta tarea?");

  if (confirmar) {
    tareas.splice(i, 1);
    mostrarTareas();
  }
}

function mostrarOtraCategoria() {
  if (btnSelecCategoria.value === "Otra") {
    categoriaO.style.display = "block";
  } else {
    categoriaO.style.display = "none";
    inputOtraCat.value = "";
  }
}

function limpiarTareas() {
  let completadas = 0;

  for (let i = 0; i < tareas.length; i++) {
    let partes = tareas[i].split("/");

    if (partes[2] === "hecha") {
      completadas++;
    }
  }

  if (completadas === 0) {
    mensajeLimpiar.textContent = "No hay tareas completadas";
    mensajeLimpiar.style.display = "inline";
    return;
  } else {
    mensajeLimpiar.style.display = "none";
  }

  let seguro = confirm(
    "Se eliminarán " + completadas + " tareas completadas ¿Continuar?",
  );

  if (seguro) {
    let nuevasTareas = [];

    for (let j = 0; j < tareas.length; j++) {
      let partes = tareas[j].split("/");

      // Solo guardar las que NO están hechas
      if (partes[2] !== "hecha") {
        nuevasTareas.push(tareas[j]);
      }
    }

    tareas = nuevasTareas;
    console.log("Se eliminaron " + completadas + " tareas completadas");

    mostrarTareas();
  }
}
