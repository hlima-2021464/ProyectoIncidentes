export type Prioridad =
    | "Alta"
    | "Media"
    | "Baja";

export type EstadoIncidente =
    | "Abierto"
    | "En Progreso"
    | "Resuelto";

export interface Incidente {

    readonly id: string;

    titulo: string;

    descripcion: string;

    reportadoPor: string;

    prioridad: Prioridad;

    estado: EstadoIncidente;

    fechaCreacion: Date;

}