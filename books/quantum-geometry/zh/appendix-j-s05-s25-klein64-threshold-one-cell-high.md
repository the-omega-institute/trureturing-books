# J.5.25 第二份只占一格时保留率在 $\tfrac{23}{40}$ 到 $\tfrac{39}{40}$ 之间的纯态门槛 {#sec-klein64-threshold-one-cell-high}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 9 节的猜想是：纯态的 $\gamma_2<\tfrac15$ 时第一份胜出。对手每一拍任取按份分开的八格时，它在 $0<c\le\tfrac38$（[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth)，计算机辅助的证明）与 $0<1-c\le\tfrac1{40}$（[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one) 定理 P⁺）上已经证明。[J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 看一个更窄的对手：纯初态在第二份的分量落在一格 $\mathbf f_5$ 上，对手每一拍取的第二份的基都含 $\mathbf f_5$，于是对手实际上只选第一份的基；在这个约化模型里，J.5.23 证明了 $0<c\le\tfrac9{20}$ 上纯态的门槛恰为 $\tfrac15$（计算机辅助的证明）。本页在同一个约化模型里处理保留率较大的一段：$\tfrac{23}{40}\le c\le\tfrac{39}{40}$ 时，$0<\gamma_2<\tfrac15$ 的纯初态使第一份对每一列这样的八格胜出（第 1 节的定理），所以在这个模型里纯态的门槛在这一段上也恰为 $\tfrac15$（第 1 节的推论）。这一段在 $c=\tfrac{39}{40}$ 处与 J.5.20 定理 P⁺ 的 $\tfrac{39}{40}\le c<1$ 相接（这个模型是完整模型的特例），所以这个模型的门槛在 $0<c\le\tfrac9{20}$ 与 $\tfrac{23}{40}\le c<1$ 上已经证明，只在 $\tfrac9{20}<c<\tfrac{23}{40}$ 上没有证明（第 9 节）。证明仍是势函数论证：反设第一份不胜出，则每一拍的态都在一个窗口里：$c\le\tfrac7{10}$ 时 J.5 结论 8 第 3 条把权重之比关进窗口，$\tfrac7{10}\le c\le\tfrac{39}{40}$（下称延伸段）时 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 第 8 节的定理 U 把归一后的最大本征值关进窗口；势函数在窗口里每拍至少乘上 $g$（$g$ 按段取 $\tfrac{257}{256}$、$\tfrac{1025}{1024}$ 或 $\tfrac{65537}{65536}$），又在窗口里有界，两者矛盾。与 J.5.23 不同的有三处。第一，势函数是 $\Psi=L+\Theta Q$，$\Theta$ 是常数，它只在一个区域 $\mathcal O$ 里增长，所以证书同时验证 $\mathcal O$ 沿轨道前向不变（第 4 节）。第二，这一段的保留率较大，一拍的下界要用到轨道上的态的三条性质：记忆不等式的分块形式与谱形式，以及从第 $1$ 拍起成立的记忆间隙（第 3 节）；所以本页的一拍引理只对轨道上的态成立，不像 J.5.23 那样对一般的态成立。第三，$\tfrac{23}{40}\le c\le\tfrac{253}{400}$ 用方案一，对 $\mathbf r$ 与 $R_\perp$ 的项逐项取最坏；$\tfrac{253}{400}\le c\le\tfrac{39}{40}$ 用方案二，先证明每条要证的不等式的一个下界（$\omega$ 的仿射函数）在 $\mathbf r$ 平行于 $R_\perp$ 的某个本征向量时最小（引理 V），再在这样的顶点上验证（第 5、6 节）。剩下的标量不等式在 $c\le\tfrac7{10}$ 的 $38$ 组参数、$91$ 个矩形与延伸段的 $15+58$ 个矩形上用区间算术加二分细分逐盒验证（第 7 节）。本页只对这个约化模型成立：门序列在换标架的那一拍给出的第二份的基不含 $\mathbf f_5$，所以门序列一般不是这个模型的特例；完整模型在 $\tfrac38<c<\tfrac{39}{40}$ 上仍是猜想。

证据。定理是计算机辅助的证明。它的结构，即第 2 节的引理 Z，第 3 节的引理 C、C′、G 与定理 U 给出的窗口，第 4 节的引理 B、M 与 $E_{\mathrm{II}}$ 的下界，第 5、6 节的引理 A、V、A′、A″，第 7 节延伸段证书的三条过滤与第 8 节的论证，是手工推导；第 3 节的分块式与记忆间隙的恒等式、第 4 节 $E_{\mathrm I}$ 的恒等式与引理 B 的代数、第 5 节 $\zeta-\breve x\varpi$ 的分解、第 6 节 $Z$ 的分块式与顶点处的四个式子，以及延伸段用到的 $\partial_c\omega_c$ 的分解、引理 M 的分解与三条过滤里的导数，是恒等式，手工推导，另用符号计算核对（精确计算，残差全为零）；第 5 节方案一的两条归一化方括号 $v_1,v_2$ 只在随机点上用五十位精度与未归一化的式子比较过（`NUM`）。剩下的标量不等式（第 7 节）用区间算术加二分细分验证，有两份独立写成的实现，都在硬件的向上舍入方式下运行。实现甲的端点是双精度数，每个盒子取自然区间扩张与一阶中心形式两个下界中的较大者；实现乙只按证明的文字写成，不看实现甲的代码，参数化、二分方向与下界的方法都与实现甲不同。两份实现在全部 $91$ 个矩形（方案二 $72$ 个，方案一 $19$ 个）上都通过，没有不通过的盒子；第 7 节第一张表里的盒数、用时与深度取自实现乙。延伸段另有两份实现：实现丙由实现甲改写；实现丁由实现乙改写，只按证明的文字与定理 U 写成，不看实现丙的代码；两份在延伸段的全部 $15+58$ 个矩形上都通过（在后 $58$ 个矩形上，实现丙按 $c$ 切片运行）；第 7 节第二张表的盒数、用时与深度取自实现丙，第三张表的盒数取自实现丁。覆盖规则与附加条件用精确有理数核对。实现乙的一个诊断副本只改了通过的阈值，它在每个通过的盒子上证明了余量：$B_{\mathrm I}\ge0.03$（方案一的前两个矩形）或 $B_{\mathrm I}\ge0.05$（其余 $89$ 个矩形），$B_{\mathrm{II}}\ge0.03$（方案二里在不确定违反记忆间隙的盒子上），$B_m>1$；$\breve x'-\breve x_{\mathrm{lo}}$ 的下界 $b_x$ 是精确有理数，最小的是 $2.58\times10^{-4}$；在第二张表的 $15$ 个矩形上，实现丁的一个同样的副本证明了 $B_{\mathrm I}\ge0.07$、$B_{\mathrm{II}}\ge0.07$；第三张表没有做这样的余量证书。这两份实现的共同弱点是：它们按同一份文字写成，式子若有共同的转录错误，两份都查不出；从文字里的式子到 $5\times5$ 矩阵的一拍，只在采样点上比较过（`NUM`）：实现乙的方括号在 $4500$ 个态、每个态四组基上与真实的一拍比较，没有一次下界超过真值；在 $13434+9630+9685$ 个盒内采样点上，没有一次点值低于盒子给出的下界。延伸段的两份实现有同样的弱点，叶子也没有用精确有理数重算（第 7 节）。依赖的已有结论是：J.5 结论 8 第 3 条的第二个条件（手工推导，本页以它为前提，只用于 $c\le\tfrac7{10}$）；J.5.13 第 8 节的定理 U（手工推导，本页以它为前提，只用于延伸段）；J.5.16 第 7 节的推论 F；J.5.23 的事实 1、3、4，第 3 节的坐标与 (1)、(2)，引理 1、2、2′，引理 3 的分量公式与证明，引理 5 的证明（第 4 节借用）与第 8 节的起点式（它们只用这个模型与 $\operatorname{Tr}D=1$ 的归一）。数值检验（`NUM`）：(a) 变异检验，都在 $[0.699375,0.7]$ 段上：去掉 (C3)、去掉记忆间隙、取 $\kappa=3$、取 $\kappa=2$、在方案二里取 $\Theta=\tfrac{29}{64}$，各自都有不通过的盒子，从这些盒子里取的点用六十位精度从矩阵重算（第一份的基取使 $Z$ 的对角元全为零的基，这时 $\mathcal G=0$，$E_{\mathrm{II}}$ 的下界取等号），$\Psi'/\Psi-g$ 依次是 $-2.57\times10^{-6}$、$-1.57\times10^{-5}$、$-3.21\times10^{-5}$、$-9.96\times10^{-6}$、$-3.0\times10^{-7}$；去掉记忆间隙时，不通过的盒子在 $L=0$ 的片上；取 $\kappa=3$、$\kappa=2$ 时，不通过的是 $B_{\mathrm{II}}$，在 $L=0$、$\Delta_m\to0$ 附近。这些点满足其余的约束，没有检查它们是否可达。$\kappa=\tfrac52$ 时也有 $B_{\mathrm{II}}$ 的下界为 $-9.35\times10^{-6}$ 的盒子，没有从矩阵重算；$\kappa=\tfrac72$ 与 $\kappa=\tfrac{29}8$ 在所试的 $L$ 片上没有不通过的盒子。在别的段上，方案二取 $\Theta=\tfrac{29}{64}$（$[0.6325,0.635]$ 段）与方案一取 $\Theta=\tfrac{35}{64}$（$[0.575,0.5775]$ 段）都通过；方案一取 $\Theta=\tfrac{35}{64}$ 在 $[0.62875,0.63]$ 段上留下三个未判定的盒子，在其中没有找到满足约束而方括号为负的点（那里 $B_{\mathrm{II}}$ 的数值最小值约为 $0.0014$）。(b) 对抗搜索，在 $c=0.58,0.63,0.66,0.69,0.70$ 上（第 8 节末的表）。延伸段的变异检验与对抗搜索见第 7 节末与第 8 节末。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：保留率 $c=1-\eta$，对角块 $A,D$ 与跨叶块 $B$，结论 8 第 3 条的 $r_Q(c)$。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$，$U(\cdot)$、$\omega_c$、$U_c(c)$ 与定理 U（$U(\cdot)$ 与本页的 $U_j$ 无关）；“胜出”指较轻一份的权重趋于零。沿用 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)，含义不变：$\varepsilon=1-c$。沿用 J.5.16，含义不变：第 7 节的按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份）与 $\operatorname{diag}$，$\rho_n,\mathsf S_n,\mathsf z_n$，推论 F 与它的 $\mathsf r_1,\mathsf r_2$。沿用 [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum)，含义不变：第 2 节的 $(\cdot)_0$ 与 $Q(\cdot)$。J.5.23 第 1 节的模型、“这样的八格”与按 $\operatorname{Tr}D_{\mathsf S_n}=1$ 的归一（$D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}$，$B_{\mathsf S_n}=\boldsymbol\beta_n\mathbf f_5^{\!\top}$），第 2 节的 $w,L,X,\breve u,\nu,Z,\mathcal G,L_Q,f_Q$ 与 (F1)(F2)(F3)，第 3 节的 $\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,m,\tilde X,\tilde y,\mathbf r,R_\perp,\theta_\perp,\varpi,\mathbf p,p,\zeta,d,\hat\zeta,Z_1,Z_2,G_\perp,F_Q,P_m,\mathcal K,\mathcal K_{\mathrm v},\mathbf q_i,\mu_i,\alpha_i$ 与 (1)(2)，第 4 节的 $\mathrm{pr}',y_Z,j_0,j_1,j_2$，第 8 节的 $\mathbf a_0,\Delta_0$，在本页按 J.5.23 的定义取，含义不变。本页另引入的记号只在本页有效，与 [J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention)、J.5.23、J.5.24 的同名字母无关：段的端点 $c_a,c_b$，常数 $\kappa,\Theta,g,\breve x_{\mathrm{lo}},\bar L,\Lambda_W,W$（$\Lambda_W$ 与 $\Lambda_i$ 无关），区域 $\mathcal O$，势函数 $\Psi$，$m_-,\Delta_m,h,\alpha_{\mathbf e},\mu_{(i)},\mathbf q_{(i)},\mathsf s_j,U_j,\mathsf B,M,M_\circ,\mathbf o,o_5,\mathbf k,\Gamma,E_{\mathrm I},E_{\mathrm{II}},z_{\mathbf e'},\delta_{\mathbf e'},\pi_k,\sigma,n_d,\chi,\Xi,\vartheta,\mathrm{dd},\bar\kappa,\bar y_1,\bar y_+,\lambda_Z,z_{\mathrm{lo}},\Delta_z,A_\Theta,C_\Theta,\mathcal K_0,v_1,v_2,B_{\mathrm I},B_{\mathrm{II}},B_m,b_x,\hat\mu,\omega_i,t_Z,\Lambda_i,Z_{\mathbf e\mathbf e},z_\circ,\varsigma,\xi_j,\mathcal L_{\mathrm I},\mathcal L_{\mathrm{II}},\mathcal L_m,\hat{\mathcal K},\hat y_Z,\hat z,\lambda_+$，式子标签 (Y1) 至 (Y4)、(T1)(T2)、(C1)(C2)(C3)、(W1)(W2)，引理名 Z、C、C′、G、B、M、A、V、A′、A″。$\lVert\cdot\rVert$ 是弗罗贝尼乌斯范数，$\lVert\cdot\rVert_{\mathrm{op}}$ 是算子范数，$\lvert\cdot\rvert$ 是向量的长度，$\langle\cdot,\cdot\rangle$ 是弗罗贝尼乌斯内积；矩阵之间的 $\succeq$ 与 $\preceq$ 是半正定的序；$\lambda_{\min}(\cdot)$ 是最小的本征值。

## 模型与结论

模型、一拍的写法与归一都同 J.5.23 第 1 节：$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$，$\operatorname{diag}$ 取在第 $n$ 拍的八格上；初态是纯态 $\rho_0=vv^{\!\top}$，$\lVert v\rVert=1$，$\Pi_2v=\sqrt{\gamma_2}\,\mathbf f_5$，$\mathsf z_0=\gamma_1/\gamma_2$；每一拍的八格是这样的八格；每个 $\mathsf S_n$ 除以 $\operatorname{Tr}D_{\mathsf S_n}$ 后仍记作 $\mathsf S_n$，于是 $D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}$，$B_{\mathsf S_n}=\boldsymbol\beta_n\mathbf f_5^{\!\top}$，$\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$ 是权重之比。

**定理（第二份只占一格的模型；计算机辅助的证明）。** 设 $\tfrac{23}{40}\le c\le\tfrac{39}{40}$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $0<\gamma_2<\tfrac15$，即 $\mathsf z_0>4$，并且 $\Pi_2v$ 平行于 $\mathbf f_5$。则第一份对每一列这样的八格胜出。

**推论（门槛恰为 $\tfrac15$；手工推导）。** 设 $\tfrac{23}{40}\le c\le\tfrac{39}{40}$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $\Pi_2v$ 平行于 $\mathbf f_5$。则它使第一份对每一列这样的八格都胜出，当且仅当 $\gamma_2<\tfrac15$。

*证明。* 与 J.5.23 第 1 节推论的证明相同。$0<\gamma_2<\tfrac15$ 是定理；$\gamma_2=0$ 时第二份一直为零；$\gamma_2=1$ 时第一份一直为零，第二份胜出。设 $\tfrac15\le\gamma_2<1$。每一拍都取同一组八格：第一份的四格使 $\Pi_1v$ 在其中等幅，第二份的四格含 $\mathbf f_5$；它是这样的八格。在 J.5.16 第 7 节推论 F 的记号里，$\mathsf r_1=\tfrac14$，$\mathsf r_2=1$，推论 F 说第一份胜出当且仅当 $\gamma_2<\mathsf r_1/(\mathsf r_1+\mathsf r_2)=\tfrac15$；推论 F 与它所依据的定理 F 对每个 $0<c<1$ 成立，所以这里不受 $c$ 的范围限制。∎

证明的骨架如下。

1. 窗口（第 2 节与第 3 节末）。反设第一份不胜出。$c\le\tfrac7{10}$ 时 $c<\sqrt{4/7}$，由 J.5.23 事实 3，每一拍 $L_n\le L_Q(c)$；本页把 $L_Q(c)$ 换成按段取的二进有理数 $\bar L\ge L_Q(c)$。在延伸段，由定理 U，每个 $\mathsf S_n$ 满足 (W1)(W2)，于是在 $\mathcal O$ 里 $L_n\le W$。
2. 轨道上的态（第 3 节）。每个 $\mathsf S_n$ 满足记忆不等式的分块形式 (T1)(T2) 与谱形式 (C3)；$n\ge1$ 时还满足记忆间隙 $c^2w-\breve x^2\ge\Gamma(c)$。这些都与下一拍的八格无关。
3. 区域与势函数（第 4 节）。要证的一拍性质是：$\mathsf S_n$ 在区域 $\mathcal O$ 里、$L_n,L_{n+1}\le\bar L$（延伸段：$\mathsf S_n$ 满足 (W1)(W2)）时，$\mathsf S_{n+1}$ 也在 $\mathcal O$ 里，并且 $\Psi_{n+1}\ge g\Psi_n$。“$\mathsf S_{n+1}\in\mathcal O$”有四条：$L'\ge0$ 由 (F1) 直接得到；$\breve x'\ge\breve x_{\mathrm{lo}}$ 由引理 M (i) 手工证明；$Q'\ge\kappa\tilde y'^2$ 与 $m'\ge\breve x'$ 化成标量下界 $B_{\mathrm I}\ge0$ 与 $B_m>0$；增长化成 $B_{\mathrm{II}}\ge0$。
4. 证书（第 5 至 7 节）。方案一逐项取最坏，方案二与延伸段先化到顶点（引理 V）；三个方括号在每个矩形的约束集上用区间算术逐盒验证。方案二与延伸段的 $B_{\mathrm{II}}\ge0$ 只在满足记忆间隙的点上验证。
5. 起点与矛盾（第 8 节）。$\mathsf S_0\in\mathcal O$，$\Psi_0\ge L_0>0$。方案一 $\Psi_n\ge g^n\Psi_0$；方案二与延伸段里第 $0$ 拍的间隙为零，从第 $1$ 拍起增长，$\Psi_n\ge g^{n-1}\Psi_1$，$\Psi_1\ge L_1>0$。而窗口里 $\Psi$ 有界，矛盾。

