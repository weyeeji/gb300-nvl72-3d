import { FOUR_SYSTEM_COMPARE } from './core/platformNav.js';

const PLATFORM_CARDS = [
  {
    id: 'gb300',
    href: './gb300.html',
    accent: '#76b900',
    vendor: 'NVIDIA',
    tags: ['nvidia', 'superpod'],
    badgeLeft: 'NVIDIA BLACKWELL ULTRA',
    badgeRight: '48U 机柜级液冷超节点',
    title: 'NVIDIA GB300 NVL72',
    subtitle: '36× Grace CPU + 72× Blackwell Ultra B300 · 5,184 根无源铜缆 NVLink 5 背板',
    kpis: [
      { k: 'FP4 算力 (72卡)', v: '1.08 稠 / 1.44 稀 EF' },
      { k: '整柜 HBM3e 显存', v: '20.7 TB (576 TB/s)' },
      { k: 'NVLink 5 域带宽', v: '65单 / 130双 TB/s' },
      { k: '供电与散热', v: '132–142 kW · 90%液冷' }
    ],
    oneLiner: '当前全球单机柜算力密度之巅：把 18 个计算托盘 + 9 个 NVLink 交换托盘用 2 英里无源铜缆死锁进 1 个 48U 液冷机柜，让 72 颗 GPU 像 1 颗巨型芯片一样工作。',
    views: ['48U 整柜', '双柜 144-GPU 互联', 'Bianca 主板', 'NVLink 交换', 'CX-8 800G', '10大百科标签'],
    cta: '进入 GB300 NVL72 3D 交互实验室 →',
    svg: `
      <svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="g1" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#132a12"/><stop offset="100%" stop-color="#07111a"/></linearGradient></defs>
        <rect x="30" y="14" width="120" height="122" rx="8" fill="url(#g1)" stroke="#76b900" stroke-width="2"/>
        <rect x="40" y="24" width="100" height="12" rx="2" fill="#76b900" opacity="0.85"/>
        ${[0,1,2,3].map(i=>`<rect x="40" y="${42+i*10}" width="100" height="7" rx="1.5" fill="#1e293b" stroke="#76b900" stroke-width="0.8"/>`).join('')}
        <rect x="40" y="84" width="100" height="14" rx="2" fill="#2c1d0d" stroke="#f97316" stroke-width="1.2"/>
        <text x="90" y="94" text-anchor="middle" fill="#fb923c" font-size="8" font-family="monospace" font-weight="700">9× NVSWITCH 5</text>
        ${[0,1,2].map(i=>`<rect x="40" y="${102+i*10}" width="100" height="7" rx="1.5" fill="#1e293b" stroke="#76b900" stroke-width="0.8"/>`).join('')}
        <path d="M 150 45 C 185 45, 185 105, 150 105" fill="none" stroke="#d4af37" stroke-width="3.5"/>
        <text x="194" y="42" fill="#95e600" font-size="11" font-family="monospace" font-weight="800">5,184 铜缆背板</text>
        <text x="194" y="60" fill="#cbd5e1" font-size="9.5" font-family="monospace">18× 计算托盘 (72× B300)</text>
        <text x="194" y="77" fill="#38bdf8" font-size="9.5" font-family="monospace">20.7 TB HBM3e + 17.3 TB LPDDR5X</text>
        <text x="194" y="94" fill="#00f5d4" font-size="9.5" font-family="monospace">72× CX-8 (800G/卡) · 57.6 Tb/s</text>
        <text x="194" y="114" fill="#fbbf24" font-size="9.5" font-family="monospace">48U 全液冷 · 132–142 kW</text>
      </svg>`
  },
  {
    id: 'b200',
    href: './dgx-b200.html',
    accent: '#95e600',
    vendor: 'NVIDIA',
    tags: ['nvidia', 'server8'],
    badgeLeft: 'NVIDIA BLACKWELL · 8-GPU',
    badgeRight: '10U 纯风冷标准机皇',
    title: 'NVIDIA DGX B200',
    subtitle: '8× Blackwell B200 SXM6 + 2× NVSwitch 5 + 2× Xeon 8570 + 8× 400G CX-7',
    kpis: [
      { k: 'FP4 算力 (8卡)', v: '72 稠 / 144 稀 PF' },
      { k: '整机 HBM3e 显存', v: '1,440 GB (64 TB/s)' },
      { k: 'NVLink 5 8卡域', v: '7.2单 / 14.4双 TB/s' },
      { k: '供电与散热', v: '~14.3 kW · 10U 纯风冷' }
    ],
    oneLiner: '全球标准风冷机房的 8 卡 Blackwell 黄金标杆：无需液冷改造，下层 6U HGX B200 巨型铜塔 + 上层 4U 双路 Xeon 8570，单机即可承载 671B 大模型推理。',
    views: ['10U 整机', 'HGX 8卡底板', '双路 Xeon & 网卡', '风道 & 6×3.3kW 电源'],
    cta: '进入 DGX B200 3D 交互实验室 →',
    svg: `
      <svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="28" width="160" height="96" rx="8" fill="#101824" stroke="#95e600" stroke-width="2"/>
        <rect x="34" y="38" width="140" height="26" rx="4" fill="#0c2d48" stroke="#38bdf8" stroke-width="1.2"/>
        <text x="104" y="54" text-anchor="middle" fill="#7dd3fc" font-size="9" font-family="monospace" font-weight="700">4U: 2× XEON 8570 + 32 DDR5</text>
        <rect x="34" y="70" width="140" height="44" rx="4" fill="#142b16" stroke="#95e600" stroke-width="1.3"/>
        ${[0,1,2,3].map(i=>`<rect x="${42+i*32}" y="76" width="26" height="14" rx="2" fill="#d97706"/><rect x="${42+i*32}" y="94" width="26" height="14" rx="2" fill="#d97706"/>`).join('')}
        <text x="200" y="42" fill="#95e600" font-size="11" font-family="monospace" font-weight="800">HGX B200 8卡风冷底座</text>
        <text x="200" y="61" fill="#cbd5e1" font-size="9.5" font-family="monospace">8× B200 (180GB · 1000W/卡)</text>
        <text x="200" y="78" fill="#f97316" font-size="9.5" font-family="monospace">2× NVSwitch 5 · 14.4 TB/s 双向</text>
        <text x="200" y="95" fill="#00f5d4" font-size="9.5" font-family="monospace">8× CX-7 400G + 2× BF-3 400G</text>
        <text x="200" y="114" fill="#fbbf24" font-size="9.5" font-family="monospace">5× 双转子风扇 · 6× 3.3kW (5+1)</text>
      </svg>`
  },
  {
    id: 'cm384',
    href: './cloudmatrix-384.html',
    accent: '#e11d48',
    vendor: 'HUAWEI',
    tags: ['huawei', 'superpod'],
    badgeLeft: 'HUAWEI ATLAS 900 A3 SUPERPOD',
    badgeRight: '16柜 384卡全光超节点',
    title: '华为 CloudMatrix 384',
    subtitle: '12 液冷计算柜 + 4 风冷 UB 总线柜 · 384× 昇腾 910C + 192× 鲲鹏 920',
    kpis: [
      { k: 'BF16/FP16 稠密', v: '~300–307.2 PFLOPS' },
      { k: '整套 HBM 显存池', v: '49.2 TB (~1.2 PB/s)' },
      { k: '全光灵衢 UB 规模', v: '6,912× 400G LPO' },
      { k: '供电与混合散热', v: '~559 kW · 12液+4风' }
    ],
    oneLiner: '国产算力「以系统换单芯、以光代铜」的里程碑：用 6,912 颗去 DSP 硅光模块打破铜缆 2 米魔咒，以 384 卡全光内存池实现总算力与显存容量系统级反超。',
    views: ['16柜超节点全景', '单计算柜 (32×910C)', '8卡 910C 爆炸图', 'UB 全光交换柜'],
    cta: '进入 CloudMatrix 384 3D 交互实验室 →',
    svg: `
      <svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="26" y="20" width="368" height="14" rx="4" fill="#0d2a30" stroke="#00f5d4" stroke-width="1.4"/>
        <text x="210" y="30" text-anchor="middle" fill="#00f5d4" font-size="8.5" font-family="monospace" font-weight="800">6,912× 400G OSFP LPO 全光灵衢 UB 桥架 (392单/784双 GB/s/卡)</text>
        ${[0,1,2,3,4,5].map(i=>`<rect x="${28+i*20}" y="44" width="16" height="72" rx="2" fill="#3a1020" stroke="#e11d48" stroke-width="1"/>`).join('')}
        ${[0,1,2,3].map(i=>`<rect x="${156+i*27}" y="40" width="22" height="76" rx="2.5" fill="#431c08" stroke="#f97316" stroke-width="1.4"/>`).join('')}
        ${[0,1,2,3,4,5].map(i=>`<rect x="${272+i*20}" y="44" width="16" height="72" rx="2" fill="#3a1020" stroke="#e11d48" stroke-width="1"/>`).join('')}
        <text x="88" y="132" text-anchor="middle" fill="#fb7185" font-size="9" font-family="monospace" font-weight="700">左 6 液冷计算柜</text>
        <text x="210" y="132" text-anchor="middle" fill="#fb923c" font-size="9" font-family="monospace" font-weight="700">中 4 风冷 UB 柜</text>
        <text x="332" y="132" text-anchor="middle" fill="#fb7185" font-size="9" font-family="monospace" font-weight="700">右 6 液冷计算柜</text>
      </svg>`
  },
  {
    id: 'a950dt',
    href: './ascend-950dt.html',
    accent: '#f97316',
    vendor: 'HUAWEI',
    tags: ['huawei', 'server8'],
    badgeLeft: 'HUAWEI ATLAS 650E / 850E',
    badgeRight: '14U VCE 纯风冷 8卡旗舰',
    title: '华为 昇腾 950DT (8卡)',
    subtitle: '8× 昇腾 950DT (达芬奇 v3) + 2× 鲲鹏 950 (192核) · 灵衢 UB 2.0',
    kpis: [
      { k: 'MXFP4 / FP8 (8卡)', v: '14.3 PF / 7.35 PF' },
      { k: 'HBM 显存与带宽', v: '768GB–1.15TB · 4TB/s/卡' },
      { k: '板载 UB 2.0 互联', v: '13.4 TB/s 双向全互联' },
      { k: '双机无交换 & 散热', v: '0 交换机连 16卡 · 14U风冷' }
    ],
    oneLiner: '专为标准风冷政企/金融机房打造的国产新一代 8 卡王者：14U VCE 相变纯风冷免改水路，4.0 TB/s/卡高带宽攻克 Decode，更支持双机直连 16 卡零交换机！',
    views: ['14U 风冷整机', '8卡 950DT 主板', '鲲鹏 950 & 供电', '双机 16卡无交换互联'],
    cta: '进入 昇腾 950DT 3D 交互实验室 →',
    svg: `
      <svg viewBox="0 0 420 150" xmlns="http://www.w3.org/2000/svg">
        <rect x="24" y="18" width="156" height="114" rx="8" fill="#181f2c" stroke="#f97316" stroke-width="2"/>
        <rect x="34" y="27" width="136" height="28" rx="4" fill="#1e1233" stroke="#a855f7" stroke-width="1.2"/>
        <text x="102" y="44" text-anchor="middle" fill="#d8b4fe" font-size="8.8" font-family="monospace" font-weight="700">4U: 2× 鲲鹏 950 (192核)</text>
        <rect x="34" y="61" width="136" height="62" rx="4" fill="#2a1508" stroke="#f97316" stroke-width="1.3"/>
        ${[0,1,2,3].map(i=>`<rect x="${42+i*31}" y="68" width="24" height="22" rx="2" fill="#ea580c"/><rect x="${42+i*31}" y="94" width="24" height="22" rx="2" fill="#ea580c"/>`).join('')}
        <text x="196" y="38" fill="#fb923c" font-size="11" font-family="monospace" font-weight="800">14U VCE 相变纯风冷</text>
        <text x="196" y="57" fill="#cbd5e1" font-size="9.5" font-family="monospace">8× 950DT · 4.0 TB/s/卡 (HiZQ 2.0)</text>
        <text x="196" y="75" fill="#00f5d4" font-size="9.5" font-family="monospace">UB 2.0 Full-Mesh · 13.4 TB/s 双向</text>
        <text x="196" y="93" fill="#38bdf8" font-size="9.5" font-family="monospace">双机无交换直连 16 卡 + 8× 400G</text>
        <text x="196" y="112" fill="#fbbf24" font-size="9.5" font-family="monospace">14.5–15.6 kW · 6× 3.0kW AC/HVDC</text>
      </svg>`
  }
];

