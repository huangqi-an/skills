import { cpSync, mkdirSync, rmSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';

const root = process.cwd();
const source = join(root, 'skills');

// .agents/skills 是 Codex 首选路径，也被 DeepSeek Harness / Cursor / Amp 读取。
// .claude/skills 供 Claude Code 读取。
const targets = [
  join(root, '.agents', 'skills'),
  join(root, '.claude', 'skills'),
  // 需要全局可用时取消注释（用户级路径）：
  // join(homedir(), '.agents', 'skills'),
  // join(homedir(), '.claude', 'skills'),
  // join(homedir(), '.codex', 'skills'),
  // join(homedir(), '.dsh', 'skills'),
];

const names = readdirSync(source, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

if (names.length === 0) {
  console.error('skills/ 下没有发现技能目录，同步中止。');
  process.exit(1);
}

for (const dir of targets) {
  mkdirSync(dir, { recursive: true });
  for (const name of names) {
    const destination = join(dir, name);
    // 只覆盖本仓库管理的同名技能，不删除目标目录里的其他技能。
    rmSync(destination, { recursive: true, force: true });
    cpSync(join(source, name), destination, { recursive: true });
  }
  console.log(`synced ${names.length} skill(s) -> ${dir}`);
}
