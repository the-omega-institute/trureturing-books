# J.5.11 两个根的锥的公共面：十五个不变块与法向的排斥 {#sec-klein64-common-face}

[J.5.5](appendix-j-s05-s05-klein64-root-basin.md#sec-klein64-root-basin)「二分」说：$0.55\le c<1$ 时，单叶的态几乎必然要么最终留在某个根标架旁，要么只有限次进入根标架旁的邻域、极限点全在永不到达集里；永不到达集含四十八个公共面 $\mathcal A_r\cap\mathcal A_{\check r}$（J.5.5「永不到达集里的线性族」第 4 条，[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)「根的锥」第 8 条）。要对勒贝格几乎所有的初态排除第二种情形，至少要知道链被从公共面推开。这一页把公共面上的法向动力学写清楚：面里有哪些不变块，法向的一拍是什么，在哪些块上法向指数已经证明为正，在哪些块旁已经证明轨道不趋于它们，哪里还没有。

答案如下。在另一个根标架的一组取了号的基里，公共面上的态恰是镜面族里六个非对角元全不为负的态，六个元是四个顶点的完全图的六条边；由一些边为零定出、对每一条门序列不变的块恰是四个顶点的十五种分划，即平谱、三个角、三条负顶点线、三片、三条棱、一个中心块与整个面，精确枚举表明 J.5.3 的线性不变族与面之交恰是这十五块。棱是一个大六边形族里两正一负的闭卦限，中心块是另一个大六边形族的闭全负卦限。法向是三维的，到一阶每拍乘以一个元不为负的 $3\times3$ 矩阵 $\mathsf L$；在角上它分成 [J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family) 的列对余圈与一个一维块，面上的商坐标在角上就是 J.5.6 的乘法恒等式。$2^{-3/2}<c<1$ 时：平谱上三个法向指数都等于 $\Lambda$；中心块上（含三条负顶点线），对每一条行序列、每个初态与每个各分量为正的初始法向向量，三个法向分量的对数之和每拍至少增加 $3\Lambda>0$；角上从正锥出发的法向扰动几乎必然按正的速率增长（由 J.5.6）；片上每个不支在角与平谱上的遍历平稳概率，最大法向指数为正（这一条对 $0<c<1$ 成立）。“为正”不能对每一条行序列成立：角所在的行一直当拍时，纯顶点是不动点，法向每拍乘以 $c$。棱上，九维态空间里的六维横向线性化是两份 $\mathsf L$，所以大六边形族两正一负的块在九维里是否横向不稳定，与棱上的法向指数是否为正，是同一个问题。

离开面也有精确的结论（$0<c\le1$）。法向坐标的一拍对一切单叶的态与每一种当拍的行都精确地是线性的，系数在实际的态上取值，$\mathsf L$ 是它在面上的值；在 $\mathcal A_r^{(k')}$ 里系数全不为负，为正的法向分量永远为正；不在面所在的镜面族里的态，在有限拍内到达不了这个面。面上（态，当拍的行）链的每个遍历平稳概率都落在十五块之一里，并且那一块的边几乎必然全为正，所以面上没有线性块之外的遍历平稳概率。轨道层面，设 $2^{-3/2}<c<1$、态在 $\mathcal A_r^{(k')}$ 里：三个法向分量都为正的轨道，对每一条行序列都不趋于中心块，在中心块旁一个显式的邻域里连续停留的拍数有显式的上界；$\upsilon^-_{b'}$、$\upsilon^-_{b''}$ 从某一拍起都为正的轨道，几乎必然不趋于闭的片 $\mathcal S_b$，因而不趋于角 $\mathcal V_b^+$、负顶点线 $\mathcal V_b^-$ 与平谱。这些结论排除的是收敛，不排除轨道反复回到这些块旁。

没有证明的有：棱与面的内部上最大法向指数是否为正（只有数值；$\eta\to0$ 时的首项由 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-model-root-attraction)「回到模型」第 11 条给出）；棱与面的内部上平稳概率是否存在、是否唯一、支在哪里，块里是否另有非线性的闭不变集；轨道是否反复贴近公共面；即使棱与面的内部上每个遍历平稳概率的最大法向指数都为正，到“几乎所有初态不趋于公共面”也还缺一步，这一步可以精确地归结成两件轨道层面的事。详见最后一节。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导；「十五个不变块」里有一条精确枚举（照 J.5.3「枚举」的体例）；用到的文献结果是 J.5 已引用的有限马尔可夫链的强大数律、伯克霍夫遍历定理（用法同 [J.5.10](appendix-j-s05-s10-klein64-great-hexagon-long-time.md#sec-klein64-great-hexagon-long-time) 引理一）与 Furstenberg–Kesten 定理（Kingman 次可加遍历定理，文献结果，未在本书形式化），以及鞅的强大数律与克雷洛夫—博戈留博夫定理（出处同 [J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood) 结论七）与马尔可夫核的遍历分解（出处同 J.5.6），各处标明；另用 J.5.10 的引理一、三与一条标准事实（蒂策延拓定理：紧度量空间的闭子集上的连续函数可以延拓成整个空间上的连续函数，上下界不变）；引用 J.5、J.5.2、J.5.3、J.5.5、J.5.6、J.5.9、J.5.10 的地方写明出处；「为什么这个指数这么小」是解释；数值（`NUM`）另列。

**记号。** 沿用 J.5：$c=1-\eta$，$\Lambda=\ln2+\tfrac23\ln c$（「分界 $1-\eta=2^{-3/2}$」）；九个矩阵 $P_{b,k}$、九个系数 $\zeta_{b,k}$、列号 $\epsilon=(1,1,-1)$、随动坐标、当拍的行及其马尔可夫链（留在原行的概率 $\tfrac12$，换到另两行各 $\tfrac14$）、$d_b$（「随动坐标里的一拍」）；第 $a$ 行当拍的一拍 $F_a$（结论 4 第 3 条）；$\Psi(y)=2y(1+y)/(1+3y^2)$（「顶点族：只剩一个极化」）；「根的锥」里的 $\mathcal A_r^{(k')}$、$\mathcal A_r$、$\iota_b$、$\check\iota_b$、$\upsilon_b$、$\check\upsilon_b$、$\upsilon_b^\pm$。沿用 J.5.6「横向失稳的恒等式与下界」的 $w_b,w_{\bar b}$、$\mathfrak z$、$\mathfrak A$、$\mathfrak e$、$x_+$；沿用 J.5.10 的引理一与正、负顶点族的写法 $\mathcal V_b^\pm$（这里指面里第 $b$ 行的两条，见下表）。$\{b,b',b''\}$ 与 $\{a,a',a''\}$ 是三行的一种排法，$\{k,k',k''\}$ 是三列。本页另引入的记号只在本页有效：公共面 $\mathfrak F$ 与它的两条根线 $r,\check r$；第 $k''$ 列的系数 $\vartheta_b$（不是母页的角 $\vartheta$）；两组基 $z_1,\dots,z_4$ 与 $\check z_0,\dots,\check z_3$，其中的矩阵元 $\tau_{ij}=z_i^{\!\top}\tau z_j$、$\check\tau_{ij}=\check z_i^{\!\top}\tau\check z_j$，矩阵单位 $E_{ij}=z_iz_j^{\!\top}$，$z$ 基里 $\tau$ 的左上 $3\times3$ 块 $B$；顶点线 $q_b,\hat q_b$；关于根线 $f$ 的反射 $R_f=I-2ff^{\!\top}$；带波浪号的量是乘以 $d_b$ 的（$\tilde\upsilon_b=d_b\upsilon_b$，$\tilde\vartheta_b=d_b\vartheta_b$，对 $\mathsf Z$、$\mathsf S$、$\mathsf q$、$\mathsf e$ 同样），$\mathcal N=1+2\lvert\tilde\upsilon\rvert^2+\lvert\tilde\vartheta\rvert^2$（在棱与中心块上就是 J.5.10 的 $\mathcal N$），$D=\operatorname{diag}(d_1,d_2,d_3)$；$3\times3$ 矩阵 $\mathsf S,\mathsf L,\mathsf K,\mathsf Z,\mathsf Z^{(b)},\mathsf Y_a,\mathsf T$，向量 $\mathsf a,\mathsf t,\mathsf q,\mathsf y,\mathsf r$ 及其分量，$\mathsf k_b,\mathsf p_b,\mathsf P,W_b,\mathfrak S$（「法向的一拍」）；符号向量 $s$ 与松弛量 $\mathsf e^{s}_b$，块 $\mathcal S_b,\mathcal E_b,\mathcal C_0$（$\mathcal E_b$、$\mathcal C_0$ 不是母页的 $\mathcal E$ 与通道 $\mathcal C_{a,k,s}$）；最大法向指数 $\mathfrak l(\mu)$；片上的比 $\mathsf Q$；中心块证明里的双随机阵 $\mathsf H$ 与 $U=\tilde\upsilon_1+\tilde\upsilon_2+\tilde\upsilon_3$；$D_3$ 的群 $G$、平面 $V$ 与投影 $\Pi_\pm$。

离开面的量（「面外的一拍」）：$\mathsf S$ 在一切单叶的态上指 $z$ 基里的 $2(B+\tau_{44}I)$（面上即上面的式子），$\bar\upsilon_b=2\tau_{b'b''}$，$\bar{\mathsf e}_b=\bar\upsilon_b+\vartheta_b$，$\bar{\mathcal N}$，$\bar{\mathsf L}$（面上依次就是 $\upsilon_b$、$\mathsf e_b$、$\mathcal N$、$\mathsf L$）；「块旁的轨道」里的 $\mathsf X$、$\varepsilon_b$、$\delta$、邻域 $\mathcal U_\delta$、$\mathfrak D$、$\mathfrak O$、$\mathfrak u$、$\mathfrak h$ 与比 $\hat\varrho$；最后一节的方向 $\mathsf u$。沿用 J.5 的顶点族坐标 $p$ 与 $y=d_bp$（顶点所在的行是 $b$）；证明里临时用的 $v$、$\varrho$、$t$、$u_1,u_2$、$h$、$w$、$\lambda$、$\varepsilon$、$g$、$J$、$N$、$M$、$\alpha_0$、$\ell$，以及 $\mathbb X$、$X_n$、$Y_n$、$\mathcal Q$（不是母页的多项式 $\mathcal Q$）、经验测度 $\mathfrak P_n$ 与其极限点 $\mathfrak P$、$\Delta_k$、$f$、$A_e$、$\mathsf x_1,\mathsf x_2$、$\tilde{\mathsf S}$ 的元 $\mathsf s_1,\mathsf s_2,o$、$\mathfrak u_\circ$、$B_\varepsilon$、单位向量 $e_b$ 只在所在的证明与条目里有效。

## 面的坐标

**两组基与面上的一拍（手工推导）。** 取第 $k$ 列的根线 $r$ 与第 $k'$ 列的根线 $\check r$（单位向量），取号使 $r^{\!\top}\check r=\tfrac12$，记 $\mathfrak F=\mathcal A_r\cap\mathcal A_{\check r}$，$\vartheta_b=\iota_b\check\iota_b\zeta_{b,k''}$。下面的论证对四十八个公共面都相同。

1. $z$ 基。照「根的锥」第 1 条，取第 $k''$ 列的四个根向量，取号使 $r=\tfrac12(z_1+z_2+z_3+z_4)$；$r-\check r$ 是其中之一（「根的锥」第 5 条），记作 $z_4$，于是 $\check r=\tfrac12(z_1+z_2+z_3-z_4)$；三行给出四个向量的三种配对，第 $b$ 行里与 $z_4$ 配对的记作 $z_b$。则

   $$
   \iota_bP_{b,k}=E_{b4}+E_{4b}+E_{b'b''}+E_{b''b'},\qquad \check\iota_bP_{b,k'}=-E_{b4}-E_{4b}+E_{b'b''}+E_{b''b'},\qquad \iota_b\check\iota_bP_{b,k''}=E_{b'b'}+E_{b''b''}-E_{bb}-E_{44},
   $$

   所以 $\upsilon_b=2(\tau_{b4}+\tau_{b'b''})$，$\check\upsilon_b=2(\tau_{b'b''}-\tau_{b4})$，$\upsilon_b^-=4\tau_{b4}$，$\vartheta_b=1-2\tau_{bb}-2\tau_{44}$。
2. 面。$\mathfrak F=\{\upsilon^-=0,\ \upsilon_b\ge\lvert\vartheta_b\rvert\ \text{对每一行}\ b\}$，即 $\tau_{b4}=0$、$2\tau_{b'b''}\ge\lvert\vartheta_b\rvert$ 的态。$\upsilon^-=0$ 当且仅当 $z_4$ 是 $\tau$ 的本征向量，这就是「根的锥」第 5 条的镜面族；面上 $\tau=B\oplus[\tau_{44}]$，面是镜面族里由三对不等式切出的一块。
3. $\check z$ 基与完全图。取第 $k'$ 列的四个根向量，取号使 $r=\tfrac12\sum_i\check z_i$；$\check r$ 是其中之一，记作 $\check z_0$；第 $b$ 行里与 $\check z_0$ 配对的记作 $\check z_b$。面上的态满足

   $$
   \check\tau_{0b}=\tfrac14(\upsilon_b+\vartheta_b),\qquad \check\tau_{b'b''}=\tfrac14(\upsilon_b-\vartheta_b),
   $$

   所以 $\mathfrak F$ 恰是镜面族里在 $\check z$ 基中六个非对角元全不为负的态。把 $\check z_0,\dots,\check z_3$ 看成完全图 $K_4$ 的四个顶点，六个非对角元是六条边，第 $b$ 行是一个完美匹配 $\{\check z_0\check z_b,\ \check z_{b'}\check z_{b''}\}$；镜面族里四个对角元由 $\check\upsilon=\upsilon$ 定出，所以六条边是面上的坐标。
4. 面上的一拍。当拍的行任意，

   $$
   \upsilon_b'=\frac2{\mathcal N}\bigl(\tilde\upsilon_b(1+\tilde\vartheta_b)+\tilde\upsilon_{b'}\tilde\upsilon_{b''}\bigr),\qquad \vartheta_b'=\frac2{\mathcal N}\bigl(\tilde\vartheta_b+\tilde\upsilon_b^2-\tilde\vartheta_{b'}\tilde\vartheta_{b''}\bigr).
   $$

证明。第 1 条：「根的锥」第 1 条的证明给出 $P_{b,k}z_i=\iota_bz_j$，$j$ 是 $i$ 在第 $b$ 种配对里的伙伴；同一论证用于 $\check r=\tfrac12(z_1+z_2+z_3+(-z_4))$，给出 $P_{b,k'}$ 把 $z_{b'}$ 送到 $\check\iota_bz_{b''}$、把 $z_b$ 送到 $-\check\iota_bz_4$。同一行的三个矩阵之积是 $I$（「随动坐标里的一拍」第 2 条），所以 $\iota_b\check\iota_bP_{b,k''}=(\iota_bP_{b,k})(\check\iota_bP_{b,k'})$，即得第三式；再取迹并用 $\operatorname{Tr}\tau=1$。第 2 条：由锥的定义，$\mathcal A_r$ 给出 $\upsilon_b\ge\lvert\check\upsilon_b\rvert$ 与 $\upsilon_b\ge\lvert\vartheta_b\rvert$，$\mathcal A_{\check r}$ 给出 $\check\upsilon_b\ge\lvert\upsilon_b\rvert$ 与 $\check\upsilon_b\ge\lvert\vartheta_b\rvert$，合起来就是所写的集合；$\tau z_4=\sum_i\tau_{i4}z_i$。第 3 条：在 $\check z$ 基里 $\check\iota_bP_{b,k'}$ 对角，在 $\check z_0,\check z_b$ 上取 $+1$、在另两个上取 $-1$；「根的锥」第 1 条的证明给出 $\iota_bP_{b,k}\check z_i=\check z_j$（同一配对里的伙伴）；两者相乘得 $\iota_b\check\iota_bP_{b,k''}=(E'_{0b}+E'_{b0})-(E'_{b'b''}+E'_{b''b'})$（$E'_{ij}=\check z_i\check z_j^{\!\top}$），所以 $\vartheta_b=2(\check\tau_{0b}-\check\tau_{b'b''})$，而 $\upsilon_b=2(\check\tau_{0b}+\check\tau_{b'b''})$。“非对角元全不为负”就是「根的锥」第 1 条对 $\mathcal A_r^{(k'')}$ 的判据。第 4 条：在「随动坐标里的一拍」的式子里代入 $\zeta_{b,k}=\iota_b\upsilon_b$、$\zeta_{b,k'}=\check\iota_b\check\upsilon_b$、$\zeta_{b,k''}=\iota_b\check\iota_b\vartheta_b$。行内那一项的符号是 $\iota_b\cdot\check\iota_b\cdot\iota_b\check\iota_b=1$；列内那一项的符号在第 $k$ 列是 $\iota_b\epsilon_k\iota_{b'}\iota_{b''}=\epsilon_k^2=1$（$\iota_1\iota_2\iota_3=\epsilon_k$，「根的锥」开头），第 $k'$ 列同样，第 $k''$ 列是 $\epsilon_k\epsilon_{k'}\epsilon_{k''}=-1$。再令 $\check\upsilon=\upsilon$。

## 十五个不变块

**分划与块（手工推导与精确枚举）。** 对 $K_4$ 的一个边集 $\Gamma$，记 $\mathfrak F_\Gamma$ 为 $\mathfrak F$ 里不在 $\Gamma$ 中的边全为零的态。

1. 不变的块。设 $0<c\le1$。$\mathfrak F_\Gamma$ 对每一种当拍的行不变，当且仅当 $\Gamma$ 是若干个两两不交的完全图之并，即四个顶点的一种分划（同一块里的顶点两两相连）。四个顶点的分划共十五种，$\mathfrak F_\Gamma$ 的维数是 $\Gamma$ 的边数：

   | 块 | 维数 | 可以不为零的边 | 行坐标 | 固定它的根反射 | 是什么 |
   |---|---|---|---|---|---|
   | 平谱 | 0 | 无 | 全为零 | 全部十二条根线 | $I/4$ |
   | 角 $\mathcal V_b^+$（三个） | 1 | $\check z_0\check z_b$ | 只有第 $b$ 行，$\vartheta_b=\upsilon_b$ | 与 $q_b$ 正交的六条根线 | 顶点 $q_b=(z_{b'}+z_{b''})/\sqrt2$ 的顶点族里 $p\ge0$ 的一半，$p=\upsilon_b$ |
   | 负顶点线 $\mathcal V_b^-$（三条） | 1 | $\check z_{b'}\check z_{b''}$ | 只有第 $b$ 行，$\vartheta_b=-\upsilon_b$，$\upsilon_b\le\tfrac13$ | 与 $\hat q_b$ 正交的六条根线 | 顶点 $\hat q_b=(z_{b'}-z_{b''})/\sqrt2$ 的顶点族，$p=-\upsilon_b\le0$ |
   | 片 $\mathcal S_b$（三片） | 2 | $\check z_0\check z_b$、$\check z_{b'}\check z_{b''}$ | 只有第 $b$ 行 | $z_4$、$z_b$ | 在第 $b$ 行的顶点标架上对角的态与面之交 |
   | 棱 $\mathcal E_b$（三条） | 3 | 三角形 $\check z_0\check z_{b'}\check z_{b''}$ | $\vartheta_b=-\upsilon_b$，$\vartheta_{b'}=\upsilon_{b'}$，$\vartheta_{b''}=\upsilon_{b''}$ | $z_4$、$r-z_b$、$\check r-z_b$ | 以 $q_{b'},q_{b''},\hat q_b$ 为顶点线的大六边形族里两正一负的闭卦限 |
   | 中心块 $\mathcal C_0$ | 3 | 三角形 $\check z_1\check z_2\check z_3$ | $\vartheta=-\upsilon$ | $z_4$、$r$、$\check r$ | 以 $\hat q_1,\hat q_2,\hat q_3$ 为顶点线的大六边形族的闭全负卦限 |
   | 面 $\mathfrak F$ | 6 | 全部六条 | $\upsilon_b\ge\lvert\vartheta_b\rvert$ | $z_4$ | |

   包含关系就是边集的包含：$\mathcal S_b\supset\mathcal V_b^+,\mathcal V_b^-$；$\mathcal E_b\supset\mathcal V_b^-,\mathcal V_{b'}^+,\mathcal V_{b''}^+$；$\mathcal C_0\supset\mathcal V_1^-,\mathcal V_2^-,\mathcal V_3^-$；平谱在每一块里。棱与中心块里的态写成顶点线的组合是

   $$
   \mathcal E_b:\ \tfrac14(1+\upsilon_b-\upsilon_{b'}-\upsilon_{b''})I+\upsilon_{b'}q_{b'}q_{b'}^{\!\top}+\upsilon_{b''}q_{b''}q_{b''}^{\!\top}-\upsilon_b\hat q_b\hat q_b^{\!\top},\qquad \mathcal C_0:\ \tfrac14(1+\upsilon_1+\upsilon_2+\upsilon_3)I-\sum_b\upsilon_b\hat q_b\hat q_b^{\!\top},
   $$

   三条顶点线各分属三个顶点标架、两两相隔 $60^\circ$ 并且共面（[J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)「族里的态去哪里」的大六边形族；这里的下标按这两族重新标，与 J.5.3 的 $\mathcal O_{12}$、$\mathcal O_-$ 同型）。固定棱的三条根线 $z_4$、$r-z_b$、$\check r-z_b$ 分属三列、两两相隔 $60^\circ$，张成平面 $V$；中心块的 $z_4$、$r$、$\check r$ 也是这样，$V=\operatorname{span}\{r,\check r\}$。
2. 三维的四块。三角形的补是一个顶点处的三条边（星）。在顶点 $\check z_0$ 处，三条边是 $\tfrac14(\upsilon_b+\vartheta_b)$；在顶点 $\check z_b$ 处，是 $\tfrac14(\upsilon_b+\vartheta_b)$ 与 $\tfrac14(\upsilon_{b'}-\vartheta_{b'})$、$\tfrac14(\upsilon_{b''}-\vartheta_{b''})$。所以四个三维块统一写成 $\{\vartheta_b=s_b\upsilon_b\ \text{对每一行}\}$，$s\in\{\pm1\}^3$ 取 $s_1s_2s_3=-1$ 的四种：$s=(-,-,-)$ 是 $\mathcal C_0$，$s_b=-$、$s_{b'}=s_{b''}=+$ 是 $\mathcal E_b$。记松弛量 $\mathsf e^{s}_b=\upsilon_b-s_b\vartheta_b$（在面上不为负）。在整个镜面族上精确地有

   $$
   \mathsf e^{s\,\prime}_b=\frac2{\mathcal N}\Bigl((1-s_b\tilde\upsilon_b)\,\tilde{\mathsf e}^{s}_b+\tilde\upsilon_{b'}\,\tilde{\mathsf e}^{s}_{b''}+s_{b''}\tilde\vartheta_{b''}\,\tilde{\mathsf e}^{s}_{b'}\Bigr)\qquad(s_1s_2s_3=-1),
   $$

   右边对 $\mathsf e^{s}$ 齐次线性，所以 $\{\mathsf e^{s}=0\}$ 对每一种当拍的行不变；这是这四块不变的另一个证明。$s_1s_2s_3=-1$ 是必要的：$s=(+,+,+)$ 时同样的写法多出余项 $4\tilde\vartheta_{b'}\tilde\vartheta_{b''}/\mathcal N$。
3. 枚举（精确枚举）。J.5.3「枚举」的 $126$ 个固定子空间逐个与 $\mathfrak F$ 求交：在每个固定子空间上，对每个约束用有理数的 Fourier–Motzkin 消元判定它能否严格成立，求出隐含的等式与张成。得到的不同的块恰是上表的十五块（维数 $0,1,2,3,6$ 的依次 $1,6,3,4,1$ 个），块由它的张成唯一定出；固定各块的根反射也用精确算术核对过。由 J.5.3「线性的不变族只有这些」，这张表穷尽的是线性不变族与面之交；面上是否还有别的闭不变集，见最后一节。
4. 遍历平稳概率在哪一块。设 $0<c\le1$，$\pi$ 是面上（态，当拍的行）链的遍历平稳概率（同「法向余圈」第 2 条）。则有一个分划 $\Gamma$，使 $\pi$ 几乎必然地 $\Gamma$ 里的边全为正、其余的边全为零：$\pi$ 支在 $\mathfrak F_\Gamma$ 里正边集恰为 $\Gamma$ 的那一部分。所以面上没有线性块之外的遍历平稳概率；这一条不排除某一块里另有非线性的闭不变集。由「法向余圈」第 1 条，$\mathsf L$ 的 $(b',b'')$ 元是 $\tfrac2{\mathcal N}d_{b''}\tilde\upsilon_b$，$\upsilon_b=2(\check\tau_{0b}+\check\tau_{b'b''})$，对角元在纯顶点之外为正，所以在正边集恰是棱、中心块或整个面的全部边的态上，$\mathsf L$ 的元全为正。

证明。第 1 条：去相干在 $\check z$ 基（一个根标架）里把每个非对角元乘以 $1$ 或 $c$（「根的锥」开头），不改变哪些边为零。平方：$(R^2)_{ij}=R_{ii}R_{ij}+R_{ij}R_{jj}+\sum_{l\ne i,j}R_{il}R_{lj}$，面里的态对角元与非对角元都不为负。若 $\Gamma$ 是分划而 $\{i,j\}\notin\Gamma$，对每个 $l$，$\{i,l\}$、$\{l,j\}$ 不能都在 $\Gamma$ 里，所以每一项为零；归一不改变零。反过来，若 $\{i,l\},\{l,j\}\in\Gamma$ 而 $\{i,j\}\notin\Gamma$，取 $I/4$ 加上 $\Gamma$ 的边上小的正数（对角元由 $\check\upsilon=\upsilon$ 定出，仍半正定），一拍之后 $(R^2)_{ij}\ge R_{il}R_{lj}>0$。维数：在 $I/4$ 旁 $\Gamma$ 的每条边可以独立地取小的正数。行坐标由第 3 条（「面的坐标」）读出；表里的态的写法用 $z$ 基里的矩阵元直接核对。固定的根反射：角与负顶点线上的态是 $\tfrac14(1-p)I+p\,qq^{\!\top}$，被每个保持 $q$ 的反射固定，与一条顶点线正交的根线每列两条；片上的态只含第 $b$ 行的三个矩阵，在 $z$ 基里是 $\tfrac14I+\tfrac12\upsilon_b(E_{b'b''}+E_{b''b'})+\tfrac14\vartheta_b(E_{b'b'}+E_{b''b''}-E_{bb}-E_{44})$；棱与中心块的三条顶点线都与 $V$ 正交。$r-z_b$ 与 $\check r-z_b$ 是 $\tfrac12(\pm z_1\pm z_2\pm z_3\pm z_4)$ 型的单位向量，所以是根线，$\check r-z_b=(r-z_b)-z_4$。第 2 条：把「面的坐标」第 4 条的一拍代入 $\mathsf e^{s\,\prime}_b=\upsilon_b'-s_b\vartheta_b'$ 再展开，$\tilde\vartheta_{b'}\tilde\vartheta_{b''}$ 的项化成所写形式时要用 $s_b=-s_{b'}s_{b''}$；那里的一拍只用了 $\check\upsilon=\upsilon$，没有用面的不等式，所以对整个镜面族成立。

第 4 条：对一条边 $e$，$A_e=\{\check\tau_e>0\}$ 向前不变：去相干把 $\check\tau_e$ 乘以 $1$ 或 $c>0$；平方时 $(R^2)_{ij}\ge R_{ij}(R_{ii}+R_{jj})$（面里的态元全不为负），而半正定矩阵的 $R_{ij}>0$ 推出 $R_{ii},R_{jj}>0$。记链为 $Y_n$。平稳给 $\Pr(Y_1\in A_e)=\Pr(Y_0\in A_e)$，又 $\{Y_0\in A_e\}\subset\{Y_1\in A_e\}$，所以两者只差零测集；于是 $\{Y_0\in A_e\}$ 与平移不变的事件 $\bigcup_N\bigcap_{n\ge N}\{Y_n\in A_e\}$ 只差零测集，遍历给 $\pi(A_e)\in\{0,1\}$，正边集几乎必然是一个常数 $\Gamma$。若 $\{i,l\},\{l,j\}\in\Gamma$ 而 $\{i,j\}\notin\Gamma$，一拍之后 $(R^2)_{ij}\ge R_{il}R_{lj}>0$，与 $Y_1$ 的正边集也是 $\Gamma$ 矛盾；所以 $\Gamma$ 里同一块的顶点两两相连，由第 1 条是一个分划。

## 法向的一拍

**法向余圈（手工推导，用到文献结果）。** 法向坐标取 $\upsilon^-=(\upsilon_1^-,\upsilon_2^-,\upsilon_3^-)=4(\tau_{14},\tau_{24},\tau_{34})$。

1. 一拍。在面上的态旁，到 $\upsilon^-$ 的一阶，

   $$
   (\upsilon^-)'=\mathsf L\,\upsilon^-,\qquad \mathsf L=\frac2{\mathcal N}\,\tilde{\mathsf S}D,\qquad \mathsf S_{bb}=1-\vartheta_b,\quad \mathsf S_{bb'}=\mathsf S_{b'b}=\upsilon_{b''} .
   $$

   在 $z$ 基里 $\mathsf S=2(B+\tau_{44}I)$。$\mathsf L$ 的元不为负，并且不超过 $\tfrac83$。离开面时这一拍精确地是线性的，见下面「面外的一拍」第 1 条，$\mathsf L$ 是那里的 $\bar{\mathsf L}$ 在面上的值。
2. 指数。对一个不变块，“遍历平稳概率”指态与当拍的行组成的马尔可夫链（同 J.5.10 的 $X_n$）在这个块乘以三行上的平稳概率，并且遍历（路径空间上平移不变的事件，概率只取零或一，同 J.5.6）；平稳时行的边缘是均匀的。对这样的 $\mu$，由 Furstenberg–Kesten 定理（$\ln^+\lVert\mathsf L\rVert$ 有界），$\mathfrak l(\mu)=\lim_n\tfrac1n\ln\lVert\mathsf L_n\cdots\mathsf L_1\rVert$ 对 $\mu$ 几乎每个初态几乎必然存在，并且是常数（可以是 $-\infty$），称为最大法向指数。元不为负，所以从每个分量都为正的初始法向向量出发，$\lvert\upsilon^-\rvert$ 的增长率就是 $\mathfrak l(\mu)$。

证明。第 1 条：「根的锥」第 5 条的 $(\upsilon^-)'$ 对 $\upsilon^-$ 线性，系数是态的其余部分的函数；在面上取值，$\upsilon_b^+=2\upsilon_b$，$\iota_b\check\iota_b\mu_{b,k''}=\tilde\vartheta_b$，$\tfrac12d_{b'}d_{b''}\upsilon^+_{b'}=d_{b''}\tilde\upsilon_{b'}$，$1+\lvert\mu\rvert^2=\mathcal N+O(\lvert\upsilon^-\rvert^2)$。$z$ 基里：$2(\tau_{bb}+\tau_{44})=1-\vartheta_b$，$2\tau_{b'b''}=\upsilon_b$。不为负：$\lvert\vartheta_b\rvert\le1$，$\upsilon\ge0$。上界：面的条件给 $\tau_{b'b''}\ge\tfrac12\lvert\vartheta_b\rvert\ge\tau_{bb}+\tau_{44}-\tfrac12$；$\{z_{b'},z_{b''}\}$ 上的主子式半正定给 $\tau_{b'b''}\le\tfrac12(\tau_{b'b'}+\tau_{b''b''})=\tfrac12(1-\tau_{bb}-\tau_{44})$；两式相合得 $\tau_{bb}+\tau_{44}\le\tfrac23$，即 $\vartheta_b\ge-\tfrac13$。所以 $\tilde{\mathsf S}$ 的对角元不超过 $\tfrac43$、非对角元不超过 $1$，又 $\mathcal N\ge1$。第 2 条：非负矩阵的 $\infty$ 范数是 $\lVert M\mathbf 1\rVert_\infty$，正向量 $v$ 有 $\min_iv_i\,\lVert M\mathbf 1\rVert_\infty\le\lVert Mv\rVert_\infty\le\max_iv_i\,\lVert M\mathbf 1\rVert_\infty$。

**面外的一拍（手工推导）。** 态是任意单叶的态，当拍的行任意；第 1 条设 $0\le c\le1$，其余设 $0<c\le1$。

1. 精确的线性。「根的锥」第 5 条在 $z$ 基里是

   $$
   (\upsilon^-)'=\bar{\mathsf L}\,\upsilon^-,\qquad \bar{\mathsf L}=\frac2{\bar{\mathcal N}}\,\tilde{\mathsf S}D,\qquad \bar{\mathcal N}=4\operatorname{Tr}\tilde\tau^2=1+2\lvert D\bar\upsilon\rvert^2+\lvert\tilde\vartheta\rvert^2+\tfrac12\lvert D\upsilon^-\rvert^2,
   $$

   $\tilde\tau$ 是去相干之后的态，$\tilde{\mathsf S}=2(\tilde B+\tilde\tau_{44}I)$ 在实际的态上取值：对角元是 $1-\tilde\vartheta_b$，$(b',b'')$ 元是 $2d_b\tau_{b'b''}=d_b\bar\upsilon_b$；$\bar{\mathcal N}$ 就是那里的 $1+\lvert\mu\rvert^2$。面外的非对角元是 $d_b\bar\upsilon_b=\tfrac12d_b\upsilon_b^+$，不是 $\tilde\upsilon_b$：$\upsilon_b=\bar\upsilon_b+\tfrac12\upsilon_b^-$ 含法向坐标。面上 $\bar\upsilon=\upsilon$，$\bar{\mathcal N}=\mathcal N$，$\bar{\mathsf L}=\mathsf L$，「法向余圈」第 1 条是这一条在面上的值。
2. 锥里的乘积。$\tau\in\mathcal A_r^{(k')}$ 时 $\tilde{\mathsf S}$、$D$、$\upsilon^-$ 逐元不为负，并且对每一行 $b$，

   $$
   \upsilon^{-\prime}_{b'}\upsilon^{-\prime}_{b''}\ \ge\ \Bigl(\frac2{\bar{\mathcal N}}\Bigr)^2d_{b'}d_{b''}\,\upsilon^-_{b'}\upsilon^-_{b''}\Bigl(\sqrt{\tilde{\mathsf S}_{b'b'}\tilde{\mathsf S}_{b''b''}}+\tilde{\mathsf S}_{b'b''}\Bigr)^2 .
   $$

   证明只用到 $z$ 基里的非对角元不为负，所以它在整个 $\mathcal A_r^{(k')}$ 上成立，不需要 $\mathcal A_r$。离开这个锥时它可以不成立，法向分量的正性也可以不保持：$c=\tfrac7{10}$、第 1 行当拍、$z$ 基里 $\tau=\tfrac1{214}\Bigl(\begin{smallmatrix}40&10&12&6\\ 10&46&-27&37\\ 12&-27&47&1\\ 6&37&1&81\end{smallmatrix}\Bigr)$（半正定，$\upsilon^->0$，$\tau_{23}<0$）时，$b=1$ 那一对的左边约为 $-0.12$（$\upsilon^{-\prime}_3<0$），右边约为 $0.011$。
3. 支集单调。$\tau\in\mathcal A_r^{(k')}$ 时，$\upsilon^-_b>0$ 推出 $\upsilon^{-\prime}_b>0$；为零的分量可以变正：$\upsilon^-_{b'}>0$、$\tau_{bb'}>0$ 时 $\upsilon^{-\prime}_b\ge\tfrac2{\bar{\mathcal N}}\tilde{\mathsf S}_{bb'}d_{b'}\upsilon^-_{b'}>0$。所以锥里 $\{b:\upsilon^-_b>0\}$ 随拍数单调不减。
4. 到达不了。对任意单叶的态（不必在锥里），$\upsilon^-\ne0$ 推出 $\upsilon^{-\prime}\ne0$：以 $z_4$ 为本征向量的态的镜面族，因而这个公共面，在有限拍内到达不了，只能渐近地接近。$c=1$ 时去相干是恒等映射，结论照样成立；$c=0$ 时不成立：$\upsilon^-_a=0$ 而另两个分量不全为零的态，第 $a$ 行当拍一拍之后 $\upsilon^-=0$。

证明。第 1 条：在 $z$ 基里写 $\tau=\bigl(\begin{smallmatrix}B&x\\ x^{\!\top}&\tau_{44}\end{smallmatrix}\bigr)$，$x=\tfrac14\upsilon^-$。第 $a$ 行当拍的去相干在这组基里（「根的锥」开头）保持 $\{z_a,z_4\}$ 与 $\{z_{a'},z_{a''}\}$ 两对里的非对角元，把跨对的非对角元乘以 $c$，对里两个对角元之和不变、差乘以 $c$；所以 $\tilde x=Dx$，$\tilde\tau_{b'b''}=d_b\tau_{b'b''}$，用迹为一得 $\tilde\vartheta_b=d_b\vartheta_b$。平方与归一给 $x'=(\tilde B+\tilde\tau_{44}I)\tilde x/\operatorname{Tr}\tilde\tau^2$，即所写的式子；$\tilde{\mathsf S}$ 的元由 $2(\tilde\tau_{bb}+\tilde\tau_{44})=1-\tilde\vartheta_b$ 读出。$\operatorname{Tr}\tilde\tau^2=\operatorname{Tr}\tilde B^2+\tilde\tau_{44}^2+2\lvert\tilde x\rvert^2$；$\tilde B\oplus[\tilde\tau_{44}]$ 迹为一、在镜面族里，九个系数是 $\pm d_b\bar\upsilon_b$（各两次）与 $\pm\tilde\vartheta_b$，所以 $4(\operatorname{Tr}\tilde B^2+\tilde\tau_{44}^2)=1+2\lvert D\bar\upsilon\rvert^2+\lvert\tilde\vartheta\rvert^2$，又 $8\lvert\tilde x\rvert^2=\tfrac12\lvert D\upsilon^-\rvert^2$。与第 5 条逐项比较：那里 $\iota_b\check\iota_b\mu_{b,k''}=\tilde\vartheta_b$，$\upsilon^+_b=4\tau_{b'b''}=2\bar\upsilon_b$，$\lvert\mu\rvert^2=\sum_bd_b^2(\upsilon_b^2+\check\upsilon_b^2+\vartheta_b^2)$，$\upsilon_b^2+\check\upsilon_b^2=2\bar\upsilon_b^2+\tfrac12(\upsilon_b^-)^2$。

第 2 条：$\mathcal A_r^{(k')}$ 是 $z$ 基里非对角元全不为负的态（「根的锥」第 1 条），去相干把非对角元乘以 $1$ 或 $c$。记 $\mathsf x_1=d_{b'}\upsilon^-_{b'}$、$\mathsf x_2=d_{b''}\upsilon^-_{b''}$，$\mathsf s_1,\mathsf s_2,o$ 为 $\tilde{\mathsf S}$ 的 $(b',b')$、$(b'',b'')$、$(b',b'')$ 元；丢掉含 $\upsilon^-_b$ 的不为负的项，$\upsilon^{-\prime}_{b'}\ge\tfrac2{\bar{\mathcal N}}(\mathsf s_1\mathsf x_1+o\mathsf x_2)$，$\upsilon^{-\prime}_{b''}\ge\tfrac2{\bar{\mathcal N}}(o\mathsf x_1+\mathsf s_2\mathsf x_2)$，而 $(\mathsf s_1\mathsf x_1+o\mathsf x_2)(o\mathsf x_1+\mathsf s_2\mathsf x_2)=\mathsf x_1\mathsf x_2(\mathsf s_1\mathsf s_2+o^2)+o(\mathsf s_1\mathsf x_1^2+\mathsf s_2\mathsf x_2^2)\ge \mathsf x_1\mathsf x_2(\sqrt{\mathsf s_1\mathsf s_2}+o)^2$。用到的只是 $\tau_{b'b''}\ge0$ 与被丢掉的项里的 $\tau_{bb'},\tau_{bb''},\upsilon^-_b\ge0$。反例用精确有理算术核对：左边是 $\upsilon^{-\prime}_2\upsilon^{-\prime}_3$。

第 3 条：$\upsilon^-_b=4\tau_{b4}>0$ 时半正定给 $\tau_{bb},\tau_{44}>0$，所以 $\vartheta_b<1$，$\tilde{\mathsf S}_{bb}=1-d_b\vartheta_b>0$，$\upsilon^{-\prime}_b\ge\tfrac2{\bar{\mathcal N}}\tilde{\mathsf S}_{bb}d_b\upsilon^-_b>0$；第二句同理，$\tilde{\mathsf S}_{bb'}=2d_{b''}\tau_{bb'}$。第 4 条：$\tilde x=Dx\ne0$（$d_b>0$）。去相干保持半正定；若 $\tilde\tau_{44}=0$，半正定迫使 $\tilde x=0$，矛盾；所以 $\tilde\tau_{44}>0$，$\tilde B+\tilde\tau_{44}I$ 正定，$x'\ne0$。$\upsilon^-=0$ 当且仅当 $z_4$ 是本征向量（「面的坐标」第 2 条）。$c=0$ 时 $D$ 只在第 $a$ 个位置不为零，$\tilde x=0$。

**同一个余圈的三种写法（手工推导）。**

1. 对数比坐标：对角加秩一。在 $\upsilon_b,\check\upsilon_b>0$ 处记 $\mathsf a_b=\tfrac12\ln(\upsilon_b/\check\upsilon_b)$，到一阶 $\mathsf a_b=\upsilon_b^-/(2\upsilon_b)$，所以 $\mathsf a'=\mathsf K\mathsf a$，$\mathsf K=\operatorname{diag}(\upsilon')^{-1}\mathsf L\operatorname{diag}(\upsilon)$。记 $\mathsf P=\tilde\upsilon_1\tilde\upsilon_2\tilde\upsilon_3$，$W_b=\tilde\upsilon_b^2(1+\tilde\vartheta_b)+\mathsf P$，则

   $$
   \mathsf K=\operatorname{diag}(\mathsf k)+\mathsf p\,\mathbf 1^{\!\top},\qquad \mathsf k_b=\frac{\tilde\upsilon_b^2(1-\tilde\vartheta_b)-\mathsf P}{W_b},\qquad \mathsf p_b=\frac{\mathsf P}{W_b},
   $$

   $\mathsf K$ 的元不为负。$\mathsf K$ 与 $\mathsf L$ 是同一个余圈的对角共轭（前后两拍的 $\upsilon$ 不同），沿 $\tfrac1n\ln\upsilon_b(n)\to0$ 的轨道两者的指数相同。一拍的判据：每个 $\mathsf k_b<1$（即 $\mathsf P+\tilde\upsilon_b^2\tilde\vartheta_b>0$）时，$\mathsf K$ 的谱半径大于一当且仅当 $\mathfrak S=\sum_b\mathsf P/(\mathsf P+\tilde\upsilon_b^2\tilde\vartheta_b)>2$；某个 $\mathsf k_b\ge1$ 时谱半径不小于一。$c=1$ 时，面上的纯态 $\psi=\sum_b\psi_bz_b$ 处 $\mathsf k=0$，$\mathsf p_b=\psi_b^2$，$\mathsf K=\mathsf p\mathbf 1^{\!\top}$ 秩一，$\mathfrak S=2$；三个纯角的等权组合处 $\mathfrak S=\tfrac32$。$c<1$ 时这些都不再成立（波浪号把 $c$ 带进来）：$\psi\propto(0.6,0.5,0.62)$、$c=0.7$ 时，第 1 行当拍 $\mathfrak S\approx1.983$，第 3 行当拍 $\mathfrak S\approx2.006$；三个纯角的等权组合处 $c=0.7$ 时 $\mathfrak S\approx1.505$，$c=0.3$ 时约 $1.621$。所以逐拍的判据没有定号。
2. 转角坐标：平方那一步消失。令 $\mathsf Z^{(b)}=\vartheta_b(E_{b'b'}+E_{b''b''})+\upsilon_b(E_{b'b''}+E_{b''b'})$（这里 $E_{ij}$ 取 $3\times3$ 的），$\mathsf Z=\sum_b\mathsf Z^{(b)}$，则 $\mathsf Z=2(B-\tau_{44}I)$，$\mathsf S=\mathsf Z+(1-\vartheta_1-\vartheta_2-\vartheta_3)I$，面上的一拍给出精确的 $\mathsf Z'=\tfrac2{\mathcal N}\tilde{\mathsf S}\tilde{\mathsf Z}$，$\tilde{\mathsf Z}=\sum_bd_b\mathsf Z^{(b)}$。在 $\tilde{\mathsf Z}$ 与 $\mathsf Z'$ 都可逆处，$\mathsf t=\mathsf Z^{-1}\upsilon^-$ 的一拍是

   $$
   \mathsf t'=\tilde{\mathsf Z}^{-1}D\,\mathsf Z\,\mathsf t=\bigl(I+\eta\,\tilde{\mathsf Z}^{-1}\mathsf Y_a\bigr)\mathsf t,\qquad \mathsf Y_a=E_{aa}\mathsf Z-\mathsf Z^{(a)},\qquad \sum_a\mathsf Y_a=0,
   $$

   $a$ 是当拍的行；按 $(a,a',a'')$ 的次序 $\mathsf Y_a$ 的第一行是 $(\vartheta_{a'}+\vartheta_{a''},\ \upsilon_{a''},\ \upsilon_{a'})$，后两行是 $(0,-\vartheta_a,-\upsilon_a)$、$(0,-\upsilon_a,-\vartheta_a)$。读法：$\tau_{44}$ 不是 $B$ 的本征值时，$\tau$ 在 $z_4$ 旁的本征向量是 $z_4-\tfrac12\sum_b\mathsf t_bz_b+O(\lvert\upsilon^-\rvert^2)$，$\mathsf t$ 量的是这条本征向量的倾斜；平方保持本征向量，所以倾斜只被去相干改变，三行的改变之和为零。$\mathsf Z$ 在棱与中心块上奇异（$z_4$ 所在的本征空间含 $V$），在中心块上 $\mathsf Z\mathbf 1=0$，在角上秩一，这些地方转角坐标退化。
3. 商坐标：行随机矩阵乘以对角的比。记 $\mathsf e_b=\upsilon_b+\vartheta_b\ge0$，$\mathsf q=\mathsf Z\mathbf 1$，即 $\mathsf q_b=\mathsf e_{b'}+\mathsf e_{b''}$。由 $\mathsf Z'$ 的式子，$\mathsf q'=\tfrac2{\mathcal N}\tilde{\mathsf S}\tilde{\mathsf q}$。在 $\mathsf q$、$\tilde{\mathsf q}$、$\mathsf q'$ 的分量都为正处，$\mathsf y_b=\upsilon_b^-/\mathsf q_b$ 满足

   $$
   \mathsf y'=\mathsf T\operatorname{diag}(\mathsf r)\,\mathsf y,\qquad \mathsf T_{ij}=\frac{\tilde{\mathsf S}_{ij}\tilde{\mathsf q}_j}{(\tilde{\mathsf S}\tilde{\mathsf q})_i},\qquad \mathsf r_j=\frac{d_j\mathsf q_j}{\tilde{\mathsf q}_j},
   $$

   $\mathsf T$ 每行的和为一。第 $a$ 行当拍时 $\mathsf r_a=1/c$，$\mathsf r_{a'}=\dfrac{c(\mathsf e_{a''}+\mathsf e_a)}{c\,\mathsf e_{a''}+\mathsf e_a}$，$\mathsf r_{a''}=\dfrac{c(\mathsf e_a+\mathsf e_{a'})}{\mathsf e_a+c\,\mathsf e_{a'}}$，后两个在 $[c,1]$ 里。$c=1$ 时 $\mathsf r\equiv1$，$\mathsf y$ 的常向量是精确解。$\mathsf q$ 在面的内部为正，在棱的内部也为正：$\mathcal E_b$ 上 $\mathsf e_b=0$，$\mathsf e_{b'}=2\upsilon_{b'}$，$\mathsf e_{b''}=2\upsilon_{b''}$，$\mathsf q_b=2(\upsilon_{b'}+\upsilon_{b''})$，$\mathsf q_{b'}=2\upsilon_{b''}$，$\mathsf q_{b''}=2\upsilon_{b'}$；在中心块上 $\mathsf q=0$，在角 $\mathcal V_b^+$ 与片 $\mathcal S_b$ 上 $\mathsf q_b=0$，商坐标在这些地方不能整个用。角 $\mathcal V_b^+$ 上（$\upsilon_b=p$，$y=d_bp$）限到 $(\mathsf y_{b'},\mathsf y_{b''})$：$\mathsf T=\tfrac1{1+y}\bigl(\begin{smallmatrix}1&y\\ y&1\end{smallmatrix}\bigr)$ 对称双随机，$\mathsf r_{b'}\mathsf r_{b''}=d_{b'}d_{b''}/d_b^2$，$\mathsf y_{b'}\mathsf y_{b''}=\upsilon^-_{b'}\upsilon^-_{b''}/(4p^2)$，而 $2\times2$ 对称双随机阵 $\bigl(\begin{smallmatrix}1-t&t\\ t&1-t\end{smallmatrix}\bigr)$ 满足 $u_1'u_2'=u_1u_2\bigl(1+t(1-t)(u_1-u_2)^2/(u_1u_2)\bigr)$；取 $t=y/(1+y)$、$u=\mathsf r\circ\mathsf y$，这就是 J.5.6「横向失稳的恒等式与下界」第 2 条的 $\mathfrak Q'^2=\tfrac{d_{b'}d_{b''}}{d_b^2}\mathfrak Q^2(1+\mathfrak A)$（顶点所在的行取 $b$，那里的 $(b,\bar b)$ 取 $(b',b'')$）。

证明。第 1 条：$\mathsf K_{bj}=\mathsf L_{bj}\upsilon_j/\upsilon_b'$，代入 $\mathsf L$ 与 $\upsilon_b'$ 的式子，分子分母同乘 $\tilde\upsilon_b$；元不为负因为 $\mathsf k_b+\mathsf p_b=\tilde\upsilon_b^2(1-\tilde\vartheta_b)/W_b\ge0$。判据：$\lambda$ 不等于任何 $\mathsf k_b$ 时，$\det(\lambda I-\mathsf K)=\prod_b(\lambda-\mathsf k_b)\bigl(1-\sum_b\mathsf p_b/(\lambda-\mathsf k_b)\bigr)$，左边的和在 $(\max\mathsf k,\infty)$ 上从 $+\infty$ 递减到 $0$，而 $\mathsf p_b/(1-\mathsf k_b)=\tfrac12\mathsf P/(\mathsf P+\tilde\upsilon_b^2\tilde\vartheta_b)$；非负矩阵的谱半径不小于它的对角元。纯态：$\upsilon_b=2\psi_{b'}\psi_{b''}$，$\vartheta_b=1-2\psi_b^2$，所以 $c=1$ 时 $\upsilon_b^2(1-\vartheta_b)=\mathsf P$，$W_b=2\upsilon_b^2$。第 2 条：面上 $\tau=B\oplus[\tau_{44}]$，$z$ 基里 $\mathsf Z$、$\mathsf S$ 的式子由 $2(\tau_{bb}-\tau_{44})=\vartheta_{b'}+\vartheta_{b''}$（用迹为一）与 $2\tau_{b'b''}=\upsilon_b$ 得到；去相干把第 $b$ 行的系数乘以 $d_b$ 并保持镜面族，平方与归一给 $B'=\tilde B^2/\operatorname{Tr}\tilde\tau^2$、$\tau_{44}'=\tilde\tau_{44}^2/\operatorname{Tr}\tilde\tau^2$，$\operatorname{Tr}\tilde\tau^2=\mathcal N/4$，于是 $2(B'-\tau'_{44}I)=2(\tilde B-\tilde\tau_{44}I)(\tilde B+\tilde\tau_{44}I)/\operatorname{Tr}\tilde\tau^2$。$\mathsf t'=\mathsf Z'^{-1}\mathsf L\upsilon^-=\tilde{\mathsf Z}^{-1}\tilde{\mathsf S}^{-1}\tilde{\mathsf S}D\upsilon^-$；$D=cI+\eta E_{aa}$，$\tilde{\mathsf Z}=c\mathsf Z+\eta\mathsf Z^{(a)}$，所以 $D\mathsf Z-\tilde{\mathsf Z}=\eta\mathsf Y_a$。本征向量：设它是 $z_4+w$，$w\perp z_4$，第 $b$ 个分量的方程是 $(B-\tau_{44}I)w+\tfrac14\upsilon^-=O(\lvert\upsilon^-\rvert^2)$。棱与中心块上 $V$ 里两条不正交的根线都是本征向量，只能属于同一个本征值。第 3 条：$\mathsf Z\mathbf 1$ 的第 $b$ 个分量是 $\vartheta_{b'}+\vartheta_{b''}+\upsilon_{b'}+\upsilon_{b''}$；$\mathsf y_i'=\sum_j\tilde{\mathsf S}_{ij}d_j\upsilon^-_j/\sum_j\tilde{\mathsf S}_{ij}\tilde{\mathsf q}_j$。角上 $\tilde{\mathsf S}$ 在 $(b',b'')$ 上是 $\bigl(\begin{smallmatrix}1&y\\ y&1\end{smallmatrix}\bigr)$，$\tilde{\mathsf q}_{b'}=\tilde{\mathsf q}_{b''}=2y$；$u_1'u_2'$ 的式子直接展开；$\mathfrak z=\tfrac12\ln(u_1/u_2)$，$(u_1-u_2)^2/(u_1u_2)=4\sinh^2\mathfrak z$，$t(1-t)=y/(1+y)^2$；$\mathsf y_{b'},\mathsf y_{b''}$ 与 J.5.6 的 $w_b,w_{\bar b}$ 成比例（比例是同一个正数 $1/\mathsf q_{b'}$），矩阵相同见下一节第 3 条。

## 已证明的块

**平谱、中心块、角与片（手工推导，用到文献结果）。**

1. 平谱。$\mathsf L=2D$，对每个起始的行，三个法向分量的增长率几乎必然都是 $\ln2+\tfrac23\ln c=\Lambda$（有限马尔可夫链的强大数律）。
2. 中心块。设 $0<c<1$。对 $\mathcal C_0$ 里的每个初态、每一条行序列（不必随机）与每个各分量为正的初始法向向量，

   $$
   \sum_b\ln\upsilon_b^-(n)\ \ge\ \sum_b\ln\upsilon_b^-(0)+3n\Lambda ,
   $$

   所以 $\liminf_n\tfrac1n\ln\lvert\upsilon^-(n)\rvert\ge\Lambda$；$2^{-3/2}<c<1$ 时 $\Lambda>0$。三条负顶点线在 $\mathcal C_0$ 里。与 J.5.10 结论二第 1 条的关系：那里 $\mathcal V_3^-$ 处横向 $(\lambda_1,\lambda_2)$ 的矩阵 $\frac2{1+3y^2}\bigl(\begin{smallmatrix}d_1&y\,d_2\\ y\,d_1&d_2\end{smallmatrix}\bigr)$（$y=d_3t$）与这里 $\mathcal V_3^-$ 处法向 $(\upsilon_1^-,\upsilon_2^-)$ 那一块逐元相同；那里在负顶点族上几乎必然地给出 $\ge\Lambda$（平稳概率遍历时严格），这里在整个中心块上对每一条行序列给出 $\ge\Lambda$。
3. 角。$\mathcal V_b^+$ 上 $\upsilon_b=p$，$y=d_bp$，$\mathsf L$ 分成两块：$(\upsilon^-_{b'},\upsilon^-_{b''})$ 乘以 $\frac2{1+3y^2}\bigl(\begin{smallmatrix}d_{b'}&y\,d_{b''}\\ y\,d_{b'}&d_{b''}\end{smallmatrix}\bigr)$，正是 J.5.6「横向失稳的恒等式与下界」第 1 条的列对余圈（顶点所在的行取 $b$，$(b,\bar b)$ 取 $(b',b'')$）；$\upsilon^-_b$ 乘以 $2d_b(1-y)/(1+3y^2)$（同「根的锥」第 7 条）。由 J.5.6 那一节的「下界」：$2^{-3/2}<c<1$、$p_0>0$、起始的行任意、$(\upsilon^-_{b'},\upsilon^-_{b''})$ 的初值在正锥里时，增长率的下极限几乎必然为正；$2\sqrt3-3\le c<1$ 时不小于 $\tfrac18\mathfrak e(x_+)$，$2^{-3/2}<c<2\sqrt3-3$ 时下界不显式；遍历平稳概率下的精确式见那里。一维块：对 $(p,\text{当拍的行})$ 链在 $p>0$ 上的每个遍历平稳概率 $\pi$，$\upsilon_b^-$ 的指数是 $\mathbb E_\pi\ln\frac{1-y}{1+y}<0$（可以是 $-\infty$）。
4. 片。设 $0<c<1$，$\mu$ 是 $\mathcal S_b$ 上的遍历平稳概率。$\{\upsilon_b=0\}\cap\mathcal S_b$ 是平谱，$\{\vartheta_b=\upsilon_b\}\cap\mathcal S_b$ 是角 $\mathcal V_b^+$，二者与各自的补都不变，所以 $\mu$ 或者支在平谱上，或者支在 $\mathcal V_b^+$ 上（由第 3 条处理），或者 $\mu(\upsilon_b>\vartheta_b)=1$。最后一种情形，对 $\mu$ 几乎每个初态与每个 $(\upsilon^-_{b'},\upsilon^-_{b''})$ 都为正的初值，几乎必然

   $$
   \liminf_n\frac1n\ln\lvert\upsilon^-(n)\rvert\ \ge\ \mathbb E_\mu\ln\frac{1+\tilde\upsilon_b}{1+\tilde\vartheta_b}\ >\ 0,
   $$

   期望对平稳的态与下一拍的行取；所以 $\mathfrak l(\mu)>0$。$\mathcal V_b^-$ 上的测度同时被第 2 条与这一条覆盖（那里 $\upsilon_b>\vartheta_b$ 当且仅当 $\upsilon_b>0$）。

证明。第 2 条：中心块上 $\vartheta=-\upsilon$，$\tilde{\mathsf S}_{bb}=1+\tilde\upsilon_b$，非对角元 $\tilde\upsilon_{b''}$，$\tilde{\mathsf S}$ 对称、每行的和都是 $1+U$，$U=\tilde\upsilon_1+\tilde\upsilon_2+\tilde\upsilon_3$，所以 $\mathsf H=\tilde{\mathsf S}/(1+U)$ 双随机。记 $v=\upsilon^-$。由对数的凹性（詹森，$\mathsf H_{ij}=0$ 的项略去），

   $$
   \sum_i\ln v_i'=3\ln\frac{2(1+U)}{\mathcal N}+\sum_i\ln\sum_j\mathsf H_{ij}d_jv_j\ \ge\ 3\ln\frac{2(1+U)}{\mathcal N}+\sum_j\ln d_j+\sum_j\ln v_j ,
   $$

   最后一步用了每列的和为一。$\vartheta_b\ge-\tfrac13$（「法向余圈」第 1 条的证明）在中心块上就是 $\upsilon_b\le\tfrac13$，所以 $3\lvert\tilde\upsilon\rvert^2\le U$，$\mathcal N=1+3\lvert\tilde\upsilon\rvert^2\le1+U$；每一拍 $\sum_j\ln d_j=2\ln c$。相加即得。对比：$\mathcal V_3^-$ 上只有 $\upsilon_3=t$ 不为零，$\tilde{\mathsf S}$ 在 $(1,2)$ 上是 $\bigl(\begin{smallmatrix}1&y\\ y&1\end{smallmatrix}\bigr)$，$\tilde{\mathsf S}_{13}=\tilde{\mathsf S}_{23}=0$，$\mathcal N=1+3y^2$。第 3 条：在 $\mathcal V_b^+$ 上 $\tilde{\mathsf S}$ 的 $(b',b'')$ 块是 $\bigl(\begin{smallmatrix}1&y\\ y&1\end{smallmatrix}\bigr)$，$\tilde{\mathsf S}_{bb}=1-y$，其余为零，$\mathcal N=1+3y^2$。一维块：$p'=\Psi(y)$，所以乘子是 $\frac{p'}p\cdot\frac{1-y}{1+y}$；$p'/p=2d_b(1+y)/(1+3y^2)$ 在 $[c,\,1+2/\sqrt3]$ 里，由 J.5.10 引理一（$u=\ln p$），$\mathbb E_\pi\ln(p'/p)=0$，$\tfrac1n\ln p_n\to0$；$\ln\frac{1-y}{1+y}\le0$，由伯克霍夫遍历定理（对上有界的函数）时间平均趋于它的期望；$p>0$ 时 $y\ge cp>0$，被积函数为负。第 4 条：片上 $\upsilon'=\tfrac2{\mathcal N}\tilde\upsilon(1+\tilde\vartheta)$，$\vartheta'=\tfrac2{\mathcal N}(\tilde\vartheta+\tilde\upsilon^2)$，$\mathcal N=1+2\tilde\upsilon^2+\tilde\vartheta^2$（省去下标 $b$）。(i) $1+\tilde\vartheta\ge\tfrac23$，所以 $\upsilon'=0$ 当且仅当 $\upsilon=0$，此时 $\lvert\vartheta\rvert\le\upsilon=0$。(ii) $\upsilon'-\vartheta'=\tfrac2{\mathcal N}(\tilde\upsilon-\tilde\vartheta)(1-\tilde\upsilon)$；$\tilde\upsilon=1$ 只在 $d_b=1$、$\upsilon=1$ 时发生，这时态在 $\iota_bP_{b,k}$ 与 $\check\iota_bP_{b,k'}$ 的 $+1$ 本征空间之交上，$\vartheta=1$。所以 $\{\upsilon=\vartheta\}$ 与它的补都不变。(iii) 法向分成 $(\upsilon^-_{b'},\upsilon^-_{b''})$ 的块 $\frac2{\mathcal N}\bigl(\begin{smallmatrix}d_{b'}&\tilde\upsilon\,d_{b''}\\ \tilde\upsilon\,d_{b'}&d_{b''}\end{smallmatrix}\bigr)$ 与 $\upsilon_b^-$。对正的 $v=(v_{b'},v_{b''})$，$v'_{b'}v'_{b''}=\bigl(\tfrac2{\mathcal N}\bigr)^2d_{b'}d_{b''}v_{b'}v_{b''}\bigl(1+\tilde\upsilon^2+\tilde\upsilon(\varrho+1/\varrho)\bigr)$，$\varrho=d_{b'}v_{b'}/(d_{b''}v_{b''})$，$\varrho+1/\varrho\ge2$。记 $\mathsf Q=\sqrt{v_{b'}v_{b''}}/\upsilon$，除以 $\upsilon'$ 得

   $$
   \ln\mathsf Q'-\ln\mathsf Q\ \ge\ \ln\frac{\sqrt{d_{b'}d_{b''}}}{d_b}+\ln\frac{1+\tilde\upsilon}{1+\tilde\vartheta} .
   $$

   (iv) 第一项在第 $b$ 行当拍时是 $\ln c$，否则是 $-\tfrac12\ln c$，平稳时行均匀，均值为零；第二项不为负、不超过 $\ln3$，在 $\upsilon>\vartheta$ 时为正。(v) $\upsilon'/\upsilon=\tfrac2{\mathcal N}d_b(1+\tilde\vartheta)\in[\tfrac c3,4]$（$\mathcal N\le4$），由 J.5.10 引理一，$\tfrac1n\ln\upsilon(n)\to0$ 几乎必然；第一项与第二项的时间平均由伯克霍夫遍历定理趋于各自的期望；又 $\lvert v\rvert\ge\sqrt{2v_{b'}v_{b''}}$。

**块旁的轨道（手工推导，用到文献结果）。** 上面各条都在块上；下面四条在块旁，态都在 $\mathcal A_r^{(k')}$ 里（它对每一种当拍的行不变，含整个面），用「面外的一拍」的记号。$\bar{\mathsf e}_b=\bar\upsilon_b+\vartheta_b=\mathsf e_b-\tfrac12\upsilon^-_b$，面上就是中心块的松弛量 $\mathsf e^{(-,-,-)}_b$；$x^+=\max(x,0)$。

1. 中心块旁的下界。设 $0<c\le1$，$\upsilon^->0$，当拍的行任意。记

   $$
   \mathsf X=\sum_bd_b^2\bigl(\bar{\mathsf e}_b\vartheta_b+\tfrac12(\upsilon^-_b)^2\bigr),\qquad \varepsilon_b=\frac{d_b\,\bar{\mathsf e}_b^+}{1+d_b\bar\upsilon_b},
   $$

   则 $\varepsilon_b<1$，并且

   $$
   \sum_b\ln\upsilon^{-\prime}_b-\sum_b\ln\upsilon^-_b\ \ge\ 3\Lambda-3\ln(1+\mathsf X^+)+\sum_b\ln(1-\varepsilon_b),
   $$

   在 $B$ 对角（$\bar\upsilon=0$）且 $\vartheta\ge0$ 的态上取等，所以这个下界不能再改进。在中心块上 $\bar{\mathsf e}=0$，$\upsilon^-\to0$ 时右边趋于 $3\Lambda$，就是「已证明的块」第 2 条。右边在 $\upsilon^->0$ 时有限；某个 $\varepsilon_b\to1$ 时它趋于 $-\infty$，例如态趋于纯顶点 $q_b$、第 $b$ 行当拍时。
2. 显式的邻域与停留时间。设 $0<\delta\le\tfrac18$，$\mathcal U_\delta=\{\tau\in\mathcal A_r^{(k')}:\ \sum_b\lvert\bar{\mathsf e}_b\rvert\le\delta,\ \lvert\upsilon^-\rvert^2\le2\delta\}$，它含 $\mathcal C_0$ 在 $\mathcal A_r^{(k')}$ 里的一个邻域。$\tau\in\mathcal U_\delta$、$\upsilon^->0$ 时，每一拍、每一种当拍的行，$\sum_b\ln\upsilon^-_b$ 至少增加 $3\Lambda-8\delta$。设 $2^{-3/2}<c\le1$，$0<\delta<\min(\tfrac18,\tfrac38\Lambda)$，行序列任意（不必随机）。若 $\upsilon^-(m)>0$，$\tau_m,\dots,\tau_{m+n}$ 都在 $\mathcal U_\delta$ 里，则

   $$
   n\ \le\ \frac{\tfrac32\ln(2\delta)-\sum_b\ln\upsilon^-_b(m)}{3\Lambda-8\delta} .
   $$

   所以三个法向分量都为正的轨道，对每一条行序列都不趋于 $\mathcal C_0$（含三条负顶点线）。这排除收敛，不排除轨道反复回到 $\mathcal C_0$ 旁：每次进入 $\mathcal U_\delta$ 时的 $\sum_b\ln\upsilon^-_b$ 可以任意小，极限点仍可以在 $\mathcal C_0$ 里。
3. 持久性的判据（用到文献结果）。设 $\mathbb X$ 是紧度量空间，$Y_n=(X_n,a_n)$，$a_n$ 是当拍的行的马尔可夫链，$X_{n+1}=F_{a_{n+1}}(X_n)$，每个 $F_a:\mathbb X\to\mathbb X$ 可测。设 $\mathfrak D\subset\mathbb X$ 闭、$F_a(\mathfrak D)\subset\mathfrak D$，$\mathfrak O$ 是 $\mathfrak D$ 的闭邻域，每个 $F_a$ 在 $\mathfrak O$ 上连续；$\mathfrak u:\mathfrak O\times\{\text{三行}\}\to(-\infty,+\infty]$ 下半连续、有下界，$\hat{\mathfrak u}(x,a)=\sum_{a'}\Pr(a\to a')\,\mathfrak u(x,a')$ 是对下一拍的行的条件平均。若 $\mathfrak D\times$三行上的每个遍历平稳概率 $\mu$ 都有 $\int\hat{\mathfrak u}\,d\mu>0$，则对每个初态，几乎必然没有这样的轨道：$X_n\to\mathfrak D$，并且有一列 $\mathfrak h_n\in[-\infty,\infty)$，$\sup_n\mathfrak h_n<\infty$，从某拍 $N$ 起 $X_n\in\mathfrak O$、$\mathfrak h_N>-\infty$、$\mathfrak h_{n+1}-\mathfrak h_n\ge\mathfrak u(X_n,a_{n+1})$。
4. 片与角。设 $2^{-3/2}<c<1$，$\tau_0\in\mathcal A_r^{(k')}$，$\upsilon^-_{b'}(0),\upsilon^-_{b''}(0)>0$，起始的行任意。则几乎必然 $\tau_n$ 不趋于闭的片 $\mathcal S_b$，因而不趋于角 $\mathcal V_b^+$、负顶点线 $\mathcal V_b^-$ 与平谱。由马尔可夫性，初值的条件可以放宽为“从某一拍起 $\upsilon^-_{b'},\upsilon^-_{b''}$ 都为正”，这有实际内容，因为为零的分量可以变正（「面外的一拍」第 3 条）。完全去掉不行：片上的态（$\upsilon^-=0$）永远在片上。另外，对每个 $j$，$z_j$ 是本征向量的态（$\tau_{jl}=0$ 对一切 $l\ne j$）对每一种当拍的行不变，因为去相干只把 $z$ 基里的非对角元乘以 $1$ 或 $c$，平方保持本征向量；取 $j=b'$，$\upsilon^-_{b'}$ 永远为零，放宽后的条件也永远不满足，这一条对这些态不给结论。端点 $c=2^{-3/2}$ 只有较弱的结论（其余条件同上）：几乎必然在 $\{\tau_n\to\mathcal S_b\}$ 上，$\tfrac1n\sum_{k<n}\delta_{(\tau_k,a_k)}$ 的每个极限点支在闭角 $\mathcal V_b^+$ 上（平谱在内），平谱不能排除；第 2 条在这一点也不给结论（$3\Lambda-8\delta<0$）。

证明。第 1 条：记 $\tilde{\mathsf S}^0=\tilde{\mathsf S}+\operatorname{diag}(d_b\bar{\mathsf e}_b)$，它的对角元是 $1+d_b\bar\upsilon_b$，$(b',b'')$ 元是 $d_b\bar\upsilon_b$，每行之和都是 $1+U$，$U=\sum_bd_b\bar\upsilon_b$（面上即「已证明的块」第 2 条证明里的 $U$）；锥里 $\bar\upsilon\ge0$，所以 $\mathsf H=\tilde{\mathsf S}^0/(1+U)$ 对称双随机。$\bar{\mathsf e}_b\ge0$ 时第 $b$ 行只有对角元变小，$\tilde{\mathsf S}_{bb}=(1-\varepsilon_b)\tilde{\mathsf S}^0_{bb}$，所以这一行逐元 $\tilde{\mathsf S}_{bj}\ge(1-\varepsilon_b)\tilde{\mathsf S}^0_{bj}$；$\bar{\mathsf e}_b<0$ 时 $\varepsilon_b=0$，这一行 $\tilde{\mathsf S}\ge\tilde{\mathsf S}^0$。$\varepsilon_b=1$ 当且仅当 $d_b\vartheta_b=1$，即 $d_b=1$、$\tau_{bb}=\tau_{44}=0$，这时半正定给 $\upsilon^-_b=0$；所以 $\upsilon^->0$ 时 $\varepsilon_b<1$。由詹森不等式与每列之和为一，

   $$
   \sum_b\ln(\tilde{\mathsf S}D\upsilon^-)_b\ \ge\ \sum_b\ln(1-\varepsilon_b)+3\ln(1+U)+\sum_j\ln d_j+\sum_j\ln\upsilon^-_j .
   $$

   归一：半正定给 $2\tau_{b'b''}\le\tau_{b'b'}+\tau_{b''b''}=\tfrac12(1+\vartheta_b)$，即 $3\bar\upsilon_b\le1+\bar{\mathsf e}_b$，所以 $3d_b^2\bar\upsilon_b^2\le d_b^2\bar\upsilon_b(1+\bar{\mathsf e}_b)$；把 $\tilde\vartheta=D(\bar{\mathsf e}-\bar\upsilon)$ 代入 $\bar{\mathcal N}$，再用 $d_b^2\bar\upsilon_b\le d_b\bar\upsilon_b$，得 $\bar{\mathcal N}\le1+U+\mathsf X$，于是 $\tfrac{2(1+U)}{\bar{\mathcal N}}\ge\tfrac{2(1+U)}{1+U+\mathsf X^+}\ge\tfrac2{1+\mathsf X^+}$。$\sum_b\ln\upsilon^{-\prime}_b=3\ln\tfrac2{\bar{\mathcal N}}+\sum_b\ln(\tilde{\mathsf S}D\upsilon^-)_b$，每一拍 $\sum_j\ln d_j=2\ln c$，$3\ln2+2\ln c=3\Lambda$，相加即得。取等：$\bar\upsilon=0$ 时 $U=0$，$\mathsf H=I$，詹森不等式取等；再有 $\vartheta\ge0$ 时 $\bar{\mathsf e}=\vartheta$，$\tilde{\mathsf S}=\operatorname{diag}(1-\varepsilon_b)$，$\bar{\mathcal N}=1+\mathsf X$。这样的态存在，例如 $\tau_{44}=\tfrac18$、$\tau_{bb}=\tfrac7{24}$、$B$ 对角、$\upsilon^-$ 小而为正。

   第 2 条：$\lvert\vartheta_b\rvert\le1$，$d_b\le1$，所以 $\mathsf X^+\le\sum_b\lvert\bar{\mathsf e}_b\rvert+\tfrac12\lvert\upsilon^-\rvert^2\le2\delta$，$3\ln(1+\mathsf X^+)\le6\delta$；$\varepsilon_b\le\bar{\mathsf e}_b^+\le\delta$，$\sum_b\ln(1-\varepsilon_b)\ge-\sum_b\bar{\mathsf e}_b^+/(1-\delta)\ge-\tfrac87\delta$；$6+\tfrac87<8$。邻域：$\bar{\mathsf e}$、$\upsilon^-$ 连续；$\upsilon^-=0$ 时 $\bar{\mathsf e}_b=\upsilon_b+\vartheta_b$，锥里 $\upsilon_b=2\tau_{b'b''}\ge0$，所以 $\mathcal A_r^{(k')}$ 里 $\bar{\mathsf e}=0$、$\upsilon^-=0$ 的态恰是 $\vartheta=-\upsilon$ 的面上的态，即 $\mathcal C_0$。停留时间：由「面外的一拍」第 3 条 $\upsilon^-$ 保持为正，逐拍相加，而 $\tau\in\mathcal U_\delta$ 时 $\upsilon^-_b\le\lvert\upsilon^-\rvert\le\sqrt{2\delta}$。不趋于：若 $\tau_n\to\mathcal C_0$，从某拍起 $\tau_n$ 一直在 $\mathcal U_\delta$ 里，与上界矛盾。

   第 3 条：$\mathfrak D\times$三行上的核是费勒核（$F_a$ 在 $\mathfrak D$ 上连续，行有限）。每个平稳概率是遍历平稳概率的混合（遍历分解，文献结果，未在本书形式化；出处同 [J.5.6](appendix-j-s05-s06-klein64-vertex-family.md#sec-klein64-vertex-family)），$\hat{\mathfrak u}$ 有下界，所以 $\mathfrak D\times$三行上一切平稳概率都有 $\int\hat{\mathfrak u}\,d\mu>0$。记 $\hat{\mathfrak u}_M$ 为 $\min(\mathfrak u,M)$ 的同样的条件平均，它下半连续、有下界，随 $M$ 单调上升到 $\hat{\mathfrak u}$。由 J.5.10 引理三（$S=\mathfrak D\times$三行，$f=\hat{\mathfrak u}$，$f_M=\hat{\mathfrak u}_M$），有 $M$、$\mathfrak D\times$三行上连续的 $g\le\hat{\mathfrak u}_M$ 与 $\alpha_0>0$，使那里的每个平稳概率都有 $\int g\,d\mu\ge\alpha_0$。由蒂策延拓定理把 $g$ 延拓成 $\mathbb X\times$三行上有界的连续函数，仍记作 $g$；$\hat{\mathfrak u}_M-g$ 在 $\mathfrak O\times$三行上下半连续，所以 $\{\hat{\mathfrak u}_M-g>-\tfrac12\alpha_0\}$ 是含紧集 $\mathfrak D\times$三行的相对开集，含 $\mathfrak O'\times$三行，$\mathfrak O'\subset\mathfrak O$ 是 $\mathfrak D$ 的某个闭邻域。

   设 $X_n\to\mathfrak D$。(i) 极限点。记 $\mathfrak P_n=\tfrac1n\sum_{k<n}\delta_{Y_k}$，$\mathcal Qf(x,a)=\sum_{a'}\Pr(a\to a')f(F_{a'}(x),a')$。对 $\mathbb X\times$三行上连续函数的一个可数稠密集里的每个 $f$，$f(Y_{k+1})-\mathcal Qf(Y_k)$ 是有界的鞅差，由鞅的强大数律（文献结果，未在本书形式化；出处同 [J.5.9](appendix-j-s05-s09-klein64-flat-neighborhood.md#sec-klein64-flat-neighborhood)，有界时取 $\kappa=2$），几乎必然 $\int(f-\mathcal Qf)\,d\mathfrak P_n\to0$。$\mathfrak P_n$ 有弱收敛的子列，极限点 $\mathfrak P$ 支在 $\mathfrak D\times$三行上；$\mathcal Qf$ 在 $\mathfrak O\times$三行上连续，取它的蒂策延拓，$\mathfrak P_n$ 在 $\mathfrak O$ 之外的质量趋于零，所以 $\int(f-\mathcal Qf)\,d\mathfrak P=0$，$\mathfrak P$ 是那里的平稳概率。所以 $\liminf_n\tfrac1n\sum_{k<n}g(Y_k)\ge\alpha_0$。(ii) 时间平均。$\Delta_k=\min(\mathfrak u,M)(X_k,a_{k+1})-\hat{\mathfrak u}_M(Y_k)$（$X_k\notin\mathfrak O$ 时记零）是有界的鞅差，同一条强大数律给 $\tfrac1n\sum_{k<n}\Delta_k\to0$ 几乎必然。(iii) 设从 $N$ 起 $X_n\in\mathfrak O'$ 且 $\mathfrak h_N>-\infty$，则 $\mathfrak h_n-\mathfrak h_N\ge\sum_{k=N}^{n-1}\bigl(g(Y_k)-\tfrac12\alpha_0+\Delta_k\bigr)$，所以 $\liminf_n\mathfrak h_n/n\ge\tfrac12\alpha_0>0$，与 $\sup_n\mathfrak h_n<\infty$ 矛盾。$X_n\to\mathfrak D$ 时从某拍起 $X_n\in\mathfrak O'$，所以所说的轨道构成零测集。

第 4 条：比较过程。固定 $N$，记 $\ell(\tau,a)$ 为 $\bar{\mathsf L}$ 在 $(b',b'')$ 上的 $2\times2$ 子块，令 $w_N=(\upsilon^-_{b'},\upsilon^-_{b''})(N)$，$w_{n+1}=\ell(\tau_n,a_{n+1})w_n$。锥里 $\bar{\mathsf L}$ 与 $\upsilon^-$ 逐元不为负，归纳得 $w_n\le(\upsilon^-_{b'},\upsilon^-_{b''})(n)$ 逐分量（$\upsilon^{-\prime}_{b'}=\ell_{11}\upsilon^-_{b'}+\ell_{12}\upsilon^-_{b''}+\bar{\mathsf L}_{b'b}\upsilon^-_b$）；锥只用在这一步。所以 $\mathfrak h_n=\tfrac12\ln(w_1w_2)(n)\le\tfrac12\ln(\upsilon^-_{b'}\upsilon^-_{b''})(n)\le\ln2$（$\upsilon^-_j=4\tau_{j4}\le2(\tau_{jj}+\tau_{44})\le2$）。扩大的链：状态 $(\tau,\hat\varrho,a)$，$\hat\varrho=w_1/w_2\in[0,\infty]$（以 $\arctan\hat\varrho$ 赋度量，紧），$\hat\varrho'=(\ell_{11}\hat\varrho+\ell_{12})/(\ell_{21}\hat\varrho+\ell_{22})$。取 $\mathfrak O=\{\tau\in\mathcal A_r^{(k')}:\ \vartheta_{b'},\vartheta_{b''}\le\tfrac12\}\times[0,\infty]$，它是 $\mathfrak D=\mathcal S_b\times[0,\infty]$ 的闭邻域（片上 $\vartheta_{b'}=\vartheta_{b''}=0$），其上 $\mathsf s_1=\tilde{\mathsf S}_{b'b'}\ge\tfrac12$、$\mathsf s_2=\tilde{\mathsf S}_{b''b''}\ge\tfrac12$、$\bar{\mathcal N}\le4$，所以 $\ell_{11},\ell_{22}\ge\tfrac c4$；对角元有正的下界时分式线性映射对 $(\ell,\hat\varrho)$ 联合连续，$\hat\varrho\in\{0,\infty\}$、$\ell_{12}$ 或 $\ell_{21}$ 趋于零时也是（例如 $\hat\varrho'\ge\ell_{11}/(\ell_{21}+\ell_{22}/\hat\varrho)$）；$\mathfrak O$ 之外 $\hat\varrho'$ 任取一个可测的值。$\mathfrak D$ 不变。$\mathfrak h$ 的增量恰是

   $$
   \mathfrak u=\ln\frac2{\bar{\mathcal N}}+\tfrac12\ln(d_{b'}d_{b''})+\tfrac12\ln\bigl(\mathsf s_1\mathsf s_2+o^2+o\,(\mathsf s_1\varrho+\mathsf s_2/\varrho)\bigr),\qquad \varrho=\frac{d_{b'}}{d_{b''}}\,\hat\varrho,
   $$

   $\mathsf s_1,\mathsf s_2,o$ 同「面外的一拍」第 2 条的证明，在实际的态与下一拍的行上取值；$\varrho\in\{0,\infty\}$ 时，$o>0$ 取 $+\infty$，$o=0$ 取 $\tfrac12\ln(\mathsf s_1\mathsf s_2)$。$\mathfrak u$ 在 $\mathfrak O\times$三行上下半连续，并且不小于 $\ln c-2\ln2$。设 $\hat\mu$ 是扩大的链在 $\mathfrak D\times$三行上的遍历平稳概率，它在 $(\tau,a)$ 上的投影 $\pi$ 仍是遍历的，由「已证明的块」第 4 条只有三种。(α) $\pi$ 在平谱上：$o=0$，$\mathsf s_1=\mathsf s_2=1$，$\bar{\mathcal N}=1$，$\mathfrak u=\ln2+\tfrac12\ln(d_{b'}d_{b''})$；平稳时下一拍的行均匀，均值是 $\Lambda>0$。(β) $\pi$ 在角上、$p>0$：那里 $\mathsf s_1=\mathsf s_2=1$，$o=y=d_bp$，$\bar{\mathcal N}=1+3y^2$，$p'/p=2d_b(1+y)/(1+3y^2)$，又 $1+y^2+y(\varrho+1/\varrho)=(1+y)^2+4y\sinh^2\mathfrak z$（$\mathfrak z=\tfrac12\ln\varrho$），所以

   $$
   \mathfrak u=\ln\frac{p'}p+\tfrac12\ln\frac{d_{b'}d_{b''}}{d_b^2}+\tfrac12\ln(1+\mathfrak A),\qquad \mathfrak A=\frac{4y\sinh^2\mathfrak z}{(1+y)^2},
   $$

   即 J.5.6「横向失稳的恒等式与下界」第 2 条（顶点所在的行取 $b$，那里的 $(b,\bar b)$ 取 $(b',b'')$）。第一项的均值由 J.5.10 引理一为零（$p'/p\in[c,1+2/\sqrt3]$），第二项只依赖下一拍的行，均值为零。第三项：给定 $(\tau,\hat\varrho,a)$，下一拍是 $b'$、是 $b''$ 的条件概率都不小于 $\tfrac14$；$\hat\varrho\ge1$ 时取 $b'$（$\varrho=\hat\varrho/c$），否则取 $b''$（$\varrho=c\hat\varrho$），都有 $\lvert\mathfrak z\rvert\ge\tfrac12\ln\tfrac1c$、$y=cp$，从而 $\mathfrak A\ge(1-c)^2p/(1+cp)^2$。所以均值不小于 $\tfrac18\mathbb E_\pi\mathfrak e(p)>0$：与 J.5.6 下界第 3 条是同一个论证，这里对任意平稳提升成立，不需要那里的显式常数。(γ) $\pi(\upsilon_b>\vartheta_b)=1$：$\mathsf s_1\varrho+\mathsf s_2/\varrho\ge2\sqrt{\mathsf s_1\mathsf s_2}$，片上 $\mathsf s_1=\mathsf s_2=1$、$o=\tilde\upsilon_b$、$\bar{\mathcal N}=\mathcal N$，所以 $\mathfrak u\ge\ln\frac{\upsilon_b'}{\upsilon_b}+\ln\frac{\sqrt{d_{b'}d_{b''}}}{d_b}+\ln\frac{1+\tilde\upsilon_b}{1+\tilde\vartheta_b}$，由「已证明的块」第 4 条证明的 (iv)(v)，均值不小于 $\mathbb E_\pi\ln\frac{1+\tilde\upsilon_b}{1+\tilde\vartheta_b}>0$。所以第 3 条的假设成立。

   收尾：$\{\tau_n\to\mathcal S_b\}$ 含在 $\bigcup_N\{n\ge N\ \text{时}\ \vartheta_{b'}(n),\vartheta_{b''}(n)\le\tfrac12\}$ 里；对固定的 $N$，由马尔可夫性，从第 $N$ 拍的态出发，在这个事件上 $(\tau_n,\hat\varrho_n,a_n)_{n\ge N}$ 就是扩大的链，$\mathfrak h_N$ 有限（由「面外的一拍」第 3 条 $w_N>0$），$\mathfrak h_n\le\ln2$，增量是 $\mathfrak u$；由第 3 条这一事件的概率为零。可数并。

   端点：用 $\tfrac12\ln(\upsilon^-_{b'}\upsilon^-_{b''})$ 代替 $\mathfrak h$，由「面外的一拍」第 2 条它每拍至少增加 $\mathfrak u_\circ=\ln\frac2{\bar{\mathcal N}}+\tfrac12\ln(d_{b'}d_{b''})+\ln(\sqrt{\mathsf s_1\mathsf s_2}+o)$，$\mathfrak u_\circ$ 在 $\mathfrak O$ 上连续、有界；第 3 条证明的 (i)(ii) 不用假设，给出几乎必然在 $\{\tau_n\to\mathcal S_b\}$ 上每个极限点 $\mathfrak P$ 有 $\int\hat{\mathfrak u}_\circ\,d\mathfrak P\le0$。遍历分解之后，各分量的均值在平谱上是 $\Lambda$，在角上（$p>0$）是零（上面 (β) 去掉 $\mathfrak A$ 那一项），在 (γ) 一类为正；$c=2^{-3/2}$ 时 $\Lambda=0$，所以几乎每个分量支在闭角上。

## 起伏是必需的

**常行（手工推导）。** 设 $0<c<1$，从纯顶点 $\mathcal V_b^+$ 上 $p=1$ 的态出发。

1. 第 $b$ 行一直当拍时，纯顶点是不动点，九维线性化的本征值是 $c$（三重）与 $0$（六重）；法向的线性化是本征值为 $c,0,0$ 的常矩阵，指数是 $\ln c<0$。
2. 另两行之一（比如 $b'$）一直当拍时，法向不稳定：增长率的下极限为正。$c\ge2\sqrt3-3$ 时 $p_n$ 单调下降到 $p_+=y_+/c$，$y_+=\tfrac13\bigl(c+\sqrt{c^2+6c-3}\bigr)\le c$，极限处 $(\upsilon^-_{b'},\upsilon^-_{b''})$ 块的最大本征值

   $$
   \lambda=\frac{1+c+\sqrt{(1-c)^2+4cy_+^2}}{1+3y_+^2}>1 ;
   $$

   $c<2\sqrt3-3$ 时 $p_n\to0$，块趋于 $\operatorname{diag}(2,2c)$，下极限不小于 $\ln2$。

所以“最大法向指数为正”在角上不可能对每一条行序列成立，证明必须用到行的随机性（J.5.6 用的是：给定过去，下一拍是一个指定的行的条件概率至少 $\tfrac14$）。中心块是例外：它不含纯态（$\upsilon_b\le\tfrac13$），命题对每一条行序列成立。

证明。第 1 条：$\Psi(1)=1$。在 $p=1$、$d_b=1$ 处，「顶点族的横向」的每列一对的矩阵是 $\tfrac c2\bigl(\begin{smallmatrix}1&\pm1\\ \pm1&1\end{smallmatrix}\bigr)$，本征值 $c,0$；标架内方向的乘子 $2(1-y)/(1+3y^2)$ 与族内的 $\Psi'(1)$ 都是零。法向：「已证明的块」第 3 条的两块在 $y=1$、$d_{b'}=d_{b''}=c$ 处是 $\tfrac c2\bigl(\begin{smallmatrix}1&1\\1&1\end{smallmatrix}\bigr)$ 与 $0$。第 2 条：族内 $p'=\Psi(cp)$。$\Psi'(y)=2(1+3y)(1-y)/(1+3y^2)^2\ge0$，$y<1$ 时 $\Psi(y)<1$（等价于 $(1-y)^2>0$），所以从 $p_0=1$ 起 $p_1<p_0$，单调映射的轨道单调下降，趋于不超过 $1$ 的最大不动点。非零不动点满足 $1+3y^2=2c(1+y)$，即 $3y^2-2cy+1-2c=0$，有实根当且仅当 $c^2+6c-3\ge0$，即 $c\ge2\sqrt3-3$；$y_+\le c$ 等价于 $3(1-c)^2\ge0$。块的迹是 $\tfrac{2(1+c)}{1+3y^2}$，行列式是 $\tfrac{4c(1-y^2)}{(1+3y^2)^2}$，得 $\lambda$。$\lambda>1$：若 $3y^2\le c$，显然；否则平方后等价于 $h^2-\tfrac{10}3ch+2c-1<0$（$h=3y^2$），即 $h$ 在两根之间；较小的根小于 $c$（因为 $\tfrac73c^2-2c+1>0$），所以只需 $h<\tfrac53c+\sqrt{\tfrac{25}9c^2+1-2c}$。由 $y_+\le c$，$h\le3c^2$。$c\le\tfrac59$ 时 $3c^2\le\tfrac53c$；$c>\tfrac59$ 时只需 $\tfrac{25}9c^2+1-2c>(3c^2-\tfrac53c)^2$，即 $(c-1)(-9c^3+c^2+c-1)>0$，而 $-9c^3+c^2+c-1\le-4c^2+c-1<0$。矩阵逐元趋于极限处的正矩阵，所以对每个 $\varepsilon>0$，有限拍之后每拍的矩阵逐元不小于极限的 $1-\varepsilon$ 倍，乘积对正向量的增长率不小于 $\ln((1-\varepsilon)\lambda)$。$c<2\sqrt3-3$ 时只有不动点 $0$，块的 $(b',b')$ 元是 $\tfrac2{1+3y^2}\to2$。

## 棱的面内横向与法向

**同一个余圈（手工推导）。** 设 $0<c\le1$，态在棱 $\mathcal E_b$ 或中心块 $\mathcal C_0$ 上。在九维态空间里，这个三维块的横向（六维）线性化，在一组与拍无关的坐标里是 $\mathsf L\oplus\mathsf L$：三维是面的法向，三维是面内对这个块的横向。所以大六边形族两正一负的块（J.5.10）在九维态空间里是否横向不稳定，与棱上面的法向指数是否为正，是同一个问题；中心块在面内的横向与它的法向也同谱，「已证明的块」第 2 条的下界对两者都成立。

证明。直接的算法：以 $s$ 为这一块的符号，面上的坐标取 $(\upsilon,\mathsf e^{s})$（$\vartheta_b=s_b(\upsilon_b-\mathsf e^{s}_b)$，线性可逆），块是 $\mathsf e^{s}=0$。「十五个不变块」第 2 条的递推在块上求导：对角的系数 $1-s_b\tilde\upsilon_b=1-\tilde\vartheta_b$，$\tilde{\mathsf e}^{s}_{b'}$ 的系数 $s_{b''}\tilde\vartheta_{b''}=\tilde\upsilon_{b''}$，$\tilde{\mathsf e}^{s}_{b''}$ 的系数是 $\tilde\upsilon_{b'}$，所以面内横向的一拍是 $\tfrac2{\mathcal N}\tilde{\mathsf S}D=\mathsf L$。块不变，所以对块内坐标的导数为零。$R_{z_4}$ 把 $\upsilon^-$ 变号、保持 $(\upsilon^+,\vartheta)$，并与每个 $F_a$ 交换（见下），所以 $(\upsilon^-)'$ 对 $\upsilon^-$ 是奇的，其余坐标是偶的，在面上交叉的一阶导数为零。

另一个理由（$D_3$）。棱上的态被 $z_4$、$r-z_b$、$\check r-z_b$ 三条根线的反射固定，它们生成二面体群 $G\cong D_3$，在 $V$ 上是标准的二维表示，在 $V^\perp$ 上平凡。关于一条根线的反射保持三个顶点标架（「根的锥」第 5 条的证明），所以与每个顶点标架上的去相干交换，也与平方、归一交换：$F_a(g\tau g^{\!\top})=gF_a(\tau)g^{\!\top}$。棱上每一点被整个 $G$ 固定，$F_a$ 把棱映进棱，所以沿棱上的轨道，每拍的线性化与 $G$ 的作用交换。迹为零的对称矩阵在 $G$ 下分解成三份二维不可约表示 $E$ 与三份平凡表示：$\mathrm{Sym}^2V=\mathbf 1\oplus E$，$V\otimes V^\perp=E\oplus E$，$\mathrm{Sym}^2V^\perp=3\cdot\mathbf 1$，减去迹。平凡的部分是棱的切空间（三维），$E$ 的三份是横向。$R_{z_4}\in G$ 在每份 $E$ 上取 $+1$ 与 $-1$ 各一次：$-1$ 的三维是面的法向（面是 $R_{z_4}$ 的固定集），$+1$ 的三维是面内的横向。取 $g=R_{r-z_b}$ 与 $R_{z_4}$ 的两个本征投影 $\Pi_\pm$，$J=\Pi_+g\Pi_-$ 与每拍的线性化交换，在每份 $E$ 上把 $-1$ 的直线同构地送到 $+1$ 的直线（两条反射轴相隔 $60^\circ$，不是 $0^\circ$ 或 $90^\circ$），所以面内横向的余圈是法向余圈经同一个 $J$ 的共轭。中心块把 $r-z_b,\check r-z_b$ 换成 $r,\check r$。数值（`NUM`）：三条棱与中心块上各四十个随机的态，$c$ 在 $[0.36,0.95]$ 里随机，当拍的行随机，用完整一拍的中心差分求九维雅可比矩阵；在 $(\upsilon,\mathsf e^{s},\upsilon^-)$ 坐标里交叉块不超过 $4.2\times10^{-10}$，面内横向块与法向块都与 $\mathsf L$ 相差不超过 $4.2\times10^{-10}$，六维横向的谱与 $\mathsf L$ 的谱各出现两次。

## 为什么这个指数这么小

**一阶的平均漂移为零（解释，不是定理）。** 转角坐标里，一拍把 $\mathsf t$ 改变 $\eta\tilde{\mathsf Z}^{-1}\mathsf Y_a\mathsf t$，而 $\sum_a\mathsf Y_a=0$：行若独立均匀、并把 $\tilde{\mathsf Z}$ 换成 $\mathsf Z$，一阶的平均改变就是零。纯态处同样：三个顶点标架合起来是十二条线 $(z_i\pm z_j)/\sqrt2$，对单位向量 $\psi$，

$$
\sum_a\sum_{f\in F_a}(f\cdot\psi)^4=\sum_{i<j}\tfrac12\bigl(\psi_i^4+6\psi_i^2\psi_j^2+\psi_j^4\bigr)=\tfrac32\Bigl(\sum_i\psi_i^2\Bigr)^2=\tfrac32
$$

（$F_a$ 是第 $a$ 行顶点标架的四条线；手工推导，与 J.5「一阶为什么处处抵消」的 $\sum_a\lvert\zeta_a\rvert^2=3$ 是同一件事），所以三行一阶位移之和是常数的梯度，为零。因此可以预期法向指数是二阶的量，来自 $\eta^2$ 的项、行的记忆（留在原行的概率 $\tfrac12$）与平稳的态离纯态的 $O(\eta)$ 距离。与此一致，J.5.2「回到模型」第 11 条对最大本征向量在面或棱的内部、杂质跟着它走的态证明了：$\eta\to0$ 时，那里的法向指数（按最大本征向量的镜子形式定义）除以 $\eta^2$ 的上、下极限趋于面上约 $0.0077005912$、棱上 $\tfrac2{81}$ 的值（对每个给定的邻域各有一个没有估计的门槛，$\eta$ 小于它时上、下极限落在这个邻域里）。它与这里的余圈指数 $\mathfrak l$ 是否相等没有证明。数值上 $\eta$ 从 $0.2$ 减到 $0.05$ 时指数约按 $\eta^{2.1}$ 到 $\eta^{2.25}$ 变小（下一节）。

## 数值（`NUM`）

- 最大法向指数。行是马尔可夫链，用正项的式子（面上的一拍与 $\mathsf L$，每一项都是正数的和与积）迭代，贝内廷法求最大的李雅普诺夫指数；每格十六条链、各 $10^7$ 拍（舍去开头 $2\times10^6$ 拍），括号里是末位上的标准误，按十六条链的读数之间的离散估计（$(0)$ 表示不到末位的一半）。内部一列用面上的坐标，棱、角、中心块、负顶点线四列用各块自己的坐标；负顶点线一列取 $\mathsf L$ 的 $2\times2$ 块与一维块的较大者（这里总是前者），$\Lambda$ 是算出的值。

  | $c$ | 内部 | 棱 | 角 | 中心块 | 负顶点线 | $\Lambda$ |
  |---|---|---|---|---|---|---|
  | 0.355 | 0.006900(9) | | | | | 0.0027 |
  | 0.36 | 0.007159(9) | 0.027511(21) | 0.049915(83) | 0.215440(12) | 0.050070(79) | 0.0120 |
  | 0.40 | 0.007074(6) | 0.025901(23) | 0.080940(70) | 0.317748(11) | 0.177084(26) | 0.0823 |
  | 0.50 | 0.004380(4) | 0.014999(19) | 0.046995(62) | 0.449676(8) | 0.338200(29) | 0.2310 |
  | 0.55 | 0.003251(5) | 0.010934(21) | 0.034378(57) | 0.490296(5) | 0.393356(16) | 0.2946 |
  | 0.60 | 0.002342(3) | 0.007760(9) | 0.024575(42) | 0.523203(4) | 0.440025(9) | 0.3526 |
  | 0.70 | 0.001101(2) | 0.003592(9) | 0.011598(23) | 0.576189(2) | 0.517881(16) | 0.4554 |
  | 0.80 | 0.000415(2) | 0.001331(6) | 0.004390(19) | 0.619916(1) | 0.583259(11) | 0.5444 |
  | 0.90 | 0.000089(1) | 0.000290(3) | 0.000947(8) | 0.658339(0) | 0.640916(4) | 0.6229 |
  | 0.95 | 0.000021(0) | | | | | 0.6590 |

  另一套独立的程序（十六条链、各 $10^7$ 拍，舍去开头 $10^6$ 拍）在内部 $c=0.4,\ 0.6,\ 0.7,\ 0.9$ 给出 $0.0070713(84),\ 0.0023476(39),\ 0.0011072(32),\ 0.0000886(6)$，棱 $c=0.6,\ 0.7$ 给出 $0.0077629(127),\ 0.0035804(119)$，中心块 $c=0.5,\ 0.7$ 给出 $0.4496685(69),\ 0.5761928(14)$，角 $c=0.7,\ 0.9$ 给出 $0.0115857(264),\ 0.0009439(70)$，与表在约两个标准误之内一致；棱一列这套程序的标准误比表里的大三到四成，表里的可能偏小。第三套（用 $\check z$ 基的六条边，六十四条链、各 $2\times10^5$ 拍）在 $c=0.4$ 给出内部 $0.007051(23)$、棱 $0.025806(105)$，在 $c=0.7$ 给出 $0.001119(12)$、$0.003578(36)$。表里每一格都为正，中心块与负顶点线都大于 $\Lambda$（「已证明的块」第 2 条）。平稳概率是否唯一、有没有别的遍历平稳概率，这些计算不能判断。
- $\eta\to0$。$\eta$ 从 $0.2$ 到 $0.1$，内部、棱、角的读数依次缩小 $4.66,\ 4.59,\ 4.64$ 倍，内部从 $0.1$ 到 $0.05$ 缩小约 $4.3$ 倍；$\eta$ 减半时 $\eta^p$ 缩小 $2^p$ 倍，所以局部的斜率 $p$ 约在 $2.1$ 到 $2.25$ 之间。除以 $\eta^2$：内部在 $c=0.9,\ 0.95$ 是 $0.0089,\ 0.0084$，棱在 $c=0.9$ 是 $0.029$，与 J.5.2「回到模型」第 11 条的首项 $0.0077$、$\tfrac2{81}\approx0.0247$ 同向趋近。
- 舍入的教训。J.5.5 数值一节的计算每拍要把态放回镜面族并修补锥的约束。前者的原因在法向：法向的读数为正，直接迭代 $4\times4$ 的态时舍入沿法向逐拍放大，即使在面的内部、远离各块，态也会离开镜面族。后者的原因是：面上的轨道常贴近棱、片与角（例如 $c=0.7$ 时棱上的轨道约有 $37\%$ 的拍离两个角中较近一个的相对距离不到 $10^{-2}$），在普通的 $4\times4$ 浮点里贴得足够近时，舍入分不清态在这些块的哪一侧，落到错的一侧后轨道数值上离开公共面（松弛量变成接近 $-1$）或停在角上，读数随之出错。只用面上坐标的正项式子计算时，每一拍的量都是正数的和与积，不离开面，也不会越过块的边界，两种修补都不需要；上表与 J.5.5 的 $c=0.55$、$0.7$ 两个读数（约 $0.0033$ 与 $0.0011$）一致。

## 尚未证明的部分

- (a) 棱与面的内部上最大法向指数为正，只有数值（与 $\eta$ 很小时 J.5.2 的首项）。卡在权重随态变：棱上 $\tilde{\mathsf S}$ 三行的和是 $1+\tilde\upsilon_b+\tilde\upsilon_{b'}+\tilde\upsilon_{b''}$ 与 $1+\tilde\upsilon_b\pm(\tilde\upsilon_{b'}-\tilde\upsilon_{b''})$，不相等，中心块的双随机与詹森的论证用不上；对方向一致的下界（对一切正向量 $x$，$\sum_b\ln(\mathsf Lx)_b\ge\sum_b\ln x_b+\ln\operatorname{cap}\mathsf L$，$\operatorname{cap}\mathsf L=\inf_{x>0}\prod_b(\mathsf Lx)_b/\prod_bx_b$，所以 $\mathfrak l\ge\tfrac13\mathbb E\ln\operatorname{cap}\mathsf L$）给出的 $\tfrac13\mathbb E\ln\operatorname{cap}\mathsf L$ 在数值上为负：$c=0.7$ 时内部约 $-0.85$、棱上约 $-0.91$，$c=0.4$ 时两处约 $-0.53$（`NUM`）。另一个读数（`NUM`）：$c=0.7$ 时，只用 $b'$、$b''$ 两行、每拍取使 $\sum_b\upsilon^-_b/\upsilon_b$ 增长最小的那一行，$\mathcal E_b$ 上的轨道始终在 $\{\min_b\upsilon_b\ge0.30\}$ 这个棱内部的紧集里，法向却以每拍约 $0.113$ 的速率衰减（$c=0.4$ 时约 $0.246$，轨道在 $\{\min_b\upsilon_b\ge0.18\}$ 里）。若这个读数可信，棱上就没有在棱内部的每个紧集上与 $\lvert\upsilon^-\rvert$ 可比、对每一种当拍的行都不减的量，证明必须用到第 $b$ 行（负顶点线所在的行）当拍的频率；这比角上的常行反例（「起伏是必需的」）更强，因为轨道不靠近任何角。

  把连续 $k$ 拍之积当成一步也不行（`NUM`）：$c=0.7$、面的内部，每条链 $6\times10^4$ 拍（舍去开头 $2\times10^4$ 拍），把不相重叠的连续 $k$ 拍之积 $P_k$ 代入 $\tfrac1{3k}\ln\operatorname{cap}P_k$，均值在 $k=16$ 时约为 $-0.15$ 到 $-0.22$、在 $k=64$ 时约为 $-0.04$ 到 $-0.055$（同样长的不同的链之间相差几个标准误），随 $k$ 增大向上表的指数 $0.001101$ 靠近；每个 $k$ 抽到的最小值都为负（$k=64$ 时约 $-0.2$ 到 $-0.3$）。用它作计算机辅助的证明，要对一切态、对下一段 $3^k$ 条行序列的条件平均取下确界并证明为正；$k\le64$ 时连均值都为负，这条捷径看来不可行。
- (b) 面上遍历平稳概率的位置已经定出（「十五个不变块」第 4 条）：每个都落在十五块之一里，正边集恰是那一块的边。没有证明的是：棱与面的内部（正边集恰为棱或整个面的全部边）上平稳概率是否存在、是否唯一、支集在哪里，例如支集是否碰到角与片（「数值」一节的读数提示棱上的轨道常贴近角）；某一块里是否另有非线性的闭不变集。法向指数的结论只对线性块逐个成立。
- (c) 即使 (a) 补成定理，到“几乎所有初态不趋于公共面”还缺一步。片（含角与负顶点线）与中心块旁已经有轨道层面的结论（「块旁的轨道」第 2、4 条），缺口在含有棱或面的内部、又碰到角的集合上。为什么不能照搬（解释）：把方向 $\mathsf u=\upsilon^-/\lvert\upsilon^-\rvert_1$ 放进状态（$\mathsf u'=\bar{\mathsf L}\mathsf u/\lvert\bar{\mathsf L}\mathsf u\rvert_1$，$\ln\lvert\upsilon^-\rvert_1$ 的增量恰是 $\ln\lvert\bar{\mathsf L}\mathsf u\rvert_1$），对含角的集合（闭的棱、整个面）用「块旁的轨道」第 3 条时，角 $\mathcal V_b^+$ 上方向为 $e_b$（只有 $\upsilon^-_b$ 不为零）的遍历平稳概率的均值是 $\mathbb E_\pi\ln\frac{1-y}{1+y}<0$（「已证明的块」第 3 条的一维块），假设必然不成立；对 $\upsilon^-$ 一次齐次、在 $e_b$ 方向有限的任何量都一样。片与角那一条只看 $(\upsilon^-_{b'},\upsilon^-_{b''})$ 两个分量，绕开了这一点，但在角 $\mathcal V_{b'}^+$ 旁这两个分量里有衰减的一个，所以只能局部用。随机持久性一类的定理，例如 M. Benaïm 与 S. J. Schreiber，*Persistence and extinction for stochastic ecological models with internal and external variables*，J. Math. Biol. 79 (2019) 393–431（[arXiv:1808.07888](https://arxiv.org/abs/1808.07888)，文献结果，未在本书形式化），框架类似，缺的也是这两点：那里是标量的乘法增长 $X'=Xf$，要求对每个遍历测度为正、$\ln f$ 有界，而这里角上的一维方向指数为负，角上 $p=1$、第 $b$ 行当拍时一维块的乘子是零。

  精确的归结有两条（手工推导，用到文献结果；都是条件结论）。第一条：设 $0<c<1$，$\mathfrak D\subset\mathfrak F$ 闭、对每一种当拍的行不变、不含纯顶点，并且方向扩大的链 $(\tau,\mathsf u,a)$ 在 $\mathfrak D$ 上的每个遍历平稳概率都有 $\mathbb E\ln\lvert\bar{\mathsf L}\mathsf u\rvert_1>0$；则从 $\mathcal A_r^{(k')}$ 里 $\upsilon^-\ne0$ 的态出发，几乎必然不趋于 $\mathfrak D$（在 $\mathfrak D$ 的一个闭邻域上 $\bar{\mathsf L}$ 的对角元有正的下界，取 $\mathfrak h=\ln\lvert\upsilon^-\rvert_1\le\ln6$，用「块旁的轨道」第 3 条）。若 $\mathsf L$ 在 $\mathfrak D$ 上元全正，这个假设等价于 (a) 在 $\mathfrak D$ 上成立：“⇐”是因为元全正时若干拍之积 $P$ 对一切方向都有 $\lvert P\mathsf u\rvert_1\ge m\lVert P\rVert_1$，$m>0$ 只依赖第一拍的矩阵，由伯克霍夫遍历定理与 Furstenberg–Kesten 定理，均值就是 $\mathfrak l(\pi)$；“⇒”还要每个遍历的 $\pi$ 有遍历的扩大提升（扩大的链费勒、方向空间紧，由克雷洛夫—博戈留博夫定理平稳提升存在，出处同 J.5.9 结论七；提升全体的端点是遍历的，出处同 J.5.6 所引的遍历分解）。能否直接用，取决于 (b)：棱或面的内部上平稳概率的支集若与角、片保持距离，它就把 (a) 变成结论。

  第二条，整个面：设 $2^{-3/2}<c<1$，(a) 对棱与面的内部成立（那里每个遍历平稳概率 $\pi$ 有 $\mathfrak l(\pi)>0$），$\tau_0\in\mathcal A_r^{(k')}$，$\upsilon^-(0)>0$，起始的行任意。则几乎必然，在 $\{\tau_n\to\mathfrak F\}$ 上下面两件事至少发生一件：(i) $\tfrac1n\sum_{k<n}\delta_{(\tau_k,\mathsf u_k,a_k)}$ 的某个极限点给“某片 $\mathcal S_b$ 上、方向为 $e_b$”的集合正质量（于是方向贴近那里的拍数有正的上密度）；(ii) 纯顶点旁 $\ln$ 乘子的负部不一致可积，即下面两条不全成立：$\lim_{\varepsilon\to0}\limsup_n\tfrac1n\sum_{k<n}\mathfrak u^-(\tau_k,\mathsf u_k,a_{k+1})\,\mathbf 1\{\tau_k\in B_\varepsilon\}=0$，以及在这些极限点上一致地 $\lim_{\varepsilon\to0}\int\widehat{\mathfrak u^-}\,\mathbf 1\{\tau\in B_\varepsilon\}\,d\mathfrak P=0$；这里 $\mathfrak u=\ln\lvert\bar{\mathsf L}\mathsf u\rvert_1$，$\mathfrak u^-=\max(-\mathfrak u,0)$，$B_\varepsilon$ 是纯顶点的 $\varepsilon$ 邻域，$\widehat{\mathfrak u^-}$ 是对下一拍的行的条件平均。

  证明要点是对“两件都不发生”的反证：面里被送到纯顶点 $q_b$ 的只有 $q_b$ 自己、并且第 $b$ 行当拍，所以平稳概率不给纯顶点质量，扩大的核在纯顶点之外连续，极限点仍是平稳概率；(i) 不发生时，由「十五个不变块」第 4 条，每个遍历分量落在一块里，棱与面的那一部分上由 (a)，其余各块上方向不在 $e_b$ 时由「已证明的块」第 1–4 条与「块旁的轨道」第 4 条证明里的 (α)(β)(γ)，均值都为正（(α)(β)(γ) 给的是 $\tfrac12\ln(\upsilon^-_{b'}\upsilon^-_{b''})$ 的增量的均值；在角与片上方向不是 $e_b$ 时，$(\upsilon^-_{b'},\upsilon^-_{b''})$ 只受 $\bar{\mathsf L}$ 的 $2\times2$ 块驱动，而 $\ln(w_1+w_2)\ge\tfrac12\ln(w_1w_2)+\ln2$，由伯克霍夫遍历定理，$\ln\lvert\bar{\mathsf L}\mathsf u\rvert_1$ 的均值不小于前者的均值）；(ii) 不发生时 $\mathfrak P\mapsto\int\hat{\mathfrak u}\,d\mathfrak P$ 在紧的极限点集上连续，有正的最小值；再用鞅的强大数律，$\lvert\upsilon^-_n\rvert_1\to\infty$，与 $\lvert\upsilon^-\rvert_1\le6$ 矛盾。其中“离开纯顶点旁时 $\mathfrak u$ 有下界”只在 $\mathfrak F$ 的某个邻域里成立（面外 $d_b=1$、$\tau_{bb}=\tau_{44}=0$ 的态上 $\bar{\mathsf L}_{bb}=0$），轨道趋于 $\mathfrak F$，只差有限多拍。(i)(ii) 都是轨道层面、不能直接检验的条件，(ii) 几乎就是证明所缺的东西本身，所以这一条是精确的归结，不是结论。
- (d) 轨道是否反复贴近公共面。「块旁的轨道」第 2、4 条只排除收敛：每次回到 $\mathcal U_\delta$ 时的 $\sum_b\ln\upsilon^-_b$ 可以任意小，片与角那一条也只说不趋于；轨道是否无穷多次任意接近这些块、在它们旁边停留的拍数是否有正的上密度，没有证明。
