import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import readline from 'node:readline';

const workerDir = process.cwd();
const rootDir = path.resolve(workerDir, '..');
const wranglerTomlPath = path.join(workerDir, 'wrangler.toml');
const wranglerBin = path.join(workerDir, 'node_modules', '.bin', process.platform === 'win32' ? 'wrangler.cmd' : 'wrangler');

function runWrangler(args, input) {
  return execFileSync(wranglerBin, args, {
    cwd: workerDir,
    encoding: 'utf8',
    input,
    shell: process.platform === 'win32',
    stdio: ['pipe', 'pipe', 'pipe'],
  });
}

async function promptSecret(question) {
  const rl = readline.createInterface({ input: process.stdin, output: process.stdout });
  return new Promise((resolve) => {
    rl.question(question, (ans) => {
      rl.close();
      resolve(ans.trim());
    });
  });
}

async function main() {
  let toml = fs.readFileSync(wranglerTomlPath, 'utf8');
  if (toml.includes('REPLACE_WITH_YOUR_D1_DATABASE_ID')) {
    console.log('Creating D1 database "donkden-tracker-db" (or finding existing)...');
    let listOut = runWrangler(['d1', 'list', '--json']);
    let dbs = JSON.parse(listOut);
    let db = dbs.find((d) => d.name === 'donkden-tracker-db');
    if (!db) {
      const createOut = runWrangler(['d1', 'create', 'donkden-tracker-db']);
      const match = createOut.match(/database_id\s*=\s*"([^"]+)"/);
      if (!match) throw new Error('Could not parse database_id from wrangler output:\n' + createOut);
      db = { uuid: match[1] };
    }
    const dbId = db.uuid || db.database_id;
    toml = toml.replace('REPLACE_WITH_YOUR_D1_DATABASE_ID', dbId);
    fs.writeFileSync(wranglerTomlPath, toml, 'utf8');
    console.log('Bound D1 database_id:', dbId);
  }

  const secret = await promptSecret('Enter your private ADMIN_SECRET password for /admin page: ');
  if (!secret || secret.length < 6) {
    throw new Error('Password must be at least 6 characters.');
  }
  runWrangler(['secret', 'put', 'ADMIN_SECRET'], `${secret}\n`);
  console.log('ADMIN_SECRET saved securely on Cloudflare.');

  const deployOut = runWrangler(['deploy']);
  console.log(deployOut);
  const urlMatch = deployOut.match(/https:\/\/[a-z0-9-]+\.[a-z0-9-]+\.workers\.dev/i);
  if (urlMatch) {
    const workerUrl = urlMatch[0];
    fs.writeFileSync(path.join(rootDir, '.env.production'), `VITE_TRACKER_URL=${workerUrl}\n`, 'utf8');
    console.log('Updated .env.production with:', workerUrl);
    console.log('\n==================================================');
    console.log('PRIVATE ADMIN PAGE:', `${workerUrl}/admin`);
    console.log('==================================================\n');
  }
}

main().catch((err) => {
  console.error(err.message || err);
  process.exit(1);
});
