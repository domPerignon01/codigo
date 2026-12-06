// ✏️ Edita aquí: nombres, apodos, tu número y las opciones de la cita.
// Los lugares se comparten con la otra página: están en ../js/locales.js

const CONFIG = {
  nombre:   "Renata",                 // se reemplaza si el link trae ?para=Nombre
  apodos:   ["amor", "cochita", "pochita", "chokita", "Renatita"],
  tuNombre: "",                       // tu nombre para la firma (opcional)
  telefono: "56930839141",            // tu número: WhatsApp y llamada
};

/* Categorías (las mismas claves que usa ../js/locales.js) */
const CATEGORIAS = {
  sushi:  { e:"🍣", n:"Sushi y asiática" },
  pizza:  { e:"🍕", n:"Pizza e italiana" },
  burger: { e:"🍔", n:"Burgers y completos" },
  cafe:   { e:"☕", n:"Café y dulce" },
  bar:    { e:"🍸", n:"Bares y tragos" },
  mundo:  { e:"🌮", n:"Del mundo" },
};

const CIUDADES = {
  concepcion: { nombre:"Concepción", e:"🌊", sub:"Conce y San Pedro" },
  curico:     { nombre:"Curicó",     e:"🍇", sub:"Centro y alrededores" },
  molina:     { nombre:"Molina",     e:"🍷", sub:"Tranquilito y rico" },
};

const PRECIOS = { "$":"hasta $8 mil", "$$":"$8 a 15 mil", "$$$":"$15 a 25 mil", "$$$$":"más de $25 mil" };

/* Momentos del día */
const MOMENTOS = [
  { id:"almuerzo", e:"🌞", n:"Almuerzo", t:"13:30" },
  { id:"once",     e:"🫖", n:"Once",     t:"17:30" },
  { id:"cena",     e:"🕯️", n:"Cena",     t:"20:30" },
  { id:"bajon",    e:"🌙", n:"Bajón",    t:"23:00" },
];

/* Extras de la cita (ella marca los que quiera) */
const EXTRAS = [
  { id:"buscar",  e:"🚗", n:"Que pase a buscarte" },
  { id:"helado",  e:"🍦", n:"Heladito después" },
  { id:"paseo",   e:"🌙", n:"Paseo de la mano" },
  { id:"peli",    e:"🎬", n:"Peli después" },
  { id:"fotos",   e:"📸", n:"Muchas fotos juntos" },
  { id:"sorpresa",e:"🎁", n:"Una sorpresa (no preguntes)" },
];

/* Cómo ir vestidos */
const VESTIMENTA = [
  { id:"comodo",  e:"👟", n:"Cómodos" },
  { id:"lindo",   e:"✨", n:"Lindos" },
  { id:"top",     e:"💃", n:"Muy arreglados" },
];

/* Nivel de hambre (0 a 4) */
const HAMBRE = [
  { e:"🙂", n:"Picoteo nomás" },
  { e:"😋", n:"Con hambre" },
  { e:"🤤", n:"Harta hambre" },
  { e:"🐷", n:"Modo chanchita" },
  { e:"🦖", n:"Me como todo el local" },
];
