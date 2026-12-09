const MESES = {
  ene: 0, enero: 0, jan: 0,
  feb: 1, febrero: 1,
  mar: 2, marzo: 2,
  abr: 3, abril: 3, apr: 3,
  may: 4, mayo: 4,
  jun: 5, junio: 5,
  jul: 6, julio: 6,
  ago: 7, agosto: 7, aug: 7,
  sep: 8, sept: 8, set: 8, septiembre: 8,
  oct: 9, octubre: 9,
  nov: 10, noviembre: 10,
  dic: 11, diciembre: 11, dec: 11
};

// Devuelve un timestamp; "presente" = Infinity; fecha no reconocida = null
function parseFecha(txt) {
  const t = (txt || '').trim().toLowerCase();
  if (!t) return null;
  if (/^(presente|actualidad|actualmente|present)$/.test(t)) return Infinity;
  let m;
  // 2026-11 o 2026-11-05
  if ((m = t.match(/^(\d{4})-(\d{1,2})(?:-(\d{1,2}))?$/)))
    return new Date(+m[1], +m[2] - 1, +(m[3] || 1)).getTime();
  // 11/2026 o 05/11/2026
  if ((m = t.match(/^(?:(\d{1,2})[\/.-])?(\d{1,2})[\/.-](\d{4})$/)))
    return new Date(+m[3], +m[2] - 1, +(m[1] || 1)).getTime();
  // nov 2026, noviembre de 2026
  if ((m = t.match(/^([a-záéíóú]+)\.?\s+(?:de\s+)?(\d{4})$/)) && m[1] in MESES)
    return new Date(+m[2], MESES[m[1]], 1).getTime();
  // 2026
  if ((m = t.match(/^(\d{4})$/))) return new Date(+m[1], 0, 1).getTime();
  return null;
}

// Parser CSV con comillas; detecta coma o punto y coma
function parseCSV(texto) {
  texto = texto.replace(/^\uFEFF/, '');
  const primera = texto.split(/\r?\n/)[0];
  const sep = (primera.match(/;/g) || []).length > (primera.match(/,/g) || []).length ? ';' : ',';
  const filas = [];
  let fila = [], campo = '', comillas = false;
  for (let i = 0; i < texto.length; i++) {
    const c = texto[i];
    if (comillas) {
      if (c === '"' && texto[i + 1] === '"') { campo += '"'; i++; }
      else if (c === '"') comillas = false;
      else campo += c;
    } else if (c === '"') comillas = true;
    else if (c === sep) { fila.push(campo); campo = ''; }
    else if (c === '\n' || c === '\r') {
      if (c === '\r' && texto[i + 1] === '\n') i++;
      fila.push(campo); filas.push(fila); fila = []; campo = '';
    } else campo += c;
  }
  if (campo || fila.length) { fila.push(campo); filas.push(fila); }
  const [cab, ...datos] = filas.filter(f => f.some(x => x.trim()));
  const claves = cab.map(h => h.trim());
  return datos.map(f => Object.fromEntries(claves.map((k, i) => [k, (f[i] || '').trim()])));
}

function ordenar(items) {
  return items.sort((a, b) => {
    const aPres = a.hasta === Infinity, bPres = b.hasta === Infinity;
    if (aPres !== bPres) return aPres ? -1 : 1;        // presentes arriba
    if (aPres) return b.desde - a.desde;               // entre presentes: empezó más tarde primero
    if (a.hasta !== b.hasta) return b.hasta - a.hasta; // pasadas: terminó más tarde primero
    return b.desde - a.desde;
  });
}

const fmt = ts => ts === Infinity
  ? 'presente'
  : new Date(ts).toLocaleDateString('es-ES', { month: 'short', year: 'numeric' });

async function cargarExperiencia() {
    const cont = document.getElementById('lista-experiencia');
    console.log('contenedor:', cont);
    if (!cont) return;
    try {
    const resp = await fetch('resources/experience.json');
    if (!resp.ok) throw new Error(resp.status);
    const filas = await resp.json();

    const items = filas.map(f => ({
      titulo: f.Title,
      lugar: f.Where,
      descripcion: f.Description ?? f.Cescription ?? '', // admite la errata antigua de la cabecera
      desde: parseFecha(f.Desde),
      hasta: parseFecha(f.Hasta),
    }));

    items.filter(i => i.desde === null || i.hasta === null)
         .forEach(i => console.warn('Fecha no reconocida:', i.titulo));

    ordenar(items.filter(i => i.desde !== null && i.hasta !== null)).forEach(i => {
      const art = document.createElement('article');
      if (i.hasta === Infinity) art.classList.add('actual');

      const h3 = document.createElement('h3');
      h3.textContent = i.titulo;

      const lugar = document.createElement('p');
      lugar.className = 'lugar';
      lugar.textContent = i.lugar;

      const fechas = document.createElement('p');
      fechas.className = 'fechas';
      fechas.textContent = `${fmt(i.desde)} - ${fmt(i.hasta)}`;

      const enter = document.createElement('br');

      art.append(h3, lugar, fechas);

      // Solo se crea el párrafo si hay descripción
      if (i.descripcion) {
        const desc = document.createElement('p');
        desc.className = 'descripcion';
        desc.textContent = i.descripcion;
        art.append(desc);
      }

      cont.append(art);
      cont.append(enter);
    });
  } catch (e) {
    console.error('No se pudo cargar el CSV', e);
  }
}

document.addEventListener('DOMContentLoaded', cargarExperiencia);
