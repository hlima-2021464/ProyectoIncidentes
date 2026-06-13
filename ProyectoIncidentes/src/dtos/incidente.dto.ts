import { Prioridad } from "../models/incidente.model";

export interface CrearIncidenteDTO {
  titulo: string;
  descripcion: string;
  reportadoPor: string;
  prioridad: Prioridad;
}