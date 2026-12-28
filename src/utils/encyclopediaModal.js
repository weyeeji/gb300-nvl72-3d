import { ENCYCLOPEDIA_TABS, ENCYCLOPEDIA_DATA } from '../data/gb300Encyclopedia.js';
import { renderTopologyWidget } from './topologyDiagrams.js';

export function initEncyclopediaModal() {
  const modal = document.getElementById('specs-modal');
  const openBtns = document.querySelectorAll('[data-open-specs]');
  const closeBtn = document.getElementById('close-specs-modal');
  const tabsBar = document.getElementById('specs-modal-tabs');
  const contentEl = document.getElementById('specs-modal-content');

  let activeTab = 'compute';

  function renderTabs() {
    tabsBar.innerHTML = '';
    for (const t of ENCYCLOPEDIA_TABS) {
      const btn = document.createElement('button');
      btn.className = `spec-tab-btn${t.id === activeTab ? ' active' : ''}`;
      btn.textContent = t.label;
      btn.addEventListener('click', () => {
        activeTab = t.id;
        renderTabs();
        renderContent();
      });
      tabsBar.appendChild(btn);
    }
  }

  function renderContent() {
    const d = ENCYCLOPEDIA_DATA[activeTab];
    if (!d) return;

    if (activeTab === 'compute') {
      contentEl.innerHTML = `
        <p class="enc-intro">${d.intro}</p>
        <div class="enc-kpi-grid">
          ${d.highlights.map((h) => `
            <div class="enc-kpi">
              <div class="enc-kpi-k">${h.k}</div>
              <div class="enc-kpi-v">${h.v}</div>
              <div class="enc-kpi-s">${h.sub}</div>
            </div>`).join('')}
        </div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead>
              <tr>${d.tableHeaders.map((th) => `<th>${th}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${d.tableRows.map((row, idx) => `
                <tr class="${idx === 0 ? 'highlight-row' : ''}">
                  ${row.map((cell, ci) => `<td class="${ci === 0 ? 'col-key' : 'col-val'}">${cell}</td>`).join('')}
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
        <div class="enc-notes">${d.notes.map((n) => `<div>${n}</div>`).join('')}</div>
      `;
      return;
    }

    if (activeTab === 'silicon') {
      contentEl.innerHTML = `
        <p class="enc-intro">${d.intro}</p>
        <div class="enc-silicon-grid">
          ${d.cards.map((card) => `
            <div class="enc-card">
              <div class="enc-card-badge">${card.badge}</div>
              <h3>${card.title}</h3>
              <div class="enc-kv-list">
                ${card.items.map(([k, v]) => `
                  <div class="enc-kv-row">
                    <span class="enc-kv-k">${k}</span>
                    <span class="enc-kv-v">${v}</span>
                  </div>`).join('')}
              </div>
            </div>`).join('')}
        </div>
      `;
      return;
    }

    if (activeTab === 'bandwidth') {
      contentEl.innerHTML = `
        <p class="enc-intro">${d.intro}</p>
        <div class="enc-section-label">互联带宽拓扑原理图 (点击切换 单托盘 / 双机柜 / NVL4 vs NVL72 对比)</div>
        <div id="enc-topo-mount" style="margin-bottom:18px"></div>
        <div class="enc-section-label">7 级全域带宽金字塔对比</div>
        <div class="enc-bars">
          ${d.bars.map((b) => `
            <div class="enc-bar-item">
              <div class="enc-bar-top">
                <span class="enc-bar-lbl">${b.label}</span>
                <span class="enc-bar-val" style="color:${b.color}">${b.val}</span>
              </div>
              <div class="enc-bar-track">
                <div class="enc-bar-fill" style="width:${b.pct}%;background:linear-gradient(90deg, ${b.color}cc, ${b.color})"></div>
              </div>
              <div class="enc-bar-proto">${b.proto}</div>
            </div>`).join('')}
        </div>
      `;
      const mount = document.getElementById('enc-topo-mount');
      if (mount) renderTopologyWidget(mount, 'tray');
      return;
    }

    if (activeTab === 'power') {
      contentEl.innerHTML = `
        <p class="enc-intro">${d.intro}</p>
        <div class="enc-section-label">单台 GB300 NVL72 整机柜功耗构成 (~142 kW 标称)</div>
        <div class="enc-stacked-bar">
          ${d.breakdown.map((seg) => `
            <div class="enc-seg" style="width:${seg.pct}%;background:${seg.color}" title="${seg.name}: ${seg.kw} kW (${seg.pct}%)">
              ${seg.pct > 10 ? `<span>${seg.kw} kW</span>` : ''}
            </div>`).join('')}
        </div>
        <div class="enc-legend">
          ${d.breakdown.map((seg) => `
            <div class="enc-leg-item">
              <span class="enc-leg-dot" style="background:${seg.color}"></span>
              <span>${seg.name}</span>
              <strong>${seg.kw} kW (${seg.pct}%)</strong>
            </div>`).join('')}
        </div>
        <div class="enc-kpi-grid three-col" style="margin-top:16px">
          ${d.specs.map((s) => `
            <div class="enc-kpi">
              <div class="enc-kpi-k">${s.k}</div>
              <div class="enc-kpi-v">${s.v}</div>
              <div class="enc-kpi-s">${s.sub}</div>
            </div>`).join('')}
        </div>
        <div class="enc-notes">${d.notes.map((n) => `<div>${n}</div>`).join('')}</div>
      `;
      return;
    }

    if (activeTab === 'thermal') {
      contentEl.innerHTML = `
        <p class="enc-intro">${d.intro}</p>
        <div class="enc-section-label">整机柜散热分担比例 (90% 直接液冷 vs 10% 辅助风冷)</div>
        <div class="enc-stacked-bar">
          <div class="enc-seg" style="width:${d.split.liquidPct}%;background:linear-gradient(90deg,#0284c7,#38bdf8)">
            <span>直接液冷 DLC · ${d.split.liquidPct}% (${d.split.liquidKw})</span>
          </div>
          <div class="enc-seg" style="width:${d.split.airPct}%;background:#64748b">
            <span>风冷 ${d.split.airPct}%</span>
          </div>
        </div>
        <div class="enc-kpi-grid three-col" style="margin-top:16px">
          ${d.specs.map((s) => `
            <div class="enc-kpi">
              <div class="enc-kpi-k">${s.k}</div>
              <div class="enc-kpi-v">${s.v}</div>
              <div class="enc-kpi-s">${s.sub}</div>
            </div>`).join('')}
        </div>
        <div class="enc-notes">${d.notes.map((n) => `<div>${n}</div>`).join('')}</div>
      `;
      return;
    }

    if (activeTab === 'compare') {
      contentEl.innerHTML = `
        <p class="enc-intro">${d.intro}</p>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead>
              <tr>${d.tableHeaders.map((th) => `<th>${th}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${d.tableRows.map((row) => `
                <tr>
                  <td class="col-key">${row[0]}</td>
                  <td class="col-muted">${row[1]}</td>
                  <td class="col-val">${row[2]}</td>
                  <td class="col-delta">${row[3]}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>
      `;
    }
  }

  function open(tabId) {
    if (tabId) activeTab = tabId;
    renderTabs();
    renderContent();
    modal.classList.remove('hidden');
  }

  function close() {
    modal.classList.add('hidden');
  }

  openBtns.forEach((btn) => btn.addEventListener('click', () => open(btn.dataset.openSpecs || 'compute')));
  closeBtn.addEventListener('click', close);
  modal.addEventListener('click', (e) => {
    if (e.target === modal) close();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modal.classList.contains('hidden')) close();
  });

  return { open, close };
}
