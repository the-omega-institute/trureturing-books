# E.6.10 原生比较对称、球冠包含序与不变度规 {#sec-appe-cap-symmetries}

完整原生比较结构与它的全部真开球冠包含序，是否具有同一组对称？分别要求度规在这两组对称下严格不变，又会选出哪些正共形因子？答案是两组不同的群：保持三元运算及字面读数的原生群，其空间像为 $SO(4)$；全体抽象包含序自同构则恰为保持未来锥的 $O^+(1,4)$，无需预先假定连续、光滑或存在点作用。在 [E.6.1–E.6.3 的全局相容度规类](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-setting)中，原生不变性恰好允许 $h=\omega(a)^2g_0$，其中 $\omega$ 为任意光滑正函数；全包含序群不变性恰好给出 $h=L^2g_0$，其中 $L>0$ 唯一。因此，后一个要求是额外的选择假设，且仍留有一个正归一化常数。

关键在于“抽象”二字。下面先从包含关系恢复球面及其点作用，再用初等仿射几何证明所需的球面刚性。给定的序双射不预设连续性、可微性、共形性、点作用或边界延拓。移动球冠时保持其选定的开侧，是整个论证的符号约束。

## E.6.10.1 固定对象、已有依赖与精确结论 {#sec-appe-cap-symmetry-setting}

沿用 [E.6.1](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-setting) 的完整原生输入。具体地，非空结构 $(\mathcal N,[-,-,-],\kappa)$ 满足

$$
[x,x,z]=z,\qquad [x,z,z]=x,\qquad
[[x,y,z],u,v]=[x,y,[z,u,v]].
\tag{1}
$$

读数对称且非负，恰在相等点对上为一，并满足双侧迁移不变性

$$
\kappa([x,u,v],[y,u,v])=\kappa(x,y),\qquad
\kappa([u,v,x],[u,v,y])=\kappa(x,y).
\tag{2}
$$

每个有限读数 Gram 矩阵半正定，最小实内积特征维数为五；存在 $[x,y,z]\ne[z,y,x]$。读数触零：对每个 $\varepsilon>0$，存在读数小于 $\varepsilon$ 的点对。它链连通：对每个 $\varepsilon>0$，任意两点可由相邻读数大于 $1-\varepsilon$ 的有限链连接。它还读数完备：若序列对每个 $\varepsilon>0$ 都最终具有大于 $1-\varepsilon$ 的两两读数，则在同一读数意义下收敛到 $\mathcal N$ 中的一点。

[@thm-ch39-axiom-omega-complete-rank-five-isomorphism] 第 2 款及 E.6.1 在这些完整假设下给出一个表示，将整个结构双射地识别为

$$
S^3=\{x\in\mathbb H:|x|=1\},\qquad
[x,y,z]=xy^{-1}z,\qquad
\kappa(x,y)=\frac{1+x\cdot y}{2}.
\tag{3}
$$

点积是 $\mathbb H=\mathbb R^4$ 上的实欧氏点积。这里复用该重构，不重证它；读数完备性仍是必要假设，不把结论扩展到不完备的有理子群。选择表示也没有指定物理观测者或时钟。

记 $\sigma=g_{S^3(1)}$、$\delta(n,m)=\arccos(n\cdot m)$。偏序集 $\mathcal P$ 的对象为全部

$$
C(n,a)=\{x\in S^3:n\cdot x>\cos a\}
=\{x:\kappa(n,x)>\cos^2(a/2)\},\qquad 0<a<\pi.
\tag{4}
$$

序为包含，计入相等。[E.6.1–E.6.2](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-curves) 已由球冠源文件给出标签唯一性及

$$
C(n,a)\subseteq C(m,A)
\quad\Longleftrightarrow\quad
\delta(n,m)\leq A-a.
\tag{5}
$$

右端蕴含 $a\leq A$；这是利用余弦在 $[0,\pi]$ 上严格递减，将源文件的余弦判据改写所得。它适用于每个允许半径，包括大于 $\pi/2$ 的球冠。因此把 $\mathcal P$ 识别为固定标签流形

$$
M=S^3\times(0,\pi),\qquad
\bar g=-da^2+\sigma,\qquad g_0=\sin^{-2}a\,\bar g.
\tag{6}
$$

不对重标号取商；空集、整个球面以及端面 $a=0,\pi$ 均不作为对象。

[E.6.1 第 1 项及 E.6.2–E.6.3 的完整证明](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-cones) 是这里的度规依赖：整个 $M$ 上签名 $(-+++)$ 的光滑时间定向度规，其由整个流形内分段光滑曲线定义的 $J^+$ 等于 (5)，当且仅当

$$
h=\Omega^2g_0,\qquad \Omega\in C^\infty(M),\quad\Omega>0,
\tag{7}
$$

未来方向沿 $a$ 增大。正因子唯一，不要求端点性质、有界性、对称性或解析性；常曲线提供相等点对。以下称这些度规为相容度规。局部里奇平坦分类仍见 E.6.6–E.6.7，不是下面对称论证的前提。

