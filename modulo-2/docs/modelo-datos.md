# Modelo de Datos - Módulo 2

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

---

# Descripción

Este módulo implementa una arquitectura de modelado de datos utilizando TypeScript estricto, aplicando conceptos avanzados como:

- Interfaces
- Tipos personalizados
- Uniones discriminadas
- Programación genérica
- Tipado seguro

El objetivo principal es construir estructuras de datos seguras, mantenibles y escalables, reduciendo posibles errores en tiempo de ejecución.

---

# Entidades implementadas

## Estudiante

La entidad `Estudiante` representa a un alumno dentro del sistema universitario.

```ts
export interface Estudiante {
  readonly id: string;
  nombre: string;
  apellidos: string;
  email: string;
  curso: string;
}
```

### Características

- Uso de `readonly` para proteger el identificador
- Tipado estricto en todas las propiedades
- Modelo fácilmente escalable
- Separación clara de datos

---

## Asignatura

La entidad `Asignatura` representa una materia académica.

```ts
export interface Asignatura {
  readonly id: string;
  nombre: string;
  creditos: number;
  profesor: string;
}
```

### Características

- Identificador inmutable
- Separación clara de responsabilidades
- Estructura reutilizable
- Modelo preparado para ampliaciones futuras

---

# Unión discriminada

Se ha implementado una unión discriminada llamada `EstadoMatricula`.

```ts
type EstadoMatricula =
  | MatriculaActiva
  | MatriculaSuspendida
  | MatriculaFinalizada;
```

Esta estructura permite representar distintos estados válidos de una matrícula de forma segura y controlada.

---

# Estados implementados

## Matrícula activa

```ts
{
  tipo: "ACTIVA";
  asignaturas: Asignatura[];
}
```

## Matrícula suspendida

```ts
{
  tipo: "SUSPENDIDA";
  motivo: string;
}
```

## Matrícula finalizada

```ts
{
  tipo: "FINALIZADA";
  notaMedia: number;
}
```

---

# Programación genérica

Se ha implementado un cliente API genérico utilizando TypeScript.

```ts
obtenerRecurso<T>()
```

Esto permite reutilizar la lógica de acceso a datos manteniendo tipado estricto y mejorando la reutilización del código.

---

# Ventajas arquitectónicas

La implementación desarrollada aporta:

- Mayor seguridad de tipos
- Menor probabilidad de errores runtime
- Código más mantenible
- Escalabilidad futura
- Reutilización de lógica
- Separación clara entre entidades y servicios
- Mejor organización del proyecto

---

# Tecnologías utilizadas

- TypeScript
- Node.js
- TSX
- Git
- GitHub

---

# Objetivos de aprendizaje

Durante este módulo se trabajan conceptos como:

- Modelado de datos
- Interfaces avanzadas
- Tipado estricto
- Uniones discriminadas
- Programación genérica
- Arquitectura escalable
- Buenas prácticas de TypeScript

---

# Autor

**Ismael Contelles**  
Bootcamp Full Stack - 2026