const BENCHMARKS = [
  {
    id: 'hbm',
    label: 'HBM 统一显存池 (TB)',
    insight: '💡 架构洞察：华为 CloudMatrix 384 通过 16 柜全光超节点堆出 <strong>49.2 TB</strong> 统一 HBM 显存池（是 GB300 NVL72 的 2.37 倍）；而在标准单机 8 卡领域，DGX B200 (1.44 TB) 与昇腾 950DT 满血架构 (1.15 TB / 实机 0.77 TB) 让企业无需液冷即可装下千亿大模型。',
    items: [
      { name: '华为 CloudMatrix 384 (384× 910C)', val: 49.2, text: '49.2 TB (49,152 GB · 1.2 PB/s)', color: '#e11d48', note: '384 卡全光灵衢 UB 统一内存池' },
      { name: 'NVIDIA GB300 NVL72 (72× B300)', val: 20.7, text: '20.7 TB (+ 17.3 TB Grace LPDDR5X)', color: '#76b900', note: '单机柜最高显存密度 (576 TB/s 聚合带宽)' },
      { name: 'NVIDIA DGX B200 (8× B200)', val: 1.44, text: '1.44 TB (1,440 GB · 64 TB/s)', color: '#95e600', note: '10U 纯风冷 8 卡单机旗舰' },
      { name: '华为 昇腾 950DT 8卡 (Atlas 650E)', val: 1.15, text: '0.77 TB (650E 实机) / 1.15 TB (HiZQ 2.0 满血)', color: '#f97316', note: '双机无交换直连 16 卡可达 1.54 TB / 2.3 TB!' }
    ]
  },
  {
    id: 'bf16',
    label: 'BF16 / FP16 稠密算力 (PF)',
    insight: '💡 架构洞察：在主流高精度训练 BF16/FP16 稠密算力上，CloudMatrix 384 以 384 卡规模实现 ~300–307 PF 反超单柜 GB300 (180 PF)；而在低精度 FP4 推理维度，NVIDIA Blackwell (GB300 1.44 EF / B200 144 PF) 与新一代昇腾 950DT (原生 MXFP4 14.3–16 PF) 则是新一代大模型推理的绝对核心！',
    items: [
      { name: '华为 CloudMatrix 384 (384× 910C)', val: 307.2, text: '~300–307.2 PFLOPS 稠密', color: '#e11d48', note: '约 1.67× GB300 NVL72 · 以系统规模弥补单芯制程差' },
      { name: 'NVIDIA GB300 NVL72 (72× B300)', val: 180, text: '180 PF 稠密 (360 PF 稀疏 · FP4 1.44 EF)', color: '#76b900', note: '单柜 48U 极致密度 + 原生 FP4 Tensor Core' },
      { name: 'NVIDIA DGX B200 (8× B200)', val: 18, text: '18 PF 稠密 (36 PF 稀疏 · FP4 144 PF)', color: '#95e600', note: '8 卡标杆 · 单卡 2.25 PF BF16 / 18 PF FP4 稀疏' },
      { name: '华为 昇腾 950DT 8卡 (Atlas 650E)', val: 3.88, text: '3.40–3.88 PF BF16 (MXFP4 12.4–14.3 PF)', color: '#f97316', note: '新一代达芬奇 v3 主攻原生 MXFP4 / FP8 / HiF8 推理效率' }
    ]
  },
  {
    id: 'domain',
    label: '单 Scale-Up 互联域卡数',
    insight: '💡 架构洞察：铜缆在 200G SerDes 下传输距离约 2 米，因此 NVIDIA GB300 将极限压榨到「单柜 72 卡铜背板」；华为 CloudMatrix 384 全面转向 400G LPO 全光互联，把单域一举推至 384 卡；而在风冷 8 卡市场，Atlas 650E 靠外部 UB 2.0 线缆实现「零交换机双机 16 卡」！',
    items: [
      { name: '华为 CloudMatrix 384', val: 384, text: '384 颗 NPU (跨 16 柜全光 UB)', color: '#e11d48', note: '6,912× 400G LPO 硅光 · 突破铜缆距离极限' },
      { name: 'NVIDIA GB300 NVL72', val: 72, text: '72 颗 GPU (单柜 48U 无源铜缆)', color: '#76b900', note: '5,184 根铜缆 · 零光电转换延迟 · 单卡 1,800 GB/s 双向' },
      { name: '华为 昇腾 950DT (双机直连模式)', val: 16, text: '单机 8 卡 → 双机无交换直连 16 卡', color: '#f97316', note: 'Atlas 850E 配 LingQu 550 Box 还可风冷扩至 32/64/96+ 卡' },
      { name: 'NVIDIA DGX B200', val: 8, text: '8 颗 GPU (板载 2× NVSwitch 5)', color: '#95e600', note: '单机 14.4 TB/s 双向 · 跨机走 8× 400G CX-7 Scale-Out' }
    ]
  },
  {
    id: 'power',
    label: '整系统最大功耗 (kW)',
    insight: '💡 架构洞察：单柜功耗密度决定机房门槛！GB300 NVL72 单柜高达 132–142 kW，必须配顶级新建液冷 AI 工厂；CloudMatrix 384 总功耗虽达 ~559 kW，但分摊到 16 个柜后单计算柜仅 ~42 kW；而 DGX B200 (~14.3 kW) 与 Atlas 650E (14.5–15.6 kW) 可直接上电存量风冷机房！',
    items: [
      { name: '华为 CloudMatrix 384 (16 柜合计)', val: 559, text: '~559 kW 总功耗 (但单计算柜仅 ~42 kW!)', color: '#e11d48', note: '12 计算柜液冷 + 4 总线柜纯风冷 · 380V 三相' },
      { name: 'NVIDIA GB300 NVL72 (单 48U 机柜)', val: 142, text: '132–142 kW / 柜 (峰值 155 kW)', color: '#76b900', note: '90% 芯片直触液冷 + 10% 风冷 · 极高单柜密度' },
      { name: '华为 昇腾 950DT 8卡 (14U Atlas 650E)', val: 15.6, text: '14.5–15.6 kW (6× 3.0kW 5+1 AC/HVDC)', color: '#f97316', note: '14U VCE 相变纯风冷 · 零液冷改造' },
      { name: 'NVIDIA DGX B200 (10U)', val: 14.3, text: '~14.3 kW (6× 3.3kW 5+1 AC)', color: '#95e600', note: '10U 纯风冷 · 5× 双转子热插拔风扇' }
    ]
  }
];

