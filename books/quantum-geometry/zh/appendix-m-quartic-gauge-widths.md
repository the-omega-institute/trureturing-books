# 四次源的规范宽度与位置歧义

[典范乘积的热读出与规范校准](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction)先给出了精确零规范的五次源构造。这里整体展开相邻的四次源比较：允许分别未知的小规范后，两个完整读数的歧义如何随规范半宽变化？以下均为完整手工推导，无新增 Lean 验证；真实 $\Xi$ 的单重性仍开放。

固定互异实数 $x_1,x_2$ 与正 $y,t,C_0$ 后再选源。沿用有限高斯热算子 $T_t$，并记

$$
\begin{aligned}
\mu&=(x_1+x_2)/2,&d&=|x_2-x_1|/2>0,\\
h&=2(y^2-d^2),&k&=(d^2+y^2)^2,\\
S&=\sqrt{h^2+12k},&\sigma&=(S-h)/6,&\rho&=(S+h)/2.
\end{aligned}
$$

因 $S>|h|$，$\rho,\sigma>0$，且 $\rho-3\sigma=h$、$\rho\sigma=k$。局部探针多项式为 $B_*(u)=u^4+hu^2+k=[(u-d)^2+y^2][(u+d)^2+y^2]$。取 $P(u)=u^3+Bu+C$、$Q(u)=u^2+Du+E$，在基点 $(B,C,D,E)=(-\rho-6t,0,0,-\sigma-2t)$，热像为 $u^3-\rho u$、$u^2-\sigma$，其 Wronskian 恰为 $B_*$。两者在 $\pm d+iy$ 均非零，因为 $u\ne0$ 且 $\operatorname{Im}(u^2-\rho)=\operatorname{Im}(u^2-\sigma)=\pm2dy\ne0$。下述余式映射均取热 Wronskian 模 $B_*$ 的升幂四个系数。正宽度与 $\beta>2$ 的构造容许任意固定正 $t$；端点分类另保留原始短时窗。

## 实根源的精确构造 {#sec-appm-quartic-gauge-constructions}

**任何正宽度规范区间都容许四次歧义。** 固定互异 $x_1,x_2$ 与正 $y,t,C_0,\alpha$，令 $\varepsilon=1/R$、$V=1+\varepsilon u$，去掉平衡根后改取

$$
\begin{aligned}
F_s(z)&=zP(z-R),&F_m(z)&=z^2Q(z-R),\\
G_s(u)&=VP(u)=\varepsilon F_s(R+u),&G_m(u)&=V^2Q(u)=\varepsilon^2F_m(R+u).
\end{aligned}
$$

在 $\varepsilon=0$，这些因子对每个邻近系数组仍等于 $P,Q$，故其余式映射恰有[校准页局部构造](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction)中已算出的 $W_0,J$。隐函数定理求解这张新的四次映射，不沿用五次分支的正参数系数。同一严格符号区间与次数计数在固定 $[-A,A]$ 内给出三根、两根局部单实根；$R>2A$ 时物理非零根全正且大于 $R/2$。下方共同预算与热传递证明便给出相反原点标签、同属 $(-\alpha,\alpha)$ 的两个规范，以及每个充分大中心的完整读数相等。这种所有非零根为正的比较仍与下一分支不同。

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

末行是同一多项式的有限因子分解，没有在加热前引入额外指数。取 $D_s/R^2\le\min(C_0,1/(4y^2))$，两源的逆平方预算和单重类的归一化尾界均成立。实际初始对数导数 $F_i'/F_i=m_i/z+\sum1/(z-r)$ 及 $|iy-r|\ge|r|$ 给出原始读出界 $1+L_sy/R$、$2+4y/R$；再取 $R\ge L_s/(C_0y)$，二者均小于 $K=2+C_0y^2$。剥去规范后的 $f_i=e^{-a_i z}F_i$ 另由 $1/(iy-r)+1/r=iy/[r(iy-r)]$ 满足 $|-yf_i'(iy)/f_i(iy)|\le m_i+C_0y^2\le K$。因此任意原始短时窗中的正 $t$ 都可在选源前固定。

