// Edita este archivo: tu número, nombres y los lugares de cada ciudad.

/* ==================================================================
   ✏️  CONFIGURA ESTO ANTES DE PUBLICAR
   ================================================================== */
const CONFIG = {
  nombre:   "Renata",        // se reemplaza si el link trae ?para=Nombre
  tuNombre: "",              // tu nombre para la firma final (opcional). Ej: "Matías"
  telefono: "56912345678",   // TU número con código de país, sin + ni espacios (WhatsApp y llamada)
};

/* ==================================================================
   Lugares (Concepción, Curicó y Molina)
   n = nombre · z = zona/dirección · d = descripción corta
   Puedes agregar, borrar o cambiar lo que quieras.
   ================================================================== */
const CATEGORIAS = {
  hamburguesas:{ e:"🍔", n:"Hamburguesas",       cat:"hamburguesa = humana feliz 🍔" },
  pizza:       { e:"🍕", n:"Pizza",              cat:"la pizza nunca falla 🍕" },
  sushi:       { e:"🍣", n:"Sushi",              cat:"yo voto sushi 🍣 (y me guardas uno)" },
  parrilla:    { e:"🥩", n:"Parrilla",           cat:"carnecita a la parrilla… 🤤" },
  chilena:     { e:"🥘", n:"Comida chilena",     cat:"comida de verdad, como en la casa 🥘" },
  peruana:     { e:"🐟", n:"Peruana y mariscos", cat:"ceviche y pisco sour, porfa 🐟" },
  china:       { e:"🥡", n:"China",              cat:"arrollado primavera para mí 🥡" },
  cafe:        { e:"☕", n:"Café / Once",        cat:"una oncecita romántica ☕" },
};

