// §29.14. Integer endpoints are independent of the interpolated WebGL frame.
export const PRESETS = [
  "flat-cube-to-12arc-minimal-body-morph",
  "two-arc-cayley-rational-sphere-cascade",
  "octant-loop-90deg-vector-holonomy",
  "spinor-quat-minus64-plus4096-double-cover",
  "punctured-chair7-throat42-3plus9-split"
];
const [morph, cascade, vector, spin, chair] = PRESETS;
const indices = n => Array.from({length:n}, (_,i) => i);
const axes = indices(3);
const [X,Y,Z] = axes.map(i => axes.map(j => Number(i === j)));
const basis = [X,Y,Z];
const add = (a,b) => a.map((x,i) => x+b[i]);
const mul = (a,k) => a.map(x => x*k);
const dot = (a,b) => a.reduce((s,x,i) => s+x*b[i],0);
const cross = (a,b) => axes.map(i => a[(i+1)%3]*b[(i+2)%3]-a[(i+2)%3]*b[(i+1)%3]);
const signs = indices(8).map(n => axes.map(i => n & (1<<i) ? 1 : -1));

export function skeleton(open) {
  const cells = signs.slice(0, open ? 7 : 8);
  const poles = basis.flatMap(p => [p,mul(p,-1)]);
  const edges = [];
  for (const [i,a] of poles.entries()) for (const b of poles.slice(i+1)) {
    if (dot(a,b) !== 0) continue;
    const incidence = cells.filter(c => dot(c,a) === 1 && dot(c,b) === 1).length;
    edges.push({a,b,incidence,parity:incidence % 2});
  }
  const rank = edges.reduce((sum,e) => sum + e.parity, 0);
  return {cells,poles,edges,rank,nullity:edges.length-rank,chi:poles.length-edges.length+cells.length};
}

export function cayley(u,v) {
  const a = BigInt(u), b = BigInt(v);
  const A = (1n-a*a)*(1n+b*b), B = 2n*a*(1n-b*b), C = 4n*a*b;
  const D = 2n*a*(1n+b*b), R = (1n+a*a)*(1n+b*b);
  return {tuple:[A,B,C,D,R], meridian:A*A+D*D, slice:B*B+C*C, sphere:A*A+B*B+C*C};
}

// On a quarter turn, Rodrigues' formula reduces to two integer terms.
const turn = (p,k) => add(cross(k,p),mul(k,dot(k,p)));
const normals = [Z,X,Y];
export function transport(n) {
  let w = Y;
  for (let i=0; i<n; ++i) for (const k of normals) w = turn(w,k);
  return {w:w.map(x => x+0),inner:dot(Y,w),outer:cross(Y,w).map(x => x+0),angle:90*n};
}

function product([a,...u],[b,...v]) {
  return [a*b-dot(u,v), ...add(add(mul(u,b),mul(v,a)),cross(u,v))];
}
const identity = [1,0,0,0];
const q = normals.reduce((r,k) => product([1,...k],r),identity);
export function spinor(n) {
  let loop = identity, circle = identity;
  for (let i=0; i<n; ++i) {
    loop = product(q,loop);
    circle = product([1,...Z],circle);
  }
  return {q,norm2:dot(q,q),loop,circle};
}

const pi = Math.PI, half = pi/2, O = [0,0,0];
const mix = (a,b,t) => add(mul(a,1-t),mul(b,t));
const unit = p => mul(p,1/Math.hypot(...p));
const curve = (f,count=40) => indices(count+1).map(i => f(i/count));
const arc = (a,b,t) => add(mul(a,Math.cos(half*t)),mul(b,Math.sin(half*t)));
const bounded = x => Math.min(1,Math.max(0,x));
const shell = skeleton(false), cavity = skeleton(true);

const euler = (V,E,F) => ({V,E,F,chi:V-E+F});
const equation = ({V,E,F,chi}) => V+' − '+E+' + '+F+' = '+chi;
// The antipodal involution pairs every cell, including the arcs and octants.
const projective = euler(shell.poles.length/2,shell.edges.length/2,shell.cells.length/2);

export function kleinGrid() {
  // Label vertices row by row. The last row meets the first in reverse order.
  const vertex = (u,v) => v===4 ? (4-u)%4 : 4*v+u%4;
  const vertices=new Set(), edges=new Set(), faces=[];
  for (const v of indices(4)) for (const u of indices(4)) {
    const face=[vertex(u,v),vertex(u+1,v),vertex(u+1,v+1),vertex(u,v+1)];
    faces.push(face);
    face.forEach((a,i) => {
      const b=face[(i+1)%4];
      vertices.add(a);
      edges.add(Math.min(a,b)+'/'+Math.max(a,b));
    });
  }
  return {faces,...euler(vertices.size,edges.size,faces.length)};
}
const klein=kleinGrid();