为固定符号，在 $V=\mathbb R\times\mathbb R^4$ 上取

$$
\eta((t,v),(u,w))=-tu+v\cdot w,\qquad
H=\{X:\eta(X,X)=1\},\qquad
X(n,a)=(-\cot a,n/\sin a).
\tag{8}
$$

[E.6.4](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-curvature) 已证这是 $M\to H$ 的微分同胚，且 $X^*\eta=g_0$。对 $Y=(t,v)\in H$，其逆为

$$
n=\frac{v}{\sqrt{1+t^2}},\qquad
 a=\arccos\frac{-t}{\sqrt{1+t^2}}\in(0,\pi).
\tag{9}
$$

这里使用整个双曲面。定义

$$
\begin{aligned}
O^+(1,4)&=\{A\in GL(V):\eta(Au,Av)=\eta(u,v),\ A\mathcal K^+=\mathcal K^+\},\\
\mathcal K^+&=\{(t,v):t\geq |v|\}.
\end{aligned}
\tag{10}
$$

允许行列式的两种符号。球面点的过去光状抬升为

$$
\ell(x)=(-1,x),\qquad
\eta(X(n,a),\ell(x))=\frac{n\cdot x-\cos a}{\sin a}.
\tag{11}
$$

最后一式的正侧恰是球冠本身。

**对称与不变因子分类（`ARGUED`，下文给出完整书面论证）。** 在 (1)–(3) 及刚才精确引用的依赖下：

1. 保持三元运算及读数的全体原生自同构恰为 $T_{p,q}(x)=pxq$，$p,q\in S^3$。两对参数给出同一映射，当且仅当相差公共符号。其球冠作用为

   $$
   (n,a)\longmapsto(pnq,a).
   \tag{12}
   $$

   空间像恰为 $SO(4)$，由 $(S^3\times(S^3)^{\rm op})/\{(1,1),(-1,-1)\}$ 忠实参数化。通常的直积约定等价地写成 $(p,r):x\mapsto pxr^{-1}$，仍只除去对角公共符号。
2. 每个任意抽象序自同构 $F:\mathcal P\to\mathcal P$ 唯一写成

   $$
   F=F_A:=X^{-1}\circ A\circ X,\qquad A\in O^+(1,4).
   \tag{13}
   $$

   反过来每个这样的 $A$ 都给出序自同构。其点作用由序恢复，而非预设：

   $$
   \begin{aligned}
   \alpha_A(x)&=-(A\ell(x))_0>0,\\
   f_A(x)&=\frac{(A\ell(x))_{\rm spatial}}{\alpha_A(x)},\qquad
   f_A(C(n,a))=C_{AX(n,a)}.
   \end{aligned}
   \tag{14}
   $$

   作用忠实，不取射影符号商。序群恰有两个连通分支，由 $\det A=\pm1$ 区分，每个元素都保持规定的未来方向。原生子群恰由 $\operatorname{diag}(1,Q)$、$Q\in SO(4)$ 组成。
3. 对任意相容度规 (7)，在**全部**原生自同构下严格拉回不变，当且仅当

   $$
   h=\omega(a)^2g_0,\qquad
   \omega\in C^\infty((0,\pi),(0,\infty)).
   \tag{15}
   $$

   在**全部**抽象序自同构下严格拉回不变，当且仅当

   $$
   h=L^2g_0,\qquad L\in(0,\infty).
   \tag{16}
   $$

   (15) 的正函数与 (16) 的正常数，作为标签流形上的度规参数均唯一。全部逆命题在整个 $M$ 上成立并保持未来方向，不作位似识别。

证明依次建立原生子集作用、由序检测正余量包含、恢复点映射、初等球面刚性及其洛伦兹实现、全局符号与分支，最后用轨道分类全部不变正因子。E.6.10.8 解释额外选择假设及其物理范围。

## E.6.10.2 完整原生作用 {#sec-appe-cap-native-action}

[§39.1.2 的“流形、维数与可微性”段](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2) 已给出双侧分类与公共符号唯一性。把其中 `preserves_iff_exists_mul_mul` 用于四元数模型自身，取 $u$ 为恒等表示、$v$ 为原生自映射；两个保持条件正是 (3) 的三元运算及字面读数保持，故得到 $v(x)=pxq$。逆向保持也可直接看出：左右乘为正交映射，故保持读数，且

$$
(pxq)(pyq)^{-1}(pzq)=p(xy^{-1}z)q.
\tag{17}
$$

逆映射为 $T_{p^{-1},q^{-1}}$。公共符号唯一性沿用同段的 `mul_mul_eq_mul_mul_iff`，其定义域在此为整个单位四元数球面；无需另行重证双侧分类，也没有将它缩成某个选定门集。

复合规律为

$$
T_{p,q}\circ T_{r,s}=T_{pr,sq}.
\tag{18}
$$

所以第二参数取反向乘法；改写 $q=r^{-1}$ 即得通常的直积约定。公共符号识别的是*参数*，并不识别原生点 $x$ 与 $-x$。事实上 $\kappa(x,-y)=1-\kappa(x,y)$，独立改变点符号会改变原生数据。