## 一拍的精确式与 $Z$ 的三个界

本节固定一拍。$\mathsf S\succeq0$ 属于这个模型，按 $\operatorname{Tr}D=1$ 归一，八格是这样的八格，下一拍 $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$；$\mathsf S'$ 的对应量带撇号。J.5.23 的下列结论只用这些前提，本页照用，式子与证明见那里。

- 事实 1：$\nu=1+\breve u$，以及 (F1) $L'\nu=2L+\tfrac14L^2+Q$，(F2) $\nu X'=cZ+\varepsilon\operatorname{diag}Z$、$\nu\boldsymbol\beta'=c\,(A+\Pi_1)\boldsymbol\beta$，(F3) $Q'\nu^2=c^2Q(\mathsf S^2)+(1-c^2)\mathcal G$。
- 事实 3：$0<c<\sqrt{4/7}$ 时 $L_Q(c)>0$，并且 $L_Q$ 随 $c$ 严格递增。
- 第 3 节的坐标：$\boldsymbol\beta\ne0$ 时 $X=m\,T_{\mathbf e}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+R_\perp$，$\tilde y^2=2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2$，$(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$；$\varpi>0$ 时 (1) $\mathbf e'=\mathbf p/p$，$\breve x'=c\breve xp/\nu$。
- 引理 1、2：$Z=Z_1+(2w-2m)R_\perp+Z_2$，$Q=12(m^2-\breve x^2)+\tilde y^2$，$Q(\mathsf S^2)=F_QQ+P_m+\mathcal K$；又 $Q(\mathsf S^2)=\lVert Z\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=\lVert Z\rVert^2-12\breve x^2p^2$。
- 事实 4 与 (2)：$\lVert R_\perp\rVert_{\mathrm{op}}\le\sqrt{2/3}\,\lVert R_\perp\rVert$，$\lvert\operatorname{Tr}R_\perp^3\rvert\le\lVert R_\perp\rVert^3/\sqrt6$，$\lVert Z_2\rVert\le y_2$。
- 引理 2′：$\lvert\mathbf r\rvert^2\mathcal K=\sum_i\alpha_i^2\,\mathcal K_{\mathrm v}(\mu_i)$，$\mathbf r=0$ 时 $\mathcal K=\mathcal K_{\mathrm v}(\mu_1)$。

J.5.23 引理 3 假设 $w-m\ge0$。本页的约束里，方案一的前十五段没有这一条，所以下面的引理 Z (i) 用 $\lvert2w-2m\rvert$，不要这个假设。记 $z_{\mathbf e'}=\mathbf e'^{\!\top}Z\mathbf e'$。

**引理 Z（$Z$ 的三个界；手工推导）。** 设 $\boldsymbol\beta\ne0$，$\varpi>0$。

- (i) $y_Z\le\bar y_+=\bar y_1+y_2$，其中 $\bar y_1\ge0$，$\bar y_1^2=2j_1^2+\tfrac23j_2^2+(2w-2m)^2\lVert R_\perp\rVert^2+\tfrac83\lvert2w-2m\rvert\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2\lvert j_0\rvert/p^2$。
- (ii) $z_{\mathbf e'}=j_0+\bigl((2w-2m+2\varpi)\,\mathbf r^{\!\top}R_\perp\mathbf r+\mathbf r^{\!\top}Z_2\mathbf r\bigr)/p^2\ge z_{\mathrm{lo}}=3\zeta-\Delta_z$，其中 $\Delta_z=-d+j_2+\bigl((\lvert2w-2m\rvert+2\varpi)\sqrt{2/3}\,\lVert R_\perp\rVert+y_2\bigr)\lvert\mathbf r\rvert^2/p^2$。
- (iii) $\lambda_{\min}(Z)\ge\lambda_Z=\hat\zeta-\sqrt{4\hat\zeta^2+(2w+2m)^2\lvert\mathbf r\rvert^2}-\lvert2w-2m\rvert\sqrt{2/3}\,\lVert R_\perp\rVert-y_2$。

*证明。* (i) 与 J.5.23 引理 3 的证明相同，只是交叉项 $2(2w-2m)\langle\mathrm{pr}'Z_1,\mathrm{pr}'R_\perp\rangle=-\tfrac83(2w-2m)j_0\,\mathbf r^{\!\top}R_\perp\mathbf r/p^2$ 换成它的绝对值的上界，那里不用 $2w-2m$ 的符号。(ii) $\mathbf e'=(\varpi\mathbf e+\mathbf r)/p$。J.5.23 引理 3 给出 $\mathbf e'^{\!\top}Z_1\mathbf e'=j_0$；$R_\perp\mathbf e=0$ 给出 $\mathbf e'^{\!\top}R_\perp\mathbf e'=\mathbf r^{\!\top}R_\perp\mathbf r/p^2$；$Z_2$ 的 $\mathbf e\mathbf e$ 元为零，$Z_2\mathbf e=R_\perp\mathbf r$（J.5.23 引理 1 的证明），所以 $p^2\,\mathbf e'^{\!\top}Z_2\mathbf e'=2\varpi\,\mathbf r^{\!\top}R_\perp\mathbf r+\mathbf r^{\!\top}Z_2\mathbf r$。这给出等式。再用 $\lvert\mathbf r^{\!\top}R_\perp\mathbf r\rvert\le\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$、$\lvert\mathbf r^{\!\top}Z_2\mathbf r\rvert\le\lVert Z_2\rVert\lvert\mathbf r\rvert^2\le y_2\lvert\mathbf r\rvert^2$ 与 $j_0=3\hat\zeta-j_2=3\zeta+d-j_2$。(iii) $Z_1$ 在 $\mathbf e,\mathbf r$ 张成的平面上的两个本征值是 $\hat\zeta\pm\sqrt{4\hat\zeta^2+(2w+2m)^2\lvert\mathbf r\rvert^2}$，在平面的正交补上是 $-\hat\zeta$，不小于较小的那个；$(2w-2m)R_\perp$ 的最小本征值不小于 $-\lvert2w-2m\rvert\sqrt{2/3}\,\lVert R_\perp\rVert$；$Z_2$ 的不小于 $-y_2$。由外尔不等式，三者的和的最小本征值不小于三个最小本征值的和。∎

$\operatorname{diag}$ 取在这样的八格上，$\mathbf e'^{\!\top}(\operatorname{diag}Z)\mathbf e'=\sum_{k\le4}(\mathbf f_k^{\!\top}\mathbf e')^2Z_{kk}$ 是 $Z$ 的对角元的凸组合，所以不小于 $\lambda_{\min}(Z)$，也就不小于 $\lambda_Z$。$\tfrac7{10}<\sqrt{4/7}$，因为 $\tfrac{49}{100}<\tfrac47$；例如 $L_Q(\tfrac{23}{40})\approx3.60793$，$L_Q(\tfrac{253}{400})\approx6.10185$，$L_Q(\tfrac7{10})\approx15.60523$。延伸段越过 $\sqrt{4/7}\approx0.756$：$(\tfrac{619}{800})^2\approx0.5987>\tfrac47$，那里 J.5 结论 8 第 3 条的第二个条件不给结论，所以延伸段改用第 3 节末的窗口。

## 轨道上的态的性质

J.5.23 只用到记忆不等式 $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ 与 $\breve u\le c^2\mathsf z$（J.5.23 事实 2）。这一段的保留率较大，要用它们更细的形式。本节的性质只对轨道上的态 $\mathsf S_n$ 成立，都与第 $n+1$ 拍的八格无关。

**一拍的分块式。** 记 $M=\rho_0/\gamma_2$（$n=0$）或 $M=\mathsf S_{n-1}^2$（$n\ge1$），按第一份与 $\mathbf f_5$ 写成 $M=M_\circ+\mathbf o\,\mathbf f_5^{\!\top}+\mathbf f_5\mathbf o^{\!\top}+o_5\,\mathbf f_5\mathbf f_5^{\!\top}$，$M_\circ$ 是第一份上的矩阵，$\mathbf o$ 在第一份里。$n=0$ 时 $M_\circ=\mathbf a_0\mathbf a_0^{\!\top}$，$\mathbf o=\mathbf a_0$，$o_5=1$；$n\ge1$ 时由 J.5.23 事实 1，$o_5=\nu_{n-1}=1+\breve u_{n-1}$。$M\succeq0$，$o_5>0$。第 $n$ 拍的八格是这样的八格，$\operatorname{diag}$ 把跨叶块变成零、不动 $\mathbf f_5\mathbf f_5^{\!\top}$，所以 $cM+\varepsilon\operatorname{diag}M$ 的第二份的块是 $(c+\varepsilon)o_5\,\mathbf f_5\mathbf f_5^{\!\top}=o_5\,\mathbf f_5\mathbf f_5^{\!\top}$，归一之后

$$
A_{\mathsf S_n}=\frac{c\,M_\circ+\varepsilon\operatorname{diag}M_\circ}{o_5},\qquad \boldsymbol\beta_n=\frac{c\,\mathbf o}{o_5},\qquad D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}.
$$

**引理 C（记忆不等式的两种形式；手工推导）。** 每个 $\mathsf S_n$（$n\ge0$）满足

$$
A-\varepsilon\operatorname{diag}A-\tfrac1c\,\boldsymbol\beta\boldsymbol\beta^{\!\top}\succeq0, \tag{C1}
$$

并且对 $j=1,2,3,4$，记 $\mathsf s_j(\cdot)$ 为最小的 $j$ 个本征值之和，

$$
\mathsf s_j\bigl(A-\tfrac1c\,\boldsymbol\beta\boldsymbol\beta^{\!\top}\bigr)\ \ge\ \varepsilon\,\mathsf s_j(A). \tag{C2}
$$

特别地，$A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$，$\breve u\le c^2\mathsf z$。

*证明。* 用上面的分块式。$\operatorname{diag}$ 幂等，所以 $\operatorname{diag}A=\operatorname{diag}M_\circ/o_5$，$A-\varepsilon\operatorname{diag}A=cM_\circ/o_5$。$M\succeq0$，$o_5>0$，由舒尔补，$M_\circ\succeq\mathbf o\mathbf o^{\!\top}/o_5$；乘以 $c/o_5$，$cM_\circ/o_5\succeq c\,\mathbf o\mathbf o^{\!\top}/o_5^2=\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$，这是 (C1)。由 (C1)，$\varepsilon\operatorname{diag}A\preceq A-\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$。把 $A$ 在这组八格下的四个对角元从小到大记作 $a_1\le a_2\le a_3\le a_4$（只在这个证明里用）。外尔单调性给出：$\varepsilon a_i$ 不大于 $A-\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ 的第 $i$ 小的本征值；舒尔—霍恩定理给出 $a_1+\dots+a_j\ge\mathsf s_j(A)$。连起来是 (C2)。$A\succeq0$，所以 $\operatorname{diag}A\succeq0$，(C1) 给出 $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$。对 (C1) 取迹：$\operatorname{Tr}\operatorname{diag}A=\operatorname{Tr}A=\mathsf z$，所以 $c\,\mathsf z\ge\lvert\boldsymbol\beta\rvert^2/c=\breve u/c$，即 $\breve u\le c^2\mathsf z$。∎

后两条就是 J.5.23 事实 2；(C1) 比它们强。只用 $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ 取迹，只能得到较弱的 $\breve u\le c\,\mathsf z$。

**分块形式 (T1)(T2)。** 设 $\boldsymbol\beta\ne0$，记 $\alpha_{\mathbf e}=w+3m-4\breve x^2/c$。$A=w\Pi_1+X$，$T_{\mathbf e}$ 在 $\mathbf e$ 上是 $3$、在正交补上是 $-1$，$\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}=\tfrac{4\breve x^2}c\,\mathbf e\mathbf e^{\!\top}$，所以

$$
A-\tfrac1c\,\boldsymbol\beta\boldsymbol\beta^{\!\top}=\alpha_{\mathbf e}\,\mathbf e\mathbf e^{\!\top}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(w-m)\,\Pi_{\mathbf e}^\perp+R_\perp\ \succeq\ 0 .
$$

把 $R_\perp$ 的本征值从小到大记作 $\mu_{(1)}\le\mu_{(2)}\le\mu_{(3)}$，单位本征向量记作 $\mathbf q_{(1)},\mathbf q_{(2)},\mathbf q_{(3)}$（都在 $\mathbf e$ 的正交补里）。

- (T1) 正交补上的块半正定：$\mu_{(1)}\ge-(w-m)$。$R_\perp$ 的迹为零，所以 $\mu_{(1)}\le0$，于是 $w-m\ge0$；又三维迹为零的对称阵的最小本征值满足 $\mu_{(1)}\le-\lVert R_\perp\rVert/\sqrt6$（$\mu_{(1)}=-a$ 时 $\mu_{(2)}+\mu_{(3)}=a$、$\mu_{(2)}\ge-a$，所以 $\mu_{(2)}^2+\mu_{(3)}^2\le a^2+4a^2$），所以 $\lVert R_\perp\rVert\le\sqrt6\,(w-m)$。
- (T2) $\lvert\mathbf r\rvert^2\le\alpha_{\mathbf e}\bigl(w-m+\sqrt{2/3}\,\lVert R_\perp\rVert\bigr)$：$\mathbf r\ne0$ 时把向量 $\xi\mathbf e-\mathbf r/\lvert\mathbf r\rvert$ 代入，对每个实数 $\xi$ 有 $\alpha_{\mathbf e}\xi^2-2\xi\lvert\mathbf r\rvert+(w-m)+\mathbf r^{\!\top}R_\perp\mathbf r/\lvert\mathbf r\rvert^2\ge0$，判别式非正，再用 J.5.23 事实 4；$\alpha_{\mathbf e}\ge0$ 是 $\mathbf e$ 方向上的对角元。

**引理 C′（谱形式；手工推导）。** 设 $\boldsymbol\beta\ne0$，$U_j=\alpha_{\mathbf e}+\sum_{i<j}\bigl(w-m+\mu_{(i)}\bigr)$，$\mathsf B=(w+3m)\,\mathbf e\mathbf e^{\!\top}+(w-m)\,\Pi_{\mathbf e}^\perp+R_\perp$。则每个 $\mathsf S_n$ 满足

$$
U_j\ \ge\ \varepsilon\bigl(\mathsf s_j(\mathsf B)-\lvert\mathbf r\rvert\bigr),\qquad j=1,2,3. \tag{C3}
$$

*证明。* 记 $N_0=A-\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$。樊畿极小原理：$\mathsf s_j(N_0)$ 不大于 $N_0$ 在任一 $j$ 维子空间上的压缩的迹；取 $\mathbf e,\mathbf q_{(1)},\dots,\mathbf q_{(j-1)}$ 张成的子空间，由上面的分块式，这个迹是 $U_j$。$A=\mathsf B+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})$，后一项的本征值是 $\pm\lvert\mathbf r\rvert,0,0$；$\mathsf s_j$ 是超可加的（樊畿不等式），所以 $j\le3$ 时 $\mathsf s_j(A)\ge\mathsf s_j(\mathsf B)-\lvert\mathbf r\rvert$。由 (C2)，$U_j\ge\mathsf s_j(N_0)\ge\varepsilon\,\mathsf s_j(A)\ge\varepsilon\bigl(\mathsf s_j(\mathsf B)-\lvert\mathbf r\rvert\bigr)$。∎

$\mathsf B$ 的本征值是 $w+3m$ 与 $w-m+\mu_{(i)}$。(T1)、(T2) 的右边与 (C3) 都只依赖 $R_\perp$ 的谱与 $w,m,\breve x,\lvert\mathbf r\rvert$，不依赖 $\mathbf r$ 在 $R_\perp$ 的本征基里的方向；第 6 节要用这一点。

**记忆间隙。** 设 $\mathsf S=\mathsf S_n$（$n\ge0$），记 $\mathbf k=\mathsf S\mathbf f_5=\boldsymbol\beta+\mathbf f_5$，$\lvert\mathbf k\rvert^2=\nu$。下一拍的 $M$ 是 $\mathsf S^2$，$o_5=\nu$，$M_\circ$ 的迹是 $\lVert\mathsf S\rVert^2-\nu$，$\mathbf o$ 是 $\mathsf S\mathbf k$ 在第一份里的部分，而 $\mathsf S\mathbf k$ 沿 $\mathbf f_5$ 的分量是 $\mathbf k^{\!\top}\mathbf k=\nu$。$\operatorname{diag}$ 保持迹，$c+\varepsilon=1$，所以 $4w'=(\lVert\mathsf S\rVert^2-\nu)/\nu$，$4\breve x'^2=\lvert\boldsymbol\beta'\rvert^2=c^2(\lvert\mathsf S\mathbf k\rvert^2-\nu^2)/\nu^2$。于是（恒等式，手工推导，另用符号计算核对）

$$
c^2w'-\breve x'^2=\frac{c^2}{4\nu}\Bigl(\lVert\mathsf S\rVert^2-\frac{\lvert\mathsf S\mathbf k\rvert^2}{\nu}\Bigr)=\frac{c^2}{4\nu^2}\Bigl[3\breve u(w-m)^2+\bigl(2w-\tfrac12\breve u\bigr)^2+3\bigl(2m-\tfrac12\breve u\bigr)^2+(2+\breve u)\lvert\mathbf r\rvert^2+(1+\breve u)\lVert R_\perp\rVert^2\Bigr].
$$

第一个等号右边是 $\tfrac{c^2}{4\nu}$ 乘 $\mathsf S$ 在与 $\mathbf k$ 正交的方向上的弗罗贝尼乌斯范数的平方，非负，并且与第 $n+1$ 拍的八格无关。第二个等号用坐标：$\lVert\mathsf S\rVert^2=4w^2+12m^2+2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2+2\breve u+1$，$\lvert\mathsf S\mathbf k\rvert^2=\breve u\,p^2+\nu^2=\breve u(\varpi^2+\lvert\mathbf r\rvert^2)+\nu^2$；剩下的是拉格朗日恒等式 $(4w^2+12m^2+\breve u)(1+\breve u)-\breve u\varpi^2=\breve u\bigl(\lvert\mathbf a\rvert^2\lvert\mathbf b\rvert^2-(\mathbf a\cdot\mathbf b)^2\bigr)$，$\mathbf a=(2w,2\sqrt3\,m,\sqrt{\breve u})$，$\mathbf b=(\tfrac12,\tfrac{\sqrt3}2,1/\sqrt{\breve u})$（$\mathbf a,\mathbf b$ 只在这里用）。

