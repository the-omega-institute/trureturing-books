# J.5.17 扩展的五槽族：三个标架下 $U$ 的门槛恰为 $\tfrac15$ {#sec-klein64-extended-family}

[J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) 第 1 节证明了：五槽族里只用带符号置换的门时，$U<\tfrac15$ 的态第一份胜出，$\tfrac15$ 锐利；第 8 节的定理 U 对一般的态给出门槛 $U_c(c)<\tfrac15$，第 10 节猜想最好的门槛 $U_{\mathrm{best}}(c)$ 恰为 $\tfrac15$。前一条只管带符号置换的门：半整型的门把当拍的行换成两个半整标架之一，第二份被抹平，态就离开五槽族。本页问：对手可以用全部六十四个门时，五槽族的结论还剩多少？回答如下。给第二份其余三格添一个公共值 $\delta_\perp$，得到的五参数族恰是一个 $576$ 阶对称群的全部不变态，在三个顶点标架的一拍下都不变（第 1、2 节）。在这个族里，对每个 $0<c<1$、每个 $U_0<\tfrac15$ 的初态与三个标架的每一条序列（也就是每一条门序列），第一份胜出，$\operatorname{Tr}D_n/\operatorname{Tr}A_n\to0$（第 5 节的门槛定理）；$\tfrac15$ 不能改大：对每个 $c$ 都有 $U_0\downarrow\tfrac15$ 而永远不分胜负的态，$c<\tfrac12$ 时还有 $U_0\downarrow\tfrac15$ 而第二份胜出的态（第 6 节）。

证明的骨架：一般的态对这个群取平均之后，按“族内一拍加一个半正定的源项”演化（第 3 节）；族里有一个三个标架下都前向不变、其中第二份不胜出的区域（第 4 节）；$\delta_\perp\ge\delta$ 的一侧另行处理，区域里的收敛最后用一个势函数排除剩下的一种可能（第 5 节）。这个族里“全用轴标架”不总是对手的最优（第 7 节）。本页的结论只关于这个族里的初态，不能读成对一般的初态 $U_{\mathrm{best}}(c)=\tfrac15$（第 9 节）。

证据。第 1、2 节（群、与每一拍交换、不变的态、族内的一拍、一拍之后两份的迹），第 3 节的引理 1、源项的界与引理 2，第 4 节的引理 3，第 5 节的引理 4 与门槛定理（$c\in[\tfrac{455}{1024},\tfrac12]$ 一段的势函数参数除外），第 6 节不分胜负的例子与 $c<\tfrac12$ 时第二份胜出的例子，是手工推导；族内一拍的式子另由两套各自独立写成的程序从 $8\times8$ 的符号矩阵核对。第 5 节 $c\in[\tfrac{455}{1024},\tfrac12]$ 一段的势函数参数、第 6 节 $c\ge\tfrac12$ 在表中所列 $(c,t)$ 上的例子与第 7 节的反例是计算机辅助的证明（区间算术，不是形式验证，依赖分别写在那里）。第 8 节只是数值（`NUM`）。第 9 节“全用轴标架最优”一条是猜想。第 1 节首段、第 3 节引理 1 之后的一段与末一段、第 4 节末一段、第 7 节的机制段是解释，不是推导。用到的前文结论是：J.5 的「九个矩阵的方阵」第 2 条（三个顶点标架）、「随动坐标里的一拍」与结论 8 第 4 条证明里的八维随动坐标；J.5.13 第 1 节的五槽族与它的一拍、两条线与 $\Upsilon$、$\mathcal G_1$ 与 $\mathcal G_2$ 的前向不变（含 (ii) 的第二到第四步）、「$\mathcal G$ 有多大」第 1 条，第 3 节的「第二叶确实胜出」与「进入 $\mathfrak T$ 的内部就是第二份胜出」，第 8 节的定理 U 与它的证明 (i) 至 (vi)。全部结论都由 J.5 保留门标签的接法（`MODEL`）出发。

**记号。** 沿用 [J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)，含义不变：$c=1-\eta$，$D_\eta$，$\Theta$，门、带符号置换的门与半整型的门，随动坐标与当拍的行，三个顶点标架（「九个矩阵的方阵」：第 1 行是轴标架 $\{e_1,\dots,e_4\}$；第 2 行是偶的半整标架，由负号个数为偶数的四条半整线 $\tfrac12(1,1,1,1)$、$\tfrac12(1,1,-1,-1)$、$\tfrac12(1,-1,1,-1)$、$\tfrac12(1,-1,-1,1)$ 组成；第 3 行是奇的半整标架，由负号个数为奇数的四条组成；下文简称轴标架、偶标架、奇标架），在第 $f$ 行的标架上的去相干 $E_f$（J.5 记作 $E_a$；在八维上，它在两份各自的这个标架上去相干，跨份块整个乘以 $c$），结论 8 的 $A,D,B$（跟着换叶走，第一份是起初的 $A$）。沿用 J.5.13，含义不变：第 1 节的五槽族 $a,b,g,\delta$，$J_4$，$\mathbf 1$，$h=a+b$，$q=\delta/h$，$d=h-\delta$，$\chi=d+3(b-g)$，块 $W$ 与它的本征值 $\lambda_W\ge\lambda_W^-$、单位本征向量 $\upsilon$，斜率 $\varpi$，对称线与翻转的对称线，线上的坐标 $x=b/h$ 与一拍 $\Upsilon$，陷阱区域 $\mathfrak T$，$\mathcal G_1,\mathcal G_2,\mathcal G$，第七步的矩阵 $L(x)$；第 8 节的 $\Lambda,\gamma_2,U,\varsigma,\vartheta_c,\omega_c,U_c(c),d_j,\Sigma_2$ 与定理 U；$u_*$，$r_{\mathrm{best}}(c)$，$U_{\mathrm{best}}(c)$，族的临界比 $\varrho_{\mathrm{crit}}(c)$，五格等幅的纯态 $\psi=(\mathbf 1,\ e_1)$；“胜出”指较轻一份的权重趋于零。撇号表示一拍之后（未归一）的值，与 J.5.13 第 1 节相同；所以第二份其余三格的公共值记作 $\delta_\perp$，不记作 $\delta'$。本页另引入的记号只在本页有效，与 J.5、J.5.13、J.5.16 的同名字母无关：$\varepsilon=1-c$，$\mathfrak S,\mathfrak S_1,\mathfrak S_2$ 与 $\mathfrak S$ 的元素 $\sigma=\operatorname{diag}(\sigma_1,\sigma_2)$，$\hat{\mathbf 1}=\tfrac12\mathbf 1$，$\operatorname{avg}$，$\delta_\perp$，$\alpha=a+4b$ 与 $\beta=2g$（派生量），$h_2$，$q_\perp=\delta_\perp/h$，$O_1,O_2,O_3,O_4$，$\Delta_2$，$\tilde b,\tilde g,\tilde\delta,\tilde\delta_\perp,\tilde d,\tilde\chi,\tilde\alpha,\tilde a,\tilde\beta$（去相干之后、平方之前的值），族内的一拍 $F_f$，第 $f$ 行一拍之后的 $q$ 记作 $q'_{(f)}$，$\bar\rho,\mathring\rho,\mathcal Y_f,\tilde\lambda,o,K_k,\rho_n$，到 $\operatorname{span}\{\hat{\mathbf 1},e_1\}$ 的投影 $\Pi$，到最大本征空间的正交投影 $P_\Lambda$，$\rho_n$ 的一阶变化 $w$，区域 $\widehat{\mathcal G},\widehat{\mathcal G}_1,\widehat{\mathcal G}_2$，$\hat\vartheta_c$，$\lambda_d$，族里的态 $p$、极限点 $p^*$ 与它在线上的坐标 $x^*$，沉降论证里的 $\hat x$ 与 $\mu$，$s=cx$，$\bar x=(b+g)/(2h)$，势函数 $\mathcal P$ 与权函数 $\mathfrak p$，$\bar x_0,\kappa,\mathfrak r,k_d,k_\chi,\mathfrak q_c$，第 6 节的 $p_t$ 与 $t$，第 7 节的 $U_{\mathrm{lo}}$。

## 对称群与扩展的族

**为什么要扩展（解释）。** J.5.13 第 1 节的五槽族只在轴标架的一拍下不变：只用带符号置换的门时，随动坐标里当拍的一直是轴的那一行。当拍的行换成偶标架或奇标架时，第二份在那个标架里被抹平，$e_1$ 上的权重流到 $e_2,e_3,e_4$ 上。所以给第二份其余三格一个公共值 $\delta_\perp\ge0$：

$$
A=aI_4+bJ_4,\qquad B=g\,\mathbf 1e_1^{\!\top},\qquad D=\delta\,e_1e_1^{\!\top}+\delta_\perp\bigl(I_4-e_1e_1^{\!\top}\bigr).
$$

$\delta_\perp=0$ 就是五槽族。下面说明这五个参数不是凑出来的：它们恰是一个对称群的全部不变态，而这个群与随动坐标里三个标架的每一拍交换，所以三个标架的一拍都把这个族映回自己。