const LEARNING_PATH = [
  {
    step: 'STEP 01 · 夯实基础',
    color: '#95e600',
    title: 'NVIDIA DGX B200 (10U 8卡)',
    desc: '先从最经典的 8 卡服务器学起：搞懂 CPU、DDR5、PCIe Gen5、8 卡 GPU、NVSwitch 交换芯片和 400G 网卡是怎么分工协作的。',
    href: './dgx-b200.html',
    btn: '1. 先拆 DGX B200 →'
  },
  {
    step: 'STEP 02 · 国产风冷演进',
    color: '#f97316',
    title: '华为 昇腾 950DT (14U 8卡)',
    desc: '横向对比国产新一代 8 卡风冷旗舰：看懂 14U VCE 相变散热、4.0 TB/s 朱雀 HBM、950DT vs 950PR 分工以及双机 16 卡无交换直连！',
    href: './ascend-950dt.html',
    btn: '2. 再看昇腾 950DT →'
  },
  {
    step: 'STEP 03 · 液冷机柜极限',
    color: '#76b900',
    title: 'NVIDIA GB300 NVL72 (48U)',
    desc: '步入超节点世界：体验把 72 颗 GPU 与 36 颗 Grace CPU 用 5,184 根无源铜缆和 140 kW 全液冷塞进单一机柜的终极工程美学。',
    href: './gb300.html',
    btn: '3. 钻研 GB300 NVL72 →'
  },
  {
    step: 'STEP 04 · 全光破局范式',
    color: '#e11d48',
    title: '华为 CloudMatrix 384 (16柜)',
    desc: '站上系统级视角：理解 6,912 颗 400G LPO 硅光如何打破铜缆 2 米物理上限，用 16 柜 384 卡全光架构实现 49.2 TB 全局内存池！',
    href: './cloudmatrix-384.html',
    btn: '4. 俯瞰 CloudMatrix 384 →'
  }
];

