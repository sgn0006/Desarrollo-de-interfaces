// Ejercicio 2 · Inicio · Arrays, objetos e interfaces
// Ejecutar: node src/04-alumnos.ts      Revisar los tipos: npm run check
// El lunes 14/12 seguiremos con este fichero: filter, map y desestructuración.

console.log("── Ejercicio 2 · Inicio ──");

// RETO 10 · Completa la interfaz Alumno: añade edad (number), curso (string)
//   y notas, un array de números OPCIONAL (con ?).
//   Después ejecuta npm run check: ¿por qué Ana ya no encaja en el molde?
interface Alumno {
  id: number;
  nombre: string;
  edad: number;
  curso: string;
  notas?: number[];
}

// RETO 11 · Completa el array: cuatro alumnos, dos con notas y dos sin ellas.
const alumnos: Alumno[] = [
  { id: 1, nombre: "Ana", edad: 30, curso: "1º",},
  { id: 2, nombre: "Anabel", edad: 30, curso: "2º", notas:[7, 8,9,10]},
  { id: 3, nombre: "Ana Maria", edad: 20, curso: "3º", notas:[5,7,3,2,9]},
  { id: 4, nombre: "Ana Lourdes", edad: 45, curso: "5º", }
];
// RETO 12 · Añade un quinto alumno con push y escribe cuántos hay: «Hay 5 alumnos»
alumnos.push({
  id: 5,
  nombre: "Saúl",
  edad: 20,
  curso: "2º"
});


// RETO 13 · Con for...of, escribe por cada alumno: «El alumno Ana tiene 20 años (DAM)»


// RETO 14 · Con otro for...of, escribe «Ana: 3 notas» o «Luis: sin notas».
//   Antes, prueba a escribir alumno.notas.length sin comprobar nada y ejecuta npm run check.


// EXTRA · Función flecha media(notas: number[]): number que sume con un for...of.
//   Escribe «Media de Ana: 8.17» (pista: .toFixed(2)), solo de los alumnos que tienen notas.
