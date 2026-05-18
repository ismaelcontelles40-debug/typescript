import type { Estudiante } from "./domain/types/estudiante.js";
import type { Asignatura } from "./domain/types/asignatura.js";
import { generarReporte, type EstadoMatricula } from "./domain/types/matricula.js";
import { obtenerRecurso } from "./services/api-client.js";

async function main(): Promise<void> {
  const estudiante: Estudiante = {
    id: "EST-001",
    nombre: "Ismael",
    apellidos: "Contelles",
    email: "ismael@example.com",
    curso: "1º ASIR"
  };

  const asignaturas: Asignatura[] = [
    {
      id: "ASIG-001",
      nombre: "Implantación de Sistemas Operativos",
      creditos: 6,
      profesor: "Profesor ASIR"
    },
    {
      id: "ASIG-002",
      nombre: "Bases de Datos",
      creditos: 6,
      profesor: "Profesor ASIR"
    }
  ];

  const estadoMatricula: EstadoMatricula = {
    tipo: "ACTIVA",
    asignaturas
  };

  console.log("Estudiante:", estudiante);
  console.log(generarReporte(estadoMatricula));

  const respuesta = await obtenerRecurso<Estudiante>("/estudiantes/EST-001", estudiante);

  console.log("Respuesta API:", respuesta);
}

main();