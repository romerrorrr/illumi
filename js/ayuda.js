// Cómo funciona illumi, dicho corto.
import { h } from './util.js';

const PARTES = [
  ['Cada día', ['De lunes a viernes llega un referente que sigue tu ruta, en tarjetas de unos tres minutos, y dos extras. La historia completa es opcional.', 'Una ruta es una sola pregunta durante unas dos semanas. Si no entras, te espera.', 'El sábado es libre. El domingo puedes contar cómo te fue.']],
  ['Lo que se escoge para ti', ['Lo que más pesa es el porqué que escribes en un “Me gusta”. Después, lo que subrayas y lo que haces.', 'Si algo no te convence, dilo y cuenta por qué: ayuda tanto como un “Me gusta”.', 'También cuentan lo que contestas en las tarjetas, el hilo que escoges, las tareas que haces o cambias, tus notas, tus mesas y tu muro. No se mide cuánto tiempo miras.', 'El feed se prepara de madrugada, de lunes a viernes. Lo que hagas antes, con conexión, ya cuenta para ese día.', '“Llegó porque” dice siempre la razón real.']],
  ['Tareas', ['Todas son opcionales. No hay rachas ni fechas límite, y nada se acumula.', 'La de hoy dura de dos a cinco minutos. Si no la haces, mañana desaparece. “Otra” te la cambia.', 'Dos días por semana es Cuéntamelo: explicas el referente con tus palabras y en el próximo feed te digo qué quedó claro, qué faltó y si hay algún dato errado.', 'Al cerrar una ruta hay una de una o dos horas, para terminar algo pequeño. En la primera semana de enero te propongo tres proyectos para el año.']],
  ['Tu taller', ['Cada cosa que haces se queda ahí. Un daruma pequeño es una tarea o algo que hiciste. Uno mediano es el cierre de una ruta. Leer no cuenta.', 'Ninguno desaparece si dejas de entrar. Tócalos para ver qué hiciste, o levántalos y lánzalos. Se quedan donde los pongas, y al mover uno los demás no se corren. “Acomodar” los devuelve a su sitio.', 'La luz cambia con la hora de tu celular.']],
  ['Proyectos', ['Cada proyecto es un daruma grande, con su mesa adentro.', 'Sin ojos es una idea. Le pintas uno cuando empiezas y escribes qué quieres lograr. Le pintas el otro cuando termina, y se va a la repisa.', 'Con “Editar” le cambias el nombre y lo que quieres lograr.', 'Puedes tener hasta tres en curso. Si uno ya no va contigo, suéltalo: queda en tu Archivo con todo lo suyo, y puedes traerlo de vuelta.']],
  ['El muro', ['Toca un afiche para cambiarlo por una imagen de tu celular o de tu archivo.']],
  ['Tus cosas', ['Todo vive en tu celular y en tu diario privado de GitHub. Las notas solo se leen para escoger mejor lo que te llega.']],
];
export const verAyuda = () => [h('p', { className: 'volver' }, h('a', { href: '#ajustes' }, 'Volver a ajustes')), h('h1', {}, 'Cómo funciona illumi'),
  ...PARTES.map(([t, l]) => h('section', { className: 'camino' }, h('h2', {}, t), ...l.map(x => h('p', { className: 'parrafo' }, x))))];
