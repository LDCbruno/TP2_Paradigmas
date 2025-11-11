import * as readlineSync from 'readline-sync';

type Estado = "Pendiente" | "En curso" | "Terminada" | "Cancelada";
type Dificultad = "Fácil" | "Medio" | "Difícil";

interface Tarea {
  titulo: string;
  descripcion?: string;
  estado: Estado;
  dificultad: Dificultad;
  fechaCreacion: string;
  ultimaEdicion: string;
  vencimiento?: string;
}

let tareas: Tarea[] = [];

function mostrarMenu(): void {
  console.log("\n===== MENU PRINCIPAL =====");
  console.log("1. Ver tareas");
  console.log("2. Agregar tarea");
  console.log("3. Editar tarea");
  console.log("4. Buscar tarea");
  console.log("0. Salir");
}

function agregarTarea(): void {
  const titulo = readlineSync.question("Titulo: ");
  const descripcion = readlineSync.question("Descripcion: ");
  const dif = readlineSync.question("Dificultad (Fácil/Medio/Difícil): ");
  const venc = readlineSync.question("Fecha de vencimiento (opcional): ");

  const tarea: Tarea = {
    titulo,
    descripcion,
    estado: "Pendiente",
    dificultad: dif === "Medio" ? "Medio" : dif === "Difícil" ? "Difícil" : "Fácil",
    fechaCreacion: new Date().toLocaleString(),
    ultimaEdicion: new Date().toLocaleString(),
    vencimiento: venc
  };

  tareas.push(tarea);
  console.log("Tarea agregada correctamente.\n");
}

function verTareas(): void {
  if (tareas.length === 0) {
    console.log("No hay tareas cargadas.\n");
    return;
  }

  console.log("\nLISTADO DE TAREAS:");
  tareas.forEach((t, i) => {
    console.log(`${i + 1}. ${t.titulo} - ${t.estado} - ${t.dificultad}`);
  });
  console.log();
}

function editarTarea(): void {
  if (tareas.length === 0) {
    console.log("No hay tareas para editar.\n");
    return;
  }

  verTareas();
  const indice = parseInt(readlineSync.question("Numero de tarea a editar: ")) - 1;

  if (indice < 0 || indice >= tareas.length) {
    console.log("Numero invalido.\n");
    return;
  }

  const nuevoEstado = readlineSync.question("Nuevo estado (Pendiente/En curso/Terminada/Cancelada): ");
  tareas[indice].estado =
    nuevoEstado === "En curso" ? "En curso" :
    nuevoEstado === "Terminada" ? "Terminada" :
    nuevoEstado === "Cancelada" ? "Cancelada" : "Pendiente";

  tareas[indice].ultimaEdicion = new Date().toLocaleString();
  console.log("Tarea actualizada.\n");
}

function buscarTarea(): void {
  const palabra = readlineSync.question("Buscar por titulo: ");
  const resultados = tareas.filter(t => t.titulo.toLowerCase().includes(palabra.toLowerCase()));

  if (resultados.length === 0) {
    console.log("No se encontraron tareas.\n");
    return;
  }

  console.log("\nRESULTADOS:");
  resultados.forEach((t, i) => {
    console.log(`${i + 1}. ${t.titulo} - ${t.estado} - ${t.dificultad}`);
  });
  console.log();
}

function menu(): void {
  let opcion: string;
  do {
    mostrarMenu();
    opcion = readlineSync.question("Elija una opcion: ");

    switch (opcion) {
      case "1":
        verTareas();
        break;
      case "2":
        agregarTarea();
        break;
      case "3":
        editarTarea();
        break;
      case "4":
        buscarTarea();
        break;
      case "0":
        console.log("Saliendo...");
        break;
      default:
        console.log("Opcion invalida.\n");
    }
  } while (opcion !== "0");
}

menu();