**引理 G（记忆间隙的下界；手工推导）。** 记 $\Gamma(c)=c^2(1-c^2)^2/\bigl((1+c^2)(1+4c^2)\bigr)$。若 $\mathsf S_n$（$n\ge0$）满足 $L\ge0$ 与 $\breve x^2\le c^2w$，则 $c^2w_{n+1}-\breve x_{n+1}^2\ge\Gamma(c)$。

*证明。* 丢掉 $\lvert\mathbf r\rvert^2$ 与 $\lVert R_\perp\rVert^2$ 的两项，代入 $\breve u=4\breve x^2$，方括号不小于 $4\bigl[(w-\breve x^2)^2+3\bigl((m-\breve x^2)^2+\breve x^2(w-m)^2\bigr)\bigr]$。对任意 $m$ 与 $\theta\ge0$，$(m-s_1)^2+\theta(s_2-m)^2\ge\tfrac{\theta}{1+\theta}(s_2-s_1)^2$；取 $s_1=\breve x^2$，$s_2=w$，$\theta=\breve x^2$，方括号不小于 $4(w-\breve x^2)^2(1+4\breve x^2)/(1+\breve x^2)$，而 $\nu=1+4\breve x^2$，所以

$$
c^2w'-\breve x'^2\ \ge\ \frac{c^2(w-\breve x^2)^2}{(1+\breve x^2)(1+4\breve x^2)},\qquad w\ge\max\bigl(1,\ \breve x^2/c^2\bigr)>\breve x^2 .
$$

$\breve x\le c$ 时 $w-\breve x^2\ge1-\breve x^2>0$，而 $(1-\breve x^2)^2/\bigl((1+\breve x^2)(1+4\breve x^2)\bigr)$ 随 $\breve x$ 递减；$\breve x\ge c$ 时 $w-\breve x^2\ge\breve x^2(1-c^2)/c^2$，而 $\breve x^4/\bigl((1+\breve x^2)(1+4\breve x^2)\bigr)$ 随 $\breve x$ 递增。两种情形的下界都在 $\breve x=c$ 处最小，等于 $\Gamma(c)$。∎

在引理 G 的假设下，这个界是紧的：$L=0$、$\breve x=c$、$\mathbf r=0$、$R_\perp=0$、$m=\tfrac{2c^2}{1+c^2}$ 时上面每一步都取等号，下一拍的间隙恰为 $\Gamma(c)$；这时 $\mathsf S\succeq0$，因为 $A-\boldsymbol\beta\boldsymbol\beta^{\!\top}$ 在 $\mathbf e$ 上是 $(1-c^2)(1+4c^2)/(1+c^2)$、在正交补上是 $(1-c^2)/(1+c^2)$，都为正（精确计算）。但这个态的 $m<\breve x$（$2c<1+c^2$），不在第 4 节的区域 $\mathcal O$ 里。区域里的例子：$L=0$、$m=\breve x=c$、$\mathbf r=0$、$R_\perp=0$ 时间隙是 $c^2(1-c)^2\bigl((1+c)^2+6c^2\bigr)/(1+4c^2)^2$，$c=0.7$ 时是 $0.029344$，而 $\Gamma(0.7)=0.028897$；$\Gamma(\tfrac{23}{40})=0.047936$，$\Gamma(\tfrac{253}{400})=0.039554$（精确计算后取近似值）。第 $0$ 拍的间隙为零：$\boldsymbol\beta_0=c\,\mathbf a_0$，$\breve x_0^2=c^2\mathsf z_0/4=c^2w_0$。所以只有 $n\ge1$ 的 $\mathsf S_n$ 能用记忆间隙。

**定理 U 给出的窗口（手工推导）。** 延伸段用 J.5.13 第 8 节的定理 U：$U(\rho)=\operatorname{Tr}D_\rho/\lambda_{\max}(\rho)$，$U_c(c)$ 是 $\omega_c$ 在 $(0,\tfrac15)$ 里唯一的零点；某一拍 $U(\rho_n)<U_c(c)$ 时，第一份对之后任意一列按份分开的八格胜出，这样的八格是特例。$\omega_c$ 里的辅助函数 $\tfrac14(1-U)^2+U^2$ 在 $U\in[0,\tfrac15]$ 上递减，取值在 $[\tfrac15,\tfrac14]$；在 $[0,\tfrac15]$ 上 $\omega_c$ 对 $U$ 递减，对 $c$ 递增，$\partial_c\omega_c=\tfrac1{16}(1-U)(25U^3+5U^2-21U+7)>0$。延伸段的每个矩形取二进有理数 $\Lambda_W>5$，使 $\omega_{c_a}(1/\Lambda_W)\ge0$（第 7 节）；于是段内 $\omega_c(1/\Lambda_W)\ge0$，即 $1/\Lambda_W\le U_c(c)$。纯初态的 $U(\rho_0)=\gamma_2=1/(\mathsf z_0+1)$；$\gamma_2<U_c(c)$ 时第一份已由定理 U 胜出（$U_c(0.7)\approx0.1726$，$U_c(\tfrac{619}{800})\approx0.1801$，$U_c(\tfrac{39}{40})\approx0.1980$）。设第一份不胜出，则对每个 $n\ge0$，$U(\rho_n)\ge U_c(c)\ge1/\Lambda_W$，于是

- (W1) $\lambda_{\max}(\mathsf S_n)\le\Lambda_W$。未归一的 $\mathsf S_n$ 是 $c\rho_n+\varepsilon\operatorname{diag}\rho_n$：$\operatorname{diag}$ 不增大最大本征值，$\lambda_{\max}$ 是凸函数，所以它的最大本征值不超过 $\lambda_{\max}(\rho_n)$；它的第二份的迹等于 $\operatorname{Tr}D_{\rho_n}$，所以归一后 $\lambda_{\max}(\mathsf S_n)\le1/U(\rho_n)$。
- (W2) $\lambda_{\max}(\mathsf S_n)^2\le\nu_n\Lambda_W$。$\rho_{n+1}=\mathsf S_n^2$，它的第二份的迹是 $\lvert\mathsf S_n\mathbf f_5\rvert^2=\nu_n$；$\mathsf S_n\succeq0$ 所以 $\lambda_{\max}(\mathsf S_n^2)=\lambda_{\max}(\mathsf S_n)^2$，于是 $U(\rho_{n+1})=\nu_n/\lambda_{\max}(\mathsf S_n)^2$。

两条都与下一拍的八格无关。$\nu_n\le\Lambda_W$ 时 (W2) 推出 (W1)，$\nu_n>\Lambda_W$ 时反过来，所以两条都用。在第二张表的矩形上，数值上（`NUM`）起作用的主要是 (W2)：去掉 (W2) 的证书不通过，它的约束集里有使 $\Psi'/\Psi<g$ 的顶点态（第 7 节末）；第 8 节末在这一段上的搜索里，满足 (W2) 的态的 $\lambda_{\max}$ 只到约 $4.5$，而这一段的 $\Lambda_W$ 约为 $5.6$ 到 $5.8$。$c<\sqrt{4/7}$ 时 $r_Q$ 的窗口与这个窗口都成立，可以合用；本页每个 $c$ 只用一种窗口。

**可检验的形式。** 把 $\mathsf S$ 压到 $\mathbf e,\mathbf f_5$ 张成的平面上，对角元是 $w+3m$ 与 $1$，非对角元是 $2\breve x$，较大的本征值是 $\lambda_+=\tfrac12\bigl(w+3m+1+\sqrt{(w+3m-1)^2+16\breve x^2}\bigr)$。由柯西交错定理，$\lambda_{\max}(\mathsf S)\ge\lambda_+$，所以 (W1)(W2) 推出 $\lambda_+\le\Lambda_W$ 与 $\lambda_+^2\le\nu\Lambda_W$。这两条只依赖 $w,m,\breve x$；又 $\lambda_+\ge w+3m$。

## 区域、势函数与一拍的差

$c\le\tfrac7{10}$ 的每一段 $[c_a,c_b]$ 取常数 $\kappa>1$、$\Theta>0$、$g=\tfrac{257}{256}$、$\breve x_{\mathrm{lo}}$ 与 $\bar L\ge L_Q(c_b)$，都是二进有理数（第 7 节的第一张表）；方案一的 $\Theta=\tfrac{29}{64}$，方案二的 $\Theta=\tfrac{35}{64}$。延伸段的每个矩形取 $\kappa>1$、$\Theta>0$、$g>1$、$\breve x_{\mathrm{lo}}$、$\Lambda_W$ 与 $W$，都是二进有理数（第 7 节的第二、三张表），不用 $\bar L$；第二张表的矩形都取 $\Theta=\tfrac{33}{64}$、$g=\tfrac{1025}{1024}$，第三张表的 $\Theta$ 与 $g$ 按矩形取。区域与势函数是

$$
\mathcal O=\bigl\{L\ge0,\ \breve x\ge\breve x_{\mathrm{lo}},\ m\ge\breve x,\ Q\ge\kappa\tilde y^2\bigr\},\qquad \Psi=L+\Theta Q .
$$

$\mathcal O$ 里 $\breve x>0$，所以 $\boldsymbol\beta\ne0$，第 2 节的坐标有定义；$w\ge1$，$m>0$，所以 $\varpi=w+1+3m>0$，(1) 与引理 Z 可用；$Q\ge0$，所以 $\Psi\ge L\ge0$。记 $m_-=m-\breve x\ge0$，$\Delta_m=m^2-\breve x^2=m_-(2\breve x+m_-)\ge0$。由 J.5.23 引理 2，$Q=12\Delta_m+\tilde y^2$，所以 $Q\ge\kappa\tilde y^2$ 等价于 $12\Delta_m\ge(\kappa-1)\tilde y^2$：$\Delta_m=0$ 时 $\tilde y=0$；$\Delta_m>0$ 时记 $h=\tilde y^2/(12\Delta_m)$，则 $0\le h\le1/(\kappa-1)$，$Q=12\Delta_m(1+h)$。

**窗口给出的约束。** 在 $c\le\tfrac7{10}$ 的段上，设 $\mathsf S=\mathsf S_n\in\mathcal O$，$L\le\bar L$，$L'\le\bar L$。由引理 C 与 J.5.23 引理 5 的证明（把那里的 $L_Q(c)$ 换成 $\bar L$），$\mathsf S$ 满足

- (Y1) $0\le L\le\bar L$；
- (Y2) $\breve x^2\le c^2w$；
- (Y3) $\alpha_{\mathbf e}=w+3m-4\breve x^2/c\ge0$；
- (Y4) $Q\le\bar L\nu-2L-\tfrac14L^2$。

由 (Y4) 与 $Q\ge12\Delta_m$，$12\Delta_m\le\bar L\nu$；由 (Y1)(Y2)，$\nu\le1+4c^2w\le1+c^2(4+\bar L)$。

**延伸段的约束。** 在延伸段，设 $\mathsf S=\mathsf S_n\in\mathcal O$ 满足 (W1)(W2)。(Y2)(Y3) 照旧由引理 C 成立。(Y1) 换成 $0\le L\le W$：在 $\mathcal O$ 里 $m\ge\breve x\ge\breve x_{\mathrm{lo}}$，所以 $1+\tfrac14L+3\breve x_{\mathrm{lo}}\le w+3m\le\lambda_+\le\Lambda_W$，而每个矩形取 $W\ge4(\Lambda_W-1-3\breve x_{\mathrm{lo}})$（第 7 节）。(Y4) 与 $L'$ 的上界都不用，另加第 3 节末的 $\lambda_+\le\Lambda_W$ 与 $\lambda_+^2\le\nu\Lambda_W$。由 (Y2) 与 $L\le W$，$\nu\le1+c^2(4+W)$。

**一拍的差。** 记

$$
E_{\mathrm I}=\nu^2\bigl(Q'-\kappa\tilde y'^2\bigr),\qquad E_{\mathrm{II}}=\nu\Psi'-g\nu\Psi ,
$$

