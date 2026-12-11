# 典范乘积的热读出与规范校准

局部热碰撞给出重数的渐近信息；认证有限正时间的读数还需全局控制。本页先以可求和零点质量与漂移预算证明一次读出的分类，再以已知的指数规范和有效热时钟替换漂移界，推导近似校准所需的位置与误差预算，继而比较精确零规范下两探针与一般有限空间采样组的位置障碍，最后说明固定高度的整条热路径为何仍会丧失一致的原始弦距噪声容限。所有结果均为手工推导，不附加 Lean 验证。

## 用可求和零点质量替代次数上限 {#sec-appm-canonical-heat-budgets}

[Riccati 极限](appendix-m-heat-pick-collisions.md#sec-appm-heat-riccati-multiplicity)需要逐芽的有效时间界。[按孤立间隙选择高度](appendix-m-quartic-heat-times.md#sec-appm-gap-calibrated-height)则在四次多项式中给出一次正时间读出的显式设计。推广到无穷乘积时，远处零点的总贡献和指数因子的漂移必须另行控制。下面给出包含热积分收敛性的完整手工推导，不附加 Lean 验证。

以已知零点为原点，考虑实整函数

$$
\begin{aligned}
F(z)&=Cz^m e^{az-bz^2}\prod_j(1-z/r_j)e^{z/r_j},\\
&C\in\mathbb R\setminus\{0\},\quad m\in\mathbb Z_{\ge1},\quad a\in\mathbb R,\quad b\ge0,\\
&r_j\in\mathbb R\setminus\{0\},\quad\sum_jr_j^{-2}<\infty.
\end{aligned}
$$

乘积可有限或可数无穷；重复因子按重数计。其一阶典范因子局部一致收敛。全实零点是输入。对已知高度 $y>0$ 定义

$$
\begin{aligned}
L_0&=F'(iy)/F(iy),&q_0&=-yL_0,&B&=|q_0|,\\
S&=2b+m/y^2+\sum_j(r_j^2+y^2)^{-1},&A&=y^2S,\\
T(y)&=2by^2+\sum_j\frac{y^2}{r_j^2+y^2}.&&&
\end{aligned}
$$

假设已知共同常数 $K\ge1$，使每个候选都满足 $B\le K$。简单类要求 $m=1$ 且 $T(y)\le1/4$；重零点类只要求 $m\ge2$，不另限间隙或尾项，但仍须满足共同的 $B\le K$。使用正向热卷积

$$
\begin{aligned}
P_F(t,z)&=\frac1{\sqrt{4\pi t}}\int_{\mathbb R}e^{-s^2/(4t)}F(z+s)\,ds,\\
q_F(t,y)&=-y\frac{\partial_zP_F(t,iy)}{P_F(t,iy)},&
0<t&\le\frac{y^2}{4096K^2}.
\end{aligned}
$$

我们将证明 $P_F(t,\cdot)$ 为整函数、分母非零，且

$$
\begin{aligned}
|q_F(t,y)-q_0|&<33/640<1/8,\\
m=1,\ T(y)\le1/4&\Longrightarrow\operatorname{Im}q_F(t,y)<11/8,\\
m\ge2&\Longrightarrow\operatorname{Im}q_F(t,y)>15/8.
\end{aligned}
$$

因此以 $13/8$ 为阈值，一次读出即可区分承诺的两类；**归一化仿射坐标**内模小于 $1/4$ 的复加性误差仍保留标签。只须知道实际时间处于所示窗口，无须知道其精确值。常数只作充分界，不声称最优。

**初始留数及可获取的预算。** 在实零点之外，逐项求导给出

$$
\begin{aligned}
\frac{F'(z)}{F(z)}&=\frac mz+a-2bz+\sum_j\left(\frac1{z-r_j}+\frac1{r_j}\right),\\
\operatorname{Im}q_0&=m+2by^2+\sum_j\frac{y^2}{r_j^2+y^2}=A=m+T(y),\\
0<A&\le B\le K.
\end{aligned}
$$

修正后的求和项为 $z/[r_j(z-r_j)]$，故在避开零点的紧集上绝对且一致收敛；不能把未修正的 $1/r_j$ 单独求和。简单类的初始虚部在 $[1,5/4]$ 内，重零点类至少为二。若独立估计给出 $2b+\sum_jr_j^{-2}\le C_{\rm tail}$，则 $T(y)\le C_{\rm tail}y^2$；当 $C_{\rm tail}>0$ 时，$y\le1/(2\sqrt{C_{\rm tail}})$ 足够。$C_{\rm tail}=0$ 时尾项为零。

漂移预算也有不预先判定标签的充分证书。由 $|iy-r_j|\ge|r_j|$ 及同一修正级数，

$$
B\le m+|a|y+\left(2b+\sum_jr_j^{-2}\right)y^2.
$$

因此已知 $m\le M$、$|a|\le a_{\max}$ 和 $C_{\rm tail}$ 时，可取 $K=M+a_{\max}y+C_{\rm tail}y^2$。$M$ 是重数上界，并非简单或重零点的答案；也可直接使用独立的 $B$ 上界。定性有限性并不自动给出已知的共同数值证书。

**全局乘积控制与水平方向漂移。** 由 $1+x\le e^x$ 应用于 $x=2\operatorname{Re}w+|w|^2\ge-1$ 得

$$
|1+w|\le\exp(\operatorname{Re}w+|w|^2/2).
$$

先取有限乘积，将每个线性因子在 $z_0=iy$ 处写成比值：原点因子为 $(1+\zeta/z_0)^m$，其余因子为 $(1+\zeta/(z_0-r_j))e^{\zeta/r_j}$。保留全部线性项为 $L_0\zeta$，并用 $-b\operatorname{Re}\zeta^2\le b|\zeta|^2$，得到

$$
\left|\frac{F(iy+\zeta)}{F(iy)}\right|
\le\exp\left(\operatorname{Re}(L_0\zeta)+\frac S2|\zeta|^2\right).
$$

有限乘积的对数导数与平方和分别收敛，乘积局部一致收敛，故穷尽零点序列即可得到无穷乘积的同一界。这里始终保留修正后的级数。记 $L=F'/F$。对实 $w$，相减消去实线性项，得

$$
\begin{aligned}
L(iy+w)-L_0&=-2bw-w\sum_r\frac1{(iy-r)(iy+w-r)},\\
|iy-r|&\le(1+|w|/y)|iy+w-r|,\\
|L(iy+w)-L_0|&\le S|w|(1+|w|/y).
\end{aligned}
$$

求和包含 $m$ 个 $r=0$，其余零点仍按重数计。最后一步使用绝对收敛的逆平方和；改用逆一次方的绝对和可能发散。

**高斯卷积及其导数。** 置 $u=t/y^2$，令 $v$ 为均值零、方差 $2u$ 的实高斯变量，并定义

$$
R(v)=F(iy+yv)/F(iy),\qquad W(v)=e^{B|v|+Av^2/2}.
$$

上述两界给出下列估计；第三式沿从零到 $v$ 的实线段积分第二式，并使用 $W$ 随 $|v|$ 单调增加：

$$
\begin{aligned}
|R(v)|&\le W(v),\\
|R'(v)|&\le[B+A|v|(1+|v|)]W(v),\\
|R(v)-1|&\le[B|v|+(A/2)v^2+(A/3)|v|^3]W(v),\\
\left|\frac{yF'(iy+yv)}{F(iy)}-yL_0R(v)\right|
&\le A|v|(1+|v|)W(v).
\end{aligned}
$$

因 $u\le1/(4096K^2)$、$A,B\le K$，有 $uA\le1/4096<1/8$。配方给出

$$
B|v|\le v^2/(16u)+4uB^2,\qquad (A/2)v^2\le v^2/(16u).
$$

乘入方差 $2u$ 的高斯密度，对每个整数 $k\ge0$ 得

$$
\mathbb E[|v|^kW(v)]\le c\,\mathbb E|V|^k,
\qquad c=\sqrt2e^{4uB^2},\qquad V\sim N(0,4u).
$$

所需矩估计为 $\mathbb E|V|\le2\sqrt u$、$\mathbb E|V|^2=4u$、$\mathbb E|V|^3\le16u^{3/2}$。第一式由 Cauchy–Schwarz 得出；第三式由 $\mathbb EV^4=3(4u)^2$ 及 $\mathbb E|V|^3\le\sqrt{\mathbb EV^2\mathbb EV^4}=8\sqrt3u^{3/2}<16u^{3/2}$ 得出。

热积分本身也须成立。全局乘积界在 $\zeta=s+\delta$、$\delta$ 遍历任意复紧集时提供高斯可积控制，因为 $2tS=2uA<1$。在该紧集外围的固定小圆上应用 Cauchy 公式，也得到复导数的可积控制。因此卷积为整函数，且可在积分下对 $z$ 求导。同一控制允许对热核求导与分部积分：边界项是多项式因子乘严格衰减的高斯。故 $\partial_tP_F=\partial_z^2P_F$，且 $t\downarrow0$ 时局部趋于 $F$。对多项式，高斯矩恰给出有限和 $e^{tD^2}F$。这是前文多项式读出的**正向热符号**；通常算术 $H_\tau$ 族的符号相反，识别时必须另外核对归一化及 $\tau=-t$。这里未使用正向热流保持实零点。

**分母非零与统一误差。** 因 $4uB^2\le1/1024$，有 $c<3/2$；一个有理证书是 $\sqrt2<17/12$、$e^{1/1024}\le1024/1023$，两者乘积小于 $3/2$。令 $\eta=\mathbb E|R-1|$，由上述三阶矩控制得

$$
\begin{aligned}
\eta&\le c[2B\sqrt u+2Au+(16/3)Au^{3/2}]\\
&<\frac32\left(\frac1{32}+\frac1{2048}+\frac1{49152}\right)
=\frac{1561}{32768}<\frac1{16}.
\end{aligned}
$$

于是 $P_F(t,iy)/F(iy)=\mathbb ER$ 的模大于 $15/16$，特别地分母非零。中心化商恒等式及第四个估计给出

$$
\begin{aligned}
q_F(t,y)-q_0
&=-\frac{\mathbb E[yF'(iy+yv)/F(iy)-yL_0R(v)]}{\mathbb ER(v)},\\
|\text{numerator}|&\le cA(2\sqrt u+4u)
<\frac32\left(\frac1{32}+\frac1{1024}\right)=\frac{99}{2048},\\
|q_F(t,y)-q_0|&<\frac{99/2048}{15/16}=\frac{33}{640}<\frac18.
\end{aligned}
$$

**射影误差和预算边界。** 对有限坐标，归一化弦距为

$$
d([\alpha:1],[\beta:1])=
\frac{|\alpha-\beta|}{\sqrt{(1+|\alpha|^2)(1+|\beta|^2)}}.
$$

两类读数的模都小于 $K+1/8$，虚部差大于 $1/2$，即使实际时间在窗口内不同亦然。因此类间归一化弦距至少为 $1/[2(1+(K+1/8)^2)]$。由三角不等式，弦距误差小于 $1/[4(1+(K+1/8)^2)]$ 的射影观察点不能同时拟合两类，包括观察点为无穷远的情形。这是集合可识别性保证；显式虚部阈值适用的是其自身的仿射加性误差模型。

三个算例说明预算的实质。

1. 单有间隙不能在无次数上限时保证小尾项。$F(z)=z(z-\epsilon)^N$、$y=\epsilon/4$ 在零热时间给出 $\operatorname{Im}q_0=1+N/17\ge2$（$N\ge17$），尽管原点简单且有孤立间隙。这反驳从间隙直接推出无次数尾项界，未反驳一切估计方法。
2. 零点几何不能控制热漂移。$F_a(z)=e^{az}z$ 的零点尾项及 $b$ 均为零，而

   $$
   P_{F_a}(t,z)=e^{az+a^2t}(z+2at),\qquad
   \operatorname{Im}q_{F_a}(t,y)=\frac{y^2}{y^2+4a^2t^2}\longrightarrow0
   \quad(|a|\to\infty).
   $$

   初始虚部却为一。指数共轭使评价点平移 $2at$，所以不能从本证明删去漂移控制；这未排除使用额外先验的其他推断法。
3. 归一化余量不必在原始坐标中统一。取 $F=z$、$G=z^2$、共同 $K=2$、$t=uy^2$、$u=1/16384$。两者属于承诺的相反类别，归一化读数为 $i,ic$，其中 $c=2/(1-2u)>1$。原始记录的距离为

   $$
   d([i/y:1],[ic/y:1])=
   \frac{y(c-1)}{\sqrt{(y^2+1)(y^2+c^2)}}<y\longrightarrow0.
   $$

   每个已知 $y>0$ 的对角归一化仍可逆；误差校准并不随 $y\downarrow0$ 一致。

这确实包含无穷零点实例。$F=\sin z$、$G=\sin^2z$ 的一阶典范乘积经对称配对后有 $a=b=0$，初始读数虚部分别为 $y\coth y$、$2y\coth y$。当 $0<y\le1/4$ 时，由 $\sinh y\ge y$ 及 $(2k)!\ge2^k$，有 $y\coth y\le\cosh y\le1/(1-y^2/2)\le32/31$。简单类尾项小于 $1/4$，两者的 $B$ 都小于三，故共同 $K=3$ 适用。直接卷积给出

$$
P_F(t,z)=e^{-t}\sin z,\qquad
P_G(t,z)=\frac{1-e^{-4t}\cos(2z)}2.
$$

## 精确校准指数因子与有效热时钟 {#sec-appm-calibrated-heat-gauge}

漂移界并不是零点几何的推论。另一种可行设计是精确知道指数因子，并随它移动采样点。这改变了测量协议：以精确的 $a,b,t$、移动点和校准后的误差代替固定轴上的漂移预算，未从旧输入推出这些新数据。以下仍是完整手工推导，不附加 Lean 验证。

把上面的函数写成 $F(z)=e^{az-bz^2}f(z)$，其中

$$
f(z)=Cz^m\prod_j(1-z/r_j)e^{z/r_j}.
$$

设共同已知预算为 $1\le m\le M$、$\sum_jr_j^{-2}\le C_0$，其中 $M$ 为正整数、$C_0\ge0$；$a\in\mathbb R$、$b\ge0$ 精确已知。对已知 $y>0$ 令

$$
K_0=M+C_0y^2,\qquad \tau_*=\frac{y^2}{4096K_0^2}.
$$

简单类要求 $m=1$ 且 $\sum_jy^2/(r_j^2+y^2)\le1/4$；重根类要求 $m\ge2$。两类都服从共同的 $M,C_0$ 预算。条件 $C_0y^2\le1/4$ 足以认证简单类的尾项约束。对精确已知的物理时间 $t>0$ 定义

$$
\begin{aligned}
\Delta&=1+4bt,&s&=t/\Delta,&z_t&=\Delta iy-2at,\\
P(t,z)&=P_F(t,z),&
\widehat q(t)&=-y\left[\Delta\frac{\partial_zP(t,z_t)}{P(t,z_t)}-a+2bz_t\right].
\end{aligned}
$$

只要 $s\le\tau_*$，热卷积是整函数，$P(t,z_t)\ne0$，且

$$
\begin{aligned}
|\widehat q(t)-q_f(0,y)|&<33/640<1/8,&|\widehat q(t)|&<K_0+1/8,\\
\text{简单类}&:\quad\operatorname{Im}\widehat q(t)<11/8,\\
\text{重根类}&:\quad\operatorname{Im}\widehat q(t)>15/8.
\end{aligned}
$$

这里 $q_f(0,y)=-yf'(iy)/f(iy)$。阈值 $13/8$ 容许校准坐标内模长小于 $1/4$ 的复加性误差。没有要求 $|a|$ 或 $b$ 小；代价是精确校准和移动测量。有效时间条件等价于

$$
\begin{cases}
0<t\le\tau_* /(1-4b\tau_*),&4b\tau_*<1,\\
\text{任意有限 }t>0,&4b\tau_*\ge1.
\end{cases}
$$

等号处每个有限 $t$ 的有效时间都严格小于 $\tau_*$。全时间情形不声称能免费取得远处移动点的认证读数。

**热积分的规范变换。** 对剥去指数因子的 $f$，前节的完整乘积估计给出

$$
\begin{aligned}
L_f&=f'(iy)/f(iy),&S_f&=m/y^2+\sum_j(r_j^2+y^2)^{-1},\\
|-yL_f|&\le K_0,&y^2S_f&\le K_0,\\
\left|\frac{f(iy+\zeta)}{f(iy)}\right|
&\le\exp\left(\operatorname{Re}(L_f\zeta)+S_f|\zeta|^2/2\right).
\end{aligned}
$$

校正后的对数导数每一项模长不超过 $y/r_j^2$，故这里未拆开可能发散的一阶逆根和。因 $2sS_f\le1/(2048K_0)<1$，$P_f(s,\cdot)$ 存在且为整函数。对任意复紧集上的 $z$，$P_F(t,z)$ 的积分变量 $h$ 的绝对被积函数，其二次指数系数为

$$
-\frac1{4t}-b+\frac{S_f}2=-\frac{\Delta}{4t}+\frac{S_f}2<0.
$$

余项至多是依赖该紧集的 $O(|h|)+O(1)$。严格衰减的高斯函数控制积分；在稍大紧集上用 Cauchy 公式控制导数，即得整性和积分下求导。

先取实数 $z$。配方并作实变量平移，令 $h_0=2t(a-2bz)/\Delta$，有

$$
\begin{aligned}
-\frac{h^2}{4t}+a(z+h)-b(z+h)^2
&=-\frac{\Delta(h-h_0)^2}{4t}+\frac{az-bz^2+a^2t}{\Delta},\\
z+h_0&=\frac{z+2at}{\Delta}.
\end{aligned}
$$

连同高斯归一化，这给出

$$
P_F(t,z)=\Delta^{-1/2}
\exp\left(\frac{az-bz^2+a^2t}{\Delta}\right)
P_f\left(s,\frac{z+2at}{\Delta}\right).
$$

$\Delta^{-1/2}$ 取正实根。两侧均为整函数，恒等定理把实轴上的等式延拓到全部复数；没有直接平移复积分路径。对空间变量求导，并在 $z_t$ 使用 $(z_t+2at)/\Delta=iy$，得到

$$
\begin{aligned}
\frac{\partial_zP_F(t,z)}{P_F(t,z)}
&=\frac{a-2bz}{\Delta}+\frac1\Delta
\frac{\partial_zP_f(s,(z+2at)/\Delta)}{P_f(s,(z+2at)/\Delta)},\\
\widehat q(t)&=q_f(s,y).
\end{aligned}
$$

前节的完整高斯矩证明应用于 $f$ 和预算 $K_0$，给出相对分母偏差小于 $1561/32768<1/16$、中心化分子小于 $99/2048$，故分母非零且商误差小于 $33/640$。初始虚部为 $m+\sum_jy^2/(r_j^2+y^2)$，简单类在 $[1,5/4]$ 内，重根类至少为二；这证明全部分类结论。解不等式 $t/(1+4bt)\le\tau_*$ 就得到上述物理时间范围。本计算采用正向热号；与算术 $H_\tau$ 家族的规范及时间符号仍须另行比较。

**原始误差必须随坐标校准。** 写

$$
q_{\rm raw}=-y\frac{\partial_zP(t,z_t)}{P(t,z_t)},\qquad
c_t=y(a-2bz_t),\qquad \widehat q=\Delta q_{\rm raw}+c_t.
$$

$q_{\rm raw}$ 中小于 $1/(4\Delta)$ 的加性误差足够；若原始读数是 $-P_z/P$，则须小于 $1/(4y\Delta)$。此前固定轴设计只需知道时间落在窗口内，本移动设计需要精确的时间。若 $a,b,t$ 仅近似已知，还需控制采样点位移；[下面的位置证书](#sec-appm-approximate-heat-calibration)同时量化这两类误差。

在归一化弦距 $d$ 下，异类校准读数的距离大于

$$
\delta_0=\frac1{2(1+(K_0+1/8)^2)}.
$$

令 $B_t=\left(\begin{smallmatrix}\Delta&c_t\\0&1\end{smallmatrix}\right)$ 作用于射影坐标，$\kappa$ 为其欧氏奇异值条件数。楔积公式给出包括无穷远点在内的

$$
\begin{aligned}
d(B_tx,B_tz)&\le\kappa d(x,z),\\
\kappa&=\frac{\sigma_{\max}}{\sigma_{\min}}
\le\frac{\Delta^2+|c_t|^2+1}{\Delta}=:\kappa_{\rm bd}.
\end{aligned}
$$

第一式由 $|\det B_t|/\sigma_{\min}^2=\kappa$ 得到；第二式用 Frobenius 范数平方上界及 $|\det B_t|=\Delta$。将同一噪声记录推到校准坐标，再用三角不等式，得到原始射影坐标内小于 $\delta_0/(2\kappa_{\rm bd})$ 的充分误差预算。这个误差模型中两候选共享精确的校准数据。校准坐标的一致间隔并不提供原始坐标的一致间隔。

## 近似规范与时钟校准的位置预算 {#sec-appm-approximate-heat-calibration}

实际仪器只给出规范与时钟的认证区间时，必须同时约束有效时间、移动采样点和校准后的偏差。下面沿用剥去指数因子的 $f$、两类标签及共同预算，记 $K=K_0$、$\tau=\tau_*$、$q_0=-yf'(iy)/f(iy)$。这些区间与位置保证是额外获取的输入，不由实零点几何推出。本节给出完整手工推导；其充分时间窗口 $\tau/2$ 不改变上一节精确情形的较宽窗口 $\tau$，也不声称常数最优。

**先把热估计推广到复邻域。** 对 $|\delta|\le y/(16K)$、$w=iy+\delta$ 和 $0<s\le\tau/2$，将证明

$$
\begin{aligned}
q(s,w)&=-y\frac{\partial_zP_f(s,w)}{P_f(s,w)},\\
|q(s,w)-q_0|&<73/600<1/8,&|q(s,w)|&<K+1/8.
\end{aligned}
$$

热积分为整函数，所用分母非零，归一化仍为原来的 $y$。令 $L=f'/f$，$S_0=\sum_r|iy-r|^{-2}$，把原点按重数 $m$ 计入求和，并设

$$
e=|\delta|/y\le1/(16K),\qquad v=\operatorname{Im}w,\qquad
K_w=K\frac{1+e}{1-e}.
$$

修正对数导数相减时，实的常数反项消去；绝对收敛的逆平方和及 $y^2S_0\le K$、$|yL(iy)|\le K$ 给出

$$
\begin{aligned}
|w-r|&\ge(1-e)|iy-r|,&v&\ge y(1-e)>0,\\
|L(w)-L(iy)|&\le\frac{|\delta|S_0}{1-e},&v|L(w)|&\le K_w,\\
A_w:=v^2\sum_r|w-r|^{-2}
&=\operatorname{Im}[-vL(w)]\le v|L(w)|\le K_w.
\end{aligned}
$$

最后一式只用零点为实数及反项为实数，不要求 $\operatorname{Re}w$ 本身是零点。令 $S_w=A_w/v^2$。有限因子乘法及局部一致穷尽，把前述乘积估计与水平差分估计推广为：对任意复数 $\xi$ 和实数 $h$，

$$
\begin{aligned}
|f(w+\xi)/f(w)|&\le e^{\operatorname{Re}(L(w)\xi)+S_w|\xi|^2/2},\\
|L(w+h)-L(w)|&\le S_w|h|(1+|h|/v).
\end{aligned}
$$

令 $u=s/v^2$、$B_w=v|L(w)|$、$X\sim N(0,2u)$ 及 $R(X)=f(w+vX)/f(w)$。上面两个估计正是已证高斯论证的前提，只需将 $iy,y,A,B,K$ 分别换成 $w,v,A_w,B_w,K_w$。因此 $u\le1/(4096K_w^2)$ 时，同一矩估计给出 $\mathbb E|R-1|<1561/32768$、中心化导数积分的模小于 $99/2048$，于是

$$
\left|-v\frac{\partial_zP_f(s,w)}{P_f(s,w)}+vL(w)\right|<33/640.
$$

同一可积控制也适用，因为 $2sS_w=2uA_w<1$：热积分为整函数、可在积分号下求导，且相对分母模大于 $15/16$。所选时间满足所需条件，因为

$$
\frac{v^2/(4096K_w^2)}{\tau}
\ge\frac{(1-e)^4}{(1+e)^2}
\ge\frac{50625}{73984}>\frac12.
$$

初始空间变化的误差至多 $1/15$；将热误差按 $y/v\le16/15$ 换回原归一化，得到小于 $11/200$。两者之和为 $73/600$，证明复邻域结论，也覆盖可数无穷乘积。

**只用认证区间形成证书。** 取实的名义值 $a_h$、$b_h\ge0$、$t_h>0$，以及非负半径 $\alpha,\beta,\theta$，满足

$$
|a-a_h|\le\alpha,\qquad |b-b_h|\le\beta,\qquad
|t-t_h|\le\theta<t_h.
$$

实际 $b\ge0$。定义全部可知的量

$$
\begin{aligned}
t_-&=t_h-\theta,&t_+&=t_h+\theta,\\
b_-&=\max(0,b_h-\beta),&b_+&=b_h+\beta,&a_+&=|a_h|+\alpha,\\
d_-&=1+4b_-t_-,&d_h&=1+4b_ht_h,\\
D&=4(b_+\theta+t_h\beta),&A&=a_+\theta+t_h\alpha,\\
\rho&=D/d_-,&r_+&=d_h/d_-,&J&=(\beta+4b_+b_h\theta)/d_-.
\end{aligned}
$$

命令位置为 $\bar z=d_hiy-2a_ht_h$；实际位置为 $z=\bar z+\eta$，认证 $|\eta|\le\zeta$，其中 $\zeta\ge0$。处理只使用 $\bar z$，不假定未知的 $\eta$ 可观测。认证条件是

$$
\frac{t_+}{1+4b_-t_+}\le\frac\tau2,\qquad
h:=\frac{yD+2A+\zeta}{d_-}\le\frac{y}{16K}.
$$

令实际 $d=1+4bt$、$s=t/d$、$r=d_h/d$。函数 $t/(1+4bt)$ 随 $t$ 递增、随 $b$ 递减，故首项约束实际有效时间。区间代数给出

$$
\begin{aligned}
d&\ge d_-,&|d-d_h|&\le D,&|at-a_ht_h|&\le A,\\
|r-1|&\le\rho,&0<r&\le r_+,\\
w=\frac{z+2at}{d}&=iy+\delta,&
\delta&=\frac{iy(d_h-d)+2(at-a_ht_h)+\eta}{d},&|\delta|&\le h,\\
rb-b_h&=\frac{b-b_h+4bb_h(t_h-t)}d,&|rb-b_h|&\le J.
\end{aligned}
$$

最后的消去式保留了高斯校准误差的正确尺度。若 $4b_-(\tau/2)\ge1$，有效时间约束在所有有限物理时间均成立；位置约束及下列误差预算仍需独立核对。

**虚部分类保留的消去。** 真实热函数 $P=P_F$ 由上一节的积分恒等式给出

$$
\frac{P_z(t,z)}{P(t,z)}=\frac{a-2bz}d+
\frac1d\frac{\partial_zP_f(s,w)}{P_f(s,w)}.
$$

有效时间条件保证同一高斯控制，故 $P$ 为整函数；位移条件及已证的复邻域估计保证采样分母非零。此恒等式来自真实积分的实轴配方与整函数恒等定理，不移动未经论证的复积分路径。设真实归一化原始读数 $R=-yP_z(t,z)/P(t,z)$，仪器给出 $|R_{\rm obs}-R|\le\epsilon$。使用名义校准

$$
Q_{\rm obs}=d_hR_{\rm obs}+y(a_h-2b_h\bar z).
$$

把无读数噪声的值记作 $Q$，则精确残差为

$$
\begin{aligned}
Q&=r q(s,w)+y[a_h-ra+2(rb-b_h)\bar z+2rb\eta],\\
\operatorname{Im}Q&=r\operatorname{Im}q(s,w)
+2d_hy^2(rb-b_h)+2yrb\operatorname{Im}\eta.
\end{aligned}
$$

线性反项 $a_h-ra$ 为实数，只从虚部消去。其不确定性仍通过位置预算起作用；完整复数误差与射影误差中也不能删去它。定义

$$
B_I=\rho(K+1/8)+2d_hy^2J+2yr_+b_+\zeta.
$$

由精确残差和复邻域估计，

$$
\begin{aligned}
|\operatorname{Im}Q_{\rm obs}-\operatorname{Im}q_0|
&<73/600+B_I+d_h\epsilon,\\
B_I+d_h\epsilon\le1/4
&\Longrightarrow
\begin{cases}
\operatorname{Im}Q_{\rm obs}<13/8-1/300,&m=1,\\
\operatorname{Im}Q_{\rm obs}>13/8+1/300,&m\ge2.
\end{cases}
\end{aligned}
$$

第一分支仍须简单类的尾项承诺。余量来自 $3/8-73/600-1/4=1/300$。所有独立对抗误差均可在认证区间内变化，阈值仍为 $13/8$。若原始坐标是 $-P_z/P$，其加性误差先乘以 $y$ 再作为 $\epsilon$ 使用。不需要对热读数的时间导数给界：每个允许的实际时间均直接与同一初始读数比较。

**原始弦距是另一种误差模型。** 不再假定仿射 $\epsilon$，而要求 $B_I\le1/4$。完整无噪声名义值的共同模长界及虚部间隙为

$$
\begin{aligned}
N&=r_+(K+1/8)+y[\alpha+\rho a_++2J|\bar z|+2r_+b_+\zeta],\\
e_I&=73/600+B_I,&g&=3/4-2e_I\ge1/150.
\end{aligned}
$$

模长界由精确残差和 $|a_h-ra|\le\alpha+\rho a_+$ 得到。异类的虚部相隔大于 $g$，故名义弦距大于 $g/(1+N^2)$。共同名义校准矩阵和条件数界为

$$
B_h=\begin{pmatrix}d_h&c_h\\0&1\end{pmatrix},\qquad
c_h=y(a_h-2b_h\bar z),\qquad
\kappa_{\rm bd}=\frac{d_h^2+|c_h|^2+1}{d_h}.
$$

即使实际规范不精确，这个名义映射也是共同且精确已知的。由前述楔积与奇异值估计，其弦距 Lipschitz 常数至多为 $\kappa_{\rm bd}$。因此原始射影噪声半径满足

$$
\epsilon_{\rm ch}<\frac{g}{2\kappa_{\rm bd}(1+N^2)}.
$$

若同一观察结果同时拟合两类，其名义像到两个无噪声候选的距离都不超过 $\kappa_{\rm bd}\epsilon_{\rm ch}$，违反三角不等式。论证包括无穷远观察点。这是集合可识别性；显式虚部阈值使用前述仿射误差模型。实反项从虚部消去，不意味着射影预算可省去 $N$ 或条件数。

**两种时钟误差分别击中不同条件。** 首先取 $y=1$、$M=2$、$C_0=0$、$K=2$、$0<t\le1/32768$，比较共同且精确已知 $a>0$ 下的 $e^{az}z$ 与 $e^{az}z^2$。令唯一误差为以 $t_h=t+\theta$、$\theta>0$ 命令采样位置；$b=0$，没有额外位置误差。此时 $d=d_h=r=1$、$\bar z=i-2a(t+\theta)$、$w=i-2a\theta$，校准残差的加性偏差恰为零，但

$$
Q_1=-1/w,\qquad Q_2=-2w/(w^2+2t).
$$

写 $w=x+i$、$x=-2a\theta$。$w\ne0$；$x\ne0$ 时另一分母的虚部为 $2x$，而 $x=0$ 时所选时间也排除零分母。固定任意正 $\theta$ 并增大 $a$，两个仿射读数都趋于零，重根类最终被阈值误判。实际有效时间始终合格。位置预算在这个子例中要求 $2|a|\theta\le y/(16K)$，即 $\theta\le y/(32K|a|)$。因此只凭有效时间及代数校准精度，不能为本规则给出与规范无关的正时钟容限；没有声称该充分常数锐，也没有声称两条精确读数相等或排除其他推断协议。

其次取简单函数 $F(z)=e^{-bz^2}z$，精确已知 $a=0,b$，无额外位置误差，仍使用 $t_h=t+\theta$。此时 $d_h=d+4b\theta$、$r=d_h/d$、$w=riy$，而剥去指数后的热函数就是 $z$。精确残差给出

$$
\operatorname{Im}Q=1+8b^2y^2r\theta,\qquad
\left.\frac{d}{d\theta}\operatorname{Im}Q\right|_{\theta=0}=8b^2y^2.
$$

取 $y=1$、$K=2$、$t=1$、$b\ge8192$、$\theta=1/(8b^2)$。实际有效时间不超过 $\tau/2$，空间位移小于 $y/(16K)$，且 $r-1=1/[2b(1+4b)]\to0$，但 $\operatorname{Im}Q=1+r>2$，简单零点被误判。高斯反项的时钟灵敏度具有精确的局部尺度 $8b^2y^2$；单有很小的空间位移或相对时钟误差也不足以控制它。未知虚向位置误差还独立贡献 $2yrb\operatorname{Im}\eta$。因此有效时间、采样位移和校准偏差三项证书必须同时成立。

## 有限空间读数仍需位置证书 {#sec-appm-two-spatial-position-obstruction}

多读一个空间位置，能否替代上一节的位移保证？若共同的实位置误差不受限制，两个完整复数读数也可能完全相同，而目标零点的单重性标签相反。这在五次、重数上限二、典范规范精确为零时已经发生；任意有限采样组的推广则另需次数与重数的代价。以下给出完整手工证明，无新增 Lean 验证。采样位置预先指定，自适应重新定位另属不同协议。

**先固定采集数据。** 任取 $y,C_0,t>0$ 和两个不同实数 $x_1,x_2$。存在两个首一五次实多项式源 $F_s,F_m$ 与同一实位移 $X>0$，且该位移可任意大：$F_s$ 的五个根全为单实根，原点是其中之一；$F_m$ 只有原点为二重根，其余三根均为单实根。两者的非零根按重数计满足

$$
\begin{aligned}
F_i(z)&=C_i z^{m_i}\prod_{r\ne0}(1-z/r)e^{z/r},&a_i&=b_i=0,&C_i&\in\mathbb R\setminus\{0\},\\
m_s&=1,&m_m&=2,&\sum_{F_i,\ r\ne0}r^{-2}&\le C_0,\\
\sum_{F_s,\ r\ne0}\frac{y^2}{r^2+y^2}&\le\frac14.&&&&
\end{aligned}
$$

在实际位置 $z_j=X+x_j+iy$，真实正向高斯热积分的分母均非零，并且

$$
\frac{\partial_zP_{F_s}(t,z_j)}{P_{F_s}(t,z_j)}
=\frac{\partial_zP_{F_m}(t,z_j)}{P_{F_m}(t,z_j)},\qquad j=1,2.
$$

规范、时钟和读数均精确。尤其可先固定共同的分类器窗口，再构造两源：

$$
M=2,\qquad K=2+C_0y^2,\qquad \tau=\frac{y^2}{4096K^2},\qquad 0<t\le\tau/2.
$$

**先在局部构造三次／二次读出碰撞。** 以两个名义位置的中点为中心，令

$$
\begin{aligned}
\mu&=(x_1+x_2)/2,&d&=|x_2-x_1|/2>0,\\
c&=2(y^2-d^2),&k&=(d^2+y^2)^2,\\
\sigma&=\frac{-c+\sqrt{c^2+12k}}6,&\rho&=\frac{c+\sqrt{c^2+12k}}2.
\end{aligned}
$$

由于 $\sqrt{c^2+12k}>|c|$，有 $\rho,\sigma>0$，并且 $\rho-3\sigma=c$、$\rho\sigma=k$。多项式的有限热算子为

$$
T_t v=\sum_{j=0}^{\lfloor\deg(v)/2\rfloor}\frac{t^j}{j!}v^{(2j)}.
$$

方差 $2t$ 的高斯矩展开证明 $T_t v=P_v(t,\cdot)$，包括积分及空间导数的存在性。初始多项式 $P_0(u)=u^3-(\rho+6t)u$、$Q_0(u)=u^2-(\sigma+2t)$ 全为单实根，其热像为 $p_0=u^3-\rho u$、$q_0=u^2-\sigma$，故

$$
\begin{aligned}
p_0'q_0-p_0q_0'&=u^4+(\rho-3\sigma)u^2+\rho\sigma\\
&=[(u-d)^2+y^2][(u+d)^2+y^2]=:B_*(u).
\end{aligned}
$$

在 $u=\pm d+iy$，两分母非零：$u\ne0$，且 $\operatorname{Im}(u^2-\rho)=\operatorname{Im}(u^2-\sigma)=\pm2dy\ne0$。因此局部完整对数导数已相同。下面将其嵌入同为五次、原点标签不同且规范严格为零的源，并精确修正读出方程。

**用一个平衡根精确抵消逆根和。** 让四个实系数在基点附近变化：

$$
\begin{aligned}
P(u)&=u^3+Bu+C,&Q(u)&=u^2+Du+E,\\
(B_0,C_0^{\rm loc},D_0,E_0)&=(-\rho-6t,0,0,-\sigma-2t).
\end{aligned}
$$

这里 $C_0^{\rm loc}=0$ 与固定的正尾预算 $C_0$ 无关。取 $\varepsilon=1/R$。平移后局部根的逆根和由零点处的对数导数给出：

$$
\begin{aligned}
S_P&=-P'(-R)/P(-R)=\varepsilon\gamma_P,&
\gamma_P&=\frac{3+B\varepsilon^2}{1+B\varepsilon^2-C\varepsilon^3},\\
S_Q&=-Q'(-R)/Q(-R)=\varepsilon\gamma_Q,&
\gamma_Q&=\frac{2-D\varepsilon}{1-D\varepsilon+E\varepsilon^2}.
\end{aligned}
$$

两有理式在 $\varepsilon=0$ 附近实解析，其值分别为三、二。参数接近基点且 $\varepsilon>0$ 足够小时，分母非零，$S_P,S_Q>0$。定义真实首一源

$$
\begin{aligned}
F_s(z)&=zP(z-R)(z+1/S_P),\\
F_m(z)&=z^2Q(z-R)(z+1/S_Q).
\end{aligned}
$$

两者次数均为五。每源只新增一个负根 $-1/S_i$，其倒数 $-S_i$ 精确抵消局部根的逆根和。此消去尚未用到读出方程。

**建立非奇异的四方程修正。** 在局部坐标 $u=z-R$ 中记 $V=1+\varepsilon u$，精确局部归一化为

$$
\begin{aligned}
G_s(u)&=\frac{VP(u)(1+\gamma_PV)}4
       =\frac{\varepsilon S_P}{4}F_s(R+u),\\
G_m(u)&=\frac{V^2Q(u)(1+\gamma_QV)}3
       =\frac{\varepsilon^2S_Q}{3}F_m(R+u).
\end{aligned}
$$

它们的系数实解析，且对每个邻近系数组都趋于 $P,Q$；非零乘子不改变物理时间或高度。令 $\Phi$ 为 $\operatorname{rem}(\operatorname{Wr}(T_tG_s,T_tG_m),B_*)$ 的四个升幂系数，其中 $\operatorname{Wr}(p,q)=p'q-pq'$。有限热、求导和首一除法使映射在固定五次系数空间及其降次极限处都实解析。下文隐函数解均为精确解，有限 Taylor 截断只用于辨认系数。写 $\widehat B=B+6t$、$\widehat E=E+2t$，$\varepsilon=0$ 时的 Wronskian 为

$$
W_0=u^4+2Du^3+(3\widehat E-\widehat B)u^2-2Cu+(\widehat B\widehat E-CD).
$$

$W_0$ 的首项恒为一，余式只减去 $B_*$；对已列出的四个系数求导，便得到完整导数 $J=D_{(B,C,D,E)}\Phi$，且 $\det J=-4(\rho+3\sigma)\ne0$。实解析隐函数定理遂给出趋于基点、使 $\Phi$ 恒为零的精确解析系数，故 $B_*$ 整除真实热 Wronskian。这是存在性结论，不声称一般输入下显式认证的起始中心。

**核对初始实根、重数与固定尾预算。** 极限 $P_0$ 的根为 $0,\pm\sqrt{\rho+6t}$，$Q_0$ 的根为 $\pm\sqrt{\sigma+2t}$，均互异且为实数。在每根附近取彼此不交、端点函数值严格异号的小实区间。系数连续性保留这些有限个符号；介值定理分别给出三根与两根，次数计数说明它们全为单根。此论证不假定正向热保持实根性。

将全部局部根区间包含在固定的 $[-A,A]$ 内，再取 $R>2A$。平移后的局部根均为正且大于 $R/2$，每源唯一的平衡根为负且非零，故与原点及局部根都不相碰。于是 $F_s$ 全为单实根，$F_m$ 只有原点为二重根。由连续性再令 $0<\gamma_P<7/2$、$0<\gamma_Q<5/2$；平衡根的逆平方为 $S_i^2$，因此

$$
\begin{aligned}
\sum_{F_s,\ r\ne0}r^{-2}&<\frac{12+49/4}{R^2}<\frac{25}{R^2},\\
\sum_{F_m,\ r\ne0}r^{-2}&<\frac{8+25/4}{R^2}<\frac{15}{R^2},\\
\frac{25}{R^2}&\le\min\left(C_0,\frac1{4y^2}\right).
\end{aligned}
$$

最后一行可由继续增大 $R$ 保证。由 $y^2/(r^2+y^2)\le y^2/r^2$，单重类的尾条件也成立。$C_0$、$y$、两个名义位置与物理时间始终先固定，未随源放宽。$C_0=0$ 不在构造内。

**从精确规范转回真实热读出。** 逆根和精确为零，故有限实因子分解中插入的 $\prod e^{z/r}=e^{z\sum1/r}=1$；这正是 $a_i=b_i=0$ 的典范表示，而非小规范极限。零参数处两局部热分母在 $\pm d+iy$ 已证非零，热系数与隐函数系数的连续性保持全部四个分母非零；整除关系使其 Wronskian 消失。

高斯积分与平移、非零常数倍交换。上述精确归一化恒等式遂将局部完整对数导数相等传到实际点 $R\pm d+iy$，即共同 $X=R-\mu>0$ 下的两个读数相等。多项式保证所有积分与导数存在；非零归一化也保持分母非零。实根区间、尾界、隐函数解及分母只要求有限个充分大 $R$ 条件，可同时满足，物理时间始终不变。

**任何正宽度规范区间都容许四次歧义。** 固定互异 $x_1,x_2$ 与正 $y,t,C_0,\alpha$，去掉平衡根后改取

$$
\begin{aligned}
F_s(z)&=zP(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=VP(u)=\varepsilon F_s(R+u),&G_m(u)&=V^2Q(u)=\varepsilon^2F_m(R+u).
\end{aligned}
$$

在 $\varepsilon=0$，这些因子对每个邻近系数组仍等于 $P,Q$，故其余式映射恰有已算出的 $W_0,J$。隐函数定理求解这张新的四次映射，不沿用五次分支的正参数系数。同一严格符号区间与次数计数在固定 $[-A,A]$ 内给出三根、两根局部单实根；$R>2A$ 时物理非零根全正且大于 $R/2$。下方共同预算与热传递证明便给出相反原点标签、同属 $(-\alpha,\alpha)$ 的两个规范，以及每个充分大中心的完整读数相等。这种所有非零根为正的比较仍与下一分支不同。

**倒数中心常数二及其几何端点（完整手工推导）。** 允许一个负根即可把共同规范半宽收紧：先固定任意互异 $x_1,x_2$、正 $y,t,C_0$ 及任意 $\beta>2$，则每个充分大的中心 $R$ 都有同为四次的单重／二重原点源，满足 $|a_s|,|a_m|<\beta/R$，并保留全部原始物理预算。在 $\beta=2$，当且仅当 $d^2\le y^2+2t$ 时每个充分大中心也有严格界碰撞；若 $d^2>y^2+2t$，连闭界 $|a_i|\le2/R$ 都排除充分大中心的碰撞。下面的精确分支与共同消元式将证明这一分类，包括临界等号。

令 $\varepsilon=1/R$，取四个实变量 $(b,a_{\rm loc},D,E)$，其中 $a_{\rm loc}$ 不是典范规范，定义

$$
\begin{aligned}
Q(u)&=u^2+Du+E,&H(u)&=bu+a_{\rm loc},&P(u)&=Q(u)+\varepsilon H(u),\\
G_s(u)&=(1+\varepsilon u)(1+\varepsilon u/2)P(u),&
G_m(u)&=(1+\varepsilon u)^2Q(u),\\
F_s(z)&=z(z+R)P(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=(\varepsilon^2/2)F_s(R+u),&G_m(u)&=\varepsilon^2F_m(R+u).
\end{aligned}
$$

末行是精确常数归一化与共同平移，不改变热时间。令 $W=\operatorname{Wr}(T_tG_s,T_tG_m)$。在 $\varepsilon=0$，任意系数元组均有 $G_s=G_m=Q$，所以 $W$ 的每个系数作为多项式都含因子 $\varepsilon$。商 $\widetilde W=W/\varepsilon$ 因而有多项式延拓。令新映射 $\Phi$ 为 $\widetilde W$ 模 $B_*$ 的四个升幂余式系数；必须先除去 $\varepsilon$，否则零参数处的系数导数全为零。

写 $v=E+2t$、$q=T_tQ=u^2+Du+v$、$\kappa=-1/2$。有限热公式给出 $T_t(uQ)=uq+2tq'$，而 $G_s-G_m$ 的一阶项为 $H+\kappa uQ$，故 $\widetilde W(0)=\kappa q^2+2\kappa t\operatorname{Wr}(q',q)+\operatorname{Wr}(H,q)$。

在基点 $(b,a_{\rm loc},D,E)=((\rho-\sigma+4t)/2,0,0,-\sigma-2t)$，有 $q=u^2-\sigma$、$\widetilde W(0)=\kappa B_*$、$\Phi=0$；按此变量次序对已列出的 $\widetilde W(0)$ 多项式表达式求导，完整余式导数满足 $\det J=-(\rho+3\sigma)\ne0$。实解析隐函数定理给出趋向基点的精确解析系数，令 $\Phi$ 恒为零；故每个充分小的 $\varepsilon>0$ 均有 $B_*\mid W$。这里使用真实解析分支，不把有限 Taylor 截断当作碰撞。

两个初始局部二次式均趋于 $u^2-(\sigma+2t)$，其两根互异且为实数。复用严格异号区间与次数计数，在固定 $[-A,A]$ 内得到两两不同的单实根。对 $R>2A$，$F_s$ 的根为 $0,-R,R+p_1,R+p_2$，$F_m$ 的根为二重原点及 $R+q_1,R+q_2$；局部平移根全为正，重数上限恰为二。两种分支可用同一预算核验。

**共同的因子、预算与热传递。** 平移后的局部根超过 $R/2$，新分支另有根 $-R$。分别用 $(D_s,L_s)=(12,6)$ 与 $(9,5)$ 表示正根分支和含负根分支，则

$$
\begin{aligned}
\sum_{F_s,\ r\ne0}r^{-2}&<D_s/R^2,&\sum_{F_m,\ r\ne0}r^{-2}&<8/R^2,\\
\sum_{F_s,\ r\ne0}|1/r|&<L_s/R,&\sum_{F_m,\ r\ne0}|1/r|&<4/R,\\
F_i(z)&=C_i z^{m_i}e^{a_i z}\prod_{r\ne0}(1-z/r)e^{z/r},&a_i&=-\sum_{r\ne0}1/r,\quad b_i=0.
\end{aligned}
$$

末行是同一多项式的有限因子分解，没有在加热前引入额外指数。取 $D_s/R^2\le\min(C_0,1/(4y^2))$，两源的逆平方预算和单重类的归一化尾界均成立。实际初始对数导数 $F_i'/F_i=m_i/z+\sum1/(z-r)$ 及 $|iy-r|\ge|r|$ 给出原始读出界 $1+L_sy/R$、$2+4y/R$；再取 $R\ge L_s/(C_0y)$，二者均小于 $K=2+C_0y^2$。剥去规范后的产品另由 $1/(iy-r)+1/r=iy/[r(iy-r)]$ 满足 $|-yf_i'(iy)/f_i(iy)|\le m_i+C_0y^2\le K$。因此任意原始短时窗中的正 $t$ 都可在选源前固定。

正根分支有 $-\alpha<a_i<0$，只需再取 $R\ge6/\alpha$；上面的精确 $S_P,S_Q$ 公式给出 $(Ra_s,Ra_m)\to(-3,-2)$。新分支每个有界局部根 $r$ 满足 $R/(R+r)\to1$，负根 $-R$ 贡献 $-1$，故 $(Ra_s,Ra_m)\to(-1,-2)$。这证明对每个预定 $\beta>2$，所有充分大 $R$ 均满足两个严格界 $|a_i|<\beta/R$；这些规范一般不同，均非精确零规范。

两种分支在零参数处的局部热分母都已证非零；新分支为 $u^2-\sigma$，在 $\pm d+iy$ 的虚部为 $\pm2dy\ne0$。连续性保留全部分母。各自的精确整除关系及常数归一化，由已证热平移律给出共同 $X=R-\mu>0$ 下两个实际完整读数分别相等，原始仿射距离与弦距均为零。解析分支、实根区间、预算及分母只要求有限个充分大 $R$ 条件，可以在固定的采样组、高度、时间和预算下同时满足，且每个更大中心都成立；不声称一般数据的显式认证起点。

**四次碰撞要求多大的规范？** 固定上述两个位置与 $y,t>0$，中心为 $\ell=X+\mu$。对每个有限 $B_0\ge0$，四次实多项式的单重／二重原点源若在两个探针具有非零热分母与相等完整读数，且其真实典范规范 $g=a_s,f=a_m$ 满足 $|\ell g|,|\ell f|\le B_0$，则统一有 $\ell f=-2+2(y^2-d^2+2t)/\ell^2+O(\ell^{-4})$。余项常数与起点仅依赖 $d,y,t,B_0$，不依赖源。以下完整手工证明同时保留精确零规范的至多 $22$ 个中心结论，无新增 Lean 验证；排除无需实根、重数上限或尾预算，故保留所有原始承诺。

非零常数不影响热对数导数，可将源首一化。单重源 $z(z^3+Az^2+B_2z+C)$、二重源 $z^2(z^2+E_3z+D)$ 满足 $CD\ne0$，非零逆根和分别为 $-B_2/C,-E_3/D$。修正因子的指数为 $\exp(z\sum1/r)$，故同一多项式的真实规范恰为 $g=B_2/C,f=E_3/D$，高斯系数为零。因此所有候选均为

$$
F_s=z^4+Az^3+gCz^2+Cz,\qquad F_m=z^4+fDz^3+Dz^2,\qquad CD\ne0.
$$

对 $\ell>0$，令 $e=\ell^{-2}$、$G=\ell g$、$F=\ell f$、$\alpha=A/\ell$、$\gamma=C/\ell^3$、$\delta=D/\ell^2$、$\vartheta=te$。定义缩放源 $P(v)=F_s(\ell v)/\ell^4$、$Q(v)=F_m(\ell v)/\ell^4$。有限高斯矩公式对 $i=s,m$ 给出同一真实热恒等式

$$
(T_tF_i)(\ell v)/\ell^4=T_\vartheta\big(F_i(\ell\,\cdot)/\ell^4\big)(v).
$$

这只改变证明坐标，物理时间与高度未变；对数导数同乘 $\ell$，分母非零性也保留。令 $w=v-1$、$h=2(y^2-d^2)$、$k=(d^2+y^2)^2$。两上半平面读数相等及实系数共轭性使缩放 Wronskian 在四个互异点 $w=(\pm d\pm iy)/\ell$ 消失，故被 $B_e(w)=w^4+hew^2+ke^2$ 整除。记 $r_e(H)$ 为 $H(1+w)$ 模此首一多项式的升幂四维余式列，局部定义

$$
\begin{aligned}
U&=-v^6-6\vartheta v^4-36\vartheta^2v^2+72\vartheta^3,&V&=2v^5+8\vartheta v^3+24\vartheta^2v,\\
W&=-3v^4-12\vartheta v^2+12\vartheta^2,&J&=v^4+12\vartheta^2,\\
K&=-v^2+2\vartheta,&N&=-2v^3.
\end{aligned}
$$

$$
\begin{aligned}
\frac{\operatorname{Wr}(T_\vartheta P,T_\vartheta Q)}\delta
&=(\alpha/\delta-F)U+(\gamma/\delta)(W-GV)+\alpha J+\gamma(K+FN-GFJ)+V,\\
M&=[r_e(U),r_e(W-GV),r_e(J),r_e(K+FN-GFJ)],&\Delta&=\det M,\\
n_j&=\det(M\text{ with column }j\text{ replaced by }-r_e(V)),&
x&=(\alpha/\delta-F,\gamma/\delta,\alpha,\gamma)^T.
\end{aligned}
$$

首一除法使 $M,n_j,\Delta$ 都是 $e,F,G$ 的多项式，与源系数 $\alpha,\gamma,\delta$ 无关。整除关系给出 $Mx=-r_e(V)$；伴随矩阵恒等式即使在 $\Delta=0$ 时也给出 $n=\Delta x$。由 $x_3x_2-x_4x_1-Fx_4=0$，每个实际碰撞必须满足 $\overline{\mathcal E}:=n_3n_2-n_4n_1-Fn_4\Delta=0$。从未除以 $\Delta$，也未约束随中心变化的源系数。

**两次统一消去确定端点。** 记 $H_0=h+4t=2(y^2-d^2+2t)$。对上述明确给定的有限行列式作多项式展开，精确系数为

$$
\begin{aligned}
[e^0]\overline{\mathcal E}&=48(F+2)^2,\\
[e^1]\overline{\mathcal E}&=-96(F+2)(-3Fh+12Ft-5h+28t).
\end{aligned}
$$

令 $x=F+2$，则 $\overline{\mathcal E}/48=x^2+exA(F)+e^2R(e,F,G)$，其中 $A,R$ 都是多项式。固定 $B_0$ 后，它们在 $0\le e\le1$、$|F|,|G|\le B_0$ 上有共同界 $C\ge0$。碰撞给出 $|x|^2\le Ce|x|+Ce^2$；对 $q=|x|/e$ 解 $q^2\le Cq+C$，得到 $q\le(C+\sqrt{C^2+4C})/2$。因此 $Z=(F+2)/e$ 统一有界；不能只用常数项而丢掉一次项的因子 $F+2$。

将 $F=-2+eZ$ 代入同一精确多项式，零、一次项恒为零，随后两项为

$$
\begin{aligned}
[e^2]\overline{\mathcal E}(e,-2+eZ,G)&=48(Z-H_0)^2,\\
[e^3]\overline{\mathcal E}(e,-2+eZ,G)&=96(Z-H_0)C_1(Z),\\
C_1(Z)&=3Zh-12Zt-2h^2+12ht-2k+24t^2.
\end{aligned}
$$

除以 $48e^2$ 后，其形式恰为 $(Z-H_0)^2+e(Z-H_0)A_2(Z)+e^2R_2(e,Z,G)$。在刚得到的有界 $Z$ 范围，两个多项式仍统一有界；再次应用同一二次不等式，得到 $Z-H_0=O(e)$。故所有有界缩放规范的碰撞统一满足 $F=-2+H_0e+O(e^2)$，即所述共振。当 $H_0<0$，充分小正 $e$ 必有 $F<-2$，与闭端点界 $|F|\le2$ 矛盾，排除了全部宽采样组候选。

**一个一般多项式同时判定两种临界宽度。** 刚证的两次界使 $V=(F+2-H_0e)/e^2$ 统一有界。展开同一组行列式得到

$$
\begin{aligned}
\overline{\mathcal E}(e,-2+H_0e+Ve^2,G)/48
 &=e^4\{p(V)+e q(V)+e^2R_3(e,V,G)\},\\
p(V)&=(V-V_+)(V-V_-),\\
V_\pm&=2k-h^2-12ht+24t^2\pm4tS,\qquad S=\sqrt{h^2+12k}.
\end{aligned}
$$

其中 $q(V)=[e^5]\overline{\mathcal E}(e,-2+H_0e+Ve^2,G)/48$ 与 $G$ 无关；$R_3$ 是多项式，在已得紧范围统一有界。两根互异：$V_+-V_-=8tS>0$。当 $H_0=0$，它特化为 $p(V)=V^2-(4k+112t^2)V+4k^2+32kt^2+2880t^4$，故 $V\le0$ 时 $p(V)\ge p(0)>0$，充分小 $e$ 排除这些候选。将其用于真实负根分支，其缩放规范趋于 $(-1,-2)$、可取 $B_0=4$，便得 $H_0=0$ 时 $-2<Ra_m<0$；$H_0>0$ 时共振给出同一不等式，另由 $Ra_s\to-1$ 得单重源的严格界。结合 $H_0<0$ 的排除，完整的 $2/R$ 分类成立，且保留上面核验的每项预算。

更细宽度还须选出 $p$ 的可实现根。在同一精确隐函数分支中，逐次匹配四个余式方程的系数，得到 Taylor 系数（不是导数）

$$
\begin{aligned}
D_1&=\sigma-\rho-8t,&E_1&=D_2=0,\\
E_2&=-\sigma^2+\rho\sigma+4\sigma t+4\rho t+24t^2,\\
D_3&=\sigma^2-\rho\sigma-14\sigma t+6\rho t,\\
F&=-\frac{2-\varepsilon D}{1-\varepsilon D+\varepsilon^2E}
 =-2+H_0\varepsilon^2+V_+\varepsilon^4+O(\varepsilon^5).
\end{aligned}
$$

末式是真实二重原点多项式自身的典范规范，说明真实分支的 $V\to V_+$；单凭必要消元式无法选根。有限个系数只用于辨认根，精确碰撞仍由完整隐函数解给出。

**临界二阶宽度的两个几何端点不同。** 保留原始 $0<t\le y^2/(8192K^2)$、$K=2+C_0y^2$，记

$$
\begin{aligned}
W_R&=2/R-H_0/R^3,&\chi&=\rho/\sigma,&\theta&=t/\sigma,\\
\chi_\pm&=4-4\theta\pm\sqrt{7+16\theta+40\theta^2},\\
V_+/\sigma^2&=-\chi^2+(8-8\theta)\chi-9+48\theta+24\theta^2.
\end{aligned}
$$

当且仅当 $V_+>0$，或 $V_+=0$ 且 $d>y$，每个充分大 $R$ 均有满足两个严格界 $|a_s|,|a_m|<W_R$ 的碰撞。等价范围为 $\chi_-\le\chi<\chi_+$；范围之外连闭界 $|a_s|,|a_m|\le W_R$ 都排除充分大中心的碰撞。采样组、高度、物理时间、$C_0$、重数上限二、两源逆平方尾、单重类归一化尾、原始与剥去规范后的 $K$ 界、非零热分母及共同 $X=R-\mu>0$ 全按上文保留。特别地，下几何端点容许严格碰撞，上端点排除闭界。

为覆盖所有候选，闭 $W_R$ 界最终给出 $|F|,|G|\le3$、$V\ge0$。若 $V_+<0$，$p$ 的两根均负，该范围上 $p(V)\ge p(0)>0$，有界余项不能抵消它。若 $V_+=0$，则 $V_-=-8tS$、$p(V)=V(V+8tS)\ge8tSV$，同一方程先给出 $V=O(e)$。记 $U_+=-q(V_+)/(8tS)$；在单根 $V_+$ 附近，$|p(V)|$ 控制 $|V-V_+|$ 的一个正常数倍，先得 $V-V_+=O(e)$，再代回得 $V=V_++eU_++O(e^2)$。这些界对有界缩放规范统一成立，包含矩阵奇异的候选；既适用于已选出的精确分支，也适用于 $V_+=0$ 时每个闭界候选。

在等号处，有限行列式展开并模 $V_+=0$ 化简给出

$$
\left.\frac{U_+}{\sigma^3}\right|_{V_+=0}
 =9-5\chi-12\theta-32\chi\theta
   +492\theta^2-236\chi\theta^2-48\theta^3.
$$

事实上，$\rho-3\sigma=h$、$\rho\sigma=k$ 和 $(\rho-\sigma)(9\sigma-\rho)=4k-h^2=16d^2y^2>0$ 推出 $1<\chi<9$。又 $\sigma=(d^2-y^2+2\sqrt{d^4+d^2y^2+y^4})/3>y^2/3$，故原始时间窗与 $K>2$ 给出 $0<\theta<3/32768<1/10000$。$V_+$ 的二次式恰在 $\chi_-,\chi_+$ 之间严格为正，且 $\chi_-<3/2$、$\chi_+>6$。在下端点，末式大于 $3/2-60/10000-354/10^8-48/10^{12}>0$；在上端点，它小于 $-21+492/10^8<0$。因 $h=\sigma(\chi-3)$，两端点分别有 $d>y$、$d<y$。没有遗漏 $V_+=0,d=y$：此时 $V_+=8y^4+24t^2+16\sqrt3\,ty^2>0$。

真实分支满足 $F\to-2$、$Ra_s\to-1$，而 $RW_R\to2$。当 $V_+>0$，二重源的规范余量为 $V_+/R^5+O(R^{-7})>0$；在被包含的等号处为 $U_+/R^7+O(R^{-9})>0$。单重源规范最终也严格在界内。在被排除的等号处，每个闭界候选反有 $V/e=U_++O(e)<0$，与 $V\ge0$ 矛盾。有限个大中心条件与前述精确分支及预算核验可合并为同一起点，保证每个更大中心均成立，没有以近似碰撞、新指数源或时钟、位移变化替代。

共振还排除 $|\ell a_s|$ 有界且 $|\ell a_m|\le\beta<2$，包括两个绝对规范均为 $o(1/\ell)$。围绕非零或变化的名义规范的不确定度是另一回事。共同精确非零规范、$C_0=0$、异次源、额外指数乘子、更多／自适应探针和多时刻仍不在结论内；正确定位的移动探针证书继续成立，真实 $\Xi$ 单重性仍开放。

**精确零规范的所有实中心。** 另在原坐标定义 $r(H)=\operatorname{rem}(H(\ell+u),u^4+hu^2+k)$ 的四维系数列；取六个基多项式中的 $\vartheta=t,v=z$、原矩阵 $[r(U),r(W-gV),r(J),r(K+fN-gfJ)]$ 及同一替换规则，其消元式为 $\mathcal E(\ell,g,f)=n_3n_2-n_4n_1-fn_4\Delta$。原 Wronskian 恒等式与伴随论证对所有实 $\ell$ 都成立，包括零和奇异中心，故碰撞必有 $\mathcal E=0$。对 $\ell\ne0$，列缩放指数为 $(6,4,4,2)$，替换列为 $5$，第 $j$ 行的坐标因子为 $\ell^{-j}$（$j=0,1,2,3$）；于是 $\Delta$ 缩放为 $\ell^{10}$，四个 $n_j$ 分别为 $\ell^{9},\ell^{11},\ell^{11},\ell^{13}$，精确给出

$$
\mathcal E(\ell,g,f)=\ell^{22}\overline{\mathcal E}(\ell^{-2},\ell f,\ell g),\qquad
\mathcal E(\ell,0,0)=192\ell^{22}+\text{lower powers}\ne0.
$$

原坐标首一除法使 $\mathcal E(\ell,0,0)$ 是多项式；缩放恒等式及 $\overline{\mathcal E}(e,0,0)=192+O(e)$ 确定其次数恰为 $22$、首项系数为 $192$。每次固定采集数据后，它与源无关且至多有 $22$ 个不同实根。故即使源随中心任意变化，精确零规范的四次碰撞中心也不能无界；不需要必要条件的充分性或中心枚举。

一至三次也可直接排除：一次容不下二重原点；二次单重源只能为 $z(z-r)$，三次二重源只能为 $z^2(z-r)$，其中有限非零 $r$ 的逆根和均不可能为零。结合上面的五次构造，**五正是原始普遍保证的最小同次数**：每个预定两探针组及固定正 $y,t,C_0$，均可在任意大共同位移获得精确零规范的单重／二重碰撞，同时保留重数至多二、两源的逆平方尾界和单重类的归一化尾界。这不排除有限位移处的四次实例，不声称单个固定位置也至少需要五次，也不覆盖异次源或额外指数规范。

精确 $a=b=0$ 时，已正确定位的移动探针就是 $iy$；此处实际位置含不受限的 $X+x_j$，不满足小位移前提，故不反驳 $y/(16K)$ 的充分预算。此构造未判定同为五次且精确零规范时的三个及更多探针、多时刻或自适应采集。下一证明处理任意有限预定组，保留其不同的次数与重数条件。高斯偏差与原始度量误差仍各需独立预算；本 $b=0$、精确时钟子类展示了另外的位置障碍。

### 精确零规范与任意预定有限采样组 {#sec-appm-zero-gauge-finite-bank}

两探针的五次构造已能精确固定零规范。若允许次数随采样数增长，同样的位置障碍可推广到任意预定有限空间采样组。以下完整手工证明保留精确零规范，但比较单重与三重原点，给出另一组次数与重数条件，无新增 Lean 验证。

**先固定整个采样组。** 任取整数 $n\ge1$、两两不同的实数 $x_1,\ldots,x_n$ 及 $y,C_0,t>0$。存在同次首一实多项式 $F_s,F_m$ 及一个共同实位移 $X>0$，满足

$$
\begin{aligned}
d&=\deg F_s=\deg F_m=4n+3,&m_s&=1,&m_m&=3,\\
F_i(z)&=C_i z^{m_i}\prod_{r\ne0}(1-z/r)e^{z/r},&a_i&=b_i=0,&C_i&\in\mathbb R\setminus\{0\},\\
\sum_{F_i,\ r\ne0}r^{-2}&\le C_0,&
\sum_{F_s,\ r\ne0}\frac{y^2}{r^2+y^2}&\le\frac14.
\end{aligned}
$$

所有初始根均为实数；$F_s$ 的根全单重，$F_m$ 除三重原点外也全单重。和与积均按重数计。名义规范 $a_h=b_h=0$ 精确已知，时钟与读出也精确。在全部实际位置 $z_j=x_j+X+iy$，两热分母非零，且

$$
\frac{\partial_zP_{F_s}(t,z_j)}{P_{F_s}(t,z_j)}
=\frac{\partial_zP_{F_m}(t,z_j)}{P_{F_m}(t,z_j)},\qquad 1\le j\le n.
$$

这对任意预先固定的正 $t$ 成立。若还要求落在前述分类器的共同短时间窗口，先固定

$$
M=3,\qquad K=3+C_0y^2,\qquad
\tau=\frac{y^2}{4096K^2},\qquad 0<t\le\tau/2.
$$

随后再选择源；不因构造而改变 $t,y,C_0$ 或采样组。

**奇多项式给出可逆的合流系统。** 使用前面定义的有限热算子 $T_s$ 与 $W_s$，令

$$
\begin{aligned}
c&=2n+1,&D&=c^{4n+2},\\
q(u)&=u^3\prod_{k=1}^{2n}(u^2-k^2),&
h(u)&=u+\sum_{k=1}^{2n}a_k u^{2k+1}.
\end{aligned}
$$

$q$ 首一且次数为 $d$；$h$ 为奇多项式，次数至多 $d-2$，一次系数为一。先要求 $(u-c)^{2n}\mid W_0(h,q)$，这是关于 $2n$ 个实未知数的方阵系统。其齐次系统中的 $v$ 属于 $u^3,u^5,\ldots,u^{4n+1}$ 的线性张成空间。因为 $q(c)\ne0$，恒等式

$$
(v/q)'=W_0(v,q)/q^2
$$

说明 $W_0(v,q)$ 在 $c$ 至少有 $2n$ 阶零点时，取 $A=v(c)/q(c)$，$v-Aq$ 在 $c$ 至少有 $2n+1$ 阶零点：在 $q$ 非零的邻域展开商的泰勒级数，其第 $1$ 至 $2n$ 阶系数全为零。奇性给出 $-c$ 处的同阶零点，且 $v-Aq$ 被 $u^3$ 整除。三个点互异，故

$$
u^3(u-c)^{2n+1}(u+c)^{2n+1}\mid v-Aq.
$$

左侧次数为 $4n+5$，右侧至多 $4n+3$，于是 $v=Aq$。再由 $\deg v\le4n+1$ 得 $A=0$、$v=0$。齐次映射单射，方阵因而可逆。其唯一仿射解为

$$
h_*(u)=\frac{q(u)-u(u^2-c^2)^{2n+1}}D.
$$

最高项抵消，一次系数为一；所减多项式在 $c$ 有 $2n+1$ 阶零点，其与 $q$ 的 Wronskian 至少有 $2n$ 阶零点，直接验证全部方程。

对 $L>0$ 定义

$$
s_L=t/L^2,\qquad
B_L(u)=\prod_{j=1}^n\left[(u-c-x_j/L)^2+(y/L)^2\right].
$$

首一 $B_L$ 趋于 $(u-c)^{2n}$。余式 $\operatorname{rem}(W_{s_L}(h,q),B_L)$ 的 $2n$ 个系数仿射线性依赖于 $a_k$。首一除法的系数为多项式运算，所以该系统连续依赖于 $1/L$。极限矩阵已证可逆；矩阵求逆在非零行列式处连续，故所有充分大的 $L$ 都有唯一实解

$$
B_L\mid W_{s_L}(h_L,q),\qquad h_L\longrightarrow h_*
\quad\text{coefficientwise}.
$$

**用严格符号区间保住全部初始实根。** 置 $Q=q/u$、$H=h_*/u$，并取有限正有理数集及一个固定的正有理数

$$
\begin{aligned}
E&=\{1/2\}\cup\{k-1/4,k+1/4:1\le k\le2n\},\\
\varepsilon&=\min\left(\frac1{100},\min_{e\in E}
\frac{|Q(e)|}{4(|H(e)|+1)}\right)>0,\\
p_L&=q-\varepsilon h_L,&p_*&=q-\varepsilon h_*.
\end{aligned}
$$

$Q$ 在 $E$ 上均非零。由选取方式，$Q-\varepsilon H$ 与 $Q$ 在每个端点同号。$Q(1/2)>0$，而 $(p_*/u)(0)=-\varepsilon<0$；每个 $(k-1/4,k+1/4)$ 内恰有 $Q$ 的一个正单根，因而端点异号。这里负扰动的符号很关键：$q$ 的三次系数为正数 $((2n)!)^2$。

为让新生非零根一致远离原点，写出

$$
\frac{p_*(u)}u=-\varepsilon+u^2R(u),\qquad
C=\sum_\ell|[u^\ell]R|,\qquad
\delta=\min\left(\frac14,\frac{\varepsilon}{2(C+1)}\right)>0.
$$

$0\le u\le1$ 时 $|R(u)|\le C$，所以 $(p_*/u)(\delta)<-\varepsilon/2$。因此 $p_*/u$ 在 $(\delta,1/2)$ 及上述 $2n$ 个正区间均有严格异号端点。它是偶多项式，负区间也有相同性质。系数收敛保持这有限多个严格符号。介值定理在 $p_L/u$ 中给出 $4n+2$ 个互异非零实根；其首一次数恰为 $4n+2$，故这些根穷尽全部根，且均单重。又有 $p_L'(0)=-\varepsilon\ne0$；$q$ 则只有三重原点及单根 $\pm1,\ldots,\pm2n$。这里不需要热演化保持实根。

所有这些 $p_L$ 非零根到原点的距离一致大于 $\delta$ 或相应的 $k-1/4$。故一个同时控制 $p_L$ 与 $q$ 的逆平方和的有限常数为

$$
C_n=\frac2{\delta^2}+2\sum_{k=1}^{2n}(k-1/4)^{-2}.
$$

取实际源与共同位移

$$
F_s(z)=L^d p_L(z/L),\qquad F_m(z)=L^d q(z/L),\qquad X=cL,
\qquad
\frac{C_n}{L^2}\le\min\left(C_0,\frac1{4y^2}\right).
$$

进一步增大 $L$ 就满足最后一式，因而同时满足原先固定的两个尾项预算。

**典范规范精确为零。** 两源都为奇多项式，其非零实根成相反数对，故有限和 $\sum_{r\ne0}1/r=0$ 精确成立。有限实因式分解先给出 $F_i=C_i z^{m_i}\prod_{r\ne0}(1-z/r)$；补上典范因子的指数只乘以 $\exp(z\sum1/r)=1$。因此 $a_i=b_i=0$ 精确成立，无需诉诸小规范极限。相反根对还给出

$$
q_{0,i}=-y\frac{F_i'(iy)}{F_i(iy)}
=i\left(m_i+\sum_{F_i,\ r\ne0}\frac{y^2}{r^2+y^2}\right),
\qquad |q_{0,i}|\le3+C_0y^2=K.
$$

**验证真实热积分、分母与每个完整读数。** 已证 $P_v=T_s v$，包括高斯可积性及空间求导。对实际源作变量代换，得到精确伸缩律

$$
P_{L^dv(\cdot/L)}(t,z)=L^d(T_{t/L^2}v)(z/L).
$$

令 $w_j=c+(x_j+iy)/L$，则 $B_L(w_j)=0$。线性性与已构造的整除性给出

$$
\begin{aligned}
&(T_{s_L}p_L)'(w_j)(T_{s_L}q)(w_j)
-(T_{s_L}p_L)(w_j)(T_{s_L}q)'(w_j)\\
&\hspace{2em}=-\varepsilon W_{s_L}(h_L,q)(w_j)=0.
\end{aligned}
$$

因为 $w_j\to c$、$s_L\to0$、$h_L\to h_*$，两个分母分别趋于

$$
q(c)>0,\qquad p_*(c)=(1-\varepsilon/D)q(c)>0,
\qquad h_*(c)=q(c)/D.
$$

只有有限多个探针，一个充分大的 $L$ 就能使全部分母非零。除以上式的非零分母并使用物理导数的共同 $1/L$ 缩放因子，即得所有实际 $z_j$ 处的完整复数读数相等。可逆性、根符号、尾项与分母只施加有限多个“大 $L$”条件，可同时实现。

**量词与次数的代价。** 采样组可由 $y,C_0,t$ 确定性选取，只要在两个源之前固定，上述结果仍适用。任意有限组都不能在这一无固定次数上限的类中，靠精确零规范与精确时钟替代位置保证。本构造在两个探针时次数为十一，比较单重与三重原点；前述局部簇构造则在同样的精确零规范下做到五次与单重／二重。一般采样组的次数 $4n+3$ 不声称最优。

同一 $X$ 用于两个候选及全部探针，故结论是标签歧义，而非位移参数本身不可辨识。完整读数相等使原始仿射与弦距都恰为零，共同名义校准仍不能分开。正确定位的移动探针在 $a=b=0$ 时就是 $iy$；这里实际位置含不受限的 $cL$，并未反驳其位置证书。固定次数上限、固定无穷采样组、多时间或自适应获取及 $C_0=0$ 不在本结果范围内。存在规范或时钟误差时，前述高斯偏差和原始度量条件仍须单独核验；实际 $\Xi$ 零点的单重性也未由此解决。

## 固定高度全正时间路径的锐噪声障碍 {#sec-appm-whole-path-gauge-noise}

即使在固定高度读取所有正热时间，若不控制指数因子与原始误差之间的关系，也没有类上一致的弦距噪声容限。只需一次与二次多项式：令 $a>0$，

$$
F_a(z)=e^{az}z,\qquad G_a(z)=e^{az}z^2.
$$

两者零点尾项为零，共享已知中心、重数上界二及相同的 $a$；零点分别单重与二重。高斯矩直接给出

$$
\begin{aligned}
P_{F_a}(t,z)&=e^{az+a^2t}(z+2at),\\
P_{G_a}(t,z)&=e^{az+a^2t}((z+2at)^2+2t).
\end{aligned}
$$

在未移动的点 $iy$，令 $A=ay\ge8$、$u=t/y^2$、$w=2Au+i$，归一化原始读数为

$$
q_1=-A-1/w,\qquad q_2=-A-2w/(w^2+2u).
$$

由 $(2Au-1)^2\ge0$，对全部 $u\ge0$ 有

$$
v=\frac{2u}{|w|^2}=\frac{2u}{1+4A^2u^2}\le\frac1{2A}<1,
\qquad R_A=\frac{1+1/(2A)}{1-1/(2A)}.
$$

因此所有分母均非零，并且

$$
\begin{aligned}
|q_1+A|&\le1,&|q_2+A|&\le\frac2{1-1/(2A)}\le4,\\
|q_2-q_1|&=\frac{|w^2-2u|}{|w|\,|w^2+2u|}
\le\frac{R_A}{|w|}\le R_A.
\end{aligned}
$$

令 $D_A=\sup_{t>0}d([q_1(t):1],[q_2(t):1])$。由两读数模长至少为 $A-4$ 得到上界；令 $t\downarrow0$，读数趋于 $-A+i,-A+2i$，得到下界：

$$
\frac1{\sqrt{(A^2+2)(A^2+5)}}\le D_A
\le\frac{R_A}{1+(A-4)^2},\qquad
\lim_{A\to\infty}A^2D_A=1.
$$

左右两界乘 $A^2$ 后都趋于一，所以平方阶及首项常数均锐。这个上确界包含任意早和任意晚的正时间。对任意拟议的一致正弦距容限，取足够大的 $A$，把 $q_1$ 的精确整条路径作为观察结果：它与简单候选的误差为零，与重根候选在每个时间的误差都低于该容限。因而无限多次固定高度读数也不能提供此类上一致的对抗噪声保证。这是稳定性障碍；没有声称无噪声路径完全相同。

初始仿射读数差仍为一，塌缩发生在射影度量中。已知 $a$ 时，移动点 $iy-2at$ 可恢复剥去指数因子的读数，但原始射影噪声的换算仍承担上述条件数。精确已知规范、对规范给出数值界与认证原始误差是不同的获取要求。

可求和质量和漂移控制替代了次数上限，但没有获取实际算术输入。应用于 $\Xi$ 的某个零点仍须给出该零点的精确位置、相容的典范归一化、已知尾项预算及漂移数值界或满足上述证书的规范／时间／位置校准，以及具有认证误差的读数。原有算术 RH 与狄利克雷 GRH 使用各自的冻结证据；这里没有新的实际零点单重性结论、独立算术 RH 证明或一般 Hecke、Dedekind、Artin GRH；实际零点单重性及这些一般推广仍为开放问题。有限多项式的[信息边界](appendix-m-heat-pick-collisions.md#sec-appm-fixed-time-degree-bound)保留其不同的先验条件。
