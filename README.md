# AI 算力硬件 3D 拆解博物馆 (4 大旗舰平台交互百科)

在线访问 (GitHub Pages): **https://weyeeji.github.io/gb300-nvl72-3d/**

一个基于 **Three.js (WebGL2 PBR) + Vite** 打造的纯前端交互式 AI 硬件 3D 学习与拆解平台，涵盖 **NVIDIA Blackwell** 与 **华为昇腾 Ascend** 两大阵营最具代表性的 4 款算力设备（含 2 款超节点 + 2 款 8 卡纯风冷服务器），全部规格均依据官方技术文档与公开架构白皮书严格核验，**严格区分单向/双向带宽、字节 (`B/s`) 与比特 (`b/s`)、稠密/稀疏算力**。

## 涵盖四大旗舰平台

1. **首页总览 (`index.html`)**
   - 4 大平台卡片对比、交互式尺度可视化（HBM 显存池 / BF16 稠密算力 / Scale-Up 卡数 / 功耗）、17 维全参数横向对比矩阵与小白→架构师 4 步学习路径。
2. **NVIDIA GB300 NVL72 (`gb300.html`) — 48U 72卡液冷超节点**
   - 48U 整柜、双机柜 144-GPU 互联、Bianca 计算主板、NVLink 5 交换托盘、800G ConnectX-8 / BlueField-3 网卡、132–142 kW 液冷散热与 10 大官方百科标签页（完整覆盖官方 36 页 Reference Architecture）。
3. **NVIDIA DGX B200 (`dgx-b200.html`) — 10U 8卡风冷旗舰**
   - 10U 整机、HGX B200 8卡底板（2× NVSwitch 5 · 14.4 TB/s 双向）、双路 Intel Xeon 8570 + 32× DDR5 + 8× 400G ConnectX-7 + 2× BlueField-3、5× 双转子风冷与 6× 3.3 kW (5+1) 电源。
4. **华为 CloudMatrix 384 / Atlas 900 A3 SuperPoD (`cloudmatrix-384.html`) — 16柜全光超节点**
   - 12 液冷计算柜 + 4 风冷灵衢 UB 光交换柜全景、单座 47U 计算柜 (32× 昇腾 910C + 16× 鲲鹏 920)、8卡 910C 节点爆炸图、UB 全光交换柜（6,912× 400G LPO 硅光、49.2 TB HBM、~300 PF BF16、~559 kW 混合散热）。
5. **华为 昇腾 950DT 8卡风冷服务器 / Atlas 650E (`ascend-950dt.html`) — 14U VCE 纯风冷旗舰**
   - 14U 抽屉式纯风冷整机、8卡 昇腾 950DT 灵衢 UB 2.0 主板（13.4 TB/s 双向、4.0 TB/s/卡 HBM，透明并列 650E 实机 96GB 版与架构满血 144GB HiZQ 2.0 版 + 950PR 对比）、双路 鲲鹏 950 (192核) + 6× 3.0 kW AC/HVDC 电源、以及**双机 16卡无交换机 UB 2.0 直连视图**。

## 本地运行与构建

```bash
npm install
npm run dev      # 启动本地开发服务器 http://localhost:5173/
npm run build    # 构建全部 5 个多页面入口到 dist/
```