下面补足空间像恰为 $SO(4)$ 的线性论证。$T_{p,q}$ 的实线性延拓保范数，故为正交映射。其行列式为 $+1$：它随 $(p,q)\in S^3\times S^3$ 连续变化，参数空间道路连通，而恒等参数对的行列式为一。反过来，给定 $Q\in SO(4)$，令 $u=Q(1)$、$S=L_{u^{-1}}Q$。则 $S$ 固定 $1$，正交且行列式为一，在 $\operatorname{Im}\mathbb H$ 上限制为 $SO(3)$ 元素。

每个这样的三维旋转均为四元数共轭。具体地，奇数维实正交矩阵若行列式为一，就有特征值一：非实特征值成共轭对、乘积为一，余下实特征值为 $\pm1$，其乘积为一。取单位固定虚向量 $v$，其定向垂直平面上的作用为某个角 $\theta$ 的旋转。令 $r=\cos(\theta/2)+v\sin(\theta/2)$，四元数乘法对虚向量 $w$ 给出

$$
rwr^{-1}=\cos\theta\,w+(1-\cos\theta)(v\cdot w)v+
\sin\theta\,(v\times w).
\tag{19}
$$

取 $\theta$ 的符号匹配该平面旋转，便实现了 $S$，连同它固定的实坐标。因此 $Q(x)=urxr^{-1}$ 是双侧映射，证明空间像恰为 $SO(4)$。

$Q$ 保持点积，故 (4) 给出对每个允许半径都有 $Q(C(n,a))=C(Qn,a)$。在双曲面坐标中正是 $X\mapsto\operatorname{diag}(1,Q)X$。原生自同构固定半径，并在每个空间切片上可迁：取 $p=mn^{-1},q=1$ 即把任意中心 $n$ 送到 $m$。

必须区分 [§38.18 的 64 门编码](ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)与这个完整群。由任意 64 个固定原生自同构生成的子群，只含这些门及其逆的有限字，故可数；$SO(4)$ 不可数，单在一个固定平面内的旋转圆周就已不可数。因此有限门生成群作为精确群严格较小。稠密性，或稠密子群下光滑不变函数与全群下相同，需要另有前提；这里不判定具体门的闭包，也不用一份门表代替完整群。

## E.6.10.3 只由序检测正余量包含 {#sec-appe-cap-order-margin}

对可比的 $p=(n,a)\leq q=(m,A)$，记序区间为 $[p,q]_{\mathcal P}=\{r:p\leq r\leq q\}$。它是链，当且仅当

$$
\delta(n,m)=A-a.
\tag{20}
$$

这包括 $p=q$。先设 (20) 成立。若 $r=(z,b)$ 属于区间，由 (5) 及三角不等式，

$$
\delta(n,m)\leq\delta(n,z)+\delta(z,m)
\leq(b-a)+(A-b)=\delta(n,m).
\tag{21}
$$

各不等式都取等。由于 $A-a<\pi$，当 $n\ne m$ 时，两中心间的最短球面弧唯一；等号把 $z$ 放在该弧距 $n$ 为 $b-a$ 的位置。若 $n=m$，(20) 给出 $a=A$，区间只有一个元素。

等号结论也可直接验证，不假设任何序映射性质。设 $\alpha=\delta(n,z)>0$、$\beta=\delta(z,m)>0$，且 $\alpha+\beta=\delta(n,m)<\pi$。写成 $n=\cos\alpha\,z+\sin\alpha\,u$、$m=\cos\beta\,z+\sin\beta\,w$，其中 $u,w$ 为垂直于 $z$ 的单位向量。点积等于 $\cos(\alpha+\beta)$ 强制 $u\cdot w=-1$，故 $w=-u$，三点按顺序位于同一条较短大圆弧上。若 $\alpha$ 或 $\beta$ 为零，则为端点。弧上参数 $b_1\leq b_2$ 的点距为 $b_2-b_1$，由 (5) 可比，故区间为链。

反之设 $d:=\delta(n,m)<A-a$。令 $b=(a+A)/2$，取两中心较短弧的中点 $z$；$d=0$ 时取 $z=n$。两端到它的距离均为 $d/2<(A-a)/2$。距离连续性允许选取两个不同的邻近中心 $z_1,z_2$，仍满足两个严格不等式。因此 $(z_1,b),(z_2,b)\in[p,q]_{\mathcal P}$，但它们半径相等、中心不同，由 (5) 不可比。区间不是链，证明了 (20)。

据此只用序定义

$$
p\ll q\quad\Longleftrightarrow\quad
p\leq q\ \text{且}\ [p,q]_{\mathcal P}\text{不是链}.
$$

刚才的论证给出

$$
(n,a)\ll(m,A)\quad\Longleftrightarrow\quad
\delta(n,m)+a<A.
\tag{22}
$$

任意抽象序自同构及其逆都保持 $\ll$。还得到

$$
p\ll q\quad\Longrightarrow\quad\overline{C_p}\subset C_q.
\tag{23}
$$

