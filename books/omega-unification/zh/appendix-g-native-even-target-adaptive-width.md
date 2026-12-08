# 偶数个目标的尖锐自适应恢复 {#ou-native-even-target-adaptive-width}

对于任意固定偶数个互异聚并 zeta 目标，至多使用 $k$ 次确定性自适应成对宽度查询，可以求出全部噪声半径下的尖锐恢复误差。一个自适应宽度把平方根误差改善为立方根阶，随后由线性噪声项或饱和项主导。证明用带权目标求值同步全部残差符号，并用两种因果构造给出匹配下界。

## 模型与恢复规律

沿用[两个已标定平面的恢复](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes)中的半径为 $d$ 的模型。令 $\mu$ 为实际非平凡 zeta 零点在纵坐标平方 $x=\gamma_o^2$ 上的计数测度，按解析重数计入正负两种纵坐标，并在同一平方位置合并质量。固定偶数 $k\ge2$ 及尺度界 $0<c<C<\infty$。取互异目标原子 $x_i\in[cX,CX]$，满足 $y_i=x_i/X\to1$。固定正紧区间 $K=[r_-,r_+]$，且 $1\in\operatorname{int}K$。物理宽度的平方为 $rX$，其中 $r\in K$。

[固定带宽区间内的平面检验开头的定义](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-band-quotient)及其双平面小节规定了以下已知函数和归一化。

$$
\begin{aligned}
u_x&=\frac{\sqrt x}{x+1/4},&
S(z)&=\int\frac{d\mu(x)}{x+z},&
S_2(z)&=\int\frac{u_x^2\,d\mu(x)}{x+z},&v(z)&=S_2(z)/S(z),\\
D_i&=u_{x_i}\prod_{j\ne i}|x_j-x_i|,&D_{\min}&=\min_iD_i,&
B=B_X&=\frac{dD_{\min}}{X^kS(X)},\\
F_X(r)&=\frac{S(rX)}{S(X)}\prod_i(r+y_i),&
H_X(r)&=(1-v(rX))F_X(r),&
M_X(r)&=(1+v(rX))F_X(r).
\end{aligned}
$$

合法带符号偏移满足 $|d_i|\le d$，其中 $0<d\le\min_i\mu(\{x_i\})$。带符号留数公式把它们与次数至多为 $k-1$ 的实多项式 $p\in\mathcal P_{k-1}$ 一一对应。令 $q=2Bp$，并显式保留其符号因子。

$$
\begin{aligned}
\sigma_i&=\operatorname{sgn}\!\left(\prod_{j\ne i}(x_j-x_i)\right),&
w_i&=D_{\min}/D_i,&\rho_i&=\sigma_iw_i,\\
\mathcal L(q)&=\max_iw_i|q(-y_i)|,&
d_i&=\frac d{2B}\rho_iq(-y_i),&
\mathcal L(q)&\le2B.
\end{aligned}
$$

这里 $0<w_i\le1$ 且 $\max_iw_i=1$，不假设不同权重可比。令 $u_*$ 为目标区间内的带权中心，并取编号最小的权重为一的目标作为 $y_*$。

$$
\Delta=\min_{u\in\mathbb R}\max_iw_i|y_i-u|
=\max_iw_i|y_i-u_*|>0.
$$

目标函数连续且强制，故最小值存在。把中心投影到闭目标区间不会增大目标函数。取该区间内最小的极小点以固定选择。

两个已知平面使用共同坐标，其投影为 $P_1,P_2$，法线之间的夹角为 $0<\theta\le\pi/2$。未知实向量对 $(n,m)$ 在 $\mathbb R^3$ 中正交且均为单位向量，两个平面和全部宽度共享这一固定标架。每次成对查询返回两个条件平面均值，每个均值的确定性欧氏误差至多为 $\xi$。

$$
Y(r)=H_X(r)n+q(r)m,\qquad
\mu_\ell(r)=\frac{P_\ell Y(r)}{M_X(r)},\qquad
s=s_\theta=\sqrt{1-\cos\theta}>0,\qquad E=\xi/s.
$$

