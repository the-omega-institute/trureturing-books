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

## 幂律 Stieltjes 极限的互反抵消宽度 {#ou-native-power-law-reciprocal-widths}

固定整数 $k\ge2$ 和 $0<\nu<1$，设 $H_\nu(r)=(1+r)^k r^{-\nu}$。对正宽度组 $R=(r_1,\ldots,r_k)$，令 $F_\nu(R)=(I_RH_\nu)(-1)$，节点重合时采用 Hermite 插值。若 $k$ 为奇数，则 $F_\nu(R)>0$。若 $k$ 为偶数，则 $F_\nu$ 对每个节点在整个正宽度域严格递减，且存在唯一的 $r_\nu>0$ 使 $F_\nu(r_\nu,\ldots,r_\nu)=0$。函数 $\nu\mapsto r_\nu$ 光滑，严格地从零增至无穷，并满足 $r_\nu r_{1-\nu}=1$。因此 $r_{1/2}=1$。

对偶数 $k$，正宽度带存在互异的极限抵消组，当且仅当 $r_\nu$ 在带的内部。若 $r_\nu$ 是端点，则唯一的抵消组是全体节点重合的组。若带的闭包不含 $r_\nu$，极限值有一致的非零符号。

### 预解式与节点单调性

记 $C_R=\prod_j(1+r_j)$、$D_R(u)=\prod_j(u+r_j)$、$A_R(r)=\prod_j(r-r_j)$。Stieltjes 公式 $r^{-\nu}=(\sin\pi\nu/\pi)\int_0^\infty u^{-\nu}(r+u)^{-1}\,du$ 与 [ζ 目标的单预解式插值公式](appendix-g-native-phase-band-quotient.md#ou-native-coalescing-target-parity)给出

$$
F_\nu(R)=\frac{\sin\pi\nu}{\pi}\int_0^\infty
u^{-\nu}(1-u)^{k-1}\frac{C_R}{D_R(u)}\,du .
$$

在固定的正宽度紧集上，被积函数在零端为 $O(u^{-\nu})$，在无穷端为 $O(u^{-1-\nu})$。节点导数多出因子 $1/(1+r_j)-1/(u+r_j)$，仍具同样的可积界。差商或单预解式插值恒等式使这些表达式延伸至碰撞节点。奇数 $k$ 时，被积函数为正。偶数 $k$ 时，对节点求导得到全局恒等式

$$
\partial_{r_j}F_\nu(R)=-\frac{\sin\pi\nu}{\pi}\int_0^\infty
\frac{u^{-\nu}(1-u)^k C_R}{(1+r_j)(u+r_j)D_R(u)}\,du<0 .
$$

在任意正宽度紧集上，仅用 $(0,1)$ 的一个固定子区间上的积分，即得此导数的绝对值有正下界。

在对角组 $R=(t,\ldots,t)$ 上，当 $t\downarrow0$ 时，$[t,2t]$ 上的正贡献为 $t^{1-\nu-k}$ 量级，而 $u>1$ 的负贡献有界。当 $t\to\infty$ 时，$u<1$ 的正贡献有界，而 $[t,2t]$ 上负贡献的绝对值为 $t^{k-\nu}$ 量级。故对角值从正无穷严格下降至负无穷。对 $\nu$ 求导时，含正弦因子导数的项因根处积分为零而消失，余项在积分中插入 $-\log u$。偶数 $k$ 时，它与 $(1-u)^{k-1}$ 的乘积为正。带固定对数幂的局部可积控制允许求导，隐函数定理给出 $r_\nu'>0$ 及光滑性。

在积分中令 $u=1/v$，利用 $C_{R^{-1}}/D_{R^{-1}}(v)=C_R/\prod_j(1+r_jv)$，得到偶数 $k$ 时的互反式 $F_\nu(R)=-F_{1-\nu}(R^{-1})$。对角根唯一，因而 $r_\nu r_{1-\nu}=1$。对每个固定 $t>0$，当 $\nu\downarrow0$ 时，Hermite 插值趋向 $(1+r)^k$ 的 $k-1$ 阶插值 $(1+r)^k-(r-t)^k$，在 $-1$ 的值为 $-(1+t)^k$。于是 $r_\nu\downarrow0$，互反式又给出 $\nu\uparrow1$ 时 $r_\nu\uparrow\infty$。

### 互异节点与有限尺度

在宽度带 $[a,b]$ 上，节点单调性把 $F_\nu(R)$ 夹在两个对角顶点值之间。若根位于一个端点，只有全体节点都在该端点时有抵消。若 $a<r_\nu<b$，取互异常数 $v_1,\ldots,v_k$，使其和为零。把前 $k-1$ 个节点置于 $r_\nu+\epsilon v_j$，用隐函数定理解出末节点。由置换对称性，根处各节点导数相同，所以末节点沿 $\epsilon$ 的导数为 $v_k$。充分小的固定非零 $\epsilon$ 给出带内互异组。若有限尺度列在 $C^k$ 中收敛，则节点参数的 $C^1$ 一致收敛使近旁零点保留，仍只需调末节点。

对 $h=I_RH_\nu$，在 $-1$ 对单预解式插值多项式求导还给出

$$
h'(-1)-\frac{A_R'(-1)}{A_R(-1)}F_\nu(R)
=\frac{\sin\pi\nu}{\pi}\int_0^\infty
 u^{-\nu}(1-u)^{k-2}\frac{C_R}{D_R(u)}\,du .
$$

偶数 $k$ 时，右边在任意正宽度紧集上有一致正下界。在有限尺度上，设 $H_X\to H_\nu$ 在固定正宽度紧区间的 $C^k$ 范数中成立，并记 $h_R=I_RH_X$。取聚合目标 $y_i\to1$ 及归一化权重 $0<w_i\le1$，其中 $\max_iw_i=1$。定义 $\Delta=\min_t\max_i w_i|y_i-t|$。若 $W_R=\max_i w_i|h_R(-y_i)|$ 足够小，则目标附近 $h_R'$ 仍有正下界。取权重为一的 $y_*$，得到 $w_i|y_i-y_*|\lesssim W_R$。对中心取下确界，得 $\Delta\lesssim W_R$。若 $W_R$ 有正下界，同一结论直接来自 $\Delta\to0$。

在 ζ 情形中，对零点纵坐标取平方后，极限预解式的指数为 $\nu=1/2$，对角中心 $1$ 是互反变换的不动点。对满足所述 $C^k$ 幂律列极限的模型，该论证给出相同的端点插值几何。将恢复速率用于其他谱，还需要该模型满足合法性和有限尺度噪声假设。

### 对角根的 Beta 分布中心表示

固定偶数 $k$。令 $U\sim\operatorname{Beta}(\nu,1-\nu)$，置 $p=t/(1+t)$ 与 $z=(r-t)/(1+t)$。写成 $H_\nu(r)=(1+t)^k t^{-\nu}(1+z)^k(1+z/p)^{-\nu}$。对角 Hermite 插值是在 $z=-1$ 求其 $k-1$ 阶 Taylor 多项式。对固定 $j$，第二因子的系数为 $(-1)^j(\nu)_j/(p^j j!)$，而可用的第一因子项之和满足 $\sum_{i=0}^{k-1-j}(-1)^i\binom{k}{i}=(-1)^{k-1-j}\binom{k-1}{j}$。Beta 积分给出 $\mathbb E U^j=(\nu)_j/j!$。于是

$$
F_\nu(t,\ldots,t)=-(1+t)^k t^{-\nu}p^{-(k-1)}
\mathbb E(p-U)^{k-1}.
$$

所以 $p_\nu=r_\nu/(1+r_\nu)$ 是 $\mathbb E|p-U|^k$ 的唯一最小点。$k=2$ 时 $p_\nu=\mathbb E U=\nu$，故 $r_\nu=\nu/(1-\nu)$。固定 $\nu$，当 $k$ 取偶数趋于无穷时，

$$
\log r_\nu
=\frac{(2\nu-1)\log(2k)+\log(\Gamma(1-\nu)/\Gamma(\nu))}{k}
+o(k^{-1}).
$$

先证 $p_\nu\to1/2$。在 $p=1/2$ 处，$L^k$ 范数至多为 $1/2$。当 $|p-1/2|\ge\epsilon>0$ 时，距 $p$ 较远的端点附近有一段固定正质量的区间，且其中 $|p-U|\ge1/2+\epsilon/2$，其贡献最终超过 $1/2$。在根处，奇次矩的正负贡献相等。约去 Beta 归一化后，左侧为

