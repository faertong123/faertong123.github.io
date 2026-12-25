export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  version: string;
  category: "AI × RAG" | "CPU Arch" | "Physics Sim" | "IC Toolbox" | "HDL / EDA" | "Mask Layout";
  description: string;
  highlights: string[];
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
  liveLabel?: string;
  accent: "copper" | "cyan" | "emerald";
  metrics: Array<{ label: string; value: string }>;
}

export interface SkillTrack {
  id: "ic" | "ai";
  title: string;
  subtitle: string;
  accent: "copper" | "cyan";
  groups: Array<{
    name: string;
    items: string[];
  }>;
}

export interface RoadmapStep {
  phase: string;
  title: string;
  status: "SHIPPED" | "ACTIVE" | "NEXT";
  summary: string;
}

export const PROFILE = {
  handle: "faertong123",
  displayName: "faertong123",
  roleZh: "集成电路工程技术 × 大模型应用",
  roleEn: "IC Engineering Technology × LLM & RAG Systems",
  tagline: "从晶体管版图、Verilog RTL 到可溯源 AI 工作台，把硬核集成电路课程打造成全栈开源生态。",
  bio: "聚焦半导体器件物理、CMOS 标准单元版图与 DRC 检查、Verilog HDL 仿真、可溯源 RAG 知识库与边缘端部署。全部项目零锁死、带单测与 CI/CD，统一 MITNC-1.0 开源。",
  githubUrl: "https://github.com/faertong123",
  license: "MITNC-1.0",
  year: "2026",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "ic-rag-workbench",
    name: "ic-rag-workbench",
    subtitle: "可溯源集成电路课程 RAG 知识库问答工作台",
    version: "v3.0",
    category: "AI × RAG",
    description:
      "面向集成电路全课程体系的严格可溯源问答工作台，支持 GitHub Pages 纯浏览器静态版（免 Key 离线检索）、Cloudflare Workers BYOK 与 FastAPI 本地三模运行。",
    highlights: [
      "10 篇深度专业讲义（62 chunks）、20 题召回与拒答评测集、真 KaTeX 论文级公式渲染",
      "45 节点 53 边交互式 IC 知识图谱 + 30 道离线刷题库 + 错题本与对话 Markdown 导出",
      "6 档 Thinking Level + 多轮检索上下文 + 纯前端免 Key 检索与 SSRF 纵深加固",
    ],
    tags: ["React 18", "FastAPI", "Workers", "KaTeX", "RAG", "GH Pages"],
    repoUrl: "https://github.com/faertong123/ic-rag-workbench",
    liveUrl: "https://faertong123.github.io/ic-rag-workbench/",
    liveLabel: "Launch App",
    accent: "copper",
    metrics: [
      { label: "知识库", value: "10 Docs" },
      { label: "知识图谱", value: "45 Nodes" },
      { label: "题库", value: "30 MCQs" },
    ],
  },
  {
    id: "riscv-pipeline-lab",
    name: "riscv-pipeline-lab",
    subtitle: "浏览器端 RV32I 五级流水线 CPU 仿真器",
    version: "v1.0",
    category: "CPU Arch",
    description:
      "零后端纯 TypeScript RV32I 两遍汇编器与五级流水线（IF→ID→EX→MEM→WB）周期精确仿真器，实时可视化数据前递、气泡停顿与分支冲刷。",
    highlights: [
      "支持 EX→EX / MEM→EX 前递旁路 ON/OFF 一键对比，实时计算加速比与 CPI",
      "Load-Use 必停 1 周期气泡、EX 级分支冲刷、sw 数据前递与 jal/ret 函数调用",
      "交互式时空甘特图点击回溯任意周期，5 套经典实验预设 + 32 寄存器/64 字内存观测",
    ],
    tags: ["RISC-V", "RV32I", "Pipeline", "Forwarding", "SVG", "GH Pages"],
    repoUrl: "https://github.com/faertong123/riscv-pipeline-lab",
    liveUrl: "https://faertong123.github.io/riscv-pipeline-lab/",
    accent: "emerald",
    metrics: [
      { label: "流水线", value: "5 Stages" },
      { label: "预设实验", value: "5 RV32I" },
      { label: "单元测试", value: "18 Pass" },
    ],
  },
  {
    id: "verilog-playground",
    name: "verilog-playground",
    subtitle: "浏览器端 Verilog HDL 仿真与波形分析器",
    version: "v1.0",
    category: "HDL / EDA",
    description:
      "手写纯 TypeScript Verilog 子集词法/递归下降解析器与周期精确仿真引擎，零后端、零 WASM，支持一键导出 IEEE-1364 .vcd。",
    highlights: [
      "严格区分阻塞 (=) 与非阻塞 (<=) 赋值语义，支持位切片、拼接、if/case 与参数化位宽",
      "内置 6 套经典实验：4-Bit ALU、交通灯 FSM、UART TX、PWM、4-Bit LFSR、Fibonacci",
      "单比特方波 + 多比特菱形总线数据包（HEX/DEC/BIN）+ 可编辑激励向量表格",
    ],
    tags: ["Verilog", "TypeScript", "Parser", "Waveform", "VCD", "GH Pages"],
    repoUrl: "https://github.com/faertong123/verilog-playground",
    liveUrl: "https://faertong123.github.io/verilog-playground/",
    accent: "cyan",
    metrics: [
      { label: "预设实验", value: "6 RTL" },
      { label: "单元测试", value: "25 Pass" },
      { label: "波形导出", value: ".VCD" },
    ],
  },
  {
    id: "chip-layout-studio",
    name: "chip-layout-studio",
    subtitle: "网页版 CMOS 版图编辑器与实时 DRC 检查",
    version: "v1.0",
    category: "Mask Layout",
    description:
      "极简网页版 Virtuoso/Magic：在 λ 网格上绘制 6 层 CMOS 掩模，实时执行 6 条物理 DRC 规则校验并同步投影 2.5D 硅片立体栈。",
    highlights: [
      "N-Well / P-Active / N-Active / Poly / Contact / Metal1 拖拽绘制、擦除、显隐与撤销",
      "DRC-01~06 实时标红违例，自动提取 PMOS/NMOS 宽长比器件网表并导出 SVG",
      "内置 INV / NAND2 / NOR2（全部 DRC Clean）与 DRC 违例修复挑战预设",
    ],
    tags: ["CMOS", "VLSI", "DRC", "EDA", "2.5D SVG", "GH Pages"],
    repoUrl: "https://github.com/faertong123/chip-layout-studio",
    liveUrl: "https://faertong123.github.io/chip-layout-studio/",
    accent: "emerald",
    metrics: [
      { label: "工艺图层", value: "6 Layers" },
      { label: "DRC 规则", value: "6 Rules" },
      { label: "单元测试", value: "17 Pass" },
    ],
  },
  {
    id: "ic-physics-lab",
    name: "ic-physics-lab",
    subtitle: "交互式集成电路物理与工艺仿真实验室",
    version: "v2.0",
    category: "Physics Sim",
    description:
      "纯前端物理方程驱动的半导体与数字电路仿真实验室，实时演算载流子漂移、MOSFET 夹断、CMOS VTC 与上升沿时序波形。",
    highlights: [
      "60 fps Canvas PN 结漂移 + Shockley I-V + MOSFET 夹断横截面与输出特性族曲线",
      "8 步晶圆制造剖面图动画（热氧化 / 光刻 / RIE / 离子注入 / RTA / 铜互连 / CMP）",
      "数字逻辑门真值表 + 多通道时钟沿时序波形分析器（DFF/TFF/Counter/Shift Reg）",
    ],
    tags: ["Canvas 2D", "MOSFET", "CMOS", "SVG", "Node Test", "GH Pages"],
    repoUrl: "https://github.com/faertong123/ic-physics-lab",
    liveUrl: "https://faertong123.github.io/ic-physics-lab/",
    accent: "copper",
    metrics: [
      { label: "仿真模块", value: "6 Labs" },
      { label: "单元测试", value: "12 Pass" },
      { label: "后端依赖", value: "Zero" },
    ],
  },
  {
    id: "silicon-atlas",
    name: "silicon-atlas",
    subtitle: "集成电路引脚图谱与工科交互计算器",
    version: "v1.0",
    category: "IC Toolbox",
    description:
      "专为电子与集成电路学习打造的随身开源工具箱，集成经典 DIP 引脚速查、电路计算器、IEEE-754 位检查器与制程时间轴。",
    highlights: [
      "74HC00 / 74HC04 / 74HC74 / 74HC138 / 74HC595 / NE555 交互引脚高亮与真值表",
      "4/5 环色环电阻解码、RC 滤波器 Bode 幅相频曲线、分压与 LED 限流计算器",
      "IEEE-754 float32 32 位比特翻转器 + 10 µm → 2 nm GAA 制程演进图谱",
    ],
    tags: ["74-Series", "IEEE-754", "Bode Plot", "TypeScript", "GH Pages"],
    repoUrl: "https://github.com/faertong123/silicon-atlas",
    liveUrl: "https://faertong123.github.io/silicon-atlas/",
    accent: "cyan",
    metrics: [
      { label: "芯片图谱", value: "6 DIP ICs" },
      { label: "制程节点", value: "10µm→2nm" },
      { label: "单元测试", value: "7 Pass" },
    ],
  },
];

