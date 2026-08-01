const state = {
  charts: [],
};

function formatValue(value, suffix = '') {
  if (typeof value === 'number') {
    const formatted = new Intl.NumberFormat('id-ID', {
      maximumFractionDigits: Number.isInteger(value) ? 0 : 1,
    }).format(value);
    return `${formatted}${suffix}`;
  }
  return `${value || '-'}${suffix}`;
}

function formatTimestamp(unixSeconds) {
  if (!unixSeconds) return '-';
  const date = new Date(unixSeconds * 1000);
  return new Intl.DateTimeFormat('id-ID', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(date);
}

function setLoading(isLoading) {
  const button = document.getElementById('refreshButton');
  button.disabled = isLoading;
  button.textContent = isLoading ? 'Menyegarkan...' : 'Refresh Data';
}

async function loadDashboard(refresh = false) {
  setLoading(true);
  try {
    const response = await fetch(`/api/dashboard${refresh ? '?refresh=true' : ''}`, { cache: 'no-store' });
    if (!response.ok) {
      throw new Error(`Gagal memuat data (${response.status})`);
    }
    const payload = await response.json();
    renderDashboard(payload, refresh);
  } catch (error) {
    console.error(error);
    renderFailure(error.message || 'Terjadi kesalahan saat memuat dashboard.');
  } finally {
    setLoading(false);
  }
}

function renderFailure(message) {
  document.getElementById('statusTitle').textContent = 'Gagal memuat data';
  document.getElementById('statusDescription').textContent = message;
  const warningArea = document.getElementById('warningArea');
  warningArea.classList.remove('hidden');
  warningArea.innerHTML = `<div class="warning-item"><strong>Perhatian:</strong> ${escapeHtml(message)}</div>`;
}

function renderDashboard(payload, refreshed) {
  document.getElementById('statusTitle').textContent = refreshed ? 'Data berhasil diperbarui' : 'Data siap dianalisis';
  document.getElementById('statusDescription').textContent = payload.metadata?.detected_structure || 'Dashboard berhasil membaca struktur data terbaru.';
  document.getElementById('sheetNameText').textContent = payload.source?.sheet_name || '-';
  document.getElementById('fetchedAtText').textContent = formatTimestamp(payload.fetched_at);
  document.getElementById('cacheText').textContent = payload.cache?.status || '-';

  const rawTable = (payload.tables || []).find((table) => table.id === 'raw-rows');
  document.getElementById('rowsShownText').textContent = rawTable ? rawTable.rows.length : 0;

  renderWarnings(payload.warnings || []);
  renderKpis(payload.kpis || []);
  renderHighlights(payload.highlights || []);
  renderColumns(payload.metadata || {});
  renderCharts(payload.charts || []);
  renderTables(payload.tables || []);
}

function renderWarnings(warnings) {
  const warningArea = document.getElementById('warningArea');
  if (!warnings.length) {
    warningArea.classList.add('hidden');
    warningArea.innerHTML = '';
    return;
  }
  warningArea.classList.remove('hidden');
  warningArea.innerHTML = warnings
    .map((warning) => `<div class="warning-item"><strong>Catatan:</strong> ${escapeHtml(warning)}</div>`)
    .join('');
}

function renderKpis(kpis) {
  const container = document.getElementById('kpiGrid');
  container.innerHTML = kpis.map((item) => {
    const suffix = item.suffix || '';
    return `
      <article class="kpi-card">
        <div class="kpi-label">${escapeHtml(item.label)}</div>
        <div class="kpi-value">${escapeHtml(formatValue(item.value, suffix))}</div>
        <p class="metric-subtext">${escapeHtml(item.description || '')}</p>
      </article>
    `;
  }).join('');
}

function renderHighlights(highlights) {
  const container = document.getElementById('highlightGrid');
  container.innerHTML = highlights.map((item) => `
    <article class="highlight-card">
      <div class="highlight-label">${escapeHtml(item.title)}</div>
      <div class="highlight-value">${escapeHtml(formatValue(item.value))}</div>
      <div class="highlight-support">Support: ${escapeHtml(formatValue(item.support))}</div>
    </article>
  `).join('');
}

function renderColumns(metadata) {
  const chipContainer = document.getElementById('columnChips');
  chipContainer.innerHTML = (metadata.headers || []).map((item) => `
    <span class="chip">${escapeHtml(item)}</span>
  `).join('');

  const metricContainer = document.getElementById('activeColumns');
  metricContainer.innerHTML = (metadata.non_empty_columns || []).slice(0, 8).map((item) => `
    <div class="metric-row">
      <span>${escapeHtml(item.name)}</span>
      <strong>${escapeHtml(formatValue(item.value))}</strong>
    </div>
  `).join('');
}

function renderCharts(charts) {
  state.charts.forEach((chart) => chart.dispose());
  state.charts = [];

  const container = document.getElementById('chartGrid');
  container.innerHTML = charts.map((chart) => `
    <article class="chart-card">
      <div class="chart-head">
        <div>
          <h3>${escapeHtml(chart.title)}</h3>
          <p>${escapeHtml(chart.subtitle || '')}</p>
        </div>
      </div>
      <div id="chart-${escapeHtml(chart.id)}" class="chart-canvas"></div>
    </article>
  `).join('');

  charts.forEach((chart) => {
    const element = document.getElementById(`chart-${chart.id}`);
    if (!element) return;
    const instance = echarts.init(element);
    instance.setOption(buildChartOption(chart));
    state.charts.push(instance);
  });
}

function buildChartOption(chart) {
  const names = chart.items.map((item) => item.name);
  const values = chart.items.map((item) => item.value);
  const palette = ['#2563eb', '#7c3aed', '#0f766e', '#ea580c', '#e11d48', '#0891b2', '#65a30d'];

  if (chart.chart_type === 'donut') {
    return {
      color: palette,
      tooltip: { trigger: 'item' },
      legend: { bottom: 0, icon: 'circle' },
      series: [{
        type: 'pie',
        radius: ['48%', '72%'],
        center: ['50%', '44%'],
        itemStyle: { borderRadius: 12, borderColor: '#fff', borderWidth: 3 },
        label: { formatter: '{b}\n{d}%' },
        data: chart.items.map((item) => ({ name: item.name, value: item.value })),
      }],
    };
  }

  if (chart.chart_type === 'horizontal-bar') {
    return {
      color: ['#7c3aed'],
      grid: { left: 120, right: 16, top: 16, bottom: 20, containLabel: true },
      tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
      xAxis: { type: 'value' },
      yAxis: { type: 'category', data: names },
      series: [{
        type: 'bar',
        data: values,
        barWidth: 18,
        itemStyle: { borderRadius: [0, 10, 10, 0] },
        label: { show: true, position: 'right', color: '#172033' },
      }],
    };
  }

  return {
    color: palette,
    grid: { left: 24, right: 16, top: 16, bottom: 52, containLabel: true },
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    xAxis: {
      type: 'category',
      data: names,
      axisLabel: { rotate: names.length > 5 ? 28 : 0 },
    },
    yAxis: { type: 'value' },
    series: [{
      type: 'bar',
      data: values.map((value, index) => ({
        value,
        itemStyle: { color: palette[index % palette.length], borderRadius: [10, 10, 0, 0] },
      })),
      barWidth: '48%',
      label: { show: true, position: 'top', color: '#172033' },
    }],
  };
}

function renderTables(tables) {
  const container = document.getElementById('tableSection');
  container.innerHTML = `
    <div class="section-heading">
      <div>
        <span class="section-kicker">Tabel</span>
        <h2>Ringkasan & Detail</h2>
      </div>
    </div>
    <div class="table-stack">
      ${tables.map(renderSingleTable).join('')}
    </div>
  `;
}

function renderSingleTable(table) {
  const header = `
    <div class="table-head">
      <h3>${escapeHtml(table.title)}</h3>
      <p class="table-note">${escapeHtml(`Total baris ditampilkan: ${table.rows.length}`)}</p>
    </div>
  `;
  const columns = table.columns || [];
  const rows = table.rows || [];
  const thead = `<thead><tr>${columns.map((column) => `<th>${escapeHtml(column)}</th>`).join('')}</tr></thead>`;
  const tbody = `<tbody>${rows.map((row) => `
    <tr>${columns.map((column) => `<td>${escapeHtml(row[column] ?? '-')}</td>`).join('')}</tr>
  `).join('')}</tbody>`;
  return `
    <article class="table-card">
      ${header}
      <div class="table-wrap">
        <table class="table-view">${thead}${tbody}</table>
      </div>
    </article>
  `;
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

document.getElementById('refreshButton').addEventListener('click', () => loadDashboard(true));
window.addEventListener('resize', () => state.charts.forEach((chart) => chart.resize()));
loadDashboard(false);
