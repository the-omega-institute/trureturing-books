(() => {
  'use strict';
  const { kit, palette: P, L } = TRV;
  const { add, sub, scale, lerp } = kit.v3;
  const $ = id => document.getElementById(id);
  const seq = n => Array.from({length:n}, (_,i) => i);
  const tau = 2 * Math.PI, origin = [0,0,0];
  const cells = seq(64), axes = [1,4,16];
  const xyz = w => axes.map(s => Math.floor(w / s) % 4);
  const pack = a => a[0] + 4*a[1] + 16*a[2];
  const focus = pack([2,2,2]);
  const R = w => focus ^ pack(xyz(w ^ focus).map(d => [0,2,3,1][d]));
  const rotation = cells.map(R);
  const rays = cells.filter(w => xyz(w ^ focus).find(Boolean) === 2).map(w => [w,R(w),R(R(w))]);
  const xor = group => group.reduce((a,b) => a ^ b);
  // Spatial slots classify address values, independently of physical chair masks.
  function spatialSlot(w) {
    if (w === focus) return null;
    const d = xyz(w ^ focus), i = d.indexOf(0);
    if (i < 0) return [(d[0]+d[1]+d[2]) % 3, 12 + 3*(d[0]-1) + d[1]-1];
    if (d.filter(Boolean).length === 1) return [d.findIndex(Boolean), d.find(Boolean)-1];
    return [i, 3 + 3*(d[(i+1)%3]-1) + d[(i+2)%3]-1];
  }
  const spatial = cells.map(spatialSlot);
  const channels = seq(3).map(i => {
    const slots = spatial.filter(pair => pair && pair[0] === i).map(pair => pair[1]);
    return [[0,3],[3,12],[12,21]].map(([lo,hi]) => slots.filter(s => s >= lo && s < hi).length);
  });
  const chairs = seq(9).map(() => []);
  for (const w of cells) {
    if (w === focus) continue;
    const a = xyz(w), octant = a.reduce((s,d,i) => s | ((d >> 1) << i), 0);
    chairs[octant === 7 ? 8 : a.every(d => d === 1 || d === 2) ? 7 : octant].push(w);
  }
  const wide = [focus,...chairs[8]];
  const chairColor = w => w===focus ? P.ink : chairs[8].includes(w) ? P.magenta : chairs[7].includes(w) ? P.violet : P.cyan;
  const phaseColor = i => [P.cyan,P.violet,P.magenta][i];
  const factorColor = i => phaseColor(i<3 ? 0 : i<5 ? 1 : 2);
  const hex = (x,n=0) => '0x' + x.toString(16).toUpperCase().padStart(n,'0');
  const mask = hex(wide.reduce((v,w) => v | (1n << BigInt(w)), 0n));
  const levels = seq(3).map(k => {
    const size = cells.length ** (k+1), address = focus * (size-1) / (cells.length-1);
    return {size, rays:(size-1)/3, focus:address, hex:hex(address)};
  });
  const slots = seq(10).map(() => focus);
  const word = hex(slots.reduce((v,w) => (v << 6n) | BigInt(w), 0n),16);
  const indexBits = count => 32 - Math.clz32(count - 1);
  const addressBits = slots.length * indexBits(cells.length);
  const body = cells.length - wide.length, shell = levels[1];
  const wideSplit = (shell.size-wide.length)/body+'×'+body+'+'+wide.length+'='+shell.size;
  const pinholeSplit = rays[0].length+'×'+shell.rays+'+1='+shell.size;
  // A concrete self-mapped root, one leaf and one data entry (§38.50.2).
  const pages = {root:{[focus]:'root', 0:'leaf'}, leaf:{1:'data'}};
  const walk = path => path.reduce((page,slot) => pages[page]?.[slot], 'root');
  const rootVisits = slots.map((_,i) => walk(slots.slice(0,i+1)));
  const chain = slots.length * (cells.length-1) + 1;
  const chainSplit = (cells.length-1)+'×'+slots.length+' + 1 = '+chain;
  const values = [4-1,2**3-1,2**3+1,rays.length,chairs.flat().length,cells.length+1,levels[1].rays];
  const powers = ['2×2−1','2³−1','2³+1','(2×2)²+(2×2)+1','(2³)²−1²','(2³)²+1','[(2³)⁴−1]/(2×2−1)'];

  const ids = [...$('presets').children].map(b => b.dataset.preset);
  const keyed = entries => Object.fromEntries(ids.map((id,i) => [id,entries[i]]));
  const presets = keyed([1,1,1,1,0].map(still => ({start:0,still,play:false})));
  const notes = keyed([
    ['白点不动。每串三点按 R 轮换，异或总得 42。','The white point stays put. Each triple cycles under R and XORs to 42.'],
    ['七个窗格归入领圈椅，两个缺角在 42 相接。','Seven window cells form the collar. Two missing corners meet at 42.'],
    ['八把椅加领圈，排成三行，每行二十一点。','Eight chairs plus the collar make three rows of 21 points.'],
    ['每次穿过白点，地址末尾再接六位 101010。','Each passage through the white point appends 101010 to the address.'],
    ['前两列比较留孔，后两列比较同一批点的坐标。','The first pair compares openings. The second pair compares coordinates.']
  ]);
  let scene = 0, ray = 0, decimal = false, positions = [], transition;
  const stage = $('stage'), cv = $('cv'), handle = $('rayHandle'), table = $('comparison');
  const title = $('hudBig').parentElement, legendBox = $('legend'), resetChip = $('resetView');
  let handles = [];
  const beadRadii = [];
  function pickRay(ev) {
    // Beads are marks, so the solid mesh picker does not resolve overlapping spheres.
    let w = -1, front = -Infinity;
    for (const m of sc.marks()) {
      if (m.kind !== 'bead' || m.hidden) continue;
      const cell = m.key === 'focus' ? focus : Number(m.key);
      const r = beadRadii[cell]*sc.lw;
      const dz2 = r*r - (ev.clientX-m.x)**2 - (ev.clientY-m.y)**2;
      if (dz2 < 0) continue;
      const depth = sc.p(m.p)[2] + Math.sqrt(dz2)/sc.unit;
      if (depth > front) { front = depth; w = cell; }
    }
    if (w < 0 || w === focus) return;
    ray = rays.findIndex(group => group.includes(w));
    paint();
  }
  // Leave native table controls and scrolling out of the solid camera's gestures.
  for (const type of ['wheel','pointerdown']) stage.addEventListener(type,ev => {
    if (scene===4 || (type==='wheel' && ev.target===handle)) ev.stopImmediatePropagation();
  },{passive:true});
  const sc = kit.solid(stage, {canvas:cv, radius:.37, cy:.52, onChange:() => paint()});
  const views = [[.08,.18],[-.56,.21,.93],[.33,.34],[.05,.06],[0,0]];
  resetChip.onclick = () => sc.view(views[scene],300);
  const camera = $('camera'), toggle = $('cameraToggle'), tools = $('cameraTools');
  function showCameraTools(open) {
    tools.hidden = !open;
    toggle.setAttribute('aria-expanded',String(open));
  }
  toggle.onclick = () => showCameraTools(tools.hidden);
  camera.onfocusout = ev => {
    if (!camera.contains(ev.relatedTarget)) showCameraTools(false);
  };
  camera.onkeydown = ev => {
    if (ev.key==='Escape' && !tools.hidden) { toggle.focus(); showCameraTools(false); }
  };
  tools.onclick = ev => {
    const action = ev.target.dataset.view;
    if (!action || camera.hidden) return;
    const {yaw,pitch,zoom} = sc.cam, step = tau/24;
    const dx = (action==='right')-(action==='left'), dy = (action==='up')-(action==='down');
    const dz = (action==='in')-(action==='out');
    sc.view([yaw+dx*step,kit.clamp(pitch+dy*step,-1.5,1.5),kit.clamp(zoom*1.2**dz,.6,2.6)],0);
  };
  const clock = kit.clock({ range:$('now'), label:$('tau'), play:$('play'), speeds:$('speedChips'),
    max:1, rate:.18, rangeStep:.001, step:.05, format:t => 'λ = ' + t.toFixed(3),
    onChange:() => paint()
  });
  const level = () => Math.round(2*clock.t);
  const aperture = () => wide.slice(0,wide.length-Math.round(clock.t*chairs[8].length));
  const row = () => Math.round(4*clock.t);

  function whitePoint(p,r) {
    sc.bead(p,{r,color:P.ink,glow:1,key:'focus'});
    sc.ring(p,{r:r*1.55,color:P.sigma,alpha:.48});
    sc.glass('lens',p,r*2.4/sc.unit,{color:P.ink,alpha:.12});
  }
  function projectHandle() {
    if (handle.hidden) return;
    const pad = handle.offsetWidth/2 + 5; // include the keyboard focus outline
    const top = title.offsetTop+title.offsetHeight+pad, bottom = legendBox.offsetTop-pad;
    const rightOfTitle = title.offsetLeft+title.offsetWidth+pad;
    const hud = resetChip.parentElement;
    const chipLeft = hud.offsetLeft+resetChip.offsetLeft-pad;
    const chipBottom = hud.offsetTop+resetChip.offsetTop+resetChip.offsetHeight+pad;
    const {cx,cy} = sc;
    handles = rays.map(group => {
      const [x,y] = sc.p(positions[group[2]]);
      const dx = x-cx, dy = y-cy;
      let scale = Math.min(1,(cx-pad)/Math.abs(dx),dy<0 ? (cy-pad)/-dy : (bottom-cy)/dy);
      if (cx+dx*scale<rightOfTitle && cy+dy*scale<top) scale = (cy-top)/-dy;
      if (cx+dx*scale>chipLeft && cy+dy*scale<chipBottom) scale = (cy-chipBottom)/-dy;
      return [cx+dx*scale,cy+dy*scale,scale<1];
    });
    const [x,y,edge] = handles[ray];
    handle.style.left = x+'px';
    handle.style.top = y+'px';
    handle.classList.toggle('edge',edge);
    if (edge) handle.style.setProperty('--angle',Math.atan2(y-cy,x-cx)+'rad');
  }
  function polar(t) {
    const radius = Math.max(3,Math.min(11,sc.unit*.042));
    positions = cells.map(w => scale(sub(xyz(w),xyz(focus)),.313));
    if (t < 1) for (const w of cells) axes.forEach((s,i) => {
      if (xyz(w)[i]<3) sc.line([positions[w],positions[w+s]],{color:P.cyan,alpha:.42*(1-t)});
    });
    for (const r of [.38,.69,1]) sc.circle(origin,[0,1,0],r,{color:P.dim,alpha:.36*t,fade:false});
    rays.forEach((group,i) => {
      const a = i * tau / rays.length, dir = [Math.cos(a),.22*Math.sin(3*a),Math.sin(a)];
      group.forEach((w,j) => {
        positions[w] = lerp(positions[w],scale(dir,.38+.31*j),t);
        beadRadii[w] = radius*(.85+.14*j);
        sc.bead(positions[w],{key:String(w),r:beadRadii[w],color:phaseColor(j)});
        if (i === ray) sc.ring(positions[w],{color:P.amber,r:radius*1.52,alpha:.48});
      });
      sc.line([origin,...group.map(w => positions[w])],{color:i===ray ? P.amber : P.sigma,
        width:i===ray ? 2.8 : 1.5,alpha:i===ray ? .6 : .62*t});
    });
    beadRadii[focus] = radius*1.45;
    whitePoint(origin,beadRadii[focus]);
    projectHandle();
  }

  // The local offsets stay fixed as each chair translates. Keep the missing
  // corner of the collar and the center visible from the starting direction.
  function assembly(t,square) {
    const gap = square ? 0 : Math.sin(Math.PI*t);
    const pitch = square ? .27-.012*t : .29-.064*gap;
    const open = aperture();
    positions = cells.map(w => scale(sub(xyz(w),xyz(focus)),pitch));
    // Rows Z, Y, X use the chapter's mask bundles. Order each row to clear 42 in transit.
    const layouts = [7,8,4,2,0,5,6,3,1];
    chairs.forEach((chair,i) => {
      const min = axes.map((_,j) => Math.min(...chair.map(w => xyz(w)[j])));
      const center = min.map(d => d+.5);
      const block = layouts[i];
      const target = [(block%3-1)*.713,.3,(1-Math.floor(block/3))*.665];
      const shift = center.map(d => (d-1.5)*.43*gap);
      // Fan the outer seven around the opposing corners so no piece hides 42.
      // Reserve the upper-right sector for the collar.
      const angle = [5,7,4,6,3,0,2][i]*tau/8;
      const fan = i<7 ? [.94*Math.cos(angle),0,.94*Math.sin(angle)] : origin;
      for (const w of chair) {
        const local = scale(sub(xyz(w),center),pitch);
        positions[w] = square ? lerp(positions[w],add(target,local),t) : i<7
          ? lerp(positions[w],add(fan,local),Math.min(1,1.45*gap))
          : add(positions[w],shift);
      }
      const color = chairColor(chair[0]);
      const r = sc.unit * pitch * (square ? .47 : i>=7 ? .38 : .29);
      const inFront = square && chair.some(w => {
        const [x,y,depth] = sc.p(positions[w]);
        return depth > 0 && Math.hypot(x-sc.cx,y-sc.cy) < r + sc.unit*.055;
      });
      for (const w of chair) {
        const windowCell = !square && open.includes(w);
        const alpha = square ? inFront ? .25 : 1 : windowCell ? .23 : i<7 ? .56 : .92;
        sc.bead(positions[w],{key:String(w),color,r,alpha,glow:.18});
        if (windowCell) sc.ring(positions[w],{color:P.magenta,r:r*.95});
        for (const step of axes) if (chair.includes(w+step) && Math.hypot(...sub(xyz(w),xyz(w+step)))===1) {
          sc.tube('join'+w+'-'+step,[positions[w],positions[w+step]],{r:r/sc.unit*.55,color,alpha});
        }
      }
    });
    if (!square) {
      for (const sign of [-1,1]) sc.line([origin,[1,1,1].map(() => sign*(pitch+.34*gap))],
        {color:P.ink,alpha:.75,dash:[4,4]});
      sc.circle(origin,sc.facing(),pitch*(.85+1.6*(1-t)),{color:P.sigma,alpha:.42,fade:false});
    }
    whitePoint(positions[focus],sc.unit*.055);
  }

  function telescope(t) {
    const z = 2*t;
    // A compressed radial scale keeps the previous levels visible as rims.
    const radius = k => .77 + .29*Math.tanh(1.4*(z-k)) - .26*Math.max(0,k-z)/2;
    positions = cells.map(() => origin);
    for (const k of seq(3)) {
      const r = radius(k);
      const y = (k-z)*.38, c = [0,y,0];
      const color = phaseColor(k);
      const alpha = .56+.44*Math.max(0,1-Math.abs(z-k));
      const at = (a,s) => [s*Math.cos(a),y,s*Math.sin(a)];
      for (const m of [.91,1,1.035]) sc.circle(c,[0,1,0],r*m,{color,alpha:alpha*(m===1?1:.43),width:m===1?3:1,fade:false});
      rays.forEach((group,i) => {
        const a = tau*i/rays.length + k*.15;
        const end = at(a,r);
        sc.line([at(a,.4*r),end],{color,alpha:.55*alpha});
        if (k<2) sc.line([end,[Math.cos(a+.15)*radius(k+1),y+.38,Math.sin(a+.15)*radius(k+1)]],{color,alpha:.4*alpha});
        group.forEach((w,j) => {
          const spread = Math.min(.15, .025+.125*Math.max(0,1-Math.abs(z-k)));
          const p = at(a,r*(.91-spread*(2-j)));
          if (level()===k) positions[w] = p;
          sc.bead(p,{color,alpha,r:Math.max(1.25,Math.min(9,r*sc.unit*spread*.25)),key:k+'-'+w});
        });
      });
    }
    whitePoint(origin,Math.max(5,sc.unit*.055));
  }

  function matrix() {
    return [
      [L('分解','Split'),'56+8','63+1','(2×2)³','3×21+1'],
      [L('基本组','Unit'),L('卦限','Octant'),L('单点','Point'),L('位对','Pair'),L('射线','Ray')],
      [L('定位','Index'),'x,y,z ≥ 2','w = 42','x,y,z',L('方向·相位','Ray·phase')],
      [L('分组数','Groups'),'8','1','4³','16+4+1'],
      [L('操作','Action'),L('抽取','Extract'),L('递归','Recur'),L('平移','Shift'),L('轮换','Cycle')]
    ];
  }
  function comparison() {
    if (table.lang!==TRV.lang()) {
      table.lang = TRV.lang();
      const headers = [L('对照项','Aspect'),L('宽窗','Wide'),L('针孔','Pinhole'),L('直角','Box'),L('极坐标','Polar')];
      table.innerHTML = '<thead><tr>'+headers.map(h=>'<th scope="col">'+h+'</th>').join('')+'</tr></thead><tbody>'+
        matrix().map(([name,...values])=>'<tr><th scope="row"><button type="button" aria-pressed="false">'+name+'</button></th>'+
          values.map(v=>'<td>'+v.replace('·','·<wbr>')+'</td>').join('')+'</tr>').join('')+'</tbody>';
    }
    const active = table.tBodies[0].rows[row()].querySelector('button');
    const previous = table.querySelector('[aria-pressed="true"]');
    if (active===previous) return;
    if (previous) previous.setAttribute('aria-pressed','false');
    active.setAttribute('aria-pressed','true');
  }
  table.onclick = ev => {
    const tr = ev.target.closest('tbody tr');
    if (tr) jump(tr.sectionRowIndex/4);
  };

  function strip() {
    const canvas = $('plot');
    if (!canvas.clientWidth) return;
    const g = kit.plot(canvas,{x:[0,1],y:[0,1],pad:[12,12,4,6]});
    const text = (x,y,s,color) => g.text(x,y,s,color,{align:'center',size:Math.min(13,g.ih*.21)});
    if (scene===3) {
      slots.forEach((w,i) => {
        const active = slots.length-i-1===level(), color = active ? phaseColor(level()) : P.dim;
        const x = i/10;
        const bits = w.toString(2);
        seq(6).forEach(j => {
          g.rect(x+j/64,.53,x+j/64+.0125,.92,color,{alpha:bits[j]==='1'?.95:.12});
        });
        text(x+.046,.34,g.iw>525 ? bits : String(w),color);
      });
      text(.5,.1,word+'  ·  '+chainSplit,P.ink);
    } else if (scene===0) {
      rays.forEach((group,i) => {
        const x = (i+.5)/rays.length;
        if (i===ray) g.rect(x-.022,.05,x+.022,.96,P.amber);
        group.forEach((w,j) => g.dot(x,.2+.3*j,phaseColor(j),Math.min(6,g.iw/80),{}));
      });
    } else if (scene===2) {
      const a = decimal ? values : powers;
      text(.5,.75,a.slice(0,3).join('    ·    '),factorColor(0));
      text(.5,.48,a.slice(3,5).join('    ·    '),factorColor(3));
      text(.5,.2,a.slice(5).join('    ·    '),factorColor(5));
    } else {
      const opening = scene===1 ? aperture() : wide;
      const width = 1/cells.length;
      cells.forEach(w => {
        const color = chairColor(w), open = w!==focus && opening.includes(w);
        g.rect(w*width,.46,(w+.78)*width,.88,color,open ? {alpha:.23,stroke:color} : {alpha:1});
      });
      text(.5,.21,opening.join(' · '),P.sigma);
    }
  }

  function labels() {
    const group = rays[ray], opening = aperture(), n = opening.length, k = level(), l = levels[k];
    const split = (64-n)+' + '+n, selection = matrix()[row()];
    const [heading,subhead,legend,hero,value,rows,note,question,meta,action] = [
      [L('定点 42','Fixed 42')+' · (2×2)³ → 3×21 + 1',
       group.concat(group[0]).join(' → '),
       [['cy','10'],['vi','11'],['mg','01'],['am',L('所选串','Selected')]],
       L('三点异或','Triple XOR'),xor(group),[
        [L('所选三点','Triple'),group.join(' ⊕ '),P.amber],
        [L('方向数','Directions'),'16 + 4 + 1'],
        [L('空间信道','Spatial slots'),channels.map(c => c.join('+')).join(' · ')],
        [L('不动点','Fixed point'),cells.filter(w => rotation[w]===w).join(', ')],
        [L('异或为 42 的串','XOR to 42'),rays.filter(a=>xor(a)===focus).length+' / '+rays.length]],
       '42 = ⟨(1,0),(1,0),(1,0)⟩',L('每串有几个相位？','How many phases per ray?'),'3 × '+rays.length,L('格点 → 射线','Grid → rays')],
      [L('窗口','Aperture')+' · '+split,body+' + '+wide.length+' → 3×'+rays.length+' + 1',
       [['cy',L('外围','Outer')],['vi',L('中心','Center')],
        ['mg',L('领圈','Collar')+' '+(wide.length-n)+'/'+chairs[8].length],['ik',String(focus)]],
       L('已分配 + 留孔','Assigned + open'),split,[
        [L('原有八椅','First eight'),chairs.slice(0,8).flat().length],
        [L('归入领圈','In collar'),wide.length-n,chairColor(chairs[8][0])],
        [L('共同缺角','Shared gap'),'(2,2,2)']],
       L('宽窗掩码','Wide mask')+' · '+mask,L('还留哪些孔？','Which cells stay open?'),n+' / 64',L('宽窗 → 针孔','Wide → pinhole')],
      [L('九椅方阵','Chair array')+' · '+(decimal?'8 + 1 = 9':'2³ + 1 = 3²'),
       decimal ? '64 − 1 = 7 × 9 = 3 × 21' : '(2³)² − 1² = (2³−1)(2³+1)',
       [['cy',L('外围','Outer')],['vi',L('中心','Center')],['mg',L('领圈','Collar')]],
       L('九椅覆盖','Nine chairs'),decimal?values[4]:powers[4],
       [L('相位','Phases'),L('每椅','Per chair'),L('椅数','Chairs'),L('每行','Per row'),L('另一因子','Other factor'),L('下层射线','Next rays')].map((name,i)=>{
         const j = i<4 ? i : i+1;
         return [name,(decimal?values:powers)[j],factorColor(j)];
       }),
       'Chair44 + CollarChair7 = 3 × 21',L('同一计数怎样写？','How do counts factor?'),decimal?'10':'2³',L('拼块 → 方阵','Pieces → square')],
      ['L'+k+' · '+l.size.toLocaleString('en-US')+' = 3×'+l.rays.toLocaleString('en-US')+' + 1',
       [l.focus+' = '+l.hex,
        L('单字 · '+slots.length+' 层 · '+addressBits+' 位','1 word · '+slots.length+' levels · '+addressBits+' bits')+' · '+word,
        L(slots.length+' 枚 u64 组成的链',slots.length+'-word u64 chain')+' · '+chainSplit+L(' 个活跃位',' active bits')].join('\n'),
       [['cy','L0'],['vi','L1'],['mg','L2'],['ik',L('焦点','Focus')]],
       L('当前地址','Current address'),l.focus,[
        [L('地址总数','Address count'),l.size,phaseColor(k)],[L('射线','Rays'),l.rays,phaseColor(k)],
        [L('返回根页表','Root returns'),rootVisits.filter(p => p === 'root').length+' / '+slots.length],
        [L('十层焦点链','Ten-level chain'),chain+' bit']],
       L('每环只画局部 63 点。','Each ring shows only 63 local points.'),
       L('每层写哪六位？','Which six bits recur?'),'101010₂',L('逐层深入','Descend')],
      [L('窗口与坐标','Apertures and coordinates'),selection[0],
       [['cy',L('宽窗 · 直角','Wide · box')+' · '+wideSplit+' · '+addressBits/indexBits(wide.length)+L(' 层八进制',' octal levels')],
        ['vi',L('针孔 · 极坐标','Pinhole · polar')+' · '+pinholeSplit+' · '+slots.length+L(' 层 64 进制',' base-64 levels')]],
       L('对照项','Dimension'),selection[0],
       [L('八叉窗','Octree'),L('针孔','Pinhole'),L('直角坐标','Cartesian'),L('极坐标','Polar')].map((name,i)=>[name,selection[i+1],phaseColor(i%2)]),
       L('白点同时属于两种窗口。','Both openings contain the white point.'),
       L('针孔在宽窗何处？','Where is the pinhole?'),'42',L('对照行','Compare rows')]
    ][scene];
    $('hudBig').textContent = heading;
    $('hudSub').textContent = subhead;
    $('legend').innerHTML = legend.map(([c,s])=>'<span><i class="sw '+c+'"></i>'+s+'</span>').join('');
    const heroColor = [P.ink,P.ink,factorColor(4),phaseColor(k),P.amber][scene];
    for (const button of [resetChip,...camera.querySelectorAll('button')]) button.title = button.getAttribute('aria-label');
    $('livePill').textContent = [L('射线 ', 'Ray ') + (ray + 1) + ' / 21', L('开孔 ', 'Open ') + aperture().length, decimal ? '63 + 1' : '3 × 21 + 1', 'L' + k, selection[0]][scene];
    $('readoutTier').textContent = scene===4 ? ['NUM','MODEL','NUM / MODEL','NUM','MODEL'][row()] :
      scene===3 ? 'NUM / MODEL' : 'NUM';
    $('readouts').innerHTML = '<div class="key"><dt>'+hero+'</dt><dd style="color:'+heroColor+'"><b>'+value+'</b></dd></div>'+
      rows.map(([s,v,c=P.ink])=>'<div><dt>'+s+'</dt><dd style="color:'+c+'">'+v+'</dd></div>').join('');
    const openCells = scene===1 ? L('剩余开孔','Open cells')+' · '+opening.join(', ') : '';
    $('openCells').hidden = scene!==1;
    $('openCells').textContent = openCells;
    if (TRV.figure) {
      const live = $('figureStatus');
      const summary = scene===4 ? [value,...rows.map(([s,v])=>s+' '+v)].join(' · ') : openCells;
      if (live.textContent !== summary) live.textContent = summary;
    }
    $('roNote').textContent = note;
    $('question').textContent = question;
    $('plotMeta').textContent = meta;
    $('railLabel').textContent = action;
    $('rayNumber').value = ray+1;
    $('ray').value = ray + 1;
    handle.setAttribute('aria-valuenow',ray+1);
  }

  let lastLabels;
  const paint = kit.painter(() => {
    const key = [TRV.lang(),scene,[ray,aperture().length,decimal,level(),row()][scene]].join('/');
    if (key!==lastLabels) labels();
    lastLabels = key;
    const t = clock.t;
    handle.hidden = scene!==0 || TRV.still;
    sc.active(scene!==4);
    if (scene===4) comparison();
    else {
      sc.begin();
      if (scene===0) polar(t);
      else if (scene===3) telescope(t);
      else assembly(t,scene===2);
      sc.end();
    }
    strip();
  },[stage,$('plot')]);
  const stop = () => transition?.cancel();
  const jump = t => { stop(); clock.pause(); clock.set(t); };
  $('rew').onclick = () => jump(0);
  $('ray').oninput = ev => { ray = Number(ev.target.value) - 1; paint(); };
  // Hold the first few pixels of pointer jitter out of the camera and handle drags.
  let press;
  const moved = ev => Math.hypot(ev.clientX-press.x,ev.clientY-press.y)>3;
  const onEdge = ev => handle.classList.contains('edge') && document.elementFromPoint(ev.clientX,ev.clientY)===handle;
  function cancelPress() {
    if (press?.handle && press.moved) { ray = press.ray; paint(); }
    press = null;
  }
  stage.addEventListener('pointerdown',ev => {
    if (scene!==0 || ev.target.closest('.hud-tr')) return;
    if (press || !ev.isPrimary || ev.button!==0) return cancelPress();
    press = {id:ev.pointerId,x:ev.clientX,y:ev.clientY,handle:ev.target===handle,edge:onEdge(ev),ray};
    if (press.handle) handle.setPointerCapture(ev.pointerId);
  },true);
  stage.addEventListener('pointermove',ev => {
    if (press?.id!==ev.pointerId) return;
    if (!press.moved && !moved(ev)) return ev.stopImmediatePropagation();
    press.moved = true;
    if (!press.handle) return;
    const box = cv.getBoundingClientRect();
    const distances = handles.map(([x,y])=>Math.hypot(ev.clientX-box.left-x,ev.clientY-box.top-y));
    ray = distances.indexOf(Math.min(...distances));
    paint();
  },true);
  stage.onpointerup = ev => {
    if (press?.id!==ev.pointerId) return;
    const click = !press.moved && !moved(ev) && !press.edge && !onEdge(ev);
    press = null;
    if (click && scene===0) pickRay(ev);
  };
  stage.onpointercancel = stage.onlostpointercapture = cancelPress;
  handle.onkeydown = ev => {
    const next = {ArrowLeft:ray-1, ArrowDown:ray-1, ArrowRight:ray+1, ArrowUp:ray+1,
      Home:0, End:rays.length-1}[ev.key];
    if (next == null) return;
    ev.preventDefault();
    ev.stopPropagation();
    ray = Math.max(0,Math.min(next,rays.length-1));
    paint();
  };
  kit.chips($('notation'),'notation',id => {
    decimal = id==='decimal';
    paint();
  });
  $('now').addEventListener('input',stop);
  $('play').addEventListener('click',stop);
  document.addEventListener('keydown',ev => {
    if (ev.defaultPrevented && [' ','ArrowLeft','ArrowRight','Home','End'].includes(ev.key)) stop();
  });
  let initial = true;
  const cards = kit.cards($('presets'),{presets,notes,noteEl:$('presetNote'),tour:$('tour'),onPick(id) {
    cancelPress();
    const p = presets[id];
    scene = ids.indexOf(id);
    stage.classList.toggle('still',scene===4);
    showCameraTools(false);
    camera.hidden = scene===4 || TRV.still;
    table.hidden = scene!==4;
    stage.classList.toggle('telescope',scene===3);
    $('ctlPanel').hidden = scene !== 0 && scene !== 2;
    $('notation').hidden = scene!==2;
    $('rayControl').hidden = scene!==0;
    jump(p.start);
    const duration = initial || TRV.still ? 0 : 900;
    sc.view(views[scene],duration);
    transition = kit.tween(duration,e => clock.set(p.start+(p.still-p.start)*e));
    initial = false;
  }});
  const copy = document.querySelector('.drawer-evidence');
  for (const item of $('evidence').children) {
    if (item.matches('h2, #infoBtn')) continue;
    const clone = item.cloneNode(true);
    clone.removeAttribute('id');
    clone.querySelectorAll('[id]').forEach(el => el.removeAttribute('id'));
    copy.append(clone);
  }
  TRV.drawer({drawer:$('drawer'),open:$('infoBtn'),close:$('drawerClose')});
  // While the modal drawer is open the page behind it is inert and Tab stays inside the sheet.
  const drawerEl = $('drawer'), appEl = $('app');
  function syncDrawerModal() {
    const wasInert = appEl.inert;
    if (!drawerEl.hidden) {
      appEl.inert = true;
      appEl.setAttribute('aria-hidden','true');
      return;
    }
    appEl.inert = false;
    appEl.removeAttribute('aria-hidden');
    // The shell focuses #infoBtn while #app is still inert, so give the focus back once #app is live.
    const active = document.activeElement;
    if (wasInert && (!active || active===document.body || drawerEl.contains(active))) $('infoBtn').focus();
  }
  new MutationObserver(syncDrawerModal).observe(drawerEl,{attributes:true,attributeFilter:['hidden']});
  syncDrawerModal();
  const DRAWER_FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  document.addEventListener('keydown',ev => {
    if (drawerEl.hidden || ev.key!=='Tab' || ev.altKey || ev.ctrlKey || ev.metaKey) return;
    const items = [...drawerEl.querySelectorAll(DRAWER_FOCUSABLE)]
      .filter(el => el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden');
    if (!items.length) { ev.preventDefault(); $('drawerClose').focus(); return; }
    const first = items[0], last = items.at(-1), active = document.activeElement;
    if (active === (ev.shiftKey ? first : last) || !drawerEl.contains(active)) {
      ev.preventDefault();
      (ev.shiftKey ? last : first).focus();
    }
  },true);
  window.WORMHOLE_DEBUG = {walk, get state() {
    return structuredClone({id:ids[scene],t:clock.t,playing:clock.playing,ray,decimal,rays,positions,chairs,
      rotation,spatial,channels,rootVisits,
      aperture:aperture(),mask,values,levels,level:level(),word,chain,matrix:matrix()});
  }};
  window.TRV_THUMB = async () => {
    await kit.ready();
    paint.now();
  };
  cards.pick(cards.initial(ids[0]));
})();