// Coefficients of x²+y² in ascending powers of η, dropping η³ and above.
function circleJet() {
  const coefficients=[0,0,0];
  for (const p of [[1,0,-2],[0,2]]) {
    for (const [i,a] of p.entries()) for (const [j,b] of p.entries())
      if (i+j<coefficients.length) coefficients[i+j]+=a*b;
  }
  return coefficients;
}
const jet=circleJet();

// Follow the actual geodesics during each loop, retaining exact integer vertices.
export function frame(t) {
  const n = Math.floor(t), w = transport(n).w;
  const s = 3*(t-n), edge = Math.floor(s), f = s-edge;
  const k = normals[edge], start = normals.slice(0,edge).reduce(turn,w);
  const axis = mul(k,dot(start,k));
  const tangent = add(axis,arc(add(start,mul(axis,-1)),cross(k,start),f));
  return {point:arc(basis[edge],basis[(edge+1)%3],f),tangent};
}

// A cube edge is dual to the two face normals it joins on the sphere.
// The transition projects each interpolated direction onto the same radial shell.
function skin(p,lambda) {
  const flat = mul(p,1/Math.max(...p.map(Math.abs)));
  return mix(mul(flat,1/Math.sqrt(3)),unit(p),lambda);
}
export function boundary(a,b,t,lambda) {
  const edge = add(add(a,b),mul(cross(a,b),2*t-1));
  return skin(mix(edge,arc(a,b,t),lambda),lambda);
}

const experiments = {
  [morph]: {
    title:['极小圆弧体','Minimal circular-arc body'], view:[-2.23,0.49], still:1,
    note:['从立方体到球面，十二条边变成十二条四分之一圆弧。','Twelve straight edges become twelve quarter circles.'],
    legend:[['cy','骨架','Skeleton'],['am','选定弧','Selected arc']],
    model:['每条棱对应两个相邻面的法向。过渡示意它们怎样成为弧端点。','Each edge identifies two adjacent face normals. The morph turns those normals into the endpoints of an arc.']
  },
  [cascade]: {
    title:['两弧合成球面点','Two arcs, one point'], view:[2.08,0.83], still:1,
    note:['u 确定截面圆，v 确定圆上的弧和终点。','u fixes the slice circle. v selects the arc and endpoint on it.'],
    legend:[['cy','子午弧','Meridian'],['mg','截面弧','Slice'],['am','球面点','Point']],
    model:['图中以 R 为单位。琥珀点沿圆滑动，整数读数对应终点。','The drawing uses radius R as one unit. The amber point traces the two arcs to the integer endpoint.']
  },
  [vector]: {
    title:['八分体上的平行移动','Parallel transport'], view:[-2.32,0.53], still:1,
    note:['沿三条弧回到 +X，切向量从 +Y 转至 +Z。','One circuit returns to +X with the arrow turned from +Y to +Z.'],
    legend:[['cy','起始向量','Start'],['am','移动向量','Transport'],['mg','路径','Path']],
    model:['移动的箭头代表切向量。路程中没有施加绕局部法线的扭转。','The moving arrow represents a tangent vector transported without twisting about the local normal.']
  },
  [spin]: {
    title:['旋子的双覆盖','Spinor double cover'], view:[-2.18,0.35], still:4,
    note:['第四圈向量复位，旋子变号。第八圈两者都复位。','At four loops the vector returns with spinor sign −1. At eight both return.'],
    legend:[['vi','半角带','Half-angle'],['cy','向量','Vector'],['am','旋子','Spinor']],
    model:['紫带按每圈 45° 绕行。费米子相位的负号是对旋子变号的物理解读。','The violet ribbon advances 45° per loop. Reading the reversal as a fermion phase is a physical interpretation.']
  },
  [chair]: {
    title:['Chair7 · 喉口 42','Chair7 · throat 42'], view:[-2.35,0.6], still:1,
    note:['移去正八分体，三条弧露出，九条弧仍成对相消。','Remove the positive octant. Three arcs remain odd and nine cancel in pairs.'],
    legend:[['am','喉口','Collar'],['vi','成对弧','Paired'],['cy','子体','Child']],
    model:['把开口视作地址 42 的虫洞。子体沿用十二弧骨架。','The opening represents a wormhole at 42. Its child repeats the twelve-arc skeleton.']
  }
};

