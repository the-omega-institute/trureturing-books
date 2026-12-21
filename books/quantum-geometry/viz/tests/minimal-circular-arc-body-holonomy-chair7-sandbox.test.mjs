import assert from 'node:assert/strict';
import { cjkLeftovers, openStill, overflowX, session, settle, stageFirstChecks, stageView, until } from '../../../../tools/node/viz-testkit.mjs';
import { readRegistry, resolveBook } from '../../../../tools/node/viz-common.mjs';
import { boundary, cayley, frame, skeleton, spinor, transport } from '../minimal-circular-arc-body-holonomy-chair7-sandbox/main.js';

const book = 'quantum-geometry';
const id = 'minimal-circular-arc-body-holonomy-chair7-sandbox';
const entry = readRegistry(resolveBook(book)).visualizations.find(v => v.id===id);
const answers=['6 − 12 + 8 = 2','(-30, -32, 24, 40, 50)','w1 = (0, 0, 1)','q^4 = −64','12 = 3 + 9'];
const presets = [
  "flat-cube-to-12arc-minimal-body-morph",
  "two-arc-cayley-rational-sphere-cascade",
  "octant-loop-90deg-vector-holonomy",
  "spinor-quat-minus64-plus4096-double-cover",
  "punctured-chair7-throat42-3plus9-split"
];
const examples = [
  [1,1,[0,0,4,4,4]], [1,2,[0,-6,8,10,10]],
  [2,3,[-30,-32,24,40,50]], [3,5,[-208,-144,60,156,260]]
];

// Square the Gaussian integers 1+ui and 1+vi by repeated complex multiplication.
// All the expected coordinates, norms and quaternion powers are exact integers.
function exactChecks() {
  const complex = ([x,y],[a,b]) => [x*a-y*b,x*b+y*a];
  for (const [u,v,expected] of examples)
    assert.deepEqual(cayley(u,v).tuple,expected.map(BigInt),'Cayley tuple');
  for (let u=0n; u<=5n; u++) for (let v=0n; v<=5n; v++) {
    const [x,y]=complex([1n,u],[1n,u]), [p,r]=complex([1n,v],[1n,v]);
    const scale=1n+v*v, D=y*scale, R=(1n+u*u)*scale;
    assert.deepEqual(cayley(u,v),{
      tuple:[x*scale,y*p,y*r,D,R],meridian:R*R,slice:D*D,sphere:R*R
    },'Cayley identities');
  }

  let loop=[1,0], circle=[1,0];
  for (let n=0; n<=8; n++) {
    const [y,z]=[[1,0],[0,1],[-1,0],[0,-1]][n%4];
    assert.deepEqual(transport(n),{w:[0,y,z],inner:y,outer:[z,0,0],angle:n*90},'vector return');
    const s=spinor(n);
    assert.deepEqual(s.q,[2,2,0,0],'quaternion order');
    assert.equal(s.norm2,8);
    assert.deepEqual(s.loop,[...loop,0,0],'octant power');
    assert.deepEqual(s.circle,[circle[0],0,0,circle[1]],'single-circle power');
    loop=complex(loop,[2,2]);
    circle=complex(circle,[1,1]);
  }
  assert.deepEqual([4,8].map(n => [spinor(n).loop[0],spinor(n).circle[0]]),[[-64,-4],[4096,16]]);

  for (const open of [false,true]) {
    const body=skeleton(open);
    assert.deepEqual([body.poles.length,body.edges.length,body.cells.length,body.chi],open?[6,12,7,1]:[6,12,8,2]);
    assert.equal(body.cells.some(c => c.every(x => x===1)),!open,'positive octant');
    const pairs=new Set();
    for (const {a,b,incidence,parity} of body.edges) {
      const pole = p => (p.findIndex(x => x!==0)+1)*p.reduce((sum,x) => sum+x,0);
      const i=pole(a), j=pole(b);
      assert.notEqual(Math.abs(i),Math.abs(j));
      pairs.add([i,j].sort().join('/'));
      const collar=open && i>0 && j>0;
      assert.deepEqual([incidence,parity],collar?[1,1]:[2,0],'arc incidence');
    }
    assert.equal(pairs.size,12);
    assert.deepEqual([body.rank,body.nullity],open?[3,9]:[0,12],'diagonal projection');
  }
  console.log('PASS  exact arithmetic, all 36 Cayley inputs, 9 loop counts, both boundary projections');
}

