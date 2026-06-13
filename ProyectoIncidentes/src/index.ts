import * as readlineSync from "readline-sync";

import {
  Incidente,
  Prioridad,
  EstadoIncidente
} from "./models/incidente.model";

import {
  leerDatos,
  guardarDatos
} from "./database/db.local";

function generarId(): string {
  const incidentes = leerDatos();

  return `INC-${String(
    incidentes.length + 1
  ).padStart(3, "0")}`;
}

function pausar(): void {
  readlineSync.question(
    "\nPresione ENTER para continuar..."
  );
}

function agregarIncidente(): void {
  console.clear();

  console.log("===== NUEVA SOLICITUD =====\n");

  const titulo = readlineSync.question(
    "Titulo: "
  );

  const descripcion = readlineSync.question(
    "Descripcion: "
  );

  const reportadoPor = readlineSync.question(
    "Reportado por: "
  );

  const prioridad =
    readlineSync.question(
      "Prioridad (Alta/Media/Baja): "
    ) as Prioridad;

  const nuevoIncidente: Incidente = {
    id: generarId(),
    titulo,
    descripcion,
    reportadoPor,
    prioridad,
    estado: "Abierto",
    fechaCreacion: new Date()
  };

  const incidentes = leerDatos();

  incidentes.push(nuevoIncidente);

  guardarDatos(incidentes);

  console.log(
    "\nSolicitud registrada correctamente."
  );

  pausar();
}

function verSolicitudes(): void {
  console.clear();

  console.log("===== SOLICITUDES =====\n");

  const incidentes = leerDatos();

  if (incidentes.length === 0) {
    console.log(
      "No existen solicitudes registradas."
    );

    pausar();
    return;
  }

  for (const incidente of incidentes) {
    console.log("----------------------------");

    console.log(`ID: ${incidente.id}`);
    console.log(`Titulo: ${incidente.titulo}`);
    console.log(
      `Descripcion: ${incidente.descripcion}`
    );
    console.log(
      `Reportado Por: ${incidente.reportadoPor}`
    );
    console.log(
      `Prioridad: ${incidente.prioridad}`
    );
    console.log(`Estado: ${incidente.estado}`);
    console.log(
      `Fecha: ${new Date(
        incidente.fechaCreacion
      ).toLocaleDateString()}`
    );

    console.log("----------------------------\n");
  }

  pausar();
}

function actualizarEstado(): void {
  console.clear();

  console.log("===== ACTUALIZAR ESTADO =====\n");

  const incidentes = leerDatos();

  const id = readlineSync.question(
    "Ingrese ID: "
  );

  const incidente = incidentes.find(
    (i) => i.id === id
  );

  if (!incidente) {
    console.log("\nID no encontrado.");

    pausar();
    return;
  }

  console.log("\n1. Abierto");
  console.log("2. En Progreso");
  console.log("3. Resuelto");

  const opcion = readlineSync.question(
    "\nSeleccione estado: "
  );

  let nuevoEstado: EstadoIncidente;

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

  guardarDatos(incidentes);

  console.log(
    "\nEstado actualizado correctamente."
  );

  pausar();
}

function mostrarMenu(): void {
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

    const opcion = readlineSync.question(
      "\nSeleccione una opcion: "
    );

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