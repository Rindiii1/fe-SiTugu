export const DateFormat = (isoString, options = {}) => {
  const tanggal = new Date(isoString);

  const hariList = [
    'Minggu', 'Senin', 'Selasa', 'Rabu',
    'Kamis', 'Jumat', 'Sabtu'
  ];

  const bulanList = [
    'Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni',
    'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'
  ];

  const hariNama = hariList[tanggal.getDay()];
  const tanggalAngka = tanggal.getDate();
  const bulanNama = bulanList[tanggal.getMonth()];
  const tahun = tanggal.getFullYear();

  const jam = tanggal.getHours().toString().padStart(2, '0');
  const menit = tanggal.getMinutes().toString().padStart(2, '0');
  const detik = tanggal.getSeconds().toString().padStart(2, '0');
  const waktuLengkap = `${jam}:${menit}:${detik}`;

  const {
    includeDay = true,
    includeDate = true,
    includeMonth = true,
    includeYear = true,
    includeTime = false,
    only = null,
  } = options;

  // Mode khusus "only"
  if (only === 'day') return hariNama;
  if (only === 'date') return `${tanggalAngka} ${bulanNama} ${tahun}`;
  if (only === 'month') return bulanNama;
  if (only === 'year') return `${tahun}`;
  if (only === 'dateOnly') return `${tanggalAngka}`;
  if (only === 'dayDate') return `${hariNama}, ${tanggalAngka}`;
  if (only === 'time') return waktuLengkap;

  // Format default
  let parts = [];

  if (includeDay) parts.push(hariNama);

  if (includeDate || includeMonth || includeYear) {
    let datePart = [];
    if (includeDate) datePart.push(tanggalAngka);
    if (includeMonth) datePart.push(bulanNama);
    if (includeYear) datePart.push(tahun);
    parts.push(datePart.join(' '));
  }

  if (includeTime) {
    parts[parts.length - 1] += ` (${waktuLengkap})`;
  }

  return parts.join(', ');
};


// DateFormat("2025-06-17T09:00:00.000Z")
// // 👉 "Selasa, 17 Juni 2025"

// DateFormat("2025-06-17T09:00:00.000Z", { includeTime: true })
// // 👉 "Selasa, 17 Juni 2025 (09:00:00)"

// DateFormat("2025-06-17T09:00:00.000Z", {
//   includeDay: false,
//   includeMonth: true,
//   includeYear: false,
//   includeTime: true
// })
// // 👉 "17 Juni (09:00:00)"

// DateFormat("2025-06-17T09:00:00.000Z", { only: 'time' })
// // 👉 "09:00:00"

// DateFormat("2025-06-17T09:41:52.000Z")
// // 👉 "Selasa, 17 Juni 2025"

// DateFormat("2025-06-17T09:41:52.000Z", { only: 'day' })
// // 👉 "Selasa"

// DateFormat("2025-06-17T09:41:52.000Z", { only: 'date' })
// // 👉 "17 Juni 2025"

// DateFormat("2025-06-17T09:41:52.000Z", { only: 'year' })
// // 👉 "2025"

// DateFormat("2025-06-17T09:41:52.000Z", { only: 'dateOnly' })
// // 👉 "17"

// DateFormat("2025-06-17T09:41:52.000Z", { only: 'dayDate' })
// // 👉 "Selasa, 17"

// DateFormat("2025-06-17T09:41:52.000Z", {
//   includeDay: false,
//   includeDate: true,
//   includeMonth: true,
//   includeYear: false
// })
// // 👉 "17 Juni"





export const formatDateToInput = (isoDateStr) => {
  return isoDateStr.split('T')[0]; // dari "2024-05-20T00:00:00.000Z" jadi "2024-05-20"
};