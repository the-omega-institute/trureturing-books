# 轴向校准误差下的霍普夫分辨率

[独立校准误差与共享轴向漂移](appendix-a-native-frame-return-tests.md#frame-ou-native-independent-and-shared-calibration)

## 无向霍普夫读数的口径阈值 {#ou-unoriented-hopf-half-turn-stabilizer}

读数协议见 [无向霍普夫读数的口径阈值](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-unoriented-hopf-layer).

`ARGUED` 固定两根不平行的单位虚轴 $n,m$，并设终点旋子位于已知极角层 $q=\cos c+u\sin c$，其中 $0<c<\pi/2$、$\lVert u\rVert=1$。仪器分别报告 $qn\bar q$ 与 $qm\bar q$ 所张成的无向直线，保留两根轴的标签。这一读出在整个极角层上单射，当且仅当 $c<\pi/4$。

若 $q,r$ 的报告相同，则 $\bar q r$ 的共轭旋转保持两条输入直线。非恒等且转角不为 $\pi$ 的空间旋转只有一条实不变直线，因此不同终点只能相差半转。半转保持其轴上的向量，并反转垂直平面内的向量。若 $n,m$ 不正交，半转轴只能沿 $n\times m$。若两轴正交，半转轴可沿 $n$、$m$ 或 $n\times m$。恒等旋转的两种旋子提升为 $\pm1$，而固定的正实部排除了 $r=-q$。

对于任一允许的单位半转轴 $w$，有 $r=\pm qw$。由 $\operatorname{Re}(qw)=-\sin c\,(u\cdot w)$，可选出同层的 $r$ 当且仅当 $|u\cdot w|=\cot c$。当 $c<\pi/4$ 时该式无解。等号处取 $u=w$，而 $c>\pi/4$ 时可在满足该式的锥面上取 $u$。两种情形都给出不同的同层终点和相同的报告。对于满足 $\cos c=\cos^2 a$ 的两段等长正交弧，首次出现歧义的单段角长为 $a=\arccos(2^{-1/4})$。

第三根带标签的无向轴可以消除所有这些歧义。例如，取 $n=(1,0,0)$、$m=(1,1,0)/\sqrt2$，再取第三轴 $(1,1,1)/\sqrt3$。绕前两轴的共同法线半转会把第三轴送到另一条直线。若三根轴彼此正交，绕任一坐标轴的半转仍会保留全部三条直线。[无向轴读数的半转分类与口径推导](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7285708663)

## 小轴向校准误差下的原生探针精确分辨率 {#ou-native-cayley-balance-sensitivity}

`ARGUED` 两个名义旋转分别为恒等旋转和绕 $i$ 轴的半转。保持球半径 $r_1=\alpha-t$ 和 $r_2=\pi-\alpha-t$，让第二个球心沿轴在带符号的区间 $[-\varepsilon,\varepsilon]$ 内移动。使用原生横向探针 $j,k$。在同钟 S 弧比较中，对数半径误差 $|\log R|\le\eta$ 给出 $\varepsilon=\pi\tanh\eta$。对 ζ 函数非平凡零点，[冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis) 给出 $R=1$，从而标定名义半转。[校准与扩大球下界](https://github.com/the-omega-institute/trureturing-books/pull/4940)

令 $B=\cos(r_2/2)$、$h=\sin r_1$、$K=\cos r_1$、$\kappa=1+1/\sqrt2$、$u=\varepsilon/2$。以 $a_+(b)$ 记 $2ba-h=(1-b^2-a^2)/\sqrt2$ 的正根，定义

$$
\mathcal B(b)=\frac{K+2b^2-1+\kappa[1-b^2-a_+(b)^2]}{\sqrt2}.
$$

对每个满足 $t_0>t_*$ 的名义点 $(\alpha,t)=(\pi/4,t_0)$，在允许参数的某个邻域内，对于充分小的非负 $\varepsilon$，所有实验室标架上的最优精确盒距为 $\mathcal B(b_\varepsilon)$。其中 $b_\varepsilon$ 是方程在 $B$ 附近的根

$$
b_\varepsilon\cos u+a_+(b_\varepsilon)\sin u=B.
$$

取绕 $i$ 轴方位角为 $\pi/4$ 的标架可达到最优值。此时第一旋子为轴向提升，第二旋子取平衡根。在球边界上可写 $a=B\sin u+a'\cos u$ 和 $b=B\cos u-a'\sin u$。靠近名义 $a_+$ 的正根满足

$$
(1/\sqrt2-\sin(2u))(a')^2+2B\cos(2u)a'
+B^2\sin(2u)-h-(1-B^2)/\sqrt2=0.
$$

### 真实球并集及其边界极小点 {#ou-native-cayley-balance-union}

在名义正号平衡见证附近，提升的实部与轴向分量满足 $b>a>0$。偏移 $2s$ 的中心的单位提升为 $-\sin s+i\cos s$。当 $u$ 充分小时，在 $|s|\le u$ 上与该提升的内积绝对值最大为 $b\cos u+a\sin u$。这里用到该邻域内 $u<\arctan(a/b)$。因此局部可行条件恰为 $b\cos u+a\sin u\ge B$。共同共轭给出其余符号的见证。可行集收敛到名义球且为紧集，故对角标架下的邻近极小对都落在这些见证的邻域内。

替换第一提升时保持 $b$，增大 $a$，使两组实部与轴向分量所构成的复数平方的虚部之差保持不变。这样保留新的球不等式与正的横向平方质量。严格比值 $a/b>\tan(r_1/2)$ 保证平面目标值不增。当 $r_1=0$ 时，第一提升已是恒等元。替换后第一提升为轴向。

固定 $b$ 后，优化横向相位所得的值在见证附近先随 $a$ 下降，经过 $a_+(b)$ 后上升。平衡值随 $b$ 增大，而 $u$ 充分小时 $b\cos u+a_+(b)\sin u$ 也递增。因此在 $b\ge b_\varepsilon$ 的一侧，最优值取在首个可行平衡根处。在 $b<b_\varepsilon$ 的一侧，最小可行 $a$ 为 $(B-b\cos u)/\sin u>a_+(b)$。该非平衡值为 $(K+b^2-a^2+2ba-h)/\sqrt2$，沿球边界的导数为 $\sqrt2[(a+b)-(b-a)\cot u]<0$，条件是 $u$ 为充分小的正数。这一侧同样在平衡见证处达到极小。平衡见证的轴向读数项仍严格低于最大项。

在名义参数下，有一条轴向线且方位角为 $\pi/4$ 的标架是唯一最大化标架，允许符号变换和行置换。标架微扰后，改变第二提升的实部与横向分量平方的相位即可把三个活跃项调平。在保持球边界方程时，两条独立等式的名义雅可比行向量为 $(0,2S)$ 和 $(L'-H',0)$，其中 $S=1-B^2-a_+(B)^2$，$L'>0>H'$ 为对应项对实部的导数。雅可比保持非奇异。标架的一阶转动泛函在名义见证处有非零横向分量和严格为正的轴向分量。绕 $i$ 轴的四分之一转与绕 $j$ 轴的半转保持球并集，其共轭轨道使每个非零的小标架转动都产生严格的一阶下降。小 $\varepsilon$ 保留这些不等式。由紧致性，所有最大化标架都落在上述邻域内，计入带符号的行置换后即可得到对角标架的精确最优值。[名义标架的唯一性及见证导数](https://github.com/the-omega-institute/trureturing-books/pull/4921)

### 误差灵敏度与分支交接 {#ou-native-cayley-balance-switch}

固定名义两球，$b_\varepsilon'|_{0^+}=-a_+(B)/2$。扩大球的边界分量为 $b_{\rm en}=\cos((r_2+\varepsilon)/2)$，其导数为 $-\sqrt{1-B^2}/2$。因 $\mathcal B'(B)>0$，两种盒距都降低。两者之差以如下项起始

$$
\frac{\mathcal B'(B)}{2}\left[\sqrt{1-B^2}-a_+(B)\right]\varepsilon+O(\varepsilon^2).
$$

平衡见证有正的横向平方质量，因此该系数为正。改以 $\eta$ 为变量时，右导数乘以 $\pi$。真实并集与扩大球的下降速率之比为 $a_+(B)/\sqrt{1-B^2}=\sqrt{1-S/(1-B^2)}$。

名义交接点 $(\pi/4,t_*)$ 附近有两类名义极小对。平衡见证邻域仍给出 $\mathcal B(b_\varepsilon)$。在轴向见证邻域，扩大球的有效角度与间隙为 $\alpha-u$ 和 $t-u$。反对称投影估计表明，这些邻域中的任一对在对准标架的盒距都至少为 $G_\varepsilon=2\sin(t-u)\cos(\alpha-u-\pi/4)$。两个带符号的测地线见证对都属于真实并集，因为各自的第二个轴向端点落在相应的极端偏移球内。在任一实验室标架上，由有效参数下的两条测地线切向比较，至少一个见证对的盒距不超过 $G_\varepsilon$。合用带符号的平衡见证轨道，得到交接附近的精确最优值 $\min(G_\varepsilon,\mathcal B(b_\varepsilon))$。[局部投影下界与逐标架测地线见证上界](https://github.com/the-omega-institute/trureturing-books/pull/4906)

令 $\Delta_0=\mathcal B(B)-G_0$、$C_0=\sqrt{1-B^2}$。在中心角度处，$\Delta_0=S(1-f)/\sqrt2$，其中 $f=2B/(C_0+a_+(B))$。交接处写作 $a=a_+(B)=2B-C_0$。固定 $\alpha=\pi/4$，沿名义间隙坐标有 $B_t=C_0/2$、$(C_0)_t=-B/2$ 和 $h_t=-K$。微分平衡方程给出

$$
a_t=\frac{-K-(2a+\sqrt2 B)C_0/2}{2B+\sqrt2 a},\qquad
f_t=\frac{C_0+B/2-a_t}{2B}>0,\qquad
\partial_t\Delta_0=-Sf_t/\sqrt2.
$$

真实并集与扩大球的交接位置对 $\varepsilon$ 的斜率分别为 $(\cos t_*-a\mathcal B'(B)/2)/(-\partial_t\Delta_0)$ 和 $(\cos t_*-C_0\mathcal B'(B)/2)/(-\partial_t\Delta_0)$。求值时，$\tan(t_*/2)$ 取 $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$ 的正根，再用 $B=\sqrt{(1-h)/2}$、$C_0=\sqrt{(1+h)/2}$ 与 $a_+'(B)=-(\sqrt2 a+B)/(\sqrt2 B+a)$，固定 $h,K$ 求 $\mathcal B'(B)$。外舍入有理区间把两个斜率分别包在 $(1.18637,1.18638)$ 和 $(0.73750,0.73751)$ 内。前述盒距差的一阶项保证两个斜率之差为正。[名义交接曲线](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### Cayley 投影对高度的依赖 {#ou-native-cayley-critical-offset}

对于 $z=1/2+x+\mathrm{i}T$，令 $T>0$ 且 $|x|\le1/2$，取 $R=|(z-1)/z|$。在所选轴取向下，带符号的球心偏移为 $\delta\phi=-\pi x/(T^2+x^2+1/4)$。高度已知时，临界线附近反演的角误差增益为 $(T^2+1/4)/\pi$。高度未知时，同一非零偏移可容许连续多组 $(T,x)$。[临界线的校准与反演](ch03-s04-poisson-preparations-and-clock-readouts.md)

对于 $0<\theta=|\delta\phi|\le\pi/2$，半转读数和单个偏移读数在原生轴上的无误差盒距为 $\sin\theta$。正负对称的两组偏移读数之盒距为 $2\sin\theta$。两种比较中，分别给读数加同半径闭误差盒，首次相交的半径为 $\sin\theta/2$ 和 $\sin\theta$。固定非零 $x$ 时，两种尺度都按 $T^{-2}$ 衰减。对零点输入，同一算术定理给出 $x=0$，从而在此标定下精确获得基准半转。

## 混合轴向校准与最近见证对的交接 {#ou-native-mixed-axial-calibration}

`ARGUED` 沿用原生探针 $j,k$，以及分别以恒等旋转 $I$ 和绕 $i$ 轴的半转为中心、半径为 $r_1=\alpha-t$ 与 $r_2=\pi-\alpha-t$ 的转角球。两个球心共用一个轴向偏移 $s\in[-e,e]$，还各自有幅度至多为 $2v,2u$ 的独立偏移。固定 $s$ 时，共同旋转把比较移到方位角改变量为 $-s$ 的标架。[单球心与共同轴向校准](https://github.com/the-omega-institute/trureturing-books/pull/4975)

### 名义交接附近的精确混合误差盒距 {#ou-native-mixed-axial-distance}

令 $c=\cos\phi$、$s_\phi=\sin\phi$、$U=c+s_\phi$、$C=c-s_\phi$、$h=\sin(r_1+2v)$、$K=\cos(r_1+2v)$ 和 $B=\cos(r_2/2)$。再令 $S=1-b^2-a^2$、$m(b)=K+2b^2-1$、$p=m(b)+S$、$q=2ba-h$。在中央名义平衡见证对附近，实部和轴向分量 $a,b$ 是以下方程在名义值附近的唯一联立解

$$
qU=(1+C)S+m(b)C,\qquad b\cos u+a\sin u=B.
$$

取 $\phi=\pi/4-e$，令 $F(t,u,v,e)=p s_\phi+q c$，其中省略了对 $\alpha$ 的依赖。小预算下，名义交接附近的精确最优盒距为 $F(t,u,v,e)$ 与下式的较小值

$$
G=2\sin(t-u-v)\cos\bigl(|\alpha+v-u-\pi/4|+e\bigr).
$$

对角标架达到该最优值。在每个固定的名义严格平衡间隙附近，盒距为 $F(t,u,v,e)$。在严格测地线间隙附近，只要 $t>u+v$，盒距就是 $G$，包括任意小的正有效间隙。当 $t\le u+v$ 时，对每个共同偏移，两个独立并集已沿轴相交。

为取下界，先把第一球扩大到半径 $r_1+2v$。构造上界见证时，相关的轴向端点仍可由独立偏移达到。正号名义平衡见证附近，真实第二球条件为 $b\cos u+a\sin u\ge B$。固定带符号的 $q$ 和 $b$，把第一提升换为轴向端点会增大 $a$，保留第二球条件。该替换降低两个正的平面分量和可取的最小横向平方差半径。相位最优值对这三者均不减，因此替换后最优值不增。

固定 $b$，平面目标值随 $a$ 先降至平衡根，再上升。平衡值随 $b$ 增加，平衡根首次可行处即为上述联立解。低于该轴向分量时，最小可行实部为 $(B-b\cos u)/\sin u$。充分小的正 $u$ 下，沿此球边界的平面最大项导数为 $2(b s_\phi+a c)-2(bc-a s_\phi)\cot u<0$。由边界坐标的单调性，从邻近可行点到联立根的边界线段保持在同一邻域。轴向读数项保持严格余量。反射交换方位角 $\phi$ 和 $\pi/2-\phi$，正号支的平衡值递增，故共同漂移取极端值时达到最小。

在极端漂移处，改变第二提升的实部和横向分量平方的相位即可调平三个活跃读数项。球边界方程保持见证可行，调平的雅可比仍非奇异。绕轴的四分之一转和绕横向轴的半转通过共轭生成带符号的导数轨道，在另一极端上漂移反号。导数轨道给出离开名义对角标架的一致严格线性下降。紧致性使最大化标架落在该标架的带符号置换邻域内。

对轴向见证，两扩大球的有效参数为 $\alpha+v-u,t-u-v$。带符号的两个最近轴向对都属于真实并集。反对称投影给出其邻域内的对角下界，射影三角不等式给出逐标架上界。名义间隙趋于零时，两条原生报告可重构该旋转，所以趋同的报告迫使两球在极限处相接。半径之和等于半转距离，三角不等式取等只给出两个轴向接触点。于是同一局部投影也覆盖任意小的正有效间隙。[名义接触几何与标架比较](https://github.com/the-omega-institute/trureturing-books/pull/4940)

### 抵消交接点的一阶位移 {#ou-native-mixed-axial-cancellation}

取 $\alpha=\pi/4$，令 $t_*$ 为 $(\pi/6,\pi/4)$ 中的名义交接间隙。独立角度误差的斜率为 $\lambda_1=(1+t_c'(\pi/4))/2$ 和 $\lambda_2\in(1.18637,1.18638)$。混合交接展开为

$$
t_{\rm mix}=t_*+2\lambda_1v+2\lambda_2u-\cos(\pi/8)e+O((u+v+e)^2).
$$

平衡支在预算变量上可光滑延拓。测地线支的余弦在零预算处无一阶项，名义平衡值与测地线值之差对间隙的导数严格为负。因此一阶系数可从各单预算的交接式读出。[独立偏移与共同漂移的交接斜率](https://github.com/the-omega-institute/trureturing-books/pull/4975)

写 $D=F-2\sin(t-u-v)\cos e\cos(v-u)$，令 $T_{\rm sm}$ 为 $D=0$ 的邻近光滑根。测地线支的精确角度使平衡支减测地线支的差多出 $2\sin(t-u-v)\sin e\,|\sin(v-u)|$。将该项除以间隙导数的绝对值，得

$$
t_{\rm mix}=T_{\rm sm}+\frac{2\sin t_*}{-D_t(t_*,0)}e|v-u|+O((u+v+e)^3).
$$

余项在 $u=v$ 两侧一致。两侧的二次式不同，因此即使限制到非负预算，$t_{\rm mix}$ 也没有统一的二阶泰勒多项式。

在一阶抵消平面上令 $e_{\rm lin}=(2\lambda_1 v+2\lambda_2 u)/\cos(\pi/8)$。当 $u\ge v$ 时，剩余齐次二次项为 $Q(u,v)=A u^2+C_2 uv+Jv^2$，其中

$$
A\in(9.68052,9.68053),\qquad C_2\in(-10.75212,-10.75211),\qquad
J\in(-3.55420,-3.55419).
$$

当 $v\ge u$ 时，同序三个系数分别落在 $(-1.15645,-1.15644)$、$(-2.31290,-2.31289)$ 和 $(-1.15645,-1.15644)$ 内。唯一的正零方向满足 $v/u\in(0.72607,0.72608)$。低于该零方向的二阶交接位移为正，高于它的二阶位移为负。

要复算这些区间，可固定 $t=t_*$，将各项预算乘 $\tau$。写 $a=a_0+\tau a_1+\tau^2a_2+O(\tau^3)$，则 $b=B-\tau a_0u+\tau^2(Bu^2/2-a_1u)+O(\tau^3)$。平衡方程的一阶式中 $a_1$ 的系数与二阶式中 $a_2$ 的系数均为 $2\sqrt2B+2a_0$。解出后代入 $F$。若其二次系数为 $F_2$，则光滑二次项为 $[F_2+\sin t_*((u+v)^2+e^2+(v-u)^2)]/(-D_t(t_*,0))$。在 $(u,v)=(1,0),(0,1),(1,1)$ 求值即可恢复光滑二次项的三个系数。再加入绝对值项，得到上述两组区间。

对充分小的非零独立预算，存在唯一的小正共同漂移使交接恰好停在 $t_*$。在 $e=0$ 时，$t_*$ 处的平衡值减测地线值在一阶为正，且在零附近随 $e$ 严格下降。该小根满足 $e=e_{\rm lin}+Q(u,v)/\cos(\pi/8)+O((u+v)^3)$。因此二次位移的符号也给出对线性规则所定共同漂移的修正方向。
