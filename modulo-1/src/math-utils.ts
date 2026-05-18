export function calcularMedia(datos: number[]): number | null {
  if (datos.length === 0) {
    return null;
  }

  const suma = datos.reduce((acumulador, valor) => acumulador + valor, 0);
  return suma / datos.length;
}

export function calcularMediana(datos: number[]): number | null {
  if (datos.length === 0) {
    return null;
  }

  const datosOrdenados = [...datos].sort((a, b) => a - b);
  const mitad = Math.floor(datosOrdenados.length / 2);

  if (datosOrdenados.length % 2 === 0) {
    return (datosOrdenados[mitad - 1] + datosOrdenados[mitad]) / 2;
  }

  return datosOrdenados[mitad];
}

export function filtrarAtipicos(datos: number[], limite: number): number[] {
  return datos.filter((valor) => Math.abs(valor) <= limite);
}