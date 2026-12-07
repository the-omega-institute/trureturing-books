# 有限坐标高度下的记录分离与条件解码 {#ou-rational-height-separation}

`ARGUED` 有理单位四元数的四个固定坐标，其最小公分母都不超过整数 $H\ge1$ 时，不同算术记录能靠得多近？四十八类联合记录 $qM$ 与十二类倾斜记录 $qN'$ 的最小射影间距都至少为 $\sqrt{2H^2-1}/H^2$。下面构造实际有理端点，在每个高度 $2n^2+1$（包括 $n=0$）达到此界，并由相邻高度的间隔证明两种记录的完整整数极限 $H\Delta_C(H)\to\sqrt2$。这使 D.7 的十二参考数值表有了精确的条件解码界：真实端点和全部候选都满足同一高度约定时，普适唯一标签恢复恰要求 $2\varepsilon<(D/\sqrt6)\Delta_C(H)$。已知原生词作用后的精确像域保持同一界。

[有理观测标架的分类](appendix-a-rational-observer-frames.md#ou-rational-frame-c80-classification)已经给出算术标签，[D.7 的完整十二参考复合](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)已经给出射影度量和闭误差球的两候选几何。本页补齐固定坐标分母约束下的分离证明及其解码后果。其机制是整数内积距 Cauchy–Schwarz 取等值至少差一，再用模四余数构造跨标签的取等对。以下均为手工书面推导。

## 高度、端点与算术标签 {#ou-rational-height-setting}

在有理 Hamilton 代数中取

$$
\mathbb H_{\mathbb Q}=\mathbb Q\langle i,j\rangle/
(i^2=j^2=-1,\ ij=-ji),\qquad k=ij.
$$

对 $q=a+bi+cj+dk$，令 $\bar q=a-bi-cj-dk$、$\nu(q)=q\bar q=a^2+b^2+c^2+d^2$，实部为 $\operatorname{Re}q=a$。状态群和高度定义为

$$
\begin{aligned}
G&=\{q\in\mathbb H_{\mathbb Q}:\nu(q)=1\},\\
h(q)&=\min\{d\in\mathbb Z_{>0}:dq\in\mathbb Z^4\}.
\end{aligned}
\tag{1}
$$

坐标始终按有序基 $(1,i,j,k)$ 读取。这里取范数一向量的最小公分母，不取任意射线代表元的高度；$q\in G$ 的逆为 $\bar q$。

令 $A=\mathbb Z_{(2)}=\{a/b\in\mathbb Q:b\text{ 为奇数}\}$、$S=A+Ai+Aj+Ak$、$R=G\cap S$。约化 $\rho:S\to S/4S$ 用奇分母在模四下的逆。[标架页的状态定义](appendix-a-rational-observer-frames.md#ou-rational-frame-setting)、[完整标架分类](appendix-a-rational-observer-frames.md#ou-rational-frame-c80-classification)与[联合交的公式 (C79.4)](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record)给出精确的正规子群

$$
\begin{aligned}
\mathcal A_0&=\{\pm1,\pm i,\pm j,\pm k\},\\
\mathcal A_1&=\{\pm1\}\cup
\{\pm i+2j+2k,\ 2i\pm j+2k,\ 2i+2j\pm k\},\\
N&=\{q\in R:\rho(q)\in\mathcal A_0\},\\
N'&=\{q\in R:\rho(q)\in\mathcal A_1\},\\
M&=N\cap N'=\{q\in R:\rho(q)=1\text{ 或 }-1\}.
\end{aligned}
\tag{2}
$$

$\mathcal A_0,\mathcal A_1$ 是余数集合。原分类在全部有理域上证明 $N'=\Phi_{1+i+j}(N)$，其中 $\Phi_h(q)=hqh^{-1}$，并证明 $N,N',M\triangleleft G$、$G/N'\cong A_4$、$|G/M|=48$。特别地，

$$
\{1,-1\}\subset M\subset N'\subset R,\qquad i\notin N'.
\tag{3}
$$

最后一项由 $\rho(i)=i\notin\mathcal A_1$ 直接得到。[坐标圆正规包的两个全局包含关系 (C22)–(C23)](appendix-a-rational-arc-clock-classification.md#ou-rational-circle-closure-global)解释此处的 $N$；该局部证明把正规包记作 $M$，本页的 $M$ 则始终是 (2) 的联合交。

写 $[q]=\{q,-q\}$。对整数 $H\ge1$，取有限高度端点域

$$
S_H=\{[q]:q\in G,\ h(q)\le H\}\subset G/\{\pm1\}.
\tag{4}
$$

$h(-q)=h(q)$，而 (3) 使标签 $\ell_C([q])=qC$（$C=M,N'$）也与代表元符号无关。定义

$$
\begin{aligned}
\kappa(q,r)&=\operatorname{Re}(\bar q r)^2,\\
\delta([q],[r])&=\sqrt{1-\kappa(q,r)},\\
\Delta_C(H)&=\min\{\delta(x,y):x,y\in S_H,
                         \ \ell_C(x)\ne\ell_C(y)\}.
\end{aligned}
\tag{5}
$$

任一端点变号都不改变这些数值。$\delta$ 是完整射影度量在 (4) 上的限制；它测量端点间距，标签只用于选出跨类的端点对。[标架页的比较读数](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)已证明 $\kappa$ 不下降到 $G/C$，所以不能任选标签代表元来定义商上的这个距离。

有限性来自整数范数方程。若 $d=h(q)\le H$ 且 $a=dq\in\mathbb Z^4$，则 $\sum a_j^2=d^2$，每个 $|a_j|\le d$。有限多个 $d$ 各有有限多个这样的整数向量。又由 (3)，$[1],[i]\in S_H$ 对两种记录都异标签。因此 (5) 对每个所讨论的 $H$ 都是非空、有限且达到的最小值。下文还将证明它严格为正。这里不使用 $H=0$，也不需要空跨类集合的最小值约定。

## 分离界、取等高度与完整极限 {#ou-rational-height-result}

令

$$
\begin{aligned}
B(H)&=\frac{\sqrt{2H^2-1}}{H^2},\\
d_n&=2n^2+1\quad(n\in\mathbb Z_{\ge0}),\\
n(H)&=\left\lfloor\sqrt{\frac{H-1}{2}}\right\rfloor.
\end{aligned}
\tag{6}
$$

对每个整数 $H\ge1$，有完整夹界

$$
B(H)\le\Delta_M(H)\le\Delta_{N'}(H)
          \le B(d_{n(H)}).
\tag{7}
$$

更精确地，每个允许的异标签对都满足

$$
\delta([q],[r])\ge B(H).
\tag{8}
$$

按实际最小分母写 $q=a/d$、$r=b/e$，其中 $a,b\in\mathbb Z^4$、$d=h(q)$、$e=h(r)$。在这样的异标签对上，(8) 取等当且仅当

$$
d=e=H,\qquad |a\cdot b|=H^2-1.
\tag{9}
$$

等价地，两实际高度均为 $H$，并且对 $b$ 适当变号后，两分子的差的平方范数为二。数值条件 (9) 不替代异标签前提。

两种记录都满足

$$
\begin{aligned}
\Delta_C(d_n)&=B(d_n)\quad(n\ge0),\\
\Delta_C(1)&=1,\qquad \Delta_C(2)=\frac{\sqrt3}{2},
\qquad C=M,N',
\end{aligned}
\tag{10}
$$

且沿全体整数预算有

$$
\lim_{\substack{H\to\infty\\H\in\mathbb Z}}H\Delta_C(H)=\sqrt2
\qquad(C=M,N').
\tag{11}
$$

下面依次证明整数间隙、实际取等对、前两个预算及全整数极限。

## 整数间隙与全部取等条件 {#ou-rational-height-gap}

坐标内积为 $q\cdot r=\operatorname{Re}(\bar q r)$。上述分子满足 $|a|=d$、$|b|=e$，且 $m=a\cdot b\in\mathbb Z$。异标签排除了 $r=\pm q$，因为两个符号在 (3) 的子群中。若实 Cauchy–Schwarz 取等，$a,b$ 共线，范数一的 $q,r$ 就只能相差符号。因此 $|m|<de$，整性进一步给出

$$
|m|\le de-1,\qquad
\delta([q],[r])\ge\frac{\sqrt{2de-1}}{de}.
\tag{12}
$$

对 $t\ge1$，$f(t)=\sqrt{2t-1}/t$ 严格递减。其平方为 $2/t-1/t^2$，导数在 $t>1$ 为 $-2(t-1)/t^3<0$；从端点 $t=1$ 出发仍严格下降。因为 $de\le H^2$，得到 $\delta\ge f(H^2)=B(H)$。

两次不等式同时取等恰要求 $|m|=de-1$ 与 $de=H^2$。由 $d,e\le H$，后式迫使 $d=e=H$，证明 (9) 的必要性，也涵盖 $H=1$、$m=0$。反过来，将 (9) 代入 (5) 就得到 $\delta=B(H)$。

为写出几何条件，改变 $b$ 的符号使 $a\cdot b=H^2-1\ge0$。于是

$$
|a-b|^2=|a|^2+|b|^2-2a\cdot b=2.
\tag{13}
$$

反过来，两个范数为 $H$ 的分子若满足 (13)，内积就是 $H^2-1$。平方范数为二的整数向量恰有两个非零坐标，各为 $1$ 或 $-1$。所以也可用 $v=a-b\in\mathbb Z^4$、$|v|^2=2$、$a\cdot v=1$ 描述取等对，同时保留实际最小高度与异标签要求。展开 $|a-v|^2=|a|^2$ 得到 $a\cdot v=1$，该等式也反向保证两个分子等范数。

最后，$M\subset N'$ 说明不同 $N'$ 标签的端点对一定有不同 $M$ 标签。因此为 $N'$ 取最小值的集合包含于为 $M$ 取最小值的集合，得到 $\Delta_M\le\Delta_{N'}$，与 (8) 合起来证明 (7) 的前两项。

## 实际有理见证与两种奇偶标签 {#ou-rational-height-witnesses}

对每个整数 $n\ge0$，置 $d=d_n$、$y=2n^2$、$z=2n$，取

$$
q_n=\frac{1+yj+zk}{d},\qquad
r_n=\frac{i+yj+zk}{d}.
\tag{14}
$$

恒等式

$$
1+y^2+z^2=1+4n^4+4n^2=(2n^2+1)^2=d^2
\tag{15}
$$

说明两者都是实际的有理范数一状态。$q_n$ 的标量坐标与 $r_n$ 的 $i$ 坐标均为 $1/d$；若正整数 $c$ 清除坐标分母，则 $c/d\in\mathbb Z$，故 $d\mid c$。所以真实最小高度恰为

$$
h(q_n)=h(r_n)=d_n.
\tag{16}
$$

内积与距离为

$$
\begin{aligned}
q_n\cdot r_n&=\frac{y^2+z^2}{d^2}=1-\frac1{d^2},\\
\delta([q_n],[r_n])&=\frac{\sqrt{2d^2-1}}{d^2}=B(d).
\end{aligned}
\tag{17}
$$

还须证明标签不同。按 $ij=k$ 的 Hamilton 乘法，完整相对四元数是

$$
\begin{aligned}
\bar q_n r_n
&=\frac{d^2-1+i+(y-z)j+(y+z)k}{d^2}\\
&=\frac{d^2-1+i+2n(n-1)j+2n(n+1)k}{d^2}.
\end{aligned}
\tag{18}
$$

$d$ 为奇数，$d^2\equiv1\pmod4$；$n(n-1)$、$n(n+1)$ 都是偶数。因此标量分子和后两个虚部分子模四为零，$i$ 分子为一，得到对全部 $n\ge0$ 成立的

$$
\rho(\bar q_n r_n)=i\notin\mathcal A_1.
\tag{19}
$$

由 (2) 的精确有理原像定义，$\bar q_n r_n\notin N'$，也不属于 $M$。故两端在两种记录下都异标签。

各自的标签也能明确写出。沿用[联合商证明 (C79.20) 的有理提升](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record) $w=(-1+2j-2k)/3\in G$，它的范数为一，且 $\rho(w)=1+2j+2k$。在 $R$ 内，(2) 给出 $xM=x'M$ 当且仅当 $\rho(x')=\pm\rho(x)$：两向都可通过乘以约化环中 $\rho(x)$ 的逆核对。于是 (14) 的实际标签为

| $n$ 的奇偶性 | $\rho(q_n)$ | $\rho(r_n)$ | $(q_nM,r_nM)$ | $(q_nN',r_nN')$ |
| --- | --- | --- | --- | --- |
| 偶数，包括零 | $1$ | $i$ | $(M,iM)$ | $(N',iN')$ |
| 奇数 | $-1+2j+2k$ | $-i+2j+2k$ | $(wM,iwM)$ | $(iN',N')$ |

当 $n$ 为奇数时，$d\equiv3\pmod4$，$2n^2\equiv2n\equiv2\pmod4$。又有

$$
\rho(iw)=i+2j+2k\in\mathcal A_1,\qquad
\rho(w)\notin\mathcal A_1.
$$

故 $iw\in N'$，$wN'=i^{-1}N'=iN'$；最后一步用 $i^2=-1\in N'$。$q_n,r_n$ 的余数分别是 $w,iw$ 余数的负号，证明第二行。当 $n$ 为偶数时，$d\equiv1\pmod4$，$y,z\equiv0\pmod4$，得到第一行。这也逐项验证了两行的成员与非成员条件。$n=0$ 时恰为 $q_0=1,r_0=i$，(18)–(19) 仍然成立。

在 $H=d_n$，(8) 与 (17)–(19) 夹出两种最小值都等于 $B(d_n)$。任意整数 $H\ge1$ 则满足

$$
d_{n(H)}\le H<d_{n(H)+1}.
\tag{20}
$$

对应的 (14) 确实在 $S_H$ 中，故给出 (7) 最后一项，完成全部预算的夹界。

## 前两个预算与全整数极限 {#ou-rational-height-budgets}

平方范数为一的整数向量只能是带符号轴向基向量，故 $S_1=\{[1],[i],[j],[k]\}$。不同射线内积为零，$[1],[i]$ 对两标签都可用。因此 $\Delta_M(1)=\Delta_{N'}(1)=1=B(1)$，与 $d_0=1$ 相符。

若有理单位四元数的最小分母为二，写 $q=a/2$，则 $\sum a_j^2=4$。某坐标绝对值为二时，其他坐标全零，实际分母为一。否则非零坐标只能为 $\pm1$，范数方程迫使四个坐标全取这些值。用整体符号使标量坐标为正，恰得八条半单位射线。因此

$$
S_2=V:=\{[1],[i],[j],[k]\}\cup
\left\{\left[\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2}\right]:
                   \sigma\in\{\pm1\}^3\right\}.
\tag{21}
$$

不同轴向射线的重叠为零，轴向与半单位射线的重叠绝对值为 $1/2$。两条半单位代表元的重叠为 $(1+\sigma\cdot\tau)/4$；不同符号三元组的 Hamming 距离为一、二或三，对应 $1/2,0,-1/2$。所以 $S_2$ 中每个不同端点对都有 $\delta\ge\sqrt3/2$。取 $1,u$，其中 $u=(1+i+j+k)/2$，达到此值；$u\notin R$ 而两种 $C\subset R$，故标签不同。这证明 (10) 在 $H=2$ 的精确值，也说明此预算的下界 $B(2)$ 尚未达到。

为证明完整极限，写 $n=n(H)$。当整数 $H\to\infty$ 时，$n\to\infty$，(20) 给出

$$
1\le\frac{H}{d_n}<\frac{d_{n+1}}{d_n}
=1+\frac{4n+2}{2n^2+1}\longrightarrow1.
\tag{22}
$$

把 (7) 乘以 $H$。下端为 $HB(H)=\sqrt{2-H^{-2}}\to\sqrt2$；上端由 (22) 为

$$
HB(d_n)=\frac{H}{d_n}\sqrt{2-d_n^{-2}}\longrightarrow\sqrt2.
\tag{23}
$$

夹逼定理于是对两种记录都证明 (11)，包含相邻见证高度之间的每个整数预算。其他预算的精确阶梯函数、两函数在这些预算是否相同，以及最优次阶渐近率，仍未由此确定。

## 十二参考表与闭均方根报告 {#ou-rational-height-rms}

使用 (21) 的全部十二条带标签参考，轴向任选符号，半单位取所显示的正标量代表元。固定 [D.6 十二参考读数](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout)中的共同标定偏置 $A_0\in\mathbb R$ 与增益 $D>0$，定义

$$
\begin{aligned}
F(q)_v&=A_0+D\kappa(q,v)\quad(v\in V),\\
\|z\|_{\rm RMS}&=\left(\frac1{12}\sum_{v\in V}z_v^2\right)^{1/2}.
\end{aligned}
\tag{24}
$$

偏置写作 $A_0$，以区别 (2) 的环 $A$。这是 Bell／$\kappa$ 比较器的归一化。D.6 的 Pauli 版本有不同的有效偏置与增益，使用该版本时须整体采用其标定。

D.6 的投影恒等式与 [D.7 的度量和误差段落](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)在此给出

$$
\begin{aligned}
d_F([q],[r])&:=\|F(q)-F(r)\|_{\rm RMS}\\
&=\frac{D}{\sqrt6}\sqrt{1-\operatorname{Re}(\bar q r)^2}
=\frac{D}{\sqrt6}\delta([q],[r]).
\end{aligned}
\tag{25}
$$

适用条件逐项相同：$q,r\in G$ 是非零有理范数一输入，原文的投影因此为 $P_q=qq^{\mathsf T}$，归一化重叠就是 (5)；十二参考、等权、共同偏置与正增益均如 (24)。原记录在全部非零有理射线上单射，限制到范数一输入后恰识别两个符号。这里用完整数值表区分算术标签，没有给每个标签指定一张代表表。

对任意环境报告 $z\in\mathbb R^{12}$ 和闭报告半径 $\varepsilon\ge0$，定义域内可行拟合为

$$
\mathcal K_H(z,\varepsilon)=
\{x\in S_H:\|F(x)-z\|_{\rm RMS}\le\varepsilon\}.
\tag{26}
$$

真实端点也须在 $S_H$ 中。**普适唯一 $C$ 标签恢复**是指：对每个真实 $x\in S_H$，以及每个满足 $\|F(x)-z\|_{\rm RMS}\le\varepsilon$ 的 $z\in\mathbb R^{12}$，全部 $y\in\mathcal K_H(z,\varepsilon)$ 都有 $\ell_C(y)=\ell_C(x)$。等价地，每个非空可行集恰有一个标签。报告允许在 $F(S_H)$ 之外，甚至在全部可行射影表的像之外。空可行集只表示没有兼容状态，不断言存在拟合或已恢复标签；在真实状态和误差约定成立时，真实状态本身使该集非空。

## 唯一标签恢复的充要条件 {#ou-rational-height-decoding}

对 $C=M,N'$，上述普适恢复成立**当且仅当**

$$
2\varepsilon<\frac{D}{\sqrt6}\Delta_C(H).
\tag{27}
$$

充分性来自环境 RMS 范数的三角不等式。若 $x,y$ 都拟合同一个报告，则

$$
\frac{D}{\sqrt6}\delta(x,y)
\le\|F(x)-z\|_{\rm RMS}+\|z-F(y)\|_{\rm RMS}
\le2\varepsilon.
\tag{28}
$$

若标签不同，就与 (5) 的最小值及 (27) 矛盾。因此全部拟合保留真实标签。

必要性使用 (5) 后已证明存在的取到 $\Delta_C(H)$ 的异标签对 $x,y\in S_H$。取实际环境中点

$$
z_*=\frac{F(x)+F(y)}2.
\tag{29}
$$

同一 RMS 范数的齐次性给出

$$
\|F(x)-z_*\|_{\rm RMS}=\|F(y)-z_*\|_{\rm RMS}
=\frac{D}{2\sqrt6}\Delta_C(H).
\tag{30}
$$

在 (27) 的边界等号处，两端都是中点报告的可行解释，且标签不同；每个更大的闭半径仍同时容纳两端。真实端点可为任一端，所以任何仅用报告的规则都无法对全部允许的真实状态与误差给出正确标签。中点本身未必是某个纯有理状态的表，任意环境报告的前提允许使用它。这证明了充要性，并把等号纳入歧义区域。

结论是兼容拟合的算术标签唯一，同标签的不同端点仍可并存。数值表也识别对跖符号，有符号端点恢复另需 D.7 的符号信息。仅限制真实高度、却允许候选超出同一域，不能使用 (27)。

定义满足 (27) 的半径的上确界为

$$
\varepsilon_C^*(H)=\frac{D}{2\sqrt6}\Delta_C(H).
\tag{31}
$$

闭球情形不包含这个临界半径本身。由 (7)，

$$
\frac{D}{2\sqrt6}B(H)\le\varepsilon_M^*(H)
\le\varepsilon_{N'}^*(H)\le
\frac{D}{2\sqrt6}B(d_{n(H)}).
\tag{32}
$$

所以 $\varepsilon<(D/(2\sqrt6))B(H)$ 对两种记录都充分；$\varepsilon\ge(D/(2\sqrt6))B(d_{n(H)})$ 则使两种记录的普适恢复都失败，因为 (14) 已给出中点歧义。两证书之间仍须使用真正的 $\Delta_C(H)$，不能以 $B(H)$ 替换 (27) 中的最小值。在 $H=d_n$ 时两证书重合。在 $H=1,2$ 时，临界半径分别恰为 $D/(2\sqrt6)$、$D/(4\sqrt2)$。由 (11) 与 (31)，两者都有锐首项

$$
\varepsilon_C^*(H)\sim\frac{D}{2\sqrt3\,H}
\qquad(C=M,N',\ H\to\infty\text{ 沿整数}).
\tag{33}
$$

这些是 (24)–(26) 报告误差模型下的确定性结论。实现表所需的制备、比较器、标定及独立谱取样仍使用 D.6 的独立预算，算术分离证明不提供该预算或抽样置信度。

## 已知原生词在精确像域上的续接 {#ou-rational-height-native}

沿用原字典及其右逆约定：

$$
\begin{aligned}
u_\sigma&=\frac{1+\sigma_1i+\sigma_2j+\sigma_3k}{2},\\
H_{\sigma,\tau}(q)&=u_\sigma q u_\tau^{-1},
\qquad \sigma,\tau\in\{\pm1\}^3.
\end{aligned}
\tag{34}
$$

二十四个有符号 Hurwitz 单位组成

$$
\mathcal H=\{\pm1,\pm i,\pm j,\pm k\}\cup
\{(\pm1\pm i\pm j\pm k)/2\}.
$$

[联合记录的原生作用 (C79.8)–(C79.10)、(C79.29)–(C79.36)](appendix-a-rational-observer-frames.md#ou-rational-frame-c79-joint-record)给出的实际有符号群为

$$
\Gamma=(\mathcal H\times\mathcal H)/\{(1,1),(-1,-1)\},
\tag{35}
$$

阶为 $288$，在两种记录上的忠实射影像均为阶 $144$ 的 $A_4\times A_4$。对已知词按时间从第一字母执行到第 $m$ 字母，累计原 Hurwitz 因子为

$$
\begin{aligned}
L&=u_{\sigma_m}\cdots u_{\sigma_1},\\
R_W&=u_{\tau_m}\cdots u_{\tau_1},\\
g(q)&=LqR_W^{-1}.
\end{aligned}
\tag{36}
$$

后来的因子在两侧都左乘累计因子。$R_W$ 与奇分母子群 $R$ 区分；$L,R_W\in\mathcal H$，空词给 $L=R_W=1$。由 $g(-q)=-g(q)$，它作用在 $G/\{\pm1\}$ 上。续接后的约定域恰为

$$
S_H^g=g(S_H)
=\{[x]\in G/\{\pm1\}:h(L^{-1}xR_W)\le H\}.
\tag{37}
$$

两向包含都由有理范数一的逆映射 $g^{-1}(x)=L^{-1}xR_W$ 给出：像点的原像满足原高度界，满足右侧高度界的点又是该原像的像。因此约束施在原坐标原像上。改变 $x$ 的代表符号只改变原像符号；独立改变 $L,R_W$ 的符号也只使原像变号，故同一射影变换的这些选择都不影响 (37)。

对 $C=M,N'$，下降后的标签映射为双射

$$
T_{g,C}:G/C\longrightarrow G/C,\qquad
qC\longmapsto(LqR_W^{-1})C.
\tag{38}
$$

因为把 $q$ 换成 $qc$、$c\in C$，输出仅在右侧多出 $R_WcR_W^{-1}\in C$，这里用了正规性；逆词给出逆映射。所以变换前标签相等当且仅当变换后相等，无须假设 $S_H$ 本身不变。

度量也精确保持。$L,R_W$ 范数为一，故

$$
\begin{aligned}
\overline{g(q)}g(r)&=R_W\bar q rR_W^{-1},\\
\operatorname{Re}(\overline{g(q)}g(r))&=\operatorname{Re}(\bar q r).
\end{aligned}
\tag{39}
$$

共轭保持实部的理由是：它与四元数共轭相容，且固定 $a+\bar a=2\operatorname{Re}a$ 这个标量。因此 $\delta(gx,gy)=\delta(x,y)$，(25) 又给出 $d_F$ 的同一等距性。字面数值表上，这是原参考标签的置换

$$
F(gq)_v=F(q)_{L^{-1}vR_W}.
\tag{40}
$$

右侧参考按射线识别。$\mathcal H$ 是群，故该射线仍在 $V=\mathcal H/\{\pm1\}$ 中；逆因子给出逆置换。于是同一坐标置换对任意环境报告也保持 RMS 范数，不限于精确表。

由 (38)–(39)，$g:S_H\to S_H^g$ 是同时保持异标签条件和距离的双射。因此在精确像域上取 (5) 的最小值仍恰为 $\Delta_C(H)$，取等对就是原最小对的像；$d_n\le H$ 时，$g(q_n),g(r_n)$ 保持同一上界证书。将 (26)–(30) 同时用于 $S_H^g$ 中的**真实状态与候选拟合**，便得到同一充要条件、边界歧义及 (31)–(33) 的半径。词已知时，(38) 的逆还可把输出标签送回输入标签。

精确像域一般不能换回 $S_H$。[D.7 的地址 $30$](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)取 $L=u,R_W=u^{-1}$，把 $1\in S_1$ 送到 $u^2=(-1+i+j+k)/2$，其真实最小分母为二。这已经显示原有限域不保持。续接结论使用 (37)，不需要外包高度估计或词增长律。

## 高度约定与读出的边界 {#ou-rational-height-limits}

(11)、(22)–(23)、(33) 都是整数坐标预算的极限。临界半径随 $H$ 增大趋于零，与[不加高度限制的 $M,N'$ 纤维稠密性](appendix-a-rational-observer-frames.md#ou-rational-frame-readout-limits)相容，故没有产生不受限的统一正噪声余量。高度界是外部约定，不给出物理高度限制或采集机制；尚未实例化的钟到事件桥仍保留其原边界。

有符号输运及[有序缝合](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#spinor-ou-twelve-reference-composition)仍需独立的符号消歧、零长度单位读数、双不变弦距、每个子区间的一致缺陷界、指数大于一及完备实载体。有限标签不能因此穿过实缝合极限，缝合所得端点也未必有理。已证 RH 与 Dirichlet GRH 保持原有算术用途及各自公理范围；(12)–(23) 的高度论证没有新增 RH 前提。

[八分球标记的有限分辨率结果](appendix-g-octant-path-clock-readouts.md#ou-octant-finite-resolution)使用一维标记分母和相反的两遍旗标，其 $H^4$ 保真度亏量属于另一高度与标签问题，不参与本页证明。这里的域也没有被断言对堆运算封闭，或扩展为未知词的像域并；没有据此导出输出增长、物理采集、完整母公理或统一问题的结论。

