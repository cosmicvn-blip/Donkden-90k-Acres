import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const rootDir = process.cwd();
const distDir = path.join(rootDir, 'dist');
const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'donkden-ghpages-'));

if (!fs.existsSync(path.join(distDir, 'index.html'))) {
  throw new Error('dist/index.html missing. Run npm run build first.');
}

fs.cpSync(distDir, tempDir, { recursive: true });
fs.writeFileSync(path.join(tempDir, '.nojekyll'), '');

const runGit = (args) =>
  execFileSync('git', args, { cwd: tempDir, stdio: 'inherit' });

const remoteUrl = execFileSync('git', ['remote', 'get-url', 'origin'], {
  cwd: rootDir,
  encoding: 'utf8',
}).trim();

runGit(['init', '-b', 'gh-pages']);
runGit(['config', 'user.name', 'cosmicvn-blip']);
runGit(['config', 'user.email', '358699792+cosmicvn-blip@users.noreply.github.com']);
runGit(['add', '-A']);
runGit(['commit', '-m', 'deploy: update Donkden 90k Acres build']);
runGit(['remote', 'add', 'origin', remoteUrl]);
runGit(['push', '-f', 'origin', 'gh-pages']);

fs.rmSync(tempDir, { recursive: true, force: true });
console.log('Published dist/ to gh-pages successfully!');