function draw(sc,state,P) {
  const {preset,t,u,v} = state;
  const size = Math.min(1.25,Math.max(0.75,sc.unit/192));
  const bead = (p,color,r=5) => sc.bead(p,{color,r:r*size});
  // A stroke must not hide its own centreline. Opaque faces still block picking.
  const tube = (key,points,color,r=0.012,glow=0.35) =>
    sc.tube(key,points,{color,r,glow,occlude:false});
  const arrow = (p,w,color,length) => sc.arrow(p,add(p,mul(w,length)),{color,width:4*size,headSize:15*size});
  const tag = (name,p,role='cy',offset=0) => {
    const [x,y] = sc.p(p);
    if (x>12 && x<sc.W-12 && y>48 && y<sc.H-34) {
      const dy=offset && y-offset<72 ? offset : -offset;
      sc.tag(name,p,name,'num backed c-'+role,{dy});
    }
  };
  const axisTags = () => basis.forEach((a,i) => {
    const [x,y]=sc.p(a);
    const angle=Math.atan2(y-sc.cy,x-sc.cx);
    const gap=preset===vector ? 36 : 16+8*size;
    const dx=gap*Math.cos(angle), dy=gap*Math.sin(angle);
    if (x+dx>12 && x+dx<sc.W-12 && y+dy>56 && y+dy<sc.H-38 && dot(a,sc.facing())>0)
      sc.tag('axis'+i,a,'+'+'XYZ'[i],'num backed c-cy',{dx,dy,occlude:false});
  });
  const grid = {every:5, color:P.cyan, alpha:0.14};
  // Six cube charts share a continuous radial map. The visual scale fits the cube's diagonal.
  if (preset === morph) {
    for (const [i,p] of shell.poles.entries()) {
      const j = Math.floor(i/2);
      const b = basis[(j+1)%3], c = cross(p,b);
      const point = (s,r) => skin(add(p,add(mul(b,2*s-1),mul(c,2*r-1))),t);
      sc.surface('face'+i,point,{nu:30,nv:30,grid,colors:[P.deep,P.blue,P.violet],
        value:(s,r) => 0.1+0.8*bounded((dot(point(s,r),unit([1,1,1]))+1)/2)*(i%2 ? 0.32 : 1)});
    }
    shell.edges.forEach(({a,b},i) => {
      const selected = i===0;
      tube('edge'+i,curve(f => boundary(a,b,f,t)),selected ? P.amber : P.cyan,selected ? 0.021 : 0.012);
    });
    const vertices = t===0 ? signs.map(p => unit(p)) : t===1 ? shell.poles :
      shell.edges.flatMap(({a,b}) => [boundary(a,b,0,t),boundary(a,b,1,t)]);
    for (const p of vertices) bead(p,P.ink,6);
    if (t===1) {
      axisTags();
      for (const a of basis) sc.ring(mul(a,1.008),{normal:a,r:12*size,color:P.cyan});
    }
    const {a,b}=shell.edges[0];
    return boundary(a,b,0.5,t);
  }

  if (preset === chair) {
    const body = t>=0.5 ? cavity : shell;
    body.cells.forEach(([x,y,z],i) => {
      const patch = (s,h) => {
        const a = (x*y*z>0 ? s : 1-s)*half;
        return [x*Math.cos(a)*Math.cos(h*half),y*Math.sin(a)*Math.cos(h*half),z*Math.sin(h*half)];
      };
      sc.surface('octant'+i,patch,{nu:24,nv:20,colors:[P.deep,P.purple],back:P.deep,
        value:(s,h) => 0.2+0.8*Math.sin(s*pi)*Math.sin(h*pi)});
    });
    body.edges.forEach(({a,b,parity},i) => {
      tube('seam'+i,curve(s => arc(a,b,s)),parity ? P.amber : P.violet,parity ? 0.026 : 0.014,parity ? 0.9 : 0.26);
    });
    for (const pole of body.poles) bead(pole,P.ink);
    if (body===cavity) {
      const k = unit([1,1,1]), center = mul(k,0.30), r = 0.36;
      const child = p => add(center,mul(p,r));
      sc.glass('core',center,r,{color:P.cyan,alpha:0.19});
      shell.edges.forEach(({a,b},i) => tube('child'+i,curve(s => child(arc(a,b,s))),P.cyan,0.009));
      for (const p of basis) {
        sc.line([p,child(p)],{color:P.ink,dash:[5,5],alpha:0.65});
        bead(child(p),P.ink);
      }
      for (const radius of [0.43,0.47]) sc.circle(center,k,radius,{color:P.ink,alpha:0.65,fade:false});
      tag('42',add(center,mul(k,r+0.02)),'am');
    }
    return body===cavity ? arc(X,Y,0.5) : unit([1,1,1]);
  }

  if (preset === cascade) {
    const [A,B,C,D,R] = cayley(u,v).tuple.map(Number);
    const x=A/R, d=D/R, theta=2*Math.atan(u), phi=2*Math.atan(v);
    const meridian = s => [Math.cos(theta*s),Math.sin(theta*s),0];
    const slice = s => [x,d*Math.cos(phi*s),d*Math.sin(phi*s)];
    const end = [x,B/R,C/R], center = [x,0,0];
    sc.glass('sphere',O,1,{color:P.cyan,alpha:0.14});
    for (const k of basis) sc.circle(O,k,1,{color:P.cyan,alpha:0.5,width:1.5});
    sc.line([mul(X,-1),X],{color:P.ink,alpha:0.7,dash:[4,4]});
    if (d>0) {
      sc.circle(center,X,d,{color:P.magenta,width:1.6,alpha:0.72});
      sc.fan(curve(s => [x,d*Math.cos(2*pi*s),d*Math.sin(2*pi*s)],72),{fill:P.magenta,alpha:0.12});
      sc.line([O,meridian(1),center,O],{color:P.ink,alpha:0.76});
      const foot = [x,B/R,0];
      sc.line([center,foot,end,center],{color:P.ink,alpha:0.76});
      tube('meridian',curve(meridian),P.cyan,0.021);
      if (v>0) tube('latitude',curve(slice),P.magenta,0.022);
      bead(meridian(1),P.cyan);
      tag('D',mix(center,meridian(1),0.52));
    }
    const p = t===1 ? end : t<0.5 ? meridian(2*t) : slice(2*t-1);
    arrow(O,p,P.amber,1);
    bead(p,P.amber,8);
    tag('P',p,'am',30);
    const xLabel=mul(X,1.08), [lx,ly]=sc.p(xLabel), [px,py]=sc.p(p);
    if (u && Math.hypot(lx-px,ly-py)>38) tag('+X',xLabel);
    return p;
  }

  if (preset === vector) {
    sc.glass('sphere',O,0.995,{color:P.cyan,alpha:0.16});
    for (const k of basis) sc.circle(O,k,1,{color:P.cyan,alpha:0.55,width:1.5});
    sc.surface('triangle',(s,h) => mul(arc(arc(X,Y,s),Z,h),1.005),{nu:30,nv:30,grid,colors:[P.deep,P.purple],
      value:(s,h) => Math.sin(s*pi)*Math.cos(h*half)});
    basis.forEach((a,i) => {
      const path = s => arc(a,basis[(i+1)%3],s);
      tube('path'+i,curve(path),P.magenta,0.016);
      // Keep the direction marker outside the path tube even at high zoom.
      sc.arrow(mul(path(0.48),1.024),mul(path(0.56),1.024),{
        color:P.ink,width:3*size,headSize:Math.max(12*size,0.06*sc.unit)
      });
      bead(a,P.ink);
    });
    axisTags();
    const {point,tangent} = frame(t);
    const side = cross(point,tangent);
    const corners = [[-1,-1],[1,-1],[1,1],[-1,1]].map(([a,b]) =>
      add(point,add(mul(tangent,0.28*a),mul(side,0.28*b))));
    sc.fan(corners,{color:P.cyan,fill:P.cyan,alpha:0.13,strokeAlpha:0.54});
    arrow(mul(X,1.03),Y,P.cyan,0.52);
    arrow(mul(point,1.04),tangent,P.amber,0.47);
    bead(point,P.amber,7);
    return point;
  }

  // The ribbon records the normalized rotor's half angle, one sector per loop.
  const radial = angle => [0,Math.cos(angle),Math.sin(angle)];
  const ribbon = (s,h) => {
    const angle = 2*pi*s, tilt = 0.58*Math.sin(2*angle);
    return add(mul(radial(angle),0.875+0.12*h*Math.cos(tilt)),mul(X,0.12*h*Math.sin(tilt)));
  };
  sc.surface('ribbon',ribbon,{nu:128,nv:6,v:[-1,1],colors:[P.purple,P.violet],value:s => s<=t/8 ? 1 : 0});
  for (const h of [-1,1]) tube('border'+h,curve(s => ribbon(s,h),128),P.violet,0.009);
  for (const i of indices(8)) {
    sc.line([ribbon(i/8,-1),ribbon(i/8,1)],{color:P.ink,width:1.4});
    bead(ribbon(i/8,0),i<=t ? P.ink : P.violet,4);
  }
  sc.glass('frame',O,0.53,{color:P.cyan,alpha:0.26});
  sc.circle(O,X,0.53,{color:P.cyan,alpha:0.8,fade:false});
  const phase = t*pi/4;
  // Offset the vector frame towards +X so the two arrows stay distinct at identity.
  arrow(mul(X,0.11),radial(phase*2),P.cyan,0.62);
  arrow(O,radial(phase),P.amber,0.88);
  const point=ribbon(t/8,0);
  bead(point,P.amber,8);
  tag('+1',ribbon(0,0),'vi',32);
  tag('−1',ribbon(0.5,0),'vi',32);
  return point;
}

