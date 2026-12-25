// SMOHU · Generador local de piezas de producto.
// Uso: node generar.js            (lee menu.json y escribe en ./salida)
// Sin dependencias. No hace llamadas de red ni envía nada.

const fs = require('fs');
const path = require('path');

const DIR = __dirname;
const ENTRADA = path.join(DIR, 'menu.json');
const SALIDA = path.join(DIR, 'salida');
const PENDIENTE = '[confirmar con David]';

function esc(s) {
  return String(s == null ? '' : s)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

function slug(s) {
  return String(s).toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'pieza';
}

function leerMenu() {
  if (!fs.existsSync(ENTRADA)) {
    throw new Error('No se encontró menu.json en ' + DIR);
  }
  const datos = JSON.parse(fs.readFileSync(ENTRADA, 'utf8'));
  if (!Array.isArray(datos.productos)) {
    throw new Error('menu.json debe tener una lista "productos".');
  }
  return datos;
}

// Si un precio falta, la pieza muestra el aviso y no un número inventado.
function precioVisible(p) {
  return p.precio && String(p.precio).trim() ? esc(p.precio) : esc(PENDIENTE);
}

function pieza(p) {
  const pendiente = !(p.precio && String(p.precio).trim());
  return `<!DOCTYPE html>
<html lang="es">
<head>
<meta charset="utf-8">
<title>${esc(p.nombre)} · SMOHU</title>
<link href="https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@600;700;900&family=Inter:wght@400;600&display=swap" rel="stylesheet">
<style>
body{margin:0;background:#0E0B0A;font-family:Inter,system-ui,sans-serif}
.post{position:relative;width:1080px;height:1350px;overflow:hidden;background:radial-gradient(ellipse at 80% 15%,rgba(240,176,60,.22),transparent 45%),radial-gradient(ellipse at 10% 100%,rgba(200,29,37,.3),transparent 55%),#0E0B0A;color:#F4EFE8;padding:72px;box-sizing:border-box;display:flex;flex-direction:column;justify-content:space-between}
.marca{font:900 36px "Barlow Condensed",sans-serif;letter-spacing:.14em;text-transform:uppercase;color:#F0B03C}
h1{font:900 200px/.86 "Barlow Condensed",Impact,sans-serif;text-transform:uppercase;margin:0;letter-spacing:-.01em}
.desc{font-size:42px;line-height:1.2;max-width:22ch;margin:0}
.bloque{background:#C81D25;padding:28px 36px;display:flex;justify-content:space-between;align-items:flex-end;gap:24px}
.bloque .peso{font:900 64px/1 "Barlow Condensed",sans-serif;text-transform:uppercase}
.precio{font:900 96px/.9 "Barlow Condensed",sans-serif;color:${pendiente ? '#F0B03C' : '#F4EFE8'}}
.aviso{font:700 30px "Barlow Condensed",sans-serif;color:#F0B03C;text-transform:uppercase}
.pie{font-size:26px;color:#A89E95}
</style>
</head>
<body>
<section class="post" aria-label="${esc(p.nombre)}">
  <div>
    <p class="marca">SMOHU</p>
    <h1>${esc(p.nombre)}</h1>
  </div>
  <p class="desc">${esc(p.descripcion || '')}</p>
  <div class="bloque">
    <div>
      <div class="peso">${esc(p.peso || '')}</div>
      <div class="pie">Leña de guayabo y acacia</div>
    </div>
    <div style="text-align:right">
      <div class="precio">${precioVisible(p)}</div>
      ${pendiente ? '<div class="aviso">Precio por confirmar</div>' : ''}
    </div>
  </div>
</section>
</body>
</html>
`;
}

function indice(productos, archivos) {
  const filas = productos.map((p, i) => {
    const pend = !(p.precio && String(p.precio).trim());
    return `<tr><td>${esc(p.nombre)}</td><td>${esc(p.peso || '')}</td><td>${pend ? '<strong>Pendiente</strong>' : esc(p.precio)}</td><td><a href="${esc(archivos[i])}">Abrir pieza</a></td></tr>`;
  }).join('\n');
  return `<!DOCTYPE html>
<html lang="es">
<head><meta charset="utf-8"><title>Piezas SMOHU · índice</title>
<style>body{font:16px/1.5 system-ui,sans-serif;margin:32px;color:#14100d}table{border-collapse:collapse;width:100%}td,th{padding:10px;border-bottom:1px solid #ddd;text-align:left}a{color:#C81D25}</style>
</head>
<body>
<h1>Piezas SMOHU</h1>
<p>Generadas localmente el ${new Date().toLocaleString('es-CO')}. Los precios pendientes aparecen como "Pendiente" y no se publican hasta confirmarlos.</p>
<table><tr><th>Producto</th><th>Peso</th><th>Precio</th><th></th></tr>
${filas}
</table>
</body>
</html>
`;
}

function main() {
  const datos = leerMenu();
  const productos = datos.productos;
  if (!fs.existsSync(SALIDA)) fs.mkdirSync(SALIDA, { recursive: true });

  const archivos = productos.map((p) => {
    const nombre = 'pieza-' + slug(p.nombre) + '.html';
    fs.writeFileSync(path.join(SALIDA, nombre), pieza(p), 'utf8');
    return nombre;
  });
  fs.writeFileSync(path.join(SALIDA, 'indice.html'), indice(productos, archivos), 'utf8');

  const pendientes = productos.filter((p) => !(p.precio && String(p.precio).trim())).length;
  console.log('Piezas generadas: ' + productos.length);
  console.log('Precios pendientes: ' + pendientes);
  console.log('Abrir: ' + path.join(SALIDA, 'indice.html'));
}

try {
  main();
} catch (err) {
  console.error('Error: ' + err.message);
  process.exitCode = 1;
}
