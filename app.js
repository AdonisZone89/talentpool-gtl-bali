const VENDORS = [
  { code: 'BAS', label: 'BAS', color: '#22c55e' },
  { code: 'MyRobin', label: 'MyRobin', color: '#3b82f6' },
  { code: 'IPI', label: 'IPI', color: '#f97316' },
  { code: 'EGS', label: 'EGS', color: '#a855f7' },
  { code: 'UGBM', label: 'UGBM', color: '#ec4899' },
];

const REQUIRED_HEADERS = [
  'Email Address',
  'Lokasi Hub Yang Dilamar',
  'Nama Lengkap Sesuai KTP',
  'Provinsi',
  'Kota/Kabupaten (Domisili)',
  'Kecamatan (Domisili)',
  'Kelurahan (Domisili)',
  'Alamat Lengkap (Domisili)',
];

const FILE_NAME_PATTERN = /^Draft\s+Talentpool\s+GTL\s+(BAS|MyRobin|IPI|EGS|UGBM)$/i;
const echarts = window.echarts;
const XLSX = window.XLSX;

const DEMO_DATA = [
  ['BAS', 'ayu.bas@example.com', 'Hub Bali Timur', 'Ayu Wulandari', 'Bali', 'Denpasar', 'Denpasar Timur', 'Kesiman', 'Jl. WR Supratman No. 10'],
  ['BAS', 'bagus.bas@example.com', 'Hub Jimbaran', 'Bagus Pratama', 'Bali', 'Badung', 'Kuta Selatan', 'Jimbaran', 'Jl. Uluwatu II No. 7'],
  ['MyRobin', 'rina.myrobin@example.com', 'Hub Denpasar Barat', 'Rina Maharani', 'Bali', 'Denpasar', 'Denpasar Barat', 'Padangsambian', 'Jl. Gunung Soputan No. 21'],
  ['MyRobin', 'made.myrobin@example.com', 'Hub Gianyar', 'I Made Sanjaya', 'Bali', 'Gianyar', 'Gianyar', 'Abianbase', 'Jl. Raya Gianyar No. 3'],
  ['IPI', 'sinta.ipi@example.com', 'Hub Singaraja', 'Sinta Lestari', 'Bali', 'Buleleng', 'Buleleng', 'Kaliuntu', 'Jl. Pulau Obi No. 15'],
  ['IPI', 'eko.ipi@example.com', 'Hub Tabanan', 'Eko Saputra', 'Bali', 'Tabanan', 'Tabanan', 'Dajan Peken', 'Jl. Gajah Mada No. 33'],
  ['EGS', 'dina.egs@example.com', 'Hub Kuta', 'Dina Oktavia', 'Bali', 'Badung', 'Kuta', 'Legian', 'Jl. Dewi Sri No. 18'],
  ['EGS', 'putu.egs@example.com', 'Hub Ubud', 'Ni Putu Laksmi', 'Bali', 'Gianyar', 'Ubud', 'Lodtunduh', 'Jl. Raya Lodtunduh No. 9'],
  ['UGBM', 'agung.ugbm@example.com', 'Hub Sanur', 'I Gusti Agung Rai', 'Bali', 'Denpasar', 'Denpasar Selatan', 'Sanur Kauh', 'Jl. Danau Poso No. 41'],
  ['UGBM', 'ketut.ugbm@example.com', 'Hub Negara', 'I Ketut Darma', 'Bali', 'Jembrana', 'Negara', 'Baler Bale Agung', 'Jl. Ngurah Rai No. 5'],
  ['UGBM', 'putri.ugbm@example.com', 'Hub Gianyar', 'Putri Cahyani', 'Bali', 'Gianyar', 'Sukawati', 'Batubulan', 'Jl. Raya Batubulan No. 24'],
  ['BAS', 'komang.bas@example.com', 'Hub Tabanan', 'Komang Surya', 'Bali', 'Tabanan', 'Kerambitan', 'Kerambitan', 'Jl. Raya Kerambitan No. 2'],
  ['MyRobin', 'dewi.myrobin@example.com', 'Hub Sanur', 'Dewi Anggraini', 'Bali', 'Denpasar', 'Denpasar Selatan', 'Renon', 'Jl. Tukad Yeh Aya No. 12'],
  ['IPI', 'andika.ipi@example.com', 'Hub Bali Timur', 'Andika Pranata', 'Bali', 'Klungkung', 'Dawan', 'Gunaksa', 'Jl. Raya Gunaksa No. 4'],
  ['EGS', 'luh.egs@example.com', 'Hub Jimbaran', 'Ni Luh Sari', 'Bali', 'Badung', 'Kuta Selatan', 'Ungasan', 'Jl. Pura Batu Pageh No. 8'],
];