因为 $\overline{C(n,a)}=\{x:\delta(n,x)\leq a\}$ 中每点到 $m$ 的距离至多为 $\delta(m,n)+a<A$。这一推导对大、小球冠同样有效。

## E.6.10.4 从任意序双射恢复球面 {#sec-appe-cap-point-reconstruction}

设 $F$ 是任意保持并反映包含的双射，尚未假设其任何拓扑性质。对每个 $x\in S^3$，取固定递减序列

$$
B_k(x)=C(x,1/(k+1)),\qquad k=1,2,\ldots.
\tag{24}
$$

它在 $\mathcal P$ 中没有下界，因为下界将是包含在 $\bigcap_k B_k(x)=\{x\}$ 内的非空开球冠。

写 $F(B_k(x))=C(n_k,a_k)$。由嵌套性及 (5)，对 $j\geq k$，

$$
a_j\leq a_k,\qquad\delta(n_j,n_k)\leq a_k-a_j.
\tag{25}
$$

令 $r=\lim a_k\geq0$。中心列为 Cauchy 列，在紧球面上收敛到某个 $y$；在 (25) 中取极限，得

$$
\delta(y,n_k)\leq a_k-r.
\tag{26}
$$

若 $r>0$，合法球冠 $C(y,r/2)$ 将包含在每个像球冠内，因为 $\delta(y,n_k)+r/2\leq a_k-r/2<a_k$。它构成下界，违背 $F$ 对 (24) 无下界性质的保持。因此 $r=0$。定义 $f(x)=y$。

关键的内点归属蕴含为

$$
x\in C\quad\Longrightarrow\quad f(x)\in F(C)
\qquad(C\in\mathcal P).
\tag{27}
$$

确实，若 $C=C(n,a)$ 含 $x$，取 $0<r_x<a-\delta(n,x)$ 并令 $D=C(x,r_x)$。由 (22)，$D\ll C$，且充分大的 $k$ 满足 $B_k(x)\subset D$。像中心 $n_k$ 属于 $F(D)$，故其极限 $f(x)$ 属于 $\overline{F(D)}$。由于 $F(D)\ll F(C)$，(23) 将这个闭包包含在 $F(C)$ 内，得证 (27)。这给出开球冠的内点归属，而非仅属于闭球冠。

对 $F^{-1}$ 重复构造，得到 $g:S^3\to S^3$，满足

$$
y\in D\quad\Longrightarrow\quad g(y)\in F^{-1}(D).
\tag{28}
$$

对每个含 $x$ 的球冠 $C$，先用 (27) 再用 (28)，得到 $g(f(x))\in C$。球冠构成邻域基，所有含 $x$ 的球冠之交为 $\{x\}$，故 $g(f(x))=x$。交换 $F,F^{-1}$ 得 $f(g(y))=y$。二者确为双侧逆。

于是 (27)–(28) 给出集合等式

$$
f(C)=F(C)\quad\text{对每个球冠 }C.
\tag{29}
$$

正向包含来自 (27)；若 $y\in F(C)$，则 (28) 给出 $g(y)\in C$，所以 $y=f(g(y))\in f(C)$，得到反向包含。两逆映射都满足这个等式，而球冠为拓扑基，因此 $f$ 为同胚。它由 (29) 唯一确定：包含一点的球冠能把它与任何另一点区分。因此任何其他收缩邻域基构造，只要满足 (29)，都给出同一个 $f$。

同胚保持边界。由 (29)，$f$ 及其逆都把每个圆二球面送到圆二球面，因为每个这样的球面都是某个 $0<a<\pi$ 球冠的边界。至此完成不预设正则性的归约。中心收敛来自 (25)，而非来自原序映射的连续性。

## E.6.10.5 点映射的初等刚性及洛伦兹实现 {#sec-appe-cap-sphere-rigidity}

设 $f:S^3\to S^3$ 为双向保持圆二球面的同胚。固定一个立体投影点 $\infty$，后复合一个 $Q\in SO(4)$，把 $f(\infty)$ 送到 $\infty$；将两个单位向量各扩充为同定向正交基即可构造此旋转。在补集使用立体投影坐标，得到同胚

$$
\Phi:\mathbb R^3\longrightarrow\mathbb R^3,
\tag{30}
$$

它在单点紧化中固定被略去的点。

在这些坐标中，经过 $\infty$ 的圆二球面恰为仿射平面连同 $\infty$，其余为欧氏球面。例如取

$$
x(z)=\left(\frac{2z}{1+|z|^2},\frac{|z|^2-1}{1+|z|^2}\right)\in S^3.
\tag{31}
$$

代入 $n\cdot x=c$、$|c|<1$，得到

$$
(n_4-c)|z|^2+2n_{1:3}\cdot z-(n_4+c)=0.
\tag{32}
$$

球面经过 $\infty=(0,0,0,1)$ 时 $n_4=c$，这是真仿射平面；否则为欧氏球面。逆向也满足真球面条件：对平面 $d\cdot z=e$、$d\ne0$，取未归一化的 $n=(d,e)$、$c=e$，则 $|n|^2-c^2=|d|^2>0$。对球面 $|z-z_0|^2=\rho^2$、$\rho>0$，取

