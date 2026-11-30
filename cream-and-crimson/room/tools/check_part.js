// usage: node check_part.js <part.js> [more...]   — validates scene fragment files written as PART('id', {...});
const fs=require('fs'),vm=require('vm');
const TYPES=new Set(['p','beat','card','if','set','phone','choice','goto','end']);
let errs=0; const out={};
function err(m){console.log('ERROR',m);errs++}
function words(s){return (s||'').replace(/[*{}]/g,'').split(/\s+/).filter(Boolean).length}
function walk(bl,ctx,acc){ if(!Array.isArray(bl)){err(ctx+': blocks not array');return}
  bl.forEach((b,i)=>{const c=ctx+'['+i+']'; if(!b||!TYPES.has(b.t)){err(c+': bad block type '+(b&&b.t));return}
   if(b.t==='p'||b.t==='beat'||b.t==='card'){ if(typeof b.text!=='string')err(c+': text missing'); acc.w+=words(b.text)}
   if(b.t==='if'){ try{new Function('stat','flag','s','f','has','chose','return ('+b.cond+')')}catch(e){err(c+': bad cond '+b.cond)} walk(b.then||[],c+'.then',acc); walk(b.else||[],c+'.else',acc)}
   if(b.t==='phone'){ if(!Array.isArray(b.items))err(c+': phone items'); else b.items.forEach(it=>acc.w+=words(it.text))}
   if(b.t==='choice'){ acc.choices.push(b.id); if(!b.id)err(c+': choice id'); (b.options||[]).forEach((o,j)=>{ if(!o.text)err(c+'.opt'+j+': text'); if(o.cond){try{new Function('stat','flag','s','f','has','chose','return ('+o.cond+')')}catch(e){err(c+'.opt'+j+': bad cond')}} if(o.goto)acc.gotos.push(o.goto); if(o.then)acc.gotos.push(o.then); if(o.blocks)walk(o.blocks,c+'.opt'+j,acc)})}
   if(b.t==='goto')acc.gotos.push(b.scene);
  })}
const PART=(id,sc)=>{ out[id]=sc };
for(const f of process.argv.slice(2)){
  try{ vm.runInNewContext(fs.readFileSync(f,'utf8'),{PART},{filename:f}) }catch(e){err(f+': JS parse/run error: '+e.message);continue}
}
for(const [id,sc] of Object.entries(out)){
  const acc={w:0,choices:[],gotos:[]};
  ['title','location','time','pov'].forEach(k=>{if(!sc[k])err(id+': missing '+k)});
  walk(sc.blocks,id,acc); if(sc.next)acc.gotos.push(sc.next);
  console.log(`OK ${id}: ~${acc.w} words, choices [${acc.choices.join(', ')}], exits -> [${[...new Set(acc.gotos)].join(', ')}]`);
}
process.exit(errs?1:0);
