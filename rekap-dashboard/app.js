const state = {
  charts: [],
  activeReason: 'Semua',
  query: '',
};

const data = window.DASHBOARD_DATA;
const palette = ['#c96e35', '#8e4e2f', '#25685a', '#e7b562', '#9d7d5b', '#5f8f84', '#d68f5d'];

function formatNumber(value, suffix = '') {
  if (typeof value === 'number') {
    const digits = Number.isInteger(value) ? 0 : 1;
    return `${new Intl.NumberFormat('id-ID', { maximumFractionDigits: digits }).format(value)}${suffix}`;
  }
  return `${value}${suffix}`;
}

function formatDateTime(unixSeconds) {
  if (!unixSeconds) return '-';
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(unixSeconds * 1000));
}

function init() {
  renderHero();
  renderKpis();
  renderInsights();
  renderColumns();
  renderReasonMatrix();
  renderFilters();
  renderTable();
  renderCharts();
  window.addEventListener('resize', resizeCharts);
  document.getElementById('searchInput').addEventListener('input', (event) => {
    state.query = event.target.value.trim().toLowerCase();
    renderTable();
  });
}

function renderHero() {
  document.getElementById('snapshotTime').textContent = formatDateTime(data.fetchedAt);
  document.getElementById('sheetName').textContent = data.source.sheet_name;
  document.getElementById('heroTotal').textContent = formatNumber(data.summary.total);
  document.getElementById('heroCoverage').textContent = formatNumber(data.summary.coverage, '%');
  document.getElementById('heroTopReason').textContent = data.summary.topReason;
  document.getElementById('sheetLink').href = data.source.sheet_url;
  document.getElementById('filledCount').textContent = formatNumber(data.summary.withReason);
  document.getElementById('emptyCount').textContent = formatNumber(data.summary.withoutReason);
  document.getElementById('structureText').textContent = data.detectedStructure;
}

function renderKpis() {
  const html = data.kpis.map((item) => `
    <article class="kpi-card">
      <div class="kpi-label">${escapeHtml(item.label)}</div>
      <div class="kpi-value">${escapeHtml(formatNumber(item.value, item.suffix || ''))}</div>
      <p>${escapeHtml(item.description)}</p>
    </article>
  `).join('');
  document.getElementById('kpiGrid').innerHTML = html;
}

function renderInsights() {
  const html = data.insights.map((item) => `
    <article class="insight-card">
      <span class="section-kicker">Insight</span>
      <strong>${escapeHtml(formatNumber(item.value))}</strong>
      <div class="kpi-label">${escapeHtml(item.title)}</div>
      <p>${escapeHtml(item.description)}</p>
    </article>
  `).join('');
  document.getElementById('insightGrid').innerHTML = html;
}

function renderColumns() {
  document.getElementById('columnList').innerHTML = data.headers.map((item) => `
    <span class="column-chip">${escapeHtml(item)}</span>
  `).join('');

  document.getElementById('activeColumns').innerHTML = data.activeColumns.map((item) => `
    <div class="active-item">
      <span>${escapeHtml(item.name)}</span>
      <strong>${escapeHtml(formatNumber(item.value))}</strong>
    </div>
  `).join('');
}

function renderReasonMatrix() {
  const html = data.reasonDetailMatrix.map((item) => `
    <article class="matrix-card">
      <span class="reason-pill">${escapeHtml(item.reason)}</span>
      <strong>${escapeHtml(formatNumber(item.total))}</strong>
      <p>Share ${escapeHtml(formatNumber(item.share, '%'))}</p>
      <p>Top detail: ${escapeHtml(item.topDetail)}${item.topDetailCount ? ` (${escapeHtml(formatNumber(item.topDetailCount))})` : ''}</p>
    </article>
  `).join('');
  document.getElementById('reasonMatrix').innerHTML = html;
}

function renderFilters() {
  const reasons = ['Semua', ...data.reasons.map((item) => item.name)];
  document.getElementById('reasonFilters').innerHTML = reasons.map((item) => `
    <button class="filter-button ${item === state.activeReason ? 'active' : ''}" data-reason="${escapeAttr(item)}">${escapeHtml(item)}</button>
  `).join('');

  document.querySelectorAll('.filter-button').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeReason = button.dataset.reason;
      renderFilters();
      renderTable();
    });
  });
}

function getFilteredRows() {
  return data.tablePreview.filter((row) => {
    const matchesReason = state.activeReason === 'Semua' || row.reason === state.activeReason;
    const haystack = `${row.reason} ${row.detail}`.toLowerCase();
    const matchesQuery = !state.query || haystack.includes(state.query);
    return matchesReason && matchesQuery;
  });
}

