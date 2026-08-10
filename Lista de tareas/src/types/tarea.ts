/* Define la estructura que debe tener cada tarea. */
export interface Tarea {
  id: number;
  texto: string;
  completada: boolean;
  importante: boolean;
}