正根分支有 $-\alpha<a_i<0$，只需再取 $R\ge6/\alpha$；校准页中精确的 $S_P,S_Q$ 逆根和公式给出 $(Ra_s,Ra_m)\to(-3,-2)$。新分支每个有界局部根 $r$ 满足 $R/(R+r)\to1$，负根 $-R$ 贡献 $-1$，故 $(Ra_s,Ra_m)\to(-1,-2)$。这证明对每个预定 $\beta>2$，所有充分大 $R$ 均满足两个严格界 $|a_i|<\beta/R$；这些规范一般不同，均非精确零规范。

两种分支在零参数处的局部热分母都已证非零；新分支为 $u^2-\sigma$，在 $\pm d+iy$ 的虚部为 $\pm2dy\ne0$。连续性保留全部分母。各自的精确整除关系及常数归一化，由已证热平移律给出共同 $X=R-\mu>0$ 下两个实际完整读数分别相等，原始仿射距离与弦距均为零。解析分支、实根区间、预算及分母只要求有限个充分大 $R$ 条件，可以在固定的采样组、高度、时间和预算下同时满足，且每个更大中心都成立；不声称一般数据的显式认证起点。

## 与单重源规范无关的必要律 {#sec-appm-quartic-gauge-eliminant}

**四次碰撞要求多大的规范？** 固定上述两个位置与 $y,t>0$，中心为 $\ell=X+\mu$。对每个有限 $B_0\ge0$，四次实多项式的单重／二重原点源若在两个探针具有非零热分母与相等完整读数，且其真实典范规范 $g=a_s,f=a_m$ 满足 $|\ell f|\le B_0$，而 $g$ 不受限，则统一有 $\ell f=-2+2(y^2-d^2+2t)/\ell^2+O(\ell^{-4})$。余项常数与起点仅依赖 $d,y,t,B_0$，不依赖源。以下完整手工证明也给出[校准页](appendix-m-canonical-heat-calibration.md#sec-appm-two-spatial-position-obstruction)中精确零规范的至多 $22$ 个中心结论所需的必要律，无新增 Lean 验证；排除无需实根、重数上限或尾预算，故保留所有原始承诺。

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

**单重源规范在每一阶都精确消去。** 令 $b=-r_e(V)$；把 $G=0$ 时的矩阵列记为 $[u_0,w_0,j_0,l_0]$，对应行列式与替换行列式加上上标零。实际矩阵为 $[u_0,w_0+Gb,j_0,l_0-GFj_0]$。按列多线性，

$$
\begin{aligned}
\Delta(G)&=\Delta^0+Gn_2^0,&n_1(G)&=n_1^0,&n_2(G)&=n_2^0,\\
n_4(G)&=n_4^0,&n_3(G)&=n_3^0+GFn_4^0,\\
\overline{\mathcal E}(e,F,G)&=\overline{\mathcal E}(e,F,0).
\end{aligned}
$$

其中 $n_3$ 的混合项有两个 $b$ 列而为零，且 $\det[u_0,w_0,b,j_0]=-\det[u_0,w_0,j_0,b]$。代入消元式，两个 $GFn_4^0n_2^0$ 项恰好抵消。全为多项式恒等式，包含奇异矩阵；任何大小或随中心变化的单重源规范都不能逃避同一必要律。它不声称每个消元根或预定规范均可实现。

**两次统一消去确定端点。** 记 $H_0=h+4t=2(y^2-d^2+2t)$。对上述明确给定的有限行列式作多项式展开，精确系数为

$$
\begin{aligned}
[e^0]\overline{\mathcal E}&=48(F+2)^2,\\
[e^1]\overline{\mathcal E}&=-96(F+2)(-3Fh+12Ft-5h+28t).
\end{aligned}
$$

令 $x=F+2$，则 $\overline{\mathcal E}/48=x^2+exA(F)+e^2R(e,F,G)$，其中 $A,R$ 都是多项式。固定 $B_0$ 后，它们在 $0\le e\le1$、$|F|\le B_0$（已可令 $G=0$）上有共同界 $C\ge0$。碰撞给出 $|x|^2\le Ce|x|+Ce^2$；对 $q=|x|/e$ 解 $q^2\le Cq+C$，得到 $q\le(C+\sqrt{C^2+4C})/2$。因此 $Z=(F+2)/e$ 统一有界；不能只用常数项而丢掉一次项的因子 $F+2$。

将 $F=-2+eZ$ 代入同一精确多项式，零、一次项恒为零，随后两项为

$$
\begin{aligned}
[e^2]\overline{\mathcal E}(e,-2+eZ,G)&=48(Z-H_0)^2,\\
[e^3]\overline{\mathcal E}(e,-2+eZ,G)&=96(Z-H_0)C_1(Z),\\
C_1(Z)&=3Zh-12Zt-2h^2+12ht-2k+24t^2.
\end{aligned}
$$

除以 $48e^2$ 后，其形式恰为 $(Z-H_0)^2+e(Z-H_0)A_2(Z)+e^2R_2(e,Z,G)$。在刚得到的有界 $Z$ 范围，两个多项式仍统一有界；再次应用同一二次不等式，得到 $Z-H_0=O(e)$。故所有二重源缩放规范有界的碰撞统一满足 $F=-2+H_0e+O(e^2)$，即所述共振。当 $H_0<0$，充分小正 $e$ 必有 $F<-2$，与闭端点界 $|F|\le2$ 矛盾，排除了全部宽采样组候选。

## 逐阶收紧规范半宽的几何分类 {#sec-appm-quartic-gauge-classification}

**同一个多项式判定全部临界宽度。** 刚证的两次界使 $V=(F+2-H_0e)/e^2$ 统一有界。展开同一组行列式得到

$$
\begin{aligned}
\overline{\mathcal E}(e,-2+H_0e+Ve^2,G)/48
 &=e^4\{p(V)+e q(V)+e^2r(V)+e^3R_3(e,V)\},\\
p(V)&=(V-V_+)(V-V_-),\\
V_\pm&=2k-h^2-12ht+24t^2\pm4tS,\qquad S=\sqrt{h^2+12k}.
\end{aligned}
$$

其中 $q,r$ 分别定义为同一精确复合多项式的 $e^5,e^6$ 系数除以 $48$；它们与 $G$ 无关，$R_3$ 仍是多项式，在已得紧范围统一有界。两根互异：$V_+-V_-=8tS>0$。当 $H_0=0$，它特化为 $p(V)=V^2-(4k+112t^2)V+4k^2+32kt^2+2880t^4$，故 $V\le0$ 时 $p(V)\ge p(0)>0$，充分小 $e$ 排除这些候选。将其用于真实负根分支，其缩放规范趋于 $(-1,-2)$、可取 $B_0=4$，便得 $H_0=0$ 时 $-2<Ra_m<0$；$H_0>0$ 时共振给出同一不等式，另由 $Ra_s\to-1$ 得单重源的严格界。结合 $H_0<0$ 的排除，完整的 $2/R$ 分类成立，且保留上面核验的每项预算。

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

因 $p'(V_+)=8tS>0$，解析隐函数定理在 $V_+$ 附近给出唯一精确根

$$
\begin{aligned}
V_*(e)&=V_++U_+e+N_+e^2+O(e^3),\\
U_+&=-q(V_+)/(8tS),\\
N_+&=-\{U_+^2+q'(V_+)U_++r(V_+)\}/(8tS).
\end{aligned}
$$

对任何要求 $V\ge V_+$ 的候选，$p(V)\ge8tS(V-V_+)\ge0$，有界余项先迫使 $V-V_+=O(e)$，故它们最终全部进入该唯一根的邻域，必须等于 $V_*(e)$；较小根已被排除。前述精确构造因 $V\to V_+$ 也在此根上。此论证同时给出对所有候选的统一排除与真实分支的高阶系数，无需猜测源 Taylor 级数的奇偶性或约束 $G$。

**临界二阶宽度的两个几何端点不同。** 保留原始 $0<t\le y^2/(8192K^2)$、$K=2+C_0y^2$，记

$$
\begin{aligned}
W_R&=2/R-H_0/R^3,&\chi&=\rho/\sigma,&\theta&=t/\sigma,\\
\chi_\pm&=4-4\theta\pm\sqrt{7+16\theta+40\theta^2},\\
V_+/\sigma^2&=-\chi^2+(8-8\theta)\chi-9+48\theta+24\theta^2.
\end{aligned}
$$

当且仅当 $V_+>0$，或 $V_+=0$ 且 $d>y$，每个充分大 $R$ 均有满足两个严格界 $|a_s|,|a_m|<W_R$ 的碰撞。等价范围为 $\chi_-\le\chi<\chi_+$；范围之外连闭界 $|a_s|,|a_m|\le W_R$ 都排除充分大中心的碰撞。采样组、高度、物理时间、$C_0$、重数上限二、两源逆平方尾、单重类归一化尾、原始与剥去规范后的 $K$ 界、非零热分母及共同 $X=R-\mu>0$ 全按上文保留。特别地，下几何端点容许严格碰撞，上端点排除闭界。

为覆盖所有候选，闭 $W_R$ 界最终给出 $|F|\le3$、$V\ge0$。若 $V_+<0$，$p$ 的两根均负，该范围上 $p(V)\ge p(0)>0$，有界余项不能抵消它。若 $V_+=0$，则 $V_-=-8tS$、$p(V)=V(V+8tS)\ge8tSV$，同一方程先给出 $V=O(e)$。记 $U_+=-q(V_+)/(8tS)$；在单根 $V_+$ 附近，$|p(V)|$ 控制 $|V-V_+|$ 的一个正常数倍，先得 $V-V_+=O(e)$，再代回得 $V=V_++eU_++O(e^2)$。这些界对所有二重源缩放规范有界的候选统一成立，包含矩阵奇异的候选；既适用于已选出的精确分支，也适用于 $V_+=0$ 时每个闭界候选。

在等号处，有限行列式展开并模 $V_+=0$ 化简给出

$$
\left.\frac{U_+}{\sigma^3}\right|_{V_+=0}
 =9-5\chi-12\theta-32\chi\theta
   +492\theta^2-236\chi\theta^2-48\theta^3.
$$

事实上，$\rho-3\sigma=h$、$\rho\sigma=k$ 和 $(\rho-\sigma)(9\sigma-\rho)=4k-h^2=16d^2y^2>0$ 推出 $1<\chi<9$。又 $\sigma=(d^2-y^2+2\sqrt{d^4+d^2y^2+y^4})/3>y^2/3$，故原始时间窗与 $K>2$ 给出 $0<\theta<3/32768<1/10000$。$V_+$ 的二次式恰在 $\chi_-,\chi_+$ 之间严格为正，且 $\chi_-<3/2$、$\chi_+>6$。在下端点，末式大于 $3/2-60/10000-354/10^8-48/10^{12}>0$；在上端点，它小于 $-21+492/10^8<0$。因 $h=\sigma(\chi-3)$，两端点分别有 $d>y$、$d<y$。没有遗漏 $V_+=0,d=y$：此时 $V_+=8y^4+24t^2+16\sqrt3\,ty^2>0$。

真实分支满足 $F\to-2$、$Ra_s\to-1$，而 $RW_R\to2$。当 $V_+>0$，二重源的规范余量为 $V_+/R^5+O(R^{-7})>0$；在被包含的等号处为 $U_+/R^7+O(R^{-9})>0$。单重源规范最终也严格在界内。在被排除的等号处，每个闭界候选反有 $V/e=U_++O(e)<0$，与 $V\ge0$ 矛盾。有限个大中心条件与前述精确分支及预算核验可合并为同一起点，保证每个更大中心均成立，没有以近似碰撞、新指数源或时钟、位移变化替代。

**三阶宽度有三个完全判定的端点。** 在同一原始短时窗与几何参数下再取

$$
\begin{aligned}
W_{3,R}&=2/R-H_0/R^3-V_+/R^5,\\
U_+&=\sigma^3u(\chi,\theta),\\
u(x,z)&=x^3+(24z-12)x^2+(-132z^2-240z+36)x\\
&\quad-432z^3-180z^2+324z-27.
\end{aligned}
$$

宽度在充分大 $R$ 为正。对每个 $0<\theta<1/10000$，三次式 $u(x,\theta)$ 恰有三个单实根 $\kappa_1<\kappa_2<\kappa_3$，且

$$
1<\kappa_1<7/6,\qquad29/10<\kappa_2<31/10,\qquad7<\kappa_3<9.
$$

**精确可行范围为 $[\kappa_1,\kappa_2)\cup[\kappa_3,9)$。** 在此范围，每个充分大 $R$ 均有两个严格界 $|a_s|,|a_m|<W_{3,R}$ 下的精确四次碰撞；原始采样组、高度、时间、$C_0$、重数上限二、两逆平方尾、归一化单重尾、原始／剥去规范的 $K$ 界、非零实际热分母及同一 $X=R-\mu>0$ 全部保留。范围外，连二重源闭界 $|a_m|\le W_{3,R}$ 都排除充分远的碰撞，无需单重源规范、实根或尾界假设。

为证明根的分布，令 $\eta=1/10000$、$0\le z\le\eta$。在 $x=1,7/6,29/10,31/10,7,9$，$u(x,0)$ 依次为 $-2,55/216,869/1000,-929/1000,-20,54$；扰动满足 $|u(x,z)-u(x,0)|\le|24x^2-240x+324|\eta+(132x+180)\eta^2+432\eta^3$。在六点此有理界各小于相应常数的绝对值，故全窗符号为 $-,+,+,-,-,+$。介值定理给出三个指定区间中的根；三次次数上界说明恰为三根且均单重，因而 $u>0$ 恰在第一、第二根之间及第三根之后。

还须判定等号，不能只看极限。由同一显式行列式的 $e^6$ 系数，并把分子模首一式 $u(\chi,\theta)=0$ 约化，得到

$$
\begin{aligned}
\left.N_+/\sigma^4\right|_{U_+=0}&=R(\chi,\theta)/(\chi+3),\\
R(x,z)&=x^2(33+180z+5152z^2-20880z^3)\\
&\quad+x(-198+276z-33804z^2+173232z^3+92496z^4)\\
&\quad+189-1512z+35172z^2-256752z^3+119376z^4+330048z^5.
\end{aligned}
$$

此等式仅在 $U_+=0$ 使用；一般 $N_+$ 仍由上面的系数公式定义。在整个 $1\le x\le9$、$0\le z\le\eta$ 矩形逐项取绝对值，

$$
\begin{aligned}
|R(x,z)-R(x,0)|
&\le18576\eta+756720\eta^2+3507120\eta^3+951840\eta^4+330048\eta^5<2,\\
R(x,0)&=33(x-3)^2-108.
\end{aligned}
$$

第一、二、三根区间中，$R(x,0)$ 分别大于 $35/12>2$、小于 $-10767/100<-2$、大于 $420>2$。因 $\chi+3>0$，三端点的 $N_+$ 符号依次为 $+,-,+$；故第一、三端点严格包含，第二端点连闭界也排除。

最后，闭界强制 $F\ge-2+H_0e+V_+e^2$，即 $V\ge V_+$，所以所有候选必须在已证唯一根上。若 $U_+<0$，或 $U_+=0,N_+<0$，便与该不等式矛盾；反之，真实精确分支满足 $W_{3,R}-|a_m|=U_+/R^7+N_+/R^9+O(R^{-11})>0$。其单重源有 $Ra_s\to-1$ 而 $RW_{3,R}\to2$，也严格在界内。把这些条件与上文有限个实根、尾界、初始读数和热分母条件取共同起点，保证每个更大中心均成立，没有用有限阶展开替代精确碰撞。

共振还排除 $|\ell a_m|\le\beta<2$，无需 $a_s$ 的界，包括两个绝对规范均为 $o(1/\ell)$。围绕非零或变化的名义规范的不确定度是另一回事。共同精确非零规范、$C_0=0$、异次源、额外指数乘子、更多／自适应探针和多时刻仍不在结论内；正确定位的移动探针证书继续成立，真实 $\Xi$ 单重性仍开放。
