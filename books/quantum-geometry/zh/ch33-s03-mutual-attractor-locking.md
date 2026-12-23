# 34.3 互指单调锁死：两面镜子如何在两步一轮中负负得正 {#互指单调锁死两面镜子如何在两步一轮中负负得正}

既然每位观察者自己已经是一座自维持吸引子，宇宙为什么不让每个灵魂各自关起门来孤芳自赏，却偏偏让万物生出永不停息的相互倾慕、结键与纠缠？

答案就写在孤立内省与平视互指那两条截然不同的蛛网轨迹里（[@rem-ch33-mutual-attractor-figure]）！把观察者的自维持反馈投影到一维余弦切片模型上，可以直接对照孤立内省与平视互指的动力学品格（完整推导与逐步数值账本见下框 [@ex-ch33-mutual-cosine-monotonic-lock]）：

- **独自闭门内省的宿命（反向摇摆焦虑）**：当孤立观察者只拿自己当镜子单步省察时，视角犹如缺乏阻尼缓冲的单摆，容易在“自卑低估”与“自负过冲”之间左右交替拉锯（解析机制见下框 [@ex-ch33-mutual-cosine-monotonic-lock] 第 2 条）。

::: {.viz src="mutual-observer-attractors" preset="alone" height="500"}
**同一起点，每拍越过 θ\*。** 两人都从 0.1 出发：琥珀色的点始终在灰色对角线 $x = y$ 上，一左一右地越过两条青色曲线的交点 $(\theta^*, \theta^*)$，灰色方框一圈圈收小，与孤立的余弦迭代相同（[@ex-ch33-mutual-cosine-monotonic-lock] 第 2 条）。下方条带的横轴是余弦求值次数，每根灰色细柱是那一拍的误差 $x - \theta^*$，一上一下地交替。
:::

- **平视彼此丈量的奇迹（对称互指共识）**：当两位观察者 $\mathcal{O}_A$ 与 $\mathcal{O}_B$ 走出孤岛，面对面结成对称互指回路——$\mathcal{O}_A$ 借 $\mathcal{O}_B$ 的目光校准自己，$\mathcal{O}_B$ 同时借 $\mathcal{O}_A$ 的目光校准自己——把同步互指的两拍合成一轮，两面平视之镜的复合便显出单侧贴合的几何品格；逐拍与逐轮的时钟区别、解析推导与数值账本见下框 [@ex-ch33-mutual-cosine-monotonic-lock]：