// 1. Render 4 Platform Cards
const cardsEl = document.getElementById('platforms');
cardsEl.innerHTML = PLATFORM_CARDS.map((p) => `
  <article class="plat-card" data-tags="${p.tags.join(',')}" style="--card-accent:${p.accent}">
    <div class="card-visual">
      <div class="card-badges">
        <span class="c-badge">${p.badgeLeft}</span>
        <span class="c-badge sub">${p.badgeRight}</span>
      </div>
      ${p.svg}
    </div>
    <div class="card-body">
      <div class="card-title-row">
        <div>
          <h2>${p.title}</h2>
          <div class="card-sub">${p.subtitle}</div>
        </div>
      </div>
      <div class="card-kpi-grid">
        ${p.kpis.map((k) => `<div class="ckpi"><div class="ckpi-k">${k.k}</div><div class="ckpi-v">${k.v}</div></div>`).join('')}
      </div>
      <div class="card-one-liner">${p.oneLiner}</div>
      <div class="card-views-row">
        ${p.views.map((v) => `<span class="view-chip">✦ ${v}</span>`).join('')}
      </div>
      <a class="card-cta" href="${p.href}">${p.cta}</a>
    </div>
  </article>
`).join('');

// Platform Filter Buttons
document.querySelectorAll('#platform-filters .filter-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#platform-filters .filter-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.plat-card').forEach((card) => {
      const tags = (card.dataset.tags || '').split(',');
      card.classList.toggle('hidden-card', f !== 'all' && !tags.includes(f));
    });
  });
});