**对称群（手工推导）。** 记 $\mathfrak S_1$ 为第一份四个坐标的 $24$ 个置换；$\mathfrak S_2$ 为第二份上固定 $e_1$、对 $e_2,e_3,e_4$ 作置换并改变其中偶数个坐标的符号的 $24$ 个正交变换（$6$ 个置换乘以 $4$ 种改号）；$\mathfrak S=\mathfrak S_1\times\mathfrak S_2$ 按份作用在八维上，$\sigma=\operatorname{diag}(\sigma_1,\sigma_2)$，共 $576$ 个元素。$\mathfrak S_1$ 固定 $\hat{\mathbf 1}=\tfrac12\mathbf 1$，$\mathfrak S_2$ 固定 $e_1$。$\mathfrak S$ 的每个元素把三个顶点标架的线集各自映到自己：坐标置换把轴线换成轴线，把一条半整线换成负号个数相同的半整线；改变偶数个坐标的符号不改负号个数的奇偶，所以偶标架的线仍是偶标架的线（差一个整体符号），奇标架也一样。$\mathfrak S_2$ 不能取全部固定 $e_1$ 的带符号置换：只改一个坐标的符号会改变负号个数的奇偶，把偶标架与奇标架对调。

**与每一拍交换（手工推导）。** 若正交矩阵 $\sigma$ 把标架 $f$ 的线集映到自己，则 $\sigma$ 把这个标架的线上的投影换成同一标架的另一条线上的投影，所以在这个标架上取对角部分与 $\sigma$ 的共轭交换：$E_f(\sigma X\sigma^{\!\top})=\sigma E_f(X)\sigma^{\!\top}$。平方与共轭交换，迹不变，所以 $\Theta\circ E_f$ 也与 $\sigma$ 的共轭交换（$f=1,2,3$）。随动坐标里每一拍都是某个 $\Theta\circ E_f$（J.5「随动坐标里的一拍」，对整个八维的态成立，见 J.5 结论 8 第 4 条的证明），所以 $\mathfrak S$ 与随动坐标里的每一拍交换。这只在随动坐标里成立：原坐标里的门本身不与 $\mathfrak S$ 交换。数值核对：对 $576$ 个元素与三个标架，交换的误差不超过 $1.6\times10^{-14}$；把 $\mathfrak S_2$ 换成允许改一个符号的版本，偶标架确实被换成奇标架。

**不变的态恰是这个族（手工推导）。** $\mathfrak S$ 在第一份上是四个坐标的置换表示，分成 $\hat{\mathbf 1}$ 张成的平凡表示与 $\hat{\mathbf 1}^\perp$ 上的三维表示；在第二份上分成 $e_1$ 张成的平凡表示与 $e_1^\perp$ 上的三维表示（正四面体的全对称群在 $\mathbb R^3$ 上）。两个三维表示都只与标量交换；它们互不同构，因为 $\mathfrak S_1$ 在后者上平凡、在前者上不平凡，也都不同于平凡表示。由舒尔引理，与 $\mathfrak S$ 交换的实对称矩阵是：$\operatorname{span}\{\hat{\mathbf 1},e_1\}$ 上任意的 $2\times2$ 对称块，加上 $\hat{\mathbf 1}^\perp$ 与 $e_1^\perp$ 上各一个标量，共五个参数，正是上式。块就是 J.5.13 的 $W=\bigl(\begin{smallmatrix}\alpha&\beta\\\beta&\delta\end{smallmatrix}\bigr)$，其中 $\alpha=a+4b$、$\beta=2g$；两个标量是 $a$ 与 $\delta_\perp$。所以族里的态满足 $a\ge0$、$\delta_\perp\ge0$、$\alpha\ge0$、$\beta^2\le\alpha\delta$，本征值是 $a$（三重）、$\lambda_W$、$\lambda_W^-$ 与 $\delta_\perp$（三重），$\Lambda=\max(a,\lambda_W,\delta_\perp)$；两份的迹是 $\operatorname{Tr}A=4h$、$\operatorname{Tr}D=\delta+3\delta_\perp$。同理，与 $\mathfrak S$ 交换、分块对角的实反对称矩阵只有零（三维表示上只能是标量，反对称的标量是零），引理 2 要用到这一点。数值核对：不变的对称矩阵是 $5$ 维、分块对角的不变反对称矩阵是 $0$ 维，用逐元素平均与特征标公式两种方法求得。

记 $\operatorname{avg}X=\tfrac1{576}\sum_{\sigma\in\mathfrak S}\sigma X\sigma^{\!\top}$。$\mathfrak S$ 由正交矩阵组成，所以 $\operatorname{avg}$ 是在迹内积下到这个族的正交投影：$\bar\rho=\operatorname{avg}\rho$ 在族里，$\mathring\rho=\rho-\bar\rho$ 满足 $\operatorname{avg}\mathring\rho=0$，$\lVert\rho\rVert_F^2=\lVert\bar\rho\rVert_F^2+\lVert\mathring\rho\rVert_F^2$，$\lVert\bar\rho\rVert_F^2=\alpha^2+3a^2+2\beta^2+\delta^2+3\delta_\perp^2$。$\hat{\mathbf 1}$ 与 $e_1$ 被 $\mathfrak S$ 固定，所以 $\bar\rho$ 与 $\rho$ 的 $\langle\hat{\mathbf 1},\rho\hat{\mathbf 1}\rangle=\alpha$、$\langle\hat{\mathbf 1},Be_1\rangle=\beta$、$\langle e_1,De_1\rangle=\delta$ 与两份的迹都相同。再记 $h_2=\tfrac14(\delta+3\delta_\perp)$，它是 $D$ 在偶标架与奇标架里的每个对角元，就像 $h$ 是 $A$ 在轴标架里的每个对角元。

## 三个标架在族上的一拍

**哪一份被抹平（手工推导）。** 第一份所取的顶点线 $\hat{\mathbf 1}$ 是偶标架的一条线，第二份所取的 $e_1$ 是轴标架的一条线。若一份所取的线在当拍的标架里，这一份的块在这个标架里已是对角的（块在这条线与它的正交补上都是标量，而标架的其余三条线在正交补里），去相干不改动它；若不在，这个标架的四条线与那条线的内积平方都是 $\tfrac14$，块的四个对角元都相等，去相干把块换成 $c$ 倍的块加上 $1-c$ 倍的对角元乘以 $I_4$。所以，标架抹平某一份，当且仅当那一份所取的顶点线不在这个标架里：轴标架只抹平第一份，偶标架只抹平第二份，奇标架两份都抹平；跨份块在每个标架里都整个乘以 $c$。

**族内的一拍（手工推导，另用符号计算核对）。** 把去相干与平方拆成四个运算：$O_1$ 抹平第一份，$b\mapsto cb$（$h$ 不变，即 $\alpha,a\mapsto c\,\cdot+\varepsilon h$）；$O_2$：$g\mapsto cg$；$O_3$ 抹平第二份，$\delta\mapsto\delta-\Delta_2$、$\delta_\perp\mapsto\delta_\perp+\tfrac13\Delta_2$，$\Delta_2=\tfrac34\varepsilon(\delta-\delta_\perp)$（$h_2$ 不变，即 $\delta,\delta_\perp\mapsto c\,\cdot+\varepsilon h_2$）；$O_4$ 平方。$O_1,O_2,O_3$ 改动的参数互不相交，两两交换；在族上 $E_1=O_1O_2$，$E_2=O_3O_2$，$E_3=O_1O_2O_3$，三个标架的一拍是 $F_f=O_4\circ E_f$。去相干之后的参数是

| 当拍的标架 | $\tilde b$ | $\tilde g$ | $\tilde\delta$ | $\tilde\delta_\perp$ |
| --- | --- | --- | --- | --- |
| 轴标架（第 1 行） | $cb$ | $cg$ | $\delta$ | $\delta_\perp$ |
| 偶标架（第 2 行） | $b$ | $cg$ | $\delta-\Delta_2$ | $\delta_\perp+\tfrac13\Delta_2$ |
| 奇标架（第 3 行） | $cb$ | $cg$ | $\delta-\Delta_2$ | $\delta_\perp+\tfrac13\Delta_2$ |

（$h$ 不变），平方之后（未归一）

$$
h'=h^2+3\tilde b^2+\tilde g^2,\qquad b'=2h\tilde b+2\tilde b^2+\tilde g^2,\qquad g'=\tilde g\,(h+3\tilde b+\tilde\delta),\qquad \delta'=\tilde\delta^2+4\tilde g^2,\qquad \delta_\perp'=\tilde\delta_\perp^{\,2}.
$$

用 $(\alpha,a,\beta)$ 写，就是 $\alpha'=\tilde\alpha^2+\tilde\beta^2$、$a'=\tilde a^2$、$\beta'=\tilde\beta(\tilde\alpha+\tilde\delta)$，其中 $\tilde\alpha=h+3\tilde b$、$\tilde a=h-\tilde b$、$\tilde\beta=2\tilde g$。平方的式子就是 J.5.13 第 1 节第 2 条的一拍在 $c=1$ 时的样子，加上 $\delta_\perp'=\tilde\delta_\perp^{\,2}$（第二份在 $e_1^\perp$ 上是标量，不与别的块耦合）。轴标架的一拍对 $(h,b,g,\delta)$ 恰是 J.5.13 第 1 节第 2 条的一拍，与 $\delta_\perp$ 无关，$\delta_\perp$ 只是平方。各式里 $g$ 只以 $\tilde g^2$ 或 $\tilde g$ 的一次因子出现，所以把 $g$ 换成 $-g$ 与每一拍交换，下面一律取 $g\ge0$；$h+3\tilde b=\tilde\alpha\ge0$，所以 $g'\ge0$。两套各自独立写成的程序用符号计算从 $8\times8$ 矩阵推出三个标架的一拍，与上式逐项相同，并确认平方之后仍在族里。