const tuple = a => '('+a.join(', ')+')';
const signed = n => n>0 ? '+'+n : String(n).replace('-','−');
const quaternion = a => a.slice(1).every(x => !x) ? signed(a[0]) : tuple(a);
const looping = p => p===vector || p===spin;
const samples = [[1,1],[1,2],[2,3],[3,5]];
function audit({preset,t,u,v},L) {
  const n = Math.floor(t);
  if (preset===morph) {
    const sphere=equation({V:shell.poles.length,E:shell.edges.length,F:shell.cells.length,chi:shell.chi});
    const cube=equation(euler(signs.length,shell.edges.length,shell.poles.length));
    return {
      hero:t===0 ? cube : t===1 ? sphere : 'λ = '+t.toFixed(2),
      sub:t===0 ? cube : t===1 ? sphere : 'MODEL · λ = '+t.toFixed(2),
      comparison:'Ω = π/2 · χ(RP²) = '+projective.chi+' · χ(K₁₆) = '+klein.chi+' · ℚ[η]/(η³)',
      rows:[
        [L('立方体 · 平直面','Cube · flat faces'),'[−1,1]³ · K = 0'],
        [L('球面 · 三条大圆','Sphere · three great circles'),'XY, YZ, ZX · 12 × 90°'],
        [L('八分体角超','Excess per octant'),'3π/2 − π = π/2'],
        [L('对径商','Antipodal quotient'),'RP²  '+equation(projective)],
        [L('克莱因瓶','Klein bottle'),'K₁₆  '+equation(klein)],
        [L('二阶截断','2-jet cutoff'),'(1 − 2η²)² + (2η)² mod η³ = '+tuple(jet)]],
      why:L('三个坐标平面在球面上切出八块三直角三角形。','The coordinate planes cut the sphere into eight triangles with three right angles each.')
    };
  }
  if (preset===cascade) {
    const {tuple:values,meridian,slice,sphere} = cayley(u,v);
    const [,,,D,R] = values;
    const rows=[['A² + D² = R²',meridian+' = '+R*R],['B² + C² = D²',slice+' = '+D*D],
      ['A² + B² + C² = R²',sphere+' = '+R*R]];
    return {hero:tuple(values),sub:'(u,v) = ('+u+','+v+') · '+L('终点','Endpoint')+' (A,B,C,D,R)\n'+tuple(values),
      comparison:(TRV.figure || TRV.shot ? rows.map(([key,val]) => key.replaceAll(' ','')+' · '+val).join('\n') :
        L('u → 截面圆 · v → 截面弧','u → slice circle · v → arc'))+
        (TRV.shot ? '\n'+samples.map(pair => tuple(pair)+' → '+tuple(cayley(...pair).tuple)).join('\n') : ''),
      rows,
      why:L('读数顺序为 (A, B, C, D, R)。终点 t = 1 的 P 坐标是 (A, B, C)/R；中途琥珀点沿图中的两段弧插值。','The tuple lists (A, B, C, D, R). At endpoint t = 1, P is (A, B, C)/R. During playback the amber point interpolates along the two displayed arcs.')};
  }
  if (preset===vector) {
    const {w,inner,outer,angle} = transport(n);
    return {hero:'w'+n+' = '+tuple(w),sub:'+X → +Y → +Z → +X · w'+n+' = '+tuple(w),
      comparison:'w₀ · w'+n+' = '+inner+' · w₀ × w'+n+' = '+tuple(outer),
      rows:[[L('完整圈数','Completed loops'),'N = '+n+'  ·  '+signed(angle)+'°'],
        [L('起始切向量','Initial tangent'),'w₀ = '+tuple(Y)],['w₀ · w'+n,inner],['w₀ × w'+n,tuple(outer)],
        [L('每弧局部转角','Local turn along each arc'),'0°']],
      why:L('沿弧平行移动，回到同一点时每圈多转 90°。四圈后方向复原。','Each return to +X adds 90° despite zero local turn. Four loops restore the direction.')};
  }
  if (preset===spin) {
    const {q,norm2,loop,circle} = spinor(n);
    return {hero:'q^'+n+' = '+quaternion(loop),sub:L('完整圈数','Completed loops')+' '+n+' · q^'+n+' = '+quaternion(loop),
      comparison:90*n+'° · '+45*n+'° · (1+k)^'+n+' = '+quaternion(circle)+
        (TRV.shot ? '\nq^8 = '+quaternion(spinor(8).loop)+' · (1+k)^8 = '+quaternion(spinor(8).circle) : ''),
      rows:[['(1+j)(1+i)(1+k)','q = 2(1+i) = '+tuple(q)],
        [L('平方范数与单位旋子','Squared norm and unit rotor'),norm2+'  ·  (1+i)/√2'],
        [L('整圈向量转角','Vector angle after completed loops'),90*n+'°'],
        [L('整圈旋子相位','Spinor phase after completed loops'),45*n+'°'+(n%4===0 ? '  ·  '+signed(Math.sign(loop[0])) : '')],
        [L('单圆对照','Single circle'),'(1+k)^'+n+' = '+quaternion(circle)]],
      why:L('单位旋子的阶为 8。转过 360° 后向量已复原，旋子仍差一个负号。','The unit rotor has order 8. At 360° the vector has returned, but the spinor has changed sign.')};
  }
  const open = t>=0.5, body = open ? cavity : shell;
  const incidences = body.edges.reduce((sum,edge) => sum+edge.incidence,0);
  const arcs = n => n+L(' 条弧',' arcs');
  return {hero:body.edges.length+' = '+body.rank+' + '+body.nullity,
    sub:'χ = '+body.chi+' · '+body.cells.length+' × 3 = '+incidences+' · 12 = '+body.rank+' + '+body.nullity,
    comparison:open ? 'MODEL · π_macro · '+L('秩 3 · 零度 9','Rank 3 · Nullity 9') : '∂₂[S_oct] = 0',
    rows:[[L('球面片数','Spherical cells'),body.cells.length+'  ·  χ = '+body.chi],
      [L('单侧关联','Single incidence'),arcs(body.rank)+' · inc = 1 (mod 2)'],
      [L('双侧关联','Double incidence'),arcs(body.nullity)+' · inc = 2 ≡ 0 (mod 2)'],
      [L('每片三条弧','Three arcs per cell'),body.cells.length+' × 3 = '+incidences+L(' 次关联',' incidences')],
      [L('保留的边界弧','Surviving boundary arcs'),open ? 'XY · YZ · ZX  (+,+,+)' : '∅']],
    why:L('两片共用的弧计两次，在模 2 下相消。','Each shared arc counts twice and cancels modulo 2.'),
    model:open
      ? 'π_macro · '+L('秩','Rank')+' 3 · '+L('零度','Nullity')+' 9 · '+L(...experiments[chair].model)
      : '∂₂[S_oct] = 0 · '+L('闭合球面 12 条偶关联内弧模 2 全相消（无开口喉口）','Closed sphere: all 12 even-incidence arcs cancel modulo 2 (no open throat)')};
}

