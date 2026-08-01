const state = {
  charts: [],
  activeTab: window.DASHBOARD_DATA.defaultTab,
  activeFilter: 'Semua',
  query: '',
};

const sourceData = window.DASHBOARD_DATA;
const palette = sourceData.palette || ['#c96e35', '#8e4e2f', '#25685a', '#e7b562'];

function currentTab() {
  return sourceData.tabs[state.activeTab];
}

function formatNumber(value, suffix = '') {
  if (typeof value === 'number') {
    const digits = Number.isInteger(value) ? 0 : 1;
    return `${new Intl.NumberFormat('id-ID', { maximumFractionDigits: digits }).format(value)}${suffix}`;
  }
  return `${value || '-'}${suffix}`;
}

function formatDateTime(unixSeconds) {
  if (!unixSeconds) return '-';
  return new Intl.DateTimeFormat('id-ID', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(unixSeconds * 1000));
}

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function shortLabel(value, limit = 14) {
  return value.length > limit ? `${value.slice(0, limit)}…` : value;
}

function init() {
  renderTabButtons();
  renderTab();
  document.getElementById('searchInput').addEventListener('input', (event) => {
    state.query = event.target.value.trim().toLowerCase();
    renderTable();
  });
  window.addEventListener('resize', () => state.charts.forEach((chart) => chart.resize()));
}

function renderTabButtons() {
  document.getElementById('tabButtons').innerHTML = sourceData.tabOrder.map((tabId) => {
    const tab = sourceData.tabs[tabId];
    return `<button class="filter-button tab-button ${tabId === state.activeTab ? 'active' : ''}" data-tab="${tabId}">${escapeHtml(tab.title)}</button>`;
  }).join('');

  document.querySelectorAll('.tab-button').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeTab = button.dataset.tab;
      state.activeFilter = 'Semua';
      state.query = '';
      document.getElementById('searchInput').value = '';
      renderTabButtons();
      renderTab();
    });
  });
}

function renderTab() {
  const tab = currentTab();
  document.getElementById('dashboardTitle').textContent = tab.title;
  document.getElementById('dashboardDescription').textContent = tab.description;
  document.getElementById('snapshotTime').textContent = formatDateTime(tab.fetchedAt);
  document.getElementById('sheetLink').href = tab.source.sheet_url;
  document.getElementById('heroStats').innerHTML = tab.heroStats.map((item) => `
    <div class="hero-stat">
      <span>${escapeHtml(item.label)}</span>
      <strong>${escapeHtml(formatNumber(item.value, item.suffix || ''))}</strong>
    </div>
  `).join('');

  document.getElementById('kpiGrid').innerHTML = tab.kpis.map((item) => `
    <article class="kpi-card">
      <div class="kpi-label">${escapeHtml(item.label)}</div>
      <div class="kpi-value">${escapeHtml(formatNumber(item.value, item.suffix || ''))}</div>
      <p>${escapeHtml(item.description)}</p>
    </article>
  `).join('');

  document.getElementById('insightGrid').innerHTML = tab.insights.map((item) => `
    <article class="insight-card">
      <span class="section-kicker">Insight</span>
      <strong>${escapeHtml(formatNumber(item.value))}</strong>
      <div class="kpi-label">${escapeHtml(item.title)}</div>
      <p>${escapeHtml(item.description)}</p>
    </article>
  `).join('');

  document.getElementById('gaugeTitle').textContent = tab.gauge.title;
  document.getElementById('gaugeALabel').textContent = tab.gauge.aLabel;
  document.getElementById('gaugeAValue').textContent = formatNumber(tab.gauge.aValue);
  document.getElementById('gaugeBLabel').textContent = tab.gauge.bLabel;
  document.getElementById('gaugeBValue').textContent = formatNumber(tab.gauge.bValue);
  document.getElementById('gaugeDescription').textContent = tab.gauge.description;

  document.getElementById('matrixKicker').textContent = tab.matrixTitle;
  document.getElementById('matrixTitle').textContent = tab.matrixSubtitle;
  document.getElementById('reasonMatrix').innerHTML = tab.matrixItems.map((item) => `
    <article class="matrix-card">
      <span class="reason-pill">${escapeHtml(item.pill)}</span>
      <strong>${escapeHtml(formatNumber(item.value))}</strong>
      <p>${escapeHtml(item.meta)}</p>
      <p>${escapeHtml(item.description)}</p>
    </article>
  `).join('');

  document.getElementById('columnsTitle').textContent = tab.columnsTitle;
  document.getElementById('columnList').innerHTML = tab.columns.map((item) => `<span class="column-chip">${escapeHtml(item)}</span>`).join('');
  document.getElementById('activeColumns').innerHTML = tab.activeColumns.map((item) => `
    <div class="active-item">
      <span>${escapeHtml(item.name)}</span>
      <strong>${escapeHtml(formatNumber(item.value))}</strong>
    </div>
  `).join('');

  document.getElementById('searchInput').placeholder = tab.searchPlaceholder;
  document.getElementById('tableTitle').textContent = tab.title;
  document.getElementById('tableCountLabel').textContent = tab.table.countLabel;
  renderFilters();
  renderCharts();
  renderTable();
}

