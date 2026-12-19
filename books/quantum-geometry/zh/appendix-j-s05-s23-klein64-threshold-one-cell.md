# J.5.23 第二份只占一格时保留率到 $\tfrac9{20}$ 的纯态门槛 {#sec-klein64-threshold-one-cell}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 9 节的猜想是：纯态的 $\gamma_2<\tfrac15$ 时第一份胜出。对手每一拍任取按份分开的八格时，它在 $0<c\le\tfrac38$（[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 证明了 $0<c\le\tfrac1{10}$，[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 以计算机辅助的证明给出 $0<c\le\tfrac38$）与 $0<1-c\le\tfrac1{40}$（[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one) 定理 P⁺）上已经证明，$\tfrac38<c<\tfrac{39}{40}$ 上没有证明。本页看一个更窄的对手：纯初态在第二份的分量落在一格 $\mathbf f_5$ 上，并且对手每一拍取的第二份的基都含 $\mathbf f_5$；这时第二份的块一直是 $\mathbf f_5\mathbf f_5^{\!\top}$ 的倍数，对手实际上只选第一份的基。这是对对手的限制，不是完整模型的结论：完整模型里对手也任取第二份的基，第二份的块可以摊开，本页的论证不覆盖它。这个模型是 J.5.22 第 1 节所说的约化情形，所以它在 $0<c\le\tfrac1{10}$ 上的结论已由 J.5.22 给出，在 $0<c\le\tfrac38$ 上也由 J.5.24 给出；本页的模型更窄，范围更宽：$0<c\le\tfrac9{20}$ 时，在这个模型里，$0<\gamma_2<\tfrac15$ 的纯初态使第一份对每一列这样的八格胜出（第 1 节的定理）；$\tfrac15\le\gamma_2<1$ 时，对手每一拍取同一组这样的八格就能使第一份不胜出（J.5.16 第 7 节推论 F），所以在这个模型里纯态的门槛恰为 $\tfrac15$（第 1 节的推论）。证明沿用 J.5.22 的势函数论证：反设第一份不胜出，J.5 结论 8 第 3 条把每一拍的权重之比关进窗口 $(4,r_Q(c)]$；势函数在窗口里每拍至少乘上一个常数 $g>1$，又在窗口里有界，两者矛盾。$c\le\tfrac7{20}$ 时势函数是 $\mathcal V=L+bQ-kc^2\breve x\tilde y^2$，$b,k$ 是常数；$\tfrac7{20}\le c\le\tfrac{21}{50}$ 时取两条势函数的较小者 $\mathcal P=\min(\mathcal P_{\mathrm A},\mathcal P_{\mathrm B})$，其中 $Q$ 的系数 $b$ 随 $w$ 与 $\breve x$ 变化，储能项在 $\tilde y=\ell\breve x$ 处截平，$Q$ 超过 $\breve x^2$ 的部分按较小的系数 $b_{\mathrm B}$ 计入（第 5 节）；$\tfrac{21}{50}\le c\le\tfrac9{20}$ 时势函数是 $\mathcal U=L+bQ-kc^2\breve x\min(\tilde y^2,\ell^2\breve x^2)$，其中 $b$ 是 $\breve x$ 的分段线性函数，不再取两条势函数的较小者；它的一拍差写成恒等式，阻尼项用记忆不等式在 $R_\perp$ 的特征基里给出的约束来估计（第 3、5 节）。与 J.5.22 不同，坐标以第一份在跨叶方向 $\mathbf e$ 上的分量 $m=\tfrac13\mathbf e^{\!\top}X\mathbf e$ 定出（第 3 节），下一拍的展开因此是精确的恒等式；一拍不等式最后化成一组标量不等式，它们在 $c\le\tfrac7{20}$ 的三组常数、五段保留率上、$\tfrac7{20}\le c\le\tfrac{21}{50}$ 的两段上与 $\tfrac{21}{50}\le c\le\tfrac9{20}$ 的两段上用区间算术加二分细分逐盒验证（第 7 节）。对 J.5.16 末节的猜想而言，本页只在这个更窄的对手下证明了它在 $0<c\le\tfrac9{20}$ 上的类比：门序列在换标架的那一拍给出的第二份的基不含 $\mathbf f_5$，所以门序列一般不是这个模型的特例；完整模型在 $\tfrac38<c<\tfrac{39}{40}$ 上仍是猜想（第 9 节）。在本页的约化模型里，[J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 证明了 $\tfrac{23}{40}\le c\le\tfrac{619}{800}$ 上门槛也恰为 $\tfrac15$（计算机辅助的证明）；这个模型在 $\tfrac9{20}<c<\tfrac{23}{40}$ 与 $\tfrac{619}{800}<c<\tfrac{39}{40}$ 上仍没有证明（第 9 节）。

证据。定理是计算机辅助的证明。它的结构，即事实 1 至 5、引理 4 至 6、引理 4′、6′、引理 W 与它的推论、引理 E、D、P、6X 与第 8 节的论证，是手工推导；引理 1、2、3 与引理 2′ 的第一式是恒等式（引理 2′ 的下界由它推出），手工推导，另用符号计算核对（精确计算：$\mathbf e$ 取第一个坐标向量，$\mathbf r$ 取 $\mathbf e$ 的正交补里的一般向量，引理 3 里取沿一个坐标方向的向量，因为那里所有的量在固定 $\mathbf e$ 的转动下不变；$R_\perp$ 取 $\mathbf e$ 的正交补上一般的迹为零的对称阵；引理 2′ 另在 $R_\perp$ 的特征基里核对；事实 5 与引理 4′ 的代数整理也逐项核对；残差全为零）；引理 E 是恒等式，另在 $40$ 个随机的态上用五十位精度从矩阵核对，残差不超过 $4.4\times10^{-47}$；引理 D 的 (D3) 用到的 $\lVert Z\rVert^2$、$\mathbf e'^{\!\top}Z\mathbf e'$ 与 $\mathcal K$ 在 $R_\perp$ 的特征基里的顶点式另用符号计算核对，残差全为零。剩下的标量不等式组（第 7 节）用区间算术加二分细分验证，分三部分。$0\le c\le\tfrac7{20}$ 用势函数 $\mathcal V$、三组常数、五段，有两份独立写成的实现：第一份的端点是双精度浮点数，每步向外移一个最小单位，验证了全部五段，同一组式子另用整数定点的区间算术（端点是精确有理数）在 $c\le\tfrac{33}{100}$ 的四段上重验，全部通过；第二份按本页的式子另行写成，在硬件的向上舍入下运行，验证了全部五段与三个区域，全部通过。两份实现的式子在数千个随机点上与另一份独立写成的浮点实现比较，相对差（差除以 $1+\lvert$参照值$\rvert$）不超过 $5\times10^{-14}$。$\tfrac7{20}\le c\le\tfrac{21}{50}$ 用势函数 $\mathcal P$、两段（$b$ 在前一段是常数，在后一段是二次式），另有两份独立写成的实现（第 7 节称第三份、第四份），都在硬件的向上舍入下运行，都验证了两段的起点条件与三个区域，全部通过。这两份实现的最弱环节有两处：它们按同一组式子写成（引理 2′ 的下界 $\underline{\mathcal K}$、引理 3 与 (2) 的 $y_+$、事实 1 的一拍式），这组式子若有共同的转录错误，两份都查不出，下面 (e) 的逐点比较从矩阵出发检验了这条式子链，没有发现问题，但它只是数值检验；区间算术只用了硬件定向舍入这一种，这两段没有用整数定点或精确有理数重算。$\tfrac{21}{50}\le c\le\tfrac9{20}$ 用势函数 $\mathcal U$、两段（两段的 $k$ 与 $b$ 不同），另有两份独立写成的实现（第 7 节称实现 I 与实现 II；实现 II 只依据证明的文字另写，不用实现 I 的代码）；两份都在硬件的向上舍入下运行，在两段上都验证了起点条件 (S) 与三个区域，两份独立实现的证书都通过；$c$ 方向的切片首尾相接拼成整段，用精确有理数核对。这两份实现的最弱环节有三处：它们共用手工推导的引理 W、E、D、P，这些引理若有错，两份都查不出；区间基本运算取自同一份源码；叶子盒子没有用精确有理数重算。附加条件 (A1)(A2)(A3)、(A1′)、(A1″) 与事实 3 的数值用精确有理数核对（开方取有理的上界或下界）；起点条件 (S) 另在有理数的格子上用精确有理数逐格核对。推论是手工推导。依赖的已有结论是：J.5 结论 8 第 3 条的第二个条件（手工推导，本页以它为前提）；J.5.16 第 7 节的引理 20、例 (2)、定理 F 与推论 F；J.5.21 第 2 节的事实 1、2、5。数值检验（`NUM`）：(a) 引理 4 的下界在一般的态上（不要求可达，第一份的基任取）与真实的一拍比较：$c=0.1,0.2,0.3,0.32,0.35$ 上做爬山搜索，$c=0.1,0.2,0.3,0.3001,0.33,0.3301,0.35$ 上各取约 $5600$ 到 $6000$ 个随机的态再加十二次爬山，最坏的点用四十位精度从矩阵重算，下界减真值除以规模的最大值都小于零（爬山搜索里在 $-6.5\times10^{-9}$ 与 $-1.2\times10^{-11}$ 之间）。(b) 引理 6 的直接对抗搜索：在满足 (W1) 至 (W4) 与 $\mathcal V>0$ 的一般的态上，对任意八格最小化 $E$，$c=0.1,0.25,0.3,0.32,0.33,0.35$ 上没有负值，见到的最小的 $\mathcal V'/\mathcal V$ 介于 $1.309$ 与 $1.455$ 之间。(c) 可达的轨道：纯初态，$\mathsf z_0-4$ 从 $10^{-8}$ 到接近 $L_Q(c)$，对手每拍在三十多组候选的基里取使 $\mathcal V'$ 或 $\mathcal V'/\mathcal V$ 最小的一组（一组检验另对基做八十步局部爬山），$c=0.1,0.2,0.3,0.32,0.35$ 各四十条、$c=0.15,0.25,0.33,0.35$ 各二十四条轨道，都没有违例：窗口内 $\mathcal V>0$、$\mathcal V'\ge g\mathcal V$、$L>0$，全部轨道在二十八拍内出窗口；窗口内最小的 $\mathcal V'/\mathcal V$ 在 $c=0.35$ 是 $1.3948$。(d) 引理 6′ 的直接对抗搜索：在满足 (W1) 至 (W4)、记忆不等式 $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ 与 $\mathcal P>0$ 的一般的态上，对态与第一份的基一起做带约束的爬山，起点取九类（$\tilde y=0$ 的面、$\mathcal P_{\mathrm A}=\mathcal P_{\mathrm B}$ 的切换线、盒子的边、第 7 节变异检验不通过处的附近、区域 2 里难通过的一带、小的 $\breve x$、随机等），$c=0.36,0.40,0.42$ 上每个 $c$、两个目标各约 $37$ 万次求值，最差的 $12$ 个点用五十位精度从矩阵重算：$(\mathcal P'-g\mathcal P)/(L+\lvert Q\rvert+\breve x\tilde y^2+\breve x^2)$ 的最小值依次是 $4.28\times10^{-3}$、$1.84\times10^{-5}$、$1.67\times10^{-3}$，都为正；$\mathcal P'/\mathcal P$ 的最小值依次是 $1.175$、$1.274$、$1.297$。(e) 逐点比较：在窗口内的随机的态上，把第四份实现逐点算出的每个要求（每条线、每个 $\chi$ 与 $\varkappa$）与 $5\times5$ 矩阵模型的一拍算出的真值比较（真值对第一份的基取数值最小值，只是真最小值的上界），$c=0.36,0.40,0.42$ 共 $14788$ 次，没有一次超过真值，最小的相对间隙是 $1.9\times10^{-8}$；区域、$Q$ 的符号、线与 $\chi$ 的每种组合都出现过。(f) 引理 6X 的直接对抗搜索：在满足 (W1) 至 (W4)、记忆不等式与 $\mathcal U>0$ 的一般的态上，对态的坐标与下一拍第一份的基一起做坐标下降，起点取五类（近平局、$Q<0$ 且 $\mathcal U$ 接近零、区域 2、证书的紧处、一般的态），$c=0.43,0.445,0.45$ 上每个 $c$ 搜索 $150$ 秒，没有找到 $E_{\mathcal U}<0$ 的态：$E_{\mathcal U}/(L+\lvert Q\rvert+c^2\breve x\tilde y^2)$ 的最小值依次是 $0.0916$、$0.0499$、$0.0407$，都在区域 1 里 $Q<0$ 处，区域 2 里 $E_{\mathcal U}/\tilde y^2$ 的最小值依次是 $0.133$、$0.0866$、$0.0839$。在这三个 $c$ 上另从纯初态出发跑了 $1918$、$1596$、$1629$ 条可达轨道（窗口内 $4754$、$4520$、$5009$ 个态），归一化的最小值依次是 $0.534$、$0.473$、$0.481$，这些态都在区域 3。最差的 $49$ 个点用五十位精度从矩阵重算，$E_{\mathcal U}$ 全部为正，最小的是 $3.6\times10^{-7}$（那一点上 $\mathcal U$ 也很小，归一化的值为正）。(g) 逐点比较：在这 $49$ 个点上，实现 II 在零宽度的盒子上算出的下界都不超过五十位精度的真值（它只打印六位有效数字，比较时允许 $10^{-5}$ 的相对差）；按证明的式子另写的四十位精度程序，在 $136$ 个窗口内的点上与实现 I 的逐点下界比较，后者都不超过前者，在 $260$ 个态上与 $5\times5$ 矩阵模型的一拍（真值对第一份的基取数值最小值，只是真最小值的上界）比较，浮点比较里有 $4$ 个点的下界超过真值，都在 $\tilde y\approx10^{-16}$ 或 $10^{-6}$ 处，用四十位精度从矩阵重算后间隙全部非负，最小的是 $8.3\times10^{-18}$。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：保留率 $c=1-\eta$，对角块 $A,D$ 与跨叶块 $B$，结论 8 第 3 条的 $r_Q(c)$。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$；“胜出”指较轻一份的权重趋于零。沿用 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)，含义不变：$\varepsilon=1-c$。沿用 J.5.16，含义不变：第 7 节的按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份）与 $\operatorname{diag}$，$\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$（$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$），$\lambda_i(\cdot)$（第 $i$ 大的本征值），引理 20，例 (2)，定理 F，推论 F 与它的 $\mathsf r_1,\mathsf r_2$。沿用 [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum)，含义不变：第 2 节的 $(\cdot)_0$（第一份上的矩阵去掉迹的部分）、$Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ 与事实 1、2、5。J.5.21 第 6 节的 $\boldsymbol\beta,w,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,R,\breve q,\mathbf r,R_\perp$ 在本页按第 3 节的定义取，第二份的块是 $\mathbf f_5\mathbf f_5^{\!\top}$，与那里一致。[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention) 第 2 节的 $L,X,\breve u,\nu,Z,\mathcal G$、第 3 节事实 4 (e) 的 $\mathbf p,p,\varpi$、第 6 节的 $\mathbf e'=\mathbf p/p$ 与第 7 节的 $\mathbf a_0,\Delta_0$ 在本页按第 2、3、8 节的定义取，第二份的块是 $\mathbf f_5\mathbf f_5^{\!\top}$ 时（那里的 $\breve s=0$、$\mathbf u=\mathbf f_5$）与那里一致。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.15、J.5.16、J.5.21、J.5.22、J.5.24 的同名字母无关：$L_Q,f_Q,m,\tilde X,\tilde y,\theta_\perp,\zeta,d,\hat\zeta,Z_1,Z_2,[\cdot]_\perp,G_\perp,F_Q,P_m,\mathrm{pr}',y_Z,j_0,j_1,j_2,y_1,y_2,y_+,b,k,g,\ell,\mathcal V,E,E_-,a_{\mathcal G},a_Y,\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,\mathrm{BL}_-,\varphi,\bar c,w_{\max},\hat x,\hat y,\hat m,\varsigma,\psi,\xi,G,\hat{\mathbf r},\mathbf e'_\perp,N,M,\mu_1,\mu_2,\mu_3$，后两段用到的 $\mathcal K,\mathcal K_{\mathrm v},\underline{\mathcal K},\mathbf q_1,\mathbf q_2,\mathbf q_3,\alpha_1,\alpha_2,\alpha_3,\mu,\hat\mu,\mathrm{st},b_{\mathrm B},\mathcal P,\mathcal P_{\mathrm A},\mathcal P_{\mathrm B},\chi,b_\chi,\mathcal P_\chi,\varkappa,\star,b'_\star,E_\star,a_{\mathcal G\star},\mathrm{den}_\star,\mathrm{Cre}_\star,\mathrm{Cap},\mathrm{AL}_\star,C_\star,C_\star^+,\mathrm{dam}_\star,\mathrm{ext}_\star,\mathcal D,b_{\min},b_{\max},\delta,\delta_{\max}$，$\mathcal U$ 的两段用到的 $a_{\mathrm M},u_{\mathrm{lo}},u_-,u_+,\phi,\mathcal M,\underline{\mathcal K}_W,\mathcal U,E_{\mathcal U},\mathrm{Dam},\mathrm{cr},u,\Omega_i,\vartheta_i,\vartheta_\circ,h_i,\omega_i,\sigma,\tau,\mathcal W$，自变量 $r,s,t$（事实 3 与事实 4 里），式子标签 (F1)(F2)(F3)、(W1) 至 (W5)、(M)、(A1)(A2)(A3)、(A1′)(A3′)、(A1″)、(S)、(D1)(D2)(D3)。$Q$ 在势函数里的系数一律记作 $b$：前五段（$c\le\tfrac7{20}$）里它是常数，后两段（$\tfrac7{20}\le c\le\tfrac{21}{50}$）里它是 $(w-1,\breve x)$ 的函数，$\mathcal U$ 的两段（$\tfrac{21}{50}\le c\le\tfrac9{20}$）里它是 $\breve x$ 的分段线性函数；“后两段”在本页一律指 $\tfrac7{20}\le c\le\tfrac{21}{50}$ 的两段，不含 $\mathcal U$ 的两段。$\lVert\cdot\rVert$ 是弗罗贝尼乌斯范数，$\lVert\cdot\rVert_{\mathrm{op}}$ 是算子范数，$\lvert\cdot\rvert$ 是向量的长度，$\langle\cdot,\cdot\rangle$ 是弗罗贝尼乌斯内积；矩阵之间的 $\succeq$ 是半正定的序。

## 模型与结论

一拍沿用 J.5.16 第 7 节的写法：$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$，$\operatorname{diag}$ 取在第 $n$ 拍的八格上。初态是纯态 $\rho_0=vv^{\!\top}$，$\lVert v\rVert=1$，$\mathsf z_0=\gamma_1/\gamma_2$。

**模型（第二份只占一格）。** 设 $\Pi_2v$ 平行于第二份里一个固定的单位向量 $\mathbf f_5$；$\gamma_2>0$ 时取 $\mathbf f_5$ 的符号使 $\Pi_2v=\sqrt{\gamma_2}\,\mathbf f_5$。每一拍的八格按份分开，第二份的四格里含 $\mathbf f_5$，第一份的四格任取。这是对对手的限制。在这个限制下，每个 $\rho_n$ 与 $\mathsf S_n$ 只在第一份与 $\mathbf f_5$ 张成的五维子空间上不为零，第二份的块是 $\mathbf f_5\mathbf f_5^{\!\top}$ 的倍数，跨叶块是 $\boldsymbol\beta\mathbf f_5^{\!\top}$ 的形状：$\rho_0$ 是这样；在含 $\mathbf f_5$ 的八格里，$\operatorname{diag}$ 把 $\mathbf f_5\mathbf f_5^{\!\top}$ 映到自己，把跨叶块变成零，把第一份上的矩阵映到第一份上的矩阵；平方也保持这个子空间。所以第二份其余三格怎样取都不影响轨道，对手实际上只选第一份的基。下文说“这样的八格”，指第二份含 $\mathbf f_5$ 的按份分开的八格。

权重之比、八格的作用与下面所有的量都与整体的正因子无关，所以同 J.5.22，把每个 $\mathsf S_n$ 换成它除以 $\operatorname{Tr}D_{\mathsf S_n}$ 的倍数，仍记作 $\mathsf S_n$。于是 $D_{\mathsf S_n}=\mathbf f_5\mathbf f_5^{\!\top}$，$B_{\mathsf S_n}=\boldsymbol\beta_n\mathbf f_5^{\!\top}$（$\boldsymbol\beta_n$ 在第一份里），$\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$；$\mathsf z_n$ 也是 $\rho_n$ 的权重之比，因为 $\operatorname{diag}$ 保持每一份的迹。

**定理（第二份只占一格的模型；计算机辅助的证明）。** 设 $0<c\le\tfrac9{20}$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $0<\gamma_2<\tfrac15$（于是 $\Pi_2v\ne0$），即 $\mathsf z_0>4$，并且 $\Pi_2v$ 平行于 $\mathbf f_5$。则第一份对每一列这样的八格胜出。