$$
n=\left(-z_0,\frac{1-|z_0|^2+\rho^2}{2}\right),\qquad
c=\frac{-1-|z_0|^2+\rho^2}{2}.
$$

(32) 正是其定义式，且 $|n|^2-c^2=\rho^2>0$。两种情形都将 $n,c$ 除以 $|n|$，即得单位 $n$ 及 $|c|<1$，所以是允许球冠的边界。因此 $\Phi$ 及其逆双向保持平面和欧氏球面。

直线是两个不同相交仿射平面的交。双射保持子集的交，故 $\Phi$ 把直线映到整条直线。它保持平面平行性，因为不同平面平行当且仅当不相交；也保持直线平行性，因为共面性保持，而不同共面直线平行当且仅当不相交。

下面直接证明 $\Phi$ 仿射。先减去 $\Phi(0)$。三个坐标单位向量的像线性无关：线、面的双向保持分别保证 $0,e_1,e_2$ 的不共线性及 $0,e_1,e_2,e_3$ 的不共面性。再后复合把这三个像向量送到 $e_1,e_2,e_3$ 的可逆线性映射，记归一化映射为 $G$。它固定 $0,e_1,e_2,e_3$，保持平面、直线及平行性，并连续。

每个坐标平面都集合不变，平行于它的平面仍映成平行平面。平面 $z_i=c$ 与第 $i$ 轴交于 $ce_i$，故

$$
\begin{aligned}
G(z_1,z_2,z_3)&=(\phi_1(z_1),\phi_2(z_2),\phi_3(z_3)),\\
\phi_i(0)&=0,\qquad\phi_i(1)=1,
\end{aligned}
\tag{33}
$$

其中各 $\phi_i$ 连续。对角线 $(t,t,0)$ 映成过 $0$ 及 $G(1,1,0)=(1,1,0)$ 的直线，所以 $\phi_1(t)=\phi_2(t)$；用 $(t,0,t)$ 同样得到与 $\phi_3$ 相等，记共同函数为 $\phi$。直线 $(t,t+c,0)$ 平行于第一条对角线，其像经过 $(0,\phi(c),0)$。由 (33)，

$$
\phi(t+c)=\phi(t)+\phi(c)\qquad(t,c\in\mathbb R).
\tag{34}
$$

再用 $\phi(1)=1$，得 $\phi(q)=q$ 对全部有理数成立；连续性给出对全部实数 $\phi(t)=t$。撤回归一化，便得 $\Phi(z)=b+Bz$，其中 $B$ 可逆。这一步不依赖另引的共线变换定理。

该仿射映射把单位球面送到欧氏球面，并且像关于 $b$ 中心对称。它的中心必为 $b$，否则关于 $b$ 的反射会使同一个正半径球面具有两个不同中心，不可能。因此单位向量上 $|Bu|$ 是同一个正常数 $\lambda$。由齐次性及极化得 $B^TB=\lambda^2I$，于是

$$
\Phi(z)=b+\lambda Rz,\qquad b\in\mathbb R^3,\quad\lambda>0,\quad R\in O(3).
\tag{35}
$$

现在按 (10)–(11) 的确切符号把这些映射实现为洛伦兹作用，同时得到光滑性。在 $(t,z,w)\in\mathbb R\times\mathbb R^3\times\mathbb R$ 中令 $u=-t-w$、$v=-t+w$，则 $\eta=|z|^2-uv$。过去光状向量

$$
q(z)=\left(-\frac{1+|z|^2}{2},z,\frac{|z|^2-1}{2}\right)
\tag{36}
$$

具有 $(u,z,v)=(1,z,|z|^2)$，是 $\ell(x(z))$ 的正倍数。被略去点的抬升为 $(-1,0,1)$，即 $u=0,z=0,v=2$。以下可逆实线性映射保持 $|z|^2-uv$：

$$
\begin{array}{ll}
\text{旋转：}&u'=u,\quad z'=Rz,\quad v'=v,\qquad R\in O(3),\\[2pt]
\text{平移：}&u'=u,\quad z'=z+bu,\quad v'=v+2b\cdot z+|b|^2u,\\[2pt]
\text{伸缩：}&u'=u/\lambda,\quad z'=z,\quad v'=\lambda v,\qquad\lambda>0.
\end{array}
\tag{37}
$$

逆分别取 $R^{-1},-b,1/\lambda$。直接代入验证二次型保持，极化后即保持 $\eta$。旋转固定时间坐标。平移可用 $sb$、$0\leq s\leq1$ 连到恒等；伸缩可用 $\lambda^s$ 连到恒等。沿这种洛伦兹路径，类时向量不可能从未来分支进入过去分支，因为洛伦兹平方为负时其时间分量不能为零。因此这些映射都保持未来类时锥，由闭包也保持未来因果锥，均属 $O^+(1,4)$。

