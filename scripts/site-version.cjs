/* Timestamp version for the website. */
const fs = require('node:fs');
const path = require('node:path');
const { execFileSync } = require('node:child_process');
const root = path.join(__dirname, '..');
const file = path.join(root, 'src/components/shell.js');
const pattern = /<time id="site-version" datetime="([^"]+)">([^<]+)<\/time>/g;
const stamp = date => date.toISOString().slice(0, 16) + 'Z';
const display = value => value.slice(0,16).replace('T',' ') + ' UTC';
function parse(html) {
  const matches = [...html.matchAll(pattern)];
  if (matches.length !== 1) throw new Error('Exakt ett versionsfält krävs i src/components/shell.js.');
  const [,value,label] = matches[0];
  const date = new Date(value);
  if (!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}Z$/.test(value) || !Number.isFinite(+date) || stamp(date) !== value || label !== display(value))
    throw new Error('Ogiltig webbversion eller visning. Kör node scripts/site-version.cjs --update.');
  return value;
}
function verify(current, previous, now = new Date()) {
  const value = parse(current);
  if (value > stamp(new Date(+now + 5 * 60_000))) throw new Error('Webbversionen ligger i framtiden.');
  // Migration from the old footer is allowed once. An existing version must increase.
  if (previous !== undefined && previous.includes('id="site-version"') && value <= parse(previous))
    throw new Error('Webbversionen måste vara nyare än basgrenens version. Kör node scripts/site-version.cjs --update och committa src/components/shell.js.');
  return value;
}
function main(args) {
  const html = fs.readFileSync(file, 'utf8');
  if (args[0] === '--update' && args.length === 1) {
    const old = parse(html), next = stamp(new Date());
    if (next <= old) throw new Error('Vänta till nästa minut (UTC) innan du uppdaterar versionen.');
    fs.writeFileSync(file, html.replace(pattern, '<time id="site-version" datetime="'+next+'">'+display(next)+'</time>'));
    console.log('Webbversion: '+display(next));
  } else if (args[0] === '--check' && args.length <= 2) {
    const previous = args[1] ? execFileSync('git',['show',args[1]+':src/components/shell.js'],{cwd:root,encoding:'utf8'}) : undefined;
    console.log('Webbversion godkänd: '+display(verify(html,previous)));
  } else throw new Error('Använd --update eller --check [bas-commit].');
}
if (require.main === module) {
  try { main(process.argv.slice(2)); } catch (error) { console.error(error.message); process.exitCode = 1; }
}
module.exports = { parse, verify, stamp, display };
