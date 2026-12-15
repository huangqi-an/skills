import { readdirSync, readFileSync, existsSync } from 'node:fs';
import { join } from 'node:path';

const source = join(process.cwd(), 'skills');
const names = readdirSync(source, { withFileTypes: true })
  .filter((entry) => entry.isDirectory())
  .map((entry) => entry.name);

let failed = false;
const fail = (message) => {
  console.error(`  x ${message}`);
  failed = true;
};

for (const name of names) {
  console.log(`checking ${name}`);
  const file = join(source, name, 'SKILL.md');
  if (!existsSync(file)) {
    fail('缺少 SKILL.md');
    continue;
  }

  const lines = readFileSync(file, 'utf8').split(/\r?\n/);
  if (lines[0] !== '---') {
    fail('SKILL.md 未以 frontmatter 分隔符开头');
    continue;
  }

  const end = lines.indexOf('---', 1);
  if (end === -1) {
    fail('frontmatter 未闭合');
    continue;
  }

  const front = lines.slice(1, end);
  const get = (key) => {
    const line = front.find((item) => item.startsWith(`${key}:`));
    return line ? line.slice(key.length + 1).trim().replace(/^["']|["']$/g, '') : '';
  };

  const skillName = get('name');
  const description = get('description');

  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(skillName) || skillName.length > 64) {
    fail(`name 不合法: "${skillName}"`);
  }
  if (skillName !== name) {
    fail(`name 与目录名不一致: "${skillName}" != "${name}"`);
  }
  if (/claude|anthropic/i.test(skillName)) {
    fail('name 含平台保留字');
  }
  if (!description || description.length > 1024) {
    fail(`description 长度不合规: ${description.length}`);
  }
  if (/[<>]/.test(description)) {
    fail('description 含 XML 标签字符');
  }
  if (!/use when|when|适用|触发|使用/i.test(description)) {
    fail('description 缺少触发时机说明');
  }

  const bodyLines = lines.length - end - 1;
  if (bodyLines > 500) {
    fail(`正文超过 500 行: ${bodyLines}`);
  }

  console.log(`  name=${skillName} description=${description.length} chars body=${bodyLines} lines`);
}

if (failed) {
  console.error('\n校验失败');
  process.exit(1);
}
console.log(`\n校验通过: ${names.length} 个技能`);