记 $\mathfrak R_X^{\mathrm{ad}}$ 为至多使用 $k$ 次成对查询的确定性策略及估计器的最优最坏情形损失，其中损失为 $\min_{\varepsilon=\pm1}\max_i|\widehat d_i-\varepsilon d_i|$。宽度与停止规则均可依赖此前回答。最坏情形遍历合法偏移、共享正交单位标架及允许误差。

**尖锐恢复规律。** 对充分大的 $X$，

$$
\mathfrak R_X^{\mathrm{ad}}\asymp
d\min\left\{1,\max\left\{\frac EB,
\min\left(\frac{\sqrt{\Delta E}}B,
\left(\frac{\Delta^2E}{B^2}\right)^{1/3}\right)\right\}\right\}
\qquad(E\ge0).
$$

常数只依赖固定的 $k,K,c,C$ 及 zeta 输入，对正平面夹角、合法半径 $d$、噪声半径及聚并间距比例一致。每个有限尺度的目标仍互异，且 $B,\Delta>0$。在 $E=0$ 时可精确恢复。

转折半径与饱和半径为

$$
E_-=\Delta B^2,\qquad
E_{\mathrm{cap}}=\min(B,B^2/\Delta^2),\qquad
E_{\mathrm{lin}}=\Delta\sqrt B.
$$

在 $0<E\le E_-$ 时，误差阶为 $d\sqrt{\Delta E}/B$。在 $E_-\le E\le E_{\mathrm{cap}}$ 时，误差阶为 $d\max\{E/B,(\Delta^2E/B^2)^{1/3}\}$。在 $E\ge E_{\mathrm{cap}}$ 时，误差阶为 $d$。各范围均包含所写边界，相邻公式在边界处同阶。线性项与立方根项在 $E_{\mathrm{lin}}$ 相交。当且仅当 $\Delta<\sqrt B$ 时交点严格早于饱和，$\Delta=\sqrt B$ 时交点位于饱和半径，$\Delta>\sqrt B$ 时交点在饱和之后。

