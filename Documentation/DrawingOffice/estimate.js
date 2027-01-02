/* Offline 0.7-A screening, SI units. Add [kg, starboard, forward, up] to standard lightship.
 * Positive roll is starboard down. Positive trim is bow down.
 * Use the 52 equilibrium cases for signed-off comparisons, not this linear approximation. */
function surveyEstimate(hull, items = []) {
  let mass = hull.dryKg
  const moment = hull.cg.map(v => v * mass)
  for (const row of items) {
    if (row.length !== 4 || !row.every(Number.isFinite)) throw new Error("Invalid load")
    mass += row[0]
    for (let j=0; j<3; j++) moment[j] += row[0]*row[1+j]
  }
  const [x,y,z] = moment.map(m => m/mass)
  const curve = hull.curve
  const i = curve.findIndex(r => r[0] >= mass)
  if (i < 1) return {mass,x,y,z,unsupported:true}
  const start = curve[i-1], finish = curve[i]
  const u = (mass-start[0])/(finish[0]-start[0])
  const [,level,Aw,LCB,LCF,KM,KML] = start.map((n,j) => n+u*(finish[j]-n))
  const GM = KM-z-1.05, GML = KML-z-1.05
  if (!(GM>0 && GML>0)) return {mass,x,y,z,GM,GML,unsupported:true}
  const a = x/GM, b = (y-LCB)/GML
  const h = level-b*LCF, k = Math.sqrt(1+a*a+b*b)
  const heel = Math.atan(a)*180/Math.PI, trim = Math.atan(b)*180/Math.PI
  const prop = (h+.625-5.84*b)/k-.29*Math.sqrt(1-Math.pow((.09-4.14*b)/Math.hypot(.09,4.14)/k,2))
  const freeboard = Math.min(...hull.edge.map(([s,w,t])=>(t-h-b*s-Math.abs(a)*w)/k))
  const knot = 1852/3600, drag = v => mass*hull.drag*(2+v*v)*v
  let lo=0,hi=12
  for(let j=0;j<35;j++){
    const v=(lo+hi)/2
    if (drag(v)<940) lo=v
    else hi=v
  }
  let v=4*knot, stop=0
  for (let j=0;j<1200 && v>0;j++){
    const next=Math.max(0,v-.1*(drag(v)+(j>=30?1750:0))/mass)
    stop+=.05*(v+next)
    v=next
  }
  return {mass,x,y,z,Aw,GM,GML,heel,trim,draft:h+1.05,bow:(h+1.05+(6.3+hull.extra)*b)/k,
    aft:(h+1.05-6.3*b)/k,prop,freeboard,knots:lo/knot,stop,power:drag(5*knot)*5*knot/1000,
    unsupported:Math.abs(heel)>8 || Math.abs(trim)>3 || freeboard<=0 || prop<0}
}
if (typeof module !== "undefined" && module.exports) module.exports = surveyEstimate