**推论（门槛恰为 $\tfrac15$；手工推导）。** 设 $0<c\le\tfrac9{20}$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $\Pi_2v$ 平行于 $\mathbf f_5$。则它使第一份对每一列这样的八格都胜出，当且仅当 $\gamma_2<\tfrac15$。

*证明。* $0<\gamma_2<\tfrac15$ 是定理；$\gamma_2=0$ 时第二份一直为零；$\gamma_2=1$ 时第一份一直为零，第二份胜出。设 $\tfrac15\le\gamma_2<1$。取一组八格：第一份的四格使 $\Pi_1v$ 在其中等幅，第二份的四格含 $\mathbf f_5$；它是这样的八格，$v$ 在第二份只占 $\mathbf f_5$ 一格。每一拍都用它。在 J.5.16 第 7 节推论 F 的记号里，$\mathsf r_1=\tfrac14$，$\mathsf r_2=1$，推论 F 说第一份胜出当且仅当 $\gamma_2<\mathsf r_1/(\mathsf r_1+\mathsf r_2)=\tfrac15$，并且在这种五格等幅的形状上，$\gamma_2>\tfrac15$ 时第二份胜出，$\gamma_2=\tfrac15$ 时两份都不胜出。$\gamma_2=\tfrac15$ 时这组八格就是 J.5.16 引理 20 取到最小值的八格，轨道是 J.5.16 例 (2) 的平局轨道，权重之比一直是 $4$（轨道上的态都是这五格上的单位阵与 $vv^{\!\top}$ 的组合，五格的对角元相等）。∎

证明的骨架如下。

1. 窗口（第 2 节）。反设第一份不胜出。由 J.5 结论 8 第 3 条，每一拍 $\mathsf z_n\le r_Q(c)$，即 $L_n=\mathsf z_n-4\le L_Q(c)=r_Q(c)-4$。
2. 势函数（第 5 节）。$c\le\tfrac7{20}$ 时 $\mathcal V=L+bQ-kc^2\breve x\tilde y^2$，常数 $b,k,g$ 按 $c$ 所在的段取（第 7 节的表），引理 4 把“$\mathcal V'\ge g\mathcal V$”化成一个标量下界 $E_-\ge0$。$\tfrac7{20}\le c\le\tfrac{21}{50}$ 时 $\mathcal P=\min(\mathcal P_{\mathrm A},\mathcal P_{\mathrm B})$，事实 5 与引理 4′ 把“$\mathcal P'\ge g\mathcal P$”化成两条线各自的标量下界 (4)(5) 非负。$\tfrac{21}{50}\le c\le\tfrac9{20}$ 时 $\mathcal U=L+b(\breve x)Q-\mathrm{st}$，引理 E 把 $E_{\mathcal U}=\nu\,\mathcal U'-g\nu\,\mathcal U$ 写成恒等式，引理 P 与 D 给出它的下界。
3. 分情形与证书（第 6、7 节）。在窗口给出的约束 (W1) 至 (W4) 下，按 $Q$ 的符号与 $\tilde y/\breve x$ 分三个区域；每个区域里所需的不等式由区间算术逐盒验证。引理 6：$\mathcal V>0$ 推出 $\mathcal V'\ge g\mathcal V$；引理 6′：$\mathcal P>0$ 推出 $\mathcal P'\ge g\mathcal P$；引理 W：记忆不等式推出 (W5) 与 (M)；引理 6X：$\mathcal U>0$ 推出 $\mathcal U'\ge g\mathcal U$。
4. 起点与矛盾（第 8 节）。$\mathcal V_0\ge L_0>0$，$\mathcal P_0>0$，$\mathcal U_0\ge L_0>0$，于是势函数在第 $n$ 拍至少是起点值的 $g^n$ 倍，趋于无穷，而窗口里它有界。

## 一拍的精确式、记忆不等式与窗口

本节固定一拍。$\mathsf S\succeq0$ 属于这个模型，按 $\operatorname{Tr}D=1$ 归一，$D=\mathbf f_5\mathbf f_5^{\!\top}$，$B=\boldsymbol\beta\mathbf f_5^{\!\top}$；八格是这样的八格，下一拍是 $\mathsf S'=(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)/\nu$，$\nu=\operatorname{Tr}D_{\mathsf S^2}$。记 $\mathsf z=\operatorname{Tr}A$，$w=\tfrac14\mathsf z$，$L=\mathsf z-4$，$X=A-w\Pi_1$（即 $A_0$），$\breve u=\lvert\boldsymbol\beta\rvert^2$，$Q=Q(\mathsf S)=\lVert X\rVert^2-3\breve u$，$Z=(A_{\mathsf S^2})_0=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$，$\mathcal G=\lVert\operatorname{diag}Z\rVert^2$。$\mathsf S'$ 的对应量带撇号。

**事实 1（一拍的精确式；手工推导）。** $\nu=1+\breve u$，并且

$$
L'\nu=2L+\tfrac14L^2+Q, \tag{F1}
$$

$$
\nu X'=cZ+\varepsilon\operatorname{diag}Z,\qquad \nu\boldsymbol\beta'=c\,(A+\Pi_1)\boldsymbol\beta,\qquad D'=\mathbf f_5\mathbf f_5^{\!\top}, \tag{F2}
$$

$$
Q'\nu^2=c^2\,Q(\mathsf S^2)+(1-c^2)\,\mathcal G,\qquad Q(\mathsf S^2)=\lVert Z\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2 . \tag{F3}
$$

*证明。* $\mathsf S^2$ 的三块是 $A^2+\boldsymbol\beta\boldsymbol\beta^{\!\top}$、$(A+\Pi_1)\boldsymbol\beta\,\mathbf f_5^{\!\top}$ 与 $(1+\breve u)\,\mathbf f_5\mathbf f_5^{\!\top}$，所以 $\nu=1+\breve u$。(F1)：$\operatorname{diag}$ 保持每一份的迹，所以 $\mathsf z(\mathsf S')=\mathsf z(\mathsf S^2)$；J.5.21 事实 1 取 $M=\mathsf S$（$\operatorname{Tr}D_M=1$，$\breve s(M)=0$，$\breve u(M)=\breve u$）给出 $\mathsf z(\mathsf S^2)-4=(2L+\tfrac14L^2+Q)/\nu$。(F2)：$\operatorname{diag}$ 把跨叶块变成零、不动 $\Pi_1$ 与 $\mathbf f_5\mathbf f_5^{\!\top}$、保持每一份的迹，所以 $(\operatorname{diag}A_{\mathsf S^2})_0=\operatorname{diag}Z$、$\operatorname{diag}$ 后的第二份块是 $\nu\,\mathbf f_5\mathbf f_5^{\!\top}$；而 $(A^2)_0=2wX+(X^2)_0$。(F3)：J.5.21 事实 2 取 $\rho=\mathsf S^2$，得 $Q(c\,\mathsf S^2+\varepsilon\operatorname{diag}\mathsf S^2)=c^2Q(\mathsf S^2)+(1-c^2)\mathcal G$；$Q(\cdot)$ 是二次齐次的，除以 $\nu^2$。这三式就是 J.5.22 的 (G1)(G2)(G3) 在 $\breve s=0$ 时的情形。∎

**事实 2（记忆不等式与 $\boldsymbol\beta\ne0$；手工推导）。** 设 $0<\gamma_2<1$。这个模型里每个 $\mathsf S_n$ 都满足

$$
A_{\mathsf S_n}\succeq\frac1c\,\boldsymbol\beta_n\boldsymbol\beta_n^{\!\top},\qquad \breve u_n\le c^2\,\mathsf z_n ,
$$

并且每个 $\boldsymbol\beta_n\ne0$。

*证明。* 取 $\rho=\rho_n/\operatorname{Tr}D_{\rho_n}$：$D_{\rho_0}=\gamma_2\mathbf f_5\mathbf f_5^{\!\top}$，$n\ge1$ 时 $D_{\rho_n}$ 是 $\mathbf f_5\mathbf f_5^{\!\top}$ 的正倍数，所以 $D_\rho$ 的秩为一、迹为一，而 $\mathsf S_n=c\rho+\varepsilon\operatorname{diag}\rho$。J.5.21 事实 5 给出 $A_{\mathsf S_n}\succeq\tfrac1c B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top}+\tfrac{\varepsilon}{c^2}\operatorname{diag}(B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top})$ 与 $\breve u_n\le c^2\mathsf z_n$；又 $B_{\mathsf S_n}B_{\mathsf S_n}^{\!\top}=\boldsymbol\beta_n\boldsymbol\beta_n^{\!\top}$，$\operatorname{diag}$ 把半正定阵映到半正定阵，丢掉第二项即得第一式。$\boldsymbol\beta_0=c\,\mathbf a_0$，$\mathbf a_0=\Pi_1v/\sqrt{\gamma_2}$，$\lvert\mathbf a_0\rvert^2=\gamma_1/\gamma_2=\mathsf z_0>0$（$\gamma_1=1-\gamma_2>0$），所以 $\boldsymbol\beta_0\ne0$。由 (F2)，$\boldsymbol\beta_{n+1}=c\,(A_n+\Pi_1)\boldsymbol\beta_n/\nu_n$，$A_n\succeq0$，所以 $A_n+\Pi_1$ 可逆，$\boldsymbol\beta_{n+1}\ne0$。∎

**事实 3（窗口；手工推导）。** J.5 结论 8 第 3 条的第二个条件说：$0<c<\sqrt{4/7}$ 时，权重之比大于 $r_Q(c)$ 的一份对每一列按份分开的八格胜出；$r_Q(c)$ 是 $f_Q(r,c^2)$ 的正根，$f_Q(r,s)=(12-21s)r^2-(48-30s)r-9s$。这样的八格是按份分开的八格的特例。记 $L_Q(c)=r_Q(c)-4$。则在 $0<c<\sqrt{4/7}$ 上：(i) $L_Q(c)>0$，并且 $L_Q$ 随 $c$ 严格递增；(ii) 若还有 $48-138c^2>0$，则 $L_Q(c)\le225c^2/(48-138c^2)$。

*证明。* 记 $s=c^2$，$0<s<\tfrac47$，于是首项系数 $12-21s>0$。直接展开，

$$
f_Q(4,s)=-225s,\qquad \partial_sf_Q(r,s)=-3(7r-3)(r-1),\qquad f_Q(r,s)=(12-21s)(r-4)^2+(48-138s)(r-4)-225s .
$$

(i) $f_Q(0,s)=-9s<0$，首项系数为正，所以正根是较大的根，$f_Q$ 在它右边为正、在它与 $0$ 之间为负；$f_Q(4,s)<0$ 给出 $r_Q>4$。在正根处 $\partial_rf_Q>0$（较大的根处二次式递增），$\partial_sf_Q<0$（$r_Q>4>1$），由隐函数定理 $dr_Q/ds=-\partial_sf_Q/\partial_rf_Q>0$。(ii) $f_Q(r_Q,s)=0$ 且 $r_Q-4=L_Q$，即 $(48-138s)L_Q=225s-(12-21s)L_Q^2\le225s$。∎

$\tfrac9{20}<\sqrt{4/7}$，因为 $\tfrac{81}{400}<\tfrac47$。例如 $L_Q(\tfrac7{20})\approx0.72641$，(ii) 的上界是 $\tfrac{225\cdot0.1225}{31.095}\le0.88640$；$L_Q(\tfrac{21}{50})\approx1.18518$，(ii) 的上界是 $\tfrac{225\cdot0.1764}{23.6568}\le1.67775$；$L_Q(\tfrac9{20})\approx1.45455$。$\mathcal U$ 的两段只用 (i)，不用 (ii)。

## 坐标与恒等式

本节固定一拍，设 $\boldsymbol\beta\ne0$。记 $\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$（于是 $\breve u=4\breve x^2$，$\nu=1+4\breve x^2$），$\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$，$T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$，$\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$。再记

$$
m=\tfrac13\,\mathbf e^{\!\top}X\mathbf e,\qquad \tilde X=X-m\,T_{\mathbf e},\qquad \tilde y=\lVert\tilde X\rVert,\qquad \mathbf r=\Pi_{\mathbf e}^\perp X\mathbf e,\qquad R_\perp=\Pi_{\mathbf e}^\perp X\,\Pi_{\mathbf e}^\perp+m\,\Pi_{\mathbf e}^\perp .
$$

$R_\perp$ 是 $\mathbf e$ 在第一份里的三维正交补上迹为零的对称阵（$\operatorname{Tr}(\Pi_{\mathbf e}^\perp X\Pi_{\mathbf e}^\perp)=\operatorname{Tr}X-\mathbf e^{\!\top}X\mathbf e=-3m$），并且

$$
X=m\,T_{\mathbf e}+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+R_\perp,\qquad \tilde y^2=2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2=\lVert X\rVert^2-12m^2 .
$$

三项两两正交：$\langle T_{\mathbf e},\mathbf e\mathbf r^{\!\top}\rangle=4\,\mathbf e^{\!\top}\mathbf e\,\mathbf e^{\!\top}\mathbf r-\mathbf e^{\!\top}\mathbf r=0$，$\langle T_{\mathbf e},R_\perp\rangle=4\,\mathbf e^{\!\top}R_\perp\mathbf e-\operatorname{Tr}R_\perp=0$，$\langle\mathbf e\mathbf r^{\!\top},R_\perp\rangle=\mathbf e^{\!\top}R_\perp\mathbf r=0$；$\lVert T_{\mathbf e}\rVert^2=12$。$\mathbf r$ 与 $R_\perp$ 就是 J.5.21 第 6 节的向量分量与张量分量：那里用 $R=X-\breve xT_{\mathbf e}$ 分解，$\breve q=\mathbf e^{\!\top}R\mathbf e=3m-3\breve x$，$R_\perp=\Pi_{\mathbf e}^\perp R\,\Pi_{\mathbf e}^\perp+\tfrac13\breve q\,\Pi_{\mathbf e}^\perp$ 与上式相同。$\tilde y>0$ 时记 $\theta_\perp=\lVert R_\perp\rVert/\tilde y\in[0,1]$，于是 $\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$。还要用到

$$
\varpi=w+1+3m,\qquad \mathbf p=\varpi\,\mathbf e+\mathbf r,\qquad p=\lvert\mathbf p\rvert,\qquad \zeta=2wm+2m^2+\breve x^2,\qquad d=\tfrac12\lvert\mathbf r\rvert^2-\tfrac14\lVert R_\perp\rVert^2,\qquad \hat\zeta=\zeta+\tfrac13d .
$$

$A\mathbf e=w\mathbf e+X\mathbf e=(w+3m)\mathbf e+\mathbf r$，所以 $(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$；这是 J.5.22 事实 4 (e) 在 $\lambda_1(D)=1$ 时的式子（那里 $\varpi=w+\lambda_1(D)+3\breve x+\breve q$，与这里相同）。若 $\varpi>0$，则 $p\ge\varpi>0$，由 (F2)，$\boldsymbol\beta'=2c\breve x\,\mathbf p/\nu$，所以

$$
\mathbf e'=\frac{\mathbf p}{p},\qquad \breve x'=\frac{c\,\breve x\,p}{\nu}. \tag{1}
$$

**引理 1（$Z$ 的分解；恒等式，手工推导，另用符号计算核对）。** 记 $[M]_\perp=\Pi_{\mathbf e}^\perp M\,\Pi_{\mathbf e}^\perp-\tfrac13\operatorname{Tr}(\Pi_{\mathbf e}^\perp M\,\Pi_{\mathbf e}^\perp)\,\Pi_{\mathbf e}^\perp$，$G_\perp=[\mathbf r\mathbf r^{\!\top}+R_\perp^2]_\perp$。则

$$
Z=Z_1+(2w-2m)R_\perp+Z_2,\qquad Z_1=\hat\zeta\,T_{\mathbf e}+(2w+2m)(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top}),\qquad Z_2=(\tilde X^2)_0-\tfrac13d\,T_{\mathbf e},
$$

并且 $\langle Z_2,T_{\mathbf e}\rangle=0$，$\lVert Z_2\rVert^2=2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$。

*证明。* 由 $\mathbf e\mathbf e^{\!\top}$ 是投影，$T_{\mathbf e}^2=2T_{\mathbf e}+3\Pi_1$，所以 $(T_{\mathbf e}^2)_0=2T_{\mathbf e}$；$T_{\mathbf e}$ 在 $\mathbf e$ 上是 $3$、在正交补上是 $-1$，所以 $T_{\mathbf e}(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})T_{\mathbf e}=2(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})$，$T_{\mathbf e}R_\perp+R_\perp T_{\mathbf e}=-2R_\perp$；又 $(\boldsymbol\beta\boldsymbol\beta^{\!\top})_0=4\breve x^2(\mathbf e\mathbf e^{\!\top})_0=\breve x^2T_{\mathbf e}$。把 $X=mT_{\mathbf e}+\tilde X$ 代入 $Z=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$，得 $Z=\zeta T_{\mathbf e}+(2w+2m)(\mathbf e\mathbf r^{\!\top}+\mathbf r\mathbf e^{\!\top})+(2w-2m)R_\perp+(\tilde X^2)_0$。$\tilde X\mathbf e=\mathbf r$，$\tilde X\mathbf r=\lvert\mathbf r\rvert^2\mathbf e+R_\perp\mathbf r$，所以按 $\mathbf e$ 与它的正交补分块，$\tilde X^2$ 的四块是 $\lvert\mathbf r\rvert^2$、$(R_\perp\mathbf r)^{\!\top}$、$R_\perp\mathbf r$ 与 $\Pi_{\mathbf e}^\perp(\mathbf r\mathbf r^{\!\top}+R_\perp^2)\Pi_{\mathbf e}^\perp$；$\langle\tilde X^2,T_{\mathbf e}\rangle=4\lvert\mathbf r\rvert^2-\tilde y^2=2\lvert\mathbf r\rvert^2-\lVert R_\perp\rVert^2=4d$，而 $\lVert T_{\mathbf e}\rVert^2=12$，所以 $(\tilde X^2)_0$ 沿 $T_{\mathbf e}$ 的分量是 $\tfrac13dT_{\mathbf e}$，这给出 $Z$ 的分解与 $\langle Z_2,T_{\mathbf e}\rangle=0$。迹为零、在 $\mathbf e$ 与正交补上分别是标量的对称阵正比于 $T_{\mathbf e}$；$Z_2$ 去掉了这一部分，所以它的 $\mathbf e\mathbf e$ 元为零，正交补上的块是 $G_\perp$，非对角的两块是 $R_\perp\mathbf r$ 与它的转置，这给出 $\lVert Z_2\rVert^2$。∎

**引理 2（$Q$ 与 $Q(\mathsf S^2)$；恒等式，手工推导，另用符号计算核对）。** 记 $F_Q=(2w+2m)^2-\breve x^2$，$P_m=12(w-1)\breve x^2(3w+1+6m)$。则

$$
Q=12(m^2-\breve x^2)+\tilde y^2,
$$

$$
\begin{aligned}
Q(\mathsf S^2)={}&F_Q\,Q+P_m-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2\\
&+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2 .
\end{aligned}
$$

*证明。* 第一式：$\lVert X\rVert^2=12m^2+\tilde y^2$，$3\breve u=12\breve x^2$。第二式：由引理 1 与上面的正交关系，$\langle Z_1,R_\perp\rangle=0$，$\langle Z_1,Z_2\rangle=2(2w+2m)\,\mathbf r^{\!\top}R_\perp\mathbf r$，$\langle R_\perp,Z_2\rangle=\operatorname{Tr}\bigl(R_\perp(\mathbf r\mathbf r^{\!\top}+R_\perp^2)\bigr)=\mathbf r^{\!\top}R_\perp\mathbf r+\operatorname{Tr}R_\perp^3$，$\lVert Z_1\rVert^2=12\hat\zeta^2+2(2w+2m)^2\lvert\mathbf r\rvert^2$，所以

$$
\begin{aligned}
\lVert Z\rVert^2={}&12\hat\zeta^2+2(2w+2m)^2\lvert\mathbf r\rvert^2+(2w-2m)^2\lVert R_\perp\rVert^2+\lVert Z_2\rVert^2\\
&+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3 ,
\end{aligned}
$$

而 $3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=12\breve x^2(\varpi^2+\lvert\mathbf r\rvert^2)$。代入 (F3) 的 $Q(\mathsf S^2)$ 与第一式，两边都是 $w,m,\breve x,\lvert\mathbf r\rvert^2,\lVert R_\perp\rVert^2,\mathbf r^{\!\top}R_\perp\mathbf r,\operatorname{Tr}R_\perp^3,\lVert Z_2\rVert^2$ 的多项式，逐项展开相等。∎

**事实 4（三维迹为零的对称阵的初等不等式；手工推导）。** 设 $N$ 是 $\mathbf e$ 的三维正交补上迹为零的对称阵，本征值 $\mu_1,\mu_2,\mu_3$。

