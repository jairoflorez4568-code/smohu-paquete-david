# SMOHU · Anuncios v1 · Fuentes y prompts para Higgsfield

Borrador. Los prompts sirven para generar la foto de cada recuadro de `anuncios-v1.html`. No incluyen texto en la imagen: el texto se agrega en el diseño.

## 1. De dónde salen las referencias

Hace falta material real antes de generar. En orden de prioridad:

1. **Fotos propias del producto** (celular de David, con luz natural). Es la referencia más importante: sin ella la IA inventa el producto.
2. **Carta en Drive**: pedir a David acceso de lectura a la carpeta o una exportación en PDF. Con eso se confirman nombres, pesos y descripciones. *(Conector de Google Drive disponible, sin conectar.)*
3. **Publicaciones de Instagram y Facebook de SMOHU**: capturas de las publicaciones que más reacciones tuvieron, para copiar encuadre y luz, no el producto. Sin acceso directo, David puede exportar su perfil o enviar capturas.
4. **Referencia de estilo**: la segunda imagen de referencia del proyecto (oscura, cinematográfica, humo, rojo y dorado).

Guardar todo en una carpeta `referencias-smohu/` con subcarpetas `productos/`, `estilo/` y `redes/`. Nombre de archivo: `producto-brisket-01.jpg`.

## 2. Estilo base (incluir en cada prompt)

> Estilo cinematográfico, fondo casi negro cálido (#0E0B0A), luz cálida dorada (#F0B03C) desde un costado, humo denso, acentos rojo (#C81D25), texturas de madera oscura y carne ahumada con corteza brillante, profundidad de campo baja, sin texto, sin logotipos, sin manos, sin personas.

## 3. Prompts de imagen fija (4:5)

### Recuadro 1 · Portada
> Tabla de madera oscura con ahumados recién salidos del ahumador, columnas de humo que suben en contraluz, un trozo de brisket en primer plano, [estilo base]. Composición con espacio libre arriba para el título.

### Recuadro 2 · Brisket
> Corte de brisket ahumado tajado sobre tabla, vapor suave, bordes con corteza oscura y brillante, empaque al vacío junto al producto, [estilo base]. Mantener la forma exacta de la foto de referencia `producto-brisket-01.jpg`.

### Recuadro 3 · Combo
> Tres bandejas en línea sobre madera: brisket tajado, boston butt en pulled y sausage ahumada, con el mismo tratamiento de luz, [estilo base]. Cada producto debe coincidir con su foto de referencia.

### Recuadro 4 · Arma tu tabla
> Tabla de madera con sausage cortada, pork belly en láminas y alitas BBQ brillantes, sin fuego a la vista, humo tenue, [estilo base]. Composición en diagonal, espacio libre abajo para el texto.

## 4. Prompts de video corto (9:16, 5 a 8 s, imagen a video)

Usar la imagen aprobada del recuadro como primer cuadro.

- **Brisket:** cámara lenta sobre una lonja tajada, vapor que sube, luz dorada desde la izquierda, sin cortes bruscos, la forma del producto no cambia.
- **Combo:** cámara que avanza sobre las tres bandejas en línea, movimiento lento y estable.
- **Tabla:** humo que se desplaza sobre la tabla, sin manos ni cubiertos.

## 5. Lista antes de aprobar una toma

- [ ] El producto se parece a su foto de referencia.
- [ ] No hay texto, logotipo ni letras deformadas dentro de la imagen.
- [ ] No hay personas ni manos, salvo que David lo pida.
- [ ] Los colores son los de la marca (sin azul ni verde de fondo).
- [ ] El espacio para el texto está libre.

## 6. Pendientes antes de generar

- Fotos reales de cada producto (ninguna se ha recibido todavía).
- Confirmar precios y pesos con David.
- Revisar en la plataforma de Higgsfield qué modelo ofrece relación 4:5 y 9:16, y cuánto cuesta cada generación. Generar una prueba corta antes de hacer el lote.
- Autorización de David para generar con su cuenta y gastar créditos.
