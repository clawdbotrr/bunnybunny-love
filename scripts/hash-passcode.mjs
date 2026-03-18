import { createHash } from 'node:crypto';

const rawCode = process.argv[2];

if (!rawCode) {
  console.error('Usage: npm run hash:passcode -- "<raw-passcode>"');
  process.exit(1);
}

const normalized = rawCode.trim().toLowerCase();
const codeHash = createHash('sha256').update(normalized).digest('hex');

console.log(codeHash);
