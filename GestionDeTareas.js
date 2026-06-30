// =====================================
// Sistema de Gestión de Tareas
// José Antonio González Valle - 235621
// =====================================

/*
INSTRUCCIONES GENERALES:

1. Lee cuidadosamente cada sección.
2. Completa únicamente donde se indica con TODO.
3. No borres la estructura base.
4. Agrega comentarios explicando tu lógica.
5. Prueba cada función antes de continuar.
6. NO USAR INTELIGENCIA ARTIFICIAL.
*/


// =====================================
// 1. Arreglo inicial de tareas
// =====================================

/*
Cada tarea tiene:
- nombre: string
- prioridad: number (1 = alta, 2 = media, 3 = baja)
- completada: boolean
*/

const tareas = [
  { nombre: "Ir a la playa", prioridad: 1, completada: false },
  { nombre: "Estudiar JS", prioridad: 2, completada: true },
  { nombre: "Ver películas", prioridad: 3, completada: false }
];


// =====================================
// 2. Funciones
// =====================================

/*
TODO 1:

Crear una función que recorra el arreglo de tareas
y muestre en consola:
- nombre de la tarea
- estado: "Completada" o "Pendiente"
*/
function mostrarTareas(lista) {  
// Aquí recorremos el arreglo que entra como parámetro
for (const tarea of lista) {

// Agrego una variable para guardar el texto del estado de la tarea
let estado = "";

// Un IF para determinar si la tarea está completada o pendiente
if (tarea.completada) {
estado = "Completada";
} else {
estado = "Pendiente";  
}

// Se muestra en consola el nombre de la tarea y su estado
console.log(`Tarea: ${tarea.nombre}, Estado: ${estado}`);
}}
mostrarTareas(tareas);


/*
TODO 2:

Crear una función flecha que retorne
solo las tareas completadas.
Usar filter.
*/
const obtenerCompletadas = (lista) => {
  // Aquí usamos el método filter para revisar cada tarea de la lista
return lista.filter(tarea => {
  // si tarea.completada es true, se queda en el nuevo arreglo
  return tarea.completada === true;
});
};
console.log("--- Tareas Completadas ---");
console.log(obtenerCompletadas(tareas));



/*
TODO 3:
Crear una función flecha que retorne
solo las tareas pendientes.
Usar filter.
*/
const obtenerPendientes = (lista) => {
  // Usamos el mismo método filter para revisar cada tarea de la lista
return lista.filter(tarea => {
  // si tarea.completada es false, se queda en el nuevo arreglo
  return tarea.completada === false;
});
};
console.log("--- Tareas Pendientes ---");
console.log(obtenerPendientes(tareas));

/*
TODO 4:
Crear una función flecha que retorne
solo los nombres de las tareas.
Usar map.
*/
const obtenerNombres = (lista) => {
  // Con map recorremos cada tarea y extraemos solo su nombre
  return lista.map(tarea => {
    return tarea.nombre;
  });
};


/*
TODO 5:
Crear una función que retorne
el total de tareas.
*/
function contarTareas(lista) {
  // .length nos dice cuántos elementos tiene el arreglo en total
  return lista.length;
}


// =====================================
// 3. Objeto sistema
// =====================================

/*
TODO 6:
Completar los métodos usando this.tareas

- mostrarTareas: debe llamar a la función mostrarTareas
- mostrarCompletadas: debe usar obtenerCompletadas
- mostrarPendientes: debe usar obtenerPendientes
*/

const sistema = {
  tareas: tareas,

  mostrarTareas: function() {
    // Llamamos a la función del TODO 1 pasándole las tareas de este objeto
    mostrarTareas(this.tareas);
  },

  mostrarCompletadas: function() {
    // Usamos la función del TODO 2 y mostramos el resultado en consola
    console.log(obtenerCompletadas(this.tareas));
  },

  mostrarPendientes: function() {
    // Usamos la función del TODO 3 y mostramos el resultado en consola
    console.log(obtenerPendientes(this.tareas));
  }
};


// =====================================
// 4. Condicionales
// =====================================

/*
TODO 7:
- Si el arreglo tareas está vacío: mostrar "No hay tareas"
- Si todas las tareas están completadas: mostrar "Todas las tareas completadas"
*/

// Revisamos si el tamaño del arreglo es cero
if (tareas.length === 0) {
  console.log("No hay tareas");
} 
// .every revisa si ABSOLUTAMENTE TODAS las tareas tienen completada en true
else if (tareas.every(tarea => tarea.completada === true)) {
  console.log("Todas las tareas completadas");
}


// =====================================
// 5. Switch
// =====================================

/*
TODO 8:
Usar la variable opcion para ejecutar las opciones del menú
*/
const opcion = 1;

switch (opcion) {
  case 1:
    // Si la opción es 1, muestra la lista completa con sus estados
    sistema.mostrarTareas();
    break;

  case 2:
    // Si es 2, filtra y muestra solo las que ya se hicieron
    sistema.mostrarCompletadas();
    break;

  case 3:
    // Si es 3, filtra y muestra solo las pendientes
    sistema.mostrarPendientes();
    break;

  default:
    console.log("Opción inválida");
}


// =====================================
// 6. Pruebas
// =====================================

/*
TODO 9:
Llamar funciones para comprobar que todo funciona correctamente.
*/
console.log("=== PRUEBAS FINALES ===");

// Probando el TODO 4 (Lista de nombres planos)
console.log("Nombres de todas las tareas:");
console.log(obtenerNombres(tareas));

console.log("------------------------");

// Probando el TODO 5 (Conteo)
console.log(`El total de tareas actuales es: ${contarTareas(tareas)}`);