const state = {
  uploadedData: {},
  activeRows: [],
  usingDemo: true,
  vendorFilter: 'ALL',
};

let vendorChart;
let hubChart;
let toastTimer;

function init() {
  renderUploadZones();
  bindGlobalActions();
  initCharts();
  applyData(buildDemoRows(), true);
}

function buildDemoRows() {
  return DEMO_DATA.map((row) => ({
    vendor: row[0],
    email: row[1],
    hub: row[2],
    fullName: row[3],
    province: row[4],
    city: row[5],
    district: row[6],
    village: row[7],
    address: row[8],
    sourceFile: 'demo-data',
  }));
}

function getUploadZonesMarkup() {
  return VENDORS.map((vendor) => `
    <div class="upload-zone" data-vendor="${vendor.code}">
      <div class="zone-meta">
        <div class="upload-zone-header">
          <div>
            <span class="vendor-pill" style="background:${vendor.color}">${vendor.label}</span>
            <h3 class="mt-3">Vendor ${vendor.label}</h3>
          </div>
          <div class="text-right text-xs text-slate-400">Pattern<br/>checked</div>
        </div>
        <p>Upload file Excel vendor ${vendor.label}. Nama file wajib: Draft Talentpool GTL ${vendor.code}.xlsx</p>
      </div>
      <label class="upload-trigger">
        Pilih / Tarik File
        <input type="file" accept=".xlsx,.xls" data-input-vendor="${vendor.code}" />
      </label>
      <div class="file-meta" id="fileMeta-${vendor.code}">
        <strong>Belum ada file</strong>
        <span>Menggunakan data demo untuk vendor ini.</span>
      </div>
    </div>
  `).join('');
}

function renderUploadZones() {
  const container = document.getElementById('uploadZones');
  if (!container) return;
  if (!container.querySelector('[data-input-vendor]')) {
    container.innerHTML = getUploadZonesMarkup();
  }

  VENDORS.forEach((vendor) => {
    const zone = container.querySelector(`[data-vendor="${vendor.code}"]`);
    const input = container.querySelector(`[data-input-vendor="${vendor.code}"]`);
    const trigger = zone?.querySelector('.upload-trigger');
    if (!zone || !input || !trigger || zone.dataset.bound === 'true') return;

    zone.dataset.bound = 'true';
    zone.tabIndex = 0;
    zone.setAttribute('role', 'button');
    zone.setAttribute('aria-label', `Upload file for vendor ${vendor.code}`);

    const openPicker = () => input.click();

    zone.addEventListener('click', (event) => {
      if (event.target === input) return;
      openPicker();
    });
    zone.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        openPicker();
      }
    });
    trigger.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      openPicker();
    });
    zone.addEventListener('dragover', (event) => {
      event.preventDefault();
      zone.classList.add('is-dragging');
    });
    zone.addEventListener('dragleave', () => zone.classList.remove('is-dragging'));
    zone.addEventListener('drop', async (event) => {
      event.preventDefault();
      zone.classList.remove('is-dragging');
      const file = event.dataTransfer?.files?.[0];
      if (file) await handleFile(file, vendor.code);
    });
    input.addEventListener('change', async (event) => {
      const file = event.target.files?.[0];
      if (file) {
        await handleFile(file, vendor.code);
        input.value = '';
      }
    });
  });
}

function bindGlobalActions() {
  document.getElementById('useDemoBtn').addEventListener('click', () => {
    state.uploadedData = {};
    applyData(buildDemoRows(), true);
    updateUploadMeta();
    showToast('Data demo diaktifkan.');
  });

  document.getElementById('vendorFilter').addEventListener('change', (event) => {
    state.vendorFilter = event.target.value;
    renderDetailTable();
  });

  window.addEventListener('resize', () => {
    vendorChart?.resize();
    hubChart?.resize();
  });
}