function renderFilters() {
  const tab = currentTab();
  document.getElementById('reasonFilters').innerHTML = tab.filters.map((item) => `
    <button class="filter-button ${item === state.activeFilter ? 'active' : ''}" data-filter="${escapeHtml(item)}">${escapeHtml(item)}</button>
  `).join('');
  document.querySelectorAll('#reasonFilters .filter-button').forEach((button) => {
    button.addEventListener('click', () => {
      state.activeFilter = button.dataset.filter;
      renderFilters();
      renderTable();
    });
  });
}

function filteredRows() {
  const tab = currentTab();
  return tab.table.rows.filter((row) => {
    const matchesFilter = state.activeFilter === 'Semua' || String(row[tab.filterField] || '') === state.activeFilter;
    const haystack = tab.searchFields.map((field) => String(row[field] || '').toLowerCase()).join(' ');
    const matchesQuery = !state.query || haystack.includes(state.query);
    return matchesFilter && matchesQuery;
  });
}

function renderTable() {
  const tab = currentTab();
  const rows = filteredRows();
  document.getElementById('tableCount').textContent = `${rows.length} baris ditampilkan`;
  document.getElementById('tableHeadRow').innerHTML = tab.table.columns.map((column) => `<th>${escapeHtml(column.label)}</th>`).join('');
  document.getElementById('tableBody').innerHTML = rows.map((row) => `
    <tr>
      ${tab.table.columns.map((column) => `<td>${escapeHtml(formatNumber(row[column.key], column.suffix || ''))}</td>`).join('')}
    </tr>
  `).join('') || `<tr><td colspan="${tab.table.columns.length}">${escapeHtml(tab.emptyMessage)}</td></tr>`;
}