// 2. Render Visual Benchmark Bars
const benchTabsEl = document.getElementById('bench-tabs');
const benchStageEl = document.getElementById('bench-stage');
let activeBench = BENCHMARKS[0].id;

function renderBench() {
  benchTabsEl.innerHTML = BENCHMARKS.map((b) => `
    <button class="btab-btn${b.id === activeBench ? ' active' : ''}" data-bid="${b.id}">${b.label}</button>
  `).join('');
  benchTabsEl.querySelectorAll('.btab-btn').forEach((b) => {
    b.addEventListener('click', () => { activeBench = b.dataset.bid; renderBench(); });
  });

  const cur = BENCHMARKS.find((b) => b.id === activeBench) || BENCHMARKS[0];
  const maxVal = Math.max(...cur.items.map((i) => i.val));
  benchStageEl.innerHTML = `
    <div class="bench-bars">
      ${cur.items.map((it) => {
        const pct = Math.max(4, Math.round((it.val / maxVal) * 100));
        return `
          <div class="bbar-row">
            <div class="bbar-head">
              <span class="bbar-name">${it.name}</span>
              <span class="bbar-val" style="color:${it.color}">${it.text}</span>
            </div>
            <div class="bbar-track"><div class="bbar-fill" style="width:${pct}%;background:${it.color}"></div></div>
            <div class="bbar-note">${it.note}</div>
          </div>`;
      }).join('')}
    </div>
    <div class="bench-insight">${cur.insight}</div>
  `;
}
renderBench();

