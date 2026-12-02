# O.2.7 半填充开链的纠缠下界 {#sec-ch39-s05-s08-s07-entanglement-lower-bounds}

::: {.remark #rem-ch39-p2e-tribonacci-log-entropy-lower title="实际 Tribonacci 开链选定切口的半填充熵对数下界"}
**手工推导。** 固定 $0<\rho<1$，采用实际偶数开链的跃迁 $(t_A,t_B,t_C)=(\rho^2,\rho,1)$ 和半填充熵。存在 $c_\rho>0$，使得对所有充分大的 $K$，下文构造的键词 $R^K(C)$ 所给开链在中心切口的熵至少为 $c_\rho\log N_K$，其中 $N_K=|R^K(C)|+1$。一列显式的实际前缀开链也在中心切口达到同样的对数下界。进一步，对每个充分大的偶数长度 $N$ 和任意起点 $s\ge0$，开链的中间三分之一内都存在一个切口，其前缀熵至少为 $c_\rho\log N$。必要时缩小 $c_\rho$，移动切口结论的长度门槛与 $s$ 无关。对数均为自然对数。站点与熵的约定见 [@rem-ch39-p2e-tribonacci-half-filled-interval]。

结合前面的统一区间上界，每条充分长实际偶链的前缀熵最大值为 $\Theta_\rho(\log N)$，且可在链的中间三分之一选到同阶切口。[@rem-ch39-p2e-tribonacci-log-interval-entropy]

**一列实际回文词。** 令 $\sigma$ 为附录 O.2.5 的 Tribonacci 替代，取 $\tau=\sigma^4$、$P=ABACABA$，并定义替代 $R$ 如下。

$$
R(A)=ABACABABACABA,\qquad R(B)=ABACABACABA,\qquad R(C)=ABACABA.
$$

附录 O.2.5 列出的三个四次替代像给出 $\tau(X)P=PR(X)$，其中 $X$ 为任一字母。逐个把 $P$ 移过替代像，等式就延伸到有限词。取越来越长的前缀得到 $\tau(W)=PR(W)$，而 $\tau(W)=W$。令 $D_K=P R(P)\cdots R^{K-1}(P)$，其中 $D_0$ 为空词。迭代得 $W=D_KR^K(W)$。$W$ 的第一个 $C$ 前面是 $ABA$，故 $R^K(C)$ 从第 $|D_K|+|R^K(ABA)|$ 条键开始出现。各 $R(X)$ 都是以 $X$ 为中心的奇长回文，首尾字母均为 $A$，且 $A$ 与 $\{B,C\}$ 中的字母交替出现。因此 $R^K(C)$ 是以 $C$ 为中心的奇长回文，且 $7^K\le|R^K(C)|\le13^K$。中心键把偶数开链分成等长的两半。

**零能消元。** 记这条孤立的物理开链为 $H^{(0)}$。在第 $j<K$ 级，保留键词 $R^{K-j}(C)$ 中各 $R$ 像的交界站点和两端站点。其余站点恰好是 $B,C$ 键的端点。在每个 $R(X)$ 内，这些去掉的站点组成一条偶数路径。对它们取零能 Schur 补，得到保留站点上的链 $H^{(j+1)}$，键词为 $R^{K-j-1}(C)$。具体计算如下。

第 $j$ 级的 $A,B,C$ 跃迁绝对值分别以 $(a_j,b_j,c_j)$ 为 $\rho$ 的指数，初值为 $(2,1,0)$。有效跃迁可以带符号。消去块 $B_j$ 是各替代像内部偶数路径的直和。按奇偶站点重排，每个分量的非对角块都是双对角矩阵。其对角由 $B,C$ 键配对，移位部分来自间隔的 $A$ 键。若 $a_j=b_j+1$ 且 $c_j\le b_j$，对角绝对值至少为 $\rho^{b_j}$，移位部分的算子范数至多为 $\rho^{a_j}$。反三角不等式给出 $\|B_j^{-1}\|\le\rho^{-b_j}/(1-\rho)$。这里及下文的 $\|\cdot\|$ 表示算子范数。

设一段有奇数条键，依次带符号的跃迁为 $u_0,\ldots,u_{\ell-1}$。指定首站点值为 $1$、末站点值为 $0$，解内部的零能方程。奇数坐标为零，偶数坐标由 $-u_{2r}/u_{2r+1}$ 依次累乘得到。因为第 $2r+1$ 个站点的方程恰好给出这个比值，偶数站点的内部方程自动满足。代入取值为零的端点方程，所得有效跃迁绝对值为 $\prod_{r\ \mathrm{even}}|u_r|/\prod_{r\ \mathrm{odd}}|u_r|$。在取值为一的端点，方程给出零对角项。不同段只在保留站点相接，因此不会产生其他边。从零开始给键编号，按奇偶位置数三个替代像中的各类字母，得到

$$
(a_{j+1},b_{j+1},c_{j+1})=(7a_j-4b_j-2c_j,\ 6a_j-3b_j-2c_j,\ 4a_j-2b_j-c_j).
$$

代入递推式可得每一级都满足 $c_j=2j^2+4j$、$b_j=c_j+2j+1$ 和 $a_j=b_j+1$。上述消去块逆范数估计因此适用于每一步。

**物理站点上的范数。** 记 $L_j$ 为由第 $j$ 级站点上的数据向物理站点作的延拓，在已消去的站点解零能方程。依次复合上述延拓即得 $L_j$。各保留站点由奇长段 $R^j(X)$ 相连。$L_j$ 的一列只支撑在指定初值的站点及其相邻段的内部，且只落在与该站点同奇偶性的物理站点上。这可由直接解各原始段的零能方程得到，也可由逐级消元的唯一性得到。相邻两列的支撑奇偶性相反，其他列的相邻段内部不相交。因此 $G_j=L_j^*L_j$ 为对角阵。

设 $h_j(X)$ 为从一端赋值 $1$ 时，物理段 $R^j(X)$ 内部对列范数平方的贡献。回文的反射对称性使两端得到同一个 $h_j(X)$。在类型 $U,V$ 的内部交界处，列范数平方为 $g_j(U,V)=1+h_j(U)+h_j(V)$，在物理端点则为 $1+h_j(U)$。令 $m_j=\min_{U,V}g_j(U,V)$、$M_j=\max_{U,V}g_j(U,V)$，按同一局部段公式取遍九种字母对。端点列范数平方介于 $m_j/2$ 与 $M_j$ 之间。

计算第 $j+1$ 级的内部列时，先延拓到第 $j$ 级，再用 $L_j$ 中支撑互不相交的列延拓到物理站点。设初值的站点成为两条 $A$ 键的交界。左右各偏移两个站点的坐标绝对值为 $\rho^{a_j-b_j}=\rho$，对应 $B,A$ 两键的交界。其他非零坐标的偏移是至少为四的偶数。由于每段以 $ABAC$ 起头，后续字母对均为 $AB$ 或 $AC$，这些坐标的交替指数至少为 $(a_j-b_j)+(a_j-c_j)=2j+3$。每段最多十三条键，所以两侧这样的额外项合计最多十项。由此得到

$$
g_{j+1}(U,V)=g_j(A,A)+2\rho^2 g_j(A,B)+r_j(U,V),\qquad
0\le r_j(U,V)\le10\rho^{4j+6}M_j .
$$

置 $\gamma=1+2\rho^2$。共同的两项给出 $m_{j+1}\ge\gamma m_j$，而 $M_{j+1}\le(\gamma+10\rho^{4j+6})M_j$。从 $m_0=M_0=1$ 出发，因 $1+10\rho^{4j+6}/\gamma$ 的乘积收敛，有 $\gamma^j\le m_j\le M_j\le C_\rho\gamma^j$，其中 $C_\rho$ 有限。由于每一步至多有十三列参与，且系数绝对值均至多为一，也有 $M_j\le13^j$。

取 $1\le k<K$，令 $D$ 为第 $k$ 级前所有已消去站点对应的物理子块。在 $D$ 内依次消元，消去块仍是 $0\le j<k$ 对应的 $B_j$，因为先取早先消去块的 Schur 补与先限制到这些站点可交换。因此 $D$ 可逆。零能处的分块逆公式把每一步的逆写成消去块的逆，加上 Schur 补的逆经零能延拓共轭所得的一项。迭代得到 $D^{-1}=\sum_{j<k}W_jB_j^{-1}W_j^*$，其中 $W_j$ 是 $L_j$ 限制到第 $j$ 步消去块的列和 $D$ 的行。利用上述范数估计和 $b_j$ 的单调性，有

$$
\|D^{-1}\|\le\frac{1}{1-\rho}\sum_{j<k}M_j\rho^{-b_j}
\le C_\rho'\gamma^k\rho^{-b_{k-1}} .
$$

**中心切口的频带。** 按消去站点与保留站点重排，写 $H^{(0)}=\begin{pmatrix}D&E\\E^*&A_0\end{pmatrix}$。第 $k$ 级有 $H^{(k)}=A_0-E^*D^{-1}E$、$L_k=\binom{-D^{-1}E}{1}$ 与 $G_k=1+E^*D^{-2}E$，其中 $1$ 是恒等矩阵。定义等距映射 $V=L_kG_k^{-1/2}$，令 $T=G_k^{-1/2}H^{(k)}G_k^{-1/2}$。仅保留 $T$ 的 $C$ 边得到 $T_C$。因为 $k<K$，这些边两两无公共端点。令 $f_k$ 为 $T$ 的中心 $C$ 边上的矩阵元绝对值。范数估计给出

$$
\frac{\rho^{c_k}}{M_k}\le f_k\le \frac{2\rho^{c_k}}{m_k},
\qquad
\|T-T_C\|\le \frac{4\rho^{b_k}}{m_k}.
$$

后一不等式来自最大行绝对值和。特别地，当 $k+1<K$ 时有 $f_{k+1}/f_k\le(2C_\rho/\gamma)\rho^{4k+6}$。所以从一个只依赖于 $\rho$ 的门槛起，频带 $\mathcal B_k=[f_k,2f_k]$ 两两不交。

在 $z=i\omega$ 处，令 $V_z=\binom{-(D-z)^{-1}E}{1}G_k^{-1/2}$，并置

$$
M(z)=G_k^{-1/2}\bigl[A_0-z-E^*(D-z)^{-1}E\bigr]G_k^{-1/2}.
$$

分块逆公式给出

$$
(H^{(0)}-z)^{-1}
=\operatorname{diag}((D-z)^{-1},0)+V_zM(z)^{-1}V_{\bar z}^* .
$$

把 $(D-z)^{-1}$ 展开为 $D^{-1}+zD^{-2}+z^2D^{-1}(D-z)^{-1}D^{-1}$，可得 $M(z)=T-z-z^2F^*(D-z)^{-1}F$，其中 $F=D^{-1}EG_k^{-1/2}$ 且 $F^*F=1-G_k^{-1}$，故 $\|F\|\le1$。$V_z-V$ 的上块为 $-z(D-z)^{-1}F$，下块为零。因此 $\|V_z-V\|\le\omega\|D^{-1}\|$，在 $\bar z$ 处同样成立。置 $\epsilon=\omega\|D^{-1}\|+\|T-T_C\|/\omega$，则 $\|M(z)-(T_C-z)\|\le\omega\epsilon$。若 $\epsilon\le1/2$，由 $\|(T_C-z)^{-1}\|\le1/\omega$ 和几何级数得 $\|M(z)^{-1}\|\le2/\omega$ 与 $\|M(z)^{-1}-(T_C-z)^{-1}\|\le2\epsilon/\omega$。代入分块逆公式得到

$$
\omega\|(H^{(0)}-i\omega)^{-1}-V(T_C-i\omega)^{-1}V^*\|\le8\epsilon .
$$

在 $\mathcal B_k$ 上，$\epsilon$ 的两项分别至多为只依赖于 $\rho$ 的常数乘以 $\rho^{c_k-b_{k-1}}=\rho^{2k+3}$ 和 $\rho^{b_k-c_k}=\rho^{2k+1}$。所以从固定门槛起，对 $k<K$，频带 $\mathcal B_k$ 上积分的范数误差一致为 $O_\rho(\rho^{2k+1})$。

$V$ 对应中心边两个端点的列，在各自的半链上都有一定的质量。具体地，$R^k(C)=R^{k-1}(ABA)R^{k-1}(C)R^{k-1}(ABA)$ 至少有 $4|R^{k-1}(A)|$ 条键，而 $|R^{k-1}(A)|$ 是第 $k-1$ 级三个长度中最大的一个。由三个替代像的字母计数 $(7,4,2)$、$(6,3,2)$ 和 $(4,2,1)$ 可归纳得到后一事实。因此，两个中心边端点各自对应的第 $k-1$ 级列都完整地落在自己一侧。这一列以系数一进入第 $k$ 级延拓。由第 $k-1$ 级各列支撑互不相交，归一化后同侧的范数平方至少为 $m_{k-1}/(2M_k)\ge\mu_\rho>0$，其中 $\mu_\rho=(2C_\rho\gamma)^{-1}$。把 $V$ 的这两列截到各自的半链上再归一化，得到实单位向量 $l_k,r_k$。由第 $k$ 级的列支撑互不相交，$V^*$ 将它们分别映到相应的坐标向量，系数绝对值至少为 $\sqrt{\mu_\rho}$。由于与设初值站点相连的每个原始段至多有 $13^k$ 条键，这两个向量的支撑距物理切口至多 $2\cdot13^k$ 个站点。

在中心二聚体上，$\operatorname{Re}(T_C-i\omega)^{-1}$ 的非对角项为带符号跃迁除以 $f_k^2+\omega^2$。其符号固定，且在 $\mathcal B_k$ 上绝对值至少为 $1/(5f_k)$。这里 $\operatorname{Re}$ 取厄米实部，对复对称的预解式也就是逐项取实部。用 $l_k,r_k$ 取此矩阵元并积分，二聚体近似所得积分绝对值至少为 $\mu_\rho/5$。提高只依赖于 $\rho$ 的门槛 $k_0(\rho)$ 后，上述积分误差给出

$$
\left|\int_{\mathcal B_k} l_k^*\operatorname{Re}(H^{(0)}-i\omega)^{-1}r_k\,d\omega\right|
\ge\frac{\mu_\rho}{10}\qquad(k_0(\rho)\le k<K).
$$

**接入外段后的误差。** 对任意正跃迁开路径，从一端将站点编号为 $0,\ldots,d-1$，跃迁记为 $u_r$。在 $\omega>0$ 时，$(H-i\omega)^{-1}$ 的端点列可写成 $i(-i)^r v_r$。代入得 $\omega v_0+u_0v_1=1$。对 $r\ge1$，有 $u_{r-1}v_{r-1}=\omega v_r+u_rv_{r+1}$，其中 $u_{d-1}=v_d=0$。从正的 $v_{d-1}$ 向后递推，再按首式归一化，得 $v_r>0$。乘以 $v_r$ 后求和并消去相邻项，得 $\Phi_r=\omega\sum_{n\ge r}v_n^2=(\omega v_r+u_rv_{r+1})v_r$。

对连续站点块 $J$，记 $d_J=\det(\omega+iH_J)$，其中 $d_\varnothing=1$、$d_{[r,r]}=\omega$。按首行展开，在 $r<q$ 时有 $d_{[r,q]}=\omega d_{[r+1,q]}+u_r^2 d_{[r+2,q]}$，故这些多项式的系数均非负。对 $q<d-1$ 的偶数站点前缀 $B=[0,q]$，向后递推得到

$$
\left(\prod_{r=0}^{q-1}u_r\right)
\binom{\omega v_0+u_0v_1}{v_0}
=
\begin{pmatrix}d_{[0,q]}&d_{[0,q-1]}\\ d_{[1,q]}&d_{[1,q-1]}\end{pmatrix}
\binom{v_q}{u_qv_{q+1}} .
$$

作用在 $(\omega v_{r+1}+u_{r+1}v_{r+2},v_{r+1})^{\mathsf T}$ 上的每一步矩阵为 $u_r^{-1}\begin{pmatrix}\omega&u_r^2\\1&0\end{pmatrix}$。从 $q$ 处的 $(\omega v_q+u_qv_{q+1},v_q)^{\mathsf T}$ 出发，乘积满足行列式递推，得到所示各项。保留右侧的对角项并相乘。零频时，偶数路径唯一的完美匹配将相邻站点依次配对，故 $d_{[0,q]}(0)d_{[1,q-1]}(0)=(\prod_{r=0}^{q-1}u_r)^2$。由于 $d_{[1,q-1]}(\omega)\ge d_{[1,q-1]}(0)$，可得

$$
\frac{\Phi_{q+1}}{\Phi_0}\le\frac{d_B(0)}{d_B(\omega)}
=\prod_{\lambda>0,\ \lambda\in\operatorname{Spec}H_B}
  \frac{\lambda^2}{\lambda^2+\omega^2}
\le \left(\frac{\delta_B}{\omega}\right)^2,\qquad
\delta_B=\min_{\lambda\in\operatorname{Spec}H_B}|\lambda|.
$$

这里交替站点符号把能级配成 $\pm\lambda$，乘积计入重数，零频匹配给出可逆性。端点整列的范数至多为 $1/\omega$，而尾段与整列的范数平方之比为 $\Phi_{q+1}/\Phi_0$，所以尾段范数至多为 $\delta_B/\omega^2$。

在孤立回文链的两端，分别朝内取首个 $R^{K-1}(A)$ 段作为偶数站点缓冲块 $B$。其零能逆矩阵中两端之间的条目绝对值为 $\prod_{r\ \mathrm{odd}}u_r/\prod_{r\ \mathrm{even}}u_r=\rho^{-a_{K-1}}$。因为该端点余子式的绝对值为 $\prod_{r=0}^{q-1}u_r$，而行列式绝对值由匹配给出，为 $(\prod_{r\ \mathrm{even}}u_r)^2$。这个段的交替指数由 $R$ 的递推确定，正是 $a_{K-1}$，所以 $\delta_B\le\rho^{a_{K-1}}$。从回文任一端继续朝中心走，接下来是类型为 $B,A$ 的两段，每段长至少 $7^{K-1}$。对充分大的 $K$，有 $2\cdot13^{K/2}<2\cdot7^{K-1}$。因此对 $k\le K/2$，从任一端点看，两个取矩阵元的向量均支撑在缓冲块以外的尾段。

现在取任意包含这个回文的实际偶数开链 $H$。删去回文与外段之间至多两条连接键，得到 $H_0$，其在回文上的预解式等于 $H^{(0)}$ 的预解式。令 $G_H=(H-i\omega)^{-1}$、$G_0=(H_0-i\omega)^{-1}$，则

$$
G_H-G_0=-G_H(H-H_0)G_0 .
$$

由于 $G_0r_k$ 支撑在回文内，每条连接键只贡献一项，将回文端点坐标送到相邻外段站点，跃迁绝对值至多为一。回文预解式作为矩阵是对称的，所以其端点到 $r_k$ 的标量由端点列的尾段范数控制。结合 $\|G_H\|\le1/\omega$，这对向量的矩阵元误差至多为 $2\delta_B/\omega^3$，取实部时也成立。对 $\mathcal B_k$ 积分，误差至多为 $\delta_B/f_k^2$。由 $M_k\le13^k$ 和显式指数，对 $k\le K/2$，这个误差至多为

$$
13^{2k}\rho^{a_{K-1}-2c_k}\le13^K\rho^{K^2-2K-2}\longrightarrow0 .
$$

因此对所有充分大的 $K$，每个满足 $k_0(\rho)\le k\le\lfloor K/2\rfloor$ 的频带，在任一这样的包含链上给出的矩阵元积分绝对值都至少为 $\mu_\rho/20$。孤立回文也包含在内。

**在占据投影中累加频带贡献。** 对一条正跃迁链，$\operatorname{Re}G_H$ 的各条目在改变 $\omega$ 时符号固定。对 $i<j$，逆矩阵条目的余子式为 $(-1)^{i+j}$ 乘以其间的跃迁积，再乘以 $i$ 前方和 $j$ 后方两段站点的行列式。这是因为沿连接 $i,j$ 的三对角条目展开余子式时，其间的键必须全部选取。若 $J$ 有 $m$ 个站点，则 $\det(H_J-i\omega)=(-i)^m d_J(\omega)$。除以全行列式后，所得相位为 $i(-i)^{j-i}$，其余因子为正。因此偶数距离时实部为零，奇数距离时实部的符号为 $(-1)^{(j-i-1)/2}$。

令 $Q$ 投影到中心键左侧的前缀，在孤立回文或其包含链中均如此。偶数开链可逆，由谱分解可知预解式实部在算子范数下绝对可积。逐个能级积分得

$$
P_-=\frac{1-\operatorname{sgn}H}{2},\qquad
\operatorname{sgn}H=\frac{2}{\pi}\int_0^\infty\operatorname{Re}G_H\,d\omega .
$$

因为 $l_k,r_k$ 支撑在切口两侧，每个频带上 $Q\operatorname{Re}G_H(1-Q)$ 的积分，其 Hilbert–Schmidt 范数至少为 $\mu_\rho/20$。由逐项固定的符号，各条目的全积分平方至少为不相交频带的积分平方之和。记 $C_I$ 为 $P_-$ 在前缀 $I$ 上的压缩。由 $P_-^2=P_-$，$C_I(1-C_I)$ 是 $P_-$ 的跨切口块与其伴随的乘积。由 $-\log u\ge1-u$，熵函数满足 $h(x)\ge2x(1-x)$，端点由连续性得到。因此

$$
S(I)\ge 2\|QP_-(1-Q)\|_{\mathrm{HS}}^2
\ge \frac{2}{\pi^2}\bigl(\lfloor K/2\rfloor-k_0(\rho)+1\bigr)
 \left(\frac{\mu_\rho}{20}\right)^2 .
$$

这就证明了回文物理切口处的熵在任意包含它的偶数开链上至少按 $K$ 线性增长，下界与所接外段无关。对孤立回文，有 $\log N_K\le K\log13+\log2$。

**适用的起点和切口。** 定义 $p_0$ 为空词，并令 $p_{n+1}=\sigma(p_n)A$。因为每个替代像都以 $A$ 开头，这些都是 $W$ 的前缀。这里有 $p_3=P$、$p_4=P^2$ 以及 $p_{n+4}=\tau(p_n)p_4=PR(p_n)P$。从而对 $K\ge1$ 有 $p_{4K-1}=D_{K-1}R^K(C)\operatorname{rev}(D_{K-1})$，其中 $\operatorname{rev}$ 将词反向。这些前缀都是奇长回文，其中心键达到同一下界。由 $|D_{K-1}|=\sum_{j=1}^{K-1}|R^j(C)|\le|R^K(C)|/6$，其长度的对数为 $O(K)$。对每个固定起点 $s$，当 $|D_{K-1}|\ge s$ 时，两端各删去 $s$ 个站点，仍保留居中的 $R^K(C)$，由此得到该起点处的中心切口子序列。

每个 $R^{K+1}(X)$ 块都包含 $R^K(C)$，因为每个 $R(X)$ 都含 $C$。在 $W=D_{K+1}R^{K+1}(W)$ 中，初始词长至多为 $(13/12)13^{K+1}$，后续每个块长至多为 $13^{K+1}$。因此任意长为 $4\cdot13^{K+1}$ 的键区间都含一个完整的 $R^{K+1}(X)$ 块。经过初始词后，剩余长度足以跨过所遇首块的余部和紧接的一个完整块。在 $N$ 站点链中，从 $\lceil N/3\rceil$ 到 $\lfloor 2N/3\rfloor$ 的站点间至少有 $N/3-2$ 条键。取使 $4\cdot13^{K+1}$ 能容纳于这些键中的最大 $K$，则 $K=\log_{13}N+O(1)$，所含回文的切口位于中间三分之一内。此外，对任意充分大的偶数 $N$，取满足 $13^K+1\le N$ 的最大 $K$，仍有 $K=\log_{13}N+O(1)$。取出现于足够靠右位置的 $R^K(C)$，在两边各加 $(N-N_K)/2$ 个站点，便得到该长度在某个起点的中心切口实例。

对每个指定的起点，下文还构造了一列中点熵一致有界的半链长。附录 O.2.3 指定前缀的中点熵见 [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity]。偶数替代层的首项系数见 [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]。典型半链长的首项系数见 [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]。其他预定移动切口的下界仍是开放问题。见 [@prob-ch39-p2e-fractal-horizon]。
:::

::: {.remark #rem-ch39-p2e-tribonacci-centered-palindrome-entropy title="中央 C 回文切口的对数熵系数"}
**手工推导。** 固定 $0<\rho<1$。在跃迁为 $(\rho^2,\rho,1)$ 的实际偶长 Tribonacci 半填充开链中，若键词包含完整的 $R^K(C)$，记 $S$ 为该块中央键处的切口熵。令 $\Lambda=\beta^4$，其中 $\beta>1$ 且 $\beta^3=\beta^2+\beta+1$。对于任意两侧外段，
$$
S\ge K\log 2-O_\rho(1).
$$
若站点数满足 $N\le B\Lambda^K$，其中 $B$ 固定，则
$$
S=K\log 2+O_{\rho,B}(1)
 =\frac{\log 2}{\log\Lambda}\log N+O_{\rho,B}(1).
$$
误差对出现位置和起点一致。对数均为自然对数。

只消去所选块内部的站点，保留块的端点、外段和第 $k$ 级交界站点。沿用 O.2.7 中的归一化零能延拓 $V_k$、九种内部交界类型的列平方范数极值 $m_k,M_k$ 和跃迁指数
$$
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1,\qquad
\gamma=1+2\rho^2.
$$
各列支撑互不相交，$\gamma^k\le m_k\le M_k\le C_\rho\gamma^k$。对 $k\ge1$，累计消去块 $D_{\rm el}$ 的逆满足 $\|D_{\rm el}^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}})$。当 $t\|D_{\rm el}^{-1}\|\le1/2$ 时，用第 $k$ 级归一化 Schur 矩阵在 $it$ 处的预解式经 $V_k$ 延拓，所得近似与物理预解式之差乘以 $t$ 后，算子范数为 $O(t\|D_{\rm el}^{-1}\|)$。这些估计保留全部外部跃迁。[@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

对每个 $k<K$，中央 $C$ 键是七键父块 $ABACABA$ 的第 $3$ 键（从零编号），连接站点 $3,4$。它的两条 $A$ 连接通往 $2,5$，四个站点都在父块内部，对 $k=K-1$ 也成立。中央二聚体的归一化跃迁幅值 $f_k\asymp_\rho\rho^{c_k}/m_k$，两条连接的耦合矩阵范数 $d_k=O_\rho(\rho^{a_k}/m_k)$。令
$$
t_k=\rho^{c_k-k}/m_k,\qquad \mathcal I_k=[t_{k+1},t_k],\qquad k_0\le k<K,
$$
其中 $k_0\ge1$ 仅依赖于 $\rho$，取充分大。用 O.2.7 的二聚体块求逆估计，断开两条 $A$ 连接产生的预解式误差乘以 $t$ 后至多为 $d_k^2/(f_kt)+2d_k/f_k+(d_k/f_k)^2$。二聚体逆的范数至多为 $1/f_k$，其余部分的预解式块的范数至多为 $1/t$。频带上端的 Schur 误差为 $O_\rho(\rho^{k+3})$，下端的二阶连接误差为 $O_\rho(\rho^{k-1})$，因为
$$
c_k-k-b_{k-1}=k+3,\qquad
2a_k-c_k-(c_{k+1}-(k+1))=k-1.
$$
此外 $d_k/f_k=O_\rho(\rho^{2k+2})$。由 $m_{k+1}\ge\gamma m_k$ 和质量上界，$t_{k+1}<t_k$，且 $\log(t_k/t_{k+1})=O_\rho(k+1)$。[@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

令 $Q$ 为切口左侧的投影，$Q^\perp=I-Q$。只有中央二聚体的两列可能跨切口。在跨切口的 $R^k(C)$ 段内，细一级网格的 $0,2$ 号列支撑至多到 $3$，$7,5$ 号列支撑最早从 $4$ 开始。其余向内的未归一化系数从偏移四格起，绝对值至多为 $\rho^{2k+1}$。结合细级列范数和支撑，把两列各截取到种子一侧并重新归一化，范数误差为 $O_\rho(\rho^{2k+1})$。第 $0$ 级两列本来就是单站点。截取后，断开模型的跨切口块仅来自中央二聚体。物理复预解式的跨块秩至多为一，因为左侧块方程的右端只含一条切口跃迁。实部的跨块秩至多为二，截取后的比较矩阵秩至多为一。记 $F_{\mathcal I}=(2/\pi)\int_{\mathcal I}\operatorname{Re}(H-it)^{-1}\,dt$。逐频率用上述秩界，将算子范数误差积分为迹范数误差 $O_\rho((k+1)\rho^{k-1})$。把二聚体的积分延至全正轴另耗费
$$
O_\rho(f_k/t_k+t_{k+1}/f_k)=O_\rho(\rho^k+\rho^{3k+5}).
$$
完整积分给出一项带符号的单位向量外积。这些误差可求和，最后一个频带延伸至 $t_K$。孤立块在第 $K$ 级只剩两个保留站点，$t_K$ 以下的物理积分统一由下文的迹估计处理。

为控制任意外段，直接计算物理预解式的符号。设物理站点 $x<y$，连接键的跃迁为 $w_j>0$，并记 $d_J(t)=\det(t+iH_J)$，空块的行列式取一。余子式展开给出
$$
(H-it)^{-1}_{xy}
 =i(-i)^{y-x}\,
 \frac{d_{<x}(t)\,d_{>y}(t)}{d_{\rm full}(t)}
 \prod_{j=x}^{y-1}w_j .
$$
其中 $<x$、$>y$ 是两端的连续站点块。由递推 $d_{[r,q]}=t d_{[r+1,q]}+w_r^2d_{[r+2,q]}$ 及单站点值 $t$，$t>0$ 时行列式均为正。实部在 $y-x$ 为偶数时为零，否则符号为 $(-1)^{(y-x-1)/2}$。在物理站点及其种子坐标上施加规范因子 $(-1)^{\lfloor x/2\rfloor}$，零能延拓列由交替符号变为非负。再将跨切口块的左行乘以 $(-1)^x$，物理实预解式跨块逐项非负。若二聚体的种子为 $x,x+\ell$，奇长段消元后的跃迁符号为 $(-1)^{(\ell-1)/2}$，乘上两端规范因子后为 $(-1)^x$。左侧延拓列只支撑在与种子同奇偶的站点上，故再乘左行符号后外积为正。记 $\widehat F_{\mathcal I}$ 为施加这两步变换后的积分跨块，$\widehat Z$ 为相应的 $\operatorname{sgn}H$ 跨块，$u_k,v_k$ 为截取后的非负单位列。于是
$$
\|\widehat F_{\mathcal I_k}-u_kv_k^*\|_1\le\epsilon_k,
\qquad
\epsilon_k=O_\rho((k+1)\rho^{k-1}),
\qquad
u_k^*\widehat Z v_k\ge 1-\epsilon_k .
$$
最后一个不等式来自逐项符号，频带外的积分在这个配对中也非负。[@rem-ch39-p2e-tribonacci-log-entropy-lower]

跨级重叠由同一七键网格确定。从第 $k+1$ 级细化至第 $k$ 级时，中央站点 $3,4$ 分别只能由同奇偶性的粗级种子 $7,0$ 延拓得到。两条路径均为四格，未归一化系数的绝对值为 $\rho^{2a_k-b_k-c_k}=\rho^{2k+3}$。在 $\ell>k$ 的重叠中，之后各步的未归一化系数绝对值至多为一，归一化质量之比开方后为 $O_\rho(\gamma^{-(\ell-k)/2})$。因为粗级列属于细级延拓的值域，而 $V_k^*QV_k$ 为对角阵，投影只以细列的本侧平方质量乘重叠，重新归一化只带来有界因子。因此每侧的跨级重叠为 $O_\rho(\rho^{2k+3}\gamma^{-(\ell-k)/2})$。将 $u_k,v_k$ 排成列矩阵 $U,V$，记列数 $m=K-k_0$。两个 Gram 矩阵与单位阵之差的迹范数均由非对角元的绝对值之和控制，为 $O_\rho(1)$。增大固定的 $k_0$，可使此和小于 $1/2$。若 $U_o,V_o$ 为相应的极分解等距因子，则由 $|\sqrt{x}-1|\le|x-1|$，
$$
\|U-U_o\|_1+\|V-V_o\|_1=O_\rho(1).
$$

偶长物理链可逆，半填充投影为 $(I-\operatorname{sgn}H)/2$。其左侧压缩 $C_I$ 满足 $C_I(I-C_I)=ZZ^*/4$，其中 $Z=Q\operatorname{sgn}(H)Q^\perp$ 与 $\widehat Z$ 的奇异值相同。因此 $S=\sum_i\varphi(s_i(\widehat Z))$，其中
$$
\varphi(s)=h\!\left(\frac{1+\sqrt{1-s^2}}{2}\right),\qquad 0\le s\le1 .
$$
这里 $h$ 为二元熵，$\varphi$ 常值延拓到 $s>1$ 后仍为 $1$-Lipschitz，且 $\varphi(0)=0$、$\varphi(1)=\log 2$。由于 $\|\widehat Z\|\le1$，用 $U_o,V_o$ 替换 $U,V$ 在配对和中只损失 $O_\rho(1)$。Ky Fan 不等式于是给出
$$
\sum_{i=1}^m s_i(\widehat Z)\ge
 \operatorname{Re}\operatorname{Tr}(U_o^*\widehat Z V_o)
 \ge m-O_\rho(1).
$$
前 $m$ 个奇异值距一的总亏量有界，故 $S\ge m\log 2-O_\rho(1)$，适用于任意外段。[@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

上界还需控制物理链的频带外积分。在 $t_{k_0}$ 以上，用跨块秩二和 $\|\operatorname{Re}(H-it)^{-1}\|\le2/t^2$ 得到 $O_\rho(1)$ 的迹范数。低频取 $J=\lfloor K\log\Lambda\rfloor$ 和 O.2.6 的
$$
a_\rho=\frac{2\log(1/\rho)}{(\log\Lambda)^2},\qquad
T_J=e^{-a_\rho J^2},\qquad t_K\le\rho^{2K^2}\le T_J .
$$
在全链能量 $\lambda$ 上，低于 $t_K$ 的积分乘子绝对值至多为 $(2/\pi)\arctan(t_K/|\lambda|)\le T_J/\sqrt{\lambda^2+T_J^2}$。取 $k_0$ 足够大，使 $K>k_0$ 时 $J$ 到达 O.2.6 的适用门槛。其全链迹估计给出 $O_\rho(1+Ne^{-J})=O_{\rho,B}(1)$。连同频带误差和极分解估计，$\|\widehat Z-U_oV_o^*\|_1=O_{\rho,B}(1)$。后者有 $m$ 个单位奇异值，其余为零。奇异值的迹范数变差不等式和 $\varphi$ 的 Lipschitz 界给出 $S=m\log 2+O_{\rho,B}(1)$。有限个 $K\le k_0$ 由 $S\ge0$ 和在长度受限时的 $S\le(N/2)\log 2$ 吸收。孤立的 $K=0$ 块是两站点链，中央熵为 $\log 2$。[@rem-ch39-p2e-tribonacci-log-interval-entropy]

O.2.7 的回文前缀满足 $p_{4K-1}=D_{K-1}R^K(C)\operatorname{rev}(D_{K-1})$。孤立块的站点数为 $|R^K(C)|+1$。前缀链从两端各删去 $s$ 个站点，在 $0\le s\le |D_{K-1}|$ 时保留同一中央块，站点数为 $|p_{4K-1}|+1-2s$。字母长度权重 $(1,\beta-1,\beta^{-1})$ 在 $R$ 下放大 $\Lambda$ 倍，因而 $\beta^{-1}\Lambda^K\le |R^K(X)|\le\beta\Lambda^K$。两族的站点数均为 $\Theta(\Lambda^K)$，常数对允许的 $s$ 一致。每个固定起点 $s$ 最终都能取这些对称截短，中点的系数均为 $\log 2/\log\Lambda$。[@rem-ch39-p2e-tribonacci-log-entropy-lower]

在 $W=D_jR^j(W)$ 中，$|D_j|<3\Lambda^j$，各后续块至多长 $\beta\Lambda^j$。任一含至少 $7\Lambda^j$ 条键的区间都越得过初始前缀或首个不完整块，并容纳一个完整的第 $j$ 级块。取满足 $7\Lambda^{K+1}\le N/3-2$ 的最大整数 $K$。充分长的链的中间三分之一区间于是包含一整个第 $K+1$ 级块，而每个这样的块都含有 $R^K(C)$。由 $K=\log N/\log\Lambda+O(1)$ 且 $N=O(\Lambda^K)$，所选中央切口的熵为 $(\log 2/\log\Lambda)\log N+O_\rho(1)$，误差对起点一致。这给出最大切口熵的同系数下界。指定的偶数 $B$ 前缀中点的系数严格较小，因为其二元熵平均中 $b>0$，且只有参数为 $1/2$ 时才取 $\log 2$。这些前缀的中点在充分大时达不到最大值。附录 O.2.8 给出匹配的上界，并将最大熵的加性误差控制为只依赖键比的常数。[@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]典型半链长的中点系数见 [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]。[@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient] [@prob-ch39-p2e-fractal-horizon]
:::

::: {.remark #rem-ch39-p2e-tribonacci-bounded-midpoints title="每个起点都有中点熵有界的子序列"}
**手工推导。** 在实际半填充链中，固定 $0<\rho<1$，记 $\Lambda=\beta^4$。对每个起始键 $s\ge0$ 和整数 $K\ge1$，都有 $2^K$ 个互异的半链长 $n\asymp\Lambda^K$，使从 $s$ 开始的 $2n$ 站点链的中点熵至多为 $C_\rho$。长度比较中的常数是绝对常数，熵上界对 $s,K$ 一致，所选长度仅取决于 $s,K$ 和替代词。

沿用 [@rem-ch39-p2e-tribonacci-log-entropy-lower] 中的替代 $R$ 和恒等式 $W=D_K R^K(W)$。$R$ 与 $\sigma^4$ 的对应像有相同的字母计数。由 $\beta^3=\beta^2+\beta+1$，字母正权重 $(1,\beta-1,\beta^{-1})$ 的总和经 $\sigma$ 后乘以 $\beta$。因此经 $R$ 后总权重乘以 $\Lambda$。比较权重总和与键数可知，对三个字母均有 $|R^K(X)|\asymp\Lambda^K$。对 $D_K$ 的各项长度求和得到 $|D_K|=O(\Lambda^K)$。

记 $L=|R^K(A)|$，在上述分块中取首个起始键 $p$ 满足 $p\ge\max\{|D_K|,s+L\}$ 的 $R^K(A)$ 块。$W=\sigma(W)$ 中每个非 $A$ 字母后面都是 $A$，因此至多跨过常数个块就可到达 $A$ 型块。于是 $L\le p-s=O(\Lambda^K)$。在此块内逐层选择 $R(A)=ABACABABACABA$ 的第 $4$ 或第 $8$ 个子块，共选择 $K$ 次，编号从零起。两种子块的类型都是 $A$。不同地址在首次分岔处进入互不相交的键子词，所以得到互异的键 $b=p+h$，其中 $0\le h<L$。令 $n=b-s+1$。链的站点为 $s,\ldots,s+2n-1$，中点键正是 $b$。所选块占据站点 $p,\ldots,p+L$，而
$s+2n-1-(p+L)=p-s+2h+1-L\ge1$。
因此完整的块都在链内，且 $n\asymp\Lambda^K$。

第 $k$ 级消元只在所选块内进行，保留块的两个端点及外段所有站点。[@rem-ch39-p2e-tribonacci-log-entropy-lower] 的零能 Schur 补逐个处理奇长段 $R(X)$，可用于各级键词 $R^{K-k}(A)$。按消去站点、保留站点排序后，主元块是这些段的内部路径矩阵的直和。块的两个端点和每个外段坐标都在保留块内。因此物理外段的键保留在未归一化的 Schur 矩阵中，块内跃迁绝对值为 $\rho^{a_k},\rho^{b_k},\rho^{c_k}$，其中
$c_k=2k^2+4k$、$b_k=c_k+2k+1$、$a_k=b_k+1$。谐延拓 $L_k$ 的每列只支撑在初值站点和相邻段中与它同奇偶性的站点上。各列支撑互不相交，块外站点对应单位列。沿用下界证明中内点列的平方范数界 $m_k,M_k$，两端点列的平方范数在 $[m_k/2,M_k]$ 内。特别地，取 $\gamma=1+2\rho^2$ 时有 $\gamma^k\le m_k\le M_k\le C_\rho\gamma^k$，且 $m_k$ 递增。对 $1\le k<K$，累计消去站点的子块 $D$ 与孤立块有相同的逐级消去块和受限延拓列。逐级延拓的逆矩阵求和给出 $\|D^{-1}\|\le C_\rho m_k\rho^{-b_{k-1}}$。外段全部保留，因此这些恒等式适用于任意有限长度、任意正跃迁的接入外段。

记 $Q$ 为物理左半链的投影，$G(t)=(H-it)^{-1}$。令 $V=L_k(L_k^*L_k)^{-1/2}$，记对应的归一化 Schur 矩阵为 $T$。在 [@rem-ch39-p2e-tribonacci-log-entropy-lower] 的虚轴比较中，直接用 $T$ 作比较矩阵。归一化后的 Schur 余项至多为 $t^2\|D^{-1}\|$，两个依频率变化的延拓各自与 $V$ 相差至多 $t\|D^{-1}\|$。沿用该比较的记号，精确分块逆为 $G(t)=\operatorname{diag}((D-it)^{-1},0)+V_{it}M(it)^{-1}V_{-it}^*$。当 $t\|D^{-1}\|\le1/2$ 时，预解式恒等式给出 $\|M(it)^{-1}-(T-it)^{-1}\|\le2\|D^{-1}\|$。把这个界和两项延拓误差代入分块逆，得到

$$
t\|G(t)-V(T-it)^{-1}V^*\|\le C t\|D^{-1}\|
\qquad (t\|D^{-1}\|\le1/2).
$$

每当 $k<K$，切口穿过的粗粒化键都是某个 $R(A)$ 中编号为 $4$ 或 $8$ 的键。键 $4$ 紧接编号 $3$ 的 $C$ 键，键 $8$ 紧邻编号 $9$ 的 $C$ 键之前。每个这样的 $C$ 键都通过两条 $A$ 键与其余站点相接，这些键的端点都严格位于该像内部。在 $T$ 中，令 $f$ 为该 $C$ 键跃迁的绝对值，$d$ 为两条接入键的跃迁绝对值上界。平方范数界给出 $f\asymp_\rho \rho^{c_k}/m_k$ 和 $d=O_\rho(\rho^{a_k}/m_k)$。去掉两条接入键得到 $T_0$。比较预解式时，记 $B$ 为孤立二聚体在 $it$ 处的预解式，$\|B\|\le1/f$。接入矩阵 $E$ 的行按二聚体补集站点排列，两列依次对应二聚体的左、右站点。每列为对应带符号跃迁乘以相邻外侧站点的单位向量。这两个向量正交，故 $E^*E$ 为对角矩阵，两项均至多为 $d^2$。令 $X$ 为 $(T-it)^{-1}$ 在二聚体补集上的压缩，$X_0$ 为 $T_0$ 对应的压缩。Schur 求逆给出 $X-X_0=X_0EBE^*X$，混合块的范数各至多为 $d/(ft)$，而二聚体块的变化为 $BE^*XEB$。由 $\|X\|,\|X_0\|\le1/t$ 可得

$$
t\|(T-it)^{-1}-(T_0-it)^{-1}\|
 \le \frac{d^2}{ft}+\frac{2d}{f}+\left(\frac{d}{f}\right)^2.
$$

该估计包含经二聚体产生的二阶耦合，也适用于补集有零模的情形。

$V$ 中只有切口所在段 $R^k(A)$ 的两个端点列可能跨过物理切口。对 $k\ge1$，将该段写作 $R^{k-1}(R(A))$，交界站点从 $0$ 编到 $13$。从左端延拓时，最先贡献的是交界站点 $0,2$。它们在该段内的第 $k-1$ 级列支撑最远到交界站点 $3$，所以两种子块选择都使这些支撑留在左侧。右端对应交界站点 $13,11$，其支撑最早从交界站点 $10$ 开始。每端其余交界站点的振幅由下界证明中 $j=k-1$ 时的交错乘积控制，至多为 $\rho^{2k+1}$，这样的交界站点每端至多五个。因此每个归一化列落在切口另一侧的平方范数至多为 $5\rho^{4k+2}M_{k-1}/(m_k/2)$。将各列截到其初值站点所在的一侧，得到 $\widetilde V$。由各列支撑互不相交，有 $\|V-\widetilde V\|=O_\rho(\rho^{2k+1})$ 和 $\|\widetilde V\|\le1$。切口穿过的粗粒化键已随接入键去掉，所以 $\widetilde V(T_0-it)^{-1}\widetilde V^*$ 的跨切口块为零。

令 $t_k=\rho^{c_k-k}/m_k$。这些截断频率递减，且 $\log(t_k/t_{k+1})=O_\rho(k+1)$。对 $t_{k+1}\le t\le t_k$，上述各误差满足

$$
t\|D^{-1}\|=O_\rho(\rho^{k+3}),\qquad
\frac d f=O_\rho(\rho^{2k+2}),\qquad
\frac{d^2}{ft}=O_\rho(\rho^{k-1}).
$$

这里用到 $c_k-k-b_{k-1}=k+3$、$2a_k-c_k-(c_{k+1}-(k+1))=k-1$，以及 $m_{k+1}/m_k$ 有界。截断延拓引入的算子范数误差至多为 $2\|V-\widetilde V\|/t$。取仅依赖于 $\rho$ 的 $k_0\ge1$，使 $k\ge k_0$ 时 $t_k\|D^{-1}\|\le1/2$。于是对 $k_0\le k<K$ 的每一频带，有 $t\|QG(t)(1-Q)\|=O_\rho(\rho^{k-1})$。

由 [@rem-ch39-p2e-tribonacci-log-interval-entropy] 中的单键预解式分解，物理跨切口块的秩至多为一，迹范数等于算子范数。对该块与其逐元素共轭取平均可知，$\operatorname{Re}G(t)$ 对应块的迹范数也满足同一界。这些频带积分的总贡献为 $O_\rho(\sum_{k\ge k_0}(k+1)\rho^{k-1})=O_\rho(1)$。在 $t_{k_0}$ 以上，$\operatorname{Re}G(t)$ 的跨切口块秩至多为二，范数至多为 $\|H\|/t^2\le 2/t^2$，因此乘上 $2/\pi$ 前的积分贡献至多为 $4/t_{k_0}$。

在 $0<t\le t_K$ 时，用 [@rem-ch39-p2e-tribonacci-log-interval-entropy] 中基于附录 O.2.6 近零模计数的迹估计。在该估计的尺度 $T_J=\exp(-a_\rho J^2)$ 中取 $J=\lfloor K\log\Lambda\rfloor$，其中 $a_\rho=2\log(1/\rho)/(\log\Lambda)^2$。于是 $t_K\le\rho^{2K^2}\le T_J$。对全长为 $2n=O(\Lambda^K)$ 的实际链使用该估计。对充分大的 $K$，归一化积分 $F=(2/\pi)\int_0^{t_K}\operatorname{Re}G(t)\,dt$ 满足

$$
\|QF(1-Q)\|_1\le\|F\|_1\le
\operatorname{Tr}\!\left[T_J(H^2+T_J^2)^{-1/2}\right]
\le C_\rho(1+2n e^{-J})=O_\rho(1).
$$

这里用迹估计中的本征值不等式控制归一化的反正切滤波。按符号函数的积分公式合并各频段，得到 $\|Q\operatorname{sgn}H(1-Q)\|_1=O_\rho(1)$。偶数链可逆，且 $P_-=(1-\operatorname{sgn}H)/2$，所以用熵不等式 $S\le2\|QP_-(1-Q)\|_1$ 即得所求上界。对有限个较小的 $K$，用一致的长度上界和 $S\le n\log2$ 即可。

对每个 $s$，所选半链长的并集具有自然密度零。到 $x$ 为止，其个数至多为对 $K\le \log x/\log\Lambda+O(1)$ 求和所得的 $\sum_K 2^K$，即 $O(x^{\log 2/\log\Lambda})$，且 $\Lambda>2$。这些长度否定了每个起点处沿全体偶数长度的中点熵发散。附录 O.2.6 的密度一发散仍成立，上文的中点熵对数下界子序列也给出同一起点处的无界性。典型半链长的中点熵为对数阶。[@rem-ch39-p2e-tribonacci-typical-midpoint-order]
:::

::: {.remark #rem-ch39-p2e-tribonacci-prefix-midpoint-parity title="指定 Tribonacci 偶前缀的中点熵随替代次数交替"}
**手工推导。** 固定 $0<\rho<1$，取附录 O.2.3 从站点 $0$ 开始的半填充开链。记 $L_j=|\sigma^j(A)|$、$N_j=2\lfloor L_j/2\rfloor$，沿用跃迁 $(\rho^2,\rho,1)$。令 $S_j$ 为将站点 $0,\ldots,N_j/2-1$ 与右半链分开所得的熵。对每个余数类，当 $j$ 趋于无穷时，

$$
S_j=
\begin{cases}
\Theta_\rho(\log N_j), & j\equiv 0,2\pmod 4,\\
\Theta_\rho(1), & j\equiv 1,3\pmod 4 .
\end{cases}
$$

常数和起效门槛均可依赖固定的 $\rho$。[@rem-ch39-p2e-physical-tribonacci-interface]

**中点键的地址。** 沿用 [@rem-ch39-p2e-tribonacci-log-entropy-lower] 的 $R$、$P=R(C)$ 与分解 $W=D_K R^K(W)$，其中 $D_K=P R(P)\cdots R^{K-1}(P)$。按 $A,B,C$ 排列字母，记 $M$ 为行计数矩阵，$\ell_h$ 为三个字母对应的第 $h$ 级长度列向量，$e_X$ 为字母 $X$ 对应的单位行向量。

$$
M=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix},
\qquad \ell_h=M^h(1,1,1)^{\mathsf T}.
$$

写成 $j=4(K+1)+r$，其中 $K\ge 0$、$0\le r<4$。$p$ 是 $W$ 中块类型 $X=W_p$ 的下标，$i$ 是 $R(X)$ 中子块 $X$ 的下标，均从零数起。$v,u,q$ 分别计数 $\sigma^r(A)$、$W$ 中 $p$ 之前的前缀和 $R(X)$ 中 $i$ 之前的前缀。

| $r$ | $p$ | $X$ | $i$ | $v$ | $u$ | $q$ | $L_{4+r}$ | $vM(M-I)$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $0$ | $5$ | $B$ | $9$ | $(1,0,0)$ | $(3,1,1)$ | $(5,2,2)$ | $13$ | $(74,40,22)$ |
| $1$ | $11$ | $A$ | $4$ | $(1,1,0)$ | $(6,3,2)$ | $(2,1,1)$ | $24$ | $(136,74,40)$ |
| $2$ | $21$ | $B$ | $1$ | $(2,1,1)$ | $(12,6,3)$ | $(1,0,0)$ | $44$ | $(250,136,74)$ |
| $3$ | $39$ | $A$ | $8$ | $(4,2,1)$ | $(21,12,6)$ | $(4,3,1)$ | $81$ | $(460,250,136)$ |

由 $R(X)_i=X$，可在 $R^K(X)$ 内连续 $K$ 次选择第 $i$ 个子块。所得单键的下标为 $p_K+h_K$，其中

$$
p_K=|D_K|+u\ell_K=\sum_{h=1}^{K}e_C\ell_h+u\ell_K,\qquad
h_K=\sum_{h=0}^{K-1}q\ell_h.
$$

每行代入矩阵均得到 $vM(M-I)=2[e_CM+u(M-I)+q]$。由于 $R$ 与 $\sigma^4$ 的计数矩阵相同，$L_j=vM\ell_K$。将矩阵恒等式右乘 $\ell_K$，即得 $L_j$ 在 $K$ 增加一时的增量等于 $2(p_K+h_K)$ 的增量。由于 $R$ 的每个像都是奇长词，$\ell_K$ 的每个分量均为奇数。因此四行的 $L_j$ 奇偶性分别恒为奇、偶、偶、奇。$K=0$ 时 $\lfloor L_{4+r}/2\rfloor-1=p$，故对所有 $K$，$p_K+h_K=N_j/2-1$，恰为物理中点键。又因 $u\ge e_X$（逐分量），整块的末站点 $p_K+e_X\ell_K\le 2p_K\le N_j-2$，而首站点 $p_K\ge0$。由 [@rem-ch39-p2e-tribonacci-bounded-midpoints] 的字母权重比较，$N_j\asymp\Lambda^K$，其中 $\Lambda=\beta^4$。$1\le j\le3$ 仅给出有限条短链。 表中四行的初值与这个递推还给出 $L_j-2(p_K+h_K)=3,2,2,3$（依次对应 $r=0,1,2,3$）。

**在实际链内消元。** 只消去所选块内部的站点，保留两端和外部所有站点。在第 $k$ 级（$1\le k<K$），块内保留站点以奇长段 $R^k(Y)$ 相连。零能 Schur 补给出块内的跃迁指数 $(a_k,b_k,c_k)$，其中 $c_k=2k^2+4k$、$b_k=c_k+2k+1$、$a_k=b_k+1$。沿用局部延拓列的平方范数界 $m_k,M_k$，块内结点的平方范数在 $[m_k,M_k]$ 内，块端点在 $[m_k/2,M_k]$ 内，外部站点的列为单位坐标列。每一列局限于种子和相邻段内部，且只用与种子同奇偶性的站点，因此各列支撑互不相交。$m_k,M_k\asymp_\rho(1+2\rho^2)^k$。[@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-bounded-midpoints]

记 $H$ 为全链矩阵，$G(t)=(H-it)^{-1}$，$Q$ 为物理左半链投影，$Q^\perp=1-Q$。将延拓列归一化得等距映射 $V$，用同一对角因子在两侧归一化 Schur 补，得带符号的零对角路径矩阵 $T$。消去块 $D$ 的逆满足 $\|D^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}})$。外部键保留在未归一化的 Schur 补中，$D$ 的各枢轴都在块内。取 $T$ 为比较矩阵，归一化的 Schur 余项范数至多为 $t^2\|D^{-1}\|$，两侧的依频率延拓各自与 $V$ 相差至多 $t\|D^{-1}\|$。因此在 $t\|D^{-1}\|\le1/2$ 时，

$$
t\|G(t)-V(T-it)^{-1}V^*\|=O(t\|D^{-1}\|).
$$

这里的比较直接包含物理边界及块的所有外部连接。[@rem-ch39-p2e-tribonacci-bounded-midpoints]

**奇数替代次数。** 在每个 $k<K$，切口落在 $R(A)$ 的子块 $4$ 或 $8$ 所对应的 $A$ 段内。相邻的 $C$ 键分别位于下标 $3$ 或 $9$，其两条 $A$ 连接键和全部端点都在这个 $R(A)$ 像内。对跨切口段 $R^k(A)$，从左端延拓时，先贡献的细一级结点是 $0,2$，支撑至多到结点 $3$。从右端延拓时相应的结点是 $13,11$，支撑最早从结点 $10$ 开始。两种地址都把这些支撑留在种子一侧。其余非零系数的绝对值至多 $\rho^{2k+1}$。这正是 [@rem-ch39-p2e-tribonacci-bounded-midpoints] 中截去跨侧延拓尾部并断开相邻 $C$ 二聚体两条连接的条件。

具体而言，令 $f_C\asymp_\rho\rho^{c_k}/m_k$ 为归一化后二聚体的跃迁绝对值，$d=O_\rho(\rho^{a_k}/m_k)$ 为两条连接的上界。断开连接的预解式误差乘以 $t$ 后至多为 $2d/f_C+(d/f_C)^2+d^2/(f_Ct)$，截去延拓尾部再贡献 $O_\rho(\rho^{2k+1})$。断开的路径与截断后的延拓给出零跨切口块。令 $t_k=\rho^{c_k-k}/m_k$。在 $[t_{k+1},t_k]$ 上，$t\|D^{-1}\|=O_\rho(\rho^{k+3})$、$d/f_C=O_\rho(\rho^{2k+2})$、$d^2/(f_Ct)=O_\rho(\rho^{k-1})$。合计误差给出 $t\|QG(t)Q^\perp\|=O_\rho(\rho^{k-1})$，其中 $k_0(\rho)\le k<K$。单键因子分解给出复预解式跨块的秩至多为一。对该块取逐元素实部时可用它与其共轭的平均，迹范数满足同一上界。各频带积分的迹范数之和为 $O_\rho(\sum_{k\ge k_0}(k+1)\rho^{k-1})=O_\rho(1)$，高于 $t_{k_0}$ 的实部按 $t^{-2}$ 衰减且跨块秩至多为二。[@rem-ch39-p2e-tribonacci-bounded-midpoints]

在 $0<t\le t_K$，取 $J=\lfloor K\log\Lambda\rfloor$。有 $t_K\le\rho^{2K^2}\le\exp(-a_\rho J^2)$，其中 $a_\rho=2\log(1/\rho)/(\log\Lambda)^2$。将附录 O.2.6 的谱迹估计用于长度 $N_j$ 的全链，反正切滤波积分的迹范数为 $O_\rho(1+N_je^{-J})=O_\rho(1)$。于是符号积分给出 $\|QP_-Q^\perp\|_1=O_\rho(1)$，其中 $P_-=(1-\operatorname{sgn}H)/2$。由 $S_j\le2\|QP_-Q^\perp\|_1$ 得奇数类的上界，有限多个小 $K$ 可并入常数。[@rem-ch39-p2e-tribonacci-log-interval-entropy] [@rem-ch39-p2e-tribonacci-half-filled-interval]

**偶数替代次数。** 在每个 $k<K$，切口落在 $R(B)$ 的子块 $9$ 或 $1$ 所对应的 $B$ 段内。该 $B$ 的两侧各连一条 $A$ 键。记 $u_k$ 为 $T$ 在所跨 $B$ 键上的带符号跃迁，$f_k=|u_k|\asymp_\rho\rho^{b_k}/m_k$，$d_L,d_R$ 为两侧 $A$ 键的跃迁。即使一条 $A$ 键接到块的端点，归一化使用的平方范数仍在 $[m_k/2,M_k]$ 内，因此 $|d_L|,|d_R|=O_\rho(f_k)$。

设 $J_\alpha$ 为去掉两种子后、经 $d_\alpha$ 接到种子的左或右路径。其端点向量 $e_\alpha$ 的对角预解式为 $i\eta_\alpha(t)$。交替站点符号将 $J_\alpha$ 变成 $-J_\alpha$，所以
$\eta_\alpha(t)=t\langle e_\alpha,(J_\alpha^2+t^2)^{-1}e_\alpha\rangle\in[0,1/t]$。若某侧无连接，置该侧自能为零。在 $T-it$ 中消去两侧，令 $\Sigma_\alpha=d_\alpha^2\eta_\alpha(t)$，剩余两端点块的对角为 $-i(t+\Sigma_L),-i(t+\Sigma_R)$，非对角为 $u_k$。求逆得种子 $L,R$ 间的实预解式元

$$
\operatorname{Re}[(T-it)^{-1}]_{L,R}
=\frac{u_k}{(t+\Sigma_L)(t+\Sigma_R)+f_k^2},
\qquad 0\le\Sigma_\alpha\le C_\rho f_k^2/t.
$$

在 $\mathcal B_k=[f_k,2f_k]$ 上，该元符号恒定，绝对值至少为 $c_\rho/f_k$。这个两站点估计保留了两侧路径的影响。

被切段 $R^k(B)$ 的首末子段都是 $R^{k-1}(A)$。切口在内部子段，所以两个端点各自的第 $k-1$ 级延拓列全在种子一侧。这一列以系数一进入第 $k$ 级延拓列，和其余细一级列支撑互不相交。故归一化后的两列各自在本侧的平方范数至少为 $m_{k-1}/(2M_k)\ge\mu_\rho>0$。截取本侧并归一化为单位向量 $l_k,r_k$ 后，由第 $k$ 级各列支撑互不相交，$V^* l_k,V^* r_k$ 只在相应种子坐标上非零，该坐标的绝对值均至少为 $\sqrt{\mu_\rho}$。Schur 比较在 $\mathcal B_k$ 上对这一配对的积分误差为 $O_\rho(\rho^{b_k-b_{k-1}})=O_\rho(\rho^{4k+4})$。因此对所有充分大的 $k<K$，

$$
\left|\int_{\mathcal B_k} l_k^*\operatorname{Re}G(t)r_k\,dt\right|\ge c_\rho'>0 .
$$

令 $Y_k=\int_{\mathcal B_k}Q\operatorname{Re}G(t)Q^\perp\,dt$。两支探针的范数均为一，故 $\|Y_k\|_{\mathrm{HS}}\ge |l_k^*Y_kr_k|\ge c_\rho'$。 物理链的正跃迁给出固定的实预解式符号。对 $x<y$，偶距离时实部为零，奇距离时符号为 $(-1)^{(y-x-1)/2}$。设物理种子站点为 $a<b$。两列在有贡献的站点 $x,y$ 上的符号分别为 $(-1)^{(x-a)/2}$、$(-1)^{(y-b)/2}$，由零能交替比值递推得到。三项相乘恒为 $(-1)^{(b-a-1)/2}$，因此物理探针的各项同号。各频带最终互不相交，因为 $f_{k+1}/f_k=O_\rho(\rho^{4k+8})$。对每个物理矩阵元，固定符号也使全积分的平方至少为各频带积分的平方和。由 $QP_-Q^\perp=-\pi^{-1}\int_0^\infty Q\operatorname{Re}G(t)Q^\perp\,dt$ 与 $S_j\ge2\|QP_-Q^\perp\|_{\mathrm{HS}}^2$，这 $K-O_\rho(1)$ 个频带给出 $S_j\ge c_\rho'' K$。附录 O.2.6 的统一区间上界给出匹配的对数阶。[@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-log-interval-entropy]

取上述互不相交的频带，逐项求和即得

$$
\|QP_-Q^\perp\|_{\mathrm{HS}}^2\ge\pi^{-2}\sum_k\|Y_k\|_{\mathrm{HS}}^2\ge\pi^{-2}(c_\rho^{\prime})^2(K-O_\rho(1)).
$$

对奇数类的正下界，可直接在物理中点键上用同一两站点公式。此时所跨跃迁在 $[\rho^2,1]$，两条相邻跃迁至多为一。在 $1\le t\le2$ 上，两侧自能至多为 $1/t$，公式的分母至多为 $3^2+1=10$，所跨实预解式元至少为 $\rho^2/10$。固定正号使其全积分至少为 $\rho^2/10$，从而 $S_j\ge\rho^4/(50\pi^2)$。

这个分类适用于 $s=0$ 时按替代次数 $j$ 选取的指定偶尺寸。奇数 $j$ 给出有界子序列，偶数 $j$ 给出对数增长子序列。典型物理半链长的中点熵为对数阶，未达此阶的长度个数有幂次节省。[@rem-ch39-p2e-tribonacci-typical-midpoint-order] 下文给出两个偶数余类共同的对数首项系数。[@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient] 两个奇数余类中的熵各有两个相差 $\log 2$ 的子列极限。[@rem-ch39-p2e-tribonacci-odd-prefix-entropy-limits][@prob-ch39-p2e-fractal-horizon]
:::

::: {.remark #rem-ch39-p2e-tribonacci-typical-midpoint-order title="典型半链长上的实际中点熵为对数阶"}
**手工推导。** 固定 $0<\rho<1$。记 $E_s(n)$ 为从站点 $s$ 开始的实际 $2n$ 站点开链在半填充时左半链的熵，沿用跃迁 $(\rho^2,\rho,1)$ 和自然对数。存在 $c_\rho,C_\rho>0$ 及整数门槛 $M_\rho$，使每个整数 $M\ge M_\rho$ 都满足

$$
\sup_{s\ge0}\#\{\,M\le n<2M:E_s(n)<c_\rho\log n\,\}
\le C_\rho M^{1-\eta},
\qquad
\eta=\frac{-\log(1-63p/64)-(p/64)\log 64}{2\log\Lambda}>0,
\qquad p=\frac1{131},\quad \Lambda=\beta^4 .
$$

这里 $s,n$ 取整数，$\beta$ 为 Tribonacci 根。结合统一区间上界，在计数界之外有 $E_s(n)=\Theta_\rho(\log n)$。同样，固定充分大的 $n$，在任意 $L\ge n$ 个连续起点中，至多 $C_\rho L n^{-\eta}$ 个起点的中点熵低于 $c_\rho\log n$。[@rem-ch39-p2e-tribonacci-half-filled-interval] [@rem-ch39-p2e-tribonacci-log-interval-entropy]

**一个物理切口上的频带。** 沿用分块 $W=D_KR^K(W)$，其中 $D_K=R(C)R^2(C)\cdots R^K(C)$，并写 $\ell_j(X)=|R^j(X)|$。在链内一个完整的 $R^K(X)$ 块中，固定一条物理键作为切口。若 $R^{k+1}(Y)$ 的一个 $C$ 型子块 $R^k(C)$ 包含切口，且切口又落在它的中央子块 $R^{k-1}(C)$ 内，就在第 $k$ 级记一次命中，其中 $1\le k<K$。每个这样的 $C$ 在 $R(Y)$ 中的两侧都是 $A$，且这三条粗粒化键的四个端点都严格位于该像内。[@rem-ch39-p2e-tribonacci-log-entropy-lower]

只消去完整第 $K$ 级块内的站点，保留块端点与外段全部站点。各级消元仍逐个处理局部奇长段，因而对三种块型都可沿用前文的消元和延拓公式。记 $H$ 为实际全链矩阵，$D$ 为累计消去的子块，$L_k$ 为零能延拓，$V=L_k(L_k^*L_k)^{-1/2}$ 为归一化延拓，$T$ 为以同样因子归一化的 Schur 矩阵。沿用前文的跃迁指数与延拓列平方范数界，则

$$
\begin{gathered}
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1,\qquad
\gamma=1+2\rho^2,\\
\gamma^k\le m_k\le M_k\le B_\rho\gamma^k,\qquad
\|D^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}}),\\
t\|(H-it)^{-1}-V(T-it)^{-1}V^*\|=O(t\|D^{-1}\|)
\qquad (t\|D^{-1}\|\le 1/2).
\end{gathered}
$$

