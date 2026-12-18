/**
 * LA NAVE PERDIDA EN TU CASA (Lucas AR) — backend
 * Hoja "Partidas": Fecha | Segundos
 */
const HOJA = 'Partidas';

function hoja_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let h = ss.getSheetByName(HOJA);
  if (!h) {
    h = ss.insertSheet(HOJA);
    h.appendRow(['Fecha', 'Segundos']);
    h.setFrozenRows(1);
  }
  return h;
}

function datos_() {
  const h = hoja_();
  const n = h.getLastRow() - 1;
  if (n < 1) return { record: 0, partidas: 0 };
  const seg = h.getRange(2, 2, n, 1).getValues().map(r => Number(r[0])).filter(x => x > 0);
  return { record: seg.length ? Math.min.apply(null, seg) : 0, partidas: seg.length };
}

function doGet(e) {
  const p = (e && e.parameter) || {};
  let res;
  if (p.accion === 'guardar') {
    const seg = Math.round(Number(p.segundos));
    if (!(seg > 0 && seg < 86400)) {
      res = { ok: false, error: 'tiempo no válido' };
    } else {
      const antes = datos_();
      hoja_().appendRow([new Date(), seg]);
      res = { ok: true, nuevoRecord: !antes.record || seg < antes.record };
    }
  } else {
    res = datos_();
  }
  return ContentService.createTextOutput(JSON.stringify(res)).setMimeType(ContentService.MimeType.JSON);
}
