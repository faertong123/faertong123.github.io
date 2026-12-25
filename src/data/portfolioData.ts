export interface ProjectItem {
  id: string;
  name: string;
  subtitle: string;
  version: string;
  category: "AI × RAG" | "Physics Sim" | "IC Toolbox";
  description: string;
  highlights: string[];
  tags: string[];
  repoUrl: string;
  liveUrl?: string;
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
  tagline: "从晶体管到 Token，把硬核半导体课程变成可交互、可验证、可开源的工程作品。",
  bio: "聚焦集成电路器件物理、CMOS 晶圆制造工艺、可溯源 RAG 知识库架构与边缘端 Web 工具链。坚持纯前端零依赖仿真与 MITNC-1.0 开源理念。",
  githubUrl: "https://github.com/faertong123",
  license: "MITNC-1.0",
  year: "2026",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "ic-rag-workbench",
    name: "ic-rag-workbench",
    subtitle: "可溯源集成电路课程 RAG 知识库问答工作台",
    version: "v2.1",
    category: "AI × RAG",
    description:
      "面向集成电路专业课程打造的严格可溯源问答工作台，支持 FastAPI 本地运行与 Cloudflare Workers BYOK 边缘无密钥托管双模式。",
    highlights: [
      "多轮检索上下文 + 6 档 Thinking Level（Auto / Minimal / Low / Medium / High / XHigh）",
      "23 节点 31 边交互式 IC 知识图谱、15 道离线题库、错题本与 Markdown 一键导出",
      "严格拒答门控与 [来源 X] 引用证据侧栏，支持 SSRF 防护与多厂商 API 聚合",
    ],
    tags: ["React 18", "FastAPI", "Cloudflare Workers", "TypeScript", "RAG", "BYOK"],
    repoUrl: "https://github.com/faertong123/ic-rag-workbench",
    accent: "copper",
    metrics: [
      { label: "架构", value: "Dual-Mode" },
      { label: "知识图谱", value: "23N · 31E" },
      { label: "协议", value: "MITNC-1.0" },
    ],
  },
  {
    id: "ic-physics-lab",
    name: "ic-physics-lab",
    subtitle: "交互式集成电路物理与工艺仿真实验室",
    version: "v2.0",
    category: "Physics Sim",
    description:
      "纯前端物理方程驱动的半导体与数字电路交互仿真实验室，零后端依赖，直接在浏览器中实时演算载流子漂移、MOSFET 夹断与时序波形。",
    highlights: [
      "60 fps Canvas PN 结载流子漂移 + Shockley I-V 曲线 + Varshni 温度禁带定律",
      "MOSFET 沟道夹断动画与输出特性族曲线 + CMOS 反相器 KCL 二分法求解",
      "8 步晶圆制造剖面图、数字逻辑真值表与多通道时钟沿时序波形分析器",
    ],
    tags: ["TypeScript", "React 18", "Canvas 2D", "SVG", "Node Test", "GitHub Pages"],
    repoUrl: "https://github.com/faertong123/ic-physics-lab",
    liveUrl: "https://faertong123.github.io/ic-physics-lab/",
    accent: "cyan",
    metrics: [
      { label: "仿真模块", value: "6 Labs" },
      { label: "后端依赖", value: "Zero" },
      { label: "部署", value: "GH Pages" },
    ],
  },
  {
    id: "silicon-atlas",
    name: "silicon-atlas",
    subtitle: "集成电路引脚图谱与工科交互计算器",
    version: "v1.0",
    category: "IC Toolbox",
    description:
      "专为电子与集成电路学习设计的随身开源工具箱，涵盖经典 DIP 芯片引脚速查、电路计算器、IEEE-754 位级拆解与芯片制程演进时间轴。",
    highlights: [
      "74HC00 / 74HC04 / 74HC74 / 74HC138 / 74HC595 / NE555 交互引脚高亮与真值表",
      "4/5 环色环电阻解码、RC 滤波器 Bode 幅相频曲线、分压与 LED 限流计算器",
      "IEEE-754 float32 32 位交互翻转拆解 + 10 µm → 2 nm GAA 制程演进图谱",
    ],
    tags: ["TypeScript", "React 18", "IEEE-754", "74-Series", "Bode Plot", "MITNC-1.0"],
    repoUrl: "https://github.com/faertong123/silicon-atlas",
    liveUrl: "https://faertong123.github.io/silicon-atlas/",
    accent: "emerald",
    metrics: [
      { label: "芯片图谱", value: "6 DIP ICs" },
      { label: "制程节点", value: "10µm→2nm" },
      { label: "部署", value: "GH Pages" },
    ],
  },
];