在 (36) 的过去光射线上，三类映射分别诱导 $z\mapsto Rz$、$z\mapsto z+b$、$z\mapsto\lambda z$；最后一式因为把 $u'=1/\lambda$ 归一回一时，$z'$ 同乘 $\lambda$。它们都固定被略去的光射线。圆球面旋转则由 $\operatorname{diag}(1,Q)\in O^+(1,4)$ 诱导。复合这些映射实现 (35)，再撤回最初的圆球面旋转，得到原 $f$ 正是某个 $A\in O^+(1,4)$ 的 (14)。该构造包含 $R$ 反定向的情形。

诱导矩阵 $A$ 唯一。若两个洛伦兹映射诱导同一球面映射，其商 $T\in O^+(1,4)$ 固定每条过去光射线，故 $T\ell(x)=s(x)\ell(x)$、$s(x)>0$。对任意不同球面点，

$$
\eta(\ell(x),\ell(y))=-1+x\cdot y<0.
$$

内积保持给出 $s(x)s(y)=1$。取三个不同点，利用正性便得每点 $s(x)=1$。这些 $\ell(x)$ 张成 $V$：$x,-x$ 对应抬升的和给出时间轴，差给出每根空间轴。因此 $T=I$。

## E.6.10.6 全部球冠作用、全局符号与连通分支 {#sec-appe-cap-lorentz-action}

对 $A\in O^+(1,4)$，每个 $A\ell(x)$ 都是非零过去光状向量，故 (14) 中 $\alpha_A(x)>0$、$f_A(x)\in S^3$。$A^{-1}$ 的同一构造给出逆。对 $X\in H$，(11) 及洛伦兹不变性给出

$$
\begin{aligned}
\eta(AX,\ell(f_A(x)))
&=\alpha_A(x)^{-1}\eta(AX,A\ell(x))\\
&=\alpha_A(x)^{-1}\eta(X,\ell(x)).
\end{aligned}
\tag{38}
$$

乘子为正，故保持的是**选定的开球冠侧**，即 $f_A(C_X)=C_{AX}$。(9) 保证 $AX$ 在整个 $H$ 上总给出一个合法中心及严格位于 $0,\pi$ 间的半径，不受坐标片边界或半球限制。

所以每个 $F_A$ 都保持并反映包含。反过来，E.6.10.4 为任意抽象序自同构 $F$ 恢复满足 (29) 的唯一球面同胚，E.6.10.5 为它给出唯一矩阵 $A$。由 (38)，对每个球冠都有 $F(C_X)=C_{AX}$，标签唯一性便给出 (13)。全体任意序自同构及双向结论由此得证。

球冠标签上的作用忠实：两个球冠作用若相同，唯一恢复的球面映射就相同，再由上节末的唯一性知矩阵相同。特别地，不识别 $A$ 与 $-A$；若 $A\in O^+(1,4)$，则 $-A$ 不在其中。双曲面上有

$$
-X(n,a)=X(-n,\pi-a),\qquad
C_{-X}=S^3\setminus\overline{C_X}.
\tag{39}
$$

这个运算反转序。时间反射 $\operatorname{diag}(-1,I_4)$ 在标签上为 $(n,a)\mapsto(n,\pi-a)$，由 (5) 也反转序。每个反时间的洛伦兹映射都是此反射与保持未来者的复合，因而在 $H$ 上为序反自同构，不是额外的序自同构。

未来方向在微分与曲线意义下也保持。由 (8)，$g_0$ 的未来因果切向量对应环境中的未来因果切向量，因为 $dt/da=\csc^2a>0$；$A$ 保持该分支。也可用球冠源文件的等价式：$p\leq q$ 当且仅当 $X(q)-X(p)\in\mathcal K^+$，而 $A$ 保持此条件。曲线定义的序仍是 E.6.2–E.6.3 的整个流形因果序，未被环境差向量定义替代。

群恰有两个连通分支。记 $e_0=(1,0)$。若 $A\in O^+(1,4)$，则 $Ae_0=(t,v)$，其中 $t\geq1$、$t^2-|v|^2=1$。在时间与空间方向 $v/|v|$ 所张的平面上，取快度 $s$ 满足 $\cosh s=t$、$\sinh s=|v|$ 的 boost，把 $e_0$ 送到 $Ae_0$；$v=0$ 时取恒等。该二维矩阵为

$$
\begin{pmatrix}\cosh s&\sinh s\\ \sinh s&\cosh s\end{pmatrix},
\tag{40}
$$

其余正交方向固定。移去该 boost 后，余下 $\operatorname{diag}(1,Q)$、$Q\in O(4)$。Boost 沿快度可连到恒等。$SO(4)$ 已由 E.6.10.2 中连续满射的双侧参数化证明道路连通；$O(4)$ 的负行列式部分为固定反射乘 $SO(4)$，也道路连通。因此同一行列式符号的任意两个洛伦兹映射可连，而沿连续路径行列式符号不能改变，恰有两个分支。这采用矩阵群拓扑；输入的序双射无需事先具有拓扑，(13) 已给出光滑映射。

还可记录被排除端面的极限，它们是结论而非前提。$a\downarrow0$ 时 $aX(n,a)\to\ell(n)$，故 $AX(n,a)$ 的标签满足