function comparisons(p,L) {
  if (p===morph) return [[0,'λ = 0',L('立方体','Cube')],[0.5,'λ = ½',L('过渡','Transition')],[1,'λ = 1',L('球面','Sphere')]];
  if (p===cascade) return samples.map(pair => [pair,tuple(pair),'R = '+cayley(...pair).tuple[4]]);
  if (p===vector) return [0,1,2,3,4].map(n => [n,'N = '+n,tuple(transport(n).w)]);
  if (p===spin) return [0,1,4,8].map(n => [n,'N = '+n,quaternion(spinor(n).loop)]);
  return [[0,'S²',L('闭合','Closed')],[1,'Chair7',L('开口','Open')]];
}

function mount() {
  const {kit,L,palette} = TRV;
  const $ = id => document.getElementById(id);
  const stage=$('stage'), title=$('stageTitle'), legend=$('legend');
  const state = {preset:morph,t:1,u:2,v:3,lens:'num'};
  const P = {...palette,deep:palette.panelEdge,purple:palette.faint};
  const options = {canvas:$('cv'), onChange:() => paint()};
  const sc = kit.solid(stage,options);
  const handle = $('stageHandle');
  const source=document.querySelector('[data-axiom-free] a[data-lean-gid]');
  $('revision').textContent=source.href.match(/\/blob\/([a-f0-9]{40})\//)?.[1] || '—';
  const paint = kit.painter(() => {
    const h = stage.clientHeight, w = stage.clientWidth;
    TRV.hudFit();
    const chips = $('stops');
    const top = TRV.thumbMode ? 0 : Math.max(title.parentNode.offsetTop + title.parentNode.offsetHeight, chips.offsetTop + chips.offsetHeight);
    const bottom = TRV.thumbMode ? h : legend.offsetTop;
    const room = bottom-top;
    const radius = Math.min(w*0.44,TRV.figure && w<=480 ? (room-8)/2.04 : (room-18)/2.12);
    options.radius = Math.max(1,radius)/Math.min(w,h);
    options.cy = (top+bottom)/(2*h);
    sc.begin();
    const focus=draw(sc,state,P);
    sc.end();
    if (!TRV.still) {
      const [x,y]=sc.p(focus);
      const pad=handle.offsetWidth/2+5;
      handle.style.left=kit.clamp(x,pad,w-pad)+'px';
      handle.style.top=kit.clamp(y,top+pad,bottom-pad)+'px';
      handle.dataset.occluded=String(sc.occluded(focus,0.02) || x<0 || x>w || y<top || y>bottom);
    }
  },[stage,title.parentNode,legend]);

  const lambda = kit.field($('lambda'),{fmt:x => x.toFixed(2),onInput:seek});
  const loops = kit.field($('loops'),{onInput:seek});
  const fields = ['u','v'].map(key => kit.field($(key),{onInput(value) {
    state[key]=value;
    seek(1);
  }}));
  function seek(t) { clock.pause(); clock.set(t); }
  let visible=true;
  const clock=kit.clock({
    speeds: $('speedChips'),
    range:$('lam'),play:$('play'),label:$('tau'),step:0.1,rate:0.22,
    format:t => looping(state.preset) ? 'N '+(Math.floor(t*100)/100).toFixed(2) :
      state.preset===morph ? 'λ '+t.toFixed(2) : Math.round(100*t)+'%',
    onChange(t,player) {
      if (!visible && player.playing) return player.pause();
      state.t=t;
      update();
    }
  });
  if (TRV.embed && !TRV.still && window.IntersectionObserver) {
    new IntersectionObserver(entries => {
      visible=entries.at(-1).intersectionRatio>=0.5;
      if (!visible) clock.pause();
    },{threshold:0.5}).observe(stage);
  }

  // Scrub relative to the press. Several loop counts project onto the same point.
  function parameter() {
    if (state.preset===chair) return $('puncture');
    if (state.preset===cascade && TRV.figure) return $('stops');
    if (state.preset===cascade) return $('u');
    return $(looping(state.preset) ? 'loops' : 'lambda');
  }
  function adjust(input,value) {
    if (input===$('puncture')) seek(value>=0.5 ? 1 : 0);
    else if (input===$('stops')) selectSample(samples[kit.clamp(Math.round(value),0,samples.length-1)]);
    else {
      input.valueAsNumber=value;
      input.dispatchEvent(new Event('input',{bubbles:true}));
    }
  }
  function selectSample(pair) {
    [state.u,state.v]=pair;
    fields.forEach((field,i) => field.set(pair[i]));
    seek(1);
  }
  const current = input => input===$('stops') ? samples.findIndex(([u,v]) => state.u===u && state.v===v) :
    input.valueAsNumber ?? Number(state.t>=0.5);
  const maximum = input => input===$('stops') ? samples.length-1 : Number(input.max || 1);
  handle.addEventListener('keydown',event => {
    const input=parameter(), step=Number(input.step || 1);
    const values={Home:0,End:maximum(input),ArrowLeft:current(input)-step,ArrowDown:current(input)-step,
      ArrowRight:current(input)+step,ArrowUp:current(input)+step};
    if (!Object.hasOwn(values,event.key)) return;
    event.preventDefault();
    adjust(input,values[event.key]);
  });
  let drag;
  handle.addEventListener('pointerdown',event => {
    if (drag || event.button!==0 || TRV.still || handle.dataset.occluded==='true') return;
    clock.pause();
    const input=parameter();
    drag={id:event.pointerId,x:event.clientX,y:event.clientY,input,start:current(input),axis:null};
    handle.setPointerCapture(event.pointerId);
  });
  handle.addEventListener('pointermove',event => {
    if (drag?.id!==event.pointerId || drag.input!==parameter()) return;
    const dx=event.clientX-drag.x, dy=drag.y-event.clientY;
    if (!drag.axis) {
      if (Math.hypot(dx,dy)<=4) return;
      drag.axis=Math.abs(dx)>=Math.abs(dy) ? 'x' : 'y';
    }
    const delta=drag.axis==='x' ? dx : dy;
    const span=drag.input===$('puncture') ? 56 : Math.min(260,stage.clientWidth*0.65);
    adjust(drag.input,drag.start+delta*maximum(drag.input)/span);
  });
  handle.addEventListener('lostpointercapture',event => {
    if (event.pointerId===drag?.id) drag=null;
  });

  const node = (tag,text) => {
    const el=document.createElement(tag);
    el.textContent=text;
    return el;
  };
  let stops = [], previous;
  function update() {
    const {preset,t,u,v}=state;
    const frameKey=[preset,TRV.lang(),state.lens,u,v,looping(preset) ? Math.floor(t) :
      preset===chair ? Number(t>=0.5) : preset===cascade ? 0 : t].join('/');
    if (frameKey!==previous) {
      previous=frameKey;
      const data=audit(state,L);
      $('modelNote').textContent=data.model ?? L(...experiments[preset].model);
      if (preset===chair) {
        title.textContent=t>=0.5 ? L(...experiments[chair].title) : L('闭合球面','Closed sphere');
        legend.children[0].hidden=legend.children[2].hidden=t<0.5;
      }
      $('stageSub').textContent=data.sub;
      $('comparison').textContent=TRV.figure && preset===chair && state.lens==='num'
        ? 'NUM · '+data.rows[1][1]+' · '+data.rows[2][1] : data.comparison;
      $('livePill').textContent = preset === cascade ? 'R = ' + cayley(u,v).tuple[4] : $('tau').textContent;
      $('hero').textContent=data.hero;
      $('explain').textContent=data.why;
      $('readouts').replaceChildren(...data.rows.map(([label,value]) => {
        const row=document.createElement('div');
        row.append(node('dt',label),node('dd',value));
        return row;
      }));
      if (preset===morph) lambda.set(t);
      if (looping(preset)) loops.set(Math.floor(t));
      $('puncture').setAttribute('aria-pressed',String(t>=0.5));
      const selected=preset===cascade ? [u,v] : preset===chair ? Number(t>=0.5) :
        looping(preset) ? Math.floor(t) : t;
      stops.forEach(([value],i) => $('stops').children[i].setAttribute('aria-pressed',String(String(value)===String(selected))));
    }
    paint();
  }
  function content() {
    const {preset}=state, card=experiments[preset];
    title.textContent=L(...card.title);
    $('morphControl').hidden=preset!==morph;
    $('loopControl').hidden=!looping(preset);
    $('cayleyControls').hidden=preset!==cascade;
    $('puncture').hidden=preset!==chair;
    if (TRV.figure) $('lenses').hidden=preset!==chair;
    legend.replaceChildren(...card.legend.map(([color,...name]) => {
      const text=node('span',L(...name)), swatch=document.createElement('i');
      swatch.className='sw '+color;
      text.prepend(swatch);
      return text;
    }));
    stage.classList.toggle('cascade',preset===cascade);
    stops=comparisons(preset,L);
    $('stops').replaceChildren(...stops.map(([value,label,result]) => {
      const button=node('button',label);
      button.type='button';
      button.className='chip';
      button.append(node('small',result));
      button.onclick=() => {
        if (preset===cascade) selectSample(value);
        else seek(value);
      };
      return button;
    }));
    previous=null;
    update();
  }
  let opening=true;
  const cards=kit.cards($('presets'),{
    presets:experiments,noteEl:$('presetNote'),tour:$('tour'),
    notes:Object.fromEntries(PRESETS.map(id => [id,experiments[id].note])),
    onPick(id) {
      clock.pause();
      const {view,still}=experiments[id];
      // solid.view owns the kit.tween and cancels it on a new pick or orbit.
      sc.view(view,opening || TRV.still ? 0 : 520);
      Object.assign(state,{preset:id,t:still,u:2,v:3});
      fields.forEach((f,i) => f.set(i+2));
      clock.rate=looping(id) ? 0.36 : 0.22;
      clock.step=looping(id) ? 1 : 0.1;
      clock.setMax(looping(id) ? 8 : 1,true);
      clock.set(still,true);
      content();
    }
  });
  if (TRV.figure) $('tour').append($('lenses'));
  kit.chips($('lenses'),'lens',lens => {
    state.lens=lens;
    $('model').hidden=lens!=='model';
    update();
  });
  $('rew').onclick=() => seek(0);
  $('resetView').onclick=() => sc.view(experiments[state.preset].view);
  $('puncture').onclick=() => seek(state.t>=0.5 ? 0 : 1);
  const copy = document.querySelector('.drawer-evidence');
  for (const item of $('evidence').children) {
    if (item.matches('h2, #infoBtn')) continue;
    const clone = item.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    copy.append(clone);
  }
  TRV.drawer({drawer:$('drawer'),open:$('infoBtn'),close:$('closeInfo')});
  // While the modal drawer is open the page behind it is inert and Tab stays inside the sheet.
  const drawerEl=$('drawer'), appEl=$('app');
  function syncDrawerModal() {
    const wasInert=appEl.inert;
    if (!drawerEl.hidden) {
      clock.pause();
      appEl.inert=true;
      appEl.setAttribute('aria-hidden','true');
      return;
    }
    appEl.inert=false;
    appEl.removeAttribute('aria-hidden');
    // The shell focuses #infoBtn while #app is still inert, so give the focus back once #app is live.
    const active=document.activeElement;
    if (wasInert && (!active || active===document.body || drawerEl.contains(active))) $('infoBtn').focus();
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl,{attributes:true,attributeFilter:['hidden']});
  syncDrawerModal();
  const DRAWER_FOCUSABLE='a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  document.addEventListener('keydown',event => {
    if (drawerEl.hidden || event.key!=='Tab' || event.altKey || event.ctrlKey || event.metaKey) return;
    const items=[...drawerEl.querySelectorAll(DRAWER_FOCUSABLE)]
      .filter(el => el.getClientRects().length>0 && getComputedStyle(el).visibility!=='hidden');
    if (!items.length) { event.preventDefault(); $('closeInfo').focus(); return; }
    const first=items[0], last=items.at(-1), active=document.activeElement;
    if (active===(event.shiftKey ? first : last) || !drawerEl.contains(active)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  },true);
  const move = (yaw,pitch,zoom=1) => () => {
    sc.view([sc.cam.yaw+yaw,kit.clamp(sc.cam.pitch+pitch,-1.5,1.5),
      kit.clamp(sc.cam.zoom*zoom,0.6,2.6)],0);
  };
  kit.keys({a:move(-0.12,0),d:move(0.12,0),w:move(0,0.12),s:move(0,-0.12),
    '+':move(0,0,1.1),'=':move(0,0,1.1),'-':move(0,0,1/1.1),
    r:() => sc.view(experiments[state.preset].view)});
  document.addEventListener('visibilitychange',() => { if (document.hidden) clock.pause(); });
  TRV.onLang(content);
  if (TRV.still) stage.classList.add('still');
  cards.pick(cards.initial(morph));
  opening=false;
  TRV.hudFit();
  window.TRV_THUMB=() => { cards.pick(cards.initial(morph)); paint.now(); };
}
if (typeof window!=='undefined') mount();