- $\lVert N\rVert_{\mathrm{op}}\le\sqrt{2/3}\,\lVert N\rVert$：$\mu_1^2=(\mu_2+\mu_3)^2\le2(\mu_2^2+\mu_3^2)$，即 $3\mu_1^2\le2\lVert N\rVert^2$，对每个 $\mu_i$ 同样成立。
- $\lvert\operatorname{Tr}N^3\rvert\le\lVert N\rVert^3/\sqrt6$：特征多项式是 $t^3-\tfrac12\lVert N\rVert^2t-\det N$，它有三个实根，所以判别式 $4(\tfrac12\lVert N\rVert^2)^3-27(\det N)^2\ge0$，即 $\lvert\det N\rvert\le\lVert N\rVert^3/(3\sqrt6)$；而 $\operatorname{Tr}N^3=3\mu_1\mu_2\mu_3=3\det N$。
- $\lVert[N^2]_\perp\rVert=\lVert N\rVert^2/\sqrt6$：迹为零时 $\sum\mu_i^4=\tfrac12(\sum\mu_i^2)^2$（牛顿恒等式），所以 $\lVert[N^2]_\perp\rVert^2=\tfrac12\lVert N\rVert^4-\tfrac13\lVert N\rVert^4$。
- 对正交补里的向量 $\mathbf r$，$\lVert[\mathbf r\mathbf r^{\!\top}]_\perp\rVert^2=\lvert\mathbf r\rvert^4-\tfrac13\lvert\mathbf r\rvert^4$，即 $\lVert[\mathbf r\mathbf r^{\!\top}]_\perp\rVert=\sqrt{2/3}\,\lvert\mathbf r\rvert^2$。

取 $N=R_\perp$：$\lvert\mathbf r^{\!\top}R_\perp\mathbf r\rvert\le\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$，$\lvert\operatorname{Tr}R_\perp^3\rvert\le\lVert R_\perp\rVert^3/\sqrt6$，$2\lvert R_\perp\mathbf r\rvert^2\le\tfrac43\lVert R_\perp\rVert^2\lvert\mathbf r\rvert^2$，$\lVert G_\perp\rVert\le\sqrt{2/3}\,\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2/\sqrt6$。由引理 1，

$$
\lVert Z_2\rVert^2\ \le\ y_2^2,\qquad y_2^2=\tfrac43\lVert R_\perp\rVert^2\lvert\mathbf r\rvert^2+\Bigl(\sqrt{2/3}\,\lvert\mathbf r\rvert^2+\tfrac1{\sqrt6}\lVert R_\perp\rVert^2\Bigr)^2,\quad y_2\ge0. \tag{2}
$$

后两段与 $\mathcal U$ 的两段（第 5 节的势函数 $\mathcal P$ 与 $\mathcal U$）不对 $\mathbf r^{\!\top}R_\perp\mathbf r$、$\operatorname{Tr}R_\perp^3$ 与 $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$ 分别取最坏，而是在 $R_\perp$ 的特征基里把它们一起处理。记 $\mathcal K$ 为引理 2 第二式右边 $F_QQ+P_m$ 之后各项的和，即

$$
\mathcal K=Q(\mathsf S^2)-F_QQ-P_m .
$$

**引理 2′（$\mathcal K$ 的顶点式；恒等式与由它推出的下界，手工推导，另用符号计算核对）。** 设 $R_\perp$ 的本征值是 $\mu_1,\mu_2,\mu_3$，对应 $\mathbf e$ 的正交补里两两正交的单位本征向量 $\mathbf q_1,\mathbf q_2,\mathbf q_3$。对实数 $\mu$ 记

$$
\mathcal K_{\mathrm v}(\mu)=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2+\lvert\mathbf r\rvert^2\bigl((12w+4m)\mu+4\mu^2\bigr)+(4w-4m)\operatorname{Tr}R_\perp^3+\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2 .
$$

则

$$
\lvert\mathbf r\rvert^2\,\mathcal K=\sum_{i=1}^3\bigl(\mathbf q_i^{\!\top}\mathbf r\bigr)^2\,\mathcal K_{\mathrm v}(\mu_i),
$$

并且 $\mathcal K\ge\underline{\mathcal K}$，其中