**一拍之后两份的迹（手工推导）。** 未归一时第一份的迹是 $4h'=4(h^2+3\tilde b^2+\tilde g^2)$，第二份的是 $\tilde\delta^2+4\tilde g^2+3\tilde\delta_\perp^{\,2}$。抹平把一份的对角元拉向它们的平均，平方和不增，所以 $\operatorname{Tr}A'$ 在轴标架与奇标架下相等、不超过偶标架下的值，$\operatorname{Tr}D'$ 在偶标架与奇标架下相等、不超过轴标架下的值：只看一拍之后的权重之比，轴标架对第二份最有利。逐个参数比却不是这样：$g'$ 在偶标架下减去在轴标架下，等于 $\tfrac34c\varepsilon g\,(4b-\delta+\delta_\perp)$，所以 $4b>\delta-\delta_\perp$（即 $\alpha-a>\delta-\delta_\perp$）时偶标架留下的相干更大，所以按逐个参数排序来比较各标架的像行不通（第 9 节）。奇标架下减去轴标架下是 $\tfrac34c\varepsilon g\,(\delta_\perp-\delta)$，$\delta_\perp>\delta$ 时为正。相干在以后的拍里会把第二份往上带；第 7 节的反例第一拍用的正是奇标架，它说明这样的多拍效应确实能使轴标架不是对手的最优。

## 把一般的态平均到族上

**引理 1（方差恒等式；手工推导）。** 设 $\rho$ 是随动坐标里的任一个态，当拍的是第 $f$ 行，一拍之后的态是 $\rho_+=\Theta(E_f\rho)$。则

$$
\operatorname{avg}\rho_+=\frac{(E_f\bar\rho)^2+\mathcal Y_f}{\operatorname{Tr}(E_f\rho)^2},\qquad \mathcal Y_f=\operatorname{avg}\bigl((E_f\mathring\rho)^2\bigr)\succeq0 ,
$$

而 $\mathcal Y_f$ 在族里。所以平均之后的态按“族内的一拍 $(E_f\bar\rho)^2=O_4E_f\bar\rho$ 加上一个半正定的源项 $\mathcal Y_f$，再归一”演化。证明。由交换，$\sigma\rho_+\sigma^{\!\top}=\Theta\bigl(E_f(\sigma\rho\sigma^{\!\top})\bigr)$，而 $\operatorname{Tr}(E_f(\sigma\rho\sigma^{\!\top}))^2$ 与 $\sigma$ 无关；$E_f(\sigma\rho\sigma^{\!\top})=E_f\bar\rho+\sigma E_f(\mathring\rho)\sigma^{\!\top}$。平方展开，交叉项 $\{E_f\bar\rho,\ \sigma E_f(\mathring\rho)\sigma^{\!\top}\}$ 对 $\mathring\rho$ 是线性的，平均之后是 $\{E_f\bar\rho,\ E_f(\operatorname{avg}\mathring\rho)\}=0$；平方项 $\sigma(E_f\mathring\rho)^2\sigma^{\!\top}$ 平均之后是 $\mathcal Y_f$，它是半正定矩阵的平均，被 $\mathfrak S$ 共轭不变，所以在族里。数值核对：$300$ 条轨道（随机的秩、$c$ 与三选一的标架）共 $3600$ 拍，恒等式的误差不超过 $7.1\times10^{-15}$；去掉源项的版本偏差 $0.22$。另一套程序在 $1200$ 拍上得到的误差不超过 $3.2\times10^{-14}$。

交叉项消失而源项不消失，原因同“方差不等于均值的平方”：平均是线性的，交叉项对族外部分 $\mathring\rho$ 是一次的，平均掉了；平方项是二次的，平均不掉。例如一个纯态 $\rho=vv^{\!\top}$，$v$ 在第一份里的部分不平行于 $\hat{\mathbf 1}$：它的平均 $\bar\rho$ 是族里一个混合的态，而真实的轨道仍是近纯的，两条轨道之差全部记在源项里。

**源项的界（手工推导）。** 写 $\mathring\rho=\bigl(\begin{smallmatrix}\mathring A&\mathring B\\\mathring B^{\!\top}&\mathring D\end{smallmatrix}\bigr)$，则 $E_f\mathring\rho=\bigl(\begin{smallmatrix}E_f\mathring A&c\mathring B\\c\mathring B^{\!\top}&E_f\mathring D\end{smallmatrix}\bigr)$（这里 $E_f$ 作用在一份的四维上）。

1. $0\preceq\mathcal Y_f\preceq\tilde\lambda\,E_f\bar\rho-(E_f\bar\rho)^2$，$\tilde\lambda=\lambda_{\max}(E_f\rho)\le\Lambda$。证明：$(E_f\rho)^2\preceq\tilde\lambda\,E_f\rho$，对 $\sigma$ 平均，$\tilde\lambda$ 与 $\sigma$ 无关；$E_f=c\,\mathrm{id}+(1-c)\cdot$（取对角部分）把单位阵映到单位阵、保持半正定，所以 $\tilde\lambda\le\Lambda$。
2. $\operatorname{Tr}\mathcal Y_f=\lVert E_f\mathring\rho\rVert_F^2$，它在 $c^2\lVert\mathring\rho\rVert_F^2$ 与 $\lVert\mathring\rho\rVert_F^2$ 之间（$E_f$ 保持标架里的对角元、把其余的元乘以 $c$），而 $\lVert\mathring\rho\rVert_F^2=\operatorname{Tr}\rho^2-\lVert\bar\rho\rVert_F^2$。所以源项是离族距离的二次量。
3. 源项在两份上的迹是 $\lVert E_f\mathring A\rVert_F^2+c^2\lVert\mathring B\rVert_F^2$ 与 $\lVert E_f\mathring D\rVert_F^2+c^2\lVert\mathring B\rVert_F^2$：跨份部分给两份加同样多，所以它对两份的迹之差没有贡献，对迹之比总是使领先的一份吃亏。另有 $c^2\lVert\mathring B\rVert_F^2\le c^2\bigl(\Lambda\min(\operatorname{Tr}A,\operatorname{Tr}D)-\beta^2\bigr)$（由 $B=A^{1/2}KD^{1/2}$、$\lVert K\rVert\le1$）。

数值核对：三条在 $3600$ 拍上都没有违反，第 1 条的最小余量是 $-7\times10^{-20}$（舍入）；第 2 条的比值落在 $[c^2,1]$ 里。

**引理 2（族外与标架的偏离没有一阶项；手工推导）。** 设 $\bar\rho$ 在族里，$f_1,\dots,f_n$ 是一列行。把第 $k$ 拍的标架换成 $e^{K_k}f_k$，$K_k$ 是分块对角的实反对称矩阵（两份各转一个小转动；标架的连续偏离就这样表述），记 $\rho_n(\rho;K_1,\dots,K_n)$ 为从 $\rho$ 出发 $n$ 拍之后的态（以迹归一）。设 $o$ 是态的一个在 $\mathfrak S$ 的共轭下不变的函数，在 $\rho_n(\bar\rho;0)$ 处可微：例如第二份的权重与权重之比；那里最大本征值单重时，也包括 $\gamma_2$ 与 $U$。则对每个 $\operatorname{avg}\mathring\rho=0$ 的 $\mathring\rho$ 与每组 $K_k$，$o\circ\rho_n$ 在 $(\bar\rho;0)$ 处沿 $(\mathring\rho;K_1,\dots,K_n)$ 的方向导数为零。这对每个 $0<c\le1$、族里的每一点与每一列行都成立，不要求在对称线上。

证明。$E_{e^Kf}(X)=e^KE_f(e^{-K}Xe^K)e^{-K}$。对 $\sigma\in\mathfrak S$，$\sigma$ 保持 $f$ 的线集，所以 $\sigma E_{e^Kf}(X)\sigma^{\!\top}=E_{e^{\sigma K\sigma^{\!\top}}f}(\sigma X\sigma^{\!\top})$，于是 $\rho_n(\sigma\rho\sigma^{\!\top};\sigma K_k\sigma^{\!\top})=\sigma\,\rho_n(\rho;K_k)\,\sigma^{\!\top}$，$o\circ\rho_n$ 在 $\mathfrak S$ 对 $(\rho;K_1,\dots,K_n)$ 的联合作用下不变。$(\bar\rho;0)$ 是这个作用的不动点，所以那里的微分是一个不变的线性函数，它在一个方向上的值等于在这个方向的平均上的值：$(\operatorname{avg}\mathring\rho;\operatorname{avg}K_1,\dots)=(0;0,\dots)$，因为分块对角的不变反对称矩阵只有零。∎

所以在族的附近，标架的任何连续偏离都没有一阶项，态的偏离只剩族内方向的一阶项；二阶项一般不为零。纯态 $\psi$ 的切向 $\psi u^{\!\top}+u\psi^{\!\top}$ 的平均是 $\psi(\Pi u)^{\!\top}+(\Pi u)\psi^{\!\top}$（$\Pi$ 是到 $\operatorname{span}\{\hat{\mathbf 1},e_1\}$ 的投影），所以 $u\perp\operatorname{span}\{\hat{\mathbf 1},e_1\}$ 恰是族外的方向。最大本征值不单重时（在族里，即 $\lambda_W\le\max(a,\delta_\perp)$），$U$ 在那里不可微，族外的偏离可以有不为零的单侧一阶项，但它不为正：由等变性，$\rho_n$ 的一阶变化 $w$ 仍满足 $\operatorname{avg}w=0$；记 $P_\Lambda$ 为到最大本征空间的正交投影，最大本征空间被 $\mathfrak S$ 保持，所以 $w$ 压到它上面的迹是 $\operatorname{Tr}(P_\Lambda w)=\operatorname{Tr}(P_\Lambda\,\operatorname{avg}w)=0$，所以 $\Lambda$ 的单侧一阶增量不小于零，而 $\operatorname{Tr}D$ 的一阶变化是 $w$ 在第二份上的迹，为零；于是 $U$ 的单侧一阶项不大于零。数值核对：一般的族内点与 $\psi$ 上，$c=0.3,\ 0.7,\ 0.9$，随机的四拍标架序列，族外的态偏离与标架偏离的一阶中心差商随步长的平方下降；族内方向的对照与不被 $\mathfrak S$ 保持的基点的对照都有不随步长变的一阶项；$\Lambda$ 三重的点上，三个族外方向的单侧差商都是负的，不随步长变。