于是 $Q'\ge\kappa\tilde y'^2$ 当且仅当 $E_{\mathrm I}\ge0$，$\Psi'\ge g\Psi$ 当且仅当 $E_{\mathrm{II}}\ge0$。再记 $\delta_{\mathbf e'}=\mathbf e'^{\!\top}(\operatorname{diag}Z)\mathbf e'$；$z_{\mathbf e'}=\mathbf e'^{\!\top}Z\mathbf e'$ 同第 2 节。

**$E_{\mathrm I}$ 的恒等式（手工推导，另用符号计算核对）。**

$$
E_{\mathrm I}=c^2Q(\mathsf S^2)-\kappa c^2y_Z^2-(\kappa-1)(1-c^2)\,\mathcal G+\tfrac{4\kappa}3\,\varepsilon\,\delta_{\mathbf e'}\bigl(2c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}\bigr).
$$

*证明。* $\mathrm{pr}'Z$ 的迹为零且与 $T_{\mathbf e'}$ 正交，$Z=\tfrac13z_{\mathbf e'}T_{\mathbf e'}+\mathrm{pr}'Z$，$\lVert T_{\mathbf e'}\rVert^2=12$，所以 $\lVert Z\rVert^2=\tfrac43z_{\mathbf e'}^2+y_Z^2$。$\operatorname{diag}$ 是弗罗贝尼乌斯正交投影，$\langle Z,\operatorname{diag}Z\rangle=\mathcal G$；由 (F2)，$\nu^2\lVert X'\rVert^2=c^2\lVert Z\rVert^2+(2c\varepsilon+\varepsilon^2)\mathcal G=c^2\lVert Z\rVert^2+(1-c^2)\mathcal G$，并且 $3\nu m'=\nu\,\mathbf e'^{\!\top}X'\mathbf e'=c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}$。$\lVert X'\rVert^2=12m'^2+\tilde y'^2$，所以 $\nu^2\tilde y'^2=c^2\lVert Z\rVert^2+(1-c^2)\mathcal G-\tfrac43(c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'})^2$；与 (F3) 相减。∎

**引理 B（对八格的放宽；手工推导，代数另用符号计算核对）。** 设 $\kappa>1$，$\mathrm{dd}=2c-(\kappa-1)\varepsilon>0$，记 $\bar\kappa=\kappa-1+c^2+\varepsilon(\kappa-1-c)^2/\mathrm{dd}$。则对每一组这样的八格，$E_{\mathrm I}\ge c^2Q(\mathsf S^2)-\bar\kappa\,y_Z^2$。

*证明。* 记 $\pi_k=(\mathbf f_k^{\!\top}\mathbf e')^2$（$k\le4$），$\sigma=\tfrac12\lVert\operatorname{diag}T_{\mathbf e'}\rVert$，$n_d=\lVert\operatorname{diag}\mathrm{pr}'Z\rVert$，$\chi=\langle\operatorname{diag}T_{\mathbf e'},\operatorname{diag}\mathrm{pr}'Z\rangle$。$\operatorname{diag}T_{\mathbf e'}$ 的对角元是 $4\pi_k-1$，$\sum_k\pi_k=1$，所以 $\sigma^2=4\sum_k\pi_k^2-1$；$\operatorname{diag}\mathrm{pr}'Z$ 的迹为零。由 $Z=\tfrac13z_{\mathbf e'}T_{\mathbf e'}+\mathrm{pr}'Z$，

$$
\mathcal G=\tfrac49z_{\mathbf e'}^2\sigma^2+\tfrac23z_{\mathbf e'}\chi+n_d^2,\qquad \delta_{\mathbf e'}=\sum_k\pi_kZ_{kk}=\tfrac13z_{\mathbf e'}\sigma^2+\tfrac14\chi .
$$

柯西不等式给出 $\lvert\chi\rvert\le2\sigma n_d$；$\operatorname{diag}$ 是正交投影，$n_d\le y_Z$。$\sigma=0$ 时 $\chi=0$，$\delta_{\mathbf e'}=0$，$\mathcal G=n_d^2\le y_Z^2$，所以 $E_{\mathrm I}\ge c^2Q(\mathsf S^2)-(\kappa-1+c^2)y_Z^2$，结论成立。设 $\sigma>0$，记 $\Xi=\tfrac23z_{\mathbf e'}\sigma$，$\chi=2\sigma n_d\vartheta$，$\lvert\vartheta\rvert\le1$。则 $\mathcal G=\Xi^2+2\vartheta\Xi n_d+n_d^2$，$\delta_{\mathbf e'}=\tfrac\sigma2(\Xi+\vartheta n_d)$，$2c\,z_{\mathbf e'}=3c\Xi/\sigma$，于是

$$
\tfrac{4\kappa}3\varepsilon\,\delta_{\mathbf e'}\bigl(2c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}\bigr)=2\kappa c\varepsilon(\Xi+\vartheta n_d)\Xi+\tfrac13\kappa\varepsilon^2\sigma^2(\Xi+\vartheta n_d)^2\ \ge\ 2\kappa c\varepsilon\bigl(\Xi^2+\vartheta\Xi n_d\bigr).
$$

用 $1-c^2=\varepsilon(1+c)$ 与 $2\kappa c-(\kappa-1)(1+c)=\mathrm{dd}$，

$$
E_{\mathrm I}-c^2Q(\mathsf S^2)+\kappa c^2y_Z^2+(\kappa-1)(1-c^2)n_d^2\ \ge\ \varepsilon\bigl[\mathrm{dd}\,\Xi^2-2(\kappa-1-c)\vartheta\Xi n_d\bigr]\ \ge\ -\frac{\varepsilon(\kappa-1-c)^2}{\mathrm{dd}}\,n_d^2 .
$$

再用 $n_d\le y_Z$ 与 $\kappa c^2+(\kappa-1)(1-c^2)=\kappa-1+c^2$。∎

$\mathrm{dd}$ 随 $c$ 递增，所以在一段上只需 $2c_a-(\kappa-1)(1-c_a)>0$。$\bar\kappa-c^2=\kappa-1+\varepsilon(\kappa-1-c)^2/\mathrm{dd}>0$。

**引理 M（$\mathcal O$ 的两条边；手工推导）。** 设 $0<\breve x_{\mathrm{lo}}<c_a\le c\le c_b<1$，$\mathsf S$ 满足 $L\ge0$、(Y2)、$\breve x\ge\breve x_{\mathrm{lo}}$ 与 $m\ge\breve x$。

- (i) $\breve x'\ge\breve x_{\mathrm{lo}}+b_x$，其中 $b_x=\breve x_{\mathrm{lo}}\bigl(c_a(2+3\breve x_{\mathrm{lo}})-1-4\breve x_{\mathrm{lo}}^2\bigr)/(1+4\breve x_{\mathrm{lo}}^2)$。
- (ii) 若 $c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}+3c\breve xp>0$ 且 $Q'\ge\kappa\tilde y'^2$，则 $m'\ge\breve x'$。

*证明。* (i) $\varpi\ge w+1+3\breve x>0$，$p\ge\varpi$，由 (1)，$\breve x'=c\breve xp/\nu\ge f(c,w,\breve x)$，其中 $f(c,w,x)=cx(w+1+3x)/(1+4x^2)$（只在这个证明里用），它随 $c$ 与 $w$ 递增。$\breve x\le c$ 时用 $w\ge1$：$f(c,1,x)$ 对 $x$ 的导数是 $2c(1-x)(1+4x)/(1+4x^2)^2>0$（$x<1$）。$\breve x>c$ 时用 (Y2) 的 $w\ge\breve x^2/c^2$：$f(c,x^2/c^2,x)=x(x^2+c^2+3c^2x)/\bigl(c(1+4x^2)\bigr)$，它对 $x$ 的导数的分子是 $4x^4+(3-4c^2)x^2+6c^2x+c^2=4x^2(x^2-c^2)+3x^2+6c^2x+c^2>0$（$x>c$），分母为正。两段在 $\breve x=c$ 处相接，所以 $\breve x'\ge f(c,1,\breve x_{\mathrm{lo}})\ge f(c_a,1,\breve x_{\mathrm{lo}})=\breve x_{\mathrm{lo}}+b_x$。(ii) 由 (F2)，$3\nu m'=c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}$；由 (1)，$3\nu\breve x'=3c\breve xp$；所以 $m'+\breve x'>0$。又 $12(m'^2-\breve x'^2)=Q'-\tilde y'^2\ge(\kappa-1)\tilde y'^2\ge0$，所以 $\lvert m'\rvert\ge\breve x'$；与 $m'>-\breve x'$ 合起来，$m'\ge\breve x'$。∎

**$E_{\mathrm{II}}$ 的下界（手工推导）。** 记 $A_\Theta=2+\tfrac14L-g\nu+3\Theta c^2\breve x^2(3w+1+6m)/\nu$，$C_\Theta=1-g\nu\Theta+\Theta c^2F_Q/\nu$。则

$$
E_{\mathrm{II}}\ \ge\ L\,A_\Theta+Q\,C_\Theta+\frac{\Theta c^2\,\mathcal K}{\nu}.
$$

*证明。* 由 (F1)(F3)，$\nu\Psi'=2L+\tfrac14L^2+Q+\Theta\bigl(c^2Q(\mathsf S^2)+(1-c^2)\mathcal G\bigr)/\nu$。丢掉 $\Theta(1-c^2)\mathcal G/\nu\ge0$，代入 $Q(\mathsf S^2)=F_QQ+P_m+\mathcal K$ 与 $P_m=12(w-1)\breve x^2(3w+1+6m)=3L\breve x^2(3w+1+6m)$，再减去 $g\nu(L+\Theta Q)$。∎

**$\Delta_m=0$ 的面。** 设 $\mathsf S\in\mathcal O$，$\Delta_m=0$。则 $\tilde y=0$，$\mathbf r=0$，$R_\perp=0$，$Q=0$；$\mathbf p=\varpi\mathbf e$，$\mathbf e'=\mathbf e$；$\tilde X=0$，$d=0$，所以 $Z_2=0$，$Z=\hat\zeta\,T_{\mathbf e}$，$y_Z=0$；$\mathcal K=\mathcal K_{\mathrm v}(\mu_1)=0$。于是由引理 B，$E_{\mathrm I}\ge c^2P_m\ge0$；由上面的下界，$E_{\mathrm{II}}\ge L\,A_\Theta$。证书在 $\Delta_m$ 的范围含 $0$ 的盒子上验证 $A_\Theta\ge0$；方案二与延伸段里只在不确定违反记忆间隙的盒子上验证，因为它们只在满足记忆间隙的态上用 $E_{\mathrm{II}}$ 的下界（第 7 节）。$\Delta_m>0$ 时，下面两节把 $E_{\mathrm I}$ 与 $E_{\mathrm{II}}$ 的下界除以 $12\Delta_m$，写成方括号 $B_{\mathrm I}$ 与 $B_{\mathrm{II}}$；$m'\ge\breve x'$ 所需的量的下界记作 $B_m$。

## 方案一：$\tfrac{23}{40}\le c\le\tfrac{253}{400}$

这一段取 $\Theta=\tfrac{29}{64}$，分成十六段（第 7 节的第一张表）。方案一把 $\mathcal K$、$y_Z$、$z_{\mathbf e'}$ 都换成只依赖 $\lVert R_\perp\rVert$ 与 $\lvert\mathbf r\rvert$ 的界。

**$\mathcal K$ 的下界。** 由 J.5.23 引理 2，$\mathcal K=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$。丢掉最后两项，用 J.5.23 事实 4 与 $12w+4m>0$，得 $\mathcal K\ge\mathcal K_0$，

$$
\mathcal K_0=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2-(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2-\lvert4w-4m\rvert\frac{\lVert R_\perp\rVert^3}{\sqrt6}+\tfrac43d^2 .
$$

**最后一段的加强。** $[0.63,0.6325]$ 段另把 (T1) 的两个推论 $w-m\ge0$、$\lVert R_\perp\rVert\le\sqrt6\,(w-m)$ 与 (T2) 放进约束，并且把三次项换成

$$
\operatorname{Tr}R_\perp^3\ \ge\ \max\Bigl(-\frac{\lVert R_\perp\rVert^3}{\sqrt6},\ -\tfrac32(w-m)\bigl(2(w-m)^2-\lVert R_\perp\rVert^2\bigr)\Bigr).
$$

理由：记 $t=\lVert R_\perp\rVert$（只在这里用），则 $\mu_{(2)}\mu_{(3)}=\tfrac12(2\mu_{(1)}^2-t^2)$，$\operatorname{Tr}R_\perp^3=3\mu_{(1)}\mu_{(2)}\mu_{(3)}=\tfrac32\mu_{(1)}(2\mu_{(1)}^2-t^2)$；$\mu_{(1)}$ 在 $[-2t/\sqrt6,-t/\sqrt6]$ 里，右边在这个区间上对 $\mu_{(1)}$ 递增（导数是 $\tfrac32(6\mu_{(1)}^2-t^2)\ge0$）；由 (T1)，$\mu_{(1)}\ge-(w-m)$，并且 $-(w-m)\le-t/\sqrt6$，所以 $\operatorname{Tr}R_\perp^3$ 不小于右边在 $\max(-2t/\sqrt6,-(w-m))$ 处的值，即上式。这一段的 $\mathcal K_0$ 里，$-\lvert4w-4m\rvert\lVert R_\perp\rVert^3/\sqrt6$ 换成 $(4w-4m)$ 乘这个 $\max$。

**两条下界。** 设 $\mathsf S\in\mathcal O$ 满足 (Y1) 至 (Y4)，引理 B 的假设成立。由引理 B、$Q(\mathsf S^2)=F_QQ+P_m+\mathcal K$、$\mathcal K\ge\mathcal K_0$ 与引理 Z (i)，

$$
E_{\mathrm I}\ \ge\ c^2\bigl(F_QQ+P_m+\mathcal K_0\bigr)-\bar\kappa\,\bar y_+^2 .
$$

若 $z_{\mathrm{lo}}\ge0$，另有一条：$Q(\mathsf S^2)=\tfrac43z_{\mathbf e'}^2+y_Z^2-12\breve x^2p^2$，$\bar\kappa-c^2>0$，并且由引理 Z (ii)，$z_{\mathbf e'}\ge z_{\mathrm{lo}}\ge0$，所以

$$
E_{\mathrm I}\ \ge\ c^2\bigl(\tfrac43z_{\mathrm{lo}}^2-12\breve x^2p^2\bigr)-(\bar\kappa-c^2)\,\bar y_+^2 .
$$

**方括号。** 设 $\Delta_m>0$。把两条下界除以 $12\Delta_m$，用 $Q=12\Delta_m(1+h)$、$1/(12\Delta_m)=h/\tilde y^2$（$\tilde y>0$ 时）、$\tfrac43z_{\mathrm{lo}}^2=12\zeta^2-8\zeta\Delta_z+\tfrac43\Delta_z^2$、$p^2=\varpi^2+\lvert\mathbf r\rvert^2$，以及恒等式 $\zeta-\breve x\varpi=m_-(2w+\breve x+2m_-)+(w-1)\breve x$（手工推导，另用符号计算核对），得 $E_{\mathrm I}\ge12\Delta_m\,B_{\mathrm I}$，$B_{\mathrm I}=\max(v_1,v_2)$：

- $v_1=\dfrac{c^2P_m}{12\Delta_m}+c^2F_Q(1+h)+h\Bigl(\dfrac{c^2\mathcal K_0}{\tilde y^2}-\dfrac{\bar\kappa\,\bar y_+^2}{\tilde y^2}\Bigr)$；
- $v_2=c^2(\zeta+\breve x\varpi)\Bigl(\dfrac{2w+\breve x+2m_-}{2\breve x+m_-}+\dfrac{(w-1)\breve x}{\Delta_m}\Bigr)+h\Bigl[c^2\Bigl(-\dfrac{8\zeta\Delta_z}{\tilde y^2}+\dfrac{4\Delta_z^2}{3\tilde y^2}-\dfrac{12\breve x^2\lvert\mathbf r\rvert^2}{\tilde y^2}\Bigr)-\dfrac{(\bar\kappa-c^2)\,\bar y_+^2}{\tilde y^2}\Bigr]$，$z_{\mathrm{lo}}<0$ 时 $v_2=-\infty$。

由 $E_{\mathrm{II}}$ 的下界与 $\mathcal K\ge\mathcal K_0$，$E_{\mathrm{II}}\ge12\Delta_m\,B_{\mathrm{II}}$；由引理 Z (ii)(iii) 与 $\delta_{\mathbf e'}\ge\lambda_Z$，$c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}+3c\breve xp\ge B_m$。这里

$$
B_{\mathrm{II}}=\frac{L\,A_\Theta}{12\Delta_m}+C_\Theta(1+h)+h\,\frac{\Theta c^2\mathcal K_0}{\nu\,\tilde y^2},\qquad B_m=c\,z_{\mathrm{lo}}+\varepsilon\lambda_Z+3c\breve xp .
$$

这些量写成 $(c,L,\breve x,m_-,h,\theta_\perp)$ 的函数：$w=1+\tfrac14L$，$m=\breve x+m_-$，$\nu=1+4\breve x^2$，$\Delta_m=m_-(2\breve x+m_-)$，$\tilde y^2=12h\Delta_m$，$\lVert R_\perp\rVert=\theta_\perp\tilde y$，$\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$。$\mathcal K_0$、$\bar y_+^2$、$\Delta_z$ 与 $\lvert\mathbf r\rvert^2$ 的每一项都含 $\tilde y^2$ 的因子（$j_1$ 含 $\lvert\mathbf r\rvert$，$j_2$ 与 $y_2$ 含 $\tilde y^2$），先约去再代入，所以 $\tilde y=0$ 处也有定义。

**引理 A（方案一的一拍引理；手工推导，以第 7 节的证书与附加条件为前提）。** 设 $[c_a,c_b]$ 是方案一的一段，$c\in[c_a,c_b]$，常数取那一段的，那一段的附加条件成立，并且对它的一个矩形，证书在约束集上验证了 $B_{\mathrm I}\ge0$、$B_{\mathrm{II}}\ge0$、$B_m>0$，在 $\Delta_m$ 的范围含 $0$ 的盒子上验证了 $A_\Theta\ge0$。若 $\mathsf S=\mathsf S_n\in\mathcal O$，$L$ 在这个矩形的 $L$ 片里，$L'\le\bar L$，则 $\mathsf S_{n+1}\in\mathcal O$，并且 $\Psi_{n+1}\ge g\Psi_n$。

*证明。* 由第 4 节，$\mathsf S$ 满足 (Y1) 至 (Y4)；最后一段另用的 (T1)(T2) 由第 3 节成立。所以 $\mathsf S$ 的参数在这个矩形的约束集里。由附加条件，$\kappa>1$，$\mathrm{dd}>0$，引理 B 可用；引理 M 的假设也成立。

- $L'\ge0$：由 (F1)，$\nu L'=2L+\tfrac14L^2+Q\ge0$。
- $\breve x'\ge\breve x_{\mathrm{lo}}$：引理 M (i) 与 $b_x\ge0$。
- $Q'\ge\kappa\tilde y'^2$：$\Delta_m>0$ 时 $E_{\mathrm I}\ge12\Delta_mB_{\mathrm I}\ge0$；$\Delta_m=0$ 时 $E_{\mathrm I}\ge c^2P_m\ge0$。
- $m'\ge\breve x'$：$c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}+3c\breve xp\ge B_m>0$，再用引理 M (ii)。
- $\Psi_{n+1}\ge g\Psi_n$：$\Delta_m>0$ 时 $E_{\mathrm{II}}\ge12\Delta_mB_{\mathrm{II}}\ge0$；$\Delta_m=0$ 时 $E_{\mathrm{II}}\ge L\,A_\Theta\ge0$。∎

## 方案二：$\tfrac{253}{400}\le c\le\tfrac7{10}$

$\tfrac7{10}\le c\le\tfrac{39}{40}$ 一段沿用方案二，窗口换成 (W1)(W2)：$\Theta$ 按矩形取（第 7 节的第二、三张表），本节的式子与引理 V 照用，一拍引理换成本节末的引理 A″。$[\tfrac{253}{400},\tfrac7{10}]$ 取 $\Theta=\tfrac{35}{64}$，分成二十一个小区间，用第 7 节第一张表里的二十二行（其中两行在 $[0.695,0.69625]$ 上合用，见第 7 节的覆盖）。方案二不对 $\mathbf r$ 在 $R_\perp$ 的本征基里的方向逐项取最坏，而是精确地写出 $\lVert Z\rVert^2$ 与 $z_{\mathbf e'}$ 对这个方向的依赖。$\Theta$ 比方案一大，是因为 $\Delta_m=0$ 的面上要 $A_\Theta\ge0$：数值上（`NUM`），在方案二的约束集中 $\Delta_m=0$、满足记忆间隙与 (C3) 的点上取网格，$\Theta=\tfrac{29}{64}$ 时 $4A_\Theta$ 的最小值在 $c=0.6325,0.675,0.69,0.699375,0.70$ 依次是 $0.636,0.205,0.041,-0.057,-0.064$，$\Theta=\tfrac{35}{64}$ 时依次是 $1.141,0.907,0.833,0.791,0.789$。

**$Z$ 的分块式（恒等式，手工推导，另用符号计算核对）。** 取第一份的标准正交基 $\mathbf e,\mathbf q_1,\mathbf q_2,\mathbf q_3$（$\mathbf q_i$ 是 $R_\perp$ 的单位本征向量，本征值 $\mu_i$），$\alpha_i=\mathbf q_i^{\!\top}\mathbf r$。$X$ 的 $\mathbf e\mathbf e$ 元是 $3m$，$\mathbf q_i\mathbf e$ 元是 $\alpha_i$，$\mathbf q_i\mathbf q_i$ 元是 $\mu_i-m$，其余为零；$\boldsymbol\beta=2\breve x\,\mathbf e$。记 $t_Z=\tfrac14\operatorname{Tr}(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})=\tfrac14(12m^2+\tilde y^2+\breve u)$，$\Lambda_i=2w(\mu_i-m)+(\mu_i-m)^2-t_Z$。$Z=2wX+X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}-t_Z\Pi_1$，直接相乘：

$$
Z_{\mathbf e\mathbf e}=6wm+9m^2+\lvert\mathbf r\rvert^2+\breve u-t_Z=3\hat\zeta,\qquad \mathbf q_i^{\!\top}Z\mathbf e=(2w+2m+\mu_i)\,\alpha_i,\qquad \mathbf q_i^{\!\top}Z\mathbf q_i=\Lambda_i+\alpha_i^2,\qquad \mathbf q_i^{\!\top}Z\mathbf q_j=\alpha_i\alpha_j\ (i\ne j).
$$

于是，记 $\omega_i=\alpha_i^2/\lvert\mathbf r\rvert^2$（$\mathbf r\ne0$；$\omega_1+\omega_2+\omega_3=1$），

$$
\begin{aligned}
\lVert Z\rVert^2&=Z_{\mathbf e\mathbf e}^2+\sum_i\Lambda_i^2+\lvert\mathbf r\rvert^4+2\lvert\mathbf r\rvert^2\sum_i\omega_i\bigl((2w+2m+\mu_i)^2+\Lambda_i\bigr),\\
p^2z_{\mathbf e'}&=\varpi^2Z_{\mathbf e\mathbf e}+\lvert\mathbf r\rvert^4+\lvert\mathbf r\rvert^2\sum_i\omega_i\bigl(2\varpi(2w+2m+\mu_i)+\Lambda_i\bigr).
\end{aligned}
$$

**引理 V（化到顶点；手工推导）。** 固定 $c,L,\breve x,m,\lvert\mathbf r\rvert>0$ 与 $R_\perp$ 的谱，只让 $\omega=(\omega_1,\omega_2,\omega_3)$ 在单纯形上变。对任意不依赖 $\omega$ 的实数 $z_\circ$，记

$$
\mathcal L_{\mathrm I}=c^2Q(\mathsf S^2)-\bar\kappa\bigl(\lVert Z\rVert^2-\tfrac43(2z_\circ z_{\mathbf e'}-z_\circ^2)\bigr),\qquad \mathcal L_{\mathrm{II}}=L\,A_\Theta+Q\,C_\Theta+\frac{\Theta c^2\,\mathcal K}{\nu},\qquad \mathcal L_m=c\,z_{\mathbf e'}+\varepsilon\lambda_Z+3c\breve xp .
$$

则 (i) 在引理 B 的假设下，$E_{\mathrm I}\ge\mathcal L_{\mathrm I}$，$E_{\mathrm{II}}\ge\mathcal L_{\mathrm{II}}$，$c\,z_{\mathbf e'}+\varepsilon\,\delta_{\mathbf e'}+3c\breve xp\ge\mathcal L_m$；(ii) 三者都是 $\omega$ 的仿射函数；(iii) 所以每一个都不小于它在某个顶点处的值，顶点就是 $\mathbf r=\pm\lvert\mathbf r\rvert\mathbf q_i$。

*证明。* (i) 由引理 B、$y_Z^2=\lVert Z\rVert^2-\tfrac43z_{\mathbf e'}^2$、$z_{\mathbf e'}^2\ge2z_\circ z_{\mathbf e'}-z_\circ^2$ 与 $\bar\kappa>0$ 得第一条；第二条是 $E_{\mathrm{II}}$ 的下界；第三条用 $\delta_{\mathbf e'}\ge\lambda_Z$。(ii) 由分块式，$\lVert Z\rVert^2$ 与 $p^2z_{\mathbf e'}$ 是 $\omega$ 的仿射函数；$p^2=\varpi^2+\lvert\mathbf r\rvert^2$、$Q$、$F_Q$、$P_m$、$A_\Theta$、$C_\Theta$ 与 $\lambda_Z$ 不依赖 $\omega$；$Q(\mathsf S^2)=\lVert Z\rVert^2-12\breve x^2p^2$，$\mathcal K=Q(\mathsf S^2)-F_QQ-P_m$。(iii) 仿射函数在单纯形上的最小值在顶点取到。∎

在顶点 $\mathbf r=\pm\lvert\mathbf r\rvert\mathbf q_i$ 处 $\mathcal K=\mathcal K_{\mathrm v}(\mu_i)$（J.5.23 引理 2′）。$\mathbf r=0$ 或 $R_\perp=0$ 时方向不出现，下面的顶点式对任意 $i$ 都给出这个态的值。

**顶点的参数。** 选中的本征值记作 $\mu_i=\sqrt{2/3}\,\lVert R_\perp\rVert\hat\mu$，$\hat\mu\in[-1,1]$（J.5.23 事实 4）。$R_\perp$ 的迹为零、$\lVert R_\perp\rVert$ 给定，另两个本征值就是 $\tfrac1{\sqrt6}\lVert R_\perp\rVert\bigl(-\hat\mu\pm\sqrt3\sqrt{1-\hat\mu^2}\bigr)$；$\hat\mu$ 取遍 $[-1,1]$ 时，谱连同选中的本征值取遍所有可能。约束 (Y1) 至 (Y4)、延伸段的 $L\le W$ 与两条 $\lambda_+$ 约束、$\mathcal O$ 的四个条件、(T1)、(T2) 的右边、(C3) 与记忆间隙都只依赖 $R_\perp$ 的谱与 $c,L,\breve x,m,\lvert\mathbf r\rvert$，不依赖 $\omega$（第 3 节）。所以轨道上的态满足约束时，它的每个顶点的参数也满足约束，证书在那里验证过的不等式由引理 V 对这个态成立。(T1) 在顶点上写成：$\mu_i\ge-(w-m)$，另两个本征值中较小的一个也 $\ge-(w-m)$。

**顶点处的式子（恒等式，手工推导，另用符号计算核对）。** 取 $z_\circ$ 为 $\omega=(\tfrac13,\tfrac13,\tfrac13)$ 时的 $z_{\mathbf e'}$，

$$
z_\circ=\frac{3\hat\zeta\varpi^2+2(2w+2m)\varpi\lvert\mathbf r\rvert^2-\hat\zeta\lvert\mathbf r\rvert^2+\tfrac23\lvert\mathbf r\rvert^4}{p^2}.
$$

在顶点 $\mathbf r=\pm\lvert\mathbf r\rvert\mathbf q_i$ 处，记另两个下标为 $j,l$，则

$$
z_{\mathbf e'}=z_\circ+\frac{\lvert\mathbf r\rvert^2}{p^2}\Bigl((2\varpi+2w-2m)\mu_i+\mu_i^2-\tfrac13\lVert R_\perp\rVert^2\Bigr),\qquad \mathcal L_{\mathrm I}=c^2Q(\mathsf S^2)-\bar\kappa\bigl(y_Z^2+\tfrac43(z_{\mathbf e'}-z_\circ)^2\bigr),
$$

$$
y_Z^2=2\varsigma^2+\xi_j^2+\xi_l^2+(\xi_j+\xi_l)^2,\qquad \varsigma=\frac{\lvert\mathbf r\rvert\bigl[\varpi(\Lambda_i+\lvert\mathbf r\rvert^2-Z_{\mathbf e\mathbf e})+(2w+2m+\mu_i)(\varpi^2-\lvert\mathbf r\rvert^2)\bigr]}{p^2},\qquad \xi_j=\Lambda_j+\tfrac13z_{\mathbf e'} .
$$

最后一式的来历：在顶点处，$Z$ 在 $\mathbf e,\mathbf q_i$ 张成的平面上是一个二阶块，在 $\mathbf q_j,\mathbf q_l$ 上是对角元 $\Lambda_j,\Lambda_l$；$\mathbf e'$ 在这个平面里。$\mathrm{pr}'Z=Z-\tfrac13z_{\mathbf e'}T_{\mathbf e'}$ 的 $\mathbf e'\mathbf e'$ 元为零，在 $\mathbf q_j,\mathbf q_l$ 上是 $\xi_j,\xi_l$，在平面里与 $\mathbf e'$ 正交的单位向量上，由迹为零是 $-(\xi_j+\xi_l)$，它与 $\mathbf e'$ 之间的元是 $\varsigma$。又 $\xi_j=(2w-2m)\mu_j+\mu_j^2-\tfrac13(\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2)+\tfrac13(z_{\mathbf e'}-3\hat\zeta)$，而 $p^2(z_{\mathbf e'}-3\hat\zeta)=\lvert\mathbf r\rvert^2\bigl(2\varpi(2w+2m+\mu_i)+\Lambda_i+\lvert\mathbf r\rvert^2-Z_{\mathbf e\mathbf e}\bigr)$；所以 $\varsigma,\xi_j,\xi_l$ 都含 $\tilde y$ 的因子，$y_Z^2$ 含 $\tilde y^2$ 的因子。

**方括号。** 设 $\Delta_m>0$。在顶点处记 $\hat{\mathcal K}=\mathcal K_{\mathrm v}(\mu_i)/\tilde y^2$，$\hat y_Z^2=y_Z^2/\tilde y^2$，$\hat z=(z_{\mathbf e'}-z_\circ)/\tilde y^2$，都先约去 $\tilde y$ 的因子再写成 $(c,L,\breve x,m_-,h,\theta_\perp,\hat\mu)$ 的函数。由 J.5.23 引理 2′ 的证明，$\operatorname{Tr}R_\perp^3=\lVert R_\perp\rVert^3(4\hat\mu^3-3\hat\mu)/\sqrt6$，所以

$$
\begin{aligned}
\hat{\mathcal K}={}&-(20wm+4m^2+\breve x^2)\theta_\perp^2+\tfrac12(8wm+8m^2-6\breve x^2)(1-\theta_\perp^2)+\tfrac12(1-\theta_\perp^2)\Bigl((12w+4m)\sqrt{2/3}\,\theta_\perp\hat\mu\,\tilde y+\tfrac83\theta_\perp^2\hat\mu^2\tilde y^2\Bigr)\\
&+(4w-4m)\frac{\theta_\perp^3(4\hat\mu^3-3\hat\mu)\,\tilde y}{\sqrt6}+\tfrac14(1-2\theta_\perp^2)^2\tilde y^2,\qquad \hat z=\frac{1-\theta_\perp^2}{2p^2}\Bigl((2\varpi+2w-2m)\sqrt{2/3}\,\theta_\perp\hat\mu\,\tilde y+\tfrac23\theta_\perp^2\hat\mu^2\tilde y^2-\tfrac13\theta_\perp^2\tilde y^2\Bigr).
\end{aligned}
$$

于是在顶点处 $\mathcal L_{\mathrm I}=12\Delta_m\,B_{\mathrm I}$，$\mathcal L_{\mathrm{II}}=12\Delta_m\,B_{\mathrm{II}}$，$\mathcal L_m=B_m$，其中

$$
B_{\mathrm I}=\frac{c^2P_m}{12\Delta_m}+c^2F_Q(1+h)+h\Bigl(c^2\hat{\mathcal K}-\bar\kappa\bigl(\hat y_Z^2+\tfrac43\hat z^2\tilde y^2\bigr)\Bigr),\qquad B_{\mathrm{II}}=\frac{L\,A_\Theta}{12\Delta_m}+C_\Theta(1+h)+h\,\frac{\Theta c^2\hat{\mathcal K}}{\nu},\qquad B_m=c\bigl(z_\circ+\tilde y^2\hat z\bigr)+\varepsilon\lambda_Z+3c\breve xp .
$$

证书里 $\hat y_Z^2$ 用一个与上面等价、按 $\tilde y$ 的幂展开的式子计算（另用符号计算核对两者相同）。

**引理 A′（方案二的一拍引理；手工推导，以第 7 节的证书与附加条件为前提）。** 设 $[c_a,c_b]$ 是方案二的一段，$c\in[c_a,c_b]$，常数取那一段的，那一段的附加条件成立，并且对它的一个矩形，证书在顶点的约束集上验证了 $B_{\mathrm I}\ge0$、$B_m>0$，在顶点的约束集与 $c^2w-\breve x^2\ge\Gamma(c)$ 的交上验证了 $B_{\mathrm{II}}\ge0$，在这个交里 $\Delta_m=0$ 的点上验证了 $A_\Theta\ge0$。设 $\mathsf S=\mathsf S_n\in\mathcal O$，$L$ 在这个矩形的 $L$ 片里，$L'\le\bar L$。则 (1) $\mathsf S_{n+1}\in\mathcal O$；(2) 若 $n\ge1$ 且 $\mathsf S_{n-1}\in\mathcal O$，则 $\Psi_{n+1}\ge g\Psi_n$。

*证明。* 由第 4 节与第 3 节，$\mathsf S$ 满足 (Y1) 至 (Y4)、(T1)、(T2) 与 (C3)。由引理 V，每条要证的不等式化到一个顶点，那个顶点的参数满足同样的约束，证书在那里给出 $B_{\mathrm I}\ge0$ 与 $B_m>0$；与引理 A 的证明相同，得 (1)。$n\ge1$ 时，$\mathsf S_{n-1}\in\mathcal O$ 给出 $L_{n-1}\ge0$，引理 C 给出 $\breve x_{n-1}^2\le c^2w_{n-1}$，由引理 G，$\mathsf S_n$ 满足 $c^2w-\breve x^2\ge\Gamma(c)$；证书在顶点上给出 $B_{\mathrm{II}}\ge0$，于是 $E_{\mathrm{II}}\ge0$，得 (2)。$\Delta_m=0$ 的态同第 4 节。∎

**引理 A″（延伸段的一拍引理；手工推导，以第 7 节的证书与附加条件为前提）。** 设 $[c_a,c_b]$ 是延伸段的一个矩形的段，$c\in[c_a,c_b]$，常数取这个矩形的，它的附加条件成立，并且证书在它的约束集上验证了 $B_{\mathrm I}\ge0$、$B_m>0$，在约束集与 $c^2w-\breve x^2\ge\Gamma(c)$ 的交上验证了 $B_{\mathrm{II}}\ge0$，在这个交里 $\Delta_m=0$ 的点上验证了 $A_\Theta\ge0$。设 $\mathsf S=\mathsf S_n\in\mathcal O$ 满足 (W1)(W2)。则 (1) $\mathsf S_{n+1}\in\mathcal O$；(2) 若 $n\ge1$ 且 $\mathsf S_{n-1}\in\mathcal O$，则 $\Psi_{n+1}\ge g\Psi_n$。

*证明。* 与引理 A′ 的证明相同，只换约束的来源：由第 4 节的延伸段的约束，$\mathsf S$ 满足 $0\le L\le W$、(Y2)、(Y3) 与两条 $\lambda_+$ 约束；(T1)、(T2)、(C3) 与 $n\ge1$ 时的记忆间隙同引理 A′。引理 A′ 用 (Y4) 与 $L'\le\bar L$ 只是为了把 $\mathsf S$ 放进约束集，这里不需要。∎

引理 A″ 的证明不用 $c$ 的范围，引理 M 对每个 $0<c<1$ 成立，所以两者对 $c\le\tfrac7{10}$ 的段也成立；那些段仍用引理 A′，因为那里的证书是在含 (Y4) 的约束集上做的。

## 证书

一个矩形是 $[c_a,c_b]\times[L_0,L_1]$，带一组常数 $(\kappa,\Theta,g,\breve x_{\mathrm{lo}},\bar L)$；$[L_0,L_1]$ 是 $[0,\bar L]$ 的一片（下称 $L$ 片），切点是 $\bar L$ 乘二进分数，所以是精确的。证书在每个矩形上验证第 5、6 节的方括号。延伸段的矩形是 $[c_a,c_b]\times[0,W]$，带常数 $(\kappa,\Theta,g,\breve x_{\mathrm{lo}},\Lambda_W,W)$，不切 $L$ 片。

**变量与初始盒。** 方案一的变量是 $(c,L,\breve x,m_-,h,\theta_\perp)$，方案二另加 $\hat\mu$；其余的量由它们算出（第 5、6 节）。初始盒是 $c\in[c_a,c_b]$，$L\in[L_0,L_1]$，$\breve x\in[\breve x_{\mathrm{lo}},\breve x_{\max}]$，$m_-\in[0,\bar m]$，$h\in[0,1/(\kappa-1)]$，$\theta_\perp\in[0,1]$，$\hat\mu\in[-1,1]$，其中 $\breve x_{\max}=c_b\sqrt{1+\bar L/4}$（由 (Y1)(Y2)），$\bar m^2=\breve x_{\max}^2+\bar L(1+4\breve x_{\max}^2)/12$（由 $12\Delta_m\le\bar L\nu$，$m^2=\breve x^2+\Delta_m\le\bar m^2$，而 $m_-\le m$）。延伸段的初始盒里 $L\in[0,W]$，$\breve x_{\max}=c_b\sqrt{1+W/4}$，$m_-$ 的上端可取 $(\Lambda_W-1)/3$（由 $1+3m_-\le w+3m\le\lambda_+\le\Lambda_W$）。

**约束集。** 盒子里只考虑满足下列条件的点：

- 两个方案：(Y1) 至 (Y4)，$\breve x\ge\breve x_{\mathrm{lo}}$，$m_-\ge0$，$0\le h\le1/(\kappa-1)$，$0\le\theta_\perp\le1$。
- 方案一的 $[0.63,0.6325]$ 段另加 $w-m\ge0$、$\theta_\perp\tilde y\le\sqrt6\,(w-m)$ 与 (T2)。
- 方案二另加顶点上的 (T1)、(T2) 与 $j=1,2,3$ 的 (C3)，其中 $R_\perp$ 的本征值取 $\mu_i$ 与另两个，$\lvert\mathbf r\rvert=\tilde y\sqrt{(1-\theta_\perp^2)/2}$；$B_{\mathrm{II}}$ 只在还满足 $c^2w-\breve x^2\ge\Gamma(c)$ 的点上要求。
- 延伸段同方案二，只把 (Y1)(Y4) 换成 $0\le L\le W$、$\lambda_+\le\Lambda_W$ 与 $\lambda_+^2\le(1+4\breve x^2)\Lambda_W$。

**判定。** 某个约束在盒子上确定不成立（它的区间整个落在错的一侧）时，盒子里没有约束集的点，丢掉它。$B_{\mathrm I}$ 与 $B_{\mathrm{II}}$ 的区间下端不小于零、$B_m$ 的下端大于零时，盒子通过；方案二与延伸段里若盒子上确定 $c^2w-\breve x^2<\Gamma(c)$，这个盒子不要求 $B_{\mathrm{II}}$。否则把盒子二分。$\Delta_m$ 的范围含 $0$ 的盒子上，$c^2P_m/(12\Delta_m)$ 与 $v_2$ 里的 $c^2(\zeta+\breve x\varpi)(w-1)\breve x/\Delta_m$ 非负，取它们的非负下界；$LA_\Theta/(12\Delta_m)$ 在 $A_\Theta$ 的下端不小于零时取非负下界，否则这一项的下界是 $-\infty$，盒子要再二分。所以通过的盒子里 $\Delta_m=0$ 的点上也验证了 $A_\Theta\ge0$；方案二与延伸段里确定违反记忆间隙、不要求 $B_{\mathrm{II}}$ 的盒子上不验证这一项。这正是第 4 节与引理 A′、A″ 所需的。

**两份实现。** 两份都把每个量算成包含真值的区间，都在硬件的向上舍入方式下运行。

- 实现甲：端点是双精度数，下端用 $-((-a)\circ b)$ 计算，开方的两端各向外移一个最小单位。每个盒子取自然区间扩张与一阶中心形式（梯度区间由前向的区间自动微分给出）两个下界中的较大者。$c\ge\tfrac{27}{40}$ 的段另有五处改动：$\theta_\perp$ 与 $\hat\mu$ 换成有理参数；求 $B_{\mathrm{II}}$ 时把 $\breve x$ 的上端收到满足记忆间隙的范围；按约束收缩盒子；梯度在某个变量上定号时把这个变量收到对应的面上；中心形式里 $\bar\kappa$ 按 $c$ 的函数计算，不取整段上的区间常数。这五处都不放松要验证的命题：参数化取遍同样的点，其余几处只让下界更紧，或只去掉确定不在约束集里、确定不需要验证 $B_{\mathrm{II}}$ 的点。此外，$c\ge\tfrac{27}{40}$ 的段与 $[0.6325,0.635]$ 段还用了一种更细的 (C3) 判空检验：对 $j=1,2,3$，把 (C3) 的第 $j$ 条写成若干光滑项的极小极大，每项取区间上界，某个 $j$ 的上界确定为负时丢掉盒子；它也只去掉确定不在约束集里的点。
- 实现乙：只按证明的文字写成，不看实现甲的代码。开方的下端向零移一个最小单位；运算中出现非数时结果取整条实数轴。每个盒子取自然区间扩张与鲍曼中值形式两个下界中的较大者，$\max$ 与 $\lvert\cdot\rvert$ 的导数用克拉克广义梯度的包络；梯度在某个变量上定号时把这个变量收到对应的面上（至多两轮）。$m_-$ 与 $h$ 写成平方，$\theta_\perp$ 与 $\hat\mu$ 写成有理函数（每个盒子用一支）；二分方向取宽度乘梯度最大的变量，深度上限 $60$；盒子收缩与 (C3) 的检验也是另写的。遇到满足约束而方括号的点值为负的点时，程序报告反例；全部运行都没有报告。

两份实现在下表的全部 $91$ 个矩形上都通过。表中“切点”是 $L$ 片的端点除以 $\bar L$，“不分”表示一片 $[0,\bar L]$；盒数、秒数与最大深度是实现乙的一次单线程运行，盒数是一行里各片之和。这些数只描述这一次运行，不是证明的一部分；实现甲用另一种二分策略，盒数不同。

| 方案 | $c$ 的段 | $\kappa$ | $\breve x_{\mathrm{lo}}$ | $\bar L$ | 切点 | 盒数 | 秒 | 最大深度 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 一 | $[0.575,0.5775]$ | $\tfrac{37}{16}$ | $\tfrac{129}{256}$ | $\tfrac{59}{16}$ | 不分 | $75257$ | $3.0$ | $34$ |
| 一 | $[0.5775,0.58]$ | $\tfrac{37}{16}$ | $\tfrac{65}{128}$ | $\tfrac{241}{64}$ | 不分 | $72823$ | $2.9$ | $31$ |
| 一 | $[0.58,0.585]$ | $\tfrac{37}{16}$ | $\tfrac{131}{256}$ | $\tfrac{251}{64}$ | 不分 | $74689$ | $2.8$ | $30$ |
| 一 | $[0.585,0.59]$ | $\tfrac{19}{8}$ | $\tfrac{133}{256}$ | $\tfrac{131}{32}$ | 不分 | $80001$ | $3.1$ | $28$ |
| 一 | $[0.59,0.595]$ | $\tfrac{39}{16}$ | $\tfrac{135}{256}$ | $\tfrac{137}{32}$ | 不分 | $85541$ | $3.5$ | $27$ |
| 一 | $[0.595,0.6]$ | $\tfrac{41}{16}$ | $\tfrac{17}{32}$ | $\tfrac{143}{32}$ | 不分 | $105043$ | $4.6$ | $27$ |
| 一 | $[0.6,0.605]$ | $\tfrac{21}{8}$ | $\tfrac{69}{128}$ | $\tfrac{299}{64}$ | 不分 | $109707$ | $4.1$ | $27$ |
| 一 | $[0.605,0.61]$ | $\tfrac{43}{16}$ | $\tfrac{35}{64}$ | $\tfrac{313}{64}$ | 不分 | $116871$ | $5.7$ | $27$ |
| 一 | $[0.61,0.615]$ | $\tfrac{11}{4}$ | $\tfrac{141}{256}$ | $\tfrac{329}{64}$ | 不分 | $136273$ | $4.5$ | $27$ |
| 一 | $[0.615,0.62]$ | $\tfrac{45}{16}$ | $\tfrac{143}{256}$ | $\tfrac{345}{64}$ | 不分 | $154651$ | $5.8$ | $29$ |
| 一 | $[0.62,0.6225]$ | $\tfrac{23}{8}$ | $\tfrac{145}{256}$ | $\tfrac{353}{64}$ | 不分 | $150525$ | $4.9$ | $29$ |
| 一 | $[0.6225,0.625]$ | $\tfrac{47}{16}$ | $\tfrac{73}{128}$ | $\tfrac{181}{32}$ | 不分 | $167593$ | $6.2$ | $29$ |
| 一 | $[0.625,0.6275]$ | $\tfrac{49}{16}$ | $\tfrac{147}{256}$ | $\tfrac{371}{64}$ | 不分 | $194875$ | $7.5$ | $29$ |
| 一 | $[0.6275,0.62875]$ | $\tfrac{49}{16}$ | $\tfrac{37}{64}$ | $\tfrac{47}{8}$ | 不分 | $203369$ | $7.8$ | $29$ |
| 一 | $[0.62875,0.63]$ | $\tfrac{49}{16}$ | $\tfrac{37}{64}$ | $\tfrac{381}{64}$ | 不分 | $209301$ | $8.2$ | $30$ |
| 一 | $[0.63,0.6325]$ | $\tfrac{51}{16}$ | $\tfrac{149}{256}$ | $\tfrac{391}{64}$ | $0$、$\tfrac14$、$\tfrac12$、$\tfrac34$、$1$ | $231042$ | $8.7$ | $33$ |
| 二 | $[0.6325,0.635]$ | $\tfrac{51}{16}$ | $\tfrac{149}{256}$ | $\tfrac{401}{64}$ | 不分 | $269890$ | $12.0$ | $30$ |
| 二 | $[0.635,0.64]$ | $\tfrac{51}{16}$ | $\tfrac{75}{128}$ | $\tfrac{53}{8}$ | 不分 | $289446$ | $11.8$ | $30$ |
| 二 | $[0.64,0.645]$ | $\tfrac{51}{16}$ | $\tfrac{151}{256}$ | $7$ | 不分 | $296956$ | $12.1$ | $30$ |
| 二 | $[0.645,0.65]$ | $\tfrac{51}{16}$ | $\tfrac{153}{256}$ | $\tfrac{237}{32}$ | 不分 | $584016$ | $25.0$ | $33$ |
| 二 | $[0.65,0.6525]$ | $\tfrac{51}{16}$ | $\tfrac{155}{256}$ | $\tfrac{61}{8}$ | 不分 | $571706$ | $23.3$ | $34$ |
| 二 | $[0.6525,0.655]$ | $\tfrac{51}{16}$ | $\tfrac{153}{256}$ | $\tfrac{503}{64}$ | 不分 | $625658$ | $26.1$ | $35$ |
| 二 | $[0.655,0.6575]$ | $\tfrac{51}{16}$ | $\tfrac{39}{64}$ | $\tfrac{519}{64}$ | 不分 | $637908$ | $27.5$ | $36$ |
| 二 | $[0.6575,0.66]$ | $\tfrac{51}{16}$ | $\tfrac{157}{256}$ | $\tfrac{535}{64}$ | $0$、$\tfrac12$、$1$ | $362440$ | $14.4$ | $36$ |
| 二 | $[0.66,0.665]$ | $\tfrac{51}{16}$ | $\tfrac{79}{128}$ | $\tfrac{571}{64}$ | $0$、$\tfrac12$、$\tfrac34$、$1$ | $532780$ | $20.8$ | $38$ |
| 二 | $[0.665,0.67]$ | $\tfrac72$ | $\tfrac58$ | $\tfrac{611}{64}$ | $0$、$\tfrac12$、$\tfrac34$、$1$ | $536600$ | $24.1$ | $35$ |
| 二 | $[0.67,0.675]$ | $\tfrac72$ | $\tfrac{161}{256}$ | $\tfrac{41}{4}$ | $0$、$\tfrac12$、$\tfrac34$、$1$ | $652926$ | $26.2$ | $37$ |
| 二 | $[0.675,0.68]$ | $\tfrac72$ | $\tfrac{163}{256}$ | $\tfrac{353}{32}$ | $0$、$\tfrac14$、$\tfrac12$、$\tfrac34$、$1$ | $838602$ | $35.6$ | $40$ |
| 二 | $[0.68,0.685]$ | $\tfrac72$ | $\tfrac{165}{256}$ | $\tfrac{191}{16}$ | $0$、$\tfrac14$、$\tfrac12$、$\tfrac34$、$1$ | $1236776$ | $52.8$ | $42$ |
| 二 | $[0.685,0.69]$ | $\tfrac{29}{8}$ | $\tfrac{83}{128}$ | $\tfrac{415}{32}$ | $0$、$\tfrac18$、$\tfrac14$、$\tfrac38$、$\tfrac12$、$\tfrac34$、$1$ | $1384678$ | $59.6$ | $41$ |
| 二 | $[0.69,0.6925]$ | $\tfrac{29}{8}$ | $\tfrac{21}{32}$ | $\tfrac{217}{16}$ | $0$、$\tfrac14$、$\tfrac38$、$\tfrac12$、$\tfrac34$、$1$ | $1274910$ | $51.0$ | $41$ |
| 二 | $[0.6925,0.695]$ | $\tfrac{29}{8}$ | $\tfrac{169}{256}$ | $\tfrac{227}{16}$ | $0$、$\tfrac14$、$\tfrac38$、$\tfrac12$、$\tfrac34$、$1$ | $1577256$ | $69.6$ | $43$ |
| 二 | $[0.695,0.69625]$ | $\tfrac{29}{8}$ | $\tfrac{169}{256}$ | $\tfrac{929}{64}$ | $\tfrac14$、$\tfrac38$、$\tfrac12$、$\tfrac34$、$1$ | $1306816$ | $57.7$ | $42$ |
| 二 | $[0.695,0.6975]$ | $\tfrac{29}{8}$ | $\tfrac{169}{256}$ | $\tfrac{119}{8}$ | $0$、$\tfrac18$、$\tfrac14$ | $171282$ | $6.9$ | $40$ |
| 二 | $[0.69625,0.6975]$ | $\tfrac{15}{4}$ | $\tfrac{85}{128}$ | $\tfrac{119}{8}$ | $0$、$\tfrac18$、$\tfrac14$、$\tfrac38$、$\tfrac12$、$\tfrac34$、$1$ | $1196226$ | $48.9$ | $41$ |
| 二 | $[0.6975,0.69875]$ | $\tfrac{15}{4}$ | $\tfrac{85}{128}$ | $\tfrac{975}{64}$ | $0$、$\tfrac18$、$\tfrac14$、$\tfrac38$、$\tfrac12$、$\tfrac34$、$1$ | $1310276$ | $52.3$ | $42$ |
| 二 | $[0.69875,0.699375]$ | $\tfrac{15}{4}$ | $\tfrac{171}{256}$ | $\tfrac{987}{64}$ | $0$、$\tfrac18$、$\tfrac14$、$\tfrac38$、$\tfrac12$、$\tfrac34$、$1$ | $1256872$ | $54.6$ | $41$ |
| 二 | $[0.699375,0.7]$ | $\tfrac{15}{4}$ | $\tfrac{171}{256}$ | $\tfrac{999}{64}$ | $0$、$\tfrac18$、$\tfrac14$、$\tfrac38$、$\tfrac12$、$\tfrac34$、$1$ | $1336698$ | $61.8$ | $43$ |

合计 $20418279$ 个盒子、$857.4$ 秒，其中方案一 $2167561$ 个、$83.3$ 秒，方案二 $18250718$ 个、$774.1$ 秒；最大深度是 $43$。表中方案一全部取 $\Theta=\tfrac{29}{64}$，方案二全部取 $\Theta=\tfrac{35}{64}$，$g$ 全部是 $\tfrac{257}{256}$。

**覆盖（精确有理数）。** 把 $[\tfrac{23}{40},\tfrac7{10}]$ 按上表全部矩形的 $c$ 端点切成 $37$ 个小区间 $J$（方案一 $16$ 个，方案二 $21$ 个）。对每个 $J$ 核对：含 $J$ 的矩形里有一组常数 $(\kappa,\Theta,g,\breve x_{\mathrm{lo}})$ 完全相同的矩形，它们的 $L$ 片之并覆盖 $[0,\bar L_J]$，$\bar L_J$ 是这组矩形里最小的 $\bar L$。同一个 $c$ 只用一组常数，所以区域与势函数沿轨道不变。表中 $[0.695,0.6975]$ 那一行只用于 $J=[0.695,0.69625]$：那里 $\bar L=\tfrac{119}8$ 的两片覆盖 $[0,\tfrac{119}{32}]$，$\bar L=\tfrac{929}{64}$ 的四片覆盖 $[\tfrac{929}{256},\tfrac{929}{64}]$，合起来覆盖 $[0,\tfrac{929}{64}]$；两行的 $\kappa,\breve x_{\mathrm{lo}}$ 相同。

**附加条件（精确有理数）。** 每个矩形上核对：

- $\bar L\ge L_Q(c_b)$：记 $r=\bar L+4$，$s=c_b^2$，核对 $12-21s>0$、$2(12-21s)r\ge48-30s$ 与 $f_Q(r,s)\ge0$；于是 $r$ 在二次式 $f_Q(\cdot,s)$ 的对称轴右侧且使它非负，$r\ge r_Q(c_b)$。由 J.5.23 事实 3，段内 $L_Q(c)\le L_Q(c_b)\le\bar L$。
- $c_b^2<\tfrac47$，$\kappa>1$，$g>1$，常数都是二进有理数。
- $1-c_b^2-\kappa(1-c_a)^2>0$（第 8 节的起点）。
- $2c_a-(\kappa-1)(1-c_a)>0$（引理 B）。
- $0<\breve x_{\mathrm{lo}}<c_a$，$b_x\ge0$（引理 M）。

全部通过。最紧的几项是：$\bar L-L_Q(c_b)$ 最小 $1.108\times10^{-4}$（$[0.685,0.69]$ 段，$L_Q(0.69)\approx12.96864$，$\bar L=\tfrac{415}{32}=12.96875$）；$1-c_b^2-\kappa(1-c_a)^2$ 最小 $0.1583125$（$[0.665,0.67]$ 段）；$2c_a-(\kappa-1)(1-c_a)$ 最小 $0.450625$（$[0.63,0.6325]$ 段）；$b_x$ 最小 $2.578\times10^{-4}$（$[0.59,0.595]$ 段）。

**余量。** 实现乙的一个诊断副本只把通过的阈值从零改成正数，其余不变，也在全部 $91$ 个矩形上通过。所以在每个矩形的约束集上：方案一的前两个矩形 $B_{\mathrm I}\ge0.03$，其余 $89$ 个矩形 $B_{\mathrm I}\ge0.05$；全部矩形 $B_{\mathrm{II}}\ge0.03$（方案二只在满足记忆间隙的点上）。$B_{\mathrm I}$ 与 $B_{\mathrm{II}}$ 的余量都在 $\Delta_m>0$ 的点上；$\Delta_m=0$ 的点上验证的是 $A_\Theta\ge0$（方案二同样只在满足记忆间隙的点上）。全部矩形 $B_m>1$。这些余量是计算机辅助的证明，远大于双精度的舍入误差。同一副本还在盒子中心取确定满足全部约束的点，记下方括号的值；这只给出真最小值的上界（`NUM`）。与上面的下界合起来，真最小值在方案一里 $B_{\mathrm I}$ 介于 $0.03$ 与 $0.075$ 之间、$B_{\mathrm{II}}$ 介于 $0.03$ 与 $0.063$ 之间，在方案二里 $B_{\mathrm I}$ 介于 $0.05$ 与 $1.167$ 之间、$B_{\mathrm{II}}$ 介于 $0.03$ 与 $0.073$ 之间；$B_m$ 采样到的最小值在方案一是 $5.5$，在方案二是 $7.8$。

**延伸段的证书。** 有两份实现，都把每个量算成包含真值的区间，都在硬件的向上舍入方式下运行；方括号与判定同上。

- 实现丙：由实现甲改写。$m_-$ 与 $h$ 写成平方，使 $\tilde y=\sqrt{12h\Delta_m}$ 成为光滑函数，中心形式在 $\Delta_m=0$ 附近也可用。
- 实现丁：由实现乙改写，只按证明的文字与定理 U 写成，不看实现丙的代码。

两份都另用下面三条过滤。它们是手工推导，只去掉确定不在约束集里、确定不需要验证 $B_{\mathrm{II}}$ 的点，或只让下界更紧。

- 窗口收缩。$\lambda_+$ 是 $(\lambda-w-3m)(\lambda-1)=4\breve x^2$ 的大根，左边在 $\lambda\ge\max(w+3m,1)$ 上递增；所以对 $\Lambda=\min\bigl(\Lambda_W,\sqrt{\nu\Lambda_W}\bigr)$（只在这里用），$\lambda_+\le\Lambda$ 推出 $w+3m\le\Lambda-4\breve x^2/(\Lambda-1)$。右边对 $\Lambda$ 递增，$\Lambda$ 对 $\breve x$ 递增，所以在盒子上用 $\breve x$ 的上端算 $\Lambda$、用下端算 $4\breve x^2$，得到 $w+3m$ 的上界，用来收缩 $L$ 与 $m_-$。
- 间隙抬高 $L$ 的下端。满足记忆间隙的点上 $\tfrac14L=w-1\ge\breve x^2/c^2+\Gamma(c)/c^2-1$；$\breve x^2/c^2$ 与 $\Gamma(c)/c^2=(1-c^2)^2/\bigl((1+c^2)(1+4c^2)\bigr)$ 都随 $c$ 递减，所以在盒子上取 $\breve x$ 的下端与 $c$ 的上端。只在求 $B_{\mathrm{II}}$ 时用。
- $A_\Theta$ 的间隙下界。$A_\Theta$ 对 $\tfrac14L$ 的导数是 $1+9\Theta c^2\breve x^2/\nu>0$，所以满足记忆间隙的点上 $A_\Theta$ 不小于把 $\tfrac14L$ 换成 $\breve x^2/c^2+\Gamma(c)/c^2-1$ 后的值，它只依赖 $c,\breve x,m_-$。只用于 $\Delta_m$ 的范围含 $0$ 的盒子上 $LA_\Theta/(12\Delta_m)$ 这一项：这一项属于 $B_{\mathrm{II}}$，而 $B_{\mathrm{II}}$ 只在满足记忆间隙的点上要求。

两份实现在下表的全部 $15$ 个矩形上都通过，没有不通过的盒子。所有矩形取 $\Theta=\tfrac{33}{64}$、$g=\tfrac{1025}{1024}$，$L$ 取整段 $[0,W]$；盒数、秒数与最大深度是实现丙的一次单线程运行，只描述这一次运行，不是证明的一部分。

| $c$ 的段 | $\kappa$ | $\breve x_{\mathrm{lo}}$ | $\Lambda_W$ | $W$ | 盒数 | 秒 | 最大深度 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $[0.7,0.71]$ | $\tfrac{15}{4}$ | $\tfrac{21}{32}$ | $\tfrac{23731}{4096}$ | $\tfrac{181}{16}$ | $534824$ | $122$ | $30$ |
| $[0.71,0.72]$ | $\tfrac{17}{4}$ | $\tfrac{171}{256}$ | $\tfrac{23589}{4096}$ | $\tfrac{353}{32}$ | $607950$ | $121$ | $29$ |
| $[0.72,0.73]$ | $\tfrac{17}{4}$ | $\tfrac{87}{128}$ | $\tfrac{11725}{2048}$ | $\tfrac{43}{4}$ | $427530$ | $61$ | $28$ |
| $[0.73,0.74]$ | $\tfrac{17}{4}$ | $\tfrac{177}{256}$ | $\tfrac{23313}{4096}$ | $\tfrac{671}{64}$ | $830302$ | $141$ | $39$ |
| $[0.74,0.745]$ | $\tfrac{17}{4}$ | $\tfrac{45}{64}$ | $\tfrac{5795}{1024}$ | $\tfrac{653}{64}$ | $452908$ | $79$ | $41$ |
| $[0.745,0.75]$ | $\tfrac92$ | $\tfrac{91}{128}$ | $\tfrac{11557}{2048}$ | $\tfrac{643}{64}$ | $359072$ | $62$ | $33$ |
| $[0.75,0.755]$ | $5$ | $\tfrac{183}{256}$ | $\tfrac{23049}{4096}$ | $\tfrac{159}{16}$ | $553918$ | $98$ | $31$ |
| $[0.755,0.76]$ | $5$ | $\tfrac{185}{256}$ | $\tfrac{22985}{4096}$ | $\tfrac{313}{32}$ | $556776$ | $95$ | $43$ |
| $[0.76,0.765]$ | $6$ | $\tfrac{93}{128}$ | $\tfrac{22921}{4096}$ | $\tfrac{619}{64}$ | $811178$ | $124$ | $33$ |
| $[0.765,0.76625]$ | $6$ | $\tfrac{47}{64}$ | $\tfrac{11429}{2048}$ | $\tfrac{609}{64}$ | $742416$ | $118$ | $29$ |
| $[0.76625,0.7675]$ | $6$ | $\tfrac{47}{64}$ | $\tfrac{22843}{4096}$ | $\tfrac{19}{2}$ | $749430$ | $121$ | $31$ |
| $[0.7675,0.76875]$ | $6$ | $\tfrac{47}{64}$ | $\tfrac{22827}{4096}$ | $\tfrac{607}{64}$ | $606132$ | $103$ | $35$ |
| $[0.76875,0.77125]$ | $6$ | $\tfrac{189}{256}$ | $\tfrac{5703}{1024}$ | $\tfrac{603}{64}$ | $1504046$ | $239$ | $33$ |
| $[0.77125,0.7725]$ | $6$ | $\tfrac{189}{256}$ | $\tfrac{5695}{1024}$ | $\tfrac{601}{64}$ | $1565798$ | $254$ | $41$ |
| $[0.7725,0.77375]$ | $6$ | $\tfrac{95}{128}$ | $\tfrac{22765}{4096}$ | $\tfrac{597}{64}$ | $1425424$ | $226$ | $36$ |

合计 $11727704$ 个盒子、$1964$ 秒，最大深度是 $43$。两份实现的源码、这 $15$ 个矩形的运行记录、覆盖与附加条件的精确核对，连同重建与复跑的命令，存在实验仓的一个固定提交里。[第二张表的验证包](https://github.com/the-omega-institute/trureturing-experiments/tree/625bcb93471a4abc40b4fcdf201ddff4470c10fa/experiments/quantum-geometry/archives/klein64-one-cell-high-619-800)

**第三张表。** $[\tfrac{619}{800},\tfrac{39}{40}]$ 再分成 $58$ 个矩形，依次记作 Q001 至 Q058（下表）。方括号、约束集、三条过滤与判定都同上，$L$ 取整段 $[0,W]$；常数按矩形取，$\Theta$ 在 $\tfrac{65}{128}$ 与 $\tfrac{17}{32}$ 之间，$g$ 在 Q001 至 Q046 是 $\tfrac{1025}{1024}$，在 Q047 至 Q058 是 $\tfrac{65537}{65536}$。$\kappa$ 有两个上界：第 8 节的起点要 $1-c_b^2-\kappa(1-c_a)^2>0$，即 $\kappa<(1-c_b^2)/(1-c_a)^2$；引理 B 要 $2c_a-(\kappa-1)(1-c_a)>0$，即 $\kappa<(1+c_a)/(1-c_a)$。由恒等式

$$
\frac{1+c_a}{1-c_a}=\frac{1-c_b^2}{(1-c_a)^2}+\frac{c_b^2-c_a^2}{(1-c_a)^2}
$$

右边第二项因 $c_b>c_a$ 为正，所以前一个上界总是较小，起点的条件推出引理 B 的条件（手工推导）。表中的 $\kappa$ 都是整数，在前一个上界之下，与它之比在 $0.895$ 与 $0.9991$ 之间（精确计算）；矩形宽 $\tfrac1{25600}$（Q046）到 $\tfrac1{100}$ 不等；表中的 $\Theta$ 都是 $\tfrac1{2048}$ 的整数倍。

两份实现在全部 $58$ 个矩形上都通过。实现丁在每个矩形上整个运行一次，表中的盒数是它的单线程运行，合计 $2828622$ 个盒子、$144.4$ 秒，最大深度是 $59$；这些数只描述这一次运行，不是证明的一部分。实现丙按固定的尺度 $0.05$ 计 $c$ 的相对宽度，其余变量按初始盒的宽度计，只在 $c$ 的相对宽度最大时才切 $c$；矩形宽至多 $\tfrac1{100}$，所以在整个矩形上它几乎不切 $c$，常会停在深度上限而不通过；因此它在每个矩形上按 $c$ 切片运行，$L$ 不切，常数取所在矩形的，共 $303$ 片，最窄的片宽是所在矩形宽的 $\tfrac1{64}$。每一片都通过，合计 $13061130$ 个盒子、$3722$ 秒。整个矩形上的不通过停在深度上限处，不是反例；切片的覆盖用精确有理数核对：每个矩形的各片首尾相接，并起来就是这个矩形。

| 矩形 | $c$ 的段 | $\kappa$ | $\Theta$ | $g$ | $\breve x_{\mathrm{lo}}$ | $\Lambda_W$ | $W$ | 实现丁的盒数 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Q001 | $[0.77375,0.77625]$ | $7$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{95}{128}$ | $\tfrac{11375}{2048}$ | $\tfrac{149}{16}$ | $16612$ |
| Q002 | $[0.77625,0.78125]$ | $7$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{191}{256}$ | $\tfrac{22719}{4096}$ | $\tfrac{591}{64}$ | $15722$ |
| Q003 | $[0.78125,0.79125]$ | $7$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac34$ | $\tfrac{11329}{2048}$ | $\tfrac{585}{64}$ | $18850$ |
| Q004 | $[0.79125,0.80125]$ | $8$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{195}{256}$ | $\tfrac{11269}{2048}$ | $\tfrac{71}{8}$ | $49484$ |
| Q005 | $[0.80125,0.81125]$ | $8$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{99}{128}$ | $\tfrac{5605}{1024}$ | $\tfrac{69}{8}$ | $25006$ |
| Q006 | $[0.81125,0.82125]$ | $9$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{201}{256}$ | $\tfrac{22305}{4096}$ | $\tfrac{67}{8}$ | $47426$ |
| Q007 | $[0.82125,0.83125]$ | $9$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{51}{64}$ | $\tfrac{1387}{256}$ | $\tfrac{519}{64}$ | $28576$ |
| Q008 | $[0.83125,0.84125]$ | $10$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{207}{256}$ | $\tfrac{22081}{4096}$ | $\tfrac{63}{8}$ | $33608$ |
| Q009 | $[0.84125,0.85125]$ | $10$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{209}{256}$ | $\tfrac{5493}{1024}$ | $\tfrac{491}{64}$ | $36826$ |
| Q010 | $[0.85125,0.86125]$ | $11$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{53}{64}$ | $\tfrac{21865}{4096}$ | $\tfrac{475}{64}$ | $36480$ |
| Q011 | $[0.86125,0.87125]$ | $12$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{215}{256}$ | $\tfrac{85}{16}$ | $\tfrac{459}{64}$ | $35706$ |
| Q012 | $[0.87125,0.88125]$ | $13$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{109}{128}$ | $\tfrac{21657}{4096}$ | $\tfrac{111}{16}$ | $74090$ |
| Q013 | $[0.88125,0.89125]$ | $14$ | $\tfrac{135}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{55}{64}$ | $\tfrac{5389}{1024}$ | $\tfrac{27}{4}$ | $165154$ |
| Q014 | $[0.89125,0.89625]$ | $16$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{223}{256}$ | $\tfrac{21457}{4096}$ | $\tfrac{417}{64}$ | $27308$ |
| Q015 | $[0.89625,0.90125]$ | $17$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac78$ | $\tfrac{669}{128}$ | $\tfrac{205}{32}$ | $28746$ |
| Q016 | $[0.90125,0.90625]$ | $18$ | $\tfrac{17}{32}$ | $\tfrac{1025}{1024}$ | $\tfrac{113}{128}$ | $\tfrac{21359}{4096}$ | $\tfrac{401}{64}$ | $36304$ |
| Q017 | $[0.90625,0.91125]$ | $19$ | $\tfrac{135}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{227}{256}$ | $\tfrac{21311}{4096}$ | $\tfrac{395}{64}$ | $37620$ |
| Q018 | $[0.91125,0.91625]$ | $20$ | $\tfrac{67}{128}$ | $\tfrac{1025}{1024}$ | $\tfrac{57}{64}$ | $\tfrac{21263}{4096}$ | $\tfrac{389}{64}$ | $59126$ |
| Q019 | $[0.91625,0.92125]$ | $21$ | $\tfrac{67}{128}$ | $\tfrac{1025}{1024}$ | $\tfrac{115}{128}$ | $\tfrac{663}{128}$ | $\tfrac{95}{16}$ | $69894$ |
| Q020 | $[0.92125,0.92375]$ | $23$ | $\tfrac{67}{128}$ | $\tfrac{1025}{1024}$ | $\tfrac{231}{256}$ | $\tfrac{21169}{4096}$ | $\tfrac{375}{64}$ | $23068$ |
| Q021 | $[0.92375,0.92625]$ | $24$ | $\tfrac{67}{128}$ | $\tfrac{1025}{1024}$ | $\tfrac{29}{32}$ | $\tfrac{10573}{2048}$ | $\tfrac{185}{32}$ | $18008$ |
| Q022 | $[0.92625,0.93125]$ | $24$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{29}{32}$ | $\tfrac{21123}{4096}$ | $\tfrac{369}{64}$ | $187464$ |
| Q023 | $[0.93125,0.93375]$ | $27$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{117}{128}$ | $\tfrac{21077}{4096}$ | $\tfrac{45}{8}$ | $50272$ |
| Q024 | $[0.93375,0.93625]$ | $28$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{117}{128}$ | $\tfrac{10527}{2048}$ | $\tfrac{179}{32}$ | $45872$ |
| Q025 | $[0.93625,0.93875]$ | $29$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{235}{256}$ | $\tfrac{21031}{4096}$ | $\tfrac{177}{32}$ | $40018$ |
| Q026 | $[0.93875,0.94]$ | $30$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{59}{64}$ | $\tfrac{1313}{256}$ | $\tfrac{349}{64}$ | $17172$ |
| Q027 | $[0.94,0.94125]$ | $31$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{59}{64}$ | $\tfrac{20997}{4096}$ | $\tfrac{349}{64}$ | $25002$ |
| Q028 | $[0.94125,0.9425]$ | $32$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{59}{64}$ | $\tfrac{10493}{2048}$ | $\tfrac{87}{16}$ | $33716$ |
| Q029 | $[0.9425,0.94375]$ | $33$ | $\tfrac{133}{256}$ | $\tfrac{1025}{1024}$ | $\tfrac{237}{256}$ | $\tfrac{10487}{2048}$ | $\tfrac{43}{8}$ | $43410$ |
| Q030 | $[0.94375,0.94625]$ | $33$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{237}{256}$ | $\tfrac{20963}{4096}$ | $\tfrac{43}{8}$ | $137954$ |
| Q031 | $[0.94625,0.94875]$ | $34$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{119}{128}$ | $\tfrac{20941}{4096}$ | $\tfrac{339}{64}$ | $117080$ |
| Q032 | $[0.94875,0.95]$ | $37$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{119}{128}$ | $\tfrac{10459}{2048}$ | $\tfrac{169}{32}$ | $52058$ |
| Q033 | $[0.95,0.95125]$ | $37$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{20907}{4096}$ | $\tfrac{167}{32}$ | $37326$ |
| Q034 | $[0.95125,0.951875]$ | $39$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{653}{128}$ | $\tfrac{333}{64}$ | $28218$ |
| Q035 | $[0.951875,0.9525]$ | $39$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{20891}{4096}$ | $\tfrac{333}{64}$ | $21628$ |
| Q036 | $[0.9525,0.953125]$ | $40$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{20885}{4096}$ | $\tfrac{333}{64}$ | $26626$ |
| Q037 | $[0.953125,0.95375]$ | $41$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{239}{256}$ | $\tfrac{20879}{4096}$ | $\tfrac{83}{16}$ | $51874$ |
| Q038 | $[0.95375,0.954375]$ | $41$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{10437}{2048}$ | $\tfrac{329}{64}$ | $23976$ |
| Q039 | $[0.954375,0.955]$ | $42$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{5217}{1024}$ | $\tfrac{329}{64}$ | $39446$ |
| Q040 | $[0.955,0.9553125]$ | $43$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{20863}{4096}$ | $\tfrac{41}{8}$ | $58130$ |
| Q041 | $[0.9553125,0.955625]$ | $43$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{5215}{1024}$ | $\tfrac{41}{8}$ | $29206$ |
| Q042 | $[0.955625,0.95578125]$ | $43$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{20857}{4096}$ | $\tfrac{41}{8}$ | $23172$ |
| Q043 | $[0.95578125,0.9559375]$ | $44$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{2607}{512}$ | $\tfrac{41}{8}$ | $109580$ |
| Q044 | $[0.9559375,0.95625]$ | $44$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{20855}{4096}$ | $\tfrac{41}{8}$ | $70882$ |
| Q045 | $[0.95625,0.95640625]$ | $44$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{5213}{1024}$ | $\tfrac{41}{8}$ | $30018$ |
| Q046 | $[0.95640625,0.9564453125]$ | $44$ | $\tfrac{33}{64}$ | $\tfrac{1025}{1024}$ | $\tfrac{15}{16}$ | $\tfrac{20851}{4096}$ | $\tfrac{41}{8}$ | $25372$ |
| Q047 | $[0.9564453125,0.9589453125]$ | $42$ | $\tfrac{525}{1024}$ | $\tfrac{65537}{65536}$ | $\tfrac{121}{128}$ | $\tfrac{10425}{2048}$ | $\tfrac{161}{32}$ | $48862$ |
| Q048 | $[0.9589453125,0.9614453125]$ | $44$ | $\tfrac{1047}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{243}{256}$ | $\tfrac{5207}{1024}$ | $\tfrac{317}{64}$ | $131020$ |
| Q049 | $[0.9614453125,0.9626953125]$ | $49$ | $\tfrac{1047}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{61}{64}$ | $\tfrac{10403}{2048}$ | $\tfrac{313}{64}$ | $28782$ |
| Q050 | $[0.9626953125,0.9651953125]$ | $49$ | $\tfrac{1045}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{61}{64}$ | $\tfrac{5199}{1024}$ | $\tfrac{39}{8}$ | $162582$ |
| Q051 | $[0.9651953125,0.9664453125]$ | $54$ | $\tfrac{1045}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{245}{256}$ | $\tfrac{10387}{2048}$ | $\tfrac{77}{16}$ | $29260$ |
| Q052 | $[0.9664453125,0.9676953125]$ | $56$ | $\tfrac{1045}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{245}{256}$ | $\tfrac{20763}{4096}$ | $\tfrac{307}{64}$ | $24852$ |
| Q053 | $[0.9676953125,0.9689453125]$ | $58$ | $\tfrac{1045}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{245}{256}$ | $\tfrac{1297}{256}$ | $\tfrac{153}{32}$ | $24498$ |
| Q054 | $[0.9689453125,0.9701953125]$ | $60$ | $\tfrac{1043}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{245}{256}$ | $\tfrac{20741}{4096}$ | $\tfrac{153}{32}$ | $28476$ |
| Q055 | $[0.9701953125,0.9714453125]$ | $63$ | $\tfrac{1043}{2048}$ | $\tfrac{65537}{65536}$ | $\tfrac{123}{128}$ | $\tfrac{20731}{4096}$ | $\tfrac{151}{32}$ | $26520$ |
| Q056 | $[0.9714453125,0.9726953125]$ | $66$ | $\tfrac{521}{1024}$ | $\tfrac{65537}{65536}$ | $\tfrac{123}{128}$ | $\tfrac{1295}{256}$ | $\tfrac{301}{64}$ | $26740$ |
| Q057 | $[0.9726953125,0.9739453125]$ | $68$ | $\tfrac{65}{128}$ | $\tfrac{65537}{65536}$ | $\tfrac{123}{128}$ | $\tfrac{20709}{4096}$ | $\tfrac{301}{64}$ | $59454$ |
| Q058 | $[0.9739453125,0.975]$ | $72$ | $\tfrac{65}{128}$ | $\tfrac{65537}{65536}$ | $\tfrac{247}{256}$ | $\tfrac{10349}{2048}$ | $\tfrac{297}{64}$ | $28490$ |

第三张表的两份实现、运行记录与精确核对，连同重建与复跑的命令，以及第 8 节末的数值实验，存在实验仓的一个固定提交里。[第三张表的验证包](https://github.com/the-omega-institute/trureturing-experiments/tree/cfd240217bc3567614170f33eed2702eacf22cb3/experiments/quantum-geometry/archives/klein64-one-cell-high-39-40)

**覆盖（精确有理数）。** 第二张表的 $15$ 段与第三张表的 $58$ 段依次首尾相接，覆盖 $[\tfrac7{10},\tfrac{39}{40}]$，没有缺口；延伸段的小区间 $J$ 就是这 $73$ 段，同一个 $c$ 只用一组常数。$c=\tfrac7{10}$ 同时属于第一张表的最后一段与第二张表的第一段，$c=\tfrac{619}{800}$ 同时属于第二张表的最后一段与第三张表的第一段；在这两处，两组常数都可以用。

**附加条件（精确有理数）。** 每个矩形上核对：

- $\Lambda_W>5$，$\omega_{c_a}(1/\Lambda_W)\ge0$（第 3 节末），$W\ge4(\Lambda_W-1-3\breve x_{\mathrm{lo}})$（第 4 节）。
- $\kappa>1$，$g>1$，$\Theta>0$，常数都是二进有理数。
- $1-c_b^2-\kappa(1-c_a)^2>0$，$2c_a-(\kappa-1)(1-c_a)>0$，$0<\breve x_{\mathrm{lo}}<c_a$，$b_x\ge0$，用处同上。
- $\breve x_{\mathrm{lo}}\ge\tfrac38c_b$（实现丙的一种盒子收缩要用）。

延伸段不用 $\bar L\ge L_Q(c_b)$ 与 $c_b^2<\tfrac47$。全部通过。第二张表里最紧的几项是：$\omega_{c_a}(1/\Lambda_W)$ 最小 $19614804183/538573368653120000\approx3.64\times10^{-8}$（$[0.77125,0.7725]$ 段）；$W-4(\Lambda_W-1-3\breve x_{\mathrm{lo}})$ 最小 $\tfrac3{1024}$（$[0.7725,0.77375]$ 段）；$1-c_b^2-\kappa(1-c_a)^2$ 最小 $0.069175$，$2c_a-(\kappa-1)(1-c_a)$ 最小 $0.32$（都在 $[0.76,0.765]$ 段）；$b_x$ 最小 $0.0134$（$[0.7,0.71]$ 段）。第三张表里最紧的几项是：$\omega_{c_a}(1/\Lambda_W)$ 最小 $7225433892651/194598161908976518144\approx3.71\times10^{-8}$（Q037，那里 $\Lambda_W-1/U_c(c_a)\approx4.9\times10^{-7}$）；$\Lambda_W-5$ 最小 $\tfrac{109}{2048}$（Q058）；$W-4(\Lambda_W-1-3\breve x_{\mathrm{lo}})$ 最小 $0$（Q007，取等号，条件允许）；$1-c_b^2-\kappa(1-c_a)^2$ 最小 $\tfrac{32373}{655360000}\approx4.94\times10^{-5}$（Q056）；$2c_a-(\kappa-1)(1-c_a)$ 最小 $\tfrac{13}{1280}$（Q043）；$c_a-\breve x_{\mathrm{lo}}$ 最小 $\tfrac{209}{25600}$，$b_x$ 最小 $0.00778$（都在 Q051）。

第三张表从 Q011 起含 $c>\tfrac{\sqrt3}2$ 的点，这里必须用引理 M 不限 $c$ 的形式：第 4 节 (i) 的证明在 $\breve x>c$ 一段把导数的分子写成 $4x^2(x^2-c^2)+3x^2+6c^2x+c^2$，它对 $x>c$ 为正，不要求 $3-4c^2\ge0$。其余引理、$E_{\mathrm{II}}$ 的下界与定理 U 都不限 $c$ 的范围；带 $c$ 的范围的只有 J.5.23 事实 3（$c<\sqrt{4/7}$），它只给 $c\le\tfrac7{10}$ 的窗口用（手工推导）。

**余量与共同弱点。** 实现丁的一个副本只把通过的阈值从零改成 $0.07$，也在第二张表的全部 $15$ 个矩形上通过；所以这 $15$ 个矩形的约束集上 $B_{\mathrm I}\ge0.07$，$B_{\mathrm{II}}\ge0.07$（只在满足记忆间隙、$\Delta_m>0$ 的点上），这是计算机辅助的证明；第三张表的矩形没有做这样的余量证书。两份实现的方括号代码分别取自实现甲与实现乙，而这两份按同一份文字写成，所以本页的式子若有转录错误，两份都会继承。叶子没有用精确有理数重算；附加条件与覆盖是用精确有理数核对的。第三张表的两份运行有同样的弱点：方括号的代码同上，叶子也没有用精确有理数重算；其中 Q037 离定理 U 的界最近，它的 $\Lambda_W$ 只比 $1/U_c(c_a)$ 大约 $4.9\times10^{-7}$，所以它完全依赖定理 U 的精确陈述。

**变异检验（`NUM`）。** 实现丁的副本，各改一处：去掉 (W2)，$15$ 个矩形里 $9$ 个不通过；去掉记忆间隙，$7$ 个不通过、$2$ 个通过、其余 $6$ 个在限时内没有跑完；取 $\Theta=\tfrac{29}{64}$ 或 $\kappa=2$，$15$ 个都不通过。前两种各在变异后证书的约束集里找到一个顶点态，从矩阵用五十位精度重算，下一拍的八格取对抗的选择：去掉 (W2) 的态在 $c=0.745$，满足 (W1)（$\lambda_{\max}=5.426<\Lambda_W=5.659$），而 $\nu\Lambda_W-\lambda_{\max}^2=-4.28$，$\Psi'/\Psi-g=-8.09\times10^{-3}$；去掉间隙的态在 $c=0.73$，违反记忆间隙 $0.024$（它只满足 (W2) 的 $\lambda_+$ 形式，矩阵的 $\lambda_{\max}^2$ 比 $\nu\Lambda_W$ 大 $1.6\times10^{-6}$），$\Psi'/\Psi-g=-1.06\times10^{-3}$。后两种从 $[0.7,0.71]$ 上不通过的盒子里取的点，重算得 $-1.36\times10^{-7}$ 与 $-4.19\times10^{-5}$。这些态是否可达没有判定。

## 定理的证明

设 $\tfrac{23}{40}\le c\le\tfrac{39}{40}$，$\mathsf z_0>4$，八格是任意一列这样的八格。取第 7 节的一个含 $c$ 的小区间 $J$（$c$ 落在两个小区间的公共端点时任取一个；$c=\tfrac7{10}$ 时可取第一张表的，也可取延伸段的）与覆盖规则给出的那组矩形，常数取这组的值，同一个 $c$ 只用这一组。反设第一份不胜出。$J\subseteq[\tfrac{23}{40},\tfrac7{10}]$ 时 $c<\sqrt{4/7}$，由 J.5.23 事实 3 与附加条件，对每个 $n\ge0$ 有 $L_n\le L_Q(c)\le\bar L_J$；所以只要 $L_n\ge0$，$L_n$ 就落在这组的某个矩形的 $L$ 片里，并且 $L_{n+1}$ 不超过那个矩形的 $\bar L$。$J$ 在延伸段时，由第 3 节末，每个 $\mathsf S_n$ 满足 (W1)(W2)。

**起点。** $L_0=\mathsf z_0-4>0$。$\mathsf S_0$ 的三块是 $A_0=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top})$、$\boldsymbol\beta_0=c\,\mathbf a_0$ 与 $\mathbf f_5\mathbf f_5^{\!\top}$，所以 $\breve x_0=\tfrac c2\sqrt{\mathsf z_0}>c\ge c_a>\breve x_{\mathrm{lo}}$，$\mathbf e=\mathbf a_0/\lvert\mathbf a_0\rvert$。记 $\pi_k=(\mathbf f_k^{\!\top}\mathbf e)^2$（第 $0$ 拍的八格，$k\le4$）。由 J.5.23 第 8 节，$X_0=\tfrac14c\,\mathsf z_0T_{\mathbf e}+\varepsilon\Delta_0$，$Q_0=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2$，$\tilde y_0\le\varepsilon\lVert\Delta_0\rVert$。

- $\mathbf e^{\!\top}\Delta_0\mathbf e=\mathsf z_0\bigl(\sum_k\pi_k^2-\tfrac14\bigr)\ge0$（$\sum_k\pi_k=1$），所以 $3m_0=\mathbf e^{\!\top}X_0\mathbf e\ge\tfrac34c\,\mathsf z_0$，$m_0-\breve x_0\ge\tfrac c4\bigl(\mathsf z_0-2\sqrt{\mathsf z_0}\bigr)>0$。
- $Q_0-\kappa\tilde y_0^2\ge\tfrac34c^2\mathsf z_0L_0+(1-c^2-\kappa\varepsilon^2)\lVert\Delta_0\rVert^2\ge0$，因为 $1-c^2-\kappa\varepsilon^2\ge1-c_b^2-\kappa(1-c_a)^2>0$。

所以 $\mathsf S_0\in\mathcal O$，$\Psi_0=L_0+\Theta Q_0\ge L_0>0$。

**归纳。** 方案一：设 $\mathsf S_n\in\mathcal O$；由引理 A（取 $L_n$ 所在的矩形），$\mathsf S_{n+1}\in\mathcal O$，$\Psi_{n+1}\ge g\Psi_n$。所以对每个 $n\ge0$，$\mathsf S_n\in\mathcal O$，$\Psi_n\ge g^n\Psi_0$。方案二与延伸段：由引理 A′ 的 (1)（延伸段用引理 A″ 的 (1)），同样对每个 $n\ge0$ 有 $\mathsf S_n\in\mathcal O$；由 (2)，$n\ge1$ 时 $\Psi_{n+1}\ge g\Psi_n$。由 (F1) 与 $Q_0\ge0$，$\nu_0L_1=2L_0+\tfrac14L_0^2+Q_0>0$，又 $Q_1\ge0$，所以 $\Psi_1\ge L_1>0$，$n\ge1$ 时 $\Psi_n\ge g^{n-1}\Psi_1$。

**矛盾。** 在 $c\le\tfrac7{10}$ 的段上，由 (F1) 与 $L_{n+1}\le L_Q(c)$，$Q_n=L_{n+1}\nu_n-2L_n-\tfrac14L_n^2\le L_Q(c)\,\nu_n$；由引理 C，$\nu_n=1+\breve u_n\le1+c^2\mathsf z_n\le1+c^2(4+L_Q(c))$。所以

$$
\Psi_n\ \le\ L_Q(c)+\Theta\,L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr),
$$

$\Psi_n$ 有界。在延伸段上，由第 4 节的延伸段的约束，$L_n,L_{n+1}\le W$，同样 $Q_n\le W\nu_n$，$\nu_n\le1+c^2(4+W)$，所以 $\Psi_n\le W+\Theta W\bigl(1+c^2(4+W)\bigr)$，也有界。这两个上界都不含 $g$；而 $g>1$（附加条件；第三张表的 $g$ 按矩形取，同一个 $c$ 只用一个），由归纳的结论 $\Psi_n\to\infty$，矛盾。所以反设不成立：$J\subseteq[\tfrac{23}{40},\tfrac7{10}]$ 时某一拍 $\mathsf z_n>r_Q(c)$，由 J.5 结论 8 第 3 条，第一份胜出；$J$ 在延伸段时某一拍 $U(\rho_n)<U_c(c)$，由定理 U，第一份胜出。∎

$g=\tfrac{257}{256}$ 很接近 $1$（延伸段的 $\tfrac{1025}{1024}$ 与 $\tfrac{65537}{65536}$ 更接近），这个论证给出的出窗口所需拍数的上界很差。下表是对抗搜索的结果（`NUM`）：从 $\mathsf z_0>4$ 的纯初态出发，搜索变量是 $\mathsf z_0$、$\Pi_1v$ 的方向与十二拍里每一拍的第一份的基（单位阵或 $4\times4$ 阿达马基乘一个反对称阵的指数）；对每个目标分别做带约束的爬山，多次重启，每个目标约三十秒，共三十个任务；目标都在窗口里取最小值，$\kappa,\Theta,\breve x_{\mathrm{lo}}$ 取 $c$ 所在段的值；最差的点用五十位精度从矩阵重算，与浮点值一致到所显示的位数。

| $c$ | $\Psi'/(g\Psi)-1$ | $c^2w-\breve x^2-\Gamma(c)$ | $(Q-\kappa\tilde y^2)/Q$ | $\breve x-\breve x_{\mathrm{lo}}$ | (C3) 的余量 | $m-\breve x$ |
| --- | --- | --- | --- | --- | --- | --- |
| $0.58$ | $0.2066$ | $1.437\times10^{-3}$ | $0.3382$ | $4.91\times10^{-3}$ | $0.2441$ | $3.97\times10^{-7}$ |
| $0.63$ | $0.1731$ | $9.47\times10^{-4}$ | $0.2765$ | $5.69\times10^{-3}$ | $0.2335$ | $3.50\times10^{-7}$ |
| $0.66$ | $0.2031$ | $7.05\times10^{-4}$ | $0.3471$ | $1.50\times10^{-2}$ | $0.2247$ | $3.21\times10^{-7}$ |
| $0.69$ | $0.1695$ | $5.04\times10^{-4}$ | $0.3351$ | $6.26\times10^{-3}$ | $0.2142$ | $8.20\times10^{-8}$ |
| $0.70$ | $0.1676$ | $4.47\times10^{-4}$ | $0.3382$ | $6.62\times10^{-3}$ | $0.2103$ | $7.94\times10^{-8}$ |

都为正。$c=0.70$ 的 $c^2w-\breve x^2-\Gamma(c)$ 的最小值 $4.47\times10^{-4}$ 与第 3 节区域里的例子的差 $0.029344-0.028897$ 一致。这个搜索的规模有限：十二拍、每个目标约三十秒、五个 $c$；它不说明更强的对手也找不到更小的值。

第二张表这一段另做了一次对抗搜索（`NUM`）。态取 $(cM+\varepsilon\operatorname{diag}M)/o_5$，$M\succeq0$ 任意，按第 3 节的分块式写，要求它在 $\mathcal O$ 里、按真的 $\lambda_{\max}$ 满足 (W1)(W2)、满足记忆间隙；对 $M$ 与这一拍、下一拍的八格联合爬山，起点取纯初态轨道上的态，再推向约束的各个边界；最终点用五十位精度从矩阵重算。在 $c=0.70,0.74,0.77,0.77375$ 上没有找到 $\Psi'<g\Psi$ 或离开 $\mathcal O$ 的点，$\Psi'/\Psi-g$ 的最小值依次是 $0.0616,0.0422,0.0232,0.0220$。这些态的 $\lambda_{\max}$ 只到约 $4.5$；只要求 (W1) 时，$\lambda_{\max}$ 能到 $\Lambda_W$，最小值仍在 $0.022$ 到 $0.032$ 之间。搜索是爬山，不排除更小的值。

第三张表这一段也做了同样的对抗搜索（`NUM`）：在 $c=0.80,0.90,0.95,0.97$ 上取所在矩形的常数（$c=0.95$ 取 Q033 的），$160$ 个终点都用五十位精度从矩阵重算，没有找到 $\Psi'<g\Psi$ 或离开 $\mathcal O$ 的点，$\Psi'/\Psi-g$ 的最小值依次是 $0.0357,0.0188,0.00978,0.00658$；搜索是爬山，不排除更小的值。把 $\kappa$ 取成上界的约一半时（Q001、Q030、Q058 上取 $3$、$16$、$36$），实现丙在所试的范围（Q001 整个矩形，Q030 与 Q058 的第一片）上都停在深度上限处不通过，同样的搜索在 $c=0.80$（$\kappa$ 由 $8$ 改为 $4$）与 $c=0.97$（由 $60$ 改为 $31$）找到满足全部约束（含 (W1)(W2) 与记忆间隙）而 $\Psi'<g\Psi$ 的态，五十位重算的 $\Psi'/\Psi-g$ 是 $-0.026$ 与 $-0.0059$；这是约束集上的反例，能否由轨道达到没有判定。

## 尚未证明的部分

- 这个模型里 $\tfrac9{20}<c<\tfrac{23}{40}$。本页与 J.5.23 都没有证明。数值上（`NUM`），方案一的方括号在 $[0.5725,0.575]$ 上对所试的每个 $\kappa$ 都有 $B_{\mathrm I}\le-0.03$ 的点；把引理 B 对八格的放宽换成更紧的一种（八格只通过两个数影响 $E_{\mathrm I}$，这两个数落在一个椭圆里；这条引理是手工推导，没有进证书），$B_{\mathrm I}$ 的数值最小值在 $c=0.555$ 是 $-0.015$，在 $c=0.56$ 是 $+0.087$，没有做成证书。再往下有一个形状上的障碍：在 $c=\tfrac12$，$\mathcal O$ 这种形状的区域不前向不变。例如 $\kappa=2$，$L=0$，$\breve x=\tfrac38$，$m_-=0.07$，$h=0.999$，$\mathbf r=0$，$\hat\mu=1$ 的态有 $Q-\kappa\tilde y^2=6.9\times10^{-4}>0$、$\lambda_{\min}(A-\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top})=0.216$，有一组八格使 (C1) 成立（最小本征值 $0.108$），(C2) 的四个余量是 $0.108,0.216,0.810,0.875$，记忆间隙是 $0.109>\Gamma(\tfrac12)=0.0563$；但对某一组八格，一拍之后 $Q'-\kappa\tilde y'^2=-0.01776$（五十位精度从矩阵重算）；$\kappa$ 取 $1.6$、$1.8$、$2.2$、$2.5$ 时在同一族态上也为负，把 $L$ 换成 $0.04$（$w=1.01$）时，对某一组八格是 $-0.0105$。这个态是否可达没有定论：它满足上面列出的 (C1)、(C2) 与记忆间隙，而数值上（`NUM`）从纯初态出发的轨道没有到达它附近。所以 $c$ 接近 $\tfrac12$ 时，看来要换区域的形状，而不只是换界。
- 完整模型。对手每一拍任取两份各自的基时，纯态的门槛恰为 $\tfrac15$ 只在 $0<c\le\tfrac38$（J.5.24）与 $0<1-c\le\tfrac1{40}$（J.5.20 定理 P⁺）上证明了；$\tfrac38<c<\tfrac{39}{40}$ 上仍没有证明（J.5.16 第 9 节），本页的段也不例外。本页用到第二份的块是 $\mathbf f_5\mathbf f_5^{\!\top}$ 的倍数：引理 C 的舒尔补里 $o_5$ 是一个数，跨叶块是一个向量 $\boldsymbol\beta$，坐标由 $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$ 定出；第二份摊开时，这些都要换成 J.5.22 第 3 至 5 节那样的处理。
