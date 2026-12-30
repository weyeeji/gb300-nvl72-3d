import"./modulepreload-polyfill-B5Qt9EMX.js";import{V as e,G as k,S as st,f as h0,e as Ee,d as n,Q as m0,T as Ae,B as r,C as E,t as Ke,g as yt,M as he,a as gt,u as k0,W as y0,A as B0,P as v0,i as G0,j as g0,R as P0,k as C0,O as S0,l as U0,D as Kt,m as L0,n as M0,h as D0,p as _0,o as I0,r as N0,q as T0,s as V0}from"./RoomEnvironment-ClbSdstt.js";const E0=[{id:"tor_mgmt",uRange:"U47–U48",name:"2× SN2201 管理交换机",short:"OOB ToR Switch",color:"#64748b",targetMode:"rack",specKey:"tor_mgmt"},{id:"power_upper",uRange:"U43–U46",name:"4× 上部 33kW 电源框",short:"132 kW Upper",color:"#f59e0b",targetMode:"power",specKey:"power_shelf"},{id:"compute_upper",uRange:"U33–U42",name:"10× 上部 GB300 计算托盘",short:"40× B300 / 20× Grace",color:"#76b900",targetMode:"compute",specKey:"compute_tray"},{id:"switch_core",uRange:"U24–U32",name:"9× 中央 NVLink 交换托盘",short:"18× NVSwitch 5",color:"#d4af37",targetMode:"switch",specKey:"switch_tray"},{id:"compute_lower",uRange:"U16–U23",name:"8× 下部 GB300 计算托盘",short:"32× B300 / 16× Grace",color:"#76b900",targetMode:"compute",specKey:"compute_tray"},{id:"power_lower",uRange:"U12–U15",name:"4× 下部 33kW 电源框",short:"132 kW Lower",color:"#f59e0b",targetMode:"power",specKey:"power_shelf"},{id:"bbu_shelf",uRange:"U08–U11",name:"BBU / 超级电容储能框",short:"65 J/GPU 削峰",color:"#a855f7",targetMode:"cooling",specKey:"bbu_shelf"},{id:"cooling_manifold",uRange:"U01–U48",name:"红蓝液冷分水器 & CDU 接口",short:"DLC 90% 液冷",color:"#0ea5e9",targetMode:"cooling",specKey:"cooling_manifold"},{id:"nvlink_spine",uRange:"Rear",name:"NVLink 5 铜缆背板盒",short:"5,184 根无源铜缆",color:"#d97742",targetMode:"cartridge",specKey:"nvlink_spine"},{id:"dc_busbar",uRange:"Rear Center",name:"50V DC 双区 2800A 直流母排",short:"上下各 1400A 盲插",color:"#eab308",targetMode:"power",specKey:"dc_busbar"}],Ct={rack_overview:{category:"MGX 48U LIQUID-COOLED RACK",title:"NVIDIA GB300 NVL72 整机柜",subtitle:"72× Blackwell Ultra GPU + 36× Grace CPU 机柜级 AI 超算",specs:[{k:"整柜尺寸 / 满配重",v:"2495×600×1068mm · 1.58t"},{k:"FP4 峰值算力",v:"1.08稠 / 1.44稀 EF"},{k:"FP8 / BF16 算力",v:"360/720 · 180/360 PF"},{k:"统一高速内存",v:"20.7TB HBM3e + 17.3TB"},{k:"柜内 NVLink 5",v:"65单 / 130双 TB/s"},{k:"跨柜出口 / 功耗",v:"57.6单 Tb/s · 142 kW"}],desc:"NVIDIA GB300 NVL72 基于 48U MGX / ORv3 架构打造，将 18 个 1U 计算托盘（上 10 + 下 8）与中央 9 个 1U NVLink 5 交换托盘通过背部无源铜缆背板盒融合为单个巨型 GPU 域。约 90% 热量通过微通道铜冷板与红蓝盲插液冷分水器直接带走。点击机柜任意部件可高亮并进入精细爆炸图。",actionLabel:"☍ 查看双机柜 144-GPU 互联拓扑",actionMode:"dual",subparts:[{id:"compute_upper",name:"GB300 计算托盘 (18× 1U)",detail:"双 Bianca 主板 · 4× B300 + 2× Grace · 点击进入主板爆炸图",mode:"compute"},{id:"switch_core",name:"NVLink 5 交换托盘 (9× 1U)",detail:"18× 第五代 NVSwitch ASIC · 130 TB/s 无阻塞交换",mode:"switch"},{id:"nvlink_spine",name:"NVLink 铜缆背板盒 (Rear Spine)",detail:"5,184 根双轴无源铜缆 · 零光模块延迟",mode:"cartridge"},{id:"power_upper",name:"33 kW 直流电源框 (8× 1U)",detail:"48× 5.5kW 钛金电源模块 · 50V DC 中心母排供电",mode:"power"},{id:"cooling_manifold",name:"红蓝液冷分水器 & BBU 电容框",detail:"蓝色供液 / 红色回液盲插 QD 快接头 + 削峰超级电容",mode:"cooling"},{id:"dual_cluster_link",name:"双机柜 144-GPU 集群互联视图",detail:"Quantum-X800 800G 轨道优化光纤 + In-Row CDU 液冷并联",mode:"dual"}]},dual_rack_overview:{category:"SUPERPOD MINI-POD · 144× B300 GPU",title:"双 GB300 NVL72 机柜互联架构",subtitle:"柜内 NVLink 5 铜缆 (130 TB/s 双向) + 跨柜 800G 光纤 (144口 · 72根Y线或144根MPO)",specs:[{k:"双柜算力规模",v:"144× B300 · 2.88 EF FP4"},{k:"统一高速内存",v:"41.4TB HBM3e + 34.6TB"},{k:"跨柜计算带宽",v:"57.6单 / 115.2双 Tb/s"},{k:"计算网交换机",v:"1× Q3400 或 2× Q3200"},{k:"实际插线数 (计算)",v:"72根Y型线 / 144根MPO"},{k:"液冷与双柜功耗",v:"~255kW 并联 · 284 kW"}],desc:"两台 GB300 NVL72 共有 144 个 800Gb/s ConnectX-8 口，单层叶交换机即可无阻塞打通（不需要 Spine）：极简方案仅需 1 台 4U Q3400（72 个双口 1.6T 笼子 = 144 口），若做 4 轨道物理隔离则用 2 台 2U Q3200（4×36口）或预留 4 台 Q3400 供未来扩容。物理线缆为 72 根 1拖2 Y型线或 144 根单口 MPO 光纤（绝非 288 根网线）。跨柜有效对传带宽为单向 57.6 Tb/s (7.2 TB/s) / 双向 115.2 Tb/s (14.4 TB/s)。",actionLabel:"← 返回单台 48U 机柜视图",actionMode:"rack",subparts:[{id:"dual_rail_optics",name:"800G 轨道优化光纤集群 (Rail 0–3)",detail:"144 条 800Gb/s OSFP 光缆 · 顶部桥架直连中央 Q3400"},{id:"dual_net_rack",name:"中央 Quantum-X800 & Spectrum-X 网络柜",detail:"1× Q3400 (144口) 或 2× Q3200 (4×36口) + 2× SN5600 存储 + OOB"},{id:"dual_cdu_loop",name:"In-Row CDU 液冷分配单元 & 红蓝并联干管",detail:"600kW+ 闭式换热 · 蓝色并供 / 红色并回 + 隔离球阀"},{id:"dual_power_busway",name:"顶部 A+B 双路 415V 三相封闭母线槽",detail:"284 kW 额定 / 310 kW 峰值冗余配电干线"},{id:"dual_storage_oob",name:"BlueField-3 存储光纤 & SN2201 管理上联",detail:"36× 400G DPU 存储卸载 + 双柜带外 BMC 监控汇聚"},{id:"dual_rack_1",name:"GB300 NVL72 机柜 #1 (Node 01–18)",detail:"72× B300 · 内部 130 TB/s NVLink 5 铜缆域 #1"},{id:"dual_rack_2",name:"GB300 NVL72 机柜 #2 (Node 19–36)",detail:"72× B300 · 内部 130 TB/s NVLink 5 铜缆域 #2"}]},compute_tray:{category:"1U COMPUTE TRAY · BIANCA ARCHITECTURE",title:"GB300 1U 计算托盘 & Bianca 主板",subtitle:"2× NVIDIA Grace CPU + 4× Blackwell Ultra B300 GPU",specs:[{k:"单托盘 GPU / CPU",v:"4× B300 + 2× Grace"},{k:"HBM3e / LPDDR5X",v:"1.15 TB · 960 GB ECC"},{k:"跨柜计算网",v:"4× ConnectX-8 (800G XDR)"},{k:"BF-3 双口隔离",v:"400G RoCEv2 + ≥200G带内"},{k:"官方本地存储",v:"4×3.84TB E1.S RAID0 + 1.92TB M.2"},{k:"前/后接口",v:"前LOM/BMC · 后4×NVL+50V+红蓝水口"}],desc:"每个 1U 计算托盘内置两块对称布局的 Bianca 高层数 HDI 主板（共 2 颗 Grace CPU 与 4 颗 B300 双芯封装 GPU）。每颗 B300 由两颗满光罩尺寸硅片通过 10 TB/s NV-HBI 桥接，四周环绕 8 颗 12-Hi HBM3e 堆栈（288 GB）。上方覆盖微通道纯铜液冷板与内置红蓝分液管路，前端集成 ConnectX-8 800G SuperNIC 夹层卡与热插拔 E1.S NVMe 固态硬盘。",actionLabel:"❖ 打开计算托盘 & 主板精细爆炸图",actionMode:"compute",subparts:[{id:"part_b300",name:"Blackwell Ultra B300 GPU (×4)",detail:"双光罩封装芯片 · 8× HBM3e (288GB/卡) · 10TB/s NV-HBI"},{id:"part_grace",name:"NVIDIA Grace CPU (×2)",detail:"72 核 Arm Neoverse V2 · 900 GB/s NVLink-C2C 一致性互联"},{id:"part_bianca_pcb",name:"双 Bianca 高密度 HDI 主板",detail:"超低损耗高速 CCL 基材 · PCIe Gen6 & NVLink 5 差分走线"},{id:"part_coldplate",name:"直触式微通道纯铜液冷组件",detail:"6 组精雕铜冷板 + 内置蓝/红管路 + 后部无滴漏 QD 快插阀"},{id:"part_cx8",name:"ConnectX-8 SuperNIC 夹层网卡 (×4)",detail:"单卡 800 Gb/s Quantum-X800 IB / Spectrum-X 以太网"},{id:"part_bf3",name:"BlueField-3 DPU & 前端 E1.S 存储",detail:"网络/安全/存储硬件卸载 + 8× 热插拔 E1.S NVMe SSD"},{id:"part_nvlink_conn",name:"4× NVLink 5 盲插背板 & 50V 电源夹",detail:"每卡1个盲插块 (72链路/288对铜缆) + 50V DC 双区母排夹"}]},switch_tray:{category:"1U NVLINK 5 SWITCH TRAY",title:"NVLink 5 液冷交换托盘",subtitle:"9 个中央托盘构建 72 GPU 全互连无阻塞交换域",specs:[{k:"机柜配置数量",v:"9× 1U (位于 U24–U32)"},{k:"交换芯片 / 管理",v:"2× NVSwitch 5 · NMX-M 管理"},{k:"整柜总带宽",v:"65单 / 130双 TB/s 双向"},{k:"单 GPU 带宽",v:"900单 / 1,800双 GB/s (18链路)"},{k:"前面板端口 (Fig.6)",v:"2×COMe(NVOS)+BMC+Leak+USB"},{k:"散热与连接",v:"全液冷 · 背部盲插铜缆盒"}],desc:"9 个 1U NVLink 交换托盘精准布置在机柜正中央（上方 10 个计算托盘，下方 8 个计算托盘），使背部无源铜缆走线长度最短且均衡。每托盘搭载 2 颗台积电 4NP 工艺第五代 NVSwitch ASIC，支持 NVIDIA SHARP 网内计算加速，实现 72 颗 B300 GPU 如同单颗巨型芯片般的统一内存访问。",actionLabel:"⇄ 打开 NVLink 交换托盘爆炸图",actionMode:"switch",subparts:[{id:"sw_asic",name:"第五代 NVSwitch ASIC (×2)",detail:"单芯片 500 亿晶体管 · 7.2 TB/s 双向交换容量"},{id:"sw_coldplate",name:"双片式铜质液冷散热模块",detail:"直接覆盖两颗 NVSwitch ASIC 与周边供电 VRM"},{id:"sw_pcb",name:"高速背板交换主板 PCB",detail:"超短路径低损耗 PCB 连接后部高密度盲插连接器阵列"},{id:"sw_backplane",name:"背部高密度 NVLink 盲插端口",detail:"与背部铜缆背板盒直接盲插对接，无须任何前端跳线"}]},nvlink_spine:{category:"REAR PASSIVE COPPER BACKPLANE",title:"NVLink 5 铜缆背板盒 (Cable Cartridge)",subtitle:"5,184 根高精度双轴铜缆 · 零光模块延迟全互连脊柱",specs:[{k:"铜缆总数",v:"5,184 根双轴铜缆 (>3.2 km)"},{k:"模块化架构",v:"模块化精密铝制盲插缆盒"},{k:"单通道速率",v:"200 Gbps PAM4 无源直连"},{k:"功耗节省",v:"相比光方案节省 ~20 kW/柜"},{k:"连接方式",v:"全盲插 (Blind-Mate) 对接"},{k:"维护特性",v:"前抽式托盘热插拔免拔线"}],desc:"GB300 NVL72 最具标志性的工程奇迹位于机柜背部：用模块化精密封装的 NVLink 铜缆背板盒取代传统数千根手工跳线。内部以精确弯曲半径排布超过 5,184 根高速同轴/双轴铜缆，连接全部 18 个计算托盘与 9 个中央交换托盘，不仅省去大量高功耗光模块，还让前部计算托盘实现“一推即连”。",actionLabel:"≋ 打开铜缆背板盒爆炸图",actionMode:"cartridge",subparts:[{id:"cart_shroud",name:"CNC 铝制模块保护外壳",detail:"精准定位导轨，保障 5,184 根铜缆弯曲半径与 EMI 屏蔽"},{id:"cart_bundles",name:"分层高速双轴铜缆束阵列",detail:"按上下计算区对称编织至中央 9 个交换托盘"},{id:"cart_blocks",name:"浮动式高密度盲插连接器座",detail:"支持微米级自对准盲插，确保 200G PAM4 信号完整性"}]},power_shelf:{category:"33 kW ORv3 POWER SHELF (×8)",title:"33 kW 1U 直流电源框 (共 8 框)",subtitle:"48× 5.5 kW 钛金热插拔电源 · 50V DC 母排供电",specs:[{k:"单框额定功率",v:"33 kW (6× 5.5 kW N冗余)"},{k:"整柜配置",v:"8× 1U (上 4 框 + 下 4 框)"},{k:"总装机容量",v:"264 kW · 内置扩容削峰储能"},{k:"前/后管理口",v:"前BMC板 · 后RJ45 Power Brake"},{k:"转换效率",v:">97.5% 80PLUS Titanium"},{k:"输入 / 输出",v:"415V 三相 → 50V DC 双区母排"}],desc:"为应对 GB300 NVL72 132–142 kW 标称功耗（峰值 155 kW+），机柜上下各布置 4 组 1U 33 kW 高密度电源框。每个电源框可热插拔 6 个 5.5 kW 钛金级 PSU 模块，统一将三相交流电转换为 50V 直流电，经由背部上下双区各 1400A（合共 2,800A）垂直铜母排直接输送至所有计算与交换托盘，消除托盘内部笨重的 AC-DC 转换电路。",actionLabel:"⚡ 打开 33kW 电源框爆炸图",actionMode:"power",subparts:[{id:"psu_modules",name:"6× 5.5 kW 热插拔钛金 PSU 模块",detail:"前抽式独立把手与状态灯，单模块故障在线秒级更换"},{id:"psu_backplane",name:"高压三相 AC 分配背板 & 控制板",detail:"集成智能均流管理与 PMBus 遥测监控"},{id:"psu_busbar_clip",name:"50V DC 中心母排大电流刀片接口",detail:"大电流镀银铜夹直接咬合机柜双区 2,800A 垂直直流母排"}]},cooling_manifold:{category:"DIRECT LIQUID COOLING (DLC) & BBU",title:"红蓝液冷分水器 & BBU 电容储能系统",subtitle:"90% 热量液冷带走 · 盲插无滴漏快换 + 65 J/GPU 削峰",specs:[{k:"液冷散热占比",v:"~90% 液冷 / ~10% 风冷"},{k:"进液温度 (蓝管)",v:"25°C – 32°C 温水冷却"},{k:"回液温度 (红管)",v:"40°C – 48°C 回流至 CDU"},{k:"快插接头数量",v:"27+ 对盲插无滴漏 QD 阀"},{k:"BBU/电容储能",v:"~65 焦耳/GPU 瞬态削峰"},{k:"电网峰值削减",v:"降低 ~30% 突发负载冲击"}],desc:"机柜后部左右两侧分别安装不锈钢蓝色供液总管（Supply）与红色回液总管（Return），每个计算与交换托盘通过无滴漏盲插快接头（Quick-Disconnect）自动对接，支持带液在线更换节点。底部集成 BBU/超级电容储能框（约 65 J/GPU），在 AI 训练矩阵计算突发大电流时瞬间补能，平抑约 30% 的电网瞬态尖峰。",actionLabel:"❄ 打开液冷与备电系统爆炸图",actionMode:"cooling",subparts:[{id:"cool_supply",name:"蓝色进液总管 (Cold Supply Manifold)",detail:"将 CDU 低温冷却液均匀分配至 27 个计算与交换托盘"},{id:"cool_return",name:"红色回液总管 (Hot Return Manifold)",detail:"汇集各托盘吸收 GPU/CPU 热量后的高温冷却液返回 CDU"},{id:"cool_qd",name:"无滴漏盲插快接头 (Blind-Mate QD)",detail:"推入即通、拔出即封，底部配有漏液检测传感线缆"},{id:"cool_bbu",name:"超级电容 / BBU 瞬态削峰储能框",detail:"65 J/GPU 局部储能缓冲 AI 突发算力电流尖峰"}]},bbu_shelf:{category:"ENERGY STORAGE & PEAK SHAVING",title:"BBU / 超级电容储能框 (U08–U11)",subtitle:"平滑 AI 训练瞬态功耗尖峰 · 保护数据中心供电网格",specs:[{k:"单 GPU 储能",v:"~65 Joules / GPU"},{k:"峰值负载削减",v:"~30% 电网尖峰平滑"},{k:"响应时间",v:"< 1 ms 毫秒级瞬态补偿"},{k:"接入母排",v:"50V DC 中心直流母排"}],desc:"GB300 NVL72 引入的局部超级电容与电池备电储能单元，专门用于吸收千亿参数大模型训练同步阶段产生的剧烈微秒/毫秒级功耗波动，减少对数据中心上游变压器与 UPS 的冲击。",actionLabel:"❄ 进入液冷与备电细节爆炸图",actionMode:"cooling",subparts:[]},tor_mgmt:{category:"OUT-OF-BAND MANAGEMENT · U47–U48",title:"2× NVIDIA Spectrum SN2201 管理交换机",subtitle:"整机柜带外管理 (OOB)、BMC 遥测与液冷监控枢纽",specs:[{k:"机位高度",v:"2× 1U (U47–U48 顶置)"},{k:"端口规格",v:"48× 1GbE + 4× 100GbE QSFP28"},{k:"供电方式",v:"50V DC 直流母排冗余供电"},{k:"管理对象",v:"18× BMC + 9× NVSwitch + 8× 电源框"}],desc:"位于机柜最顶部的双冗余 NVIDIA SN2201 管理交换机，负责汇集所有 18 个计算托盘的 BMC 诊断接口、电源框遥测、漏液传感器告警以及机柜级带外运维控制。",actionLabel:"❖ 查看计算托盘 & 主板爆炸图",actionMode:"compute",subparts:[]},dc_busbar:{category:"50V DC POWER DISTRIBUTION",title:"50V DC 上下分区直流铜母排 (各 1400A)",subtitle:"上下两区合共 2,800A (140 kW) 无电缆盲插配电干线",specs:[{k:"额定承载电流",v:"上区 1400A + 下区 1400A"},{k:"总直流输出",v:"2,800 A @ 50V = 140 kW"},{k:"材质工艺",v:"高纯镀银/镀镍电解紫铜排"},{k:"连接方式",v:"全托盘背部盲插大电流夹片"}],desc:"贯通 48U 机柜背部正中央的重型 50V 直流铜母排，配合上下各 4 个 33 kW 电源框采用上下双区 1400A 配电结构（合共 2,800A 支撑 140+ kW），免除所有传统 AC 电源线束。",actionLabel:"⚡ 打开电源与母排爆炸图",actionMode:"power",subparts:[]}},e0={part_b300:{category:"BLACKWELL ULTRA SILICON · ×4 PER TRAY",title:"NVIDIA Blackwell Ultra (B300) GPU",subtitle:"双满光罩硅片 CoWoS-L 封装 + 8× 12-Hi HBM3e (288 GB)",specs:[{k:"单卡显存 / 带宽",v:"288 GB HBM3e · 8 TB/s"},{k:"FP4 算力 (稠/稀)",v:"15 / 20 PFLOPS"},{k:"FP8 / BF16 算力",v:"5/10 PF · 2.5/5 PF"},{k:"双硅片 NV-HBI",v:"5单 / 10双 TB/s"},{k:"NVLink 5 带宽",v:"900单 / 1800双 GB/s"},{k:"单卡 TDP / 流量",v:"1,400 W · ~1.7 LPM"}],desc:"B300 (Blackwell Ultra) 是 GB300 NVL72 的绝对核心：采用台积电 4NP 工艺制造的两颗极限光罩尺寸硅片通过 10 TB/s NV-HBI 硅桥无缝合二为一，周围排布 8 颗 12 层堆叠 HBM3e 显存达到惊人的 288 GB 单卡容量，专攻万亿参数推理与长上下文 AI 工厂。"},part_grace:{category:"ARM NEOVERSE V2 HOST CPU · ×2 PER TRAY",title:"NVIDIA Grace CPU (72-Core)",subtitle:"与两颗 B300 通过 900 GB/s NVLink-C2C 内存一致互联",specs:[{k:"CPU 核心 / 缓存",v:"72核 Neoverse V2 · 117MB L3"},{k:"板载内存容量",v:"480 GB LPDDR5X ECC"},{k:"内存带宽 (480GB)",v:"384 GB/s (整柜 13.8 TB/s)"},{k:"NVLink-C2C (单CPU)",v:"450单 / 900双 GB/s"},{k:"单颗 TDP / 流量",v:"~300 W · ~0.7 LPM 液冷"},{k:"整柜 CPU 总核数",v:"36× Grace = 2,592 核"}],desc:"每块 Bianca 主板集成 1 颗 72 核 NVIDIA Grace CPU，四周高密度焊接 ECC LPDDR5X 内存颗粒，通过 900 GB/s 的 NVLink-C2C 高速一致性总线直连 2 颗 B300 GPU，消除传统 PCIe 瓶颈，让 GPU 直接高速访问主机内存池。"},part_bianca_pcb:{category:"HIGH-DENSITY INTERCONNECT MOTHERBOARD",title:"双 Bianca 高层数 HDI 主板",subtitle:"每 1U 托盘集成 2 块对称 Bianca 计算板",specs:[{k:"PCB 层数工艺",v:"22+ 层超低损耗 HDI 板"},{k:"板材介质",v:"Megtron 8 级高速 CCL"},{k:"供电相数",v:"多相 DrMOS 大电流 VRM"},{k:"扩展总线",v:"PCIe Gen6 + NVLink 5 走线"}],desc:"GB300 NVL72 延续并强化了成熟的 Bianca 计算板架构：高精密低损耗印刷电路板同时承载 1 颗 Grace CPU + 2 颗 B300 GPU、数百颗钽电容与多相数字供电 VRM，以及通往背部盲插连接器的超短低损差分走线。"},part_coldplate:{category:"DIRECT-TO-CHIP LIQUID COOLING",title:"微通道纯铜液冷散热组件",subtitle:"6 组精雕铜冷板 + 内置蓝/红管路 + 盲插 QD 阀",specs:[{k:"冷板材质",v:"高导热微通道无氧紫铜"},{k:"覆盖热源",v:"4× B300 + 2× Grace + VRM"},{k:"单托盘解热",v:"~6.5 – 7.2 kW"},{k:"防漏机制",v:"14+ 精密快接头 & 盲插阀"}],desc:"面对单托盘超过 6.5 kW 的极端热流密度，纯铜微通道冷板紧密压合在 4 颗 B300 与 2 颗 Grace 芯片表面，冷却液从背部蓝色盲插快接头进入，流经并行分液管吸收热量后从红色快接头排出。"},part_cx8:{category:"SCALE-OUT SUPER-NIC + PCIE GEN6 SWITCH · ×4 PER TRAY",title:"NVIDIA ConnectX-8 800G SuperNIC",subtitle:"业界首颗内置 48-lane PCIe Gen6 交换机的 800Gb/s 超级网卡",specs:[{k:"网络线速 (OSFP)",v:"800Gb/s单 / 1.6Tb/s双"},{k:"等效字节吞吐",v:"100GB/s单 / 200GB/s双"},{k:"内置 PCIe 交换",v:"48 Lanes PCIe Gen6 (64GT/s)"},{k:"主机/GPU 接口",v:"PCIe Gen6 x16 (128单/256双 GB/s)"},{k:"支持协议",v:"Quantum-X800 IB / Spectrum-X"},{k:"核心直通加速",v:"GPUDirect RDMA + GDS + SHARP v4"}],desc:"GB300 的标志性架构革新：每托盘集成 4 颗 ConnectX-8 超级网卡，不仅将单 GPU 跨机柜带宽翻倍至 800 Gb/s，更首次在网卡内部集成 48 通道 PCIe Gen6 交换机，省去主板独立 PCIe Switch 芯片，直接打通 E1.S NVMe 固态硬盘 → B300 HBM3e 的 GPUDirect Storage (GDS) 与跨机 GPUDirect RDMA 零拷贝高速通道。"},part_bf3:{category:"INFRASTRUCTURE DPU & NVME STORAGE",title:"BlueField-3 (BF3240) & 本地 E1.S / M.2 存储",subtitle:"官方 RA 标配分口隔离 (400G RoCEv2 存储 + ≥200G 带内) + 4×3.84TB E1.S RAID0",specs:[{k:"DPU 型号与分口",v:"BF3240 (口1 400G存储 / 口2 ≥200G带内)"},{k:"DGX 标配存储",v:"4× 3.84TB E1.S (RAID0) 本地缓存"},{k:"系统盘 (OS)",v:"1× 1.92TB M.2 NVMe (连 CPU 1)"},{k:"管理接口 (Fig.3)",v:"BlueField BMC + 主板 BMC + LOM NIC"}],desc:"按官方 DGX SuperPOD RA（Figure 3 & 16）标配：每托盘配 1 颗双口 BlueField-3 BF3240，其中端口 1 专供 400Gbps (/31) RoCEv2 高性能存储网、端口 2 专供 ≥200Gbps (Access) 带内管理/NFS 网（不混用绑定确保延迟可预测）；前端配 4× 3.84TB E1.S NVMe RAID0（OEM 机箱最高支持 8 槽）与 1× 1.92TB M.2 OS 系统盘。"},part_nvlink_conn:{category:"BLIND-MATE INTERCONNECT & POWER",title:"背部 NVLink 5 盲插连接器 & 50V 电源夹",subtitle:"一推即插 · 免线缆对接背板铜缆与直流母排",specs:[{k:"数据对接",v:"高密度 NVLink 5 盲插金手指"},{k:"供电对接",v:"50V DC 大电流镀银盲插夹"},{k:"热维护时间",v:"数分钟级单托盘热更换"}],desc:"托盘尾部集成高密度 NVLink 5 盲插背板接口、50V 直流大电流电源夹片及红蓝液冷盲插阀。运维人员只需将 1U 计算托盘从正面推入机柜，电力、液冷与 130 TB/s 铜缆互联即同时完成精准对接。"},sw_asic:{category:"5TH-GEN NVSWITCH SILICON",title:"第五代 NVIDIA NVSwitch ASIC (×2)",subtitle:"单托盘 14.4 TB/s 全线速非阻塞交换核心",specs:[{k:"晶体管规模",v:"500 亿晶体管 (TSMC 4NP)"},{k:"单芯片端口",v:"72× 200G NVLink 5 通道"},{k:"网内计算",v:"SHARP v4 硬件归约引擎"}],desc:"每个 NVLink 交换托盘搭载两颗第五代 NVSwitch 芯片，共 9 个托盘 18 颗芯片组成全机柜无阻塞两级交换网，使任意两颗 B300 GPU 之间通信延迟极低且带宽一致。"},sw_coldplate:{category:"SWITCH LIQUID COOLING",title:"交换托盘双铜冷板液冷模组",subtitle:"直触双 NVSwitch 芯片的高效液冷散热回路",specs:[{k:"冷板数量",v:"2× 微通道紫铜冷板"},{k:"快插接口",v:"背部红蓝盲插 QD 接头"}],desc:"第五代 NVSwitch 满载高速交换功耗极高，采用与计算托盘同源的盲插直接液冷冷板，与背部机柜红蓝分水器无缝联通。"},sw_pcb:{category:"HIGH-SPEED SWITCH MAINBOARD",title:"NVLink 5 交换主板 PCB",subtitle:"超低损耗差分信号背板主板",specs:[{k:"信号速率",v:"200 Gbps PAM4 通道"},{k:"供电架构",v:"50V DC 直转低电压 VRM"}],desc:"高精度高速交换主板，消除传统交换机繁杂的前端线缆，将所有 NVLink 走线直接路由至托盘尾部的盲插连接器阵列。"},sw_backplane:{category:"BLIND-MATE NVLINK ARRAY",title:"尾部高密度盲插背板连接器",subtitle:"直插背部 5,184 根铜缆脊柱",specs:[{k:"对接对象",v:"NVLink 铜缆背板盒"},{k:"盲插容差",v:"浮动导销自动对准"}],desc:"与背部铜缆背板盒直接盲插咬合，承载每托盘超过 14 TB/s 的无阻塞高速差分信号。"},cart_shroud:{category:"CABLE CARTRIDGE CHASSIS",title:"CNC 精密铝制缆盒外壳",subtitle:"模块化封装与电磁屏蔽框架",specs:[{k:"结构材料",v:"阳极氧化航空级铝合金"},{k:"工程价值",v:"免人工接线，工厂预检合格率 100%"}],desc:"将数千根高速铜缆预先封装在精密金属盒体内，实现机柜背部模块化快装，彻底杜绝现场人工理线错误与信号弯折损耗。"},cart_bundles:{category:"5,184 PASSIVE TWINAX CABLES",title:"双轴高速无源铜缆阵列",subtitle:"超过 2 英里 (3.2 km) 铜缆精准编织",specs:[{k:"铜缆总数",v:"5,184 根双轴同轴铜缆"},{k:"信号损耗",v:"极低插损，无需 Retimer/光模块"}],desc:"连接上部 10 个计算托盘、下部 8 个计算托盘与中央 9 个交换托盘的密集无源铜缆神经网，呈经典的金铜色精密弧线排布。"},cart_blocks:{category:"FLOATING BLIND-MATE BLOCKS",title:"高密度浮动盲插端口模组",subtitle:"27 层托盘同步精密对接",specs:[{k:"对接层数",v:"18 计算 + 9 交换 = 27 层"},{k:"接触镀层",v:"高耐磨镀金高频触点"}],desc:"沿垂直高度精确对应每个 1U 托盘槽位的高频盲插连接器座，带金属引导销保证推入时零针脚损伤。"},psu_modules:{category:"5.5 kW HOT-SWAP TITANIUM PSU",title:"6× 5.5 kW 钛金热插拔电源模块",subtitle:"单框 33 kW 高密度整流转换单元",specs:[{k:"单模块功率",v:"5,500 W (50V / 110A)"},{k:"整框配置",v:"6 模块并联均流"},{k:"效率等级",v:">97.5% 钛金级"}],desc:"每个 1U 电源框前置 6 个纤薄的高功率密度整流电源模块，配有解锁拉手与绿/琥珀双色健康状态灯，支持不停机在线热更换。"},psu_backplane:{category:"POWER SHELF DISTRIBUTION",title:"三相 AC 配电背板与电源控制器",subtitle:"415V 三相平衡分配与 PMC 智能监控",specs:[{k:"交流输入",v:"415V 3-Phase AC"},{k:"控制总线",v:"Redfish / PMBus 遥测"}],desc:"将机房三相交流输入均衡分配至 6 个 PSU 模块，实时上报功率因数、温度、电压纹波及故障告警至顶部 SN2201 管理交换机。"},psu_busbar_clip:{category:"50V DC BUSBAR INTERFACE",title:"中心母排大电流刀片连接器",subtitle:"直连机柜背部双区 2,800A (各 1400A) 直流铜母排",specs:[{k:"输出电压",v:"50V – 51V DC"},{k:"盲插电流",v:"单框最高 >650 A 汇流"}],desc:"电源框尾部的高弹性镀银铜合金夹片直接紧咬机柜背部中央垂直直流母排，大幅降低大电流接触电阻与压降发热。"},cool_supply:{category:"COLD SUPPLY MANIFOLD (BLUE)",title:"蓝色进液分水总管 (Supply)",subtitle:"低温冷却液分配干线 · 25°C–32°C",specs:[{k:"总管材质",v:"316L 不锈钢 + 蓝色阳极标识"},{k:"分支接口",v:"27+ 盲插无滴漏供液阀"}],desc:"位于机柜背部一侧的全高蓝色供液总管，承接来自 CDU 的低温去离子水/丙二醇冷却液，经精确压差均衡送入每一个 1U 计算与交换托盘。"},cool_return:{category:"HOT RETURN MANIFOLD (RED)",title:"红色回液汇流总管 (Return)",subtitle:"高温回液收集干线 · 40°C–48°C",specs:[{k:"回液温度",v:"40°C – 48°C (支持免费自然冷却)"},{k:"传感监控",v:"集成温度、压力与流量计"}],desc:"位于机柜背部另一侧的红色回液总管，收集流经 72 颗 B300 GPU 与 36 颗 Grace CPU 冷板后的高温冷却液送回 CDU 热交换器。"},cool_qd:{category:"DRIPLESS BLIND-MATE QD",title:"无滴漏盲插快接头 (Quick-Disconnect)",subtitle:"带液在线热维护的核心液冷阀门",specs:[{k:"泄漏指标",v:"插拔零滴漏 (Dripless Valve)"},{k:"辅助保护",v:"底部全覆盖漏液感应绳"}],desc:"精密双闭锁阀门设计：托盘抽出瞬间两端阀门同步闭合锁水，推入机柜即自动顶开导通，保证 142 kW 液冷机柜的运维安全性。"},cool_bbu:{category:"TRANSIENT PEAK-SHAVING BBU",title:"超级电容 / BBU 瞬态削峰储能框",subtitle:"65 J/GPU 缓冲 AI 突发算力功率尖峰",specs:[{k:"单 GPU 储能",v:"~65 Joules / GPU"},{k:"削峰效果",v:"降低 ~30% 电网峰值冲击"}],desc:"成排布置的高功率超级电容模组与锂电 BBU 单元，在大模型同步步进引发微秒级电流陡升时瞬间放电补峰，并可在电网闪断时提供过渡保电。"},dual_rail_optics:{category:"SCALE-OUT 800G RAIL-OPTIMIZED FABRIC",title:"800Gb/s 轨道优化光纤网络 (Rail 0–3)",subtitle:"144 条 OSFP 光纤经顶部桥架实现无阻塞跨柜 AllReduce",specs:[{k:"单 GPU 跨柜带宽",v:"800 Gb/s (ConnectX-8)"},{k:"双柜总出口带宽",v:"115.2 Tb/s (144 × 800G)"},{k:"拓扑规则",v:"4-Rail 轨道对齐 (Rail-Optimized)"},{k:"物理介质",v:"800G OSFP DR8 光模块 + MPO 光纤"}],desc:"双机柜最核心的互联方式：每个计算托盘上的 4 颗 GPU（GPU 0/1/2/3）分别对应 Rail 0、Rail 1、Rail 2、Rail 3。Rack #1 与 Rack #2 中同编号的 GPU（例如所有 GPU #0）全部接入中央网络柜同一台 Quantum-X800 交换机，使跨机柜 AllReduce 集合通信只需 1 跳叶交换机即可完成，延迟最低且零拥塞！"},dual_net_rack:{category:"MIDDLE-OF-ROW (MoR) SWITCH RACK",title:"中央 Quantum-X800 & Spectrum-X 网络机柜",subtitle:"居中部署缩短 800G 光缆长度 · 计算 / 存储 / 管理三网分离",specs:[{k:"计算叶交换机",v:"4× Quantum-X800 Q3400 (144口)"},{k:"网内计算加速",v:"SHARP v4 硬件跨柜归约"},{k:"存储/前端交换",v:"2× Spectrum-X SN5600 (800G)"},{k:"管理汇聚交换",v:"2× SN2201 / OOB 汇聚"}],desc:"将网络交换机柜布置在两台 GB300 NVL72 机柜正中央（Middle-of-Row 经典布局），可让左右两柜 144 根 800G 光纤走线对称且长度最短。上层 4 台 Quantum-X800 专责 GPU 算力互联，中层 Spectrum-X 专责存储与东西向流量，底层汇集带外管理。"},dual_cdu_loop:{category:"IN-ROW CDU PARALLEL LIQUID COOLING",title:"In-Row CDU 液冷分配单元 & 红蓝并联干管",subtitle:"两台机柜「并联」供回液 · 确保进液温度完全一致",specs:[{k:"CDU 散热能力",v:"600 kW – 1.3 MW (冗余双泵)"},{k:"双柜液冷热负荷",v:"~255 kW (90% × 284 kW)"},{k:"连接方式",v:"不锈钢红蓝干管「并联」分支"},{k:"维护保障",v:"每柜独立手动/电动隔离球阀"}],desc:"工程铁律：多台 GB300 NVL72 液冷必须采用「并联」而非串联！旁侧 In-Row CDU 内置板式换热器与双冗余变频水泵，底部/背部引出粗径蓝色低温供液总管与红色高温回液总管，经三通和独立隔离阀分别接入 Rack #1 与 Rack #2 的背部红蓝分水器，确保两台机柜获得相同流量与进液温度，且单柜维修关阀不影响另一台运行。"},dual_power_busway:{category:"OVERHEAD 415V 3-PHASE A+B BUSWAY",title:"顶部 A+B 双路 415V 三相封闭母线槽",subtitle:"284 kW 标称 / 310 kW 峰值冗余配电架构",specs:[{k:"双柜额定功耗",v:"~284 kW (2 × 142 kW)"},{k:"母线规格",v:"415V 三相五线 A+B 双路冗余"},{k:"下电方式",v:"插接箱 (Tap-Off Box) + 垂直电缆"},{k:"柜内转换",v:"每柜独立 8× 33kW 电源框转 50V DC"}],desc:"两台 GB300 NVL72 满载近 300 kW，机房通常在机柜列正上方架设 A 路（金色）与 B 路（铜橙色）两根重型 415V 封闭母线槽，通过顶部插接箱分别向 Rack #1 与 Rack #2 的上下 8 个 33 kW 电源框双路供电；机柜内部仍保持各自独立的 50V DC 上下双区 2,800A 直流母排。"},dual_storage_oob:{category:"STORAGE & OUT-OF-BAND MANAGEMENT",title:"BlueField-3 存储光纤 & SN2201 管理上联",subtitle:"计算网与存储/管理网物理隔离 · 保障大模型 Checkpoint 吞吐",specs:[{k:"存储卸载网卡",v:"36× 双口 BlueField-3 (72×400G)"},{k:"双柜存储带宽",v:"28.8单 / 57.6双 Tb/s"},{k:"带外管理汇聚",v:"4× SN2201 → 4根上联线汇聚"}],desc:"每台机柜的 18 颗 BlueField-3 DPU 走独立的紫色光纤通道接入中央 Spectrum-X 存储交换机，负责高速读写并行文件系统（GPFS/Lustre/WEKA）与模型 Checkpoint；两台机柜顶部的 SN2201 带外管理交换机则将 36 个节点 BMC、电源与 CDU 漏液告警统一汇入运维管理网。"},dual_rack_1:{category:"COMPUTE RACK #1 · NVLINK DOMAIN A",title:"GB300 NVL72 机柜 #1 (72× B300 GPU)",subtitle:"独立 130 TB/s 铜缆 Scale-Up 域 #1 + 57.6 Tb/s 光纤上联",specs:[{k:"柜内互联",v:"NVLink 5 无源铜缆 (130 TB/s)"},{k:"跨柜出口",v:"72× 800Gb/s ConnectX-8 OSFP"},{k:"液冷接入",v:"并联接入 CDU 蓝/红干管分支 #1"},{k:"单柜功耗",v:"142 kW (独立 50V DC 母排)"}],desc:"第一台完整 48U GB300 NVL72 机柜：内部 72 颗 B300 GPU 通过背部 5,184 根铜缆组成统一显存域，对外通过前部 72 个 800G 光口经顶部光纤桥架与机柜 #2 协同训练。"},dual_rack_2:{category:"COMPUTE RACK #2 · NVLINK DOMAIN B",title:"GB300 NVL72 机柜 #2 (72× B300 GPU)",subtitle:"独立 130 TB/s 铜缆 Scale-Up 域 #2 + 57.6 Tb/s 光纤上联",specs:[{k:"柜内互联",v:"NVLink 5 无源铜缆 (130 TB/s)"},{k:"跨柜出口",v:"72× 800Gb/s ConnectX-8 OSFP"},{k:"液冷接入",v:"并联接入 CDU 蓝/红干管分支 #2"},{k:"单柜功耗",v:"142 kW (独立 50V DC 母排)"}],desc:"第二台完整 48U GB300 NVL72 机柜：与机柜 #1 对称部署在中央 Quantum-X800 网络柜两侧，双柜合并提供 144 颗 Blackwell Ultra GPU 与 41.4 TB HBM3e 显存池。"}},A0={rack_overview:{plain:"把 72 颗顶级 B300 GPU 和 36 颗 Grace CPU 塞进一个 2.5 米高的全液冷铁柜里，通过背部 5,184 根铜线合体成“一台拥有 20.7 TB 显存的巨型超级显卡”。",flow:[{t:"18× 计算托盘",c:"#76b900"},{t:"5,184 铜缆 (130TB/s)",c:"#f97316"},{t:"9× NVSwitch",c:"#facc15"},{t:"142kW 液冷",c:"#38bdf8"}],deep:"传统多机集群受限于跨机网络瓶颈，大模型跨节点通信慢；GB300 NVL72 通过机柜级协同设计（Co-Design），将 72 颗 GPU 纳入同一个 NVLink 5 统一内存域，解决万亿参数 MoE 专家路由与超长上下文推理的内存墙与通信墙。"},dual_rack_overview:{plain:"两台机柜不能直接拉铜线（NVLink 铜缆只在单柜内有效），而是靠中间的网络柜拉 800G 高速光纤互联计算、旁侧 CDU 红蓝水管“并联”散热、顶部双路 415V 母线槽供电。",flow:[{t:"机柜#1 (72 GPU)",c:"#76b900"},{t:"72 Y线/144光纤",c:"#00f5d4"},{t:"Q3400/Q3200",c:"#38bdf8"},{t:"机柜#2 (72 GPU)",c:"#76b900"}],deep:"两台共 144 颗 GPU 正好插满 1 台 4U Quantum-X800 Q3400（72 个双口 1.6T 笼 = 144×800G），或用 2 台 2U Q3200 做 4 轨道物理隔离，完全不需要 Spine 脊交换机，单跳 1-Hop 实现 57.6 单 / 115.2 双 Tb/s 无阻塞跨柜对传。"},compute_tray:{plain:"相当于机柜里的“计算抽屉”（1U 高、共 18 屉），像抽屉一样从正面推入机柜，电力、液冷水管和 NVLink 数据接口在尾部“盲插”自动咬合，一根线都不用手动接。",flow:[{t:"2× Grace CPU",c:"#38bdf8"},{t:"450GB/s* C2C",c:"#95e600"},{t:"4× B300 GPU",c:"#76b900"},{t:"4× CX-8 (800G)",c:"#00f5d4"}],deep:"单托盘热设计功耗高达 6.5–7.2 kW，内置两块对称的 24 层超低损耗 Bianca 主板、6 块纯铜微通道冷板、4 颗内置 48-lane PCIe Gen6 交换机的 ConnectX-8 网卡、BlueField-3 DPU 以及最多 8 块热插拔 E1.S NVMe SSD。"},part_b300:{plain:"整台机器真正的“算力心脏”：把两颗极限尺寸硅片用 10 TB/s 硅桥粘成一颗巨芯，四周贴身焊满 8 叠 HBM3e 超快显存（288 GB），专为大模型推理与深度思考而生。",flow:[{t:"双硅片 NV-HBI 10TB/s",c:"#facc15"},{t:"288GB HBM3e 8TB/s",c:"#00f5d4"},{t:"FP4 15稠/20稀 PF",c:"#95e600"},{t:"1,400W 液冷",c:"#f43f5e"}],deep:"采用 TSMC 4NP + CoWoS-L 封装（2,080 亿+ 晶体管），内置第 2 代 Transformer 引擎（FP4 稠密算力较 B200 提升 1.5×、Attention SFU 翻倍）、800 GB/s 硬件解压引擎、RAS 故障预测引擎与全线速机密计算 TEE。"},part_grace:{plain:"GPU 的“超级大管家与海量内存仓库”：每颗 72 核 Arm CPU 自带 480 GB 内存，通过 900 GB/s 高速专线直连 2 颗 GPU，让 GPU 显存不够时能秒借 CPU 内存，还能做秒级 Checkpoint 快照。",flow:[{t:"72核 Arm V2",c:"#38bdf8"},{t:"480GB LPDDR5X (384GB/s)",c:"#a855f7"},{t:"NVLink-C2C 900GB/s*",c:"#95e600"}],deep:"相比传统 x86 + PCIe 架构，Grace 通过硬件缓存一致的 NVLink-C2C（单 CPU 450 单 / 900 双 GB/s，每 GPU 225 单 / 450 双 GB/s）与 B300 共享统一虚拟地址空间，整柜 36 颗 Grace 额外提供 17.3 TB 快存与 2,592 个 Arm 核心。"},part_bianca_pcb:{plain:"承载 CPU、GPU 和所有高速走线的“超精密电子公路底座”：24 层电路板里埋着几千条毫米级等长差分铜线，保证 200G 超高频信号不失真。",flow:[{t:"24层 HDI 板",c:"#10b981"},{t:"Megtron 8 低损基材",c:"#facc15"},{t:"多相 DrMOS VRM",c:"#f59e0b"}],deep:"GB300 NVL72 延续成熟的 Bianca 架构（每 1U 托盘含左/右 2 块对称主板），采用超低介电损耗高速覆铜板 (CCL)，同时承担 50V DC 转 <1V 数千安培大电流多相数字供电，以及 PCIe Gen6 / NVLink-C2C 高速信号完整性。"},part_coldplate:{plain:"贴在 GPU 和 CPU 脑门上的“精密紫铜水冷块”：内部刻有头发丝细的微通道，冷水从蓝管流进带走 1,400W 巨热，变热后从红管流走，彻底告别暴力吵闹的大风扇。",flow:[{t:"蓝管进液 25–45°C",c:"#38bdf8"},{t:"微通道紫铜冷板",c:"#d97742"},{t:"红管回液 40–48°C",c:"#f43f5e"}],deep:"单颗 B300 需约 1.7 LPM、单颗 Grace 需约 0.7 LPM 冷却液（PG25 去离子水缓蚀液），托盘内置 6 组冷板 + 14+ 精密快接头，尾部配无滴漏盲插阀，单托盘即可稳定带走 6.5–7.2 kW 热量。"},part_cx8:{plain:"史上最强“二合一超级网卡”：既是 800Gb/s 跨机高速网口，内部还藏了一颗 48 通道 PCIe Gen6 交换机，让硬盘和外网数据绕过 CPU 直冲 GPU 显存！",flow:[{t:"800G OSFP 外网",c:"#00f5d4"},{t:"CX-8 (48-Lane PCIe6)",c:"#38bdf8"},{t:"256GB/s 双 → B300",c:"#95e600"}],deep:"ConnectX-8 淘汰了传统主板上的独立 Broadcom PCIe 交换芯片，直接支持 GPUDirect RDMA（网卡直写 HBM3e）、GPUDirect Storage（E1.S 固态硬盘直读进 HBM3e）以及硬件 SHARP v4 与线速加密。"},part_bf3:{plain:"官方标配 1 颗双口 BlueField-3 (BF3240) 把存储与管理彻底分口隔离（口1 专跑 400G 存储、口2 专跑 ≥200G 带内），配 4×3.84TB E1.S RAID0 本地缓存盘与 1.92TB M.2 系统盘。",flow:[{t:"4×3.84TB E1.S RAID0",c:"#facc15"},{t:"BF3240 (400G+200G)",c:"#a855f7"},{t:"RoCEv2 存储 / 带内分离",c:"#c084fc"}],deep:"按官方 DGX SuperPOD RA Figure 16 规范，BF3240 口 1（/31 路由）专连 TOR1 存储叶交换机跑 RoCEv2，口 2（Access）专连 TOR2 带内交换机跑 NFS/Slurm/NGC（绝不做 Bond 绑定以免干扰 RoCE 存储延迟）；另配 1× 1.92TB M.2 OS 盘与 BlueField BMC。"},part_nvlink_conn:{plain:"托盘屁股上的“一推即连盲插插头”：把数据、50V 大电流电力和液冷接口全做在尾部，换故障节点就像换游戏卡带一样“拔旧推新”几分钟搞定。",flow:[{t:"4× NVLink5 盲插块",c:"#f97316"},{t:"50V DC 镀银电源夹",c:"#facc15"},{t:"红蓝无滴漏 QD 阀",c:"#38bdf8"}],deep:"每托盘 4 颗 GPU 对应尾部 4 组高频浮动盲插连接器（单托盘共 72 条 NVLink 5 链路 / 288 对铜缆），带精密金属导销防止插偏损伤针脚，实现 200G PAM4 零线缆插拔。"},switch_tray:{plain:"整台机柜的“中央交通枢纽”（共 9 屉，正中摆放）：把上下 18 个计算托盘的 72 颗 GPU 连成一个超级大立交桥，任意两张卡都能全速 1,800 GB/s 互传数据。",flow:[{t:"上10 计算托盘",c:"#76b900"},{t:"9× 交换托盘 (18芯片)",c:"#facc15"},{t:"下8 计算托盘",c:"#76b900"}],deep:"每托盘搭载 2 颗第 5 代 NVSwitch ASIC（单颗 500 亿晶体管、72 口 × 100 GB/s 双向 = 7.2 TB/s），18 颗芯片组成全机柜 129.6 TB/s（≈130 TB/s）无阻塞交换网；前面板配 2× COMe RJ45 (NVOS)、BMC、Leak Detection 与 ConsoleSerial 口，由专用 NVIDIA NMX-M 统一管控与遥测。"},sw_asic:{plain:"专门负责“指挥交通 + 顺手做加法”的交换芯片：单颗就有 500 亿晶体管，不仅高速转发数据，还能在芯片里直接把 72 张卡的梯度加总好再发回去（SHARP v4）。",flow:[{t:"72× 100GB/s* 端口",c:"#f97316"},{t:"500亿晶体管 ASIC",c:"#95e600"},{t:"SHARP v4 网内归约",c:"#facc15"}],deep:"台积电 4NP 工艺制造，每颗 NVSwitch 5 直连全部 72 颗 B300 GPU 各 1 条链路；单芯片双向带宽 7.2 TB/s（单向 3.6 TB/s），单托盘双芯片合计 14.4 TB/s 双向。"},sw_coldplate:{plain:"给 2 颗 500W 级高速交换芯片降温的“紫铜水冷盖子”，与计算托盘共用机柜后部同一套红蓝液冷主水管。",flow:[{t:"蓝管进液",c:"#38bdf8"},{t:"双紫铜冷板 (~1kW)",c:"#d97742"},{t:"红管回液",c:"#f43f5e"}],deep:"GB300 NVL72 实现了计算托盘与 NVSwitch 交换托盘 100% 原生直接液冷，消除高速交换芯片的高风阻散热需求，让整柜液冷散热占比达到 ~90%。"},sw_pcb:{plain:"交换托盘内部的高速电路板：没有传统交换机前面密密麻麻的插口，所有线路直接向后拉到尾部盲插背板，路径最短、损耗最低。",flow:[{t:"2× NVSwitch 5",c:"#95e600"},{t:"超短低损 PCB",c:"#10b981"},{t:"尾部盲插阵列",c:"#f97316"}],deep:"采用与 Bianca 同级的高速低损耗层压板材，支持 200 Gbps PAM4 信号直连尾部背板连接器，并通过 50V DC 直流母排盲插取电。"},sw_backplane:{plain:"交换托盘尾部的“高频金手指接口排”，推入机柜时直接插进背部铜缆背板盒，瞬间连通全部 72 颗 GPU。",flow:[{t:"交换主板走线",c:"#10b981"},{t:"高密盲插端口",c:"#facc15"},{t:"5,184 根铜缆脊柱",c:"#d97742"}],deep:"浮动自对准连接器容忍机柜微米级机械公差，确保单托盘 14.4 TB/s 双向高速差分信号稳定传输。"},nvlink_spine:{plain:"GB300 最震撼的工程奇迹：把超过 3.2 公里长、5,184 根精密铜线整齐封装在铝盒里贴在机柜背后，实现“零光模块、省 20 kW 电、推卡即连”。",flow:[{t:"72 GPU × 18 链路",c:"#95e600"},{t:"× 4 对双轴铜缆",c:"#d97742"},{t:"= 5,184 根铜缆",c:"#facc15"}],deep:"相比全光方案可节省约 20 kW/柜光模块功耗并消除光电转换延迟与光模块故障点；精确的数学关系为 72×18×4 = 5,184 根双轴差分铜缆（2 TX + 2 RX, 200G PAM4）。"},cart_shroud:{plain:"保护内部 5,184 根铜缆的“精密铝合金装甲壳”，既防止铜线过度弯折衰减信号，又起到电磁屏蔽和工厂预装快换作用。",flow:[{t:"CNC 铝制框架",c:"#94a3b8"},{t:"弯曲半径控制",c:"#d97742"},{t:"工厂预检快装",c:"#76b900"}],deep:"模块化缆盒架构让现场安装完全不需要人工穿线，极大提升万卡 AI 工厂的交付速度与链路一次点亮率。"},cart_bundles:{plain:"在盒内呈优美弧线交织的 5,184 根高速铜缆神经网络，把上方 10 层和下方 8 层计算托盘对称汇聚到正中间 9 层交换托盘。",flow:[{t:"上10 / 下8 托盘",c:"#76b900"},{t:"200G PAM4 无源铜缆",c:"#d97742"},{t:"中央 9 交换托盘",c:"#facc15"}],deep:"每根无源双轴铜缆长度经过严格时延匹配，避免高频率信号偏斜（Skew），以零有源功耗承载 130 TB/s 整柜双向带宽。"},cart_blocks:{plain:"缆盒正面对应 27 层托盘的“浮动式高频插座阵”，让前面推进来的每个托盘像拼乐高一样丝滑精准对准。",flow:[{t:"27 层精确对位",c:"#facc15"},{t:"微米级浮动导销",c:"#94a3b8"},{t:"高频镀金触点",c:"#f97316"}],deep:"采用高耐久镀金高速差分触点，支持节点在生命周期内多次热插拔维护而不劣化 200G PAM4 眼图质量。"},power_shelf:{plain:"机柜的“高压变电站”（上 4 框 + 下 4 框，共 48 块电源砖）：把机房 415V 三相工业电以 >97.5% 超高效率变成 50V 直流电，集中灌给所有芯片。",flow:[{t:"415V 三相交流",c:"#f59e0b"},{t:"48× 5.5kW 钛金 PSU",c:"#facc15"},{t:"50V DC 双区母排",c:"#95e600"}],deep:"总装机容量达 264 kW（8 × 33 kW，N 冗余），内置扩容储能平抑机房供电峰值；前面板配 Power Management Board & BMC 口，尾部配一组 RJ45 接口支持 Power Brake（功率刹车紧急降频）与 OOB 带外管控。"},psu_modules:{plain:"每框前面可单手拔插的 6 块“5.5 kW 钛金电源砖”，坏了哪块直接抽出来换新，整台超级计算机连一毫秒都不会断电。",flow:[{t:"单模块 5.5 kW",c:"#f59e0b"},{t:"效率 >97.5%",c:"#95e600"},{t:"在线热插拔更换",c:"#38bdf8"}],deep:"单模块输出 50V / 110A 直流电，6 模块自动均流并联达 33 kW，前面板配绿色/琥珀色健康指示灯与防误拔锁扣。"},psu_backplane:{plain:"电源框后部的“三相电分配板与智能管家”，负责把工业三相电均匀分给 6 块电源砖，并把功耗、温度实时汇报给顶部管理交换机。",flow:[{t:"三相平衡配电",c:"#f59e0b"},{t:"PMC 智能监控",c:"#38bdf8"},{t:"Redfish / PMBus",c:"#95e600"}],deep:"实时监测输入功率因数、电压纹波与单模块负载电流，配合 NVIDIA Mission Control 实现机柜级功率封顶（Power Capping）与故障预警。"},psu_busbar_clip:{plain:"电源框尾部的大号“镀银紫铜鳄鱼夹”，一推入就死死咬住机柜背部的直流铜排，几百安培电流直接涌入，零电源线束。",flow:[{t:"单框最高 >650A",c:"#facc15"},{t:"镀银高弹性铜夹",c:"#d97742"},{t:"双区 2,800A 母排",c:"#f59e0b"}],deep:"采用低接触电阻镀银多指弹性铜夹设计，显著降低大电流接触压降与温升，支撑全柜 142 kW 连续满载。"},dc_busbar:{plain:"贯穿机柜背部正中央的“50V 高速直流电大动脉”：分成上下两区各扛 1,400A（合共 2,800A = 140 kW），所有托盘直接往上面一夹就来电。",flow:[{t:"上4框 → 上区 1400A",c:"#f59e0b"},{t:"下4框 → 下区 1400A",c:"#facc15"},{t:"合共 2,800A @ 50V",c:"#95e600"}],deep:"由 P = V × I 可知 142 kW @ 50V 需约 2,840A，因此上下各 4 个电源框分区喂给双段 1400A 电解镀银紫铜母排，均衡载流与压降。"},cooling_manifold:{plain:"机柜背后的“红蓝冷水/热水大总管”：蓝管把 25–45°C 温水送进 27 层托盘吸热，红管把 40–48°C 热水送回冷却站，带走整柜 90% 的恐怖热量！",flow:[{t:"CDU 蓝管供液 25–45°C",c:"#38bdf8"},{t:"27对无滴漏盲插 QD",c:"#cbd5e1"},{t:"红管回液 40–48°C",c:"#f43f5e"}],deep:"支持 ASHRAE W45 温水直冷，多数地区全年大部分时间无需开启高耗电冷水机组即可自然冷却（PUE < 1.10），单柜流量 59–177 LPM，底部配全周漏液感应绳。"},cool_supply:{plain:"左侧蓝色大水管：专门把来自 CDU 的干净低温冷却液，均匀分配给 18 个计算托盘和 9 个交换托盘。",flow:[{t:"316L 不锈钢总管",c:"#38bdf8"},{t:"25–45°C 进液",c:"#0ea5e9"},{t:"59–177 LPM 均流",c:"#7dd3fc"}],deep:"采用耐腐蚀 316L 不锈钢管体，配合压差均衡流道设计确保机柜最顶部 U42 与最底部 U16 托盘获得一致的冷却液流量。"},cool_return:{plain:"右侧红色大水管：专门回收流经 72 颗 GPU 与 36 颗 CPU 后吸收了 ~128 kW 热量的高温冷却液，送回 CDU 散热。",flow:[{t:"吸热后 40–48°C",c:"#f43f5e"},{t:"ΔT ≈ 10–15°C",c:"#fb7185"},{t:"回流 CDU 换热",c:"#f97316"}],deep:"较高的回液温度反而大幅提升数据中心室外干冷器/冷却塔的换热温差效率，甚至可用于园区余热回收供暖。"},cool_qd:{plain:"“拔掉一滴水都不漏”的精密快插水阀：抽出托盘瞬间阀门自动双向锁死，推回去自动顶开流水，让液冷机柜像普通电脑一样敢带电带液热维护。",flow:[{t:"推入自动导通",c:"#38bdf8"},{t:"拔出零滴漏闭锁",c:"#95e600"},{t:"底部漏液感应报警",c:"#f43f5e"}],deep:"每对无滴漏盲插快接头 (Dripless Blind-Mate QD) 经过数千次插拔寿命验证，底座集成电容式/电阻式漏液感应绳，毫秒级上报 BMC 并联动 CDU 关阀。"},bbu_shelf:{plain:"机柜底部的“瞬时稳压超级电容罐”：大模型同步计算时电流会在千分之一秒内暴涨，它立刻毫秒级放电补峰，防止把机房电网和变压器拉跳闸！",flow:[{t:"AI 突发功率尖峰",c:"#f43f5e"},{t:"65 J/GPU <1ms 补能",c:"#a855f7"},{t:"电网冲击降 ~30%",c:"#95e600"}],deep:"整柜内置约 4.68 kJ 局部超级电容 + 备电模组，直接挂在 50V DC 直流母排上，平抑分布式训练 AllReduce 引起的微秒/毫秒级剧烈负载阶跃。"},cool_bbu:{plain:"成排可抽换的高功率超级电容与电池模块，专门吸收 AI 算力突发电流尖峰并提供短时保电。",flow:[{t:"超级电容模组",c:"#a855f7"},{t:"50V DC 母排并联",c:"#facc15"},{t:"削峰 ~30% 稳电网",c:"#95e600"}],deep:"在 142 kW 标称 / 155 kW 峰值运行下，可将上游数据中心配电母线与变压器看到的峰值冲击大幅平滑，降低基础设施扩容成本。"},tor_mgmt:{plain:"放在机柜最顶上的 2 台“机柜总控监控交换机”：所有 18 屉主板健康状态、电源温度、漏液传感器全通过它汇报给运维大屏。",flow:[{t:"18× BMC + 8× 电源",c:"#94a3b8"},{t:"2× SN2201 (U47–48)",c:"#38bdf8"},{t:"Mission Control 大屏",c:"#95e600"}],deep:"每台 SN2201 提供 48× 1GbE RJ45（柜内出厂预插管理线）+ 4× 100GbE QSFP28 上联口，且采用机柜内部 50V DC 母排冗余供电。"},dual_rail_optics:{plain:"连接两台机柜的“四车道空中光速立交桥”：同编号 GPU（如两柜所有 GPU 0）走同一条轨道直连同一台交换机，跨柜通信只需 1 跳绝不堵车！",flow:[{t:"72× 800G (机柜#1)",c:"#76b900"},{t:"72 Y线或144 MPO",c:"#00f5d4"},{t:"1-Hop 57.6单/115.2双 Tb/s",c:"#38bdf8"}],deep:"按 Rail 0–3 轨道对齐后，跨柜 AllReduce 无需跨越 Spine 层即可在叶交换机单跳完成，且可用 72 根 1拖2 Y 型高速分支线大幅减少理线复杂度。"},dual_net_rack:{plain:"摆在两台机柜正中间的“超级路由器机柜”：放正中间让左右两柜光纤长度对称且最短，上层管 GPU 计算、中层管存储、底层管监控，三网彻底隔离。",flow:[{t:"1× Q3400 / 2× Q3200",c:"#00f5d4"},{t:"2× SN5600 存储",c:"#a855f7"},{t:"2× OOB 管理汇聚",c:"#38bdf8"}],deep:"双柜 144 个 800G 口刚好插满 1 台 4U Q3400（72 个双口 1.6T 笼）；若追求 4 轨道故障域物理隔离则用 2 台 2U Q3200（4×36 口），零 Spine 即可全线速无阻塞。"},dual_cdu_loop:{plain:"摆在机柜旁边的“大型冷热交换水站”：必须用粗红蓝管把两台机柜“并联”起来（绝不能串联），保证第二台机柜喝到的也是同样冰凉的水！",flow:[{t:"600kW+ In-Row CDU",c:"#38bdf8"},{t:"蓝并供 / 红并回",c:"#f43f5e"},{t:"每柜独立隔离球阀",c:"#facc15"}],deep:"内置双冗余变频水泵与不锈钢板式换热器，将二次侧去离子冷却液的热量交换给数据中心一次侧冷冻水；独立隔离球阀保证单柜关阀维修时另一台继续满载训练。"},dual_power_busway:{plain:"架在机柜列头顶上的“两条工业高压空中输电轨”（A 路 + B 路双备份），每台机柜从头顶独立接电，总计轻松扛住近 300 kW 功率。",flow:[{t:"A+B 415V 三相母线",c:"#f59e0b"},{t:"顶部插接箱下电",c:"#facc15"},{t:"双柜 284kW (峰310kW)",c:"#95e600"}],deep:"每台 GB300 标称 142 kW、建议母线按单柜 192 kW 预留余量；双路 A+B 冗余确保一路机房供电检修时另一路无缝接管全部负载。"},dual_storage_oob:{plain:"独立于计算网的“后勤补给线 + 电话热线”：紫色光纤给 36 块 BlueField-3 读写训练数据和保存进度，蓝色上联线把 4 台管理交换机汇总到中控室。",flow:[{t:"36× 双口 BF-3 (72口)",c:"#a855f7"},{t:"28.8单/57.6双 Tb/s",c:"#c084fc"},{t:"4根 SN2201 管理上联",c:"#38bdf8"}],deep:"计算网与存储网物理隔离，防止大规模 Checkpoint 落盘流量抢占 GPU 分布式训练的微秒级 AllReduce 通信带宽。"},dual_rack_1:{plain:"第一台完整 GB300 NVL72（72 颗 B300 GPU），内部自成 130 TB/s 铜缆超算域，对外经 72 个 800G 光口与机柜 #2 协同作战。",flow:[{t:"72× B300 + 36× Grace",c:"#76b900"},{t:"柜内 130 TB/s*",c:"#f97316"},{t:"对外 57.6单 Tb/s",c:"#00f5d4"}],deep:"可单独跑完 671B–万亿级参数模型推理与微调，或与机柜 #2 合并为 144 GPU / 41.4 TB HBM3e 集群进行更大批次训练。"},dual_rack_2:{plain:"第二台完整 GB300 NVL72（另外 72 颗 B300 GPU），与机柜 #1 对称部署在网络柜两侧，合体输出 2.88 ExaFLOPS FP4 算力！",flow:[{t:"72× B300 + 36× Grace",c:"#76b900"},{t:"柜内 130 TB/s*",c:"#f97316"},{t:"双柜合计 144 GPU",c:"#38bdf8"}],deep:"双柜合并拥有 41.4 TB HBM3e + 34.6 TB LPDDR5X = 76 TB 统一高速内存池，是搭建 NVIDIA DGX SuperPOD 的经典双机柜最小扩展单元。"}},t0=[{step:"01",level:"小白入门",levelColor:"#38bdf8",title:"先看全局：为什么需要一台 1.58 吨的 48U 超级机柜？",summary:"过去买服务器是一台台散装拼凑，跨机器通信慢如蜗牛。GB300 NVL72 直接把 72 颗 B300 GPU + 36 颗 Grace CPU 打包成一台「逻辑上的单颗巨型 GPU」，整柜拥有 20.7 TB HBM3e 显存与 1.44 ExaFLOPS FP4 算力。",keyFacts:["48U MGX 机柜 (2.5m 高 · 1.58 吨)","上10计算 + 中9交换 + 下8计算","72× B300 + 36× Grace = 1 巨型域"],jumpLabel:"👉 去 3D 观察 48U 整机柜",jumpAction:{mode:"rack",explode:.45,bandwidth:!1}},{step:"02",level:"核心架构",levelColor:"#76b900",title:"拆开抽屉：双 Bianca 主板上 CPU 与 GPU 如何合体？",summary:"拉开任意一个 1U 计算托盘，里面对称躺着 2 块 24 层 Bianca 主板。每颗 72 核 Grace CPU 贴身带 480 GB 内存，用 900 GB/s* NVLink-C2C 直连 2 颗双硅片 B300 GPU（每卡 288 GB HBM3e @ 8 TB/s），上方压着 6 块微通道纯铜液冷板。",keyFacts:["双硅片 NV-HBI 10 TB/s 双向","单卡 288GB HBM3e · 15稠/20稀 PF","Grace ↔ B300 每卡 450 GB/s* C2C"],jumpLabel:"👉 去 3D 拆解 Bianca 主板爆炸图",jumpAction:{mode:"compute",explode:.78,bandwidth:!0}},{step:"03",level:"互联奇迹",levelColor:"#f97316",title:"72 卡怎么零延迟互通？5,184 根无源铜缆 + 18 颗 NVSwitch",summary:"传统机柜靠工人手工插线根本不可能连 72 张卡。NVIDIA 把 5,184 根总长超 3.2 公里的无源铜缆预装在背部铝盒里，直插中央 9 个交换托盘（18 颗 NVSwitch 5），0 光模块、省电 ~20 kW，全柜任意两卡 1,800 GB/s* 双向直通！",keyFacts:["72 GPU × 18 链路 × 4 对 = 5,184 铜缆","18 颗 NVSwitch × 72 口 = 130 TB/s*","带宽是 PCIe Gen6 的 7 倍"],jumpLabel:"👉 去 3D 看铜缆背板盒爆炸图",jumpAction:{mode:"cartridge",explode:.75,bandwidth:!0}},{step:"04",level:"网卡与总线",levelColor:"#00f5d4",title:"如何喂饱怪兽？ConnectX-8 内置 PCIe 6 交换机 & GDS",summary:"每个托盘前置 4 颗 800G ConnectX-8 超级网卡，业界首次在网卡内集成 48-lane PCIe Gen6 交换机（省掉外置交换芯片），让 800G 外网包与前端 8× E1.S 固态硬盘绕过 CPU 直写 B300 HBM3e（GPUDirect RDMA + GDS）。",keyFacts:["CX-8 内置 48-Lane PCIe Gen6 交换","PCIe6 x16: 128单 / 256双 GB/s","BlueField-3 卸载存储/安全杂活"],jumpLabel:"👉 打开 CX-8 / PCIe 6 协议深潜",jumpAction:{modalTab:"protocols"}},{step:"05",level:"供电与液冷",levelColor:"#f59e0b",title:"142 kW 怎么不跳闸不烧焦？50V 双区母排 + 90% 液冷 + 超级电容",summary:"1 台 GB300 顶 15 台传统机柜耗电！上下共 8 个 33 kW 电源框把 415V 三相电转为 50V DC 汇入双区 2,800A 母排；65 J/GPU 超级电容毫秒级削峰 ~30%；90% 热量靠红蓝水管 25–45°C 温水直接液冷带走。",keyFacts:["8× 33kW 电源框 (48 块 5.5kW 钛金)","双区 50V DC 2,800A · 65 J/GPU 削峰","90% DLC 液冷 · 59–177 LPM 无滴漏"],jumpLabel:"👉 去 3D 看液冷分水器 & 超级电容",jumpAction:{mode:"cooling",explode:.72,bandwidth:!0}},{step:"06",level:"集群大师",levelColor:"#a855f7",title:"两台到 128 台怎么建 AI 工厂？双柜互联 & 官方 SuperPOD (1–16 SU)",summary:"两台机柜用 1× Q3400（72 Y线/144 MPO）即可 1-Hop 无阻塞互联；而按官方 DGX SuperPOD RA，标准积木 1 SU = 8 台机柜（576 GPU / 1.2 MW，8× Q3400-RD + 4× SN5600D），沿两层 Fat-Tree 可平滑扩至 16 SU（128 柜 / 9,216 GPU），配合 5 层 Mission Control + Run:ai 闭环自治！",keyFacts:["1 SU = 8 柜 · 576 GPU · 1.2 MW","最大 16 SU = 128 柜 · 9,216 GPU","5 层 Mission Control + Run:ai + UFM/NMX-M"],jumpLabel:"👉 去 3D 看双机柜 144-GPU 互联",jumpAction:{mode:"dual",explode:.35,bandwidth:!0}}],R0=[{term:"Scale-Up vs Scale-Out",plain:"Scale-Up = 机柜内把 72 张卡用 NVLink 铜缆合成 1 张巨卡 (130 TB/s*)；Scale-Out = 机柜间用 800G 光纤把几十台机柜连成集群。"},{term:"单向 vs 双向带宽",plain:"单向 (Uni) = 只算发或只算收；双向 (Bi) = 发 + 收同时跑满。例如 ConnectX-8 标称 800 Gb/s 是单向 (100 GB/s)，双向是 1.6 Tb/s (200 GB/s)；NVLink 5 标称 1.8 TB/s 是双向 (单向 900 GB/s)。"},{term:"GB/s vs Gb/s",plain:"大 B 是字节 (Byte)，小 b 是比特 (bit)，1 B = 8 b。所以 800 Gb/s 网络口除以 8 = 100 GB/s 单向字节吞吐。"},{term:"FP4 稠密 vs 稀疏",plain:"稠密 (Dense) 是实打实每个权重都算（GB300 单柜 1.08 EF，比 GB200 提升 50%）；稀疏 (Sparse) 利用 2:4 结构剪枝跳过一半 0 值达到 1.44 EF。"},{term:"HBM3e vs LPDDR5X",plain:"HBM3e 是焊在 GPU 旁边的 3D 堆叠超快显存 (8 TB/s, 288GB/卡)；LPDDR5X 是给 Grace CPU 用的低功耗大内存 (384 GB/s, 480GB/颗)，两者靠 C2C 合体成 ~38 TB 统一快存。"},{term:"GPUDirect RDMA / GDS",plain:"传统数据必须先拷进 CPU 内存再转给 GPU；RDMA 让网卡数据直写 GPU 显存，GDS 让 NVMe 硬盘数据经 CX-8 直写 GPU 显存，全程零 CPU 拷贝！"},{term:"SHARP v4 网内计算",plain:"传统多卡同步要来回发两遍梯度；SHARP 让 NVSwitch 和 Q3400 交换芯片在转发途中直接把数据加总好再广播回去，通信量直接砍半。"},{term:"DLC 液冷 & CDU 并联",plain:"DLC 是冷却液直接流过贴在芯片上的铜板 (带走 90% 热量)；多台机柜接 CDU 必须并联分水，绝不能串联（否则后面的机柜全喝前面排出的热水）。"}],O0={rack:[{id:"bw_rack_nvlink",group:"nvlink",title:"GPU ↔ NVSwitch (柜内 Scale-Up)",value:"130 TB/s 双向",sub:"单向 65 TB/s · 单卡 900单/1800双 GB/s (5,184铜缆)",color:"#95e600",from:new e(.05,1.8,-.46),fromOff:new e(0,.08,-.68),to:new e(.05,1.28,-.46),toOff:new e(0,0,-.68),arcVec:new e(.28,0,-.35)},{id:"bw_rack_scaleout",group:"network",title:"ConnectX-8 跨柜出口 (72× 800G)",value:"57.6 Tb/s 单向",sub:"单向 7.2 TB/s · 双向 115.2 Tb/s (14.4 TB/s)",color:"#38bdf8",from:new e(.14,1.88,.54),fromOff:new e(0,.08,.45),to:new e(.14,1.02,.54),toOff:new e(0,-.08,.45),arcVec:new e(.45,0,.32)},{id:"bw_rack_hbm",group:"memory",title:"整柜 HBM3e + LPDDR5X 内存带宽",value:"576 TB/s HBM3e",sub:"72× 8 TB/s + 36× 384 GB/s (13.8 TB/s CPU内存)",color:"#00f5d4",from:new e(-.18,1.88,.52),fromOff:new e(0,.1,.48),to:new e(-.18,1.56,.52),toOff:new e(0,.04,.48),arcVec:new e(-.42,.08,.25)},{id:"bw_rack_power",group:"power",title:"50V DC 直流母排 (上下分区各1400A)",value:"142 kW / 2800A",sub:"8× 33kW 电源框 (峰值 155kW · 效率 >97.5%)",color:"#f59e0b",from:new e(0,2.15,-.39),fromOff:new e(0,.16,-.34),to:new e(0,.72,-.39),toOff:new e(0,-.16,-.34),arcVec:new e(-.35,0,-.25)},{id:"bw_rack_cooling",group:"power",title:"红蓝液冷分水器换热回路",value:"~128 kW DLC",sub:"90% 液冷 · 25–45°C 进液 · 59–177 LPM 流量",color:"#f43f5e",from:new e(-.265,.35,-.46),fromOff:new e(-.38,0,-.22),to:new e(.265,.35,-.46),toOff:new e(.38,0,-.22),arcVec:new e(0,-.18,-.48)}],compute:[{id:"bw_c_die2die",group:"nvlink",title:"B300 双硅片直连 (Die ↔ Die)",value:"10 TB/s 双向",sub:"单向 5 TB/s · NV-HBI CoWoS-L 硅桥",color:"#facc15",from:new e(.28,.02,-.46),fromOff:new e(0,.08,0),to:new e(.41,.02,-.46),toOff:new e(0,.08,0),arcVec:new e(.18,.28,-.12)},{id:"bw_c_hbm",group:"memory",title:"B300 ↔ 8× HBM3e 显存",value:"8 TB/s 聚合",sub:"288 GB 12-Hi HBM3e / GPU (托盘 32 TB/s)",color:"#00f5d4",from:new e(.35,.02,-.04),fromOff:new e(0,.08,0),to:new e(.46,.02,.06),toOff:new e(0,.08,0),arcVec:new e(.32,.2,.06)},{id:"bw_c_c2c",group:"memory",title:"Grace CPU 1 ↔ B300 GPU 0 / 1",value:"450 GB/s ×2 双向",sub:"单卡 225单/450双 · 单CPU合计 450单/900双 GB/s",color:"#95e600",from:new e(-.345,.03,.36),fromOff:new e(0,.08,.06),to:new e(-.345,.03,-.04),toOff:new e(0,.08,0),arcVec:new e(-.28,.26,0)},{id:"bw_c_cpu2cpu",group:"memory",title:"Grace CPU 1 ↔ Grace CPU 2",value:"统一内存一致性域",sub:"NVL72 经 NVLink 域寻址 (NVL4 直连型为 300 GB/s 双)",color:"#38bdf8",from:new e(-.345,.03,.36),fromOff:new e(0,.08,.06),to:new e(.345,.03,.36),toOff:new e(0,.08,.06),arcVec:new e(0,.34,.05)},{id:"bw_c_lpddr",group:"memory",title:"Grace CPU ↔ 480GB LPDDR5X",value:"384 GB/s 聚合",sub:"480GB高密版 384GB/s (120/240GB版 512GB/s)",color:"#a855f7",from:new e(.345,.03,.36),fromOff:new e(0,.08,.06),to:new e(.46,.02,.54),toOff:new e(0,.08,.06),arcVec:new e(.46,.12,.18)},{id:"bw_c_nvlink5",group:"nvlink",title:"B300 ↔ NVSwitch 5 交换背板",value:"1,800 GB/s 双向",sub:"单向 900 GB/s · 托盘4卡 3.6单/7.2双 TB/s",color:"#f97316",from:new e(-.345,.03,-.46),fromOff:new e(0,.08,0),to:new e(-.34,.02,-1.06),toOff:new e(0,0,-.45),arcVec:new e(-.22,.24,-.1)},{id:"bw_c_cx8",group:"network",title:"B300 ↔ CX-8 (PCIe Gen6 x16 + 800G)",value:"PCIe6 256双 · 800G单",sub:"内置48-lane PCIe6交换 · GPUDirect RDMA/GDS",color:"#38bdf8",from:new e(.345,.03,.36),fromOff:new e(0,.08,.06),to:new e(.48,.04,.84),toOff:new e(0,.18,.38),arcVec:new e(.24,.26,.05)},{id:"bw_c_bf3",group:"network",title:"BlueField-3 DPU (双口 400G)",value:"400 Gb/s×2 单向",sub:"单口 50单/100双 GB/s · 对接存储与前端网",color:"#ec4899",from:new e(0,.02,.78),fromOff:new e(0,-.08,.56),to:new e(-.08,0,1.04),toOff:new e(0,-.08,.56),arcVec:new e(.05,.16,.28)}],dual:[{id:"bw_d_scaleout",group:"network",title:"跨机柜计算网 (柜1 ↔ Q3400/Q3200 ↔ 柜2)",value:"57.6单 / 115.2双 Tb/s",sub:"72根Y型线或144根MPO (单向7.2TB/s · 双向14.4TB/s)",color:"#00f5d4",from:new e(-1.32,2.68,.45),fromOff:new e(0,.46,.22),to:new e(1.32,2.68,.45),toOff:new e(0,.46,.22),arcVec:new e(0,.42,.28)},{id:"bw_d_r1_nvlink",group:"nvlink",title:"机柜 #1 内部 GPU ↔ GPU (Scale-Up)",value:"130 TB/s 双向",sub:"单向 65 TB/s · 单卡 900单/1800双 GB/s",color:"#95e600",from:new e(-1.38,1.95,.55),fromOff:new e(-.38,0,0),to:new e(-1.38,.95,.55),toOff:new e(-.38,0,0),arcVec:new e(-.55,0,.35)},{id:"bw_d_r2_nvlink",group:"nvlink",title:"机柜 #2 内部 GPU ↔ GPU (Scale-Up)",value:"130 TB/s 双向",sub:"单向 65 TB/s · 单卡 900单/1800双 GB/s",color:"#95e600",from:new e(1.38,1.95,.55),fromOff:new e(.38,0,0),to:new e(1.38,.95,.55),toOff:new e(.38,0,0),arcVec:new e(.45,0,.35)},{id:"bw_d_storage",group:"network",title:"BlueField-3 ↔ Spectrum-X 存储网",value:"28.8 Tb/s 单向",sub:"72× 400Gb/s (双柜36双口DPU · 单柜14.4Tb/s单向)",color:"#a855f7",from:new e(-1.18,1.32,.55),fromOff:new e(0,.28,.36),to:new e(0,1.32,.55),toOff:new e(0,0,0),arcVec:new e(0,-.18,.45)},{id:"bw_d_cdu",group:"power",title:"In-Row CDU 液冷并联干管",value:"~255 kW DLC",sub:"600kW+ CDU · 双柜并联 (120–350 LPM)",color:"#f43f5e",from:new e(2.42,.38,-.82),fromOff:new e(.28,0,-.52),to:new e(-1.38,.38,-.82),toOff:new e(.28,0,-.52),arcVec:new e(0,.42,-.55)},{id:"bw_d_power",group:"power",title:"顶部 A+B 双路 415V 母线槽",value:"284 kW (峰 310kW)",sub:"双柜独立插接箱下电 · 415V 3-Phase",color:"#f59e0b",from:new e(-1.38,2.98,-.24),fromOff:new e(0,.65,-.12),to:new e(2.42,2.98,-.24),toOff:new e(0,.65,-.12),arcVec:new e(0,.38,-.18)}],switch:[{id:"bw_sw_asic",title:"双 NVSwitch 5 芯片聚合交换容量",value:"14.4 TB/s",sub:"单芯片 7.2 TB/s · 72× 200G 通道 · SHARP v4",color:"#95e600",from:new e(-.34,.04,-.04),fromOff:new e(0,.12,0),to:new e(.34,.04,-.04),toOff:new e(0,.12,0),arcVec:new e(0,.28,.22)},{id:"bw_sw_backplane",title:"NVSwitch → 尾部盲插铜缆阵列",value:"14.4 TB/s 双向",sub:"9 托盘合共 130 TB/s 全机柜无阻塞交换",color:"#f97316",from:new e(.34,.04,-.04),fromOff:new e(0,.12,0),to:new e(.25,.02,-.98),toOff:new e(0,0,-.45),arcVec:new e(.25,.24,-.1)}],cartridge:[{id:"bw_cart_total",title:"5,184 根无源铜缆脊柱总带宽",value:"130 TB/s",sub:"200 Gbps PAM4 / 通道 · 相比光方案省电 ~20 kW",color:"#f97316",from:new e(-.32,.78,.06),fromOff:new e(0,0,0),to:new e(.32,-.78,.06),toOff:new e(0,0,0),arcVec:new e(.55,0,.35)}],power:[{id:"bw_pwr_shelf",title:"单框 6× 5.5kW 钛金 PSU 汇流",value:"33 kW / 660A",sub:"415V 3-Phase AC → 50V DC · 效率 >97.5%",color:"#f59e0b",from:new e(-.35,.04,.45),fromOff:new e(0,.02,.5),to:new e(0,.04,-.85),toOff:new e(0,0,-.52),arcVec:new e(-.35,.38,0)}],cooling:[{id:"bw_cool_loop",title:"单柜直接液冷散热回路 (90% DLC)",value:"~128 kW 液冷",sub:"25–45°C 蓝管进 → 40–48°C 红管出 · 59–177 LPM",color:"#38bdf8",from:new e(-.62,.45,-.25),fromOff:new e(-.38,.05,-.18),to:new e(.62,.45,-.25),toOff:new e(.38,.05,-.18),arcVec:new e(0,.55,.35)},{id:"bw_cool_bbu",title:"超级电容 / BBU 瞬态削峰放电",value:"65 J/GPU (<1 ms)",sub:"整柜 ~4.68 kJ · 削减 ~30% 电网突发尖峰",color:"#a855f7",from:new e(-.35,.18,.55),fromOff:new e(0,.08,.42),to:new e(.35,.18,.55),toOff:new e(0,.08,.42),arcVec:new e(0,.32,.35)}]},F0=[{id:"guide",label:"🎓 从零到大师导览"},{id:"superpod",label:"🏢 SuperPOD RA 全景 (1–16 SU)"},{id:"compute",label:"⚡ 算力与 AI 性能"},{id:"silicon",label:"❖ B300 & Grace 芯片"},{id:"bandwidth",label:"⇄ 互联带宽 & 拓扑图"},{id:"protocols",label:"🔌 CX-8 / PCIe 6 / NVLink 5"},{id:"power",label:"🔋 供电与能耗拆解"},{id:"thermal",label:"❄ 液冷与散热工程"},{id:"compare",label:"⚖ GB200 vs GB300"},{id:"anatomy",label:"🏗️ 机柜解剖 & 软件栈"}],$0={compute:{intro:"NVIDIA GB300 NVL72（Blackwell Ultra）专为万亿参数 MoE 大模型推理、Test-Time Scaling 深度思考与 Agentic AI 工厂设计，单机柜稀疏 FP4 算力突破 1.44 ExaFLOPS（百亿亿次），推理吞吐相比 Hopper 提升最高 50×。",highlights:[{k:"单柜 FP4 稠密 (+50%)",v:"1.08 ExaFLOPS",sub:"1,080 PFLOPS (较 GB200 720 PF 提升 1.5×)"},{k:"单柜 FP4 稀疏峰值",v:"1.44 ExaFLOPS",sub:"1,440 PFLOPS (单卡 15稠 / 20稀 PF)"},{k:"双柜 144-GPU FP4",v:"2.16 / 2.88 EF",sub:"稠密 2.16 EF · 稀疏 2.88 EF"},{k:"统一高速内存池",v:"~38 TB / 柜",sub:"20.7 TB HBM3e + 17.3 TB LPDDR5X"}],tableHeaders:["计算精度格式","单卡 B300 GPU (稠密 / 稀疏)","1U 托盘 4× GPU","单柜 NVL72 (72× GPU)","双柜集群 (144× GPU)"],tableRows:[["FP4 Tensor Core","15 / 20 PFLOPS","60 / 80 PFLOPS","1.08 / 1.44 ExaFLOPS","2.16 / 2.88 ExaFLOPS"],["FP8 / FP6 Tensor Core","5 / 10 PFLOPS","20 / 40 PFLOPS","360 / 720 PFLOPS","720 / 1,440 PFLOPS"],["BF16 / FP16 Tensor Core","2.5 / 5 PFLOPS","10 / 20 PFLOPS","180 / 360 PFLOPS","360 / 720 PFLOPS"],["TF32 Tensor Core","1.25 / 2.5 PFLOPS","5 / 10 PFLOPS","90 / 180 PFLOPS","180 / 360 PFLOPS"],["FP32 (非 Tensor)","83 TFLOPS","332 TFLOPS","~6.0 PFLOPS","~12.0 PFLOPS"],["FP64 / FP64 Tensor","1.4 TFLOPS","5.6 TFLOPS","~100 TFLOPS","~200 TFLOPS"]],notes:["• Blackwell Ultra (B300) 相比 B200 将注意力机制（Attention Layer）推理吞吐翻倍（2×），并新增增强型微张量缩放（Micro-Tensor Scaling），大幅降低 FP4 量化精度损失。","• 凭借单柜 20.7 TB HBM3e，DeepSeek-R1 671B、万亿级 MoE 模型的全量权重 + 超长上下文 KV Cache 可完全常驻显存，无需跨节点切分即可获得极低 TTFT 与超高 Token/s 生成速度。"]},silicon:{intro:"每块 Bianca 主板将 1 颗 72 核 Arm Grace CPU 与 2 颗双满光罩封装的 Blackwell Ultra B300 GPU 融合成超级芯片架构；每个 1U 托盘含 2 块 Bianca 板，整柜共 72× B300 + 36× Grace + 18× NVSwitch 5。",cards:[{badge:"BLACKWELL ULTRA GPU · ×72 / RACK",title:"NVIDIA B300 Tensor Core GPU",items:[["制程与封装","台积电 TSMC 4NP + CoWoS-L 双满光罩硅片"],["晶体管规模","2,080 亿+ 晶体管 (双 Die 统一逻辑 GPU)"],["Die-to-Die 互联","10 TB/s NV-HBI 硅桥 (零缓存一致性延迟)"],["显存配置","288 GB HBM3e (8× 12-Hi 堆栈, 较 B200 +50%)"],["单卡显存带宽","8 TB/s (整柜聚合 HBM3e 带宽 576 TB/s)"],["NVLink 5 通道","18× 200G 通道 = 1.8 TB/s 双向 / GPU"],["单卡热设计功耗","1,400 W TDP (微通道纯铜板直接液冷)"]]},{badge:"HOST CPU · ×36 / RACK (2,592 CORES)",title:"NVIDIA Grace CPU (Arm Neoverse V2)",items:[["核心规模","72 核 Armv9 Neoverse V2 / CPU (整柜 2,592 核)"],["片上缓存","117 MB 共享 L3 缓存 + 每核 1 MB L2"],["板载内存","480 GB LPDDR5X ECC / CPU (整柜 17.3 TB)"],["CPU 内存带宽","384 GB/s (480GB高密版; 120/240GB版 512 GB/s · 整柜 ~13.8 TB/s)"],["CPU ↔ GPU 总线","单CPU 900 GB/s 双向 (450单向) · 每GPU 450双/225单 GB/s"],["单颗功耗","~300 W TDP (与 B300 同回路直接液冷)"],["核心作用","零拷贝主机内存池扩展、数据预处理与任务调度"]]},{badge:"SWITCH & NETWORKING SILICON",title:"NVSwitch 5 + ConnectX-8 + BlueField-3",items:[["NVSwitch 5 (×18)","TSMC 4NP · 500亿晶体管 · 72口×100GB/s = 7.2 TB/s双向 · 前置 2×COMe RJ45(NVOS) + BMC + Leak口 · NMX-M 管理"],["ConnectX-8 (×72)","每GPU独享 800 Gb/s XDR IB 单向 (1.6 Tb/s 双向) · 内置 48-Lane PCIe Gen6 交换"],["BlueField-3 (×18)","DGX 标配每托盘 1× BF3240 (2×400G)：口1专供 400G RoCEv2 存储 (/31)，口2专供 ≥200G 带内管理"],["本地 NVMe 存储","DGX 标配 4× 3.84TB E1.S NVMe (RAID0) + 1× 1.92TB M.2 OS 系统盘 (OEM 最高支持 8× E1.S)"]]}]},bandwidth:{intro:"AI 算力的核心瓶颈在于数据搬运。以下严格区分【单向 (Unidirectional) / 双向 (Bidirectional)】以及【字节 B/s / 比特 b/s (1 Byte = 8 bits)】，完整核对 GB300 NVL72 从芯片内部到跨机柜的 8 级互联带宽：",bars:[{label:"整柜 NVLink 5 聚合交换域 (72 GPU)",val:"单向 65 TB/s · 双向 130 TB/s",pct:100,color:"#95e600",proto:"精确值 64.8单 / 129.6双 TB/s · 18× NVSwitch 5 · 5,184 根无源铜缆"},{label:"B300 双硅片桥接 (Die A ↔ Die B)",val:"单向 5 TB/s · 双向 10 TB/s",pct:86,color:"#facc15",proto:"NV-HBI CoWoS-L 硅中介层直连 · 统一单逻辑 GPU"},{label:"B300 GPU ↔ 8× HBM3e 显存 (单卡)",val:"8 TB/s 聚合总线",pct:78,color:"#00f5d4",proto:"288 GB 12-Hi HBM3e · 整柜 72 卡合计 576 TB/s (20.7 TB)"},{label:"单 GPU ↔ NVLink 5 交换网 (18 链路)",val:"单向 900 GB/s · 双向 1,800 GB/s",pct:58,color:"#f97316",proto:"单链路 50单/100双 GB/s · 1U 托盘 4 卡合计 3.6单 / 7.2双 TB/s"},{label:"Grace CPU ↔ 2× B300 (NVLink-C2C)",val:"单CPU 450单 / 900双 GB/s",pct:46,color:"#76b900",proto:"均分到单卡 GPU 为 225 GB/s 单向 / 450 GB/s 双向"},{label:"Grace CPU ↔ 480GB LPDDR5X ECC",val:"384 GB/s 聚合总线",pct:36,color:"#a855f7",proto:"480GB 高密版 384 GB/s (整柜 36 CPU 合计 13.8 TB/s); 120/240GB 版为 512 GB/s"},{label:"单 GPU 跨机柜 ConnectX-8 (800G OSFP)",val:"单向 100 GB/s · 双向 200 GB/s",pct:26,color:"#38bdf8",proto:"800 Gb/s 单向 = 1.6 Tb/s 双向 · 单柜 72口 = 57.6单/115.2双 Tb/s (7.2单/14.4双 TB/s)"},{label:"单口 BlueField-3 DPU 存储/前端 (400G)",val:"单向 50 GB/s · 双向 100 GB/s",pct:18,color:"#ec4899",proto:"400 Gb/s 单向 = 800 Gb/s 双向 · 双柜 72口 = 28.8 Tb/s 单向 (3.6 TB/s 单向)"}]},power:{intro:"单台 GB300 NVL72 满载标称功耗达 132–142 kW（瞬态峰值 EDPp 约 155 kW，建议机房母线预留 192 kW），几乎相当于 15 台传统风冷服务器机柜的总功耗，因此全面转向 415V 三相转 50V DC 集中母排 + 超级电容削峰架构。",breakdown:[{name:"72× B300 GPU (1,400 W/卡)",kw:100.8,pct:71,color:"#76b900"},{name:"36× Grace CPU (~300 W/颗)",kw:10.8,pct:7.6,color:"#00f5d4"},{name:"18× NVSwitch 5 (~500 W/颗)",kw:9,pct:6.3,color:"#facc15"},{name:"ConnectX-8 / BF-3 / SSD / 风扇 / 电源转换损耗",kw:21.4,pct:15.1,color:"#f59e0b"}],specs:[{k:"整柜标称功耗",v:"132 – 142 kW",sub:"双柜约 284 kW"},{k:"瞬态峰值 (EDPp)",v:"~155 kW",sub:"建议母线预留 192 kW"},{k:"电源框配置",v:"8× 1U 33 kW",sub:"48× 5.5 kW 钛金 PSU (共 264 kW 冗余)"},{k:"柜内直流母排",v:"50V DC · 上下各 1400A",sub:"双区合共 2,800A (140 kW) 盲插铜母排"},{k:"AC-DC 转换效率",v:"> 97.5%",sub:"80PLUS Titanium 415V 三相输入"},{k:"超级电容 / BBU 削峰",v:"~65 J / GPU",sub:"毫秒级补能，削减 ~30% 电网突发尖峰"}],notes:["• 传统服务器每台自带独立 AC-DC 电源，浪费空间且效率偏低；GB300 NVL72 将供电全部集中到上下 8 个 1U 电源框，所有计算与交换托盘尾部通过大电流镀银夹片盲插在背部 50V DC 母排上。","• 大模型分布式训练 AllReduce 同步瞬间，72 颗 GPU 功耗可在微秒级内从 40 kW 飙升至 150 kW+；新增的超级电容储能单元（~65 J/GPU）在瞬态瞬间放电缓冲，大幅减轻上游变压器与发电机冲击。"]},thermal:{intro:"单托盘高达 6.5–7.2 kW 的极端热流密度已彻底超越风冷物理极限。GB300 NVL72 采用 90% 直触式微通道液冷 (DLC) + 10% 辅助风冷的混合散热方案，支持高达 45°C 温水冷却，可实现极低 PUE (<1.10) 与全年大部分时间免费自然冷却。",split:{liquidPct:90,liquidKw:"~128 kW",airPct:10,airKw:"~14 kW"},specs:[{k:"液冷散热占比",v:"~90% (~128 kW)",sub:"覆盖 72 GPU + 36 CPU + 18 NVSwitch + VRM"},{k:"辅助风冷占比",v:"~10% (~14 kW)",sub:"覆盖 OSFP 光模块、E1.S SSD 与电源框"},{k:"允许进液温度 (蓝管)",v:"25°C – 45°C",sub:"支持 ASHRAE W45 温水直冷，省去冷水机能耗"},{k:"典型回液温度 (红管)",v:"40°C – 48°C",sub:"设计温差 ΔT ≈ 10–15°C"},{k:"单柜二次侧流量",v:"59 – 177 LPM",sub:"单 GPU ~1.7 LPM · 单 CPU ~0.7 LPM"},{k:"盲插防漏设计",v:"27+ 对无滴漏 QD",sub:"单托盘 14+ 快接头 + 底部全周漏液感应绳"}],notes:["• 冷却液介质通常采用去离子水 + 25% 丙二醇缓蚀液（PG25），经过滤精度 ≤25 μm 的精密过滤后由 CDU 泵入背部蓝色进液总管。","• 多台机柜（如双柜 284 kW）必须通过 In-Row CDU（600 kW – 1.3 MW）以「并联」方式供回液，每台机柜入口配备独立隔离球阀与压力/流量传感器，确保各柜进液温度一致且可独立维护。"]},compare:{intro:"相比上一代 GB200 NVL72，GB300 NVL72（Blackwell Ultra）在保持 48U 机柜与 130 TB/s NVLink 5 铜缆背板架构兼容的基础上，实现四大关键跨越：FP4 稠密算力跃升 1.5×（720 → 1,080 PFLOPS）、注意力加速 2×、单卡 HBM3e 扩容 50%（192 → 288 GB）、跨机柜网络翻倍至 800G（ConnectX-8），并引入超级电容瞬态削峰。",tableHeaders:["关键维度","NVIDIA GB200 NVL72 (Blackwell)","NVIDIA GB300 NVL72 (Blackwell Ultra)","核心跃升"],tableRows:[["GPU 芯片与 TDP","72× B200 (~1,200 W/卡)","72× B300 Ultra (1,400 W/卡)","+16.7% 功耗与散热释放"],["单卡 HBM3e 显存","186–192 GB / GPU","288 GB 原始 (~279 GB 可用 · 12-Hi)","+50% 显存容量"],["整柜 HBM3e 总量","~13.5 TB (+17.3 TB LPDDR5X)","~20.7 TB (+17.3 TB LPDDR5X)","单柜 ~38 TB 统一快存"],["整柜 FP4 稠密算力","720 PFLOPS (10 PF/卡)","1,080 PFLOPS (~1.1 EF · 15 PF/卡)","1.5× FP4 稠密 / 2× Attention"],["整柜 FP4 稀疏上限","1,440 PFLOPS (1.44 EF)","1,440 PFLOPS (1.44 EF)","稀疏上限一致，稠密效率大增"],["跨机横向网络","ConnectX-7 (400 Gb/s 单向/卡)","ConnectX-8 (800 Gb/s 单向/卡)","2× 跨柜带宽 (57.6单/115.2双 Tb/s)"],["柜内 NVLink 5","65单 / 130双 TB/s (1.8 TB/s双/卡)","65单 / 130双 TB/s (1.8 TB/s双/卡)","5,184 根无源铜缆全互连"],["整柜标称功耗","~120 kW (峰值 ~135 kW)","132 – 142 kW (峰值 155 kW)","新增 65 J/GPU 超级电容削峰"],["液冷覆盖程度","计算托盘液冷 + 部分混合风冷","计算 + NVSwitch 全原生直接液冷","90% DLC · 支持 25–45°C 温水"],["物理尺寸与满配重","48U MGX · ~1,360–1,450 kg","48U MGX (2495×600×1068mm) · ~1,580 kg","高密液冷与储能模块增重"]]},anatomy:{intro:"本页汇总 NVIDIA GB300 NVL72 官方白皮书与参考架构中的四大核心工程知识：48U 逐层 U 位排布逻辑、5,184 根无源铜缆与 130 TB/s 的精确数学推导、双机柜 144-GPU 真实配线清单，以及配套 AI 工厂全栈软件。",elevationHeaders:["U 位区间","硬件模块","数量与规格","架构设计原因"],elevationRows:[["U47–U48","SN2201 带外管理交换机","2× 1U (48×1GbE + 4×100G)","顶置便于机房管理上联，直流母排冗余供电"],["U43–U46","上部 33 kW 直流电源框","4× 1U (24× 5.5kW 钛金 PSU)","输出 132 kW 冗余容量，向直流母排上区 (1400A) 供电"],["U33–U42","上部 GB300 计算托盘","10× 1U (40× B300 + 20× Grace)","紧邻中央交换区上方，缩短无源铜缆走线长度"],["U24–U32","中央 NVLink 5 交换托盘","9× 1U (18× 第五代 NVSwitch)","居中布置使上 10 / 下 8 计算托盘铜缆等长、损耗最小"],["U16–U23","下部 GB300 计算托盘","8× 1U (32× B300 + 16× Grace)","与上部 10 托盘合计 18 托盘 = 72 GPU + 36 CPU"],["U12–U15","下部 33 kW 直流电源框","4× 1U (24× 5.5kW 钛金 PSU)","与上部平衡重心，向直流母排下区 (1400A) 供电"],["U08–U11","BBU / 超级电容储能框","集成储能 (~65 J/GPU) + 电源刹车口","电源框内置扩容储能平滑 AI 尖峰，尾部 RJ45 支持 Power Brake 紧急降功率"],["U01–U07","抗震底座 (Seismic Bracing) & 液冷接口","红蓝主接口 + 抗震支架 + 漏液传感","官方 Figure 2 底部抗震结构，承重 ~1.58 吨并承接外部 CDU 并联管路"]],mathProof:[{title:"为什么刚好是 5,184 根铜缆？",formula:"72 GPU × 18 条 NVLink 5 链路 × 4 对双轴差分铜缆 (2 TX + 2 RX, 200G PAM4) = 5,184 根",detail:"每托盘 4 卡尾部有 4 个专用盲插连接器（每托盘 288 对铜缆 × 18 托盘 = 5,184 根），总长超 2 英里 (3.2 km)，相比光互联省电约 20 kW/柜。"},{title:"为什么整柜 NVLink 恰好是 130 TB/s？",formula:"18 颗 NVSwitch 5 × 每颗 72 口 (直连全部 72 GPU 各 1 口) × 100 GB/s 双向 = 129.6 TB/s ≈ 130 TB/s",detail:"每颗 GPU 的 18 条链路分别插向 18 颗不同的 NVSwitch 芯片（18 × 100 GB/s = 1.8 TB/s 双向 / 900 GB/s 单向），实现 72 卡任意点对点 1 跳无阻塞通信。"},{title:"为什么两台 GB300 只需 72 根 Y 线或 144 根光纤？",formula:"2 柜 × 72 ConnectX-8 (800G) = 144 口 → 刚好插满 1 台 Q3400 (72 个 1.6T 双口笼) 或 2 台 Q3200 (4×36口)",detail:"两台机柜单层叶交换机即可无阻塞打通（不需要 Spine 层）；短距用 1拖2 Y型分支线仅 72 根，长距用单口 MPO 光纤为 144 根（288 是两端插头数，非线缆数）。"}],softwareStack:[{name:"Layer 5: NVIDIA AI Enterprise",role:"应用层 (NIM / AI SDK / 微服务 / NGC / Magnum IO)",desc:"面向生产级 LLM 与生成式 AI 的云原生平台，内置 NIM 推理微服务、Dynamo 分布式推理编排、TensorRT-LLM 与 NGC 优化容器目录。"},{name:"Layer 4: Mission Control & Run:ai",role:"编排与自愈层 (Run:ai + Autonomous Job Recovery)",desc:"Run:ai 采用双平面分布架构（Control Plane 跑在用户态 K8s，Cluster 组件跑在管理态 K8s），支持动态 GPU 编排；配合 Slurm 实现内存级 Checkpoint 无感故障自愈。"},{name:"Layer 3: Base Command Manager (BCM)",role:"集群运维核心层 (Slurm / 漏液 / BMS / 能效)",desc:"集成 Slurm、自动化装机 (Provisioning)、资产与机柜管理、液冷漏液监控与控制、BMS 建筑管理系统对接、固件自动升级与能效功耗曲线 (Energy-Optimized Power Profiles)。"},{name:"Layer 2: 遥测观测 & 诊断自愈层",role:"Grafana/Prometheus/Loki + 自主硬件恢复",desc:"全栈遥测与日志观测（Grafana / Prometheus / Loki）联动基线压测、集群健康巡检与 Autonomous Hardware Recovery，将故障排查与恢复时间大幅压缩。"},{name:"Layer 1: 裸金属 & 基础设施服务层",role:"Base OS/Drivers + UFM (IB) + NMX-M (NVLink)",desc:"底层驱动与 OS 栈，叠加 UFM Enterprise（实时监控与 AI 治理 Quantum-X800 InfiniBand 网络）、NMX-M（专用 NVLink 交换托盘管控与遥测）以及存储/以太网服务。"},{name:"Foundation: Data Center BMS (OT 集成)",role:"机房基础设施闭环层 (Tier 3 / TIA942-B)",desc:"通过客户边缘上联（eBGP + 独立 VTEP，非信任区策略隔离）与数据中心建筑管理系统 (BMS) 打通供电与液冷实时遥测。"}]},superpod:{intro:"完整收录 NVIDIA 官方《DGX SuperPOD Reference Architecture (Featuring DGX GB300 Systems)》(dgx-spod-gb300-ra.pdf, 36页) 全部核心设计规范：以「1 SU = 8 台 DGX GB300 = 576 GPU = 1.2 MW」为标准积木，采用两层 Fat-Tree 无缝扩展至 16 SU（128 机柜 / 9,216 GPU）。",suKpis:[{k:"1 个标准扩展单元 (1 SU)",v:"8 柜 · 576 GPU",sub:"144 计算托盘 · 288 Grace CPU · 1.2 MW TDP"},{k:"两层 Fat-Tree 最大规模",v:"16 SU · 9,216 GPU",sub:"128 台 DGX GB300 机柜 (单套架构平滑扩展)"},{k:"机房可用性等级标准",v:"Tier 3 / Rated 3",sub:"Uptime Tier 3 / TIA942-B Rated 3 / EN50600 Class 3"},{k:"交付与运维模式",v:"数周级部署 (On-Prem)",sub:"客户自有部署 + NVEX 全栈支持 + Mission Control"}],fiveSegments:[{name:"① Multi-node NVLink (MN-NVL / NVL5)",fabric:"物理网 1：柜内铜缆背板",hw:"9× NVLink Switch Tray (18 芯片/柜)",detail:"单卡 18 链路各连 1 颗 NVSwitch = 1.8 TB/s 双向；由专用 NVIDIA NMX-M 管控与遥测。"},{name:"② Compute InfiniBand Fabric",fabric:"物理网 2：计算 XDR IB 网",hw:"Quantum-X800 Q3400-RD (144口 800G)",detail:"每 SU 配 8 台 Leaf（4 条 Rail × 每 Rail 2 台 Leaf）+ 2× C-UFM；支持自适应路由 (AR)、SHARP、SHIELD 动态自愈。"},{name:"③ High-Performance Storage (HPS)",fabric:"物理网 3：Spectrum-4 以太网",hw:"SN5600D (64口 800GbE) · BF3240 口1",detail:"每个计算托盘独享 1 条 400Gbps (/31) RoCEv2 存储专口（不与带内做 Bond 绑定，保障存储延迟绝对可预测）。"},{name:"④ In-Band Management Network",fabric:"物理网 3：Spectrum-4 以太网",hw:"SN5600D · BF3240 口2 (≥200Gbps)",detail:"独立 Access 链路负责装机、NFS 用户存储、Slurm/K8s 访问、NGC/代码库外联；另配 2× Mgmt Leaf (24×400G)。"},{name:"⑤ Out-of-Band (OOB) & 客户边缘上联",fabric:"物理网 4：独立 IPMI 带外网",hw:"SN2201 (48×1G铜口) + SN5600 OOB Spine",detail:"物理隔离所有 BMC、BF3 BMC、NVSwitch COMe、Power Brake 与 PDU；通过独立 VXLAN 汇聚，客户边缘推荐 ≥2× 100GbE DR1 + eBGP 宣告带内/带外/BMS 路由。"}],ibScaleHeaders:["GPU 总规模","SU 数量 (8柜/SU)","单 SU IB Leaf (Q3400-RD)","IB Leaf 总数","IB Spine 总数 (两层 Fat-Tree)"],ibScaleRows:[["576 GPUs (基准)","1 SU (8 柜)","8 台 (4 Rail × 2)","8 台","0 台 (单 SU 扩展按需配 Spine)"],["1,152 GPUs","2 SUs (16 柜)","8 台","16 台","8 台"],["2,304 GPUs","4 SUs (32 柜)","8 台","32 台","18 台"],["4,608 GPUs","8 SUs (64 柜)","8 台","64 台","36 台"],["9,216 GPUs","16 SUs (128 柜)","8 台","128 台","72 台"]],ethScaleHeaders:["GPU 总规模","SU 数量","ETH Spines (SN5600D)","Compute Leafs (4/SU)","Storage Leafs","最大支持存储带宽","Mgmt Leaf + OOB Spine"],ethScaleRows:[["1,152 GPUs","2 SUs","4 台","8 台","2 台","64 × 400GbE (25.6 Tb/s)","2 + 2"],["2,304 GPUs","4 SUs","8 台","16 台","2 台","128 × 400GbE (51.2 Tb/s)","2 + 2"],["4,608 GPUs","8 SUs","12 台","32 台","4 台","256 × 400GbE (102.4 Tb/s)","2 + 2"],["9,216 GPUs","16 SUs","24 台","64 台","8 台","1024 × 400GbE (409.6 Tb/s)","2 + 2"]],ethNotes:"官方收敛比规范：每个 SN5600 Compute Leaf 经 24 条 400GbE 上联 Spine（1:3 收敛比）；每个 Storage Leaf 经 72 条 400GbE 无阻塞直连；Management Leaf 经 24× 400GbE 连接以保障集群装机与 Home 存储性能。",storageHeaders:["官方存储吞吐指标 (Table 5)","Standard 标准档 (单模态/常驻缓存)","Enhanced 增强档 (多模态/十亿~万亿参数重 I/O)"],storageRows:[["1 SU (8 柜 / 576 GPUs) 聚合系统读","90 GB/s","280 GB/s"],["1 SU (8 柜 / 576 GPUs) 聚合系统写","45 GB/s","140 GB/s"],["4 SUs (32 柜 / 2,304 GPUs) 聚合系统读","360 GB/s","1,120 GB/s"],["4 SUs (32 柜 / 2,304 GPUs) 聚合系统写","180 GB/s","560 GB/s"]],storageTiers:[{title:"高性能存储 (HPS · RoCEv2)",points:["必须选用 DGX SuperPOD 认证存储伙伴的 NVMe 并行文件系统，兼容 Grace 架构","原生 RoCEv2 RDMA 加速，线性扩展容量与性能，支持非中断在线升级 (NDU)","利用节点本地 RAM + 本地 4×3.84TB E1.S RAID0 闪存做透明读写缓存，支撑异步 Checkpoint、KV Cache 与 RAG 向量检索"]},{title:"用户与管理存储 (User Storage · NFS)",points:["挂载在带内以太网 (In-Band Fabric)，最低需 100GbE DR1 接入","专注高元数据性能与高 IOPS（不同于 HPS 专注大带宽并行 I/O）","用于 Slurm 用户 Home 目录、Mission Control 高可用共享配置、日志汇集与管理临时空间"]}],edgeDetails:["• 客户边缘上联 (Customer Edge)：推荐至少 2× 100GbE DR1 单模光纤，通过独立 VTEP 与客户边界路由器建立 eBGP 对等体（宣告 In-Band、OOB 与 BMS 路由）。","• 建筑管理系统 (BMS)：机房电力与液冷遥测属于非信任区 (Untrusted Zone)，经由边缘上联与 NVIDIA Mission Control 闭环联动。","• 独立带外接入：默认配置由最后一对 OOB 交换机充当 “OOB Edge ToR” 直连客户 OOB 网；若无独立 OOB 上联，也可经 SN5600D Spine 做路由泄漏 (Route Leaking) 对接客户边界。"]},protocols:{intro:"深入剖析 GB300 NVL72 最容易被忽略却决定整机上限的三大底层硬核技术：行业首颗内置 48-lane PCIe Gen6 交换机的 ConnectX-8 SuperNIC、6 大高速总线/协议物理层对比，以及 Blackwell Ultra B300 芯片内部 4 大专用硬件加速引擎。",cx8Highlights:[{k:"内置 PCIe Gen6 交换",v:"48 Lanes (64 GT/s)",sub:"业界首创！省去主板独立 PCIe 交换芯片 (PEX)"},{k:"单卡 PCIe Gen6 x16",v:"128单 / 256双 GB/s",sub:"2× PCIe Gen5 · PAM4 + FLIT 256B 编码"},{k:"网络线速与双协议",v:"800 Gb/s 单向",sub:"1.6 Tb/s 双向 · Quantum-X800 IB / Spectrum-X"},{k:"零 CPU 旁路直通",v:"GPUDirect RDMA + GDS",sub:"网卡/NVMe 直写 B300 HBM3e，彻底绕过 CPU"}],protocolHeaders:["互联协议","调制与编码","单通道速率","典型链路带宽 (单向 / 双向)","缓存一致性","在 GB300 中的角色"],protocolRows:[["NV-HBI 硅桥","CoWoS-L 封装内互连","超密并行微凸块","5 TB/s 单向 / 10 TB/s 双向","完全一致","B300 双满光罩硅片合二为一"],["NVLink 5 (×18)","200G PAM4 + 轻量 FEC","200 Gbps / 差分对","900 GB/s 单向 / 1,800 GB/s 双向","支持统一寻址","72 GPU 柜内无阻塞铜缆 Scale-Up"],["NVLink-C2C","低功耗高密片间互连","40 Gbps / 线","单CPU 450单 / 900双 GB/s (每卡225单/450双)","完全硬件一致","Grace CPU ↔ B300 GPU 共享内存池"],["PCIe Gen6 x16","PAM4 + FLIT 256B + FEC","64 GT/s / Lane","128 GB/s 单向 / 256 GB/s 双向","DMA / ATS","B300 ↔ CX-8 交换机 ↔ Grace 主机总线"],["PCIe Gen5 x4","NRZ + 128b/130b","32 GT/s / Lane","16 GB/s 单向 / 32 GB/s 双向","DMA / GDS","前端 8× E1.S NVMe SSD 接入 CX-8"],["800G XDR IB / RoCE","4× 200G PAM4 (OSFP)","200 Gbps / 通道","100 GB/s 单向 / 200 GB/s 双向","RDMA 零拷贝","ConnectX-8 跨机柜 1-Hop Scale-Out"]],cx8Details:[{badge:"CONNECTX-8 SUPERNIC ARCHITECTURE",title:"为什么 ConnectX-8 内置 PCIe Gen6 交换机是革命性设计？",items:[["消除外置 PCIe Switch","传统 AI 服务器需额外贴装高功耗 Broadcom PCIe 交换芯片；CX-8 单芯片集成 48 条 PCIe Gen6 通道，直接充当 B300 GPU、Grace CPU 与本地 E1.S NVMe SSD 之间的高速枢纽"],["GPUDirect RDMA 线速直通","跨机柜 AllReduce 梯度数据经 800G OSFP 进入 CX-8 后，直接沿 PCIe Gen6 x16 (256 GB/s 双向) 写入 B300 HBM3e，完全不经过 Grace CPU 内存拷贝"],["GPUDirect Storage (GDS)","前端 E1.S NVMe 固态硬盘（PCIe Gen5 x4）直接挂载到 CX-8 下行口，大模型权重与数据集直接通过 CX-8 内部交换路由进 B300 显存，释放 CPU 算力"],["网内计算与拥塞控制","原生硬件加速 SHARP v4、自适应路由 (Adaptive Routing)、基于遥测的精密拥塞控制 (PCC) 以及线速 IPsec / TLS / MACsec 加密"]]},{badge:"NVLINK 5 PHYSICAL LAYER SECRETS",title:"NVLink 5 为什么用 5,184 根无源铜缆而不用光纤？",items:[["功耗狂省 ~20 kW/柜","若把 130 TB/s 柜内互联换成光模块，光收发器与 DSP 芯片将额外吞掉 ~20 kW 功耗和巨额成本；无源铜缆本身 0 功耗！"],["亚微秒级超低延迟","省去光电转换 (E/O-O/E) 与长 FEC 编解码，GPU 跨托盘访问另一颗 GPU 的 HBM3e 延迟极低，72 卡真正如同一张巨卡"],["极高可靠性 (MTBF)","光模块是超大规模 AI 集群最常见的故障源之一；模块化铝制无源铜缆盒出厂预检，彻底消除几百个机内光模块链路闪断风险"],["带宽密度碾压 PCIe","单卡 NVLink 5 双向 1,800 GB/s = 7× PCIe Gen6 x16 (256 GB/s) = 14× PCIe Gen5 x16 (128 GB/s)"]]}],b300Engines:[{name:"2nd-Gen Transformer Engine + 2× Attention SFU",badge:"1.5× FP4 稠密 · 2× 注意力",desc:"原生支持细粒度微张量缩放 (Micro-Tensor Scaling) FP4 精度，同时将处理 Softmax/超越函数的特殊功能单元 (SFU) 吞吐翻倍，专为 DeepSeek-R1 等长上下文推理与 MoE 架构优化。"},{name:"800 GB/s 硬件解压引擎 (Decompression Engine)",badge:"LZ4 / Snappy / Deflate",desc:"B300 片上专用硬件解压单元，最高 800 GB/s 线速直接解压来自 E1.S NVMe 或并行存储的压缩训练语料与数据库分片，彻底消除 CPU 解压瓶颈。"},{name:"RAS 预测性自愈引擎 (Reliability Engine)",badge:"芯片级 AI 故障预测",desc:"内置全芯片实时遥测与 AI 预测诊断引擎，在内存单元退化、静默数据错误 (SDC) 或逻辑异常触发崩溃前提前隔离与页退服，保障万卡集群数周连续训练不中断。"},{name:"机密计算引擎 (Confidential Computing)",badge:"全线速硬件加密隔离",desc:"业界首个支持全性能无损加密的 AI 机密计算架构，采用硬件可信执行环境 (TEE) 保护正在训练/推理中的万亿参数模型权重与企业私密数据，连宿主机管理员亦无法窥探。"}]}};class z0{constructor(o,i){this.scene=o,this.containerEl=i,this.root=new k,this.root.name="Bandwidth_Overlay_Root",this.root.visible=!1,this.scene.add(this.root),this.enabled=!1,this.activeMode="rack",this.activeFilter="all",this.explodeAmount=0,this.entries=[],this._projVec=new e}setEnabled(o){this.enabled=o,this.root.visible=o,this.containerEl.style.display=o?"block":"none"}setFilter(o){this.activeFilter=o||"all",this._applyFilterVisibility()}_applyFilterVisibility(){for(const o of this.entries){const i=this.activeFilter==="all"||!o.def.group||o.def.group===this.activeFilter;o.tubeMesh&&(o.tubeMesh.visible=i),o.startDot.visible=i,o.endDot.visible=i;for(const f of o.packets)f.mesh.visible=i;o.badgeEl.style.display=i?"block":"none"}}setMode(o,i=0){this.activeMode=o,this.explodeAmount=i,this._clear();const f=O0[o]||[],w=new st(.022,12,12),p=new st(.018,10,10);for(const d of f){const u=new h0(d.color),x=new Ee({color:u,transparent:!0,opacity:.88,depthTest:!1}),b=new n(w,x),C=new n(w,x);b.renderOrder=20,C.renderOrder=20,this.root.add(b,C);const l=[],s=new Ee({color:16777215,depthTest:!1});for(let I=0;I<2;I++){const g=new n(p,s);g.renderOrder=22,this.root.add(g),l.push({mesh:g,t:I*.5,dir:I===0?1:-1})}const v=document.createElement("div");v.className="bw-badge",v.style.setProperty("--bw-color",d.color),v.innerHTML=`
        <div class="bw-head">
          <span class="bw-dot"></span>
          <span class="bw-val">${d.value}</span>
        </div>
        <div class="bw-title">${d.title}</div>
        <div class="bw-sub">${d.sub}</div>
      `,this.containerEl.appendChild(v),this.entries.push({def:d,color:u,tubeMat:x,tubeMesh:null,startDot:b,endDot:C,packets:l,badgeEl:v,midPos:new e,curve:null})}this._rebuildCurves(i),this._applyFilterVisibility()}setExplode(o){Math.abs(o-this.explodeAmount)<.001&&this.entries.every(i=>i.curve)||(this.explodeAmount=o,this._rebuildCurves(o),this._applyFilterVisibility())}_rebuildCurves(o){const i=new e,f=new e,w=new e;for(const p of this.entries){const{def:d}=p;i.copy(d.from).addScaledVector(d.fromOff,o),f.copy(d.to).addScaledVector(d.toOff,o),w.copy(i).add(f).multiplyScalar(.5).add(d.arcVec),p.curve=new m0(i.clone(),w.clone(),f.clone()),p.curve.getPoint(.5,p.midPos),p.startDot.position.copy(i),p.endDot.position.copy(f),p.tubeMesh&&(this.root.remove(p.tubeMesh),p.tubeMesh.geometry.dispose());const u=this.activeMode==="dual"?.015:.011,x=new Ae(p.curve,24,u,8,!1),b=new n(x,p.tubeMat);b.renderOrder=19,b.visible=this.activeFilter==="all"||!p.def.group||p.def.group===this.activeFilter,this.root.add(b),p.tubeMesh=b}}update(o,i){if(!this.enabled)return;const f=window.innerWidth,w=window.innerHeight;for(const p of this.entries){if(!p.curve)continue;for(const b of p.packets)b.t=(b.t+o*.55*b.dir+1)%1,p.curve.getPoint(b.t,b.mesh.position);if(this._projVec.copy(p.midPos).project(i),this._projVec.z>1){p.badgeEl.style.opacity="0";continue}const d=(this._projVec.x*.5+.5)*f,u=(-this._projVec.y*.5+.5)*w,x=d>286&&d<f-344&&u>74&&u<w-76;p.badgeEl.style.left=`${d}px`,p.badgeEl.style.top=`${u}px`,p.badgeEl.style.opacity=x?"1":"0.18"}}_clear(){for(const o of this.entries){o.tubeMesh&&(this.root.remove(o.tubeMesh),o.tubeMesh.geometry.dispose()),this.root.remove(o.startDot,o.endDot);for(const i of o.packets)this.root.remove(i.mesh);o.tubeMat.dispose()}this.entries=[],this.containerEl.innerHTML=""}}function H0(t,o="tray"){let i=o;const f=[{id:"tray",label:"① NVL72 单托盘芯片拓扑"},{id:"cluster",label:"② 双机柜 144-GPU 跨机拓扑"},{id:"nvl4_vs_nvl72",label:"③ NVL4 vs NVL72 对比"},{id:"pcie_cx8",label:"④ CX-8 内置 PCIe6 交换 & GDS"},{id:"simulator",label:"⑤ 🎬 AI 业务数据流动画"},{id:"superpod_su",label:"⑥ SuperPOD 1 SU (8柜/576GPU) 五网拓扑"}];let w="moe";function p(u){if(u==="tray")return`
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
        ${[{x:298,y:84,label:"B300 GPU 0"},{x:298,y:196,label:"B300 GPU 1"},{x:534,y:84,label:"B300 GPU 2"},{x:534,y:196,label:"B300 GPU 3"}].map(x=>`
          <rect x="${x.x}" y="${x.y}" width="148" height="90" rx="9" fill="#0f2918" stroke="#76b900" stroke-width="2"/>
          <text x="${x.x+74}" y="${x.y+22}" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">${x.label}</text>
          <text x="${x.x+74}" y="${x.y+40}" text-anchor="middle" fill="#facc15" font-size="10" font-family="monospace" font-weight="700">双芯 NV-HBI: 10 TB/s</text>
          <text x="${x.x+74}" y="${x.y+56}" text-anchor="middle" fill="#00f5d4" font-size="10.5" font-family="monospace" font-weight="700">288GB HBM3e · 8 TB/s</text>
          <text x="${x.x+74}" y="${x.y+72}" text-anchor="middle" fill="#94a3b8" font-size="9.5" font-family="monospace">20 PF FP4 · 1,400 W</text>
        `).join("")}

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
      </svg>`;if(u==="cluster")return`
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
      </svg>`;if(u==="superpod_su")return`
      <svg viewBox="0 0 980 465" class="topo-svg" xmlns="http://www.w3.org/2000/svg">
        <text x="490" y="24" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">NVIDIA DGX SuperPOD 官方 1 SU (8 柜 / 576 GPU / 1.2 MW) 完整五网架构 (RA Fig. 8, 12, 16)</text>
        <text x="490" y="42" text-anchor="middle" fill="#94a3b8" font-size="10.5">可沿两层 Fat-Tree 平滑扩至 16 SU = 128 机柜 = 9,216 GPUs (128× IB Leaf + 72× IB Spine)</text>

        <!-- TOP: IB Spine Layer (for 2–16 SUs) -->
        <rect x="26" y="56" width="510" height="50" rx="8" fill="#091f2b" stroke="#00f5d4" stroke-width="1.6"/>
        <text x="281" y="76" text-anchor="middle" fill="#00f5d4" font-size="12" font-weight="800">Quantum-X800 IB Spine 层 (多 SU 跨单元扩展: 8 / 18 / 36 / 72 台)</text>
        <text x="281" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">Q3400-RD (144口 800G XDR) · 自适应路由 AR · SHARP · SHIELD 动态自愈</text>

        <!-- TOP RIGHT: Customer Edge + BMS + OOB Spine -->
        <rect x="556" y="56" width="398" height="50" rx="8" fill="#1e132e" stroke="#a855f7" stroke-width="1.6"/>
        <text x="755" y="76" text-anchor="middle" fill="#d8b4fe" font-size="11.5" font-weight="800">客户边缘上联 (≥2×100GbE DR1 · eBGP + VTEP)</text>
        <text x="755" y="94" text-anchor="middle" fill="#cbd5e1" font-size="10" font-family="monospace">宣告 In-Band / OOB / 机房 BMS 电力液冷遥测路由</text>

        <!-- MIDDLE LEFT: 1 SU Compute IB Leaf Layer (8x Q3400-RD across 4 Rails) -->
        <rect x="26" y="130" width="510" height="88" rx="9" fill="#0a241b" stroke="#76b900" stroke-width="1.8"/>
        <text x="281" y="150" text-anchor="middle" fill="#95e600" font-size="12" font-weight="800">1 SU 计算叶交换层：8× Q3400-RD (4 条 Rail × 每 Rail 2 台 Leaf) + 2× C-UFM</text>
        ${[0,1,2,3].map(x=>{const b=40+x*122;return`
            <rect x="${b}" y="160" width="112" height="46" rx="6" fill="#102e1a" stroke="#76b900"/>
            <text x="${b+56}" y="179" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">Rail ${x+1}</text>
            <text x="${b+56}" y="196" text-anchor="middle" fill="#86efac" font-size="9.5" font-family="monospace">2× Q3400-RD</text>
          `}).join("")}

        <!-- MIDDLE RIGHT: Spectrum-4 Ethernet Fabric (Storage + In-Band + OOB) -->
        <rect x="556" y="130" width="398" height="88" rx="9" fill="#12182b" stroke="#38bdf8" stroke-width="1.8"/>
        <text x="755" y="150" text-anchor="middle" fill="#7dd3fc" font-size="12" font-weight="800">Spectrum-4 SN5600D (64×800G) + SN2201 OOB</text>
        <rect x="570" y="160" width="118" height="46" rx="6" fill="#1d1130" stroke="#a855f7"/>
        <text x="629" y="179" text-anchor="middle" fill="#e9d5ff" font-size="10.5" font-weight="800">4× Compute Leaf</text>
        <text x="629" y="196" text-anchor="middle" fill="#c084fc" font-size="9" font-family="monospace">24×400G (1:3收敛)</text>

        <rect x="696" y="160" width="120" height="46" rx="6" fill="#122838" stroke="#38bdf8"/>
        <text x="756" y="179" text-anchor="middle" fill="#e0f2fe" font-size="10.5" font-weight="800">2+ Storage Leaf</text>
        <text x="756" y="196" text-anchor="middle" fill="#7dd3fc" font-size="9" font-family="monospace">72×400G 无阻塞</text>

        <rect x="824" y="160" width="118" height="46" rx="6" fill="#182230" stroke="#94a3b8"/>
        <text x="883" y="179" text-anchor="middle" fill="#f1f5f9" font-size="10.5" font-weight="800">2 Mgmt + 2 OOB</text>
        <text x="883" y="196" text-anchor="middle" fill="#cbd5e1" font-size="9" font-family="monospace">SN2201 VXLAN汇聚</text>

        <!-- Vertical interconnect lines -->
        <line x1="281" y1="106" x2="281" y2="130" stroke="#00f5d4" stroke-width="2.5"/>
        <line x1="755" y1="106" x2="755" y2="130" stroke="#a855f7" stroke-width="2.5"/>
        <line x1="281" y1="218" x2="281" y2="256" stroke="#95e600" stroke-width="3"/>
        <line x1="629" y1="218" x2="629" y2="256" stroke="#a855f7" stroke-width="2.5"/>
        <line x1="756" y1="218" x2="756" y2="334" stroke="#38bdf8" stroke-width="2.5"/>
        <line x1="883" y1="218" x2="883" y2="334" stroke="#94a3b8" stroke-width="2"/>

        <!-- BOTTOM LEFT: 8x DGX GB300 NVL72 Racks (1 SU = 576 GPUs) -->
        <rect x="26" y="256" width="630" height="168" rx="10" fill="#0d1b14" stroke="#76b900" stroke-width="2"/>
        <text x="341" y="278" text-anchor="middle" fill="#ffffff" font-size="13" font-weight="800">1 Scalable Unit (1 SU) = 8× DGX GB300 NVL72 机柜 (576 GPU · 144 托盘 · 1.2 MW)</text>
        ${[1,2,3,4,5,6,7,8].map(x=>{const b=40+(x-1)*76;return`
            <rect x="${b}" y="290" width="66" height="68" rx="6" fill="#132b1c" stroke="#4d7c0f"/>
            <text x="${b+33}" y="313" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">Rack #${x}</text>
            <text x="${b+33}" y="330" text-anchor="middle" fill="#95e600" font-size="9" font-family="monospace">72 B300</text>
            <text x="${b+33}" y="346" text-anchor="middle" fill="#fb923c" font-size="8.5" font-family="monospace">130TB/s</text>
          `}).join("")}

        <!-- BF3240 Dedicated Port Split Callout inside SU box (RA Figure 16) -->
        <rect x="40" y="368" width="602" height="44" rx="7" fill="#08121f" stroke="#38bdf8"/>
        <text x="341" y="387" text-anchor="middle" fill="#7dd3fc" font-size="10.8" font-weight="800">官方 Figure 16 · 每托盘 BlueField-3 (BF3240) 严格分口隔离（不做 Bond 绑定）：</text>
        <text x="341" y="404" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="monospace">口1: 专供 400Gbps (/31) RoCEv2 高性能存储 → TOR1 │ 口2: 专供 ≥200Gbps (Access) 带内管理/NFS → TOR2</text>

        <!-- BOTTOM RIGHT: Storage Tiers (HPS + NFS + Management/UFM/NMX-M) -->
        <rect x="676" y="334" width="278" height="90" rx="9" fill="#161226" stroke="#a855f7" stroke-width="1.8"/>
        <text x="815" y="356" text-anchor="middle" fill="#e9d5ff" font-size="12" font-weight="800">双层认证存储 &amp; 管控节点</text>
        <text x="815" y="375" text-anchor="middle" fill="#00f5d4" font-size="10" font-family="monospace">HPS (RoCEv2): 1 SU 90–280 GB/s 读</text>
        <text x="815" y="392" text-anchor="middle" fill="#c084fc" font-size="10" font-family="monospace">User NFS (≥100G DR1): Home / 日志 / HA</text>
        <text x="815" y="410" text-anchor="middle" fill="#95e600" font-size="9.5" font-family="monospace">BCM · Run:ai · UFM (IB) · NMX-M (NVL)</text>

        <text x="26" y="450" fill="#94a3b8" font-size="10.5" font-family="monospace">来源：NVIDIA 官方参考架构《dgx-spod-gb300-ra.pdf》(36页) · 1 SU 单柜内 MN-NVL 由 NMX-M 管理，IB 由 UFM Enterprise 管理。</text>
      </svg>`;if(u==="pcie_cx8")return`
      <svg viewBox="0 0 980 465" class="topo-svg" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <marker id="p-cyan" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#38bdf8"/>
          </marker>
          <marker id="p-green" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#95e600"/>
          </marker>
          <marker id="p-gold" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#facc15"/>
          </marker>
        </defs>

        <text x="490" y="28" text-anchor="middle" fill="#f8fafc" font-size="14.5" font-weight="800">单块 Bianca 主板内部：ConnectX-8 内置 48-Lane PCIe Gen6 交换机 + GPUDirect 全通路</text>
        <text x="490" y="47" text-anchor="middle" fill="#94a3b8" font-size="11">1U 托盘含 2 组对称结构 · CX-8 直接取代传统外置 Broadcom PCIe Switch 芯片</text>

        <!-- Grace CPU -->
        <rect x="30" y="84" width="176" height="148" rx="10" fill="#0c2d48" stroke="#38bdf8" stroke-width="2"/>
        <text x="118" y="118" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">NVIDIA Grace CPU</text>
        <text x="118" y="138" text-anchor="middle" fill="#38bdf8" font-size="11" font-family="monospace">72核 Arm Neoverse V2</text>
        <text x="118" y="162" text-anchor="middle" fill="#c084fc" font-size="11" font-family="monospace" font-weight="700">480GB LPDDR5X ECC</text>
        <text x="118" y="180" text-anchor="middle" fill="#a855f7" font-size="10.5" font-family="monospace">384 GB/s 聚合总线</text>
        <text x="118" y="206" text-anchor="middle" fill="#94a3b8" font-size="10">负责调度/控制面，不卡数据面</text>

        <!-- B300 GPU 0 & 1 -->
        <rect x="296" y="72" width="212" height="86" rx="10" fill="#0f2918" stroke="#76b900" stroke-width="2"/>
        <text x="402" y="96" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">Blackwell Ultra B300 GPU 0</text>
        <text x="402" y="115" text-anchor="middle" fill="#00f5d4" font-size="9.5" font-family="monospace" font-weight="700">288GB HBM3e(8TB/s) · 800GB/s 解压</text>
        <text x="402" y="135" text-anchor="middle" fill="#facc15" font-size="9.2" font-family="monospace">PCIe6 x16 · NVLink5 (1800GB/s双)</text>

        <rect x="296" y="176" width="212" height="86" rx="10" fill="#0f2918" stroke="#76b900" stroke-width="2"/>
        <text x="402" y="200" text-anchor="middle" fill="#fff" font-size="13" font-weight="800">Blackwell Ultra B300 GPU 1</text>
        <text x="402" y="219" text-anchor="middle" fill="#00f5d4" font-size="9.5" font-family="monospace" font-weight="700">288GB HBM3e(8TB/s) · 800GB/s 解压</text>
        <text x="402" y="239" text-anchor="middle" fill="#facc15" font-size="9.2" font-family="monospace">PCIe6 x16 · NVLink5 (1800GB/s双)</text>

        <!-- NVLink-C2C Grace <-> GPU 0 & 1 -->
        <line x1="206" y1="130" x2="296" y2="115" stroke="#95e600" stroke-width="2.6" marker-start="url(#p-green)" marker-end="url(#p-green)"/>
        <text x="250" y="108" text-anchor="middle" fill="#95e600" font-size="10" font-family="monospace" font-weight="800">450GB/s* C2C</text>
        <line x1="206" y1="188" x2="296" y2="215" stroke="#95e600" stroke-width="2.6" marker-start="url(#p-green)" marker-end="url(#p-green)"/>
        <text x="250" y="220" text-anchor="middle" fill="#95e600" font-size="10" font-family="monospace" font-weight="800">450GB/s* C2C</text>

        <!-- 2x ConnectX-8 SuperNIC with Integrated 48-lane PCIe Gen6 Switch -->
        <rect x="614" y="72" width="206" height="86" rx="10" fill="#0b2238" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="717" y="95" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">ConnectX-8 SuperNIC #0</text>
        <text x="717" y="114" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-family="monospace" font-weight="800">内置 48-Lane PCIe Gen6 交换</text>
        <text x="717" y="132" text-anchor="middle" fill="#7dd3fc" font-size="10" font-family="monospace">800G OSFP (100单 / 200双 GB/s)</text>
        <text x="717" y="148" text-anchor="middle" fill="#94a3b8" font-size="9.5">SHARP v4 · 自适应路由 · 线速加密</text>

        <rect x="614" y="176" width="206" height="86" rx="10" fill="#0b2238" stroke="#38bdf8" stroke-width="2.2"/>
        <text x="717" y="199" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">ConnectX-8 SuperNIC #1</text>
        <text x="717" y="218" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-family="monospace" font-weight="800">内置 48-Lane PCIe Gen6 交换</text>
        <text x="717" y="236" text-anchor="middle" fill="#7dd3fc" font-size="10" font-family="monospace">800G OSFP (100单 / 200双 GB/s)</text>
        <text x="717" y="252" text-anchor="middle" fill="#94a3b8" font-size="9.5">SHARP v4 · 自适应路由 · 线速加密</text>

        <!-- PCIe Gen6 x16 Direct GPU <-> CX-8 (128单 / 256双 GB/s) -->
        <line x1="508" y1="115" x2="614" y2="115" stroke="#38bdf8" stroke-width="3" marker-start="url(#p-cyan)" marker-end="url(#p-cyan)"/>
        <text x="561" y="102" text-anchor="middle" fill="#38bdf8" font-size="10" font-family="monospace" font-weight="800">PCIe Gen6 x16</text>
        <text x="561" y="132" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-family="monospace">128单 / 256双 GB/s</text>

        <line x1="508" y1="219" x2="614" y2="219" stroke="#38bdf8" stroke-width="3" marker-start="url(#p-cyan)" marker-end="url(#p-cyan)"/>
        <text x="561" y="206" text-anchor="middle" fill="#38bdf8" font-size="10" font-family="monospace" font-weight="800">PCIe Gen6 x16</text>
        <text x="561" y="236" text-anchor="middle" fill="#7dd3fc" font-size="9.5" font-family="monospace">128单 / 256双 GB/s</text>

        <!-- External 800G Fabric on Far Right -->
        <line x1="820" y1="115" x2="868" y2="115" stroke="#00f5d4" stroke-width="3" marker-end="url(#p-cyan)"/>
        <line x1="820" y1="219" x2="868" y2="219" stroke="#00f5d4" stroke-width="3" marker-end="url(#p-cyan)"/>
        <rect x="868" y="84" width="90" height="168" rx="9" fill="#071e24" stroke="#00f5d4" stroke-width="1.8"/>
        <text x="913" y="140" text-anchor="middle" fill="#00f5d4" font-size="11.5" font-weight="800">Quantum</text>
        <text x="913" y="158" text-anchor="middle" fill="#00f5d4" font-size="11.5" font-weight="800">X800 IB</text>
        <text x="913" y="178" text-anchor="middle" fill="#94a3b8" font-size="9.5">或 Spectrum-X</text>
        <text x="913" y="198" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="monospace">800G/口</text>

        <!-- Bottom: 4x E1.S NVMe SSDs + BlueField-3 DPU attached to CX-8 PCIe Switch -->
        <rect x="556" y="314" width="264" height="74" rx="10" fill="#1e190b" stroke="#facc15" stroke-width="1.8"/>
        <text x="688" y="338" text-anchor="middle" fill="#fde047" font-size="12" font-weight="800">4× 前端 E1.S NVMe SSD (PCIe Gen5 x4)</text>
        <text x="688" y="357" text-anchor="middle" fill="#e2e8f0" font-size="10.5" font-family="monospace">单盘 16单/32双 GB/s · 直连 CX-8 下行口</text>
        <text x="688" y="376" text-anchor="middle" fill="#fef08a" font-size="10">★ GPUDirect Storage (GDS): SSD → CX-8 → B300 零CPU拷贝</text>

        <line x1="717" y1="262" x2="717" y2="314" stroke="#facc15" stroke-width="2.5" marker-start="url(#p-gold)" marker-end="url(#p-gold)"/>

        <!-- Highlighted GPUDirect RDMA & GDS Shortcut Banner -->
        <rect x="30" y="314" width="490" height="74" rx="10" fill="#0c1522" stroke="#38bdf8" stroke-dasharray="5 3" stroke-width="1.5"/>
        <text x="48" y="338" fill="#38bdf8" font-size="12" font-weight="800">⚡ GPUDirect RDMA (跨机直通) 与 GPUDirect Storage (GDS)</text>
        <text x="48" y="359" fill="#cbd5e1" font-size="11">• <tspan fill="#00f5d4" font-weight="700">GPUDirect RDMA</tspan>：远端 800G 梯度包 → CX-8 → PCIe Gen6 x16 → 直写 B300 HBM3e</text>
        <text x="48" y="378" fill="#cbd5e1" font-size="11">• <tspan fill="#fde047" font-weight="700">GPUDirect Storage</tspan>：E1.S 压缩语料 → CX-8 内置交换 → B300 800GB/s 硬件解压引擎</text>

        <!-- BlueField-3 note -->
        <rect x="30" y="404" width="928" height="44" rx="8" fill="rgba(168,85,247,0.12)" stroke="#a855f7" stroke-width="1.3"/>
        <text x="494" y="431" text-anchor="middle" fill="#e9d5ff" font-size="11.5">另配 <tspan fill="#c084fc" font-weight="800">BlueField-3 DPU (双口 400G)</tspan> 专职南北向存储/安全/VPC 隔离，以及 <tspan fill="#95e600" font-weight="800">1× 内部 M.2 OS 系统盘</tspan>，实现计算、存储、管理三网彻底解耦。</text>
      </svg>`;if(u==="simulator"){const x={gds:{title:"场景 ①：大模型权重加载 & GPUDirect Storage (GDS) 极速推理",summary:"E1.S NVMe (PCIe5 x4) → CX-8 内置 PCIe6 交换机 → B300 800GB/s 硬件解压引擎 → 288GB HBM3e (8 TB/s) ↔ 双硅片 NV-HBI (10 TB/s) + 2× Attention SFU",latency:"数据直通 HBM3e 绕过 Grace CPU 内存拷贝，权重冷启动提速 3–5×",activeNodes:["ssd","cx8","b300_a","hbm"],activeEdges:["ssd_cx8","cx8_b300a","b300a_hbm"]},moe:{title:"场景 ②：整柜 72-GPU MoE Expert All-to-All (柜内 NVLink 5)",summary:"B300 GPU 0 ↔ 背部 5,184 根无源铜缆 (1,800 GB/s 双向) ↔ 18× 第五代 NVSwitch (SHARP v4 硬件归约 · 130 TB/s 双向) ↔ 柜内其余 71 颗 B300 GPU",latency:"亚微秒级零光电转换延迟，72 颗 GPU 共享 20.7 TB HBM3e 统一显存池",activeNodes:["b300_a","nvswitch","b300_b","hbm"],activeEdges:["b300a_hbm","b300a_nvsw","nvsw_b300b"]},allreduce:{title:"场景 ③：双机柜 144-GPU 跨柜 AllReduce 分布式训练 (GPUDirect RDMA)",summary:"机柜#1 B300 → PCIe Gen6 x16 (256 GB/s 双) → ConnectX-8 (800G OSFP) → 顶部 4-Rail 光纤 → Quantum-X800 Q3400 (SHARP v4 跨柜归约) → 机柜#2 B300",latency:"1-Hop 轨道对齐无阻塞跨柜，双柜对传 57.6 单 / 115.2 双 Tb/s",activeNodes:["b300_a","cx8","q3400","rack2"],activeEdges:["cx8_b300a","cx8_q3400","q3400_rack2"]},ckpt:{title:"场景 ④：万亿参数 Checkpoint 异步落盘 (Grace + BlueField-3 卸载)",summary:"B300 HBM3e → NVLink-C2C (450 GB/s 双/卡) → Grace 480GB LPDDR5X (异步秒级快照，GPU 立刻恢复训练！) → BlueField-3 DPU (双口 400G 硬件加密/压缩) → Spectrum-X 并行全闪存储",latency:"GPU 暂停时间缩短至秒级，后台由 Grace + DPU 异步写入并行文件系统",activeNodes:["hbm","b300_a","grace","bf3","storage"],activeEdges:["b300a_hbm","b300a_grace","grace_bf3","bf3_storage"]}},b=x[w]||x.moe,C=s=>b.activeNodes.includes(s),l=s=>b.activeEdges.includes(s);return`
      <div class="sim-controls">
        <button class="sim-btn${w==="gds"?" active":""}" data-flow="gds">① GDS 权重加载与推理</button>
        <button class="sim-btn${w==="moe"?" active":""}" data-flow="moe">② 72-GPU 柜内 MoE (NVLink 5)</button>
        <button class="sim-btn${w==="allreduce"?" active":""}" data-flow="allreduce">③ 144-GPU 跨柜 AllReduce (CX-8)</button>
        <button class="sim-btn${w==="ckpt"?" active":""}" data-flow="ckpt">④ Checkpoint 异步落盘 (BF-3)</button>
      </div>
      <svg viewBox="0 0 980 370" class="topo-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- Edges (Inactive dim vs Active glowing animated dash!) -->
        <line x1="150" y1="92" x2="275" y2="92" class="${l("b300a_hbm")?"flow-edge cyan":"idle-edge"}"/>
        <line x1="390" y1="138" x2="390" y2="225" class="${l("b300a_nvsw")?"flow-edge orange":"idle-edge"}"/>
        <line x1="505" y1="265" x2="620" y2="265" class="${l("nvsw_b300b")?"flow-edge orange":"idle-edge"}"/>
        <line x1="330" y1="138" x2="180" y2="225" class="${l("b300a_grace")?"flow-edge green":"idle-edge"}"/>
        <line x1="150" y1="305" x2="150" y2="335" class="${l("grace_bf3")?"flow-edge purple":"idle-edge"}"/>
        <line x1="255" y1="312" x2="620" y2="338" class="${l("bf3_storage")?"flow-edge purple":"idle-edge"}"/>

        <line x1="505" y1="92" x2="615" y2="92" class="${l("cx8_b300a")?"flow-edge cyan":"idle-edge"}"/>
        <line x1="705" y1="138" x2="705" y2="182" class="${l("ssd_cx8")?"flow-edge gold":"idle-edge"}"/>
        <line x1="795" y1="92" x2="848" y2="92" class="${l("cx8_q3400")?"flow-edge cyan":"idle-edge"}"/>
        <line x1="905" y1="138" x2="905" y2="225" class="${l("q3400_rack2")?"flow-edge cyan":"idle-edge"}"/>

        <!-- Nodes -->
        <g class="${C("hbm")?"sim-node active":"sim-node"}">
          <rect x="24" y="54" width="128" height="76" rx="9" fill="#072227" stroke="#00f5d4" stroke-width="2"/>
          <text x="88" y="84" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">288GB HBM3e</text>
          <text x="88" y="105" text-anchor="middle" fill="#00f5d4" font-size="10.5" font-family="monospace">8 TB/s 显存总线</text>
        </g>

        <g class="${C("b300_a")?"sim-node active":"sim-node"}">
          <rect x="275" y="46" width="230" height="92" rx="10" fill="#102b19" stroke="#76b900" stroke-width="2.2"/>
          <text x="390" y="75" text-anchor="middle" fill="#fff" font-size="13.5" font-weight="800">B300 Ultra GPU (机柜#1)</text>
          <text x="390" y="96" text-anchor="middle" fill="#95e600" font-size="10.5" font-family="monospace">15稠/20稀 PF FP4 · 10 TB/s 双芯</text>
          <text x="390" y="116" text-anchor="middle" fill="#facc15" font-size="10" font-family="monospace">800GB/s 解压 · 2× Attention SFU</text>
        </g>

        <g class="${C("cx8")?"sim-node active":"sim-node"}">
          <rect x="615" y="48" width="180" height="88" rx="10" fill="#0a2036" stroke="#38bdf8" stroke-width="2.2"/>
          <text x="705" y="76" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">ConnectX-8 SuperNIC</text>
          <text x="705" y="96" text-anchor="middle" fill="#38bdf8" font-size="10.5" font-family="monospace">内置 48-Lane PCIe6 交换</text>
          <text x="705" y="116" text-anchor="middle" fill="#7dd3fc" font-size="10" font-family="monospace">800G OSFP · RDMA/GDS</text>
        </g>

        <g class="${C("q3400")?"sim-node active":"sim-node"}">
          <rect x="848" y="54" width="112" height="84" rx="9" fill="#071e26" stroke="#00f5d4" stroke-width="2"/>
          <text x="904" y="84" text-anchor="middle" fill="#00f5d4" font-size="12" font-weight="800">Q3400 800G</text>
          <text x="904" y="103" text-anchor="middle" fill="#e2e8f0" font-size="10" font-family="monospace">144口 · SHARP v4</text>
          <text x="904" y="122" text-anchor="middle" fill="#94a3b8" font-size="9.5">4-Rail 1-Hop</text>
        </g>

        <g class="${C("ssd")?"sim-node active":"sim-node"}">
          <rect x="630" y="180" width="150" height="50" rx="8" fill="#211b09" stroke="#facc15" stroke-width="1.8"/>
          <text x="705" y="201" text-anchor="middle" fill="#fde047" font-size="11" font-weight="800">E1.S NVMe SSD (×8)</text>
          <text x="705" y="219" text-anchor="middle" fill="#cbd5e1" font-size="9.5" font-family="monospace">PCIe Gen5 x4 · GDS 直通</text>
        </g>

        <g class="${C("grace")?"sim-node active":"sim-node"}">
          <rect x="44" y="225" width="212" height="80" rx="9" fill="#0c2d48" stroke="#38bdf8" stroke-width="2"/>
          <text x="150" y="253" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">Grace CPU + 480GB LPDDR5X</text>
          <text x="150" y="273" text-anchor="middle" fill="#95e600" font-size="10.5" font-family="monospace">NVLink-C2C 450 GB/s* / 卡</text>
          <text x="150" y="292" text-anchor="middle" fill="#c084fc" font-size="10" font-family="monospace">384 GB/s ECC 异步快照缓冲</text>
        </g>

        <g class="${C("nvswitch")?"sim-node active":"sim-node"}">
          <rect x="295" y="225" width="210" height="80" rx="9" fill="#261709" stroke="#f97316" stroke-width="2"/>
          <text x="400" y="253" text-anchor="middle" fill="#fff" font-size="12.5" font-weight="800">18× NVSwitch 5 (5,184铜缆)</text>
          <text x="400" y="273" text-anchor="middle" fill="#fb923c" font-size="10.5" font-family="monospace">单卡 1,800 GB/s* · 整柜 130 TB/s*</text>
          <text x="400" y="292" text-anchor="middle" fill="#fed7aa" font-size="9.5">SHARP v4 柜内硬件归约</text>
        </g>

        <g class="${C("b300_b")?"sim-node active":"sim-node"}">
          <rect x="620" y="238" width="166" height="58" rx="9" fill="#102b19" stroke="#76b900" stroke-width="2"/>
          <text x="703" y="263" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">柜内其余 71× B300</text>
          <text x="703" y="282" text-anchor="middle" fill="#95e600" font-size="10" font-family="monospace">共享 20.7 TB HBM3e</text>
        </g>

        <g class="${C("rack2")?"sim-node active":"sim-node"}">
          <rect x="844" y="225" width="118" height="80" rx="9" fill="#102b19" stroke="#76b900" stroke-width="2"/>
          <text x="903" y="255" text-anchor="middle" fill="#fff" font-size="12" font-weight="800">机柜 #2</text>
          <text x="903" y="274" text-anchor="middle" fill="#95e600" font-size="10.5" font-family="monospace">72× B300 GPU</text>
          <text x="903" y="293" text-anchor="middle" fill="#7dd3fc" font-size="9.5">合计 144 GPU</text>
        </g>

        <g class="${C("bf3")?"sim-node active":"sim-node"}">
          <rect x="44" y="322" width="212" height="40" rx="8" fill="#1d102b" stroke="#a855f7" stroke-width="1.8"/>
          <text x="150" y="346" text-anchor="middle" fill="#e9d5ff" font-size="11" font-weight="800">BlueField-3 DPU (双口 400G 卸载)</text>
        </g>

        <g class="${C("storage")?"sim-node active":"sim-node"}">
          <rect x="620" y="318" width="342" height="44" rx="8" fill="#1d102b" stroke="#a855f7" stroke-width="1.8"/>
          <text x="791" y="344" text-anchor="middle" fill="#e9d5ff" font-size="11.5" font-weight="800">Spectrum-X SN5600 → 并行全闪存储 (WEKA/Lustre)</text>
        </g>
      </svg>
      <div class="sim-summary-box">
        <div class="sim-sum-title">${b.title}</div>
        <div class="sim-sum-path">${b.summary}</div>
        <div class="sim-sum-lat">✓ ${b.latency}</div>
      </div>`}return`
      <svg viewBox="0 0 980 465" class="topo-svg" xmlns="http://www.w3.org/2000/svg">
        <!-- LEFT SIDE: NVL4 (User's Reference Diagram) -->
        <rect x="16" y="16" width="460" height="404" rx="12" fill="rgba(15,23,36,0.75)" stroke="#64748b" stroke-width="1.5"/>
        <text x="246" y="44" text-anchor="middle" fill="#f8fafc" font-size="14" font-weight="800">GB200 / GB300 NVL4 (4卡全互连直连型)</text>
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

        ${[{x:176,y:148,t:"GPU 0"},{x:260,y:148,t:"GPU 2"},{x:176,y:268,t:"GPU 1"},{x:260,y:268,t:"GPU 3"}].map(x=>`
          <rect x="${x.x}" y="${x.y}" width="56" height="48" rx="6" fill="#13331c" stroke="#76b900" stroke-width="1.8"/>
          <text x="${x.x+28}" y="${x.y+28}" text-anchor="middle" fill="#fff" font-size="11" font-weight="800">${x.t}</text>
        `).join("")}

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

        ${[{x:664,y:98,t:"B300 0"},{x:748,y:98,t:"B300 2"},{x:664,y:176,t:"B300 1"},{x:748,y:176,t:"B300 3"}].map(x=>`
          <rect x="${x.x}" y="${x.y}" width="56" height="44" rx="6" fill="#13331c" stroke="#76b900" stroke-width="1.8"/>
          <text x="${x.x+28}" y="${x.y+26}" text-anchor="middle" fill="#fff" font-size="10.5" font-weight="800">${x.t}</text>
        `).join("")}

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
      </svg>`}function d(){t.innerHTML=`
      <div class="topo-switch-bar">
        ${f.map(u=>`<button class="topo-tab-btn${u.id===i?" active":""}" data-topo="${u.id}">${u.label}</button>`).join("")}
      </div>
      <div class="topo-canvas-box">
        ${p(i)}
      </div>
    `,t.querySelectorAll("[data-topo]").forEach(u=>{u.addEventListener("click",()=>{i=u.dataset.topo,d()})}),t.querySelectorAll("[data-flow]").forEach(u=>{u.addEventListener("click",()=>{w=u.dataset.flow,d()})})}d()}function W0(t){const o=document.getElementById("specs-modal"),i=document.querySelectorAll("[data-open-specs]"),f=document.getElementById("close-specs-modal"),w=document.getElementById("specs-modal-tabs"),p=document.getElementById("specs-modal-content");let d="guide";function u(){w.innerHTML="";for(const l of F0){const s=document.createElement("button");s.className=`spec-tab-btn${l.id===d?" active":""}`,s.textContent=l.label,s.addEventListener("click",()=>{d=l.id,u(),x()}),w.appendChild(s)}}function x(){if(d==="guide"){p.innerHTML=`
        <p class="enc-intro">不管你是第一次听说 AI 算力机柜的小白，还是准备做选型和机房规划的架构师，按下面 <strong>6 个循序渐进的关卡</strong> 边看 3D 拆解边读通俗原理解析，10 分钟即可从零贯通整台 NVIDIA GB300 NVL72。</p>
        <div class="enc-section-label">一、6 步通关路线图（点击每步按钮直接联动跳转 3D 现场视角）</div>
        <div class="roadmap-grid">
          ${t0.map((s,v)=>`
            <div class="roadmap-card">
              <div class="rm-top">
                <span class="rm-step">STEP ${s.step}</span>
                <span class="rm-level" style="color:${s.levelColor};border-color:${s.levelColor}55;background:${s.levelColor}18">${s.level}</span>
              </div>
              <h3>${s.title}</h3>
              <p class="rm-summary">${s.summary}</p>
              <div class="rm-facts">
                ${s.keyFacts.map(I=>`<span class="rm-fact-pill">${I}</span>`).join("")}
              </div>
              <button class="rm-jump-btn" data-roadmap-idx="${v}">${s.jumpLabel}</button>
            </div>`).join("")}
        </div>

        <div class="enc-section-label" style="margin-top:20px">二、AI 硬件高频黑话一秒翻译（小白防劝退辞典）</div>
        <div class="jargon-grid">
          ${R0.map(s=>`
            <div class="jargon-card">
              <div class="jargon-term">${s.term}</div>
              <div class="jargon-plain">${s.plain}</div>
            </div>`).join("")}
        </div>
      `,p.querySelectorAll("[data-roadmap-idx]").forEach(s=>{s.addEventListener("click",()=>{const v=t0[Number(s.dataset.roadmapIdx)];v&&(v.jumpAction.modalTab?(d=v.jumpAction.modalTab,u(),x()):(C(),t&&t(v.jumpAction)))})});return}const l=$0[d];if(l){if(d==="superpod"){p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-kpi-grid">
          ${l.suKpis.map(s=>`
            <div class="enc-kpi">
              <div class="enc-kpi-k">${s.k}</div>
              <div class="enc-kpi-v" style="font-size:16px">${s.v}</div>
              <div class="enc-kpi-s">${s.sub}</div>
            </div>`).join("")}
        </div>

        <div class="enc-section-label">一、官方 5 大逻辑网络分段 / 4 张物理网络架构 (RA Pages 18–27)</div>
        <div class="enc-silicon-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:18px">
          ${l.fiveSegments.map(s=>`
            <div class="enc-card">
              <div class="enc-card-badge">${s.fabric} · ${s.hw}</div>
              <h3 style="margin-bottom:6px">${s.name}</h3>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.58">${s.detail}</div>
            </div>`).join("")}
        </div>

        <div class="enc-section-label">二、官方 Table 3：Quantum-X800 InfiniBand (Q3400-RD) 两层 Fat-Tree 扩展表</div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead><tr>${l.ibScaleHeaders.map(s=>`<th>${s}</th>`).join("")}</tr></thead>
            <tbody>
              ${l.ibScaleRows.map((s,v)=>`
                <tr class="${v===4?"highlight-row":""}">
                  <td class="col-key">${s[0]}</td>
                  <td class="col-val" style="color:#95e600">${s[1]}</td>
                  <td class="col-muted">${s[2]}</td>
                  <td class="col-val">${s[3]}</td>
                  <td class="col-val" style="color:#38bdf8">${s[4]}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="enc-section-label">三、官方 Table 4：Spectrum-4 (SN5600D) 存储与带内以太网扩展表</div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead><tr>${l.ethScaleHeaders.map(s=>`<th>${s}</th>`).join("")}</tr></thead>
            <tbody>
              ${l.ethScaleRows.map(s=>`
                <tr>
                  <td class="col-key">${s[0]}</td>
                  <td class="col-val" style="color:#a855f7">${s[1]}</td>
                  <td class="col-val">${s[2]}</td>
                  <td class="col-val">${s[3]}</td>
                  <td class="col-val">${s[4]}</td>
                  <td class="col-val" style="color:#00f5d4">${s[5]}</td>
                  <td class="col-muted">${s[6]}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="enc-notes" style="margin-bottom:16px"><div>• ${l.ethNotes}</div></div>

        <div class="enc-section-label">四、官方双层存储架构 &amp; Table 5 吞吐指标 (HPS RoCEv2 vs User NFS)</div>
        <div class="enc-silicon-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:12px">
          ${l.storageTiers.map(s=>`
            <div class="enc-card">
              <div class="enc-card-badge">DGX SUPERPOD CERTIFIED STORAGE</div>
              <h3>${s.title}</h3>
              <div class="enc-notes" style="padding-top:0">${s.points.map(v=>`<div>• ${v}</div>`).join("")}</div>
            </div>`).join("")}
        </div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead><tr>${l.storageHeaders.map(s=>`<th>${s}</th>`).join("")}</tr></thead>
            <tbody>
              ${l.storageRows.map(s=>`
                <tr>
                  <td class="col-key">${s[0]}</td>
                  <td class="col-val">${s[1]}</td>
                  <td class="col-val" style="color:#95e600">${s[2]}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="enc-section-label" style="margin-top:16px">五、官方 Figure 17：5 层 NVIDIA Mission Control 软件栈 &amp; Run:ai 双平面架构</div>
        <div class="topo-canvas-box" style="margin-bottom:14px">
          <svg viewBox="0 0 980 330" class="topo-svg" xmlns="http://www.w3.org/2000/svg">
            <!-- Layer 5: NVIDIA AI Enterprise -->
            <rect x="16" y="10" width="948" height="48" rx="8" fill="#111a28" stroke="#64748b" stroke-width="1.4"/>
            <text x="490" y="27" text-anchor="middle" fill="#f8fafc" font-size="11.5" font-weight="800">Layer 5 · NVIDIA AI Enterprise (NGC / Magnum IO)</text>
            <rect x="34" y="33" width="280" height="19" rx="4" fill="#1e293b"/><text x="174" y="46" text-anchor="middle" fill="#cbd5e1" font-size="10">NIM 推理微服务</text>
            <rect x="350" y="33" width="280" height="19" rx="4" fill="#1e293b"/><text x="490" y="46" text-anchor="middle" fill="#cbd5e1" font-size="10">AI Application SDK &amp; Frameworks (Dynamo / TRT-LLM)</text>
            <rect x="666" y="33" width="280" height="19" rx="4" fill="#1e293b"/><text x="806" y="46" text-anchor="middle" fill="#cbd5e1" font-size="10">AI Microservices</text>

            <!-- Layer 4 + 3 + 2: NVIDIA Mission Control SW Stack (Green core box) -->
            <rect x="16" y="68" width="948" height="140" rx="10" fill="rgba(118,185,0,0.14)" stroke="#76b900" stroke-width="2"/>
            <text x="490" y="86" text-anchor="middle" fill="#95e600" font-size="12.5" font-weight="800">NVIDIA Mission Control Full-Stack Software (Layers 2–4)</text>

            <!-- Layer 4: Run:ai + Autonomous Job Recovery -->
            <rect x="34" y="94" width="446" height="28" rx="5" fill="#0d2614" stroke="#76b900"/>
            <text x="257" y="112" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">NVIDIA Run:ai (用户态 K8s Control Plane + 管理态 K8s Cluster)</text>
            <rect x="496" y="94" width="450" height="28" rx="5" fill="#0d2614" stroke="#76b900"/>
            <text x="721" y="112" text-anchor="middle" fill="#e2e8f0" font-size="11" font-weight="700">Autonomous Job Recovery w/ Slurm (内存级 Checkpoint 无感续训)</text>

            <!-- Layer 3: BCM -->
            <rect x="34" y="130" width="912" height="32" rx="5" fill="#143311" stroke="#95e600"/>
            <text x="72" y="150" text-anchor="middle" fill="#95e600" font-size="11.5" font-weight="800">BCM</text>
            <text x="526" y="150" text-anchor="middle" fill="#f1f5f9" font-size="10.2" font-family="monospace">Slurm │ 自动装机 │ 资产管理 │ 机柜管控 │ 漏液监控与控制 │ BMS 对接 │ 固件自动化 │ 能效功耗曲线</text>

            <!-- Layer 2: Telemetry + Validation -->
            <rect x="34" y="170" width="446" height="28" rx="5" fill="#0b1f29" stroke="#38bdf8"/>
            <text x="257" y="188" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="700">Telemetry &amp; Observability (Grafana / Prometheus / Loki)</text>
            <rect x="496" y="170" width="450" height="28" rx="5" fill="#0b1f29" stroke="#38bdf8"/>
            <text x="721" y="188" text-anchor="middle" fill="#7dd3fc" font-size="10.5" font-weight="700">Validation &amp; Diagnostics (基线压测 / 健康巡检 / 自主硬件恢复)</text>

            <!-- Layer 1: BareMetal + Infrastructure Services -->
            <rect x="16" y="218" width="464" height="46" rx="8" fill="#111927" stroke="#475569"/>
            <text x="248" y="237" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Layer 1A · BareMetal System SW Stack</text>
            <text x="248" y="254" text-anchor="middle" fill="#94a3b8" font-size="10.5" font-family="monospace">Drivers · Base OS · Configuration</text>

            <rect x="496" y="218" width="468" height="46" rx="8" fill="#111927" stroke="#475569"/>
            <text x="730" y="237" text-anchor="middle" fill="#fff" font-size="11.5" font-weight="800">Layer 1B · Infrastructure Service SW Stack</text>
            <text x="730" y="254" text-anchor="middle" fill="#95e600" font-size="10.5" font-family="monospace">UFM (InfiniBand) · NMX-M (NVLink) · Storage · ETH</text>

            <!-- Foundation: Hardware + Data Center BMS -->
            <rect x="16" y="274" width="948" height="42" rx="8" fill="#091522" stroke="#0ea5e9" stroke-width="1.6"/>
            <text x="490" y="293" text-anchor="middle" fill="#38bdf8" font-size="12" font-weight="800">Foundation · DGX GB300 Hardware + Data Center BMS (Building Management System)</text>
            <text x="490" y="309" text-anchor="middle" fill="#94a3b8" font-size="10" font-family="monospace">eBGP + VTEP 客户边缘上联 (≥2×100GbE DR1) · 供电与液冷 OT 遥测闭环</text>
          </svg>
        </div>

        <div class="enc-section-label">六、客户边缘上联与机房 BMS 集成规范 (RA Pages 26–28)</div>
        <div class="enc-notes">${l.edgeDetails.map(s=>`<div>${s}</div>`).join("")}</div>
      `;return}if(d==="compute"){p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-kpi-grid">
          ${l.highlights.map(s=>`
            <div class="enc-kpi">
              <div class="enc-kpi-k">${s.k}</div>
              <div class="enc-kpi-v">${s.v}</div>
              <div class="enc-kpi-s">${s.sub}</div>
            </div>`).join("")}
        </div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead>
              <tr>${l.tableHeaders.map(s=>`<th>${s}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${l.tableRows.map((s,v)=>`
                <tr class="${v===0?"highlight-row":""}">
                  ${s.map((I,g)=>`<td class="${g===0?"col-key":"col-val"}">${I}</td>`).join("")}
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
        <div class="enc-notes">${l.notes.map(s=>`<div>${s}</div>`).join("")}</div>
      `;return}if(d==="silicon"){p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-silicon-grid">
          ${l.cards.map(s=>`
            <div class="enc-card">
              <div class="enc-card-badge">${s.badge}</div>
              <h3>${s.title}</h3>
              <div class="enc-kv-list">
                ${s.items.map(([v,I])=>`
                  <div class="enc-kv-row">
                    <span class="enc-kv-k">${v}</span>
                    <span class="enc-kv-v">${I}</span>
                  </div>`).join("")}
              </div>
            </div>`).join("")}
        </div>
      `;return}if(d==="bandwidth"){p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-section-label">互联带宽拓扑原理图 (点击切换 单托盘 / 双机柜 / NVL4 vs NVL72 对比)</div>
        <div id="enc-topo-mount" style="margin-bottom:18px"></div>
        <div class="enc-section-label">7 级全域带宽金字塔对比</div>
        <div class="enc-bars">
          ${l.bars.map(v=>`
            <div class="enc-bar-item">
              <div class="enc-bar-top">
                <span class="enc-bar-lbl">${v.label}</span>
                <span class="enc-bar-val" style="color:${v.color}">${v.val}</span>
              </div>
              <div class="enc-bar-track">
                <div class="enc-bar-fill" style="width:${v.pct}%;background:linear-gradient(90deg, ${v.color}cc, ${v.color})"></div>
              </div>
              <div class="enc-bar-proto">${v.proto}</div>
            </div>`).join("")}
        </div>
      `;const s=document.getElementById("enc-topo-mount");s&&H0(s,"tray");return}if(d==="protocols"){p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-kpi-grid">
          ${l.cx8Highlights.map(s=>`
            <div class="enc-kpi">
              <div class="enc-kpi-k">${s.k}</div>
              <div class="enc-kpi-v" style="font-size:15.5px">${s.v}</div>
              <div class="enc-kpi-s">${s.sub}</div>
            </div>`).join("")}
        </div>

        <div class="enc-section-label">一、6 大高速互联总线与协议物理层硬核对比</div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead>
              <tr>${l.protocolHeaders.map(s=>`<th>${s}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${l.protocolRows.map((s,v)=>`
                <tr class="${v===1||v===3?"highlight-row":""}">
                  <td class="col-key">${s[0]}</td>
                  <td class="col-muted">${s[1]}</td>
                  <td class="col-val">${s[2]}</td>
                  <td class="col-val" style="color:#38bdf8">${s[3]}</td>
                  <td style="color:#95e600;font-weight:700">${s[4]}</td>
                  <td style="color:#cbd5e1">${s[5]}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="enc-section-label" style="margin-top:16px">二、ConnectX-8 内置 PCIe Gen6 交换 &amp; NVLink 5 铜缆物理层揭秘</div>
        <div class="enc-silicon-grid" style="grid-template-columns:repeat(2,1fr);margin-bottom:18px">
          ${l.cx8Details.map(s=>`
            <div class="enc-card">
              <div class="enc-card-badge">${s.badge}</div>
              <h3>${s.title}</h3>
              <div class="enc-kv-list">
                ${s.items.map(([v,I])=>`
                  <div class="enc-kv-row">
                    <span class="enc-kv-k">${v}</span>
                    <span class="enc-kv-v">${I}</span>
                  </div>`).join("")}
              </div>
            </div>`).join("")}
        </div>

        <div class="enc-section-label">三、Blackwell Ultra B300 芯片内部 4 大专用硬件引擎</div>
        <div class="enc-kpi-grid" style="grid-template-columns:repeat(2,1fr)">
          ${l.b300Engines.map(s=>`
            <div class="enc-card">
              <div class="enc-card-badge">${s.badge}</div>
              <h3>${s.name}</h3>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.58">${s.desc}</div>
            </div>`).join("")}
        </div>
      `;return}if(d==="power"){p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-section-label">单台 GB300 NVL72 整机柜功耗构成 (~142 kW 标称)</div>
        <div class="enc-stacked-bar">
          ${l.breakdown.map(s=>`
            <div class="enc-seg" style="width:${s.pct}%;background:${s.color}" title="${s.name}: ${s.kw} kW (${s.pct}%)">
              ${s.pct>10?`<span>${s.kw} kW</span>`:""}
            </div>`).join("")}
        </div>
        <div class="enc-legend">
          ${l.breakdown.map(s=>`
            <div class="enc-leg-item">
              <span class="enc-leg-dot" style="background:${s.color}"></span>
              <span>${s.name}</span>
              <strong>${s.kw} kW (${s.pct}%)</strong>
            </div>`).join("")}
        </div>
        <div class="enc-kpi-grid three-col" style="margin-top:16px">
          ${l.specs.map(s=>`
            <div class="enc-kpi">
              <div class="enc-kpi-k">${s.k}</div>
              <div class="enc-kpi-v">${s.v}</div>
              <div class="enc-kpi-s">${s.sub}</div>
            </div>`).join("")}
        </div>
        <div class="enc-notes">${l.notes.map(s=>`<div>${s}</div>`).join("")}</div>
      `;return}if(d==="thermal"){p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-section-label">整机柜散热分担比例 (90% 直接液冷 vs 10% 辅助风冷)</div>
        <div class="enc-stacked-bar">
          <div class="enc-seg" style="width:${l.split.liquidPct}%;background:linear-gradient(90deg,#0284c7,#38bdf8)">
            <span>直接液冷 DLC · ${l.split.liquidPct}% (${l.split.liquidKw})</span>
          </div>
          <div class="enc-seg" style="width:${l.split.airPct}%;background:#64748b">
            <span>风冷 ${l.split.airPct}%</span>
          </div>
        </div>
        <div class="enc-kpi-grid three-col" style="margin-top:16px">
          ${l.specs.map(s=>`
            <div class="enc-kpi">
              <div class="enc-kpi-k">${s.k}</div>
              <div class="enc-kpi-v">${s.v}</div>
              <div class="enc-kpi-s">${s.sub}</div>
            </div>`).join("")}
        </div>
        <div class="enc-notes">${l.notes.map(s=>`<div>${s}</div>`).join("")}</div>
      `;return}if(d==="compare"){p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead>
              <tr>${l.tableHeaders.map(s=>`<th>${s}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${l.tableRows.map(s=>`
                <tr>
                  <td class="col-key">${s[0]}</td>
                  <td class="col-muted">${s[1]}</td>
                  <td class="col-val">${s[2]}</td>
                  <td class="col-delta">${s[3]}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;return}d==="anatomy"&&(p.innerHTML=`
        <p class="enc-intro">${l.intro}</p>
        <div class="enc-section-label">一、48U MGX 机柜逐层 U 位排布逻辑 (从顶到底)</div>
        <div class="enc-table-wrap">
          <table class="enc-table">
            <thead>
              <tr>${l.elevationHeaders.map(s=>`<th>${s}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${l.elevationRows.map(s=>`
                <tr>
                  <td class="col-val" style="color:#95e600;white-space:nowrap">${s[0]}</td>
                  <td class="col-key">${s[1]}</td>
                  <td class="col-muted">${s[2]}</td>
                  <td style="color:#cbd5e1">${s[3]}</td>
                </tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="enc-section-label" style="margin-top:18px">二、核心工程数字的精确数学推导 (拒绝黑盒记忆)</div>
        <div class="enc-silicon-grid" style="margin-bottom:18px">
          ${l.mathProof.map(s=>`
            <div class="enc-card">
              <div class="enc-card-badge">FIRST-PRINCIPLES MATH</div>
              <h3>${s.title}</h3>
              <div style="font-family:var(--font-mono);font-size:11.5px;color:#38bdf8;background:rgba(14,165,233,0.1);border:1px solid rgba(56,189,248,0.3);border-radius:7px;padding:8px 10px;margin-bottom:9px;line-height:1.45">${s.formula}</div>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.55">${s.detail}</div>
            </div>`).join("")}
        </div>

        <div class="enc-section-label">三、NVIDIA AI 工厂官方全栈软件生态</div>
        <div class="enc-kpi-grid" style="grid-template-columns:repeat(2,1fr)">
          ${l.softwareStack.map(s=>`
            <div class="enc-card">
              <div class="enc-card-badge">${s.role}</div>
              <h3>${s.name}</h3>
              <div style="font-size:12px;color:#cbd5e1;line-height:1.55">${s.desc}</div>
            </div>`).join("")}
        </div>
      `)}}function b(l){l&&(d=l),u(),x(),o.classList.remove("hidden")}function C(){o.classList.add("hidden")}return i.forEach(l=>l.addEventListener("click",()=>b(l.dataset.openSpecs||"compute"))),f.addEventListener("click",C),o.addEventListener("click",l=>{l.target===o&&C()}),window.addEventListener("keydown",l=>{l.key==="Escape"&&!o.classList.contains("hidden")&&C()}),{open:b,close:C}}const Te=.6,ue=2.495,Ve=1.068,pe=.04445,ot=.14;function O(t){return ot+(t-.5)*pe}function Le(t,o){t.traverse(i=>{i.isMesh&&(i.userData={...i.userData,...o})}),t.userData={...t.userData,...o}}function le(t,o,i){t.push({object:o,basePos:o.position.clone(),explodeOffset:i.clone()})}function $t(t){const o=new k;o.name="GB300_NVL72_Rack";const i=[],f=[],w=new Map,p=new k;o.add(p);const d=new n(new r(Te,.11,Ve),t.rackFrame);d.position.set(0,.075,0),d.castShadow=!0,d.receiveShadow=!0,p.add(d);for(const y of[-1,1])for(const a of[-1,1]){const c=new n(new E(.032,.036,.04,16),t.chassisSteel);c.position.set(y*(Te/2-.06),.02,a*(Ve/2-.08)),p.add(c)}const u=new n(new r(Te,.1,Ve),t.rackFrame);u.position.set(0,ue-.05,0),u.castShadow=!0,p.add(u);const x=new n(new r(Te-.04,.082,.018),t.rackHeader);x.position.set(0,ue-.05,Ve/2+.005),p.add(x);const b=new r(.034,ue-.16,.038);for(const y of[-1,1])for(const a of[-1,1]){const c=new n(b,t.rackFrame);c.position.set(y*(Te/2-.017),ue/2,a*(Ve/2-.019)),c.castShadow=!0,p.add(c)}const C=new k,l=new k,s=new r(.014,ue-.24,.024),v=new n(s,t.nvGold),I=new n(s,t.nvGold);C.add(v),l.add(I);const g=new r(.004,ue-.34,.006),N=new n(g,t.nvGreenEmissive);N.position.set(.008,0,.01),C.add(N);const D=new n(g,t.nvGreenEmissive);D.position.set(-.008,0,.01),l.add(D),C.position.set(-.288,ue/2,Ve/2+.014),l.position.set(Te/2-.012,ue/2,Ve/2+.014),o.add(C,l),le(i,C,new e(-.22,0,.35)),le(i,l,new e(.22,0,.35));const L=new r(.012,ue-.2,Ve-.08),T=new n(L,t.brushedDarkMetal);T.position.set(-Te/2-.006,ue/2,0),T.castShadow=!0,T.receiveShadow=!0,o.add(T),f.push(T),le(i,T,new e(-.52,0,0));const F=new n(L,t.brushedDarkMetal);F.position.set(Te/2+.006,ue/2,0),F.castShadow=!0,F.receiveShadow=!0,o.add(F),f.push(F),le(i,F,new e(.52,0,0));const G=.528,V=pe*.89,M=.86,Pe=new r(G,V,M),ce=new r(G+.008,V,.018),te=new r(.016,V*.78,.022),Oe=new r(.044,V*.62,.012),Qe=new r(.024,V*.52,.012),se=new r(.007,.007,.006),Ye=new r(.11,.004,.14);function xe(y,a){const c=new k,h=new n(Pe,t.chassisCover);h.castShadow=!0,h.receiveShadow=!0,c.add(h);const m=new n(ce,t.bezelVent);m.position.set(0,0,M/2+.008),c.add(m);const U=new n(te,t.tealLatch);U.position.set(-G/2+.012,0,M/2+.018);const X=new n(te,t.tealLatch);X.position.set(G/2-.012,0,M/2+.018),c.add(U,X);for(let K=0;K<4;K++){const fe=new n(Oe,t.brushedDarkMetal);fe.position.set(-.18+K*.052,0,M/2+.017),c.add(fe)}for(let K=0;K<4;K++){const fe=new n(Qe,t.chassisSteel);fe.position.set(.06+K*.036,0,M/2+.017),c.add(fe)}const Z=new n(se,t.nvGreenEmissive);Z.position.set(.215,.006,M/2+.019);const Q=new n(se,t.ledBlue);Q.position.set(.215,-.006,M/2+.019),c.add(Z,Q);for(const K of[-.13,.13])for(const fe of[-.14,.12]){const Ne=new n(Ye,t.copper);Ne.position.set(K,V/2+.002,fe),c.add(Ne)}const Y=new n(new E(.008,.008,.035,10),t.coolantBlue);Y.rotation.x=Math.PI/2,Y.position.set(-.22,0,-M/2-.016);const be=new n(new E(.008,.008,.035,10),t.coolantRed);return be.rotation.x=Math.PI/2,be.position.set(.22,0,-M/2-.016),c.add(Y,be),c.position.set(0,O(a),.065),c}const oe=new k;o.add(oe);for(let y=0;y<10;y++){const a=42-y,c=xe(y+1,a);oe.add(c);const h=.42+y%2*.12,m=(4.5-y)*.018+.08;le(i,c,new e(0,m,h))}Le(oe,{partId:"compute_upper",specKey:"compute_tray",targetMode:"compute",label:"上部 GB300 计算托盘区 (10× 1U)",subLabel:"40× B300 GPU + 20× Grace CPU · 双击查看 Bianca 主板爆炸图"}),w.set("compute_upper",oe);const Ce=new k;o.add(Ce);for(let y=0;y<8;y++){const a=23-y,c=xe(11+y,a);Ce.add(c);const h=.42+y%2*.12,m=-(y*.016)-.08;le(i,c,new e(0,m,h))}Le(Ce,{partId:"compute_lower",specKey:"compute_tray",targetMode:"compute",label:"下部 GB300 计算托盘区 (8× 1U)",subLabel:"32× B300 GPU + 16× Grace CPU · 双击查看 Bianca 主板爆炸图"}),w.set("compute_lower",Ce);const ie=new k;o.add(ie);const Se=new r(G,V,M*.94),Me=new r(G-.05,.008,.012);for(let y=0;y<9;y++){const a=32-y,c=new k,h=new n(Se,t.brushedDarkMetal);h.castShadow=!0,c.add(h);const m=new n(ce,t.rackFrame);m.position.set(0,0,M*.94/2+.008),c.add(m);const U=new n(Me,t.nvGold);U.position.set(0,0,M*.94/2+.018),c.add(U);const X=new n(te,t.nvGold);X.position.set(-G/2+.012,0,M*.94/2+.018);const Z=new n(te,t.nvGold);Z.position.set(G/2-.012,0,M*.94/2+.018),c.add(X,Z);const Q=new n(se,t.ledAmber);Q.position.set(.205,0,M*.94/2+.02);const Y=new n(se,t.nvGreenEmissive);Y.position.set(.19,0,M*.94/2+.02),c.add(Q,Y),c.position.set(0,O(a),.09),ie.add(c),le(i,c,new e(0,(4-y)*.012,.25))}Le(ie,{partId:"switch_core",specKey:"switch_tray",targetMode:"switch",label:"中央 NVLink 5 交换托盘 (9× 1U)",subLabel:"18× 第五代 NVSwitch · 130 TB/s 双向带宽 · 双击展开爆炸图"}),w.set("switch_core",ie);function De(y,a,c,h,m){const U=new k;o.add(U);const X=new r(G,V,M*.9),Z=new r(.076,V*.78,.016),Q=new r(.048,.005,.014);for(let Y=0;Y<a;Y++){const be=y+Y,K=new k,fe=new n(X,t.chassisSteel);fe.castShadow=!0,K.add(fe);for(let Ne=0;Ne<6;Ne++){const Rt=-.21+Ne*.084,qt=new n(Z,t.brushedDarkMetal);qt.position.set(Rt,0,M*.9/2+.006),K.add(qt);const Jt=new n(Q,t.ledAmber);Jt.position.set(Rt,-.007,M*.9/2+.016),K.add(Jt);const Zt=new n(se,t.nvGreenEmissive);Zt.position.set(Rt+.025,.008,M*.9/2+.016),K.add(Zt)}K.position.set(0,O(be),.105),U.add(K),le(i,K,new e(0,m*(.14+Y*.015),.34))}return Le(U,{partId:c,specKey:"power_shelf",targetMode:"power",label:h,subLabel:"4× 33kW 电源框 (24× 5.5kW 钛金 PSU) · 双击打开爆炸图"}),w.set(c,U),U}De(43,4,"power_upper","上部 33kW 直流电源框 (U43–U46)",1),De(12,4,"power_lower","下部 33kW 直流电源框 (U12–U15)",-1);const ae=new k;o.add(ae);for(let y=0;y<2;y++){const a=new k,c=new n(new r(G,V,.56),t.brushedDarkMetal);a.add(c);const h=new n(new r(.38,V*.62,.014),t.darkPlastic);h.position.set(-.04,0,.285),a.add(h);const m=new n(se,t.ledBlue);m.position.set(.21,0,.288),a.add(m),a.position.set(0,O(47+y),.24),ae.add(a),le(i,a,new e(0,.24+y*.03,.24))}Le(ae,{partId:"tor_mgmt",specKey:"tor_mgmt",targetMode:"rack",label:"2× NVIDIA SN2201 带外管理交换机 (U47–U48)",subLabel:"全机柜 BMC 遥测、电源与液冷监控管理"}),w.set("tor_mgmt",ae);const de=new k;o.add(de);const qe=4*pe*.94,$=new n(new r(G,qe,M*.88),t.rackFrame);$.position.set(0,O(9.5),.11),de.add($);for(let y=0;y<6;y++){const a=-.21+y*.084,c=new n(new r(.074,qe*.84,.018),t.brushedDarkMetal);c.position.set(a,O(9.5),.11+M*.88/2+.008),de.add(c);const h=new n(new r(.055,.008,.02),t.purpleAccent);h.position.set(a,O(9.5)+.05,.11+M*.88/2+.012),de.add(h)}le(i,de,new e(0,-.18,.36)),Le(de,{partId:"bbu_shelf",specKey:"bbu_shelf",targetMode:"cooling",label:"BBU / 超级电容储能框 (U08–U11)",subLabel:"65 J/GPU AI 瞬态电流削峰 · 双击查看内部模块"}),w.set("bbu_shelf",de);const B=new k;o.add(B);const P=42*pe,S=new n(new r(.048,P,.018),t.busbarSilverCopper);S.position.set(0,ot+25*pe,-.39),B.add(S);for(const y of[-.032,.032]){const a=new n(new r(.012,P,.024),t.darkPlastic);a.position.set(y,ot+25*pe,-.39),B.add(a)}le(i,B,new e(0,0,-.34)),Le(B,{partId:"dc_busbar",specKey:"dc_busbar",targetMode:"power",label:"50V DC 上下分区直流铜母排 (各 1400A · 合共 2,800A)",subLabel:"上 4 框 + 下 4 框双区 50V DC 盲插干线 (支撑 142 kW)"}),w.set("dc_busbar",B);const _=new k;o.add(_);const j=O(29),H=27*pe+.04,A=-.465;for(const y of[-1,1]){const a=y*.145,c=new n(new r(.18,H,.022),t.brushedDarkMetal);c.position.set(a,j,A-.03),_.add(c);const h=new n(new r(.016,H,.08),t.chassisSteel);h.position.set(a+y*.088,j,A),_.add(h);for(let m=0;m<14;m++){const U=m<7?33+m*1.4:16+(m-7)*1.1,X=24+m%9,Z=O(U),Q=O(X),Y=a+(m%5-2)*.028,be=A-.02-m%4*.015,K=new Ke([new e(Y,Z,A+.035),new e(Y+y*.012,Z*.7+Q*.3,be),new e(Y+y*.015,Z*.3+Q*.7,be),new e(Y,Q,A+.035)]),fe=new Ae(K,18,.0058,6,!1),Ne=new n(fe,m%3===0?t.copper:t.copperWire);_.add(Ne)}for(let m=16;m<=42;m+=2){const U=new n(new r(.14,.016,.024),t.nvGold);U.position.set(a,O(m),A+.04),_.add(U)}}le(i,_,new e(0,0,-.68)),Le(_,{partId:"nvlink_spine",specKey:"nvlink_spine",targetMode:"cartridge",label:"NVLink 5 铜缆背板盒 (5,184 根无源铜缆)",subLabel:"全机柜 130 TB/s 无光模块铜缆互联脊柱 · 双击展开爆炸图"}),w.set("nvlink_spine",_);const z=new k;o.add(z);const W=new k,R=new k,J=new k;z.add(W,R,J);const Ue=44*pe,Je=ot+22*pe,rt=new n(new E(.022,.022,Ue,18),t.coolantBlue);rt.position.set(-.265,Je,-.455),W.add(rt);const dt=new n(new E(.022,.022,Ue,18),t.coolantRed);dt.position.set(.265,Je,-.455),R.add(dt);const Fe=new E(.0085,.0085,.048,10);Fe.rotateX(Math.PI/2);for(let y=16;y<=42;y++){const a=O(y),c=new n(Fe,t.qdSteel);c.position.set(-.24,a,-.43),W.add(c);const h=new n(Fe,t.qdSteel);h.position.set(.24,a,-.43),R.add(h)}const ft=6.5*pe,ye=new n(new r(G,ft,M*.92),t.brushedDarkMetal);ye.position.set(0,O(4),.08),J.add(ye);const Ze=new n(new E(.032,.032,.08,18),t.coolantBlue);Ze.rotation.x=Math.PI/2,Ze.position.set(-.14,O(4),.5);const et=new n(new E(.032,.032,.08,18),t.coolantRed);et.rotation.x=Math.PI/2,et.position.set(.14,O(4),.5),J.add(Ze,et);const $e=new n(new r(.12,.055,.015),t.ledBlue);$e.position.set(0,O(4),.485),J.add($e),le(i,W,new e(-.38,0,-.22)),le(i,R,new e(.38,0,-.22)),le(i,J,new e(0,-.14,.3)),Le(z,{partId:"cooling_manifold",specKey:"cooling_manifold",targetMode:"cooling",label:"红蓝液冷分水器 & CDU 底座接口",subLabel:"蓝色供液 / 红色回液 · 27 对无滴漏盲插快接头 · 双击展开"}),w.set("cooling_manifold",z);const ze=new k;o.add(ze);const pt=new st(.011,8,8),wt=new Ee({color:3718648}),Tt=new Ee({color:16478597}),tt=[];for(let y=0;y<18;y++){const a=y/18,c=new n(pt,wt);ze.add(c),tt.push({mesh:c,t:a,dir:1,x:-.265,z:-.455});const h=new n(pt,Tt);ze.add(h),tt.push({mesh:h,t:a,dir:-1,x:.265,z:-.455})}const _e=new k;o.add(_e);const vt=new st(.009,8,8),Vt=new Ee({color:10747648}),Gt=[];for(let y=0;y<20;y++){const a=new n(vt,Vt);_e.add(a),Gt.push({mesh:a,t:Math.random(),speed:.45+Math.random()*.35,side:y%2===0?-1:1,upper:y<10,laneOffset:(y%5-2)*.028})}const xt=[{id:"tor_mgmt",label:"SN2201 管理交换机 (U47–U48)",pos:new e(.32,O(47.5),.35),specKey:"tor_mgmt"},{id:"power_upper",label:"33kW 电源框 ×4 (U43–U46)",pos:new e(-.32,O(44.5),.45),specKey:"power_shelf"},{id:"compute_upper",label:"GB300 计算托盘 ×10 (点击拆主板)",pos:new e(.33,O(37.5),.48),specKey:"compute_tray",mode:"compute"},{id:"switch_core",label:"中央 NVLink 5 交换托盘 ×9",pos:new e(-.33,O(28),.48),specKey:"switch_tray",mode:"switch"},{id:"compute_lower",label:"GB300 计算托盘 ×8 (U16–U23)",pos:new e(.33,O(19.5),.48),specKey:"compute_tray",mode:"compute"},{id:"nvlink_spine",label:"NVLink 5 铜缆背板盒 (5,184 根)",pos:new e(0,O(28),-.58),specKey:"nvlink_spine",mode:"cartridge"},{id:"cooling_manifold",label:"红蓝液冷分水器 (DLC 90%)",pos:new e(-.35,O(12),-.46),specKey:"cooling_manifold",mode:"cooling"},{id:"bbu_shelf",label:"BBU / 超级电容削峰框 (U08–U11)",pos:new e(.32,O(9.5),.45),specKey:"bbu_shelf",mode:"cooling"}];let Ie=0;function bt(y){Ie=y;for(const a of i)a.object.position.copy(a.basePos).addScaledVector(a.explodeOffset,y)}function Et(y){for(const a of f)a.material=y?t.rackFrameXray:t.brushedDarkMetal}function At(y,a,c){if(ze.visible=a,_e.visible=c,a){const h=ot+2*pe,m=ot+44*pe;for(const U of tt){U.t=(U.t+y*.28*U.dir+1)%1;const X=(U.x<0?-.38:.38)*Ie,Z=-.22*Ie;U.mesh.position.set(U.x+X,h+U.t*(m-h),U.z+Z)}}if(c){const h=-.515-.68*Ie;for(const m of Gt){m.t=(m.t+y*m.speed)%1;const U=m.upper?O(42):O(16),X=O(28),Z=yt.lerp(U,X,m.t),Q=Math.sin(m.t*Math.PI)*.04;m.mesh.position.set(m.side*.145+m.laneOffset,Z,h-Q)}}}return{root:o,interactiveGroups:w,callouts:xt,setExplode:bt,setXRay:Et,update:At,defaultCamera:{pos:new e(2.85,1.68,3.05),target:new e(0,1.24,0)},cameraPresets:{front:{pos:new e(0,1.26,3.85),target:new e(0,1.24,0)},rear:{pos:new e(.55,1.38,-3.75),target:new e(0,1.24,-.15)},iso:{pos:new e(2.85,1.68,3.05),target:new e(0,1.24,0)},side:{pos:new e(-3.55,1.32,.25),target:new e(0,1.24,0)},top:{pos:new e(.1,4.45,1.65),target:new e(0,1.15,0)}}}}function He(t,o){t.traverse(i=>{i.isMesh&&(i.userData={...i.userData,...o})}),t.userData={...t.userData,...o}}function X0(t){const o=new k;o.name="GB300_DualRack_144GPU_Cluster";const i=[],f=new Map,w=[];function p(a,c){i.push({object:a,basePos:a.position.clone(),explodeOffset:c.clone()})}const d=-1.38,u=0,x=1.38,b=2.42,C=$t(t),l=C.root;l.position.set(d,0,0),o.add(l);const s=new he({map:gt("RACK #1","GB300 NVL72 · 72× B300","#76b900"),roughness:.35,metalness:.35}),v=new n(new r(.58,.13,.02),s);v.position.set(0,2.57,.52),l.add(v),He(l,{partId:"dual_rack_1",specKey:"dual_rack_1",label:"GB300 NVL72 机柜 #1 (72× B300)",subLabel:"柜内 130 TB/s NVLink 铜缆域 #1 · 经 72× 800G 光纤互联"}),f.set("dual_rack_1",l),p(l,new e(-.38,0,0));const I=$t(t),g=I.root;g.position.set(x,0,0),o.add(g);const N=new he({map:gt("RACK #2","GB300 NVL72 · 72× B300","#76b900"),roughness:.35,metalness:.35}),D=new n(new r(.58,.13,.02),N);D.position.set(0,2.57,.52),g.add(D),He(g,{partId:"dual_rack_2",specKey:"dual_rack_2",label:"GB300 NVL72 机柜 #2 (72× B300)",subLabel:"柜内 130 TB/s NVLink 铜缆域 #2 · 经 72× 800G 光纤互联"}),f.set("dual_rack_2",g),p(g,new e(.38,0,0));const L=new k;L.position.set(u,0,0),o.add(L);const T=.64,F=2.495,G=1.02,V=new n(new r(T,.1,G),t.rackFrame);V.position.set(0,.05,0),L.add(V);const M=new n(new r(T,.1,G),t.rackFrame);M.position.set(0,F-.05,0),L.add(M);for(const a of[-1,1])for(const c of[-1,1]){const h=new n(new r(.035,F-.14,.035),t.rackFrame);h.position.set(a*(T/2-.018),F/2,c*(G/2-.018)),L.add(h)}for(const a of[-1,1]){const c=new n(new r(.012,F-.18,G-.08),t.brushedDarkMetal);c.position.set(a*(T/2+.004),F/2,0),L.add(c),w.push(c)}const Pe=new he({map:gt("QUANTUM-X800","MoR 800G LEAF & STORAGE RACK","#0ea5e9"),roughness:.35,metalness:.35}),ce=new n(new r(.62,.13,.02),Pe);ce.position.set(0,2.57,.5),L.add(ce);const te=[62932,7780608,3718648,16436245],Oe=[2.16,1.98,1.8,1.62];for(let a=0;a<4;a++){const c=Oe[a],h=new n(new r(.56,.13,.88),t.brushedDarkMetal);h.position.set(0,c,.03),h.castShadow=!0,L.add(h);const m=new he({color:te[a],emissive:te[a],emissiveIntensity:1.1,roughness:.25});for(let U=0;U<12;U++){const X=-.22+U*.04,Z=new n(new r(.026,.036,.018),m);Z.position.set(X,c+.015,.475),L.add(Z);const Q=new n(new r(.026,.036,.018),t.chassisSteel);Q.position.set(X,c-.028,.475),L.add(Q)}}const Qe=[1.34,1.2],se=new he({color:11032055,emissive:9647082,emissiveIntensity:1.25,roughness:.25});for(const a of Qe){const c=new n(new r(.56,.095,.82),t.brushedDarkMetal);c.position.set(0,a,.05),L.add(c);const h=new n(new r(.48,.026,.018),se);h.position.set(0,a,.465),L.add(h)}const Ye=[.98,.88];for(const a of Ye){const c=new n(new r(.56,.055,.65),t.chassisCover);c.position.set(0,a,.12),L.add(c);const h=new n(new r(.44,.018,.016),t.ledBlue);h.position.set(0,a,.45),L.add(h)}const xe=new n(new r(.56,.68,.03),t.bezelVent);xe.position.set(0,.46,.46),L.add(xe),He(L,{partId:"dual_net_rack",specKey:"dual_net_rack",label:"中央 Quantum-X800 & Spectrum-X 网络柜",subLabel:"1× Q3400 (144口) 或 2× Q3200 (4×36口) + 2× SN5600 存储 + OOB"}),f.set("dual_net_rack",L);const oe=new k;o.add(oe);const Ce=3.45,ie=2.66,Se=.42,Me=new he({color:15381256,metalness:.65,roughness:.35});for(const a of[-.11,.11]){const c=new n(new r(Ce,.065,.018),Me);c.position.set(0,ie,Se+a),oe.add(c)}for(let a=-1.65;a<=1.66;a+=.22){const c=new n(new r(.02,.012,.22),Me);c.position.set(a,ie-.025,Se),oe.add(c)}const De=[];for(let a=0;a<4;a++){const c=new he({color:te[a],emissive:te[a],emissiveIntensity:.45,roughness:.3,metalness:.2}),h=Oe[a],m=Se-.075+a*.05,U=1.85-a*.28;for(const X of[-1,1]){const Q=(X<0?d:x)+(X<0?.14:-.14)+(a-1.5)*.025,Y=X*(.07+a*.045),be=new Ke([new e(Q,U,.54),new e(Q,2.48,.57),new e(Q,ie+.02,m),new e(Y,ie+.02,m),new e(Y,h+.12,.56),new e(Y,h+.01,.48)]),K=new n(new Ae(be,36,.013,8,!1),c);oe.add(K),De.push({curve:be,color:te[a],side:X,railIndex:a})}}He(oe,{partId:"dual_rail_optics",specKey:"dual_rail_optics",label:"800G 轨道优化光纤网络 (Rail 0–3)",subLabel:"72根Y型线或144根MPO · 跨柜 57.6单 / 115.2双 Tb/s"}),f.set("dual_rail_optics",oe),p(oe,new e(0,.46,.22));const ae=new k;o.add(ae);const de=new he({color:11032055,emissive:8266446,emissiveIntensity:.45,roughness:.35}),qe=new he({color:959977,emissive:223649,emissiveIntensity:.4,roughness:.35});for(const a of[-1,1]){const c=a<0?d:x,h=new Ke([new e(c-a*.22,1.32,.54),new e(c-a*.24,2.42,.52),new e(c-a*.24,2.56,.24),new e(a*.2,2.56,.24),new e(a*.2,1.32,.52),new e(a*.16,1.28,.47)]);ae.add(new n(new Ae(h,30,.011,8,!1),de));const m=new Ke([new e(c+a*.18,2.34,.54),new e(c+a*.18,2.52,.16),new e(a*.12,2.52,.16),new e(a*.12,.96,.5),new e(a*.1,.94,.45)]);ae.add(new n(new Ae(m,28,.0085,8,!1),qe))}He(ae,{partId:"dual_storage_oob",specKey:"dual_storage_oob",label:"BlueField-3 存储光纤 & SN2201 管理上联",subLabel:"紫色: 36× 400G 存储网络 · 蓝色: 双柜带外 BMC 管理汇聚"}),f.set("dual_storage_oob",ae),p(ae,new e(0,.28,.36));const $=new k;o.add($);const B=.72,P=2.28,S=1.06,_=new n(new r(B,P,S),t.chassisSteel);_.position.set(b,P/2,0),_.castShadow=!0,$.add(_);const j=new n(new r(B-.06,P-.14,.02),t.rackFrame);j.position.set(b,P/2,S/2+.005),$.add(j);const H=new n(new r(.38,.24,.018),t.ledBlue);H.position.set(b,1.72,S/2+.016),$.add(H);for(const a of[-.15,.15]){const c=new n(new E(.11,.11,.32,20),t.qdSteel);c.position.set(b+a,.65,S/2+.02),$.add(c);const h=new n(new E(.12,.12,.04,20),a<0?t.coolantBlue:t.coolantRed);h.position.set(b+a,.8,S/2+.02),$.add(h)}const A=new he({map:gt("IN-ROW CDU","600kW+ PARALLEL DLC UNIT","#0ea5e9"),roughness:.35,metalness:.35}),z=new n(new r(.66,.13,.02),A);z.position.set(b,P+.08,S/2-.02),$.add(z);const W=-.82,R=.28,J=.48,Ue=d-.32,Je=b,rt=Je-Ue,dt=(Ue+Je)/2,Fe=new n(new E(.044,.044,rt,20),t.coolantBlue);Fe.rotation.z=Math.PI/2,Fe.position.set(dt,R,W),$.add(Fe);const ft=new n(new E(.044,.044,rt,20),t.coolantRed);ft.rotation.z=Math.PI/2,ft.position.set(dt,J,W),$.add(ft);for(const[a,c]of[[R,t.coolantBlue],[J,t.coolantRed]]){const h=new n(new E(.044,.044,.34,16),c);h.rotation.x=Math.PI/2,h.position.set(b,a,-.66),$.add(h)}for(const a of[d,x]){const c=new n(new E(.026,.026,.38,14),t.coolantBlue);c.rotation.x=Math.PI/2,c.position.set(a-.265,R,-.635),$.add(c);const h=new n(new E(.04,.04,.06,12),t.nvGold);h.rotation.x=Math.PI/2,h.position.set(a-.265,R,-.68),$.add(h);const m=new n(new E(.026,.026,.38,14),t.coolantRed);m.rotation.x=Math.PI/2,m.position.set(a+.265,J,-.635),$.add(m);const U=new n(new E(.04,.04,.06,12),t.nvGold);U.rotation.x=Math.PI/2,U.position.set(a+.265,J,-.68),$.add(U)}He($,{partId:"dual_cdu_loop",specKey:"dual_cdu_loop",label:"In-Row CDU 液冷分配单元 & 红蓝并联干管",subLabel:"600kW+ 闭式换热 · 蓝色并供 / 红色并回 + 每柜独立隔离球阀"}),f.set("dual_cdu_loop",$),p($,new e(.28,0,-.52));const ye=new k;o.add(ye);const Ze=4.65,et=.52,$e=2.98,ze=new n(new r(Ze,.085,.095),t.busbarSilverCopper);ze.position.set(et,$e,-.14);const pt=new n(new r(Ze,.085,.095),t.copper);pt.position.set(et,$e,-.34),ye.add(ze,pt);for(const a of[d,u,x,b])for(const[c,h]of[[-.14,t.nvGold],[-.34,t.copper]]){const m=new n(new r(.18,.14,.14),t.brushedDarkMetal);m.position.set(a,$e-.08,c),ye.add(m);const U=new n(new E(.018,.018,.44,10),h);U.position.set(a,$e-.3,c),ye.add(U)}He(ye,{partId:"dual_power_busway",specKey:"dual_power_busway",label:"顶部 A+B 双路 415V 三相封闭母线槽",subLabel:"284 kW 标称 / 310 kW 峰值冗余配电 · 独立插接箱下电"}),f.set("dual_power_busway",ye),p(ye,new e(0,.65,-.12));const wt=new k;oe.add(wt);const Tt=new st(.024,10,10),tt=[];for(const a of De){const c=new Ee({color:a.color});for(let h=0;h<2;h++){const m=new n(Tt,c);wt.add(m),tt.push({mesh:m,curve:a.curve,t:(h*.5+a.railIndex*.17)%1,dir:h%2===0?1:-1,speed:.42+a.railIndex*.05})}}const _e=new k;$.add(_e);const vt=new st(.032,10,10),Vt=new Ee({color:3718648}),Gt=new Ee({color:16478597}),xt=[];for(let a=0;a<12;a++){const c=a/12,h=new n(vt,Vt);_e.add(h),xt.push({mesh:h,t:c,dir:-1,y:R});const m=new n(vt,Gt);_e.add(m),xt.push({mesh:m,t:c,dir:1,y:J})}const Ie=[{id:"dual_power_busway",label:"A+B 双路 415V 封闭母线槽 (284kW)",base:new e(.45,3.08,-.24),offset:new e(0,.65,-.12),specKey:"dual_power_busway"},{id:"dual_rail_optics",label:"800G 轨道光纤 (72 Y线/144 MPO · 57.6单/115.2双 Tb/s)",base:new e(-.68,2.74,.48),offset:new e(0,.46,.22),specKey:"dual_rail_optics"},{id:"dual_net_rack",label:"中央 Quantum-X800 交换柜 (1×Q3400 / 2×Q3200)",base:new e(0,1.98,.56),offset:new e(0,0,0),specKey:"dual_net_rack"},{id:"dual_storage_oob",label:"BlueField-3 存储 & OOB 管理光纤",base:new e(.68,1.38,.52),offset:new e(0,.28,.36),specKey:"dual_storage_oob"},{id:"dual_rack_1",label:"GB300 NVL72 机柜 #1 (72 GPU)",base:new e(d,1.55,.58),offset:new e(-.38,0,0),specKey:"dual_rack_1"},{id:"dual_rack_2",label:"GB300 NVL72 机柜 #2 (72 GPU)",base:new e(x,1.55,.58),offset:new e(.38,0,0),specKey:"dual_rack_2"},{id:"dual_cdu_loop",label:"In-Row CDU 液冷单元 & 红蓝并联干管",base:new e(b,1.25,.52),offset:new e(.28,0,-.52),specKey:"dual_cdu_loop"}],bt=Ie.map(a=>({...a,pos:a.base.clone()}));function Et(a){for(const c of i)c.object.position.copy(c.basePos).addScaledVector(c.explodeOffset,a);for(let c=0;c<bt.length;c++)bt[c].pos.copy(Ie[c].base).addScaledVector(Ie[c].offset,a)}function At(a){C.setXRay(a),I.setXRay(a);for(const c of w)c.material=a?t.rackFrameXray:t.brushedDarkMetal}function y(a,c,h){if(C.update(a,c,h),I.update(a,c,h),wt.visible=h,h)for(const m of tt)m.t=(m.t+a*m.speed*m.dir+1)%1,m.curve.getPointAt(m.t,m.mesh.position);if(_e.visible=c,c)for(const m of xt){m.t=(m.t+a*.24*m.dir+1)%1;const U=yt.lerp(Ue,Je,m.t);m.mesh.position.set(U,m.y,W)}}return{root:o,interactiveGroups:f,callouts:bt,setExplode:Et,setXRay:At,update:y,defaultExplode:0,defaultCamera:{pos:new e(1.15,2.85,7.65),target:new e(.45,1.55,0)},cameraPresets:{front:{pos:new e(.45,1.65,8.2),target:new e(.45,1.55,0)},rear:{pos:new e(.65,1.95,-7.65),target:new e(.45,1.35,-.35)},iso:{pos:new e(1.15,2.85,7.65),target:new e(.45,1.55,0)},side:{pos:new e(6.65,2.05,2.25),target:new e(.65,1.45,0)},top:{pos:new e(.45,7.85,2.45),target:new e(.45,1.45,0)}}}}function We(t,o){t.traverse(i=>{i.isMesh&&(i.userData={...i.userData,...o})}),t.userData={...t.userData,...o}}function K0(t){const o=new k;o.name="GB300_ComputeTray_Detail";const i=[],f=new Map;function w(B,P){i.push({object:B,basePos:B.position.clone(),explodeOffset:P.clone()})}const p=1.45,d=2.15,u=new k;o.add(u);const x=new n(new r(p,.016,d),t.chassisSteel);x.position.set(0,-.05,0),x.receiveShadow=!0,u.add(x);for(const B of[-1,1]){const P=new n(new r(.022,.11,d),t.chassisSteel);P.position.set(B*(p/2-.011),0,0),u.add(P);const S=new n(new r(.038,.095,.055),t.tealLatch);S.position.set(B*(p/2-.015),0,d/2+.025),u.add(S)}w(u,new e(0,-.42,0));const b=new k;o.add(b);for(const B of[-1,1]){const P=B*.345,S=new n(new r(.66,.018,1.42),t.pcbBianca);S.position.set(P,-.018,-.06),S.castShadow=!0,S.receiveShadow=!0,b.add(S);const _=new r(.028,.02,.028),j=new E(.009,.009,.022,10);for(let A=0;A<12;A++){const z=-.62+A*.105,W=new n(_,t.brushedDarkMetal);W.position.set(P+B*.285,.001,z),b.add(W);const R=new n(j,t.nvGold);R.position.set(P+B*.248,.002,z),b.add(R)}const H=new n(new r(.065,.012,.065),t.darkPlastic);H.position.set(P-B*.22,-.003,.56),b.add(H)}const C=new n(new r(.12,.014,1.15),t.pcbBianca);C.position.set(0,-.02,-.08),b.add(C),w(b,new e(0,-.14,0)),We(b,{partId:"part_bianca_pcb",specKey:"part_bianca_pcb",label:"双 Bianca 高密度 24 层 HDI 主板",subLabel:"Megtron 8 超低损耗基材 · PCIe Gen6 & NVLink-C2C 走线"}),f.set("part_bianca_pcb",b);const l=new k;o.add(l);const s=[[-.345,-.46],[-.345,-.04],[.345,-.46],[.345,-.04]],v=new r(.28,.014,.28),I=new r(.112,.012,.145),g=new r(.012,.01,.13),N=new r(.032,.013,.038),D=new r(.008,.005,.014);for(const[B,P]of s){const S=new k;S.position.set(B,.001,P);const _=new n(v,t.b300Substrate);_.castShadow=!0,S.add(_);const j=t.chassisSteel;for(const W of[-1,1]){const R=new n(new r(.282,.017,.014),j);R.position.set(0,.004,W*.134),S.add(R);const J=new n(new r(.014,.017,.255),j);J.position.set(W*.134,.004,0),S.add(J)}const H=new n(I,t.b300Die);H.position.set(-.06,.012,0);const A=new n(I,t.b300Die);A.position.set(.06,.012,0);const z=new n(g,t.nvGold);z.position.set(0,.011,0),S.add(H,A,z);for(const W of[-1,1])for(let R=0;R<4;R++){const J=-.084+R*.056,Ue=new n(N,t.hbmStack);Ue.position.set(J,.012,W*.098),S.add(Ue)}for(const W of[-.115,.115])for(let R=-2;R<=2;R++){const J=new n(D,t.nvGold);J.position.set(W,.009,R*.026),S.add(J)}l.add(S)}w(l,new e(0,.08,0)),We(l,{partId:"part_b300",specKey:"part_b300",label:"4× NVIDIA Blackwell Ultra (B300) GPU",subLabel:"双光罩封装硅片 + 8× HBM3e (288GB/GPU) · 10 TB/s NV-HBI"}),f.set("part_b300",l);const L=new k;o.add(L);const T=new r(.21,.018,.21),F=new r(.042,.011,.032);for(const B of[-1,1]){const P=B*.345,S=.36,_=new k;_.position.set(P,.002,S);const j=new n(new r(.26,.012,.26),t.b300Substrate);_.add(j);const H=new n(T,t.graceIHS);H.position.set(0,.013,0),H.castShadow=!0,_.add(H);for(let A=0;A<4;A++){const z=-.09+A*.06,W=new n(F,t.darkPlastic);W.position.set(z,.006,-.155);const R=new n(F,t.darkPlastic);R.position.set(z,.006,.155),_.add(W,R)}L.add(_)}w(L,new e(0,.08,.06)),We(L,{partId:"part_grace",specKey:"part_grace",label:"2× NVIDIA Grace CPU (144 Arm 核)",subLabel:"LPDDR5X ECC 内存阵列 · 900 GB/s NVLink-C2C 直连 B300"}),f.set("part_grace",L);const G=new k;o.add(G);const V=new r(.285,.026,.285),M=new r(.23,.024,.23),Pe=new E(.013,.013,.028,12);for(const[B,P]of s){const S=new n(V,t.copper);S.position.set(B,.042,P),S.castShadow=!0,G.add(S);for(const H of[-.125,.125])for(const A of[-.125,.125]){const z=new n(new E(.008,.008,.032,8),t.qdSteel);z.position.set(B+H,.044,P+A),G.add(z)}const _=new n(Pe,t.qdSteel);_.position.set(B-.08,.06,P-.09);const j=new n(Pe,t.qdSteel);j.position.set(B+.08,.06,P+.09),G.add(_,j)}for(const B of[-1,1]){const P=B*.345,S=.36,_=new n(M,t.copper);_.position.set(P,.042,S),_.castShadow=!0,G.add(_)}for(const B of[-1,1]){const P=B*.56,S=new Ke([new e(P,.048,-d/2-.05),new e(P,.064,-.46),new e(B*.42,.064,-.04),new e(B*.42,.064,.36)]),_=new n(new Ae(S,24,.012,10,!1),t.coolantBlue);G.add(_);const j=new Ke([new e(B*.25,.064,.36),new e(B*.25,.064,-.04),new e(B*.25,.064,-.46),new e(B*.2,.048,-d/2-.05)]),H=new n(new Ae(j,24,.012,10,!1),t.coolantRed);G.add(H);const A=new n(new E(.022,.022,.09,14),t.coolantBlue);A.rotation.x=Math.PI/2,A.position.set(P,.048,-d/2-.06);const z=new n(new E(.022,.022,.09,14),t.coolantRed);z.rotation.x=Math.PI/2,z.position.set(B*.2,.048,-d/2-.06),G.add(A,z)}w(G,new e(0,.36,0)),We(G,{partId:"part_coldplate",specKey:"part_coldplate",label:"6× 微通道纯铜液冷板 & 蓝/红液冷管路",subLabel:"直触 4× B300 + 2× Grace · 尾部无滴漏盲插 QD 快接头"}),f.set("part_coldplate",G);const ce=new k;o.add(ce);for(let B=0;B<4;B++){const P=-.48+B*.32,S=new k;S.position.set(P,.015,.78);const _=new n(new r(.24,.012,.28),t.pcbSwitch);S.add(_);const j=new n(new r(.11,.028,.11),t.copper);j.position.set(0,.02,-.02),S.add(j);const H=new n(new r(.075,.036,.14),t.chassisSteel);H.position.set(0,.02,.16),S.add(H);const A=new n(new r(.055,.008,.03),t.nvGreenEmissive);A.position.set(0,.02,.24),S.add(A),ce.add(S)}w(ce,new e(0,.18,.38)),We(ce,{partId:"part_cx8",specKey:"part_cx8",label:"4× ConnectX-8 800Gb/s SuperNIC 夹层网卡",subLabel:"每颗 B300 独享 800G OSFP 横向扩展高速网络通道"}),f.set("part_cx8",ce);const te=new k;o.add(te);const Oe=new n(new r(.26,.014,.24),t.pcbBianca);Oe.position.set(0,-.012,.78);const Qe=new n(new r(.16,.032,.14),t.nvGold);Qe.position.set(0,.01,.78),te.add(Oe,Qe);for(let B=0;B<8;B++){const P=-.56+B*.16,S=new n(new r(.115,.032,.22),t.brushedDarkMetal);S.position.set(P,-.018,.96),te.add(S);const _=new n(new r(.08,.01,.016),t.ledBlue);_.position.set(P,-.018,1.078),te.add(_)}w(te,new e(0,-.08,.56)),We(te,{partId:"part_bf3",specKey:"part_bf3",label:"BlueField-3 DPU & 8× E1.S 热插拔 NVMe SSD",subLabel:"基础设施安全卸载引擎 + 高速本地 Checkpoint 缓存"}),f.set("part_bf3",te);const se=new k;o.add(se);for(const B of[-1,1]){const P=new n(new r(.38,.068,.085),t.darkPlastic);P.position.set(B*.34,.005,-d/2+.02),se.add(P);for(let S=0;S<4;S++){const _=new n(new r(.065,.044,.095),t.nvGold);_.position.set(B*.34-.12+S*.08,.005,-d/2+.012),se.add(_)}}const Ye=new n(new r(.11,.062,.12),t.busbarSilverCopper);Ye.position.set(0,.005,-d/2-.02),se.add(Ye),w(se,new e(0,0,-.45)),We(se,{partId:"part_nvlink_conn",specKey:"part_nvlink_conn",label:"4× NVLink 5 盲插背板接口 & 50V 电源夹",subLabel:"每卡 1 个盲插块 (共 72 链路 / 288 对铜缆) + 50V DC 母排夹"}),f.set("part_nvlink_conn",se);const xe=new k;o.add(xe);const oe=new n(new r(p-.02,.012,d-.04),t.chassisCover);oe.position.set(0,.085,0),oe.castShadow=!0,xe.add(oe);const Ce=new n(new r(.58,.006,.14),t.rackHeader);Ce.position.set(0,.094,.45),xe.add(Ce);for(const B of[-.68,.68]){const P=new n(new r(.016,.015,d-.08),t.nvGold);P.position.set(B,.085,0),xe.add(P)}const ie=t.chassisCover.clone();ie.transparent=!0,oe.material=ie,w(xe,new e(0,.96,-.58));const Se=[{id:"part_coldplate",label:"微通道纯铜液冷板 (×6)",base:new e(-.35,.08,-.46),offset:new e(0,.42,0),specKey:"part_coldplate"},{id:"part_b300",label:"Blackwell Ultra B300 GPU (288GB HBM3e)",base:new e(.35,.03,-.46),offset:new e(0,.08,0),specKey:"part_b300"},{id:"part_grace",label:"Grace 72核 CPU + LPDDR5X",base:new e(-.35,.03,.36),offset:new e(0,.08,.06),specKey:"part_grace"},{id:"part_bianca_pcb",label:"双 Bianca 24层 HDI 主板",base:new e(.64,-.01,.15),offset:new e(0,-.14,0),specKey:"part_bianca_pcb"},{id:"part_cx8",label:"ConnectX-8 800G SuperNIC (×4)",base:new e(.48,.06,.85),offset:new e(0,.18,.38),specKey:"part_cx8"},{id:"part_bf3",label:"BlueField-3 DPU & 8× E1.S SSD",base:new e(-.38,.01,1.02),offset:new e(0,-.08,.56),specKey:"part_bf3"},{id:"part_nvlink_conn",label:"NVLink 5 盲插背板 & 50V 电源夹",base:new e(0,.05,-1.08),offset:new e(0,0,-.45),specKey:"part_nvlink_conn"}],Me=Se.map(B=>({...B,pos:B.base.clone()}));let De=!1,ae=0;function de(){De?(ie.opacity=.14,ie.depthWrite=!1):(ie.opacity=yt.lerp(1,.32,ae),ie.depthWrite=ae<.15)}function qe(B){ae=B;for(const P of i)P.object.position.copy(P.basePos).addScaledVector(P.explodeOffset,B);for(let P=0;P<Me.length;P++)Me[P].pos.copy(Se[P].base).addScaledVector(Se[P].offset,B);de()}function $(B){De=B,de()}return{root:o,interactiveGroups:f,callouts:Me,setExplode:qe,setXRay:$,update:()=>{},defaultExplode:.72,defaultCamera:{pos:new e(2.25,1.78,2.45),target:new e(0,.16,.05)},cameraPresets:{front:{pos:new e(0,.72,3.05),target:new e(0,.12,0)},rear:{pos:new e(.45,1,-2.85),target:new e(0,.12,0)},iso:{pos:new e(2.25,1.78,2.45),target:new e(0,.16,.05)},side:{pos:new e(-2.95,.88,.2),target:new e(0,.12,0)},top:{pos:new e(.05,3.35,.4),target:new e(0,.05,0)}}}}function re(t,o){t.traverse(i=>{i.isMesh&&(i.userData={...i.userData,...o})}),t.userData={...t.userData,...o}}function Lt(){const t=[];return{add(o,i){t.push({object:o,basePos:o.position.clone(),explodeOffset:i.clone()})},apply(o){for(const i of t)i.object.position.copy(i.basePos).addScaledVector(i.explodeOffset,o)}}}function j0(t){const o=new k,i=Lt(),f=new Map,w=1.42,p=1.95,d=new n(new r(w,.018,p),t.chassisSteel);d.position.set(0,-.05,0),o.add(d),i.add(d,new e(0,-.36,0));const u=new k,x=new n(new r(w-.08,.018,p-.14),t.pcbSwitch);x.position.set(0,-.015,0),u.add(x);for(let G=0;G<16;G++){const V=new n(new r(.032,.018,.032),t.brushedDarkMetal);V.position.set(-.56+G%8*.16,.002,G<8?.45:-.45),u.add(V)}o.add(u),i.add(u,new e(0,-.1,0)),re(u,{partId:"sw_pcb",specKey:"sw_pcb",label:"NVLink 5 交换主板 PCB",subLabel:"200G PAM4 超低损耗背板路由"}),f.set("sw_pcb",u);const b=new k;for(const G of[-.34,.34]){const V=new k;V.position.set(G,.004,-.04);const M=new n(new r(.32,.014,.32),t.b300Substrate),Pe=new n(new r(.19,.014,.19),t.b300Die);Pe.position.set(0,.012,0);const ce=new n(new r(.33,.016,.016),t.nvGold);ce.position.set(0,.004,.155),V.add(M,Pe,ce),b.add(V)}o.add(b),i.add(b,new e(0,.12,0)),re(b,{partId:"sw_asic",specKey:"sw_asic",label:"2× 第五代 NVSwitch ASIC",subLabel:"单托盘 14.4 TB/s 双向交换 · SHARP v4 网内计算"}),f.set("sw_asic",b);const C=new k;for(const G of[-.34,.34]){const V=new n(new r(.34,.028,.34),t.copper);V.position.set(G,.048,-.04),C.add(V)}const l=new n(new E(.014,.014,1.05,12),t.coolantBlue);l.rotation.x=Math.PI/2,l.position.set(-.46,.068,-.52);const s=new n(new E(.014,.014,1.05,12),t.coolantRed);s.rotation.x=Math.PI/2,s.position.set(.46,.068,-.52);const v=new n(new E(.013,.013,.94,12),t.qdSteel);v.rotation.z=Math.PI/2,v.position.set(0,.072,-.04),C.add(l,s,v),o.add(C),i.add(C,new e(0,.38,0)),re(C,{partId:"sw_coldplate",specKey:"sw_coldplate",label:"交换托盘双铜冷板液冷模组",subLabel:"盲插红蓝液冷直触双 NVSwitch 芯片"}),f.set("sw_coldplate",C);const I=new k;for(let G=0;G<6;G++){const V=-.5+G*.2,M=new n(new r(.14,.062,.095),t.nvGold);M.position.set(V,.008,-p/2),I.add(M)}o.add(I),i.add(I,new e(0,0,-.45)),re(I,{partId:"sw_backplane",specKey:"sw_backplane",label:"尾部高密度盲插背板端口",subLabel:"直插背部 5,184 根无源铜缆脊柱"}),f.set("sw_backplane",I);const g=new k,N=new n(new r(w,.014,p),t.brushedDarkMetal);N.position.set(0,.09,0);const D=new n(new r(w-.1,.018,.06),t.nvGold);D.position.set(0,.092,p/2-.04);const L=t.brushedDarkMetal.clone();L.transparent=!0,N.material=L,g.add(N,D),o.add(g),i.add(g,new e(0,.88,-.52));const T=[{id:"sw_coldplate",label:"双紫铜微通道冷板",base:new e(-.34,.08,-.04),offset:new e(0,.38,0),specKey:"sw_coldplate"},{id:"sw_asic",label:"第五代 NVSwitch ASIC (×2)",base:new e(.34,.04,-.04),offset:new e(0,.12,0),specKey:"sw_asic"},{id:"sw_pcb",label:"高速背板交换主板 PCB",base:new e(.55,-.01,.5),offset:new e(0,-.1,0),specKey:"sw_pcb"},{id:"sw_backplane",label:"NVLink 5 盲插背板阵列",base:new e(0,.05,-p/2),offset:new e(0,0,-.45),specKey:"sw_backplane"}],F=T.map(G=>({...G,pos:G.base.clone()}));return{root:o,interactiveGroups:f,callouts:F,defaultExplode:.72,setExplode(G){i.apply(G),F.forEach((V,M)=>V.pos.copy(T[M].base).addScaledVector(T[M].offset,G)),L.opacity=yt.lerp(1,.3,G),L.depthWrite=G<.15},setXRay(G){L.opacity=G?.14:.35,L.depthWrite=!1},update:()=>{},defaultCamera:{pos:new e(2.1,1.65,2.25),target:new e(0,.15,0)},cameraPresets:{front:{pos:new e(0,.65,2.55),target:new e(0,.12,0)},rear:{pos:new e(.35,.85,-2.45),target:new e(0,.12,0)},iso:{pos:new e(1.75,1.35,1.85),target:new e(0,.12,0)},side:{pos:new e(-2.5,.72,.15),target:new e(0,.12,0)},top:{pos:new e(.05,2.75,.3),target:new e(0,.08,0)}}}}function Q0(t){const o=new k,i=Lt(),f=new Map,w=new k,p=new n(new r(1.15,2.15,.04),t.brushedDarkMetal);p.position.set(0,0,-.14),w.add(p);for(const l of[-.57,.57]){const s=new n(new r(.035,2.15,.24),t.chassisSteel);s.position.set(l,0,-.04),w.add(s)}o.add(w),i.add(w,new e(0,0,-.52)),re(w,{partId:"cart_shroud",specKey:"cart_shroud",label:"CNC 精密铝制缆盒外壳",subLabel:"模块化盲插封装框架 · 弯曲半径保护与 EMI 屏蔽"}),f.set("cart_shroud",w);const d=new k;for(let l=0;l<36;l++){const v=(l%9-4)*.105,g=l<18?.28+l%9*.085:-.28-l%9*.085,N=(l%9-4)*.065,D=-.05-l%4*.042,L=new Ke([new e(v,g,.06),new e(v*1.06,g*.65+N*.35,D),new e(v*1.06,g*.3+N*.7,D),new e(v,N,.06)]),T=new n(new Ae(L,22,.014,8,!1),l%2===0?t.copper:t.copperWire);d.add(T)}o.add(d),i.add(d,new e(0,0,0)),re(d,{partId:"cart_bundles",specKey:"cart_bundles",label:"5,184 根双轴无源铜缆阵列",subLabel:"总长超 3.2 公里 · 200G PAM4 零光模块直连"}),f.set("cart_bundles",d);const u=new k,x=new n(new r(1.12,2.12,.025),t.rackFrame);x.position.set(0,0,.1),u.add(x);for(let l=0;l<18;l++){const s=-.94+l*.11;for(const v of[-.3,.3]){const I=new n(new r(.38,.045,.065),t.nvGold);I.position.set(v,s,.13),u.add(I)}}o.add(u),i.add(u,new e(0,0,.56)),re(u,{partId:"cart_blocks",specKey:"cart_blocks",label:"高密度浮动盲插连接器座",subLabel:"27 层计算/交换托盘同步微米级自对准对接"}),f.set("cart_blocks",u);const b=[{id:"cart_shroud",label:"CNC 铝制缆盒外壳",base:new e(-.52,.75,-.15),offset:new e(0,0,-.52),specKey:"cart_shroud"},{id:"cart_bundles",label:"5,184 根无源铜缆束",base:new e(.45,.15,-.08),offset:new e(0,0,0),specKey:"cart_bundles"},{id:"cart_blocks",label:"浮动式高频盲插端口座",base:new e(.35,-.55,.15),offset:new e(0,0,.56),specKey:"cart_blocks"}],C=b.map(l=>({...l,pos:l.base.clone()}));return{root:o,interactiveGroups:f,callouts:C,defaultExplode:.7,setExplode(l){i.apply(l),C.forEach((s,v)=>s.pos.copy(b[v].base).addScaledVector(b[v].offset,l))},setXRay(l){p.material=l?t.rackFrameXray:t.brushedDarkMetal},update:()=>{},defaultCamera:{pos:new e(2.1,.55,1.95),target:new e(0,0,0)},cameraPresets:{front:{pos:new e(0,0,3),target:new e(0,0,0)},rear:{pos:new e(0,0,-3),target:new e(0,0,0)},iso:{pos:new e(2.1,.55,1.95),target:new e(0,0,0)},side:{pos:new e(2.8,.15,0),target:new e(0,0,0)},top:{pos:new e(0,3,.8),target:new e(0,0,0)}}}}function Y0(t){const o=new k,i=Lt(),f=new Map,w=1.48,p=1.65,d=new n(new r(w,.02,p),t.chassisSteel);d.position.set(0,-.075,0);const u=new n(new r(w,.014,p),t.chassisCover);u.position.set(0,.09,0),o.add(d,u),i.add(d,new e(0,-.28,0)),i.add(u,new e(0,.55,0));const x=new k;for(let D=0;D<6;D++){const L=-.575+D*.23,T=new k;T.position.set(L,.005,.15);const F=new n(new r(.205,.115,1.15),t.brushedDarkMetal);F.castShadow=!0,T.add(F);const G=new n(new r(.208,.118,.02),t.bezelVent);G.position.set(0,0,.58),T.add(G);const V=new n(new r(.14,.016,.055),t.ledAmber);V.position.set(0,-.025,.61),T.add(V);const M=new n(new r(.018,.018,.012),t.nvGreenEmissive);M.position.set(.07,.032,.595),T.add(M),x.add(T),i.add(T,new e((D-2.5)*.06,.02,.42+D%2*.22))}o.add(x),re(x,{partId:"psu_modules",specKey:"psu_modules",label:"6× 5.5kW 钛金热插拔 PSU 模块",subLabel:"单框 33 kW · >97.5% 效率 · 在线热更换"}),f.set("psu_modules",x);const b=new k,C=new n(new r(w-.06,.11,.03),t.pcbBianca);C.position.set(0,.005,-.52),b.add(C);const l=new n(new r(.32,.09,.22),t.chassisSteel);l.position.set(-.48,.005,-.66),b.add(l),o.add(b),i.add(b,new e(0,.08,-.22)),re(b,{partId:"psu_backplane",specKey:"psu_backplane",label:"三相 AC 配电背板 & PMC 控制器",subLabel:"415V 三相平衡分配 · PMBus / Redfish 实时遥测"}),f.set("psu_backplane",b);const s=new k,v=new n(new r(.22,.095,.18),t.busbarSilverCopper);v.position.set(0,.005,-.78);const I=new n(new r(.14,.65,.05),t.busbarSilverCopper);I.position.set(0,.005,-.94),s.add(v,I),o.add(s),i.add(s,new e(0,0,-.52)),re(s,{partId:"psu_busbar_clip",specKey:"psu_busbar_clip",label:"50V DC 中心母排大电流刀片接口",subLabel:"大电流镀银铜夹直连机柜双区 2,800A (各1400A) 垂直母排"}),f.set("psu_busbar_clip",s);const g=[{id:"psu_modules",label:"6× 5.5kW 热插拔电源模块",base:new e(.35,.09,.55),offset:new e(.06,.02,.55),specKey:"psu_modules"},{id:"psu_backplane",label:"三相 AC 配电背板 & 控制器",base:new e(-.48,.08,-.56),offset:new e(0,.08,-.22),specKey:"psu_backplane"},{id:"psu_busbar_clip",label:"50V DC 中心母排大电流夹片",base:new e(0,.16,-.88),offset:new e(0,0,-.52),specKey:"psu_busbar_clip"}],N=g.map(D=>({...D,pos:D.base.clone()}));return{root:o,interactiveGroups:f,callouts:N,defaultExplode:.72,setExplode(D){i.apply(D),N.forEach((L,T)=>L.pos.copy(g[T].base).addScaledVector(g[T].offset,D))},setXRay(D){u.material=D?t.rackFrameXray:t.chassisCover},update:()=>{},defaultCamera:{pos:new e(1.8,1.15,2.05),target:new e(0,.05,0)},cameraPresets:{front:{pos:new e(0,.5,2.75),target:new e(0,.05,0)},rear:{pos:new e(.4,.7,-2.65),target:new e(0,.05,-.2)},iso:{pos:new e(1.8,1.15,2.05),target:new e(0,.05,0)},side:{pos:new e(2.6,.55,0),target:new e(0,.05,0)},top:{pos:new e(0,2.8,.4),target:new e(0,0,0)}}}}function q0(t){const o=new k,i=Lt(),f=new Map,w=new k,p=new n(new E(.068,.068,2.15,24),t.coolantBlue);p.position.set(-.62,.25,-.25),w.add(p);for(let g=0;g<12;g++){const N=new n(new E(.022,.022,.14,14),t.qdSteel);N.rotation.x=Math.PI/2,N.position.set(-.56,-.62+g*.16,-.15),w.add(N)}o.add(w),i.add(w,new e(-.38,.05,-.18)),re(w,{partId:"cool_supply",specKey:"cool_supply",label:"蓝色进液分水总管 (Supply)",subLabel:"25°C–32°C 低温冷却液分配干线"}),f.set("cool_supply",w);const d=new k,u=new n(new E(.068,.068,2.15,24),t.coolantRed);u.position.set(.62,.25,-.25),d.add(u);for(let g=0;g<12;g++){const N=new n(new E(.022,.022,.14,14),t.qdSteel);N.rotation.x=Math.PI/2,N.position.set(.56,-.62+g*.16,-.15),d.add(N)}o.add(d),i.add(d,new e(.38,.05,-.18)),re(d,{partId:"cool_return",specKey:"cool_return",label:"红色回液汇流总管 (Return)",subLabel:"40°C–48°C 高温回液送返 CDU 换热器"}),f.set("cool_return",d);const x=new k,b=new n(new r(1.1,.05,.72),t.brushedDarkMetal);b.position.set(0,-.78,.12),x.add(b);for(const g of[-1,1]){const N=new n(new E(.055,.062,.24,20),g<0?t.coolantBlue:t.coolantRed);N.rotation.x=Math.PI/2,N.position.set(g*.3,-.68,.42);const D=new n(new E(.068,.068,.06,20),t.qdSteel);D.rotation.x=Math.PI/2,D.position.set(g*.3,-.68,.49),x.add(N,D)}const C=new n(new k0(.42,.01,10,40),t.nvGreenEmissive);C.rotation.x=Math.PI/2,C.position.set(0,-.74,.12),x.add(C),o.add(x),i.add(x,new e(0,-.25,.35)),re(x,{partId:"cool_qd",specKey:"cool_qd",label:"无滴漏盲插快接头 & 漏液感应底座",subLabel:"带液热插拔自动闭锁阀门 + 底座全周漏液传感线"}),f.set("cool_qd",x);const l=new k,s=new n(new r(1.06,.46,.85),t.rackFrame);s.position.set(0,.18,.22),l.add(s);for(let g=0;g<6;g++){const N=-.4+g*.16,D=new k;D.position.set(N,.18,.26);const L=new n(new r(.13,.38,.78),t.brushedDarkMetal),T=new n(new r(.11,.035,.02),t.purpleAccent);T.position.set(0,.12,.4);for(let F=0;F<3;F++){const G=new n(new E(.042,.042,.28,14),t.nvGold);G.position.set(0,0,-.22+F*.22),D.add(G)}D.add(L,T),l.add(D),i.add(D,new e((g-2.5)*.05,.05,.36+g%2*.18))}o.add(l),i.add(s,new e(0,.14,0)),re(l,{partId:"cool_bbu",specKey:"cool_bbu",label:"超级电容 / BBU 瞬态削峰储能框",subLabel:"65 J/GPU 瞬间补峰 · 降低 ~30% 电网突发负载冲击"}),f.set("cool_bbu",l);const v=[{id:"cool_supply",label:"蓝色进液总管 (25–32°C)",base:new e(-.62,.85,-.25),offset:new e(-.38,.05,-.18),specKey:"cool_supply"},{id:"cool_return",label:"红色回液总管 (40–48°C)",base:new e(.62,.85,-.25),offset:new e(.38,.05,-.18),specKey:"cool_return"},{id:"cool_bbu",label:"BBU / 超级电容储能模组",base:new e(0,.45,.55),offset:new e(0,.14,.42),specKey:"cool_bbu"},{id:"cool_qd",label:"盲插无滴漏快接头 & 漏液检测",base:new e(0,-.62,.52),offset:new e(0,-.25,.35),specKey:"cool_qd"}],I=v.map(g=>({...g,pos:g.base.clone()}));return{root:o,interactiveGroups:f,callouts:I,defaultExplode:.68,setExplode(g){i.apply(g),I.forEach((N,D)=>N.pos.copy(v[D].base).addScaledVector(v[D].offset,g))},setXRay(g){s.material=g?t.rackFrameXray:t.rackFrame},update:()=>{},defaultCamera:{pos:new e(2.15,.95,2.35),target:new e(0,.05,0)},cameraPresets:{front:{pos:new e(0,.25,3.1),target:new e(0,.05,0)},rear:{pos:new e(0,.35,-3.1),target:new e(0,.05,0)},iso:{pos:new e(2.15,.95,2.35),target:new e(0,.05,0)},side:{pos:new e(-2.9,.3,.2),target:new e(0,.05,0)},top:{pos:new e(0,3.2,.6),target:new e(0,0,0)}}}}const J0=document.getElementById("canvas-container"),zt=document.getElementById("callouts-layer"),Z0=document.getElementById("bandwidth-layer"),ut=document.getElementById("hover-tooltip"),ne=new y0({antialias:!0,alpha:!0,powerPreference:"high-performance"});ne.setPixelRatio(Math.min(window.devicePixelRatio,2));ne.setSize(window.innerWidth,window.innerHeight);ne.toneMapping=B0;ne.toneMappingExposure=1.18;ne.shadowMap.enabled=!0;ne.shadowMap.type=v0;J0.appendChild(ne.domElement);const me=new G0,eo=new g0(ne);me.environment=eo.fromScene(new P0,.04).texture;me.environmentIntensity=.78;const Ge=new C0(42,window.innerWidth/window.innerHeight,.05,60);Ge.position.set(2.35,1.55,2.55);const we=new S0(Ge,ne.domElement);we.enableDamping=!0;we.dampingFactor=.07;we.minDistance=.7;we.maxDistance=14.5;we.maxPolarAngle=Math.PI*.56;we.target.set(0,1.22,0);const to=new U0(14412542,.45);me.add(to);const ke=new Kt(16777215,2.2);ke.position.set(4.5,6.5,5);ke.castShadow=!0;ke.shadow.mapSize.set(2048,2048);ke.shadow.camera.near=.5;ke.shadow.camera.far=20;ke.shadow.camera.left=-3.5;ke.shadow.camera.right=3.5;ke.shadow.camera.top=3.5;ke.shadow.camera.bottom=-3.5;ke.shadow.bias=-5e-4;me.add(ke);const r0=new Kt(16757880,1.25);r0.position.set(-4,3.2,-4.5);me.add(r0);const d0=new Kt(3718648,.85);d0.position.set(3.5,2,-3.5);me.add(d0);const Mt=new k,Dt=new L0(12,30,2507563,1450547);Dt.position.y=-.002;Dt.material.transparent=!0;Dt.material.opacity=.48;Mt.add(Dt);const _t=new n(new M0(5.5,64),new he({color:527637,roughness:.85,metalness:.2}));_t.rotation.x=-Math.PI/2;_t.position.y=-.005;_t.receiveShadow=!0;Mt.add(_t);me.add(Mt);const Xe=D0(),ee={rack:$t(Xe),dual:X0(Xe),compute:K0(Xe),switch:j0(Xe),cartridge:Q0(Xe),power:Y0(Xe),cooling:q0(Xe)};for(const t of Object.keys(ee))ee[t].root.visible=!1,me.add(ee[t].root);const jt=new _0,it=new I0(jt,9823744);it.visible=!1;me.add(it);const je=new z0(me,Z0),oo=W0(t=>{t.mode&&ge(t.mode),typeof t.explode=="number"&&Bt(t.explode),typeof t.bandwidth=="boolean"&&(St.checked=t.bandwidth,je.setEnabled(t.bandwidth),t.bandwidth?(ve=!1,lt.checked=!1):(ve=!0,lt.checked=!0))});let q="rack",Re=null,mt=null,at=0,nt=0,Ht=!1,f0=!0,p0=!0,ve=!0,o0=!1,Be=null;function It(t,o,i=680){Be={startPos:Ge.position.clone(),endPos:t.clone(),startTarget:we.target.clone(),endTarget:o.clone(),startTime:performance.now(),duration:i}}we.addEventListener("start",()=>{Be=null});const w0=document.querySelectorAll(".mode-tab"),x0=document.getElementById("explode-slider"),no=document.getElementById("explode-pct"),b0=document.querySelectorAll("[data-explode]"),St=document.getElementById("toggle-bandwidth"),so=document.getElementById("toggle-xray"),io=document.getElementById("toggle-coolant"),ao=document.getElementById("toggle-nvlink"),lt=document.getElementById("toggle-callouts"),lo=document.getElementById("toggle-autorotate"),n0=document.getElementById("left-list-title"),Ot=document.getElementById("hierarchy-list"),co=document.getElementById("insp-category"),ro=document.getElementById("insp-title"),fo=document.getElementById("insp-subtitle"),po=document.getElementById("insp-specs"),s0=document.getElementById("insp-desc"),i0=document.getElementById("insp-subparts-wrap"),a0=document.getElementById("insp-subparts"),ht=document.getElementById("insp-actions"),Ut=document.querySelectorAll("[data-cam]"),wo=document.getElementById("btn-reset-view"),kt={rack:"rack_overview",dual:"dual_rack_overview",compute:"compute_tray",switch:"switch_tray",cartridge:"nvlink_spine",power:"power_shelf",cooling:"cooling_manifold"};function Qt(){if(Ot.innerHTML="",q==="rack"){n0.textContent="48U 机柜架构层级 (点击定位)";for(const t of E0){const o=document.createElement("div");o.className=`hier-item${Re===t.id?" active":""}`,o.innerHTML=`
        <div class="hier-left">
          <span class="hier-color" style="background:${t.color}"></span>
          <div style="min-width:0">
            <div class="hier-name">${t.name}</div>
            <div class="hier-meta">${t.short}</div>
          </div>
        </div>
        <span class="hier-tag">${t.uRange}</span>
      `,o.addEventListener("click",()=>{if(ct(t.id,t.specKey),t.id==="nvlink_spine"||t.id==="dc_busbar"||t.id==="cooling_manifold"){const i=ee.rack.cameraPresets.rear;It(i.pos,i.target)}}),o.addEventListener("dblclick",()=>{t.targetMode&&t.targetMode!=="rack"&&ge(t.targetMode)}),Ot.appendChild(o)}}else{const t=Ct[kt[q]];n0.textContent="当前组件拆解清单 (点击高亮)";const o=(t==null?void 0:t.subparts)||[];for(const i of o){const f=document.createElement("div");f.className=`hier-item${Re===i.id?" active":""}`,f.innerHTML=`
        <div class="hier-left">
          <span class="hier-color" style="background:#76b900"></span>
          <div style="min-width:0">
            <div class="hier-name">${i.name}</div>
            <div class="hier-meta">${i.detail}</div>
          </div>
        </div>
      `,f.addEventListener("click",()=>ct(i.id,i.id)),Ot.appendChild(f)}}}function Nt(t){const o=e0[t]||Ct[t]?t:kt[q],i=e0[o]||Ct[o];if(!i)return;co.textContent=i.category,ro.textContent=i.title,fo.textContent=i.subtitle,po.innerHTML=(i.specs||[]).map(d=>`
      <div class="spec-card">
        <div class="spec-k">${d.k}</div>
        <div class="spec-v">${d.v}</div>
      </div>`).join("");const f=A0[o];if(f){const d=(f.flow||[]).map((u,x)=>`
        <span class="mf-node" style="border-color:${u.c}88;color:${u.c};background:${u.c}16">${u.t}</span>
        ${x<f.flow.length-1?'<span class="mf-arrow">→</span>':""}`).join("");s0.innerHTML=`
      <div class="tier-plain">
        <div class="tier-label">💡 一句秒懂 · 小白视角</div>
        <div class="tier-text">${f.plain}</div>
      </div>
      ${d?`<div class="micro-flow">${d}</div>`:""}
      <details class="tier-deep">
        <summary>🔬 展开硬核工程原理 · 架构师视角</summary>
        <div class="tier-deep-body">
          <p>${f.deep}</p>
          ${i.desc&&i.desc!==f.deep?`<p style="margin-top:6px;color:#94a3b8">${i.desc}</p>`:""}
        </div>
      </details>
    `}else s0.textContent=i.desc;const w=Ct[kt[q]],p=i.subparts&&i.subparts.length>0?i.subparts:q!=="rack"?w.subparts:[];if(p&&p.length>0){i0.style.display="block",a0.innerHTML="";for(const d of p){const u=document.createElement("button");u.className=`subpart-btn${Re===d.id?" active":""}`,u.innerHTML=`
        <div>
          <div class="sp-name">${d.name}</div>
          <div class="sp-detail">${d.detail}</div>
        </div>
        <span class="sp-arrow">→</span>
      `,u.addEventListener("click",()=>{q==="rack"&&d.mode?ge(d.mode):ct(d.id,d.id)}),a0.appendChild(u)}}else i0.style.display="none";if(ht.innerHTML="",q==="rack"){const d=i.actionMode||"compute",u=i.actionLabel||"❖ 打开计算托盘 & 主板爆炸图",x=document.createElement("button");x.className="cta-btn",x.textContent=u,x.addEventListener("click",()=>ge(d));const b=document.createElement("button");b.className="cta-btn secondary",b.style.flex="0 0 auto",b.style.padding="10px",b.textContent="📊 详细参数",b.addEventListener("click",()=>oo.open("compute")),ht.appendChild(b),ht.appendChild(x)}else{const d=document.createElement("button");d.className="cta-btn secondary",d.textContent="← 返回 48U 整机柜",d.addEventListener("click",()=>ge("rack"));const u=document.createElement("button");u.className="cta-btn",u.textContent=at>.5?"合拢装配 0%":"全爆炸展开 100%",u.addEventListener("click",()=>{Bt(at>.5?0:1),Nt(t)}),ht.appendChild(d),ht.appendChild(u)}}let Wt=[];function xo(){zt.innerHTML="",Wt=[];const t=ee[q];if(!(!t||!t.callouts))for(const o of t.callouts){const i=document.createElement("div");i.className="callout-pin",i.innerHTML=`
      <div class="callout-tag">
        <span class="pin-dot"></span>
        <span>${o.label}</span>
      </div>
      <div class="callout-stem"></div>
      <div class="callout-anchor"></div>
    `,i.addEventListener("click",f=>{f.stopPropagation(),q==="rack"&&o.mode&&Re===o.id?ge(o.mode):ct(o.id,o.specKey)}),i.addEventListener("dblclick",f=>{f.stopPropagation(),q==="rack"&&o.mode&&ge(o.mode)}),zt.appendChild(i),Wt.push({el:i,def:o})}}const Pt=new e;function bo(){if(zt.style.display=ve?"block":"none",!ve)return;const t=window.innerWidth,o=window.innerHeight;for(const i of Wt){if(Pt.copy(i.def.pos).project(Ge),Pt.z>1){i.el.style.opacity="0",i.el.style.pointerEvents="none";continue}const f=(Pt.x*.5+.5)*t,w=(-Pt.y*.5+.5)*o,p=f>290&&f<t-348&&w>74&&w<o-76;i.el.style.left=`${f}px`,i.el.style.top=`${w}px`,i.el.style.opacity=p?"1":"0.22",i.el.style.pointerEvents=p?"auto":"none",i.el.classList.toggle("active",Re===i.def.id)}}function ct(t,o){Re=t;const f=ee[q].interactiveGroups.get(t)||null;mt=f,f?(jt.setFromObject(f),it.visible=!0):it.visible=!1,Qt(),Nt(o||t)}function uo(){Re=null,mt=null,it.visible=!1,Qt(),Nt(kt[q])}function Bt(t){at=yt.clamp(t,0,1);const o=Math.round(at*100);x0.value=String(o),no.textContent=`${o}%`,b0.forEach(i=>{i.classList.toggle("active",Number(i.dataset.explode)===o)})}function ge(t){if(!ee[t])return;q=t;for(const w of Object.keys(ee))ee[w].root.visible=w===t;Mt.position.y=t==="rack"||t==="dual"?0:-.95,w0.forEach(w=>w.classList.toggle("active",w.dataset.mode===t));const o=document.querySelector(".top-metrics");o&&(t==="dual"?o.innerHTML=`
        <div class="metric-pill"><span class="m-val">144</span><span class="m-lbl">B300 GPU</span></div>
        <div class="metric-pill"><span class="m-val">72</span><span class="m-lbl">Grace CPU</span></div>
        <div class="metric-pill"><span class="m-val">41.4 TB</span><span class="m-lbl">HBM3e</span></div>
        <div class="metric-pill"><span class="m-val">115.2 Tb/s</span><span class="m-lbl">800G IB</span></div>
        <div class="metric-pill accent"><span class="m-val">284 kW</span><span class="m-lbl">CDU 并联</span></div>
      `:o.innerHTML=`
        <div class="metric-pill"><span class="m-val">72</span><span class="m-lbl">B300 GPU</span></div>
        <div class="metric-pill"><span class="m-val">36</span><span class="m-lbl">Grace CPU</span></div>
        <div class="metric-pill"><span class="m-val">1.44 EF</span><span class="m-lbl">FP4 算力</span></div>
        <div class="metric-pill"><span class="m-val">20.7 TB</span><span class="m-lbl">HBM3e</span></div>
        <div class="metric-pill accent"><span class="m-val">142 kW</span><span class="m-lbl">90% 液冷</span></div>
      `),Re=null,mt=null,it.visible=!1;const i=t==="rack"||t==="dual"?0:ee[t].defaultExplode??.72;nt=0,ee[t].setExplode(0),ee[t].setXRay(Ht),Bt(i);const f=ee[t].defaultCamera;It(f.pos,f.target,760),Ut.forEach(w=>w.classList.toggle("active",w.dataset.cam==="iso")),xo(),je.setMode(t,0),Qt(),Nt(kt[t])}const l0=new N0,Ft=new T0;let Xt={x:0,y:0};function Yt(t,o){const i=ne.domElement.getBoundingClientRect();Ft.x=(t-i.left)/i.width*2-1,Ft.y=-((o-i.top)/i.height)*2+1,l0.setFromCamera(Ft,Ge);const f=ee[q].root,w=l0.intersectObject(f,!0);for(const p of w)if(p.object.userData&&p.object.userData.partId)return p.object.userData;return null}ne.domElement.addEventListener("pointerdown",t=>{Xt={x:t.clientX,y:t.clientY}});ne.domElement.addEventListener("pointermove",t=>{const o=Yt(t.clientX,t.clientY);o?(ne.domElement.style.cursor="pointer",ut.classList.remove("hidden"),ut.style.left=`${t.clientX+16}px`,ut.style.top=`${t.clientY+16}px`,ut.innerHTML=`
      <div class="tt-title">${o.label}</div>
      <div class="tt-sub">${o.subLabel||"点击查看详细参数"}</div>
    `):(ne.domElement.style.cursor="grab",ut.classList.add("hidden"))});ne.domElement.addEventListener("click",t=>{if(Math.hypot(t.clientX-Xt.x,t.clientY-Xt.y)>6)return;const i=Yt(t.clientX,t.clientY);i?ct(i.partId,i.specKey):uo()});ne.domElement.addEventListener("dblclick",t=>{const o=Yt(t.clientX,t.clientY);o&&q==="rack"&&o.targetMode&&o.targetMode!=="rack"&&ge(o.targetMode)});w0.forEach(t=>{t.addEventListener("click",()=>ge(t.dataset.mode))});x0.addEventListener("input",t=>{const o=Number(t.target.value);Bt(o/100)});b0.forEach(t=>{t.addEventListener("click",()=>{Bt(Number(t.dataset.explode)/100)})});St.addEventListener("change",t=>{const o=t.target.checked;je.setEnabled(o),o&&ve?(ve=!1,lt.checked=!1):!o&&!ve&&(ve=!0,lt.checked=!0)});const c0=document.querySelectorAll("[data-bw-filter]");c0.forEach(t=>{t.addEventListener("click",()=>{const o=t.dataset.bwFilter;c0.forEach(i=>i.classList.toggle("active",i===t)),St.checked||(St.checked=!0,je.setEnabled(!0),ve=!1,lt.checked=!1),je.setFilter(o)})});so.addEventListener("change",t=>{Ht=t.target.checked,ee[q].setXRay(Ht)});io.addEventListener("change",t=>{f0=t.target.checked});ao.addEventListener("change",t=>{p0=t.target.checked});lt.addEventListener("change",t=>{ve=t.target.checked});lo.addEventListener("change",t=>{o0=t.target.checked,we.autoRotate=o0,we.autoRotateSpeed=1.1});Ut.forEach(t=>{t.addEventListener("click",()=>{var f;const o=t.dataset.cam,i=(f=ee[q].cameraPresets)==null?void 0:f[o];i&&(It(i.pos,i.target),Ut.forEach(w=>w.classList.toggle("active",w===t)))})});wo.addEventListener("click",()=>{const t=ee[q].defaultCamera;It(t.pos,t.target),Ut.forEach(o=>o.classList.toggle("active",o.dataset.cam==="iso"))});window.addEventListener("resize",()=>{Ge.aspect=window.innerWidth/window.innerHeight,Ge.updateProjectionMatrix(),ne.setSize(window.innerWidth,window.innerHeight)});const ho=new V0;function u0(){requestAnimationFrame(u0);const t=Math.min(ho.getDelta(),.05);if(Math.abs(at-nt)>5e-4&&(nt+=(at-nt)*Math.min(1,t*8.5),ee[q].setExplode(nt),je.setExplode(nt),mt&&jt.setFromObject(mt)),Be){const o=performance.now()-Be.startTime,i=Math.min(1,o/Be.duration),f=1-Math.pow(1-i,3);Ge.position.lerpVectors(Be.startPos,Be.endPos,f),we.target.lerpVectors(Be.startTarget,Be.endTarget,f),i>=1&&(Be=null)}ee[q].update(t,f0,p0),we.update(),ne.render(me,Ge),bo(),je.update(t,Ge)}ge("rack");u0();
