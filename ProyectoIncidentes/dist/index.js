"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const readlineSync = __importStar(require("readline-sync"));
const db_local_1 = require("./database/db.local");
function generarId() {
    const incidentes = (0, db_local_1.leerDatos)();
    return `INC-${String(incidentes.length + 1).padStart(3, "0")}`;
}
function pausar() {
    readlineSync.question("\nPresione ENTER para continuar...");
}
function agregarIncidente() {
    console.clear();
    console.log("===== NUEVA SOLICITUD =====\n");
    const titulo = readlineSync.question("Titulo: ");
    const descripcion = readlineSync.question("Descripcion: ");
    const reportadoPor = readlineSync.question("Reportado por: ");
    const prioridad = readlineSync.question("Prioridad (Alta/Media/Baja): ");
    const nuevoIncidente = {
        id: generarId(),
        titulo,
        descripcion,
        reportadoPor,
        prioridad,
        estado: "Abierto",
        fechaCreacion: new Date()
    };
    const incidentes = (0, db_local_1.leerDatos)();
    incidentes.push(nuevoIncidente);
    (0, db_local_1.guardarDatos)(incidentes);
    console.log("\nSolicitud registrada correctamente.");
    pausar();
}
function verSolicitudes() {
    console.clear();
    console.log("===== SOLICITUDES =====\n");
    const incidentes = (0, db_local_1.leerDatos)();
    if (incidentes.length === 0) {
        console.log("No existen solicitudes registradas.");
        pausar();
        return;
    }
    for (const incidente of incidentes) {
        console.log("----------------------------");
        console.log(`ID: ${incidente.id}`);
        console.log(`Titulo: ${incidente.titulo}`);
        console.log(`Descripcion: ${incidente.descripcion}`);
        console.log(`Reportado Por: ${incidente.reportadoPor}`);
        console.log(`Prioridad: ${incidente.prioridad}`);
        console.log(`Estado: ${incidente.estado}`);
        console.log(`Fecha: ${new Date(incidente.fechaCreacion).toLocaleDateString()}`);
        console.log("----------------------------\n");
    }
    pausar();
}
function actualizarEstado() {
    console.clear();
    console.log("===== ACTUALIZAR ESTADO =====\n");
    const incidentes = (0, db_local_1.leerDatos)();
    const id = readlineSync.question("Ingrese ID: ");
    const incidente = incidentes.find((i) => i.id === id);
    if (!incidente) {
        console.log("\nID no encontrado.");
        pausar();
        return;
    }
    console.log("\n1. Abierto");
    console.log("2. En Progreso");
    console.log("3. Resuelto");
    const opcion = readlineSync.question("\nSeleccione estado: ");
    let nuevoEstado;
    switch (opcion) {
        case "1":
            nuevoEstado = "Abierto";
            break;
        case "2":
            nuevoEstado = "En Progreso";
            break;
        case "3":
            nuevoEstado = "Resuelto";
            break;
        default:
            console.log("\nOpcion invalida.");
            pausar();
            return;
    }
    incidente.estado = nuevoEstado;
    (0, db_local_1.guardarDatos)(incidentes);
    console.log("\nEstado actualizado correctamente.");
    pausar();
}
function mostrarMenu() {
    let continuar = true;
    while (continuar) {
        console.clear();
        console.log("========================");
        console.log(" PROYECTO INCIDENTES");
        console.log("========================\n");
        console.log("1. Agregar solicitud");
        console.log("2. Ver solicitudes");
        console.log("3. Actualizar estado");
        console.log("4. Salir");
        const opcion = readlineSync.question("\nSeleccione una opcion: ");
        switch (opcion) {
            case "1":
                agregarIncidente();
                break;
            case "2":
                verSolicitudes();
                break;
            case "3":
                actualizarEstado();
                break;
            case "4":
                continuar = false;
                console.log("\nHasta luego.");
                break;
            default:
                console.log("\nOpcion invalida.");
                pausar();
                break;
        }
    }
}
mostrarMenu();
