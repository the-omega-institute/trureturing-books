# J.5.24 保留率到 $\tfrac{38}{125}$ 的纯态门槛 {#sec-klein64-threshold-retention-fifth}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 9 节的猜想是：纯态的 $\gamma_2<\tfrac15$ 时第一份胜出。对手每一拍任取按份分开的八格时，它在完整的八维模型里（两份各四格，对手每一拍任取两份各自的标准正交基）已在 $0<c\le\tfrac1{10}$（[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention)）与 $0<1-c\le\tfrac1{40}$（[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one) 定理 P⁺）上证明；在第二份只占一格的约化模型里，[J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 把它证明到 $0<c\le\tfrac{21}{50}$。本页在完整模型里证明 $0<c\le\tfrac{38}{125}$ 的情形：这时 $0<\gamma_2<\tfrac15$ 的纯初态使第一份对每一列按份分开的八格胜出（第 1 节的定理）；连同 J.5.16 第 7 节推论 F，这一段上纯态的门槛恰为 $\tfrac15$（第 1 节的推论）。与 J.5.22 相比，本页的范围包含它的范围，但证据类型不同：J.5.22 是手工推导，常数用精确有理数算出，还给出了权重之比每拍增长的定量下界；本页依赖区间算术的证书。所以在 $0<c\le\tfrac1{10}$ 上 J.5.22 的结论没有被取代。与 J.5.23 相比，本页的模型更宽（对手也任取第二份的基，第二份的块可以摊开），范围更窄。证明把两页的方法合在一起：势函数论证与 J.5.23 第 3 至 7 节的坐标、精确展开与盒子证书用于跨叶块沿第二份主方向的那一列，J.5.22 处理“第二份的块不是秩一”的三处办法用于其余部分。反设第一份不胜出，J.5 结论 8 第 3 条把每一拍的权重之比关进窗口 $(4,r_Q(c)]$；势函数 $\mathcal U=L+bQ+b_s\breve s-kc^2\breve x\tilde y^2$ 在窗口里每拍至少乘上常数 $g=\tfrac{33}{32}$，又在窗口里有界，两者矛盾。常数分两组：$0<c\le\tfrac15$ 用第一组（$b_s=\tfrac12$），$\tfrac15\le c\le\tfrac{38}{125}$ 用第二组（$b_s=\tfrac5{16}$）；第二组里 $\breve s$、$\breve s'$ 的系数逐盒计算，并用到一条更紧的记忆不等式 (M4) 与耦合 $\breve s\ge-\nu_o$。$\tfrac{38}{125}<c<\tfrac{39}{40}$ 上完整模型仍是猜想（第 9 节）。

证据。定理是计算机辅助的证明。它的结构，即事实 1 至 3，引理 1 至 9、引理 3′ 与 8′ 以及第 8 节的论证，是手工推导；事实 1 至 3 与引理 1 的 (M1)(M2) 引用已发布的页面，引理 1 的 (M3)(M4) 与其余引理在本页给出证明，其中引用的步骤写明出处。本页新写的恒等式（一拍的差式 (D)、引理 2 里 $\tau$ 那一项的展开、$B'\mathbf u$、$\boldsymbol\delta$ 与 $\tilde{\boldsymbol\delta}$ 的展开、$\lVert T_{\mathbf e'}-T_{\mathbf e_+}\rVert=4\sqrt2\sin\vartheta_{\mathbf p}$、引理 3′ 的配方、$n_j$ 的分解、(W4)(W9)(W10) 的代数）另用符号计算核对（精确计算，残差全为零）。剩下的不等式用两组常数验证（第 7 节）。第一组常数覆盖 $0\le c\le\tfrac15$ 的三段，有两种证书。其一是七个变量的盒子不等式（第 7 节），用区间算术加二分细分验证，有两份独立写成的实现：第一份的端点是双精度浮点数，每步向外移一个最小单位，验证了三段、三个区域，全部通过，同一组式子另用整数定点的区间算术（端点是精确有理数）逐个叶子重算，三段、三个区域全部通过；第二份用与本页相同的式子另行写成（不用第一份的代码，也没有另行推导这些式子），在硬件的向上舍入下运行，验证了三段、三个区域，全部通过。其二是两个标量系数（第 7 节），用端点为精确有理数的区间算术在每一整段的 $c$ 上验证，全部为正；它们的值另由一份独立写成的精确有理程序复现。第二组常数覆盖 $\tfrac15\le c\le\tfrac{38}{125}$ 的两段，只用盒子证书：$\breve s$、$\breve s'$ 的系数逐盒计算，与 $E_{\boldsymbol\beta}$ 的要求一起写成同样七个变量的盒子不等式，用区间算术加二分细分验证。它有两份分别写成的实现，都在硬件的向上舍入下运行，验证了两段、三个区域，全部通过。两份都以第一组第二份实现的代码为底稿，区间运算、$L_Q(c)$ 与 $E_{\boldsymbol\beta}$ 的方括号（第 6 节“分情形”里各区域的第一条要求）逐字沿用；后一份的其余部分按与本页相同的式子另写（没有另行推导这些式子），写成并运行之前没有看前一份的代码。所以在 $E_{\boldsymbol\beta}$ 这一部分，第二组的两份实现不是独立的；第二组也没有做精确有理数的逐叶重算。附加条件用精确有理数核对（开方取有理上界），例如第二组在 B 段上 $\breve s_{\max}\le0.179573$。证书叶子上的最小下界只是二分停在刚好通过时的值，不是余量。为确认证书不是空转：第一组里把 $k$ 换成 $6$，或把 $h_{12}$ 换成 $4$ 或 $32$，或把 $\nu_o$ 的下端换成 $-0.0871$，盒子证书都不能完成；把 $k$ 换成 $30$，或把势函数里 $\breve s$ 的系数 $b_s$ 换成 $\tfrac18$，标量证书里有系数的下界为负。第二组里把 $k$ 换成 $18$ 或 $20$，或把 $b_s$ 换成 $\tfrac14$，或把段换成 $[\tfrac{38}{125},\tfrac{31}{100}]$，或去掉耦合项，盒子证书都不能完成（第 7 节）。推论是手工推导。依赖的已有结论是：J.5 结论 8 第 3 条的第二个条件（手工推导，本页以它为前提）；J.5.16 第 7 节的引理 20、例 (2)、定理 F 与推论 F；J.5.21 第 2 节的事实 1、2；J.5.22 第 2 节的事实 1、引理 1 与事实 3，第 3 节的事实 4，第 4 节的引理 5，第 5 节的引理 6；J.5.23 第 2 节的事实 3，第 3 节的引理 1、2 与事实 4，第 4 节的引理 3，第 5 节的引理 4 及其第 2、3 步，第 6 节的分情形。数值检验（`NUM`）：(a) 至 (c) 用第一组常数，(d) 用第二组常数。(a) 一拍的对抗搜索：在一般的态上（不要求可达，只要求 $0<L\le L_Q(c)$、$L'\le L_Q(c)$、记忆不等式 (M1)(M2)(M3)、$\breve s<\tfrac12$ 与 $\mathcal U>0$；不要求 $L''\le L_Q(c)$，所以搜索的范围比引理 7 的假设宽），$c=0.05,0.1,0.15,0.2$ 上各从 $200$ 个起点做 $1200$ 步爬山，起点含 $\mathcal U$ 贴着零、$Q\approx0$、只有张量分量与 $B_\perp$ 贴着记忆界的态，没有找到 $\mathcal U'<g\,\mathcal U$ 的态，见到的最小 $\mathcal U'/\mathcal U$ 约为 $1.47$。(b) 另一组独立写成的对抗搜索：$c=0.2$ 上 $30$ 次、$c=0.1$ 上 $1$ 次搜索，共 $487$ 个可行起点，各 $700$ 步爬山，目标覆盖第 5、6 节的中间不等式、引理 8 的下界、$E_{\boldsymbol\beta}\ge0$ 与 $\mathcal U'\ge g\,\mathcal U$，选出的八个最差点中有七个用五十位精度从矩阵重算，余量都为正（$\mathcal U'\ge g\,\mathcal U$ 一项的那个点没有重算），全部搜索都没有找到违例，见到的最小 $\mathcal U'/\mathcal U$ 约为 $1.64$。这组搜索有两处空白：可行的态上找到的 $\breve s$ 最大只有 $0.0215$，约为窗口上界 $\breve s_{\max}\approx0.0677$（$c=0.2$）的三分之一，靠近这个上界的态只由证书覆盖；两次专门推向 $Q_{\boldsymbol\beta}<0$ 的搜索得到的 $47$ 个终态都满足 $Q_{\boldsymbol\beta}>0$，没有找到 $Q_{\boldsymbol\beta}<0$ 的可行态，这一支只由证明与证书覆盖。(c) 可达的轨道：纯初态，$\Pi_1v$ 与第一拍第一份的基无偏、$\Pi_2v$ 接近第一拍第二份的一个基向量（这样的轨道能在窗口里停留），$c=0.05,0.1,0.15,0.2$ 各 $40$ 条，对手每拍在 $60$ 组候选的八格里取使 $\mathcal U'/\mathcal U$ 最小的一组；没有违例（窗口内 $\mathcal U>0$、$L>0$、记忆不等式都成立），窗口内最小的 $\mathcal U'/\mathcal U$ 依次是 $2.0102$、$1.9231$、$2.0010$、$1.9381$，每条轨道在窗口里至多停留 $7$ 拍。(d) 另写的一份八维模型程序上的对抗搜索：在 $c=0.25,0.3,0.304$ 上只取可达的态，并要求引理 7 的全部假设（含 $L''\le L_Q(c)$）与 $\mathcal U>0$，共评估约 $2560$ 万个可行态，检验 (M4)、第 3 至 6 节的中间不等式与引理 8′ 的下界，没有找到违例；见到的最小 $\mathcal U'/\mathcal U$ 约为 $1.64$，最接近失败的点都用五十位精度重算过。找到的 $\breve s$ 最大依次约为 $0.043$、$0.079$、$0.082$，而 $\breve s_{\max}$ 依次约为 $0.108$、$0.173$、$0.180$；在 $c=0.3$ 上要求 $\breve s\ge0.08$ 的搜索找不到可行态，卡住的是 $L''\le L_Q(c)$ 与 $L\ge0$。$\breve s$ 接近其上界的部分没有找到可行态，只由证书覆盖。(M4) 另在不加窗口约束的可达态上单独测试（$c=0.05,0.25,0.3,0.304,0.9$）：比值 $\lVert B\Pi^\perp\rVert^2/\bigl(c^2\mathsf z\,(1-\mathbf g^{\!\top}D\mathbf g)\bigr)$ 的上确界是 $1$，从下方逼近，没有超过；把 $c^2$ 换成 $c^3$ 时被违反。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：保留率 $c=1-\eta$，对角块 $A,D$ 与跨叶块 $B$，结论 8 第 3 条的 $r_Q(c)$。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$；“胜出”指较轻一份的权重趋于零。沿用 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)，含义不变：$\varepsilon=1-c$。沿用 J.5.16，含义不变：第 7 节的按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份）与 $\operatorname{diag}$，$\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$（$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$），$\lambda_i(\cdot)$（第 $i$ 大的本征值），引理 20，例 (2)，定理 F，推论 F 与它的 $\mathsf r_1,\mathsf r_2$。沿用 [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum)，含义不变：第 2 节的 $(\cdot)_0$（第一份上的矩阵去掉迹的部分）、$Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ 与事实 1、2。沿用 J.5.22，含义不变：第 2 节的 $w,L,X,\alpha,N,\nu,Z,\mathcal G,\breve s_{\mathrm d},\Omega,\Omega_{11},\Omega_{12},\Omega_{22},\Xi,t,\mathbf g,\Pi^\perp$ 与 (G1) 至 (G4)、(M1)(M2)、(E1) 至 (E6)；第 3 节的 $\mathbf u,\tau,D_\perp,\Pi_{\mathbf u}^\perp,\boldsymbol\beta,B_\perp,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,\mathsf S_{\boldsymbol\beta},Z_{\boldsymbol\beta},V_\perp,\mathcal Q_{\boldsymbol\beta}$；第 5 节的 $\mathbf u',\vartheta,\tau'_{\mathbf u},\omega,\mathbf n,m_\perp,\mathbf u_\perp,\mathcal T,n_j,t_j$；第 7 节的 $\mathbf a_0,\mathbf d_0,\Delta_0$。J.5.22 第 3 节事实 4 (e) 与第 6 节的 $\varpi,\mathbf p,p,\mathbf e'$ 含 $\lambda_1(D)$，本页不用它们，改用 J.5.23 的同名量。沿用 J.5.23，含义不变：第 2 节的 $L_Q$；第 3 节的 $m,\tilde X,\tilde y,\mathbf r,R_\perp,\theta_\perp,\varpi,\mathbf p,p,\mathbf e',\zeta,d,\hat\zeta,Z_1,Z_2,[\cdot]_\perp,G_\perp,F_Q,P_m$；第 4 节的 $\mathrm{pr}',y_Z,j_0,j_1,j_2,y_1,y_2,y_+$；第 5 节的 $a_{\mathcal G},a_Y,\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,E_-$；第 6 节的 $\mathrm{BL}_-,\varphi,\ell,\xi$；第 7 节的 $\bar c,\hat x,\hat y,\hat m,\varsigma,\psi$。这些 J.5.23 的量在本页按第 3 节对 $(w,X,\boldsymbol\beta)$ 取，其中 $\nu$ 是本页的 $\nu$，$a_Y$ 多一个因子 $h_{12}$（第 4 节）；第二份的块是一个单位向量的外积时与 J.5.23 一致。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.15、J.5.16、J.5.21、J.5.22、J.5.23 的同名字母无关：$b,b_s,k,g,h_1,h_2,h_3,h_4,h_5,h_{12},\mathcal U,E,E_{\boldsymbol\beta},\mathcal R_Q,\breve u_\perp,\nu_{\boldsymbol\beta},\nu_o,Q_{\boldsymbol\beta},C_\perp,F_\perp,\breve x_{\mathbf p},m_{\mathbf p},\tilde y_{\mathbf p},\boldsymbol\beta',\mathbf e_+,\vartheta_{\mathbf p},\boldsymbol\delta,\boldsymbol\delta_\perp,\tilde{\boldsymbol\delta},\hat N,\hat N_\perp,\hat N_1,\hat n_j,\mathsf z_{\max},w_{\max},\breve u_{\max},\breve x_{\max},\breve s_{\max},\breve s'_{\max},\alpha_{\max},\nu_{\min},\nu_{\max},\Lambda_A,\Lambda_Z,\breve x_{\mathbf p,\max},\bar C_Q,\bar C_\perp,\underline F_Q,\underline F_\perp,\bar\omega,\bar{\mathrm n}_1,\bar{\mathrm n}_2,\mathrm U_s,\mathrm U_\tau,\mathrm T_s,\mathrm T_\tau,\mathrm M_s,\mathrm M_\tau,\mathrm H_s,\mathrm H_\tau,\mathrm J_s,\mathrm J_\tau,\mathrm W^{(i)}_s,\mathrm W^{(i)}_\tau,\mathrm W_V,\mathrm{BS}^{(i)}_+,\mathrm{BS}^{(i)}_-,\mathrm{BN}^{(i)}$，逐盒的量 $\breve s^+,\breve u_\perp^+,\breve u'^+,\alpha'^+,\breve s'^+,\Lambda_A^+,\Lambda_Z^+,\bar\omega^+,\bar{\mathrm n}_1^+,\bar{\mathrm n}_2^+,\mathrm U_s^+,\mathrm U_\tau^+,\mathrm T_s^+,\mathrm T_\tau^+,\mathrm M_s^+,\mathrm M_\tau^+,\mathrm W^{(i)+}_s,\mathrm W^{(i)+}_\tau,\mathrm W_V^+,\mathrm G_\tau,C_\perp^+,F_\perp^-,\mathrm{CS}^{(i)}_+,\mathrm{CS}^{(i)}_-,\mathrm{CS}_{\min},\mathrm{CN}^{(i)}$，式子标签 (M3)、(M4)、(D)、(W1) 至 (W10)、(S1) 至 (S5)、(S4′)。$\lVert\cdot\rVert$ 是弗罗贝尼乌斯范数，$\lVert\cdot\rVert_{\mathrm{op}}$ 是算子范数，$\lvert\cdot\rvert$ 是向量的长度，$\langle\cdot,\cdot\rangle$ 是弗罗贝尼乌斯内积；矩阵之间的 $\succeq$ 是半正定的序。

## 结论与证明的骨架

一拍沿用 J.5.16 第 7 节的写法：$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$，$\operatorname{diag}$ 取在第 $n$ 拍的八格上，两份的基可以逐拍任取。初态是纯态 $\rho_0=vv^{\!\top}$，$\lVert v\rVert=1$，$\mathsf z_0=\gamma_1/\gamma_2$（要求 $\gamma_2>0$）。同 J.5.22，把每个 $\mathsf S_n$ 换成它除以 $\operatorname{Tr}D_{\mathsf S_n}$ 的倍数，仍记作 $\mathsf S_n$；于是它的第二份块的迹是 $1$，$\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$，它也是 $\rho_n$ 的权重之比。

**定理（完整八维模型；计算机辅助的证明）。** 设 $0<c\le\tfrac{38}{125}$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $0<\gamma_2<\tfrac15$，即 $\Pi_2v\ne0$ 且 $\mathsf z_0>4$。则第一份对每一列按份分开的八格胜出。

定理只说 $\gamma_2<\tfrac15$ 足够；门槛恰为 $\tfrac15$ 还要另一半，即 $\gamma_2\ge\tfrac15$ 时对手能使第一份不胜出。这一半与 $c$ 无关，由 J.5.16 给出：

**推论（门槛恰为 $\tfrac15$；手工推导）。** 设 $0<c\le\tfrac{38}{125}$。纯初态 $\rho_0=vv^{\!\top}$ 使第一份对每一列按份分开的八格都胜出，当且仅当 $\gamma_2<\tfrac15$。

