// arcade.js has a frozen, self-contained Orbiz VM prefix used by offline HTML exports.
// Rebuild only the game segment. Updating the editor VM is an independent migration.
const {buildSync}=require('esbuild'),fs=require('node:fs'),path=require('node:path')
const file=path.resolve(__dirname,'../../orbiz/engine/arcade.js')
const source=fs.readFileSync(file,'utf8').replaceAll('\r','')
const end=source.lastIndexOf('\n;(()=>{')
if(end<50000||!source.startsWith('(()=>{\n')||!source.slice(0,end).includes('class Runtime'))throw Error('Missing arcade VM')
const script=buildSync({entryPoints:[path.join(__dirname,'game.mjs')],nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),bundle:true,format:'iife',minify:true,write:false})
fs.writeFileSync(file,source.slice(0,end)+'\n;'+script.outputFiles[0].text+'\n})();')