**这个约化给不出一般的态的门槛（解释）。** 只知道 $\bar\rho$ 与 $\Lambda$ 时，源项最好的界是上面第 1 条，它允许一拍之后的块从 $(E_f\bar\rho)^2$ 变到 $\tilde\lambda E_f\bar\rho$，即把“平方”换成“乘以 $\Lambda$”。这与定理 U 的证明 (i) 用的 $\rho^2\preceq\Lambda\rho$ 是同一条信息：在 $\bar\rho$ 上用它，得到的仍是定理 U 型的一拍界，门槛停在 $U_c(c)$。约化提供的是结构（族外一阶为零、跨份部分对两份相等、源项是离族距离的二次量），不是另一条不等式。第 8 节的数值说明，源项可以把一拍之后的权重之比压低两成以上，所以要用这个约化比较一般的态与族里的态，单拍的偏序做不到，需要多拍的论证。

## 前向不变的区域

**$\{\delta_\perp\le\delta\}$ 前向不变（手工推导）。** 轴标架下 $\delta_\perp'=\delta_\perp^2\le\delta^2\le\delta^2+4c^2g^2=\delta'$；偶标架与奇标架下 $\tilde\delta-\tilde\delta_\perp=\delta-\delta_\perp-\tfrac43\Delta_2=c(\delta-\delta_\perp)\ge0$，所以 $\delta'\ge\tilde\delta^2\ge\tilde\delta_\perp^{\,2}=\delta_\perp'$。五槽族（$\delta_\perp=0$）在它里面。

**引理 3（手工推导）。** 记

$$
\widehat{\mathcal G}_i=\mathcal G_i\cap\{0\le\delta_\perp\le\delta\}\quad(i=1,2),\qquad \widehat{\mathcal G}=\widehat{\mathcal G}_1\cup\widehat{\mathcal G}_2 ,
$$

$\mathcal G_1,\mathcal G_2$ 是 J.5.13 第 1 节的区域，只看 $(h,b,g,\delta)$。设 $0<c\le1$。$\widehat{\mathcal G}_1$ 与 $\widehat{\mathcal G}_2$ 在三个标架的一拍下各自前向不变；$\widehat{\mathcal G}$ 里 $\operatorname{Tr}D=\delta+3\delta_\perp\le4\delta\le4h=\operatorname{Tr}A$，第二份不胜出。族里 $U<\tfrac15$ 而 $\delta_\perp\le\delta$ 的态都在 $\widehat{\mathcal G}$ 里。

证明。逐个运算证明保持 $\widehat{\mathcal G}_i$ 的不等式。(1) $O_2$：$g$ 变小，$d$ 不变，$\chi$ 变大，$g^2\le\lvert b\rvert(a-\delta)$ 仍成立。(2) $O_1O_2$：$h,\delta,\delta_\perp$ 不变，所以 $d$ 不变，$\tilde\chi=d+3c(b-g)=c\chi+\varepsilon d\ge0$；$\mathcal G_2$ 里 $\tilde b=cb\le0$，$\tilde a=h-cb$ 正是 J.5.13「$\mathcal G_2$ 前向不变」证明里的 $a_c$，由 $W\preceq aI_2$ 与 $\delta\le h$，$\tilde W=cW+\varepsilon\operatorname{diag}(h,\delta)\preceq a_cI_2$。(3) $O_3$ 单独：$\delta_\perp\le\delta$ 推出 $\tilde\delta\le\delta$ 与 $\tilde\delta-\tilde\delta_\perp=c(\delta-\delta_\perp)\ge0$，$\tilde\delta_\perp\ge0$；于是 $\tilde d\ge d$，$\tilde\chi=\chi+\Delta_2\ge\chi$；$\mathcal G_2$ 里 $b$ 不变，$\tilde\delta\le\delta\le h$，$aI_2-\tilde W$ 的对角元是 $-4b$ 与 $a-\tilde\delta\ge a-\delta$，行列式 $-4b(a-\tilde\delta)-4g^2\ge-4b(a-\delta)-4g^2\ge0$。(4) $O_4$，作用在族里的态上：它是 J.5.13 第 1 节的一拍在 $c=1$ 时的样子，那里 $\mathcal G_1$ 前向不变的 (i) 与 $\mathcal G_2$ 前向不变都对 $0<c\le1$ 成立，所以保持 $\mathcal G_1$、$\mathcal G_2$；$\delta_\perp$ 变成 $\delta_\perp^2\le\delta^2\le\delta^2+4g^2$。三个标架的一拍于是分解为 $F_1=O_4\circ(O_1O_2)$，$F_2=O_4\circ O_3\circ O_2$，$F_3=O_4\circ(O_1O_2)\circ O_3$；单独的 $O_1$ 会破坏 $\mathcal G_1$（$c\chi+\varepsilon(d-3g)$ 可以为负），所以奇标架必须这样拆，不能拆成 $O_1$ 与 $O_3O_2$。中间的态 $O_3(p)$ 不一定半正定，但 (2)、(3) 只用到区域的不等式；(4) 的输入是 $E_f(p)$，它是态。最后一句：$\delta_\perp\le\delta\le\lambda_W$，所以 $\Lambda=\max(a,\lambda_W)$ 就是五槽部分 $(h,b,g,\delta)$ 的最大本征值，五槽部分的 $\delta/\Lambda\le U<\tfrac15$，由 J.5.13「$\mathcal G$ 有多大」第 1 条，它在 $\mathcal G$ 里。∎

数值核对：一套程序在 $8\times10^4$ 个区域里的样本（偏向边界）上，(1)、(2)、(4) 与三个标架的一拍都没有违反；另一套各自独立写成，在 $35132$ 个样本上三个标架的一拍都没有违反，单独的 $O_3$ 在 $41912$ 个样本上也没有；$U<\tfrac15$、$\delta_\perp\le\delta$ 的样本全在 $\widehat{\mathcal G}$ 里；单独的 $O_1$ 在 $41887$ 个样本里有 $14471$ 次把态带出区域。

**为什么必须有 $\delta_\perp\le\delta$（解释）。** 抹平第二份把 $\delta$ 与 $\delta_\perp$ 拉向它们的平均 $h_2$。$\delta\ge\delta_\perp$ 时它让与 $\hat{\mathbf 1}$ 相干的那一格 $\delta$ 变小，对第一份有利；$\delta<\delta_\perp$ 时它让那一格变大，相干随之把第二份抬上来。所以去掉 $\delta_\perp\le\delta$，$O_3O_2$ 会把 $\mathcal G_1$ 里的态带出去（数值：$15429$ 次里 $5159$ 次），而在另一侧，用奇标架确实能翻转胜负（第 7 节）。

## 门槛定理

**门槛定理（手工推导；$c\in[\tfrac{455}{1024},\tfrac12]$ 一段的势函数参数是计算机辅助的证明）。** 设 $0<c<1$，初态在扩展的五槽族里，$U_0=\operatorname{Tr}D_0/\Lambda_0<\tfrac15$（$\Lambda_0$ 取整个八维的态）。则对三个标架的每一条序列 $f_1,f_2,\dots$，$\operatorname{Tr}D_n/\operatorname{Tr}A_n\to0$：第一份胜出。在随动坐标里，每一条门序列给出一条行的序列，每一条行的序列也都能由门实现（J.5「随动坐标里的一拍」：当拍的行每拍以正的概率换到任一行），而族在三个标架的一拍下不变、没有源项，整条轨道都在族里；所以“每一条标架序列”就是“每一条门序列”。

证明是反证，分四步：第一步处理 $\delta_\perp\ge\delta$ 的一侧，说明轨道或者在这一侧第一份胜出，或者带着 $q<1$ 进入引理 3 的 $\widehat{\mathcal G}$；第二步说明 $\widehat{\mathcal G}_2$ 里 $q_n$ 按几何级数趋于零；第三步说明 $\widehat{\mathcal G}_1$ 里要么 $q_n\to0$，要么 $q_n\to1$；第四步用一个势函数排除 $q_n\to1$。$\widehat{\mathcal G}_1$ 与 $\widehat{\mathcal G}_2$ 各自前向不变，轨道一直留在它进入的那一片里（两片都在时任取一片）。$\widehat{\mathcal G}$ 里 $\operatorname{Tr}D/\operatorname{Tr}A\le q$，所以 $q_n\to0$ 就是第一份胜出。$\widehat{\mathcal G}_2$ 与 $\delta_\perp\ge\delta$ 一侧有显式的速率，$\widehat{\mathcal G}_1$ 里第四步是反证，不给速率。

**引理 4（$\delta_\perp\ge\delta$ 一侧的一拍压缩；手工推导）。** 设 $\tfrac{103}{703}<c<1$，族里的态满足 $\delta_\perp\ge\delta$、$U<\tfrac15$。则三个标架中任一个的一拍之后

$$
U'\le\hat\vartheta_c(U)\,U,\qquad \hat\vartheta_c(U)=\frac{c^2+(1-c^2)\,U/3}{\bigl(c+(1-c)\bigl(\tfrac14(1-U)^2+\tfrac13U^2\bigr)\bigr)^2}\le\hat\vartheta_c(\tfrac15)<1 .
$$