*证明。* $0<\gamma_2<\tfrac15$ 是定理；$\gamma_2=0$ 时第二份一直为零；$\gamma_2=1$ 时第一份一直为零，第二份胜出。设 $\tfrac15\le\gamma_2<1$。取一组按份分开的八格，使 $v$ 在第一份的四格里等幅、在第二份只占一格，每一拍都用它。由 J.5.16 第 7 节推论 F（$\mathsf r_1=\tfrac14$、$\mathsf r_2=1$），$\gamma_2>\tfrac15$ 时第二份胜出，$\gamma_2=\tfrac15$ 时两份都不胜出。$\gamma_2=\tfrac15$ 时这组八格就是 J.5.16 引理 20 取到最小值的八格，轨道是 J.5.16 例 (2) 的平局轨道，权重之比一直是 $4$。∎

在 $0<c\le\tfrac1{10}$ 上，定理与推论和 J.5.22 的定理与推论相同；J.5.22 用手工推导证明，并给出 $\mathsf z_{n+1}-4$ 每拍增长的定量下界，本页不给这样的下界（第 8 节末）。在第二份只占一格的约化模型里，J.5.23 的范围 $0<c\le\tfrac{21}{50}$ 比本页宽。

证明的骨架如下。

1. 窗口（第 2 节）。反设第一份不胜出。由 J.5 结论 8 第 3 条，每一拍 $L_n=\mathsf z_n-4\le L_Q(c)$。
2. 坐标与分解（第 3 节）。以第二份的主方向 $\mathbf u$ 把跨叶块分成 $\boldsymbol\beta\mathbf u^{\!\top}$ 与 $B_\perp$。前者按 J.5.23 的坐标精确展开，后者在 $Q(\mathsf S^2)$ 里的代价与 $\breve u_\perp=\lVert B_\perp\rVert^2$ 成正比。
3. 势函数（第 4、5 节）。$\mathcal U=L+bQ+b_s\breve s-kc^2\breve x\tilde y^2$。下一拍的储能项按下一拍主方向的偏角分解（引理 3 至 6 与引理 3′），偏角的代价是 $\breve s'$ 与 $\tau$ 的线性量。
4. 一拍引理（第 6 节）。第一组常数下，引理 8 把“$\mathcal U'\ge g\,\mathcal U$”化成 $E_{\boldsymbol\beta}\ge0$ 与两个标量系数为正；前者在 J.5.23 的三个区域里由盒子证书验证，后者由标量证书验证（第 7 节）。第二组常数下，引理 8′ 的两个系数逐盒计算，再用 $\breve s\ge-\nu_o$ 把它们与 $E_{\boldsymbol\beta}$ 放进同一个盒子不等式。引理 9：在窗口里，$\mathcal U>0$ 推出 $L'>0$ 与 $\mathcal U'\ge g\,\mathcal U$。
5. 起点与矛盾（第 8 节）。$\mathcal U_0\ge L_0>0$，于是 $\mathcal U_n\ge g^n\mathcal U_0\to\infty$，而窗口里 $\mathcal U_n$ 有界。

第二份的块 $D$ 不是秩一，处理它的有三处，都取自 J.5.22。其一，势函数用完整的 $Q=\alpha-3\breve u$；$B_\perp$ 在 $Q(\mathsf S^2)$ 里的代价由 J.5.22 引理 5 (ii) 的分解控制（引理 2）。其二，势函数里的 $b_s\breve s$：$L'$ 的分子里 $\breve s$ 带系数 $4$，它付掉 $\breve u_\perp\le c\,\mathsf z\,\tau$（第二组常数用引理 1 的 (M4) 换成 $c^2\mathsf z\,\tau$）与 $\tau\le\breve s$ 带来的各项；下一拍的 $b_s\breve s'$ 付掉主方向偏转带来的储能项。其三，第一份的分量 $\nu$ 不再等于 $1+4\breve x^2$；它与 $\nu_{\boldsymbol\beta}=1+4\breve x^2$ 的差 $\nu_o$ 落在 $[-\breve s_{\max},0]$ 里，作为盒子的第七个变量。

## 一拍的精确式、记忆不等式与窗口

本节到第 6 节固定一拍。$\mathsf S\succeq0$ 按 $\operatorname{Tr}D=1$ 归一，八格任取，下一拍是 $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$。在本页按 J.5.22 第 2 节的定义取：$\mathsf z=\operatorname{Tr}A$，$w=\tfrac14\mathsf z$，$L=\mathsf z-4$，$X=A-w\Pi_1$，$\alpha=\lVert X\rVert^2$，$\breve u=\lVert B\rVert^2$，$\breve s=1-\lVert D\rVert^2$，$Q=\alpha-3\breve u$，$N=D^2+B^{\!\top}B$，$\nu=\operatorname{Tr}N$，$Z=2wX+(X^2+BB^{\!\top})_0$，$\mathcal G=\lVert\operatorname{diag}Z\rVert^2$，$\breve s_{\mathrm d}=1-\lVert\operatorname{diag}N\rVert^2/\nu^2$。$\mathsf S'$ 的对应量带撇号。

**事实 1（一拍的精确式；手工推导）。** 这是 J.5.22 第 2 节的事实 1：$\nu=1+\breve u-\breve s>0$，并且

$$
L'\nu=2L+\tfrac14L^2+Q+4\breve s, \tag{G1}
$$

$$
\nu X'=cZ+\varepsilon\operatorname{diag}Z,\qquad \nu B'=c\,(AB+BD),\qquad \nu D'=cN+\varepsilon\operatorname{diag}N, \tag{G2}
$$

$$
Q'\nu^2=c^2\,Q(\mathsf S^2)+(1-c^2)\,\mathcal G,\qquad Q(\mathsf S^2)=\lVert Z\rVert^2-3\lVert AB+BD\rVert^2, \tag{G3}
$$

$$
\breve s'=c^2\,\breve s(\mathsf S^2)+(1-c^2)\,\breve s_{\mathrm d}. \tag{G4}
$$

**引理 1（记忆不等式；手工推导，(M1)(M2) 是 J.5.22 第 2 节的引理 1）。** 设 $\Omega\succeq0$ 的三块是 $\Omega_{11},\Omega_{12},\Omega_{22}$，$t=\operatorname{Tr}\Omega_{22}>0$，$\mathsf S=(c\,\Omega+\varepsilon\operatorname{diag}\Omega)/t$。则

- (M1) $\breve u\le c^2\mathsf z$；
- (M2) 对第二份里任一单位向量 $\mathbf g$，记 $\Pi^\perp=\Pi_2-\mathbf g\mathbf g^{\!\top}$，有 $\lVert B\Pi^\perp\rVert^2\le c\,\mathsf z\,(1-\mathbf g^{\!\top}D\mathbf g)$；
- (M3) $A\succeq\tfrac1c\,BB^{\!\top}$；
- (M4) 若 $\mathbf g$ 是 $D$ 的单位最大本征向量，则 $\lVert B\Pi^\perp\rVert^2\le c^2\mathsf z\,\lambda_1(\Pi^\perp\Omega_{22}\Pi^\perp)/t\le c^2\mathsf z\,(1-\mathbf g^{\!\top}D\mathbf g)$。

每一拍的 $\mathsf S_n$ 都是这种形式：$\mathsf S_0$ 取 $\Omega=\rho_0$，$\mathsf S_{n+1}$ 取 $\Omega=\mathsf S_n^2$（J.5.22 引理 1 后的说明）。

*证明。* (M1)(M2) 见 J.5.22 引理 1。(M3)：同那里的证明，写 $\Omega_{12}=\Omega_{11}^{1/2}\,\Xi\,\Omega_{22}^{1/2}$，$\lVert\Xi\rVert_{\mathrm{op}}\le1$；$\operatorname{diag}$ 把跨叶块变成零，所以 $B=c\,\Omega_{12}/t$，$A=(c\,\Omega_{11}+\varepsilon\operatorname{diag}\Omega_{11})/t\succeq c\,\Omega_{11}/t$（$\operatorname{diag}\Omega_{11}\succeq0$）。$\Omega_{22}\succeq0$ 的本征值都不超过它的迹，所以 $\Omega_{22}\preceq t\,\Pi_2$；$\lVert\Xi\rVert_{\mathrm{op}}\le1$ 给出 $\Xi\Xi^{\!\top}\preceq\Pi_1$。于是

$$
BB^{\!\top}=\frac{c^2}{t^2}\,\Omega_{11}^{1/2}\,\Xi\,\Omega_{22}\,\Xi^{\!\top}\,\Omega_{11}^{1/2}\preceq\frac{c^2}{t}\,\Omega_{11}^{1/2}\,\Xi\Xi^{\!\top}\,\Omega_{11}^{1/2}\preceq\frac{c^2}{t}\,\Omega_{11}\preceq c\,A .
$$

前两个 $\preceq$ 用了“$M\preceq M'$ 推出 $KMK^{\!\top}\preceq KM'K^{\!\top}$”，最后一个用了 $A\succeq c\,\Omega_{11}/t$。

(M4)：仍写 $B\Pi^\perp=\tfrac ct\,\Omega_{11}^{1/2}\,\Xi\,\Omega_{22}^{1/2}\Pi^\perp$。由 $\lVert KM\rVert\le\lVert K\rVert\,\lVert M\rVert_{\mathrm{op}}$、$\lVert\Omega_{11}^{1/2}\rVert^2=\operatorname{Tr}\Omega_{11}$、$\lVert\Xi\rVert_{\mathrm{op}}\le1$ 与 $\lVert\Omega_{22}^{1/2}\Pi^\perp\rVert_{\mathrm{op}}^2=\lambda_1(\Pi^\perp\Omega_{22}\Pi^\perp)$，$\lVert B\Pi^\perp\rVert^2\le c^2\operatorname{Tr}\Omega_{11}\,\lambda_1(\Pi^\perp\Omega_{22}\Pi^\perp)/t^2$；$\operatorname{diag}$ 不改变迹，所以 $\operatorname{Tr}\Omega_{11}/t=\operatorname{Tr}A=\mathsf z$。这是第一个不等号。$c+\varepsilon=1$，所以 $D$ 与 $\Omega_{22}/t$ 在第二份四格上的对角元相同。$\mathbf g^{\!\top}(\operatorname{diag}\Omega_{22})\mathbf g/t$ 是这些对角元以 $\langle\mathbf f_j,\mathbf g\rangle^2$ 为权的平均（权之和为 $1$），不超过其中最大的一个；对角元又不超过最大本征值 $\lambda_1(D)=\mathbf g^{\!\top}D\mathbf g=c\,\mathbf g^{\!\top}\Omega_{22}\mathbf g/t+\varepsilon\,\mathbf g^{\!\top}(\operatorname{diag}\Omega_{22})\mathbf g/t$。移项（$c>0$）得 $\mathbf g^{\!\top}(\operatorname{diag}\Omega_{22})\mathbf g\le\mathbf g^{\!\top}\Omega_{22}\mathbf g$，所以 $1-\mathbf g^{\!\top}D\mathbf g\ge1-\mathbf g^{\!\top}\Omega_{22}\mathbf g/t$。最后 $\Pi^\perp\Omega_{22}\Pi^\perp\succeq0$，所以 $\lambda_1(\Pi^\perp\Omega_{22}\Pi^\perp)\le\operatorname{Tr}(\Pi^\perp\Omega_{22}\Pi^\perp)=t-\mathbf g^{\!\top}\Omega_{22}\mathbf g$。这给出第二个不等号。∎

第二份的块秩为一时，(M3) 就是 J.5.21 事实 5 的前一条丢掉第二项。(M4) 比 (M2) 多一个因子 $c$，但只对最大本征向量成立；取 $\mathbf g=\mathbf u$（第 3 节）时 $1-\mathbf u^{\!\top}D\mathbf u=\tau$。第一组常数（第 7 节）用的是较弱的 $\lVert B_\perp\rVert^2\le c\,\mathsf z\,\tau$，第二组常数用 (M4)。

**事实 2（窗口；手工推导）。** 这是 J.5.23 第 2 节的事实 3：J.5 结论 8 第 3 条的第二个条件说，$0<c<\sqrt{4/7}$ 时，权重之比大于 $r_Q(c)$ 的一份对每一列按份分开的八格胜出；记 $L_Q(c)=r_Q(c)-4$，则在 $0<c<\sqrt{4/7}$ 上 $L_Q(c)>0$ 且随 $c$ 严格递增，并且 $48-138c^2>0$ 时 $L_Q(c)\le225c^2/(48-138c^2)$。

$\tfrac{38}{125}<\sqrt{4/7}$，因为 $(\tfrac{38}{125})^2=\tfrac{1444}{15625}<\tfrac47$。例如 $L_Q(\tfrac15)\approx0.20123$，上界是 $\tfrac{9}{42.48}\le0.21187$；$L_Q(\tfrac{38}{125})\approx0.51442$，上界是 $\tfrac{20.7936}{35.246592}\le0.58995$。

## 坐标与 $Q(\mathsf S^2)$ 的下界

本节设 $\breve s<\tfrac12$。在本页按 J.5.22 第 3 节的定义取：$\mathbf u$ 是 $D$ 的单位最大本征向量（差一个符号；由 (E6)，最大本征值单重），$\lambda_1(D)=1-\tau$，$D_\perp=D-\lambda_1(D)\,\mathbf u\mathbf u^{\!\top}$，$\Pi_{\mathbf u}^\perp=\Pi_2-\mathbf u\mathbf u^{\!\top}$，$\boldsymbol\beta=B\mathbf u$，$B_\perp=B\,\Pi_{\mathbf u}^\perp$，$\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$，$\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$（$\boldsymbol\beta=0$ 时 $\mathbf e$ 任取一个单位向量），$T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$，$\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$；$\mathsf S_{\boldsymbol\beta}$ 是三块为 $A$、$\boldsymbol\beta$、$1$ 的对称阵（第二份块换成 $\mathbf u\mathbf u^{\!\top}$ 的 $\mathsf S$），$Z_{\boldsymbol\beta}=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$，$V_\perp=(B_\perp B_\perp^{\!\top})_0$，$\mathcal Q_{\boldsymbol\beta}=Q(\mathsf S_{\boldsymbol\beta}^2)=\lVert Z_{\boldsymbol\beta}\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2$。本页再记

$$
\breve u_\perp=\lVert B_\perp\rVert^2,\qquad \nu_{\boldsymbol\beta}=1+4\breve x^2,\qquad \nu_o=\nu-\nu_{\boldsymbol\beta},\qquad Q_{\boldsymbol\beta}=Q(\mathsf S_{\boldsymbol\beta}) .
$$

由 J.5.22 事实 4 (a)(c)：$\tau\le\breve s$，$\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$，$\breve u=4\breve x^2+\breve u_\perp$，$Q_{\boldsymbol\beta}=Q+3\breve u_\perp$；由事实 1，$\nu_o=\breve u_\perp-\breve s$。$\mathbf u$ 换号时 $\boldsymbol\beta,\mathbf e$ 换号，$\breve x$、$T_{\mathbf e}$ 与下面的 $\tilde y$ 都不变。

**J.5.23 的坐标。** 在本页按 J.5.23 第 3 节的定义对 $(w,X,\boldsymbol\beta)$ 取：$m=\tfrac13\mathbf e^{\!\top}X\mathbf e$，$\tilde X=X-m\,T_{\mathbf e}$，$\tilde y=\lVert\tilde X\rVert$，$\mathbf r=\Pi_{\mathbf e}^\perp X\mathbf e$，$R_\perp=\Pi_{\mathbf e}^\perp X\,\Pi_{\mathbf e}^\perp+m\,\Pi_{\mathbf e}^\perp$，$\tilde y>0$ 时 $\theta_\perp=\lVert R_\perp\rVert/\tilde y$，以及 $\varpi=w+1+3m$，$\mathbf p=\varpi\,\mathbf e+\mathbf r$，$p=\lvert\mathbf p\rvert$，$\varpi>0$ 时 $\mathbf e'=\mathbf p/p$，$\zeta,d,\hat\zeta$。那里的关系照样成立：$\tilde y^2=2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2=\alpha-12m^2$，$(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$，并且 $\mathbf e^{\!\top}A\mathbf e=w+3m$。

**事实 3（J.5.23 的恒等式与不等式用于 $\mathsf S_{\boldsymbol\beta}$；手工推导）。** J.5.23 第 3 节的引理 1、2、事实 4 与第 4 节的引理 3 对 $\mathsf S_{\boldsymbol\beta}$ 成立，其中那里的 $Z$、$Q$、$Q(\mathsf S^2)$ 依次换成 $Z_{\boldsymbol\beta}$、$Q_{\boldsymbol\beta}$、$\mathcal Q_{\boldsymbol\beta}$，$\mathrm{pr}'$ 是去掉 $T_{\mathbf e'}$ 方向的正交投影。特别地：$Q_{\boldsymbol\beta}=12(m^2-\breve x^2)+\tilde y^2$；

$$
\begin{aligned}
\mathcal Q_{\boldsymbol\beta}={}&F_Q\,Q_{\boldsymbol\beta}+P_m-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2\\
&+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2 ;
\end{aligned}
$$

若 $\varpi>0$、$w-m\ge0$，则 $y_Z=\lVert\mathrm{pr}'Z_{\boldsymbol\beta}\rVert\le y_+=y_1+y_2$。

*证明。* 那几条的证明只用到：$A$ 是第一份上的对称阵，$w=\tfrac14\operatorname{Tr}A$，跨叶块是 $\boldsymbol\beta$ 乘第二份里一个单位向量的转置，第二份块是这个单位向量的外积，以及 $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$；不用半正定，也不用这个态是否可达。$\mathsf S_{\boldsymbol\beta}$ 是这种形状（单位向量是 $\mathbf u$），它的 $Z$ 是 $Z_{\boldsymbol\beta}$，$Q$ 是 $Q_{\boldsymbol\beta}$，平方后的 $Q$ 是 $\mathcal Q_{\boldsymbol\beta}$。$\boldsymbol\beta=0$ 时 $\breve x=0$，$(A+\Pi_1)\boldsymbol\beta=0=2\breve x\,\mathbf p$，引理 1、2 的式子与引理 3 的界对任取的单位向量 $\mathbf e$ 照样成立（逐项代入 $\breve x=0$）。∎