$$
a'\to0,\qquad n'\to f_A(n).
\tag{41}
$$

$a\uparrow\pi$ 时 $(\pi-a)X(n,a)\to-\ell(-n)$，所以

$$
a'\to\pi,\qquad n'\to-f_A(-n).
\tag{42}
$$

由 (9) 及极限非零光状向量严格的过去、未来符号，便得两式。这不把端面加入球冠对象，也不要求度规在端面延拓。

## E.6.10.7 任意相容正因子的严格不变性 {#sec-appe-cap-invariant-factors}

由于 $X^*\eta=g_0$，完整球冠序群中的每个 $F_A$ 都是参考度规的严格等距映射：

$$
F_A^*g_0=g_0.
\tag{43}
$$

因此对 (7) 中的任意正因子，

$$
F_A^*h=(\Omega\circ F_A)^2g_0.
\tag{44}
$$

先用 $g_0$ 非退化，再用 $\Omega>0$，得到

$$
F_A^*h=h\quad\Longleftrightarrow\quad\Omega\circ F_A=\Omega.
\tag{45}
$$

这里要求张量相等，不是只保持共形结构或使度规族 (7) 协变。

原生作用 (12) 固定 $a$，并在每个 $a$ 的中心上可迁。因此对全部原生映射满足 (45)，强制 $\Omega(n,a)$ 与 $n$ 无关。固定 $n_*$，令 $\omega(a)=\Omega(n_*,a)$；沿光滑截面 $a\mapsto(n_*,a)$ 限制，证明 $\omega$ 在 $(0,\pi)$ 上光滑且为正。这对每个允许因子证明 (15) 的必要性。反过来，任意这样的 $\omega$ 都被全部 (12) 固定，由 (44) 得严格拉回不变。它在整个 $M$ 的每个点对上相容，因为正因子保持全部未来因果切向量及其连接曲线，适用 E.6.3 的逆命题。

完整球冠序群则需要完整轨道。其恒等分支已经在 $H$ 上可迁：给定 $(t,v)\in H$，取 $Q\in SO(4)$ 把 $e_1$ 送到 $v/\sqrt{1+t^2}$；取 (40) 的 boost，使 $\sinh s=t$、$\cosh s=\sqrt{1+t^2}$，再接此空间旋转，即把 $(0,e_1)$ 送到 $(t,v)$。负 $t$ 使用负快度 $s$，仍保持未来锥。这两步都在行列式一的保持未来分支中，故到达每个球冠标签。于是对全部序自同构满足 (45)，强制 $\Omega$ 为一个正常数 $L$。反之常因子在 $O^+(1,4)$ 的两个分支下都满足 (44)，全局证明了 (16)。

正参数唯一，不隐藏符号或标度识别。由 (7)，每个 $(n,a)$ 都满足

$$
\Omega(n,a)^2=-\sin^2a\,h_{(n,a)}(\partial_a,\partial_a).
\tag{46}
$$

相容度规使右端为正，取正平方根便恢复 $\Omega$，随后恢复相应的 $\omega$ 或 $L$。特别地，$L,L'>0$ 且 $L^2g_0=L'^2g_0$ 蕴含 $L=L'$；不同正倍数给出标签流形上不同的张量。负乘子会改变指定签名，而允许带符号平方根只会引入这里已排除的冗余参数。

$\omega$ 的定义域恰为开区间 $(0,\pi)$。它可在端点趋零、趋无穷或没有极限，只要求每个内点处光滑且严格为正。这些行为不在整个 $M$ 的因果序或原生不变性证明中产生额外例外。对全部包含序自同构不变的族，其 $L>0$ 为有限常数，乘积坐标系数仍含 (6) 的 $\sin^{-2}a$，无需向任一排除端面延拓。两族均未加入完备性或端点正则性选择。

## E.6.10.8 额外假设、分离见证与剩余归一化 {#sec-appe-cap-selection-boundary}

两群的差异可直接在字面原语上检查。四元数共轭 $\iota(x)=\bar x$ 是 $\mathbb R^4$ 的空间反射，保持 $\kappa$，并把每个球冠送到 $C(\iota(n),a)$，故给出序自同构。但它不保持三元运算：取 $x=i,y=1,z=j$，则

$$
\overline{[i,1,j]}=-k,\qquad
[\bar i,\bar1,\bar j]=(-i)(-j)=k.
\tag{47}
$$

所以即使不考虑 boost，空间序群也已有原生群没有的负行列式分支。

$(t,v_1)$ 平面中快度 $s$ 的 boost 作用在 $\ell(x)$ 上，其归一化因子为 $\alpha=\cosh s-\sinh s\,x_1>0$。记 $c=\cosh s$、$b=\sinh s$，其点作用为

$$
f_s(x)_1=\frac{cx_1-b}{c-bx_1},\qquad
f_s(x)_j=\frac{x_j}{c-bx_1}\quad(j=2,3,4).
\tag{48}
$$

它固定 $e_1$，把 $e_2$ 送到 $(-\tanh s,\operatorname{sech}s,0,0)$，所以

