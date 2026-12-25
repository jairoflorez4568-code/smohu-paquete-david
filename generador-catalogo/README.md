# Paquete SMOHU · Generador local de piezas

Este paquete genera las piezas de producto de SMOHU (una por producto, con el mismo estilo de la marca) en tu propio equipo o servidor. Funciona sin conexión y sin instalar nada más que Node.js.

Qué hace: lee `menu.json`, escribe un HTML por producto en `salida/` y un `indice.html` para revisar todo. Si un precio está vacío, la pieza muestra "Precio por confirmar" en lugar de un número. No envía nada a nadie ni publica nada.

## Requisitos

- Node.js 18 o más reciente. Revisa con `node -v`.

## Pasos

1. Descomprime la carpeta `paquete-smohu-local` donde quieras correrla.
2. Abre `menu.json` con un editor de texto. Cada producto tiene: `nombre`, `descripcion`, `peso` y `precio`.
3. Deja `precio` vacío (`""`) mientras no esté confirmado.
4. En PowerShell, dentro de la carpeta del paquete:

```powershell
node generar.js
```

5. Abre `salida\indice.html` en el navegador y revisa las piezas.
6. Las piezas quedan en `salida\`. Para tomar una captura, ábrela en el navegador y usa una captura de 1080 × 1350.

## Cómo agregar un producto

Copia un bloque dentro de `productos`, cambia los datos y vuelve a correr `node generar.js`. No hace falta tocar el código.

## Qué no hace

- No genera imágenes ni videos. Para fotos y videos usa la guía de Higgsfield en `demos/smohu/guias/`.
- No envía mensajes por WhatsApp. El botón de WhatsApp es un marcador, y el enlace real lo define David.
- No guarda datos de clientes ni pedidos.

## Antes de publicar una pieza

- Revisa que no quede "Precio por confirmar" en una pieza que vayas a publicar. Si queda, no la publiques.
- Revisa que el texto de la descripción coincida con lo que David ofrece hoy.
