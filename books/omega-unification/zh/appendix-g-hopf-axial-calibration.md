# 轴向校准误差下的霍普夫分辨率

[独立校准误差与共享轴向漂移](appendix-a-native-frame-return-tests.md#frame-ou-native-independent-and-shared-calibration)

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
