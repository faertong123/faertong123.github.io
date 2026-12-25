import { useEffect, useRef, useState, type FormEvent } from "react";
import { CornerDownLeft, Terminal as TerminalIcon } from "lucide-react";
import {
  TERMINAL_QUICK_COMMANDS,
  runTerminalCommand,
} from "../data/portfolioData.ts";

interface TermEntry {
  id: number;
  command: string;
  lines: string[];
}

export default function GeekTerminal() {
  const [input, setInput] = useState("");
  const [entries, setEntries] = useState<TermEntry[]>([
    {
      id: 1,
      command: "whoami",
      lines: runTerminalCommand("whoami").lines,
    },
    {
      id: 2,
      command: "ls projects",
      lines: runTerminalCommand("ls projects").lines,
    },
  ]);
  const nextId = useRef(3);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [entries]);

  const execute = (cmd: string) => {
    const trimmed = cmd.trim();
    if (!trimmed) return;
    const result = runTerminalCommand(trimmed);
    if (result.clear) {
      setEntries([]);
    } else {
      setEntries((prev) => [
        ...prev.slice(-14),
        { id: nextId.current++, command: trimmed, lines: result.lines },
      ]);
    }
    setInput("");
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    execute(input);
  };

  return (
    <div className="terminal-card">
      <div className="terminal-chrome">
        <div className="terminal-dots" aria-hidden="true">
          <span className="dot red" />
          <span className="dot amber" />
          <span className="dot green" />
        </div>
        <div className="terminal-title mono">
          <TerminalIcon size={13} />
          <span>faertong123@obsidian:~</span>
        </div>
        <div className="terminal-quick">
          {TERMINAL_QUICK_COMMANDS.map((cmd) => (
            <button key={cmd} type="button" className="term-chip mono" onClick={() => execute(cmd)}>
              {cmd}
            </button>
          ))}
        </div>
      </div>

      <div className="terminal-body mono" ref={bodyRef}>
        {entries.length === 0 && (
          <div className="term-muted">Terminal cleared. Click a chip above or type &apos;help&apos;.</div>
        )}
        {entries.map((entry) => (
          <div key={entry.id} className="term-entry">
            <div className="term-prompt">
              <span className="term-user">guest@ic-lab</span>
              <span className="term-sep">:</span>
              <span className="term-path">~</span>
              <span className="term-sep">$</span>{" "}
              <span className="term-cmd">{entry.command}</span>
            </div>
            {entry.lines.map((line, idx) => (
              <div key={idx} className="term-line">
                {line}
              </div>
            ))}
          </div>
        ))}
      </div>

      <form className="terminal-input-row" onSubmit={onSubmit}>
        <span className="mono term-prompt-sign">$</span>
        <input
          type="text"
          className="terminal-input mono"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type 'help', 'ls projects', 'skills', or 'clear'..."
          aria-label="Interactive terminal input"
        />
        <button type="submit" className="term-run-btn" aria-label="Execute command">
          <CornerDownLeft size={14} />
        </button>
      </form>
    </div>
  );
}
