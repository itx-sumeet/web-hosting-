// Export the existing brand artwork without changing its design.
// Generated files are committed; the web server needs no image library.
const fs = require('node:fs');
const path = require('node:path');
const {Resvg} = require('@resvg/resvg-js');
const root = path.join(__dirname,'../public');
const svg = fs.readFileSync(path.join(root,'brand-mark-premium.svg'),'utf8');
const png = size => Buffer.from(new Resvg(svg,{
  fitTo:{mode:'width',value:size},
  font:{loadSystemFonts:true,defaultFontFamily:'Arial'}
}).render().asPng());

fs.writeFileSync(path.join(root,'favicon.png'),png(192));
fs.writeFileSync(path.join(root,'apple-touch-icon.png'),png(180));

// ICO directory with PNG-encoded frames, including a 48px search fallback.
const sizes = [16,32,48];
const images = sizes.map(png);
const directory = Buffer.alloc(6+16*sizes.length);
directory.writeUInt16LE(1,2);
directory.writeUInt16LE(sizes.length,4);
let offset = directory.length;
images.forEach((bytes,index)=>{
  const entry = 6+16*index;
  directory[entry]=sizes[index];
  directory[entry+1]=sizes[index];
  directory.writeUInt16LE(1,entry+4);
  directory.writeUInt16LE(32,entry+6);
  directory.writeUInt32LE(bytes.length,entry+8);
  directory.writeUInt32LE(offset,entry+12);
  offset+=bytes.length;
});
fs.writeFileSync(path.join(root,'favicon.ico'),Buffer.concat([directory,...images]));
console.log('Exported the 101 brand mark as 192px PNG, 180px touch icon and 16/32/48px ICO.');
