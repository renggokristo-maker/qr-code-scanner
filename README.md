# QR Code Scanner → Google Sheets

File di repo ini adalah contoh Google Apps Script + client HTML untuk memindai QR lewat kamera HP dan menyimpan hasil ke Google Spreadsheet.

Isi:
- Code.gs — fungsi Apps Script (doGet, saveScan, lookupScan)
- Index.html — UI frontend yang memakai ZXing untuk scanning

Deploy (manual):
1. Buka spreadsheet Anda (ID sudah diisi di Code.gs; ganti jika perlu).
2. Extensions → Apps Script.
3. Di proyek Apps Script buat 2 file: Code.gs (paste kode dari repo) dan Index.html (paste kode dari repo).
4. Save.
5. Deploy → New deployment → Pilih "Web app".
   - Execute as: Me
   - Who has access: Anyone (atau Anyone with the link)
6. Klik Deploy → ikuti otorisasi Google.
7. Buka URL Web App di browser HP (buka di tab baru), izinkan kamera.
8. Tekan Start → arahkan kamera ke QR → hasil akan disimpan di sheet "Scans".

Catatan keamanan:
- Jika pilih akses "Anyone", siapa saja yang buka link bisa menulis ke spreadsheet.
- Jika ingin verifikasi, saya bisa tambahkan pengecekan sebelum menyimpan (cek daftar terdaftar di sheet lain).