证明。照定理 U 的证明 (i) 至 (v)，只改一处：第二份在当拍标架里的四个对角元，轴标架里是 $(\delta,\delta_\perp,\delta_\perp,\delta_\perp)$，偶标架与奇标架里都是 $h_2$；$\delta\le\delta_\perp$ 推出它们都不超过 $\delta_\perp$，而 $3\delta_\perp\le\operatorname{Tr}D=U\Lambda$，所以 $\max_jd_j\le\tfrac13U$，$\Sigma_2\le(\max_jd_j)\sum_jd_j\le\tfrac13U^2$。(v) 说明那里的界对 $\Sigma_2$ 递增，它的条件 $\tfrac14(1-U)^2\ge\Sigma_2$ 在更小的上界下照样成立，代入 $\tfrac13U^2$ 即得。$\hat\vartheta_c$ 的分子对 $U$ 递增，分母的底数对 $U$ 的导数是 $(1-c)(\tfrac76U-\tfrac12)<0$，所以 $\hat\vartheta_c$ 在 $[0,\tfrac15]$ 上递增；$\hat\vartheta_c(\tfrac15)<1$ 当且仅当 $\bigl(c+\tfrac{13}{75}(1-c)\bigr)^2-\bigl(c^2+\tfrac{1-c^2}{15}\bigr)=\tfrac2{5625}(1-c)(703c-103)>0$。$\tfrac{103}{703}=0.14651\ldots$。∎ 这一步只对族里的态成立（用到第二份对角元的形状）；一套程序逐环检验：$\Sigma_2/(\tfrac13U^2)$ 最大到 $0.9997$，把 $\tfrac13$ 改成 $\tfrac14$ 的版本被打破，所以常数 $\tfrac13$ 不能改小；另一套只检验了一拍的总界 $U'\le\hat\vartheta_c(U)U$，没有违反。但这项检验不灵敏（把 $\tfrac13$ 改成 $\tfrac15$ 的版本也没有被打破），这一步的可信度来自证明。

**第一步：$\delta_\perp\ge\delta$ 的一侧。** (a) 族里 $U<\tfrac15$ 的态都有 $q<1$ 与 $q_\perp<\tfrac4{15}$。若 $\Lambda=\delta_\perp$，则 $U\ge3$；所以 $\Lambda=\max(a,\lambda_W)\le\max(\tfrac43h,\ \alpha+\delta)\le4h+\delta$（$\alpha=h+3b\ge0$ 给出 $a=h-b\le\tfrac43h$，$a\ge0$ 给出 $\alpha\le4h$），而 $5(\delta+3\delta_\perp)<\Lambda$ 给出 $4\delta+15\delta_\perp<4h$。(b) 一拍之前 $\delta_\perp\ge\delta$ 时 $q_\perp'\le q_\perp^2$：轴标架下 $\delta_\perp'=\delta_\perp^2$；偶标架与奇标架下 $\tilde\delta_\perp=c\delta_\perp+\varepsilon h_2\le\delta_\perp$（$h_2\le\delta_\perp$），所以 $\delta_\perp'\le\delta_\perp^2$；三个标架都有 $h'\ge h^2$。所以若轨道永远留在这一侧，$\operatorname{Tr}D_n/\operatorname{Tr}A_n=(\delta_n+3\delta_{\perp,n})/(4h_n)\le q_{\perp,n}\le q_{\perp,0}^{2^n}\to0$，第一份胜出。(c) 否则设 $n\ge1$ 是第一次 $\delta_{\perp,n}\le\delta_n$ 的拍（初态已有 $\delta_\perp\le\delta$ 时由引理 3 直接进入 $\widehat{\mathcal G}$）。这一拍之前的态在这一侧，$q_\perp\le q_{\perp,0}<\tfrac4{15}$，$\tilde\delta\le\delta_\perp=q_\perp h$，$\beta^2\le\alpha\delta\le4q_\perp h^2$；这一拍之后 $\delta_n=\tilde\delta^2+c^2\beta^2$，$h_n\ge h^2+\tfrac14c^2\beta^2$。右边对 $\beta^2$ 递增，所以

$$
q_n\le\frac{q_\perp^2+4c^2q_\perp}{1+c^2q_\perp}.
$$

它小于 $\tfrac15$ 当且仅当 $c^2<(1-5q_\perp^2)/(19q_\perp)$；右端对 $q_\perp$ 递减，在 $q_\perp=\tfrac4{15}$ 处是 $\tfrac{29}{228}$，所以 $c\le\sqrt{29/228}=0.35664\ldots$ 时 $q_n<\tfrac15$。五槽部分的最大本征值 $\max(a,\lambda_W)\ge\max(a,\alpha)\ge h$，所以五槽部分的 $\delta/\max(a,\lambda_W)\le q_n<\tfrac15$，由 J.5.13「$\mathcal G$ 有多大」第 1 条它在 $\mathcal G$ 里，连同 $\delta_{\perp,n}\le\delta_n$，态在 $\widehat{\mathcal G}$ 里。$c>\tfrac{103}{703}$ 时改用引理 4：在这一侧 $U$ 每拍至少乘以 $\hat\vartheta_c(\tfrac15)<1$，离开的那一拍之后仍有 $U<\tfrac15$，由引理 3 进入 $\widehat{\mathcal G}$。两段 $c$ 重叠（$\tfrac{103}{703}<0.147<0.356<\sqrt{29/228}$），合起来覆盖 $(0,1)$。进入时由 (a) 或 $q_n<\tfrac15$，$q<1$。小的 $c$ 不能只用引理 4：例如 $\alpha=1$、$a=\beta=\delta=0$、$\delta_\perp=\tfrac13U$，轴标架一拍之后 $U'=U^2/\bigl(3(c+\tfrac14\varepsilon)^2\bigr)$，$c\to0$ 时 $U'/U\to\tfrac{16}3U$，$U$ 接近 $\tfrac15$ 时大于 $1$。

**第二步：$\widehat{\mathcal G}_2$ 的一片。** 轴标架对 $(h,b,g,\delta)$ 的一拍就是五槽族的一拍，所以 J.5.13「$\mathcal G_2$ 前向不变」给出 $q'_{(1)}\le q\bigl(1-\tfrac12(1-c^2)(1-q)\bigr)$，$q'_{(f)}$ 指用第 $f$ 行一拍之后的 $q$。另两个标架与它比：偶标架下 $h'=h^2+3b^2+c^2g^2$ 不小于轴标架下的 $h^2+3c^2b^2+c^2g^2$，奇标架下两者相等；两者的 $\delta'=\tilde\delta^2+4c^2g^2$ 都不超过轴标架下的 $\delta^2+4c^2g^2$，因为 $0\le\tilde\delta\le\delta$。所以三个标架都有 $q'\le q\bigl(1-\tfrac12(1-c^2)(1-q)\bigr)$。进入时 $q<1$，所以 $q_n$ 按几何级数趋于零。

**第三步：$\widehat{\mathcal G}_1$ 的一片上的二分。** 设 $g>0$（$g=0$ 时 $\varpi=0$，此后 $g$ 一直为零）。去相干之后的块 $\tilde W$ 在轴标架下是 $cW+\varepsilon\operatorname{diag}(h,\delta)$，在奇标架下再减去 $\Delta_2e_2e_2^{\!\top}$，在偶标架下是 $cW+\varepsilon\operatorname{diag}(\alpha,\delta)-\Delta_2e_2e_2^{\!\top}$（$e_2$ 指这个二维块的第二个坐标）。平方不改本征向量，所以 $\varpi'=2cg/(\lambda_{\tilde W}-\tilde\delta)$。用 $\upsilon$ 作瑞利商：轴标架 $\lambda_{\tilde W}-\tilde\delta\ge c(\lambda_W-\delta)+\varepsilon\upsilon_1^2d$；奇标架在此之上多 $\Delta_2(1-\upsilon_2^2)\ge0$；偶标架 $\lambda_{\tilde W}-\tilde\delta\ge c(\lambda_W-\delta)+\varepsilon\upsilon_1^2(\alpha-\delta)+\Delta_2\upsilon_1^2$，而 $\chi\ge0$ 给出 $\beta\le\tfrac23(\alpha-\delta)$，于是 $\lambda_W-\delta\le\tfrac43(\alpha-\delta)$。J.5.13 第 1 节第二步给出 $\upsilon_1^2\ge\tfrac45$ 与 $\lambda_W-\delta\le4h$。合起来，三个标架都有

$$
\varpi'\ \le\ \frac{\varpi}{1+(1-c)(1-q)/(5c)} .
$$

又 $h'\ge h^2$、$\delta'\le\delta^2+4c^2g^2$、$2g=\varpi(\lambda_W-\delta)\le4h\varpi$，所以三个标架都有 $q'\le q^2+16c^2\varpi^2$。J.5.13 第 1 节第四步只用到这两条对每个标架一致成立的界，所以在混用标架时逐字成立：若 $\liminf q_n<1$，则 $q_n\to0$。否则 $q_n\to1$（$\widehat{\mathcal G}_1$ 里 $q\le1$），第四步排除它。

**第四步：排除 $q_n\to1$。** (i) 精确的一拍。由族内一拍的式子，

$$
d'=(h+\tilde\delta)\,\tilde d+3(\tilde b^2-\tilde g^2),\qquad \chi'=(h+\tilde\delta+3\tilde b)\,\tilde\chi,\qquad \tilde d=h-\tilde\delta,\quad \tilde\chi=\tilde d+3(\tilde b-\tilde g).
$$

