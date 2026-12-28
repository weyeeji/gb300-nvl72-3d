// Interactive High-DPI Blueprint SVG Topology Schematics:
// 1. GB300 NVL72 1U Compute Tray (Dual Bianca: 2x Grace CPU + 4x B300 GPU + NVSwitch 5 + ConnectX-8)
// 2. Dual-Rack 144-GPU Interconnect (Rack #1 <-> 4x Quantum-X800 Q3400 Rail 0-3 <-> Rack #2 + CDU)
// 3. NVL4 Direct Mesh (300/450/600 GB/s) vs NVL72 Switched Domain (900/1800 GB/s) Comparison

export function renderTopologyWidget(containerEl, initialTab = 'tray') {
  let active = initialTab;

  const tabs = [
    { id: 'tray', label: '① NVL72 单托盘芯片拓扑 (2 CPU + 4 GPU)' },
    { id: 'cluster', label: '② 整柜 72-GPU & 双柜 144-GPU 跨机拓扑' },
    { id: 'nvl4_vs_nvl72', label: '③ 对比：NVL4 直连 (300/450/600) vs NVL72' }
  ];

  function getSvg(id) {
    if (id === 'tray') {
      return `
      <svg viewBox="0 0 980 465" class="topo-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="arr-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#95e600"/>
          </marker>
          <marker id="arr-cyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
          </marker>
          <marker id="arr-orange" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#f97316"/>
          </marker>
          <marker id="arr-purple" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7"/>
          </marker>
        </defs>

        <!-- Dual Bianca Board Enclosures -->
        <rect x="20" y="52" width="445" height="252" rx="12" fill="rgba(16,71,64,0.18)" stroke="#1e594f" stroke-dasharray="6 4" stroke-width="1.5"/>
        <text x="36" y="73" fill="#6ee7b7" font-size="11" font-family="monospace" font-weight="700">BIANCA BOARD #1 (左主板)</text>

        <rect x="515" y="52" width="445" height="252" rx="12" fill="rgba(16,71,64,0.18)" stroke="#1e594f" stroke-dasharray="6 4" stroke-width="1.5"/>
        <text x="531" y="73" fill="#6ee7b7" font-size="11" font-family="monospace" font-weight="700">BIANCA BOARD #2 (右主板)</text>

        <!-- Top Grace 1 <-> Grace 2 Coherent Path (via NVLink / C2C fabric) -->
        <path d="M 110 120 L 110 26 L 870 26 L 870 120" fill="none" stroke="#38bdf8" stroke-width="2.5" stroke-dasharray="6 4"/>
        <rect x="330" y="10" width="320" height="30" rx="6" fill="#08121f" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="490" y="29" text-anchor="middle" fill="#7dd3fc" font-size="12" font-family="monospace" font-weight="800">双 Grace 一致性域 (经 NVLink-C2C + NVSwitch 统一寻址)</text>

        <!-- GRACE CPU 1 (Left) -->
        <rect x="38" y="120" width="144" height="126" rx="10" fill="#0c2d48" stroke="#38bdf8" stroke-width="2"/>
        <text x="110" y="156" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">NVIDIA Grace</text>
        <text x="110" y="176" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">CPU 1 (72核)</text>
        <text x="110" y="200" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">480 GB LPDDR5X</text>
        <text x="110" y="218" text-anchor="middle" fill="#a855f7" font-size="11" font-family="monospace" font-weight="700">384 GB/s 聚合ECC</text>
        <text x="110" y="236" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">TDP ~300 W</text>

        <!-- GRACE CPU 2 (Right) -->
        <rect x="798" y="120" width="144" height="126" rx="10" fill="#0c2d48" stroke="#38bdf8" stroke-width="2"/>
        <text x="870" y="156" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">NVIDIA Grace</text>
        <text x="870" y="176" text-anchor="middle" fill="#38bdf8" font-size="13" font-weight="800">CPU 2 (72核)</text>
        <text x="870" y="200" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">480 GB LPDDR5X</text>
        <text x="870" y="218" text-anchor="middle" fill="#a855f7" font-size="11" font-family="monospace" font-weight="700">384 GB/s 聚合ECC</text>
        <text x="870" y="236" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">TDP ~300 W</text>

        <!-- Grace 1 -> GPU 0 & GPU 1 (450 GB/s each = 900 GB/s total NVLink-C2C!) -->
        <line x1="182" y1="150" x2="296" y2="128" stroke="#95e600" stroke-width="3" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
        <rect x="195" y="114" width="88" height="22" rx="4" fill="#071307" stroke="#76b900"/>
        <text x="239" y="129" text-anchor="middle" fill="#95e600" font-size="11.5" font-family="monospace" font-weight="800">450 GB/s*</text>

        <line x1="182" y1="215" x2="296" y2="235" stroke="#95e600" stroke-width="3" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
        <rect x="195" y="226" width="88" height="22" rx="4" fill="#071307" stroke="#76b900"/>
        <text x="239" y="241" text-anchor="middle" fill="#95e600" font-size="11.5" font-family="monospace" font-weight="800">450 GB/s*</text>

        <text x="239" y="182" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">NVLink-C2C</text>
        <text x="239" y="196" text-anchor="middle" fill="#86efac" font-size="9.5" font-family="monospace">单CPU 450单/900双</text>

        <!-- Grace 2 -> GPU 2 & GPU 3 (450 GB/s each = 900 GB/s total NVLink-C2C!) -->
        <line x1="684" y1="128" x2="798" y2="150" stroke="#95e600" stroke-width="3" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
        <rect x="697" y="114" width="88" height="22" rx="4" fill="#071307" stroke="#76b900"/>
        <text x="741" y="129" text-anchor="middle" fill="#95e600" font-size="11.5" font-family="monospace" font-weight="800">450 GB/s*</text>

        <line x1="684" y1="235" x2="798" y2="215" stroke="#95e600" stroke-width="3" marker-start="url(#arr-green)" marker-end="url(#arr-green)"/>
        <rect x="697" y="226" width="88" height="22" rx="4" fill="#071307" stroke="#76b900"/>
        <text x="741" y="241" text-anchor="middle" fill="#95e600" font-size="11.5" font-family="monospace" font-weight="800">450 GB/s*</text>

        <text x="741" y="182" text-anchor="middle" fill="#86efac" font-size="10" font-family="monospace">NVLink-C2C</text>
        <text x="741" y="196" text-anchor="middle" fill="#86efac" font-size="9.5" font-family="monospace">单CPU 450单/900双</text>

        <!-- 4x B300 GPUs -->
        ${[
          { x: 298, y: 84, label: 'B300 GPU 0' },
          { x: 298, y: 196, label: 'B300 GPU 1' },
          { x: 534, y: 84, label: 'B300 GPU 2' },
          { x: 534, y: 196, label: 'B300 GPU 3' }
        ].map((g) => `
          <rect x="${g.x}" y="${g.y}" width="148" height="90" rx="9" fill="#0f2918" stroke="#76b900" stroke-width="2"/>
          <text x="${g.x + 74}" y="${g.y + 22}" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">${g.label}</text>
          <text x="${g.x + 74}" y="${g.y + 40}" text-anchor="middle" fill="#facc15" font-size="10" font-family="monospace" font-weight="700">双芯 NV-HBI: 10 TB/s</text>
          <text x="${g.x + 74}" y="${g.y + 56}" text-anchor="middle" fill="#00f5d4" font-size="10.5" font-family="monospace" font-weight="700">288GB HBM3e · 8 TB/s</text>
          <text x="${g.x + 74}" y="${g.y + 72}" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">20 PF FP4 · 1,400 W</text>
        `).join('')}

        <!-- Downward 1,800 GB/s (1.8 TB/s) NVLink 5 Lines from all 4 GPUs to NVSwitch 5 Fabric (routed cleanly through center corridor) -->
        <path d="M 446 128 L 474 128 L 474 338" fill="none" stroke="#f97316" stroke-width="2.6" marker-end="url(#arr-orange)"/>
        <line x1="372" y1="286" x2="372" y2="338" stroke="#f97316" stroke-width="2.8" marker-start="url(#arr-orange)" marker-end="url(#arr-orange)"/>
        <line x1="608" y1="286" x2="608" y2="338" stroke="#f97316" stroke-width="2.8" marker-start="url(#arr-orange)" marker-end="url(#arr-orange)"/>
        <path d="M 534 128 L 506 128 L 506 338" fill="none" stroke="#f97316" stroke-width="2.6" marker-end="url(#arr-orange)"/>

        <rect x="424" y="302" width="132" height="26" rx="5" fill="#1f1106" stroke="#f97316" stroke-width="1.3"/>
        <text x="490" y="319" text-anchor="middle" fill="#fb923c" font-size="11.5" font-family="monospace" font-weight="800">1,800 GB/s* × 4</text>

        <!-- Bottom Center: 9x NVSwitch 5 Backplane Domain -->
        <rect x="260" y="340" width="460" height="72" rx="10" fill="#23160a" stroke="#f97316" stroke-width="2"/>
        <text x="490" y="366" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">NVLink 5 铜缆背板 &amp; 9× NVSwitch 交换托盘 (18 芯片)</text>
        <text x="490" y="386" text-anchor="middle" fill="#fb923c" font-size="12" font-family="monospace" font-weight="800">任意两颗 GPU 之间 1,800 GB/s* 全速无阻塞 · 整柜 72 GPU 共 130 TB/s*</text>
        <text x="490" y="403" text-anchor="middle" fill="#cbd5e1" font-size="10">单托盘 4 卡合计 7.2 TB/s* 接入背部 5,184 根无源铜缆脊柱</text>

        <!-- Bottom Left: ConnectX-8 800Gb/s Scale-Out -->
        <line x1="110" y1="246" x2="110" y2="340" stroke="#38bdf8" stroke-width="2.5" marker-start="url(#arr-cyan)" marker-end="url(#arr-cyan)"/>
        <rect x="28" y="340" width="196" height="72" rx="10" fill="#091d2e" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="126" y="365" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">4× ConnectX-8 SuperNIC</text>
        <text x="126" y="384" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-family="monospace" font-weight="800">单向 800Gb/s (100GB/s)/卡</text>
        <text x="126" y="402" text-anchor="middle" fill="#94a3b8" font-size="9.5">双向 200GB/s/卡 · 托盘 3.2单/6.4双 Tb/s</text>

        <!-- Bottom Right: BlueField-3 DPU & E1.S NVMe -->
        <line x1="870" y1="246" x2="870" y2="340" stroke="#a855f7" stroke-width="2.5" marker-start="url(#arr-purple)" marker-end="url(#arr-purple)"/>
        <rect x="756" y="340" width="196" height="72" rx="10" fill="#1d102b" stroke="#a855f7" stroke-width="1.8"/>
        <text x="854" y="365" text-anchor="middle" fill="#ffffff" font-size="12.5" font-weight="800">BlueField-3 DPU + E1.S</text>
        <text x="854" y="384" text-anchor="middle" fill="#c084fc" font-size="10.5" font-family="monospace" font-weight="800">双口 400Gb/s 单向 (50GB/s/口)</text>
        <text x="854" y="402" text-anchor="middle" fill="#94a3b8" font-size="9.5">双向 100GB/s/口 · 8× E1.S NVMe</text>

        <text x="24" y="446" fill="#94a3b8" font-size="10.5" font-family="monospace">* 带星号为双向带宽 (Bidirectional): 450GB/s* = 225单向; 1,800GB/s* = 900单向; 130TB/s* = 65单向; 10TB/s* = 5单向。</text>
      </svg>`;
    }

    if (id === 'cluster') {
      return `
      <svg viewBox="0 0 980 465" class="topo-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="c-cyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#00f5d4"/>
          </marker>
          <marker id="c-purple" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#a855f7"/>
          </marker>
        </defs>

        <!-- Overhead 415V A+B Power Busway -->
        <rect x="30" y="16" width="920" height="34" rx="7" fill="#231a08" stroke="#f59e0b" stroke-width="1.8"/>
        <text x="490" y="37" text-anchor="middle" fill="#fbbf24" font-size="12" font-family="monospace" font-weight="800">顶部 A+B 双路 415V 三相封闭母线槽 · 双柜 284 kW 额定 / 310 kW 峰值 (独立插接箱下电)</text>

        <!-- Rack #1 -->
        <rect x="30" y="76" width="248" height="260" rx="12" fill="#0c1b14" stroke="#76b900" stroke-width="2"/>
        <text x="154" y="102" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">GB300 NVL72 机柜 #1</text>
        <text x="154" y="120" text-anchor="middle" fill="#95e600" font-size="11" font-family="monospace">72× B300 + 36× Grace · 1.44 EF FP4</text>

        <rect x="48" y="136" width="212" height="58" rx="8" fill="#13291b" stroke="#4d7c0f"/>
        <text x="154" y="158" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">18× 计算托盘 (上10 + 下8)</text>
        <text x="154" y="177" text-anchor="middle" fill="#00f5d4" font-size="10.5" font-family="monospace">20.7TB HBM3e (576 TB/s) + 17.3TB</text>

        <rect x="48" y="212" width="212" height="54" rx="8" fill="#261709" stroke="#f97316"/>
        <text x="154" y="234" text-anchor="middle" fill="#fb923c" font-size="12" font-weight="800">9× 中央 NVSwitch 5 托盘</text>
        <text x="154" y="253" text-anchor="middle" fill="#fed7aa" font-size="11" font-family="monospace">柜内 Scale-Up: 130 TB/s* 铜缆</text>

        <rect x="48" y="280" width="212" height="40" rx="7" fill="#171e2b" stroke="#64748b"/>
        <text x="154" y="304" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">8× 33kW 电源框 · 50V DC · 142 kW</text>

        <!-- Center MoR Quantum-X800 Network Rack -->
        <rect x="358" y="76" width="264" height="260" rx="12" fill="#081826" stroke="#38bdf8" stroke-width="2"/>
        <text x="490" y="102" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">中央 Quantum-X800 网络柜</text>
        <text x="490" y="120" text-anchor="middle" fill="#38bdf8" font-size="11" font-family="monospace">Middle-of-Row · 1-Hop Rail-Optimized</text>

        <rect x="376" y="136" width="228" height="82" rx="8" fill="#0a2738" stroke="#00f5d4"/>
        <text x="490" y="156" text-anchor="middle" fill="#00f5d4" font-size="11.5" font-weight="800">1× Q3400 (144口) 或 2× Q3200</text>
        <text x="490" y="174" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="monospace">72根Y型分支线 或 144根MPO光纤</text>
        <text x="490" y="192" text-anchor="middle" fill="#7dd3fc" font-size="10" font-family="monospace">跨柜对传: 57.6单 / 115.2双 Tb/s</text>
        <text x="490" y="209" text-anchor="middle" fill="#94a3b8" font-size="9.5">单向 7.2 TB/s · 双向 14.4 TB/s (免Spine)</text>

        <rect x="376" y="232" width="228" height="44" rx="8" fill="#1e1230" stroke="#a855f7"/>
        <text x="490" y="251" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="700">2× Spectrum-X SN5600 存储交换</text>
        <text x="490" y="268" text-anchor="middle" fill="#c084fc" font-size="9.5" font-family="monospace">72×400G = 28.8单/57.6双 Tb/s 存储网</text>

        <rect x="376" y="286" width="228" height="34" rx="7" fill="#142033" stroke="#38bdf8"/>
        <text x="490" y="307" text-anchor="middle" fill="#93c5fd" font-size="10.5" font-family="monospace">2× SN2201 OOB 带外管理汇聚</text>

        <!-- Rack #2 -->
        <rect x="702" y="76" width="248" height="260" rx="12" fill="#0c1b14" stroke="#76b900" stroke-width="2"/>
        <text x="826" y="102" text-anchor="middle" fill="#ffffff" font-size="14" font-weight="800">GB300 NVL72 机柜 #2</text>
        <text x="826" y="120" text-anchor="middle" fill="#95e600" font-size="11" font-family="monospace">72× B300 + 36× Grace · 1.44 EF FP4</text>

        <rect x="720" y="136" width="212" height="58" rx="8" fill="#13291b" stroke="#4d7c0f"/>
        <text x="826" y="158" text-anchor="middle" fill="#e2e8f0" font-size="12" font-weight="700">18× 计算托盘 (上10 + 下8)</text>
        <text x="826" y="177" text-anchor="middle" fill="#00f5d4" font-size="10.5" font-family="monospace">20.7TB HBM3e (576 TB/s) + 17.3TB</text>

        <rect x="720" y="212" width="212" height="54" rx="8" fill="#261709" stroke="#f97316"/>
        <text x="826" y="234" text-anchor="middle" fill="#fb923c" font-size="12" font-weight="800">9× 中央 NVSwitch 5 托盘</text>
        <text x="826" y="253" text-anchor="middle" fill="#fed7aa" font-size="11" font-family="monospace">柜内 Scale-Up: 130 TB/s* 铜缆</text>

        <rect x="720" y="280" width="212" height="40" rx="7" fill="#171e2b" stroke="#64748b"/>
        <text x="826" y="304" text-anchor="middle" fill="#cbd5e1" font-size="10.5" font-family="monospace">8× 33kW 电源框 · 50V DC · 142 kW</text>

        <!-- Scale-Out 800G Optical Connections between Racks & Center Switch -->
        <line x1="278" y1="168" x2="358" y2="168" stroke="#00f5d4" stroke-width="3.5" marker-start="url(#c-cyan)" marker-end="url(#c-cyan)"/>
        <text x="318" y="155" text-anchor="middle" fill="#00f5d4" font-size="10" font-family="monospace" font-weight="800">57.6单/115.2双</text>
        <text x="318" y="185" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">72×800G (Tb/s)</text>

        <line x1="622" y1="168" x2="702" y2="168" stroke="#00f5d4" stroke-width="3.5" marker-start="url(#c-cyan)" marker-end="url(#c-cyan)"/>
        <text x="662" y="155" text-anchor="middle" fill="#00f5d4" font-size="10" font-family="monospace" font-weight="800">57.6单/115.2双</text>
        <text x="662" y="185" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">72×800G (Tb/s)</text>

        <!-- Storage Links -->
        <line x1="278" y1="254" x2="358" y2="254" stroke="#a855f7" stroke-width="2.5" marker-start="url(#c-purple)" marker-end="url(#c-purple)"/>
        <text x="318" y="246" text-anchor="middle" fill="#c084fc" font-size="9.5" font-family="monospace" font-weight="700">14.4单 Tb/s</text>
        <line x1="622" y1="254" x2="702" y2="254" stroke="#a855f7" stroke-width="2.5" marker-start="url(#c-purple)" marker-end="url(#c-purple)"/>
        <text x="662" y="246" text-anchor="middle" fill="#c084fc" font-size="9.5" font-family="monospace" font-weight="700">14.4单 Tb/s</text>

        <!-- Bottom Parallel In-Row CDU Liquid Cooling Pipes -->
        <rect x="30" y="366" width="920" height="66" rx="10" fill="#091522" stroke="#0284c7" stroke-width="1.8"/>
        <line x1="154" y1="336" x2="154" y2="386" stroke="#38bdf8" stroke-width="4"/>
        <line x1="176" y1="336" x2="176" y2="412" stroke="#f43f5e" stroke-width="4"/>
        <line x1="826" y1="336" x2="826" y2="386" stroke="#38bdf8" stroke-width="4"/>
        <line x1="848" y1="336" x2="848" y2="412" stroke="#f43f5e" stroke-width="4"/>

        <line x1="152" y1="386" x2="828" y2="386" stroke="#38bdf8" stroke-width="4.5"/>
        <line x1="174" y1="412" x2="850" y2="412" stroke="#f43f5e" stroke-width="4.5"/>

        <rect x="312" y="373" width="356" height="50" rx="8" fill="#08101c" stroke="#38bdf8"/>
        <text x="490" y="394" text-anchor="middle" fill="#ffffff" font-size="12" font-weight="800">In-Row CDU (600 kW+) 红蓝并联液冷干管</text>
        <text x="490" y="413" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-family="monospace">蓝管 25–45°C 并联进液 · 红管 40–48°C 并联回液 (~255 kW DLC)</text>

        <text x="30" y="454" fill="#94a3b8" font-size="11" font-family="monospace">* 双机柜合计：144× B300 GPU · 72× Grace CPU · 2.88 ExaFLOPS FP4 · 41.4 TB HBM3e · 115.2 Tb/s 跨柜带宽。</text>
      </svg>`;
    }

    // Tab 3: Direct comparison of the NVL4 diagram the user uploaded vs GB300 NVL72!
    return `
      <svg viewBox="0 0 980 465" class="topo-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- LEFT SIDE: NVL4 (User's Reference Diagram) -->
        <rect x="16" y="16" width="460" height="404" rx="12" fill="rgba(15,23,36,0.75)" stroke="#64748b" stroke-width="1.5"/>
        <text x="246" y="44" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">GB200 / GB300 NVL4 (4卡直连型 · 你发的那张图)</text>
        <text x="246" y="64" text-anchor="middle" fill="#94a3b8" font-size="11">独立 4-GPU 封闭域 · 无 NVSwitch · PCB 硬桥全互连</text>

        <!-- CPU 1 <-> CPU 2 300GB/s -->
        <path d="M 76 168 L 76 92 L 416 92 L 416 168" fill="none" stroke="#38bdf8" stroke-width="2.5"/>
        <rect x="196" y="79" width="100" height="24" rx="5" fill="#08121f" stroke="#38bdf8"/>
        <text x="246" y="95" text-anchor="middle" fill="#7dd3fc" font-size="12" font-family="monospace" font-weight="800">300 GB/s*</text>

        <!-- Grace 1 & Grace 2 -->
        <rect x="34" y="168" width="84" height="128" rx="8" fill="#0c2d48" stroke="#38bdf8" stroke-width="2"/>
        <text x="76" y="226" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Grace</text>
        <text x="76" y="244" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800">CPU 1</text>

        <rect x="374" y="168" width="84" height="128" rx="8" fill="#0c2d48" stroke="#38bdf8" stroke-width="2"/>
        <text x="416" y="226" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Grace</text>
        <text x="416" y="244" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800">CPU 2</text>

        <!-- 450GB/s CPU-GPU links -->
        <line x1="118" y1="196" x2="176" y2="176" stroke="#38bdf8" stroke-width="2.5"/>
        <line x1="118" y1="268" x2="176" y2="288" stroke="#38bdf8" stroke-width="2.5"/>
        <text x="146" y="176" text-anchor="middle" fill="#93c5fd" font-size="10.5" font-family="monospace" font-weight="700">450GB/s*</text>
        <text x="146" y="294" text-anchor="middle" fill="#93c5fd" font-size="10.5" font-family="monospace" font-weight="700">450GB/s*</text>

        <line x1="316" y1="176" x2="374" y2="196" stroke="#38bdf8" stroke-width="2.5"/>
        <line x1="316" y1="288" x2="374" y2="268" stroke="#38bdf8" stroke-width="2.5"/>
        <text x="346" y="176" text-anchor="middle" fill="#93c5fd" font-size="10.5" font-family="monospace" font-weight="700">450GB/s*</text>
        <text x="346" y="294" text-anchor="middle" fill="#93c5fd" font-size="10.5" font-family="monospace" font-weight="700">450GB/s*</text>

        <!-- Direct 600GB/s 4-GPU Full Mesh (incl. diagonals!) -->
        <line x1="204" y1="196" x2="204" y2="268" stroke="#95e600" stroke-width="2.5"/>
        <line x1="288" y1="196" x2="288" y2="268" stroke="#95e600" stroke-width="2.5"/>
        <line x1="232" y1="172" x2="260" y2="172" stroke="#95e600" stroke-width="2.5"/>
        <line x1="232" y1="292" x2="260" y2="292" stroke="#95e600" stroke-width="2.5"/>
        <line x1="226" y1="194" x2="266" y2="270" stroke="#95e600" stroke-width="2"/>
        <line x1="266" y1="194" x2="226" y2="270" stroke="#95e600" stroke-width="2"/>

        ${[
          { x: 176, y: 148, t: 'GPU 0' },
          { x: 260, y: 148, t: 'GPU 2' },
          { x: 176, y: 268, t: 'GPU 1' },
          { x: 260, y: 268, t: 'GPU 3' }
        ].map((g) => `
          <rect x="${g.x}" y="${g.y}" width="56" height="48" rx="6" fill="#13331c" stroke="#76b900" stroke-width="1.8"/>
          <text x="${g.x + 28}" y="${g.y + 28}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">${g.t}</text>
        `).join('')}

        <rect x="200" y="218" width="92" height="24" rx="5" fill="#071307" stroke="#95e600"/>
        <text x="246" y="234" text-anchor="middle" fill="#95e600" font-size="11" font-family="monospace" font-weight="800">600 GB/s*</text>

        <text x="34" y="352" fill="#cbd5e1" font-size="11">• 单 GPU 1.8 TB/s 拆成 3 份 × <tspan fill="#95e600" font-weight="700">600 GB/s</tspan> 直连其余 3 卡</text>
        <text x="34" y="374" fill="#cbd5e1" font-size="11">• 两颗 Grace CPU 之间拉专用 <tspan fill="#38bdf8" font-weight="700">300 GB/s</tspan> 一致性通道</text>
        <text x="34" y="396" fill="#94a3b8" font-size="11">• 仅限单节点 4 卡域，适合中型风/液冷节点，无法扩至 72 卡</text>

        <!-- RIGHT SIDE: GB300 NVL72 -->
        <rect x="504" y="16" width="460" height="404" rx="12" fill="rgba(16,35,24,0.65)" stroke="#76b900" stroke-width="2"/>
        <text x="734" y="44" text-anchor="middle" fill="#95e600" font-size="14" font-weight="800">GB300 NVL72 (72卡机柜型 · 本3D模型架构)</text>
        <text x="734" y="64" text-anchor="middle" fill="#cbd5e1" font-size="11">整柜 72-GPU 统一交换域 · 9× NVSwitch 5 铜缆背板</text>

        <!-- Grace 1 & Grace 2 -->
        <rect x="522" y="102" width="84" height="114" rx="8" fill="#0c2d48" stroke="#38bdf8" stroke-width="2"/>
        <text x="564" y="154" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Grace</text>
        <text x="564" y="172" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800">CPU 1</text>

        <rect x="862" y="102" width="84" height="114" rx="8" fill="#0c2d48" stroke="#38bdf8" stroke-width="2"/>
        <text x="904" y="154" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Grace</text>
        <text x="904" y="172" text-anchor="middle" fill="#38bdf8" font-size="11" font-weight="800">CPU 2</text>

        <line x1="606" y1="136" x2="664" y2="120" stroke="#95e600" stroke-width="2.5"/>
        <line x1="606" y1="184" x2="664" y2="198" stroke="#95e600" stroke-width="2.5"/>
        <text x="635" y="114" text-anchor="middle" fill="#95e600" font-size="10" font-family="monospace" font-weight="700">450GB/s*</text>
        <text x="635" y="212" text-anchor="middle" fill="#95e600" font-size="10" font-family="monospace" font-weight="700">450GB/s*</text>

        <line x1="804" y1="120" x2="862" y2="136" stroke="#95e600" stroke-width="2.5"/>
        <line x1="804" y1="198" x2="862" y2="184" stroke="#95e600" stroke-width="2.5"/>
        <text x="833" y="114" text-anchor="middle" fill="#95e600" font-size="10" font-family="monospace" font-weight="700">450GB/s*</text>
        <text x="833" y="212" text-anchor="middle" fill="#95e600" font-size="10" font-family="monospace" font-weight="700">450GB/s*</text>

        ${[
          { x: 664, y: 98, t: 'B300 0' },
          { x: 748, y: 98, t: 'B300 2' },
          { x: 664, y: 176, t: 'B300 1' },
          { x: 748, y: 176, t: 'B300 3' }
        ].map((g) => `
          <rect x="${g.x}" y="${g.y}" width="56" height="44" rx="6" fill="#13331c" stroke="#76b900" stroke-width="1.8"/>
          <text x="${g.x + 28}" y="${g.y + 26}" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">${g.t}</text>
        `).join('')}

        <!-- All 4 GPUs full 1,800 GB/s into NVSwitch 5 -->
        <line x1="692" y1="220" x2="692" y2="264" stroke="#f97316" stroke-width="3"/>
        <line x1="776" y1="220" x2="776" y2="264" stroke="#f97316" stroke-width="3"/>
        <rect x="652" y="230" width="164" height="22" rx="4" fill="#211206" stroke="#f97316"/>
        <text x="734" y="245" text-anchor="middle" fill="#fb923c" font-size="11" font-family="monospace" font-weight="800">每卡 1,800 GB/s* 全速直连</text>

        <rect x="546" y="264" width="376" height="58" rx="9" fill="#261709" stroke="#f97316" stroke-width="2"/>
        <text x="734" y="288" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">18× 第五代 NVSwitch (整柜 72 GPU 全互连)</text>
        <text x="734" y="308" text-anchor="middle" fill="#fb923c" font-size="11.5" font-family="monospace" font-weight="800">130 TB/s* 无阻塞交换 · 跨托盘亦享 1,800 GB/s*</text>

        <text x="522" y="352" fill="#e2e8f0" font-size="11">• 单 GPU 全部 <tspan fill="#fb923c" font-weight="700">1,800 GB/s</tspan> 汇入 NVSwitch（单对点带宽是 NVL4 的 3×）</text>
        <text x="522" y="374" fill="#e2e8f0" font-size="11">• 18 个托盘共 <tspan fill="#95e600" font-weight="700">72 颗 B300</tspan> 共享 20.7 TB HBM3e 统一高速内存池</text>
        <text x="522" y="396" fill="#7dd3fc" font-size="11">• 再经 72× ConnectX-8 (800G) 跨机柜扩展至 144+ GPU SuperPOD</text>

        <text x="20" y="448" fill="#94a3b8" font-size="11" font-family="monospace">* All bandwidth values are bidirectional (双向带宽). 每颗 Grace CPU 拥有 900 GB/s* NVLink-C2C，均分给所连的 2 颗 GPU (各 450 GB/s*)。</text>
      </svg>`;
  }

  function render() {
    containerEl.innerHTML = `
      <div class="topo-switch-bar">
        ${tabs.map((t) => `<button class="topo-tab-btn${t.id === active ? ' active' : ''}" data-topo="${t.id}">${t.label}</button>`).join('')}
      </div>
      <div class="topo-canvas-box">
        ${getSvg(active)}
      </div>
    `;
    containerEl.querySelectorAll('[data-topo]').forEach((btn) => {
      btn.addEventListener('click', () => {
        active = btn.dataset.topo;
        render();
      });
    });
  }

  render();
}
