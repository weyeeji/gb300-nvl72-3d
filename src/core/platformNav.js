// Shared 4-Platform Switcher & Official Cross-Comparison Dataset
// Allows seamless navigation across:
//   1. Portal Home (index.html)
//   2. NVIDIA GB300 NVL72 (gb300.html — untouched!)
//   3. NVIDIA DGX B200 10U 8-GPU (dgx-b200.html)
//   4. Huawei CloudMatrix 384 / Atlas 900 A3 SuperPoD (cloudmatrix-384.html)
//   5. Huawei Atlas 650E / 850E — Ascend 950DT 14U 8-Card (ascend-950dt.html)

export const PLATFORMS = [
  { id: 'home', label: '🏠 首页', short: '平台总览', href: './index.html', accent: '#38bdf8' },
  { id: 'gb300', label: 'GB300 NVL72', short: '72卡液冷机柜', href: './gb300.html', accent: '#76b900' },
  { id: 'b200', label: 'DGX B200', short: '10U 8卡风冷', href: './dgx-b200.html', accent: '#95e600' },
  { id: 'cm384', label: 'CloudMatrix 384', short: '16柜 384卡超节点', href: './cloudmatrix-384.html', accent: '#e11d48' },
  { id: 'a950dt', label: '昇腾 950DT (8卡)', short: '14U 8卡风冷', href: './ascend-950dt.html', accent: '#f97316' }
];

export function mountPlatformSwitcher(activeId) {
  const brandEl = document.querySelector('.brand-block');
  if (!brandEl) return;

  const wrap = document.createElement('div');
  wrap.className = 'plat-switcher';

  const cur = PLATFORMS.find((p) => p.id === activeId) || PLATFORMS[0];
  wrap.innerHTML = `
    <a class="plat-home-pill" href="./index.html" title="返回 4 大 AI 硬件平台对比首页">🏠 首页</a>
    <div class="plat-dropdown">
      <button class="plat-drop-btn" type="button" title="切换其他 AI 服务器/机柜 3D 模型">
        <span class="plat-dot" style="background:${cur.accent}"></span>
        <span>切换平台</span>
        <span class="plat-caret">▾</span>
      </button>
      <div class="plat-menu">
        ${PLATFORMS.map((p) => `
          <a class="plat-menu-item${p.id === activeId ? ' active' : ''}" href="${p.href}">
            <span class="plat-dot" style="background:${p.accent}"></span>
            <div>
              <div class="pm-name">${p.label}</div>
              <div class="pm-sub">${p.short}</div>
            </div>
          </a>`).join('')}
      </div>
    </div>
  `;
  brandEl.parentElement.insertBefore(wrap, brandEl);
}

// 100% Audited 4-System Cross Comparison Table (Shared across Portal & All 3 New Studios)
export const FOUR_SYSTEM_COMPARE = {
  headers: ['对比维度', 'NVIDIA GB300 NVL72', 'NVIDIA DGX B200', '华为 CloudMatrix 384', '华为 昇腾 950DT (Atlas 650E)'],
  rows: [
    ['产品定位', '48U 机柜级液冷超节点', '10U 标准 8 卡风冷机皇', '16 柜全光 384 卡超节点', '14U 通用机房 8 卡风冷主力'],
    ['物理形态', '1× 48U 机柜 (2495×600×1068mm)', '10U 机架 (444×482×897mm · 142kg)', '12 计算柜 + 4 总线柜 (47U)', '14U 抽屉式风冷机箱'],
    ['AI 加速器配置', '72× Blackwell Ultra B300', '8× Blackwell B200 (SXM6)', '384× 昇腾 910C (双芯)', '8× 昇腾 950DT (达芬奇 v3)'],
    ['主机 CPU 配置', '36× Grace (2,592 Arm 核)', '2× Intel Xeon 8570 (112 核)', '192× 鲲鹏 920', '2× 鲲鹏 950 (最高 192 核)'],
    ['FP4 / MXFP4 算力', '1.08 稠 / 1.44 稀 EF', '72 稠 / 144 稀 PF', '不原生主打 FP4 (主攻 BF16/INT8)', '12.4–14.3 PF (芯片标称 16 PF)'],
    ['FP8 / HiF8 算力', '360 稠 / 720 稀 PF', '36 稠 / 72 稀 PF', '— (以 BF16/FP16 为主)', '6.43–7.35 PF (芯片标称 8 PF)'],
    ['BF16 / FP16 稠密', '180 PFLOPS (稀疏 360)', '18 PFLOPS (稀疏 36)', '~300–307.2 PFLOPS 稠密', '3.40–3.88 PFLOPS 稠密'],
    ['单卡显存容量', '288 GB HBM3e', '180 GB HBM3e', '128 GB HBM', '96GB (实机) / 144GB HiZQ 2.0'],
    ['整系统总显存', '20.7 TB HBM3e (+17.3TB CPU)', '1,440 GB (1.44 TB) HBM3e', '49.2 TB HBM (全局池化)', '768 GB (96GB版) / 1.15 TB'],
    ['单卡显存带宽', '8.0 TB/s (整柜 576 TB/s)', '8.0 TB/s (整机 64 TB/s)', '3.2 TB/s (整套 ~1.2 PB/s)', '4.0 TB/s (整机 32 TB/s)'],
    ['Scale-Up 互联协议', 'NVLink 5 无源铜缆背板', 'NVLink 5 底板 (2× NVSwitch)', '全光 UnifiedBus (灵衢 UB)', 'UnifiedBus 2.0 (灵衢 2.0)'],
    ['单卡 Scale-Up 带宽', '900单 / 1,800双 GB/s', '900单 / 1,800双 GB/s', '392单 / 784双 GB/s (D2D)', '840单 / 1,680双 GB/s (芯片上限2TB/s)'],
    ['单域总互联带宽', '65单 / 130双 TB/s (72卡)', '7.2单 / 14.4双 TB/s (8卡)', '全光 384 卡统一内存语义域', '13.4 TB/s (支持双机 16 卡无交换)'],
    ['跨机网络 Scale-Out', '72× CX-8 (800G/卡) + 18× BF3', '8× CX-7 (400G/卡) + 2× BF3', '6,912× 400G LPO 硅光模块', '8× 400G UBoE / RoCE'],
    ['整系统最大功耗', '132–142 kW (峰值 155 kW)', '~14.3 kW (6× 3.3kW 5+1)', '~559 kW (380V 三相供电)', '14.5–15.6 kW (6× 3.0kW 5+1)'],
    ['散热架构', '90% 直触液冷 + 10% 风冷', '全风冷 (5× 双转子热插拔风扇)', '12 计算柜液冷 + 4 总线柜风冷', '14U VCE 相变纯风冷 (免液冷改造)'],
    ['典型适用场景', '万亿大模型推理/训练 AI 工厂', '企业级标准机房旗舰训推节点', '超大规模国产全栈千亿/万亿集群', '政企/金融标准风冷机房大模型训推']
  ]
};