对命中的 $C$ 键，令带符号的归一化跃迁为 $w_k$，$f_k=|w_k|$。四个端点是块内交界站点，其延拓列平方范数在 $[m_k,M_k]$ 内，因此 $f_k\asymp_\rho\rho^{c_k}/m_k$，两条相邻 $A$ 键的归一化跃迁绝对值均为 $O_\rho(\rho^{a_k}/m_k)$。在 $T$ 中只断开这两条 $A$ 键，得到 $T_0$，于是选中的 $C$ 键成为孤立二聚体，外段在两矩阵中相同。由两个自伴矩阵的预解式范数均至多为 $1/t$，预解式恒等式给出

$$
t\|(T-it)^{-1}-(T_0-it)^{-1}\|\le\frac{\|T-T_0\|}{t}.
$$

在频带 $\mathcal B_k=[f_k,2f_k]$ 上，右侧为 $O_\rho(\rho^{a_k-c_k})=O_\rho(\rho^{2k+2})$，延拓比较中的 $t\|D^{-1}\|$ 为 $O_\rho(\rho^{c_k-b_{k-1}})=O_\rho(\rho^{2k+3})$。因此对充分大的 $k$，用 $V(T_0-it)^{-1}V^*$ 比较实际预解式，在整个频带上的算子范数积分误差为 $O_\rho(\rho^{2k+2})$。这些界允许任意长度的实际外段。[@rem-ch39-p2e-tribonacci-bounded-midpoints]

