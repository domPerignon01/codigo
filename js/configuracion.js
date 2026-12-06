// Edita este archivo: tu número, nombres, ciudades y categorías.
// Los lugares están en js/locales.js.

/* ==================================================================
   ✏️  CONFIGURA ESTO ANTES DE PUBLICAR
   ================================================================== */
const CONFIG = {
  nombre:   "Renata",        // se reemplaza si el link trae ?para=Nombre
  tuNombre: "",              // tu nombre para la firma final (opcional). Ej: "Matías"
  telefono: "56930839141",   // TU número con código de país, sin + ni espacios (WhatsApp y llamada)
};

/* ==================================================================
   Categorías de comida
   e = emoji · n = nombre · cat = lo que dice el gato al elegirla
   ================================================================== */
const CATEGORIAS = {
  sushi:  { e:"🍣", n:"Sushi y asiática",    cat:"yo voto sushi 🍣 (y me guardas uno)" },
  pizza:  { e:"🍕", n:"Pizza e italiana",    cat:"la pizza nunca falla 🍕" },
  burger: { e:"🍔", n:"Burgers y completos", cat:"hamburguesa = humana feliz 🍔" },
  cafe:   { e:"☕", n:"Café y algo dulce",   cat:"una oncecita romántica ☕" },
  bar:    { e:"🍸", n:"Bares y tragos",      cat:"un traguito y conversar 🍸" },
  mundo:  { e:"🌮", n:"Sabores del mundo",   cat:"vamos a probar algo nuevo 🌮" },
};

/* ==================================================================
   Ciudades
   ================================================================== */
const CIUDADES = {
  concepcion: { nombre:"Concepción", e:"🌊", sub:"Conce y San Pedro de la Paz",         gato:"Conce tiene de todo 🌊" },
  curico:     { nombre:"Curicó",     e:"🍇", sub:"El centro, la plaza y el mall",       gato:"Curicó, capital de la buena mesa 🍇" },
  molina:     { nombre:"Molina",     e:"🍷", sub:"Tierra de viñas, cerquita de Curicó", gato:"Molina, tranquilito y rico 🍷" },
};

/* Escala de precios por persona (CLP) */
const PRECIOS = {
  "$":    "hasta $8 mil",
  "$$":   "$8 a 15 mil",
  "$$$":  "$15 a 25 mil",
  "$$$$": "más de $25 mil",
};