去相干对 $(d,\chi)$ 的作用：轴标架 $\tilde d=d$、$\tilde\chi=c\chi+\varepsilon d$；奇标架 $\tilde d=d+\Delta_2$、$\tilde\chi=c\chi+\varepsilon d+\Delta_2$；偶标架 $\tilde d=d+\Delta_2$、$\tilde\chi=\chi+\Delta_2+3\varepsilon g$。在 $\widehat{\mathcal G}_1$ 里 $\Delta_2\ge0$，所以 $\tilde d,\tilde\chi\ge0$。由此 $d'\ge\lambda_d\tilde d+(\tilde b+\tilde g)_+\tilde\chi$，$\lambda_d=h+\tilde\delta-\lvert\tilde b+\tilde g\rvert$：$\tilde b+\tilde g\ge0$ 时把 $3(\tilde b-\tilde g)=\tilde\chi-\tilde d$ 代入得等式；否则 $\lvert\tilde b\rvert>\tilde g$，第二项非负。(ii) 正性。$(d,\chi)\ne(0,0)$ 一拍之后保持：轴标架与奇标架下 $\tilde\chi\ge c\chi+\varepsilon d>0$，而 $\tilde\chi>0$ 推出 $h+3\tilde b>\tilde\delta+3\tilde g\ge0$，所以 $\chi'>0$；偶标架下若 $\tilde\chi=0$，则 $\chi=\Delta_2=g=0$、$d>0$，此时 $d'\ge(h+\delta)d>0$。$d=0<\chi$ 推出 $d'>0$：三个标架的 $d'$ 依次是 $3c^2(b^2-g^2)$、$(h^2-\tilde\delta^2)+3b^2-3c^2g^2$（偶）、$(h^2-\tilde\delta^2)+3c^2(b^2-g^2)$（奇），而 $b>g\ge0$。所以 $d_n$ 不会连续两拍为零。

(iii) 极限点。以 $h=1$ 归一，$\widehat{\mathcal G}_1$ 里的态由 $(b,g,\delta,\delta_\perp)$ 描述，落在 $[-\tfrac13,1]\times[0,1]\times[0,1]^2$ 的一个闭子集里；三个归一的一拍在其上连续（$h'\ge h^2=1$）。设 $q_n\to1$，则每个极限点都有 $d=0$。取一个子列，使其上当拍的标架固定为 $f$（三个标架里总有一个出现无穷多次）而态收敛到 $p^*$；沿同一子列，下一拍的态收敛到 $F_f(p^*)$，它也是极限点，也有 $d=0$。先看 $\chi$：若 $p^*$ 的 $\chi>0$，由 (ii) $F_f(p^*)$ 的 $d>0$，矛盾；所以 $p^*$ 上 $d=\chi=0$，即 $\delta=h$、$b=g$，$p^*$ 在对称线上，记 $x^*=b/h$。再在 $b=g$、$d=0$ 处用 (i) 的一般式子：$d'$ 在轴标架下是 $0$，在奇标架下是 $(h+\tilde\delta)\Delta_2$，在偶标架下是 $(h+\tilde\delta)\Delta_2+3(1-c^2)x^{*2}$。$d'=0$ 于是给出：$f$ 是轴标架时 $p^*$ 可以是线上任一点（$\delta_\perp$ 任意）；$f$ 是奇标架时还要 $\delta_\perp=\delta$；$f$ 是偶标架时只能是平点 $x^*=0$、$\delta_\perp=\delta=1$。称这样的 $(p^*,f)$ 为容许的一对。由紧性，$(d_n,\chi_n)/h_n\to0$。

(iv) 势函数。取 $\mathcal P(p)=\bigl(d+\mathfrak p(\bar x)\,\chi\bigr)/h$，$\bar x=(b+g)/(2h)$（线上就是 $x$），权函数 $\mathfrak p$ 取三种之一：$\mathfrak p\equiv0$；$\mathfrak p\equiv\kappa$；$\mathfrak p(\bar x)=\kappa(\bar x-\bar x_0)_+$，$\bar x_0>0$。把 (i) 的下界与 $(\tilde d,\tilde\chi)$ 的式子代入，丢掉非负的 $\Delta_2$ 与 $3\varepsilon g$ 项，以 $h=1$ 得 $\mathcal P(F_fp)\ge k^f_d(p)\,d+k^f_\chi(p)\,\chi$，两个系数非负，在线旁连续（线上 $\lambda_d=2-2cx\ge2-2c>0$）。在容许的一对上，轴标架（以及 $\delta_\perp=\delta$ 处的奇标架）的系数是

$$
k_d(x)=\frac{2-2c^2x+\mathfrak p(\Upsilon(x))\,(1-c)(2+3cx)}{1+4c^2x^2},\qquad k_\chi(x)=\frac{2c^2x+\mathfrak p(\Upsilon(x))\,c\,(2+3cx)}{1+4c^2x^2},
$$

也就是行向量 $\bigl(1,\ \mathfrak p(\Upsilon(x))\bigr)$ 左乘 J.5.13 第 1 节第七步的 $L(x)/(1+4c^2x^2)$；偶标架在平点的系数是 $\bigl(2,\ 2\mathfrak p(0)\bigr)$。对称线上的两个条件是：(1) $k_d(x)>1$ 对一切 $x\in[0,1]$；(2) $k_\chi(x)>\mathfrak p(x)$ 对 $\mathfrak p(x)>0$ 的 $x$。设它们成立。紧性给出 $1<\mathfrak r<2$，使线上 $k_d>\mathfrak r$，且 $\mathfrak p(x)>0$ 处 $k_\chi>\mathfrak r\,\mathfrak p(x)$（$\bar x_0$ 旁 $k_\chi\ge2c^2\bar x_0/(1+4c^2\bar x_0^2)>0$ 而 $\mathfrak p\to0$）。于是每个容许的一对 $(p^*,f)$ 有一个邻域，其中 $\mathcal P(F_fp)\ge\mathfrak r\,\mathcal P(p)$：$\mathfrak p(x^*)>0$ 时由连续性；$x^*<\bar x_0$ 时邻域里 $\mathfrak p=0$；$x^*=\bar x_0$ 时 $k_\chi(\bar x_0)>0$ 而 $\mathfrak p\to0$；平点上偶标架的两个系数都是 $\mathcal P$ 的相应系数的 $2$ 倍（$\mathfrak p\equiv\kappa$ 时是 $(2,2\kappa)$ 对 $(1,\kappa)$，$\mathfrak p\equiv0$ 或 $\bar x_0>0$ 时平点旁 $\mathcal P=d/h$），而 $2>\mathfrak r$。若有无穷多个 $n$ 使 $\mathcal P_{n+1}<\mathfrak r\,\mathcal P_n$，在这些 $n$ 里取当拍标架固定、态收敛的子列，由 (iii) 它的极限连同标架是容许的一对，$n$ 足够大时态在上述邻域里，矛盾。所以 $n$ 足够大时 $\mathcal P_{n+1}\ge\mathfrak r\,\mathcal P_n$。由 (ii)，其后某一拍 $d_n>0$，于是 $\mathcal P_n>0$，此后至少按 $\mathfrak r^n$ 增长；但 $\mathcal P\le1+4\kappa$（$d\le h$，$\chi\le\alpha\le4h$），由 (iii) 甚至 $\mathcal P_n\to0$，矛盾。所以 $q_n\to1$ 不可能。

(v) 每个 $c$ 都有势函数。