**切口两侧的探针。** 中央子块两边各有 $R^{k-1}(ABA)$，长度均为 $2\ell_{k-1}(A)+\ell_{k-1}(B)$。从 $R^k(C)$ 任一端的站点向内看，第 $k-1$ 级延拓列只进入首个 $R^{k-1}(A)$ 的内部。两列因此各自完全留在种子一侧，即使切口取中央子块的首键或末键。以这两列归一化得到物理单位向量 $l_k,r_k$。若种子站点为 $u,v$，则第 $k-1$ 级的列以系数一进入同一种子的第 $k$ 级延拓列。细一级各列支撑互不相交，所以

$$
V^*l_k=\alpha_k e_u,\qquad V^*r_k=\zeta_k e_v,\qquad
\alpha_k,\zeta_k\ge\sqrt{\mu_\rho},\qquad
\mu_\rho=(2B_\rho\gamma)^{-1}.
$$

例如 $\alpha_k=\|L_{k-1}e_u\|/\|L_ke_u\|$，其平方至少为 $m_{k-1}/(2M_k)$。孤立二聚体的实预解式跨键元为 $w_k/(f_k^2+t^2)$，故频带积分的探针对应元绝对值至少为 $\mu_\rho(\arctan 2-\pi/4)$。取只依赖 $\rho$ 的整数 $k_0\ge4$，使所有 $k\ge k_0$ 的积分误差至多为该常数的一半。再增大 $k_0$，使不同命中层的频带互不相交。后一条件来自 $f_k\asymp_\rho\rho^{c_k}/\gamma^k$ 和 $c_{k+1}-c_k=4k+6$，对所有命中的位置一致。记实际频带探针对应元绝对值的下界为 $b_\rho=\frac12\mu_\rho(\arctan 2-\pi/4)>0$。[@rem-ch39-p2e-tribonacci-log-entropy-lower]

