# 💌 Una pregunta para Renata

Página para invitar a salir a Renata: el botón "No" se escapa, la tarjeta se rompe, y después ella elige ciudad (Concepción, Curicó o Molina), tipo de comida, lugar, día y hora. Al final te manda la confirmación por WhatsApp.

## Estructura

```
codigo/
├── index.html            → la página
├── css/estilos.css       → colores y diseño
├── js/configuracion.js   → tu número, nombres y lugares (edita aquí)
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

Los lugares están en `CIUDADES`, dentro de `js/configuracion.js`. Cada uno tiene:

```js
{n:"Nombre", z:"Dirección o zona", d:"Descripción corta"}
```

Puedes agregar, borrar o cambiar los que quieras. Si a ella se le ocurre otro lugar, puede escribirlo en el buscador y elegirlo igual.