**引理 2（$Q(\mathsf S^2)$ 的下界；手工推导，只用本页的事实 3 与 J.5.22 的引理 5、事实 3、4）。** 设 $\breve s<\tfrac12$，$A\succeq0$。则

$$
Q(\mathsf S^2)\ \ge\ \mathcal Q_{\boldsymbol\beta}+12\breve x^2\tau\bigl(2(w+3m)+2-\tau\bigr)-\bigl[2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2\bigr]\,\breve u_\perp ,
$$

中间一项非负。第一组常数只用丢掉它的较弱形式。

*证明。* J.5.22 引理 5 (ii) 给出 $Q(\mathsf S^2)=\mathcal Q_{\boldsymbol\beta}+3\tau\,\boldsymbol\beta^{\!\top}(2A+(1+\lambda_1(D))\Pi_1)\boldsymbol\beta+2\langle Z_{\boldsymbol\beta},V_\perp\rangle+\lVert V_\perp\rVert^2-3\lVert AB_\perp+B_\perp D_\perp\rVert^2$。第二项是 $3\tau\boldsymbol\beta^{\!\top}(2A+(1+\lambda_1(D))\Pi_1)\boldsymbol\beta$；由 $\boldsymbol\beta=2\breve x\,\mathbf e$、$\mathbf e^{\!\top}A\mathbf e=w+3m$ 与 $1+\lambda_1(D)=2-\tau$，它等于 $12\breve x^2\tau(2(w+3m)+2-\tau)$，并且非负（$A\succeq0$，$\tau\le\breve s<\tfrac12$）。$\lVert V_\perp\rVert^2\ge0$。由 (E5)，$\lVert V_\perp\rVert\le\tfrac{\sqrt3}2\breve u_\perp\le\breve u_\perp$，所以 $2\langle Z_{\boldsymbol\beta},V_\perp\rangle\ge-2\lVert Z_{\boldsymbol\beta}\rVert\,\breve u_\perp$。由 (E4) 与 $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$，$\lVert AB_\perp+B_\perp D_\perp\rVert\le(\lambda_1(A)+\tau)\sqrt{\breve u_\perp}$。丢掉中间一项，就是 J.5.22 引理 5 (iii) 证明里的第一个不等式。∎

## 势函数与一拍的差式

取常数 $b\ge\tfrac12$、$0<b_s\le b$、$k>0$、$g>1$、$\ell$（$\ell^2\ge12$）与辅助常数 $h_1,\dots,h_5>0$，记 $h_{12}=(1+h_1)(1+h_2)$（第一组常数）或 $h_{12}=1+h_2$（第二组常数）；第 7 节的表给出取值。令

$$
\mathcal U=L+bQ+b_s\breve s-kc^2\,\breve x\,\tilde y^2,\qquad E=\nu\,\mathcal U'-g\nu\,\mathcal U .
$$

$\mathcal U'$ 用下一拍 $D'$ 自己的主方向 $\mathbf u'$ 定出（第 5 节）。$\nu>0$，所以 $\mathcal U'\ge g\,\mathcal U$ 当且仅当 $E\ge0$。由 (G1)(G3)，直接展开得

$$
\begin{aligned}
E={}&L\bigl(2-g\nu+\tfrac14L\bigr)+(1-g\nu b)\,Q+\frac{bc^2\,Q(\mathsf S^2)}{\nu}+\frac{b(1-c^2)\,\mathcal G}{\nu}\\
&+\bigl(4-b_sg\nu\bigr)\breve s+b_s\nu\,\breve s'+g\nu kc^2\,\breve x\,\tilde y^2-kc^2\nu\,\breve x'\tilde y'^2 .
\end{aligned}\tag{D}
$$

在本页按 J.5.23 第 5 节的定义取 $a_{\mathcal G},\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,\mathrm{BL}_-$，其中 $\nu$ 是本页的 $\nu$，$Q$ 换成 $Q_{\boldsymbol\beta}$，并且

$$
a_Y=h_{12}\,kc^3\,\breve x\,p .
$$

即 $a_{\mathcal G}=b(1-c^2)\nu$，$\mathrm{den}=a_{\mathcal G}-a_Y\varepsilon^2$，$C_Q=1-g\nu b+bc^2F_Q/\nu$，$\mathrm{Cre}=a_Ya_{\mathcal G}c^2y_+^2/(\mathrm{den}\,\nu^2)$，$\mathrm{BL}_-=1+w-1/b-c^2F_Q/\nu$，$\mathcal R$ 是 J.5.23 第 5 节的那个式子。本页再记

$$
C_\perp=3(1-g\nu b)+\frac{bc^2\bigl(2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2\bigr)}{\nu},\qquad F_\perp=3F_Q-2\lVert Z_{\boldsymbol\beta}\rVert-3(\lambda_1(A)+\tau)^2 .
$$

**$Q$ 部分的两种写法。** 记 $\mathcal R_Q$ 为 (D) 的第二、三项之和 $(1-g\nu b)Q+bc^2Q(\mathsf S^2)/\nu$。设 $\breve s<\tfrac12$，$A\succeq0$，$w-m\ge0$，$w+3m\ge0$。由引理 2、事实 3 的展开与 J.5.23 第 5 节引理 4 第 3 步的估计（丢掉 $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2\ge0$，用事实 4 换掉两个三次项），$bc^2\mathcal Q_{\boldsymbol\beta}/\nu\ge bc^2(F_QQ_{\boldsymbol\beta}+P_m)/\nu+\mathcal R+\mathrm{Cre}-g\nu kc^2\breve x\tilde y^2$。代入 $Q=Q_{\boldsymbol\beta}-3\breve u_\perp$，得两种写法：

$$
\mathcal R_Q\ \ge\ C_Q\,Q_{\boldsymbol\beta}+\frac{bc^2P_m}{\nu}+\mathcal R+\mathrm{Cre}-g\nu kc^2\breve x\tilde y^2+\frac{12bc^2\breve x^2\tau\bigl(2(w+3m)+2-\tau\bigr)}{\nu}-C_\perp\,\breve u_\perp ,
$$

$$
\mathcal R_Q\ \ge\ C_Q\,Q+\frac{bc^2P_m}{\nu}+\mathcal R+\mathrm{Cre}-g\nu kc^2\breve x\tilde y^2+\frac{12bc^2\breve x^2\tau\bigl(2(w+3m)+2-\tau\bigr)}{\nu}+\frac{bc^2F_\perp}{\nu}\,\breve u_\perp .
$$

第二种由第一种加上 $C_Q\cdot3\breve u_\perp$ 再减去同一量得到：$3C_Q-C_\perp=3bc^2F_Q/\nu-bc^2(2\lVert Z_{\boldsymbol\beta}\rVert+3(\lambda_1(A)+\tau)^2)/\nu=bc^2F_\perp/\nu$。上式里 $\mathcal R$ 含 $-\mathrm{Cre}$ 与 $+g\nu kc^2\breve x\tilde y^2$（J.5.23 的定义），这里先加回，到引理 8 再用。两式里 $\tau$ 那一项来自引理 2，非负；第一组常数把它丢掉，第二组常数用它（引理 8′）。

## 下一拍的储能项与主方向的偏角

设 $\breve s<\tfrac12$，$\breve s'<\tfrac12$，$w-m\ge0$，$w+3m\ge0$，$L\ge0$。于是 $w\ge1$，$\varpi\ge w+1>0$，$\mathbf e'=\mathbf p/p$ 有定义。在本页按 J.5.22 第 5 节的定义取：$\mathbf u'$ 是 $D'$ 的单位最大本征向量，符号取 $\langle\mathbf u,\mathbf u'\rangle\ge0$，$\vartheta$ 是两者的夹角，$\mathbf u'=\cos\vartheta\,\mathbf u+\sin\vartheta\,\mathbf u_\perp$（$\mathbf u_\perp\perp\mathbf u$ 是单位向量），$\tau'_{\mathbf u}=1-\mathbf u^{\!\top}D'\mathbf u$，$\omega=\operatorname{Tr}(\Pi_{\mathbf u}^\perp N)/\nu$，$\mathbf n=\Pi_{\mathbf u}^\perp N\mathbf u$，$m_\perp=\lVert AB_\perp+B_\perp D_\perp\rVert_{\mathrm{op}}/\nu$，$\mathcal T=\sum_jn_j(1-t_j^2)$，$n_j=\mathbf f_j^{\!\top}N\mathbf f_j/\nu$，$t_j=\langle\mathbf f_j,\mathbf u\rangle$（$j$ 取第二份的四格）。J.5.22 第 5 节给出 $\omega=(\operatorname{Tr}D_\perp^2+\breve u_\perp)/\nu$，$\mathbf n=B_\perp^{\!\top}\boldsymbol\beta$。本页再记

$$
\breve x_{\mathbf p}=\frac{c\,\breve x\,p}{\nu},\qquad m_{\mathbf p}=\tfrac13\,\mathbf e'^{\!\top}X'\mathbf e',\qquad \tilde y_{\mathbf p}=\lVert\mathrm{pr}'X'\rVert,\qquad \boldsymbol\beta'=B'\mathbf u',\qquad \boldsymbol\delta=\boldsymbol\beta'-2\breve x_{\mathbf p}\,\mathbf e' ,
$$

$\boldsymbol\delta_\perp=\boldsymbol\delta-\langle\boldsymbol\delta,\mathbf e'\rangle\mathbf e'$，$\boldsymbol\beta'\ne0$ 时 $\mathbf e_+=\boldsymbol\beta'/\lvert\boldsymbol\beta'\rvert$，$\vartheta_{\mathbf p}\in[0,\tfrac\pi2]$ 是直线 $\mathbb R\mathbf e'$ 与 $\mathbb R\mathbf e_+$ 的夹角。$\boldsymbol\beta'$ 就是 $\mathsf S'$ 的 $\boldsymbol\beta$，所以 $\breve x'=\tfrac12\lvert\boldsymbol\beta'\rvert$，$\mathsf S'$ 的 $\mathbf e$ 是 $\pm\mathbf e_+$，$\tilde y'=\lVert X'-m'T_{\mathbf e_+}\rVert$ 是 $X'$ 到 $T_{\mathbf e_+}$ 张成的直线的距离。$\tilde y_{\mathbf p}$ 是 $X'$ 到 $T_{\mathbf e'}$ 张成的直线的距离，$\lVert T_{\mathbf e'}\rVert^2=12$，所以 $\tilde y_{\mathbf p}^2+12m_{\mathbf p}^2=\lVert X'\rVert^2=\alpha'$。

**引理 3（储能项的分解；手工推导）。** 对 $h_1>0$，

$$
\breve x'\tilde y'^2\ \le\ (1+h_1)\,\breve x_{\mathbf p}\tilde y_{\mathbf p}^2+\alpha'\max\Bigl\{(1+h_1)\frac{\lvert\boldsymbol\delta\rvert}2,\ \Bigl(1+\frac1{h_1}\Bigr)\frac43\lvert\boldsymbol\delta_\perp\rvert\Bigr\}.
$$

*证明。* $\boldsymbol\beta'=0$ 时左边为零。设 $\boldsymbol\beta'\ne0$。写 $X'=m_{\mathbf p}T_{\mathbf e'}+\mathrm{pr}'X'$。$\tilde y'$ 是到一条直线的距离，所以 $\tilde y'\le\lVert X'-m_{\mathbf p}T_{\mathbf e_+}\rVert\le\tilde y_{\mathbf p}+\lvert m_{\mathbf p}\rvert\,\lVert T_{\mathbf e'}-T_{\mathbf e_+}\rVert$。$T_{\mathbf e'}-T_{\mathbf e_+}=4(\mathbf e'\mathbf e'^{\!\top}-\mathbf e_+\mathbf e_+^{\!\top})$，两条单位向量的投影之差的范数是 $\sqrt2$ 乘夹角的正弦，所以 $\lVert T_{\mathbf e'}-T_{\mathbf e_+}\rVert=4\sqrt2\sin\vartheta_{\mathbf p}$。由 $(\chi_1+\chi_2)^2\le(1+h_1)\chi_1^2+(1+\tfrac1{h_1})\chi_2^2$，

