const fs = require('fs');
const path = require('path');

const root = __dirname;
const sourcePath = path.join(root, 'index.html');
const outDir = path.join(root, 'dist');
const outPath = path.join(outDir, 'index.html');

const fields = [
  ['__FIREBASE_API_KEY__', 'FIREBASE_API_KEY', true],
  ['__FIREBASE_AUTH_DOMAIN__', 'FIREBASE_AUTH_DOMAIN', true],
  ['__FIREBASE_PROJECT_ID__', 'FIREBASE_PROJECT_ID', true],
  ['__FIREBASE_STORAGE_BUCKET__', 'FIREBASE_STORAGE_BUCKET', true],
  ['__FIREBASE_MESSAGING_SENDER_ID__', 'FIREBASE_MESSAGING_SENDER_ID', true],
  ['__FIREBASE_APP_ID__', 'FIREBASE_APP_ID', true],
  ['__FIREBASE_MEASUREMENT_ID__', 'FIREBASE_MEASUREMENT_ID', false]
];

let html = fs.readFileSync(sourcePath, 'utf8');
const missing = [];

for (const [token, envName, required] of fields) {
  const value = process.env[envName];
  if (required && !value) {
    missing.push(envName);
    continue;
  }
  const escaped = JSON.stringify(value || '').slice(1, -1);
  html = html.split(token).join(escaped);
}

if (missing.length) {
  console.error(`Missing required environment variables: ${missing.join(', ')}`);
  process.exit(1);
}

fs.rmSync(outDir, { recursive: true, force: true });
fs.mkdirSync(outDir, { recursive: true });
fs.writeFileSync(outPath, html);
console.log(`Built ${path.relative(root, outPath)}`);
