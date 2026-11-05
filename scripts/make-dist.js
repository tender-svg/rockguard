/* npm run dist: builds dist/ (the folder to deploy on Vercel) from the LAST GIT COMMIT, so uncommitted / half-edited files never end up in it.
 * It only copies: the pages (*.html), css/, js/, images/ and vercel.json. */
const { execFileSync } = require('child_process');
const fs = require('fs'), os = require('os'), path = require('path');
const root = path.join(__dirname, '..'), dist = path.join(root, 'dist'), tar = path.join(os.tmpdir(), 'rockguard-dist.tar');
fs.rmSync(dist, { recursive: true, force: true }); fs.mkdirSync(dist);
execFileSync('git', ['archive', '--format=tar', '-o', tar, 'HEAD', '--', '*.html', 'css', 'js', 'images', 'vercel.json'], { cwd: root, stdio: 'inherit' });
execFileSync('tar', ['-xf', path.basename(tar), '-C', dist], { cwd: path.dirname(tar), stdio: 'inherit' });   // relative name: GNU tar reads "C:..." as a remote host
fs.rmSync(tar, { force: true });
['tools', '_original', 'Rockguard files'].forEach(d => fs.rmSync(path.join(dist, d), { recursive: true, force: true }));   // '*.html' also matches the html files inside these
let n = 0; (function walk(d) { fs.readdirSync(d, { withFileTypes: true }).forEach(e => e.isDirectory() ? walk(path.join(d, e.name)) : n++); })(dist);
console.log('dist ready: ' + n + ' files in ' + dist);