$$
\breve x'\tilde y'^2\ \le\ \frac{\lvert\boldsymbol\beta'\rvert}2\Bigl[(1+h_1)\,\tilde y_{\mathbf p}^2+\Bigl(1+\frac1{h_1}\Bigr)32\,m_{\mathbf p}^2\sin^2\vartheta_{\mathbf p}\Bigr].
$$

$2\breve x_{\mathbf p}\mathbf e'$ 平行于 $\mathbf e'$，所以 $\boldsymbol\beta'$ 垂直于 $\mathbf e'$ 的分量就是 $\boldsymbol\delta_\perp$，$\lvert\boldsymbol\beta'\rvert\sin\vartheta_{\mathbf p}=\lvert\boldsymbol\delta_\perp\rvert$；又 $\tfrac12\lvert\boldsymbol\beta'\rvert\le\breve x_{\mathbf p}+\tfrac12\lvert\boldsymbol\delta\rvert$，$\sin\vartheta_{\mathbf p}\le1$。所以方括号的第二项乘 $\tfrac12\lvert\boldsymbol\beta'\rvert$ 不超过 $(1+\tfrac1{h_1})16m_{\mathbf p}^2\lvert\boldsymbol\delta_\perp\rvert=(1+\tfrac1{h_1})\tfrac43\lvert\boldsymbol\delta_\perp\rvert\cdot12m_{\mathbf p}^2$，第一项不超过 $(1+h_1)\breve x_{\mathbf p}\tilde y_{\mathbf p}^2+(1+h_1)\tfrac12\lvert\boldsymbol\delta\rvert\,\tilde y_{\mathbf p}^2$。后两项之和不超过 $\max\{\cdots\}\cdot(\tilde y_{\mathbf p}^2+12m_{\mathbf p}^2)=\max\{\cdots\}\cdot\alpha'$。∎

**引理 3′（储能项的另一种分解；手工推导，配方另用符号计算核对）。** 记 $\tilde{\boldsymbol\delta}=\boldsymbol\beta'-2\cos\vartheta\,\breve x_{\mathbf p}\,\mathbf e'$。对 $h_5>0$，

$$
\breve x'\tilde y'^2\ \le\ \breve x_{\mathbf p}\tilde y_{\mathbf p}^2+\alpha'\max\Bigl\{\frac{\lvert\tilde{\boldsymbol\delta}\rvert}2+\frac{\sqrt6}3h_5\lvert\boldsymbol\delta_\perp\rvert,\ \Bigl(\frac43+\frac{\sqrt6}{3h_5}\Bigr)\lvert\boldsymbol\delta_\perp\rvert\Bigr\}.
$$

与引理 3 相比，主项不带因子 $1+h_1$，$\boldsymbol\delta$ 换成 $\tilde{\boldsymbol\delta}$；第二组常数用这一条。

*证明。* $\boldsymbol\beta'=0$ 时左边为零。设 $\boldsymbol\beta'\ne0$。同引理 3 的证明，$\tilde y'\le\tilde y_{\mathbf p}+4\sqrt2\,\lvert m_{\mathbf p}\rvert\sin\vartheta_{\mathbf p}$；平方后乘 $\breve x'=\tfrac12\lvert\boldsymbol\beta'\rvert$，

$$
\breve x'\tilde y'^2\ \le\ \frac{\lvert\boldsymbol\beta'\rvert}2\,\tilde y_{\mathbf p}^2+4\sqrt2\,\tilde y_{\mathbf p}\lvert m_{\mathbf p}\rvert\,\lvert\boldsymbol\beta'\rvert\sin\vartheta_{\mathbf p}+16m_{\mathbf p}^2\,\lvert\boldsymbol\beta'\rvert\sin\vartheta_{\mathbf p}\,\sin\vartheta_{\mathbf p} .
$$

$\tilde{\boldsymbol\delta}$ 与 $\boldsymbol\delta$ 只差一个平行于 $\mathbf e'$ 的向量，所以 $\lvert\boldsymbol\beta'\rvert\sin\vartheta_{\mathbf p}=\lvert\boldsymbol\delta_\perp\rvert$；又 $\tfrac12\lvert\boldsymbol\beta'\rvert\le\cos\vartheta\,\breve x_{\mathbf p}+\tfrac12\lvert\tilde{\boldsymbol\delta}\rvert\le\breve x_{\mathbf p}+\tfrac12\lvert\tilde{\boldsymbol\delta}\rvert$，$\sin\vartheta_{\mathbf p}\le1$。中间项用 $4\sqrt2\,\tilde y_{\mathbf p}\lvert m_{\mathbf p}\rvert=\tfrac{\sqrt6}3\cdot2\,\tilde y_{\mathbf p}\cdot\sqrt{12}\,\lvert m_{\mathbf p}\rvert\le\tfrac{\sqrt6}3\bigl(h_5\tilde y_{\mathbf p}^2+12m_{\mathbf p}^2/h_5\bigr)$，末项用 $16m_{\mathbf p}^2=\tfrac43\cdot12m_{\mathbf p}^2$。于是右边不超过 $\breve x_{\mathbf p}\tilde y_{\mathbf p}^2+\tilde y_{\mathbf p}^2\bigl(\tfrac12\lvert\tilde{\boldsymbol\delta}\rvert+\tfrac{\sqrt6}3h_5\lvert\boldsymbol\delta_\perp\rvert\bigr)+12m_{\mathbf p}^2\bigl(\tfrac43+\tfrac{\sqrt6}{3h_5}\bigr)\lvert\boldsymbol\delta_\perp\rvert$，再用 $\tilde y_{\mathbf p}^2+12m_{\mathbf p}^2=\alpha'$。∎

**引理 4（$\tilde y_{\mathbf p}$ 的界；手工推导，只用 (G2)、事实 3 与 J.5.22 的引理 5 (ii)、(E5)）。** $\nu\,\tilde y_{\mathbf p}\le c\,y_Z+\varepsilon\sqrt{\mathcal G}+c\,\breve u_\perp$，其中 $y_Z=\lVert\mathrm{pr}'Z_{\boldsymbol\beta}\rVert$。

*证明。* 由 (G2) 与 $Z=Z_{\boldsymbol\beta}+V_\perp$（J.5.22 引理 5 (ii)），$\nu X'=cZ_{\boldsymbol\beta}+cV_\perp+\varepsilon\operatorname{diag}Z$。$\mathrm{pr}'$ 是正交投影，不增大范数；$\lVert\operatorname{diag}Z\rVert=\sqrt{\mathcal G}$，$\lVert V_\perp\rVert\le\breve u_\perp$（(E5)）。再用三角不等式。∎

**引理 5（$\boldsymbol\delta$ 的界；手工推导，展开式另用符号计算核对）。** 

$$
\lvert\boldsymbol\delta\rvert\ \le\ 2\breve x_{\mathbf p}\sin^2\vartheta+\frac{2c\,\breve x\,\tau}{\nu}+c\,m_\perp\sin\vartheta,\qquad \lvert\tilde{\boldsymbol\delta}\rvert\ \le\ \frac{2c\,\breve x\,\tau}{\nu}+c\,m_\perp\sin\vartheta,\qquad \lvert\boldsymbol\delta_\perp\rvert\ \le\ \frac{2c\,\breve x\,\tau}{\nu}\cdot\frac{\lvert\mathbf r\rvert}{p}+c\,m_\perp\sin\vartheta .
$$

*证明。* 由 (G2)，$D\mathbf u=\lambda_1(D)\mathbf u$，$B\mathbf u=\boldsymbol\beta$ 与 $(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$：

$$
B'\mathbf u=\frac{c\,(A+\lambda_1(D))\boldsymbol\beta}{\nu}=\frac{c\,(A+\Pi_1)\boldsymbol\beta}{\nu}-\frac{c\,\tau\,\boldsymbol\beta}{\nu}=2\breve x_{\mathbf p}\,\mathbf e'-\frac{c\,\tau\,\boldsymbol\beta}{\nu}.
$$

由 J.5.22 引理 6 (iii) 的证明，$B'\mathbf u_\perp=c\,(AB_\perp+B_\perp D_\perp)\mathbf u_\perp/\nu$，$\lvert B'\mathbf u_\perp\rvert\le c\,m_\perp$。所以

$$
\boldsymbol\delta=\cos\vartheta\,B'\mathbf u+\sin\vartheta\,B'\mathbf u_\perp-2\breve x_{\mathbf p}\mathbf e'=(\cos\vartheta-1)\,2\breve x_{\mathbf p}\,\mathbf e'-\cos\vartheta\,\frac{c\,\tau\,\boldsymbol\beta}{\nu}+\sin\vartheta\,B'\mathbf u_\perp .
$$

$0\le\cos\vartheta\le1$，所以 $1-\cos\vartheta\le\sin^2\vartheta$，并且第二项的长度不超过 $c\tau\lvert\boldsymbol\beta\rvert/\nu=2c\breve x\tau/\nu$。这给出第一式。$\tilde{\boldsymbol\delta}$ 就是去掉第一项的 $\boldsymbol\delta$，这给出第二式。第一项平行于 $\mathbf e'$；$\boldsymbol\beta=2\breve x\,\mathbf e$，而 $\mathbf e$ 垂直于 $\mathbf e'$ 的分量长 $\lvert\mathbf r\rvert/p$（$\mathbf e'=(\varpi\mathbf e+\mathbf r)/p$，$\mathbf r\perp\mathbf e$）。这给出第三式。∎

由 (E4) 与 $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$，$m_\perp\le(\lambda_1(A)+\tau)\sqrt{\breve u_\perp}/\nu$。

**引理 6（下一拍主方向的偏角；手工推导，(iv) 的分解另用符号计算核对）。** 记 $\hat N=N/\nu$，$\hat N_\perp=\Pi_{\mathbf u}^\perp\hat N\,\Pi_{\mathbf u}^\perp$，$\hat n_j=\mathbf f_j^{\!\top}\hat N_\perp\mathbf f_j$。

- (i) $\sin^2\vartheta\le(\tau'_{\mathbf u}-\tfrac12\breve s')/(1-2\breve s')\le\tau'_{\mathbf u}/(1-2\breve s')$，中间的分子非负。
- (ii) $\tau'_{\mathbf u}=c\,\omega+\varepsilon\,\mathcal T$。
- (iii) $\omega\le(\tau^2+\breve u_\perp)/\nu$，$\lvert\mathbf n\rvert\le2\breve x\sqrt{\breve u_\perp}$，$0\le\omega\le1$。
- (iv) 

$$
\mathcal T\ \le\ \breve s_{\mathrm d}+\omega+\frac2\nu\Bigl\lvert\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle\Bigr\rvert,\qquad \Bigl\lvert\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle\Bigr\rvert\ \le\ (1-\omega)\sqrt{1-\textstyle\sum_jt_j^4}\;\lvert\mathbf n\rvert+\frac{2\lvert\mathbf n\rvert^2}\nu+\omega\,\lvert\mathbf n\rvert ,
$$

$$
(1-\omega)\sqrt{1-\textstyle\sum_jt_j^4}\ \le\ \frac{\sqrt2\,\lvert\mathbf n\rvert}{\nu}+\sqrt{\breve s_{\mathrm d}+2\omega} .
$$

*证明。* (i) 第二个不等号是 J.5.22 引理 6 (i)。照那里的证明，记 $\tau'=1-\lambda_1(D')$，有 $\sin^2\vartheta\,(\lambda_1(D')-\lambda_2(D'))\le\lambda_1(D')-\mathbf u^{\!\top}D'\mathbf u=\tau'_{\mathbf u}-\tau'$，并且 $\lambda_2(D')\le1-\lambda_1(D')=\tau'$，所以 $\sin^2\vartheta\le(\tau'_{\mathbf u}-\tau')/(1-2\tau')$。由 (E6)，$\tau'\le\breve s'$；又 $1-\breve s'=\lVert D'\rVert^2\ge(1-\tau')^2$，所以 $\breve s'\le2\tau'$。于是 $0\le\tau'_{\mathbf u}-\tau'\le\tau'_{\mathbf u}-\tfrac12\breve s'$，$1-2\tau'\ge1-2\breve s'>0$，即得第一个不等号。两个不等号都只用 $1-2\breve s'>0$。(ii) 是 J.5.22 引理 6 (ii) 证明的第一句：由 (G2)，$\tau'_{\mathbf u}=\operatorname{Tr}(\Pi_{\mathbf u}^\perp D')=c\,\operatorname{Tr}(\Pi_{\mathbf u}^\perp N)/\nu+\varepsilon\operatorname{Tr}(\Pi_{\mathbf u}^\perp\operatorname{diag}N)/\nu$，后者等于 $\sum_jn_j(1-t_j^2)$。(iii) 由 $\operatorname{Tr}D_\perp^2\le\tau^2$（J.5.22 事实 4 (a)），$\lvert B_\perp^{\!\top}\boldsymbol\beta\rvert\le\lVert B_\perp\rVert\,\lvert\boldsymbol\beta\rvert$，以及 $\omega=\operatorname{Tr}\hat N_\perp\le\operatorname{Tr}\hat N=1$。

(iv) 第一式就是 J.5.22 引理 6 (ii) 的证明，只是把交叉项留成 $\tfrac2\nu\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle$ 而不放大成 $2\lvert\mathbf n\rvert/\nu$。按 $\mathbf u$ 与 $\Pi_{\mathbf u}^\perp$ 分块，$\hat N=(1-\omega)\mathbf u\mathbf u^{\!\top}+(\mathbf u\mathbf n^{\!\top}+\mathbf n\mathbf u^{\!\top})/\nu+\hat N_\perp$，$\hat N_\perp\succeq0$，$\operatorname{Tr}\hat N_\perp=\omega$。于是

$$
n_j=(1-\omega)\,t_j^2+\frac{2t_j\langle\mathbf f_j,\mathbf n\rangle}{\nu}+\hat n_j,\qquad \hat n_j\ge0,\qquad \sum_j\hat n_j=\omega .
$$

第二式：代入 $n_j$。$\sum_jt_j\langle\mathbf f_j,\mathbf n\rangle=\langle\mathbf u,\mathbf n\rangle=0$，所以 $\sum_jt_j^3\langle\mathbf f_j,\mathbf n\rangle=-\sum_jt_j(1-t_j^2)\langle\mathbf f_j,\mathbf n\rangle$，由柯西不等式其绝对值不超过 $(\sum_jt_j^2(1-t_j^2)^2)^{1/2}\lvert\mathbf n\rvert\le(\sum_jt_j^2(1-t_j^2))^{1/2}\lvert\mathbf n\rvert=(1-\sum_jt_j^4)^{1/2}\lvert\mathbf n\rvert$（$\sum_jt_j^2=1$）；$\sum_jt_j^2\langle\mathbf f_j,\mathbf n\rangle^2\le\lvert\mathbf n\rvert^2$；$\lvert\sum_j\hat n_jt_j\langle\mathbf f_j,\mathbf n\rangle\rvert\le\omega\lvert\mathbf n\rvert$。

第三式：$\operatorname{diag}$ 在第二份的块上是矩阵空间里的正交投影，记 $\operatorname{diag}^\perp$ 为它的补。$\lVert\operatorname{diag}^\perp(\mathbf u\mathbf u^{\!\top})\rVert^2=1-\sum_jt_j^4$；$\lVert\hat N\rVert^2\le(\operatorname{Tr}\hat N)^2=1$，所以 $\lVert\operatorname{diag}^\perp\hat N\rVert^2=\lVert\hat N\rVert^2-\sum_jn_j^2\le\breve s_{\mathrm d}$。记 $\hat N_1=(1-\omega)\mathbf u\mathbf u^{\!\top}+\hat N_\perp$。$\langle\operatorname{diag}^\perp(\mathbf u\mathbf u^{\!\top}),\operatorname{diag}^\perp\hat N_\perp\rangle=\mathbf u^{\!\top}\hat N_\perp\mathbf u-\sum_jt_j^2\hat n_j\ge-\omega$，所以

$$
(1-\omega)^2\Bigl(1-\sum_jt_j^4\Bigr)\ \le\ \lVert\operatorname{diag}^\perp\hat N_1\rVert^2+2\omega,\qquad \lVert\operatorname{diag}^\perp\hat N_1\rVert\ \le\ \sqrt{\breve s_{\mathrm d}}+\frac{\lVert\mathbf u\mathbf n^{\!\top}+\mathbf n\mathbf u^{\!\top}\rVert}{\nu}=\sqrt{\breve s_{\mathrm d}}+\frac{\sqrt2\,\lvert\mathbf n\rvert}{\nu} .
$$

再用 $\sqrt{(\chi_1+\chi_2)^2+\chi_3}\le\sqrt{\chi_1^2+\chi_3}+\chi_2$（$\chi_1,\chi_2,\chi_3\ge0$）。∎

第一组常数用比第三式弱的 $(1-\omega)\sqrt{1-\sum_jt_j^4}\le4\lvert\mathbf n\rvert/\nu+\sqrt{\breve s_{\mathrm d}+2\omega}$（$\sqrt2\le4$），第二组常数用第三式本身。与 J.5.22 引理 6 (ii) 的界 $2\lvert\mathbf n\rvert/\nu$ 相比，(iv) 里 $\lvert\mathbf n\rvert$ 只以 $\lvert\mathbf n\rvert^2$ 或 $\lvert\mathbf n\rvert$ 乘一个小量的形式出现；$\lvert\mathbf n\rvert^2\le4\breve x^2\breve u_\perp$ 是 $\tau$ 的线性量，所以偏角的代价可以写成 $\breve s'$ 与 $\tau$ 的线性组合（引理 8、8′）。

## 窗口内的约束与一拍引理

本节固定 $c$，记 $\mathsf z_{\max}=4+L_Q(c)$，$w_{\max}=1+\tfrac14L_Q(c)$，$\breve u_{\max}=c^2\mathsf z_{\max}$，$\breve x_{\max}=\tfrac12\sqrt{\breve u_{\max}}$，并且

$$
\breve s_{\max}=\frac{L_Q(c)\,(1+\breve u_{\max})}{\mathsf z_{\max}-b_s/b},\qquad \alpha_{\max}=L_Q(c)\,(1+\breve u_{\max})+3\breve u_{\max},\qquad \breve s'_{\max}=\frac{\alpha_{\max}}{\mathsf z_{\max}},
$$

$\nu_{\min}=1-\breve s_{\max}$，$\nu_{\max}=1+\breve u_{\max}$，$\Lambda_A=w_{\max}+\tfrac{\sqrt3}2\sqrt{\alpha_{\max}}$，$\Lambda_Z=2w_{\max}\sqrt{\alpha_{\max}}+\tfrac{\sqrt3}2(\alpha_{\max}+\breve u_{\max})$，$\breve x_{\mathbf p,\max}=c\,\breve x_{\max}(\Lambda_A+1)/\nu_{\min}$。$b_s\le b$ 时 $\mathsf z_{\max}-b_s/b\ge3+L_Q(c)>0$。

$\breve s_{\max}$ 随 $c$ 递增：$L_Q$ 递增（事实 2），$L\mapsto L/(4+L-b_s/b)$ 的导数是 $(4-b_s/b)/(4+L-b_s/b)^2>0$，$1+c^2(4+L_Q(c))$ 也递增。$\breve s'_{\max}=L_Q(c)(1+\breve u_{\max})/\mathsf z_{\max}+3c^2$ 也随 $c$ 递增。第一组常数在每一段上用区间算术对整段的 $c$ 求这些量的界；第二组常数在每个盒子上对盒内的 $c$ 求（第 7 节）。

**引理 7（窗口内的约束；手工推导，只用事实 1、2、3，引理 1 与 J.5.22 的事实 3、4）。** 设 $\mathsf S$ 满足 (M1) 至 (M4)，$\mathsf S'$ 满足 (M1)；$0\le L\le L_Q(c)$，$0\le L'\le L_Q(c)$，并且再下一拍 $L''\le L_Q(c)$（它的八格任取）；$\breve s<\tfrac12$ 且 $bQ>-L-b_s\breve s$；$c^2\mathsf z_{\max}\le1$。则

- (W1) $0\le L\le L_Q(c)$，$w\le w_{\max}$；
- (W2) $\breve x^2\le c^2w$，$\breve x\le\breve x_{\max}$；
- (W3) $w+3m\ge4\breve x^2/c$，特别地 $w+3m\ge0$；
- (W4) $Q_{\boldsymbol\beta}\le L_Q(c)\,\nu_{\boldsymbol\beta}+(L_Q(c)+3)\,\nu_o-2L-\tfrac14L^2\le L_Q(c)\,\nu_{\boldsymbol\beta}-2L-\tfrac14L^2$；
- (W5) $\breve s\le\breve s_{\max}$，$\breve s'\le\breve s'_{\max}$，$\alpha\le\alpha_{\max}$，$\alpha'\le\alpha_{\max}$；
- (W6) $\breve u_\perp\le c^2\mathsf z\,\tau\le c^2\mathsf z_{\max}\tau\le\tau\le\breve s$，并且 $\breve u_\perp\le c\,\mathsf z\,\tau\le c\,\mathsf z_{\max}\tau$；
- (W7) $\nu_o\in[-\breve s_{\max},0]$，$\nu_{\min}\le\nu\le\nu_{\boldsymbol\beta}\le\min(1+4c^2w,\ \nu_{\max})$；
- (W8) $\lambda_1(A)\le\Lambda_A$，$\lVert Z_{\boldsymbol\beta}\rVert\le\Lambda_Z$，$p\le\lambda_1(A)+1\le\Lambda_A+1$，$\breve x_{\mathbf p}\le\breve x_{\mathbf p,\max}$；更细地，$\lambda_1(A)\le\Lambda_A^+$，$\lVert Z_{\boldsymbol\beta}\rVert\le\Lambda_Z^+$，其中 $\Lambda_A^+=w+\tfrac{\sqrt3}2\sqrt\alpha\le\Lambda_A$，$\Lambda_Z^+=2w\sqrt\alpha+\tfrac{\sqrt3}2(\alpha+4\breve x^2)\le\Lambda_Z$；
- (W9) 记 $\breve s^+=\min\bigl(\breve s_{\max},\ \bigl(L_Q(c)(1+4\breve x^2)-(2-1/b)L\bigr)/\bigl(\mathsf z_{\max}-b_s/b-L_Q(c)\,c^2\mathsf z\bigr)\bigr)$（分母不为正时 $\breve s^+=\breve s_{\max}$），$\breve u_\perp^+=\min(c^2\mathsf z\,\breve s^+,\ \breve s^++\nu_o)$；则 $\breve s\le\breve s^+$，$-\breve s^+\le\nu_o\le0$，$\breve u_\perp\le\breve u_\perp^+$；
- (W10) 记 $\breve u'^+=c^2\bigl(4\breve x^2p^2+(\Lambda_A^++\breve s^+)^2\,\breve u_\perp^+\bigr)/\nu^2$，$\alpha'^+=\min\bigl(\alpha_{\max},\ L_Q(c)(1+\breve u'^+)+3\breve u'^+\bigr)$，$\breve s'^+=\min\bigl(\breve s'_{\max},\ (L_Q(c)(1+\breve u'^+)+3\breve u'^+)/\mathsf z_{\max}\bigr)$；则 $\breve u'\le\breve u'^+$，$\alpha'\le\alpha'^+$，$\breve s'\le\breve s'^+$。

*证明。* (W1) 是假设，$w=1+\tfrac14L$。(W2)：$4\breve x^2\le\breve u\le c^2\mathsf z=4c^2w\le c^2\mathsf z_{\max}$（(M1)）。(W3)：由 (M3) 与 $BB^{\!\top}=\boldsymbol\beta\boldsymbol\beta^{\!\top}+B_\perp B_\perp^{\!\top}\succeq\boldsymbol\beta\boldsymbol\beta^{\!\top}$，$w+3m=\mathbf e^{\!\top}A\mathbf e\ge\lvert\boldsymbol\beta\rvert^2/c=4\breve x^2/c$。(W6)：(M4) 与 (M2) 取 $\mathbf g=\mathbf u$，$1-\mathbf u^{\!\top}D\mathbf u=\tau$；再用 $\mathsf z\le\mathsf z_{\max}$、$c^2\mathsf z_{\max}\le1$ 与 $\tau\le\breve s$。

(W5)：由 (G1) 与 $L'\le L_Q(c)$，$Q+4\breve s=L'\nu-2L-\tfrac14L^2\le L_Q(c)(1+\breve u-\breve s)-2L$，即 $Q+(4+L_Q(c))\breve s\le L_Q(c)(1+\breve u)-2L$。由 $bQ>-L-b_s\breve s$，$Q>-(L+b_s\breve s)/b$，所以 $(\mathsf z_{\max}-b_s/b)\breve s<L_Q(c)(1+\breve u)-(2-1/b)L\le L_Q(c)(1+\breve u_{\max})$，这里用了 $L/b\le2L$。$\alpha=Q+3\breve u\le L_Q(c)(1+\breve u)-4\breve s-2L+3\breve u\le\alpha_{\max}$。对 $\mathsf S'$ 同样用 (G1)：$Q'+(4+L_Q(c))\breve s'\le L_Q(c)(1+\breve u')-2L'$，而 $L'\ge0$，$Q'\ge-3\breve u'$，$\breve u'\le\breve u_{\max}$（(M1) 与 $L'\le L_Q(c)$），所以 $\mathsf z_{\max}\breve s'\le\alpha_{\max}$，同样 $\alpha'\le\alpha_{\max}$；更细地，$\alpha'+\mathsf z_{\max}\breve s'\le L_Q(c)(1+\breve u')+3\breve u'$。

(W7)：$\nu_o=\breve u_\perp-\breve s\in[-\breve s,0]$（(W6)）；$\nu_{\boldsymbol\beta}=1+4\breve x^2\le1+4c^2w$，$4\breve x^2\le\breve u_{\max}$。(W4)：由 (G1)，$Q\le L_Q(c)\nu-2L-\tfrac14L^2-4\breve s$；代入 $Q=Q_{\boldsymbol\beta}-3\breve u_\perp$、$\nu=\nu_{\boldsymbol\beta}+\nu_o$ 与 $\breve u_\perp=\nu_o+\breve s$，得 $Q_{\boldsymbol\beta}\le L_Q(c)\nu_{\boldsymbol\beta}+(L_Q(c)+3)\nu_o-2L-\tfrac14L^2-\breve s$，再用 $\breve s\ge0$ 与 $\nu_o\le0$。(W8)：由 (E1)，$\lambda_1(A)\le w+\lVert X\rVert_{\mathrm{op}}\le w+\tfrac{\sqrt3}2\sqrt\alpha=\Lambda_A^+\le\Lambda_A$；由 (E4)(E5)，$\lVert Z_{\boldsymbol\beta}\rVert\le2w\sqrt\alpha+\tfrac{\sqrt3}2\alpha+\tfrac{\sqrt3}2\lvert\boldsymbol\beta\rvert^2=\Lambda_Z^+\le\Lambda_Z$（$\lvert\boldsymbol\beta\rvert^2=4\breve x^2\le\breve u_{\max}$）；$p=\lvert(A+\Pi_1)\mathbf e\rvert\le\lambda_1(A)+1$（$A\succeq0$）；最后 $\nu\ge\nu_{\min}$。

(W9)：同 (W5) 的推导，但保留 $\breve u=4\breve x^2+\breve u_\perp\le4\breve x^2+c^2\mathsf z\,\breve s$（(W6)），得 $(\mathsf z_{\max}-b_s/b-L_Q(c)\,c^2\mathsf z)\,\breve s<L_Q(c)(1+4\breve x^2)-(2-1/b)L$；分母为正时两边除以它。$\nu_o\ge-\breve s\ge-\breve s^+$，$\nu_o\le0$ 见 (W7)；$\breve u_\perp=\nu_o+\breve s\le\nu_o+\breve s^+$，$\breve u_\perp\le c^2\mathsf z\,\tau\le c^2\mathsf z\,\breve s^+$。(W10)：由 (G2)，$\nu B'=c\,(AB+BD)$；$(AB+BD)\mathbf u=(A+\lambda_1(D)\Pi_1)\boldsymbol\beta$，$(AB+BD)\Pi_{\mathbf u}^\perp=AB_\perp+B_\perp D_\perp$，所以 $\nu^2\breve u'=c^2\bigl(\lvert(A+\lambda_1(D)\Pi_1)\boldsymbol\beta\rvert^2+\lVert AB_\perp+B_\perp D_\perp\rVert^2\bigr)$。$0\preceq A+\lambda_1(D)\Pi_1\preceq A+\Pi_1$，两者可交换，所以第一项不超过 $\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=4\breve x^2p^2$；由 (E4) 与 $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$，第二项不超过 $(\lambda_1(A)+\tau)^2\breve u_\perp$，再用 (W8)(W9) 与 $\tau\le\breve s^+$。最后把 $\breve u'\le\breve u'^+$ 代入 (W5) 证明里的 $\alpha'+\mathsf z_{\max}\breve s'\le L_Q(c)(1+\breve u')+3\breve u'$。∎

由 (W4) 与 $Q_{\boldsymbol\beta}=12(m^2-\breve x^2)+\tilde y^2$，$12m^2\le L_Q(c)\nu_{\boldsymbol\beta}+12\breve x^2$，$\tilde y^2\le L_Q(c)\nu_{\boldsymbol\beta}+12\breve x^2$。第 7 节的初始盒由这几条与 (W1)(W2)(W7) 给出。

**线性化的系数（第一组常数）。** 记

$$
\bar\omega=\frac{\breve s_{\max}+c\,\mathsf z_{\max}}{\nu_{\min}},\qquad \bar{\mathrm n}_2=4\breve x_{\max}^2\,c\,\mathsf z_{\max},\qquad \bar{\mathrm n}_1=2\breve x_{\max}\sqrt{c\,\mathsf z_{\max}\breve s_{\max}},
$$

$$
\mathrm U_s=\frac{\varepsilon\,\bigl(1+\frac1{\nu_{\min}h_3}\bigr)}{1-c^2},\qquad \mathrm U_\tau=c\,\bar\omega+\varepsilon\Bigl[\bar\omega\Bigl(1+\frac2{\nu_{\min}h_3}+\frac{2\bar{\mathrm n}_1}{\nu_{\min}}\Bigr)+\bar{\mathrm n}_2\Bigl(\frac{12}{\nu_{\min}^2}+\frac{h_3}{\nu_{\min}}\Bigr)\Bigr],
$$

$\mathrm T_s=\mathrm U_s/(1-2\breve s'_{\max})$，$\mathrm T_\tau=\mathrm U_\tau/(1-2\breve s'_{\max})$，

$$
\mathrm M_s=\frac{c\,(\Lambda_A+\breve s_{\max})\,h_4\mathrm T_s}{2\nu_{\min}},\qquad \mathrm M_\tau=\frac{c\,(\Lambda_A+\breve s_{\max})\bigl(c\,\mathsf z_{\max}/h_4+h_4\mathrm T_\tau\bigr)}{2\nu_{\min}},
$$

$\mathrm H_s=2\breve x_{\mathbf p,\max}\mathrm T_s+\mathrm M_s$，$\mathrm H_\tau=2\breve x_{\mathbf p,\max}\mathrm T_\tau+2c\,\breve x_{\max}/\nu_{\min}+\mathrm M_\tau$，$\mathrm J_s=\mathrm M_s$，$\mathrm J_\tau=2c\,\breve x_{\max}/\nu_{\min}+\mathrm M_\tau$，以及

$$
\mathrm W^{(1)}_{s,\tau}=kc^2\nu_{\max}\alpha_{\max}\,\frac{1+h_1}2\,\mathrm H_{s,\tau},\qquad \mathrm W^{(2)}_{s,\tau}=kc^2\nu_{\max}\alpha_{\max}\Bigl(1+\frac1{h_1}\Bigr)\frac43\,\mathrm J_{s,\tau},
$$

$$
\mathrm W_V=k\,(1+h_1)\Bigl(1+\frac1{h_2}\Bigr)c^5\,\breve x_{\max}(\Lambda_A+1)\,\frac{c\,\mathsf z_{\max}\breve s_{\max}\cdot c\,\mathsf z_{\max}}{\nu_{\min}^2} .
$$

记 $\bar C_Q=1-g\nu_{\min}b+bc^2(2w_{\max}+2\breve x_{\max})^2/\nu_{\min}$，$\underline F_Q=(2-2\breve x_{\max})^2-\breve x_{\max}^2$，$\underline F_\perp=3\underline F_Q-2\Lambda_Z-3(\Lambda_A+\breve s_{\max})^2$，$\bar C_\perp=3(1-g\nu_{\min}b)+bc^2\bigl(2\Lambda_Z+3(\Lambda_A+\breve s_{\max})^2\bigr)/\nu_{\min}$，对 $i=1,2$：

$$
\mathrm{BS}^{(i)}_+=4-b_sg\nu_{\max}-c\,\mathsf z_{\max}\max(\bar C_\perp,0)-\mathrm W^{(i)}_\tau-\mathrm W_V,\qquad \mathrm{BN}^{(i)}=b_s\nu_{\min}-\mathrm W^{(i)}_s,
$$

$$
\mathrm{BS}^{(i)}_-=4-b_sg\nu_{\max}-\frac{b_s\bar C_Q}{b}-\frac{bc^2\max(-\underline F_\perp,0)\,c\,\mathsf z_{\max}}{\nu_{\min}}-\mathrm W^{(i)}_\tau-\mathrm W_V .
$$

**逐盒的系数（第二组常数）。** 第二组常数不把系数放大到窗口里的最大值：$\nu$、$\mathsf z=4w$、$\breve x$、$p$、$\lvert\mathbf r\rvert$、$\alpha=12m^2+\tilde y^2$ 用这一点自己的值，$\tau$ 换成 $\breve s^+$，$\lambda_1(A)$、$\lVert Z_{\boldsymbol\beta}\rVert$ 换成 $\Lambda_A^+$、$\Lambda_Z^+$，$\breve u_\perp$、$\alpha'$、$\breve s'$ 换成 $\breve u_\perp^+$、$\alpha'^+$、$\breve s'^+$（(W8) 至 (W10)），$c\,\mathsf z$ 换成 $c^2\mathsf z$（(M4)）。记

$$
\bar\omega^+=\frac{\breve s^++c^2\mathsf z}{\nu},\qquad \bar{\mathrm n}_2^+=4\breve x^2\,c^2\mathsf z,\qquad \bar{\mathrm n}_1^+=2\breve x\sqrt{\breve u_\perp^+},
$$

$$
\mathrm U_s^+=\frac{\varepsilon\,\bigl(1+\frac1{\nu h_3}\bigr)}{1-c^2},\qquad \mathrm U_\tau^+=c\,\bar\omega^++\varepsilon\Bigl[\bar\omega^+\Bigl(1+\frac2{\nu h_3}+\frac{2\bar{\mathrm n}_1^+}{\nu}\Bigr)+\bar{\mathrm n}_2^+\Bigl(\frac{4+2\sqrt2}{\nu^2}+\frac{h_3}{\nu}\Bigr)\Bigr],
$$

$\mathrm T_s^+=(\mathrm U_s^+-\tfrac12)/(1-2\breve s'^+)$，$\mathrm T_\tau^+=\mathrm U_\tau^+/(1-2\breve s'^+)$，

$$
\mathrm M_s^+=\frac{c\,(\Lambda_A^++\breve s^+)\,h_4\mathrm T_s^+}{2\nu},\qquad \mathrm M_\tau^+=\frac{c\,(\Lambda_A^++\breve s^+)\bigl(c^2\mathsf z/h_4+h_4\mathrm T_\tau^+\bigr)}{2\nu},
$$

$$
\begin{aligned}
\mathrm W^{(1)+}_s={}&kc^2\nu\,\alpha'^+\Bigl(\frac12+\frac{\sqrt6}3h_5\Bigr)\mathrm M_s^+,\qquad \mathrm W^{(2)+}_s=kc^2\nu\,\alpha'^+\Bigl(\frac43+\frac{\sqrt6}{3h_5}\Bigr)\mathrm M_s^+,\\
\mathrm W^{(1)+}_\tau={}&kc^2\nu\,\alpha'^+\Bigl[\frac12\Bigl(\frac{2c\,\breve x}{\nu}+\mathrm M_\tau^+\Bigr)+\frac{\sqrt6}3h_5\Bigl(\frac{2c\,\breve x}{\nu}\cdot\frac{\lvert\mathbf r\rvert}{p}+\mathrm M_\tau^+\Bigr)\Bigr],\\
\mathrm W^{(2)+}_\tau={}&kc^2\nu\,\alpha'^+\Bigl(\frac43+\frac{\sqrt6}{3h_5}\Bigr)\Bigl(\frac{2c\,\breve x}{\nu}\cdot\frac{\lvert\mathbf r\rvert}{p}+\mathrm M_\tau^+\Bigr),
\end{aligned}
$$

$$
\mathrm W_V^+=k\Bigl(1+\frac1{h_2}\Bigr)c^5\,\breve x\,p\,\frac{\breve u_\perp^+\cdot c^2\mathsf z}{\nu^2},\qquad \mathrm G_\tau=\frac{12bc^2\breve x^2\bigl(2(w+3m)+2-\breve s^+\bigr)}{\nu} .
$$

记 $C_\perp^+=3(1-g\nu b)+bc^2\bigl(2\Lambda_Z^++3(\Lambda_A^++\breve s^+)^2\bigr)/\nu$，$F_\perp^-=3F_Q-2\Lambda_Z^+-3(\Lambda_A^++\breve s^+)^2$；由 (W8)(W9) 与 $\tau\le\breve s^+$，它们是 $C_\perp$ 的上界与 $F_\perp$ 的下界。对 $i=1,2$：

$$
\mathrm{CS}^{(i)}_+=4-b_sg\nu-\max\bigl(\max(C_\perp^+,0)\,c^2\mathsf z-\mathrm G_\tau+\mathrm W^{(i)+}_\tau+\mathrm W_V^+,\ 0\bigr),\qquad \mathrm{CN}^{(i)}=b_s\nu-\mathrm W^{(i)+}_s,
$$

$$
\mathrm{CS}^{(i)}_-=4-b_sg\nu-\frac{b_s\max(C_Q,0)}{b}-\max\Bigl(\frac{bc^2\max(-F_\perp^-,0)\,c^2\mathsf z}{\nu}-\mathrm G_\tau+\mathrm W^{(i)+}_\tau+\mathrm W_V^+,\ 0\Bigr).
$$

这些量都是第 7 节七个盒子变量的函数。$\mathrm U_s^+\ge\varepsilon/(1-c^2)=1/(1+c)\ge\tfrac{125}{163}>\tfrac12$（$c\le\tfrac{38}{125}$），所以 $1-2\breve s'^+>0$ 时 $\mathrm T_s^+$、$\mathrm M_s^+$、$\mathrm W^{(i)+}_s$ 都不小于零。

**$E_{\boldsymbol\beta}$ 的两种情形。** 按 $Q_{\boldsymbol\beta}$ 的符号定义

$$
E_{\boldsymbol\beta}=L\bigl(2-g\nu+\tfrac14L\bigr)+C_Q\,Q_{\boldsymbol\beta}+\frac{bc^2P_m}{\nu}+\mathcal R\qquad(Q_{\boldsymbol\beta}\ge0),
$$

$$
E_{\boldsymbol\beta}=L\,\mathrm{BL}_-+\frac{bc^2P_m}{\nu}+\mathcal R+\frac{C_Q}{b}\,kc^2\,\breve x\,\tilde y^2\qquad(Q_{\boldsymbol\beta}<0).
$$

它们就是 J.5.23 第 5 节的 $E_-$（在第 6 节两种情形下的用法）对 $\mathsf S_{\boldsymbol\beta}$ 的写法，$\nu$ 与 $a_Y$ 按本页取。

**引理 8（一拍的下界，第一组常数；手工推导，只用 (D)、事实 3、引理 2 至 7 与 J.5.23 引理 4 的第 2、3 步）。** 设引理 7 的假设成立，$\mathcal U(\mathsf S)>0$，$w-m\ge0$，$\mathrm{den}>0$，$\breve s'_{\max}<\tfrac12$，$\breve x_{\max}\le1$；$Q_{\boldsymbol\beta}<0$ 时另设 $C_Q\ge0$。则存在 $i\in\{1,2\}$，使得 $Q_{\boldsymbol\beta}\ge0$ 时 $E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_+\breve s+\mathrm{BN}^{(i)}\breve s'$，$Q_{\boldsymbol\beta}<0$ 时 $E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_-\breve s+\mathrm{BN}^{(i)}\breve s'$。

*证明。* 由 (W3) 与 $L\ge0$，第 4、5 节的前提成立；$\breve s\le\breve s_{\max}<\tfrac12$，$\breve s'\le\breve s'_{\max}<\tfrac12$（(W5)）。分五步。

1. *储能项。* 由引理 3、4 与 $(\chi_1+\chi_2)^2\le(1+h_2)\chi_1^2+(1+\tfrac1{h_2})\chi_2^2$，

$$
kc^2\nu\,\breve x'\tilde y'^2\ \le\ \frac{a_Y\bigl(c\,y_Z+\varepsilon\sqrt{\mathcal G}\bigr)^2}{\nu^2}+\frac{k(1+h_1)(1+\frac1{h_2})\,c^5\,\breve x\,p\,\breve u_\perp^2}{\nu^2}+kc^2\nu\,\alpha'\max\Bigl\{(1+h_1)\frac{\lvert\boldsymbol\delta\rvert}2,\ \Bigl(1+\frac1{h_1}\Bigr)\frac43\lvert\boldsymbol\delta_\perp\rvert\Bigr\},
$$

   因为 $kc^2\nu(1+h_1)\breve x_{\mathbf p}=k(1+h_1)c^3\breve x\,p$。第二项：由 (W6)，$\breve u_\perp^2\le(c\,\mathsf z_{\max}\breve s_{\max})(c\,\mathsf z_{\max})\tau$，再用 (W2)(W7)(W8)，它不超过 $\mathrm W_V\tau$。

2. *对 $\sqrt{\mathcal G}$ 取最小。* 同 J.5.23 引理 4 第 2 步：$\mathrm{den}>0$ 时 $b(1-c^2)\mathcal G/\nu-a_Y(cy_Z+\varepsilon\sqrt{\mathcal G})^2/\nu^2\ge-a_Ya_{\mathcal G}c^2y_Z^2/(\mathrm{den}\,\nu^2)$。由事实 3，$0\le y_Z\le y_+$，所以它不小于 $-\mathrm{Cre}$。
3. *偏角。* 由引理 6 (iv) 与第三式的弱形式，$\mathcal T\le\breve s_{\mathrm d}(1+\tfrac1{\nu h_3})+\omega(1+\tfrac2{\nu h_3}+\tfrac{2\lvert\mathbf n\rvert}\nu)+\lvert\mathbf n\rvert^2(\tfrac{12}{\nu^2}+\tfrac{h_3}\nu)$，这里交叉项 $\tfrac2\nu\lvert\mathbf n\rvert\sqrt{\breve s_{\mathrm d}+2\omega}$ 用了 $\le\tfrac{\breve s_{\mathrm d}+2\omega}{\nu h_3}+\tfrac{h_3\lvert\mathbf n\rvert^2}{\nu}$，而 $\tfrac{12}{\nu^2}=\tfrac2\nu(\tfrac4\nu+\tfrac2\nu)$。由 (G4) 与 $\breve s(\mathsf S^2)\ge0$，$\breve s_{\mathrm d}\le\breve s'/(1-c^2)$；由引理 6 (iii)、(W5)(W6)(W7)，$\omega\le\bar\omega\tau$，$\lvert\mathbf n\rvert^2\le\bar{\mathrm n}_2\tau$，$\lvert\mathbf n\rvert\le\bar{\mathrm n}_1$。代入引理 6 (ii)(i)，$\tau'_{\mathbf u}\le\mathrm U_s\breve s'+\mathrm U_\tau\tau$，$\sin^2\vartheta\le\mathrm T_s\breve s'+\mathrm T_\tau\tau$。
4. *$\boldsymbol\delta$。* 由算术—几何平均，$c\,m_\perp\sin\vartheta\le\tfrac{c(\lambda_1(A)+\tau)}{2\nu}\bigl(\breve u_\perp/h_4+h_4\sin^2\vartheta\bigr)\le\mathrm M_s\breve s'+\mathrm M_\tau\tau$。代入引理 5，用 $\lvert\mathbf r\rvert/p\le1$ 与 (W2)(W7)(W8)，$\lvert\boldsymbol\delta\rvert\le\mathrm H_s\breve s'+\mathrm H_\tau\tau$，$\lvert\boldsymbol\delta_\perp\rvert\le\mathrm J_s\breve s'+\mathrm J_\tau\tau$。取 $i$ 使 $\max\{\cdots\}$ 由第 $i$ 项取到，再用 $\nu\le\nu_{\max}$、$\alpha'\le\alpha_{\max}$：第 1 步的最后一项不超过 $\mathrm W^{(i)}_s\breve s'+\mathrm W^{(i)}_\tau\tau$。
5. *合起来。* 把第 1 至 4 步与“$Q$ 部分的两种写法”代入 (D)，丢掉其中 $\tau$ 那一项（非负）；$\mathrm{Cre}$ 与 $g\nu kc^2\breve x\tilde y^2$ 正好与 $\mathcal R$ 里的那两项对消。$\tau\le\breve s$，$\mathrm W^{(i)}_\tau,\mathrm W_V\ge0$。$(4-b_sg\nu)\breve s\ge(4-b_sg\nu_{\max})\breve s$，$b_s\nu\breve s'\ge b_s\nu_{\min}\breve s'$。
   - $Q_{\boldsymbol\beta}\ge0$：用第一种写法。由 (W6)(W7)(W8)，$C_\perp\le\bar C_\perp$，$-C_\perp\breve u_\perp\ge-\max(\bar C_\perp,0)\,c\,\mathsf z_{\max}\breve s$。
   - $Q_{\boldsymbol\beta}<0$：于是 $\lvert m\rvert<\breve x\le\breve x_{\max}\le1$，$Q=Q_{\boldsymbol\beta}-3\breve u_\perp<0$。用第二种写法。$2w+2m\ge2-2\breve x\ge0$，所以 $F_Q\ge(2-2\breve x)^2-\breve x^2\ge\underline F_Q$（$x\mapsto(2-2x)^2-x^2$ 在 $[0,1]$ 上递减），$F_\perp\ge\underline F_\perp$，$\tfrac{bc^2F_\perp}\nu\breve u_\perp\ge-\tfrac{bc^2\max(-\underline F_\perp,0)c\,\mathsf z_{\max}}{\nu_{\min}}\breve s$。由 $\mathcal U>0$，$b(-Q)<L+b_s\breve s-kc^2\breve x\tilde y^2$；由 $C_Q\ge0$，$C_QQ\ge-\tfrac{C_Q}bL-\tfrac{b_sC_Q}{b}\breve s+\tfrac{C_Q}bkc^2\breve x\tilde y^2$。$L$ 的系数成为 $2-g\nu+\tfrac14L-C_Q/b=1+w-1/b-c^2F_Q/\nu=\mathrm{BL}_-$；$C_Q\le\bar C_Q$（$F_Q\le(2w+2\lvert m\rvert)^2\le(2w_{\max}+2\breve x_{\max})^2$，$\nu\ge\nu_{\min}$），所以 $-\tfrac{b_sC_Q}{b}\breve s\ge-\tfrac{b_s\bar C_Q}{b}\breve s$。∎

**引理 8′（一拍的下界，第二组常数；手工推导，只用 (D)、事实 3、引理 2 至 7、引理 3′ 与 J.5.23 引理 4 的第 2、3 步）。** 设引理 7 的假设成立，$\mathcal U(\mathsf S)>0$，$w-m\ge0$，$\mathrm{den}>0$（这里 $h_{12}=1+h_2$），$1-2\breve s'^+>0$；$Q_{\boldsymbol\beta}<0$ 时另设 $C_Q\ge0$。则存在 $i\in\{1,2\}$，使得 $Q_{\boldsymbol\beta}\ge0$ 时 $E\ge E_{\boldsymbol\beta}+\mathrm{CS}^{(i)}_+\breve s+\mathrm{CN}^{(i)}\breve s'$，$Q_{\boldsymbol\beta}<0$ 时 $E\ge E_{\boldsymbol\beta}+\mathrm{CS}^{(i)}_-\breve s+\mathrm{CN}^{(i)}\breve s'$。

*证明。* 由 (W3) 与 $L\ge0$，第 4、5 节的前提成立；$\breve s\le\breve s^+$，$\breve s'\le\breve s'^+<\tfrac12$（(W9)(W10)）。照引理 8 的五步，改动如下。

1. *储能项。* 由引理 3′、4 与 $(\chi_1+\chi_2)^2\le(1+h_2)\chi_1^2+(1+\tfrac1{h_2})\chi_2^2$，

$$
kc^2\nu\,\breve x'\tilde y'^2\ \le\ \frac{a_Y\bigl(c\,y_Z+\varepsilon\sqrt{\mathcal G}\bigr)^2}{\nu^2}+\frac{k(1+\frac1{h_2})\,c^5\,\breve x\,p\,\breve u_\perp^2}{\nu^2}+kc^2\nu\,\alpha'\max\Bigl\{\frac{\lvert\tilde{\boldsymbol\delta}\rvert}2+\frac{\sqrt6}3h_5\lvert\boldsymbol\delta_\perp\rvert,\ \Bigl(\frac43+\frac{\sqrt6}{3h_5}\Bigr)\lvert\boldsymbol\delta_\perp\rvert\Bigr\},
$$

   因为 $kc^2\nu\,\breve x_{\mathbf p}=kc^3\breve x\,p$。第二项：由 (W6)(W9)，$\breve u_\perp^2\le\breve u_\perp^+\cdot c^2\mathsf z\,\tau$，它不超过 $\mathrm W_V^+\tau$。

2. *对 $\sqrt{\mathcal G}$ 取最小。* 同引理 8 第 2 步。
3. *偏角。* 用引理 6 (iv) 的第三式本身：交叉项照引理 8 第 3 步处理，其余两项合起来是 $\tfrac2\nu(\tfrac{\sqrt2}\nu+\tfrac2\nu)\lvert\mathbf n\rvert^2=\tfrac{4+2\sqrt2}{\nu^2}\lvert\mathbf n\rvert^2$。由引理 6 (iii)、(W6)(W9) 与 $\tau\le\breve s^+$，$\omega\le(\tau^2+\breve u_\perp)/\nu\le\bar\omega^+\tau$，$\lvert\mathbf n\rvert^2\le4\breve x^2\breve u_\perp\le\bar{\mathrm n}_2^+\tau$，$\lvert\mathbf n\rvert\le\bar{\mathrm n}_1^+$。代入引理 6 (ii)，$\tau'_{\mathbf u}\le\mathrm U_s^+\breve s'+\mathrm U_\tau^+\tau$；再用引理 6 (i) 的第一个不等号（分子非负，$1-2\breve s'\ge1-2\breve s'^+>0$），$\sin^2\vartheta\le\mathrm T_s^+\breve s'+\mathrm T_\tau^+\tau$。
4. *$\boldsymbol\delta$。* 由算术—几何平均，$c\,m_\perp\sin\vartheta\le\tfrac{c(\Lambda_A^++\breve s^+)}{2\nu}\bigl(\breve u_\perp/h_4+h_4\sin^2\vartheta\bigr)\le\mathrm M_s^+\breve s'+\mathrm M_\tau^+\tau$。代入引理 5，$\lvert\tilde{\boldsymbol\delta}\rvert\le\mathrm M_s^+\breve s'+(\tfrac{2c\breve x}\nu+\mathrm M_\tau^+)\tau$，$\lvert\boldsymbol\delta_\perp\rvert\le\mathrm M_s^+\breve s'+(\tfrac{2c\breve x}\nu\cdot\tfrac{\lvert\mathbf r\rvert}p+\mathrm M_\tau^+)\tau$。取 $i$ 使引理 3′ 的 $\max\{\cdots\}$ 由第 $i$ 项取到，再用 $\alpha'\le\alpha'^+$（$\mathrm M_s^+,\mathrm M_\tau^+\ge0$）：第 1 步的最后一项不超过 $\mathrm W^{(i)+}_s\breve s'+\mathrm W^{(i)+}_\tau\tau$。
5. *合起来。* 同引理 8 第 5 步，但保留 $\tau$ 那一项：由 $\tau\le\breve s^+$，它不小于 $\mathrm G_\tau\tau$；$4-b_sg\nu$ 与 $b_s\nu$ 不再放大。$\breve s'$ 的系数是 $\mathrm{CN}^{(i)}$。$Q_{\boldsymbol\beta}\ge0$ 时用第一种写法，$-C_\perp\breve u_\perp\ge-\max(C_\perp^+,0)\,c^2\mathsf z\,\tau$；$Q_{\boldsymbol\beta}<0$ 时用第二种写法，$\tfrac{bc^2F_\perp}\nu\breve u_\perp\ge-\tfrac{bc^2\max(-F_\perp^-,0)\,c^2\mathsf z}{\nu}\tau$，并照引理 8 用 $\mathcal U>0$ 与 $C_Q\ge0$ 换掉 $C_QQ$，得 $L\,\mathrm{BL}_-$ 与 $-\tfrac{b_sC_Q}b\breve s$。于是 $\tau$ 的总系数不小于 $-\max(\cdots,0)$，其中 $\cdots$ 是 $\mathrm{CS}^{(i)}_\pm$ 里的那个式子；由 $0\le\tau\le\breve s$，这些项不小于 $-\max(\cdots,0)\,\breve s$，与 $(4-b_sg\nu)\breve s$ 合起来就是 $\mathrm{CS}^{(i)}_\pm\breve s$。∎

**分情形。** 同 J.5.23 第 6 节，设 $\breve x>0$，$\tilde y>0$：区域 1 是 $\lvert m\rvert\le\breve x$、$\tilde y\le\ell\breve x$，它包含 $Q_{\boldsymbol\beta}<0$ 的全部点；区域 2 是 $\tilde y\ge\ell\breve x$，记 $\xi=\breve x/\tilde y\le1/\ell$；区域 3 是 $\lvert m\rvert>\breve x$、$\tilde y<\ell\breve x$。区域 2、3 里 $Q_{\boldsymbol\beta}\ge0$。$\varphi$ 照 J.5.23：$Q_{\boldsymbol\beta}<0$ 时 $\varphi=kc^2/b$，$Q_{\boldsymbol\beta}\ge0$ 时 $\varphi=\min\bigl(kc^2/b,\ Q_{\boldsymbol\beta}/(\breve x\tilde y^2)\bigr)$。各区域的要求是：

- 区域 1：$\mathcal R/(\breve x\tilde y^2)+C_Q\varphi+L\max\bigl(\min(\mathrm{BL}_-,\,2-g\nu+\tfrac14L),0\bigr)/(\breve x\tilde y^2)\ge0$，$C_Q\ge0$，$\mathrm{BL}_-\ge0$；
- 区域 2：$C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$；
- 区域 3：$C_Q+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$；

三个区域里还都要求 $2(w-m)\ge0$ 与 $\mathrm{den}>0$。区域 1 的第三项是本页新加的：$L\ge0$，而 $Q_{\boldsymbol\beta}<0$ 时 $L$ 的系数是 $\mathrm{BL}_-\ge0$，$Q_{\boldsymbol\beta}\ge0$ 时是 $2-g\nu+\tfrac14L\ge0$（由 (S2)，见下面），两者都不小于 $\max(\min(\mathrm{BL}_-,2-g\nu+\tfrac14L),0)$。

由 (S2)，$2-g\nu+\tfrac14L\ge0$ 在 (W1)(W7) 上成立：$\nu\le1+4c^2w$，$w=1+\tfrac14L$，所以 $2-g\nu+\tfrac14L\ge1-g+w(1-4gc^2)$；$1-4gc^2>0$ 时它对 $w$ 递增，$w=1$ 时是 $2-g(1+4c^2)>0$。

第二组常数下另加耦合：$\nu_o=\breve u_\perp-\breve s\ge-\breve s$，所以 $\breve s\ge-\nu_o\ge0$。记 $\mathrm{CS}_{\min}$ 为 $\min_i\mathrm{CS}^{(i)}_+$（$Q_{\boldsymbol\beta}\ge0$）或 $\min_i\mathrm{CS}^{(i)}_-$（$Q_{\boldsymbol\beta}<0$）。各区域的第一条要求换成：左边加上 $(-\nu_o)\,\mathrm{CS}_{\min}/(\breve x\tilde y^2)$（区域 1）或 $(-\nu_o)\,\mathrm{CS}_{\min}/\tilde y^2$（区域 2、3）后不小于零；此外要求 $\mathrm{CS}^{(1)}_\pm,\mathrm{CS}^{(2)}_\pm\ge0$（按 $Q_{\boldsymbol\beta}$ 的符号取）、$\mathrm{CN}^{(1)},\mathrm{CN}^{(2)}\ge0$ 与 $1-2\breve s'^+>0$。

**引理 9（一拍引理；手工推导，以第 7 节的证书与附加条件为前提）。** 设 $c$ 在第 7 节表中的某一段里，那一段的证书与附加条件成立（第一组常数：盒子证书、标量证书与 (S1) 至 (S5)；第二组常数：盒子证书与 (S1)(S2)(S3)(S4′)(S5)）。若 $L\ge0$ 且 $\mathcal U(\mathsf S)>0$，则 $L'>0$。若 $\mathsf S$ 还满足引理 7 的假设，则 $\breve s'<\tfrac12$，并且 $\mathcal U(\mathsf S')\ge g\,\mathcal U(\mathsf S)$。

*证明。* $L'>0$：由 (G1)，$\nu L'=2L+\tfrac14L^2+Q+4\breve s$。$Q\ge0$ 时 $\nu L'\ge2L+Q+4\breve s\ge0$，等号要求 $L=Q=\breve s=0$，这时 $\mathcal U=-kc^2\breve x\tilde y^2\le0$，与 $\mathcal U>0$ 矛盾。$Q<0$ 时由 $\mathcal U>0$，$Q>-(L+b_s\breve s)/b$，由 (S1) 的 $b\ge\tfrac12$ 与 $b_s\le b$，$\nu L'>2L-L/b+\tfrac14L^2+(4-b_s/b)\breve s\ge0$。这一条只用 $L\ge0$ 与 $\mathcal U>0$（以及 (S1) 的 $b\ge\tfrac12$、$b_s\le b$），不用证书。$\breve s'\le\breve s'_{\max}<\tfrac12$ 由 (W5) 与第 7 节对 $\breve s'_{\max}$ 的核对。

$\mathcal U'\ge g\,\mathcal U$：先设 $\breve x>0$，$\tilde y>0$。点落在某个区域里，盒子证书在那里给出该区域的全部要求，其中有 $w-m\ge0$、$\mathrm{den}>0$，以及 $Q_{\boldsymbol\beta}<0$ 时的 $C_Q\ge0$；第一组常数下，标量证书的表给出 $\breve s'_{\max}<\tfrac12$、$\breve x_{\max}\le1$ 与 $\mathrm{BS}^{(i)}_\pm,\mathrm{BN}^{(i)}>0$，所以引理 8 可用，$E\ge E_{\boldsymbol\beta}$。第二组常数下，盒子证书还给出 $1-2\breve s'^+>0$ 与 $\mathrm{CS}^{(i)}_\pm,\mathrm{CN}^{(i)}\ge0$，所以引理 8′ 可用；由 $\breve s\ge-\nu_o\ge0$ 与 $\breve s'\ge0$，$E\ge E_{\boldsymbol\beta}+\mathrm{CS}_{\min}\breve s\ge E_{\boldsymbol\beta}+(-\nu_o)\,\mathrm{CS}_{\min}$，下面四条里的 $E_{\boldsymbol\beta}$ 换成 $E_{\boldsymbol\beta}+(-\nu_o)\,\mathrm{CS}_{\min}$，方括号里相应加上耦合项，论证不变。$P_m\ge0$（J.5.23 引理 4 后的说明：$w-1\ge0$，$3w+1+6m\ge w+1$）。

- 区域 1，$Q_{\boldsymbol\beta}<0$：$E_{\boldsymbol\beta}\ge L\,\mathrm{BL}_-+\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Qkc^2/b\bigr]$，与区域 1 的要求相比只差非负的 $L\bigl(\mathrm{BL}_--\max(\min(\cdot),0)\bigr)$，所以 $E_{\boldsymbol\beta}\ge0$。
- 区域 1，$Q_{\boldsymbol\beta}\ge0$：$C_QQ_{\boldsymbol\beta}\ge C_Q\breve x\tilde y^2\varphi$，$L(2-g\nu+\tfrac14L)\ge L\max(\min(\cdot),0)$，所以 $E_{\boldsymbol\beta}\ge0$。
- 区域 2：$Q_{\boldsymbol\beta}=\tilde y^2(1-12\xi^2+12m^2/\tilde y^2)$，由 (S2) 与 $P_m\ge0$，$E_{\boldsymbol\beta}\ge\tilde y^2\bigl[C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\bigr]\ge0$。
- 区域 3：$Q_{\boldsymbol\beta}\ge\tilde y^2$，$E_{\boldsymbol\beta}\ge\tilde y^2\bigl[C_Q+\mathcal R/\tilde y^2\bigr]\ge0$。

再看退化的点。$\tilde y=0$ 时 $\mathbf r=0$，$R_\perp=0$，$y_+=0$，$\mathrm{Cre}=0$，$\mathcal R=0$；若 $\breve x>0$，点在区域 1 或区域 3 的盒子里（盒子里 $\tilde y/\breve x$ 的范围含 $0$），证书给出 $C_Q\ge0$、$w-m\ge0$、$\mathrm{den}>0$，区域 1 里还有 $\mathrm{BL}_-\ge0$；于是 $E_{\boldsymbol\beta}$ 是 $L(2-g\nu+\tfrac14L)+C_QQ_{\boldsymbol\beta}+bc^2P_m/\nu\ge0$（$Q_{\boldsymbol\beta}\ge0$）或 $L\,\mathrm{BL}_-+bc^2P_m/\nu\ge0$（$Q_{\boldsymbol\beta}<0$）。$\breve x=0$ 时 $a_Y=0$，$\breve x_{\mathbf p}=0$，$\mathrm{Cre}=0$，$Q_{\boldsymbol\beta}=12m^2+\tilde y^2\ge0$，$E_{\boldsymbol\beta}=L(2-g\nu+\tfrac14L)+C_QQ_{\boldsymbol\beta}+\mathcal R$；$\tilde y>0$ 时点在区域 2 的盒子里（$\xi=0$），证书给出区域 2 的要求；$\tilde y=0$ 时点在区域 2 的盒子里（$\hat y=0$），证书给出 $C_Q\ge0$、$w-m\ge0$、$\mathrm{den}>0$，而 $\mathcal R=0$。两种情形都有 $E_{\boldsymbol\beta}\ge0$。第二组常数下，$\tilde y=0$ 的点不用耦合项（归一化的因子为零）：上面只用到证书给出的 $C_Q\ge0$、$w-m\ge0$、$\mathrm{den}>0$ 与区域 1 的 $\mathrm{BL}_-\ge0$；$\breve x=0<\tilde y$ 的点在区域 2 的盒子里，耦合项照常。

最后，第一组常数下 $E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_\pm\breve s+\mathrm{BN}^{(i)}\breve s'\ge0$；第二组常数下 $E\ge E_{\boldsymbol\beta}+(-\nu_o)\,\mathrm{CS}_{\min}\ge0$，在 $\tilde y=0$ 的点上 $E\ge E_{\boldsymbol\beta}\ge0$。即 $\mathcal U'\ge g\,\mathcal U$。∎

引理 9 对满足引理 7 假设的一般的态成立；纯初态只在起点用到（第 8 节）。

## 证书

**参数。** 第一组常数：保留率分成三段 $[0,\tfrac1{10}]$、$[\tfrac1{10},\tfrac3{20}]$、$[\tfrac3{20},\tfrac15]$，三段用同一组常数（另有 $b_s=\tfrac12$，不用 $h_5$）：

| $b$ | $k$ | $g$ | $\ell$ | $h_1$ | $h_2$ | $h_3$ | $h_4$ | $h_{12}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\tfrac{11}{16}$ | $20$ | $\tfrac{33}{32}$ | $4$ | $1$ | $\tfrac18$ | $8$ | $\tfrac3{10}$ | $\tfrac94$ |

$b,k,g,\ell,h_{12}$ 是二进有理数，盒子证书里可以精确表示；$h_3,h_4$ 只出现在标量证书里，那里用精确有理数。

第二组常数：保留率分成两段 A $=[\tfrac15,\tfrac{303}{1000}]$、B $=[\tfrac{303}{1000},\tfrac{38}{125}]$，两段用同一组常数（不用 $h_1$；分段只为缩短每次运行）：

| $b$ | $k$ | $g$ | $\ell$ | $b_s$ | $h_2$ | $h_3$ | $h_4$ | $h_5$ | $h_{12}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\tfrac{11}{16}$ | $19$ | $\tfrac{33}{32}$ | $4$ | $\tfrac5{16}$ | $\tfrac18$ | $4$ | $\tfrac14$ | $\tfrac{25}{16}$ | $\tfrac98$ |

这些常数都是二进有理数，盒子证书里可以精确表示；$\sqrt2$ 与 $\tfrac{\sqrt6}3$ 取向外的包含区间。

**要验证的不等式（盒子证书）。** 第一组常数：对每一段与每个区域，在区域内满足 (W1) 至 (W4) 与 (W7) 的每一点上验证第 6 节“分情形”里该区域的全部要求。这些量都按第 4 节与 J.5.23 第 5 节的式子写成七个变量的函数：前六个与 J.5.23 第 7 节相同，第七个是 $\nu_o$；$\nu_{\boldsymbol\beta}=1+4\breve x^2$，$\nu=\nu_{\boldsymbol\beta}+\nu_o$（用于 $g\nu$、$C_Q$、$\mathrm{BL}_-$、$a_{\mathcal G}$、$\mathrm{den}$、$\mathrm{Cre}$ 与 $bc^2(\cdot)/\nu$），$a_Y=h_{12}kc^3\breve xp$，$\varpi=w+1+3m$，$p^2=\varpi^2+\tfrac12\tilde y^2(1-\theta_\perp^2)$，$\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$，$\lVert R_\perp\rVert=\theta_\perp\tilde y$。区域 1 的式子除以 $c^2$，区域 2、3 的式子除以 $\tilde y^2$，同 J.5.23。

第二组常数：对每一段与每个区域，在区域内满足 (W1) 至 (W4)、(W7) 与 (W9) 的每一点上验证第 6 节“分情形”里该区域加上耦合项以后的全部要求，其中区域 1 按盒内 $Q_{\boldsymbol\beta}/\breve x^2=12(\varsigma^2-1)+\psi^2$ 的符号取一种或两种情形。七个变量、$\nu$、$a_Y$、$p$、$\lvert\mathbf r\rvert$ 同上；第 6 节的窗口量 $L_Q(c),\breve s_{\max},\alpha_{\max},\breve s'_{\max}$ 在每个盒子上对盒内 $c$ 的区间直接求值，不用单调性；逐盒的系数按第 6 节的式子算。耦合项：先把 $(-\nu_o)\,\mathrm{CS}_{\min}$ 除以归一化的因子（区域 1 是 $c^2\breve x\tilde y^2$，区域 2、3 是 $\tilde y^2$），用 $\nu_o$ 区间上端的相反数、$\mathrm{CS}_{\min}$ 的下界与因子的上界算出一个向下舍入的数，再加到第一条要求的下端上；只在 $\mathrm{CS}_{\min}$ 的下界不小于零、$\nu_o$ 的上端小于零、因子的上端是正的有限数时加，否则不加，这只会更保守。

**变量与初始盒。** 记 $\bar c$ 为段的右端，初始盒的 $w_{\max}$ 取 $1+\tfrac14L_Q(\bar c)$。

- 区域 1：$c$、$w-1$、$\hat x=\breve x/c$、$\varsigma=m/\breve x$、$\psi=\tilde y/\breve x$、$\theta_\perp$、$\nu_o$；初始盒是 $c$ 的段、$w-1\in[0,\tfrac14L_Q(\bar c)]$、$\hat x\in[0,\sqrt{w_{\max}}]$、$\varsigma\in[-1,1]$、$\psi\in[0,\ell]$、$\theta_\perp\in[0,1]$、$\nu_o\in[-\breve s_{\max},0]$。
- 区域 2：$c$、$w-1$、$\hat y=\tilde y/c$、$\xi$、$\hat m=m/c$、$\theta_\perp$、$\nu_o$；$\hat y\in[0,\hat y_{\max}]$，$\xi\in[0,1/\ell]$，$\hat m\in[-\hat m_{\max},\hat m_{\max}]$，计算中令 $\hat x=\xi\hat y$ 与 $\hat x\le\sqrt w$ 取交。
- 区域 3：$c$、$w-1$、$\hat x$、$\hat m$、$\psi$、$\theta_\perp$、$\nu_o$，范围同上。

$\hat y_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})+12w_{\max}$，$\hat m_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})/12+w_{\max}$，来历同 J.5.23 第 7 节：用事实 2、(W1)(W2)、(W4) 后的两条界与 (W7) 的 $\nu_{\boldsymbol\beta}\le1+4\bar c^2w_{\max}$，再除以 $c^2$。$\nu_o$ 的下端：由 (W7)，对段内每个 $c$，$\nu_o\ge-\breve s_{\max}(c)$；$\breve s_{\max}$ 随 $c$ 递增（第 6 节），所以取段右端的值或任一更大的上界都覆盖整段。第一组的第一份实现取标量证书在整段上算出的有理上界（下表），第二份实现取 $\breve s_{\max}(\bar c)$ 的向外包含区间。第二组常数用同样的变量与区域，$\nu_o$ 的初始范围也是 $[-\breve s_{\max},0]$（(W7)）。

**丢弃与通过。** 第一组常数：一个盒子上，若下列某个量的区间上端小于零，这个盒子里没有容许的点，丢弃它：(W1) 的 $L_Q(c)-L$；(W2) 的 $w-\hat x^2$；(W3) 的 $w+3m-4\breve x^2/c$；(W4) 的 $L_Q(c)\,\nu_{\boldsymbol\beta}-2L-\tfrac14L^2-Q_{\boldsymbol\beta}$；区域 2 里还有 $\sqrt w-\hat x$，区域 3 里还有 $\hat m^2-\hat x^2$。第一份实现在区域 2、3 里另用 $Q_{\boldsymbol\beta}$ 与 $L_Q(c)\nu_{\boldsymbol\beta}-2L-\tfrac14L^2$（两者在这两个区域里都非负）。只用这些由 (W1) 至 (W4) 与区域的定义推出的约束。若全部要求的区间下端都不小于零、$\mathrm{den}$ 的下端大于零，这个盒子通过。否则把盒子沿一个变量二分，两半分别再做；二分方向怎样选只影响盒子的个数，不影响结论。证书成立是指：从初始盒出发，每个盒子最后都通过或被丢弃。$L_Q(c)$ 在区间里按 $r_Q=\bigl(48-30c^2+\sqrt{(48-30c^2)^2+36c^2(12-21c^2)}\bigr)/\bigl(2(12-21c^2)\bigr)$ 计算。第二份实现在三个区域里另外核对了 $2-g\nu+\tfrac14L\ge0$。

第二组常数：丢弃的判据是 (W1) 的 $L_Q(c)-L$；(W2) 的 $w-\hat x^2$；(W3) 的 $w+3m-4\breve x^2/c$；(W4) 第一种形式的 $L_Q(c)\,\nu_{\boldsymbol\beta}+(L_Q(c)+3)\,\nu_o-2L-\tfrac14L^2-Q_{\boldsymbol\beta}$；(W9) 的 $\nu_o+\breve s^+$；区域 2 里还有 $\sqrt w-\hat x$，区域 3 里还有 $\hat m^2-\hat x^2$。通过要求：加上耦合项以后的第一条要求、$C_Q$、$2(w-m)$、$2-g\nu+\tfrac14L$、区域 1 的 $\mathrm{BL}_-$、适用的 $\mathrm{CS}^{(1)}_\pm,\mathrm{CS}^{(2)}_\pm$ 与 $\mathrm{CN}^{(1)},\mathrm{CN}^{(2)}$ 的下端都不小于零，$\mathrm{den}$ 与 $1-2\breve s'^+$ 的下端大于零。其余同上；二分深度的上限是 $60$，两份实现都没有用到。

**区间算术。** 每份实现都把每个量算成包含它的真值的区间。

- 第一组的第一份：端点是双精度浮点数，即二进有理数。每次加、减、乘、除、开方之后，下端向 $-\infty$、上端向 $+\infty$ 各移到相邻的浮点数。按 IEEE 754，这五种运算的结果是正确舍入的（误差不超过半个最小单位），所以移过之后的区间包含真值；这依赖所用数值库的开方也是正确舍入的。常数 $b,k,g,\ell,h_{12}$ 可以精确表示；段的端点向外取整，$\tfrac23$ 等不能精确表示的常数取向外的包含区间。开方只用于真值已知非负的量，下端为负时截到零；上端为负时结果是非数，盒子判为不通过。乘法里出现非数的积（零乘无穷）时，结果取 $(-\infty,+\infty)$；除以含零的区间得到 $(-\infty,+\infty)$。任何要求的下端是非数时，盒子判为不通过。二分深度的上限是 $60$，没有用到。
- 第一组第一份的精确重验：同一组式子另用整数定点的区间算术重算，端点是整数除以 $2^{72}$ 的精确有理数，每步向外取整；开方的下端用整数平方根向下取整，上端向上取整；除以含零的区间时报错，算作不通过。它把第一份的每个叶子的端点按精确有理数读入，核对了：全部叶子都在初始盒内，叶子体积之和精确等于初始盒的体积（二分得到的叶子内部互不相交，所以它们覆盖初始盒）；初始盒覆盖第 6 节的变量范围（精确重算的上界）；每个通过的叶子在精确重算下仍通过，每个丢弃的叶子在精确重算下确有一个约束的上端小于零。三段、三个区域全部成立。所以第一份的结论不依赖 IEEE 舍入与开方的假设；这一遍与第一份共用同一份式子的代码。
- 第一组的第二份：用与本页相同的式子另行写成，不用第一份的代码；它是同一组式子的另一份程序，不是这些式子的另一次推导。整个程序在硬件的向上舍入方式下运行，下端用 $-((-a)\circ b)$ 计算；开方先取硬件的结果，再向两侧各取相邻的浮点数，这在任何舍入方式下都给出包含区间；乘除中出现非数时、除以含零的区间时，结果取 $(-\infty,+\infty)$；编译时要求遵守运行时的舍入方式，并且不把乘法与加法合并成一步。二分深度的上限是运行时给定的参数，运行中没有达到（实际最大深度 $45$）。
- 第二组的两份：都在硬件的向上舍入方式下运行，舍入、开方、非数与除以含零区间的处理、编译要求同第一组的第二份；任何要求的下端是非数时，盒子判为不通过；另有一个小测试确认定向舍入确实生效。两份都以第一组第二份的代码为底稿，区间运算的原语、$L_Q(c)$ 与 $E_{\boldsymbol\beta}$ 的方括号逐字沿用；后一份的窗口量、逐盒系数、耦合与初始盒按本页的式子另写。第二组没有做精确有理数的逐叶重算。

**初始盒的严格性。** 第一组的第一份实现里，$w-1$ 的上端是区间算术算出的 $L_Q(\bar c)$ 的上端除以 $4$ 再乘 $1+10^{-12}$；$\hat x$ 的上端取 $1+\tfrac12(w_{\max}-1)\ge\sqrt{w_{\max}}$；$\hat y_{\max},\hat m_{\max}$ 用普通浮点数算出（式中 $w_{\max}$ 换成更大的 $\hat x$ 上端的平方），$225/(48-138\bar c^2)$ 乘 $1+10^{-12}$，$\hat y_{\max},\hat m_{\max}$ 再乘 $1+10^{-9}$；这几步浮点运算的相对误差是 $10^{-16}$ 的量级，远小于余量。精确重验另行核对了初始盒覆盖这些范围。第二份实现用向外舍入的区间算术独立推出初始盒，第一份的盒子在每个坐标上都包含它。在 $[\tfrac3{20},\tfrac15]$ 段：

| 上端 | 第一份 | 第二份 |
| --- | --- | --- |
| $w-1$ | $0.0503066590419898$ | $0.0503066590419390$ |
| $\hat x$ | $1.02516$ | $1.02485$ |
| $\hat y$ | $4.33573$ | $4.33479$ |
| $\hat m$ | $1.25162$ | $1.25135$ |
| $-\nu_o$ | $0.06949$ | $0.06766$ |

第二组常数下，两份实现都用向外舍入的区间算术推出初始盒（$\nu_o$ 的上端是 $0$）。第一份在整段 $c$ 上直接求 $L_Q(c)$、$\breve s_{\max}$ 与 $\hat y_{\max}^2=\bigl(L_Q(c)(1+4c^2w_{\max})+12c^2w_{\max}\bigr)/c^2$、$\hat m_{\max}^2=\hat y_{\max}^2/12$ 的区间；第二份照第一组的公式，用事实 2 的上界与 $\breve s_{\max}(\bar c)$。两者各自覆盖 (W1)(W2)(W7)(W9) 与 (W4) 后的两条界给出的范围。上端（向上取到五位小数）：

| 上端 | A 段第一份 | A 段第二份 | B 段第一份 | B 段第二份 |
| --- | --- | --- | --- | --- |
| $w-1$ | $0.16651$ | $0.12761$ | $0.12907$ | $0.12861$ |
| $\hat x$ | $1.08005$ | $1.06189$ | $1.06258$ | $1.06236$ |
| $\hat y$ | $7.47744$ | $4.74730$ | $4.64848$ | $4.75291$ |
| $\hat m$ | $2.15855$ | $1.37043$ | $1.34190$ | $1.37205$ |
| $-\nu_o$ | $0.26376$ | $0.17796$ | $0.18050$ | $0.17958$ |

**盒子的个数（只描述一次运行，不是证明的一部分）。** 下表前三行是第一组第一份实现的一次运行，后两行是第二组第一份实现的一次运行，全部通过，没有不通过的盒子；盒数含选二分方向时试算的子盒，括号里是通过的叶子数与丢弃的叶子数。换一种二分策略，盒数会不同：第一组的第二份实现在最后一段三个区域合计计算了 $490017$ 个盒子，第二组的第二份实现在 B 段三个区域合计计算了 $111224611$ 个盒子，最大深度 $47$。叶子上的最小下界不是余量，例如第二组第一份实现在 B 段区域 3 的约为 $4\times10^{-9}$。

| $c$ 的段 | 区域 1 的盒数 | 区域 2 | 区域 3 | 最大深度 |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $385$（$38$，$1$） | $1$（$1$，$0$） | $1$（$1$，$0$） | $12$ |
| $[\tfrac1{10},\tfrac3{20}]$ | $7207$（$776$，$0$） | $197$（$19$，$3$） | $17$（$2$，$0$） | $21$ |
| $[\tfrac3{20},\tfrac15]$ | $622229$（$63765$，$5$） | $3395$（$310$，$58$） | $551$（$50$，$9$） | $47$ |
| $[\tfrac15,\tfrac{303}{1000}]$ | $10072389$（$573082$，$405549$） | $542963$（$32238$，$22384$） | $18480379$（$792759$，$1027319$） | $47$ |
| $[\tfrac{303}{1000},\tfrac{38}{125}]$ | $23698543$（$1510871$，$809343$） | $662013$（$41148$，$23446$） | $84223651$（$4545493$，$3566276$） | $47$ |

**标量证书（第一组常数）。** 用端点为精确有理数的区间算术（端点是整数除以 $2^{72}$，每步向外取整，开方的两端用整数平方根向外取整），$c$ 取整段，$L_Q$ 取两端值的包络（事实 2 的单调性），按第 6 节的式子算出 $\mathrm{BS}^{(i)}_\pm$、$\mathrm{BN}^{(i)}$ 的下界与窗口量的界。同一程序还核对：$\breve s_{\max}<\tfrac12$，$\breve s'_{\max}<\tfrac12$，$\mathsf z_{\max}-1/(2b)>0$，$\breve x_{\max}\le1$，$\nu_{\min}>0$。各段的结果（上界向上取、下界向下取）如下。

| $c$ 的段 | $L_Q\le$ | $\breve s_{\max}\le$ | $\breve s'_{\max}\le$ | $\tfrac1{1-2\breve s'_{\max}}\le$ | $\nu_{\min}\ge$ | $\min_i\mathrm{BS}^{(i)}_+\ge$ | $\min_i\mathrm{BS}^{(i)}_-\ge$ | $\min_i\mathrm{BN}^{(i)}\ge$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $0.04769$ | $0.01517$ | $0.04277$ | $1.0936$ | $0.9848$ | $3.0620$ | $3.2059$ | $0.4893$ |
| $[\tfrac1{10},\tfrac3{20}]$ | $0.10968$ | $0.03609$ | $0.09814$ | $1.2442$ | $0.9639$ | $2.5324$ | $2.9074$ | $0.4416$ |
| $[\tfrac3{20},\tfrac15]$ | $0.20123$ | $0.06949$ | $0.17987$ | $1.5619$ | $0.9305$ | $0.2398$ | $0.8998$ | $0.1333$ |

$\breve s_{\max}$ 一列就是第一份盒子证书里 $\nu_o$ 的下端（取负号）。它是整段上的包络，比段右端的真值大：$c=\tfrac15$ 时 $\breve s_{\max}(\tfrac15)\approx0.06766$。

**附加条件（精确有理数）。** 第一组常数在每一段上核对：

- (S1) $b\ge\tfrac12$，$b_s\le b$，$g>1$，$\ell^2\ge12$，$12-21c^2>0$，$48-138c^2>0$。两个多项式条件在段的右端最紧：$\bar c=\tfrac15$ 时是 $11.16$ 与 $42.48$。
- (S2) $2-g(1+4c^2)>0$ 与 $1-4gc^2>0$。两式随 $c$ 递减，只需看 $\bar c$；三段的值依次是 $0.9275$、$0.8759375$、$0.80375$ 与 $0.95875$、$0.9071875$、$0.835$。
- (S3) $b(1-c^2)>kc^3(1-c)^2\sqrt{4+L_Q(c)}/2$。左边随 $c$ 递减；$c^3(1-c)^2$ 在 $c<\tfrac35$ 时递增，$L_Q$ 递增，所以只需在 $\bar c$ 验证。用事实 2 的上界代替 $L_Q(\bar c)$、开方取有理上界，左边减右边依次不小于 $0.6643$、$0.6225$、$0.5549$。
- (S4) $c\,(4+L_Q(c))\le1$。左边递增，在 $\bar c$ 用事实 2 的上界：$1-\bar c(4+225\bar c^2/(48-138\bar c^2))$ 依次不小于 $0.5951$、$0.3830$、$0.1576$。
- (S5) $h_1,h_2,h_3,h_4>0$，$h_{12}$ 是二进有理数。

(S4) 推出引理 7 的假设 $c^2\mathsf z_{\max}\le1$；(S3) 只在起点用到。

第二组常数在两段上核对 (S1)(S2)(S3)(S5)（(S5) 里加上 $h_5>0$），并把 (S4) 换成 (S4′) $c^2\,(4+L_Q(c))\le1$，它就是引理 7 的假设；另核对 $\breve s_{\max}<\tfrac12$、$\breve s'_{\max}<\tfrac12$ 与 $\mathsf z_{\max}-b_s/b>0$。这些量随 $c$ 单调（(S1)(S2)(S3) 同上，(S4′) 的左边与第 6 节的 $\breve s_{\max},\breve s'_{\max}$ 递增），只需在段的右端核对；$L_Q$ 取有理上界。结果（上界向上取、下界向下取）：

| 段 | $L_Q\le$ | $\breve s_{\max}\le$ | $\breve s'_{\max}\le$ | $\mathsf z_{\max}-b_s/b\ge$ | (S1) 的两个多项式 | (S2) 的两式 | (S3) 左减右 $\ge$ | $1-\bar c^2(4+L_Q)\ge$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | $0.51042$ | $0.177958$ | $0.435451$ | $4.05586$ | $10.072011$，$35.330358$ | $0.590037875$，$0.621287875$ | $0.35171$ | $0.58590$ |
| B | $0.51443$ | $0.179573$ | $0.438740$ | $4.05987$ | $10.059264$，$35.246592$ | $0.587534$，$0.618784$ | $0.34926$ | $0.58279$ |

**第二组常数的变异检验。** 下表左栏是盒子证书能否完成（第二组的第二份实现），右栏是在可行点上把证书的下界式子当作函数求最小值（只是数值，`NUM`）。两栏不同：证书不能完成可能只是这一分辨率下的结果。左栏的数是实现报告的第一个失败盒子上该条要求的区间下端，别的失败盒子上可能更负。第二组的第一份实现对同类变异（$k=18$、$k=20$、$b_s=\tfrac14$、$[\tfrac{38}{125},\tfrac{31}{100}]$ 一段、去掉耦合项）也都不能完成。

| 改动 | 证书 | 可行点上的下界（`NUM`） |
| --- | --- | --- |
| B 段区域 1，$k=18$ | 不能完成，方括号约 $-9.1\times10^{-4}$；深度放到 $90$ 仍不能完成 | 在 $Q_{\boldsymbol\beta}$ 刚大于零的点上为负，低到约 $-0.33$（$k=19$ 时这些点上的最小值约为 $+0.445$） |
| B 段区域 3，$k=20$ | 不能完成，$\mathrm{CS}^{(1)}_+$ 约 $-2.5\times10^{-4}$ | 报告的盒子里没有找到可行点；另一处可行点上约为 $-0.035$ |
| A 段区域 3，$b_s=\tfrac14$ | 不能完成，$\mathrm{CN}^{(2)}$ 约 $-1.3\times10^{-5}$ | 没有核实 |
| $[\tfrac{38}{125},\tfrac{31}{100}]$ 一段，区域 3 | 不能完成，$\mathrm{CS}^{(1)}_+$ 约 $-0.155$ | $c=0.31$ 时约为 $-0.67$ |
| A、B 两段区域 1 去掉耦合项 | 不能完成，约 $-0.0281$、$-0.0287$ | — |

## 定理的证明

设 $0<c\le\tfrac{38}{125}$，$\mathsf z_0>4$（$\gamma_2>0$），八格是任意一列按份分开的八格。常数取第 7 节的表：$0<c\le\tfrac15$ 用第一组，一拍引理 9 经由引理 8 与标量证书；$\tfrac15\le c\le\tfrac{38}{125}$ 用第二组，引理 9 经由引理 8′、耦合与 (S4′)；两组都用引理 1 至 7。$c$ 落在两段的公共端点时任取一段。反设第一份不胜出。$\tfrac{38}{125}<\sqrt{4/7}$，由事实 2，对每个 $n\ge0$ 有 $\mathsf z_n\le r_Q(c)$，即 $L_n\le L_Q(c)$。由引理 1，每个 $\mathsf S_n$ 满足 (M1) 至 (M4)。记 $\mathcal U_n=\mathcal U(\mathsf S_n)$。

**起点 $n=0$。** $L_0=\mathsf z_0-4>0$。在本页按 J.5.22 第 7 节的定义取 $\mathbf a_0=\Pi_1v/\sqrt{\gamma_2}$，$\mathbf d_0=\Pi_2v/\sqrt{\gamma_2}$，于是 $\lvert\mathbf d_0\rvert=1$，$\lvert\mathbf a_0\rvert^2=\mathsf z_0$，$\mathsf S_0$ 的三块是 $A=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top})$，$B=c\,\mathbf a_0\mathbf d_0^{\!\top}$，$D=c\,\mathbf d_0\mathbf d_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf d_0\mathbf d_0^{\!\top})$。记 $\Delta_0=\operatorname{diag}\bigl((\mathbf a_0\mathbf a_0^{\!\top})_0\bigr)$。

