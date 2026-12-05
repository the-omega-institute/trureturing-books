# J.5.5 根标架的吸引邻域：显式常数与一个二分 {#sec-klein64-root-basin}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)「根标架旁的同步」第 6 条说：$0.55\le c<1$ 时，对几乎每一条门序列，根标架旁有一个邻域，其中的单叶的态都按指数趋于根标架；邻域的半径依赖于门序列，没有给出数值。这里回答两个问题：这个邻域能不能写成显式的、与门序列无关的；离根标架远的态又怎样。

第一个问题，$c>c_3$ 时可以，$c_3\approx0.632833$ 是一个数值根。在一个根标架的四个向量组成的基里，六个非对角元按行配成三对；一拍之后每一对的大小不超过一个乘子乘以它自己，再加上另两对之积。乘子拆成一个沿轨道伸缩相消的比与一个只由当拍的行定出的因子，所以每一对的累计乘子由 [J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk) 的两种步长的游动控制。由此，沿循环的行序列，一个显式半径的邻域里的态按显式的速率收敛（「循环的行序列」）；对随机的行序列，任给失败概率 $p$，有显式的半径 $\mathfrak E(p)$，以不低于 $1-p$ 的概率，这个半径的邻域里的一切态同时收敛（「随机的行序列」）。第二个问题的答案是一个几乎必然的二分，对 $0.55\le c<1$ 成立：每个单叶的态，要么最终留在某个根标架旁，非对角元以 $\gamma_c$ 的指数速率趋于零；要么它的极限点全部落在一个闭的、向前不变的“永不到达集”里。$c>c_3$ 时邻域与永不到达集都可以写成显式的（「二分」）。永不到达集里已知有顶点族、平面族与四十八个公共面（棱与角在其中）。

没有证明的是：永不到达集里还有什么；勒贝格几乎所有的初态是否都不落到它上面；$0.55\le c\le c_3$ 时的显式常数。见最后一节。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导，另用到 J.5 已用的两条文献结果（有限马尔可夫链的强大数律、莱维零一律），并有浮点证据（`NUM`），各处分别标明。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率；随动坐标、在第 $a$ 行的顶点标架上的去相干 $E_a$、当拍的行及其马尔可夫链、$d_b$（「随动坐标里的一拍」）；随动坐标里第 $a$ 行当拍的一拍 $F_a=\Theta\circ E_a$（结论 4 第 3 条），对有限的行序列 $w=(w_1,\dots,w_m)$ 记 $F_w=F_{w_m}\circ\cdots\circ F_{w_1}$，空序列给恒等映射；一个根标架的四个向量的标号 $0,1,2,3$、模 $m_l$ 与 $\mu=D\,m$（「六个标架上的本征值」「根标架的横向」）；$g$、$r_*$、$h$、$\rho_1$、$\gamma_c$ 与对角比的一拍 $F_a$（「根标架旁的同步」，那里的 $F_a$ 就是这里的 $F_a$ 在根标架上对角的态上的限制）；顶点族、平面族、根线的锥 $\mathcal A_r$ 与公共面（「顶点族：只剩一个极化」「根的锥」）。沿用 J.5.1：$a_0$ 是出发之前那一拍的行；固定一行时的示性数 $I_j$、游动 $\mathcal Y^{\nu}_n$、漂移 $\mathfrak d_\nu=\tfrac23\ln(\nu/\sqrt c)$、本征向量 $\mathfrak h$、常数 $\mathfrak C_\nu$、零点 $\vartheta_\nu$（「两种步长的游动」）。本页另引入的记号只在本页有效：根基里的矩阵元 $\tau_{ll'}$ 与对角比 $r_l$，非对角元的大小 $\mathfrak o_l$、$\mathfrak o$，去相干之后的矩阵 $\sigma$，$c_3$，$\nu_\rho$，$\mathfrak U$，对角元之差 $\mathfrak x_l$ 与它的下界 $\mathfrak x_-$，乘子 $\mathfrak M_{a,l}$，因子 $\mathfrak f_{a,l}$，常数 $\mathfrak Q$、$\mathfrak o_\rho$、$\mathfrak B$、$\mathfrak K$，邻域 $\mathcal J(\rho,\mathfrak E)$，半径 $\mathfrak E_0$、$\mathfrak E(p)$、$\mathfrak E_*$，第 $l$ 行的游动 $\mathcal Y^{(l)}_n$，步长 $\mathfrak e(1)$、$\mathfrak e(0)$ 与游动 $\mathcal Y^{\mathfrak e}_n$，尾指数 $\mathfrak k$ 与常数 $\mathfrak C(\mathfrak e)$，三组步长 $\mathfrak e_i$ 及其 $\mathfrak k_i$、$\mathfrak C_i$，参数 $\varepsilon_2,\varepsilon_3$，阈值 $\mathfrak y_1,\mathfrak y_2,\mathfrak y_3$，拍数 $\mathfrak J_c$，概率 $\mathfrak G_c$，永不到达集 $\mathfrak X(\rho,\mathfrak E)$。与 J.5 同名而不同义的有三个：$\sigma$ 在本页是去相干之后的矩阵，不是 J.5 里以 $\sigma$ 记的那些量；$p$ 在本页是失败概率，不是顶点族的极化；$r_l$ 在本页对一切单叶的态定义，在根标架上对角的态上与 J.5 的 $r_l$ 相同，而锥 $\mathcal A_r$ 里的 $r$ 仍是根线。$\mathfrak e$ 的用法与 J.5.1 第 2 条证明里的步长相同。只在某个证明里使用的临时记号（如 $\Pi(j,n)$、$S_n$、$\mathcal Z_n$、$\mathfrak t$、$\delta_\varepsilon$、$\mathfrak E_\varepsilon$、$(\mathrm i_\gamma)$、$(\mathrm i'_\rho)$、$R$、$V$）在所在的那一段定义，不在这里列出。

## 根基里的一拍

**根基里的一拍（手工推导）。** 取第 $k$ 列根标架的四个向量作基，按「六个标架上的本征值」标作 $0,1,2,3$：第 $l$ 行在这一列的矩阵在向量 $0$ 与向量 $l$ 上取同一个本征值。对随动坐标里的单叶的态 $\tau$，记 $\tau_{ll'}$ 为它在这组基里的元，$r_l=\tau_{ll}/\tau_{00}$（$l=1,2,3$），$\{l,l',l''\}=\{1,2,3\}$，

