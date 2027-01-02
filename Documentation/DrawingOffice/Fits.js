'use strict'
// Native indices are append-only. A layout is an estimate, never a save edit.
const individual = ['chart','bunk','settle','shelf','sole','chest','rack','cradles']
const optional = individual.concat(['plain','crest','caprail'])
const keysFor = id=>'fit_'+id
const roomFor = (id,s,h=sheet.hulls[s.hull])=>!(id==='shelf'&&s.house==='W1'||id==='cradles'&&!h.extra)
const has = (id,s,h)=>roomFor(id,s,h)&&(s[keysFor(id)] ||
    individual.includes(id)&&(sheet.prices.I.pack.includes(id)?s.inside:s.outside))
function fitted(a,s,h){
 const id=individual.find(i=>sheet.prices[i].runtime.includes(a.key))
 return id&&has(id,s,h)
}
function orderCode(s){
 const extras=[s.prop==='stock'?'':s.prop,s.Jacket?'jacket':'',s.Cap?'draft':'',s.Reserve?'reserve':'',s.Twin?'twin':'',...optional.filter(k=>s[keysFor(k)])].filter(Boolean)
 return s.hull+s.house+(s.inside?'I':'')+(s.outside?'X':'')+extras.map(k=>'+'+k).join('')
}
function conflicts(s){
 if(s.inside&&sheet.prices.I.pack.some(k=>s[keysFor(k)]))return 'Choose either the complete cabin set or individual pieces.'
 if(s.outside&&sheet.prices.X.pack.some(k=>s[keysFor(k)]))return 'Choose either the deck set or individual pieces.'
 if(s.fit_plain&&(s.inside||s.fit_settle))return 'Restore the seat before fitting a locker there.'
 if(s.fit_shelf&&s.house==='W1')return 'The spice shelf needs an enclosed cabin.'
 if(s.fit_cradles&&s.hull==='H0')return 'The waist cradles need a longer hull.'
 if(s.Reserve&&sheet.hulls[s.hull].extra<3)return 'The reserve needs H2.'
 return ''
}
function fitToggles(ids,s){
 return ids.map(k=>{const c=sheet.prices[k],why=conflicts({...s,[keysFor(k)]:true})
  return '<div title="'+why+'">'+toggle(keysFor(k),c.name,labelCost(k),!!why)+(why&&!s[keysFor(k)]?'<small>'+why+'</small>':'')+'</div>'}).join('')
}
function pricedStores(s,charges,items){
 for(const tag of ['I','X']){
  if(!(tag==='I'?s.inside:s.outside))continue
  const c=sheet.prices[tag],kg=c.pack.reduce((n,k)=>n+(has(k,s)?sheet.prices[k].kg:0),0)
  charges.push([c.name,c.price+c.labour,kg])
 }
 let litres=sheet.volume.public
 for(const k of optional){
   const c=sheet.prices[k]
   if(!has(k,s))continue
   if(s[keysFor(k)])charges.push([c.name,c.price+c.labour,c.kg])
   const [x,y,z]=c.cg
   items.push([c.kg,x,z,y]);litres+=c.clearLitres
 }
 return litres
}
// Scale the older payload curve by the new matched 2 tonne bench run.
// Exact combined fittings take priority. Where a curve is missing, show the
// reference explicitly instead of silently extrapolating extra gains.
function machinery(s,h,payload){
 const option=[s.Jacket?'jacket':'',s.Cap?'draft':''].filter(Boolean).join('+')||'stock'
 const table=h.rates[option][s.duty]
 const k=payload>2000?1:0,f=(payload-table[k][0])/(table[k+1][0]-table[k][0])
 const result=Object.fromEntries(sheet.keys.map((key,i)=>[key,(1-f)*table[k][i]+f*table[k+1][i]]))
 if(s.prop==='stock'){result.basis='Original screw, calculated load curve.';return result}
 const duty=sheet.duty.filter(q=>q.hull===s.hull&&+q.freightKg===2000)
 const full=s.prop==='eco'&&s.Jacket&&s.Cap&&s.Reserve
 const sample=duty.find(q=>full&&q.mode===(s.duty==='recovery'?'recovery':s.duty==='steady'?'combined':'')&&q.option==='eco+jacket+draft+reserve')||
  duty.find(q=>q.mode===(s.duty==='steady'?'trimmed':'economy')&&q.option===s.prop)
 if(!sample){result.basis='Stock reference only. This duty has no matching bench test.';return result}
 const baseline=h.rates[sample.option===s.prop?'stock':option][sample.mode==='economy'?'saving':s.duty][1]
 for(const key of ['steadyKn','kgPerKm','litresPerKm']){
   result[key]*=Number(sample[key])/baseline[sheet.keys.indexOf(key)]
 }
 if(sample.mode!=='economy'||s.duty==='saving')result.damper=+sample.damper
 result.basis='2 t '+sample.mode+' screw test scaled to load. Other settings are projections.'
 return result
}

