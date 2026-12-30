// Generate small, same-crop first paints. Run with Node + sharp after editing art.
const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');
const base = path.resolve(__dirname, '../LyrikAtlas-修改中');
const games = 'interactive/experiences/';
const hall = 'interactive/assets/';

async function preview(file, width, quality = 65) {
  const data = await sharp(path.join(base, file)).resize({width, withoutEnlargement:true})
    .webp({quality, effort:6}).toBuffer();
  return 'url("data:image/webp;base64,' + data.toString('base64') + '")';
}
function install(dir, rules) {
  const file = path.join(base, dir, 'index.html');
  const html = fs.readFileSync(file, 'utf8').replace(/<style id="art-previews">[\s\S]*?<\/style>\n?/, '');
  const block = '<style id="art-previews">\n' + rules.join('\n') + '\n</style>\n';
  fs.writeFileSync(file, html.replace('</head>', block + '</head>'));
  console.log(dir, Math.round(require('node:zlib').gzipSync(block).length/1024)+' KiB inline');
}
async function photo(dir,file,width) {
  const name = dir+'/assets/'+file;
  const {width:w,height:h} = await sharp(path.join(base,name)).metadata();
  return 'img[src$="/'+file+'"]{--still:'+await preview(name,width,55)+';aspect-ratio:'+w+'/'+h+'}';
}
async function build(){
  // The hall should be paintable from the navigation response alone. Reuse
  // the original CSS in cascade order and resolve its relative URLs here.
  const css = file => fs.readFileSync(path.join(base,file),'utf8').trimEnd();
  const room = [
    css('fonts/alegreya.css').replaceAll('url("','url("../fonts/'),
    css('style.css').replace('url("landscape.jpg")','url("../landscape.jpg")'),
    css('interactive/style.css'),
    '.room-art{--still:'+await preview(hall+'record-room.png',1080,74)+'}'
  ];
  for(const name of ['planet','motif','gallery','sandbox']){
    room.push('.card[href*="/'+name+'/"] .picture{--still:'+await preview(hall+name+'.jpg',224,68)+'}');
  }
  install('interactive',room);
  install('.', ['.home-hero{--still:'+await preview('home-hero/sky-preview.webp',620,69)+'}']);
  const planet=games+'planet', sandbox=games+'sandbox', motif=games+'motif';
  install(planet,[
    ':root{--planet:'+await preview(hall+'planet.jpg',600)+'}',
    '#book{--paper-art:'+await preview(planet+'/assets/bookplate-background.webp',288)+'}'
  ]);
  const objects=[];
  for(let i=0;i<12;i++){
    const src=i===0?'0-1.webp':i+'-thumb.webp';
    objects.push('--object'+i+':'+await preview(motif+'/views/'+src,i===0?720:166,i===0?68:54));
  }
  install(motif,[':root{'+objects.join(';\n')+'}']);
  const rail=[], eras=[];
  for(let i=1;i<=6;i++){
    const id='0'+i;
    const scene=await preview('epochen/assets/scene'+id+'.webp',i===1?370:198,54);
    const button='.thumb[data-i="'+(i-1)+'"]';
    eras.push(':root{--era'+i+':'+scene+'}');
    eras.push(button+'{background-image:url(assets/thumb'+id+'.webp),var(--era'+i+')!important}');
    eras.push('img[src$="/scene'+id+'.webp"]{--still:var(--era'+i+')}');
    for(const type of ['plan','detail'])eras.push(await photo('epochen', type+id+'.webp',130));
    const file='thumb'+id+'-rail.webp';
    rail.push(button+'{background-image:url(assets/'+file+'),'+await preview(sandbox+'/assets/'+file,86,45)+'!important}');
  }
  install('epochen',eras);
  for(const file of fs.readdirSync(path.join(base,sandbox,'assets')).sort()){
    if(/^landmark-.+\.webp$/.test(file))rail.push(await photo(sandbox,file,68));
  }
  rail.push('#startup{--city:'+await preview(sandbox+'/assets/scene01.webp',520,62)+'}');
  install(sandbox,rail);
  require('./sync-home.cjs');
}
build().catch(error=>{ console.error(error); process.exitCode=1; });