$$
\kappa(e_1,e_2)=\tfrac12,\qquad
\kappa(f_s(e_1),f_s(e_2))=\tfrac12(1-\tanh s).
\tag{49}
$$

$s\ne0$ 时二者不同。在球冠 $(e_1,\pi/2)$ 处，双曲面点 $(0,e_1)$ 变为 $(\sinh s,\cosh s\,e_1)$，其半径为

$$
a'=\arccos(-\tanh s).
\tag{50}
$$

$s>0$ 时它大于 $\pi/2$。这是改变点上数值读数、也改变半径切片的全局真球冠序对称；该符号同时检验了大球冠部分。

(4) 用读数及其可取阈值构造球冠，但裸包含序没有把恢复球面上的数值读数或半径切片作为额外的标记关系保留，也没有把三元运算作为额外关系保留。(47)–(50) 连同 (12)–(14) 精确说明群扩大的含义：它们直接反驳“每个裸序自同构都保持这些原生数据”。这里既不识别独立的原生点符号，也不把读数换成 Hopf 射线核。

仅有相容性允许整个 (7)。要求所选度规在完整原生群下不变，是得到 (15) 的选择要求；进一步要求它在裸球冠序的全部自同构下不变，是得到 (16) 的更强选择要求。强弱确实严格。例如

$$
h=(2+\cos a)^2g_0
\tag{51}
$$

在整个域上光滑、为正、全局相容且原生不变；在 (50) 的点，其因子由 $2$ 变为 $2-\tanh s$，由 (44) 可知不保持该 boost 下的严格不变性。这个见证验证额外要求不可省，不替代对全部因子的必要性证明。

更强要求留下的 $L$ 是数学归一化。[E.6.4 的曲率约定与推导](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-curvature)给出 $g_0$ 的截面曲率 $+1$、$\operatorname{Ric}[g_0]=3g_0$。常数伸缩不改变联络及协变里奇张量，截面曲率则除以标度平方，因此对 (16)，

$$
K_h=L^{-2},\qquad\operatorname{Ric}[h]=3g_0=(3/L^2)h.
\tag{52}
$$

这是参考度规的恒等式。把 $L$ 解释为物理长度需要物理单位换算；把 $3/L^2$ 解释为物理宇宙学常数，还需要物理事件与度规的识别及场方程。这些都不由裸序、原生自同构不变性或给定算术/RH 输入推出。

结论针对保持比较的双射迁移及额外的序对称要求。条件化、读出／重置、自适应算术程序等制备协议未必保持 (1)–(3)，所以这里没有对全部原生协议或引力给出普遍不可能性结论。已证 RH 在此沿用为算术输入，没有用于选择物理事件、共形因子、单位、动力学、$G_N$ 或 $\Lambda$。[事件、场与耦合假设](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-axiom-omega-field-hypotheses-and-limits)及 E.6.8 的时钟和采集边界继续保持 `MODEL/OPEN`，账目仍为 **4/4 模型内见证、0/4 第一性原理推导**。

## E.6.10.9 依据范围 {#sec-appe-cap-symmetry-evidence}

原生双侧分类及公共符号唯一性复用 [§39.1.2](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2)；完整相容度规分类复用 [E.6.1–E.6.3](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-setting)，双曲面微分同胚、诱导度规与曲率复用 [E.6.4](appendix-e-s06-spacetime-gauge-and-thermodynamics.md#sec-appe-cap-curvature)。这里明确给出这些结果的适用假设及所用结论，原处保留各自的完整论证和证据级别。

双侧分类的固定历史数学源为 [QuaternionModelAutomorphism.lean](https://github.com/the-omega-institute/trureturing/blob/b1edf4b472e1324ae84a6850ab7d0a0a1d35a9c9/D5/S3/Quantum/AURICOmega/QuaternionModelAutomorphism.lean)，其中 `preserves_iff_exists_mul_mul` 给出同时保持迁移及读数的双向结论，`mul_mul_eq_mul_mul_iff` 给出整个模型上的公共符号唯一性。[CapCausalOrder.lean](https://github.com/the-omega-institute/trureturing/blob/b1edf4b472e1324ae84a6850ab7d0a0a1d35a9c9/D5/S3/Quantum/AURICOmega/CapCausalOrder.lean) 的 `mem_cap`、`cap_subset_iff` 及公开的 `cap_causal_order` 支持全部真半径的字面球冠、包含判据、标签唯一性、双曲面双射与环境未来因果点差判据。曲线定义的全局序及光滑度规分类由 E.6.2–E.6.3 负责，未归入这条形式声明。历史源链接不等于当前锁文件下的新内核重放。

E.6.10.3–E.6.10.7 的新依赖均在本页证明，包括任意抽象序映射的点恢复与正则性、球面刚性、完整洛伦兹作用及所有不变正因子的必要性与逆向。没有借用未经核对的外部因果正则性或球面刚性定理；也不对经典球面／de Sitter 几何作优先权声明。整个增补为 `ARGUED` 手工书面论证，不新增内核验证、数值证书或物理选择定律。
