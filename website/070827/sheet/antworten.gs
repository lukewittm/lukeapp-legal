// Sammelt die Rückmeldungen der Hochzeitsseite in diesem Google Sheet.
// Jedes Formular schreibt in seinen eigenen Tab.
var TABS = {
  hotel: {
    name: "Hotel",
    kopf: ["Zeitpunkt", "Name", "Kontakt", "Erwachsene", "Kinder", "Nächte",
           "Einzelzimmer", "Doppelzimmer", "Kinderbett", "Anmerkung", "Sprache"],
    felder: ["name", "kontakt", "erwachsene", "kinder", "naechte",
             "einzelzimmer", "doppelzimmer", "kinderbett", "anmerkung", "sprache"]
  },
  essen: {
    name: "Essen",
    kopf: ["Zeitpunkt", "Name", "Kontakt", "Essen", "Anmerkung", "Sprache"],
    felder: ["name", "kontakt", "essen", "anmerkung", "sprache"]
  }
};

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p._gotcha) return antwort(true);              // Spam-Falle
  var tab = p.art === "hotel" ? TABS.hotel : p.art === "essen" ? TABS.essen : null;
  if (!tab || !p.name) return antwort(false);
  if (p.art === "hotel" && !p.naechte) return antwort(false);

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var datei = SpreadsheetApp.getActiveSpreadsheet();
    var blatt = datei.getSheetByName(tab.name) || datei.insertSheet(tab.name);
    if (blatt.getLastRow() === 0) {
      blatt.appendRow(tab.kopf);
      blatt.setFrozenRows(1);
    }
    blatt.appendRow([new Date()].concat(tab.felder.map(function (f) { return sicher(p[f]); })));
  } finally {
    lock.releaseLock();
  }
  return antwort(true);
}

// Verhindert, dass Eingaben als Formel ausgeführt werden.
function sicher(wert) {
  var s = String(wert || "").slice(0, 2000);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function antwort(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