// Only the rendering layer uses approximate coordinates.
function geometryChecks() {
  const close = (a,b) => Math.abs(a-b)<1e-9;
  const dot = (a,b) => a.reduce((sum,x,i) => sum+x*b[i],0);
  for (const {a,b} of skeleton(false).edges) {
    const cube=[0,0.5,1].map(t => boundary(a,b,t,0));
    assert.ok(cube[0].every((x,i) => close(x+cube[2][i],2*cube[1][i])),'flat edge');
    assert.ok(cube[0].every(x => close(3*x*x,1)),'cube corners');
    for (const t of [0,0.25,0.5,0.75,1]) {
      const p=boundary(a,b,t,1);
      assert.ok(close(dot(p,a),Math.cos(t*Math.PI/2)) && close(dot(p,b),Math.sin(t*Math.PI/2)),'quarter arc');
    }
  }
  for (let k=0; k<24; k++) {
    const {point,tangent}=frame(k/3);
    assert.ok(close(point[k%3],1),'ordered arc endpoints');
    const mid=frame((k+0.5)/3);
    assert.ok(close(dot(mid.point,mid.tangent),0) && close(dot(mid.tangent,mid.tangent),1));
    const normal=(k+2)%3;
    assert.ok(close(mid.tangent[normal],tangent[normal]),'constant geodesic normal component');
    if (k%3===0) assert.ok(close(dot(tangent,transport(k/3).w),1));
  }
  console.log('PASS  cube edges, quarter arcs and 24 geodesic segments');
}

async function inkBounds(page) {
  return page.evaluate(() => {
    TRV.kit.flush();
    const canvas=document.querySelector('canvas.solid-gl') || document.querySelector('#cv');
    const {width:w,height:h}=canvas;
    const copy=document.createElement('canvas');
    copy.width=w;
    copy.height=h;
    const ctx=copy.getContext('2d');
    ctx.drawImage(canvas,0,0);
    const pixels=ctx.getImageData(0,0,w,h).data;
    let left=w, right=-1, top=h, bottom=-1;
    for (let i=0; i<w*h; i++) {
      if (pixels[i*4+3]===0) continue;
      const x=i%w, y=Math.floor(i/w);
      left=Math.min(left,x);
      right=Math.max(right,x);
      top=Math.min(top,y);
      bottom=Math.max(bottom,y);
    }
    const rect=canvas.getBoundingClientRect();
    const title=document.querySelector('.hud-tl').getBoundingClientRect();
    const legend=document.querySelector('.hud-bl').getBoundingClientRect();
    const clearHud=rect.top+top*rect.height/h>title.bottom && rect.top+(bottom+1)*rect.height/h<legend.top;
    return {extent:[(right-left+1)/w,(bottom-top+1)/h],clearHud,clipped:left<=0 || top<=0 || right>=w-1 || bottom>=h-1};
  });
}

async function narrow(T,lang,width) {
  const page=await T.newPage();
  await page.setViewportSize({width,height:500});
  for (const preset of presets) {
    await T.goto(book,id,'?embed=1&lang='+lang+'&preset='+preset,page);
    await page.evaluate(() => document.fonts.ready);
    await settle(page);
    assert.equal(await page.locator('[data-preset][aria-pressed=true]').getAttribute('data-preset'),preset);
    if (lang==='en') assert.deepEqual(await cjkLeftovers(page),[]);
    for (const scale of [1,1.18]) {
      if (scale>1) {
        await page.evaluate(factor => {
          for (const el of document.querySelectorAll('.hud-tl .big,.hud-tl .sub,.hud-bl'))
            el.style.fontSize=parseFloat(getComputedStyle(el).fontSize)*factor+'px';
        },scale);
        await settle(page);
      }
      const view=await stageView(page,'#stage',true);
      const {extent,clearHud,clipped}=await inkBounds(page);
      const x=await overflowX(page);
      const label=[lang,width,preset,scale,extent.map(a => a.toFixed(3)).join('×')].join(' ');
      T.check(label+' clearHud='+clearHud+' overflowX='+x,
        extent.every(a => a>=0.54) && !clipped && clearHud && x===0 && !view.hud.length && !view.layout.length,
        JSON.stringify({view,clipped}));
    }
  }
  await page.close();
}