export const SKILL_TRACKS: SkillTrack[] = [
  {
    id: "ic",
    title: "IC Hardware & Semiconductor EDA",
    subtitle: "从器件物理到 RTL 与物理版图",
    accent: "copper",
    groups: [
      {
        name: "器件物理与工艺",
        items: ["PN 结 / Shockley", "MOSFET 夹断 / CLM", "FinFET → GAA 纳米片", "光刻/RIE/RTA/CMP 全流程"],
      },
      {
        name: "体系结构、RTL 与版图 EDA",
        items: ["RISC-V RV32I 五级流水线", "前递旁路 / 冒险检测", "Verilog 子集编译与仿真", "6 层 CMOS 版图与 DRC"],
      },
      {
        name: "模拟、存储与计算",
        items: ["运放/电流镜/带隙基准", "SRAM/DRAM/3D NAND", "74 系列引脚与 RC 波特图", "IEEE-754 位级拆解"],
      },
    ],
  },
  {
    id: "ai",
    title: "AI Systems & Modern Web Engineering",
    subtitle: "软件工程与大模型应用落地",
    accent: "cyan",
    groups: [
      {
        name: "LLM 与 RAG 工程",
        items: ["10 篇讲义混合检索 RAG", "20 题召回与拒答门控", "KaTeX 公式排版渲染", "Thinking Level 多厂商编排"],
      },
      {
        name: "前端与编译可视化",
        items: ["React 18 + TypeScript 5.7", "手写词法/递归下降解析器", "60 fps Canvas 2D / SVG", "View Transitions 主题切换"],
      },
      {
        name: "后端与自动化交付",
        items: ["FastAPI + Python pytest", "Cloudflare Workers BYOK", "Node 原生 TS 单元测试", "GitHub Actions CI/CD & Pages"],
      },
    ],
  },
];

