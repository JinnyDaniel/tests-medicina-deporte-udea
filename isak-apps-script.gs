/**
 * Proforma antropométrica ISAK 1 — sincronización con Google Sheets
 * ---------------------------------------------------------------
 * Pega este código en Extensiones → Apps Script de tu hoja de cálculo,
 * cambia la CLAVE y publícalo como aplicación web:
 *   Implementar → Nueva implementación → Aplicación web
 *   Ejecutar como: Yo · Quién tiene acceso: Cualquier usuario
 *
 * El script crea dos pestañas en la hoja:
 *   «Pacientes»     una fila por paciente
 *   «Evaluaciones»  una fila por evaluación, con los valores finales de cada medida,
 *                   los resultados principales y una columna «json» con las tomas completas
 * No edites a mano la columna «json»: es la que usa la página para recuperar los datos.
 */

const CLAVE = "CAMBIA-ESTA-CLAVE-por-una-larga-y-secreta";

const COLS_PACIENTES = ["id", "documento", "nombre", "sexo", "fechaNac", "deporte", "modalidad", "nivel", "telefono", "actualizado", "eliminado", "json"];

const MEDIDAS = ["masa", "talla", "tallaSentado", "envergadura",
  "triceps", "subescapular", "biceps", "crestaIliaca", "supraespinal", "abdominal", "musloFrontal", "pantorrillaMedial",
  "brazoRelajado", "brazoContraido", "cintura", "cadera", "pantorrilla",
  "humero", "biestiloideo", "femur"];
const RESULTADOS = ["imc", "sum6", "sum8", "endo", "meso", "ecto",
  "grasa_yuhasz", "grasa_faulkner", "grasa_durnin", "grasa_withers", "grasa_jp3m", "grasa_evans"];
const COLS_EVALUACIONES = ["id", "pacienteId", "documento", "nombre", "fecha", "evaluador", "lugar", "actualizado", "eliminado"]
  .concat(MEDIDAS, RESULTADOS, ["json"]);

function doGet() {
  return json_({ ok: true, mensaje: "Servicio activo. Usa la página de la proforma para sincronizar." });
}

function doPost(e) {
  let p;
  try {
    p = JSON.parse(e.postData.contents);
  } catch (err) {
    return json_({ ok: false, error: "Solicitud inválida" });
  }
  if (!p || p.clave !== CLAVE || CLAVE.indexOf("CAMBIA-ESTA-CLAVE") === 0) {
    return json_({ ok: false, error: "Clave incorrecta (o aún no la cambiaste en el script)" });
  }
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  if (p.accion === "ping") return json_({ ok: true, hoja: ss.getName() });
  if (p.accion !== "sync") return json_({ ok: false, error: "Acción desconocida" });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const hojaP = hoja_(ss, "Pacientes", COLS_PACIENTES);
    const hojaE = hoja_(ss, "Evaluaciones", COLS_EVALUACIONES);
    const pacientes = p.pacientes || [];
    const evaluaciones = p.evaluaciones || [];
    const porId = {};
    pacientes.forEach(function (x) { porId[x.id] = x; });

    upsert_(hojaP, COLS_PACIENTES, pacientes, function (x) {
      return {
        id: x.id, documento: x.documento || "", nombre: x.nombre || "", sexo: x.sexo || "", fechaNac: x.fechaNac || "",
        deporte: x.deporte || "", modalidad: x.modalidad || "", nivel: x.nivel || "", telefono: x.telefono || "",
        actualizado: x.actualizado || "", eliminado: x.eliminado ? "sí" : "", json: JSON.stringify(x),
      };
    });

    const pacientesHoja = leer_(hojaP, COLS_PACIENTES);
    const pacPorId = {};
    pacientesHoja.forEach(function (x) { pacPorId[x.id] = x; });

    upsert_(hojaE, COLS_EVALUACIONES, evaluaciones, function (x) {
      const pac = porId[x.pacienteId] || pacPorId[x.pacienteId] || {};
      const r = x.resumen || {};
      const fila = {
        id: x.id, pacienteId: x.pacienteId, documento: pac.documento || "", nombre: pac.nombre || "",
        fecha: x.fecha || "", evaluador: x.evaluador || "", lugar: x.lugar || "",
        actualizado: x.actualizado || "", eliminado: x.eliminado ? "sí" : "",
      };
      MEDIDAS.concat(RESULTADOS).forEach(function (k) { fila[k] = r[k] === undefined ? "" : r[k]; });
      const copia = JSON.parse(JSON.stringify(x));
      delete copia.resumen;
      fila.json = JSON.stringify(copia);
      return fila;
    });

    // Devolver todo lo que hay en la hoja para que la página se actualice
    const todosP = leer_(hojaP, COLS_PACIENTES).map(function (f) { return parse_(f.json); }).filter(Boolean);
    const todosE = leer_(hojaE, COLS_EVALUACIONES).map(function (f) { return parse_(f.json); }).filter(Boolean);
    return json_({ ok: true, pacientes: todosP, evaluaciones: todosE });
  } finally {
    lock.releaseLock();
  }
}

// ---------- utilidades ----------
function json_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
function parse_(s) {
  try { return JSON.parse(s); } catch (e) { return null; }
}
function hoja_(ss, nombre, cols) {
  let h = ss.getSheetByName(nombre);
  if (!h) {
    h = ss.insertSheet(nombre);
    h.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight("bold");
    h.setFrozenRows(1);
  }
  return h;
}
function leer_(h, cols) {
  const n = h.getLastRow() - 1;
  if (n < 1) return [];
  return h.getRange(2, 1, n, cols.length).getValues().map(function (fila) {
    const o = {};
    cols.forEach(function (c, i) { o[c] = fila[i]; });
    return o;
  });
}
// Inserta o actualiza por id; solo sobrescribe si lo recibido es más reciente
function upsert_(h, cols, registros, aFila) {
  if (!registros.length) return;
  const iId = cols.indexOf("id"), iJson = cols.indexOf("json");
  const n = h.getLastRow() - 1;
  const datos = n > 0 ? h.getRange(2, 1, n, cols.length).getValues() : [];
  const filaDe = {};
  datos.forEach(function (f, i) { filaDe[f[iId]] = i; });
  const nuevas = [];
  registros.forEach(function (x) {
    const fila = aFila(x);
    const valores = cols.map(function (c) { return fila[c] === undefined ? "" : fila[c]; });
    if (filaDe.hasOwnProperty(x.id)) {
      const i = filaDe[x.id];
      // Se compara con la fecha guardada dentro del json (Sheets puede convertir la columna «actualizado» en fecha)
      const previo = parse_(datos[i][iJson]) || {};
      if (String(previo.actualizado || "") <= String(x.actualizado || "")) datos[i] = valores;
    } else {
      filaDe[x.id] = datos.length + nuevas.length;
      nuevas.push(valores);
    }
  });
  if (datos.length) h.getRange(2, 1, datos.length, cols.length).setValues(datos);
  if (nuevas.length) h.getRange(datos.length + 2, 1, nuevas.length, cols.length).setValues(nuevas);
}
