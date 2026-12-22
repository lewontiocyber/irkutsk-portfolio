// Run from orbiz with esbuild, three and playwright-core on NODE_PATH.
const {chromium}=require('playwright-core')
const fs=require('node:fs'),path=require('node:path')
;(async()=>{
 const b=await chromium.launch({channel:'chrome',args:['--enable-unsafe-swiftshader']})
 try{
  const bundle=require('esbuild').buildSync({nodePaths:(process.env.NODE_PATH||'').split(path.delimiter).filter(Boolean),entryPoints:[path.join(__dirname,'render-filters.mjs')],bundle:true,format:'iife',write:false})
  const p=await b.newPage(),errors=[]
  p.on('pageerror',e=>errors.push(e.message))
  await p.addScriptTag({content:bundle.outputFiles[0].text})
  const data=await p.evaluate(()=>window.pics)
  if(errors.length||Object.keys(data).length!==16||new Set(Object.values(data)).size!==16)throw Error('Incomplete renders '+errors.join(' '))
  const out=path.join(__dirname,'icons31.json')
  fs.writeFileSync(out,JSON.stringify({...JSON.parse(fs.readFileSync(out)),...data}))
  console.log('Rendered '+Object.keys(data).length+' unique store and hotbar icons.')
 }finally{await b.close()}
})().catch(err=>{console.error(err);process.exitCode=1})
