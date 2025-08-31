import * as XLSX from 'xlsx';

export function parseNavExcel(file, callback) {
  const reader = new FileReader();
  reader.onload = (e) => {
    const data = new Uint8Array(e.target.result);
    const workbook = XLSX.read(data, { type: 'array' });
    const sheetName = workbook.SheetNames[0];
    const worksheet = workbook.Sheets[sheetName];
    const json = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
    // Find the header row and NAV data
    let navRows = [];
    for (let i = 0; i < json.length; i++) {
      if (json[i][0] === 'NAV Date' && json[i][1] === 'NAV (Rs)') {
        navRows = json.slice(i + 1);
        break;
      }
    }
    // Format: [{ date, nav }]
    const navData = navRows
      .filter(row => row[0] && row[1])
      .map(row => ({ date: row[0], nav: parseFloat(row[1]) }))
      .filter(d => !isNaN(d.nav));
    callback(navData);
  };
  reader.readAsArrayBuffer(file);
}