const CIUDADES = {
  concepcion:{
    nombre:"Concepción", e:"🌊", sub:"Conce, el centro y el Barrio Universitario",
    lugares:{
      hamburguesas:[
        {n:"The Burger House", z:"Concepción", d:"De las hamburguesas más recomendadas del Biobío"},
        {n:"Fuente Penquista", z:"Víctor Lamas 361", d:"Onda rockera, sánguches y burgers contundentes"},
        {n:"Mamut", z:"Mall del Centro / Mall Plaza Trébol", d:"Clásico seguro, porciones generosas"},
        {n:"Johnny Rockets", z:"Concepción", d:"Diner americano con malteadas"},
      ],
      sushi:[
        {n:"Izakaya Sushi", z:"Lincoyán 130", d:"Chiquitito e íntimo, sushi y ramen. Mejor reservar"},
        {n:"Miyagi Sushi Restobar", z:"Barrio Universitario", d:"Sushi y tragos con buen ambiente"},
        {n:"Kei Restobar", z:"Concepción", d:"Sushi y ceviche"},
        {n:"Nobu Sushi", z:"Concepción", d:"Rolls clásicos y buenas promos"},
      ],
      pizza:[
        {n:"La Pinta CCP", z:"Paicaví 312", d:"Pizzas ricas + cervezas artesanales"},
        {n:"Castillo Bar", z:"Centro de Concepción", d:"Pizzas y picoteo para compartir"},
        {n:"Bar Galería Aura", z:"Centro de Concepción", d:"Bar con galería de arte y opciones veganas"},
      ],
      parrilla:[
        {n:"La Parrilla de Don Talo", z:"Baquedano 216", d:"Parrilla tradicional penquista"},
        {n:"Tiralomo", z:"Concepción", d:"Carnes a la parrilla, para algo más especial"},
      ],
      chilena:[
        {n:"Fuente Alemana", z:"O'Higgins 513", d:"El lomito clásico de Conce"},
        {n:"Rincón Criollo", z:"Concepción", d:"Cocina chilena casera"},
      ],
      peruana:[
        {n:"Fina Estampa", z:"Angol 298", d:"Cocina peruana, ceviche y pisco sour"},
        {n:"Faro Belén", z:"Bulnes 382", d:"Pescados y mariscos frescos, más elegante"},
      ],
      cafe:[
        {n:"Café Cantabria", z:"Caupolicán 415", d:"Café tradicional del centro"},
        {n:"Gatoflojo Café", z:"Concepción", d:"Cafecito y algo dulce"},
      ],
    }
  },
  curico:{
    nombre:"Curicó", e:"🍇", sub:"El centro, la Plaza de Armas y alrededores",
    lugares:{
      sushi:[
        {n:"Panda Sushi", z:"Merced 624", d:"De los sushis favoritos de Curicó"},
        {n:"Sushi Roll Curicó", z:"Argomedo 95", d:"Rolls clásicos en pleno centro"},
        {n:"Tatami", z:"Curicó", d:"Comida japonesa"},
      ],
      pizza:[
        {n:"Pizzería La Góndola", z:"Curicó", d:"Pizzería clásica y muy recomendada"},
        {n:"Pizzería Real", z:"Francisco Moreno 434", d:"Pizzas y una lasaña que dicen que es de miedo"},
        {n:"Boulevard Restobar", z:"Prat 395", d:"Pub chico con buenos tragos y pizzas"},
      ],
      hamburguesas:[
        {n:"Mamut", z:"Mall Curicó · O'Higgins 201", d:"Hamburguesas y sánguches grandes"},
        {n:"Comple-Tito", z:"Curicó", d:"Completos y sánguches al paso"},
        {n:"Juan Maestro", z:"Mall Curicó · O'Higgins 201", d:"Sánguches de siempre"},
      ],
      parrilla:[
        {n:"Brasas de Zapallar", z:"Camino a Zapallar", d:"Carnes a las brasas, a pasos de la Ruta 5"},
        {n:"La Pica' de los Chanchitos", z:"Yungay", d:"Picada criolla y contundente"},
      ],
      china:[
        {n:"Restaurant Whay Hau", z:"Yungay con Montt", d:"Comida china de toda la vida"},
      ],
      cafe:[
        {n:"Díaz de Café", z:"Carrera 318", d:"Cafés y tés distintos, muy rico"},
        {n:"Granita di Caffe", z:"Yungay 660", d:"Café y algo dulce en el centro"},
        {n:"Trigal", z:"Villota", d:"Panadería y pastelería para la once"},
      ],
    }
  },
  molina:{
    nombre:"Molina", e:"🍷", sub:"Tierra de viñas, cerquita de Curicó",
    lugares:{
      chilena:[
        {n:"Germania", z:"Molina", d:"El clásico de Molina, comida chilena"},
        {n:"Hostería Itahue", z:"Molina", d:"Cocina chilena tranquila"},
        {n:"Santa Rosa", z:"Ruta 5 Sur", d:"Buen lugar para almorzar"},
        {n:"La Pica de Las Brujas", z:"Molina", d:"Picada chilena"},
      ],
      sushi:[
        {n:"Master Sushi Molina", z:"Maipú 2113", d:"Sushi fresco y a buen precio"},
        {n:"Ryu Sushi", z:"Molina", d:"Sushi y handrolls"},
        {n:"Sushikai", z:"Molina", d:"Cortes de sushi y handrolls"},
        {n:"Take's Café", z:"Independencia 1917", d:"Café y sushi en el mismo lugar"},
      ],
      pizza:[
        {n:"La Toscana", z:"Molina", d:"Dicen que de las mejores pizzas de la región"},
        {n:"Donline Pizza", z:"Molina", d:"Pizzas artesanales a la piedra"},
      ],
      hamburguesas:[
        {n:"Donline Pizza", z:"Molina", d:"Además de pizzas, tienen hamburguesas"},
      ],
      cafe:[
        {n:"Panadería Francesa", z:"Molina", d:"Pan exquisito para una once"},
        {n:"Take's Café", z:"Independencia 1917", d:"Cafecito tranquilo"},
      ],
    }
  },
};
