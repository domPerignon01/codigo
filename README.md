# 💌 Una pregunta para Renata

Página para invitar a salir a Renata: el botón "No" se escapa, la tarjeta se rompe, y después ella elige ciudad (Concepción, Curicó o Molina), tipo de comida, lugar, día y hora. Al final te manda la confirmación por WhatsApp.

Trae **61 locales reales** (32 en Concepción y San Pedro de la Paz, 21 en Curicó y 9 en Molina) con dirección, horario, precio, Instagram y por qué sirven para una cita. Ella puede filtrar por precio, buscar por nombre o calle, ver todos los lugares de la ciudad o apretar "🎲 Sorpréndeme".

## Estructura

```
codigo/
├── index.html            → la página
├── css/estilos.css       → colores y diseño
├── js/configuracion.js   → tu número, ciudades y categorías (edita aquí)
├── js/locales.js         → los 61 locales
└── js/app.js             → la lógica (no hace falta tocarlo)
```

## 1. Antes de subirla (importante)

Abre `js/configuracion.js` y edita el bloque `CONFIG` del comienzo:

```js
const CONFIG = {
  nombre:   "Renata",
  tuNombre: "",              // tu nombre para la firma (opcional)
  telefono: "56912345678",   // TU número: 569 + 8 dígitos, sin + ni espacios
};
```

El número se usa para el botón "📞 Ok, dímelo a la cara" y para que la confirmación te llegue a tu WhatsApp.

## 2. Publicarla en GitHub Pages

1. Entra a github.com y crea una cuenta si no tienes.
2. Arriba a la derecha: **+ → New repository**. Nómbralo `codigo`, déjalo **Public** y crea el repositorio.
3. Haz clic en **uploading an existing file**, arrastra **todo el contenido** de la carpeta `codigo` (`index.html`, `README.md` y las carpetas `css` y `js`) y presiona **Commit changes**.
4. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, luego la rama **main** y la carpeta **/ (root)**, y presiona **Save**.
5. Espera 1 o 2 minutos. Tu link queda así:

```
https://TU-USUARIO.github.io/codigo/?para=Renata
```

## 3. Personalizar lugares

Los lugares están en `js/locales.js`. Cada uno es una línea así:

```js
{c:"curico", k:"sushi", n:"La Japo", tipo:"Japonés: ramen y takoyaki", dir:"Yungay 571, local 4", comuna:"Curicó", horario:"Abre desde las 12:00", precio:"$$", ideal:"Ramen en pareja", ig:"https://www.instagram.com/lajapo_cco/"},
```

- `c`: ciudad (`concepcion`, `curico` o `molina`)
- `k`: categoría (`sushi`, `pizza`, `burger`, `cafe`, `bar` o `mundo`; están en `js/configuracion.js`)
- `precio`: `$` hasta 8 mil · `$$` 8 a 15 mil · `$$$` 15 a 25 mil · `$$$$` más de 25 mil (por persona)

Puedes agregar, borrar o cambiar los que quieras. Los horarios cambian seguido: revísalos en el Instagram del local antes de la cita. Si a ella se le ocurre otro lugar, puede escribirlo en el buscador y elegirlo igual.

## Versión 2: `amor/`

Hay una segunda página, más completa, en la carpeta `amor/`:

```
https://TU-USUARIO.github.io/codigo/amor/?para=Renata
```

- Empieza con una carta que ella abre, y la pregunta va cambiando entre sus apodos.
- Para elegir el lugar puede **deslizar** tarjetas (derecha = me tinca, izquierda = paso), ver la **lista** con filtros y búsqueda, o girar la **ruleta al azar** para que el destino elija. Los que le tincan quedan guardados.
- Elige el día en una tira de fechas y el momento (almuerzo, once, cena o bajón).
- Agrega detalles: extras (que la pases a buscar, heladito, paseo, peli, fotos, sorpresa), cómo van vestidos y cuánta hambre lleva.
- Al final recibe un **pase para 2** con todo el plan y te lo manda por WhatsApp.

Los apodos, tu número y las opciones están en `amor/config.js`. Usa los mismos lugares de `js/locales.js`.
