'use strict'
const stock=()=>({hull:'H0',rudder:30,...Object.fromEntries(optional.map(k=>[keysFor(k),false])),house:'W0',inside:false,outside:false,open:false,furniture:'logbox',chart:false,pantry:false,
 main:true,stay:true,canopy:'wood',derrick:true,paint:'original',person:false,cut:false,
 ghost:false,roof:false,hatches:false,isolate:false,compare:false,night:false,
 prop:'stock',Jacket:false,Cap:false,Twin:false,Reserve:false,Wing:false,condenser:false,
 reserveLoad:false,carry:'none',coal:25,feed:120,cargo:'none',duty:'steady'})
let state=stock(),section='Hull',viewpoint='Overview',bill=[],activeAudio=null
const fmt=(n,d=0)=>Number.isFinite(n)?n.toLocaleString('en-GB',{minimumFractionDigits:d,maximumFractionDigits:d}):'—'
const active=id=>state[id]
const getHull=()=>sheet.hulls[state.hull],status=(x)=>el('notice').textContent=x
const names={H0:'Original launch',H1:'Short extension',H2:'Medium extension',
 W0:'Original',W1:'Workboat',W2:'Coastal',W3:'Liveaboard'}
const equipment={
  Jacket:['Boiler jacket',136,18,-.38,.43,1.15],
  Cap:['Draught cap',81,6,-.38,.43,3.67],
  Twin:['Twin whistle',64,1,-.68,.19,2.6],
  Wing:['Wing bunker',86,21,.34,1.275,.60],
  Reserve:['Lower reserve pair',216,36,0,3.40,-.56],
  condenser:['Surface condenser',142,135,.296,-1.121,.4],
  fine:['Fine screw',110,0,0,-5.84,-.625],
  coarse:['Coarse screw',110,0,0,-5.84,-.625],
  canvas:['Canvas canopy',137,-93,.04,-.22,2.04],
  open:['Remove canopy',5,-182,0,-.10,2],
  spar:['Remove derrick',2,-55,1.59,3.38,1.3]
}
for(const [key,id] of Object.entries({Jacket:'jacket',Cap:'draft',Twin:'twin',eco:'eco',thrust:'thrust',Reserve:'reserve'})){
 const c=sheet.prices[id];equipment[key]=[c.name,c.price+c.labour,c.kg,c.cg[0],c.cg[2],c.cg[1]]
}
const amounts=id=>{
 const p=sheet.prices[id]
 return p?(id==='H0'||id==='W0'?0:p.price+p.labour):equipment[id][1]
}
const labelCost=id=>amounts(id)?'+'+fmt(amounts(id)):'Standard'
const fullCoal=()=>state.Wing?180:120
const html=(id,text)=>el(id).innerHTML=text
const equipmentName=name=>equipment[name][0]
function buttons(group,options){
 return '<div class="choices">'+options.map(([k,v,n])=>'<button type="button" data-area="'+group+'" data-value="'+k+'" aria-pressed="'+(state[group]===k)+'"><strong>'+v+'</strong><small>'+n+'</small></button>').join('')+'</div>'
}
function toggle(key,label,cost='',disable=false){
 return '<label class="toggle"><input type="checkbox" data-change="'+key+'" '+(state[key]?'checked ':'')+(disable?'disabled':'')+'><span>'+label+'</span><small>'+cost+'</small></label>'
}
function item(key,disable=false){return toggle(key,equipmentName(key),labelCost(key),disable)}
function select(name,items){
 return '<select aria-label="'+name+'" data-change="'+name+'">'+items.map(([k,v])=>'<option value="'+k+'" '+(state[name]===k?'selected':'')+'>'+v+'</option>').join('')+'</select>'
}
function slider(name,title,maximum,unit){
 return '<label class="range">'+title+'<output id="'+name+'Out">'+state[name]+' '+unit+'</output><input type="range" min="0" max="'+maximum+'" step="1" value="'+state[name]+'" data-input="'+name+'" data-unit="'+unit+'"></label>'
}
const detail=(title,body,desc='')=>'<div class="group"><h3>'+title+'</h3>'+body+(desc?'<p>'+desc+'</p>':'')+'</div>'
const line=(label,value)=>'<div class="line"><span>'+label+'</span><b>'+value+'</b></div>'
const intro=(title,copy)=>'<h2>'+title+'</h2><p>'+copy+'</p>'
const help=(key,title)=>'<button type="button" data-inspect="'+key+'">'+title+'</button>'
const compatible=a=>fitted(a,state,getHull())
function constraints(){
 let reason=''
 if(getHull().extra<3&&state.Reserve){state.Reserve=false;reason='Reserve removed. Both tanks need the longer hold and a clear iron bed.'}
 if(!state.Reserve)state.reserveLoad=false
 if(!has('rack',state))state.carry='none'
 if(!state.condenser&&state.duty==='recovery')state.duty='saving'
 if(state.coal>fullCoal()){state.coal=fullCoal();reason='The study now shows the smaller bunker filled to capacity.'}
 const available=sheet.joinery.filter(a=>compatible(a)&&a.pivot&&!a.rail)
 if(!available.some(a=>a.key===state.furniture)){state.open=false;state.furniture=available[0]?.key||'logbox'}
 return reason
}
function renderOptions(keep=true){
 const panel=el('selection'),old=keep?panel.scrollTop:0,s=state,h=getHull()
 let content=''
 if(section==='Hull'){
    content=intro('Choose a hull','Three hulls share the same 3.70 m beam. Prices include installation in common units.')
    content+=detail('Length overall',buttons('hull',hullIds.map(id=>[id,id+'  /  '+fmt(sheet.hulls[id].loa,2)+' m',labelCost(id)])),
       h.extra?'A '+fmt(h.extra,2)+' m section adds '+fmt(h.extensionKg)+' kg. The machinery stays in place.':'The reference hull and standard fittings follow Puffin 0.6.2.1.')
    content+=detail('Wheelhouse',buttons('house',['W0','W1','W2','W3'].map(id=>[id,id+'  /  '+names[id],labelCost(id)])),
      ({W0:'Enclosed cabin with bunk and range.',W1:'Open sides reduce shelter. The aft spice shelf is omitted.',W2:'Wind screens and cowl vents improve shelter.',W3:'Glazed window bay and roof lantern. Check the extra beam before berthing.'})[s.house])
    content+=detail('Engine shelter',select('canopy',[['wood','Timber canopy   /   Standard'],['canvas','Canvas   /   +137'],['open','Open well   /   +5']])+toggle('derrick','Stowed cargo derrick',s.derrick?'Standard':'Removal +2'),'Canvas uses the roof footprint as a visual proxy. The stowed derrick is decorative.')
 }else if(section==='Stores'){
    content=intro('Storage and freight','Add fittings, then open a drawer or locker. Capacity is the clear volume within the boxes.')
    content+=detail('Fitted storage',toggle('inside','Cabin joinery',labelCost('I'))+toggle('outside','Deck lockers',labelCost('X')),
      'The original enclosed spaces provide '+fmt(sheet.volume.public,1)+' L. Interior adds '+fmt(sheet.volume.interior,1)+' L and exterior adds '+fmt(sheet.volume.exterior,1)+' L. Cradles and open shelves are separate.')
    content+=detail('Choose cabin pieces',fitToggles(individual.slice(0,4).concat('plain'),s))
    content+=detail('Choose deck pieces',fitToggles(individual.slice(4),s))
    const available=sheet.joinery.filter(a=>compatible(a)&&a.pivot&&!a.rail)
    if(available.length){
       const part=available.find(a=>a.key===s.furniture)
       content+=detail('Inspect a fitting',select('furniture',available.map(a=>[a.key,a.title]))+toggle('open','Open selected fitting')+help('joinery','Go to fitting'),
          'Inside '+[0,1,2].map(i=>part.clear[i+3]-part.clear[i]).join(' × ')+' mm. The accessible opening is '+part.hole.join(' × ')+' mm.')
    }
    content+=detail('Original furniture',toggle('chart','Lower chart leaf')+toggle('pantry','Open pantry'),
       s.chart?'The 991 × 840 mm leaf covers the fixed desk and narrows the aisle. Clear it before folding.':'The folded leaf leaves the aisle open. The fixed chart desk measures 439 × 568 mm.')
    content+=detail('Original hold',select('cargo',[['none','No freight'],['D','Coastal   /   4 crates, 160 kg'],['E','Mixed   /   2 crates, 320 kg'],['F','Bulky   /   1 crate, 130 kg'],['G','Dense   /   5 crates, 2,000 kg']])+toggle('hatches','Lift hatch boards'),
       'These are measured crate envelopes. The 130 kg case has just 41 mm headroom. The original hold moves with the bow.')
    content+=detail('Aft cradle',has('rack',s)?select('carry',[['none','Empty'],['sack','20 kg reserve coal + 0.6 kg sack'],['water','60 L boiler water + 8 kg cask']]):'<p>Deck lockers are required for this fitting.</p>',
       'Cradle count '+((has('rack',s)?1:0)+(has('cradles',s)?2:0))+'. Carrying a sack or cask changes trim. The crew must transfer its contents manually.')
 }else if(section==='Engine'){
    content=intro('Steam plant','Change one part at a time. Performance comes from off-game runs of the published machinery.')
    content+=detail('Boiler and uptake',item('Jacket')+item('Cap')+item('condenser')+
       '<div class="split">'+help('Jacket','Boiler')+help('Cap','Funnel')+help('Screw','Screw')+'</div>'+(s.condenser?help('condenser','Inspect condenser'):''),
       'The jacket retains heat. Ease the damper to save coal. The cap improves response but can waste steam. Condenser figures apply in recovery mode.')
    content+=detail('Propeller',select('prop',[['stock','Original   /   580 mm'],['eco','Cruising   /   +10% pitch, +172'],['thrust','Towing   /   −20% pitch, +158']]),
       'Four blades suit the cruising screw. Set 58% air on H2 for economy at 45% regulator. The three-blade towing screw accelerates a load more quickly.')
    content+=detail('Tiller check',slider('rudder','Rudder travel',60,'°')+help('Screw','Inspect the blade'),'Midships at 30°. Inspect the immersed blade from aft.')
    content+=detail('Whistle',item('Twin')+'<div class="split"><button data-play="Original">Hear original</button><button data-play="Twin">Hear twin</button>'+help('Twin','Inspect')+'</div>',
       'Both use the same <a href="../SoundCredits.md" target="_blank">credited field recording</a>. The second bell adds a lower voice.')
    content+=detail('Provisioning',item('Wing')+item('Reserve',h.extra<3)+(s.Reserve?toggle('reserveLoad','Add 240 L - fill main tank first')+help('Reserve','Inspect reserve'):'')+(s.Wing?help('Wing','Inspect bunker'):'')+
       slider('coal','Bunker',fullCoal(),'kg')+slider('feed','Feed tanks',600,'L')+'<button id="fill">Fill working tanks and bunker</button>',
       'The 160 kg cold boiler charge is separate. Only H2 has room beyond the iron bed for the auxiliary pair. The gauge and pump use the enlarged working tank.')
    content+=detail('Firing regime',select('duty',[['steady','Open exhaust   /   45% regulator'],['saving','Open exhaust   /   32% regulator'],...(s.condenser?[['recovery','Condenser   /   32% regulator']]:[])]),'<span id="rateNote"></span>')
 }else{
    const sails=h.sails[s.main?(s.stay?'both':'main'):'stay']
    content=intro('Rig and finish','Inspect the original canvas and see how moving the mast alters the balance.')
    content+=detail('Sail plan',toggle('main','Gaff main','26.55 m²')+toggle('stay','Staysail','10.12 m²')+
       (s.main||s.stay?line('Projected sail lead',fmt(sails.leadPct,1)+'% LWL'):'<p>Bare sockets leave the mast in place.</p>')+help('Rig','Inspect the rig'),
       'Lead uses the underwater profile with 2 t aboard. A larger positive value moves the centre of sail area forward. In a native H1 yard test, gaff #13 allowed ±70°. Lateen #12 was limited to −1° through +89°. The drawing shows only the stock rig.')
    content+=detail('Livery','<div class="swatches">'+Object.entries({original:['Timber','#91522d'],blue:['Blue','#2d628b'],green:['Green','#308967'],oxblood:['Red','#964338']}).map(([k,[name,hex]])=>'<button data-area="paint" data-value="'+k+'" aria-pressed="'+(s.paint===k)+'"><i style="background:'+hex+'"></i>'+name+'</button>').join('')+'</div>',
       'Palette previews use the paintable topsides and bulwarks. Sail changes and paint require a local quote.')
    content+=detail('Quarter boards and rails',fitToggles(['crest','caprail'],s),'Brass fillets frame the existing name. Use Nameboards on the ship to change the lettering.')
    content+=detail('Lighting',toggle('night','Night lamps and cabin lighting'),'Lighting here is a preview. Verify visibility and coverage in the game.')
    content+=detail('Handbook','<p><a href="../Stores.html">Cabin plans, loading and safe refits</a></p>',
       'This drawing uses production mesh streams, measured furniture envelopes and calculated still-water estimates. It does not modify a career.')
 }
 content+='<p><a href="../Stores.html#book" target="_blank" rel="noopener">Open all yard prices ↗</a></p>'
 panel.innerHTML=content;panel.scrollTop=old
 html('tabs',['Hull','Stores','Engine','Finish'].map(k=>'<button data-tab="'+k+'" aria-pressed="'+(k===section)+'">'+k+'</button>').join(''))
}
function data(model=state){
 const s=model,h=sheet.hulls[s.hull],charges=[],items=[]
 const add=(name,units,kg,x=0,y=0,z=0)=>{
    charges.push([name,units,kg]);items.push([kg,x,y,z])
 }
 const p=sheet.prices
 if(h.extra)charges.push([names[s.hull],amounts(s.hull),h.extensionKg])
 if(s.house!=='W0')add(names[s.house]+' wheelhouse',amounts(s.house),p[s.house].kg,...({W1:[-.32,-4,2.40],W2:[-.27,-3.40,2.61],W3:[.3,-4.5,2.35]})[s.house])
 const space=pricedStores(s,charges,items)
 const fit=id=>{const [name,cost,m,x,y,z]=equipment[id];add(name,cost,m,x,y+(id==='spar'?h.extra:0),z)}
 for(const id of ['Jacket','Twin','Wing','Reserve','Cap','condenser'])if(s[id])fit(id)
 if(s.prop!=='stock')fit(s.prop)
 if(s.canopy!=='wood'){
    fit(s.canopy)
    if(s.canopy==='canvas')items.push([182,.04,-.22,2.04],[-182,0,-.10,2])
 }
 if(!s.derrick)fit('spar')
 if(s.paint!=='original')charges.push(['Paint selection',null,0])
 if(!s.main)add('Remove main and spars',null,-70,0,-.71+h.extra,6.62)
 const bare=(s.main?0:26.55)+(s.stay?0:10.12)
 if(bare>0)add('Removed cloth estimate',null,-25.288*bare/36.67,0,h.CE,6.22)
 const dry=h.dryKg+items.reduce((n,q)=>n+q[0],0)
 const extraWater=s.reserveLoad?240:0
 const mainL=Math.min(600,s.feed+extraWater), pairedL=s.feed+extraWater-mainL
 const spareCoal=s.carry==='sack'?20:0,spareWater=s.carry==='water'?60:0
 const supply=160+s.coal+s.feed+extraWater+spareCoal+spareWater
 items.push([160,.09,-3.55,1.79],[160,-.38,.43,.77],[s.coal,s.Wing?.04:-.11,1.275,.25+.335*s.coal/(s.Wing?180:120)],
    [mainL,0,-1.13,-.445+mainL/(4000*.53*1.23)],[pairedL,0,3.40,-.56])
 if(s.carry!=='none')items.push([spareCoal?20.6:68,-.235,-5.665,1.24])
 let cargo=0
 for(const [kg,x,z,y] of sheet.cargo[s.cargo]||[]){
   cargo+=kg;items.push([kg,x,y+h.extra,z])
 }
 const result=surveyEstimate(h,items)
 const payload=Math.max(0,Math.min(3000,cargo+extraWater+spareCoal+spareWater))
 const leg=machinery(s,h,payload)
 const usableFuel=Math.max(0,s.coal+spareCoal-leg.warmKg)
 const water=s.feed+extraWater+spareWater
 const endurance=Math.min(usableFuel/leg.kgPerKm,water/leg.litresPerKm)
 const total=charges.reduce((n,a)=>n+(a[1]||0),0)
 return {charges,total,h,result,supply,cargo,dry,space,leg,endurance,water,usableFuel,extraWater,spareCoal,spareWater}
}
function numbers(message=''){
 const s=state,q=data(),h=q.h,r=q.result,z=q.leg
 el('plate').classList.toggle('detail',!s.compare&&viewpoint!=='Overview'&&viewpoint!=='Profile')
 bill=q
 const card=(label,value,unit,low=false)=>'<div class="metric" data-low="'+low+'"><label>'+label+'</label><strong>'+value+'</strong><small>'+unit+'</small></div>'
 html('readings',[
  card('Loaded mass',fmt(r.mass),'kg'),card('Mean draught',fmt((r.bow+r.aft)/2,2),'m'),
  card('Trim',fmt(Math.abs(r.trim),2)+'°',r.trim<0?'aft':'fwd',Math.abs(r.trim)>2),
  card('Initial GM',fmt(r.GM,2),'m'),card('Screw cover',fmt(r.prop*1000),'mm',r.prop<.20),
  card('Added dry',fmt(q.dry-sheet.hulls.H0.dryKg),'kg'),card('Enclosed',fmt(q.space),'L'),
  card('Freight',fmt(q.cargo),'kg'),card('Bench speed',fmt(z.steadyKn,2),'kn'),
  card('Range estimate',fmt(q.endurance,1),'km')
 ].join(''))
 el('total').textContent=fmt(q.total)+(q.charges.some(c=>c[1]===null)?' +':'')
 if(el('rateNote'))el('rateNote').textContent=z.basis+' Air '+fmt(100*z.damper,1)+'%. About '+fmt(z.kgPerKm,2)+' kg coal and '+fmt(z.litresPerKm,1)+' L lost per integrated km. Range excludes the boiler charge.'
 let warnings=[]
 if(message)warnings.push(message)
 if(s.house==='W3')warnings.push('Check extended fittings. Check the berth and boarding route.')
 if(s.cargo==='G')warnings.push(s.carry!=='none'||s.reserveLoad?'Over routine freight allowance with extra supplies.':'At the routine freight limit before loose stores.')
 if(r.unsupported)warnings.push('Outside the linear estimate range.')
 if(s.Reserve)warnings.push('Reserve adds 240 L of capacity. Drain to 600 L before removal.')
 if(q.usableFuel===0||q.water===0)warnings.push('No planning allowance after cold start.')
 if(!s.main||!s.stay||s.paint!=='original')warnings.push('Paint and sail prices excluded.')
 if(!warnings.length)warnings.push('Calculated estimates. Open the quote for supplies, capacity and assumptions.')
 status(warnings.join(' '))
 el('profile').textContent=s.hull+'  /  '+s.house+'   ·   0.7.0.2'
 el('captionName').textContent=names[s.hull]
 el('dimension').textContent=fmt(h.loa,2)+' × 3.70 m   /   '+names[s.house]+' cabin'
}
function receipt(){
 const q=bill,s=state,r=q.result,z=q.leg
 const tbody=q.charges.map(([k,c,m])=>'<tr><td>'+k+'</td><td>'+fmt(m,1)+'</td><td>'+(c===null?'Quote':fmt(c))+'</td></tr>').join('')
 html('breakdown','<p>'+s.hull+' '+names[s.hull]+' • '+s.house+' '+names[s.house]+'. Common price units include installation. Admission, regional exchange and any part credit require an actual yard quote.</p>'+
 '<table><thead><tr><th>Change from 0.6.2.1</th><th>Added kg</th><th>Units</th></tr></thead><tbody>'+(tbody||'<tr><td>Original fittings</td><td>0</td><td>0</td></tr>')+'</tbody><tfoot><tr><td>Priced total</td><td>'+fmt(q.dry-sheet.hulls.H0.dryKg,1)+'</td><td>'+fmt(q.total)+'</td></tr></tfoot></table>'+
 line('Structure within dry weight',fmt(q.h.structureKg)+' kg')+line('Fitted dry weight',fmt(q.dry)+' kg')+
 line('Supplies including 160 kg boiler charge',fmt(q.supply)+' kg')+line('Crew', '160 kg')+
 line('Freight in original hold',fmt(q.cargo)+' kg')+line('Loaded mass including any container',fmt(r.mass,1)+' kg')+
 line('Stern / bow draught',fmt(r.aft,2)+' / '+fmt(r.bow,2)+' m')+line('Heel',fmt(Math.abs(r.heel),2)+'° '+(r.heel<0?'port':'starboard'))+
 line('Lowest deck edge',fmt(r.freeboard,2)+' m')+line('Enclosed storage',fmt(q.space,1)+' L')+
 line('Routine / sheltered planning ceiling','2,000 / 3,000 kg')+
 line('Bunker / loose coal',fullCoal()+' / '+q.spareCoal+' kg')+
 line('Feed / reserve / cask','600 / '+(s.Reserve?240:0)+' / '+q.spareWater+' L')+
 line('Coal / reserve water carried',fmt(s.coal+q.spareCoal)+' kg / '+fmt(q.water)+' L')+
 line('Cold-start allowance',fmt(z.warmKg,2)+' kg')+line('Fuel / water losses per km',fmt(z.kgPerKm,2)+' kg / '+fmt(z.litresPerKm,2)+' L')+
 line('Bench speed / range',fmt(z.steadyKn,2)+' kn / '+fmt(q.endurance,1)+' km')+
 '<p>Work order <strong>'+orderCode(s)+'</strong></p><p>Post this code with your inspection notes. Each line is the base price plus labour. Paint, rigging, local fees and salvage credit require a yard quote.</p>'+
 '<p>Freight limits include loose supplies. Enclosed litres measure openings and clear box space. Actual packing and retrieval can reduce capacity.</p>'+
 '<p>Still-water geometry uses a linear approximation. Bench estimates interpolate between 0, 2 and 3 t on the selected hull. Allow for weather and handling. Range uses integrated kilometres, the smaller fuel or water budget and manual transfer of any loose stocks. No boiler drawdown is credited.</p>')
 el('receipt').showModal()
}
function redraw(restore=false,focus=null,keep=true,reason=''){
 const s=state
 reason=constraints()||reason
 renderOptions(keep);numbers(reason)
 html('views',['Overview','Profile','Cabin','Machinery','Hold'].map(k=>'<button data-camera="'+k+'" aria-pressed="'+(viewpoint===k)+'">'+(k==='Machinery'?'Plant':k)+'</button>').join(''))
 const layers={roof:'Roof off',hatches:'Hatch open',cut:'Deck off',ghost:'Clear hull',isolate:'Isolate plant',person:'1.75 m figure',night:'Night'}
 html('display',Object.entries(layers).map(([k,label])=>'<button data-layer="'+k+'" aria-pressed="'+s[k]+'">'+label+'</button>').join(''))
 el('compare').setAttribute('aria-pressed',s.compare)
 el('compare').textContent=s.compare?'Return to model':'Compare lengths'
 for(const id of ['views','display','zoom','caption'])el(id).hidden=s.compare
 el('quarters').hidden=!s.compare
 el('hints').textContent=s.compare?'Same scale across all three drawings. Estimates follow the outlined hull.':'Drag to orbit   /   Right drag to pan   /   Scroll to zoom'
 if(s.compare)html('quarters',hullIds.map(id=>'<div class="'+(s.hull===id?'selected':'')+'"><b>'+id+'   /   '+fmt(sheet.hulls[id].loa,2)+' m</b><p>'+names[id]+'</p></div>').join(''))
 office.update({...s},viewpoint,restore).then(()=>{
   if(focus==='joinery')office.inspect(state.furniture)
   else if(focus)office.focusKit(focus)
 }).catch(e=>{el('status').hidden=false;el('status').textContent='Drawing unavailable. '+e.message;console.error(e)})
}
function camera(mode){
 state.compare=false;state.isolate=false
 viewpoint=mode
 if(mode==='Cabin')state.roof=true
 if(mode==='Hold')state.hatches=true
 if(mode==='Machinery')state.roof=true
 if(mode==='Overview'||mode==='Profile')Object.assign(state,{roof:false,cut:false,ghost:false,hatches:false})
 redraw(true)
}
function toggleView(id){
 state[id]=!state[id]
 if(id==='isolate'){viewpoint=state[id]?'Machinery':'Overview';state.compare=false}
 if(id==='cut'&&state.cut)state.hatches=true
 if(id!=='isolate'&&id!=='night'&&state.isolate){state.isolate=false;viewpoint='Overview'}
 if(state.cut&&id==='hatches'&&!state.hatches)state.cut=false
 redraw(id==='isolate')
}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 const {area,value,camera:mode,layer,tab,play,inspect}=b.dataset
 if(tab){section=tab;renderOptions(false);numbers();return}
 if(area){
   const why=conflicts({...state,[area]:value});if(why){status(why);return}
   state[area]=value
   if(['hull','house','paint'].includes(area)&&state.isolate){state.isolate=false;viewpoint='Overview'}
   redraw(area==='hull'||viewpoint==='Overview'&&area==='house');return}
 if(mode){camera(mode);return}
 if(layer){toggleView(layer);return}
 if(play){if(activeAudio)activeAudio.pause();activeAudio=new Audio('./'+play+'.wav');activeAudio.volume=.62;activeAudio.play().catch(err=>status(err.message));return}
 if(inspect){
   state.compare=false;state.isolate=inspect!=='joinery'&&inspect!=='Rig'
   if(inspect==='joinery')state.roof=true
   viewpoint=inspect==='joinery'?'Cabin':inspect==='Rig'?'Overview':'Machinery'
   redraw(false,inspect);return
 }
 if(b.id==='fill'){state.coal=fullCoal();state.feed=600;redraw();return}
 if(b.id==='quote'){receipt();return}
 if(b.id==='closeReceipt'){el('receipt').close();return}
 if(b.id==='reset'){if(activeAudio)activeAudio.pause();state=stock();viewpoint='Overview';section='Hull';redraw(true,null,false);return}
 if(b.id==='compare'){state.compare=!state.compare;viewpoint='Overview';Object.assign(state,{roof:false,isolate:false,cut:false,hatches:false,ghost:false});redraw(true)}
})
document.addEventListener('input',e=>{
 const k=e.target.dataset.input
 if(!k)return
 state[k]=Number(e.target.value)
 if(k==='rudder')office.update?office.update(state):redraw()
 el(k+'Out').textContent=state[k]+' '+e.target.dataset.unit
 numbers()
})
document.addEventListener('change',e=>{
 const k=e.target.dataset.change
 if(!k)return
 const candidate=e.target.type==='checkbox'?e.target.checked:e.target.value
 const why=conflicts({...state,[k]:candidate})
 if(why){renderOptions();status(why);return}
 state[k]=candidate
 if(k.startsWith('fit_')&&state[k]&&individual.includes(k.slice(4))){
   const a=sheet.joinery.find(t=>sheet.prices[k.slice(4)].runtime.includes(t.key)&&!t.rail)
   if(a){state.furniture=a.key;state.open=false}
 }
 if(state.pantry&&state.open&&state.furniture==='logbox'){
   if(k==='pantry')state.open=false
   else state.pantry=false
 }
 if(k==='furniture')state.open=false
 if(['hatches','inside','outside','canopy','main','stay'].includes(k)&&state.isolate){
   state.isolate=false;viewpoint='Overview';office.fit()
 }
 if(k==='inside'||k==='outside')state.open=false
 if(k==='cargo'&&state.cargo!=='none'){viewpoint='Hold';state.compare=false;state.isolate=false;state.hatches=true}
 if(k==='open'){state.compare=false;state.isolate=false;state.roof=true;viewpoint='Cabin'}
 if(k==='condenser'&&state.condenser)state.duty='recovery'
 if(k==='inside'&&state.inside)state.furniture='logbox'
 if(k==='outside'&&state.outside)state.furniture='salvage'
 if(k==='pantry'||k==='chart'){state.compare=false;state.isolate=false;state.roof=true;viewpoint='Cabin';redraw(false,k);return}
 redraw(k==='cargo',k==='open'?'joinery':null)
})
window.addEventListener('error',event=>{el('status').hidden=false;el('status').textContent='Drawing error. '+event.message})
redraw(true)
