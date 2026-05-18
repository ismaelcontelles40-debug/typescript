import { calcularMedia, calcularMediana, filtrarAtipicos } from "./math-utils.js";

const datosPrueba: number[] = [10, 12, 15, 18, 20, 100];

const media = calcularMedia(datosPrueba);
const mediana = calcularMediana(datosPrueba);
const datosFiltrados = filtrarAtipicos(datosPrueba, 50);

console.log("Datos originales:", datosPrueba);
console.log("Media:", media);
console.log("Mediana:", mediana);
console.log("Datos sin valores atípicos:", datosFiltrados);