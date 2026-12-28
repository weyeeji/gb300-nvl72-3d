import * as THREE from 'three';

// =============================================================================
// 1. 3D INTERCONNECT BANDWIDTH TOPOLOGY OVERLAY DEFINITIONS (PER MODE)
// Each entry draws a 3D curved arc + animated packets + floating bandwidth pill
// Coordinates dynamically interpolate with explode slider (0..1)
// =============================================================================
export const BANDWIDTH_LINKS = {
  rack: [
    {
      id: 'bw_rack_nvlink',
      title: 'GPU ↔ NVSwitch (柜内 Scale-Up)',
      value: '130 TB/s 双向',
      sub: '单向 65 TB/s · 单卡 900单/1800双 GB/s (5,184铜缆)',
      color: '#95e600',
      from: new THREE.Vector3(0.05, 1.80, -0.46),
      fromOff: new THREE.Vector3(0, 0.08, -0.68),
      to: new THREE.Vector3(0.05, 1.28, -0.46),
      toOff: new THREE.Vector3(0, 0, -0.68),
      arcVec: new THREE.Vector3(0.28, 0, -0.35)
    },
    {
      id: 'bw_rack_scaleout',
      title: 'ConnectX-8 跨柜出口 (72× 800G)',
      value: '57.6 Tb/s 单向',
      sub: '单向 7.2 TB/s · 双向 115.2 Tb/s (14.4 TB/s)',
      color: '#38bdf8',
      from: new THREE.Vector3(0.14, 1.88, 0.54),
      fromOff: new THREE.Vector3(0, 0.08, 0.45),
      to: new THREE.Vector3(0.14, 1.02, 0.54),
      toOff: new THREE.Vector3(0, -0.08, 0.45),
      arcVec: new THREE.Vector3(0.45, 0, 0.32)
    },
    {
      id: 'bw_rack_hbm',
      title: '整柜 HBM3e + LPDDR5X 内存带宽',
      value: '576 TB/s HBM3e',
      sub: '72× 8 TB/s + 36× 384 GB/s (13.8 TB/s CPU内存)',
      color: '#00f5d4',
      from: new THREE.Vector3(-0.18, 1.88, 0.52),
      fromOff: new THREE.Vector3(0, 0.1, 0.48),
      to: new THREE.Vector3(-0.18, 1.56, 0.52),
      toOff: new THREE.Vector3(0, 0.04, 0.48),
      arcVec: new THREE.Vector3(-0.42, 0.08, 0.25)
    },
    {
      id: 'bw_rack_power',
      title: '50V DC 直流母排 (上下分区各1400A)',
      value: '142 kW / 2800A',
      sub: '8× 33kW 电源框 (峰值 155kW · 效率 >97.5%)',
      color: '#f59e0b',
      from: new THREE.Vector3(0, 2.15, -0.39),
      fromOff: new THREE.Vector3(0, 0.16, -0.34),
      to: new THREE.Vector3(0, 0.72, -0.39),
      toOff: new THREE.Vector3(0, -0.16, -0.34),
      arcVec: new THREE.Vector3(-0.35, 0, -0.25)
    },
    {
      id: 'bw_rack_cooling',
      title: '红蓝液冷分水器换热回路',
      value: '~128 kW DLC',
      sub: '90% 液冷 · 25–45°C 进液 · 59–177 LPM 流量',
      color: '#f43f5e',
      from: new THREE.Vector3(-0.265, 0.35, -0.46),
      fromOff: new THREE.Vector3(-0.38, 0, -0.22),
      to: new THREE.Vector3(0.265, 0.35, -0.46),
      toOff: new THREE.Vector3(0.38, 0, -0.22),
      arcVec: new THREE.Vector3(0, -0.18, -0.48)
    }
  ],

  compute: [
    {
      id: 'bw_c_die2die',
      title: 'B300 双硅片直连 (Die ↔ Die)',
      value: '10 TB/s 双向',
      sub: '单向 5 TB/s · NV-HBI CoWoS-L 硅桥',
      color: '#facc15',
      from: new THREE.Vector3(0.28, 0.02, -0.46),
      fromOff: new THREE.Vector3(0, 0.08, 0),
      to: new THREE.Vector3(0.41, 0.02, -0.46),
      toOff: new THREE.Vector3(0, 0.08, 0),
      arcVec: new THREE.Vector3(0.18, 0.28, -0.12)
    },
    {
      id: 'bw_c_hbm',
      title: 'B300 ↔ 8× HBM3e 显存',
      value: '8 TB/s 聚合',
      sub: '288 GB 12-Hi HBM3e / GPU (托盘 32 TB/s)',
      color: '#00f5d4',
      from: new THREE.Vector3(0.35, 0.02, -0.04),
      fromOff: new THREE.Vector3(0, 0.08, 0),
      to: new THREE.Vector3(0.46, 0.02, 0.06),
      toOff: new THREE.Vector3(0, 0.08, 0),
      arcVec: new THREE.Vector3(0.32, 0.20, 0.06)
    },
    {
      id: 'bw_c_c2c',
      title: 'Grace CPU 1 ↔ B300 GPU 0 / 1',
      value: '450 GB/s ×2 双向',
      sub: '单卡 225单/450双 · 单CPU合计 450单/900双 GB/s',
      color: '#95e600',
      from: new THREE.Vector3(-0.345, 0.03, 0.36),
      fromOff: new THREE.Vector3(0, 0.08, 0.06),
      to: new THREE.Vector3(-0.345, 0.03, -0.04),
      toOff: new THREE.Vector3(0, 0.08, 0),
      arcVec: new THREE.Vector3(-0.28, 0.26, 0)
    },
    {
      id: 'bw_c_cpu2cpu',
      title: 'Grace CPU 1 ↔ Grace CPU 2',
      value: '统一内存一致性域',
      sub: 'NVL72 经 NVLink 域寻址 (NVL4 直连型为 300 GB/s 双)',
      color: '#38bdf8',
      from: new THREE.Vector3(-0.345, 0.03, 0.36),
      fromOff: new THREE.Vector3(0, 0.08, 0.06),
      to: new THREE.Vector3(0.345, 0.03, 0.36),
      toOff: new THREE.Vector3(0, 0.08, 0.06),
      arcVec: new THREE.Vector3(0, 0.34, 0.05)
    },
    {
      id: 'bw_c_lpddr',
      title: 'Grace CPU ↔ 480GB LPDDR5X',
      value: '384 GB/s 聚合',
      sub: '480GB高密版 384GB/s (120/240GB版 512GB/s)',
      color: '#a855f7',
      from: new THREE.Vector3(0.345, 0.03, 0.36),
      fromOff: new THREE.Vector3(0, 0.08, 0.06),
      to: new THREE.Vector3(0.46, 0.02, 0.54),
      toOff: new THREE.Vector3(0, 0.08, 0.06),
      arcVec: new THREE.Vector3(0.46, 0.12, 0.18)
    },
    {
      id: 'bw_c_nvlink5',
      title: 'B300 ↔ NVSwitch 5 交换背板',
      value: '1,800 GB/s 双向',
      sub: '单向 900 GB/s · 托盘4卡 3.6单/7.2双 TB/s',
      color: '#f97316',
      from: new THREE.Vector3(-0.345, 0.03, -0.46),
      fromOff: new THREE.Vector3(0, 0.08, 0),
      to: new THREE.Vector3(-0.34, 0.02, -1.06),
      toOff: new THREE.Vector3(0, 0, -0.45),
      arcVec: new THREE.Vector3(-0.22, 0.24, -0.1)
    },
    {
      id: 'bw_c_cx8',
      title: 'B300 ↔ ConnectX-8 跨机口',
      value: '800 Gb/s 单向',
      sub: '单向 100 GB/s · 双向 1.6 Tb/s (200 GB/s)',
      color: '#38bdf8',
      from: new THREE.Vector3(0.345, 0.03, 0.36),
      fromOff: new THREE.Vector3(0, 0.08, 0.06),
      to: new THREE.Vector3(0.48, 0.04, 0.84),
      toOff: new THREE.Vector3(0, 0.18, 0.38),
      arcVec: new THREE.Vector3(0.24, 0.26, 0.05)
    },
    {
      id: 'bw_c_bf3',
      title: 'BlueField-3 DPU (双口 400G)',
      value: '400 Gb/s×2 单向',
      sub: '单口 50单/100双 GB/s · 对接存储与前端网',
      color: '#ec4899',
      from: new THREE.Vector3(0, 0.02, 0.78),
      fromOff: new THREE.Vector3(0, -0.08, 0.56),
      to: new THREE.Vector3(-0.08, 0.0, 1.04),
      toOff: new THREE.Vector3(0, -0.08, 0.56),
      arcVec: new THREE.Vector3(0.05, 0.16, 0.28)
    }
  ],

  dual: [
    {
      id: 'bw_d_scaleout',
      title: '跨机柜计算网 (柜1 ↔ Q3400/Q3200 ↔ 柜2)',
      value: '57.6单 / 115.2双 Tb/s',
      sub: '72根Y型线或144根MPO (单向7.2TB/s · 双向14.4TB/s)',
      color: '#00f5d4',
      from: new THREE.Vector3(-1.32, 2.68, 0.45),
      fromOff: new THREE.Vector3(0, 0.46, 0.22),
      to: new THREE.Vector3(1.32, 2.68, 0.45),
      toOff: new THREE.Vector3(0, 0.46, 0.22),
      arcVec: new THREE.Vector3(0, 0.42, 0.28)
    },
    {
      id: 'bw_d_r1_nvlink',
      title: '机柜 #1 内部 GPU ↔ GPU (Scale-Up)',
      value: '130 TB/s 双向',
      sub: '单向 65 TB/s · 单卡 900单/1800双 GB/s',
      color: '#95e600',
      from: new THREE.Vector3(-1.38, 1.95, 0.55),
      fromOff: new THREE.Vector3(-0.38, 0, 0),
      to: new THREE.Vector3(-1.38, 0.95, 0.55),
      toOff: new THREE.Vector3(-0.38, 0, 0),
      arcVec: new THREE.Vector3(-0.55, 0, 0.35)
    },
    {
      id: 'bw_d_r2_nvlink',
      title: '机柜 #2 内部 GPU ↔ GPU (Scale-Up)',
      value: '130 TB/s 双向',
      sub: '单向 65 TB/s · 单卡 900单/1800双 GB/s',
      color: '#95e600',
      from: new THREE.Vector3(1.38, 1.95, 0.55),
      fromOff: new THREE.Vector3(0.38, 0, 0),
      to: new THREE.Vector3(1.38, 0.95, 0.55),
      toOff: new THREE.Vector3(0.38, 0, 0),
      arcVec: new THREE.Vector3(0.45, 0, 0.35)
    },
    {
      id: 'bw_d_storage',
      title: 'BlueField-3 ↔ Spectrum-X 存储网',
      value: '28.8 Tb/s 单向',
      sub: '72× 400Gb/s (双柜36双口DPU · 单柜14.4Tb/s单向)',
      color: '#a855f7',
      from: new THREE.Vector3(-1.18, 1.32, 0.55),
      fromOff: new THREE.Vector3(0, 0.28, 0.36),
      to: new THREE.Vector3(0.0, 1.32, 0.55),
      toOff: new THREE.Vector3(0, 0, 0),
      arcVec: new THREE.Vector3(0, -0.18, 0.45)
    },
    {
      id: 'bw_d_cdu',
      title: 'In-Row CDU 液冷并联干管',
      value: '~255 kW DLC',
      sub: '600kW+ CDU · 双柜并联 (120–350 LPM)',
      color: '#f43f5e',
      from: new THREE.Vector3(2.42, 0.38, -0.82),
      fromOff: new THREE.Vector3(0.28, 0, -0.52),
      to: new THREE.Vector3(-1.38, 0.38, -0.82),
      toOff: new THREE.Vector3(0.28, 0, -0.52),
      arcVec: new THREE.Vector3(0, 0.42, -0.55)
    },
    {
      id: 'bw_d_power',
      title: '顶部 A+B 双路 415V 母线槽',
      value: '284 kW (峰 310kW)',
      sub: '双柜独立插接箱下电 · 415V 3-Phase',
      color: '#f59e0b',
      from: new THREE.Vector3(-1.38, 2.98, -0.24),
      fromOff: new THREE.Vector3(0, 0.65, -0.12),
      to: new THREE.Vector3(2.42, 2.98, -0.24),
      toOff: new THREE.Vector3(0, 0.65, -0.12),
      arcVec: new THREE.Vector3(0, 0.38, -0.18)
    }
  ],

  switch: [
    {
      id: 'bw_sw_asic',
      title: '双 NVSwitch 5 芯片聚合交换容量',
      value: '14.4 TB/s',
      sub: '单芯片 7.2 TB/s · 72× 200G 通道 · SHARP v4',
      color: '#95e600',
      from: new THREE.Vector3(-0.34, 0.04, -0.04),
      fromOff: new THREE.Vector3(0, 0.12, 0),
      to: new THREE.Vector3(0.34, 0.04, -0.04),
      toOff: new THREE.Vector3(0, 0.12, 0),
      arcVec: new THREE.Vector3(0, 0.28, 0.22)
    },
    {
      id: 'bw_sw_backplane',
      title: 'NVSwitch → 尾部盲插铜缆阵列',
      value: '14.4 TB/s 双向',
      sub: '9 托盘合共 130 TB/s 全机柜无阻塞交换',
      color: '#f97316',
      from: new THREE.Vector3(0.34, 0.04, -0.04),
      fromOff: new THREE.Vector3(0, 0.12, 0),
      to: new THREE.Vector3(0.25, 0.02, -0.98),
      toOff: new THREE.Vector3(0, 0, -0.45),
      arcVec: new THREE.Vector3(0.25, 0.24, -0.1)
    }
  ],

  cartridge: [
    {
      id: 'bw_cart_total',
      title: '5,184 根无源铜缆脊柱总带宽',
      value: '130 TB/s',
      sub: '200 Gbps PAM4 / 通道 · 相比光方案省电 ~20 kW',
      color: '#f97316',
      from: new THREE.Vector3(-0.32, 0.78, 0.06),
      fromOff: new THREE.Vector3(0, 0, 0),
      to: new THREE.Vector3(0.32, -0.78, 0.06),
      toOff: new THREE.Vector3(0, 0, 0),
      arcVec: new THREE.Vector3(0.55, 0, 0.35)
    }
  ],

  power: [
    {
      id: 'bw_pwr_shelf',
      title: '单框 6× 5.5kW 钛金 PSU 汇流',
      value: '33 kW / 660A',
      sub: '415V 3-Phase AC → 50V DC · 效率 >97.5%',
      color: '#f59e0b',
      from: new THREE.Vector3(-0.35, 0.04, 0.45),
      fromOff: new THREE.Vector3(0, 0.02, 0.5),
      to: new THREE.Vector3(0, 0.04, -0.85),
      toOff: new THREE.Vector3(0, 0, -0.52),
      arcVec: new THREE.Vector3(-0.35, 0.38, 0)
    }
  ],

  cooling: [
    {
      id: 'bw_cool_loop',
      title: '单柜直接液冷散热回路 (90% DLC)',
      value: '~128 kW 液冷',
      sub: '25–45°C 蓝管进 → 40–48°C 红管出 · 59–177 LPM',
      color: '#38bdf8',
      from: new THREE.Vector3(-0.62, 0.45, -0.25),
      fromOff: new THREE.Vector3(-0.38, 0.05, -0.18),
      to: new THREE.Vector3(0.62, 0.45, -0.25),
      toOff: new THREE.Vector3(0.38, 0.05, -0.18),
      arcVec: new THREE.Vector3(0, 0.55, 0.35)
    },
    {
      id: 'bw_cool_bbu',
      title: '超级电容 / BBU 瞬态削峰放电',
      value: '65 J/GPU (<1 ms)',
      sub: '整柜 ~4.68 kJ · 削减 ~30% 电网突发尖峰',
      color: '#a855f7',
      from: new THREE.Vector3(-0.35, 0.18, 0.55),
      fromOff: new THREE.Vector3(0, 0.08, 0.42),
      to: new THREE.Vector3(0.35, 0.18, 0.55),
      toOff: new THREE.Vector3(0, 0.08, 0.42),
      arcVec: new THREE.Vector3(0, 0.32, 0.35)
    }
  ]
};