// 3. Render 17-Row Comparison Matrix with Category Filter
const ROW_CATS = [
  'infra', 'infra', 'compute', 'compute', 'compute', 'compute', 'compute',
  'interconnect', 'interconnect', 'interconnect', 'interconnect', 'interconnect', 'interconnect', 'interconnect',
  'infra', 'infra', 'infra'
];
const COL_META = [
  null,
  { href: './gb300.html', color: '#76b900' },
  { href: './dgx-b200.html', color: '#95e600' },
  { href: './cloudmatrix-384.html', color: '#e11d48' },
  { href: './ascend-950dt.html', color: '#f97316' }
];
const matrixWrap = document.getElementById('matrix-table-wrap');
let activeMcat = 'all';

function renderMatrix() {
  const rows = FOUR_SYSTEM_COMPARE.rows.filter((_, idx) => activeMcat === 'all' || ROW_CATS[idx] === activeMcat);
  matrixWrap.innerHTML = `
    <table class="matrix-table">
      <thead>
        <tr>
          ${FOUR_SYSTEM_COMPARE.headers.map((h, i) => {
            const m = COL_META[i];
            if (!m) return `<th>${h}</th>`;
            return `<th><a href="${m.href}" title="点击进入 ${h} 3D 实验室"><span class="th-dot" style="background:${m.color}"></span>${h} ↗</a></th>`;
          }).join('')}
        </tr>
      </thead>
      <tbody>
        ${rows.map((r) => `
          <tr>
            <td class="m-key">${r[0]}</td>
            <td class="m-val">${r[1]}</td>
            <td class="m-val">${r[2]}</td>
            <td class="m-val">${r[3]}</td>
            <td class="m-val">${r[4]}</td>
          </tr>`).join('')}
      </tbody>
    </table>`;
}
renderMatrix();

document.querySelectorAll('#matrix-filters .mf-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('#matrix-filters .mf-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    activeMcat = btn.dataset.mcat;
    renderMatrix();
  });
});

// 4. Render Recommended Learning Path
document.getElementById('path-grid').innerHTML = LEARNING_PATH.map((s) => `
  <div class="path-card">
    <div class="path-step" style="color:${s.color}">${s.step}</div>
    <h3>${s.title}</h3>
    <p>${s.desc}</p>
    <a class="path-go" style="color:${s.color}" href="${s.href}">${s.btn}</a>
  </div>
`).join('');