- J.5.21 事实 2 取 $\rho=\rho_0/\gamma_2$：$Q(\rho)=\lVert(\mathbf a_0\mathbf a_0^{\!\top})_0\rVert^2-3\mathsf z_0=\tfrac34\mathsf z_0L_0$，所以 $Q_0=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2\ge0$；$\breve s_0\ge0$。特别地 $bQ_0>-L_0-b_s\breve s_0$。由引理 7 (W5) 的推导（它只用 (G1)、(M1)、$0\le L_0\le L_Q(c)$、$L_1\le L_Q(c)$ 与这一条），$\breve s_0\le\breve s_{\max}<\tfrac12$，所以 $\mathbf u_0$ 定到差一个符号。
- 对第二份里任一单位向量 $\mathbf u$，$B\mathbf u=c\,\mathbf a_0\langle\mathbf d_0,\mathbf u\rangle$，所以 $\breve x_0\le\tfrac c2\sqrt{\mathsf z_0}\le\tfrac c2\sqrt{4+L_Q(c)}$；$B\mathbf u\ne0$ 时 $\mathbf e=\pm\mathbf a_0/\lvert\mathbf a_0\rvert$，$X_0=\tfrac14c\,\mathsf z_0T_{\mathbf e}+\varepsilon\Delta_0$，$\tilde X_0$ 是 $\varepsilon\Delta_0$ 去掉 $T_{\mathbf e}$ 方向的投影，$\tilde y_0\le\varepsilon\lVert\Delta_0\rVert$；$B\mathbf u=0$ 时 $\breve x_0=0$。