- $0<c<\tfrac49$（手工推导）：$\mathfrak p\equiv0$。这时 $\Upsilon(x)<x$ 于 $(0,1]$：$\Upsilon(x)-x$ 与 $-x\,\mathfrak q_c(x)$ 同号，$\mathfrak q_c(x)=4c^2x^2-3c^2x+1-2c$ 的判别式是 $c^2(9c-4)(c+4)<0$，$\mathfrak q_c(0)=1-2c>0$（J.5.13 第 1 节）。先证极限点只有平点。由 (iii)，$n$ 足够大时：轴标架的拍上 $x_{n+1}-\Upsilon(x_n)\to0$，$x_n=b_n/h_n$（归一的一拍在紧集上一致连续，在线上的点给出 $\Upsilon$）；奇标架的拍只出现在 $\delta_\perp-\delta\to0$ 处，否则这些拍里有一个子列收敛到 $\delta_\perp\ne\delta$ 的线上的点，它与奇标架不是容许的一对，所以这些拍上也有 $x_{n+1}-\Upsilon(x_n)\to0$；偶标架的拍只出现在平点旁，$x_n,x_{n+1}\to0$。取任一 $\hat x\in(0,1]$，$\mu=\min_{[\hat x,1]}\bigl(x-\Upsilon(x)\bigr)>0$。$n$ 足够大时，轴标架与奇标架的拍上 $x_{n+1}<\Upsilon(x_n)+\tfrac12\mu$，偶标架的拍上 $x_{n+1}<\hat x$。于是 $x_n<\hat x$ 推出 $x_{n+1}<\hat x$（$\Upsilon$ 递增，$\Upsilon(x_n)<\Upsilon(\hat x)\le\hat x-\mu$）；$x_n$ 也不能从某拍起一直不小于 $\hat x$：那样偶标架的拍最终不再出现，而其余的拍上 $x_{n+1}<x_n-\tfrac12\mu$。所以 $\limsup x_n\le\hat x$，$x_n\to0$，极限点只有平点，平点上三个标架的 $d$ 系数都是 $2$，$\mathcal P=d/h$ 就够了。不用这个沉降论证、直接在整条线上取 $\mathcal P=d/h$，条件 (1) 是 $(2-2c^2x)/(1+4c^2x^2)>1$，在 $x=1$ 处最紧，只对 $c<1/\sqrt6$ 成立。
- $\tfrac12<c<1$（手工推导）：$\mathfrak p\equiv\kappa$。条件 (1) 等价于 $\kappa>(4c^2x^2+2c^2x-1)/\bigl((1-c)(2+3cx)\bigr)$，右边对 $x$ 递增（导数的分子是 $12c^3x^2+16c^2x+4c^2+3c>0$），所以等价于 $\kappa>(6c^2-1)/\bigl((1-c)(2+3c)\bigr)$。条件 (2) 是 $2c^2x>\kappa\,\mathfrak q_c(x)$：$\mathfrak q_c(x)\le0$ 处自动成立（$x=0$ 处靠 $\mathfrak q_c(0)=1-2c<0$）；$\mathfrak q_c>0$ 处 $x/\mathfrak q_c(x)$ 递减（$\mathfrak q_c-x\mathfrak q_c'=1-2c-4c^2x^2<0$），而 $\mathfrak q_c(1)=(1-c)^2$，所以 (2) 等价于 $\kappa<2c^2/(1-c)^2$。两端相容当且仅当 $(1-c)(12c^3-2c^2-c+1)>0$，这对每个 $0<c<1$ 都成立（三次式在 $[0,1]$ 上的最小值大于 $0.81$）；取两端的几何平均作 $\kappa$。$c\le\tfrac12$ 时取常数 $\mathfrak p$ 不行，失效的是 $x=0$ 处的条件 (2)：那里 $\mathfrak q_c(0)=1-2c\ge0$，$c=\tfrac12$ 时 (2) 取等，所以 $c=\tfrac12$ 交给下一段。
- $\tfrac{455}{1024}\le c\le\tfrac12$（计算机辅助的证明）：$\mathfrak p(\bar x)=\kappa(\bar x-\bar x_0)_+$。$\bar x_0>0$ 让 $\mathfrak p$ 在 $0$ 旁为零，避开 $x=0$ 处 (2) 的退化（那里 $k_\chi(0)=2c\,\mathfrak p(0)$，$c\le\tfrac12$ 时不大于 $\mathfrak p(0)$）。把 $c$ 分成下表的 $12$ 段，每段取一组二进有理数 $(\bar x_0,\kappa)$，在 $c$ 区间与 $x$ 区间的盒子上验证 (1) 与 (2) 乘以正的分母之后的下界大于零，失败就二分。一套程序用 $80$ 个二进位的区间算术，并用 $\Upsilon$ 只依赖 $s=cx$ 且 $\mathrm d\Upsilon/\mathrm ds$ 的分子 $2(1-s)(1+4s)\ge0$，在盒子上取端点包住 $\Upsilon$，共 $153$ 个盒子；另一套各自独立写成，用精确有理数的区间运算、对每个式子作朴素的区间延拓、不用 $\Upsilon$ 的单调性，只读入前一套的分段与参数，共 $192$ 个盒子。两套都全部通过。改坏的对照都被拒绝：(1) 的右端乘以 $1.25$；(2) 里的 $\mathfrak p$ 乘以 $1.3$；$c=\tfrac12$ 时改用常数 $\mathfrak p\equiv\kappa$（在 $x$ 接近 $0$ 处失败）；$c=\tfrac{455}{1024}$ 时改用 $\mathfrak p\equiv0$（在 $x$ 接近 $1$ 处失败）。依赖：区间运算的包含性质，也依赖程序实现了所述的式子。

| $c$ 的区间 | $\bar x_0$ | $\kappa$ | 盒子数（两套） |
| --- | --- | --- | --- |
| $[\tfrac{455}{1024},\tfrac{1843}{4096}]$ | $\tfrac{51}{1024}$ | $\tfrac{219}{512}$ | $12$，$14$ |
| $[\tfrac{1843}{4096},\tfrac{1863}{4096}]$ | $\tfrac5{256}$ | $\tfrac{219}{512}$ | $14$，$18$ |
| $[\tfrac{1863}{4096},\tfrac{471}{1024}]$ | $\tfrac5{128}$ | $\tfrac{29}{64}$ | $12$，$14$ |
| $[\tfrac{471}{1024},\tfrac{119}{256}]$ | $\tfrac5{256}$ | $\tfrac{29}{64}$ | $13$，$18$ |
| $[\tfrac{119}{256},\tfrac{1925}{4096}]$ | $\tfrac{15}{512}$ | $\tfrac{123}{256}$ | $13$，$18$ |
| $[\tfrac{1925}{4096},\tfrac{1945}{4096}]$ | $\tfrac{51}{1024}$ | $\tfrac{261}{512}$ | $12$，$14$ |
| $[\tfrac{1945}{4096},\tfrac{983}{2048}]$ | $\tfrac5{256}$ | $\tfrac{261}{512}$ | $15$，$18$ |
| $[\tfrac{983}{2048},\tfrac{993}{2048}]$ | $\tfrac5{128}$ | $\tfrac{553}{1024}$ | $12$，$14$ |
| $[\tfrac{993}{2048},\tfrac{2007}{4096}]$ | $\tfrac5{256}$ | $\tfrac{553}{1024}$ | $13$，$18$ |
| $[\tfrac{2007}{4096},\tfrac{2027}{4096}]$ | $\tfrac{15}{512}$ | $\tfrac{293}{512}$ | $13$，$17$ |
| $[\tfrac{2027}{4096},\tfrac12]$ | $\tfrac{61}{1024}$ | $\tfrac{621}{1024}$ | $12$，$15$ |
| $\{\tfrac12\}$ | $\tfrac5{128}$ | $\tfrac{621}{1024}$ | $12$，$14$ |

三段合起来覆盖 $(0,1)$，因为 $\tfrac{455}{1024}=0.44433\ldots<\tfrac49$。所以 $\widehat{\mathcal G}_1$ 里也有 $q_n\to0$，第一份胜出。∎

J.5.13 第 1 节的两条线在这里不构成例外：$U_0<\tfrac15$ 推出 $d_0>0$（第一步 (a)），两条线上 $d=0$；$\widehat{\mathcal G}_1$ 里 $(d,\chi)\ne(0,0)$ 保持（翻转的线上 $\chi<0$，本来就不在 $\mathcal G_1$ 里），$\widehat{\mathcal G}_2$ 里 $q$ 一直小于 $1$。数值旁证：用族内一拍的数值线性化求 $(d,\chi)$ 在线上的乘子，与 $L(x)/(1+4c^2x^2)$、偶标架在平点的 $2I_2$ 相差 $2.1\times10^{-7}$。

## 门槛不能改大

**不分胜负的例子（手工推导）。** 对称线上取 $h=1$、$b=g=x$、$\delta=1$、$\delta_\perp=0$。它半正定（$\alpha\delta-\beta^2=(1+4x)(1-x)\ge0$），$\lambda_W=1+4x\ge a=1-x$，所以 $U=1/(1+4x)$，$x\uparrow1$ 时 $U\downarrow\tfrac15$。全用轴标架时态留在对称线上（J.5.13 第 1 节），权重之比永远是 $4$，两份都不胜出。这对每个 $0<c<1$ 成立。所以门槛定理里的 $\tfrac15$ 不能换成任何更大的数。

**第二份胜出的例子。** 取 $p_t=(h,b,g,\delta,\delta_\perp)=(1,1,1,1+t,0)$，$t>0$，即五槽族里 $a=0$、$b=g=1$、$\delta=1+t$。它半正定（$\alpha\delta-\beta^2=4t$），$\lambda_W<5+t$，所以 $U_0=(1+t)/\lambda_W>\tfrac15$，$U_0=\tfrac15+\tfrac{24}{125}t+O(t^2)$；它在 $\mathfrak T$ 里且 $\delta>h$。全用轴标架就是只用带符号置换的门。$0<c<\tfrac12$ 时，由 J.5.13 第 3 节「进入 $\mathfrak T$ 的内部就是第二份胜出」，第二份胜出（手工推导）。$c\ge\tfrac12$ 时只在下表的点上有计算机辅助的证明：用区间算术逐拍包住五槽族的一拍，直到两份对调的判据 $4h/\delta<u_*=\tfrac1{16}(1-c)(1+7c)$ 在整个区间上成立（J.5.13 第 3 节「第二叶确实胜出」），此后第二份对每一条门序列胜出。表中是判据第一次成立的拍；三列的 $U_0$ 依次是 $0.2019191\ldots$、$0.2001919\ldots$、$0.2000019\ldots$。

| $c$ | $t=10^{-2}$ | $t=10^{-3}$ | $t=10^{-5}$ |
| --- | --- | --- | --- |
| $\tfrac12$ | $16$ | $21$ | $32$ |
| $\tfrac35$ | $24$ | $33$ | $51$ |
| $\tfrac7{10}$ | $38$ | $52$ | $80$ |
| $\tfrac45$ | $65$ | $89$ | $136$ |
| $\tfrac9{10}$ | $147$ | $199$ | 未算 |
| $\tfrac{19}{20}$ | $314$ | $424$ | 未算 |
| $\tfrac{99}{100}$ | $1701$ | 未判定 | 未算 |

一套程序用 $400$ 或 $4000$ 个二进位的区间算术算全表；另一套各自独立写成，用整数除以 $2^{3000}$ 的定点二进区间、向外舍入，抽查了 $(\tfrac12,10^{-2})$、$(\tfrac12,10^{-5})$、$(\tfrac35,10^{-3})$、$(\tfrac45,10^{-2})$、$(\tfrac7{10},10^{-5})$、$(\tfrac9{10},10^{-2})$ 六个点，拍数逐个相同；对照 $t=0$ 停在对称线上，判据在 $200$ 拍内从不成立。$c=\tfrac{99}{100}$、$t=10^{-3}$ 在第 $1988$ 拍区间过宽，没有判定。其余的 $c\ge\tfrac12$ 没有证明第二份胜出。所以在扩展的五槽族里（其实已在五槽族里），$\tfrac15$ 在两种意义上锐利：对每个 $c$，有 $U_0\downarrow\tfrac15$ 而不分胜负的态；对 $c<\tfrac12$ 与表中的点，有 $U_0\downarrow\tfrac15$ 而第二份胜出的态。

