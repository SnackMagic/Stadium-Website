// Re-sync /pricing V2 from the CEO artifact's raw HTML.
// Usage: node scripts/pricing-v2/extract.mjs <artifact.html> <repo root> <stadium-perks.jpg>
//        node scripts/pricing-v2/normalize.mjs app/components/pricing-v2/markup.ts   (avoids hydration mismatch)
// Line ranges are specific to artifact version 1797778652-0460 — re-check them on a new version.
import fs from 'fs';
const [src, repo, perks] = process.argv.slice(2);
const L = fs.readFileSync(src, 'utf8').split('\n');
const ln = (a, b) => L.slice(a - 1, b).join('\n');
const outDir = repo + '/app/components/pricing-v2';
fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(repo + '/public/pricing', { recursive: true });
// logo png from header
const logo = L[640].match(/data:image\/png;base64,([A-Za-z0-9+/=]+)/)[1];
fs.writeFileSync(repo + '/public/pricing/stadium-logo.png', Buffer.from(logo, 'base64'));
fs.copyFileSync(perks, repo + '/public/pricing/stadium-perks.jpg');
// CSS lines 11..635
let css = ln(11, 635)
  .replace(':root{color-scheme:light;', '&{color-scheme:light;')
  .replace(/^html\{[^}]*\}$/m, '')
  .replace(/^body\{/m, '&{')
  .replaceAll('Satoshi,"Plus Jakarta Sans"', 'var(--font-satoshi),Satoshi,"Plus Jakarta Sans"')
  .replace(/(?<![-\w])Overpass,/g, 'var(--font-overpass),Overpass,');
css = `/* Pricing V2 — ported verbatim from the CEO's "January version: Stadium pricing" artifact.\n   Every rule is nested under .pv2 so nothing leaks into the rest of the site. */\n.pv2{\n${css}\n}\n`;
fs.writeFileSync(outDir + '/pricing-v2.css', css);
// markup: hero..logos (646..852) + perks dialog (1364) + hidden logo for the PDF
let markup = ln(646, 852) + '\n' + L[1363].replace('src="stadium-perks.jpg"', 'src="/pricing/stadium-perks.jpg"')
  + '\n<img class="pv2-logo" src="/pricing/stadium-logo.png" alt="" width="133" height="24" hidden>';
if (/data:image/.test(markup)) throw new Error('data uri left in markup');
fs.writeFileSync(outDir + '/markup.ts', '/* eslint-disable */\n// Generated from the CEO pricing artifact (hero → brand strip + Perks dialog). Header and footer excluded.\nexport const MARKUP = ' + JSON.stringify(markup) + ';\n');
let script = ln(862, 1362) + '\n' + L[1364].replace(/^<script>/, '').replace(/<\/script>$/, '');
const before = script;
script = script.replace("document.querySelector('nav img')||document.querySelector('img')", "document.querySelector('.pv2 .pv2-logo')");
if (script === before) throw new Error('logo selector not found');
fs.writeFileSync(outDir + '/script.ts', '/* eslint-disable */\n// Generated from the CEO pricing artifact — the calculator / quote / PDF logic, verbatim.\nexport const SCRIPT = ' + JSON.stringify(script) + ';\n');
console.log('css', css.length, 'markup', markup.length, 'script', script.length);