function initCharts() {
  vendorChart = echarts.init(document.getElementById('vendorChart'));
  hubChart = echarts.init(document.getElementById('hubChart'));
}

async function handleFile(file, zoneVendor) {
  try {
    const detectedVendor = detectVendorFromFilename(file.name);
    if (!detectedVendor) {
      throw new Error('Nama file tidak valid. Gunakan pola Draft Talentpool GTL BAS.xlsx, Draft Talentpool GTL MyRobin.xlsx, Draft Talentpool GTL IPI.xlsx, Draft Talentpool GTL EGS.xlsx, atau Draft Talentpool GTL UGBM.xlsx.');
    }
    const rows = await parseExcelFile(file, detectedVendor);
    const existingData = state.uploadedData[detectedVendor];
    const existingRows = existingData?.rows || [];
    const fileNames = existingData?.fileNames || (existingData?.fileName ? [existingData.fileName] : []);
    const zoneVendors = existingData?.zoneVendors || (existingData?.zoneVendor ? [existingData.zoneVendor] : []);
    state.uploadedData[detectedVendor] = {
      fileName: file.name,
      fileNames: [...fileNames, file.name],
      rowCount: existingRows.length + rows.length,
      uploadedAt: new Date().toISOString(),
      rows: [...existingRows, ...rows],
      zoneVendor,
      zoneVendors: [...zoneVendors, zoneVendor],
    };
    if (detectedVendor !== zoneVendor) {
      showToast(`File ${file.name} terdeteksi sebagai ${detectedVendor}, bukan ${zoneVendor}. Data dimasukkan ke vendor ${detectedVendor}.`);
    } else {
      showToast(`File ${file.name} berhasil dimuat untuk vendor ${detectedVendor}.`);
    }
    applyUploadedDataset();
  } catch (error) {
    console.error(error);
    showToast(error.message || 'Gagal membaca file. Pastikan format sesuai.');
  }
}

function detectVendorFromFilename(fileName) {
  const base = fileName.replace(/\.[^.]+$/, '').trim();
  const match = base.match(FILE_NAME_PATTERN);
  if (!match) return null;
  const vendorCode = match[1].toLowerCase();
  return VENDORS.find((vendor) => vendor.code.toLowerCase() === vendorCode)?.code || null;
}

function parseExcelFile(file, vendor) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('File gagal dibaca oleh browser.'));
    reader.onload = (event) => {
      try {
        const workbook = XLSX.read(event.target.result, { type: 'array' });
        const sheet = workbook.Sheets['List Talent Pool'];
        if (!sheet) {
          reject(new Error('Sheet "List Talent Pool" tidak ditemukan di file.'));
          return;
        }
        const raw = XLSX.utils.sheet_to_json(sheet, { defval: '' });
        const headers = raw.length ? Object.keys(raw[0]) : [];
        const missing = REQUIRED_HEADERS.filter((header) => !headers.includes(header));
        if (missing.length) {
          reject(new Error(`Kolom wajib tidak lengkap: ${missing.join(', ')}`));
          return;
        }
        const rows = raw
          .map((item) => normalizeRow(item, vendor, file.name))
          .filter((row) => Object.values(row).some((value) => String(value || '').trim() !== ''));
        resolve(rows);
      } catch {
        reject(new Error('Format file tidak valid atau tidak dapat diproses.'));
      }
    };
    reader.readAsArrayBuffer(file);
  });
}

function normalizeRow(item, vendor, sourceFile) {
  return {
    vendor,
    email: String(item['Email Address'] || '').trim(),
    hub: String(item['Lokasi Hub Yang Dilamar'] || '').trim(),
    fullName: String(item['Nama Lengkap Sesuai KTP'] || '').trim(),
    province: String(item['Provinsi'] || '').trim(),
    city: String(item['Kota/Kabupaten (Domisili)'] || '').trim(),
    district: String(item['Kecamatan (Domisili)'] || '').trim(),
    village: String(item['Kelurahan (Domisili)'] || '').trim(),
    address: String(item['Alamat Lengkap (Domisili)'] || '').trim(),
    sourceFile,
  };
}

