# J.5.16 低秩的态：逼近 $5k-1$ 的速率与纯态的门槛 {#sec-klein64-low-rank}

[J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one) 第 3 节说明了 $19$ 的来历：最大本征向量本身给出纯态的平衡点 $4$，第一份里三个填充方向各添上 $5$。本页问：初态的秩至多为 $k$ 时，在最坏的门序列下要多少领先才够？记这个最好的领先常数为 $r^{(k)}_{\mathrm{best}}(c)$（定义见第 1 节）；$k=1$ 是纯态，$k=8$ 就是 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 的 $r_{\mathrm{best}}(c)$。答案。秩至多 $k$ 的态只容得下 $k-1$ 个填充方向：$1\le k\le8$ 时 $c\to1^-$ 的极限是 $\min(5k-1,19)$（第 1 节），$k=2,3$ 在固定的 $c$ 上另有计算机辅助的下界（第 2 节），对每个 $0<c<1$ 又有 $r^{(2)}_{\mathrm{best}}(c)\le9-(1-c)$、$r^{(3)}_{\mathrm{best}}(c)\le14-5(1-c)$，都小于 $5k-1$（第 4 节）。记 $\varepsilon=1-c$。$k=2,3,4$ 时逼近 $5k-1$ 的偏差是 $\varepsilon\log\tfrac1\varepsilon$ 阶：$0<\varepsilon\le2^{-10}$ 时 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ge5k-1-2k(k-1)\,\varepsilon\log_2\tfrac1\varepsilon-C_k'\,\varepsilon$（第 3 节）；$k=2,3$ 时存在 $\varepsilon_0>0$，使 $0<\varepsilon<\varepsilon_0$ 时 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\le5k-1-2k(k-1)\,\varepsilon\log_2\tfrac1\varepsilon+\hat C_k\,\varepsilon$（第 5 节），所以 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)=5k-1-2k(k-1)\,\varepsilon\log_2\tfrac1\varepsilon+O(\varepsilon)$；带显式范围的上界是 $0<\varepsilon\le2^{-12}$ 时的 $5k-1-c_k\,\varepsilon\log_2\tfrac1\varepsilon+\tilde C_k\,\varepsilon$（第 4 节）（$C_k'=4.523,\ 7.205,\ 5.290$；$\hat C_2=53$、$\hat C_3=121$；$c_2=\tfrac{16}{15}$、$\tilde C_2=\tfrac{23}2$，$c_3=\tfrac{24}5$、$\tilde C_3=40$；$k=4$ 的上界一侧来自 J.5.15 第 4 节）；$\varepsilon\to0$ 时下界的常数降到 $C_k$ 加上幅度不超过 $2k(k-1)\cdot1.574\times10^{-6}$ 的周期项，$C_k$（$4.1124\ldots$、$5.8177\ldots$、$2.1746\ldots$）就是这一族的临界比的形式渐近里的常数（第 3、6 节），上界一侧的同一常数只是猜想（第 6 节）。纯态的偏差小一阶：$0<\varepsilon\le\tfrac1{100}$ 时 $4\le r^{(1)}_{\mathrm{best}}(1-\varepsilon)\le4+88\,\varepsilon^2$；在同一范围内更一般地，若某一拍的第二大本征值不超过最大本征值的 $2\varepsilon^2$ 倍，而最大本征向量在第二份上的份额 $\gamma_2<\tfrac15-\tfrac{13}2\varepsilon^2$，第一份就对每一条门序列胜出，不需要秩的假设（第 7 节）。每一拍用同一组按份分开的八格时（只用带符号置换的门是特例），纯态的去向由两份里最大的分量谁大决定，与 $c$ 无关；纯初态 $\gamma_2<\tfrac15$ 时第一份胜出，门槛恰为 $\tfrac15$，对每个 $0<c<1$（第 7 节）。对手在三个顶点标架里逐拍任选八格时，$0<c\le\tfrac13$ 上纯态的 $\gamma_2<\tfrac15$ 仍使第一份胜出，所以那里 $r^{(1)}_{\mathrm{best}}(c)=4$（定理 S）。对每个 $0<c<1$ 与第一拍任取的按份分开的八格，$0<\gamma_2\le\tfrac15$ 的纯态走一拍之后，每个截口上两份之比都不低于初始的权重之比（定理 R）；若半拍态的截口性质对三个顶点标架沿轨道成立（只有数值支持），则对每个 $0<c<1$，$\gamma_2<\tfrac15$ 的纯态使第一份对每一条门序列胜出（命题 R，第 7 节）；两份各取各的八格时这条性质不成立（第 7 节的反例）。对手前两拍各任取一组按份分开的八格时，$0<\gamma_2\le\tfrac15$ 的纯态的权重之比两拍都不降，$\gamma_2<\tfrac15$ 时严格上升（定理 W，第 7 节；第二拍的非负性是计算机辅助的证明），第三拍起只有数值。对有些形状，换标架能把固定标架的门槛压低（有理的例子里 $c\to0$ 时从 $\tfrac47$ 降到 $\tfrac12$），$c\to0$ 时的门槛由形状决定的一个最小值 $\mathsf h$ 给出，是 $\mathsf h/(1+\mathsf h)$（命题 H，第 7 节）。

证据。第 1 节的上界、族的不变性、$\mathfrak T_k'$ 的前向不变性（恒等式另用符号计算核对）、秩二与秩三的极限与全部 $k$ 的极限，第 3 节的下界（恒等式另用符号计算核对，引理的常数用精确有理数核对；其中余项常数 $\mathfrak K_k$ 与 $\underline\mu$、$\xi_{\max}\le\hat\xi$ 的核对是计算机辅助的证明，用区间算术）、第 6 节 $\mathcal T$ 的极小点的位置，与第 4、5 节的两条上界（数值常数用区间算术与精确分数核对）、第 4 节对每个保留率的上界里的引理 L1 至 L5、阶梯判据、$\ell_*$ 的取法与三段合起来的论证，以及第 7 节纯态的下界、定理 P、P′ 与固定 $c$ 上的上界（常数用精确有理数算出，恒等式另用符号计算核对）、引理 16、17，定理 F 与推论 F（引理 17 的两条恒等式与取等的纯态另用符号计算核对，去掉逐元非负的例子是精确计算），引理 18（另用精确有理数与符号计算核对）、推论 18、定理 S（常数用精确有理数核对）、命题 H、截口的比的四条性质、引理 19、定理 R、命题 R（条件性的结论）、双重平局附近 $c<\tfrac{5\sqrt5-9}{11}$ 时的一阶违反、引理 20 与它后面的三个例子，以及定理 W 的第 1 至 3 步与等号的回溯（公式另用精确有理数与符号计算核对），是手工推导。第 7 节有理的例子里判据生效的证书、五格等幅态换标架之后的比的公式、一般的态的反例、两份各取顶点标架时截口性质的反例、定理 W 后面幂的比的例子、「只看当拍的条件不够」的 (iv)、平局的轨道附近的二阶检验在所列范围内的部分、沿平局的轨道换一拍八格时的多项式和起点、「第三拍起」里梯度搜索找到的那种历史上的值，与最大本征向量上两份之比的两个判据（二阶偏导数的式子由符号计算得到，另用高精度数值的二阶差分在十余组参数上核对）是精确计算。第 2 节是计算机辅助的证明（区间算术与向外舍入的有理数运算，两套程序），只对表中的 $c$ 成立；第 4 节在 $0.6\le c\le1-2^{-12}$ 上的区间证书与十二张点表也是计算机辅助的证明（区间算术与精确有理数，两套程序）。第 7 节定理 W 第 4 步的非负性与第 5 步用到的零点的清单也是计算机辅助的证明（精确有理数，两套独立写成的程序）；沿平局的轨道换一拍八格时的两条不等式也是（精确有理数的伯恩斯坦系数）。第 6 节这一族的临界比的上界一侧、$\varrho^{(k)}_{\mathrm{crit}}=5k-1-\varepsilon\,\mathcal T_{\min}+o(\varepsilon)$ 与 $\mathcal T(\mu_*)-\mathcal T_{\min}$ 的大小是形式渐近加数值，不是证明。只是数值（`NUM`）的是：第 2 节表里的态是否接近族内的上确界，第 4 节引理 6 取等的形状与这一族的形状上的一拍、去掉 $T_1$ 门槛时的反例搜索，第 7 节纯态的搜索（含对手换标架时临界值的对照、对手任取按份分开的八格时的搜索）、对手任取八格时第三拍起权重之比的搜索（含对初态与各拍的八格求梯度的搜索）、平局的轨道附近其余的二阶检验、沿平局的轨道换一拍八格时全部八格上的搜索、轨道与不成立的那一段相隔的倍数和纯的部分不平局时的阈值、最大本征向量上两份之比下降的例子、换一组八格时对换法取最小的检验与 $c\ge\tfrac49$ 时其余的检验，与「只看当拍的条件不够」里 (iv) 以外的各例、推论 18 里比对 $n$ 不增的观察、定理 S 的链能到的 $c$ 与这一招的范围里取最小值的态、有理的例子里判据最早生效的拍与换标架时的临界值、按份分开不可去掉的例子、引理 17 去掉支配时的例子、截口性质在 $n\ge1$ 的全部数值（三个顶点标架与固定的八格上的检验、双重平局附近其余的一阶违反的范围、一般的八格的两拍例子）、一般的态的反例的三个变体、$\mathsf R(\rho_n)$ 低于权重之比的读数与第二拍起凸折线的违反，第 8 节这一族的临界比、下界的态的轨道、一拍界的对抗检验与门槛表的轨道检验，第 3 节余项与梅林余项的直接计算，以及第 9 节里关于纯态门槛能否改进的两条。用到的前文结论是：J.5 的三个顶点标架（与结论 4 第 3 条的证明里它们两两无偏）、「随动坐标里的一拍」、结论 8 第 3 条的证明与它的第二个条件、第 4 条证明里的八维随动坐标；J.5.13 第 1 节的五槽族、它的一拍与陷阱区域，第 3 节 $r_{\mathrm{best}}(0.6)$ 的下界，第 4 节的下极限论证，第 7 节的 $r_{\mathrm{cmp}}(0.5)$，第 8 节的「一拍后两份的迹」、「最大本征向量的份额」、(N1)、「多用最大对角元的一拍界」、两量论证与定理 U（连同 $0<1-c\le\tfrac1{10}$ 时 $U_c(c)$ 的显式下界）；J.5.15 第 1 节的三条基本不等式与引理 1 至 4（引理 3 (a) 在本页换成一阶精确的递推），第 3 节的形式渐近，第 4 节的 (a) 至 (m) 与两条上界，第 5 节的定理 T。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 J.5，含义不变：$c=1-\eta$，$D_\eta$，门、带符号置换的门与半整型的门，随动坐标、当拍的行与顶点标架（「随动坐标里的一拍」）；结论 8 第 3 条的 $r_Q(c)$，结论 8 的对角块 $A,D$ 与跨叶块 $B$（跟着换叶走，第一份指起初是 $A$ 的那一块）。沿用 J.5.13，含义不变：$r_{\mathrm{best}}(c)$，$u_*$；第 1 节的五槽族 $a,b,g,\delta$，全一矩阵 $J_4$ 与全一向量 $\mathbf 1$，$h=a+b$，$d=h-\delta$，陷阱区域 $\mathfrak T$，块 $W$ 与它的本征值 $\lambda_W\ge\lambda_W^-$、单位本征向量 $\upsilon$，去相干之后的块 $W_c$；第 7 节的 $r_{\mathrm{cmp}}(c)$；第 8 节的 $\Lambda,v,\Pi_1,\Pi_2,\gamma_1,\gamma_2,U,T_1,d_i,\pi_i,\Sigma_2,\omega_c,U_c(c),\rho_\perp,r_{\mathrm{pot}}(c)$ 与定理 U；“胜出”指较轻一份的权重趋于零。沿用 J.5.15，含义不变：$\varepsilon=1-c$，$L=\log_2\tfrac1\varepsilon$，欧拉常数 $\gamma_{\mathrm E}$；第 1 节的 $\phi,\phi_*,\xi,\mathcal X,\tilde z,\lambda_{W_c}^-,n_1$、三条基本不等式与引理 1 至 4（本页第 3 节按 $k$ 推广，引理 3 加细；那里的 $\xi_0,\xi_{\max},\bar n_1,N,\bar\sigma,\beta_*$ 在本页第 3 节按同样的角色重新定义）；第 3 节的 $\kappa,\kappa_0,\mu,\mu_*,Z,P,C_0$（这里的 $\kappa_0$ 指本页的初态，$\mu_*=\tfrac{2k}{5\ln2}$ 随 $k$ 变，$k=4$ 时就是那里的 $\mu_*$；$P$ 的精确定义见本页第 3 节）；第 4 节的 $\ell,\hat\rho,\mathfrak q,\mathfrak m_\alpha,\mathfrak h,\mathfrak b,\mathfrak t,\underline U_c,\mathfrak r,\bar{\mathfrak r},\bar\varepsilon,\nu_0,\mathfrak s,\mathfrak N,\varepsilon_0,\mathfrak w,\mathfrak d,\chi,\mathbf a,\mathbf b,\mathbf f_i,\mathcal F,\mathfrak y,H,\Phi,C,C_\star$ 与 (a) 至 (m)（其中 $\mathfrak r,\bar{\mathfrak r},\mathfrak N$ 在本页另取，$r_0$ 指所设初态的权重之比，下标 $n$ 表示第 $n$ 拍之后的值）；第 5 节的定理 T 与它的参数 $s$。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.15 的同名字母无关：第 1 至 6 节的 $k,r^{(k)}_{\mathrm{best}},\Lambda_0,f,P_F,P_{F'},x_0,x_1,x_2,y_i,m_i,V,\mathfrak T_k',\tilde x_i,\tilde x_{\mathrm s},V_3,V_4,\mathcal L,\mathcal B,\mathcal B_h,\mathcal R,S_1,S_2,\psi,\psi_0,\varrho^{(k)}_{\mathrm{crit}},C_k,\mathfrak f,\bar{\mathfrak f},q_k,\mathcal T,\mathcal T_{\min},\mathfrak K_k,\mathfrak K_k',\mathfrak A_k,\hat\xi,\mathfrak E,\check\mu,\underline\mu,\bar j_0,j_0,\varkappa,\mathfrak k,\hat\omega,\underline\xi,\vartheta,\bar\vartheta,\mathcal A,\bar x_j,t_j,\mathcal Y,\mathfrak u,\mathcal Z,\mathfrak D_k,\tau,\xi_0,\xi_{\max},\bar n_1,N,\bar\sigma,\beta_*,C_k',c_k,\tilde C_k,M_k,\mathfrak h_k,\mathfrak s_k,\overline U_k,p_i,p_{(1)},p_{(2)},\hat d_i,\mathfrak v,\Psi_k,\hat C_k,\hat U,\mathfrak m_{\mathbf b},\mathfrak W,\mathfrak o_{\mathbf b},\mathcal G,\mathcal H,\lambda_i(\cdot),K,\mathfrak n,\mathfrak x,\theta,\mathfrak e,\bar d,\bar d_1,\bar d^*,\mathcal M_c,\mathcal E,\mathfrak a,\mathfrak a_i,\varpi,\mathcal K_c,\mathcal D,\Pi_{\le k},\Pi_{>k},\mathfrak p,\iota,c_a,c_b,U_{\mathrm{lo}},U_{\mathrm{hi}},U^{(j)},j_{\max},\mathcal I_j,\mathfrak g_{\min},\ell_*,\theta_n,\mathfrak e_n,n_{\max},\mathfrak g_{n,j},\hat{\mathfrak g}_n,\mathcal U^+_{n,j},\mathcal V^-_{n,j},\gamma^\pm,T_{\mathrm{lo}},\underline{\mathcal K},\mathrm{fl}$（$c_k$ 只对 $k=2,3$ 定义；$\lambda_i(\cdot)$ 是第 $i$ 大的本征值；五槽族的 $b$ 在这一族里记 $3b=x_0-h$）；第 7 节的 $\zeta,\hat\varepsilon,\mathcal Q,\ell_{\mathrm p},v_{\mathrm p},\Omega,\gamma^{\mathrm p}_\alpha,\zeta^{\mathrm p},\Gamma,\bar\lambda,\lambda_\star,\lambda^\star,X,\mathbf x,\mathbf w,\mathbf y,\langle X\rangle_{\mathbf x},\omega,v',\Xi_0,\Xi,\Delta,\zeta_{\max},\mathfrak c,C_{\mathrm P}(\varepsilon),C_{\mathrm P}',\zeta^*$，以及引理 16 至命题 R 的 $\mathsf n,\mathsf S,\mathsf K^{\mathsf s}_{i\succ j},\mathsf s,\mathsf s_n,\mathsf x,\mathsf p,\mathsf u,\mathsf w,\mathsf e,\mathsf f,\mathsf m,\mathsf a,\mathsf P,\pi^{\max}_\alpha,\mathsf Z_\alpha,\mathsf r_\alpha,\mathsf M_a,\mathsf Q_n,\mathsf q^{(n)}_{ab},\mathsf G_n,\mathsf V,\mathsf c_m,\mathsf F,\mathsf F',\mathsf g,\mathsf k,\hat{\mathsf k},\mathsf t,\mathsf o,\mathsf b_j,\mathsf L,\mathsf E,\mathsf E_{\hat{\mathsf k}},\mathsf E_{1/4},\mathsf h,\mathsf h^-,\mathsf r_\alpha(\mathsf F,p),\pi^{\mathsf F}_i,\mathsf y_\alpha,\mathsf N,\mathsf N',\mathsf d,\hat c,\hat c_*,\mathsf R,\mathsf n_1,\mathsf S_0,\mathsf S_n,\mathsf Y_i,\mathsf H_t,\mathsf l,\mathsf W_k,\mathsf B_k,\mathsf T,\mathsf C,\mathsf z_n,\bar{\mathsf z},\mathsf J,\mathsf v_1,\mathsf v_2,\mathsf j,\mathsf i,\mathsf U,\mathsf O$（无衬线字母；$\mathsf n$ 是格数，与表示拍数的下标 $n$ 无关），以及 $\varphi,J_5,\varsigma_{ik},\Theta,\Upsilon,\mathfrak F,\mathcal W,E,\mathbf g$；引理 20 与定理 W 的 $\mathfrak z(\cdot),\mathbf u_j,\mathfrak X,\mathsf A_k,\mathsf D_k,\mathfrak S_2,\mathfrak S_3,\mathfrak S_4,\mathfrak L_3,\mathfrak L_4,\mathfrak j_1,\mathfrak j_2,\mathfrak j_3,\mathfrak G,\mathfrak l$ 与 $\rho_1$ 的三块 $A_1,D_1,B_1$；定理 F 末尾的 $\mathfrak J,\mathfrak M_n,\mathfrak M_\infty$、沿平局的轨道换一拍八格时的 $\mathfrak B_j$ 与最大本征向量上两份之比的判据里的 $\mathfrak Q,\mathfrak Q^{\ast}$。

## 定义、上界与极限

J.5.15 第 5 节说明门随机时多数就够。在最坏的门序列下，纯态与秩不超过三的态也只要比 $19$ 小得多的领先：$19$ 里的三个 $5$ 来自三个填充方向（J.5.15 第 3 节），秩至多 $k$ 的态只容得下 $k-1$ 个。记 $r^{(k)}_{\mathrm{best}}(c)$ 为使“秩至多 $k$、权重之比大于 $r$ 的初态对每一条门序列第一份都胜出”成立的 $r$ 的下确界；$k=1$ 是纯态，$k=8$ 就是 $r_{\mathrm{best}}(c)$。本页先给出上界与秩二秩三的族，再证极限（本节）与固定 $c$ 上的下界（第 2 节），然后是逼近 $5k-1$ 的速率：$k=2,3,4$ 的显式下界（第 3 节），$k=2,3$ 的显式上界与对每个保留率都小于 $5k-1$ 的上界（第 4 节）与系数为 $2k(k-1)$ 的上界（第 5 节），以及这一族的临界比（第 6 节）；纯态单独在第 7 节。

**上界（手工推导，定理 U 的推论）。** 以 $\operatorname{Tr}\rho=1$ 归一，秩至多 $k$ 的态有 $\Lambda\ge1/k$，所以 $U=\operatorname{Tr}D/\Lambda\le k\operatorname{Tr}D=k/(1+r)$，$r$ 是权重之比。于是 $r>k/U_c(c)-1$ 时 $U<U_c(c)$，由 J.5.13 第 8 节的定理 U 第一份胜出：

$$
r^{(k)}_{\mathrm{best}}(c)\le\frac k{U_c(c)}-1 ,
$$

右边在 $c\to1^-$ 时趋于 $5k-1$：纯态 $4$，秩二 $9$，秩三 $14$。$k\le4$ 时这正是 $r^{(k)}_{\mathrm{best}}$ 的极限，$k\ge5$ 时极限是 $19$（下面的“全部的 $k$”）。更一般地，初态的最大本征值为 $\Lambda_0$ 时，$r>1/(U_c(c)\Lambda_0)-1$ 就够。与 J.5.13 第 8 节比：秩五起这个界对每个 $c$ 都不如那里的 $r_{\mathrm{pot}}(c)$，因为 $r_{\mathrm{pot}}(c)\le4/U_c(c)<5/U_c(c)-1$；秩四时它在 $c=0.05$ 到 $0.999$ 的十四个点上都小于 $r_{\mathrm{pot}}(c)$（`NUM`，例如 $c=0.9$ 时约 $19.870$ 对 $20.0754$），但仍大于那里加细之后的界（$c=0.9$ 时 $16.7222$）。

**秩二、秩三的族（手工推导）。** 把 J.5.13 第 4 节的构造里三个填充方向换成 $k-1$ 个。在第一份里取对角元为常数、与 $\mathbf 1$ 正交的秩 $k-1$ 的投影 $P_F$（$k=2$：$ff^{\!\top}$，$f=\tfrac12(1,1,-1,-1)$；$k=3$：再加上 $\tfrac12(1,-1,1,-1)$ 方向的投影），$P_{F'}=I_4-\tfrac14J_4-P_F$，考虑

$$
A=x_1P_F+x_2P_{F'}+\tfrac14x_0J_4,\qquad B=g\,\mathbf 1e_1^{\!\top},\qquad D=\delta\,e_1e_1^{\!\top}.
$$

只用带符号置换的门时这一族不变（手工推导，另用符号计算核对）：记 $h=\tfrac14\bigl((k-1)x_1+(4-k)x_2+x_0\bigr)$、$y_i=cx_i+(1-c)h$，一拍（未归一）是 $x_1'=y_1^2$，$x_2'=y_2^2$，$x_0'=y_0^2+4c^2g^2$，$g'=cg(y_0+\delta)$，$\delta'=\delta^2+4c^2g^2$。这里 $x_1,x_2,x_0$ 是 $A$ 在 $P_F$、$P_{F'}$ 与 $\tfrac12\mathbf 1$ 上的本征值，$h$ 是 $A$ 的对角元；在随动坐标里，$32$ 个带符号置换的门给出同一个一拍（在轴标架里去相干，再平方），所以不要求 $P_F$ 在置换下对称。陷阱区域是 $\mathfrak T_k'=\{x_1\le x_0,\ x_2\le x_0,\ \delta\ge h,\ 3g^2\ge V\}$，$V=\tfrac14\sum_im_i(x_i-h)^2$，$(m_1,m_2,m_0)=(k-1,4-k,1)$；在五槽族（$x_1=x_2$）里它退回 $\mathfrak T$ 加上 $b\ge0$。四个条件都是齐次的（一次或二次），所以归一不影响成员关系。

**$\mathfrak T_k'$ 前向不变（手工推导，恒等式另用符号计算核对）。** 设 $k=2,3$，$0\le c\le1$，态在 $\mathfrak T_k'$ 里（连同 $x_i\ge0$、$g\ge0$ 与半正定条件 $4g^2\le x_0\delta$）。只用带符号置换的门时，一拍之后它仍在 $\mathfrak T_k'$ 里。所以进入 $\mathfrak T_k'$ 的态此后永远有 $\delta\ge h$，权重之比 $4h/\delta$ 不超过 $4$，第二份的权重不小于 $\tfrac15$，第一份不胜出。第四个条件的余量 $3g'^2-V'$ 在 $c=0$ 时恒为零；$c>0$ 时它为零恰在五槽族里 $g=b$ 而且 $\delta=h$ 或 $b=0$ 的态上：前者是 J.5.13 第 1 节的对称线，五格等幅的纯态是线上的一点；后者的 $A$ 是 $I_4$ 的倍数，没有跨叶相干。

证明。前三个条件：$0\le y_i\le y_0$ 给出 $x_i'\le x_0'$，而 $\delta'-h'=\delta^2-h^2+c^2(3g^2-V)\ge0$。第四个条件分八步。记 $\tilde x_i=x_i-h$：按重数 $m_i/4$ 加权，它的均值为零、方差为 $V$；再记 $V_3=\tfrac14\sum_im_i\tilde x_i^3$、$V_4=\tfrac14\sum_im_i\tilde x_i^4$。于是 $y_i=h+c\tilde x_i$；由 $x_1,x_2\le x_0$ 得 $\tilde x_0\ge0$，由 $x_i\ge0$ 得 $\tilde x_i\ge-h$。(1) 一拍之后 $h'=\tfrac14\sum_im_iy_i^2+c^2g^2$，其中 $\tfrac14\sum_im_iy_i^2=h^2+c^2V$。把 $x_0'$ 里的 $4c^2g^2$ 单独算出，

$$
V'=4c^2h^2V+4c^3hV_3+c^4(V_4-V^2)+2c^2g^2\bigl(y_0^2-h^2-c^2V\bigr)+3c^4g^4 ,
$$

前三项是 $y_i^2$ 按重数加权的方差。(2) 与 $3g'^2=3c^2g^2(y_0+\delta)^2$ 相减，

$$
3g'^2-V'=c^2\bigl(\mathcal L(g^2)-\mathcal R\bigr),\qquad \mathcal L(g^2)=g^2\bigl(\mathcal B+c^2V-3c^2g^2\bigr),
$$

其中 $\mathcal B=y_0^2+6y_0\delta+3\delta^2+2h^2+c^2V$，$\mathcal R=4h^2V+4chV_3+c^2(V_4-V^2)$。所以只需证 $\mathcal L(g^2)\ge\mathcal R$。(3) $\mathcal L$ 是 $g^2$ 的凹二次式，$\mathcal R$ 不含 $g$；在 $\mathfrak T_k'$ 里 $g^2$ 落在区间 $[\tfrac V3,\ \tfrac14x_0\delta]$ 里（下端是第四个条件，上端是半正定），所以只需看两个端点。(4) 下端 $g^2=\tfrac V3$：$\mathcal L(\tfrac V3)=\tfrac V3\mathcal B$。因为 $y_0\ge0$，$\mathcal B$ 对 $\delta\ge0$ 递增，而 $\mathcal R$ 不含 $\delta$，所以由 $\delta\ge h$ 只需看 $\delta=h$；这时的 $\mathcal B$ 记为 $\mathcal B_h=12h^2+8ch\tilde x_0+c^2\tilde x_0^2+c^2V$，而

$$
\tfrac V3\,\mathcal B_h-\mathcal R=4ch\,S_1+c^2S_2,\qquad S_1=\tfrac23\tilde x_0V-V_3,\qquad S_2=\tfrac13\tilde x_0^2V+\tfrac43V^2-V_4 .
$$

(5) $\tilde x$ 的分布是：权重 $\tfrac14$ 在 $\tilde x_0$ 上，其余的 $\tfrac34$ 是一个两点分布，以概率 $\tfrac{k-1}3$ 取 $\tilde x_1$、以概率 $\tfrac{4-k}3$ 取 $\tilde x_2$，均值是 $-\tfrac13\tilde x_0$，两个概率之积在 $k=2,3$ 时都是 $\tfrac29$。它的二、三、四阶中心矩依次是 $\tfrac29(x_1-x_2)^2$、$\tfrac2{27}(-1)^k(x_1-x_2)^3$、$\tfrac2{27}(x_1-x_2)^4$；例如 $V=\tfrac13\tilde x_0^2+\tfrac16(x_1-x_2)^2$。记 $\tilde x_{\mathrm s}$ 为 $\tilde x_1,\tilde x_2$ 中重数为 $1$ 的那一个（$k=2$ 时是 $\tilde x_1$，$k=3$ 时是 $\tilde x_2$），均值为零给出 $(-1)^k(x_1-x_2)=\tfrac12(3\tilde x_{\mathrm s}+\tilde x_0)$。把 $V,V_3,V_4$ 这样展开后代入，得 $S_1=\tfrac1{12}(x_1-x_2)^2(3\tilde x_0-\tilde x_{\mathrm s})$、$S_2=\tfrac1{24}(x_1-x_2)^2(3\tilde x_0-\tilde x_{\mathrm s})(\tilde x_0+\tilde x_{\mathrm s})$，合起来

$$
4ch\,S_1+c^2S_2=\frac c3\,(x_1-x_2)^2\,(3\tilde x_0-\tilde x_{\mathrm s})\Bigl(h+\frac c8\,(\tilde x_0+\tilde x_{\mathrm s})\Bigr).
$$

(6) 两个因子的符号：由 $\tilde x_{\mathrm s}\le\tilde x_0$ 得 $3\tilde x_0-\tilde x_{\mathrm s}\ge2\tilde x_0\ge0$；由 $\tilde x_0\ge0$ 与 $\tilde x_{\mathrm s}\ge-h$ 得 $h+\tfrac c8(\tilde x_0+\tilde x_{\mathrm s})\ge(1-\tfrac c8)h\ge0$。所以下端处 $\mathcal L(\tfrac V3)\ge\mathcal R$。(7) 上端 $g^2=\tfrac14x_0\delta$：

$$
\mathcal L\bigl(\tfrac14x_0\delta\bigr)-\mathcal L\bigl(\tfrac V3\bigr)=\Bigl(\frac{x_0\delta}4-\frac V3\Bigr)\Bigl(\mathcal B-\frac34c^2x_0\delta\Bigr),
$$

第一个因子不小于零（区间非空）；第二个也不小于零，因为 $y_0=cx_0+(1-c)h\ge cx_0$，所以 $\tfrac34c^2x_0\delta\le6cx_0\delta\le6y_0\delta\le\mathcal B$。于是 $\mathcal L(\tfrac14x_0\delta)\ge\mathcal L(\tfrac V3)\ge\mathcal R$。(8) $V=0$，即各 $x_i$ 都等于 $h$：这时 $\mathcal R=0$，区间的下端是 $0$，$\mathcal L(0)=0$；上面各步没有除以 $V$ 或 $\tilde x_0$ 的地方，照样成立。各个条件用在哪里：$\delta\ge h$ 只用在 (4)；$x_1,x_2\le x_0$ 用在 $\tilde x_0\ge0$ 与 (6) 的第一个因子；$x_i\ge0$ 用在 (6) 的第二个因子；$3g^2\ge V$ 与 $4g^2\le x_0\delta$ 是 (3) 里区间的两端。等号：$c>0$ 时 $\mathcal L$ 严格凹，(7) 的第二个因子为正，所以余量为零要求 $g^2=\tfrac V3$；$V>0$ 时 $x_i$ 不全相等，所以 $h>0$、$\tilde x_0>0$（否则各 $\tilde x_i\le0$ 而加权平均为零，只能都为零）；这时 (4) 的递增是严格的，(6) 的两个因子为正，于是还要求 $\delta=h$ 与 $x_1=x_2$；$V=0$ 时要求 $g=0$。这就是上面说的两类态。

例（$k=2$）：$x_1=4$，$x_2=1$，$x_0=6$，$\delta=4$，$g=2$，$c=\tfrac12$。这时 $h=3$，$(\tilde x_1,\tilde x_2,\tilde x_0)=(1,-2,3)$，$V=\tfrac92$，$V_3=3$，$V_4=\tfrac{57}2$；四个条件都成立，$g^2=4$ 在区间 $[\tfrac32,6]$ 里。由定义 $S_1=6$、$S_2=12$，$4ch\,S_1+c^2S_2=36+3=39$；(5) 的乘积式（$\tilde x_{\mathrm s}=\tilde x_1=1$）给出 $\tfrac16\cdot9\cdot8\cdot\bigl(3+\tfrac1{16}\cdot4\bigr)=39$。一拍之后 $(x_1',x_2',x_0',g',\delta')=(\tfrac{49}4,4,\tfrac{97}4,\tfrac{17}2,20)$，$h'=\tfrac{89}8$，$V'=\tfrac{4401}{64}$，$3g'^2=\tfrac{867}4$，余量 $3g'^2-V'=\tfrac{9471}{64}$，与 (2) 的 $c^2\bigl(\mathcal L(4)-\mathcal R\bigr)=\tfrac14\bigl(774-\tfrac{2913}{16}\bigr)$ 相同。

**$\lim_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)=5k-1$，$k=2,3$（手工推导）。** 上界是上面的 $k/U_c(c)-1$。下极限照 J.5.13 第 4 节的三步。取 $x_2=0$、块纯（$4g^2=x_0\delta$）、$x_0/\delta=\psi<4$、$x_1=(1-\kappa_0)(x_0+\delta)$，$0<\kappa_0<1$。这是一个态，本征值是 $x_1$（$k-1$ 重）、$x_0+\delta$ 与 $0$，秩恰为 $k$；权重之比是 $\bigl((k-1)x_1+x_0\bigr)/\delta=(k-1)(1-\kappa_0)(\psi+1)+\psi$。第一步，$c=1$ 时一拍是 $x_1'=x_1^2$、$x_2'=x_2^2$ 与块的平方：$x_2$ 保持为零，纯的块只放大、不变形，$x_1/(x_0+\delta)$ 按 $(1-\kappa_0)^{2^n}$ 趋于零。极限的形状 $x_1=x_2=0$、$x_0/\delta=\psi$ 使四个不等式都严格成立：$x_1=x_2=0<x_0$；$\delta>h=\tfrac14x_0$ 恰是 $\psi<4$；$V=3h^2$，而 $3g^2=3h\delta>3h^2$。所以 $c=1$ 时有限的某一拍 $n$ 的像落在四个严格不等式给出的开集里。第二步，用的是未归一的多项式递推：它的 $n$ 次复合对 $c$ 与初态是多项式，四个条件齐次，归一不影响成员关系，$x_i\ge0$、$g\ge0$ 与半正定由一拍自动保持（一拍把态映为态，$g'=cg(y_0+\delta)$ 不改变 $g$ 的符号）；所以存在 $c_0<1$，使 $c\in(c_0,1)$ 时同一个初态在第 $n$ 拍落进 $\mathfrak T_k'$，由前向不变性第一份不胜出，$r^{(k)}_{\mathrm{best}}(c)\ge(k-1)(1-\kappa_0)(\psi+1)+\psi$（定义里是严格的“大于”）。这一步只给出 $c_0$ 的存在，不给出它的值。第三步，令 $\kappa_0\to0$、$\psi\to4$，比值趋于 $5(k-1)+4=5k-1$，所以 $\liminf_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)\ge5k-1$；连同上界即得极限。固定 $c$ 上的实例见第 2 节的表。

**全部的 $k$（手工推导，依赖 J.5.13 第 4、8 节）。** 对 $1\le k\le8$，$\lim_{c\to1^-}r^{(k)}_{\mathrm{best}}(c)=\min(5k-1,19)$。秩至多 $k$ 的态随 $k$ 增多，所以 $r^{(k)}_{\mathrm{best}}$ 对 $k$ 不减，而 $r^{(8)}_{\mathrm{best}}=r_{\mathrm{best}}$。J.5.13 第 4 节给出 $\liminf r_{\mathrm{best}}\ge19$ 的态的本征值是 $a$（三重）、$\lambda+\delta$ 与 $0$，秩为 $4$，所以那里的论证给出 $\liminf_{c\to1^-}r^{(4)}_{\mathrm{best}}(c)\ge19$；于是 $4\le k\le8$ 时 $19\le\liminf r^{(4)}_{\mathrm{best}}\le\liminf r^{(k)}_{\mathrm{best}}\le\limsup r^{(k)}_{\mathrm{best}}\le\limsup r_{\mathrm{best}}=19$（J.5.13 第 8 节）。$k=1$ 见第 7 节的第一段，$k=2,3$ 是上一段。

## 固定保留率上的下界

**固定 $c$ 上的下界（计算机辅助的证明：两套独立写成的程序，不是形式验证）。** 下表每一行是上面极限一段里那种秩恰为 $k$ 的初态，$\delta=1$，$x_0/\delta$ 与 $\kappa_0$ 是表中的十进制小数（精确值）。用 $60$ 位精度的区间算术迭代真实的一拍、每拍以 $x_0+\delta$ 归一，在表中的拍上 $\mathfrak T_k'$ 的四个不等式与态的条件在整个区间上同时成立，所以由前向不变性 $r^{(k)}_{\mathrm{best}}(c)$ 不小于这个态的权重之比；下界是权重之比向下截断到四位小数。另一套程序用精确的有理数：一拍只含 $g^2$，所以初态里的无理数 $g$ 不出现；一拍对各量单调不减，所以分别迭代各量的下端与上端，每拍以同一个有理数归一（$g^2$ 除以它的平方）后把下端向下、上端向上舍入到 $2^{-256}$ 的整数倍。它在表中的拍得到同样的结论，而且表中的拍是它的检验第一次通过的拍。

| $k$ | $c$ | $x_0/\delta$ | $\kappa_0$ | 下界 | 进入 $\mathfrak T_k'$ 的拍 | 已证的上界 |
| --- | --- | --- | --- | --- | --- | --- |
| $2$ | $0.5$ | $2.885874939$ | $0.529159036$ | $4.7155$ | $16$ | $5.96562$ |
| $2$ | $0.9$ | $3.423962939$ | $0.111301965$ | $7.3555$ | $10$ | $8.56$ |
| $2$ | $0.99$ | $3.879571334$ | $0.0124078989$ | $8.6985$ | $12$ | $8.9801$ |
| $2$ | $0.999$ | $3.981124803$ | $0.00122203318$ | $8.9561$ | $15$ | $8.99801$ |
| $3$ | $0.5$ | $2.483381768$ | $0.640852455$ | $4.9854$ | $17$ | $5.96562$ |
| $3$ | $0.9$ | $3.078560460$ | $0.164550881$ | $9.8934$ | $10$ | $12.09$ |
| $3$ | $0.99$ | $3.783399802$ | $0.0188274191$ | $13.1700$ | $11$ | $13.9101$ |
| $3$ | $0.999$ | $3.964488395$ | $0.00183721719$ | $13.8752$ | $14$ | $13.99101$ |

表里的态是在这一族里用浮点搜索（网格加局部加细）找到的进入 $\mathfrak T_k'$ 的权重之比最大的态；它们是否接近族内的上确界只有浮点搜索支持（`NUM`）。最后一列是已证的上界里最小的一个：$c=0.5$ 是 J.5.13 第 7 节的 $r_{\mathrm{cmp}}(0.5)$（$r^{(k)}_{\mathrm{best}}\le r_{\mathrm{best}}$），$c=0.9$ 是第 4 节的点证书，$c=0.99,\ 0.999$ 是第 4 节的 $9-1.99(1-c)$ 与 $14-8.99(1-c)$（精确值）。

## 逼近 $5k-1$ 的速率：下界

**逼近 $5k-1$ 的速率：下界（手工推导；恒等式另用符号计算核对，引理里的数值常数用精确有理数核对；余项常数 $\mathfrak K_k$、$\underline\mu$ 的下界与 $\xi_{\max}\le\hat\xi$ 是区间算术的计算机辅助的证明，见「拍数与归纳」与「比值与余项」）。** 对 $k\in\{2,3,4\}$ 与 $0<\varepsilon\le2^{-10}$，

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \ge\ 5k-1-2k(k-1)\,\varepsilon\log_2\frac1\varepsilon-C_k'\,\varepsilon,\qquad C_2'=4.523,\quad C_3'=7.205,\quad C_4'=5.290 .
$$

系数 $2k(k-1)=20k\times\tfrac{k-1}{10}$ 是权重之比对角度的导数，乘以 $k-1$ 个填充方向每拍把角度推向第一份的量。$k=4$ 时 $r^{(4)}_{\mathrm{best}}\le r_{\mathrm{best}}$，所以这也是 $r_{\mathrm{best}}$ 的下界：J.5.15 第 1 节定理的常数 $53$ 换成了 $5.290$。常数 $C_k'$ 只是为了在整个范围上写成一行；下面的推论把它拆开，$\varepsilon\to0$ 时它降到 $C_k$ 加上一个幅度不超过 $2k(k-1)\cdot1.574\times10^{-6}$ 的周期项，而 $C_k$ 正是第 6 节形式渐近里的常数。也就是说，在下界一侧，形式渐近的一阶常数是对的；上界一侧见第 6、9 节。陈述分两层：带显式余项的定理，与把 $Z$ 展开之后的推论。

**这一族的临界比与 $\mathcal T$。** 记 $\varrho^{(k)}_{\mathrm{crit}}(c)$ 为第 1 节那一族里秩至多 $k$、只用带符号置换的门时会进入 $\mathfrak T_k'$ 的态的权重之比的上确界（$k=4$ 时取 $P_F=I_4-\tfrac14J_4$、$P_{F'}=0$，没有 $x_2$，这一族就是五槽族，$x_1$ 就是那里的 $a$）。由 $\mathfrak T_k'$ 的前向不变性（$k=4$ 时用 $\mathfrak T_4'\subset\mathfrak T$ 与 J.5.13 第 1 节），进入之后第一份不胜出，所以 $r^{(k)}_{\mathrm{best}}(c)\ge\varrho^{(k)}_{\mathrm{crit}}(c)$。再记

$$
\mathcal T(\mu)=2k(k-1)\,Z(\mu\varepsilon)+\frac{(k-1)^2}2+5(k-1)\,\mu,\qquad Z(y)=\sum_{n\ge0}e^{-y2^n},\qquad \mu_*=\frac{2k}{5\ln2} .
$$

**定理（显式余项）。** 设 $k\in\{2,3,4\}$，$0<\varepsilon\le2^{-10}$，$0.9\,\mu_*\le\mu\le1.1\,\mu_*$。下面「初态与常数」里的态秩恰为 $k$，只用带符号置换的门时它在 $N$ 拍内进入 $\mathfrak T_k'$（$N<L+3+\log_2L$），它的权重之比 $r_0$ 满足

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \ge\ \varrho^{(k)}_{\mathrm{crit}}(1-\varepsilon)\ \ge\ r_0\ \ge\ 5k-1-\varepsilon\,\mathcal T(\mu)-\mathfrak K_k\,\varepsilon^2L^2,\qquad \mathfrak K_2=4.17,\quad \mathfrak K_3=14.16,\quad \mathfrak K_4=31.85 .
$$

**推论（展开）。** 取 $\mu=\mu_*$，并把 $Z$ 按梅林变换展开（见「展开」），对 $0<\varepsilon\le2^{-10}$，

$$
\varrho^{(k)}_{\mathrm{crit}}(1-\varepsilon)\ \ge\ 5k-1-2k(k-1)\,\varepsilon L-C_k\,\varepsilon-2k(k-1)\,\varepsilon\,P\bigl(\log_2(\mu_*\varepsilon)\bigr)-\mathfrak K_k'\,\varepsilon^2L^2,\qquad \mathfrak K_2'=4.2,\quad \mathfrak K_3'=14.2,\quad \mathfrak K_4'=31.9 ,
$$

其中

$$
C_k=\frac{(k-1)^2}2+k(k-1)+\frac{2k(k-1)}{\ln2}\bigl(1-\gamma_{\mathrm E}-\ln\mu_*\bigr),\qquad P(u)=\frac1{\ln2}\sum_{m\ne0}\Gamma\Bigl(\frac{2\pi i m}{\ln2}\Bigr)e^{-2\pi i m u} ,
$$

$C_2=4.11244234\ldots$，$C_3=5.81777701\ldots$，$C_4=2.17465405\ldots$（$C_4$ 就是 J.5.15 第 3 节的 $C_0$）；$P$ 是周期为 $1$ 的实函数，$\sup\lvert P\rvert\le1.574\times10^{-6}$。$\varepsilon L^2=L^22^{-L}$ 在 $L>2/\ln2$ 上递减，所以 $L\ge10$ 时 $\varepsilon L^2\le\tfrac{100}{1024}$；把它与 $\sup\lvert P\rvert$ 并进常数就是开头的式子：$C_k'$ 是 $C_k+2k(k-1)\cdot1.574\times10^{-6}+\tfrac{100}{1024}\,\mathfrak K_k'$ 向上舍入，精确值是 $4.52260\ldots$、$7.20451\ldots$、$5.28992\ldots$。$\varepsilon\to0$ 时余项消失，于是

$$
\liminf_{\varepsilon\to0^+}\frac{r^{(k)}_{\mathrm{best}}(1-\varepsilon)-(5k-1)+2k(k-1)\,\varepsilon L}{\varepsilon}\ \ge\ -C_k-2k(k-1)\sup P\ \ge\ -4.1125,\ -5.8178,\ -2.1747 \quad(k=2,3,4).
$$

J.5.15 第 1 节的证明在 $k=4$ 只给出常数 $53$（那里把填充对 $-\ln x_1$ 的每拍拖累粗估为常数乘以 $\varepsilon$，并给角度留 $\varepsilon/100$ 的余量）；$C_4'$ 比它小 $47.71$，$\varepsilon\to0$ 时小约 $50.83$。改进来自三处：引理 3 (a) 换成一阶精确的递推（拖累的主项恰是 $\tfrac{k-1}{10}\,\varepsilon$），填充的缺口因此可以取在最优处 $(\tfrac{k-1}{10}+\mu)\varepsilon$；第二阶段的填充与纯平方序列逐项比较（引理 3 (d)），和的误差只有 $O(\varepsilon)$；留给角度的余量从 $\varepsilon/100$ 降到 $O(\varepsilon^2)$。

**初态与常数。** 取 $\lambda_W^-=0$（块纯）、$x_2=0$、$x_1=1-\kappa_0$、$\phi_0=\phi_*+\xi_0$，$\kappa_0=(\tfrac{k-1}{10}+\mu)\,\varepsilon$；在下面的本征坐标里就是 $x_0=\cos^2\phi_0$、$\delta=\sin^2\phi_0$、$2g=\sin\phi_0\cos\phi_0$。块贡献一个非零本征值，$x_1>0$ 贡献 $k-1$ 个，其余为零，所以秩恰为 $k$。权重之比是 $r_0=q_k(\phi_0)-(k-1)\kappa_0/\sin^2\phi_0$，$q_k(\phi)=k\csc^2\phi-1$（$k=4$ 时就是 J.5.15 第 1 节的 $q$）。$\xi_0$ 与拍数 $N$ 由下表定出，表中各量都是 $(k,\varepsilon,\mu)$ 的显式函数；$\xi_0,\xi_{\max},\bar n_1,N,\bar\sigma,\beta_*$ 与 J.5.15 第 1 节的同名量角色相同，定义按本页的估计改过；$e$ 是自然对数的底，$\hat\omega=-\ln(1-1.6998\,\varepsilon)\le1.7027\,\varepsilon$。

| 量 | 定义 |
| --- | --- |
| $\mathfrak A_k$ | $0.978,\ 1.378,\ 1.778$（$k=2,3,4$） |
| $\hat\xi$ | $\bigl(0.11(k-1)+0.03\bigr)(L+10)\,\varepsilon$，角度的先验上界 |
| $\mathfrak E$ | $0.43(k-2)\,\varepsilon\hat\xi+1.57\,\varepsilon^2$ |
| $\check\mu$ | $\mu-\bigl(\tfrac{k-1}{10}\mathfrak A_k\varepsilon+\mathfrak E/\varepsilon\bigr)/(1-\mathfrak A_k\varepsilon)$ |
| $\underline\mu$ | $\check\mu\,(1-\tfrac12\mathfrak A_k\varepsilon)^{L+2}$ |
| $\bar n_1$ | $\bigl\lceil\log_2\frac{\ln2}{\underline\mu\,\varepsilon}\bigr\rceil$ |
| $\bar j_0$ | $\bigl\lfloor\log_2\bigl(2L-\log_2(64\cdot0.20001^2)\bigr)\bigr\rfloor+1$ |
| $N$ | $\bar n_1+\bar j_0$ |
| $\varkappa$ | $(8e+1)^2\cdot0.20001^2/(1-1.6998\,\varepsilon)$，不超过 $20.74$ |
| $\mathfrak k$ | $(e-1)\bigl(4\cdot0.20001\cdot1.5239+1.2816\,\hat\omega/\varepsilon\bigr)$ |
| $\bar\sigma$ | $Z(\underline\mu\,\varepsilon)+\mathfrak k\,\varepsilon+\varkappa\,\varepsilon^2N$ |
| $\bar{\mathfrak f}$ | $(k-1)\,\bar\sigma+(4-k)\tfrac12N\varepsilon^2$ |
| $\underline\xi$ | $\bigl((k-1)\varkappa+\tfrac{4-k}2\bigr)\varepsilon^2/4$ |
| $\beta_*$ | $0.1\,\varepsilon\bar{\mathfrak f}/(1-1.0997\,\varepsilon)$ |
| $\xi_0$ | $\bigl(\underline\xi+\beta_*(1+1.5\cdot0.0233\,N\varepsilon)\bigr)/(1-1.5\,\beta_*)$ |
| $\xi_{\max}$ | $\xi_0+0.0233\,N\varepsilon$ |

$\bar\sigma$ 是填充之和 $\sum_{n<N}x_{1,n}$ 的上界，$\bar{\mathfrak f}$ 是 $\sum_{n<N}\mathfrak f_n$ 的上界，$\underline\xi$ 是角度的下界，也是第 $N$ 拍进入 $\mathfrak T_k'$ 所要的余量；$\xi_0$ 恰是方程 $\xi_0-\beta_*(1+1.5\,\xi_{\max})=\underline\xi$ 的解。$\hat\xi$ 先给定，引理 3 (a) 用它估计 $\sin^2\phi-\tfrac15$，归纳的最后再核对 $\xi_{\max}\le\hat\xi$。

证明照 J.5.15 第 1 节的结构，原样成立的步骤用“同 J.5.15 第 1 节”指过去；不同的是引理 3 (a) 换成一阶精确的递推、第二阶段另加引理 3 (d) 的比较，以及随之改过的常数。$k$ 只从两处进来。一处是填充的总量 $\mathfrak f=(k-1)x_1+(4-k)x_2$（$k=4$ 时是 J.5.15 第 1 节的 $3a$）：它在引理 2 里给出每拍对角度的推动 $\tfrac1{10}\,\varepsilon\mathfrak f$；$x_2$ 从零起，每拍被去相干推到至多 $\tfrac12\varepsilon^2$（引理 3 (c)），只在常数里留下可以忽略的一项。另一处是 $3b:=x_0-h$（五槽族里就是那里的 $3b$），它出现在去相干里，使引理 3 (a) 的拖累随 $k$ 变。（权重之比 $q_k$、$\mathfrak T_k'$ 的条件与 $\kappa_0$ 当然也随 $k$ 变；这里说的是逐拍的估计。）

**本征坐标里的一拍（$k=2,3,4$ 统一）。** 设 $g>0$。照 J.5.15 第 1 节以 $\lambda_W-\lambda_W^-=1$ 归一（一拍是二次齐次的，权重之比与 $\mathfrak T_k'$ 的四个条件都不受正数倍数的影响），把块写成 $W=\bigl(\begin{smallmatrix}x_0&2g\\2g&\delta\end{smallmatrix}\bigr)=\upsilon\upsilon^{\!\top}+\lambda_W^-I_2$，$\upsilon=(\cos\phi,\sin\phi)$：

$$
x_0=\cos^2\phi+\lambda_W^-,\qquad 2g=\sin\phi\cos\phi,\qquad \delta=\sin^2\phi+\lambda_W^-,\qquad 4h=x_0+\mathfrak f,\qquad 3b=\tfrac34x_0-\tfrac14\mathfrak f,\qquad d=\frac{1-5\sin^2\phi}4+\frac{\mathfrak f}4-\frac34\lambda_W^- .
$$

去相干是 $W_c=cW+\varepsilon\operatorname{diag}(h,\delta)$ 与 $y_i=x_i+\varepsilon(h-x_i)$；J.5.15 第 1 节从 $\tilde z$ 到 $\phi'$ 的各式逐字成立（$\mathcal X$ 与 $\operatorname{Tr}W_c$ 里的 $3b$ 是这里的 $3b$，$a,a_c$ 换成 $x_1,y_1$），另加 $x_2'=y_2^2/(\lvert\tilde z\rvert\operatorname{Tr}W_c)$。两套各自独立写成的程序用符号计算核对过这些式子与上面的族的一拍；其中一套另在十二个随机点上与 $8\times8$ 的真实一拍比较，差不超过 $4\times10^{-51}$。权重之比是 $4h/\delta=(x_0+\mathfrak f)/\delta$。$\mathfrak T_k'$ 在这组坐标里是 $d\le0$、$x_1,x_2\le x_0$ 与 $3g^2\ge V$，后者由 $V=\tfrac14\sum_im_ix_i^2-h^2$ 展开为

$$
16\,(3g^2-V)=12\sin^2\phi\cos^2\phi-3x_0^2+2x_0\mathfrak f+\mathfrak f^2-4\bigl((k-1)x_1^2+(4-k)x_2^2\bigr).
$$

**窗口与三条基本不等式。** 固定 $k$ 与 $0<\varepsilon\le2^{-10}$。窗口条件是 J.5.15 第 1 节的三条（$a$ 换成 $x_1$），$k\le3$ 时另加 $0\le x_2\le\tfrac12\varepsilon^2$。窗口里 $\mathfrak f\le3$，所以 J.5.15 第 1 节的三角事实与三条基本不等式照样成立：第一条只用到 $\mathfrak f\ge0$ 给出的 $3b\le\tfrac34x_0$。$k\le3$ 时 $3b$ 恒正：$\mathfrak f\le k-1+\varepsilon^2$、$x_0\ge0.7569$，所以 $3b\ge0.06$；$3b<0$ 只在 $k=4$ 出现。 $k=4$ 时 $P_{F'}=0$，$x_2$ 的重数 $4-k$ 为零，它不进入 $h$、$3b$、$\mathfrak f$、$V$ 与一拍里的其他分量，窗口不对它设条件，引理 3 (c) 也只对 $k\le3$ 需要。

**引理 1、2。** 引理 1 的结论 $\lambda_W^{-\prime}\le0.172\,\varepsilon^2$ 与证明同 J.5.15 第 1 节；其中 $3b<0$ 的那一支只服务 $k=4$，用的是 $-2\sin^2\phi\cdot3b=\tfrac12\sin^2\phi\,(\mathfrak f-3x_0)\le1.5\cdot0.2431^2$（只用 $\mathfrak f\le3$）。引理 2 的左端换成填充的总量：

$$
-\frac1{10}\cdot\frac{1+1.5\,\xi}{1-1.0997\,\varepsilon}\,\varepsilon\,\mathfrak f\ \le\ \phi'-\phi\ \le\ 0.0233\,\varepsilon ,
$$

证明同 J.5.15 第 1 节，只是由 $d\le\tfrac14\mathfrak f$ 出发；$k=4$ 时左端就是 J.5.15 第 1 节引理 2 的左端。

**一个恒等式（一阶精确的关键）。** 记 $\vartheta=-\ln x_1$。J.5.15 第 1 节的恒等式在这里是 $\vartheta'=2\vartheta-2\ln(y_1/x_1)+\ln\lvert\tilde z\rvert+\ln\operatorname{Tr}W_c$，其中 $y_1/x_1=1+\varepsilon\,(h-x_1)/x_1$。记 $\mathcal A=2(h-x_1)/x_1+\operatorname{Re}\mathcal X+3b$，它是一拍里 $\varepsilon$ 前面的拖累。用本征坐标里的 $x_0$、$3b$、$4h$ 展开，

$$
\mathcal A-\frac{k-1}{10}=\frac{x_0+(4-k)x_2}2\Bigl(\frac1{x_1}-1\Bigr)+\frac{k-1}2\cos^2\phi\,(1-x_1)+\frac{(5\sin^2\phi-1)(k-1-5\sin^2\phi)}{10}+\Bigl(2-\frac32\sin^2\phi\Bigr)\lambda_W^-+\frac{4-k}2\sin^2\phi\,x_2 ,
$$

两套各自独立写成的程序用符号计算核对过（$k$ 当作一般的实数）。在 $x_1=1$、$\phi=\phi_*$、$\lambda_W^-=x_2=0$ 处右边为零，即 $\mathcal A=\tfrac{k-1}{10}$ 恰好成立；每一项偏差都与 $\vartheta$、$\sin^2\phi-\tfrac15$、$\lambda_W^-$ 或 $x_2$ 成正比。所以 $x_1$ 接近 $1$ 时，填充每拍对 $\vartheta$ 的拖累是 $\tfrac{k-1}{10}\,\varepsilon$ 加上与 $\vartheta$ 成正比的项（$k=4$ 时是 J.5.15 第 3 节形式推导里的 $0.3\,\varepsilon$）。

**引理 3（填充）。** (a) 设态满足窗口条件，$\tfrac12\le x_1\le1$，$\xi\le\hat\xi$，则一拍之后 $\vartheta'\ge(2-\mathfrak A_k\varepsilon)\,\vartheta-\tfrac{k-1}{10}\,\varepsilon-\mathfrak E$。(b) 对每个 $x_1\in[0,1]$，$x_1'\le(x_1+0.20001\,\varepsilon)^2/(1-1.6998\,\varepsilon)$。(c) 设 $k\le3$、$x_1\le1$，则 $x_2\le\tfrac12\varepsilon^2$ 一拍之后保持。(d) 设从第 $n_1$ 拍起各拍都满足窗口条件，$x_{1,n_1}\le t_0\le\tfrac12$，记 $t_j=t_0^{2^j}$。则对每个 $J\ge0$，

$$
\sum_{j<J}x_{1,n_1+j}\ \le\ \sum_{j<J}t_j+\mathfrak k\,\varepsilon+J\varkappa\,\varepsilon^2 ,
$$

并且 $j\ge\bar j_0$ 时 $x_{1,n_1+j}\le\varkappa\,\varepsilon^2$。

证明。(a) 第一步，$\ln(1+y)\le y$ 给出 $-2\ln(y_1/x_1)\ge-2\varepsilon\,(h-x_1)/x_1$。第二步，由第三条基本不等式 $\lvert\tilde z\rvert\ge1-\varepsilon\operatorname{Re}\mathcal X$ 与 $\operatorname{Tr}W_c=1+2\lambda_W^--3\varepsilon b\ge1-3\varepsilon b$，再用 $\ln(1-y)\ge-y-y^2$（$\lvert y\rvert\le\tfrac12$；这里 $\lvert y\rvert\le1.0997\,\varepsilon$），得 $\ln\lvert\tilde z\rvert+\ln\operatorname{Tr}W_c\ge-\varepsilon(\operatorname{Re}\mathcal X+3b)-\varepsilon^2\bigl((\operatorname{Re}\mathcal X)^2+(3b)^2\bigr)$。合起来 $\vartheta'\ge2\vartheta-\varepsilon\mathcal A-\varepsilon^2\bigl((\operatorname{Re}\mathcal X)^2+(3b)^2\bigr)$。第三步，逐项放大恒等式的右边。$0\le\vartheta\le\ln2$，$e^\vartheta-1$ 是凸的，弦给出 $\tfrac1{x_1}-1\le\vartheta/\ln2$；$\xi\ge0$ 给出 $x_0\le0.8+\lambda_W^-$。$\cos^2\phi\,(1-x_1)\le0.8\,\vartheta$。第三项等于 $\tfrac12(\sin^2\phi-\tfrac15)\bigl(k-2-5(\sin^2\phi-\tfrac15)\bigr)\le\tfrac{k-2}2(\sin^2\phi-\tfrac15)\le0.43(k-2)\,\hat\xi$，因为窗口里 $\sin2\phi\le0.86$，所以 $\sin^2\phi-\tfrac15\le0.86\,\xi$。最后两项不超过 $2\cdot0.18\,\varepsilon^2+0.2431\cdot\tfrac12\varepsilon^2\le0.49\,\varepsilon^2$。于是 $\mathcal A\le\tfrac{k-1}{10}+\bigl(\tfrac{0.8+\lambda_W^-+(4-k)x_2}{2\ln2}+0.4(k-1)\bigr)\vartheta+0.43(k-2)\,\hat\xi+0.49\,\varepsilon^2$；$\vartheta$ 的系数在窗口里不超过 $0.97708$、$1.37708$、$1.77708$（$\ln2$ 取有理的下界，精确有理数），不超过 $\mathfrak A_k$。$\lvert3b\rvert\le0.6001$（$3b\le\tfrac34(0.8+0.18\,\varepsilon^2)$，$3b\ge\tfrac34\cdot0.7569-\tfrac34$），所以 $(\operatorname{Re}\mathcal X)^2+(3b)^2+0.49\,\varepsilon\le1.0997^2+0.6001^2+0.49\cdot2^{-10}<1.57$。合起来就是 (a)。(b) 同 J.5.15 第 1 节：$y_1-x_1=\varepsilon(h-x_1)\le\tfrac\varepsilon4\bigl(x_0+(4-k)x_2\bigr)\le\tfrac\varepsilon4(0.8+0.18\,\varepsilon^2+\varepsilon^2)\le0.20001\,\varepsilon$。(c) $y_2\le x_2+\varepsilon h$，而 $h\le\tfrac14\bigl(0.8+0.18\,\varepsilon^2+(k-1)+(4-k)\tfrac12\varepsilon^2\bigr)$，即 $h\le0.45001$（$k=2$）、$h\le0.70001$（$k=3$）；所以 $x_2'\le\varepsilon^2(\tfrac12\varepsilon+h)^2/(1-1.6998\,\varepsilon)$，而 $(\tfrac12\varepsilon+h)^2/(1-1.6998\,\varepsilon)$ 随 $\varepsilon$ 递增，在 $2^{-10}$ 处是 $0.2032\ldots$、$0.4914\ldots$，不超过 $\tfrac12$。 (d) 记 $\bar x_0=t_0$、$\bar x_{j+1}=(\bar x_j+0.20001\,\varepsilon)^2/(1-1.6998\,\varepsilon)$。

1. 这个映射递增，所以由 (b) 归纳 $x_{1,n_1+j}\le\bar x_j$；它不小于平方，所以 $\bar x_j\ge t_j$。
2. 取对数，$\ln\frac{\bar x_{j+1}}{t_{j+1}}=2\ln\frac{\bar x_j}{t_j}+2\ln\bigl(1+\tfrac{0.20001\,\varepsilon}{\bar x_j}\bigr)+\hat\omega\le2\ln\frac{\bar x_j}{t_j}+\frac{0.40002\,\varepsilon}{t_j}+\hat\omega$；展开得 $\ln\frac{\bar x_j}{t_j}\le0.40002\,\varepsilon\sum_{i<j}2^{j-1-i}/t_i+(2^j-1)\,\hat\omega$。
3. $t_0\le\tfrac12$ 时 $\sum_{i<j}2^{j-1-i}/t_i\le2/t_{j-1}=2\,t_j^{-1/2}$（$j\ge1$）：记左边为 $\Sigma_j$，$\Sigma_{j+1}=2\Sigma_j+1/t_j$；$j=1$ 时 $\Sigma_2=2/t_0+1/t_1\le2/t_1$ 等价于 $t_0\le\tfrac12$，$j\ge2$ 时由 $\Sigma_j\le2/t_{j-1}$ 推出 $\Sigma_{j+1}\le2/t_j$ 等价于 $t_{j-1}\le\tfrac14$。所以 $\ln(\bar x_j/t_j)\le u_j:=0.80004\,\varepsilon\,t_j^{-1/2}+(2^j-1)\,\hat\omega$。
4. 记 $j_0$ 为第一个使 $t_j<64\cdot0.20001^2\varepsilon^2$ 的 $j$。$j<j_0$ 时 $0.80004\,\varepsilon\,t_j^{-1/2}\le\tfrac12$；$2^j\le2^{\bar j_0-1}<2L$（第 6 步给出 $j_0\le\bar j_0$），又 $\varepsilon L$ 在 $L\ge10$ 上递减，所以 $(2^j-1)\,\hat\omega\le2L\cdot1.7027\,\varepsilon\le0.034$。于是 $u_j\le1$，由 $e^u-1\le(e-1)u$（$0\le u\le1$，弦）得 $\bar x_j-t_j\le(e-1)\,u_jt_j$。求和时用 $\sum_j\sqrt{t_j}\le\sum_{j\ge0}2^{-2^{j-1}}\le1.5239$ 与 $\sum_j2^jt_j\le\sum_{j\ge0}2^j2^{-2^j}\le1.2816$（两个和对 $t_0$ 递增，在 $t_0=\tfrac12$ 处取到；精确有理数），得 $\sum_{j<j_0}(\bar x_j-t_j)\le\mathfrak k\,\varepsilon$。
5. $j_0\ge1$ 时 $t_{j_0-1}<8\cdot0.20001\,\varepsilon$，所以 $\bar x_{j_0-1}\le e\,t_{j_0-1}<8e\cdot0.20001\,\varepsilon$，$\bar x_{j_0}\le\bigl((8e+1)\cdot0.20001\,\varepsilon\bigr)^2/(1-1.6998\,\varepsilon)=\varkappa\,\varepsilon^2$；$j_0=0$ 时 $\bar x_0<64\cdot0.20001^2\varepsilon^2\le\varkappa\,\varepsilon^2$。映射把 $[0,\varkappa\,\varepsilon^2]$ 映进自身（$\varepsilon\le2^{-10}$，精确有理数），所以此后一直 $\bar x_j\le\varkappa\,\varepsilon^2$。合起来就是 (d) 的和。
6. $t_j\le2^{-2^j}$，所以 $j_0\le\bar j_0$。

这一步的要点是：$x_1\sim\varepsilon$ 时 (b) 里的 $+0.20001\,\varepsilon$ 与 $x_1$ 同阶，不能再用 $\vartheta$ 的线性递推；把真实序列与纯平方序列 $t_j$ 比对数，累积的相对误差是加权和 $\sum_{i<j}2^{j-1-i}/t_i$，它被最后一项的两倍控制，因为 $1/t_i$ 本身随 $i$ 平方增长；所以每拍的相对误差是 $O(\varepsilon/\sqrt{t_j})$，按 $t_j$ 加权求和只剩 $O(\varepsilon)$；$t_j$ 掉到 $\varepsilon^2$ 量级之后，改用不变区间 $[0,\varkappa\,\varepsilon^2]$。

**引理 4（进入 $\mathfrak T_k'$ 的判据）。** 若态满足窗口条件，且 $\mathfrak f\le4\xi$、$\lambda_W^-\le1.8\,\xi$、$x_1,x_2\le0.37$，则它在 $\mathfrak T_k'$ 里。证明。$d\le0$ 同 J.5.15 第 1 节：$d\le-\xi+\tfrac14\mathfrak f-\tfrac34\lambda_W^-\le0$。$x_i\le0.37\le\tfrac12x_0$，所以 $x_i\le x_0$。第四个条件：$(k-1)x_1^2+(4-k)x_2^2\le\max_ix_i\cdot\mathfrak f\le\tfrac12x_0\mathfrak f$，所以上面展开式里 $2x_0\mathfrak f$ 减去最后一项不小于零，又 $\mathfrak f^2\ge0$，于是 $16\,(3g^2-V)\ge12\sin^2\phi\cos^2\phi-3x_0^2=3(2\sin\phi\cos\phi-x_0)(2\sin\phi\cos\phi+x_0)$；J.5.15 第 1 节的引理 4 已说明 $2\sin\phi\cos\phi-\cos^2\phi\ge1.8\,\xi$，所以 $2\sin\phi\cos\phi-x_0\ge1.8\,\xi-\lambda_W^-\ge0$。态的条件 $x_i\ge0$、$g>0$、$4g^2\le x_0\delta$ 在这组坐标里自动成立。$k=4$ 时 $\mathfrak T_4'=\mathfrak T\cap\{b\ge0\}$，五槽族里 $V=3b^2$：这里由 $3g^2\ge V$ 一次得到 $g\ge\lvert b\rvert$，不像 J.5.15 第 1 节那样分两种情形。

**拍数与归纳。** 对 $n\le N$ 归纳，假设是“前 $n$ 拍都满足窗口条件，且 $\xi\le\hat\xi$”。

1. *第一阶段。* 记 $\bar\vartheta=\bigl(\tfrac{k-1}{10}\,\varepsilon+\mathfrak E\bigr)/(1-\mathfrak A_k\varepsilon)$，它是引理 3 (a) 的递推的不动点：$\vartheta'-\bar\vartheta\ge(2-\mathfrak A_k\varepsilon)(\vartheta-\bar\vartheta)$。初态 $\vartheta_0=-\ln(1-\kappa_0)\ge\kappa_0$，按 $\check\mu$ 的定义 $\vartheta_0-\bar\vartheta\ge\check\mu\,\varepsilon>0$。记 $n_1$ 为第一个使 $x_{1,n}<\tfrac12$ 的 $n$。$n\le n_1$ 且 $n\le L+2$ 时 $\vartheta_n-\bar\vartheta\ge2^n(1-\tfrac12\mathfrak A_k\varepsilon)^{L+2}\check\mu\,\varepsilon$，所以 $\vartheta_n\ge2^n\underline\mu\,\varepsilon$，即 $x_{1,n}\le e^{-\underline\mu\varepsilon2^n}$。区间算术给出 $\underline\mu\ge1.031,\ 1.541,\ 2.047$（全部 $L\ge10$ 与 $\mu\in[0.9,1.1]\mu_*$），都大于 $\tfrac12\ln2$，所以 $\bar n_1\le L+2$，而 $n=\bar n_1$ 时 $\vartheta\ge\ln2$；于是 $n_1\le\bar n_1$。这一阶段 $\vartheta$ 递增，$x_1\le1$。
2. *第二阶段。* $x_1<\tfrac12$ 之后，由引理 3 (b) 下一拍 $x_1\le0.26$，所以此后一直 $x_1\le\tfrac12$。取 $t_0=\min\bigl(\tfrac12,e^{-\underline\mu\varepsilon2^{n_1}}\bigr)$（第一阶段的界用到第 $n_1-1$ 拍，给出 $x_{1,n_1}\le e^{-\underline\mu\varepsilon2^{n_1}}$），则 $t_j\le e^{-\underline\mu\varepsilon2^{n_1+j}}$。两段的指标不相交，由引理 3 (d)，

   $$
   \sum_{n<N}x_{1,n}\ \le\ Z(\underline\mu\,\varepsilon)+\mathfrak k\,\varepsilon+\varkappa\,\varepsilon^2N=\bar\sigma ,
   $$

   又 $N-n_1\ge\bar j_0$，所以 $x_{1,N}\le\varkappa\,\varepsilon^2$。$k\le3$ 时 $x_{2,n}\le\tfrac12\varepsilon^2$ 由引理 3 (c)，于是 $\sum_{n<N}\mathfrak f_n\le\bar{\mathfrak f}$。
3. *角度。* 由引理 2 逐拍相加，$\xi_n\ge\xi_0-\beta_*(1+1.5\,\xi_{\max})=\underline\xi>0$，$\xi_n\le\xi_0+0.0233\,n\varepsilon\le\xi_{\max}$。
4. *闭合。* 还要 $\xi_{\max}\le\hat\xi\le\tfrac1{20}$。这是两个显式函数之间的不等式，与轨道无关，事先核对一次即可：区间算术对全部 $L\ge10$ 与 $\mu\in[0.9,1.1]\mu_*$ 给出 $\hat\xi-\xi_{\max}\ge0.0161\,\varepsilon L$、$0.0261\,\varepsilon L$、$0.0362\,\varepsilon L$，$\hat\xi\le0.0071$。所以次序不循环：$\hat\xi$ 先给定，$\mathfrak E$ 用它，$\xi_{n+1}\le\xi_{\max}$ 只用引理 2 的上界。$\lambda_W^-\le0.172\,\varepsilon^2$ 由引理 1。
5. *第 $N$ 拍。* $\mathfrak f_N\le(k-1)\varkappa\,\varepsilon^2+(4-k)\tfrac12\varepsilon^2=4\underline\xi\le4\xi_N$；$\underline\xi\ge5.42\,\varepsilon^2$，所以 $\lambda^-_{W,N}\le0.172\,\varepsilon^2\le1.8\,\underline\xi\le1.8\,\xi_N$；$x_{1,N}\le0.37$，$k\le3$ 时另有 $x_{2,N}\le\tfrac12\varepsilon^2$。由引理 4，第 $N$ 拍之后的态在 $\mathfrak T_k'$ 里，所以 $\varrho^{(k)}_{\mathrm{crit}}(1-\varepsilon)\ge r_0$。

**比值与余项。** $q_k$ 是凸的，$q_k(\phi_*)=5k-1$，$q_k'(\phi_*)=-20k$，又 $\sin^2\phi_0\ge\tfrac15$，$5(k-1)\kappa_0=\varepsilon\bigl(\tfrac{(k-1)^2}2+5(k-1)\mu\bigr)$，所以

$$
r_0\ \ge\ 5k-1-20k\,\xi_0-5(k-1)\,\kappa_0=5k-1-\varepsilon\,\mathcal T(\mu)-\varepsilon\,\mathcal Y,\qquad \mathcal Y=\frac{20k\,\xi_0}\varepsilon-2k(k-1)\,Z(\mu\varepsilon).
$$

$20k\,\xi_0/\varepsilon$ 的主项是 $20k\,\beta_*/\varepsilon\approx2k\,\bar{\mathfrak f}\approx2k(k-1)\,Z(\underline\mu\,\varepsilon)$，所以 $\mathcal Y$ 只含 $Z(\underline\mu\,\varepsilon)-Z(\mu\varepsilon)$、$\mathfrak k\,\varepsilon$、$N\varepsilon^2$、$\underline\xi$ 与几个 $1+O(\varepsilon L)$ 的因子带来的项。前者由下面的差分不等式控制：对 $0<y'<y$，$Z(y')-Z(y)\le\bigl(\tfrac1{\ln2}+\tfrac1e\bigr)\ln\tfrac y{y'}$，而 $\ln(\mu/\underline\mu)=O(\varepsilon L)$。证明：$Z(y')-Z(y)=\int_{y'}^y\tfrac1t\sum_{n\ge0}\mathfrak u(t2^n)\,dt$，$\mathfrak u(w)=we^{-w}$；把 $n$ 看成实变量，$\mathfrak u(t2^n)$ 是单峰的，所以对整数 $n$ 的和不超过积分加最大值，$\int_{-\infty}^{\infty}\mathfrak u(t2^n)\,dn+\tfrac1e=\tfrac1{\ln2}+\tfrac1e$。$\mathcal Y\le\mathfrak K_k\,\varepsilon L^2$ 是计算机辅助的证明：把 $\mathcal Y/(\varepsilon L^2)$ 的上界拆成显式的项，$Z$ 用梅林形式的上界 $Z(y)\le\log_2\tfrac1y+\tfrac12-\tfrac{\gamma_{\mathrm E}}{\ln2}+1.574\times10^{-6}+y+0.38\,y^{3/2}$（见「展开」），对 $L\in[10,\infty)$ 分片（$1/L$、$\log_2(2L)/L$、$\varepsilon$、$\varepsilon L$ 都随 $L$ 单调，每片映成一个盒子，$[500,\infty)$ 单独一片），$\mu$ 的区间分成二十段，用 mpmath 的区间算术包住全部片。结果是 $\sup\mathcal Y/(\varepsilon L^2)\le4.1615$、$14.1527$、$31.8478$，所以取 $\mathfrak K_k=4.17$、$14.16$、$31.85$；只取 $\mu=\mu_*$ 附近时是 $4.1199$、$13.9593$、$31.3080$。另一套各自独立写成的程序（把 $\mathcal Y$ 拆成五个非负项，每项写成对 $L$ 单调的因子之积，逐格取最坏端点；双精度，没有向外舍入，所以不是区间算术的证明）得到更小的上界 $4.1501$、$14.0991$、$31.7643$。上确界都在 $L=10$ 处取到；直接按定义算，$\mu=0.9\,\mu_*$、$L=10$ 时 $\mathcal Y/(\varepsilon L^2)$ 是 $4.0388$、$13.6136$、$30.4478$，$L\to\infty$ 时约为 $0.745$、$4.03$、$11.64$（`NUM`）。

**展开（手工推导）。** $Z(y)=\frac1{2\pi i}\int_{(2)}\Gamma(s)\,y^{-s}(1-2^{-s})^{-1}\,ds$。$s=0$ 是二阶极点，留数 $\log_2\tfrac1y+\tfrac12-\tfrac{\gamma_{\mathrm E}}{\ln2}$（另用符号计算的级数核对）；$s=2\pi im/\ln2$（$m\ne0$）给出 $P(\log_2y)$；$s=-1$ 给出 $y$。把积分线移到 $\operatorname{Re}s=-\tfrac32$，水平线取在 $\operatorname{Im}s=(2j+1)\pi/\ln2$ 上，那里 $\lvert1-2^{-s}\rvert\ge1$，$\Gamma$ 指数衰减。所以

$$
Z(y)=\log_2\frac1y+\frac12-\frac{\gamma_{\mathrm E}}{\ln2}+P(\log_2y)+\mathcal Z(y),\qquad \bigl\lvert\mathcal Z(y)-y\bigr\rvert\le0.38\,y^{3/2}\quad(y>0).
$$

余项常数：在 $\operatorname{Re}s=-\tfrac32$ 上 $\lvert1-2^{-s}\rvert\ge2^{3/2}-1$，$\lvert\Gamma(-\tfrac32+it)\rvert=\lvert\Gamma(\tfrac12+it)\rvert/\bigl(\lvert-\tfrac12+it\rvert\lvert-\tfrac32+it\rvert\bigr)$，$\lvert\Gamma(\tfrac12+it)\rvert^2=\pi/\cosh\pi t$；这样得到的积分数值是 $0.2199$，再用 $1/\cosh\pi t\le2e^{-\pi\lvert t\rvert}$ 得到可以手算的上界 $0.2452$，都在 $0.38$ 之下（`NUM`：$41$ 个 $y\in[10^{-12},\tfrac12]$ 上直接求和，$\lvert\mathcal Z(y)-y\rvert/y^{3/2}$ 最大是 $0.110$）。由 $\lvert\Gamma(it)\rvert^2=\pi/(t\sinh\pi t)$ 逐项求和，$\sup\lvert P\rvert\le1.5732\times10^{-6}$，$\sup\lvert P'\rvert\le9.885\times10^{-6}$。代入 $\mathcal T(\mu_*)$，$\log_2\tfrac1{\mu_*\varepsilon}=L-\log_2\mu_*$，$5(k-1)\mu_*=\tfrac{2k(k-1)}{\ln2}$，得

$$
\mathcal T(\mu_*)=2k(k-1)\,L+C_k+2k(k-1)\Bigl(P\bigl(\log_2(\mu_*\varepsilon)\bigr)+\mathcal Z(\mu_*\varepsilon)\Bigr),\qquad 0\le\mathcal Z(\mu_*\varepsilon)\le\mu_*\varepsilon\bigl(1+0.38\sqrt{\mu_*\varepsilon}\bigr).
$$

$L\ge10$ 时 $2k(k-1)\,\varepsilon\,\mathcal Z(\mu_*\varepsilon)\le2k(k-1)\,\mu_*\bigl(1+0.38\sqrt{\mu_*2^{-10}}\bigr)\varepsilon^2L^2/100$，系数是 $0.0468$、$0.2110$、$0.5640$；把它并进余项，$\mathfrak K_k'$ 取 $4.1199+0.0468$、$13.9593+0.2110$、$31.3080+0.5640$ 向上舍入，即 $4.2$、$14.2$、$31.9$。另一套程序的 $\mu=\mu_*$ 的上界给出 $4.158$、$14.126$、$31.81$，同样在这三个数之下。这就是推论。

## 带显式范围的上界

**逼近 $5k-1$ 的速率：上界（手工推导；数值常数用精确分数核对）。** 对 $k\in\{2,3\}$ 与 $0<\varepsilon\le2^{-12}$，

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \le\ 5k-1-c_k\,\varepsilon\log_2\frac1\varepsilon+\tilde C_k\,\varepsilon,\qquad c_2=\tfrac{16}{15},\quad \tilde C_2=\tfrac{23}2,\qquad c_3=\tfrac{24}5,\quad \tilde C_3=40 .
$$

因为 $\tilde C_k<12\,c_k\le c_kL$（$\tfrac{23}2<\tfrac{64}5$，$40<\tfrac{288}5$），右边在整个范围上都小于 $5k-1$：特别地，$0<\varepsilon\le2^{-12}$ 时 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)<5k-1$，而上面的上界 $k/U_c(c)-1$ 总大于 $5k-1$；本节末把这一段与另外两段合起来，证明 $k=2,3$ 时 $r^{(k)}_{\mathrm{best}}(c)<5k-1$ 对每个 $0<c<1$ 成立。证明沿用 J.5.15 第 4 节的归一 $\Lambda=1$、$0\le\rho\le I$ 与那里的 $U,T_1,\gamma_\alpha,\pi_i,d_i,\Sigma_2,\mathfrak m_\alpha,\mathfrak w$。秩只在初态用一次（引理 5）；此后每一拍的估计对任意的态成立，与门序列无关。直接引用的 J.5.15 第 4 节的 (d)(e)(g)(h) 与 J.5.13 的定理 U，证明都只用 $0\le\rho\le I$、$\rho v=v$ 与一拍的形式，不用秩，也不用迹接近 $4$（J.5.15 第 4 节开头的 $T_1\le4$ 只是说明，没有被用到）。一拍损失的估计要换：J.5.15 第 4 节的 (a) 用 $d_i\ge T_1-3$，即三个填充把第一份四格中的三格填满；秩至多三时 $T_1$ 约为 $k-\tfrac15<3$，(a) 失效，由下面的引理 6 代替。

**引理 5（秩的条件）。** 若 $0\le\rho\le I$ 且 $\operatorname{rank}\rho\le k$，则 $\operatorname{Tr}\rho\le k$，且 $\mathfrak m_1+\mathfrak m_2=\operatorname{Tr}(\rho-\rho^2)\le\mathfrak s_k:=k-\operatorname{Tr}\rho$。证明。非零本征值至多 $k$ 个，都在 $(0,1]$ 里；每个对 $\operatorname{Tr}(\rho-\rho^2)$ 的贡献是它乘以一减去它，不超过一减去它，而至多 $k$ 个“一减去本征值”之和不超过 $k-\operatorname{Tr}\rho$。它取代 J.5.15 第 4 节的 (f)：$\mathfrak s_k\ge0$，不再需要 $\nu_0$ 与 $\mathfrak s<0$ 的情形。

**引理 6（一拍的损失，取代 J.5.15 第 4 节的 (a)）。** 设 $0\le\rho\le I$，$\rho v=v$，$\lVert v\rVert=1$，八格是任一组按份分开的标准正交基，$M_2=\tfrac13$，$M_3=\tfrac12$。若 $k=2$、$T_1\ge\tfrac53$、$U\le\tfrac25$，或 $k=3$、$3-T_1\le\sqrt3\,U$、$U\le\tfrac12$，则 $\sum_i\pi_id_i\ge(1-U)^2M_k+\Sigma_2$。因而 $\mathfrak w\ge U(1-U)^2M_k-(1-U)\Sigma_2\ge\tfrac12\mathfrak h_k(U)$（用 $\Sigma_2\le U\max_jd_j\le U^2$），其中 $\mathfrak h_k(U)=\mathfrak h\bigl(U,(1-U)M_k\bigr)$，$\mathfrak h$ 是 J.5.15 第 4 节的函数：

$$
\mathfrak h_2(U)=\tfrac23\,U(1-U)(1-4U),\qquad \mathfrak h_3(U)=U(1-U)(1-3U),\qquad \mathfrak h_2(\tfrac15)=\tfrac8{375},\qquad \mathfrak h_3(\tfrac15)=\tfrac8{125} .
$$

证明（$\pi_i,d_i$ 都在所给的八格里取）。

1. $\rho\ge vv^{\!\top}$ 给出 $d_i\ge\pi_i$，$\rho\le I$ 给出 $d_i\le1$；所以 $\gamma_2\le U$，$\gamma_1=1-\gamma_2\ge1-U>0$。
2. 第一份。对 $i\in1$ 记 $p_i=\pi_i/\gamma_1$（和为 $1$）与 $\hat d_i=d_i-\pi_i\in[0,1]$，$\sum_{i\in1}\hat d_i=T_1-\gamma_1$，则 $\sum_{i\in1}\pi_id_i=\gamma_1\bigl(\gamma_1\sum_ip_i^2+\sum_ip_i\hat d_i\bigr)$。$k=2$：记 $p_{(1)}=\min_ip_i$。$\sum_ip_i\hat d_i\ge p_{(1)}(T_1-\gamma_1)$，由柯西不等式 $\sum_ip_i^2\ge p_{(1)}^2+\tfrac13(1-p_{(1)})^2$，所以括号不小于 $\tfrac13\gamma_1+p_{(1)}\bigl(T_1-\tfrac53\gamma_1\bigr)+\tfrac43\gamma_1p_{(1)}^2\ge\tfrac13\gamma_1$（$T_1\ge\tfrac53\ge\tfrac53\gamma_1$），即 $\sum_{i\in1}\pi_id_i\ge\tfrac13\gamma_1^2$。$k=3$：$T_1-\gamma_1\ge2-\tfrac{\sqrt3}2>1$（$U\le\tfrac12$，$\gamma_1\le1$）。记 $p_{(1)}\le p_{(2)}$ 为最小的两个 $p_i$，$\mathfrak v=\min(T_1-\gamma_1,2)-1\in(0,1]$。在 $0\le\hat d_i\le1$、和固定的约束下，线性函数 $\sum_ip_i\hat d_i$ 的最小值由先填 $p$ 最小的格取到，所以它不小于 $p_{(1)}+\mathfrak v\,p_{(2)}$；又 $\sum_ip_i^2\ge p_{(1)}^2+p_{(2)}^2+\tfrac12(1-p_{(1)}-p_{(2)})^2$。括号的这个下界减去它在 $p_{(1)}=0$ 处的值，是 $p_{(1)}\bigl(1-\gamma_1(1-p_{(2)})\bigr)+\tfrac32\gamma_1p_{(1)}^2\ge0$；在 $p_{(1)}=0$ 处它是 $\tfrac12\gamma_1+p_{(2)}(\mathfrak v-\gamma_1)+\tfrac32\gamma_1p_{(2)}^2$，对 $p_{(2)}\ge0$ 取最小，不小于 $\tfrac12\gamma_1-(\gamma_1-\mathfrak v)_+^2/(6\gamma_1)$。而 $(\gamma_1-\mathfrak v)_+=(3-T_1-2\gamma_2)_+$（$T_1-\gamma_1\le2$ 时是恒等式，否则两边都为零），所以 $\sum_{i\in1}\pi_id_i\ge\tfrac12\gamma_1^2-\tfrac16(3-T_1-2\gamma_2)_+^2$。
3. 切线。$\gamma_1^2=(1-U)^2+2(1-U)(U-\gamma_2)+(U-\gamma_2)^2$。$k=2$ 丢掉 $\tfrac13(U-\gamma_2)^2\ge0$。$k=3$：若 $3-T_1-2\gamma_2>0$，则 $0<3-T_1-2\gamma_2\le\sqrt3\,U-2\gamma_2\le\sqrt3\,(U-\gamma_2)$（用 $\gamma_2\ge0$ 与 $\sqrt3\le2$），所以 $\tfrac16(3-T_1-2\gamma_2)_+^2\le\tfrac12(U-\gamma_2)^2$，被 $\tfrac12\gamma_1^2$ 展开里的同一项抵消。两种情形都得 $\sum_{i\in1}\pi_id_i\ge(1-U)^2M_k+2M_k(1-U)(U-\gamma_2)$。
4. 第二份。$U-\gamma_2=\sum_{j\in2}(d_j-\pi_j)$，所以 $\sum_i\pi_id_i\ge(1-U)^2M_k+\sum_{j\in2}\bigl(2M_k(1-U)d_j-\pi_j\bigl(2M_k(1-U)-d_j\bigr)\bigr)$。$d_j\le U\le2M_k(1-U)$（$k=2$ 即 $U\le\tfrac25$，$k=3$ 即 $U\le\tfrac12$），$\pi_j$ 的系数不为正，又 $\pi_j\le d_j$，所以每一项不小于 $d_j^2$，和不小于 $\Sigma_2$。

等号能取到。$k=2$：$v=\bigl(\sqrt{(1-U)/3}\,(1,1,1,0),\ \sqrt U\,e_1\bigr)$，$\rho$ 是 $vv^{\!\top}$ 加上第一份第四格方向上的填充，它的本征值满足 $T_1$ 的门槛（例如接近 $1$）；$k=3$：$v=\bigl(\sqrt{(1-U)/2}\,(1,1,0,0),\ \sqrt U\,e_1\bigr)$，填充放在第一份的后两格。这时 $\sum_i\pi_id_i=(1-U)^2M_k+U^2$。所以 $M_k=\tfrac1{5-k}$ 是这条路最好的常数，它数的是：最大本征向量躲开填充占满的 $k-1$ 格，第一份里最少要挤进 $5-k$ 格；$T_1$ 的门槛（$\tfrac53$；$3-\sqrt3\,U$）保证填充确实占住了那 $k-1$ 格（`NUM`：去掉这个条件，搜索找到反例）。这一族的形状则是最大本征向量在第一份四格上平摊、再叠上全部填充，每拍损失大得多。数值上（`NUM`），取等的形状上一拍的 $(U-U')/\varepsilon$ 是 $0.02133$ 与 $0.06400$，正是 $\mathfrak h_k(\tfrac15)$；这一族的形状（填充的本征值 $x_1\to1$）是 $0.08$ 与 $0.16$（$x_1=0.99$ 时是 $0.0792$ 与 $0.1584$）。所以引理 6 的系数小不是估计粗，要到 $2k(k-1)$ 必须跨多拍论证，见下面系数为 $2k(k-1)$ 的上界。

**合账。** 固定 $k\in\{2,3\}$ 与 $0<\varepsilon\le\bar\varepsilon=2^{-12}$，$c_k=25k\,\mathfrak h_k(\tfrac15)$（$c_k$ 是对数项的系数，与保留率 $c=1-\varepsilon$ 无关）。本段记 $\mathfrak r=c_k\varepsilon L-\tilde C_k\varepsilon$（与 J.5.15 第 4 节的 $\mathfrak r$ 不同）；$\tilde C_k<12\,c_k\le c_kL$，且 $\varepsilon L$ 在 $(0,2^{-12}]$ 上递增，所以 $0<\mathfrak r\le\bar{\mathfrak r}=12\,c_k\bar\varepsilon$。取秩至多 $k$、权重之比 $r_0>5k-1-\mathfrak r$ 的初态与任一条门序列。若某一拍 $U_n<U_c(c)$，定理 U 给出第一份胜出；下面设一切 $U_n\ge U_c(c)$，推出矛盾，于是 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\le5k-1-\mathfrak r$。$\mathfrak t$ 与 $\underline U_c<U_c(c)$ 是 J.5.15 第 4 节 (g) 的。下面的小数都在 $\bar\varepsilon$、$\bar{\mathfrak r}$ 处取最坏值，用精确分数算出后按安全的方向舍入。

1. *初态。* $\operatorname{Tr}\rho_0=(1+r_0)U_0>(5k-\mathfrak r)U_0$，而由引理 5，$\operatorname{Tr}\rho_0=k-\mathfrak s_k$，$\mathfrak s_k\ge0$。所以 $U_0<\overline U_k:=k/(5k-\mathfrak r)\le0.2002$，并且

   $$
   U_0-\underline U_c\ <\ \frac{\mathfrak r/5-\mathfrak s_k}{5k-\mathfrak r}+\mathfrak t .
   $$

   又 $T_{1,0}=r_0U_0>(5k-1-\mathfrak r)\,\underline U_c$（$U_0\ge U_c(c)>\underline U_c$）。秩的条件只在这一步用到，连同引理 5 的 $\mathfrak m_{1,0}\le\mathfrak s_k$。
2. *大的 $\mathfrak s_k$。* 若 $\mathfrak s_k\ge\tfrac18-\tfrac{8\varepsilon}{1-\varepsilon}$，上式右边为负：$\tfrac15\bar{\mathfrak r}$ 加上 $5k$ 乘以 $\bar\varepsilon$ 处的 $\mathfrak t$ 是 $0.00083$（$k=2$）与 $0.00311$（$k=3$），小于 $\tfrac18-\tfrac{8\bar\varepsilon}{1-\bar\varepsilon}=0.12304\ldots$。这时 $U_0<\underline U_c$，矛盾。所以 $\mathfrak b=\mathfrak m_{1,0}+\tfrac{8\varepsilon}{1-\varepsilon}\le\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}<\tfrac18$。本段取 $\mathfrak N=\lfloor\log_2\tfrac1{8\mathfrak b}\rfloor\ge0$（与 J.5.15 第 4 节的 $\mathfrak N$ 不同），于是 $2^{\mathfrak N}\mathfrak b\le\tfrac18$，$\mathfrak N\ge-\log_2\mathfrak b-4$，且 $\mathfrak N\le L-6$（因为 $\mathfrak b>8\varepsilon$）。
3. *$T_1$ 留在门槛之上。* 由 J.5.15 第 4 节的 (d)(e)（与那里 $\mathfrak q_n$ 的下界是同一式），对 $n\le\mathfrak N$，$T_{1,n}\ge T_{1,0}-(2^n-1)\mathfrak b-2\varepsilon n>(5k-1-\bar{\mathfrak r})\,\underline U_c-\tfrac18-2\varepsilon(L-6)$。右边在 $\bar\varepsilon$ 处最小，是 $1.67126\ldots\ge\tfrac53$（$k=2$）与 $2.66898\ldots>3-\sqrt3\,\underline U_c$（$k=3$，后者是 $2.65362\ldots$）。$k=2$ 的余量只有约 $0.0046$；适用范围 $\varepsilon\le2^{-12}$ 就是由它与 $2^{\mathfrak N}\mathfrak b\le\tfrac18$ 的取法定下的。
4. *每拍的损失。* 对 $n<\mathfrak N$ 归纳，设 $U_n\le U_0$。于是 $0.19<\underline U_c<U_n<\overline U_k$，连同第 3 步，引理 6 的条件成立（$k=3$ 时 $3-T_{1,n}<\sqrt3\,\underline U_c<\sqrt3\,U_n$），不论这一拍用哪个标架、$v$ 取哪个最大本征向量；所以 $\mathfrak w_n\ge\tfrac12\mathfrak h_k(U_n)\ge\tfrac12\mathfrak h_k(\overline U_k)>0$，因为 $\mathfrak h_k$ 在 $[0.19,\overline U_k]$ 上递减（$\mathfrak h_k'$ 的实根是 $0.116\ldots$、$0.717\ldots$ 与 $0.150\ldots$、$0.738\ldots$，都不在这个区间里，而它在 $0.19$ 处为负）。J.5.15 第 4 节的 (h) 里 $\mathfrak w_-=0$，又 $\Sigma_2\le U^2$，所以

   $$
   U_{n+1}\ \le\ U_n-c^2\,\mathfrak m_{2,n}-c\varepsilon\,\mathfrak h_k(\overline U_k)+\frac{\varepsilon^2}{c^2}\,U_n^2\ <\ U_n ,
   $$

   最后一步是 $c\varepsilon\,\mathfrak h_k(\overline U_k)>\varepsilon^2\,\overline U_k^2/c^2$。
5. *相加。* 丢掉 $\mathfrak m_2$ 的项，并用 $\mathfrak N\le L$：$U_{\mathfrak N}\le U_0-c\varepsilon\,\mathfrak N\,\mathfrak h_k(\overline U_k)+\varepsilon^2L\,\overline U_k^2/c^2$。代入第 1 步与 $\mathfrak N\ge-\log_2\bigl(\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)-4$。$\mathfrak s_k$ 同时出现在 $U_0$ 的上界与 $\mathfrak N$ 的下界里，方向相反，所以要比较两者对 $\mathfrak s_k$ 的导数：右边对 $\mathfrak s_k$ 的导数不超过 $-\tfrac1{5k}+\mathfrak h_k(\overline U_k)/(8\ln2)$；后一项是 $0.00384\ldots$ 与 $0.01153\ldots$，远小于 $\tfrac1{5k}$。起初的不纯度越大，对数里少掉的拍数越多，但它压低 $U_0$ 压得更多，所以 $\mathfrak s_k=0$ 最坏，得 $U_{\mathfrak N}-\underline U_c<\Psi_k$，

   $$
   \Psi_k=\frac{\mathfrak r}{5(5k-\mathfrak r)}+\mathfrak t-c\varepsilon\,\mathfrak h_k(\overline U_k)\bigl(L-7+\log_2(1-\varepsilon)\bigr)+\frac{\varepsilon^2L\,\overline U_k^2}{c^2} .
   $$

6. *$\Psi_k<0$。* 用 $\frac1{5(5k-\mathfrak r)}=\frac1{25k}+\frac{\mathfrak r}{25k(5k-\mathfrak r)}$、$\mathfrak r\le c_k\varepsilon L$、$\overline U_k-\tfrac15=\frac{\mathfrak r}{5(5k-\mathfrak r)}$、$\mathfrak h_k(\overline U_k)\ge\mathfrak h_k(\tfrac15)-(\overline U_k-\tfrac15)\max\lvert\mathfrak h_k'\rvert$（最大值取在 $[\tfrac15,\overline U_k]$ 上，不超过 $0.347$ 与 $0.2409$）、$c\le1$、$c\varepsilon=\varepsilon-\varepsilon^2$ 与 $-\log_2(1-\varepsilon)\le\frac\varepsilon{(1-\varepsilon)\ln2}$。含 $L$ 的两项 $\frac{c_kL}{25k}$ 与 $-\mathfrak h_k(\tfrac15)L$ 恰好抵消，这就是 $c_k=25k\,\mathfrak h_k(\tfrac15)$ 的来历；剩下

   $$
   \frac{\Psi_k}\varepsilon\ \le\ -\frac{\tilde C_k}{25k}+7\,\mathfrak h_k(\tfrac15)+\frac4{25(2-\varepsilon)}+\varepsilon L\,\mathfrak h_k(\tfrac15)+\frac{c_k^2\,\varepsilon L^2}{25k(5k-\bar{\mathfrak r})}+\frac{\mathfrak h_k(\tfrac15)\,\varepsilon}{(1-\varepsilon)\ln2}+\frac{c_k\,\varepsilon L^2\max\lvert\mathfrak h_k'\rvert}{5(5k-\bar{\mathfrak r})}+\frac{\varepsilon L\,\overline U_k^2}{c^2} .
   $$

   除第一项外，右边各项都在 $\bar\varepsilon$、$\bar{\mathfrak r}$ 处最大（$\varepsilon L$、$\varepsilon L^2$ 在 $(0,2^{-12}]$ 上递增）。右边为负当且仅当 $\tilde C_k$ 超过其余各项之和的 $25k$ 倍；后者不超过 $11.49354$（$k=2$）与 $39.72003$（$k=3$），所以取 $\tilde C_2=\tfrac{23}2$、$\tilde C_3=40$。于是 $U_{\mathfrak N}<\underline U_c<U_c(c)$，与所设矛盾。$\tilde C_k$ 的主体是 $25k\cdot7\,\mathfrak h_k(\tfrac15)$（$7.46\ldots$ 与 $33.6$）：$7$ 是对数里少掉的拍数，来自起初的不纯度至少是 $8\varepsilon$，以及 $T_1$ 在跌破门槛之前只容许 $2^{\mathfrak N}\mathfrak b\le\tfrac18$；其次是 $25k\,\mathfrak t/\varepsilon$，约为 $2k$，即 $\underline U_c$ 比 $\tfrac15$ 低出的部分。

**对每个保留率都小于 $5k-1$（手工推导；$0.6\le c\le1-2^{-12}$ 一段是计算机辅助的证明）。** 对每个 $0<c<1$，

$$
r^{(2)}_{\mathrm{best}}(c)\ \le\ 9-(1-c),\qquad r^{(3)}_{\mathrm{best}}(c)\ \le\ 14-5(1-c),
$$

所以 $k=2,3$ 时 $r^{(k)}_{\mathrm{best}}(c)<5k-1$ 对每个保留率成立。在 $0.6\le c\le1-2^{-12}$ 上更强：$r^{(2)}_{\mathrm{best}}(c)\le9-1.99(1-c)$，$r^{(3)}_{\mathrm{best}}(c)\le14-8.99(1-c)$，后一条在 $0.6\le c<1$ 上都成立。证明把 $(0,1)$ 分成三段；中间一段要用下面的一拍界、阶梯判据与证书。

1. *$0<c\le0.6$。* 秩至多 $k$ 的态是全部态的一部分，所以 $r^{(k)}_{\mathrm{best}}\le r_{\mathrm{best}}$；$c<\sqrt{4/7}$，由 J.5 结论 8 第 3 条第二个条件，$r_{\mathrm{best}}(c)\le r_Q(c)$，$r_Q(c)$ 是二次式 $(12-21c^2)r^2-(48-30c^2)r-9c^2$ 的正根。固定 $r>1$，这个二次式是 $c^2$ 的一次函数，系数 $-3(r-1)(7r-3)<0$；它的首项系数 $12-21c^2>0$，顶点 $(24-15c^2)/(12-21c^2)$ 随 $c^2$ 递增。$r=8.4646$ 时它在 $c=0.6$ 处是 $\tfrac{282519}{625000000}>0$，顶点是 $4.189\ldots$；所以对每个 $c\le0.6$ 它为正、$8.4646$ 在顶点右侧，即 $r_Q(c)<8.4646$。同样 $r=6.06$ 在 $c=0.5$ 处是 $\tfrac{2043}{10000}>0$、顶点是 $3$，给出 $c\le0.5$ 时 $r_Q(c)<6.06$。于是 $c\le0.5$ 时 $r^{(k)}_{\mathrm{best}}(c)<6.06<8+c$，$0.5\le c\le0.6$ 时 $r^{(k)}_{\mathrm{best}}(c)<8.4646<8.5\le8+c$；而 $8+c=9-(1-c)\le14-5(1-c)$。
2. *$0.6\le c\le1-2^{-12}$。* 阶梯判据加证书（本节下文），给出 $9-1.99(1-c)$ 与 $14-8.99(1-c)$。
3. *$0<1-c\le2^{-12}$。* 本节开头的上界，$L\ge12$：$k=2$ 时右边不超过 $9-(\tfrac{64}5-\tfrac{23}2)\varepsilon=9-1.3\,\varepsilon<9-\varepsilon$，$k=3$ 时不超过 $14-(\tfrac{288}5-40)\varepsilon=14-17.6\,\varepsilon<14-8.99\,\varepsilon$。

**一拍界（手工推导）。** 沿用本节的归一 $\Lambda=1$、$0\le\rho\le I$、$\rho v=v$ 与 $U,T_1,\gamma_\alpha,\pi_i,d_i,\Sigma_2,\mathfrak m_\alpha,\ell$；一拍之后 $\rho'=\bigl(D_\eta(\rho)/\ell\bigr)^2$，$T_1',U'$ 是它两份的迹，权重之比是 $T_1/U$。另记 $\bar d_1=\max_{i\in1}d_i$，$\mathcal M_c(U)=c^2U+(1-c^2)U^2$；$\theta$ 与 $\mathfrak e$ 是尾 $\sum_{i>k}\lambda_i(\rho)$ 与 $\lambda_{k+1}(\rho)$ 的上界（秩至多 $k$ 时都可取 $0$），于是 $\operatorname{Tr}\rho\le k+\theta$。门的共轭不改变本征值与两份的迹，所以下面各条对任一组按份分开的八格成立，与门序列无关。

**引理 L1（第一份的格子）。** 对 $0<\gamma_1\le1$、$0<\bar d\le1$、$0\le\mathfrak a\le4\bar d$，在第一份的四格上记

$$
\mathcal E(\gamma_1,\mathfrak a,\bar d)=\min\Bigl\{\gamma_1\Bigl(\gamma_1\sum_ip_i^2+\sum_ip_i\hat d_i\Bigr):\ p_i\ge0,\ \sum_ip_i=1,\ 0\le\hat d_i\le\bar d,\ \sum_i\hat d_i=\mathfrak a\Bigr\}.
$$

(a) $\sum_{i\in1}\pi_id_i\ge\mathcal E(\gamma_1,T_1-\gamma_1,\bar d_1)$。(b) 记 $\mathfrak a_i=\min\bigl(\bar d,\max(0,\mathfrak a-(i-1)\bar d)\bigr)$（$i=1,\dots,4$），则对每个实数 $\varpi$，$\mathcal E\ge\gamma_1\varpi-\tfrac14\sum_i(\varpi-\mathfrak a_i)_+^2$。(c) $\mathcal E$ 对 $\gamma_1$、$\mathfrak a$ 不减，对 $\bar d$ 不增。

证明。(a) 取引理 6 证明里的 $p_i=\pi_i/\gamma_1$ 与 $\hat d_i=d_i-\pi_i$，这时 $0\le\hat d_i\le\bar d_1$，$\sum_{i\in1}\hat d_i=T_1-\gamma_1$。(b) 固定 $p$，对 $\hat d$ 的最小值由按 $p_i$ 从小到大把格子依次填到 $\bar d$ 取到（同引理 6），即 $\sum_i\mathfrak a_{s(i)}p_i$ 对四格的置换 $s$ 取最小；$\sum_ip_i^2$ 不随置换变，两个最小值可以交换，所以 $\mathcal E=\gamma_1\min_p\bigl(\gamma_1\sum_ip_i^2+\sum_i\mathfrak a_ip_i\bigr)$。对 $\sum_ip_i=1$ 取乘子 $\varpi$、再逐格对 $p_i\ge0$ 求最小，得 $\varpi-\sum_i(\varpi-\mathfrak a_i)_+^2/(4\gamma_1)$，这是弱对偶的下界。(c) 被最小化的式子对 $\gamma_1$ 不减；$\mathfrak a$ 增大时，每个可行的 $\hat d$ 都逐格不小于 $\mathfrak a$ 较小时的某个可行点；$\bar d$ 增大时可行集变大。

**引理 L2（一拍之后 $U$ 的上界）。** 设 $c(1+c)\ge2U$。则

$$
U'\ \le\ \frac{\mathcal M_c(U)}{\mathcal D^2},\qquad \mathcal D=\min_{T_1/4\le\bar d\le1}\max\bigl(\bar d,\ \mathcal K_c(\bar d)\bigr),\qquad \mathcal K_c(\bar d)=c+\varepsilon\min\bigl(1,\ \mathcal E(\gamma_1,T_1-\gamma_1,\bar d)+\gamma_2U\bigr),
$$

并且对每个 $0<\bar d^*\le1$ 有 $\mathcal D\ge\min\bigl(\bar d^*,\mathcal K_c(\bar d^*)\bigr)$（$T_1-\gamma_1>4\bar d^*$ 时 $\mathcal K_c(\bar d^*)$ 记为 $+\infty$）。

证明。与 J.5.13 第 8 节「多用最大对角元的一拍界」的证明相同，只换三处：分子用 $\rho^2\le\rho$，不超过 $c^2U+(1-c^2)\Sigma_2$；第一份用引理 L1 代替那里的 (b)，$\bar d_1\in[\tfrac14T_1,1]$；那里 (f) 把 $\Sigma_2$ 推到 $U^2$ 时要的 $(1+c)\mathcal D\ge2\bigl(c^2U+(1-c^2)\Sigma_2\bigr)$，这里由 $\mathcal D\ge c$ 与 $c(1+c)\ge2U\ge2\mathcal M_c(U)$ 得到。在 $\Sigma_2=U^2$ 处第二份的下界 $\Sigma_2-(U-\gamma_2)U$ 正是 $\gamma_2U$。第二句：$\bar d\le\bar d^*$ 时 $\max\ge\mathcal K_c(\bar d)\ge\mathcal K_c(\bar d^*)$（引理 L1 (c)），$\bar d\ge\bar d^*$ 时 $\max\ge\bar d^*$；$\bar d^*<\tfrac14T_1$ 时可行的 $\bar d$ 都大于 $\bar d^*$，只有后一种情形。

**引理 L3（一拍之后权重之比的下界）。**

$$
\frac{T_1'}{U'}\ \ge\ \frac{c^2\max\bigl(\tfrac14T_1^2,\ 2T_1+U-k-2\theta\bigr)+(1-c^2)\tfrac14T_1^2}{c^2U+(1-c^2)U^2} .
$$

证明。分母同引理 L2。分子由一拍后两份的迹的式子是 $c^2\operatorname{Tr}(\Pi_1\rho^2)+(1-c^2)\sum_{i\in1}d_i^2$，后一项不小于 $\tfrac14T_1^2$（柯西不等式）。$\operatorname{Tr}(\Pi_1\rho^2)\ge\tfrac14T_1^2$（J.5.13 第 8 节两量论证的证明）；又 $\operatorname{Tr}(\Pi_1\rho^2)=T_1-\mathfrak m_1\ge T_1-\operatorname{Tr}(\rho-\rho^2)$，照引理 5 的证明，前 $k$ 个本征值各自的贡献不超过一减去它，其余的不超过它本身，所以 $\operatorname{Tr}(\rho-\rho^2)\le k-\operatorname{Tr}\rho+2\theta$，$\operatorname{Tr}\rho=T_1+U$。

秩只经由 $\theta$ 进入一拍界：$\theta$ 小而权重之比大时，$\operatorname{Tr}\rho$ 接近 $k$，第一份平方之后几乎不丢质量。

**引理 L4（尾的递推）。** 设 $\mathfrak e<1$，记 $\mathfrak p=\sqrt{\operatorname{Tr}\rho/(4(1-\mathfrak e))}$。则

$$
\sum_{i>k}\lambda_i(\rho')\ \le\ \frac{\bigl(c\sqrt{\mathfrak e\,\theta}+\varepsilon\,\mathfrak p\bigr)^2}{\ell^2},\qquad \lambda_{k+1}(\rho')\ \le\ \frac{\bigl(c\,\mathfrak e+\varepsilon\min(1,\mathfrak p)\bigr)^2}{\ell^2} .
$$

证明。记 $\Pi_{\le k}$ 为 $\rho$ 的前 $k$ 个本征向量张成的谱投影，$\Pi_{>k}=I-\Pi_{\le k}$。$D_\eta(\rho)$ 压缩到 $\Pi_{>k}$ 的像上是 $c\,\Pi_{>k}\rho\Pi_{>k}+\varepsilon\,\Pi_{>k}(\operatorname{diag}\rho)\Pi_{>k}$；由柯西交错定理 $\lambda_{k+j}(D_\eta(\rho))$ 不超过这个压缩的第 $j$ 大本征值，两者都非负，所以 $\sum_{j\ge1}\lambda_{k+j}(D_\eta(\rho))^2$ 不超过压缩的弗罗贝尼乌斯范数的平方，$\lambda_{k+1}(D_\eta(\rho))$ 不超过压缩的最大本征值；$\rho'$ 的本征值是 $\lambda_i(D_\eta(\rho))^2/\ell^2$。用三角不等式分开两项：$\lVert\Pi_{>k}\rho\Pi_{>k}\rVert_F^2=\sum_{i>k}\lambda_i(\rho)^2\le\mathfrak e\theta$，最大本征值不超过 $\mathfrak e$；$\lVert\Pi_{>k}(\operatorname{diag}\rho)\Pi_{>k}\rVert_F^2\le\sum_id_i^2(\Pi_{>k})_{ii}$，而 $\rho$ 与 $\Pi_{\le k}$ 交换，$d_i\le(\Pi_{\le k})_{ii}+\mathfrak e(\Pi_{>k})_{ii}$，所以 $d_i(\Pi_{>k})_{ii}\le(\Pi_{>k})_{ii}\bigl(1-(1-\mathfrak e)(\Pi_{>k})_{ii}\bigr)\le\tfrac1{4(1-\mathfrak e)}$，乘以 $d_i$ 再求和，$\sum_id_i^2(\Pi_{>k})_{ii}\le\operatorname{Tr}\rho/(4(1-\mathfrak e))=\mathfrak p^2$；它的最大本征值不超过 $\min(\max_id_i,\mathfrak p)\le\min(1,\mathfrak p)$。

**引理 L5（对 $c$ 的单调与拟凸）。** (a) $\mathcal M_c(U)$ 对 $c$ 不减、对 $U\in[0,\tfrac12]$ 递增；$\mathcal K_c$ 对 $c$ 不减，因为 $c+\varepsilon\iota=1-\varepsilon(1-\iota)$、$\iota\le1$。(b) 固定 $U\in(0,1)$ 与 $0\le\iota\le1$，$\mathcal M_c(U)/(c+\varepsilon\iota)^2$ 作为 $\varepsilon\in[0,1)$ 的函数先减后增，所以在一个区间上的最大值在端点取到：它的导数是 $2U\bigl[(1-\iota)-(1-U)(1-\varepsilon\iota)\bigr]$ 除以 $(1-\varepsilon(1-\iota))^3>0$，方括号对 $\varepsilon$ 不减。(c) 引理 L3 的右边是 $c^2$ 的分式线性函数，分母为正，所以区间上的最小值在端点取到；它的分子对 $T_1$ 与 $U$ 不减，分母对 $U$ 递增。(d) 引理 L4 的右边对 $\theta$、$\mathfrak e$、$\mathfrak p$ 不减、对 $\ell$ 不增；若 $\mathfrak p\ge\sqrt{\mathfrak e\theta}$ 且 $\min(1,\mathfrak p)\ge\mathfrak e$，它对 $c$ 不增（对 $c$ 的导数是 $\sqrt{\mathfrak e\theta}-\mathfrak p$ 与 $\mathfrak e-\min(1,\mathfrak p)$ 的正倍数）。

**阶梯判据（手工推导）。** 固定 $k\in\{2,3\}$、$0<c_a\le c_b<1$ 与 $r>0$。设下面的有限数据满足六个条件：

1. $U_{\mathrm{lo}}\le\tfrac15$，$\omega_{c_a}(U_{\mathrm{lo}})>0$，$\omega_{c_b}(U_{\mathrm{lo}})>0$。
2. $k/(1+r)\le U_{\mathrm{hi}}\le\tfrac12$，$c_a(1+c_a)\ge2U_{\mathrm{hi}}$；格点 $U_{\mathrm{lo}}=U^{(0)}<U^{(1)}<\dots<U^{(j_{\max})}=U_{\mathrm{hi}}$，格子 $\mathcal I_j=[U^{(j)},U^{(j+1)}]$。
3. $\mathfrak g_{\min}>0$ 与 $\ell_*>0$：对每个 $c\in[c_a,c_b]$ 与每个 $U\in[U_{\mathrm{lo}},U_{\mathrm{hi}}]$、$T_1\ge\mathfrak g_{\min}U$ 的态，$\ell\ge\ell_*$。
4. $\theta_0=\mathfrak e_0=0$；$n<n_{\max}$ 时 $\theta_{n+1},\mathfrak e_{n+1}$ 是引理 L4 的右边在 $\theta=\theta_n$、$\mathfrak e=\mathfrak e_n$、$\operatorname{Tr}\rho=k+\theta_n$、$\ell=\ell_*$、$c=c_a$ 处的值；每个 $\mathfrak e_n<1$，引理 L5 (d) 的两个条件成立。
5. 门槛表 $\mathfrak g_{n,j}\in[\mathfrak g_{\min},\infty]$（$0\le n\le n_{\max}$，$0\le j<j_{\max}$），记 $\hat{\mathfrak g}_n(x)=\max\{\mathfrak g_{n,i}:U^{(i)}\le x\}$。对每个有限的 $\mathfrak g_{n,j}$，$\mathcal U^+_{n,j}$ 是引理 L2 的右边在 $c\in[c_a,c_b]$、$U\in\mathcal I_j$、$0\le\gamma_2\le U$、$T_1\ge\mathfrak g_{n,j}U$ 上的一个上界，$\mathcal V^-_{n,j}$ 是引理 L3 的右边（$\theta=\theta_n$）在同一范围上的一个下界；要求 $\mathcal U^+_{n,j}<U_{\mathrm{lo}}$，或者 $n<n_{\max}$、$\mathcal U^+_{n,j}<U_{\mathrm{hi}}$ 且 $\mathcal V^-_{n,j}\ge\hat{\mathfrak g}_{n+1}(\mathcal U^+_{n,j})$。
6. $\max_j\mathfrak g_{0,j}\le r$。

则对每个 $c\in[c_a,c_b]$，$r^{(k)}_{\mathrm{best}}(c)\le r$。

证明。$\omega_c$ 对 $c$ 是一次的、对 $U$ 在 $[0,\tfrac15]$ 上递减（J.5.13 第 8 节），所以由条件 1，区间上 $U_c(c)>U_{\mathrm{lo}}$，某拍 $U_n<U_{\mathrm{lo}}$ 时由定理 U 第一份胜出。取秩至多 $k$、权重之比 $r_0>r$ 的初态与任一条门序列，每拍以 $\Lambda=1$ 归一。由引理 5，$\operatorname{Tr}\rho_0\le k$，所以 $U_0=\operatorname{Tr}\rho_0/(1+r_0)<k/(1+r)\le U_{\mathrm{hi}}$。只要还没有 $U_n<U_{\mathrm{lo}}$，就对 $n$ 归纳：$U_n$ 落在某个格子 $\mathcal I_j$ 里，$T_{1,n}\ge\mathfrak g_{n,j}U_n$，$\rho_n$ 的尾不超过 $\theta_n$，$\lambda_{k+1}(\rho_n)\le\mathfrak e_n$。$n=0$ 由条件 6 与秩。由第 $n$ 拍推第 $n+1$ 拍：$c(1+c)\ge c_a(1+c_a)\ge2U_{\mathrm{hi}}\ge2U_n$，引理 L2、L3 给出 $U_{n+1}\le\mathcal U^+_{n,j}$ 与 $T_{1,n+1}/U_{n+1}\ge\mathcal V^-_{n,j}$。若 $\mathcal U^+_{n,j}<U_{\mathrm{lo}}$，已经胜出；否则 $n<n_{\max}$ 且 $U_{n+1}<U_{\mathrm{hi}}$，若又 $U_{n+1}\ge U_{\mathrm{lo}}$，它所在格子 $\mathcal I_i$ 的左端 $U^{(i)}\le U_{n+1}\le\mathcal U^+_{n,j}$，所以 $\mathfrak g_{n+1,i}\le\hat{\mathfrak g}_{n+1}(\mathcal U^+_{n,j})\le\mathcal V^-_{n,j}\le T_{1,n+1}/U_{n+1}$。尾：$\mathfrak g_{n,j}\ge\mathfrak g_{\min}$，由条件 3 这一拍 $\ell\ge\ell_*$，又 $\operatorname{Tr}\rho_n\le k+\theta_n$，由引理 L4 与 L5 (d) 尾的界在 $\ell=\ell_*$、$c=c_a$ 处最坏，即 $\theta_{n+1},\mathfrak e_{n+1}$。$n=n_{\max}$ 时条件 5 只允许第一种情形，所以至迟第 $n_{\max}+1$ 拍有 $U<U_{\mathrm{lo}}$，第一份胜出。

门槛随 $U$ 变，$U$ 越接近 $U_c(c)$ 允许的比值越低，所以叫阶梯。一拍之后只知道 $U_{n+1}\le\mathcal U^+_{n,j}$，不知道它落在哪个格子，而门槛对 $U$ 不一定单调，所以要对左端不超过 $\mathcal U^+_{n,j}$ 的全部格子取门槛的最大值。秩只在第 $0$ 拍进入（$\operatorname{Tr}\rho_0\le k$、尾为零）；此后离秩 $k$ 有多远由 $\theta_n$ 控制，引理 L3 的 $2\theta$ 项是付出的代价。

**$\ell_*$ 怎样取（手工推导）。** $\ell_*$ 只用在尾的递推里；引理 L4 的 $\ell$ 是这一拍真实的最大本征值，单独出现在分母上，所以 $\ell_*$ 必须对条件 3 里的每个态都是下界。把 $\gamma_2\in[0,U_{\mathrm{hi}}]$ 切成小盒，设 $\gamma_2\in[\gamma^-,\gamma^+]$：

1. $\ell\ge c+\varepsilon\min\bigl(1,\sum_i\pi_id_i\bigr)$，且 $\ell\ge\bar d_1\ge\tfrac14T_1$（J.5.13 第 8 节定理 U 证明的 (ii) 与 (N1)）。
2. 第二份：$d_j\ge\pi_j$，所以 $\sum_{j\in2}\pi_jd_j\ge\sum_j\pi_j^2\ge\tfrac14\gamma_2^2\ge\tfrac14(\gamma^-)^2$。
3. 第一份：引理 L1 (a)，$\sum_{i\in1}\pi_id_i\ge\mathcal E(\gamma_1,T_1-\gamma_1,\bar d_1)$。
4. $\gamma_2\le U$，所以 $T_1\ge\mathfrak g_{\min}U\ge T_{\mathrm{lo}}:=\mathfrak g_{\min}\max(U_{\mathrm{lo}},\gamma^-)$；又 $\gamma_1\ge1-\gamma^+$，$T_1-\gamma_1\ge T_{\mathrm{lo}}-1+\gamma^-$（截在 $0$）。
5. 记 $\underline{\mathcal K}(\bar d)=c+\varepsilon\min\bigl(1,\ \mathcal E(1-\gamma^+,(T_{\mathrm{lo}}-1+\gamma^-)_+,\bar d)+\tfrac14(\gamma^-)^2\bigr)$，它对 $\bar d$ 不增（引理 L1 (c)）。对任一 $\bar d^*\ge\tfrac14T_{\mathrm{lo}}$：真实的 $\bar d_1\le\bar d^*$ 时 $\ell\ge\underline{\mathcal K}(\bar d^*)$，$\bar d_1\ge\bar d^*$ 时 $\ell\ge\bar d^*$；连同 $\ell\ge\tfrac14T_{\mathrm{lo}}$，$\ell\ge\max\bigl(\tfrac14T_{\mathrm{lo}},\ \min(\bar d^*,\underline{\mathcal K}(\bar d^*))\bigr)$。
6. 这个下界对 $c$ 不减，取 $c=c_a$；$\ell_*$ 取全部小盒上的最小值。

引理 L2 把第二份的贡献取成 $\gamma_2U$，是因为那里分子分母随 $\Sigma_2$ 一起变、整体对 $\Sigma_2$ 不减，可以先把 $\Sigma_2$ 推到 $U^2$；这里 $\ell$ 单独在分母上，没有这样的抵消，改取对所有态成立的 $\tfrac14\gamma_2^2$。例如 $\pi_j=d_j=\tfrac14U$ 时 $\sum_{j\in2}\pi_jd_j=\tfrac14U^2<\gamma_2U$；按 $\gamma_2U$ 算出的“$\ell_*$”确实被真实的态打破（第 8 节）。

**证书（计算机辅助的证明，不是形式验证）。** 把 $[\mathrm{fl}(0.6),\,1-2^{-12}]$ 分成 $k=2$ 的 $109$ 个、$k=3$ 的 $110$ 个 $c$ 区间，相邻区间的端点是同一个双精度数，所以首尾相接；$\mathrm{fl}(0.6)$ 是 $0.6$ 的双精度值，不大于 $0.6$，所以覆盖 $[0.6,1-2^{-12}]$。每个区间一张门槛表，至多 $n_{\max}=10$ 拍、$j_{\max}=100$ 个格子；$\mathcal U^+_{n,j}$ 与 $\mathcal V^-_{n,j}$ 在每个格子里把 $\gamma_2$ 切成 $16$ 个小盒，按引理 L1 (c) 与 L5 把各量放到最坏的端点上算出（$\mathcal D$ 用引理 L2 第二句与 $\mathcal D\ge\tfrac14T_1$，$\mathcal E$ 用引理 L1 (b)，$\varpi$ 取什么都不影响正确性）。全部表通过六个条件；目标 $r$ 与 $\max_j\mathfrak g_{0,j}$ 之差的最小值是 $0.0297$（$k=2$，$c\in[0.6256\ldots,0.6356\ldots]$）与 $0.448$（$k=3$，$c\in[0.6040\ldots,0.6140\ldots]$）。

用精确的有理数核对：对每个区间里的每个 $c$，目标 $r\le9-1.99(1-c)$（$k=2$）、$r\le14-8.99(1-c)$（$k=3$）；按系数 $2$、$9$ 核对，有的区间会因端点的舍入差出 $10^{-15}$ 量级，所以陈述取 $1.99$、$8.99$。另有 $12$ 张点表，各在含十进制 $c$、宽两个双精度间距的区间上核对写出的十进制 $r$。

证书由两套各自独立写成的程序核对：一套用硬件定向舍入的区间算术建表并核对（它的 $\ell_*$ 少用第 4 步的 $T_1\ge\mathfrak g_{\min}\gamma_2$ 与第 5 步的 $\ell\ge\tfrac14T_{\mathrm{lo}}$，略低，同样是有效的下界），一套用精确的有理数重核全部 $231$ 张表（$\ell_*$ 按上面六步重算；其中 $k=2$、$c=0.7,\ 0.9$ 的两张点表把 $U_{\mathrm{hi}}$ 与最后一个格点换成不小于 $2/(1+r)$ 的下一个双精度数之后，只由这一套核对），另有用 Python 分数写的第三份实现核了其中 $68$ 张。两套程序共用的是同一套一拍界与对 $c$ 的单调、拟凸、分式线性性质，即引理 L1 至 L5；它们是手工推导，若有错，几套程序会一起错。程序与门槛表不收进书库。

点证书给出（$c=0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95$）$r^{(2)}_{\mathrm{best}}(c)\le8.00,\ 8.10,\ 8.21,\ 8.33,\ 8.56,\ 8.73$，$r^{(3)}_{\mathrm{best}}(c)\le9.20,\ 9.87,\ 10.49,\ 11.17,\ 12.09,\ 12.79$，在 $c\ge0.6$ 的各点都比区间结论紧。$c=0.5$ 时两者都不如 J.5.13 第 7 节的 $r_{\mathrm{cmp}}(0.5)=5.96562$，$c=0.6$ 时 $k=3$ 不如第 1 段的 $8.4646$；其余各点都小于 $k/U_c(c)-1$，例如 $c=0.8$、$k=2$ 时后者是 $9.9544$，$c=0.95$、$k=3$ 时是 $14.3126$。

## 对数项的系数

**逼近 $5k-1$ 的速率：系数为 $2k(k-1)$ 的上界（手工推导）。** 上面的上界用最大本征向量量每拍的损失，系数只到 $c_k$；改用一个不看本征向量的量，系数可以做到 $2k(k-1)$，代价是适用范围不显式。对 $k\in\{2,3\}$，存在 $\varepsilon_0>0$，使 $0<\varepsilon<\varepsilon_0$ 时

$$
r^{(k)}_{\mathrm{best}}(1-\varepsilon)\ \le\ 5k-1-2k(k-1)\,\varepsilon\log_2\frac1\varepsilon+\hat C_k\,\varepsilon,\qquad \hat C_2=53,\quad \hat C_3=121 .
$$

连同下界，$0<\varepsilon<\varepsilon_0$ 时 $-C_k'\,\varepsilon\le r^{(k)}_{\mathrm{best}}(1-\varepsilon)-\bigl(5k-1-2k(k-1)\,\varepsilon L\bigr)\le\hat C_k\,\varepsilon$，即 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)=5k-1-2k(k-1)\,\varepsilon L+O(\varepsilon)$，与 $k=4$ 的 $19-24\,\varepsilon L+O(\varepsilon)$ 同一形式。$\varepsilon_0$ 随 $k$ 变，与 J.5.15 第 4 节的 $\varepsilon_0$ 不同，也没有显式的值，原因同 J.5.15 第 4 节「系数 $24$ 的证明」：形状的误差 $\Phi$ 只有 $(\varepsilon L)^{1/5}$ 的量级。带显式范围的上界仍是上面系数为 $c_k$ 的那条。两侧的常数中，下界一侧的 $C_k'=4.523$、$7.205$ 在 $\varepsilon\to0$ 时降到 $C_k$ 加周期项（第 3 节），上界一侧的 $\hat C_k=53$、$121$ 只说明余项是 $O(\varepsilon)$，不是它的精确值。

想法。最大本征向量 $v$ 可以在最大本征值与填充的本征值张成的近简并空间里转动、躲开填充，所以用 $v$ 量出的损失率只有引理 6 的 $\tfrac12\mathfrak h_k$。改为沿 J.5.15 第 4 节「亏量小的一拍」定出的第二份方向 $\mathbf b$ 来量：

$$
\hat U=U\,\frac{\langle\mathbf b,\rho\mathbf b\rangle}{\lVert\rho\mathbf b\rVert^2},\qquad \mathfrak m_{\mathbf b}=\langle\mathbf b,(\rho-\rho^2)\mathbf b\rangle=\langle\mathbf b,\rho\mathbf b\rangle-\lVert\rho\mathbf b\rVert^2\ \ge\ 0 .
$$

$\hat U$ 不随态的正数倍改变，$\hat U\ge U$，$\hat U-U=U\,\mathfrak m_{\mathbf b}/\lVert\rho\mathbf b\rVert^2$；$\mathbf b$ 在第二份里，所以 $\mathfrak m_{\mathbf b}\le\mathfrak m_2$。$\hat U$ 只用 $\rho\mathbf b$，不用本征向量，每拍至少损失 $2\varepsilon\mathfrak W$（引理 8；$\mathfrak W$ 是把 $\mathfrak w$ 里的 $v$ 换成单位向量 $\rho\mathbf b/\lVert\rho\mathbf b\rVert$ 得到的量），而在三个顶点标架里都有 $\mathfrak W\ge\tfrac{k-1}{25}$ 减去小量（引理 7），即这一族的损失率 $\tfrac{2(k-1)}{25}$。代价挪到了起点：$\hat U_0$ 可能比 $U_0$ 大。秩至多 $k$ 的初态在此后约 $\log_2\tfrac1{\mathfrak s_k+2\varepsilon}$ 拍里都有清楚的谱隙（引理 9），于是 $\mathfrak m_{\mathbf b}$ 每拍几乎翻倍（引理 10）；单拍的 $\mathfrak m_2$ 又被 $U$ 的总预算封顶，所以起点的差只能是 $O(\varepsilon)$（引理 11），从第 $0$ 拍起就可以用 $\hat U$ 的损失率。

**骨架。** 固定 $k\in\{2,3\}$。本段设 $0<\mathfrak r\le2k(k-1)\,\varepsilon L$（与上面合账的 $\mathfrak r$ 不同），有一个秩至多 $k$、权重之比 $r_0>5k-1-\mathfrak r$ 的初态与一条门序列，使第一份不胜出；由定理 U 与 (g)，对每个 $n$ 有 $U_n\ge U_c(c)>\underline U_c$。要证 $\varepsilon$ 充分小时 $\mathfrak r>2k(k-1)\,\varepsilon L-\hat C_k\,\varepsilon$。$C,C_\star,\mathfrak y,H,\chi,\Phi$ 的用法同 J.5.15 第 4 节「系数 $24$ 的证明」（$C_\star$ 在这里随 $k$ 变，对固定的 $k$ 无妨）。

1. *初态（秩只通过初态用到：这里与引理 9）。* 上面合账第 1 步的两个不等式照样成立：$U_0-\underline U_c<\frac{\mathfrak r/5-\mathfrak s_k}{5k-\mathfrak r}+\mathfrak t$，$T_{1,0}>(5k-1-\mathfrak r)\,\underline U_c$。由 $U_0\ge\underline U_c$，第一式给出 $\mathfrak s_k<\tfrac15\mathfrak r+(5k-\mathfrak r)\,\mathfrak t\le C\varepsilon L$；由引理 5，$\mathfrak m_{1,0}$、$\mathfrak m_{2,0}$ 与 $\lvert U_0-\tfrac15\rvert$ 都不超过 $C\varepsilon L$。这正是 J.5.15 第 4 节「第一拍」要提供的东西，所以不需要 (a)。
2. *J.5.15 第 4 节原样可用的部分。* J.5.15 第 4 节的 (d)(h)(i)(j)(k) 只用到 $0\le\rho\le I$、$\rho v=v$ 与一拍的形式（(d) 另用 $T_{1,0}\le4$，(i) 另用 $U\le\tfrac14$，(k) 另用 $0.19\le U\le\tfrac14$ 与 $\mathfrak d\le\chi$），不用秩，不用 $T_1$ 接近 $\tfrac{19}5$，也不用 (a)(l)(m)；所以那里的「$U$ 留在 $\tfrac15$ 附近」「亏量小的一拍」与「参数」原样成立，归纳要的初值 $\lvert U_0-\tfrac15\rvert\le C\varepsilon L$ 由第 1 步给出。于是对 $n\le H$ 有 $\lvert U_n-\tfrac15\rvert\le C\varepsilon L$，$\sum_{n<H}\mathfrak m_{2,n}\le C_\star\varepsilon L$；有向量 $\mathbf a,\mathbf b$ 使那里的形状不等式 $\lVert D_n-\tfrac15\mathbf b\mathbf b^{\!\top}\rVert+\lVert B_n-\tfrac25\mathbf a\mathbf b^{\!\top}\rVert\le\Phi$ 对 $0\le n\le H$ 成立，其中 $\mathbf b$ 是一个顶点标架 $\mathcal F$ 的向量，$\mathbf a$ 在 $\mathcal F$ 里各分量都是 $\pm\tfrac12$，因而是另一个顶点标架的向量或它的反向，记这个标架为 $\mathcal G$，第三个为 $\mathcal H$（与拍数 $H$ 无关）。取 $\mathfrak y=(\varepsilon L)^{1/5}$、$\chi=2C_\star\mathfrak y^4$，则 $\Phi\le C(\varepsilon L)^{1/5}$，并且 $\Phi\,\varepsilon L$、$\varepsilon^2L^2$ 与 $\varepsilon\sqrt{L\cdot\varepsilon L}$ 都是 $o(\varepsilon)$；下面写成 $o(\varepsilon)$ 的余项都只依赖 $\varepsilon$（与初态和门序列无关），除以 $\varepsilon$ 后在 $\varepsilon\to0$ 时趋于零：除了这几种量的常数倍，还有引理 11 里的 $\Phi\varepsilon$、$\mathfrak x\varepsilon$ 与 $\varepsilon/L$。
3. *填充在场的拍。* $\mathfrak b\le\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}\le C\varepsilon L$。照上面合账第 2 步取 $\mathfrak N=\lfloor\log_2\tfrac1{8\mathfrak b}\rfloor$，于是 $2^{\mathfrak N}\mathfrak b\le\tfrac18$，$\mathfrak N\ge-\log_2\mathfrak b-4$，$\varepsilon$ 小时 $1\le\mathfrak N\le L\le H$。由 (d)(e)，$n\le\mathfrak N$ 时 $T_{1,n}\ge T_{1,0}-(2^n-1)\,\mathfrak b-2\varepsilon n\ge k-\tfrac15-2^n\mathfrak b-C\varepsilon L$。

**引理 7（三个顶点标架里的 $\mathfrak W$）。** 把 $\mathfrak w$ 里的 $v$ 换成单位向量 $\rho\mathbf b/\lVert\rho\mathbf b\rVert$，记所得的量为 $\mathfrak W=U\sum_i\langle\mathbf f_i,\rho\mathbf b\rangle^2d_i/\lVert\rho\mathbf b\rVert^2-\Sigma_2$（$\mathbf f_i$ 是当拍八格的标架向量）。在骨架的形状下（$n\le H$），不论当拍用哪个顶点标架，$\mathfrak W$ 都不小于 $\tfrac1{25}\bigl(T_1-\tfrac45\bigr)$（$\mathcal F$）、$\tfrac3{25}$（$\mathcal G$）、$\tfrac1{25}\bigl(T_1-\tfrac15\bigr)$（$\mathcal H$）减去 $C\Phi$。证明。$\rho\mathbf b=(B\mathbf b,D\mathbf b)$，形状给出 $\lVert B\mathbf b-\tfrac25\mathbf a\rVert\le\Phi$、$\lVert D\mathbf b-\tfrac15\mathbf b\rVert\le\Phi$，所以 $\langle\mathbf b,\rho\mathbf b\rangle$ 与 $\lVert\rho\mathbf b\rVert^2$ 都在 $\tfrac15\pm C\Phi$ 里，单位向量 $\rho\mathbf b/\lVert\rho\mathbf b\rVert$ 离 $\bigl(\tfrac2{\sqrt5}\mathbf a,\tfrac1{\sqrt5}\mathbf b\bigr)$ 不超过 $C\Phi$；第二份的对角元满足 $\lvert d_j-\tfrac15\langle\mathbf f_j,\mathbf b\rangle^2\rvert\le\Phi$，第一份 $0\le d_i\le1$，又 $\lvert U-\tfrac15\rvert\le C\varepsilon L\le\Phi$。下面各式都省去 $C\Phi$。当拍用 $\mathcal F$：$\mathbf a$ 的各分量是 $\pm\tfrac12$，第一份每格分到的权重都是 $\tfrac15$，贡献不小于 $\tfrac15T_1$，与 $A$ 怎样填无关；第二份集中在 $\mathbf b$ 那一格，贡献 $\tfrac1{25}$；$\Sigma_2\le\tfrac1{25}$；合起来是 $\tfrac15\bigl(\tfrac15T_1+\tfrac1{25}\bigr)-\tfrac1{25}$。用 $\mathcal G$：第一份集中在 $\mathbf a$ 那一格，$\rho\ge0$ 在 $(\mathbf a,\mathbf b)$ 上的 $2\times2$ 主子式给出 $\langle\mathbf a,A\mathbf a\rangle\langle\mathbf b,D\mathbf b\rangle\ge\langle\mathbf a,B\mathbf b\rangle^2$，所以 $\langle\mathbf a,A\mathbf a\rangle\ge\tfrac45-C\Phi$；$\mathbf b$ 在 $\mathcal G$ 里各分量是 $\pm\tfrac12$，第二份四格都约为 $\tfrac1{20}$，$\Sigma_2\le\tfrac1{100}$；合起来是 $\tfrac15\bigl(\tfrac{16}{25}+\tfrac1{100}\bigr)-\tfrac1{100}=\tfrac3{25}$。用 $\mathcal H$：$\mathbf a$、$\mathbf b$ 在 $\mathcal H$ 里各分量都是 $\pm\tfrac12$，第一份同 $\mathcal F$，第二份同 $\mathcal G$。三个顶点标架两两互无偏，所以只有这三种情形（同 J.5.15 第 4 节的 (m)）。$k=4$、$T_1=\tfrac{19}5$ 时三个值是 $\tfrac3{25},\tfrac3{25},\tfrac{18}{125}$，正是 (m) 的三个主项：那里用 $v$，这里用 $\rho\mathbf b$，在族的形状上两者相同；这里的界与第一份怎样填无关，所以秩小于四时照样成立。由骨架第 3 步，$n<\mathfrak N$ 时三者中最小的是 $\mathcal F$ 的那个，$\mathfrak W_n\ge\tfrac1{25}\bigl(k-1-2^n\mathfrak b\bigr)-C\Phi>0$。

**引理 8（$\hat U$ 的一拍）。** 在骨架的形状下（$n\le H$，$\Phi$ 与 $\varepsilon$ 足够小），若 $\mathfrak W\ge0$，则

$$
\hat U'\ \le\ \hat U-2\varepsilon\,\mathfrak W+C\bigl(\Phi\,\mathfrak m_2+\varepsilon\sqrt{\mathfrak m_2}+\varepsilon\,\mathfrak m_2+\varepsilon^2\bigr).
$$

证明。$\hat U$ 不随数乘改变，所以 $\hat U'=\operatorname{Tr}(\Pi_2\hat\rho^{\,2})\,\langle\mathbf b,\hat\rho^{\,2}\mathbf b\rangle/\langle\mathbf b,\hat\rho^{\,4}\mathbf b\rangle$，其中 $\ell^2\operatorname{Tr}(\Pi_2\hat\rho^{\,2})=c^2(U-\mathfrak m_2)+(1-c^2)\Sigma_2$（J.5.13 的「一拍后两份的迹」）。第一步不需要本征向量：柯西—施瓦茨不等式 $\langle\rho\mathbf b,\hat\rho^{\,2}\mathbf b\rangle^2\le\lVert\rho\mathbf b\rVert^2\lVert\hat\rho^{\,2}\mathbf b\rVert^2$ 给出 $\langle\mathbf b,\hat\rho^{\,2}\mathbf b\rangle/\langle\mathbf b,\hat\rho^{\,4}\mathbf b\rangle\le\lVert\rho\mathbf b\rVert^2\lVert\hat\rho\mathbf b\rVert^2/\langle\rho\mathbf b,\hat\rho^{\,2}\mathbf b\rangle^2$。把 $\ell\hat\rho=c\rho+\varepsilon\operatorname{diag}\rho$ 代入右边，$\ell$ 在比与迹之间相消；又 $c^2(U-\mathfrak m_2)+(1-c^2)\Sigma_2=c^2\bigl(U-\mathfrak m_2+(\tfrac{2\varepsilon}c+\tfrac{\varepsilon^2}{c^2})\Sigma_2\bigr)$。按 $\varepsilon$ 展开到一阶，右边的比是 $\lVert\rho\mathbf b\rVert^4/\langle\mathbf b,\rho^3\mathbf b\rangle^2$ 乘以 $1+\tfrac{2\varepsilon}c\bigl(\tfrac{\langle\rho\mathbf b,(\operatorname{diag}\rho)\mathbf b\rangle}{\lVert\rho\mathbf b\rVert^2}-\tfrac{\langle\rho^2\mathbf b,(\operatorname{diag}\rho)\mathbf b\rangle}{\langle\mathbf b,\rho^3\mathbf b\rangle}\bigr)-\tfrac{2\varepsilon}c\,\mathfrak o_{\mathbf b}$，再加 $O(\varepsilon^2)$，其中 $\mathfrak o_{\mathbf b}=\sum_i\langle\mathbf f_i,\rho\mathbf b\rangle^2d_i/\langle\mathbf b,\rho^3\mathbf b\rangle$。最后一项给出主项 $-\tfrac{2\varepsilon}c\hat U\mathfrak o_{\mathbf b}$，$\Sigma_2$ 一项给出 $+\tfrac{2\varepsilon}c\Sigma_2$，合起来是 $\hat U'\le\hat U-\tfrac{2\varepsilon}c\bigl(\hat U\,\mathfrak o_{\mathbf b}-\Sigma_2\bigr)$ 加上两项误差与 $C\varepsilon^2$。一项误差是中间括号里的差，它在 $\rho(\rho\mathbf b)=\rho\mathbf b$ 时为零，量的是 $\rho\mathbf b$ 离本征向量多远：它不超过 $C\varepsilon$ 乘以 $\rho(\rho\mathbf b)$ 到 $\rho\mathbf b$ 的倍数的最小距离（倍数取瑞利商 $\langle\mathbf b,\rho^3\mathbf b\rangle/\lVert\rho\mathbf b\rVert^2$ 时最小）；倍数取 $1$ 时距离的平方是 $\langle\mathbf b,\rho^2(I-\rho)^2\mathbf b\rangle$，而 $\rho^2(I-\rho)^2\le\tfrac14(\rho-\rho^2)$，所以这一项不超过 $C\varepsilon\sqrt{\mathfrak m_{\mathbf b}}\le C\varepsilon\sqrt{\mathfrak m_2}$。另一项是 $\lVert\rho\mathbf b\rVert^4/\langle\mathbf b,\rho^3\mathbf b\rangle^2$ 乘以 $U-\mathfrak m_2$ 与 $\hat U$ 之差，来自平方：零阶项是 $(U-\mathfrak m_2)\lVert\rho\mathbf b\rVert^4/\langle\mathbf b,\rho^3\mathbf b\rangle^2$，由 $\lVert\rho\mathbf b\rVert^4\le\langle\mathbf b,\rho\mathbf b\rangle\langle\mathbf b,\rho^3\mathbf b\rangle$，它不超过 $(U-\mathfrak m_2)\langle\mathbf b,\rho\mathbf b\rangle^2/\lVert\rho\mathbf b\rVert^4=\hat U\,\frac{1-\mathfrak m_2/U}{1-\mathfrak m_{\mathbf b}/\langle\mathbf b,\rho\mathbf b\rangle}$；$U-\langle\mathbf b,D\mathbf b\rangle$ 是 $D$ 在与 $\mathbf b$ 正交的三维上的迹，不超过 $3\Phi$，又 $\mathfrak m_{\mathbf b}\le\mathfrak m_2$，所以它不超过 $\hat U(1+C\Phi\,\mathfrak m_2)$。零阶项可能略大于 $\hat U$：平方这一步对 $\hat U$ 不一定有利，但至多不利 $C\Phi\,\mathfrak m_2$。$(1-c^2)\Sigma_2$ 一项同样处理。最后，$\hat U\ge U$ 与 $\langle\mathbf b,\rho^3\mathbf b\rangle\le\lVert\rho\mathbf b\rVert^2$ 给出 $\hat U\,\mathfrak o_{\mathbf b}-\Sigma_2\ge\mathfrak W\ge0$，而 $\tfrac{2\varepsilon}c\ge2\varepsilon$。

**引理 9（谱隙）。** 设 $0<\varepsilon\le\tfrac1{10}$，$0\le\rho_0\le I$，$\lambda_{\max}(\rho_0)=1$，$\operatorname{rank}\rho_0\le k$，$\mathfrak s_k=k-\operatorname{Tr}\rho_0$；记 $\lambda_i(\cdot)$ 为第 $i$ 大的本征值。对任意一列标准正交的八格（不必是顶点标架），每个 $n\ge0$ 有

$$
\lambda_{k+1}(\rho_n)\ \le\ 2\varepsilon^2,\qquad 1-\lambda_k(\rho_n)\ \le\ 2^n\,(\mathfrak s_k+2\varepsilon).
$$

证明。$0\le\operatorname{diag}\rho\le I$，所以由外尔不等式 $c\lambda_i(\rho)\le\lambda_i\bigl(D_\eta(\rho)\bigr)\le c\lambda_i(\rho)+\varepsilon$；取 $i=1$ 得 $c\le\ell\le1$；又 $\lambda_i(\rho')=\lambda_i\bigl(D_\eta(\rho)\bigr)^2/\ell^2$。上段：$\lambda_k(\rho')\ge c^2\lambda_k(\rho)^2$，所以 $1-\lambda_k(\rho')\le2\bigl(1-\lambda_k(\rho)\bigr)+2\varepsilon$，即 $1-\lambda_k+2\varepsilon$ 每拍至多翻倍；初态 $1-\lambda_k(\rho_0)\le\sum_{i\le k}\bigl(1-\lambda_i(\rho_0)\bigr)=\mathfrak s_k$。下段：$\lambda_{k+1}(\rho')\le\bigl(\lambda_{k+1}(\rho)+\varepsilon/c\bigr)^2$，$\lambda_{k+1}(\rho_0)=0$；若 $\lambda_{k+1}(\rho)\le2\varepsilon^2$，则 $\lambda_{k+1}(\rho')\le\varepsilon^2\bigl(2\varepsilon+\tfrac1{1-\varepsilon}\bigr)^2$，括号的平方随 $\varepsilon$ 递增，在 $\tfrac1{10}$ 处是 $\tfrac{3481}{2025}<2$。下段的界靠的是去相干在平方之前：每拍漏出的 $O(\varepsilon)$ 经平方变成 $O(\varepsilon^2)$。

**引理 10（缺陷的一拍）。** 设 $0\le\rho\le I$，$\lambda_{\max}(\rho)=1$，$0<\varepsilon\le\tfrac1{10}$，$\mathbf b$ 是任一单位向量，$\mathfrak m_{\mathbf b}$ 照上面定义。则一拍之后

$$
\mathfrak m_{\mathbf b}(\rho')\ \ge\ \langle\mathbf b,(\rho^2-\rho^4)\mathbf b\rangle-\frac{2\varepsilon}\ell\bigl(\lVert\rho\mathbf b\rVert^2+\lVert(\rho-\rho^3)\mathbf b\rVert\bigr)-\frac{7\varepsilon^2}{\ell^2} .
$$

证明。照 J.5.15 第 4 节的 (e)，$\hat\rho-\rho=\tfrac\varepsilon\ell K$，$K=\operatorname{diag}\rho-\tfrac{\ell-c}\varepsilon\,\rho$，而 $0\le\ell-c\le\varepsilon$，所以 $-I\le K\le I$。$\mathfrak m_{\mathbf b}(\rho')=\lVert\hat\rho\mathbf b\rVert^2-\lVert\hat\rho^{\,2}\mathbf b\rVert^2$。展开：$\lVert\hat\rho\mathbf b\rVert^2\ge\lVert\rho\mathbf b\rVert^2+\tfrac{2\varepsilon}\ell\langle\rho\mathbf b,K\mathbf b\rangle$；$\lVert\hat\rho^{\,2}\mathbf b\rVert^2\le\langle\mathbf b,\rho^4\mathbf b\rangle+\tfrac{2\varepsilon}\ell\bigl(\langle\rho^3\mathbf b,K\mathbf b\rangle+\langle\rho^2\mathbf b,K\rho\mathbf b\rangle\bigr)+\tfrac{7\varepsilon^2}{\ell^2}$，二阶以上各项合计不超过 $\tfrac{523}{81}\cdot\tfrac{\varepsilon^2}{\ell^2}$（用 $\tfrac\varepsilon\ell\le\tfrac\varepsilon c\le\tfrac19$）。两式相减，一阶项是 $\tfrac{2\varepsilon}\ell$ 乘以 $\langle(\rho-\rho^3)\mathbf b,K\mathbf b\rangle-\langle\rho^2\mathbf b,K\rho\mathbf b\rangle$：前者不小于 $-\lVert(\rho-\rho^3)\mathbf b\rVert$；后者里 $\langle\rho^2\mathbf b,K\rho\mathbf b\rangle\le\langle\rho^2\mathbf b,(\operatorname{diag}\rho)\,\rho\mathbf b\rangle\le\lVert\rho^2\mathbf b\rVert\,\lVert\rho\mathbf b\rVert\le\lVert\rho\mathbf b\rVert^2$。

**引理 11（起点的差）。** 在骨架的前提下，对每个大于 $\tfrac25$ 的常数，$\varepsilon$ 充分小时 $\mathfrak m_{\mathbf b,0}$ 与 $\hat U_0-U_0$ 都不超过这个常数乘以 $\varepsilon$。若只用第 1 步，$\hat U_0-U_0\le C\,\mathfrak m_{2,0}$ 只是 $O(\varepsilon L)$，会吃掉对数项。所以倒着看：起初的缺陷若比 $\tfrac25\varepsilon$ 大出很多，由于谱分成两段（引理 9），它每拍几乎翻倍、每拍至多少掉约 $\tfrac25\varepsilon$（引理 10），约 $2\log_2L$ 拍后就会长到约 $L^2$ 倍，超过 $U$ 的下降给出的总预算 $\sum_n\mathfrak m_{2,n}\le C_\star\varepsilon L$。证明。取 $\mathfrak n=\lceil2\log_2L\rceil$，$\varepsilon$ 小时 $\mathfrak n<H$。由骨架第 1 步 $\mathfrak s_k\le C\varepsilon L$，所以 $\mathfrak x=2^{\mathfrak n}(\mathfrak s_k+2\varepsilon)\le2L^2(C\varepsilon L+2\varepsilon)\to0$；取 $\varepsilon$ 小到使 $3\mathfrak x<1$。由引理 9，$n\le\mathfrak n$ 时 $\rho_n$ 的谱在 $[0,2\varepsilon^2]$ 与 $[1-\mathfrak x,1]$ 这两段里。

1. $\rho^2-\rho^4=(\rho-\rho^2)\,\rho(I+\rho)$；在上段 $\rho(I+\rho)\ge(1-\mathfrak x)(2-\mathfrak x)\ge2-3\mathfrak x>0$，在下段 $\rho-\rho^2\le2\varepsilon^2$。所以 $\langle\mathbf b,(\rho_n^2-\rho_n^4)\mathbf b\rangle\ge(2-3\mathfrak x)\bigl(\mathfrak m_{\mathbf b,n}-2\varepsilon^2\bigr)$。
2. 在两段上 $\rho-\rho^3$ 分别不超过 $2\mathfrak x$ 与 $2\varepsilon^2$，所以 $\lVert(\rho_n-\rho_n^3)\mathbf b\rVert\le2\mathfrak x$（$\mathfrak x\ge4\varepsilon>2\varepsilon^2$）。
3. $\mathbf b$ 在第二份里，所以 $\lVert\rho_n\mathbf b\rVert^2\le\langle\mathbf b,\rho_n\mathbf b\rangle\le U_n\le\tfrac15+C\varepsilon L$。
4. 由引理 10 与 $\ell\ge c$，$\mathfrak m_{\mathbf b,n+1}\ge(2-3\mathfrak x)\,\mathfrak m_{\mathbf b,n}-\bigl(\tfrac25+o(1)\bigr)\varepsilon$，其中 $o(1)$ 由 $\mathfrak x$、$\varepsilon L$ 与 $\varepsilon$ 组成：缺陷每拍几乎翻倍，至多少掉约 $\tfrac25\varepsilon$。
5. 从 $\mathfrak n$ 倒推回 $0$：$\mathfrak m_{\mathbf b,0}\le\bigl(\tfrac25+o(1)\bigr)\varepsilon/(1-3\mathfrak x)+(2-3\mathfrak x)^{-\mathfrak n}\,\mathfrak m_{\mathbf b,\mathfrak n}$（几何级数 $\sum_{j\ge1}(2-3\mathfrak x)^{-j}=1/(1-3\mathfrak x)$，这里用到 $3\mathfrak x<1$）。
6. $\mathfrak m_{\mathbf b,\mathfrak n}\le\mathfrak m_{2,\mathfrak n}\le C_\star\varepsilon L$（骨架第 2 步），$(2-3\mathfrak x)^{-\mathfrak n}\le L^{-2}e^{3\mathfrak x\mathfrak n}$，而 $\mathfrak x\mathfrak n\to0$，所以第二项是 $o(\varepsilon)$。

最后，形状在 $n=0$ 也成立，给出 $\lVert\rho_0\mathbf b\rVert^2\ge(\tfrac25-\Phi)^2+(\tfrac15-\Phi)^2$，所以 $U_0/\lVert\rho_0\mathbf b\rVert^2\le1+C\Phi$，$\hat U_0-U_0=U_0\,\mathfrak m_{\mathbf b,0}/\lVert\rho_0\mathbf b\rVert^2$ 同样不超过 $\bigl(\tfrac25+o(1)\bigr)\varepsilon$。

**合账。** 由骨架第 3 步与引理 7，$n<\mathfrak N$ 时 $\mathfrak W_n\ge\tfrac1{25}\bigl(k-1-2^n\mathfrak b\bigr)-C\Phi>0$，引理 8 适用。把它对 $n<\mathfrak N$ 相加，用 $U_{\mathfrak N}\le\hat U_{\mathfrak N}$、$\sum_{n<\mathfrak N}2^n\mathfrak b\le\tfrac18$、$\sum_n\mathfrak m_{2,n}\le C_\star\varepsilon L$、$\varepsilon\sum_n\sqrt{\mathfrak m_{2,n}}\le\varepsilon\sqrt{L\cdot C_\star\varepsilon L}$ 与引理 11：

$$
U_{\mathfrak N}\ \le\ U_0+\bigl(\tfrac25+\tfrac1{100}\bigr)\varepsilon-\tfrac{2(k-1)}{25}\,\varepsilon\,\mathfrak N+o(\varepsilon).
$$

同上面合账的第 5 步，代入第 1 步与 $\mathfrak N\ge-\log_2\bigl(\mathfrak s_k+\tfrac{8\varepsilon}{1-\varepsilon}\bigr)-4$：右边对 $\mathfrak s_k$ 的导数不超过 $-\tfrac1{5k}+\tfrac{2(k-1)}{25\cdot8\ln2}$，即 $-0.0855\ldots$ 与 $-0.0378\ldots$，所以取 $\mathfrak s_k=0$；再用 $\tfrac{\mathfrak r}{5(5k-\mathfrak r)}=\tfrac{\mathfrak r}{25k}+O(\varepsilon^2L^2)$、$\mathfrak t=\tfrac2{25}\varepsilon+O(\varepsilon^2)$ 与 $\log_2\tfrac{8\varepsilon}{1-\varepsilon}+4=7-L+O(\varepsilon)$，得

$$
0\ \le\ U_{\mathfrak N}-\underline U_c\ <\ \frac{\mathfrak r}{25k}-\frac{2(k-1)}{25}\,\varepsilon L+\varepsilon\Bigl(\frac{14(k-1)}{25}+\frac2{25}+\frac1{100}+\frac25\Bigr)+o(\varepsilon).
$$

括号乘以 $25k$ 是 $\tfrac{105}2$（$k=2$）与 $\tfrac{483}4$（$k=3$）。取 $\mathfrak r=2k(k-1)\,\varepsilon L-\hat C_k\,\varepsilon$（$\varepsilon$ 小时它在 $(0,2k(k-1)\,\varepsilon L]$ 里），右边是 $\varepsilon\bigl(\tfrac{105}2-53\bigr)/50$ 或 $\varepsilon\bigl(\tfrac{483}4-121\bigr)/75$ 加上 $o(\varepsilon)$，$\varepsilon$ 小时为负，矛盾。所以 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)\le5k-1-\mathfrak r$。任何大于 $\tfrac{105}2$、$\tfrac{483}4$ 的常数都可以代替 $53$、$121$；括号里依次是 $\mathfrak N$ 的下界里少掉的 $7$ 拍、$\underline U_c$ 比 $\tfrac15$ 低出的部分、$T_1$ 下降对 $\mathfrak W$ 的影响与起点的差。

**三条合起来。** $k=2,3$ 时 $r^{(k)}_{\mathrm{best}}(1-\varepsilon)=5k-1-2k(k-1)\,\varepsilon L+O(\varepsilon)$，所以 $\lim_{\varepsilon\to0^+}\frac{5k-1-r^{(k)}_{\mathrm{best}}(1-\varepsilon)}{\varepsilon L}=2k(k-1)$，即 $4$ 与 $12$。在显式的范围 $0<\varepsilon\le2^{-12}$ 上已证的是下界与系数为 $c_k$ 的上界，即这个比值夹在 $c_k-\tilde C_k/L$ 与 $2k(k-1)+C_k'/L$ 之间。$k=4$ 时由 $r^{(4)}_{\mathrm{best}}\le r_{\mathrm{best}}$、J.5.15 第 4 节的上界与上面的下界，同样是 $19-24\,\varepsilon L+O(\varepsilon)$。

## 这一族的临界比

**这一族的临界比（下界一侧已证，见第 3 节；上界一侧与精确的一阶项是猜想）。** 这一族的临界比 $\varrho^{(k)}_{\mathrm{crit}}$ 的定义见第 3 节（数值上它是以 $\mathfrak T_k'$ 判不胜出、以 J.5.13 的 $u_*$ 判胜出之间的分界）。它夹在两条已证的界之间：第 3 节的下界，与系数为 $2k(k-1)$ 的上界（$\varrho^{(k)}_{\mathrm{crit}}\le r^{(k)}_{\mathrm{best}}$，所以第 5 节的上界对它也成立，$k=4$ 用 J.5.15 第 4 节）；两侧对数项的系数都是 $2k(k-1)$。第 3 节的下界在 $\varepsilon$ 的一阶上与下面的形式展开一致，它的形状就来自这个展开。照 J.5.15 第 3 节的两个时间尺度，形式地展开这一族里临界的态；记号沿用 J.5.15 第 3 节（$\kappa$、$\mu$、$Z$、$P$），只是坐标由角度 $\phi$ 换成 $\psi=x_0/\delta$（块纯时 $\psi=\cot^2\phi$，$\psi=4$ 对应 $\phi_*$），$1-\kappa$ 是填充的本征值 $x_1$ 与块的本征值 $x_0+\delta$ 之比。到 $\varepsilon$ 的一阶，一拍是

$$
\psi'-\psi=\frac\varepsilon2\,\psi\Bigl((k-1)(1-\kappa)+\frac{\psi-4}{\psi+1}\Bigr),\qquad \kappa'=2\kappa-\frac{k-1}{10}\,\varepsilon ,
$$

后一式取的是 $\psi=4$、$\kappa\to0$ 处的系数（$k=4$ 时就是 J.5.15 第 3 节的 $0.3\,\varepsilon$）。推导：去相干把块 $\bigl(\begin{smallmatrix}x_0&2g\\2g&\delta\end{smallmatrix}\bigr)$ 变成 $\bigl(\begin{smallmatrix}y_0&2cg\\2cg&\delta\end{smallmatrix}\bigr)$，再平方，所以块纯时 $\psi'=(y_0^2+c^2x_0\delta)/(\delta^2+c^2x_0\delta)$；平方后块的行列式是去相干后的行列式的平方，块仍纯到 $O(\varepsilon^2)$；$x_1'=y_1^2$。取 $\kappa_0=\bigl(\tfrac{k-1}{10}+\mu\bigr)\varepsilon$，则 $1-\kappa_n\approx e^{-\mu\varepsilon2^n}$，填充每拍把 $\psi$ 推向第一份 $\tfrac\varepsilon2\psi(k-1)(1-\kappa_n)\approx2(k-1)\varepsilon(1-\kappa_n)$，合计 $2(k-1)\varepsilon Z(\mu\varepsilon)$。填充消失之后 $\psi=4$ 是不稳定的不动点，$\psi-4$ 每拍乘以 $1+\tfrac{2\varepsilon}5$，与 J.5.15 第 3 节的鞍点相同；临界的态恰好停在它上面，所以 $\psi_0\approx4-2(k-1)\varepsilon Z(\mu\varepsilon)$。权重之比 $(k-1)(1-\kappa_0)(\psi_0+1)+\psi_0$ 对 $\psi_0$ 的导数是 $k$，对 $\kappa_0$ 的导数是 $-5(k-1)$，所以它约为 $5k-1-\varepsilon\,\mathcal T(\mu)$，$\mathcal T$ 是第 3 节的函数。第 3 节的定理就是这一步严格的下界一侧：所用的态正是这里的形状，再给角度留 $O(\varepsilon^2)$ 的余量，误差不超过 $\mathfrak K_k\,\varepsilon^2L^2$。对 $\mu$ 取最好的值，猜想是

$$
\varrho^{(k)}_{\mathrm{crit}}(1-\varepsilon)=5k-1-\varepsilon\,\mathcal T_{\min}(\varepsilon)+o(\varepsilon),\qquad \mathcal T_{\min}(\varepsilon)=\inf_{\mu>0}\mathcal T(\mu) .
$$

一阶项要取 $\mathcal T_{\min}$，不是 $\mathcal T(\mu_*)$（形式推导加数值）。在 $\tau=\ln(\mu/\mu_*)$ 上，由第 3 节的展开，$\mathcal T(\mu)$ 等于与 $\mu$ 无关的常数加上 $2k(k-1)$ 乘以 $\tfrac{e^\tau-\tau}{\ln2}+P\bigl(\log_2(\mu\varepsilon)\bigr)+\mathcal Z(\mu\varepsilon)$。光滑部分在 $\tau=0$ 即 $\mu_*$ 处最小，曲率是 $\tfrac{2k(k-1)}{\ln2}$；周期项的斜率是 $2k(k-1)P'/\ln2$，不为零，所以真正的极小点随 $P$ 的相位偏离 $\mu_*$；$\mathcal Z$ 的斜率是 $O(\varepsilon)$。$\varepsilon\to0$ 时到二阶，$\mathcal T(\mu_*)-\mathcal T_{\min}(\varepsilon)\approx k(k-1)P'^2/\ln2\le\mathfrak D_k:=k(k-1)\sup\lvert P'\rvert^2/\ln2$，$\mathfrak D_2\approx2.8\times10^{-10}$，$\mathfrak D_3\approx8.5\times10^{-10}$，$\mathfrak D_4\approx1.7\times10^{-9}$；这只是推导加数值，没有写成严格的界：直接对精确的 $Z$ 求极小，与这个二阶公式的相对差在 $10^{-4}$ 以内（`NUM`，例如 $k=4$、$L=60.25$ 时差是 $1.1497\times10^{-9}$，$L=60$ 时是 $5.416\times10^{-10}$）。所以 $\mathcal T_{\min}=2k(k-1)L+C_k+2k(k-1)P\bigl(\log_2(\mu_*\varepsilon)\bigr)-\bigl(\mathcal T(\mu_*)-\mathcal T_{\min}(\varepsilon)\bigr)+O(\varepsilon)$，括号里的差不小于零、$\varepsilon\to0$ 时不超过约 $\mathfrak D_k$，随 $\log_2\varepsilon$ 的相位周期摆动，不趋于零。把 $\mu$ 固定在 $\mu_*$ 的写法 $5k-1-2k(k-1)\,\varepsilon L-C_k\,\varepsilon-2k(k-1)\,\varepsilon P\bigl(\log_2(\mu_*\varepsilon)\bigr)+o(\varepsilon)$ 因此差一个 $\mathfrak D_k\varepsilon$ 量级、不是 $o(\varepsilon)$ 的周期项；差距小到数值上看不出。

**下界一侧对 $\mathcal T_{\min}$ 也成立（手工推导）。** $\mathcal T$ 连续，$\mu\to0$ 与 $\mu\to\infty$ 时趋于无穷，所以下确界取到；极小点落在 $[0.9,1.1]\mu_*$ 里。理由：在这个区间外 $(e^\tau-\tau-1)/\ln2\ge0.00676$（$\tau=\ln1.1$ 处最小，$\tau=\ln0.9$ 处是 $0.00773$）；$\mu\varepsilon\le6.9$ 时 $\mathcal Z(\mu\varepsilon)\ge\mu\varepsilon-0.38(\mu\varepsilon)^{3/2}\ge0$，而 $\mathcal Z(\mu_*\varepsilon)\le\mu_*\varepsilon(1+0.38\sqrt{\mu_*\varepsilon})\le0.0023$；$P$ 的两个值之差不超过 $2\cdot1.574\times10^{-6}$；所以 $\mathcal T(\mu)-\mathcal T(\mu_*)\ge2k(k-1)(0.00676-0.0023-0.0000032)>0$。$\mu\varepsilon>6.9$ 时 $\mathcal T(\mu)\ge5(k-1)\mu>34\cdot2^L$，远大于 $\mathcal T(\mu_*)$。数值上，区间外 $\mathcal T(\mu)-\mathcal T(\mu_*)$ 的最小值是 $0.0275$、$0.0832$、$0.168$（$\varepsilon=2^{-10}$，`NUM`）。由第 3 节的定理，对每个 $0<\varepsilon\le2^{-10}$，$\varrho^{(k)}_{\mathrm{crit}}(1-\varepsilon)\ge5k-1-\varepsilon\,\mathcal T_{\min}(\varepsilon)-\mathfrak K_k\,\varepsilon^2L^2$。这是逐点的不等式，与第 3 节的推论互不蕴含：一阶项换成了 $\mathcal T_{\min}$，但 $\mathcal Z(\mu\varepsilon)$ 那一项留在 $\mathcal T_{\min}$ 里，没有像推论那样把它的上界并进 $\mathfrak K_k'$，所以 $\varepsilon$ 较大时推论的右边较大，$\varepsilon$ 很小时这一条的右边较大（`NUM`：$k=4$、$\varepsilon=2^{-10},\ 2^{-20},\ 2^{-30}$ 时推论的右边较大）；右边随 $\log_2\varepsilon$ 周期摆动，所以取极限只得到第 3 节那样的下极限，得不到上极限。上界一侧没有证明（第 9 节），所以上面的 $\varrho^{(k)}_{\mathrm{crit}}=5k-1-\varepsilon\,\mathcal T_{\min}+o(\varepsilon)$ 仍是猜想；数值见第 8 节。

$k=4$ 时 $2k(k-1)=24$，$\mu_*$ 与 $C_4$ 逐项就是 J.5.15 第 3 节的 $\mu_*$ 与 $C_0$（$\tfrac{(k-1)^2}2+k(k-1)=\tfrac{33}2$）：J.5.15 第 3 节里对角度的导数 $80$ 乘以每拍的推动 $0.3\,\varepsilon$，在这里成了对 $\psi$ 的导数 $k$ 乘以每拍的推动 $2(k-1)\varepsilon$。最优的 $\kappa_0$ 约为 $\bigl(\tfrac{k-1}{10}+\mu_*\bigr)\varepsilon$，即 $1.2541\ldots\varepsilon$、$1.9312\ldots\varepsilon$、$2.6083\ldots\varepsilon$。已证的 $C_k'$（$4.523$、$7.205$、$5.290$）与 $C_k$ 只差 $2k(k-1)\sup\lvert P\rvert$ 与并进常数的余项 $\mathfrak K_k'\,\varepsilon L^2$；上界一侧的 $\hat C_k$（$53$、$121$）只说明余项是 $O(\varepsilon)$。

## 纯态的门槛

**纯态的下界与极限（手工推导）。** 五槽纯态 $v=(\sqrt{\gamma_1}\,\tfrac12\mathbf 1,\ \sqrt{\gamma_2}\,e_1)$ 在五槽族里是 $a=0$、$h=b=\gamma_1/4$、$\delta=\gamma_2$、$g=\tfrac12\sqrt{\gamma_1\gamma_2}$，权重之比是 $\gamma_1/\gamma_2$；$\delta\ge h$ 与 $g\ge\lvert b\rvert$ 都等价于 $\gamma_1/\gamma_2\le4$。所以权重之比不超过 $4$ 的五槽纯态在 $\mathfrak T$ 里，只用带符号置换的门时第一份不胜出（J.5.13 第 1 节），$r^{(1)}_{\mathrm{best}}(c)\ge4$。连同第 1 节的上界，对每个 $0<c<1$，$4\le r^{(1)}_{\mathrm{best}}(c)\le1/U_c(c)-1$（$0<c\le\tfrac13$ 时左边取等，定理 S），所以 $\lim_{c\to1^-}r^{(1)}_{\mathrm{best}}(c)=4$。权重之比恰为 $4$ 时这是五格等幅的纯态；只用带符号置换的门时当拍的一直是轴行，一拍与五个格的置换可交换，所以永远平局；更一般地，每一拍用同一组按份分开的八格时，纯态的去向由下面的定理 F 完全定出，门槛恰为 $\tfrac15$（推论 F）。门随机时这个对称被半整型的门打破：它的 $\gamma_2=\tfrac15$，由 J.5.15 第 5 节的定理 T（$s=0.3$），$c\to1^-$ 时第一份胜出的概率趋于 $1$；$0<c\le\tfrac13$ 时不用概率：只要有一拍换了标架，第一份就胜出（定理 S）。

第 1 节的上界在 $c\to1^-$ 时是 $1/U_c(1-\varepsilon)-1=4+2\varepsilon+O(\varepsilon^2)$，因为 $U_c(1-\varepsilon)=\tfrac15-\tfrac2{25}\varepsilon+O(\varepsilon^2)$（J.5.13 第 8 节）；它比下界 $4$ 高出 $\varepsilon$ 的一阶。下面的两条定理把这个差压到 $\varepsilon^2$ 阶。

**定理 P（手工推导；常数用精确有理数算出）。** 设 $0<\varepsilon=1-c\le\tfrac1{100}$。若纯初态的 $\gamma_2<\tfrac15-\tfrac72\varepsilon^2$，则第一份对每一条门序列胜出。于是

$$
4\ \le\ r^{(1)}_{\mathrm{best}}(1-\varepsilon)\ \le\ 4+88\,\varepsilon^2\qquad\bigl(0<\varepsilon\le\tfrac1{100}\bigr).
$$

**定理 P′（手工推导）。** 设 $0<\varepsilon\le\tfrac1{100}$。若某一拍的态满足 $\lambda_2\le2\varepsilon^2\Lambda$（$\lambda_2$ 是第二大的本征值）与 $\gamma_2<\tfrac15-\tfrac{13}2\varepsilon^2$，则第一份对每一条门序列胜出。这里不需要秩的假设；后一条可以由 $U<\tfrac15-\tfrac{13}2\varepsilon^2$ 推出，因为 $\gamma_2\le U$（J.5.13 第 8 节「最大本征向量的份额」）。

两条定理的证明对任意一列按份分开的八格（每一拍两份各取一组标准正交基）都成立，门序列是其中的特例：门只产生“两叶 × 当拍行的顶点标架”（J.5「随动坐标里的一拍」）。证明给出的门槛常数 $C_{\mathrm P}(\varepsilon)$ 与权重之比的常数 $C_{\mathrm P}'$ 在 $\varepsilon\to0$ 时趋于 $3$ 与 $75$（下面的常数表）。门槛 $\tfrac15-C_{\mathrm P}\varepsilon^2$ 只在 $C_{\mathrm P}\varepsilon^2<\tfrac15-U_c(c)\approx\tfrac2{25}\varepsilon$ 时比定理 U 的门槛 $U_c(c)$ 强，即约在 $\varepsilon\lesssim\tfrac1{45}$ 时：比值 $\tfrac2{25}\varepsilon/(C_{\mathrm P}(\varepsilon)\varepsilon^2)$ 在 $\varepsilon=\tfrac1{100}$ 处是 $2.43\ldots$（纯初态）与 $1.29\ldots$（$\lambda_2\le2\varepsilon^2$），在 $\varepsilon=\tfrac1{20}$ 处（纯初态）只有 $0.31\ldots$。所以范围取 $\tfrac1{100}$。

**记号与归一。** 本节设 $0<\varepsilon<\tfrac12$（定理里 $\varepsilon\le\tfrac1{100}$）。沿用 J.5.15 第 4 节的归一：$\Lambda=1$，$0\le\rho\le I$，一拍是 $\rho'=\hat\rho^{\,2}$，$\ell\hat\rho=D_\eta(\rho)=c\rho+\varepsilon\operatorname{diag}\rho$，$\ell=\lambda_{\max}\bigl(D_\eta(\rho)\bigr)$，$\operatorname{diag}$ 取在当拍的八格 $\mathbf f_1,\dots,\mathbf f_8$ 上（前四格在第一份，后四格在第二份）。$v$ 是 $\rho$ 的单位最大本征向量，$\pi_i=\langle\mathbf f_i,v\rangle^2$，$\gamma_\alpha=\sum_{i\in\alpha}\pi_i$，$\lambda_2=\lambda_2(\rho)$。另记 $\zeta=\tfrac15-\gamma_2$，$\hat\varepsilon=\varepsilon/c$，$\rho_\perp=\rho-vv^{\!\top}$（J.5.13 第 8 节，$\Lambda=1$）：$\rho_\perp\ge0$，$\rho_\perp v=0$，$\lVert\rho_\perp\rVert=\lambda_2$。

**引理 12（纯态的一拍可以精确求解）。** 设 $v$ 是单位向量，$\mathcal Q=\operatorname{diag}(vv^{\!\top})=\sum_i\pi_i\mathbf f_i\mathbf f_i^{\!\top}$，$\ell_{\mathrm p}=\lambda_{\max}\bigl(D_\eta(vv^{\!\top})\bigr)$，$D_\eta(vv^{\!\top})=c\,vv^{\!\top}+\varepsilon\mathcal Q$。则 $c\le\ell_{\mathrm p}\le1$；$D_\eta(vv^{\!\top})$ 的第二大本征值不超过 $\varepsilon<c$，所以 $\ell_{\mathrm p}$ 是单根；它的单位最大本征向量 $v_{\mathrm p}$ 正比于 $(\ell_{\mathrm p}-\varepsilon\mathcal Q)^{-1}v$，即 $\langle\mathbf f_i,v_{\mathrm p}\rangle^2$ 正比于 $\pi_i\,\Omega(\pi_i)$，$\Omega(x)=(\ell_{\mathrm p}-\varepsilon x)^{-2}$。证明。$\ell_{\mathrm p}\ge\langle v,D_\eta(vv^{\!\top})v\rangle=c+\varepsilon\sum_i\pi_i^2\ge c$，而 $\lVert\varepsilon\mathcal Q\rVert\le\varepsilon$ 给出 $\ell_{\mathrm p}\le c+\varepsilon=1$。由外尔不等式，第二大本征值不超过 $c\,vv^{\!\top}$ 的第二大本征值 $0$ 加上 $\varepsilon$。$\ell_{\mathrm p}\ge c>\varepsilon\ge\varepsilon\pi_i$，所以 $\ell_{\mathrm p}-\varepsilon\mathcal Q$ 正定；本征方程 $D_\eta(vv^{\!\top})w=\ell_{\mathrm p}w$ 就是 $(\ell_{\mathrm p}-\varepsilon\mathcal Q)w=c\langle v,w\rangle v$，$\langle v,w\rangle=0$ 会推出 $w=0$，所以 $w$ 正比于 $(\ell_{\mathrm p}-\varepsilon\mathcal Q)^{-1}v$；$\mathcal Q$ 在这八格里是对角的，于是 $\langle\mathbf f_i,w\rangle=\langle\mathbf f_i,v\rangle/(\ell_{\mathrm p}-\varepsilon\pi_i)$。$D_\eta(vv^{\!\top})\ge0$，平方不改变本征向量，也不改变本征值的次序，所以纯态 $vv^{\!\top}$ 一拍之后的最大本征向量就是 $v_{\mathrm p}$。

**引理 13（凸性：只看最大本征向量的映射，门槛恰为 $\tfrac15$）。** 沿用引理 12 的记号，记 $\gamma^{\mathrm p}_\alpha=\lVert\Pi_\alpha v_{\mathrm p}\rVert^2$、$\zeta^{\mathrm p}=\tfrac15-\gamma^{\mathrm p}_2$。对任意按份分开的八格有下面的左式；若 $\zeta>0$，还有右式：

$$
\frac{\gamma^{\mathrm p}_2}{\gamma^{\mathrm p}_1}\ \le\ \frac{\gamma_2}{\gamma_1}\Bigl(\frac{\ell_{\mathrm p}-\tfrac14\varepsilon\gamma_1}{\ell_{\mathrm p}-\varepsilon\gamma_2}\Bigr)^2,\qquad \zeta^{\mathrm p}\ \ge\ \zeta\Bigl(1+\varepsilon\gamma_2\bigl(2-\tfrac54\varepsilon\zeta\bigr)\Bigr).
$$

证明。$\Omega$ 递增，$x\Omega(x)$ 在 $[0,1]$ 上凸：$\Omega'(x)=2\varepsilon(\ell_{\mathrm p}-\varepsilon x)^{-3}>0$，$(x\Omega)''=2\varepsilon(\varepsilon x+2\ell_{\mathrm p})(\ell_{\mathrm p}-\varepsilon x)^{-4}>0$。由引理 12，$\gamma^{\mathrm p}_\alpha$ 正比于 $\sum_{i\in\alpha}\pi_i\Omega(\pi_i)$。第二份：$\pi_j\le\gamma_2$，$\Omega$ 递增，所以 $\sum_{j\in2}\pi_j\Omega(\pi_j)\le\gamma_2\Omega(\gamma_2)$（这一步只用单调）。第一份：四个 $\pi_i$ 的平均是 $\tfrac14\gamma_1$，由延森不等式 $\sum_{i\in1}\pi_i\Omega(\pi_i)\ge\gamma_1\Omega(\tfrac14\gamma_1)$。两式相除即得左式。由 $\gamma_1=1-\gamma_2$，左式括号里的比等于 $1-\tfrac54\varepsilon\zeta/(\ell_{\mathrm p}-\varepsilon\gamma_2)$；$\zeta>0$ 时，因为 $0<\ell_{\mathrm p}-\varepsilon\gamma_2\le1$（下端由 $\ell_{\mathrm p}\ge c>\varepsilon$），这个比落在 $(0,1-\tfrac54\varepsilon\zeta]$ 里。记 $\Gamma=(1-\tfrac54\varepsilon\zeta)^2$。$\gamma^{\mathrm p}_2$ 是 $\gamma^{\mathrm p}_2/\gamma^{\mathrm p}_1$ 的递增函数，所以 $\gamma^{\mathrm p}_2\le\gamma_2\Gamma/(1-\gamma_2+\gamma_2\Gamma)$，而

$$
\frac15-\frac{\gamma_2\Gamma}{1-\gamma_2+\gamma_2\Gamma}=\frac{5\zeta+4\gamma_2(1-\Gamma)}{5\bigl(1-\gamma_2(1-\Gamma)\bigr)} ,
$$

分子为正、分母在 $(0,5]$ 里，所以 $\zeta^{\mathrm p}\ge\zeta+\tfrac45\gamma_2(1-\Gamma)$；代入 $1-\Gamma=\tfrac54\varepsilon\zeta\bigl(2-\tfrac54\varepsilon\zeta\bigr)$ 即得右式。五格等幅的纯态在轴标架下第一份四格的 $\pi_i$ 相等、第二份只占一格，延森不等式与单调的那一步都取等，左式是等式：只看最大本征向量的映射，门槛 $\tfrac15$ 是精确的。

**引理 14（$\lambda_2$ 的不变上界）。** 对任意 $0\le\rho\le I$（$\Lambda=1$）与任意按份分开的八格，$\lambda_2(\rho')\le(\lambda_2(\rho)+\hat\varepsilon)^2$。所以 (a) $\varepsilon\le\tfrac1{10}$ 时，$\lambda_2\le2\varepsilon^2$ 一拍之后保持（这就是引理 9 下段的论证，$k=1$）；(b) $\hat\varepsilon\le0.182$ 时，$\lambda_2\le\bar\lambda:=\hat\varepsilon^2(1+4\hat\varepsilon)$ 一拍之后保持。证明。由外尔不等式 $\lambda_2\bigl(D_\eta(\rho)\bigr)\le c\lambda_2(\rho)+\varepsilon$，又 $\ell\ge c$，所以 $\lambda_2(\rho')=\lambda_2\bigl(D_\eta(\rho)\bigr)^2/\ell^2\le(\lambda_2+\hat\varepsilon)^2$，而 $x\mapsto(x+\hat\varepsilon)^2$ 递增。(a) 是 $2\varepsilon^2-(2\varepsilon^2+\hat\varepsilon)^2=-\varepsilon^2(4\varepsilon^4-8\varepsilon^3-2\varepsilon^2+8\varepsilon-1)/(1-\varepsilon)^2\ge0$：括号里的多项式在 $0$ 处为 $-1$，最小的正根是 $0.1314\ldots$。(b) 是 $\bar\lambda-(\bar\lambda+\hat\varepsilon)^2=\hat\varepsilon^3(2-9\hat\varepsilon-8\hat\varepsilon^2-16\hat\varepsilon^3)\ge0$：括号的唯一实根是 $0.18204\ldots$。纯初态 $\lambda_2=0$，所以此后每一拍 $\lambda_2\le\bar\lambda$。$\bar\lambda$ 是 $x=(x+\hat\varepsilon)^2$ 的小根 $\lambda_\star=\tfrac12\bigl(1-2\hat\varepsilon-\sqrt{1-4\hat\varepsilon}\bigr)=\hat\varepsilon^2+2\hat\varepsilon^3+5\hat\varepsilon^4+\cdots$ 的一个有理上界。

**引理 15（混合部分的推动）。** 设 $\lambda_2\le\bar\lambda$（这里 $\bar\lambda$ 是任一满足 $\bar\lambda+\varepsilon<c$ 的数），$v'$ 是 $\rho'$（也是 $D_\eta(\rho)$）的单位最大本征向量，$v_{\mathrm p}$ 是引理 12 对 $\rho$ 的 $v$ 给出的向量。若 $\gamma^{\mathrm p}_2\le\tfrac15$，则

$$
\Bigl\lvert\lVert\Pi_2v'\rVert^2-\gamma^{\mathrm p}_2\Bigr\rvert\ \le\ \Delta:=\tfrac45\,\Xi+\Xi^2,\qquad \Xi=\frac{\bar\lambda\,(c\,\Xi_0+\varepsilon)}{c-\varepsilon-\bar\lambda},\qquad \Xi_0=\frac{\varepsilon}{2(c-\varepsilon)} .
$$

证明。

1. 单向量的 Davis–Kahan 不等式。设 $X$ 对称，最大本征值是单根，单位本征向量为 $\mathbf w$；$\mathbf x$ 是单位向量，记 $\langle X\rangle_{\mathbf x}=\langle\mathbf x,X\mathbf x\rangle$，设 $\langle X\rangle_{\mathbf x}>\lambda_2(X)$。则 $\sin\angle(\mathbf x,\mathbf w)\le\lVert(X-\langle X\rangle_{\mathbf x})\mathbf x\rVert/\bigl(\langle X\rangle_{\mathbf x}-\lambda_2(X)\bigr)$。写 $\mathbf x=\cos\omega\,\mathbf w+\sin\omega\,\mathbf y$，$\mathbf y\perp\mathbf w$ 是单位向量；$(X-\langle X\rangle_{\mathbf x})\mathbf x$ 分成 $\mathbf w$ 方向与 $\mathbf w^\perp$ 里的两个正交的部分，后者是 $\sin\omega\,(X-\langle X\rangle_{\mathbf x})\mathbf y$，而 $X$ 在 $\mathbf w^\perp$ 上的本征值都不超过 $\lambda_2(X)<\langle X\rangle_{\mathbf x}$，所以它的范数不小于 $\lvert\sin\omega\rvert\bigl(\langle X\rangle_{\mathbf x}-\lambda_2(X)\bigr)$。
2. $v$ 与 $v_{\mathrm p}$。取 $X=D_\eta(vv^{\!\top})$、$\mathbf x=v$：$\langle X\rangle_v=c+\varepsilon\sum_i\pi_i^2\ge c$，$\lambda_2(X)\le\varepsilon$（引理 12）。残差 $\varepsilon\bigl(\mathcal Qv-\langle v,\mathcal Qv\rangle v\bigr)$ 的范数的平方是 $\varepsilon^2\bigl(\sum_i\pi_i^3-(\sum_i\pi_i^2)^2\bigr)$，即以概率 $\pi_i$ 取值 $\pi_i\in[0,1]$ 的随机变量的方差乘以 $\varepsilon^2$，不超过 $\tfrac14\varepsilon^2$。所以 $\sin\angle(v,v_{\mathrm p})\le\Xi_0$。
3. 混合部分作用在 $v_{\mathrm p}$ 上。$D_\eta(\rho)=D_\eta(vv^{\!\top})+D_\eta(\rho_\perp)$，$D_\eta(\rho_\perp)=c\rho_\perp+\varepsilon\operatorname{diag}\rho_\perp\ge0$，$\lVert D_\eta(\rho_\perp)\rVert\le c\bar\lambda+\varepsilon\bar\lambda=\bar\lambda$（$\operatorname{diag}\rho_\perp\le\lambda_2I$）。由 $\rho_\perp v=0$，$\rho_\perp v_{\mathrm p}=\rho_\perp\bigl(v_{\mathrm p}-\langle v,v_{\mathrm p}\rangle v\bigr)$，后一个向量的范数是 $\sin\angle(v,v_{\mathrm p})\le\Xi_0$；所以 $\lVert D_\eta(\rho_\perp)v_{\mathrm p}\rVert\le\bar\lambda\,(c\,\Xi_0+\varepsilon)$。
4. $v_{\mathrm p}$ 与 $v'$。取 $X=D_\eta(\rho)$、$\mathbf x=v_{\mathrm p}$：$\langle X\rangle_{v_{\mathrm p}}=\ell_{\mathrm p}+\langle v_{\mathrm p},D_\eta(\rho_\perp)v_{\mathrm p}\rangle\ge c$；由外尔不等式 $\lambda_2(X)\le\varepsilon+\bar\lambda<c$。因为 $D_\eta(vv^{\!\top})v_{\mathrm p}=\ell_{\mathrm p}v_{\mathrm p}$，残差是 $D_\eta(\rho_\perp)v_{\mathrm p}-\langle v_{\mathrm p},D_\eta(\rho_\perp)v_{\mathrm p}\rangle v_{\mathrm p}$，范数不超过 $\lVert D_\eta(\rho_\perp)v_{\mathrm p}\rVert$。所以 $\sin\omega\le\Xi$，$\omega=\angle(v_{\mathrm p},v')$。
5. 份额之差。取符号使 $v'=\cos\omega\,v_{\mathrm p}+\sin\omega\,\mathbf y$，$\mathbf y\perp v_{\mathrm p}$ 是单位向量。则 $\lVert\Pi_2v'\rVert^2-\gamma^{\mathrm p}_2=\sin^2\omega\bigl(\lVert\Pi_2\mathbf y\rVert^2-\gamma^{\mathrm p}_2\bigr)+2\sin\omega\cos\omega\,\langle\Pi_2v_{\mathrm p}-\gamma^{\mathrm p}_2v_{\mathrm p},\mathbf y\rangle$。第一项的绝对值不超过 $\Xi^2$；$\lVert\Pi_2v_{\mathrm p}-\gamma^{\mathrm p}_2v_{\mathrm p}\rVert^2=\gamma^{\mathrm p}_2(1-\gamma^{\mathrm p}_2)$，而 $\gamma^{\mathrm p}_2\le\tfrac15$ 时 $2\sqrt{\gamma^{\mathrm p}_2(1-\gamma^{\mathrm p}_2)}\le\tfrac45$，所以第二项的绝对值不超过 $\tfrac45\Xi$。

**定理 P、P′ 的证明（反证的递推）。** 纯态的一拍恰好把 $\zeta$ 放大（引理 12、13），混合部分只把它推动 $O(\varepsilon^3)$（引理 14、15）；“尚未胜出”这一反证假设用两次，一次把 $\zeta$ 限制在 $O(\varepsilon)$ 以内，一次给出 $\gamma_2$ 的下界，使放大的速率至少是每拍 $1+0.39\,\varepsilon$ 倍。

1. *适用的范围。* 固定一列按份分开的八格（门序列给出的是其中的特例），设第一份不胜出。J.5.13 第 8 节的定理 U 对任意的态与任意一列按份分开的八格成立，所以它可以从任一拍起使用：每一拍都有 $U_n\ge U_c(c)$，否则从那一拍起第一份胜出。J.5.13 第 8 节还证明了 $0<\varepsilon\le\tfrac1{10}$ 时 $U_c(1-\varepsilon)\ge\tfrac15-\tfrac2{25}\varepsilon-\tfrac1{20}\varepsilon^2$。
2. *第一次用“尚未胜出”：$\zeta=O(\varepsilon)$。* $U_n=\gamma_{2,n}+\operatorname{Tr}(\Pi_2\rho_{\perp,n})\le\gamma_{2,n}+4\bar\lambda$，因为 $\Pi_2\rho_\perp\Pi_2$ 的秩不超过 $4$、范数不超过 $\bar\lambda$。连同第 1 步，每一拍 $\zeta_n\le\zeta_{\max}:=\tfrac2{25}\varepsilon+\tfrac1{20}\varepsilon^2+4\bar\lambda$。
3. *第二次用“尚未胜出”：一拍的递推。* 同一个不等式给出 $\gamma_{2,n}\ge\tfrac15-\zeta_{\max}$。若 $0<\zeta_n\le\zeta_{\max}$，引理 13 给出 $\zeta^{\mathrm p}_n\ge\zeta_n(1+\mathfrak c\,\varepsilon)$，$\mathfrak c=\bigl(\tfrac15-\zeta_{\max}\bigr)\bigl(2-\tfrac54\varepsilon\zeta_{\max}\bigr)$；特别地 $\gamma^{\mathrm p}_{2,n}<\tfrac15$，引理 15 适用，于是 $\zeta_{n+1}\ge\zeta_n(1+\mathfrak c\,\varepsilon)-\Delta$。
4. *矛盾。* 记 $C_{\mathrm P}(\varepsilon)=\Delta/(\mathfrak c\,\varepsilon^3)$。若 $\zeta_n>C_{\mathrm P}\varepsilon^2$，则 $\zeta_{n+1}-C_{\mathrm P}\varepsilon^2\ge(\zeta_n-C_{\mathrm P}\varepsilon^2)(1+\mathfrak c\,\varepsilon)+(\mathfrak c\,C_{\mathrm P}\varepsilon^3-\Delta)=(\zeta_n-C_{\mathrm P}\varepsilon^2)(1+\mathfrak c\,\varepsilon)$。所设的门槛给出 $\zeta_0>C_{\mathrm P}\varepsilon^2$，归纳得 $\zeta_n-C_{\mathrm P}\varepsilon^2\ge(\zeta_0-C_{\mathrm P}\varepsilon^2)(1+\mathfrak c\,\varepsilon)^n\to\infty$，与 $\zeta_n\le\zeta_{\max}$ 矛盾。归纳中一直有 $\zeta_n>0$，所以第 3 步的前提每次都满足。于是某一拍 $U_n<U_c(c)$，第一份胜出。
5. *两条定理里的 $\bar\lambda$。* 定理 P 的初态纯，$\lambda_2=0$；$\hat\varepsilon\le\tfrac1{99}$，由引理 14 (b)，每一拍 $\lambda_2\le\bar\lambda=\hat\varepsilon^2(1+4\hat\varepsilon)$。定理 P′ 从所设的那一拍起做同样的论证，$\Lambda$ 归一后取 $\bar\lambda=2\varepsilon^2$，由引理 14 (a) 逐拍保持。两种情形都有 $\bar\lambda+\varepsilon<c$。

**常数（精确有理数）。** $C_{\mathrm P}(\varepsilon)$ 随 $\varepsilon$ 递增：$\Xi/\varepsilon^3$ 是 $\bar\lambda/\varepsilon^2$、$c\,\Xi_0/\varepsilon+1$ 与 $1/(c-\varepsilon-\bar\lambda)$ 这三个随 $\varepsilon$ 不减的正因子之积（纯初态时 $\bar\lambda/\varepsilon^2=(1+4\hat\varepsilon)/c^2$，前提为 $2\varepsilon^2$ 时它是常数 $2$），$\Delta/\varepsilon^3=\tfrac45\,\Xi/\varepsilon^3+\varepsilon^3(\Xi/\varepsilon^3)^2$ 也递增，而 $\mathfrak c$ 递减（各导数的分子在 $(0,\tfrac1{10}]$ 里没有实根，用符号计算核对）。所以 $0<\varepsilon\le\tfrac1{100}$ 时 $C_{\mathrm P}(\varepsilon)\le C_{\mathrm P}(\tfrac1{100})$。表中 $\Delta/\varepsilon^3$ 与 $C_{\mathrm P}$ 向上舍入，$\mathfrak c$ 向下舍入：

| 前提 | $\Delta/\varepsilon^3$ | $\mathfrak c$ | $C_{\mathrm P}$ | 定理里取 |
| --- | --- | --- | --- | --- |
| 纯初态，$\varepsilon=\tfrac1{100}$ | $1.30440$ | $0.39753$ | $3.28119$ | $\tfrac72$ |
| $\lambda_2\le2\varepsilon^2$，$\varepsilon=\tfrac1{100}$ | $2.45783$ | $0.39678$ | $6.19433$ | $\tfrac{13}2$ |
| 两者，$\varepsilon\to0$ | $\tfrac65$ 与 $\tfrac{12}5$ | $\tfrac25$ | $3$ 与 $6$ | |

由门槛到权重之比：纯态的权重之比是 $\gamma_1/\gamma_2$，权重之比大于 $4+C'\varepsilon^2$ 时 $\gamma_2<1/(5+C'\varepsilon^2)$；这不超过 $\tfrac15-\tfrac72\varepsilon^2$ 当且仅当 $C'(1-\tfrac{35}2\varepsilon^2)\ge\tfrac{175}2$。条件在 $\varepsilon=\tfrac1{100}$ 处最紧，所以取 $C_{\mathrm P}'=\tfrac{175}2/(1-\tfrac{35}2\cdot10^{-4})=\tfrac{350000}{3993}=87.65\ldots$ 即可，定理 P 里写成 $88$；$\varepsilon\to0$ 时同样的换算 $C'=25\,C_{\mathrm P}$ 给出 $75$。

**定理 P′ 的前提什么时候成立（解释）。** 秩至多 $k$ 的态由引理 9 一直有 $\lambda_{k+1}\le2\varepsilon^2$；定理 P′ 要的是 $\lambda_2\le2\varepsilon^2$，即 $k-1$ 个填充的本征值都已衰减。若某一拍 $\lambda_2$ 小于 $x=(x+\hat\varepsilon)^2$ 的大根 $\lambda^\star=\tfrac12\bigl(1-2\hat\varepsilon+\sqrt{1-4\hat\varepsilon}\bigr)$（约为 $1-2\hat\varepsilon$），由引理 14，此后 $\lambda_2$ 的上界按 $x\mapsto(x+\hat\varepsilon)^2$ 迭代，单调下降并趋于小根 $\lambda_\star$，在上界远大于 $\hat\varepsilon$ 的那一段是双指数的下降；$\lambda_\star<2\varepsilon^2$ 是严格的，所以有限拍之后 $\lambda_2\le2\varepsilon^2$，从 $\lambda_2\le\tfrac12$ 起约需 $\log_2L+O(1)$ 拍。填充会不会降到 $\lambda^\star$ 以下取决于轨道，引理 14 不保证；引理 9 的上段只说明在前约 $\log_2\tfrac1{\mathfrak s_k+2\varepsilon}$ 拍里填充仍接近 $1$。

**固定的 $c$（手工推导；数值用精确有理数算出）。** 同样的证明对固定的 $c$ 给出门槛 $\tfrac15-\zeta^*$，$\zeta^*=\Delta/(\mathfrak c\,\varepsilon)$，其中 $\zeta_{\max}$ 里的 $\tfrac2{25}\varepsilon+\tfrac1{20}\varepsilon^2$ 换成 $\tfrac15$ 减去 $U_c(c)$ 的一个有理下界（对定义 $U_c(c)$ 的方程二分得到），$\bar\lambda$ 取满足 $(\bar\lambda+\hat\varepsilon)^2\le\bar\lambda$、比 $\lambda_\star$ 大、相对差小于 $10^{-9}$ 的有理数；于是 $r^{(1)}_{\mathrm{best}}(c)\le1/(\tfrac15-\zeta^*)-1$。数值向上舍入到六位小数：

| $c$ | 定理 U：$1/U_c(c)-1$ | 门槛 $\tfrac15-\zeta^*$ 给出的上界 |
| --- | --- | --- |
| $0.98$ | $4.040652$ | $4.035018$ |
| $0.99$ | $4.020162$ | $4.008061$ |
| $0.995$ | $4.010041$ | $4.001942$ |
| $0.999$ | $4.002002$ | $4.000076$ |

$c=0.9,\ 0.95$ 时这条路线不如定理 U：$\zeta^*$ 是 $0.102\ldots$、$0.0115\ldots$，大于 $\tfrac15-U_c(c)$ 的 $0.0083\ldots$、$0.0040\ldots$。原因是门槛的常数 $C_{\mathrm P}(\varepsilon)$ 不小于它的极限 $3$（推动 $\Delta$ 约为 $1.2\,\varepsilon^3$，每拍的放大只有约 $0.4\,\varepsilon$），而 $3\varepsilon^2$ 在 $\varepsilon>\tfrac2{75}$ 时已经超过 $\tfrac15-U_c(c)\approx\tfrac2{25}\varepsilon$。

**每一拍用同一组八格：格的支配（定义）。** 从这里到推论 F 只看一种更窄的对手：每一拍都用同一组按份分开的八格，只用带符号置换的门是它的特例（当拍的一直是轴行）。引理 16、17 对任意 $\mathsf n\ge2$ 个格成立（J.5.19 第 4 节取 $\mathsf n=k+1$），本节的八格是 $\mathsf n=8$：格是一组取定的标准正交基，态 $\rho$ 是这组基里的实对称半正定矩阵，每一拍都在这同一组格里去相干再平方，$\rho\mapsto\mathsf S^2$，$\mathsf S=D_\eta(\rho)=c\rho+(1-c)\operatorname{diag}\rho$；归一只差一个正的因子，而下面的集合在乘以正数下不变，所以不必归一。把若干格变号之后逐元非负的态叫同号的态。变号是与一个对角的 $\pm1$ 矩阵共轭，它与去相干、与平方都可交换，逐元非负在一拍下保持，所以下面设 $\rho$ 逐元非负；实的纯态 $vv^{\!\top}$ 都同号（把 $v$ 的负分量所在的格变号）。对格 $i\ne j$ 与 $\mathsf s\ge1$，记 $\mathsf K^{\mathsf s}_{i\succ j}$ 为满足 $\rho_{ii}\ge\mathsf s^2\rho_{jj}$ 与 $\rho_{il}\ge\mathsf s\,\rho_{jl}$（每个 $l\ne i,j$）的逐元非负、半正定的态的集合；$\rho\in\mathsf K^1_{i\succ j}$ 时说格 $i$ 支配格 $j$。

**引理 16（支配的锥前向不变；手工推导）。** 对每个 $\mathsf s\ge1$，$\mathsf K^{\mathsf s}_{i\succ j}$ 在一拍下前向不变。证明。去相干不改对角元、把其余的元乘以 $c$，所以 $\mathsf S$ 逐元非负，并满足同样的两组不等式；半正定给出 $\mathsf S_{ij}=c\rho_{ij}\le c\sqrt{\mathsf S_{ii}\mathsf S_{jj}}\le c\,\mathsf S_{ii}/\mathsf s$。$\rho'=\mathsf S^2$ 逐元非负、半正定。对角：

$$
\rho'_{ii}-\mathsf s^2\rho'_{jj}=\bigl(\mathsf S_{ii}^2-\mathsf s^2\mathsf S_{jj}^2\bigr)-(\mathsf s^2-1)\,\mathsf S_{ij}^2+\sum_{l\ne i,j}\bigl(\mathsf S_{il}^2-\mathsf s^2\mathsf S_{jl}^2\bigr)\ \ge\ (1-c^2)(1-\mathsf s^{-2})\,\mathsf S_{ii}^2 ,
$$

因为 $\mathsf s^2\mathsf S_{jj}^2\le\mathsf s^{-2}\mathsf S_{ii}^2$、$(\mathsf s^2-1)\,\mathsf S_{ij}^2\le c^2(1-\mathsf s^{-2})\,\mathsf S_{ii}^2$，而求和的每一项非负。非对角（$m\ne i,j$）：

$$
\rho'_{im}-\mathsf s\,\rho'_{jm}=\mathsf S_{im}\bigl(\mathsf S_{ii}-\mathsf s\,\mathsf S_{ij}\bigr)+\mathsf S_{jm}\bigl(\mathsf S_{ij}-\mathsf s\,\mathsf S_{jj}\bigr)+\sum_{l\ne i,j}\mathsf S_{lm}\bigl(\mathsf S_{il}-\mathsf s\,\mathsf S_{jl}\bigr) ,
$$

求和的每一项非负（含 $l=m$）。$\mathsf S_{ii}=0$ 时第 $i$、$j$ 两行都为零，$\mathsf S_{im}=0$ 时 $\mathsf S_{jm}=0$，前两项为零；其余情形记 $\mathsf x=\mathsf s^{-2}$，写 $\mathsf S_{jm}=\mathsf p\,\mathsf S_{im}/\mathsf s$、$\mathsf S_{jj}=\mathsf u^2\mathsf S_{ii}/\mathsf s^2$、$\mathsf S_{ij}=\mathsf w\,c\,\mathsf u\,\mathsf S_{ii}/\mathsf s$，$\mathsf p,\mathsf u,\mathsf w\in[0,1]$，前两项是 $\mathsf S_{ii}\mathsf S_{im}\bigl[1-\mathsf w\,c\,\mathsf u\,(1-\mathsf p\,\mathsf x)-\mathsf p\,\mathsf x\,\mathsf u^2\bigr]$。方括号对 $\mathsf w$ 不增，取 $\mathsf w=1$；这时它对 $\mathsf p$ 是一次的，$\mathsf p=0$ 一端是 $1-c\,\mathsf u\ge1-c$，$\mathsf p=1$ 一端 $1-c\,\mathsf u(1-\mathsf x)-\mathsf x\,\mathsf u^2$ 对 $\mathsf u$ 递减，在 $\mathsf u=1$ 取 $(1-c)(1-\mathsf x)$。所以 $\rho'_{im}-\mathsf s\,\rho'_{jm}\ge(1-c)(1-\mathsf s^{-2})\,\mathsf S_{ii}\mathsf S_{im}\ge0$。∎

**引理 17（严格的支配每拍加大；手工推导）。** 设 $\rho$ 逐元非负、半正定，格 $i$ 支配其余每个格，并且对某个 $j$ 有 $\rho\in\mathsf K^{\mathsf s}_{i\succ j}$，$\mathsf s>1$。则一拍之后的态在 $\mathsf K^{\mathsf s(1+\mathsf e(\mathsf s))}_{i\succ j}$ 里，并且

$$
\mathsf e(\mathsf s)=\frac{(1-c)(1-\mathsf s^{-2})}{1+\mathsf s^{-2}+(\mathsf n-2)c},\qquad \mathsf s\bigl(1+\mathsf e(\mathsf s)\bigr)-1\ \ge\ \mathsf m\,(\mathsf s-1),\qquad \mathsf m=1+\frac{1-c}{1+(\mathsf n-2)c} .
$$

$\mathsf m>1$ 只依赖 $c$ 与 $\mathsf n$，不依赖 $\mathsf s$。由引理 16（$\mathsf s=1$），“格 $i$ 支配其余每个格”逐拍保持，所以令 $\mathsf s_0=\mathsf s$、$\mathsf s_{n+1}=\mathsf s_n\bigl(1+\mathsf e(\mathsf s_n)\bigr)$，第 $n$ 拍的态在 $\mathsf K^{\mathsf s_n}_{i\succ j}$ 里，$\mathsf s_n-1\ge\mathsf m^n(\mathsf s-1)$，$\rho_{jj}/\rho_{ii}\le\mathsf s_n^{-2}\to0$。证明。非对角（$m\ne i,j$；$\mathsf n=2$ 时只有对角一条）：

$$
\mathsf s\,\rho'_{jm}=\mathsf s\,\mathsf S_{ji}\mathsf S_{im}+\mathsf s\,\mathsf S_{jj}\mathsf S_{jm}+\mathsf s\,\mathsf S_{jm}\mathsf S_{mm}+\sum_{l\ne i,j,m}\mathsf s\,\mathsf S_{jl}\mathsf S_{lm}\ \le\ \bigl(1+\mathsf s^{-2}+(\mathsf n-2)c\bigr)\,\mathsf S_{ii}\mathsf S_{im} ,
$$

逐项用 $\mathsf S_{ij}\le c\,\mathsf S_{ii}/\mathsf s$；$\mathsf S_{jj}\le\mathsf S_{ii}/\mathsf s^2$ 与 $\mathsf S_{jm}\le\mathsf S_{im}/\mathsf s$；$\mathsf S_{mm}\le\mathsf S_{ii}$；$\mathsf s\,\mathsf S_{jl}\le\mathsf S_{il}\le c\sqrt{\mathsf S_{ii}\mathsf S_{ll}}\le c\,\mathsf S_{ii}$ 与 $\mathsf S_{lm}\le\mathsf S_{im}$（共 $\mathsf n-3$ 项）；其中 $\mathsf S_{mm}\le\mathsf S_{ii}$、$\mathsf S_{ll}\le\mathsf S_{ii}$ 与 $\mathsf S_{lm}\le\mathsf S_{im}$ 用到格 $i$ 支配格 $m$ 与格 $l$，其余用到 $\rho\in\mathsf K^{\mathsf s}_{i\succ j}$ 与半正定。连同引理 16 证明里的 $\rho'_{im}-\mathsf s\,\rho'_{jm}\ge(1-c)(1-\mathsf s^{-2})\,\mathsf S_{ii}\mathsf S_{im}$，得 $\rho'_{im}-\mathsf s(1+\mathsf e)\,\rho'_{jm}\ge\mathsf S_{ii}\mathsf S_{im}\bigl[(1-c)(1-\mathsf s^{-2})-\mathsf e\,\bigl(1+\mathsf s^{-2}+(\mathsf n-2)c\bigr)\bigr]=0$。对角：$\mathsf s^2\rho'_{jj}=\mathsf s^2\bigl(\mathsf S_{jj}^2+\mathsf S_{ij}^2+\sum_{l\ne i,j}\mathsf S_{jl}^2\bigr)\le\bigl(\mathsf s^{-2}+(\mathsf n-1)c^2\bigr)\mathsf S_{ii}^2$（$\mathsf s^2\mathsf S_{jl}^2\le\mathsf S_{il}^2\le c^2\mathsf S_{ii}^2$），连同引理 16 证明里对角的下界，$\rho'_{ii}\ge\mathsf s^2(1+\mathsf f)\,\rho'_{jj}$，其中

$$
\mathsf f(\mathsf s)=\frac{(1-c^2)(1-\mathsf s^{-2})}{\mathsf s^{-2}+(\mathsf n-1)c^2},\qquad 1+\mathsf f-(1+\mathsf e)^2=\frac{(1-\mathsf x)(1-c)^2\,\mathsf P}{\bigl(\mathsf x+(\mathsf n-1)c^2\bigr)\bigl(1+\mathsf x+(\mathsf n-2)c\bigr)^2} ,
$$

$\mathsf x=\mathsf s^{-2}$，$\mathsf P=\mathsf x\bigl((\mathsf n-1)c^2+2c-1\bigr)+(\mathsf n^2-3\mathsf n+1)c^2+2(\mathsf n-1)c+1$。$\mathsf P$ 对 $\mathsf x$ 是一次的：$\mathsf x=0$ 时 $\mathsf n=2$ 给出 $1+2c-c^2$，$\mathsf n\ge3$ 时三项都为正；$\mathsf x=1$ 时 $\mathsf P=\mathsf n c\bigl((\mathsf n-2)c+2\bigr)$。两端都为正，所以 $(1+\mathsf e)^2\le1+\mathsf f$，$\rho'_{ii}\ge\mathsf s^2(1+\mathsf e)^2\rho'_{jj}$。倍率：记 $\mathsf a=1+(\mathsf n-2)c\ge1$，则 $\mathsf s\,\mathsf e(\mathsf s)-(\mathsf m-1)(\mathsf s-1)=\dfrac{(1-c)(\mathsf s-1)(\mathsf a\,\mathsf s-1)}{\mathsf a\,(\mathsf a\,\mathsf s^2+1)}\ge0$。这两条恒等式另以符号计算核对。∎

**引理 17 的界取得到，两条假设都去不掉（手工推导；精确计算；`NUM`）。** 引理 17 证明里的两个界都能取到（另以符号计算核对）：纯态 $v=(\mathsf s,1,\mathsf s,\dots,\mathsf s)$（格 $i$ 是第一格，格 $j$ 是第二格）一拍之后，$\rho'_{ii}/\rho'_{jj}$ 恰是 $\mathsf s^2(1+\mathsf f)$；$\mathsf n\ge3$ 时 $\rho'_{im}/\rho'_{jm}$ 恰是 $\mathsf s(1+\mathsf e)$，所以结论里的 $\mathsf s(1+\mathsf e)$ 不能改大。去掉逐元非负，引理 16 不成立（精确计算）：三格的态 $\rho=\begin{pmatrix}1&0&0\\0&1&-\frac12\\0&-\frac12&1\end{pmatrix}$ 半正定，格记为 $0,1,2$ 时字面上满足 $\mathsf K^1_{0\succ1}$ 的两条不等式，一拍之后 $\rho'_{00}-\rho'_{11}=-\tfrac14c^2<0$。去掉“格 $i$ 支配其余每个格”，引理 17 不成立（`NUM`）：三格的纯态 $(2,1,100)$ 在 $\mathsf K^2_{0\succ1}$ 里，而格 $2$ 支配格 $0$；$c=0.1$ 时使态在 $\mathsf K^{\mathsf s}_{0\succ1}$ 里的最大的 $\mathsf s$ 逐拍收敛到 $2.00054\ldots$，不趋于无穷。

**定理 F（纯态，每一拍用同一组按份分开的八格；手工推导）。** 设每一拍都用同一组按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份），初态是实的纯态 $vv^{\!\top}$，$\lVert v\rVert=1$，$\pi_i=\langle\mathbf f_i,v\rangle^2$。记 $\pi^{\max}_\alpha=\max_{i\in\alpha}\pi_i$（$\alpha=1,2$），$\mathsf Z_\alpha$ 为第 $\alpha$ 份里 $\pi_i=\max(\pi^{\max}_1,\pi^{\max}_2)$ 的格的集合。对每个 $0<c<1$：(1) $\pi^{\max}_1>\pi^{\max}_2$ 时第一份胜出；(2) $\pi^{\max}_2>\pi^{\max}_1$ 时第二份胜出；(3) $\pi^{\max}_1=\pi^{\max}_2$ 时两份都不胜出，每一拍两份的迹之比 $\operatorname{Tr}A/\operatorname{Tr}D$ 在 $\bigl[\lvert\mathsf Z_1\rvert/4,\ 4/\lvert\mathsf Z_2\rvert\bigr]$ 里，并趋于 $\lvert\mathsf Z_1\rvert/\lvert\mathsf Z_2\rvert$。哪一份胜出只看两份里最大的分量谁大，与 $c$ 无关；极限的态与 $c$ 有关，最大的几格之间可以留下相干。$v$ 只在 $\mathfrak J\ge2$ 个格上有分量且等幅时可以算出：每拍之后的态是这 $\mathfrak J$ 格上的单位阵的倍数加 $vv^{\!\top}$ 的倍数（$vv^{\!\top}$ 在这组格上的对角部分是这 $\mathfrak J$ 格上的单位阵的 $1/\mathfrak J$ 倍，所以半拍只改变两个系数，平方也是），后一个系数与前一个之比 $\mathfrak M_n$ 满足 $\mathfrak M_{n+1}=\bigl(1+c\,\mathfrak J\mathfrak M_n/(\mathfrak J+(1-c)\mathfrak M_n)\bigr)^2-1$，$\mathfrak M_1=\bigl(1+c\,\mathfrak J/(1-c)\bigr)^2-1$。右边对 $\mathfrak M_n$ 递增，$\mathfrak M_1$ 是它在 $\mathfrak M_n\to\infty$ 时的极限，所以 $\mathfrak M_n$ 递减到这个映射最大的不动点；非零的不动点 $\mathfrak M$ 是 $(1-c)^2\mathfrak M^2+\mathfrak J\bigl(2(1-c)^2-\mathfrak Jc^2\bigr)\mathfrak M+\mathfrak J^2(1-2c)=0$ 的根，判别式是 $\mathfrak J^2c^2\bigl(\mathfrak J^2c^2-4(\mathfrak J-1)(1-c)^2\bigr)$。于是 $c<2\sqrt{\mathfrak J-1}/\bigl(\mathfrak J+2\sqrt{\mathfrak J-1}\bigr)$ 时 $\mathfrak M_n\to0$，这几格之间的相干趋于零；$c$ 不小于这个值时 $\mathfrak M_n$ 趋于较大的根 $\mathfrak M_\infty$，非对角元与对角元的绝对值之比趋于 $\mathfrak M_\infty/(\mathfrak J+\mathfrak M_\infty)$。五格等幅的纯态（$\mathfrak J=5$）的分界是 $c=\tfrac49$：$c=0.2$ 时相干趋于零，$c=\tfrac49$ 时这个比趋于 $\tfrac38$，$c=0.7$ 时趋于 $0.9621\ldots$。

证明。把 $v$ 的负分量所在的格变号可设 $v\ge0$，于是 $\rho=vv^{\!\top}$ 逐元非负；$v_i\ge v_l$ 就是 $\rho\in\mathsf K^1_{i\succ l}$，$v_i\ge\mathsf s\,v_j$ 就是 $\rho\in\mathsf K^{\mathsf s}_{i\succ j}$。取 $i$ 为 $\pi_i$ 最大的一格：它支配每个格，由引理 16 逐拍保持。$v_j>0$ 而 $\pi_j$ 不是最大的格，$\mathsf s=v_i/v_j>1$，由引理 17，$\rho_{jj}/\rho_{ii}\to0$；$v_j=0$ 的格那一行一直为零。$\pi$ 都最大的两格 $i,i'$：对换这两格保持 $v$，而一拍与格的置换可交换，所以每一拍 $\rho_{ii}=\rho_{i'i'}$；其余的格由支配有 $\rho_{ll}\le\rho_{ii}$。于是每一拍 $\lvert\mathsf Z_1\rvert\rho_{ii}\le\operatorname{Tr}A\le4\rho_{ii}$、$\lvert\mathsf Z_2\rvert\rho_{ii}\le\operatorname{Tr}D\le4\rho_{ii}$，而不是最大的格对 $\rho_{ii}$ 的比都趋于零，三条都由此读出。∎

**推论 F（门槛恰为 $\tfrac15$；手工推导）。** 设定同定理 F，$0<\gamma_2<1$，记 $\mathsf r_\alpha=\pi^{\max}_\alpha/\gamma_\alpha$（第 $\alpha$ 份里最大的一格占这一份的比例），$\tfrac14\le\mathsf r_1\le1$，$\mathsf r_2\le1$。因为 $\pi^{\max}_\alpha=\gamma_\alpha\mathsf r_\alpha$、$\gamma_1=1-\gamma_2$，第一份胜出当且仅当

$$
\gamma_2<\frac{\mathsf r_1}{\mathsf r_1+\mathsf r_2} ,
$$

右边不小于 $\dfrac{1/4}{1/4+1}=\dfrac15$，等号恰在 $\mathsf r_1=\tfrac14$、$\mathsf r_2=1$ 时成立，即第一份四格等幅、第二份只占一格（这组八格里五格等幅的形状）。所以：每一拍用同一组按份分开的八格时，纯初态的 $\gamma_2<\tfrac15$（等价地，权重之比大于 $4$）就使第一份胜出，对每个 $0<c<1$（$\gamma_2=0$ 时第二份一直为零）；$\tfrac15$ 不能改大：五格等幅的形状上，$\gamma_2>\tfrac15$ 时第二份胜出，$\gamma_2=\tfrac15$ 时两份都不胜出。只用带符号置换的门是它的特例。这就是第 9 节第一条的猜想 $r^{(1)}_{\mathrm{best}}(c)=4$ 在每一拍用同一组按份分开的八格时的情形，对每个 $c$ 成立。对手逐拍换八格时这条路走不通：一拍之后态不再是纯态，换到别的八格里不一定同号；即使同号，新的八格里的支配关系也不受前面几拍的控制，引理 17 的倍率接不上。下面绕开支配：固定的格里，纯态的对角元由同一个多项式给出（引理 18），由此权重之比不低于初值（推论 18）；把它用在首次换标架之前的两个态上，再看换标架的那一拍，就得到对手在三个顶点标架里逐拍任选时 $0<c\le\tfrac13$ 上的门槛 $\tfrac15$（定理 S）。$\tfrac13<c<1$ 没有证明；任意按份分开的八格逐拍变化（不限于三个顶点标架）也没有证明，因为定理 S 用到顶点标架两两无偏。

**引理 18（固定的格里，纯态的对角元是同一个多项式；手工推导）。** 设每一拍都用同一组标准正交基 $\mathbf f_1,\dots,\mathbf f_{\mathsf n}$（$\mathsf n$ 任意，不必按份分开），$0<c<1$，初态是纯态 $\rho_0=vv^{\!\top}$，$\lVert v\rVert=1$；记 $\pi_i=\langle\mathbf f_i,v\rangle^2$，$\mathcal Q=\sum_i\pi_i\mathbf f_i\mathbf f_i^{\!\top}$（同引理 12），$\mathsf M_a=v^{\!\top}\mathcal Q^av=\sum_i\pi_i^{a+1}$；不归一，$\rho_{n+1}=\mathsf S^2$，$\mathsf S=c\rho_n+(1-c)\operatorname{diag}\rho_n$。则

$$
\rho_n=\mathsf Q_n(\mathcal Q)+\sum_{a,b\ge0}\mathsf q^{(n)}_{ab}\,\mathcal Q^avv^{\!\top}\mathcal Q^b ,
$$

其中多项式 $\mathsf Q_n$ 没有常数项，$\mathsf Q_n$ 的系数与 $\mathsf q^{(n)}_{ab}$ 都非负，只依赖 $c$、$n$ 与各个 $\mathsf M_a$。所以 $(\rho_n)_{ii}=\mathsf G_n(\pi_i)$，$\mathsf G_n(z)=\mathsf Q_n(z)+\sum_{a,b}\mathsf q^{(n)}_{ab}z^{a+b+1}$：每一格用的是同一个多项式，它的系数非负、没有常数项；$n\ge1$ 时它的次数恰为 $2^n$，一次项的系数为正。例如 $\mathsf G_1(z)=c^2z+(1-c^2)z^2$，

$$
\begin{aligned}
\mathsf G_2(z)={}&c^4\bigl(c^2+2c(1-c)\mathsf M_1+(1-c)^2\mathsf M_2\bigr)z+c^4(1-c)\bigl(1+3c+2(1-c)\mathsf M_1\bigr)z^2\\
&+c^2(1-c)^2(2+4c+5c^2)z^3+(1-c)^3(1+2c)(1+c+2c^2)z^4 .
\end{aligned}
$$

复的纯态也一样（把 $v^{\!\top}$ 换成 $v^*$，$\mathsf M_a$ 仍是正数）；本页的态都是实的。证明。记 $\mathsf V$ 为 $\mathcal Q^a$（$a\ge1$）与 $\mathcal Q^avv^{\!\top}\mathcal Q^b$（$a,b\ge0$）的非负系数组合的集合。乘法表：$\mathcal Q^m\mathcal Q^avv^{\!\top}\mathcal Q^b=\mathcal Q^{a+m}vv^{\!\top}\mathcal Q^b$（右乘同理），$(\mathcal Q^avv^{\!\top}\mathcal Q^b)(\mathcal Q^{a'}vv^{\!\top}\mathcal Q^{b'})=\mathsf M_{b+a'}\,\mathcal Q^avv^{\!\top}\mathcal Q^{b'}$，$\mathsf M_{b+a'}>0$；$\mathcal Q$ 在这组基里是对角的，所以 $\operatorname{diag}(\mathcal Q^avv^{\!\top}\mathcal Q^b)=\mathcal Q^{a+b}\operatorname{diag}(vv^{\!\top})=\mathcal Q^{a+b+1}$。于是 $\mathsf V$ 对乘积、对 $X\mapsto cX+(1-c)\operatorname{diag}X$ 都封闭，$\rho_0\in\mathsf V$，归纳即得 $\rho_n$ 的形状；$(\mathcal Q^a)_{ii}=\pi_i^a$ 与 $(\mathcal Q^avv^{\!\top}\mathcal Q^b)_{ii}=\pi_i^{a+b+1}$ 给出对角元。次数：$\operatorname{diag}\rho_n=\mathsf G_n(\mathcal Q)$，$\mathsf S$ 的多项式部分是 $c\mathsf Q_n+(1-c)\mathsf G_n$，次数是 $\deg\mathsf G_n$，首项系数不小于 $\mathsf G_n$ 的首项系数的 $1-c$ 倍；平方之后 $\mathsf Q_{n+1}$ 是它的平方，其余各项的对角元次数都不超过 $2\deg\mathsf G_n$，系数又都非负，所以 $\deg\mathsf G_{n+1}=2\deg\mathsf G_n$，而 $\mathsf G_0(z)=z$。一次项：$n\ge1$ 时 $\mathsf Q_n$ 的最低次数至少是 $2$，一次项的系数就是 $\mathsf q^{(n)}_{00}$；由乘法表它不小于 $c^2\bigl(\mathsf q^{(n-1)}_{00}\bigr)^2\mathsf M_0$，$\mathsf q^{(0)}_{00}=1$。∎ 按乘法表算出的 $\rho_n$ 另用精确有理数与直接迭代逐元比较（$\mathsf n=3,4,5,8$，$c=\tfrac17,\tfrac12,\tfrac9{10}$，$n\le3$，共 $360$ 组，全部相等，系数全部非负），$\mathsf G_2$ 另用符号计算核对。

**引理 18 的直接后果（手工推导）。** $n\ge1$ 时 $\mathsf G_n(z)/z$ 的系数非负、$z^{2^n-1}$ 的系数为正，所以它在 $z>0$ 上严格递增：$0<\pi_j<\pi_i$ 时 $(\rho_n)_{jj}/(\rho_n)_{ii}<\pi_j/\pi_i$，$\pi_j=\pi_i$ 时两格的对角元每一拍相等。在定理 F 的设定里，这另给出第 (3) 条的一部分：$\pi$ 最大的几格的对角元每一拍相等，其余的格不超过它们，所以每一拍的比在 $\bigl[\lvert\mathsf Z_1\rvert/4,\ 4/\lvert\mathsf Z_2\rvert\bigr]$ 里，两份都不胜出，不用变号与支配。第 (1)(2) 条的胜出与第 (3) 条的极限要某些比趋于零，引理 18 只给出它们不超过初值，仍要引理 17。

**推论 18（权重之比不低于初值；手工推导）。** 设每一拍用同一组按份分开的八格（第一份四格），纯初态满足 $\gamma_1\ge4\gamma_2>0$。则对每个 $0<c<1$ 与每个 $n\ge0$，$\operatorname{Tr}D_n/\operatorname{Tr}A_n\le\gamma_2/\gamma_1\le\tfrac14$；$n\ge1$ 时等号成立当且仅当 $\gamma_1=4\gamma_2$、第一份四格等幅、第二份只占一格（五格等幅的形状）。证明。由引理 18，$\operatorname{Tr}D_n=\sum_m\mathsf c_m\sum_{j\in2}\pi_j^m$、$\operatorname{Tr}A_n=\sum_m\mathsf c_m\sum_{i\in1}\pi_i^m$，$\mathsf c_m\ge0$ 是 $\mathsf G_n$ 里 $z^m$ 的系数（$1\le m\le2^n$）。对每个 $m\ge1$，$\sum_{j\in2}\pi_j^m\le\gamma_2^m$，由幂平均 $\sum_{i\in1}\pi_i^m\ge4(\gamma_1/4)^m$，所以 $\bigl(\sum_{j\in2}\pi_j^m\bigr)/\bigl(\sum_{i\in1}\pi_i^m\bigr)\le\tfrac14(4\gamma_2/\gamma_1)^m\le\gamma_2/\gamma_1$，逐项比较即得。$n\ge1$ 时 $\mathsf c_{2^n}>0$，$m=2^n\ge2$ 这一项取等要求第二份只占一格、第一份四格等幅、$4\gamma_2=\gamma_1$；反过来在这个形状上每个 $m$ 的比都是 $\tfrac14$。∎ 假设不能去掉：同一形状上 $\gamma_1<4\gamma_2$ 时，$\gamma_1\operatorname{Tr}D_1-\gamma_2\operatorname{Tr}A_1=(1-c^2)\gamma_1\gamma_2(\gamma_2-\tfrac14\gamma_1)>0$，第一拍之后的比就严格大于初值。不加假设时，同样的逐项比较给出 $\operatorname{Tr}D_n/\operatorname{Tr}A_n\le\max_{1\le m\le2^n}\bigl(\sum_{j\in2}\pi_j^m\bigr)/\bigl(\sum_{i\in1}\pi_i^m\bigr)$。数值上（`NUM`），$\gamma_1\ge4\gamma_2$ 时这个比对 $n$ 也不增（$3000$ 个形状，$c$ 从 $10^{-3}$ 到 $0.999$，至多 $60$ 拍，共 $95085$ 步，没有一次增大）；这没有证明：第 $n$ 拍的态不再是纯态，引理 18 不能从那一拍重新起算；截口性质对 $c$ 与这一组八格成立时（$\mathfrak F$ 只含这一组八格；没有证明），它由命题 R 第 (1) 条推出。

**定理 S（纯态的门槛，对手逐拍换标架；手工推导，常数用精确有理数核对）。** 设 $0<c\le\tfrac13$，纯初态的 $\gamma_2<\tfrac15$（等价地，权重之比大于 $4$），每一拍的八格在三个顶点标架里任选，两份用同一个（门序列在随动坐标里给出的正是这样的序列，J.5「随动坐标里的一拍」）。则第一份对每一条门序列胜出。所以 $0<c\le\tfrac13$ 时 $r^{(1)}_{\mathrm{best}}(c)=4$。

证明。三个顶点标架记作 $0,1,2$：J.5 的轴标架与负号个数为偶数、为奇数的两个半整标架，下文简称轴、偶、奇。两个不同的顶点标架在每一份里互相无偏：一个的每个向量在另一个下的四个坐标的绝对值都是 $\tfrac12$（J.5 结论 4 第 3 条的证明）。一直用同一个标架的序列由推论 F（$\gamma_2<\tfrac15\le\mathsf r_1/(\mathsf r_1+\mathsf r_2)$）。否则设前 $n\ge1$ 拍用标架 $\mathsf F$，第 $n+1$ 拍换成 $\mathsf F'\ne\mathsf F$；$\gamma_2=0$ 时第二份一直为零，下设 $\gamma_2>0$。

*第 1 步（记号与推论 18）。* $\rho$ 是第 $n-1$ 拍之后的态（$\operatorname{Tr}\rho=1$；$n=1$ 时是初态），$\mathsf g=\operatorname{Tr}(\Pi_2\rho)$（由引理 18，$\mathsf g>0$），$\rho_{ii}$ 是它在 $\mathsf F$ 里的对角元，$\mathsf k=\sum_{j\in2}\rho_{jj}^2/\mathsf g^2\in[\tfrac14,1]$；$\mathsf S=c\rho+(1-c)\operatorname{diag}_{\mathsf F}\rho$，第 $n$ 拍之后的态归一成 $\rho'=\mathsf S^2/\operatorname{Tr}(\Pi_1\mathsf S^2)$，$\mathsf t=\operatorname{Tr}(\Pi_2\rho')$，$\Lambda=\lambda_{\max}(\rho')$，$\mathsf o$ 是 $\rho'$ 在第二份里、$\mathsf F$ 下非对角元的平方和。这两个态都只经过标架 $\mathsf F$，而 $\gamma_1\ge4\gamma_2$，推论 18 给出 $\mathsf g/(1-\mathsf g)\le\tfrac14$ 与 $\mathsf t\le\tfrac14$，即 $\mathsf g\le\tfrac15$。

*第 2 步（换标架的那一拍）。* 记 $\rho''$ 为 $\rho'$ 在 $\mathsf F'$ 里走一拍（不归一），$\rho'^{\mathsf F'}_{ii}$ 为 $\rho'$ 在 $\mathsf F'$ 里的对角元。由 J.5.13 第 8 节「一拍后两份的迹」，$\operatorname{Tr}(\Pi_\alpha\rho'')=c^2\operatorname{Tr}(\Pi_\alpha\rho'^2)+(1-c^2)\sum_{i\in\alpha}(\rho'^{\mathsf F'}_{ii})^2$。第一份：由柯西不等式 $\sum_{i\in1}(\rho'^{\mathsf F'}_{ii})^2\ge\tfrac14$；$\rho'^2\le\Lambda\rho'$ 给出 $\operatorname{Tr}(\Pi_2\rho'^2)\le\Lambda\mathsf t$，又 $\operatorname{Tr}\rho'^2\ge\Lambda^2$，所以 $\operatorname{Tr}(\Pi_1\rho'^2)\ge\Lambda^2-\Lambda\mathsf t$。第二份：由无偏，$\rho'$ 的第二份在 $\mathsf F$ 下的对角部分在 $\mathsf F'$ 的每个向量上的值都是 $\tfrac14\mathsf t$，所以 $\rho'^{\mathsf F'}_{jj}=\tfrac14\mathsf t+\mathsf b_j$，$\mathsf b_j$ 是非对角部分在同一向量上的值；$\sum_j\mathsf b_j=0$（非对角部分的迹为零），$\sum_j\mathsf b_j^2\le\mathsf o$（对角元的平方和不超过弗罗贝尼乌斯范数的平方），于是 $\sum_{j\in2}(\rho'^{\mathsf F'}_{jj})^2\le\tfrac14\mathsf t^2+\mathsf o$。合起来，对任意 $r>0$ 有下式，第二个不等号是对 $\Lambda$ 配方：

$$
\operatorname{Tr}(\Pi_1\rho'')-r\operatorname{Tr}(\Pi_2\rho'')\ \ge\ c^2\Lambda^2-c^2(1+r)\,\mathsf t\Lambda+\frac{1-c^2}4-r(1-c^2)\Bigl(\frac{\mathsf t^2}4+\mathsf o\Bigr)\ \ge\ \frac{\mathsf E}{64},
$$

$\mathsf E=16(1-c^2)-16\mathsf L\,\mathsf t^2-64r(1-c^2)\,\mathsf o$，$\mathsf L=r(1-c^2)+c^2(1+r)^2=r+c^2(1+r+r^2)$。所以 $\mathsf E>0$ 时换标架之后的权重之比大于 $r$；$\mathsf E$ 对 $\mathsf t$、$\mathsf o$ 都递减。

*第 3 步（用 $\rho$ 估计 $\mathsf t$ 与 $\mathsf o$）。* 对第二份里的 $l\ne m$（标架 $\mathsf F$），$(\mathsf S^2)_{lm}=c(\rho_{ll}+\rho_{mm})\rho_{lm}+c^2\sum_{i\ne l,m}\rho_{li}\rho_{im}$（$i$ 取遍八格）。由二阶主子式 $\lvert\rho_{lm}\rvert\le\sqrt{\rho_{ll}\rho_{mm}}$、$\lvert\rho_{li}\rho_{im}\rvert\le\rho_{ii}\sqrt{\rho_{ll}\rho_{mm}}$，又 $\sum_{i\ne l,m}\rho_{ii}=1-\rho_{ll}-\rho_{mm}$、$\rho_{ll}+\rho_{mm}\le\mathsf g$，所以 $\lvert(\mathsf S^2)_{lm}\rvert\le\sqrt{\rho_{ll}\rho_{mm}}\,\bigl(c^2+c(1-c)\mathsf g\bigr)$；平方后对 $l\ne m$ 求和，$\sum_{l\ne m}\rho_{ll}\rho_{mm}=(1-\mathsf k)\mathsf g^2$。归一用的 $\operatorname{Tr}(\Pi_1\mathsf S^2)=c^2\operatorname{Tr}(\Pi_1\rho^2)+(1-c^2)\sum_{i\in1}\rho_{ii}^2\ge\sum_{i\in1}\rho_{ii}^2\ge\tfrac14(1-\mathsf g)^2$（$(\rho^2)_{ii}\ge\rho_{ii}^2$，柯西），而 $\operatorname{Tr}(\Pi_2\mathsf S^2)\le c^2\mathsf g+(1-c^2)\mathsf k\mathsf g^2$（$\rho^2\le\rho$）。于是

$$
\mathsf t\le\frac{4\bigl(c^2\mathsf g+(1-c^2)\mathsf k\mathsf g^2\bigr)}{(1-\mathsf g)^2},\qquad \mathsf o\le\frac{16\bigl(c^2+c(1-c)\mathsf g\bigr)^2(1-\mathsf k)\mathsf g^2}{(1-\mathsf g)^4} .
$$

固定 $\mathsf k$ 时两个右边都随 $\mathsf g$ 增大；代入 $\mathsf g\le\tfrac15$（$c^2+\tfrac15c(1-c)=\tfrac15c(1+4c)$），连同第 1 步的 $\mathsf t\le\tfrac14$：

$$
\mathsf t\le\min\Bigl(\frac14,\ \frac{5c^2+(1-c^2)\mathsf k}4\Bigr),\qquad \mathsf o\le\frac{c^2(1+4c)^2(1-\mathsf k)}{16} .
$$

*第 4 步（对 $\mathsf k$ 取最小）。* 把这两个上界代入 $\mathsf E$，得到 $\mathsf k\in[\tfrac14,1]$ 的一个函数。记 $\hat{\mathsf k}=(1-5c^2)/(1-c^2)$；$c^2\le\tfrac3{19}$ 时 $\hat{\mathsf k}\ge\tfrac14$，$c\le\tfrac13$ 满足。$\mathsf k\ge\hat{\mathsf k}$ 时 $\mathsf t$ 的界是 $\tfrac14$，这个函数随 $\mathsf k$ 增大，最小在 $\hat{\mathsf k}$，由 $(1-c^2)(1-\hat{\mathsf k})=4c^2$ 得 $\mathsf E_{\hat{\mathsf k}}=16(1-c^2)-\mathsf L-16rc^4(1+4c)^2$；$\mathsf k\in[\tfrac14,\hat{\mathsf k}]$ 时 $\mathsf t$ 的界是 $\mathsf k$ 的一次式，这个函数是凹的，最小在端点，$\mathsf k=\tfrac14$ 一端 $\mathsf t\le(1+19c^2)/16$，得

$$
\mathsf E_{1/4}=16(1-c^2)-\frac{\mathsf L\,(1+19c^2)^2}{16}-3rc^2(1-c^2)(1+4c)^2 .
$$

所以 $\mathsf E\ge\min(\mathsf E_{\hat{\mathsf k}},\mathsf E_{1/4})$。

*第 5 步（取 $r=\tfrac{93}{20}$）。* $c<\sqrt{4/7}$ 时二次式 $(12-21c^2)r^2-(48-30c^2)r-9c^2$ 的首项系数为正，在 $r=1$ 处是 $-36$，所以它恰有一个大于 $1$ 的根，就是 $r_Q(c)$；$r>1$ 时它对 $c^2$ 的导数 $-3(r-1)(7r-3)$ 为负，所以 $r_Q(c)$ 随 $c$ 递增。它在 $c=\tfrac13$、$r=\tfrac{93}{20}$ 处是 $\tfrac{127}{400}>0$，所以 $0<c\le\tfrac13$ 时 $\tfrac{93}{20}>r_Q(\tfrac13)\ge r_Q(c)$。$c=\tfrac13$ 时 $\mathsf E_{\hat{\mathsf k}}=\tfrac{149797}{97200}$、$\mathsf E_{1/4}=\tfrac{605039}{291600}$，都为正；固定 $r$ 时两式在 $(0,\tfrac13]$ 上随 $c$ 递减：$\mathsf E_{\hat{\mathsf k}}=(16-r)-c^2(17+r+r^2)-16rc^4(1+4c)^2$，$\mathsf E_{1/4}$ 的第一项递减、被减去的两项递增（$\mathsf L$ 随 $c$ 增大，$c^2(1-c^2)$ 在 $c^2<\tfrac12$ 时递增）。所以 $\mathsf E>0$，第 $n+1$ 拍之后权重之比大于 $\tfrac{93}{20}>r_Q(c)$，又 $c<\sqrt{4/7}$；由 J.5 结论 8 第 3 条第二个条件，第一份对此后每一条门序列胜出。∎

推导只用非严格的不等号，最后一个才严格，所以 $\gamma_2=\tfrac15$ 而序列换过标架时结论照样成立。特别地，五格等幅的纯态一直用它在其中五格等幅的那个标架时永远平局（定理 F），而 $0<c\le\tfrac13$ 时只要某一拍换了标架，第一份就对此后每一条门序列胜出。同一条链配 $r_Q$ 最远到 $c\approx0.345$（`NUM`，对 $c$ 二分）。

**这一招的范围（`NUM`；精确计算）。** 定理 S 只看首次换标架之后的一拍，终端用 $r_Q$。数值上（`NUM`），换标架那一拍之后权重之比的最小值由五格等幅的纯态取到：第一份是第三个顶点标架的一个顶点（在 $\mathsf F$ 与 $\mathsf F'$ 里都四格等幅），第二份是 $\mathsf F$ 的一个顶点，$n=1$，$\gamma_2\to\tfrac15$。这个态在 $\gamma_2=\tfrac15$ 处换标架之后的比是（精确计算，用符号计算）

$$
\frac{16\,(36c^6+48c^5+32c^4+8c^2+1)}{192c^6+192c^5+104c^4+11c^2+1} ,
$$

它与 $r_Q(c)$ 交于 $c=0.4925\ldots$（数值根）：

| $c$ | $0.2$ | $\tfrac13$ | $0.4$ | $0.45$ | $0.5$ |
| --- | --- | --- | --- | --- | --- |
| 换标架之后的比 | $13.226\ldots$ | $8.880\ldots$ | $7.316\ldots$ | $6.482\ldots$ | $5.870\ldots$ |
| $r_Q(c)$ | $4.201\ldots$ | $4.642\ldots$ | $5.033\ldots$ | $5.454\ldots$ | $6.055\ldots$ |

所以只看首次换标架之后的一拍而终端用 $r_Q$，到不了 $c\approx0.4925$ 以上。$c=0.6$ 时这个比是 $5.080\ldots$，低于 J.5.13 第 3 节多拍的证书给出的 $r_{\mathrm{best}}(0.6)\ge6.0013$（计算机辅助的证明），所以任何“权重之比大于某个数的一份对每一条门序列胜出”的判据都不能在换标架后的那一拍认证这个态。

上面的论证每一拍只看权重之比。下面换一个量：态的每个截口上两份之比。对 $0<\gamma_2\le\tfrac15$ 的纯态，在第一拍，对每个 $c$ 与每组按份分开的八格，它都不低于初始的权重之比（定理 R）；“对每个 $0<c<1$ 门槛都是 $\tfrac15$”可由半拍态的一条性质推出（截口性质与命题 R）；这条性质对三个顶点标架只有数值支持，两份各取各的八格时不成立。

**截口的比（定义；手工推导）。** 对半正定的 $X\ne0$ 与 $t\ge0$，$(X-t)_+$ 指本征向量不变、把每个本征值 $\lambda$ 换成 $(\lambda-t)_+$ 得到的矩阵（第 4 节对数用的正部逐个作用在本征值上），即在高度 $t$ 处截去谱的下部；它在两份上的迹之比叫作高度 $t$ 处的截口上两份之比。定义 $X$ 的截口的比

$$
\mathsf R(X)=\inf_{0\le t<\lambda_{\max}(X)}\frac{\operatorname{Tr}\bigl(\Pi_1(X-t)_+\bigr)}{\operatorname{Tr}\bigl(\Pi_2(X-t)_+\bigr)}
$$

（分母为零的项记作 $+\infty$）。$s>0$ 时 $(sX-st)_+=s(X-t)_+$，所以 $\mathsf R(sX)=\mathsf R(X)$，态归一与否不影响它。四条性质。(1) $t=0$ 的一项是权重之比，所以 $\mathsf R(X)\le\operatorname{Tr}(\Pi_1X)/\operatorname{Tr}(\Pi_2X)$；$t$ 在第二大与最大的本征值之间时 $(X-t)_+$ 是最大本征空间上的投影的正数倍，这一项是最大本征空间在两份上的迹之比（最大本征值单重时就是最大本征向量在两份上的份额之比），也不小于 $\mathsf R(X)$。例如纯态 $vv^{\!\top}$ 的每个截口都是 $(1-t)vv^{\!\top}$，所以 $\mathsf R(vv^{\!\top})=\gamma_1/\gamma_2$；五格等幅的纯态在使它五格等幅的那组八格里一直走，轨道上的态都是这五格上单位阵与全一矩阵 $J_5$ 的组合（其余各格为零），它们的谱投影在这五格上的对角元都相等，所以每个截口上两份之比都是 $4$。(2) $\mathsf R(X)\ge r$ 当且仅当对每个 $t\ge0$，$\operatorname{Tr}\bigl((\Pi_1-r\Pi_2)(X-t)_+\bigr)\ge0$（$t\ge\lambda_{\max}$ 时这个式子为零）；它对 $t$ 连续、分段线性，折点是 $X$ 的本征值，所以只需检验 $t=0$ 与 $t$ 等于各个本征值。(3) $\mathsf R(X)\ge r$ 当且仅当对每个在 $[0,\infty)$ 上凸、非负、$\varphi(0)=0$ 的函数 $\varphi$，$\operatorname{Tr}\bigl(\Pi_1\varphi(X)\bigr)\ge r\operatorname{Tr}\bigl(\Pi_2\varphi(X)\bigr)$：$\varphi(s)/s$ 在 $s>0$ 上不减且非负，所以 $\varphi'(0^+)$ 存在且非负，$\varphi(s)=\varphi'(0^+)s+\int_{(0,\infty)}(s-t)_+\,d\varphi'(t)$，$d\varphi'\ge0$，即 $\varphi$ 是 $s$ 与各个 $(s-t)_+$ 的非负组合；反过来 $s$ 与 $(s-t)_+$ 本身就是这样的函数。(4) $\mathsf R(X^2)\ge\mathsf R(X)$：(3) 里的 $\varphi$ 都不减，所以 $s\mapsto\varphi(s^2)$ 在 $[0,\infty)$ 上仍凸、非负、在 $0$ 处为零，把 (3) 用于 $X$ 与这个函数即得。所以一拍里平方那一步不降低 $\mathsf R$，要控制的只是去相干的半拍 $\rho\mapsto\mathsf S$。

**定理 R（纯态的一拍；手工推导）。** 设 $\mathbf f_1,\dots,\mathbf f_{\mathsf n}$ 是任意一组标准正交基，分成两份，第一份 $\mathsf n_1$ 格，$\Pi_1,\Pi_2$ 是两份上的投影；纯态 $vv^{\!\top}$，$\lVert v\rVert=1$，$\pi_i=\langle\mathbf f_i,v\rangle^2$，$\mathcal Q=\sum_i\pi_i\mathbf f_i\mathbf f_i^{\!\top}$，$\gamma_\alpha=\sum_{i\in\alpha}\pi_i$；$0\le c\le1$，$\mathsf S_0=c\,vv^{\!\top}+(1-c)\mathcal Q$。若 $\gamma_2>0$ 且 $\gamma_1/\gamma_2\ge\mathsf n_1$，则对每个 $t\ge0$

$$
\operatorname{Tr}\bigl(\Pi_1(\mathsf S_0-t)_+\bigr)\ \ge\ \frac{\gamma_1}{\gamma_2}\operatorname{Tr}\bigl(\Pi_2(\mathsf S_0-t)_+\bigr),
$$

即 $\mathsf R(\mathsf S_0)=\gamma_1/\gamma_2$，下确界在 $t=0$ 取到（$\mathsf S_0$ 的对角元是 $\pi_i$，$t=0$ 的一项恰是 $\gamma_1/\gamma_2$）。本页的情形是 $\mathsf n=8$、$\mathsf n_1=4$：$0<\gamma_2\le\tfrac15$ 的纯态，对每个 $0<c<1$ 与第一拍任取的按份分开的八格，$\mathsf R(\mathsf S_0)=\gamma_1/\gamma_2$，由性质 (4)，一拍之后的态 $\rho_1$ 满足 $\mathsf R(\rho_1)\ge\gamma_1/\gamma_2$。它包含两个已知的特例：取 $\varphi(s)=s^2$，一拍之后的权重之比不低于初值，这是推论 18 的 $n=1$；看最大本征空间那一项（性质 (1)），一拍之后最大本征向量在两份上的份额之比不低于初值（$0<c<1$ 时最大本征值单重：引理 19 证明第 1 步里的本征方程不要求 $\pi$ 两两不同，大于 $\varepsilon\max_i\pi_i$ 的本征值恰有一个，它的本征向量正比于 $(\lambda-\varepsilon\mathcal Q)^{-1}v$，其余本征值都不超过 $\varepsilon\max_i\pi_i$），$\tfrac12<c<1$ 时这也可由引理 13 的左式读出（$\gamma_1\ge4\gamma_2$ 时那里括号里的比不超过 $1$）。定理 R 对全部截口同时成立。

**引理 19（格的谱测度的凸性；手工推导）。** 设定同定理 R，$0<c<1$，$\varepsilon=1-c$。记 $\mathsf Y_i(t)=\langle\mathbf f_i,(\mathsf S_0-t)_+\mathbf f_i\rangle$。则对每个 $t\ge0$，平面上的点 $(0,0)$ 与各点 $(\pi_i,\mathsf Y_i(t))$ 落在同一条凸折线上：有 $[0,\infty)$ 上的凸函数 $\mathsf H_t$，$\mathsf H_t(0)=0$，对每个 $i$ 有 $\mathsf H_t(\pi_i)=\mathsf Y_i(t)$。

证明。

1. *谱。* 换 $\mathbf f_i$ 的符号可设 $\langle\mathbf f_i,v\rangle=\sqrt{\pi_i}$（变号是与对角的 $\pm1$ 矩阵共轭，不改 $\mathsf Y_i$）。$\pi_i=0$ 的格上 $\mathsf S_0\mathbf f_i=0$，$\mathsf Y_i=0$，点落在原点。其余的格先设 $\pi$ 两两不同，在本证明里按 $\pi$ 从大到小编号为 $1,\dots,\mathsf l$，$\pi_1>\dots>\pi_{\mathsf l}>0$。在这些格张成的空间上，$\lambda$ 是 $\mathsf S_0$ 的本征值当且仅当 $c\sum_j\pi_j/(\lambda-\varepsilon\pi_j)=1$：$\lambda$ 不等于任何 $\varepsilon\pi_j$ 时，本征方程 $(\varepsilon\mathcal Q-\lambda)u+c\,v\langle v,u\rangle=0$ 给出 $u\propto(\lambda-\varepsilon\mathcal Q)^{-1}v$，再与 $v$ 作内积即得；$\lambda=\varepsilon\pi_j$ 不是本征值，否则由第 $j$ 个分量得 $\langle v,u\rangle=0$，从而 $(\varepsilon\mathcal Q-\lambda)u=0$，$u\propto\mathbf f_j$，与 $\langle v,\mathbf f_j\rangle\ne0$ 矛盾。左边在每个不含 $\varepsilon\pi_j$ 的区间上递减，在每个 $(\varepsilon\pi_{j+1},\varepsilon\pi_j)$ 上从 $+\infty$ 降到 $-\infty$，在 $(\varepsilon\pi_1,\infty)$ 上从 $+\infty$ 降到 $0$，在 $\lambda<\varepsilon\pi_{\mathsf l}$ 时为负，所以恰有 $\mathsf l$ 个根，$\lambda_1>\varepsilon\pi_1>\lambda_2>\cdots>\lambda_{\mathsf l}>\varepsilon\pi_{\mathsf l}>0$。第 $k$ 个单位本征向量在格 $i$ 上的分量的平方是 $\varsigma_{ik}=\mathsf W_k\pi_i/(\lambda_k-\varepsilon\pi_i)^2$，$\mathsf W_k=\bigl(\sum_j\pi_j/(\lambda_k-\varepsilon\pi_j)^2\bigr)^{-1}>0$；它们是格 $i$ 的谱测度在各个 $\lambda_k$ 上的权：$\sum_k\varsigma_{ik}=1$，$\sum_k\varsigma_{ik}\lambda_k=(\mathsf S_0)_{ii}=\pi_i$，$\mathsf Y_i(t)=\sum_k\varsigma_{ik}(\lambda_k-t)_+$。
2. *带符号的权。* 设实数 $\mathsf B_k$ 配在点 $\lambda_k$ 上（还可以在 $0$ 处配一个 $\mathsf B_0$），权的总和与一阶矩 $\sum_k\mathsf B_k\lambda_k$ 都为零，并且按点从小到大，权的符号依次是非负、非正、非负（三段，可以有空段）。则 $\Theta(t)=\sum_k\mathsf B_k(\lambda_k-t)_+\ge0$ 对每个实数 $t$。理由：$t$ 低于全部点时 $\Theta(t)$ 等于一阶矩减去 $t$ 乘总和，为零；高于全部点时 $\Theta=0$。$\Theta$ 连续、分段线性，斜率是 $-\sum_{\lambda_k>t}\mathsf B_k=\sum_{\lambda_k\le t}\mathsf B_k$；这个部分和从 $0$ 出发，先不减（第一段）、再不增（第二段）、再不减地回到 $0$（第三段），所以第三段上它非正，整体先非负、后非正。于是 $\Theta$ 先不减、后不增，两端为零，$\Theta\ge0$。
3. *中间的三点。* 取相邻的 $\pi_{i+1}<\pi_i<\pi_{i-1}$，$\mathsf T=(\pi_{i-1}-\pi_i)/(\pi_{i-1}-\pi_{i+1})$，即 $\pi_i=\mathsf T\pi_{i+1}+(1-\mathsf T)\pi_{i-1}$；要证 $\mathsf T\mathsf Y_{i+1}+(1-\mathsf T)\mathsf Y_{i-1}\ge\mathsf Y_i$。取 $\mathsf B_k=\mathsf T\varsigma_{i+1,k}+(1-\mathsf T)\varsigma_{i-1,k}-\varsigma_{ik}=\mathsf W_k\,\mathsf C(\lambda_k)$，$\mathsf C(\lambda)=\mathsf T\pi_{i+1}(\lambda-\varepsilon\pi_{i+1})^{-2}-\pi_i(\lambda-\varepsilon\pi_i)^{-2}+(1-\mathsf T)\pi_{i-1}(\lambda-\varepsilon\pi_{i-1})^{-2}$。总和是 $\mathsf T+(1-\mathsf T)-1=0$，一阶矩是 $\mathsf T\pi_{i+1}+(1-\mathsf T)\pi_{i-1}-\pi_i=0$，$\Theta(t)$ 就是要证的差。通分，$\mathsf C=\Upsilon/\prod_j(\lambda-\varepsilon\pi_j)^2$（乘积取 $j=i-1,i,i+1$）；$\Upsilon$ 的 $\lambda^4$ 系数是 $\mathsf T\pi_{i+1}-\pi_i+(1-\mathsf T)\pi_{i-1}=0$，$\lambda^3$ 系数是 $2\varepsilon\bigl(\mathsf T\pi_{i+1}^2+(1-\mathsf T)\pi_{i-1}^2-\pi_i^2\bigr)>0$（$s\mapsto s^2$ 严格凸），所以 $\Upsilon$ 是首项系数为正的三次多项式。$\Upsilon(\varepsilon\pi_{i+1})>0$、$\Upsilon(\varepsilon\pi_i)<0$、$\Upsilon(\varepsilon\pi_{i-1})>0$（每处只剩一项，符号同那一项的系数），$\lambda\to-\infty$ 时 $\Upsilon<0$，所以三个根各在 $(-\infty,\varepsilon\pi_{i+1})$、$(\varepsilon\pi_{i+1},\varepsilon\pi_i)$、$(\varepsilon\pi_i,\varepsilon\pi_{i-1})$ 里。$\mathsf C(0)=\varepsilon^{-2}\bigl(\mathsf T/\pi_{i+1}+(1-\mathsf T)/\pi_{i-1}-1/\pi_i\bigr)>0$（$s\mapsto1/s$ 在 $s>0$ 上严格凸），所以 $\Upsilon(0)>0$，第一个根是负的。于是在 $\lambda>0$ 上 $\mathsf C$ 的符号依次是正、负、正；各 $\lambda_k>0$、$\mathsf W_k>0$，由第 2 步，$\Theta\ge0$。
4. *含原点的三点。* $\mathsf l\ge2$ 时还要看 $(0,0)$、$(\pi_{\mathsf l},\mathsf Y_{\mathsf l})$、$(\pi_{\mathsf l-1},\mathsf Y_{\mathsf l-1})$，即证 $\mathsf Y_{\mathsf l}\le(\pi_{\mathsf l}/\pi_{\mathsf l-1})\,\mathsf Y_{\mathsf l-1}$。取 $\mathsf T=1-\pi_{\mathsf l}/\pi_{\mathsf l-1}$，在 $0$ 处配权 $\mathsf B_0=\mathsf T>0$，在 $\lambda_k$ 处配 $\mathsf B_k=(1-\mathsf T)\varsigma_{\mathsf l-1,k}-\varsigma_{\mathsf l,k}=\mathsf W_k\pi_{\mathsf l}\bigl[(\lambda_k-\varepsilon\pi_{\mathsf l-1})^{-2}-(\lambda_k-\varepsilon\pi_{\mathsf l})^{-2}\bigr]$，它与 $2\lambda_k-\varepsilon(\pi_{\mathsf l}+\pi_{\mathsf l-1})$ 同号。总和为 $0$，一阶矩为 $(1-\mathsf T)\pi_{\mathsf l-1}-\pi_{\mathsf l}=0$，符号依次是正（原点）、负、正，由第 2 步得结论（$t\ge0$ 时原点的权不进入 $\Theta$）。第 3、4 步覆盖了折线上每个中间的顶点（$\mathsf l=1$ 时没有），所以过 $(0,0)$ 与各点的分段线性插值、在最右一点之外按最后一段的斜率延长，就是所要的 $\mathsf H_t$。
5. *相等的格。* $\mathsf Y_i(t)$ 对 $v$ 连续（$X\mapsto(X-t)_+$ 连续）；$\pi$ 相等的两格的 $\mathsf Y$ 相等，因为交换这两格保持 $v$，也就保持 $\mathsf S_0$。把正的分量扰动成两两不同、保持原有的严格大小次序，再取极限：对横坐标两两不同的任意三点，“中间的点不高于两端的弦”在扰动后成立，取极限仍成立；横坐标相同的点重合，所以极限的点仍在一条凸折线上。∎

**定理 R 的证明。** $c=1$ 时 $\mathsf S_0=vv^{\!\top}$，每个截口上两份之比都是 $\gamma_1/\gamma_2$；$c=0$ 时 $\mathsf S_0=\mathcal Q$，下面的论证取 $\mathsf H_t(x)=(x-t)_+$ 即可。设 $0<c<1$，$\mathsf H=\mathsf H_t$ 取自引理 19。$\mathsf H$ 凸、$\mathsf H(0)=0$，所以 $\mathsf H(x)/x$ 在 $x>0$ 上不减。第二份：每个 $\pi_j\le\gamma_2$，所以 $\sum_{j\in2}\mathsf Y_j=\sum_{j\in2,\,\pi_j>0}\pi_j\,\mathsf H(\pi_j)/\pi_j\le\mathsf H(\gamma_2)$。第一份：由延森不等式（$\pi_i=0$ 的格算在内），$\sum_{i\in1}\mathsf Y_i=\sum_{i\in1}\mathsf H(\pi_i)\ge\mathsf n_1\mathsf H(\gamma_1/\mathsf n_1)$；又 $\gamma_1/\mathsf n_1\ge\gamma_2>0$，所以 $\mathsf n_1\mathsf H(\gamma_1/\mathsf n_1)=\gamma_1\,\mathsf H(\gamma_1/\mathsf n_1)/(\gamma_1/\mathsf n_1)\ge\gamma_1\,\mathsf H(\gamma_2)/\gamma_2$。合起来 $\operatorname{Tr}\bigl(\Pi_1(\mathsf S_0-t)_+\bigr)=\sum_{i\in1}\mathsf Y_i\ge(\gamma_1/\gamma_2)\sum_{j\in2}\mathsf Y_j=(\gamma_1/\gamma_2)\operatorname{Tr}\bigl(\Pi_2(\mathsf S_0-t)_+\bigr)$。∎ 假设 $\gamma_1/\gamma_2\ge\mathsf n_1$ 不能去掉：第一份四格等幅、第二份只占一格的形状上取 $\gamma_1<4\gamma_2$（$0<c<1$），推论 18 后面“假设不能去掉”一句的式子说明一拍之后的权重之比低于初值，即 $\varphi(s)=s^2$ 时性质 (3) 的不等式不成立，所以 $\mathsf R(\mathsf S_0)<\gamma_1/\gamma_2$。

**截口性质（$n=0$ 已证；$n\ge1$ 时对三个顶点标架与固定的八格是猜想，只有 `NUM`；两份各取各的八格时不成立）。** 固定 $0<c<1$ 与一类按份分开的八格 $\mathfrak F$，例如：只含一组八格；三个顶点标架（两份用同一个）；两份各自在三个顶点标架里取的九组八格；全部按份分开的八格（两份各取一组标准正交基）。说截口性质对 $(c,\mathfrak F)$ 成立，是指：对每个 $\gamma_1\ge4\gamma_2>0$ 的纯初态、每条取自 $\mathfrak F$ 的八格序列与每个 $n\ge0$，记 $\rho_n$ 为第 $n$ 拍之后的态、$\mathsf z_n=\operatorname{Tr}A_n/\operatorname{Tr}D_n$ 为它的权重之比，第 $n+1$ 拍的半拍态 $\mathsf S_n=c\rho_n+(1-c)\operatorname{diag}\rho_n$（$\operatorname{diag}$ 取在第 $n+1$ 拍的八格上）满足

$$
\mathsf R(\mathsf S_n)=\mathsf z_n ,
$$

即 $\mathsf S_n$ 的每个截口上两份之比都不低于 $\rho_n$ 的权重之比（$\mathsf S_n$ 与 $\rho_n$ 的对角元相同，两份的迹也相同，由性质 (1) 只需证 $\ge$）。这是半拍态 $\mathsf S_n$ 的性质，与 $c$ 有关，不是关于 $\rho_n$ 本身的性质。$n=0$ 就是定理 R，对每个 $c$ 与每组八格已证。$n\ge1$ 时：$\mathfrak F$ 只含一组八格，或是三个顶点标架（两份用同一个）时，没有证明，也没有找到反例（`NUM`）；$\mathfrak F$ 是两份各取顶点标架的九组八格时，它对 $c=\tfrac1{10}$ 不成立（精确计算）；$\mathfrak F$ 是全部按份分开的八格时，在 $c=0.1,\ 0.2,\ \dots,\ 0.9$ 上都找到违反（`NUM`）。见下面「截口性质不成立的情形」与「截口性质的数值与一般的态的反例」。

**命题 R（截口性质推出胜出；手工推导，条件性的结论）。** 设截口性质对 $(c,\mathfrak F)$ 成立（这个前提没有证明），纯初态满足 $\gamma_1\ge4\gamma_2>0$，八格序列取自 $\mathfrak F$。则 (1) $\mathsf z_n$ 与 $\mathsf R(\rho_n)$ 都对 $n$ 不减，且 $\mathsf R(\rho_{n+1})\ge\mathsf z_n$；(2) $\gamma_1>4\gamma_2$（即 $\gamma_2<\tfrac15$）时 $\mathsf z_n\to\infty$，第一份胜出。所以截口性质对 $c$ 与三个顶点标架成立时 $r^{(1)}_{\mathrm{best}}(c)=4$。对全部按份分开的八格，这个前提不成立（下面的反例），命题 R 在那一类上没有内容；对手每一拍任取按份分开的八格时门槛是否仍是 $\tfrac15$（这比截口性质弱），没有证明，也没有找到反例；这时前两拍权重之比不减已证（下面的定理 W）。

证明。记 $\mathsf z=\mathsf z_n$，$\mathsf S=\mathsf S_n$。

1. *单调。* $s\ge0$ 时 $s^2=2\int_0^\infty(s-t)_+\,dt$，所以 $\operatorname{Tr}\bigl((\Pi_1-\mathsf z\Pi_2)\mathsf S^2\bigr)=2\int_0^\infty\operatorname{Tr}\bigl((\Pi_1-\mathsf z\Pi_2)(\mathsf S-t)_+\bigr)dt\ge0$，被积函数由截口性质与性质 (2) 非负。$\rho_{n+1}$ 正比于 $\mathsf S^2$，而 $\operatorname{Tr}(\Pi_2\mathsf S^2)\ge\sum_{j\in2}(\rho_n)_{jj}^2>0$，所以 $\mathsf z_{n+1}\ge\mathsf z_n$。由性质 (4) 与截口性质，$\mathsf R(\rho_{n+1})\ge\mathsf R(\mathsf S)=\mathsf z_n$；由性质 (1)，$\mathsf z_n\ge\mathsf R(\rho_n)$。
2. *严格。* 设 $\mathsf z>4$。若 $\operatorname{Tr}\bigl((\Pi_1-\mathsf z\Pi_2)\mathsf S^2\bigr)=0$，非负连续的被积函数恒为零：$\operatorname{Tr}\bigl((\Pi_1-\mathsf z\Pi_2)(\mathsf S-t)_+\bigr)=0$ 对每个 $t\ge0$。它在 $t=0$ 右侧的斜率是 $-\operatorname{Tr}\bigl((\Pi_1-\mathsf z\Pi_2)E\bigr)$，$E$ 是 $\mathsf S$ 的值域上的投影，所以这个迹为零。$\mathsf S\ge(1-c)\operatorname{diag}\rho_n$，所以 $\mathsf S$ 的值域包含每个 $(\rho_n)_{ii}>0$ 的格；$(\rho_n)_{ii}=0$ 的格上 $\rho_n\mathbf f_i=0$（半正定），$\mathsf S\mathbf f_i=0$。于是值域就是 $(\rho_n)_{ii}>0$ 的格张成的空间，这个迹等于第一份里这样的格数减去 $\mathsf z$ 乘第二份里这样的格数；前者不超过 $4$，后者由 $\operatorname{Tr}D_n>0$ 至少是 $1$，所以迹不超过 $4-\mathsf z<0$，矛盾。故 $\mathsf z_n>4$ 时 $\mathsf z_{n+1}>\mathsf z_n$。
3. *一致的增量。* 设 $\mathsf z_0>4$，取 $\bar{\mathsf z}>\mathsf z_0$。$\mathcal W$ 记从所设的初态出发、经取自 $\mathfrak F$ 的有限序列到达、按总迹归一、权重之比在 $[\mathsf z_0,\bar{\mathsf z}]$ 里的态的集合的闭包：它是紧的，其上 $\operatorname{Tr}D\ge1/(1+\bar{\mathsf z})$，所以权重之比 $\mathsf z(\rho)$ 连续且在 $[\mathsf z_0,\bar{\mathsf z}]$ 里。$\mathfrak F$ 也是紧的（有限个标架，或两份各一组标准正交基）。对固定的八格与 $t$，$\rho\mapsto\operatorname{Tr}\bigl((\Pi_1-\mathsf z(\rho)\Pi_2)(\mathsf S-t)_+\bigr)$ 连续（$X\mapsto(X-t)_+$ 连续），在可达的态上非负（截口性质用于延长一拍的序列），所以在 $\mathcal W$ 上也非负。第 2 步只用到这一条、$\mathsf z>4$ 与 $\operatorname{Tr}D>0$，所以 $\operatorname{Tr}\bigl((\Pi_1-\mathsf z(\rho)\Pi_2)\mathsf S^2\bigr)/\operatorname{Tr}\mathsf S^2$ 在紧集 $\mathcal W\times\mathfrak F$ 上连续且处处为正，有正的最小值 $\mathsf J$。
4. *胜出。* 只要 $\mathsf z_n\le\bar{\mathsf z}$，按总迹归一的 $\rho_n$ 就在 $\mathcal W$ 里（第 1 步给出 $\mathsf z_n\ge\mathsf z_0$），$\mathsf z_{n+1}-\mathsf z_n=\operatorname{Tr}\bigl((\Pi_1-\mathsf z_n\Pi_2)\mathsf S_n^2\bigr)/\operatorname{Tr}(\Pi_2\mathsf S_n^2)\ge\mathsf J$。所以有限拍之后 $\mathsf z_n>\bar{\mathsf z}$，此后不再回落；$\bar{\mathsf z}$ 任意，$\mathsf z_n\to\infty$，较轻一份的权重 $1/(1+\mathsf z_n)$ 趋于零。∎

命题 R 不经过 $r_Q$，也不要求 $c<\sqrt{4/7}$。$\gamma_1=4\gamma_2$ 不在第 (2) 条里：五格等幅的纯态一直用它的那组八格时永远平局（定理 F）。截口性质说的是半拍态 $\mathsf S_n$，不是 $\rho_n$：$\mathsf R(\rho_n)$ 本身可以明显低于 $\mathsf z_n$（数值上低于 $0.33\,\mathsf z_n$，`NUM`），在三个顶点标架的序列上，数值上半拍又把它抬回 $\mathsf z_n$。对一般的态截口性质不成立，$\mathsf R\ge4$ 也不是对一般的态前向不变的（下面的反例），所以证明它要用到可达态的结构；在可达态上它还与八格的类有关（下面「截口性质不成立的情形」）。第二拍起，引理 19 的凸折线在当拍的八格里不再成立（数值上有反例，`NUM`），定理 R 的证法不能逐字搬到 $n\ge1$。

**截口性质不成立的情形（精确计算；`NUM`）。** 两份各取各的八格时，截口性质在 $n=1$ 就不成立。例子（精确计算）：$c=\tfrac1{10}$，纯初态正比于 $(396,400,400,400\mid399,0,0,0)$（轴标架里的分量，权重之比 $\tfrac{212272}{53067}\approx4.0000754$）；第一拍两份都用轴标架，第二拍第一份用奇标架（四格是 $\tfrac12(-1,1,1,1)$、$\tfrac12(1,-1,1,1)$、$\tfrac12(1,1,-1,1)$、$\tfrac12(1,1,1,-1)$），第二份仍用轴标架。第一拍之后的权重之比是 $\mathsf z_1=\tfrac{292906969156}{73218821781}\approx4.0004327$。第二拍的半拍态 $\mathsf S_1$ 只在前五格上非零，在第一份后三格的置换下不变：它有一个二重本征值 $\mathsf j$（本征向量在第一份的后三格上，分量之和为零），另外三个非零本征值是 $(1,0,0,0\mid0)$、$(0,1,1,1\mid0)$、$(0,0,0,0\mid1)$ 张成的不变子空间上一个有理系数三次多项式的根；按迹归一，四个值约为 $0.19531556<0.19538041<0.19619134<0.21773226$，第二个是 $\mathsf j$。记最小的根为 $\mathsf i$，它的本征向量在第二份上的份额为 $\mathsf U$（约 $0.5580$）。$\mathsf j$ 以下只有 $\mathsf i$ 一个非零本征值，而 $\operatorname{Tr}\bigl((\Pi_1-\mathsf z_1\Pi_2)\mathsf S_1\bigr)=0$，前五格上 $\Pi_1-\mathsf z_1\Pi_2$ 的迹是 $4-\mathsf z_1$，所以 $\operatorname{Tr}\bigl((\Pi_1-\mathsf z_1\Pi_2)(\mathsf S_1-\mathsf j)_+\bigr)=\mathsf j\,(\mathsf z_1-4)+(\mathsf j-\mathsf i)\bigl(1-(1+\mathsf z_1)\mathsf U\bigr)$。$\mathsf U$ 是 $\mathsf i$ 的有理函数；把 $\mathsf i$ 圈在一个按迹归一宽度小于 $10^{-30}$ 的有理区间里，用精确有理数定出右边为负（按迹归一约 $-3.2\times10^{-5}$）。所以高度 $\mathsf j$ 处截口上两份之比（约 $3.99363$）低于 $\mathsf z_1$，$\mathsf R(\mathsf S_1)<\mathsf z_1$。走完这一拍，权重之比 $\mathsf z_2\approx4.0009216$ 仍高于 $\mathsf z_1$：不成立的是截口性质，不是权重之比的单调。这个例子靠的是“双重平局”附近的一阶效应。纯态 $(1,1,1,1\mid1,0,0,0)/\sqrt5$ 在第一拍与第二拍的八格里都是五格等幅的；从它出发两拍都是平局，$\mathsf S_1$ 在前五格上是单位阵与 $J_5$ 的组合，有一个四重本征值，每个截口上两份之比都是 $4$。初态偏离它一个小量时，四重本征值分裂成一簇；这一簇的四个本征向量在第二份上的份额之和是 $\tfrac45$，其中最低的一个的份额超过 $\tfrac15$ 时，在它与上面一个本征值之间的高度上，截口上的比就低于权重之比，差与偏离的大小成正比，而权重之比只变动偏离的二阶。对上面这组八格（第一份从轴换到奇，第二份不动），$0<c<\tfrac{5\sqrt5-9}{11}\approx0.198$ 时，第一份里分量之和为零的每个方向的小偏离都导致违反（手工推导，另用符号计算与直接的数值核对）。推导：在四重本征值的本征空间上，$\mathsf S_1$ 对偏离的一阶变化是一个 $4\times4$ 的对称矩阵 $\mathsf O$，这一簇到一阶就是 $\mathsf O$ 的四个本征值；记 $\mathbf g$ 为第二份那一格在这个本征空间上的投影方向的单位向量。这样的偏离不改变权重之比的一阶，所以截口性质到一阶等价于：对每个实数 $t$（以偏离的大小为单位、从四重本征值量起的高度），$\langle\mathbf g,(t-\mathsf O)_+\mathbf g\rangle\le\tfrac14\operatorname{Tr}(t-\mathsf O)_+$。这是说 $\mathsf O$ 在 $\mathbf g$ 上的谱测度按凸序不超过它的四个本征值上的均匀测度；两者的均值相同（$\langle\mathbf g,\mathsf O\mathbf g\rangle=\tfrac14\operatorname{Tr}\mathsf O=0$），所以必须有 $\langle\mathbf g,\mathsf O^2\mathbf g\rangle\le\tfrac14\operatorname{Tr}\mathsf O^2$。直接算出 $\langle\mathbf g,\mathsf O^2\mathbf g\rangle-\tfrac14\operatorname{Tr}\mathsf O^2$ 等于 $-(11c^2+18c-4)$ 乘以偏离的长度的平方再乘以一个只与 $c$ 有关的正数，与方向无关；$c<\tfrac{5\sqrt5-9}{11}$ 时它为正，上面的不等式在某个 $t$ 上不成立，违反与偏离的大小成正比。在 $\tfrac{5\sqrt5-9}{11}$ 与 $0.99$ 之间取的十三个 $c$ 上（每个 $c$ 两万个随机方向），这组八格没有一阶的违反（`NUM`）；一阶没有违反不排除二阶的违反。一般的八格（`NUM`）：第二拍的八格取使这个纯态仍五格等幅的一般的八格，并让初态的八个分量与第二拍的八格一起偏离一个小量，对 $\mathsf R(\mathsf S_1)/\mathsf z_1-1$ 除以偏离的大小做爬山（偏离的大小取 $10^{-4}$，最好的读数另用 $10^{-5}$ 与 $10^{-6}$ 核对，三者一致）。在 $c=0.1,\ 0.2,\ \dots,\ 0.9$ 上都找到负的读数，找到的幅度（爬山的结果，不是最大值）从 $c=0.1$ 的约 $1.6$ 减小到 $c=0.9$ 的不到 $10^{-3}$；$c=0.95$ 上两轮爬山没有找到。另一套独立写成的搜索在 $c=0.5,\ 0.6,\ \dots,\ 0.9$ 上也找到违反，其中 $c=0.5,\ 0.7,\ 0.9$ 的三个另用 $50$ 位精度核对。随机取的偏离里导致违反的很少（比例随取法与 $c$ 而变，所试的两种取法里最多约千分之三），所以随机的八格序列看不到它。不取极限的例子（$100$ 位精度）：$c=0.3$，初始的权重之比约 $4.0000019$，两拍都用一般的按份分开的八格；$\mathsf z_1\approx4.000521$，$\mathsf R(\mathsf S_1)\approx3.991397$（在 $\mathsf S_1$ 第四大的本征值处截断），$\mathsf z_2\approx4.001201$，而 $\mathsf R(\rho_2)\approx3.995519<4$：对一般的八格，$\mathsf R(\rho_n)$ 对 $n$ 不减与 $\mathsf R(\rho_n)\ge4$ 也都不成立。这些例子里权重之比都逐拍上升；找到的违反都要求初始的权重之比离 $4$ 不到约 $10^{-3}$（初始的比不低于 $4.01$ 的搜索没有找到）。三个顶点标架（两份用同一个）不出现这种双重平局：第二份的那一格在另一个顶点标架里摊到四格上，换标架之后不再是平局。在三个顶点标架与固定的八格这两类上，同样的近平局检验（初态八个分量的小偏离，大小 $10^{-4}$，至多四拍，对高度 $t>0$ 处截口上的比与权重之比的差的最小值做爬山，$c=0.1,\ 0.3,\ 0.5,\ 0.7,\ 0.9$）没有找到违反（`NUM`）。另一套独立写成的检验（顶点标架至多四拍的全部序列，固定的八格至多十拍；随机的偏离，其中一组先去掉使权重之比一阶变动的分量，再加爬山）也没有找到（`NUM`）。

**截口性质的数值与一般的态的反例（`NUM`；精确计算）。** 截口性质对一般的态不成立，$\mathsf R\ge4$ 也不是对一般的态前向不变的（精确计算）。例子：第一份四格 $\mathbf f_1,\dots,\mathbf f_4$、第二份一格 $\mathbf f_5$ 上（其余三格为零），$\mathsf v_1=(1,1,1,1\mid1)/\sqrt5$，$\mathsf v_2=(2,-1,-1,-1\mid1)/\sqrt8$（两者正交），$\rho=\mathsf v_1\mathsf v_1^{\!\top}+\tfrac12\mathsf v_2\mathsf v_2^{\!\top}$。它的权重之比是 $\tfrac{33}7$；截口上两份之比在 $t\in[\tfrac12,1)$ 上是 $4$，在 $[0,\tfrac12)$ 上大于 $4$（分子减去四倍的分母是 $\tfrac3{16}-\tfrac38t$），所以 $\mathsf R(\rho)=4$。在这组格里走半拍：$\mathsf S$ 在这五格上的元素全为正，最大本征向量为正、在第一份后三格的置换下不变；用精确有理数算出，$c=\tfrac35$ 与 $c=\tfrac9{10}$ 时它在第一份上的份额小于第二份上的四倍（两份之比约为 $3.9933$ 与 $3.9908$），所以 $\mathsf R(\mathsf S)<4$，又 $\mathsf S^2$ 的最大本征向量与 $\mathsf S$ 的相同，$\mathsf R(\mathsf S^2)<4$。证书的做法：约化到三维，在含最大本征值的一个宽 $10^{-9}$ 的有理区间上，用精确有理数界住“第一份的份额减四倍第二份的份额”的符号。把第二个本征值 $\tfrac12$ 换成 $0.2$ 或 $0.05$，或取 $c=0.3$，$\mathsf R$ 不降（`NUM`）。截口性质的数值（双精度）：三个顶点标架逐拍任选、两份各取随机正交阵逐拍任选，两类序列各在 $c=0.1,\ 0.3,\ 0.5,\ 0.7,\ 0.9,\ 0.97$ 上取 $500$ 个纯初态（初始的权重之比取 $4,\ 4.2,\ 5,\ 8$；形状有五格等幅在三个顶点标架里的摆法、它附近的扰动与随机方向），每条至多 $10$ 拍，共约 $5.5\times10^4$ 个半拍态；每个截口上 $\operatorname{Tr}\bigl(\Pi_1(\mathsf S-t)_+\bigr)\operatorname{Tr}(\Pi_2\mathsf S)-\operatorname{Tr}\bigl(\Pi_2(\mathsf S-t)_+\bigr)\operatorname{Tr}(\Pi_1\mathsf S)$（除以截口的迹与 $\mathsf S$ 的迹之积）的最小值是 $-1.9\times10^{-14}$，出现在平局的轨道上，是舍入；随机取的八格碰不到上一段的违反，所以其中两份各取随机正交阵的那一半不说明什么。三个顶点标架上另有全树的检验：$142$ 个纯初态（五格等幅的摆法 $72$ 个、它附近的扰动 $40$ 个、随机方向 $30$ 个），初始的权重之比取 $4,\ 4.001,\ 4.2$，$c=0.05,\ 0.1,\ 0.3,\ 0.65,\ 0.7,\ 0.8,\ 0.9,\ 0.95,\ 0.97,\ 0.99$，每个节点试三个标架，到深度 $8$（每个 $c$ 与每个初始的比约 $4.2\times10^6$ 个半拍态），另有 $c=0.5$ 到深度 $7$；这一组的读数是同一个差除以 $\mathsf S$ 的迹的平方（归一与上面不同），最小值是 $-3.4\times10^{-14}$，也出现在平局的轨道上。另一组独立的程序（$c=0.05,\ 0.3,\ 0.6,\ 0.9,\ 0.98$ 各 $300$ 条、$8$ 拍，$c=0.1,\ 0.5,\ 0.9$ 各 $400$ 条、$6$ 拍，两类标架）得到的 $\mathsf R(\mathsf S_n)/\mathsf z_n$ 都在 $1$ 的舍入范围内：最低的读数是 $0.999999992$（$c=0.05$），对那个半拍态用 $40$ 位精度重算，每个截口上的比都不低于 $t=0$ 的一项。同一组轨道上 $\mathsf R(\rho_n)/\mathsf z_n$ 低于 $0.33$。第二拍起引理 19 的凸折线不成立：在 $c=0.05,\ 0.3,\ 0.6,\ 0.9$ 的随机轨道上（两类标架，至多 $6$ 拍），“第二份的点落在原点与第一份各点的下凸包之下”有违反，缺口按最大本征值归一低于 $-0.027$。固定同一组八格时也是这样（`NUM`，$50$ 位精度）：纯初态只在一组八格的三格上有权重，依次是 $\tfrac1{12},\ \tfrac2{12},\ \tfrac9{12}$，$c=\tfrac25$，每一拍都用这组八格；第二拍的半拍态 $\mathsf S_1$（按迹归一）在这三格上的对角元约为 $0.0290,\ 0.0756,\ 0.8955$，在它第二大的本征值处截断，前两格上截口的对角元与 $\mathsf S_1$ 的对角元之比约为 $0.1158$ 与 $0.1068$，较轻的格反而较高，所以原点与这两格的点不在一条凸折线上。

**对手任取八格时的权重之比（引理 20、定理 W：手工推导与计算机辅助的证明；第三拍起 `NUM`）。** 「截口性质不成立的情形」的例子里，权重之比仍逐拍上升。权重之比不减比截口性质弱，对全部按份分开的八格可以直接问：它化成只关于当拍的态的一个条件，与下一拍的八格无关。

**引理 20（对手任取八格时一拍之后权重之比的最小值；手工推导）。** 设 $\rho\ge0$ 的对角块是 $A,D$、跨叶块是 $B$，$\operatorname{Tr}A>0$，$\operatorname{Tr}D>0$，$0<c<1$。在全部按份分开的八格（两份各取一组标准正交基）上，走一拍之后两份权重之比的最小值是

$$
\mathfrak z(\rho)=\frac{\tfrac14(1-c^2)(\operatorname{Tr}A)^2+c^2\bigl(\operatorname{Tr}A^2+\lVert B\rVert_F^2\bigr)}{\operatorname{Tr}D^2+c^2\lVert B\rVert_F^2},
$$

取到它的恰是这样的八格：$A$ 在第一份的四格里对角元相等，$D$ 在第二份的四格里是对角的。所以“每组按份分开的八格都不降低 $\rho$ 的权重之比”等价于 $\mathfrak z(\rho)\ge\operatorname{Tr}A/\operatorname{Tr}D$。证明。由 J.5.13 第 8 节「一拍后两份的迹」，在八格 $\mathbf f_1,\dots,\mathbf f_8$ 里走一拍之后第 $\alpha$ 份的迹是 $c^2\operatorname{Tr}(\Pi_\alpha\rho^2)+(1-c^2)\sum_{i\in\alpha}\rho_{ii}^2$，$\rho_{ii}=\langle\mathbf f_i,\rho\mathbf f_i\rangle$；其中 $\operatorname{Tr}(\Pi_1\rho^2)=\operatorname{Tr}A^2+\lVert B\rVert_F^2$、$\operatorname{Tr}(\Pi_2\rho^2)=\operatorname{Tr}D^2+\lVert B\rVert_F^2$ 与八格无关（$\lVert\cdot\rVert_F$ 是弗罗贝尼乌斯范数）。第一份里 $\sum_{i\in1}\rho_{ii}^2\ge\tfrac14(\operatorname{Tr}A)^2$，等号当且仅当四个对角元相等；第二份里 $\sum_{j\in2}\rho_{jj}^2\le\operatorname{Tr}D^2$（对角元的平方和不超过全部元素的平方和），等号当且仅当 $D$ 在这四格里是对角的。两个等号可以同时取到：第二份取 $D$ 的本征基；第一份取 $A$ 的本征基 $\mathbf u_1,\dots,\mathbf u_4$ 的四个组合 $\tfrac12(\mathbf u_1\pm\mathbf u_2\pm\mathbf u_3\pm\mathbf u_4)$，三个符号依次取 $(+,+,+)$、$(+,-,-)$、$(-,+,-)$、$(-,-,+)$，它们两两正交，$A$ 在每一个上的值都是 $\tfrac14\operatorname{Tr}A$。分子与分母都为正，所以比取到最小值当且仅当分子最小且分母最大。∎

通分之后（手工推导），$\mathfrak z(\rho)\ge\operatorname{Tr}A/\operatorname{Tr}D$ 等价于

$$
\tfrac14\operatorname{Tr}A\,\bigl(\operatorname{Tr}A\operatorname{Tr}D-4\operatorname{Tr}D^2\bigr)+c^2\Bigl(\operatorname{Tr}D\,\bigl\lVert A-\tfrac14(\operatorname{Tr}A)\,I\bigr\rVert_F^2-(\operatorname{Tr}A-\operatorname{Tr}D)\,\lVert B\rVert_F^2\Bigr)\ge0 .
$$

第一项只含两份的迹与 $\operatorname{Tr}D^2$：因为 $\operatorname{Tr}D^2\le(\operatorname{Tr}D)^2$（等号当且仅当 $D$ 的秩为一），它不小于 $\tfrac14\operatorname{Tr}A\operatorname{Tr}D\,(\operatorname{Tr}A-4\operatorname{Tr}D)$，权重之比不低于 $4$ 时非负。第二项里，$A$ 偏离单位阵的倍数的那一部分使这个式子增大；第一份较重（$\operatorname{Tr}A>\operatorname{Tr}D$）时，跨叶块使它减小。

三个例子（手工推导）。(1) 纯态：$\mathfrak z(vv^{\!\top})=\dfrac{\gamma_1}{\gamma_2}\cdot\dfrac{\tfrac14(1-c^2)\gamma_1+c^2}{\gamma_2+c^2\gamma_1}$，第二个分式的分子减分母是 $\tfrac14(1-c^2)(\gamma_1-4\gamma_2)$。所以每组按份分开的八格都不降低纯态的权重之比，当且仅当 $\gamma_1\ge4\gamma_2$；$\gamma_1>4\gamma_2$ 时每组八格都严格抬高它；$\gamma_1=4\gamma_2$ 时不变的恰是使 $v$ 五格等幅（第一份四格等幅、第二份只占一格）的八格；$\gamma_1<4\gamma_2$ 时，使 $v$ 在第一份四格等幅、在第二份只占一格的那组八格严格降低它。$\gamma_1\ge4\gamma_2$ 时的 $\mathsf z_1\ge\mathsf z_0$ 也可由定理 R 对 $t$ 积分得到；这里的式子还给出全部八格上的最小值与取到它的八格。(2) 平局的轨道：五格上单位阵与 $J_5$ 的组合满足 $\mathfrak z=4$，等于它的权重之比，取到最小值的八格里就有使它平局的那一组。(3) 一般的态：权重之比为 $r$ 的态都满足 $\mathfrak z(\rho)\ge r$，当且仅当 $c<\sqrt{4/7}$ 且 $r\ge r_Q(c)$。这就是 J.5 结论 8 第 3 条第二个条件的证明：那里对态取最小得到的二次式正是定义 $r_Q$ 的那个，界可以取到；$r<4$ 时纯态已经不满足。纯态与平局的轨道上的门槛是 $4$；一般的态上，$c<\sqrt{4/7}$ 时是 $r_Q(c)>4$，$c\ge\sqrt{4/7}$ 时没有这样的门槛：差别来自可达的态的结构。

**定理 W（纯态的前两拍；手工推导，其中第 4 步的非负性与零点集是计算机辅助的证明）。** 设 $0<c<1$，纯初态满足 $\gamma_1\ge4\gamma_2>0$，前两拍各任取一组按份分开的八格（两拍的可以不同）。则

$$
\mathsf z_2\ge\mathsf z_1\ge\mathsf z_0 ,
$$

$\gamma_1>4\gamma_2$ 时两个不等号都严格。$\gamma_1=4\gamma_2$ 时，$\mathsf z_1=\mathsf z_0$ 当且仅当 $v$ 在第一拍的八格里五格等幅，$\mathsf z_2=\mathsf z_1$ 当且仅当 $v$ 在两拍的八格里都五格等幅。换一种说法：对第一拍的每组八格，$\mathfrak z(\rho_1)\ge\mathsf z_1$，等号当且仅当 $\gamma_1=4\gamma_2$ 且 $v$ 在这组八格里五格等幅。

证明。$\mathsf z_1\ge\mathsf z_0$ 与它的等号是例 (1)。由引理 20，$\mathsf z_2\ge\mathfrak z(\rho_1)$，等号当且仅当第二拍的八格取到最小值；所以要证 $\mathfrak z(\rho_1)\ge\mathsf z_1$ 并定出等号。记 $A_1,D_1,B_1$ 为 $\rho_1=\mathsf S_0^2$ 的三块（$v$ 取单位向量），要证的是

$$
\mathfrak X=\operatorname{Tr}D_1\Bigl[\tfrac14(1-c^2)(\operatorname{Tr}A_1)^2+c^2\bigl(\operatorname{Tr}A_1^2+\lVert B_1\rVert_F^2\bigr)\Bigr]-\operatorname{Tr}A_1\Bigl[\operatorname{Tr}D_1^2+c^2\lVert B_1\rVert_F^2\Bigr]\ge0 .
$$

*第 1 步：化成幂和的多项式。* 在第一拍的八格里 $\mathsf S_0=c\,vv^{\!\top}+\varepsilon\operatorname{diag}(\pi_1,\dots,\pi_8)$。记 $\mathsf A_k=\sum_{i\in1}\pi_i^k$、$\mathsf D_k=\sum_{j\in2}\pi_j^k$；$\mathsf A_1=\gamma_1$，$\mathsf D_1=\gamma_2$，$\gamma_1+\gamma_2=1$。直接展开，

$$
\begin{aligned}
\operatorname{Tr}A_1&=(1-c^2)\mathsf A_2+c^2\gamma_1,\\
\operatorname{Tr}A_1^2&=\varepsilon^3(4-3\varepsilon)\mathsf A_4+2c^2\varepsilon^2(1+\gamma_1)\mathsf A_3+2c^2\varepsilon^2\mathsf A_2^2+4c^3\varepsilon\,\gamma_1\mathsf A_2+c^4\gamma_1^2,\\
\lVert B_1\rVert_F^2&=c^2\bigl[\varepsilon^2(\gamma_2\mathsf A_3+\gamma_1\mathsf D_3)+2\varepsilon^2\mathsf A_2\mathsf D_2+2c\varepsilon(\gamma_2\mathsf A_2+\gamma_1\mathsf D_2)+c^2\gamma_1\gamma_2\bigr],
\end{aligned}
$$

$\operatorname{Tr}D_1$ 与 $\operatorname{Tr}D_1^2$ 由前两式交换两份得到。所以 $\mathfrak X$ 是 $c,\gamma_1,\gamma_2$ 与 $\mathsf A_2,\mathsf A_3,\mathsf A_4,\mathsf D_2,\mathsf D_3,\mathsf D_4$ 的多项式，$\mathsf A_3,\mathsf A_4,\mathsf D_3,\mathsf D_4$ 在其中都只以一次出现、互不相乘，并且 $\partial\mathfrak X/\partial\mathsf A_4=c^2\varepsilon^3(4-3\varepsilon)\operatorname{Tr}D_1>0$，$\partial\mathfrak X/\partial\mathsf D_4=-\varepsilon^3(4-3\varepsilon)\operatorname{Tr}A_1<0$。

*第 2 步：第二份。* 记 $\mathfrak S_2,\mathfrak S_3,\mathfrak S_4$ 为第二份四个 $\pi_j$ 的二、三、四次初等对称多项式。由牛顿恒等式，$\mathsf D_2=\gamma_2^2-2\mathfrak S_2$，$\mathsf D_3=\gamma_2^3-3\gamma_2\mathfrak S_2+3\mathfrak S_3$，$\mathsf D_4=\gamma_2^4-4\gamma_2^2\mathfrak S_2+2\mathfrak S_2^2+4\gamma_2\mathfrak S_3-4\mathfrak S_4$。$\mathfrak S_4$ 只经 $\mathsf D_4$ 出现，系数是 $4\varepsilon^3(4-3\varepsilon)\operatorname{Tr}A_1>0$，所以把 $\mathfrak S_4$ 换成 $0$ 不增大 $\mathfrak X$。换过之后的式子对 $\mathfrak S_3$ 是一次的，而四个非负数满足 $0\le\mathfrak S_3\le4\mathfrak S_2^2/(9\gamma_2)$（牛顿不等式），所以它不小于 $\mathfrak S_3$ 取这两个端点时的两个值里较小的一个。两个端点各给出一个 $c,\gamma_1,\gamma_2$、$\mathfrak S_2/\gamma_2^2$ 与 $\mathsf A_2,\mathsf A_3,\mathsf A_4$ 的多项式，其中 $0\le\mathfrak S_2/\gamma_2^2\le\tfrac38$（麦克劳林不等式）；下面证这两个多项式都非负。

*第 3 步：第一份。* 固定 $\gamma_1,\gamma_2,\mathfrak S_2$ 与 $\mathsf A_2$。这两个多项式都是不含 $\mathsf A_3,\mathsf A_4$ 的一项加上 $\mathfrak L_3\mathsf A_3+\mathfrak L_4\mathsf A_4$，$\mathfrak L_3,\mathfrak L_4$ 也不含 $\mathsf A_3,\mathsf A_4$，且 $\mathfrak L_4=c^2\varepsilon^3(4-3\varepsilon)\bigl[(1-c^2)(\gamma_2^2-2\mathfrak S_2)+c^2\gamma_2\bigr]\ge c^2\varepsilon^3(4-3\varepsilon)\bigl[\tfrac14(1-c^2)\gamma_2^2+c^2\gamma_2\bigr]>0$。在紧集 $\{\pi_i\ge0,\ \sum_{i\in1}\pi_i=\gamma_1,\ \sum_{i\in1}\pi_i^2=\mathsf A_2\}$ 上，$\sum_{i\in1}(\mathfrak L_3\pi_i^3+\mathfrak L_4\pi_i^4)$ 的最小点的非零分量至多取两个不同的值。理由：设最小点的非零分量至少取三个不同的值。这时至多一个分量为零，起作用的约束的梯度线性无关，所以拉格朗日乘子存在：有一个 $s$ 的一次式，使三次多项式 $\mathfrak G(s)$（$4\mathfrak L_4s^3+3\mathfrak L_3s^2$ 减去这个一次式）在每个非零分量处为零，在为零的分量处 $\mathfrak G(0)\ge0$。三次多项式至多有三个根，所以非零分量恰取三个不同的值 $\mathfrak j_1<\mathfrak j_2<\mathfrak j_3$，$\mathfrak G(s)=4\mathfrak L_4(s-\mathfrak j_1)(s-\mathfrak j_2)(s-\mathfrak j_3)$；四个分量里，或者有一个为零、另三个就是这三个值，或者都非零、其中一个值出现两次。有一个分量为零时 $\mathfrak G(0)=-4\mathfrak L_4\,\mathfrak j_1\mathfrak j_2\mathfrak j_3<0$，矛盾。四个分量都非零时，二阶必要条件要求：以 $\mathfrak G'(\pi_i)$ 为对角元的二次型，在分量之和为零、各分量乘以对应的 $\pi_i$ 之和也为零的方向上非负；而 $\mathfrak G'(\mathfrak j_1)>0$、$\mathfrak G'(\mathfrak j_2)<0$、$\mathfrak G'(\mathfrak j_3)>0$。若 $\mathfrak j_2$ 出现两次，取这两格上分别为 $1$ 与 $-1$、其余为零的方向，二次型的值是 $2\mathfrak G'(\mathfrak j_2)<0$。若 $\mathfrak j_1$ 出现两次（$\mathfrak j_3$ 的情形相同），取两个方向：第一个在一个取 $\mathfrak j_1$ 的格、取 $\mathfrak j_2$ 的格、取 $\mathfrak j_3$ 的格上依次是 $\mathfrak j_3-\mathfrak j_2$、$\mathfrak j_1-\mathfrak j_3$、$\mathfrak j_2-\mathfrak j_1$，另一格为零，二次型在它上面的值是 $\mathfrak G'(\mathfrak j_1)(\mathfrak j_3-\mathfrak j_2)^2+\mathfrak G'(\mathfrak j_2)(\mathfrak j_1-\mathfrak j_3)^2+\mathfrak G'(\mathfrak j_3)(\mathfrak j_2-\mathfrak j_1)^2=0$（代入 $\mathfrak G'(\mathfrak j_1)=4\mathfrak L_4(\mathfrak j_1-\mathfrak j_2)(\mathfrak j_1-\mathfrak j_3)$ 等三式）；第二个在两个取 $\mathfrak j_1$ 的格上分别为 $1$ 与 $-1$。两个方向都满足上面两条线性条件，它们的交叉项是 $\pm\mathfrak G'(\mathfrak j_1)(\mathfrak j_3-\mathfrak j_2)\ne0$，所以第一个方向加上第二个方向的一个适当符号的小倍数之后，二次型的值为负。两种情形都矛盾。于是最小点的形状是：非零的格分成两组，一组每格取 $\gamma_1\mathfrak l$ 除以该组的格数，另一组每格取 $\gamma_1(1-\mathfrak l)$ 除以该组的格数，其余的格为零，$0\le\mathfrak l\le1$；两组的格数是一与一、一与二、一与三或二与二（只取一个值的情形含在其中）。

*第 4 步：证书（计算机辅助的证明）。* 把四种形状代入第 2 步的两个多项式，并用 $\gamma_1+\gamma_2=1$，得到八个多项式，变量是 $\gamma_1-4\gamma_2\in[0,1]$、$\varepsilon\in[0,1]$、$\mathfrak S_2/\gamma_2^2\in[0,\tfrac38]$ 与 $\mathfrak l\in[0,1]$。每个都含因子 $\varepsilon$；除去它之后，对这四个变量的次数依次不超过 $6,\ 7,\ 3,\ 5$。把 $\mathfrak l$ 的区间在非零的格全部等幅的那一点分成两段（两组的格数是一与一、二与二时是 $\tfrac12$，一与二时是 $\tfrac13$，一与三时是 $\tfrac14$），在所得的十六个盒子上，各多项式的伯恩斯坦系数（精确有理数）全部非负，所以它们在盒子上非负（不分这一刀，系数里有负的）。连同第 2、3 步，$\mathfrak X\ge0$。

*第 5 步：等号。* 伯恩斯坦系数全部非负时，多项式在盒子的一个面的相对内部的某点为零，当且仅当这个面上的系数全为零：那一点只有这些系数对应的基函数为正。十六个盒子上系数全为零的面都列了出来：除了落在 $\gamma_2=0$ 上的与落在 $\gamma_1=4\gamma_2,\ \varepsilon=0$ 上的，只有 $\gamma_1=4\gamma_2$、$\mathfrak S_2=0$、第一份四格等幅（格数是一与三、$\mathfrak l=\tfrac14$，或格数是二与二、$\mathfrak l=\tfrac12$）的那些。所以 $0<c<1$、$\gamma_2>0$ 时：$\gamma_1>4\gamma_2$ 则八个多项式在所论的点上都为正，$\mathfrak X>0$。设 $\gamma_1=4\gamma_2$ 且 $\mathfrak X=0$。第 2 步的两个多项式里较小的一个在 $(\pi_i)_{i\in1}$ 处不大于 $\mathfrak X$，又不小于它在同样的 $\gamma_1,\mathsf A_2$ 上的最小值，后者非负；所以这个多项式在 $(\pi_i)_{i\in1}$ 处为零，$(\pi_i)_{i\in1}$ 本身是它的最小点，由第 3 步属于四种形状之一，零点的清单给出第一份四格等幅与 $\mathfrak S_2=0$；$\mathfrak S_2=0$ 而 $\gamma_2>0$ 就是第二份只占一格。反过来，$v$ 在第一拍的八格里五格等幅时，$\rho_1$ 在这五格上是单位阵与 $vv^{\!\top}$ 的组合，两个系数都为正，$A_1$ 是单位阵与 $\Pi_1vv^{\!\top}\Pi_1$ 的同样的组合，$D_1$ 的秩为一；直接代入得 $\mathfrak z(\rho_1)=4=\mathsf z_1$。此时第二拍的八格取到引理 20 的最小值，当且仅当 $A_1$ 的对角元在其中相等、$D_1$ 在其中是对角的，即 $v$ 在第一份的分量在第二拍的四格上等幅、在第二份的分量落在第二拍的一格上。∎

证书的程序只用精确有理数：它从 $8\times8$ 的矩阵重建 $\mathfrak X$，核对第 1、2 步的恒等式与两个偏导数、第 3 步里 $\mathfrak L_4$ 的式子、八个多项式、十六个盒子上的伯恩斯坦系数与全部系数为零的面；第 3 步里最小点的形状是纸面论证，程序只用它的结论。另一套独立写成的程序得到同样的八个多项式、十六个盒子上的非负性与同样的系数全为零的面。

定理 W 里 $\mathfrak z(\rho_1)$ 的两部分不能分开处理：分子与分母里带 $c^2$ 的两项之比是 $\rho_1^2$ 的权重之比，它可以低于 $\mathsf z_1$。例（精确计算）：$c=\tfrac12$，纯初态的八个分量正比于 $(5,5,5,5\mid1,0,0,0)$，第一拍用这组八格。$\mathsf S_0^{\,p}$ 在两份上的迹之比在 $p=1,2,3,4$ 依次是 $100$、$\tfrac{2200}{13}\approx169.23$、$\tfrac{506300}{3227}\approx156.89$、$\tfrac{62515100}{405929}\approx154.01$，对 $p$ 不单调；$\rho_1^2$ 的权重之比（$p=4$ 的值）低于 $\mathsf z_1=\tfrac{2200}{13}$，而 $\mathfrak z(\rho_1)=\tfrac{120595100}{414041}\approx291.26$。

**第三拍起（`NUM`）。** 对手每一拍任取按份分开的八格时，由引理 20，权重之比逐拍不减等价于 $\mathfrak z(\rho_n)\ge\mathsf z_n$ 对每个可达的 $\rho_n$ 成立。$n=0$ 是例 (1)，$n=1$ 是定理 W；$n\ge2$ 没有证明，也没有找到反例（`NUM`）：$c$ 从 $0.05$ 到 $0.97$，初始的权重之比从 $4$ 附近到 $8$，二至四拍任取的八格，以及先在使初态五格等幅的那组八格里走三拍或三十拍再换八格，对初态与各拍的八格做爬山（第二份的权重低于 $10^{-9}$ 的拍不计）。同一批搜索里，$\operatorname{Tr}\bigl((\Pi_1-\mathsf z_n\Pi_2)\mathsf S_n^{\,p}\bigr)\ge0$ 对所试的 $p$（$1.02\le p\le50$，另加最大本征向量上两份之比）也没有违反（`NUM`）；$p=2$ 就是下一拍权重之比不减。另一种搜索对初态与各拍的八格求梯度（`NUM`）：$c=0.77,\ 0.8,\ 0.85,\ 0.9,\ 0.95,\ 0.99$，$n=2,\dots,6$，在纯初态（$\gamma_1\ge4\gamma_2$）与前 $n$ 拍的八格上求 $(\mathfrak z(\rho_n)-\mathsf z_n)/(\mathsf z_n-4)$ 的最小值（只看 $\mathsf z_n>4$ 的历史）。没有出现负值，找到的最小值都在同一种历史上取到：初态五格等幅，前 $n-1$ 拍的八格使当拍的态平局，第 $n$ 拍的八格在第一份里仍使四个分量等幅、在第二份里把分量等幅地摊到四格上；另有两种局部极小，值更高。这是局部下降，两份独立写成的搜索结果相同（一份覆盖上面的全部参数，另一份只取 $c=0.8,\ 0.95$ 与 $n=3,4$，每组四十个起点）。在这种历史上这个量可以用有理数精确算出（两套程序）：它为正，随 $n$ 递减并很快稳定，$n=6$ 时是 $0.0638$（$c=0.77$）、$0.0490$（$0.8$）、$0.0299$（$0.85$）、$0.0162$（$0.9$）、$0.00655$（$0.95$）、$0.00110$（$0.99$）。这种历史就是下面「沿平局的轨道换一拍八格」里 $j=4$ 的情形，那里对每个 $0<c<1$ 与每个拍数证明了这个量为正。即使 $\mathfrak z(\rho_n)\ge\mathsf z_n$ 沿轨道成立，它给出的只是权重之比不减，还不是胜出：$\mathsf z_n\to\infty$ 还要像命题 R 的证明第 3 步那样的一致的增量。

**平局的轨道附近与不逐拍取最小的对手（精确计算与 `NUM`）。** 纯初态五格等幅、此后每一拍的八格都使当拍的态平局时（例 (2)），沿轨道 $\mathfrak z(\rho_n)=\mathsf z_n=4$。把初态与前 $n$ 拍的八格一起扰动，看 $\mathfrak z(\rho_n)-\mathsf z_n$：它的一阶变化只来自初态的 $\gamma_1-4\gamma_2$，系数为正；限制在 $\gamma_1=4\gamma_2$ 的初态上共有 $7+12n$ 个方向，它的二阶变化半正定，为零的方向恰是仍使各拍平局的 $7+6n$ 个方向，在其余 $6n$ 个方向上正定（$n=2$ 时是 $31$ 个方向里的 $19$ 个，$n=3$ 时是 $43$ 个里的 $25$ 个）。这在下面的范围里用有理数精确算出。各拍用同一组八格：$c=\tfrac12,\ \tfrac9{10}$ 时 $n=2,\dots,8$，$c=\tfrac1{10},\ \tfrac3{10},\ \tfrac7{10}$ 时 $n=2,\dots,6$。各拍取不同的使它平局的八格：$c=\tfrac12,\ \tfrac9{10}$ 时 $n=2,3$，各三组有理的取法。$c=\tfrac{97}{100}$ 只算了 $n=2,3$，这一个 $c$ 上为零的方向的个数是精确的，它们与平局的方向一致是浮点比较。只算其余那 $6n$ 个方向时，$c=\tfrac1{10},\ \tfrac3{10},\ \tfrac12,\ \tfrac7{10},\ \tfrac9{10}$、各拍用同一组八格，正定到 $n=10$ 都是精确的（两套独立写成的程序；$c=\tfrac1{10},\ \tfrac3{10},\ \tfrac7{10}$ 的 $n=7,8$ 只有其中一套）。浮点与高精度计算里没有负的本征值（`NUM`）：$n=2$ 时 $c$ 从 $0.01$ 到 $0.995$ 取五十三个值、每个配六十组随机取的使它平局的八格，$n=3$ 时六个 $c$、每个配七组；各拍用同一组八格时，$c$ 从 $0.45$ 到 $0.99$ 算到 $n=500$，$c$ 从 $0.02$ 到 $0.44$ 算到 $n=100$。拍数增大时（`NUM`，各拍用同一组八格）：坐标取各拍八格的转动 $\exp K$ 里反对称阵 $K$ 的上三角元，$\mathfrak z(\rho_n)/\mathsf z_n-1$ 的二阶变化在那 $6n$ 个方向上最小的本征值，$c\ge\tfrac49$ 时随 $n$ 趋于正的极限（$c=\tfrac12$ 时约 $0.740$，$c=0.7$ 时约 $0.0917$，$c=0.9$ 时约 $0.00399$；极限另由拍数趋于无穷时的定常问题算出，$c$ 到 $0.999$，$c\to1$ 时约为 $0.24(1-c)^2$）；$c<\tfrac49$ 时它趋于零，约与 $\mathfrak M_{n-1}^2$ 成正比（比例系数在 $c=0.1$ 到 $0.4$ 上是 $0.12$ 到 $0.20$），这时平局的轨道本身趋于五格上的单位阵的倍数（定理 F 末尾）。所以在所列的范围里，这些轨道附近到二阶为止没有反例。初态略偏向第一份时（$\gamma_1-4\gamma_2$ 取总权重的 $10^{-4}$ 到 $10^{-2}$），$n=2$ 时对前两拍的八格取最小，$\mathfrak z(\rho_2)-\mathsf z_2$ 的最小值为正，约与 $\gamma_1-4\gamma_2$ 成正比，在逐拍取引理 20 的八格的轨道上取到（`NUM`）。

对手每一拍都取引理 20 里取到最小值的八格，并不使多拍之后的权重之比最小（`NUM`，例子另用五十位精度核对）。$c=0.2$、纯初态的权重之比为 $8$ 时，四拍都这样取，权重之比依次是 $13.818$、$43.350$、$422.537$、$27242.805$；第三拍改取 $A$ 的本征基（对角元完全不摊平），第三拍后是 $465.662$，高于 $422.537$，第四拍后是 $25009.344$，低于 $27242.805$。这样的例子只在 $c\le0.45$ 且权重之比已经很大时找到：拍数不超过五、初始之比不超过 $6$ 的九十六组参数里只有一组（五拍，$c=0.2$，初始之比 $6$）。所有搜到的轨道上（至多八拍）$\mathfrak z(\rho_n)>\mathsf z_n$。所以对一般的历史，不能只同逐拍取最小的那一条轨道比较。

**沿平局的轨道换一拍八格（精确计算与计算机辅助的证明；全部八格与纯的部分不平局的情形是 `NUM`）。** 沿平局的轨道，有一类八格可以不限于二阶地检验。平局的轨道上的态是五格上的单位阵加 $\mathfrak M\,vv^{\!\top}$ 的正倍数（定理 F 末尾，$\mathfrak J=5$），$v$ 是五格等幅的单位向量，$\mathfrak M=\mathfrak M_n$。把 $\mathfrak M>0$ 当作自由的参数，取这样的态 $\rho$；对手这一拍的八格在第一份里仍使 $v$ 的四个分量等幅，在第二份里把 $v$ 的分量等幅地摊到 $j$ 格上，$j=2,3,4$（只占一格时就是使 $\rho$ 平局的八格）。走一拍得到 $\rho'$，它的权重之比高于 $4$。引理 20 之后通分的式子在 $\rho'$ 上等于一个正的量乘以 $-\mathfrak B_j(5/\mathfrak M,c)$，$\mathfrak B_j(x,c)$ 是对 $x$ 五次、对 $c$ 七次的整系数多项式；所以 $\mathfrak z(\rho')<\mathsf z(\rho')$ 当且仅当 $\mathfrak B_j(5/\mathfrak M,c)>0$（$\mathsf z(\rho')$ 指 $\rho'$ 的权重之比）。(1) $0<c\le\tfrac34$ 时，对每个 $\mathfrak M>0$ 都有 $\mathfrak B_j<0$。(2) $\mathfrak M\ge\tfrac{200}{7(1-c)}$ 时 $\mathfrak B_j<0$，对每个 $0<c<1$。这两条都由伯恩斯坦系数（精确有理数）全部非正得到：(1) 先把 $x\in[0,\infty)$ 换成 $[0,1]$ 上的变量 $x/(1+x)$，再把两个变量的区间各对半分，四个盒子上系数全部为负；(2) 把 $x$ 写成 $\tfrac7{40}(1-c)$ 的 $0$ 到 $1$ 倍并除去因子 $1-c$ 之后，只有 $j=4$ 时倍数为 $1$、$c=1$ 的那个角的系数为零，其余为负。(3) $c$ 超过一个起点之后，恰有一段 $\mathfrak M$ 使 $\mathfrak B_j>0$。起点是 $0.76400\ldots$（$j=4$）、$0.77601\ldots$（$j=3$）、$0.79624\ldots$（$j=2$），各是一个二十九次的不可约整系数多项式在 $(0,1)$ 里唯一的根：这个多项式是 $\mathfrak B_j$ 对 $x$ 的判别式的因子，判别式在 $(0,1)$ 里没有别的根，而 $\mathfrak B_j$ 在 $x=0$ 与 $x\to\infty$ 时为负，所以正根的个数只在起点处由零变为二。$j=4$ 时这一段在 $c=0.8$ 是 $5.132<\mathfrak M<30.26$，在 $c=0.9$ 是 $2.838<\mathfrak M<142.7$；$c\to1$ 时下端趋于 $2.0239\ldots$，上端与 $\tfrac{200}{7(1-c)}$ 之比趋于 $1$，所以 (2) 里的常数 $\tfrac{200}7$ 不能换成更小的。(4) $c\ge\tfrac49$ 时平局的轨道上 $\mathfrak M_n>\mathfrak M_\infty$；把 $\mathfrak M=\tfrac{200}{7(1-c)}$ 代入定理 F 末尾的二次式（$\mathfrak J=5$），得 $-25\,(742c^2+2867c-2209)/\bigl(49(1-c)\bigr)$，$c\ge\tfrac23$ 时为负，所以这时 $\mathfrak M_\infty>\tfrac{200}{7(1-c)}$。连同 (1)：对每个 $0<c<1$、每个 $n\ge1$ 与 $j=2,3,4$，从平局的轨道上的 $\rho_n$ 走这样一拍之后，$\mathfrak z(\rho')>\mathsf z(\rho')$。轨道离 (3) 的那一段不近：$j=4$ 时 $\mathfrak M_\infty$ 至少是那一段上端的十二倍（最小约 $12.1$，在 $c\approx0.84$；`NUM`），$c\to1$ 时 $\mathfrak M_\infty\approx25/(1-c)^2$。在全部按份分开的八格上（`NUM`）：对同样的 $\rho$，这一拍任取八格，求 $\mathfrak z(\rho')/\mathsf z(\rho')-1$ 的最小值（$c$ 从 $0.70$ 到 $0.99$ 取十一个值，$5/\mathfrak M$ 从 $10^{-4}$ 到 $10$ 取二十一个值，每点十五个初值的下降）；最小值为负时都在 $j=4$ 的八格上取到，其余的点上最小值是零，在使 $\rho$ 平局的八格上取到。纯的部分不恰好平局时（`NUM`）：把 $v$ 换成第一份四格等幅、两份上的权重之比为 $\mathsf z_0>4$ 的单位向量，$j=4$ 的那一段随 $\mathsf z_0$ 缩小，$\mathsf z_0$ 高于约 $4.318$ 时消失。所以这一拍之后的不等式在平局的轨道上成立，靠的不是态的形状（五格上的单位阵加平局的纯态），而是轨道上的 $\mathfrak M_n$ 足够大：$c$ 超过起点时，形状相同而 $\mathfrak M$ 落在 (3) 的那一段里的态就使它不成立。$n\ge2$ 的证明要用到相干有多强的定量信息。

**最大本征向量上两份之比可以下降（$c<\tfrac49$；两个判据是精确计算，例子与其余的检验是 `NUM`）。** 记 $\rho_n$ 的最大本征向量在两份上的权重为 $\gamma_{1,n},\gamma_{2,n}$。即使权重之比 $\mathsf z_n$ 逐拍不减，$\gamma_{1,n}/\gamma_{2,n}$ 也不必逐拍不减：$c<\tfrac49$ 时它在平局的轨道附近可以下降。纯初态五格等幅，前 $n-1$ 拍（$n\ge2$）都用使它五格等幅的那组八格，所以 $\rho_{n-1}$ 是五格上的单位阵加 $\mathfrak M_{n-1}vv^{\!\top}$ 的正倍数。第 $n$、$n+1$ 两拍把这组八格里第一份的四格在一个平面内转一个小角度；这个平面由 $\Pi_1v$ 与第一份里同它正交的一个方向张成，两拍相同。把 $\frac{\gamma_{1,n+1}\,\gamma_{2,n}}{\gamma_{2,n+1}\,\gamma_{1,n}}-1$ 看作两拍转角的函数。两个转角都为零时它是零，一阶偏导数也都是零；对第 $n+1$ 拍的转角的二阶偏导数是 $\tfrac{8(1-c)(7c+3)}{25c^2}>0$，二阶偏导数的矩阵的行列式是

$$
\frac{128\,(1-c)^3\,\mathfrak Q(c,\mathfrak M_{n-1})}{625\,c^4\,\bigl((3c+2)\,\mathfrak M_{n-1}+10\bigr)^2},\qquad
\mathfrak Q(c,\mathfrak M)=(113c^3+196c^2+169c+22)\,\mathfrak M^2+(270c^2+660c+70)\,\mathfrak M-200(1-c),
$$

两者都与平面里另一个方向的取法无关。$\mathfrak Q$ 对 $c$ 与 $\mathfrak M>0$ 都递增，$\mathfrak Q(c,0)<0$；所以这个矩阵不定（于是有使这个比下降的小转角）当且仅当 $\mathfrak M_{n-1}$ 小于 $\mathfrak Q(c,\cdot)$ 的正根。使纯初态五格等幅的八格不止一组，第 $n+1$ 拍换一组再转，下降来得更早。把这组八格里第一份的四格 $e_1,\dots,e_4$ 各自对 $\Pi_1v$ 所在的直线作反射，得到 $\tfrac12(e_1+e_2+e_3+e_4)-e_k$（$k=1,\dots,4$）；把第一份换成这四格，纯初态仍是五格等幅。第 $n$ 拍照旧，第 $n+1$ 拍改为把反射后的四格在同一个平面内转一个小角度。这时函数在两个转角都为零处仍是零，一阶偏导数仍都是零，对第 $n+1$ 拍的转角的二阶偏导数不变，行列式是把上式里的 $\mathfrak Q$ 换成

$$
\mathfrak Q^{\ast}(c,\mathfrak M)=\mathfrak Q(c,\mathfrak M)-10\,(1-c)\,\bigl((1-c)\,\mathfrak M+5\bigr)^2
=(123c^3+166c^2+199c+12)\,\mathfrak M^2+(170c^2+860c-30)\,\mathfrak M-450(1-c).
$$

$c<1$ 时 $\mathfrak Q^{\ast}<\mathfrak Q$。$\mathfrak Q^{\ast}(c,\cdot)$ 的首项系数为正，$\mathfrak Q^{\ast}(c,0)<0$，所以这时矩阵不定当且仅当 $\mathfrak M_{n-1}$ 小于 $\mathfrak Q^{\ast}(c,\cdot)$ 的正根，这个正根比 $\mathfrak Q(c,\cdot)$ 的大。两种情形下，第一份四格的置换都保持整个构造；所以两拍的转动方向各自取遍第一份里同 $\Pi_1v$ 正交的三个方向时，六个转角的二阶偏导数的矩阵的每一块都是单位阵的倍数，它不定的条件与上面相同。$\mathfrak M>0$ 时 $\mathfrak Q$ 与 $\mathfrak Q^{\ast}$ 对 $c$ 都递增，所以两个正根都随 $c$ 递减：$c=\tfrac1{10},\ \tfrac3{10},\ \tfrac25,\ \tfrac49,\ \tfrac12,\ \tfrac9{10}$ 时，$\mathfrak Q$ 的正根是 $1.0015$、$0.4220$、$0.2896$、$0.2456$、$0.1995$、$0.0224$，$\mathfrak Q^{\ast}$ 的是 $2.7152$、$0.9564$、$0.6400$、$0.5394$、$0.4361$、$0.0499$。$c<\tfrac49$ 时 $\mathfrak M_n\to0$（定理 F 末尾），所以从某一拍起总有使这个比下降的小转角：两拍用同一组八格时，$c=\tfrac1{10}$ 从 $n=3$ 起，$c=\tfrac3{10}$ 从 $n=7$ 起，$c=\tfrac25$ 从 $n=22$ 起；第 $n+1$ 拍换成反射后的四格时，依次从 $n=2$、$n=6$、$n=18$ 起。$c\ge\tfrac49$ 时这两种情形到二阶为止都没有：定理 F 末尾的二次式在 $\mathfrak M=3$ 处等于 $-4(c+4)(9c-4)\le0$，所以 $\mathfrak M_n>\mathfrak M_\infty\ge3$，而 $c\ge\tfrac49$ 时两个正根都不超过 $0.54$，二阶偏导数的矩阵对每个 $n$ 正定。例（`NUM`，六十位精度，从 $8\times8$ 的矩阵直接走，独立写成的程序复算一致）：$c=\tfrac1{10}$，$n=3$，平面里另一个方向取 $\tfrac12(1,1,-1,-1)$（坐标是这组八格的前四格），第三拍转 $0.00118512$ 弧度，第四拍反向转 $0.01$ 弧度。第三拍后这个比是 $4.00029932633$，第四拍后是 $4.00024833362$，相对下降 $1.2747\times10^{-5}$。这两拍之后第二本征值与最大本征值之比是 $0.956$ 与 $0.991$：最大本征值是单的，但间隙很小。同一条轨道上权重之比没有下降，第二、三、四拍后依次是 $4$、$4.0000000463$、$4.0000000949$，$\mathfrak z(\rho_n)\ge\mathsf z_n$ 在每一拍成立。$c=\tfrac3{10}$、$n=7$ 与 $c=\tfrac25$、$n=25$ 也有这样的例子（前一拍转 $0.0050109$ 与 $0.0079079$ 弧度，后一拍都反向转 $0.01$ 弧度），相对下降 $1.07\times10^{-7}$ 与 $4.72\times10^{-6}$。第 $n+1$ 拍换成反射后的四格的例子（`NUM`，六十位精度与双精度各一套程序）：$c=\tfrac3{10}$，$n=6$，平面里另一个方向同上，第六拍转 $0.01$ 弧度，第七拍把反射后的四格反向转 $0.0045716$ 弧度。第六拍后这个比是 $4.00253795539$，第七拍后是 $4.00244223223$，相对下降 $2.3916\times10^{-5}$；$\mathfrak M_5=0.6977$ 在两个正根之间，所以两拍用同一组八格时，这两拍还没有使它下降的小转角。这两拍之后第二本征值与最大本征值之比是 $0.708$ 与 $0.802$，权重之比在第五、六、七拍后依次是 $4$、$4.0000217123$、$4.0000525818$。所以这个比下降并不表示第一份不胜出；它表示 $c<\tfrac49$ 时，不能用“最大本征向量上两份之比逐拍不减”来证明门槛是 $\tfrac15$。$c\ge\tfrac49$ 时没有找到使它下降的一拍；以下三项都是 `NUM`。其一，第 $n+1$ 拍换成任何一组使纯初态五格等幅的八格（第一份的四格与原来的差一个保持 $\Pi_1v$ 的转动），对这个转动用随机取点加局部搜索取最小：$c$ 取 $\tfrac49$ 到 $\tfrac9{10}$ 的七个值、$\mathfrak M_{n-1}$ 取不小于 $3$ 的八个值（含 $\mathfrak M_\infty$ 与 $\mathfrak M_1$）时，六个转角的二阶偏导数的矩阵都正定，它的最小本征值与反射后的四格上的相差不到千分之二。$c<\tfrac49$ 时，$c=\tfrac15,\ \tfrac3{10},\ \tfrac25$ 上它不定的范围与 $\mathfrak Q^{\ast}$ 给出的相同（二分到百分之一），$c=\tfrac1{10}$ 上更大（到 $\mathfrak M_{n-1}<2.74$）。其二，两拍用同一组八格、每拍在第一份里与第二份里各取一个转动的方向时，二阶偏导数的矩阵正定（只有一套程序：$c=\tfrac12,\ \tfrac7{10},\ \tfrac9{10}$ 时到十拍用有理数，$c$ 从 $\tfrac49$ 到 $0.999$ 取十个值时到五百拍用浮点）。其三，从权重之比为 $4$ 到 $20$ 的五个纯初态出发，按平局的八格旁扰动、随机与贪心等六种取法逐拍取按份分开的八格，各走六十拍，没有一拍使这个比下降（只有一套程序，双精度：$c=0.45,\ \tfrac12,\ \tfrac35,\ \tfrac7{10},\ \tfrac45,\ \tfrac9{10}$）。

**只看当拍的条件不够（(iv) 是精确计算，其余 `NUM`，例子另用五十位精度核对）。** 定理 W 的证明用到 $\mathsf S_0$ 是对角阵加秩一的矩阵；$n\ge1$ 时 $\mathsf S_n$ 没有这个形状。能不能改用一个只看当拍的条件逐拍传下去？下面几种都不行。取一般的半正定的 $\rho$（不必可达）与一组按份分开的八格，$\mathsf S=c\rho+(1-c)\operatorname{diag}\rho$，$\rho$ 的权重之比 $\mathsf z\ge4$，下一拍从 $\mathsf S^2$ 出发。(i) 八格任取，前提是 $\mathsf S$ 的各次幂（指数大于 $1$）在两份上的迹之比都不低于 $\mathsf z$：$c\ge0.7$ 时有下一拍权重之比下降的例子（$c=0.9$、$\rho$ 的秩为四的一例里 $\mathsf z=6.188$，一拍后是 $7.693$，再一拍降低 $5.6\%$）；前提本身传不到下一拍的例子在 $c=\tfrac1{20},\ \tfrac1{10},\ \tfrac15,\ \tfrac3{10},\ \tfrac12,\ \tfrac9{10}$ 上都有。取五格（第一份四格、第二份一格）上的秩为四的态，本征值是 $0,1,2,3,4$，每个本征向量在第二份上的权重都恰是 $\tfrac15$；它的 $\mathsf z=4$。八格取引理 20 的那种（$A$ 的对角元相等，第二份的那一格是八格之一）时，$\mathsf S$ 在这五格上是 $c\rho$ 加单位阵的倍数，本征向量与 $\rho$ 的相同，所以 $\mathsf S$ 的各次幂在两份上的迹之比都恰是 $4$，前提以等号成立（手工推导）。下一拍的八格取引理 20 的那种，再在第一份里沿适当的方向转一个小角度：半拍态的三次幂的迹之比低于 $4$，前提不再成立；这一拍后权重之比略高于 $4$，再一拍取引理 20 的八格，它低于 $4$（`NUM`，六十位精度；所取的例子里，低出的量从 $c=\tfrac1{20}$ 时的约 $4\times10^{-15}$ 到 $c=\tfrac9{10}$ 时的约 $8\times10^{-4}$）。(ii) 八格限于三个顶点标架（两份用同一个），前提加强为 $\mathsf R(\mathsf S)=\mathsf z$：$c\ge0.55$ 时有下一拍权重之比下降的例子（$c=0.9$、秩为三的一例里 $\mathsf z=6.874$，一拍后是 $8.889$，再一拍三个顶点标架分别使它降低 $6.0\%$、$0.8\%$、$8.3\%$），$c\ge0.4$ 时有下一拍的半拍态不再满足 $\mathsf R=\mathsf z$ 的例子。(iii) 在 (ii) 上再加一拍或两拍同样满足前提的历史：$c=0.9$ 时仍有例子，一直只用一组八格也有。(iv) 八格任取，前提就是 $\mathfrak z(\rho)\ge\mathsf z$：对每个 $0<c<1$ 都有下一拍的态不再满足它的例子（精确计算）。取五格（第一份四格、第二份一格）上的态：$A$ 的对角元都是 $1$，非对角元只有第三、四格之间的一对，也是 $1$；$D$ 在第二份的那一格上是 $1$；$B$ 通到这一格的一列是 $\tfrac13(2,0,1,1)^{\!\top}$。它半正定（$A\ge0$，$B$ 的这一列在 $A$ 的值域里，舒尔补是 $\tfrac49$），秩为四，$\mathsf z=4$；上面通分后的式子里两项都是零（$\lVert A-I\rVert_F^2=2$，$\lVert B\rVert_F^2=\tfrac23$），所以 $\mathfrak z(\rho)=4$，前提以等号成立。坐标轴这组八格使 $A$ 的对角元相等、$D$ 对角，是引理 20 里取到最小值的八格；用它走一拍得到 $\rho'$，权重之比仍是 $4$，而

$$
\frac{\mathfrak z(\rho')}{4}-1=-\frac{c^5(4-c)}{2c^6+8c^5+28c^4+12c^2+9}<0 ,
$$

所以再走一拍，权重之比可以降到 $4$ 以下（$c=\tfrac12$ 时是 $\tfrac{1782}{449}\approx3.969$，$c=\tfrac1{20}$ 时比 $4$ 低 $5.5\times10^{-7}$）；此后每拍都取引理 20 的八格，它趋于零（`NUM`，$c=\tfrac1{20},\ \tfrac12,\ \tfrac9{10}$）。把 $A$ 的第一个对角元稍微调大，$\mathsf z>4$，通分后的式子严格为正，由连续性下一拍的态仍不满足前提。低出的量在 $c$ 小时是 $c^5$ 的量级。

所有例子里 $\rho$ 的秩至少是二；$\rho$ 是纯态时，(i) 至 (iii) 没有找到例子，(iv) 没有例子（定理 W）。(i) 里下一拍权重之比下降的例子只在 $c\ge0.7$ 找到（上面 (i) 的小 $c$ 的例子里，权重之比降到 $4$ 以下是在前提已经不成立之后），(ii) 与 (iii) 的例子在 $c\le0.3$ 没有找到。所以 (iv) 对每个 $0<c<1$、(i) 对所试的每个 $c$ 都不能单独作为逐拍传下去的归纳假设，(ii) 与 (iii) 至少在 $c$ 较大时不能；可达的态上权重之比不减与截口性质若成立，证明还要用到从纯态一路走来的历史。(ii) 与 (iii) 在 $c$ 小时是否够用不知道。

**命题 H（换标架对有些形状有用；手工推导）。** 对有些形状的纯初态（下面的 $\mathsf h$ 不在 $p=\infty$ 取到的那些），$c$ 小时换标架能把推论 F 的门槛压低。固定形状（两份各自的单位方向，$\gamma_2$ 可变），在顶点标架 $\mathsf F$ 里记 $\pi^{\mathsf F}_i$，对 $p\in\{2,4,8,\dots\}\cup\{\infty\}$ 记 $\mathsf r_\alpha(\mathsf F,p)=\bigl(\sum_{i\in\alpha}(\pi^{\mathsf F}_i/\gamma_\alpha)^p\bigr)^{1/p}$（$p=\infty$ 时是最大值，即推论 F 在这个标架里的 $\mathsf r_\alpha$），它们与 $\gamma_2$ 无关；记

$$
\mathsf h=\min_{\mathsf F}\ \min_{p\in\{2,4,8,\dots\}\cup\{\infty\}}\ \frac{\mathsf r_1(\mathsf F,p)}{\mathsf r_2(\mathsf F,p)} ,
$$

$p\to\infty$ 时比趋于 $p=\infty$ 的一项，所以最小值取得到。来历在 $c=0$：一拍是 $\rho\mapsto(\operatorname{diag}_{\mathsf F}\rho)^2$，从纯态出发在 $\mathsf F$ 里走 $n\ge1$ 拍，得到在 $\mathsf F$ 里对角、对角元为 $(\pi^{\mathsf F}_i)^{2^n}$ 的态；再在 $\mathsf F'\ne\mathsf F$ 里走一拍，由无偏，$\operatorname{diag}_{\mathsf F'}$ 在每一份上是这一份的迹的 $\tfrac14$ 倍的单位阵，得 $(\mathsf y_1/4)^2I_4\oplus(\mathsf y_2/4)^2I_4$，$\mathsf y_\alpha=\sum_{i\in\alpha}(\pi^{\mathsf F}_i)^{2^n}$；这个态在每个按份分开的八格里都是对角的，此后每一拍把两份的迹之比平方，再走 $\mathsf N'$ 拍时 $\operatorname{Tr}A/\operatorname{Tr}D=(\mathsf y_1/\mathsf y_2)^{2^{\mathsf N'+1}}$。所以 $c=0$ 时胜负由首次换标架的时刻决定：首次换在第 $n$ 拍之后时，第一份胜出当且仅当 $\mathsf y_1>\mathsf y_2$，即 $\gamma_2/\gamma_1<\mathsf r_1(\mathsf F,2^n)/\mathsf r_2(\mathsf F,2^n)$；从不换标架对应 $p=\infty$；首次换标架之前至少走一拍，所以没有 $p=1$。命题 H 说的是 $c$ 小时同样如此：(a) 对每个 $\mathsf d>0$ 有 $\hat c>0$（依赖形状与 $\mathsf d$），使 $0<c<\hat c$ 时，$\gamma_2\le\mathsf h/(1+\mathsf h)-\mathsf d$ 的初态第一份对每一条门序列胜出；(b) 对每个 $\mathsf d>0$ 有 $\hat c>0$，使 $0<c<\hat c$ 时，$\gamma_2\ge\mathsf h/(1+\mathsf h)+\mathsf d$ 的初态有一条门序列使第二份胜出：最小值在 $p=\infty$、标架 $\mathsf F$ 取到时一直用 $\mathsf F$（这对每个 $0<c<1$ 都成立），在有限的 $p=2^n$、标架 $\mathsf F$ 取到时先用 $\mathsf F$ 走 $n$ 拍再换到另一个顶点标架；(c) $\mathsf h\ge\tfrac14$，即 $\mathsf h/(1+\mathsf h)\ge\tfrac15$，等号当且仅当某个标架里第一份四格等幅、第二份只占一格，这时最小值只在 $p=\infty$ 取到。

证明。(c)：四格上的概率分布的 $p$ 范数不小于 $4^{1/p-1}$、不大于 $1$；有限的 $p$ 上 $4^{1/p-1}>\tfrac14$，$p=\infty$ 时 $\mathsf r_1/\mathsf r_2\ge\tfrac14$ 恰在所说的形状上取等。(a)：下设 $c\le\tfrac12$，于是 $r_Q(c)\le r_Q(\tfrac12)$（$r_Q$ 随 $c$ 递增，定理 S 第 5 步）。所设的 $\gamma_2$ 满足 $\gamma_2/\gamma_1\le\mathsf h^-$，$\mathsf h^-<\mathsf h$ 只依赖 $\mathsf h$ 与 $\mathsf d$；不妨设 $\gamma_2>0$。分两段。首次换标架不早于第 $\mathsf N$ 拍（或从不换）：每个标架里 $\pi^{\max}_1/\pi^{\max}_2=(\gamma_1/\gamma_2)\,\mathsf r_1(\mathsf F,\infty)/\mathsf r_2(\mathsf F,\infty)\ge\mathsf h/\mathsf h^-$；在 $\mathsf F$ 里一直走时，把定理 F 证明里的引理 17 用于第一份里 $\pi$ 最大的一格与第二份的每一格（$\pi_j=0$ 的格一直为零），$\mathsf s\ge\mathsf s_0=\sqrt{\mathsf h/\mathsf h^-}>1$，倍率 $\mathsf m=1+(1-c)/(1+6c)\ge\mathsf m(\tfrac12)=\tfrac98$（$\mathsf n=8$），所以第 $\mathsf N$ 拍的 $\operatorname{Tr}D/\operatorname{Tr}A\le4\bigl(1+(\tfrac98)^{\mathsf N}(\mathsf s_0-1)\bigr)^{-2}$；取 $\mathsf N$ 使右边小于 $1/r_Q(\tfrac12)$，则第 $\mathsf N$ 拍时 $r_Q$ 的判据已经生效，对 $c\le\tfrac12$ 与所设的 $\gamma_2$ 一致。首次换标架在第 $n<\mathsf N$ 拍之后：连同其后的 $\mathsf N'$ 拍，这样的前缀只有有限多条；$c=0$ 时每条前缀之后的权重之比是 $(\mathsf y_1/\mathsf y_2)^{2^{\mathsf N'+1}}\ge(\mathsf h/\mathsf h^-)^{2^{\mathsf N'+2}}$，取 $\mathsf N'$ 使它大于 $r_Q(\tfrac12)$。每条前缀之后的 $\operatorname{Tr}(\Pi_1\rho)-r_Q(\tfrac12)\operatorname{Tr}(\Pi_2\rho)$（每拍按总迹归一）对 $(c,\gamma_2)$ 在 $[0,\tfrac12]\times[0,\mathsf h/(1+\mathsf h)-\mathsf d]$ 上连续，在 $c=0$ 的一边为正，由紧性在 $c$ 的某个区间 $[0,\hat c_*]$ 与整个 $\gamma_2$ 区间上为正。取 $\hat c$ 为有限多个这样的 $\hat c_*$ 与 $\tfrac12$ 中最小的，两段合起来覆盖每一条门序列，由 $r_Q$ 的判据即得 (a)。(b)：$p=\infty$ 的情形是定理 F (2)；有限的 $p=2^n$ 时只用一条前缀（在 $\mathsf F$ 里走 $n$ 拍，换到 $\mathsf F'$，再走 $\mathsf N'$ 拍），$c=0$ 时它之后的 $\operatorname{Tr}D/\operatorname{Tr}A=(\mathsf y_2/\mathsf y_1)^{2^{\mathsf N'+1}}$，同样由连续与紧性得到 $\hat c$，再对第二份用 $r_Q$ 的判据（它不区分两份）。∎

**有理的例子（精确计算）。** 在轴标架的坐标里取第一份的方向 $(-2,-1,0,1)/\sqrt6$、第二份的方向 $(0,0,1,1)/\sqrt2$。三个顶点标架里，$\pi_i/\gamma_1$ 都是 $(\tfrac23,\tfrac16,\tfrac16,0)$ 的重排，$\pi_j/\gamma_2$ 都是 $(\tfrac12,\tfrac12,0,0)$ 的重排，所以 $\mathsf r_1=\tfrac23$、$\mathsf r_2=\tfrac12$，固定标架的门槛是 $\gamma_2<\tfrac47$（推论 F）；而 $\mathsf r_1(\mathsf F,p)/\mathsf r_2(\mathsf F,p)$ 在 $p=2,\ 4,\ 8,\ 16,\ \infty$ 依次是 $1,\ 1.1233\ldots,\ 1.2226\ldots,\ 1.2768\ldots,\ \tfrac43$，$\mathsf h=1$，$c\to0$ 时换标架的门槛是 $\mathsf h/(1+\mathsf h)=\tfrac12$。取 $\gamma_2=\tfrac12$：跨份块是一个有理矩阵乘以 $\sqrt{\gamma_1\gamma_2/12}$，这个因子只以平方出现在两份的块里，所以每一拍之后两份的迹都是精确的有理数。判据是 J.5 结论 8 第 3 条第二个条件，对调两份使用（那一条不区分两份）；“比大于 $r_Q(c)$”用二次式在该处为正来判定（二次式的首项系数为正、在 $0$ 处为负），不必开方。序列逐拍写出所用的标架，$0,1,2$ 依次是轴、偶、奇：

| $c$ | 序列 | 判据生效的拍 | 该拍的 $\operatorname{Tr}D/\operatorname{Tr}A$ | $r_Q(c)$ |
| --- | --- | --- | --- | --- |
| $\tfrac1{10}$ | `01122222` | $8$ | $4.2048\ldots$ | $4.0476\ldots$ |
| $\tfrac3{10}$ | `01220110` | $8$ | $16.1906\ldots$ | $4.4985\ldots$ |
| $\tfrac12$ | `0122100122111` | $13$ | $12.3193\ldots$ | $6.0550\ldots$ |

此后第二份对每一条门序列胜出；同一初态一直用任一个顶点标架时第一份胜出（推论 F：$\tfrac12<\tfrac47$）。在所搜的长度内（全部 $3^L$ 条序列，双精度，`NUM`），$c=0.1,\ 0.3$ 时判据最早在第 $8$ 拍生效，$c=0.5$ 时在第 $13$ 拍。命题 H 只说 $c\to0$ 时的情形，有限的 $c$ 上门槛可以低于 $\tfrac12$：$c=\tfrac3{10}$、$\gamma_2=\tfrac{993}{2000}$ 时，序列 `0122001101` 在第 $10$ 拍的比是 $5.0104\ldots>r_Q(\tfrac3{10})$，第二份胜出（精确计算）。

**换标架时的临界值（`NUM`）。** 这个例子里，只搜“至多三拍的前缀之后一直用一个标架”的序列、用 $r_Q$ 判定时，能使第二份胜出的最小 $\gamma_2$ 在 $c=0.01,\ 0.03,\ 0.1$ 是 $0.499980,\ 0.499825,\ 0.498724$；这是上界一侧的估计，更长的序列不会使它更高。另一组搜索（双精度）在 $798$ 个形状与 $c=0.1,\ 0.3,\ 0.5,\ 0.7,\ 0.9,\ 0.99$ 上，每个 $c$ 有 $91$ 到 $101$ 个形状被换标架压到固定标架的门槛以下，它们固定标架的门槛都不低于 $0.408$；五格等幅的纯态与它的扰动（共 $46$ 个形状）没有一个被压低。

**按份分开不能去掉（`NUM`）。** 证明只要求每一拍的八格按份分开：引理 13 要把八个 $\pi_i$ 恰好分成两份。标架跨两份时结论不成立：$c=0.99$，纯态在第一份的一格与第二份的一格上的分量是 $\cos0.1$ 与 $\sin0.1$（$\gamma_2\approx0.00997$），每一拍都用含这两格之和与之差方向的标架，去相干把它推向分量较大的那个方向，$\gamma_2$ 在第 $100$ 拍是 $0.063$、第 $1000$ 拍是 $0.49989$，趋于 $\tfrac12$。这样的标架不是模型里的门给出的；这个例子只说明证明用到的假设不能去掉。

**纯态的搜索（`NUM`）。** 纯态里权重之比大于 $4$ 而第一份不胜出的例子没有找到：$c=0.3,\ 0.5,\ 0.7,\ 0.9$，$\gamma_2\in[U_c(c),\tfrac15)$；五槽纯态取 $\gamma_2=0.19999,\ 0.1999$ 与 $\tfrac12(U_c+\tfrac15)$，行的序列取长度不超过 $8$ 的全部词再接一种固定行（$19683$ 条）；随机纯态各 $300$ 个、词长不超过 $6$；顶点对 $200$ 个；从五槽形状加噪声出发的爬山每个 $c$ 二十条链、每条六十步；拍数上限 $2\times10^5$。每条序列都由定理 U 的证书判为第一份胜出；其中 $c=0.3$ 已在定理 S 的范围里。最慢的是五槽纯态本身：权重之比 $4.00025$ 时，四个 $c$ 依次要 $16,\ 24,\ 50,\ 157$ 拍。这只覆盖短词加固定行与小规模的爬山。对手每一拍可以在三个顶点标架里任选八格时，另一组搜索（双精度）在单位的五格等幅纯态上沿几个方向加一个小的单位向量，求第一份胜出的临界 $\gamma_2$：在所试的方向上，它与推论 F 在三个顶点标架里各自给出的 $\mathsf r_1/(\mathsf r_1+\mathsf r_2)$ 中最小的一个一致。第一份沿轴标架的 $(1,-1,0,0)$ 与 $(1,1,-1,-1)$ 偏离时，临界值比 $\tfrac15$ 高出偏离长度的 $0.505$ 倍与 $0.356$ 倍，公式给 $0.50596\ldots$ 与 $0.35777\ldots$（两者之差都来自有限的偏离：公式本身在偏离 $10^{-3}$ 处是 $0.5058$ 与 $0.3576$）；第二份转向 $e_2$、$e_2+e_3+e_4$、$e_2-e_3$ 时，高出偏离长度平方的 $0.800$ 倍，公式也是 $0.800$。$c$ 取 $0.1,\ 0.5,\ 0.7,\ 0.9,\ 0.99$；$c=0.9,\ 0.99$ 时只用了长度不超过 $3$ 的全部周期词（$37$ 种）与束搜索，没有用覆盖全部标架序列的搜索树核实。推论 F 给出临界值不超过这个最小值，因为对手总可以一直用同一个标架；在这些方向上换标架没有把它压低，与命题 H 一致：这几个形状的 $\mathsf h$ 都在 $p=\infty$ 取到（在偏离 $10^{-3}$、$0.05$、$0.2$ 处核对）。对有些形状，换标架确实能压低临界值（上面有理的例子，以及「换标架时的临界值」的搜索里每个 $c$ 的 $91$ 到 $101$ 个形状）。对手每一拍任取按份分开的八格（两份各取各的，不限于三个顶点标架）时，又一组搜索（双精度；$\gamma_2=\tfrac15-10^{-2},\ \tfrac15-10^{-3},\ \tfrac15-10^{-4}$）没有找到第一份不胜出的例子。$c=0.3,\ 0.5,\ 0.7,\ 0.9$ 上，逐拍贪心（在两份各自的转动上数值最大化下一拍的 $\operatorname{Tr}D/\operatorname{Tr}A$ 或 $4\lambda_{\max}(D)/\operatorname{Tr}A$，或后两拍的 $\operatorname{Tr}D/\operatorname{Tr}A$）与在使初态五格等幅的那组八格附近做的小转动，每一条都跑到判据判第一份胜出（$c<\sqrt{4/7}$ 时用 J.5 结论 8 第 3 条第二个条件，$c=0.9$ 时用第一个条件）；对整条八格序列做的优化（$6$ 到 $8$ 拍，$c=0.9$ 时另有一次 $12$ 拍）只比较末拍的这两个量，找到的最优值都等于一直用那组八格时的值（末拍这两个量的对数相差不超过 $3\times10^{-15}$）。$c=0.1$ 只试了一直用那组八格，它也跑到判据。跑到判据的策略里赢得最慢的是一直用使初态五格等幅的那组八格：$\gamma_2=\tfrac15-10^{-3}$ 时它在 $c=0.3,\ 0.5,\ 0.7,\ 0.9$ 依次要 $5,\ 11,\ 37,\ 143$ 拍，其余的策略都不更慢；沿所有这些轨道，$\operatorname{Tr}A/\bigl(4\lambda_{\max}(D)\bigr)$ 逐拍不减。这是有限的局部搜索，不是证明。

## 数值（`NUM`）

**这一族的临界比（`NUM`）。** 第 6 节的猜想与数值一致。数值上（扩展精度浮点，对 $x_0/\delta$ 二分、对 $\kappa_0$ 黄金分割，第一份胜出的一侧用 $u_*$ 或“填充已消失而 $x_0/\delta>6$”的截断），$(5k-1-\varrho^{(k)}_{\mathrm{crit}})/\varepsilon-2k(k-1)L$ 在 $\varepsilon=10^{-4},\ 10^{-5},\ 10^{-6}$ 处，$k=2$ 是 $4.0859,\ 4.1081,\ 4.1118$，$k=3$ 是 $5.6941,\ 5.7977,\ 5.8148$，都从下方趋向 $C_k$；同一个程序取 $k=4$ 时，重现了 J.5.15 第 7 节表中 $c=0.9999$ 与 $c=0.99999$ 两行的临界比的全部位数。另一套独立写成的程序（长双精度，胜出一侧只用 $u<u_*$、不用截断，对 $\kappa_0$ 作逐次抛物线插值）重算了这六个值与 $k=4$ 的两行，都一致到所列的位数；最优的 $\kappa_0/\varepsilon$ 在 $k=2$、$\varepsilon=10^{-5}$ 处约为 $1.254$，在 $k=3$、$\varepsilon=10^{-6}$ 处约为 $1.931$（最优处很平，第四位定不准）。与第 3、6 节比较：用精确的 $Z$ 算出 $(5k-1-\varrho^{(k)}_{\mathrm{crit}})/\varepsilon-\mathcal T(\mu_*)$ 再除以 $\varepsilon L^2$，$\varepsilon=10^{-4}$ 处是 $-1.53$、$-7.12$、$-18.86$，$\varepsilon=10^{-5}$ 处是 $-1.58$、$-7.34$、$-19.55$（$k=2,3,4$；第三套程序，长双精度，$\varepsilon=10^{-5}$ 时各有四十条左右的轨道到步数上限仍未分出，按“不进入”计，临界比只会偏低）。所以数值的临界比比猜想的一阶值 $5k-1-\varepsilon\,\mathcal T_{\min}$ 高出约 $(1.6,\ 7.4,\ 19.6)\,\varepsilon^2L^2$（$\mathcal T_{\min}$ 与 $\mathcal T(\mu_*)$ 之差在这里可以忽略），这是正的二阶项；已证的下界允许 $\varrho^{(k)}_{\mathrm{crit}}$ 低到 $5k-1-\varepsilon\,\mathcal T(\mu_*)$ 以下 $\mathfrak K_k\,\varepsilon^2L^2$，数值比这个下界高约 $(5.7,\ 21,\ 51)\,\varepsilon^2L^2$。换成 $\varepsilon$ 的系数：$\varepsilon=10^{-4}$ 时第 3 节的推论保证 $(5k-1-\varrho^{(k)}_{\mathrm{crit}})/\varepsilon-2k(k-1)L\le4.187,\ 6.069,\ 2.738$，数值是 $4.0859$、$5.6941$、$1.8472$。

**下界的态的轨道（`NUM`）。** 沿第 3 节定理的态的轨道（五十位精度的真实一拍，$\mu=\mu_*$）：$k=2,3,4$ 与七个 $\varepsilon$（$2^{-10},\ 2^{-13},\ 10^{-4},\ 2^{-16},\ 2^{-20},\ 10^{-6},\ 2^{-30}$）上，它们都在第 $N$ 拍或早一拍进入 $\mathfrak T_k'$，全程 $\underline\xi\le\xi_n\le\xi_{\max}$（例如 $k=2$、$\varepsilon=2^{-10}$ 时 $\xi_n/\varepsilon$ 的最小值是 $0.00996$，$\underline\xi/\varepsilon$ 是 $0.0053$），$\lambda_W^-\le0.125\,\varepsilon^2$。余项 $(5k-1-r_0)/\varepsilon-\mathcal T(\mu_*)$ 除以 $\varepsilon L^2$ 在 $2^{-10}$ 处最大，是 $2.58$、$5.79$、$8.85$，到 $2^{-30}$ 降到 $-0.07$、$-2.22$、$-8.19$，都在 $\mathfrak K_k$ 之下；负值说明真实的二阶项对下界有利。另一套各自独立写成的程序（直接迭代第 1 节的族的一拍，第 3 节的常数另行实现）在 $\varepsilon=2^{-10},\ 2^{-13},\ 2^{-16},\ 2^{-20}$ 与 $\mu=0.9\,\mu_*,\ \mu_*,\ 1.1\,\mu_*$ 的三十六组上得到同样的结论，余项除以 $\varepsilon L^2$ 最大是 $9.00$（$k=4$、$2^{-10}$、$0.9\,\mu_*$），与前一套逐位一致。保持 $\kappa_0$、对 $\xi_0$ 二分，量出这些态的权重之比比同一 $\kappa_0$ 的临界比低约 $0.394\,\varepsilon$、$1.23\,\varepsilon$、$2.60\,\varepsilon$（$2^{-10}$），$0.0093\,\varepsilon$、$0.030\,\varepsilon$、$0.067\,\varepsilon$（$2^{-16}$）；把比值在这个差上加 $0.01\,\varepsilon$ 时第一份胜出，减 $0.01\,\varepsilon$ 时进入 $\mathfrak T_k'$，两种程序都分得开。

**一拍界与 $\ell_*$ 的对抗检验（`NUM`）。** 在真实的 $8\times8$ 一拍上（随机的秩 $k$ 态、贴着临界的态与先走过一至三拍而带尾的态；三个顶点标架与两份各取的随机正交标架；三批各自独立写成的检验共一万余例，另加爬山），第 4 节的引理 L1 至 L4 与 $\ell_*$ 推导的逐态形式都没有被违反；引理 L2 的余量被爬山压到约 $2\times10^{-7}\varepsilon$，在临界附近几乎是紧的。把第二份取成 $\gamma_2U$ 的 $\ell$ 的下界在 $6000$ 个态里被违反 $2284$ 次；按这种取法算出的 $\ell_*$ 本身也被打破：在 $k=2$、$c=\mathrm{fl}(0.6)$ 的点表上它是 $0.689092$，而一个满足条件 3 的态（$U=0.161598$，$T_1/U=6.0012$）的 $\ell$ 是 $0.687354$；在阶梯判据条件 3 的约束下爬山，找到的 $\ell$ 的最小值在四张表上比按六步取的 $\ell_*$ 至少高 $0.0034$。三个故意改错的版本（引理 L1 丢掉对 $T_1$ 的依赖，引理 L3 取 $\mathfrak m_1=0$，引理 L4 把 $\mathfrak p^2$ 换成 $\operatorname{Tr}\rho/16$）都被抓到。把引理 L3 的 $2\theta$ 项去掉，在走过几拍的态上没有找到反例，但这没有证明，证书用的是带 $2\theta$ 的版本。

**门槛表的轨道检验（`NUM`）。** 从权重之比大于 $r$ 的秩 $k$ 初态出发跑真实的拍子（随机标架，或每拍挑使 $U'$ 最大的标架），在 $c$ 从 $0.6$ 到 $0.95$ 的六张门槛表上（其中四张的尾 $\theta_n$ 是用按 $\gamma_2U$ 取的 $\ell$ 算出的，比证书用的更紧）共 $321$ 条轨道，逐拍核对阶梯判据证明里的归纳假设，没有违反；权重之比比门槛至少高 $0.13$，每条轨道都在两拍以内进入 $U<U_c(c)$。真实的轨道离证书所用的最坏情形很远。

## 尚未证明的部分

- 纯态。猜想：对每个 $0<c<1$，$r^{(1)}_{\mathrm{best}}(c)=4$，即纯态的 $\gamma_2<\tfrac15$ 时第一份对每一条门序列胜出；第 7 节的搜索没有找到反例。每一拍用同一组按份分开的八格时（只用带符号置换的门是特例），这个猜想对每个 $c$ 已经证明（第 7 节的推论 F）；对手在三个顶点标架里逐拍任选时，它在 $0<c\le\tfrac13$ 上已经证明（定理 S），$\tfrac13<c<1$ 没有证明，只看首次换标架之后一拍、终端用 $r_Q$ 的论证到不了 $c\approx0.4925$ 以上（第 7 节）。这个猜想可由截口性质推出（第 7 节命题 R）：对每个 $c$，截口性质对 $c$ 与三个顶点标架成立就推出 $r^{(1)}_{\mathrm{best}}(c)=4$；截口性质对 $n=0$ 已证（定理 R），对 $n\ge1$ 与三个顶点标架没有证明；它对一般的态不成立，两份各取各的八格时在可达态上也不成立，证明要用到可达态与顶点标架的结构。对手每一拍任取按份分开的八格时，门槛是否仍是 $\tfrac15$ 也没有证明：权重之比在前两拍不减已证（定理 W）；第三拍起不减等价于 $\mathfrak z(\rho_n)\ge\mathsf z_n$ 沿轨道成立（引理 20），只有数值，而且不减还不是胜出；只看当拍的态的几种条件都传不下去：直接以 $\mathfrak z(\rho)\ge\mathsf z$ 为前提的那一种对每个 $0<c<1$ 都不行（精确计算），其余几种在所试的 $c$ 上或在 $c$ 较大时不行（第 7 节，`NUM`）；平局的轨道附近到二阶为止没有反例（第 7 节；所列的 $c$ 与拍数上是精确计算，其余 `NUM`），沿平局的轨道走任意多拍之后换一拍八格（第一份仍使四个分量等幅，第二份等幅摊开），再下一拍权重之比不降，对每个 $0<c<1$（第 7 节，计算机辅助的证明）；对初态与各拍的八格求梯度的搜索找到的最坏的历史就是这一种（第 7 节，`NUM`）。最大本征向量上两份之比不能代替权重之比：$c<\tfrac49$ 时它在平局的轨道附近可以逐拍下降（第 7 节；两个判据是精确计算，例子是 `NUM`），所以对这些 $c$，证明不能以它的单调为基础。已证的上界是 $0<c\le\tfrac13$ 时的 $4$（定理 S）、$0<1-c\le\tfrac1{100}$ 时的 $4+88(1-c)^2$（定理 P）与对每个 $c$ 的 $1/U_c(c)-1$（定理 U）。只看一拍的论证到不了低于约 $0.03\,\varepsilon^2$ 的门槛（`NUM`）：在一般的可达态上，混合部分带着上一拍标架留下的不对称，能使下一拍的 $\gamma_2$ 比只看最大本征向量的映射高出约 $0.01\,\varepsilon^3$，与当拍离五格等幅态的距离无关。五格等幅态附近，形状与标架偏离 $O(d)$ 时，看多拍里 $\gamma_2-\tfrac15$ 的最大值：对每个固定的拍数，偏离若只在扩展的五槽族之外的形状方向与标架上，最大值没有 $d$ 的一阶项，这已证明（[J.5.17](appendix-j-s05-s17-klein64-extended-family.md#sec-klein64-extended-family) 引理 2；从五格等幅态出发的族内轨道上，J.5.17 的参数 $b,g>0$ 保持，所以 $\lambda_W\ge\alpha>a$、$\lambda_W>\delta\ge\delta_\perp$，最大本征值单重）；族内方向的形状偏离也没有一阶项、$d^2$ 的系数为负，仍只是数值（`NUM`）。要证到更低的门槛，需要带记忆的多拍论证。
- 秩二与秩三。$k=2,3$ 时 $r^{(k)}_{\mathrm{best}}(c)<5k-1$ 对每个 $0<c<1$ 已证（第 4 节），但真值不知道：在第 2 节表中的 $c$ 上，它只知道夹在表里的下界与最后一列的上界之间，例如 $c=0.9$ 时 $r^{(2)}_{\mathrm{best}}$ 在 $7.3555$ 与 $8.56$ 之间、$r^{(3)}_{\mathrm{best}}$ 在 $9.8934$ 与 $12.09$ 之间；表里的态是否接近族内的上确界只有浮点搜索支持（`NUM`），第 4 节由逐拍估计得到的上界离真值多远也不知道。$k=2,3$ 时对数项的系数 $2k(k-1)$ 两侧都已证明，但上界一侧只在不显式的 $\varepsilon<\varepsilon_0$ 上成立；带显式范围的上界里系数只是 $c_k$（$\tfrac{16}{15}$、$\tfrac{24}5$），把系数 $2k(k-1)$ 做到显式的范围上没有做，原因同 J.5.15 第 4 节：$\Phi$ 只有 $(\varepsilon L)^{1/5}$ 的量级。$O(\varepsilon)$ 项的精确值也不知道：已证的只是 $\varepsilon<\varepsilon_0$ 时它在 $-C_k'\,\varepsilon$ 与 $\hat C_k\,\varepsilon$ 之间。这一族的临界比的常数 $C_k$ 只剩上界一侧（$k=2,3,4$）：要证这一族里比值高于 $5k-1-\varepsilon\,\mathcal T_{\min}+\eta\,\varepsilon$ 的态第一份胜出（每个 $\eta>0$，$\varepsilon$ 足够小），这样的态的角度可以略低于 $\phi_*$、填充可以超过最大本征值，需要把第 3 节的窗口放宽到 $\xi\ge-\varepsilon$、$x_1\le1.3$，在那里重做三条基本不等式与引理 1 至 3 的常数，并把轨道逃到第一份一侧的最后一步写成显式的误差；这些常数推导过，没有逐条用精确算术核对，所以第 6 节的 $\varrho^{(k)}_{\mathrm{crit}}=5k-1-\varepsilon\,\mathcal T_{\min}+o(\varepsilon)$ 仍是猜想（数值上，$\varepsilon=10^{-5}$、$\eta=0.1$ 时沿块纯、$x_2=\lambda_W^-=0$ 的一条线扫 $\kappa_0$，全部第一份胜出，`NUM`）。即使这一侧补齐，$r^{(k)}_{\mathrm{best}}$ 的 $O(\varepsilon)$ 项还要等 $r^{(k)}_{\mathrm{best}}=\varrho^{(k)}_{\mathrm{crit}}$ 一类的结论。上界常数里来自 $U_c(c)$ 比 $\tfrac15$ 低出的部分是 $2k$；把它去掉（$\hat C_2$、$\hat C_3$ 与 J.5.15 第 4 节的 $174$ 依次换成 $49$、$115$、$166$）没有证到：定理 P′ 要等填充衰减之后才适用，需要在填充衰减的那几拍里控制 $U$ 不回升。
