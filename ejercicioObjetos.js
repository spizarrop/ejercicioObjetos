"use strict";

let agenda = {
    nombre: "Mi agenda 25/26",
    tareas: [],
    agregarTarea(descripcion, prioridad) {
        let tarea = {
            descripcion: descripcion,
            prioridad: prioridad,
            estado: "pendiente"
        };
        this.tareas.push(tarea);
    },
    listarTareas() {
        console.log("Lista de tareas:");
        this.tareas.forEach((tarea, indice) => {
            console.log(`${indice} - ${tarea.descripcion} - Prioridad: ${tarea.prioridad} - ${tarea.estado}`);
        });
    },
    marcarCompletada(indice) {
        if (indice >= 0 && indice < this.tareas.length) {
            this.tareas[indice].estado = "completada";
            console.log(`Tarea ${indice} completada.`);
        } else {
            console.log("El indice no es valido.");
        }
    },
    eliminarTarea(indice) {
        if (indice >= 0 && indice < this.tareas.length) {
            this.tareas.splice(indice, 1);
            console.log(`Tarea ${indice} eliminada.`);
        } else {
            console.log("El indice no es valido.");
        }
    },
    listarPendientes() {
        console.log("Tareas pendientes:");
        this.tareas.forEach((tarea, indice) => {
            if (this.tareas[indice].estado == "pendiente") {
                console.log(`${indice} - ${tarea.descripcion} - Prioridad: ${tarea.prioridad} - ${tarea.estado}`);
            }
        });
    },
    ordenarPorPrioridad() {
        this.tareas.sort((a, b) => a.prioridad - b.prioridad);
        console.log("Tareas ordenadas por prioridad.");
    }
};

// Pruebas
agenda.agregarTarea("Ir de compras", 3);
agenda.agregarTarea("Estudiar", 1);
agenda.agregarTarea("Entregar la tarea", 2);

agenda.listarTareas();

agenda.marcarCompletada(1);
agenda.listarPendientes();

agenda.ordenarPorPrioridad();
agenda.listarTareas();

agenda.eliminarTarea(0);
agenda.listarTareas();