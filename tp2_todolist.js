"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var readlineSync = require("readline-sync");
var tareas = [];
function mostrarMenu() {
    console.log("\n===== MENU PRINCIPAL =====");
    console.log("1. Ver tareas");
    console.log("2. Agregar tarea");
    console.log("3. Editar tarea");
    console.log("4. Buscar tarea");
    console.log("0. Salir");
}
function agregarTarea() {
    var titulo = readlineSync.question("Titulo: ");
    var descripcion = readlineSync.question("Descripcion: ");
    var dif = readlineSync.question("Dificultad (Fácil/Medio/Difícil): ");
    var venc = readlineSync.question("Fecha de vencimiento (opcional): ");
    var tarea = {
        titulo: titulo,
        descripcion: descripcion,
        estado: "Pendiente",
        dificultad: dif === "Medio" ? "Medio" : dif === "Difícil" ? "Difícil" : "Fácil",
        fechaCreacion: new Date().toLocaleString(),
        ultimaEdicion: new Date().toLocaleString(),
        vencimiento: venc
    };
    tareas.push(tarea);
    console.log("Tarea agregada correctamente.\n");
}
function verTareas() {
    if (tareas.length === 0) {
        console.log("No hay tareas cargadas.\n");
        return;
    }
    console.log("\nLISTADO DE TAREAS:");
    tareas.forEach(function (t, i) {
        console.log("".concat(i + 1, ". ").concat(t.titulo, " - ").concat(t.estado, " - ").concat(t.dificultad));
    });
    console.log();
}
function editarTarea() {
    if (tareas.length === 0) {
        console.log("No hay tareas para editar.\n");
        return;
    }
    verTareas();
    var indice = parseInt(readlineSync.question("Numero de tarea a editar: ")) - 1;
    if (indice < 0 || indice >= tareas.length) {
        console.log("Numero invalido.\n");
        return;
    }
    var nuevoEstado = readlineSync.question("Nuevo estado (Pendiente/En curso/Terminada/Cancelada): ");
    tareas[indice].estado =
        nuevoEstado === "En curso" ? "En curso" :
            nuevoEstado === "Terminada" ? "Terminada" :
                nuevoEstado === "Cancelada" ? "Cancelada" : "Pendiente";
    tareas[indice].ultimaEdicion = new Date().toLocaleString();
    console.log("Tarea actualizada.\n");
}
function buscarTarea() {
    var palabra = readlineSync.question("Buscar por titulo: ");
    var resultados = tareas.filter(function (t) { return t.titulo.toLowerCase().includes(palabra.toLowerCase()); });
    if (resultados.length === 0) {
        console.log("No se encontraron tareas.\n");
        return;
    }
    console.log("\nRESULTADOS:");
    resultados.forEach(function (t, i) {
        console.log("".concat(i + 1, ". ").concat(t.titulo, " - ").concat(t.estado, " - ").concat(t.dificultad));
    });
    console.log();
}
function menu() {
    var opcion;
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
