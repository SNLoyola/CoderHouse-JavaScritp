// Criterios de Aceptación:

// El proyecto debe cumplir con: 
// Uso de variables: No utilizar "var". Debes usar const para valores que no cambian y let para los que si.
// Interacción: uso correcto de prompt(), parseInt()/parseFloat() para capturar datos y console.log()/alert() para mostrar los resultados.
// Logica: Realizar al menos una conversión de tipo (recordar que prompt devuelve strings) para realizar un cálculo matemático.
// Entorno: El script debe estar en un archivo ".js" externo, dentro de su carpeta, vinculado correctamente al "index.html" en el head con el atributo "defer".

// Crear un repositorio que contenga un script de js vinculado a un html. El Script debe realozar las siguientes acciones:

// 1_ Solicitar datos. Pedir al menos 3 datos distintos al usuario (ej: nombre, año de nacimiento). En este ejemplo vamos a hacer un turnero que es con lo que voy a trabajar en todo mi proyecto. 

// Ingreso de datos: Nombre del cliente (Nombre, apellido), servicio profecional que solicita (Voy a intentar de poner por lo menos 4 servicios), dia solicitado (Lunes a sabados), horario solicitado (09:00am a 19:00pm), numero de telefono().

const nombreCliente = prompt("Ingresa tu nombre");
const apellidoCliente = prompt ("Ingresa tu apellido");
const servicioSolicitado = prompt ("Que servicio quisieras solicitar?");
const cantidadTurnos = parseInt(prompt("Cuantos turnos deseas agendar?"));
// const fechaDiaServicio = prompt ("Que día quisieras tu servicio?");
// const horarioServicio =  prompt ("En que horario? (de 9:00am a 19:00pm)");
// const telefonoCliente = prompt ("Brindanos tu telefono para concretar la cita");


// 2_ Procesar información: Realizar una operacion aritmética simple (ej: calcular edad actual) y una transformación de texto concatenado variables con strings. La informacion que vamos a procesar en este caso va a ser: precio de un producto x hora, duracion por turno.

// Precios
const precioPorTurno = 16000;
// Operacion aritmetica
const costoTotal = cantidadTurnos * precioPorTurno;
// Concatenacion
const resumenTurno = `¡Reserva confirmada!\nCliente: ${nombreCliente}\nServicio: ${servicio}\nCantidad: ${cantidadTurnos}\nTotal a abonar: $${costoTotal}`;

// 3_ Comunicar resultados: Mostrar el resultado final al usuario mediante la consola o una alerta.

alert(resumenTurno);

// Bueno, hablando con atlas lo que yo queria hacer era mucho para la primer entrega, asi que de momento me voy a conformar con esto. 