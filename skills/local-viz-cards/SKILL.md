---
name: local-viz-cards
description: 修改或新增《量子计算的几何直觉》的交互可视化、在章节里引用实验卡时使用：本书各交互页面的颜色用语、每张实验卡讲什么、哪一章引用了哪张卡，以及增删卡片后必须同步的地方。方法本身见模板技能 book-viz。
---

# 本书的可视化卡片与引用

制作方法、版式与质量门以模板技能 `skills/book-viz/SKILL.md` 为准，本文件只记录本书自己的约定。执行载体见 `PROJECT.md` 第 6 节。

## 颜色与用语（全书一致）

| 颜色 | 只表示 | 正文与图注里的说法 |
| --- | --- | --- |
| 青色 | 内积、共线的部分、清单里的东西、正的差；第三十章与终章的页面里是“留在里面的那一半”：梯度那一半、窗口里的点、落在观测窗里的步 | “青色的线”“影子”“青色的点” |
| 品红 | 外积、垂直撑开的部分、逃出清单的东西、负的差；第三十章与终章的页面里是“另一半与界限”：兰姆那一半、贴边的点、最长的间隔、最近的面 | “品红的面积”“缝”“品红的点” |
| 琥珀 | 当前的态、当前这一步、读头 | “琥珀色的箭头” |
| 紫色 | 转轴、体积、旋子 | “紫色的体积” |
| 绿色 | 只给 Lean 已验证的陈述 | 不用来画别的 |

图注用与页面图例相同的词：页面写“线”“面积”，图注就不写“投影分量”“二向量模长”。

## 统一版式与交互范式（以 `triadic-nameless-sandbox` 为基准）

全书所有交互可视化页面严格统一为 `triadic-nameless-sandbox` 的三栏暗色实验室布局与交互契约，禁止新增异构骨架：

1. **三栏暗色实验室壳层（`.app.lab`）**：左栏 `#rail` 放置可选双透镜切换（`.lens-toggle`）与递进实验卡（`button.preset`）；中栏由占主体的交互舞台 `#stage`、紧随舞台外下方的对照小图条 `.strip` 与底部播放时间轴 `.bar` 组成；右栏 `#evidence` 放置顶部的原理抽屉按钮 `#infoBtn`、实时参数滑块/读数与依据分层框（`.lean`、`.lean.argued`、`.lean.num`、`.lean.model`、`.lean.open`）。严禁改写 `.app.lab` 主网格列结构或另起双栏/悬浮顶栏布局，严禁把 `.strip` 辅助图塞进 `#stage` 内部挤压三维视口，严禁在实验室页面混入 `data-tr-palette` 浅色模式切换。
2. **同核递进实验卡与投影琥珀手柄**：多张实验卡围绕同一个实时几何/代数计算核（可用 `Map` 缓存纯函数解算结果）逐层递进展开，不拼凑彼此脱节的独立小图；三维实体舞台（`kit.solid`）上的主抓手经相机投影同步一枚同心琥珀光晕按钮 `<button class="handle">`，拖动手柄与拨动滑块双向实时联动；内部边界相消或跨层级过渡优先提供连续混合参数 $\lambda \in [0, 1]$，让读者亲手拉动抵消与闭合过程。
3. **容器自适应叠层与非滚动暂停测试**：在舞台容器上启用 `container-type: size`，中窄容器或书内嵌入高度下自动精简角标叠层（`.hud`）以零遮挡让出主画面；浏览器测试对启用 `kit.autoplay` 的页面暂停播放时，通过 DOM 属性判定触发 `#play` 而非直接滚动点击，防止中窄视口下把 `#stage` 滚出首屏。

## 页面与它们的卡

下表按登记表（`books/quantum-geometry/viz/visualizations.json`）的顺序排列。

| 页面 | 一句话 | 卡（`preset`） |
| --- | --- | --- |
| `qubit-geometry` | 粒子是线，波是面积，两者是同一个几何积的两个投影 | `area` `half` `phase` `hadamard` `hzh` `turn2` `poles` |
| `sphere-escape` | 以为把球封住了，总还有一点留在外面 | `diagonal` `split` `absorb` `pointer` `liuhui` `zu` `thirteen` |
| `pythagoras-number-escape` | 线上的误差可以趋于零，面积上的缺口至少一格 | `hippasus` `locked` `five` `seven` `count` `sato` |
| `timeless-causal-crystal` | 两条余弦锁住第三条的窗口，观察者只能在窗口里选点 | `window` `impossible` `right` `crystal` `field` `thread` `sos` `wilderness` |
| `navier-stokes-p-np` | 对流项拆成梯度与兰姆两半；涡管被拉细（受光的实体管：截面按 A(t) 画，管面由灰到品红表示 ω = Γ/A，青色亮环是环量回路，出发时的管留作淡影与虚线圈；伯格斯涡核按精确解趋向 R∞ ∝ Re^(−½)，条带小图另画 K41 统计标度，两者不互推）；只看一部分的观察者得不到闭合 | `vortex` `flat` `strain` `burgers` `runaway` `mixed` |
| `eth-horizon-crossover` | 渐近更好的曲线要到视界之外才追上；单次抽样流矩阵的秩与四道割比较；过线的模态数有墙 | `human` `atoms` `cross` `constant` `bridge` `narrow` `geometric` |
| `spatial-attractor-deja-vu` | 忘掉起点，轨道还是落回同一对翅膀，一次次经过同一处 | `forget` `return` `shrink` `dimension` `fixed` `cycle` |
| `golden-cut-observer` | 窗口挪一挪，贴边的点翻转，深处的点留在原地 | `cut` `phason` `empire` `cassini` `returns` `narrow` `window` `gaps` `pi` |
| `repeated-projection` | 投一次，箭头只剩线上的影子；再投多少次，影子都不再动 | `twice` `fixed` `perp` `sum` `chain` |
| `bloch-noise` | 噪声把球往里压、往北推，却从不把球里的两个点拉开 | `shorten` `pinch` `dephase` `amp` `wide` `distance` `centre` |
| `double-slit-marker` | 路径记得越清，条纹越淡；两者落在同一个圆上，怎么读标记可以等落点到了再定 | `wave` `partial` `which` `delayed` `erase` `mixed` |
| `erasure-ledger` | 转动不记账；抹掉横着的那一份，系统的熵就多出这一份；把比特复位，这笔熵要化成热付给环境，只能多付，不能少付 | `pinch` `steps` `cycle` `bath` `copy` `dpi` |
| `speed-limit-zeno` | 翻过 90° 的墙快不过能量涨落；看得越勤越走不掉，可平均还是两步回来一次 | `equal` `three` `unequal` `strobe4` `strobe16` `mean` |
| `two-angle-addressing` | 先倾一次、再拧一次，就到得了球面上任何一点；两根轴斜着，只是要多转几次 | `tilt` `address` `pole` `skew` `narrow` `trotter` `three` `six` |
| `berry-loop` | 走一圈回来，箭头转过圈住的面积，内积连乘的相位只记下一半；整颗球上总有梳不平的一点 | `order` `octant` `equator` `reverse` `comb` |
| `pulse-area-virtual-z` | 包络下有多少面积，态就转多大的角；绕竖轴的那一转不发脉冲，只改后面脉冲的相位 | `carrier` `quarter` `gauss` `detune` `order` `vz` `sign` |
| `parameter-shift` | 左右各转 90° 取两个值，两值之差的一半正好是这一点的斜率；小步长差分在斜率非零处总差一点；f = cos θ、θ = 60°、h = 6°、每点发数相同时，它的标准差约是 ±90° 估计的 16 倍 | `shift` `anywhere` `step` `noise` |
| `equator-concentration` | 维数越高，球面上的点越挤在垂直于测量轴的赤道上，宽度按 1/√d 缩小 | `three` `width` `bound` `twenty` |
| `pairwise-shutter` | 快门每次只报“过”或“不过”；按得越多，“过”的比例越贴近两支箭头的夹角定下的权重 | `clicks` `right` `same` `opposite` `turn` `random` |
| `chsh-dial` | 四个余弦叠起来能越过 2，却越不过两侧张开的面积给的天花板；经典的隐方向怎么转都越不过 2 | `collinear` `sixty` `sweep` `tsirelson` `hidden` `arc` |
| `syndrome-decoding` | 校验只问相邻两个比特一不一致：亮起的灯指出翻了哪一个，翻回去，叠加原样回来；翻两个或翻相位，灯就指错或者不亮 | `single` `rooms` `mix` `two` `phase` |
| `braiding` | 交换两颗粒子，谁从前面过记在第三个方向上；反着交换一次就回来，同向交换两次回不来，三股的两种顺序落在同一处 | `over` `inverse` `twice` `yb` `close` `stabilize` `trefoil` `rack` |
| `walk-spreading` | 带着硬币相干地走，宽度按步数长大；掷硬币乱走，宽度只按步数的平方根长大 | `fifty` `width` `coin` `ring` |
| `gate-word-polytope` | 门字越长，落点越密，最大的缺口一级级缩小，却永远补不上 | `one` `three` `six` `nearest` `shrink` |
| `grover-reflections` | 照两面镜子，态就在同一个平面里朝目标转 2θ；整数步只能逼近，走多了会转过头 | `four` `eight` `over` `sqrt` |
| `phase-gears` | 逐级减半转速的齿轮给每一格拧出相位；周期梳子上的相位箭头首尾相接，不共振的绕成圈抵消，只剩周期留下的峰 | `basis` `cancel` `four` `dual` `read` `leak` |
| `rapidity-lightcone` | 推动只让事件沿双曲线滑动，光锥一动不动；绕路的世界线攒下的固有时更少 | `circle` `boost` `caliper` `cone` `scale` `light` `twins` `frames` |
| `lattice-gauge-loop` | 一条边上的相位可以拧成任意值；绕方格一圈的相位，顶点怎么拧都不动 | `twist` `chord` `anchor` `tree` `two` `plaquette` |
| `layered-network-cut` | 把边界上的一段切下来，割要从网络里面穿过；区间翻倍，割只多两三条腿 | `one` `four` `grow` `two` |
| `complexity-growth` | 熵几层就封顶，门数还一层层往上长；电路怎么排，层数都压不到 ⌊N/(κ+1)⌋ + 1 以下 | `saturate` `ceiling` `cv` `floor` `eight` `eleven` |
| `norm-lattice` | 换一组坐标去读，系数全变了，格点上的范数一个也没动；范数锁在 ±1 的点只能沿双曲线一格一格地跳 | `hex` `skew` `shear` `range` `norm` `pell` `units` |
| `euler-product-sieve` | 有限个素数乘起来总比 ζ 少一截：少的正是带着清单外素因子的整数，s 越靠近 1 少得越多 | `two` `near` `all` `five` `thirtyone` |
| `blade-multiplication` | 两块刀片相乘：重复的方向成对抵掉，剩下的是掩码的异或；正负号只看排好顺序要交换几次 | `e2e1` `square` `pseudo` `pauli` `vector` |
| `zyz-compile` | 绕 z、绕 y、再绕 z 转三段，乘出来只是一枚旋子：绕一根轴的一次转动 | `sandwich` `chain` `h` `fold` |
| `fixed-point-convergence` | 蛛网每绕一圈，误差乘上不动点处的斜率；连斜率一起读，几步就合拢；有理读数却总差一道缝 | `golden` `far` `rate` `circle` `newton` `rational` `ruler` |
| `mutual-observer-attractors` | 两人同时读对方，逐拍可以越过不动点，两拍一轮却从一侧锁进同一个 (θ*, θ*)；两段区间拉近，连通的割在 d_crit 处胜出 | `alone` `round` `apart` `transition` `connected` |
| `self-referential-table` | 同一张表，横着读是尺子，竖着读是被量的东西；拿它读它自己，读回来的还是它；碰歪一格，它自己回到一张幂等的表 | `reset` `expand_table` `full` `dual_read` `heal` `orthogonal_zero` |
| `quantum-fairness-ledger` | 没有特权的座位：照见是相互的，得一分就失一分，满额的纠缠与副本分不出第二份，从哪里出发都分到同样的份额 | `haar` `tradeoff` `cloning` `bell` `wstate` `ghz` `ergodic` |
| `spherical-degeneracy-radar` | 转一次与转两次，终点不同，有的观察者却读出同一个数；把这些读不出差别的人收集起来，只剩极轴上的那一对 | `meridian` `sweep` `tilted` `hops` `equator` `frames` `pullback` |
| `unified-field-slice` | 时钟与速度是同一个圆上的线与面积；在两个平面里来回转一圈回不到原处；视界割断几条边，跨界的纠缠就封顶在那里 | `polytope` `fixedpoint` `photon` `plaquette` `horizon` |
| `forgetting-rebirth-attractor` | 按内禀快度等步走，一格格逼近圆盘边界却永远到不了；按外部角度尺等步走，几步就撞上边界、擦表重来，绕成一只轮子 | `staircase` `klein_vs_poincare` `erase_reset` `quotient_fold` `cayley` |
| `pointer-ontology-deref` | 一格一格扫要走遍全表；路由树每条分支只拨动根到叶的 log₂N 个开关；零号槽里写着页目录自己的地址，解引用一次就回到自己 | `qram_tree` `linear64` `superpose` `four_loops` `self_map` `diagonal_hit` |
| `self-sustaining-spinor-flow` | 旋量夹住两块参考刀片，织出一根流向量与一块自旋面，三个平方始终相等；矢量转一圈就回来，旋量要转两圈 | `weave` `fierz` `turn360` `seam` `turn720` |
| `gram-causal-elliptope` | 多记一步历史，下一步能落的窗口就收窄一圈；所有主子式非负，才装得进同一个内积空间 | `elliptope` `narrow` `violate` `flat` |
| `dream-decoherence-unpinning` | 锚点剪掉位置之间的相干，各处的权重一格不动；放松锚点，或把每一份记录都逆转，条纹就回来——记录把两条路完全分开时回不来 | `waking` `blocks` `half_erase` `zero_overlap_fail` `quantum_eraser` `unpin_body` `wake_snap` |
| `meta-unification-compass` | 八家统一纲领在三根轴上各偏一侧；120 个转动加上它们的黄金缩小版，恰是 E₈ 的 240 个根，Q 全都等于 2 | `cube` `camps` `crystal` `icosians` `e8` `fold` |
| `hairy-ball-normal-escape` | 球面上贴着的箭头总留一个发旋：两个能合成一个，却消不掉；换成环面，或让箭头沿法向立起一点，才处处不为零 | `merge` `torus` `defect` `escape` |
| `dottie-fibonacci-spirals` | 负导数把一维递推拧成北东南西的回旋方格；弯曲圆弧把加法守恒换成勾股守恒 | `whirl` `twin` `pythagoras` `tilt` `zoom` `division` |
| `critical-mirror` | 零点四个一组，只有站在镜面上才缩成一对；对称本身锁不住零点 | `quartet` `cayley` `thin` `quartic` |
| `vortex-polygon` | 正负相间的点涡只在一个半径上静止；从六边形起推一下就按 e^(λt) 长大，正方形的谱全在虚轴上，整圈却会匀速转走 | `rest` `radius` `hexagon` `drift` |
| `entanglement-entropy-complexity` | 同一把偏迹剪刀切开整态：留在手里的纯度与跨割的纠缠永远勾股相加为 1，割断的键数定出局部还原的门账 | `pythagoras` `dottie` `arealaw` `volumelaw` `bellcut` `globaljoint` |
| `fairness-square-uncertainty-expansion` | 螺旋投到圆上只露一圈影子；两两比量要公平就得平方，平方折掉单基相位换来测不准，碰壁的余项长成新轴 | `helix-shadow` `horizon-limit` `fair-square` `phase-fold` `uncertainty-wedge` `time-expand` |
| `padic-prime-table-tree` | 换一株零进位的素数树查表：素数越大，扇出越宽、树越扁；无穷多颗素数把连续进位的悬崖挡在门外 | `cleavage` `hensel` `flatten` `unramified` `adelic` `euclid` |
| `dream-pre-decoherence-deja-vu` | 先选一把尺子切出未来的截面；夜里把前置逻辑提前捏成块对角，醒来未被新证据冲掉的一格零增熵直接命中 | `choose-context` `dream-precompile` `gram-funnel` `logic-upgrade-flush` `unimodular-reversal` `deja-vu-hit` |
| `pnp-lookup-degradation` | 把零步全知神谕表一级级加上物理限制：先长出进位延迟，再撑出全息球面、平方根干涉与擦除热，反过来读就是建表的路 | `oracle` `frougny` `bekenstein` `grover` `landauer` `ladder` |
| `observer-escape-ledger` | 有限引理快表把状态分成原像纤维：关掉冗余引理一根弦不漏，漏掉高阶奇偶就弹出跨格逃逸弦，无邻 1 语法守住黄金容量 | `hilbert` `novelty` `escape` `marginal` `zeckendorf` `dream` |
| `pisot-clifford-rauzy-sandtable` | 禁止连续满载把纵向的零进位前缀树与横向收缩的劳齐分形锁在同一枚算子上，跨切口的禁令定出纠缠秩与边界熵 | `zeckendorf` `kbonacci` `padic` `rauzy` `clifford` `self-reference` `entanglement` `entropy` |
| `quantum-interpretations-duel` | 密封的朋友实验室配远距贝尔对：同一组角度、环境规模与洛伦兹推动下，五种视角各自把账记在哪里 | `wigner-cut` `and-to-or` `born-unequal` `bell-epr` `time-horizon` `five-way-duel` |
| `coherence-handshake-causality` | 零读数是正交或反相相消，单向振幅配共轭回波才成公平握手，未来擦除分拣条纹而不改边缘总和 | `boolean-illusion` `born-handshake` `feynman-stationary` `tsvf-eraser` `gram-symmetry` `paradox-cancel` |
| `observer-consensus-decoherence` | 同一根轴能留下两端，散开的轴会把球一起压向中心；多份对齐记录在中间拉出平坦的冗余平台 | `isotropic-fog` `axis-consensus` `phase-gauge` `darwinism-plateau` `dual-wigner-bubbles` `new-axis-pioneers` |
| `comparison-oisc-engine` | 不预设坐标的两两比较拆出求同与存异：双向乘积在 Î² = −1 守住单位预算，二十八次比较显影出三维八角盒，装不下的残差立为新轴 | `oisc` `emergence` `uncertainty` `time-axis` `lookup` `budget-cone` |
| `spherical-trihedron-cell` | 正交一次与正交两次是同一块小弧面体的两个投影：沿棱看是一条直弧，沿墙走是拐 90° 的两步，多出鼓起的球面帽与撑开的体积砖 | `cell` `once-ridge` `twice-walls` `cap-excess` `gram-brick` `octant-limit` |
| `triadic-nameless-sandbox` | 两态比较的归一投影把第三顶点顶出原平面，转一圈切面主谓宾互换，撤去投影幕与标签只留两频呼吸的曲面 | `bootstrap-core` `cascade-corolla` `cyclic-triality` `ladder-fade` `noumenon-breath` |
| `berry-sector-path-sandbox` | 球心扇锥体积是弧顶面积的三分之一并定出半角相位，同一点在霍普夫圆纤维上记下不同来路，离散扇形连乘在驻相处锁成测地线 | `sector-volume` `hopf-fiber-lift` `stokes-wilson-duality` `pancharatnam-fan` `feynman-stationary` |
| `standing-wave-volume-sandbox` | 同一点汇聚多条来路相位，无理失配绕圈抵消成虚空，整圈锁相的闭合回路在加密采样下凝成具有排斥刚性的驻波体积 | `multi-phase-point` `circle-density-pushforward` `void-cancellation` `bohr-sommerfeld-quantization` `standing-volume-emergence` |
| `clifford-monad-tiling-sandbox` | 单枚圆弧体把点权、路径梯度、贝里相位与扇锥体积合一，多胞拼接时内部共享边界成对抵消、各阶几何量向外表面分流 | `monad-four-in-one` `gradient-path-phase-lock` `hodge-stokes-duality` `multicell-boundary-cancellation` `macroscopic-grade-sieve` |
| `reversal-diagonal-cascade-sandbox` | 一个维度装不下的残差与同点异相碰撞逐级撑开线、面、体与时间，追问来路触发对角逃逸并借二次正交切出可达核 | `gram-overflow-cascade` `time-from-phase-collision` `arrival-diagonal-escape` `reversal-dual-cut` `concept-obstruction-cascade` |
| `trihedron-rigidity-truss-sandbox` | 新旧概念两两可比织成全连通桁架：四连杆可晃而正四面体静定锁死三维，五点以上的冗余边化作雷吉铰链角亏与时序翻转 | `complete-graph-triangulation` `downward-irreducibility-lock` `floppy-c4-vs-rigid-k4` `maxwell-laman-polynomial` `regge-curvature-glow` |
| `quantum-arc-macro-integral-sandbox` | 微观量子步是带二阶矢高与双覆叠的极小圆弧微分元，万千圆弧经驻相相消与桶内捏合积分为惯性直线、力场轨道与热熵 | `arc-sagitta-ito` `quantum-three-hallmarks` `curve-stitches-straight` `force-from-phase-gradient` `calculus-duality-zoom` |
| `triadic-arc-field-loop-sandbox` | 同一枚极小圆弧按一、二、三阶展开成线粒子、面波与体场，体场的驻相与傅里叶聚焦又反过来生出定域粒子 | `arc-seed-triad` `line-particle-worldline` `surface-wave-sagitta` `volume-field-condensation` `reversal-field-to-particle` |
| `octave-point-volume-field-sandbox` | 三维外代数的 1—3—3—1 回文与霍奇对偶把本层闭合体积归零为下一层的点，格林互逆与紫外穿衣让粒子与场互为表里 | `pascal-hodge-1331` `octave-helix-zoom` `green-yukawa-reciprocity` `dressed-uv-cutoff` `position-momentum-duality` |
| `lorentz-pseudoscalar-sm-octave-sandbox` | 三维体积伪标量平方给出洛伦兹负号与固有时驻波预算，标准模型 1—2—3 规范群、色禁闭与汤川核力沿八度跨层接力 | `pseudoscalar-minus-sign` `proper-time-budget-cone` `sm-123-gauge-grades` `color-confinement-baryon` `pion-yukawa-octave-handoff` |
| `quantum-gate-cosmic-tower-sandbox` | 非对易单比特门换位与双比特纠缠门直接张开极小圆弧体，按 1—3—3—1 四拍语法贯通六层概念塔并经 4π 莫比乌斯带归零 | `gate-commutator-trihedron` `entangling-segre-escape` `octave-1331-grammar` `six-tier-cosmic-tower` `mobius-ouroboros-closure` |
| `coset-breaking-conservation-tower-sandbox` | 对称破缺与诺特守恒共分同一笔勾股比较预算，戈德斯通流经希格斯 2 + 1 = 3 或 Skyrmion 拓扑缠绕闭合成体并串起五塔接力 | `pythagorean-coset-ledger` `goldstone-vs-higgs-closure` `skyrmion-baryon-winding` `superconductor-crystal-meissner` `five-family-cascade-relay` |
| `uncompleted-horizon-sandbox` | 每写入一条平权查表答案就撑开一块新弧面体与更多未比对的边，满射目录的对角槽劈开分离亏损，把完成态推成永不合拢的滚动地平线 | `bootstrap-ledger` `lawvere-godel` `ordinal-spiral` `bidirectional-parallax` `frozen-omniscience` |
| `stereographic-relativization-sandbox` | 向北极盲点靠近的有限微弧在球极平面上被拉成球外有球的发散螺旋，旋转神谕切面在折叠与追逐之间切换，两枚标签在原点双双放下 | `blindspot-divergence` `compact-homotopy` `oracle-collapse` `oracle-chase` `tetralemma-rest` |
| `bounded-horizon-thermodynamics-sandbox` | 视界切断几条嵌套纠缠弧就生出多少切口熵，全看见与零纠缠都归零，模流绕切口转出有效温度并在冻石与热寂之间显出余弦不动点稳态 | `omniscient-zero` `isolated-zeno` `horizon-page-curve` `modular-unruh-heat` `dottie-living-steady` |
| `gram-window-consensus-sandbox` | 每多记一条历史记录就多加一顶相干球冠把可行走廊越收越窄直至锁死，遗忘最旧记录重开走廊，两人同步遗忘才修复共享共识 | `schur-cap-corridor` `golden-triangle-m3` `overconstrained-lock-m9` `forgetting-reopen` `dual-window-consensus` |
| `roundtrip-born-imaginary-blindspot-sandbox` | 单程投影只给影子 cos θ，往返回到自身轴 I 才读出玻恩回声 cos²θ；垂直于 I 的盲平面在 I 上恒读 0，转进盲区的那一下就是虚数 i | `radar-roundtrip-born` `azimuth-cone-blindspot` `observer-first-person-90` `imaginary-double-turn` `schrodinger-arc-engine` |
| `prelude-dimensions` | 影子少一维，同一个位置可以藏着不同的运动 | `head-on` `shadow` `compare` `latitude` `normal` `average` `cosine` |
| `scattering-temporal-bridge` | 势垒内两支指数解共同输运守恒流；时间路径完全相消需要等幅、反相与不可分辨 | `barrier` `opaque` `cancel` `marked` |
| `zeta-spectrum-lab` | 有限相量、对称零点模型与有限零点谱各有边界，不能由一张图跨到黎曼猜想 | `domain` `partial` `quartet` `powers` |
| `arithmetic-schur-lab` | 同一整除网络上，精确消元保住终端块，顺序改变填充；带号轨道另有支撑与相对信号范数的必要预算 | `natural` `leaf` `drop` `square` `budget` |
| `trihedron-chord-pivot-tunneling-sandbox` | 极小圆弧体里走平直内割弦比外凸顶盖弧与两面正交侧壁都短，每 k 个边界点凝成一颗枢轴向球肚逐层下沉 | `walls-dijkstra-tax` `cap-wavefront-relax` `flat-chord-tunnel` `holographic-pivot-cone` `resonant-pivot-relay` |
| `imaginary-chord-temporal-double-slit-sandbox` | 势垒里动量转过 90° 潜入虚平面 i 化作不绕圈的内割弦，两道阿秒时间快门让同一颗电子在能谱上与自己干涉 | `classical-real-wall` `ninety-deg-imaginary-chord` `temporal-double-slit-comb` `attosecond-tunnel-self-interference` `zeno-midway-probe-collapse` |
| `riemann-prime-arc-path-integral-sandbox` | 每个整数 n 是一支抬到作用量 ln n 高度的复合路径箭头，临界线零点处延拓竖轴穿过原点 O 且地上正逆双壳两两重合，韦伊显式对偶把前 50 对零点驻波叠成素数阶梯 | `euler-dirichlet-phasor-spiral` `critical-zero-cancellation` `off-line-shell-imbalance` `weil-explicit-prime-staircase` |
| `arithmetic-pivot-resonant-tunneling-sandbox` | 复平面临界带地形对比一维硬截断 M = 19 图兰越界零点、单级磨光器 θ = 4/7 色散墙与分块舒尔补枢轴及多级凯莱反复平方中继 | `turan-zeno-hard-cutoff` `mollifier-four-sevenths-wall` `block-schur-pivot-mera` `fabry-perot-rogue-explosion` |
| `hilbert-concept-ledger-3d-cap-sandbox` | 混编 15 维空间展开五颗三维概念球；局域账本的 6 个数看不见 9 个相关；霍奇星号只在 d = 3 把旋度送到一根轴；无穷模塔在 ε<sub>self</sub> 处停机 | `hypercube-illusion-unfold` `space-color-joint-ledger` `motion-rot-scale-trans-triad` `hodge-curl-field-cap-3d` `unhalted-infinity-truncation` |
| `af-gut-arc-field-unification-sandbox` | 四种力是同一枚 ΔT<sub>ε</sub> 原胞外的四片圆弧壳；单圈跑动在 log<sub>10</sub>(μ<sub>12</sub>/GeV) = 13.0060 处给 sin²θ<sub>W</sub> = 3/8，N<sub>c</sub> = 3 是两条曲线唯一的交点，账本连续收成单胞 | `concentric-four-field-monad` `weinberg-angle-rg-running` `higgs-cross-concept-zitterbewegung` `einstein-pythagorean-clock-balance` `afgut-ledger-split-vs-unify` |
| `arc-body-calculus-sandbox` | 每一步都是模长为 1 的极小圆弧旋子：切弦在横向、矢高在轴向，竖直处斜率爆掉而旋子照转，复步不相减，粗糙度降到 1/2 时矢高总和锁到 ½σ₀²T，有限网格上内棱正反相消使斯托克斯一步不差 | `osculating-rotor-vs-tangent` `blind-zone-complex-step` `roughness-ito-phase-transition` `finite-mesh-stokes-cancellation` `coboundary-d2-zero-closed-shell` |
| `self-reference-pentad-sandbox` | 同一个不动点方程 x* = F(x*) 横跨查表路径压缩、余弦实虚等长蛛网、本征相位与收缩信道、15 → 1 门蒸馏三次方提纯及对角翻转逃逸 | `pointer-path-compression` `dottie-real-imag-spiral` `eigenstate-channel-anchor` `fifteen-to-one-gate-distill` `lawvere-diagonal-escape` |
| `self-halting-spectral-time-river-sandbox` | 自定精度帽让余弦迭代有限步停机，帽下余项转 90° 折入时间长河逐拍浮出，幂迭代与换基瑞利权重重排主次并借频闪检查留住主干 | `precision-agency-window` `time-river-orthogonal-fold` `power-iteration-spectral-sort` `basis-rayleigh-attention` `zeno-basis-sculpting` |
| `universal-clock-gravity-dilation-sandbox` | 全宇宙同转一枚主频飞轮 ν₀，光锥锁定有限拍精度下界，空间跳址与全息质量纠缠按勾股预算分流固有时帧率并在视界处饱和 | `light-cone-precision-floor` `kinematic-address-split` `holographic-mass-load` `equivalence-dual-flywheel` `horizon-saturation-lock` |
| `unified-arc-forces-planck-sandbox` | 同一枚极小圆弧体胞内按 1—2—3 维展开电磁盲面相位、弱双覆叠汤川壳与强色三轴通量管，胞间雷吉角亏与钟载折射引力在普朗克能标退回单胞会师 | `u1-blind-phase-fiber` `su2-chiral-double-cover` `su3-color-flux-confinement` `regge-gravity-clock-refraction` `planck-scale-convergence` |
| `uniform-field-observer-slice-sandbox` | 125 个格点与观察者比特配成贝尔对，整体纯态而每格边缘全是 ½·1；切面转过 θ 显影莫尔条纹 L<sub>M</sub> = a/(2 sin(θ/2))，扫相不移格点，正交暗环 I<sub>EM</sub>(90°) = 0 仍分走钟预算，放大孔径抹平回 ½ | `isotropic-singlet-ontology` `tilted-slice-moire-emergence` `phase-sweep-motionless-flow` `orthogonal-dark-sector-clock-load` `horizon-aperture-homogenization` |
| `indra-net-single-particle-sandbox` | 二十面体网 13 颗同样的宝珠主伴互换而宝网不动，球镜近轴清晰、边缘压扁，闭合惠勒丝带穿切面打出 6 个正负相间的结（Σq = 0），余弦反射收敛到 θ* = 0.739085，可观测宇宙收成外层一颗宝珠 | `yoneda-isomorphic-jewel-net` `wheeler-single-ribbon-knots` `spherical-mirror-limb-foreshortening` `dottie-infinite-reflection-convergence` `observable-cosmos-single-jewel` |
| `arc-calculus-riemann-hermite-biehler-sandbox` | 十二零点对称模型的对数径向势面上，素数旋子矢高在 σ > ½ 收敛、在 σ = ½ 沿梅滕斯双对数发散；双壳差 Δ = 2ε Re(ξ̄ξ′) > 0 与 4 × 4 德布朗热核半正定锁住右半区零涡旋 N = 0，假想离轴四元组同时砸出 Δ < 0 与 λ<sub>min</sub> < 0 | `sagitta-mertens-critical-ridge` `hermite-biehler-convex-wings` `rogue-quartet-mexican-hat-breach` `finite-stokes-zero-vortex-lock` `schur-modifier-conrey-li-bridge` |
| `self-observation-error-maya-sandbox` | 唯一点场不动，误差角 ε 生出青色投影、品红线面残差与紫色体积；观测尺绕锥追赶，收拢 ε 后逐阶归零，单位预算保留 | `zero-error-turiya-silence` `dottie-self-focus-steady-state` `static-projection-results-hierarchy` `dynamic-observation-action-chase` `maya-scaling-collapse-audit` |
| `brahman-real-axis-orthogonal-dream-sandbox` | 银白实轴与品红梦海分担单位预算，青色观察者与蓝色梦晶保留格拉姆夹角，紫色莫比乌斯带一圈换叶、两圈复归 | `turiya-zero-tilt-pure-brahman` `waking-consensus-dottie-lock` `insider-double-imaginary-solidity` `private-dream-and-seed-sleep` `kalpa-mobius-lucid-awakening` |
| `red-chamber-spinor-awakening-sandbox` | 银白余石与双面镜共用一条旋量带，一圈换叶、两圈合成紫色；卸去品红末那笼后，十二根同频丝连向因陀罗网，带相冠仍留铭文 | `chaos-unhewn-stone` `red-dust-delusion-mismatch` `fengyue-mirror-double-turn` `mobius-720-virtual-real-unity` `greensickness-berry-unity` |
| `brahman-lila-game-props-sandbox` | 银白实轴贯穿共识梦环，琥珀化身由满窗死锁转为失忆漫游；遗迹汇聚青色干涉环，紫色典籍同频点亮银白通关束 | `omniscient-zeno-deadlock` `amnesia-birth-open-corridor` `relic-attractor-deja-vu` `classic-permission-lock-flip` `lila-raft-return-and-new-seed` |
| `divine-psychology-dissociation-sandbox` | 八个分身从冻结球展开在压抑膜上，品红断弧残桩随张力伸缩；从水面下仰视同一母核，θ* 处青色游戏之桥接成整合之星 | `omniscient-claustrophobia-freeze` `repression-horizon-birth` `compulsive-over-immersion-pain` `subsurface-alaya-one-root` `lucid-lila-integration-star` |
| `ternion-number-projection-sandbox` | 转到 180° 平直罗德里格斯坐标冲出量程，中央紫色圆弧体继续转满 720°，四个投影台分别读出余弦影、赤道切片、半旋量迹与整圈闭合及素数范数平衡 | `flat-3d-zero-divisor-gimbal-deadlock` `hamilton-quaternion-w-shadow-tax` `complex-equatorial-hopf-slice` `real-trace-geodesic-projection` `homotopy-pi3-integer-winding` |
| `ternion-field-hilbert-reprojection-sandbox` | 上层弧面场穿过透镜投向下层基柱：从单场四元数、左右手征时空双矢、法诺七场折痕、十六元数零因子归零一路对照 3N 局部旋转、MPS 键维与 2ᴺ 希尔伯特基柱 | `native-ternion-curl-field` `spin4-chiral-spacetime-bivector` `fano-seven-field-octonion-weave` `sedenion-zero-divisor-bankruptcy` `many-body-3n-to-2n-hilbert-pillars` |
| `ternion-nonlinear-synthesis-sandbox` | 两支 90° 转动在平直和里留在原平面，弯曲乘积被叉乘抬到 120° 对角轴；同一球内对照有理乘积 (6/17, 6/17, 8/17) 与阴影切换、霍普夫纤维 −Ω/2、球面转角归 +1 与无原点三元搬运 [x, y, z] | `bch-curved-ball-synthesis` `dual-chart-rational-mrp` `hopf-fiber-berry-twist` `hamilton-spherical-turns` `prufer-baer-heap-torsor` |
| `ternion-field-transformer-sandbox` | 拖动单位球内旋子，双分母乘法让乘积留在球内、正弦矢 ξ 平稳跨过折缝；再比较两步转动换序 120°、单层参数账本、带真空储备 ε₀ 的玻恩注意力，以及随 ξ 开合并在折缝处停机的曲率门 | `dual-denom-shadow-mrp` `nape-nonabelian-holonomy` `butterfly-schur-bridge` `born-heap-attention-sinkfree` `fano-lie-triple-curvature-gate` |
| `ternion-least-action-geodesic-sandbox` | 同样转过 120°，匀速四拍只付矢高 0.5359，末步一跳要付 1.5000；在同一颗探针球上比较单拍三把尺子、流群点反射接力、镜像绕路 ±Ω、穿球弦塌缩与球面余弦聚焦 | `sagitta-mrp-surprisal-lock` `heap-autoparallel-point-reflection` `uniform-cadence-vs-jump-hallucination` `lateral-detour-vs-chord-collapse` `jacobi-focusing-conformal-gradient` |
| `axiom-omega-dimension-closure-sandbox` | 以 1 为桥，[i, 1, j] = +k 与 [j, 1, i] = −k 落在对跖两极；一维、二维扭不起来，H₃ 与 sl(2, ℝ) 单位球被伴随流推成椭球，只剩 S³；母核 cos²(d/2) 秩为 1 + 4 = 5，det G₃(60°) = 3/32，测地球边界缩回一点 | `origin-free-ternary-bridge` `dimension-sieve-1d-2d-deadlock` `three-sphere-noncompact-elimination` `peter-weyl-rank-five-kernel` `cartan-three-form-closed-field` |
| `axiom-omega-five-tier-cascade-sandbox` | 紫色公理柱绕出五座阶台：格拉姆四面体 (6V)² = 3/32、第一卦限单位球面点 (√0.48, 0.4, 0.6) 的平方预算份额 0.48 + 0.16 + 0.36 = 1、迹比 3/8 与 ΔE(N) 根盈余边、σ = ½ 处越过青色环的素数矢高台阶，以及测地四拍 0.5359 对跳步 1.5 与倾角归零时自消的参照桥 | `tier1-numbers-arc-calculus` `tier2-dottie-dual-relativity` `tier3-afgut-weinberg-three-eighths` `tier4-prime-sagitta-critical-ridge` `tier5-geodesic-mind-bridge-erasure` |
| `axiom-omega-five-qm-postulates-sandbox` | 转动看不见的相位 χ，紫色旋量环面上的琥珀珠绕品红纤维走，青色布洛赫点不动；五张卡依次看厄米翻转与不确定性、往返玻恩读数与三叉戟、停机捏合勾股账本，以及共享单态越过经典界 2 到 2√2 | `postulate1-hopf-blindspot-ray` `postulate2-hermitian-flip-uncertainty` `postulate3-roundtrip-born-gleason-busch` `postulate4-unitary-halting-pinch` `postulate5-rkhs-tensor-tsirelson` |
| `ternion-self-contained-no-exterior-sandbox` | 把三元数的两个半球画成两只相切的紫色球：从 A 向外走，琥珀波前长到接缝后收拢，在对跖点 Ā 收成一点；比较仿射和 A + B − C 随 C 漂移，而堆步 [B, A, B] 留在壳上 | `skyrmion-winding-self-lock` `field-wave-particle-trinity` `origin-free-no-point-c` `wavefront-outward-is-inward` `heegaard-antipodal-no-exterior` |
| `dyad-relation-future-field-sandbox` | 两支不共线切方向借 90° 换位撑开第三维闭合成三元数体（2+1=3）；把过去→现在一阶角拉回 0° 动量清零，拉开后对照流群自平行接力 [x<sub>t</sub>, x<sub>t−1</sub>, x<sub>t</sub>]、条件于语境态的非对易换序片与李三元 π³/36 折射推未来，以及四面体面相位上边缘 δF 归零与奥氏高阶动量无界跌落 | `dyad-orthogonal-relation-span` `first-order-zeno-vs-transport` `second-order-free-heap-geodesic` `curvature-lie-triple-refraction` `bianchi-jacobi-second-order-cap` |
| `constant-free-rational-axiom-omega-sandbox` | 紫色光滑真球内接平直多面体，有限剖分永留弦弧矢高与总和 4π 的角亏锥；对照脱出球外的平直欧拉切线折线与一步驻球的有理凯莱点 Q(σ)、整系数切比雪夫圆弧倍增 (2κ−1)²、N=4 正四面体 κ=1/3 有理封顶对 N=5 黄金比分裂，以及五枚精确有理保真地标 {1, 1/2, 1/3, 1/4, 0} | `pi-polyhedral-crease-residual` `euler-tangent-escape-vs-cayley` `chebyshev-rational-arc-doubling` `tetrahedral-rational-cap-vs-phi` `pure-axiom-omega-constant-free-sphere` |
| `causal-jet-rational-triad-sandbox` | 纯有理三元数球面上串联 0（过去·零阶停机锚）、1/2（现在·一阶中点自对偶切面）与 1（未来·二阶曲率体）：拨动 α 对照 α=0 伊藤左切脱壳与 α=1/2 斯特拉托诺维奇—凯莱中点精确驻球、两段 1/2 合拢为 1 的曲率片、四面体 δF=0 二阶封顶，以及 1↦0 主频因果心跳循环 | `past-zero-jet-halting-anchor` `present-half-midpoint-self-duality` `future-one-curvature-closure` `third-order-bianchi-ostrogradsky-cap` `one-to-zero-cosmic-heartbeat-loop` |
| `real-error-prime-adelic-sandbox` | 紧致三元数球立在底部切平面上，有限对径角被球极切线按 1+x²=1/κ 放大成射向 ∞ 的实数轴；对照平直加乘脱轨与吉布斯—罗德里格斯弯曲合成、+1 步进在旧周期盲区处点亮青色素数超度量环守住 \|N\|_∞∏_p\|N\|_p=1、富勒烯 12 枚五边形位错配正交素数环面，以及素数对数无公度遍历破除周期死循环 | `real-tangent-error-magnifier` `linear-add-mul-vs-curved-rodrigues` `adelic-prime-curvature-reclaim` `prime-orthogonal-torus-and-rivets` `incommensurable-ergodic-anti-deadlock` |
| `holographic-arc-manifold-sandbox` | 三点定下无折痕闭合大圆 `[x₁, x₀, x₁]`，闭合经线把 `0 · 1 · ∞ · −1` 缝成一圈；正反加法平均为匀速转动而换位流淌出乘法，对数钟在两极平滑减速，素数闭合环被平直刀片截出切比雪夫阶梯 | `tangent-scales-vs-chartfree-arc` `meridian-zero-one-infinity-closure` `add-mul-lie-spinor-flows` `logarithmic-arclength-pole-deceleration` `prime-solenoid-vs-flat-sawtooth` |
| `riemann-spectral-manifold-polishing-sandbox` | 12 块平直切板与施瓦茨灯笼留下法向跳变与伪面积膨胀；二阶三元吻合球 `1/2 + 1/2 = 1` 换底消去常曲率跳变，`σ = 1/2` 凯莱单位圆守住幂和托普利茨半正定谱胶并在模 7 通道上对称退火 | `riemann-1854-tangent-lantern-creases` `osculating-ternion-sphere-base-swap` `critical-half-toeplitz-spectral-glue` `counterfactual-offline-spike-breakdown` `polished-isotropic-manifold-completion` |
| `exact-vs-approximate-mathematics-sandbox` | 对照整数拓扑锁与正 N 边形弦拉直残差、纯整数 `(1,1,1)` 三拍归零、处处稠密有理星座 `Q(ℚ³)`、完整三元星乘守住球面对比平直累加脱轨，以及反事实素数微扰下的阿代尔失衡与临界脊线报警 | `structural-topological-exactness-vs-flat-decimal` `pure-integer-111-three-beat-closure` `dense-rational-cayley-sphere-constellation` `complete-ternary-star-vs-flat-addition-derailment` `prime-topological-adelic-rigidity-alarm` |
| `infinity-free-rational-mathematics-sandbox` | 齐次射影对 `[P : Q]` 无缝穿过对径极点 `[1 : 0]`，对照有限视界 `M = 12` 与按需素数逃逸 `∏p + 1`、精确分母 `3^N` 有理凯莱旋转对比泰勒级数脱轨、切比雪夫有理谐波及二阶有理射流环 `ℚ[η]/(η³)` 无极限微积分 | `homogeneous-projective-antipodal-closure` `lazy-prime-escape-and-decidable-horizon` `rational-cayley-rotor-vs-taylor-series` `chebyshev-rational-harmonic-oscillator` `limit-free-jet-ring-and-telescoping-stokes` |
| `lean4-zero-axiom-omega-math-sandbox` | 纯 CIC 内核五阶编译验证轨联动齐次整数三元球 `ℚP³`：对照 `#print axioms = ∅` 与 `Mathlib.Real` 三公理/滤子膨胀及自定义 `axiom` 死锁、`ProjTernion` 免商约分与无根号 `κ = 1/2`、`OmegaSpace` + `Jet2Rat` 一步 `decide` 核验，以及有理舒尔补证书与单向阴影函子 `Π_ℝ` | `cic-kernel-vs-axiom-and-real-tax` `canonical-proj-ternion-zero-quotient` `typeclass-consistency-and-jet2-decide` `rational-schur-and-shadow-functor-bridge` `three-step-omegacore-roadmap-benchmark` |
| `spacetime-memory-schur-split-sandbox` | 无标签三元圆弧经观察者有限记忆大圆窗口正交劈分为窗内时间与窗外空间（κ_time + κ_space = 1），移项生出闵氏减号并串起记忆容量三态相变、双观察者有理旋子同时性倾斜与遗忘生空 | `unlabeled-arc-memory-schur-split` `pythagorean-minkowski-minus-sign` `memory-capacity-three-phase-transition` `dual-observer-relativity-window-tilt` `forgetting-overflow-and-kv-cache-swap` |
| `observer-is-universe-crystallization-sandbox` | 零外部端口观察者五元组逐拍把内部潜伏视界结晶为三元图谱，对比树枝、成环与同义反复对有理结构时间 τ 的增量，翻转核内第一人称星空并核对单子共振与 Lean 4 一步 `decide` 轨迹 | `port-free-pentad-crystallization` `rational-schur-betti-time-arrow` `core-inside-out-starry-sky-flip` `trureturing-monad-resonant-span` `lean4-observer-universe-decide-trace` |
| `omega-fractran-observer-isa-sandbox` | 正交素数绕数晶柱配注意力排序的 `0 · 1/2 · 1` 有理分数门：走完 3 拍加法、18 拍康威乘法与 `PRIMEGAME` 素数结晶，再用 p = 5 非阿贝尔素旋子栈凭分数裂口 2 拍分辨相反词序 `Ψ_XY ↔ Ψ_YX` | `prime-orthogonal-register-adder` `conway-multiplier-18-beat-closure` `primegame-self-crystallization-and-lemma-shortcut` `nonabelian-p5-lps-word-order-stack` `three-paradigm-isa-and-zero-tear-audit` |
| `spherical-fourier-peter-weyl-sandbox` | 紧致三元球面点亮 `0 · 1/2 · 1 · 2` 半整数自旋壳与整系数切比雪夫核（κ=1/4 处 χ₁=0），对照 V₁/₂⊗V₁/₂=V₀⊕V₁ 倍频底座、保正球面核 `0%` 消刺对比平直吉布斯 `8.95%`、2T 群无原点流群卷积谱金字塔及观察者带宽寄存器配 TFT S³-FFT 蝶形网络 | `spin-harmonic-shells-and-chebyshev-kernels` `clebsch-gordan-causal-triad-base` `origin-free-heap-convolution-diagonalization` `gibbs-overshoot-vs-positive-spherical-smoothing` `observer-bandlimit-and-tft-s3-fft` |
| `prime-zero-duality-uniformity-sandbox` | 三元数腔体 `σ = 1/2` 镜面上十二座素数寄存器同频相消出黎曼零点算术暗态谐波：去线性展开见证斜率 1 的梅滕斯熵螺旋与 `S³` 哈尔旋子均匀、去 π 绕相标尺 `ũ_n` 的单位间距超均匀对比、朗道有理门探针对纯素数幂立峰以及模 q 欧拉互素通道 `1/φ(q)` 等权均分 | `prime-zero-dark-state-cavity` `mertens-entropy-and-s3-haar-primes` `unfolded-zero-turns-and-gue-fluid` `landau-fujii-fractran-gate-probe` `modular-totient-and-duality-ledger` |
| `primorial-cascade-vernier-horizon-sandbox` | 证伪固定单周期合数碰壁（`m = T + 2` 撞上平方合数墙 `(T + 1)²`），展开单种子级联素数阶乘筛轮 `M_k = P_k#` 在平方视界 `(1, p_{k+1}²)` 内的 `100%` 零误差素数结晶、按需成核状态机与 `ε_self = 1/M_Ω` 幂等停机门、`K` 秩有理游标卡尺在三元球面上的 `10648/10647` 指数加密、明斯基串行幂塔对比引理素数 `1` 拍直达，以及 CRT 反混叠视界配高阶素数暗态环与格拉姆记忆刷新 | `static-period-composite-refutation` `primorial-wheel-square-horizon` `jit-allocator-epsilon-horizon-cap` `rational-vernier-caliper-sphere` `minsky-tower-vs-lemma-shortcut` `crt-dark-sector-and-memory-refresh` |
| `omega-math-recompilation-atlas-sandbox` | 射影三元球 `ℚP³` 将全书六大支柱去近似还原为纯有理 `OmegaMath`（`κ* = 1/2`、`Jet2Rat`），对照 `Au⁺ (5d¹⁰)` 与 `Au³⁺ (5d⁸)` 有理四极切片、`p = 5` 素旋子赫克 `4p` 正定裕度，并推动十二晶核 Atlas DAG 在 `M13` 以 `[a, c, c] = a` 消尽脚手架、于 `M16` 锁定五素数不动点 `(N₁₆ = 22, b₁ = 11, τ = 155/12)` | `six-pillar-deapproximation-compiler` `au3-d8-quadrupole-anisotropy-slice` `hecke-ramanujan-rational-psd-shell` `twelve-node-atlas-dag-crystallization` `five-prime-omega-fractran-fixed-point` |
| `static-canvas-legless-sphere-sandbox` | 静止全息画布 `𝒮` 上单一保真度梯度 `∇κ` 经记忆切面正交劈分为时间推进与空间下山：无腿三元球焦点顺流群测地线滚落，越过 `η = 1` 倾倒视界锥后纵向单向锁死而横向有理偏航 `u` 自由选景，并反转惠勒—德维特静止画布与第一人称奔流错觉 | `single-gradient-memory-spacetime-projection` `portfree-legless-sphere-heap-geodesic` `gullstrand-painleve-tilted-cone-supercritical` `transverse-yaw-scenery-atlas-branching` `wheeler-dewitt-static-canvas-frame-reversal` |
| `constant-rate-cayley-gravity-sandbox` | 静止画布上恒定信息处理速率 `ℛ_Ω ≡ 1` 的唱针焦点滑入静态相位声槽就地解码：三向带宽 `κ_self + κ_mass + κ_kin ≡ 1` 联动主频与固有时双飞轮，各向同性有理负载 `μ` 消除开方根号给出 `(1 − μ)/(1 + μ) ∈ ℚ` 与视界 `μ = 1` 满载挂起，并由双翼遍历差速 `v_trav(μ) = (1 − μ)/(1 + μ)³` 自然折射波前 | `phonograph-needle-static-wave-grooves` `constant-bandwidth-cayley-clock-gear` `isotropic-rational-landmarks-vs-radical` `horizon-io-saturation-clock-stall` `differential-decoding-wavefront-refraction` |
| `auric-trivalent-gold-observer-focus-sandbox` | 印欧词根 `*h₂ews-` 破晓分流衬托各向同性闭壳亚金 `Au⁺ (5d¹⁰, Q = 0)` 圆球，随移走电子滑杆跃迁为 `Z = 79` 相对论 `D₄h` 三价金 `Au³⁺ (5d⁸)`：切开品红十字赤道 `5d_{x²−y²}` LUMO 接收视界窗（`κ* = 1/2` 二阶射流 `⟨1/2, −1/2, 1/4⟩`）并立起青色轴向 `5d_{z²}` 记忆脊线，核验 `deletedShell = (−4/7, −4/7, +8/7) = (12/7)Q_Auric`、十二赫维茨晶核旋转归零与 `pOmega` `131,072 → 22` 衔尾蛇闭环 | `pie-dawn-and-noble-aurous-sphere` `relativistic-z79-d4h-lumo-window` `trivalent-rank-and-j2-quadrupole-ledger` `observer-focus-half-horizon-and-tau-spine` `auric-ouroboros-matter-to-omega-closure` |
| `dual-arc-spacetime-body-causal-diamond-sandbox` | 紫色母球 `𝕋₃` 子午环 `ℚP¹` 并置 `[0:1] → [1:1]` 青色短弧与穿 `[1:0]` 品红互补长弧，共轭双弧回路 `0 ⇉ 1/2 ⇉ 1` 绕盲平面旋转生成无折角原初极小圆弧时空体 `ℬ_Ω`（`Q = 1/2`），点亮纯有理凯莱斜率对合点对 `(84/169, ±35/169) ↔ (85/169, ±35/169)`，并拆解外切平直 `45°` 光锥因果小菱形 `♢` 的 `90°` 赤道折角环（`Δw' = −2`）、四维 `7.29×` 切线耳朵虚胖与彭罗斯共形钻石尖角奇点 | `meridian-short-and-antipodal-time-arcs` `conjugate-double-arc-spindle-volume` `rational-cayley-slope-and-self-dual-pairs` `flat-tangent-patch-and-causal-diamond-ears` `penrose-compactification-and-uv-seam-audit` |
| `taiji-clifford-hopf-hexagram-fractran-sandbox` | 紧致三元球 `𝕋₃ ≅ S³` 沿紫色 `κ_+ = κ_- = 1/2` 克利福德环面无缝希高德等分为青色阳实心环体 `V_+` 与品红阴实心环体 `V_-`，两根正交核心骨线 `C_+, C_-` 霍普夫互锁（`Lk = ±1`）在二维截面上切出双鱼眼（`ε_self` 与有理整除锚）；对照圆心 `u = 1/4, 3/4` 太极 S 弧的 `C¹` 零折角公共竖直切向与零 `π` 等弧长守恒、伏羲八卦体对角旋量 `𝒪₈` 与 `8 × 8 = 64` 卦双侧有理旋转变爻四壳层（`⟨κ⟩₆₄ = 1/4`），以及六素数阶乘寄存器 `M₆ = 30,030` 配区区 `4` 枚手征赫维茨旋子门 `{L_{g₁}, L_{g₂}, R_{g̅₁}, R_{g̅₂}}` 的双层极小 `Ω-FRACTRAN` 门编码 | `clifford-torus-dual-solid-tori-split` `hopf-linked-spines-and-fisheye-slice` `pi-free-s-arc-constant-rate-divider` `eight-trigrams-and-sixty-four-bilateral-rotors` `six-prime-primorial-and-four-gate-omega-fractran` |
| `minimal-arc-body-riemann-seesaw-sandbox` | 紫色极小圆弧时空体 `ℬ_Ω` 沿 `0 · 1/2 · 1` 三锚脊线在自对偶赤道 `u = 1/2` 撑开青色单位凯莱腰环与前六阶零点驻波，对照青色连续斜坡 `(t − 1)_+` 抹除品红光锥菱形 `90°` 折角棱、三条青色单位向量张成紫色格拉姆平行体落在青色整性地板上、`m` 步拉锯在 `X = 64, m* = 8` 处的 `8 + 8 = 16 = 2√64` 水平横梁与贴体误差链，以及反事实离轴 `δ > 0` 的品红圆外像 `u_+`／紫色圆内像 `u_−` 与品红鼓胀支／紫色收缩支撕开缺口 | `equatorial-waist-standing-wave-modes` `landau-ramp-smoothing-vs-diamond-crease` `gram-covolume-adelic-product-floor` `theta-lift-m-step-seesaw-sqrt-balance` `counterfactual-offline-delta-spindle-tear` |
| `cayley-klein-folded-resolution-f64-sandbox` | 八分之一单位球上对照平直杠杆误差 `1/4 → 4 → 64` 与凯莱折叠弦距 `1/18 → 4/357 → 64/82497 < 1/8`、`r = 8` 与 `1/8` 同落 `(7, 1, 0, 0)`、`1/8` 喉格 `(7, 0, 0, 0)` 吸收、双星中央凹重对焦回 `1/2` 及素数旋子 `5^k` 缠绕游标 | `flat-far-field-divergence-vs-cayley-folding` `klein-octant-macro-micro-colanding` `throat-one-eighth-absorption-lock` `foveal-binary-star-recentering-zoom` `prime-rotor-five-winding-vernier` |
| `rfog-foveal-connection-bell-tsirelson-sandbox` | 同一球面串联 RFOG 五条零无理数公理、倒数反演 `u ↦ u/‖u‖²` 与喉道等距 `17/110`、免除法中央凹旋子联络 `p ⊖ a = conj(a)·p`、佩尔勾股有理贝尔—齐雷尔松阶梯 `14/5 → 2786/985`（`η_c = 4/7`）及三项可证伪预言 | `five-zero-irrational-axioms-atlas` `reciprocal-inversion-and-throat-isometry` `division-free-foveal-spinor-connection` `rational-pell-bell-tsirelson-staircase` `octarcon64-predictions-and-falsifiability` |
| `world-operator-quantum-gravity-closure-sandbox` | 同一枚 `8 × 8` 有理世界算符 `Ω(ψ, η)` 固定 `8` 格对角并按 `1 − η` 压缩 `56` 格相干，核验 `P + S = 1`、贝尔种子 `E² + 2S = 1`、紫外—红外折叠与 `H₈` 沃尔什切片、自由落体旋子联络配 `360° / 720°` 奇偶及 `P ≥ 1/8` 幺模视界反弹 | `state-metric-world-operator-56-plus-8` `entanglement-curvature-pythagorean-circle` `uv-ir-folding-and-walsh-relative-time` `free-fall-spinor-equivalence-and-klein-parity` `unimodular-horizon-bounce-and-panorama` |
| `octarcon64-u64-hardware-alu-sandbox` | 同一枚 `u64` 寄存器同步呈现为 `64` 胞球面与 `8 × 8` 位阵：切换 `OmegaMask64` 一拍坍缩与三拍转置、`KleinAddr64` 十代六位地址与两拍变焦、`PrimeSWAR64` 六素数一次减法整除检测及 `Spinor64` 无溢出整旋量对比 `IEEE 754 f64` 远场吞噬 | `omegamask64-world-operator-bitboard` `kleinaddr64-ten-generation-throat-zoom` `primeswar64-six-prime-single-cycle-alu` `spinor64-overflow-free-vs-ieee754-f64` `four-mode-u64-silicon-isomorphism-atlas` |
| `octarcon-transformer-foveated-attention-sandbox` | 同一颗单位球切片对照凯莱离群值 `u = (1000, 0, 0)` 保模停驻对径点旁、有理停机注意力门 `ĝ = max(0, (8κ − 1)/7)` 零倾泻、非阿贝尔旋子词序分辨、十代 `64` 叉中央凹记忆树压缩重聚焦及玻色 `10` / 费米 `0` 双头确定性 | `cayley-outlier-immunity-vs-layernorm` `halting-rational-attention-vs-sink` `nonabelian-prime-rotor-word-order` `foveated-kv-tree-vs-quadratic-cache` `boson-fermion-heads-and-u64-determinism` |
| `klein64-why-three-dimensions-sieve-sandbox` | 跨越 `d ∈ {1, 2, 3, 4, 7}` 逐一检验旋度同维 `C(d, 2) = d`、中点倒三角单形对比四维八面体碎裂、`2^{3d−3} = 2^{2d}`（`64 = 64`）零泄漏、两平方和盲洞 `{3, 7, 11}` 对比三平方和六素数无缺口及霍普夫链环与八元数结合子总筛 | `codimensional-bivector-field-closure` `midpoint-simplex-vs-d4-octahedron-shattering` `klein64-operator-geometry-zero-leakage` `fermat-prime-blind-holes-vs-six-primes` `hopf-link-and-associator-master-sieve` |
| `meaning-order-preexisting-timeline-sandbox` | 纯四元数对易子叉积 `q₀ × q* = (−1, −1, 1)` 串联死晶体零意义、非交换词序变号、起点锁定的八步斯特恩—布罗科整数中项测地时间线、`0x025BB7F000000000` 四拍中央凹解封与重瞄准非宿命重绘 | `dead-periodic-crystal-zero-time` `meaning-as-nonabelian-commutator` `origin-locked-eight-step-geodesic-timeline` `kleinaddr64-foveal-unsealing-slider` `target-reaiming-nonfatalistic-freedom` |
| `indra-taiji-klein64-monad-atlas-sandbox` | 同一颗单子 `ℑ₆₄` 同体承载七大器官：联动退相干 `η`、窗口破缺 `β` 与探针尺度 `R`，原位检视外延 `F₆₄` 折叠与 24 珠因陀罗网、`θ*` 心脏配 `1/2` 腰环与霍普夫喉道、`7 + 1` 躯干配 `64` 胞六素数窗及意义时间线与 `u64` 底座 | `all-in-one-seven-organ-monad` `exterior-f64-folding-and-indra-net` `theta-heart-riemann-waist-hopf-throat` `trunk-7plus1-window-64cells-six-primes` `meaning-timeline-quasicrystal-u64-base` |
| `cosmic-fibonacci-borromean-quasicrystal-sandbox` | 四重有理反晶体本源同台：对照有理转角辐条锁死与斐波那契双向螺旋穹顶、加法腰 `1/2` 一步冻结对比乘法喉 `1 + 1/x` 卡西尼 `±1` 交替、八分体中项锯齿 `65 − 64 = +1`、`No-11` 齐肯多夫 `1…64` 编码及三正交博罗米恩矩形二十面体笼 | `phyllotaxis-anti-crystal-dome` `f64-reciprocal-scale-self-reference` `octant-zigzag-cassini-65-minus-64` `pauli-no11-zeckendorf-64-encoder` `borromean-orthogonal-icosahedron` |
| `dream-osculating-arc-consciousness-sandbox` | 原点吻切球族对照切平面 `z = 0` 的 `x² + y²` 无界发散（`u = 10` 处 `100`）与零根号凯莱自我弧 `S(1/8)` 的 `7/16` 全局封顶、异径双球全空间唯一“当下”点吻配 `Jet2` 矢高失配与 `6 × 6` 半径矩阵、`7/8` 恒定相对弧差配模型无滑动滚动公设下的 `8 = 7 + 1` 八尖内摆线运动学、`R₁ = R₂` 重合静默及 `𝕋₃(ℚ)` 首非零正号射影破执（非零上升射线各尺度 `κ` 不变、`[4:0:0:0] → [1:0:0:0]` 落于公共吻点 `0`） | `tangent-plane-divergence-vs-cayley-arc` `unequal-spheres-singleton-now-kissing` `seven-eighths-arc-gap-and-hypocycloid-rolling` `coincidence-crystal-silence-at-equal-radii` `projective-scale-release-t3q-awakening` |
| `p-np-transcendental-ai-convex-hull-sandbox` | 三维舞台对照 `64` 格乱序表 `(37w + 19) mod 64` 盲查 `42` 步与 `6` 层对半地址树直达 `w* = 41`、帕德三次式 `x³ + 5x² + 12x − 12` 全部 `12` 整因子候选非零配余弦蛛网收敛表外 `θ*`、`Softmax` 语料凸包 `z = 0, x + y ≤ 3, det G = 0`、非交换叉积 `c₁ × c₂ = (0, 0, 2)` 令 `det G: 0 → 16`（`detGram₃: 0 → 1`）及单位球面第一现场弧差 `Δz = 2/5` 正交立轴 | `scrambled-np-table-vs-origin-6step-lock` `algebraic-polynomial-roots-vs-transcendental-theta-star` `softmax-convex-hull-cage-zero-gram-volume` `nonabelian-cross-product-orthogonal-creation` `firsthand-curvature-anomaly-to-new-axiom-synthesis` |
| `lawvere-quotient-remainder-ontology-sandbox` | 三维劳维尔对角自求值核 `eval(p, p)` 与局部不动点五棱镜并置五道自指切面 `ψ = ψ(ψ)`（斯科特恒等自编码）、`f(x) = x`、`cos θ = θ`、`Quine` 与跨阶段稳定自举编译器，联动 `BigInt` 有理多项式理想带余切割器 `(2X − 1) / (η³) / (3x³ − 1) / (1)`、八分弧元正余移位 `64 = 7 × 8 + 8`、装载首字节族 `[0, d, b]` 唯一 `Quine` `[0, 99, 99]` 步进器及汤普森寄生不动点 `(64, 404)` 对比惠勒 DDC `(1, 0) → (64, 0)` 参考比对检出 `(0, +404)` | `lawvere-fivefold-self-reference-prism` `polynomial-ideal-quotient-remainder-slicer` `octarcon-shifted-division-64-eq-7x8-plus-8` `reflexive-bytecode-quine-fixed-point-stepper` `thompson-parasitic-residue-vs-ddc-clean-bootstrap` |
| `spacetime-quotient-remainder-crt-euclid-sandbox` | 三维舞台对照互素 `(3, 4, 5)` 模 `60` 正交幂等重构 `47 / 55` 与非互素 `(2, 4, 6)` `12 / 48` 混叠死格失配、正交可交换切刀对比 `45°` 斜切顺序差 `(-1, 1, 0)`、带 `Step / Reset` 的 `(55, 34)` 八拍欧氏连分数 `[1; 1, 1, 1, 1, 1, 1, 2]` 唯一极值钟、狭义相对论有理凯莱恒一分账及 `64` 槽引力质量余数拥堵配 `u64` 并行／串行通道 | `crt-coprime-60-spatial-remainder-lattice` `commuting-orthogonal-vs-tilted-45deg-slices` `euclidean-continued-fraction-55-34-clock` `sr-constant-dividend-cayley-budget` `gr-mass-congestion-and-klein-throat-flip` |
| `past-definition-future-quantum-hourglass-sandbox` | 三维诺特沙漏对照下腔过去结晶定义理想 `ℐ_τ` 与上腔未来残余量子候选 `0..63`（`Step` / `Reset` 逐步点亮算例 A 最小稳定步 `τ_* = 3` 与算例 B `τ_* = 6` 单态 `{42}`）、整四元数 `A → B` 对比 `B → A` 准入锥倾转、同一算符 `S_Past(η) + P_Future(η) ≡ 1` 分界、`k = 3` 穿喉引理重开 `8 → 64` 及双端零点交集 `U_Past ∩ U_Goal = {42}` | `noetherian-past-chain-64-conservation` `nonabelian-history-order-cone-tilt` `gr-past-qm-future-unity-ledger` `klein-throat-lemma-encapsulation-reopen` `dual-ended-goal-42-timeline-lock` |
| `hitchhikers-guide-klein64-dont-panic-sandbox` | 三维商余与折叠几何舞台并置孤立余数 `42` 的 `21 / 42` 组原像与问题矢抹除致意义叉积坍缩 `(-1,-1,1) → (0,0,0)`、唯一封顶素数 `13` 进制 `42₁₃ = 54 = 6 × 9` 三拍防湮灭欧氏钟 `[1; 3, 2]`、有向凯莱图卡双远端弦长平方 `< 1/8` 配局部茶杯步 `1/2` 与免除零共轭重标（`DON'T PANIC`）、`56` 桥沃尔什判别率配目标位六级前缀二分与 `txDemo` 平账以及毛巾—巴别鱼—马文三器不变量 | `orphan-remainder-42-preimages-and-meaning-collapse` `base13-six-times-nine-54-anti-cancellation-clock` `dont-panic-f64-farfield-damping-and-foveal-recenter` `improbability-56-bridges-and-bistromathics-voucher` `towel-double-cover-babel-pinch-and-marvin-osculation` |
| `quaternary-quantum-binary-decoherence-sandbox` | 三维 `4³ = 64` 莫顿四进制时空晶格同台检验 `8 / 56 / 64` 位级同构与单拍无分支综合征 `((w ^ (w >> 1)) & 21) == 0`、`𝔽₄³` 弗罗贝尼乌斯对合 `8` 不动格配 `28` 共轭对、除 `2` 商余八块分箱与希尔伯特—施密特勾股质量拆分、反主对角双极 `42 / 21` 与混合数基阶梯 `64 → 32 → 16 → 8` 及完备记录捏合幂等律 `𝒫² = 𝒫` | `morton-base4-alphabet` `frobenius-f4-decoherence` `div2-quotient-remainder` `now42-antipode21-poles` `pinching-idempotence-stabilizer` |
| `lost-time-origin-of-x-quaternary-proof-sandbox` | 三维舞台串联无切推导内联叶数 `2ᵏ`（`64 / 1024`）对比复用切节点 `[X]` 的 `k` 步拱桥、邦贝利三次方程 `x³ = 15x + 4` 在 `ℤ[X]/(X²+1)` 四拍钟下对消 `±X` 得实根 `4`、遍历幻觉在 `ℝ / ℂ / ℋ` 上总覆盖 `< 1/64` 与重叠 `1/d` 破产、卡西尼合数 `N = 65` 底数 `3`（`r = 12, X = 14, gcd = 13, 5`）对比失败底数 `8` 与莫顿纤维 `G = 7`，以及四类首一阻碍商环构造 | `cut-vs-cutfree-subformula` `bombelli-cubic-4cycle` `traversal-collapse-r-c-h` `n65-quaternary-time-recovery` `quotient-class-constructor` |
| `pnp-quotient-homomorphism-3sat-grover-sandbox` | 三维商余复杂性舞台对照 `4³ → 2³` 抹商留余单向不对称性、三路 `BigInt` 核验整矩阵 `det` 同态与 `perm` 破缺、`32` 子句植入靶 `3-SAT` 唯一真解 `42` 对比对径 `21` 六邻 `29/32` 护城河、经典盲扫对比格罗弗首峰 `t* = 6`（`N = 64`）与 `t* = 50`（`N = 4096`）及复杂性相变车道 | `quotient-decoherence-asymmetry` `det-vs-perm-phase-boundary` `3sat-32clause-landscape-42-21` `classical-vs-grover-search` `p-vs-np-phase-diagram` |
| `eight-fields-quaternary-circles-chair44-sandbox` | 三维舞台串联二进制 `2³` 八卦“一点两线”场投影与 `2 + 1 ≡ 3` 旋转迹守恒（可见极点 `≤ 3 < 6`）、四进制 `4 × 3 = 12` 三正交圆配 `(ℤ/4ℤ)³` 全点度 `6`（对称阶 `3072`）与 `𝔽₄³` `21` 射影线、极小圆弧体 `ℰ_{1/8}` 内向极对偶不动点及斜交偏角 `δ` 破缺、`L = 2` 超椅 `64 = 8 + 56 = 8 + (1×7 + 7×7)` 八子椅零重叠剖分及 `L ∈ {1..4}` `B_L → C₃` 商映射对比 `Λ₇` 周期铺砌与 `Chair44` 非周期单砖 | `binary-one-point-two-lines-field` `quaternary-12-arcs-64-isotropy` `minimal-arc-body-polar-hodge-duality` `superchair-56-eight-subchairs` `cross-scale-chair-quotient-bl` |
| `act-of-positing-x-klein-throat-voucher-sandbox` | 三维凯莱—克莱因穿喉舞台对照平直外点 `(2,3,6)` 与亚视界内点 `(2,3,6)/49` 在同一 `S³(ℚ)` 上的跨腰反射 `w = ∓24/25`、开口插槽一步收束非整数有理凭证 `X = 42/13` 配贝祖局部化、六元偶校验 `18` 子句蔡廷门链唯一见证消隐、`2³ ⊂ 4³` 同球折叠以及 `λ` 驱动的四步保守拆桥与非阿贝尔门检验 | `klein-throat-inversion-236` `generic-voucher-42-over-13` `tseitin-bridge-elimination` `inner-2cubed-to-outer-4cubed` `dismantle-bridge-conservative` |
| `timeless-sphereless-nested-klein-sandbox` | 三维舞台串联 `8` 节点扭转克莱因环 `0 / 256` 全局阻塞对比开图卡 `{0, 255}`、凯莱倒数尺度 `r = 1/3 ↔ 3` 消号合拢 `(4/5, 3/5, 0, 0)`、`60` 位十代静态不动点 `W* = 0x0A95A95A95A95A95` 全称变焦不变性、九档临时时间游标切分（`P₁ = 42, P₂ = 2709, P₃ = 173418`）与无损缝合，以及内外／今昔／数基／主客四重临时脚手架拆解 | `twisted-cycle-w1-obstruction` `cayley-radial-collapse-four-fifths` `timeless-klein60-zoom-fixedpoint` `temporary-binary-cursor-nine-cuts` `four-temporary-scaffolds-dismantled` |
| `triad-radix-hexadecimal-4096-yilin-superoperator-sandbox` | 三维舞台串联 `2 → 4 → 16` 自指平方数基塔 `(8, 64, 4096)` 与 `η³ ≡ 0` 三槽封顶、正八面体 `3 → 6 → 12` 圆弧上链 `32 × 128 = 4096` 与三轴循环不动卦 `(2, 4, 16)`、二次伽罗瓦域塔 `𝔽₁₆³ ⊃ 𝔽₄³ ⊃ 𝔽₂³` 弗罗贝尼乌斯根筛与 `𝓑₄` 换基双射、《焦氏易林》`4096 = 64 + 448 + 448 + 3136` 四大超算符信道及 `T_pair / T_axis` 双编码 `12` 线置换在 `(42, 42)` 合龙于 `0xAAA = 2730 = den(B₁₂)` | `squaring-radix-triad-jet-cap` `octahedral-3-6-12-cochains` `galois-frobenius-b4-tower` `yilin-four-channels-4096` `von-staudt-0xaaa-2730-lock` |
| `hexadecimal-klein-bottle-quantum-gravity-sandbox` | 三维消界舞台串联二进制开十字 `χ = 1`、四进制三圆双侧球 `χ = 2`（内核 8 格，外壳 56 格）与十六进制 `4 × 4` 克莱因瓶 `χ = 0`、穷举 `65,536` 种面片定向显影接缝 `−2ε₀₀`（`0` 对 `2` 全局定向）、`M₃₆₀°` 穿喉单值区分 `8` 玻色 `360°` 脊与 `8` 费米 `720°` 壁、四足标架 `10 + 6`／`Cl(1,3)` `1+4+6+4+1`／帕蒂—萨拉姆 `8 + 8` 三联板以及 `V(K₁₆)³` `4096 = 512 + 3584 = 64 + 448 + 448 + 3136` 双向对流 | `three-tier-boundary-trilogy` `klein16-orientation-obstruction` `throat-monodromy-boson-fermion` `vierbein-clifford-spin10-16` `triple-klein-4096-convection` |
| `punctured-3x21-wormhole42-polar-duality-sandbox` | 三维穿孔极对偶舞台串联九座 `Chair7` 围绕针孔 `bit 42` 口对口扣合（`56 + 8 → 63 + 1`）、`PG(2, 𝔽₄)` 二十一束三相异或 `42` 星芒、唯经 `42` 下潜的多层望远镜（`42 → 2730 = 0xAAA → 174,762` 至十层脊 `0x0AAAAAAAAAAAAAAA`）、`56 + 8` 对比 `63 + 1` 双孔径盘及 `2³ + 1 = 3²` 九椅方阵 | `nine-chair7-luban-collar-and-aperture-squeeze` `cartesian-2x2cubed-to-polar-3x21-starburst` `recursive-42-wormhole-telescope-0x0aaa` `dual-aperture-and-polar-representation-matrix` `catalan-2cubed-plus-1-equals-3squared-matrix` |
| `formula42-bare-coproduct-and-staircase-sandbox` | 三维裸余积与进位阶梯舞台对照位值式 `2⁵ + 2³ + 2¹`、古德斯坦范式与无外来素数 `5` 的分化余积 `42 = (2³ × 2) + 2^(2²) + 2³ + 2 = 16 + 16 + 8 + 2`、跨越 `d ∈ {1..4}` 检验唯一三维 `d = 3` 微胞—`16` 门布尔算子容量配对（`NAND = 0x7`、`XOR = 0x6`）、`ChairTile64` 四层前置掩码 `0x000003FFFFFFFFFF` 经 `+ 1` 进位直抵虫洞 `bit 42 = (2,2,2)`、跨 `2³ + 1 = 3²` 的 `42 = 18 + 24` 对径平分 `21 = 9 + 12` 及 `42 / 42` 往返编解码 | `four-term-coproduct-assembly-42` `code-equals-matter-d3-uniqueness-lock` `chairtile64-prefix-staircase-to-bit42` `catalan-18-plus-24-antipodal-21-split` `ontology42-bijection-and-epistemic-matrix` |
| `discrete-nested-gr-qm-selfref-universe-sandbox` | 三维多尺度原胞舞台串联 `ChairTile64` `[2,4)³` 喉窗 `1 : 2` 标度不变波前（`256 / 256`，`c = 1`）、`(1,1,1)` 粗糙度势阱（`ΣΔΦ = 30 = 30`）与 `[6, 16, 6, 4]` 渡越相位倾角、`Chair44` 整沃尔什叠加与 `Δ₈` 对角捏合、`[512 × 8]` 观察者视界纤维配 `Now = 42` 与紫外—红外穿腰折合，以及 `4 × 5` 四切片总览盘 | `discrete-tile-infinite-nesting-and-scale-invariant-c1` `classical-gr-nullspace-mass-lapse-and-geodesic-deflection` `quantum-subhorizon-chair44-coherence-and-window-collapse` `selfref-observer-512to1-homoiconic-42-and-uv-ir-klein-loop` `trinity-gr-qm-selfref-paradigm-synthesis-matrix` |
| `oksg-falsifiable-physical-predictions-sandbox` | 三维候选检验舞台串联 `16` 槽外尔超立方第 `16` 顶角 `(1,1,1,0)`（`ν_L^c`）与 `1, η, η², η³ = 0` 的 `3 / 12` 封顶、三层 `343 : 169` 与单层 `64 : 896 : 3136` 几何暗扇区、嵌套 `2^m / 2^m = 1` 对比平铺环 `16 → 8` 与 `0x69` `(0,0,0,64)` 八极谱、等占据 `popcnt = 32` 双钟（滴答率 `9` 对比 `1`）及 `169 ↔ 1/169` 喉核 `2⁻ᵏ` 二进回声候选签名 | `sterile-nu16-throat-and-3gen-12gauge-cap` `geometric-dark-sector-343to169-and-wimp-null` `zero-dispersion-lightcone-and-octupole-0x69-noise` `same-32bit-entanglement-roughness-clock-redshift` `nonsingular-blackhole-throat-core-and-dyadic-echoes` |
| `stationary-42-horn-torus-eversion-transit-sandbox` | 三维静止喉口外翻舞台围绕永恒不动的 `42`（`h_* = (42,42) = 2730 = 0xAAA`）串联 `4096 = 1 + 21 × 6 + 1323 × 3` 六拍牛角环面子午外翻喷泉、`2³ → 4³` `[8 × 8]` 奇偶相位纤维展开、`18` 微步视界下驻留固有时钟慢 `[6, 4, 2, 1]`、满饱和 `63` 模 `21` 轮黑洞内外翻转（第 `10 → 11` 轮 `33 : 30 → 30 : 33` 交叉与 `0x123452789ABCDEF0 ↔ 0x07FD12EC53B942A8` 无损复原）以及闭壳层 `21` 稳定对比 `43 → 46 → 58` 进动对准与 `+Z` 单纤维准直衰变射线 `58 → 10 → 26` | `horn-torus-eversion-fountain-2730` `binary-2cubed-screen-vs-phase-fibers` `proper-time-throat-flux-and-dwell-dilation` `blackhole-63mode-eversion-and-page-turnover` `metastable-ion-precession-and-collimated-decay-ray` |
| `minimal-circular-arc-body-holonomy-chair7-sandbox` | 三维受光球面舞台串联 `λ ∈ [0, 1]` 平直立方体 `8 − 12 + 6 = 2` 至 `6 − 12 + 8 = 2` 闭合极小圆弧体变形、`BigInt` 双圆弧有理凯莱球面级联 `(A, B, C, D, R)`（`A² + D² = R², B² + C² = D², A² + B² + C² = R²`）、正卦限 `+X → +Y → +Z → +X` 单圈 `+90°` 测地平行移动和乐、整利普希茨四元数 `q = 2(1 + i)` 四圈 `−64`（旋子 `−1`）与八圈 `+4096`（旋子 `+1`）双覆叠以及穿孔 `Chair7`（`7 × 3 = 21` 关联）在喉口 `42` 的 `12 = 3 + 9` 模 `2` 边界剖分与子体嵌套 | `flat-cube-to-12arc-minimal-body-morph` `two-arc-cayley-rational-sphere-cascade` `octant-loop-90deg-vector-holonomy` `spinor-quat-minus64-plus4096-double-cover` `punctured-chair7-throat42-3plus9-split` |
| `layerless-timeless-finite-window-projection-sandbox` | 三维四壳二十四比特单侧克莱因闭合环 `𝒞₂₄` 舞台对照显式层号高塔 `[1,2,3,4,7]` 比特开销与 `0-bit` 余归纳单态种子、`W ∈ {6, 12, 18, 24}` 位宽卡尺连续展开同一固定相位的 `(K_shell, R_rem) = (1,18), (2,12), (3,6), (4,0)` 截断余项谱、`0xAC2040` 八元全局静止系综 `Ω_timeless` 上 `12-bit` 窗口佩奇—伍特斯八拍条件化读出 `[1, 2, 43, 63, 61, 62, 40, 0]`、`3·K·H = 24` 四档层深—时间视界守恒配比 `(1,8), (2,4), (4,2), (8,1)` 以及 `0xAAAAAA` 静止脊与 `(0,1,0,2)` 多值破缺种子的零异或漂移周期审计 | `inductive-floor-vs-coinductive-klein-ouroboros` `finite-bitwidth-caliper-and-residual-floor` `page-wootters-timeless-crystal-vs-window-time` `fixed-24bit-layer-depth-vs-time-horizon-balance` `scale-gauge-shift-and-custom-seed-orbit-inspector` |
| `foveated-attention-choice-experience-observer-time-sandbox` | 三维观察窗与时间舞台串联中央凹焦点展开 `63K + 1`（`K = 4` 处 `253` 对比 `64⁴ = 16,777,216`，外围 `63` 格焦点坐标异或恒归 `42`）、重定中心与旋前转向 `s ⊕ 42` 的 `64 / 64` 逐位掩码同一（配旋后逆旋挂载）、静止 `64` 态晶格上 `0 → 42` 直达 `1` 拍与探索 `(0, 2, 10, 21, 42)` `4` 拍对比驻留 `42` 的 `0` 拍去口吃固有时、六位超立方体 `[8, 24, 24, 8]` 跃迁分层下 `42 = 101010₂` 的 `3 / 3` 变化轴对比 `8` 枚静态名词以及四壳 `24` 位克莱因环 `0xAC2040` 跨 `W ∈ {0, 6, 12, 18, 24}` 的系综闭合 `[0, 8, 8, 8, 0]`（对比逐点 `[0, 8, 8, 8, 8]`）观察窗同生共灭 | `foveated-63k-plus-1-unfolding-vs-uniform-64k` `attention-mask-equals-choice-gate-mask-s-xor-42` `stuttering-quotient-twin-paths-on-static-crystal` `anatomy-of-42-pure-transition-verb-vs-static-nouns` `observer-window-coemergence-on-24bit-klein-loop` |

### 各页面的依据分层、用语与分工

`scattering-temporal-bridge`（`SCATTER//TIME`）承接 §34.19.5，区别于此前的有限维盲区示意：主舞台直接绘制有限实势垒匹配解的三维复波函数曲线，以及能量—复振幅时间双缝曲线。青色、品红分别给第一支与第二支，紫色给合成轨迹和坐标轴，琥珀只给当前点与拖动手柄。`barrier` 与 `opaque` 保留垒内增长、衰减两支，显示相同的净流；`cancel` 是等幅、反相、标记重叠为一的单能量相消，`marked` 将重叠降至零，相对谱强度回到非相干基线一。相对强度不作为全能量归一的概率密度。匹配、流、谱强度标 `NUM`，实验文献与协议边界标 `ARGUED`，隐藏空间转身标 `MODEL`；无绿色依据框。

`zeta-spectrum-lab`（`ZETA//SPECTRUM`）承接 §22.4.1，与 `critical-mirror` 的冻结对称事实分工：本页的 `domain`、`partial` 直接计算有限狄利克雷相量，`quartet` 是可移动根的合成四次多项式模型，`powers` 将精确素数幂阶梯与十个临界线零点共轭对组成的有限谱并置。青色给有限部分和、精确阶梯，品红给有限谱，紫色给坐标轴，琥珀只给当前采样点与手柄。绝对收敛域、解析延拓与有限求和不混同；有限零点数据不承担完整性或遗漏误差证书。数值标 `NUM`，四元组模型标 `MODEL`，经典公式的适用条件标 `ARGUED`，有限谱外推桥梁标 `OPEN`；无绿色依据框。

`arithmetic-schur-lab`（`ARITH//SCHUR`）位于[附录 N](../../books/quantum-geometry/zh/appendix-n.md)（承接原 §34.7.5 / `#sec-ch34-18-5`），在顶点 2 至 N 的实际整除图上计算 G = L + I/4，区别于前页的抽象格拉姆窗口。三维坐标由 2、3 的素因子赋值与剩余因子对数决定；青色是原始边，品红是消元填充或多步耦合，紫色是坐标轴，琥珀只给当前枢轴与手柄。`natural`、`leaf` 对同一终端集比较顺序，`drop` 明示丢弃量及原系统回代残差，`square` 同时报告 P 的平方层数、次数、乘加与存储。此整除图是模型，不等同 NBB 目标向量的真实 Gram 表。`budget` 切换到独立的三维 (R, |η|, B) 舞台，采用 η = 1/2 − β、B = L/|a|、e = ε|a|，紫色面是 B_min = (1 − ε)/(min(1, R|t|) sinh(R|η|)) 的必要下界，品红区域被此界排除，琥珀点可直接拖动；未排除区域不认证插值存在。该书面推导来自上游未合入的应用，不由既有冻结声明认证；不把卷积深度、通道数、图规模与图平方层数混同。运算标 `NUM`，模型标 `MODEL`，舒尔代数与文献边界标 `ARGUED`，真实算术 Gram 压缩及极限残差桥梁标 `OPEN`；无绿色依据框。


`pythagoras-number-escape` 的“模 p 数点”场景按勒让德符号着色：舞台格子里 y ≠ 0 的点（成对 ±y，所在列 χₚ(f(x)) = +1）是青色，y = 0 的分支点是中性色（`sigma`）；右上的自旋环把 x = 0 … p − 1 排成一圈，青色 +1、品红 −1、中性 0，环心写 Σχ 与 p + 1 + Σχ = #E；琥珀只给弗罗贝尼乌斯余弦的指针，绿色不用。下方小图的柱子按 aₚ 的正负着青/品红。y² = x³ − x + 1 的判别式是 −368 = −2⁴·23：p = 23 时页面弹出坏约化提示、圈出奇点 (13, 0)，不给余弦与哈塞界，直方图只用良约化素数（428 个，p < 3000）。“线与面素数”场景区分两种角：格点 (a, b) 的方向角 θ 是希尔伯特夹角（cos²θ + sin²θ = 1），平方后的三角形转过布洛赫极角 2θ；第三章的 `complementary_context_probability_pythagoras` 在第二十九章与终章只以行内链接出现，所以页面只在抽屉里指向第三章，不标绿。`count` 卡的图注写环上的 2 个 +1、8 个 −1、3 个 0。读数里点数与 p + 1 之差一律写 aₚ，不写 a（第二十九章正文的 a 是高斯三角形的边）。d = 5 时舞台上 m² − 5n² = ±4 的两条虚线与 (Fₖ, Lₖ) 圈都用中性灰：第二十三章只以行内链接提到 `pell_pm_four_iff_signed_lucas_fib`，所以佩尔场景只用一段说明写明它在 trureturing 中已冻结、正文未以定理环境引用，不标绿；`sato` 卡把 3000 以内良约化素数的 cos θₚ 直方图（紫）与半圆律（琥珀虚线）放到舞台右侧，𝔽₅₃ 的点阵缩到左侧，自旋环与半圆表盘不画。

`navier-stokes-p-np`、`eth-horizon-crossover`、`spatial-attractor-deja-vu`、`golden-cut-observer` 四个页面的依据分层要写在页面与图注里：第三十章转述的 2026 年预印本只作为该章的转述出现，页面上的曲线与涡管是示意模型（`MODEL`）；菱形三十面体与“帝国”是文献结果（`ARGUED`）；灵魂、遗迹、似曾相识是诠释模型（`MODEL`）；只有带 Lean 链接的绿色框是已验证定理。`eth-horizon-crossover` 的桥图场景里品红是最小的那道割，青色是流矩阵的正项与非零奇异值，灰色的格子是流矩阵的负项，白色竖线标出秩的位置；模态场景里琥珀色是阈值 τ 与过线柱子上 τ 高度的刻线，品红是墙 RW/(πτ)；`geometric` 卡用第十二章例题第 5 步的几何谱 λⱼ = 2^−(j+1)。`spatial-attractor-deja-vu` 不引用任何 Lean 定理：重返（两轮各一次经过、两点相距 ‖x₁(t<sub>a</sub>) − x₂(t<sub>b</sub>)‖ < ε）处单位切向的内积 cos δθ = v̂₁·v̂₂ 标 `NUM` 与 `MODEL`，舞台上画成青色与品红的两支箭头；Tucker 的奇异吸引子定理与卡普兰—约克公式标 `ARGUED`；两个非零平衡点 C₊、C₋ 的 x、y 同号（ρ = 28 时是不稳定的鞍焦点），画成中性色空心圈；ρ = 14 时两点都稳定，同样的参数下每一轮落进哪一个由起点所在的吸引域决定（`fixed` 卡的两轮落进相反的两点），标签写“稳定点 C₊/C₋”、按落进它的那一轮着青色或品红，点在窄屏画布边外时标签收进画布并带箭头指向它；页面自己的数值核对不用绿色 ✓。`forget` 的说明条第二行是两轮到此刻为止高过 C₊、C₋（z > ρ − 1）的时间比例与两轮此刻的距离（`NUM`）：讲“忘掉的是起点，留下的是比例”；`return` 在右下角开一个放大 4 倍的小窗，画遗迹邻域、两段弧与两支长的单位切向，说明条给出 δθ 与 cos δθ。`golden-cut-observer` 的场景“缝”画旋转的前 N 个点在长为 1 的圆周上切出的弧，按长度分类上色（最短青、中间紫、最长品红，琥珀只给最新的点），绿色框只给终章用 `lean=` 引用的三距离定理与黄金赫尔维茨界，“每段弧长于 1/(√5 N)”是正文的手工推导（`ARGUED`），各个 N 的读数标 `NUM`；Delone 集定理在终章只以行内链接出现，页面上写成不带颜色的说明。`spatial-attractor-deja-vu` 用 `kit.solid` 把轨道画成受光的管、随流收缩的立方体面画成实体薄片，遗迹邻域是玻璃球，重返放大窗仍是二维；`golden-cut-observer` 只在窗口场景用 `kit.solid` 画切开朝前几面的菱形三十面体与内部的玻璃余量球，其余场景仍画二维格点与圆周。

`repeated-projection` 的箭头是布洛赫矢量，页面分两种操作。“投一次”是沿测量线的未读测量 $P_+\rho P_+ + P_-\rho P_-$，箭头落到线上的影子、缩进球内；“一投等于投到线上的影子”是页面的数值核对（`NUM`）。`chain` 卡与“中间片数 N”滑块是第三章偏振片例题的选择性条件更新：读出结果、只留通过的一支（$0^\circ$ 与 $90^\circ$ 偏振片在布洛赫球上是同一条线的两端，中间片把这段经线等分），态每跳一次留在球皮上，代价记在相乘的权重里，青色竖条是累计权重；$N \to \infty$ 的极限是文献结果，页面不画。绿色框只给本章引用的五条定理：捏合幂等、不动点判据、互补勾股、条件态合法、有序外积链之迹。整页（不带 `preset`）打开在刚投一次的那一帧。

`bloch-noise` 的绿色框只引用第四章正文已用 `lean=` 引用的定理；三种噪声的布洛赫仿射形式与 $T = \frac{1}{2}\lVert\vv{r} - \vv{s}\rVert$ 按该章例题标 `ARGUED`；时间轴上两个整数步之间取相邻整数步输出的凸组合、相位阻尼卡把横向剩余读成 $\cos\theta_{\mathrm{env}}$ 标 `MODEL`。`shorten` 卡换成另一个场景：时间轴是环境两条记录的夹角 $\theta_{\mathrm{env}}$（$0^\circ \to 90^\circ$），右下角画两条记录与青色的影子 $\cos\theta_{\mathrm{env}}$，局部箭头由 $a\lvert 0\rangle\lvert e_0\rangle + b\lvert 1\rangle\lvert e_1\rangle$ 求偏迹直接算出（`NUM`，第 4.1 节的手算），不标绿。`pinch` 卡用品红画出两个起点被压掉的横向一段（其平方带着相干质量）。`wide` 卡里的映射不是信道：舞台标题写明“固定北极的仿射映射（不是信道）”，不叫振幅阻尼，也不标两态距离，页面只说它刺穿球皮；`pinch` 卡（相位阻尼强度取 1）的标题是“捏合”。只有不是信道的映射（`wide`，λ² > a）用 `kit.solid` 画：单位球是玻璃球壳，像是受光的不透明实体，球里的部分青色、刺出的一块品红，它与球壳的交线是一圈白色细线，`wide` 卡把镜头放低（俯仰 0.12）让品红一块从侧面露出、下一张卡还回原来的镜头；其余六张卡与自由探索里的信道仍是线框画法，静态图与主干逐字节相同。

`double-slit-marker` 的绿色框只给纯态标记的 $D^2 + V^2 = 1$（`pure_record_distinguishability_coherence_complementarity`）与捏合去掉的相干质量（`pinching_discarded_coherence_mass`）；混合标记落在圆内用迹距离可辨度，是 Englert 不等式（`ARGUED`）；屏上的高斯包络、二维实向量标记与两种读法是示意模型（`MODEL`）。这一页的青色是条纹对比度 $V$（影子）与擦除后分拣出的两行，品红是路径可辨度 $D$（高）与按路径分拣出的两行。

`erasure-ledger` 的账本按第八章的分层标注：捏合的熵增等于 D、双账本 ln 2、兰道尔账目恒等式及其取等/严格判据、受控拷贝的可撤回与约化态重合是绿色；阶段 B 的热量换算（兰道尔原理、Reeb–Wolf 两条平衡式）是文献结果（`ARGUED`）；“理想复位”把 I = D = 0 当作理想极限记账，是示意模型（`MODEL`）；单比特热浴交换的各项都实算（`NUM`），并与第八章的数值表逐行一致。账本两栏用中性灰（不占用青、品红），品红只给箭头横着的那一份（相干）。`copy` 另画灰色虚线的 σ（对角与 ρ 相同、相干相反），拷贝后两支箭头在局部重合。`dpi`（“两个态”一幕）把 ρ = |0⟩（琥珀）与 σ = |+⟩（灰色虚线）送进同一串去极化 λ = 0.5、绕 y 转 0.7 弧度、Z 基捏合、再去极化两次，右边每步一根中性灰的 D(ρ ‖ σ) 柱；绿色框给 `extended_quantum_relative_entropy_channel_dpi`，转动不变与反复作用不回升是第八章的手工推论（`NUM` 框里写明）。

`speed-limit-zeno` 的速度线与墙上的 MT、ML 刻度按 Mandelstam–Tamm、Margolus–Levitin 公式画出，芝诺冻结的极限是 Misra–Sudarshan 定理，三者都是文献结果（`ARGUED`）；“平均返回时间恒为 2”是第七章例子的手算与页面的数值核对（`NUM`）；绿色框只给第七章引用的两条定理：`record_time_lower_bound` 与 `monitored_return_conservation`。

`two-angle-addressing` 的琥珀色点是从北极出发的布洛赫方向，紫色是两根转轴 $a = \vv{e}_3$ 与 $b$（夹角 $\alpha$，$90^\circ$ 时 $b = \vv{e}_2$），白色小旗是转动带走的切向 $\vv{e}_1$，青色虚线圈是“绕 $b$ 转了 $j$ 次后离 $N$ 至多 $2j\alpha$”的界，寻址场景的球是玻璃球壳；覆盖场景的球是不透明的受光实体，45° 球冠是长在球面上的曲面片，青色是含当前点的颜色的球冠，灰色是其余球冠（冠心标号），露出来的品红是没有球冠盖住的地方。`trotter` 卡里琥珀色的锯齿是交替的小转动，白色的弧是目标转动带着 N 走的路，紫色的点是乘积 Pₙ 的转轴（空心的是其余几个 n）。绿色框只给第九章引用的四条定理（有限旋转字、Lie–Trotter 乘积公式、有理六轴覆盖、六色下界）；Lie–Trotter 乘积的转角、转轴与误差标 `NUM`；两角公式与欧拉分解标 `ARGUED`；斜轴的旋转字由页面按贪心规则当场构造、球面最小值由网格取样，都标 `NUM`，页面不声称是最短字。

`berry-loop` 的绿色框只给第十章用 `lean=` 引用的同纬度内积恒等式（`Latitude.latitude_dot`，赤道相邻两点的 $(1+i)/2$）；$\arg\Delta = \Omega/2$、贝里相位约定 $\gamma_B = -\Omega/2$、切向量平行移动转过所围面积（高斯—博内）与毛球定理按该章文献注记标 `ARGUED`；面积、转角与相位三个数各走一条路实算（`NUM`）。这一页的青色是回路（相邻两点的内积）与内积连乘的相位指针，品红是圈住的面积与箭头的转角，紫色是转轴与竖直轴上的零点。

`pulse-area-virtual-z` 的品红是“面积”的两面：左边包络下扫过的面积与右边球上同样大小的扇形；紫色是此刻的转轴（实验室系里是载频的 z 轴），青色是态在 z 轴上的影子 P(0)，白色虚线是对照的那条路（换序、电路字面、不失谐或同面积方波），失谐时两个终点之间的白色短弧标出差的角度；失谐时此刻的转轴画成淡色（包络两端它是竖直的），轴端走过的紫色虚线才是主角，标签写它离赤道最近处的倾角（窄舞台上缩成“轴端最低 12°”）。舞台上的白色虚线由页面按投影长度切段，轴端来回走的是同一段弧，紫色虚线按倾角切段（5° 实、3° 空），两趟的虚线才落在同一处。绿色框只给第十一章正文用 `lean=` 引用的本征态定态性（`energy_eigenstate_stationary`，抽屉里另有 `exp_mulVec_of_eigenvector` 与 `observer_pullback_trace_identity`）；面积律、旋转系消去载频、轴向共轭恒等式与虚拟 Z 调度按该章文献注记标 `ARGUED`；截断高斯与实验室系画法标 `MODEL`；失谐时的分段时序乘积标 `NUM`。`order` 卡只演示两个转动不对易，不代表该章三脉冲积分核误差界。

`parameter-shift` 的绿色框只给第十二章引用的 `projection_probability_flow`：虚线切线的斜率按它的对易子公式在 2 × 2 密度矩阵上算出；两点公式本身（参数位移律）是文献结果（`ARGUED`）；采样场景的每一发来自固定种子的伪随机数，散布与理论宽度是页面的数值（`NUM`）。这一页的青色是期望值曲线与 ±90° 两点（影子），品红是小步长差分。

`equator-concentration` 不引用任何 Lean 定理（第十二章引用的冻结定理与球面测度集中无关，正文强调它们相互独立）：E[x₁²] = 1/d、马尔可夫上界、x₁ 的密度 ∝ (1 − x²)^{(d−3)/2} 与贫瘠高原都是文献结果（`ARGUED`）；带内外的精确份额由不完全贝塔函数算出、舞台上的点是精确分布的分位数（`NUM`）。页面不画梯度。青色是赤道带里的点与带内密度，品红是带外的点与带外密度。`bound` 卡切到“份额与上界”场景：横轴 n = log₂ d、纵轴取对数，品红实线是带外的精确份额，品红虚线是马尔可夫上界，琥珀色的竖线是当前的 n。d ≥ 2⁹ 时鼓包薄得看不清，密度那一栏的右上角出现放大镜：纵轴换成 x₁√d、放大 √d 倍，带边 ±ε√d 落在窗外时用一行字写明。

`pairwise-shutter` 的青色是已知态 $A$、它那条直径上从 $-1$ 端到 $B$ 的垂足的一段（长度占直径的 $p$）、权重的虚线与“过”的方块；琥珀色是目标态 $B$ 与当前的比例；细曲线（墨色）是数出来的比例 $k/N$；紫色只在 `turn` 卡里出现，是两支共用的转轴；`turn` 卡的灰色虚线箭头是出发时的那一对（它的静态图停在转过 $306^\circ$ 处，与出发时分得开）。绿色框只给第二章用 `lean=` 引用的两条定理：`born_probability_skeleton`（过与不过两份权重非负、相加为 1）与 `rank_one_born_pairing_weight`（$\lvert\langle\phi\mid\psi\rangle\rvert^2 = \Tr(\rho P_k)$）；半角公式 $(1 + \cos\theta)/2$ 与随机方向上权重均匀是第二章例题的手算，页面三路数值核对标 `NUM`；快门计数是固定种子的抽样模型，比例趋向权重是大数定律（本书未形式化），浅色带 $p \pm 2\sqrt{p(1-p)/N}$ 只是参考尺度，一并标 `MODEL`。这一页不画布洛赫球上“影子长 $\cos\theta$”的读数，只画计数。

`chsh-dial` 的绿色框只引用第十三章正文用 `lean=` 引用的五条定理：经典上界（`classical_chsh_abs_le_two`，“隐方向”场景的 360 个等距隐方向、权重各 1/360 正是一个有限确定性纤维模型）、一侧可交换时 S² = 4I、四点谱、固定算子的 2√2 与幺正策略的贝尔值上界（取 d = 2 为手工推导）。贝尔态上的同平面关联 cos(夹角)、N = 4|sin α sin β| 与“转动 Bob 的一对方向，⟨S⟩ 最高恰为 √(4 + 4 sin α sin β)”是页面的数值（`NUM`）；均匀隐方向玩具模型与它的折线标 `MODEL`；一般隐变量测度下的 |S| ≤ 2 与无穷维 Tsirelson 界标 `ARGUED`。这一页的青色是四个余弦（量尺上一段段叠起来的四项、余弦弧）与给 +2 的隐方向，品红是两侧张开的面积、谱点 ±√(4 ± N)、弧与折线之差与给 −2 的隐方向；Alice 是实线箭头，Bob 是虚线箭头，时间轴转动 Bob 的一对方向 φ。

`syndrome-decoding` 的绿色框只给第十四章用 `lean=` 引用的两条：`orthogonal_syndrome_recovery`（解码(编码(σ, ρ)) = Tr(σ)·ρ）与 `pauli_word_mul`（泡利字乘法的交叉相位；“灯亮不亮看模 2 辛奇偶”是正文由它推出的读法，页面照此写明）。三比特码只纠一个 X、纠任意单比特错误要更大的码与 Knill–Laflamme 条件标 `ARGUED`；“量校验再查表翻回”的解码器与柱子在房间之间滑动的画法标 `MODEL`；振幅、综合征、解码后的 2 × 2 矩阵与重合度实算（`NUM`）。这一页的青色是振幅柱子与码空间那间房，品红是错误与亮起的校验，琥珀只给解码器这一步翻回的比特，虚线是原来的态。

`braiding` 的绿色框只给第十四章用 `lean=` 引用的 `crossing_yang_baxter`（任意架上的三股恒等式）与 `quandle_coloring_markov_invariant`（有限幂等架的闭合着色数在 Markov 等价下不变）；平面里双交换解不开而空间里能借第三方向解开（Bₙ 与 Sₙ）、Artin/Alexander/Markov 定理、σ₁³ 闭合成三叶结标 `ARGUED`；世界线画法（时间朝上，σ<sub>k</sub> 是从上往下看逆时针半圈、左边那股从前面过）标 `MODEL`；颜色传输与闭合着色数由穷举实算（`NUM`）。ℤ/3 的三个颜色在绳子上写成数字 0、1、2，不占用青、品红；世界线是中性墨色，琥珀只给此刻的时间平面与此刻的颜色，青色与品红只用在闭合弧上（颜色对上 / 对不上）。对照卡（`inverse` `twice` `yb` `stabilize` `trefoil` `rack`）右边那条编织的底端颜色取左边的，多一股时抄末位。世界线与闭合弧用 `kit.solid` 画成受光的实体管，前股遮住后股，还没走过的路保留虚线。

`walk-spreading` 的绿色框只给第十六章用 `lean=` 引用的对称硬币引理（`SymmetricCoinMaximalWalkEntanglement.result`，关于 2p 个模式上单激发 W 态的几何纠缠）；页面不计算这个纠缠量，只画分布。镜像对 (0, x)、(1, −x) 的概率之和与硬币无关、$c_*$ 把每一对均分，是正文证明梗概里的一步，页面上作数值核对（`NUM`）；线上 Hadamard 游走宽度按 n 线性增长、黏合树指数分离与一般图至多二次加速标 `ARGUED`。这一页的青色是量子游走的分布与宽度，灰色（中性）是经典随机游走，品红只给量子分布比镜像 P(−x) 多出的部分，琥珀只在“宽度”场景标当前步数。

`gate-word-polytope` 与 `sphere-escape` 的 `liuhui`、`zu` 分工：那两张讲平面里的割圆（多边形周长逼近圆、有理读数与 π 之间的缝），本页讲有限 {H, T} 门字从北极出发在布洛赫球面上的落点集 𝒮_L、凸包 P_L 与离目标的最近距离。绿色框只给第十六章用 `lean=` 引用的连续两轴有限字命题（`two_axis_finite_word`），并写明它是连续轴圆的对照、不涉及离散门集；可达点、最短门字、凸包、径向间隙 1 − h 与覆盖半径 ε_L 都是页面实算（`NUM`）；Solovay–Kitaev 渐近字长标 `ARGUED`，页面不拟合速率。这一页的青色是可达点与凸包，琥珀是目标方向（或最坏方向），品红是到最近点的弧、径向间隙与空球冠，紫色是 H 与 T 的转轴。舞台用 `kit.solid` 画玻璃布洛赫球壳与不透明的受光凸包，`shrink` 的阶梯图仍画在二维叠层上。

`grover-reflections` 的舞台是目标轴 $W$（竖）与失败轴 $B$（横）张成的平面：琥珀色是当前的态与当前这一步的柱子，青色是态在 $W$ 上的影子（成功振幅）与每一步的成功概率柱，品红是在 $B$ 上的影子，紫色是每一步转过的 $2\theta$；两面镜子（失败轴与 $\lvert s\rangle$ 那条线）用中性灰虚线。绿色框只给第十五章用 `lean=` 引用的 `uniform_operator_rotation`（页面取单列、$p = 1/N$）；查询下界 $\Omega(\sqrt{N})$ 标 `ARGUED`；镜像逐次作用、最佳步数逐个比较（只在第一个半圈 $(2n+1)\theta \le \pi$ 里比）标 `NUM`，两次镜像之间箭头尖沿垂线滑过镜面只是动画。

`phase-gears` 的舞台从上到下是一排相位齿轮（紫色，每只对应 $k$ 的一个二进制位，选中的频率用到的那几只亮着）、选中频率 $k$ 的相位箭头链（青色箭头，墨色合成箭头）、寄存器里的周期梳子（青色格，琥珀色框是扫到的格）与频率谱（青色柱，琥珀色框是选中的 $k$，品红小三角在 $sQ/r$）。绿色框只给第十五章用 `lean=` 引用的 `sum_annihilator_character`：$r \mid Q$、起点为 $0$ 时梳子是 $Q/r$ 的倍数所成子群的零化子，链上的和就是这条命题的和；QFT 的二进制乘积分解（齿轮）、$r \nmid Q$ 时的狄利克雷核集中与连分数读阶标 `ARGUED`；谱由直接求和算出标 `NUM`。页面的“读出阶”取分母不超过 $\sqrt{Q}$ 的最后一个渐近分数。

`rapidity-lightcone` 的舞台是时空图本身（横轴 x、竖轴 t、两轴等比）。白色（墨色）是光锥、零向量与光锥上的珠子，也是“世界线”场景里的静止世界线（粗线）与因果菱形；青色是闵可夫斯基一侧：双曲线 t² − x² = 常数、被推动的点、经 A 的折线与它的固有时刻度；品红只在“对照”场景里出现，是欧氏转动走的圆 t² + x² = 34；琥珀只给当前事件（Bv，即 v 在旅行者坐标里的读数）、以快度 η 运动的旅行者的两根轴 t′、x′（η = ln 2 时 t′ 轴穿过 v = (5, 3)，与第十七章总览图第 II 栏、视频 `boost` 段同一倒向）与 t′ 轴上的单位刻度、空间位移 (0, w) 与折返点 A；`cone` 卡的空心淡白珠子是 η = −0.6 与 0 时珠子的位置。绿色框只给第十七章用 `lean=` 引用的三条：`bogoliubov_norm_conservation`（推动保持 t² − x² 由它一步代数得出，页面照此写明）、`null_cone_spatial_rigidity`（卡尺场景）、`eq_smul_minkowski_of_null`（比例场景，取 S(v) = minkowski(kBv)）；把 B(η) 读作速度 β = tanh η 的洛伦兹推动、Δτ ≤ Δt 与零线上 Δτ = 0 按该章文献注记标 `ARGUED`；推动、转动、珠子与各段固有时实算（`NUM`）。路线图候选里的“两次变换快度相加”与“同时线倾斜”正文没有对应的句子，未做成卡。

`lattice-gauge-loop` 的绿色框只给第十八章用 `lean=` 引用的两条：`selected_tree_transport`（树输运相位的根点归一、树边重建、端点规范协变）与 `anchored_phase_classification`（锚定规范下 χ 不变、χ 相同当且仅当规范等价、c + a = m + k − n）；边相位、回路相位、树输运相位与计数实算（`NUM`），“沿树拧平”取 g = rootPhase⁻¹、弦的回路相位等于所围方格之积也是数值核对；格子画法、边的方向、生成树（全部横边加最左一列）与时间轴上的中间路径 e^{isθ} 标 `MODEL`；回路相位读作磁通、连续极限与非阿贝尔威尔逊圈标 `ARGUED`。单格的边方向与生成树照例题 `ex-plaquette-phase`（0 → 1 → 2 → 3 → 0，T = {e₀, e₁, e₂}）。这一页的青色是生成树、根到锚点的树路径与它的相位，品红是方格与弦的回路相位，紫色是顶点规范，琥珀只给此刻在拧的顶点或边；边上的相位指针是中性墨色。`two` 卡改的是边相位本身，不是规范变换，页面读数里写明，说明行分列左格、右格、外圈各变了多少度。每个表盘上淡白（回路为淡品红、锚点路径为淡青）的弧是它的指针从 s = 0 起扫过的角度，满一圈画成整环；规范变换下只有边表盘有弧，静帧也看得出“边在转、回路不动”。标题里的回路相位都是四分之一圈时写 1、i、−1、−i，否则全部写度数。

`layered-network-cut` 与 `eth-horizon-crossover` 的 `bridge`、`narrow` 分工：那两张讲宽度三桥图的单次抽样流矩阵与四道割（冻结三项 `QMinCut`，另有手工推导的 `3bd` 割），本页讲 32 格开边界二元 MERA 式层级网络里，把底边一段区间切下来要割断几条键。舞台上的网络是示意模型（`MODEL`）；最小割由增广路实算，527 段区间都不超过 $2\log_2 L + 1$（`NUM`）；“跨割的秩 ≤ χᵏ”在一般网络上、RT 公式与 Swingle 的 MERA 类比标 `ARGUED`；绿色框只给第十九章用 `lean=` 引用的 `QMaxFlow_le_QMinCut`，并写明层级网络不在它的范围内。这一页的琥珀是选中的区间 A、B，品红是最小割断的键（带短横），青色是割内侧的张量与键，其余的键是中性灰。

`complexity-growth` 有两个场景。“增长”是 8 个量子比特、固定种子哈尔随机两比特门的砖墙电路：半链熵（青色）由 16 × 16 约化密度矩阵的本征值逐层实算、门数与跨割门数按门表数出（`NUM`）；熵不超过 4 比特与每道跨割门至多加 2 比特（灰色台阶）、exp(O(N)) 复杂度天花板与热化后预期线性增长按第二十章文献注记标 `ARGUED`；品红的“预期复杂度” min(门数, 2^N) 与天花板的常数是示意模型（`MODEL`；`saturate` 卡停在第 14 层：熵在第 13、14 层都是 3.14 比特，淡色的后段第 40–90 层才在 3.18–3.36 比特之间起伏，说明里三件事分开写），页面不声称算出了复杂度；把品红上升段读成体积的 CV 标 `OPEN`（舞台上的红字与依据框用同一个 `--warn`）。“深度”是第二十章的开放边界链：青色的砖是 N + 1 道门按最早可放的层排好，品红三角是折返点 S，白线是 minDepth(N, κ)，灰色虚线是旧公式；`floor` 卡的静帧用灰色虚线框与淡品红三角叠出起点 {2, 3} 的 9 层；绿色框只给本章用 `lean=` 引用的 `OpenIntegrableCircuitMinDepth.result` 与 `OpenIntegrableCircuitDepthRefutation.result`，CNOT 下界与偶圈长度不上页面。路线图候选“最小深度的下界”做成 `floor`，“增长停在哪里是开放的”改为 `ceiling`（天花板是文献结果）与 `cv`（开放的是 CV 读法），并按正文的两个反例加了 `eight` 与 `eleven`。

`norm-lattice` 与 `pythagoras-number-escape` 的 `hippasus`、`locked` 分工：那几张讲渐近分数逼近 √d 与 ±1 的接缝，本页讲整数格与范数等值线：艾森斯坦格画在复平面 x + y·e^{iπ/3}，换成整数坐标 (P, Q) = (x + (t + 1)y, y) 读出 Qform(t, ·, ·)；黄金整数画在 (g, ḡ) 平面，范数是矩形面积。绿色框只给第二十三章用 `lean=` 引用的四条定理（`Qform_eq_eisNorm`、`Qform_discriminant`、`Qform_range_eq_eisNorm`、`pell_form_eq_four_mul_norm`）；正文以行内链接提到的 `pell_pm_four_iff_signed_lucas_fib` 不在页面上标绿，`units` 卡只展示 φᵏ 的 (2a + b, b) = (Lₖ, Fₖ) 与范数 (−1)ᵏ（`NUM`），不声称它们是全部解。格子面积 √3/2、系数是基矢的内积、判别式 = −4 × 面积²、“取到的值”逐点代入都标 `NUM`；非整数 t 的中间帧、两种坐标之间的过渡与两次乘 φ 之间的滑动标 `MODEL`；`skew` 卡在整数坐标的斜椭圆之外，用淡色点与青色虚线圆画出同一批格点在复平面里的位置，细线连起每个格点的两处位置（(8, 3) 连到 (−1, 3)）；`range` 卡的静态图停在 t = 1，细线（走过的路）与值域条是主角，与 `skew`（t = 2）不是同一画面；四元数范数在 ℚ 中定义 ℤ 标 `ARGUED`。这一页的青色是当前点所在的那条范数等值线及其上的格点、黄金场景里迹的对角线与影子，品红是格子（面积）与黄金范数的矩形和它那一级的双曲线，琥珀只给当前的点与正在滑动的基矢 u₂，其余等值线是中性灰（虚线上没有格点）。

`euler-product-sieve` 与 `sphere-escape` 的 `thirteen` 分工：那两张讲“乘起来加一”找到清单外的素数，本页讲有限个素数的欧拉乘积怎样逼近 ζ(s) 以及筛的余项。舞台上方是实轴 1 < s ≤ 4 上墨色的 ζ(s)、青色的前 K 个素数的乘积与其间品红的缺口（纵轴按“值 − 1”取对数，刻度写值本身），品红虚线是乘积加上下一个素数的 p⁻ˢ，右边的放大镜把当前 s 处的缺口按品红格的 n⁻ˢ 自下而上拆开；下方是整数 1 到 96，青色在乘积的展开里，品红带着清单外的素因子；琥珀只给当前的 s 与刚加进的素数的格子。绿色框给第二十二章用 `lean=` 引用的 `riemann_zeta_euler_product`、`riemann_zeta_dirichlet_sum_eq_euler_product`、`riemann_zeta_residue_one` 与经典 RH 的 `riemannHypothesis`（Lean 对复数 s 陈述，页面只取实数 s）；余项等于最大素因子大于 p<sub>K</sub> 的整数之和、在实数 s > 1 上大于 p<sub>K+1</sub>⁻ˢ 与 ζ(2) = π²/6 按该章例题标 `ARGUED`；ζ(s)、乘积、放大镜各段与“差不到 1% 要几个素数”实算（`NUM`）。页面只画绝对收敛域的实轴切片。路线图候选里的“只用 2”“用到 5”“用到 31”“s 越靠近 1 需要的素数越多”“筛的余项”依次做成 `two`、`five`、`thirtyone`、`near`；“筛的余项”并进 `five`（静态图停在 s = 2，点这张卡时琥珀色竖线从 s = 4 扫到 1.3，垫底的始终是 7⁻ˢ），另加 `all`（到 97 格子全青，停在 s = 1.2，缺口 1.23 仍占 ζ 的五分之一以上，与静态图 `ch22-euler-staircase` 的 s = 2 不是同一个数）配推论 `cor-dirichlet-sum-eq-euler-product`。

`blade-multiplication` 的舞台左边是乘法表（8 块刀片、4 个泡利字或向量自乘的 3 × 3 九项），右边把选中的一格拆开：上方三行是左、右掩码与异或（两边都有的位画青色叉），下方一行一步，右因子逐个向左越过较大的左因子，每次交换画成两条交叉的品红线，排好后同号一对汇成青色的 +1；琥珀只给当前一格与当前这一步，紫色只在 `pseudo` 卡里框出 I₃ 的一行与一列（体积）。三维刀片的位运算规则本章没有冻结成 Lean 定理：8 × 8 表与逐步排序标 `NUM`（逐格与泡利矩阵乘积核对），排序的画法标 `MODEL`，Cl(3,0) ≅ M₂(ℂ) 与 Gottesman–Knill 标 `ARGUED`；绿色框只给本章用 `lean=` 引用的定理：泡利字场景的 `displacement_mul`、`qubit_weyl_star`（`displacement_two_anticommute` 在声明地图里），向量场景的 `B_formula_core`（B(3, 4, 12)² = 169·I 的乘法本身是 `NUM`）。抽屉里的“声明地图”列出第二十五章 `lean=` 引用的全部 9 条冻结定理，测试按章节文件与锁文件核对条目数与链接。路线图候选的 e₁e₂、e₂e₁ 变号、e₁₂e₁₂ = −1、伪标量、泡利字依次做成 `e2e1`（同时交代 e₁ · e₂ 不交换、表里那一格是青色）、`square`、`pseudo`、`pauli`，另按例 `ex-xor-pauli-table` 第 3 条加了 `vector`。

`zyz-compile` 与 `qubit-geometry` 的 `hadamard`、`turn2` 及 `two-angle-addressing` 的 `address` 分工：那几张讲 H 门绕对角轴的 180°、旋子转两整圈变号、从北极出发的两角寻址，本页讲第二十六章的正向编译：三段 R_z(α) R_y(β) R_z(γ)（γ 先作用）在八个刀片掩码上按异或乘成一枚旋子，并用夹心积转动箭头与整个三脚架。舞台上琥珀是当前的箭头 v，紫色是固定的 z、y 转轴（这一段加粗）与旋子自己的转轴 n（虚线），青色是 v 在这一段转轴上的影子（不动），品红是 v⊥ 绕轴扫过的扇形（虚线分成左右两个半角），白色是三脚架 Re₁、Re₂、Re₃ 与走过的路。第二十六章用 `lean=` 引用的四条冻结定理都在状态一侧（`blochMatrix_trace`、`bloch_blochMatrix`、`bloch_geometry_of_isHermitian`、`norm_bloch_le_trace_of_posSemidef`），页面只在箭头的纯态 ρ = blochMatrix(1, v) 上标绿并当场核对，抽屉里的声明地图恰是这四条；旋子编译本身没有冻结定理，乘积、三列、转轴与转角标 `NUM`；任意 U(2) 的 ZYZ 分解、Spin(3) → SO(3) 二对一与“单位旋子即一次绕轴转动”按该章文献注记标 `ARGUED`。路线图候选“X 门”正文没有对应的句子，未做；“任意轴”做成 `fold`（单一转轴），T 门 (π/4, 0, 0) 只是绕 z 的一段转动，与 `sandwich` 同一种画面，不单列卡，由 `h` 的说明交代一句，“夹心作用”做成 `sandwich`，另加 `chain`（例题的三元组 (0.37, −0.81, 0.52)）。

`fixed-point-convergence` 讲“怎样收束、收得多快”；第二十四章的余弦蛛网全部用这一页（`far` 从 x₀ = 3 出发、看全程，第一步落进 [−1, 1]），`sphere-escape` 的余弦场景只留在它的完整实验室里，不再被章节按卡引用。舞台是蛛网图（曲线 y = f(x) 与直线 y = x），“跟着放大”时以不动点为原点重新标尺。绿色框只给第二十四章用 `lean=` 引用的 `golden_fixed_point_unique`（φ 是 1 + 1/x 唯一的正不动点）与 `rational_inverse_endpoint`（只取其中 θ* 的存在、唯一与 0 < θ* < 1）；全局收敛、严格交替的条件与误差比极限 −sin θ* 是第三十三章例 `ex-ch33-mutual-cosine-monotonic-lock` 把端点定理与现成实分析结果接起来的既有结果应用，标 `ARGUED`；[0, 1] 上的压缩常数 sin 1、牛顿二次收敛、残差双边界与 (1 + sin 1)/b² 界按 §24.4–24.5 的文献注记标 `ARGUED`；轨道、残差、“单纯迭代要走几步”与连分数部分商都以 70 位定点整数实算（`NUM`）。`newton` 卡停在第 2 步（视野宽约 10⁻⁴，正确位数 0 → 1 → 4），切线这一步还看得见；第 4 步的精度交给静态图 `ch24-three-speeds`。这一页的青色是曲线 y = f(x)（只读投影）与单位圆上 P 的横坐标 θ*，品红是斜率那一半：不动点处的切线、牛顿沿切线走的那一段、λ = sin θ* 的高度与残差竖线；琥珀只给当前这一步或当前读数；走过的折线是中性墨色，灰色虚线是最陡斜率 −sin 1 与残差的楔形边界。路线图候选“开普勒方程”“半程落体”讲的是 θ* 住在哪里，正文那里没有关于收束快慢的句子，未做成卡；正文讲了而候选没有的“单位圆上的线与面”（`circle`）与“十进制千分尺”（`ruler`）补做成卡。


`mutual-observer-attractors` 与 `fixed-point-convergence`、`layered-network-cut` 分工：第二十四章讲单个余弦迭代怎样收束，本页讲两个观察者同时互读 (x, y) ↦ (cos y, cos x)：舞台是两人读数的平面，青色是两人的读法 x = cos y 与 y = cos x，灰色方框是走过的各拍，空心的环是每两拍取一次的样本（同一条轨道的偶数拍，按余弦求值次数计并不更快），琥珀只给这一拍；平面下方的窄条带横轴是余弦求值次数，每根灰色细柱是 A 那一拍的有符号误差 x − θ*（对称对数刻度，朝上高于 θ*），偶数拍带环，`alone` 看见逐拍变号、`round` 看见带环的柱全在一侧；第十九章讲层级网络的离散最小割，本页的“极小割”场景是两段边界区间在静态 AdS₃ 真空里的测地线竞争，品红是较短的割，青色是它围出的纠缠楔，琥珀是两段区间 A、B，虚线是落选的割。依据分层：绿色框只给第三十三章用 `lean=` 引用的 `QuantumMaxFlowMinCut.result`，并写明它是离散桥图、不覆盖舞台上的连续图；Ryu–Takayanagi 两区间相变与 ln 形式的测地线长、g = cos∘cos 的压缩与无二周期、每拍 −sin θ* 与每轮 sin²θ* 是例 `ex-ch33-mutual-cosine-monotonic-lock` 的既有结果应用（第 5–9、12–14、20–23 项），与 Ryu–Takayanagi 一样标 `ARGUED`；轨道与割长标 `NUM`；“观察者”“互为故乡”标 `MODEL`。路线图候选里的 `wells`（势阱变形网格）是纯诠释画面，`pinch` 与 `repeated-projection` 重复，`disconnected` 已由 `transition` 的播放起点覆盖，三者未做成卡；候选里的 `finite_record_pinching_idempotent`、`finite_contracting_updates_stabilize` 舞台上没有对应画面，不标绿。

`self-referential-table` 的舞台是一张可点击的 N × N 表 T = Σ vₐvₐᵀ（vₐ 取前 r 个离散余弦向量，N ∈ {4, 8, 12}），青色是正的格、品红是负的格，琥珀只给选中的格、刚加进来的一项、当前的秩或当前这一步。四个场景：扩表（对角格之和 = 秩，地址槽）、读表（第 i 行逐项读第 j 列；`dual_read` 开在 N = 4、r = 2，点对角格时乘积全是平方，对角格只是 T² = T 的一项，原 `diagonal` 卡已并入这张）、自愈（点格子加 ε，迭代 3T² − 2T³，右边是每一步的本征值，½ 以上青色、以下品红）、正交补（‖Tψ‖ = cos θ）。绿色框只给第三十五章用 `lean=` 引用、且落在舞台上的 `finite_memory_history_capacity`（扩表场景：r 行两两正交的记录可被完全区分，故 r ≤ N）；本章其余六条冻结定理只在抽屉的声明地图里。“对称幂等 ⟺ 正交投影”“迹 = 秩”与牛顿—舒尔茨迭代的收敛阈值、二次收敛标 `ARGUED`：‖Δ‖₂ < (√3 − 1)/2 时回到同秩的投影（离原表很近，一般不是原表），‖Δ‖₂ < ½ 时回到某个投影；“生命扩表”“T = T(T)”的诠释标 `MODEL`。本页与 `repeated-projection`（单比特投影的幂等）、`sphere-escape` · `diagonal`（康托尔对角线逃逸）不画同一画面：这里不画对角线逃逸，只画对角格自己读自己。

`quantum-fairness-ledger` 把第 31 章的五重公平中的五本账（席位、得失、关系、复制、遍历）画在同一颗布洛赫球上，每本账旁一根总额为 1 的柱子；正文的“博弈公平”（一致放大旋转步幅）没有单独的场景：平面里每步转过同一角度的图景已在 `grover-reflections` 里画出，再加一个场景会冲淡主角。青色是留在里面的（影子、A 自己留下的 ‖r_A‖²、副本的箭头、窗口与命中），品红是让出去的（横向的面积、二体纠缠、复制丢掉的部分），紫色是三体纠缠 τ₃ 与遍历场景的转轴，琥珀是读者拖动的参考轴、当前的态与当前一步。绿色框只给第 31 章用 `lean=` 引用的六条：`rank_one_born_pairing_weight`、`complementary_context_probability_pythagoras`、`no_cloning_inner_product_criterion`、`bell_pure_state_has_maximally_mixed_marginal`、`TorusOrbitEquidistribution.result` 与 `TorusObservationWindowReturns.result`（窗口取 h(x) = cos 2π(x − c) 落在开区间里的那段弧）。哈尔测度、CKW 单配性、对称 1 → M 克隆保真度 (2M + 1)/(3M)（第 31 章正文未写，页面补充的文献背景）、零边界窗口频率（既有结果的应用，见注记 `rem-ch31-weyl-window-equidistribution-literature`）与 Hecke–Kesten 有界余项（文献结果）标 `ARGUED`；“公平”的诠释与把黄金旋转画成两个绕竖轴进动的态标 `MODEL`。关系场景走的态族 a|000⟩ + b|110⟩ + c|101⟩ + g|111⟩ 里的 W 型态是 |W⟩ 对 A 翻转一次，纠缠量与正文注记里的 |W⟩ 相同。舞台用 `kit.solid` 画玻璃布洛赫球壳，球冠、面积片、副本收缩球与遍历窗口是受光实体，账本柱仍画在二维叠层上。

`spherical-degeneracy-radar` 与 `two-angle-addressing` 的 `address`、`pole` 及 `berry-loop` 的 `octant` 分工：那几张讲从北极出发的两角寻址、极点的方位角冗余与八分球回路的面积和相位，本页讲第三十四章的“读不出差别的观察者在哪里”：琥珀色是观察者探针 O 与它的轴，青色是两个结果落在观察者轴上的影子（读数）与青色虚线的盲圈（读数相同的观察者所在的大圆），淡青色是走过的盲圈，品红是第二次转动扫过的横向面、两个结果之差与两面小旗的夹角，紫色是极轴 ±e₃ 与差旋子 D 的小盘；实心点是一次（一步）的结果，空心圈是两次（两步）的结果。旋子按该章算例在 Cl(3,0) 里逐项相乘：R₁ = (1 − e₁e₃)/√2，R₂ = ((1 − e₂e₃)/√2)((1 − e₁e₂)/√2) = exp(−π/4 e₁e₂) R₁（左乘），两者都把 +e₁ 送到 +e₃。绿色框只给第三十四章用 `lean=` 引用的四条（第四条 `observer_pullback_trace_identity` 见下文“拉回”场景）：`unit_perpendicular_pair`（与两根差向量都正交的单位向量）、`partition_inseparable_iff_kernel`（读数相同即同一纤维）与 `covariant_commutator_formula`（D 与 e₃ 对易、与 e₁ 不对易）；“简并处反演出观察者站位”标 `MODEL`；Berry—Pancharatnam 相位与虚拟 Z 门标 `ARGUED`，页面不计算；旋子乘积、读数与盲圈实算（`NUM`）。“拉回”场景（`pullback`）把 θ = 60°、φ = 90° 的两个结果绕斜轴 k（离 e₃ 60°、方位角 220°，紫色）转过 ψ 让琥珀色的观察者读，墨色虚线是态不动、观察者转回 −ψ 的 R⁻¹O；两种读法逐位相同，转轴按钮可拨到观察者自己的轴上，此时 R⁻¹O = O、读数不随 ψ 变。绿色框另给 `observer_pullback_trace_identity`，写明页面只演示单量子比特幺正信道、一步演化这一个实例（迹读数 (1 + O·v)/2），把不动效应读成一根轴所需的旋转与协变条件照正文写。路线图候选的赤道反射轴族、`chirality`、`virtual_z` 未做：正文没有反射轴族的句子，后两者分别是 `berry-loop` 的 `reverse` 与 `pulse-area-virtual-z` 的 `vz`。舞台用 `kit.solid` 画玻璃球壳，扫过的面、小旗与管线是受光实体，差旋子小盘仍画在二维叠层上。

`unified-field-slice` 只覆盖第三十二章创生律与物理六域（`ch32-s04-generative-laws.md`–`ch32-s05-physical-fields-and-six-domains.md`，即 §32.4–32.5；八纲领罗盘见 `meta-unification-compass`）。四个场景共用一条时间轴：“时钟”是单位圆加双曲线 t² − x² = 1，θ = gd(η)，青色的线是 cos θ = 1/γ（固有时率），品红的高是 sin θ = tanh η（速度），紫色是弧长 θ；“不动点”（`fixedpoint` 卡）只有单位圆，时间轴是角 θ，紫色的弧长 θ 与青色的影子 cos θ 在 θ* 处等长，品红的高 sin θ 在 θ* 处读作局部压缩率而不是速度；“回路”是球面上的旋子换位子 U = R₁R₂R₁⁻¹R₂⁻¹，琥珀色只给参考箭头的尖端，品红是没合上的缺口，紫色是转轴（`plaquette` 卡是两个平面；同一个平面 U = 1 的对照由平面按钮给出，第三十二章在定理第 2 款之后改引 `lattice-gauge-loop` · `anchor`）；“视界”是内接于球的正二十面体，青色是视界以内的边，品红是割断的边与每个顶点缺的 60°，琥珀是视界 λ。绿色框只给本章用 `lean=` 引用的三条：`eq_smul_minkowski_of_null`、`anchored_phase_classification`（只管单一平面的圆周相位，页面写明两个平面的换位子不在其内）、`QuantumMaxFlowMinCut.result`（桥图，页面写明二十面体不是它的实例）；Gudermann 恒等式、Dottie 不动点（既有结果的应用，见第三十三章例 `ex-ch33-mutual-cosine-monotonic-lock`）、720° 角亏、换位子曲率与秩 ≤ D^|∂A| 标 `ARGUED`，线/面积/视界/相互作用源的读法标 `MODEL`。路线图候选 `mincut`（桥图）与第三十章 `eth-horizon-crossover` · `bridge` 同一画面，改为二十面体上的 `horizon`；`generations`（内部空间三轴世代）在 §32.4–32.5 正文里没有可引用的句子，未做。回路与视界用 `kit.solid` 画不透明的受光球与正二十面体，球面上的轨迹管与缺口随实体遮挡；时钟与不动点仍是二维图。

`forgetting-rebirth-attractor` 的舞台是单位开圆盘（两轴等比），白色圆周是第三十六章的纯光视界 θ = 90°；三个场景画在同一张圆盘上。“阶梯”：从 θ*（cos θ = θ 的根）出发，η<sub>k</sub> = η₀ + kΔη，η₀ = gd⁻¹(θ*) ≈ 0.8173；Beltrami–Klein 半径 r = sin θ = tanh η、测地线是直弦，庞加莱半径 ρ = tan(θ/2) = tanh(η/2)、测地线是与圆周正交的圆弧，两者由径向等距 ρ = r/(1 + √(1 − r²)) 连续变形；两种固有时率 √(1 − r²) 与 (1 − ρ²)/(1 + ρ²) 都等于 sech η。右侧（窄屏在右下角）的放大镜按 10 的整数次幂缩小视野，品红的缝 1 − r 按 2/(e<sup>2η</sup> + 1) 直接算，不经 1 − tanh。“轮回”：外部角度尺每步加 Δθ = θ₁ − θ*（阶梯的第一步），越过 90° 的那一步记作恰在圆周上，下一步回到圆心；一圈一根辐条，折叠后第一次撞边之后的步按“步号模周期 p”落到 p 个位置；折叠程度 f 可拖，每个点沿自己的圆转过原角度的 f 倍，灰色虚线弧是转过的路、淡色空心圈是展开时的位置（`quotient_fold` 的静态图因此看得见折叠这个动作）。原 `horizon_gap` 卡（Δη = 1.5 走到第 10 级）并入 `staircase` 的说明，靠步长滑块即可复现。“分式”：w = (s − 1)/s 下直线 Re s = c 的像圆。青色是阶梯的点、过每一级的测地线、角度尺走过的路与像圆，品红只给到边界的缝与撞上圆周的那一步（以及小图里被捏掉的相干 ½s²），琥珀只给当前一步与当前的像圆；回到圆心的虚线与辐条是中性灰。绿色框只给第三十六章用 `lean=` 引用的四条：`pinching_hilbert_schmidt_pythagorean` 与 `pinching_discarded_coherence_mass`（轮回场景，取 ρ = ½[[1 + c, s], [s, 1 − c]]）、`target_factors_iff_continuous_partition`（折叠：读出 = 步号模 p，目标 = 角度）、`cayley_ratio_norm_one_iff_critical_line`（分式场景）；逆古德曼变换、两种圆盘的度规与等距标 `ARGUED`；阶梯、擦表、轮子与“约去轮回”的读法标 `MODEL`；各数实算（`NUM`）。路线图候选的 `pinching_vonNeumannEntropy_ge`、`lorentz_boost_preserves_minkowski`、`conditionalState_isState` 不在本章的 `lean=` 引用里，未上页面；兰道尔下界 k<sub>B</sub>T ln 2 本章正文没有提到，未上页面；候选卡 `attractor_return` 与终章 `spatial-attractor-deja-vu` 重复、本章没有对应的句子，未做；正文讲到的分式临界圆补做成 `cayley`。

`pointer-ontology-deref` 的三条路共用一条以“步”为单位的时间轴，舞台是同一排 N = 64 格内存：上面是桶链式路由树（63 个开关，按“层、前缀”编号），下面是扫描总线，右边是第三十八章 N = 4 的二级页表（b₀ = 0x1000、T₁ = 0x2000、D₁,₂ = 0x9000 取自正文，其余地址为补全表格而选）。页表场景（`four_loops`、`self_map`、`diagonal_hit`）把路由树与扫描带整体收起，页表居中，琥珀只留在此刻读到的那一格或那张表上；只走一跳时（`diagonal_hit`）左边并排画指针寄存器 p 与它读出的 *p（p = 0x1000 = *p，青色“=”），下面对照一枚普通指针 p = 0x2000 读出 T₁[0] = 0x7000（“≠”）。青色是设好的路由开关与走过的跳，墨色是扫描读过的格与要读的格，琥珀只给此刻的读头（扫描读头、路由前沿、正在读的槽、刚读出的值）；不在焦点的那两条路整体减淡。绿色框只给第三十八章用 `lean=` 引用的 `diagonal_landing_fixed`（页表场景），页面画的零号槽 Mem[0x1000][0] = 0x1000 是自地址闭环（槽里存的是地址），要接到这条定理还须整行捕获 g(a₀) = diagonal(f, g)，页面不核对它，图注与依据框照此写；桶链式 QRAM 的 O(log N) 深度（Giovannetti–Lloyd–Maccone 2008）与 x86-64 递归页表标 `ARGUED`；“观察者是记忆指针”“p ≡ *p 的本体寻址”与“一拍走一层”的时间轴标 `MODEL`；页面不声称零号槽的一步是可实现的算法加速。路线图候选的 `stack_frame`（躯体栈帧）与 `theta_star` 未做：前者在正文里只是比喻表格的一行，后者属于第三十三、三十五章的不动点页面；候选 `idempotent_iff_range_fixed` 不在锁文件，`finite_contracting_updates_stabilize` 不在本章正文，均不标绿。本页与 `self-referential-table` · `dual_read` 的对角格（对角格自己读自己）、`sphere-escape` · `diagonal`（康托尔对角线逃逸）不画同一画面：这里画的是地址解引用的路径与步数。

`self-sustaining-spinor-flow` 与 `qubit-geometry` 的 `turn2` 分工：那一张在布洛赫球上看态 B 转一圈、两圈和旋子标量部 w 的读数，本页讲第三十九章的旋量双线性量与单侧光带：青色是流向量 J = ψe₃ψ̃（箭头长 ρ，虚线是它走过的路）；品红是自旋面 S = ψe₁e₂ψ̃，画成由 Re₁R̃、Re₂R̃ 张成、边长 √ρ、面积 ρ 的正方形（在三维里 S = I J，正是与 J 垂直的那块面）；紫色是转轴 n、绕 n 一圈的单侧（莫比乌斯）光带与插在 J 方位上的小旗，小旗方向 cos(t/2) n + sin(t/2) r 是 ψψ̃₀/ρ 的两个分量，旗尖走过的路是光带的边（两圈才闭合）；琥珀只给小旗此刻的落脚点；虚线小旗是出发时的那一面。三个平方 J²、−S²、ρ² 由 Cl(3,0) 逐刀片乘出（`NUM`），菲尔兹恒等式（含狄拉克旋量的 J<sub>μ</sub>J<sup>μ</sup> = σ² + ω²，页面不画）与 Spin(3) ≅ SU(2) → SO(3) 双覆叠按第三十九章文献注记标 `ARGUED`；J 是欧氏向量、S 是欧氏双矢量，“流向量”“自旋面”的叫法与时间流、规范面的读法同“无底物自指旋量流”“观察者即宇宙本体”一起标 `MODEL`。绿色框只给该章定理 `thm-ch39-double-cover-no-section-and-720-lift` 用 `lean=` 引用的两条：`no_continuous_global_section` 与 `circle_double_cover_history_lift`。图注里说小旗“与出发时相反/同向”，不说“朝下/朝上”（舞台的视角里小旗是横着的）。光带用 `kit.solid` 画成有厚度的受光实体，单一紫色，明暗只来自固定在相机上的灯：莫比乌斯带上没有不留接缝的全局两面，所以不给“两叶”各上一种颜色（那道接缝正是 `no_continuous_global_section` 禁止的一刀）。旗尖已经走过的那段边画成发亮的实线，还没走的画淡虚线，`turn360`（一半实线）与 `turn720`（整圈实线）的静态图因此一眼可分；小旗贴在朝向读者的那一面，被带挡住时确实被挡住，每 30° 一个紫色环点一下跳到那个转角，琥珀点（旗尖）可沿带拖动。`seam` 不用实体：它把光带沿底圈展开成一行（二维），每 30° 一面小旗从左到右排开（n 朝上、r 斜画为朝屏幕外），下方并排放出发的虚线小旗与回到起点的那一面，十二面逐面可读——展开图比在实体上挤一圈小旗更清楚。完整实验室另有“二元隔墙 μ”滑块（`MODEL`，正文没有给 μ 数学定义，只作画面过渡）：μ > 0 时光带沿中线剪开，小旗走第一圈的一半收成中间的指针球，第二圈的一半撑成外面的内存壳；每张卡与封面都停在 μ = 0，即这条可核算的光带。参照图里的 Gap、|cos θ − θ|、sin 2θ 等读数与米田节点光束不搬（本章没有定义，或属别章）。路线图候选 `massless_knot`、`non_trivial_lift` 并入 `seam`；`grand_closure` 未做：第三十九章没有“从第一章 AB = A·B + A∧B 收束回 ψ = ψ(ψ)”的句子（章末只有一句回望第一、二章砍掉第 3 点 C 的话）。

`gram-causal-elliptope` 与 `timeless-causal-crystal` 的 `window`、`impossible`、`right` 及静态图 `ch29-gram-window` 分工：那几处只讲三根向量的窗口（两条余弦锁住第三条）；本页讲第四层的多步记忆：格拉姆表按 Q、P₀、P₋₁、…、P₋₍M−1₎ 排列，记忆深度 M 从 1 到 5，每多一个锚点 (y, z) = (Q·P₋₁, Q·P₀) 平面里就多一圈套在里面的椭圆，第一个变负的顺序主子式指出哪一层记忆先拒绝。舞台是用 `kit.solid` 画的受光三元椭圆体（两片曲面 z = xy ± √((1−x²)(1−y²))，表面网格是 x 固定与 y 固定的线），在历史 x = P₀·P₋₁ 处切开、切面朝前，切掉的一块只留淡紫色轮廓；所有套圈、窗口与候选都画在切面上（`violate` 的 Q 仍在体内的切面上，被拒绝它的是更深的套圈，不是椭圆体本身）。从背面看时体挡住切面，被挡住的 Q 拖不动。紫色是椭圆体（体积），品红是每层记忆的边界与贴边的点，青色是穿过候选的 z 的窗口和当前一层围出的泡泡（正文第四层第 2 条写作“绿色因果相容泡泡”，页面与图注不用绿色），琥珀色只给候选 Q。事件取在 ℝ⁶ = E∥ ⊕ E⊥（`flat` 卡与 ℝ³ 开关把每个事件换成它在 E∥ 上的投影再归一，说明为什么要六维）。绿色框只给第二十九章第二层行内引用的 `lagrange_gram_identity`（阶梯第二级 D₂ = 1 − z² 是面积的平方）；西尔维斯特判据、半正定与格拉姆矩阵的对应、三元椭圆体的边界标 `ARGUED`；把 G ⪰ 0 读作因果相容空间、把 `flat` 读作“无限全知观察者”一行标 `MODEL`。

`dream-decoherence-unpinning` 与 `double-slit-marker` 的 `erase`、`delayed`，`erasure-ledger` 的 `pinch`，`bloch-noise` 的 `dephase` 分工：那几张讲双缝路径标记的读法、捏合的熵账与布洛赫球上的退相干，本页讲第三十七章的“锚点剪掉位置之间的相干”。舞台是一张密度矩阵方格（方块面积是 |ρᵢⱼ|，方块里的短线指向相位，虚线框是出发时的大小；记录场景在方格旁另画 ρ₀₁ 的相位盘：灰色虚线圆半径 1/2，标出证书的三个落点 1/2、−1/2、−i/2，品红箭头是此刻的 ρ₀₁，品红圆点是每一步的落点，白色虚线是箭头走过的路，画在圆内一点、每走一步再内收一点，转出去又转回来读作两股，所以 `quantum_eraser` 的终帧与出发时看得出不同；c = 0 时箭头缩成圆心的一点）与它在远场屏上留下的亮度（青色虚线只由对角给出，青色填色是锚点块里的相干添上的条纹，品红填色是其余相干添上的条纹，灰色虚线是出发时的屏）。青色是对角与块里的格（留下的），品红是跨块的格、被记录作用的 ρ₀₁ 与醒来时淡出的格（被剪掉、逃出去的），灰框是锚点的块，琥珀只给这一步作用的那份记录与醒来时读出的那一格。三个场景：锚点（四个位置 x₀…x₃、x₀ 是躯体，ρ(λ) = (1 − λ)|Ψ⟩⟨Ψ| + λ Σₖ PₖΨΨ*Pₖ，投影族“逐个位置”或“躯体 | 其余”；`blocks` 与 `unpin_body` 用后者，`unpin_body` 只让躯体连向其余三处的相干回来，与 `waking` 对照）、记录（等幅叠加上两份重叠 c = |c|e^{−iφ} 的记录，写入乘 c、逆转乘 c̄）、醒来（P₀ = |x₀⟩⟨x₀| 的读出，遗忘权重 1 − Tr(P₀ρ) 与 λ 无关）。绿色框只给第三十七章用 `lean=` 引用、且落在舞台上的六条：`finite_record_pinching_idempotent`、`unreadState_fixed_iff`、`entropy_production_coherence_deletion_identity`（只在“逐个位置”即按基捏合、λ = 1 时）、`pinching_discarded_coherence_mass`（记录场景的相干质量）、`joint_coherent_reversal`（写明前提 |c|² = 1）与 `two_copy_joint_reversal_certificate`；|c| < 1 与 c = 0 的结果、本征值与熵标 `NUM`；Scully–Drühl 量子擦除、环境诱导退相干、预测加工与快速眼动睡眠标 `ARGUED`；“梦境卸下躯体先验”“醒来”“多位置涌现”的读法与远场屏标 `MODEL`。本章的黄金切投与德洛内定理不在本页。路线图候选的 `waking_beam` 改名 `waking`（捏合不把态剪成一点，剪成一点的是醒来的读出）；`multi_locus` 并入 `wake_snap`（读出前的四处相干、读出后只剩一格）；另加 `blocks`（块捏合的不动点）与 `half_erase`（证书的 −i/2）；候选的 `unread_post_measurement_fixed_iff_commutes`、`pinching_vonNeumannEntropy_ge` 本章正文未用 `lean=` 引用，不标绿（捏合不减熵只在测试里核对）。

`meta-unification-compass` 只覆盖第三十二章元统一罗盘与正二十面体黄金桥（`ch32-s06-meta-unification-and-icosian-bridge.md`，即 §32.6）。两个场景共用一条时间轴：“罗盘”是立方体 [0, 1]³，三根轴照 §32.6 的定义（θ 阶数：青色的“线”一端到品红的“面积”一端；η 分辨率：光滑到多面体；λ 观察者：球外 C 到场内），八家纲领按 §32.6 总表原话落在每根轴的三段之一（点明哪一端就落在那一端，没点明或两端都有落在中段，同格的在中段里错开），整只立方体与“本书的位置”都标 `MODEL`，页面写明不是测量、不是对学科的评判、本书没有形式化地取代哪一家；时间轴逐个读四大阵营，琥珀色只给正在读的那一对与选中的一家。“黄金桥”在 ℤ[φ] 里精确算 2I 的 120 个元素（去掉实部投到三维，青色）与 φ⁻¹·2I（品红），Q(q) = 2(a + b) = 2 的 240 个根、两两 B ∈ {−2…2}、56 个邻居、𝓘 的格拉姆行列式 1，纯虚的 60 个按带权坐标 (√(2φ/√5) q, √(2φ⁻¹/√5) q^σ) 从 E∥ 转到 E⊥；琥珀色只给选中的元素。只有“黄金桥”的第一段（`icosians` 卡，2I 按实部一层层出现）用受光的实体（`kit.solid`，第二块画布 `#cvs` 跟随二维舞台的相机）：每一层的位置由页面连成凸包，12 个是正二十面体、20 个是正十二面体、30 个是截半二十面体，选中元素那一层画成平面着色的实体，其余各层只画棱；`e8`、`fold` 与“罗盘”的三张卡原图已经清楚，照旧画在二维画布上，静态图不变。纯虚子模配上 Q 的格拉姆行列式是 4（D₆ 格），页面照实写，不称它为带标准内积的 ℤ⁶。绿色框只给本章 `lean=` 引用的 `golden_fixed_point_unique`（页面坐标里的 φ）；2I、(𝓘, Q) ≅ E₈ 与准晶切投母格标 `ARGUED`，ℤ[φ] 里的核对标 `NUM`。路线图候选 `strings_lqg`、`holography_twistor`、`ncg_langlands` 合为一张 `camps`：§32.6 只有一处可引用，且正文把非对易几何与 Wolfram 超图配成一个阵营、朗兰兹与熵引力配成一个阵营。

`hairy-ball-normal-escape` 与 `berry-loop` · `comb`、`unified-field-slice` · `polytope` 及静态图 `ch21-angle-defect`、`coda-defect-spread` 分工：`comb` 已画“两极各一个 +1 的梳不平的场”，本页只把纬向场 (−y, x, 0) 当起点（`merge` 的起始状态，时间轴拨回起点即是），讲 `comb` 没有的四件事：两个 +1 推成偶极切场 w = (((1 − z)² − x² + y²)/2, −xy, x(1 − z)) 的一个 +2（`merge`，中间那一族是立体投影拉回的 e^{iψ}(a − u)/(1 + a)，为画面选定，标 `MODEL`）、环面 ê_φ 处处长 1（`torus`）、测地穹顶 ν = 1…6 的顶点角亏之和恒为 4π（`defect`，`ch21-angle-defect` 只画 ν = 1，`coda-defect-spread` 用横条画同一组数，故本卡只在第二十一章引用、不放进终章）、法向抬升 w̃_λ = (1 − λ)w + λ(1 + z)/2·x（`escape` 停在 λ = ½；把时间轴拨到 λ = 1，南极又成零点，页面如实画出并在抽屉里写明）。这一页品红是零点（发旋）、绕零点的小圈、角亏圆点与沿法向立起的部分；青色是切向箭头与平的三角面；琥珀只给可拖动的零点、环面上当前的点与北极处的箭头；灰色是北极的切平面。绿色框只给第二十一章用 `lean=` 引用的 `complete_diagonal_not_continuous`，页面写明它讲的是对角线在划分拓扑下不连续、与毛球定理不是同一条陈述；路线图候选 `no_continuous_global_section` 只在第五、三十九章引用，未标绿。庞加莱—霍普夫、毛球定理与笛卡尔定理标 `ARGUED`，指标、角亏与最短箭头的长度标 `NUM`。舞台用 `kit.solid` 画不透明的受光球、环面与平面三角面穹顶，切向箭头与零点贴在表面，背面的标记随实体遮挡。

`dottie-fibonacci-spirals` 与 `fixed-point-convergence` 分工：后一页讲渐近压缩率、牛顿切线加速与有理刻度裂缝，本页讲第二十四章 §24.5 末与第三十二章 §32.1 末的双螺旋结构对应：蛛网等臂回旋方格与分段 90° 圆弧导引线（x₀ < x* 时按北→东→南→西，x₀ > x* 时按南→西→北→东，每步走两臂转 180°）、右栏光滑等角对数螺旋模型（按同一步数指标 k 记 k×90°）、一维平直加法守恒 φ⁻¹ + φ⁻² = 1 对二维单位圆勾股守恒 (θ*)² + sin²θ* = 1，以及伯努利向心径向切角 α = arctan(1/b)（90.00° / 82.83° / 75.88° / 72.97°）。青色给 cos θ 曲线、θ* 正交螺旋（κ = sin θ* ≈ 0.6736）、共线分量 θ* 与静态不动点圆环，品红给 1/(1+x) 曲线、斐波那契黄金螺旋（κ = φ⁻¹ ≈ 0.6180）、正交分量 sin θ* 与内倾偏角 90° − α，紫色给蛛网双步螺旋（κ = √sin θ* ≈ 0.8207），琥珀只给当前步 k 的折步/方格、动态相位射线与步 k 读数点（恒定切角条保持各螺旋自身语义色并用墨色外圈标示当前选择）。绿色框只给五条冻结定理：`rational_inverse_endpoint`、`golden_inverse_branch_positive_fixed_point_iff`、`fib_cassini_from_golden_norm`、`golden_hurwitz_bound`、`square_eq_neg_one_of_skewAdjoint_unitary`；余弦全局收敛、严格交替与误差比极限 −sin θ*（第三十三章例 `ex-ch33-mutual-cosine-monotonic-lock` 的既有结果应用）以及黄金倒数负导数、等臂转向、守恒对偶与向心切角公式（文献结果）标 `ARGUED`；70 位定点整数实算的常数与 k = 0…20 共 21 步递推轨道（x₀…x₂₁ 与方格边长 s₀…s₂₀，独立测试用 90 位对照，极坐标螺旋与切角用双精度计算后按显示位数舍入）标 `NUM`；克利福德 −1 = Î² 双直角转向、离散等比收缩的连续对数螺旋插值与统一场横纵双螺旋分工标 `MODEL`。

`critical-mirror` 的舞台是两个并排的平面：左边是临界带 0 < Re s < 1（纵向压缩），琥珀色的 ρ = ½ ± δ + iγ 与三个品红的伴 ρ̄、1 − ρ、1 − ρ̄，δ = 0 时两两重合成青色的两点；右边是凯莱坐标 w = (s − 1)/s，单位圆是青色，左下的放大镜以辐角为横轴、ln|w| 为纵轴，把高处只偏出圆周万分之几的四个像拉开。“四次式”场景把右边换成同样对称的四次式 F(½ + it)（青色，最低处琥珀色）与 ξ(½ + it)（品红，各用各的标尺；ξ 由欧拉—麦克劳林求 ζ、斯特林求 Γ）。前五个零点是灰色的数值点（与静态图 `ch22-critical-line`、`ch22-overview` 里的零点同为灰色）。时间轴是 ρ 到镜面的距离 δ。绿色框只给第二十二章用 `lean=` 引用的 `xi_reading_reflection`、`xi_reading_one_sub_conj`、`cayley_ratio_norm_one_iff_critical_line` 、`full_symmetry_not_fixed_line_localization` 与经典 RH 的 `riemannHypothesis`；零点高度、|w|、F、ξ 标 `NUM`。

`vortex-polygon`（`ORTHO//POLYGON`）与 `navier-stokes-p-np` 分工：前一页讲三维涡管拉伸、兰姆双向量分解与伯格斯涡核，本页讲第三十章 §30.4 的平面无旋流中正负相间排列在圆周上的 2m 个点涡（附加绕原点的进动项）：青色是正环量点涡与平衡半径 R = √(b/(4Ω)) 上的静止圆周，品红是负环量点涡与 m ≥ 3（从六边形起）沿不稳定本征方向按 e^(λt) 长大的发散轨迹，琥珀只给当前施加微扰的点涡与时间轴读头。绿色框严格只给 §30.4 用 `lean=` 引用的三条冻结定理（`regular_equilibrium_iff_radius`、`physical_positive_eigenvalue_iff`、`unbounded_linear_drift`）；亥姆霍兹—基尔霍夫平面点涡方程与囚禁玻色—爱因斯坦凝聚体带进动项的涡旋模型（Barry–Kevrekidis）标 `ARGUED`；四阶龙格—库塔法积分非线性方程 ż = F_{2,1/2}(z) 与中心差分雅可比矩阵反幂迭代求不稳定本征向量标 `NUM`。

`entanglement-entropy-complexity` 与 `layered-network-cut`、`complexity-growth` 分工：那两页分别讲层级网络离散极小割与随机电路半链熵增长，本页讲第三十章末节的“偏迹视界同一把剪刀切出纠缠、熵与键维代价”：青色是留在局域边缘里的布洛赫长度平方 ‖r_A‖² = cos²θ 与有能隙面积律割，品红是跨割双向量纠缠并发度平方 τ = sin²θ = S_L(ρ_A)、九维关联盲区与体积律指数键维，紫色是跨割联合旋子，琥珀是当前施密特角 θ（含 Dottie 平衡角 θ* ≈ 42.35°）。绿色框只给该节引用的四条冻结定理：`bell_pure_state_has_maximally_mixed_marginal`、`local_marginal_correlation_blind_spot`、`entropy_production_coherence_deletion_identity` 与 `rational_inverse_endpoint`；Hastings 面积律、Page 体积律、Harlow–Hayden / Susskind 解码复杂度屏障、PostBQP = PP 与 MIP* = RE 标 `ARGUED`；施密特纯度、线性熵、冯·诺依曼熵与割键维 2^{S_cut} 实算标 `NUM`；标准图灵机 P ≠ NP 标 `OPEN`；三位一体视界诠释标 `MODEL`。

`fairness-square-uncertainty-expansion` 与 `quantum-fairness-ledger` 分工：前一页讲五重公平的球面五本账，本页讲第三十一章 §31.4 的四句本体链条（覆叠螺旋投影与截断视界 → 公平迫使二次平方 → 单基对角相位折叠与罗伯逊—薛定谔余项 → 克雷洛夫饱和与素数正交新轴扩张）：青色是圆周投影影子、当前有限子空间内的投影分量与对角读数，品红是层高差、一致完备化单位算子范数缺口 ‖id − P_{S_i}‖ = 1、折叠丢失的相对相位与正交逃逸余项，紫色是双向量对易面积 C 与协方差余项，琥珀是当前螺旋步、测试态与新长出的素数轴。绿色框只给 §31.4 用 `lean=` 引用的二十条冻结定理；约当—冯·诺依曼逆定理、格里森定理（d ≥ 3）、无界正则对易子定义域条件、Balan–Casazza–Edidin 无相位重构、欧几里得 IX.20 与兰佐斯—阿诺德迭代终止标 `ARGUED`；螺旋阴影、w_p(θ) 反例、|0⟩ 上 X/Y 方差积与 30031 = 59 × 509 检核标 `ARGUED` / `NUM`；静动不二与 D → D + 1 时间观标 `MODEL`。

`padic-prime-table-tree` 与 `forgetting-rebirth-attractor`、`euler-product-sieve` 分工：前两页分别讲双曲圆盘快度阶梯与实轴欧拉乘积筛余项，本页讲第三十六章 §36.4 的模 p^k 前缀查表树与素数扩表：青色是同余闭球纤维内已区分的合法分支与亨泽尔唯一提根路径，品红是精度盲区 k < k* = v_p(x − y) + 1 内的碰撞对、p = 2 分歧奇异阻断与 p_∞ 连续进位溢出，琥珀是当前选中的素数基数 p ∈ {2, 7, 31, 1031} 与待查有理数 x = 12/35。绿色框只给 §36.4 用 `lean=` 引用的八条冻结定理（奥斯特洛夫斯基分类、同余纤维闭球对应、首次区分精度、观测距离恒等、两项超度量强三角律、中国剩余双射与有理阿代尔乘积公式）；亨泽尔引理、布吕阿—蒂茨树与 p 进 AdS/CFT、阿拉克洛夫 p_∞ 及欧几里得素数无穷多标 `ARGUED`；树深 ⌈n / log₂ p⌉ 与阿代尔局部范数连乘实算标 `NUM`；“一观察者一素数、扩素数即扩表阻断轮回”标 `MODEL`。

`dream-pre-decoherence-deja-vu` 与 `dream-decoherence-unpinning`、`spatial-attractor-deja-vu` 分工：`dream-decoherence-unpinning` 讲锚点松绑与双副本量子擦除，`spatial-attractor-deja-vu` 讲洛伦兹吸引子跨轮次切向共振，本页讲第三十七章 §37.5 的“选基选择未来、梦境离线幂等预编译、醒后新颖度冲刷与无时间戳快表命中”：青色是选定语境下的块对角投影不动点、格拉姆相容走廊 [0.28, 1] 内的合法落点与零新增熵（ΔH_bits = 0）快表命中，品红是丢弃的跨块相干质量 2|ρ₀₁|²、走廊外的违例格拉姆点与高新颖度事实触发的流水线冲刷作废，琥珀是当前选中的测量尺、候选未来截面与 `Time_Tag = NULL` 命中槽。绿色框只给 §37.5 引用的十八条冻结定理；惠勒延迟选择、超标量分支预测投机冲刷与 TLB/PCID 标签规范、康威帝国效应及 Brown / Moulin 既视感心理学文献标 `ARGUED`；同轴重投影 ΔH_bits = 0 专化、三向量格拉姆走廊与四阶段矩阵元实算标 `ARGUED` / `NUM`；梦境沙盘预编译与既视感快表诠释标 `MODEL`。

`pnp-lookup-degradation` 与 `pointer-ontology-deref`、`eth-horizon-crossover` 分工：后两页讲递归页表槽位自映射与 3-SAT 亚指数交叉尺度，本页讲第三十八章 §38.4 的“全知神谕查表七阶退化阶梯（0 → 6 正向降级派生时空热、6 → 0 逆向建表重返 p = *p）”：青色是快表已驻留的零步命中份额 σ 与相干加速区，品红是受下支撑进位屏障、全息球半径 R = Ω(2^{σn/2}) 光锥线延迟与兰道尔排热支配的退化代价指数 r(σ)，紫色是 σ* = 2/3（r_min = 1/3）全息流水线平衡点，琥珀是当前所处的退化阶（0 至 6）。绿色框只给 §38.4 用 `lean=` 引用的五条冻结定理（`diagonal_landing_fixed`、`lookup_program_upper_bound`、`lookup_copy_zero_loss_and_nonanticipating_failure`、`lower_support_carry_barrier`、`landauer_bound_of_balance`）；PostBQP = PP、P/poly 坍缩、Frougny 向上进位波、贝肯斯坦—霍金熵界、Klauck–Špalek–de Wolf 量子权衡 ST² = Ω(2ⁿ) 与姚期智 ST ≥ 2ⁿ / PPSZ 标 `ARGUED`；标准图灵机 P ≠ NP 标 `OPEN`；各阶指数曲线实算标 `NUM`；双向阶梯诠释标 `MODEL`。

`observer-escape-ledger` 与 `pnp-lookup-degradation` 分工：前一页讲宏观复杂度指数随表容量比例 σ 的退化包络，本页讲第三十八章 §38.5 的有限状态场 S = {0, 1}⁴（16 态、120 条无向弦）五引理快表原像纤维与闭合 Moore/Hilbert 回路账本：青色是快表保留信息 I_ledger(S)、单点/细分原像纤维与齐肯多夫合法脉冲，品红是同纤维不可区分状态间的跨格逃逸弦、Rényi-2 碰撞逃逸熵 H₂^escape 与清醒第 5 阶段兰道尔擦除热，紫色是两比特 9/15 关联盲区扇区与唯一捕获弦高亮，琥珀是闭合回路上的当前指针读头与刚切换的引理开关 L₁…L₅。绿色框只给 §38.5 引用的七条冻结定理（留一逃逸对并分解、唯一捕获差集、两项严格商核新颖度等价、细化不纯度单调不增、十四比特块避碰一致上界与局域边缘关联盲区）；SMB 柱集等分、Parry 黄金移位容量 log₂ φ、Frougny 正规化与 Moore–Hilbert 1/d 局部性界标 `ARGUED`；32 种引理子集的纤维平方和与逃逸率穷举实算标 `NUM`；柱集裁切回弹与梦境零热复相干账本标 `MODEL`。

`pisot-clifford-rauzy-sandtable` 与 `golden-cut-observer`、`padic-prime-table-tree` 分工：`golden-cut-observer` 讲 K = 2 一维内空间区间窗与卡西尼接缝，`padic-prime-table-tree` 讲素数基数树，本页讲第三十九章 §39.5 的广义 K-Bonacci 皮索—克利福德—劳齐八概念综合沙盘：青色是满足无 K 连 `1` 约束的合法字、单位圆内收缩共轭点与三阶劳齐分形内窗 R₃(α) 的三支前缀拼砖 f₀ / f₁₀ / f₁₁₀，品红是跨切口满载禁令剪掉的违例分支、分形边界碰撞对 `EscapePairs` 与谱支撑阻断，紫色是复共轭平面里的阻尼旋子，琥珀是当前阶数 K、切口位置或比对点（含超越数 θ* ≈ 0.739085 对六次代数数 |α|_{K=3} = β₃^(−1/2) ≈ 0.737353 的 0.234% 邻近对照）。绿色框只给 §39.5 用 `lean=` 引用的二十七条冻结定理；劳齐拼砖拓扑圆盘性质与边界维数 dim_H(∂R₃) ≈ 1.09336、斐波那契任意子黄金链与 51 原子里德堡阻塞模拟器、Parry 熵 log₂ β_K 及 Abramov 诱导回归熵公式标 `ARGUED`；根轨迹、拼砖迭代与可达页秩矩形实算标 `NUM`；劳齐分形视界纠缠标度 `prob-ch39-p2e-fractal-horizon` 标 `OPEN`；克利福德线—面词典与八概念闭环标 `MODEL`。

`quantum-interpretations-duel` 对应附录 D 的“维格纳朋友密封实验室 + 远距 EPR 贝尔纠缠对”联合几何对决台：青色是留在局域子空间或对角记录里的投影权重 cos²θ、纯度 r² 与无条件边缘 50%/50%，品红是环境纠缠亏损 τ_{L:E} = 1 − r²、被捏合抹除的跨分支相干、类空同时面倾斜差 Δt′ = −2Γ_β β 与剩余逃逸对，紫色是双比特 CHSH 算符与复结构 J² = −I 平面，琥珀是当前选中的诠释透镜（哥本哈根、多世界、德布罗意—玻姆导航波、GRW–Penrose 客观坍缩、正交自指开维）及共享旋钮（测量角 θ、环境规模 lg N、参考系推动 β）。绿色框只给附录 D D.4 总表列出的二十条冻结定理；冯·诺依曼过程 I/II、Frauchiger–Renner 定理、Zurek / Schlosshauer 退相干评述、Gleason 定理、Renou et al. (2021) 网络实量子证伪、Bell / Eberhard 无信令、Harrigan–Spekkens / PBR 定理、五大流派原始文献及 Pauli / Wheeler–DeWitt / AMPS 视界文献标 `ARGUED`；预示条件 75%/25% 对比无条件 50%/50% 边缘、r² + τ_{L:E} = 1、助推同时面偏移与四比特奇偶捕获算例标 `ARGUED` / `NUM`；协变坍缩与量子引力视界幺正性 `prob-appendix-d-time-horizon` 标 `OPEN`；五视角几何对照标 `MODEL`。

`coherence-handshake-causality` 与 `timeless-causal-crystal`、`gram-causal-elliptope` 分工：前两页分别讲无时间晶体四切面与多步记忆椭圆体收缩，本页讲第二十九章 `#sec-ch29-coherence-handshake-causality` 的相干—去相干逻辑、双端玻恩握手、未来擦除无信令与闭环自洽：青色是轴向可见投影、正向交叠振幅、无条件过去边缘总和与相容闭环通路，品红是正交补分量与双向量面积、共轭回波振幅、被捏合删除的非对角相干与反相分流到互补端口的权重，紫色是双端口合束算符、置换阵 P₁₃ 与格拉姆体积不变量，琥珀是当前选中的角度、斯涅尔驻点 s*、未来标记基角 β 与余弦不动点 θ* ≈ 0.739085（不用红色标零概率或符号翻转）。绿色框只给 `#sec-ch29-coherence-handshake-causality` 用 `lean=` 引用的十四条冻结定理；费曼—希布斯斯涅尔折射有限求积、Cramer (1986) 交易诠释、ABL (1964) / AAV (1988) 双态矢量与弱值在 ⟨Φ|Ψ⟩ = 0 处严格无定义、Scully–Drühl / Kim 延迟选择量子擦除及 Deutsch (1991) 闭合类时曲线混合态不动点标 `ARGUED`；双端口守恒、克劳斯完备性无信令 p(j) = q_j 与 P₁₃GP₁₃ᵀ 置换恒等式标 `ARGUED` / `NUM`；“逻辑只有相干与去相干、双端握手即因果”标 `MODEL`。

`observer-consensus-decoherence` 与 `mutual-observer-attractors`、`bloch-noise`、`quantum-interpretations-duel` 分工：前三页分别讲两人互指蛛网与极小割重联、单通道布洛赫仿射噪声、五种量子诠释账本对照，本页讲第三十三章 `#sec-ch33-consensus-decoherence-pointer` 的多观察者二阶共识张量 M_cons、去相干指针基涌现与无脱观察者绝对客观事实：青色是唯一分辨出的未定向共识指针线（仅当谱隙 Δλ = λ₁ − λ₂ > 10⁻⁸ 时画出；各向同性迷雾 I₃/3 与双正交泡顶层简并 (1/2, 1/2, 0) 均标 `pointerAxis = null`）、纵向存留极化与纯双分支互信息经典冗余平台，品红是横向相干圆盘收缩、未控幸存记录封锁的残余相干与平面外拓荒观察者的正交逃逸余项 sin β，紫色是共同复相位二次厄米配对、双副本四步相位复原轨迹与双实验室真局域友好性关联多胞体，琥珀是当前选中的观察者轴簇、去相干角 α、片段规模 m、白噪声可见度 v 与拓荒倾角 β（不用红色标零读数或旧生成元下最快衰减的核方向）。绿色框只给 `#sec-ch33-consensus-decoherence-pointer` 用 `lean=` 引用的十二条冻结定理；Zurek 环境诱导超选择与量子达尔文主义（含 Blume-Kohout & Zurek 自旋环境模型）、Brukner / Frauchiger–Renner 扩展维格纳朋友定理及 Bong 等人 (2020) 真局域友好性不等式 F_LF ≤ 6（量子违背见证 √5 + 3 + √(2 + √2) ≈ 7.0838，v_crit ≈ 0.8470）标 `ARGUED`；二阶并矢张量符号翻转不变性（严格区分于对径正交纯态）、有序乘积 vs. 系综平均 vs. 弱耦合生成元 I₃ − M_cons、O(N) 纯分支互信息曲线、正交 Z/X 未读对易 vs. 选择性分支不对易及 det M_η = (1 − η)²abη sin²β（并标明旧生成元下 ker M₀ 按 e^(−t) 最快衰减而非无退相干子空间）标 `ARGUED` / `NUM`；Lamport–Shostak–Pease 拜占庭多数派共识类比与“共识决定去相干方向、无绝对客观存在”标 `MODEL`。

`comparison-oisc-engine`（`ORTHO//CMP`）与 `unified-field-slice`、`fairness-square-uncertainty-expansion`、`pnp-lookup-degradation` 分工：后三页分别讲统一场五切面、螺旋阴影与算术素数逃逸、宏观查表退化七阶包络，本页讲第三十二章 §32.1–32.3（`ch32-s01-axiom-of-comparison.md`–`ch32-s03-axioms-as-corollaries.md`）的零背景比较公理 A₀、宇宙单指令集两两比较原语与由比较推得其他公理（四个场景：原语、显影、折痕、开维）：青色是同槽（`XNOR`）累成的求同读数 s = cos θ、留在表内的投影 cos β、同² 份额、固有时留存 dτ/dt 与深度 b 前缀树命中，品红是异槽（`XOR`）撑开的存异读数 a = sin θ、楔² 下界、空间存异推进 dx/(c dt)、与旧平面正交的残差 r = sin β e₃ 及同桶逃逸对 `EscapePairs`，紫色是秩 3 谱分解出的 `3-3-2` 三维八角盒（因 3 ∤ 8，八个八槽 ±1 单位字张成八角长方盒而非正方体）与纯差复结构平面，琥珀是当前点翻的槽位、比对向量 v、分配角 θ、抬升角 β、前缀叶键或自比较蛛网当前步。绿色框严格只给页面列出的十条冻结定理（`inner_product_norm_parallelogram_law`、`rank_one_born_pairing_weight`、`square_eq_neg_one_of_skewAdjoint_unitary`、`gram_realizability`、`lagrange_gram_identity`、`robertson_schrodinger`、`finite_layer_projection_escape`、`eq_smul_minkowski_of_null`、`escapePairs_without_eq_union`、`rational_inverse_endpoint`；正文 §32.1–32.3 另在定理与推论盒引用 `name_compare_run`、`dictionary_lookup_run`、`future_word_orthogonal_residual`、`partition_inseparable_iff_kernel` 等）；Mavaddat & Parhami (1988) `SUBLEQ` 单指令集图灵完备性、Jordan–von Neumann 平行四边形逆定理、Schoenberg (1935) 半正定度规嵌入与 Gleason (1957) 定理标 `ARGUED`；标准 P ≠ NP 与物理希尔伯特空间是否真长出新维标 `OPEN`；雅可比谱分解、格拉姆秩、16(2^(4−b) − 1) 逃逸对枚举与蛛网迭代标 `NUM`；宇宙单指令机、零背景比较公理 A₀、κ 对照旋钮与预算圆改写光锥标 `MODEL`。

`spherical-trihedron-cell`（`ORTHO//CELL`）与 `spherical-degeneracy-radar`、`two-angle-addressing`、`berry-loop` 分工：前三页分别讲简并盲圈反演观察者站位、球面两角旋转字与有理六轴覆盖、整球环路贝里立体角与发旋，本页讲第三十四章 `#sec-ch34-infinitesimal-spherical-trihedron` 的球面直角三面角原胞 ΔT_ε（五个场景：原胞、一次、两次、角超、格拉姆）：青色是平直弦削面 △_flat ABC 与沿中脊棱 OB 投影出的“正交一次”大圆直弧 AC（cos c_ε = cos²ε），品红是单位模方公平向外撑鼓的球面帽 △_sph ABC、吉拉尔角超 Ω(ε) 与两步换序的横向差（严禁把球面帽鼓包写成金色或琥珀色），紫色是三态撑开的三维格拉姆体积砖 √det G = sin²ε（对比共面两步 det G = 0）与两面垂直墙上的半角旋子 U₁₂、U₂₃，琥珀只给当前步长手柄 ε 与测地回路位置 t，“格拉姆”场景里的最小步长 ε_min 画成灰色示意带。绿色框严格只给页面引用的六条冻结定理（`unit_perpendicular_pair`、`lagrange_gram_identity`、`two_axis_finite_word`、`covariant_commutator_formula`、`partition_inseparable_iff_kernel`、`finite_layer_projection_escape`；正文 §34.4 定理盒另引用 `tetra_defects_incidence_repair_and_exactness` 与 `moving_axis_invariance`）；球面直角三角形纳皮尔公式、吉拉尔角超 Ω(ε) = 2 arctan(sec ε) − π/2 = 2 arctan(tan²(ε/2))、高斯—博内平行移动转角 +Ω(ε)、潘查拉特纳姆—贝里测地闭环旋量和乐 exp(−(Ω/2)Î_A)（与仅走两面坐标墙的横项 −sin²(ε/2) e₁e₃ 严格区分：后者只在 ε → 0⁺ 的二阶主项 O(ε²) 与 −Ω/2 一致，并在 ε = 90° 汇合于八分球）及 Regge (1961) 离散单纯形曲率标 `ARGUED`；顶点、三重积、刀片旋子乘法与逐段平行移动实算标 `NUM`；“一体双影”诠释、灰色 ε_min 带与离散球面拼砖标 `MODEL`。

`triadic-nameless-sandbox`（`TRIAD//NOUMENON`）与 `spherical-trihedron-cell`、`comparison-oisc-engine` 分工：前两页分别固定三根正交轴看“一次 vs. 两次”投影和八槽比较机，本页讲第三十四章 §34.5 `#sec-ch34-triadic-bootstrap-and-beyond-names` 的“二生三”无特权自举、120° ℤ₃ 主谓宾切面轮换与撤去语言名相后的黄金双频呼吸：舞台用 `kit.solid` 画 C¹ 平滑相切的珠光三瓣弧面体、无缝内嵌的重心细分测地补片、极坐标地坪与三扇在局部 `(u, v)` 平面里画出投影图形的切片屏（二元线段、比较转向弧、带抬升圆盘的投影三角形），圆角衬底标签沿径向外扩并以细引线指回锚点；当名相参数 ν = 0（`noumenon-breath`）时，外围切片屏、地坪、投射束、测地补片与全部舞台标签同步撤净，只留连续曲面按 ω₂/ω₁ = φ 两频呼吸。青色是二元初态、内嵌球面补片与第一扇切片屏里的投影线段，琥珀是当前比较弧、同心可拖光晕与第二扇切片屏里的转向弧，品红是自举创生的第三顶点与第三扇切片屏里的投影结果（花冠增殖场景用青/琥珀/品红区分三代原胞），紫色只给无名呼吸的浮动频率环。绿色框严格只给 `#prop-ch34-triadic-bootstrap-and-lexical-pinching` 用 `lean=` 引用的四条冻结定理（`unit_perpendicular_pair`、`finite_layer_projection_escape`、`moving_axis_invariance`、`partition_inseparable_iff_kernel`）；球面余弦与吉拉尔角超 Ω₀ = 3 arccos(c₀/(1 + c₀)) − π、三维 C₃ ⊂ SO(3) 循环对称（严格区分于 Spin(8) 旋量三元性）、皮尔士三元范畴与老子—康德—维特根斯坦撤梯传统标 `ARGUED`；det G₃ = (1 − c₀)²(1 + 2c₀) 与多胞坐标实算标 `NUM`；“二生三”平权归一、1 → 4 → 10 黄金阻尼花冠、主谓宾语法切面与 ν ∈ [0, 1] 名相消融标 `MODEL`。

`uncompleted-horizon-sandbox`（`HORIZON//UNCOMPLETED`）与 `pnp-lookup-degradation`、`observer-escape-ledger`、`triadic-nameless-sandbox` 分工：前三页分别讲宏观复杂度包络 r(σ)、16 态闭合回路纤维熵与单颗弧面体的三元名相轮换，本页讲第三十八章 §38.6 `#sec-ch38-uncompleted-horizon-godel-pnp` 的“建表扩维悖论、满射目录对角分离亏损、图灵序数扩表螺旋、前后双向视差与全知死寂反事实对照”（五个场景：扩维、对角、螺旋、视差、护栏）：青色是旧层已编译的 O(1) 快表直读弦、事后零损失域 `retrospectiveLoss = 0` 与内圈收敛弧，品红是场内平权条目撑开的正交法向残差 sin ε e_{D+1}、跨维新增未索引比量 ΔΠ_t − k、对角逃逸串 g_diag 劈开的 `separationDeficit` 亏损对与外圈未决生长锋面，紫色是三元格拉姆体积砖 det G = sin⁴ε > 0、`conceptJoin` 立起的新观测坐标轴与序数塔阶梯，琥珀只给当前指针前沿层 D_t、刚写入的平权表项 P_AB 与可调夹角/阶数手柄（严禁把开放问题红色拿来画普通负号或死寂侧底色；红色只给抽屉里的标准图灵机 `P =? NP` `OPEN` 标记）。绿色框严格只给 `#thm-ch38-uncompleted-horizon-diagonal-refinement` 用 `lean=` 引用的五条冻结定理（`self_application_fragment_package`、`complete_diagonal_separationDeficit_nonempty`、`complete_diagonal_strict_topology_refinement`、`lookup_copy_zero_loss_and_nonanticipating_failure`、`finite_layer_projection_escape`）；哥德尔 1931 第一不完备定理与 1956 致冯·诺依曼有界寻证信件、图灵 1939 序数逻辑阶梯与 Lawvere 1969 对角不动点定理标 `ARGUED`；标准统一图灵机 P =? NP 标 `OPEN`；det G = sin⁴ε、ΔΠ_t = kM_t + C(k,2) 与有限满射目录对角分离亏损对枚举实算标 `NUM`；Layer-1 正向单位平权建表、滚动完成化地平线与免于芝诺冻结/全知热寂的宇宙护栏读法标 `MODEL`。

`stereographic-relativization-sandbox`（`STEREO//SUSPENSION`）与 `uncompleted-horizon-sandbox`、`sphere-escape`、`forgetting-rebirth-attractor` 分工：前三页分别讲对角加细驱动的滚动地平线、有限多边形割圆与双曲快度阶梯，本页讲第三十八章 §38.7 `#sec-ch38-stereographic-blindspot-relativization-suspension` 的“北极自指盲点球极投影、亚历山德罗夫紧化同伦、Baker–Gill–Solovay 相对化神谕切面二象性与四句离相悬置”：舞台用 `kit.solid` 画半透明受光紧致球面 S²、经纬测地网格、北极自指盲点琥珀孔径环 δ_blind、球面上平缓走向北极的青色本源微弧，以及赤道投影平面上向外发散的投影螺旋环与可倾转的神谕切面 ψ ∈ [0°, 90°]。青色是紧致球面上的有限本源微弧与 ψ = 0° 赤道对称核上的折叠环（对应 P^A = NP^A 坍缩截面），琥珀是北极自指盲点孔径环 δ_blind、当前投影视线与赤道平面上的透视发散坐标环，品红是 ψ > 0° 偏转神谕切面上的表观追逐分离轨迹（对应 P^B ≠ NP^B 截面）与全称封顶缺口警示弧，紫色是可倾转的神谕切面环与紧化同伦插值骨架（红色只给抽屉里的 `#conj-p-neq-np` 与 `#prob-ch38-unrelativized-p-vs-np-and-independence` `OPEN` 标记，绝不在舞台上画红）。绿色框严格只给 `#prop-ch38-cayley-stereographic-and-blindspot-suspension` 用 `lean=` 引用的四条冻结定理（`cayley_ratio_norm_one_iff_critical_line`、`diagonal_prime_observables_cannot_recover_relative_phase`、`partition_inseparable_iff_kernel`、`lookup_copy_zero_loss_and_nonanticipating_failure`）；高维球极微分同胚与亚历山德罗夫单点紧化、Baker–Gill–Solovay 1975 相对化屏障、Razborov–Rudich 1997 自然证明屏障、Aaronson–Wigderson 2009 代数化屏障、哥德尔第二不完备定理与龙树《中论》四句离相标 `ARGUED`；非相对化 P =? NP 及其在 PA/ZFC 中的可证性或独立性标 `OPEN`；R(θ) = cot(θ/2)、μ(θ) = (1 − cos θ)^−1、Δ_unprovable = sin²(δ_blind/2) 与切面分离指数 r(ψ) 实算标 `NUM`；自指盲点双生投影、同伦 τ ∈ [0, 1]、神谕切面几何映射与四句离相止息标 `MODEL`。

`berry-sector-path-sandbox`（`BERRY//PATH`）与 `spherical-trihedron-cell`、`berry-loop`、`lattice-gauge-loop`、`coherence-handshake-causality` 分工：前四页分别讲直角三面角原胞的“一次 vs. 两次”正交双投影、整球环路立体角与毛球发旋、二维方格晶格规范弦回路、斯涅尔双端握手，本页讲第三十四章 §34.6 `#sec-ch34-berry-sector-volume-and-path-integral` 的“球心扇锥体积 V_sector = A_cap/3 = Ω/3、同点异相霍普夫 S¹ 纤维抬升、威尔逊路径—相位和乐对偶、离散巴格曼扇形剖分与费曼科纽螺线驻相选路”：舞台用 `kit.solid` 画半透明受光单位比较球面 S²、从球心围出的品红三维实心球扇锥与品红球面帽（严禁把球面帽或实心扇锥写成金色或琥珀色）、内嵌的青色平直弦四面体 OABC、右侧堇紫色霍普夫 S¹ 相位纤维柱，以及底部二维复平面科纽相量螺线与体积对照面板（舞台上绝不画红色，本节亦无 `OPEN` 条目）。青色是单步基准测地弧 Γ₁ = AC、平直弦四面体 V_tetra = (1/6) sin²ε、生成树 T 的无曲率树势 `rootPhase` 与测地驻点 η₀ = 0 附近的相长合矢量；品红是球面帽面积 A_cap = Ω、三维实心球扇锥体积 V_sector = Ω/3、闭合弦回路曲率通量与偏折弯路 η₀ ≠ 0 处自相抵消的科纽螺线；紫色是终点 C 上方的霍普夫 S¹ 相位纤维柱、旋量历史提升螺旋与离散巴格曼—潘查拉特纳姆扇形肋片；琥珀只给当前偏折路径 Γ(η) 与可拖步长/偏折手柄（ε、η₀）。绿色框严格只给 `#thm-ch34-berry-sector-holonomy-and-bargmann-lift` 用 `lean=` 引用的六条冻结定理（`triple_bargmann_bloch`、`bargmann_path_product`、`no_continuous_global_section`、`circle_double_cover_history_lift`、`selected_tree_transport`、`anchored_phase_classification`；正文 §34.6 例题另以推论引用 `latitude_dot`）；吉拉尔角超与高斯—博内定理、Pancharatnam–Bargmann–Simon–Berry 几何相位、Hopf–Dirac 主圆丛 S¹ ↪ S³ → S² 与 2s ∈ ℤ 量子化、Wess–Zumino / WZW 拓扑体积延拓、Mandelstam–Giles–Barrett 模局部规范等价重构联络定理及 Feynman–Klauder 自旋相干态路径积分标 `ARGUED`；三维斯托克斯扇锥体积 V_sector = Ω/3 对照 V_tetra = (1/6) sin²ε、余纬 60° 正 N 边形扇形积 Π_N = (3/4 + e^(2πi/N)/4)^N 与 41 路路径束科纽相干度 |A₄₁(η₀)| 实算标 `ARGUED` / `NUM`；公平平方基点残影、扇锥体积纤维账本与有限路径束驻相选路综合标 `MODEL`。

`standing-wave-volume-sandbox`（`VOLUME//STANDING`）与 `berry-sector-path-sandbox`、`phase-gears` 分工：前两页分别讲单枚球扇锥体积与有限周期齿轮梳，本页讲第三十四章 §34.7 `#sec-ch34-standing-wave-volume-emergence` 的“同一点多路相位汇聚、无理失配绕圈抵消成虚空、整圈玻尔—索末菲锁相与驻波体积涌现”：舞台用 `kit.solid` 画单位球 S² 上的极小球面扇形 ΔT_ε、从根 A 汇向候选点的 M 条比较路径与按驻波振幅 |Ψ_M|^(2/3) 呼吸缩放的 63 枚候选胞体；青色是锁相路径与驻波实轴同相分量，品红是异相抵消环与横向残差，紫色是闭合回路和乐与凝聚出的驻波体积胞，琥珀只给当前步长手柄与选中的汇聚点。绿色框严格只给页面引用的七条冻结定理（`selected_tree_transport`、`anchored_phase_classification`、`bargmann_path_product`、`triple_bargmann_bloch`、`continuous_average_tendsto_haar`、`sum_annihilator_character`、`phase_locked_overlap_is_rotated_real`）；Van Oosterom–Strackee 球面三角形立体角公式与扇形体积 Ω/3、三态潘查拉特纳姆—贝里相位及玻尔—索末菲回路量子化条件标 `ARGUED`；复相量和 Ψ_M、树上相位搬运与规范变换、锁定残差及 12 槽特征和实算标 `NUM`；等距步长 kδ、无理背景步长与“实体体积自驻波涌现”诠释标 `MODEL`。

`clifford-monad-tiling-sandbox`（`MONAD//TILING`）与 `spherical-trihedron-cell`、`blade-multiplication` 分工：前两页分别讲单枚三面角的“一次 vs. 两次”投影与八刀片异或乘法表，本页讲第三十四章 §34.8 `#sec-ch34-clifford-monad-tiling` 的“N = 1 单胞四阶（点权、路径梯度、贝里角超、扇锥体积）合一与多胞拼接 ∂² = 0 内部边界成对抵消”：舞台用 `kit.solid` 画 ΔT_ε 的 k² 测地球面剖分与半径 0.4 至 1 之间的 3×3×3 体胞壳，通过混合参数 λ ∈ [0, 1] 连续拉动内部共享边与共享面的正反抵消；青色是 Λ⁰ 内积点权与 Λ¹ 外沿测地路径，品红是 Λ² 球面帽角超与反向抵消边界，紫色是 Λ³ 扇形体积胞与霍奇对偶法轴，琥珀只给当前步长 ε 与抵消混合滑块手柄。绿色框严格只给页面引用的六条冻结定理（`lagrange_gram_identity`、`unit_perpendicular_pair`、`triple_bargmann_bloch`、`projection_probability_flow`、`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`）；吉拉尔角超、高斯—博内与斯托克斯定理、链复形 ∂² = 0 及 Cl(3,0) 霍奇对偶标 `ARGUED`；剖分欧拉示性数 V − E + F = 2、沿边平行移动标架角 ±δΓ 抵消与二上链缺陷实算标 `NUM`；单胞四阶合一与宏观按 N⁰、N^(1/3)、N^(2/3)、N¹ 分流的几何诠释标 `MODEL`。

`reversal-diagonal-cascade-sandbox`（`REVERSAL//CASCADE`）与 `comparison-oisc-engine`、`uncompleted-horizon-sandbox` 分工：前两页分别讲八槽比较原语与建表扩维滚动地平线，本页讲第三十四章 §34.9 `#sec-ch34-reversal-diagonal-and-concept-cascade` 的“格拉姆行列式逐阶溢出（点 → 线 → 面 → 体 → 时间）、来路表对角逃逸与‘反者道之动’双侧正交切口”：舞台用 `kit.solid` 画锚点张成子空间与正交逃逸残差箭头、第四轴相位碰撞螺旋及来路切口；青色是落入已有子空间的内积投影 P_M 与可达路径，品红是正交补逃逸单位向量 e ∈ S⊥、对角翻转串 Γ_diag 与边界折回切口，紫色是三锚/四锚体积砖与相位螺旋，琥珀只给当前比较信息档位 I_cmp 与耦合手柄 κ₋。绿色框严格只给页面引用的九条冻结定理（`unit_gram_overlap_characterization`、`two_anchor_gram_det_pos_iff`、`three_anchor_gram_det_pos_iff`、`finite_layer_projection_escape`、`lowersEscape_iff_strict_kernel_novelty`、`relative_semantic_diagonal_ne_listed_decode`、`complete_diagonal_strict_topology_refinement`、`orthogonal_complement_projection_identities`、`double_orthogonal_complement_eq_closure`）；康托尔 1891 对角论证、哥德尔 1931 对角构造与香农二元熵 H₂ 标 `ARGUED`；ℝ⁴ 锚点格拉姆行列式、整数分子投影矩阵、K×K 来路对角翻转与有限竞技场逃逸对实算标 `NUM`；“反者道之动”双侧切口诠释与阈值步长模型标 `MODEL`。

`trihedron-rigidity-truss-sandbox`（`TRUSS//RIGIDITY`）与 `spherical-trihedron-cell` 分工：前一页固定看单枚直角三面角原胞，本页讲第三十四章 §34.10 `#sec-ch34-trihedron-rigidity-and-3d-stability` 的“N 个概念（3 ≤ N ≤ 8）全连通可比图 K_N 球面桁架、四连杆 C₄ 软模晃动对比正四面体 K₄ 静定锁死三维、以及 N ≥ 5 麦克斯韦—拉曼盈余边 ΔE(N) = (N−3)(N−4)/2 化作雷吉铰链角亏”：舞台用 `kit.solid` 画单位比较球面 S² 上的概念节点与测地比较弧杆；青色是生成树/刚性骨架弧杆，品红是软模剪切变形差与五四面体绕棱 7.356° 雷吉角亏，紫色是 K₄ 满秩三维体积核与整体刚性转动轴，琥珀只给当前节点数 N、微扰幅度与对角撑杆应力手柄。绿色框严格只给页面引用的八条冻结定理（`exists_unitary_mul_eq_of_conjTranspose_mul_eq`、`bloch_geometry_of_isHermitian`、`three_anchor_gram_det_formula`、`three_anchor_gram_det_pos_iff`、`fs_angle_triangle`、`two_axis_finite_word`、`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`）；麦克斯韦 3N − 6 计数与亨内贝格加点、等边球面三角公式及雷吉离散引力角亏标 `ARGUED`；格拉姆表最大差 max|ΔG|、保边长软模剪切（偏差 < 10⁻¹²）、2^F 标号枚举与立体角二上链缺陷实算标 `NUM`；概念桁架诠释与雷吉辉光示意标 `MODEL`。

`quantum-arc-macro-integral-sandbox`（`ARC//MACRO`）与 `berry-sector-path-sandbox`、`erasure-ledger` 分工：前两页分别讲单扇锥贝里相位与单比特捏合热账本，本页讲第三十四章 §34.11 `#sec-ch34-quantum-arc-and-macro-integral` 的“微观量子极小圆弧微分元（二阶矢高 1 − cos ε 与费曼—伊藤 ε = Θ/√N 二次变差）经路径积分驻相相消缝合出惯性直线、力场弯曲轨道、雷吉曲率与热熵四条宏观通道”：舞台用 `kit.solid` 画球面微弧锯齿链与 41 条拱形路径束；青色是切向弦步与驻相相长脊线（惯性测地线），品红是圆弧鼓出矢高 1 − cos ε、离壳相消路径与捏合删除相干，紫色是双覆叠 360° 换叶提升与规范曲率通量，琥珀只给当前分割数 N、总张角 Θ 与相位梯度手柄。绿色框严格只给页面引用的九条冻结定理（`lagrange_gram_identity`、`exp_tail_le`、`trotter_product`、`robertson_schrodinger`、`circle_double_cover_history_lift`、`exists_golden_modelSet_delone`、`bargmann_path_product`、`tetra_defects_incidence_repair_and_exactness`、`entropy_production_coherence_deletion_identity`）；伊藤二次变差 (dW)² = dt、费曼驻相近似 δS = 0、斯托克斯曲率类比与雷吉铰链曲率标 `ARGUED`；累计矢高、so(3) 特罗特误差、σ_x/σ_y 方差分解与捏合熵增实算标 `NUM`；41 路拱形路径束、伊藤锯齿链与微积分对偶诠释标 `MODEL`。

`triadic-arc-field-loop-sandbox`（`TRIAD//LOOP`）与 `qubit-geometry`、`standing-wave-volume-sandbox` 分工：前两页分别讲单比特线面二象与多路锁相体积，本页讲第三十四章 §34.12 `#sec-ch34-triadic-duality-and-field-loop` 的“同一枚极小圆弧按 O(ε¹)、O(ε²)、O(ε³) 展开为线粒子、面波与体场，并经 ℤ/12ℤ 泊松/零化子相消回环由场反生定域粒子”：舞台用 `kit.solid` 画挖开第一卦限缺口的单位球原胞与外围 12 格点回环；青色是一阶切向半弦 sin ε（线/粒子世界线）与壳上同相峰，品红是二阶法向矢高与球面角超 Ω（面/波干涉）及壳外 120° 异相抵消项，紫色是三阶实心扇锥体积 Ω/3（体/场凝聚），琥珀只给当前圆弧张角 ε 与回环缠绕手柄。绿色框严格只给页面引用的九条冻结定理（`finite_poisson_summation`、`sum_annihilator_character`、`continuous_average_tendsto_haar`、`orthogonal_complement_projection_identities`、`lagrange_gram_identity`、`two_axis_finite_word`、`three_anchor_gram_det_pos_iff`、`triple_bargmann_bloch`、`tetra_defects_incidence_repair_and_exactness`）；吉拉尔角超、扇锥体积 Ω/3、Λᵏ(ℝ³) 在 k > 3 截断为零与驻相选路标 `ARGUED`；正交补投影误差、2×2 复矩阵巴格曼迹与 ℤ/12ℤ 离散傅里叶/特征和实算标 `NUM`；“一弧生三相”与“反者道之动”互积回环诠释标 `MODEL`。

`octave-point-volume-field-sandbox`（`OCTAVE//FIELD`）与 `clifford-monad-tiling-sandbox`、`blade-multiplication` 分工：前两页分别讲多胞边界相消与八刀片乘法，本页讲第三十四章 §34.13 `#sec-ch34-point-volume-octave-and-particle-field` 的“三维外代数 1—3—3—1 霍奇对偶把本层闭合体归零重整为下一层的点（Λ³_ℓ ≡ Λ⁰_{ℓ+1}），配对格点汤川格林互逆、Delone 紫外穿衣与位置—动量泊松直通”：舞台用 `kit.solid` 画八度螺旋 s = (z + 1)/4 上的点·线·面·体四阶标架与 (ℤ/9ℤ)³ 格点汤川场丝；青色是一阶三条线 e₁, e₂, e₃ 与格点点源，品红是霍奇对偶的三块正交面 e₂₃, e₃₁, e₁₂ 与格林残差，紫色是闭合体积元 e₁₂₃ 重整化为上一层/下一层场体的包络，琥珀只给当前八度螺旋位置 z ∈ [−1, 3] 与探针手柄。绿色框严格只给页面引用的十条冻结定理（`unit_gram_overlap_characterization`、`three_anchor_gram_det_formula`、`triple_bargmann_bloch`、`orthogonal_complement_projection_identities`、`finite_record_pinching_idempotent`、`golden_helix_fourier_readout_step`、`level_fourier_joint_readout_detects_step`、`finite_poisson_summation`、`sum_annihilator_character`、`exists_golden_modelSet_delone`）；环面拉普拉斯 DFT 对角化与汤川格林函数连续极限 e^(−mr)/(4πr)、三维霍奇星算子标 `ARGUED`；(ℤ/9ℤ)³ 上 729 格点精确三维 DFT 格林函数、8 维阶捏合与 ℤ/12ℤ 泊松求和实算标 `NUM`；八度螺旋重整化与堆积半径 1/2 紫外穿衣诠释标 `MODEL`。

`lorentz-pseudoscalar-sm-octave-sandbox`（`LORENTZ//OCTAVE`）与 `rapidity-lightcone`、`lattice-gauge-loop` 分工：前两页分别讲 1+1 维双曲快度推动与二维方格 U(1) 回路，本页讲第三十四章 §34.14 `#sec-ch34-lorentz-pseudoscalar-and-sm-octave` 的“纯正定三维体积伪标量平方 I₃² = −1 导出洛伦兹负号与固有时驻波预算，并将标准模型 U(1)×SU(2)×SU(3) 的 1—2—3 规范阶、三色反对称重子禁闭与 π 介子汤川核力纳入跨层八度”：舞台用 `kit.solid` 画三维立方体角伪标量旋面、固有时光锥预算锥及三色重子闭环；青色是空间位移 β 与一阶线联络，品红是双向量规范曲率面与重色退化警告（非开放问题不用红色），紫色是闭合三维体伪标量 I₃ = e₁e₂e₃（I₃² = −1，固有时驻波轴）与三色满秩重子体 det G₃ = 1，琥珀只给当前速度 β ∈ [0, 1] 与八度档位手柄（红色只给抽屉里的杨—米尔斯质量间隙、色禁闭解析证明、手征格点费米子与三代起源四项 `OPEN` 标记）。绿色框严格只给页面引用的十二条冻结定理（`qubit_weyl_star`、`B_formula_core`、`bogoliubov_norm_conservation`、`eq_smul_minkowski_of_null`、`fullC_CAR`、`fullC_anticomm_of_lt`、`selected_tree_transport`、`anchored_phase_classification`、`two_axis_finite_word`、`three_anchor_gram_det_pos_iff`、`finite_record_pinching_idempotent`、`finite_poisson_summation`）；Cl(3,0) 伪标量与巴伊利斯副矢量洛伦兹度规、杨—米尔斯理论、电弱统一、QCD 色单态与汤川核力势标 `ARGUED`；2×2 复矩阵 I₃²、8×8 费米子反对易矩阵、三色格拉姆行列式与 ℤ/12ℤ 泊松通量实算标 `NUM`；空间闭合成时与标准模型跨层八度诠释标 `MODEL`。

`quantum-gate-cosmic-tower-sandbox`（`GATE//TOWER`）与 `zyz-compile`、`unified-field-slice` 分工：前两页分别讲单比特欧拉角编译与统一场五切面，本页讲第三十四章 §34.15 `#sec-ch34-quantum-gate-and-cosmic-concept-tower` 的“正交单比特门换位子回路与双比特 Segre 纠缠门直接张开极小圆弧体 ΔT_ε，按 1—3—3—1 四拍语法自底向上贯通 L0–L5 六层宇宙概念塔并经 4π 旋量莫比乌斯回环归零”：舞台用 `kit.solid` 画布洛赫球四步换位缺口、Segre 纠缠环面球极切片、六层概念塔重整化漏斗与顶层 4π 单侧莫比乌斯带；青色是单门测地圆弧与 L0–L5 线态传播，品红是四步换位缺口、吉拉尔角超与跨可分簇的共生度楔积，紫色是闭合三面角体积砖与 4π 旋量双覆叠回环，琥珀只给当前门转角 ε、纠缠角 η 与概念塔层号手柄（红色只给抽屉里的连续统规范质量间隙与 3+1 维量子引力两项 `OPEN` 标记）。绿色框严格只给页面引用的十三条冻结定理（`lagrange_gram_identity`、`qubit_weyl_star`、`B_formula_core`、`two_axis_finite_word`、`chsh_square_eq_four_of_local_pair_commutes`、`bell_pure_state_has_maximally_mixed_marginal`、`three_anchor_gram_det_pos_iff`、`fullC_CAR`、`anchored_phase_classification`、`finite_poisson_summation`、`eq_smul_minkowski_of_null`、`entropy_production_coherence_deletion_identity`、`circle_double_cover_history_lift`）；正交双门换位子迹 1 − 2 sin⁴(ε/2)、Wootters 两比特共生度与 Segre 簇及 Horodecki CHSH 极值标 `ARGUED`；换位子闭式对比、4 维态共生度、Dottie 不动点残差与 U(2π) = −I / U(4π) = +I 实算标 `NUM`；“量子门 ≡ ΔT_ε”与六层宇宙概念塔诠释标 `MODEL`。

`coset-breaking-conservation-tower-sandbox`（`COSET//TOWER`）与 `quantum-gate-cosmic-tower-sandbox`、`lattice-gauge-loop` 分工：前两页分别沿纵向攀登 L0–L5 概念塔与演示平面方格规范回路，本页讲第三十四章 §34.16 `#sec-ch34-coset-breaking-conservation-towers` 的横向纬线——“对称破缺与诺特守恒共分同一笔勾股比较预算 cos²ε + sin²ε = 1，经嘉当—CCWZ 毛雷尔—嘉当曲率拆账与安德森—希格斯 2 + 1 = 3 / Skyrmion π₃(S³) = ℤ 双通道闭合成体，贯通引力、电弱、强核、超导与认知共识五座概念塔”：舞台用 `kit.solid` 画势能墨西哥帽圆槽 G/H、陪集球面三面角、Skyrmion 刺猬孤子与超导阿布里科索夫半磁通涡旋晶格；青色是未破缺稳定子锚点守恒份额 cos²ε 与戈德斯通无能隙流/联络，品红是破缺陪集份额 sin²ε、嘉当曲率二形式 Fⁱ = −½ fⁱ_{ab} eᵃ∧eᵇ 与磁通涡核，紫色是吞弧成体的 2 + 1 = 3 有质量玻色体与 Skyrmion 拓扑重子体，琥珀只给当前真空锚点 v₀、破缺倾角 ε 与规范耦合手柄（红色只给抽屉里的非微扰杨—米尔斯质量间隙/手征禁闭与完整量子引力 `OPEN` 标记）。绿色框严格只给页面引用的十二条冻结定理（`partition_inseparable_iff_kernel`、`lagrange_gram_identity`、`covariant_commutator_formula`、`two_axis_finite_word`、`anchored_phase_classification`、`three_anchor_gram_det_pos_iff`、`bogoliubov_norm_conservation`、`eq_smul_minkowski_of_null`、`monitored_return_conservation`、`finite_poisson_summation`、`entropy_production_coherence_deletion_identity`、`objective_claim_requires_invariant_common_factor`）；CCWZ 毛雷尔—嘉当曲率方程、戈德斯通定理、安德森—希格斯机制、Skyrme 模型与伦敦—BCS—阿布里科索夫半磁通量子 Φ₀ = h/(2e) 标 `ARGUED`；SU(2)/U(1) 曲率残差、电弱自由度 12 = 9 + 2 + 1、在壳 sin²θ_W 与轻夸克重整化流质量参数朴素标度比较（明确写明不是核子物理质量的分解比例）实算标 `NUM`；五座破缺—守恒概念塔及其四拍接力诠释标 `MODEL`。

`bounded-horizon-thermodynamics-sandbox`（`HORIZON//THERMO`）与 `entanglement-entropy-complexity`、`erasure-ledger` 分工：前两页分别讲 16 比特面积律/体积律键维墙与单比特捏合复位账本，本页讲第三十四章 §34.17 `#sec-ch34-entanglement-horizon-and-thermodynamics` 的“受限不妄我偏迹截断、12 比特首尾嵌套六对纠缠弧的 Page 形切口熵 S(A) = min(N_A, 12 − N_A) S_A(θ)、谱匹配模流温度 k_B T_eff/ΔE = 1/(2 ln cot θ) 与冻石 0°—Dottie 稳态 θ*—热寂 45° 三界对照”：舞台用 `kit.solid` 画 12 颗比特底座、6 条嵌套三维圆弧管、罩住前 N_A 颗比特的琥珀视界穹顶、后排 Page 切口柱与右侧施密特刻度盘；青色是完整闭合在视界内或外的零熵纠缠弧与内积求同权重 cos²θ，品红是被视界膜一刀切断的跨界半截弧、跨界纠缠权重 sin²θ 与每对施密特熵 S_A(θ)，紫色是绕品红切口流转的富田—竹崎模流相位珠 e^(is·2 ln cot θ) 与模温度读数，琥珀只给当前视界右脚手柄 N_A 与当前施密特角手柄 θ（严禁把绿色拿来画 θ* 稳态柱或稳态圆弧；红色只给抽屉里的量子引力黑洞信息问题 `OPEN` 标记）。绿色框严格只给页面引用的十五条冻结定理（`marginalRight_productState`、`marginalLeft_productState`、`bell_pure_state_has_maximally_mixed_marginal`、`local_marginal_correlation_blind_spot`、`reduced_irreversibility_is_access_defect`、`escapePairs_without_eq_union`、`pinching_hilbert_schmidt_pythagorean`、`entropy_production_coherence_deletion_identity`、`gibbs_relative_entropy_energy_difference`、`marginal_entropy_change_eq_mutual_information_change`、`landauer_identity_from_balances`、`landauer_bound_of_balance`、`landauer_saturation_iff`、`extended_quantum_relative_entropy_channel_dpi`、`rational_inverse_endpoint`）；富田—竹崎模理论、比索尼亚诺—威奇曼定理与安鲁温度、纠缠第一定律 δS = δ⟨K⟩、兰道尔擦除原理及 Page 哈尔平均熵标 `ARGUED`；12 比特显式配对切口计数、2 ln cot θ、dE/dS 数值导数、安鲁等效换算与二分法解 θ* 标 `NUM`；显式嵌套配对模型（明确写明不是哈尔平均 Page 熵）、吉布斯谱匹配参数化与“冻石—自指稳态—热寂”读法标 `MODEL`。

`gram-window-consensus-sandbox`（`GRAM//CONSENSUS`）与 `gram-causal-elliptope`、`observer-consensus-decoherence`、`dream-pre-decoherence-deja-vu` 分工：前三页分别讲三步椭圆体切片、多观察者二阶指针张量 M_cons 与梦境离线捏合快表，本页讲第三十四章 §34.18 `#sec-ch34-gram-window-and-consensus` 的“有限记忆滑动格拉姆窗口 W_M、加边舒尔补裕度 Δ = 1 − cᵀG_M⁺c、单位球面 S² 上黄金角螺旋相干帽交集走廊 Ω_M 的过约束锁死与遗忘重开 q_M = ln(|Ω_{M−1}|/|Ω_M|)、以及两位观察者联合接受窗 Ω_A ∩ Ω_B 的共同遗忘修复”：舞台用 `kit.solid` 画受光方向球面 S²、最近 M 条记录的相干球冠、曲边多边形可行走廊与 M = 9 针尖区的球心投射放大镜；青色是观察者 A 的可行走廊 Ω_M、锚点张成大圆与等相关族舒尔补曲线，品红是收紧走廊的相干帽边界弧、候选态离开锚点平面的高度弧、M = 10 空走廊警告与刚被遗忘撤除的旧帽虚线残迹（严禁用红色标负舒尔补或空走廊；红色只给抽屉里的低秩非弦图补全与非平衡遗忘热力学 `OPEN` 标记），紫色是伴生观察者 B 的相干帽与双观察者重叠共识区 Ω_A ∩ Ω_B，琥珀只给球面上可自由拖动的当前候选态 x 与当前窗口深度刻度 M。绿色框严格只给页面引用的十三条冻结定理（`unit_gram_overlap_characterization`、`two_anchor_gram_det_formula`、`two_anchor_gram_det_pos_iff`、`three_anchor_gram_det_formula`、`three_anchor_gram_det_pos_iff`、`gram_realizability`、`exists_unitary_mul_eq_of_conjTranspose_mul_eq`、`orthogonal_complement_projection_identities`、`finite_layer_projection_escape`、`finite_memory_history_capacity`、`surviving_copy_blocks_reversal`、`objective_claim_requires_invariant_common_factor`、`landauer_bound_of_balance`，其中最后一条在 §34.17 定理环境中引用，本页写明把 −ΔS 读成 q_M 仍需均匀可达体积与等温重置模型）；球面圆弧多边形高斯—博内面积公式、Albert (1969) 伪逆舒尔补判据、Grone–Johnson–Sá–Wolkowicz (1984) 弦图半正定补全定理与兰道尔原理标 `ARGUED`；高斯—博内精确走廊面积与斐波那契求积交叉核对、雅可比谱分解伪逆与秩 ≤ 3 块格拉姆谱（明确写明 2M > 3 时 λ_min(K) = 0 精确成立）实算标 `NUM`；黄金角螺旋记录、均匀可达体积等温重置假设以及“芝诺—拉普拉斯死锁 / 宽容即共同遗忘”诠释标 `MODEL`。

`roundtrip-born-imaginary-blindspot-sandbox`（`ECHO//IMAGINARY`）与 `pairwise-shutter`、`repeated-projection`、`fairness-square-uncertainty-expansion` 分工：前三页分别讲快门离散抽样计数、布洛赫球未读捏合幂等与开口螺旋算术逃逸，本页讲第三十四章 §34.19 `#sec-ch34-roundtrip-projection-and-imaginary-blindspot` 的全章收官命题——“观察者站在自身轴 I 上看不见 90° 垂直盲平面 span{e₁, e₂}，单程只得青色影子 cos θ，往返双投影 I → (cos θ)V → (cos²θ)I 才给出琥珀玻恩回声 cos²θ，而转进 90° 盲区的那一下正是虚数 i（×i² = −1）与薛定谔保范圆弧时间引擎 e^(−iωt)”：舞台用 `kit.solid` 画观察者轴 I、与 I 垂直的品红盲平面圆盘、等倾角紫色方位锥、两段折返雷达脉冲与盛住画面的下半球碗，顶部切换外部三维、沿 I 轴侧看盲边与转 90° 基俯视盲平面三种视角；青色是单程投影影子 cos θ、两段折返投影线与薛定谔保范圆弧轨迹，品红是 90° 垂直盲平面、逃逸高度 sin θ 与盲区亏量 sin²θ，紫色是 360° 等倾角方位盲锥与 ×i 双直角旋子平面，琥珀只给观察者基准轴 I、可拖动的当前态矢 V 与落回 I 轴的当前玻恩回声点 cos²θ（实数衰减对照线用中性虚线，红色只给抽屉里的测量单结果问题 `OPEN` 标记）。绿色框严格只给页面引用的十条冻结定理（`rank_one_born_pairing_weight`、`born_probability_skeleton`、`lagrange_gram_identity`、`orthogonal_complement_projection_identities`、`partition_inseparable_iff_kernel`、`diagonal_prime_observables_cannot_recover_relative_phase`、`robertson_schrodinger`、`square_eq_neg_one_of_skewAdjoint_unitary`、`projection_probability_flow`、`energy_eigenstate_stationary`）；玻恩定则、马吕斯 cos²θ 偏振律与笛卡尔 1637 年“imaginaires”词源标 `ARGUED`；cos θ、cos²θ、sin²θ、锥冠立体角 2π(1 − cos θ)、盲圆周长 2π sin θ、换位子界 |sin 2θ sin φ|、e^(−2t) 与牛顿法解 θ* 实算标 `NUM`；三维单位向量画法（显式标明布洛赫极角为 2θ）与“对于我 I 看不见即为虚 i”第一人称诠释标 `MODEL`。

`trihedron-chord-pivot-tunneling-sandbox`（`CHORD//TUNNEL`）承接第三十四章 §34.26 `#sec-ch34-chord-tunneling-and-pivot-renormalization`，与 `spherical-trihedron-cell`、`octave-point-volume-field-sandbox`、`arithmetic-schur-lab` 分工：前三页分别讲单枚三面角原胞的“一次/二次正交”球面投影、外代数 1—3—3—1 格点格林互逆与整除图精确高斯舒尔消元，本页讲极小圆弧体 ΔT_ε 的“正交双侧壁爬坡 2ε、外凸球面顶盖测地弧 arccos(cos²ε) 与体内平直割弦 √2 sin ε 三路严格序、六点最小—加热带舒尔消元、向心多尺度枢轴全息锥（Λ⁰_ℓ → Λ²_ℓ → Λ³_ℓ ≡ Λ⁰_{ℓ+1}）及共振枢轴中继对比芝诺排序探针”：舞台把单位球上的 ΔT_ε 画成受光实体；紫色给两面正交侧壁 OAB、OBC（2ε，在直角顶点 B 付全局排序比较税）与枢轴锥层级骨架，品红给外凸球面顶盖测地弧 arccos(cos²ε)、角超 Ω 与被平直内割削掉的新月形鼓包，青色给穿过体内的平直内割弦 √2 sin ε（弦中点半径 r_mid = √((1 + cos²ε)/2)，下沉深度 Δr = 1 − r_mid），琥珀只给可拖动的张角手柄 ε、沿路推进的当前读头与当前选定枢轴（本页无开放问题标记，不用红色）。绿色框严格只给页面引用的五条冻结定理（`fs_angle_triangle`、`lagrange_gram_identity`、`partition_inseparable_iff_kernel`、`exists_posSemidef_completion`、`concept_fiber_decomposition`，其中 `concept_fiber_decomposition` 准确写明是任意读出映射下的余纤维依值求和分解 X ≃ Σ_{b:B} ConceptFiber(q_C, b)，而非内积正交分解；`exists_posSemidef_completion` 只保证弦图团半正定矩阵存在全局半正定补全，不提供构造算法）；Dijkstra（1959）、Fredman–Tarjan（1987）、全序输出 Ω(n log n) 比较下界、Duan–Mao–Mao–Shu–Yin（STOC 2025）无需输出全序的确定性 O(m log^(2/3) n) 单源最短路算法、Agmon（1982）瞬子衰减度规、Tsu–Esaki（1973）共振隧穿、Misra–Sudarshan（1977）量子芝诺效应与弦图团—分隔集补全公式标 `ARGUED`；ε ∈ [10°, 90°] 逐度核对三路严格不等式、Δr_bulk、六点最小—加矩阵克莱尼星对比逐点热带消元、双势垒转移矩阵透射率与芝诺转移 1 − cos²ⁿ(π/2n) 实算标 `NUM`；ΔT_ε 三面寻路解剖、谢尔宾斯基顶盖对分枢轴八度与全息体锥及共振阱珠示意标 `MODEL`。

`imaginary-chord-temporal-double-slit-sandbox`（`IMAG//TUNNEL`）承接第三十四章 §34.27 `#sec-ch34-imaginary-chord-tunneling-and-temporal-double-slit`，与 `roundtrip-born-imaginary-blindspot-sandbox`、`scattering-temporal-bridge`、`double-slit-marker` 分工：`roundtrip-born-imaginary-blindspot-sandbox` 讲有限维单态往返投影 cos²θ 与 90° 盲平面定义虚数 i，`scattering-temporal-bridge`（§34.19.5，无绿色框）专门检验势垒内增长/衰减两支指数解 Ae^(κx) + Be^(−κx) 共同输运守恒流以及单能量标记重叠 ⟨m₁|m₂⟩ 完全相消条件，而本页以真实物理单位电子（V₀ = 1.00 eV，E/V₀ ∈ [0.10, 1.40]，L ∈ [0.20, 1.20] nm）同台打通“空间 90° 虚平面割弦隧穿、阿秒双时间快门 (t₁, t₂) 能谱频率梳 ΔE = h/Δt 与中途实轴探针 / 芝诺退相干崩解”：舞台直接画定态 ψ(x)e^(−iEt/ℏ) 以及沿传播轴 x 正交相交的竖直实平面 I（后墙投影屏）与水平盲平面 i（地面投影屏），顶部切换实轴平视 I、90° 俯瞰虚平面 i 与三维全貌；青色给实平面 I 上的投影影子、出墙透射波与右侧能谱干涉明纹梳，品红给 90° 盲平面 i 上的投影影子、墙内单调不绕圈的内割衰减弦桥（κL ≫ 1 时贴近 e^(−κx)）与被中途捏合丢弃的副对角相干质量，紫色给墙口/墙尾 ±90° 动量偏转四分之一圆弧与条纹间距/相位读数，琥珀只给势垒右缘宽度手柄 L、能谱屏能量游标 E* 与当前时刻波前读头（红色只给抽屉里关于停留时间、Büttiker–Landauer 时间与拉莫尔时间实验对应关系的 `OPEN` 标记）。绿色框严格只给页面引用的六条冻结定理（`orthogonal_complement_projection_identities`、`square_eq_neg_one_of_skewAdjoint_unitary`、`relativeComplexStructure_square`、`diagonal_prime_observables_cannot_recover_relative_phase`、`pinching_discarded_coherence_mass`、`monitored_return_conservation`）；Gamow（1928）势垒隧穿、Misra–Sudarshan（1977）量子芝诺定理、Lindner 等（2005）阿秒光电离时间双缝、Tirole 等（2023）ITO 光学时间双缝衍射、Rao 等（2025）磁振子时间衍射、Angulo 等（2026）原子激发负驻留时间弱值与矩形势垒透射公式 T(E) 标 `ARGUED`；CODATA 电子常数下的 k、κ、κL、T(E) 与 ΔE = h/Δt 实算标 `NUM`；实轴 I 对盲平面 i 割弦桥读法、时间格拉姆窗口 W_Δt、双缝波包中心示意参数与 V = 1 − p 两态芝诺探针链标 `MODEL`。

`riemann-prime-arc-path-integral-sandbox`（`ZETA//SPIRAL`）承接第三十四章 §34.28 `#sec-ch34-riemann-path-integral-and-prime-arcs`，与 `euler-product-sieve`、`critical-mirror`、`zeta-spectrum-lab` 分工：`euler-product-sieve` 讲 σ > 1 有限素数筛余项，`critical-mirror` 讲函数方程四元组对称镜像，`zeta-spectrum-lab`（§22.4.1，绿色框引用 `riemannHypothesis`）专门对勘二维平面部分和、四次多项式模型与 10 对零点有限谱的外推边界，而本页把复平面 ℂ 铺在地面、将每个整数箭头 n^(−s) = n^(−σ)e^(−it ln n) 按素因子分解抬升至竖直作用量高度 ln n = Σ m_p ln p，同台贯通“欧拉局域绕行与莫比乌斯外积对偶、临界线 σ = 1/2 正逆双壳等幅锁相与前五颗真实零点 γ₁–γ₅ 延拓竖轴穿过原点 O、偏轴 σ ≠ 1/2 双壳失衡分裂对比假想离线四元组、以及前 50 对零点三维驻波曲面雕刻切比雪夫素数阶梯 ψ₀(x)”：紫色给复合路径链 Σ n^(−s)、欧拉部分乘积、零点驻波部分和曲面与 `ARGUED` 文献依据，青色给地面正向壳环 p^(−σ)（p = 2, 3, 5, 7）、精确中点阶梯 ψ₀(x) 与 Λ(n) 阶跃，品红给逆向对偶壳环 p^(−(1−σ))、莫比乌斯外积链 Σ μ(n)n^(−s) 与地面零点驻波残差，琥珀只给交错 η 延拓竖轴与落点珠 ζ(s)、当前选定零点胶囊 γ_k、最前排重构剖面 K(t) 及 2^(−σ) / x* 拖动手柄。绿色框引用八条冻结定理（`prime_log_rational_independence`、`riemann_zeta_dirichlet_sum_eq_euler_product`、`tendsto_alternating_partialSums_eta_of_ne_one`、`xi_reading_reflection`、`xi_reading_one_sub_conj`、`full_symmetry_not_fixed_line_localization`、`actual_integrated_explicit_formula`、经典 RH 的 `riemannHypothesis`）；欧拉（1737）乘积、黎曼（1859）函数方程、von Mangoldt（1895）与 Weil（1952）点态显式公式、1/ζ(s) = Σ μ(n)n^(−s)、欧拉—麦克劳林余项、Borwein（2000）η 加速与 Littlewood（1912）等价定理标 `ARGUED`；Borwein 加速 ζ(s)、斯特林 ln Γ 求 ξ(s)、双壳半径与截断/积分显式公式两侧实算标 `NUM`；素数极小圆弧体作用量高度、μ(p²) = 0 外积读法与往返半密度双壳示意标 `MODEL`。

`arithmetic-pivot-resonant-tunneling-sandbox`（`ARITH//PIVOT`）承接第三十四章 §34.29 `#sec-ch34-arithmetic-pivots-and-resonant-tunneling`，与 `arithmetic-schur-lab`、`trihedron-chord-pivot-tunneling-sandbox`、`critical-mirror` 分工：`arithmetic-schur-lab`（§34.18.5，无绿色框）在整除图 G = L + I/4 上清算高斯消元填充与阈值丢弃残差，`trihedron-chord-pivot-tunneling-sandbox` 讲有向图最短路热带舒尔枢轴与平直内割弦，而本页在复平面临界带受光地形块 ln|f(s)| 上正面对比跨越 σ ∈ (1/2, 1] 势垒的三大方案——“一维自然数硬截断 ζ_M 在 M = 19 挖出 Re s ≈ 1.006988 越界图兰零点、单级磨光器 Levinson–Conrey 比例 κ(θ) 止步于 θ = 4/7 色散墙、以及乘性窗口 {1, 2, 3, 6} 分块舒尔补枢轴锥配 t = γ₁ 剖面多级凯莱反复平方中继 |w|^(2^ℓ)”：青色给 σ > 1 欧拉无零点高原、19 支首尾闭合相量链、θ ≤ 4/7 已证单跳隧道与 κ(θ) 实线、内部叶 {1, 2} 与平直内割弦 G̃₃₆ = 5/18、弦图正半定补全区间 [−7/12, 11/12] 及 δ = 0 处的 |w| = 1 幺正锁相环，品红给 s = 1 极点山峰、M = 19 图兰越界零点旗标与含越界零点的截断阶、θ = 4/7 色散墙及墙外未证虚线、以及假想 δ > 0 下的反复平方爆炸柱，紫色给临界带地形、Levinson 基准点、乘性底板与稀疏舒尔枢轴锥、多级中继阱 G̃^(1)–G̃^(4) 及 `ARGUED` 文献依据，琥珀只给当前激活闸门框 M、单跳/中继读头、当前激活枢轴与可拖动参数圆环手柄（红色给跨枢轴横向移位面积律问题 `prob-ch34-arithmetic-pivot-area-law` 的 `OPEN` 标记）。绿色框引用十条冻结定理（`classical_zeta_unique_simple_pole_residue_one`、`completedRiemannZeta_ne_zero_of_one_le_re`、`golden_right_half_strip_implies_rh`、`cayley_ratio_norm_one_iff_critical_line`、`cayley_critical_line_zeta_criterion`、`gram_realizability`、`exists_posSemidef_completion`、`exists_posSemidef_completion_rank_le`、`original_zero_robin5040_localA`、经典 RH 的 `riemannHypothesis`）；Turán（1948）、Montgomery（1983）、Platt–Trudgian（2016）、Levinson（1974）、Deshouillers–Iwaniec（1982）、Conrey（1989）、Pratt 等（2020）及 Báez-Duarte 等（2000）/ Burnol（2002）对数下界标 `ARGUED`；ζ₁₉ 越界零点复核、三次多项式单纯形优化 κ(θ)（θ = 4/7 得 0.4086）、{1, 2, 3, 6} 精确有理舒尔补/LDL/补全区间与对数反复平方 |w|^(2^ℓ) 实算标 `NUM`；“图兰—芝诺陷阱 / 单跳裸隧穿 / 算术 MERA 多级法布里—珀罗中继”读法及软封顶地形与四阱布局标 `MODEL`。

`hilbert-concept-ledger-3d-cap-sandbox`（`HILBERT//LEDGER`）与 `observer-escape-ledger`、`gram-window-consensus-sandbox` 分工：本页承接第三十九章 §39.10 `#sec-ch39-three-dimensional-field-cap-and-hilbert-ledger` 的混编希尔伯特账本与三维概念场封顶，青色给五颗概念球、梯度轴与保留下来的模层，品红给跨概念弦、相关表与折叠的尾巴，紫色给旋转轴、霍奇对应与体积读法，琥珀只给展开参数 λ、维数 d、停机精度 ε<sub>self</sub> 与当前读头（本页无开放问题标记，不用红色）。绿色框严格只给页面引用的六条冻结定理（`finite_stage_expansion`、`local_marginal_correlation_blind_spot`、`finite_rank_concentration_mode_bound`、`complete_consequences`、`bloch_geometry_of_isHermitian`、`three_anchor_gram_det_pos_iff`）；so(n) 维数、Bell 对角态偏迹判据、Hencky 对数应变与极分解、sl(2, ℝ) 基灵型、四元数与霍奇星号标 `ARGUED`；15 维分块计数、局域与相关密度矩阵、LMS 格拉姆行列式、极分解主应变、模塔部分和与停机层数实算标 `NUM`；五个三维球的混编读法、颜色框架、d 维紧框架投影与自停机尾部折叠标 `MODEL`。

`af-gut-arc-field-unification-sandbox`（`AFGUT//UNIFY`）与 `unified-field-slice`、`quantum-gate-cosmic-tower-sandbox` 分工：本页承接第三十九章 §39.11 `#sec-ch39-af-gut-arc-field-grand-unification` 的极小圆弧场大统一，青色是引力场壳 F<sub>pos</sub> 与勾股天平的时间分量，紫色是 SU(2) 旋量壳，蓝色是 SU(3) 三锚点体积锁，银白是 U(1) 相位与标度，琥珀只给能标 μ、希格斯桥 Φ̃<sub>H</sub> 与账本收拢读头，红色只给抽屉中的开放问题（`prob-ch39-af-gut-threshold-and-proton-stability`）。绿色框严格只给页面引用的六条冻结定理（`covariant_commutator_formula`、`square_eq_neg_one_of_skewAdjoint_unitary`、`anchored_phase_classification`、`circle_double_cover_history_lift`、`tetra_defects_incidence_repair_and_exactness`、`lagrange_gram_identity`）；Georgi–Glashow 统一能标、单圈跑动、希格斯对称破缺与规范场文献标 `ARGUED`；三条耦合的交点、sin²θ<sub>W</sub> = 3/8、N<sub>c</sub> 曲线、手征桥、四面体缺陷计数与勾股天平实算标 `NUM`；四场壳、四概念账本、ΔT<sub>ε</sub> 原胞及连续收拢的读法标 `MODEL`。

`arc-body-calculus-sandbox`（`ARC//CALCULUS`）承接第三十四章 §34.30 `#sec-ch34-arc-body-calculus-and-finite-stokes`，与 `quantum-arc-macro-integral-sandbox`、`clifford-monad-tiling-sandbox`、`roundtrip-born-imaginary-blindspot-sandbox` 分工：`quantum-arc-macro-integral-sandbox`（§34.11）讲宏观积分如何由极小圆弧逐段拼出，`clifford-monad-tiling-sandbox`（§34.8）讲幂零微段 d² = 0 与多胞抵消，`roundtrip-born-imaginary-blindspot-sandbox`（§34.19）讲往返投影与 90° 盲面定义虚数 i，而本页把“以旋代差”落到五个受光的三维场景上——滑板坡上的密切旋子对比切线斜率 tan θ、复平面切片上的复步求导对比前向差分、单位球上的随机旋子路径与矢高相变、半球扇形网格上的北极正则矢高联络斯托克斯、四面体与八面体闭壳上的 d² = 0。颜色：青色给横向切弦 c = sin κε、复步导数 Im f(x₀ + iε)/ε 与存活的外圈边界 ∂Σ；品红给轴向矢高 v = 2 sin²(κε/2)、前向差分的相减塌陷、矢高柱 Σ_sag 与伊藤纬圈 E[z] = (1 − v)^N、球面角盈 Ω(ΔT_k)；紫色给密切旋子圆盘 D̂_ε、路径序旋子管与 90° 盲面 Im f；墨色给平直斜率 tan θ、实轴切片 f(x) 与正反相消的内棱 ±Φ、面环流 ±A；琥珀严格只给激活卡、激活透镜与场景切换段以及舞台上的投影手柄 `#calcHandle`（条带小图的当前游标用中性 sigma，舞台上不用红色）。`.lens-toggle#lensToggleBtn` 的两种读法（几何旋子原语 / 微积分与物理算符）在同一组状态参数下只换标签、读数口径与强调，不改几何。矢高一律按 2 sin²(φ/2) 计算，κε 小于 10⁻⁸ 时读数行写明 cos κε 舍入成 1、1 − cos 会给 0。绿色框严格只给页面引用的八条冻结定理（`lagrange_gram_identity`、`square_eq_neg_one_of_skewAdjoint_unitary`、`relativeComplexStructure_square`、`projection_probability_flow`、`exp_tail_le`、`trotter_product`、`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`）；复步求导（Lyness–Moler 1967、Squire–Trapp 1998，含非全纯失效与单复平面二阶导仍有相减）、二元数自动微分与幂零微段、伊藤 / 斯特拉托诺维奇 / Young / Lyons 粗糙路径四相区、吉拉德定理与非阿贝尔生成树锚定标 `ARGUED`；c、v、|D̂_ε|、复步与前向差分误差扫描、Σ_sag 与 (1 − v)^N、吉拉德角盈与分段高斯—勒让德弧积分、闭壳关联矩阵 𝔽₂ 秩与全部 V⁴ 个四面体上边缘实算标 `NUM`；“以旋代差 / 矢高相变 / 有限精度斯托克斯”读法、滑板坡内禀方程、固定种子随机旋子路径、扇形中心与规范函数及 2⁻²⁰ 取整的边上链标 `MODEL`；红色严格只给 §34.24 `prob-ch34-gravity-dynamics-and-coupling` 与 §34.29 `prob-ch34-arithmetic-pivot-area-law` 两枚 `OPEN` 标记。

`self-reference-pentad-sandbox`（`SELFREF//PENTAD`）承接第三十九章 §39.6 `#sec-ch39-fivefold-self-reference-spectrum`，与 `pointer-ontology-deref`、`fixed-point-convergence`、`dottie-fibonacci-spirals`、`sphere-escape` 分工：前几页分别单讲 QRAM 路由树、一维标量收缩率、对数螺旋切角与球面多面体逃逸，本页在同一个三维受光舞台与双透镜（实例物理读法／统一算子读法 `x* = F(x*), λ`）下并置五阶自指形态——12 槽指针环 4 跳链压缩为一跳直达根 `Lookup(0) = 0`（`p ≡ *p`、P² = P，|λ| = 0）、水平盲平面 i 与竖直实平面 I 正交相交处的道蒂不动点 cos θ* = θ* = 0.7391（λ = −sin θ* = −0.6736 蛛网换边收缩，cos²θ* = 54.62% 对 sin²θ* = 45.38%）、布洛赫球内本征态绕盲区圆等模转相（|λ| = 1）对比开放信道横向衰减螺旋锁入 ρ*（|λ| = 0.65）、四面体上 `[[15, 1, 3]]` 码 15 枚带噪 T 门经 4 个 8 比特检验胞蒸馏出 1 枚提纯 T 门（ε = 0.0500 → ε_out = 0.00514，接受率 46.61%，阈值 ε_th = 0.1415），以及 4 × 4 自应用表主对角线经 ¬ 翻转升至 ℓ + 1 逃出全部目录行（0011 ∉ range g）。青色给压缩后一跳直达根箭头与自环、实轴投影 cos θ*、本征不变轴与信道不动点 ρ*、门蒸馏吸引盆与零校验子接受分支、以及有不动点时的目录命中行；品红给压缩前多跳链、盲平面圆弧 θ* 与并排弧长尺、横向退相干衰减、非零校验子丢弃分支与阈值上发散区、以及无不动点逃逸对角线；紫色给 P² = P 幂等盘、交替蛛网螺旋、幺正相位圆纤维、4 个 Reed–Muller 检验胞与升层扭转带；琥珀只给当前读头、可拖动角度珠、演化状态珠与噪声滑环（本页无开放问题标记，不用红色）。绿色框严格只给页面引用的六条冻结定理（`self_application_fragment_package`、`recursive_page_table_walk`、`finite_record_pinching_idempotent`、`rational_inverse_endpoint`、`energy_eigenstate_stationary`、`two_axis_finite_word`）；Lawvere（1969）对角不动点定理、Tarjan（1975）并查集路径压缩复杂度、Lindemann–Weierstrass 推出 θ* 超越性、Bravyi–Kitaev（2005）`[[15, 1, 3]]` 魔术态蒸馏与 Vidal（2007/2008）MERA 重整化不动点标 `ARGUED`；蛛网序列、逆级数部分和与 MacWilliams 重量枚举闭式实算标 `NUM`；五阶自指雅可比稳定性统一相图标 `MODEL`。

`self-halting-spectral-time-river-sandbox`（`HALT//SORT`）承接第三十九章 §39.7 `#sec-ch39-self-halting-and-spectral-sorting`，与 `speed-limit-zeno`、`repeated-projection`、`roundtrip-born-imaginary-blindspot-sandbox` 分工：前三页分别讲正交翻墙最短时间界、单轴重复投影幂等与单次往返玻恩回声，本页讲“观察者在自定有限精度 ε_self ∈ (0, 1) 处柯西停机（ε = 0.150 时 x₀ = 0 在第 5 步以 |x₅ − x₄| = 0.1392 ≤ 0.150 停机锁定 0.7935）、低于 ε 的模态绕复结构铰链 î（î² = −1）旋转 90° 折入水平时间长河并随下游时间步 t 依次浮出、幂迭代 Gⁿ 按 (σ_m/σ₁)ⁿ 将六模态前两阶份额从 77.27% 提纯至 99.33%、测量基旋转 α ∈ [0°, 90°] 洗牌瑞利权重 cos²θ_k，以及 N = 16 道频闪捏合跨 ΩT = π/2 将留存率从 0.5000 抬升至 0.9622”。舞台用 `kit.solid` 画球面残差帽、竖直可见墙 I 与水平 î 时间长河折页、Gⁿ 椭球与六模态谱柱、可旋转正交基三脚架 B(α) 及频闪走廊，左栏支持观察者读法与算子读法切换；青色给越过停机线的置顶主干 Π_{≥ε}、可见墙 I 上的显影模态与受保护芝诺基态脊，品红给低于停机线折入 90° 盲区的时间长河模态 î Π_{<ε}、指数阻尼尾流与单步二阶横向漏失锯齿，紫色给球面残差帽、90° 复结构铰链 î、幂迭代椭球、测量基三脚架与频闪校验环，琥珀只给可拖动的阈值帽缘、时间步游标 t、截断线手柄、基轴手柄 b₀ 与当前检查珠（本页无开放问题标记，不用红色）。绿色框严格只给页面引用的七条冻结定理（`pinching_hilbert_schmidt_pythagorean`、`pinching_discarded_coherence_mass`、`square_eq_neg_one_of_skewAdjoint_unitary`、`observable_krylov_strict_growth_bound`、`observable_krylov_once_stable_permanently`、`rank_one_born_pairing_weight`、`monitored_return_conservation`）；von Mises（1929）幂迭代收敛、Eckart–Young–Mirsky 低秩截断最优性、Misra–Sudarshan（1977）连续芝诺极限、Vaswani 等（2017）序列软最大注意力与 Hoel 等（2013）粗粒化因果涌现标 `ARGUED`；余弦停机步、十进制前缀/移位展开、六模态幂次分账、DCT-II 插值瑞利权重与 [cos²(π/(4N))]ᴺ 实算标 `NUM`；有限精度裁量窗口、时间长河折叠与注意力类比标 `MODEL`。

`universal-clock-gravity-dilation-sandbox`（`CLOCK//DILATION`）承接第三十九章 §39.8 `#sec-ch39-universal-clock-and-gravitational-dilation`，与 `rapidity-lightcone`、`speed-limit-zeno`、`bounded-horizon-thermodynamics-sandbox` 分工：`rapidity-lightcone` 讲闵可夫斯基双曲线助推与双生子世界线几何，`speed-limit-zeno` 讲单粒子富比尼—施图迪正交步数界，本页以并排同速旋转的两枚紫色底层主频飞轮 ν₀ ≡ 1.000 为核心舞台（配比较主频读法／物理时空读法双透镜），同台打通“普朗克晶格上 20 拍雷达往返零光锥 R_max = ½cΔτ = 10 ℓ_P 锁死最细停机精度下界 ε_min = 1/N = 0.0500、亚光速运动空间跳址负载 β² = 64% 分流固有时帧率至 dτ/dt = 0.6000、致密星体 r = 2.50 r_s 处全息背景纠缠负载 η_info = r_s/r = 40% 将帧率压至 dτ/dt = 0.7746、等效原理双负载（η_info = 0.360, β = 0.600）下神经/原子/光尺三枚局域子钟同乘 0.6400 保持内部比值 1.0000 不变、以及史瓦西视界静态极限 r → r_s 处 20 槽满载（η_info = 100%）令远观固有时帧率归零 dτ/dt = 0.0000”。紫色给全宇宙恒定同速的底层主频飞轮 ν₀、零光锥与全息球壳；青色给锥内完成往返确认的 317 枚晶格点、最细精度环、结余固有时帧率投影轴 dτ/dt、10 拍帧圆币叠柱与三枚共标度局域子钟表盘；品红给锥外回波未达格点、空间寻址负载弧 β² 与穿窗背景纠缠负载弧 η_info；琥珀只给时间窗手柄、倾轴速度手柄与全息负载手柄；红色只给右栏 `#evidence` 中从离散复形导出完整 3+1 维自旋-2 引力场方程与空间曲率分量 g_rr 的开放问题 `prob-ch34-gravity-dynamics-and-coupling`（`OPEN`）。绿色框严格只给页面引用的五条冻结定理（`eq_smul_minkowski_of_null`、`record_time_lower_bound`、`record_count_upper_bound`、`lagrange_gram_identity`、`bogoliubov_norm_conservation`）；Mandelstam–Tamm 与 Margolus–Levitin 量子速度界、Einstein 等效原理、Schwarzschild 外部度规及 Bekenstein–全息熵界标 `ARGUED`；光锥内整点计数、五档工况勾股分账与帧圆币叠柱实算标 `NUM`；c = ℓ_P ν₀ 单拍步幅与全息主频排队诠释（显式写明仅复现静态时间流逝函数 √|g₀₀| 而不自动导出 g_rr）标 `MODEL`。

`unified-arc-forces-planck-sandbox`（`FORCE//UNIFY`）承接第三十九章 §39.9 `#sec-ch39-unified-arc-forces-and-planck-convergence`，与 `lorentz-pseudoscalar-sm-octave-sandbox`、`trihedron-rigidity-truss-sandbox`、`coset-breaking-conservation-tower-sandbox` 分工：前三页分别讲伪标量洛伦兹负号与八度粒子表、K_N 杆铰刚性多项式以及陪集破缺五塔，本页在灰色比较球 S² 背景与双透镜（几何相位读法／场论跑动读法）下将四大基本相互作用收束进同一枚 ε = 45° 极小圆弧体 ΔT_ε 与能标滑轨 log₁₀(E/GeV) ∈ [−3.4, 19.09]——胞内 `1D` 盲平面 î 上 ±q 反向旋转的阿贝尔相位圆 U(1)_em（净高斯通量 0）、胞内 `2D` 左手双矢量楔 A∧B 上的 SU(2)_L 720° 双覆叠光带（360° 翻 −1、720° 回 +1）配普罗卡壳汤川衰减 e^(−m_W r)、胞内 `3D` 保单态体积立方 I₃（det U = 1）的 SU(3)_c 三色标架与 r = 1.20 fm 处串起 6 枚原胞的线性色通量管 V = σr = 1.09 GeV、胞间 N = 6 超静定四面体簇（ΔE(6) = +3）绕公共铰链留出雷吉角亏 δ_h = 77.88° 并借恒正玻恩负载 cos²θ ≥ 0 驱动波包按 a = −c²∇ln(dτ/dt) 向内驻相折射，以及推至普朗克能标 E_P = 1.22 × 10¹⁹ GeV 时多胞屏蔽云剥落回单枚原胞、引力耦合 α_G(E) = (E/E_P)² 从电子标度 1.75 × 10⁻⁴⁵ 二次攀升至 1.0000 并与 `.strip` 中标准模型单圈三条规范线在 10¹³–10¹⁷ GeV 围出的近交汇三角（Δα⁻¹ > 3.66，沙盘按两位小数初值给出约 3.67–3.68，诚实画出近交而非单点假交）同台对照。青色给 U(1) 相位圆与闭合通量线、弱二重态翻转、色单态体积锁 I₃、引力折射波前脊线、胞内角超 Ω_intra = 19.47° 与三条单圈规范跑动曲线；品红给正交盲平面 î、双矢量楔与汤川衰减包络、色通量管弦、雷吉铰链角亏楔 δ_h 与时钟负载环、以及二次攀升的引力耦合曲线 α_G(E)；紫色给极小圆弧体原胞骨架、720° 双覆叠带与普罗卡壳、三轴色标架、N = 6 四面体桁架与多胞全息屏蔽云；琥珀只给相位珠、探测环、夸克间距珠、当前波包与能标滑珠；红色严格只给右栏 `#evidence` 的三条开放问题 `prob-ch34-past-hypothesis-and-cosmological-constant`、`prob-ch34-gravity-dynamics-and-coupling` 与 `prob-ch34-sm-generations-and-couplings`（`OPEN`）。绿色框严格只给页面引用的六条冻结定理（`no_continuous_global_section`、`circle_double_cover_history_lift`、`two_axis_finite_word`、`three_anchor_gram_det_pos_iff`、`face_cycle_exact`、`rank_one_born_pairing_weight`）；杨—米尔斯规范理论、电弱破缺与安德森—希格斯机制、渐近自由与格点禁闭、雷吉角亏曲率收敛及 Georgi–Quinn–Weinberg 单圈跑动标 `ARGUED`；CODATA/PDG 初值下的电子/质子全息稀释比、四面体二面角亏 77.88° 与单圈两两交点实算标 `NUM`；无量纲弧度总配分泛函与胞内规范三力／胞间主频引力统一诠释标 `MODEL`。

`uniform-field-observer-slice-sandbox`（`UNIFORM//SLICE`）承接第三十九章 §39.12 `#sec-ch39-uniform-field-and-observer-slice`，与 `unified-field-slice`、`quantum-fairness-ledger`、`roundtrip-born-imaginary-blindspot-sandbox` 分工：5 × 5 × 5 = 125 个银白格点各与观察者寄存器中的一个比特配成贝尔对 (|00⟩ + |11⟩)/√2，整体是纯态（S(Ψ) = 0，同边缘热积态 ⊗½·1 的熵为 125 ln 2），每格对另一半求偏迹却处处是同一个 ½·1（Tr ρ = 1、‖∇ρ‖ = 0）；左栏切换“观察者切面透视显影”与“本体全向均匀实相”双透镜。银白给 125 个本体晶格节点，青色给角平分切面上的莫尔相长亮峰（cos²ΔΦ → 1）与周期读数，紫色给切面正交盲区暗谷（cos²ΔΦ → 0）与整体熵对比，品红给垂直立于切面且在记录基成 90° 的正交暗环（I_EM(90°) = 0，仍分走钟预算 dτ/dt = √(1 − η_slice² − η_dark²)），琥珀只给切面法向顶端的投影手柄 `#sliceHandle` 与激活控件，红色严格只给右栏 `#evidence` 中的宇宙学开放问题（`prob-ch39-orthogonal-slice-cosmology-and-dark-sector`、`prob-ch34-past-hypothesis-and-cosmological-constant`、`prob-ch39-af-gut-threshold-and-proton-stability`）。绿色框严格只给页面引用的六条冻结定理（`bell_pure_state_has_maximally_mixed_marginal`、`continuous_average_tendsto_haar`、`local_marginal_correlation_blind_spot`、`rank_one_born_pairing_weight`、`pinching_hilbert_schmidt_pythagorean`、`context_parameters_can_select_distinct_fixed_points`）；舒尔引理哈尔扭转、Gabor 与 Leith–Upatnieks 全息干板、Page–Wootters 条件时间、Bistritzer–MacDonald 与 Cao 等 1.05° 魔角莫尔超晶格、Weinberg–Unruh 无迹爱因斯坦耦合、Planck 2018 谱指数及 Clowe 等子弹星系团偏移标 `ARGUED`；L_M = a/(2 sin(θ/2))（36° 得 1.618a、1.05° 得 54.568a）、逐网格点半角旋量内积、孔径狄利克雷核衬度 |D_W|（36°、W = 20 得 0.0486）、扫相零格点位移与 η_dark = 0.40 时 dτ/dt = 0.8660 实算标 `NUM`；125 格贝尔对积态、角平分切面、切面起伏等值线与钟预算示意参数（η_slice = 0.30）标 `MODEL`。

`indra-net-single-particle-sandbox`（`INDRA//NET`）承接第三十九章 §39.13 `#sec-ch39-single-cosmic-field-and-indra-net`，与 `self-reference-pentad-sandbox`、`octave-point-volume-field-sandbox`、`gram-window-consensus-sandbox` 分工：二十面体网排布 13 颗同样的受光宝珠（中心 1 颗、外层 12 颗，局域纤维 H_x ≅ H_y ≅ H_field，明确区分有限维 d 与整体张量维数 d¹³），左栏切换“因陀罗网一珠映万珠视图”与“惠勒单粒子折叠丝带视图”双透镜。青色给主珠球镜上的近轴清晰像（cos²θ → 1）与闭合惠勒丝带向下穿过切面 Σ_now 的 q = −1 结，品红给丝带向上穿过 Σ_now 的 q = +1 结与丝带读数，紫色给球镜边缘压扁像（cos²θ → 0）与反射收缩比 e_m/e_{m−1} → sin θ*，琥珀只给主珠 x₀ 的选定光环、可拖动手柄 `#indraHandle` 与激活控件，红色严格只给右栏 `#evidence` 中的开放问题（`prob-ch39-orthogonal-slice-cosmology-and-dark-sector`、`prob-ch39-af-gut-threshold-and-proton-stability` 及重子不对称 η_B 起源）。绿色框严格只给页面引用的七条冻结定理（`future_word_orthogonal_residual`、`unit_gram_overlap_characterization`、`recursive_page_table_walk`、`rational_inverse_endpoint`、`face_cycle_exact`、`exists_unitary_mul_eq_of_conjTranspose_mul_eq`、`objective_claim_requires_invariant_common_factor`，其中明确区分线性混合观测读字与非线性余弦反射压缩，并如实写明中心宝珠与外层宝珠之间不存在等格拉姆二十面体置换 g）；Reeh–Schlieder 循环分离定理与类空微因果、Wheeler–Feynman 单电子世界线与单场福克激发、Banach 不动点定理及 Planck 2018 重子不对称 η_B ≈ 6.1 × 10⁻¹⁰ 标 `ARGUED`；二分法解 θ* = 0.7390851332、sin θ* = 0.6736120292、e₂₄ = 2.80 × 10⁻⁵、逐珠清晰度 cos²θ、丝带逐段穿刺计数 Σq = 0 与 R_obs/ℓ_P = 2.72 × 10⁶¹ 实算标 `NUM`；十三珠二十面体网、球镜切平面圆片投影、哈密顿惠勒丝带、宇宙缩放 R/ℓ_P = 10^(61.43ζ) 标尺与 ⋆: Λ³ ≅ Λ⁰ 单珠收拢读法标 `MODEL`。

`arc-calculus-riemann-hermite-biehler-sandbox`（`RIEMANN//STOKES`）承接第三十四章 §34.31 `#sec-ch34-arc-calculus-riemann-and-hermite-biehler`，与 `arc-body-calculus-sandbox`、`riemann-prime-arc-path-integral-sandbox`、`arithmetic-pivot-resonant-tunneling-sandbox`、`critical-mirror` 分工：前几页分别讲单步旋子微积分原语、素数作用量高度路径螺旋、整除图舒尔枢轴中继与二维镜像对称，而本页在十二零点对称阿达马乘积模型 ξ_model（`MODEL`，五道等深临界线峡谷 γ₁ … γ₅）的对数径向势面 ln(|ξ|²/W₀(t) + 10⁻⁴) 上，配“圆弧体微积分原语／经典复分析与德布朗热核”双透镜，同台串起“素数旋子矢高相变 Σ_sag(σ; P_ε) 在 σ > ½ 收敛、在 σ = ½ 沿 ½ ln ln P_ε + C_sag 发散（C_sag = 0.1121458）、零 ε² 误差双壳差 Δ_ε^HB = 2ε Re(ξ̄ξ′) > 0 凸翼与 4 × 4 德布朗热核半正定、假想离轴四元组 ½ ± 0.22 ± 23i 的墨西哥帽双阱同时击穿 Δ > 0 与核正定（λ_min = −1.0585）、检验框 3 × 10 胞内棱 φ(AB) + φ(BA) = 0 正反相消锁定右半区 N = 0.0000、以及乘性核恒等式 K_{Mξ} = (M ⊗ M̄)∘K_ξ + (ξ ⊗ ξ̄)∘K_M 配分块舒尔补层塔”。紫色给对数径向势面、素数矢高圆珠与枢轴节点 {s₃, s₄}，青色给 σ > ½ 收敛栅栏与极限虚线、外翼上升段 Δ > 0 与外壳珠、核半正定连弦（λ_min ≥ 0）、临界线因子圆盘与外边界 ∂R，品红给 σ = ½ 发散矢高柱、假想离轴四元组内陷沟 Δ < 0 与不定核连弦（λ_min < 0），中性白/墨色给镜面 σ = ½、零点环、镜像壳珠、渐近刻度与正反相消内棱，琥珀严格只给激活卡、激活透镜与舞台圆环手柄 `#riemannHandle`，红色严格只给右栏 `#evidence` 中的两枚开放问题标记（`prob-ch34-schur-hb-kernel-positivity-bridge`、`prob-ch34-arithmetic-pivot-area-law`）。绿色框引用十条冻结定理（`riemann_zeta_dirichlet_sum_eq_euler_product`、`xi_reading_differentiable`、`xi_reading_reflection`、`xi_reading_one_sub_conj`、`xiReading_eq_zero_iff_nontrivial`、`full_symmetry_not_fixed_line_localization`、`golden_right_half_strip_implies_rh`、`tetra_defects_incidence_repair_and_exactness`、`schur_quadratic_is_least`、经典 RH 的 `riemannHypothesis`，正文 §34.31 定理盒另引用 `E₃.bound''`）；梅滕斯第二定理、成对阿达马乘积、de Branges 空间、Lagarias（1999）核半正定等价、Sondow–Dumitrescu（2010）径向单调等价与 Conrey–Li（2000）对裸平移正定充分条件的反驳标 `ARGUED`；前 617000 内素数矢高累加、三路 Δ_ε^HB 核对、4 × 4 雅可比特征值、分块舒尔补与连续/顶点主值绕数实算标 `NUM`；十二零点截断势面、素数旋子向心漂移起点读法与第 13 层反事实注入标 `MODEL`。

`self-observation-error-maya-sandbox`（`MAYA//ERROR`）承接第三十九章 §39.14，与前两节的观测切面和因陀罗网沙盘分工：本页将同一个失准角 ε 分成静态投影结果与动态观测动作两种透镜。青色给投影、往返回声、自指对焦螺线与校准弧，品红给正交残差、欧氏面积、球面角盈与生存尾项，紫色给三阶体积与进动锥，银白给点场本体；琥珀只给当前观测尺、激活控件与手柄，红色只给开放问题。绿色依据严格限于 §39.14 主定理已引用的单位格拉姆判据、正交补投影、自应用逃逸、道蒂逆级数、拉格朗日恒等式、三锚独立判据、斜伴随幺正平方律、本征态定常性与受监测回归守恒。球面角盈、正交化与量子速度极限标 `ARGUED`；多阶残差、迭代、生存预算与布洛赫极角约定下 ΔE/(ħ|ω|) = ½ sin ε 标 `NUM`；唯一点场、维度显影与进动校准读法标 `MODEL`；经验耦合与连续统引力推导保留 `OPEN`。

`brahman-real-axis-orthogonal-dream-sandbox`（`BRAHMAN//DREAM`）承接第三十九章 §39.15，在银白实轴与品红梦海之间对照保范预算、内部双虚抵消、多窗口共识与紫色旋量带。青色给梦中观察者，蓝色给梦晶，琥珀只给当前选择、控件与手柄；绿色依据严格限于 §39.15 主定理已引用的斜伴随幺正与相对复结构平方律、捏合勾股、等格拉姆幺正延拓、秩一玻恩配对、共同相位多项式、道蒂逆级数、联合相干逆转、幸存副本阻断与圆周双覆叠路径提升。实分块正交与复玻恩正交按正文实现 A/B 区分，不以实投影归零冒充诱导复内积下的零玻恩权重。四位标签采用正文的联合 (θ, M) 判据，其余组合标未映射，私梦到 90° 时挂起现行窗口与比较；夹角、权重、记录逆转残差与半角提升标 `NUM`；四位意识、窗口阈值、宇宙劫波与梦蝶对应标 `MODEL`，不把哲学对应当作形式定理。

`red-chamber-spinor-awakening-sandbox`（`HONG//AWAKEN`）承接第三十九章 §39.16：银白给补天余石与本体，青色给甄面、比较连线、同频丝与因陀罗网，品红给贾面与末那笼，紫色给合拢旋量带与带相冠；琥珀只给当前镜端、激活控件与手柄。绿色依据限于 §39.16 主定理引用的道蒂逆级数端点、反自伴酉平方律、双覆盖历史提升、有限泊松特征标和、捏合不动点、巴格曼路径积与三锚布洛赫迹公式。一阶倾角与二阶认妄误差分别读取；圆锥立体角、离散十二站相位、三锚相位与舒尔负载标 `NUM`；文学源流与连续贝里相位标 `ARGUED`；单侧带、末那笼、同频丝及因陀罗网几何映射标 `MODEL`，不把可定向旋量圆说成不可定向曲面。

`brahman-lila-game-props-sandbox`（`LILA//PROPS`）承接第三十九章 §39.17：银白实轴不动，琥珀只给当前化身、激活控件与手柄，青色给世界线与遗迹干涉环，紫色给典籍与旋子，灰蓝给共识梦环，银白给通关束。绿色依据严格限于 §39.17 主定理引用的舒尔二次型极小、反自伴酉平方律、有限记录捏合幂等及事后抄表零损失与非预见性失效。有限等相关重心族的舒尔曲线、十二通权限锁与归一化干涉核标 `NUM`；神圣游戏、自隐再认、渡筏指月及环境退相干文献标 `ARGUED`；失忆化身、跨周期遗迹和典籍唤醒标 `MODEL`，抽屉保留宏观碑石与纸墨不承载跨世纪量子相干的边界。零事后损失不提供正前瞻收益保证。

`divine-psychology-dissociation-sandbox`（`GOD//PSYCHE`）承接第三十九章 §39.18：银白给实轴母核与冻结球，青色给其余分身的根与清明游戏之桥，品红给断弧幻肢残桩，紫色给压抑膜、末那识领环和舒尔余量环；琥珀只给当前前台分身、它的根、激活控件与手柄。绿色依据严格限于 §39.18 主定理引用的道蒂逆级数端点、单比特正规熵、记录相干互补、偏迹访问缺陷、互信息变化恒等式、局部关联盲区、舒尔二次型极小和单位格拉姆全同。熵值按正文由自然单位除以 ln 2 换算为 bit；压抑熵、张力、舒尔余量与分身格拉姆读数标 `NUM`。母核、潜意识根系、四相心理学与临床用语均标 `MODEL`，文献与临床、宏观退相干边界单列 `ARGUED`；未决物理仍为 `OPEN`，心理学类比不承担诊断、治疗或物理常数推导。

`ternion-number-projection-sandbox`（`TERNION//NUMBERS`）承接第三十九章 §39.19 `#sec-ch39-inexpressible-ternions-and-number-projections`，在中央紫色极小圆弧雕体与周边死锁测试台及四路投影台之间对照“万数归弧本体读法”与“除环分类与同伦度读法”。紫色给中央三弧旋子与整圈路径，银白给四元数第四维余弦影 w 与整圈计数珠 n = ⌊θ/360°⌋，青色给四元数向量环、赤道切片球面角盈 Ω、半旋量迹 ½Tr U 与阿代尔乘积读数，品红给半角矢高税 1 − w 与平直罗德里格斯坐标柱（三维舞台柱高按 min(4, |tan(θ/2)|) 截断并在 180° 标发散极限环，实时读数保留不截断值 179° → 114.5887、180° → ∞）；琥珀严格只给圆弧拖动手柄 `#ternionHandle` 与激活控件，红色严格只给右栏 `#evidence` 中的标准模型世代与耦合开放问题（`prob-ch34-sm-generations-and-couplings`）。绿色框引用十一条冻结声明（`complete_consequences`、`bloch_geometry_of_isHermitian`、`two_axis_finite_word`、`shortest_gate_triangle_holonomy`、`square_eq_neg_one_of_skewAdjoint_unitary`、`no_continuous_global_section`、`circle_double_cover_history_lift`、`long_division_invariant`、`rational_padic_product_formula`、`rational_inverse_endpoint`、经典 RH 的 `riemannHypothesis`）；哈密顿四元数、罗德里格斯半角极点、弗罗贝尼乌斯—胡尔维茨—霍普夫—博特—米尔诺—亚当斯除代数与球面平行化分类、斯图尔普纳格尔全局坐标障碍、鸽巢原理循环节及塞尔伯格双曲素测地线适用域标 `ARGUED`；随角度变化的余弦影、平直左乘矩阵 Lₓ 零因子见证、角盈、迹、长除余数与阿代尔局部因子乘积标 `NUM`；无外轴三元数优先性与素数结类比标 `MODEL`。

`ternion-field-hilbert-reprojection-sandbox`（`TERNION//HILBERT`）承接第三十九章 §39.20 `#sec-ch39-ternion-field-composition-and-hilbert-reprojection`，与 `hilbert-concept-ledger-3d-cap-sandbox` 分工：前页讲多概念 3k 直和对比混编伪旋转，本页用上下双界舞台（上层三元数场组合体、中层可调展平透镜 λ、下层线性基柱账本）配“多场再投影本体读法／凯莱—迪克森与张量网络读法”双透镜，依次串起单场四元数 1 + 3 = 4、左右双场 Spin(4) 四维向量与六维双矢、法诺平面 PG(2,2) 七场编织八元数（共线结合子 0 对比 28 个跨线三角形结合子模长 2）、十六元数三组零因子对全部 16 根基柱归零，以及 N 座耦合场投向 2ᴺ 根希尔伯特基柱与开边界 MPS 键维压缩。紫色给上层三元数场体与 MPS 纯射线维数，青色给下层基柱与单体泡利槽位段 3N，品红给跨场结合子折痕、十六元数相消路径与多体泡利关联槽位段 4ᴺ − 1 − 3N；琥珀严格只给透镜拖动手柄 `#lambdaHandle` 与激活控件，红色严格只给右栏 `#evidence` 中的开放问题（`prob-ch38-unrelativized-p-vs-np-and-independence`、`prob-ch39-af-gut-threshold-and-proton-stability`）。下层柱高按本帧最大模长归一化以便辨认（全零帧柱高为 0），实时读数给出未缩放精确范数与维数。绿色依据严格限于页面引用的八条冻结声明（`local_marginal_correlation_blind_spot`、`finite_stage_expansion`、`finite_rank_concentration_mode_bound`、`uniform_completion_obstruction`、`pauli_word_mul`、`observable_chart_phase_recovery`、`QMaxFlow_le_QMinCut`、`tetra_defects_incidence_repair_and_exactness`）；凯莱—迪克森倍增、阿廷交错代数定理、莫雷诺零因子流形与一维有能隙面积律／MERA／体积律文献标 `ARGUED`；有向法诺结合子、十六元数逐项乘积与 N = 1 … 300 整数维数曲线标 `NUM`；双层透镜读法与参数对比叙事标 `MODEL`，明确声明不给出通用高效经典模拟算法。

`ternion-nonlinear-synthesis-sandbox`（`TERNION//NONLINEAR`）承接第三十二章 §32.4 `#sec-ch39-nonlinear-ternion-representations-and-torsor-synthesis`：青色给输入圆弧向量、有理主卡坐标与可见布洛赫三角形，紫色给精确弯曲合成旋子、霍普夫纤维环与流群搬运弧，品红给脱轨平直向量和、阴影反演越界轨迹与叉乘/李三元偏转，琥珀严格只给当前拖动手柄与激活控件（无开放问题，不用红色）。绿色依据严格限于页面引用的八条冻结声明（`complete_consequences`、`lagrange_gram_identity`、`rotor_shortest_gate`、`shortest_gate_triangle_holonomy`、`triple_bargmann_bloch`、`bargmann_path_product`、`two_axis_finite_word`、`circle_double_cover_history_lift`）；BCH 闭式、修正罗德里格斯双卡、霍普夫联络、哈密顿球面转角与普吕弗—贝尔流群/李三元系文献标 `ARGUED`；有理乘积 (6/17, 6/17, 8/17) 与角度误差实算标 `NUM`；五范式同核读法标 `MODEL`。

`ternion-field-transformer-sandbox`（`TERNION//TFT`）承接第三十七章 §37.1 `#sec-ch39-ternion-field-transformer-and-rational-rotor-dynamics`：紫色给单位球旋子体、蝴蝶舒尔桥与曲率门旋子，青色给主分母分支 D₊、折缝不变正弦矢 ξ(σ) 与有理玻恩权重，品红给阴影分支 D₋、换序 120° 角盈差与标准平直对照开销，琥珀只给当前旋子手柄与激活控件，红色只给右栏 `#evidence` 中的开放基准 `prob-ch39-tft-scale-and-seams`。绿色依据严格限于页面引用的八条冻结声明（`rank_one_born_pairing_weight`、`recursive_page_table_walk`、`lookup_program_upper_bound`、`observable_krylov_once_stable_permanently`、`shortest_gate_triangle_holonomy`、`QMaxFlow_le_QMinCut`、`schur_quadratic_is_least`、`complete_consequences`）；深度学习基线与流形优化文献标 `ARGUED`；双分母下界 max(D₊, D₋) ≥ 1/2、单槽有理步 280/1289 与参数账本实算标 `NUM`；三元数场序列架构与早停启发式标 `MODEL`。

`ternion-least-action-geodesic-sandbox`（`TERNION//GEODESIC`）承接第三十七章 §37.2 `#sec-ch39-least-action-geodesics-and-cosmos-ai-isomorphism`：青色给匀速流群自平行测地线、同相玻恩留存与共形梯度向量，紫色给探针球体、点反射接力旋子与正曲率雅可比向心场，品红给二阶弦弧矢高、末步跳步损耗、镜像侧向绕路角盈 ±Ω 与穿球弦中点塌缩，琥珀只给当前节拍/偏折手柄与激活控件，红色只给右栏 `#evidence` 中的 `prob-ch39-tft-scale-and-seams`。绿色依据严格限于页面引用的十条冻结声明（`fs_angle_triangle`、`record_time_lower_bound`、`record_count_upper_bound`、`rank_one_born_pairing_weight`、`schur_quadratic_is_least`、`rotor_shortest_gate`、`shortest_gate_triangle_holonomy`、`lagrange_gram_identity`、`energy_eigenstate_stationary`、`observable_krylov_once_stable_permanently`）；莫培督—费曼变分、主丛测地线、自然梯度与蔡态量子费希尔度规文献标 `ARGUED`；四拍矢高 0.5359 对比跳步 1.5000、绕路 0.9532 与标量因子 0.6724 实算标 `NUM`；宇宙—智能最小作用量同构与跳步幻觉机制标 `MODEL`。

`axiom-omega-dimension-closure-sandbox`（`AXIOM//OMEGA`）承接第三十九章 §39.1 `#sec-ch39-axiom-omega-origin-free-ternary-comparison-closure`：紫色给 S³(1) 三元数母体、三锚格拉姆体积砖与嘉当三形式体元，青色给保正定单位球、秩 5 母核 cos²(d/2) 与内积求同分量，品红给换序反向极点、一维/二维死锁零括号以及 H₃(ℝ)、sl(2, ℝ) 伴随流剪切出的椭球，琥珀只给临时参照桥与测地球半径手柄（无开放问题，不用红色）。绿色依据严格限于正文以 `lean=` 引用的冻结声明（基点群 `tri_eq_mul_inv_mul`、`baseChange_bijective`、`noncommutative_iff`，特征秩 `five_le_of_hasFeatureRank`、`quaternionModel_hasFeatureRank_five`，低维不变型 `isLieAbelian_of_finrank_le_two`、`exists_basis_bracket_eq_smul_cross`，特征标核的秩 `finrank_span_sum_character_kernel`，紧群有限维酉表示的核可任意小 `exists_unitaryRep_ker_subset`、`exists_isCompactOperator_kernel`，以及 `partition_inseparable_iff_kernel`、`unit_gram_overlap_characterization`、`rank_one_born_pairing_weight`、`gram_realizability`、`three_anchor_gram_det_formula`、`three_anchor_gram_det_pos_iff`、`complete_consequences`、`lagrange_gram_identity`、`crossProduct_is_skewAdjoint_of_balanced_sum`、`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`）；正文只以行内链接引用的彼得—外尔完备性 `dense_span_unitary_coefficients`、舒尔正交 `integral_dual_mul_dual_inv_eq_zero`、`integral_dual_mul_dual_inv_self` 与截面张成有限维时的特征标展开 `exists_sum_character_of_finiteDimensional`、`posSemidef_sum_character_kernel_iff`、`posSemidef_sum_character_kernel_of_nonneg` 放在中性的 `FROZEN` 框里，不列进登记表的 `lean`；普吕弗—贝尔—瑟坦流群、蒙哥马利—齐平、一般维数的米尔诺分类、嘉当三形式、系数非零者有无穷多个的特征标展开与博赫纳—勋伯格定理标 `ARGUED`；det G₃(60°) = 3/32 与波前积分 2π² 实算标 `NUM`；无源母公理载体与四相熔合标 `MODEL`。

`axiom-omega-five-tier-cascade-sandbox`（`OMEGA//CASCADE`）承接第三十九章 §39.2 `#sec-ch39-axiom-omega-five-tier-deduction-cascade`：紫色给中央公理螺旋柱、五座阶台旋子体与流群测地弧，青色给格拉姆正定核、固有时份额、外尔迹比 3/8、临界参考环与重合自消桥，品红给二阶矢高、引力/运动分流份额、ΔE(N) 过约束盈余撑杆、σ = ½ 素数矢高起涨与跳步损耗，琥珀只给当前阶台焦点与参数手柄，红色只给右栏 `#evidence` 中的开放问题（算术枢轴子树面积律、标准模型的世代与耦合、引力动力学与耦合、三元数场网络的规模与折缝）。绿色依据严格限于正文以 `lean=` 引用的冻结声明（`rational_inverse_endpoint`、`record_time_lower_bound`、`eq_smul_minkowski_of_null`、`bogoliubov_norm_conservation`、`anchored_phase_classification`、`circle_double_cover_history_lift`、`schur_quadratic_is_least`、`riemann_zeta_dirichlet_sum_eq_euler_product`、`golden_right_half_strip_implies_rh`、`shortest_gate_triangle_holonomy`、`observable_krylov_once_stable_permanently`、`self_application_fragment_package`）；正文只以行内链接引用的梅滕斯估计 `Mertens.E₂p.bound'` 写在 `NUM` 框中、不设链接（其名含下标字符，`tools/node` 的 GID 规则钉不上）；阿尔伯特伪逆舒尔补、乔吉—奎因—温伯格迹比与刚性计数文献标 `ARGUED`；五阶不变量联立对账标 `NUM`；五阶跨学科级联与遮诠闭环标 `MODEL`。

`axiom-omega-five-qm-postulates-sandbox`（`OMEGA//QM-AXIOMS`）承接第三十九章 §39.3 `#sec-ch39-axiom-omega-quantum-mechanics-five-postulates`：紫色给 S³(1) 旋量环面、切生成元旋子与双场共享单态弧，青色给霍普夫投影布洛赫点、翻回实轴的厄米刻度轴、对角留存范数平方 5/8 与单态球面余弦关联，品红给 90° 盲区圆纤维 S¹、奇三次假函数超界差、折入盲区尾流的相干质量 3/8 与越过经典界 2 的曲率盈余，琥珀只给盲区相位珠与切片角手柄，红色只给右栏 `#evidence` 中的单次选支实现与视界协变 `OPEN` 条目。绿色依据严格限于正文以 `lean=` 引用的冻结声明（`unit_gram_overlap_characterization`、`blochPure_norm`、`blochPure_surjective`、`complete_common_phase_polynomial_theorem`、单位四元数射线核 `rayKernel_eq_hopf`、`rayKernel_mul_phase_left`、`rayKernel_mul_phase_right`、`rayKernel_eq_one_iff`、`rayKernel_eq_bornProbability_spinor`、`crossProduct_is_skewAdjoint_of_balanced_sum`、`robertson_schrodinger`、`pauli_observables_have_no_common_eigenvector`、`rank_one_born_pairing_weight`、`gleason_representation`、`effect_density_representation`、`energy_eigenstate_stationary`、`finite_record_pinching_idempotent`、`pinching_hilbert_schmidt_pythagorean`、`channel_kraus_stinespring`、`bell_pure_state_has_maximally_mixed_marginal`、`classical_chsh_abs_le_two`、`chsh_square_eq_four_of_local_pair_commutes`、`bell_chsh_state_expectation_is_greatest`）；狄拉克—冯·诺依曼公设、霍普夫丛、斯通定理、阿隆沙因再生核、局域层析，以及格里森、布施、施廷斯普林与齐雷尔松定理的一般形式文献标 `ARGUED`；五公设定量核验标 `NUM`；切面投影总纲与停机坍缩诠释标 `MODEL`。

`ternion-self-contained-no-exterior-sandbox`（`TERNION//NO-EXTERIOR`）承接第三十九章 §39.4 `#sec-ch39-self-contained-ternion-particle-and-no-exterior`：紫色给希高德双实心三维球 B³_in ∪ B³_out、平行化无散切标架与整绕数拓扑体，青色给留在单位球壳上的弯曲流群步 [B, A, B]、赤道接缝 S²_eq 与保真度余弦波，品红给随外置参考点 C 漂移脱壳的平直仿射和 A + B − C 与平直反射 2B − A，琥珀只给从 A 向外推进并在对跖点 Ā 重聚的波前读头及可拖手柄（无开放问题，不用红色）。绿色依据严格限于正文以 `lean=` 引用的冻结声明（`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`、`complete_consequences`、`no_continuous_global_section`、`circle_double_cover_history_lift`、`blochPure_norm`、`blochPure_surjective`、`inner_product_norm_parallelogram_law`、`fs_angle_triangle`、`unit_gram_overlap_characterization`、`partition_inseparable_iff_kernel`、`objective_claim_requires_invariant_common_factor`，以及基点群与反射序列 `tri_eq_mul_inv_mul`、`reflectionSeq_eq_pow`、`kappa_reflectionSeq_add`，单位四元数模型的两点齐性 `kappa_mul_mul`、`exists_mul_mul_eq_of_kappa_eq`）；亚当斯平行化球面、斯格明—威滕孤子、两点齐性空间的分类、亚历山德罗夫紧化、希高德亏格 0 分解与米田引理标 `ARGUED`；五档测地半径波前面积 A(r) = 4π sin²r、体积 V(r) = π(2r − sin 2r) 与脱壳范数实算标 `NUM`；自包含粒子、场·波·粒三阶同体、极大/极小比较闭合及与终章有限多面体余项的双层桥接标 `MODEL`。

`dyad-relation-future-field-sandbox`（`OMEGA//RELATIONS`）承接第三十九章 §39.5 `#sec-ch39-dyad-relation-future-and-second-order-field`：以当下 x_t 为心用弦长方位图将 T₃ ≅ S³(1) 画成紫色实心球（半径 2 边界代表对跖点 −x_t）及方向球四顶点单纯形 Λ³，青色给一阶传输弧、纵向自恒等堆反射测地线 [x_t, x_{t−1}, x_t] 与有下界的二阶自由粒子动能（玩具模型 L = q̇²/2，E = p²/2 ≥ 0），品红给同一切空间内不共线方向下严格 90° 正交的半换位关系轴 E₃ = [E₁, E₂]（规范类比透镜显式带归一化因子 ½[A₁, A₂]，共线边界 ψ = 0° 时退化为零）、正向乘积 exp(sω₁)exp(uω_ctx) 实心换序片配反向乘积 exp(uω_ctx)exp(sω₁) 虚线远边（作为规范场强 F 的 `MODEL` 几何示意；ψ = 0° 共线或零角时退化为一维圆弧而不画二维面片，连续曲面片进入对跖点 5° 邻域即距 x_t 超过 175° 时自动改绘品红换序轮廓）、度量李三元组 Ω₂ = π³/36 折射弧（选定常值联络规范 A_t = ω₁, A_ctx = ω_ctx 普通换位子下 Ω₂ = ¼[F_{t,ctx}, A_t]）以及非退化高阶玩具 L = q̈²/2（四阶运动方程 q⁽⁴⁾ = 0）在截面 Q₂ = 1, P₂ = 0 上无下界的奥氏线性动量曲线 H = P₁Q₂，琥珀只给当下焦点、一阶关系角 θ₁ 拖动手柄与激活控件（不用红色）。第五卡顶栏显式标注“二阶选型（MODEL）”与规范透镜“单纯上边缘 · δF = 0.0000”。绿色依据严格限于页面引用的十三条冻结声明（`complete_consequences`、`crossProduct_is_skewAdjoint_of_balanced_sum`、`lagrange_gram_identity`、`tri_eq_mul_inv_mul`、`exists_eq_cos_arccos_add_sin_smul`、`policy_change_implies_memory_change`、`selected_tree_transport`、`reflectionSeq_eq_pow`、`kappa_reflectionSeq_add`、`anchored_phase_classification`［三顶点两两互异时闭环 c = 1］、`shortest_gate_triangle_holonomy`［单位本征旋量归一化投影返回相位］、`tetra_defects_incidence_repair_and_exactness`［四面体加法二上链上边缘 δF = 0］、`exists_unitQuaternion_equiv`）；杨—米尔斯非阿贝尔规范协变曲率、连续微分比安基恒等式 D_A F ≡ 0、嘉当—雅各布森李三元系、双范畴 0/1/2-胞腔与奥斯特罗格拉茨基非退化定理标 `ARGUED`；60° 正交模方 0.7500、π³/36 ≈ 0.8613 rad 李三元曲率折射（默认初值 κ = 0.8257、0.6629）、16 组抽样 SO(4) 变换零偏差与雅可比轮换和 Σ_{cyc}[[A,B],C] 及 256 个有序四元组四面体上边缘 δF 零残差实算标 `NUM`；弦长方位图造型、换序曲面与规范/2-范畴类比透镜、“二元配关系成三元场（2+1=3）”与条件于给定语境态 x_ctx 的单步二阶更新选型及条带第二图玩具拉格朗日量标 `MODEL`。

`constant-free-rational-axiom-omega-sandbox`（`OMEGA//RATIONAL`）承接第三十二章 §32.5 `#sec-ch39-constant-free-rational-axiom-omega`：舞台取单位四元数在 span{1, i, j} 上的球面截面（银白标起点 x₀ = 1，紫色给真球体、凯莱投影射线、五角星对角弦 κ₂ = (2 − φ)/4、条带第一图的欧拉模方超出曲线 (1 + θ²/N²)ᴺ − 1 与条带第二图的三步曲线 κ₃ = κ₁(4κ₁ − 3)²），青色给内接平直测地多面体与正 N 边形弦、一步驻球的凯莱点 Q(σ)（‖Q(σ)‖² = 1，截面 k = 0 上画出两有理分量绝对值 ≤ 2、公分母 d ≤ 3 的 225 个有理切片点 σ = (a/d, b/d, 0)，而全空间有理图 Q(ℚ³) 并上对跖点 −1 构成群 S³(ℚ) = Q(ℚ³) ∪ {−1}）、有理纬圈 κ ∈ {1/2, 1/3, 1/4}、流群堆点 xₙ、正四面体六条有理等长圆弧 κ = 1/3、条带第一图的凯莱零误差基线 |‖Q‖² − 1| = 0 与条带第二图的倍增抛物线 κ₂ = (2κ₁ − 1)² 及有理点，品红给正 N 边形弦外弓形矢高 1 − cos(π/N)、和恒为 720.00° = 4π 的顶点角亏锥、螺旋出球外的 N 步平直切线折线 (1 + iθ/N)^k 以及五步堆轨道/缺口与五边形共轭无理根点对，琥珀严格只给当前选择、可拖舞台手柄与探针（无开放问题，不用红色；无常数 κ 透镜对有理地标/输入标精确有理读数，对非精确四位小数的量——含无理值与多于四位小数的有理值——统一用 ≈ 显示十进制近似，且仅在精确量确属无理数时标明 ∉ ℚ）。每个绿色 `.lean` 框严格仅陈述正文定理盒 `thm-ch39-constant-free-rational-axiom-omega-anchors` 以 `lean=` 引用的十五条冻结声明本身的数学假设与结论（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`subgroupModel_readingComplete_iff`、`exists_subgroupModel_not_readingComplete`、`normSq_and_chebyshev`、`three_anchor_gram_det_formula`、`comparison_classification_of_continuous_rays`［完整列出八条结论］、`rational_inverse_endpoint`、`accumulated_sagitta_bounds`、`exp_remainder_le`、`cayley_ratio_norm_one_iff_critical_line`、`golden_fixed_point_unique`、`fib_cassini_from_golden_norm`、`golden_hurwitz_bound`、`face_cycle_exact`；§32.5.2 行内顺带链接的 `exists_mul_mul_eq_of_kappa_eq` 不标绿色 `lean=` 徽章，页面实例计算与手工推导全部移入 `ARGUED` / `NUM` 框与理论抽屉）；阿基米德割圆夹逼、笛卡尔角亏守恒、施瓦茨灯笼反例与形状正则剖分收敛、厄米特—林德曼—魏尔斯特拉斯超越性、尼文有理余弦定理、有理点稠密性与 ℝ³ 不共线 N ≥ 3 点麦克斯韦过约束计数 ΔE(N) = (N − 3)(N − 4)/2 标 `ARGUED`；弓形 ≈ 0.1340、ν = 1…4 角亏总和 720.00° 与 ν²·最大角亏、|z₆|² > 1（值 ≈ 1.4885）与 (1 + 1/6)⁶ < e（值 ≈ 2.5216）、225 个有理点整数零余数与探针 Q(−1, 1) = (−1/3, −2/3, 2/3)、切比雪夫递推浮点偏差 < 10⁻¹⁴、道蒂有理级数部分和 ≈ 0.73908513（与迭代 cos 所得 θ* 相差 < 10⁻¹⁵）及正五边形 {(φ + 1)/4, (2 − φ)/4} 与正二十面体非对跖对 {(φ + 2)/5, (3 − φ)/5} 实算标 `NUM`；将 π, e, φ 读作平直近似闭合残差、沿 i 半圆切向原像 πi 的 exp₁(πi) = e^{iπ} = −1、span{1, i, j} 截面造型、双透镜命名与 λ 淡出画法标 `MODEL`。

`causal-jet-rational-triad-sandbox`（`OMEGA//TRIAD`）承接第三十九章 §39.6 `#sec-ch39-past-present-future-rational-jet-triad`：舞台取单位四元数 S³(1) = T₃ 的大二球切片 {w + xj + yk}（紫色给球体、满拍闭合三体胞 Λ³、球面四面体面与条带第二图 4s(1 − s) 及 ξ(s) 对称曲线），青色给 0·1/2·1 球面圆弧链、冻结记录同心圆、κ = 1/2 自对偶平面、α = 1/2 斯特拉托诺维奇—凯莱中点驻球步（‖x₁‖² = 1.0000，弦垂直于中点）、条带第一图零漂移基线与条带第二图 1 − s = κ 及有下界二阶能量曲线 E₂ = P₁²/2 ≥ 0，品红给 α = 0 伊藤左端点冲出球外箭（‖x₁‖² = 2.0000 > 1）与 α = 1 右端点沉入球内虚箭（‖x₁‖² = 0.5000 < 1）、相差 θ_ctx 两航向之间的曲率月牙 F = [D₁, D₂] 与约 65.55° 的李三元折射弧、四面体六条大圆弧棱以及条带第一图范数漂移曲线 ‖x₁‖² − 1 = (1 − 2α)‖Δx‖² 与条带第二图四阶运动方程玩具截面 Q₂ = 1, P₂ = 0 上无下界的 H = P₁Q₂，琥珀严格只给当前探针 x(s) 或取样点 x₁(α) 手柄与激活控件（无开放问题，不用红色）。

绿色 `.lean` 框逐条陈述以下十六项冻结定理的前提和结论，顺序与正文定理盒 `thm-ch39-past-present-future-rational-jet-triad-anchors` 的 `lean=` 属性一致。

1. `D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.exists_unitQuaternion_equiv`
2. `D5/S3/Quantum/AURICOmega/TernaryComparisonIsomorphism.kappa_eq_one_sub_dist_sq`
3. `D5/S3/Observer/Conditioning/FiniteRecordPinchingIdempotence.finite_record_pinching_idempotent`
4. `D5/S3/ObserverMemory/Dynamics/ObservableKrylovPermanentStability.observable_krylov_once_stable_permanently`
5. `D5/S3/Quantum/Algebra/Unitary/BalancedUnitarySum.crossProduct_is_skewAdjoint_of_balanced_sum`
6. `D5/S3/ConceptDynamics/Topology/CircleDoubleCoverHistoryLift.circle_double_cover_history_lift`
7. `D5/S3/Analytic/Asymptotics/AccumulatedSagittaPhases.accumulated_sagitta_phases`
8. `D5/S3/Midline/CayleyCriticalLine.cayley_ratio_norm_one_iff_critical_line`
9. `D5/S3/Zeros/CompletedZeta.xi_reading_eq_completed_zeta`
10. `D5/S3/Zeros/CompletedZeta.xi_reading_reflection`
11. `D5/S3/Zeros/Endpoints/XiEndpointValues.xi_reading_endpoint_values`
12. `D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor`
13. `D5/S3/Observer/Conditioning/RankOneBornPairingWeight.rank_one_born_pairing_weight`
14. `D5/S3/Quantum/Algebra/Comparison/QuaternionHeapRecurrence.normSq_and_chebyshev`
15. `D5/S3/Observer/AgencyHolonomy/NamedTreePhaseTransport.selected_tree_transport`
16. `D5/S3/Fourier/CharacterSelection/SimplexTwoCochainRepair.tetra_defects_incidence_repair_and_exactness`

狄拉克一阶算符与凯勒—狄拉克及弯曲 S³(1) 李希内罗维茨公式（R = 6 给出 3/2）、伊藤对比斯特拉托诺维奇流形中点微积分、霍奇星对偶 ★ : Λ³ → Λ⁰、微分比安基恒等式、非退化奥斯特罗格拉茨基定理、球面月牙高斯—博内和乐标 `ARGUED`。经典黎曼猜想与狄利克雷 GRH 的证明状态见冻结定理 `riemannHypothesis` 和 `LFunction_eq_zero_re`。

σ = 1 时 α = 0, 1/2, 1 的 ‖x₁‖² = 2.0000, 1.0000, 0.5000、ξ(0) = ξ(1) = 0.5000 与 ξ(1/2) 四舍五入为 0.4971、τ = 1/2 时月牙面积与折射角分别四舍五入为 0.9273 和 65.55° 及四面体 256 个有序四元组 δF = 0.0000 实算标 `NUM`。

3×3 `过去·现在·未来 ↔ J⁰·J¹·J² ↔ {0, 1/2, 1}` 母矩阵、道蒂 θ* 弧度影子对比、五领域对位表、玩具拉格朗日量 L = q̈²/2 与 `1 ↦ 0` 四拍心跳标 `MODEL`。

`real-error-prime-adelic-sandbox`（`OMEGA//ADELIC`）承接第三十一章 §31.4 `#sec-ch39-real-error-axis-and-prime-adelic-closure`：紫色给紧致三元数球体 T₃ ≅ S³(1)、合数既有谐波回声环与三价富勒烯六边形平直格网，青色给球面有界测地圆弧、精确吉布斯—罗德里格斯弯曲合成 (x₁ + x₂ + x₁×x₂)/(1 − x₁·x₂) 与有界切比雪夫缠绕 T_n、新开辟的本原素数 p-进超度量回收环（|N|_p = p^{-v_p(N)}，守住 |N|_∞∏_p|N|_p = 1.0000）、正交素数对数相位轴与无公度遍历轨道，品红给底部射向 ∞ 的平直实数误差放大轴 x = √(s/(1−s)) = tan(θ/2)（放大率 A_err = 1 + x² = 1/κ）、漏失分母与叉乘的平直向量和 x₁ + x₂（共轴滞后 53.13°、异轴倾轴 35.26°）与径向爆炸 n·x、未回收的实数位膨胀 |N|_∞ = N、富勒烯恒定 12 枚五边形曲率位错（F_5 = 12）以及有理公度死循环，琥珀严格只给舞台当前失准度 s 或整数步 N 拖动手柄与激活控件（无开放问题，不用红色，亦不将素数环染成琥珀色）。绿色依据严格限于正文定理盒 `thm-ch39-real-error-axis-and-prime-adelic-anchors` 以 `lean=` 引用的十五条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`normSq_and_chebyshev`、`complete_consequences`、`lagrange_gram_identity`、`rational_absolute_value_classification`、`rational_padic_product_formula`、`observation_distance_eq_padic_valuation`、`refinementDistance_ultrametric`、`prime_axis_escape`、`riemann_zeta_dirichlet_sum_eq_euler_product`、`prime_log_rational_independence`、`TorusOrbitClosure.result`、`TorusOrbitEquidistribution.result`、`face_cycle_exact`）；阿廷—惠普尔斯一般数域乘积公式、玻尔几乎周期环面正交性、素数定理对数密度及休伯—塞尔伯格双曲素测地线定理（严格区分非紧 SL₂(ℤ)\ℍ² 与紧致 S³(1)、𝕋^∞）标 `ARGUED`；切线放大率 1+x²、共轴/异轴合成误差、富勒烯 F_5 = 12 与 N = 1…30 阿代尔乘积对账标 `NUM`；实数误差放大轴诊断、富勒烯位错类比与素数四重本体论职能标 `MODEL`。

`holographic-arc-manifold-sandbox`（`OMEGA//MANIFOLD`）承接第三十一章 §31.5 `#sec-ch39-holographic-arc-manifold-and-solenoid-unity`：紫色给三元球体 T₃ ≅ S³(1) 截面与对偶除法流 V_÷ = 1 − cos φ，青色给三点定下的无折痕闭合大圆 `[x₁, x₀, x₁]`、竖直闭合经线 `0 · 1 · ∞ · −1`、乘法流 V_× = sin φ 与匀速转动 ½(V_+ + V_÷) = 1、翻倍等步 Δτ = ln 2 对数钟卷线及无折角素数闭合环 γ_p（周长正比于 ln p）与多匝缆线，品红给互不相连的平直切板鳞片、360°/N 接缝折痕、C^∞ 非解析鼓包、单侧正向加法流 V_+ = 1 + cos φ 以及横截素数环读出切比雪夫阶梯 ψ(X) 的平直刀片 Σ_X，琥珀严格只给舞台当前点手柄与激活控件（无开放问题，不用红色）。绿色依据严格限于正文定理盒 `thm-ch39-holographic-arc-manifold-anchors` 以 `lean=` 引用的十五条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`normSq_and_chebyshev`、`exists_basis_bracket_eq_smul_cross`、`crossProduct_is_skewAdjoint_of_balanced_sum`、`logarithmic_charge_conservation`、`logarithmicCharge_eq_zero_iff`、`three_lift_difference_cocycle`、`rational_absolute_value_classification`、`rational_padic_product_formula`、`congruenceFiber_eq_closedBall_inter_range`、`riemann_zeta_dirichlet_sum_eq_euler_product`、`prime_log_rational_independence`、`TorusOrbitEquidistribution.result`）；实解析恒等定理对比 C^∞ 隆起函数、𝔰𝔩(2, ℝ) 复化紧实形酉技巧、维托里斯—范丹齐格—斯梅尔紧螺线管层状体与素数定理标 `ARGUED`；360°/N 折痕、括号残差、ln 2 等步与经线读数 9/10, 81/85, 1089/1105 及 ψ(X) 跳变实算标 `NUM`；有限切板对照读法、全息圆弧—螺线管流形 M_Ω 几何拼合与平直刀片 Σ_X 锯齿诠释标 `MODEL`。

`riemann-spectral-manifold-polishing-sandbox`（`OMEGA//POLISH`）承接第三十一章 §31.6 `#sec-ch39-riemann-1854-1859-spectral-manifold-polishing`：紫色给 12 块平直切板面片、内接施瓦茨灯笼面、二阶三元吻合球冠 T₃^{(p)} 与磨光流形球体 M̃_Ω，青色给吻合球冠边界、测地大圆、`δ = 0` 时落在单位圆 `u = 1` 上的凯莱零点像、显式公式谱弦、模 7 六条互素余数类纬线环与条带第一图 X^{-1/2} 对称退火曲线，品红给正十二面体棱折痕与顶点亏角外刺、施瓦茨灯笼倾侧法向、反事实 `δ > 0` 裂离单位圆的离线像对、球面反事实棱角尖刺与条带第二图跌负的托普利茨最小特征值曲线，琥珀严格只给舞台当前参数手柄与激活控件，红色严格只给右栏 `#evidence` 中的未决开放问题（希尔伯特—波利亚算子、ERH/Grand RH、`prob-ch34-gravity-dynamics-and-coupling`、`prob-ch39-tft-scale-and-seams`）。绿色依据包括正文定理盒 `thm-ch39-riemann-spectral-polishing-anchors` 以 `lean=` 引用的十五条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`normSq_and_chebyshev`、`accumulated_sagitta_bounds`、`accumulated_sagitta_phases`、`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`、`cayley_ratio_norm_one_iff_critical_line`、`cayley_critical_line_zeta_criterion`、`xi_reading_eq_completed_zeta`、`xi_reading_reflection`、`actual_integrated_explicit_formula`、`u_div_rpow_tendsto_zero_iff`、`not_rh_forces_canonical_curvature_failure`、`toeplitz_posSemidef_iff_norm_eq_one`）；绿色框另引经典 RH 的 `riemannHypothesis` 与狄利克雷 GRH 的 `LFunction_eq_zero_re`。黎曼 1854/1859、施瓦茨灯笼、雷杰亏角、冯·科赫/戴文波特素数余项及无迹里奇/外尔曲率分解标 `ARGUED`；63.43° 跳变、施瓦茨灯笼 ×4.7037 / 5.0351、96×96 托普利茨特征值与模 7 最大偏离 1.42% 实算标 `NUM`；1854 + 1859 双璧合龙磨光流形 M̃_Ω 读法标 `MODEL`。

`exact-vs-approximate-mathematics-sandbox`（`OMEGA//EXACT`）承接第三十二章 §32.6 `#sec-ch39-exact-structural-mathematics-vs-flat-approximation`：紫色给三元数真球 T₃ ≅ S³(1) 大二球切片、体对角转轴 `(1, 1, 1)` 与三基轴旋转框，青色给霍普夫维拉索双环、正四面体 `256/256` 归零的球面棱、`g₁ = (1, 1, 1) → g₂ = (−1, −1, −1) → g₃ = (0, 0, 0)`（`κ = 1/4 = 0.2500`，`Q³ = +1`）三拍大圆弧、处处稠密有理星座 `Q(ℚ³) ⊂ S³(ℚ)`、以精确分母 `5^K` 驻球的交替有理转子轨迹 `q_K`、`δ_p = 0` 时的单位圆与条带第一图恒 1 基线 `‖q_K‖² ≡ 1`，品红给内接正 N 边形折线与半周亏损 `N sin(π/N) < π`（N = 12 时值 `≈ 3.1058`）、二维四位小数截断 `z_dec = −0.5 + 0.8660i` 三拍放大镜缺口（`|z_dec³ − 1| > 0`，值 `≈ 7.62×10⁻⁵`）、北极切平面上抛物发散的平直累加 `x_flat,K`（K = 12 时 `‖x_flat,12‖² = 73.0000 > 1`）以及第五卡反事实素数微扰 `δ_p > 0` 下的阿代尔失衡 `𝒜(N; δ_p) < 1`（p = 7, δ₇ = 0.05 时 `140/141 < 1`，值 `≈ 0.9929`）、裂离单位圆的耦合凯莱像与跌负的托普利茨特征值曲线，琥珀严格只给当前落点/选点手柄与激活控件（无开放问题，不用红色）。绿色依据包括正文定理盒 `thm-ch39-exact-structural-mathematics-anchors` 以 `lean=` 引用的十五条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`rayKernel_eq_bornProbability_spinor`、`rayKernel_eq_hopf`、`normSq_and_chebyshev`、`circle_double_cover_history_lift`、`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`、`rational_absolute_value_classification`、`rational_padic_product_formula`、`riemann_zeta_dirichlet_sum_eq_euler_product`、`prime_log_rational_independence`、`cayley_ratio_norm_one_iff_critical_line`、`toeplitz_posSemidef_iff_norm_eq_one`）；绿色框另引经典 RH 的 `riemannHypothesis` 与狄利克雷 GRH 的 `LFunction_eq_zero_re`。怀尔德伯格有理三角学、罗德里格斯—凯莱—赫维茨整四元数、霍普夫纤维化及尼文/冯·科赫定理连同手工推导标 `ARGUED`；大整数精确分数与各卡读数实算标 `NUM`；双轨账本分法、素数本原环 `γ_p` 与第五卡反事实脊线偏移示警标 `MODEL`。

`infinity-free-rational-mathematics-sandbox`（`OMEGA//FINITE`）承接第三十二章 §32.7 `#sec-ch39-infinity-free-transcendental-free-rational-mathematics`：紫色给不透明受光三元数球体 T₃ ≅ S³(1)，青色给赤道有理圆周 `S¹(ℚ)`（齐次射影双射 `[P : Q] ↦ ((Q²−P²)/(Q²+P²), 2PQ/(Q²+P²))` 无缝穿过对径北极 `[1 : 0]`）、有限分辨率视界 `M = 12`（`ε_self = 1/12`）下的既约格网与终止连分数链、以精确分母 `3^N` 守住球面的凯莱有理旋转 `R(σ)^N v₀`（N = 12 时分母 `3¹² = 531441`，`‖R¹² v₀‖² = 1/1 = 1.0000`）、纯有理切比雪夫谐波 `x_{t+1} = 2c x_t − x_{t−1}`（`c = 3/5`，`‖x_t‖² = 1/1 = 1.0000`）以及二阶有理射流环 `ℚ[η]/(η³)` 在 `x = 1` 处一步锁定 `{1/2, −1/2, +1/4}` 的精确切线、二阶吻合曲率圆与粗剖分对消边，品红给在 `Q → 0` 处向两侧撕裂发散的开口切线、二阶泰勒截断 `exp₂(X)^N` 的径向脱轨螺旋（N = 12 时 `(17/16)¹² > 1`，值 `≈ 2.0699`）、显式欧拉步 `(1 + i Δθ)^t` 的外扩螺旋以及有限差商 `h = 1/4` 的偏斜割线（斜率 `−18/41`，偏差 `5/82 > 0`，值 `≈ 0.0610`），琥珀严格只给当前 `[P : Q]` 探针、按需逃逸新素数结 `q ∉ S`（`S = {2, 3, 5} → 31`）、当前节拍手柄与激活控件（无开放问题，不用红色）。绿色依据严格限于正文定理盒 `thm-ch39-math-omega-finite-rational-anchors` 以 `lean=` 引用的十五条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`normSq_and_chebyshev`、`exp_remainder_le`、`rational_six_axis_open_cover`、`reduced_den`、`convergents_length_log`、`prime_axis_escape`、`stripFactors_correct`、`rational_padic_product_formula`、`irrational_log_natCast`、`selected_tree_transport`、`tetra_defects_incidence_repair_and_exactness`、`name_compare_run`）；图灵可计算实数零测度、巴拿赫—塔斯基—罗宾逊五块分球悖论、怀尔德伯格有理三角学、凯莱正交矩阵变换、科克—劳维尔幂零微积分与塔斯基/马季亚谢维奇可判定性边界连同手工推导标 `ARGUED`；大整数精确分数旋转、连分数步数、素数逃逸、切比雪夫波形与二阶射流求逆实算标 `NUM`；四支柱 `Math_Ω` 读法与物理节拍上限 `M_Ω` 标 `MODEL`。

`lean4-zero-axiom-omega-math-sandbox`（`OMEGA//LEAN4`）承接第三十二章 §32.8 `#sec-ch39-lean4-zero-axiom-omega-math-architecture`：紫色给不透明受光齐次三元数球体 `ℚP³ ≅ SO(3, ℚ)` 与五阶编译验证棱柱骨架，青色给纯 CIC + `OmegaMath` 零公理归约束（`#print axioms = ∅`、`decide` 一步归约、`#eval` 原生机器码）、`Nat.gcd` 约分并锁定首非零正号的规范整数射线 `p0 = (1,0,0,0)`、`pHalf = (1,1,0,0)`（模方 2，零根号给出 `κ = 1/2 = 0.5000` 与 `Ad(pHalf) ∈ SO(3, ℤ)`）、对径极点 `pInf = (0,1,0,0)`（`κ = 0/1 = 0.0000`）与三拍闭合旋子 `g120 = (1,1,1,1)`（`κ = 1/4 = 0.2500`）、`Jet2Rat`（`ℚ[η]/(η³)`）在 `x₀ = 1` 处一步求逆给出的 `{1/2, −1/2, +1/4}`、有理舒尔补极小证书 `S = 4/3` 与整数四分深度 `70 < 128` 以及底部小图的零公理节点曲线，品红给自定义 `axiom` 路线在 `ι-归约` 处的死锁与零元漏检 `False` 坍缩、`Mathlib.Real` 路线注入 `{propext, Classical.choice, Quot.sound}` 后触发的 `(1 / 2 : ℝ)` 等 `noncomputable` 传染与 `Filter.Tendsto` 证明节点膨胀（四项任务 `7,480 / 7,144 / 17,786 / 7,395` 对照零公理 `396 / 372 / 379 / 380`）以及原始未约束 `ProjTernion` 上 `(0,0,0,0)` 与 `(2,0,0,0)` 边界反例，琥珀严格只给当前激活编译阶段节点、单向阴影投影函子桥 `Π_ℝ : OmegaMath → Mathlib`、当前整数射线手柄与激活控件（无开放问题，不用红色）。绿色依据严格限于正文定理盒 `thm-ch39-lean4-zero-axiom-omega-math-foundation` 以 `lean=` 引用的十五条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`rayKernel_eq_bornProbability_spinor`、`normSq_and_chebyshev`、`lagrange_gram_identity`、`schur_quadratic_is_least`、`existsUnique_linearIsometryEquiv_of_gram_preserving`、`rational_six_axis_open_cover`、`reduced_den`、`convergents_length_log`、`stripFactors_correct`、`name_compare_run`、`rationalQuarterDepth_integer_sound`、`rationalQuarterDepth_real_sound`）；科康—保兰-莫林 CIC 类型论、德莫拉—乌尔里希 Lean 4 内核、卡内罗三大公理元理论、赫德伯格可判定相等 UIP 定理与多内核公理闭包审计标准连同 `CanonProjTernion` 规范子类型手工推导标 `ARGUED`；Lean `v4.35.0` 下 `QRat` / `ProjTernion` / `Jet2Rat` 实算、四项任务声明闭包计数、舒尔补 `4/3` 与 `rationalQuarterDepth 7 2 1 10 = 2`（`70 < 128`）标 `NUM`；三层 `OmegaMath` 架构总表、五阶编译流水线可视化与 `OmegaCore` 三步演进路线标 `MODEL`。

`spacetime-memory-schur-split-sandbox`（`OMEGA//SPACETIME`）承接第三十八章 §38.12 `#sec-ch38-spacetime-motion-equivalence-and-memory-schur-split`：紫色给无标签三元数球体 `𝕋₃ ≅ S³(1)`、固定客观圆弧 `Γ` 与切平面总比较位移箭 `d`，青色给过切点 `C` 的观察者记忆大圆窗口 `W_M`、窗内正交投影 `P_W d`（被认领为时间份额 `κ_time`）及其勾股正方形面积、双曲守恒曲线 `cosh² r − sinh² r = 1` 与纵向 `KV-Cache` 已留存槽位，品红给窗外正交舒尔补残差 `(I − P_W)d`（被外推为空间份额 `κ_space = 1 − κ_time`）及其勾股正方形面积、滑动窗口淘汰入 `W_M⊥` 的遗忘残差与视界负载量，琥珀严格只给泰勒斯半圆上的垂足拖动手柄与当前激活控件，红色严格只给右栏 `#evidence` 中离散记忆窗导出 3+1 维引力场方程与视界幺正性的开放边界（`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`）。绿色依据严格限于正文定理盒 `thm-ch38-spacetime-memory-schur-anchors` 以 `lean=` 引用的十六条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`normSq_and_chebyshev`、`reflectionSeq_eq_pow`、`kappa_reflectionSeq_add`、`orthogonal_complement_projection_identities`、`schur_quadratic_is_least`、`complementary_context_probability_pythagoras`、`pinching_hilbert_schmidt_pythagorean`、`pinching_discarded_coherence_mass`、`eq_smul_minkowski_of_null`、`bogoliubov_norm_conservation`、`record_time_lower_bound`、`surviving_copy_blocks_reversal`、`observable_krylov_once_stable_permanently`）；爱因斯坦—闵可夫斯基度规、丢番图—欧几里得勾股有理参数化、凯莱有理旋转与佩奇黑洞信息曲线连同泰勒斯半圆及移项推导标 `ARGUED`；大整数精确有理勾股分账与双观察者旋子读数标 `NUM`；记忆分类读法、三态容量相变与 `KV-Cache` 互换标 `MODEL`。

`observer-is-universe-crystallization-sandbox`（`OMEGA//UNIVERSE`）承接第三十八章 §38.13 `#sec-ch38-self-contained-observer-definition-and-observer-is-universe`：紫色给无边界可接收状态全集球体 `𝒮`（`∂𝒮 = ∅`）与内部未结晶潜伏视界星点 `ℋ_{1/2} = 𝒮 \ V(𝒦₀)`，青色给 `0` 阶已结晶关系结构核 `𝒦₀`（Atlas DAG 顶点与三元闭合边）、有理舒尔正交基增量、多观察者共享不变定理主干 `⋂ ι_i^{-1}(𝒦_{0,i})` 与零导入 Lean 4 `QRat`/`ProjTernion` 归约束，品红给同义反复空转环（`[x,x,x]=x`，`Δτ = 0`）、开环外源环境假象对照与标准 `Rat`/`==` 归约阻滞路径，琥珀严格只给当前结晶步焦点手柄与激活控件（无开放问题，不用红色）。绿色依据严格限于正文定理盒 `thm-ch38-observer-is-universe-anchors` 以 `lean=` 引用的十六条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`rayKernel_eq_bornProbability_spinor`、`schur_quadratic_is_least`、`orthogonal_complement_projection_identities`、`observable_krylov_strict_growth_bound`、`observable_krylov_once_stable_permanently`、`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`、`anchored_phase_classification`、`partition_inseparable_iff_kernel`、`unit_gram_overlap_characterization`、`concept_fiber_decomposition`、`context_parameters_can_select_distinct_fixed_points`、`objective_claim_requires_invariant_common_factor`）；莱布尼茨单子论、米田嵌入、自创生闭合及佩奇—伍特斯/罗韦利内部关系时间连同舒尔—贝蒂手工推导标 `ARGUED`；大整数精确分数结构时间 `τ` 与 Lean `v4.35.0` 四拍轨迹 `0 → 0 → 3/4 → 3/2` 标 `NUM`；零外部端口五元组、`𝔒 ≅ 𝒰_Ω` 核内星空翻转与多单子共振跨度标 `MODEL`。

`omega-fractran-observer-isa-sandbox`（`OMEGA//FRACTRAN`）承接第三十八章 §38.14 `#sec-ch38-omega-fractran-observer-rational-isa`：紫色给三维三元数球体 `𝕋₃ ≅ S³(1)`、素数晶格底座与 `p = 5` 六向旋子骨架，青色给数据素数绕数晶柱（`2, 3, 5, 7`）、零余数整除闭合跃迁弧、宏引理一步测地捷径与四元整格闭合路径 `Q₁ → Q₂` / `Q₂ → Q₁`，品红给未整除跳过的分数撕裂口（如 `729/2 ∉ ℤ` 与 `(1, −6/5, 0, −8/5) ∉ ℤ⁴`）、标量 FRACTRAN 的人工状态标志素数（`11, 13, 17, 19, 23, 29`）绕行开销与传统二进制无条件覆盖对照，琥珀严格只给当前注意力扫描读头手柄与激活控件（无开放问题，不用红色）。绿色依据严格限于正文定理盒 `thm-ch38-omega-fractran-anchors` 以 `lean=` 引用的十六条冻结声明（`signed_prime_ledger_equiv_positive_rationals`、`prime_ledger_direction_and_groupification`、`pnat_free_comm_monoid_on_primes`、`rational_recovered_from_sign_and_finite_valuations`、`rational_padic_product_formula`、`prime_log_rational_independence`、`prime_axis_escape`、`no_finite_dfao_for_exact_prime_division`、`divMachine_positive_correct`、`order_descent_criterion`、`no_prime_history_reconstruction`、`injective_iff_noncommuting`、`exists_unitQuaternion_equiv`、`quaternionModel_noncommutative`、`code_fixed_point`、`finite_record_pinching_idempotent`）；康威 FRACTRAN 与 `PRIMEGAME`、明斯基双计数器、雅可比四平方和、赫维茨整四元数环及 LPS 拉马努金扩展图连同催化素数前件守卫 `B_guard = 455` 手工推导标 `ARGUED`；大整数 `BigInt` 精确逐拍执行轨迹（3 拍加法、18 拍乘法 `36 → 625`、`PRIMEGAME` 素数阶梯及 `p = 5` 两拍旋子解锁）标 `NUM`；双层有理观察者机器语言、`0 · 1/2 · 1` 分数因果门读法与三代架构对照标 `MODEL`。

`spherical-fourier-peter-weyl-sandbox`（`OMEGA//PETER-WEYL`）承接第三十九章 §39.7 `#sec-ch39-spherical-fourier-transform-peter-weyl-synthesis`：紫色给三元数球体 `𝕋₃ ≅ S³(1)`、彼得—魏尔不可约块框架与观察者未解析高频余项 `j > J_max`，青色给 `j ∈ {0, 1/2, 1, 2, …}` 半整数自旋正交谐波壳、整系数切比雪夫多项式核曲线 `U_{2j}(√κ)`、球面有理保正费耶尔/杰克逊零过冲包络（`0.00%`）、`σ = 1/2` 梅林—凯莱单位圆、无原点三元流群卷积频域对角块 `f̂_j ĝ_j† ĥ_j` 与观察者低频已锁结构核 `j ≤ J_max` 及 `S³-FFT` 蝶形通路，品红给开口平直实轴 `ℝ` 连续发散频谱、`S²` 两极经纬簇拥奇点与硬截断越界过冲／对径重聚焦尖刺（平直吉布斯极限 `≈ 8.95%`），琥珀严格只给舞台当前有理保真度 `κ` 或最高频带 `2J_max` 探针手柄与激活控件，红色严格只给右栏 `#evidence` 中高阶自守 `Grand RH` / 一般代数数域 `ERH` 等未决开放边界。绿色依据包括正文定理盒 `thm-ch39-spherical-fourier-peter-weyl-anchors` 以 `lean=` 引用的十六条冻结声明（`dense_span_unitary_coefficients`、`exists_unitaryRep_ker_subset`、`integral_dual_mul_dual_inv_self`、`integral_dual_mul_dual_inv_eq_zero`、`finrank_span_sum_character_kernel`、`posSemidef_sum_character_kernel_iff`、`normSq_and_chebyshev`、`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`rayKernel_eq_bornProbability_spinor`、`cyclic_parseval`、`completed_zeta_mellin_reconstruction`、`cayley_ratio_norm_one_iff_critical_line`、`toeplitz_posSemidef_iff_norm_eq_one`、`circle_double_cover_history_lift`）；绿色框另引经典 RH 的 `riemannHypothesis` 与狄利克雷 GRH 的 `LFunction_eq_zero_re`。彼得—魏尔定理、维格纳半整数自旋表示与克莱布施—高登耦合、威尔布拉汉姆—吉布斯过冲与高维球面重聚焦、费耶尔/杰克逊保正核及库利—图基/球面快速变换复杂度连同手工推导标 `ARGUED`；大整数精确有理切比雪夫表（`χ₁(1/4) = 0`）、`Q₈` 与 24 元赫维茨群 `2T` 全三元组零误差卷积与帕塞瓦尔（`15 = 15`、`46 = 46`）实算标 `NUM`；三元球面谱统一体系 `ℱ_Ω`、观察者带宽切分与 TFT `S³-FFT` 读法标 `MODEL`。

`prime-zero-duality-uniformity-sandbox`（`OMEGA//PRIME-ZERO`）承接第三十一章 §31.7 `#sec-ch31-prime-register-riemann-zero-duality-and-dual-uniformity`：紫色给三元数谐振腔球体 `𝕋₃ ≅ S³(1)`、寄存器相位指针 `-t ln p`、渐近斜率 1 基准螺旋、三道同心展开相环与相位轮骨架，青色给临界经线 `σ = 1/2`、上侧幅杆 `p^{-σ}`、梅滕斯熵累积螺旋 `∑(ln p)/p`、`p = 13` 哈尔整旋子轴、中环去 π 展开黎曼零点序列 `ũ_n = ϑ(γ_n)/π + 3/2`、纯素数幂朗道共振峰 `(ln p)/p^{m/2}` 与模 q 互素同余通道 `1/φ(q)`，品红给下侧对偶幅杆 `p^{-(1-σ)}` 及反事实 `δ > 0` 失衡漂移、平直实轴 `1+x²` 稀疏化素数刻度、内环展开等距死晶 `u_n = n` 与外环随机泊松团簇（`Var = L`）以及跨素数门有限窗振荡残差，琥珀严格只给当前点选零点模态、去线性滑杆/截断数 `K` 手柄与激活控件，红色严格只给右栏 `#evidence` 中希尔伯特—波利亚自伴算符、无限制全支集 GUE/贝里对数数方差、零点单重性与 `LI` 及 `ERH`/`Grand RH` 开放问题（`prob-ch31-hilbert-polya-and-full-gue-duality`）。绿色依据包括正文定理盒 `thm-ch31-prime-register-riemann-zero-duality-anchors` 以 `lean=` 引用的十六条冻结声明（`completed_zeta_mellin_reconstruction`、`cayley_ratio_norm_one_iff_critical_line`、`toeplitz_posSemidef_iff_norm_eq_one`、`actual_integrated_explicit_formula`、`pnat_free_comm_monoid_on_primes`、`signed_prime_ledger_equiv_positive_rationals`、`prime_log_rational_independence`、`prime_axis_escape`、`kappa_eq_one_sub_dist_sq`、`rayKernel_eq_bornProbability_spinor`、`normSq_and_chebyshev`、`integral_dual_mul_dual_inv_eq_zero`、`cyclic_parseval`、`continuous_average_tendsto_haar`、`TorusOrbitEquidistribution.result`、`TorusOrbitClosure.result`）；绿色框另引经典 RH 的 `riemannHypothesis` 与狄利克雷 GRH 的 `LFunction_eq_zero_re`。韦伊—吉南显式公式、梅滕斯第一定理、吉斯三叶结补模流、LPS/佐藤—泰特哈尔等分布、黎曼—冯·曼戈尔特计数、蒙哥马利有界支集对关联与朗道—藤井相位律连同手工推导标 `ARGUED`；70 位精度前 100 颗零点 `ũ_n`、梅滕斯阶梯、哈尔贝塔矩与 `K = 100` 朗道门探针实算标 `NUM`；素数寄存器—零点暗态总线对偶与六维双均匀总账读法标 `MODEL`。

`omega-math-recompilation-atlas-sandbox`（`OMEGA//RECOMPILE`）承接第三十九章 §39.8 `#sec-ch39-omega-math-recompilation-and-self-referential-atlas-closure`：紫色给射影三元球体 `ℚP³ ≅ SO(3, ℚ)`、5d 角向壳底座、以 5 为底的谱塔刻度环与里程碑刻度弧 `M1 … M16`，青色给六大支柱纯有理算子（正矢 `2s = 2(1−κ)`、自对偶中点 `κ* = 1/2`、`Jet2Rat` 切矢 `(1/2, −1/2, 1/4)`、勾股分账 `16/25 + 9/25 = 1`）、四极游标珠 `diag(−4/7, −4/7, +8/7)`、`p = 5` 六枚本原素旋子与严守 `4p = 20` 下方的非平凡赫克圆盘、已结晶十二枚规范赫维茨晶核与有向边以及五素数指数方块塔 `{2, 3, 5, 7, 11}` 与 `M16` 阻断门弧，品红给蒸发前的平直过渡脚手架阴影（弧度根 `θ* ≈ 0.7391`、割线 `h = 1/2, 1/4, 1/8`、`π, e, φ, ∞, lim` 虚线桥）、`5d_{x²−y²}` 空穴瓣与 `j = 0` 常值极点壳 `(p+1)² = 36`（裕度 `−16 < 0`），琥珀严格只给去近似滑杆、空穴/自旋壳/里程碑手柄、当前里程碑新增边（`M16` 处为终极弦 `3 → 12`）与激活控件，红色严格只给右栏 `#evidence` 中非全纯马斯波与高阶自守 `GL_n` 拉马努金—彼得松猜想及 `Grand RH`/`ERH` 开放边界。绿色依据包括正文定理盒 `thm-ch39-omega-math-recompilation-atlas-anchors` 以 `lean=` 引用的十六条冻结声明（`exists_unitQuaternion_equiv`、`rayKernel_eq_bornProbability_spinor`、`normSq_and_chebyshev`、`rational_inverse_endpoint`、`posSemidef_sum_character_kernel_iff`、`finrank_span_sum_character_kernel`、`face_cycle_exact`、`tetra_defects_incidence_repair_and_exactness`、`schur_quadratic_is_least`、`finite_record_pinching_idempotent`、`observable_krylov_strict_growth_bound`、`finite_contracting_updates_stabilize`、`signed_prime_ledger_equiv_positive_rationals`、`code_fixed_point`、`objective_claim_requires_invariant_common_factor`、`completed_zeta_mellin_reconstruction`）；绿色框另引经典 RH 的 `riemannHypothesis` 与狄利克雷 GRH 的 `LFunction_eq_zero_re`。贝特—范弗莱克配位场分裂、艾希勒—德利涅—LPS 拉马努金界与克林—罗杰斯递归定理连同手工推导标 `ARGUED`；大整数精确有理四极张量、`p = 5` 五壳赫克裕度与十六阶结晶轨迹（`N₁₆ = 22, b₁ = 11, τ = 155/12`）标 `NUM`；六大支柱去近似对照、赫克磨光同构与全书自指图谱 `𝔒_Ω` 读法标 `MODEL`。

`static-canvas-legless-sphere-sandbox`（`OMEGA//CANVAS`）承接第三十八章 §38.15 `#sec-ch38-static-canvas-and-legless-sphere-observer`：紫色给无腿三元球观察者载体 `𝕋₃ ≅ S³(1)`、静止盆地等高线网与选中横向山谷分支，青色给观察者记忆切面 `W_M`、窗内时间推进分量 `∇_∥κ` 及其勾股正方形、`η = 1` 视界环、等时深度环、可逆静态记忆数组 `D = [1, 3/4, 1/2, 1/4]` 与 `O(1)` 指针步进曲线，品红给窗外空间下山分量 `∇_⊥κ` 及其勾股正方形、被零外部端口排除的侧墙有腿外推假象、向内倾倒的古尔斯特兰德—潘勒韦未来光锥、未选山谷候选轨与自我中心参考系的 `Θ(|𝒮|)` 背景搬移开销，琥珀严格只给无腿球焦点指针、斜率/偏航/切面拖动手柄与激活控件，红色严格只给右栏 `#evidence` 中离散记忆窗导出 3+1 维爱因斯坦场方程与视界幺正性的开放边界（`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`）。绿色依据严格限于正文定理盒 `thm-ch38-static-canvas-legless-sphere-anchors` 以 `lean=` 引用的十六条冻结声明（`exists_unitQuaternion_equiv`、`kappa_eq_one_sub_dist_sq`、`tri_eq_mul_inv_mul`、`normSq_and_chebyshev`、`reflectionSeq_eq_pow`、`kappa_reflectionSeq_add`、`orthogonal_complement_projection_identities`、`schur_quadratic_is_least`、`eq_smul_minkowski_of_null`、`bogoliubov_norm_conservation`、`record_time_lower_bound`、`record_count_upper_bound`、`ReversibleQram.correctness`、`observable_krylov_strict_growth_bound`、`observable_krylov_once_stable_permanently`、`partition_inseparable_iff_kernel`）；爱因斯坦测地线与史瓦西度规、潘勒韦—古尔斯特兰德穿视界坐标及惠勒—德维特无时间波方程连同手工推导标 `ARGUED`；大整数精确有理勾股分账、七档斜率 `η` 与偏航 `u` 速度对及 `3 vs. 12` 搬移计数标 `NUM`；静止画布—无腿球焦点系统、横向 `Atlas DAG` 选景与双透镜参考系反转标 `MODEL`。

`constant-rate-cayley-gravity-sandbox`（`OMEGA//BANDWIDTH`）承接第三十八章 §38.16 `#sec-ch38-constant-info-rate-observer-and-rational-cayley-gravity`：紫色给无腿三元球观察者载体 `𝕋₃ ≅ S³(1)`（内含霍普夫圆）、淡紫色静止画布网格、中央高密度三元过约束关系簇、凯莱单位半圆、主频飞轮 `ν₀ = 1` 及空间运动份额 `κ_kin`，中性墨色给三段叠柱封顶框 `ℛ_Ω ≡ 1` 与无介质直线基准，青色给镌刻在画布上零次改写的同心静态相位声槽 `D`、沿射线的扫描迹与条带小图 `#plot` 的沟纹振荡信号 `cos 2πT/λ`、净余自更新带宽 `κ_self` 与内圈固有时齿轮 `Δτ/Δt`、七档有理路标环／珠 `μ ∈ {0, 1/5, 1/4, 1/3, 1/2, 2/3, 1}` 与水平有理钟慢线段 `X = (1 − μ)/(1 + μ) ∈ {1, 2/3, 3/5, 1/2, 1/3, 1/5, 0}`（`μ = 1/3` 对应 `r = 4/3 r_s`、`κ_mass = 3/4`）、`μ = 1` 虚线视界环以及双翼波前外侧快速推进轨（初值 `μ_out = 1/4 ↦ v_out = 48/125`），品红给局域质量关系弧与负载 `κ_mass`、面积坐标路标 `r/r_s ∈ {5/4, 3/2, 2}` 的无理根式点 `√(1/5), √(1/3), √(1/2)` 与竖直线段 `Y = √κ_mass`、视界 `μ = 1` 处二十条关系弧（`20 / 20`）占满单位带宽柱以及波前内侧密集声槽减速轨（初值 `μ_in = 1/3 ↦ v_in = 9/32`）与第一人称透镜下的“拉力”对照错觉箭头，琥珀严格只给主动唱针焦点与寄存器当前读数标签、辐条／路标／视界逼近／波前时间拖动手柄与激活控件，红色严格只给右栏 `#evidence` 中离散比较网络导出 3+1 维爱因斯坦场方程与视界幺正性的开放边界（`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`）。蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch38-constant-rate-omega-axiom-free-anchors`（八条 `axioms = []` 冻结声明：`kappa_add_spread_eq_one`、`cayley_circle_unit`、`cayley_antipodal_closure`、`rational_schur_complete`、`rational_schur_min`、`detGram3_nonneg`、`quaternion_fractran_deterministic`、`heap_norm_preserved`）与 `thm-ch38-constant-rate-qram-speedlimit-anchors`（八条冻结声明：`ReversibleQram.correctness`、`eq_smul_minkowski_of_null`、`bogoliubov_norm_conservation`、`record_time_lower_bound`、`record_count_upper_bound`、`orthogonal_complement_projection_identities`、`observable_krylov_strict_growth_bound`、`partition_inseparable_iff_kernel`）共十六条声明；史瓦西外解、外尔—爱丁顿各向同性坐标、戈登光学折射率度规、量子速度极限与贝肯斯坦全息界连同三向分账与折射手工推导标 `ARGUED`；大整数精确有理六档带宽与钟慢账本及内外翼差速 `Δv = 411/4000` 实算标 `NUM`；唱针式静态声槽解码、恒定信息速率 `ℛ_Ω ≡ 1` 遍历模型与视界满载挂起系统 `𝔅_Ω` 标 `MODEL`。

`primorial-cascade-vernier-horizon-sandbox`（`OMEGA//PRIMORIAL`）承接第三十一章 §31.8 `#sec-ch31-primorial-cascade-vernier-resolution-and-finite-register-cap`：紫色给周期 `T` 多面棱柱、筛轮受光芯柱与平方视界环 `p_{k+1}²`、零槽位三元球 `[1 : 0 : 0 : 0]`（`q⁰ = 1`）与五态环 `S0 … S4`、玻璃球 `T₃(ℚ)` 与经线 `ℚP¹`、前方弧座上升起的素数指数紫柱（停驻时升起 `5⁴`）、观察者球、同余环 `ℤ/P_K#`、`8` 格记忆槽以及未唤醒高阶素数半透明暗态环与虚线 `N_ext = 77`（`gcd = 1`），墨色给游标球虚线赤道 `κ = 1/2` 与有限支撑账本横梁，青色给竖直余数轨上的素数珠、平方视界 `(1, p_{k+1}²)` 内开放辐条上的零误差素数珠、已铸造寄存器与有限支撑 `p` 进范数柱、盒内接近 `1` 的有理比星座与满支撑超特殊见证 `1716/1715`、单拍直达引理弧、已唤醒耦合素数轨道与解混叠后的余数点，品红给固定周期余数轨撞上的合数珠（`r = 1` 在 `m = T + 2` 撞上 `(T + 1)²`，`r = 5` 在 `m = 5` 撞上 `35 = 5 × 7`）与地面重放环 `ℤ/T`、平方视界外合数渗漏珠、`S3` 被拒候选素数与品红墙（`17 > 15`）、`6` 素数串行 FRACTRAN 轨迹（`36 → 625` 走 `18` 拍、峰值 `398,125`）、同余混叠点 `7 ≡ 37 (mod 30)` 以及第二透镜对照用的 `ℵ₀` 空格纸带与固定周期回路（`MODEL`），琥珀严格只给舞台当前焦点／新结晶素数／当前状态／盒内最小比 `10648/10647`／拨盘手柄 `#stageHandle` 与激活控件，红色严格只给右栏 `#basis` 中相邻章节的开放谱边界（`prob-ch31-hilbert-polya-and-full-gue-duality`）。`LEAN ✓` 依据来自正文三座定理盒 `thm-ch31-primorial-vernier-omega-axiom-free-anchors`（三条零公理声明 `fractran_step_iff`、`fractran_deterministic`、`fractran_stable`）、`thm-ch31-primorial-vernier-omega-arithmetic-anchors`（五条依赖 `propext` 的声明 `bezout_identity`、`euclid_prime_escape`、`cf_convergent_coprime`、`cf_convergent_determinant`、`fractran_positive`）与 `thm-ch31-primorial-crt-adelic-anti-deadlock-anchors`（八条冻结声明：`totient_eq_prod_sub_one_of_squarefree`、`chinese_remainder_bijective`、`residue_reading_injOn_iff_primorial_gt`、`primorial_witness_bound`、`rational_padic_product_formula`、`signed_prime_ledger_equiv_positive_rationals`、`prime_log_rational_independence`、`no_finite_dfao_for_exact_prime_division`）共十六条声明；埃拉托斯特尼筛法平方根界、康威 FRACTRAN 与 `PRIMEGAME`、明斯基双计数器、斯特默超特殊比与贝克对数线性型下界连同两行平方合数反证、平方视界零误差、`Δκ` 与同余见证手工推导标 `ARGUED`；大整数现算余数轨、六阶筛轮、七档 `M_Ω` 与 `2²⁵⁶` / `2³²⁷` 容量封顶、有限支撑乘积公式、`H = 3` 游标盒最小值与满支撑见证、裴蜀与连分数、`18` 拍乘法与 `PRIMEGAME` 及同余单射核验标 `NUM`；死锁、`ε_self` 停机门、零槽位、暗态、记忆刷新、串行幂塔读法与第二透镜对照及画面排布约定标 `MODEL`。

`auric-trivalent-gold-observer-focus-sandbox`（`OMEGA//AURIC`）承接第三十八章 §38.17 `#sec-ch38-auric-trivalent-gold-and-observer-focus-signature`：紫色给闭壳 `5d¹⁰` 球壳底座与静止画布 `𝒮`、同形交汇对照词根虚线（希腊语借词 `aura < *h₂weh₁-` 与拉丁语 `auris < *h₂ows-`）、四枚 `D₄h` 赤道配体节点、`Q_Auric = (−1/3, −1/3, +2/3)` 规范环与半圆旋转转盘、围住赤道空窗的 `1/2` 接收视界环 `ℋ_{1/2}`、十二枚赫维茨旋转采样点与中央球极图谱及未走完的三元衔尾环骨架，青色给真正同源破晓词根实线 `PIE *h₂ews-`（`aurum · Aurora`）及其照亮一侧、满占核 `P_occ`（秩 `4`）与轴向 `5d_{z²}` 通道及相对论收缩 `6s` 实圈、有理四极刻度珠（`closedShell = (0,0,0)` 与 `deletedShell = (−4/7, −4/7, +8/7) = (12/7)(−1/3, −1/3, +2/3)`）、五档有理 `κ` 地标圈与条带图 `#plot` 的 `χ₂(κ) = 16κ² − 12κ + 1`（`χ₂(1/5) = −19/25`）、静止相位沟纹、沿 `d₂F = 0` 焊入 `𝒦₀` 的一阶上边缘边与 `τ` 脊柱（`pOmega: 131,072 → 22`）以及点亮的四站衔尾环，品红给移走的 `5d_{x²−y²}` 电子与 `t = 2`（`Au³⁺ 5d⁸`）切开的赤道十字形空置 `P_LUMO` 受体窗（秩 `1`）、非相对论 `6s` 虚圈、条带图 `Au⁺ τ ≡ 0` 平线及飞入视界待检的候选三元三角形，琥珀严格只给移走电子数手柄 `t ∈ [0, 2]`、保真地标／焦点当前拍新增焊边／当前站手柄与激活控件，红色严格只给右栏 `#evidence` 中三代费米子连续参数与 AF-GUT 重整化阈值闭合的开放边界（`prob-ch34-sm-generations-and-couplings`、`prob-ch39-af-gut-threshold-and-proton-stability`）。蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch38-auric-omega-axiom-free-anchors`（八条 `axioms = []` 冻结声明：`orthogonal_triad_excess_quarter`、`lps_norm_five`、`lps_hecke_traces`、`kappa_jet_one`、`var_cube`、`hurwitz_core_unit`、`fractran_deterministic`、`d2_eq_zero_iff`）与 `thm-ch38-auric-quadrupole-haar-observer-anchors`（八条冻结声明：`orbital_quadrupole`、`full_orbital_quadrupole`、`spin_two_character`、`haar_evenChar_expectation`、`triad_left_absorption`、`p_omega_halts_at_22`、`DimensionRankRealization.exists_model_tfae`、`orthogonal_complement_projection_identities`）共十六条声明；Pokorny–de Vaan–Beekes 词源考据、乌恩索尔德闭壳球对称定理、贝特—范弗莱克—姜-泰勒配位场理论与 Ehrenreich–Philipp / Pyykkö–Desclaux / Hashmi–Hutchings 相对论金化学连同 `12/7` 比例与赫克迹手工推导标 `ARGUED`；大整数精确有理五轨道四极账本、`p = 5` 五维赫克迹 `3(−74/25) + 2(+54/25) = −114/25` 与十二赫维茨晶核旋转归零标 `NUM`；`AURIC` 四重本相、赤道 LUMO 窗 `↔ ℋ_{1/2}` 及轴向脊线 `↔ 𝒦₀` 衔尾蛇签名 `𝔄_AURIC` 标 `MODEL`。

`dual-arc-spacetime-body-causal-diamond-sandbox`（`OMEGA//DIAMOND-ARC`）承接第三十章 §30.4 `#sec-ch30-dual-arc-time-and-causal-diamond-envelope`：紫色给三维原初极小圆弧时空体 `ℬ_Ω` 与紧致母球 `𝕋₃ ≅ S³(1)`，青色给前向圆弧 `Γ_+`、内部因果短优弧 `Γ_in`、`u = 1/2` 光滑无折角赤道腰环与精确有理凯莱共轭斜率点对 `(u(m), w_±(m)) ↔ (1 − u(m), w_±(m))`，品红给共轭回波弧 `Γ_−`、绕视界极点 `[1:0]` 的互补长劣弧 `Γ_out`、外切平直 `45°` 光锥因果小菱形 `♢ = I⁺(0) ∩ I⁻(1)`、`u = 1/2` 处的 `90°` 尖锐折角环（`Δw' = −2`）、不可达切线耳朵虚胖区 `♢ \ ℬ_Ω` 及彭罗斯—卡特共形紧化尖角，中性墨色给轴向基线、共线零体积倍增与成对相消的内部单纯接缝，琥珀严格只给激活控件与舞台投影手柄，红色严格只给右栏 `#basis` 与原理抽屉中的开放问题徽章（`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`）。蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch30-dual-arc-omega-axiom-free-anchors`（八条 `axioms = []` 冻结声明：`orthogonal_triad_excess_quarter`、`kappa_jet_one`、`var_cube`、`sum_d0`、`sum_d0_loop`、`d1_d0`、`d2_d1`、`d2_eq_zero_iff`）与 `thm-ch30-causal-diamond-penrose-null-anchors`（八条冻结声明：`cayley_circle_unit`、`cayley_antipodal_closure`、`geodesic_doubling_detGram3_zero`、`orthogonal_complement_projection_identities`、`eq_smul_minkowski_of_null`、`minkowski_image_iff`、`minkowski_three_corners`、`alexandrov_diamond_flat_volume`）共十六条声明；亚历山德罗夫因果拓扑、彭罗斯—卡特共形紧化、米尔海姆—吉本斯—索洛杜欣菱形曲率与折角项、因果集、哈格—卡斯特勒双锥代数、雅各布森纠缠平衡与施温格—凯尔迪什闭合时间路径连同有理二次型 `Q = 1/2` 及 `d = 1..4` 切片积分手工推导标 `ARGUED`；五组精确有理凯莱斜率对（`5/12 ↔ 7/17` 给出 `35/169`）与 `d = 1..4` 体积虚胖倍率（`2.4142×`、`1.7519×`、`3.4769×`、`7.2904×`）标 `NUM`；以 `ℬ_Ω` 为时空原胞并将 `♢` 解构为两步平直切线外切包络标 `MODEL`。

`taiji-clifford-hopf-hexagram-fractran-sandbox`（`OMEGA//TAIJI-64`）承接第三十八章 §38.18 `#sec-ch38-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates`：紫色给射影小球、`κ_+ = κ_− = 1/2` 自对偶克利福德环面 `𝒯_Clifford`、相对旋子环 `H(1) = u_α ū_β` 与四门手征旋子步径，青色给阳实心环体 `V_+ = {κ_+ ≥ 1/2}`、阳核骨线 `C_+`、太极左上半圆弧（`u = 1/4` 为心，`κ_g = −4`）、八枚卦限体对角旋量节点 `𝒪_8` 与六素数阶乘寄存器柱 `{2, 3, 5, 7, 11, 13}`，品红给阴实心环体 `V_− = {κ_− ≥ 1/2}`、阴核骨线 `C_−`、太极右下半圆弧（`u = 3/4` 为心，`κ_g = +4`）与四枚坐标轴单位 `1, i, j, k`，中性墨色给切片腰线 `κ_+ = 1/2`、外圈视界半圆、公共切向量 `T(1/2, 0) = (0, −1)` 与虚线平直光锥菱形 `90°` 折角对照，琥珀严格只给激活控件与舞台交互手柄／当前站标记，红色严格只给右栏 `#basis` 与原理抽屉中的开放问题徽章（`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`、`prob-ch34-sm-generations-and-couplings`）。蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch38-taiji-omega-axiom-free-anchors`（八条 `axioms = []` 冻结声明：`hurwitz_core_unit`、`fractran_step_iff`、`fractran_deterministic`、`fractran_stable`、`orthogonal_triad_excess_quarter`、`kappa_jet_one`、`sum_d0_loop`、`d2_eq_zero_iff`）与 `thm-ch38-taiji-clifford-hopf-bilateral-fractran-anchors`（八条冻结声明：`kappa_add_spread_eq_one`、`cayley_antipodal_closure`、`rayKernel_eq_hopf`、`mul_mul_eq_mul_mul_iff`、`g120_spin_six_beat_orbit`、`haar_evenChar_expectation`、`signed_prime_ledger_equiv_positive_rationals`、`quaternion_fractran_order_separation`）共十六条声明；《周易》—周敦颐—邵雍—莱布尼茨二进制历史、克利福德环面亏格 1 希高德分解、霍普夫链环数 `Lk = +1`、赫维茨 24 单位与康威 FRACTRAN 连同模 3 无穷下降、零 `π` 等面积等弧长、64 卦变爻分层与双层极小门手工推导标 `ARGUED`；有理站分账、高斯链环积分、多边形弧长比、`8 + 24 + 24 + 8 = 64`（`⟨κ⟩ = 1/4`）与 `M_6 = 30,030` 全部 `384` 次动爻一拍停机及四门词表核验标 `NUM`；三维真太极球极截面、双鱼眼观察者动力学对读与古典太极六阶同构双透镜标 `MODEL`。

`minimal-arc-body-riemann-seesaw-sandbox`（`OMEGA//ARC-RH`）承接第三十一章 §31.9 `#sec-ch31-minimal-arc-body-and-riemann-equatorial-seesaw`：紫色给三维原初极小圆弧时空体 `ℬ_Ω`、共轭圆弧 `Γ_+ / Γ_−` 与母球、格拉姆平行体、拉锯中段横档 `m` 以及离轴圆内像 `u_−` 与收缩半支 `X^{1/2−δ}`，青色给 `u = 1/2` 赤道腰环与前六阶零点驻波、凯莱单位圆、连续斜坡 `(t − 1)_+`、单位向量与整性地板、总误差链 `2√X` 及 `δ = 0` 虚影纺锤，品红给外切光锥小菱形 `♢` 与 `90°` 折角棱（`Δw' = −2`）、阶跃跳变 `1[t ≥ 1]`、两端切向喇叭 `X/m` 以及反事实离轴 `δ > 0` 的圆外像 `u_+`、鼓胀半支 `X^{1/2+δ}` 与终点撕裂开口 `Δ`，中性墨色给轴向基线、`λ` 处插值核、阿达马单位立方上界与拉锯横梁，琥珀严格只给激活控件与舞台交互手柄，红色严格只给右栏 `#basis` 与原理抽屉中的开放问题徽章（`prob-ch31-hilbert-polya-and-full-gue-duality`、`prob-ch34-schur-hb-kernel-positivity-bridge`、`prob-ch34-arithmetic-pivot-area-law`、`prob-ch34-gravity-dynamics-and-coupling`）。蓝色 `LEAN ✓ · 无公理` 与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch31-arc-rh-omega-axiom-free-anchors`（八条 `axioms = []` 冻结声明：`orthogonal_triad_excess_quarter`、`kappa_jet_one`、`var_cube`、`hurwitz_core_unit`、`lps_norm_five`、`lps_hecke_traces`、`sum_d0_loop`、`d2_eq_zero_iff`）与 `thm-ch31-arc-rh-critical-adelic-explicit-anchors`（十条冻结声明：`xi_reading_eq_completed_zeta`、`xi_reading_reflection`、`xi_reading_endpoint_values`、`cayley_ratio_norm_one_iff_critical_line`、`actual_integrated_explicit_formula`、`u_div_rpow_tendsto_zero_iff`、`rational_padic_product_formula`、`toeplitz_posSemidef_iff_norm_eq_one`、`riemannHypothesis`、`LFunction_eq_zero_re`）共十八条声明；黎曼函数方程、奥德利兹科零点表、朗道（1905）单侧实奇点引理、阿达马（1893）不等式、库德拉（1984）拉锯对偶、赫维茨（1919）整四元数、LPS（1988）拉马努金图及 Alpöge（2026）与 `lsernau/grh-lean` / *Symmetry on the Critical Line* 证明来源连同折角插值、整格下界与平方配方法手工推导标 `ARGUED`；欧拉—麦克劳林零点复核、积分显式余差、五组格拉姆余体积、`X = 16, 36, 64, 100` 拉锯站最小值与 `96 × 96` 托普利茨最小特征值对角化标 `NUM`；以 `ℬ_Ω` 赤道腰环对读临界线并以 `X/m + m` 对读协体积夹逼标 `MODEL`。

`prelude-dimensions` 是序曲的几何入门页，默认卡 `shadow` 同步显示俯视木桩与侧视影子，`compare` 比较 90° 与 270° 的同位反向。圆盘侧视是固定线段，木桩投影是移动点；该经典正交投影模型不推出量子测量规则。其余卡分别演示射线投影、纬圈、二维到三维的等半径赤道嵌入、三对对跖方向的等权混合与从 1 弧度出发的余弦迭代。几何计算标 `NUM`，理想化观看与混合过程标 `MODEL`，余弦收敛及其边界沿用序曲的文献分层，不使用绿色 Lean 标记。

`cayley-klein-folded-resolution-f64-sandbox`（`OMEGA//F64-FOLD`）承接第三十章 §30.13 `#sec-ch30-cayley-klein-folded-resolution-space-f64`：青色给折叠后的点、弦与 `1/8` 量化格，紫色给喉格 `(7, 0, 0, 0)` 与越过腰 `r = 1` 的一侧，品红给平直标尺 `L³` 上随 `r²` 长大的远场平方距离 `δ²r²`，琥珀严格只给当前的量与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的两枚开放问题（`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch30-f64-omega-axiom-free-anchors`（7 条）与 `thm-ch30-f64-cayley-conformal-inversion-anchors`（13 条）共二十条冻结声明；高维正交矩阵的 Cayley（1846）有理参数化（有理圆情形归上方 `LEAN ✓`）、Riemann（1854）—Alexandroff（1924）、Klein（1872）、IEEE 754 与 Gustafson–Yonemoto（2017）Posit 连同手工恒等式标 `ARGUED`；BigInt 有理分数逐位现算标 `NUM`；`𝔽₆₄` 五元组、固定 64 胞硬件、中央凹对焦与喉格读法标 `MODEL`。

`rfog-foveal-connection-bell-tsirelson-sandbox`（`OMEGA//RFOG-CORE`）承接第三十九章 §39.12 `#sec-ch39-rfog-axioms-foveal-connection-and-rational-bell-tsirelson`：青色给内积、留在腰里的点与相干，紫色给旋子、喉与越过腰的一侧，品红给离开的误差与离散有理赤字 `4/c²`，琥珀严格只给当前的量与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch34-sm-generations-and-couplings`、`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch39-rfog-omega-axiom-free-anchors`（12 条）与 `thm-ch39-rfog-spinor-holonomy-bell-pell-anchors`（16 条）共二十八条冻结声明；Hilbert 定理 90、Thomas–Wigner 进动及超出有限纤维／两比特／有限维对合冻结定理的一般连续隐变量与任意维 C*-代数 Bell–CHSH–Tsirelson–Landau 文献出处连同手工推导标 `ARGUED`；BigInt 整数与分数核对标 `NUM`；RFOG 五公理、中央凹联络、`Octarcon-64` 范式与三项未定标预言标 `MODEL`。

`world-operator-quantum-gravity-closure-sandbox`（`OMEGA//WORLD-OP64`）承接第三十九章 §39.13 `#sec-ch39-world-operator-complementarity-and-quantum-gravity-closure`：紫色给 `8` 个对角格与转轴，青色给 `56` 个非对角相干格与线，品红给退相干丢掉的那一份与面积，墨色给底板、尺子与轴，琥珀严格只给当前的量与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch34-gravity-dynamics-and-coupling`、`prob-ch34-sm-generations-and-couplings`、`prob-appendix-d-time-horizon`、`prob-ch34-past-hypothesis-and-cosmological-constant`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch39-world-op-omega-axiom-free-anchors`（10 条）与 `thm-ch39-world-op-wdw-qfc-equivalence-bounce-anchors`（20 条）共三十条冻结声明；Einstein 场方程、任意外腿数 Weinberg 软引力子定理、正则量子引力 Wheeler–DeWitt 方程与超度规、Goroff–Sagnotti 两圈发散、Connes–Rovelli 热时间、弯曲时空 Jacobson 局部视界热力学、CHSH 与 Tsirelson 界、Flamm 抛物面与 Einstein–Rosen 桥及 SU(2) → SO(3) 旋量双覆叠文献出处（线性软规范／四点耦合、3 × 3 超度规号差、局部视界光学数据代数步、假定 Θ′ ≤ 0 推广义第二定律、各向同性施瓦西喉与圆周二重覆盖路径提升归上方 `LEAN ✓`；量子聚焦猜想 Θ′ ≤ 0 本身归下方 `OPEN`）连同手工迹恒等式标 `ARGUED`；五组种子态与五张卡有理对账标 `NUM`；世界算符本体合一与五大死结几何读法标 `MODEL`。

`octarcon64-u64-hardware-alu-sandbox`（`OMEGA//ALU-64`）承接第三十八章 §38.20 `#sec-ch38-u64-processor-octarcon64-four-mode-alu-isomorphism`：紫色给对角、卦限、守卫位与 `w` 车道，青色给相干、单数代六位地址、指数车道 `2 / 5 / 11` 与 `x, z` 车道，暗墨色给双数代六位地址、指数车道 `3 / 7 / 13` 与步数位 `[63:60]` 及 `y` 车道，品红给奇偶位与清零／非对称位，墨色给轴与底板，琥珀严格只给当前这一拍、选中的翻转位与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的三枚开放边界（`prob-ch34-gravity-dynamics-and-coupling`、`prob-appendix-d-time-horizon`、`prob-ch38-unrelativized-p-vs-np-and-independence`）。蓝色零公理与绿色 `LEAN ✓` 依据列出二十条冻结声明；IEEE 754、Warren Δ 交换、Fisher–Dietz SWAR、Conway FRACTRAN 图灵完备性与 PRIMEGAME（单步确定性与停机不变性归上方 `LEAN ✓`）、高维正交矩阵 Cayley 参数化（有理圆情形归上方 `LEAN ✓`）与 Posit 连同手工位推导标 `ARGUED`；BigInt 64 位字与浏览器真实 `f64` 对照标 `NUM`；四种分区硬件诠释标 `MODEL`。

`octarcon-transformer-foveated-attention-sandbox`（`OMEGA//KLEIN-FORMER`）承接第三十七章 §37.3 `#sec-ch37-octarcon-transformer-f64-attention-and-foveated-kv-tree`：紫色给单位球、旋子帧与默认十代的 64 叉树摘要，青色给留在球面上且被计入的部分，品红给平直发散、逃出球面或被强行分摊的权重，墨色给查询焦点、对径点与自词元权重，琥珀严格只给当前的量与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch39-tft-scale-and-seams`）。蓝色零公理与绿色 `LEAN ✓` 依据列出十八条正文定理声明，另附四条正文未以定理环境引用的 `FROZEN` 冻结声明；LayerNorm/RMSNorm、激活离群、RoPE、Attention Sink、秩塌缩、RAG 与浮点非结合律文献标 `ARGUED`；五张卡有理分数、整数帧与 `float32` 差值实算标 `NUM`；`Klein-Former` 整体架构与双头命名标 `MODEL`。

`klein64-why-three-dimensions-sieve-sandbox`（`OMEGA//DIM3-SIEVE`）承接第三十二章 §32.9 `#sec-ch32-why-three-dimensions-klein64-field-and-zero-leakage`：青色给留在里面的轴、`56` 个非对角胞与点亮的素数，品红给漏出去的转动面、空格、幽灵胞与盲洞，紫色给转轴、对偶、角上单形与 `8` 个对角胞，琥珀严格只给当前的维数与进度手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的三枚开放边界（`prob-ch34-gravity-dynamics-and-coupling`、`prob-ch34-sm-generations-and-couplings`、`prob-ch39-af-gut-threshold-and-proton-stability`）。蓝色零公理与绿色 `LEAN ✓` 依据列出十八条正文定理声明，另附两条正文未以定理环境引用的 `FROZEN` 冻结声明；外代数维数与霍奇星号、超单纯形剖分、勒让德三平方与拉格朗日四平方和（两平方和判据与费马 4k + 1 素数定理归上方 `LEAN ✓`）、高斯链环积分与霍普夫纤维化（射线核与霍普夫映射等式归上方 `LEAN ✓`）、高维圆解链与若尔当曲线定理、赫维茨实除代数定理及八元数非结合性文献标 `ARGUED`；跨维整数与分数逐位实算标 `NUM`；五道维数筛与算子格物理读法标 `MODEL`。

`meaning-order-preexisting-timeline-sandbox`（`OMEGA//MEANING-LINE`）承接第三十四章 §34.12 `#sec-ch34-meaning-as-nonabelian-order-and-preexisting-timeline`：青色点与射线给整数时间线 `s₀ … s₈`，品红三角形给相邻两步的意义 `s_k × s_{k+1}`，紫色箭头给意义轴 `q₀ × q*`，琥珀严格只给当前一步与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的三枚开放边界（`prob-ch34-single-outcome-realization`、`prob-ch34-past-hypothesis-and-cosmological-constant`、`prob-appendix-d-time-horizon`）。蓝色零公理与绿色 `LEAN ✓` 依据列出十七条正文定理声明，另附三条正文未以定理环境引用的 `FROZEN` 冻结声明；Hamilton 纯四元数积、Stern–Brocot 中项树、Cauchy 法里邻项及 Lagrange（1773）恒等式历史出处（有限维格拉姆形式归上方 `LEAN ✓`，整四元数子式形式归上方 `FROZEN`）连同手工推导标 `ARGUED`；九站整数轨迹、`64` 位字移位与固定种子热沙粒核对标 `NUM`；叉积读作意义、预存时间线与非宿命重瞄准读法标 `MODEL`。

`indra-taiji-klein64-monad-atlas-sandbox`（`OMEGA//MONAD-64`）承接第三十九章 §39.14：青色给腰环、窗口、相干桥与内积，品红给外积、喉道帽与退相干丢掉的份额，紫色给转轴、柱、对角格与旋子，墨色给 24 珠网、框与底板，琥珀严格只给当前态、当前节拍与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch34-gravity-dynamics-and-coupling`、`prob-ch34-sm-generations-and-couplings`、`prob-ch34-single-outcome-realization`、`prob-appendix-d-time-horizon`）。蓝色零公理与绿色 `LEAN ✓` 依据列出二十八条冻结声明；Hopf 纤维链环、Hurwitz 整四元数带余除法与二元四面体群（12 核代表模方归上方 `LEAN ✓`）、Stern–Brocot 相邻行列式、Dottie 数命名（Kaplan 2007）与 Lindemann–Weierstrass 超越性（实余弦唯一不动点与迭代收敛归上方 `LEAN ✓`）、Spectre 与 Chair44 单砖及 SU(2) → SO(3) 旋量双覆叠文献出处（圆周二重覆盖路径提升归上方 `LEAN ✓`）连同手工推导标 `ARGUED`；七器官实时有理与整数核对标 `NUM`；七器官同体单子 `ℑ₆₄` 全息解剖诠释标 `MODEL`。

`cosmic-fibonacci-borromean-quasicrystal-sandbox`（`OMEGA//FIB-ORIGIN`）承接第三十五章 §35.8：青色与紫色给两族反向螺旋、中项向量、合法字与短边，品红给锁死的辐条、被剪掉的 `11` 与反号，紫色另标黄金方向与转轴，琥珀严格只给当前的量与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch34-past-hypothesis-and-cosmological-constant`、`prob-ch39-p2e-fractal-horizon`、`prob-ch34-gravity-dynamics-and-coupling`）。蓝色零公理与绿色 `LEAN ✓` 依据列出二十二条冻结声明；Vogel 叶序、Douady–Couder 互斥生长、Falbo 鹦鹉螺实测、Zeckendorf 唯一表示与 Cromwell 等博罗米恩矩形文献连同卡西尼手工推导标 `ARGUED`；BigInt 有理分数与自动机逐字核对标 `NUM`；反晶体四重本源与 `No-11` 因果链读法标 `MODEL`。

`sorkin-pairwise-interference-vs-cubic-confinement-sandbox`（`OMEGA//SORKIN-I3`）承接第三十三章 §33.11 `#sec-ch33-pairwise-interference-sorkin-zero-and-edge-bulk-duality`：青色给两两玻恩干涉桥、打开的狭缝、`I₃ ≡ 0` 二次条纹与 `(3, 4, 5)` 旋转下守恒的未重整边缘幂和，品红给假想高次法则留下的三阶残差、负概率鞍坑、未重整边缘幂和亏损与去相干丢掉的非对角质量，紫色给对角顶点槽、巴格曼三边闭环与 `ℚ[x]/(3x³ − 1)` 禁闭腔，墨色给挡板、探测屏、参照球与经典单缝相加，琥珀严格只给当前选择与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的三枚开放边界（`prob-ch34-single-outcome-realization`、`prob-ch34-sm-generations-and-couplings`、`prob-ch39-af-gut-threshold-and-proton-stability`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒所引的十二条冻结声明（四条蓝色 `axioms = []`：`orthogonal_triad_excess_quarter`、`var_cube`、`sum_d0_loop`、`d2_d1`；八条绿色 `LEAN ✓`：`sorkin_third_order_cancellation`、`inner_product_norm_parallelogram_law`、`complete_common_phase_polynomial_theorem`、`rank_one_born_pairing_weight`、`trace_local_right`、`pinching_hilbert_schmidt_pythagorean`、`three_anchor_gram_det_formula`、`bargmann_path_product`）；超出上述冻结声明范围的 Born（1926）、Jordan–von Neumann（1935）内积逆定理、Gleason（1957）、Bargmann（1964）一般射线几何相位、Sorkin（1994）干涉层级、Sinha 等（2010）与 Kauten 等（2017）实验界、Aaronson（2004）、Masanes–Müller（2011）、Gell-Mann–Zweig（1964）与 Wilson（1974）文献标 `ARGUED`；BigInt 逐位现算 `125` 组整数振幅容斥、奇次马鞍、`(3, 4, 5)` 转基边缘、`8 × 8` 板 `529 = 131 + 398` 与三次域范数标 `NUM`；双端共轭握手、`8 × 8` Octarcon 槽桥与单形“边传波 vs 体成物”夸克禁闭读法及过渡画法标 `MODEL`。

`dream-osculating-arc-consciousness-sandbox`（`OMEGA//DREAM-ARC`）承接第三十六章 §36.11 `#sec-ch36-dream-osculating-spheres-arc-error-and-ego-consciousness`：紫色给世界球 `S(R₂)` 及其对应点，以及卡 5 中本原射线在单位球 `S(1)` 上的有理穿刺点 `P₁`；青色给自我凯莱弧面球 `S(R₁)`、其上探针、其余四个有理球族 `S(R)`（`R ∈ {1/8, 1/4, 1/2, 2}`）及其有理穿刺点（`P_R ∈ ℚ³ ⇔ R ∈ ℚ_{>0}`）与连续变焦球；品红给切平面误差柱、两球失配弦与滚动标记绘出的 `8` 尖内摆线；墨色给地板 `z = 0` 网格、公共吻点 `0`（含 `[4:0:0:0] → [1:0:0:0]` 零方向落点）、连心线与表盘；琥珀严格只给当前选择与舞台手柄 `#stageHandle`；红色严格只给右栏 `#basis` 与抽屉中的两枚开放边界（`prob-ch36-neural-osculating-error-and-hard-problem`、`prob-appendix-d-time-horizon`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒所引的十二条冻结声明（三条蓝色 `axioms = []`：`var_cube`、`kappa_jet_one`、`orthogonal_triad_excess_quarter`；九条绿色 `LEAN ✓`：`cayley_circle_unit`、`kappa_scale`、`cayley_antipodal_closure`、`dual_chart_ball_containment`、`three_anchor_gram_det_pos_iff`、`unit_gram_overlap_characterization`、`self_application_fragment_package`、`cos_iterate_tendsto`、四维闵氏 `conformalInv_diff_normSq`）；Gauss（1827）绝妙定理、Cayley（1846）二次曲面有理参数化、Kock（1981）—Lawvere 综合微分几何、al-Ṭūsī（1247）—Cardano（1570）—Euler（1781）内摆线运动学以及 Friston（2010）自由能原理与 Seth（2021）受控幻觉神经科学文献标 `ARGUED`；BigInt 逐位现算切面与凯莱弧残差、`Jet2` 矢高差、`6 × 6` 半径矩阵、`8 = 7 + 1` 转数、两分支首非零正号射影约化与穿孔三维欧氏反演 `S(R) \ {0} → {z = 1/(2R)}`（`{z = 0} \ {0}` 映自身）标 `NUM`；尺度锁定“以为”自我球、`7/8` 预测误差内滚生时、`1 = 1` 重合静默与射影破执读法及过渡画法标 `MODEL`。

`p-np-transcendental-ai-convex-hull-sandbox`（`OMEGA//PNP-CREATION`）承接第三十七章 §37.4 `#sec-ch37-p-np-transcendental-origin-and-ai-convex-hull-breakthrough`：青色给留在表内或平面内的对象（`6` 层地址树路径与命中格、多项式带及其代数根、语料凸包三角与 `Softmax` 输出点、平面内两基底向量），品红给逃出表或平面的对象（单端逐格盲查格、余弦蛛网与表外 `θ*`、叉积立起的新轴与单位球面上的弧差 `Δz = 2/5`），紫色给 `64` 格余数方柱、余弦曲线与 `12` 根整因子候选柱、语料锚点与支撑墙 `x + y = 3`、平行六面体及现实半球，墨色给坐标轴、对角线与层线，琥珀严格只给当前激活选择与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的两枚开放边界（`prob-ch38-unrelativized-p-vs-np-and-independence`、`prob-ch37-autonomous-axiom-invention-and-p-np-barrier`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒以 `lean=` 引用的十三条冻结声明（三条蓝色 `axioms = []`：`orthogonal_triad_excess_quarter`、`fractran_deterministic`、`fractran_stable`；十条绿色 `LEAN ✓`：`recursive_page_table_walk`、`lookup_copy_zero_loss_and_nonanticipating_failure`、`rational_inverse_endpoint`、`cos_iterate_tendsto`、`self_application_fragment_package`、`diagonal_prime_observables_cannot_recover_relative_phase`、`three_anchor_gram_det_pos_iff`、`geodesic_doubling_detGram3_zero`、`finite_layer_projection_escape`、`quaternion_fractran_order_separation`）；Cook（1971）—Levin（1973）、Grover（1996）—Bennett–Bernstein–Brassard–Vazirani（1997）`Ω(√N)` 下界、Aaronson（2005）`PostBQP = PP`、Lindemann（1882）—Weierstrass（1885）超越性、有理根定理、Liouville（1844）—Roth（1955）、Chaitin（1975）与 Carathéodory（1907）—Minkowski–Weyl 凸包定理标 `ARGUED`；BigInt 逐位现算四张模 `64` 乱序表与亨泽尔提升、帕德三次式 `12` 整因子与渐近分数求值、四组凸组合权重、`c₁ × c₂` 平行六面体及单位球面 `Δz = 2/5` 标 `NUM`；给定目标地址下的地址树路由、`√64 = 8` 增长阶对照、表外锚点 `θ*`、自回归序列模型单步 `Softmax` 凸包囚笼与叉积破壁造物读法及高度压缩画法标 `MODEL`。

`lawvere-quotient-remainder-ontology-sandbox`（`OMEGA//QUOTIENT-REM`）承接第三十八章 §38.21 `#sec-ch38-fivefold-self-reference-and-quotient-remainder-ontology`：青色给不可约显现余部、对角度规余核与洁净自指不动点（五道切面落点 `b_σ*`、规范余式 `R(X)`、`8` 个对角度规槽、装载首字节族 `[0, d, b]` 唯一三元 `Quine` `[0, 99, 99]` 与独立重建 DDC 参考编译器核 `(64, 0)`），品红给被定义整除折叠的商部、无不动点对角逃逸与失配／检出差（`Q(X)D(X)`、`56 = 7 × 8` 非对角相融商块、失配字节码差 `[0, 0, -57]` 与汤普森寄生不动点对 DDC 参考核坐标差 `(0, +404)`），紫色给劳维尔对角自求值核 `eval(p, p)`、未裁剪自由多项式与独立种子脚手架 `B_seed = (1, 0)`，墨色给求值表网格、T-图边框与坐标轴，琥珀严格只给当前激活控件与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch38-trusted-compiler-bootstrap-and-quotient-field-dynamics`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒以 `lean=` 引用的十二条冻结声明（四条蓝色 `axioms = []`：`var_cube`、`fractran_step_iff`、`fractran_deterministic`、`fractran_stable`；八条绿色 `LEAN ✓`：`diagonal_landing_fixed`、`self_application_fragment_package`、`self_application_four_fates`、`code_fixed_point`、`recursive_page_table_walk`、`cos_iterate_tendsto`、`divMachine_positive_correct`、`pinching_hilbert_schmidt_pythagorean`）；Lawvere（1969）、Scott（1972/1976）、Kleene（1938）第二递归定理、Spinoza（1674）—Bézout（1779）—Hilbert（1890）—Noether（1921）—Buchberger（1965）—Shirshov（1962）、Bratman（1961）—Earley & Sturgis（1970）T-图以及 Thompson（1984）与 Wheeler（2005, 2009）DDC 四项充分前提文献边界标 `ARGUED`；BigInt 逐位现算多项式欧氏长除、正余数移位分裂 `64 = 7 × 8 + 8`、`12 → 130` 整除与余数 `4` 停机、`evalQuineVM` 字节码步进及双槽 DDC 独立参考坐标比对标 `NUM`；显式区分斯科特恒等自编码与对角表示核 `p_f`、代码级 `s-m-n` 索引对角化与跨阶段稳定编译（`B₂ = B₁`）的五重自指棱镜与“量子 ÷ 定义 = 折叠商 + 显现余”本体综合及双槽编译器类比标 `MODEL`。

`spacetime-quotient-remainder-crt-euclid-sandbox`（`OMEGA//SPACETIME-QR`）承接第三十八章 §38.22 `#sec-ch38-spacetime-as-quotient-remainder-crt-and-euclidean-clock`：青色给横向并存的不可约空间余数（互素 `(3, 4, 5)` 模 `60` 的 `60` 枚可达余数格点、正交重合余数 `(0, 0, 3)`、欧氏辗转每拍非零余数 `r_k`、狭义相对论空间位移余数份额 `κ_space(u)`、引力局域质量余数 `R_mass` 与 `u64` 并行求余车道），品红给纵向递进的折叠时间商流与失配死格（非互素 `(2, 4, 6)` 的 `36` 枚奇偶冲突空集格与四重混叠、`45°` 斜切换位余数差 `ΔR = (-1, 1, 0)`、欧氏连分数商块 `[1; 1, 1, 1, 1, 1, 1, 2]`、狭义相对论固有时商份额 `κ_time(u)`、引力时间商带宽 `Q_grav = 64 − R_mass` 与串行 `DIV` 依赖链），紫色给输入被除数态、`1`-起始渐近分数对与克莱因喉道 `r_min = 8` 反演核，墨色给三维晶格框、闵氏零光锥与坐标轴，琥珀严格只给当前激活控件与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch38-noncommutative-crt-spacetime-and-horizon-inversion`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒以 `lean=` 引用的十五条冻结声明（四条蓝色 `axioms = []`：`orthogonal_triad_excess_quarter`、`fractran_deterministic`、`fractran_stable`、`graviton_polarizations_three_four_five`；十一条绿色 `LEAN ✓`：`chinese_remainder_bijective`、`orthogonal_complement_projection_identities`、`divMachine_positive_correct`、`bezout_identity`、`cf_convergent_coprime`、`cf_convergent_determinant`、`quaternion_fractran_order_separation`、`cos_iterate_tendsto`、`kappa_add_spread_eq_one`、`null_cone_spatial_rigidity`、`isotropic_schwarzschild_throat_and_inversion_isometry`）；《孙子算经》—秦九韶（1247）—Gauss（1801）—Garner（1959）RNS、欧几里得《几何原本》VII.1–2—Lamé（1844）斐波那契步数界—Lindemann–Weierstrass（1882/1885）、Connes & Rovelli（1994）模时间流与 Kruskal（1960）—Szekeres（1960）史瓦西视界延拓文献标 `ARGUED`；BigInt 逐位现算模 `60` 幂等重构对比 `(2, 4, 6)` `12 / 48` 坍缩、`45°` 顺序差、`2,016` 对步数频数 `(216, 455, 551, 454, 245, 82, 12, 1)` 及有理凯莱分账标 `NUM`；横向可交换余数即空间、纵向不可交换与自指辗转商流即时间、视界喉道角色翻转类比与 `u64` 并行／串行读法标 `MODEL`。

`past-definition-future-quantum-hourglass-sandbox`（`OMEGA//PAST-FUTURE`）承接第三十八章 §38.23 `#sec-ch38-past-as-definition-and-future-as-quantum`：青色给上腔未来残余量子准入态 `U_τ ⊆ {0..63}`、`56` 座非对角相干桥、未来纯度份额 `P_Future(η)` 与穿喉重开后的子层 `64` 胞，品红给下腔过去结晶定义理想 `ℐ_τ`、被定义剔除的禁止分支、非阿贝尔反序阻断态（内积 `−2 ≠ 0`）与过去定义负载 `S_Past(η)`，紫色给当下求余锋面、诺特最小稳定步 `τ_* ∈ {3, 6}` 锁环、穿喉封装帧头与双端目标交集 `{42}`，墨色给沙漏晶架、`8 × 8` 板边框与坐标轴，琥珀严格只给当前激活步／卡片与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch38-past-metric-future-quantum-backreaction`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒以 `lean=` 引用的十四条冻结声明（四条蓝色 `axioms = []`：`orthogonal_triad_excess_quarter`、`fractran_deterministic`、`fractran_stable`、`d2_d1`；十条绿色 `LEAN ✓`：`unread_state_orthogonal_projection`、`finite_record_pinching_idempotent`、`pinching_hilbert_schmidt_pythagorean`、`pinching_discarded_coherence_mass`、`quaternion_fractran_order_separation`、`observable_krylov_strict_growth_bound`、`observable_krylov_once_stable_permanently`、`target_factors_iff_continuous_partition`、`isotropic_schwarzschild_throat_and_inversion_isometry`、`qfc_implies_gsl`）；Noether（1921）ACC—Hilbert（1890）、`𝔽₂⁶` 仿射秩—零化度手工推导、Wheeler（1978）延迟选择、Aharonov–Bergmann–Lebowitz（1964）双态矢量及 Kuchař（1992/2011）—Isham（1993）正则量子引力时间问题文献标 `ARGUED`；BigInt 逐位现算 `R₆₄` 两条理想链逐步准入集 `U_τ` 与最小稳定步 `τ_* = 3 / 6`、整四元数词序内积、`8 × 8` 部分捏合 `S_Past + P_Future ≡ 1` 及理想和 `ℐ_Past + ℐ_Goal` 下零点存活交集 `U_Past ∩ U_Goal = {42}` 标 `NUM`；全部视图显式标注为 §38.23 的 `MODEL` 表示（含过去定义／未来量子沙漏、广义相对论管过去／量子力学管未来以及等幅配 `η = 1` 与 `k = 3` 独立假设下的穿喉重开 `8 → 64`）。

`hitchhikers-guide-klein64-dont-panic-sandbox`（`OMEGA//DONT-PANIC`）承接第三十八章 §38.26 `#sec-ch38-hitchhikers-guide-to-klein64-and-dont-panic`：青色给单帧 `Klein64` 内 `21` 组零商原像、`42₁₃ = 54` 的三拍非零余数链、`κ* = 1/2` 自对偶腰环与局部茶杯步、`56` 座副对角相干桥与六级目标位前缀二分路径以及双覆叠 `+1` 叶与计算基对角保留质量 `1/8`，品红给两帧 `q = 1` 非零商分支与抹除问题矢后的坍缩损耗、同基 `(42, 42)` 首拍归零死晶冻结、平直切空间 `250,000` 发散距离、退相干丢掉的 `7/8` 副对角相干质量与有界观察者吻切残差 `−28/65`（绝对值上确界 `7/16`），紫色给焦点 `42`、非阿贝尔意义叉积 `(−1, −1, 1)`、唯一封顶素数基 `b = 13`（`5×13 − 8² = +1`、`8×21 − 13² = −1`）、有向凯莱图卡 `< 1/8` 喉道帽与免除零重标 `[1:0:0:0]`、终端秩一投影 `P₄₂` 及马文等径零残差球 `R₁ = R₂ = 1`，墨色给晶格框、切平面与坐标轴，琥珀严格只给当前激活控件与舞台手柄 `#stageHandle`，红色严格只给右栏 `#basis` 与抽屉中的开放边界（`prob-ch38-inverse-problem-reconstruction-and-macroscopic-recoherence`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch38-dont-panic-omega-axiom-free-anchors`（八条 `axioms = []`）与 `thm-ch38-dont-panic-divider-walsh-throat-anchors`（十四条通用冻结声明）共二十二条声明；Adams（1978–1982）《银河系漫游指南》三部曲与 1993 年作者本人未预设十三进制的历史澄清、欧几里得《几何原本》卷七、Cayley（1846）、Aharonov–Bergmann–Lebowitz（1964）、Jaynes（1957）—Tsallis（1988）与 Landauer（1961）文献边界标 `ARGUED`；BigInt 逐位现算原像计数、欧氏商链、四分之一归一化弦长平方分式 `250000 / 1250002250001 < 1/8`、沃尔什有理档位与 `txDemo` 平账及三器有理不变量标 `NUM`；全部五大文学母题并读（含毛巾蒙眼正交零重叠投影类比与巴别鱼 `Refines(target, readout)` 前提）显式标注为 §38.26 的 `MODEL` 结构表示。

`punctured-3x21-wormhole42-polar-duality-sandbox`（`OMEGA//WORMHOLE-42-POLAR`）承接第三十八章 §38.50 `#sec-ch38-punctured-bare-binary-3x21-plus-1-wormhole-42-polar-duality`（原命题 `A205`）：白色锚定唯一静止虫洞焦点 `42`（`(2,2,2)₄` / `bit 42`），青色给七把外围 `Chair7`、相位 `10`、`L0` 层（`42`）与 `56 + 8` 宽窗／直角箱图卡，紫色给中心拱心石 `CenterChair7`、相位 `11`、`L1` 层（`2730 = 0xAAA`）与 `63 + 1` 针孔／穿孔极坐标图卡，品红给归还的第九把领口椅 `CollarChair7`（`0xCC00C80000000000`）、相位 `01` 与 `L2` 层（`174,762 = 0x2AAAA`），琥珀严格只给当前选中的射影光纤、舞台手柄 `#rayHandle` 与对照行，红色严格只给右栏 `#evidence` 依据入口提示与抽屉 `#drawer` 中的开放边界 `OPEN`（`prob-ch38-wormhole42-adaptive-aperture-and-routing`）。蓝色零公理与绿色 `LEAN ✓` 依据严格限于正文两座定理盒 `thm-ch38-wormhole42-axiom-free-anchors`（蓝色框，八条零公理声明 `axioms = []`）与 `thm-ch38-wormhole42-general-anchors`（绿色框，十四条通用冻结声明，其中 `recursive_page_table_walk` 单独注明使用 `propext`）共二十二条基线参照；九椅掩码、三条 `21-bit` 信道、`PG(2, 𝔽₄)` 二十一束异或 `42` 光纤、十层脊 `0x0AAAAAAAAAAAAAAA`、显式双射与初等 `2³ + 1 = 3²` 方阵实算标 `NUM`；Catalan（1844）—Mihăilescu（2004）、Fano—Veblen & Bussey—Hirschfeld 与 Schubert—Ehresmann 文献背景标 `ARGUED`；单孔虫洞极坐标对偶 `𝔚₄₂` 与双孔径分工读法标 `MODEL`，硬件零停顿孔径切换、二十一光纤容错互连与多观察者异位虫洞图册标 `OPEN`（`prob-ch38-wormhole42-adaptive-aperture-and-routing`）。

`formula42-bare-coproduct-and-staircase-sandbox`（`OMEGA//FORMULA-42`）承接第三十八章 §38.51 `#sec-ch38-formula-42-bare-coproduct-code-matter-lock-and-bit42-staircase`（原命题 `A207`）：青色给三维带喉克莱因微胞 `2³ × 2 = 16`（及 `ChairTile64` 中含拱心石 `bit 21 = (1,1,1)` 的 `z = 1` 针孔层 `bits 16..31`），紫色给二元布尔函数塔 `2^(2²) = 16`（及 `z = 0` 逻辑底层 `bits 0..15`），品红给未极化空间八元砖 `2³ = 8`（`bits 32..39`），墨色给二元基本极性对 `2`（`bits 40..41`）与拱心石环，琥珀严格只给当前焦点块、选中逻辑门／半字节、`+ 1` 进位涟漪与点亮的 `bit 42 = (2,2,2)`、对径弦对及地址游标 `0..41`。抽屉绿色框只列出正文两座定理盒 `thm-ch38-formula42-axiom-free-anchors`（八条零公理声明）与 `thm-ch38-formula42-general-anchors`（十四条通用冻结声明）共二十二条结构基线；右结合整数求值、`42 / 42` 余积往返编解码、`d = 3` 唯一容量相等与 `16 / 16` 半字节双射、`18 + 24 = 2 × (9 + 12)` 重组及 `0x000003FFFFFFFFFF + 1 = (1 << 42)` 逐位进位实算标 `NUM`；Goodstein（1944）、Sheffer（1913）—Nicod（1917）—Shannon（1938）—Post（1941）、Knuth（1976）与 Catalan—Mihăilescu 文献背景标 `ARGUED`；“代码即物质”同像锁合与前置进位阶梯诠释 `𝔇₄₂` 标 `MODEL`，规范等变代数同构筛选、单周期硬件标签译码与多字 `(2, ·³)` 范式唯一性标 `OPEN`（`prob-ch38-formula42-natural-isomorphism-and-isa`）。

`discrete-nested-gr-qm-selfref-universe-sandbox`（`OMEGA//NESTED-UNIVERSE`）承接第三十九章 §39.16 `#sec-ch39-discrete-infinitely-nested-unit-cell-universe-gr-qm-selfref-synthesis`（原命题 `A203`）：青色给母层波前、四条直线 `+X` 行相位／渡越轨道、留存的八枚莫顿对角极点 `Δ₈`（`0x9009000000009009`）、`4096 → 8`（`512 : 1`）观察者纤维与四切片总览盘底座行，紫色给膨胀子层、六邻域势阱、沃尔什正振幅、次协调 `¬_K(42) = 42` 配十代不动字 `0x0A95A95A95A95A95` 及量子切片行，品红给物理焦点窗 `[2,4)³`（`0xCC00CC0000000000`）、`(1,1,1)` 高粗糙度核、沃尔什负振幅、`(2,3,6) ↔ (2,3,6)/49`（`−24/25 ↔ +24/25`）紫外—红外穿腰折合与经典引力切片行，琥珀严格只给当前激活位置（`x = 3` 波前箭头与总览盘选中格）。绿色框只列出正文两座定理盒 `thm-ch39-nested-omega-axiom-free-anchors`（八条零公理声明）与 `thm-ch39-nested-cayley-klein-vierbein-anchors`（十四条通用冻结声明）共二十二条基线参照；`256 / 256` `1 : 2` 重整对易、粗糙度 `[0, 2, 8]`、裂项通量 `30 = 30`、直线行渡越 `[6, 16, 6, 4]`、整沃尔什 `64×` 帕塞瓦尔律与 `([Z₀,X₀]|0⟩)₁ = −2`、`[512 × 8]` 纤维、`0x3 → 0xB → 0x7` 闭包及有理凯莱穿腰反射实算标 `NUM`；统一原胞宇宙 `𝔘_Nest64` 与引力／量子／自指三切片类比读法标 `MODEL`，连续洛伦兹各向同性、爱因斯坦—嘉当场方程、玻恩测度与标准模型参数标 `OPEN`（`prob-ch39-nested-lorentz-isotropy-einstein-and-born`）。

`oksg-falsifiable-physical-predictions-sandbox`（`OMEGA//FALSIFIABLE-LAB`）承接第三十九章 §39.17 `#sec-ch39-falsifiable-physical-predictions-vs-continuum-qft-and-flat-lattice`（原命题 `A204`）：青色给 `w = 0` 左组八隅、`343 / 512` 相干背景、嵌套标度不变波速 `2^m / 2^m = 1` 与 `0x69` 偶宇称角、半空间 `0x00000000FFFFFFFF`（`0` 混合卦限，滴答率 `9`）及 `169 ↔ 1/169` 折叠喉核与候选 `2⁻ᵏ` 回声簇，紫色给 `w = 1` 右组八隅与 `popcnt = 32` 棋盘空位，品红给第 16 惰性单态角 `(1,1,1,0)`（`ν_L^c`）、`169 = 13²` 锁定扇区、平铺环二次降速 `16 → 8` 与 `0x69` 奇宇称角、Thue–Morse 奇偶棋盘 `0x6996966996696996`（`8` 混合卦限，滴答率 `1`）及经典发散示意与指数衰减包络，琥珀严格只给当前所选外尔角与铃宕时间游标。绿色框只列出正文两座定理盒 `thm-ch39-falsifiable-omega-axiom-free-anchors`（八条零公理声明）与 `thm-ch39-falsifiable-cayley-klein-vierbein-anchors`（十四条通用冻结声明）共二十二条基线参照；整化规范荷、`343 : 169` 与 `64 : 896 : 3136` 计数、`(0,0,0,64)` 三维沃尔什壳能、`popcnt = 32` 粗糙度对照及 `169 ↔ 1/169` 凯莱反射实算标 `NUM`；五窗口三层候选检验协议 `𝔓_Falsify` 与最小载体排除读法标 `MODEL`，LEP／LHC／Planck／LZ／XENONnT／GRB 090510／Holometer／Cardoso 等实验与理论文献标 `ARGUED`，弱耦合能标 `B_phys`、三维探测器响应传递函数、退相干地板响应律与各阶 `2⁻ᵏ` 回声相对振幅定标标 `OPEN`（`prob-ch39-falsifiable-absolute-scale-and-amplitudes`）。

`stationary-42-horn-torus-eversion-transit-sandbox`（`OMEGA//EVERSION-42`）承接第三十九章 §39.18 `#sec-ch39-stationary-42-horn-torus-eversion-time-blackhole-decay-dynamics`（原命题 `A206`）：白色锚定唯一静止喉口 `42`（`(2,2,2)₄`，双层不动点 `2730 = 0xAAA`），青色给 `X` 轴六拍环流、体素 `7` 上的 `42 · 43 · 58` 相位束、单喉循环时钟计数 `[6, 4, 2, 1]`、黑洞外翻外部辐射海与激发离子 `43 → 46 → 58 → [42] → 58 → 10 → 26` 进动及 `+Z` 射线，品红给 `Y` 轴六拍环流与体素 `6` 上的 `40 · 41` 相位对，紫色给 `Z` 轴六拍环流、其余伴随纤维、静止双枢纽 `(42,42)` 零滴答基线、黑洞亚视界内部核与闭壳层 `21` 惰性基态，琥珀严格只给当前选中的地址对、纤维、驻留负载、释放三元组与跟踪态。绿色框只列出正文两座定理盒 `thm-ch39-eversion42-omega-axiom-free-anchors`（八条零公理声明）与 `thm-ch39-eversion42-cayley-klein-vierbein-anchors`（十四条通用冻结声明）共二十二条结构基线；`4096` 轨道分解、`[8 × 8]` 银幕纤维、`18` 微步驻留计数、`21` 轮位重排对合复原与 `+Z` 单纤维循环由零浮点有限算术实算标 `NUM`；Dupin（1822）—Hopf（1931）—Penrose（1967）、Page & Wootters（1983）、Hawking（1974/1975）—Page（1993）与 Gamow—Gurney & Condon—Weisskopf & Wigner 文献背景标 `ARGUED`；零孔径牛角环面外翻与三大穿喉动力学类比 `𝔈₄₂` 标 `MODEL`，霍金热谱、冯·诺依曼佩奇曲线、指数半衰期与连续 3+1 维场约化标 `OPEN`（`prob-ch39-eversion42-hawking-spectrum-and-decay-rates`）。

`minimal-circular-arc-body-holonomy-chair7-sandbox`（`OMEGA//MINIMAL-ARC-BODY`）承接第二十九章 §29.14 `#sec-ch29-minimal-circular-arc-body-oksg-skeleton-holonomy-chair7`（原命题 `A208`）：青色给十一条球面骨架弧与单位玻璃球壳／主大圆／轴环、第一级子午弧、起始切向量 `w₀ = (0, 1, 0)` 与切平面小方片、内圈向量参考帧及 `Chair7` 喉口 `42` 内的十二弧子极小圆弧体，品红给第二级横向截面圆／扇盘／截面弧与正卦限三弧闭合测地路径 `+X → +Y → +Z → +X`，紫色（辅以受光面片暗底色 `deep`／`blue`／`purple`）给外圈八扇区半角双覆叠带（含 `+1 / −1` 标签）与穿孔 `Chair7` 中成对相消的九段双侧关联内壁弧（`inc = 2 ≡ 0 mod 2`），中性墨色给极点珠、经向与截面两级直角弦线（含截面垂足 `(A/R, B/R, 0)`）、方向箭头、扇区刻度以及 `Chair7` 母子虚线连线与喉口导引环，琥珀严格只给变形卡的选定首弧、双弧合成终点向量与珠点 `P`、平行移动中的切向量与动点、半角带上的旋子箭头与当前圈珠点、穿孔 `Chair7` 显露的三段单侧关联喉领边缘弧（`inc = 1`）与 `42` 标签以及舞台投影手柄 `#stageHandle`，红色严格只给抽屉中的开放物理前沿徽章（`prob-ch29-minimal-arc-body-regge-yangmills-continuum`）。绿色框只列出正文两座定理盒 `thm-ch29-minimal-arc-body-omega-axiom-free-anchors`（八条零公理基线）与 `thm-ch29-minimal-arc-body-cayley-spinor-pinching-anchors`（十四条通用冻结基线，含 `no_continuous_global_section`）共二十二条基线参照并申明其仅担保各自陈述；`BigInt` 双凯莱五元组与三平方恒等式、`6–12–8` 与 `Chair7` `7 × 3 = 21`／`12 = 3 + 9` 关联重数、纯整数平行移动 `w_N` 及利普希茨四元数幂 `q^N` 与 `(1 + k)^N` 实算标 `NUM`；`0 < λ < 1` 相邻面法向径向变形过渡、费米子相位变号读法及穿孔 `Chair7` 下 `π_macro` `Rank 3 / Nullity 9` 虫洞 `42` 子体咬合诠释（闭合 `S²` 对照态单列偶关联链相消 `∂₂[S_oct] = 0`）标 `MODEL`（在页面 `NUM`／`MODEL` 双透镜下与纯关联计数严格分栏）；抽屉 `ARGUED` 框单列 Girard–Gauss–Bonnet 球面角超、Klein–Hatcher 克莱因瓶粘合、Rodrigues–Hamilton–Cayley–Lipschitz–Hurwitz、Levi-Civita–Cartan–Dirac、Regge–Wilson 与 Golomb–Baake & Grimm–Tsiokos 六组文献归属；连续统雷吉—杨-米尔斯作用量恢复、三弧喉领手征费米子输运与规范耦合常数跑动标 `OPEN`。

`layerless-timeless-finite-window-projection-sandbox`（`OMEGA//FINITE-WINDOW-24`）承接第三十八章 §38.56 `#sec-ch38-layerless-timeless-coinductive-ontology-and-finite-window-projections`（原命题 `A214`）：青色给有限位宽卡尺 `W ∈ {6, 12, 18, 24}` 已分辨的窗口内壳槽、`0-bit` 余归纳闭合环以及佩奇—伍特斯条件化读出的单值邻壳轨迹 `s₁(c)`，紫色给四壳单侧克莱因对合 `κ₆` 紫外—红外穿喉闭环、`0xAAAAAA` 全喉静止脊、`8` 枚 `κ₆` 不动态与 `3·K·H = 24` 守恒双曲配比框，品红给归纳高塔显式层号计数器膨胀比特、卡尺外未分辨底板余项 `R_rem ∈ {18, 12, 6, 0}`（折叠微态重数 `[262144, 4096, 64, 1]`）与对称破缺种子 `(0, 1, 0, 2)` 的多值冲突分支，中性墨色给晶格框与基准轨，琥珀严格只给当前选中的卡尺位宽、参考时钟相位 `s₀ = c`、当前 `(K, H)` 配比档与激活控件，红色严格只给抽屉中的开放边界 `OPEN`（`prob-ch38-continuum-wdw-rg-effective-action-and-decoherent-clock`），全页与渲染像素严禁使用绿色（`visualizations.json` 声明 `lean: []`，无绿色依据框）。`0-bit` 种子状态计数、`64` 态 `κ₆` 对合与 `8` 枚不动点、`0xAAAAAA` 与 `0xAC2040` 八元闭合轨道、四壳全等边缘集、显式闭环跃迁／移位零异或漂移 `0x000000`（与打包壳边缘异或严加区分）、`96 / 192` 半填充、固定轨道相位下的卡尺截断谱、八拍关系读出与 `3·K·H = 24` 四组分解标 `NUM`；Aczel—Rutten—Lambek 余代数、DeWitt 无时方程、Page & Wootters（1983）—Giovannetti 等关系时间、Rovelli 关系量子力学与 Wilson 重整化群文献标 `ARGUED`；无层无时有限窗口双投影综合 `𝔚_proj`、未分辨余项质量／热熵读法与 `(8, 1)` 深潜冻结读法标 `MODEL`；`M → ∞` 连续统极限、多胞时钟反作用退相界与自发 `K ↔ H` 重分配下界标 `OPEN`。

`foveated-attention-choice-experience-observer-time-sandbox`（`OMEGA//OBSERVER-IS-TIME`）承接第三十八章 §38.57 `#sec-ch38-foveated-information-inflation-attention-choice-experience-and-observer-is-time`（原命题 `A215`）：青色给最深一层新展开的 `63` 格外围展开层与焦点开口环／四角连线、上排注意力重定中心掩码 `Δ_attn = s ⊕ 42` 置位高块与径向瞄准线、静止晶格上 `0 → 42` 单拍粗直达轨迹管与珠点、六位超立方体中改变 `1–2` 条轴的 `48` 枚中间跃迁顶点以及四壳 `24` 位克莱因环中落入观察窗内的六位环带与 `#trend` 主曲线，紫色给已折叠保留的 `63` 格粗粒化旁支壳层与 `K = 0` 单折叠块、`64` 格状态圆环、静止 `64` 态四进制三维晶格与驻留零拍基线、六位超立方体中三轴皆不动的 `8` 枚静态名词 `Δ₈ = {0, 3, 12, 15, 48, 51, 60, 63}` 与背景边以及落在观察窗外的六位环带，品红给下排旋前自指转向选择掩码 `Δ_steer = 42 ⊕ s` 置位高块、同端点 `0 → 42` 四拍细探索轨迹管 `(0, 2, 10, 21, 42)` 与珠点以及六位超立方体中三轴全变的 `8` 枚全跃迁顶点，中性银白与暗墨色给上下掩码逐位对齐连线、`12` 位基准与旋前目标字置位块、零位低块、终点 `42` 定位环、选中状态关联的六条超立方体边、克莱因环四壳接缝线与观察窗边界导引环以及 `#stops` 比较条、`.strip` 横轴刻度与抽屉 `MODEL` 框，琥珀严格只给当前焦点格、目标扇区 `s`、当前帧珠点、选中状态 `w`、观察窗边界锚点、`#trend` 当前采样点、激活比较按钮／路径芯片与舞台投影拖动手柄 `#stageHandle`，红色严格只给抽屉 `#drawer` 中的开放前沿框 `OPEN`（`prob-ch38-foveated-attention-thermodynamics-and-multi-observer-time-sync`）；本节正文无形式化定理块，登记表 `lean: []`，无绿色依据框。局部图卡对合 `T_s(w) = w ⊕ (s ⊕ 42)`（`T_s² = id`、`T_s(s) = 42`、`T₇(0) = 45`、`T₄₂(0) = 0`）、`63K + 1`（`[1, 64, 127, 190, 253]` 对比 `64⁴ = 16,777,216`）与 `63` 格外围字异或（局部 `42`、原坐标 `s`）、`Δ_steer(s) = 42 ⊕ s = Δ_attn(s)` 的 `64 / 64` 逐位全等与旋后逆旋挂载 `Δ_mount(g) = 42 ⊕ R_{ω,42}⁻¹(g)`（`Δ_mount(0) = 21`）、静止晶格四步零掩码 `(42)`（`0` 拍）与 `(0, 21, 63, 0, 21)`（`4` 拍）及 `0 → 42` 直达 `1` 拍对比探索 `(0, 2, 10, 21, 42)` `4` 拍、`[8, 24, 24, 8]` 变化轴分层（`42` 三轴全变，`0` 与 `63` 三轴皆静）以及 `0xAC2040` 跨 `W ∈ {0, 6, 12, 18, 24}` 系综闭合 `[0, 8, 8, 8, 0]`（对比保留相位逐点读出 `[0, 8, 8, 8, 8]`）实算标 `NUM`；Burt & Adelson（1983）—Guenter 等人（2012）多尺度金字塔与注视点渲染、Lamport（1983/1994）去口吃等价、Wheeler（1983/1990）参与式观察、Page & Wootters（1983）与 Rovelli（1996）关系时间及 Rutten（2000）行为等价文献背景标 `ARGUED`；信息膨胀作为焦点周围分辨率增长、共享掩码读作“注意力 = 选择”、以去口吃经历变化次数计固有时以及依赖有限观察窗与全窗系综闭合约定的“观察者 ≡ 时间”本体综合 `𝔒_time` 标 `MODEL`；耦合晶格移焦热耗散、异策略观察者洛伦兹同步与 `K → ∞` 连续黎曼或芬斯勒度规极限标 `OPEN`。


## 正文里的引用（中英文版本位置与卡名相同）

按章排列；同一章内按正文里出现的先后。

| 章节 | 位置 | 引用 |
| --- | --- | --- |
| 序曲 | §0.1 静态射线图之后的观看角度操作段 | `prelude-dimensions` · `head-on` |
| 序曲 | §0.2 区分圆盘与木桩的投影之后 | `prelude-dimensions` · `shadow` |
| 序曲 | §0.2 静态转盘图之后的两个时刻对照段 | `prelude-dimensions` · `compare` |
| 序曲 | §0.3 静态纬圈图之后的操作段 | `prelude-dimensions` · `latitude` |
| 序曲 | §0.4 解释“更大”指多一维、半径不变之后 | `prelude-dimensions` · `normal` |
| 序曲 | §0.4 静态平均图之后，区分混合与单次测量之后 | `prelude-dimensions` · `average` |
| 序曲 | §0.5 余弦不动点文献注记之后、哲学追问之前 | `prelude-dimensions` · `cosine` |
| 序曲 | 章末回看问题之后 | `prelude-dimensions` 完整实验室 |
| 第一章 | §1.2 快门插图 `ch01-shutter` 之后、“全能属性账本”一段之前 | `pairwise-shutter` · `clicks` |
| 第一章 | §1.3 例 `ex-bloch-six-poles` 之后、“至此，我们已经完成了第一场大扫除”之前 | `qubit-geometry` · `poles` |
| 第二章 | §2.1 “矩阵的迹”一段之后、定义 `def-born-probability` 之前 | `pairwise-shutter` · `turn` |
| 第二章 | §2.3 “这行等式”之后的列表第 2 条（球面正交）之后、第 3 条之前 | `pairwise-shutter` · `right` |
| 第二章 | §2.3 “单比特是唯一‘公平’的情形”一段之后 | `pairwise-shutter` · `random` |
| 第二章 | 文献注记 `rem-gleason-literature` 之后、转入第三章之前 | `pairwise-shutter` 完整实验室 |
| 第三章 | §3.1 题记“给混沌命名……”之后、存在线插图之前 | `repeated-projection` · `twice` |
| 第三章 | §3.1 定理 `thm-unread-fixed-iff` 之后的解读段末 | `repeated-projection` · `fixed` |
| 第三章 | §3.2 单比特勾股算例“反之，当态纯粹躺在赤道平面上……必然归零”之后、“波与粒从不打架”之前 | `repeated-projection` · `perp` |
| 第三章 | §3.2 单比特勾股算例末（“两条直角边”） | `repeated-projection` · `sum` |
| 第三章 | §3.3 “[@ex-malus-three-polarizers] 清晰展示了……”一段之后、“但这里还藏着第一部最深的一个悬念”之前 | `repeated-projection` · `chain` |
| 第三章 | 章末、转入第四章之前 | `repeated-projection` 完整实验室 |
| 第四章 | §4.1 “特别地，当环境彻底分辨了系统的不同分支”一段之后、定理 `thm-nonselective-marginal` 之前 | `bloch-noise` · `shorten` |
| 第四章 | §4.2 捏合投影一段之后、定理 `thm-pinching-pythagorean` 之前 | `bloch-noise` · `pinch` |
| 第四章 | §4.2 相位阻尼一段之后、命题 `prop-phase-damping-decay` 之前 | `bloch-noise` · `dephase` |
| 第四章 | §4.2 振幅阻尼一段之后 | `bloch-noise` · `amp` |
| 第四章 | §4.2 指数包络 $T_2 \le 2T_1$ 一段之后、文献注记 `rem-relaxation-envelope-literature` 之前 | `bloch-noise` · `wide` |
| 第四章 | §4.2 末（“可分辨性只会丢”） | `bloch-noise` · `distance` |
| 第四章 | §4.3 开头一段之后 | `bloch-noise` · `centre` |
| 第四章 | 第一部小结的四条列表之后、“至此，第一重帷幕”一段之前 | `bloch-noise` 完整实验室 |
| 第五章 | §5.2 三明治积两条推导（$v_\perp$ 不动、$v_\parallel$ 合成整角）之后、“这里需要严守”之前 | `zyz-compile` · `sandwich` |
| 第五章 | §5.2 定理 `thm-circle-double-cover-history-lift` 译回旋子的列表（“两整圈”）之后、例 `ex-rotor-two-turns` 之前 | `qubit-geometry` · `turn2` |
| 第五章 | §5.3 全局相位与相对相位的对照之后 | `qubit-geometry` · `phase` |
| 第五章 | §5.4 门图鉴表之前 | `qubit-geometry` · `hadamard` |
| 第五章 | §5.4 门图鉴算例之后、文献注记之前 | `qubit-geometry` · `hzh` |
| 第五章 | 章末、转入第六章之前 | `qubit-geometry` 完整实验室 |
| 第六章 | §6.1 末 | `qubit-geometry` · `half` |
| 第六章 | §6.3 可见度 $V$ 与可区分度 $D$ 的两条定义之后 | `double-slit-marker` · `partial` |
| 第六章 | §6.3 “性质 3 是另一端”与“回到 6.1 节的那一颗比特”两句之后、捏合推论引言之前 | `qubit-geometry` · `area` |
| 第六章 | §6.3 惠勒延迟选择算例 `ex-wheeler-delayed-choice-tradeoff` 之后、文献注记之前（这张卡比较同一未测准备的两种备选读法：路径分组或擦除基分组；`delayed` 只留在完整实验室里） | `double-slit-marker` · `erase` |
| 第六章 | §6.3 文献注记 `rem-englert-greenberger-literature` 之后 | `double-slit-marker` · `mixed` |
| 第六章 | §6.4 | `qubit-geometry` 完整实验室 |
| 第六章 | §6.4 `qubit-geometry` 完整实验室之后，隔一句介绍 `SLIT//MARKER` 的过渡句 | `double-slit-marker` 完整实验室 |
| 第七章 | §7.2 例 `ex-orthogonalization-times` 之前（“把它换成具体哈密顿量的能量涨落”一段末） | `speed-limit-zeno` · `equal` |
| 第七章 | §7.2 例 `ex-orthogonalization-times` 之后，两卡之间隔一句（“三能级的态虽然晚到”） | `speed-limit-zeno` · `three`、`unequal` |
| 第七章 | §7.3 例 `ex-zeno-strobe-freezing` 之后 | `speed-limit-zeno` · `strobe4` |
| 第七章 | §7.3 例 `ex-first-return-qubit` 之后（柱子是 δ = 45°，品红虚线台阶是 δ = 90° 的同一本账；`strobe16` 只留在完整实验室里） | `speed-limit-zeno` · `mean` |
| 第七章 | §7.3 末、转入 §7.4 之前 | `speed-limit-zeno` 完整实验室 |
| 第八章 | §8.1 末（单比特 ln 2 特例之后） | `erasure-ledger` · `pinch` |
| 第八章 | §8.1 例 `ex-channel-data-processing-qubit` 之后、文献注记 `rem-channel-dpi-literature` 之前 | `erasure-ledger` · `dpi` |
| 第八章 | §8.2 定理 `thm-entropy-production-coherence-deletion` 后的解读段末、例 `ex-landauer-one-bit-ledger` 之前 | `erasure-ledger` · `steps` |
| 第八章 | 例 `ex-landauer-one-bit-ledger` 之后、文献注记 `rem-density-matrix-balance-inputs-literature` 之前 | `erasure-ledger` · `cycle` |
| 第八章 | 例 `ex-one-qubit-reservoir-swap-erasure` 之后（§8.2 末） | `erasure-ledger` · `bath` |
| 第八章 | §8.3 定理 `thm-reduced-irreversibility-access-defect` 的证明之后 | `erasure-ledger` · `copy` |
| 第八章 | §8.3 末（文献注记 `rem-landauer-thermodynamic-bridge-literature` 之后、§8.4 之前） | `erasure-ledger` 完整实验室 |
| 第九章 | 章首第二段（“单张平面只能画出一个一维圆周”）之后 | `two-angle-addressing` · `tilt` |
| 第九章 | 两角寻址的两步列表之后、“为什么不需要正交三次”之前 | `two-angle-addressing` · `address` |
| 第九章 | 两角寻址一节末（南北两极的方位角冗余） | `two-angle-addressing` · `pole` |
| 第九章 | 定理 `thm-two-axis-finite-word` 的证明之后 | `two-angle-addressing` · `skew` |
| 第九章 | 该定理契约列表第 2 条之后、Lie–Trotter 一段之前（图注带上共线退化的半句） | `two-angle-addressing` · `narrow` |
| 第九章 | 例 `ex-trotter-two-quarter-turns` 之后、格言之前 | `two-angle-addressing` · `trotter` |
| 第九章 | 命题 `prop-rational-six-axis-cover` 之前 | `two-angle-addressing` · `three` |
| 第九章 | 例 `ex-two-angle-six-axis` 之后 | `two-angle-addressing` · `six` |
| 第九章 | 文献注记 `rem-axes-literature` 之后、转入第十章之前 | `two-angle-addressing` 完整实验室 |
| 第十章 | §10.1 两种转序的两条算式之后、投影算子不对易一段之前 | `berry-loop` · `order` |
| 第十章 | §10.1 文献注记 `rem-berry-pancharatnam-holonomy-literature` 之后 | `berry-loop` · `octant` |
| 第十章 | §10.1 推论 `cor-latitude-complex-overlap` 的解读段末（赤道 $t = \frac{1}{2}$ 一例） | `berry-loop` · `equator` |
| 第十章 | §10.3 文献注记 `rem-hopf-dirac-monopole-literature` 之后、格言之前 | `berry-loop` · `comb` |
| 第十章 | §10.4 例 `ex-octant-berry-gram` 之后 | `berry-loop` · `reverse` |
| 第十章 | 文献注记 `rem-gram-hairy-ball-literature` 之后、章末一段之前 | `berry-loop` 完整实验室 |
| 第十一章 | §11.1 末（文献注记 `rem-rotating-frame-carrier-literature` 之后） | `pulse-area-virtual-z` · `carrier` |
| 第十一章 | §11.2 末（“具有明确面积的几何结构”一段之后） | `pulse-area-virtual-z` · `quarter` |
| 第十一章 | §11.3 开头“非对易展开项就会浮现出来”之后 | `pulse-area-virtual-z` · `order` |
| 第十一章 | §11.4 开头一段之后、文献注记 `rem-virtual-z-scheduling-literature` 之前 | `pulse-area-virtual-z` · `vz` |
| 第十一章 | 文献注记 `rem-virtual-z-scheduling-literature` 之后（第 3 条符号核对） | `pulse-area-virtual-z` · `sign` |
| 第十一章 | 例 `ex-five-ghz-pi-over-two` 之后、文献注记 `rem-pulses-literature` 之前 | `pulse-area-virtual-z` · `gauss` |
| 第十一章 | 文献注记 `rem-pulses-literature` 之后 | `pulse-area-virtual-z` · `detune` |
| 第十一章 | 章末最后一段之后 | `pulse-area-virtual-z` 完整实验室 |
| 第十二章 | 开篇三座高峰第 2 条（参数位移律）之后、第 3 条之前 | `parameter-shift` · `noise` |
| 第十二章 | §泡利转角与精确参数位移 · 文献注记 `rem-parameter-shift-rule-literature` 之前 | `parameter-shift` · `shift` |
| 第十二章 | 文献注记 `rem-parameter-shift-rule-literature` 之后、讲有限步长截断偏差的那句话之后 | `parameter-shift` · `step` |
| 第十二章 | `step` 卡之后、讲两点公式没有这一截偏差的那句话之后（该节末） | `parameter-shift` · `anywhere`，隔一句后是完整实验室 |
| 第十二章 | §赤道集中与贫瘠高原的条件 · 文献注记 `rem-sphere-equator-markov-literature` 之前 | `equator-concentration` · `three`，隔一句后是 `width` |
| 第十二章 | 文献注记 `rem-sphere-equator-markov-literature` 之后 | `equator-concentration` · `bound`，隔一句后是 `twenty` |
| 第十二章 | 推论 `cor-finite-trace-mode-budget` 的证明之后 | `eth-horizon-crossover` · `geometric` |
| 第十二章 | 例 `ex-cluster-shift-and-gradient` 之后、文献注记 `rem-mbqc-gradients-literature` 之前 | `equator-concentration` 完整实验室 |
| 第十三章 | 推论 `cor-chsh-local-commuting-collapse` 后的解读段末（“只要有一方的两次提问不分先后”） | `chsh-dial` · `collinear` |
| 第十三章 | 例 `ex-chsh-spectrum-angle-table` 之后、“面积张满时的天花板”之前 | `chsh-dial` · `sixty` |
| 第十三章 | §45° 余弦与固定 CHSH 极值 · 开头的提问之后、“答案是 45°”之前 | `chsh-dial` · `sweep` |
| 第十三章 | 推论 `cor-fixed-chsh-tsirelson` 的证明之后 | `chsh-dial` · `tsirelson` |
| 第十三章 | 例 `ex-sixteen-deterministic-chsh-tables` 之后、“现在两端都钉住了”之前 | `chsh-dial` · `hidden` |
| 第十三章 | 例 `ex-bell-chsh-45deg` 之后、文献注记 `rem-bell-chsh-literature` 之前 | `chsh-dial` · `arc` |
| 第十三章 | 文献注记 `rem-bell-chsh-literature` 之后（章末） | `chsh-dial` 完整实验室 |
| 第十四章 | Pauli 字一节末（辛奇偶校验和那一条之后、“正交综合征”一节之前） | `syndrome-decoding` · `single` |
| 第十四章 | 正交综合征一节 `OrthogonalSyndromes` 条件的解读段（“绝不串门”）之后 | `syndrome-decoding` · `rooms` |
| 第十四章 | 命题 `prop-orthogonal-syndrome-recovery` 后边界列表第 1 条之后、第 2 条之前 | `syndrome-decoding` · `mix` |
| 第十四章 | 编织一节“三股编织恒等式（Yang–Baxter 方程）”一段之后 | `braiding` · `over` |
| 第十四章 | 交叉映射的定义里“易见 crossingInv(crossing(x, y)) = (x, y)”及三股提升的公式之后、推论 `cor-braid-yang-baxter` 之前 | `braiding` · `inverse` |
| 第十四章 | 推论 `cor-braid-yang-baxter` 的证明之后 | `braiding` · `yb` |
| 第十四章 | 文献注记 `rem-braid-knot-topology-literature` 之后、Markov 一节之前 | `braiding` · `twice` |
| 第十四章 | Markov 一节首段（“闭合编织的着色，就是着色传输的不动点”）之后 | `braiding` · `close` |
| 第十四章 | 稳定化手算一段之后、定义 `def-markov-coloring-equivs` 之前 | `braiding` · `stabilize` |
| 第十四章 | 定理 `thm-quandle-coloring-markov-invariant` 后三条边界的第 3 条（“幂等公理省不得”）之后、例 `ex-fox-three-colorings-markov` 之前 | `braiding` · `rack` |
| 第十四章 | 例 `ex-fox-three-colorings-markov` 之后、文献注记 `rem-alexander-markov-literature` 之前 | `braiding` · `trefoil` |
| 第十四章 | Markov 一节末（“这一半，Lean 已经验证”）之后 | `braiding` 完整实验室 |
| 第十四章 | 例 `ex-repetition-code-syndrome` 之后、文献注记 `rem-error-correction-anyons-literature` 之前 | `syndrome-decoding` · `two`，一句相位翻转的过渡之后是 `phase` |
| 第十四章 | 文献注记 `rem-error-correction-anyons-literature` 之后、转入第十五章之前 | `syndrome-decoding` 完整实验室 |
| 第十五章 | Grover 一节三条边界列表之后 | `grover-reflections` · `sqrt` |
| 第十五章 | `sqrt` 之后一句（“整数步只能逼近 π/2”）之后 | `grover-reflections` · `over` |
| 第十五章 | Grover 一节末（第十六章消除过冲一句之后、相位反冲一节之前） | `grover-reflections` 完整实验室 |
| 第十五章 | 相位反冲一节开头一段（“相位齿轮”）之后 | `phase-gears` · `basis` |
| 第十五章 | 命题 `prop-finite-character-cancellation` 的解读（相消与相长两条）之后、归一化提醒之前 | `phase-gears` · `cancel` |
| 第十五章 | 归一化提醒之后、有限周期采样一节之前 | `phase-gears` · `four` |
| 第十五章 | 推论 `cor-finite-poisson-period` 的证明之后一句（“$m = 32$、周期 $r = 8$”）之后、文献注记 `rem-shor-divisibility-boundary-literature` 之前 | `phase-gears` · `dual` |
| 第十五章 | 文献注记 `rem-shor-divisibility-boundary-literature` 之后、四步算例之前 | `phase-gears` · `leak` |
| 第十五章 | 例 `ex-grover-four-shor-fifteen` 之后，依次在回看第一步（$N = 4$、$N = 8$）与由峰读阶的句子之后，文献注记 `rem-grover-qft-shor-literature` 之前 | `grover-reflections` · `four`、`eight`，`phase-gears` · `read`（各隔一句；`phase-gears` · `read` 前隔两句） |
| 第十五章 | 章末文献注记 `rem-grover-qft-shor-literature` 之后、转入第十六章之前 | `phase-gears` 完整实验室 |
| 第十六章 | 图上游走一节 $c_*$ 定义之后、“为了衡量 $n$ 步游走波函数”之前 | `walk-spreading` · `fifty` |
| 第十六章 | “下面的引理……证明：对一切圈长 $p \ge 1$”一段之后、引理 `lemma-symmetric-coin-walk` 之前 | `walk-spreading` · `ring` |
| 第十六章 | 引理 `lemma-symmetric-coin-walk` 的证明之后、“两条概念边界”列表之前 | `walk-spreading` · `coin` |
| 第十六章 | “两条概念边界”列表之后、文献注记 `rem-qsvt-walks-literature` 之前 | `walk-spreading` · `width` |
| 第十六章 | 文献注记 `rem-qsvt-walks-literature` 之后（图上游走一节末） | `walk-spreading` 完整实验室 |
| 第十六章 | 有限门字一节列表第 2 条（固定初态的可达轨道 𝒮_L）之后、第 3 条之前 | `gate-word-polytope` · `one` |
| 第十六章 | 有限门字一节列表第 3 条（凸包与测地多面体）之后、第 4 条之前 | `gate-word-polytope` · `six` |
| 第十六章 | 有限门字一节列表第 4 条（覆盖半径与径向支撑间隙）之后、第 5 条之前 | `gate-word-polytope` · `nearest` |
| 第十六章 | 有限门字一节列表第 5 条（刘徽“三维割圆术”）之后、编译误差一节之前 | `sphere-escape` · `zu` |
| 第十六章 | 例 `ex-finite-ht-polytope` 之后、文献注记 `rem-solovay-kitaev-literature` 之前 | `gate-word-polytope` · `three` |
| 第十六章 | 文献注记 `rem-solovay-kitaev-literature` 之后、章末收束段之前 | `gate-word-polytope` · `shrink` |
| 第十六章 | 章末收束段之后（全章最后） | `gate-word-polytope` 完整实验室 |
| 第十七章 | §17.1 圆与双曲线的对照列表及章图之后、定理 `thm-hyperbolic-norm` 引言之前 | `rapidity-lightcone` · `circle` |
| 第十七章 | 例 `ex-rapidity-three-fifths` 之后、§17.2 之前 | `rapidity-lightcone` · `boost` |
| 第十七章 | 引理 `lemma-null-cone-spatial` 证明后的解读段（“双向卡尺”）之后 | `rapidity-lightcone` · `caliper` |
| 第十七章 | §17.3 边界列表第 2 条的保形比例公式之后、“必须额外独立施加尺度归一化条件”一段之前 | `rapidity-lightcone` · `cone` |
| 第十七章 | “必须额外独立施加尺度归一化条件”一段之后、格言之前 | `rapidity-lightcone` · `scale` |
| 第十七章 | 例 `ex-two-worldline-segments` 之后 | `rapidity-lightcone` · `twins` |
| 第十七章 | `twins` 之后一句（“例末沿光锥零线的那种位移……”）之后 | `rapidity-lightcone` · `light` |
| 第十七章 | `light` 之后一句（“推到去程旅行者的参考系，再数一遍刻度”）之后 | `rapidity-lightcone` · `frames` |
| 第十七章 | 章末“在下一章……”一段之后（视频在“至此……”一段之后） | `rapidity-lightcone` 完整实验室 |
| 第十八章 | 选定生成树一节规范变换公式之后、“为什么单个边相位……”一段之前 | `lattice-gauge-loop` · `twist` |
| 第十八章 | 闭合回路一节列表第 1 条（弦的基本闭合回路）之后、第 2 条之前 | `lattice-gauge-loop` · `chord` |
| 第十八章 | 闭合回路一节“开放树路径相位也……成为严格的规范不变量”一段之后 | `lattice-gauge-loop` · `anchor` |
| 第十八章 | 推论 `cor-anchored-phase-classification` 的证明之后、格言之前 | `lattice-gauge-loop` · `two` |
| 第十八章 | 格言（“未受锚点锁定的自由树枝相位可由局部规范变换抹平”）之后 | `lattice-gauge-loop` · `tree` |
| 第十八章 | 例 `ex-plaquette-phase` 之后、章末收束段之前 | `lattice-gauge-loop` · `plaquette` |
| 第十八章 | 章末收束段之后 | `lattice-gauge-loop` 完整实验室 |
| 第十九章 | 纠缠层级一节“如上图左栏（Panel I）所示”一段（MERA 瓶颈、一般网络最大流不一定等于最小割）之后 | `layered-network-cut` · `one` |
| 第十九章 | `one` 之后一句（“把区间从一格加长到连续四格……”）之后 | `layered-network-cut` · `four` |
| 第十九章 | 锥域一节“最小割公式自动脱去外层的 $3ac$”一段之后、推论 `cor-bridge-cone-mincut` 之前 | `eth-horizon-crossover` · `narrow` |
| 第十九章 | 文献注记 `rem-ryu-takayanagi-literature` 之后 | `layered-network-cut` · `grow` |
| 第十九章 | `grow` 之后一句（“区间不止一段时，候选割也不止一道”）之后、章末收束段之前 | `layered-network-cut` · `two` |
| 第十九章 | 章末收束段之后 | `layered-network-cut` 完整实验室 |
| 第二十章 | 定理 `thm-open-circuit-min-depth` 的证明之后、“请严格注意”一段之前 | `complexity-growth` · `floor` |
| 第二十章 | 例 `ex-open-circuit-depths` 之后、§黑洞内部与复杂度—体积猜想之前 | `complexity-growth` · `eight` |
| 第二十章 | 引理 `lemma-open-circuit-depth-refutation` 的证明之后、“必须严格声明”一段之前 | `complexity-growth` · `eleven` |
| 第二十章 | 文献注记 `rem-complexity-growth-literature` 之后 | `complexity-growth` · `saturate` |
| 第二十章 | `saturate` 之后一句（“把同一个 8 比特随机电路接着往后走……”）之后、猜想 `conj-complexity-equals-volume` 之前 | `complexity-growth` · `ceiling` |
| 第二十章 | 猜想 `conj-complexity-equals-volume` 之后、§纠缠桥与 ER=EPR 之前 | `complexity-growth` · `cv` |
| 第二十章 | 例 `ex-cnot-and-cycle-bounds` 之后、P/NP 的提问之前 | `complexity-growth` 完整实验室 |
| 第二十一章 | §21.2 “对角线 g 的取值永远跟第 a 号解码器算出的结果唱反调”一段之后、“由此，在 Lean 模块 `DiagonalTopologicalEscape` 中”之前 | `sphere-escape` · `diagonal` |
| 第二十一章 | §21.2 例 `ex-cantor-godel-diagonal-table` 之后、“这正是抽象对角线不动点模式”一段之前 | `sphere-escape` · `split` |
| 第二十一章 | §21.2 例 `ex-cantor-godel-diagonal-table` 后“连同地址空间一起向外扩容”一段之后 | `sphere-escape` · `absorb` |
| 第二十一章 | §21.3 “下界可以直接读成几何量”一段之后、“有限门计数的硬下界”之前 | `sphere-escape` · `pointer` |
| 第二十一章 | §21.3 末 | `sphere-escape` · `liuhui` |
| 第二十一章 | §21.4 插图 `ch21-angle-defect` 之后“图里只有十二个顶点”一段之后 | `hairy-ball-normal-escape` · `defect` |
| 第二十一章 | §21.4 “零点可以推着走、可以合并”一段之后 | `hairy-ball-normal-escape` · `merge` |
| 第二十一章 | §21.4 “零点除不掉，是因为箭头被要求贴在切平面里”一段之后 | `hairy-ball-normal-escape` · `escape` |
| 第二十一章 | §21.4 “下面的完整实验室把这几幅画放在一起”一句之后、“把上述微分拓扑文献注记”一段之前 | `hairy-ball-normal-escape` 完整实验室 |
| 第二十一章 | §21.4 末 | `sphere-escape` 完整实验室 |
| 第二十二章 | §22.1 单根素数轴的等比级数一段（“合二为一”）之后、`classicalZeta` 约定之前 | `euler-product-sieve` · `two` |
| 第二十二章 | §22.2 “s → 1⁺ 时放大因子 p/(p − 1) 累积发散”一段之后、引理 `lem-riemann-zeta-residue-one` 之前 | `euler-product-sieve` · `near` |
| 第二十二章 | 推论 `cor-dirichlet-sum-eq-euler-product` 的证明之后、“加法里的同一个窍门”之前 | `euler-product-sieve` · `all` |
| 第二十二章 | 例 `ex-prime-log-orthogonality-and-sieve` 之后 | `euler-product-sieve` · `five` |
| 第二十二章 | §22.3 “首项裂缝……生长之门”一段之后、`sphere-escape` · `thirteen` 之前 | `euler-product-sieve` · `thirtyone` |
| 第二十二章 | §22.3 `thirtyone` 之后一句（“欧几里得的那一招”）之后、格言之前 | `sphere-escape` · `thirteen` |
| 第二十二章 | §22.3 格言之后、§22.4 之前 | `euler-product-sieve` 完整实验室 |
| 第二十二章 | §22.4 “结论 3 有一个立即的推论”一段（零点四个一组）之后 | `critical-mirror` · `quartet` |
| 第二十二章 | §22.4 凯莱坐标的反演一段与 |w|² − 1 的公式之后、例 `ex-cayley-unit-circle-zeros` 之前 | `critical-mirror` · `cayley` |
| 第二十二章 | 例 `ex-cayley-unit-circle-zeros` 之后 | `critical-mirror` · `thin` |
| 第二十二章 | 例 `ex-quartic-mock-quartet` 之后 | `critical-mirror` · `quartic` |
| 第二十二章 | 说明反射与共轭不足以定位零点、指向冻结 RH 定理的一段之后、罗宾不等式一段之前 | `critical-mirror` 完整实验室 |
| 第二十二章 | §22.4.1 绝对收敛域的有限相量说明之后 | `zeta-spectrum-lab` · `domain` |
| 第二十二章 | §22.4.1 有限和与解析延拓的区别之后 | `zeta-spectrum-lab` · `partial` |
| 第二十二章 | §22.4.1 素数幂阶梯与有限零点谱说明之后 | `zeta-spectrum-lab` · `powers` |
| 第二十二章 | §22.4.1 末 | `zeta-spectrum-lab` 完整实验室 |
| 第二十三章 | §23.1 艾森斯坦整数环引言段（“让我们先考察复平面上最对称的二维晶格”）之后、Lean 模块说明之前 | `norm-lattice` · `hex` |
| 第二十三章 | §23.1 末段（“同一颗六角范数球在不同斜交基底下的投影”）之后、§23.2 之前 | `norm-lattice` · `skew` |
| 第二十三章 | 引理 `lem-qform-discriminant` 的证明之后、“由于剪切变换……”一段之前 | `norm-lattice` · `shear` |
| 第二十三章 | 推论 `cor-qform-range-eq-eisnorm` 的证明之后、转入黄金整数一段之前 | `norm-lattice` · `range` |
| 第二十三章 | 定义 `def-golden-int-and-norm` 之后、代数迹一段之前 | `norm-lattice` · `norm` |
| 第二十三章 | 命题 `prop-pell-form-eq-four-mul-norm` 的证明之后 | `norm-lattice` · `pell` |
| 第二十三章 | 佩尔—卢卡斯—斐波那契锁定一段（“当且仅当……$(\pm L_n, \pm F_n)$”）之后、例 `ex-eisenstein-and-golden-pell-lattice` 引言之前 | `norm-lattice` · `units` |
| 第二十三章 | §23.2 末（例 `ex-eisenstein-and-golden-pell-lattice` 之后、§23.3 之前） | `norm-lattice` 完整实验室 |
| 第二十四章 | §24.3 推论 `cor-golden-fixed-point-unique` 的证明之后、“为什么是 1 + 1/x”一段之前 | `fixed-point-convergence` · `golden` |
| 第二十四章 | §24.4 文献注记 `rem-banach-dottie-hairy-ball-literature` 之后、猜想 `conj-schanuel-dottie` 之前 | `fixed-point-convergence` · `far` |
| 第二十四章 | §24.5 三个问题列表第 1 条之后、第 2 条之前 | `fixed-point-convergence` · `rate` |
| 第二十四章 | §24.5 三个问题列表第 2 条之后、第 3 条之前 | `fixed-point-convergence` · `newton` |
| 第二十四章 | 文献注记 `rem-dottie-convergent-residual-literature` 之后“回到第一问的答案”一句之后、例 `ex-dottie-rate-newton-rational` 之前 | `fixed-point-convergence` · `circle` |
| 第二十四章 | 例 `ex-dottie-rate-newton-rational` 之后、“最后一张表说明”一段之前 | `fixed-point-convergence` · `rational` |
| 第二十四章 | “二十三等分的尺子……一千等分的尺子没有”一段之后、“有理读数永远对不准”之前 | `fixed-point-convergence` · `ruler` |
| 第二十四章 | “有限步的观察者看到的是闭合的多边形”一段之后、“双螺旋对应”小节之前 | `fixed-point-convergence` 完整实验室 |
| 第二十四章 | §24.5 双螺旋对应小节 · 等臂转向一段之后、文献注记 `rem-dottie-fibonacci-spiral-literature` 之前 | `dottie-fibonacci-spirals` · `whirl` |
| 第二十四章 | §24.5 双螺旋对应小节 · 一维加法与二维勾股守恒对偶一段之后 | `dottie-fibonacci-spirals` · `pythagoras` |
| 第二十四章 | §24.5 双螺旋对应小节 · 向心径向切角 α 一段之后 | `dottie-fibonacci-spirals` · `tilt` |
| 第二十四章 | §24.5 双螺旋对应小节 · 渐近自相似放大一段之后 | `dottie-fibonacci-spirals` · `zoom` |
| 第二十四章 | §24.5 末（转入 §24.6 之前） | `dottie-fibonacci-spirals` · `twin` |
| 第二十四章 | 章末（第六部小结最后一段之后） | `dottie-fibonacci-spirals` 完整实验室 |
| 第二十五章 | §三比特刀片掩码一节的掩码表之后、“在这套 3 比特编码下”之前 | `blade-multiplication` · `square` |
| 第二十五章 | 两条位运算定律的列表之后、“请特别注意”之前 | `blade-multiplication` · `e2e1` |
| 第二十五章 | “请特别注意”下第一条（伪标量 $I_3$）之后、第二条（两比特辛泡利字）之前 | `blade-multiplication` · `pseudo` |
| 第二十五章 | 例 `ex-pauli-words-xor-sign-table` 之后、§零依赖 Python 3 引擎之前 | `blade-multiplication` · `pauli` |
| 第二十五章 | 例 `ex-xor-pauli-table` 之后、文献注记 `rem-clifford-stabilizer-literature` 之前 | `blade-multiplication` · `vector` |
| 第二十五章 | 文献注记 `rem-clifford-stabilizer-literature` 之后、转入第二十六章之前 | `blade-multiplication` 完整实验室 |
| 第二十六章 | 夹心积一节两条列表（$v_\parallel$ 不动、$v_\perp$ 合成整角）之后、“更美妙的是”之前 | `zyz-compile` · `sandwich` |
| 第二十六章 | 夹心积一节末（“折叠成唯一一枚四分量偶多重向量”）之后、Python 一节之前 | `zyz-compile` · `chain` |
| 第二十六章 | 例 `ex-zyz-compilation-trace` 之后、文献注记 `rem-zyz-euler-compilation-literature` 之前 | `zyz-compile` · `h` |
| 第二十六章 | 文献注记 `rem-zyz-euler-compilation-literature` 之后、章末收束段之前 | `zyz-compile` · `fold`，隔一句讲 2 arccos 0.829592 ≈ 67.9° 的正文后是完整实验室 |
| 第二十九章 | 第二幕末 | `pythagoras-number-escape` · `hippasus` |
| 第二十九章 | 第一座桥“表盘立刻说明线素数写不成两平方和”一段之后 | `pythagoras-number-escape` · `seven` |
| 第二十九章 | 定理 `thm-ch29-face-prime-two-squares` 证明后“几何上，p = a² + b² 说的是半径 √p 的圆穿过格点”一段之后 | `pythagoras-number-escape` · `five` |
| 第二十九章 | 第一座桥手工推导 3（线素数的负佩尔方程无解）之后 | `pythagoras-number-escape` · `locked` |
| 第二十九章 | 第二座桥文献注记 `rem-ch29-elliptic-torus-literature` 之后 | `hairy-ball-normal-escape` · `torus` |
| 第二十九章 | 第三座桥文献注记 `rem-ch29-hasse-gauss-literature` 之后 | `pythagoras-number-escape` · `count` |
| 第二十九章 | 文献注记 `rem-ch29-arithmetic-geometry-literature` 之后 | `pythagoras-number-escape` · `sato` |
| 第二十九章 | 第三座桥末 | `pythagoras-number-escape` 完整实验室 |
| 第二十九章 | 第一层末 | `timeless-causal-crystal` · `crystal` |
| 第二十九章 | 第二层 $\det G \ge 0$ 公式之后 | `timeless-causal-crystal` · `impossible` |
| 第二十九章 | 第四层第 1 条（格拉姆椭圆体）之后 | `gram-causal-elliptope` · `elliptope` |
| 第二十九章 | 第四层第 2 条（半正定矩阵补全）之后 | `gram-causal-elliptope` · `narrow` |
| 第二十九章 | 第四层第 2 条之后、承接句“反过来，若硬把新的内积坐标填到泡泡之外……”之后 | `gram-causal-elliptope` · `violate` |
| 第二十九章 | 第四层观察者对照表之后、承接句“表的另一端是零记忆的瞬时观察者……”之后 | `timeless-causal-crystal` · `right` |
| 第二十九章 | 相干与双端握手一节 · 一 定理 `thm-ch29-coherence-complement-and-pinching` 解读段之后 | `coherence-handshake-causality` · `boolean-illusion` |
| 第二十九章 | 相干与双端握手一节 · 二 定理 `thm-ch29-born-handshake-and-phase-fairness` 解读段之后 | `coherence-handshake-causality` · `born-handshake` |
| 第二十九章 | 相干与双端握手一节 · 三 文献注记 `rem-ch29-transactional-tsvf-eraser-literature` 后第一段（驻相折射扇）之后 | `coherence-handshake-causality` · `feynman-stationary` |
| 第二十九章 | 相干与双端握手一节 · 三 第二段（未来选基擦除分拣与弱值边界）之后 | `coherence-handshake-causality` · `tsvf-eraser` |
| 第二十九章 | 相干与双端握手一节 · 三 第三段（三时刻格拉姆首尾置换）之后 | `coherence-handshake-causality` · `gram-symmetry` |
| 第二十九章 | 相干与双端握手一节 · 四 定理 `thm-ch29-double-cover-fates-and-dottie` 解读段之后 | `coherence-handshake-causality` · `paradox-cancel` |
| 第二十九章 | 相干与双端握手一节末（注记 `rem-ch29-coherence-causality-comparison` 之后、本章小结之前） | `coherence-handshake-causality` 完整实验室 |
| 第二十九章 | 本章小结第一段之后 | `gram-causal-elliptope` 完整实验室 |
| 第二十九章 · §29.14 | §29.14.1 第 1 条末（式 (29.14.2) 双圆弧有理球面五元组与 $A^2 + B^2 + C^2 \equiv R^2$ 段之后、第 2 条之前） | `minimal-circular-arc-body-holonomy-chair7-sandbox` · `two-arc-cayley-rational-sphere-cascade` |
| 第二十九章 · §29.14 | §29.14.2 末（第 3 条 $\chi(\mathcal{S}_{\mathrm{oct}}) = 2$ 对比 $\mathbb{RP}^2$ 与 $\mathcal{K}_{16}$ 段之后、§29.14.3 之前） | `minimal-circular-arc-body-holonomy-chair7-sandbox` · `flat-cube-to-12arc-minimal-body-morph` |
| 第二十九章 · §29.14 | §29.14.3 第 1 条末（式 (29.14.4) 正卦限三弧环 $+90^\circ$ 测地平行移动和乐段之后、第 2 条之前） | `minimal-circular-arc-body-holonomy-chair7-sandbox` · `octant-loop-90deg-vector-holonomy` |
| 第二十九章 · §29.14 | §29.14.3 第 2 条末（式 (29.14.5) 利普希茨四元数 $-64$ 与 $+4096$ 双覆叠段之后、第 3 条之前） | `minimal-circular-arc-body-holonomy-chair7-sandbox` · `spinor-quat-minus64-plus4096-double-cover` |
| 第二十九章 · §29.14 | §29.14.3 末（平直正方体对比极小圆弧体六维总表之后、§29.14.4 之前） | `minimal-circular-arc-body-holonomy-chair7-sandbox` · `punctured-chair7-throat42-3plus9-split` |
| 第二十九章 · §29.14 | §29.14 末（全章收官转入第三十章段落之后） | `minimal-circular-arc-body-holonomy-chair7-sandbox` 完整实验室 |
| 第三十章 | 第一节 · 2 列表（两道几何视界）之后 | `timeless-causal-crystal` · `thread` |
| 第三十章 | 文献注记 `rem-ch30-query-sos-literature` 之后 | `timeless-causal-crystal` · `sos` |
| 第三十章 | “$P$ 是场，$NP$ 是线”一节 · 1 的列表（离丝寻线）之后 | `timeless-causal-crystal` · `wilderness` |
| 第三十章 | 文献注记 `rem-ch30-karmarkar-kasteleyn-literature` 之后 | `timeless-causal-crystal` · `field` |
| 第三十章 | “$P$ 是场，$NP$ 是线”一节末（“这八个字……”一段之后） | `timeless-causal-crystal` 完整实验室 |
| 第三十章 | ETH 一节 · 1 末（张量关联场） | `eth-horizon-crossover` · `bridge` |
| 第三十章 | 例 `ex-ch30-galactic-crossover-scale` 之后 | `eth-horizon-crossover` · `atoms` |
| 第三十章 | 例 `ex-ch30-galactic-crossover-scale` 后三点启示的第一条（银河算法）之后 | `eth-horizon-crossover` · `constant` |
| 第三十章 | ETH 一节末 | `eth-horizon-crossover` 完整实验室 |
| 第三十章 | 纳维—斯托克斯一节 · 1 末（兰姆恒等式） | `navier-stokes-p-np` · `vortex` |
| 第三十章 | 文献注记 `rem-ch30-vorticity-transport-literature` 之后 | `navier-stokes-p-np` · `strain` |
| 第三十章 | 纳维—斯托克斯一节 · 2 列表第 1 条（二维平面情形）之后、第 2 条之前 | `navier-stokes-p-np` · `flat` |
| 第三十章 | 定理 `thm-ch30-vortex-polygon-spectrum` 的证明后“四个因子是四类运动”一段之后 | `vortex-polygon` · `hexagon` |
| 第三十章 | 命题 `prop-ch30-vortex-polygon-neutral-drift` 的证明后“$c_0$ 是整个多边形绕原点的无穷小转动”一段之后 | `vortex-polygon` · `drift` |
| 第三十章 | 文献注记 `rem-ch30-navier-stokes-forced-literature` 之后、猜想 `conj-coda-navier-stokes-regularity` 之前 | `navier-stokes-p-np` · `burgers` |
| 第三十章 | 猜想 `conj-coda-navier-stokes-regularity` 之后 | `navier-stokes-p-np` · `runaway` |
| 第三十章 | 定理 `thm-coda-quadratic-advection-no-closure` 的证明之后 | `navier-stokes-p-np` · `mixed` |
| 第三十章 | 纳维—斯托克斯一节末 | `navier-stokes-p-np` 完整实验室 |
| 第三十章 | 原有场与线讨论末、新增纠缠一节之前 | `vortex-polygon` 完整实验室 |
| 第三十章 | “量子纠缠、$P=NP$、熵”一节 · 1 末（勾股守恒与偏迹边缘） | `entanglement-entropy-complexity` · `pythagoras` |
| 第三十章 | “量子纠缠、$P=NP$、熵”一节 · 2 数学边界段之后、拓扑切换对比段之前 | `entanglement-entropy-complexity` · `arealaw` |
| 第三十章 | “量子纠缠、$P=NP$、熵”一节 · 2 末（双桥对八桥对比段之后） | `entanglement-entropy-complexity` · `volumelaw` |
| 第三十章 | 文献注记 `rem-ch30-entanglement-entropy-complexity-literature` 后的引出段之后 | `entanglement-entropy-complexity` · `bellcut` |
| 第三十章 | “量子纠缠、$P=NP$、熵”一节 · 3 末（抬起偏迹刀片辨析段之后） | `entanglement-entropy-complexity` · `globaljoint` |
| 第三十章 | “量子纠缠、$P=NP$、熵”一节 · 4 特征角度对照表之后 | `entanglement-entropy-complexity` · `dottie` |
| 第三十章 | “量子纠缠、$P=NP$、熵”一节末（16 比特舞台引出段之后） | `entanglement-entropy-complexity` 完整实验室 |
| 第三十一章 | §31.1 “丈量互易”列表之后 | `quantum-fairness-ledger` · `haar` |
| 第三十一章 | §31.1 零免费午餐账本三项列表之后 | `quantum-fairness-ledger` · `tradeoff` |
| 第三十一章 | §31.2 列表第 1 项（不可克隆内积判据）之后 | `quantum-fairness-ledger` · `cloning` |
| 第三十一章 | §31.2 列表第 2 项（贝尔边缘）之后、定理 `thm-ch31-seat-pythagorean-monogamy-fairness` 的引言之前 | `quantum-fairness-ledger` · `bell` |
| 第三十一章 | 文献注记 `rem-ch31-ckw-monogamy-literature` 之后 | `quantum-fairness-ledger` · `wstate`，一句过渡，再 `ghz` |
| 第三十一章 | 文献注记 `rem-ch31-weyl-window-equidistribution-literature` 之后 | `quantum-fairness-ledger` · `ergodic` |
| 第三十一章 | “看清了这一长程图景”一段之后、五重公平总表之前 | `quantum-fairness-ledger` 完整实验室 |
| 第三十一章 | §31.4.1 定理 `thm-ch31-helix-readout-progress` 后的同族定理解读段之后 | `fairness-square-uncertainty-expansion` · `helix-shadow` |
| 第三十一章 | §31.4.1 末（定理 `thm-ch31-truncation-strong-vs-uniform` 后的并置解读段之后） | `fairness-square-uncertainty-expansion` · `horizon-limit` |
| 第三十一章 | §31.4.2 第一步末（定理 `thm-ch31-phase-polynomial-quadratic` 后的解读段之后） | `fairness-square-uncertainty-expansion` · `fair-square` |
| 第三十一章 | §31.4.2 第二步末（定理 `thm-ch31-diagonal-phase-blindness` 后的解读段之后） | `fairness-square-uncertainty-expansion` · `phase-fold` |
| 第三十一章 | §31.4.2 第三步末（文献注记 `rem-ch31-jvn-gleason-robertson-literature` 后的总结段之后） | `fairness-square-uncertainty-expansion` · `uncertainty-wedge` |
| 第三十一章 | §31.4.3 文献注记 `rem-ch31-krylov-euclid-literature` 后的时间扩张诠释段之后、四命题总表之前 | `fairness-square-uncertainty-expansion` · `time-expand` |
| 第三十一章 | §31.4 末（全章末尾） | `fairness-square-uncertainty-expansion` 完整实验室 |
| 第三十二章 · §32.1 | `ch32-s01-axiom-of-comparison.md` 预算圆改写光锥与比较预算守恒段之后 | `comparison-oisc-engine` · `budget-cone` |
| 第三十二章 · §32.2 | `ch32-s02-oisc-comparison-engine.md` 求同与求异双通道列表之后 | `comparison-oisc-engine` · `oisc` |
| 第三十二章 · §32.2 | `ch32-s02-oisc-comparison-engine.md` 六重涌现第（一）项（量子概率与海森堡测不准）之后 | `comparison-oisc-engine` · `uncertainty` |
| 第三十二章 · §32.2 | `ch32-s02-oisc-comparison-engine.md` 六重涌现第（二）项（三维空间与三维八角盒）之后 | `comparison-oisc-engine` · `emergence` |
| 第三十二章 · §32.2 | `ch32-s02-oisc-comparison-engine.md` 六重涌现第（三）项（时间流逝与正交开维）之后 | `comparison-oisc-engine` · `time-axis` |
| 第三十二章 · §32.2 | `ch32-s02-oisc-comparison-engine.md` 六重涌现第（五）项（快表记忆化）之后、第（六）项之前 | `comparison-oisc-engine` · `lookup` |
| 第三十二章 · §32.3 | `ch32-s03-axioms-as-corollaries.md` 五大基础公理推论与桥接总表之后、转入 §32.4 之前 | `comparison-oisc-engine` 完整实验室 |
| 第三十二章 · §32.4 | `ch32-s04-generative-laws.md` 三条创生律列表之后、定理 `thm-ch32-generative-self-reference-and-zeckendorf` 引言之前 | `unified-field-slice` · `polytope` |
| 第三十二章 · §32.4 | `ch32-s04-generative-laws.md` 文献注记 `rem-ch32-generative-laws-dottie-literature` 之后 | `unified-field-slice` · `fixedpoint` |
| 第三十二章 · §32.4 | `ch32-s04-generative-laws.md` 末（统一场横纵双螺旋分工列表之后、转入 §32.5 之前） | `dottie-fibonacci-spirals` · `division` |
| 第三十二章 · §32.5 | `ch32-s05-physical-fields-and-six-domains.md` 列表第 1 条（物质旋量与狭义相对论）之后、第 2 条之前 | `unified-field-slice` · `photon` |
| 第三十二章 · §32.5 | `ch32-s05-physical-fields-and-six-domains.md` 列表第 2 条（规范相互作用与环路残差）之后、第 3 条之前 | `unified-field-slice` · `plaquette` |
| 第三十二章 · §32.5 | `ch32-s05-physical-fields-and-six-domains.md` 列表第 3 条（全息热力学引力与视界）之后、第 4 条之前 | `unified-field-slice` · `horizon` |
| 第三十二章 · §32.5 | `ch32-s05-physical-fields-and-six-domains.md` 定理 `thm-ch32-null-cone-holonomy-and-holographic-cut` 的证明之后 | `lattice-gauge-loop` · `anchor` |
| 第三十二章 · §32.5 | `ch32-s05-physical-fields-and-six-domains.md` 末（文献注记 `rem-ch32-six-domain-isomorphism-table` 之后、转入 §32.6 之前） | `unified-field-slice` 完整实验室 |
| 第三十二章 · §32.6 | `ch32-s06-meta-unification-and-icosian-bridge.md` 三根诊断轴列表之后、“在逐一检阅四大理论阵营之前”之前 | `meta-unification-compass` · `cube` |
| 第三十二章 · §32.6 | `ch32-s06-meta-unification-and-icosian-bridge.md` 文献注记 `rem-ch32-icosian-e8-literature` 之后，各隔一句承上启下的话 | `meta-unification-compass` · `icosians`、`e8`、`fold` |
| 第三十二章 · §32.6 | `ch32-s06-meta-unification-and-icosian-bridge.md` 文献注记 `rem-ch32-eight-programs-literature` 之后（隔一句话） | `meta-unification-compass` · `camps` |
| 第三十二章 · §32.6 | `ch32-s06-meta-unification-and-icosian-bridge.md` 末段“……看见了整座宇宙。”之后 | `meta-unification-compass` · `crystal` |
| 第三十二章 · §32.6 | `ch32-s06-meta-unification-and-icosian-bridge.md` 末尾（全章收束） | `meta-unification-compass` 完整实验室 |
| 第三十三章 | “互指单调锁死”一节列表第 1 条（独自闭门内省）之后、第 2 条之前 | `mutual-observer-attractors` · `alone` |
| 第三十三章 | 例 `ex-ch33-mutual-cosine-monotonic-lock` 之后、“对照……轨迹账本”一段之前 | `mutual-observer-attractors` · `round` |
| 第三十三章 | “两人起点不同时也是如此”一段之后、“接受窗交集”一节之前 | `mutual-observer-attractors` · `apart` |
| 第三十三章 | 文献注记 `rem-ch33-rt-reconnection-ckw-literature` 之后、“把窗口交集体积……合拢”一段之前 | `mutual-observer-attractors` · `transition` |
| 第三十三章 | 三种相互吸引列表之后、“这便彻底解开”一段之前 | `mutual-observer-attractors` · `connected` |
| 第三十三章 | “进入下一节审视多观察者群体的去相干共识之前”一段之后、`#sec-ch33-consensus-decoherence-pointer` 之前 | `mutual-observer-attractors` 完整实验室 |
| 第三十三章 | `#sec-ch33-consensus-tensor-axis` 各向同性迷雾导引段之后、定理 `thm-ch33-consensus-quadratic-and-gram` 之前 | `observer-consensus-decoherence` · `isotropic-fog` |
| 第三十三章 | `#sec-ch33-consensus-tensor-axis` 末（定理 `thm-ch33-consensus-quadratic-and-gram` 及其证明与规范对照段之后） | `observer-consensus-decoherence` · `phase-gauge` |
| 第三十三章 | `#sec-ch33-consensus-pinching-pointer` 末（定理 `thm-ch33-consensus-pinching-and-fixed-points` 及适用护栏段之后） | `observer-consensus-decoherence` · `axis-consensus` |
| 第三十三章 | `#sec-ch33-consensus-darwinism-kernel` 末（定理 `thm-ch33-consensus-redundant-records-and-kernel` 及边界说明段之后） | `observer-consensus-decoherence` · `darwinism-plateau` |
| 第三十三章 | `#sec-ch33-consensus-wigner-pioneers` 定理 `thm-ch33-consensus-revision-and-escape` 之后、文献注记 `rem-ch33-quantum-darwinism-local-friendliness-literature` 之前 | `observer-consensus-decoherence` · `dual-wigner-bubbles` |
| 第三十三章 | `#sec-ch33-consensus-wigner-pioneers` 平面外拓荒观察者推导段之后、五维对照注记 `rem-ch33-consensus-vs-absolute-objectivity` 之前 | `observer-consensus-decoherence` · `new-axis-pioneers` |
| 第三十三章 | 五维对照注记 `rem-ch33-consensus-vs-absolute-objectivity` 导览段之后、全章末转入第三十四章一段之前 | `observer-consensus-decoherence` 完整实验室 |
| 第三十四章 | 例 `ex-ch34-spherical-addressing-preview` 之后 | `spherical-degeneracy-radar` · `meridian` |
| 第三十四章 | 该例之后的解读段（“自定位罗盘”）之后 | `spherical-degeneracy-radar` · `sweep` |
| 第三十四章 | 定理 `thm-ch34-perpendicular-axis-and-pullback` 之后的解读段（“三款结论连起来看”）之后、注记 `rem-ch34-localization-figure` 之前 | `spherical-degeneracy-radar` · `pullback` |
| 第三十四章 | 八分球面一节第一段之后 | `spherical-degeneracy-radar` · `hops` |
| 第三十四章 | 八分球面一节第二段（“读成同一个结果”）之后、定理 `thm-ch34-readout-kernel-and-covariant-commutator` 之前 | `spherical-degeneracy-radar` · `equator` |
| 第三十四章 | 例 `ex-ch34-spherical-addressing-and-octant-rotors` 之后 | `spherical-degeneracy-radar` · `tilted` |
| 第三十四章 | 该例之后的定位箴言段之后、第三节之前 | `spherical-degeneracy-radar` · `frames` |
| 第三十四章 | 文献注记 `rem-ch34-virtual-z-berry-relativity-literature` 之后 | `berry-loop` · `octant` |
| 第三十四章 | 四阶总表之后的“凡简并处”一段之后 | `spherical-degeneracy-radar` 完整实验室 |
| 第三十四章 | §34.4 开篇三矢量体积元公式之后、“一、一体双影”之前 | `spherical-trihedron-cell` · `cell` |
| 第三十四章 | §34.4 “一、一体双影”第 1 条（沿中脊棱投影“正交一次”）之后 | `spherical-trihedron-cell` · `once-ridge` |
| 第三十四章 | §34.4 “一、一体双影”第 2 条（沿两面正交墙分解“正交两次”）之后 | `spherical-trihedron-cell` · `twice-walls` |
| 第三十四章 | §34.4 “二、公平平方撑起品红球面帽”末、“三、为什么必须是极小的”之前 | `spherical-trihedron-cell` · `cap-excess` |
| 第三十四章 | §34.4 “三、为什么必须是极小的”第 2 条（平直幻象与曲率量子）之后 | `spherical-trihedron-cell` · `gram-brick` |
| 第三十四章 | §34.4 “三、为什么必须是极小的”第 3 条（离散球面与八分球极限）之后 | `spherical-trihedron-cell` · `octant-limit` |
| 第三十四章 | §34.4 四重视角对照表与引出段之后、转入 §34.5 之前 | `spherical-trihedron-cell` 完整实验室 |
| 第三十四章 | §34.5.1 等边极小三角弧面体 $\det G_3 = (1 - c_0)^2(1 + 2c_0)$ 与角超段之后 | `triadic-nameless-sandbox` · `bootstrap-core` |
| 第三十四章 | §34.5.1 末（$1 \to 4 \to 10$ 黄金阻尼花冠增殖段之后、§34.5.2 之前） | `triadic-nameless-sandbox` · `cascade-corolla` |
| 第三十四章 | §34.5.2 末（$120^\circ$ $\mathbb{Z}_3$ 主谓宾切面轮换段之后、§34.5.3 之前） | `triadic-nameless-sandbox` · `cyclic-triality` |
| 第三十四章 | §34.5.3 语词切分对照表与 $\nu = 0.35$ 半撤之梯段之后、命题 `prop-ch34-triadic-bootstrap-and-lexical-pinching` 之前 | `triadic-nameless-sandbox` · `ladder-fade` |
| 第三十四章 | §34.5.3 “本体不可知，但是这么个感觉”收束段之后 | `triadic-nameless-sandbox` · `noumenon-breath` |
| 第三十四章 | §34.5 末（转入 §34.6 一段之后） | `triadic-nameless-sandbox` 完整实验室 |
| 第三十四章 | §34.6.1 末（三维斯托克斯扇锥体积、贝里相位与韦斯—祖米诺延拓辨析之后） | `berry-sector-path-sandbox` · `sector-volume` |
| 第三十四章 | §34.6.2 同点异相霍普夫纤维抬升两路径对照之后、定理 `thm-ch34-berry-sector-holonomy-and-bargmann-lift` 之前 | `berry-sector-path-sandbox` · `hopf-fiber-lift` |
| 第三十四章 | §34.6.3 末（单连通前提与 Mandelstam–Giles–Barrett 模规范重构边界之后） | `berry-sector-path-sandbox` · `stokes-wilson-duality` |
| 第三十四章 | §34.6.4 第 1 条（离散 $N$ 步巴格曼—潘查拉特纳姆扇形剖分与相干态传播子）之后 | `berry-sector-path-sandbox` · `pancharatnam-fan` |
| 第三十四章 | §34.6.4 第 2 条（科纽螺线驻相选路）之后、例 `ex-ch34-sector-volume-hopf-and-cornu-benchmark` 之前 | `berry-sector-path-sandbox` · `feynman-stationary` |
| 第三十四章 | §34.6 末（转入 §34.7 一段之后） | `berry-sector-path-sandbox` 完整实验室 |
| 第三十四章 | §34.7.1 相位积分泛函段之后、定理 `thm-ch34-phase-cancellation-and-standing-sieve` 引言之前 | `standing-wave-volume-sandbox` · `multi-phase-point` |
| 第三十四章 | §34.7.2 末（零坐标余弦均值恒等式 $\lvert\Psi(x)\rvert^2 = \langle\cos\gamma_B\rangle_x$ 段之后） | `standing-wave-volume-sandbox` · `circle-density-pushforward` |
| 第三十四章 | §34.7.3 第 1 条（黄金无理转角遍历相消造就虚空）之后 | `standing-wave-volume-sandbox` · `void-cancellation` |
| 第三十四章 | §34.7.3 末（玻尔—索末菲整圈锁相、泡利排斥刚性与全息驻波成像列表之后） | `standing-wave-volume-sandbox` · `bohr-sommerfeld-quantization` |
| 第三十四章 | §34.7.4 本体翻转对照总表解读段之后、例 `ex-ch34-standing-wave-density-sweep-benchmark` 之前 | `standing-wave-volume-sandbox` · `standing-volume-emergence` |
| 第三十四章 | §34.7 末（转入 §34.8 一段之后） | `standing-wave-volume-sandbox` 完整实验室 |
| 第三十四章 | §34.8.1 末（单胞 $N = 1$ 四阶等权共存段之后、定理 `thm-ch34-clifford-monad-and-boundary-cancellation` 引言之前） | `clifford-monad-tiling-sandbox` · `monad-four-in-one` |
| 第三十四章 | §34.8.2 第 2 条（非交换二阶点梯度锁定内禀贝里相位）之后 | `clifford-monad-tiling-sandbox` · `gradient-path-phase-lock` |
| 第三十四章 | §34.8.2 末（三维霍奇对偶与极小斯托克斯同构之后） | `clifford-monad-tiling-sandbox` · `hodge-stokes-duality` |
| 第三十四章 | §34.8.3 $N = 1 \to 4 \to 16 \to 64$ 球面三角网格剖分内部边抵消段之后 | `clifford-monad-tiling-sandbox` · `multicell-boundary-cancellation` |
| 第三十四章 | §34.8.3 $N = 27$ 三维胞腔堆叠各阶分化段之后、例 `ex-ch34-clifford-monad-and-tiling-cancellation-benchmark` 之前 | `clifford-monad-tiling-sandbox` · `macroscopic-grade-sieve` |
| 第三十四章 | §34.8 末（转入 §34.9 一段之后） | `clifford-monad-tiling-sandbox` 完整实验室 |
| 第三十四章 | §34.9.1 格拉姆行列式逐阶溢出（点→线→面→体积）列表之后 | `reversal-diagonal-cascade-sandbox` · `gram-overflow-cascade` |
| 第三十四章 | §34.9.1 末（同点异相碰撞撑开时间轴一段之后、§34.9.2 之前） | `reversal-diagonal-cascade-sandbox` · `time-from-phase-collision` |
| 第三十四章 | §34.9.2 末（对角逃逸不完备塔 $T \to T' \to T''$ 段之后、§34.9.3 之前） | `reversal-diagonal-cascade-sandbox` · `arrival-diagonal-escape` |
| 第三十四章 | §34.9.3 末（二次正交闭包 $M^{\perp\perp} = \overline{M}$ 解读段之后、§34.9.4 之前） | `reversal-diagonal-cascade-sandbox` · `reversal-dual-cut` |
| 第三十四章 | §34.9.4 五阶阻塞—生成元概念级联总表之后 | `reversal-diagonal-cascade-sandbox` · `concept-obstruction-cascade` |
| 第三十四章 | §34.9 末（转入 §34.10 过渡段之后） | `reversal-diagonal-cascade-sandbox` 完整实验室 |
| 第三十四章 | §34.10.1 末（全连通可比图 $K_N$ 三元闭环剖分段之后、§34.10.2 之前） | `trihedron-rigidity-truss-sandbox` · `complete-graph-triangulation` |
| 第三十四章 | §34.10.2.1 末（最小紧致非交换单李代数 $\dim = 3$ 地板之后、§34.10.2.2 之前） | `trihedron-rigidity-truss-sandbox` · `downward-irreducibility-lock` |
| 第三十四章 | §34.10.2.2 末（$k$-SAT 向 $3$-SAT 三元子句归约之后、§34.10.3 之前） | `trihedron-rigidity-truss-sandbox` · `floppy-c4-vs-rigid-k4` |
| 第三十四章 | §34.10.3 第 1 条（$N = 4$ 麦克斯韦—拉曼三维刚性多项式静定锁死）之后 | `trihedron-rigidity-truss-sandbox` · `maxwell-laman-polynomial` |
| 第三十四章 | §34.10.3 末（全连通比较网刚性与雷吉角亏对照表之后、§34.10.4 之前） | `trihedron-rigidity-truss-sandbox` · `regge-curvature-glow` |
| 第三十四章 | §34.10 末（转入 §34.11 一段之后） | `trihedron-rigidity-truss-sandbox` 完整实验室 |
| 第三十四章 | §34.11.1 二阶圆弧矢高与费曼—伊藤二次标度段之后 | `quantum-arc-macro-integral-sandbox` · `arc-sagitta-ito` |
| 第三十四章 | §34.11.1 量子力学三大标志性特征列表之后、定理 `thm-ch34-quantum-arc-differential-and-macro-integral` 引言之前 | `quantum-arc-macro-integral-sandbox` · `quantum-three-hallmarks` |
| 第三十四章 | §34.11.2 第 1 条（第一支柱“以曲拼直”横向手性对消）之后 | `quantum-arc-macro-integral-sandbox` · `curve-stitches-straight` |
| 第三十四章 | §34.11.2 末（第四支柱“同相成体、漏相化热”之后、§34.11.3 之前） | `quantum-arc-macro-integral-sandbox` · `force-from-phase-gradient` |
| 第三十四章 | §34.11.3 开篇引出段之后、微积分对偶六维总表之前 | `quantum-arc-macro-integral-sandbox` · `calculus-duality-zoom` |
| 第三十四章 | §34.11 末（转入 §34.12 一段之后） | `quantum-arc-macro-integral-sandbox` 完整实验室 |
| 第三十四章 | §34.12.1 末（“万物皆为场等价于极小圆弧积分为场”之后、§34.12.2 之前） | `triadic-arc-field-loop-sandbox` · `arc-seed-triad` |
| 第三十四章 | §34.12.2 第一阶（$O(\epsilon^1)$ 圆弧切向弦步与粒子世界线）之后 | `triadic-arc-field-loop-sandbox` · `line-particle-worldline` |
| 第三十四章 | §34.12.2 第二阶（$O(\epsilon^2)$ 圆弧法向矢高与波动干涉）之后 | `triadic-arc-field-loop-sandbox` · `surface-wave-sagitta` |
| 第三十四章 | §34.12.2 末（第三阶 $O(\epsilon^3)$ 圆弧体元与场凝聚之后、§34.12.3 之前） | `triadic-arc-field-loop-sandbox` · `volume-field-condensation` |
| 第三十四章 | §34.12.3 末（$\epsilon \to 0$ 压平归零对照实验段之后、§34.12.4 之前） | `triadic-arc-field-loop-sandbox` · `reversal-field-to-particle` |
| 第三十四章 | §34.12 末（转入 §34.13 一段之后） | `triadic-arc-field-loop-sandbox` 完整实验室 |
| 第三十四章 | §34.13.1 杨辉三角 `1—3—3—1` 饱和三维体积元旋转各向同性段之后 | `octave-point-volume-field-sandbox` · `pascal-hodge-1331` |
| 第三十四章 | §34.13.1 末（跨层级八度螺旋等同 $\Lambda^3_\ell \equiv \Lambda^0_{\ell+1}$ 公式之后、§34.13.2 之前） | `octave-point-volume-field-sandbox` · `octave-helix-zoom` |
| 第三十四章 | §34.13.2 第 1 条（亥姆霍兹—汤川与施温格正算符逆格林互逆）之后 | `octave-point-volume-field-sandbox` · `green-yukawa-reciprocity` |
| 第三十四章 | §34.13.2 第 2 条（Delone 最小间距紫外截断与穿衣态）之后 | `octave-point-volume-field-sandbox` · `dressed-uv-cutoff` |
| 第三十四章 | §34.13.2 末（第 3 条位置—动量共轭傅里叶与有限泊松直通恒等式之后、§34.13.3 之前） | `octave-point-volume-field-sandbox` · `position-momentum-duality` |
| 第三十四章 | §34.13 末（转入 §34.14 设问段之后） | `octave-point-volume-field-sandbox` 完整实验室 |
| 第三十四章 | §34.14.1 第 2 条（三维体积伪标量 $\mathbf{I}_3^2 = -1$ 与 APS 副矢量双度规同源推导）之后 | `lorentz-pseudoscalar-sm-octave-sandbox` · `pseudoscalar-minus-sign` |
| 第三十四章 | §34.14.1 末（第 3 条固有时原地驻波闭合预算与零光锥刚性之后、§34.14.2 之前） | `lorentz-pseudoscalar-sm-octave-sandbox` · `proper-time-budget-cone` |
| 第三十四章 | §34.14.2 末（标准模型 `1—2—3` 规范群与“点·线·面·体”四阶粒子表解读段之后、§34.14.3 之前） | `lorentz-pseudoscalar-sm-octave-sandbox` · `sm-123-gauge-grades` |
| 第三十四章 | §34.14.3 第 1 条（$\mathrm{SU}(3)_C$ 色禁闭与重子/介子跨八度复合点生成）之后 | `lorentz-pseudoscalar-sm-octave-sandbox` · `color-confinement-baryon` |
| 第三十四章 | §34.14.3 末（三代驻波猜想与夸克—核子—原子跨层汤川/库仑八度接力之后、§34.14.4 之前） | `lorentz-pseudoscalar-sm-octave-sandbox` · `pion-yukawa-octave-handoff` |
| 第三十四章 | §34.14 末（转入 §34.15 设问段之后） | `lorentz-pseudoscalar-sm-octave-sandbox` 完整实验室 |
| 第三十四章 | §34.15.1 第 2 条（单比特非对易门换位回路张开极小圆弧体）之后 | `quantum-gate-cosmic-tower-sandbox` · `gate-commutator-trihedron` |
| 第三十四章 | §34.15.1 末（第 3 条双比特纠缠门撕开可分 Segre 流形之后、§34.15.2 之前） | `quantum-gate-cosmic-tower-sandbox` · `entangling-segre-escape` |
| 第三十四章 | §34.15.2 末（`1—3—3—1` 通用四拍语法与内禀时间节拍之后、§34.15.3 之前） | `quantum-gate-cosmic-tower-sandbox` · `octave-1331-grammar` |
| 第三十四章 | §34.15.3 自底向上六层宇宙概念塔（`L0`–`L5`）总表之后 | `quantum-gate-cosmic-tower-sandbox` · `six-tier-cosmic-tower` |
| 第三十四章 | §34.15.3 末（$4\pi$ 旋量双覆叠单侧莫比乌斯本体回环段之后、§34.15.4 之前） | `quantum-gate-cosmic-tower-sandbox` · `mobius-ouroboros-closure` |
| 第三十四章 | §34.15 末（转入 §34.16 过渡段之后） | `quantum-gate-cosmic-tower-sandbox` 完整实验室 |
| 第三十四章 | §34.16.1 末（破缺—守恒勾股拆账与嘉当—CCWZ 曲率之后、§34.16.2 之前） | `coset-breaking-conservation-tower-sandbox` · `pythagorean-coset-ledger` |
| 第三十四章 | §34.16.2 第 1 条（局域规范安德森—希格斯 `2 + 1 = 3` 纵向吸收体闭合）之后 | `coset-breaking-conservation-tower-sandbox` · `goldstone-vs-higgs-closure` |
| 第三十四章 | §34.16.2 末（第 2 条全局手征 $\pi_3(G/H) = \mathbb{Z}$ Skyrmion 拓扑缠绕之后、§34.16.3 之前） | `coset-breaking-conservation-tower-sandbox` · `skyrmion-baryon-winding` |
| 第三十四章 | §34.16.3 五大破缺—守恒概念塔总表及塔 IV 超导晶格同台解读段之后 | `coset-breaking-conservation-tower-sandbox` · `superconductor-crystal-meissner` |
| 第三十四章 | §34.16.3 末（五塔跨层接力链列表之后、§34.16.4 之前） | `coset-breaking-conservation-tower-sandbox` · `five-family-cascade-relay` |
| 第三十四章 | §34.16 末（转入 §34.17 过渡段之后） | `coset-breaking-conservation-tower-sandbox` 完整实验室 |
| 第三十四章 | §34.17.1 第 1 条（不妄僭超然全知之我与偏迹盲区/访问缺陷）之后 | `bounded-horizon-thermodynamics-sandbox` · `omniscient-zero` |
| 第三十四章 | §34.17.1 末（第 2 条不妄执孤立自存之我与零温芝诺冻结之后、§34.17.2 之前） | `bounded-horizon-thermodynamics-sandbox` · `isolated-zeno` |
| 第三十四章 | §34.17.2 末（全息面积律与 12 比特嵌套对割佩奇曲线段之后、§34.17.3 之前） | `bounded-horizon-thermodynamics-sandbox` · `horizon-page-curve` |
| 第三十四章 | §34.17.3 末（富田—竹崎模流有效温度与热力学四大定律同源闭合之后、§34.17.4 之前） | `bounded-horizon-thermodynamics-sandbox` · `modular-unruh-heat` |
| 第三十四章 | §34.17.4 四种认知—热力学相态总表及 $\theta^*$ 净秩序偏置解读段之后、主定理引言之前 | `bounded-horizon-thermodynamics-sandbox` · `dottie-living-steady` |
| 第三十四章 | §34.17 末（转入 §34.18 格拉姆窗口设问段之后） | `bounded-horizon-thermodynamics-sandbox` 完整实验室 |
| 第三十四章 | §34.18.1 两幅互补几何视图（椭球窗与球面相干帽走廊 $\Omega_M$）列表之后 | `gram-window-consensus-sandbox` · `schur-cap-corridor` |
| 第三十四章 | §34.18.1 末（三维观察者黄金格拉姆窗口 $M = 3$ 解读段之后、§34.18.2 之前） | `gram-window-consensus-sandbox` · `golden-triangle-m3` |
| 第三十四章 | §34.18.2 第 2 条（球面可行走廊嵌套萎缩与过约束死锁）之后 | `gram-window-consensus-sandbox` · `overconstrained-lock-m9` |
| 第三十四章 | §34.18.2 末（五档格拉姆窗口阶数对照表之后、§34.18.3 之前） | `gram-window-consensus-sandbox` · `forgetting-reopen` |
| 第三十四章 | §34.18.3 末（双观察者联合接受窗 $\Omega_A \cap \Omega_B$ 与共同遗忘重开段之后、§34.18.4 之前） | `gram-window-consensus-sandbox` · `dual-window-consensus` |
| 第三十四章 | §34.18 末（转入 §34.19 单个比较矩阵元设问段之后） | `gram-window-consensus-sandbox` 完整实验室 |
| 附录 N | 整除图与自然序消元说明之后 | `arithmetic-schur-lab` · `natural` |
| 附录 N | 固定终端的两种消元顺序算例之后 | `arithmetic-schur-lab` · `leaf` |
| 附录 N | 阈值丢弃与原系统残差说明之后 | `arithmetic-schur-lab` · `drop` |
| 附录 N | 随机游走重复平方与资源说明之后 | `arithmetic-schur-lab` · `square` |
| 附录 N | 带号轨道支撑与信号归一化必要预算书面推导之后 | `arithmetic-schur-lab` · `budget` |
| 附录 N | 附录 N 末 | `arithmetic-schur-lab` 完整实验室 |
| 第三十四章 | §34.19.1 末（吕德斯—马吕斯往返平方律与布洛赫倍角换算桥之后、§34.19.2 之前） | `roundtrip-born-imaginary-blindspot-sandbox` · `radar-roundtrip-born` |
| 第三十四章 | §34.19.2 第 3 条（$360^\circ$ 等倾角盲区圆锥簇 $\mathbf{V}(\theta, \varphi)$）之后 | `roundtrip-born-imaginary-blindspot-sandbox` · `azimuth-cone-blindspot` |
| 第三十四章 | §34.19.2 末（对角测量相位失明与罗伯逊—薛定谔换位子下界两项列表之后、§34.19.3 之前） | `roundtrip-born-imaginary-blindspot-sandbox` · `observer-first-person-90` |
| 第三十四章 | §34.19.3 实轴 `1`、盲区 `i`、双转 `i^2 = -1` 与 $90^\circ$ 互补转身对照表之后 | `roundtrip-born-imaginary-blindspot-sandbox` · `imaginary-double-turn` |
| 第三十四章 | §34.19.3 末（薛定谔切向时间引擎与投影概率流对易子导数段之后、§34.19.4 之前） | `roundtrip-born-imaginary-blindspot-sandbox` · `schrodinger-arc-engine` |
| 第三十四章 | §34.19 末（全章十九阶总收官转入第三十五章一段之后） | `roundtrip-born-imaginary-blindspot-sandbox` 完整实验室 |
| 第三十四章 | §34.19.5.1 双分支匹配与流守恒之后 | `scattering-temporal-bridge` · `barrier` |
| 第三十四章 | §34.19.5.2 等幅反相且不可分辨的单能量相消之后 | `scattering-temporal-bridge` · `cancel` |
| 第三十四章 | §34.19.5.2 标记正交与非相干本底说明之后 | `scattering-temporal-bridge` · `marked` |
| 第三十四章 | §34.19.5 末 | `scattering-temporal-bridge` 完整实验室 |
| 第三十四章 | §34.26.1 第 1 条（两扇正交侧壁爬行 $L_{\mathrm{walls}}(\epsilon) = 2\epsilon$ 与 $\Omega(n\log n)$ 全局排序税）之后 | `trihedron-chord-pivot-tunneling-sandbox` · `walls-dijkstra-tax` |
| 第三十四章 | §34.26.1 第 2 条（品红球面顶盖无序波前松弛 $L_{\mathrm{cap}}(\epsilon) = \arccos(\cos^2\epsilon)$ 与热带幂等相消）之后 | `trihedron-chord-pivot-tunneling-sandbox` · `cap-wavefront-relax` |
| 第三十四章 | §34.26.1 末（第 3 条平直内割弦面热带舒尔补消元与三级长度严格不等式之后、§34.26.2 之前） | `trihedron-chord-pivot-tunneling-sandbox` · `flat-chord-tunnel` |
| 第三十四章 | §34.26.2 末（向心多尺度全息重整化锥四拍列表与公式之后、§34.26.3 之前） | `trihedron-chord-pivot-tunneling-sandbox` · `holographic-pivot-cone` |
| 第三十四章 | §34.26.4 五维对照总表之后、文献注记 `rem-ch34-sssp-sorting-barrier-and-instanton-literature` 之前 | `trihedron-chord-pivot-tunneling-sandbox` · `resonant-pivot-relay` |
| 第三十四章 | §34.26 末（转入 §34.27 时间双缝追问段之后） | `trihedron-chord-pivot-tunneling-sandbox` 完整实验室 |
| 第三十四章 | §34.27.1 经典实轴负动能平方 $p^2(x) < 0$ 死墙折返段之后 | `imaginary-chord-temporal-double-slit-sandbox` · `classical-real-wall` |
| 第三十四章 | §34.27.1 末（$90^\circ$ 盲平面正交动量旋入、三段式几何全景与矩形势垒透射公式 $T(E)$ 之后、§34.27.2 之前） | `imaginary-chord-temporal-double-slit-sandbox` · `ninety-deg-imaginary-chord` |
| 第三十四章 | §34.27.2 时间双缝能量谱干涉定律 $P(E)$ 与普朗克互易梳齿公式 $\Delta E = h/\Delta t$ 之后 | `imaginary-chord-temporal-double-slit-sandbox` · `temporal-double-slit-comb` |
| 第三十四章 | §34.27.2 末（空间双缝、量子隧穿与时间双缝正交对偶总表之后、§34.27.3 之前） | `imaginary-chord-temporal-double-slit-sandbox` · `attosecond-tunnel-self-interference` |
| 第三十四章 | §34.27.3 末（算例 `ex-ch34-nanobarrier-and-attosecond-fringe-calculus` 与受监测返回芝诺冻结段之后、§34.27.4 之前） | `imaginary-chord-temporal-double-slit-sandbox` · `zeno-midway-probe-collapse` |
| 第三十四章 | §34.27 末（转入 §34.28–§34.29 算术—量子合流阶梯一段之后） | `imaginary-chord-temporal-double-slit-sandbox` 完整实验室 |
| 第三十四章 | §34.28.1 末（第 3 条莫比乌斯外积路径积分 $\Lambda^k$ 之后、§34.28.2 之前） | `riemann-prime-arc-path-integral-sandbox` · `euler-dirichlet-phasor-spiral` |
| 第三十四章 | §34.28.2 第二重机制“踏上临界线时”一段之后、“认识论诚实警钟”之前 | `riemann-prime-arc-path-integral-sandbox` · `critical-zero-cancellation` |
| 第三十四章 | §34.28.2 末（算例 `ex-ch34-critical-zeros-and-dual-shells` 之后的引导段之后、§34.28.3 之前） | `riemann-prime-arc-path-integral-sandbox` · `off-line-shell-imbalance` |
| 第三十四章 | §34.28.3 末（算例 `ex-ch34-weil-prime-staircase-reconstruction` 之后的引导段之后、§34.28.4 之前） | `riemann-prime-arc-path-integral-sandbox` · `weil-explicit-prime-staircase` |
| 第三十四章 | §34.28 末（转入 §34.29 算术枢轴与多级共振隧穿悬念段之后） | `riemann-prime-arc-path-integral-sandbox` 完整实验室 |
| 第三十四章 | §34.29.1 第 2 条（顺序 NBB 格拉姆残差对数下界 $C_{\mathrm{NBB}}/\ln M$）之后、转入 §34.29.2 过渡段之前 | `arithmetic-pivot-resonant-tunneling-sandbox` · `turan-zeno-hard-cutoff` |
| 第三十四章 | §34.29.2 第二步（分块舒尔补消元与算术 MERA 重整化锥三点总结）之后、转入 §34.29.3 过渡段之前 | `arithmetic-pivot-resonant-tunneling-sandbox` · `block-schur-pivot-mera` |
| 第三十四章 | §34.29.3 第 1 小节（单级磨光器裸隧穿与 $\vartheta = \frac{4}{7}$ 色散衰减墙）末 | `arithmetic-pivot-resonant-tunneling-sandbox` · `mollifier-four-sevenths-wall` |
| 第三十四章 | §34.29.3 末（算例 `ex-ch34-turan-schur-and-cayley-calculus` 之后的总结句之后、过渡段与 §34.29.4 之前） | `arithmetic-pivot-resonant-tunneling-sandbox` · `fabry-perot-rogue-explosion` |
| 第三十四章 | §34.29 末（转入 §34.30 极小圆弧体重塑微积分收束段之后） | `arithmetic-pivot-resonant-tunneling-sandbox` 完整实验室 |
| 第三十四章 | §34.30.1 比较旋子弦—矢高恒等式 $(1 - v_\epsilon)^2 + c_\epsilon^2 \equiv 1$ 与 $\theta = \frac{\pi}{2}$ 消奇点三点列表之后、复步求导段之前 | `arc-body-calculus-sandbox` · `osculating-rotor-vs-tangent` |
| 第三十四章 | §34.30.1 定义 `def-ch34-arc-body-calculus-primitives` 之后、转入 §34.30.2 过渡段之前 | `arc-body-calculus-sandbox` · `blind-zone-complex-step` |
| 第三十四章 | §34.30.2 四相区粗糙度相图列表（含 $\alpha = \frac{1}{2}$ 伊藤/费曼矢高共振与 $\alpha < \frac{1}{2}$ 粗糙路径）之后、转入 §34.30.3 过渡段之前 | `arc-body-calculus-sandbox` · `roughness-ito-phase-transition` |
| 第三十四章 | §34.30.3 第 1 小节末（阿贝尔共棱正反抵消斯托克斯恒等式与三行高斯—博内证明之后、第 2 小节之前） | `arc-body-calculus-sandbox` · `finite-mesh-stokes-cancellation` |
| 第三十四章 | §34.30.4 定理 `thm-ch34-arc-rotor-calculus-and-finite-stokes` 的证明之后、定量算例引导段之前 | `arc-body-calculus-sandbox` · `coboundary-d2-zero-closed-shell` |
| 第三十四章 | §34.30 末（全章三十阶总收官转入第三十五章一段之后） | `arc-body-calculus-sandbox` 完整实验室 |
| 第三十四章 | §34.31.1 临界脊线双对数发散律公式之后、“精确逻辑职责”列表之前 | `arc-calculus-riemann-hermite-biehler-sandbox` · `sagitta-mertens-critical-ridge` |
| 第三十四章 | §34.31.2 零 ε² 截断双壳恒等式与德布朗热—Sondow–Dumitrescu 贯通段之后、成对阿达马乘积段之前 | `arc-calculus-riemann-hermite-biehler-sandbox` · `hermite-biehler-convex-wings` |
| 第三十四章 | §34.31.2 末（假想离轴四元组四因子负导数平方和分解段之后、§34.31.3 之前） | `arc-calculus-riemann-hermite-biehler-sandbox` · `rogue-quartet-mexican-hat-breach` |
| 第三十四章 | §34.31.3 有限网格斯托克斯第 2 条（连续棱积分与无混叠顶点主值采样）之后、收网过渡段与算例之前 | `arc-calculus-riemann-hermite-biehler-sandbox` · `finite-stokes-zero-vortex-lock` |
| 第三十四章 | §34.31.4 开放问题 `prob-ch34-schur-hb-kernel-positivity-bridge` 之后、文献注记 `rem-ch34-arc-riemann-literature` 之前 | `arc-calculus-riemann-hermite-biehler-sandbox` · `schur-modifier-conrey-li-bridge` |
| 第三十四章 | §34.31 末（全章三十一节全景总收官转入第三十五章一段之后） | `arc-calculus-riemann-hermite-biehler-sandbox` 完整实验室 |
| 第三十五章 | 第一节 Lean 三定理列表第 3 条（`finite_memory_history_capacity`）之后、“这里的清表”一段之前 | `self-referential-table` · `full` |
| 第三十五章 | 第一节“因此，乘着光来……”一段之后、定理 `thm-ch35-null-pulse-and-record-blocking` 之前 | `self-referential-table` · `reset` |
| 第三十五章 | “成长即扩表”一节三步列表之后、“下面我们将……”一段之前 | `self-referential-table` · `expand_table` |
| 第三十五章 | “查表算法亦在表内”一节“把原本悬浮在表外的……”一段之后 | `self-referential-table` · `dual_read` |
| 第三十五章 | “在实轴一维投影模型……”一段之后、定理 `thm-ch35-lawvere-diagonal-and-homoiconic-closure` 之前 | `self-referential-table` · `heal` |
| 第三十五章 | 末节“若记忆只以这条轴的偏置读出……”一段之后 | `self-referential-table` · `orthogonal_zero` |
| 第三十五章 | 末节加粗的追问之后、转入第三十六章之前 | `self-referential-table` 完整实验室 |
| 第三十六章 | §“无穷离散步阻断化光”开头“想象你正走向一道悬崖”一段之后、定理 `thm-ch36-taylor-tail-and-cayley-boundary` 之前 | `forgetting-rebirth-attractor` · `erase_reset` |
| 第三十六章 | 注记 `rem-ch36-hyperbolic-staircase-figure` 之后的解读段（分式变换与单位圆）之后 | `forgetting-rebirth-attractor` · `cayley` |
| 第三十六章 | 例 `ex-ch36-inverse-gudermannian-discrete-staircase` 之后 | `forgetting-rebirth-attractor` · `staircase` |
| 第三十六章 | 文献注记 `rem-ch36-poincare-disk-gudermannian-literature` 之后 | `forgetting-rebirth-attractor` · `klein_vs_poincare` |
| 第三十六章 | 定理 `thm-ch36-quotient-annihilator-and-factorization` 后的三条解读列表之后 | `forgetting-rebirth-attractor` · `quotient_fold` |
| 第三十六章 | 注记 `rem-ch36-samsara-exit-table` 之后、第九部收束段之前 | `forgetting-rebirth-attractor` 完整实验室 |
| 第三十六章 | §36.4 素数扩表四阶段列表第 1 项（$p = 2$ 分歧奇异阻断）末 | `padic-prime-table-tree` · `cleavage` |
| 第三十六章 | §36.4 素数扩表四阶段列表第 2 项（$p = 7$ 亨泽尔零进位提根）末 | `padic-prime-table-tree` · `hensel` |
| 第三十六章 | §36.4 素数扩表四阶段列表第 3 项（$p = 31$ 扩表压平树深）末 | `padic-prime-table-tree` · `flatten` |
| 第三十六章 | §36.4 素数扩表四阶段列表第 4 项（$p = 1031$ 单层直读表）末 | `padic-prime-table-tree` · `unramified` |
| 第三十六章 | §36.4 定理 `thm-ch36-crt-and-adelic-product-formula` 后的 $x = 12/35$ 算例段之后 | `padic-prime-table-tree` · `adelic` |
| 第三十六章 | §36.4 连续位 $p_\infty$ 进位轮回对比欧几里得无穷素数梯两项列表之后、文献注记之前 | `padic-prime-table-tree` · `euclid` |
| 第三十六章 | §36.4 注记 `rem-ch36-prime-table-evolution-summary` 之后、章末收束段之前 | `padic-prime-table-tree` 完整实验室 |
| 第三十七章 | §37.1 “坚硬 / 狭窄与疲惫”列表之后、定理 `thm-ch37-known-data-pinching-and-entropy-tax` 的引言之前 | `dream-decoherence-unpinning` · `waking` |
| 第三十七章 | 该定理的证明之后、§37.2 之前 | `dream-decoherence-unpinning` · `blocks` |
| 第三十七章 | §37.2 双副本相位账本公式之后、定理 `thm-ch37-joint-coherent-record-erasure` 的引言之前 | `dream-decoherence-unpinning` · `half_erase` |
| 第三十七章 | 定理 `thm-ch37-joint-coherent-record-erasure` 的证明之后 | `dream-decoherence-unpinning` · `zero_overlap_fail` |
| 第三十七章 | “第 2 款把梦境深浅……”一段之后、§37.3 之前 | `dream-decoherence-unpinning` · `quantum_eraser` |
| 第三十七章 | §37.3 “如果像朴素机械论所断言……”一段之后、“可事实恰恰相反”之前 | `dream-decoherence-unpinning` · `unpin_body` |
| 第三十七章 | §37.4 “由此可见……”一段之后、总表引言之前 | `dream-decoherence-unpinning` · `wake_snap` |
| 第三十七章 | “凝视……”一段之后、转入第三十八章一段之前 | `dream-decoherence-unpinning` 完整实验室 |
| 第三十七章 | §37.5.1 单比特两把尺子手算与克雷洛夫秩增长段之后、文献注记之前 | `dream-pre-decoherence-deja-vu` · `choose-context` |
| 第三十七章 | §37.5.1 末（多副本幺模相位记录四步逆转段之后） | `dream-pre-decoherence-deja-vu` · `unimodular-reversal` |
| 第三十七章 | §37.5.2 末（四阶段对比账本表之后） | `dream-pre-decoherence-deja-vu` · `dream-precompile` |
| 第三十七章 | §37.5.3 第一问格拉姆三层相容带与黄金窗口段之后、帝国效应文献注记之前 | `dream-pre-decoherence-deja-vu` · `gram-funnel` |
| 第三十七章 | §37.5.3 末（“梦后逻辑升级 / 流水线冲刷”两项列表之后） | `dream-pre-decoherence-deja-vu` · `logic-upgrade-flush` |
| 第三十七章 | §37.5.4 三种认知相遇对照表之后、既视感心理学文献注记之前 | `dream-pre-decoherence-deja-vu` · `deja-vu-hit` |
| 第三十七章 | §37.5 末（全章末尾） | `dream-pre-decoherence-deja-vu` 完整实验室 |
| 第三十八章 | 文献注记 `rem-ch38-qram-page-wootters-literature` 之后、“对照……”一段之前 | `pointer-ontology-deref` · `qram_tree` |
| 第三十八章 | 38.1 列表第 1 条（`ptr++` 逐帧扫描）之后、第 2 条之前 | `pointer-ontology-deref` · `linear64` |
| 第三十八章 | 38.2 列表“清醒与梦境的硬件切换”一条之后 | `pointer-ontology-deref` · `superpose` |
| 第三十八章 | 定理 `thm-ch38-discrete-sech-positive` 之后、“在纯数学底层”一段之前 | `pointer-ontology-deref` · `four_loops` |
| 第三十八章 | 例 `ex-ch38-recursive-page-table-dereference` 之后 | `pointer-ontology-deref` · `self_map` |
| 第三十八章 | 38.3 列表第 1 条（查表算法与被查之表合二为一）之后、第 2 条之前 | `pointer-ontology-deref` · `diagonal_hit` |
| 第三十八章 | §38.3 末 | `pointer-ontology-deref` 完整实验室 |
| 第三十八章 | §38.4 · 一 末（认识论红线段之后） | `pnp-lookup-degradation` · `oracle` |
| 第三十八章 | §38.4 · 二 第 2 阶退化项末 | `pnp-lookup-degradation` · `frougny` |
| 第三十八章 | §38.4 · 二 第 3 阶退化项之后 | `pnp-lookup-degradation` · `bekenstein` |
| 第三十八章 | §38.4 · 二 第 4 阶退化项之后 | `pnp-lookup-degradation` · `grover` |
| 第三十八章 | §38.4 · 二 第 5 阶退化项之后 | `pnp-lookup-degradation` · `landauer` |
| 第三十八章 | §38.4 · 四 开头（双向通读列表之前） | `pnp-lookup-degradation` · `ladder` |
| 第三十八章 | §38.4 · 四 双向通读列表之后、小节收束段之前 | `pnp-lookup-degradation` 完整实验室 |
| 第三十八章 | §38.5 四比特 16 态算例第 1 项（五引理全开）之后 | `observer-escape-ledger` · `hilbert` |
| 第三十八章 | §38.5 四比特 16 态算例第 2 项（关闭冗余引理 $L_5$）之后 | `observer-escape-ledger` · `novelty` |
| 第三十八章 | §38.5 四比特 16 态算例第 3 项（关闭四体异或 $L_4$）之后 | `observer-escape-ledger` · `escape` |
| 第三十八章 | §38.5 四比特 16 态算例第 4 项（贝尔边缘盲区同构）之后 | `observer-escape-ledger` · `marginal` |
| 第三十八章 | §38.5 末小节第 1 项（齐肯多夫黄金容量税与柱集回弹）之后 | `observer-escape-ledger` · `zeckendorf` |
| 第三十八章 | §38.5 末小节第 2 项（清醒兰道尔擦除热对照梦境零热复相干）之后 | `observer-escape-ledger` · `dream` |
| 第三十八章 | §38.5 末（§38.6 过渡段之前） | `observer-escape-ledger` 完整实验室 |
| 第三十八章 | §38.6.1 跨维未索引比量 $\Delta\Pi_t$ 推导段之后、“提着灯笼追光圈”一段之前 | `uncompleted-horizon-sandbox` · `bootstrap-ledger` |
| 第三十八章 | §38.6.2 文献注记 `rem-ch38-godel-1956-turing-1939-lawvere-literature` 之后 | `uncompleted-horizon-sandbox` · `lawvere-godel` |
| 第三十八章 | §38.6.2 图灵序数阶梯与 `trureturing` 正新颖度引理段之后 | `uncompleted-horizon-sandbox` · `ordinal-spiral` |
| 第三十八章 | §38.6.3 双向正交视差总结句之后、反事实热寂三点列表之前 | `uncompleted-horizon-sandbox` · `bidirectional-parallax` |
| 第三十八章 | §38.6.3 永恒生机护栏结语段之后、§38.7 过渡段之前 | `uncompleted-horizon-sandbox` · `frozen-omniscience` |
| 第三十八章 | §38.6.3 末（转入 §38.7 之前） | `uncompleted-horizon-sandbox` 完整实验室 |
| 第三十八章 | §38.7.1 “有限闭合与无穷未闭合……自指盲点 {N}”一段之后 | `stereographic-relativization-sandbox` · `blindspot-divergence` |
| 第三十八章 | §38.7.1 末（紧化—展开连续同伦 τ ∈ [0, 1] 段之后、§38.7.2 之前） | `stereographic-relativization-sandbox` · `compact-homotopy` |
| 第三十八章 | §38.7.2 文献注记 `rem-ch38-bgs-natural-algebrization-barriers-literature` 后 ψ = 0° 折叠切面段之后 | `stereographic-relativization-sandbox` · `oracle-collapse` |
| 第三十八章 | §38.7.2 ψ = 65° 偏转追逐切面段之后、命题 `prop-ch38-cayley-stereographic-and-blindspot-suspension` 引言之前 | `stereographic-relativization-sandbox` · `oracle-chase` |
| 第三十八章 | §38.7.3 龙树《中论》四句离相段之后、“的”字消融收束段之前 | `stereographic-relativization-sandbox` · `tetralemma-rest` |
| 第三十八章 | §38.7.3 末（全章末尾） | `stereographic-relativization-sandbox` 完整实验室 |
| 第三十九章 | §39.3 第二段（“观察者从来没有‘住在时空里’”）之后、“数学物理史上……”一段之前 | `self-sustaining-spinor-flow` · `weave` |
| 第三十九章 | 文献注记 `rem-ch39-cartan-penrose-hestenes-fierz-literature` 之后 | `self-sustaining-spinor-flow` · `fierz` |
| 第三十九章 | 例 `ex-ch39-even-clifford-spinor-bilinear-fierz` 之后 | `self-sustaining-spinor-flow` · `turn360` |
| 第三十九章 | 定理 `thm-ch39-double-cover-no-section-and-720-lift` 的证明之后 | `self-sustaining-spinor-flow` · `seam` |
| 第三十九章 | 该定理之后的“请屏息凝视”一段之后、§39.4 之前 | `self-sustaining-spinor-flow` · `turn720` |
| 第三十九章 | §39.4 末 | `self-sustaining-spinor-flow` 完整实验室 |
| 第三十九章 | §39.5.1 广义合法字计数公式段之后 | `pisot-clifford-rauzy-sandtable` · `zeckendorf` |
| 第三十九章 | §39.5.2 定理 `thm-ch39-p2e-kbonacci-pisot` 后的根分布解读段之后 | `pisot-clifford-rauzy-sandtable` · `kbonacci` |
| 第三十九章 | §39.5.3 定理 `thm-ch39-p2e-padic-readout` 后的跨系统边界说明段之后 | `pisot-clifford-rauzy-sandtable` · `padic` |
| 第三十九章 | §39.5.4 文献注记 `rem-ch39-p2e-rauzy-literature` 之后 | `pisot-clifford-rauzy-sandtable` · `rauzy` |
| 第三十九章 | §39.5.5 诠释注记 `rem-ch39-p2e-unification-model` 之后 | `pisot-clifford-rauzy-sandtable` · `clifford` |
| 第三十九章 | §39.5.6 例 `ex-ch39-p2e-pisot-dottie-numerics` 之后 | `pisot-clifford-rauzy-sandtable` · `self-reference` |
| 第三十九章 | §39.5.7 文献注记 `rem-ch39-p2e-rydberg-anyon-literature` 之后 | `pisot-clifford-rauzy-sandtable` · `entanglement` |
| 第三十九章 | §39.5.8 开放问题 `prob-ch39-p2e-fractal-horizon` 之后、八概念总表之前 | `pisot-clifford-rauzy-sandtable` · `entropy` |
| 第三十九章 | §39.5.8 末 | `pisot-clifford-rauzy-sandtable` 完整实验室 |
| 第三十九章 | §39.6.1 对角自应用双向分岔第 2 条（对角逃逸与正交开维分支）之后 | `self-reference-pentad-sandbox` · `lawvere-diagonal-escape` |
| 第三十九章 | §39.6.2.2 查表路径压缩与未读捏合幂等段之后 | `self-reference-pentad-sandbox` · `pointer-path-compression` |
| 第三十九章 | §39.6.2.3 道蒂余弦不动点三条性质列表之后 | `self-reference-pentad-sandbox` · `dottie-real-imag-spiral` |
| 第三十九章 | §39.6.2.4 封闭射影定态与开放信道稳态列表之后 | `self-reference-pentad-sandbox` · `eigenstate-channel-anchor` |
| 第三十九章 | §39.6.2.5 双轴有限字、`[[15, 1, 3]]` 门蒸馏与 MERA 三重实现列表之后 | `self-reference-pentad-sandbox` · `fifteen-to-one-gate-distill` |
| 第三十九章 | §39.6.3 末（雅可比稳定性总表与过渡段之后） | `self-reference-pentad-sandbox` 完整实验室 |
| 第三十九章 | §39.7.1 有限停机精度窗口与认识论红线段之后 | `self-halting-spectral-time-river-sandbox` · `precision-agency-window` |
| 第三十九章 | §39.7.2 精度下余项 90° 正交折叠入时间长河段之后 | `self-halting-spectral-time-river-sandbox` · `time-river-orthogonal-fold` |
| 第三十九章 | §39.7.3 幂迭代三重分拣列表之后 | `self-halting-spectral-time-river-sandbox` · `power-iteration-spectral-sort` |
| 第三十九章 | §39.7.4 第一重机制（瑞利商赋权与位置/频率基旋转）之后 | `self-halting-spectral-time-river-sandbox` · `basis-rayleigh-attention` |
| 第三十九章 | §39.7.4 第二重机制（频闪基捏合与量子芝诺留存）之后 | `self-halting-spectral-time-river-sandbox` · `zeno-basis-sculpting` |
| 第三十九章 | §39.7.5 末（四维机制总表与过渡段之后） | `self-halting-spectral-time-river-sandbox` 完整实验室 |
| 第三十九章 | §39.8.1 雷达往返视界、有限节拍精度下界与反事实推演段之后 | `universal-clock-gravity-dilation-sandbox` · `light-cone-precision-floor` |
| 第三十九章 | §39.8.2 第 1 条（狭义相对论运动钟慢与空间寻址分账）之后 | `universal-clock-gravity-dilation-sandbox` · `kinematic-address-split` |
| 第三十九章 | §39.8.2 第 2 条（静态径向引力钟慢与全息信息负载边界）之后 | `universal-clock-gravity-dilation-sandbox` · `holographic-mass-load` |
| 第三十九章 | §39.8.3 第 1 条（爱因斯坦局域等效原理子钟共标度）之后 | `universal-clock-gravity-dilation-sandbox` · `equivalence-dual-flywheel` |
| 第三十九章 | §39.8.3 第 2 条（史瓦西视界 100% 全息满载饱和）之后 | `universal-clock-gravity-dilation-sandbox` · `horizon-saturation-lock` |
| 第三十九章 | §39.8.3 末（例 `ex-ch39-four-regime-clock-budget-calculus` 与过渡段之后） | `universal-clock-gravity-dilation-sandbox` 完整实验室 |
| 第三十九章 | §39.9.2 第 1 条（胞内 1D 电磁盲平面相位纤维）之后 | `unified-arc-forces-planck-sandbox` · `u1-blind-phase-fiber` |
| 第三十九章 | §39.9.2 第 2 条（胞内 2D 弱双覆叠手征翻转与汤川闭合）之后 | `unified-arc-forces-planck-sandbox` · `su2-chiral-double-cover` |
| 第三十九章 | §39.9.2 第 3 条（胞内 3D 强规范色体积锁与通量管禁闭）之后 | `unified-arc-forces-planck-sandbox` · `su3-color-flux-confinement` |
| 第三十九章 | §39.9.3 第 1 条（玻恩模方时钟负载恒正与驻相折射引力）之后 | `unified-arc-forces-planck-sandbox` · `regge-gravity-clock-refraction` |
| 第三十九章 | §39.9.3 第 3 条（单原胞紫外截断、视界饱和与最小矢高边界）之后 | `unified-arc-forces-planck-sandbox` · `planck-scale-convergence` |
| 第三十九章 | §39.9.4 末 | `unified-arc-forces-planck-sandbox` 完整实验室 |
| 第三十九章 | §39.10.1 第 1 条（分块直和对比 so(3k) 跨概念伪旋转与 `finite_stage_expansion`）之后、第 2 条之前 | `hilbert-concept-ledger-3d-cap-sandbox` · `hypercube-illusion-unfold` |
| 第三十九章 | §39.10.2 第 2 条（视网膜 (L, M, S) 商投影与微观 SU(3)<sub>C</sub> 三锚体积）之后、第 3 条之前 | `hilbert-concept-ledger-3d-cap-sandbox` · `space-color-joint-ledger` |
| 第三十九章 | §39.10.2 末（平移、旋转与亨基应变／sl(2, ℝ) 运动三元组收束段之后、§39.10.3 之前） | `hilbert-concept-ledger-3d-cap-sandbox` · `motion-rot-scale-trans-triad` |
| 第三十九章 | §39.10.3 末（霍奇旋度 C(d, 2) = d 自闭合、四元数纯虚球与布洛赫球封顶之后、§39.10.4 之前） | `hilbert-concept-ledger-3d-cap-sandbox` · `hodge-curl-field-cap-3d` |
| 第三十九章 | §39.10.4 例 `ex-ch39-fifteen-dim-five-concept-ledger-audit`（含 ε<sub>self</sub> = 0.05 模态截断）之后、五类对象对照表之前 | `hilbert-concept-ledger-3d-cap-sandbox` · `unhalted-infinity-truncation` |
| 第三十九章 | §39.10 末（收束交接段之后） | `hilbert-concept-ledger-3d-cap-sandbox` 完整实验室 |
| 第三十九章 | §39.11.1 末（定义 `def-ch39-af-gut-master-connection` 后的范式反转段之后、§39.11.2 之前） | `af-gut-arc-field-unification-sandbox` · `concentric-four-field-monad` |
| 第三十九章 | §39.11.2 末（N<sub>c</sub> = 3 ⇒ sin²θ<sub>W</sub> = 3/8 双曲线交点与单圈跑动段之后、§39.11.3 之前） | `af-gut-arc-field-unification-sandbox` · `weinberg-angle-rg-running` |
| 第三十九章 | §39.11.3 第 1 条（跨概念希格斯手征颤动桥 D<sub>int</sub>(Φ<sub>H</sub>)）之后、第 2 条之前 | `af-gut-arc-field-unification-sandbox` · `higgs-cross-concept-zitterbewegung` |
| 第三十九章 | §39.11.3 第 2 条（普适主频 ν<sub>0</sub> 四场勾股负载与爱因斯坦场方程收口）之后、第 3 条之前 | `af-gut-arc-field-unification-sandbox` · `einstein-pythagorean-clock-balance` |
| 第三十九章 | §39.11.4 三种大统一范式六维可证伪对照表之后、末段分隔线 `---` 之前 | `af-gut-arc-field-unification-sandbox` · `afgut-ledger-split-vs-unify` |
| 第三十九章 | §39.11 末（全章收官段之后） | `af-gut-arc-field-unification-sandbox` 完整实验室 |
| 第三十八章 | §38.40.1 末（$\mathcal{K}_{2,3}$ 三阶包络与 $\pi_{\mathrm{macro}}$ $8 \times 512$ 纤维段之后、§38.40.2 之前） | `oqrc-formal-computation-and-oqr64-architecture-sandbox` · `tensor-fibers` |
| 第三十八章 | §38.40.2 末（`PrimeZeck64` `13` 位编码段之后、桥接段之前） | `oqrc-formal-computation-and-oqr64-architecture-sandbox` · `qr-spacetime` |
| 第三十八章 | §38.40.2 末（`reg0` 桥接段之后、§38.40.3 之前） | `oqrc-formal-computation-and-oqr64-architecture-sandbox` · `prime-zeck64` |
| 第三十八章 | §38.40.3 末（`32` 子句 `3-CNF` 护城河段之后、§38.40.4 之前） | `oqrc-formal-computation-and-oqr64-architecture-sandbox` · `posit-x` |
| 第三十八章 | §38.40.4 四视图表与携带证明验证段之后、定义 `def-ch38-oqrc-formal-computation-and-oqr64-model` 之前 | `oqrc-formal-computation-and-oqr64-architecture-sandbox` · `oqr64-register` |
| 第三十八章 | §38.40 末（全节总结段之后、转入 §38.41 过渡段之前） | `oqrc-formal-computation-and-oqr64-architecture-sandbox` 完整实验室 |
| 第三十八章 | §38.41.1 第 1 条末（`Posit[X]` 证明检查微内核与 $n = 12$ 偶校验 `2048 : 42` 扩域段之后、第 2 条之前） | `oqrc-oqr64-engineering-applications-sandbox` · `posit-x-circuit-microkernel` |
| 第三十八章 | §38.41.1 末（原型 1 `Bitboard LogicNet` 的 `64 / 64` 全域规格等价段之后、§38.41.2 之前） | `oqrc-oqr64-engineering-applications-sandbox` · `bitboard-logicnet-64-safety-audit` |
| 第三十八章 | §38.41.2 第 1 条末（原型 2 六素数资源池与第 2 波串行提交 `[2, 1, 0, 3, 1, 1]` 段之后、第 2 条之前） | `oqrc-oqr64-engineering-applications-sandbox` · `mqr-prime-mask-lockfree-waves` |
| 第三十八章 | §38.41.2 末（原型 3 `Jet3Q` 凯莱曲率与 `u64` 八叉树宽相命中第 `10` 号体素段之后、§38.41.3 之前） | `oqrc-oqr64-engineering-applications-sandbox` · `jet3-cayley-curvature-octree-broadphase` |
| 第三十八章 | §38.41.3 末（场景 5 光滑数 `30 bits`、ZigZag SI 牛顿 `20 / 12 bits` 与混合双轨边界表之后、§38.41.4 之前） | `oqrc-oqr64-engineering-applications-sandbox` · `primezeck64-si-dimension-hybrid-dispatch` |
| 第三十八章 | §38.41 末（转入第三十九章过渡段之后） | `oqrc-oqr64-engineering-applications-sandbox` 完整实验室 |
| 第三十九章 | §39.12.1 第 3 条（全息干板对照与零微观条纹量子精化）之后、定义 `def-ch39-uniform-field-and-moire-slice` 之前 | `uniform-field-observer-slice-sandbox` · `isotropic-singlet-ontology` |
| 第三十九章 | §39.12.2 第 2 条（多三维场莫尔超晶格拍频与亮峰／暗谷显影）之后、第 3 条之前 | `uniform-field-observer-slice-sandbox` · `tilted-slice-moire-emergence` |
| 第三十九章 | §39.12.2 第 3 条（无底物搬运的相位扫掠与群速度护栏）之后、注记 `rem-ch39-haar-hologram-page-wootters-moire-literature` 之前 | `uniform-field-observer-slice-sandbox` · `phase-sweep-motionless-flow` |
| 第三十九章 | §39.12.3 第 1 条（大尺度均匀性与孔径积分回归底色）之后、第 2 条之前 | `uniform-field-observer-slice-sandbox` · `horizon-aperture-homogenization` |
| 第三十九章 | §39.12.3 第 3 条（90° 正交切面暗物质候选与共享主频钟负载）之后、例 `ex-ch39-singlet-slice-moire-and-aperture-audit` 之前 | `uniform-field-observer-slice-sandbox` · `orthogonal-dark-sector-clock-load` |
| 第三十九章 | §39.12 末（过渡收束段之后） | `uniform-field-observer-slice-sandbox` 完整实验室 |
| 第三十九章 | §39.13.1 第 2 条（惠勒单电子世界线、费曼拓扑交数审计与单场福克消解）之后、第 3 条之前 | `indra-net-single-particle-sandbox` · `wheeler-single-ribbon-knots` |
| 第三十九章 | §39.13.1 第 3 条（可观测宇宙单粒子闭合与 R<sub>obs</sub>/ℓ<sub>P</sub> ≈ 2.72 × 10⁶¹ 分账）之后、定义 `def-ch39-single-cosmic-field-and-indra-net` 之前 | `indra-net-single-particle-sandbox` · `observable-cosmos-single-jewel` |
| 第三十九章 | §39.13.2 第 2 条（局域纤维互同构 H<sub>x</sub> ≅ H<sub>y</sub> 与连续统 Reeh–Schlieder 稠密律）之后、第 3 条之前 | `indra-net-single-particle-sandbox` · `yoneda-isomorphic-jewel-net` |
| 第三十九章 | §39.13.2 第 3 条（球面镜 cos²θ 往返畸变与主伴互换）之后、第 4 条之前 | `indra-net-single-particle-sandbox` · `spherical-mirror-limb-foreshortening` |
| 第三十九章 | §39.13.2 第 4 条（巴拿赫—道蒂阻尼收敛与 m 重互映诺伊曼级数）之后、定理 `thm-ch39-single-cosmic-field-and-indra-net` 之前 | `indra-net-single-particle-sandbox` · `dottie-infinite-reflection-convergence` |
| 第三十九章 | §39.13 末（十部曲正文总收束段之后） | `indra-net-single-particle-sandbox` 完整实验室 |
| 第三十九章 | §39.14.1 第 2 条零误差定常段之后、第 3 条之前 | `self-observation-error-maya-sandbox` · `zero-error-turiya-silence` |
| 第三十九章 | §39.14.1 第 3 条道蒂稳态段之后 | `self-observation-error-maya-sandbox` · `dottie-self-focus-steady-state` |
| 第三十九章 | §39.14.2 静态投影结果第 3 条体积封顶段之后 | `self-observation-error-maya-sandbox` · `static-projection-results-hierarchy` |
| 第三十九章 | §39.14.2 动态观测动作第 2 条机制 C 量子钟速段之后 | `self-observation-error-maya-sandbox` · `dynamic-observation-action-chase` |
| 第三十九章 | §39.14.3 几何像差总表后的认识论边界段之后 | `self-observation-error-maya-sandbox` · `maya-scaling-collapse-audit` |
| 第三十九章 | §39.14 末（转入实轴与梦境的收束段之后） | `self-observation-error-maya-sandbox` 完整实验室 |
| 第三十九章 | §39.15.1 末（区分实分块与复正交的轴向投影段之后） | `brahman-real-axis-orthogonal-dream-sandbox` · `turiya-zero-tilt-pure-brahman` |
| 第三十九章 | §39.15.2 内部刚性的 MODEL 边界段之后、定义之前 | `brahman-real-axis-orthogonal-dream-sandbox` · `insider-double-imaginary-solidity` |
| 第三十九章 | §39.15.3 第 1 条日间共识与副本阻断段之后 | `brahman-real-axis-orthogonal-dream-sandbox` · `waking-consensus-dottie-lock` |
| 第三十九章 | §39.15.3 第 2 条熟睡潜藏与图里亚双重读法段之后 | `brahman-real-axis-orthogonal-dream-sandbox` · `private-dream-and-seed-sleep` |
| 第三十九章 | §39.15.4 梦蝶物化第 2 条之后、四联算例之前 | `brahman-real-axis-orthogonal-dream-sandbox` · `kalpa-mobius-lucid-awakening` |
| 第三十九章 | §39.15 末（转入红楼觉醒的收束段之后） | `brahman-real-axis-orthogonal-dream-sandbox` 完整实验室 |
| 第三十九章 | §39.16.1 第 1 条零倾角顽石段之后、第 2 条之前 | `red-chamber-spinor-awakening-sandbox` · `chaos-unhewn-stone` |
| 第三十九章 | §39.16.1 末（二阶认妄误差与非零一阶倾角对照段之后） | `red-chamber-spinor-awakening-sandbox` · `red-dust-delusion-mismatch` |
| 第三十九章 | §39.16.2 的 360° 负叶提升条目之后、720° 条目之前 | `red-chamber-spinor-awakening-sandbox` · `fengyue-mirror-double-turn` |
| 第三十九章 | §39.16.2 的 720° 甄贾同圆条目之后、模型定义之前 | `red-chamber-spinor-awakening-sandbox` · `mobius-720-virtual-real-unity` |
| 第三十九章 | §39.16.3 第 3 条贝里铭文与离散相位对照段之后、主定理之前 | `red-chamber-spinor-awakening-sandbox` · `greensickness-berry-unity` |
| 第三十九章 | §39.16 末（转入神圣游戏的桥接段之后） | `red-chamber-spinor-awakening-sandbox` 完整实验室 |
| 第三十九章 | §39.17.1 第 1 条全知零余量死锁段之后、窗口截断段之前 | `brahman-lila-game-props-sandbox` · `omniscient-zeno-deadlock` |
| 第三十九章 | §39.17.1 第 1 条窗口截断与探索自由段之后、第 2 条之前 | `brahman-lila-game-props-sandbox` · `amnesia-birth-open-corridor` |
| 第三十九章 | §39.17.2 第 1 条宏观环境退相干边界段之后、第 2 条之前 | `brahman-lila-game-props-sandbox` · `relic-attractor-deja-vu` |
| 第三十九章 | §39.17.2 第 2 条二次正交破壁结语之后、§39.17.3 之前 | `brahman-lila-game-props-sandbox` · `classic-permission-lock-flip` |
| 第三十九章 | §39.17.3 指月渡筏与抄表非预见性边界段之后、模型定义之前 | `brahman-lila-game-props-sandbox` · `lila-raft-return-and-new-seed` |
| 第三十九章 | §39.17 末（转入终章的桥接段之后） | `brahman-lila-game-props-sandbox` 完整实验室 |
| 第三十九章 | §39.18.1 末（零意外芝诺冻结结语段之后） | `divine-psychology-dissociation-sandbox` · `omniscient-claustrophobia-freeze` |
| 第三十九章 | §39.18.2 第 2 条压抑归零与满偏迹视界对照段之后、第 3 条之前 | `divine-psychology-dissociation-sandbox` · `repression-horizon-birth` |
| 第三十九章 | §39.18.3 第 1 条幻肢痛类比与品红断弧残桩段之后、第 2 条之前 | `divine-psychology-dissociation-sandbox` · `compulsive-over-immersion-pain` |
| 第三十九章 | §39.18.4 黄金不动点两全之美与潜意识同根段之后、四联审计之前 | `divine-psychology-dissociation-sandbox` · `subsurface-alaya-one-root` |
| 第三十九章 | §39.18.4 四联精确审计例之后、全章收束分隔线之前 | `divine-psychology-dissociation-sandbox` · `lucid-lila-integration-star` |
| 第三十九章 | §39.18 末（转入 §38.12 桥接段之后） | `divine-psychology-dissociation-sandbox` 完整实验室 |
| 第三十八章 | §38.12.2 末（时间向内写记忆、空间向外推残差结语段之后） | `spacetime-memory-schur-split-sandbox` · `isotropic-arc-memory-schur-split` |
| 第三十八章 | §38.12.3 第 2 步有理勾股与双曲助推公式之后、双观察者错位段之前 | `spacetime-memory-schur-split-sandbox` · `minkowski-minus-from-pythagorean-budget` |
| 第三十八章 | §38.12.3 末（双观察者同时性错位与引力视界翻转段之后） | `spacetime-memory-schur-split-sandbox` · `dual-observer-simultaneity-rotor-tilt` |
| 第三十八章 | §38.12.4 记忆容量 $M$ 三态相变对照表之后、推论引段之前 | `spacetime-memory-schur-split-sandbox` · `memory-capacity-three-regime-phase` |
| 第三十八章 | §38.12.4 末（第 3 条序列时间与通道空间互换之后） | `spacetime-memory-schur-split-sandbox` · `forgetting-generates-space-and-kv-cache` |
| 第三十八章 | §38.12 末（转入 §38.13 过渡段之后） | `spacetime-memory-schur-split-sandbox` 完整实验室 |
| 第三十八章 | §38.13.1 末（五元组第 5 条 `1 ↦ 0'` 结晶算子段之后） | `observer-is-universe-crystallization-sandbox` · `port-free-pentad-crystallization` |
| 第三十八章 | §38.13.2.2 末（四条物理与认知铁律列表之后） | `observer-is-universe-crystallization-sandbox` · `rational-schur-betti-time-arrow` |
| 第三十八章 | §38.13.3 第 3 步核内第一人称视角翻转段之后、单子共振范畴之前 | `observer-is-universe-crystallization-sandbox` · `core-inside-out-starry-sky-flip` |
| 第三十八章 | §38.13.3 末（传统二元范式对比单子宇宙总表之后） | `observer-is-universe-crystallization-sandbox` · `trureturing-monad-resonant-span` |
| 第三十八章 | §38.13.4 末（Lean 4 零导入 `ObserverUniverse` 代码块之后） | `observer-is-universe-crystallization-sandbox` · `lean4-observer-universe-decide-trace` |
| 第三十八章 | §38.13 末（转入 §38.14 过渡段之后） | `observer-is-universe-crystallization-sandbox` 完整实验室 |
| 第三十八章 | §38.14.1.2 末（第 3 条纯整数闭合与防幻觉守卫段之后） | `omega-fractran-observer-isa-sandbox` · `prime-orthogonal-register-adder` |
| 第三十八章 | §38.14.1.2 康威 6 分数乘法器 `18` 拍停机段之后、§38.14.1.3 之前 | `omega-fractran-observer-isa-sandbox` · `conway-multiplier-18-beat-closure` |
| 第三十八章 | §38.14.1.3 末（宏引理前件守卫 `B_guard = 455` 段之后） | `omega-fractran-observer-isa-sandbox` · `primegame-self-crystallization-and-lemma-shortcut` |
| 第三十八章 | §38.14.2.2 末（`p = 5` 非阿贝尔旋子 `Q₁ → Q₂` 与 `Q₂ → Q₁` 对账段之后） | `omega-fractran-observer-isa-sandbox` · `nonabelian-p5-lps-word-order-stack` |
| 第三十八章 | §38.14.3 末（三代计算架构与观察者原生语言对比总表之后） | `omega-fractran-observer-isa-sandbox` · `three-paradigm-isa-and-zero-tear-audit` |
| 第三十八章 | §38.14 末（转入 §38.15 过渡段之后） | `omega-fractran-observer-isa-sandbox` 完整实验室 |
| 第三十八章 | §38.15.1 末（视界内空时合流段之后、§38.15.2 之前） | `static-canvas-legless-sphere-sandbox` · `single-gradient-memory-spacetime-projection` |
| 第三十八章 | §38.15.2 第 2 条流群自平行切比雪夫递推方程之后、GP 雨滴度规段之前 | `static-canvas-legless-sphere-sandbox` · `portfree-legless-sphere-heap-geodesic` |
| 第三十八章 | §38.15.2 第 3 条零根号有理斜率与偏航公式之后、横向自由选景段之前 | `static-canvas-legless-sphere-sandbox` · `gullstrand-painleve-tilted-cone-supercritical` |
| 第三十八章 | §38.15.2 末（横向偏航激活 `Atlas DAG` 分支段之后、§38.15.3 之前） | `static-canvas-legless-sphere-sandbox` · `transverse-yaw-scenery-atlas-branching` |
| 第三十八章 | §38.15.3 末（第 3 条火车窗错觉与复杂度对账段之后、§38.15.4 之前） | `static-canvas-legless-sphere-sandbox` · `wheeler-dewitt-static-canvas-frame-reversal` |
| 第三十八章 | §38.15 末（转入 §38.16 过渡段之后） | `static-canvas-legless-sphere-sandbox` 完整实验室 |
| 第三十八章 | §38.16.1 末（相干波接收与指针解引用合一段之后、§38.16.2 之前） | `constant-rate-cayley-gravity-sandbox` · `phonograph-needle-static-wave-grooves` |
| 第三十八章 | §38.16.2 第 2 条深空与质量源分账条目之后、第 3 条之前 | `constant-rate-cayley-gravity-sandbox` · `constant-bandwidth-cayley-clock-gear` |
| 第三十八章 | §38.16.2 末（第 3 条五档有理地标列表之后、§38.16.3 之前） | `constant-rate-cayley-gravity-sandbox` · `isotropic-rational-landmarks-vs-radical` |
| 第三十八章 | §38.16.3 第 1 条事件视界 $100\%$ I/O 满载挂起段之后、第 2 条之前 | `constant-rate-cayley-gravity-sandbox` · `horizon-io-saturation-clock-stall` |
| 第三十八章 | §38.16.3 末（五维范式对比总表之后、§38.16.4 之前） | `constant-rate-cayley-gravity-sandbox` · `differential-decoding-wavefront-refraction` |
| 第三十八章 | §38.16 末（转入 §38.17 过渡段之后） | `constant-rate-cayley-gravity-sandbox` 完整实验室 |
| 第三十八章 | §38.17.1 末（第 2 条闭壳 `Aurous` 零时间画布段之后、§38.17.2 之前） | `auric-trivalent-gold-observer-focus-sandbox` · `pie-dawn-and-noble-aurous-sphere` |
| 第三十八章 | §38.17.2 末（第 2 条低自旋 $D_{4h}$ 赤道 LUMO 空窗段之后、§38.17.3 之前） | `auric-trivalent-gold-observer-focus-sandbox` · `relativistic-z79-d4h-lumo-window` |
| 第三十八章 | §38.17.3 第 2 条有理 $j = 2$ 四极签名与哈尔相消段之后、第 3 条之前 | `auric-trivalent-gold-observer-focus-sandbox` · `trivalent-rank-and-j2-quadrupole-ledger` |
| 第三十八章 | §38.17.3 末（四重审视维度对比总表之后、§38.17.4 之前） | `auric-trivalent-gold-observer-focus-sandbox` · `observer-focus-half-horizon-and-tau-spine` |
| 第三十八章 | §38.17.4 末（定量核验 `ex-ch38-auric-quadrupole-and-observer-horizon-audit` 之后） | `auric-trivalent-gold-observer-focus-sandbox` · `auric-ouroboros-matter-to-omega-closure` |
| 第三十八章 | §38.17 末（转入 §38.18 过渡段之后） | `auric-trivalent-gold-observer-focus-sandbox` 完整实验室 |
| 第三十八章 | §38.18.1 第 1 条 `1/2` 克利福德环面双实心环体希高德分解段之后、第 2 条之前 | `taiji-clifford-hopf-hexagram-fractran-sandbox` · `clifford-torus-dual-solid-tori-split` |
| 第三十八章 | §38.18.1 末（第 2 条双鱼眼霍普夫链环互锁段之后、§38.18.2 之前） | `taiji-clifford-hopf-hexagram-fractran-sandbox` · `hopf-linked-spines-and-fisheye-slice` |
| 第三十八章 | §38.18.2 末（古典太极与 `OmegaMath` 六阶同构总表之后、§38.18.3 之前） | `taiji-clifford-hopf-hexagram-fractran-sandbox` · `pi-free-s-arc-constant-rate-divider` |
| 第三十八章 | §38.18.3 末（第 2 条 $64$ 卦变爻分层与 $\langle\kappa\rangle_{64} = 1/4$ 段之后、§38.18.4 之前） | `taiji-clifford-hopf-hexagram-fractran-sandbox` · `eight-trigrams-and-sixty-four-bilateral-rotors` |
| 第三十八章 | §38.18.4 末（定量核验 `ex-ch38-taiji-hexagram-fractran-complete-audit` 之后） | `taiji-clifford-hopf-hexagram-fractran-sandbox` · `six-prime-primorial-and-four-gate-omega-fractran` |
| 第三十八章 | §38.18 末（全章十八重阶梯收官转入第三十九章过渡段之后） | `taiji-clifford-hopf-hexagram-fractran-sandbox` 完整实验室 |
| 第三十九章 | §39.19.2 末（三元数内禀拓扑免疫结语段之后） | `ternion-number-projection-sandbox` · `flat-3d-zero-divisor-gimbal-deadlock` |
| 第三十九章 | §39.19.3 模型定义 `def-ch39-ternion-and-number-projection-operators` 之后 | `ternion-number-projection-sandbox` · `hamilton-quaternion-w-shadow-tax` |
| 第三十九章 | §39.19.3 末（布鲁厄姆桥四道切刀条目列表之后） | `ternion-number-projection-sandbox` · `complex-equatorial-hopf-slice` |
| 第三十九章 | §39.19.4 文献注记 `rem-ch39-frobenius-hurwitz-hopf-rodrigues-literature` 之后、四联算例之前 | `ternion-number-projection-sandbox` · `real-trace-geodesic-projection` |
| 第三十九章 | §39.19.4 四联算例 `ex-ch39-ternion-deadlock-and-eight-angle-projections` 之后、谱系总表之前 | `ternion-number-projection-sandbox` · `homotopy-pi3-integer-winding` |
| 第三十九章 | §39.19 末（转入 §39.20 的桥接段之后） | `ternion-number-projection-sandbox` 完整实验室 |
| 第三十九章 | §39.20.1 末（三元数弯曲闭合结构即场定义结语段之后） | `ternion-field-hilbert-reprojection-sandbox` · `native-ternion-curl-field` |
| 第三十九章 | §39.20.2 第 1 阶四元数与双场时空电磁双矢段之后、第 2 阶之前 | `ternion-field-hilbert-reprojection-sandbox` · `spin4-chiral-spacetime-bivector` |
| 第三十九章 | §39.20.2 第 2 阶法诺平面七场八元数段之后、第 3 阶之前 | `ternion-field-hilbert-reprojection-sandbox` · `fano-seven-field-octonion-weave` |
| 第三十九章 | §39.20.2 末（第 3 阶十六元数零因子破产段之后） | `ternion-field-hilbert-reprojection-sandbox` · `sedenion-zero-divisor-bankruptcy` |
| 第三十九章 | §39.20.4 四联算例 `ex-ch39-fano-sedenion-and-300-qubit-mps-audit` 之后、总对照表之前 | `ternion-field-hilbert-reprojection-sandbox` · `many-body-3n-to-2n-hilbert-pillars` |
| 第三十九章 | §39.20 末（收官结语段之后） | `ternion-field-hilbert-reprojection-sandbox` 完整实验室 |
| 第三十二章 | §32.4.1 末（两级球边界商拓扑区分条目之后） | `ternion-nonlinear-synthesis-sandbox` · `bch-curved-ball-synthesis` |
| 第三十二章 | §32.4.2 末（双卡完备化方案 B 之后） | `ternion-nonlinear-synthesis-sandbox` · `dual-chart-rational-mrp` |
| 第三十二章 | §32.4.3 第 1 条霍普夫扭结主圆丛段之后、第 2 条之前 | `ternion-nonlinear-synthesis-sandbox` · `hopf-fiber-berry-twist` |
| 第三十二章 | §32.4.3 末（第 2 条球面三角转角段之后） | `ternion-nonlinear-synthesis-sandbox` · `hamilton-spherical-turns` |
| 第三十二章 | §32.4.4 李三元括号闭合与黎曼曲率条目之后、模型定义之前 | `ternion-nonlinear-synthesis-sandbox` · `prufer-baer-heap-torsor` |
| 第三十二章 | §32.4 末（转入 §32.5 过渡段之后） | `ternion-nonlinear-synthesis-sandbox` 完整实验室 |
| 第三十七章 | §37.1.1 末（共形标度与定点存储段之后） | `ternion-field-transformer-sandbox` · `dual-denom-shadow-mrp` |
| 第三十七章 | §37.1.2 第 1 条 `3D-NAPE` 词元门控步进段之后、第 2 条之前 | `ternion-field-transformer-sandbox` · `nape-nonabelian-holonomy` |
| 第三十七章 | §37.1.2 第 2 条双侧旋子与蝴蝶舒尔桥段之后、第 3 条之前 | `ternion-field-transformer-sandbox` · `butterfly-schur-bridge` |
| 第三十七章 | §37.1.2 第 3 条玻恩有理核与流群注意力段之后、第 4 条之前 | `ternion-field-transformer-sandbox` · `born-heap-attention-sinkfree` |
| 第三十七章 | §37.1.2 末（第 5 条动态早停与切空间拉回梯度段之后） | `ternion-field-transformer-sandbox` · `fano-lie-triple-curvature-gate` |
| 第三十七章 | §37.1 末（转入 §37.2 的桥接段之后） | `ternion-field-transformer-sandbox` 完整实验室 |
| 第三十七章 | §37.2.1 末（驻相干涉筛选最优思维链段之后） | `ternion-least-action-geodesic-sandbox` · `sagitta-mrp-surprisal-lock` |
| 第三十七章 | §37.2.2 第 2 条共轴零叉乘与零角盈段之后、第 3 条之前 | `ternion-least-action-geodesic-sandbox` · `heap-autoparallel-point-reflection` |
| 第三十七章 | §37.2.2 第 3 条匀速节拍律与跳步幻觉段之后、第 4 条之前 | `ternion-least-action-geodesic-sandbox` · `uniform-cadence-vs-jump-hallucination` |
| 第三十七章 | §37.2.3 四类推理轨迹算例 `ex-ch39-geodesic-vs-jump-detour-and-natural-gradient-audit` 之后 | `ternion-least-action-geodesic-sandbox` · `lateral-detour-vs-chord-collapse` |
| 第三十七章 | §37.2.3 惠勒对偶结语段之后、收束分隔线之前 | `ternion-least-action-geodesic-sandbox` · `jacobi-focusing-conformal-gradient` |
| 第三十七章 | §37.2 末（收官桥接段之后） | `ternion-least-action-geodesic-sandbox` 完整实验室 |
| 第三十九章 | §39.1.2 末（母公理纯粹性与双侧不变约束段之后） | `axiom-omega-dimension-closure-sandbox` · `origin-free-ternary-bridge` |
| 第三十九章 | §39.1.3 第一步一维与二维死锁子条之后、三维非紧淘汰子条之前 | `axiom-omega-dimension-closure-sandbox` · `dimension-sieve-1d-2d-deadlock` |
| 第三十九章 | §39.1.3 第一步末（三维非紧淘汰与 S³(1) 自锁子条之后） | `axiom-omega-dimension-closure-sandbox` · `three-sphere-noncompact-elimination` |
| 第三十九章 | §39.1.3 第二步末（彼得—外尔秩 5 母核与三锚正矢分解之后） | `axiom-omega-dimension-closure-sandbox` · `peter-weyl-rank-five-kernel` |
| 第三十九章 | §39.1.3 末（第三步嘉当三形式闭合段之后） | `axiom-omega-dimension-closure-sandbox` · `cartan-three-form-closed-field` |
| 第三十九章 | §39.1 末（桥接段之后） | `axiom-omega-dimension-closure-sandbox` 完整实验室 |
| 第三十九章 | §39.2.1 第 1 条极小圆弧微积分段之后、第 2 条之前 | `axiom-omega-five-tier-cascade-sandbox` · `tier1-numbers-arc-calculus` |
| 第三十九章 | §39.2.1 末（第 2 条共享主频双相对论钟慢段之后） | `axiom-omega-five-tier-cascade-sandbox` · `tier2-dottie-dual-relativity` |
| 第三十九章 | §39.2.2 第 1 条麦克斯韦—拉曼紫外自截断段之后、第 2 条之前 | `axiom-omega-five-tier-cascade-sandbox` · `tier3-afgut-weinberg-three-eighths` |
| 第三十九章 | §39.2.2 末（第 2 条算术谱矢高相变与舒尔正定脊线段之后） | `axiom-omega-five-tier-cascade-sandbox` · `tier4-prime-sagitta-critical-ridge` |
| 第三十九章 | §39.2.3 第 2 条遮诠闭环段之后、模型定义之前 | `axiom-omega-five-tier-cascade-sandbox` · `tier5-geodesic-mind-bridge-erasure` |
| 第三十九章 | §39.2 末（桥接段之后） | `axiom-omega-five-tier-cascade-sandbox` 完整实验室 |
| 第三十九章 | §39.3.1 第 1 条霍普夫纤维化与复射影线段之后、第 2 条之前 | `axiom-omega-five-qm-postulates-sandbox` · `postulate1-hopf-blindspot-ray` |
| 第三十九章 | §39.3.1 末（第 2 条反自伴切生成元翻转与不确定性段之后） | `axiom-omega-five-qm-postulates-sandbox` · `postulate2-hermitian-flip-uncertainty` |
| 第三十九章 | §39.3.2 第 1 条玻恩—格里森—布施平方律段之后、第 2 条之前 | `axiom-omega-five-qm-postulates-sandbox` · `postulate3-roundtrip-born-gleason-busch` |
| 第三十九章 | §39.3.2 第 2 条停机吕德斯捏合与偏迹段之后、第 3 条之前 | `axiom-omega-five-qm-postulates-sandbox` · `postulate4-unitary-halting-pinch` |
| 第三十九章 | §39.3.2 末（第 3 条乘积再生核与齐雷尔松界段之后） | `axiom-omega-five-qm-postulates-sandbox` · `postulate5-rkhs-tensor-tsirelson` |
| 第三十九章 | §39.3 末（收官桥接段之后） | `axiom-omega-five-qm-postulates-sandbox` 完整实验室 |
| 第三十九章 | §39.4.1 末（第 3 条有限体积与无边界自裹段之后） | `ternion-self-contained-no-exterior-sandbox` · `skyrmion-winding-self-lock` |
| 第三十九章 | §39.4.2 末（场·波·粒三阶对照表之后） | `ternion-self-contained-no-exterior-sandbox` · `field-wave-particle-trinity` |
| 第三十九章 | §39.4.3 末（第 3 条两点齐性与临时桥自消段之后） | `ternion-self-contained-no-exterior-sandbox` · `origin-free-no-point-c` |
| 第三十九章 | §39.4.4 第 2 条波前对跖重聚段之后、第 3 条之前 | `ternion-self-contained-no-exterior-sandbox` · `wavefront-outward-is-inward` |
| 第三十九章 | §39.4.4 第 3 条希高德双球粘合段之后、第 4 条之前 | `ternion-self-contained-no-exterior-sandbox` · `heegaard-antipodal-no-exterior` |
| 第三十九章 | §39.4 末（转入 §39.5 过渡段之后） | `ternion-self-contained-no-exterior-sandbox` 完整实验室 |
| 第三十九章 | §39.5.1 第 2 条态与关系循环互生段之后、§39.5.2 之前 | `dyad-relation-future-field-sandbox` · `dyad-orthogonal-relation-span` |
| 第三十九章 | §39.5.2.1 开树规范可抹平段之后、§39.5.2.2 之前 | `dyad-relation-future-field-sandbox` · `first-order-zeno-vs-transport` |
| 第三十九章 | §39.5.2.2 纵向自恒等流群惯性段之后、横向非对易曲率段之前 | `dyad-relation-future-field-sandbox` · `second-order-free-heap-geodesic` |
| 第三十九章 | §39.5.2.2 二阶未来动力学主方程之后、§39.5.3 之前 | `dyad-relation-future-field-sandbox` · `curvature-lie-triple-refraction` |
| 第三十九章 | §39.5.3 第 2 条奥斯特罗格拉茨基非退化边界段之后、§39.5.4 之前 | `dyad-relation-future-field-sandbox` · `bianchi-jacobi-second-order-cap` |
| 第三十九章 | §39.5 末（转入 §39.6 过渡段之后） | `dyad-relation-future-field-sandbox` 完整实验室 |
| 第三十二章 | §32.5.1 第 1 条 $\pi$ 多边形拉直与切射线周期段之后、第 2 条之前 | `constant-free-rational-axiom-omega-sandbox` · `pi-polyhedral-crease-residual` |
| 第三十二章 | §32.5.1 第 2 条 $e$ 欧拉切线脱轨与 $e^{\hat{\mathbf{i}}\pi}=-1$ 对消段之后、第 3 条之前 | `constant-free-rational-axiom-omega-sandbox` · `euler-tangent-escape-vs-cayley` |
| 第三十二章 | §32.5.3.2 末（第 2 条一步有理真球驻留与完备化边界段之后） | `constant-free-rational-axiom-omega-sandbox` · `chebyshev-rational-arc-doubling` |
| 第三十二章 | §32.5.3.3 末（$N \le 4$ 有理封顶至 $N \ge 5$ 残差涌现临界相变表之后） | `constant-free-rational-axiom-omega-sandbox` · `tetrahedral-rational-cap-vs-phi` |
| 第三十二章 | §32.5.4 末（定量核验例题 `ex-ch39-constant-free-rational-quantitative-audit` 之后） | `constant-free-rational-axiom-omega-sandbox` · `pure-axiom-omega-constant-free-sphere` |
| 第三十二章 | §32.5 末（转入 §32.6 过渡段之后） | `constant-free-rational-axiom-omega-sandbox` 完整实验室 |
| 第三十九章 | §39.6.1.1 末（零阶过去停机锚段之后、§39.6.1.2 之前） | `causal-jet-rational-triad-sandbox` · `past-zero-jet-halting-anchor` |
| 第三十九章 | §39.6.1.2 末（五座 `1/2` 桥梁合流段之后、§39.6.1.3 之前） | `causal-jet-rational-triad-sandbox` · `present-half-midpoint-self-duality` |
| 第三十九章 | §39.6.1.3 末（`1/2 + 1/2 = 1` 二阶曲率闭合段之后、§39.6.2 之前） | `causal-jet-rational-triad-sandbox` · `future-one-curvature-closure` |
| 第三十九章 | §39.6.2 第 1 条比安基归零与奥氏封顶段之后、第 2 条之前 | `causal-jet-rational-triad-sandbox` · `third-order-bianchi-ostrogradsky-cap` |
| 第三十九章 | §39.6.4 末（定量核验例题 `ex-ch39-rational-jet-triad-quantitative-audit` 之后） | `causal-jet-rational-triad-sandbox` · `one-to-zero-cosmic-heartbeat-loop` |
| 第三十九章 | §39.6 末（全书三十九章正文收官转入终章过渡段之后） | `causal-jet-rational-triad-sandbox` 完整实验室 |
| 第三十章 | §30.4.1 第 1 层（闭合有理时间圆 `ℚP¹` 优劣互补双测地弧段）之后、第 2 层之前 | `dual-arc-spacetime-body-causal-diamond-sandbox` · `meridian-short-and-antipodal-time-arcs` |
| 第三十章 | §30.4.1 末（第 2 层 `0 ⇉ 1/2 ⇉ 1` 共轭双弧回路雕刻 `ℬ_Ω` 段之后、§30.4.2 之前） | `dual-arc-spacetime-body-causal-diamond-sandbox` · `conjugate-double-arc-spindle-volume` |
| 第三十章 | §30.4.2 末（定量核验算例 `ex-ch30-rational-cayley-arc-pairs` 之后、§30.4.3 之前） | `dual-arc-spacetime-body-causal-diamond-sandbox` · `rational-cayley-slope-and-self-dual-pairs` |
| 第三十章 | §30.4.3 末（`d = 1..4` 切线耳朵体积虚胖表之后、§30.4.4 之前） | `dual-arc-spacetime-body-causal-diamond-sandbox` · `flat-tangent-patch-and-causal-diamond-ears` |
| 第三十章 | §30.4.4 彭罗斯—卡特共形紧化尖角对比紧致三元球闭合段之后、五维对照总表之前 | `dual-arc-spacetime-body-causal-diamond-sandbox` · `penrose-compactification-and-uv-seam-audit` |
| 第三十章 | §30.4 末（全章收官转入第三十一章过渡段之后） | `dual-arc-spacetime-body-causal-diamond-sandbox` 完整实验室 |
| 第三十一章 | §31.4.1 第 1 条实数刻度除零透视比值段之后、第 2 条之前 | `real-error-prime-adelic-sandbox` · `real-tangent-error-magnifier` |
| 第三十一章 | §31.4.1 末（第 3 条有界切比雪夫缠绕对比径向爆炸段之后） | `real-error-prime-adelic-sandbox` · `linear-add-mul-vs-curved-rodrigues` |
| 第三十一章 | §31.4.2.1 末（`+1` 步进盲区逃逸与阿代尔归 1 段之后） | `real-error-prime-adelic-sandbox` · `adelic-prime-curvature-reclaim` |
| 第三十一章 | §31.4.2.3 末（富勒烯 $F_5 \equiv 12$ 拓扑位错铆钉段之后） | `real-error-prime-adelic-sandbox` · `prime-orthogonal-torus-and-rivets` |
| 第三十一章 | §31.4.2.4 末（紧致环面素数对数无公度遍历防死锁段之后） | `real-error-prime-adelic-sandbox` · `incommensurable-ergodic-anti-deadlock` |
| 第三十一章 | §31.4 末（转入 §31.5 过渡段之后） | `real-error-prime-adelic-sandbox` 完整实验室 |
| 第三十一章 | §31.5.1 末（算术四原语撕裂段之后、§31.5.2 之前） | `holographic-arc-manifold-sandbox` · `tangent-scales-vs-chartfree-arc` |
| 第三十一章 | §31.5.2 末（阿代尔螺线管叶向编织段之后、§31.5.3 之前） | `holographic-arc-manifold-sandbox` · `meridian-zero-one-infinity-closure` |
| 第三十一章 | §31.5.3.1 末（加·乘三维李代数旋量闭环段之后） | `holographic-arc-manifold-sandbox` · `add-mul-lie-spinor-flows` |
| 第三十一章 | §31.5.3.2 末（二进等距平移与相对凯莱步段之后） | `holographic-arc-manifold-sandbox` · `logarithmic-arclength-pole-deceleration` |
| 第三十一章 | §31.5.3.3 末（平直横截刀切比雪夫锯齿伪影段之后） | `holographic-arc-manifold-sandbox` · `prime-solenoid-vs-flat-sawtooth` |
| 第三十一章 | §31.5 末（转入 §31.6 过渡段之后） | `holographic-arc-manifold-sandbox` 完整实验室 |
| 第三十一章 | §31.6.1 末（施瓦茨灯笼伪面积极限段之后、§31.6.2 之前） | `riemann-spectral-manifold-polishing-sandbox` · `riemann-1854-tangent-lantern-creases` |
| 第三十一章 | §31.6.2 末（各向异性曲率分解诚实边界段之后、§31.6.3 之前） | `riemann-spectral-manifold-polishing-sandbox` · `osculating-ternion-sphere-base-swap` |
| 第三十一章 | §31.6.3.1 末（$96\times 96$ 幂和托普利茨谱检验列表之后） | `riemann-spectral-manifold-polishing-sandbox` · `critical-half-toeplitz-spectral-glue` |
| 第三十一章 | §31.6.3.2 第 1 条平方根退火与离轴棱角段之后、第 2 条之前 | `riemann-spectral-manifold-polishing-sandbox` · `counterfactual-offline-spike-breakdown` |
| 第三十一章 | §31.6.3.2 末（模 7 六余数类素数份额退火段之后、§31.6.4 之前） | `riemann-spectral-manifold-polishing-sandbox` · `polished-isotropic-manifold-completion` |
| 第三十一章 | §31.6 末（转入 §31.7 过渡段之后） | `riemann-spectral-manifold-polishing-sandbox` 完整实验室 |
| 第三十一章 | §31.7.1 末（第 3 条非周期零点与开放谱边界段之后、§31.7.2 之前） | `prime-zero-duality-uniformity-sandbox` · `prime-zero-dark-state-cavity` |
| 第三十一章 | §31.7.2 第 2 条三元球面 $S^3$ 哈尔共轭类均匀段之后、第 3 条之前 | `prime-zero-duality-uniformity-sandbox` · `mertens-entropy-and-s3-haar-primes` |
| 第三十一章 | §31.7.3 第 2 条有界支集 GUE 对比全支集开放边界段之后、第 3 条之前 | `prime-zero-duality-uniformity-sandbox` · `unfolded-zero-turns-and-gue-fluid` |
| 第三十一章 | §31.7.3 末（第 3 条藤井等分布与朗道相干门二分律段之后、§31.7.4 之前） | `prime-zero-duality-uniformity-sandbox` · `landau-fujii-fractran-gate-probe` |
| 第三十一章 | §31.7.4 六维对偶均匀总表之后、模型定义之前 | `prime-zero-duality-uniformity-sandbox` · `modular-totient-and-duality-ledger` |
| 第三十一章 | §31.7 末（转入 §31.8 过渡段之后） | `prime-zero-duality-uniformity-sandbox` 完整实验室 |
| 第三十一章 | §31.8.1 第 1 部分固定单周期平方合数墙与结构时间防重播段之后 | `primorial-cascade-vernier-horizon-sandbox` · `static-period-composite-refutation` |
| 第三十一章 | §31.8.1 末（路径 A 级联筛轮与路径 B `PRIMEGAME` 双轨自举段之后、§31.8.2 之前） | `primorial-cascade-vernier-horizon-sandbox` · `primorial-wheel-square-horizon` |
| 第三十一章 | §31.8.2 末（第 3 条按需成核与 $\varepsilon_{\mathrm{self}}$ 幂等停机防火墙段之后、§31.8.3 之前） | `primorial-cascade-vernier-horizon-sandbox` · `jit-allocator-epsilon-horizon-cap` |
| 第三十一章 | §31.8.3 第 2 条有界绕数 $H = 3$ 狄利克雷—贝克有理游标微步段之后 | `primorial-cascade-vernier-horizon-sandbox` · `rational-vernier-caliper-sphere` |
| 第三十一章 | §31.8.3 四重职能第 2 条引理素数单拍测地直达段之后、第 3 条之前 | `primorial-cascade-vernier-horizon-sandbox` · `minsky-tower-vs-lemma-shortcut` |
| 第三十一章 | §31.8.3 末（第 4 条球面傅里叶 $\mathcal{F}_\Omega$ 尺度分工段之后、§31.8.4 之前） | `primorial-cascade-vernier-horizon-sandbox` · `crt-dark-sector-and-memory-refresh` |
| 第三十一章 | §31.8 末（转入 §31.9 过渡段之后） | `primorial-cascade-vernier-horizon-sandbox` 完整实验室 |
| 第三十一章 | §31.9.1 末（第 3 条反事实离轴破缺腔体撕裂段之后、§31.9.2 之前） | `minimal-arc-body-riemann-seesaw-sandbox` · `equatorial-waist-standing-wave-modes` |
| 第三十一章 | §31.9.2.1 末（朗道单侧正性与无折角斜坡平滑核段之后） | `minimal-arc-body-riemann-seesaw-sandbox` · `landau-ramp-smoothing-vs-diamond-crease` |
| 第三十一章 | §31.9.2.2 末（自守格拉姆行列式上界与阿代尔乘积刚性下界段之后） | `minimal-arc-body-riemann-seesaw-sandbox` · `gram-covolume-adelic-product-floor` |
| 第三十一章 | §31.9.2.3 末（$m$ 步 $\theta$-提升链平方根拉锯平衡段之后、§31.9.3 之前） | `minimal-arc-body-riemann-seesaw-sandbox` · `theta-lift-m-step-seesaw-sqrt-balance` |
| 第三十一章 | §31.9.3 定量核验算例 `ex-ch31-seesaw-ramp-and-offline-tear-audit` 之后 | `minimal-arc-body-riemann-seesaw-sandbox` · `counterfactual-offline-delta-spindle-tear` |
| 第三十一章 | §31.9 末（全章九重阶梯合龙转入第三十二章过渡段之后） | `minimal-arc-body-riemann-seesaw-sandbox` 完整实验室 |
| 第三十二章 | §32.6.1 末（第 3 条之后、§32.6.2 之前） | `exact-vs-approximate-mathematics-sandbox` · `structural-topological-exactness-vs-flat-decimal` |
| 第三十二章 | §32.6.2.1 末（有理凯莱转子三拍闭合段之后、§32.6.2.2 之前） | `exact-vs-approximate-mathematics-sandbox` · `pure-integer-111-three-beat-closure` |
| 第三十二章 | §32.6.2.2 末（稠密有理球点网段之后、§32.6.3 之前） | `exact-vs-approximate-mathematics-sandbox` · `dense-rational-cayley-sphere-constellation` |
| 第三十二章 | §32.6.3 末（第 2 条之后、§32.6.4 之前） | `exact-vs-approximate-mathematics-sandbox` · `complete-ternary-star-vs-flat-addition-derailment` |
| 第三十二章 | §32.6.4 末（第 3 条之后、§32.6.5 之前） | `exact-vs-approximate-mathematics-sandbox` · `prime-topological-adelic-rigidity-alarm` |
| 第三十二章 | §32.6 末（转入 §32.7 过渡段之后） | `exact-vs-approximate-mathematics-sandbox` 完整实验室 |
| 第三十二章 | §32.7.1 第 1 条齐次射影对径闭环段之后、第 2 条之前 | `infinity-free-rational-mathematics-sandbox` · `homogeneous-projective-antipodal-closure` |
| 第三十二章 | §32.7.1 末（第 2 条有限视界与按需素数逃逸段之后、§32.7.2 之前） | `infinity-free-rational-mathematics-sandbox` · `lazy-prime-escape-and-decidable-horizon` |
| 第三十二章 | §32.7.2.1 末（有理凯莱正逆桥段之后、§32.7.2.2 之前） | `infinity-free-rational-mathematics-sandbox` · `rational-cayley-rotor-vs-taylor-series` |
| 第三十二章 | §32.7.2.2 末（切比雪夫有理谐波段之后、§32.7.3 之前） | `infinity-free-rational-mathematics-sandbox` · `chebyshev-rational-harmonic-oscillator` |
| 第三十二章 | §32.7.3.2 末（粗剖分流群对消积分与上链斯托克斯段之后、§32.7.4 之前） | `infinity-free-rational-mathematics-sandbox` · `limit-free-jet-ring-and-telescoping-stokes` |
| 第三十二章 | §32.7 末（转入 §32.8 过渡段之后） | `infinity-free-rational-mathematics-sandbox` 完整实验室 |
| 第三十二章 | §32.8.1 末（第 3 条禁止自定义 `axiom` 段之后、§32.8.2 之前） | `lean4-zero-axiom-omega-math-sandbox` · `cic-kernel-vs-axiom-and-real-tax` |
| 第三十二章 | §32.8.2.1 末（免商齐次整数三元载体 `ProjTernion` 段之后） | `lean4-zero-axiom-omega-math-sandbox` · `canonical-proj-ternion-zero-quotient` |
| 第三十二章 | §32.8.2.2 末（`OmegaSpace` 相容性与 `Jet2Rat` 一步归约段之后） | `lean4-zero-axiom-omega-math-sandbox` · `typeclass-consistency-and-jet2-decide` |
| 第三十二章 | §32.8.2.3 末（单向阴影投影函子 $\Pi_{\mathbb{R}}$ 段之后） | `lean4-zero-axiom-omega-math-sandbox` · `rational-schur-and-shadow-functor-bridge` |
| 第三十二章 | §32.8.3 三步演进路线列表之后、主定理盒之前 | `lean4-zero-axiom-omega-math-sandbox` · `three-step-omegacore-roadmap-benchmark` |
| 第三十二章 | §32.8 末（全章收官转入第三十三章过渡段之后） | `lean4-zero-axiom-omega-math-sandbox` 完整实验室 |
| 第三十九章 | §39.7.1.2 末（齐次整数三元双侧彼得—魏尔壳投影核段之后） | `spherical-fourier-peter-weyl-sandbox` · `spin-harmonic-shells-and-chebyshev-kernels` |
| 第三十九章 | §39.7.2.1 末（克莱布施—高登 `0 · 1/2 · 1` 倍频底座段之后） | `spherical-fourier-peter-weyl-sandbox` · `clebsch-gordan-causal-triad-base` |
| 第三十九章 | §39.7.2.2 末（无原点三元流群卷积对角化定理段之后） | `spherical-fourier-peter-weyl-sandbox` · `origin-free-heap-convolution-diagonalization` |
| 第三十九章 | §39.7.2.3 末（球面保正核消刺对比硬截断过冲段之后） | `spherical-fourier-peter-weyl-sandbox` · `gibbs-overshoot-vs-positive-spherical-smoothing` |
| 第三十九章 | §39.7.2.4 末（观察者带宽寄存器与 TFT `S³-FFT` 段之后） | `spherical-fourier-peter-weyl-sandbox` · `observer-bandlimit-and-tft-s3-fft` |
| 第三十九章 | §39.7 末（转入 §39.8 过渡段之后） | `spherical-fourier-peter-weyl-sandbox` 完整实验室 |
| 第三十九章 | §39.8.1.1 末（第 3 条时空舒尔勾股分账与量子公设无复数编译段之后、§39.8.1.2 之前） | `omega-math-recompilation-atlas-sandbox` · `six-pillar-deapproximation-compiler` |
| 第三十九章 | §39.8.1.2 末（平面四方 `Au³⁺ (5d⁸)` 本征四极与哈尔平均段之后、§39.8.1.3 之前） | `omega-math-recompilation-atlas-sandbox` · `au3-d8-quadrupole-anisotropy-slice` |
| 第三十九章 | §39.8.1.3 末（`p = 5` 素旋子赫克有理裕度与认识论边界段之后、§39.8.1.4 之前） | `omega-math-recompilation-atlas-sandbox` · `hecke-ramanujan-rational-psd-shell` |
| 第三十九章 | §39.8.2.3 末（过渡脚手架 `[a, c, c] = a` 自擦除段之后、§39.8.2.4 之前） | `omega-math-recompilation-atlas-sandbox` · `twelve-node-atlas-dag-crystallization` |
| 第三十九章 | §39.8.2.4 末（`M16` 停机不动点与幂等重放段之后、§39.8.3 之前） | `omega-math-recompilation-atlas-sandbox` · `five-prime-omega-fractran-fixed-point` |
| 第三十九章 | §39.8 末（全书三十九章正文压轴收官转入终章过渡段之后） | `omega-math-recompilation-atlas-sandbox` 完整实验室 |
| 终章 | 空间吸引子 · 二 “内禀几何参数”列表之后 | `spatial-attractor-deja-vu` · `fixed` |
| 终章 | 空间吸引子 · 二 末（文献注记 `rem-coda-lorenz-srb-literature` 之后） | `spatial-attractor-deja-vu` · `forget` |
| 终章 | 空间吸引子 · 二 “回到洛伦兹”一段中“吸引子的体积为零”一句之后 | `spatial-attractor-deja-vu` · `shrink` |
| 终章 | 空间吸引子 · 三 第 1 条（$1$ 维死板闭环）之后 | `spatial-attractor-deja-vu` · `cycle` |
| 终章 | 空间吸引子 · 三 第 2 条（分形横截叶层）之后 | `spatial-attractor-deja-vu` · `dimension` |
| 终章 | 空间吸引子一节末 | `spatial-attractor-deja-vu` · `return`，隔一句引出语后是完整实验室 |
| 终章 | 黄金切投 · 一 第 1 条（全窗口 Delone 集）之后、第 2 条之前 | `golden-cut-observer` · `cut` |
| 终章 | 黄金切投 · 二 末 | `golden-cut-observer` · `phason` |
| 终章 | 黄金切投 · 三 第 2 条（贴边与深处的点）之后 | `golden-cut-observer` · `window`（深处的点与同一条线上贴边的点同在一张卡里） |
| 终章 | 黄金切投 · 三 末（第 3 条之后） | `golden-cut-observer` · `empire` |
| 终章 | 黄金切投 · 四 第 1 条（卡西尼恒等式）之后、第 2 条之前 | `golden-cut-observer` · `cassini` |
| 终章 | 黄金切投 · 四 第 3 条之后、定理 `thm-coda-golden-cut-observer-cassini` 之前 | `golden-cut-observer` · `returns` |
| 终章 | 定理 `thm-coda-golden-cut-observer-cassini` 的证明之后、例 `ex-coda-golden-three-gap` 之前 | `golden-cut-observer` · `narrow` |
| 终章 | 例 `ex-coda-golden-three-gap` 之后、“为什么黄金角不会切出极短的弧”之前 | `golden-cut-observer` · `gaps` |
| 终章 | “每一段弧都长于 1/(√5 N)”之后的数值段落之后 | `golden-cut-observer` · `pi` |
| 终章 | 黄金切投 · 四 末（格言之后） | `golden-cut-observer` 完整实验室 |
| 附录 D | D.2.1 测量问题注记 `rem-appendix-d-puzzle-1` 之后 | `quantum-interpretations-duel` · `wigner-cut` |
| 附录 D | D.2.2 退相干注记 `rem-appendix-d-puzzle-2` 之后 | `quantum-interpretations-duel` · `and-to-or` |
| 附录 D | D.2.3 玻恩定则注记 `rem-appendix-d-puzzle-3` 之后 | `quantum-interpretations-duel` · `born-unequal` |
| 附录 D | D.2.4 贝尔与 EPR 注记 `rem-appendix-d-puzzle-4` 之后 | `quantum-interpretations-duel` · `bell-epr` |
| 附录 D | D.2.6 开放问题 `prob-appendix-d-time-horizon` 之后 | `quantum-interpretations-duel` · `time-horizon` |
| 附录 D | D.3 五大诠释注记 `rem-appendix-d-interpretations-ledger` 之后 | `quantum-interpretations-duel` · `five-way-duel`，随后完整实验室 |
| 第三十章 | §30.13 末（全章收官转入第三十一章过渡段之后） | `cayley-klein-folded-resolution-f64-sandbox` 完整实验室 |
| 第三十二章 | §32.9 末（全章收官转入第三十三章过渡段之后） | `klein64-why-three-dimensions-sieve-sandbox` 完整实验室 |
| 第三十二章 | §32.10.1 第 1 条三锚格拉姆二次—三次交汇段之后、第 2 条之前 | `cubic-ternary-norm-3x3-sandbox` · `dimension-degree-split-fermat-cubic-shell` |
| 第三十二章 | §32.10.2 第 1 条正有理三立方补缺算术边界注记之后、第 2 条之前 | `cubic-ternary-norm-3x3-sandbox` · `legendre-mod8-gap-vs-rational-three-cubes` |
| 第三十二章 | §32.10.2 末（第 2 条 `MODEL` 标量子环色禁闭公设段之后、§32.10.3 之前） | `cubic-ternary-norm-3x3-sandbox` · `cubic-ring-r3-quark-triality-confinement` |
| 第三十二章 | §32.10.3 第 1 条锚点 `(1,0,0)` 环境海森零光锥与全方向刚性段之后、第 2 条之前 | `cubic-ternary-norm-3x3-sandbox` · `circulant-determinant-emergent-lorentz-cone` |
| 第三十二章 | §32.10.3 末（第 2 条尺度不变归一化三路赫尔德门 `κ₃` 段之后、§32.10.4 之前） | `cubic-ternary-norm-3x3-sandbox` · `zeta-cubed-hyperboloid-and-trilinear-attention` |
| 第三十二章 | §32.10 末（全章收官转入第三十三章过渡段之后） | `cubic-ternary-norm-3x3-sandbox` 完整实验室 |
| 第三十三章 | §33.11 末（第八部收官转入第三十四章过渡段之后） | `sorkin-pairwise-interference-vs-cubic-confinement-sandbox` 完整实验室 |
| 第三十四章 | §34.12 末（全章收官转入第三十五章过渡段之后） | `meaning-order-preexisting-timeline-sandbox` 完整实验室 |
| 第三十五章 | §35.8 末（全章收官转入第三十六章过渡段之后） | `cosmic-fibonacci-borromean-quasicrystal-sandbox` 完整实验室 |
| 第三十六章 | §36.11.1 第 1 条平直切面二次发散与三位移格拉姆归零段之后、第 2 条之前 | `dream-osculating-arc-consciousness-sandbox` · `tangent-plane-divergence-vs-cayley-arc` |
| 第三十六章 | §36.11.1 末（第 3 条 `Jet2` 二阶矢高曲率失配段之后、§36.11.2 之前） | `dream-osculating-arc-consciousness-sandbox` · `unequal-spheres-singleton-now-kissing` |
| 第三十六章 | §36.11.3 第 1 条内摆线轨迹公式之后、等径止滚段之前 | `dream-osculating-arc-consciousness-sandbox` · `seven-eighths-arc-gap-and-hypocycloid-rolling` |
| 第三十六章 | §36.11.3 第 1 条末（`R₁ = R₂` 止滚段之后、第 2 条预测加工读法之前） | `dream-osculating-arc-consciousness-sandbox` · `coincidence-crystal-silence-at-equal-radii` |
| 第三十六章 | §36.11.3 末（三重认知与几何境地总对照表之后、§36.11.4 之前） | `dream-osculating-arc-consciousness-sandbox` · `projective-scale-release-t3q-awakening` |
| 第三十六章 | §36.11 末（全章收官转入第三十七章过渡段之后） | `dream-osculating-arc-consciousness-sandbox` 完整实验室 |
| 第三十七章 | §37.3 末（转入 §37.4 过渡段之后） | `octarcon-transformer-foveated-attention-sandbox` 完整实验室 |
| 第三十七章 | §37.4.1 末（第 2 条给定目标比特下的 `KleinAddr64` 六步折半与认识论护栏段之后、§37.4.2 之前） | `p-np-transcendental-ai-convex-hull-sandbox` · `scrambled-np-table-vs-origin-6step-lock` |
| 第三十七章 | §37.4.2 末（第 2 条帕德三次表零有理根与蔡廷停机常数分层段之后、§37.4.3 之前） | `p-np-transcendental-ai-convex-hull-sandbox` · `algebraic-polynomial-roots-vs-transcendental-theta-star` |
| 第三十七章 | §37.4.3 第 1 条（`Softmax` 语料凸包囚笼与深层前馈网络范围界定）之后、第 2 条之前 | `p-np-transcendental-ai-convex-hull-sandbox` · `softmax-convex-hull-cage-zero-gram-volume` |
| 第三十七章 | §37.4.3 第 2 条（第一现场曲率挫败与非阿贝尔叉积立维 `0 → 1`）之后、四维对照总表之前 | `p-np-transcendental-ai-convex-hull-sandbox` · `nonabelian-cross-product-orthogonal-creation` |
| 第三十七章 | §37.4.3 末（四维几何对照总表之后、§37.4.4 之前） | `p-np-transcendental-ai-convex-hull-sandbox` · `firsthand-curvature-anomaly-to-new-axiom-synthesis` |
| 第三十七章 | §37.4 末（第九部收官转入第十部过渡段之后） | `p-np-transcendental-ai-convex-hull-sandbox` 完整实验室 |
| 第三十八章 | §38.20 末（全章收官转入第三十九章过渡段之后） | `octarcon64-u64-hardware-alu-sandbox` 完整实验室 |
| 第三十八章 | §38.21.1 末（五重自指对照表与总结句之后、§38.21.2 之前） | `lawvere-quotient-remainder-ontology-sandbox` · `lawvere-fivefold-self-reference-prism` |
| 第三十八章 | §38.21.2 末（三大核心理想与两极边界段之后、§38.21.3 之前） | `lawvere-quotient-remainder-ontology-sandbox` · `polynomial-ideal-quotient-remainder-slicer` |
| 第三十八章 | §38.21.3 第 1 条（正余移位 `64 = 7 × 8 + 8` 分裂段）之后、第 2 条之前 | `lawvere-quotient-remainder-ontology-sandbox` · `octarcon-shifted-division-64-eq-7x8-plus-8` |
| 第三十八章 | §38.21.3 第 2 条（两段自引字节码 `Quine` `[0, 99, 99]` 段）之后、第 3 条之前 | `lawvere-quotient-remainder-ontology-sandbox` · `reflexive-bytecode-quine-fixed-point-stepper` |
| 第三十八章 | §38.21.3 末（五领域商余统一总表之后、§38.21.4 之前） | `lawvere-quotient-remainder-ontology-sandbox` · `thompson-parasitic-residue-vs-ddc-clean-bootstrap` |
| 第三十八章 | §38.21 末（转入 §38.22 过渡段之后） | `lawvere-quotient-remainder-ontology-sandbox` 完整实验室 |
| 第三十八章 | §38.22.1 第 1 条（互素 `(3, 4, 5)` 模 `60` 幂等重构对比非互素 `(2, 4, 6)` 失配段）之后、第 2 条之前 | `spacetime-quotient-remainder-crt-euclid-sandbox` · `crt-coprime-60-spatial-remainder-lattice` |
| 第三十八章 | §38.22.2 第 1 条（`45°` 斜切非正交顺序差 `(-1, 1, 0)` 段）之后、第 2 条之前 | `spacetime-quotient-remainder-crt-euclid-sandbox` · `commuting-orthogonal-vs-tilted-45deg-slices` |
| 第三十八章 | §38.22.2 末（`(55, 34)` 八拍欧氏连分数与 `2,016` 对唯一极值段之后、§38.22.3 之前） | `spacetime-quotient-remainder-crt-euclid-sandbox` · `euclidean-continued-fraction-55-34-clock` |
| 第三十八章 | §38.22.3 第 1 条（狭义相对论有理凯莱恒一预算段）之后、第 2 条之前 | `spacetime-quotient-remainder-crt-euclid-sandbox` · `sr-constant-dividend-cayley-budget` |
| 第三十八章 | §38.22.3 末（五维时空与硬件总表之后、§38.22.4 之前） | `spacetime-quotient-remainder-crt-euclid-sandbox` · `gr-mass-congestion-and-klein-throat-flip` |
| 第三十八章 | §38.22 末（转入 §38.23 过渡段之后） | `spacetime-quotient-remainder-crt-euclid-sandbox` 完整实验室 |
| 第三十八章 | §38.23.1 末（第 2 条有限 `R₆₄` 诺特稳定步 `τ_* = 3 / 6` 算例对比非诺特无穷变元环段之后、§38.23.2 之前） | `past-definition-future-quantum-hourglass-sandbox` · `noetherian-past-chain-64-conservation` |
| 第三十八章 | §38.23.2 末（第 2 条整四元数 `A → B` 对比 `B → A` 未来准入翻转段之后、§38.23.3 之前） | `past-definition-future-quantum-hourglass-sandbox` · `nonabelian-history-order-cone-tilt` |
| 第三十八章 | §38.23.3 第 1 条（广义相对论过去定义负载与量子力学未来残余纯度 `S_Past + P_Future ≡ 1` 段）之后、第 2 条之前 | `past-definition-future-quantum-hourglass-sandbox` · `gr-past-qm-future-unity-ledger` |
| 第三十八章 | §38.23.3 第 2 条（单帧穿喉封装三系统对照表）之后、第 3 条之前 | `past-definition-future-quantum-hourglass-sandbox` · `klein-throat-lemma-encapsulation-reopen` |
| 第三十八章 | §38.23.3 末（第 3 条双端目标理想求和 `U_Past ∩ U_Goal = {42}` 段之后、§38.23.4 之前） | `past-definition-future-quantum-hourglass-sandbox` · `dual-ended-goal-42-timeline-lock` |
| 第三十八章 | §38.23 末（转入 §38.24 过渡段之后） | `past-definition-future-quantum-hourglass-sandbox` 完整实验室 |
| 第三十八章 | §38.24.1 末（第 2 条 $8 \times 8$ 世界算符到 $\mathbb{F}_4^3$ 转置等变双射 $\mathcal{B}_3$ 段之后、§38.24.2 之前） | `recursive-2cubed-in-4cubed-hypercube-sandbox` · `f2cubed-in-f4cubed-involution-bijection` |
| 第三十八章 | §38.24.2 第 1 条（中心化 $\mathcal{L}_4^3$ 同心四壳 `8 + 24 + 24 + 8` 与 $\mathcal{C}_Q$／$\mathcal{I}_9$ 双对合段）之后、第 2 条之前 | `recursive-2cubed-in-4cubed-hypercube-sandbox` · `concentric-four-shell-8-24-24-8-explosion` |
| 第三十八章 | §38.24.2 末（第 2 条 $\mathbb{F}_4^3/\mathbb{F}_2^3$ 的 `1 + 7 = 8` 平行 $2^3$ 陪集与开方基数注记段之后、§38.24.3 之前） | `recursive-2cubed-in-4cubed-hypercube-sandbox` · `f4-quotient-1-plus-7-parallel-coset-worlds` |
| 第三十八章 | §38.24.3 第 2 条（$L = 0..4$ 首次经典核吸收结晶与 $L = 3$ 窗口 $169/512 = 13^2/8^3$ 段）之后、第 3 条之前 | `recursive-2cubed-in-4cubed-hypercube-sandbox` · `bidirectional-fractal-zoom-169-over-512` |
| 第三十八章 | §38.24.3 末（第 3 条 `u64` 十代 `[q₃ | d₃]` 掩码与同心四壳解剖总表之后、§38.24.4 之前） | `recursive-2cubed-in-4cubed-hypercube-sandbox` · `u64-ten-generation-q3d3-slot-inspector` |
| 第三十八章 | §38.24 末（转入 §38.25 过渡段之后） | `recursive-2cubed-in-4cubed-hypercube-sandbox` 完整实验室 |
| 第三十八章 | §38.25.1 第 1 条（逐轴四进制正交平面 $\mathcal{P}_0 \cap \mathcal{G}_1 = \{42\}$ 与对径伴侣 $21$ 段）之后、第 2 条之前 | `past-goal-intersection-now-42-sandbox` · `base4-orthogonal-planes-now-42-lock` |
| 第三十八章 | §38.25.2 第 1 条（`21` 态泡利 `No-11` 合法集严格上确界 $42 = 34 + 8 = F_9 + F_6$ 与 $4 \times 42 = 13^2 - 1$ 段）之后、第 2 条之前 | `past-goal-intersection-now-42-sandbox` · `horizon-complement-pauli-no11-ceiling-42` |
| 第三十八章 | §38.25.2 末（第 2 条 $42 = 2 \times 3 \times 7$ 与有序单位分数最小正缺口 $1/42$ 段之后、§38.25.3 之前） | `past-goal-intersection-now-42-sandbox` · `prime-2-3-7-hurwitz-gap-one-fortysecond` |
| 第三十八章 | §38.25.3 第 1 条（六因子有序完备二元括号树与十步非负归零路径 $C_5 = 42$ 段）之后、第 2 条之前 | `past-goal-intersection-now-42-sandbox` · `catalan-c5-dyck-parenthesization-tree-42` |
| 第三十八章 | §38.25.3 末（合龙六维对照总表之后、§38.25.4 之前） | `past-goal-intersection-now-42-sandbox` · `dottie-42deg-and-bigint-three-cubes-42` |
| 第三十八章 | §38.25 末（全章压轴收官转入第三十九章过渡段之后） | `past-goal-intersection-now-42-sandbox` 完整实验室 |
| 第三十八章 | §38.26.1 末（式 `(38.26.1)` 孤立余数 `42` 原像计数与意义叉积归零之后、§38.26.2 之前） | `hitchhikers-guide-klein64-dont-panic-sandbox` · `orphan-remainder-42-preimages-and-meaning-collapse` |
| 第三十八章 | §38.26.2 第 1 条（封顶素数 `13` 进制 `42₁₃ = 54 = 6 × 9` 与式 `(38.26.3)` 三拍欧氏链）之后、第 2 条之前 | `hitchhikers-guide-klein64-dont-panic-sandbox` · `base13-six-times-nine-54-anti-cancellation-clock` |
| 第三十八章 | §38.26.2 末（第 2 条有向凯莱图卡弦长平方 `< 1/8` 与免除零共轭射影重标 `DON'T PANIC` 段之后、§38.26.3 之前） | `hitchhikers-guide-klein64-dont-panic-sandbox` · `dont-panic-f64-farfield-damping-and-foveal-recenter` |
| 第三十八章 | §38.26.3 第 1 条（式 `(38.26.5)` `56` 桥判别率、目标位六级前缀二分与 `txDemo` 平账）之后、第 2 条之前 | `hitchhikers-guide-klein64-dont-panic-sandbox` · `improbability-56-bridges-and-bistromathics-voucher` |
| 第三十八章 | §38.26.3 末（五大核心母题对照总表之后、§38.26.4 之前） | `hitchhikers-guide-klein64-dont-panic-sandbox` · `towel-double-cover-babel-pinch-and-marvin-osculation` |
| 第三十八章 | §38.26 末（转入 §38.27 过渡段之后） | `hitchhikers-guide-klein64-dont-panic-sandbox` 完整实验室 |
| 第三十八章 | §38.27.1 末（第 2 条无分支对角综合征与 `CNOT` 跃迁商桥段之后、§38.27.2 之前） | `quaternary-quantum-binary-decoherence-sandbox` · `morton-base4-alphabet` |
| 第三十八章 | §38.27.2 第 1 条（伽罗瓦域 $\mathbb{F}_4 \supset \mathbb{F}_2$ 弗罗贝尼乌斯不动迹核段）之后、第 2 条之前 | `quaternary-quantum-binary-decoherence-sandbox` · `frobenius-f4-decoherence` |
| 第三十八章 | §38.27.2 末（第 3 条除基数 `2` 零商判据与 `2 : 1` 霍列沃容量比段之后、§38.27.3 之前） | `quaternary-quantum-binary-decoherence-sandbox` · `div2-quotient-remainder` |
| 第三十八章 | §38.27.3 第 1 条（逐轴混合数基阶梯 $64 \to 32 \to 16 \to 8$ 与 `42 / 21` 双极段）之后、第 2 条之前 | `quaternary-quantum-binary-decoherence-sandbox` · `now42-antipode21-poles` |
| 第三十八章 | §38.27.3 末（混合数基对照总表之后、§38.27.4 之前） | `quaternary-quantum-binary-decoherence-sandbox` · `pinching-idempotence-stabilizer` |
| 第三十八章 | §38.27 末（转入 §38.28 过渡段之后） | `quaternary-quantum-binary-decoherence-sandbox` 完整实验室 |
| 第三十八章 | §38.28.1 第 1 条（无切推导 vs 根岑切规则与邦贝利三次方程段）之后、第 2 条之前 | `lost-time-origin-of-x-quaternary-proof-sandbox` · `cut-vs-cutfree-subformula` |
| 第三十八章 | §38.28.1 末（第 2 条首一阻碍多项式商环与希尔伯特—施密特正交补段之后、§38.28.2 之前） | `lost-time-origin-of-x-quaternary-proof-sandbox` · `quotient-class-constructor` |
| 第三十八章 | §38.28.2 末（第 3 条希尔伯特空间赤道测度集中与正交补逃逸段之后、§38.28.3 之前） | `lost-time-origin-of-x-quaternary-proof-sandbox` · `traversal-collapse-r-c-h` |
| 第三十八章 | §38.28.3 末（四维对照总表之后、§38.28.4 之前） | `lost-time-origin-of-x-quaternary-proof-sandbox` · `n65-quaternary-time-recovery` |
| 第三十八章 | §38.28.4 例题（邦贝利、`8 → 1` 纤维与 $N = 65$ 零浮点对账单）之后、开放问题之前 | `lost-time-origin-of-x-quaternary-proof-sandbox` · `bombelli-cubic-4cycle` |
| 第三十八章 | §38.28 末（转入 §38.29 过渡段之后） | `lost-time-origin-of-x-quaternary-proof-sandbox` 完整实验室 |
| 第三十八章 | §38.29 引言末（四重 `MODEL` 统一框架与四小节契约段之后、§38.29.1 之前） | `pnp-quotient-homomorphism-3sat-grover-sandbox` · `quotient-decoherence-asymmetry` |
| 第三十八章 | §38.29.1 第 1 条（整矩阵行列式对比整数积和式同态与行消元破缺段）之后、第 2 条之前 | `pnp-quotient-homomorphism-3sat-grover-sandbox` · `det-vs-perm-phase-boundary` |
| 第三十八章 | §38.29.1 末（第 2 条 `XOR-SAT` 对比 `32` 子句植入靶 `3-CNF` 唯一解 `42` 与对径 `21` 护城河段之后、§38.29.2 之前） | `pnp-quotient-homomorphism-3sat-grover-sandbox` · `3sat-32clause-landscape-42-21` |
| 第三十八章 | §38.29.3 第 1 条（`N = 64` 首峰 `t* = 6` 与 `N = 4096` 首峰 `t* = 50` 零根号格罗弗对比显式地址树段）之后、第 2 条之前 | `pnp-quotient-homomorphism-3sat-grover-sandbox` · `classical-vs-grover-search` |
| 第三十八章 | §38.29.3 末（复杂性切面对照总表之后、§38.29.4 之前） | `pnp-quotient-homomorphism-3sat-grover-sandbox` · `p-vs-np-phase-diagram` |
| 第三十八章 | §38.29 末（转入 §38.30 过渡段之后） | `pnp-quotient-homomorphism-3sat-grover-sandbox` 完整实验室 |
| 第三十八章 | §38.30.1 第 1 条（局部 $2^3 \subset 4^3$“球外之球”体感拆解段）之后、第 2 条之前 | `act-of-positing-x-klein-throat-voucher-sandbox` · `inner-2cubed-to-outer-4cubed` |
| 第三十八章 | §38.30.1 末（第 2 条 $\Phi(2,3,6)$ 与 $\Phi(\frac{2}{49},\frac{3}{49},\frac{6}{49})$ 穿腰反射合一及 $\mathbb{QP}^2$ 赤道交点段之后、§38.30.2 之前） | `act-of-positing-x-klein-throat-voucher-sandbox` · `klein-throat-inversion-236` |
| 第三十八章 | §38.30.2 末（第 2 条未来信用凭证 $13X - 42 = 0 \implies X = \frac{42}{13}$ 与贝祖整环单射局部化段之后、§38.30.3 之前） | `act-of-positing-x-klein-throat-voucher-sandbox` · `generic-voucher-42-over-13` |
| 第三十八章 | §38.30.3 第 2 条（无辅助偶校验 CNF 下界 $2^{n-1}$ 对比链式蔡廷 $4(n-2)+2$ 子句折叠段）之后、第 3 条之前 | `act-of-positing-x-klein-throat-voucher-sandbox` · `tseitin-bridge-elimination` |
| 第三十八章 | §38.30.3 末（三种认知与证明操作范式对照总表之后、§38.30.4 之前） | `act-of-positing-x-klein-throat-voucher-sandbox` · `dismantle-bridge-conservative` |
| 第三十八章 | §38.30 末（转入 §38.31 过渡段之后） | `act-of-positing-x-klein-throat-voucher-sandbox` 完整实验室 |
| 第三十八章 | §38.35.2 第 1 条末（式 `(38.35.1)` $\mathbb{F}_{16}^3 \twoheadrightarrow \mathbb{F}_4^3 \twoheadrightarrow \mathbb{F}_2^3$ 的 $512 : 1$ 域迹纤维与 $\mathcal{H}_{12\to 3}$ 段）之后、第 2 条之前 | `ouroboros-4096-closure-fractal-klein-chair44-sandbox` · `ouroboros-four-phase-scrubber` |
| 第三十八章 | §38.35.2 第 2 条中（式 `(38.35.2)` $448 \leftrightarrow 448$ 对流与非原点 $\times 65$ 卡西尼谐波锁段）之后、`u64` 段之前 | `ouroboros-4096-closure-fractal-klein-chair44-sandbox` · `convection-448-cassini-x65-hub` |
| 第三十八章 | §38.35.2 末（`u64` $5 \times 12 + 4 = 64\text{ bits}$ 静态无损双射与五环有损步进段之后、§38.35.3 之前） | `ouroboros-4096-closure-fractal-klein-chair44-sandbox` · `five-ring-u64-register-inspector` |
| 第三十八章 | §38.35.3 第 1 条（宏观远景 `Chair44`／无修饰椅骨架 $\frac{1}{8} + \frac{7}{8}$ 分形海绵段）之后、第 2 条之前 | `ouroboros-4096-closure-fractal-klein-chair44-sandbox` · `fractal-klein-chair44-sponge-zoom` |
| 第三十八章 | §38.35.3 第 2 条（单尺度原胞核—壳—喉标签商系统 $\mathcal{S}_1$ 段）之后、第 3 条之前 | `ouroboros-4096-closure-fractal-klein-chair44-sandbox` · `unit-cell-core-shell-throat-s1` |
| 第三十八章 | §38.35 末（转入 §38.36 过渡段之后） | `ouroboros-4096-closure-fractal-klein-chair44-sandbox` 完整实验室 |
| 第三十八章 | §38.36.1 第 2 条中（`22 = 1 + 21` 满秩 $16$ 跨壳基对段之后、`42` 奇异模段之前） | `rank-collapse-4096-sedenion-nullspace-mass-sandbox` · `sedenion-42-zero-divisor-grid` |
| 第三十八章 | §38.36.1 末（三维 $4096 \to 1728$ 及 $336$ 有序零积对非结合复合降至 $512$ 段之后、§38.36.2 之前） | `rank-collapse-4096-sedenion-nullspace-mass-sandbox` · `tensor-4096-to-1728-and-512` |
| 第三十八章 | §38.36.2 第 1 条末（式 `(38.36.2)` $\mathbb{F}_2^{12}$ 域迹秩 `12 → 6 → 3` 与零度 `0 → 6 → 9` 段之后、第 2 条之前） | `rank-collapse-4096-sedenion-nullspace-mass-sandbox` · `galois-trace-12-6-3-rank-stairs` |
| 第三十八章 | §38.36.2 第 2 条末（$64 \times 64$ 刘维尔转移秩 `64 → 8 → 1` 对比崔秩段之后、第 3 条之前） | `rank-collapse-4096-sedenion-nullspace-mass-sandbox` · `liouville-choi-64-8-1-duality` |
| 第三十八章 | §38.36.3 末（秩—零度商余总账与条件性零空间质量诠释对照表之后、§38.36.4 之前） | `rank-collapse-4096-sedenion-nullspace-mass-sandbox` · `jet-nilpotent-rank-nullspace-mass` |
| 第三十八章 | §38.36 末（转入 §38.37 过渡段之后） | `rank-collapse-4096-sedenion-nullspace-mass-sandbox` 完整实验室 |
| 第三十八章 | §38.37.1 末（第 2 条二元论 2048 : 2048 秩一剪影段之后、§38.37.2 之前） | `dualism-projection-4096-omniverse-logic-sandbox` · `rank-one-projection` |
| 第三十八章 | §38.37.2 第 1 条（时空同体 64 × 64 可逆线性双射段之后、第 2 条之前） | `dualism-projection-4096-omniverse-logic-sandbox` · `spacetime-bijection` |
| 第三十八章 | §38.37.2 末（第 2 条可见 64、视界桥 896 与暗海 3136 三分剖分段之后、§38.37.3 之前） | `dualism-projection-4096-omniverse-logic-sandbox` · `visible-dark-tripartition` |
| 第三十八章 | §38.37.3 末（四维逻辑对照总表之后、§38.37.4 之前） | `dualism-projection-4096-omniverse-logic-sandbox` · `four-tier-logic` |
| 第三十八章 | §38.37.4 例题（二元论、时空双射、显隐三分与四重逻辑零浮点账本之后、开放问题之前） | `dualism-projection-4096-omniverse-logic-sandbox` · `formal-audit` |
| 第三十八章 | §38.37 末（转入 §38.38 过渡段之后） | `dualism-projection-4096-omniverse-logic-sandbox` 完整实验室 |
| 第三十八章 | §38.38.1 第 1 条（一维标量 `+1` 跨轴进位串扰对比无进位 $\operatorname{flip}_X$ 段之后、第 2 条之前） | `bare-binary-3d-orthogonality-wiring-sandbox` · `carry-crosstalk` |
| 第三十八章 | §38.38.1 末（第 2 条 $\mathbb{F}_2^3$ 纯布尔叉积与特征 $2$ 对称边界段之后、§38.38.2 之前） | `bare-binary-3d-orthogonality-wiring-sandbox` · `boolean-cross-product` |
| 第三十八章 | §38.38.2 第 2 条（二阶 $(\mathbf{2}\times\mathbf{2})^3 \cong \mathbf{2}^3\times\mathbf{2}^3$ 拆线与 `42 / 21` 去魅段之后、第 3 条之前） | `bare-binary-3d-orthogonality-wiring-sandbox` · `tier2-unzip` |
| 第三十八章 | §38.38.2 末（第 3 条三阶 $(\mathbf{2}^3\times\mathbf{2})^3$ 拆线、右投影 $\pi_2$ 与 `2730 / 1365` 段之后、§38.38.3 之前） | `bare-binary-3d-orthogonality-wiring-sandbox` · `tier3-projection` |
| 第三十八章 | §38.38.4 例题（跨轴进位、纯布尔叉积、二三阶纯连线分配与 $\binom{d}{2}=d$ 账本之后、开放问题之前） | `bare-binary-3d-orthogonality-wiring-sandbox` · `dimension-three` |
| 第三十八章 | §38.38 末（转入 §38.39 过渡段之后） | `bare-binary-3d-orthogonality-wiring-sandbox` 完整实验室 |
| 第三十八章 | §38.39.1 末（`FORTRAN` 步幅与康威 `FRACTRAN` 双重呼应段之后、§38.39.2 之前） | `u64-fractran-prime-zeckendorf-sandbox` · `carry-free-bitboard` |
| 第三十八章 | §38.39.2 末（康威六素数乘法器 `25` 步轨迹段之后、桥接段之前） | `u64-fractran-prime-zeckendorf-sandbox` · `smooth-gaps` |
| 第三十八章 | §38.39.2 末（六素数字母表桥接段之后、§38.39.3 之前） | `u64-fractran-prime-zeckendorf-sandbox` · `conway-fractran` |
| 第三十八章 | §38.39.3 末（`PrimeZeck64` 编解码列表之后、四模式对比表之前） | `u64-fractran-prime-zeckendorf-sandbox` · `klein64-zeckendorf` |
| 第三十八章 | §38.39.3 末（四模式对比表之后、§38.39.4 之前） | `u64-fractran-prime-zeckendorf-sandbox` · `prime-zeck64` |
| 第三十八章 | §38.39 末（全节总结段之后、转入 §38.40 过渡段之前） | `u64-fractran-prime-zeckendorf-sandbox` 完整实验室 |
| 第三十九章 | §39.12 末（转入 §39.13 过渡段之后） | `rfog-foveal-connection-bell-tsirelson-sandbox` 完整实验室 |
| 第三十九章 | §39.13 末（转入 §39.14 / 终章过渡段之后） | `world-operator-quantum-gravity-closure-sandbox` 完整实验室 |
| 第三十九章 | §39.14 末（全章压轴收官转入终章过渡段之后） | `indra-taiji-klein64-monad-atlas-sandbox` 完整实验室 |
| 第三十九章 | §39.15.1 末（公理 1.3 十代变焦不动点 $W_*$ 与临时二元图卡律段之后、§39.15.2 之前） | `oksg-orthogonal-klein-spacetime-geometry-sandbox` · `sphereless-cayley-waist-and-3d-duality` |
| 第三十九章 | §39.15.2 第 2 条末（二阶壳 `Chair44` 七八八分裂与当下唯一交点 `Now = 42` 段之后、第 3 条之前） | `oksg-orthogonal-klein-spacetime-geometry-sandbox` · `core-field-and-shell-chair44-now42` |
| 第三十九章 | §39.15.2 末（三阶喉 $\mathcal{K}_{16}$ 零全局定向与 `8 + 8 = 16` 单双圈穿喉分化段之后、§39.15.3 之前） | `oksg-orthogonal-klein-spacetime-geometry-sandbox` · `throat-klein16-spinor-wall-breaking` |
| 第三十九章 | §39.15.3 第 1 条末（$\eta^3=0$、十六元数 `22 + 42 = 64` 零因子降秩与 `12 = 3 + 9` 秩—零度分解段之后、第 2 条之前） | `oksg-orthogonal-klein-spacetime-geometry-sandbox` · `rank-collapse-12to3plus9-and-sedenion42` |
| 第三十九章 | §39.15.3 末（$\mathbf{OKSG}\leftrightarrow\mathbf{OQRC}$ 全景对偶总表之后、§39.15.4 之前） | `oksg-orthogonal-klein-spacetime-geometry-sandbox` · `sectors-1-14-49-primes-logics-oqrc-duality` |
| 第三十九章 | §39.15 末（全章收官转入终章过渡段之后） | `oksg-orthogonal-klein-spacetime-geometry-sandbox` 完整实验室 |

| 第三十八章 | §38.42.1 第 1 条末（`ChairTile64` `56 + 8 = 64` 读写窗—椅身正交二分段之后、第 2 条之前） | `chair44-stereoscopic-tape-u64-addressing-sandbox` · `chairtile64-u64-folding-bit42-socket` |
| 第三十八章 | §38.42.1 末（第 2 条鲁班中心拱心石 `0x0000026006600000` 与七外臂向心翻转 $8 \times 7 = 56$ 段之后、§38.42.2 之前） | `chair44-stereoscopic-tape-u64-addressing-sandbox` · `luban-keystone-7arms-inward-flip` |
| 第三十八章 | §38.42.2 末（`ChairAddr64` `20 × 3 + 4 = 64 bits` 望远镜双射与深点往返段之后、§38.42.3 之前） | `chair44-stereoscopic-tape-u64-addressing-sandbox` · `chairaddr64-20level-telescoping-zoom` |
| 第三十八章 | §38.42.3 第 1 条末（`4096 = 3584 + 448 + 56 + 8 = 73 × 56 + 8` 四壳剥离与 `8` 枚三重穿喉逃逸码段之后、第 2 条之前） | `chair44-stereoscopic-tape-u64-addressing-sandbox` · `telescoping-4096-peeler-73chairs-plus-8` |
| 第三十八章 | §38.42.3 末（计算纸带与寻址体系结构三维对照总表之后、§38.42.4 之前） | `chair44-stereoscopic-tape-u64-addressing-sandbox` · `f16-boolean-idempotent-8-core-vs-turing` |
| 第三十八章 | §38.42 末（转入第三十九章过渡收束段之后） | `chair44-stereoscopic-tape-u64-addressing-sandbox` 完整实验室 |
| 第三十八章 | §38.43.1 末（第 2 条免进位 `u64` 的 64 路同步逻辑更新段之后、§38.43.2 之前） | `chairtile64-parallel-execution-vs-turing-tape-time-sandbox` · `tape-pseudo-time-vs-u64-swar-lightcone` |
| 第三十八章 | §38.43.2 第 2 条末（五枚 `popcount = 48` 显式掩码配 $-Z$ 无符号右移截断的 `288` 有向邻边模板段之后、第 3 条之前） | `chairtile64-parallel-execution-vs-turing-tape-time-sandbox` · `six-wall-antibleed-384-stencil` |
| 第三十八章 | §38.43.2 第 3 条末（`0x0000000000330033 << 42` 窗口移位与 `PEXT`/`PDEP` 母子穿喉段之后、第 4 条之前） | `chairtile64-parallel-execution-vs-turing-tape-time-sandbox` · `bit42-window-shift-pext-pdep-throat` |
| 第三十八章 | §38.43.2 末（第 4 条 `(next ^ curr) == 0` 单砖不动点检测与活跃波前位图段之后、§38.43.3 之前） | `chairtile64-parallel-execution-vs-turing-tape-time-sandbox` · `xor-fixedpoint-halt-and-active-wavefront` |
| 第三十八章 | §38.43.3 末（三类执行架构运行机制总对照表之后、§38.43.4 之前） | `chairtile64-parallel-execution-vs-turing-tape-time-sandbox` · `bit21-cutvertex-pinhole-maze-11vs704` |
| 第三十八章 | §38.43 末（转入 §38.44 过渡段之后） | `chairtile64-parallel-execution-vs-turing-tape-time-sandbox` 完整实验室 |
| 附录 A.3 | A196 条目链接至表后的交互实验 | `chairtile64-parallel-execution-vs-turing-tape-time-sandbox` 完整实验室 |
| 第三十八章 | §38.44.1 第 2 条三项降低规则之后、超算符实验卡之前 | `imperative-to-oqr64-spatial-compiler-sandbox` · `cfg-spatial-lift` |
| 第三十八章 | §38.44.1 末（单 `u64` $8 \times 8$ 超算符 `0x2010800420024008` 对数折叠段之后、§38.44.2 之前） | `imperative-to-oqr64-spatial-compiler-sandbox` · `superop-squaring` |
| 第三十八章 | §38.44.2 两项推导之后、翻译验证实验卡之前 | `imperative-to-oqr64-spatial-compiler-sandbox` · `posit-carry-save` |
| 第三十八章 | §38.44.2 末（`192` 步带分支循环编译为 `3` 轮无分支 `OQR-64` 翻译验证段之后、§38.44.3 之前） | `imperative-to-oqr64-spatial-compiler-sandbox` · `translation-verifier` |
| 第三十八章 | §38.44.3 末（双轨混合编译分流说明段之后、§38.44.4 之前） | `imperative-to-oqr64-spatial-compiler-sandbox` · `nc-pcomplete-dispatch` |
| 第三十八章 | §38.44 末（转入 §38.45 过渡段之后） | `imperative-to-oqr64-spatial-compiler-sandbox` 完整实验室 |
| 第三十八章 | §38.45.3 第 1 条末（`w_ortho = 0x000307A201B2059C` `8B` 与补齐式 `cons` 链表 `256B` 等价求值段之后、第 2 条之前） | `ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox` · `cons-vs-ortho64` |
| 第三十八章 | §38.45.3 第 2 条末（`bit 3` `quote`/`unquote` 与受限 `META_EVAL` 数据码 `{0,1,2,3,5}` 分派段之后、第 3 条之前） | `ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox` · `klein-meta-eval` |
| 第三十八章 | §38.45.3 第 3 条末（$\mathbb{F}_2^3$ 布尔叉积非结合左右括号手性 `0` vs. `2` 段之后、第 4 条之前） | `ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox` · `chirality-cross` |
| 第三十八章 | §38.45.3 第 4 条末（`LET_POSIT` 单字顺序词法绑定 `0x000298C1089201BE → 6` 段之后、第 5 条之前） | `ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox` · `let-posit-frame` |
| 第三十八章 | §38.45.3 末（五维架构对照表之后、§38.45.4 之前） | `ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox` · `multiscale-wavelet` |
| 第三十八章 | §38.45 末（转入 §38.46 过渡段之后） | `ortholisp64-pointer-free-homoiconic-3d-lisp-sandbox` 完整实验室 |
| 第三十八章 | §38.46.1 第 2 条末（式 (38.46.2) `NAND_64` 与六基棋盘 $B_0\dots B_5$ 段之后、第 3 条之前） | `oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox` · `u64-six-basis-64state-truth-cube` |
| 第三十八章 | §38.46.1 末（第 3 条每步两枚 `NAND` 门的纯求值假言推理段之后、§38.46.2 之前） | `oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox` · `pure-eval-modus-ponens-emergence` |
| 第三十八章 | §38.46.2 末（`EvalMerge6` 六线门禁与 $\operatorname{ctz} = 3$ 切口反例定位段之后、§38.46.3 之前） | `oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox` · `evalmerge6-ctz3-counterexample-hunter` |
| 第三十八章 | §38.46.3 第 3 条末（`3,840` 枚 `NAND` 门与 `128` 次 `EvalMerge6` 核验 `66` 输出位段之后、第 4 条之前） | `oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox` · `posit-x-64bit-carrysave-zipper-128evals` |
| 第三十八章 | §38.46.3 末（三代形式化验证微内核 TCB 对照总表之后、§38.46.4 之前） | `oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox` · `three-gen-tcb-mm0-drat-vs-oqr0` |
| 第三十八章 | §38.46 末（转入 §38.47 过渡段之后） | `oqr0-pure-eval-zero-axiom-nand-microkernel-sandbox` 完整实验室 |
| 第三十八章 | §38.47.1 末（第 3 条五项架构特征及其拟议替代方案列表之后、§38.47.2 之前） | `non-von-neumann-oqr-spatial-6lut-fabric-sandbox` · `edvac-385bus-257pc-vs-chairtile64-1tick` |
| 第三十八章 | §38.47.2 末（式 (38.47.3) `0x82D7D7D77D282828` 同序逻辑 `6-LUT` `INIT` 段之后、§38.47.3 之前） | `non-von-neumann-oqr-spatial-6lut-fabric-sandbox` · `oqr0-u64-equals-native-6lut-sram-0x82d7` |
| 第三十八章 | §38.47.3 第 1 条末（三砖无 `PC` 网格 `SpatialMesh3` 共同不动点与公平调度汇流段之后、第 2 条之前） | `non-von-neumann-oqr-spatial-6lut-fabric-sandbox` · `pc-free-spatialmesh3-asynchronous-confluence` |
| 第三十八章 | §38.47.3 末（五大计算机体系结构范式全景对照矩阵之后、§38.47.4 之前） | `non-von-neumann-oqr-spatial-6lut-fabric-sandbox` · `five-paradigm-architecture-comparison-matrix` |
| 第三十八章 | §38.47.4 例 `ex-ch38-non-vn-bus-6lut-confluence-audit` 之后、开放问题 `prob-ch38-non-vn-asic-routing-and-io-bridge` 之前 | `non-von-neumann-oqr-spatial-6lut-fabric-sandbox` · `two-stage-enclave-to-3d-chair44-fabric` |
| 第三十八章 | §38.47 末（全章总结语转入第三十九章段落之后） | `non-von-neumann-oqr-spatial-6lut-fabric-sandbox` 完整实验室 |
| 第三十八章 | §38.48.1 末（第 2 条传统异构分层对比 `ChairTile64` 同构层级五维对照表之后、§38.48.2 之前） | `fractal-isomorphic-hierarchy-1to2-renormalization-sandbox` · `heterogeneous-stack-vs-isomorphic-chairtile64-tower` |
| 第三十八章 | §38.48.2 末（第 2 条 `256 / 256` 态 `1 : 2` 重整化交换恒等式与 `72 / 256` 存在分岔段之后、§38.48.3 之前） | `fractal-isomorphic-hierarchy-1to2-renormalization-sandbox` · `one-to-two-renormalization-commutation-256` |
| 第三十八章 | §38.48.3 第 1 条末（分形粗糙度综合征 $\Sigma_{\mathrm{rough}}$ 与 `bit 34` 微缺陷探针段之后、第 2 条之前） | `fractal-isomorphic-hierarchy-1to2-renormalization-sandbox` · `roughness-syndrome-adaptive-refinement` |
| 第三十八章 | §38.48.3 第 2 条末（四层 $L_3 \to L_0$ 按需聚焦与四种向上 $\mathsf{PDEP}_{42}$ 回写口径段之后、第 3 条之前） | `fractal-isomorphic-hierarchy-1to2-renormalization-sandbox` · `four-level-4096-cascade-4words-vs-64words` |
| 第三十八章 | §38.48.3 末（第 3 条“抽象（Abstraction）”的三重几何统一段之后、§38.48.4 之前） | `fractal-isomorphic-hierarchy-1to2-renormalization-sandbox` · `abstraction-as-rank-nullity-hierarchy-matrix` |
| 第三十八章 | §38.48 末（转入 §38.49 过渡段之后） | `fractal-isomorphic-hierarchy-1to2-renormalization-sandbox` 完整实验室 |
| 第三十八章 | §38.49.1 末（第 2 条有界无墙 `512` 体素 `96` 次细更新对比 `3` 步 `1 : 4` 宏步与局部休眠段之后、§38.49.2 之前） | `fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox` · `flat-512-96updates-vs-fractal-1to4-renormalization` |
| 第三十八章 | §38.49.2 末（第 2 条 `bit 3` 克莱因同像内生立维破壁穿过针孔 `bit 21` 段之后、§38.49.3 之前） | `fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox` · `frozen-2d-rule-deadlock-vs-bit3-homoiconic-breakthrough` |
| 第三十八章 | §38.49.3 第 1 条末（闭合六格 `Rule 110` 的 `41` 可达态、`23` 伊甸园态与 `10 + 27 + 27` 盆地剖分段之后、第 2 条之前） | `fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox` · `oqr0-64universe-rule110-attractor-and-23-eden-states` |
| 第三十八章 | §38.49.3 第 2 条末（闭合六格可逆 Feistel 二步对合双射与零伊甸园对照段之后、第 3 条之前） | `fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox` · `reversible-feistel-bijection-zero-eden-toggle` |
| 第三十八章 | §38.49.3 末（三大自动机体系结构范式全景对照矩阵之后、§38.49.4 之前） | `fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox` · `four-automata-paradigm-comparison-matrix` |
| 第三十八章 | §38.49 末（第三十八章终局总结语之后） | `fractal-homoiconic-ca-vs-classical-ca-rule110-sandbox` 完整实验室 |
| 第三十八章 | §38.50.1 第 1 条末（载体 a 物理 `u64` 位棋盘九座 `Chair7` 锁孔与三条 `21-bit` 正交信道掩码段之后、第 2 条之前） | `punctured-3x21-wormhole42-polar-duality-sandbox` · `nine-chair7-luban-collar-and-aperture-squeeze` |
| 第三十八章 | §38.50.1 末（第 2 条载体 b `PG(2, 𝔽₄)` 二十一束三相异或 `42` 射影光纤段之后、§38.50.2 之前） | `punctured-3x21-wormhole42-polar-duality-sandbox` · `cartesian-2x2cubed-to-polar-3x21-starburst` |
| 第三十八章 | §38.50.2 第 1 条末（唯经 `42` 下潜的多层递归伸缩与十层虫洞脊 `0x0AAAAAAAAAAAAAAA` 段之后、第 2 条之前） | `punctured-3x21-wormhole42-polar-duality-sandbox` · `recursive-42-wormhole-telescope-0x0aaa` |
| 第三十八章 | §38.50.2 末（第 2 条 `56 + 8` 宽窗对比 `63 + 1` 单孔虫洞双孔径对照表之后、§38.50.3 之前） | `punctured-3x21-wormhole42-polar-duality-sandbox` · `dual-aperture-and-polar-representation-matrix` |
| 第三十八章 | §38.50.3 第 2 条末（分解二平方差分解与初等奇因子桥 $2^3 + 1 = 3^2$ 段之后、第 3 条之前） | `punctured-3x21-wormhole42-polar-duality-sandbox` · `catalan-2cubed-plus-1-equals-3squared-matrix` |
| 第三十八章 | §38.50 末（转入 §38.51 过渡段之后） | `punctured-3x21-wormhole42-polar-duality-sandbox` 完整实验室 |
| 第三十八章 | §38.51.1 式 `(38.51.2)` 四分支裸余积类型 $\mathsf{Ontology}_{42}$ 定义之后、编码双射之前 | `formula42-bare-coproduct-and-staircase-sandbox` · `four-term-coproduct-assembly-42` |
| 第三十八章 | §38.51.1 末（`42 / 42` 互逆编解码全集核验段之后、§38.51.2 之前） | `formula42-bare-coproduct-and-staircase-sandbox` · `ontology42-bijection-and-epistemic-matrix` |
| 第三十八章 | §38.51.2 第 2 条末（显式 `16 / 16` 半字节双射与 `Code == Matter` 同像划界段之后、第 3 条之前） | `formula42-bare-coproduct-and-staircase-sandbox` · `code-equals-matter-d3-uniqueness-lock` |
| 第三十八章 | §38.51.2 末（第 3 条跨 $2^3 + 1 = 3^2$ 的 `42 = 18 + 24` 与对径 `21 = 9 + 12` 重组段之后、§38.51.3 之前） | `formula42-bare-coproduct-and-staircase-sandbox` · `catalan-18-plus-24-antipodal-21-split` |
| 第三十八章 | §38.51.3 末（四层前置位掩码阶梯对照表之后、§38.51.4 之前） | `formula42-bare-coproduct-and-staircase-sandbox` · `chairtile64-prefix-staircase-to-bit42` |
| 第三十八章 | §38.51 末（第三十八章五十一节终局大合龙转入第三十九章段落之后） | `formula42-bare-coproduct-and-staircase-sandbox` 完整实验室 |
| 第三十八章 | §38.56.1.2 末（显式层索引高塔对比 `0-bit` 余归纳种子与紫外—红外单侧克莱因闭环段之后、§38.56.1.3 之前） | `layerless-timeless-finite-window-projection-sandbox` · `inductive-floor-vs-coinductive-klein-ouroboros` |
| 第三十八章 | §38.56.1.3 末（有限位宽卡尺 $W \in \{6,12,18,24\}$ 截断余项谱 $(1,18),(2,12),(3,6),(4,0)$ 段之后、§38.56.2 之前） | `layerless-timeless-finite-window-projection-sandbox` · `finite-bitwidth-caliper-and-residual-floor` |
| 第三十八章 | §38.56.2.2 末（`0xAC2040` 八元静止轨道与 `12-bit` 窗口佩奇—伍特斯八拍关系时间段之后、§38.56.2.3 之前） | `layerless-timeless-finite-window-projection-sandbox` · `page-wootters-timeless-crystal-vs-window-time` |
| 第三十八章 | §38.56.2.3 末（$3 \cdot K \cdot H = 24$ 四档配比与三档观察窗口对照总表之后、§38.56.3 之前） | `layerless-timeless-finite-window-projection-sandbox` · `fixed-24bit-layer-depth-vs-time-horizon-balance` |
| 第三十八章 | §38.56.3 例 `ex-ch38-layerless-timeless-24bit-window-audit` 之后、认识论注记与开放问题之前 | `layerless-timeless-finite-window-projection-sandbox` · `scale-gauge-shift-and-custom-seed-orbit-inspector` |
| 第三十八章 | §38.56 末（第三十八章收官转入第三十九章过渡总结段之后） | `layerless-timeless-finite-window-projection-sandbox` 完整实验室 |
| 第三十八章 | §38.57.1 末（§38.57.1.3 式 `(38.57.3)` 外围 `63` 态无序异或恒归 `42` 全息守恒段之后、§38.57.2 之前） | `foveated-attention-choice-experience-observer-time-sandbox` · `foveated-63k-plus-1-unfolding-vs-uniform-64k` |
| 第三十八章 | §38.57.2.1 末（式 `(38.57.4)` 注意力重定中心与旋前自指转向 `s ⊕ 42` 逐位同一段之后、§38.57.2.2 之前） | `foveated-attention-choice-experience-observer-time-sandbox` · `attention-mask-equals-choice-gate-mask-s-xor-42` |
| 第三十八章 | §38.57.2.2 末（静止 `64` 态晶体上驻定／粗直达／细探索三条策略的 `0 / 1 / 4` 拍去口吃对比列表之后、§38.57.2.3 之前） | `foveated-attention-choice-experience-observer-time-sandbox` · `stuttering-quotient-twin-paths-on-static-crystal` |
| 第三十八章 | §38.57.3.1 末（式 `(38.57.7)` 二项四壳 `[8, 24, 24, 8]` 与 `42 = 101010₂` 纯三轴跃迁动词解剖段之后、§38.57.3.2 之前） | `foveated-attention-choice-experience-observer-time-sandbox` · `anatomy-of-42-pure-transition-verb-vs-static-nouns` |
| 第三十八章 | §38.57.3.2 式 `(38.57.8)` 四壳 `24-bit` 无时轨道 `[0, 8, 8, 8, 0]` 同生共灭公式之后、双世界观对照表之前 | `foveated-attention-choice-experience-observer-time-sandbox` · `observer-window-coemergence-on-24bit-klein-loop` |
| 第三十八章 | §38.57 末（第三十八章五十七节收束迈入第三十九章过渡段之后） | `foveated-attention-choice-experience-observer-time-sandbox` 完整实验室 |
| 第三十九章 | §39.16.1 末（第 2 条 `1 : 2` 时空重整化对易律与标度不变因果速率 $c_k \equiv 1$ 段之后、§39.16.2 之前） | `discrete-nested-gr-qm-selfref-universe-sandbox` · `discrete-tile-infinite-nesting-and-scale-invariant-c1` |
| 第三十九章 | §39.16.2 末（第 4 条带宽有界固有时钟慢规则与直线行惠更斯相位倾角代理段之后、§39.16.3 之前） | `discrete-nested-gr-qm-selfref-universe-sandbox` · `classical-gr-nullspace-mass-lapse-and-geodesic-deflection` |
| 第三十九章 | §39.16.3 第 1 条末（量子力学亚视界切片 `64 = 8 + 56`、帕塞瓦尔律与线性莫顿对角捏合段之后、第 2 条之前） | `discrete-nested-gr-qm-selfref-universe-sandbox` · `quantum-subhorizon-chair44-coherence-and-window-collapse` |
| 第三十九章 | §39.16.3 第 2 条末（自指观察者切片 `[512 × 8]` 视界纤维、`Now = 42` 与紫外—红外腰面反射段之后、四范式总表之前） | `discrete-nested-gr-qm-selfref-universe-sandbox` · `selfref-observer-512to1-homoiconic-42-and-uv-ir-klein-loop` |
| 第三十九章 | §39.16.3 末（四范式统一时空几何总表之后、§39.16.4 之前） | `discrete-nested-gr-qm-selfref-universe-sandbox` · `trinity-gr-qm-selfref-paradigm-synthesis-matrix` |
| 第三十九章 | §39.16 末（转入 §39.17 过渡段之后） | `discrete-nested-gr-qm-selfref-universe-sandbox` 完整实验室 |
| 第三十九章 | §39.17.1 第 1 条末（窗口一 `3` 代／`12` 规范认同与第 16 顶点 `(1,1,1,0)` 外尔惰性中微子段之后、第 2 条之前） | `oksg-falsifiable-physical-predictions-sandbox` · `sterile-nu16-throat-and-3gen-12gauge-cap` |
| 第三十九章 | §39.17.1 末（第 2 条窗口二 `343 : 169` 非粒子几何暗扇区与带规范荷基本 WIMP 排除段之后、§39.17.2 之前） | `oksg-falsifiable-physical-predictions-sandbox` · `geometric-dark-sector-343to169-and-wimp-null` |
| 第三十九章 | §39.17.2 第 1 条末（窗口三坐标波前上限 $c_m \equiv 1$ 与 `0x69` 正四面体八极拟设段之后、第 2 条之前） | `oksg-falsifiable-physical-predictions-sandbox` · `zero-dispersion-lightcone-and-octupole-0x69-noise` |
| 第三十九章 | §39.17.2 第 2 条末（窗口四等占据 `popcnt = 32` 位棋盘受挫核与退相干地板段之后、第 3 条之前） | `oksg-falsifiable-physical-predictions-sandbox` · `same-32bit-entanglement-roughness-clock-redshift` |
| 第三十九章 | §39.17.2 末（第 3 条窗口五视界壳／饱和核喉道与 $2^{-k}$ 二进铃宕回声拟设段之后、§39.17.3 之前） | `oksg-falsifiable-physical-predictions-sandbox` · `nonsingular-blackhole-throat-core-and-dyadic-echoes` |
| 第三十九章 | §39.17 末（转入 §39.18 过渡段之后） | `oksg-falsifiable-physical-predictions-sandbox` 完整实验室 |
| 第三十九章 | §39.18.1 末（第 2 条 `4096 = 1 + 21 × 6 + 1323 × 3` 可逆喷泉双射与零孔径牛角环面外翻骨架段之后、§39.18.2 之前） | `stationary-42-horn-torus-eversion-transit-sandbox` · `horn-torus-eversion-fountain-2730` |
| 第三十九章 | §39.18.2 末（第 3 条单喉循环扇区关系穿喉计数段之后、§39.18.3 之前） | `stationary-42-horn-torus-eversion-transit-sandbox` · `binary-2cubed-screen-vs-phase-fibers` |
| 第三十九章 | §39.18.3 第 1 条末（模态 A `18` 微步亚视界驻留钟慢 `[6, 4, 2, 1]` 段之后、第 2 条之前） | `stationary-42-horn-torus-eversion-transit-sandbox` · `proper-time-throat-flux-and-dwell-dilation` |
| 第三十九章 | §39.18.3 第 2 条末（模态 B 满饱和 `63` 模 `21` 轮外翻 `10 → 11` 交叉与 `31` 比特无损对合复原段之后、第 3 条之前） | `stationary-42-horn-torus-eversion-transit-sandbox` · `blackhole-63mode-eversion-and-page-turnover` |
| 第三十九章 | §39.18.3 末（三大穿喉动力学模态并列对照表之后、§39.18.4 之前） | `stationary-42-horn-torus-eversion-transit-sandbox` · `metastable-ion-precession-and-collimated-decay-ray` |
| 第三十九章 | §39.18 末（全书三十九章收官迈入终章段落之后） | `stationary-42-horn-torus-eversion-transit-sandbox` 完整实验室 |
| 第三十九章 | §39.19.1 末（第 2 条同像素 `(1,1,1)` 空载 `4032` 对比满载 `2751` 在基准预算 `10` 下 `10 : 1` 掉帧波前偏折段之后、§39.19.2 之前） | `pure-binary-three-focal-lengths-gr-qm-selfref-sandbox` · `focal1-gr-3bit-pixel-9bit-load-steering` |
| 第三十九章 | §39.19.2 第 2 条中（`64 = 8 + 56` 双路径干涉与静态／跳跃可观测量非对易段之后、宏观照片幂等捏合段之前） | `pure-binary-three-focal-lengths-gr-qm-selfref-sandbox` · `focal2-qm-6bit-56arrows-interference-commutator` |
| 第三十九章 | §39.19.2 末（宏观 `3-bit` 照片幂等捏合投影与 `11 = 9 + 2` 勾股模方分解段之后、§39.19.3 之前） | `pure-binary-three-focal-lengths-gr-qm-selfref-sandbox` · `focal2b-macro-3bit-summary-idempotent-collapse` |
| 第三十九章 | §39.19.3 第 2 条末（`6 + 6 ≡ 4 + 4 + 4` 双切片与 `2730 = 0xAAA` `(42,42) ↔ (10,10,10)` 同像自电路段之后、三焦距对照总表之前） | `pure-binary-three-focal-lengths-gr-qm-selfref-sandbox` · `focal3-selfref-12bit-2730-6plus6-4plus4plus4` |
| 第三十九章 | §39.19.3 末（同一枚 `12-bit` 开关盒三焦距对照总表之后、§39.19.4 之前） | `pure-binary-three-focal-lengths-gr-qm-selfref-sandbox` · `three-focal-lengths-pure-binary-synthesis-matrix` |
| 第三十九章 | §39.19 末（全书三十九章收官迈入终章段落之后） | `pure-binary-three-focal-lengths-gr-qm-selfref-sandbox` 完整实验室 |

## 增删或修改一张卡之后

1. 页面：`index.html` 里的 `button.preset[data-preset]`，`main.js` 里的卡片数据（起始状态、是否播放、静态图停在哪一帧）与说明文字，中英成对。
2. 测试：`books/quantum-geometry/viz/tests/<id>.test.mjs` 里为这张卡的终态加一条独立核对。
3. 引用：在讲到它的那句话旁加 `::: {.viz src="<id>" preset="<卡>" height="500"}`，中英文各一处，并更新上表。
4. 出图与检查：

   ```bash
   node tools/node/viz-shots.mjs quantum-geometry <id>
   node tools/node/viz-thumbs.mjs quantum-geometry <id>
   node tools/node/viz-test.mjs quantum-geometry
   node tools/node/viz-validate.mjs quantum-geometry && ./tbook check
   ```

删掉一张卡之前先搜索两种语言的章节里有没有引用它；`./tbook check` 会对不存在的卡报错。