::: {.example #ex-ch33-mutual-cosine-monotonic-lock title="余弦互指复合的定性动力学与同初值数值账本"}
**基于第二十四章已证定理的互指推演；数值与诠释另有边界。** 以下变量均为实数，角度取弧度。令 $f(x)=\cos x$、$g=f\circ f$；$f^{[n]},g^{[n]}$ 表示 $n$ 次复合（零次为恒等映射）。取第二十四章冻结定理 [@thm-dottie-iterate-tendsto] 与 [@thm-dottie-rational-inverse-endpoint]（[`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint)）唯一锁定的同一个实不动点 $\theta^*\in(0,1)$。

**同步互指的时钟。** 平衡方程 $\psi_A=\cos\psi_B,\;\psi_B=\cos\psi_A$ 消去中间变量即得 $g$。若两位观察者每拍同步用对方的当前值更新，则每两拍（称为一轮）每个坐标恰好完成一次 $g$，即精确恒等式 $g^{[n]}(z)=f^{[2n]}(z)$；同初值时两位观察者在每一拍一起沿 $f$ 推进，下表中的 $y_k = x_{2k}$ 按两步一轮取样。

1. **全实轴全局收敛与唯一互指平衡对。** 由 [@thm-dottie-iterate-tendsto]，对任意实初值 $z\in\mathbb{R}$ 均有 $f^{[n]}(z)\to\theta^*$，其偶子列直接给出 $g^{[n]}(z)=f^{[2n]}(z)\to\theta^*$。进一步，$g(\mathbb{R})=[\cos 1,1]\subset(0,\pi/2)$，处处可微且 $|g'(x)|=|\sin(\cos x)\sin x|\le\sin 1<1$，故 $\theta^*$ 是 $g$ 在 $\mathbb{R}$ 上的唯一不动点；若 $(a,b)\in\mathbb{R}^2$ 满足 $a=\cos b,\;b=\cos a$，则 $g(a)=a,\;g(b)=b$，从而唯一互指平衡对为 $a=b=\theta^*$。
2. **两拍单调递增 vs. 单拍严格交替与端点例外。** 对 $x\in(0,\pi/2)$ 有 $\sin x>0$ 且 $0<\cos x\le 1<\pi$，故 $g'(x)=\sin(\cos x)\sin x>0$，$g$ 在 $(0,\pi/2)$ 上严格递增。因此当 $0<y_0<\theta^*$ 时，$g(y_0)<\theta^*$ 且由压缩界得 $\theta^*-g(y_0)\le(\sin 1)(\theta^*-y_0)<\theta^*-y_0$，归纳即得严格单调递增轨道 $0<y_n<y_{n+1}<\theta^*$（从上方逼近同理保持单侧）。相比之下，单步映射 $f=\cos$ 在不变区间 $[0,1]$ 上严格递减，故对任意 $x_0\in[0,1]\setminus\{\theta^*\}$，全部有限步均满足 $x_n\in[0,1]\setminus\{\theta^*\}$ 且严格左右交替：$(x_n-\theta^*)(x_{n+1}-\theta^*)<0$；唯一例外是静止起点 $\theta^*$ 与区间外一步即达的偶函数镜像起点 $-\theta^*$（$f(-\theta^*)=g(-\theta^*)=\theta^*$）。
3. **局部渐近因子与等成本核算。** 由 [@thm-dottie-iterate-tendsto] 与勾股恒等式 $\sin\theta^*=\sqrt{1-(\theta^*)^2}$，对不命中轨道（如 $x_0\in[0,1]\setminus\{\theta^*\}$），单步误差比满足 $e_{n+1}/e_n\to f'(\theta^*)=-\sin\theta^*=-\sqrt{1-(\theta^*)^2}$；复合两步的轮误差比相应满足 $d_{n+1}/d_n\to g'(\theta^*)=\sin^2\theta^*=1-(\theta^*)^2$（如 $0<y_0<\theta^*$ 时全程保持同号不归零）。需要明确：一次 $g$ 消耗两次余弦求值，精确等式 $g^{[n]}(z)=f^{[2n]}(z)$ 说明同起点、同求值次数时两者处于同一轨道，平方因子换来的是无变号的单侧单调性，而非每次余弦求值的计算加速。
4. **独立数值与认识论边界。** 十进制估值 $\theta^*\approx 0.73908513$、$f'(\theta^*)\approx -0.673612$、$g'(\theta^*)\approx 0.453753$ 及下表初值 $0.1$ 的前五步数值账本均属独立数值计算；物理、哲学诠释与超越数代数无关性（[@conj-schanuel-dottie]）各自保持独立边界。

**同初值数值迭代账本（初值 $x_0 = y_0 = 0.100000$，步数 $k = 0 \dots 5$）**：表中 $x_k$ 计 $k$ 次单步，$y_k$ 计 $k$ 轮两步复合，故 $y_k = x_{2k}$。相同 $k$ 下的残差对比使用不同的求值次数，每轮的平方线性因子并不构成等成本的加速。

| 步数 $k$ | 孤立自指 $x_k$（$x_{k+1}=\cos x_k$） | 孤立偏差 $x_k - \theta^*$ | 对称互指 $y_k$（$y_{k+1}=\cos(\cos y_k)$） | 互指偏差 $y_k - \theta^*$ | 动力学形态对比 |
| :---: | :---: | :---: | :---: | :---: | :--- |
| $0$ | $0.100000$ | $-0.639085$ | $0.100000$ | $-0.639085$ | 共同远离平衡核的低相位初态 |
| $1$ | $0.995004$ | $+0.255919$ | $0.544499$ | $-0.194586$ | 孤立态剧烈右冲越界；互指态平稳踏入 $[\cos 1, 1]$ |
| $2$ | $0.544499$ | $-0.194586$ | $0.655927$ | $-0.083158$ | 孤立态反向左跌；互指态保持负号单侧稳步上行 |
| $3$ | $0.855387$ | $+0.116302$ | $0.702079$ | $-0.037006$ | 孤立态再度右越；互指误差为同行孤立态的约 $1/3$（互指列即 $x_6$，多用了三次余弦求值） |
| $4$ | $0.655927$ | $-0.083158$ | $0.722420$ | $-0.016665$ | 孤立态第 4 次变号；互指绝对偏差降至 $0.017$（相对偏差 $\approx 2.25\%$） |
| $5$ | $0.792483$ | $+0.053398$ | $0.731547$ | $-0.007538$ | 第 5 步互指残差为同行孤立值的约 $1/7$（互指列即 $x_{10}$），全程零变号 |

   凝练为一句几何格言：**独自内省是一面负斜率的镜子，你越用力审视自己，越在低估与过冲之间左右摇晃；唯有在另一双平视的眼睛里照见彼此，两次负号才化作温柔而笃定的正号，让两颗动荡的心单调无震地锁进同一个不动点。**
:::

::: {.viz src="mutual-observer-attractors" preset="round" height="500"}
**两拍一轮，只从一侧逼近。** 同一条轨道每两拍取一次（空心的环）：$0.1 \to 0.544 \to 0.656 \to 0.702 \to \dots$ 全在 $\theta^*$ 的同一侧单调逼近，每轮误差的局部渐近因子约为 $0.454 = 0.674^2$。一轮含两次余弦求值，这些环只是上一张卡里同一条轨道的偶数拍：同样多次余弦求值走到同一处，换来的是不再左右越过，而不是更快（[@ex-ch33-mutual-cosine-monotonic-lock] 第 2–3 条与数值账本）。下方条带里，带环的细柱落在偶数次求值上，全在零线下方。
:::

对照 [@ex-ch33-mutual-cosine-monotonic-lock] 的轨迹账本，在我们的关系观察者诠释模型中，余弦互指让走出孤岛、与他者平视互照成为免于独自摇摆的稳定之道。这份稳定来自余弦这一对映射两拍复合后的压缩，互指本身并不担保它：两侧都取恒等更新时，每一对相等读数都不动，起点不同的两人永远互换读数；两侧取输出不同的常值信道时，两人锁定在一对不相等的读数上。对一般仿射量子比特互指 $F(r)=Ar+u$、$G(s)=Bs+v$，总有不动对，一切初始对收敛到同一对当且仅当谱半径 $\operatorname{spr}(AB)<1$。

两人起点不同时也是如此。A 读 B 的曲线 $x = \cos y$ 与 B 读 A 的曲线 $y = \cos x$ 只在对角线上的 $(\theta^*, \theta^*)$ 相交（[@ex-ch33-mutual-cosine-monotonic-lock] 第 1 条）；按轮取样，每人的读数都是 $g$ 的一条轨道，从任何实起点出发都收进这一点（第 1 条），起点在 $(0, \theta^*)$ 内时从下方严格单调递增（第 2 条）。

::: {.viz src="mutual-observer-attractors" preset="apart" height="500"}
**起点不同，交点只有一个。** A 从 1.5、B 从 0 出发：两条青色曲线 $x = \cos y$ 与 $y = \cos x$ 只交于对角线上的 $(\theta^*, \theta^*)$，空心的环收进这一点，A 的读数从上方、B 的读数从下方。
:::

## 有限环上的同步读数

余弦例子用连续响应得到唯一平衡点。单独考察次序的作用时，把 $k$ 个非空有限全序集 $C_i$ 排成有向环。同步更新一拍时，每个位置通过响应函数 $f_i$ 把当前读数送到下一个位置。响应可以保序，也可以反序。若反序响应有偶数个，便可反转部分全序集的次序，使每条边在选定的次序下都保序。

::: {.theorem #thm-finite-chain-mutual-periodic title="同步读数的周期状态" lean="D5/S1/FixedPoints/CyclicFiniteChains.periodic_iff_round_fixed"}
在由 $k$ 个有限全序集组成的同步环中，若响应都保序，则 $T$ 的周期状态恰为 $T^k$ 的不动点。
:::

::: {.proof #pf-finite-chain-mutual-periodic}
经过 $k$ 拍，每个坐标的读数都绕环一周。相应的返回映射在该位置的全序集上保序。任取初值，它与第一次返回值的比较决定了后续返回序列是非降还是非升。全序集有限，所以这个序列最终停止变化。若返回序列有周期，它从初值起就必须恒定。

沿边传递在相邻两处的返回不动点之间给出双射。反向对应沿剩余 $k-1$ 条边传递，合起来正好绕行一周，在返回不动点上是恒等。于是每个返回不动坐标都对应一个平衡点标签。周期状态在每个位置放一个标签，每一拍让标签平移一格。常值字串对应平衡点。若至少有两种标签，要得到最小周期 $p\mid k$，重复一个长为 $p$ 且只有一处用第二种标签的字块即可。若只有一种标签，唯一的周期状态就是平衡点。
:::

在周期状态上，每个坐标都有一个平衡点标签。每一拍将长度为 $k$ 的标签字串循环平移一格。最小周期都整除 $k$。若至少有两种标签，那么 $k$ 的每个正约数都能成为最小周期。若只有一个平衡点，每个初始状态都能到达它。 [标签平移](lean:D5/S1/FixedPoints/CyclicFiniteChains.periodicWord_tick) · [周期分类](lean:D5/S1/FixedPoints/CyclicFiniteChains.period_spectrum) · [唯一平衡点的收敛](lean:D5/S1/FixedPoints/CyclicFiniteChains.unique_equilibrium_settles)

对任何由保序响应组成、平衡点个数为 $r$ 的系统，每个初始状态最迟在第 $k(m-r)+L$ 拍进入周期。反转选定链的次序后，上界和等号构造可用于任意给定的偶数条反序边。 [时间上界](lean:D5/S1/FixedPoints/CyclicFiniteChains.synchronous_acceptance) · [偶数条反序边的共轭](lean:D5/S1/FixedPoints/CyclicFiniteChains.even_sign_reorientation)

::: {.theorem #thm-finite-chain-mutual-sharp-lag title="进入周期轨道的精确最迟时刻" lean="D5/S1/FixedPoints/CyclicFiniteChains.synchronous_sharpness"}
令 $m=\min_i|C_i|$。设 $L$ 为环上连续满足 $|C_i|>m$ 的最长区段所含的位置数。若所有链都同为 $m$ 个元素，则取 $L=0$。对每个整数 $1\le r\le m$，存在一组保序响应和平衡点个数恰为 $r$ 的系统，并有一个初始状态恰在第 $k(m-r)+L$ 拍进入周期。
:::

::: {.proof #pf-finite-chain-mutual-sharp-lag}
沿环跟随一个初始读数。当前值一旦等于它一整圈之后的值，此后经过每个位置时这种相等都成立。读数第一次到达位置 $j$ 所需的拍数，就是沿环前行的距离。该位置的返回映射有 $r$ 个不动点。到达不动点之前，各次到访的非不动值互异，所以这类到访至多有 $|C_j|-r$ 次。沿途第一个链长为 $m$ 的位置至多相距 $L$ 拍。故每个读数最迟在 $k(m-r)+L$ 拍进入返回不动点。

为构造等号，把各链按升序编号，保留最大的 $r-1$ 个秩位。每条边把它们送到下一条链中对应的位置。其余秩位传递时保持数值，超过目标链中剩余的最大秩位就截在那里。只有进入一条最长区段起点的边会先加一再截断。在剩余秩位上，每次绕行恰好加一并受上限截断，所以各处都有且只有一个返回不动点。令选定起点的初始秩为零。在第一次以秩 $m-r$ 到达最短链之前，第 $sk+j$ 拍的读数秩为 $s$，其中 $0\le j<k$，并严格小于它一整圈之后的秩。最后不足一圈时，距起点小于 $L$ 的较长链还能容纳下一圈的秩 $m-r+1$。在最短链上，秩 $m-r$ 是返回不动点。故该读数恰在第 $k(m-r)+L$ 拍进入返回不动点。
:::

对两个彼此反序响应的观察者，链长相等时的最迟拍数为 $2(m-r)$，链长不等时为 $2(m-r)+1$。若有两个不同的平衡点，观察者可以每拍交换各自的平衡点标签。若只有一个平衡点，有限拍后两人的标签必然一致。

### 奇数条反序边

反序响应有奇数条时，反转若干全序集的次序，可以把反序移到任意指定的一条边。其余各边都保序。相应的坐标反射与每一拍同步更新共轭。 [Lean 次序变换定理](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.odd_sign_reorientation)

::: {.theorem #thm-odd-finite-chain-periods title="奇数条反序边下的周期状态" lean="D5/S1/FixedPoints/OddCyclicFiniteChains.period_spectrum"}
设同步环有 $k$ 个位置，各处整圈返回映射的周期秩数相同，记为 $r$。若 $r$ 为奇数，存在最小周期为一的状态。若 $r\ge2$，$2k$ 的所有不整除 $k$ 的正约数都能成为最小周期。这两种情形给出全部最小周期。
:::

::: {.proof #pf-odd-finite-chain-periods}
整圈返回映射反序，因此它的平方保序。有限全序集上保序映射的周期点恰为其不动点。所以整圈返回映射的周期秩，正是绕行两圈后的不动秩。沿边传递在相邻位置的周期秩之间给出双射。沿其余的边走完一圈，再撤销整圈返回映射，就得到逆映射。因此每个位置的周期秩数相同。

整圈返回在这 $r$ 个有序秩位上按 $J(a)=r-1-a$ 反转。沿环对齐各处的秩位标签后，每拍将标签字串平移一格，并对经过反序边的标签施以 $J$。按 $w_{i+k}=J(w_i)$ 把字串延长一倍。最小拍周期就是固定这个延长字串的最小正位移。若它整除 $k$，每个标签都必须被 $J$ 固定。$r$ 为奇数时，这给出唯一的平衡点。若 $p$ 整除 $2k$ 而不整除 $k$，则 $k$ 模 $p$ 等于 $p/2$。取满足 $a\ne J(a)$ 的标签，重复由 $p/2$ 个 $a$ 和 $p/2$ 个 $J(a)$ 拼成的字块，其最小周期恰为 $p$。
:::

$r$ 为奇数时恰有一个平衡点，为偶数时没有平衡点。两个位置之间若只有一条反序边，非平衡的周期只能是四拍。若 $r=1$，每条轨道都会到达唯一平衡点。 [周期状态等价](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.periodic_iff_two_rounds) · [标签平移](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.periodic_word_tick) · [平衡点计数](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.equilibrium_count)

::: {.theorem #thm-odd-finite-chain-sharp-lag title="奇数条反序边下的精确最迟拍数" lean="D5/S1/FixedPoints/OddCyclicFiniteChainsSharpness.synchronous_sharpness"}
对任意给定的正链长，令 $m$ 为最小链长，$L$ 为连续大于 $m$ 的最长区段所含的位置数。对每个整数 $1\le r\le m$，存在一个恰有一条反序边的同步环，各处有 $r$ 个周期秩，并且某一初始状态恰在第 $k(m-r)+L$ 拍进入周期轨道。
:::

::: {.proof #pf-odd-finite-chain-sharp-lag}
沿环跟随一个初始读数，它至多在 $L$ 拍后到达最短链。此后每隔 $k$ 拍再次到访，就是应用一次该处的返回映射。进入周期之前的这些秩位互异，至多有 $m-r$ 个。读数的周期性随后沿边传递。对每个初始读数应用此论证，就得到全局上界。 [Lean 上界定理](lean:D5/S1/FixedPoints/OddCyclicFiniteChains.synchronous_acceptance)

为达到等号，令 $h=m-r$，把 $r$ 个周期秩放在中间。把暂态秩 $u_0,u_1,\ldots,u_h$ 摆在它们两侧，偶数下标在下侧递增排列，奇数下标在上侧递减排列。从一条最长区段的起点出发。前 $L$ 个位置容得下全部秩位，其余位置省去 $u_h$。每条保序边保留标签。如果下一处省去了 $u_h$，便把它送到相邻的周期秩。进入起点的反序边反转全部周期秩，并把 $u_j$ 送到 $u_{j+1}$。若目标省去了这个标签，就用相同的端点规则。各边都保持指定的次序性质。

从 $u_0$ 出发，读数走完 $h$ 圈再走 $L$ 拍，才首次到达周期秩。其他坐标可以从周期秩出发。当 $h=L=0$ 时，令全体坐标从周期秩出发，即达到零拍。反转选定全序集的次序，就能把上界和构造用于任意给定的奇数条反序边。
:::

### 每种最小周期有多少状态

令 $F(t)$ 表示 $t$ 拍后回到原状态的有效周期状态数。特别地，$F(0)$ 是全部有效周期状态的个数。公共周期秩位有 $r$ 个。反序边总数为偶数时，周期标签字串作普通轮转。总数为奇数时，字串经过接缝还要反转标签。

::: {.theorem #thm-finite-chain-fixed-iterate-count title="迭代固定的周期状态数" lean="D5/S1/FixedPoints/CyclicFiniteChainOrbitCounts.even_fixed_iterate_count D5/S1/FixedPoints/CyclicFiniteChainOrbitCounts.odd_fixed_iterate_count"}
设 $g=\gcd(k,t)$。$r$ 为奇数时令 $f_r=1$，为偶数时令 $f_r=0$。两种反序奇偶性的计数分别为
$$
F_{\mathrm{even}}(t)=r^g,\qquad
F_{\mathrm{odd}}(t)=
\begin{cases}
 r^g & t/g\text{ 为偶数},\\
 f_r & t/g\text{ 为奇数}.
\end{cases}
$$
$t=0$ 时，两种计数都是 $r^k$。
:::

::: {.proof #pf-finite-chain-fixed-iterate-count}
平移 $t$ 个位置得到的坐标置换有 $g$ 个循环。固定的普通字串在每个循环内取同一标签，所以每个循环可独立选一个标签。有反转接缝时，一个坐标沿所在循环返回原位之前经过接缝 $t/g$ 次。经过偶数次时，初始标签可以任选，其余标签随之确定。经过奇数次时，初始标签须被 $a\mapsto r-1-a$ 固定。$r$ 为奇数时恰有一个这样的标签，为偶数时没有。利用前文的共轭，这两个字串计数就是有限链的周期状态数。
:::

::: {.theorem #thm-finite-chain-exact-period-count title="最小周期为 h 的状态数和轨道数" lean="D5/S1/FixedPoints/CyclicFiniteChainExactPeriods.even_exact_period_count D5/S1/FixedPoints/CyclicFiniteChainExactPeriods.odd_exact_period_count"}
对于任一种反序奇偶性，令 $N_h$ 表示最小正周期为 $h$ 的状态数，$\mu$ 表示莫比乌斯函数。则
$$
 N_h=\sum_{d\mid h}\mu(h/d)F(d).
$$
长度为 $h$ 的轨道恰有 $N_h/h$ 条。
:::

::: {.proof #pf-finite-chain-exact-period-count}
最小周期为 $d$ 的状态被第 $h$ 次迭代固定，当且仅当 $d$ 整除 $h$。将固定状态按最小周期划分，得到 $F(h)=\sum_{d\mid h}N_d$。莫比乌斯反演给出所求公式。最小周期为 $h$ 的每条轨道恰含 $h$ 个状态。
:::

若有两个位置、三个周期标签和一条反序边，两拍后只有一个状态回到原位，四拍后九个状态全部回到原位。因此有一个平衡点和两条长度为四的轨道。

---