所有命中都使用同一个物理切口。对物理站点 $x<y$，实际实预解式元在偶距离时为零，在奇距离时由余子式公式给出符号 $(-1)^{(y-x-1)/2}$，与 $t>0$ 无关。两个物理探针在支撑上的符号分别为 $(-1)^{(x-u)/2}$ 和 $(-1)^{(y-v)/2}$，这是零能递推中正跃迁的交替比值所给出的。由于 $v-u$ 为奇数，探针配对的每个非零项具有同一符号 $(-1)^{(v-u-1)/2}$。因此带内的物理探针贡献取绝对值后相加。在不同频带之间，按物理矩阵元使用同样的定号性质。设 $Q$ 投影到切口左侧，$Q^\perp=1-Q$，$P_-$ 为实际负能投影，$Z$ 为所计的命中数。由符号函数积分公式以及半填充熵下界，得到

$$
S\ge 2\|QP_-Q^\perp\|_{\mathrm{HS}}^2
\ge \frac{2}{\pi^2}\sum_{\mathcal B_k}
 \left\|\int_{\mathcal B_k} Q\,\operatorname{Re}(H-it)^{-1}Q^\perp\,dt\right\|_{\mathrm{HS}}^2
\ge A_\rho Z,\qquad A_\rho=\frac{2b_\rho^2}{\pi^2}.
$$

第二个不等式逐矩阵元成立，因为频带互不相交且被积元符号固定。最后一个不等式用频带各自的两支单位探针。[@rem-ch39-p2e-tribonacci-log-entropy-lower]

**按键数数两级地址。** 在任一完整第 $K$ 级块内等概率取一条物理键。从顶层往下，每次揭示两级地址。一次命中指先进入任一 $C$ 型子块，再进入该子块中央的 $C$ 型子块。给定已揭示的完整地址前缀，所取的键在当前子块内仍均匀分布。若当前块为 $R^{k+1}(Y)$，令 $j=k-1$。三种父块 $A,B,C$ 的命中键数分别为 $2\ell_j(C),2\ell_j(C),\ell_j(C)$。

用行计数矩阵 $J$ 计算总键数，记 $\boldsymbol{1}=(1,1,1)^{\mathsf T}$。三个第 $j$ 级长度组成列向量 $J^j\boldsymbol{1}$。第一、第二行逐项都至多为第三行的两倍，因此 $\ell_{j+2}(A),\ell_{j+2}(B)\le2\ell_{j+2}(C)$。对第三行再用

$$
J=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix},\qquad
(J^3)_{C,*}=(504,274,149),\qquad
(J^5)_{C,*}=(66012,35890,19513)\le131(J^3)_{C,*}
$$

的逐项不等式，右乘 $J^{j-3}\boldsymbol{1}$，得 $\ell_{j+2}(C)\le131\ell_j(C)$，其中 $j\ge3$。所以每次试验在给定此前任意地址前缀的条件下，命中率都至少为 $p=1/131$。

从 $K$ 级开始，在 $k=K-1,K-3,\ldots$ 上计数，直到下一项小于 $k_0$。对 $K\ge k_0$ 共取 $m=\lfloor(K-k_0+1)/2\rfloor$ 次。每次命中令 $64^{-Z}$ 多乘一个 $1/64$，所以逐次取条件期望得到 $\mathbb E(64^{-Z})\le(1-63p/64)^m$。令 $\kappa=2\eta\log\Lambda$。由 Markov 不等式，

$$
\mathbb P\{Z<\lceil pm/64\rceil\}
\le 64^{pm/64}(1-63p/64)^m=e^{-\kappa m},
\qquad
\kappa\ge\frac{p}{64}(63-\log 64)>0 .
$$

这给出完整块内未达到整数门槛的物理键比例上界。由于 $Z$ 是整数，这一事件恰好是 $Z<pm/64$。

**从块内计数到实际中点。** 当 $M$ 充分大时，取 $K=\lfloor\log_\Lambda((M-1)/4)\rfloor$。由有界子序列证明中的字母权重比较，$\ell_K(X)\le\beta\Lambda^K<2\Lambda^K$。又因 $\beta<2$、$\Lambda>3$，对 $\ell_j(C)$ 求和得 $|D_K|<3\Lambda^K$。对 $M\le n<2M$，实际中点键 $b=s+n-1$ 因此已越过 $D_K$，且在链内两侧各还有 $n-1$ 条键。包含 $b$ 的整个第 $K$ 级块长至多 $(M-1)/2$ 条键，故该块连同两个端点都在链内。

这些中点键依次组成一个长为 $M$ 的整数区间。把与区间相交的每个第 $K$ 级块按完整长度计入，包括两端可能只相交一部分的块。总键数至多 $M+2\max_X\ell_K(X)\le2M$，所以未达到命中门槛的中点总数至多 $2M e^{-\kappa m}=O_\rho(M^{1-\eta})$。这里 $m=\log M/(2\log\Lambda)+O_\rho(1)$，保留取整只改变计数常数。具体地，当 $\log_\Lambda M\ge2(k_0+1+\log_\Lambda 8)$ 且 $M\ge 2$ 时，有 $m\ge \log M/(4\log\Lambda)$。于是达到 $\lceil pm/64\rceil$ 次命中就给出 $E_s(n)\ge c_\rho\log n$，可取 $c_\rho=A_\rho p/(512\log\Lambda)$，其中用了 $\log n\le2\log M$。

固定 $n$ 并取 $M=n$，任意 $L\ge n$ 个连续起点也对应 $L$ 条连续中点键。每条键的包含条件相同，相交完整块的总长至多 $L+2\max_X\ell_K(X)\le2L$，因此例外数为 $O_\rho(Ln^{-\eta})$。对半链长的二进区间求和还给出

$$
\sup_{s\ge0}\#\{\,1\le n\le x:E_s(n)<c_\rho\log n\,\}=O_\rho(x^{1-\eta}).
$$

因此在每个起点，满足对数阶的半链长占自然密度一，例外比例对起点一致趋于零。在构造有界子序列所用的块内，每一级都选择 $A$ 型子块 $4$ 或 $8$ 的地址没有这种命中。每个起点的有界子序列仍然存在。对每个固定键比，$E_s(n)/\log n$ 在密度意义下趋于同一常数，例外比例对起点一致趋零。[@rem-ch39-p2e-tribonacci-typical-entropy-coefficient][@rem-ch39-p2e-tribonacci-bounded-midpoints]
:::

