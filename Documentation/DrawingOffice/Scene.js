'use strict'
const T=THREE, sheet=window.DrawingOffice, el=id=>document.getElementById(id)
const hullIds=['H0','H1','H2']
const office=(()=>{
 const holder=el('stage'),cache=new Map(),model=new T.Group(),scene=new T.Scene()
 const V=(x,y,z)=>new T.Vector3(x,z,-y)
 const camera=new T.PerspectiveCamera(32,1,.013,160),plate=new T.OrthographicCamera(-12,12,8,-8,.1,150)
 const renderer=new T.WebGLRenderer({antialias:true,alpha:true,powerPreference:'high-performance'})
 renderer.outputEncoding=T.sRGBEncoding
 renderer.setPixelRatio(Math.min(1.6,window.devicePixelRatio))
 const canvas=renderer.domElement
 holder.append(canvas)
 const control=new T.OrbitControls(camera,canvas)
 control.minDistance=.14;control.maxDistance=70;control.screenSpacePanning=true
 control.zoomSpeed=1.05
 const sky=new T.HemisphereLight(0xfff9eb,0xd3e4e2,.92)
 const key=new T.DirectionalLight(0xffecd3,.99);key.position.set(6,8,-4)
 const bounce=new T.DirectionalLight(0xd3e8fd,.53);bounce.position.set(-6,3,5)
 const rim=new T.DirectionalLight(0xffe8bf,.3);rim.position.set(-1,5,6)
 const windowLight=new T.PointLight(0xffba62,0,5)
 windowLight.position.copy(V(-.32,-3.96,2.68))
 const engineLight=new T.PointLight(0xff9b51,0,3.5)
 engineLight.position.copy(V(.42,.22,1.27))
 scene.add(model,sky,key,bounce,rim,windowLight,engineLight)
 const pad=document.createElement('canvas');pad.width=pad.height=256
 const pen=pad.getContext('2d'),fade=pen.createRadialGradient(128,128,0,128,128,128)
 fade.addColorStop(0,'rgba(36,64,75,.33)');fade.addColorStop(.54,'rgba(42,74,84,.18)');fade.addColorStop(1,'rgba(42,74,84,0)')
 pen.fillStyle=fade;pen.fillRect(0,0,256,256)
 const shadow=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:new T.CanvasTexture(pad),depthWrite:false,transparent:true,side:T.DoubleSide}))
 shadow.rotation.x=-Math.PI/2;scene.add(shadow)
 let frame=0,s,view='Overview',revision=0,comparison=[],busy=0
 const paint={original:0,green:0x308967,blue:0x2d628b,oxblood:0x964338}
 const chip=hex=>new T.Color(hex).convertSRGBToLinear()
 const tint=(m,a,b,c)=>{m.color.copy(chip(a)).multiplyScalar(c);m.emissive.copy(chip(b))}
 function redraw(){if(!frame)frame=requestAnimationFrame(draw)}
 control.addEventListener('change',redraw)
 function draw(){
  frame=0
  const w=holder.clientWidth,h=holder.clientHeight
  if(!w||!h)return
  if(comparison.length===hullIds.length&&s.compare){
    model.visible=shadow.visible=false
    renderer.setScissorTest(true)
    const half=w,height=h/hullIds.length,aspect=half/height,span=Math.max(7.75,10.4/aspect)
    Object.assign(plate,{left:-span*aspect,right:span*aspect,top:span,bottom:-span})
    plate.updateProjectionMatrix()
    comparison.forEach((q,i)=>{
      const L=sheet.hulls[hullIds[i]].extra,cy=5.33
      q.visible=true
      plate.position.set(27,cy,-L/2);plate.lookAt(0,cy,-L/2)
      renderer.setViewport(0,(hullIds.length-i-1)*height,half,height)
      renderer.setScissor(0,(hullIds.length-i-1)*height,half,height)
      renderer.render(scene,plate);q.visible=false
    })
    renderer.setScissorTest(false)
  }else{
    camera.near=Math.max(.005,camera.position.distanceTo(control.target)/180)
    camera.updateProjectionMatrix()
    model.visible=true
    shadow.visible=view==='Overview'&&!s?.isolate
    renderer.setViewport(0,0,w,h)
    renderer.render(scene,camera)
  }
 }
 function fit(){
    if(!s)return
    const {extra:L}=sheet.hulls[s.hull]
    const width=camera.aspect
    let from,at
    const orbit=(axis,target,distance)=>{
      at=target;from=axis.normalize().multiplyScalar(distance).add(at)
    }
    if(view==='Cabin'){from=V(.39,-2.59,2.41);at=V(-.35,-4.32,1.73)}
    else if(view==='Hold')orbit(V(.32,.07,1),V(0,3.34+L*.72,.32),Math.max(6.6+L*.75,5.1/width))
    else if(view==='Machinery')orbit(V(1,.52,.38),V(-.1,-.51,1.32),Math.max(9.9,8.6/width))
    else if(view==='Profile')orbit(V(1,0,0),V(0,L*.5,4.59),Math.max(28.2,(30+L*2)/width))
    else orbit(V(.96,.62,.44),V(0,L*.5,3.93),Math.max(27.15+L*.52,(27+1.86*L)/width,holder.clientWidth<510?42:0))
    camera.position.copy(from);control.target.copy(at);control.update();redraw()
 }
 function moveTo(target,shift){control.target.copy(target);camera.position.copy(target).add(shift);control.update();redraw()}
 function inspect(key){
    const entry=sheet.joinery.find(a=>a.key===key)
    if(!entry)return
    const v=entry.clear,p=new T.Vector3((v[0]+v[3])/2000,(v[1]+v[4])/2000,-(v[2]+v[5])/2000)
    let shift=V(.75,.42,.75)
    if(key==='logbox'||key==='deskcase')shift=V(-1.09,.52,.53)
    if(key==='settle')shift=V(-.42,.54,.81)
    if(key==='salvage')shift=V(.34,-1.42,1.28)
    if(key==='sounding')shift=V(.86,.32,1.27)
    moveTo(p,shift)
 }
 function focusKit(id){
    const L=sheet.hulls[s.hull].extra
    if(id==='chart')moveTo(V(.15,-4.38,1.63),V(-.53,.83,1.88))
    if(id==='pantry')moveTo(V(-.186,-4.916,1.29),V(.07,1.72,1))
    if(id==='Cap')moveTo(V(-.38,.43,3.60),V(-.89,.31,.43))
    if(id==='Twin')moveTo(V(-.64,.18,2.63),V(-.26,-1.14,.25))
    if(id==='Jacket')moveTo(V(-.71,.41,1.1),V(-1.43,.2,.33))
    if(id==='Reserve')moveTo(V(0,3.40,-.52),V(1.36,.74,3.25))
    if(id==='condenser')moveTo(V(.42,-1.09,.38),V(1.82,-1,.75))
    if(id==='Wing')moveTo(V(.32,1.25,.62),V(1.51,.9,.84))
    if(id==='Screw')moveTo(V(0,-5.84,-.6),V(1.55,-.10,-.22))
    if(id==='Rig')moveTo(V(0,1.86+L,6.5),V(13.6,-1.5,1.6))
 }
 function resize(){
    const w=holder.clientWidth,h=holder.clientHeight
    if(!w||!h)return
    renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()
    redraw()
 }
 new ResizeObserver(resize).observe(holder)
 resize()
 function material(type){
    const m=new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,
      roughness:type==='metal'?.43:.79,metalness:type==='metal'?.25:0,
      transparent:type==='glass',opacity:type==='glass'?.23:1,depthWrite:type!=='glass'})
    return m
 }
 async function unpack(blob){
    const bits=Uint8Array.from(atob(blob.model),c=>c.charCodeAt(0))
    const stream=new Blob([bits]).stream().pipeThrough(new DecompressionStream('gzip'))
    const bytes=await new Response(stream).arrayBuffer()
    let at=0
    const result=[]
    const table=Array.from({length:256},(_,n)=>Math.pow(n/255,2.20))
    for(const [layer,type,hue,hide,count,tris] of blob.blocks){
      const vertices=new Int16Array(bytes.slice(at,at+count*6));at+=count*6
      const colour=new Uint8Array(bytes,at,count*3);at+=count*3
      const indices=new Uint32Array(bytes.slice(at,at+tris*12));at+=tris*12
      const mesh=new T.BufferGeometry()
      mesh.setAttribute('position',new T.BufferAttribute(Float32Array.from(vertices,v=>v/2500),3))
      mesh.setAttribute('color',new T.BufferAttribute(Float32Array.from(colour,n=>table[n]),3))
      mesh.setIndex(new T.BufferAttribute(indices,1));mesh.computeVertexNormals()
      mesh.computeBoundingSphere()
      result.push({mesh,layer,type,hue,hide})
    }
    if(bytes.byteLength!==at)throw Error('Unexpected mesh size')
    return result
 }
 function template(id){
    if(!cache.has(id))cache.set(id,unpack(window[id+'Stream']||window.KitStreams[id]))
    return cache.get(id)
 }
 function release(group){
    const items=new Set()
    group.traverse(o=>{if(o.material)items.add(o.material);if(o.geometry&&o.userData.temporary)o.geometry.dispose()})
    items.forEach(m=>m.dispose());group.clear()
 }
 const unit=new T.BoxGeometry(1,1,1)
 const preset={}
 function board(group,loc,dim,hex,brass=false){
   const key=String(hex)+brass
   if(!preset[key])preset[key]=new T.MeshStandardMaterial({color:chip(hex),metalness:brass?.25:0,roughness:brass?.46:.82})
   const part=new T.Mesh(unit,preset[key]);part.position.copy(loc);part.scale.copy(dim)
   group.add(part);return part
 }
 function loose(group,fitting,kind){
   const base=new T.Group()
   const v=fitting.clear
   base.position.set((v[0]+v[3])*.0005,v[1]*.001,-(v[2]+v[5])*.0005)
   group.add(base)
   const lathe=(points,colour)=>{
      const geo=new T.LatheGeometry(points.map(([r,h])=>new T.Vector2(r,h)),20)
      const obj=new T.Mesh(geo,new T.MeshStandardMaterial({color:chip(colour),side:T.DoubleSide,roughness:.85}))
      obj.userData.temporary=true;base.add(obj)
   }
   if(kind==='water'){
      lathe([[0,.004],[.18,.004],[.208,.232],[.18,.5],[0,.5]],0x97562c)
      for(const [r,z] of [[.19,.046],[.209,.213],[.191,.427]])lathe([[r,z],[r+.002,z+.024]],0x413831)
      lathe([[.04,.504],[.034,.526],[0,.526]],0xcd9b58)
   }else{
      lathe([[0,.006],[.167,.006],[.190,.078],[.178,.269],[.047,.391],[.093,.443],[0,.443]],0xc29e66)
      lathe([[.069,.375],[.065,.401]],0x4c3422)
   }
 }
 function joinery(group,hull,s){
   for(const a of sheet.joinery){
     if(!fitted(a,s,hull))continue
     if(a.key==='fuelstay'&&s.carry!=='none')loose(group,a,s.carry)
     const pivot=new T.Group(),move=a.pivot||[0,0,0]
     const home=new T.Vector3(move[0]/1000,move[1]/1000,-move[2]/1000)
     group.add(pivot);pivot.position.copy(home)
     if(s.open&&a.key===s.furniture){
       pivot.position.add(new T.Vector3(a.travel[0]/1000,a.travel[1]/1000,-a.travel[2]/1000))
       const q=Math.PI/180;pivot.rotation.set(-a.angle[0]*q,-a.angle[1]*q,a.angle[2]*q)
     }
     for(const p of a.parts){
        let [x0,y0,z0,x1,y1,z1]=p.bounds
        const where=new T.Vector3((x0+x1)/2000,(y0+y1)/2000,-(z0+z1)/2000)
        const size=new T.Vector3((x1-x0)/1000,(y1-y0)/1000,(z1-z0)/1000)
        if(p.moving)where.sub(home)
        const colour=parseInt(sheet.colors[p.finish]||'985C38',16)
        board(p.moving?pivot:group,where,size,colour,p.finish==='Brass')
     }
   }
 }
 function freight(group,L,s){
    for(const [mass,x,z,sx,w,h,d] of sheet.cargo[s.cargo]||[]){
      const y=sx+L
      const box=new T.Group();box.position.copy(V(x,y,z));group.add(box)
      const base=mass===400?0x92522a:mass>=100?0xae7748:0xbd9561
      board(box,V(0,0,0),V(w-.025,d-.025,h-.026),base)
      for(const side of [-1,1]){
        for(const edge of [-1,1]){
          board(box,V(side*(w/2-.025),edge*(d/2-.025),0),V(.049,.049,h-.004),0x735035)
          board(box,V(0,edge*(d/2-.028),side*(h/2-.025)),V(w-.006,.05,.047),0x805633)
        }
        board(box,V(0,side*.31*d,0),V(w-.004,.031,h-.004),0x4b4032)
      }
      board(box,V(.13*w,0,h*.5-.01),V(w*.23,.19,.008),0xd9be8c)
    }
 }
 function figure(group){
   const base=new T.Group();base.position.copy(V(1.10,-.82,.785));group.add(base)
   const body=(p,q,r,t,color)=>{
     const a=new T.Vector3(...p),b=new T.Vector3(...q)
     const geo=new T.CylinderGeometry(t,r,b.distanceTo(a),16)
     const o=new T.Mesh(geo,new T.MeshStandardMaterial({color:chip(color)}))
     o.position.lerpVectors(a,b,.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),b.sub(a).normalize())
     o.userData.temporary=true;base.add(o)
   }
   const head=new T.Mesh(new T.SphereGeometry(.111,16,14),new T.MeshStandardMaterial({color:chip(0xd4aa84)}))
   head.position.set(0,1.637,0);head.scale.set(.89,1.16,.99);head.userData.temporary=true;base.add(head)
   body([0,1.69,0],[0,1.755,0],.117,.119,0x1f3f55)
   body([0,.87,0],[0,1.38,0],.16,.2,0x204151)
   body([0,1.38,0],[0,1.485,0],.2,.092,0xdcceae)
   body([0,1.46,0],[0,1.56,0],.069,.056,0xc6916c)
   for(const d of [-1,1]){
     body([d*.118,.075,d*.066],[d*.094,.95,0],.075,.093,0x243746)
     body([d*.193,1.38,0],[d*.251,1.12,.042],.069,.056,0x204151)
     body([d*.251,1.12,.042],[d*.258,.9,-.042],.055,.039,0x204151)
     body([d*.258,.9,-.042],[d*.252,.80,-.089],.044,.03,0xc6916c)
     board(base,new T.Vector3(d*.118,.055,d*.066-.05),new T.Vector3(.142,.11,.25),0x312724)
   }
 }
 function assemble(dest,id,s){
   const h=sheet.hulls[id],layers=[id,s.house,...['Jacket','Cap','Twin','Reserve','Wing','condenser'].filter(k=>s[k]&&(k!=='Reserve'||h.extra>=3))]
   if(s.fit_crest)layers.push('Badge')
   if(s.prop!=='stock')layers.push(s.prop==='eco'?'Cruise':'Tow')
   if(s.house==='W0')layers.splice(1,1)
   return Promise.all(layers.map(template)).then(parts=>{
    const materials=new Map()
    for(const p of parts.flat()){
      const {layer:l,type:t,hue:u,hide:hidden}=p
      if(l==='Screw'&&s.prop!=='stock')continue
      if(u==='bench'&&(has('settle',s)||s.fit_plain)||u==='back'&&s.fit_plain||u==='cushion'&&has('bunk',s)||u==='plainsole'&&has('sole',s))continue
      if(hidden.includes(s.house[1]))continue
      if(view==='Hold'&&!s.preview&&!s.compare&&(l==='Main'||l==='Jib'))continue
      if(s.isolate&&!['Boiler','Engine','Drive','Screw','Cruise','Tow','Rudder','Signal','Stores','Steam','Helm','Jacket','Cap','Twin','Reserve','Wing','condenser'].includes(l))continue
      if((s.roof&&['Roof','Canopy'].includes(l))||(s.cut&&['Deck','Boards','Rails','Roof','Canopy','RoofPosts'].includes(l))||(s.hatches&&l==='Boards'))continue
      if((s.canopy==='open'&&['Canopy','RoofPosts'].includes(l))||(!s.derrick&&l==='Derrick'))continue
      if((l==='Jib'&&!s.stay)||(l==='Main'&&!s.main))continue
      if(s.compare&&l==='Reserve'&&h.extra<3)continue
      const translucent=s.ghost&&(l==='Shell'||l==='Frames'||l==='Hold')
      let painted=(u==='hull'||u==='rail')&&s.paint!=='original'
      const canvas=u==='cover'&&s.canopy==='canvas'
      const mk=t+translucent+painted+u+canvas
      if(!materials.has(mk)){
        const m=material(t)
        if(painted||canvas){
          m.vertexColors=false
          m.color.copy(chip(canvas?0xe1cca4:paint[s.paint])).multiplyScalar(u==='rail'?.74:1)
        }
        if(s.fit_caprail&&['walnut','brasscap'].includes(u)){
          m.vertexColors=false;m.color.copy(chip(u==='walnut'?0x512a19:0xd4a454))
        }
        if(t==='lamp'){m.emissive.copy(chip(0xffc070));m.emissiveIntensity=s.night?1.8:.16}
        if(translucent){m.transparent=true;m.depthWrite=false;m.opacity=l==='Shell'?.14:.25}
        materials.set(mk,m)
      }
      const mesh=new T.Mesh(p.mesh,materials.get(mk));mesh.name=l
      if(u==='buoy'&&has('chest',s)){mesh.rotation.y=-Math.PI/2;mesh.position.copy(V(3.95,-5.459,-0.09))}
      if(l==='Rudder'&&s.rudder!==30){
        const q=V(0,-6.24,-.535);mesh.rotation.y=(s.rudder-30)*Math.PI/180
        mesh.position.copy(q).sub(q.clone().applyEuler(mesh.rotation))
      }
      if(u==='bunk'&&has('bunk',s)){
        p.mesh.computeBoundingBox();const bb=p.mesh.boundingBox
        mesh.scale.z=Math.min(1,(4.694-bb.min.z)/(bb.max.z-bb.min.z))
        mesh.position.z=bb.min.z*(1-mesh.scale.z)
      }
      if(l==='Chart'&&s.chart||l.startsWith('Pantry')&&s.pantry){
         const sign=l==='Pantry0'?-1:1
         const centre=l==='Chart'?V(.607,-4.425,1.705):V(-.188+sign*.354,-4.861,1.207)
         if(l==='Chart')mesh.rotation.z=Math.PI*.5
         else mesh.rotation.y=-sign*85*Math.PI/180
         mesh.position.copy(centre).sub(centre.clone().applyQuaternion(mesh.quaternion))
      }
      dest.add(mesh)
    }
    if(!s.isolate){
      joinery(dest,h,s)
      freight(dest,h.extra,s)
      if(s.person)figure(dest)
    }
   })
 }
 async function update(state,requested,restore=false){
   const stamp=++revision;s=state
   if(requested)view=requested
   control.enabled=!s.compare
   const L=sheet.hulls[s.hull].extra
   el('plate').classList.toggle('night',s.night)
   sky.intensity=s.night?.26:.78;key.intensity=s.night?.21:.76
   rim.intensity=s.night?.15:.22;bounce.intensity=s.night?.26:.40
   windowLight.intensity=s.night?2.2:0;engineLight.intensity=s.night?.8:0
   shadow.position.copy(V(0,.5*L,-1.14));shadow.scale.set(7.8,20+L,1)
   const fresh=s.compare?hullIds:[s.hull],nodes=fresh.map(()=>new T.Group())
   await Promise.all(nodes.map((g,i)=>assemble(g,fresh[i],state)))
   if(stamp!==revision){nodes.forEach(release);return}
   release(model)
   comparison.forEach(g=>{release(g);scene.remove(g)});comparison=[]
   if(s.compare){comparison=nodes;comparison.forEach(g=>{g.visible=false;scene.add(g)})}
   else model.add(nodes[0])
   if(restore)fit()
   el('status').hidden=true
   redraw()
 }
 function zoom(amount){
   if(s.compare)return
   camera.position.sub(control.target).multiplyScalar(amount).add(control.target);control.update();redraw()
 }
 el('near').onclick=()=>zoom(.8);el('far').onclick=()=>zoom(1.25);el('fit').onclick=fit
 async function preview(selection){
   const temporary=new T.Group(),u={...selection,isolate:false,compare:false,ghost:false,roof:false,cut:false,hatches:false,preview:true}
   await assemble(temporary,u.hull,u)
   const L=sheet.hulls[u.hull].extra,target=new T.Scene()
   const lights=[sky,key,bounce,rim].map((a,i)=>{const c=a.clone();c.intensity=u.night?[.26,.21,.26,.15][i]:[.78,.76,.4,.22][i];return c})
   if(u.night){
     const q=windowLight.clone();q.intensity=2.2;lights.push(q)
     const r=engineLight.clone();r.intensity=.8;lights.push(r)
   }
   target.add(temporary,...lights)
   const cam=new T.OrthographicCamera(-10.8,10.8,7.2,-7.2,.1,150)
   cam.position.set(28,7.5,-L/2-4)
   cam.lookAt(0,4.6,-L/2)
   renderer.setSize(660,440,false)
   renderer.setScissorTest(false)
   renderer.setViewport(0,0,660,440)
   renderer.render(target,cam)
   const image=canvas.toDataURL('image/png')
   release(temporary);resize()
   return image
 }
 return {update,inspect,focusKit,fit,redraw,preview}
})()