$$
\mathfrak o_l=\max\bigl\{\lvert\tau_{l0}\rvert,\ \lvert\tau_{l'l''}\rvert\bigr\},\qquad \mathfrak o=\max_l\mathfrak o_l .
$$

当拍是第 $a$ 行时记 $\sigma=E_a\tau$，一拍之后的态是 $\tau'=\sigma^2/\operatorname{Tr}\sigma^2$。

1. 成对。第 $l$ 行把四个向量配成 $\{0,l\}$ 与 $\{l',l''\}$ 两对；三行给出三种配对，六个非对角元恰好分成三组，每组两个，所以 $\mathfrak o_1,\mathfrak o_2,\mathfrak o_3$ 管住全部非对角元。当拍是第 $a$ 行时，第 $a$ 行的两对里非对角元不变，每一对的两个对角元之和不变、差乘以 $c$；其余四个非对角元乘以 $c$。所以 $\lvert\sigma_{l0}\rvert=d_l\lvert\tau_{l0}\rvert$，$\lvert\sigma_{l'l''}\rvert=d_l\lvert\tau_{l'l''}\rvert$。$\tau_{l0}$ 与 $\tau_{l'l''}$ 是第 $l$ 行在另两列的两个系数的和与差（取适当的符号）除以 $4$，所以 $\mathfrak o_l$ 与「根标架的横向」里第 $l$ 行那一对横向系数在本征方向 $(1,\pm1)$ 上的分量的较大绝对值只差一个固定的正因子。
2. 关键不等式。设 $\rho<\tfrac12$，这一拍之前三个比都不超过 $\rho$。记

   $$
   \mathfrak U=\frac{1+c}{2(1+3\rho)},\qquad \mathfrak M_{a,l}(r)=\frac{d_l\,(\sigma_{00}+\sigma_{ll})}{\sum_t\sigma_{tt}^2}.
   $$

   则 $\sigma_{00}\ge\mathfrak U$，并且

   $$
   \mathfrak o_l(\tau')\le\mathfrak M_{a,l}(r)\,\mathfrak o_l(\tau)+\frac{2\,\mathfrak o_{l'}(\tau)\,\mathfrak o_{l''}(\tau)}{\mathfrak U^2}.
   $$

   $\mathfrak M_{a,l}(r)$ 只由 $\tau$ 的对角部分与当拍的行定出；它就是对角比为 $r$、在这个根标架上对角的态处第 $l$ 行较大的横向乘子 $2d_l(1+\mu_l)/(1+\lvert\mu\rvert^2)$（「根标架的横向」）。
3. 乘子恒等式。记 $\mathfrak x_l(r)=(1-r_l)/(1+r_1+r_2+r_3)$，即 $\tau_{00}-\tau_{ll}$。则

   $$
   \mathfrak M_{a,l}(r)=\frac{\mathfrak x_l(F_ar)}{\mathfrak x_l(r)}\cdot\frac1{\mathfrak f_{a,l}(r)},\qquad \mathfrak f_{l,l}=c,\qquad \mathfrak f_{a,l}(r)=\frac1{2c}\Bigl((1+c)+(1-c)\,\frac{r_a-r_{\bar a}}{1-r_l}\Bigr)\quad(a\ne l),
   $$

   $\bar a$ 是 $a$、$l$ 以外的那一行。在 $[0,\rho]^3$ 上 $\lvert r_a-r_{\bar a}\rvert/(1-r_l)\le\rho/(1-\rho)$，$\mathfrak x_l\in[\mathfrak x_-,1]$，其中

   $$
   \nu_\rho=\tfrac12\Bigl((1+c)-(1-c)\frac{\rho}{1-\rho}\Bigr),\qquad \mathfrak x_-=\frac{1-\rho}{1+3\rho},
   $$

   所以 $a\ne l$ 时 $\mathfrak f_{a,l}\ge\nu_\rho/c$。于是 $\ln(1/\mathfrak f_{a,l})$ 不超过 J.5.1 的游动（取 $\nu=\nu_\rho$、固定的行是 $l$）在这一拍的步长的相反数：当拍是第 $l$ 行时是 $-\ln c$，否则是 $-\ln(\nu_\rho/c)$。记这条游动为 $\mathcal Y^{(l)}_n$。每一拍恰有一行当拍，所以 $\mathcal Y^{(1)}_n+\mathcal Y^{(2)}_n+\mathcal Y^{(3)}_n=n\bigl(\ln c+2\ln(\nu_\rho/c)\bigr)=3n\,\mathfrak d_{\nu_\rho}$，与行序列无关。$\nu_\rho>\sqrt c$，即 $\mathfrak d_{\nu_\rho}>0$，当且仅当 $\rho<\tfrac12(1-\sqrt c)$。
4. 对角留在盒子里。设 $\tfrac12<c<1$，$r_*\le\rho<\tfrac12$，这一拍之前三个比都不超过 $\rho$。记 $r'$ 为 $\tau'$ 的对角比，$\mathfrak o=\mathfrak o(\tau)$。则对 $t=1,2,3$，

   $$
   \frac{(F_ar)_t}{1+3\mathfrak o^2/\sigma_{00}^2}\ \le\ r'_t\ \le\ (F_ar)_t+\frac{3\mathfrak o^2}{\sigma_{00}^2}.
   $$

   由「根标架旁的同步」第 2 条 (b)（那里的推导对 $\tfrac12<c<1$ 都成立），$F_ar\in[0,h(\rho)]^3$。所以只要

   $$
   \mathfrak o\le\mathfrak o_\rho=\mathfrak U\sqrt{\tfrac13\bigl(\rho-h(\rho)\bigr)},
   $$

   一拍之后三个比仍不超过 $\rho$，标号 $0$ 仍是最大的对角元；$r_*<\rho<\tfrac12$ 时 $h(\rho)<\rho$，$\mathfrak o_\rho>0$。这时还有 $\lvert\ln\mathfrak x_l(r')-\ln\mathfrak x_l(F_ar)\rvert\le\mathfrak Q\,\mathfrak o^2$，$\mathfrak Q=3\bigl(3+1/(1-\rho)\bigr)/\mathfrak U^2$。不论 $\mathfrak o$ 多大，都有 $\max_tr'_t\le h\bigl(\max\{\max_tr_t,\,r_*\}\bigr)+3\mathfrak o^2/\mathfrak U^2$。

证明。第 1 条：「根的锥」开头写出了根基里的去相干，那里的一对是当拍那一行的矩阵取同一个本征值的两个向量；第 $l$ 行的矩阵在向量 $0$ 与向量 $l$ 上取同一个本征值，所以第 $l$ 行的两对是 $\{0,l\}$ 与 $\{l',l''\}$。第 $k$ 列的三个矩阵在这组基里对角；$j\ne k$ 时 $P_{b,j}$ 与 $P_{b,k}$ 交换、与第 $k$ 列另两行的矩阵反交换，所以它把每个基向量送到它在第 $b$ 行配对里的伙伴的 $\pm1$ 倍。于是由 $\tau=\tfrac14\bigl(I+\sum\zeta_{b,j}P_{b,j}\bigr)$，每个非对角元恰含同一行在另两列的两个系数，各带 $\pm\tfrac14$；同一行的两个非对角元给出这两个系数的两种带号组合。

第 2 条：

$$
\tau'_{l0}=\frac{\sigma_{l0}(\sigma_{ll}+\sigma_{00})+\sigma_{ll'}\sigma_{l'0}+\sigma_{ll''}\sigma_{l''0}}{\operatorname{Tr}\sigma^2},\qquad \tau'_{l'l''}=\frac{\sigma_{l'l''}(\sigma_{l'l'}+\sigma_{l''l''})+\sigma_{l'0}\sigma_{0l''}+\sigma_{l'l}\sigma_{ll''}}{\operatorname{Tr}\sigma^2}.
$$

$\operatorname{Tr}\sigma^2\ge\sum_t\sigma_{tt}^2$，所以第一式的线性项的系数不超过 $\mathfrak M_{a,l}(r)$。第二式里 $\sigma_{l'l'}+\sigma_{l''l''}<\sigma_{00}+\sigma_{ll}$：两边之差在 $a=l$ 时是 $\tau_{00}(1+r_l-r_{l'}-r_{l''})$，否则是它的 $c$ 倍，而 $\rho<\tfrac12$ 时它为正。二次项：$\{l,l'\}$ 是第 $l''$ 行的一对，$\{0,l'\}$ 是第 $l'$ 行的一对，所以 $\lvert\sigma_{ll'}\sigma_{l'0}\rvert\le\mathfrak o_{l''}\mathfrak o_{l'}$，其余三项同理（去相干只把非对角元乘以 $1$ 或 $c$）。分母：$\operatorname{Tr}\sigma^2\ge\sigma_{00}^2$；向量 $0$ 与第 $a$ 个配成一对，所以 $\sigma_{00}=\tfrac12\bigl((1+c)\tau_{00}+(1-c)\tau_{aa}\bigr)\ge\tfrac12(1+c)\tau_{00}$，而 $\tau_{00}=1/(1+r_1+r_2+r_3)\ge1/(1+3\rho)$。这里只用到这一拍之前三个比都不超过 $\rho$。对角的态：$\sigma_{tt}$ 是 $E_a\tau$ 的本征值，按「六个标架上的本征值」，$\mu_l=\sigma_{00}+\sigma_{ll}-\sigma_{l'l'}-\sigma_{l''l''}$，又 $\sum_t\sigma_{tt}=1$，所以 $\sigma_{00}+\sigma_{ll}=\tfrac12(1+\mu_l)$，$\sum_t\sigma_{tt}^2=\tfrac14(1+\lvert\mu\rvert^2)$。

第 3 条：$F_ar$ 的对角元是 $\sigma_{tt}^2/\sum_s\sigma_{ss}^2$，所以 $\mathfrak x_l(F_ar)=(\sigma_{00}^2-\sigma_{ll}^2)/\sum_t\sigma_{tt}^2$，$\mathfrak M_{a,l}\,\mathfrak x_l(r)/\mathfrak x_l(F_ar)=d_l(\tau_{00}-\tau_{ll})/(\sigma_{00}-\sigma_{ll})$。$a=l$ 时 $\{0,l\}$ 是一对，$\sigma_{00}-\sigma_{ll}=c(\tau_{00}-\tau_{ll})$，$d_l=1$；$a\ne l$ 时两对是 $\{0,a\}$ 与 $\{l,\bar a\}$，$\sigma_{00}-\sigma_{ll}=\tfrac12\bigl((1+c)(\tau_{00}-\tau_{ll})+(1-c)(\tau_{aa}-\tau_{\bar a\bar a})\bigr)$，$d_l=c$。$\nu_\rho>\sqrt c$ 化为 $(1-c)\rho/(1-\rho)<(1-\sqrt c)^2$，即 $\rho/(1-\rho)<(1-\sqrt c)/(1+\sqrt c)$。

第 4 条：$(\sigma^2)_{tt}=\sigma_{tt}^2+\sum_{s\ne t}\sigma_{ts}^2$，后一项在 $0$ 与 $3\mathfrak o^2$ 之间，所以 $r'_t=(\sigma^2)_{tt}/(\sigma^2)_{00}$ 夹在所写的两端之间，$(F_ar)_t=\sigma_{tt}^2/\sigma_{00}^2$。由第 2 条 $\sigma_{00}\ge\mathfrak U$，于是 $r'_t\le h(\rho)+3\mathfrak o^2/\mathfrak U^2$；$h(\rho)<\rho$ 由「根标架旁的同步」第 2 条 (b) 的证明得到（$\rho<\tfrac12<\tfrac14(1+c)^2$）。两端都在 $[0,\rho]^3$ 里时 $\lvert r'_t-(F_ar)_t\rvert\le3\mathfrak o^2/\mathfrak U^2$（下端：$x/(1+x)\le x$），而在 $[0,\rho]^3$ 上 $\sum_t\lvert\partial\ln\mathfrak x_l/\partial r_t\rvert\le1/(1-\rho)+3$，由中值不等式得 $\mathfrak Q$。最后一个不等式：$F_a$ 把 $[0,\rho']^3$ 映进 $[0,h(\rho')]^3$（$r_*\le\rho'\le\tfrac14(1+c)^2$），取 $\rho'=\max\{\max_tr_t,r_*\}$。

## 循环的行序列

**邻域。** 对 $0<\rho<\tfrac12$ 与 $\mathfrak E>0$，记 $\mathcal J(\rho,\mathfrak E)$ 为这样的单叶的态（在随动坐标里）：有一个根标架与它的一个标号 $0$，使三个比都不超过 $\rho$，六个非对角元的绝对值都不超过 $\mathfrak E$。它是三个根标架、各四种标号的十二块之并，是闭集。$\mathfrak E\le\tfrac1{20}$ 时，一块里的态在十二条根线中布居最大的恰是标号 $0$ 的那条：它上面的布居 $\tau_{00}\ge1/(1+3\rho)>\tfrac25$；同一根标架另三个向量上的不超过 $\rho\,\tau_{00}$；另两个根标架的向量都是 $\tfrac12(\pm z_0\pm z_1\pm z_2\pm z_3)$（$z_l$ 是标号 $l$ 的向量，见「根的锥」），上面的布居不超过 $\tfrac14(1+12\mathfrak E)\le\tfrac25$。所以这时十二块两两不交。

**引理（循环的行序列，手工推导）。** 设 $c_3<c<1$，$r_*<\rho<\tfrac12(1-\sqrt c)$；这个区间不空，当且仅当 $c>c_3$，$c_3$ 是方程 $r_*(c)=\tfrac12(1-\sqrt c)$ 在 $(\tfrac12,1)$ 里唯一的根，$c_3\approx0.632833$（数值根）。记

$$
\mathfrak B=\frac4{\mathfrak x_-},\qquad \mathfrak K=\mathfrak B\Bigl(\frac{\nu_\rho}{c^2}\Bigr)^{2/3},\qquad \mathfrak E_0=\min\Bigl\{\frac{\mathfrak o_\rho}{\mathfrak K},\ \frac1{\mathfrak K}\sqrt{\frac{(1-e^{-2\mathfrak d_{\nu_\rho}})\ln2}{\mathfrak Q}},\ \frac{\mathfrak U^2(1-e^{-\mathfrak d_{\nu_\rho}})\,e^{-\mathfrak d_{\nu_\rho}}}{2\mathfrak K^2}\Bigr\}.
$$

称一条行序列是循环的，如果每一拍都换行，而且三行按同一个方向轮流（$1,2,3,1,2,3,\dots$ 或 $1,3,2,1,3,2,\dots$，从任何一行开始）。设 $0<\mathfrak E\le\mathfrak E_0$，$\tau_0\in\mathcal J(\rho,\mathfrak E)$。则沿任何一条循环的行序列，以使 $\tau_0$ 落在 $\mathcal J(\rho,\mathfrak E)$ 里的那个根标架与标号计，对一切 $n$：三个比都不超过 $\rho$，并且

$$
\mathfrak o(n)\le\mathfrak K\,\mathfrak E\,e^{-\mathfrak d_{\nu_\rho}n}.
$$

例：$c=0.8$、$\rho=0.0169$ 时 $\nu_\rho\approx0.8983$，$\mathfrak d_{\nu_\rho}\approx2.87\times10^{-3}$，$\mathfrak E_0\approx3.6\times10^{-5}$（三项里第三项最小）。

证明。$c_3$：记 $t=\sqrt c\in(2^{-1/2},1)$，$r_*<\tfrac12(1-t)$ 化为 $2(1-t)(1+t)^2<\bigl(t^2+\sqrt{2t^2-1}\bigr)^2$。左边的导数是 $-2(1+t)(3t-1)<0$，右边递增；$t\to2^{-1/2}$ 时左边约为 $1.71$、右边是 $\tfrac14$，$t\to1$ 时左边趋于 $0$、右边趋于 $4$。所以恰有一个根。

先证一个两处都用的估计。记 $r(i)$、$\mathfrak o(i)$、$\mathfrak o_l(i)$ 为第 $i$ 拍之后的值（$i=0$ 是初态），第 $i+1$ 拍的行是 $a_{i+1}$，$S_n=\sum_{i<n}\mathfrak o(i)^2$。设对 $0\le i<n$ 都有 $r(i)\in[0,\rho]^3$ 与 $\mathfrak o(i)\le\mathfrak o_\rho$，则由第 4 条 $r(n)\in[0,\rho]^3$，并且对每个 $l$

$$
\mathfrak o_l(n)\le\frac{e^{\mathfrak QS_n}}{\mathfrak x_-}\Bigl[e^{-\mathcal Y^{(l)}_n}\,\mathfrak o_l(0)+\frac2{\mathfrak U^2}\sum_{j<n}e^{-(\mathcal Y^{(l)}_n-\mathcal Y^{(l)}_{j+1})}\,\mathfrak o_{l'}(j)\,\mathfrak o_{l''}(j)\Bigr].
$$

这是逐行展开：第 2 条的系数都不为负，迭代得 $\mathfrak o_l(n)\le\Pi(0,n)\,\mathfrak o_l(0)+\tfrac2{\mathfrak U^2}\sum_{j<n}\Pi(j+1,n)\,\mathfrak o_{l'}(j)\mathfrak o_{l''}(j)$，$\Pi(j,n)=\prod_{i=j}^{n-1}\mathfrak M_{a_{i+1},l}\bigl(r(i)\bigr)$。由第 3 条，$\Pi(j,n)$ 是 $\prod_i\mathfrak x_l(F_{a_{i+1}}r(i))/\mathfrak x_l(r(i))$ 与 $\prod_i1/\mathfrak f_{a_{i+1},l}(r(i))$ 之积；后者不超过 $e^{-(\mathcal Y^{(l)}_n-\mathcal Y^{(l)}_j)}$；前者等于 $\dfrac{\mathfrak x_l(r(n))}{\mathfrak x_l(r(j))}\prod_{i=j}^{n-1}\dfrac{\mathfrak x_l(F_{a_{i+1}}r(i))}{\mathfrak x_l(r(i+1))}$，由第 4 条不超过 $e^{\mathfrak QS_n}/\mathfrak x_-$。

引理：对 $n$ 归纳证明三个比都不超过 $\rho$ 且 $\mathfrak o(n)\le\mathfrak K\mathfrak Ee^{-\mathfrak dn}$，这里简记 $\mathfrak d=\mathfrak d_{\nu_\rho}$。$n=0$ 时成立（$\mathfrak K\ge1$）。设对 $i<n$ 成立，则 $\mathfrak o(i)\le\mathfrak K\mathfrak E_0\le\mathfrak o_\rho$（$\mathfrak E_0$ 的第一项），上面的估计可用；$S_n\le\mathfrak K^2\mathfrak E^2/(1-e^{-2\mathfrak d})$，由第二项 $\mathfrak QS_n\le\ln2$。循环的行序列里连续三拍各有每一行恰好一次，贡献 $3\mathfrak d$；多出的一拍至少贡献 $\ln c$，多出的两拍至少贡献 $\ln c+\ln(\nu_\rho/c)=\ln\nu_\rho$。而 $\mathfrak d-\ln c=\tfrac23\ln(\nu_\rho/c^2)$，$2\mathfrak d-\ln\nu_\rho=\tfrac13\ln(\nu_\rho/c^2)$，$\nu_\rho>\sqrt c>c^2$，所以 $j\le n$ 时 $e^{-(\mathcal Y^{(l)}_n-\mathcal Y^{(l)}_j)}\le(\nu_\rho/c^2)^{2/3}e^{-\mathfrak d(n-j)}$。代入，$\tfrac2{\mathfrak x_-}(\nu_\rho/c^2)^{2/3}=\tfrac12\mathfrak K$，

$$
\mathfrak o_l(n)\le\tfrac12\mathfrak K\,\mathfrak E\,e^{-\mathfrak dn}\Bigl[1+\frac{2\mathfrak K^2\mathfrak E\,e^{\mathfrak d}}{\mathfrak U^2}\sum_{j<n}e^{-\mathfrak dj}\Bigr]\le\tfrac12\mathfrak K\,\mathfrak E\,e^{-\mathfrak dn}\Bigl[1+\frac{2\mathfrak K^2\mathfrak E\,e^{\mathfrak d}}{\mathfrak U^2(1-e^{-\mathfrak d})}\Bigr],
$$

由第三项方括号不超过 $2$，归纳闭合。

## 随机的行序列

**游动的尾（手工推导，推广 J.5.1 第 4 条的上界）。** 固定一行，$I_j$ 同 J.5.1。取两个实数 $\mathfrak e(1),\mathfrak e(0)$，令 $\mathcal Y^{\mathfrak e}_n=\sum_{j=1}^n\mathfrak e(I_j)$；$\mathfrak e(1)=\ln c$、$\mathfrak e(0)=\ln(\nu/c)$ 时就是 $\mathcal Y^{\nu}_n$。设平稳的漂移 $\tfrac13\mathfrak e(1)+\tfrac23\mathfrak e(0)<0$，且 $\max\{\mathfrak e(1),\mathfrak e(0)\}>0$。记

$$
\mathfrak T_\vartheta=\begin{pmatrix}\tfrac12e^{\vartheta\mathfrak e(1)}&\tfrac12e^{\vartheta\mathfrak e(0)}\\ \tfrac14e^{\vartheta\mathfrak e(1)}&\tfrac34e^{\vartheta\mathfrak e(0)}\end{pmatrix}
$$

（与 J.5.1 第 2 条的矩阵同型）。则恰有一个 $\mathfrak k>0$ 使 $\mathfrak T_{\mathfrak k}$ 较大的本征值等于一，它是方程 $1-\tfrac12e^{\vartheta\mathfrak e(1)}-\tfrac34e^{\vartheta\mathfrak e(0)}+\tfrac14e^{\vartheta(\mathfrak e(1)+\mathfrak e(0))}=0$ 的根。记 $\mathfrak h$ 为 $\mathfrak T_{\mathfrak k}$ 的正的右本征向量，$\mathfrak h(1)/\mathfrak h(0)=\tfrac12e^{\mathfrak k\mathfrak e(0)}/\bigl(1-\tfrac12e^{\mathfrak k\mathfrak e(1)}\bigr)$，$\mathfrak C(\mathfrak e)=\max\{\mathfrak h(1)/\mathfrak h(0),\ \mathfrak h(0)/\mathfrak h(1)\}$。按 J.5.1 的约定（$I_0$ 是出发之前那一拍的示性数），对每个 $y>0$ 与每个 $I_0$，

$$
\Pr\Bigl(\sup_{n\ge0}\mathcal Y^{\mathfrak e}_n\ge y\mathrel{\Big|}I_0\Bigr)\le\mathfrak C(\mathfrak e)\,e^{-\mathfrak k y}.
$$

$\mathfrak e(1)=-\ln c$、$\mathfrak e(0)=-\ln(\nu/c)$ 时游动是 $-\mathcal Y^{\nu}_n$，$\mathfrak k=\lvert\vartheta_\nu\rvert$，$\mathfrak C(\mathfrak e)=\mathfrak C_\nu$，这就是 J.5.1 第 4 条的上界。

证明。同 J.5.1 第 2、3 条：$\vartheta\mapsto\ln$（$\mathfrak T_\vartheta$ 较大的本征值）是凸的，在 $0$ 处为零，导数是平稳的漂移，为负；正矩阵较大的本征值不小于它的对角元，而有一个步长为正，所以它在 $\vartheta\to\infty$ 时趋于无穷。于是恰有一个正的零点；方程的左边是 $\det(I-\mathfrak T_\vartheta)$。$\mathfrak h$ 的比由 $\mathfrak T_{\mathfrak k}\mathfrak h=\mathfrak h$ 的第一行得到，分母为正，因为对角元小于本征值 $1$。$\mathcal Z_n=e^{\mathfrak k\mathcal Y^{\mathfrak e}_n}\mathfrak h(I_n)$ 是正的鞅；记 $\mathfrak t$ 为 $\mathcal Y^{\mathfrak e}_n\ge y$ 的第一拍，$\mathfrak h(I_0)=\mathbb E\,\mathcal Z_{\mathfrak t\wedge n}\ge\Pr(\mathfrak t\le n)\,e^{\mathfrak ky}\min\mathfrak h$，令 $n\to\infty$。

**定理（随机的行序列，手工推导）。** 设 $c_3<c<1$，$r_*<\rho<\tfrac12(1-\sqrt c)$，$0<\varepsilon_2<2\mathfrak d_{\nu_\rho}$，$0<\varepsilon_3<\mathfrak d_{\nu_\rho}$，$0<p<1$。取三组步长

$$
\mathfrak e_1=\Bigl(-\ln c,\ -\ln\frac{\nu_\rho}c\Bigr),\qquad \mathfrak e_2=\Bigl(-2\ln c+\varepsilon_2,\ -2\ln\frac{\nu_\rho}c+\varepsilon_2\Bigr),\qquad \mathfrak e_3=\Bigl(2\ln c-3\mathfrak d_{\nu_\rho}+\varepsilon_3,\ 2\ln\frac{\nu_\rho}c-3\mathfrak d_{\nu_\rho}+\varepsilon_3\Bigr)
$$

（每组依次是 $\mathfrak e(1),\mathfrak e(0)$），它们都满足上一段的条件；记相应的 $\mathfrak k_i$、$\mathfrak C_i=\mathfrak C(\mathfrak e_i)$，$\mathfrak y_i=\ln(9\mathfrak C_i/p)/\mathfrak k_i$，

$$
\mathfrak E(p)=\min\Bigl\{\frac{\mathfrak o_\rho}{\mathfrak B}\,e^{-\mathfrak y_1},\ \frac1{\mathfrak B}\sqrt{\frac{(1-e^{-\varepsilon_2})\ln2}{3\mathfrak Q}}\;e^{-\mathfrak y_2/2},\ \frac{c\,\mathfrak U^2(1-e^{-\varepsilon_3})}{2\mathfrak B^2\nu_\rho}\,e^{-\mathfrak y_3}\Bigr\}.
$$

按 J.5.1 的约定，对每个 $a_0$，以不低于 $1-p$ 的概率，行序列使下面的事对 $\mathcal J(\rho,\mathfrak E(p))$ 里的一切单叶的初态同时成立：以使初态落在其中的那个根标架与标号计，对一切 $n$ 与 $l$，三个比都不超过 $\rho$，并且

$$
\mathfrak o_l(n)\le\mathfrak B\,\mathfrak E(p)\,e^{-\mathcal Y^{(l)}_n}.
$$

由 J.5.1 第 1 条，几乎必然 $\mathcal Y^{(l)}_n/n\to\mathfrak d_{\nu_\rho}$，所以在这个事件上几乎必然 $\limsup_n\tfrac1n\ln\mathfrak o(n)\le-\mathfrak d_{\nu_\rho}$。$\mathfrak E(p)$ 换成任何更小的正数，结论不变。

证明。三组步长的平稳漂移依次是 $-\mathfrak d_{\nu_\rho}$、$-2\mathfrak d_{\nu_\rho}+\varepsilon_2$、$-\mathfrak d_{\nu_\rho}+\varepsilon_3$，都为负；$\mathfrak e_1(1)$、$\mathfrak e_2(1)$ 与 $\mathfrak e_3(0)=-\ln c+\varepsilon_3$ 为正。对第 $l$ 行，三条游动依次是 $-\mathcal Y^{(l)}_n$、$-2\mathcal Y^{(l)}_n+\varepsilon_2n$、$2\mathcal Y^{(l)}_n-(3\mathfrak d_{\nu_\rho}-\varepsilon_3)n$。记事件

- (Y1) $\sup_n\bigl(-\mathcal Y^{(l)}_n\bigr)\le\mathfrak y_1$，
- (Y2) $\sup_n\bigl(-2\mathcal Y^{(l)}_n+\varepsilon_2n\bigr)\le\mathfrak y_2$，
- (Y3) $\sup_n\bigl(2\mathcal Y^{(l)}_n-(3\mathfrak d_{\nu_\rho}-\varepsilon_3)n\bigr)\le\mathfrak y_3$，

对三行 $l$ 共九个。由上一段，每个的补的概率不超过 $\mathfrak C_ie^{-\mathfrak k_i\mathfrak y_i}=p/9$，所以九个同时成立的概率不低于 $1-p$。它们只依赖于行序列。在这个事件上取 $\tau_0\in\mathcal J(\rho,\mathfrak E)$，$\mathfrak E\le\mathfrak E(p)$，对 $n$ 归纳证明 $\mathfrak o_l(n)\le\mathfrak B\mathfrak Ee^{-\mathcal Y^{(l)}_n}$ 与三个比不超过 $\rho$。$n=0$ 时成立。设对 $i<n$ 成立。由 (Y1)，$\mathfrak o(i)\le\mathfrak B\mathfrak Ee^{\mathfrak y_1}\le\mathfrak o_\rho$（第一项），引理证明里的估计可用。由 (Y2)，$S_n\le\sum_i\sum_l\mathfrak B^2\mathfrak E^2e^{-2\mathcal Y^{(l)}_i}\le3\mathfrak B^2\mathfrak E^2e^{\mathfrak y_2}/(1-e^{-\varepsilon_2})$，由第二项 $\mathfrak QS_n\le\ln2$。二次项：$-\mathcal Y^{(l')}_j-\mathcal Y^{(l'')}_j=\mathcal Y^{(l)}_j-3\mathfrak d_{\nu_\rho}j$，$\mathcal Y^{(l)}_{j+1}\le\mathcal Y^{(l)}_j+\ln(\nu_\rho/c)$，再由 (Y3)，

$$
e^{-(\mathcal Y^{(l)}_n-\mathcal Y^{(l)}_{j+1})}\,\mathfrak o_{l'}(j)\,\mathfrak o_{l''}(j)\le\mathfrak B^2\mathfrak E^2\,\frac{\nu_\rho}c\,e^{-\mathcal Y^{(l)}_n}\,e^{2\mathcal Y^{(l)}_j-3\mathfrak d_{\nu_\rho}j}\le\mathfrak B^2\mathfrak E^2\,\frac{\nu_\rho}c\,e^{\mathfrak y_3}\,e^{-\varepsilon_3j}\,e^{-\mathcal Y^{(l)}_n}.
$$

代入估计，方括号不超过 $\mathfrak Ee^{-\mathcal Y^{(l)}_n}\bigl[1+2\mathfrak B^2\mathfrak E\,\nu_\rho\,e^{\mathfrak y_3}/\bigl(c\,\mathfrak U^2(1-e^{-\varepsilon_3})\bigr)\bigr]$，由第三项它不超过 $2\mathfrak Ee^{-\mathcal Y^{(l)}_n}$，于是 $\mathfrak o_l(n)\le(4/\mathfrak x_-)\mathfrak Ee^{-\mathcal Y^{(l)}_n}$，归纳闭合。

**与「根标架旁的同步」第 6 条的关系。** $c>c_3$ 时，这条定理是第 6 条的显式补充，两者并存。好事件只依赖于行序列，所以在它上面，邻域里的一切态同时收敛；取 $p=1/m$ 并对 $m$ 取并，几乎每一条行序列都有一个与态无关的正的半径，这是第 6 条的形式，而且半径小于 $\mathfrak E(p)$ 的概率不超过 $p$。$\mathfrak E(p)$ 是 $p$ 的三个正的幂次的常数倍中最小的一个；反过来读，半径 $\mathfrak E$ 给定时失败概率不超过 $\mathfrak E$ 的 $\min\{\mathfrak k_1,2\mathfrak k_2,\mathfrak k_3\}$ 次方的常数倍。代价是：速率是 $\mathfrak d_{\nu_\rho}$，盒子是 $[0,\rho]^3$ 而 $\rho<\tfrac12(1-\sqrt c)$，没有给出对角部分的同步。第 6 条独有的是 $0.55\le c\le c_3$ 这一段、任意 $\gamma<\gamma_c$ 的速率与同步。例：$c=0.8$ 时 $\mathfrak d_{\nu_\rho}$ 不超过约 $2.9\times10^{-3}$（$\rho\downarrow r_*$ 时的值），而 J.5「一般的初态（`NUM`）」里 $\gamma_c$ 的浮点估计约为 $4.4\times10^{-3}$。

## 二分

**二分（手工推导）。** 设 $0.55\le c<1$，$\rho_1$ 同「根标架旁的同步」第 3 条（$r_*<\rho_1<\tfrac12$）。有一个只依赖于 $c$ 与 $\rho_1$ 的 $\mathfrak E_*\in(0,\tfrac1{20}]$（由第 6 条的证明得到，没有给出数值），使得对每个单叶的初态与每个 $a_0$，几乎必然地恰好发生下面两件事之一。

1. 有一个根标架与一个标号（下面的 $r_l$、$\tau_{ll'}$ 都按它们计），使得在随动坐标里：从某一拍起三个比都不超过 $\rho_1$，并且 $\limsup_n\max_lr_l(n)\le r_*$；六个非对角元都满足 $\limsup_n\tfrac1n\ln\lvert\tau_{ll'}(n)\rvert\le-\gamma_c$；对角部分与这个根标架上的轨道同步，即同一条行序列下从任何一拍、从 $[0,\rho_1]^3$ 的任何一点出发的根标架上的轨道 $\hat r(n)$ 都满足 $\lVert r(n)-\hat r(n)\rVert\to0$；对角部分本身不收敛，本征值也不收敛。在原来的坐标里，这个根标架是累计的门 $\Gamma_n$ 把它送到的那一个，随门移动。若初态在某条根线的锥里，这个根标架就是那条根线所在的那一个，标号 $0$ 就是那条根线。
2. $\tilde\tau_n$ 只有限次落在 $\mathcal J(\rho_1,\mathfrak E_*)$ 里，它的一切极限点都在 $\mathfrak X(\rho_1,\mathfrak E_*)$ 里，其中

   $$
   \mathfrak X(\rho,\mathfrak E)=\bigl\{\tau:\ \text{没有有限的行序列}\ w\ \text{使}\ F_w\tau\in\operatorname{int}\mathcal J(\rho,\mathfrak E)\bigr\}
   $$

   是闭的，每个 $F_a$ 把它映进自身。

此外，每当 $\tilde\tau_n\in\mathcal J(\rho_1,\mathfrak E_*)$，给定此前的历史，第 1 种情形的条件概率不小于 $\tfrac12$。$c>c_3$ 时可以写成显式的：对每个 $\rho\in\bigl(r_*,\tfrac12(1-\sqrt c)\bigr)$，第 2 种情形里 $\tilde\tau_n$ 也只有限次落在 $\mathcal J(\rho,\mathfrak E_0)$ 里，一切极限点也在 $\mathfrak X(\rho,\mathfrak E_0)$ 里；每当 $\tilde\tau_n\in\mathcal J(\rho,\mathfrak E_0)$，给定此前的历史，第 1 种情形的条件概率不小于

$$
\mathfrak G_c=\tfrac12\,4^{-\mathfrak J_c},
$$

$\mathfrak J_c$ 是使 $\mathfrak K\mathfrak E_0e^{-\mathfrak d_{\nu_\rho}\mathfrak J_c}\le\mathfrak E(1/2)$ 的最小的非负整数，$\mathfrak E(1/2)$ 是「随机的行序列」里 $p=\tfrac12$ 的半径（取定一组 $\varepsilon_2,\varepsilon_3$）。$\mathfrak G_c$ 极小，它只说明这个条件概率有一个显式的正的下界。

**永不到达集里已知的族（手工推导）。** 下面三类态对每一条门序列留在类里，并且与每个 $\mathcal J(\rho,\mathfrak E)$（$\rho<\tfrac12$，$\mathfrak E\le\tfrac1{20}$）不交，所以在每个 $\mathfrak X(\rho,\mathfrak E)$ 里，从其中出发的态对每一条门序列都是第 2 种情形。

1. 顶点族，含平谱。顶点在每个根标架的四个向量上恰有两个分量是 $\pm1/\sqrt2$，另两个是零（根线与顶点线夹角的余弦是 $0$ 或 $1/\sqrt2$），所以顶点族的态在每个根标架上的对角元两两相等，最大的两个相等；无论哪个向量作标号 $0$，总有一个比不小于一。族在每一拍下不变（「顶点族：只剩一个极化」）。
2. 平面族。只有一个系数 $\zeta_{b,k}$ 不为零：在第 $k$ 列的根标架上对角元两两相等；在另两个根标架上四个对角元都是 $\tfrac14$，因为 $P_{b,k}$ 与那里的某个对角矩阵反交换，在那里的基向量上期望为零。比都不小于一。族在每一拍下不变（同上，与 [J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)）。
3. 四十八个公共面 $\mathcal A_r\cap\mathcal A_{\check r}$（$r,\check r$ 是不同根标架的根线；棱与角在其中）。对每一条门序列不变（「根的锥」第 8 条）。由「根的锥」第 2 条，公共面上的态在 $r$ 与 $\check r$ 上的布居都是十二条根线里最大的；而 $\mathcal J(\rho,\mathfrak E)$ 里的态，十二条根线里布居最大的只有一条（「邻域」）。所以公共面与整个 $\mathcal J(\rho,\mathfrak E)$ 不交，不只是与它的内部不交。

证明。(a) 条件化。行序列自己是一条马尔可夫链，$\tilde\tau_n=F_{a_n}\tilde\tau_{n-1}$ 由初态与行序列定出；给定到第 $n$ 拍为止的历史，此后的行序列的分布只依赖于 $a_n$，就是以 $a_n$ 为“出发之前那一拍的行”的分布。下面的条件概率都是这个意思。

(b) 不显式的半径。取 $0<\varepsilon<\gamma_c/8$，第 6 条的证明对 $\gamma=\gamma_c-2\varepsilon$ 成立。记 $C(\omega)$ 为使那里的 $A_b(j\to n)\le Ce^{-\gamma_c(n-j)+\varepsilon n}$ 对一切 $b$、一切 $0\le j\le n$ 与从 $[0,\rho_1]^3$ 的一切点出发的根标架上的轨道成立的最小常数，$\omega$ 是此后的行序列。$A_b(j\to n)$ 是出发点的连续函数的有限积，所以 $C(\omega)$ 是对可数个 $(b,j,n)$ 与有理出发点取的上确界，是行序列的可测函数；那里的证明说明它几乎必然有限，对每个 $a_0$ 都如此。那里需要的半径是 $C$ 的一个显式的、正的、递减的函数（方括号不超过 $2$、$\Delta$ 之和的条件，以及横向小到对角部分留在 $[0,\rho_1]^3$ 里，后者由第 4 条可取 $\mathfrak o\le\mathfrak o_{\rho_1}$），记为 $\delta_\varepsilon(\omega)$，它也可测、几乎必然为正。所以有 $\mathfrak E_\varepsilon\in(0,\tfrac1{20}]$，使对三个 $a_0$ 都有：以不低于 $\tfrac12$ 的概率，$\delta_\varepsilon(\omega)$ 不小于 $\mathfrak E_\varepsilon$ 按第 1 条的固定因子换算成横向分量的值。记 $(\mathrm i_\gamma)$ 为事件“有一个固定的根标架与标号，从某一拍起三个比都不超过 $\rho_1$，且 $\limsup_n\tfrac1n\ln\mathfrak o(n)\le-\gamma$”；它可测（对起始的拍与十二种根标架和标号取并），去掉开头有限拍不改变它。若 $\tilde\tau_n\in\mathcal J(\rho_1,\mathfrak E_\varepsilon)$ 而此后的行序列的半径足够，第 6 条从第 $n$ 拍起给出 $(\mathrm i_\gamma)$。由 (a)，在 $\{\tilde\tau_n\in\mathcal J(\rho_1,\mathfrak E_\varepsilon)\}$ 上，给定此前的历史，$(\mathrm i_\gamma)$ 的条件概率不小于 $\tfrac12$。

(c) 零一律。由莱维零一律，给定到第 $n$ 拍的历史时 $(\mathrm i_\gamma)$ 的条件概率几乎必然趋于它的示性函数，所以无穷多次落在 $\mathcal J(\rho_1,\mathfrak E_\varepsilon)$ 里几乎必然推出 $(\mathrm i_\gamma)$。反过来 $(\mathrm i_\gamma)$ 推出从某拍起一直在其中。取 $\mathfrak E_*=\mathfrak E_\varepsilon$，$\varepsilon=\gamma_c/16$。在 $(\mathrm i_{7\gamma_c/8})$ 上，对每个有理的 $\varepsilon'\in(0,\gamma_c/8)$，态从某拍起一直在 $\mathcal J(\rho_1,\mathfrak E_{\varepsilon'})$ 里，所以几乎必然 $(\mathrm i_{\gamma_c-2\varepsilon'})$；取交得 $\limsup_n\tfrac1n\ln\mathfrak o(n)\le-\gamma_c$。

(d) 第 1 种情形的其余部分。比的上极限：记 $R=\limsup_n\max_lr_l(n)$；由第 4 条最后一个不等式与 $\mathfrak o\to0$，$R\le h(\max\{R,r_*\})$，而 $h$ 连续，$r_*<x\le\rho_1$ 时 $h(x)<x$，所以 $R\le r_*$。同步：第 6 条的证明里对角部分与根标架上的轨道之差 $\Delta_n$ 满足那里的递推（每拍乘以 $q_1$ 再加上 $\mathfrak o$ 的平方的常数倍），$\mathfrak o$ 按指数趋于零，所以 $\Delta_n\to0$；两条从 $[0,\rho_1]^3$ 出发的根标架上的轨道由第 3 条同步。不收敛：最大本征值不小于最大的对角元 $\tau_{00}\ge1/(1+3\rho_1)>\tfrac14$，所以本征值若收敛，极限不是平谱，由结论 4 第 3 条这几乎必然不发生；非对角元趋于零，按大小排列的本征值与按大小排列的对角元之差不超过非对角部分的算子范数（外尔不等式，文献结果），也趋于零，所以对角部分若收敛，本征值也收敛，于是它也不收敛。锥：由「根的锥」第 4 条，锥里的态趋于在某个根标架上对角的态的集合而不趋于平谱时，那个根标架是这条根线所在的，并且极限点在这条根线上的本征值最大；标号 $0$ 最终是唯一最大的对角元，所以就是这条根线。

(e) 极限点。取态空间的一组可数开集基。对每个有限的行序列 $w$（长为 $\ell$）与基里满足 $F_wV\subset\mathcal J(\rho_1,\mathfrak E_*)$ 的 $V$，以及每个 $m$：在 $n\ge m$ 且 $\tilde\tau_n\in V$ 的每一拍，给定此前的历史，接下来 $\ell$ 拍的行恰是 $w$ 的条件概率不小于 $4^{-\ell}$，那时 $\tilde\tau_{n+\ell}\in\mathcal J(\rho_1,\mathfrak E_*)$。由莱维零一律（用法同结论 4 第 3 条 (a)），$\tilde\tau_n$ 无穷多次落在 $V$ 里时，几乎必然在第 $m$ 拍之后落进 $\mathcal J(\rho_1,\mathfrak E_*)$。对可数个 $(w,V,m)$ 取交。在这个交上，设第 2 种情形发生，而某个极限点 $\tau^*$ 不在 $\mathfrak X(\rho_1,\mathfrak E_*)$ 里：有 $w$ 使 $F_w\tau^*\in\operatorname{int}\mathcal J(\rho_1,\mathfrak E_*)$；$\operatorname{Tr}(E_a\tau)^2\ge\tfrac14$，所以 $F_a$ 与 $F_w$ 连续，有基里含 $\tau^*$ 的 $V$ 使 $F_wV\subset\mathcal J(\rho_1,\mathfrak E_*)$；$\tilde\tau_n$ 无穷多次落在 $V$ 里，于是无穷多次落进 $\mathcal J(\rho_1,\mathfrak E_*)$，矛盾。$\mathfrak X$ 的补是开集 $F_w^{-1}\bigl(\operatorname{int}\mathcal J\bigr)$ 之并，所以它是闭的；$F_wF_a$ 是行序列 $(a,w)$ 的复合，所以它向前不变。两种情形互斥：第 1 种情形里态从某拍起一直在 $\mathcal J(\rho_1,\mathfrak E_*)$ 里。

(f) 显式的版本，$c>c_3$。设 $\tilde\tau_n\in\mathcal J(\rho,\mathfrak E_0)$。接下来 $\mathfrak J_c$ 拍恰按一条第一拍不是 $a_n$ 的循环的行序列走的条件概率是 $4^{-\mathfrak J_c}$；由引理，那之后态在 $\mathcal J\bigl(\rho,\mathfrak K\mathfrak E_0e^{-\mathfrak d_{\nu_\rho}\mathfrak J_c}\bigr)\subset\mathcal J(\rho,\mathfrak E(1/2))$ 里；再由定理（$p=\tfrac12$，$a_0$ 取最后一拍的行），以不低于 $\tfrac12$ 的条件概率此后三个比都不超过 $\rho$、$\mathfrak o$ 按 $\mathfrak d_{\nu_\rho}$ 的速率趋于零。记这个事件为 $(\mathrm i'_\rho)$（定义同 $(\mathrm i_\gamma)$，把 $\rho_1$ 换成 $\rho$、$\gamma$ 换成 $\mathfrak d_{\nu_\rho}$），它的条件概率不小于 $\mathfrak G_c$，由 (c) 的论证，几乎必然 $(\mathrm i'_\rho)$ 当且仅当无穷多次落在 $\mathcal J(\rho,\mathfrak E_0)$ 里。又几乎必然 $(\mathrm i'_\rho)$ 当且仅当第 1 种情形：两者都推出 $\mathfrak o\to0$，并由 (d) 的论证（第 4 条对 $\rho$ 与 $\rho_1$ 都成立）推出比的上极限不超过 $r_*$，它小于 $\rho$ 与 $\rho_1$，所以两者都推出无穷多次落在 $\mathcal J(\rho,\mathfrak E_0)$ 与 $\mathcal J(\rho_1,\mathfrak E_*)$ 里。极限点同 (e)，把 $\mathcal J(\rho_1,\mathfrak E_*)$ 换成 $\mathcal J(\rho,\mathfrak E_0)$。

## 数值（`NUM`）

- 根基里的一拍：二十万个随机的单叶混合态（$c$ 在 $[0.55,1)$ 里，三个比在 $[0,\rho]$ 里，$\rho$ 在 $[0,0.45]$ 里，非对角元随机），第 2 条左边与右边之比的最大值是 $0.99999999$，界成立而且是紧的；第 4 条的两端被越过的量不超过 $1.7\times10^{-16}$。第 3 条的恒等式在三千个随机点上的相对误差不超过 $8.9\times10^{-16}$，与完整一拍的有限差分线性化相差不超过 $7\times10^{-14}$。
- 引理：完整的 $4\times4$ 模型，一般的混合态，三个比取到 $\rho$，六个非对角元取 $\pm\mathfrak E_0$，循环的行序列（随机的起始行与方向），走 $6/\mathfrak d_{\nu_\rho}$ 拍：$\mathfrak o(n)/\bigl(\mathfrak K\mathfrak E_0e^{-\mathfrak d_{\nu_\rho}n}\bigr)$ 的最大值在 $c=0.65,\ 0.7,\ 0.8,\ 0.9$ 是 $0.22,\ 0.23,\ 0.24,\ 0.25$，三个比始终不超过 $\rho$。非对角元取 $30\mathfrak E_0$ 与 $300\mathfrak E_0$ 时（在引理的范围之外）这个最大值仍约为 $0.25$。从随机的初态沿循环的行序列走，$c=0.75$（$\rho=0.0302$）的 $300$ 个与 $c=0.9$（$\rho=0.00356$）的 $200$ 个全部到达 $\mathcal J(\rho,\mathfrak E_0)$，拍数的最小值、中位数、九成分位与最大值依次是 $1383,\ 1712,\ 2017,\ 3600$ 与 $10086,\ 12356,\ 14490,\ 18615$。
- 定理：$c=0.7,\ 0.8,\ 0.9$，初始的非对角元取 $10^{-8},\ 10^{-12},\ 10^{-20}$，随机的行序列。在 $p=\tfrac12$ 的九个事件 (Y1)–(Y3) 都成立的路径上，$\mathfrak o_l(n)/\bigl(\mathfrak B\mathfrak Ee^{-\mathcal Y^{(l)}_n}\bigr)$ 最大为 $0.243$；界只在这些事件不成立的路径上被越过，那些路径多数仍然收敛。$c=0.8$、$\rho=0.0271$（$\mathfrak o_\rho\approx0.0433$）时，从 $\mathcal J(\rho,\delta)$ 的随机的态出发（在这个根标架上，最大的对角元取 $1$、另三个在 $[0,\rho]$ 上各自均匀再一起归一，标号 $0$ 在四个向量中均匀地取；非对角元取对称的标准高斯矩阵，再缩放到最大的绝对值是 $\delta$；起始的行均匀；每五拍检查一次），始终不离开 $\mathcal J(\rho,\mathfrak o_\rho)$ 的比例在 $\delta=10^{-3},\ 10^{-4},\ 10^{-5},\ 10^{-6},\ 10^{-8}$ 是 $0.167,\ 0.400,\ 0.620,\ 0.727,\ 0.897$，所有样本最后的非对角元都低于 $10^{-12}$；失败的比例随 $\delta$ 按约 $0.14$ 到 $0.21$ 的幂次下降（最小二乘拟合约为 $3.1$ 乘以 $\delta$ 的 $0.18$ 次方），而定理的界在这里的幂次是 $\mathfrak k_3$，不超过 $0.025$（$\varepsilon_3\downarrow0$ 时的上确界 $0.02464$），常数保守得多。
- 二分：随机的高斯混合初态，随机的行序列，邻域取三个比不超过 $\max\{1.5r_*,\ r_*+0.002\}$、非对角元不超过 $10^{-3}$（$c=0.6$ 时这不是本页任何一个显式的邻域）。$c=0.6$、$0.75$ 各 $200$ 个、四万拍，$c=0.9$ 的 $100$ 个、二十万拍，全部进入这个邻域并最终贴近根标架；进入的拍数的中位数、九成分位与最大值依次是 $1230,\ 2433,\ 5630$；$3530,\ 8661,\ 16170$；$27795,\ 67359,\ 126320$。每个样本最终所在的根标架都是它第一次进入的那个锥的根线所在的根标架。几乎所有样本都离开过这个邻域又回来，$c=0.9$ 时最多 $75$ 次。$c=0.99$ 的 $40$ 个在一百五十万拍内只有 $3$ 个进入，这一行只说明窗口不够长。
- 永不到达集附近：$c=0.75$，循环的行序列，从离顶点族、公共面、棱的距离为 $10^{-1}$ 到 $10^{-10}$ 的态出发，到达上一条的邻域（非对角元不超过 $10^{-3}$）所需的拍数，距离每小一个数量级约多 $390$ 到 $420$ 拍：顶点从 $1400$ 到 $4930$，面从 $2410$ 到 $5940$，棱从 $2390$ 到 $6110$。随机的行序列也能离开（单个样本，$3\times10^3$ 到 $3.4\times10^4$ 拍）。

## 尚未证明的部分

- 永不到达集的刻画：除上面三类族外 $\mathfrak X$ 里还有什么，没有证明。[J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families) 的数值里，「根的锥」第 6 条的六维族中有一部分样本在所走的拍数内一直没有贴近根标架；它们是否是第 2 种情形，不知道。证明大概要在每个不变族旁做局部的线性化（「顶点族的横向」「从顶点到根的通道」已有一部分），再加上族外的紧性论证。
- 即使刻画了 $\mathfrak X$，还要证明随机的动力学在 $\mathfrak X$ 旁有正的横向排斥，才能得到勒贝格几乎所有的单叶初态几乎必然是第 1 种情形。$\eta$ 很小时这正是 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-mixed-initial-states) 做的事；$\eta$ 不小时那里的展开不适用。
- 态是否几乎必然进入某个锥，$\eta$ 不小时没有证明。由二分，第 1 种情形已不需要先进入锥；锥只决定最终是哪一条根线。
- $0.55\le c\le c_3$ 时的显式常数：本页的方法要 $\nu_\rho>\sqrt c$，即 $\rho<\tfrac12(1-\sqrt c)$，它与 $\rho>r_*$ 在 $c\le c_3$ 时不相容。那里只有不显式的 $\mathfrak E_*$；要覆盖这一段，大概要把每拍的界换成多拍窗口上的平均乘子。$2^{-3/2}<c<0.55$ 时二分没有证明（它依赖的第 6 条在那里没有证明）。
- 常数极其保守：$\mathfrak E(p)$ 与 $\mathfrak G_c$ 只用来说明正的概率有显式的下界，不描述真实的量（见上一节）。