所以，用第二份里任一单位向量定坐标，

$$
\mathcal U_0\ \ge\ L_0+\lVert\Delta_0\rVert^2\Bigl[b(1-c^2)-kc^3\varepsilon^2\,\tfrac12\sqrt{4+L_Q(c)}\Bigr]\ \ge\ L_0>0,
$$

方括号由 (S3) 为正。取 $\mathbf u=\mathbf u_0$ 即得 $\mathcal U_0>0$。

**归纳。** 设 $L_n\ge0$，$\breve s_n<\tfrac12$，$\mathcal U_n>0$。由引理 9 的第一句（只用 $L_n\ge0$ 与 $\mathcal U_n>0$），$L_{n+1}>0$。于是引理 7 的假设成立：(M1) 至 (M4) 来自引理 1，$0\le L_n,L_{n+1}\le L_Q(c)$ 与 $L_{n+2}\le L_Q(c)$ 来自反设，$bQ_n>-L_n-b_s\breve s_n$ 来自 $\mathcal U_n>0$，$c^2\mathsf z_{\max}\le1$ 来自 (S4)（第一组）或 (S4′)（第二组）。由引理 9，$\breve s_{n+1}<\tfrac12$，$\mathcal U_{n+1}\ge g\,\mathcal U_n>0$。所以对每个 $n\ge0$，$\mathcal U_n\ge g^n\mathcal U_0$。

