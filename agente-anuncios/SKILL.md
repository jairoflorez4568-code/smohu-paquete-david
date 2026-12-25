---
name: smohu-anuncios
description: Proceso para producir los anuncios semanales de SMOHU (producto, precio, foto de referencia, composición, revisión). Úsala cuando David pida crear, actualizar o revisar anuncios de SMOHU.
---

# Skill: anuncios semanales SMOHU

## Qué hace
Convierte el catálogo de SMOHU en anuncios 4:5 listos para revisar. Todo se hace en local: no publica ni envía nada.

## Entradas
1. `generador-catalogo/menu.json`: productos, pesos y precios. Un precio vacío o marcado "por confirmar" no se publica.
2. Fotos de referencia reales de cada producto (las del catálogo o fotos nuevas de David).
3. `guias/guia-ejecucion-anuncios.md`: reglas, calendario semanal y guiones.
4. `guias/guia-produccion-higgsfield.md`: estilo visual, tokens y prompts.

## Pasos
1. **Confirmar precios** con David. No usar ningún precio marcado con corchetes.
2. **Generar la imagen** partiendo de la foto real del producto como referencia (misma bolsa, misma etiqueta, mismo brisket). No inventar etiquetas ni cambiar el empaque.
3. **Guardar** la imagen en `anuncios-v1/imagenes/` con el nombre `<producto>-<semana>.jpg`.
4. **Componer** el anuncio en `anuncios-v1/anuncios-v1.html`:
   - Título arriba, junto a la marca.
   - Subtítulo corto sin recuadro, con la línea roja a la izquierda.
   - Bloque rojo abajo con peso y precio.
5. **Revisar** en el navegador: que el texto se lea sobre la foto y que el precio coincida con `menu.json`.
6. **Generar el catálogo** con `node generador-catalogo/generar.js` (requiere Node.js; no tiene dependencias).
7. **Entregar** a David la carpeta de salida para que él decida qué publicar.

## Reglas
- No publicar, enviar ni subir nada a redes sin la aprobación explícita de David.
- No usar precios, teléfonos ni enlaces marcados como "por confirmar".
- Mantener el tono de la marca: oscuro, cinematográfico, rojo y dorado.
- Si una foto de referencia no sirve (fondo, baja resolución), pedir otra antes de generar.

## Verificación
- Textos legibles sobre la foto.
- Precios iguales a `menu.json`.
- Ningún marcador `[confirmar…]` visible en la pieza final.
