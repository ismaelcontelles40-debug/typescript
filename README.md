# Práctica 4 - TypeScript

![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github&logoColor=white)

---

# Descripción del proyecto

Repositorio desarrollado para la práctica de TypeScript del bootcamp, centrado en el uso de tipado estricto, funciones reutilizables, lógica pura y validación mediante el compilador de TypeScript.

El objetivo principal de este proyecto es aplicar TypeScript como herramienta para:

- Reducir errores en tiempo de ejecución
- Mejorar la mantenibilidad del código
- Trabajar con una base más segura que JavaScript estándar
- Utilizar tipado estricto en funciones y estructuras de datos
- Comprender el flujo de compilación y verificación de TypeScript

En esta práctica se han implementado diferentes funciones estadísticas utilizando lógica pura y tipado estricto.

---

# Funcionalidades implementadas

Las funciones principales del proyecto son las siguientes:

```ts
calcularMedia(datos: number[]): number | null
calcularMediana(datos: number[]): number | null
filtrarAtipicos(datos: number[], limite: number): number[]
```

Estas funciones permiten:

- Calcular la media de un conjunto de números
- Calcular la mediana de una colección de datos
- Filtrar valores atípicos utilizando un límite definido

---

# Manejo de errores y casos límite

El proyecto contempla diferentes casos especiales, como arrays vacíos o datos inválidos.

Cuando no es posible calcular un resultado válido, las funciones devuelven:

```ts
null
```

Esto permite:

- Evitar errores inesperados
- Forzar el tratamiento correcto de la ausencia de datos
- Mejorar la seguridad y robustez del código

---

# Instalación del proyecto

Primero, accede a la carpeta del módulo correspondiente:

```bash
cd modulo-1
```

Después, instala las dependencias necesarias:

```bash
npm install
```

---

# Ejecución del proyecto

## Ejecutar en modo desarrollo

```bash
npm run dev
```

## Compilar TypeScript a JavaScript

```bash
npm run build
```

## Comprobar errores de tipado

```bash
npm run check
```

---

# Tecnologías utilizadas

- TypeScript
- Node.js
- TSX
- Git
- GitHub

---

# Estructura del proyecto

```bash
typescript/
│
├── modulo-1/
│   ├── src/
│   ├── package.json
│   └── tsconfig.json
│
├── modulo-2/
│   ├── src/
│   ├── docs/
│   ├── package.json
│   └── tsconfig.json
│
├── .gitignore
└── README.md
```

---

# Objetivos de aprendizaje

Durante esta práctica se trabajan conceptos como:

- Tipado estricto
- Funciones reutilizables
- Arrays y operaciones estadísticas
- Compilación de TypeScript
- Validación de errores
- Buenas prácticas de desarrollo
- Organización de proyectos

---

# Repositorios relacionados

Este proyecto forma parte de una práctica mayor dividida en dos repositorios independientes:

- Repositorio de TypeScript
- Repositorio de React + TypeScript

---

# Autor

**Ismael Contelles**  
Bootcamp Full Stack - 2026