# J.5.24 保留率到 $\tfrac38$ 的纯态门槛 {#sec-klein64-threshold-retention-fifth}

[J.5.16](appendix-j-s05-s16-klein64-low-rank.md#sec-klein64-low-rank) 第 9 节的猜想是：纯态的 $\gamma_2<\tfrac15$ 时第一份胜出。对手每一拍任取按份分开的八格时，它在完整的八维模型里（两份各四格，对手每一拍任取两份各自的标准正交基）已在 $0<c\le\tfrac1{10}$（[J.5.22](appendix-j-s05-s22-klein64-threshold-small-retention.md#sec-klein64-threshold-small-retention)）与 $0<1-c\le\tfrac1{40}$（[J.5.20](appendix-j-s05-s20-klein64-threshold-near-one.md#sec-klein64-threshold-near-one) 定理 P⁺）上证明；在第二份只占一格的约化模型里，[J.5.23](appendix-j-s05-s23-klein64-threshold-one-cell.md#sec-klein64-threshold-one-cell) 把它证明到 $0<c\le\tfrac9{20}$，[J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 又证明了 $\tfrac{23}{40}\le c\le\tfrac{619}{800}$。本页在完整模型里证明 $0<c\le\tfrac38$ 的情形：这时 $0<\gamma_2<\tfrac15$ 的纯初态使第一份对每一列按份分开的八格胜出（第 1 节的定理）；连同 J.5.16 第 7 节推论 F，这一段上纯态的门槛恰为 $\tfrac15$（第 1 节的推论）。与 J.5.22 相比，本页的范围包含它的范围，但证据类型不同：J.5.22 是手工推导，常数用精确有理数算出，还给出了权重之比每拍增长的定量下界；本页依赖区间算术的证书。所以在 $0<c\le\tfrac1{10}$ 上 J.5.22 的结论没有被取代。与 J.5.23 相比，本页的模型更宽（对手也任取第二份的基，第二份的块可以摊开），范围更窄。证明把两页的方法合在一起：势函数论证与 J.5.23 第 3 至 7 节的坐标、精确展开与盒子证书用于跨叶块沿第二份主方向的那一列，J.5.22 处理“第二份的块不是秩一”的三处办法用于其余部分。反设第一份不胜出，J.5 结论 8 第 3 条把每一拍的权重之比关进窗口 $(4,r_Q(c)]$；势函数 $\mathcal U=L+bQ+b_s\breve s-kc^2\breve x\tilde y^2$ 在窗口里每拍至少乘上常数 $g=\tfrac{33}{32}$，又在窗口里有界，两者矛盾。常数分两组：$0<c\le\tfrac15$ 用第一组（$b_s=\tfrac12$），$\tfrac15\le c\le\tfrac38$ 用第二组（$b_s=\tfrac5{16}$，$b$ 在 $c\le\tfrac{17}{50}$ 上取 $\tfrac{11}{16}$，此后按段增大到 $\tfrac{49}{64}$）；第二组里 $\breve s$、$\breve s'$ 的系数逐盒计算，并用到一条更紧的记忆不等式 (M4) 与耦合 $\breve s\ge-\nu_o$，$c\ge\tfrac{38}{125}$ 的各段还用到更细的窗口与偏角的界，并把各项合并成一个分子，$c\ge\tfrac{139}{400}$ 的七段再用 $\mathcal U>0$ 与 (M1) 收紧 $\breve s$ 的上界（第 6 节）。$\tfrac38<c<\tfrac{39}{40}$ 上完整模型仍是猜想（第 9 节）。

证据。定理是计算机辅助的证明。它的结构，即事实 1 至 3，引理 1 至 9、引理 3′ 与 8′ 以及第 8 节的论证，是手工推导；事实 1 至 3 与引理 1 的 (M1)(M2) 引用已发布的页面，引理 1 的 (M3)(M4) 与其余引理在本页给出证明，其中引用的步骤写明出处。本页新写的恒等式（一拍的差式 (D)、引理 2 里 $\tau$ 那一项的展开、$B'\mathbf u$、$\boldsymbol\delta$ 与 $\tilde{\boldsymbol\delta}$ 的展开、$\lVert T_{\mathbf e'}-T_{\mathbf e_+}\rVert=4\sqrt2\sin\vartheta_{\mathbf p}$、引理 3′ 的配方、$n_j$ 的分解、(W4)(W9)(W10)(W12)(W13) 的代数，$Q_{\boldsymbol\beta}$ 在三个区域里的写法与 $Q_{\boldsymbol\beta}-\tilde y^2=12(m-\breve x)(m+\breve x)$）另用符号计算核对（精确计算，残差全为零）；(W9) 里 (K2) 的界、引理 5 第六式所用的恒等式 $\mathbf e'^{\!\top}B'\mathbf u=2\breve x_{\mathbf p}(1-\tau\varpi/p^2)$ 与 $\mathrm{Cre}(\cdot)$ 的一、二阶导数也另用符号计算核对（精确计算，残差为零）；(W10) 里保留的 $2L'+\tfrac14L'^2$、(W11)、引理 3′ 的一般形式、引理 5 的第四、五式与第 6 节的合并分子只是手工推导，没有另用符号计算核对。剩下的不等式用两组常数验证（第 7 节）。第一组常数覆盖 $0\le c\le\tfrac15$ 的三段，有两种证书。其一是七个变量的盒子不等式（第 7 节），用区间算术加二分细分验证，有两份独立写成的实现：第一份的端点是双精度浮点数，每步向外移一个最小单位，验证了三段、三个区域，全部通过，同一组式子另用整数定点的区间算术（端点是精确有理数）逐个叶子重算，三段、三个区域全部通过；第二份用与本页相同的式子另行写成（不用第一份的代码，也没有另行推导这些式子），在硬件的向上舍入下运行，验证了三段、三个区域，全部通过。其二是两个标量系数（第 7 节），用端点为精确有理数的区间算术在每一整段的 $c$ 上验证，全部为正；它们的值另由一份独立写成的精确有理程序复现。第二组常数覆盖 $\tfrac15\le c\le\tfrac38$ 的十三段 A 至 J2，只用盒子证书：$\breve s$、$\breve s'$ 的系数逐盒计算，与 $E_{\boldsymbol\beta}$ 的要求一起写成同样七个变量的盒子不等式，用区间算术加二分细分验证。A、B 两段，C 至 F 四段与 G 至 J2 七段用引理的不同选项（第 7 节的选项表），各有两份分别写成的实现，都在硬件的向上舍入下运行，各自验证了自己的段与三个区域，全部通过。A、B 两段的两份都以第一组第二份实现的代码为底稿，区间运算、$L_Q(c)$、$E_{\boldsymbol\beta}$ 的方括号（第 6 节“分情形”里的 $\mathcal B$）以及算 $C_Q$、$\mathrm{BL}_-$、$\mathrm{den}$ 与 $\mathrm{Cre}$ 的代码逐字沿用；后一份的其余部分按与本页相同的式子另写（没有另行推导这些式子），写成并运行之前没有看前一份的代码。C 至 F 四段的两份又都以 A、B 两段后一份的代码为底稿，逐字沿用其区间运算的原语、$L_Q(c)$、$E_{\boldsymbol\beta}$ 的方括号，以及算 $C_Q$、$F_Q$、$\mathrm{BL}_-$、$\mathrm{den}$ 与 $\mathrm{Cre}$ 的代码（前一份还沿用 $\breve s_{\max}$）；窗口、逐盒系数与合并分子两份各按本页的式子写成，后一份写成并运行之前没有看前一份的代码。G 至 J2 七段的两份分别以 C 至 F 四段的前一份与后一份为底稿，在上面加入 (W12)(W13)、$Q_{\boldsymbol\beta}$ 区间的取交、逐盒的 $h_4$ 与四次重算，后一份按与本页相同的式子另写这些部分（没有另行推导这些式子），写成并运行之前没有看前一份的代码；两份都逐盒在 $\tfrac14$、$\tfrac12$ 中取 $h_4$，各自在七段、每段三个区域上全部通过，后一份另在七段上一律取 $h_4=\tfrac12$，也全部通过。所以区间运算的原语、$L_Q(c)$、$E_{\boldsymbol\beta}$ 的方括号以及算 $C_Q$、$\mathrm{BL}_-$、$\mathrm{den}$ 与 $\mathrm{Cre}$ 的代码在第二组十三段上都只有一份实现，C 至 J2 各段上 $F_Q$ 也只有一份实现；第二组也没有做精确有理数的逐叶重算。附加条件用精确有理数核对（开方取有理上界），例如第二组在 J2 段上 $\breve s_{\max}\le0.327898$。证书叶子上的最小下界只是二分停在刚好通过时的值，不是余量。为确认证书不是空转：第一组里把 $k$ 换成 $6$，或把 $h_{12}$ 换成 $4$ 或 $32$，或把 $\nu_o$ 的下端换成 $-0.0871$，盒子证书都不能完成；把 $k$ 换成 $30$，或把势函数里 $\breve s$ 的系数 $b_s$ 换成 $\tfrac18$，标量证书里有系数的下界为负。第二组在 A、B 两段的选项下，把 $k$ 换成 $18$ 或 $20$，或把 $b_s$ 换成 $\tfrac14$，或把段换成 $[\tfrac{38}{125},\tfrac{31}{100}]$，或去掉耦合项，盒子证书都不能完成；在 C 至 F 四段的选项下，只在 $Q_{\boldsymbol\beta}<0$ 时用第二种写法，或去掉 $\hat P$，或在 E 段把 $b$ 换回 $\tfrac{11}{16}$，或把 $k$ 换成 $8$，盒子证书都不能完成，把 $g$ 换成 $\tfrac43$ 或把 $k$ 换成 $60$ 时证书违反方法本身的必要条件（$C_Q\ge0$ 或 $\mathrm{den}>0$），这不说明 $\mathcal U'<g\,\mathcal U$ 真的发生；在 G 至 J2 七段的选项下，去掉 (W12)，或在 J1 段把 $b$ 换回 $\tfrac{23}{32}$，或把 $k$ 换成 $8$，或在 J2 段一律取 $h_4=\tfrac14$，盒子证书都不能完成，把 $g$ 换成 $\tfrac43$ 或把 $k$ 换成 $60$ 时同样违反方法本身的必要条件，在 J2 段把 $b$ 换成 $\tfrac34$ 时只是在时限内没有跑完（第 7 节）。推论是手工推导。依赖的已有结论是：J.5 结论 8 第 3 条的第二个条件（手工推导，本页以它为前提）；J.5.16 第 7 节的引理 20、例 (2)、定理 F 与推论 F；J.5.21 第 2 节的事实 1、2；J.5.22 第 2 节的事实 1、引理 1 与事实 3，第 3 节的事实 4，第 4 节的引理 5，第 5 节的引理 6；J.5.23 第 2 节的事实 3，第 3 节的引理 1、2 与事实 4，第 4 节的引理 3，第 5 节的引理 4 及其第 2、3 步，第 6 节的分情形。数值检验（`NUM`）：(a) 至 (c) 用第一组常数，(d)(e) 用第二组常数。(a) 一拍的对抗搜索：在一般的态上（不要求可达，只要求 $0<L\le L_Q(c)$、$L'\le L_Q(c)$、记忆不等式 (M1)(M2)(M3)、$\breve s<\tfrac12$ 与 $\mathcal U>0$；不要求 $L''\le L_Q(c)$，所以搜索的范围比引理 7 的假设宽），$c=0.05,0.1,0.15,0.2$ 上各从 $200$ 个起点做 $1200$ 步爬山，起点含 $\mathcal U$ 贴着零、$Q\approx0$、只有张量分量与 $B_\perp$ 贴着记忆界的态，没有找到 $\mathcal U'<g\,\mathcal U$ 的态，见到的最小 $\mathcal U'/\mathcal U$ 约为 $1.47$。(b) 另一组独立写成的对抗搜索：$c=0.2$ 上 $30$ 次、$c=0.1$ 上 $1$ 次搜索，共 $487$ 个可行起点，各 $700$ 步爬山，目标覆盖第 5、6 节的中间不等式、引理 8 的下界、$E_{\boldsymbol\beta}\ge0$ 与 $\mathcal U'\ge g\,\mathcal U$，选出的八个最差点中有七个用五十位精度从矩阵重算，余量都为正（$\mathcal U'\ge g\,\mathcal U$ 一项的那个点没有重算），全部搜索都没有找到违例，见到的最小 $\mathcal U'/\mathcal U$ 约为 $1.64$。这组搜索有两处空白：可行的态上找到的 $\breve s$ 最大只有 $0.0215$，约为窗口上界 $\breve s_{\max}\approx0.0677$（$c=0.2$）的三分之一，靠近这个上界的态只由证书覆盖；两次专门推向 $Q_{\boldsymbol\beta}<0$ 的搜索得到的 $47$ 个终态都满足 $Q_{\boldsymbol\beta}>0$，没有找到 $Q_{\boldsymbol\beta}<0$ 的可行态，这一支只由证明与证书覆盖。(c) 可达的轨道：纯初态，$\Pi_1v$ 与第一拍第一份的基无偏、$\Pi_2v$ 接近第一拍第二份的一个基向量（这样的轨道能在窗口里停留），$c=0.05,0.1,0.15,0.2$ 各 $40$ 条，对手每拍在 $60$ 组候选的八格里取使 $\mathcal U'/\mathcal U$ 最小的一组；没有违例（窗口内 $\mathcal U>0$、$L>0$、记忆不等式都成立），窗口内最小的 $\mathcal U'/\mathcal U$ 依次是 $2.0102$、$1.9231$、$2.0010$、$1.9381$，每条轨道在窗口里至多停留 $7$ 拍。(d) 用第二组常数，在另写的八维模型程序上做对抗搜索，只取一拍可达的态，并要求引理 7 的全部假设（含 $L''\le L_Q(c)$）与 $\mathcal U>0$。在 $c=0.25,0.3,0.304$ 上（A、B 两段的选项）共评估约 $2560$ 万个可行态，检验 (M4)、第 3 至 6 节的中间不等式与引理 8′ 的下界，没有找到违例；见到的最小 $\mathcal U'/\mathcal U$ 约为 $1.64$，最接近失败的点都用五十位精度重算过；找到的 $\breve s$ 最大依次约为 $0.043$、$0.079$、$0.082$，而 $\breve s_{\max}$ 依次约为 $0.108$、$0.173$、$0.180$；在 $c=0.3$ 上要求 $\breve s\ge0.08$ 的搜索找不到可行态，卡住的是 $L''\le L_Q(c)$ 与 $L\ge0$。另一份搜索程序在 $c=0.3333$（$b=\tfrac{11}{16}$）与 $c=0.346$（$b=\tfrac{23}{32}$）上分别评估约 $351$ 万与 $231$ 万个态（爬山的每一步算一个，不满足约束的也计入），没有找到 $\mathcal U'<g\,\mathcal U$ 的态：最小的 $\mathcal U'/\mathcal U$ 依次是 $1.6265$ 与 $1.5572$（都在区域 3，$\breve s\approx10^{-5}$，$L\approx0$），最小的 $\mathcal U'-g\,\mathcal U$ 是 $0.0114$ 与 $0.0115$，区域 2 的可行态上最小的 $\mathcal U'/\mathcal U$ 是 $6.13$ 与 $2.57$；最差的几个态用五十位精度从矩阵重算，例如 $c=0.3333$ 上 $\mathcal U'/\mathcal U=1.62647342831$。找到的 $\breve s$ 最大只有 $0.0922$ 与 $0.1197$，而 $\breve s_{\max}$ 约为 $0.2326$ 与 $0.2583$；要求 $\breve s\ge0.08$（$c=0.3333$）或 $\breve s\ge0.1$（$c=0.346$）时，最小的 $\mathcal U'/\mathcal U$ 是 $11.2$ 与 $7.9$。卡住更大 $\breve s$ 的是 $\mathcal U\to0$ 与 $L''=L_Q(c)$：在 $c=0.3333$ 上去掉 $L''\le L_Q(c)$ 时 $\breve s$ 能到 $0.155$，去掉 $\mathcal U>0$ 时能到 $0.184$，两条都去掉时能到 $0.240$。所以 $\breve s$ 大于约 $0.12$ 的部分没有找到可行态，只由证书覆盖，也可能根本没有可行态。把找到的可行态（两处依次 $108$ 与 $90$ 个）换成盒子变量，逐点送进 C 至 F 四段的后一份实现，没有一个被丢弃，全部通过，真值都在逐盒的界以内，$\alpha'/\alpha'^+$ 最大是 $0.926$ 与 $0.741$。(e) 在 G 至 J2 七段的范围上，用另写的八维模型程序做对抗搜索，约束同 (d)：$c=0.35$（主要用 $b=\tfrac{23}{32}$，另有一次 $b=\tfrac{47}{64}$）、$c=0.37$（$b=\tfrac34$）与 $c=0.375$（$b=\tfrac{49}{64}$）上共约 $40$ 万次可行的评估，其中约 $11$ 万次在区域 2，没有找到 $\mathcal U'<g\,\mathcal U$ 的态；最小的 $\mathcal U'/\mathcal U$ 依次是 $2.198$、$1.987$、$1.979$，最小的 $\mathcal U'-g\,\mathcal U$ 依次是 $0.0559$、$0.0568$、$0.0495$。找到的 $\breve s$ 最大依次约为 $0.092$、$0.102$、$0.112$，而 $\breve s_{\max}$ 依次约为 $0.267$、$0.315$、$0.328$；在 $c=0.375$ 上去掉 $L''\le L_Q(c)$ 时 $\breve s$ 能到 $0.228$，去掉 $\mathcal U>0$ 与 $bQ>-L-b_s\breve s$ 时能到 $0.234$，三条都去掉时能到 $0.294$。所以这次搜索在 $\breve s$ 大于约 $0.12$ 的部分没有找到可行态。另一份约束相同的搜索程序在 $c=0.355$（$b=\tfrac{47}{64}$）、$c=0.365$（$b=\tfrac34$）与 $c=0.3745$（$b=\tfrac{49}{64}$）上共找到约 $173$ 万个可行态，全部在区域 1、3，也没有找到 $\mathcal U'<g\,\mathcal U$ 的态；见到的最小 $\mathcal U'/\mathcal U$ 约为 $1.47$，找到的 $\breve s$ 最大约为 $0.156$（$c=0.3745$；这个态用五十位精度从矩阵重算，约束都成立）。两次搜索都没有到达证书最吃力的大 $\breve s$ 一角（$\breve s\approx0.3$），这部分只由证书覆盖。存下的 $867$ 个可行态逐点送进 G 至 J2 七段的后一份实现，没有一个被丢弃，全部通过，真值都在逐盒的界以内；$64$ 个最极端的态用五十位精度从矩阵重算，结果与双精度一致。(M4) 另在不加窗口约束的可达态上单独测试（$c=0.05,0.25,0.3,0.304,0.9$）：比值 $\lVert B\Pi^\perp\rVert^2/\bigl(c^2\mathsf z\,(1-\mathbf g^{\!\top}D\mathbf g)\bigr)$ 的上确界是 $1$，从下方逼近，没有超过；把 $c^2$ 换成 $c^3$ 时被违反。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：保留率 $c=1-\eta$，对角块 $A,D$ 与跨叶块 $B$，结论 8 第 3 条的 $r_Q(c)$。沿用 [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant)，含义不变：第 8 节的 $v,\Pi_1,\Pi_2,\gamma_1,\gamma_2$；“胜出”指较轻一份的权重趋于零。沿用 [J.5.15](appendix-j-s05-s15-klein64-rate-near-one.md#sec-klein64-rate-near-one)，含义不变：$\varepsilon=1-c$。沿用 J.5.16，含义不变：第 7 节的按份分开的八格 $\mathbf f_1,\dots,\mathbf f_8$（前四格在第一份）与 $\operatorname{diag}$，$\rho_n,\mathsf S_n,\mathsf z_n,\mathsf z(\cdot)$（$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$），$\lambda_i(\cdot)$（第 $i$ 大的本征值），引理 20，例 (2)，定理 F，推论 F 与它的 $\mathsf r_1,\mathsf r_2$。沿用 [J.5.21](appendix-j-s05-s21-klein64-two-beat-extremum.md#sec-klein64-two-beat-extremum)，含义不变：第 2 节的 $(\cdot)_0$（第一份上的矩阵去掉迹的部分）、$Q(\cdot),\breve u(\cdot),\breve s(\cdot)$ 与事实 1、2。沿用 J.5.22，含义不变：第 2 节的 $w,L,X,\alpha,N,\nu,Z,\mathcal G,\breve s_{\mathrm d},\Omega,\Omega_{11},\Omega_{12},\Omega_{22},\Xi,t,\mathbf g,\Pi^\perp$ 与 (G1) 至 (G4)、(M1)(M2)、(E1) 至 (E6)；第 3 节的 $\mathbf u,\tau,D_\perp,\Pi_{\mathbf u}^\perp,\boldsymbol\beta,B_\perp,\breve x,\mathbf e,T_{\mathbf e},\Pi_{\mathbf e}^\perp,\mathsf S_{\boldsymbol\beta},Z_{\boldsymbol\beta},V_\perp,\mathcal Q_{\boldsymbol\beta}$；第 5 节的 $\mathbf u',\vartheta,\tau'_{\mathbf u},\omega,\mathbf n,m_\perp,\mathbf u_\perp,\mathcal T,n_j,t_j$；第 7 节的 $\mathbf a_0,\mathbf d_0,\Delta_0$。J.5.22 第 3 节事实 4 (e) 与第 6 节的 $\varpi,\mathbf p,p,\mathbf e'$ 含 $\lambda_1(D)$，本页不用它们，改用 J.5.23 的同名量。沿用 J.5.23，含义不变：第 2 节的 $L_Q$；第 3 节的 $m,\tilde X,\tilde y,\mathbf r,R_\perp,\theta_\perp,\varpi,\mathbf p,p,\mathbf e',\zeta,d,\hat\zeta,Z_1,Z_2,[\cdot]_\perp,G_\perp,F_Q,P_m$；第 4 节的 $\mathrm{pr}',y_Z,j_0,j_1,j_2,y_1,y_2,y_+$；第 5 节的 $a_{\mathcal G},a_Y,\mathrm{den},C_Q,\mathrm{Cre},\mathcal R,E_-$；第 6 节的 $\mathrm{BL}_-,\varphi,\ell,\xi$；第 7 节的 $\bar c,\hat x,\hat y,\hat m,\varsigma,\psi$。这些 J.5.23 的量在本页按第 3 节对 $(w,X,\boldsymbol\beta)$ 取，其中 $\nu$ 是本页的 $\nu$，$a_Y$ 多一个因子 $h_{12}$（第 4 节）；第二份的块是一个单位向量的外积时与 J.5.23 一致。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.15、J.5.16、J.5.21、J.5.22、J.5.23 的同名字母无关：$b,b_s,k,g,h_1,h_2,h_3,h_4,h_5,h_{12},\mathcal U,E,E_{\boldsymbol\beta},\mathcal R_Q,\breve u_\perp,\nu_{\boldsymbol\beta},\nu_o,Q_{\boldsymbol\beta},C_\perp,F_\perp,\breve x_{\mathbf p},m_{\mathbf p},\tilde y_{\mathbf p},\boldsymbol\beta',\mathbf e_+,\vartheta_{\mathbf p},\boldsymbol\delta,\boldsymbol\delta_\perp,\tilde{\boldsymbol\delta},\hat N,\hat N_\perp,\hat N_1,\hat n_j,\mathsf z_{\max},w_{\max},\breve u_{\max},\breve x_{\max},\breve s_{\max},\breve s'_{\max},\alpha_{\max},\nu_{\min},\nu_{\max},\Lambda_A,\Lambda_Z,\breve x_{\mathbf p,\max},\bar C_Q,\bar C_\perp,\underline F_Q,\underline F_\perp,\bar\omega,\bar{\mathrm n}_1,\bar{\mathrm n}_2,\mathrm U_s,\mathrm U_\tau,\mathrm T_s,\mathrm T_\tau,\mathrm M_s,\mathrm M_\tau,\mathrm H_s,\mathrm H_\tau,\mathrm J_s,\mathrm J_\tau,\mathrm W^{(i)}_s,\mathrm W^{(i)}_\tau,\mathrm W_V,\mathrm{BS}^{(i)}_+,\mathrm{BS}^{(i)}_-,\mathrm{BN}^{(i)},\hat P,m_L,\bar\delta,\mu,\sigma_{\mathbf p},\Gamma_{\mathbf p},\hat a_Y,\mathrm{Cre}(\cdot),\mathrm{Cre}'(\cdot),\mathcal N,\mathcal B$，逐盒的量 $\breve s^+,\tau_b,\kappa_\tau,\breve u_\perp^+,\breve u'^+,\Upsilon,z_{\rm abs},\alpha'_{\rm lo},L'_{\rm lo},L'_{\rm hi},\alpha'^+,\breve s'^+,\Lambda_A^+,\Lambda_Z^+,\bar\omega^+,\bar{\mathrm n}_1^+,\bar{\mathrm n}_2^+,\mathrm U_s^+,\mathrm U_\tau^+,\mathrm T_s^+,\mathrm T_\tau^+,\mathrm M_s^+,\mathrm M_\tau^+,\mathrm K_\tau,\mathrm P_\tau,\mathrm M_\delta,\mathrm P_\delta,\sigma_\vartheta,\lvert\boldsymbol\beta'\rvert_{\rm lo},\mu_{\max},\mathrm{Cre}'_{\max},\mathrm W_\mu^+,\mathrm W^{(i)+}_s,\mathrm W^{(i)+}_\tau,\mathrm W_V^+,\mathrm G_\tau,C_\perp^+,F_\perp^-,\mathrm{CS}^{(i)}_+,\mathrm{CS}^{(i)}_-,\mathrm{CS}_{\min},\mathrm{CN}^{(i)},\mathrm{CN}_{\min},\mathcal N_2,\mathrm{br}$，式子标签 (M3)、(M4)、(D)、(W1) 至 (W13)、(S1) 至 (S5)、(S4′)，选项标签 (K1)、(K2) 与储能项的取法 I、II、III；上标 $\mathrm{lo}$、$\mathrm{hi}$ 表示盒子上的下端与上端。$\lVert\cdot\rVert$ 是弗罗贝尼乌斯范数，$\lVert\cdot\rVert_{\mathrm{op}}$ 是算子范数，$\lvert\cdot\rvert$ 是向量的长度，$\langle\cdot,\cdot\rangle$ 是弗罗贝尼乌斯内积；矩阵之间的 $\succeq$ 是半正定的序。

## 结论与证明的骨架

一拍沿用 J.5.16 第 7 节的写法：$\mathsf S_n=c\rho_n+\varepsilon\operatorname{diag}\rho_n$，$\rho_{n+1}=\mathsf S_n^2$，$\operatorname{diag}$ 取在第 $n$ 拍的八格上，两份的基可以逐拍任取。初态是纯态 $\rho_0=vv^{\!\top}$，$\lVert v\rVert=1$，$\mathsf z_0=\gamma_1/\gamma_2$（要求 $\gamma_2>0$）。同 J.5.22，把每个 $\mathsf S_n$ 换成它除以 $\operatorname{Tr}D_{\mathsf S_n}$ 的倍数，仍记作 $\mathsf S_n$；于是它的第二份块的迹是 $1$，$\mathsf z_n=\operatorname{Tr}A_{\mathsf S_n}$，它也是 $\rho_n$ 的权重之比。

**定理（完整八维模型；计算机辅助的证明）。** 设 $0<c\le\tfrac38$，纯初态 $\rho_0=vv^{\!\top}$ 满足 $0<\gamma_2<\tfrac15$，即 $\Pi_2v\ne0$ 且 $\mathsf z_0>4$。则第一份对每一列按份分开的八格胜出。

定理只说 $\gamma_2<\tfrac15$ 足够；门槛恰为 $\tfrac15$ 还要另一半，即 $\gamma_2\ge\tfrac15$ 时对手能使第一份不胜出。这一半与 $c$ 无关，由 J.5.16 给出：

**推论（门槛恰为 $\tfrac15$；手工推导）。** 设 $0<c\le\tfrac38$。纯初态 $\rho_0=vv^{\!\top}$ 使第一份对每一列按份分开的八格都胜出，当且仅当 $\gamma_2<\tfrac15$。

*证明。* $0<\gamma_2<\tfrac15$ 是定理；$\gamma_2=0$ 时第二份一直为零；$\gamma_2=1$ 时第一份一直为零，第二份胜出。设 $\tfrac15\le\gamma_2<1$。取一组按份分开的八格，使 $v$ 在第一份的四格里等幅、在第二份只占一格，每一拍都用它。由 J.5.16 第 7 节推论 F（$\mathsf r_1=\tfrac14$、$\mathsf r_2=1$），$\gamma_2>\tfrac15$ 时第二份胜出，$\gamma_2=\tfrac15$ 时两份都不胜出。$\gamma_2=\tfrac15$ 时这组八格就是 J.5.16 引理 20 取到最小值的八格，轨道是 J.5.16 例 (2) 的平局轨道，权重之比一直是 $4$。∎

在 $0<c\le\tfrac1{10}$ 上，定理与推论和 J.5.22 的定理与推论相同；J.5.22 用手工推导证明，并给出 $\mathsf z_{n+1}-4$ 每拍增长的定量下界，本页不给这样的下界（第 8 节末）。在第二份只占一格的约化模型里，J.5.23 的范围 $0<c\le\tfrac9{20}$ 比本页宽，[J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 另外证明了 $\tfrac{23}{40}\le c\le\tfrac{619}{800}$。

证明的骨架如下。

1. 窗口（第 2 节）。反设第一份不胜出。由 J.5 结论 8 第 3 条，每一拍 $L_n=\mathsf z_n-4\le L_Q(c)$。
2. 坐标与分解（第 3 节）。以第二份的主方向 $\mathbf u$ 把跨叶块分成 $\boldsymbol\beta\mathbf u^{\!\top}$ 与 $B_\perp$。前者按 J.5.23 的坐标精确展开，后者在 $Q(\mathsf S^2)$ 里的代价与 $\breve u_\perp=\lVert B_\perp\rVert^2$ 成正比。
3. 势函数（第 4、5 节）。$\mathcal U=L+bQ+b_s\breve s-kc^2\breve x\tilde y^2$。下一拍的储能项按下一拍主方向的偏角分解（引理 3 至 6 与引理 3′），偏角的代价是 $\breve s'$ 与 $\tau$ 的线性量。
4. 一拍引理（第 6 节）。第一组常数下，引理 8 把“$\mathcal U'\ge g\,\mathcal U$”化成 $E_{\boldsymbol\beta}\ge0$ 与两个标量系数为正；前者在 J.5.23 的三个区域里由盒子证书验证，后者由标量证书验证（第 7 节）。第二组常数下，引理 8′ 的两个系数逐盒计算，再用 $\breve s\ge-\nu_o$、$\breve s\le\breve s^+$ 与 $\breve s'\le\breve s'^+$ 把它们与 $E_{\boldsymbol\beta}$ 放进同一个盒子不等式（C 至 J2 各段合并成一个分子）。引理 9：在窗口里，$\mathcal U>0$ 推出 $L'>0$ 与 $\mathcal U'\ge g\,\mathcal U$。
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

$\tfrac38<\sqrt{4/7}$，因为 $(\tfrac38)^2=\tfrac9{64}<\tfrac47$。例如 $L_Q(\tfrac15)\approx0.20123$，上界是 $\tfrac{9}{42.48}\le0.21187$；$L_Q(\tfrac38)\approx0.86812$，上界是 $\tfrac{31.640625}{28.59375}\le1.10656$。

## 坐标与 $Q(\mathsf S^2)$ 的下界

本节设 $\breve s<\tfrac12$。在本页按 J.5.22 第 3 节的定义取：$\mathbf u$ 是 $D$ 的单位最大本征向量（差一个符号；由 (E6)，最大本征值单重），$\lambda_1(D)=1-\tau$，$D_\perp=D-\lambda_1(D)\,\mathbf u\mathbf u^{\!\top}$，$\Pi_{\mathbf u}^\perp=\Pi_2-\mathbf u\mathbf u^{\!\top}$，$\boldsymbol\beta=B\mathbf u$，$B_\perp=B\,\Pi_{\mathbf u}^\perp$，$\breve x=\tfrac12\lvert\boldsymbol\beta\rvert$，$\mathbf e=\boldsymbol\beta/\lvert\boldsymbol\beta\rvert$（$\boldsymbol\beta=0$ 时 $\mathbf e$ 任取一个单位向量），$T_{\mathbf e}=4\mathbf e\mathbf e^{\!\top}-\Pi_1$，$\Pi_{\mathbf e}^\perp=\Pi_1-\mathbf e\mathbf e^{\!\top}$；$\mathsf S_{\boldsymbol\beta}$ 是三块为 $A$、$\boldsymbol\beta$、$1$ 的对称阵（第二份块换成 $\mathbf u\mathbf u^{\!\top}$ 的 $\mathsf S$），$Z_{\boldsymbol\beta}=2wX+(X^2+\boldsymbol\beta\boldsymbol\beta^{\!\top})_0$，$V_\perp=(B_\perp B_\perp^{\!\top})_0$，$\mathcal Q_{\boldsymbol\beta}=Q(\mathsf S_{\boldsymbol\beta}^2)=\lVert Z_{\boldsymbol\beta}\rVert^2-3\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2$。本页再记

$$
\breve u_\perp=\lVert B_\perp\rVert^2,\qquad \nu_{\boldsymbol\beta}=1+4\breve x^2,\qquad \nu_o=\nu-\nu_{\boldsymbol\beta},\qquad Q_{\boldsymbol\beta}=Q(\mathsf S_{\boldsymbol\beta}) .
$$

由 J.5.22 事实 4 (a)(c)：$\tau\le\breve s$，$\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$，$\breve u=4\breve x^2+\breve u_\perp$，$Q_{\boldsymbol\beta}=Q+3\breve u_\perp$；由事实 1，$\nu_o=\breve u_\perp-\breve s$。$D\succeq0$ 的迹是 $1$，最大本征值是 $1-\tau$，其余本征值之和是 $\tau$，所以 $1-\breve s=\lVert D\rVert^2\le(1-\tau)^2+\tau^2$，即 $\breve s\ge2\tau(1-\tau)$。$\mathbf u$ 换号时 $\boldsymbol\beta,\mathbf e$ 换号，$\breve x$、$T_{\mathbf e}$ 与下面的 $\tilde y$ 都不变。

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

**引理 3′（储能项的另一种分解；手工推导，$\sigma_{\mathbf p}=1$ 时的配方另用符号计算核对）。** 设 $\bar\delta\ge0$ 满足 $\tfrac12\lvert\boldsymbol\beta'\rvert\le\breve x_{\mathbf p}+\tfrac12\bar\delta$，$\sigma_{\mathbf p}\in[0,1]$ 满足：$\boldsymbol\beta'\ne0$ 时 $\sin\vartheta_{\mathbf p}\le\sigma_{\mathbf p}$。记 $\mu=\tfrac12\bar\delta+\tfrac{\sqrt6}3h_5\lvert\boldsymbol\delta_\perp\rvert$，$\Gamma_{\mathbf p}=\tfrac{\sqrt6}{3h_5}+\tfrac43\sigma_{\mathbf p}$。对 $h_5>0$，

$$
\begin{aligned}
\breve x'\tilde y'^2\ &\le\ \breve x_{\mathbf p}\tilde y_{\mathbf p}^2+\alpha'\max\bigl\{\mu,\ \Gamma_{\mathbf p}\lvert\boldsymbol\delta_\perp\rvert\bigr\},\\
\breve x'\tilde y'^2\ &\le\ (\breve x_{\mathbf p}+\mu)\,\tilde y_{\mathbf p}^2+\alpha'\,\Gamma_{\mathbf p}\lvert\boldsymbol\delta_\perp\rvert,\\
\breve x'\tilde y'^2\ &\le\ \bigl(\breve x_{\mathbf p}+\tfrac12\bar\delta\bigr)\tilde y_{\mathbf p}^2+\alpha'\max\Bigl\{\frac{\sqrt6}3h_5,\ \Gamma_{\mathbf p}\Bigr\}\lvert\boldsymbol\delta_\perp\rvert .
\end{aligned}
$$

与引理 3 相比，主项不带因子 $1+h_1$。第二组常数用这一条：A、B 两段取 $\bar\delta=\lvert\tilde{\boldsymbol\delta}\rvert$ 与 $\sigma_{\mathbf p}=1$，其中 $\tilde{\boldsymbol\delta}=\boldsymbol\beta'-2\cos\vartheta\,\breve x_{\mathbf p}\,\mathbf e'$（$\cos\vartheta\ge0$，由三角不等式，$\tfrac12\lvert\boldsymbol\beta'\rvert\le\cos\vartheta\,\breve x_{\mathbf p}+\tfrac12\lvert\tilde{\boldsymbol\delta}\rvert$），这时第一行的右边是 $\breve x_{\mathbf p}\tilde y_{\mathbf p}^2+\alpha'\max\{\tfrac12\lvert\tilde{\boldsymbol\delta}\rvert+\tfrac{\sqrt6}3h_5\lvert\boldsymbol\delta_\perp\rvert,\ (\tfrac43+\tfrac{\sqrt6}{3h_5})\lvert\boldsymbol\delta_\perp\rvert\}$；C 至 J2 各段取 $\bar\delta=c\,m_\perp\sin\vartheta$ 与第 6 节逐盒的 $\sigma_{\mathbf p}$（引理 5 的后三式）。

*证明。* $\boldsymbol\beta'=0$ 时左边为零。设 $\boldsymbol\beta'\ne0$。同引理 3 的证明，$\tilde y'\le\tilde y_{\mathbf p}+4\sqrt2\,\lvert m_{\mathbf p}\rvert\sin\vartheta_{\mathbf p}$；平方后乘 $\breve x'=\tfrac12\lvert\boldsymbol\beta'\rvert$，

$$
\breve x'\tilde y'^2\ \le\ \frac{\lvert\boldsymbol\beta'\rvert}2\,\tilde y_{\mathbf p}^2+4\sqrt2\,\tilde y_{\mathbf p}\lvert m_{\mathbf p}\rvert\,\lvert\boldsymbol\beta'\rvert\sin\vartheta_{\mathbf p}+16m_{\mathbf p}^2\,\lvert\boldsymbol\beta'\rvert\sin\vartheta_{\mathbf p}\,\sin\vartheta_{\mathbf p} .
$$

由引理 3 的证明，$\lvert\boldsymbol\beta'\rvert\sin\vartheta_{\mathbf p}=\lvert\boldsymbol\delta_\perp\rvert$；又 $\tfrac12\lvert\boldsymbol\beta'\rvert\le\breve x_{\mathbf p}+\tfrac12\bar\delta$，$\sin\vartheta_{\mathbf p}\le\sigma_{\mathbf p}$。中间项用 $4\sqrt2\,\tilde y_{\mathbf p}\lvert m_{\mathbf p}\rvert=\tfrac{\sqrt6}3\cdot2\,\tilde y_{\mathbf p}\cdot\sqrt{12}\,\lvert m_{\mathbf p}\rvert\le\tfrac{\sqrt6}3\bigl(h_5\tilde y_{\mathbf p}^2+12m_{\mathbf p}^2/h_5\bigr)$，末项用 $16m_{\mathbf p}^2=\tfrac43\cdot12m_{\mathbf p}^2$。于是右边不超过 $\bigl(\breve x_{\mathbf p}+\tfrac12\bar\delta\bigr)\tilde y_{\mathbf p}^2+\tfrac{\sqrt6}3h_5\lvert\boldsymbol\delta_\perp\rvert\,\tilde y_{\mathbf p}^2+\Gamma_{\mathbf p}\lvert\boldsymbol\delta_\perp\rvert\cdot12m_{\mathbf p}^2$。前两项之和是 $(\breve x_{\mathbf p}+\mu)\tilde y_{\mathbf p}^2$。由 $\tilde y_{\mathbf p}^2+12m_{\mathbf p}^2=\alpha'$：$\mu\,\tilde y_{\mathbf p}^2+\Gamma_{\mathbf p}\lvert\boldsymbol\delta_\perp\rvert\cdot12m_{\mathbf p}^2\le\alpha'\max\{\mu,\Gamma_{\mathbf p}\lvert\boldsymbol\delta_\perp\rvert\}$，得第一行；$12m_{\mathbf p}^2\le\alpha'$，得第二行；$\tfrac{\sqrt6}3h_5\lvert\boldsymbol\delta_\perp\rvert\,\tilde y_{\mathbf p}^2+\Gamma_{\mathbf p}\lvert\boldsymbol\delta_\perp\rvert\cdot12m_{\mathbf p}^2\le\alpha'\max\{\tfrac{\sqrt6}3h_5,\Gamma_{\mathbf p}\}\lvert\boldsymbol\delta_\perp\rvert$，得第三行。∎

**引理 4（$\tilde y_{\mathbf p}$ 的界；手工推导，只用 (G2)、事实 3 与 J.5.22 的引理 5 (ii)、(E5)）。** $\nu\,\tilde y_{\mathbf p}\le c\,y_Z+\varepsilon\sqrt{\mathcal G}+c\,\breve u_\perp$，其中 $y_Z=\lVert\mathrm{pr}'Z_{\boldsymbol\beta}\rVert$。

*证明。* 由 (G2) 与 $Z=Z_{\boldsymbol\beta}+V_\perp$（J.5.22 引理 5 (ii)），$\nu X'=cZ_{\boldsymbol\beta}+cV_\perp+\varepsilon\operatorname{diag}Z$。$\mathrm{pr}'$ 是正交投影，不增大范数；$\lVert\operatorname{diag}Z\rVert=\sqrt{\mathcal G}$，$\lVert V_\perp\rVert\le\breve u_\perp$（(E5)）。再用三角不等式。∎

**引理 5（$\boldsymbol\delta$ 与 $\boldsymbol\beta'$ 的界；手工推导，前三式的展开另用符号计算核对）。** 

$$
\lvert\boldsymbol\delta\rvert\ \le\ 2\breve x_{\mathbf p}\sin^2\vartheta+\frac{2c\,\breve x\,\tau}{\nu}+c\,m_\perp\sin\vartheta,\qquad \lvert\tilde{\boldsymbol\delta}\rvert\ \le\ \frac{2c\,\breve x\,\tau}{\nu}+c\,m_\perp\sin\vartheta,\qquad \lvert\boldsymbol\delta_\perp\rvert\ \le\ \frac{2c\,\breve x\,\tau}{\nu}\cdot\frac{\lvert\mathbf r\rvert}{p}+c\,m_\perp\sin\vartheta .
$$

$$
\lvert B'\mathbf u\rvert\ \le\ 2\breve x_{\mathbf p},\qquad \tfrac12\lvert\boldsymbol\beta'\rvert\ \le\ \breve x_{\mathbf p}\cos\vartheta+\tfrac12c\,m_\perp\sin\vartheta,\qquad \lvert\boldsymbol\beta'\rvert\ \ge\ 2\breve x_{\mathbf p}\Bigl(1-\frac{\tau\varpi}{p^2}\Bigr)\cos\vartheta-c\,m_\perp\sin\vartheta .
$$

*证明。* 由 (G2)，$D\mathbf u=\lambda_1(D)\mathbf u$，$B\mathbf u=\boldsymbol\beta$ 与 $(A+\Pi_1)\boldsymbol\beta=2\breve x\,\mathbf p$：

$$
B'\mathbf u=\frac{c\,(A+\lambda_1(D))\boldsymbol\beta}{\nu}=\frac{c\,(A+\Pi_1)\boldsymbol\beta}{\nu}-\frac{c\,\tau\,\boldsymbol\beta}{\nu}=2\breve x_{\mathbf p}\,\mathbf e'-\frac{c\,\tau\,\boldsymbol\beta}{\nu}.
$$

由 J.5.22 引理 6 (iii) 的证明，$B'\mathbf u_\perp=c\,(AB_\perp+B_\perp D_\perp)\mathbf u_\perp/\nu$，$\lvert B'\mathbf u_\perp\rvert\le c\,m_\perp$。所以

$$
\boldsymbol\delta=\cos\vartheta\,B'\mathbf u+\sin\vartheta\,B'\mathbf u_\perp-2\breve x_{\mathbf p}\mathbf e'=(\cos\vartheta-1)\,2\breve x_{\mathbf p}\,\mathbf e'-\cos\vartheta\,\frac{c\,\tau\,\boldsymbol\beta}{\nu}+\sin\vartheta\,B'\mathbf u_\perp .
$$

$0\le\cos\vartheta\le1$，所以 $1-\cos\vartheta\le\sin^2\vartheta$，并且第二项的长度不超过 $c\tau\lvert\boldsymbol\beta\rvert/\nu=2c\breve x\tau/\nu$。这给出第一式。$\tilde{\boldsymbol\delta}$ 就是去掉第一项的 $\boldsymbol\delta$，这给出第二式。第一项平行于 $\mathbf e'$；$\boldsymbol\beta=2\breve x\,\mathbf e$，而 $\mathbf e$ 垂直于 $\mathbf e'$ 的分量长 $\lvert\mathbf r\rvert/p$（$\mathbf e'=(\varpi\mathbf e+\mathbf r)/p$，$\mathbf r\perp\mathbf e$）。这给出第三式。第四式：$0\preceq A+\lambda_1(D)\Pi_1\preceq A+\Pi_1$，两者可交换，所以 $\lvert(A+\lambda_1(D)\Pi_1)\boldsymbol\beta\rvert\le\lvert(A+\Pi_1)\boldsymbol\beta\rvert=2\breve x\,p$，再乘 $c/\nu$。第五式：$\boldsymbol\beta'=\cos\vartheta\,B'\mathbf u+\sin\vartheta\,B'\mathbf u_\perp$，再用第四式与 $\lvert B'\mathbf u_\perp\rvert\le c\,m_\perp$。第六式：$\mathbf e'^{\!\top}\boldsymbol\beta=2\breve x\,\varpi/p$，$c\,\breve x/\nu=\breve x_{\mathbf p}/p$，由上面 $B'\mathbf u$ 的式子，$\mathbf e'^{\!\top}B'\mathbf u=2\breve x_{\mathbf p}(1-\tau\varpi/p^2)$；所以 $\lvert\boldsymbol\beta'\rvert\ge\mathbf e'^{\!\top}\boldsymbol\beta'\ge\cos\vartheta\cdot2\breve x_{\mathbf p}(1-\tau\varpi/p^2)-\sin\vartheta\,c\,m_\perp$。∎

由 (E4) 与 $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$，$m_\perp\le(\lambda_1(A)+\tau)\sqrt{\breve u_\perp}/\nu$。

**引理 6（下一拍主方向的偏角；手工推导，(iv) 的分解另用符号计算核对）。** 记 $\hat N=N/\nu$，$\hat N_\perp=\Pi_{\mathbf u}^\perp\hat N\,\Pi_{\mathbf u}^\perp$，$\hat n_j=\mathbf f_j^{\!\top}\hat N_\perp\mathbf f_j$。

- (i) $\sin^2\vartheta\le(\tau'_{\mathbf u}-\tfrac12\breve s')/\sqrt{1-2\breve s'}\le(\tau'_{\mathbf u}-\tfrac12\breve s')/(1-2\breve s')\le\tau'_{\mathbf u}/(1-2\breve s')$，分子 $\tau'_{\mathbf u}-\tfrac12\breve s'$ 非负。
- (ii) $\tau'_{\mathbf u}=c\,\omega+\varepsilon\,\mathcal T$。
- (iii) $\omega\le(\tau^2+\breve u_\perp)/\nu$，$\lvert\mathbf n\rvert\le2\breve x\sqrt{\breve u_\perp}$，$0\le\omega\le1$。
- (iv) 

$$
\mathcal T\ \le\ \breve s_{\mathrm d}+\omega+\frac2\nu\Bigl\lvert\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle\Bigr\rvert,\qquad \Bigl\lvert\sum_jn_jt_j\langle\mathbf f_j,\mathbf n\rangle\Bigr\rvert\ \le\ (1-\omega)\sqrt{1-\textstyle\sum_jt_j^4}\;\lvert\mathbf n\rvert+\frac{2\lvert\mathbf n\rvert^2}\nu+\omega\,\lvert\mathbf n\rvert ,
$$

$$
(1-\omega)\sqrt{1-\textstyle\sum_jt_j^4}\ \le\ \frac{\sqrt2\,\lvert\mathbf n\rvert}{\nu}+\sqrt{\breve s_{\mathrm d}+2\omega} .
$$

*证明。* (i) 最后一个不等号是 J.5.22 引理 6 (i)。照那里的证明，记 $\tau'=1-\lambda_1(D')$，有 $\sin^2\vartheta\,(\lambda_1(D')-\lambda_2(D'))\le\lambda_1(D')-\mathbf u^{\!\top}D'\mathbf u=\tau'_{\mathbf u}-\tau'$，并且 $\lambda_2(D')\le1-\lambda_1(D')=\tau'$，所以 $\sin^2\vartheta\le(\tau'_{\mathbf u}-\tau')/(1-2\tau')$。由 (E6)，$\tau'\le\breve s'$；又 $1-\breve s'=\lVert D'\rVert^2\ge(1-\tau')^2$，所以 $\breve s'\le2\tau'$；第 3 节对 $D$ 的论证用于 $D'$，给出 $\breve s'\ge2\tau'(1-\tau')$，即 $(1-2\tau')^2\ge1-2\breve s'$。于是 $0\le\tau'_{\mathbf u}-\tau'\le\tau'_{\mathbf u}-\tfrac12\breve s'$，并且由 $\tau'\le\breve s'$，$1-2\tau'\ge1-2\breve s'>0$，所以 $1-2\tau'\ge\sqrt{1-2\breve s'}\ge1-2\breve s'$，即得前两个不等号。三个不等号都只用 $1-2\breve s'>0$。(ii) 是 J.5.22 引理 6 (ii) 证明的第一句：由 (G2)，$\tau'_{\mathbf u}=\operatorname{Tr}(\Pi_{\mathbf u}^\perp D')=c\,\operatorname{Tr}(\Pi_{\mathbf u}^\perp N)/\nu+\varepsilon\operatorname{Tr}(\Pi_{\mathbf u}^\perp\operatorname{diag}N)/\nu$，后者等于 $\sum_jn_j(1-t_j^2)$。(iii) 由 $\operatorname{Tr}D_\perp^2\le\tau^2$（J.5.22 事实 4 (a)），$\lvert B_\perp^{\!\top}\boldsymbol\beta\rvert\le\lVert B_\perp\rVert\,\lvert\boldsymbol\beta\rvert$，以及 $\omega=\operatorname{Tr}\hat N_\perp\le\operatorname{Tr}\hat N=1$。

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

**引理 7（窗口内的约束；手工推导，只用事实 1、2、3，引理 1，(S1) 与 J.5.22 的事实 3、4）。** 设 $\mathsf S$ 满足 (M1) 至 (M4)，$\mathsf S'$ 满足 (M1)；$0\le L\le L_Q(c)$，$0\le L'\le L_Q(c)$，并且再下一拍 $L''\le L_Q(c)$（它的八格任取）；$\breve s<\tfrac12$ 且 $bQ>-L-b_s\breve s$；$c^2\mathsf z_{\max}\le1$。则

- (W1) $0\le L\le L_Q(c)$，$w\le w_{\max}$；
- (W2) $\breve x^2\le c^2w$，$\breve x\le\breve x_{\max}$；
- (W3) $w+3m\ge4\breve x^2/c$，特别地 $w+3m\ge0$；
- (W4) $Q_{\boldsymbol\beta}\le L_Q(c)\,\nu_{\boldsymbol\beta}+(L_Q(c)+3)\,\nu_o-2L-\tfrac14L^2\le L_Q(c)\,\nu_{\boldsymbol\beta}-2L-\tfrac14L^2$；
- (W5) $\breve s\le\breve s_{\max}$，$\breve s'\le\breve s'_{\max}$，$\alpha\le\alpha_{\max}$，$\alpha'\le\alpha_{\max}$；
- (W6) $\breve u_\perp\le c^2\mathsf z\,\tau\le c^2\mathsf z_{\max}\tau\le\tau\le\breve s$，并且 $\breve u_\perp\le c\,\mathsf z\,\tau\le c\,\mathsf z_{\max}\tau$；
- (W7) $\nu_o\in[-\breve s_{\max},0]$，$\nu_{\min}\le\nu\le\nu_{\boldsymbol\beta}\le\min(1+4c^2w,\ \nu_{\max})$；
- (W8) $\lambda_1(A)\le\Lambda_A$，$\lVert Z_{\boldsymbol\beta}\rVert\le\Lambda_Z$，$p\le\lambda_1(A)+1\le\Lambda_A+1$，$\breve x_{\mathbf p}\le\breve x_{\mathbf p,\max}$；更细地，$\lambda_1(A)\le\Lambda_A^+$，$\lVert Z_{\boldsymbol\beta}\rVert\le\Lambda_Z^+$，其中 $\Lambda_A^+=w+\tfrac{\sqrt3}2\sqrt\alpha\le\Lambda_A$，$\Lambda_Z^+=2w\sqrt\alpha+\tfrac{\sqrt3}2(\alpha+4\breve x^2)\le\Lambda_Z$；
- (W9) 记 $\breve s^+=\min\bigl(\breve s_{\max},\ \bigl(L_Q(c)(1+4\breve x^2)-(2-1/b)L\bigr)/\bigl(\mathsf z_{\max}-b_s/b-L_Q(c)\,c^2\mathsf z\bigr)\bigr)$（分母不为正时 $\breve s^+=\breve s_{\max}$），则 $\breve s\le\breve s^+$，$-\breve s^+\le\nu_o\le0$。对 $\breve s$ 的任一个上界 $\breve s^+$，取 (K1) $\tau_b=\breve s^+$，$\kappa_\tau=1$，或在 $\breve s^+<\tfrac12$ 时取 (K2) $\tau_b=\tfrac12\bigl(1-\sqrt{1-2\breve s^+}\bigr)$，$\kappa_\tau=1/\bigl(1+\sqrt{1-2\breve s^+}\bigr)$，并记 $\breve u_\perp^+=\min(c^2\mathsf z\,\tau_b,\ \breve s^++\nu_o)$；则 $\tau\le\tau_b=\kappa_\tau\breve s^+\le\breve s^+$，$\tau\le\kappa_\tau\breve s$，$\breve u_\perp\le\breve u_\perp^+$；
- (W10) 记 $\breve u'^+=c^2\bigl(4\breve x^2p^2+(\Lambda_A^++\tau_b)^2\,\breve u_\perp^+\bigr)/\nu^2$，$\Upsilon=L_Q(c)(1+\breve u'^+)+3\breve u'^+$，$\alpha'^+=\min(\alpha_{\max},\ \Upsilon)$，$\breve s'^+=\min(\breve s'_{\max},\ \Upsilon/\mathsf z_{\max})$；则 $\breve u'\le\breve u'^+$，$\alpha'+\mathsf z_{\max}\breve s'+2L'+\tfrac14L'^2\le\Upsilon$，$\alpha'\le\alpha'^+$，$\breve s'\le\breve s'^+$；
- (W11) 记 $12\hat\zeta=24wm+24m^2+12\breve x^2+4\lvert\mathbf r\rvert^2-\tilde y^2$，$z_{\rm abs}=\max\bigl(12\hat\zeta-\breve u_\perp^+,\ -12\hat\zeta-3\breve u_\perp^+,\ 0\bigr)$，$\alpha'_{\rm lo}=c^2z_{\rm abs}^2/(12\nu^2)$；$4-3c^2\mathsf z\kappa_\tau>0$ 时 $L'_{\rm lo}=\max\bigl(0,\ \bigl(2L+\tfrac14L^2+Q_{\boldsymbol\beta}+(4-3c^2\mathsf z\kappa_\tau)(-\nu_o)\bigr)/\nu\bigr)$，否则 $L'_{\rm lo}=0$；$L'_{\rm hi}=\min\bigl(L_Q(c),\ -4+2\sqrt{4+\Upsilon-\alpha'_{\rm lo}}\bigr)$。则 $\alpha'\ge\alpha'_{\rm lo}$，$L'_{\rm lo}\le L'\le L'_{\rm hi}$，$\alpha'\le\Upsilon-2L'_{\rm lo}-\tfrac14L'^2_{\rm lo}$，$\mathsf z_{\max}\breve s'\le\Upsilon-\alpha'_{\rm lo}-2L'_{\rm lo}-\tfrac14L'^2_{\rm lo}$；$4-3c^2\mathsf z\kappa_\tau>0$ 时还有 $(4-3c^2\mathsf z\kappa_\tau)\,\breve s\le\nu L'_{\rm hi}-2L-\tfrac14L^2-Q_{\boldsymbol\beta}$；
- (W12) 若还有 $\mathcal U(\mathsf S)>0$，则 $L+bQ_{\boldsymbol\beta}-kc^2\breve x\tilde y^2-b_s\nu_o>0$，并且 $(3b-b_s)\,\breve s<L+bQ_{\boldsymbol\beta}-3b\nu_o-kc^2\breve x\tilde y^2$，其中 $3b-b_s\ge2b>0$；
- (W13) $\breve u_\perp\le c^2\mathsf z-4\breve x^2$，所以 $\breve s\le c^2\mathsf z-4\breve x^2-\nu_o$。

*证明。* (W1) 是假设，$w=1+\tfrac14L$。(W2)：$4\breve x^2\le\breve u\le c^2\mathsf z=4c^2w\le c^2\mathsf z_{\max}$（(M1)）。(W3)：由 (M3) 与 $BB^{\!\top}=\boldsymbol\beta\boldsymbol\beta^{\!\top}+B_\perp B_\perp^{\!\top}\succeq\boldsymbol\beta\boldsymbol\beta^{\!\top}$，$w+3m=\mathbf e^{\!\top}A\mathbf e\ge\lvert\boldsymbol\beta\rvert^2/c=4\breve x^2/c$。(W6)：(M4) 与 (M2) 取 $\mathbf g=\mathbf u$，$1-\mathbf u^{\!\top}D\mathbf u=\tau$；再用 $\mathsf z\le\mathsf z_{\max}$、$c^2\mathsf z_{\max}\le1$ 与 $\tau\le\breve s$。

(W5)：由 (G1) 与 $L'\le L_Q(c)$，$Q+4\breve s=L'\nu-2L-\tfrac14L^2\le L_Q(c)(1+\breve u-\breve s)-2L$，即 $Q+(4+L_Q(c))\breve s\le L_Q(c)(1+\breve u)-2L$。由 $bQ>-L-b_s\breve s$，$Q>-(L+b_s\breve s)/b$，所以 $(\mathsf z_{\max}-b_s/b)\breve s<L_Q(c)(1+\breve u)-(2-1/b)L\le L_Q(c)(1+\breve u_{\max})$，这里用了 $L/b\le2L$。$\alpha=Q+3\breve u\le L_Q(c)(1+\breve u)-4\breve s-2L+3\breve u\le\alpha_{\max}$。对 $\mathsf S'$ 同样用 (G1)：$Q'+(4+L_Q(c))\breve s'\le L_Q(c)(1+\breve u')-2L'$，而 $L'\ge0$，$Q'\ge-3\breve u'$，$\breve u'\le\breve u_{\max}$（(M1) 与 $L'\le L_Q(c)$），所以 $\mathsf z_{\max}\breve s'\le\alpha_{\max}$，同样 $\alpha'\le\alpha_{\max}$；更细地，$\alpha'+\mathsf z_{\max}\breve s'\le L_Q(c)(1+\breve u')+3\breve u'$。

(W7)：$\nu_o=\breve u_\perp-\breve s\in[-\breve s,0]$（(W6)）；$\nu_{\boldsymbol\beta}=1+4\breve x^2\le1+4c^2w$，$4\breve x^2\le\breve u_{\max}$。(W4)：由 (G1)，$Q\le L_Q(c)\nu-2L-\tfrac14L^2-4\breve s$；代入 $Q=Q_{\boldsymbol\beta}-3\breve u_\perp$、$\nu=\nu_{\boldsymbol\beta}+\nu_o$ 与 $\breve u_\perp=\nu_o+\breve s$，得 $Q_{\boldsymbol\beta}\le L_Q(c)\nu_{\boldsymbol\beta}+(L_Q(c)+3)\nu_o-2L-\tfrac14L^2-\breve s$，再用 $\breve s\ge0$ 与 $\nu_o\le0$。(W8)：由 (E1)，$\lambda_1(A)\le w+\lVert X\rVert_{\mathrm{op}}\le w+\tfrac{\sqrt3}2\sqrt\alpha=\Lambda_A^+\le\Lambda_A$；由 (E4)(E5)，$\lVert Z_{\boldsymbol\beta}\rVert\le2w\sqrt\alpha+\tfrac{\sqrt3}2\alpha+\tfrac{\sqrt3}2\lvert\boldsymbol\beta\rvert^2=\Lambda_Z^+\le\Lambda_Z$（$\lvert\boldsymbol\beta\rvert^2=4\breve x^2\le\breve u_{\max}$）；$p=\lvert(A+\Pi_1)\mathbf e\rvert\le\lambda_1(A)+1$（$A\succeq0$）；最后 $\nu\ge\nu_{\min}$。

(W9)：同 (W5) 的推导，但保留 $\breve u=4\breve x^2+\breve u_\perp\le4\breve x^2+c^2\mathsf z\,\breve s$（(W6)），得 $(\mathsf z_{\max}-b_s/b-L_Q(c)\,c^2\mathsf z)\,\breve s<L_Q(c)(1+4\breve x^2)-(2-1/b)L$；分母为正时两边除以它。$\nu_o\ge-\breve s\ge-\breve s^+$，$\nu_o\le0$ 见 (W7)。(K1) 就是 $\tau\le\breve s$。(K2)：由第 3 节，$2\tau(1-\tau)\le\breve s\le\breve s^+$；$\tau\le\breve s<\tfrac12$，而 $\chi\mapsto2\chi(1-\chi)$ 在 $[0,\tfrac12]$ 上递增，在 $\tau_b$ 处的值是 $\breve s^+$，所以 $\tau\le\tau_b$；于是 $\breve s\ge2\tau(1-\tau_b)=\tau\bigl(1+\sqrt{1-2\breve s^+}\bigr)$，即 $\tau\le\kappa_\tau\breve s$；$\tau_b=\kappa_\tau\breve s^+$ 由 $\breve s^+=\tfrac12\bigl(1-\sqrt{1-2\breve s^+}\bigr)\bigl(1+\sqrt{1-2\breve s^+}\bigr)$ 得到。$\breve u_\perp=\nu_o+\breve s\le\nu_o+\breve s^+$，$\breve u_\perp\le c^2\mathsf z\,\tau\le c^2\mathsf z\,\tau_b$。(W10)：由 (G2)，$\nu B'=c\,(AB+BD)$；$(AB+BD)\mathbf u=(A+\lambda_1(D)\Pi_1)\boldsymbol\beta$，$(AB+BD)\Pi_{\mathbf u}^\perp=AB_\perp+B_\perp D_\perp$，所以 $\nu^2\breve u'=c^2\bigl(\lvert(A+\lambda_1(D)\Pi_1)\boldsymbol\beta\rvert^2+\lVert AB_\perp+B_\perp D_\perp\rVert^2\bigr)$。$0\preceq A+\lambda_1(D)\Pi_1\preceq A+\Pi_1$，两者可交换，所以第一项不超过 $\lvert(A+\Pi_1)\boldsymbol\beta\rvert^2=4\breve x^2p^2$；由 (E4) 与 $\lVert D_\perp\rVert_{\mathrm{op}}\le\tau$，第二项不超过 $(\lambda_1(A)+\tau)^2\breve u_\perp$，再用 (W8)(W9) 与 $\tau\le\tau_b$。再下一拍的 (G1) 是 $\nu'L''=2L'+\tfrac14L'^2+Q'+4\breve s'$；由 $L''\le L_Q(c)$、$\nu'=1+\breve u'-\breve s'>0$ 与 $Q'=\alpha'-3\breve u'$，$\alpha'+\mathsf z_{\max}\breve s'+2L'+\tfrac14L'^2\le L_Q(c)(1+\breve u')+3\breve u'\le\Upsilon$；再用 $L'\ge0$、$\breve s'\ge0$ 与 (W5)。(W11)：由 J.5.23 引理 1（事实 3），$Z_{\boldsymbol\beta}=Z_1+(2w-2m)R_\perp+Z_2$，$\langle Z_1,T_{\mathbf e}\rangle=12\hat\zeta$，$R_\perp$ 与 $Z_2$ 都与 $T_{\mathbf e}$ 正交，所以 $\langle Z_{\boldsymbol\beta},T_{\mathbf e}\rangle=12\hat\zeta$；由 $\hat\zeta=\zeta+\tfrac13d$ 与 $\tilde y^2=2\lvert\mathbf r\rvert^2+\lVert R_\perp\rVert^2$，$12\hat\zeta$ 等于 (W11) 里的式子。$\langle V_\perp,T_{\mathbf e}\rangle=4\lvert B_\perp^{\!\top}\mathbf e\rvert^2-\breve u_\perp\in[-\breve u_\perp,3\breve u_\perp]$，$Z=Z_{\boldsymbol\beta}+V_\perp$，所以 $\lvert\langle Z,T_{\mathbf e}\rangle\rvert\ge z_{\rm abs}$，$\lVert Z\rVert\ge z_{\rm abs}/\sqrt{12}$（$\lVert T_{\mathbf e}\rVert^2=12$）。由 (G2)，$\lVert\nu X'\rVert^2=c^2\lVert Z\rVert^2+(2c\varepsilon+\varepsilon^2)\lVert\operatorname{diag}Z\rVert^2\ge c^2\lVert Z\rVert^2$，这给出 $\alpha'\ge\alpha'_{\rm lo}$。由 (G1)、$Q=Q_{\boldsymbol\beta}-3\breve u_\perp$、$\breve u_\perp\le c^2\mathsf z\,\tau\le c^2\mathsf z\kappa_\tau\breve s$ 与 $\breve s\ge-\nu_o$，$\nu L'\ge2L+\tfrac14L^2+Q_{\boldsymbol\beta}+(4-3c^2\mathsf z\kappa_\tau)\breve s$，这给出 $L'\ge L'_{\rm lo}$。把 $\alpha'\ge\alpha'_{\rm lo}$、$L'\ge L'_{\rm lo}$ 与 $\breve s'\ge0$ 代入 (W10) 的第二条，得 $\alpha'$ 与 $\mathsf z_{\max}\breve s'$ 的两条界，并由 $2L'+\tfrac14L'^2\le\Upsilon-\alpha'_{\rm lo}$ 解出 $L'\le L'_{\rm hi}$；再代回上面 $\nu L'$ 的下界，得 $\breve s$ 的上界。(W12)：由 $Q=Q_{\boldsymbol\beta}-3\breve u_\perp$ 与 $\breve u_\perp=\nu_o+\breve s$，$\mathcal U=L+bQ_{\boldsymbol\beta}-3b\nu_o-(3b-b_s)\breve s-kc^2\breve x\tilde y^2$，而 (S1) 的 $b_s\le b$ 给出 $3b-b_s\ge2b>0$。由 $\mathcal U>0$ 移项即得第二条。按定义 $\breve u_\perp=\lVert B_\perp\rVert^2\ge0$，即 $\breve s\ge-\nu_o$，于是 $-(3b-b_s)\breve s\le(3b-b_s)\nu_o$，$0<\mathcal U\le L+bQ_{\boldsymbol\beta}-b_s\nu_o-kc^2\breve x\tilde y^2$。(W13)：由 (M1)，$\breve u\le c^2\mathsf z$，而 $\breve u=4\breve x^2+\breve u_\perp$；再用 $\breve s=\breve u_\perp-\nu_o$。∎

由 (W4) 与 $Q_{\boldsymbol\beta}=12(m^2-\breve x^2)+\tilde y^2$，$12m^2\le L_Q(c)\nu_{\boldsymbol\beta}+12\breve x^2$，$\tilde y^2\le L_Q(c)\nu_{\boldsymbol\beta}+12\breve x^2$。第 7 节的初始盒由这几条与 (W1)(W2)(W7) 给出。(W13)，以及有 $\mathcal U>0$ 时 (W12) 的第二条，也给出 $\breve s$ 的上界，可以与 (W9) 的 $\breve s^+$ 取较小者；(W13) 的 $c^2\mathsf z-4\breve x^2$ 也可以与 $\breve u_\perp^+$ 取较小者。(W11) 的 $\breve s$ 上界可以代替 (W9) 的 $\breve s^+$（取两者的较小者），再从 (K1)(K2) 起重算 (W9) 至 (W11)，重算可以做任意多次；每一步只把一个成立的上界换成一个更小的成立的上界。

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

**逐盒的系数（第二组常数）。** 第二组常数不把系数放大到窗口里的最大值：$\nu$、$\mathsf z=4w$、$\breve x$、$p$、$\varpi$、$\lvert\mathbf r\rvert$、$\alpha=12m^2+\tilde y^2$ 用这一点自己的值，$\tau$ 换成 $\tau_b$（$\tau\le\tau_b$，$\tau\le\kappa_\tau\breve s$），$\lambda_1(A)$、$\lVert Z_{\boldsymbol\beta}\rVert$ 换成 $\Lambda_A^+$、$\Lambda_Z^+$，$\breve u_\perp$、$\alpha'$、$\breve s'$ 换成 $\breve u_\perp^+$、$\alpha'^+$、$\breve s'^+$（(W8) 至 (W13)），$c\,\mathsf z$ 换成 $c^2\mathsf z$（(M4)）。有几处可以有不同的取法，第 7 节的选项表写明每一段用哪一种。记

$$
\bar\omega^+=\frac{\tau_b+c^2\mathsf z}{\nu},\qquad \bar{\mathrm n}_2^+=4\breve x^2\,c^2\mathsf z,\qquad \bar{\mathrm n}_1^+=2\breve x\sqrt{\breve u_\perp^+},
$$

$$
\mathrm U_s^+=\frac{\varepsilon\,\bigl(1+\frac1{\nu h_3}\bigr)}{1-c^2},\qquad \mathrm U_\tau^+=c\,\bar\omega^++\varepsilon\Bigl[\bar\omega^+\Bigl(1+\frac2{\nu h_3}+\frac{2\bar{\mathrm n}_1^+}{\nu}\Bigr)+\bar{\mathrm n}_2^+\Bigl(\frac{4+2\sqrt2}{\nu^2}+\frac{h_3}{\nu}\Bigr)\Bigr],
$$

$\mathrm T_s^+=(\mathrm U_s^+-\tfrac12)/\sqrt{1-2\breve s'^+}$，$\mathrm T_\tau^+=\mathrm U_\tau^+/\sqrt{1-2\breve s'^+}$（A、B 两段把分母换成不大于它的 $1-2\breve s'^+$），

$$
\mathrm M_s^+=\frac{c\,(\Lambda_A^++\tau_b)\,h_4\mathrm T_s^+}{2\nu},\qquad \mathrm M_\tau^+=\frac{c\,(\Lambda_A^++\tau_b)\bigl(c^2\mathsf z/h_4+h_4\mathrm T_\tau^+\bigr)}{2\nu},\qquad \mathrm P_\tau=\frac{2c\,\breve x}{\nu}\cdot\frac{\lvert\mathbf r\rvert}{p}+\mathrm M_\tau^+,
$$

$$
\mathrm M_\delta=\mathrm M_s^+\breve s'^++\mathrm M_\tau^+\tau_b,\qquad \mathrm P_\delta=\mathrm M_s^+\breve s'^++\mathrm P_\tau\tau_b,\qquad \sigma_\vartheta=\min\bigl(1,\ \mathrm T_s^+\breve s'^++\mathrm T_\tau^+\tau_b\bigr),\qquad \lvert\boldsymbol\beta'\rvert_{\rm lo}=2\breve x_{\mathbf p}\Bigl(1-\frac{\tau_b\varpi}{p^2}\Bigr)\sqrt{1-\sigma_\vartheta}-\mathrm M_\delta .
$$

$1-\tau_b\varpi/p^2>0$ 且 $\lvert\boldsymbol\beta'\rvert_{\rm lo}>0$ 时取 $\sigma_{\mathbf p}=\min(1,\ \mathrm P_\delta/\lvert\boldsymbol\beta'\rvert_{\rm lo})$，否则取 $\sigma_{\mathbf p}=1$；A、B 两段一律取 $\sigma_{\mathbf p}=1$。$\Gamma_{\mathbf p}=\tfrac{\sqrt6}{3h_5}+\tfrac43\sigma_{\mathbf p}$。引理 3′ 的 $\bar\delta$ 取 $\lvert\tilde{\boldsymbol\delta}\rvert$（A、B 两段）或 $c\,m_\perp\sin\vartheta$（C 至 J2 各段），相应地记 $\mathrm K_\tau=\tfrac{2c\breve x}\nu+\mathrm M_\tau^+$ 或 $\mathrm K_\tau=\mathrm M_\tau^+$。储能项有三种取法：取法 I 用引理 3′ 的第一行，分两支 $i=1,2$；取法 II 用第二行，取法 III 用第三行，各一支，记作 $i=3$、$i=4$，只与 $\bar\delta=c\,m_\perp\sin\vartheta$ 一起用。各支的系数是

$$
\begin{aligned}
\mathrm W^{(1)+}_s={}&kc^2\nu\,\alpha'^+\Bigl(\frac12+\frac{\sqrt6}3h_5\Bigr)\mathrm M_s^+,\qquad \mathrm W^{(1)+}_\tau=kc^2\nu\,\alpha'^+\Bigl(\frac12\mathrm K_\tau+\frac{\sqrt6}3h_5\mathrm P_\tau\Bigr),\\
\mathrm W^{(2)+}_s={}&kc^2\nu\,\alpha'^+\Gamma_{\mathbf p}\mathrm M_s^+,\qquad \mathrm W^{(2)+}_\tau=kc^2\nu\,\alpha'^+\Gamma_{\mathbf p}\mathrm P_\tau,\\
\mathrm W^{(3)+}_s={}&kc^2\nu\,\alpha'^+\Gamma_{\mathbf p}\mathrm M_s^++\mathrm{Cre}'_{\max}\Bigl(\frac12+\frac{\sqrt6}3h_5\Bigr)\mathrm M_s^+,\\
\mathrm W^{(3)+}_\tau={}&kc^2\nu\,\alpha'^+\Gamma_{\mathbf p}\mathrm P_\tau+\mathrm{Cre}'_{\max}\Bigl(\frac12\mathrm M_\tau^++\frac{\sqrt6}3h_5\mathrm P_\tau\Bigr)+\mathrm W_\mu^+,\\
\mathrm W^{(4)+}_s={}&kc^2\nu\,\alpha'^+\max\Bigl(\frac{\sqrt6}3h_5,\ \Gamma_{\mathbf p}\Bigr)\mathrm M_s^++\frac12\mathrm{Cre}'_{\max}\mathrm M_s^+,\\
\mathrm W^{(4)+}_\tau={}&kc^2\nu\,\alpha'^+\max\Bigl(\frac{\sqrt6}3h_5,\ \Gamma_{\mathbf p}\Bigr)\mathrm P_\tau+\frac12\mathrm{Cre}'_{\max}\mathrm M_\tau^++\mathrm W_\mu^+,
\end{aligned}
$$

其中 $\hat a_Y=h_{12}kc^2\nu$，于是 $a_Y=\hat a_Y\breve x_{\mathbf p}$。对 $0\le\chi<a_{\mathcal G}/(\hat a_Y\varepsilon^2)$ 记 $\mathrm{Cre}(\chi)=\hat a_Y\chi\,a_{\mathcal G}c^2y_+^2/\bigl((a_{\mathcal G}-\hat a_Y\chi\varepsilon^2)\nu^2\bigr)$，它递增且凸，$\mathrm{Cre}(\breve x_{\mathbf p})=\mathrm{Cre}$，导数是 $\mathrm{Cre}'(\chi)=\hat a_Ya_{\mathcal G}^2c^2y_+^2/\bigl((a_{\mathcal G}-\hat a_Y\chi\varepsilon^2)^2\nu^2\bigr)$。取法 II 记 $\mu_{\max}=\tfrac12\mathrm M_\delta+\tfrac{\sqrt6}3h_5\mathrm P_\delta$，取法 III 记 $\mu_{\max}=\tfrac12\mathrm M_\delta$；这两种取法要求 $a_{\mathcal G}-\hat a_Y\varepsilon^2(\breve x_{\mathbf p}+\mu_{\max})>0$，并记 $\mathrm{Cre}'_{\max}=\mathrm{Cre}'(\breve x_{\mathbf p}+\mu_{\max})$。另记

$$
\mathrm W_V^+=k\Bigl(1+\frac1{h_2}\Bigr)c^5\,\breve x\,p\,\frac{\breve u_\perp^+\cdot c^2\mathsf z}{\nu^2},\qquad \mathrm W_\mu^+=k\Bigl(1+\frac1{h_2}\Bigr)c^4\mu_{\max}\,\frac{\breve u_\perp^+\cdot c^2\mathsf z}{\nu},\qquad \mathrm G_\tau=\frac{12bc^2\breve x^2\bigl(2(w+3m)+2-\tau_b\bigr)}{\nu} .
$$

记 $C_\perp^+=3(1-g\nu b)+bc^2\bigl(2\Lambda_Z^++3(\Lambda_A^++\tau_b)^2\bigr)/\nu$，$F_\perp^-=3F_Q-2\Lambda_Z^+-3(\Lambda_A^++\tau_b)^2$；由 (W8)(W9) 与 $\tau\le\tau_b$，它们是 $C_\perp$ 的上界与 $F_\perp$ 的下界。对每一支 $i$（下标 $+$、$-$ 对应下面 $E_{\boldsymbol\beta}$ 的第一、第二种写法）：

$$
\mathrm{CS}^{(i)}_+=4-b_sg\nu-\kappa_\tau\max\bigl(\max(C_\perp^+,0)\,c^2\mathsf z-\mathrm G_\tau+\mathrm W^{(i)+}_\tau+\mathrm W_V^+,\ 0\bigr),\qquad \mathrm{CN}^{(i)}=b_s\nu-\mathrm W^{(i)+}_s,
$$

$$
\mathrm{CS}^{(i)}_-=4-b_sg\nu-\frac{b_s\max(C_Q,0)}{b}-\kappa_\tau\max\Bigl(\frac{bc^2\max(-F_\perp^-,0)\,c^2\mathsf z}{\nu}-\mathrm G_\tau+\mathrm W^{(i)+}_\tau+\mathrm W_V^+,\ 0\Bigr).
$$

这些量都是第 7 节七个盒子变量的函数。$\mathrm U_s^+\ge\varepsilon/(1-c^2)=1/(1+c)\ge\tfrac8{11}>\tfrac12$（$c\le\tfrac38$），所以 $1-2\breve s'^+>0$ 时 $\mathrm T_s^+$、$\mathrm M_s^+$、$\mathrm W^{(i)+}_s$ 都不小于零。记 $\mathrm{CS}_{\min}$、$\mathrm{CN}_{\min}$ 为所用取法的各支上 $\mathrm{CS}^{(i)}_\pm$（按所用写法取 $+$ 或 $-$）与 $\mathrm{CN}^{(i)}$ 的最小值。

**$E_{\boldsymbol\beta}$ 的两种写法。** 对应“$Q$ 部分的两种写法”，定义

$$
E_{\boldsymbol\beta}=L\bigl(2-g\nu+\tfrac14L\bigr)+C_Q\,Q_{\boldsymbol\beta}+\frac{bc^2P_m}{\nu}+\mathcal R ,
$$

$$
E_{\boldsymbol\beta}=L\,\mathrm{BL}_-+\frac{bc^2P_m}{\nu}+\mathcal R+\frac{C_Q}{b}\,kc^2\,\breve x\,\tilde y^2 .
$$

前式是第一种写法，后式是第二种写法；它们就是 J.5.23 第 5 节的 $E_-$（在第 6 节两种情形下的用法）对 $\mathsf S_{\boldsymbol\beta}$ 的写法，$\nu$ 与 $a_Y$ 按本页取。记 $\hat P=3bc^2\breve x^2(3w+1+6m)/\nu$。由 J.5.23 引理 2 的 $P_m=12(w-1)\breve x^2(3w+1+6m)$ 与 $L=4(w-1)$，$bc^2P_m/\nu=L\hat P$；由 (W3)，$3w+1+6m=(w+1)+2(w+3m)\ge w+1$，所以 $\hat P\ge3bc^2\breve x^2(w+1)/\nu\ge0$。记 $m_L=2-g\nu+\tfrac14L+\hat P$（第一种写法）或 $m_L=\mathrm{BL}_-+\hat P$（第二种写法），于是前式是 $L\,m_L+C_QQ_{\boldsymbol\beta}+\mathcal R$，后式是 $L\,m_L+\mathcal R+\tfrac{C_Q}bkc^2\breve x\tilde y^2$。

**引理 8（一拍的下界，第一组常数；手工推导，只用 (D)、事实 3、引理 2 至 7 与 J.5.23 引理 4 的第 2、3 步）。** 设引理 7 的假设成立，$\mathcal U(\mathsf S)>0$，$w-m\ge0$，$\mathrm{den}>0$，$\breve s'_{\max}<\tfrac12$，$\breve x_{\max}\le1$；$Q_{\boldsymbol\beta}<0$ 时另设 $C_Q\ge0$。则存在 $i\in\{1,2\}$，使得 $Q_{\boldsymbol\beta}\ge0$ 时 $E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_+\breve s+\mathrm{BN}^{(i)}\breve s'$（第一种写法），$Q_{\boldsymbol\beta}<0$ 时 $E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_-\breve s+\mathrm{BN}^{(i)}\breve s'$（第二种写法）。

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

**引理 8′（一拍的下界，第二组常数；手工推导，只用 (D)、事实 3、引理 2 至 7、引理 3′ 与 J.5.23 引理 4 的第 2、3 步）。** 设引理 7 的假设成立，$\mathcal U(\mathsf S)>0$，$w-m\ge0$，$\mathrm{den}>0$（这里 $h_{12}=1+h_2$），$1-2\breve s'^+>0$；用取法 II、III 时另设 $a_{\mathcal G}-\hat a_Y\varepsilon^2(\breve x_{\mathbf p}+\mu_{\max})>0$。则对所用的取法，存在一支 $i$（取法 I 是 $i\in\{1,2\}$，取法 II、III 依次是 $i=3$、$i=4$），使得第一种写法下 $E\ge E_{\boldsymbol\beta}+\mathrm{CS}^{(i)}_+\breve s+\mathrm{CN}^{(i)}\breve s'$；若还有 $C_Q\ge0$，第二种写法下也有 $E\ge E_{\boldsymbol\beta}+\mathrm{CS}^{(i)}_-\breve s+\mathrm{CN}^{(i)}\breve s'$。两条都不要求 $Q_{\boldsymbol\beta}$ 的符号。

*证明。* 由 (W3) 与 $L\ge0$，第 4、5 节的前提成立；$\breve s\le\breve s^+$，$\breve s'\le\breve s'^+<\tfrac12$，$\tau\le\tau_b$，$\tau\le\kappa_\tau\breve s$（(W9) 至 (W13)）。照引理 8 的五步，改动如下。

1. *储能项。* 由引理 3′（$\bar\delta$ 与 $\sigma_{\mathbf p}$ 见第 4 步）、引理 4 与 $(\chi_1+\chi_2)^2\le(1+h_2)\chi_1^2+(1+\tfrac1{h_2})\chi_2^2$，取法 I 下

$$
kc^2\nu\,\breve x'\tilde y'^2\ \le\ \frac{a_Y\bigl(c\,y_Z+\varepsilon\sqrt{\mathcal G}\bigr)^2}{\nu^2}+\frac{k(1+\frac1{h_2})\,c^5\,\breve x\,p\,\breve u_\perp^2}{\nu^2}+kc^2\nu\,\alpha'\max\bigl\{\mu,\ \Gamma_{\mathbf p}\lvert\boldsymbol\delta_\perp\rvert\bigr\},
$$

   因为 $kc^2\nu\,\breve x_{\mathbf p}=kc^3\breve x\,p$。第二项：由 (W6)(W9)，$\breve u_\perp^2\le\breve u_\perp^+\cdot c^2\mathsf z\,\tau$，它不超过 $\mathrm W_V^+\tau$。取法 II、III 用引理 3′ 的另两个界：记 $\chi=\breve x_{\mathbf p}+\mu$（取法 II）或 $\chi=\breve x_{\mathbf p}+\tfrac12\bar\delta$（取法 III），第一项的 $a_Y$ 换成 $\hat a_Y\chi$，第二项多出 $k(1+\tfrac1{h_2})c^4(\chi-\breve x_{\mathbf p})\breve u_\perp^2/\nu\le\mathrm W_\mu^+\tau$（第 4 步给出 $\chi-\breve x_{\mathbf p}\le\mu_{\max}$），最后一项换成 $kc^2\nu\,\alpha'\Gamma_{\mathbf p}\lvert\boldsymbol\delta_\perp\rvert$ 或 $kc^2\nu\,\alpha'\max\{\tfrac{\sqrt6}3h_5,\Gamma_{\mathbf p}\}\lvert\boldsymbol\delta_\perp\rvert$。

2. *对 $\sqrt{\mathcal G}$ 取最小。* 同引理 8 第 2 步。取法 II、III 下 $\mathrm{den}$ 换成 $a_{\mathcal G}-\hat a_Y\chi\varepsilon^2\ge a_{\mathcal G}-\hat a_Y\varepsilon^2(\breve x_{\mathbf p}+\mu_{\max})>0$，得到 $-\mathrm{Cre}(\chi)$；$\mathrm{Cre}(\cdot)$ 递增且凸，$\breve x_{\mathbf p}\le\chi\le\breve x_{\mathbf p}+\mu_{\max}$，所以 $-\mathrm{Cre}(\chi)\ge-\mathrm{Cre}-(\chi-\breve x_{\mathbf p})\,\mathrm{Cre}'_{\max}$。
3. *偏角。* 用引理 6 (iv) 的第三式本身：交叉项照引理 8 第 3 步处理，其余两项合起来是 $\tfrac2\nu(\tfrac{\sqrt2}\nu+\tfrac2\nu)\lvert\mathbf n\rvert^2=\tfrac{4+2\sqrt2}{\nu^2}\lvert\mathbf n\rvert^2$。由引理 6 (iii)、(W6)(W9) 与 $\tau\le\tau_b$，$\omega\le(\tau^2+\breve u_\perp)/\nu\le\bar\omega^+\tau$，$\lvert\mathbf n\rvert^2\le4\breve x^2\breve u_\perp\le\bar{\mathrm n}_2^+\tau$，$\lvert\mathbf n\rvert\le\bar{\mathrm n}_1^+$。代入引理 6 (ii)，$\tau'_{\mathbf u}\le\mathrm U_s^+\breve s'+\mathrm U_\tau^+\tau$；再用引理 6 (i) 的第一个不等号（分子非负，$\sqrt{1-2\breve s'}\ge\sqrt{1-2\breve s'^+}>0$；A、B 两段用第二个不等号，$1-2\breve s'\ge1-2\breve s'^+$），$\sin^2\vartheta\le\mathrm T_s^+\breve s'+\mathrm T_\tau^+\tau$。
4. *$\boldsymbol\delta$。* 由算术—几何平均（对每个 $h_4>0$ 都成立，所以 $h_4$ 可以逐盒取，见第 7 节），$c\,m_\perp\sin\vartheta\le\tfrac{c(\Lambda_A^++\tau_b)}{2\nu}\bigl(\breve u_\perp/h_4+h_4\sin^2\vartheta\bigr)\le\mathrm M_s^+\breve s'+\mathrm M_\tau^+\tau$。代入引理 5，$\lvert\boldsymbol\delta_\perp\rvert\le\mathrm M_s^+\breve s'+\mathrm P_\tau\tau$，并且 $\bar\delta\le\mathrm M_s^+\breve s'+\mathrm K_\tau\tau$：$\bar\delta=\lvert\tilde{\boldsymbol\delta}\rvert$ 时用引理 5 第二式，$\bar\delta=c\,m_\perp\sin\vartheta$ 时由引理 5 第五式 $\tfrac12\lvert\boldsymbol\beta'\rvert\le\breve x_{\mathbf p}+\tfrac12\bar\delta$。由 $\breve s'\le\breve s'^+$ 与 $\tau\le\tau_b$，$c\,m_\perp\sin\vartheta\le\mathrm M_\delta$，$\lvert\boldsymbol\delta_\perp\rvert\le\mathrm P_\delta$，$\sin^2\vartheta\le\sigma_\vartheta$，所以 $\chi-\breve x_{\mathbf p}\le\mu_{\max}$；$\boldsymbol\beta'\ne0$ 且 $1-\tau_b\varpi/p^2>0$ 时，由引理 5 第六式与 $\tau\le\tau_b$，$\lvert\boldsymbol\beta'\rvert\ge\lvert\boldsymbol\beta'\rvert_{\rm lo}$，于是 $\lvert\boldsymbol\beta'\rvert_{\rm lo}>0$ 时 $\sin\vartheta_{\mathbf p}=\lvert\boldsymbol\delta_\perp\rvert/\lvert\boldsymbol\beta'\rvert\le\mathrm P_\delta/\lvert\boldsymbol\beta'\rvert_{\rm lo}$，上面逐盒的 $\sigma_{\mathbf p}$ 满足引理 3′ 的要求。取法 I 取 $i$ 使 $\max\{\cdots\}$ 由第 $i$ 项取到；再用 $\alpha'\le\alpha'^+$（$\mathrm M_s^+,\mathrm M_\tau^+\ge0$）与第 2 步：第 1、2 步里与 $\breve s'$、$\tau$ 成正比的项合起来不超过 $\mathrm W^{(i)+}_s\breve s'+\mathrm W^{(i)+}_\tau\tau$。
5. *合起来。* 同引理 8 第 5 步，但保留 $\tau$ 那一项：由 $\tau\le\tau_b$，它不小于 $\mathrm G_\tau\tau$；$4-b_sg\nu$ 与 $b_s\nu$ 不再放大。$\breve s'$ 的系数是 $\mathrm{CN}^{(i)}$。第一种写法：$-C_\perp\breve u_\perp\ge-\max(C_\perp^+,0)\,c^2\mathsf z\,\tau$。第二种写法：$\tfrac{bc^2F_\perp}\nu\breve u_\perp\ge-\tfrac{bc^2\max(-F_\perp^-,0)\,c^2\mathsf z}{\nu}\tau$；由 $\mathcal U>0$ 与 $C_Q\ge0$，$C_QQ\ge\tfrac{C_Q}b\bigl(kc^2\breve x\tilde y^2-L-b_s\breve s\bigr)$，$L$ 的系数成为 $2-g\nu+\tfrac14L-C_Q/b=\mathrm{BL}_-$，$-\tfrac{b_sC_Q}b\breve s\ge-\tfrac{b_s\max(C_Q,0)}b\breve s$；这一步不用 $Q_{\boldsymbol\beta}$ 的符号。于是 $\tau$ 的总系数不小于 $-\max(\cdots,0)$，其中 $\cdots$ 是 $\mathrm{CS}^{(i)}_\pm$ 里的那个式子；由 $0\le\tau\le\kappa_\tau\breve s$，这些项不小于 $-\kappa_\tau\max(\cdots,0)\,\breve s$，与 $(4-b_sg\nu)\breve s$ 合起来就是 $\mathrm{CS}^{(i)}_\pm\breve s$。∎

**分情形。** 同 J.5.23 第 6 节，设 $\breve x>0$，$\tilde y>0$：区域 1 是 $\lvert m\rvert\le\breve x$、$\tilde y\le\ell\breve x$，它包含 $Q_{\boldsymbol\beta}<0$ 的全部点；区域 2 是 $\tilde y\ge\ell\breve x$，记 $\xi=\breve x/\tilde y\le1/\ell$；区域 3 是 $\lvert m\rvert>\breve x$、$\tilde y<\ell\breve x$。区域 2、3 里 $Q_{\boldsymbol\beta}\ge0$，只用第一种写法；区域 1 里两种写法都可以用。$\varphi$ 照 J.5.23 按写法取：第一种写法 $\varphi=\min\bigl(kc^2/b,\ Q_{\boldsymbol\beta}/(\breve x\tilde y^2)\bigr)$，第二种写法 $\varphi=kc^2/b$。记

- 区域 1：$\mathcal N=c^2\breve x\tilde y^2$，$\mathcal B=\bigl(\mathcal R/(\breve x\tilde y^2)+C_Q\varphi\bigr)/c^2$；
- 区域 2：$\mathcal N=\tilde y^2$，$\mathcal B=C_Q(1-12\xi^2+12m^2/\tilde y^2)+\mathcal R/\tilde y^2$；
- 区域 3：$\mathcal N=\tilde y^2$，$\mathcal B=C_Q+\mathcal R/\tilde y^2$。

$C_Q\ge0$ 时三个区域都有 $E_{\boldsymbol\beta}\ge L\,m_L+\mathcal N\mathcal B$：第一种写法下，区域 1 里 $C_QQ_{\boldsymbol\beta}\ge C_Q\breve x\tilde y^2\varphi$（$\varphi\le Q_{\boldsymbol\beta}/(\breve x\tilde y^2)$，对 $Q_{\boldsymbol\beta}$ 的两种符号都成立），区域 2 里 $Q_{\boldsymbol\beta}=\tilde y^2(1-12\xi^2+12m^2/\tilde y^2)$，区域 3 里 $Q_{\boldsymbol\beta}\ge\tilde y^2$；第二种写法下 $\tfrac{C_Q}bkc^2\breve x\tilde y^2=C_Q\breve x\tilde y^2\varphi$。三个区域里都要求 $C_Q\ge0$、$2(w-m)\ge0$ 与 $\mathrm{den}>0$。第一组常数与 A、B 两段另要求：区域 1 里 $\mathrm{BL}_-\ge0$ 与 $\mathcal B+L\max\bigl(\min(\mathrm{BL}_-,\,2-g\nu+\tfrac14L),0\bigr)/\mathcal N\ge0$，区域 2、3 里 $\mathcal B\ge0$。区域 1 的第二项来自 $L\,m_L$：$L\ge0$，丢掉 $L\hat P\ge0$ 后，第二种写法的系数是 $\mathrm{BL}_-\ge0$，第一种写法的是 $2-g\nu+\tfrac14L\ge0$（由 (S2)，见下面），两者都不小于 $\max(\min(\mathrm{BL}_-,2-g\nu+\tfrac14L),0)$；区域 2、3 里同样有 $L\,m_L\ge0$。

由 (S2)，$2-g\nu+\tfrac14L\ge0$ 在 (W1)(W7) 上成立：$\nu\le1+4c^2w$，$w=1+\tfrac14L$，所以 $2-g\nu+\tfrac14L\ge1-g+w(1-4gc^2)$；$1-4gc^2>0$ 时它对 $w$ 递增，$w=1$ 时是 $2-g(1+4c^2)>0$。

第二组常数下另加耦合：$\nu_o=\breve u_\perp-\breve s\ge-\breve s$，所以 $\breve s\ge-\nu_o\ge0$。A、B 两段：第一条要求换成左边加上 $(-\nu_o)\,\mathrm{CS}_{\min}/\mathcal N$ 后不小于零；此外要求 $\mathrm{CS}^{(1)}_\pm,\mathrm{CS}^{(2)}_\pm\ge0$（按所用写法取）、$\mathrm{CN}^{(1)},\mathrm{CN}^{(2)}\ge0$ 与 $1-2\breve s'^+>0$。C 至 J2 各段不要求这些系数非负，而把它们与 $L\,m_L$ 放进同一个分子：由引理 8′ 与上面的 $E_{\boldsymbol\beta}\ge L\,m_L+\mathcal N\mathcal B$，

$$
E\ \ge\ \mathcal N\,\mathcal B+L\,m_L+\mathrm{CS}_{\min}\,\breve s+\mathrm{CN}_{\min}\,\breve s' ,
$$

区域 2、3 丢掉其中的 $L\,m_L\ge0$。记 $\mathcal N_2$ 为后面各项在盒子上的下界：每一项取系数的下端，它不小于零时乘变量的下端，否则乘变量的上端；变量的范围是 $L\in[4(w-1)^{\rm lo},4(w-1)^{\rm hi}]$、$\breve s\in[\max(-\nu_o^{\rm hi},0),\ \breve s^+]$、$\breve s'\in[0,\breve s'^+]$。记 $\mathrm{br}=\mathcal B^{\rm lo}+\mathcal N_2/\mathcal N^{\rm hi}$（$\mathcal N_2\ge0$，$\mathcal N^{\rm hi}$ 是正的有限数），$\mathrm{br}=\mathcal B^{\rm lo}+\mathcal N_2/\mathcal N^{\rm lo}$（$\mathcal N_2<0$，$\mathcal N^{\rm lo}>0$），其余情形 $\mathrm{br}=-\infty$。C 至 J2 各段要求 $\mathrm{br}\ge0$ 与 $1-2\breve s'^+>0$；对可用的取法（区域 1 里还有两种写法）取 $\mathrm{br}$ 的最大者。

**引理 9（一拍引理；手工推导，以第 7 节的证书与附加条件为前提）。** 设 $c$ 在第 7 节表中的某一段里，那一段的证书与附加条件成立（第一组常数：盒子证书、标量证书与 (S1) 至 (S5)；第二组常数：盒子证书与 (S1)(S2)(S3)(S4′)(S5)）。若 $L\ge0$ 且 $\mathcal U(\mathsf S)>0$，则 $L'>0$。若 $\mathsf S$ 还满足引理 7 的假设，则 $\breve s'<\tfrac12$，并且 $\mathcal U(\mathsf S')\ge g\,\mathcal U(\mathsf S)$。

*证明。* $L'>0$：由 (G1)，$\nu L'=2L+\tfrac14L^2+Q+4\breve s$。$Q\ge0$ 时 $\nu L'\ge2L+Q+4\breve s\ge0$，等号要求 $L=Q=\breve s=0$，这时 $\mathcal U=-kc^2\breve x\tilde y^2\le0$，与 $\mathcal U>0$ 矛盾。$Q<0$ 时由 $\mathcal U>0$，$Q>-(L+b_s\breve s)/b$，由 (S1) 的 $b\ge\tfrac12$ 与 $b_s\le b$，$\nu L'>2L-L/b+\tfrac14L^2+(4-b_s/b)\breve s\ge0$。这一条只用 $L\ge0$ 与 $\mathcal U>0$（以及 (S1) 的 $b\ge\tfrac12$、$b_s\le b$），不用证书。$\breve s'<\tfrac12$：第一组常数下，由 (W5) 与第 7 节标量证书对 $\breve s'_{\max}<\tfrac12$ 的核对。第二组常数下由盒子得到：这个态在它所在区域的初始盒里（第 7 节），被丢弃的盒子里没有同时满足引理 7 的假设与 $\mathcal U(\mathsf S)>0$ 的态（每一条丢弃判据都是这两条推出的必要条件不成立：码 10 直接用 $\mathcal U>0$，G 至 J2 七段的码 5、8、9 用到的 $\breve s^+$ 已由 (W12) 收紧；见第 7 节），所以它落在某个通过的盒子里；那里 $1-2\breve s'^+>0$，而由 (W10)（C 至 J2 各段还有 (W11)，G 至 J2 七段还有 (W12)(W13)），$\breve s'\le\breve s'^+$，所以 $\breve s'<\tfrac12$。$\breve s'^+$ 只由再下一拍的 (G1)、$L''\le L_Q(c)$ 与 (M1)（G 至 J2 七段还有这一拍的 $\mathcal U>0$）推出，不用引理 6 (i)；引理 6 (i) 以 $1-2\breve s'>0$ 为前提，而这里先得到它，所以没有循环。

$\mathcal U'\ge g\,\mathcal U$：先设 $\breve x>0$，$\tilde y>0$，于是 $\mathcal N>0$。点落在某个区域里，盒子证书在那里给出该区域的全部要求，其中有 $C_Q\ge0$、$w-m\ge0$ 与 $\mathrm{den}>0$，所以“分情形”里的 $E_{\boldsymbol\beta}\ge L\,m_L+\mathcal N\mathcal B$ 成立，并且 $L\hat P=bc^2P_m/\nu\ge0$。第一组常数下，标量证书的表给出 $\breve s'_{\max}<\tfrac12$、$\breve x_{\max}\le1$ 与 $\mathrm{BS}^{(i)}_\pm,\mathrm{BN}^{(i)}>0$，所以引理 8 可用；第二组常数下，盒子证书还给出 $1-2\breve s'^+>0$ 与所用取法需要的分母为正，所以引理 8′ 可用。

- 第一组常数：$E\ge E_{\boldsymbol\beta}+\mathrm{BS}^{(i)}_\pm\breve s+\mathrm{BN}^{(i)}\breve s'\ge E_{\boldsymbol\beta}$。区域 1 里 $L\,m_L\ge L\max\bigl(\min(\mathrm{BL}_-,2-g\nu+\tfrac14L),0\bigr)$，区域 2、3 里 $L\,m_L\ge0$（见“分情形”），所以 $E_{\boldsymbol\beta}$ 不小于 $\mathcal N$ 乘该区域第一条要求的左边，非负。
- A、B 两段：$\mathrm{CS}^{(i)}_\pm,\mathrm{CN}^{(i)}\ge0$，由 $\breve s\ge-\nu_o\ge0$ 与 $\breve s'\ge0$，$E\ge E_{\boldsymbol\beta}+\mathrm{CS}_{\min}\breve s\ge E_{\boldsymbol\beta}+(-\nu_o)\,\mathrm{CS}_{\min}$；同上，它不小于 $\mathcal N$ 乘加上耦合项以后的第一条要求的左边，非负。
- C 至 J2 各段：由“分情形”的式子，$E\ge\mathcal N\mathcal B+\mathcal N_2$。$\mathcal B\ge\mathcal B^{\rm lo}$；$\mathcal N_2\ge0$ 时 $\mathcal N_2\ge\mathcal N\,\mathcal N_2/\mathcal N^{\rm hi}$，$\mathcal N_2<0$ 时 $\mathcal N\ge\mathcal N^{\rm lo}>0$，$\mathcal N_2\ge\mathcal N\,\mathcal N_2/\mathcal N^{\rm lo}$。所以 $E\ge\mathcal N\,\mathrm{br}\ge0$。

再看退化的点。第一组常数与 A、B 两段：$\tilde y=0$ 时 $\mathbf r=0$，$R_\perp=0$，$y_+=0$，$\mathrm{Cre}=0$，$\mathcal R=0$；若 $\breve x>0$，点在区域 1 或区域 3 的盒子里（盒子里 $\tilde y/\breve x$ 的范围含 $0$），证书给出 $C_Q\ge0$、$w-m\ge0$、$\mathrm{den}>0$，区域 1 里还有 $\mathrm{BL}_-\ge0$；于是 $E_{\boldsymbol\beta}$ 是 $L(2-g\nu+\tfrac14L)+C_QQ_{\boldsymbol\beta}+bc^2P_m/\nu\ge0$（$Q_{\boldsymbol\beta}\ge0$）或 $L\,\mathrm{BL}_-+bc^2P_m/\nu\ge0$（$Q_{\boldsymbol\beta}<0$）。$\breve x=0$ 时 $a_Y=0$，$\breve x_{\mathbf p}=0$，$\mathrm{Cre}=0$，$Q_{\boldsymbol\beta}=12m^2+\tilde y^2\ge0$，$E_{\boldsymbol\beta}=L(2-g\nu+\tfrac14L)+C_QQ_{\boldsymbol\beta}+\mathcal R$；$\tilde y>0$ 时点在区域 2 的盒子里（$\xi=0$），证书给出区域 2 的要求；$\tilde y=0$ 时点在区域 2 的盒子里（$\hat y=0$），证书给出 $C_Q\ge0$、$w-m\ge0$、$\mathrm{den}>0$，而 $\mathcal R=0$。两种情形都有 $E_{\boldsymbol\beta}\ge0$。A、B 两段在 $\tilde y=0$ 的点上不用耦合项（归一化的因子为零）：上面只用到证书给出的 $C_Q\ge0$、$w-m\ge0$、$\mathrm{den}>0$ 与区域 1 的 $\mathrm{BL}_-\ge0$；$\breve x=0<\tilde y$ 的点在区域 2 的盒子里，耦合项照常。这些系数非负（$\mathrm{BS}^{(i)}_\pm,\mathrm{BN}^{(i)}>0$ 或 $\mathrm{CS}^{(i)}_\pm,\mathrm{CN}^{(i)}\ge0$），所以这些点上 $E\ge E_{\boldsymbol\beta}\ge0$。C 至 J2 各段：$\breve x>0$ 的点上 $\mathcal N$ 是 $c^2\breve x\tilde y^2$ 或 $\tilde y^2$，$\breve x=0$ 的点在区域 2 的盒子里（$\mathcal N=\tilde y^2$），所以 $\mathcal N=0$ 当且仅当 $\tilde y=0$。这时 $\mathcal R=0$；第二种写法的 $E_{\boldsymbol\beta}$ 是 $L\,m_L$，第一种写法只用在 $Q_{\boldsymbol\beta}\ge0$ 的盒子上（区域 2、3 处处如此，区域 1 要求盒内 $Q_{\boldsymbol\beta}$ 的下端不小于零），$E_{\boldsymbol\beta}=L\,m_L+C_QQ_{\boldsymbol\beta}\ge L\,m_L$。由引理 8′，$E\ge L\,m_L+\mathrm{CS}_{\min}\breve s+\mathrm{CN}_{\min}\breve s'\ge\mathcal N_2$（区域 2、3 另用 $L\,m_L\ge0$）。这样的点所在的盒子里 $\mathcal N^{\rm lo}\le0$，$\mathrm{br}\ge0$ 只能来自 $\mathcal N_2\ge0$，于是 $E\ge0$。$\breve x=0<\tilde y$ 的点 $\mathcal N=\tilde y^2>0$，照上面 C 至 J2 各段的论证。

所以每一种情形下都有 $E\ge0$，即 $\mathcal U'\ge g\,\mathcal U$。∎

引理 9 对满足引理 7 假设的一般的态成立；纯初态只在起点用到（第 8 节）。

## 证书

**参数。** 第一组常数：保留率分成三段 $[0,\tfrac1{10}]$、$[\tfrac1{10},\tfrac3{20}]$、$[\tfrac3{20},\tfrac15]$，三段用同一组常数（另有 $b_s=\tfrac12$，不用 $h_5$）：

| $b$ | $k$ | $g$ | $\ell$ | $h_1$ | $h_2$ | $h_3$ | $h_4$ | $h_{12}$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| $\tfrac{11}{16}$ | $20$ | $\tfrac{33}{32}$ | $4$ | $1$ | $\tfrac18$ | $8$ | $\tfrac3{10}$ | $\tfrac94$ |

$b,k,g,\ell,h_{12}$ 是二进有理数，盒子证书里可以精确表示；$h_3,h_4$ 只出现在标量证书里，那里用精确有理数。

第二组常数：保留率 $\tfrac15\le c\le\tfrac38$ 分成十三段 A 至 J2（下面第二张表）。各段的 $k,g,\ell,b_s,h_2,h_3,h_5,h_{12}$ 相同（不用 $h_1$）：

| $k$ | $g$ | $\ell$ | $b_s$ | $h_2$ | $h_3$ | $h_5$ | $h_{12}$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $19$ | $\tfrac{33}{32}$ | $4$ | $\tfrac5{16}$ | $\tfrac18$ | $4$ | $\tfrac{25}{16}$ | $\tfrac98$ |

$b$ 与 $h_4$ 按段取；除了 $b$ 或所用选项（下面的选项表）变化之处，其余的分段只为缩短每次运行。G 至 J2 七段的两份实现都逐盒在 $\tfrac14$、$\tfrac12$ 中取使盒子通过的 $h_4$（引理 8′ 第 4 步对每个 $h_4>0$ 都成立）；后一份另在这七段上一律取 $h_4=\tfrac12$，也全部通过，而一律取 $\tfrac14$ 时 J2 段区域 1 不能完成（下面的变异检验）。

| 段 | $c$ | $b$ | $h_4$ |
| --- | --- | --- | --- |
| A | $[\tfrac15,\tfrac{303}{1000}]$ | $\tfrac{11}{16}$ | $\tfrac14$ |
| B | $[\tfrac{303}{1000},\tfrac{38}{125}]$ | $\tfrac{11}{16}$ | $\tfrac14$ |
| C | $[\tfrac{38}{125},\tfrac13]$ | $\tfrac{11}{16}$ | $\tfrac14$ |
| D | $[\tfrac13,\tfrac{17}{50}]$ | $\tfrac{11}{16}$ | $\tfrac14$ |
| E | $[\tfrac{17}{50},\tfrac{69}{200}]$ | $\tfrac{23}{32}$ | $\tfrac14$ |
| F | $[\tfrac{69}{200},\tfrac{139}{400}]$ | $\tfrac{23}{32}$ | $\tfrac14$ |
| G | $[\tfrac{139}{400},\tfrac7{20}]$ | $\tfrac{23}{32}$ | 逐盒取 $\tfrac14$ 或 $\tfrac12$ |
| H1 | $[\tfrac7{20},\tfrac{71}{200}]$ | $\tfrac{47}{64}$ | 同上 |
| H2 | $[\tfrac{71}{200},\tfrac9{25}]$ | $\tfrac{47}{64}$ | 同上 |
| I1 | $[\tfrac9{25},\tfrac{73}{200}]$ | $\tfrac34$ | 同上 |
| I2 | $[\tfrac{73}{200},\tfrac{37}{100}]$ | $\tfrac34$ | 同上 |
| J1 | $[\tfrac{37}{100},\tfrac{299}{800}]$ | $\tfrac34$ | 同上 |
| J2 | $[\tfrac{299}{800},\tfrac38]$ | $\tfrac{49}{64}$ | 同上 |

这些常数都是二进有理数，盒子证书里可以精确表示；$\sqrt2$ 与 $\tfrac{\sqrt6}3$ 取向外的包含区间。第 5、6 节的引理写成一般的形式，三组段的盒子证书用了其中不同的选项：

| 选项 | A、B 两段 | C 至 F 四段 | G 至 J2 七段 |
| --- | --- | --- | --- |
| 区域 1 的写法 | 按符号：$Q_{\boldsymbol\beta}\ge0$ 的点用第一种，$Q_{\boldsymbol\beta}<0$ 的点用第二种 | 取通过的一种；第一种只在盒内 $Q_{\boldsymbol\beta}$ 的下端不小于零时用 | 同 C 至 F 四段 |
| $L$ 的系数 | 区域 1 用 $\max(\min(\mathrm{BL}_-,2-g\nu+\tfrac14L),0)$，不含 $\hat P$ | $m_L$，含 $\hat P$ | 同 C 至 F 四段 |
| $\tau$ 的界 | (K1) | (K2) | (K2) |
| 窗口 | (W9)(W10) | (W9) 至 (W11)：$\alpha'^+$、$\breve s'^+$ 再与 (W11) 的界取较小者，$\breve s^+$ 换成 (W11) 的界后重算两次 | (W9) 至 (W13)：$\breve s^+$ 先与 (W12)(W13) 的界、$\breve u_\perp^+$ 先与 (W13) 的界取较小者，其余同 C 至 F 四段，但重算四次 |
| $\mathrm T_s^+,\mathrm T_\tau^+$ 的分母 | $1-2\breve s'^+$ | $\sqrt{1-2\breve s'^+}$ | $\sqrt{1-2\breve s'^+}$ |
| 引理 3′ 的 $\bar\delta$、$\sigma_{\mathbf p}$ | $\lvert\tilde{\boldsymbol\delta}\rvert$，$1$ | $c\,m_\perp\sin\vartheta$，逐盒的 $\sigma_{\mathbf p}$ | 同 C 至 F 四段 |
| 储能项 | 取法 I | 取法 I、II、III 中通过的一种 | 同 C 至 F 四段 |
| 系数的用法 | $\mathrm{CS}^{(i)}_\pm,\mathrm{CN}^{(i)}\ge0$ 与耦合项 | 合并分子 $\mathcal N_2$ 与 $\mathrm{br}$ | 同 C 至 F 四段 |
| $\hat x\le\sqrt w$ 的裁剪 | 只在区域 2 | 三个区域 | 三个区域 |
| $h_4$ | $\tfrac14$ | $\tfrac14$ | 逐盒取 $\tfrac14$ 或 $\tfrac12$ |
| 码 10（(W12) 的第一条） | 不用 | 不用 | 用 |
| $Q_{\boldsymbol\beta}$ 区间的取交与码 11 | 不用 | 不用 | 用 |

**要验证的不等式（盒子证书）。** 第一组常数：对每一段与每个区域，在区域内满足 (W1) 至 (W4) 与 (W7) 的每一点上验证第 6 节“分情形”里该区域的全部要求。这些量都按第 4 节与 J.5.23 第 5 节的式子写成七个变量的函数：前六个与 J.5.23 第 7 节相同，第七个是 $\nu_o$；$\nu_{\boldsymbol\beta}=1+4\breve x^2$，$\nu=\nu_{\boldsymbol\beta}+\nu_o$（用于 $g\nu$、$C_Q$、$\mathrm{BL}_-$、$a_{\mathcal G}$、$\mathrm{den}$、$\mathrm{Cre}$ 与 $bc^2(\cdot)/\nu$），$a_Y=h_{12}kc^3\breve xp$，$\varpi=w+1+3m$，$p^2=\varpi^2+\tfrac12\tilde y^2(1-\theta_\perp^2)$，$\lvert\mathbf r\rvert^2=\tfrac12\tilde y^2(1-\theta_\perp^2)$，$\lVert R_\perp\rVert=\theta_\perp\tilde y$。区域 1 的式子除以 $c^2$，区域 2、3 的式子除以 $\tilde y^2$，同 J.5.23。

第二组常数：对每一段与每个区域，在区域内满足 (W1) 至 (W4)、(W7) 与 (W9)（C 至 J2 各段还有 (W11)，G 至 J2 七段还有 (W12)(W13)；(W12) 以 $\mathcal U(\mathsf S)>0$ 为前提）的每一点上验证第 6 节“分情形”里该区域的全部要求：A、B 两段是加上耦合项以后的要求，区域 1 按盒内 $Q_{\boldsymbol\beta}/\breve x^2=12(\varsigma^2-1)+\psi^2$ 的符号取一种或两种写法；C 至 J2 各段是 $\mathrm{br}\ge0$ 与其余各条。七个变量、$\nu$、$a_Y$、$p$、$\lvert\mathbf r\rvert$ 同上；第 6 节的窗口量 $L_Q(c),\breve s_{\max},\alpha_{\max},\breve s'_{\max}$ 在每个盒子上对盒内 $c$ 的区间直接求值，不用单调性；逐盒的系数按第 6 节的式子与上表的选项算。A、B 两段的耦合项：先把 $(-\nu_o)\,\mathrm{CS}_{\min}$ 除以归一化的因子（区域 1 是 $c^2\breve x\tilde y^2$，区域 2、3 是 $\tilde y^2$），用 $\nu_o$ 区间上端的相反数、$\mathrm{CS}_{\min}$ 的下界与因子的上界算出一个向下舍入的数，再加到第一条要求的下端上；只在 $\mathrm{CS}_{\min}$ 的下界不小于零、$\nu_o$ 的上端小于零、因子的上端是正的有限数时加，否则不加，这只会更保守。C 至 J2 各段的 $\mathcal N_2$ 与 $\mathrm{br}$ 照第 6 节算，每一步向下舍入。

**变量与初始盒。** 记 $\bar c$ 为段的右端，初始盒的 $w_{\max}$ 取 $1+\tfrac14L_Q(\bar c)$。

- 区域 1：$c$、$w-1$、$\hat x=\breve x/c$、$\varsigma=m/\breve x$、$\psi=\tilde y/\breve x$、$\theta_\perp$、$\nu_o$；初始盒是 $c$ 的段、$w-1\in[0,\tfrac14L_Q(\bar c)]$、$\hat x\in[0,\sqrt{w_{\max}}]$、$\varsigma\in[-1,1]$、$\psi\in[0,\ell]$、$\theta_\perp\in[0,1]$、$\nu_o\in[-\breve s_{\max},0]$。
- 区域 2：$c$、$w-1$、$\hat y=\tilde y/c$、$\xi$、$\hat m=m/c$、$\theta_\perp$、$\nu_o$；$\hat y\in[0,\hat y_{\max}]$，$\xi\in[0,1/\ell]$，$\hat m\in[-\hat m_{\max},\hat m_{\max}]$，计算中令 $\hat x=\xi\hat y$ 与 $\hat x\le\sqrt w$ 取交。
- 区域 3：$c$、$w-1$、$\hat x$、$\hat m$、$\psi$、$\theta_\perp$、$\nu_o$，范围同上。

$\hat y_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})+12w_{\max}$，$\hat m_{\max}^2=\tfrac{225}{48-138\bar c^2}(1+4\bar c^2w_{\max})/12+w_{\max}$，来历同 J.5.23 第 7 节：用事实 2、(W1)(W2)、(W4) 后的两条界与 (W7) 的 $\nu_{\boldsymbol\beta}\le1+4\bar c^2w_{\max}$，再除以 $c^2$。$\nu_o$ 的下端：由 (W7)，对段内每个 $c$，$\nu_o\ge-\breve s_{\max}(c)$；$\breve s_{\max}$ 随 $c$ 递增（第 6 节），所以取段右端的值或任一更大的上界都覆盖整段。第一组的第一份实现取标量证书在整段上算出的有理上界（下表），第二份实现取 $\breve s_{\max}(\bar c)$ 的向外包含区间。第二组常数用同样的变量与区域，$\nu_o$ 的初始范围也是 $[-\breve s_{\max},0]$（(W7)）。

**丢弃与通过。** 第一组常数：一个盒子上，若下列某个量的区间上端小于零，这个盒子里没有容许的点，丢弃它：(W1) 的 $L_Q(c)-L$；(W2) 的 $w-\hat x^2$；(W3) 的 $w+3m-4\breve x^2/c$；(W4) 的 $L_Q(c)\,\nu_{\boldsymbol\beta}-2L-\tfrac14L^2-Q_{\boldsymbol\beta}$；区域 2 里还有 $\sqrt w-\hat x$，区域 3 里还有 $\hat m^2-\hat x^2$。第一份实现在区域 2、3 里另用 $Q_{\boldsymbol\beta}$ 与 $L_Q(c)\nu_{\boldsymbol\beta}-2L-\tfrac14L^2$（两者在这两个区域里都非负）。只用这些由 (W1) 至 (W4) 与区域的定义推出的约束。若全部要求的区间下端都不小于零、$\mathrm{den}$ 的下端大于零，这个盒子通过。否则把盒子沿一个变量二分，两半分别再做；二分方向怎样选只影响盒子的个数，不影响结论。证书成立是指：从初始盒出发，每个盒子最后都通过或被丢弃。$L_Q(c)$ 在区间里按 $r_Q=\bigl(48-30c^2+\sqrt{(48-30c^2)^2+36c^2(12-21c^2)}\bigr)/\bigl(2(12-21c^2)\bigr)$ 计算。第二份实现在三个区域里另外核对了 $2-g\nu+\tfrac14L\ge0$。

第二组常数：丢弃的判据同样是某个量的区间上端小于零：(W1) 的 $L_Q(c)-L$（码 1）；(W2) 的 $w-\hat x^2$（码 2）；(W3) 的 $w+3m-4\breve x^2/c$（码 3）；(W4) 第一种形式的 $L_Q(c)\,\nu_{\boldsymbol\beta}+(L_Q(c)+3)\,\nu_o-2L-\tfrac14L^2-Q_{\boldsymbol\beta}$（码 4）；(W9) 的 $\nu_o+\breve s^+$（码 5）；区域 3 里的 $\hat m^2-\hat x^2$（码 7）。$\hat x\le\sqrt w$ 的裁剪：$\hat x$ 的下端大于 $\sqrt w$ 的上端时丢弃（码 2），否则把 $\hat x$ 的上端截到 $\sqrt w$ 的上端；A、B 两段只在区域 2 这样做，C 至 J2 各段在三个区域都这样做。C 至 J2 各段另用 (W11)：码 8 是 $\Upsilon-\alpha'_{\rm lo}-2L'_{\rm lo}-\tfrac14L'^2_{\rm lo}$，以及 (W11) 的 $\breve s$ 上界加上 $\nu_o$；码 9 是 $L_Q(c)-L'_{\rm lo}$。G 至 J2 七段还用 (W12)：$L+bQ_{\boldsymbol\beta}-kc^2\breve x\tilde y^2-b_s\nu_o$（码 10），并在码 5 之前把 $\breve s^+$ 与 (W12) 第二条的界取较小者；用 (W13)：$4c^2(w-\hat x^2)$（码 2），$\breve s^+$ 再与 $4c^2(w-\hat x^2)-\nu_o$、$\breve u_\perp^+$ 再与 $4c^2(w-\hat x^2)$ 取较小者；还用 $12(m^2-\breve x^2)+\tilde y^2$ 与按所在区域的变量写成的式子各算一个 $Q_{\boldsymbol\beta}$ 的区间，区域 1 是 $\breve x^2\bigl(12(\varsigma^2-1)+\psi^2\bigr)$，区域 2 是 $c^2\bigl(12\hat m^2+\hat y^2(1-12\xi^2)\bigr)$，区域 3 是 $c^2\bigl(12\hat m^2+\hat x^2(\psi^2-12)\bigr)$，两者取交；由 $Q_{\boldsymbol\beta}-\tilde y^2=12(m-\breve x)(m+\breve x)$，区域 1 里（$\lvert m\rvert\le\breve x$）再与 $Q_{\boldsymbol\beta}\le\tilde y^2$、区域 3 里（$\lvert m\rvert>\breve x$）再与 $Q_{\boldsymbol\beta}\ge\tilde y^2$ 取交，交集为空时丢弃（码 11）。每一条判据都是引理 7 的假设与 $\mathcal U(\mathsf S)>0$ 推出的必要条件不成立：码 10 直接用 $\mathcal U>0$，G 至 J2 七段的码 5、8、9 用到的 $\breve s^+$ 已由 (W12) 收紧，其余只用引理 7。所以被丢弃的盒子里没有同时满足引理 7 的假设与 $\mathcal U(\mathsf S)>0$ 的态。通过要求：A、B 两段是加上耦合项以后的第一条要求、$C_Q$、$2(w-m)$、$2-g\nu+\tfrac14L$、区域 1 的 $\mathrm{BL}_-$、适用的 $\mathrm{CS}^{(1)}_\pm,\mathrm{CS}^{(2)}_\pm$ 与 $\mathrm{CN}^{(1)},\mathrm{CN}^{(2)}$ 的下端都不小于零，$\mathrm{den}$ 与 $1-2\breve s'^+$ 的下端大于零；C 至 J2 各段是 $\mathrm{br}$、$C_Q$、$2(w-m)$、$2-g\nu+\tfrac14L$ 的下端都不小于零，$\mathrm{den}$ 与 $1-2\breve s'^+$ 的下端大于零，取法 II、III 只在 $a_{\mathcal G}-\hat a_Y\varepsilon^2(\breve x_{\mathbf p}+\mu_{\max})$ 的下端大于零时参加，$\breve s^+$ 不小于 $\tfrac12$ 的盒子不判通过。其余同上；二分深度的上限是 $60$，各份实现都没有用到。

**区间算术。** 每份实现都把每个量算成包含它的真值的区间。

- 第一组的第一份：端点是双精度浮点数，即二进有理数。每次加、减、乘、除、开方之后，下端向 $-\infty$、上端向 $+\infty$ 各移到相邻的浮点数。按 IEEE 754，这五种运算的结果是正确舍入的（误差不超过半个最小单位），所以移过之后的区间包含真值；这依赖所用数值库的开方也是正确舍入的。常数 $b,k,g,\ell,h_{12}$ 可以精确表示；段的端点向外取整，$\tfrac23$ 等不能精确表示的常数取向外的包含区间。开方只用于真值已知非负的量，下端为负时截到零；上端为负时结果是非数，盒子判为不通过。乘法里出现非数的积（零乘无穷）时，结果取 $(-\infty,+\infty)$；除以含零的区间得到 $(-\infty,+\infty)$。任何要求的下端是非数时，盒子判为不通过。二分深度的上限是 $60$，没有用到。
- 第一组第一份的精确重验：同一组式子另用整数定点的区间算术重算，端点是整数除以 $2^{72}$ 的精确有理数，每步向外取整；开方的下端用整数平方根向下取整，上端向上取整；除以含零的区间时报错，算作不通过。它把第一份的每个叶子的端点按精确有理数读入，核对了：全部叶子都在初始盒内，叶子体积之和精确等于初始盒的体积（二分得到的叶子内部互不相交，所以它们覆盖初始盒）；初始盒覆盖第 6 节的变量范围（精确重算的上界）；每个通过的叶子在精确重算下仍通过，每个丢弃的叶子在精确重算下确有一个约束的上端小于零。三段、三个区域全部成立。所以第一份的结论不依赖 IEEE 舍入与开方的假设；这一遍与第一份共用同一份式子的代码。
- 第一组的第二份：用与本页相同的式子另行写成，不用第一份的代码；它是同一组式子的另一份程序，不是这些式子的另一次推导。整个程序在硬件的向上舍入方式下运行，下端用 $-((-a)\circ b)$ 计算；开方先取硬件的结果，再向两侧各取相邻的浮点数，这在任何舍入方式下都给出包含区间；乘除中出现非数时、除以含零的区间时，结果取 $(-\infty,+\infty)$；编译时要求遵守运行时的舍入方式，并且不把乘法与加法合并成一步。二分深度的上限是运行时给定的参数，运行中没有达到（实际最大深度 $45$）。
- 第二组 A、B 两段的两份：都在硬件的向上舍入方式下运行，舍入、开方、非数与除以含零区间的处理、编译要求同第一组的第二份；任何要求的下端是非数时，盒子判为不通过；另有一个小测试确认定向舍入确实生效。两份都以第一组第二份的代码为底稿，区间运算的原语、$L_Q(c)$ 与 $E_{\boldsymbol\beta}$ 的方括号逐字沿用；后一份的窗口量、逐盒系数、耦合与初始盒按本页的式子另写。
- 第二组 C 至 F 四段的两份：舍入、开方、非数与除以含零区间的处理、编译要求同上。两份都以 A、B 两段后一份的代码为底稿，逐字沿用其区间运算的原语、$L_Q(c)$、三个区域的 $E_{\boldsymbol\beta}$ 方括号，以及算 $C_Q$、$F_Q$、$\mathrm{BL}_-$、$\mathrm{den}$ 与 $\mathrm{Cre}$ 的代码。前一份还沿用 $\breve s_{\max}$，在上面加入上表 C 至 F 四段的选项；后一份的 $\breve s_{\max}$、窗口、丢弃、逐盒系数与合并分子按本页的式子另写，另有一个小测试确认定向舍入确实生效，常数不是二进有理数时拒绝运行。所以沿用的这些部分只有一份实现，两份在这些部分不独立。
- 第二组 G 至 J2 七段的两份：舍入、开方、非数与除以含零区间的处理、编译要求同上。前一份以 C 至 F 四段的前一份为底稿，后一份以 C 至 F 四段的后一份为底稿，都在上面加入 (W12)、(W13)、$Q_{\boldsymbol\beta}$ 区间的取交、逐盒的 $h_4$ 与四次重算，并为提速复用选二分方向时试算的子盒。后一份按与本页相同的式子另写这些部分（没有另行推导这些式子），写成并运行之前没有看前一份的代码，另有一个小测试确认定向舍入确实生效。关掉新加的部分、换回 C 段的常数时，两份在 C 段三个区域上的输出除计数外与 C 至 F 四段相应的实现相同，通过与丢弃的叶子数也相同。所以区间运算的原语、$L_Q(c)$、$E_{\boldsymbol\beta}$ 的方括号以及算 $C_Q$、$F_Q$、$\mathrm{BL}_-$、$\mathrm{den}$ 与 $\mathrm{Cre}$ 的代码在这七段上同样只有一份实现。第二组十三段都没有做精确有理数的逐叶重算。

**初始盒的严格性。** 第一组的第一份实现里，$w-1$ 的上端是区间算术算出的 $L_Q(\bar c)$ 的上端除以 $4$ 再乘 $1+10^{-12}$；$\hat x$ 的上端取 $1+\tfrac12(w_{\max}-1)\ge\sqrt{w_{\max}}$；$\hat y_{\max},\hat m_{\max}$ 用普通浮点数算出（式中 $w_{\max}$ 换成更大的 $\hat x$ 上端的平方），$225/(48-138\bar c^2)$ 乘 $1+10^{-12}$，$\hat y_{\max},\hat m_{\max}$ 再乘 $1+10^{-9}$；这几步浮点运算的相对误差是 $10^{-16}$ 的量级，远小于余量。精确重验另行核对了初始盒覆盖这些范围。第二份实现用向外舍入的区间算术独立推出初始盒，第一份的盒子在每个坐标上都包含它。在 $[\tfrac3{20},\tfrac15]$ 段：

| 上端 | 第一份 | 第二份 |
| --- | --- | --- |
| $w-1$ | $0.0503066590419898$ | $0.0503066590419390$ |
| $\hat x$ | $1.02516$ | $1.02485$ |
| $\hat y$ | $4.33573$ | $4.33479$ |
| $\hat m$ | $1.25162$ | $1.25135$ |
| $-\nu_o$ | $0.06949$ | $0.06766$ |

第二组常数下，两份实现都用向外舍入的区间算术推出初始盒（$\nu_o$ 的上端是 $0$）。A、B 两段的第一份在整段 $c$ 上直接求 $L_Q(c)$、$\breve s_{\max}$ 与 $\hat y_{\max}^2=\bigl(L_Q(c)(1+4c^2w_{\max})+12c^2w_{\max}\bigr)/c^2$、$\hat m_{\max}^2=\hat y_{\max}^2/12$ 的区间；第二份照第一组的公式，用事实 2 的上界与 $\breve s_{\max}(\bar c)$。两者各自覆盖 (W1)(W2)(W7)(W9) 与 (W4) 后的两条界给出的范围。上端（向上取到五位小数）：

| 上端 | A 段第一份 | A 段第二份 | B 段第一份 | B 段第二份 |
| --- | --- | --- | --- | --- |
| $w-1$ | $0.16651$ | $0.12761$ | $0.12907$ | $0.12861$ |
| $\hat x$ | $1.08005$ | $1.06189$ | $1.06258$ | $1.06236$ |
| $\hat y$ | $7.47744$ | $4.74730$ | $4.64848$ | $4.75291$ |
| $\hat m$ | $2.15855$ | $1.37043$ | $1.34190$ | $1.37205$ |
| $-\nu_o$ | $0.26376$ | $0.17796$ | $0.18050$ | $0.17958$ |

C 至 F 四段的两份实现都照第一组的公式，用 $\breve s_{\max}(\bar c)$ 推出初始盒，两者按同一舍入方向取到十位有效数字后一致；前一份在 F 段区域 2、3 上用的是更宽的 $c$ 区间 $[\tfrac{69}{200},\tfrac7{20}]$，盒子更大。后一份的上端（向上取到五位小数）：

| 上端 | C 段 | D 段 | E 段 | F 段 |
| --- | --- | --- | --- | --- |
| $w-1$ | $0.16075$ | $0.16885$ | $0.17513$ | $0.17835$ |
| $\hat x$ | $1.07738$ | $1.08114$ | $1.08404$ | $1.08552$ |
| $\hat y$ | $4.93660$ | $4.98414$ | $5.02140$ | $5.04057$ |
| $\hat m$ | $1.42508$ | $1.43880$ | $1.44956$ | $1.45509$ |
| $-\nu_o$ | $0.23271$ | $0.24650$ | $0.25610$ | $0.26163$ |

G 至 J2 七段的两份实现也照第一组的公式，用 $\breve s_{\max}(\bar c)$ 推出初始盒，两者按同一舍入方向取到十位有效数字后一致；前一份在 J1 段区域 2、3 上用的是更宽的 $c$ 区间 $[\tfrac{37}{100},\tfrac38]$（$b=\tfrac34$），盒子更大。后一份的上端（向上取到五位小数）：

| 上端 | G 段 | H1 段 | H2 段 | I1 段 | I2 段 | J1 段 | J2 段 |
| --- | --- | --- | --- | --- | --- | --- | --- |
| $w-1$ | $0.18161$ | $0.18828$ | $0.19515$ | $0.20222$ | $0.20952$ | $0.21513$ | $0.21703$ |
| $\hat x$ | $1.08702$ | $1.09008$ | $1.09323$ | $1.09646$ | $1.09978$ | $1.10233$ | $1.10320$ |
| $\hat y$ | $5.06010$ | $5.10034$ | $5.14218$ | $5.18571$ | $5.23104$ | $5.26628$ | $5.27827$ |
| $\hat m$ | $1.46073$ | $1.47234$ | $1.48442$ | $1.49699$ | $1.51008$ | $1.52025$ | $1.52371$ |
| $-\nu_o$ | $0.26727$ | $0.27827$ | $0.29028$ | $0.30215$ | $0.31509$ | $0.32512$ | $0.32790$ |

**盒子的个数（只描述一次运行，不是证明的一部分）。** 下表前三行是第一组第一份实现的一次运行，第四、五行是第二组 A、B 两段第一份实现的一次运行，后四行是第二组 C 至 F 四段后一份实现的一次运行；全部通过，没有不通过的盒子；盒数含选二分方向时试算的子盒，括号里是通过的叶子数与丢弃的叶子数。F 段区域 1 按 $c$ 切成 $[\tfrac{69}{200},\tfrac{277}{800}]$ 与 $[\tfrac{277}{800},\tfrac{139}{400}]$ 两小段，各用自己的右端推出初始盒，表中是两者之和（$44235133$ 与 $53101813$），深度取较大者。换一种二分策略，盒数会不同：第一组的第二份实现在最后一段三个区域合计计算了 $490017$ 个盒子，第二组 A、B 两段的第二份实现在 B 段三个区域合计计算了 $111224611$ 个盒子，最大深度 $47$；C 至 F 四段的前一份实现在 F 段区域 1 整段计算了 $59993203$ 个盒子，最大深度 $41$。叶子上的最小下界不是余量，例如第二组 A、B 两段第一份实现在 B 段区域 3 的约为 $4\times10^{-9}$，C 至 F 四段后一份实现在 F 段区域 2 的约为 $1.6\times10^{-9}$。

| $c$ 的段 | 区域 1 的盒数 | 区域 2 | 区域 3 | 最大深度 |
| --- | --- | --- | --- | --- |
| $[0,\tfrac1{10}]$ | $385$（$38$，$1$） | $1$（$1$，$0$） | $1$（$1$，$0$） | $12$ |
| $[\tfrac1{10},\tfrac3{20}]$ | $7207$（$776$，$0$） | $197$（$19$，$3$） | $17$（$2$，$0$） | $21$ |
| $[\tfrac3{20},\tfrac15]$ | $622229$（$63765$，$5$） | $3395$（$310$，$58$） | $551$（$50$，$9$） | $47$ |
| $[\tfrac15,\tfrac{303}{1000}]$ | $10072389$（$573082$，$405549$） | $542963$（$32238$，$22384$） | $18480379$（$792759$，$1027319$） | $47$ |
| $[\tfrac{303}{1000},\tfrac{38}{125}]$ | $23698543$（$1510871$，$809343$） | $662013$（$41148$，$23446$） | $84223651$（$4545493$，$3566276$） | $47$ |
| $[\tfrac{38}{125},\tfrac13]$ | $824573$（$72538$，$11365$） | $1411505$（$71556$，$69094$） | $286047$（$16438$，$11947$） | $29$ |
| $[\tfrac13,\tfrac{17}{50}]$ | $8847685$（$826312$，$67536$） | $3378097$（$177556$，$149300$） | $833855$（$49002$，$30981$） | $41$ |
| $[\tfrac{17}{50},\tfrac{69}{200}]$ | $13453301$（$1188227$，$158567$） | $5137487$（$280627$，$226743$） | $1395005$（$87777$，$49047$） | $33$ |
| $[\tfrac{69}{200},\tfrac{139}{400}]$ | $97336946$（$8592731$，$969508$） | $6740941$（$356858$，$300511$） | $2934667$（$196903$，$90637$） | $39$ |

G 至 J2 七段的盒数取自后一份实现的一次运行（逐盒在 $\tfrac14$、$\tfrac12$ 中取 $h_4$），全部通过，没有不通过的盒子。这份实现复用选二分方向时试算的子盒，所以下表记的是二分树的节点数（被二分的盒子加上叶子），与上表的盒数不能直接比较；括号里同样是通过的叶子数与丢弃的叶子数。各段在 $c$ 上整段运行；J1、J2 两段的区域 1 把 $\nu_o$ 的初始范围依次切成 $2$ 片与 $8$ 片分别运行，用精确有理数核对过各片首尾相接、合起来覆盖 $[-\breve s_{\max}(\bar c),0]$，表中是各片之和，深度取最大者。七段三个区域合计约 $2.00\times10^8$ 个节点，单线程约 $2251$ 秒；码 11 一次也没有出现，码 10 只在区域 1、2 出现。一律取 $h_4=\tfrac12$ 的重跑合计约 $2.05\times10^8$ 个节点。换一种二分策略，节点数会不同：前一份实现在 J2 段区域 1（按 $\nu_o$ 切成 $4$ 片）合计 $77113464$ 个节点，最大深度 $45$。叶子上的最小下界同样不是余量，例如 J1 段区域 2 的约为 $1.0\times10^{-8}$，J2 段区域 1 第一片（$\nu_o$ 最小的一片）的约为 $9.7\times10^{-7}$。G 至 J2 七段两份实现的源码、运行记录、附加条件与覆盖的精确核对和变异检验的记录，连同重建与复跑的命令，存在实验仓的一个固定提交里；其余各段不在这个包里。[G 至 J2 的验证包](https://github.com/the-omega-institute/trureturing-experiments/tree/625bcb93471a4abc40b4fcdf201ddff4470c10fa/experiments/quantum-geometry/archives/klein64-retention-three-eighths)

| 段 | 区域 1 的节点数 | 区域 2 | 区域 3 | 最大深度 |
| --- | --- | --- | --- | --- |
| G | $802255$（$296389$，$104739$） | $449953$（$114846$，$110131$） | $114675$（$36905$，$20433$） | $33$ |
| H1 | $1198363$（$440881$，$158301$） | $700031$（$183713$，$166303$） | $185403$（$63898$，$28804$） | $35$ |
| H2 | $2228891$（$838352$，$276094$） | $977409$（$256861$，$231844$） | $388055$（$144358$，$49670$） | $36$ |
| I1 | $4998303$（$1905923$，$593229$） | $1614649$（$437737$，$369588$） | $981361$（$375923$，$114758$） | $37$ |
| I2 | $12886749$（$5133200$，$1310175$） | $2514771$（$704120$，$553266$） | $3107485$（$1244264$，$309479$） | $41$ |
| J1 | $45942106$（$19325631$，$3645423$） | $5393087$（$1605026$，$1091518$） | $13545113$（$5672946$，$1099611$） | $45$ |
| J2 | $72885706$（$31130552$，$5312305$） | $5972185$（$1802881$，$1183212$） | $23105667$（$9881408$，$1671426$） | $45$ |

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

第二组常数在十三段上核对 (S1)(S2)(S3)(S5)（(S5) 里加上 $h_5>0$，G 至 J2 七段的 $h_4$ 两个取值都为正），并把 (S4) 换成 (S4′) $c^2\,(4+L_Q(c))\le1$，它就是引理 7 的假设；另核对 $\breve s_{\max}<\tfrac12$ 与 $\mathsf z_{\max}-b_s/b>0$。$\breve s'_{\max}$ 只记在表里：C 至 J2 各段上它大于 $\tfrac12$（G 至 J2 七段约在 $0.61$ 到 $0.72$ 之间），引理 9 用的 $\breve s'<\tfrac12$ 来自逐盒的 $1-2\breve s'^+>0$，证书对每个通过的盒子都核对了这一条。这些量在每一段上随 $c$ 单调（(S1)(S2)(S3) 同上，(S4′) 的左边与第 6 节的 $\breve s_{\max},\breve s'_{\max}$ 递增），只需在段的右端核对；$\mathsf z_{\max}-b_s/b$ 随 $c$ 递增，表中这一列是段右端的值，不是段上的下界；要用的只是它大于零，而它处处不小于 $4-b_s/b>0$；$L_Q$ 取有理上界。结果（上界向上取、下界向下取）：

| 段 | $L_Q\le$ | $\breve s_{\max}\le$ | $\breve s'_{\max}\le$ | $\mathsf z_{\max}-b_s/b\ge$ | (S1) 的两个多项式 | (S2) 的两式 | (S3) 左减右 $\ge$ | $1-\bar c^2(4+L_Q)\ge$ |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| A | $0.51042$ | $0.177958$ | $0.435451$ | $4.05586$ | $10.072011$，$35.330358$ | $0.590037875$，$0.621287875$ | $0.35171$ | $0.58590$ |
| B | $0.51443$ | $0.179573$ | $0.438740$ | $4.05987$ | $10.059264$，$35.246592$ | $0.587534$，$0.618784$ | $0.34926$ | $0.58279$ |
| C | $0.64298$ | $0.232706$ | $0.543258$ | $4.18842$ | $\tfrac{29}3$，$\tfrac{98}3$ | $\tfrac{49}{96}$，$\tfrac{13}{24}$ | $0.27415$ | $0.48411$ |
| D | $0.67538$ | $0.246491$ | $0.569327$ | $4.22082$ | $9.5724$，$32.0472$ | $0.4919$，$0.52315$ | $0.25633$ | $0.45952$ |
| E | $0.70052$ | $0.256097$ | $0.589484$ | $4.26573$ | $9.500475$，$31.57455$ | $0.477771875$，$0.509021875$ | $0.27034$ | $0.44052$ |
| F | $0.71337$ | $0.261628$ | $0.599763$ | $4.27858$ | $9.46411875$，$31.3356375$ | $0.47063046875$，$0.50188046875$ | $0.26347$ | $0.43083$ |
| G | $0.72642$ | $0.267264$ | $0.610178$ | $4.29163$ | $9.4275$，$31.095$ | $0.4634375$，$0.4946875$ | $0.25657$ | $0.42101$ |
| H1 | $0.75309$ | $0.278262$ | $0.631425$ | $4.32755$ | $9.353475$，$30.60855$ | $0.448896875$，$0.480146875$ | $0.25633$ | $0.40099$ |
| H2 | $0.78057$ | $0.290279$ | $0.653240$ | $4.35503$ | $9.2784$，$30.1152$ | $0.43415$，$0.4654$ | $0.24225$ | $0.38043$ |
| I1 | $0.80888$ | $0.302147$ | $0.675642$ | $4.39220$ | $9.202275$，$29.61495$ | $0.419196875$，$0.450446875$ | $0.24160$ | $0.35933$ |
| I2 | $0.83805$ | $0.315085$ | $0.698649$ | $4.42138$ | $9.1251$，$29.1078$ | $0.4040375$，$0.4352875$ | $0.22723$ | $0.33767$ |
| J1 | $0.86052$ | $0.325117$ | $0.716314$ | $4.44384$ | $9.0665296875$，$28.722909375$ | $0.3925326171875$，$0.4237826171875$ | $0.21638$ | $0.32103$ |
| J2 | $0.86812$ | $0.327898$ | $0.722281$ | $4.45995$ | $9.046875$，$28.59375$ | $0.388671875$，$0.419921875$ | $0.22618$ | $0.31542$ |

**第二组常数的变异检验。** 先看 A、B 两段的选项。下表左栏是盒子证书能否完成（A、B 两段的第二份实现），右栏是在可行点上把证书的下界式子当作函数求最小值（只是数值，`NUM`）。两栏不同：证书不能完成可能只是这一分辨率下的结果。左栏的数是实现报告的第一个失败盒子上该条要求的区间下端，别的失败盒子上可能更负。A、B 两段的第一份实现对同类变异（$k=18$、$k=20$、$b_s=\tfrac14$、$[\tfrac{38}{125},\tfrac{31}{100}]$ 一段、去掉耦合项）也都不能完成。

| 改动 | 证书 | 可行点上的下界（`NUM`） |
| --- | --- | --- |
| B 段区域 1，$k=18$ | 不能完成，方括号约 $-9.1\times10^{-4}$；深度放到 $90$ 仍不能完成 | 在 $Q_{\boldsymbol\beta}$ 刚大于零的点上为负，低到约 $-0.33$（$k=19$ 时这些点上的最小值约为 $+0.445$） |
| B 段区域 3，$k=20$ | 不能完成，$\mathrm{CS}^{(1)}_+$ 约 $-2.5\times10^{-4}$ | 报告的盒子里没有找到可行点；另一处可行点上约为 $-0.035$ |
| A 段区域 3，$b_s=\tfrac14$ | 不能完成，$\mathrm{CN}^{(2)}$ 约 $-1.3\times10^{-5}$ | 没有核实 |
| $[\tfrac{38}{125},\tfrac{31}{100}]$ 一段，区域 3 | 不能完成，$\mathrm{CS}^{(1)}_+$ 约 $-0.155$ | $c=0.31$ 时约为 $-0.67$ |
| A、B 两段区域 1 去掉耦合项 | 不能完成，约 $-0.0281$、$-0.0287$ | — |

再看 C 至 F 四段的选项。下表的改动都用 C 至 F 四段的后一份实现，每一条都在深度 $60$ 时仍有不能通过的盒子，没有一条是超时；右栏是报告的失败盒子的位置与那里不成立的要求，是一个盒子上的区间值。$g=\tfrac43$ 不是二进有理数，这一条用包含区间代替；它与 $k=60$ 两条只说明证明方法的必要条件 $C_Q\ge0$、$\mathrm{den}>0$ 不成立，不说明 $\mathcal U'<g\,\mathcal U$ 真的发生。

| 改动 | 段与区域 | 失败处 |
| --- | --- | --- |
| 第二种写法只在 $Q_{\boldsymbol\beta}<0$ 时用 | C 段区域 1 | $c\approx0.3333$，$w-1\le3\times10^{-4}$，$\hat x\approx0.26$，$\varsigma\approx0.81$，$\psi\approx2.0$（$Q_{\boldsymbol\beta}$ 过零），第一种写法的方括号约 $-0.0022$ |
| $m_L$ 里去掉 $\hat P$ | C 段区域 1 | $c\approx0.3333$，$w-1\approx0.044$，$\hat x\approx0.81$，$\varsigma\approx1$，$\nu_o\approx0$，$m_L\approx-2.5\times10^{-5}$ |
| E 段用 $b=\tfrac{11}{16}$ | E 段区域 1 | $c\approx0.345$，$\breve x\approx0.187$，$\varsigma\approx1$，$\nu_o\approx0$，$m_L\approx-0.00115$ |
| $k=8$ | E 段区域 1 | $c\approx0.345$，$\psi\approx3.4$，$\hat x\approx0.75$，方括号约 $-1.2\times10^{-4}$ |
| $g=\tfrac43$ | E 段区域 1 | $C_Q\approx-0.096$（$w-1\approx0.168$，$\hat x\approx1.08$） |
| $k=60$ | E 段区域 1 | $\mathrm{den}\approx-0.23$（$w-1\approx0.17$，$\hat x\approx1.08$） |

最后看 G 至 J2 七段的选项。下表的改动都用 G 至 J2 七段的后一份实现，每一条都在深度 $60$ 时仍有不能通过的盒子；右栏同上。$g=\tfrac43$ 一条同样用包含区间代替，它与 $k=60$ 一条只说明证明方法的必要条件（$C_Q\ge0$、$2-g\nu+\tfrac14L\ge0$、$\mathrm{den}>0$）不成立。在 J2 段把 $b$ 换成 $\tfrac34$ 时，区域 1 按 $\nu_o$ 切出的第一片与最后一片都在设定的时限内没有跑完（约 $1.86\times10^7$ 与 $1.26\times10^7$ 个节点），没有不通过的盒子；这只是超时，不算证书不能完成。去掉 (W13)、只重算两次或不做 $Q_{\boldsymbol\beta}$ 区间的取交时，J2 段区域 1 的第一片仍然通过，不做取交时 I1 段的三个区域也通过；前一份实现在 I1 段区域 1 上去掉 (W13) 或只重算两次时也通过，在 J2 段区域 1（按 $\nu_o$ 切成 $4$ 片）$\nu_o$ 最大的一片上去掉 (W13) 时也通过；它在 I1 段区域 1 上不做取交时，在设定的时限内没有跑完（约 $1.23\times10^7$ 个节点），没有不通过的盒子。这三项没有在其余的段与片上去掉试过。

| 改动 | 段与区域 | 失败处 |
| --- | --- | --- |
| 去掉 (W12) | I1 段区域 1 | $c\approx0.365$，$w-1\approx0.101$，$\hat x\approx0.998$，$\varsigma\approx0.33$，$\psi\approx0.5$，$\theta_\perp\approx0.99$，$\nu_o\approx-0.189$；$\breve s^+\approx0.246$，$\mathrm{br}\approx-0.39$ |
| J1 段用 $b=\tfrac{23}{32}$ | J1 段区域 1 | $c\approx0.374$，$w-1\approx0.081$，$\hat x\approx0.66$，$\varsigma\approx0.95$，$\nu_o\approx0$，$m_L\approx-0.0010$ |
| $k=8$ | J1 段区域 1 | $c\approx0.374$，$w-1\le4\times10^{-4}$，$\hat x\approx0.83$，$\varsigma\approx0.99$，$\psi\approx2.9$，$\nu_o\approx0$，方括号约 $-0.021$ |
| $g=\tfrac43$ | J1 段区域 1 | $C_Q\approx-0.111$，$2-g\nu+\tfrac14L\approx-0.027$（$w-1\approx0.20$，$\hat x\approx1.10$） |
| $k=60$ | J1 段区域 1 | $\mathrm{den}\approx-0.34$（$w-1\approx0.16$，$\hat x\approx0.85$） |
| 一律取 $h_4=\tfrac14$ | J2 段区域 1 第一片 | $c\approx0.375$，$w-1\approx0.015$，$\hat x\approx1.005$，$\varsigma\approx0.935$，$\psi\approx0$，$\theta_\perp\approx1$，$\nu_o\approx-0.315$ |

## 定理的证明

设 $0<c\le\tfrac38$，$\mathsf z_0>4$（$\gamma_2>0$），八格是任意一列按份分开的八格。常数取第 7 节的表：$0<c\le\tfrac15$ 用第一组，一拍引理 9 经由引理 8 与标量证书；$\tfrac15\le c\le\tfrac38$ 用第二组，引理 9 经由引理 8′、耦合（A、B 两段）或合并分子（C 至 J2 各段）与 (S4′)；两组都用引理 1 至 7。$c$ 落在两段的公共端点时任取一段。反设第一份不胜出。$\tfrac38<\sqrt{4/7}$，由事实 2，对每个 $n\ge0$ 有 $\mathsf z_n\le r_Q(c)$，即 $L_n\le L_Q(c)$。由引理 1，每个 $\mathsf S_n$ 满足 (M1) 至 (M4)。记 $\mathcal U_n=\mathcal U(\mathsf S_n)$。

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

- 完整模型里更大的 $c$。对手每一拍任取两份各自的基时，纯态的门槛恰为 $\tfrac15$ 现在在 $0<c\le\tfrac38$（本页；其中 $0<c\le\tfrac1{10}$ 另有 J.5.22 的手工推导）与 $0<1-c\le\tfrac1{40}$（J.5.20 定理 P⁺）上证明了；$\tfrac38<c<\tfrac{39}{40}$ 上仍没有证明（J.5.16 第 9 节）。
- 约化模型。第二份只占一格时，J.5.23 把门槛证明到 $0<c\le\tfrac9{20}$（$\tfrac7{20}<c\le\tfrac{21}{50}$ 的部分取两条势函数的较小者，$c>\tfrac{21}{50}$ 的部分用 $Q$ 的系数随 $\breve x$ 分段线性变化的势函数），[J.5.25](appendix-j-s05-s25-klein64-threshold-one-cell-high.md#sec-klein64-threshold-one-cell-high) 证明了 $\tfrac{23}{40}\le c\le\tfrac{619}{800}$；这两页的模型里没有 $B_\perp$、$\tau$ 与主方向的偏转，本页第 5 节与引理 8、8′ 的代价都不出现。
- 本方法为什么停在 $\tfrac38$。以下都只是数值（`NUM`），说的是证书在单点或单个盒子上给出的下界，不说明 $\mathcal U'<g\,\mathcal U$ 真的发生。按 A、B 两段的选项，第二组常数在约 $0.3051$ 处就到头（区域 3 的 $\mathrm{CS}^{(1)}_+$ 在可行点上变号，见第 7 节 $[\tfrac{38}{125},\tfrac{31}{100}]$ 一行）；C 至 F 四段的选项越过了这里。区域 1 的 $L$ 系数 $m_L$ 在 $m\approx\breve x$、$\tilde y\approx0$、$\nu_o\approx0$ 一侧随 $c$ 增大而变小，$b$ 越大，变负得越晚：$b=\tfrac{11}{16}$ 时于 $c\approx0.3435$ 处变负（两份实现在 D 段最深的叶子都在这一侧附近，$c\approx0.34$，$w-1\approx0.05$），所以 E 至 G 段换成 $b=\tfrac{23}{32}$；这一侧 $m_L$ 在 $w=1$、$\nu_o=0$ 处对 $\breve x$ 的最小值，$b=\tfrac{23}{32}$ 时在 $c=0.36$、$0.365$ 上约为 $+0.011$、$-0.006$，$b=\tfrac{47}{64}$ 时在 $c=0.37$、$0.375$ 上约为 $+0.007$、$-0.010$，$b=\tfrac34$ 时在 $c=0.375$、$0.38$、$0.385$ 上约为 $+0.019$、$+0.002$、$-0.016$，$b=\tfrac{49}{64}$ 时在 $c=0.38$、$0.385$、$0.39$ 上约为 $+0.030$、$+0.012$、$-0.006$，$b=\tfrac{25}{32}$ 时在 $c=0.39$、$0.40$ 上约为 $+0.021$、$-0.015$，G 至 J2 各段的 $b$ 照此选取。另一方面窗口随 $c$ 变宽：$\breve s_{\max}$ 从 $c=\tfrac{38}{125}$ 的约 $0.1796$ 增到 $c=\tfrac38$ 的约 $0.3279$；G 至 J2 七段最难通过的叶子除了上面那一侧，还在大 $\breve s$ 的一角（$\hat x$ 贴着 $\sqrt w$，$\nu_o$ 接近 $-\breve s_{\max}$），例如 J2 段区域 1 第一片最深的通过叶子在 $c\approx0.375$、$w-1\approx0.033$、$\hat x\approx1.015$、$\varsigma\approx0.89$、$\psi\le0.0625$、$\theta_\perp\approx0.99$、$\nu_o\approx-0.32$。约 $0.3825$ 起卡住的是 $\breve s$ 的系数：在固定的 $c$ 上随机取区域 1 的点、再局部扰动，用证书在单点上的下界检查，$b=\tfrac{49}{64}$ 时 $c=0.38$ 上约 $8.6$ 万个不被丢弃的点都通过，$c=0.3825$ 上约 $3.4$ 万个中约 $3600$ 个不通过；在大 $\breve s$ 的一角（$w-1\approx0$，$\hat x\approx1$，$\varsigma\approx0.96$，$\psi\approx0$，$\breve s\approx0.35$）用四十位精度重算，确认了不被丢弃、也不通过的点，例如 $w-1=0$、$\hat x=0.995$、$\varsigma=0.9586$、$\psi=0.001$、$\theta_\perp=0.85$、$\nu_o=-0.346$，那里 $\breve s$ 的系数 $\mathrm{CS}^{(i)}_-\approx-0.39$，合并分子的下界 $\mathcal N_2\approx-0.136$。$[\tfrac38,0.38]$ 上没有运行证书。可达态的搜索没有到达这一角：证据 (e) 的两次搜索在 $c\le0.375$ 上找到的 $\breve s$ 最大约为 $0.11$ 与 $0.16$。所以给出更好的 $\breve s$ 上界可能是继续往上的路；这只是一个判断，没有验证。
- 第一组常数为什么只用到 $\tfrac15$。以下是在 $[\tfrac15,\tfrac{21}{100}]$ 上用第一组常数的计算，只是数值观察（`NUM`）。保持其余常数不变：$k=14$ 时标量系数的最小下界只有 $5\times10^{-5}$，$k=16$ 时 $\min_i\mathrm{BS}^{(i)}_+$ 的下界约为 $-0.28$（这两个数是精确有理端点的区间算术算出的下界）；另一方面，$k=14$、$16$ 时区域 1 的盒子不等式在某些点上的值为负，细分不能消除。两方面在 $c\approx0.2$ 相遇。卡住的是 $\breve s$ 的系数 $\mathrm{BS}^{(i)}_+$：$B_\perp$ 的代价 $c\,\mathsf z_{\max}\bar C_\perp$ 与偏角的储能代价 $\mathrm W^{(i)}_\tau$ 都用窗口里的最大值 $\alpha_{\max},\breve x_{\max},1/(1-2\breve s'_{\max})$ 整体估计，后者随 $k$ 线性增长。第二组常数把 $\breve s,\breve s'$ 的系数放进盒子逐盒计算，并改用 (M4)、引理 3′ 与耦合（第 6 节）。
- 证书对 $\nu_o$ 的下端敏感。把第一组第三段 $\nu_o$ 的范围取成更宽的 $[-0.0871,0]$ 时，区域 1 在 $c\approx0.2$ 附近有值为负的盒子（`NUM`）。本页用的下端 $-0.06949$ 低于 $-\breve s_{\max}(\tfrac15)\approx-0.06766$，覆盖了 (W7) 允许的全部 $\nu_o$，证书成立；但这一方向的余量不大。第二组常数 A、B 两段去掉耦合项后，两段的区域 1 都不能完成（第 7 节）。