## 只用轴标架不总是对手的最优

**反例（计算机辅助的证明）。** 只用带符号置换的门时（J.5.13），全用轴标架就是对手唯一的选择；在扩展的五槽族里，对手可以选三个标架，而“全用轴标架总是对手的最优”不成立。取 $c=\tfrac45$ 与有理的初值

$$
(\alpha,a,\beta,\delta,\delta_\perp)=\Bigl(\tfrac{135013}{100000},\ \tfrac{4999}{5000},\ \tfrac{1686605}{2180646},\ \tfrac{4201668}{7971385},\ \tfrac{3563927}{6604709}\Bigr).
$$

它半正定（$\alpha\delta-\beta^2>0.113$），权重之比是 $2.0268\ldots$，$\delta_\perp/\delta=1.0237\ldots$，$U_0=1.182\ldots$。记 $U_{\mathrm{lo}}=\tfrac{7303}{40000}=0.182575$；精确的有理数运算给出 $\omega_{4/5}(U_{\mathrm{lo}})=\tfrac{21734378384481}{8192000000000000000}>0$，所以 $U_{\mathrm{lo}}<U_c(\tfrac45)=0.182576\ldots$。全用轴标架时，第 $48$ 拍 $\operatorname{Tr}D/\Lambda$ 落在 $[0.182103,\ 0.182104]$ 里，小于 $U_{\mathrm{lo}}$，由定理 U 第一份胜出。第一拍用奇标架、此后全用轴标架时，第 $75$ 拍 $\operatorname{Tr}A/\Lambda$ 落在 $[0.170250,\ 0.170251]$ 里，小于 $U_{\mathrm{lo}}$，由两份对调之后的定理 U（它的证明只用到去相干在一组按份分开的基里取对角，对两份对称；J.5.13 第 9 节也这样用它作判据）第二份胜出。所以对这个初态，多用一拍奇标架把胜负翻了过来。证据：两套各自独立写成的程序用区间算术逐拍包住族内的一拍（$300$ 与 $400$ 个二进位），得到相同的拍数与判据值，区间宽度不超过 $10^{-44}$；另用 $64$ 个真门在原坐标里以 $60$ 位有效数字跑 $8\times8$ 的一拍，两条轨道在第 $48$、$75$ 拍触发，值相同。

机制见第 4 节末：初态在 $\delta_\perp>\delta$ 的一侧，抹平第二份使与 $\hat{\mathbf 1}$ 相干的那一格 $\delta$ 变大，奇标架留下的相干比轴标架多 $\tfrac34c\varepsilon g\,(\delta_\perp-\delta)$（第 2 节），相干再把第二份抬上来；只看一拍的迹的比较（第 2 节）仍对轴标架有利，所以这是多拍效应。这个反例的权重之比只有 $2.03$，远低于 $\varrho_{\mathrm{crit}}(0.8)=9.0428\ldots$，不影响 J.5.13 第 10 节“$r_{\mathrm{best}}(c)=\varrho_{\mathrm{crit}}(c)$”的猜想；它的 $U_0>\tfrac15$，也与门槛定理不冲突。

## 数值（`NUM`）

- 门槛定理的对手搜索，没有找到反例。一套程序在族内的一拍上：$c=0.1,\ 0.3,\ 0.6,\ 0.9,\ 0.99$，每个 $c$ 取 $150$ 个 $U_0<\tfrac15$ 的初态（其中 $4$ 个在 $\psi$ 旁，$U_0$ 到 $\tfrac15-O(10^{-6})$；其余随机，含 $\delta_\perp>\delta$ 的），策略是长度不超过 $3$ 的全部 $39$ 个周期词、两种贪心与三条随机序列，以 $U<U_c(c)$ 判停，至多 $2\times10^4$ 拍，共 $33000$ 次，全部判为第一份胜出；最慢的都是全用轴标架、$\psi$ 旁的态，依次 $22$、$22$、$53$、$271$、$2341$ 拍。另一套在真实的 $8\times8$ 一拍上：$21$ 个 $c$（从 $0.005$ 到 $0.999$，含各段接缝 $\tfrac{103}{703}$、$\sqrt{29/228}$、$\tfrac{455}{1024}$、$\tfrac49$、$\tfrac12$ 的两侧），八类初态，周期词、随机、两种贪心与向前看一到三拍的贪心，共约 $1.1\times10^5$ 次，全部判为第一份胜出，最慢的也是全用轴标架、$\psi$ 旁的态（$c=0.999$ 时 $9542$ 拍）。对照：把判据故意改成 $U_0<\tfrac15+2\times10^{-3}$，同一套搜索在 $c=0.1,\ 0.3,\ 0.6,\ 0.9$ 上各找到 $15$ 到 $24$ 次第二份胜出，说明搜索能发现问题。
- 限在 $\{\delta_\perp\le\delta\}$ 上，“全用轴标架对对手最优”。$c=0.3,\ 0.6,\ 0.8,\ 0.9$ 上，近分界的态枚举全部不超过 $4$ 拍的三标架前缀，再接全用轴标架：$\{\delta_\perp\le\delta\}$ 上共 $22968$ 条，没有一条使第一份不胜出而全用轴标架使它胜出；同样的搜索在 $\delta_\perp>\delta$ 上找到 $62$ 到 $120$ 条，都有 $\delta_\perp/\delta$ 在 $1.017$ 与 $1.195$ 之间、权重之比小于 $2.08$。从五槽族的近临界态出发，不超过 $6$ 拍的前缀 $29322$ 条与周期、随机序列 $342$ 条，也没有。对照：在全用轴标架不胜出的一侧，$720$ 条前缀里有 $696$ 条把胜负翻过来，说明搜索能改变胜负。
- 族的临界比不因多两个标架而改变。$c=0.3,\ 0.6,\ 0.8$ 上，对手取“全用轴标架、全部不超过 $3$ 拍的前缀再接全用轴标架、每拍贪心使 $U$ 最大”三者之并，对 $(b/h,\ \delta_\perp/\delta,\ \text{相干的比例})$ 爬山并另取 $15$ 个随机的 $\delta_\perp>0$ 的形状：最大的临界比停在五槽族（$\delta_\perp=0$）的最优点，与 J.5.13 第 9 节表中的 $\varrho_{\mathrm{crit}}$ 一致到第四位小数；随机的 $\delta_\perp>0$ 的形状最大只到 $3.8144$、$5.0251$、$3.5693$。$U<\tfrac15$ 的随机扩展族态在三种对手下约 $8000$ 次、每次至多 $2\times10^4$ 拍，全部由定理 U 判为第一份胜出。
- 源项的符号。两类初态（$\psi$ 旁加族外的偏离；五槽族相干取满加秩二的族外扰动），$c=0.6,\ 0.9,\ 0.99$，一半轨道每拍贪心、一半全用轴标架，各 $40$ 拍：源项没有统一的符号。“$\operatorname{Tr}A$ 的相对增量不小于 $\operatorname{Tr}D$ 的相对增量”只在 $19.4\%$ 到 $88.1\%$ 的拍上成立，偶标架的拍上从不成立；源项可以把一拍之后的权重之比压低至多 $23.2\%$（族加扰动、$c=0.6$）。跨份部分对两份相等（已证，第 3 节），它在第二份源项里的中位占比在 $0.72$ 与 $1.00$ 之间。

## 尚未证明的部分

- 收敛的速率。门槛定理在 $\widehat{\mathcal G}_1$ 的一片里是反证（第四步），不给出 $q_n$ 趋于零的速率；$\widehat{\mathcal G}_2$ 与 $\delta_\perp\ge\delta$ 一侧有显式的速率。
- $c\ge\tfrac12$ 时第二份胜出的锐利性：只在第 6 节表中的 $(c,t)$ 上有计算机辅助的证明。一般的 $c\ge\tfrac12$ 上，与 J.5.13 第 10 节“$\mathfrak T$ 内部的态是否第二份必胜”是同一个问题。
- 族外的初态。门槛定理只对扩展的五槽族里的初态成立，本页不能读成对一般的初态最好的门槛 $U_{\mathrm{best}}(c)$ 是 $\tfrac15$；J.5.13 第 10 节的猜想仍是猜想。第 3 节的约化把一般的态带到族里，代价是一个半正定的源项；只用 $\bar\rho$ 与 $\Lambda$ 能控制源项的最好界与定理 U 用的 $\rho^2\preceq\Lambda\rho$ 是同一条信息，而第 8 节的数值说明源项可以把一拍之后的权重之比压低两成以上，所以把族里的结论搬到一般的态，需要带记忆的多拍比较，还没有做。
- 猜想：在 $\{\delta_\perp\le\delta\}$ 上，若某一列标架使第一份不胜出，全用轴标架也使它不胜出（第 8 节的搜索支持它，第 7 节说明 $\delta_\perp>\delta$ 一侧不成立）。证明需要一个偏序：轴标架的一拍保序，另两个标架的像都不比轴标架的像更有利于第二份，并且能推出权重之比的比较。单拍上第一份的迹在轴标架下最小、第二份的迹在偶标架与奇标架下最小，但 $4b>\delta-\delta_\perp$ 时相干 $g'$ 在偶标架下更大（第 2 节），所以逐个参数的序不行；只用轴标架时“沿 $\delta$ 只穿过分界一次”也没有证明（J.5.13 第 9 节 (c)），没有现成的单调结构可借。