function renderCharts() {
  const tab = currentTab();
  state.charts.forEach((chart) => chart.dispose());
  state.charts = [];
  document.getElementById('chartGrid').innerHTML = tab.charts.map((chart, index) => `
    <article class="glass-card chart-card ${index === 0 ? 'wide' : ''}">
      <div class="chart-head">
        <div>
          <h3>${escapeHtml(chart.title)}</h3>
          <p>${escapeHtml(chart.subtitle)}</p>
        </div>
      </div>
      <div id="chart-${index}" class="chart-canvas ${index === 0 ? 'wide-canvas' : ''}"></div>
    </article>
  `).join('');

  const gauge = echarts.init(document.getElementById('coverageGauge'));
  gauge.setOption({
    color: ['#c96e35', '#efe3d4'],
    series: [{ type: 'pie', radius: ['74%', '92%'], silent: true, startAngle: 90, label: { show: false }, data: [
      { value: currentTab().gauge.aValue, name: currentTab().gauge.aLabel },
      { value: currentTab().gauge.bValue, name: currentTab().gauge.bLabel, itemStyle: { color: '#efe3d4' } },
    ] }],
    graphic: [{ type: 'text', left: 'center', top: '40%', style: { text: `${formatNumber(currentTab().gauge.ratio, '%')}\n${currentTab().gauge.ratioLabel}`, textAlign: 'center', fill: '#241b14', fontSize: 22, fontWeight: 800, lineHeight: 30 } }],
  });
  state.charts.push(gauge);

  currentTab().charts.forEach((chart, index) => {
    const instance = echarts.init(document.getElementById(`chart-${index}`));
    if (chart.kind === 'bar-horizontal') {
      instance.setOption({
        color: palette,
        grid: { left: 10, right: 10, top: 10, bottom: 20, containLabel: true },
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        xAxis: { type: 'value', axisLabel: { color: '#75685c' }, splitLine: { lineStyle: { color: 'rgba(87,67,47,0.08)' } } },
        yAxis: { type: 'category', axisLabel: { color: '#241b14' }, data: [...chart.items].reverse().map((item) => item.label) },
        series: [{ type: 'bar', barWidth: 22, data: [...chart.items].reverse().map((item, idx) => ({ value: item.value, itemStyle: { color: palette[idx % palette.length], borderRadius: [0, 12, 12, 0] } })), label: { show: true, position: 'right', color: '#241b14', formatter: ({ value }) => formatNumber(value) } }],
      });
    } else if (chart.kind === 'donut') {
      instance.setOption({
        color: palette,
        tooltip: { trigger: 'item' },
        legend: { bottom: 0, icon: 'circle', textStyle: { color: '#75685c' } },
        series: [{ type: 'pie', radius: ['48%', '74%'], center: ['50%', '44%'], itemStyle: { borderRadius: 14, borderWidth: 4, borderColor: '#fffaf4' }, label: { formatter: '{b}\n{d}%', color: '#241b14' }, data: chart.items.map((item) => ({ name: item.label, value: item.value })) }],
        graphic: [{ type: 'text', left: 'center', top: '38%', style: { text: chart.centerText || '', textAlign: 'center', fill: '#241b14', fontSize: 18, fontWeight: 700, lineHeight: 26 } }],
      });
    } else if (chart.kind === 'multi-line') {
      instance.setOption({
        color: palette,
        tooltip: { trigger: 'axis' },
        legend: { bottom: 0, textStyle: { color: '#75685c' } },
        grid: { left: 20, right: 20, top: 10, bottom: 60, containLabel: true },
        xAxis: { type: 'category', data: chart.labels, axisLabel: { color: '#75685c' } },
        yAxis: { type: 'value', axisLabel: { color: '#75685c' }, splitLine: { lineStyle: { color: 'rgba(87,67,47,0.08)' } } },
        series: chart.series.map((item) => ({ type: 'line', smooth: true, name: item.label, data: item.values })),
      });
    } else {
      instance.setOption({
        color: ['#25685a'],
        grid: { left: 50, right: 20, top: 10, bottom: 50, containLabel: true },
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        xAxis: { type: 'category', data: chart.items.map((item) => shortLabel(item.label)), axisLabel: { color: '#75685c', interval: 0, rotate: 24 } },
        yAxis: { type: 'value', axisLabel: { color: '#75685c' }, splitLine: { lineStyle: { color: 'rgba(87,67,47,0.08)' } } },
        series: [{ type: 'bar', barWidth: '52%', data: chart.items.map((item) => item.value), itemStyle: { borderRadius: [12, 12, 0, 0] }, label: { show: true, position: 'top', color: '#241b14' } }],
      });
    }
    state.charts.push(instance);
  });
}

init();