::: {.remark #rem-ch39-p2e-tribonacci-prefix-entropy-coefficient title="指定 Tribonacci 前缀的中点熵对数系数"}
**手工推导。** 固定 $0<\rho<1$。取从 $s=0$ 开始的实际半填充开链，跃迁绝对值为 $(\rho^2,\rho,1)$，站点数为偶数 $N_j=2\lfloor|\sigma^j(A)|/2\rfloor$。记物理中点熵为 $S_j$，二元熵为 $h(p)=-p\log p-(1-p)\log(1-p)$，约定 $0\log 0=0$。对数均为自然对数。令 $\Lambda=\beta^4$，其中 $\beta^3=\beta^2+\beta+1$、$\beta>1$，并置

$$
\gamma=1+2\rho^2,\qquad q=\gamma^{-1/2},\qquad
\alpha=\rho q,\qquad a=\frac{1+q}{2},\qquad b=\alpha a,\qquad
d=\sqrt{1-4b^2}.
$$

取 $j=4(K+1)+r$、$r\in\{0,2\}$，两类均有

$$
\lim_{K\to\infty}\frac{S_j}{\log N_j}
=\frac{1}{2\pi\log\Lambda}\int_0^{2\pi} h\!\left(\tfrac12+b\cos\theta\right)\,d\theta
=\frac{\log(4/(1+d))-1+d}{\log\Lambda}.
$$

以下推导固定 $\rho$，得到 $S_j=K(2\pi)^{-1}\int_0^{2\pi}h(\tfrac12+b\cos\theta)\,d\theta+o_\rho(K)$。

**有限链的切口位置。** Tribonacci 替代为 $\sigma(A)=AB,\ \sigma(B)=AC,\ \sigma(C)=A$，不动词 $W$ 从 $A$ 开始。取 $R(A)=ABACABABACABA,\ R(B)=ABACABACABA,\ R(C)=ABACABA$。令 $P=R(C)$，逐字母核对 $\sigma^4(X)P=PR(X)$，从而 $W=P R(P)\cdots R^{K-1}(P)R^K(W)$。物理中点在所选 $R^K(B)$ 块中逐级重复选择同一子块。$r=0$ 选择子块 $9$，$r=2$ 选择子块 $1$，下标均从零数起。为核对地址，令 $M$ 的行依次为 $(7,4,2),(6,3,2),(4,2,1)$，并令 $\ell_h=M^h(1,1,1)^{\mathsf T}$、$e_C=(0,0,1)$。用行向量 $v,u,w$ 分别计数 $\sigma^r(A)$、$W$ 中所选 $B$ 之前的前缀，以及 $R(B)$ 中所选子块之前的前缀。两类的 $(v,u,w)$ 分别为 $((1,0,0),(3,1,1),(5,2,2))$ 和 $((2,1,1),(12,6,3),(1,0,0))$。所选键的下标为 $x_K=\sum_{h=1}^K e_C\ell_h+u\ell_K+\sum_{h=0}^{K-1}w\ell_h$。两类均满足 $vM(M-I)=2(e_CM+u(M-I)+w)$，所以 $vM\ell_K-2x_K$ 与 $K$ 无关，两类的值分别为 $3$ 和 $2$，从而 $x_K=N_j/2-1$。所选块从 $p_K=\sum_{h=1}^K e_C\ell_h+u\ell_K$ 开始。$u$ 逐分量不小于 $B$ 的单位行向量，故整块的末站点至多为 $2p_K\le N_j-2$。正字母权重 $(1,\beta-1,\beta^{-1})$ 经 $R$ 放大 $\Lambda$ 倍，故 $N_j\asymp\Lambda^K$、$\log N_j=K\log\Lambda+O(1)$。[@rem-ch39-p2e-tribonacci-prefix-midpoint-parity]

对选择子块 $9$ 的情形反射整条有限链。各替代像是回文，反射交换两半并保持交叉块的奇异值，此后两类都逐级选择子块 $1$。对 $k\le K-2$，所切过的第 $k+1$ 级 $B$ 块在同一个 $R^{k+2}(B)$ 父块内紧跟一个 $A$ 块。第 $k$ 级在该交界两侧的词尾与词首为 $\mathrm{ACABA}\mid\mathrm{ABACA}$。断开两侧各一个 $C$ 二聚体的两条 $A$ 连接，剩下的键词为 $BAAB$。以交界为中心，站点编号为 $-2,-1,0,1,2$，切口位于 $1$ 与 $2$ 之间的段内。这些连接及端点均严格位于所选块内部。

**零能延拓与五站点预解式。** 第 $k$ 级保留所选块的两端、外部所有站点，以及块内各 $R^k(X)$ 段的交界站点。记 $L_k$ 为用段内零能方程延拓保留站点取值的映射。在一段奇数条键的路径上，跃迁为 $u_i$ 时，从左端出发的延拓满足 $v_{2i+2}=-u_{2i}v_{2i}/u_{2i+1}$，奇数坐标均为零。消元后的跃迁绝对值为偶数下标跃迁绝对值的乘积除以奇数下标的乘积。因而，第 $k$ 级的 $C,B,A$ 跃迁对 $\rho$ 的指数分别为

$$
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1.
$$

具体地，按奇偶位置数三个替代像的字母，得到 $(a_{k+1},b_{k+1},c_{k+1})=(7a_k-4b_k-2c_k,\,6a_k-3b_k-2c_k,\,4a_k-2b_k-c_k)$，初值为 $(2,1,0)$。每步在一个替代像内消去的站点组成一条偶长路径。其奇偶非对角块为双对角阵，对角元绝对值至少为 $\rho^{b_k}$，移位部分范数至多为 $\rho^{a_k}$。消去块的逆范数至多为 $\rho^{-b_k}/(1-\rho)$。

各延拓列的支撑互不相交。相邻种子的奇偶性相反，每列只延伸到两侧相邻段中。类型 $U,V$ 的内部交界处，列范数平方为 $g_k(U,V)=1+h_k(U)+h_k(V)$，其中 $h_k(X)$ 是从 $R^k(X)$ 任一端延拓在段内部产生的平方质量。令 $m_k=\min g_k,\ M_k=\max g_k$，极值取遍九种字母对。块端点的平方质量在 $m_k/2$ 与 $M_k$ 之间。从第 $k+1$ 级向第 $k$ 级细化一步，未归一化的延拓系数在种子和偏移 $\pm2$ 处的绝对值为 $1,\rho,\rho$。相邻像内接下来的一对键为 $AC$，其余非零系数的绝对值至多为 $\rho^{2k+3}$，这类系数至多有十项。由支撑互不相交，

$$
g_{k+1}(U,V)=g_k(A,A)+2\rho^2g_k(A,B)+r_k(U,V),
\qquad 0\le r_k(U,V)\le 10\rho^{4k+6}M_k .
$$

由 $1+10\rho^{4k+6}/\gamma$ 的乘积收敛，得 $\gamma^k\le m_k\le M_k\le C_\rho\gamma^k$。对 $k\ge1$，$g_k$ 的最大与最小值之差至多为 $10\rho^{4k+2}M_{k-1}$。因此 $M_k/m_k=1+O_\rho(\rho^{4k+2})$，且 $g_{k+1}(U,V)/g_k(U',V')=\gamma+O_\rho(\rho^{4k+2})$。

令 $D_{\rm el}$ 为前 $k$ 级消去站点上的子块。按消去与保留的顺序，物理矩阵 $H$ 写为 $\bigl(\begin{smallmatrix}D_{\rm el}&E\\E^*&A_0\end{smallmatrix}\bigr)$。在 $D_{\rm el}$ 内依次消元的主块恰为上述各级的内部消去块。在零能处反复应用分块逆公式，得到 $D_{\rm el}^{-1}$ 是各消去块逆经更细级延拓映射共轭后的和，其中延拓映射的行只取被消去的站点。第 $\ell$ 级的共轭映射范数平方至多为 $M_\ell$。于是 $\|D_{\rm el}^{-1}\|\le(1-\rho)^{-1}\sum_{\ell<k}M_\ell\rho^{-b_\ell}=O_\rho(m_k\rho^{-b_{k-1}})$。外部跃迁仍留在 Schur 补中。由于 $L_k$ 在消去站点上的部分是 $-D_{\rm el}^{-1}E$，其 Gram 矩阵为 $L_k^*L_k=I+E^*D_{\rm el}^{-2}E$。置 $V_k=L_k(L_k^*L_k)^{-1/2}$，记 $T=(L_k^*L_k)^{-1/2}(A_0-E^*D_{\rm el}^{-1}E)(L_k^*L_k)^{-1/2}$。将 $(D_{\rm el}-z)^{-1}$ 展开到线性项，可见 $z=it$ 时归一化的 Schur 矩阵为 $T-z-z^2F^*(D_{\rm el}-z)^{-1}F$，其中 $F=D_{\rm el}^{-1}E(L_k^*L_k)^{-1/2}$、$\|F\|\le1$。随频率变化的归一化延拓与 $V_k$ 相差至多 $t\|D_{\rm el}^{-1}\|$。因为 $\|(T-it)^{-1}\|\le1/t$，当 $t\|D_{\rm el}^{-1}\|\le1/2$ 时，预解式恒等式将两种保留块逆的差界为 $2\|D_{\rm el}^{-1}\|$。直接出现的消去块逆的范数至多为 $\|D_{\rm el}^{-1}\|$。合入分块逆公式可得

$$
t\|(H-it)^{-1}-V_k(T-it)^{-1}V_k^*\|=O(t\|D_{\rm el}^{-1}\|).
$$

[@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-bounded-midpoints]

对一个 $C$ 二聚体，记归一化的跃迁绝对值为 $f\asymp_\rho \rho^{c_k}/m_k$，两条连接的绝对值都至多为 $D_A=O_\rho(\rho^{a_k}/m_k)$。两条连接分别通往二聚体外不同的坐标，所以耦合矩阵 $E_C$ 的范数至多为 $D_A$。孤立二聚体在 $it$ 的逆 $B_C$ 的范数至多为 $1/f$。令 $Y,Y_0$ 分别为有连接和断开连接时预解式的二聚体外子块，则 $Y-Y_0=Y_0E_CB_C E_C^*Y$。由 $\|Y\|,\|Y_0\|\le1/t$，两个混合块的范数至多为 $D_A/(ft)$，二聚体块的改变量至多为 $D_A^2/(f^2t)$。因此预解式误差乘 $t$ 后至多为 $D_A^2/(ft)+2D_A/f+(D_A/f)^2$。依次用这个估计断开两侧的二聚体。只有被切过的段的两个端点的延拓列可能跨越物理切口，两列都属于留下的五站点分量。断开之后，整个延拓预解式的交叉块只来自这个分量。

取 $t_k=\rho^{c_k-k}/m_k$、$f_k=\rho^{b_k}/m_k$，用频带 $\mathcal I_k=[t_{k+1},t_k]$，其中 $k_0\le k\le K-2$，$k_0(\rho)$ 固定且足够大。恒等式

$$
c_k-k-b_{k-1}=k+3,\quad a_k-c_k=2k+2,\quad
2a_k-c_k-(c_{k+1}-(k+1))=k-1
$$

给出乘 $t$ 后的 Schur 误差和断开误差为 $O_\rho(\rho^{k-1})$。物理复预解式的交叉块秩至多为一。取左行和右列的分块方程，将交叉块乘以 $H_L-it$，所得矩阵是秩一的切口跃迁块与预解式右块乘积的相反数。这里 $H_L$ 为物理矩阵在左半的限制。故实部的交叉块秩至多为二，五站点比较项延拓后的交叉块秩至多为五。又有 $\log(t_k/t_{k+1})=O_\rho(k+1)$，因此在该频带上积分的实部交叉块之差，迹范数为 $O_\rho((k+1)\rho^{k-1})$。

计算五站点的静态符号矩阵时，对物理站点 $x$ 作规范变换 $(-1)^{\lfloor x/2\rfloor}$，种子坐标使用同一符号。未归一化的延拓系数由此变成非负。对从 $x$ 开始、长为 $\ell$ 的奇长段，直接消去正物理跃迁给出原符号 $(-1)^{(\ell-1)/2}$，再乘两端的规范因子得到 $(-1)^x$。记 $\epsilon_k$ 为五站点块首键的符号，它也等于中心站点的奇偶符号。更细一级的中心是较粗一级的站点 $+1$，故 $\epsilon_{k+1}=-\epsilon_k$。令 $g=g_k(A,B)$、$g_0=g_k(A,A)$、$u_k=\rho\sqrt{g/g_0}$。块内除中心外的交界站点平方质量均为 $g$。实际五站点矩阵 $J_k$ 的跃迁为 $\epsilon_k(\rho^{b_k}/g)(1,-u_k,u_k,-1)$。两个正能量和两个负能量的绝对值分别为 $\rho^{b_k}/g$ 和 $(\rho^{b_k}/g)\sqrt{1+2u_k^2}$。具体地，按偶位置行 $(-2,0,2)$、奇位置列 $(-1,1)$ 排列，去掉公共因子后，跃迁块为

$$
F(u)=\begin{pmatrix}1&0\\-u&u\\0&-1\end{pmatrix}.
$$

$F(u)^*F(u)$ 对应于 $(1,1)$ 和 $(1,-1)$ 的特征值为 $1$ 和 $1+2u^2$。第五个能级为零，实预解式在该能级上为零。符号矩阵的非对角块为极分解因子 $F(u)(F(u)^*F(u))^{-1/2}$。由 $u_k=\rho+O_\rho(\rho^{4k+2})$，这个显式矩阵与其在 $\rho$ 处的值相差 $O_\rho(\rho^{4k+2})$。将极限符号矩阵记为 $U_0$，令 $\eta=(1-q)/2$，其偶行奇列块为

$$
\begin{pmatrix}a&\eta\\-\alpha&\alpha\\-\eta&-a\end{pmatrix}.
$$

奇行偶列块是它的伴随，同奇偶的对角块为零，核由单位向量 $\zeta=(\alpha,0,q,0,\alpha)^{\mathsf T}$ 张成。

五站点块的四个非零能量绝对值与 $f_k$ 同阶。在频带外积分 $|\lambda|/(\lambda^2+t^2)$，可知把实预解式积分从 $\mathcal I_k$ 扩展到全正轴，迹范数误差为 $O_\rho(t_{k+1}/f_k+f_k/t_k)=O_\rho(\rho^{k+4}+\rho^{3k+1})$。对全物理链，在 $t_{k_0}$ 以上用秩二界和 $\|H(H^2+t^2)^{-1}\|\le2/t^2$，得到统一的有限上界。对 $t_{K-1}$ 以下，用 O.2.6 在 $J=\lfloor(K-1)\log\Lambda\rfloor$ 尺度的迹估计。置 $T_J=\exp[-2\log(1/\rho)J^2/(\log\Lambda)^2]$，有 $t_{K-1}\le\rho^{2(K-1)^2}\le T_J$。由 $0\le\theta\le\pi/2$ 时 $(2/\pi)\theta\le\sin\theta$，反正切谱乘子 $(2/\pi)\arctan(t_{K-1}/|\lambda|)$ 不超过 $T_J/\sqrt{\lambda^2+T_J^2}$。由 O.2.6 的迹估计，在全实际链上后者之和为 $O_\rho(1+N_je^{-J})=O_\rho(1)$。反射保持此迹。[@rem-ch39-p2e-tribonacci-log-interval-entropy]

令 $Q$ 为按上述定向取物理左半的投影，$Q^\perp=I-Q$，$W_k$ 为该规范下 $V_k$ 的五个块内列。由以上可求和估计和符号积分，

$$
Z=Q\operatorname{sgn}(H)Q^\perp,\qquad
\left\|Z-\sum_{k=k_0}^{K-2}\epsilon_k QW_k U_0W_k^*Q^\perp\right\|_1
=O_\rho(1),
\qquad
\operatorname{sgn}(H)=\frac{2}{\pi}\int_0^\infty H(H^2+t^2)^{-1}\,dt .
$$

积分所用的秩界逐个 $t$ 成立。积分后的物理交叉块可能比比较和拥有多得多的奇异值。

**物理延拓列的重叠。** 记 $e_i$ 为五站点坐标，$i\in\{-2,-1,0,1,2\}$。从第 $k+1$ 级向第 $k$ 级细化一次，内部列在偏移 $-2,0,2$ 的归一化系数为 $\alpha,q,\alpha$，误差为 $O_\rho(\rho^{4k+2})$。这是将各原始系数乘上细级与粗级平方质量之比的平方根所得。其余系数合起来的范数为 $O_\rho(\rho^{2k+3})$。实际的 $D_k=W_k^*QW_k$ 是对角阵。被切段左端之前的三列全部在左半。该 $R^k(B)$ 段的细一级结点从 $0$ 编到 $11$，切口在子块 $1$ 内。右端向内的主导坐标 $11,9$ 及其细级支撑都在右半，所以右端列在左半的质量为 $O_\rho(\rho^{4k+2})$。左端的种子列和向外偏移两格的细级列都在左半。向内偏移两格处恰为细一级的右端种子，其右半质量由同样的右端估计可知为 $1-O_\rho(\rho^{4(k-1)+2})$。其余贡献来自细级列的尾系数平方，因为各细级列的支撑互不相交。于是

$$
D_k=D+O_\rho(\rho^{4k-2}),\qquad D=\operatorname{diag}(1,1,1,1-\alpha^2,0).
$$


在第 $k$ 级的细网格上，$W_k$ 的中心是 $W_{k+1}$ 较粗块的站点 $+1$。最近的两个其他粗级种子分别在中心左方 $13$ 条细级键和右方 $11$ 条细级键处，对应 $R(A)$ 和 $R(B)$ 的长度。因此在这五个细级位置上，只有较粗级 $+1$ 的列给出主导三项 $\zeta$。细级位置 $-1,+1$ 与各自同奇偶的粗级端点相距 $12,10$ 格。此规范下，两项未归一化系数恰为 $\rho^{4k+8}$ 与 $\rho^{4k+7}$。前者使用 $R(A)$ 中四对 $AB$ 和两对 $AC$，后者从 $R(B)$ 右端出发，使用三对 $AB$ 和两对 $AC$。两项均非零。细级奇位置属于五站点符号矩阵的非零谱子空间，而粗级偶位置 $0$ 在粗级非零谱子空间上有非零分量，因为粗级核向量的外侧坐标非零。因此，细级位置 $-1$ 与粗级位置 $0$ 的重叠已使两个实际非零谱子空间相互非正交。在再粗一级的 $R(B)$ 中，中间一级的 $+1$ 位置与左端种子相距一格，与同奇偶的右端种子相距十格。因此，从五个细级位置出发沿两次细化追踪，要么第一步就取到一个小系数，要么第二步取到偏移十格的小系数。

由延拓方程的唯一性，全体延拓列张成的空间逐级嵌套。每次细化中，一支细级列的支撑至多落在一支粗级列上。因此，多级重叠的一个矩阵元是沿唯一途径的未归一化系数之积，再乘上细级与粗级平方质量之比的平方根。各原始系数的绝对值至多为一。起点和终点均为块内交界处，故平方根为 $O_\rho(\gamma^{-(\ell-k)/2})$。合起来可得

$$
W_k^*W_{k+1}=\zeta e_1^*+O_\rho(\rho^{2k+3}),\qquad
\|W_k^*W_\ell\|\le C_\rho \rho^{2k+3}\gamma^{-(\ell-k)/2}\quad(\ell\ge k+2).
$$

对每个 $\ell>k$，有精确恒等式 $W_k^*QW_\ell=D_k W_k^*W_\ell$。因为 $W_\ell$ 可按第 $k$ 级的全体等距延拓列展开，施加 $Q$ 后各列支撑仍互不相交。对 $Q^\perp$ 则用 $I-D_k$。这些恒等式在取谱极限前就保留了重叠。

**周期矩阵与熵。** 将各列拼接为 $L=[QW_k]_k$、$R_0=[\epsilon_k Q^\perp W_k]_k$，令 $\mathcal U$ 为在 $m=K-1-k_0$ 个对角块上取 $U_0$ 的矩阵。符号交叉块的比较项为 $\widetilde Z=L\mathcal U R_0^*$。两个 Gram 矩阵 $L^*L$ 与 $R_0^*R_0$ 同各自的有限 Toeplitz 截段相比，迹范数误差为 $O_\rho(1)$。对角和相邻块的误差按上述指数界求和。间隔更大的块，迹范数之和至多为 $C_\rho\sum_k\rho^{2k+3}\sum_{d'\ge2}\gamma^{-d'/2}$。截段的块行和有界，而误差的迹范数有界，所以实际 Gram 矩阵的算子范数也一致有界。

令 $z=e^{i\theta}$，用 $z$ 标记从第 $k$ 块行到第 $k+1$ 块列的项。两个矩阵符号为

$$
G_L(z)=D+z(\alpha e_{-2}+qe_0)e_1^*+\bar z e_1(\alpha e_{-2}+qe_0)^*,
\qquad
G_R(z)=vv^*,\qquad v=e_2-\alpha\bar z e_1 .
$$

右侧的负号来自 $\epsilon_k\epsilon_{k+1}=-1$。左符号是半正定的，因为 $\alpha^2+q^2=1-\alpha^2$ 既是 $+1$ 处的对角元，也是与之耦合的向量的范数平方。右符号的半正定性由分解直接可见。把两个有限截段改成相应的块循环矩阵，每个 Gram 矩阵只变动两个角块，故迹范数改变量一致有界。循环矩阵由 $z^m=1$ 的 Fourier 模式 $z^k$ 对角化，每个频率处的矩阵即为上式。

对任意两个半正定 Gram 矩阵 $A,B$，由迹的循环性，$A^{1/2}\mathcal U B^{1/2}$ 的平方奇异值的 $p$ 次幂之和为 $\operatorname{Tr}[(\mathcal U A\mathcal U B)^p]$，其中 $p\ge1$ 为整数。对实际 Gram 矩阵，由 $L,R_0$ 的极分解，这就是 $\widetilde Z^*\widetilde Z$ 的相应幂迹，必要时补零。将任一 Gram 矩阵换成循环矩阵，每个固定幂迹的误差为 $O_{\rho,p}(1)$。逐次替换乘积中的因子后，每项只有一个 Gram 差，用其迹范数乘上其他因子的有界算子范数即可。

因 $G_R=vv^*$，每个循环频率只贡献一条标量谱支。由极分解块可得

$$
U_0e_2=-\eta e_{-1}-ae_1,\qquad U_0e_1=\eta e_{-2}+\alpha e_0-ae_2.
$$

在 $(U_0v)^*G_L(U_0v)$ 中，对角项贡献为 $\eta^2+(1-\alpha^2)a^2+\alpha^2(\eta^2+\alpha^2)=1-2b^2$，这里用到 $\eta^2+\alpha^2=1-a^2$。令 $l=\alpha e_{-2}+qe_0$，则 $l^*U_0v=-\alpha\bar z\,\alpha(\eta+q)=-\alpha b\bar z$，而 $e_1^*U_0v=-a$。因此两个非对角项合为 $b^2(z^2+\bar z^2)$。等价地，在 $m$ 个标量频率坐标上，符号交叉块的平方谱对应循环矩阵 $(1-2b^2)I+b^2(T_m^2+(T_m^*)^2)$，其中 $T_m$ 是循环移位。其特征值为

$$
y(\theta)=1-2b^2+2b^2\cos(2\theta)=1-4b^2\sin^2\theta .
$$


按物理站点奇偶重排，偶数开链的跃迁块是对角元非零的方形双对角阵，故全链可逆。负能投影为 $P_-=(I-\operatorname{sgn}H)/2$，占据交叉块为 $X=QP_-Q^\perp=-Z/2$。在左半上取 $C=QP_-Q$，有 $C(I-C)=XX^*$，熵为 $\operatorname{Tr}h(C)$。定义

$$
\varphi(s)=h\!\left(\frac{1+\sqrt{1-s^2}}{2}\right),\qquad 0\le s\le1 ,
$$

并在 $s>1$ 作常值延拓。物理熵等于 $\varphi$ 在 $Z$ 的各奇异值上的和，其中 $\varphi(0)=0$。令 $u=\sqrt{1-s^2}$，导数为 $s\,\operatorname{atanh}(u)/u\le1$，因为 $\operatorname{atanh}(u)\le u/\sqrt{1-u^2}$。末项不等式可由 $u/\sqrt{1-u^2}-\operatorname{atanh}(u)$ 的导数非负且在零点取零得到，导数界由连续性延至端点。利用奇异值的迹范数不等式 $\sum_i |s_i(A)-s_i(B)|\le\|A-B\|_1$，物理块与模型块之间的熵误差为 $O_\rho(1)$，与 $N_j$ 无关。

对模型，在固定紧区间上用常数项为零的多项式一致逼近连续函数 $y\mapsto\varphi(\sqrt y)$。该区间包含模型和循环比较项的平方奇异值，从普通一致逼近多项式中减去其在零点的值即可。模型的非零奇异值至多有 $5m$ 个。对固定逼近误差 $\varepsilon$，幂迹比较的误差为 $O_{\rho,\varepsilon}(1)$，而两个求和中的函数逼近误差合计至多 $10m\varepsilon$。先令 $K\to\infty$，再令 $\varepsilon\to0$，得到 $o_\rho(K)$ 的比较误差。由连续性和 $h$ 的对称性，归一化 Fourier 求和趋于 $\varphi(\sqrt{y(\theta)})=h(\tfrac12+b\sin\theta)$ 的圆周平均。把正弦换成余弦保持该平均值。

**混合四阶矩与另一积分。** 按实际占据投影的归一化，非零体谱支的平方奇异值是 $y(\theta)/4=1/4-b^2\sin^2\theta$。特别地，由幂迹

$$
\frac1K\operatorname{Tr}(X^*X)\longrightarrow\frac{1-2b^2}{4},
\qquad
\frac1K\operatorname{Tr}[(X^*X)^2]\longrightarrow\frac{1-4b^2+6b^4}{16}.
$$

在有界谱范围上，仍由奇异值的迹范数不等式，将这些多项式矩从 $\widetilde Z/2$ 转移到 $X$。单个宽频带的符号交叉块的两个极限平方奇异值为 $x=1-\alpha^2-b^2$ 与 $y_0=\alpha^2-b^2$。右侧的两个坐标分别带权 $1,\alpha^2$，经 $D^{1/2}U_0$ 映到不同的奇偶子空间。两个带权范数平方为 $\eta^2+(1-\alpha^2)a^2$ 和 $\alpha^2(\eta^2+\alpha^2)$。由频带比较以及 $D_k$ 的估计，各带四阶矩的误差可求和。由于 $x+y_0=1-2b^2$，结合 $y(\theta)^2$ 的平均值便知，占据交叉块总四阶矩减去各宽频带各自四阶矩之和，再除以尺度数，极限为 $(2xy_0+2b^4)/16>0$。混合项在 $K$ 阶仍有贡献。

为明确谱变量，令 $B_R=Q^\perp\operatorname{sgn}(H)Q^\perp$ 为右半上的符号压缩。全链符号的平方为恒等算子，故 $Z^*Z=I_R-B_R^2$。因此，$4b^2\sin^2\theta$ 是右半符号压缩平方中与交叉谱支配对的谱支，而占据交叉块的平方谱支为 $(1-4b^2\sin^2\theta)/4$。把 $b^2\sin^2\theta$ 当成占据交叉块的平方奇异值，就会得到另一积分中的 $h((1+\sqrt{1-4b^2\sin^2\theta})/2)$。将该积分的角变量平移 $\pi/2$ 后，实际平方谱支在每个角度都大 $1/4-b^2>0$。事实上 $4b^2=(1-q)(1+q)^3/2\le27/32$，可直接在 $0\le q\le1$ 上取最大值。熵关于交叉块平方奇异值在 $[0,1/4]$ 上严格递增，故对每个固定 $0<\rho<1$，另一积分的平均值严格较小。

最后，令 $\xi=2b/(1+d)<1$，有 $1+2b\cos\theta=((1+d)/2)|1+\xi e^{i\theta}|^2$。展开对数级数可知，左侧的对数的平均值为 $\log((1+d)/2)$，一阶余弦矩为 $\xi$。将角变量平移 $\pi$，二元熵的两项平均值相等。因此熵的平均值为 $\log 2-\log((1+d)/2)-2b\xi=\log(4/(1+d))-1+d$。

对 $r=1,3$，由熵有界得 $S_j/\log N_j\to0$。下文给出这两个奇数余类中未归一化熵的子列极限。[@rem-ch39-p2e-tribonacci-odd-prefix-entropy-limits] 典型半链长的对数首项系数由平稳矩确定。[@rem-ch39-p2e-tribonacci-typical-entropy-coefficient][@rem-ch39-p2e-tribonacci-prefix-midpoint-parity] [@prob-ch39-p2e-fractal-horizon]
:::

::: {.remark #rem-ch39-p2e-tribonacci-odd-prefix-entropy-limits title="指定偶前缀在奇数替代层上的两个中点熵极限"}
**手工推导**

固定 $0<\rho<1$。从站点 $0$ 开始，取 $N_j=2\lfloor|\sigma^j(A)|/2\rfloor$ 个站点的实际半填充开链。对 $j=4(K+1)+r$、$r\in\{1,3\}$，其中点熵满足

$$
S_j=S_{\rm loc}(\rho)+(K\bmod 2)\log 2+o_\rho(1).
$$

两类前缀共享同一个有限的局部项 $S_{\rm loc}(\rho)$。记 $Q$ 为物理左半链投影，$X=QP_-Q^\perp$ 为占据投影的交叉块。以下沿用实际链的跃迁、能量与熵约定。[@rem-ch39-p2e-physical-tribonacci-interface] [@rem-ch39-p2e-tribonacci-half-filled-interval]

**实际切口与完整块**

令 $J=K+1$，记 $A_h=R^h(A)$、$B_h=R^h(B)$、$C_h=R^h(C)$。由 $W=D_JR^J(W)$，其中 $D_J=C_1\cdots C_J$，链首由这些 $C_h$ 段形成。在它们之后，$r=1$ 取完整块 $A_J$，$r=3$ 取完整块 $A_JB_JA_JC_JA_J$，并保留其后的每个物理站点。事实上，$\sigma(A)=AB$、$\sigma^3(A)=ABACABA$，而 $R$ 和 $\sigma^4$ 的计数相同。物理键数等于 $|R^J(\sigma^r(A))|$ 减去 $1$ 或 $2$，分别对应 $r=1,3$。由

$$
|B_J|-|C_J|=2|A_{J-1}|+|B_{J-1}|+|C_{J-1}|
$$

和 $|D_0|=0=|B_0|-1$，递推得到 $|D_J|\le |B_J|-1$。于是 $|D_J|+1\le |B_J|$，且 $|D_J|+2\le |B_J|+|A_J|$。这两个不等式分别保证两种情形下所取的完整段都放得进实际链。

在第 $K$ 级，所选的第 $J$ 级 $A$ 块内，子块 $4$ 或 $8$ 的下标分别是 $7+4=11$ 和 $7+13+11+8=39$，从 $D_K$ 之后数起。中点地址恒等式给出实际中点键，其在所选 $A_J$ 内连续 $J$ 次选择子块 $4$ 或 $8$。在第 $K$ 级的中点公式中，$D_K$ 的长度与 $K$ 同奇偶，块下标 $11,39$ 为奇数，逐级子块下标 $4,8$ 为偶数，而各级块长恒为奇数。因此左半链站点数 $n=N_j/2$ 满足 $n\equiv K\pmod 2$。[@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity]

**低频 Schur 补**

消去上述完整奇长键段的内部站点，记其直和块为 $D$，归一化调和延拓为 $V$，归一化后的带符号路径为 $T$。沿用跃迁指数

$$
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1,
$$

并沿用延拓列平方范数界 $m_k,M_k\asymp_\rho(1+2\rho^2)^k$。若站点 $i$ 两侧保留的完整键段分别为 $R^h(U),R^\ell(U')$，其未归一化列的平方范数为 $\mu_i=1+h_h(U)+h_\ell(U')$，其中 $h_k(U)$ 是从 $R^k(U)$ 一端延拓所得的段内平方质量。缺少完整段的一侧贡献零。特别地，链首的分母质量为 $1+h_1(C)$，在第 $J$ 级块尾部只有一段参与时为 $1+h_J(U)$。单侧质量满足

$$
\frac{m_k}{2}\le 1+h_k(U)=\frac{1+g_k(U,U)}2\le M_k.
$$

于是有完整段相接的站点，其 $\mu_i$ 与两段较高一级的 $m_k$ 同阶。完整段 $U_k$ 的归一化键幅值恰为 $\rho^{e_k(U)}/\sqrt{\mu_i\mu_{i+1}}$，其中 $e_k(A)=a_k,\ e_k(B)=b_k,\ e_k(C)=c_k$。各消去块为单段内部，对每一段应用同一枢轴界并取直和，得 $\|D^{-1}\|\le C_\rho m_J\rho^{-b_{J-1}}$。[@rem-ch39-p2e-tribonacci-log-entropy-lower] [@rem-ch39-p2e-tribonacci-bounded-midpoints]

令 $\tau_k=\rho^{c_k-k}/m_k$，并记

$$
F_\eta(H)=-\frac1\pi\int_0^\eta\operatorname{Re}(H-it)^{-1}\,dt,\qquad
Y=QF_{\tau_J}(H)Q^\perp.
$$

$\operatorname{Re}$ 表示厄米实部，此处也等于逐元素实部。$F_\eta$ 的谱函数为 $-\pi^{-1}\arctan(\eta/\lambda)$（$\lambda\ne0$），算子范数至多 $1/2$。归一化 Schur 预解式比较给出 $O(\|D^{-1}\|)$ 的算子范数误差。物理复预解式的交叉块秩至多为一。将 $V$ 的两根跨切口列截在各自种子一侧，得 $\widetilde V$，满足 $\|V-\widetilde V\|=O_\rho(\rho^{2J+1})$。使用 $\widetilde V$ 时，提升后的粗链复预解式交叉块秩至多为一，换回 $V$ 至多增加四阶秩，因为 $V-\widetilde V$ 秩至多为二。取实部后的秩至多加倍。故积分比较的交叉块迹范数误差为 $O_\rho(\tau_J\|D^{-1}\|)=O_\rho(\rho^{J+3})$。比较后再截列，利用 $\|F_{\tau_J}(T)\|\le 1/2$ 和同一秩界，另耗 $O_\rho(\rho^{2J+1})$。因此 $Y$ 在迹范数下可由粗链 $F_{\tau_J}(T)$ 的交叉块经 $\widetilde V$ 提升来逼近，误差趋于零。[@rem-ch39-p2e-tribonacci-bounded-midpoints] [@rem-ch39-p2e-tribonacci-log-interval-entropy]

**左侧谱隙**

粗链左侧 $T_L$ 的键序列是 $C_1,\ldots,C_J$，在 $r=3$ 时再接 $A_J,B_J$。其站点数为 $J+1$ 或 $J+3$，核维数均为 $\varepsilon=K\bmod 2$。每条非零跃迁的零对角路径按奇偶站点排序后，矩形跃迁块的秩可由相邻站点配对得到。具体地，若站点数为奇数，先删最后一站。把余下偶路径的键从 $1$ 起记为 $w_i$，其奇偶块为 $(I+L)\operatorname{diag}(w_1,w_3,\ldots)$，其中 $L_{\ell+1,\ell}=w_{2\ell}/w_{2\ell-1}$（行列从 $1$ 起）。阶梯中的移位比值由上述质量分母控制，在 $C_h,C_{h+1}$ 处为 $O_\rho(\rho^{4h+6})$。$r=3$、$J$ 奇时最后的移位比值为 $O_\rho(\rho^{2J+2})$，来自 $A_J/C_J$。$J$ 偶时最后保留的配对键为 $A_J$，其前一移位来自 $C_J/C_{J-1}$。这些比值除固定数目的早期项外均至多为 $1/2$，因此累乘给出一致有界的 $\sum_{p\ge0}\|L^p\|$。最小配对幅值下界在 $r=1$ 为常数倍 $\rho^{c_J}/m_J$，在 $r=3$ 为常数倍 $\rho^{b_J}/m_J$，因为 $\rho^{a_J}=\rho\,\rho^{b_J}$。若补回删去的站点，较小奇偶子空间上的 Gram 矩阵只增加一个半正定项。故 $T_L$ 的非零能量绝对值至少为 $g$，可取

$$
g=\kappa_\rho\,\rho^{c_J}/m_J\quad(r=1),\qquad
g=\kappa_\rho\,\rho^{b_J}/m_J\quad(r=3)
$$

且 $\kappa_\rho>0$ 与 $J$ 无关。

**非零左侧行的低频积分**

在粗链上令 $P_{\rm nz}$ 投影到 $T_L$ 的非零谱空间，$Q_{c,R}$ 投影到粗链右侧。令 $e_L,e_R$ 为切口两侧相邻坐标，$d$ 为切口键的幅值。设 $t_0=g\rho^J$。在 $r=1$，$d/g=O_\rho(\rho^{2J+2})$。将全预解式左块方程投到 $P_{\rm nz}$，用 $\|P_{\rm nz}(T_L-it)^{-1}\|\le 1/g$，得交叉块范数至多 $d/(gt)$。在 $r=3$，右侧紧邻切口的是 $C_J$ 二聚体，站点依次为 $R,F$，再下一站为 $G$。三个相关幅值分别为 $d=\rho^{a_J}/\sqrt{\mu_L\mu_R}$、$f=\rho^{c_J}/\sqrt{\mu_R\mu_F}$ 及 $d_{\rm out}=\rho^{a_J}/\sqrt{\mu_F\mu_G}$。四处质量均与 $m_J$ 同阶，故 $f\asymp_\rho\rho^{c_J}/m_J$，而两个 $A_J$ 连接的幅值均至多 $C_\rho g$。断开二者后交叉块为零。二聚体的预解式比较在 $[t_0,\tau_J]$ 上给出积分误差

$$
O_\rho\!\left(\frac{g}{f}\log\frac{\tau_J}{t_0}+\frac{g^2}{ft_0}\right)
=O_\rho\bigl(J\rho^{2J+1}+\rho^{J+1}\bigr).
$$

这里 $g/f=O_\rho(\rho^{2J+1})$，而两个余数类均有 $\log(\tau_J/t_0)=O_\rho(J)$。粗链实际复预解式的交叉块秩至多为一，故投影并取实部后，上述范数积分也控制迹范数。在 $r=1$，相应界为 $O_\rho(J\rho^{2J+2})$。[@rem-ch39-p2e-tribonacci-bounded-midpoints]

在 $[0,t_0]$ 上，令 $E=\mathbf 1_{\{|T|\le g/2\}}$。$F_{t_0}(T)(I-E)$ 的算子范数至多 $2t_0/(\pi g)$，限制到秩为 $O(J)$ 的 $P_{\rm nz}$ 行后，迹范数为 $O(Jt_0/g)$。对 $T_L$ 的任一非零特征向量 $v$，视为粗链上的向量，有 $(T-\lambda_v)v=\pm d\,v(e_L)e_R$。由于 $|\lambda_v|\ge g$，

$$
\|Ev\|\le \frac{2d}{g}|v(e_L)|\,\|Ee_R\|,\qquad
\|P_{\rm nz}E\|_{\rm HS}\le \frac{2d}{g}\|Ee_R\|.
$$

后一式对正交特征基平方求和，使用 $\sum_v |v(e_L)|^2\le1$。在 $r=1$ 用 $\|Ee_R\|\le1$。在 $r=3$，令 $e_F$ 为二聚体远端。$Te_F$ 的两个分量分别是 $\pm f e_R$ 和到下一站的幅值 $O_\rho(g)$。故 $f\|Ee_R\|\le\|TEe_F\|+O_\rho(g)\le g/2+O_\rho(g)$。由有限行秩，

$$
\|P_{\rm nz} F_{t_0}(T)E Q_{c,R}\|_1
\le \tfrac12\sqrt{\operatorname{rank}P_{\rm nz}}\,\|P_{\rm nz}E\|_{\rm HS}.
$$

于是此项在 $r=1$ 为 $O_\rho(\sqrt J\,\rho^{2J+2})$，在 $r=3$ 为 $O_\rho(\sqrt J\,\rho^{2J+1})$。合并两段频率，投到非零左侧行的迹范数趋零。补空间是 $T_L$ 的核，所以 $Y$ 与一个秩至多 $\varepsilon$ 的矩阵相差 $o_\rho(1)$（迹范数）。这个估计直接控制了成对的潜在末端奇异值。

**局部极限与空间分离**

将切口定在 $0\mid 1$，把两侧嵌入同一个整数格点空间。对每个 $k<J$，跨切口的 $R^k(A)$ 段及相邻 $C$ 二聚体的两条连接都位于完整的 $R^{k+1}(A)$ 父块内。故从 $k_0(\rho)$ 到 $J-1$，已有 $[\tau_{k+1},\tau_k]$ 的交叉迹范数积分界 $O_\rho((k+1)\rho^{k-1})$ 适用。每一固定频带以及高频尾部都有迹范数极限。具体地，连续的子块选择使固定中点窗口上的键逐个稳定。在第 $k$ 级父块内，子块 $4$ 或 $8$ 两侧各有至少四个子块，故这些嵌套段覆盖任意固定窗口。$R(A)$ 的回文结构将地址 $4$ 反射成 $8$，两条极限链由 $x\mapsto1-x$ 互换。

在任意固定 $t>0$，令 $J_L,J_R$ 为断开切口后的两半，$G_\alpha^\pm=(J_\alpha\mp it)^{-1}$，$z_\alpha=\langle e_\alpha,G_\alpha^+e_\alpha\rangle$，此处 $e_L,e_R$ 为物理切口坐标，$u$ 为物理切口跃迁。交叉块为

$$
-\frac{u}{1-u^2z_Lz_R}\,G_L^+e_L(G_R^-e_R)^*.
$$

手征对称性给出 $z_\alpha=i\eta_\alpha$、$\eta_\alpha\ge0$，分母至少为一。局部键稳定及统一的算子范数界给出两半链强收敛，预解式恒等式给出这两个端点向量的范数收敛。因秩一分解，交叉块在固定 $t$ 时以迹范数收敛。高频实部交叉块的迹范数至多 $4/t^2$，而较低的频带上界可求和。因此 $X-Y$ 在迹范数下收敛到局部交叉块 $X_{\rm loc}^{(r)}$。[@rem-ch39-p2e-tribonacci-prefix-midpoint-parity] [@rem-ch39-p2e-tribonacci-log-interval-entropy]

具体地，在第 $k$ 带内记 $D$ 为父块内部的消去块，$f,d$ 为相邻 $C$ 二聚体的归一化键幅值和最大连接幅值。保留任意两端时，截取延拓并断开两条连接后的交叉块为零。故原交叉预解式范数乘以 $t$ 至多为常数倍的 $t\|D^{-1}\|+\rho^{2k+1}+2d/f+(d/f)^2+d^2/(ft)$。在带的两个端点分别代入 $\tau_k,\tau_{k+1}$，得 $O_\rho(\rho^{k-1})$。这些界只用完整父块内部的键；两端任意续接部分的预解式范数至多为 $1/t$。物理实部交叉秩至多为二，且 $\log(\tau_k/\tau_{k+1})=O_\rho(k+1)$。因此对 $J>L\ge k_0$，从 $\tau_J$ 到 $\tau_L$ 的交叉积分的迹范数一致地至多为 $C_\rho\sum_{k\ge L}(k+1)\rho^{k-1}$，随 $L$ 增大趋零。固定 $L$ 后在 $[\tau_L,T]$ 上用端点向量的收敛和上界 $2/t$ 作控制收敛，再用 $4/T$ 控制高频尾部。先令链长趋于无穷，再令 $T,L$ 趋于无穷，即得上述迹范数极限。

对固定的中点坐标 $x$，在所选大块内只消去固定第 $k$ 级完整段的内部。记其消去块为 $D^{(k)}$，归一化延拓为 $V_k$。对近零谱投影 $E_\delta=\mathbf 1_{\{|H|\le\delta\}}$，从向量中减去其保留坐标的零能延拓，得到

$$
\|(I-V_kV_k^*)E_\delta\|\le\delta\|(D^{(k)})^{-1}\|.
$$

确切地说，差向量只在消去的坐标上有值，在这些坐标上等于 $(D^{(k)})^{-1}$ 作用于 $H$ 的输出。再作正交投影即可得此界。$x$ 最终位于大块内，每个物理坐标至多属于一根延拓列，未归一化系数的绝对值至多为一。因此 $\|E_\delta e_x\|\le\sqrt{2/m_k}+\delta\|(D^{(k)})^{-1}\|$。固定 $k$ 时消去块逆范数有统一上界。先选大 $k$，再令 $\delta$ 小，最后用 $|F_{\tau_J}(\lambda)|\le\tau_J/(\pi\delta)$（$|\lambda|>\delta$），便得 $Y,Y^*$ 在任何固定窗口上趋零。用支撑于 $[-\delta,\delta]$ 且在零点取一的连续谱截断，并对稳定后的整链取强极限，同一估计排除了极限链的零能本征空间。为明确识别该极限，取有界连续函数 $p_\delta$，在 $[-\delta,\delta]$ 外与负能指标函数相同，区间内作从一到零的线性插值。将有限链在外部补零，对任意固定 $e_x$，$p_\delta(H)$ 由连续函数演算随链长强收敛。有限链上它与负能投影之差作用在 $e_x$ 上的范数至多为 $\|E_\delta e_x\|$。上述一致估计使其上极限随 $\delta\downarrow0$ 趋零；在极限链上，谱定理及零点处无谱原子给出同样的趋零结论。因此负能投影在每个 $e_x$ 上收敛，并由一致有界性强收敛。结合 $Y$ 在固定坐标上的趋零和 $X-Y$ 的迹范数收敛，$X_{\rm loc}^{(r)}$ 等于极限链负能投影的交叉块。两种 $r$ 由反射交换左右，因此局部奇异值列相同。

令 $P_L^w,P_R^w$ 投影到左右各自的固定中点窗口。$Y$ 的这些行或列的迹范数至多为相应行范数或列范数之和，故在固定 $w$ 时趋零。另一方面，$X_{\rm loc}^{(r)}$ 可在迹范数下由 $P_L^w X_{\rm loc}^{(r)}P_R^w$ 逼近。先取 $J$ 极限再扩大窗口，$X$ 于是可由局部窗口块与窗口外的 $Y$ 直和逼近，误差在迹范数下可任意小。这一分离也适用于按左侧奇偶子晶格取行。

**手征奇偶迹与熵**

以切口中心坐标为准，将有限 $\operatorname{sgn}H$ 写成奇偶交叉的酉块 $U$ 及其伴随。零对角偶路径的非零匹配保证其可逆。令 $B$ 是 $U$ 从左奇站点到左偶站点的压缩，$X_{\rm e},X_{\rm o}$ 为 $X$ 的相应左行。酉性给出

$$
4 X_{\rm e}X_{\rm e}^*=I_{\rm e}-BB^*,\qquad
4 X_{\rm o}X_{\rm o}^*=I_{\rm o}-B^*B .
$$

因中心左端坐标为 $0$，左侧偶站点数减去奇站点数等于 $\varepsilon$。取迹得 $4(\|X_{\rm e}\|_{\rm HS}^2-\|X_{\rm o}\|_{\rm HS}^2)=\varepsilon$。沿偶 $K$，$Y$ 的迹范数趋零，故每个 $r$ 的局部块两种左行的平方 Hilbert–Schmidt 范数相等。沿奇 $K$，窗口分离与此恒等式给出 $\|Y_{\rm e}\|_{\rm HS}^2-\|Y_{\rm o}\|_{\rm HS}^2\to1/4$。$Y$ 的范数至多 $1/2$，且除最大者外的奇异值之和趋零，所以最大奇异值趋于 $1/2$。将两侧奇异向量分别写成 $Y$ 或 $Y^*$ 的像除以该奇异值，可知它们在任意固定中点窗口上的范数趋零。

设 $h$ 为二元熵，$\phi(s)=h((1+\sqrt{1-4s^2})/2)$，$0\le s\le 1/2$。由占据投影恒等式 $C(I-C)=XX^*$（$C=QP_-Q$），$S_j=\sum_i\phi(s_i(X))$。$\phi(0)=0$，$\phi(1/2)=\log 2$，且 $\phi$ 是 $2$-Lipschitz，因为令 $u=\sqrt{1-4s^2}$，有 $\phi'(s)=4s\,\operatorname{atanh}(u)/u\le2$，其中 $\operatorname{atanh}(u)\le u/\sqrt{1-u^2}$ 可由比较两边导数得到，两端按连续性处理。奇异值的迹范数变差界遂将窗口分离传给熵。局部项为

$$
S_{\rm loc}(\rho)=\sum_i\phi(s_i(X_{\rm loc}^{(r)})),
$$

而末端奇异值列的熵沿偶 $K$ 趋于零，沿奇 $K$ 趋于 $\log 2$。两类前缀各有两个不同的子列极限。局部熵的闭式表达式仍待求。典型半链长的对数首项系数见 [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]。[@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient] [@rem-ch39-p2e-tribonacci-typical-midpoint-order] [@prob-ch39-p2e-fractal-horizon]
:::

::: {.remark #rem-ch39-p2e-tribonacci-typical-entropy-coefficient title="典型半链长上的半填充中点熵首项系数"}
**手工推导。** 固定 $0<\rho<1$，沿用实际 $2n$ 站点开链、整数起点 $s\ge0$ 及物理中点熵 $E_s(n)$ 的约定。存在只依赖 $\rho$ 的系数 $c(\rho)>0$。给定误差 $\varepsilon>0$，令 $D_s(I)$ 为区间 $I$ 内满足 $n\ge2$ 且 $|E_s(n)/\log n-c(\rho)|>\varepsilon$ 的整数半链长数。存在 $\eta=\eta(\rho,\varepsilon)\in(0,1)$，使

$$
\sup_{s\ge0}D_s([M,2M))=O_{\rho,\varepsilon}(M^{1-\eta}),\qquad
\sup_{s\ge0}D_s([2,x])=O_{\rho,\varepsilon}(x^{1-\eta}).
$$

对 $0<\varepsilon<c(\rho)$，每个充分大的整数 $M$、每个起点又至少有常数倍 $M^{\log 2/\log\Lambda}$ 个半链长偏低。以下用有限柱函数的平稳多项式矩隐式确定 $c(\rho)$。[@rem-ch39-p2e-tribonacci-typical-midpoint-order] [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

**实际链的缓冲区。** 置 $\Lambda=\beta^4$、$\gamma=1+2\rho^2$、$q=\gamma^{-1/2}$、$\alpha=\rho q$。使用前文的三个奇长替代像 $R(A)=ABACABABACABA$、$R(B)=ABACABACABA$、$R(C)=ABACABA$。写 $\ell_j(X)=|R^j(X)|$。当 $M$ 充分大时取 $K=\lfloor\log_\Lambda((M-1)/16)\rfloor$。由 $W=D_K R^K(W)$、$D_K=R(C)\cdots R^K(C)$、$|D_K|<3\Lambda^K$ 及 $\ell_K(X)<2\Lambda^K$，中点键 $b=s+n-1$ 位于正规 $K$ 级块中，且该块有前后两个完整相邻块。即使位于正规平铺的第一块，其前邻也是 $D_K$ 的末块 $R^K(C)$。沿中点任一方向走到这三个块并集的端点，除切口键外至多经过 $4\Lambda^K$ 个键，小于实际链两侧各有的 $n-1$ 个键。以下在这三个块的共同区间内逐级消去，保留两端点及全部外部站点和外部跃迁。

对级别 $k<K$，粗网格的键是各个 $R^k(X)$ 段。包含切口的粗键记为 $p$（连站点 $p,p+1$）。它所属的 $R$ 像在缓冲区内有完整的前后 $R$ 像。三个像中的 $C$ 下标分别是 $(3,9),(3,7),(3)$，相邻 $C$ 的距离只有 $4,6,7$。选取最近的 $C$ 键 $i\le p-2$ 和 $j\ge p+2$ 作界，去掉 $[i,j]$ 内所有 $C$ 二聚体两侧的 $A$ 接入键。这些二聚体与接入键的端点均在缓冲内部。具体地，包含切口的像若为 $[0,d)$，前像最后一个 $C$ 在 $-4$，后像第一个 $C$ 在 $d+3$，两者的外侧均还有站点。去掉接入键后，相邻二聚体间的剩余路径依次为 $B$、$BAB$、$BAAB$（对应间距 $4,6,7$）。保留含 $p$ 或 $p+1$ 的连通分量，两者属于同一分量时只保留一次。这一规则也包含切口恰落在已去掉的接入键上的情形，此时保留一个二聚体和相邻的剩余路径。共至多七个站点，并且任一级所选站点离切口端点至多八个粗网格步长。

**宽频带的符号矩阵。** 设 $H$ 为实际链的跃迁矩阵，$Q$ 为物理站点 $x\le b$ 的投影，$Q^\perp=1-Q$。采用前文的归一化零能延拓 $V_k=L_k(L_k^*L_k)^{-1/2}$，以及粗跃迁指数

$$
c_k=2k^2+4k,\qquad b_k=c_k+2k+1,\qquad a_k=b_k+1 .
$$

记 $h_k(X)$ 为 $R^k(X)$ 从任一端延拓到段内站点的平方质量。内点列的原平方范数为 $g_k(U,V)=1+h_k(U)+h_k(V)$，最小、最大值记为 $m_k,M_k$。前文的质量递推和分块逆证明适用于完整块的并集，因为每步只消去各奇长段的内部，外部保留的站点不进入消去块。特别地，

$$
\gamma^k\le m_k\le M_k\le B_\rho\gamma^k,\quad
M_k/m_k=1+O_\rho(\rho^{4k+2}),\quad
\|D_{\rm el}^{-1}\|=O_\rho(m_k\rho^{-b_{k-1}}).
$$

令 $T$ 为归一化 Schur 矩阵，$t_k=\rho^{c_k-k}/m_k$。在 $\mathcal I_k=[t_{k+1},t_k]$ 上，$t$ 乘实际预解式与 $V_k(T-it)^{-1}V_k^*$ 的算子范数差为 $O_\rho(t\|D_{\rm el}^{-1}\|)=O_\rho(\rho^{k+3})$，只需 $k\ge k_0(\rho)$ 足够大。这使用 $c_k-k-b_{k-1}=k+3$。对界内每个 $C$ 二聚体，其归一化键强度 $f\asymp_\rho\rho^{c_k}/m_k$，接入矩阵范数 $d_A=O_\rho(\rho^{a_k}/m_k)$。分别用前文的分块逆估计，去掉每个二聚体的接入键所造成的 $t$ 倍预解式误差至多为

$$
d_A^2/(ft)+2d_A/f+(d_A/f)^2=O_\rho(\rho^{k-1}),
$$

因为 $2a_k-c_k-(c_{k+1}-(k+1))=k-1$ 且 $m_{k+1}/m_k$ 有界。界内二聚体数一致有界，逐次拆开时每个其余块仍为自伴矩阵。延拓各列支撑不交且只延伸到相邻段内。只有 $p,p+1$ 两个种子列可能跨过物理切口。因此拆开后，所有跨切口实预解式贡献都来自上述保留分量，包括切在已删除接入键时两个分量的延拓尾部。记相应的实际归一化延拓列为 $W_k$，这些分量的归一化跃迁矩阵为 $J_k$。实际链的跨切口复预解式秩至多一，实部秩至多二，而 $QW_k\operatorname{Re}(J_k-it)^{-1}W_k^*Q^\perp$ 秩至多七。故积分中的迹范数误差为 $O_\rho((k+1)\rho^{k-1})$，这里 $\log(t_k/t_{k+1})=O_\rho(k+1)$。

在全部物理站点和各级种子上使用同一规范 $(-1)^{\lfloor x/2\rfloor}$。零能延拓系数变为非负。以 $x$ 开始的奇长段的原有效键符号为 $(-1)^{(\ell-1)/2}$，规范后为 $(-1)^x$。故粗网格各分量中的键符号交替，从首站点的物理奇偶性确定。对 $C$ 二聚体按 $\rho^{c_k}/m_k$ 缩放，对其他分量按 $\rho^{b_k}/m_k$ 缩放，归一化跃迁的模分别趋于 $1$ 和 $(t_A,t_B)=(\rho,1)$，误差为 $O_\rho(\rho^{4k+2})$。去掉首键公因子符号后，$C,B,BAB,BAAB$ 路径的偶槽行、奇槽列的极限跃迁块分别为

$$
[1],\quad [1],\quad
\begin{pmatrix}1&0\\-\rho&1\end{pmatrix},\quad
\begin{pmatrix}1&0\\-\rho&\rho\\0&-1\end{pmatrix}.
$$

这些块 $F$ 均满列秩。符号矩阵的相应块为 $F(F^*F)^{-1/2}$，另一块取伴随，对角块为零，核上的符号为零。实际缩放块的非零奇异值有统一正下界，故符号块的误差也为 $O_\rho(\rho^{4k+2})$（在固定正谱区间上用逆平方根的预解式积分）。将首键符号乘回并作各分量直和，所得极限符号记为 $U_k$。零模的实预解式为零。每个非零能量模介于常数倍的 $\rho^{b_k}/m_k$ 与 $\rho^{c_k}/m_k$ 之间，因而将频带积分延拓到全正轴的迹范数代价至多

$$
O_\rho\!\left(t_{k+1}m_k/\rho^{b_k}+\rho^{c_k}/(m_kt_k)\right)
=O_\rho(\rho^{k+4}+\rho^k)
$$

采用 $k_0\le k\le K-2$ 的频带。在 $t_{k_0}$ 之上，秩二与 $2/t^2$ 的算子范数界给出统一有限代价。在 $t_{K-1}$ 以下，取 $J=\lfloor(K-1)\log\Lambda\rfloor$，附录 O.2.6 的临界系数为 $a_\rho=2\log(1/\rho)/(\log\Lambda)^2$。有 $t_{K-1}\le\rho^{2(K-1)^2}\le T_J=e^{-a_\rho J^2}$。在全实际链（$2n=O(\Lambda^K)$）上，绝对反正切谱乘子 $(2/\pi)\arctan(t_{K-1}/|\lambda|)$ 不超过 $T_J/\sqrt{\lambda^2+T_J^2}$，其迹由 O.2.6 控制为 $O_\rho(1+2ne^{-J})=O_\rho(1)$。此处使用临界二次系数 $a_\rho$，而 $t_{K-1}$ 的指数为 $2(K-1)^2+3(K-1)$，且分母 $m_{K-1}\ge1$。综合上述可求和的估计，得到

$$
Z=Q\operatorname{sgn}(H)Q^\perp,\qquad
Y=\sum_{k=k_0}^{K-2} QW_k U_k W_k^*Q^\perp,
\qquad \|Z-Y\|_1=O_\rho(1).
$$

此处使用同一规范下的物理矩阵，$\operatorname{sgn}(H)=(2/\pi)\int_0^\infty\operatorname{Re}(H-it)^{-1}dt$。估计对每个实际中点及所接外段一致，$Y$ 的秩至多 $7K$。[@rem-ch39-p2e-tribonacci-log-interval-entropy] [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]

**混合矩与局部延拓。** 写 $L=[QW_k]_k,\ R_0=[Q^\perp W_k]_k$，$A=L^*L,\ B=R_0^*R_0,\ U=\bigoplus_k U_k$。由极分解及迹的循环性，对每个整数 $m\ge1$ 有

$$
\operatorname{Tr}[(Y^*Y)^m]=\operatorname{Tr}[(UAUB)^m].
$$

这保留了跨层混合项。对 $k\le l$，记 $H_{kl}=W_k^*W_l$、$D_k=W_k^*QW_k$，后者为对角矩阵。全网格延拓嵌套，且同层延拓支撑互不相交，故 $A_{kl}=D_kH_{kl}$、$B_{kl}=(1-D_k)H_{kl}$；反向块取伴随。跨层重叠的计算必须使用全细网格的种子，而后取所选站点子矩阵。奇长段内每个细种子只属一个粗种子，段交界种子属自身。沿父子链，每个重叠元是原系数的单一路径乘积乘以首末原平方范数之比的平方根。原系数绝对值至多一，所以 $| (H_{kl})_{uv}|\le C_\rho q^{l-k}$。两 Gram 的块行和一致有界，记算子范数的一致上界为 $C$（以下常数可依赖 $\rho$）。把距离 $|k-l|>d$ 的块置零，算子范数误差为 $O_\rho(q^d)$。逐因子展开乘积差，用总维度 $\le7K$ 及各因子有界的算子范数，得到归一化 $m$ 次矩的误差 $O_{\rho,m}(q^d)$。截断矩阵只用于多项式迹计算。

在细层 $j$，$R$ 像从任一端读出的第一对键为 $AB$，下一对为 $AC$。零能比值使原延拓系数在相对于粗种子的细槽 $0,\pm2$ 上为 $1,\rho,\rho$，其他非零项至多 $\rho^{2j+3}$，至多十项。前文的质量递推给出

$$
g_{j+1}(U,V)=g_j(A,A)+2\rho^2g_j(A,B)+r_j(U,V),
\quad 0\le r_j\le 10\rho^{4j+6}M_j.
$$

由此及质量差界，对任意内点类型有 $g_{j+1}(U,V)/g_j(U',V')=\gamma+O_\rho(\rho^{4j+2})$。归一化相邻层重叠因此趋于细槽 $-2,0,2$ 上的 $\alpha,q,\alpha$，其余槽系数趋于零。所有这些槽在同层最多属于一列。对固定距离的全网格重叠，逐次相乘即得极限系数。为近似 $D_k$，下行 $h$ 层，用细层种子是否在物理左侧代替其整列的左质量。精确同层左质量矩阵对角化，该替代仅改动跨细切口的两个端点列，其对任一选定粗列的平方系数至多 $C_\rho q^{2h}$，由单一路径及首末质量比得到。因此 $D_k$ 的截断误差为 $O_\rho(q^{2h})$。切口恰在种子后的键也采用相同规则，种子在左侧当且仅当其物理坐标不超过 $b$。

**有限柱函数的定义。** 固定 $m,d,h,r\ge1$。以被求迹的中心层标为 $0$，令 $a=2md$，上方祖先层 $T=a+r$，下方截断层 $F=-a-h$。给定从 $T$ 层到 $F$ 层的有下标子块地址（每步选 $R(X)$ 的一个键，记其下标 $i$ 和类型 $X'$），从祖先类型 $X$ 展开各层网格 $R^{T-j}(X)$，$F\le j\le T$。层 $j$ 的切口键 $o_j$ 由地址前 $T-j$ 步确定，其下标是逐步将每次选中子块前所有同层块的长度（用 $\ell_{T-j-t}$ 计算第 $t$ 步）相加。端点站点数总比键数多一。若 $o_a<20$ 或 $o_a\ge\ell_r(X)-20$，设本柱函数值为零，并记坏边界指标 $I=1$，其余 $I=0$。这一保护距离在最高使用层 $a$ 留下两侧二十个粗段，所有较细使用层两侧也至少各有二十个段，足以包含上述二聚体界、所选站点及其相邻段。选定列继续下行时始终支撑于自身的相邻段，因此其全部所需后代均在祖先内部。固定窗口内的实测系数都使用内点质量。

在所有使用层 $-a\le j\le a$，按前述规则删除 $C$ 的接入键并保留分量。由其相对祖先首站点的下标 $x$ 和祖先首站点的物理奇偶性 $e$，给键乘以 $(-1)^{e+x}$，因为每个粗段物理长度皆为奇数。$U_j$ 用上面的极限符号矩阵。在相邻层之间构造全网格矩阵 $S_j$（细层 $j$ 行、粗层 $j+1$ 列），先将每个粗种子嵌到细网格，再写入偏移 $-2,0,2$ 的系数 $\alpha,q,\alpha$，其余为零，超出祖先网格的槽忽略。保护距离保证被使用的列及其下行支撑不受这个端点处理影响。置 $P_F(x)=1_{\{x\le o_F\}}$，逐级计算

$$
P_{j+1}(v)=\sum_x |S_j(x,v)|^2 P_j(x),\qquad
H^{\rm loc}_{jl}=S_jS_{j+1}\cdots S_{l-1}\quad(j<l),
$$

同层用恒等矩阵。取保留列对应的行列子矩阵，令 $A^{\rm loc}_{jl}=\operatorname{diag}(P_j)H^{\rm loc}_{jl}$、$B^{\rm loc}_{jl}=\operatorname{diag}(1-P_j)H^{\rm loc}_{jl}$（先在全网格计算，再限制），下三角取伴随，距离超过 $d$ 置零。定义零层得分

$$
f_{m,d,h,r}=\operatorname{tr}\big[((U A^{\rm loc} U B^{\rm loc})^m)_{00}\big].
$$

对坏边界使用上面指定的零值。有限多项式的任一闭合乘积有 $2m$ 个 Gram 因子，因此截断后的零层迹所访层均在 $[-a,a]$。各极限网格系数绝对值至多 $q$，且单一路径重叠给出 $q^{|j-l|}$ 的界。各截断 Gram 的块行和由几何级数控制，故 $|f_{m,d,h,r}|$ 和实际截断乘积的每个中心块迹都 $\le C_{\rho,m}$，与 $d,h,r$ 无关。

将此定义放在实际模型第 $k$ 层中心。固定 $m,d,h,r$，省去无法提供完整窗口或过低的端层，有限端层的归一化代价为 $o(1)$。更具体地，对窗口内最小使用层 $k-a-h\to\infty$，固定有限产品的相邻层系数一致趋于上述极限；其余底端层可先舍去固定数目，再取该数目充分大，故平均系数误差为 $o(1)$。在好边界上，由 $D_k$ 截断误差及有界行和逐项比较，中心得分差为 $O_{\rho,m,d}(q^{2h})+o(1)$（固定窗口的 $o(1)$ 平均）。坏边界上使用一致得分界乘 $I$。所以若 $\mathcal F_K,\mathcal I_K$ 分别记全部完整窗口的柱函数和坏边界指标之和除以 $K$，则一致地有

$$
\left|K^{-1}\operatorname{Tr}[(Y^*Y)^m]-\mathcal F_K\right|
\le C_{\rho,m}q^d+C_{\rho,m,d}q^{2h}+C_{\rho,m}\mathcal I_K+o(1).
$$

**物理地址律与平稳期望。** 令 $J_R$ 为子块计数矩阵，

$$
J_R=\begin{pmatrix}7&4&2\\6&3&2\\4&2&1\end{pmatrix},
\quad w=(1,\beta-1,\beta^{-1})^{\mathsf T},\quad v=(1,\beta^{-1},\beta^{-2}).
$$

由 $\beta^3=\beta^2+\beta+1$ 直接得到 $J_Rw=\Lambda w$、$vJ_R=\Lambda v$。每个有下标的子块 $X'$ 从父块 $X$ 被选中的概率为 $w_{X'}/(\Lambda w_X)$。父块状态含其首站点物理奇偶性 $e$，子块状态为 $(X',e+i\bmod 2)$。三个像均以 $ABAC$ 开头，连续两步下标 $(0,0),(1,0),(1,1),(0,1),(1,3),(0,3)$ 从任意 $(X,e)$ 分别到达 $(A,e),(A,1-e),(B,e),(B,1-e),(C,e),(C,1-e)$，故六状态转移矩阵的平方严格正。其唯一平稳律为 $\pi(X,e)=v_X w_X/(2vw)$，直接求和即可检验平衡式。柱函数的期望按该首状态律及随后逐步有下标概率有限求和，记为 $\mathbb E_\pi$。这保留了不同层之间的物理奇偶性关联。整体改变祖先奇偶性使所有符号块同时反号，闭合矩仍相同。

长度为 $K$ 的完整地址终止于 $Y'$ 时，从固定根状态出发的概率为 $w_{Y'}/(\Lambda^K w_X)$，而均匀物理键的概率为 $1/\ell_K(X)$。由 $w\le\boldsymbol 1\le\beta w$ 及 $J_R^K w=\Lambda^K w$，两路径律的密度比（物理对上述 Markov 律）在 $[\beta^{-1},\beta]$ 内。这一步比较整个路径事件，并不要求底层物理类型服从平稳律。

**固定窗口的指数集中。** 令 $P$ 为六状态转移矩阵。因 $P^2$ 各行有共同的正质量，存在 $\theta<1$ 使 $\operatorname{osc}(P^j g)\le\theta^{\lfloor j/2\rfloor}\operatorname{osc}(g)$，其中 $\operatorname{osc}$ 表示最大值与最小值之差。设 $f$ 读取一个初状态和随后 $u$ 个有下标的子块选择，$|f|\le B$。令 $T_K$ 为一条深度 $K$ 的路径上所有完整窗口的得分之和。记 $g$ 为给定窗首状态时 $f$ 的条件期望。第 $j$ 步后开窗的得分期望为 $P^jg$ 在根状态的值。对 $j$ 求和并计入末端漏掉的 $u-1$ 项，得 $|\mathbb E T_K-K\mathbb E_\pi f|\le (u-1)B+4B/(1-\theta)$，对根状态一致。

依次揭示有下标的选择，取 $T_K$ 的逐步条件期望。在同一已知前缀后比较下一条边的两种取值。至多 $u$ 个窗口含这条边，各自条件期望之差至多 $2B$。从新状态再走 $j$ 步才开始的窗口，条件期望之差至多 $2B\theta^{\lfloor j/2\rfloor}$。更早结束的窗口已固定。因此每个鞅增量的绝对值至多 $2Bu+4B/(1-\theta)$。由 Azuma–Hoeffding 不等式，对于任意固定 $t>0$，$|T_K/K-\mathbb E_\pi f|>t$ 的概率至多 $C e^{-\kappa K}$，其中 $\kappa>0$ 可依赖窗口、函数及容差。额外省去固定个数的端层只使平均改变 $O(1/K)$。坏边界指标同样适用，且给定祖先类型，坏边界至多含四十条深度 $r$ 的地址，每条概率至多 $\beta\Lambda^{-r}$，所以 $\mathbb E_\pi I\le40\beta\Lambda^{-r}$。

有界密度比把这个概率界传到每个完整 $K$ 级块的均匀物理键。对任意起点 $s$，半链长 $M\le n<2M$ 的中点形成连续 $M$ 条键。将与之相交的块按全长计入，总长至多 $M+2\max_X\ell_K(X)\le2M$。故对固定的柱函数和坏边界指标，以及各自固定的正容差，例外数至多 $CM e^{-\kappa K}$，对 $s$ 一致。实际熵始终使用该半链长自身的两端。

**逐次取极限。** 对固定 $m,d,h,r$ 令 $M\to\infty$，上一不等式及地址律表明，归一化矩在一致密度意义下距常数 $\mu_{m,d,h,r}=\mathbb E_\pi f_{m,d,h,r}$ 至多误差

$$
C_{\rho,m}q^d+C_{\rho,m,d}q^{2h}+40\beta C_{\rho,m}\Lambda^{-r}
$$

即对任何额外正容差，超过此误差加容差的例外比例趋于零。两种有限窗口的平稳期望可与同一实际归一化矩比较。两个好事件最终有交集（取 $s=0$ 即可），故期望之差至多两组误差之和。固定 $d$ 时，用同一实际截断矩比较，误差中没有第一项 $C_{\rho,m}q^d$。因此 $h,r\to\infty$ 的联合极限 $\mu_{m,d}$ 存在。再与未截断的矩比较，得到 $|\mu_{m,d}-\mu_{m,d'}|\le C_{\rho,m}(q^d+q^{d'})$。这就定义了唯一的 $\mu_m=\lim_{d\to\infty}\mu_{m,d}$，所有使三项误差趋零的窗口选择都给出同一极限。给定任意矩容差，先选有限的 $d$、再选 $h,r$，最后令 $M\to\infty$，即得到 $K^{-1}\operatorname{Tr}[(Y^*Y)^m]$ 对 $\mu_m$ 的一致密度收敛。

令 $h_{\rm bin}$ 为自然对数的二元熵函数，取前文的 $\varphi(z)=h_{\rm bin}((1+\sqrt{1-z^2})/2)$（$0\le z\le1$），在 $z>1$ 处作常值延拓。实际链可逆且 $P_-=(1-\operatorname{sgn}H)/2$，所以占据投影跨块为 $-Z/2$，压缩占据矩阵 $C_Q=QP_-Q$ 满足 $C_Q(1-C_Q)=ZZ^*/4$。故 $E_s(n)=\sum_i\varphi(\sigma_i(Z))$，$\varphi$ 的 1-Lipschitz 性和奇异值迹范数不等式给出与 $\sum_i\varphi(\sigma_i(Y))$ 的差为 $O_\rho(1)$。这里矩的谱变量是**符号跨块**的平方奇异值。若改用占据跨块，则 $m$ 次矩需乘 $4^{-m}$。

由质量递推可取 $B_\rho=\exp[10\rho^6/(\gamma(1-\rho^4))]$，这是 $\prod_{j\ge0}(1+10\rho^{4j+6}/\gamma)$ 的上界。每个重叠元至多 $\sqrt{B_\rho}q^{|k-l|}$，故由块行和界，$Y^*Y$ 的谱包含于 $[0,B_*]$，其中 $B_*=[7\sqrt{B_\rho}(1+q)/(1-q)]^2$。取零常数项的多项式 $P_\nu(y)=\sum_{m\ge1}p_{\nu m}y^m$ 在 $[0,B_*]$ 上一致逼近 $y\mapsto\varphi(\sqrt y)$，误差 $\delta_\nu\to0$。这样的多项式可由普通一致逼近后减去零点值获得。由于 $\operatorname{rank}Y\le7K$，归一化迹误差至多 $7\delta_\nu$，零特征值无贡献。因此 $\sum_m p_{\nu m}\mu_m$ 为 Cauchy 序列（比较同一实际模型的两个多项式迹并取密度极限），其极限与逼近多项式的选择无关。所求系数为

$$
c(\rho)=\frac1{\log\Lambda}\lim_{\nu\to\infty}\sum_{m\ge1}p_{\nu m}\mu_m.
$$

固定 $\rho,\varepsilon$ 后，先使多项式的归一化迹误差与系数逼近误差分别小于 $\varepsilon\log\Lambda/8$。对其有限个非零系数 $p_{\nu m}$，依次选 $d$、$h,r$ 和正的得分与指标容差，使归一化矩的全部误差乘以 $|p_{\nu m}|$ 后求和小于 $\varepsilon\log\Lambda/4$。这可由上面的确定性比较和柱均值的逐次极限做到。窗口从此固定，比较中的一致 $o(1)$、物理到模型的 $O_\rho(1)/K$ 以及用 $\log n=K\log\Lambda+O(1)$ 换分母的误差均可在充分大的 $M$ 吸收。对这些有限个得分和指标的例外集取并集，取相应 $\kappa$ 的最小值。由 $K=\log_\Lambda M+O(1)$，可取 $\eta=\min\{1/2,\kappa/\log\Lambda\}$。这证明首个计数界。前文的典型对数下界给出 $c(\rho)>0$。将第二个计数按 $[2^j,2^{j+1})$ 分窗，末窗计全长。因 $\eta<1$，几何和给出 $O_{\rho,\varepsilon}(x^{1-\eta})$。分别限制奇、偶半链长仍有同一计数上界。在固定起点，对足够晚的窗取逐次减小的容差，可得到自然密度一的半链长集合，其上归一化熵趋于 $c(\rho)$。

**每个长度窗中的偏低见证。** 同取上述 $K$。中点键区间 $[s+M-1,s+2M-2]$ 已越过长小于 $3\Lambda^K$ 的初始前缀。略过左端可能截断的块，接下来的两个完整块中必有一个 $R^K(A)$，因为 $W$ 中每个非 $A$ 字母后紧接 $A$。三个块的总长小于 $6\Lambda^K<M$。在此 $A$ 块中每层任选子块 $4$ 或 $8$，得到 $2^K$ 条不同的中点键。每个中点两侧各有 $n-1\ge M-1$ 条物理键，容纳整个长小于 $2\Lambda^K$ 的块；又有 $2n=O(\Lambda^K)$。故有界中点证明的逐层切断与全链低频迹估计对这些地址给出同一上界 $E_s(n)\le C_\rho$。当 $0<\varepsilon<c(\rho)$ 且 $M$ 充分大时，每一条都满足 $E_s(n)/\log n<c(\rho)-\varepsilon$。由于 $2^K\asymp M^{\log 2/\log\Lambda}$，得到所述下界。[@rem-ch39-p2e-tribonacci-bounded-midpoints]

在典型系数与两个极值之间，逐窗例外计数的对数指数有受约束的熵率变分表达。从整数窗 $[M,2M)$ 均匀抽取半链长时，围绕 $c(\rho)\log n$ 的波动以 $\sqrt{\log n}$ 为尺度，具有正方差的高斯极限，且对链起点一致。 [@rem-ch39-p2e-tribonacci-midpoint-clt] [附录 O.2.7.1](ch39-s05-s08-s07-s01-midpoint-coefficient.md) 给出典型系数的标量积分和几何截断误差界。有限初等表达式仍有待确定。 [@rem-ch39-p2e-tribonacci-midpoint-tail-exponents]
:::

::: {.remark #rem-ch39-p2e-weak-modulation-midpoint-edge title="趋近均匀链时的中点熵一致锐下界"}
**手工推导。** 取 $2n$ 个格点的实际半填充开放链，在位项为零，最近邻跃迁幅值位于 $[\rho^2,1]$。对角规范变换可使所有跃迁为正。记前 $n$ 个格点的 Rényi 熵为 $E_\alpha(n)$，以自然对数计，$\alpha=1$ 对应 von Neumann 熵。让 $n\to\infty$、$\rho\uparrow1$，两者的相对速度任意。置 $L=\min(n,(1-\rho)^{-1})$。对全部跃迁词一致有

$$
 \liminf\frac{E_\alpha(n)}{\log L}\ \ge\ \frac{1+1/\alpha}{12}\qquad (0<\alpha\le\infty),
$$

其中 $1/\infty=0$。若 $n(1-\rho)=o(\log n)$，则对每个固定阶数，上式的比值趋于右端的系数，对所有键词一致。例如 $1-\rho=(\log\log n)/n$ 时，本节的每个 Tribonacci 起点都达到该系数。对实际 Tribonacci 链，令 $\eta=-\log\rho$，只要 $\eta\log^2 n\to0$，就有 $E_\alpha(n)/\log n\to(1+1/\alpha)/12$。先取长链极限时，其最低中点熵至少以 $\eta^{-1/2}$ 的量级发散。扣除有界的奇偶项保留这些渐近结论。

**物理切口中的均匀链子块。** 记均匀链为 $H_0$，给定链为 $H$，取 $N=2n+1$、$\epsilon=2(1-\rho^2)$。由行和界 $\|H-H_0\|\le\epsilon$。写 $S=\operatorname{sgn}H$、$S_0=\operatorname{sgn}H_0$。小 $\epsilon>0$ 时每个坐标向量都满足

$$
 \|(S-S_0)e_i\|\le C(N^{-1/2}+\sqrt\epsilon).
$$

均匀链的本征值为 $2\cos(\pi k/N)$，每个坐标上的权重至多为 $2/N$，相应能量绝对值至少为 $4|k-N/2|/N$。故 $R_0(t)=(H_0-it)^{-1}$ 满足

$$
 t^2\|R_0(t)e_i\|^2\le \frac4N\sum_{a=0}^{n-1}
 \frac{t^2}{t^2+[4(a+1/2)/N]^2}\le C(N^{-1}+t).
$$

末项由递减函数的积分比较给出。在 $S=(2/\pi)\int_0^\infty\operatorname{Re}(H-it)^{-1}\,dt$ 中，$\epsilon$ 以下的谱乘子绝对值至多为 $\epsilon/\sqrt{\lambda^2+\epsilon^2}$，因为 $(2/\pi)\arcsin x\le x$。由 $t=\epsilon$ 处的预解式恒等式，扰动链的预解式列范数至多为均匀链的两倍。在 $\epsilon$ 以上，预解式的列差至多为 $(\epsilon/t)\|R_0(t)e_i\|$，共轭预解式同样成立。在 $[\epsilon,1]$ 对上式积分，在 $[1,\infty)$ 用 $\|R_0(t)\|\le1/t$，便得列估计。

在切口两侧各保留 $r=2\lfloor\min(n,\epsilon^{-1})/4\rfloor$ 个格点。因 $r/N+r\epsilon=O(1)$，该矩形内的符号矩阵之差的 Hilbert–Schmidt 范数为 $O(1)$。令 $p,q=0,\ldots,r-1$ 分别为行、列距本侧端点格点的距离，于是 $i=n-p$、$j=n+1+q$。对均匀链的正弦本征向量求和得

$$
 (S_0)_{ij}=\frac1N\left[
 \frac{\sin(\pi(i-j)/2)}{\sin(\pi(i-j)/(2N))}
 -
 \frac{\sin(\pi(i+j)/2)}{\sin(\pi(i+j)/(2N))}\right].
$$

即使取完整 $n$ 行 $n$ 列，它与 $2\sin(\pi(i-j)/2)/(\pi(i-j))$ 的逐项差也为 $O(1/N)$。这是因为 $\csc z-1/z$ 在 $|z|\le\pi/2$ 内有界，且 $|\sin(\pi(i+j)/(2N))|\ge1/2$。用后一核替换实际矩形的 Hilbert–Schmidt 代价因此为 $O(1)$。对角符号变换后，其两个非零奇偶块为

$$
 \left[\frac1{\pi(a+b+\nu)}\right]_{0\le a,b<m},\qquad
 \nu=\tfrac12,\ \tfrac32,\qquad m=r/2 .
$$

**跨切口奇异值的矩。** 在 $[1,m+1]$ 的单位区间上将任一块嵌入成分段常值核。它在格 $(a,b)$ 内与积分核 $1/[\pi(x+y)]$ 的差至多为 $C/(1+a+b)^2$，故两者的 Hilbert–Schmidt 距离有界。置 $x=e^s$ 并对 $L^2$ 范数作酉归一化，此积分算子变为卷积核 $k(t)=1/[2\pi\cosh(t/2)]$ 在 $[0,\ell]$ 上的限制，其中 $\ell=\log(m+1)$。由 $\int k=1$，算子范数至多为一，Hilbert–Schmidt 范数为 $O(\sqrt\ell)$。分段常值核也满足后一个界。实际跨切口矩形的算子范数至多为一。对于上述算子范数一致有界、Hilbert–Schmidt 距离为 $O(1)$ 的两个算子，正整数 $a$ 阶迹 $\operatorname{Tr}(X^*X)^a$ 之差为 $O_a(\sqrt\ell)$。事实上 $\|X^*X-Y^*Y\|_1\le(\|X\|_2+\|Y\|_2)\|X-Y\|_2$，高次幂的差逐项展开即可。

限制卷积算子的 $2a$ 次幂迹除以 $\ell$ 后趋于 $k^{*2a}(0)$。在循环积分中固定 $2a-1$ 个相对位置，再对共同平移量积分，允许的平移区间长度除以 $\ell$ 至多为一且趋于一。因 $k$ 有界且可积，核乘积可积。由 $\int_0^\infty x^{-1/2-it}/(1+x)\,dx=\pi/\cosh(\pi t)$，其傅里叶变换为 $\widehat k(t)=\operatorname{sech}(\pi t)$。于是对于满足 $P(0)=0$ 的任意多项式，两个奇偶块给出

$$
 \lim \frac{\operatorname{Tr}P(Z_r^*Z_r)}{\log L}
 =\frac1\pi\int_{\mathbb R}P(\operatorname{sech}^2(\pi t))\,dt ,
$$

其中 $Z_r$ 为实际跨切口矩形，且 $\ell=\log L+O(1)$。

每个跨切口奇异值 $z$ 的熵贡献为 $\varphi_\alpha(z)=h_\alpha((1-\sqrt{1-z^2})/2)$，其中 $h_\alpha(p)=\log(p^\alpha+(1-p)^\alpha)/(1-\alpha)$，在一阶与无穷阶取连续极限。对角化约化 Slater 关联矩阵即得此式，因为完整跨切口符号块 $Z$ 满足 $C(I-C)=ZZ^*/4$。压缩 $Z$ 使每个奇异值不增，且 $\varphi_\alpha$ 单调递增。将 $\varphi_\alpha(\sqrt x)/x$ 截在高度 $B$ 并连续延拓至零，用多项式从下方一致逼近，再乘以 $x$。应用矩极限，先令逼近误差趋零，再令 $B\to\infty$，所得下界系数为

$$
 \frac1\pi\int_{\mathbb R}\varphi_\alpha(\operatorname{sech}(\pi t))\,dt
 =\frac1{\pi^2}\int_0^\infty h_\alpha\bigl((1+e^v)^{-1}\bigr)\,dv
 =\frac{1+1/\alpha}{12}.
$$

对 $\alpha\ne1,\infty$，末项被积函数为 $[\log(1+e^{-\alpha v})-\alpha\log(1+e^{-v})]/(1-\alpha)$，而交错级数给出 $\int_0^\infty\log(1+e^{-v})\,dv=\pi^2/12$。当 $\alpha=1$ 时，被积函数为 $\log(1+e^{-v})+v/(1+e^v)$，两项各自的积分都是 $\pi^2/12$。当 $\alpha=\infty$ 时只剩第一项。

**何时整个切口具有均匀链的系数。** 设 $n(1-\rho)=o(\log n)$。由逐列估计，完整跨切口块 $Z$ 与均匀链对应块的 Hilbert–Schmidt 距离为 $O(\sqrt{1+n\epsilon})=o(\sqrt{\log n})$。若 $n$ 为奇数，去掉一行一列的代价在此范数下为 $O(1)$，因为原块是压缩算子，范数至多为一。均匀链完整切口的两块奇偶核仍有 $\ell=\log n+O(1)$，Hilbert–Schmidt 范数为 $O(\sqrt{\log n})$。代入上文的迹范数不等式，实际链的完整切口便有同一多项式矩极限，分母取 $\log n$。

低阶 Rényi 熵对小奇异值尤其敏感。对每个 $p>0$，完整切口都满足

$$
 \sum_i s_i(Z)^p\le C_p\bigl(1+\log n+n\log(1/\rho)\bigr).
$$

将站点按奇偶排列。$H$ 的非对角块为双对角矩阵，其逆阵元素是至多 $n-1$ 个副对角跃迁之积除以至多 $n$ 个主对角跃迁之积，故绝对值至多为 $\rho^{-2n}$。取 $g=\rho^{2n}/n$，所有能量的绝对值均在 $[g,2]$ 内。

在符号矩阵的积分中，将标量被积函数 $\lambda/(\lambda^2+t^2)$ 分段逼近。第一段取 $[0,g]$，从 $g$ 起逐次取二倍区间 $[a,2a]$，直至端点 $T\in[4,8)$，最后一段取 $[T,\infty)$。在每个有限区间内，以 $t^2$ 取值区间的中点为 $b$，绕分母 $\lambda^2+b$ 作几何级数展开并保留 $k$ 项。误差除以原函数绝对值至多为 $(3/5)^k$，因为 $|t^2-b|/(\lambda^2+b)\le3/5$，首段也由 $|\lambda|\ge g$ 满足此界。末段按 $\lambda^2/t^2\le1/4$ 展开。标量被积函数始终同号，分段积分后由谱定理得到符号矩阵的算子误差至多为 $(3/5)^k$。

积分后，每个有限区间贡献一个 $H$ 的有理函数，两个极点 $\pm i\sqrt b$ 的阶数均至多为 $k$。对任一极点 $z$，预解式 $R=(H-z)^{-1}$ 的跨切口块秩至多为一，这可沿唯一的连接键作 Schur 求逆得到。记左半链投影为 $Q$。逐次乘开可见，所有 $QR^j(1-Q)$（$1\le j\le k$）的像都包含在 $(QRQ)^h\operatorname{ran}(QR(1-Q))$（$0\le h<k$）张成的空间内。故部分分式展开给出每段至多 $2k$ 的跨切口秩。末段给出关于三对角矩阵 $H$ 的至多 $2k-1$ 次多项式，由带宽可知跨切口秩至多为 $2k$。区间数为 $D=O(1+\log(1/g))$，于是第 $2kD$ 项以后的奇异值至多为 $(3/5)^k$。每 $2D$ 项分一组求和即得上界。

给定的增长条件使该和为 $O_p(\log n)$。取 $0<p<\min(2,2\alpha)$，则零点附近 $\varphi_\alpha(z)=o(z^p)$，一阶熵的对数因子也满足此式。对任意 $\eta>0$，上文截断比值的逼近给出多项式 $P(0)=0$，使 $[0,1]$ 上 $|\varphi_\alpha(z)-P(z^2)|\le\eta z^p$。事实上，增大截断高度可使截断只影响小 $z$，而对截断比值的一致逼近误差还要乘以 $z^2$。迹误差因此为 $O_p(\eta\log n)$，积分一边的 $\operatorname{sech}^p(\pi t)$ 也可积。令 $\eta$ 趋零，所述系数便对这个范围的所有键词成立，包括 Tribonacci 链的每个起点。此时 $\log L/\log n\to1$。[跨切口奇异值与中点熵](ch39-s05-s08-s07-s02-midpoint-clt.md)

**Tribonacci 链在多长的范围内保持均匀链的系数。** 写 $\eta=-\log\rho$。在任意 $m$ 个键的区间内，令首个站点的 $d_1=1$，按跃迁 $t_i$ 递推 $d_{i+1}=t_i/d_i$。每个 $\log d_i$ 都是该区间某个前缀的交错电荷乘以 $\eta$，至多差一个符号。由已经冻结的区间界，在每个起点都有 $|\log d_i|\le C\eta\log^2(m+2)$。[@thm-ch39-p2e-tribonacci-uniform-log-squared]

对完整链取 $D=\operatorname{diag}(d_i)$，即有 $H=D H_0 D$。设 $\delta=C\eta\log^2(2n+2)\to0$，则 $\|D^{\pm1}-I\|=O(\delta)$，而 $H^{-1}=D^{-1}H_0^{-1}D^{-1}$ 给出至少 $c/n$ 的零能隙。对上文的有理逼近取 $g=c/n$，便有 $\sum_i s_i(Z)^p=O_p(\log n)$，对每个 $p>0$ 成立。此时两个完整跨切口块的迹范数距离为 $O(1+\delta\log n)$。事实上，

$$
 (H-it)^{-1}=D^{-1}(H_0-itD^{-2})^{-1}D^{-1}.
$$

在 $1/n\le t\le1$ 上，由虚部得中间逆阵的范数至多为 $\|D\|^2/t$。预解式恒等式连同外侧两个因子，将它所给的实际预解式与均匀链预解式之差控制在 $O(\delta/t)$。两个实部跨块的秩各至多为二。低于 $1/n$ 时，能隙给出 $O(n)$ 的预解式范数界；高于一时，两个实部的范数均至多为 $2/t^2$。积分即得迹范数估计。两个压缩算子的矩之差逐项相消，误差为 $o(\log n)$。再用上文的熵逼近，便知只要 $\eta\log^2 n\to0$，就有 $E_\alpha(n)/\log n\to(1+1/\alpha)/12$，对起点一致。

即使链任意长，只在中点附近使用同一区间界，也能得到绝对常数 $c,C'>0$，使小 $\eta$ 时

$$
 E_\alpha(n)\ \ge\ c\min\{\log n,\eta^{-1/2}\}-C' \qquad(0<\alpha\le\infty).
$$

取奇数间距 $l\ge3$，使 $l\le n/3$ 且 $C\eta\log^2(3l+2)\le1$。对每一对相距 $l$ 且 $x\le n<y$ 的站点，取区间 $[x-l,y+l]$。区间内 $e^{-1}\le d_i\le e$。作上述对角变换后，内部跃迁为一，在 $1/l\le t\le2/l$ 上，对角虚部的大小 $\tau_i=t/d_i^2$ 介于 $e^{-2}/l$ 与 $2e^2/l$ 之间。在区间外将 $D$ 延拓为恒等矩阵。由虚频预解式的正行列式递推，消去任一侧的外部站点会给边界的 $\tau_i$ 加上非负项。

从任一端朝 $x$ 或 $y$ 消去 $l$ 个缓冲站点后，任意非负边界项都落在与 $l$ 无关的有界区间内。对单位键递推为 $v\mapsto1/(\tau_i+v)$，由矩阵 $\left(\begin{smallmatrix}0&1\\1&\tau_i\end{smallmatrix}\right)$ 表示。$l$ 个矩阵的乘积范数至多为 $(1+2e^2/l)^l$。两两相乘后，每个矩阵的对角元至少为一，非对角元至少为 $e^{-2}/l$。因此 $\lfloor l/2\rfloor$ 对的乘积逐项均有正的绝对下界。余下的单个因子将行或列互换，再加上另一行或列的非负倍数，保留此下界。于是对任何非负输入，输出两坐标的比值都有界。

此时区间 $[x,y]$ 两端的附加项有界。它在虚频处的正行列式有一个与 $l$ 无关的上界，因为内部递推矩阵 $\left(\begin{smallmatrix}\tau_i&1\\1&0\end{smallmatrix}\right)$ 的乘积范数至多为 $(1+2e^2/l)^{l+1}$，两个端点因子也有界。两端之间的余子式绝对值为一，这是因为内部各键为一。乘回 $d_x^{-1}d_y^{-1}$，即得所取频段上 $|\operatorname{Re}(H-it)^{-1}_{xy}|\ge c_0>0$。奇数间距使该元为实数，且由上文的余子式公式，它在所有正频率处同号。积分给出 $|S_{xy}|\ge c_1/l$。间距为 $l$ 且跨过中点的站点对恰有 $l$ 个。对所有允许的奇数间距累加平方，便有 $\|Z\|_2^2\ge c_2\min(\log n,\eta^{-1/2})-C_2$。最后每个阶数都满足 $\varphi_\alpha(z)\ge\varphi_\infty(z)\ge z^2/4$。因此先取长链极限时，Tribonacci 链的宏观熵下沿除以 $\log(1/(1-\rho))$ 趋于无穷。它在更大尺度上的确切增长率仍开放。
:::