function applyUploadedDataset() {
  const uploadedEntries = Object.values(state.uploadedData);
  const hasUploadedFiles = uploadedEntries.some((entry) => (entry.fileNames?.length || 0) > 0 || entry.fileName);
  const uploadedRows = uploadedEntries.flatMap((entry) => entry.rows);
  if (!hasUploadedFiles) {
    applyData(buildDemoRows(), true);
  } else {
    applyData(uploadedRows, false);
  }
  updateUploadMeta();
}

function applyData(rows, usingDemo) {
  state.activeRows = rows;
  state.usingDemo = usingDemo;
  document.getElementById('dataModeChip').textContent = usingDemo ? 'Demo' : 'Upload';
  document.getElementById('statusText').textContent = usingDemo
    ? 'Belum ada file diunggah. Dashboard menggunakan data demo.'
    : `${Object.keys(state.uploadedData).length} vendor telah memuat file. Dashboard menggunakan data upload.`;
  document.getElementById('heroTotalApplicants').textContent = formatNumber(rows.length);
  populateFilter();
  renderSummaryCards();
  renderVendorChart();
  renderHubChart();
  renderCityTable();
  renderQuickStats();
  renderDetailTable();
}

function updateUploadMeta() {
  VENDORS.forEach((vendor) => {
    const meta = document.getElementById(`fileMeta-${vendor.code}`);
    const data = state.uploadedData[vendor.code];
    if (!data) {
      meta.innerHTML = '<strong>Belum ada file</strong><span>Menggunakan data demo untuk vendor ini.</span>';
      return;
    }
    const fileCount = data.fileNames?.length || 1;
    const zoneNote = data.zoneVendor !== vendor.code ? `Upload terakhir lewat zona ${data.zoneVendor}.` : 'Sesuai dengan vendor terdeteksi.';
    meta.innerHTML = `<strong>${fileCount} file terunggah</strong><span>${formatNumber(data.rowCount)} pelamar • ${zoneNote}</span>`;
  });
}

function populateFilter() {
  const select = document.getElementById('vendorFilter');
  const options = ['ALL', ...VENDORS.map((vendor) => vendor.code)];
  if (!options.includes(state.vendorFilter)) {
    state.vendorFilter = 'ALL';
  }
  select.innerHTML = options.map((value) => `<option value="${value}">${value === 'ALL' ? 'Semua Vendor' : value}</option>`).join('');
  select.value = state.vendorFilter;
}

function renderSummaryCards() {
  const counts = getVendorCounts();
  const container = document.getElementById('summaryCards');
  container.innerHTML = VENDORS.map((vendor) => `
      <article class="summary-card">
        <div class="label">Total Pelamar ${vendor.label}</div>
        <div class="value">${formatNumber(counts[vendor.code] || 0)}</div>
        <div class="caption">${state.usingDemo ? 'Data demo aktif' : 'Data upload aktif'}</div>
      </article>
    `).join('');
}

function renderVendorChart() {
  const counts = getVendorCounts();
  vendorChart.setOption({
    backgroundColor: 'transparent',
    grid: { top: 32, left: 20, right: 20, bottom: 40, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'category',
      data: VENDORS.map((vendor) => vendor.code),
      axisLine: { lineStyle: { color: 'rgba(148,163,184,0.35)' } },
      axisLabel: { color: '#cbd5e1' },
    },
    yAxis: {
      type: 'value',
      axisLine: { show: false },
      splitLine: { lineStyle: { color: 'rgba(148,163,184,0.12)' } },
      axisLabel: { color: '#94a3b8' },
    },
    series: [{
      type: 'bar',
      barWidth: '45%',
      data: VENDORS.map((vendor) => ({ value: counts[vendor.code] || 0, itemStyle: { color: vendor.color, borderRadius: [10, 10, 0, 0] } })),
      label: { show: true, position: 'top', color: '#e2e8f0' },
    }],
  });
}

function renderHubChart() {
  const hubEntries = aggregateCount(state.activeRows, 'hub').slice(0, 10);
  hubChart.setOption({
    backgroundColor: 'transparent',
    grid: { top: 16, left: 20, right: 20, bottom: 80, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'category',
      data: hubEntries.map((entry) => entry.name),
      axisLabel: { color: '#cbd5e1', interval: 0, rotate: 28 },
      axisLine: { lineStyle: { color: 'rgba(148,163,184,0.35)' } },
    },
    yAxis: {
      type: 'value',
      splitLine: { lineStyle: { color: 'rgba(148,163,184,0.12)' } },
      axisLabel: { color: '#94a3b8' },
    },
    series: [{
      type: 'bar',
      data: hubEntries.map((entry, index) => ({
        value: entry.count,
        itemStyle: { color: ['#22d3ee', '#3b82f6', '#8b5cf6', '#f97316', '#14b8a6'][index % 5], borderRadius: [8, 8, 0, 0] },
      })),
      label: { show: true, position: 'top', color: '#e2e8f0' },
    }],
  });
}