async function drawerChecks(T,p,lang) {
  const dialog=p.getByRole('dialog');
  const focused=selector => p.locator(selector).evaluate(el => el===document.activeElement);
  const inert=() => p.locator('.app').evaluate(el => el.inert);
  const open=async () => {
    await p.locator('#infoBtn').press('Enter');
    assert.ok(await dialog.isVisible() && await inert() && await focused('#closeInfo'));
  };
  const closed=async () => {
    assert.ok(await dialog.isHidden() && !await inert() && await focused('#infoBtn'));
  };
  await open();
  assert.equal(await dialog.getAttribute('aria-modal'),'true');
  assert.ok(await dialog.locator('.sheet').evaluate(el => el.scrollWidth<=el.clientWidth));
  if (lang==='en') {
    assert.deepEqual(await cjkLeftovers(p),[]);
    assert.doesNotMatch(await p.innerText('body'),/[\u3000-\u303f\u3400-\u9fff\uff00-\uffef]/u);
  }
  const gids=entry.lean.map(ref => ref.gid);
  assert.equal(gids.length,22);
  assert.equal(new Set(gids).size,22);
  const groups=await dialog.locator('.lean:has(a[data-lean-gid])').evaluateAll(boxes =>
    boxes.map(box => [box.hasAttribute('data-axiom-free'),
      [...box.querySelectorAll('a[data-lean-gid]')].map(a => a.dataset.leanGid)]));
  assert.deepEqual(groups,[[true,gids.slice(0,8)],[false,gids.slice(8)]]);
  const badge=dialog.locator('.lean.open .ok');
  assert.equal(await badge.innerText(),'OPEN');
  assert.ok(await badge.evaluate(el => {
    const probe=document.createElement('span');
    probe.style.color='var(--warn)';
    el.append(probe);
    const matches=getComputedStyle(probe).color===getComputedStyle(el).color;
    probe.remove();
    return matches;
  }));
  const links = await p.locator(`#drawer .${lang} a[target="_top"]`).evaluateAll(
    anchors => anchors.map(a => [a.textContent.trim(), a.getAttribute('href')]));
  assert.deepEqual(links, [
    ['§29.14', `../../${lang}/ch29-s14-what-is-the-minimal-circular-arc-body-oksg-skeleton-holonomy-and-chair7-throat.html#sec-ch29-minimal-circular-arc-body-oksg-skeleton-holonomy-chair7`],
    ['A208', `../../${lang}/appendix-a-s03-verbatim-ledger.html#sec-appendix-a-verbatim-ledger`]
  ], lang + ' drawer links');
  const noSection = p.locator('#drawer a[data-lean-gid="D5/S3/ConceptDynamics/Topology/CircleDoubleCoverNoSection.no_continuous_global_section"]');
  assert.deepEqual(await noSection.allTextContents(), ['no_continuous_global_section']);
  await p.keyboard.press('Shift+Tab');
  assert.ok(await focused(`#drawer a[data-lean-gid="${gids.at(-1)}"]`));
  await p.keyboard.press('Tab');
  assert.ok(await focused('#closeInfo'));
  await p.keyboard.press('Tab');
  assert.ok(await focused(`#drawer .${lang} a[href*="ch29-s14"]`));
  await p.keyboard.press('Escape');
  await closed();
  await open();
  await p.click('#closeInfo');
  await closed();
  await open();
  await dialog.click({position:{x:2,y:2}});
  await closed();
  T.check(lang+' '+p.viewportSize().width+' drawer, ordered baselines, Tab cycle and focus restoration',true);
}

async function phoneAndStills(T,lang) {
  const p=await T.open(book,id,'?lang='+lang,{viewport:{width:390,height:844}});
  await settle(p);
  await drawerChecks(T,p,lang);
  for (const [i,preset] of presets.entries()) {
    await p.click(`[data-preset="${preset}"]`);
    await p.locator('#stage').scrollIntoViewIfNeeded();
    await settle(p);
    const ink=await inkBounds(p);
    assert.ok(!ink.clipped && ink.clearHud && ink.extent.every(a => a>0.4),JSON.stringify(ink));
    assert.equal(await overflowX(p),0);
    assert.equal(await p.innerText('#hero'),answers[i]);
    if (lang==='en') assert.deepEqual(await cjkLeftovers(p),[]);
    const still=await openStill(T,book,id,preset,lang);
    assert.equal(await still.textContent('#hero'),answers[i]);
    await still.context().close();
  }
  await p.context().close();
  T.check(lang+' 390×844 phone and five cited stills',true);
}