function renderTable() {
  const rows = getFilteredRows();
  document.getElementById('tableCount').textContent = `${rows.length} baris ditampilkan`;
  document.getElementById('tableBody').innerHTML = rows.map((row) => `
    <tr>
      <td>${escapeHtml(formatNumber(row.no))}</td>
      <td>${escapeHtml(row.reason)}</td>
      <td>${escapeHtml(row.detail)}</td>
      <td>${escapeHtml(formatNumber(row.sheetRow))}</td>
    </tr>
  `).join('') || `
    <tr>
      <td colspan="4">Tidak ada data yang cocok dengan filter saat ini.</td>
    </tr>
  `;
}

function renderCharts() {
  disposeCharts();

  const reasonBar = echarts.init(document.getElementById('reasonBar'));
  reasonBar.setOption({
    color: palette,
    grid: { left: 10, right: 10, top: 10, bottom: 20, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'value',
      axisLabel: { color: '#75685c' },
      splitLine: { lineStyle: { color: 'rgba(87, 67, 47, 0.08)' } },
    },
    yAxis: {
      type: 'category',
      axisLabel: { color: '#241b14' },
      data: [...data.reasons].reverse().map((item) => item.name),
    },
    series: [{
      type: 'bar',
      barWidth: 24,
      data: [...data.reasons].reverse().map((item, index) => ({
        value: item.count,
        itemStyle: { color: palette[index % palette.length], borderRadius: [0, 12, 12, 0] },
      })),
      label: {
        show: true,
        position: 'right',
        color: '#241b14',
        formatter: ({ value }) => formatNumber(value),
      },
    }],
  });

  const reasonDonut = echarts.init(document.getElementById('reasonDonut'));
  reasonDonut.setOption({
    color: palette,
    tooltip: { trigger: 'item' },
    legend: { bottom: 0, icon: 'circle', textStyle: { color: '#75685c' } },
    series: [{
      type: 'pie',
      radius: ['48%', '74%'],
      center: ['50%', '44%'],
      itemStyle: { borderRadius: 14, borderWidth: 4, borderColor: '#fffaf4' },
      label: { formatter: '{b}\n{d}%', color: '#241b14' },
      data: data.reasons.map((item) => ({ name: item.name, value: item.count })),
    }],
    graphic: [{
      type: 'text',
      left: 'center',
      top: '38%',
      style: {
        text: `${formatNumber(data.summary.coverage, '%')}\ncoverage`,
        textAlign: 'center',
        fill: '#241b14',
        fontSize: 18,
        fontWeight: 700,
        lineHeight: 26,
      },
    }],
  });

  const detailBar = echarts.init(document.getElementById('detailBar'));
  detailBar.setOption({
    color: ['#25685a'],
    grid: { left: 70, right: 20, top: 10, bottom: 30, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'category',
      data: data.details.slice(0, 8).map((item) => shortLabel(item.name, 14)),
      axisLabel: { color: '#75685c', interval: 0, rotate: 28 },
    },
    yAxis: {
      type: 'value',
      axisLabel: { color: '#75685c' },
      splitLine: { lineStyle: { color: 'rgba(87, 67, 47, 0.08)' } },
    },
    series: [{
      type: 'bar',
      barWidth: '50%',
      data: data.details.slice(0, 8).map((item) => item.count),
      itemStyle: { borderRadius: [12, 12, 0, 0] },
      label: { show: true, position: 'top', color: '#241b14' },
    }],
  });

  const coverageGauge = echarts.init(document.getElementById('coverageGauge'));
  coverageGauge.setOption({
    color: ['#c96e35', '#f1e7da'],
    series: [{
      type: 'pie',
      radius: ['74%', '92%'],
      silent: true,
      startAngle: 90,
      label: { show: false },
      data: [
        { value: data.summary.withReason, name: 'Sudah terisi' },
        { value: data.summary.withoutReason, name: 'Belum terisi', itemStyle: { color: '#efe3d4' } },
      ],
    }],
    graphic: [{
      type: 'text',
      left: 'center',
      top: '40%',
      style: {
        text: `${formatNumber(data.summary.coverage, '%')}\ncomplete`,
        textAlign: 'center',
        fill: '#241b14',
        fontSize: 22,
        fontWeight: 800,
        lineHeight: 30,
      },
    }],
  });

  state.charts = [reasonBar, reasonDonut, detailBar, coverageGauge];
}

function resizeCharts() {
  state.charts.forEach((chart) => chart.resize());
}

function disposeCharts() {
  state.charts.forEach((chart) => chart.dispose());
  state.charts = [];
}

function shortLabel(value, limit) {
  return value.length > limit ? `${value.slice(0, limit)}…` : value;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function escapeAttr(value) {
  return escapeHtml(value);
}

init();
