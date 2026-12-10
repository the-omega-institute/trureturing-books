# 热碰撞的 Pick 惯性与重数恢复

[有限射流的比较类](appendix-m-finite-jets-and-simplicity.md#sec-appm-finite-jets-positivity)说明固定矩阵阶数为何会漏过非实零点。若探针随热碰撞移动，信息边界便改变。本页从局部 Hermite 模型推导两探针的负方向、完整惯性与超额取样的限制，再用 Riccati 恒等式提取未知重数，并在显式零点质量与漂移预算下把一次正时间单重性读出推广到典范乘积，随后给出有限时间歧义的显式次数界及已知次数下的精确恢复门槛，包括三次识别与四次空间取样。相邻的[时间取样比较](appendix-m-quartic-heat-times.md)讨论指定热时间与极点。所有论证均为手工推导。

## 两个移动探针与局部热模型 {#sec-appm-heat-pick-collisions}

**随热碰撞尺度移动的两个探针：完整手工推导。** [固定高半平面的障碍](appendix-m-finite-jets-and-simplicity.md#sec-appm-finite-jets-positivity)不意味着靠近碰撞点的两个探针也会失效。设 $F(t,z)$ 在 $(0,a)$ 附近联合全纯，$a\in\mathbb R$，满足 $F_t=-F_{zz}$ 与 $F(\bar t,\bar z)=\overline{F(t,z)}$，且

$$
F(0,a+w)=a_mw^m+a_{m+1}w^{m+1}+\cdots,\qquad
a_m\ne0,\quad m\ge1,\quad b=a_{m+1}/a_m\in\mathbb R.
$$

对实时间及非零值点，仍定义 $h_t=-F_z/F$ 和原实轴核 $K_t(z,w)=(h_t(z)-\overline{h_t(w)})/(z-\overline w)$。若 $m\ge2$，取固定 $A>B$ 大于下述 Hermite 多项式的最大根，则在所有充分小的 $\tau>0$ 下，两个节点

$$
z_A(\tau)=a-2b\tau+iA\sqrt\tau,\qquad
z_B(\tau)=a-2b\tau+iB\sqrt\tau
$$

满足 $F(-\tau,z_A(\tau))\ne0$、$F(-\tau,z_B(\tau))\ne0$，且二阶矩阵 $[K_{-\tau}(z_j(\tau),z_k(\tau))]_{j,k\in\{A,B\}}$ 的两个对角元均正，行列式却严格负。$A=4m$、$B=2m$ 对每个 $m\ge2$ 都适用。以下证明同时给出缩放极限与误差；它不假定全局零点有限，也不假定远处零点全实。

先由整数系数多项式给出局部模型：

$$
\begin{aligned}
Q_m(u)&=\sum_{j=0}^{\lfloor m/2\rfloor}
 \frac{m!}{j!(m-2j)!}u^{m-2j},\\
P_m(y)&=\sum_{j=0}^{\lfloor m/2\rfloor}
 \frac{(-1)^jm!}{j!(m-2j)!}y^{m-2j},\qquad Q_m(iy)=i^mP_m(y).
\end{aligned}
$$

系数比较给出 $Q_{m+1}=uQ_m+2Q_m'$、$Q_m'=mQ_{m-1}$ 和 $P_{m+1}=yP_m-2mP_{m-1}$。$P_m$ 是实对称三对角矩阵 $J_m$ 的特征多项式：对角元为零，第 $j$ 个相邻非对角元为 $\sqrt{2j}$，$1\le j<m$；按最后一行展开行列式得到同一递推与初值 $P_0=1,P_1=y$。故全部根实。特征向量的首坐标经各行递推决定全部坐标；首坐标若为零，向量必为零。因此每个特征空间至多一维，结合实对称矩阵可对角化，得全部根单重。交替改变坐标符号把 $J_m$ 共轭为 $-J_m$，故根成相反数对；$m\ge2$ 时矩阵非零，至少有一对非零根。最大绝对行和给出每根模长至多 $2\sqrt{2(m-1)}<2m$。

把正根记为 $r_j>0$，并令 $w_0\in\{0,1\}$ 记录零根，则 $Q_m(u)=u^{w_0}\prod_j(u^2+r_j^2)$。在 $y>\max_jr_j$ 上置

$$
\begin{aligned}
g(y)&=\frac{P_m'(y)}{P_m(y)}
=\frac{w_0}{y}+\sum_j\frac{2y}{y^2-r_j^2}>0,\\
g'(y)&=-\frac{w_0}{y^2}-\sum_j\frac{2(y^2+r_j^2)}{(y^2-r_j^2)^2}<0,\\
(yg(y))'&=-\sum_j\frac{4yr_j^2}{(y^2-r_j^2)^2}<0.
\end{aligned}
$$

非零根对保证末两式严格。由 $-Q_m'(iy)/Q_m(iy)=ig(y)$，模型矩阵为

$$
L_m=\begin{pmatrix}
g(A)/A&(g(A)+g(B))/(A+B)\\
(g(A)+g(B))/(A+B)&g(B)/B
\end{pmatrix}.
$$

两个对角元为正，而直接因式分解给出

$$
\det L_m=
\frac{(Ag(A)-Bg(B))(Ag(B)-Bg(A))}{AB(A+B)^2}<0.
$$

第一因子由 $yg(y)$ 严格递减而负；第二因子由 $g(B)>g(A)>0$ 与 $A>B$ 而正。这证明一个负方向已经能由两个探针检出，单个正对角读数则不能检出。若 $m=1$，$Q_1=u$、$g(y)=1/y$，极限矩阵为正半定秩一，行列式为零。

还需把模型转回原解析函数。令 $s=\sqrt\tau$。热方程给出 $t^kw^\ell$ 的 Taylor 系数为 $(-1)^k(\ell+2k)!a_{\ell+2k}/(k!\ell!)$，因而所有抛物权重 $\ell+2k<m$ 的项消失。联合 Taylor 级数的收敛于是使

$$
\frac{F(-s^2,a+su)}{a_ms^m}
=Q_m(u)+bsQ_{m+1}(u)+O(s^2)
$$

跨 $s=0$ 全纯延拓，并对有界 $u$ 局部一致成立。这从已经存在的联合全纯热族出发，不宣称任意解析初值都有收敛的热演化。作实水平漂移修正，利用 $Q_{m+1}=uQ_m+2Q_m'$ 得

$$
\begin{aligned}
G(s,u)&=\frac{F(-s^2,a-2bs^2+su)}{a_ms^m}
=Q_m(u)(1+bsu)+O(s^2),\\
r_s(u)&=-\frac{G_u(s,u)}{G(s,u)}
=-\frac{Q_m'(u)}{Q_m(u)}-bs+O(s^2).
\end{aligned}
$$

在 $iA,iB$ 的充分小闭邻域，$Q_m$ 无零点；局部一致展开及其 $u$ 导数保证小 $s$ 时 $G$ 也非零，并允许上述商展开。实常数 $-bs$ 在核分子中抵消，而漂移中心仍实，所以

$$
\begin{aligned}
s^2K_{-s^2}(a-2bs^2+su,a-2bs^2+sv)
&=\frac{r_s(u)-\overline{r_s(v)}}{u-\overline v},\\
\tau\bigl[K_{-\tau}(z_j(\tau),z_k(\tau))\bigr]_{j,k\in\{A,B\}}
&=L_m+O(\tau).
\end{aligned}
$$

各分母为 $i(A+B)$、$2iA$ 或 $2iB$，均非零。矩阵由实性为 Hermitian；连续性遂把正对角元与负行列式转给原族。若不修正漂移，同一极限仍成立，但上述逐项误差一般只有 $O(\sqrt\tau)$。

**误差余量与适用边界。** 固定有理 $A=4m,B=2m$ 时，$g=P_m'/P_m$ 使 $L_m$ 的条目全为有理数。写 $L_m=\left(\begin{smallmatrix}\alpha&c\\c&\beta\end{smallmatrix}\right)$、$\Delta=c^2-\alpha\beta>0$，则 $v=(c,-\alpha)$ 满足 $v^TL_mv=-\alpha\Delta$。若已知缩放矩阵的最大绝对条目误差至多 $E\tau$，则

$$
v^*\bigl(\tau[K_{-\tau}]+\tau N\bigr)v
\le-\alpha\Delta+(E\tau+\tau\|N\|_{\max})(c+\alpha)^2.
$$

因此右侧为负的严格余量足以容许原矩阵的 Hermitian 测量扰动 $N$；这里 $\|N\|_{\max}$ 是最大绝对条目。$E$ 与展开的有效时间范围依赖原解析芽和固定节点组，不是对未知函数的一致有效界。即使有限时刻的矩阵已有负行列式，固定模型向量也未必已给出负读数，须实际满足余量。$m=1$ 时零行列式极限不控制更小修正的符号；任意有限时刻的负读数本身不是重数的逆判据，因为解析背景和其他零点也会贡献。

**从一个负方向到完整惯性。** 两探针计算只显示一个负方向。对同一碰撞，能否精确数出全部负方向？以下继续作手工推导，不增加 Lean 验证声称。惯性记为正、负、零特征值的个数 $(n_+,n_-,n_0)$。

先取两两不同的实支撑 $r_1,\ldots,r_d$ 与正权 $\omega_\ell$，要求加权支撑在 $r\mapsto-r$ 下不变；允许一个零支撑。设 $R=\max_\ell|r_\ell|$，取两两不同的固定高度 $x_1,\ldots,x_n>R$，并置

$$
\begin{aligned}
g(x)&=\sum_{\ell=1}^d\frac{\omega_\ell}{x-r_\ell},\\
L_{ik}&=\sum_{\ell=1}^d
\frac{\omega_\ell}{(x_i-r_\ell)(x_k+r_\ell)}
=\frac{g(x_i)+g(x_k)}{x_i+x_k}.
\end{aligned}
$$

最后的等式由通分及反射配对得到；反射对称也使 $L$ 为实对称矩阵。令 $V(x)=\prod_{i<k}(x_k-x_i)$，$V(r_S)$ 表示子集 $S$ 按原序排列的 Vandermonde 乘积。两个 Cauchy 矩阵 $A_{i\ell}=1/(x_i-r_\ell)$、$B_{i\ell}=1/(x_i+r_\ell)$ 给出 $L=A\operatorname{diag}(\omega)B^T$，从而

$$
\det L=(-1)^{n(n-1)/2}V(x)^2
\sum_{\substack{S\subset\{1,\ldots,d\}\\|S|=n}}
\frac{V(r_S)^2\prod_{\ell\in S}\omega_\ell}
{\prod_{i=1}^n\prod_{\ell\in S}(x_i^2-r_\ell^2)}.
$$

为核对符号，两个方形子式分别为

$$
\det A_S=\frac{(-1)^{n(n-1)/2}V(x)V(r_S)}
{\prod_{i,\ell\in S}(x_i-r_\ell)},\qquad
\det B_S=\frac{V(x)V(r_S)}
{\prod_{i,\ell\in S}(x_i+r_\ell)},
$$

其中简写的乘积均让 $i$ 遍历全部 $n$ 个高度。普通加号 Cauchy 公式可直接证明：乘去所有分母后，行列式在两组变量中分别交错，总次数为 $n(n-1)$，故是两个 Vandermonde 乘积的常数倍；在极点 $x_n=-r_n$ 取留数，交叉因子消去，把常数归纳到 $n=1$ 的一。把第二组变量换成 $-r$ 就得减号公式。再按行列式的多线性展开 $A\operatorname{diag}(\omega)B^T$：重复选列的项为零，其余项按所选子集归并，正好给出上面的 Cauchy–Binet 和式。

当 $n\le d$ 时，每个和项都严格为正。因此每个 $k$ 阶首要主子式 $\Delta_k$ 满足

$$
\operatorname{sgn}\Delta_k=(-1)^{k(k-1)/2},
\qquad 1\le k\le n\le d,\qquad \Delta_0=1.
$$

非零首要主子式允许对称消元，给出 $L=TDT^T$，其中 $T$ 为单位下三角可逆矩阵，$D_{kk}=\Delta_k/\Delta_{k-1}$。具体地，每步用首个非零枢轴同步消去行列，再对 Schur 补递归；枢轴乘积就是相应首要主子式。故枢轴符号依次为 $+,-,+,-,\ldots$，可逆合同保持惯性，得到

$$
\operatorname{inertia}(L)=
\begin{cases}
(\lceil n/2\rceil,\lfloor n/2\rfloor,0),&n\le d,\\
(\lceil d/2\rceil,\lfloor d/2\rfloor,n-d),&n>d.
\end{cases}
$$

第二行还用了上述矩阵分解给出的秩上界 $d$，以及任意 $d$ 节点主块的非奇异性；该主块的正、负子空间已经耗尽全矩阵的非零秩。高度的排列不影响结论。反射配对且反射两点等权是对称性与惯性结论的前提，不能删去。

对热碰撞，取 $P_m$ 的全部 $m$ 个实根（包括负根及可能的零根），令 $d=m$、$\omega_\ell=1$。上面已经证明这些根两两不同且模小于 $2m$，所以可用有理高度 $x_i=2m+i$，$1\le i\le n$。此时

$$
L_{ik}=\frac{P_m'(x_i)/P_m(x_i)+P_m'(x_k)/P_m(x_k)}{x_i+x_k}
$$

的每个条目都是有理数，无须近似 Hermite 根。前面的解析展开在任意固定有限节点组上同样成立：只需在各个 $ix_i$ 周围选择避根邻域。因此，对 $z_i(\tau)=a-2b\tau+ix_i\sqrt\tau$，有

$$
\tau[K_{-\tau}(z_i(\tau),z_k(\tau))]_{i,k=1}^n
=L+O(\tau).
$$

若 $n\le m$，模型没有零特征值，Hermitian 矩阵特征值的连续性把整个惯性传给所有充分小的 $\tau>0$，而不仅是一个负方向。令 $q=\lfloor m/2\rfloor\ge1$，则 $2q$ 个探针已恢复全部 $q$ 个模型负方向；任何更小的这类固定节点组都至多有 $q-1$ 个。因此偶数重数需要 $m$ 个，奇数重数只需 $m-1$ 个。这个最小性只针对根带上方、虚轴上互异固定模型高度的采样及其小时间极限，不涉及任意复探针、合流射流或根带内节点。并且，只要 $m\ge n$，同一 $n$ 阶惯性都相同；它既不给出未知重数的上界，也不区分 $m=2q$ 与 $m=2q+1$。完整负方向计数仍依赖独立取得的重数信息。

有理消元也给出显式负子空间：若 $U$ 的列是偶数位置的标准基向量，则 $V=T^{-T}U$ 满足 $V^TLV=\operatorname{diag}(D_{22},D_{44},\ldots)\prec0$。为控制实际矩阵的整个惯性，任取正数 $M\ge\max_{i,k}|L_{ik}|$，置

$$
B=nM,\qquad \delta_0=\frac{|\det L|}{B^{n-1}}>0
\qquad(n\le m).
$$

行和界使每个特征值的模至多为 $B$，而其绝对值乘积为 $|\det L|$，故每个特征值的模至少为 $\delta_0$。在有理高度可取有理 $M,\delta_0$。若已取得某个区间 $0<\tau<\tau_1$ 上的最大条目误差界 $E\tau$，以及原矩阵的 Hermitian 噪声 $N_\tau$，则充分条件为

$$
n\tau\bigl(E+\|N_\tau\|_{\max}\bigr)<\delta_0.
$$

左侧界住缩放后总扰动的算子范数，故从 $L$ 到扰动矩阵的直线路径不经过零特征值。$E$ 与 $\tau_1$ 必须另行提供；存在 $O(\tau)$ 展开及有理模型间隙，并不产生实际未知重零点的一致有效检测时间。

**为什么不能把模型零模的符号也传过去。** 当 $n>m$ 时，连续性只保留至少 $\lceil m/2\rceil$ 个正方向与 $\lfloor m/2\rfloor$ 个负方向。其余方向可由解析背景决定。看实多项式热族

$$
F_c(t,z)=z^2-2t+c(z^4-12tz^2+12t^2),\qquad c\ne0.
$$

直接求导给出 $F_t=-F_{zz}$；无论 $c$ 取何符号，$(t,z)=(0,0)$ 都是恰好二重零点，且 $b=0$。缩放后为 $Q_2(u)+c\tau Q_4(u)$。令 $v=c\tau$、$R_v(y)=P_2(y)-vP_4(y)$，在 $x=(4,5,6)$ 处置

$$
A(v)_{ik}=\frac{R_v'(x_i)/R_v(x_i)+R_v'(x_k)/R_v(x_k)}{x_i+x_k}.
$$

这是实际缩放后的三阶矩阵，因为 $Q_2(iy)+vQ_4(iy)=-R_v(y)$。有 $P_2=y^2-2$、$P_4=y^4-12y^2+12$。代入这些有理函数可核对

$$
\begin{aligned}
w&=(7,-23,17)^T,& A(0)w&=0,& \sum_iw_i&=1,\\
w^TA'(0)w&=-2,&
\left.\frac{d}{dv}\det A(v)\right|_{v=0}
&=\frac4{49\cdot529\cdot289}>0.
\end{aligned}
$$

例如计算导数只需 $\left.\partial_v(R_v'/R_v)\right|_0=-(P_4/P_2)'=-2y-16y/(y^2-2)^2$。在可逆基 $(e_1,e_2,w)$ 中，前二阶块在零附近保持一个正方向和一个负方向；与 $w$ 的交叉项为 $O(v)$，末个对角项为 $-2v+O(v^2)$。因此末个 Schur 补也是 $-2v+O(v^2)$。对所有充分小的 $\tau>0$，

$$
\operatorname{inertia}(A(c\tau))=
\begin{cases}(1,2,0),&c>0,\\(2,1,0),&c<0.\end{cases}
$$

两者有同一局部二重碰撞，却给额外方向相反的符号。$c>0$ 的初始多项式已有远处非实根；这里反驳的只是仅凭局部热假设就给超额节点组指定完整惯性的说法，并未声称在额外的全局实除子条件下也有此反例。

这些探针的高度正比于 $\sqrt\tau$，最终离开每个固定正高度区域，故与相邻页的固定高半平面反例相容。这是局部热变形与原轴 Pick 核的结构联系，不补足紧凑 RH 证明的算术上界、张成或行列式输入；它既不证明实际 $\Xi$ 存在重零点，也不排除这种可能。经典 RH 与狄利克雷 GRH 保持既有证明身份；实际零点单重性及一般 Hecke、Dedekind、Artin GRH 的开放范围不由本桥接解决。

## 不预设重数上界的 Riccati 读出 {#sec-appm-heat-riccati-multiplicity}

上述固定阶惯性对所有 $m\ge n$ 都相同。若同时使用热方程及读数随高度的变化，便能提取不同的信息：一个非线性标量的极限直接给出重数，无需先给重数上界。以下仍是**完整手工推导，没有新增 Lean 验证**。已知实基点 $a$ 和已有的联合全纯实热族仍是输入；这里不从 RH 获取这些数据，也不构造任意解析初值的热演化。

沿用 $F_t=-F_{zz}$、$h_t=-F_z/F$，现在允许 $F(0,a+w)$ 的有限消失阶为 $m\ge0$；$m=0$ 表示基点并非零点。对 $\tau>0$ 定义

$$
\begin{aligned}
g_\tau(y)&=\sqrt\tau\,\operatorname{Im}h_{-\tau}(a+iy\sqrt\tau),\\
J_\tau(y)&=yg_\tau(y)-2g_\tau(y)^2-2g_\tau'(y).
\end{aligned}
$$

存在依赖于该解析芽的 $0<r<1/4$、$\tau_0>0$ 及有限非负常数 $A,G,M_3$，使得 $0<\tau\le\tau_0$、$|y-1/2|\le r$ 内读数都有定义，并且

$$
|J_\tau(1/2)-m|\le A\tau,\qquad
|g_\tau(1/2)|\le G,\qquad
\sup_{|y-1/2|\le r}|g_\tau'''(y)|\le M_3.
$$

**为何同一个模型高度适用于每个有限重数。** 上述 $P_m$ 是首一整数多项式：系数绝对值为 $\binom m{2k}(2k)!/k!$，确为整数。系数比较给出

$$
2P_m''(y)-yP_m'(y)+mP_m(y)=0,\qquad
2^mP_m(1/2)=1+\sum_{k=1}^{\lfloor m/2\rfloor}
\frac{(-1)^km!4^k}{k!(m-2k)!}\equiv1\pmod4.
$$

求和每项的整数系数均乘以 $4^k$，故右端非零；这也涵盖 $m=0,1$。于是高度 $1/2$ 避开每个 $P_m$ 的根，无须估计最大根。在该点的无根邻域内置 $g=P_m'/P_m$；除以 $P_m$ 后的微分方程给出

$$
g'(y)=\frac{yg(y)-m}{2}-g(y)^2,\qquad
yg(y)-2g(y)^2-2g'(y)=m.
$$

这里无需 $g$ 为正或单调；高度可以在最上方横向极点以下。共同的非零模型高度也不提供对所有 $m$ 统一的无根邻域或分母下界。

**完整解析背景中的偶性消去。** 置 $s=\sqrt\tau$，不作水平漂移，定义

$$
U(s,u)=\frac{F(-s^2,a+su)}{a_ms^m},\qquad
R(s,u)=-\frac{U_u(s,u)}{U(s,u)}.
$$

先前的联合 Taylor 系数公式仍适用于 $m=0$。所有低于 $m$ 的抛物权重项都为零，故 $U$ 在 $s=0$ 联合全纯延拓，且 $U(0,u)=Q_m(u)$。因为 $Q_m(i/2)\ne0$，可取包含 $(0,i/2)$ 的小乘积邻域，使 $U$ 处处非零；在更小闭盒内 $R$ 及各固定阶导数有界。对实 $s,y$，实性给出

$$
\begin{aligned}
U(-s,iy)&=(-1)^m\overline{U(s,iy)},\\
U_u(-s,iy)&=(-1)^{m+1}\overline{U_u(s,iy)},\\
R(-s,iy)&=-\overline{R(s,iy)},\qquad
R(0,iy)=i\frac{P_m'(y)}{P_m(y)}.
\end{aligned}
$$

因此 $\operatorname{Im}R(s,iy)$ 关于 $s$ 为偶函数。实解析 Taylor 展开及其固定阶 $y$ 导数在更小闭区间上一致，得到 $g_\tau=g+O(\tau)$、$g_\tau'=g'+O(\tau)$，同时三阶 $y$ 导数一致有界。代入模型恒等式便得所述 $A,G,M_3$。这些常数的存在并未给未知解析芽提供可计算数值。

**用三个普通读数实现导数。** 对整数 $n\ge3$，取

$$
\tau_n=n^{-6},\qquad \delta_n=1/n,\qquad
z_{n,j}=a+in^{-3}(1/2+j/n),\quad j=-1,0,1.
$$

三个点互异且都在上半平面。若复数测值满足 $|\widehat h_{n,j}-h_{-\tau_n}(z_{n,j})|\le\varepsilon$，令

$$
\widehat g_{n,j}=n^{-3}\operatorname{Im}\widehat h_{n,j},\qquad
\widehat m_n=\tfrac12\widehat g_{n,0}-2\widehat g_{n,0}^2
-n(\widehat g_{n,1}-\widehat g_{n,-1}).
$$

只要 $n^{-6}\le\tau_0$ 且 $1/n\le r$，便有完整误差界

$$
\begin{aligned}
|\widehat m_n-m|\le{}&\frac A{n^6}+\frac{M_3}{3n^2}
+\left(\tfrac12+4G\right)\frac\varepsilon{n^3}\\
&+\frac{2\varepsilon^2}{n^6}+\frac{2\varepsilon}{n^2}.
\end{aligned}
$$

证明如下。对区间内任意 $C^3$ 实函数 $f$，分别将两端点展开到二阶，各 Taylor 余项绝对值至多为 $\delta^3\sup|f'''|/6$，故

$$
\left|\frac{f(y+\delta)-f(y-\delta)}{2\delta}-f'(y)\right|
\le\frac{\delta^2}{6}\sup|f'''|.
$$

每个缩放读数的误差至多 $\eta=n^{-3}\varepsilon$，中心差分另付 $\eta/\delta$；$J$ 中导数前的系数为二。若 $|\widehat f-f|\le\eta$，直接展开平方得

$$
|y\widehat f-2\widehat f^2-(yf-2f^2)|
\le(|y|+4|f|)\eta+2\eta^2.
$$

取 $y=1/2$、$\delta=1/n$，并加入 $A\tau_n$ 即为所需界。相邻测点的物理距离是 $n^{-4}$，不是 $1/n$。对任意固定有限 $\varepsilon$，右端趋零，故将 $\widehat m_n$ 舍入到最近整数最终准确恢复 $m$。认证某个具体 $n$ 仍须获取实际有效盒及上述常数，并核验**完整右端严格小于 $1/2$**。每个时间只用三个读数，但保证针对一列移动时间实验；它不是三次固定查询的全局算法。

**有限时间为何需要解析芽误差。** 对任意实 $c$，整函数族

$$
F_c(t,z)=e^{cz-c^2t}(z-2ct)
$$

直接满足 $F_t=-F_{zz}$，且 $F_c(0,z)=e^{cz}z$ 在零点的重数恰为一。置 $x=2c\sqrt\tau$，实指数因子对 $h$ 只贡献实常数，因此

$$
g_\tau(y)=\frac y{x^2+y^2},\qquad
J_\tau(y)=\frac{y^2}{x^2+y^2}
-\frac{2x^2}{(x^2+y^2)^2}.
$$

$c=1$、$\tau=1/16$、$y=1/2$ 时 $J_\tau=-3/2$；在任意固定正 $\tau$ 下令 $|c|\to\infty$，该读数又趋零。每个固定 $c$ 在 $\tau\downarrow0$ 时仍趋于一。因此仅凭任意有限时间的符号或舍入不能认证重数，此观测量没有覆盖全部允许解析芽的共同时间阈值；这并非针对使用额外数据的一切算法的不可能性定理。

## 用可求和零点质量替代次数上限 {#sec-appm-canonical-heat-simplicity}

Riccati 极限需要逐芽的有效时间界。[按孤立间隙选择高度](appendix-m-quartic-heat-times.md#sec-appm-gap-calibrated-height)则在四次多项式中给出一次正时间读出的显式设计。推广到无穷乘积时，远处零点的总贡献和指数因子的漂移必须另行控制。下面给出包含热积分收敛性的完整手工推导，不附加 Lean 验证。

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

结合初始虚部区间，即得所述端点、阈值与加性误差保证。这完成了包含无穷乘积和热积分步骤的证明。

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

可求和质量和漂移控制替代了次数上限，但没有获取实际算术输入。应用于 $\Xi$ 的某个零点仍须给出该零点的精确位置、相容的典范归一化、已知尾项与漂移数值界，以及具有认证误差的读数。原有算术 RH 与狄利克雷 GRH 使用各自的冻结证据；这里没有新的实际零点单重性结论、独立算术 RH 证明或一般 Hecke、Dedekind、Artin GRH。下面回到缺少这些共同解析预算时，有限次多项式读数的代数信息边界。

## 有限时间歧义的次数证书 {#sec-appm-fixed-time-degree-bound}

前面的 Riccati 反例只针对一个观测量；典范乘积的正面设计则增加了共同质量与漂移预算。若缺少这些预算而允许任意有限组读数，固定时间究竟能识别多少信息？下面在实系数多项式热族中给出完整手工论证：有限组读数可与任意初始重数相容，且所需次数有显式上界；若事先知道次数上限，足够多的精确读数又能恢复重数。两种陈述使用不同的先验信息，均无新增 Lean 验证。

**保留观察射流，同时指定初始射流。** 平移已知实基点 $a$，以 $x=z-a$ 为坐标。固定 $\tau>0$、两两不同的正高度 $y_1,\ldots,y_n$ 和非负整数 $K_i$。在 $t=-\tau$、$x=iy_i$ 处任意指定复数数据 $b_{i,k}$，$0\le k\le K_i$，并在 $-iy_i$ 处指定共轭数据。置

$$
\begin{aligned}
r_i&=\left\lceil\frac{K_i+1}{2}\right\rceil,\qquad
R(x)=\prod_{i=1}^n(x^2+y_i^2)^{r_i},\\
d&=2\sum_{i=1}^n r_i,\qquad q(x)=R(x)^2.
\end{aligned}
$$

对每个整数 $m\ge0$ 和实数 $\beta_0,\ldots,\beta_m$，存在次数至多 $2d+m$ 的实多项式 $S$，使

$$
\begin{aligned}
F(t,a+x)&=\exp(-(t+\tau)D_x^2)S(x),\\
D_x^kF(-\tau,a+iy_i)&=b_{i,k}\quad(0\le k\le K_i),\\
D_x^jF(0,a)&=\beta_j\quad(0\le j\le m).
\end{aligned}
$$

这里微分算子的指数在多项式上为有限和；故 $F$ 关于 $(t,z)$ 整、满足实共轭对称性及 $F_t=-F_{zz}$，并保持空间次数上界。取 $\beta_j=0$（$j<m$）、$\beta_m=m!$，初始切片在 $a$ 的消失阶恰为 $m$；$m=0$ 时其值为一，不是零点。若已知 $a$ 为零点，只取 $m\ge1$。空观察组使用 $R=q=1$、$d=0$。

先令 $N=2\sum_i(K_i+1)$。普通多项式 Hermite 插值给出次数小于 $N$ 的唯一 $S_0$：齐次射流条件迫使多项式被所有互异节点的相应幂因子整除，其乘积次数为 $N$，故次数小于 $N$ 的齐次解只能为零；同维有限维线性映射于是满射。共轭相容性和唯一性使 $S_0$ 为实多项式。空组取 $S_0=0$。由于 $2r_i\ge K_i+1$，下面所有候选都原样保留观察数据，且次数至多 $2d+m$：

$$
S(x)=S_0(x)+q(x)\sum_{\ell=0}^m c_\ell x^\ell.
$$

余下的是时间分离后的目标方程。定义实矩阵及目标差

$$
\begin{aligned}
A_{j\ell}&=\left[D_x^j\exp(-\tau D_x^2)(q(x)x^\ell)\right]_{x=0},\\
\delta_j&=\beta_j-\left[D_x^j\exp(-\tau D_x^2)S_0(x)\right]_{x=0},
\qquad 0\le j,\ell\le m.
\end{aligned}
$$

只需解 $Ac=\delta$。单凭普通节点插值并不能保证此矩阵可逆；平方因子 $q$ 正是关键。

**高斯 Gram 行列式保证可逆。** 令 $X$ 为标准实高斯随机变量、$\sigma=\sqrt{2\tau}$，$\mathrm{He}_j$ 为首一概率型 Hermite 多项式，即 $(-1)^je^{X^2/2}D_X^je^{-X^2/2}$。比较单项式及高斯矩，再作 $j$ 次分部积分，对任意复多项式 $P$ 得

$$
\begin{aligned}
\left[\exp(-\tau D_x^2)P(x)\right]_{x=0}
&=\mathbb E P(i\sigma X),\\
\mathbb E P^{(j)}(i\sigma X)
&=(i\sigma)^{-j}\mathbb E[\mathrm{He}_j(X)P(i\sigma X)].
\end{aligned}
$$

第一式使用奇高斯矩为零及 $\mathbb E X^{2k}=(2k)!/(2^kk!)$；第二式的边界项为零，因为任意多项式乘高斯密度的任意阶导数在两端均趋零，链式法则给出 $(i\sigma)^j$。这些都是有限多项式恒等式，无须定义任意解析芽的热演化。

由于 $R$ 为实偶多项式，$W(X)=R(i\sigma X)$ 为次数 $d$ 的实多项式，首项系数为 $\gamma=(i\sigma)^d$。定义

$$
H_{j\ell}=\mathbb E[X^{j+\ell}W(X)^2],\qquad
B_{j\ell}=\mathbb E[\mathrm{He}_j(X)X^\ell W(X)^2].
$$

矩阵 $H$ 正定：非零实多项式的平方乘 $W^2$ 只在有限点集为零，其高斯积分严格为正。$\mathrm{He}_j$ 到单项式基的系数矩阵 $T$ 为下单位三角矩阵，故 $B=TH$。以上高斯恒等式又给出

$$
\begin{aligned}
A_{j\ell}&=(i\sigma)^{\ell-j}B_{j\ell},\qquad
A=D_0^{-1}BD_0,\quad (D_0)_{jj}=(i\sigma)^j,\\
\det A&=\det B=\det H>0.
\end{aligned}
$$

因此实方程 $Ac=\delta$ 有唯一实解，完成构造。$A$ 自身通常不对称；高斯 Gram 矩阵 $H$ 具有上述正定性。

这个证明还有显式下界。把 $WX^\ell$ 按 $\mathrm{He}_k$ 展开，系数记作 $C_{k\ell}$，$0\le k\le d+m$。同样的分部积分给出 Hermite 正交性和平方范数 $k!$，故

$$
H=C^T\operatorname{diag}(0!,1!,\ldots,(d+m)!)C.
$$

$C$ 的第 $d,\ldots,d+m$ 行组成上三角方块：$\ell<j$ 时 $WX^\ell$ 的次数小于 $d+j$，故 $C_{d+j,\ell}=0$；对角元均为 $\gamma$。Cauchy–Binet 展开中的每项均为一个实子式的平方乘正阶乘。仅保留上述行集便得

$$
\det A\ge L:=(2\tau)^{d(m+1)}\prod_{j=0}^m(d+j)!>0.
$$

若已给出正数 $M\ge\max_{j,\ell}|A_{j\ell}|$，余子式的 $m!$ 项展开进一步给出

$$
\|A^{-1}\|_\infty\le\frac{(m+1)m!M^m}{L},\qquad
\max_\ell|c_\ell|\le\frac{(m+1)m!M^m}{L}\max_j|\delta_j|.
$$

矩阵范数为最大绝对行和；$m=0$ 的空余子式取一。这不是对全部插值阶段的统一稳定性结论：接近的观察节点会使 $S_0$ 病态，矩阵元也可能随高度增长。若 $\tau,y_i$ 为正有理数、$b_{i,k}\in\mathbb Q(i)$、$\beta_j\in\mathbb Q$，则 $S_0,q,A,\delta,S$ 均为有理数据，可在给定次数内用精确消元构造。所有 $K_i$ 为奇数时 $N=2d$，任意观察与目标射流共有 $N+m+1$ 个独立实坐标，低于 $N+m$ 次的多项式空间维数不足；此时该通用次数界对完整射流插值最优，并不声称对某一读数记录最优。

**同一有限读数，不同初始重数。** 对 $h=-F_z/F$ 的 $n$ 个普通读数，取 $K_i=1$，故 $2d=4n$。以静止族 $F(t,a+x)=x$ 的非零观察值和一阶导数为数据。对任意 $m\ge1$，上述构造给出次数至多 $4n+m$、初始消失阶恰为 $m$ 的热族，同时保留全部 $F,F_z$，因而保留所有 $h=-1/(iy_i)$。对 $h$ 的 $k_i$ 阶射流，保留 $F$ 至 $K_i=k_i+1$ 阶即可，因为所保留分母非零。

一个可手算的双零点例子是 $\tau=y_1=1$、

$$
\begin{aligned}
S(x)&=x+(x^2+1)^2\left(\frac{98}{433}-\frac{x}{49}+\frac{9x^2}{433}\right),\\
f(x)&=\exp(-D_x^2)S(x)\\
&=x^2+\frac{18}{49}x^3-\frac{154}{433}x^4
-\frac1{49}x^5+\frac9{433}x^6.
\end{aligned}
$$

直接代入得 $S(i)=i$、$S'(i)=1$，而 $f$ 在零点的消失阶为二。故其 $t=-1,z=i$ 的值、导数和对数导数与初始单零点的静止族完全相同。

特别地，若已知次数上限 $D\ge2$，某确定性算法仅用一个固定负时间、此竖线上的普通 $h$ 读数，并在静止基线上查询 $n$ 个不同高度后停机，其中 $4n+2\le D$，则同一完整记录也来自次数上限相同的双零点族。自适应选高度仍无助于这份记录：拟合最终有限组后，按查询顺序归纳，每个回答及下一次确定性选择均不变。因此这类普适正确算法在该基线上认证单重性前，至少需要 $\lfloor(D-2)/4\rfloor+1$ 个不同读数。重复查询不增加约束；这是充分歧义界，不是精确最少查询数。

**已知次数带来的重构。** 另一方面，设 $D\ge1$，两个非零实多项式 $S,T$ 的次数均至多 $D$，在 $D$ 个不同正虚轴节点处均非零且有相同对数导数。Wronskian 多项式 $S' T-ST'$ 在这些节点及其共轭处共有 $2D$ 个零点，而次数至多 $2D-2$：若二者次数均为 $D$，最高项抵消；否则次数和减一已不超过该界。因此 Wronskian 恒为零。$T$ 非零的实开区间上 $S/T$ 的导数为零，遂由多项式恒等性得 $S=cT$，其中 $c\in\mathbb R\setminus\{0\}$。热算子保持比例，因而保持初始重数。

若已知 $\tau,y_i,h_i$ 的精确代数值，可解次数至多 $D$ 的实齐次线性方程

$$
S'(iy_i)+h_iS(iy_i)=0,\qquad 1\le i\le D.
$$

真实观察切片是非零解。即使某候选在探针处为零，线性关系仍使其与真实切片的 Wronskian 在该处为零；同一论证迫使每个非零解与真实切片成比例。所以解空间为一维，所有非零解在观察处均非零。施加 $\exp(-\tau D_x^2)$ 并读取首个非零目标系数即可得到初始重数。这要求有效次数上限、$D$ 个真实分母非零的探针及精确运算；没有为实际 $\Xi$ 获取这些输入。

**任意采样组保证的精确门槛：手工推导。** 记 $h_S=-S'/S$。对整数 $D\ge1$、$n\ge0$，令 $U(D,n)$ 表示：对每组 $n$ 个不同正高度 $y_i$，任意次数至多 $D$ 的非零实多项式 $S,T$，若所有 $S(iy_i)T(iy_i)\ne0$ 且 $h_S(iy_i)=h_T(iy_i)$，则二者成比例。准确地，

$$
U(D,n)\quad\Longleftrightarrow\quad n\ge D.
$$

上面的 Wronskian 论证已给出充分性。必要性只须构造一组 $D-1$ 个有效节点；这不是说每组这样的节点均失败，更不是自适应查询下界。常数情形 $D=0$ 无须读数；$D=1,n=0$ 时用 $S=z,T=1$。下面对每个 $D\ge2$ 构造反例，并在 $D\ge3$ 时同时保留初始全实零点和已知零点。

固定 $\tau>0$，写 $N=D-1$，定义有限热多项式

$$
Q_n(z)=\exp(\tau D_z^2)z^n,\qquad P_n(y)=i^{-n}Q_n(iy).
$$

直接比较有限和的系数得 $Q_n'=nQ_{n-1}$，且 $P_n$ 是奇偶性与 $n$ 相同的实首一多项式，满足

$$
P_0=1,\qquad P_1=y,\qquad
P_{n+1}=yP_n-2\tau nP_{n-1}.
$$

逐次归纳可证 $P_n$ 的 $n$ 个根均为单实根，且相邻根组交错。具体地，若 $r_1<\cdots<r_n$ 是 $P_n$ 的根，交错与首一性给出 $\operatorname{sgn}P_{n-1}(r_j)=(-1)^{n-j}$。递推遂使 $P_{n+1}(r_j)$ 的符号为 $(-1)^{n-j+1}$，在每个相邻间隙有根。其最右端值为负、正无穷处为正；最左端值符号为 $(-1)^n$，负无穷处为 $(-1)^{n+1}$，故两侧再各有一根。这 $n+1$ 个不同根穷尽次数，均为单根，并建立下一步交错；$P_0,P_1$ 启动归纳。

令 $A$ 为 $P_N$ 的根组，取两两间距的正下界 $\delta$；$N=1$ 时 $A=\{0\}$，$\delta>0$ 任取。设

$$
\begin{aligned}
0<\epsilon&\le\frac{\delta^2}{64N},\qquad r=\frac\delta4,\\
P(y)&=\prod_{a\in A}(y-a),\qquad
R(y)=y+\epsilon\sum_{a\in A}\frac1{y-a},\\
V(y)&=P(y)^2+\epsilon\bigl(P''(y)P(y)-P'(y)^2\bigr).
\end{aligned}
$$

根组关于零对称，故 $R$ 为奇函数，$V$ 为次数 $2N$ 的实偶首一多项式。避开极点时 $V=P^2R'$；在每个极点 $a$，有 $V(a)=-\epsilon P'(a)^2<0$。在 $a\pm r$，其他极点距离至少为 $3\delta/4$，所以

$$
\epsilon\sum_{b\in A}\frac1{(a\pm r-b)^2}
\le\frac{\epsilon}{\delta^2}\left(16+\frac{16(N-1)}9\right)
\le\frac14.
$$

于是 $V(a\pm r)>0$。介值定理在每个 $(a-r,a)$ 和 $(a,a+r)$ 给出一个根。这 $2N$ 个区间互不相交，故其根穷尽 $V$ 的次数，均单重、非零，并成相反数对。恰有 $N$ 个正根 $y_1,\ldots,y_N$，且都不是极点。

还须保证临界值非零，才能得到有效读数。在任一临界点 $y$，Cauchy–Schwarz 不等式给出

$$
\left|\epsilon\sum_{a\in A}\frac1{y-a}\right|
\le\epsilon\sqrt{N\sum_{a\in A}\frac1{(y-a)^2}}
=\sqrt{N\epsilon}\le\frac\delta8.
$$

若其区间邻接非零极点 $a$，由对称与间距得 $|a|\ge\delta/2$、$|y|>\delta/4$，故 $|R(y)|>\delta/8$。若邻接中心极点，则 $0<|y|<\delta/4$；其余极点写为 $\pm a_j$，其中 $a_j\ge\delta$、$k=(N-1)/2$，且

$$
\frac{R(y)}y=1+\frac\epsilon{y^2}
+2\epsilon\sum_{j=1}^k\frac1{y^2-a_j^2},\qquad
\left|2\epsilon\sum_{j=1}^k\frac1{y^2-a_j^2}\right|
\le\frac{32\epsilon k}{15\delta^2}<\frac1{60}.
$$

因此中心情形也有 $R(y)/y>0$。现在取实首一观察切片

$$
T(z)=\prod_{a\in A}(z-ia)=Q_N(z),\qquad
S(z)=zT(z)-\epsilon T'(z).
$$

对称性保证系数为实数；次数分别为 $N$ 与 $N+1=D$。恒等式 $S(z)/T(z)=iR(-iz)$ 给出 $(S/T)'(iy_j)=R'(y_j)=0$，而 $S(iy_j)T(iy_j)\ne0$ 由临界值非零得到。故二者的 $N=D-1$ 个普通复读数完全相同，却不成比例。取任意子组也反驳所有 $n<D-1$，完成 $U$ 的必要性证明。

**即使初始切片全实根且已知有零点。** 将上述切片放在时间 $-\tau$，即取 $F_S(t,z)=\exp(-(t+\tau)D_z^2)S(z)$，$F_T$ 同理。有限热算子可逆且保持次数；两族满足 $F_t=-F_{zz}$。对 $j\ge1$ 逐项求导得 $D_z^{2j}(zT)=zD_z^{2j}T+2jD_z^{2j-1}T$，另将 $j=0$ 项直接代入，有

$$
\begin{aligned}
\exp(-\tau D_z^2)(zT)
&=(z-2\tau D_z)\exp(-\tau D_z^2)T,\\
F_T(0,z)&=z^N,\\
F_S(0,z)&=z^{N-1}\bigl(z^2-N(2\tau+\epsilon)\bigr).
\end{aligned}
$$

两个初始切片都全实根，零处消失阶分别恰为 $N$、$N-1$。当 $D\ge3$ 时二者均有已知零点，所以在这个受限类中，保证任意有效采样组可确定初始重数的门槛仍恰为 $D$。这不要求所有根单重。

小次数须另算。$D=1$ 且已知零点时，不用读数即可知重数为一。$D=2$ 时将初始切片写为 $az^2+bz$、$cz^2+dz$；时间 $-\tau$ 的切片为 $a(z^2+2\tau)+bz$、$c(z^2+2\tau)+dz$。其 Wronskian 为

$$
(ad-bc)(z^2-2\tau).
$$

在 $z=iy$、$y>0$ 处，第二因子不为零，因此一个有效相同读数即迫使二者成比例；零个读数则无法区分 $z$ 与 $z^2$。故已知初始零点且初始全实根的类，在 $D=1,2,\ge3$ 时的门槛依次为 $0,1,D$。

**简单零点与二重零点的显式三次例子。** 取 $\tau=1$，观察切片 $S=z^3+z$、$T=z^2+2$ 来自

$$
F_S(t,z)=z^3-(5+6t)z,\qquad F_T(t,z)=z^2-2t.
$$

两族满足热方程，初始切片分别为 $z(z^2-5)$ 与 $z^2$，零处分别单重、二重；二者在所有实 $t\ge0$ 仍全实根。直接计算得

$$
S'T-ST'=z^4+5z^2+2,\qquad
y_\pm=\sqrt{\frac{5\pm\sqrt{17}}2}.
$$

两个高度不同且为正，其平方均不为 $1$ 或 $2$，所以 $S(iy_\pm)T(iy_\pm)\ne0$，但两个 Wronskian 值都为零。在同一时间 $-1$ 的这两个有效探针上，普通 $h$ 读数完全相同。该例只保留这些对数导数，不保留未观测的 $F,F_z$ 值或更高阶导数。以上结论针对次数上限；已知确切次数是另一种信息，最坏采样组也不提供自适应最少查询数。

**已知恰为三次时，一个复读数即可识别重数：手工推导。** 上例比较了不同次数的多项式。若初始多项式的次数已知恰为三，且已知零处有根，信息量便不同。除以非零首项系数后，任意这样的实多项式及其热族可写为

$$
\begin{aligned}
f_{b,c}(z)&=z^3+bz^2+cz,\qquad b,c\in\mathbb R,\\
F_{b,c}(t,z)&=z^3+bz^2+(c-6t)z-2bt,\\
P_{b,c}(z)&=F_{b,c}(-\tau,z)
=z^3+bz^2+(c+6\tau)z+2\tau b,\qquad \tau>0.
\end{aligned}
$$

直接求导即有 $F_t=-F_{zz}$。初始零点的阶数在 $c\ne0$、$c=0,b\ne0$、$b=c=0$ 时依次为一、二、三。对任意 $y>0$，只在 $P_{b,c}(iy)\ne0$ 时读取完整复数 $h_{b,c}(iy)=-P_{b,c}'(iy)/P_{b,c}(iy)$。一个这样的有效读数就能唯一确定初始重数；此条件结论甚至不需要初始全实根。

证明是系数识别，而非一般位置的秩计数。比较两组 $(b,c)$、$(B,C)$，记 $P=P_{b,c}$、$Q=P_{B,C}$。直接展开得

$$
W(z):=P'Q-PQ'
=(B-b)(z^4+12\tau^2)+2(C-c)z^3
+(bC-cB)(z^2-2\tau).
$$

两个分母非零时，相同读数等价于 $W(iy)=0$。其虚部为 $-2(C-c)y^3$，所以 $C=c$；其实部遂为

$$
(B-b)\bigl(y^4+c(y^2+2\tau)+12\tau^2\bigr)=0.
$$

若 $c\ne0$，两个初始零点都单重。若 $c=0$，括号严格为正，故 $B=b$，二重与三重也被区分。这证明了全部情形。非首一多项式的归一化不改变对数导数、重数或分母是否为零。零个读数则无法区分初始全实根的 $z^3-z,z^3+z^2,z^3$，故在有效采样组意义下，恰三次类的门槛确为一个完整复探针。这不改变次数上限为三的类所需的三个探针，也没有给出其他恰切次数的通式。

**识别重数不等于重构多项式。** 上面的计算还给出完整纤维：在两个样本均有效的前提下，读数相同当且仅当

$$
C=c,\qquad \bigl(B=b\ \lor\ c=c_*\bigr),\qquad
c_*:=-\frac{y^4+12\tau^2}{y^2+2\tau}.
$$

若 $y^2\ne2\tau$，异常纤维的每个实 $b$ 都有效，因为

$$
\begin{aligned}
P_{b,c_*}(iy)&=(2\tau-y^2)
\left(b+\frac{2iy^3}{y^2+2\tau}\right)\ne0,\\
h_{b,c_*}(iy)&=\frac{2iy}{y^2-2\tau}.
\end{aligned}
$$

括号的虚部为正；而 $c_*<0$，故初始二次因子的判别式 $b^2-4c_*>0$，其根非零。因此整个异常纤维初始全实根且均单重。取 $\tau=1/2,y=2$，$z^3-(19/5)z$ 与 $z^3+z^2-(19/5)z$ 就给出相同读数 $4i/3$。若 $y^2=2\tau$，则 $c_*=-4\tau$，整个异常纤维都在探针处为零，不能作为有效读数计入。反之，在这个特殊高度且 $c\ne-4\tau$ 时，写 $u=\operatorname{Re}h$、$r=y\operatorname{Im}h$，直接代入得到

$$
h=-\frac{2b}{c+4\tau}+\frac{ic}{y(c+4\tau)},\qquad
c=\frac{4\tau r}{1-r},\qquad b=-\frac{2\tau u}{1-r}.
$$

这里 $r\ne1$，所以特殊高度的有效读数甚至可重构归一化三次式，但并不保证对整个类都能获取有效读数。

**采样安全与含噪识别仍需另证。** 对初始全实根的恰三次类，一个高度对所有成员都有效，当且仅当 $y^2>6\tau$。事实上

$$
P_{b,c}(iy)=b(2\tau-y^2)+iy(c+6\tau-y^2).
$$

在 $y^2>6\tau$ 时，若此值为零，先得 $b=0$，再得 $c=y^2-6\tau>0$，与 $z(z^2+c)$ 全实根矛盾。反之，若 $0<y^2\le6\tau$，初始多项式 $z^3+(y^2-6\tau)z$ 全实根，其观察切片 $z^3+y^2z$ 却在 $iy$ 为零，等号边界也不例外。

完整复读数不可换成一个 Pick 对角元。在 $\tau=1/2,y=1$ 时，$c=0$ 给出 $h=-b$。初始 $z^3$ 与 $z^3+z^2$ 的有效读数分别为 $0,-1$，但二者都满足 $K_h(i,i)=\operatorname{Im}h(i)=0$；这里 $K_h(z,w)=(h(z)-\overline{h(w)})/(z-\bar w)$。

即使保留完整复读数，统一正噪声容限也不存在。仍取 $\tau=1/2,y=1$，初始多项式 $f_\epsilon=z^3+z^2-\epsilon z$、$g=z^3+z^2$ 在 $0<\epsilon<1$ 时分别有单重、二重零点。前者二次因子的判别式为 $1+4\epsilon>0$，后者分解为 $z^2(z+1)$，故二者全实根，且

$$
h_\epsilon=\frac{-2-i\epsilon}{2-\epsilon},\qquad h_g=-1,\qquad
|h_\epsilon-h_g|=\frac{\sqrt2\epsilon}{2-\epsilon}\le\sqrt2\epsilon.
$$

给定任意噪声半径 $\eta>0$，取 $0<\epsilon<\min(1,\eta)$，两读数的中点便落在各自半径 $\eta$ 的误差圆内。该反例也适用于任一固定有限正高度组：$g$ 的观察切片在正虚轴上处处非零，因为其实部只有在 $y=1$ 才可能为零，此时虚部为二。故当 $\epsilon\to0$ 时，有限组上所有分母保持非零，读数差均趋于零。这是固定采样组的含噪障碍，不是自适应采样下界；精确识别不能替代实际获取的系数间隔或其他误差余量。

**确切四次的统一门槛仍为四：手工推导。** 三次的节省不能直接外推。固定 $\tau>0$，令初始实多项式 $f$ 的次数恰为四且 $f(0)=0$，取 $F_f(t,z)=\exp(-tD_z^2)f(z)$、$P_f(z)=F_f(-\tau,z)$，只在 $P_f(iy)\ne0$ 时读取完整复数 $h_f(iy)=-P_f'(iy)/P_f(iy)$。对整数 $n\ge0$，要求任意两个这样的初始全实根多项式，在任意一组双方均有效、两两不同的 $n$ 个正高度上，读数相同都能推出初始重数相同；这个保证成立当且仅当 $n\ge4$。

先证充分性，且不必假设初始全实根。归一化为首一后，写

$$
\begin{aligned}
f&=z^4+bz^3+cz^2+dz,\\
g&=f+uz^3+vz^2+wz,\\
P_f&=z^4+bz^3+(c+12\tau)z^2+(d+6\tau b)z+2\tau c+12\tau^2,\\
P_g-P_f&=uz^3+vz^2+(w+6\tau u)z+2\tau v.
\end{aligned}
$$

令 $W=P_f'P_g-P_fP_g'$。七次项抵消，故非零时次数至多为六。四个有效相同读数给出四个正虚轴根；实系数又给出其共轭的四个负虚轴根。这八个不同根迫使 $W=0$。其六、五、四次项系数依次为 $u$、$2v$、$(6\tau-c)u+bv+3w$，于是逐次得到 $u=v=w=0$。因此四个读数甚至恢复整个归一化多项式；更多读数时任选四个即可。

必要性须比较同为四次的初始切片。在 $\tau=1$ 时取

$$
\begin{aligned}
f&=z^4-7z^2=z^2(z^2-7),\\
g&=z^4+z^3-7z^2+4z=zq(z),\qquad q(z)=z^3+z^2-7z+4,\\
F_f(t,z)&=z^4-(7+12t)z^2+14t+12t^2,\\
F_g(t,z)&=F_f(t,z)+z^3+(4-6t)z.
\end{aligned}
$$

直接求导验证热方程和初始值。两初始零点的阶数分别为二、一。前者显然全实根；后者由 $q(-4)=-16$、$q(-3)=7$、$q(0)=4$、$q(1)=-1$、$q(2)=2$，在三个不交区间 $(-4,-3)$、$(0,1)$、$(1,2)$ 各有一根，穷尽三次式的次数，故也全实根。在观察时间 $-1$，记

$$
\begin{aligned}
P&=z^4+5z^2-2,\qquad Q=P+z^3+10z,\\
P'Q-PQ'&=(z^2+2)(z^4+23z^2+10),\\
s_0&=2,\qquad s_\pm=\frac{23\pm\sqrt{489}}2,\qquad y_j=\sqrt{s_j}.
\end{aligned}
$$

后二者是 $s^2-23s+10$ 的根；其和为正、积为正、判别式为正，故均为不同的正数，且 $2^2-23\cdot2+10=-32$ 保证都不等于二。三个正高度因此不同，Wronskian 在这些探针上为零。

还须逐一排除分母为零。写 $s=y^2$，则

$$
P(iy)=A(s):=s^2-5s-2,\qquad Q(iy)=A(s)+iy(10-s).
$$

在 $s_0=2$ 时有 $A=-8$；在另两根处有 $A=18s-12$，若为零则 $s=2/3$，但 $(2/3)^2-23(2/3)+10=-44/9\ne0$。所以三个 $P$ 值均非零，三个 $Q$ 值也因实部相同且非零而非零。双方的三个完整复读数完全相同，初始重数却不同。由这些读数组成的普通 Pick 矩阵也相同；此处不需要或声称它们为正。

最后令 $a=\sqrt\tau>0$，将初始多项式改为 $f_a(z)=a^4f(z/a)$、$g_a(z)=a^4g(z/a)$，热族改为 $a^4F_f(t/a^2,z/a)$ 及对应的 $g$ 族。链式法则保持热方程，实根性、确切次数和重数也保持，且在时间 $-\tau$，

$$
P_{f_a}(z)=a^4P(z/a),\qquad P_{g_a}(z)=a^4Q(z/a),\qquad
h_{f_a}(iay)=\frac{h_f(iy)}a,\qquad h_{g_a}(iay)=\frac{h_g(iy)}a.
$$

因此缩放后的三个高度对任意正观察尺度都给出有效的相同读数；取子组也反驳更少的读数，包括零个。这完成必要性证明。这里的下界针对所有有效采样组的统一保证，不声称每个三探针组都失败，也不排除特选或自适应的更短采样。

固定一个高度时，[时间取样比较](appendix-m-quartic-heat-times.md)区分统一四时间门槛、有条件的最优双时间恢复，以及包含极点的射影重构恰需三时间。该页还给出双时间组在初始全实根类中识别重数的精确判据：令 $a=t_1/y^2$、$b=t_2/y^2$、$p=a+b$、$q=ab$，则恰当且仅当 $144q^2+12p^2+4p-1=0$。此时系数仍可有歧义，已知零点阶数却被确定。两个正有理归一化时刻也能达到这个最小数目；实际时刻的有理性须另查高度，且精确识别不提供计时容差。完整证明、共振纤维和获取／噪声边界均见该页。即使获取整条正时间射影轨迹，单根与四重根的记录也能在统一弦距下任意接近；该页证明最优二次根半径阶，并保留独立的有限时间组仿射误差估计。若另给已知零点的正隔离间距与根半径先验，则单根对整个非单根类的最优噪声阶改为三次：满足上述判据的两个固定时刻已给出下界，三个指定时刻是另一方案，整条轨迹的单根／二重根例子给出同阶上界。在归一化间距 $0<\epsilon\le R/[64(R^2+16)]$ 内，每个非负时间都有精确单根／二重根混淆，故即使单时刻由已知半径和间距重新选择也不够；固定高度下最少且恰好需要两个时刻。若另允许高度随已知间距选择，则该页给出一次正时间读数的完整判别证明及归一化噪声余量；原始射影度量的跨间距余量不能直接沿用。随机统计保证与额外测量仍在这些结论之外。

惯性计数、Riccati 极限、带预算的典范乘积读出和已知次数重构使用不同信息。典范乘积设计用可求和尾项及共同漂移界给出有限正时间的简单／重零点分类，初始全实零点仍为输入；其归一化误差界不能无损改作原始误差界。Riccati 读数使用已知基点、热方程、实际函数值及其变化和移动时间极限，故不违反[有限射流与固定高度含噪读数的边界](appendix-m-finite-jets-and-simplicity.md)。一般固定时间插值不保留全局实零点；上述 Hermite 反例额外保留初始全实根，仍未保留算术恒等式、共同增长或系数界，也未保留指定解析芽的误差常数。恰三次识别还使用了确切次数，且仍无统一含噪保证；恰四次在固定时间改变高度、或在固定高度改变时间时，统一门槛都为四，而适当指定的两个时间已有条件地恢复归一化多项式，精确记录极点后，完整多项式重构最少且恰好需要三个指定时间。这与逐芽成立的三样本移动时间极限使用不同信息。这些论证没有获取或排除实际 $\Xi$ 的重零点，不补足独立算术 RH 证明的输入，也不解决一般 Hecke、Dedekind、Artin GRH。
