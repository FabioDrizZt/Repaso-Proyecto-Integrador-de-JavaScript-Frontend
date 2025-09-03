// 1. Obtener referencia al formulario y al select de ciudades
// TODO: Obtener referencias a los elementos del DOM usando getElementById

// 2. Datos hardcodeados de ciudades (en lugar de usar fetch)
// TODO: Crear un array de objetos con los datos de las ciudades
// Cada objeto debe tener: nombre, temperatura, condicion

// Array de datos de ciudades (ya creado para ti)
const datosCiudades = [
    {
        nombre: "Buenos Aires",
        temperatura: "20°C",
        condicion: "Mayormente soleado"
    },
    {
        nombre: "Santiago",
        temperatura: "22°C",
        condicion: "Parcialmente nublado"
    },
    {
        nombre: "Lima",
        temperatura: "25°C",
        condicion: "Nublado"
    },
    {
        nombre: "Ciudad de México",
        temperatura: "18°C",
        condicion: "Lluvioso"
    },
    {
        nombre: "São Paulo",
        temperatura: "23°C",
        condicion: "Mayormente soleado"
    },
    {
        nombre: "Bogotá",
        temperatura: "17°C",
        condicion: "Lluvia ligera"
    },
    {
        nombre: "Montevideo",
        temperatura: "19°C",
        condicion: "Mayormente despejado"
    }
];

// 3. Definir función para cargar dinámicamente las opciones de ciudades
function cargarOpcionesCiudades() {
    // TODO: Limpiar opciones existentes del select
    
    // TODO: Iterar sobre el array de ciudades y agregar opciones al select
    
    // TODO: Almacenar los datos en localStorage para usarlos en clima.html
}

// 4. Manejar evento de envío del formulario para redirigir a clima.html con la ciudad seleccionada
// TODO: Agregar event listener para el formulario
// TODO: Prevenir el envío del formulario
// TODO: Obtener la ciudad seleccionada
// TODO: Guardar la ciudad en localStorage
// TODO: Redirigir a clima.html

// 5. Cargar las opciones de ciudades al cargar la página principal
// TODO: Agregar event listener para DOMContentLoaded
// TODO: Llamar a la función cargarOpcionesCiudades()
