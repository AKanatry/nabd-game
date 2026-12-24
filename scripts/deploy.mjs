import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const target = process.argv[2]; // 'staging' | 'prod'
if (target !== 'staging' && target !== 'prod') {
  console.error('Usage: node scripts/deploy.mjs <staging|prod>');
  process.exit(1);
}

const repoRoot = process.cwd();
const outDirName = target === 'staging' ? 'dist-staging' : 'dist';
const outDir = path.join(repoRoot, outDirName);
const viteMode = target === 'staging' ? 'staging' : 'production';

function run(cmd, args, cwd = repoRoot) {
  const needsShell = process.platform === 'win32' && cmd === 'npx';
  execFileSync(cmd, args, { cwd, stdio: 'inherit', shell: needsShell });
}

function copyDirContents(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const srcPath = path.join(src, entry.name);
    const destPath = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirContents(srcPath, destPath);
    else fs.copyFileSync(srcPath, destPath);
  }
}

function verifyZeroVipLeaks(buildDir) {
  const assetsDir = path.join(buildDir, 'assets');
  if (!fs.existsSync(assetsDir)) return;
  for (const file of fs.readdirSync(assetsDir)) {
    if (!file.endsWith('.js')) continue;
    const content = fs.readFileSync(path.join(assetsDir, file), 'utf8');
    if (/SH-VIP-[A-Z0-9]{4}/.test(content)) {
      throw new Error(`SECURITY ABORT: VIP passcode detected in ${file}`);
    }
    if (/البظر|غدد بارثولين|النهدين/.test(content)) {
      throw new Error(`SECURITY ABORT: VIP question leaked into ${file}`);
    }
  }
}

console.log(`\n==> Building [${target.toUpperCase()}] (mode=${viteMode}, outDir=${outDirName})...`);
run('npx', ['vite', 'build', '--mode', viteMode, '--outDir', outDirName]);
verifyZeroVipLeaks(outDir);
console.log('==> Running Automated Security Test Gate...');
run('node', ['scripts/security-test.mjs', `--dir=${outDirName}`]);
console.log('==> Security gate passed: 0 leaks & all checks green.');

// Use an isolated temporary git worktree on gh-pages so:
// - deploy:staging ONLY writes inside gh-pages/staging/ (ZERO bytes touched in live production root!)
// - deploy:prod ONLY writes production root files while keeping gh-pages/staging/ untouched!
const tmpWorktree = fs.mkdtempSync(path.join(os.tmpdir(), 'shillatna-ghpages-'));
try {
  run('git', ['fetch', 'origin', 'gh-pages']);
  run('git', ['worktree', 'add', '--detach', tmpWorktree, 'origin/gh-pages']);

  if (target === 'staging') {
    const stagingDir = path.join(tmpWorktree, 'staging');
    fs.rmSync(stagingDir, { recursive: true, force: true });
    copyDirContents(outDir, stagingDir);
    // Distinct Staging PWA manifest so installing Staging never collides with Production PWA
    const manifestPath = path.join(stagingDir, 'manifest.webmanifest');
    if (fs.existsSync(manifestPath)) {
      const m = JSON.parse(fs.readFileSync(manifestPath, 'utf8'));
      m.name = 'شلتنا — بيئة التجربة (STAGING)';
      m.short_name = 'شلتنا DEV';
      m.id = '/nabd-game/staging/';
      fs.writeFileSync(manifestPath, JSON.stringify(m, null, 2));
    }
    fs.writeFileSync(path.join(tmpWorktree, '.nojekyll'), '');
  } else {
    // Clean ONLY production root entries, strictly preserving .git and staging/
    for (const entry of fs.readdirSync(tmpWorktree)) {
      if (entry === '.git' || entry === 'staging' || entry === '.nojekyll') continue;
      fs.rmSync(path.join(tmpWorktree, entry), { recursive: true, force: true });
    }
    copyDirContents(outDir, tmpWorktree);
    fs.writeFileSync(path.join(tmpWorktree, '.nojekyll'), '');
  }

  run('git', ['add', '-A'], tmpWorktree);
  const status = execFileSync('git', ['status', '--porcelain'], { cwd: tmpWorktree, encoding: 'utf8' }).trim();
  if (!status) {
    console.log(`==> No changes to deploy for [${target.toUpperCase()}].`);
  } else {
    const msg = target === 'staging'
      ? `Deploy STAGING preview (${new Date().toISOString()})`
      : `Deploy PRODUCTION release (${new Date().toISOString()})`;
    run('git', ['commit', '-m', msg], tmpWorktree);
    run('git', ['push', 'origin', 'HEAD:gh-pages'], tmpWorktree);
    const liveUrl = target === 'staging'
      ? 'https://akanatry.github.io/nabd-game/staging/'
      : 'https://akanatry.github.io/nabd-game/';
    console.log(`\n✅ Deployed [${target.toUpperCase()}] successfully -> ${liveUrl}`);
  }
} finally {
  try {
    run('git', ['worktree', 'remove', '--force', tmpWorktree]);
  } catch {}
  try {
    fs.rmSync(tmpWorktree, { recursive: true, force: true });
  } catch {}
}
