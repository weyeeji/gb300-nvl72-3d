# NVIDIA GB300 NVL72 — 3D 机柜、Bianca 主板与双机柜互联交互系统

基于 **Three.js (WebGL2 PBR)** + **Vite** 打造的网页版 **NVIDIA GB300 NVL72 (Blackwell Ultra)** 3D 硬件可视化与爆炸图交互系统，参考公开官方工程规格建模。

🌐 **在线体验 (GitHub Pages)**：https://weyeeji.github.io/gb300-nvl72-3d/

---

## 核心特性

### 1. 48U MGX 整机柜 3D 模型 (`整机柜 48U`)
- 真实物理比例 (`2495 × 600 × 1068 mm`) 与 48U 垂直排布：
  - **U47–U48**：2× NVIDIA SN2201 带外管理交换机
  - **U43–U46 / U12–U15**：8× 1U 33 kW 直流电源框（48× 5.5 kW 钛金热插拔 PSU）
  - **U33–U42 (上 10) + U16–U23 (下 8)**：18× 1U GB300 计算托盘（72× B300 GPU + 36× Grace CPU）
  - **U24–U32 (中央)**：9× 1U NVLink 5 交换托盘（18× 第五代 NVSwitch，130 TB/s 全互连域）
  - **U08–U11 & U01–U07**：BBU / 超级电容瞬态削峰框（~65 J/GPU）与底部液冷 CDU 接口
- 背部完整呈现 **5,184 根双轴无源铜缆背板盒 (NVLink 5 Spine)**、**1400A 50V DC 垂直母排**、**左侧蓝色进液 / 右侧红色回液分水器**与实时流场动画。

### 2. 双机柜 144-GPU 集群互联 (`双机柜互联 144-GPU`)
- 完整演示两台 GB300 NVL72 的 **Middle-of-Row (MoR)** 集群互联四大物理通路：
  - **计算网络 (Scale-Out)**：顶部光纤桥架 + 4 条 **800Gb/s 轨道优化光纤 (Rail 0–3)** 连接中央 **4× Quantum-X800 Q3400** 叶交换机（144 × 800Gb/s = **115.2 Tb/s**）
  - **存储与管理**：36× **BlueField-3 DPU** 独立紫色光纤连至 **Spectrum-X SN5600** + 顶部 SN2201 管理汇聚
  - **液冷并联**：旁侧 **600kW+ In-Row CDU** 经背部红蓝主干管与独立隔离球阀**并联**供回液
  - **冗余供电**：顶部 **A+B 双路 415V 三相封闭母线槽**（~284 kW 额定 / 310 kW 峰值）

### 3. 核心部件精细爆炸图（点击即拆解）
- **GB300 1U 计算托盘 & 双 Bianca 主板**：半透明顶盖、6 组微通道纯铜液冷板与内置红蓝管路、双 24 层 HDI Bianca 主板、**4× Blackwell Ultra B300 双光罩硅片 GPU（8× HBM3e = 288GB/GPU）**、**2× Grace 72 核 CPU + LPDDR5X**、**4× ConnectX-8 800G SuperNIC**、**BlueField-3 DPU + 8× E1.S NVMe SSD**、尾部 NVLink 5 盲插接口与 50V 直流电源夹。
- 独立精细爆炸视图：**NVLink 5 交换托盘**、**铜缆背板盒**、**33 kW 电源框**、**红蓝液冷分水器与 BBU 电容框**。

---

## 本地运行

```bash
npm install
npm run dev
```

生产构建：

```bash
npm run build
```
