// Ejercicio 1 · Parte B · Funciones flecha, if, for y ===
// Ejecutar: node src/02-funciones.ts    Revisar los tipos: npm run check

console.log("── Ejercicio 1 · Parte B ──");

// RETO 5 · Función flecha 

const presentar = (nombre: string, edad: number, esEstudiante: boolean): string => {
    if (esEstudiante === true) {
        return `Soy ${nombre}, tengo ${edad} años y estoy estudiando`
    } else {
        return `Soy ${nombre}, tengo ${edad} años y estoy trabajando`
    }
}

console.log(presentar(`Ana`,20,true));
console.log(presentar(`Max`,58,false));

//   Si esEstudiante es true, devuelve «Soy Ana, tengo 20 años y estudio»; si no, «… y trabajo».
//   Pruébala con ("Ana", 20, true) y con ("Max", 58, false).
//   En Java sería: public String presentar(String nombre, int edad, boolean esEstudiante) { … }


// RETO 6 · Función flecha doble(n: number): number en UNA línea, sin llaves ni return:
//   El doble de 21 es 42
const doble = (n: number): string => `El doble de ${n} es ${n * 2}`;

console.log(doble(30));
// RETO 7 · Función flecha 
const imprimirTabla = (n: number): String => {
 if (n > 10) {
    return `La tabla del ${n} no la hago: solo hasta el 10`
 } else {
    return `Tabla del ${n}
    ${n} x 1 = ${n}
    ${n} x 2 = ${n * 2}
    ${n} x 3 = ${n * 3}
    ${n} x 4 = ${n * 4}
    ${n} x 5 = ${n * 5}
    ${n} x 6 = ${n * 6}
    ${n} x 7 = ${n * 7}
    ${n} x 8 = ${n * 8}
    ${n} x 9 = ${n * 9}
    ${n} x 10 = ${n * 10}`
 }
}

console.log(imprimirTabla(7))
console.log(imprimirTabla(12))
//   Si n es mayor que 10, escribe «La tabla del 12 no la hago: solo hasta el 10».
//   Si no, escribe «Tabla del 7:» y la tabla con un for: 7 x 1 = 7 … 7 x 10 = 70
//   Pruébala con 7 y con 12.


// RETO 8 · Dentro del for, con ===, añade «  ← par» a los resultados pares (resultado % 2 === 0).
const comparador = (index: number): String => {
for (index = 0; index < 6; index++) {
    if (index % 2 === 0) {
        return `es par`
    } else {
        return `es impar`
    }
}
}
// RETO 9 · Rómpelo: llama a presentar("Ana", 20) y a imprimirTabla("7").+
//   Ejecuta npm run check, lee los dos errores y vuelve a dejarlo bien.