// =============================================================================
// 2. OFFICIAL GB300 NVL72 FULL ENCYCLOPEDIA DATA (6 TABS)
// Verified against NVIDIA / HPE / Supermicro / Lenovo public datasheets
// =============================================================================
export const ENCYCLOPEDIA_TABS = [
  { id: 'compute', label: '⚡ 算力与 AI 性能' },
  { id: 'silicon', label: '❖ B300 & Grace 芯片' },
  { id: 'bandwidth', label: '⇄ 全域互联带宽' },
  { id: 'power', label: '🔋 供电与能耗拆解' },
  { id: 'thermal', label: '❄ 液冷与散热工程' },
  { id: 'compare', label: '⚖ GB200 vs GB300' }
];

export const ENCYCLOPEDIA_DATA = {
  compute: {
    intro: 'NVIDIA GB300 NVL72（Blackwell Ultra）专为万亿参数 MoE 大模型推理、Test-Time Scaling 深度思考与 Agentic AI 工厂设计，单机柜稀疏 FP4 算力突破 1.44 ExaFLOPS（百亿亿次），推理吞吐相比 Hopper 提升最高 50×。',
    highlights: [
      { k: '单柜 FP4 峰值 (稀疏)', v: '1.44 ExaFLOPS', sub: '1.08 ExaFLOPS 稠密' },
      { k: '单卡 B300 FP4', v: '20 PFLOPS', sub: '15 PFLOPS 稠密 (1.5× B200)' },
      { k: '双柜 144-GPU FP4', v: '2.88 ExaFLOPS', sub: '2.16 ExaFLOPS 稠密' },
      { k: '统一高速内存池', v: '~38 TB / 柜', sub: '20.7 TB HBM3e + 17.3 TB LPDDR5X' }
    ],
    tableHeaders: ['计算精度格式', '单卡 B300 GPU (稠密 / 稀疏)', '1U 托盘 4× GPU', '单柜 NVL72 (72× GPU)', '双柜集群 (144× GPU)'],
    tableRows: [
      ['FP4 Tensor Core', '15 / 20 PFLOPS', '60 / 80 PFLOPS', '1.08 / 1.44 ExaFLOPS', '2.16 / 2.88 ExaFLOPS'],
      ['FP8 / FP6 Tensor Core', '5 / 10 PFLOPS', '20 / 40 PFLOPS', '360 / 720 PFLOPS', '720 / 1,440 PFLOPS'],
      ['BF16 / FP16 Tensor Core', '2.5 / 5 PFLOPS', '10 / 20 PFLOPS', '180 / 360 PFLOPS', '360 / 720 PFLOPS'],
      ['TF32 Tensor Core', '1.25 / 2.5 PFLOPS', '5 / 10 PFLOPS', '90 / 180 PFLOPS', '180 / 360 PFLOPS'],
      ['FP32 (非 Tensor)', '83 TFLOPS', '332 TFLOPS', '~6.0 PFLOPS', '~12.0 PFLOPS'],
      ['FP64 / FP64 Tensor', '1.4 TFLOPS', '5.6 TFLOPS', '~100 TFLOPS', '~200 TFLOPS']
    ],
    notes: [
      '• Blackwell Ultra (B300) 相比 B200 将注意力机制（Attention Layer）推理吞吐翻倍（2×），并新增增强型微张量缩放（Micro-Tensor Scaling），大幅降低 FP4 量化精度损失。',
      '• 凭借单柜 20.7 TB HBM3e，DeepSeek-R1 671B、万亿级 MoE 模型的全量权重 + 超长上下文 KV Cache 可完全常驻显存，无需跨节点切分即可获得极低 TTFT 与超高 Token/s 生成速度。'
    ]
  },

  silicon: {
    intro: '每块 Bianca 主板将 1 颗 72 核 Arm Grace CPU 与 2 颗双满光罩封装的 Blackwell Ultra B300 GPU 融合成超级芯片架构；每个 1U 托盘含 2 块 Bianca 板，整柜共 72× B300 + 36× Grace + 18× NVSwitch 5。',
    cards: [
      {
        badge: 'BLACKWELL ULTRA GPU · ×72 / RACK',
        title: 'NVIDIA B300 Tensor Core GPU',
        items: [
          ['制程与封装', '台积电 TSMC 4NP + CoWoS-L 双满光罩硅片'],
          ['晶体管规模', '2,080 亿+ 晶体管 (双 Die 统一逻辑 GPU)'],
          ['Die-to-Die 互联', '10 TB/s NV-HBI 硅桥 (零缓存一致性延迟)'],
          ['显存配置', '288 GB HBM3e (8× 12-Hi 堆栈, 较 B200 +50%)'],
          ['单卡显存带宽', '8 TB/s (整柜聚合 HBM3e 带宽 576 TB/s)'],
          ['NVLink 5 通道', '18× 200G 通道 = 1.8 TB/s 双向 / GPU'],
          ['单卡热设计功耗', '1,400 W TDP (微通道纯铜板直接液冷)']
        ]
      },
      {
        badge: 'HOST CPU · ×36 / RACK (2,592 CORES)',
        title: 'NVIDIA Grace CPU (Arm Neoverse V2)',
        items: [
          ['核心规模', '72 核 Armv9 Neoverse V2 / CPU (整柜 2,592 核)'],
          ['片上缓存', '117 MB 共享 L3 缓存 + 每核 1 MB L2'],
          ['板载内存', '480 GB LPDDR5X ECC / CPU (整柜 17.3 TB)'],
          ['CPU 内存带宽', '384 GB/s (480GB高密版; 120/240GB版 512 GB/s · 整柜 ~13.8 TB/s)'],
          ['CPU ↔ GPU 总线', '单CPU 900 GB/s 双向 (450单向) · 每GPU 450双/225单 GB/s'],
          ['单颗功耗', '~300 W TDP (与 B300 同回路直接液冷)'],
          ['核心作用', '零拷贝主机内存池扩展、数据预处理与任务调度']
        ]
      },
      {
        badge: 'SWITCH & NETWORKING SILICON',
        title: 'NVSwitch 5 + ConnectX-8 + BlueField-3',
        items: [
          ['NVSwitch 5 (×18)', 'TSMC 4NP · 500 亿晶体管 · 7.2 TB/s/芯片 · SHARP v4'],
          ['ConnectX-8 (×72)', '每 GPU 独享 800 Gb/s (PCIe Gen6 x16 集成交换)'],
          ['BlueField-3 (×18)', '每托盘 1 颗 B3240 DPU · 400 Gb/s 存储/安全卸载'],
          ['本地 NVMe 存储', '每托盘 4–8× E1.S 热插拔 + 1× M.2 OS 系统盘']
        ]
      }
    ]
  },

  bandwidth: {
    intro: 'AI 算力的核心瓶颈在于数据搬运。以下严格区分【单向 (Unidirectional) / 双向 (Bidirectional)】以及【字节 B/s / 比特 b/s (1 Byte = 8 bits)】，完整核对 GB300 NVL72 从芯片内部到跨机柜的 8 级互联带宽：',
    bars: [
      { label: '整柜 NVLink 5 聚合交换域 (72 GPU)', val: '单向 65 TB/s · 双向 130 TB/s', pct: 100, color: '#95e600', proto: '精确值 64.8单 / 129.6双 TB/s · 18× NVSwitch 5 · 5,184 根无源铜缆' },
      { label: 'B300 双硅片桥接 (Die A ↔ Die B)', val: '单向 5 TB/s · 双向 10 TB/s', pct: 86, color: '#facc15', proto: 'NV-HBI CoWoS-L 硅中介层直连 · 统一单逻辑 GPU' },
      { label: 'B300 GPU ↔ 8× HBM3e 显存 (单卡)', val: '8 TB/s 聚合总线', pct: 78, color: '#00f5d4', proto: '288 GB 12-Hi HBM3e · 整柜 72 卡合计 576 TB/s (20.7 TB)' },
      { label: '单 GPU ↔ NVLink 5 交换网 (18 链路)', val: '单向 900 GB/s · 双向 1,800 GB/s', pct: 58, color: '#f97316', proto: '单链路 50单/100双 GB/s · 1U 托盘 4 卡合计 3.6单 / 7.2双 TB/s' },
      { label: 'Grace CPU ↔ 2× B300 (NVLink-C2C)', val: '单CPU 450单 / 900双 GB/s', pct: 46, color: '#76b900', proto: '均分到单卡 GPU 为 225 GB/s 单向 / 450 GB/s 双向' },
      { label: 'Grace CPU ↔ 480GB LPDDR5X ECC', val: '384 GB/s 聚合总线', pct: 36, color: '#a855f7', proto: '480GB 高密版 384 GB/s (整柜 36 CPU 合计 13.8 TB/s); 120/240GB 版为 512 GB/s' },
      { label: '单 GPU 跨机柜 ConnectX-8 (800G OSFP)', val: '单向 100 GB/s · 双向 200 GB/s', pct: 26, color: '#38bdf8', proto: '800 Gb/s 单向 = 1.6 Tb/s 双向 · 单柜 72口 = 57.6单/115.2双 Tb/s (7.2单/14.4双 TB/s)' },
      { label: '单口 BlueField-3 DPU 存储/前端 (400G)', val: '单向 50 GB/s · 双向 100 GB/s', pct: 18, color: '#ec4899', proto: '400 Gb/s 单向 = 800 Gb/s 双向 · 双柜 72口 = 28.8 Tb/s 单向 (3.6 TB/s 单向)' }
    ]
  },

  power: {
    intro: '单台 GB300 NVL72 满载标称功耗达 132–142 kW（瞬态峰值 EDPp 约 155 kW，建议机房母线预留 192 kW），几乎相当于 15 台传统风冷服务器机柜的总功耗，因此全面转向 415V 三相转 50V DC 集中母排 + 超级电容削峰架构。',
    breakdown: [
      { name: '72× B300 GPU (1,400 W/卡)', kw: 100.8, pct: 71.0, color: '#76b900' },
      { name: '36× Grace CPU (~300 W/颗)', kw: 10.8, pct: 7.6, color: '#00f5d4' },
      { name: '18× NVSwitch 5 (~500 W/颗)', kw: 9.0, pct: 6.3, color: '#facc15' },
      { name: 'ConnectX-8 / BF-3 / SSD / 风扇 / 电源转换损耗', kw: 21.4, pct: 15.1, color: '#f59e0b' }
    ],
    specs: [
      { k: '整柜标称功耗', v: '132 – 142 kW', sub: '双柜约 284 kW' },
      { k: '瞬态峰值 (EDPp)', v: '~155 kW', sub: '建议母线预留 192 kW' },
      { k: '电源框配置', v: '8× 1U 33 kW', sub: '48× 5.5 kW 钛金 PSU (共 264 kW 冗余)' },
      { k: '柜内直流母排', v: '50V DC · 上下各 1400A', sub: '双区合共 2,800A (140 kW) 盲插铜母排' },
      { k: 'AC-DC 转换效率', v: '> 97.5%', sub: '80PLUS Titanium 415V 三相输入' },
      { k: '超级电容 / BBU 削峰', v: '~65 J / GPU', sub: '毫秒级补能，削减 ~30% 电网突发尖峰' }
    ],
    notes: [
      '• 传统服务器每台自带独立 AC-DC 电源，浪费空间且效率偏低；GB300 NVL72 将供电全部集中到上下 8 个 1U 电源框，所有计算与交换托盘尾部通过大电流镀银夹片盲插在背部 50V DC 母排上。',
      '• 大模型分布式训练 AllReduce 同步瞬间，72 颗 GPU 功耗可在微秒级内从 40 kW 飙升至 150 kW+；新增的超级电容储能单元（~65 J/GPU）在瞬态瞬间放电缓冲，大幅减轻上游变压器与发电机冲击。'
    ]
  },

  thermal: {
    intro: '单托盘高达 6.5–7.2 kW 的极端热流密度已彻底超越风冷物理极限。GB300 NVL72 采用 90% 直触式微通道液冷 (DLC) + 10% 辅助风冷的混合散热方案，支持高达 45°C 温水冷却，可实现极低 PUE (<1.10) 与全年大部分时间免费自然冷却。',
    split: { liquidPct: 90, liquidKw: '~128 kW', airPct: 10, airKw: '~14 kW' },
    specs: [
      { k: '液冷散热占比', v: '~90% (~128 kW)', sub: '覆盖 72 GPU + 36 CPU + 18 NVSwitch + VRM' },
      { k: '辅助风冷占比', v: '~10% (~14 kW)', sub: '覆盖 OSFP 光模块、E1.S SSD 与电源框' },
      { k: '允许进液温度 (蓝管)', v: '25°C – 45°C', sub: '支持 ASHRAE W45 温水直冷，省去冷水机能耗' },
      { k: '典型回液温度 (红管)', v: '40°C – 48°C', sub: '设计温差 ΔT ≈ 10–15°C' },
      { k: '单柜二次侧流量', v: '59 – 177 LPM', sub: '单 GPU ~1.7 LPM · 单 CPU ~0.7 LPM' },
      { k: '盲插防漏设计', v: '27+ 对无滴漏 QD', sub: '单托盘 14+ 快接头 + 底部全周漏液感应绳' }
    ],
    notes: [
      '• 冷却液介质通常采用去离子水 + 25% 丙二醇缓蚀液（PG25），经过滤精度 ≤25 μm 的精密过滤后由 CDU 泵入背部蓝色进液总管。',
      '• 多台机柜（如双柜 284 kW）必须通过 In-Row CDU（600 kW – 1.3 MW）以「并联」方式供回液，每台机柜入口配备独立隔离球阀与压力/流量传感器，确保各柜进液温度一致且可独立维护。'
    ]
  },

  compare: {
    intro: '相比上一代 GB200 NVL72，GB300 NVL72（Blackwell Ultra）在保持 48U 机柜外形与 130 TB/s NVLink 5 铜缆背板兼容的基础上，重点将显存扩容 50%、跨机网络翻倍至 800G、FP4 推理算力跃升 1.5×，并补齐超级电容削峰能力。',
    tableHeaders: ['关键维度', 'NVIDIA GB200 NVL72 (Blackwell)', 'NVIDIA GB300 NVL72 (Blackwell Ultra)', '核心跃升'],
    tableRows: [
      ['GPU 芯片与 TDP', '72× B200 (~1,200 W/卡)', '72× B300 Ultra (1,400 W/卡)', '+16.7% 功耗释放'],
      ['单卡 HBM3e 显存', '186–192 GB / GPU', '288 GB / GPU (12-Hi 堆栈)', '+50% 显存容量'],
      ['整柜 HBM3e 总量', '~13.5 TB', '~20.7 TB (+17.3 TB LPDDR5X)', '单柜 ~38 TB 统一快存'],
      ['整柜 FP4 峰值算力', '~0.96 ExaFLOPS (稀疏)', '1.44 ExaFLOPS (稀疏)', '1.5× FP4 / 2× Attention'],
      ['跨机横向网络', 'ConnectX-7 (400 Gb/s/GPU)', 'ConnectX-8 (800 Gb/s/GPU)', '2× 跨机柜带宽 (57.6 Tb/s)'],
      ['柜内 NVLink 5', '130 TB/s (1.8 TB/s/GPU)', '130 TB/s (1.8 TB/s/GPU)', '保持全互连无阻塞铜缆'],
      ['整柜标称功耗', '~120 kW (峰值 ~135 kW)', '132 – 142 kW (峰值 155 kW)', '新增 65 J/GPU 电容削峰'],
      ['液冷覆盖程度', '计算托盘液冷 + 部分混合风冷', '计算 + NVSwitch 全原生直接液冷', '90% DLC · 最高 45°C 温水'],
      ['物理尺寸与满配重', '48U MGX · ~1,360–1,450 kg', '48U MGX (2495×600×1068mm) · ~1,580 kg', '高密度液冷与电容模块增重']
    ]
  }
};