**矛盾。** $kc^2\breve x_n\tilde y_n^2\ge0$，$Q_n\le\alpha_n$，由 (W1)(W5)，

$$
\mathcal U_n\ \le\ L_n+bQ_n+b_s\breve s_n\ \le\ L_Q(c)+b\,\alpha_{\max}+b_s\breve s_{\max},
$$

$\mathcal U_n$ 有界；而 $g>1$，$\mathcal U_n\ge g^n\mathcal U_0\to\infty$，矛盾。所以某一拍 $\mathsf z_n>r_Q(c)$，由 J.5 结论 8 第 3 条，第一份胜出。∎

$g=\tfrac{33}{32}$ 很接近 $1$，这个论证给出的出窗口所需拍数的上界很差，本页不把它写成定量的结论。在证据 (c) 所试的可达轨道上，窗口内的比值 $\mathcal U'/\mathcal U$ 都不小于约 $1.92$（`NUM`）。

## 尚未证明的部分

- 完整模型里更大的 $c$。对手每一拍任取两份各自的基时，纯态的门槛恰为 $\tfrac15$ 现在在 $0<c\le\tfrac{38}{125}$（本页；其中 $0<c\le\tfrac1{10}$ 另有 J.5.22 的手工推导）与 $0<1-c\le\tfrac1{40}$（J.5.20 定理 P⁺）上证明了；$\tfrac{38}{125}<c<\tfrac{39}{40}$ 上仍没有证明（J.5.16 第 9 节）。
- 约化模型。第二份只占一格时，J.5.23 把门槛证明到 $0<c\le\tfrac{21}{50}$（$c>\tfrac7{20}$ 的部分取两条势函数的较小者）；那里没有 $B_\perp$、$\tau$ 与主方向的偏转，本页第 5 节与引理 8、8′ 的代价都不出现。
- 本方法为什么停在 $\tfrac{38}{125}$。证书做到 $\tfrac{38}{125}$；按逐点的数值估计，第二组常数的界约为 $0.3051$（`NUM`）：区域 3 里 $\mathrm{CS}^{(1)}_+$ 在可行点上的最小值，$c=0.304$ 时约为 $0.137$，$c=0.305$ 时约为 $0.014$，$c=0.31$ 时约为 $-0.67$，按线性插值在 $0.3051$ 附近变号。再往外，两条要求朝相反方向拉 $k$（`NUM`）：$k=18$ 时区域 1 的要求在 $Q_{\boldsymbol\beta}$ 刚大于零的点上为负（第 7 节）；偏角的储能代价 $\mathrm W^{(i)+}_\tau$ 与 $k$ 成正比，$k=20$ 时 $\mathrm{CS}^{(1)}_+$ 在可行点上为负（第 7 节）。$18$ 与 $19$、$19$ 与 $20$ 之间的 $k$ 没有试过。要越过这里，需要降低偏角的储能代价本身，或让 $k$ 随态变化而不是常数；两条都没有做。
- 第一组常数为什么只用到 $\tfrac15$。以下是在 $[\tfrac15,\tfrac{21}{100}]$ 上用第一组常数的计算，只是数值观察（`NUM`）。保持其余常数不变：$k=14$ 时标量系数的最小下界只有 $5\times10^{-5}$，$k=16$ 时 $\min_i\mathrm{BS}^{(i)}_+$ 的下界约为 $-0.28$（这两个数是精确有理端点的区间算术算出的下界）；另一方面，$k=14$、$16$ 时区域 1 的盒子不等式在某些点上的值为负，细分不能消除。两方面在 $c\approx0.2$ 相遇。卡住的是 $\breve s$ 的系数 $\mathrm{BS}^{(i)}_+$：$B_\perp$ 的代价 $c\,\mathsf z_{\max}\bar C_\perp$ 与偏角的储能代价 $\mathrm W^{(i)}_\tau$ 都用窗口里的最大值 $\alpha_{\max},\breve x_{\max},1/(1-2\breve s'_{\max})$ 整体估计，后者随 $k$ 线性增长。第二组常数把 $\breve s,\breve s'$ 的系数放进盒子逐盒计算，并改用 (M4)、引理 3′ 与耦合（第 6 节）。
- 证书对 $\nu_o$ 的下端敏感。把第一组第三段 $\nu_o$ 的范围取成更宽的 $[-0.0871,0]$ 时，区域 1 在 $c\approx0.2$ 附近有值为负的盒子（`NUM`）。本页用的下端 $-0.06949$ 低于 $-\breve s_{\max}(\tfrac15)\approx-0.06766$，覆盖了 (W7) 允许的全部 $\nu_o$，证书成立；但这一方向的余量不大。第二组常数下，去掉耦合项后两段的区域 1 都不能完成（第 7 节）。
