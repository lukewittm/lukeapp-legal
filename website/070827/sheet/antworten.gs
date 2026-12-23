// Sammelt die Rückmeldungen der Hochzeitsseite in diesem Google Sheet.
var BLATT = "Antworten";
var FELDER = ["name", "kontakt", "erwachsene", "kinder", "essen", "anmerkung", "naechte",
              "einzelzimmer", "doppelzimmer", "kinderbett", "sprache"];
var KOPF = ["Zeitpunkt", "Name", "Kontakt", "Erwachsene", "Kinder", "Essen", "Anmerkung", "Nächte",
            "Einzelzimmer", "Doppelzimmer", "Kinderbett", "Sprache"];

function doPost(e) {
  var p = (e && e.parameter) || {};
  if (p._gotcha) return antwort(true);              // Spam-Falle
  if (!p.name || !p.naechte) return antwort(false);

  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var datei = SpreadsheetApp.getActiveSpreadsheet();
    var blatt = datei.getSheetByName(BLATT) || datei.insertSheet(BLATT);
    if (blatt.getLastRow() === 0) {
      blatt.appendRow(KOPF);
      blatt.setFrozenRows(1);
    }
    var zeile = [new Date()].concat(FELDER.map(function (f) { return sicher(p[f]); }));
    blatt.appendRow(zeile);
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
