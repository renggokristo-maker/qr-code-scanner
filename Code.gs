// Ganti SPREADSHEET_ID dengan ID dari link Google Sheets Anda
const SPREADSHEET_ID = '1Q-oT3iU4E-AFBbXzfaN3rapyIQhVZJ_Le6m9IaQZBsk';

function doGet(e) {
  return HtmlService.createHtmlOutputFromFile('Index')
    .setTitle('QR Scanner to Spreadsheet');
}

/**
 * Menyimpan hasil scan ke sheet "Scans".
 * Dipanggil dari client via google.script.run
 */
function saveScan(scannedText) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  let sheet = ss.getSheetByName('Scans');
  if (!sheet) {
    sheet = ss.insertSheet('Scans');
    // Header opsional
    sheet.appendRow(['Timestamp','ScannedText']);
  }
  sheet.appendRow([new Date(), scannedText]);
  return {status: 'ok', text: scannedText};
}

/**
 * Contoh fungsi pembacaan/cek dari sheet (opsional)
 */
function lookupScan(query) {
  const ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  const sheet = ss.getSheetByName('Scans');
  if (!sheet) return [];
  const data = sheet.getDataRange().getValues();
  // cari baris yang mengandung query (kolom 2)
  return data.filter((r,i) => i>0 && String(r[1]).indexOf(query) !== -1);
}
