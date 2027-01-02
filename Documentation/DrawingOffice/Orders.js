'use strict'
;(()=>{
 let held=stock()
 const version='Puffin.0.7.0/1'
 function accepted(x){
   if(!x||Object.getPrototypeOf(x)!==Object.prototype)throw Error('Choose a Puffin fitting JSON file.')
   const initial=stock()
   const choices={
     hull:hullIds,house:['W0','W1','W2','W3'],prop:['stock','thrust','eco'],paint:['original','green','blue','oxblood'],
     canopy:['wood','canvas','open'],furniture:sheet.joinery.filter(p=>p.pivot).map(p=>p.key),
     duty:['steady','saving','recovery'],carry:['none','sack','water'],cargo:['none','D','E','F','G']
   }
   const keys=Object.keys(initial)
   if(Object.keys(x).length!==keys.length)throw Error('The order has missing or extra fields.')
   for(const k of keys){
     if(!Object.hasOwn(x,k)||typeof x[k]!==typeof initial[k]||choices[k]&&!choices[k].includes(x[k]))
        throw Error('Invalid selection for '+k+'.')
   }
   if(conflicts(x))throw Error(conflicts(x))
   if(!Number.isInteger(x.rudder)||x.rudder<0||x.rudder>60)throw Error('Rudder outside travel.')
   if(x.Reserve&&!['H2'].includes(x.hull)||x.reserveLoad&&!x.Reserve)throw Error('The reserve needs a longer hull.')
   if(x.carry!=='none'&&!has('rack',x)||x.duty==='recovery'&&!x.condenser)throw Error('An equipment dependency is missing.')
   if(!Number.isInteger(x.coal)||x.coal<0||x.coal>(x.Wing?180:120)||!Number.isInteger(x.feed)||x.feed<0||x.feed>600)
     throw Error('The fuel or water exceeds the tank capacity.')
   return {...x}
 }
 function apply(order){
   state=accepted(order)
   section='Hull';viewpoint=state.isolate?'Machinery':'Overview'
   redraw(true,null,false)
 }
 el('pin').onclick=()=>{
   held=accepted(state)
   el('pin').textContent='Pin new A'
   status('A is now '+state.hull+' / '+state.house+'. Make changes, then choose A / B.')
 }
 el('ab').onclick=async()=>{
   const current={...state}
   const pair=[held,current],figures=pair.map(data)
   const pane=el('comparison')
   html('pairSheet','<p>Drawing both refits at one scale…</p>')
   pane.showModal()
   pane.scrollTop=0
   const photos=await Promise.all(pair.map(s=>office.preview(s)))
   function options(q){
     return q.charges.filter(c=>c[0]!=='Wing cradles').map(c=>c[0]).join(', ')||'Standard fittings'
   }
   const desc=pair.map((s,i)=>'<div class="'+(s.night?'night':'')+'"><b>'+(i?'B   /   Current':'A   /   Pinned')+'</b><small>'+s.hull+' '+names[s.hull]+'   /   '+s.house+' '+names[s.house]+'</small><img alt="Side view of '+s.hull+' and '+s.house+'" src="'+photos[i]+'"><small>'+options(figures[i])+'</small></div>')
   const rows=[
     ['Refit units',q=>fmt(q.total)+(q.charges.some(c=>c[1]===null)?' + quote':'')],
     ['Loaded kg',q=>fmt(q.result.mass)],['Dry kg',q=>fmt(q.dry)],['Cargo kg',q=>fmt(q.cargo)],
     ['Enclosed L',q=>fmt(q.space,1)],['Supplies kg',q=>fmt(q.supply)],['Bow / stern m',q=>fmt(q.result.bow,2)+' / '+fmt(q.result.aft,2)],
     ['Trim °',q=>fmt(q.result.trim,2)],['GM m',q=>fmt(q.result.GM,3)],['Screw cover mm',q=>fmt(1000*q.result.prop)],
     ['Speed kn',q=>fmt(q.leg.steadyKn,2)],['Fuel kg/km',q=>fmt(q.leg.kgPerKm,2)],['Water L/km',q=>fmt(q.leg.litresPerKm,2)],
     ['Range km',q=>fmt(q.endurance,1)]
   ].map(([key,value])=>'<tr><td>'+key+'</td>'+figures.map(q=>'<td>'+value(q)+'</td>').join('')+'</tr>')
   html('pairSheet','<div class="pair">'+desc.join('')+'</div><table><thead><tr><th>Estimate</th><th>A</th><th>B</th></tr></thead><tbody>'+rows.join('')+'</tbody></table><p>Positive trim lowers the bow. Rates use the selected firing regime and integrated distance. The drawings share one scale with the roof and deck fitted.</p>')
 }
 el('closePair').onclick=()=>el('comparison').close()
 el('usePin').onclick=()=>{el('comparison').close();apply(held)}
 el('save').onclick=()=>{
   const q=data()
   const payload={version,selection:accepted(state),pinned:accepted(held),
     estimate:{units:q.total,needsQuote:q.charges.some(c=>c[1]===null),loadedKg:q.result.mass,volumeL:q.space,shaftKW:q.leg.shaftKW,
       rangeKm:q.endurance,disclaimer:'Calculated exercise only. Recompute after changing the model.'}}
   const blob=new Blob([JSON.stringify(payload,null,2)],{type:'application/json'})
   const link=document.createElement('a')
   link.href=URL.createObjectURL(blob)
   link.download='Puffin-'+state.hull+state.house+(state.inside?'I':'')+(state.outside?'X':'')+'-fitting.json'
   link.click()
   setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 el('load').onclick=()=>el('upload').click()
 el('upload').onchange=async event=>{
   const chosen=event.target.files[0]
   if(!chosen)return
   try{
     if(chosen.size>65536)throw Error('This file exceeds the size of a survey order.')
     const file=JSON.parse(await chosen.text())
     if(!file||file.version!==version)throw Error('The file does not match this edition.')
     const next=accepted(file.selection),a=accepted(file.pinned)
     apply(next);held=a;el('pin').textContent='Pin new A'
     status('Refit and pinned comparison loaded. Estimates recalculated.')
   }catch(e){
     status('Nothing imported. '+(e instanceof SyntaxError?'The file is not valid JSON.':e.message))
   }finally{event.target.value=''}
 }
})()