function renderCityTable() {
  const body = document.getElementById('cityTableBody');
  const cityEntries = aggregateCount(state.activeRows, 'city');
  const total = state.activeRows.length || 1;
  if (!cityEntries.length) {
    body.innerHTML = '<tr><td colspan="4" class="empty-state">Belum ada data kota/kabupaten.</td></tr>';
    return;
  }
  body.innerHTML = cityEntries.slice(0, 15).map((entry, index) => `
    <tr>
      <td>${index + 1}</td>
      <td>${escapeHtml(entry.name)}</td>
      <td>${formatNumber(entry.count)}</td>
      <td>${((entry.count / total) * 100).toFixed(1)}%</td>
    </tr>
  `).join('');
}

function renderQuickStats() {
  const hubs = new Set(state.activeRows.map((row) => row.hub).filter(Boolean));
  const cities = new Set(state.activeRows.map((row) => row.city).filter(Boolean));
  const provinces = new Set(state.activeRows.map((row) => row.province).filter(Boolean));
  const counts = getVendorCounts();
  const activeVendorCount = Object.keys(counts).filter((key) => (counts[key] || 0) > 0).length;
  document.getElementById('quickTotal').textContent = formatNumber(state.activeRows.length);
  document.getElementById('quickVendors').textContent = formatNumber(activeVendorCount);
  document.getElementById('quickHubs').textContent = formatNumber(hubs.size);
  document.getElementById('quickCities').textContent = formatNumber(cities.size);
  document.getElementById('quickProvinces').textContent = formatNumber(provinces.size);
}

function renderDetailTable() {
  const body = document.getElementById('detailTableBody');
  const rows = state.vendorFilter === 'ALL'
    ? state.activeRows
    : state.activeRows.filter((row) => row.vendor === state.vendorFilter);
  document.getElementById('detailCountText').textContent = `Menampilkan ${formatNumber(rows.length)} pelamar`;
  if (!rows.length) {
    body.innerHTML = '<tr><td colspan="9" class="empty-state">Tidak ada data untuk filter ini.</td></tr>';
    return;
  }
  body.innerHTML = rows.map((row) => {
    const vendor = VENDORS.find((item) => item.code === row.vendor);
    return `
      <tr>
        <td><span class="badge-vendor" style="background:${vendor?.color || '#334155'}">${escapeHtml(row.vendor)}</span></td>
        <td>${escapeHtml(row.fullName || '-')}</td>
        <td>${escapeHtml(row.email || '-')}</td>
        <td>${escapeHtml(row.hub || '-')}</td>
        <td>${escapeHtml(row.province || '-')}</td>
        <td>${escapeHtml(row.city || '-')}</td>
        <td>${escapeHtml(row.district || '-')}</td>
        <td>${escapeHtml(row.village || '-')}</td>
        <td>${escapeHtml(row.address || '-')}</td>
      </tr>
    `;
  }).join('');
}

function getVendorCounts() {
  return state.activeRows.reduce((acc, row) => {
    acc[row.vendor] = (acc[row.vendor] || 0) + 1;
    return acc;
  }, { BAS: 0, MyRobin: 0, IPI: 0, EGS: 0, UGBM: 0 });
}

function aggregateCount(rows, field) {
  const map = rows.reduce((acc, row) => {
    const key = String(row[field] || '').trim() || 'Tidak Diisi';
    acc[key] = (acc[key] || 0) + 1;
    return acc;
  }, {});
  return Object.entries(map)
    .map(([name, count]) => ({ name, count }))
    .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name, 'id'));
}

function formatNumber(value) {
  return new Intl.NumberFormat('id-ID').format(value || 0);
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function showToast(message) {
  const toast = document.getElementById('toast');
  toast.textContent = message;
  toast.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.add('hidden'), 3800);
}

init();
