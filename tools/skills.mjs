// Copies .agents/skills to .claude/skills, where Claude Code looks for them.  node tools/skills.mjs
import { cpSync, rmSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

const at = (path) => fileURLToPath(new URL(path, import.meta.url));
rmSync(at('../.claude/skills'), { recursive: true, force: true });
cpSync(at('../.agents/skills'), at('../.claude/skills'), { recursive: true });
