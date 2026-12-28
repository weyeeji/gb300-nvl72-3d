import { ENCYCLOPEDIA_TABS, ENCYCLOPEDIA_DATA } from '../data/gb300Encyclopedia.js';
import { MASTER_ROADMAP, JARGON_DECODER } from '../data/learningGuide.js';
import { renderTopologyWidget } from './topologyDiagrams.js';

export function initEncyclopediaModal(onJump3D) {
  const modal = document.getElementById('specs-modal');
  const openBtns = document.querySelectorAll('[data-open-specs]');
  const closeBtn = document.getElementById('close-specs-modal');
  const tabsBar = document.getElementById('specs-modal-tabs');
  const contentEl = document.getElementById('specs-modal-content');

  let activeTab = 'guide';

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
    if (activeTab === 'guide') {
      contentEl.innerHTML = `
        <p class="enc-intro">不管你是第一次听说 AI 算力机柜的小白，还是准备做选型和机房规划的架构师，按下面 <strong>6 个循序渐进的关卡</strong> 边看 3D 拆解边读通俗原理解析，10 分钟即可从零贯通整台 NVIDIA GB300 NVL72。</p>
        <div class="enc-section-label">一、6 步通关路线图（点击每步按钮直接联动跳转 3D 现场视角）</div>
        <div class="roadmap-grid">
          ${MASTER_ROADMAP.map((stage, idx) => `
            <div class="roadmap-card">
              <div class="rm-top">
                <span class="rm-step">STEP ${stage.step}</span>
                <span class="rm-level" style="color:${stage.levelColor};border-color:${stage.levelColor}55;background:${stage.levelColor}18">${stage.level}</span>
              </div>
              <h3>${stage.title}</h3>
              <p class="rm-summary">${stage.summary}</p>
              <div class="rm-facts">
                ${stage.keyFacts.map((f) => `<span class="rm-fact-pill">${f}</span>`).join('')}
              </div>
              <button class="rm-jump-btn" data-roadmap-idx="${idx}">${stage.jumpLabel}</button>
            </div>`).join('')}
        </div>

        <div class="enc-section-label" style="margin-top:20px">二、AI 硬件高频黑话一秒翻译（小白防劝退辞典）</div>
        <div class="jargon-grid">
          ${JARGON_DECODER.map((j) => `
            <div class="jargon-card">
              <div class="jargon-term">${j.term}</div>
              <div class="jargon-plain">${j.plain}</div>
            </div>`).join('')}
        </div>
      `;
      contentEl.querySelectorAll('[data-roadmap-idx]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const stage = MASTER_ROADMAP[Number(btn.dataset.roadmapIdx)];
          if (!stage) return;
          if (stage.jumpAction.modalTab) {
            activeTab = stage.jumpAction.modalTab;
            renderTabs();
            renderContent();
          } else {
            close();
            if (onJump3D) onJump3D(stage.jumpAction);
          }
        });
      });
      return;
    }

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

    if (activeTab === 'protocols') {
      contentEl.innerHTML = `
        <p class="enc-intro">${d.intro}</p>
        <div class="enc-kpi-grid">
          ${d.cx8Highlights.map((h) => `
            <div class="enc-kpi">
              <div class="enc-kpi-k">${h.k}</div>
              <div class="enc-kpi-v" style="font-size:15.5px">${h.v}</div>
              <div class="enc-kpi-s">${h.sub}</div>
            </div>`).join('')}
        </div>

        <div class="enc-section-label">一、6 大高速互联总线与协议物理层硬核对比</div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead>
              <tr>${d.protocolHeaders.map((th) => `<th>${th}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${d.protocolRows.map((row, idx) => `
                <tr class="${idx === 1 || idx === 3 ? 'highlight-row' : ''}">
                  <td class="col-key">${row[0]}</td>
                  <td class="col-muted">${row[1]}</td>
                  <td class="col-val">${row[2]}</td>
                  <td class="col-val" style="color:#38bdf8">${row[3]}</td>
                  <td style="color:#95e600;font-weight:700">${row[4]}</td>
                  <td style="color:#cbd5e1">${row[5]}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>

        <div class="enc-section-label" style="margin-top:16px">二、ConnectX-8 内置 PCIe Gen6 交换 &amp; NVLink 5 铜缆物理层揭秘</div>
        <div class="enc-silicon-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:18px">
          ${d.cx8Details.map((card) => `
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

        <div class="enc-section-label">三、Blackwell Ultra B300 芯片内部 4 大专用硬件引擎</div>
        <div class="enc-kpi-grid" style="grid-template-columns:repeat(2,1fr)">
          ${d.b300Engines.map((eng) => `
            <div class="enc-card">
              <div class="enc-card-badge">${eng.badge}</div>
              <h3>${eng.name}</h3>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.58">${eng.desc}</div>
            </div>`).join('')}
        </div>
      `;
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
      return;
    }

    if (activeTab === 'anatomy') {
      contentEl.innerHTML = `
        <p class="enc-intro">${d.intro}</p>
        <div class="enc-section-label">一、48U MGX 机柜逐层 U 位排布逻辑 (从顶到底)</div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead>
              <tr>${d.elevationHeaders.map((th) => `<th>${th}</th>`).join('')}</tr>
            </thead>
            <tbody>
              ${d.elevationRows.map((row) => `
                <tr>
                  <td class="col-val" style="color:#95e600;white-space:nowrap">${row[0]}</td>
                  <td class="col-key">${row[1]}</td>
                  <td class="col-muted">${row[2]}</td>
                  <td style="color:#cbd5e1">${row[3]}</td>
                </tr>`).join('')}
            </tbody>
          </table>
        </div>

        <div class="enc-section-label" style="margin-top:18px">二、核心工程数字的精确数学推导 (拒绝黑盒记忆)</div>
        <div class="enc-silicon-grid" style="margin-bottom:18px">
          ${d.mathProof.map((m) => `
            <div class="enc-card">
              <div class="enc-card-badge">FIRST-PRINCIPLES MATH</div>
              <h3>${m.title}</h3>
              <div style="font-family:var(--font-mono);font-size:11.5px;color:#38bdf8;background:rgba(14,165,233,0.1);border:1px solid rgba(56,189,248,0.3);border-radius:7px;padding:8px 10px;margin-bottom:9px;line-height:1.45">${m.formula}</div>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.55">${m.detail}</div>
            </div>`).join('')}
        </div>

        <div class="enc-section-label">三、NVIDIA AI 工厂官方全栈软件生态</div>
        <div class="enc-kpi-grid" style="grid-template-columns:repeat(2,1fr)">
          ${d.softwareStack.map((sw) => `
            <div class="enc-card">
              <div class="enc-card-badge">${sw.role}</div>
              <h3>${sw.name}</h3>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.55">${sw.desc}</div>
            </div>`).join('')}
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