本页给出书面证明。公开解析输入为[实轴预解式渐近式](appendix-g-native-tangent-admission-mask.md#ou-native-signed-observer-cutoff-scale)及[聚并目标的奇偶性论证](appendix-g-native-phase-band-quotient.md#ou-native-coalescing-target-parity)。书中冻结的经典 RH [@thm-ou-ch03-imported-rh] 用于将完整零点谱识别为临界线上的实纵坐标。

## 插值与有限尺度界

先明确列出下面使用的公开奇偶性论证的结论。对任意互异 $k$ 元组 $R\subset K$，令 $I_R$ 为到 $\mathcal P_{k-1}$ 的节点插值，并记

$$
h_R=I_RH_X,\qquad W_R=\mathcal L(h_R),\qquad
c_0\Delta\le W_R\le C_0.
$$

在包含 $K$ 及负目标的固定区间上，$h_R$ 的系数和导数一致有界，即使正宽度趋于碰撞也成立。所引证明通过 $H_X\to(1+r)^k/\sqrt r$ 在 $C^{k-1}(K)$ 中的收敛和牛顿差商得到这一结论，并证明无须对 $R$ 假设分离的下界 $W_R\gtrsim\Delta$。

从一组保持分离的互易极限设计中固定 $k-1$ 个节点 $a_1,\ldots,a_{k-1}$，让最后节点 $b$ 在其互易设计值附近的固定闭区间 $J$ 内变化。该区间位于 $K$ 内部，且与固定节点保持分离。在极限零点，极限插值多项式于 $-1$ 处的值关于 $b$ 的导数严格为负。因此由系数一致收敛，对充分大的 $X$，以下两个函数在端点分别具有固定大小的异号值。

$$
b\longmapsto h_{R(b)}(-y_*),\qquad
b\longmapsto h_{R(b)}(-u_*),\qquad
R(b)=(a_1,\ldots,a_{k-1},b).
$$

它们的值域均包含固定区间 $[-\epsilon_0,\epsilon_0]$。因此可将任一个求值调到零，也可将第一个调到该区间内任意指定值。若调谐有多个解，取 $J$ 内最小的 $b$。解集非空且紧，这给出确定性规则。

在 $-u_*$ 处调零，由导数界得 $W_R\lesssim\Delta$。把双平面小节中的正预解式合法性比较应用于 $p=h_R/W_R$，得 $B/W_R\lesssim X^{-1/2}$。于是

$$
\frac B\Delta\lesssim X^{-1/2}=o(1),\qquad
\Delta\to0,\qquad B\to0.
$$

特别地，充分大的 $X$ 满足 $E_-<E_{\mathrm{cap}}$。权重为一的目标还给出以下距离界与求值界。

$$
\begin{aligned}
w_i|y_i-y_*|
&\le w_i|y_i-u_*|+w_i|u_*-y_*|\le2\Delta,\\
\mathcal L(h)&\le |h(-y_*)|+2\Delta\|h'\|_{\infty,[-C,-c]}.
\end{aligned}
$$

第二个界对任意多项式 $h$ 成立。因此，在 $-y_*$ 处为零且导数为 $O(a)$ 的多项式，其带权范数为 $O(a\Delta)$。

已知函数 $H_X,M_X$ 在 $K$ 上有一致正下界及上界。每个合法拟合的归一化均值也一致有界。对于带符号预解式比值 $t$，多项式恒等式及预解式权重的正性给出

$$
\begin{aligned}
t(z)&=\frac1{S(z)}\sum_i\frac{u_{x_i}d_i}{x_i+z},\qquad
Bp(r)=F_X(r)t(rX),\\
\frac{|q(r)|}{H_X(r)}&=\frac{2|t(rX)|}{1-v(rX)}
\lesssim X^{-1/2}\qquad(r\in K).
\end{aligned}
$$

这里使用 $|t|\le\max_i u_{x_i}$，所以即使某些 $w_i$ 趋于零，该界仍一致。公开双平面证明中的双投影映射，其最小奇异值为 $s$，故其左逆能以 $O(E)$ 误差重构 $Y$。再除以 $H_X$ 仍保持此阶。

## 一个自适应宽度给出的上界

在 $0<E\le E_-$ 时，使用于 $-u_*$ 处调零的分离设计及公开的固定设计平方根估计。在 $E=0$ 时，其精确 Gram 重构可恢复多项式及偏移，差一个共同符号，并包含零多项式。当 $E\ge E_{\mathrm{cap}}$ 时，零估计器的误差至多为 $d$。

只需处理闭的中间区间。令

$$
T=L(BE/\Delta)^{1/3},\qquad
E_-\le E\le E_{\mathrm{cap}},\qquad
T\ge L\max(B,\sqrt E).
$$

最后一个不等式的两部分分别来自 $E\ge\Delta B^2$ 和 $E\le B^2/\Delta^2$。这里 $L$ 是下面选定的充分大的固定常数。

先查询 $a_1$，重构其归一化完整向量。每个相容合法拟合都有 $Z_1=n+cm$，其中 $c=q(a_1)/H_X(a_1)$。由带噪声重构值形成

$$
A=\sqrt{\max(0,\|\widetilde Z_1\|^2-1)},\qquad
|c^2-A^2|\le C E.
$$

正交单位条件给出 $\|Z_1\|^2=1+c^2$。由上面的一致有界性及 $E\le B=o(1)$，所写的平方范数误差界对每个相容拟合成立。再查询其余固定节点，最后按下面规则调谐 $b$。总共恰用 $k$ 次成对查询，只有最后宽度自适应。

对所得分离节点组 $R=(r_1,\ldots,r_k)$，其中 $j<k$ 时 $r_j=a_j$，且 $r_k=b$，定义基数多项式 $\ell_j$ 及残差系数 $t_j$，使

$$
\begin{aligned}
\ell_j(r_i)&=H_X(r_j)\mathbf1_{i=j},\qquad 2\le j\le k,\\
Z_j&=n+(c+t_j)m,\qquad
q=ch_R+\sum_{j=2}^k t_j\ell_j.
\end{aligned}
$$

节点分离保证全部 $\ell_j$ 的系数、导数和带权范数在 $b\in J$ 上一致有界。将首次归一化读数从其余各次读数中减去，得任意两个相容拟合满足

$$
\max_{2\le j\le k}\|t_jm-t'_jm'\|\le C E.
$$

存在一个符号 $\varepsilon$，使全部标量差 $|t_j-\varepsilon t'_j|$ 至多为 $C_1E$。证明时令 $M=\max_j|t_j|$。若 $M\le2CE$，由反三角不等式知整个带撇数组均不超过 $3CE$，故增大常数后两个符号均可。否则选取达到 $M$ 的指标，在该处对齐带撇符号。向量差界和反三角不等式给出

$$
\|m-\varepsilon m'\|\le2CE/M,\qquad
\max_j|t'_j|\le M+CE.
$$

对任意指标，在两个残差向量之间插入 $\varepsilon t'_jm$，则差至多为 $CE+(M+CE)2CE/M=O(E)$。这证明了共同标量符号比较，也覆盖零残差数组。

若 $A\le T$，调谐到 $h_R(-u_*)=0$。用共同残差符号定向两个拟合，必要时把 $(q',m')$ 换为 $(-q',-m')$。由首次读数估计得 $|c|,|c'|\lesssim T$，且 $W_R\lesssim\Delta$。因此

$$
\mathcal L(q-q')
\le |c-c'|W_R+\sum_{j=2}^k|t_j-t'_j|\mathcal L(\ell_j)
\lesssim\Delta T+E.
$$

若 $A>T$，分别定向各拟合，使 $c,c'>0$。在首次读数估计中取充分大的 $L$，得

$$
\frac cA,\frac{c'}A\in[1/2,2],\qquad
|c-c'|\lesssim E/A.
$$

选取固定的大常数 $\kappa$，调谐到

$$
h_R(-y_*)=\kappa B/A.
$$

因 $A>T\ge LB$，这个值属于可调谐区间。在 $\kappa$ 之后选取 $L$，使 $\kappa/L<\epsilon_0$。在权重为一的目标处，合法性对两个拟合均给出

$$
\sum_{j=2}^k t_j\ell_j(-y_*)
=q(-y_*)-ch_R(-y_*)\le(2-\kappa/2)B.
$$

若标量比较取 $\varepsilon=-1$，则这两个求值之和的绝对值至多为 $C_2E$。但上面的负上界又使该和至多为 $-(\kappa-4)B$。一次性选取 $\kappa>4+C_2$。由于 $E\le B$，负号不可能成立。因此在 $c,c'>0$ 的同一定向下，残差比较取 $\varepsilon=+1$。这个求值同步了整个残差数组的符号。

由导数界有 $W_R\lesssim\Delta+B/A$，故

$$
\begin{aligned}
\mathcal L(q-q')
&\lesssim E+\frac EA\left(\Delta+\frac BA\right)
\lesssim E+\Delta T,\\
E/T&\le T/L^2,\qquad BE/T^2=\Delta T/L^3.
\end{aligned}
$$

取一个相容合法拟合作为估计器。在标架和多项式的有限实坐标中，相容集非空且紧，因为真模型属于其中。每个有限尺度的目标互异，因此偏移盒通过负目标插值约束多项式系数。采用固定字典序，在紧集上依次最小化各坐标，即可作确定性选择。带符号留数公式把任一分支的界转为模去共同符号后的偏移误差 $Cd(E+\Delta T)/B$。

最后，$\sqrt{\Delta E}/B\le(\Delta^2E/B^2)^{1/3}$ 当且仅当 $E\le E_-$。在该范围，充分大的 $X$ 还满足 $E/B\le\sqrt{\Delta E}/B$。在中间区间，$(E+\Delta T)/B$ 与线性项和立方根项的最大值同阶。这就证明了具有上述闭边界约定的上界。

## 下界与共同因果记录

公开的[偶数目标低噪声构造](appendix-g-native-phase-band-quotient.md#ou-native-even-target-low-noise)对每个至多使用 $k$ 次查询的确定性策略，在 $0<E\le c_1\Delta B^2$ 时给出 $d\sqrt{\Delta E}/B$ 的下界。利用噪声类的嵌套性，改变固定常数即可把这一阶延伸到 $E_-$。

全部半径下的线性见证可直接写出。固定一个共享标架，令 $m=e$，其中 $e$ 是 $P_1+P_2$ 对应特征值 $s^2$ 的单位特征向量，故 $\|P_\ell e\|\le s$。比较 $p=0$ 与 $p=t$，其中 $0\le t\le1$。它们在每个宽度的条件平面均值相差至多 $CsBt$。逐点中值沿任意自适应记录都是公共回答。因 $\mathcal L(1)=1$，偏移的模符号距离为 $dt$。取 $t$ 为 $\min(1,E/B)$ 的充分小固定倍数，便得线性下界。

为证明立方根项，固定一个确定性策略及中间区间内的噪声半径。在发出任何回答前选取小的固定 $\alpha>0$，令

$$
a=\alpha(BE/\Delta)^{1/3},\qquad z=\Delta a,\qquad Q(c)=\sqrt{1+c^2}.
$$

端点不等式给出

$$
\alpha B\le a\le\alpha B/\Delta=o(1),\qquad
z\le\alpha B,\qquad a^2z=\alpha^3BE.
$$

取同一个弱方向单位向量 $e$ 及单位向量 $f\perp e$。对实标架参数 $c$ 令

$$
n(c)=\frac{e-cf}{Q(c)},\qquad m(c)=\frac{ce+f}{Q(c)}.
$$

对前 $k-1$ 次实际发出的查询，均返回 $Q(a)H_X(r)e/M_X(r)$ 的两个平面投影。若发出第 $k$ 次查询，其宽度由此前回答确定，然后才作答。若提前停止，就使用已完成的查询列表。把全部互异的已查询宽度补成互异 $k$ 元组 $R\subset K$，并令

$$
h=h_R,\qquad W=W_R,\qquad
\ell(r)=\prod_{u\in S}(r-u).
$$

这里 $S$ 是收到上述预备回答的互异宽度集合。即使有重复查询，也有 $|S|\le k-1$。空乘积为一。正带宽区间与负目标区间保持分离，因此

$$
\deg\ell\le k-1,\qquad
\mathcal L(\ell)\asymp1,\qquad
|\ell(-y_*)|\asymp1.
$$

其系数和导数一致有界。每个预备宽度都是 $\ell$ 的根，且每个已查询宽度均满足 $h=H_X$。若策略不作任何查询，$p=0$ 与 $p=1$ 已有同一空记录，故误差至少为 $d/2$。因此下面对非空查询列表处理两个分支。

### 分支 $aW\le B$

使用参数为 $c=\pm a$ 的标架，并选取小的固定 $\eta>0$。

$$
q_\pm=\pm ah+\eta z\ell,\qquad
\mathcal L(q_\pm)\le B+C\eta z\le2B.
$$

因此两个模型均合法。在任一已查询节点，乘以已知乘子后的均值为

$$
Y_\pm=Q(a)H_Xe+\frac{\eta z\ell}{Q(a)}f
\ \pm\frac{a\eta z\ell}{Q(a)}e.
$$

由于预备宽度处 $\ell=0$，此前回答在两个模型下均精确。若发出第 $k$ 次查询，返回两模型平面读数的中点。只有弱分量不同，除以乘子前的差为 $O(a\eta z)$。噪声预算成立，因为

$$
\frac{az}{E}=\frac{\alpha^3B}{a}\le\alpha^2.
$$

乘子有界且 $\|P_\ell e\|\le s$，因此选取充分小的固定常数后，每个中点误差均不超过 $\xi$。若最后宽度重复，则 $\ell=0$，预备回答也是中点。两多项式的和与差分别为 $2\eta z\ell$ 与 $2ah$。由于 $W\gtrsim\Delta$，两者的带权范数均至少为 $z$ 的固定倍数。因此偏移的模符号距离为 $\gtrsim dz/B$。

### 分支 $aW>B$

记 $h_*=h(-y_*)$ 及 $\ell_*=\ell(-y_*)$。有限尺度求值界给出

$$
W>B/a\ge\Delta/\alpha,\qquad
|h_*|\ge W-C\Delta\ge W/2
$$

其中已把 $\alpha$ 固定得充分小。定义

$$
t_0=-\frac{ah_*}{\ell_*},\qquad
b=\frac{\eta z}{W},\qquad
q_c=ch+t_0\frac{Q(c)}{Q(a)}\ell,\qquad c\in\{a,a+b\}.
$$

这里 $b/a=\eta\Delta/W<\eta\alpha$。基准多项式 $q_a$ 在 $-y_*$ 处为零，且导数为 $O(a)$，因为 $|t_0|\lesssim a$，多项式系数也有界。带权距离界给出 $\mathcal L(q_a)\lesssim a\Delta=z$。又有 $|Q(a+b)-Q(a)|\lesssim ab$，故

$$
\begin{aligned}
\mathcal L(q_{a+b}-q_a)&\lesssim(W+a^2)b\lesssim Wb=\eta z,\\
\frac{a^2}{W}&<\frac{a^3}{B}=\frac{\alpha^3E}{\Delta}
\le\frac{\alpha^3B}{\Delta}=o(1).
\end{aligned}
$$

固定的 $\alpha,\eta$ 充分小时，两个多项式的带权范数均至多为 $2B$，所以均合法。在权重为一的目标处，

$$
q_a(-y_*)=0,\qquad
q_{a+b}(-y_*)
=h_*\left[b-a\left(\frac{Q(a+b)}{Q(a)}-1\right)\right].
$$

因 $a=o(1)$，括号内为 $b(1+O(a^2))$，充分大的 $X$ 使其绝对值至少为 $b/2$。因此两多项式的和与差，其带权范数均为 $\gtrsim Wb=\eta z$。偏移的模符号距离仍为 $\gtrsim dz/B$。

在任一已查询节点，该模型的完整乘后均值为

$$
Y_c=\left[Q(c)H_X+\frac{ct_0\ell}{Q(a)}\right]e
+\frac{t_0\ell}{Q(a)}f.
$$

其强方向 $f$ 分量不依赖 $c$。利用 $|t_0|\lesssim a$，弱方向 $e$ 分量的变化为 $O(ab)$。在预备宽度处 $\ell=0$，所以基准模型 $c=a$ 精确给出此前回答。扰动模型也在原生误差预算内，因为

$$
\frac{ab}{E}=\frac{\eta\alpha^3B}{aW}<\eta\alpha^3.
$$

若第 $k$ 次查询采用新宽度，返回中点。若它重复某个预备宽度，仍返回原预备回答。完整弱分量差界保证这些回答在两个模型下均合法。提前停止时，全部已完成回答也已满足该界。每个标架和多项式都在整条带宽区间上定义一个固定模型。因此确定性策略在两个模型下有同一完整因果记录。

常数按以下顺序选择。先固定带宽、插值及投影常数。再把 $\alpha$ 取得足够小，使两个下界分支的求值界与合法性界成立。最后固定小的 $\eta$，满足剩余合法性和噪声不等式。两者均不依赖 $E,d,s$ 或任何目标间距比例。在公共记录上，估计器至少在一个模型下有不小于偏移距离一半的误差。因此在闭的中间区间上，

$$
\mathfrak R_X^{\mathrm{ad}}\gtrsim\frac{dz}{B}
\asymp d\left(\frac{\Delta^2E}{B^2}\right)^{1/3}.
$$

当 $E_{\mathrm{cap}}=B$ 时，线性下界为 $d$ 的量级。当 $E_{\mathrm{cap}}=B^2/\Delta^2\le B$ 时，立方根下界为 $d$ 的量级。噪声类的嵌套性给出所有更大半径下相同的饱和下界。结合低噪声构造与线性见证，便证明全部半径下的尖锐规律，也覆盖两个转折边界。

## 双目标特例

当 $k=2$ 时，把目标排序后记 $g=y_2-y_1>0$。则

$$
\Delta=\frac{w_1w_2}{w_1+w_2}g\asymp g,
\qquad w_1,w_2\asymp1.
$$

权重可比来自 $u_{x_1}/u_{x_2}\to1$。代入后，在包含 $1$ 为内点的区间上，便恢复[既有的双目标全噪声规律](appendix-g-native-phase-band-quotient.md#ou-native-two-target-all-noise)，相差固定常数。上面的一般证明使用完整残差数组，对更大的偶数 $k$ 不要求权重可比。

## 多一个预选宽度时的饱和尺度 {#ou-native-even-target-extra-width-saturation}

对下文的实际单零点簇，最优的 $k$ 个预选宽度、$k$ 个自适应宽度和 $k+1$ 个预选宽度各有不同的饱和尺度。两种 $k$ 次查询实验都使用同一个内部含 $1$ 的固定宽度带。三种实验采用相同的合法半径、正夹角和物理噪声。

用固定求值矩阵实现[多一个宽度的双平面恢复](appendix-g-native-phase-band-quotient.md#ou-native-signed-observer-two-planes)。一致上界来自 $H_X\to H=(1+r)^k/\sqrt r$ 在 $K$ 上的一致收敛。函数 $H,1,r,\ldots,r^{k-1}$ 线性无关。否则 $H$ 在 $K$ 上等于多项式 $p$，从而 $rp(r)^2=(1+r)^{2k}$ 是多项式恒等式，在零点代入即得矛盾。这 $k+1$ 个函数的逐点求值行向量张成 $\mathbb R^{k+1}$。在 $K$ 内取 $k+1$ 个互异固定宽度，使对应的行向量构成基。将 $H$ 替换为 $H_X$ 后，矩阵的逆在充分大的 $X$ 时一致有界。

用双平面的左逆恢复 $Y(r_j)$，全向量误差为 $O(E)$。对求值矩阵求逆可得到 $q(r)m$ 的向量系数，误差同阶。负目标位于固定紧区间，且 $\lvert\rho_i\rvert\le1$，故求值并乘以 $\rho_i$ 保留该误差阶。向量数组的估计与 $2B(d_i/d)m$ 逐项相差 $O(E)$。若最大测量向量的模长为 $O(E)$，真数组的各项模长也都是 $O(E)$。否则用该最大向量的单位方向确定 $m$ 的整体符号与方向，两单位方向的欧氏误差至多为 $O(E)$ 除以该模长。各项真实模长至多为该模长加 $O(E)$，所以沿测得方向取标量投影后，在一个共同符号下的误差为 $O(E)$。乘上留数因子并在饱和处使用零估计，得到 $O(d\min(1,E/B))$，零噪声时精确恢复。上文的线性下界构造对每一宽度都成立，因此即使允许 $k+1$ 次自适应查询，该量级仍然最优。

取固定 $0<d\le2$，沿用[普通间距的实际零点簇](appendix-g-native-even-target-endpoint-width.md#ou-native-even-endpoint-actual-cluster)。平方目标间距为 $\sqrt X/\log X$ 量级，留数权重可比，因而
$$
\Delta\asymp X^{-1/2}(\log X)^{-1},\qquad
B\asymp d\,X^{-(k+1)/2}(\log X)^{-k}.
$$
第二个估计来自 $u_{x_i}\asymp X^{-1/2}$、$D_i$ 的 $k-1$ 个间距因子及 $S(X)\asymp X^{-1/2}\log X$。特别地，$\Delta^2/B\to\infty$。由[最优的 $k$ 个预选宽度定理](appendix-g-native-phase-band-quotient.md#ou-native-coalescing-target-parity)与上文的自适应规律可得
$$
E_{k,\mathrm{fix}}\asymp B^2/\Delta
\ \ll\ E_{k,\mathrm{ad}}\asymp B^2/\Delta^2
\ \ll\ E_{k+1,\mathrm{fix}}\asymp B .
$$
各饱和尺度表示风险达到 $d$ 量级的起始噪声。相邻尺度的增长倍数分别为 $\Delta^{-1}$ 与 $\Delta^2/B\asymp d^{-1}X^{(k-1)/2}(\log X)^{k-2}$ 量级。在 $E=B^2/\Delta^2$ 时，最优的 $k$ 次自适应查询误差为 $d$ 量级，多一个预选宽度可将风险降至 $dB/\Delta^2=o(d)$ 量级。这里沿用所引零点簇构造中的冻结经典黎曼猜想与单零点选取。