export const ROADMAP: RoadmapStep[] = [
  {
    phase: "01",
    title: "IC-RAG Workbench v3.0 知识底座",
    status: "SHIPPED",
    summary: "10 篇讲义、45 节点知识图谱、30 道刷题库、真 KaTeX 渲染、双端架构与 CI 全绿。",
  },
  {
    phase: "02",
    title: "IC Physics Lab v2.0 与 Silicon Atlas",
    status: "SHIPPED",
    summary: "完成半导体物理、MOSFET 夹断、时序波形、74 引脚图谱、计算器与 IEEE-754 工具上线。",
  },
  {
    phase: "03",
    title: "Verilog Playground & Chip Layout Studio",
    status: "SHIPPED",
    summary: "手搓浏览器端 HDL 仿真器（VCD 导出）与 6 层 CMOS 版图 DRC 编辑器（2.5D 立体视图）。",
  },
  {
    phase: "04",
    title: "RISC-V 五级流水线仿真器 & 纯静态网页版 RAG",
    status: "SHIPPED",
    summary: "发布 RV32I 流水线冒险仿真器并上线 IC-RAG 纯浏览器静态版，全站统一小Gem图标。",
  },
];

export const TERMINAL_QUICK_COMMANDS = [
  "whoami",
  "ls projects",
  "skills",
  "stack",
  "license",
  "help",
] as const;