$$
p^{k-1+\nu}\int_0^1(1-v)^{k-1}v^{\nu-1}(1-pv)^{-\nu}\,dv
=p^{k-1+\nu}\Gamma(\nu)k^{-\nu}(1+O_\nu(k^{-1})) .
$$

当 $p$ 接近 $1/2$ 时，$(1-pv)^{-\nu}=1+O_\nu(v)$。两个 Beta 积分的比值及 Gamma 比值渐近给出相对误差。右侧由 $p\mapsto1-p$、$\nu\mapsto1-\nu$ 得到。对相等的两项取对数，再用 $p\to1/2$ 与 $\log r_\nu=\log(p/(1-p))$，即得上式。

### 有限尺度的对数修正

固定偶数 $k$、谱指数 $0<\nu_0<1$ 及 $\varepsilon_X\downarrow0$。若在 $r_{\nu_0}$ 的固定邻域内有 $H_X=H_{\nu_0}+\varepsilon_X H_{\nu_0}\log r+o_{C^k}(\varepsilon_X)$，且求值点为 $-1+o(\varepsilon_X)$，则在 $r_{\nu_0}$ 附近有唯一的有限尺度对角根 $t_X$。节点导数一致收敛并有固定负上界，又有 $H_{\nu_0-\varepsilon_X}=H_{\nu_0}+\varepsilon_XH_{\nu_0}\log r+O_{C^k}(\varepsilon_X^2)$，故在 $r_{\nu_0-\varepsilon_X}$ 处的有限尺度列值为 $o(\varepsilon_X)$。由导数界得到

$$
t_X=r_{\nu_0-\varepsilon_X}+o(\varepsilon_X)
=r_{\nu_0}-\varepsilon_X r'_{\nu_0}+o(\varepsilon_X).
$$

