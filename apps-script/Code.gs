// Google Apps Script web app: receives contact requests from the Vercel function
// and appends one row per request ID. Script properties required: SHEET_ID, FORM_TOKEN.
var HEADERS = ['Received at', 'Request ID', 'Name', 'Phone', 'Message'];

function doPost(e) {
  var props = PropertiesService.getScriptProperties();
  var lock = LockService.getScriptLock();
  try {
    var body = JSON.parse(e.postData.contents);
    if (!body || body.token !== props.getProperty('FORM_TOKEN')) return out_({ ok: false, error: 'unauthorized' });
    var id = String(body.requestId || '');
    if (!/^[A-Za-z0-9-]{8,64}$/.test(id)) return out_({ ok: false, error: 'bad_request_id' });

    lock.waitLock(20000);
    var sheet = SpreadsheetApp.openById(props.getProperty('SHEET_ID')).getSheets()[0];
    if (sheet.getLastRow() === 0) sheet.appendRow(HEADERS);

    var last = sheet.getLastRow();
    if (last > 1) {
      var ids = sheet.getRange(2, 2, last - 1, 1).getValues();
      for (var i = 0; i < ids.length; i++) {
        if (String(ids[i][0]).replace(/^'/, '') === id) return out_({ ok: true, duplicate: true });
      }
    }
    // Prefix with an apostrophe-safe guard so free text is never evaluated as a formula.
    sheet.appendRow([new Date(), id, safe_(body.name), safe_(body.phone), safe_(body.message)]);
    return out_({ ok: true });
  } catch (err) {
    return out_({ ok: false, error: 'server_error' });
  } finally {
    try { lock.releaseLock(); } catch (x) {}
  }
}

function safe_(v) {
  var s = String(v == null ? '' : v);
  return /^[=+\-@\t\r]/.test(s) ? "'" + s : s;
}

function out_(obj) {
  return ContentService.createTextOutput(JSON.stringify(obj)).setMimeType(ContentService.MimeType.JSON);
}