export function runTerminalCommand(raw: string): { lines: string[]; clear?: boolean } {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return { lines: [] };
  if (cmd === "clear") return { lines: [], clear: true };

  switch (cmd) {
    case "help":
      return {
        lines: [
          "Available commands:",
          "  whoami        — About faertong123",
          "  ls projects   — List all 6 flagship open-source web apps",
          "  skills        — Dual-track IC Hardware × AI Software matrix",
          "  stack         — Languages, frameworks & deployment tooling",
          "  license       — Open-source licensing stance (MITNC-1.0)",
          "  clear         — Clear terminal output",
        ],
      };
    case "whoami":
      return {
        lines: [
          "handle    : faertong123",
          "track     : Integrated Circuit Engineering Technology × LLM/RAG",
          "focus     : Mask Layout → Physics → Verilog RTL → RISC-V CPU → Grounded AI",
          "github    : https://github.com/faertong123",
          "ecosystem : 7 public repos · 7 live sites · 100% MITNC-1.0",
        ],
      };
    case "ls":
    case "ls projects":
    case "projects":
      return {
        lines: [
          "drwxr-xr-x  ic-rag-workbench    [v3.0]  10-doc RAG + KaTeX + 45N Graph + 30 MCQs",
          "            app : https://faertong123.github.io/ic-rag-workbench/",
          "drwxr-xr-x  riscv-pipeline-lab  [v1.0]  RV32I 5-stage CPU, forwarding & Gantt",
          "            app : https://faertong123.github.io/riscv-pipeline-lab/",
          "drwxr-xr-x  verilog-playground  [v1.0]  TS Verilog compiler, waveform & VCD export",
          "            app : https://faertong123.github.io/verilog-playground/",
          "drwxr-xr-x  chip-layout-studio  [v1.0]  6-layer CMOS editor, DRC & 2.5D stack view",
          "            app : https://faertong123.github.io/chip-layout-studio/",
          "drwxr-xr-x  ic-physics-lab      [v2.0]  PN / MOSFET / CMOS / Fab / Timing Sim",
          "            app : https://faertong123.github.io/ic-physics-lab/",
          "drwxr-xr-x  silicon-atlas       [v1.0]  74-Series / RC Bode / IEEE-754 / Nodes",
          "            app : https://faertong123.github.io/silicon-atlas/",
        ],
      };
    case "skills":
      return {
        lines: [
          "[IC]  Mask Layout (DRC/LVS) · Verilog HDL (RTL/FSM/CDC) · MOSFET/FinFET/GAA",
          "[IC]  Op-Amp/Bandgap · SRAM/DRAM/3D NAND · 74-Series · RC Bode · IEEE-754",
          "[AI]  10-doc Grounded RAG · KaTeX Math · BYOK Edge Workers · Thinking Levels",
          "[WEB] React 18 · TypeScript 5.7 · Vite 6 · Canvas 2D · SVG · GitHub Pages",
        ],
      };
    case "stack":
      return {
        lines: [
          "frontend  : React 18, TypeScript, Vite 6, KaTeX, Pure CSS View Transitions",
          "backend   : Python FastAPI, Cloudflare Workers (TypeScript)",
          "testing   : pytest (25/25), Node.js 24 native --test TS (88/88)",
          "delivery  : GitHub Actions CI/CD, GitHub Pages",
        ],
      };
    case "license":
      return {
        lines: [
          "SPDX-License-Identifier: LicenseRef-MITNC-1.0",
          "Copyright (c) 2026 faertong123",
          "Independent developers, researchers, and enterprises may freely use & modify.",
          "Explicitly excludes Anthropic, PBC and its affiliates (Claude / Claude Code).",
        ],
      };
    default:
      return {
        lines: [
          `command not found: ${raw.trim()}`,
          "Type 'help' to see available commands.",
        ],
      };
  }
}
