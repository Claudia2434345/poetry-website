// Keep the project root usable without a meta-refresh round trip on Pages.
const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, '..');
const home = fs.readFileSync(path.join(root, 'LyrikAtlas-修改中/index.html'),'utf8');
const entry = home.replace('<meta charset="utf-8">', '$&\n<base href="./LyrikAtlas-修改中/">')
  .replace('href="#main"', 'href="../index.html#main"');
fs.writeFileSync(path.join(root, 'index.html'),entry);
