import { cpSync, mkdirSync, readdirSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import { homedir } from 'node:os';
import readline from 'node:readline';

const root = process.cwd();
const source = join(root, 'skills');
const args = process.argv.slice(2);

const skills = readdirSync(source, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => {
    const file = join(source, entry.name, 'SKILL.md');
    const text = existsSync(file) ? readFileSync(file, 'utf8') : '';
    const line = text.split(/\r?\n/).find((item) => item.startsWith('description:'));
    const description = line
      ? line.slice('description:'.length).trim().replace(/^["']|["']$/g, '')
      : '(无描述)';
    return { name: entry.name, description };
  });

if (skills.length === 0) {
  console.error('skills/ 下没有技能，请先添加技能。');
  process.exit(1);
}

const platformKeys = ['codex', 'claude', 'deepseek'];

function dirsFor(keys, scope) {
  const map =
    scope === 'user'
      ? {
          codex: [join(homedir(), '.codex', 'skills'), join(homedir(), '.agents', 'skills')],
          claude: [join(homedir(), '.claude', 'skills')],
          deepseek: [join(homedir(), '.dsh', 'skills')],
        }
      : {
          codex: [join(root, '.agents', 'skills')],
          claude: [join(root, '.claude', 'skills')],
          deepseek: [join(root, '.dsh', 'skills')],
        };
  return keys.flatMap((key) => map[key] ?? []);
}

function install(names, dirs) {
  for (const dir of dirs) {
    mkdirSync(dir, { recursive: true });
    for (const name of names) {
      // 只覆盖本仓库管理的同名技能，不删除目标目录里的其他技能。
      rmSync(join(dir, name), { recursive: true, force: true });
      cpSync(join(source, name), join(dir, name), { recursive: true });
    }
    console.log(`installed ${names.length} skill(s) -> ${dir}`);
  }
}

function choose(title, items, multi = true) {
  return new Promise((resolveChoice) => {
    const picked = new Set();
    let cursor = 0;

    const render = () => {
      process.stdout.write('\x1b[2J\x1b[H');
      console.log(`${title}\n`);
      console.log(
        multi
          ? '↑↓ 移动 · 空格 选中 · a 全选 · 回车 确认 · q 取消\n'
          : '↑↓ 移动 · 回车 确认 · q 取消\n'
      );
      items.forEach((item, index) => {
        const pointer = index === cursor ? '>' : ' ';
        const mark = multi
          ? picked.has(index)
            ? '[x]'
            : '[ ]'
          : index === cursor
            ? '[o]'
            : '[ ]';
        const hint = item.hint ? `  — ${item.hint}` : '';
        console.log(`  ${pointer} ${mark} ${item.label}${hint}`);
      });
    };

    readline.emitKeypressEvents(process.stdin);
    const wasRaw = process.stdin.isRaw;
    process.stdin.setRawMode?.(true);
    process.stdin.resume();
    render();

    const cleanup = () => {
      process.stdin.removeListener('keypress', onKey);
      process.stdin.setRawMode?.(wasRaw ?? false);
      process.stdin.pause();
    };

    const onKey = (_text, key) => {
      if (key.name === 'up') {
        cursor = (cursor - 1 + items.length) % items.length;
        render();
      } else if (key.name === 'down') {
        cursor = (cursor + 1) % items.length;
        render();
      } else if (multi && key.name === 'space') {
        picked.has(cursor) ? picked.delete(cursor) : picked.add(cursor);
        render();
      } else if (multi && key.name === 'a') {
        items.forEach((_, index) => picked.add(index));
        render();
      } else if (key.name === 'return') {
        cleanup();
        resolveChoice(
          multi ? [...picked].map((index) => items[index].value) : [items[cursor].value]
        );
      } else if (key.name === 'q' || (key.ctrl && key.name === 'c')) {
        cleanup();
        resolveChoice(null);
      }
    };

    process.stdin.on('keypress', onKey);
  });
}

async function main() {
  if (process.stdin.isTTY && !args.includes('--yes')) {
    const chosenSkills = await choose(
      '选择要安装的技能',
      skills.map((item) => ({
        label: item.name,
        hint: item.description.slice(0, 64),
        value: item.name,
      }))
    );
    if (!chosenSkills?.length) {
      console.log('已取消');
      return;
    }

    const chosenPlatforms = await choose('选择目标平台', [
      { label: 'Codex', hint: '.agents/skills', value: 'codex' },
      { label: 'Claude Code', hint: '.claude/skills', value: 'claude' },
      { label: 'DeepSeek Harness', hint: '.dsh/skills', value: 'deepseek' },
    ]);
    if (!chosenPlatforms?.length) {
      console.log('已取消');
      return;
    }

    const chosenScope = await choose(
      '选择安装范围',
      [
        { label: '项目级', hint: '可提交到 git，团队共享', value: 'project' },
        { label: '用户级', hint: '当前机器所有项目可用', value: 'user' },
      ],
      false
    );
    if (!chosenScope?.length) {
      console.log('已取消');
      return;
    }

    install(chosenSkills, dirsFor(chosenPlatforms, chosenScope[0]));
    return;
  }

  // 非交互模式：npm run add -- <技能名...> [--user]
  const positional = args.filter((item) => !item.startsWith('--'));
  const names = positional.length ? positional : skills.map((item) => item.name);
  const unknown = names.filter((name) => !skills.some((item) => item.name === name));
  if (unknown.length) {
    console.error(`未知技能: ${unknown.join(', ')}`);
    process.exit(1);
  }
  install(names, dirsFor(platformKeys, args.includes('--user') ? 'user' : 'project'));
}

main();