$$
\begin{aligned}
\underline{\mathcal K}=\min_{\hat\mu\in[-1,1]}\Bigl\{&-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2+\lvert\mathbf r\rvert^2\Bigl((12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\hat\mu+\tfrac83\lVert R_\perp\rVert^2\hat\mu^2\Bigr)\\
&+(4w-4m)\frac{\lVert R_\perp\rVert^3(4\hat\mu^3-3\hat\mu)}{\sqrt6}+\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2\Bigr\}.
\end{aligned}
$$

*证明。* 先证恒等式。由引理 2，$\mathcal K=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2+(12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac43d^2+2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$。记 $\alpha_i=\mathbf q_i^{\!\top}\mathbf r$。$\mathbf r$ 在 $\mathbf e$ 的正交补里，所以 $\mathbf r=\sum_i\alpha_i\mathbf q_i$，$\lvert\mathbf r\rvert^2=\sum_i\alpha_i^2$，$\mathbf r^{\!\top}R_\perp\mathbf r=\sum_i\mu_i\alpha_i^2$，$\lvert R_\perp\mathbf r\rvert^2=\sum_i\mu_i^2\alpha_i^2$。于是 $\sum_i\alpha_i^2\mathcal K_{\mathrm v}(\mu_i)$ 等于 $\lvert\mathbf r\rvert^2$ 乘 $\mathcal K_{\mathrm v}$ 里不含 $\mu$ 的四项，加上 $\lvert\mathbf r\rvert^2\bigl((12w+4m)\,\mathbf r^{\!\top}R_\perp\mathbf r+4\lvert R_\perp\mathbf r\rvert^2\bigr)$。与 $\lvert\mathbf r\rvert^2\mathcal K$ 比较，只需证明 $\tfrac43d^2+\lVert G_\perp\rVert^2=2\lvert R_\perp\mathbf r\rvert^2+\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2$。$\Pi_{\mathbf e}^\perp(\mathbf r\mathbf r^{\!\top}+R_\perp^2)\Pi_{\mathbf e}^\perp=\mathbf r\mathbf r^{\!\top}+R_\perp^2$ 的迹是 $\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2$，范数的平方是 $\lvert\mathbf r\rvert^4+2\lvert R_\perp\mathbf r\rvert^2+\lVert R_\perp^2\rVert^2$，而 $\lVert R_\perp^2\rVert^2=\sum_i\mu_i^4=\tfrac12\lVert R_\perp\rVert^4$（事实 4 第三条的牛顿恒等式）。在三维的正交补上去掉迹的部分，范数的平方减少迹的平方的三分之一，所以 $\lVert G_\perp\rVert^2=\lvert\mathbf r\rvert^4+2\lvert R_\perp\mathbf r\rvert^2+\tfrac12\lVert R_\perp\rVert^4-\tfrac13\bigl(\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2\bigr)^2=2\lvert R_\perp\mathbf r\rvert^2+\tfrac23\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2$。又 $d=\tfrac12\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)$，$\tfrac43d^2=\tfrac13\bigl(\lvert\mathbf r\rvert^2-\tfrac12\lVert R_\perp\rVert^2\bigr)^2$，两式相加即得。

再证下界。$\mathbf r\ne0$ 时，$\mathcal K$ 是 $\mathcal K_{\mathrm v}(\mu_i)$ 以 $\alpha_i^2/\lvert\mathbf r\rvert^2$ 为权的平均，不小于其中最小的一个。$\mathbf r=0$ 时，由引理 2 与上面的恒等式，$\mathcal K=-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(4w-4m)\operatorname{Tr}R_\perp^3+\tfrac14\lVert R_\perp\rVert^4=\mathcal K_{\mathrm v}(\mu_1)$。所以总有 $\mathcal K\ge\min_i\mathcal K_{\mathrm v}(\mu_i)$。固定 $i$。由事实 4 第一条，$\lvert\mu_i\rvert\le\sqrt{2/3}\,\lVert R_\perp\rVert$，所以可以写 $\mu_i=\sqrt{2/3}\,\lVert R_\perp\rVert\hat\mu_i$，$\hat\mu_i\in[-1,1]$（$R_\perp=0$ 时取 $\hat\mu_i=0$），于是 $4\mu_i^2=\tfrac83\lVert R_\perp\rVert^2\hat\mu_i^2$。$\mu_i$ 是特征多项式 $t^3-\tfrac12\lVert R_\perp\rVert^2t-\det R_\perp$ 的根，而 $\operatorname{Tr}R_\perp^3=3\det R_\perp$（事实 4 第二条），所以 $\operatorname{Tr}R_\perp^3=3\mu_i^3-\tfrac32\lVert R_\perp\rVert^2\mu_i=\lVert R_\perp\rVert^3(4\hat\mu_i^3-3\hat\mu_i)/\sqrt6$。代入后，$\mathcal K_{\mathrm v}(\mu_i)$ 就是花括号在 $\hat\mu=\hat\mu_i$ 处的值，不小于 $\underline{\mathcal K}$。∎

与第 5 节引理 4 第 3 步相比，$\underline{\mathcal K}$ 不丢掉 $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$，也不把 $\mathbf r^{\!\top}R_\perp\mathbf r$ 与 $\operatorname{Tr}R_\perp^3$ 分别取最坏；它不需要 $12w+4m>0$ 或 $w-m\ge0$。

**引理 W（记忆不等式在特征基里给出的约束；手工推导）。** 设 $\mathsf S$ 满足事实 2 的记忆不等式 $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$，$\boldsymbol\beta\ne0$。记 $a_{\mathrm M}=w+3m-4\breve x^2/c$，$\mu_i,\mathbf q_i$ 与 $\alpha_i=\mathbf q_i^{\!\top}\mathbf r$ 同引理 2′。则

- $w-m+\mu_i\ge0$（$i=1,2,3$），特别地 $w-m\ge0$；
- (W5) $\lVert R_\perp\rVert\le\sqrt6\,(w-m)$；
- 若 $w-m+\mu_i=0$，则 $\alpha_i=0$；并且 $\sum_{i:\,\alpha_i\ne0}\alpha_i^2/(w-m+\mu_i)\le a_{\mathrm M}$；
- (M) $\lvert\mathbf r\rvert^2\le a_{\mathrm M}\bigl(w-m+\sqrt{2/3}\,\lVert R_\perp\rVert\bigr)$。

*证明。* $\boldsymbol\beta\boldsymbol\beta^{\!\top}=4\breve x^2\mathbf e\mathbf e^{\!\top}$，所以 $A-\tfrac{4\breve x^2}c\,\mathbf e\mathbf e^{\!\top}\succeq0$。在第一份的正交基 $\mathbf e,\mathbf q_1,\mathbf q_2,\mathbf q_3$ 里写这个矩阵：由 $A=w\Pi_1+X$ 与本节开头 $X$ 的分解（$T_{\mathbf e}$ 在 $\mathbf e$ 上是 $3$、在正交补上是 $-1$），它的 $\mathbf e\mathbf e$ 元是 $a_{\mathrm M}$，$\mathbf e$ 与 $\mathbf q_i$ 之间的元是 $\mathbf e^{\!\top}X\mathbf q_i=\alpha_i$，$\mathbf q_1,\mathbf q_2,\mathbf q_3$ 上的块是对角的，对角元是 $w-m+\mu_i$。半正定阵的对角元非负，这给出 $a_{\mathrm M}\ge0$ 与第一条；三个 $\mu_i$ 之和为零，三式相加得 $w-m\ge0$。(W5)：$R_\perp=0$ 时由第一条直接得到。设 $R_\perp\ne0$，同引理 2′ 的证明写 $\mu_i=\sqrt{2/3}\,\lVert R_\perp\rVert\hat\mu_i$，于是 $\hat\mu_i\le1$，$\sum_i\hat\mu_i=0$，$\sum_i\hat\mu_i^2=\tfrac32$，所以 $\sum_i(\hat\mu_i-1)(\hat\mu_i+\tfrac12)=0$；若三个 $\hat\mu_i$ 都大于 $-\tfrac12$，各项都不大于零，和为零迫使三个都等于 $1$，与和为零矛盾。所以最小的 $\hat\mu_i\le-\tfrac12$，即最小的 $\mu_i\le-\lVert R_\perp\rVert/\sqrt6$，由第一条得 (W5)。第三条：半正定阵里对角元为零的行整行为零，所以 $w-m+\mu_i=0$ 时 $\alpha_i=0$；去掉这些行与列，$\mathbf q_i$ 上剩下的对角块正定，舒尔补非负就是所说的不等式。(M)：由事实 4 第一条，$\mu_i\le\sqrt{2/3}\,\lVert R_\perp\rVert$，所以第三条的和不小于 $\lvert\mathbf r\rvert^2/(w-m+\sqrt{2/3}\,\lVert R_\perp\rVert)$；分母为零时 $R_\perp=0$、$w=m$，由第三条每个 $\alpha_i=0$，$\mathbf r=0$。∎

**推论（$\hat\mu_i$ 的可取范围；手工推导）。** 在引理 W 的假设下设 $R_\perp\ne0$，记 $u_{\mathrm{lo}}=-(w-m)/(\sqrt{2/3}\,\lVert R_\perp\rVert)$；由引理 W 的第一条，每个 $\hat\mu_i\ge u_{\mathrm{lo}}$，由 (W5)，$u_{\mathrm{lo}}\le-\tfrac12$。$-1<u_{\mathrm{lo}}\le-\tfrac12$ 时记

$$
\mathcal M=[u_{\mathrm{lo}},u_-]\cup[u_+,1],\qquad u_\mp=\tfrac12\bigl(-u_{\mathrm{lo}}\mp\sqrt3\,\sqrt{1-u_{\mathrm{lo}}^2}\bigr);
$$

$u_{\mathrm{lo}}\le-1$ 时可取集合是 $\mathcal M=[-1,1]$。则 $\mathcal M$ 恰是满足下面条件的数 $s$ 的集合：第一份里 $\mathbf e$ 的正交补上有一个迹为零、范数为 $\lVert R_\perp\rVert$ 的对称阵，它的三个归一化本征值（本征值除以 $\sqrt{2/3}\,\lVert R_\perp\rVert$）都不小于 $u_{\mathrm{lo}}$，而 $s$ 是其中之一。特别地，每个 $\hat\mu_i\in\mathcal M$。

*证明。* 三个归一化本征值之和为零、平方和为 $\tfrac32$，所以给定其中一个 $s\in[-1,1]$，另两个由 $s$ 确定，是 $\tfrac12\bigl(-s\pm\sqrt3\sqrt{1-s^2}\bigr)$；写 $s=\cos\phi$，$\phi\in[0,\pi]$（这里的 $\phi$ 只是角，与第 4 节区域 1 的 $\varphi$ 无关），它们是 $\cos(\phi\pm\tfrac{2\pi}3)$，较小的是 $\cos(\phi+\tfrac{2\pi}3)$。反过来，每个 $s\in[-1,1]$ 都能这样出现（取这三个数为本征值）。归一化本征值都不小于 $-1$，所以 $u_{\mathrm{lo}}\le-1$ 时条件总成立。设 $-1<u_{\mathrm{lo}}\le-\tfrac12$。$\phi+\tfrac{2\pi}3\in[\tfrac{2\pi}3,\tfrac{5\pi}3]$，余弦在这个区间上先减后增，所以 $\cos(\phi+\tfrac{2\pi}3)\ge u_{\mathrm{lo}}$ 当且仅当 $\phi\le\arccos u_{\mathrm{lo}}-\tfrac{2\pi}3$ 或 $\phi\ge\tfrac{4\pi}3-\arccos u_{\mathrm{lo}}$，即 $s\ge u_+$ 或 $s\le u_-$（展开 $\cos(\arccos u_{\mathrm{lo}}-\tfrac{2\pi}3)$ 与 $\cos(\tfrac{4\pi}3-\arccos u_{\mathrm{lo}})$）。再加上 $s\ge u_{\mathrm{lo}}$；而 $u_--u_{\mathrm{lo}}=-\tfrac32u_{\mathrm{lo}}-\tfrac{\sqrt3}2\sqrt{1-u_{\mathrm{lo}}^2}\ge0$，因为 $u_{\mathrm{lo}}^2\ge\tfrac14$ 推出 $\tfrac94u_{\mathrm{lo}}^2\ge\tfrac34(1-u_{\mathrm{lo}}^2)$。所以集合是 $\mathcal M$。∎

所以引理 2′ 的下界里，花括号的最小值可以只在 $\mathcal M$ 上取（$R_\perp=0$ 时取在 $[-1,1]$ 上，这时花括号与 $\hat\mu$ 无关）；记这个最小值为 $\underline{\mathcal K}_W$，则 $\mathcal K\ge\min_i\mathcal K_{\mathrm v}(\mu_i)\ge\underline{\mathcal K}_W\ge\underline{\mathcal K}$。引理 W、它的推论与 $\underline{\mathcal K}_W$ 只用于 $\mathcal U$ 的两段（第 5 节）；由事实 2，轨道上每一拍都满足引理 W 的假设。

## 下一拍的 $\tilde y'$

设 $\varpi>0$，$\mathbf e'$ 由 (1) 给出。对第一份上迹为零的对称阵 $N$，记 $\mathrm{pr}'N=N-\tfrac1{12}\langle N,T_{\mathbf e'}\rangle T_{\mathbf e'}$，它是去掉 $T_{\mathbf e'}$ 方向的正交投影（$\lVert T_{\mathbf e'}\rVert^2=12$）。下一拍的坐标以 $\mathbf e'$ 定出，$\langle X',T_{\mathbf e'}\rangle=4\,\mathbf e'^{\!\top}X'\mathbf e'=12m'$，所以 $\tilde X'=\mathrm{pr}'X'$，$\tilde y'=\lVert\mathrm{pr}'X'\rVert$。$\operatorname{diag}$ 保持迹，所以 $\operatorname{diag}Z$ 的迹为零；正交投影不增大范数。由 (F2) 与三角不等式，

$$
\nu\,\tilde y'\ \le\ c\,y_Z+\varepsilon\sqrt{\mathcal G},\qquad y_Z=\lVert\mathrm{pr}'Z\rVert . \tag{3}
$$

**引理 3（$y_Z$ 的界；分量公式是恒等式，手工推导，另用符号计算核对）。** 设 $\varpi>0$，$w-m\ge0$。记

$$
j_0=\frac{3\hat\zeta\varpi^2+2(2w+2m)\varpi\lvert\mathbf r\rvert^2-\hat\zeta\lvert\mathbf r\rvert^2}{p^2},\qquad j_1=\frac{\lvert\mathbf r\rvert\bigl[(2w+2m)(\varpi^2-\lvert\mathbf r\rvert^2)-4\hat\zeta\varpi\bigr]}{p^2},\qquad j_2=\frac{\lvert\mathbf r\rvert^2\bigl(4\hat\zeta-2\varpi(2w+2m)\bigr)}{p^2}.
$$

则 $j_0=\mathbf e'^{\!\top}Z_1\mathbf e'$，$\lVert\mathrm{pr}'Z_1\rVert^2=2j_1^2+\tfrac23j_2^2$，并且

$$
y_Z\ \le\ y_1+y_2,\qquad y_1^2=2j_1^2+\tfrac23j_2^2+(2w-2m)^2\lVert R_\perp\rVert^2+\tfrac83(2w-2m)\sqrt{2/3}\,\frac{\lVert R_\perp\rVert\lvert\mathbf r\rvert^2\lvert j_0\rvert}{p^2},\quad y_1\ge0 .
$$

*证明。* $\mathbf r=0$ 时 $\mathbf e'=\mathbf e$，$Z_1=\hat\zeta T_{\mathbf e}$，$\mathrm{pr}'Z_1=0$，$j_0=3\hat\zeta$，$j_1=j_2=0$。设 $\mathbf r\ne0$，$\hat{\mathbf r}=\mathbf r/\lvert\mathbf r\rvert$。$Z_1$ 在 $\mathbf e,\hat{\mathbf r}$ 张成的平面上是 $\begin{pmatrix}3\hat\zeta&(2w+2m)\lvert\mathbf r\rvert\\ (2w+2m)\lvert\mathbf r\rvert&-\hat\zeta\end{pmatrix}$，在平面的二维正交补上是 $-\hat\zeta$ 乘单位阵。平面上换到 $\mathbf e'=(\varpi\mathbf e+\lvert\mathbf r\rvert\hat{\mathbf r})/p$ 与 $\mathbf e'_\perp=(-\lvert\mathbf r\rvert\mathbf e+\varpi\hat{\mathbf r})/p$，直接相乘得 $\mathbf e'^{\!\top}Z_1\mathbf e'=j_0$，$\mathbf e'^{\!\top}_\perp Z_1\mathbf e'=j_1$，$\mathbf e'^{\!\top}_\perp Z_1\mathbf e'_\perp=2\hat\zeta-j_0$（$Z_1$ 的迹为零，平面上两对角元之和为 $2\hat\zeta$）。$\mathrm{pr}'Z_1=Z_1-\tfrac13j_0T_{\mathbf e'}$，在 $\mathbf e',\mathbf e'_\perp$ 上是 $\begin{pmatrix}0&j_1\\j_1&2\hat\zeta-\tfrac23j_0\end{pmatrix}$，在二维正交补上是 $(\tfrac13j_0-\hat\zeta)$ 乘单位阵，所以 $\lVert\mathrm{pr}'Z_1\rVert^2=2j_1^2+6(\hat\zeta-\tfrac13j_0)^2$；又 $3\hat\zeta-j_0=j_2$，这给出 $2j_1^2+\tfrac23j_2^2$。由引理 1 与三角不等式，$y_Z\le\lVert\mathrm{pr}'(Z_1+(2w-2m)R_\perp)\rVert+\lVert\mathrm{pr}'Z_2\rVert$，后一项不超过 $\lVert Z_2\rVert\le y_2$。展开前一项的平方：

- $\lVert\mathrm{pr}'R_\perp\rVert\le\lVert R_\perp\rVert$；
- 交叉项：$\mathrm{pr}'$ 是正交投影，$\langle Z_1,R_\perp\rangle=0$，$\langle R_\perp,T_{\mathbf e'}\rangle=4\,\mathbf e'^{\!\top}R_\perp\mathbf e'$，$\langle Z_1,T_{\mathbf e'}\rangle=4j_0$，所以 $\langle\mathrm{pr}'Z_1,\mathrm{pr}'R_\perp\rangle=-\tfrac43j_0\,\mathbf e'^{\!\top}R_\perp\mathbf e'$；
- $R_\perp\mathbf e=0$，所以 $\mathbf e'^{\!\top}R_\perp\mathbf e'=\mathbf r^{\!\top}R_\perp\mathbf r/p^2$，由事实 4 它的绝对值不超过 $\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2/p^2$；
- 交叉项乘的是 $2(2w-2m)\ge0$，所以可以换成它的绝对值的上界。

合起来就是 $y_1^2$。$w=m$ 时交叉项与 $(2w-2m)^2\lVert R_\perp\rVert^2$ 的系数都是零，结论照样成立。∎

## 势函数与一拍的标量下界

前五段（$c\le\tfrac7{20}$）用下面的势函数 $\mathcal V$。取常数 $b\ge\tfrac12$、$k>0$、$g>1$（第 7 节的表按 $c$ 所在的段给出），令

$$
\mathcal V=L+bQ-kc^2\,\breve x\,\tilde y^2,\qquad E=\nu\,\mathcal V'-g\nu\,\mathcal V .
$$

$\nu>0$，所以 $\mathcal V'\ge g\mathcal V$ 当且仅当 $E\ge0$。再记

$$
a_{\mathcal G}=b(1-c^2)\nu,\qquad a_Y=kc^3\breve x\,p,\qquad \mathrm{den}=a_{\mathcal G}-a_Y\varepsilon^2,\qquad C_Q=1-g\nu b+\frac{bc^2F_Q}{\nu},\qquad y_+=y_1+y_2,\qquad \mathrm{Cre}=\frac{a_Ya_{\mathcal G}\,c^2y_+^2}{\mathrm{den}\,\nu^2},
$$

$$
\begin{aligned}
\mathcal R={}&\frac{bc^2}{\nu}\Bigl[-(20wm+4m^2+\breve x^2)\lVert R_\perp\rVert^2+(8wm+8m^2-6\breve x^2)\lvert\mathbf r\rvert^2-(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2\\
&\qquad-(4w-4m)\frac{\lVert R_\perp\rVert^3}{\sqrt6}+\tfrac43d^2\Bigr]+g\nu kc^2\,\breve x\,\tilde y^2-\mathrm{Cre}.
\end{aligned}
$$

**引理 4（一拍的标量下界；手工推导，只用事实 1、4 与引理 1 至 3）。** 设 $L\ge0$，$w-m\ge0$，$w+3m\ge0$，$\mathrm{den}>0$。则

$$
E\ \ge\ E_-,\qquad E_-=L\bigl(2-g\nu+\tfrac14L\bigr)+C_Q\,Q+\frac{bc^2P_m}{\nu}+\mathcal R .
$$

*证明。* 由 $L\ge0$，$w=1+\tfrac14L\ge1$；由 $w+3m\ge0$，$\varpi=w+1+3m\ge1>0$，所以 (1)、(3) 与引理 3 可用；$12w+4m=\tfrac43(w+3m)+\tfrac{32}3w>0$。分四步。

1. *代入一拍的精确式。* 由 (F1)(F3)，$\nu L'=2L+\tfrac14L^2+Q$，$b\nu Q'=bc^2Q(\mathsf S^2)/\nu+b(1-c^2)\mathcal G/\nu$。由 (1)，$kc^2\nu\,\breve x'\tilde y'^2=kc^3\breve xp\,\tilde y'^2=a_Y\tilde y'^2$；由 (3)，$\nu^2\tilde y'^2\le(cy_Z+\varepsilon\sqrt{\mathcal G})^2$。又 $b(1-c^2)\mathcal G/\nu=a_{\mathcal G}\mathcal G/\nu^2$。所以

$$
E\ \ge\ 2L+\tfrac14L^2+Q+\frac{bc^2Q(\mathsf S^2)}{\nu}+\frac{a_{\mathcal G}\mathcal G-a_Y\bigl(cy_Z+\varepsilon\sqrt{\mathcal G}\bigr)^2}{\nu^2}-g\nu\bigl(L+bQ-kc^2\breve x\tilde y^2\bigr).
$$

2. *对 $\sqrt{\mathcal G}$ 取最小。* 记 $G=\sqrt{\mathcal G}\ge0$。$a_{\mathcal G}G^2-a_Y(cy_Z+\varepsilon G)^2=\mathrm{den}\,G^2-2a_Ycy_Z\varepsilon\,G-a_Yc^2y_Z^2$；$\mathrm{den}>0$，所以它在 $G=a_Ycy_Z\varepsilon/\mathrm{den}$ 处取最小值

$$
-a_Yc^2y_Z^2-\frac{(a_Ycy_Z\varepsilon)^2}{\mathrm{den}}=-\frac{a_Yc^2y_Z^2\,(\mathrm{den}+a_Y\varepsilon^2)}{\mathrm{den}}=-\frac{a_Ya_{\mathcal G}\,c^2y_Z^2}{\mathrm{den}} .
$$

   $a_Y\ge0$，$a_{\mathcal G}>0$，由引理 3，$0\le y_Z\le y_+$，所以这一项除以 $\nu^2$ 之后不小于 $-\mathrm{Cre}$。

3. *展开 $Q(\mathsf S^2)$。* 把引理 2 代入 $bc^2Q(\mathsf S^2)/\nu$（$bc^2/\nu>0$）：丢掉非负的 $2\lvert R_\perp\mathbf r\rvert^2+\lVert G_\perp\rVert^2$；由事实 4 与 $12w+4m>0$，$(12w+4m)\mathbf r^{\!\top}R_\perp\mathbf r\ge-(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$；由事实 4 与 $w-m\ge0$，$(4w-4m)\operatorname{Tr}R_\perp^3\ge-(4w-4m)\lVert R_\perp\rVert^3/\sqrt6$，$w=m$ 时这一项的系数为零。
4. *整理。* $L$ 的项：$2L+\tfrac14L^2-g\nu L=L(2-g\nu+\tfrac14L)$。$Q$ 的项：$Q-g\nu bQ+bc^2F_QQ/\nu=C_QQ$。储能项：$+g\nu kc^2\breve x\tilde y^2$。其余各项合起来就是 $bc^2P_m/\nu+\mathcal R$。∎

$P_m\ge0$：$w-1=\tfrac14L\ge0$，$3w+1+6m=(w+1)+2(w+3m)\ge w+1>0$。

**后两段的势函数。** 数值上（`NUM`），$\mathcal V$ 这一类势函数（常数 $b$，单个储能项 $kc^2\breve x\tilde y^2$）加上引理 4 的界大约只能用到 $c\approx0.37$ 至 $0.38$，有三处同时收紧：$b$ 要随 $c$ 增大，而 $g$ 接近 $1$ 时 $C_Q\ge0$ 给 $b$ 一个上限，$C_Q$ 的余量趋于零；第 6 节的区域 2 里（$\tilde y$ 远大于 $\breve x$、$\theta_\perp\approx0.77$）三次项 $(12w+4m)\sqrt{2/3}\,\lVert R_\perp\rVert\lvert\mathbf r\rvert^2$ 的损失超过 $C_QQ$；起点的 (A3) 给 $k$ 一个上限，它在 $c=0.38$ 时约为 $32$；$\breve x$ 大时 $\mathrm{Cre}$ 与 $\mathrm{den}$ 也要求 $k$ 不能太大，区域 1 的余量却随 $k$ 减小而变小。所以 $\tfrac7{20}\le c\le\tfrac{21}{50}$ 的两段改用下面的势函数 $\mathcal P$，与 $\mathcal V$ 有三处不同。第一，三次项用引理 2′ 的 $\underline{\mathcal K}$，不再分别取最坏。第二，$Q$ 的系数 $b$ 随 $(w-1,\breve x)$ 变化。第三，限幅：$Q$ 大时，$bQ$ 给 $Q$ 记的值比下一拍的 $L'$ 能兑现的 $Q/\nu$（由 (F1)）多，$C_Q\ge0$ 给 $b$ 的上限就来自这里；所以 $Q$ 超过 $\breve x^2$ 的部分改按较小的常数系数 $b_{\mathrm B}$ 记。储能项也在 $\tilde y=\ell\breve x$ 处截平，这样下一拍的储能项另有一个不依赖 $\tilde y'$ 的上界（下面的 $\mathrm{Cap}$）。

取常数 $b_{\mathrm B}>0$ 与 $(w-1,\breve x)$ 的函数 $b$（第 7 节的表给出；在第 6 节定义的矩形 $\mathcal D$ 上 $b>b_{\mathrm B}$，$b>\tfrac12$），常数 $k>0$、$g>1$、$\ell$（$\ell^2\ge12$）也由第 7 节给出，令

$$
\mathrm{st}=kc^2\,\breve x\min\bigl(\tilde y^2,\ell^2\breve x^2\bigr),\qquad \mathcal P_{\mathrm A}=L+bQ-\mathrm{st},\qquad \mathcal P_{\mathrm B}=L+b_{\mathrm B}Q+(b-b_{\mathrm B})\breve x^2-\mathrm{st},\qquad \mathcal P=\min(\mathcal P_{\mathrm A},\mathcal P_{\mathrm B}).
$$

下一拍的 $b'=b(w'-1,\breve x')$，$\mathrm{st}',\mathcal P'_{\mathrm A},\mathcal P'_{\mathrm B},\mathcal P'$ 由下一拍的量同样定义。对两条线 $\star\in\{\mathrm A,\mathrm B\}$ 记 $b'_{\mathrm A}=b'$，$b'_{\mathrm B}=b_{\mathrm B}$，于是两条线可以一起写成

$$
\mathcal P'_\star=L'+b'_\star Q'+(b'-b'_\star)\breve x'^2-\mathrm{st}' .
$$

**事实 5（两条势函数的组合；手工推导，另用符号计算核对）。**

- (i) $\mathcal P_{\mathrm B}-\mathcal P_{\mathrm A}=(b-b_{\mathrm B})(\breve x^2-Q)$。所以 $b>b_{\mathrm B}$ 时，$Q\le\breve x^2$ 处 $\mathcal P=\mathcal P_{\mathrm A}$，$Q\ge\breve x^2$ 处 $\mathcal P=\mathcal P_{\mathrm B}$。
- (ii) 对 $\chi\in[0,1]$ 记 $b_\chi=\chi b+(1-\chi)b_{\mathrm B}$，$\mathcal P_\chi=L+b_\chi Q+(b-b_\chi)\breve x^2-\mathrm{st}$（下标 $\chi$ 是混合系数；第 7、8 节里 $b_0,b_n,\mathcal P_0,\mathcal P_n$ 的下标是拍数）。则 $\mathcal P_\chi=\chi\mathcal P_{\mathrm A}+(1-\chi)\mathcal P_{\mathrm B}\ge\mathcal P$。
- (iii) 设 $\mathcal P>0$。对 $\chi\in[0,1]$、$\varkappa\ge0$ 记 $E_\star=\nu\,\mathcal P'_\star-(g\nu+\varkappa)\,\mathcal P_\chi$。若对每条线 $\star$ 各有一组 $\chi\in[0,1]$、$\varkappa\ge0$ 使 $E_\star\ge0$，则 $\mathcal P'\ge g\,\mathcal P$。

*证明。* (i)(ii) 直接展开。(iii)：$\mathcal P_\chi\ge\mathcal P>0$，$\varkappa\ge0$，所以 $\nu\mathcal P'_\star\ge(g\nu+\varkappa)\mathcal P_\chi\ge g\nu\,\mathcal P_\chi\ge g\nu\,\mathcal P$；除以 $\nu>0$ 得 $\mathcal P'_\star\ge g\mathcal P$。两条线都成立，所以 $\mathcal P'=\min(\mathcal P'_{\mathrm A},\mathcal P'_{\mathrm B})\ge g\mathcal P$。∎

(i) 只说明 $\mathcal P$ 在哪一侧取哪条线，下面的论证不用它。(iii) 里的 $\chi,\varkappa$ 可以对每一点、每条线分别取；第 7 节的证书按盒子、按线选取。对每条线记

$$
a_{\mathcal G\star}=b'_\star(1-c^2)\nu,\qquad \mathrm{den}_\star=a_{\mathcal G\star}-a_Y\varepsilon^2,\qquad \mathrm{Cre}_\star=\frac{a_Ya_{\mathcal G\star}\,c^2y_+^2}{\mathrm{den}_\star\,\nu^2},\qquad \mathrm{Cap}=\frac{k\ell^2c^5\,\breve x^3p^3}{\nu^2},
$$

$$
\mathrm{AL}_\star=2+\tfrac14L-g\nu+\frac{3b'_\star c^2\breve x^2(3w+1+6m)}{\nu},\qquad C_\star=1-g\nu b+\frac{b'_\star c^2F_Q}{\nu},\qquad \mathrm{dam}_\star=\frac{b'_\star c^2\,\underline{\mathcal K}}{\nu}-\min(\mathrm{Cre}_\star,\mathrm{Cap}),\qquad \mathrm{ext}_\star=\nu(b'-b'_\star)\breve x'^2,
$$

其中 $a_Y=kc^3\breve x\,p$ 与 $y_+=y_1+y_2$ 同引理 4，$\mathrm{den}_\star\le0$ 时令 $\mathrm{Cre}_\star=+\infty$。$\mathrm{ext}_{\mathrm A}=0$；$b'=b$ 时 $C_{\mathrm A}$ 就是引理 4 的 $C_Q$。

**引理 4′（每条线的标量下界；手工推导，只用事实 1、4，引理 1 至 3 与引理 2′）。** 设 $w-m\ge0$，$w+3m\ge0$，$b'_\star>0$，$\chi,\varkappa$ 是实数，$E_\star=\nu\,\mathcal P'_\star-(g\nu+\varkappa)\,\mathcal P_\chi$。则

$$
E_\star\ \ge\ L(\mathrm{AL}_\star-\varkappa)+Q\Bigl(1+\frac{b'_\star c^2F_Q}{\nu}-(g\nu+\varkappa)b_\chi\Bigr)-(g\nu+\varkappa)(b-b_\chi)\breve x^2+(g\nu+\varkappa)\,\mathrm{st}+\mathrm{dam}_\star+\mathrm{ext}_\star . \tag{4}
$$

若还有 $Q<0$、$\mathcal P>0$、$b>0$，取 $\chi=1$、$\varkappa=0$，记 $C_\star^+=\max(C_\star,0)$，则

$$
E_\star\ \ge\ L\Bigl(\mathrm{AL}_\star-\frac{C_\star^+}{b}\Bigr)+\mathrm{st}\Bigl(g\nu+\frac{C_\star^+}{b}\Bigr)+\mathrm{dam}_\star+\mathrm{ext}_\star . \tag{5}
$$

*证明。* 由 $w+3m\ge0$，$\varpi=w+1+3m\ge1>0$，所以 (1)、(3) 与引理 3 可用。分四步。

1. *代入一拍的精确式。* 由 (F1)(F3) 与 $\mathcal K$ 的定义，$\nu L'=2L+\tfrac14L^2+Q$，$\nu b'_\star Q'=b'_\star c^2(F_QQ+P_m+\mathcal K)/\nu+a_{\mathcal G\star}\mathcal G/\nu^2$，而 $\nu(b'-b'_\star)\breve x'^2=\mathrm{ext}_\star$。$P_m=3L\breve x^2(3w+1+6m)$，所以 $2L+\tfrac14L^2+b'_\star c^2P_m/\nu=L(\mathrm{AL}_\star+g\nu)$。
2. *储能项。* $\mathrm{st}'\le kc^2\breve x'\tilde y'^2$，$\mathrm{st}'\le kc^2\ell^2\breve x'^3$。由 (1)，$\nu kc^2\breve x'\tilde y'^2=a_Y\tilde y'^2$，$\nu kc^2\ell^2\breve x'^3=\mathrm{Cap}$。用第一式，与引理 4 第 2 步相同（$b$ 换成 $b'_\star$，$a_{\mathcal G}$ 换成 $a_{\mathcal G\star}$，$\mathrm{den}$ 换成 $\mathrm{den}_\star$），$\mathrm{den}_\star>0$ 时 $a_{\mathcal G\star}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\mathrm{Cre}_\star$。用第二式，并丢掉 $a_{\mathcal G\star}\mathcal G/\nu^2$（它非负，因为 $b'_\star>0$），得 $a_{\mathcal G\star}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\mathrm{Cap}$。所以总有 $a_{\mathcal G\star}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\min(\mathrm{Cre}_\star,\mathrm{Cap})$。
3. *$\mathcal K$ 的下界。* $b'_\star c^2/\nu>0$，由引理 2′，$b'_\star c^2\mathcal K/\nu\ge b'_\star c^2\underline{\mathcal K}/\nu$。
4. *整理。* 合起来，$\nu\mathcal P'_\star\ge L(\mathrm{AL}_\star+g\nu)+Q\bigl(1+b'_\star c^2F_Q/\nu\bigr)+\mathrm{dam}_\star+\mathrm{ext}_\star$；减去 $(g\nu+\varkappa)\mathcal P_\chi=(g\nu+\varkappa)\bigl(L+b_\chi Q+(b-b_\chi)\breve x^2-\mathrm{st}\bigr)$ 即得 (4)。$\chi=1$、$\varkappa=0$ 时 $b_\chi=b$，(4) 化为 $E_\star\ge L\,\mathrm{AL}_\star+C_\star Q+g\nu\,\mathrm{st}+\mathrm{dam}_\star+\mathrm{ext}_\star$。$Q<0$，$C_\star^+\ge C_\star$，所以 $C_\star Q\ge C_\star^+Q$；$\mathcal P>0$ 推出 $\mathcal P_{\mathrm A}>0$，即 $bQ>-L+\mathrm{st}$，而 $C_\star^+\ge0$、$b>0$，所以 $C_\star^+Q\ge C_\star^+(-L+\mathrm{st})/b$。代入即得 (5)。∎

与引理 4 相比，引理 4′ 不要求 $L\ge0$，也不要求 $\mathrm{den}_\star>0$（$\mathrm{den}_\star\le0$ 时只用 $\mathrm{Cap}$）或 $C_\star,\mathrm{AL}_\star$ 的符号：这些量带着符号进入 (4)(5)。$C_\star<0$ 时 (5) 比 (4) 在 $\chi=1$、$\varkappa=0$ 时弱，丢掉了 $C_\star Q>0$。

**$\mathcal U$ 的两段的势函数。** 数值上（`NUM`），$\mathcal P$ 再往上卡住的是 $\tilde y=0$ 的点上线 B 的条件 $C_{\mathrm B}\ge0$，即 $1+b_{\mathrm B}c^2F_Q/\nu\ge g\nu b$：$b_{\mathrm B}$ 越大越容易满足，但 $b_{\mathrm B}$ 必须小于 $b$ 在 $\mathcal D$ 上的最小值，而这一条与第一份的基无关。按两条线在 $\tilde y=0$ 的点上的条件拟合二次或三次的 $b$，在 $[0.43,0.45]$ 与 $[0.45,0.47]$ 上都没有找到余量为正的解，最好的是 $-0.022$；这只是有限网格上的数值，不说明这样的 $b$ 不存在。所以 $\tfrac{21}{50}\le c\le\tfrac9{20}$ 的两段改用下面的势函数 $\mathcal U$，与 $\mathcal P$ 有三处不同。第一，没有线 B，$\mathcal U$ 就是 $\mathcal P_{\mathrm A}$ 的式子。第二，$Q$ 的系数 $b$ 只随 $\breve x$ 变化，是 $[0,\infty)$ 上的分段线性函数，所以下一拍的 $b'$ 不需要 $(w'-1,\breve x')$ 落在矩形 $\mathcal D$ 里。第三，一拍差不先放缩成 (4)(5)，而是写成恒等式（引理 E），阻尼项有三种下界（引理 D），记忆不等式另通过引理 W 进入这些下界。

取常数 $k>0$、$g>1$、$\ell=4$ 与 $[0,\infty)$ 上的分段线性函数 $b$：它在结点 $0,\tfrac1{10},\tfrac15,\tfrac3{10},\tfrac25,\tfrac{23}{50},\tfrac35$ 上取第 7 节表中的值，结点之间线性插值，$\breve x\ge\tfrac35$ 时取 $\tfrac35$ 处的值。表中的结点值都大于 $\tfrac12$，所以处处 $b>\tfrac12$。令

$$
\mathrm{st}=kc^2\,\breve x\min\bigl(\tilde y^2,\ell^2\breve x^2\bigr),\qquad \mathcal U=L+b(\breve x)\,Q-\mathrm{st},\qquad E_{\mathcal U}=\nu\,\mathcal U'-g\nu\,\mathcal U ,
$$

其中 $\mathcal U'$ 由下一拍的量同样定义，$b'=b(\breve x')$；$\nu>0$，所以 $\mathcal U'\ge g\,\mathcal U$ 当且仅当 $E_{\mathcal U}\ge0$。$\mathrm{st}$ 与 $\mathcal P_{\mathrm A}$ 的储能项相同，所以对线 A 定义的 $a_{\mathcal G\mathrm A},\mathrm{den}_{\mathrm A},\mathrm{Cre}_{\mathrm A},\mathrm{Cap},\mathrm{AL}_{\mathrm A},C_{\mathrm A},C_{\mathrm A}^+$ 照原式取，其中 $b=b(\breve x)$，$b'_{\mathrm A}=b'=b(\breve x')$，$k,g,\ell$ 取 $\mathcal U$ 的两段的常数。再记

$$
\mathrm{Dam}=\frac{b'c^2\,\mathcal K}{\nu}+\frac{a_{\mathcal G\mathrm A}\,\mathcal G}{\nu^2}-\nu\,\mathrm{st}',\qquad \mathrm{cr}=\frac{a_Ya_{\mathcal G\mathrm A}\,c^2}{\mathrm{den}_{\mathrm A}\,\nu^2}\quad(\mathrm{den}_{\mathrm A}>0),
$$

于是 $\mathrm{den}_{\mathrm A}>0$ 时 $\mathrm{Cre}_{\mathrm A}=\mathrm{cr}\,y_+^2$。

**引理 E（$\mathcal U$ 的一拍恒等式；手工推导，只用事实 1）。** 设 $\boldsymbol\beta\ne0$，$\varpi>0$。则对 $Q$ 的任何符号，

$$
E_{\mathcal U}=L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}\,Q+g\nu\,\mathrm{st}+\mathrm{Dam}.
$$

*证明。* 与引理 4′ 第 1 步相同，只是不放缩：由 (F1)(F3) 与 $\mathcal K$ 的定义，$\nu\,\mathcal U'=2L+\tfrac14L^2+Q+b'c^2(F_QQ+P_m+\mathcal K)/\nu+a_{\mathcal G\mathrm A}\mathcal G/\nu^2-\nu\,\mathrm{st}'$（$b'(1-c^2)\mathcal G/\nu=a_{\mathcal G\mathrm A}\mathcal G/\nu^2$）。减去 $g\nu\,\mathcal U=g\nu(L+bQ-\mathrm{st})$，按 $L$、$Q$ 合并：由 $P_m=3L\breve x^2(3w+1+6m)$，$2L+\tfrac14L^2-g\nu L+b'c^2P_m/\nu=L\,\mathrm{AL}_{\mathrm A}$；$Q-g\nu bQ+b'c^2F_QQ/\nu=C_{\mathrm A}Q$；其余各项是 $g\nu\,\mathrm{st}+\mathrm{Dam}$。∎

**引理 D（$\mathrm{Dam}$ 的下界；手工推导，只用事实 1、4，引理 1 至 3，引理 2′、引理 W 及其推论与式 (1)、(3)）。** 设 $\mathsf S$ 满足事实 2 的记忆不等式，$\boldsymbol\beta\ne0$，$\varpi>0$，$b'>0$。则

- (D1) 若 $\mathrm{den}_{\mathrm A}>0$，则 $\mathrm{Dam}\ge b'c^2\underline{\mathcal K}_W/\nu-\mathrm{Cre}_{\mathrm A}$；
- (D2) $\mathrm{Dam}\ge b'c^2\underline{\mathcal K}_W/\nu-\mathrm{Cap}$。

(D3) 设 $u\in[\tfrac12,1]$ 是三个 $\hat\mu_i$ 中最大的一个（$R_\perp=0$ 时各 $\mu_i=0$，$u$ 可取 $[\tfrac12,1]$ 里任一值），于是适当编号后 $\hat\mu_1=u$，$\hat\mu_{2,3}=\tfrac12\bigl(-u\pm\sqrt3\sqrt{1-u^2}\bigr)$，并且 $\operatorname{Tr}R_\perp^3=\lVert R_\perp\rVert^3(4u^3-3u)/\sqrt6$。记

$$
\Omega_i=F_QQ+P_m+12\breve x^2p^2+\mathcal K_{\mathrm v}(\mu_i),\qquad h_i=\frac{\lvert\mathbf r\rvert^2}{w-m+\mu_i},
$$

$$
\vartheta_i=\frac{3\hat\zeta\varpi^2+2\varpi\,(2w+2m+\mu_i)\lvert\mathbf r\rvert^2+\lvert\mathbf r\rvert^2\bigl(-\hat\zeta+(2w-2m)\mu_i+\tfrac23\lvert\mathbf r\rvert^2+\mu_i^2-\tfrac13\lVert R_\perp\rVert^2\bigr)}{p^2}
$$

（$\mathcal K_{\mathrm v}$ 同引理 2′；$\mathbf r=0$ 时 $h_i=0$，$w-m+\mu_i=0<\lvert\mathbf r\rvert^2$ 时 $h_i=+\infty$，$\sigma=0$ 时 $\sigma h_i$ 取 $0$）。则对任意实数 $\vartheta_\circ$ 与 $\sigma\ge0$，

$$
\begin{aligned}
\mathrm{Dam}\ &\ge\ \min_i\Bigl[\frac{b'c^2}{\nu}\,\mathcal K_{\mathrm v}(\mu_i)+\sigma h_i\Bigr]-\sigma a_{\mathrm M}-\mathrm{Cap},\\
\mathrm{Dam}\ &\ge\ \min_i\Bigl[\frac{b'c^2}{\nu}\,\mathcal K_{\mathrm v}(\mu_i)-\mathrm{cr}\Bigl(\Omega_i-\tfrac43\bigl(2\vartheta_\circ\vartheta_i-\vartheta_\circ^2\bigr)\Bigr)+\sigma h_i\Bigr]-\sigma a_{\mathrm M}\qquad(\mathrm{den}_{\mathrm A}>0).
\end{aligned}
$$

第 7 节的证书对 $u\in[\tfrac12,1]$ 取最小，所以不需要知道 $\mathsf S$ 真实的 $u$；$\vartheta_\circ$ 与 $\sigma$ 也可以按盒子任取。

*证明。* $\varpi>0$，所以 (1)、(3) 可用；由引理 W 的第一条，$w-m\ge0$，所以引理 3 可用。与引理 4′ 第 2 步相同（$b'_\star$ 换成 $b'$），$\mathrm{den}_{\mathrm A}>0$ 时对 $\sqrt{\mathcal G}$ 取最小得 $a_{\mathcal G\mathrm A}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\mathrm{cr}\,y_Z^2$，并且总有 $a_{\mathcal G\mathrm A}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge-\mathrm{Cap}$（$b'>0$）。(D1)(D2)：再用 $b'c^2\mathcal K/\nu\ge b'c^2\underline{\mathcal K}_W/\nu$（引理 W 的推论）与 $y_Z\le y_+$（引理 3）。

(D3)：由推论的证明，把最大的 $\hat\mu_i$ 写成 $\cos\phi$（$\phi\in[0,\pi]$），另两个是 $\cos(\phi\pm\tfrac{2\pi}3)$；$\cos\phi\ge\cos(\phi-\tfrac{2\pi}3)$ 推出 $\phi\le\tfrac\pi3$，所以 $u=\cos\phi\in[\tfrac12,1]$，另两个就是上面写的两个；$4\hat\mu_i^3-3\hat\mu_i=\cos3\phi$ 对三个都相同，由引理 2′ 的证明得 $\operatorname{Tr}R_\perp^3$ 的式子。下面设 $\mathbf r\ne0$，记 $\omega_i=\alpha_i^2/\lvert\mathbf r\rvert^2$，它们非负、和为 $1$。由引理 2′ 的恒等式，$\mathcal K=\sum_i\omega_i\mathcal K_{\mathrm v}(\mu_i)$；由 (F3) 与 $\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=4\breve x^2p^2$，$\lVert Z\rVert^2=Q(\mathsf S^2)+12\breve x^2p^2=\sum_i\omega_i\Omega_i$。$\langle Z,T_{\mathbf e'}\rangle=4\,\mathbf e'^{\!\top}Z\mathbf e'$，所以 $y_Z^2=\lVert Z\rVert^2-\tfrac43(\mathbf e'^{\!\top}Z\mathbf e')^2$。由引理 1 的分解与 $\mathbf e'=(\varpi\mathbf e+\mathbf r)/p$：$\mathbf e^{\!\top}Z\mathbf e=3\hat\zeta$，$\mathbf e^{\!\top}Z\mathbf r=(2w+2m)\lvert\mathbf r\rvert^2+\mathbf r^{\!\top}R_\perp\mathbf r$，$\mathbf r^{\!\top}Z\mathbf r=-\hat\zeta\lvert\mathbf r\rvert^2+(2w-2m)\,\mathbf r^{\!\top}R_\perp\mathbf r+\mathbf r^{\!\top}G_\perp\mathbf r$，其中 $\mathbf r^{\!\top}G_\perp\mathbf r=\lvert\mathbf r\rvert^4+\lvert R_\perp\mathbf r\rvert^2-\tfrac13\bigl(\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2\bigr)\lvert\mathbf r\rvert^2$；代入 $\mathbf r^{\!\top}R_\perp\mathbf r=\lvert\mathbf r\rvert^2\sum_i\omega_i\mu_i$ 与 $\lvert R_\perp\mathbf r\rvert^2=\lvert\mathbf r\rvert^2\sum_i\omega_i\mu_i^2$，得 $\mathbf e'^{\!\top}Z\mathbf e'=\sum_i\omega_i\vartheta_i$。对任意 $\vartheta_\circ$，$\bigl(\sum_i\omega_i\vartheta_i\bigr)^2\ge2\vartheta_\circ\sum_i\omega_i\vartheta_i-\vartheta_\circ^2$，所以 $y_Z^2\le\sum_i\omega_i\bigl(\Omega_i-\tfrac43(2\vartheta_\circ\vartheta_i-\vartheta_\circ^2)\bigr)$。代入两条路，$\mathrm{Dam}\ge\sum_i\omega_if_i$（$\mathrm{Cap}$ 路另减 $\mathrm{Cap}$），$f_i$ 是方括号里去掉 $\sigma h_i$ 的部分。以下的和只对 $\omega_i>0$ 的 $i$ 求。由引理 W 的第三条，$h_i=+\infty$ 的 $i$ 都有 $\omega_i=0$，并且 $\sum_i\omega_ih_i\le a_{\mathrm M}$。所以对 $\sigma\ge0$，$\sum_i\omega_if_i\ge\sum_i\omega_i(f_i+\sigma h_i)-\sigma a_{\mathrm M}\ge\min_i(f_i+\sigma h_i)-\sigma a_{\mathrm M}$。最后设 $\mathbf r=0$：这时 $\mathcal K_{\mathrm v}(\mu)$ 与 $\mu$ 无关，由引理 2′ 的证明 $\mathcal K=\mathcal K_{\mathrm v}(\mu_i)$，于是 $\lVert Z\rVert^2=\Omega_i$；又 $\mathbf e'=\mathbf e$，$\mathbf e'^{\!\top}Z\mathbf e'=3\hat\zeta=\vartheta_i$，$h_i=0$，所以两条路的界对每个 $i$ 都成立（对 $\vartheta_\circ$ 的线性化同上），减去 $\sigma a_{\mathrm M}\ge0$ 之后仍成立。∎

**引理 P（$\mathcal U>0$ 的用法；手工推导）。** 设 $b>0$，$\mathcal U>0$，即 $L+bQ>\mathrm{st}$。则

- 对任意 $\tau\ge0$，$L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q\ge(\mathrm{AL}_{\mathrm A}-\tau)L+(C_{\mathrm A}-\tau b)Q+\tau\,\mathrm{st}$；
- 若 $Q\ge0$，$L\ge0$，$0\le\tau\le\min(\mathrm{AL}_{\mathrm A},C_{\mathrm A}/b)$，则 $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q\ge\tau\,\mathrm{st}$；
- 若 $Q<0$，则 $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q\ge L\bigl(\mathrm{AL}_{\mathrm A}-C_{\mathrm A}^+/b\bigr)+\mathrm{st}\,C_{\mathrm A}^+/b$；
- $L>\mathrm{st}-bQ$。

*证明。* 第一条两边之差是 $\tau\,\mathcal U\ge0$。第二条由第一条：$(\mathrm{AL}_{\mathrm A}-\tau)L\ge0$，$(C_{\mathrm A}-\tau b)Q\ge0$。第三条同 (5) 的推导：$Q<0$ 时 $C_{\mathrm A}Q\ge C_{\mathrm A}^+Q$，而 $\mathcal U>0$ 给出 $Q>(\mathrm{st}-L)/b$，$C_{\mathrm A}^+\ge0$。第四条就是 $\mathcal U>0$。∎

与引理 4′ 相比，引理 E 不丢掉任何项；$\mathrm{Dam}$ 的三种下界与 $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q+g\nu\,\mathrm{st}$ 的下界可以按点分别选取，第 6 节写出证书要验证的组合。

## 窗口内的约束与一拍引理

**引理 5（窗口内的约束；手工推导，只用事实 1、2）。** 设 $\mathsf S$ 满足事实 2 的两条记忆不等式，$\boldsymbol\beta\ne0$，$0\le L\le L_Q(c)$，并且一拍之后 $L'\le L_Q(c)$。则

- (W1) $0\le L\le L_Q(c)$；
- (W2) $\breve x^2\le c^2w$；
- (W3) $w+3m\ge4\breve x^2/c$，特别地 $w+3m\ge0$；
- (W4) $Q\le L_Q(c)\,\nu-2L-\tfrac14L^2$。

*证明。* (W1) 是假设。(W2)：$4\breve x^2=\breve u\le c^2\mathsf z=4c^2w$。(W3)：$\mathbf e^{\!\top}A\mathbf e=w+3m$，而 $A\succeq\tfrac1c\boldsymbol\beta\boldsymbol\beta^{\!\top}$ 给出 $\mathbf e^{\!\top}A\mathbf e\ge\lvert\boldsymbol\beta\rvert^2/c=4\breve x^2/c$。(W4)：由 (F1)，$Q=L'\nu-2L-\tfrac14L^2\le L_Q(c)\nu-2L-\tfrac14L^2$。∎

由 (W4) 与引理 2 的第一式，$12m^2\le L_Q(c)\nu+12\breve x^2$，$\tilde y^2\le L_Q(c)\nu+12\breve x^2$；由 (W2)，$\nu\le1+4c^2w$。第 7 节的初始盒由这几条给出。记忆不等式另给出引理 W 的 (W5) 与 (M)（第 3 节），它们只用于 $\mathcal U$ 的两段。

**下一拍的约束。** 后两段还要用下一拍的两条约束：$L'\le L_Q(c)$，由 (F1) 它就是 (W4)；$\breve x'^2\le c^2w'$，这是事实 2 用于下一拍。对后两段，记 $\bar c$ 为段的右端，$w_{\max}=1+\tfrac14L_Q(\bar c)$（第 7 节同此），$\mathcal D=[0,w_{\max}-1]\times[0,\bar c\sqrt{w_{\max}}]$，$b_{\min}$ 与 $b_{\max}$ 是 $b$ 在 $\mathcal D$ 上的最小值与最大值。由事实 3 (i)，$L_Q(c)\le L_Q(\bar c)$；所以 (W1)(W2) 给出 $(w-1,\breve x)\in\mathcal D$，而 $0\le L'\le L_Q(c)$ 与 $\breve x'^2\le c^2w'$ 给出 $(w'-1,\breve x')\in\mathcal D$。

**分情形。** 取常数 $\ell$ 满足 $\ell^2\ge12$。设 $\breve x>0$，$\tilde y>0$。下面各区域里写的要求是对势函数 $\mathcal V$ 的；对 $\mathcal P$ 与 $\mathcal U$ 的要求在本节后面。

- 若 $Q<0$，由引理 2 的第一式，$m^2<\breve x^2$，$\tilde y^2<12\breve x^2\le\ell^2\breve x^2$。
- 区域 1：$\lvert m\rvert\le\breve x$，$\tilde y\le\ell\breve x$。它包含 $Q<0$ 的全部点。记 $\varphi=kc^2/b$（$Q<0$ 时），$\varphi=\min\bigl(kc^2/b,\ Q/(\breve x\tilde y^2)\bigr)$（$Q\ge0$ 时）。要求 $\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\ge0$，$C_Q\ge0$，$\mathrm{BL}_-\ge0$，其中 $\mathrm{BL}_-=1+w-1/b-c^2F_Q/\nu$。
- 区域 2：$\tilde y\ge\ell\breve x$。记 $\xi=\breve x/\tilde y\le1/\ell$。由引理 2 的第一式，$Q=\tilde y^2(1-12\xi^2+12m^2/\tilde y^2)\ge\tilde y^2(1-12/\ell^2)\ge0$。要求 $C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$。
- 区域 3：$\lvert m\rvert>\breve x$，$\tilde y<\ell\breve x$。这时 $Q\ge\tilde y^2$。要求 $C_Q+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$。

三个区域覆盖 $\breve x>0$、$\tilde y>0$ 的全部点（边界上的点被重复覆盖，不影响结论）。对 $\mathcal V$，在三个区域里还都要求 $2(w-m)\ge0$ 与 $\mathrm{den}>0$。

**引理 6（一拍引理；手工推导，以第 7 节的证书与附加条件为前提）。** 设 $c$ 在第 7 节前五段的某一段里，常数取那一段的值，并且那一段的证书与 (A1)(A2) 成立。若 $\mathsf S$ 满足 (W1) 至 (W4)、$\breve x>0$、$\mathcal V(\mathsf S)>0$，则 $\mathcal V(\mathsf S')\ge g\,\mathcal V(\mathsf S)$；若还有 $L>0$，则 $L'>0$。

*证明。* 先设 $\tilde y>0$。点落在某个区域里，证书在那里给出该区域的全部要求，其中有 $w-m\ge0$ 与 $\mathrm{den}>0$；连同 (W1)(W3)，引理 4 的假设成立，$E\ge E_-$。$\mathcal V>0$ 即 $b(-Q)<L-kc^2\breve x\tilde y^2$。

- 区域 1，$Q<0$：由 $C_Q\ge0$，$C_QQ\ge-\tfrac{C_Q}bL+\tfrac{C_Q}bkc^2\breve x\tilde y^2$。$L$ 的系数是 $2-g\nu+\tfrac14L-C_Q/b=2+\tfrac14L-1/b-c^2F_Q/\nu=\mathrm{BL}_-$。丢掉 $bc^2P_m/\nu\ge0$，$E_-\ge L\,\mathrm{BL}_-+\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Qkc^2/b\bigr]\ge0$。
- 区域 1，$Q\ge0$：$C_QQ\ge C_Q\,\breve x\tilde y^2\varphi$；由 (A2)，$2-g\nu+\tfrac14L\ge0$。所以 $E_-\ge\breve x\tilde y^2\bigl[\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\bigr]\ge0$。
- 区域 2：$E_-\ge\tilde y^2\bigl[C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\bigr]\ge0$，同样用了 (A2) 与 $P_m\ge0$。
- 区域 3：$C_QQ\ge C_Q\tilde y^2$，$E_-\ge\tilde y^2\bigl[C_Q+\mathcal R/\tilde y^2\bigr]\ge0$，同样用了 (A2) 与 $P_m\ge0$。

再设 $\tilde y=0$。这时 $\mathbf r=0$，$R_\perp=0$，所以 $j_1=j_2=0$，$y_1=y_2=0$，$\mathrm{Cre}=0$，$\mathcal R=0$。这样的点在区域 1 或区域 3 的盒子里（盒子里 $\tilde y/\breve x$ 的范围含 $0$），证书在那里给出 $C_Q\ge0$、$w-m\ge0$、$\mathrm{den}>0$，在区域 1 里还有 $\mathrm{BL}_-\ge0$；引理 4 给出 $E\ge E_-=L(2-g\nu+\tfrac14L)+C_QQ+bc^2P_m/\nu$。$Q\ge0$ 时由 (A2) 它非负；$Q<0$ 时点在区域 1，$b(-Q)<L$，同上得 $E_-\ge L\,\mathrm{BL}_-\ge0$。所以总有 $E\ge0$，即 $\mathcal V'\ge g\mathcal V$。

第二条。$Q\ge0$ 时由 (F1)，$\nu L'\ge2L>0$。$Q<0$ 时 $b(-Q)<L-kc^2\breve x\tilde y^2\le L$，由 (A1) 的 $b\ge\tfrac12$，$-Q<L/b\le2L$，所以 $\nu L'>2L+Q>0$。∎

引理 6 对满足 (W1) 至 (W4) 的一般的态成立，不要求可达；纯初态只在起点用到（第 8 节）。

**对 $\mathcal P$ 的要求。** 后两段用同样的三个区域。区域里的每一点上要求 $2(w-m)\ge0$，并对两条线 $\star$ 要求：$Q\ge0$ 时，有一组 $\chi\in[0,1]$、$\varkappa\ge0$ 使 (4) 的右边非负；$Q<0$ 时（只在区域 1），(5) 的右边非负。$\tilde y=0$ 的点上另要求两条线的 $\mathrm{den}_\star\ge0$ 与 $\mathrm{AL}_\star\ge0$，$Q\ge0$ 时还要求 $C_\star\ge0$，$Q<0$ 时还要求 $\mathrm{AL}_\star-C_\star^+/b\ge0$。$\tilde y>0$ 的点上不另要求 $\mathrm{den}_\star$、$C_\star$、$\mathrm{AL}_\star$ 的符号。

**引理 6′（后两段的一拍引理；手工推导，以第 7 节后两段的证书与附加条件为前提）。** 设 $c$ 在第 7 节后两段的某一段里，常数与 $b$ 取那一段的，并且那一段的证书与 (A1′) 成立。若 $\mathsf S$ 满足 (W1) 至 (W4)、$\breve x>0$、$\mathcal P(\mathsf S)>0$，并且 $\breve x'^2\le c^2w'$，则 $L'\ge0$，$L>0$ 时 $L'>0$；并且 $\mathcal P(\mathsf S')\ge g\,\mathcal P(\mathsf S)$。

*证明。* 由 (W1)(W2)，$(w-1,\breve x)\in\mathcal D$，所以由 (A1′)，$b\ge b_{\min}>\tfrac12$。

第一条。$\mathcal P>0$ 推出 $\mathcal P_{\mathrm A}>0$，即 $b(-Q)<L-\mathrm{st}\le L$。$Q\ge0$ 时由 (F1)，$\nu L'\ge2L\ge0$，$L>0$ 时严格。$Q<0$ 时 $b(-Q)>0$，所以 $L>0$（$L=0$ 与 $Q<0$、$\mathcal P>0$ 不相容），并且 $-Q<L/b<2L$，$\nu L'>2L+Q>0$。

于是 $0\le L'\le L_Q(c)$（后一半是 (W4)），连同 $\breve x'^2\le c^2w'$ 得 $(w'-1,\breve x')\in\mathcal D$，$b'\ge b_{\min}>b_{\mathrm B}>0$。所以两条线都有 $b'_\star>0$，并且 $\mathrm{ext}_{\mathrm A}=0$，$\mathrm{ext}_{\mathrm B}=\nu(b'-b_{\mathrm B})\breve x'^2\ge0$。

第二条。先设 $\tilde y>0$。点落在某个区域里，证书在那里给出 $w-m\ge0$，并对每条线给出上面列出的 (4) 或 (5)。连同 (W3)，引理 4′ 的假设成立（(5) 另用 $Q<0$、$\mathcal P>0$、$b>0$），所以每条线都有一组 $\chi\in[0,1]$、$\varkappa\ge0$ 使 $E_\star\ge0$（$Q<0$ 时 $\chi=1$、$\varkappa=0$）。由事实 5 (iii)，$\mathcal P'\ge g\mathcal P$。

再设 $\tilde y=0$。这时 $\mathbf r=0$，$R_\perp=0$，所以 $\mathcal K=0$，$y_+=0$，$y_Z=0$，$\mathrm{st}=0$。这样的点在区域 1 或区域 3 的盒子里（盒子里 $\tilde y/\breve x$ 的范围含 $0$），证书在那里给出 $w-m\ge0$ 与 $\tilde y=0$ 的点上的条件。取 $\chi=1$、$\varkappa=0$，回到引理 4′ 的证明：第 2 步里 $y_Z=0$，所以 $a_{\mathcal G\star}\mathcal G/\nu^2-\nu\,\mathrm{st}'\ge(a_{\mathcal G\star}-a_Y\varepsilon^2)\mathcal G/\nu^2=\mathrm{den}_\star\mathcal G/\nu^2\ge0$；第 3 步里 $\mathcal K=0$。所以 $E_\star\ge L\,\mathrm{AL}_\star+C_\star Q+\mathrm{ext}_\star$。$Q\ge0$ 时由 $\mathrm{AL}_\star\ge0$、$C_\star\ge0$，它非负；$Q<0$ 时 $bQ>-L$，与 (5) 的推导相同，$E_\star\ge L(\mathrm{AL}_\star-C_\star^+/b)+\mathrm{ext}_\star\ge0$。由事实 5 (iii)，$\mathcal P'\ge g\mathcal P$。∎

引理 6′ 也对满足这些条件的一般的态成立，不要求可达。$b>b_{\mathrm B}$ 只用于 $\mathrm{ext}_{\mathrm B}\ge0$（事实 5 (i) 的说明也用它）；$b>\tfrac12$ 用于第一条，也给出 (5) 与 $b'_{\mathrm A}>0$ 所需的正号。

**对 $\mathcal U$ 的要求。** $\mathcal U$ 的两段用同样的三个区域；$\mathrm{st}$ 在区域 1、3 里是 $kc^2\breve x\tilde y^2$，在区域 2 里是 $kc^2\ell^2\breve x^3$。记 $\mathcal W(c)$ 为满足 (W1) 至 (W5)、(M)、$\breve x>0$ 与 $\mathcal U>0$ 的点的集合。证书对段里的每个 $c$ 与 $\mathcal W(c)$ 的每一点要求 $w-m\ge0$，并且如下。$\tilde y>0$ 时，在点所在的区域里按第 7 节的缩放，下面两个下界中至少有一个非负：一是 $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q+g\nu\,\mathrm{st}$ 的一个下界（由引理 P 的第二、三条或直接用区间算术求出）加上 (D1)(D2) 中较大的一个；二是引理 P 第一条（$\tau\ge0$ 可随点取）或第三条（$Q<0$ 时）的右边加上 $g\nu\,\mathrm{st}$，再加上 (D3) 的界。$\tilde y=0$ 时，要求 $\mathrm{den}_{\mathrm A}\ge0$，并且 $L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q$ 的一个下界非负，或者按 $Q$ 的符号：$Q=0$ 时（区域 1）$\mathrm{AL}_{\mathrm A}\ge0$，$Q>0$ 时（区域 3）$\mathrm{AL}_{\mathrm A}\ge0$ 与 $C_{\mathrm A}\ge0$，$Q<0$ 时（区域 1）$\mathrm{AL}_{\mathrm A}-C_{\mathrm A}^+/b\ge0$。$\tilde y>0$ 的点上不另要求 $\mathrm{den}_{\mathrm A}$、$C_{\mathrm A}$、$\mathrm{AL}_{\mathrm A}$ 的符号。

**引理 6X（$\mathcal U$ 的两段的一拍引理；手工推导，以第 7 节 $\mathcal U$ 的两段的证书与附加条件为前提）。** 设 $c$ 在第 7 节 $\mathcal U$ 的两段的某一段里，常数与 $b$ 取那一段的，并且那一段的证书与 (A1″) 成立。若 $\mathsf S$ 满足事实 2 的记忆不等式、$\boldsymbol\beta\ne0$、(W1) 至 (W4) 与 $\mathcal U(\mathsf S)>0$，则 $\mathcal U(\mathsf S')\ge g\,\mathcal U(\mathsf S)$；并且 $L'\ge0$，$L>0$ 时 $L'>0$。

*证明。* 由引理 W，(W5) 与 (M) 成立，$w-m\ge0$；$\boldsymbol\beta\ne0$ 即 $\breve x>0$，所以这一点在 $\mathcal W(c)$ 里。由 (W3)，$w+3m\ge0$，所以 $\varpi=1+(w+3m)\ge1$，(1)、(3) 与引理 3、E、D 都可用；由 (A1″)，$b>\tfrac12$，$b'>\tfrac12$。先设 $\tilde y>0$。点落在某个区域里，证书在那里给出两个下界之一非负；由引理 E、P、D，两者都是 $E_{\mathcal U}$ 除以缩放的下界，所以 $E_{\mathcal U}\ge0$。再设 $\tilde y=0$。这时 $\mathbf r=0$，$R_\perp=0$，所以 $\mathcal K=0$，$y_Z=0$，$\mathrm{st}=0$；由 (3)，$\nu\tilde y'\le\varepsilon\sqrt{\mathcal G}$，又 $\nu\,\mathrm{st}'\le\nu kc^2\breve x'\tilde y'^2=a_Y\tilde y'^2$，所以 $\mathrm{Dam}\ge(a_{\mathcal G\mathrm A}-a_Y\varepsilon^2)\mathcal G/\nu^2=\mathrm{den}_{\mathrm A}\mathcal G/\nu^2\ge0$，由引理 E，$E_{\mathcal U}\ge L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q$。这样的点在区域 1 或区域 3 的盒子里（盒子里 $\tilde y/\breve x$ 的范围含 $0$），证书在那里给出的条件使右边非负（$Q<0$ 时用引理 P 的第三条，$\mathrm{st}=0$；$Q\ge0$ 时用 $L\ge0$）。所以总有 $E_{\mathcal U}\ge0$，即 $\mathcal U'\ge g\,\mathcal U$。

第二条。$Q\ge0$ 时由 (F1)，$\nu L'\ge2L\ge0$，$L>0$ 时严格。$Q<0$ 时 $b(-Q)<L-\mathrm{st}\le L$，所以 $L>0$，并且由 $b>\tfrac12$，$-Q<2L$，$\nu L'=2L+\tfrac14L^2+Q>0$。∎

引理 6X 也对满足这些条件的一般的态成立，不要求可达。它不需要下一拍的 $\breve x'^2\le c^2w'$：$b$ 在整个 $[0,\infty)$ 上有定义，$b'$ 不要求 $\breve x'$ 落在某个预先给定的范围里。论证里也没有哪一步要求 $\breve x$ 变小；第 7 节的证书覆盖 $0<\breve x\le c\sqrt w$ 的全部点。

## 证书

本节先写前五段（$0\le c\le\tfrac7{20}$，势函数 $\mathcal V$）的证书，再写后两段（$\tfrac7{20}\le c\le\tfrac{21}{50}$，势函数 $\mathcal P$）的证书，最后写 $\mathcal U$ 的两段（$\tfrac{21}{50}\le c\le\tfrac9{20}$，势函数 $\mathcal U$）的证书。

**参数（前五段，势函数 $\mathcal V$）。** $0\le c\le\tfrac7{20}$ 分成五段，常数取下表（同一组常数用于前三段）。全部常数是二进有理数。

| $c$ 的段 | $b$ | $k$ | $g$ | $\ell$ |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$、$[\tfrac1{10},\tfrac14]$、$[\tfrac14,\tfrac3{10}]$ | $\tfrac{11}{16}$ | $40$ | $\tfrac{33}{32}$ | $4$ |
| $[\tfrac3{10},\tfrac{33}{100}]$ | $\tfrac{25}{32}$ | $36$ | $\tfrac{65}{64}$ | $4$ |
| $[\tfrac{33}{100},\tfrac7{20}]$ | $\tfrac{51}{64}$ | $34$ | $\tfrac{129}{128}$ | $\tfrac72$ |

**要验证的不等式（前五段）。** 对每一段与每个区域，在区域内满足 (W1) 至 (W4) 的每一点上验证：

- 区域 1：$\bigl[\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\bigr]/c^2\ge0$，$C_Q\ge0$，$\mathrm{BL}_-\ge0$，$2(w-m)\ge0$，$\mathrm{den}>0$；
- 区域 2：$C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$，$2(w-m)\ge0$，$\mathrm{den}>0$；
- 区域 3：$C_Q+\mathcal R/\tilde y^2\ge0$，$C_Q\ge0$，$2(w-m)\ge0$，$\mathrm{den}>0$。

这些量都按第 5 节的式子写成下面六个变量的函数：$\nu=1+4\breve x^2$，$\varpi=w+1+3m$，$p^2=\varpi^2+\tfrac12\tilde y^2(1-\theta_\perp^2)$，$\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$，$\lVert R_\perp\rVert=\theta_\perp\tilde y$。区域 1 的式子除以 $c^2$ 之后在 $c\to0$ 时仍有界，所以第一段可以含 $c=0$；区域 2、3 的式子除以 $\tilde y^2$，因为 $\mathcal R$ 的每一项都含 $\tilde y^2$ 的因子（$y_+^2$ 也含这个因子）。

**变量与初始盒。** 记 $\bar c$ 为段的右端，$w_{\max}=1+\tfrac14L_Q(\bar c)$。

- 区域 1 的变量是 $c$、$w-1$、$\hat x=\breve x/c$、$\varsigma=m/\breve x$、$\psi=\tilde y/\breve x$、$\theta_\perp$；初始盒是 $c$ 的段、$w-1\in[0,\tfrac14L_Q(\bar c)]$、$\hat x\in[0,\sqrt{w_{\max}}]$、$\varsigma\in[-1,1]$、$\psi\in[0,\ell]$、$\theta_\perp\in[0,1]$。
- 区域 2 的变量是 $c$、$w-1$、$\hat y=\tilde y/c$、$\xi=\breve x/\tilde y$、$\hat m=m/c$、$\theta_\perp$；初始盒里 $\hat y\in[0,\hat y_{\max}]$，$\xi\in[0,1/\ell]$，$\hat m\in[-\hat m_{\max},\hat m_{\max}]$，并在计算中令 $\hat x=\xi\hat y$ 与 $\hat x\le\sqrt w$ 取交。
- 区域 3 的变量是 $c$、$w-1$、$\hat x$、$\hat m$、$\psi$、$\theta_\perp$，范围同上。

其中 $\hat y_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})+12w_{\max}$，$\hat m_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})/12+w_{\max}$。来历：由事实 3 (i)，$L_Q(c)\le L_Q(\bar c)$，所以 (W1) 给出 $w\le w_{\max}$；(W2) 给出 $\hat x^2\le w$；由事实 3 (ii) 与 $48-138c^2$ 随 $c$ 递减，$L_Q(c)/c^2\le225/(48-138\bar c^2)$；再用第 6 节开头由 (W4) 推出的两条界与 $\nu\le1+4\bar c^2w_{\max}$，除以 $c^2$。

**丢弃与通过。** 一个盒子上，若下列某个量的区间上端小于零，这个盒子里没有容许的点，丢弃它：(W1) 的 $L_Q(c)-L$；(W2) 的 $w-\hat x^2$；(W3) 的 $w+3m-4\breve x^2/c$；(W4) 的 $L_Q(c)\nu-2L-\tfrac14L^2-Q$；区域 2 里还有 $\sqrt w-\hat x$，区域 3 里还有 $\hat m^2-\hat x^2$。第一份实现在区域 2、3 里另用 $Q$ 与 $L_Q(c)\nu-2L-\tfrac14L^2$：在这两个区域里 $Q\ge0$ 由区域的定义推出，再由 (W4) 得后者不小于 $Q$。只用这些由 (W1) 至 (W4) 与区域的定义推出的约束。若全部要求的区间下端都不小于零、$\mathrm{den}$ 的下端大于零，这个盒子通过。否则把盒子沿一个变量二分，两半分别再做；二分方向怎样选只影响盒子的个数，不影响结论。证书成立是指：从初始盒出发，每个盒子最后都通过或被丢弃。$L_Q(c)$ 在区间里按 $r_Q$ 的求根公式 $r_Q=\bigl(48-30c^2+\sqrt{(48-30c^2)^2+36c^2(12-21c^2)}\bigr)/\bigl(2(12-21c^2)\bigr)$ 计算。

**区间算术（前五段）。** 两份实现都把每个量算成包含它的真值的区间。

- 第一份：端点是双精度浮点数，即二进有理数。每次加、减、乘、除、开方之后，下端向 $-\infty$、上端向 $+\infty$ 各移到相邻的浮点数。按 IEEE 754，这五种运算的结果是正确舍入的（误差不超过半个最小单位），所以移过之后的区间包含真值；这依赖所用数值库的开方也是正确舍入的。常数 $b,k,g,\ell$ 是二进有理数，可以精确表示；段的端点向外取整，$\tfrac23$ 等不能精确表示的常数取向外的包含区间。开方只用于真值已知非负的量，下端为负时截到零；上端为负时结果是非数，盒子判为不通过。乘法里出现非数的积（零乘无穷）时，下端取 $-\infty$、上端取 $+\infty$；除以含零的区间得到 $(-\infty,+\infty)$。任何要求的下端是非数时，盒子判为不通过。二分深度的上限是 $60$，没有用到。同一组式子另用整数定点的区间算术重算：端点是整数除以 $2^{72}$ 的精确有理数，每步向外取整；它在 $c\le\tfrac{33}{100}$ 的四段、三个区域上全部通过。
- 第二份：按本页的式子另行写成，不用第一份的代码。整个程序在硬件的向上舍入方式下运行，下端用 $-((-a)\circ b)$ 计算；开方先取硬件的结果，再向两侧各取相邻的浮点数，这在任何舍入方式下都给出包含区间；乘除中出现非数时、除以含零的区间时，结果取 $(-\infty,+\infty)$；编译时要求遵守运行时的舍入方式，并且不把乘法与加法合并成一步。二分深度的上限是 $80$，没有用到。区域 1 里 $\varphi/c^2$ 的下界取 $\min\bigl(k/b,\ \max(Q,0)/(c^2\breve x\tilde y^2)\bigr)$，整个盒子 $Q<0$ 时取 $k/b$。

**初始盒的严格性。** 第一份实现里，$w-1$ 的上端是区间算术算出的 $L_Q(\bar c)$ 的上端除以 $4$ 再乘 $1+10^{-12}$；其余上端用普通浮点数算出，再乘相对余量：$225/(48-138\bar c^2)$ 乘 $1+10^{-12}$，$\hat m_{\max}$ 与 $\hat y_{\max}$ 乘 $1+10^{-9}$，$\hat x$ 的上端取 $1+\tfrac12(w_{\max}-1)\ge\sqrt{w_{\max}}$。这几步浮点运算的相对误差是 $10^{-16}$ 的量级，远小于余量。定点的重算里，$\hat m_{\max}$ 与 $\hat y_{\max}$ 的开方取浮点值，再加不少于 $10^{-6}$ 的余量，其余上端用向上取整的有理数运算算出。第二份实现用向外舍入的区间算术独立推出初始盒，第一份的盒子都包含它。例如在 $[\tfrac{33}{100},\tfrac7{20}]$ 段：

| 上端 | 第一份 | 第二份 |
| --- | --- | --- |
| $w-1$ | $0.1816033823996$ | $0.1816033823994$ |
| $\hat x$ | $1.09081$ | $1.08702$ |
| $\hat y$ | $5.07275$ | $5.06010$ |
| $\hat m$ | $1.46438$ | $1.46073$ |

**盒子的个数（前五段；只描述一次运行，不是证明的一部分）。** 下表是第一份实现的一次运行，全部通过，没有不通过的盒子；盒数含选二分方向时试算的子盒。换一种二分策略，盒数会不同：第二份实现在 $[\tfrac{33}{100},\tfrac7{20}]$ 段三个区域合计计算了 $11533003$ 个盒子。

| $c$ 的段 | 区域 1 的盒数 | 区域 2 | 区域 3 | 最大深度 |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $1$ | $1$ | $1$ | $0$ |
| $[\tfrac1{10},\tfrac14]$ | $5055$ | $7137$ | $2345$ | $17$ |
| $[\tfrac14,\tfrac3{10}]$ | $70289$ | $43609$ | $17209$ | $22$ |
| $[\tfrac3{10},\tfrac{33}{100}]$ | $599547$ | $398267$ | $91205$ | $27$ |
| $[\tfrac{33}{100},\tfrac7{20}]$ | $3811391$ | $5315977$ | $298673$ | $39$ |

**附加条件（前五段，精确有理数）。** 在每一段上：

- (A1) $b\ge\tfrac12$，$g>1$，$\ell^2\ge12$，$12-21c^2>0$，$48-138c^2>0$。后两条在段的右端最紧：$\bar c=\tfrac7{20}$ 时是 $9.4275$ 与 $31.095$。
- (A2) $2-g\nu+\tfrac14L\ge0$ 在 (W1)(W2) 上成立。由 (W2)，$\nu\le1+4c^2w$，而 $w=1+\tfrac14L$，所以 $2-g\nu+\tfrac14L\ge1-g+w(1-4gc^2)$；$1-4gc^2>0$ 时它对 $w$ 递增，只需看 $w=1$：$2-g(1+4c^2)$，它随 $c$ 递减，只需看 $\bar c$。三组的值依次是 $2-\tfrac{33}{32}\cdot1.36=0.5975$、$2-\tfrac{65}{64}\cdot1.4356=0.54196875$、$2-\tfrac{129}{128}\cdot1.49=0.498359375$；$1-4g\bar c^2$ 依次是 $0.62875$、$0.55759375$、$0.506171875$。
- (A3) $b(1-c^2)>kc^3(1-c)^2\sqrt{4+L_Q(c)}/2$。左边随 $c$ 递减；$\tfrac d{dc}\bigl(c^3(1-c)^2\bigr)=c^2(1-c)(3-5c)>0$（$c<\tfrac35$），$L_Q$ 递增，所以右边随 $c$ 递增，只需在 $\bar c$ 验证。用事实 3 (ii) 的上界代替 $L_Q(\bar c)$、开方取有理上界，左边减右边依次不小于 $0.0600$、$0.0637$、$0.0185$。

(A3) 只在起点用到；它限制了 $k$：在 $[\tfrac{33}{100},\tfrac7{20}]$ 段，按上面的有理上界，$k$ 要小于约 $34.9$（用 $L_Q(\tfrac7{20})$ 本身约为 $35.5$；精确计算），表中取 $k=34$。

**参数（后两段，势函数 $\mathcal P$）。** 两段共用 $k=18$、$g=\tfrac{129}{128}$、$\ell=4$、$b_{\mathrm B}=\tfrac58$；$b$ 是 $(w-1,\breve x)$ 的多项式，系数是二进有理数：

| $c$ 的段 | $b(w-1,\breve x)$ |
| --- | --- |
| $[\tfrac7{20},\tfrac{39}{100}]$ | $\tfrac{55}{64}$ |
| $[\tfrac{39}{100},\tfrac{21}{50}]$ | $\bigl(3891-896\breve x-2648\breve x^2+4069(w-1)-3973(w-1)\breve x-4747(w-1)^2\bigr)/4096$ |

$[\tfrac{39}{100},\tfrac{21}{50}]$ 段的 $b$ 对 $(w-1,\breve x)$ 的黑塞阵乘以 $4096$ 是 $\begin{pmatrix}-9494&-3973\\-3973&-5296\end{pmatrix}$，对角元为负，行列式是 $34495495>0$，所以 $b$ 是凹的，它在矩形 $\mathcal D$ 上的最小值在四个角之一取到。$\bar c=\tfrac{21}{50}$ 时 $b$ 在 $\mathcal D$ 上的值都在 $[0.6975,1.1426]$ 里，最小值在角 $(0,\bar c\sqrt{w_{\max}})$ 上。

**要验证的不等式（后两段）。** 对每一段与每个区域，在区域内满足 (W1) 至 (W4) 与 $\breve x'^2\le c^2w'$、并且 $Q<0$ 时 $L'>0$ 的每一点上验证 $2(w-m)\ge0$ 与第 6 节“对 $\mathcal P$ 的要求”；引理 6′ 只在这样的点上用到证书（由它的第一条，$\mathcal P>0$、$Q<0$ 时 $L'>0$）。证书在每个盒子上这样做：

- 盒子里出现的 $Q$ 的每个符号分开处理（$Q\ge0$ 的部分；$Q<0$ 的部分，只在区域 1），每个部分用它自己的 $b'$ 的包含区间（见下）。
- $Q\ge0$ 的部分：(4) 的右边除以缩放后非负，对 $\chi\in\{1,0,\tfrac12\}$ 与 $\varkappa\in\{0,\ \mathrm{AL}_\star^{\mathrm{lo}},\ \min(\mathrm{AL}_\star^{\mathrm{lo}},(C_\star/b)^{\mathrm{lo}})\}$ 中的某一组成立。上标 lo 表示盒子上包含区间的下端，后两个只在为正时取，所以 $\varkappa$ 是确定的非负数。
- $Q<0$ 的部分：(5) 的右边除以缩放后非负。
- 盒子含 $\psi=0$ 时（区域 1、3），另验 $\tilde y=0$ 的点上的条件：两条线的 $\mathrm{den}_\star\ge0$、$\mathrm{AL}_\star\ge0$，$Q\ge0$ 的部分 $C_\star\ge0$，$Q<0$ 的部分 $\mathrm{AL}_\star-C_\star^+/b\ge0$。

缩放同前五段：区域 1 除以 $c^2\breve x\tilde y^2$，区域 2、3 除以 $\tilde y^2$。$\mathrm{st}$ 在区域 1、3 里是 $kc^2\breve x\tilde y^2$，在区域 2 里是 $kc^2\ell^2\breve x^3$。(4) 里新出现的两项缩放后是：

| 项 | 区域 1 | 区域 2 | 区域 3 |
| --- | --- | --- | --- |
| $\breve x^2$ | $1/(c^2\psi^2\breve x)$ | $\xi^2$ | $1/\psi^2$ |
| $\mathrm{ext}_{\mathrm B}$ | $(b'-b_{\mathrm B})p^2/(\nu\psi^2\breve x)$ | $(b'-b_{\mathrm B})c^2p^2\xi^2/\nu$ | $(b'-b_{\mathrm B})c^2p^2/(\nu\psi^2)$ |

$Q$ 的包含区间与 (W4) 给出的上界取交；区域 1 的 $Q\ge0$ 部分另用 $Q/\tilde y^2=1-12(1-\varsigma^2)/\psi^2\in[0,1]$（$\lvert\varsigma\rvert\le1$）算 $Q/(c^2\breve x\tilde y^2)$，与直接算出的区间取交。

**起点条件（后两段）。** 对段里的每个 $c$ 与 $w_0-1\in[0,w_{\max}-1]$，记 $L_0=4(w_0-1)$，$\breve x_0=c\sqrt{w_0}$，$b_0=b(w_0-1,\breve x_0)$，$\nu_0=1+4c^2w_0$，$\delta_{\max}=\bigl(L_Q(c)\nu_0-2L_0-\tfrac14L_0^2\bigr)/(1-c^2)$，验证

$$
b_0(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}>0,\qquad L_0+(b_0-b_{\mathrm B})\breve x_0^2+\delta\bigl[b_{\mathrm B}(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}\bigr]>0\quad(\delta=0,\ \delta=\delta_{\max}).
$$

这两条记作 (A3′)；第 8 节用它们说明 $\mathcal P_0>0$。

**变量与初始盒（后两段）。** 三个区域的变量、初始盒的公式与来历都同前五段，只是 $\hat x$ 的上端取 $\sqrt{w_{\max}}$ 的区间上端；起点条件的变量是 $c$ 与 $w_0-1$。$\bar c$ 取那次运行的 $c$ 段的右端（见下面的覆盖）。例如在 $[\tfrac7{20},\tfrac{39}{100}]$ 段，两份实现的初始盒相同，上端约为 $w-1\le0.24100785$、$\hat x\le1.1140054$、$\hat y\le5.4324778$、$\hat m\le1.5682213$。

**$b'$ 的包含区间。** 在盒子的每个 $Q$ 符号部分上，先由 (F1) 求 $L'=(2L+\tfrac14L^2+Q)/\nu$ 的包含区间，下端截到 $0$（引理 6′ 第一条）；再求 $\breve x'=c\breve xp/\nu$ 的包含区间，上端截到 $c\sqrt{w'}$；然后与 $\mathcal D$ 取交（第四份实现另把 $L'$ 的上端截到 $L_Q(c)$，由 (W4)）。这样做不丢掉真实的点，因为真实的 $(w'-1,\breve x')$ 在 $\mathcal D$ 里（第 6 节）。在交出的矩形上，$b$ 的包含区间取三者的交：直接按区间算术求值；中值形式 $b(\text{中点})+\nabla b(\text{矩形})\cdot(\text{矩形}-\text{中点})$；$b$ 在 $\mathcal D$ 上的全局范围，它在开始时把 $\mathcal D$ 分成 $256\times256$ 个小矩形、用同样的办法向外舍入求得。$Q<0$ 的部分上若 $L'$ 的包含区间的上端不大于零，这部分没有 $\mathcal P>0$ 的点（由引理 6′ 第一条，那里 $L'>0$），可以跳过：第四份实现跳过它；第三份实现照常验证，把 $b'$ 取在 $w'-1=0$ 处，这部分没有要验证的点，怎样算都不影响结论。

**丢弃与通过（后两段）。** 丢弃盒子的判据同前五段，只用由 (W1) 至 (W4) 与区域的定义推出的约束。若全部要求的区间下端都不小于零（起点条件大于零），这个盒子通过，否则二分；证书成立的含义同前五段。$\mathrm{den}_\star$ 的下端不大于零时，$\mathrm{Cre}_\star$ 取 $+\infty$，只用 $\mathrm{Cap}$。第四份实现在含 $\psi=0$ 的盒子上单独验证 $\mathrm{den}_\star\ge0$。第三份实现没有单列这一条，但在这样的盒子上，$\mathrm{Cap}$ 除以缩放后含因子 $1/\psi^2$，区间上端是 $+\infty$，所以只要 $\mathrm{den}_\star$ 的下端不大于零，(4)(5) 右边的下端就是 $-\infty$，盒子不会通过：主不等式通过就推出整个盒子上 $\mathrm{den}_\star>0$。

**$c$ 方向的覆盖。** 每次运行从自己的初始盒出发，$\bar c$ 取那次运行的 $c$ 段的右端，$\mathcal D$ 与初始盒都按这个 $\bar c$ 取；$L_Q(\bar c)$ 与 $225/(48-138\bar c^2)$ 都随 $\bar c$ 增大，所以对那次运行的每个 $c$，真实的点都在初始盒里，真实的 $(w'-1,\breve x')$ 都在 $\mathcal D$ 里。

- 第三份实现：$[\tfrac7{20},\tfrac{39}{100}]$ 段的起点与三个区域各一次运行。$[\tfrac{39}{100},\tfrac{21}{50}]$ 段的区域 1 按 $c$ 分四次运行：$[\tfrac{39}{100},\tfrac25]$、$[\tfrac25,\tfrac{41}{100}]$、$[\tfrac{41}{100},\tfrac{83}{200}]$、$[\tfrac{83}{200},\tfrac{21}{50}]$；起点、区域 2、区域 3 各在 $[\tfrac{39}{100},\tfrac{43}{100}]$ 上一次运行，$\bar c=\tfrac{43}{100}$。这三次运行比需要的宽，仍然覆盖 $[\tfrac{39}{100},\tfrac{21}{50}]$：初始盒与 $\mathcal D$ 更大，(A1′) 的不等式在 $\bar c=\tfrac{43}{100}$ 处仍成立（$12-21\bar c^2=8.1171$，$48-138\bar c^2=22.4838$），$b$ 在这个 $\mathcal D$ 上的值都在 $[0.6845,1.1485]$ 里，仍大于 $\tfrac58$。
- 第四份实现：$[\tfrac7{20},\tfrac{39}{100}]$ 段同样各一次运行。$[\tfrac{39}{100},\tfrac{21}{50}]$ 段的起点、区域 2、区域 3 各一次运行，$\bar c=\tfrac{21}{50}$；区域 1 按 $c$ 分六块：$[\tfrac{39}{100},\tfrac25]$、$[\tfrac25,\tfrac{41}{100}]$、$[\tfrac{41}{100},\tfrac{83}{200}]$、$[\tfrac{83}{200},\tfrac{167}{400}]$、$[\tfrac{167}{400},\tfrac{67}{160}]$、$[\tfrac{67}{160},\tfrac{21}{50}]$，最后一块再按 $w-1$ 对半分成两次运行。各块首尾相接、两半拼成整盒、每次运行都通过，用精确有理数核对过。

**区间算术（后两段）。** 第三份与第四份实现各自写成，都在硬件的向上舍入方式下运行，下端用 $-((-a)\circ b)$ 计算；开方先取硬件的结果，再向两侧各取相邻的浮点数；乘除中出现非数时、除以含零的区间时，结果取 $(-\infty,+\infty)$；要求的下端是非数时，盒子判为不通过；编译时要求遵守运行时的舍入方式，并且不把乘法与加法合并成一步。常数 $k,g,\ell,b_{\mathrm B}$ 与 $b$ 的系数是二进有理数，可以精确表示；段的端点向外取整。$\underline{\mathcal K}$ 里对 $\hat\mu$ 的最小值这样取下界：把 $[-1,1]$ 分成 $32$ 个（第三份）或 $48$ 个（第四份）小区间，在每个小区间上用区间算术求花括号的下端，取其中最小的。$L_Q(c)$ 在区间里按 $r_Q$ 的求根公式计算。二分深度的上限是 $60$，用到的最大深度是 $45$。

**盒子的个数（后两段；只描述运行，不是证明的一部分）。** 下表是两份实现各自的运行，全部通过，没有不通过的盒子。第三份实现运行时要求每个下端不小于 $10^{-3}$，第四份实现要求不小于零（起点大于零）；证明只需要后者，前者只是运行的设置，叶子上的下界有多小也与证明无关。两份实现选二分方向的办法相同，盒数都含选二分方向时试算的子盒；两份的包含区间写法与运行设置不同，盒数也不同。第四份实现去掉含 $\psi=0$ 的盒子上单列的 $\mathrm{den}_\star\ge0$ 之后，重算 $[\tfrac7{20},\tfrac{39}{100}]$ 段的区域 1、区域 3 与 $[\tfrac{39}{100},\tfrac{21}{50}]$ 段的区域 3，盒数与表中相同。

| $c$ 的段与实现 | 起点 | 区域 1 | 区域 2 | 区域 3 | 最大深度 |
| --- | --- | --- | --- | --- | --- |
| $[\tfrac7{20},\tfrac{39}{100}]$，第三份 | $1$ | $1385055$ | $1259139$ | $501563$ | $32$ |
| $[\tfrac7{20},\tfrac{39}{100}]$，第四份 | $1$ | $1261941$ | $932285$ | $422997$ | $31$ |
| $[\tfrac{39}{100},\tfrac{21}{50}]$，第三份 | $11$ | $107128846$ | $20915569$ | $29871467$ | $45$ |
| $[\tfrac{39}{100},\tfrac{21}{50}]$，第四份 | $5$ | $216627821$ | $11084125$ | $3555497$ | $45$ |

第三份实现在 $[\tfrac{39}{100},\tfrac{21}{50}]$ 段的起点、区域 2、区域 3 是 $[\tfrac{39}{100},\tfrac{43}{100}]$ 上的运行，区域 1 的盒数是四次运行之和；第四份实现的区域 1 是七次运行之和。变异检验（也只描述运行）：把 $[\tfrac7{20},\tfrac{39}{100}]$ 段的 $b$ 换成常数 $\tfrac{63}{64}$，把 $[\tfrac{39}{100},\tfrac{21}{50}]$ 段 $b$ 的常数项 $3891$ 换成 $4891$，把 $b\equiv\tfrac{55}{64}$ 用到 $c\le\tfrac{41}{100}$，把 $[\tfrac{39}{100},\tfrac{21}{50}]$ 段的 $b$ 用到 $c\le\tfrac9{20}$，两份实现都在至少一个区域里二分到深度上限仍不通过；这只说明证书在那里通不过，不是反例。

**附加条件（后两段，精确有理数）。**

- (A1′) $\ell^2=16\ge12$，$g>1$，$b_{\mathrm B}=\tfrac58>\tfrac12$，$12-21\bar c^2>0$，$48-138\bar c^2>0$，$b_{\min}>b_{\mathrm B}$。$\bar c=\tfrac{39}{100}$ 时 $12-21\bar c^2=8.8059$，$48-138\bar c^2=27.0102$，$b\equiv\tfrac{55}{64}$，$b_{\min}-\tfrac58=\tfrac{15}{64}$；$\bar c=\tfrac{21}{50}$ 时依次是 $8.2956$ 与 $23.6568$，$b_{\min}$ 是四个角上的值中最小的，角上的值用 $\sqrt{w_{\max}}$ 的有理上下界算出，$b_{\min}-\tfrac58>0.0725$。由 $b_{\mathrm B}>\tfrac12$，也有 $b_{\min}>\tfrac12$。$b_{\max}$ 只在第 8 节用到，取任何上界都可以。

(A2)(A3) 只用于 $\mathcal V$。后两段里 $L$ 的项带着符号进入 (4)(5)，不需要 (A2)；起点由 (A3′) 处理，它属于证书，用区间算术验证。

**参数（$\mathcal U$ 的两段，势函数 $\mathcal U$）。** $\tfrac{21}{50}\le c\le\tfrac9{20}$ 分成 $[\tfrac{21}{50},\tfrac{11}{25}]$ 与 $[\tfrac{11}{25},\tfrac9{20}]$ 两段，两段都取 $g=\tfrac{513}{512}$、$\ell=4$；$k$ 与 $b$ 的结点值取下表。全部常数是精确有理数，表中的小数都是精确值。

| $c$ 的段 | $k$ | $b(0)$ | $b(\tfrac1{10})$ | $b(\tfrac15)$ | $b(\tfrac3{10})$ | $b(\tfrac25)$ | $b(\tfrac{23}{50})$ | $b(\tfrac35)$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $[\tfrac{21}{50},\tfrac{11}{25}]$ | $\tfrac{14241}{625}=22.7856$ | $0.93525$ | $0.97189$ | $0.94258$ | $1.0977$ | $0.93213$ | $0.89923$ | $1.07738$ |
| $[\tfrac{11}{25},\tfrac9{20}]$ | $\tfrac{200259}{10000}=20.0259$ | $0.92836$ | $1.03278$ | $0.96478$ | $0.88998$ | $0.86893$ | $0.85787$ | $1.02643$ |

$b$ 在结点之间线性插值，$\breve x\ge\tfrac35$ 时取 $b(\tfrac35)$，所以它的最小值与最大值就是结点值的最小值与最大值：第一段是 $0.89923$ 与 $1.0977$，第二段是 $0.85787$ 与 $1.03278$。由 (W1)(W2) 与事实 3 (i)，窗口里 $\breve x\le c\sqrt{1+\tfrac14L_Q(c)}$；这个上界随 $c$ 递增，$c=\tfrac9{20}$ 时不超过 $0.525487<\tfrac35$（精确有理数），所以 $\breve x\ge\tfrac35$ 的常数段在窗口里用不到。$b'=b(\breve x')$ 仍按定义取，不要求 $\breve x'$ 落在某个预先给定的范围里。

**要验证的不等式（$\mathcal U$ 的两段）。** 对每一段与每个区域，在 $\mathcal W(c)$ 中属于这个区域的每一点上验证第 6 节“对 $\mathcal U$ 的要求”。区域 1 的变量是 $c,L,\breve x,\varsigma=m/\breve x\in[-1,1],\psi=\tilde y/\breve x\in[0,\ell],\theta_\perp$；区域 2 的变量是 $c,L,\tilde y,\xi=\breve x/\tilde y\in[0,1/\ell],m,\theta_\perp$；区域 3 的变量是 $c,L,\breve x,m,\psi\in[0,\ell],\theta_\perp$（$m$ 取整个范围，证书只对 $\lvert m\rvert\ge\breve x$ 的点下结论，$\lvert m\rvert<\breve x$ 的点属于区域 1）；起点条件的变量是 $c$ 与 $L_0$。初始盒由 (W1) 至 (W4) 与事实 3 (i) 给出：$\bar c$ 取那次运行的 $c$ 段的右端，$w_{\max}=1+\tfrac14L_Q(\bar c)$，$L\in[0,L_Q(\bar c)]$，$\breve x\le\bar c\sqrt{w_{\max}}$，$\tilde y^2$ 与 $12m^2$ 都不超过 $L_Q(\bar c)(1+4\bar c^2w_{\max})+12\bar c^2w_{\max}$，$m\ge-\tfrac13w_{\max}$，$\theta_\perp\in[0,1]$，其中 $L_Q(\bar c)$ 取区间算术算出的上端。缩放同后两段：区域 1 除以 $c^2\breve x\tilde y^2$，区域 2、3 除以 $\tilde y^2$。证书在每个盒子上这样做：

- 求出全部量的包含区间：$L_Q(c)$ 按 $r_Q$ 的求根公式；$b$ 与 $b'$ 取分段线性函数在区间上的精确值域，$\breve x'=c\breve xp/\nu$ 的包含区间直接由盒子求出；$\underline{\mathcal K}_W$ 把 $\mathcal M$ 的每一段分成 $16$ 个小区间，在每个上用区间算术求花括号的下端，取最小的。
- 丢弃：若盒子上处处违反 (W1)、(W2)、(W3)、(W4)（区域 2、3 里连同 $Q$ 对 $\tilde y^2$ 的下界）、(W5)、(M) 或 $\mathcal U>0$，或者引理 W 的推论说没有可取的本征值，丢弃。再由引理 P 第四条把 $L$ 的下端抬到 $\mathrm{st}-bQ$ 的下端（做两次）；若抬过之后不小于 $L$ 的上端，盒子里没有 $\mathcal U>0$ 的点，也丢弃。
- 要求：$w-m\ge0$；盒子里 $Q\ge0$ 的部分与 $Q<0$ 的部分（只在区域 1）分别要求第 6 节的两个下界中较大的一个非负；盒子含 $\psi=0$ 时（区域 1、3），另验 $\tilde y=0$ 的点上的条件。第一个下界里，$L\,\mathrm{AL}_{\mathrm A}+C_{\mathrm A}Q+g\nu\,\mathrm{st}$ 的下界取逐项区间求值、引理 P 第二条（$Q\ge0$ 的部分）与第三条（$Q<0$ 的部分）中最好的一个。
- (D3)：把 $u\in[\tfrac12,1]$ 分成 $12$ 片，一片不通过时可再二分，至多 $4$ 层（两份实现的细分规则见下）；每片上方括号的包含区间取直接区间求值与盒子上的中值形式中较好的一个；使某个 $w-m+\mu_i$ 的上端小于零的片没有可取的本征值，跳过；$\vartheta_\circ$、$\sigma\ge0$ 与引理 P 第一条的 $\tau\ge0$ 由盒子里一点上的浮点计算给出，也可以取 $C^+_{\mathrm A}/b$，任何这样的取值都有效。
- 全部要求的下端都不小于零（起点条件的下端大于零）时盒子通过，否则二分；二分方向怎样选只影响盒子的个数。到深度 $60$ 仍不通过记为失败。证书成立是指每个盒子最后都通过或被丢弃。

**两份实现与区间算术（$\mathcal U$ 的两段）。** 实现 II 只依据证明的文字另写，不用实现 I 的代码。两份的区域变量、初始盒、丢弃条件、$\underline{\mathcal K}_W$ 的分法与三条阻尼路相同；其余的不同只影响哪些盒子通过与盒子的个数：下界的组合不全相同（实现 II 在 (D3) 那一路还用引理 P 第三条），$\tilde y=0$ 的点上条件的写法也略有不同，两份用的都是第 6 节要求的充分条件；(D3) 的分片，实现 I 按 $u$ 等分、一片不通过时再二分，实现 II 按 $u=\cos\phi$ 的角 $\phi\in[0,\tfrac\pi3]$ 等分、只在一片的下端落在 $[-0.02,0)$ 时再二分；中值形式的展开点、二分方向的选法与何时提前停止计算一个盒子也不同。两份都在硬件的向上舍入方式下运行，下端用 $-((-a)\circ b)$ 计算；开方先取硬件的结果，再向两侧各取相邻的浮点数；乘除中出现非数时、除以含零的区间时，结果取 $(-\infty,+\infty)$，只有分母的真值已知为正时，下端为零的分母给出相应的半无界区间；要求的下端是非数时，盒子判为不通过；编译时要求遵守运行时的舍入方式，并且不把乘法与加法合并成一步。常数由分子与分母向外取整成区间，段的端点向外取整。这些区间基本运算两份取自同一份源码；叶子盒子没有用精确有理数重算。长的段沿 $c$ 分成若干片分别运行，$\bar c$ 取那次运行所给的 $c$ 段的右端（实现 I 在一次运行里再沿 $c$ 分片时，各片沿用这个右端，初始盒只会更大）；每份实现的各片首尾相接拼成整段，相邻片的公共端点逐位相同，这一点用精确有理数核对过。

**盒子的个数（$\mathcal U$ 的两段；只描述一次运行，不是证明的一部分）。** 下表是实现 II 的一次运行，全部通过，没有不通过或未完成的盒子；盒数含丢弃的盒子与二分时的中间盒。第一段的三个区域各沿 $c$ 分四片运行，每片宽 $\tfrac1{200}$；第二段的三个区域也各分四片，每片宽 $\tfrac1{400}$；起点每段一次运行。合计 $26$ 次运行，$30068110$ 个盒子，单线程 $4418$ 秒，用到的最大深度是 $50$（上限 $60$）。实现 I 按自己的切片共 $37$ 次运行，也全部通过，合计 $25012763$ 个盒子，用到的最大深度是 $43$；两份的展开点与二分方向不同，盒数也不同。两份实现的源码、这些运行的记录、覆盖与附加条件的精确核对，以及下面变异检验与数值搜索的记录，连同重建与复跑的命令，存在实验仓的一个固定提交里。[验证包](https://github.com/the-omega-institute/trureturing-experiments/tree/625bcb93471a4abc40b4fcdf201ddff4470c10fa/experiments/quantum-geometry/archives/klein64-one-cell-nine-twentieths)

| $c$ 的段 | 起点 | 区域 1 | 区域 2 | 区域 3 | 最大深度 |
| --- | --- | --- | --- | --- | --- |
| $[\tfrac{21}{50},\tfrac{11}{25}]$ | $5$ | $7319812$ | $3937228$ | $6922734$ | $50$ |
| $[\tfrac{11}{25},\tfrac9{20}]$ | $1$ | $5000104$ | $2675436$ | $4212790$ | $47$ |

**余量（只是数值）。** 证书只要求下端不小于零，二分在刚过零时停下，所以叶子上的最小下端不是余量。下表是对抗搜索在几个 $c$ 上找到的最小值：证书所用的 $E_{\mathcal U}$ 的下界（按实现 I 的式子用浮点逐点计算）除以 $L+\lvert Q\rvert+c^2\breve x\tilde y^2$，与证据 (f) 里真实的 $E_{\mathcal U}$ 除以同一个量，两种搜索找到的最小值取较小者。逐点的下界不超过 $E_{\mathcal U}$，所以两种搜索给出的都只是证书所用下界在窗口上的下确界的上估计，不是下界。

| $c$ | 常数 | 对抗搜索找到的最小值（只是数值，不是下界） |
| --- | --- | --- |
| $0.42$ | 第一段 | $0.1137$ |
| $0.425$ | 第一段 | $0.0934$ |
| $0.43$ | 第一段 | $0.0827$ |
| $0.435$ | 第一段 | $0.0727$ |
| $0.44$ | 第一段 | $0.0414$ |
| $0.44$ | 第二段 | $0.0616$ |
| $0.445$ | 第二段 | $0.0499$ |
| $0.45$ | 第二段 | $0.0407$ |

这些最小值都在区域 1 里 $Q<0$、$\mathcal U$ 接近零的一侧。$c=0.445$ 与 $0.45$ 的两个值来自真实的 $E_{\mathcal U}$，其余来自逐点的下界。

变异检验（也只描述运行）：在实现 II 上，取第一段的 $c\in[0.42,0.425]$，每次限时 $90$ 到 $150$ 秒。把 $g$ 换成 $\tfrac43$，区域 2、3 不通过，区域 1 通过；区域 2、3 有真反例：数值搜索找到 $E_{\mathcal U}<0$ 的态，用五十位精度从矩阵重算确认，例如区域 2 里 $E_{\mathcal U}=-0.1216$。去掉 $\mathcal U>0$ 的全部用法，区域 1 不通过，区域 2、3 通过；区域 1 也有反例：数值搜索找到满足除 $\mathcal U>0$ 以外全部假设的态，$E_{\mathcal U}=-0.233$、$\mathcal U=-0.60$、$Q<0$（双精度计算，没有用五十位精度重算）。把 $k$ 乘以 $\tfrac12$，区域 1 不通过，失败的盒子在 $\breve x\to0$、$\theta_\perp\to1$、$Q<0$ 处，附近的局部搜索没有找到真反例（归一化的最小值 $0.109$），所以这只说明证书的界在那里不够紧。把 $k$ 乘以 $\tfrac54$，区域 1、3 在限时内只有超时，区域 2 通过；另在 $[0.435,0.44]$ 上试了区域 1、2，也只有超时。把 $b(0)$ 换成 $\tfrac45$，试了区域 1、3，在限时内只有超时。这些运行都没有不通过的盒子，数值搜索（$k$ 乘以 $\tfrac54$ 时在 $c=0.44$，$b(0)$ 换成 $\tfrac45$ 时在 $c=0.42$）也没有找到 $E_{\mathcal U}<0$；超时的运行没有跑完，不能说它们会通过。$k$ 乘以 $\tfrac54$ 时起点条件 (S) 不成立：第一段在 $c=\tfrac{11}{25}$、$L_0=L_Q(c)$ 处 (S) 的左边约为 $-0.105$（精确有理数），实现 I 的起点运行在这个变异下也不通过，所以这个变异由起点运行检出。$b(0)$ 只影响 $\breve x<\tfrac1{10}$，而起点的 $\breve x_0=c\sqrt{w_0}\ge\tfrac{21}{50}$，(S) 与它无关；把 $b(0)$ 换成 $\tfrac45$ 的变异没有被检出。

**附加条件（$\mathcal U$ 的两段，精确有理数）。**

- (A1″) $\ell^2=16\ge12$，$g=\tfrac{513}{512}>1$，$b$ 的结点值都大于 $\tfrac12$（最小的是 $0.89923$ 与 $0.85787$），$12-21\bar c^2>0$（它随 $\bar c$ 递减，$\bar c=\tfrac9{20}$ 时是 $7.7475$）。事实 3 (ii) 在这两段用不到，所以 $48-138\bar c^2>0$ 是非必要的（$\bar c=\tfrac9{20}$ 时它是 $20.055$）。
- (S) 对段里的每个 $c$ 与 $L_0\in[0,L_Q(c)]$，记 $w_0=1+\tfrac14L_0$，要求 $b(c\sqrt{w_0})(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}>0$。两份实现的起点运行用区间算术验证了它（实现 II 在两段上分别计算了 $5$ 个与 $1$ 个盒子）；另把 $(c,L_0)$ 的范围分成有理数的格子（第一段 $40\times20$ 个，第二段 $20\times20$ 个），用精确有理数逐格求左边的下界，都为正，最小的是 $0.065780$ 与 $0.097057$（随分格而变）。

(A1″) 用于引理 6X，(S) 只在起点用到（第 8 节）。

## 定理的证明

设 $0<c\le\tfrac9{20}$，$\mathsf z_0>4$，八格是任意一列这样的八格；常数（后两段与 $\mathcal U$ 的两段还有 $b$）取 $c$ 所在的段的值（$c$ 落在两段的公共端点时任取一段：$c=\tfrac{21}{50}$ 时可用 $\mathcal P$ 也可用 $\mathcal U$，$c=\tfrac{11}{25}$ 时可用 $\mathcal U$ 的任一段；取定之后整条轨道都用这一段）。$c$ 在前五段时用势函数 $\mathcal V$ 与引理 4、6；$c$ 在后两段时用势函数 $\mathcal P$ 与事实 5、引理 4′、6′；$c$ 在 $\mathcal U$ 的两段时用势函数 $\mathcal U$ 与引理 W、E、D、P、6X。反设第一份不胜出。$\tfrac9{20}<\sqrt{4/7}$，由事实 3，对每个 $n\ge0$ 有 $\mathsf z_n\le r_Q(c)$，即 $L_n\le L_Q(c)$。记 $\mathcal V_n=\mathcal V(\mathsf S_n)$，$\mathcal P_n=\mathcal P(\mathsf S_n)$，$\mathcal U_n=\mathcal U(\mathsf S_n)$，$\nu_n$ 等同理。

**起点 $n=0$。** $L_0=\mathsf z_0-4>0$。$\mathsf S_0$ 的三块是 $A=c\,\mathbf a_0\mathbf a_0^{\!\top}+\varepsilon\operatorname{diag}(\mathbf a_0\mathbf a_0^{\!\top})$、$B=c\,\mathbf a_0\mathbf f_5^{\!\top}$、$D=\mathbf f_5\mathbf f_5^{\!\top}$，所以 $\boldsymbol\beta_0=c\,\mathbf a_0$，$\breve x_0=\tfrac c2\sqrt{\mathsf z_0}$，$\mathbf e=\mathbf a_0/\lvert\mathbf a_0\rvert$。$(\mathbf a_0\mathbf a_0^{\!\top})_0=\tfrac14\mathsf z_0T_{\mathbf e}$；记 $\Delta_0=\operatorname{diag}\bigl((\mathbf a_0\mathbf a_0^{\!\top})_0\bigr)$。

- J.5.21 事实 2 取 $\rho=\rho_0/\gamma_2$：$Q(\rho)=\lVert(\mathbf a_0\mathbf a_0^{\!\top})_0\rVert^2-3\mathsf z_0=\tfrac34\mathsf z_0^2-3\mathsf z_0=\tfrac34\mathsf z_0L_0$，所以 $Q_0=\tfrac34c^2\mathsf z_0L_0+(1-c^2)\lVert\Delta_0\rVert^2$。
- $X_0=\tfrac14c\,\mathsf z_0T_{\mathbf e}+\varepsilon\Delta_0$。$\tilde X_0$ 是 $X_0$ 去掉 $T_{\mathbf e}$ 方向的正交投影，所以 $\tilde X_0$ 是 $\varepsilon\Delta_0$ 的投影，$\tilde y_0\le\varepsilon\lVert\Delta_0\rVert$。
- $\breve x_0=\tfrac c2\sqrt{4+L_0}\le\tfrac c2\sqrt{4+L_Q(c)}$。

丢掉 $bQ_0$ 里非负的 $\tfrac34bc^2\mathsf z_0L_0$，

$$
\mathcal V_0\ \ge\ L_0+\lVert\Delta_0\rVert^2\Bigl[b(1-c^2)-kc^3\varepsilon^2\,\tfrac12\sqrt{4+L_Q(c)}\Bigr]\ \ge\ L_0>0,
$$

方括号由 (A3) 为正。

后两段：$w_0=1+\tfrac14L_0$，$\breve x_0=c\sqrt{w_0}$，记 $\delta=\lVert\Delta_0\rVert^2$，$b_0=b(w_0-1,\breve x_0)$。$0<L_0\le L_Q(c)$，所以 $(w_0-1,\breve x_0)\in\mathcal D$，$b_0>b_{\mathrm B}>0$。由上面三条，$Q_0\ge(1-c^2)\delta$，$\mathrm{st}_0\le kc^2\breve x_0\tilde y_0^2\le kc^3\varepsilon^2\sqrt{w_0}\,\delta$；丢掉 $b_0Q_0$ 与 $b_{\mathrm B}Q_0$ 里非负的 $\tfrac34c^2\mathsf z_0L_0$ 的倍数，

$$
\mathcal P_{\mathrm A,0}\ \ge\ L_0+\delta\bigl[b_0(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}\bigr],\qquad \mathcal P_{\mathrm B,0}\ \ge\ L_0+(b_0-b_{\mathrm B})\breve x_0^2+\delta\bigl[b_{\mathrm B}(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}\bigr].
$$

由 (W4)（$n=0$，$\nu_0=1+4c^2w_0$）与 $Q_0\ge(1-c^2)\delta$，$0\le\delta\le\delta_{\max}$，$\delta_{\max}$ 同第 7 节的起点条件。第二式右边对 $\delta$ 是线性的，在 $[0,\delta_{\max}]$ 上的最小值在两端取到。由 (A3′)，第一式的方括号为正，右边不小于 $L_0>0$；第二式右边在 $\delta=0$ 与 $\delta=\delta_{\max}$ 处都为正。所以 $\mathcal P_0=\min(\mathcal P_{\mathrm A,0},\mathcal P_{\mathrm B,0})>0$。

$\mathcal U$ 的两段：$w_0=1+\tfrac14L_0$，$\breve x_0=c\sqrt{w_0}$，记 $\delta=\lVert\Delta_0\rVert^2$。由上面三条，$Q_0\ge(1-c^2)\delta$，$\mathrm{st}_0\le kc^2\breve x_0\tilde y_0^2\le kc^3\varepsilon^2\sqrt{w_0}\,\delta$；$b(\breve x_0)>0$，丢掉 $b(\breve x_0)Q_0$ 里非负的 $\tfrac34b(\breve x_0)c^2\mathsf z_0L_0$，

$$
\mathcal U_0\ \ge\ L_0+\delta\bigl[b(c\sqrt{w_0})(1-c^2)-kc^3\varepsilon^2\sqrt{w_0}\bigr]\ \ge\ L_0>0,
$$

方括号由起点条件 (S) 为正（$0<L_0\le L_Q(c)$）。

**归纳。** 前五段：设 $L_n>0$，$\mathcal V_n>0$。由事实 2，$\mathsf S_n$ 满足记忆不等式，$\boldsymbol\beta_n\ne0$（$\breve x_n>0$）；连同 $L_n\le L_Q(c)$ 与 $L_{n+1}\le L_Q(c)$，引理 5 给出 (W1) 至 (W4)。由引理 6，$\mathcal V_{n+1}\ge g\,\mathcal V_n>0$，$L_{n+1}>0$。所以对每个 $n\ge0$，$\mathcal V_n\ge g^n\mathcal V_0$。后两段：设 $L_n\ge0$，$\mathcal P_n>0$。同样由事实 2 与引理 5 得 $\breve x_n>0$ 与 (W1) 至 (W4)；事实 2 用于第 $n+1$ 拍给出 $\breve x_{n+1}^2\le c^2w_{n+1}$。由引理 6′，$L_{n+1}\ge0$，$\mathcal P_{n+1}\ge g\,\mathcal P_n>0$。所以对每个 $n\ge0$，$\mathcal P_n\ge g^n\mathcal P_0$。$\mathcal U$ 的两段：设 $L_n\ge0$，$\mathcal U_n>0$。同样由事实 2 与引理 5 得 $\breve x_n>0$ 与 (W1) 至 (W4)，$\mathsf S_n$ 满足记忆不等式。由引理 6X，$L_{n+1}\ge0$，$\mathcal U_{n+1}\ge g\,\mathcal U_n>0$。所以对每个 $n\ge0$，$\mathcal U_n\ge g^n\mathcal U_0$。

**矛盾。** 由 (W4)，$Q_n\le L_Q(c)\nu_n$；由 (W2) 与 (W1)，$\nu_n\le1+4c^2w_n\le1+c^2(4+L_Q(c))$。又 $kc^2\breve x_n\tilde y_n^2\ge0$，所以

$$
\mathcal V_n\ \le\ L_n+bQ_n\ \le\ L_Q(c)+b\,L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr),
$$

$\mathcal V_n$ 有界；而 $g>1$，$\mathcal V_n\ge g^n\mathcal V_0\to\infty$，矛盾。后两段同理：记 $b_n=b(w_n-1,\breve x_n)$，$(w_n-1,\breve x_n)\in\mathcal D$，所以 $0<b_n\le b_{\max}$，$b_nQ_n\le b_{\max}L_Q(c)\nu_n$；又 $\mathrm{st}_n\ge0$，所以

$$
\mathcal P_n\ \le\ \mathcal P_{\mathrm A,n}\ \le\ L_n+b_nQ_n\ \le\ L_Q(c)+b_{\max}L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr),
$$

与 $\mathcal P_n\ge g^n\mathcal P_0\to\infty$ 矛盾。$\mathcal U$ 的两段也同理：$b$ 的结点值都不超过 $1.0977$，所以 $0<b(\breve x_n)\le1.0977$，$b(\breve x_n)Q_n\le1.0977\,L_Q(c)\nu_n$（$Q_n<0$ 时左边为负）；又 $\mathrm{st}_n\ge0$，所以 $\mathcal U_n\le L_n+b(\breve x_n)Q_n\le L_Q(c)+1.0977\,L_Q(c)\bigl(1+c^2(4+L_Q(c))\bigr)$，与 $\mathcal U_n\ge g^n\mathcal U_0\to\infty$ 矛盾。所以某一拍 $\mathsf z_n>r_Q(c)$，由 J.5 结论 8 第 3 条，第一份胜出。∎

在 $[\tfrac{33}{100},\tfrac7{20}]$ 段与后两段 $g=\tfrac{129}{128}$，在 $\mathcal U$ 的两段 $g=\tfrac{513}{512}$，都很接近 $1$，这个论证给出的出窗口所需拍数的上界很差；在证据 (c) 所试的可达轨道上，窗口内的比值 $\mathcal V'/\mathcal V$ 都不小于约 $1.39$，在证据 (d) 的对抗搜索里见到的 $\mathcal P'/\mathcal P$ 都不小于 $1.175$（`NUM`）。

## 尚未证明的部分

- 完整模型。对手每一拍任取两份各自的基时，纯态的门槛恰为 $\tfrac15$ 只在 $0<c\le\tfrac38$（J.5.22 证明了 $0<c\le\tfrac1{10}$，[J.5.24](appendix-j-s05-s24-klein64-threshold-retention-fifth.md#sec-klein64-threshold-retention-fifth) 以计算机辅助的证明给出 $0<c\le\tfrac38$）与 $0<1-c\le\tfrac1{40}$（J.5.20 定理 P⁺）上证明了；$\tfrac38<c<\tfrac{39}{40}$ 上仍没有证明（J.5.16 第 9 节）。本页的论证用到跨叶块是一个向量 $\boldsymbol\beta$ 与 $\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$ 定出的坐标，第二份摊开时这些都要换成 J.5.22 第 3 至 5 节那样的处理；J.5.24 把两者合起来，在 $0<c\le\tfrac38$ 上做到了这一点。
- 这个模型里更大的 $c$。$\tfrac9{20}<c<1$ 上本页没有证明；其中 $\tfrac{23}{40}\le c\le\tfrac{619}{800}$ 由 [J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 证明（计算机辅助的证明，用的是另一种势函数、一个区域与轨道上的态的性质），$0<1-c\le\tfrac1{40}$ 由 J.5.20 定理 P⁺ 给出（这个模型是完整模型的特例），所以这个模型在 $\tfrac9{20}<c<\tfrac{23}{40}$ 与 $\tfrac{619}{800}<c<\tfrac{39}{40}$ 上仍没有证明。$\mathcal U$ 的证书只在 $c\le\tfrac9{20}$ 上运行过，更大的 $c$ 上没有运行。$c\ge\sqrt{4/7}$ 时 J.5 结论 8 第 3 条的第二个条件不给结论，本页的窗口论证在那里用不上（J.5.25 在 $\tfrac7{10}\le c\le\tfrac{619}{800}$ 上改用 J.5.13 第 8 节定理 U 给出的窗口）。