export const SKILL_TRACKS: SkillTrack[] = [
  {
    id: "ic",
    title: "IC Hardware & Semiconductor Physics",
    subtitle: "集成电路专业核心底座",
    accent: "copper",
    groups: [
      {
        name: "器件物理与工艺",
        items: ["PN 结与 Shockley 方程", "MOSFET 工作区与夹断", "CMOS 互补反相器", "热氧化/光刻/刻蚀/注入/CMP"],
      },
      {
        name: "数字与电路基础",
        items: ["组合逻辑与真值表", "触发器/计数器时序分析", "74 系列经典数字芯片", "RC 滤波与分压/限流计算"],
      },
      {
        name: "底层数制与架构",
        items: ["二进制/十六进制/补码", "IEEE-754 浮点数编码", "FinFET → GAA 节点演进"],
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
        items: ["可溯源检索增强生成", "多轮查询改写与拒答门控", "Gemini / OpenAI 兼容流式接口", "Thinking Level 参数编排"],
      },
      {
        name: "前端与可视化",
        items: ["React 18 + TypeScript", "Vite 6 构建与静态托管", "60 fps Canvas 2D / SVG 动画", "View Transitions 主题切换"],
      },
      {
        name: "后端与边缘部署",
        items: ["FastAPI + Python pytest", "Cloudflare Workers BYOK", "Node 原生 TS 单元测试", "GitHub Actions CI/CD & Pages"],
      },
    ],
  },
];

export const ROADMAP: RoadmapStep[] = [
  {
    phase: "01",
    title: "IC-RAG Workbench 开源与双端架构",
    status: "SHIPPED",
    summary: "完成本地 FastAPI + 边缘 BYOK Workers 双模式部署、安全审计加固与 GitHub Actions 自动化 CI。",
  },
  {
    phase: "02",
    title: "IC Physics Lab v2.0 与在线仿真",
    status: "SHIPPED",
    summary: "从 PN 结、CMOS 反相器扩展到 MOSFET 夹断曲线与时序逻辑波形分析器，托管至 GitHub Pages。",
  },
  {
    phase: "03",
    title: "Silicon Atlas 与个人主页站点",
    status: "SHIPPED",
    summary: "补齐芯片引脚速查、工科计算器、IEEE-754 位检查器与统一暖黑曜石铜橙风格的极客主页。",
  },
  {
    phase: "04",
    title: "更深入的芯片设计与 AI 协同实验",
    status: "NEXT",
    summary: "探索 Verilog 轻量级前端仿真、EDA 脚本辅助工具与课程多模态知识库扩展。",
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
          "  ls projects   — List open-source flagship repos & live demos",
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
          "focus     : Transistors → Digital Logic → Grounded AI Workbenches",
          "github    : https://github.com/faertong123",
          "status    : building in public · zero-bloat engineering",
        ],
      };
    case "ls":
    case "ls projects":
    case "projects":
      return {
        lines: [
          "drwxr-xr-x  ic-rag-workbench  [v2.1]  Dual-mode RAG workbench (FastAPI + Workers)",
          "            repo: https://github.com/faertong123/ic-rag-workbench",
          "drwxr-xr-x  ic-physics-lab    [v2.0]  PN / MOSFET / CMOS / Fab / Timing Sim",
          "            live: https://faertong123.github.io/ic-physics-lab/",
          "drwxr-xr-x  silicon-atlas     [v1.0]  74-Series Pinouts / Calc / IEEE-754 / Nodes",
          "            live: https://faertong123.github.io/silicon-atlas/",
        ],
      };
    case "skills":
      return {
        lines: [
          "[IC]  PN Junction · MOSFET Pinch-Off · CMOS Inverter · 8-Step Fab · Digital Timing",
          "[IC]  74-Series Pinouts · RC Bode · Voltage Divider · IEEE-754 · Process Scaling",
          "[AI]  Citation-Grounded RAG · Multi-turn Retrieval · BYOK Edge Proxy · Thinking Levels",
          "[WEB] React 18 · TypeScript 5.7 · Vite 6 · Canvas 2D · SVG · GitHub Pages",
        ],
      };
    case "stack":
      return {
        lines: [
          "frontend  : React 18, TypeScript, Vite 6, Pure CSS View Transitions",
          "backend   : Python FastAPI, Cloudflare Workers (TypeScript)",
          "testing   : pytest, Node.js 24 native --test TS runner",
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