[普通间距的 ζ 中点族](appendix-g-native-even-target-endpoint-width.md#ou-native-even-endpoint-midpoint)对应 $\nu_0=1/2$、$\varepsilon_X=1/\Lambda_X$，且 $y_*-1=O((\sqrt X\log X)^{-1})$。计数余项满足 $|R(x)|\lesssim\log(2+x)$。在预解式中求 $j$ 次 $z$ 导数后做分部积分，对每个固定 $j\le k$ 的余项得 $O_j(z^{-j-1}\log z)$。在 $z=Xr$ 下，宽度导数的因子 $X^j$ 仍给出 $O(X^{-1}\log X)$ 的一致误差，有限 $u_x^2$ 质量的修正为 $O(X^{-1})$。除以 $S(X)\asymp\Lambda_X/\sqrt X$，把簇因子替换为 $(1+r)^k$，得到所需 $C^k$ 展开，余项为 $O(X^{-1/2})=o(\Lambda_X^{-1})$。因此 ζ 的对角抵消宽度向左偏移 $r'_{1/2}/\Lambda_X+o(\Lambda_X^{-1})$。在互反固定点的两个偏导积分中代入 $x=(1-u)/(1+u)$ 可得

$$
r'_{1/2}=\frac{2}{k}
\frac{\displaystyle\int_{-1}^{1}\frac{x^{k-1}\log((1+x)/(1-x))}{\sqrt{1-x^2}}\,dx}
{\displaystyle\int_{-1}^{1}\frac{x^k}{\sqrt{1-x^2}}\,dx}.
$$

两个积分有限且为正。$k=2$ 时系数为 $4$，与 $r_\nu=\nu/(1-\nu)$ 一致。

### 正交分量与对称有限测度

在积分中令 $U=1/(1+u)$，归一化的 Stieltjes 测度 $(\sin\pi\nu/\pi)u^{-\nu}\,du/(1+u)$ 变为 $\operatorname{Beta}(\nu,1-\nu)$。更一般地，取 $[0,1]$ 上的任意概率测度 $\mu$，定义 $H_\mu(r)=(1+r)^k\int_{[0,1]}[1+(r-1)U]^{-1}\,d\mu(U)$。单核插值恒等式连续延伸到 $U=0,1$，并给出

$$
(I_RH_\mu)(-1)=\int_{[0,1]} (2U-1)^{k-1}
\prod_{j=1}^k\frac{1+r_j}{1+(r_j-1)U}\,d\mu(U).
$$

偶数 $k$ 且 $\mu(\{1/2\})<1$ 时，对每个宽度的导数严格为负。对应积因子的对数导数为 $(1-2U)/[(1+r_j)(1+(r_j-1)U)]$，与奇次因子 $(2U-1)^{k-1}$ 相乘，在中点之外为负。这也包括在中点之外有正质量的有限测度。

反射 $U\mapsto1-U$ 把 $R$ 的积因子变为 $R^{-1}$ 的积因子。对该反射不变的测度，在偶数 $k$ 时使每个互反宽度多重集精确抵消，包括全一组。若 $\mu(\{1/2\})<1$，严格单调性使全一组成为唯一的对角抵消组。对 $\operatorname{Beta}(\nu,1-\nu)$，反射把 $\nu$ 换成 $1-\nu$，即还原 $F_\nu$ 的互反式。

在弧长模型中，取单位速率四分之一圆弧 $q(\theta)=\cos\theta\,e_1+\sin\theta\,e_2$，其中 $e_1,e_2$ 正交归一，$0\le\theta\le\pi/2$。两个坐标的平方分别是 $U=\cos^2\theta$ 与 $1-U=\sin^2\theta$。均匀弧长是 $2\,d\theta/\pi$，经 $u=\tan^2\theta$ 推前成为 $du/(\pi\sqrt u(1+u))$，正是平方 ζ 零点所用的归一化 Stieltjes 极限。交换两个正交坐标，把 $\theta$ 换为 $\pi/2-\theta$，也把 $u$ 换为 $1/u$。所以同一抵消恒等式也适用于这条弧长律的对称离散近似。

### 认证互反宽度所需的最少成对弧长测试 {#ou-native-paired-arc-reciprocity}

固定偶数 $k$。令 $x=2U-1$、$\tau_j=(r_j-1)/(r_j+1)\in(-1,1)$。在 $x,-x$ 两点等权测试，其中 $0<x\le1$，其读数为

$$
\frac{2^{k-1}x^{k-1}}{Q_R(x)Q_R(-x)}
\bigl[Q_R(-x)-Q_R(x)\bigr],
\qquad Q_R(x)=\prod_{j=1}^k(1+\tau_j x).
$$

分母在 $[-1,1]$ 上为正。宽度多重集互反当且仅当 $Q_R$ 为偶多项式。取宽度的倒数即把 $\tau_j$ 换为 $-\tau_j$，而 $Q_R$ 的根按重数确定所有非零 $\tau_j$，$k-\deg Q_R$ 则确定零项的个数。这也覆盖重合宽度和宽度一。

任意 $k/2$ 个互异正参数的成对测试全为零时，即可认证互反性。奇差 $Q_R(x)-Q_R(-x)$ 的次数至多为 $k-1$，除以 $x$ 后是关于 $x^2$ 的至多 $k/2-1$ 次多项式。零读数给出 $k/2$ 个互异根，所以该多项式恒为零。

对任意少于 $k/2$ 个测试的集合，这个计数都是尖锐的。取偶多项式 $Q_0(x)=\prod_{j=1}^{k/2}(1-\tau_j^2x^2)$，其中 $0<\tau_j<1$ 互异。给定 $m<k/2$ 个测试幅度 $x_1,\ldots,x_m$，用小的非零实数 $\epsilon$ 加上 $\epsilon x\prod_{i=1}^m(x^2-x_i^2)$。奇扰动的次数至多为 $k-1$，常数项仍为一。$Q_0$ 的每个单根可取互不相交、落在 $[-1,1]$ 之外的实邻域，并在两端保有相反符号。因此新多项式仍有 $k$ 个坐标在 $[-1,1]$ 外的互异实根，能写成 $1+\tau'_j x$ 的乘积，且 $\tau'_j\in(-1,1)$，对应正宽度。它通过全部 $m$ 项测试，奇部却非零。故最坏情形的固定成对测试数精确为 $k/2$。

这一界也适用于精确读数的确定性自适应测试。沿互反多项式的全零记录运行至策略停下，将其中实际测试的互异参数代入同一扰动。非互反多项式给出完全相同的记录和停止决定。因此，自适应与重复参数均不能降低最坏情形的测试次数。

### 有噪成对读数下的尖锐稳定性 {#ou-native-paired-arc-reciprocity-stability}

固定偶数 $k\ge2$、任意 $k/2$ 个互异幅度 $x_i\in(0,1]$ 及界 $|\tau_j|\le\tau_0$，其中 $0<\tau_0<1$。若真实成对读数的绝对值均至多为 $\eta$，参数多重集到符号对称多重集的瓶颈距离为 $O(\eta^{1/(k-1)})$。在这个正宽度紧区间上，换回宽度坐标仍为同一量级。即使所有幅度的读数都同时为 $O(\eta)$，这一指数仍最优。

读数公式及正分母给出 $|Q_R(x_i)-Q_R(-x_i)|\lesssim\eta$。除以固定非零的 $x_i$，再用节点 $x_i^2$ 上固定的逆 Vandermonde 矩阵，得 $Q_R$ 的每个奇次系数均为 $O(\eta)$。令首一根多项式 $P(z)=\prod_j(z-\tau_j)$。由 $P(z)=z^kQ_R(-1/z)$ 和 $k$ 为偶数，$P$ 的奇次系数同样为 $O(\eta)$。特别地，根的平均值 $\overline\tau=O(\eta)$，在任意固定有界圆盘内有 $|P(z)-P(-z)|\le C\eta|z|$。

对小的正 $\eta$，取 $h=A\eta^{1/(k-1)}$，其中 $A$ 为充分大的固定常数。按从小到大排列 $P$ 的实根，在大于 $2h$ 的空隙处切分成簇。给每簇取一个复矩形，虚部上下限为 $\pm h$，实部的左右限各伸出簇极端根 $h$。这些矩形互不相交，也覆盖重根。在任一边界点，每个 $|z-\tau_j|\ge h$，且至少有一个距离为 $|z-\overline\tau|$ 以上。因此

$$
 |P(z)|\gtrsim h^{k-1}\max(h,|z|)> |P(z)-P(-z)|.
$$

第一步可在 $|z|\ge2C\eta$ 时用 $|z-\overline\tau|\ge|z|/2$，其他情形用 $h\gtrsim\eta$。后一不等式来自充分大的 $A$。由 Rouché 定理，$P(z)$ 和 $P(-z)$ 在每个矩形内的根数一致。后者的根为反射多重集。每个实簇直径为 $O(kh)$，所以原列表与反射列表排序后逐项相差 $O(h)$。逐项平均得符号对称列表 $b_i=(\tau_i-\tau_{k+1-i})/2$，与原列表相距 $O(h)$，且仍在 $[-\tau_0,\tau_0]$ 内。

为证尖锐性，从一个首一偶多项式出发，其 $k$ 个互异根在 $(-\tau_0,\tau_0)$ 内成对。加上 $z$ 的小而固定的非零倍数，可保持全部互异实根在区间内。所得根多重集 $T$ 到符号对称多重集的闭集有固定正瓶颈距离。把根按 $h\downarrow0$ 缩放，则所得首一根多项式的唯一奇次系数为 $h^{k-1}$ 量级。由与 $Q_R$ 的关系及一致分母界，所有幅度的成对读数都为 $O(h^{k-1})$。而到互反宽度的距离为 $h$ 量级。$\eta=0$ 时由精确测试定理得互反性。

## 有理宽度的代数成对弧长测试 {#ou-native-rational-paired-arc-tests}

设 $k=2m$，其中 $m\ge1$ 为整数。未知正宽度的 Cayley 参数 $\tau_j=(r_j-1)/(r_j+1)$ 为有理数，令 $Q_R(x)=\prod_j(1+\tau_j x)$。当 $0<x\le1$ 时，幅度 $x$ 的成对弧长测试读数为零，当且仅当 $A_R(x^2)=0$，其中 $A_R(x^2)=(Q_R(x)-Q_R(-x))/(2x)$。$A_R\in\mathbb Q[v]$ 的次数至多为 $m-1$，而 $A_R=0$ 等价于宽度多重集互反。

若 $v=x^2$ 的代数次数至少为 $m$，一次精确测试即可认证互反性。超越 $v$ 也可以。由于有理宽度存在互反与非互反两种情形，零次不够。例如取 $v=2^{-1/m}$，其倒数满足 Eisenstein 多项式 $z^m-2$，故次数为 $m$。多次代数测试中，若互异最小多项式的次数总和至少为 $m$，全零读数也会迫使 $A_R=0$。

### 输入高度有界时的误差间隙

设 $|\tau_j|\le\tau_0<1$，且最简式 $\tau_j=a_j/b_j$ 满足 $1\le b_j\le H$。令 $L=\prod_j b_j\le H^k$。$LA_R$ 的整数系数为 $O_k(L)$。固定次数 $d\ge m$ 的代数测试参数 $v$，其本原整系数最小多项式的首项系数记为 $a>0$。则 $av$ 是代数整数，且 $G(w)=a^{m-1}L A_R(w/a)$ 是整数多项式。若 $A_R\ne0$，则 $G(av)\ne0$，其域范数是非零整数。其余 $d-1$ 个共轭值均为 $O_{k,v}(L)$，故 $|A_R(v)|\gtrsim_{k,v}L^{-d}\ge c_{k,v}H^{-kd}$。

成对读数为 $-2^kx^k A_R(x^2)/(Q_R(x)Q_R(-x))$。固定 $x$ 时，正分母具有一致上下界，因此任一非零读数至少为 $H^{-kd}$ 量级。单次误差小于此间隙三分之一即可作出区分。

### 取消高度上界后的稳定性障碍

固定 $0<\tau_0<1$，并令有理参数取在 $[-\tau_0,\tau_0]$。取消高度上界后，少于 $m$ 个固定幅度的测试无法给出一致的稳定性模量。对给定的不足 $m$ 个测试参数，[实宽度的奇扰动构造](#ou-native-paired-arc-reciprocity)给出一个非互反多重集，使这些参数处的读数均为零。可从严格位于 $(-\tau_0,\tau_0)$ 内的互反参数出发，选足够小的扰动保持区间约束。所得多重集到符号对称多重集的瓶颈距离有固定正下界。逐点取有理近似后，读数趋零而距离保持正下界。对固定正噪声预算下不足 $m$ 次的确定性自适应测试，先沿全零记录收集其所选幅度，再取足够精确的有理近似，使这个全零记录在非互反输入上仍可出现。

取 $(0,1]$ 中任意 $m$ 个两两互异的固定幅度时，[实宽度的稳定性上界](#ou-native-paired-arc-reciprocity-stability) $O(\eta^{1/(k-1)})$也适用于有理宽度。对实参数的尖锐性族，其距离为 $h$ 量级，全部幅度的读数为 $O(h^{k-1})$。在区间内取误差为 $o(h^{k-1})$ 的有理参数近似。因读数分母在 $x\in[0,1]$ 一致为正，读数对参数一致 Lipschitz，所以所有读数仍为 $O(h^{k-1})$，距离仍为 $h$ 量级。

### 具有有理弧坐标的有限高度测试

已知 $H$ 时，也可选一对有理弧坐标，得到同样的保证间隙 $H^{-km}$。设 $LA_R$ 的系数绝对值至多为 $M_k L$。取偶数 $n\ge4$，使 $(n^2+1)^4>M_kH^k$ 且 $n\asymp_k H^{k/8}$。用单位有理坐标

$$
\cos\theta=\frac{n^2-1}{n^2+1},\qquad
\sin\theta=\frac{2n}{n^2+1}.
$$

另一点交换这两个坐标。幅度为 $x=\cos2\theta=(n^4-6n^2+1)/(n^2+1)^2$。分子与分母相差 $8n^2$，分母为奇数且与 $n$ 互素，故该分数已约尽。于是 $v=x^2$ 的最简分母为 $q=(n^2+1)^4$。若 $A_R\ne0$ 而 $A_R(v)=0$，有理根定理迫使 $q$ 整除 $LA_R$ 的首项系数，与系数绝对值至多为 $M_kH^k<q$ 矛盾。因此 $Lq^{m-1}A_R(v)$ 是非零整数，得到 $|A_R(v)|\ge (Lq^{m-1})^{-1}\gtrsim_k H^{-km}$。由于 $n\ge4$ 时 $x$ 有一致正下界，该间隙也适用于原成对读数。

## 小噪声下互反认证的最优成对弧幅度 {#ou-native-optimal-paired-arc-magnitudes}

设 $k=2m$，在[成对弧长模型](#ou-native-paired-arc-reciprocity)中取 $|\tau_j|\le\tau_0$，其中 $0<\tau_0<1$。写 $Q_R(x)=\prod_j(1+\tau_jx)$，用 $A_R(v)=(Q_R(x)-Q_R(-x))/(2x)$ 表示 $v=x^2$ 上的奇部商，并记 $a_{m-1}(R)$ 为其 $v^{m-1}$ 系数。原读数是

$$
F_R(\sqrt v)=-\frac{2^k v^m A_R(v)}{D_R(v)},\qquad D_R(v)=\prod_j(1-\tau_j^2v).
$$

在最多 $m$ 个配对查询和噪声上界 $\eta$ 下，我们求全零记录所容许的 $|a_{m-1}(R)|$ 的最优首阶上界。

对固定互异的 $0<v_1<\cdots<v_m\le1$，令

$$
C(V)=\sum_{i=1}^m\frac{1}{v_i^m\prod_{j\ne i}|v_i-v_j|}.
$$

当 $\eta\downarrow0$，全零记录容许的最大 $|a_{m-1}(R)|$ 为 $\eta(C(V)+o(1))/2^k$。全部固定 $m$ 点设计中的最小首阶系数为 $1/(2^kM_m)$，其中

$$
M_m=\min_{\substack{P\text{ 首一}\\\deg P=m-1}}\ \max_{0\le v\le1}v^m|P(v)|.
$$

最优设计可取加权极小多项式的 $m$ 个交替极值点，其中末点为 $1$。允许最多 $m$ 次确定性自适应查询时，首阶系数仍相同。$k=4$ 时可取 $v_2=1$、$v_1=2a/3$，其中 $a\in(0,1)$ 唯一满足 $1-a=4a^3/27$。

### 固定设计的首阶常数

由 $D_R(v_i)\le1$，全零记录给出 $v_i^m|A_R(v_i)|\le\eta/2^k$。Lagrange 插值的首项系数为 $\sum_i A_R(v_i)/\prod_{j\ne i}(v_i-v_j)$，所以得到上界。令 $P_V$ 在 $v_i$ 的值为 $v_i^{-m}\operatorname{sgn}\prod_{j\ne i}(v_i-v_j)$，其次数至多为 $m-1$，首项系数恰为 $C(V)$。

固定 $0<\delta<1$，取偶乘积 $Q_0$，使互异的非零 Cayley 参数成对，且离零够近，从而 $D_0(v)>1-\delta/2$ 在 $[0,1]$ 一致成立。取

$$
Q_\eta(x)=Q_0(x)+x\,\eta(1-\delta)P_V(x^2)/2^k.
$$

扰动的次数至多为 $2m-1$，常数项保持一。对充分小的 $\eta$，$Q_0$ 的所有实单根仍在互不相交的小区间内，且均在 $[-1/\tau_0,1/\tau_0]$ 外。因此 $Q_\eta$ 可分解为 $1+\tau_jx$ 的乘积，且 $|\tau_j|<\tau_0$。此时 $D_R(v)\ge1-\delta$ 一致成立，奇部商恰为 $\eta(1-\delta)P_V/2^k$。各读数符合噪声约束，其系数为 $\eta(1-\delta)C(V)/2^k$。让 $\delta\downarrow0$ 得尖锐常数。

### 加权交替与自适应查询

在 $m$ 个固定正点的权重值控制全部系数，故在首一多项式空间中有极小值，且 $M_m>0$。极小多项式的加权图像有 $m$ 个绝对值为 $M_m$ 的交替极值。若正负极值最多只构成 $m-1$ 段，则在相邻异号段之间各取一个根，构造次数至多为 $m-2$ 的多项式，使其在各极值处与原图像同号。极值集合落在 $(0,1]$ 的一个紧子区间，正负集合之间分离。减去这个多项式的充分小正倍数会严格降低加权范数，矛盾。$m=1$ 时唯一极值在 $v=1$ 处。$m\ge2$ 时，若 $m$ 个极值全在内部，$v^mP(v)$ 的导数会有 $m$ 个互异正根。但该导数除以 $v^{m-1}$ 的次数只有 $m-1$。故最末极值在 $v=1$ 处。

对任意 $V$，把首一极小多项式 $P_\star$ 代入首项系数公式可得 $1\le M_m C(V)$。在交替极值处各项同号，等号成立。$m=2$ 时，写极小多项式为 $v-a$，其内部加权极小点为 $v=2a/3$。内点与 $1$ 处的加权值大小相同、符号相反，给出所述三次等式。

任给确定性自适应策略，沿全零记录确定它所选的全部幅度。在上述乘积扰动中用 $P_\star/M_m$ 代替 $P_V$，得到对每个 $v\in[0,1]$ 都满足 $|F_R(\sqrt v)|\le\eta$ 的同一组宽度。它实现同一个全零记录，包括重复读数与提前停止。让 $\delta\downarrow0$，其系数逼近 $\eta/(2^kM_m)$。固定交替设计达到这个首阶常数。

## 四个宽度在两次有噪成对读数下的尖锐互反距离 {#ou-native-four-width-reciprocity-distance}

取四个正宽度，把它们的 Cayley 参数排序为 $\tau_1\le\tau_2\le\tau_3\le\tau_4$，并固定 $|\tau_j|\le\tau_0$、$0<\tau_0<1$。令 $d_{\rm rec}$ 为这组参数到符号对称多重集的瓶颈距离。对两个互异的平方弧幅度 $V=(v_1,v_2)$，其中 $v_1,v_2\in(0,1]$。记 $C(V)=\sum_{i=1}^2 [v_i^2\prod_{j\ne i}|v_i-v_j|]^{-1}$。则噪声预算 $\eta$ 下全零记录所容许的最大互反距离满足

$$
\lim_{\eta\downarrow0}\eta^{-1/3}
 \sup_{\substack{|\tau_j|\le\tau_0\\ |F_R(\sqrt{v_i})|\le\eta,\ i=1,2}}
 d_{\rm rec}
 =\left(\frac{C(V)}{128}\right)^{1/3}.
$$

对最多两次查询的确定性自适应策略，以上述全零记录半径来度量，最优首阶常数为 $(128M_2)^{-1/3}$。这里 $M_2=\min_a\max_{v\in[0,1]}v^2|v-a|$。固定设计 $v_2=1,\ v_1=2a/3$ 达到该常数，其中 $1-a=4a^3/27$。

### 四个实根的几何

实轴上的有序匹配给出瓶颈距离。因此到符号对称多重集的距离恰为 $\tfrac12\max\{|\tau_1+\tau_4|,|\tau_2+\tau_3|\}$。下界来自任一符号对称列表的对应和为零，取列表 $(\tau_i-\tau_{5-i})/2$ 即达到下界。设 $\mu=(\sum_i\tau_i)/4$、$t_i=\tau_i-\mu$。中心化的有序列表可写成

$$
(a-u,\,-a-v,\,-a+v,\,a+u),\qquad u\ge v\ge0,\quad u-v\ge2|a|.
$$

其互反距离为 $|a|$。平移回去使距离变化至多 $|\mu|$。记 $e_j$ 为第 $j$ 个初等对称多项式，直接乘出根多项式给出 $e_3(t)=2a(u^2-v^2)$，于是 $|e_3(t)|\ge8|a|^3$。当 $v=0,\ u=2|a|$ 时取等。例如 $a>0$ 时为 $(-a,-a,-a,3a)$。

### 固定幅度上界

由 $A_R(v)=e_1(\tau)+e_3(\tau)v$、互异幅度与正分母界，得到 $e_1(\tau)=O(\eta)$ 和 $|e_3(\tau)|\le C(V)\eta/16$。平移对 $e_3$ 的修正为 $2\mu e_2(t)+4\mu^3$，所以中心化系数仍为 $O(\eta)$。若某列输入的归一化距离有正下界，就有 $|a|\gtrsim\eta^{1/3}$，从而 $u^2-v^2=O(\eta^{2/3})$。再用 $u-v\ge2|a|$ 得 $u+v=O(\eta^{1/3})$。于是全部中心化根为这一量级，$e_3(t)=e_3(\tau)+o(\eta)$，且 $d_{\rm rec}=|a|+o(\eta^{1/3})$。四实根不等式给出上述首阶上界。归一化距离趋零的输入列直接满足上界。

### 匹配下界与自适应设计

对固定多项式 $P(v)=p_0+p_1v$，其中 $p_1>0$，取固定 $0<\delta<1$，令 $h=\eta^{1/3}$、$\mu=\eta(1-\delta)p_0/64$，并选择 $a$ 满足

$$
8a^3-12\mu a^2+4\mu^3=\eta(1-\delta)p_1/16.
$$

代入 $a=h b$ 并除以 $h^3$，左式在有界 $b$ 上一致趋于 $8b^3$。由连续性可取这里的实根，使 $b\to((1-\delta)p_1/128)^{1/3}$。取 $\tau=(-a,-a,-a,3a)+\mu$，充分小的 $\eta$ 保证它在允许的紧区间内。其初等对称系数给出 $A_R(v)=\eta(1-\delta)P(v)/16$，而 $D_R(v)=1+O(\eta^{2/3})$ 在 $[0,1]$ 一致成立。若 $v_i^2|P(v_i)|\le1$，各零读数合法，且归一化互反距离趋于 $((1-\delta)p_1/128)^{1/3}$。

对固定设计，取使[插值首项系数界](#ou-native-optimal-paired-arc-magnitudes)达到等号的多项式，此时 $p_1=C(V)$，再令 $\delta\downarrow0$。对任意确定性自适应策略，取 $P=P_\star/M_2$，其中 $P_\star=v-a$ 为加权极小多项式。于是每个 $v\in[0,1]$ 都有 $v^2|P(v)|\le1$。在固定松弛量 $\delta$ 与充分小的 $\eta$ 下，同一物理参数列表可实现全零记录，覆盖重复查询及提前停止。取 $p_1=1/M_2$ 得自适应下界。固定两点交替设计由前述上界达到该首阶常数。

## 任意固定偶数个实宽度的尖锐互反距离 {#ou-native-even-width-reciprocity-distance}

固定 $k=2m\ge4$ 和 $0<\tau_0<1$。在成对弧长模型中，排序后的 Cayley 参数 $\tau_j$ 位于 $[-\tau_0,\tau_0]$。有序匹配与达到等号的列表 $(\tau_i-\tau_{k+1-i})/2$ 给出到符号对称多重集的瓶颈距离 $d_{\rm rec}(\tau)=\tfrac12\max_i|\tau_i+\tau_{k+1-i}|$。令

$$
\mathcal B_k=\max\{d_{\rm rec}(t):t\in\mathbb R^k,\
e_1(t)=e_3(t)=\cdots=e_{k-3}(t)=0,\ |e_{k-1}(t)|=1\}.
$$

这个最大值存在、有限且为正。对 $(0,1]$ 中 $m$ 个固定互异平方幅度 $V=(v_1,\ldots,v_m)$，噪声预算 $\eta$ 下全零记录的尖锐互反半径满足

$$
\lim_{\eta\downarrow0}\eta^{-1/(k-1)}
\sup_{\substack{|\tau_j|\le\tau_0\\|F_R(\sqrt{v_i})|\le\eta,\ i\le m}}
d_{\rm rec}(\tau)
=\mathcal B_k\left(\frac{C(V)}{2^k}\right)^{1/(k-1)}.
$$

这里 $C(V)=\sum_i[v_i^m\prod_{j\ne i}|v_i-v_j|]^{-1}$。允许最多 $m$ 次确定性自适应查询时，最优首阶常数与固定交替设计相同，为 $\mathcal B_k(2^k M_m)^{-1/(k-1)}$，其中 $M_m$ 为首一 $m-1$ 次多项式在权重 $v^m$ 下的极小一致范数。半径始终指沿全零记录的上确界，也允许策略依赖 $\eta$。$k=4$ 的[四实根计算](#ou-native-four-width-reciprocity-distance)给出 $\mathcal B_4=1/2$，固定设计常数为 $(C(V)/128)^{1/3}$。

对任意偶数个宽度，[极值计算](#ou-native-even-width-exact-extremizers)用 Chebyshev 多项式的根给出几何常数。六宽度与八宽度的常数分别化为 $3/(2\cdot216^{1/5})$ 与 $(\sqrt7-1)/24^{3/7}$。

### 两个远根与小噪声集中

写 $P_\tau(z)=\prod_j(z-\tau_j)$。因 $k$ 为偶数，$P_\tau(-z)$ 的根是反射后的多重集。设 $h=\eta^{1/(k-1)}$。若在固定紧区间中的一列 $\tau$ 的所有奇数阶初等对称系数为 $O(\eta)$，且 $r=\max_j|\tau_j|$ 满足 $r/h\to\infty$，则经子序列，$\tau/r$ 趋于最大绝对值为一的有序列表。每个奇数阶系数都满足

$$
e_j(\tau/r)=O(h^{k-1}/r^j)=o(1),\qquad j\le k-1 .
$$

故极限根多项式为偶多项式，至少有一对非零根。任一极限根值之外至少还有两个根。非零根值的重数至多为 $k/2$，零值的重数至多为 $k-2$。

固定 $\epsilon>0$，将 $P_\tau$ 相邻间距至多为 $2\epsilon h$ 的根归在同一簇。为每一簇画一个复矩形，其实区间向外各延伸 $\epsilon h$，虚部上下限为 $\pm\epsilon h$。边界上到任何原根的距离至少为 $\epsilon h$。每个矩形除以 $r$ 后趋于某一个极限根值，所以其边界上至少有两个因子距离为 $\gtrsim r$。于是

$$
|P_\tau(z)|\gtrsim_\epsilon h^{k-2}r^2,\qquad
|P_\tau(z)-P_\tau(-z)|\lesssim\eta |z|\lesssim h^{k-1}r .
$$

后一界来自固定区间及小奇系数。因为 $r/h\to\infty$，前者最终严格更大。Rouché 定理给出每个矩形内原根与反射根数相同。因此 $d_{\rm rec}(\tau)=O_k(\epsilon h)$。令 $\epsilon$ 任意小可知 $d_{\rm rec}(\tau)/h\to0$。

在定义 $\mathcal B_k$ 的约束集上，同一论证说明当 $r\to\infty$ 时距离趋零。仍除以 $r$ 得到对称极限和两个远根，改用大小固定为 $\epsilon$ 的矩形。精确奇差为 $|P_t(z)-P_t(-z)|=2|z|$，边界比较成为 $\gtrsim_\epsilon r^2$ 对 $O(r)$。为证正性，从根互异且两两成对的首一偶多项式出发，加上 $z$ 的小非零倍数。实单根全部保留，缩放后可使 $|e_{k-1}|=1$，而根组的互反距离为正。因距离连续且约束集闭，最大值在某个有界子集达到。

### 固定设计上界

由 $D_R(v)=\prod_j(1-\tau_j^2v)\le1$，全零记录给出 $v_i^m|A_R(v_i)|\le\eta/2^k$，其中 $A_R(v)=e_1(\tau)+e_3(\tau)v+\cdots+e_{k-1}(\tau)v^{m-1}$。固定逆 Vandermonde 矩阵使全部奇系数为 $O(\eta)$，而 Lagrange 插值给出 $|e_{k-1}(\tau)|\le C(V)\eta/2^k$。若归一化距离有正下界，两个远根的论证迫使 $r=O(h)$。取 $\tau/h$ 的子序列极限。对奇数 $j\le k-3$，除以 $h^j$ 后界为 $O(h^{k-1-j})$，故这些极限系数为零。最高奇系数的绝对值至多为 $C(V)/2^k$。若也为零，极限组对称。否则把它缩放到 $\mathcal B_k$ 的约束集，即得上界。这样覆盖所有子序列，也给出上确界的上界。

### 实根逼近与匹配下界

实现 $\mathcal B_k$ 的组可能有重根，但可保持其全部奇系数，将它逼近为互异实根组。若 $P$ 的根全实，且 $c\ne0$ 为实数，则 $P+cP'$ 的根仍全实。旧根重数从 $s$ 降到 $s-1$。其余根满足 $P'/P=-1/c$，左侧的倒数差之和严格递减，在每个内部间隙及一侧外区间各有一个单根。反复应用 $1-\lambda^2\partial_z^2=(1-\lambda\partial_z)(1+\lambda\partial_z)$，至多 $k$ 次即消除全部重数。该算子保持奇偶性并固定奇部 $\pm z$。令 $\lambda\downarrow0$ 即得保持奇系数的实单根逼近。

固定满足 $v_i^m|B(v_i)|\le1$ 且首项系数 $b_{m-1}=C(V)>0$ 的多项式 $B(v)=\sum_{j=0}^{m-1}b_jv^j$，取其为各插值项同号的多项式。固定 $0<\delta<1$。必要时反射实单根逼近组，然后缩放，使唯一的非零奇系数为 $e_{k-1}=(1-\delta)b_{m-1}/2^k$。其距离可任意接近 $\mathcal B_k[(1-\delta)b_{m-1}/2^k]^{1/(k-1)}$。保持对应首一多项式的偶系数，把各阶 $2j+1<k-1$ 的奇初等对称系数改为 $(1-\delta)b_jh^{k-2-2j}/2^k$。这些改动趋零。参照根互异且全实，所以扰动多项式仍有互异实根，并趋于参照根。把根乘以 $h$ 后得到紧区间内的实际参数，且

$$
A_R(v)=\eta(1-\delta)B(v)/2^k,\qquad D_R(v)=1+O(h^2)
$$

在 $[0,1]$ 一致成立。原成对读数公式使指定的零读数在充分小的 $\eta$ 下合法。除以 $h$ 的互反距离趋于选定参照组的距离。让逼近误差和 $\delta$ 充分小，得到匹配的固定设计下界。

对任意确定性自适应策略，用 $B=P_\star/M_m$ 取代固定设计多项式，其中 $P_\star$ 为首一加权极小多项式。这样首项系数为 $1/M_m$，且每个 $v\in[0,1]$ 都有 $v^m|B(v)|\le1$。同一个实际参数组可实现全部查询的全零记录，包括重复查询和提前停止。因此下界对策略一致。固定交替设计满足 $C(V)=1/M_m$，由固定设计上界达到该首阶常数。

### 任意偶数个宽度的精确极值组 {#ou-native-even-width-exact-extremizers}

$\mathcal B_{2m}$ 的每个极值组恰有 $m$ 个互异非零根。按绝对值递增排序，重数依次为 $3,2,\ldots,2,1$，符号交替。把最大绝对值归一化为一，令 $p=(2m-1)^{-2}$、$h=(1-p)/4$、$b=(1+p)/2$。各根的平方为 $p$、$1$ 及下列多项式在 $(p,1)$ 中的 $m-2$ 个根。

$$
U_{m-1}\!\left(\frac{x-b}{2h}\right)
 +\frac{m}{m-1}U_{m-2}\!\left(\frac{x-b}{2h}\right).
$$

这里 $U_j$ 是第二类 Chebyshev 多项式。将所得根组按实数顺序排序，记为 $t^\star$。两种起始符号给出互相反射的列表。精确的几何常数为

$$
\mathcal B_{2m}
=\frac{d_{\rm rec}(t^\star)}
 {\big(2\sqrt{m/(m-1)}\,h^{m-1/2}\big)^{1/(2m-1)}}.
$$

该式也给出 $\mathcal B_{2m}$ 的代数性。下面用奇矩消失约束重根结构，再用多项式 Pell 恒等式确定根的位置。

#### 奇矩约束与不同根的数目

可行根组的首一多项式写成 $P(z)=A(z^2)+cz$，其中 $c=-e_{2m-1}\ne0$。由 $P(-z)-P(z)=-2cz$，非零根及其反数不能同时出现。若零是根，由 $P'(0)=c$ 可知它为单根。记互异根为 $a_i$、对应重数为 $n_i$、互异的根平方为 $x_i$。固定 $e_{2m-1}$ 的符号后，Newton 恒等式把约束化为

$$
\sum_i n_i a_i x_i^j=0\quad(0\le j\le m-2),\qquad
\sum_i n_i a_i x_i^{m-1}=\mu,\quad \mu=(2m-1)e_{2m-1}.
$$

在每个奇数次数，含有较低奇数阶对称系数或奇数阶幂和的项都消失，故可逐阶得到上述等价关系。互异的非零根至少有 $m$ 个。若少于 $m$ 个，最低若干阶齐次矩方程在非零权重 $n_i a_i$ 上构成可逆的 Vandermonde 系统，迫使 $\mu=0$。

在极值组中选一对反向位置，使其根之和的绝对值达到正最大值。若有至少 $m+2$ 个互异根，可选另外 $m$ 个根作为隐函数定理的求解变量。Jacobi 矩阵的元素为 $(2j+1)n_i x_i^j$，由于各根平方互异，该矩阵可逆。沿两个方向之一移动所选的一个根，同时解出另外 $m$ 个根。各根的顺序与重数保持，所选配对和的绝对值会沿一个方向增大。即便只有 $m+1$ 个互异根，只要该对使用同一个根值两次，也可用相同论证排除。

设恰有 $m+1$ 个互异根，记 $D_i=\prod_{\ell\ne i}(x_i-x_\ell)$。对 $X^j$ 做 Lagrange 插值并取首项系数，可得 $\sum_i x_i^j/D_i=0$（$j<m$）及 $\sum_i x_i^m/D_i=1$。由矩方程和一维零空间，有 $n_i a_i=\mu(x_i-\lambda)/D_i$，其中 $\lambda$ 为某个实数。矩约束的切向量可取 $v_i=1/(n_iD_i)$。若达到正最大绝对和的反向配对含互异根 $a_i,a_j$，驻点条件给出 $v_i+v_j=0$。若两根均非零，乘以非零因子 $x_i-\lambda,x_j-\lambda$ 得 $(a_i+a_j)(a_ia_j-\lambda)=0$，故 $a_ia_j=\lambda$。若一个根为零，权重公式直接给出 $\lambda=0$。

#### 由奇矩确定重数

把互异的非零根写成 $\epsilon_i r_i$，其中 $0<r_1<\cdots<r_s$ 且 $\epsilon_i=\pm1$。在 $(0,r_s)$ 上定义取整数值的阶梯函数 $g(t)=\sum_{r_i>t}\epsilon_i n_i$。逐段积分给出 $\int_0^{r_s}g(t)t^{2j}\,dt=0$（$0\le j\le m-2$）。略去零值区间后，$g$ 至少变号 $m-1$ 次。否则可在每处变号的边界或中间的零值区间选择一点，将其平方作为多项式的根。选定总符号后，这个以 $t^2$ 为变量、次数不超过 $m-2$ 的多项式在各非零区间与 $g$ 同号，积分严格为正，产生矛盾。

记相继的阶梯值为 $g_1,\ldots,g_s$，末尾补 $g_{s+1}=0$，则 $g_i-g_{i+1}=\epsilon_i n_i$。当 $s=m$ 时，全部 $m$ 个阶梯值非零且正负交替，故非零根的总重数是 $|g_1|+2\sum_{i=2}^m|g_i|$。无零根时，各阶梯值的绝对值必为 $2,1,\ldots,1$，对应重数 $3,2,\ldots,2,1$。另有单根零时，各绝对值均为一，对应非零根的重数 $2,\ldots,2,1$。

现有 $m+1$ 个互异非零根。直到末尾的零值，总变差为 $2m$。若 $m+1$ 个非零阶梯值全部交替，总变差至少为 $2m+1$。若各阶梯值均非零，仅有一对相邻阶梯同号。以 $m$ 段单位幅值的交替符号段为基准，变差为 $2m-1$。若这一对同号的阶梯不在首段，记其互异的绝对值为 $u,v$，该段贡献 $u+|u-v|+v=2\max(u,v)$，其中异号边的变差按两端绝对值分配。它比单位幅值情形至少多二，故同号对只能位于首段。由 $|u-v|+v\le2$ 得 $u=2,v=1$，其余绝对值均为一，根的重数为 $1,2,\ldots,2,1$。

若一个阶梯值为零，其余 $m$ 段交替。若零在开头，总变差为 $2\sum_{g_i\ne0}|g_i|$，故各非零阶梯值的绝对值均为一，根的重数仍为 $1,2,\ldots,2,1$。若零在内部，交替非零阶梯的总变差不变，故首段绝对值为二，其余非零段绝对值为一。在零值处分开的两次跳跃同号，所以相应的相邻实根同号。由于 $D_i$ 按根平方递增时变号，权重公式迫使 $\lambda>0$。首段给出多数符号的 $m+1$ 个根和少数符号的 $m-1$ 个根，因此反向位置中只有中央一对同号。绝对值最小的根具有多数符号。若零值紧随首段，该根的重数为二，否则为三。多数符号为正时，中央两项是最先出现的两个正根，均是这个根的副本。多数符号为负时，由反射得到同样结论。由 $\lambda>0$，极值配对必须同号，而极值配对又必须使用互异值，因此排除内部有零值的情形。故尚待判断的无零根情形只剩重数 $1,2,\ldots,2,1$。

#### 平方变量中的多项式

对剩余的情形，取适当端点 $p<q$ 及首一的 $m-1$ 次多项式 $B$，在 $x=z^2$ 中展开 $P(z)P(-z)$，得到

$$
A(x)^2-c^2 x=(x-p)(x-q)B(x)^2 .
$$

恰有 $m$ 个互异根时，$p,q$ 是最小与最大的根平方，$B$ 在 $p$ 有一个根，在 $(p,q)$ 有 $m-2$ 个根。有 $m+1$ 个互异非零根时，端点仍为最小与最大的根平方，且 $B$ 的根均在内部。有 $m+1$ 个互异根且其中一个为零时，取 $p=0$，$q$ 为最大的根平方，$B$ 的根也都在内部。

令 $h=(q-p)/4$、$b=(p+q)/2$、$x(w)=b+h(w+w^{-1})$、$S(w)=h(w-w^{-1})$。Laurent 多项式 $G(w)=A(x(w))+S(w)B(x(w))$ 的最高指数为 $m$，其系数为 $C=2h^m$，且 $G(w)G(w^{-1})=c^2x(w)$。若 $\ell$ 是 $G$ 的最低指数，乘积的最高指数为 $m-\ell$，由两个端点指数的系数相乘得到非零项。故 $\ell=m-1$，从而 $G(w)=Cw^{m-1}(w+\kappa)$。比较系数得 $c^2h=C^2\kappa$ 及 $b/h=\kappa+\kappa^{-1}$，其中 $\kappa>0$。令 $y=(x-b)/(2h)$，将两式 $G(w)$ 与 $G(w^{-1})$ 相加或相减，得到

$$
A(x)=C[T_m(y)+\kappa T_{m-1}(y)],\qquad
B(x)=h^{m-1}[U_{m-1}(y)+\kappa U_{m-2}(y)],\qquad
|c|=2\sqrt{\kappa}\,h^{m-1/2}.
$$

其中 $T_j$ 是第一类 Chebyshev 多项式。若 $B(p)=0$，由 $x'(-1)=S(-1)=0$ 可知 $G'(-1)=0$，从而 $\kappa=m/(m-1)$，又由 $b/h=\kappa+\kappa^{-1}$ 得 $p/q=(2m-1)^{-2}$。若 $B$ 的所有根都在内部，$B(p)$ 的符号为 $(-1)^{m-1}$。由 $U_j(-1)=(-1)^j(j+1)$ 得 $\kappa<m/(m-1)$。当 $p=0$ 时，$b/h=2$ 给出 $\kappa=1$。

#### 排除 $m+1$ 个互异根的情形

有 $m+1$ 个互异根时，令 $H(x)=2xA'(x)-A(x)$，则 $H(x)=(2m-1)(x-\lambda)B(x)$。事实上 $H(z^2)=zP'(z)-P(z)$ 在每个非零根处的消失阶比其重数少一，给出因子 $B$。对于余下的根，记 $p_j=\sum_i n_i a_i^j$。由 Lagrange 插值得 $p_{2m+1}=\mu(\sum_i x_i-\lambda)$，其中 $\sum_i x_i^{m+1}/D_i=\sum_i x_i$ 来自将 $X^{m+1}$ 对 $\prod_i(X-x_i)$ 取余。由低阶奇数约束、$p_2=-2e_2$ 和 Newton 恒等式，又有 $p_{2m+1}=-(2m+1)e_2e_{2m-1}$。比较 $H$ 中 $x^{m-1}$ 的系数 $(2m-3)e_2$，并用 $\sum_i n_i x_i=-2e_2$，可得余下的根为 $\sum_i x_i+(2m+1)e_2/(2m-1)=\lambda$。

在这两种情形下，$B$ 的最小根可写为 $x=b-2h\cos\phi$，其中 $0<\phi<\pi/m$。Chebyshev 组合在 $y=-1$ 的符号是 $(-1)^{m-1}$，在 $y=-\cos(\pi/m)$ 则只剩 $U_{m-2}$ 项，符号是 $(-1)^{m-2}$。所有根均在内部，故最小根落在这两点之间。其方程是 $\sin(m\phi)=\kappa\sin((m-1)\phi)$。于是

$$
\sqrt{x/q}=\frac{|1-\kappa e^{i\phi}|}{1+\kappa}
=\frac{\sin\phi}{\sin((m-1)\phi)+\sin(m\phi)}
>\frac1{2m-1}.
$$

中间等号来自 $\sin((m-1)\phi)-e^{i\phi}\sin(m\phi)=-e^{im\phi}\sin\phi$。把 $\sin(j\phi)/\sin\phi$ 写成 $j$ 个单位复数之和，在这里当 $j\ge2$ 时其绝对值严格小于 $j$，得到最后的严格下界。

无零根时，平方恒等式在 $0$ 给出 $|A(0)/B(0)|=\sqrt{pq}$，故由 $H(0)=-A(0)$ 得 $|\lambda|=\sqrt{pq}/(2m-1)$。任意两个互异根的绝对值之积至少为 $\sqrt{p x}$，严格大于 $|\lambda|$。有零根时，$\lambda=0$ 迫使达到最大绝对和的一对包含零。零处的插值分母满足 $|D_0|=q|B(0)|=4h^m$。对非零根有 $n_iD_i=\mu a_i$，故与零根的切向导数抵消会要求 $|a_i|=|D_0|/|\mu|=\sqrt q/(2m-1)$，小于最小非零根的绝对值。两种情形都无法取到极值。

由前文的正最大值及其可达性，极值组恰有 $m$ 个互异根。平方多项式确定唯一归一化的根平方，$c$ 的符号决定反射，阶梯值确定重数与交替符号。将 $|c|$ 缩放到一，便得到精确常数及全部取等情形。

#### 六宽度与八宽度 {#ou-native-six-width-reciprocity-distance}

当 $m=3$ 时，绝对值从小到大为 $1/5,4/5,1$。缩放并反射后，极值组为 $(-5,-1,-1,-1,4,4)$，给出 $d_{\rm rec}=3/2$、$|e_5|=216$，故 $\mathcal B_6=3/(2\cdot216^{1/5})$。

当 $m=4$ 时，Chebyshev 组合为 $(y+1)(24y^2-8y-4)/3$。两个内部绝对值为 $r_2=(2\sqrt7-1)/7$ 与 $r_3=(2\sqrt7+1)/7$。极值组可写为 $(-1,-r_2,-r_2,1/7,1/7,1/7,r_3,r_3)$。由 $r_2>3/5$、$4/5<r_3<1$，最大绝对反向配对和为 $r_2-1/7$。由 $|c|$ 的公式有 $7|e_7|^{1/7}=24^{3/7}$，所以 $\mathcal B_8=(\sqrt7-1)/24^{3/7}$。

#### 趋近极值时的宽度与读数 {#ou-native-paired-width-extremizing-readings}

固定设计 $V$，写 $h=\eta^{1/(k-1)}$、$L=(C(V)/2^k)^{1/(k-1)}$。设一列与全零记录相容的参数满足 $d_{\rm rec}(\tau)/h\to L\mathcal B_k$。则 $\tau/h$ 逼近两个互为反射的 Chebyshev 极值组，缩放满足 $|e_{k-1}|=L^{k-1}$。当 $\eta$ 充分小时，各节点真实成对读数的绝对值为 $\eta(1+o(1))$，符号按节点递增的顺序交替。

两个远根的论证迫使 $\tau/h$ 保持有界。每个极限组的低阶奇数系数消失，且 $|e_{k-1}|\le L^{k-1}$。其距离为 $L\mathcal B_k>0$，故由齐次性，此系数界必须取等。取等情形的分类确定了每个极限组，因此缩放后的参数逼近上述两个极值组。

记 $\gamma_i=[v_i^m\prod_{j\ne i}(v_i-v_j)]^{-1}$、$\alpha_i=2^k v_i^m A_R(v_i)/\eta$。全零相容性给出 $|\alpha_i|\le D_R(v_i)\le1$，而插值给出 $2^k e_{k-1}(\tau)/\eta=\sum_i\gamma_i\alpha_i$，其绝对值趋于 $C(V)=\sum_i|\gamma_i|$。令 $s=\operatorname{sgn}(e_{k-1}(\tau))$，则差值为 $\sum_i|\gamma_i|(1-s\,\operatorname{sgn}(\gamma_i)\alpha_i)$。各项非负而总和趋于零，故 $\alpha_i=s\,\operatorname{sgn}(\gamma_i)+o(1)$。由 $D_R(v_i)\to1$ 和读数公式，$F_R(\sqrt{v_i})/\eta=-s\,\operatorname{sgn}(\gamma_i)+o(1)$。插值因子的符号交替。

#### 物理宽度的对数距离 {#ou-native-paired-log-width-distance}

在物理坐标中，用 $\log r$ 坐标下到互反宽度组的瓶颈距离。有序匹配给出

$$
d_{\log}(R)=\tfrac12\max_i|\log r_i+\log r_{k+1-i}| .
$$

同一宽度范围内，一组最近的互反宽度为 $\sqrt{r_i/r_{k+1-i}}$。对数保持顺序，互反变成取负，达到最小距离的对数坐标由对应反向位置的对数半差给出。

固定 $V$ 时，对数距离的尖锐首阶常数为 $2L\mathcal B_k$。由 $\log r_i=2\operatorname{artanh}\tau_i$ 和中值定理，有 $d_{\log}\le 2d_{\rm rec}/(1-\tau_0^2)$。因此，若一列参数的 $d_{\log}/h$ 有正下界，集中性给出 $\max_i|\tau_i|=O(h)$，从而 $d_{\log}=2d_{\rm rec}+O(h^3)$。这给出上界，集中在原点附近的下界构造达到这一常数。对确定性自适应设计，统一下界构造同样满足 $\max_i|\tau_i|=O(h)$，固定交替设计达到上界。因此，对数距离的最优自适应常数也是 Cayley 距离下的两倍。

#### 宽度数增大时的最优常数 {#ou-native-large-even-width-design}

令 $N=2m-1$，设 $\rho$ 为 $\tan\rho=\rho$ 在 $(\pi,3\pi/2)$ 中的唯一解。几何常数及最优首阶误差常数 $K_m=\mathcal B_{2m}(2^{2m}M_m)^{-1/N}$ 满足

$$
N\mathcal B_{2m}\longrightarrow \sqrt{1+\rho^2}-1,\qquad
N K_m\longrightarrow \frac{8}{3\sqrt3}\big(\sqrt{1+\rho^2}-1\big).
$$

先固定 $m$ 取小噪声极限得到 $K_m$，再令 $m$ 趋于无穷。

记极值组各绝对值为 $0<r_1<\cdots<r_m=1$。在按实数排序的列表中从最外一对向内配对。只出现一次的 $r_m$ 与一个 $r_{m-1}$ 配对，剩下的一个 $r_{m-1}$ 再与一个 $r_{m-2}$ 配对，依次继续，直至一个 $r_2$ 与三个 $r_1$ 中的一个配对。其余两个 $r_1$ 构成中央一对，故 $2d_{\rm rec}(t^\star)=\max(2r_1,r_{j+1}-r_j:1\le j<m)$。

在 Chebyshev 表达式中令 $y=-\cos\phi$、$u=N\phi/2$，各绝对值为函数 $r(u)=\sqrt{N^{-2}+(1-N^{-2})\sin^2(u/N)}$ 的取值。两端对应 $u=0,N\pi/2$。内部根满足 $\sin(m\phi)=\frac{m}{m-1}\sin((m-1)\phi)$。在 $0<u<N\pi/2$ 上，$\cos(\phi/2)>0$，原方程也排除 $\cos u=0$，所以可化为 $\tan u=N\tan(u/N)$。对 $j=1,\ldots,m-2$，由左端点的符号和右端点的极点可知每个区间 $(j\pi,(j+1/2)\pi)$ 中至少有一解 $u_j$。根的总数为 $m-2$，故这些解给出全部内部根。

由 $N\tan(u_j/N)\ge u_j\ge\pi$，相位 $u_j-j\pi$ 至少为 $\arctan\pi$，且小于 $\pi/2$。右端点在指标 $m-1$ 的相位为 $\pi/2$。除首个间隔外，其余 $u$ 间隔至多为 $C=3\pi/2-\arctan\pi$。由 $r(u)\ge\sqrt{1-N^{-2}}\sin(u/N)$ 得 $0\le r'(u)\le1/N$，故其余绝对值间隔至多为 $C/N$。

当 $N\to\infty$，$N\tan(u/N)$ 在 $[\pi,3\pi/2]$ 上一致趋于 $u$。$u_1$ 的极限点不能落在有极点的右端点或不满足极限方程的左端点，而 $\tan u-u$ 在内部严格递增。故 $u_1\to\rho$，且 $N(r(u_1)-r(0))\to\sqrt{1+\rho^2}-1$。此极限大于 $2$ 和 $C$。具体地，由 $\rho=\pi+\arctan\rho$ 及 $\pi>3$ 得 $\rho>3\pi/2-1/3$，又有 $C<22/7+1/3$。结合 $157/50<\pi$ 和有理数不等式 $1+(3\cdot157/100-1/3)^2>(1+22/7+1/3)^2$ 即得严格比较。因此当 $m$ 充分大时，瓶颈距离由最小两个绝对值的间隔决定。最后，$|e_{2m-1}(t^\star)|^{1/N}=(2\sqrt{m/(m-1)})^{1/N}\sqrt{(1-N^{-2})/4}\to1/2$。这给出几何极限。

为求最优设计的极限，令 $n=m-1$，记 $J_m$ 为首一 $n$ 次多项式中 $\|x^mP\|_{L^2([0,1])}$ 的最小值。多项式

$$
Q_n(x)=\frac{x^{-2m}}{n!}\frac{d^n}{dx^n}\big[x^{2m+n}(x-1)^n\big]
$$

的首项系数是 $L=\binom{2m+2n}{n}$。对低次多项式分部积分 $n$ 次，得到权重 $x^{2m}$ 下的正交性。方括号中的多项式在两端的消失阶均至少为 $n$，故所有边界项消失。对 $Q_n$ 本身分部积分，得到 $\int_0^1 x^{2m}Q_n(x)^2\,dx=L\int_0^1 x^{2m+n}(1-x)^n\,dx=1/(2m+2n+1)$。于是首一极小多项式是 $Q_n/L$，并有 $J_m=1/(\sqrt{4m-1}\binom{4m-2}{m-1})$。

对 $[0,1]$ 上任意次数至多为 $N$ 的多项式 $R$，Markov 不等式给出 $\|R'\|_\infty\le2N^2\|R\|_\infty$。距 $|R|$ 最大值点至多 $1/(4N^2)$ 时，绝对值至少为最大值的一半。即使最大值在端点，该邻域与 $[0,1]$ 的交的长度也至少为 $1/(4N^2)$。因此 $\|R\|_\infty\le4N\|R\|_2$。取 $R=x^mQ_n/L$，再用 $\|R\|_2\le\|R\|_\infty$，得到 $J_m\le M_m\le4NJ_m$。Stirling 公式给出 $M_m^{1/N}\to\sqrt{27}/16$，结合 $2^{2m/N}\to2$ 即得 $K_m$ 的极限。

#### 有界误差下的尖锐检验间隔 {#ou-native-paired-reciprocity-testing}

固定 $m\ge2$、同样的 Cayley 参数范围及错误概率预算 $0\le\beta<1/2$。用至多 $m$ 次成对读数检验符号对称性，备择条件为 $d_{\rm rec}(\tau)\ge\delta$。在幅度 $\sqrt v$ 的读数是 $F_\tau(\sqrt v)+e(v)$，其中 $e$ 的绝对值不超过 $\eta$，并独立于检验的随机数选定。令 $\delta_\star(\eta,\beta)$ 为允许两种错误概率都一致不超过 $\beta$ 的正间隔下确界。确定性或随机自适应查询都具有如下尖锐极限。

$$
\lim_{\eta\downarrow0}\eta^{-1/(2m-1)}\delta_\star(\eta,\beta)
=2^{1/(2m-1)}K_m.
$$

上界取 $m$ 个最优固定交替幅度。若收到的每个读数绝对值都不超过 $\eta$，便接受符号对称。符号对称组的成对读出为零，故原假设下始终接受。若接受某组参数，由三角不等式，每个固定幅度上都有 $|F_\tau(\sqrt{v_i})|\le2\eta$。严格大于此可行集半径的间隔都允许零错误检验。预算 $2\eta$ 下的固定设计半径给出所述首阶常数。

下界用预算 $2\eta$ 的全零记录一致构造。对每个 $\varepsilon>0$ 和充分小的 $\eta$，构造给出同一个 $\tau^\eta$，对所有 $v$ 同时满足 $|F_{\tau^\eta}(\sqrt v)|\le2\eta$，并且 $d_{\rm rec}(\tau^\eta)\ge(K_m-\varepsilon)(2\eta)^{1/(2m-1)}$。取任意对称组，在原假设下使用固定误差函数 $F_{\tau^\eta}(\sqrt v)/2$，在备择下使用相反的误差函数。两函数都满足误差预算，且在所有允许幅度的回答完全一致。固定任意随机种子，查询序列与判决相同，包括重复查询和提前停止。两种错误概率之和为一，故无法同时不超过 $\beta$，得到匹配下界。

中点构造使用预先选定的误差函数。上界只要求每次读数满足绝对误差预算。因此，误差允许依赖先前查询及回答时，同一极限仍成立。

若用[对数距离](#ou-native-paired-log-width-distance)衡量分离，尖锐常数为 $2^{1+1/(2m-1)}K_m$。接受规则使用预算 $2\eta$ 下的固定设计对数半径。不可区分构造中的备择参数满足 $\max_i|\tau_i|=O(\eta^{1/(2m-1)})$，所以其对数距离的首阶项是 Cayley 距离首阶项的两倍。

分离谱带上的条件平均保留尖锐配对宽度律，并可用于有限尺度的 ζ 谱。 [谱带读数](appendix-g-paired-reciprocity-spectral-bands.md#ou-native-paired-reciprocity-spectral-bands)
