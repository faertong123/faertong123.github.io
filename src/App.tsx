import { useEffect, useState, type MouseEvent } from "react";
import {
  ArrowUpRight,
  Cpu,
  ExternalLink,
  Github,
  Moon,
  Sparkles,
  Sun,
  Terminal,
} from "lucide-react";
import CircuitCanvas from "./components/CircuitCanvas.tsx";
import GeekTerminal from "./components/GeekTerminal.tsx";
import {
  PROFILE,
  PROJECTS,
  ROADMAP,
  SKILL_TRACKS,
} from "./data/portfolioData.ts";

type DocumentWithVT = Document & {
  startViewTransition?: (cb: () => void) => { finished: Promise<void> };
};

export default function App() {
  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return localStorage.getItem("portfolio-theme") === "light" ? "light" : "dark";
    } catch {
      return "dark";
    }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-theme", theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  const toggleTheme = (e: MouseEvent<HTMLButtonElement>) => {
    const next: "dark" | "light" = theme === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const x = e.clientX || window.innerWidth - 36;
    const y = e.clientY || 32;
    const r = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));

    root.style.setProperty("--theme-x", `${x}px`);
    root.style.setProperty("--theme-y", `${y}px`);
    root.style.setProperty("--theme-r", `${r}px`);

    const doc = document as DocumentWithVT;
    if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTheme(next);
      return;
    }

    root.classList.remove("theme-to-dark", "theme-to-light");
    root.classList.add(next === "dark" ? "theme-to-dark" : "theme-to-light");
    const vt = doc.startViewTransition(() => {
      root.dataset.theme = next;
      setTheme(next);
    });
    vt.finished.finally(() => {
      root.classList.remove("theme-to-dark", "theme-to-light");
    });
  };

  return (
    <>
      <CircuitCanvas theme={theme} />
      <div className="site-shell">
        <header className="site-header">
          <div className="container header-inner">
            <a href="#top" className="brand-link">
              <span className="brand-mark" aria-hidden="true">
                <Cpu size={18} />
              </span>
              <span className="mono">{PROFILE.handle}</span>
            </a>

            <nav className="nav-links" aria-label="Primary navigation">
              <a href="#projects">开源项目</a>
              <a href="#skills">双轨能力</a>
              <a href="#terminal">交互终端</a>
              <a href="#roadmap">工程路线</a>
            </nav>

            <div className="header-actions">
              <button
                type="button"
                className="icon-btn"
                onClick={toggleTheme}
                aria-label="切换主题"
                title={theme === "dark" ? "切换浅色主题" : "切换深色主题"}
              >
                {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
              </button>
              <a
                className="icon-btn"
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub Profile"
                title="GitHub Profile"
              >
                <Github size={17} />
              </a>
            </div>
          </div>
        </header>

        <main id="top" className="container">
          <section className="hero-section">
            <div className="hero-frame">
              <div>
                <div className="eyebrow">
                  <span className="hero-dot" aria-hidden="true" />
                  <span>{PROFILE.roleZh}</span>
                </div>
                <h1 className="hero-title">
                  From <span>Silicon</span>
                  <br />
                  to Intelligent Systems.
                </h1>
                <p className="hero-sub">{PROFILE.tagline}</p>
                <p className="hero-bio">{PROFILE.bio}</p>

                <div className="hero-cta">
                  <a href="#projects" className="btn primary">
                    <Sparkles size={15} />
                    浏览开源作品
                  </a>
                  <a href="#terminal" className="btn">
                    <Terminal size={15} />
                    打开交互终端
                  </a>
                  <a href={PROFILE.githubUrl} target="_blank" rel="noreferrer" className="btn">
                    <Github size={15} />
                    GitHub 主页
                    <ArrowUpRight size={14} />
                  </a>
                </div>

                <div className="telemetry-row">
                  <div className="telemetry-tile">
                    <span>OPEN-SOURCE REPOS</span>
                    <strong className="mono">6 Flagship Apps</strong>
                  </div>
                  <div className="telemetry-tile">
                    <span>LIVE INTERACTIVE TOOLS</span>
                    <strong className="mono">20+ Sim &amp; EDA Tools</strong>
                  </div>
                  <div className="telemetry-tile">
                    <span>LICENSE STANCE</span>
                    <strong className="mono">{PROFILE.license}</strong>
                  </div>
                </div>
              </div>

              <div className="hero-visual">
                <img src="./hero-wafer.jpg" alt="Obsidian silicon wafer with copper circuit traces" />
                <div className="hero-visual-caption mono">
                  <span>DIE://OBSIDIAN-COPPER-2026</span>
                  <span>IC × AI · PUBLIC</span>
                </div>
              </div>
            </div>
          </section>

          <section id="projects" className="section">
            <div className="section-head">
              <div>
                <div className="section-kicker">Featured Work</div>
                <h2 className="section-title">开源项目矩阵</h2>
              </div>
              <p className="section-desc">
                每个项目均配有单元测试、自动化 CI/CD 或 GitHub Pages 在线运行，全部采用 MITNC-1.0 开源。
              </p>
            </div>

            <div className="projects-grid">
              {PROJECTS.map((project) => (
                <article key={project.id} className={`project-card accent-${project.accent}`}>
                  <div className="project-top">
                    <span className={`badge ${project.accent}`}>{project.category}</span>
                    <span className="badge mono">{project.version}</span>
                  </div>

                  <div>
                    <h3 className="project-name mono">{project.name}</h3>
                    <p className="project-subtitle">{project.subtitle}</p>
                  </div>

                  <p className="project-desc">{project.description}</p>

                  <ul className="project-list">
                    {project.highlights.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>

                  <div className="project-metrics">
                    {project.metrics.map((m) => (
                      <div key={m.label} className="mini-metric">
                        <span>{m.label}</span>
                        <strong className="mono">{m.value}</strong>
                      </div>
                    ))}
                  </div>

                  <div className="tag-row">
                    {project.tags.map((tag) => (
                      <span key={tag} className="tag mono">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    {project.liveUrl && (
                      <a href={project.liveUrl} target="_blank" rel="noreferrer" className="btn primary">
                        <ExternalLink size={14} />
                        {project.liveLabel ?? "Live Demo"}
                      </a>
                    )}
                    <a href={project.repoUrl} target="_blank" rel="noreferrer" className="btn">
                      <Github size={14} />
                      源码仓库
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          <section id="skills" className="section">
            <div className="section-head">
              <div>
                <div className="section-kicker">Dual-Track Stack</div>
                <h2 className="section-title">IC 硬件底座 × AI 软件工程</h2>
              </div>
              <p className="section-desc">
                左手半导体物理与数字电路原理，右手大模型检索系统与现代前端可视化。
              </p>
            </div>

            <div className="skills-grid">
              {SKILL_TRACKS.map((track) => (
                <div key={track.id} className="skill-card">
                  <div>
                    <span className={`badge ${track.accent}`}>{track.subtitle}</span>
                    <h3 style={{ margin: "10px 0 0", fontSize: 18 }}>{track.title}</h3>
                  </div>
                  {track.groups.map((group) => (
                    <div key={group.name} className="skill-group">
                      <h4>{group.name}</h4>
                      <div className="skill-chips">
                        {group.items.map((item) => (
                          <span key={item} className="skill-chip">
                            {item}
                          </span>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </section>

          <section id="terminal" className="section">
            <div className="section-head">
              <div>
                <div className="section-kicker">Interactive Shell</div>
                <h2 className="section-title">极客交互终端</h2>
              </div>
              <p className="section-desc">
                点击快捷指令或直接输入 <code className="mono">help</code>，快速浏览开源项目与技术栈。
              </p>
            </div>
            <GeekTerminal />
          </section>

          <section id="roadmap" className="section">
            <div className="section-head">
              <div>
                <div className="section-kicker">Engineering Log</div>
                <h2 className="section-title">演进路线图</h2>
              </div>
            </div>
            <div className="roadmap-grid">
              {ROADMAP.map((item) => (
                <div key={item.phase} className="roadmap-card">
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <span className="mono" style={{ fontWeight: 800, color: "var(--accent)" }}>
                      STEP {item.phase}
                    </span>
                    <span className={`badge ${item.status === "SHIPPED" ? "emerald" : "copper"}`}>
                      {item.status}
                    </span>
                  </div>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              ))}
            </div>
          </section>
        </main>

        <footer className="site-footer">
          <div className="container footer-inner">
            <span className="mono">
              © {PROFILE.year} {PROFILE.handle} · Built with React + Vite · {PROFILE.license}
            </span>
            <div className="footer-links">
              <a href="https://faertong123.github.io/ic-rag-workbench/" target="_blank" rel="noreferrer">ic-rag-workbench</a>
              <a href="https://faertong123.github.io/riscv-pipeline-lab/" target="_blank" rel="noreferrer">riscv-pipeline-lab</a>
              <a href="https://faertong123.github.io/verilog-playground/" target="_blank" rel="noreferrer">verilog-playground</a>
              <a href="https://faertong123.github.io/chip-layout-studio/" target="_blank" rel="noreferrer">chip-layout-studio</a>
              <a href="https://faertong123.github.io/ic-physics-lab/" target="_blank" rel="noreferrer">ic-physics-lab</a>
              <a href="https://faertong123.github.io/silicon-atlas/" target="_blank" rel="noreferrer">silicon-atlas</a>
            </div>
          </div>
        </footer>
      </div>
    </>
  );
}