async function controls(T,lang) {
  const p=await T.goto(book,id,'?lang='+lang);
  await settle(p);
  assert.deepEqual(p.viewportSize(),{width:1440,height:900});
  assert.deepEqual(entry.presets,presets);
  assert.deepEqual(await p.locator('[data-preset]').evaluateAll(cards =>
    cards.map(card => [card.dataset.preset,card.querySelector('.cn.zh').textContent,card.querySelector('.cn.en').textContent])),
    presets.map(key => [key,entry.preset_titles[key].zh,entry.preset_titles[key].en]));
  await drawerChecks(T,p,lang);
  const hero=() => p.innerText('#hero');
  const choose=i => p.click('[data-preset="'+presets[i]+'"]');
  const press=(selector,key) => p.locator(selector).press(key);
  const camera=() => p.evaluate(() => ({...TRV.solids[0].cam}));
  const before=await camera();
  const {x,y,width,height}=await p.locator('#stage').boundingBox();
  await p.mouse.move(x+width/2,y+height/2);
  await p.mouse.down();
  await p.mouse.move(x+width*0.65,y+height*0.6,{steps:4});
  await p.mouse.up();
  await p.mouse.wheel(0,-60);
  assert.ok(await until(p,z => TRV.solids[0].cam.zoom>z,before.zoom));
  const after=await camera();
  assert.notEqual(before.yaw,after.yaw);
  await press('#stage','w');
  assert.ok((await camera()).pitch>after.pitch);
  await press('#stage','-');
  assert.ok((await camera()).zoom<after.zoom);
  for (const [i,preset] of presets.entries()) {
    await choose(i);
    await settle(p);
    const ink=await inkBounds(p);
    assert.ok(!ink.clipped && ink.clearHud && ink.extent.every(a => a>0.4),JSON.stringify(ink));
    assert.equal(await hero(),answers[i]);
    assert.equal(await p.locator('.key').count(),1);
    assert.ok(await p.locator('#readouts dd').count()<=6);
    const ledger=await p.innerText('#readouts');
    if (i===4) {
      assert.doesNotMatch(ledger,/rank|nullity|π_macro|秩|零度/i);
      assert.deepEqual((await p.locator('#readouts dd').allTextContents()).slice(1,4),[
        '3 '+(lang==='en'?'arcs':'条弧')+' · inc = 1 (mod 2)',
        '9 '+(lang==='en'?'arcs':'条弧')+' · inc = 2 ≡ 0 (mod 2)',
        '7 × 3 = 21 '+(lang==='en'?'incidences':'次关联')
      ]);
    }
    await p.click('[data-lens=model]');
    assert.ok(await p.isVisible('#model'));
    assert.equal(await p.innerText('#readouts'),ledger);
    if (i===4) {
      assert.match(await p.innerText('#modelNote'),lang==='en' ? /π_macro.*Rank 3.*Nullity 9/ : /π_macro.*秩 3.*零度 9/);
      await p.click('#puncture');
      assert.match(await p.innerText('#modelNote'),lang==='en' ? /Rank 0.*Nullity 12/ : /秩 0.*零度 12/);
      assert.match(await p.innerText('#readouts'),/8 × 3 = 24/);
      await p.click('#puncture');
      assert.equal(await p.innerText('#readouts'),ledger);
    }
    if (lang==='en') assert.deepEqual(await cjkLeftovers(p),[]);
    await p.click('[data-lens=num]');
    assert.ok(await p.isHidden('#model'));
    assert.equal(await overflowX(p),0);
    T.check(lang+' '+preset+' desktop, ledger and lens',true);
  }
  await choose(0);
  await press('#lambda','Home');
  assert.equal(await hero(),'8 − 12 + 6 = 2');
  await press('#lambda','ArrowRight');
  assert.equal(await hero(),'λ = 0.01');
  await choose(1);
  for (const [i,[,,expected]] of examples.entries()) {
    await p.locator('#stops button').nth(i).click();
    assert.equal(await hero(),'('+expected.join(', ')+')');
  }
  await press('#u','Home');
  await press('#v','Home');
  assert.equal(await hero(),'(1, 0, 0, 0, 1)');
  await choose(2);
  await p.click('#rew');
  await press('#stage',' ');
  assert.ok(await until(p,() => document.getElementById('lam').valueAsNumber>0));
  await press('#stage',' ');
  await press('#loops','Home');
  for (let n=1; n<=8; ++n) {
    await press('#loops','ArrowRight');
    const expected=['0, 1, 0','0, 0, 1','0, -1, 0','0, 0, -1'][n%4];
    assert.equal(await hero(),'w'+n+' = ('+expected+')');
  }
  await choose(3);
  await press('#stage','End');
  assert.equal(await hero(),'q^8 = +4096');
  assert.match(await p.innerText('#readouts'),/\+16/);
  await choose(4);
  await p.click('#puncture');
  assert.equal(await hero(),'12 = 0 + 12');
  await p.click('#puncture');
  assert.equal(await hero(),'12 = 3 + 9');
  T.check(lang+' interactive controls, pointer orbit, zoom, keyboard, transport and puncture',true);
}

exactChecks();
geometryChecks();
const T=await session();
try {
  await stageFirstChecks(T,book,id,{solid:true});
  for (const lang of ['en','zh']) {
    await controls(T,lang);
    await phoneAndStills(T,lang);
    for (const width of [334,360]) await narrow(T,lang,width);
  }
} catch (error) {
  T.check('sandbox assertions',false,error.stack);
} finally {
  T.check('zero console, page and request errors',T.errors.length===0,T.errors.join(' | '));
  await T.finish();
}
