# J.5.5 根标架的吸引邻域：显式常数与一个二分 {#sec-klein64-root-basin}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)「根标架旁的同步」第 6 条说：$0.55\le c<1$ 时，对几乎每一条门序列，根标架旁有一个邻域，其中的单叶的态都按指数趋于根标架；邻域的半径依赖于门序列，没有给出数值。这里回答三个问题：这个邻域能不能写成显式的、与门序列无关的；离根标架远的态又怎样；那里只对 $0.55\le c<1$ 证明的根标架上的同步，保留率更低时还剩下什么。

第一个问题，$c>c_3$ 时可以，$c_3\approx0.632833$ 是一个数值根。在一个根标架的四个向量组成的基里，六个非对角元按行配成三对；一拍之后每一对的大小不超过一个乘子乘以它自己，再加上另两对之积。乘子拆成一个沿轨道伸缩相消的比与一个只由当拍的行定出的因子，所以每一对的累计乘子由 [J.5.1](appendix-j-s05-s01-klein64-channel-random-walk.md#sec-klein64-channel-walk) 的两种步长的游动控制。由此，沿循环的行序列，一个显式半径的邻域里的态按显式的速率收敛（「循环的行序列」）；对随机的行序列，任给失败概率 $p$，有显式的半径 $\mathfrak E(p)$，以不低于 $1-p$ 的概率，这个半径的邻域里的一切态同时收敛（「随机的行序列」）。第二个问题的答案是一个几乎必然的二分，对 $0.55\le c<1$ 成立：每个单叶的态，要么最终留在某个根标架旁，非对角元以 $\gamma_c$ 的指数速率趋于零；要么它的极限点全部落在一个闭的、向前不变的“永不到达集”里，它到这个集合的距离趋于零。永不到达集与邻域怎样取无关：它就是从其出发落到根标架的概率为零的态的全体。$c>c_3$ 时邻域与永不到达集都可以写成显式的（「二分」）。永不到达集里已知有四十八个公共面（棱与角在其中），以及 J.5.3 的 $126$ 个线性不变族里对称群不固定任何根线的那 $83$ 个，其中有顶点族、平面族、顶点标架族、大六边形族与量子比特族（「二分」）。态所在的锥的集合一旦不空就不再变化，除一个零测集外每一拍至多一个；第 1 种情形里轨道进入的第一个锥就是最终的根线。在根标架上对角的态里可以说得更多：$0<c<1$ 时，这一片里永远进不了正区的态恰是平谱与平面族的三条线段，其余的态都以正的概率进入正区；$2^{-3/2}\le c<1$ 时它们几乎必然在有限拍内进入正区，$c<2^{-3/2}$ 时贴近平谱的一个开集里的态以不小于 $\tfrac12$ 的概率永不进入（「根标架上对角的一片」）。

第三个问题的答案见「保留率低于 0.55 时的根标架」：同步可以推到 $0.5001\le c<0.55$，这是一个计算机辅助的证明（区间算术），结论是几乎必然的，不再对每一条门序列成立，并附显式的速率；三行较大的横向指数在那里仍存在、相等且为负（$0.5001\le c<0.51$ 时这一句的证明沿用 $0.51$ 以上的论证，只写出改动之处）。$c\le\tfrac12$ 时，正区里的轨道几乎必然无穷多次任意贴近最大的两个本征值相等的态。在分界 $c=2^{-3/2}$ 处，根标架上的平面族几乎必然本征值不收敛；这一片里三个模之积为负的态，在分界处也几乎必然在有限拍内进入正区。

没有证明的是：永不到达集里还有什么，九维里它是否零测；勒贝格几乎所有的初态是否都不趋于它；$0.55\le c\le c_3$ 时的显式常数；$2^{-3/2}<c<0.5001$ 时的同步，以及 $c<0.55$ 时的邻域吸引与二分。见最后一节。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的推导：多数是手工推导，用到 J.5 已用的几条文献结果（有限马尔可夫链的强大数律、莱维零一律、外尔不等式、均值为零的随机游动的振荡）与鞅收敛定理（文献结果）；一条是计算机辅助的证明（区间算术）；另有浮点证据（`NUM`）。各处分别标明。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率；随动坐标、在第 $a$ 行的顶点标架上的去相干 $E_a$、当拍的行及其马尔可夫链、$d_b$（「随动坐标里的一拍」）；随动坐标里第 $a$ 行当拍的一拍 $F_a=\Theta\circ E_a$（结论 4 第 3 条），对有限的行序列 $w=(w_1,\dots,w_m)$ 记 $F_w=F_{w_m}\circ\cdots\circ F_{w_1}$，空序列给恒等映射；一个根标架的四个向量的标号 $0,1,2,3$、模 $m_l$ 与 $\mu=D\,m$（「六个标架上的本征值」「根标架的横向」）；$g$、$r_*$、$h$、$\rho_1$、$\gamma_c$ 与对角比的一拍 $F_a$（「根标架旁的同步」，那里的 $F_a$ 就是这里的 $F_a$ 在根标架上对角的态上的限制）；顶点族、平面族与 $\chi(y)=2y/(1+y^2)$，根线的锥 $\mathcal A_r$ 与公共面（「顶点族：只剩一个极化」「根的锥」）；正区（结论 6）与十二个区域 $U$（「根标架旁的同步」第 2 条）。沿用 J.5.3：$\mathcal W$、它的子群 $H$ 与固定的族 $\operatorname{Fix}(H)$（「原理」），三维的顶点标架族、大六边形族与量子比特族（「枚举」）。沿用 J.5.1：$a_0$ 是出发之前那一拍的行；固定一行时的示性数 $I_j$、游动 $\mathcal Y^{\nu}_n$、漂移 $\mathfrak d_\nu=\tfrac23\ln(\nu/\sqrt c)$、本征向量 $\mathfrak h$、常数 $\mathfrak C_\nu$、零点 $\vartheta_\nu$（「两种步长的游动」）。本页另引入的记号只在本页有效：根基里的矩阵元 $\tau_{ll'}$ 与对角比 $r_l$，非对角元的大小 $\mathfrak o_l$、$\mathfrak o$，去相干之后的矩阵 $\sigma$，$c_3$，$\nu_\rho$，$\mathfrak U$，对角元之差 $\mathfrak x_l$ 与它的下界 $\mathfrak x_-$，乘子 $\mathfrak M_{a,l}$，因子 $\mathfrak f_{a,l}$，常数 $\mathfrak Q$、$\mathfrak o_\rho$、$\mathfrak B$、$\mathfrak K$，邻域 $\mathcal J(\rho,\mathfrak E)$，半径 $\mathfrak E_0$、$\mathfrak E(p)$、$\mathfrak E_*$，第 $l$ 行的游动 $\mathcal Y^{(l)}_n$，步长 $\mathfrak e(1)$、$\mathfrak e(0)$ 与游动 $\mathcal Y^{\mathfrak e}_n$，尾指数 $\mathfrak k$ 与常数 $\mathfrak C(\mathfrak e)$，三组步长 $\mathfrak e_i$ 及其 $\mathfrak k_i$、$\mathfrak C_i$，参数 $\varepsilon_2,\varepsilon_3$，阈值 $\mathfrak y_1,\mathfrak y_2,\mathfrak y_3$，拍数 $\mathfrak J_c$，概率 $\mathfrak G_c$，永不到达集 $\mathfrak X(\rho,\mathfrak E)$ 与 $\mathfrak X_c$，落到根标架的概率 $\hat h_a$，第 $k$ 列根标架上对角的一片 $\hat\Delta_k$ 与其中永远进不了正区的集 $\hat{\mathfrak X}_k$，一行的两对的差比 $\hat t$、$\hat t'$、和之比 $\hat R$ 与界 $\hat\Phi_a$，$\hat\kappa$，区域 $\hat K_a$ 与参数 $\hat\rho$、$\hat\beta$、$\hat\rho_1$，映射 $\hat\varphi$，加权范数 $\lVert\cdot\rVert_{(a)}$，块的李普希茨界 $\hat L(a;w)$，速率 $\hat\alpha$，第 1 种情形里标号 $0$ 的根线 $r_0$，$\mathcal W$ 的元 $V$ 与 $\operatorname{Fix}(V)$，态的集合 $\hat{\mathcal G}$；以及只在「根标架上对角的一片」一节有效的坐标 $\hat y$ 与 $\hat\mu$、单形 $\hat\Sigma$ 与 $\hat\Sigma^\circ$、单位向量 $\hat{\mathbf e}_l$、比 $\hat\theta_l$ 与 $\hat\omega_l$、成对的比 $\hat w_{b\bar b}$、$\hat\ell$、内部的不动点 $\hat y^{(a)}$、阈值 $\hat\varepsilon$、拍数 $\hat M$、概率 $\hat\varpi$ 与常数 $\hat\delta$。与 J.5 同名而不同义的有三个：$\sigma$ 在本页是去相干之后的矩阵，不是 J.5 里以 $\sigma$ 记的那些量；$p$ 在本页是失败概率，不是顶点族的极化；$r_l$ 在本页对一切单叶的态定义，在根标架上对角的态上与 J.5 的 $r_l$ 相同，而锥 $\mathcal A_r$ 里的 $r$ 仍是根线。$\mathfrak e$ 的用法与 J.5.1 第 2 条证明里的步长相同。只在某个证明里使用的临时记号（如 $\Pi(j,n)$、$S_n$、$\mathcal Z_n$、$\mathfrak t$、$\delta_\varepsilon$、$\mathfrak E_\varepsilon$、$(\mathrm i_\gamma)$、$(\mathrm i'_\rho)$、$R$、$\mathcal N$、$\hat s$、$c_-$、$\hat u$、$\hat f$、$\hat v$、$\hat\varrho$、$\hat A$、$\hat\Psi$、$s_i$、$s_j$、$\mathsf q_0$、$\mathsf n_1$、$\bar y$、$\mathsf g$、$\varepsilon_{\mathrm a}$、$\varepsilon_{\mathrm b}$、$\mathsf a$、$\mathsf w_n$、$\mathcal B_C$、$q$、$W$、$A$、$\mathcal K$、$\mathcal E$、$T_i$、$\mathsf v$、$\mathsf r$、$\mathsf X$、$\mathsf Y$、$C_{\mathrm e}$）在所在的那一段定义，不在这里列出。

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

1. 有一个根标架与一个标号（下面的 $r_l$、$\tau_{ll'}$ 都按它们计），使得在随动坐标里：从某一拍起三个比都不超过 $\rho_1$，并且 $\limsup_n\max_lr_l(n)\le r_*$；六个非对角元都满足 $\limsup_n\tfrac1n\ln\lvert\tau_{ll'}(n)\rvert\le-\gamma_c$；对角部分与这个根标架上的轨道同步，即同一条行序列下从任何一拍、从 $[0,\rho_1]^3$ 的任何一点出发的根标架上的轨道 $\hat r(n)$ 都满足 $\lVert r(n)-\hat r(n)\rVert\to0$；对角部分本身不收敛，本征值也不收敛。在原来的坐标里，这个根标架是累计的门 $\Gamma_n$ 把它送到的那一个，随门移动。记 $r_0$ 为标号 $0$ 的根线。从某一拍起态在锥 $\mathcal A_{r_0}$ 对态空间的内部；若某一拍态在某个锥 $\mathcal A_r$ 里，则 $r=r_0$。所以轨道进入的第一个锥就是最终的根线，同时在两个锥里的态不发生第 1 种情形；这几句不需要“几乎必然”，第 1 种情形一旦发生就成立。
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

**永不到达集与取法无关（手工推导）。** 设 $0.55\le c<1$。对单叶的态 $\tau$ 与行 $a$，记 $\hat h_a(\tau)$ 为从 $\tau$ 出发、$a_0=a$ 时第 1 种情形发生的概率，$\mathfrak X_c=\{\tau:\ \hat h_1(\tau)=\hat h_2(\tau)=\hat h_3(\tau)=0\}$。

1. $\hat h_a(\tau)$ 对一个 $a$ 为正，当且仅当对三个 $a$ 都为正。对「根标架旁的同步」第 3 条里每个可取的 $\rho_1$ 与每个 $\mathfrak E\in(0,\mathfrak E_*]$（$\mathfrak E_*$ 按这个 $\rho_1$ 取），$\mathfrak X(\rho_1,\mathfrak E)=\mathfrak X_c$；$c>c_3$ 时，对每个 $\rho\in\bigl(r_*,\tfrac12(1-\sqrt c)\bigr)$ 也有 $\mathfrak X(\rho,\mathfrak E_0)=\mathfrak X_c$。第 1 种情形这个事件本身也与 $\rho_1$ 的取法无关。所以上面各处的永不到达集是同一个集合 $\mathfrak X_c$；它是闭的，每个 $F_a$ 把它映进自身，并且不空（平谱在里面）。
2. 对每个单叶的初态与每个 $a_0$，几乎必然地：第 1 种情形里，$\tilde\tau_n$ 到 $\mathfrak X_c$ 的距离不趋于零；第 2 种情形里，这个距离趋于零，并且 $\hat h_{a_n}(\tilde\tau_n)\to0$。所以第 1 种情形的概率与“距离趋于零”的概率之和为一；“勒贝格几乎所有的单叶初态几乎必然是第 1 种情形”等价于：对勒贝格几乎所有的初态，$\tilde\tau_n$ 趋于 $\mathfrak X_c$ 的概率为零。

**所在的锥不再变化（手工推导）。** 设 $0<c\le1$，$\mathcal W$、$\operatorname{Fix}(H)$ 同 [J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)「原理」；$\mathcal W$ 的元记作 $V$，$\operatorname{Fix}(V)$ 是 $V$ 生成的子群的 $\operatorname{Fix}$。

1. 每个 $F_a$ 在单叶的态上是单射，并且 $F_a(V\tau V^{\!\top})=VF_a(\tau)V^{\!\top}$（$V\in\mathcal W$）。所以对 $\mathcal W$ 的每个子群 $H$，$F_a^{-1}\bigl(\operatorname{Fix}(H)\bigr)=\operatorname{Fix}(H)$，原像取在单叶的态里。
2. 对任意两条不同的根线 $r\ne r'$，有 $\mathcal W$ 里的对合 $V$ 使 $Vr=\pm r'$，并且 $\mathcal A_r\cap\mathcal A_{r'}\subset\operatorname{Fix}(V)$：同一个根标架时 $V=\pm P_{b,k'}$，$k'$ 是另一列；不同根标架、取号使 $r^{\!\top}r'=\tfrac12$ 时，$V=I-2(r-r')(r-r')^{\!\top}$，$r-r'$ 是第三个根标架的一条根线。
3. 若 $\tau$ 在某个锥里，则 $F_a\tau$ 所在的锥与 $\tau$ 所在的锥是同一组。所以对每一条门序列，态所在的锥的集合从第一次不空起不再变化；恰在一个锥 $\mathcal A_r$ 里的态，此后永远恰在这一个锥里。
4. 记 $\hat{\mathcal G}$ 为不在任何 $\operatorname{Fix}(V)$（$V\in\mathcal W$，$V\ne\pm I$）里的单叶的态。这些 $\operatorname{Fix}(V)$ 是 $61$ 个真子空间，$2$、$3$、$5$、$6$ 维的依次 $18$、$22$、$9$、$12$ 个（枚举，同 J.5.3「枚举」：那里的固定子空间去掉 $\pm I$ 给出的全空间）。$\hat{\mathcal G}$ 在态空间里开、稠密、补集零测，每个 $F_a$ 把它映进自身；$\hat{\mathcal G}$ 里的态沿任何门序列每一拍至多在一个锥里。只为“至多一个锥”，去掉十二个镜面族（以一条根线为本征向量的态，「根的锥」第 5 条）与九个 $\operatorname{Fix}(P_{b,k})$ 就够。

**永不到达集里的线性族（手工推导与枚举）。** 下面四类态对每一条门序列留在类里，并且与每个 $\mathcal J(\rho,\mathfrak E)$（$\rho<\tfrac12$，$\mathfrak E\le\tfrac1{20}$）不交，所以对每个 $0\le c\le1$ 在每个 $\mathfrak X(\rho,\mathfrak E)$ 里；$0.55\le c<1$ 时因而在 $\mathfrak X_c$ 里，从其中出发的态对每一条门序列都是第 2 种情形。前三类是线性的族，由下面的判据得到：对 $\mathcal W$ 的子群 $H$（不妨取 $\operatorname{Fix}(H)$ 的逐点稳定子），下面三条等价，并对每个 $0\le c\le1$、$\rho<\tfrac12$、$\mathfrak E\le\tfrac1{20}$ 成立：$\operatorname{Fix}(H)\subset\mathfrak X(\rho,\mathfrak E)$；$H$ 不固定任何根线；$\operatorname{Fix}(H)$ 不含纯的根线态 $rr^{\!\top}$。J.5.3 的 $126$ 个族里满足的恰 $83$ 个，$0$、$1$、$2$、$3$ 维的依次 $1$、$21$、$36$、$25$ 个。枚举算的是：$\mathcal W$ 的 $192$ 个元在九个系数上的作用，它们的固定子空间取交封闭得 $126$ 个，对每个取逐点稳定子并判定它是否固定根线，全用精确算术。

1. 三维的 $25$ 个是 $3$ 个顶点标架族、$16$ 个大六边形族与 $6$ 个量子比特族，其余 $58$ 个各含于其中之一。另外 $43$ 个（$3$ 个根标架族与维数不小于 $4$ 的全部族）各含一个根标架族，因而含纯的根线态，不整个在永不到达集里。
2. 顶点族与平谱：J.5.3 表里一维的“顶点族”一行（$12$ 个）与零维的一行。顶点在每个根标架的四个向量上恰有两个分量是 $\pm1/\sqrt2$，另两个是零（根线与顶点线夹角的余弦是 $0$ 或 $1/\sqrt2$），所以顶点族的态在每个根标架上的对角元两两相等，最大的两个相等；无论哪个向量作标号 $0$，总有一个比不小于一。族在每一拍下不变（「顶点族：只剩一个极化」）。
3. 平面族：J.5.3 表里一维的“平面族”一行（$9$ 个）。只有一个系数 $\zeta_{b,k}$ 不为零：在第 $k$ 列的根标架上对角元两两相等；在另两个根标架上四个对角元都是 $\tfrac14$，因为 $P_{b,k}$ 与那里的某个对角矩阵反交换，在那里的基向量上期望为零。无论哪个向量作标号 $0$，总有一个比等于一。族在每一拍下不变（同上，与 [J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)）。在第 $k$ 列根标架上对角、第 $b$ 行的两对上的对角元分别相等（各为 $\lambda$ 与 $\lambda'$）的态，正是这一族在那个根标架上的部分：只有 $\zeta_{b,k}$ 不为零，$\lvert\zeta_{b,k}\rvert=2\lvert\lambda-\lambda'\rvert$。
4. 四十八个公共面 $\mathcal A_r\cap\mathcal A_{\check r}$（$r,\check r$ 是不同根标架的根线；棱与角在其中）。对每一条门序列不变（「根的锥」第 8 条）。由「根的锥」第 2 条，公共面上的态在 $r$ 与 $\check r$ 上的布居都是十二条根线里最大的；而 $\mathcal J(\rho,\mathfrak E)$ 里的态，十二条根线里布居最大的只有一条（「邻域」）。所以公共面与整个 $\mathcal J(\rho,\mathfrak E)$ 不交，不只是与它的内部不交。它们不是线性的族：每个是一个镜面族里由不等式切出的一块，而镜面族本身含纯的根线态。面里的十五个不变块与法向的一拍见 [J.5.11](appendix-j-s05-s11-klein64-common-face.md#sec-klein64-common-face)。

证明。(a) 条件化。行序列自己是一条马尔可夫链，$\tilde\tau_n=F_{a_n}\tilde\tau_{n-1}$ 由初态与行序列定出；给定到第 $n$ 拍为止的历史，此后的行序列的分布只依赖于 $a_n$，就是以 $a_n$ 为“出发之前那一拍的行”的分布。下面的条件概率都是这个意思。

(b) 不显式的半径。取 $0<\varepsilon<\gamma_c/8$，第 6 条的证明对 $\gamma=\gamma_c-2\varepsilon$ 成立。记 $C(\omega)$ 为使那里的 $A_b(j\to n)\le Ce^{-\gamma_c(n-j)+\varepsilon n}$ 对一切 $b$、一切 $0\le j\le n$ 与从 $[0,\rho_1]^3$ 的一切点出发的根标架上的轨道成立的最小常数，$\omega$ 是此后的行序列。$A_b(j\to n)$ 是出发点的连续函数的有限积，所以 $C(\omega)$ 是对可数个 $(b,j,n)$ 与有理出发点取的上确界，是行序列的可测函数；那里的证明说明它几乎必然有限，对每个 $a_0$ 都如此。那里需要的半径是 $C$ 的一个显式的、正的、递减的函数（方括号不超过 $2$、$\Delta$ 之和的条件，以及横向小到对角部分留在 $[0,\rho_1]^3$ 里，后者由第 4 条可取 $\mathfrak o\le\mathfrak o_{\rho_1}$），记为 $\delta_\varepsilon(\omega)$，它也可测、几乎必然为正。所以有 $\mathfrak E_\varepsilon\in(0,\tfrac1{20}]$，使对三个 $a_0$ 都有：以不低于 $\tfrac12$ 的概率，$\delta_\varepsilon(\omega)$ 不小于 $\mathfrak E_\varepsilon$ 按第 1 条的固定因子换算成横向分量的值。记 $(\mathrm i_\gamma)$ 为事件“有一个固定的根标架与标号，从某一拍起三个比都不超过 $\rho_1$，且 $\limsup_n\tfrac1n\ln\mathfrak o(n)\le-\gamma$”；它可测（对起始的拍与十二种根标架和标号取并），去掉开头有限拍不改变它。若 $\tilde\tau_n\in\mathcal J(\rho_1,\mathfrak E_\varepsilon)$ 而此后的行序列的半径足够，第 6 条从第 $n$ 拍起给出 $(\mathrm i_\gamma)$。由 (a)，在 $\{\tilde\tau_n\in\mathcal J(\rho_1,\mathfrak E_\varepsilon)\}$ 上，给定此前的历史，$(\mathrm i_\gamma)$ 的条件概率不小于 $\tfrac12$。

(c) 零一律。由莱维零一律，给定到第 $n$ 拍的历史时 $(\mathrm i_\gamma)$ 的条件概率几乎必然趋于它的示性函数，所以无穷多次落在 $\mathcal J(\rho_1,\mathfrak E_\varepsilon)$ 里几乎必然推出 $(\mathrm i_\gamma)$。反过来 $(\mathrm i_\gamma)$ 推出从某拍起一直在其中。取 $\mathfrak E_*=\mathfrak E_\varepsilon$，$\varepsilon=\gamma_c/16$。在 $(\mathrm i_{7\gamma_c/8})$ 上，对每个有理的 $\varepsilon'\in(0,\gamma_c/8)$，态从某拍起一直在 $\mathcal J(\rho_1,\mathfrak E_{\varepsilon'})$ 里，所以几乎必然 $(\mathrm i_{\gamma_c-2\varepsilon'})$；取交得 $\limsup_n\tfrac1n\ln\mathfrak o(n)\le-\gamma_c$。

(d) 第 1 种情形的其余部分。比的上极限：记 $R=\limsup_n\max_lr_l(n)$；由第 4 条最后一个不等式与 $\mathfrak o\to0$，$R\le h(\max\{R,r_*\})$，而 $h$ 连续，$r_*<x\le\rho_1$ 时 $h(x)<x$，所以 $R\le r_*$。同步：第 6 条的证明里对角部分与根标架上的轨道之差 $\Delta_n$ 满足那里的递推（每拍乘以 $q_1$ 再加上 $\mathfrak o$ 的平方的常数倍），$\mathfrak o$ 按指数趋于零，所以 $\Delta_n\to0$；两条从 $[0,\rho_1]^3$ 出发的根标架上的轨道由第 3 条同步。不收敛：最大本征值不小于最大的对角元 $\tau_{00}\ge1/(1+3\rho_1)>\tfrac14$，所以本征值若收敛，极限不是平谱，由结论 4 第 3 条这几乎必然不发生；非对角元趋于零，按大小排列的本征值与按大小排列的对角元之差不超过非对角部分的算子范数（外尔不等式，文献结果），也趋于零，所以对角部分若收敛，本征值也收敛，于是它也不收敛。锥：在第 1 种情形的根标架里，另两列中任一列按 $r_0$ 取号的两个根向量 $z_i,z_j$（同「根的锥」）的坐标的符号恰在标号 $0$ 与另一个标号 $l$ 上相同，所以 $z_i^{\!\top}\tau z_j$ 等于 $\tfrac14(\tau_{00}+\tau_{ll}-\tau_{l'l'}-\tau_{l''l''})$ 加上一个绝对值不超过 $3\max_{l\ne l'}\lvert\tau_{ll'}\rvert$ 的量。从某拍起前者不小于 $\tfrac14\tau_{00}(1-2\rho_1)\ge(1-2\rho_1)/\bigl(4(1+3\rho_1)\bigr)$，后者趋于零，所以两列的十二个元最终都为正，态在 $\mathcal A_{r_0}$ 的内部。若某一拍态在 $\mathcal A_r$ 里，由「根的锥」第 1 条它此后一直在里面，$r$ 上的布居是十二条根线里最大的（那里第 2 条）；而态最终在 $\mathcal J(\rho_1,\tfrac1{20})$ 里，那里布居最大的根线只有标号 $0$ 那一条（「邻域」），所以 $r=r_0$。

(e) 极限点。取态空间的一组可数开集基。对每个有限的行序列 $w$（长为 $\ell$）与基里满足 $F_w\mathcal N\subset\mathcal J(\rho_1,\mathfrak E_*)$ 的 $\mathcal N$，以及每个 $m$：在 $n\ge m$ 且 $\tilde\tau_n\in \mathcal N$ 的每一拍，给定此前的历史，接下来 $\ell$ 拍的行恰是 $w$ 的条件概率不小于 $4^{-\ell}$，那时 $\tilde\tau_{n+\ell}\in\mathcal J(\rho_1,\mathfrak E_*)$。由莱维零一律（用法同结论 4 第 3 条 (a)），$\tilde\tau_n$ 无穷多次落在 $\mathcal N$ 里时，几乎必然在第 $m$ 拍之后落进 $\mathcal J(\rho_1,\mathfrak E_*)$。对可数个 $(w,\mathcal N,m)$ 取交。在这个交上，设第 2 种情形发生，而某个极限点 $\tau^*$ 不在 $\mathfrak X(\rho_1,\mathfrak E_*)$ 里：有 $w$ 使 $F_w\tau^*\in\operatorname{int}\mathcal J(\rho_1,\mathfrak E_*)$；$\operatorname{Tr}(E_a\tau)^2\ge\tfrac14$，所以 $F_a$ 与 $F_w$ 连续，有基里含 $\tau^*$ 的 $\mathcal N$ 使 $F_w\mathcal N\subset\mathcal J(\rho_1,\mathfrak E_*)$；$\tilde\tau_n$ 无穷多次落在 $\mathcal N$ 里，于是无穷多次落进 $\mathcal J(\rho_1,\mathfrak E_*)$，矛盾。$\mathfrak X$ 的补是开集 $F_w^{-1}\bigl(\operatorname{int}\mathcal J\bigr)$ 之并，所以它是闭的；$F_wF_a$ 是行序列 $(a,w)$ 的复合，所以它向前不变。两种情形互斥：第 1 种情形里态从某拍起一直在 $\mathcal J(\rho_1,\mathfrak E_*)$ 里。

(f) 显式的版本，$c>c_3$。设 $\tilde\tau_n\in\mathcal J(\rho,\mathfrak E_0)$。接下来 $\mathfrak J_c$ 拍恰按一条第一拍不是 $a_n$ 的循环的行序列走的条件概率是 $4^{-\mathfrak J_c}$；由引理，那之后态在 $\mathcal J\bigl(\rho,\mathfrak K\mathfrak E_0e^{-\mathfrak d_{\nu_\rho}\mathfrak J_c}\bigr)\subset\mathcal J(\rho,\mathfrak E(1/2))$ 里；再由定理（$p=\tfrac12$，$a_0$ 取最后一拍的行），以不低于 $\tfrac12$ 的条件概率此后三个比都不超过 $\rho$、$\mathfrak o$ 按 $\mathfrak d_{\nu_\rho}$ 的速率趋于零。记这个事件为 $(\mathrm i'_\rho)$（定义同 $(\mathrm i_\gamma)$，把 $\rho_1$ 换成 $\rho$、$\gamma$ 换成 $\mathfrak d_{\nu_\rho}$），它的条件概率不小于 $\mathfrak G_c$，由 (c) 的论证，几乎必然 $(\mathrm i'_\rho)$ 当且仅当无穷多次落在 $\mathcal J(\rho,\mathfrak E_0)$ 里。又几乎必然 $(\mathrm i'_\rho)$ 当且仅当第 1 种情形：两者都推出 $\mathfrak o\to0$，并由 (d) 的论证（第 4 条对 $\rho$ 与 $\rho_1$ 都成立）推出比的上极限不超过 $r_*$，它小于 $\rho$ 与 $\rho_1$，所以两者都推出无穷多次落在 $\mathcal J(\rho,\mathfrak E_0)$ 与 $\mathcal J(\rho_1,\mathfrak E_*)$ 里。极限点同 (e)，把 $\mathcal J(\rho_1,\mathfrak E_*)$ 换成 $\mathcal J(\rho,\mathfrak E_0)$。

(g) 永不到达集与取法无关。设 $\rho_1$ 满足第 3 条的要求，$0<\mathfrak E\le\mathfrak E_*$。若有 $w$ 使 $F_w\tau\in\operatorname{int}\mathcal J(\rho_1,\mathfrak E)$：链的每个转移概率不小于 $\tfrac14$，所以从任何 $a_0$ 出发，接下来的行恰是 $w$ 的概率不小于 $4^{-\lvert w\rvert}$，那时由“此外”一句，第 1 种情形的条件概率不小于 $\tfrac12$；于是对三个 $a$ 都有 $\hat h_a(\tau)\ge\tfrac12\,4^{-\lvert w\rvert}>0$。反过来设 $\hat h_a(\tau)>0$。在第 1 种情形里三个比的上极限不超过 $r_*<\rho_1$，非对角元趋于零，所以从某一拍起，态在“这个根标架与标号下三个比都小于 $\rho_1$、非对角元的绝对值都小于 $\mathfrak E$”这个开集里，它含于 $\operatorname{int}\mathcal J(\rho_1,\mathfrak E)$；以正的概率实现的某个有限行序列做到这一点，所以 $\tau\notin\mathfrak X(\rho_1,\mathfrak E)$。这给出第 1 条的前两句。第 1 种情形与 $\rho_1$ 无关：“从某一拍起三个比都不超过 $\rho_1$”已由上极限不超过 $r_*$ 推出；从不同的盒子 $[0,\rho_1]^3$ 出发的根标架上的轨道由第 3 条互相同步，所以同步那一句对哪一个 $\rho_1$ 都一样。$c>c_3$ 时：若 $F_w\tau\in\operatorname{int}\mathcal J(\rho,\mathfrak E_0)$，由 (f)，$\hat h_a(\tau)\ge4^{-\lvert w\rvert}\mathfrak G_c>0$；反过来用第 1 种情形里比的上极限不超过 $r_*<\rho$ 与 $\mathfrak o\to0$，同上。第 2 条：第 2 种情形里一切极限点都在 $\mathfrak X_c$ 里，态空间紧，$\mathfrak X_c$ 不空，所以距离趋于零；第 1 种情形是去掉开头有限拍不变的事件，由 (a)，给定到第 $n$ 拍为止的历史，它的条件概率是 $\hat h_{a_n}(\tilde\tau_n)$，由莱维零一律几乎必然趋于它的示性函数。第 1 种情形里，极限点在这个根标架上对角、三个比不超过 $r_*$，落在上面那个开集里，而这个开集与 $\mathfrak X_c$ 不交（取空的行序列），所以距离不趋于零。

(h) 所在的锥不再变化。第 1 条：$E_a$ 把顶点标架里的非对角元乘以 $c$、对角元不变，$c>0$ 时是可逆的线性映射，把单叶的态映到半正定、迹为一的矩阵；$\sigma\mapsto\sigma^2/\operatorname{Tr}\sigma^2$ 在这些矩阵上是单射（$\sigma_1^2\propto\sigma_2^2$ 时取半正定平方根得 $\sigma_1\propto\sigma_2$，迹定出比例）。交换性见 J.5.3「原理」第 2 条的证明。若 $F_a\tau\in\operatorname{Fix}(H)$，对 $V\in H$ 有 $F_a(V\tau V^{\!\top})=VF_a(\tau)V^{\!\top}=F_a\tau$，由单射 $V\tau V^{\!\top}=\tau$；另一个包含是那里的第 2 条。第 2 条：$r,r'$ 在第 $k$ 列时，取第 $k'$ 列按 $r$ 取号的根向量 $z_1,\dots,z_4$，$r=\tfrac12\sum_iz_i$，$r'=\tfrac12\sum_is_iz_i$，$s_i=\pm1$；$r\perp r'$，所以恰有两个 $s_i$ 为负。态同时在两个锥里时 $z_i^{\!\top}\tau z_j\ge0$ 且 $s_is_jz_i^{\!\top}\tau z_j\ge0$，所以 $s_is_j=-1$ 的元为零，$\tau$ 与 $V=\sum_is_iz_iz_i^{\!\top}$ 交换；$V$ 在第 $k'$ 列根标架上对角、两个 $+1$ 两个 $-1$，所以是 $\pm P_{b,k'}$，且 $Vr=r'$。不同根标架时，公共面含在 $\{\upsilon^-=0\}$ 里（「根的锥」第 8 条），那是以 $r-r'$ 为本征向量的态，即关于 $r-r'$ 的反射的 $\operatorname{Fix}$，这个反射对调 $r$ 与 $r'$（那里第 5 条）。九个矩阵与十二个根反射都在 $\mathcal W$ 里（J.5.3「枚举」后的说明）。第 3 条：$\mathcal W$ 保持每个顶点标架，所以把每一行的三个矩阵换成同一行的（差正负），也就把列换成列、根标架换成根标架、根线换成根线；锥由根向量上的线性不等式定义，所以 $\tau\in\mathcal A_r$ 当且仅当 $V\tau V^{\!\top}\in\mathcal A_{Vr}$（$\mathcal A_{-r}=\mathcal A_r$）。设 $\tau\in\mathcal A_r$，$F_a\tau\in\mathcal A_{r'}$，$r'\ne r$。由锥不变 $F_a\tau\in\mathcal A_r$，由第 2 条 $F_a\tau\in\operatorname{Fix}(V)$，由第 1 条 $\tau\in\operatorname{Fix}(V)$，于是 $\tau=V\tau V^{\!\top}\in\mathcal A_{Vr}=\mathcal A_{r'}$。第 4 条：有限个真子空间之并是闭的、零测、无处稠密；由第 1 条它在 $F_a$ 下的原像是它自己，所以 $\hat{\mathcal G}$ 向前不变；在两个锥里的态由第 2 条在某个 $\operatorname{Fix}(\pm P_{b,k})$ 或某个根反射的 $\operatorname{Fix}$ 里。

(i) 永不到达集里的线性族。若 $H$ 不固定任何根线：对 $V\in H$，$\operatorname{Fix}(H)$ 里的态在 $Vr$ 上的布居等于在 $r$ 上的，所以布居最大的根线被 $H$ 的某个元送到另一条根线，最大的布居至少取到两次；而 $\mathcal J(\rho,\mathfrak E)$ 里的态，布居最大的根线只有一条（「邻域」）。$\operatorname{Fix}(H)$ 对每个 $F_a$ 不变（J.5.3「原理」第 2 条），所以没有行序列把它里面的态送进 $\mathcal J(\rho,\mathfrak E)$。若 $H$ 固定根线 $r$，则 $rr^{\!\top}\in\operatorname{Fix}(H)$，反之亦然；$rr^{\!\top}$ 的三个比与非对角元都为零，在 $\operatorname{int}\mathcal J(\rho,\mathfrak E)$ 里（取空的行序列）。换成 $\mathfrak X_c$ 用「永不到达集与取法无关」第 1 条；第 2 种情形是因为第 1 种情形里态最终在 $\mathcal J(\rho_1,\mathfrak E_*)$ 里。计数与包含关系是枚举。

**根标架上对角的一片（手工推导）。** 设 $0<c\le1$，固定一列 $k$。记 $\hat\Delta_k$ 为在第 $k$ 列根标架上对角的单叶的态，按四个对角元（即本征值）看是一个三维单形，勒贝格测度取在这个单形上。每个 $F_a$ 把 $\hat\Delta_k$ 映进自身，一拍就是「根标架旁的同步」开头的那一拍：按第 $a$ 行的两对，每对的和不变、差乘以 $c$，再平方、归一。正区在 $\hat\Delta_k$ 里相对开，且不变（结论 6）。记 $\hat{\mathfrak X}_k$ 为 $\hat\Delta_k$ 里没有有限行序列 $w$ 使 $F_w\tau$ 在正区里的态；它是闭的（补集是正区在各个 $F_w$ 下的原像之并，都相对开），每个 $F_a$ 把它映进自身（$F_wF_a$ 是行序列 $(a,w)$ 的复合），含平谱与平面族在 $\hat\Delta_k$ 里的三条线段，即 [J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention) 的三足。

用以向量 $0$ 作标号的三个模 $m=(m_1,m_2,m_3)$（「六个标架上的本征值」），一拍是 $m'=Q(D\,m)$。正区就是 $\{m_1m_2m_3>0\}$，与标号无关；三条足是三条坐标轴，平谱是原点。乘积为负的态由成对变号（换一个向量作标号 $0$）都化到 $m=-\hat y$、三个 $\hat y_l>0$ 的卦限，那里态的约束只剩 $\lambda_0=\tfrac14(1-\hat y_1-\hat y_2-\hat y_3)\ge0$。记 $\hat\Sigma=\{\hat y\ge0,\ \hat y_1+\hat y_2+\hat y_3\le1\}$，$\hat\Sigma^\circ=\{\hat y\in\hat\Sigma:\ \hat y_1,\hat y_2,\hat y_3>0\}$，$\hat{\mathbf e}_l$ 为第 $l$ 个单位向量（足的端点，本征值 $\tfrac12,\tfrac12,0,0$），$x_*=\sqrt{2c-1}/c$（$c>\tfrac12$），$\Lambda$ 与第 $b$ 行的乘子之积 $\Pi_b(n)$ 同 J.5「分界」，$r_c$ 同结论 4 第 2 条。记 $\hat\mu=D\hat y$。当拍是第 $a$ 行时

$$
\hat y_l'=\frac{2\hat\mu_l\,(1-\hat\theta_l)}{1+\lvert\hat\mu\rvert^2},\qquad \hat\theta_l=\frac{\hat\mu_{l'}\hat\mu_{l''}}{\hat\mu_l},\qquad \hat\omega_l=\frac{\hat y_{l'}\hat y_{l''}}{\hat y_l},
$$

$l=a$ 时 $\hat\theta_l=c^2\hat\omega_l$，否则 $\hat\theta_l=\hat\omega_l$。$a_0$ 是出发之前那一拍的行，即行的链的初始状态。

1. 几乎必然进入（$2^{-3/2}\le c<1$）。$\hat\Delta_k$ 里不是平谱、不在三条足上的每个态，无论 $a_0$，几乎必然在有限拍内进入正区，此后对每一条门序列留在其中。$\tfrac12<c<1$ 时进入之后三个比的最大值的上极限不超过 $r_*$（「根标架旁的同步」第 2 条 (a)），$c\ge0.5001$ 时还有下一节第 3 条的同步与相等的横向指数，$c\ge0.55$ 时还有「根标架旁的同步」第 3、4 条。证明用到结论 4 第 2 条（含分界）、正区不变与强马尔可夫性（文献结果）。这里只说进入所需的拍数几乎必然有限，它的尾没有界。
2. 一致的正概率与出口词（$0<c<1$）。(i) 对每个 $\hat\varepsilon>0$，有只依赖 $c$ 与 $\hat\varepsilon$ 的拍数 $\hat M$ 与概率 $\hat\varpi>0$：$\hat\Delta_k$ 里 $\lvert m\rvert\ge\hat\varepsilon$、不在三条足上的每个态，无论 $a_0$，$\hat M$ 拍内进入正区的概率不小于 $\hat\varpi$。$\hat M$、$\hat\varpi$ 由紧性得到，没有显式值。(ii) 乘积为负的每个态都有出口词，即一条有限的行序列，沿它走一定进入正区。所以 $\hat{\mathfrak X}_k$ 恰是平谱与三条足，$\hat\Delta_k$ 里其余的态都以正的概率进入正区；$0.55\le c<1$ 时 $\hat{\mathfrak X}_k=\mathfrak X_c\cap\hat\Delta_k$。
3. 分界以下（$0<c<2^{-3/2}$）。(i) 有只依赖 $c$ 的 $\hat\delta>0$：$\hat y\in\hat\Sigma^\circ$、$\max_l\hat\omega_l\le\hat\delta$ 的态，无论 $a_0$，以不小于 $\tfrac12$ 的概率永不进入正区，并且在这个事件上按指数趋于平谱。这个集合含非空开集 $\{\max_l\hat\omega_l<\hat\delta\}$，例如 $\hat y=s(1,1,1)$，$0<s<\hat\delta$。$\max_l\hat\omega_l\to0$ 时这个概率一致地趋于一。(ii) $c^2\max_l\hat\omega_l>1$ 的态（一个贴着坐标面的非空开集）对每一种当拍的行一拍进入正区。(iii) 乘积为负的态以正的概率永不进入正区，当且仅当有一条有限的行序列，沿它态的乘积一直为负，最后落进 $\{\max_l\hat\omega_l<\hat\delta\}$。这是隐式的刻画：$\hat\delta$ 没有显式值，这个集合的边界没有求出。证明另用到结论 4 第 1 条、有限马尔可夫链的强大数律与莱维零一律（文献结果；莱维零一律的出处见 [J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)「分界到 $\tfrac12$：无穷多次回到平谱旁」）。
4. $c=1$。乘积为负的态永不进入正区，当且仅当 $\hat y$ 的两个最小分量相等（含 $\hat y_1=\hat y_2=\hat y_3$）；其余乘积为负的态在有限拍内进入。所以第 1 条里的 $c<1$ 不能去掉，而 $c=1$ 时勒贝格几乎每个态仍进入正区。

证明。正区与乘积：把本征值排成 $\lambda_{(1)}\ge\lambda_{(2)}\ge\lambda_{(3)}\ge\lambda_{(4)}$，以 $\lambda_{(1)}$ 的向量作标号 $0$，三个模是 $\lambda_{(1)}+\lambda_{(2)}-\lambda_{(3)}-\lambda_{(4)}\ge0$、$\lambda_{(1)}+\lambda_{(3)}-\lambda_{(2)}-\lambda_{(4)}\ge0$ 与 $\lambda_{(1)}+\lambda_{(4)}-\lambda_{(2)}-\lambda_{(3)}$；最后一个为正时 $\lambda_{(1)}>\lambda_{(2)}$，前两个也为正。所以乘积为正当且仅当最后一个为正，即在正区里。换标号只把两个模变号，乘积不变，$Q$ 与这种变号交换。约束：$\lambda_0=\tfrac14(1+m_1+m_2+m_3)$，$\lambda_l=\tfrac14(1+m_l-m_{l'}-m_{l''})$，在 $m=-\hat y$ 时后者不小于 $\tfrac14(1-\hat y_l)$。一拍：把 $m=-\hat y$、$D\,m=-\hat\mu$ 代入 $Q$。系数 $d_{l'}d_{l''}/d_l$ 在 $l=a$ 时是 $c^2$，否则是 $1$。

(a) 一拍的结构。设 $\hat y\in\hat\Sigma^\circ$。一拍至多一个分量变为不大于零：若 $\hat y_1'\le0$、$\hat y_2'\le0$，即 $\hat\mu_1\le\hat\mu_2\hat\mu_3$、$\hat\mu_2\le\hat\mu_1\hat\mu_3$，相乘、除以 $\hat\mu_1\hat\mu_2>0$ 得 $\hat\mu_3^2\ge1$，而 $\hat\mu_3\le\hat y_3<1$。所以一拍之后态在 $\hat\Sigma^\circ$ 里，或恰有一个分量为零（坐标面上），或恰有一个分量为负（这时 $m'$ 的乘积为正，在正区里），不会落到轴上或平谱上；离开 $\hat\Sigma^\circ$ 当且仅当这一拍某个 $\hat\theta_l\ge1$。坐标面上不在轴上的态，对每一种当拍的行一拍进入正区（结论 6 第一条）。行的链每拍转到每一行的概率不小于 $\tfrac14$，所以长为 $n$ 的行序列从任何 $a_0$ 出发的概率不小于 $4^{-n}$。

(b) 成对的比。对三行的一种排列 $\{a,b,\bar b\}$ 记 $\hat w_{b\bar b}=(\hat y_b-\hat y_{\bar b})/(\hat y_b+\hat y_{\bar b})=\tanh\bigl(\tfrac12\ln(\hat y_b/\hat y_{\bar b})\bigr)$，$\hat\ell=\tfrac12\ln\tfrac1c$。在 $\hat\Sigma^\circ$ 里，当拍是第 $j$ 行时

$$
\hat w_{b\bar b}'=\frac{1+\hat\mu_a}{1-\hat\mu_a}\,\tanh\bigl(\operatorname{artanh}\hat w_{b\bar b}+s_j\bigr),\qquad s_a=0,\quad s_b=\hat\ell,\quad s_{\bar b}=-\hat\ell ;
$$

右边的绝对值不小于一，当且仅当 $\hat y_b'$、$\hat y_{\bar b}'$ 之一不大于零。由一拍的式子，$\hat y_b'/\hat y_{\bar b}'=(\tilde r-\hat\mu_a)/(1-\hat\mu_a\tilde r)$，$\tilde r=\hat\mu_b/\hat\mu_{\bar b}$；代入 $\mathsf v=(\mathsf r-1)/(\mathsf r+1)$，直接化简得第一个因子，而 $\tfrac12\ln\tilde r=\operatorname{artanh}\hat w_{b\bar b}+\tfrac12\ln(d_b/d_{\bar b})$。$0\le\hat\mu_a<1$。两者不会同时不大于零（(a)），所以两者同为正当且仅当比值在 $(0,\infty)$ 里。这个等价其实不需要 (a)：记 $\mathsf X=\hat\mu_b-\hat\mu_a\hat\mu_{\bar b}$、$\mathsf Y=\hat\mu_{\bar b}-\hat\mu_a\hat\mu_b$，$\hat y_b'$、$\hat y_{\bar b}'$ 分别是它们的同一个正数倍，右边等于 $(\mathsf X-\mathsf Y)/(\mathsf X+\mathsf Y)$，而 $\mathsf X+\mathsf Y=(\hat\mu_b+\hat\mu_{\bar b})(1-\hat\mu_a)>0$。$\lvert\hat w\rvert$ 只会被平移 $\pm\hat\ell$ 减小，被第一个因子放大；$c=1$ 时没有平移。

(c) 单行。固定 $a$，取第 $a$ 行的两对 $\{i,j\}=\{0,a\}$、$\{i',j'\}=\{b,\bar b\}$，记 $\hat t$、$\hat t'$、$\hat R$ 为这两对的差比与和之比：$\hat t=(\tau_{00}-\tau_{aa})/(\tau_{00}+\tau_{aa})$，$\hat t'=(\tau_{bb}-\tau_{\bar b\bar b})/(\tau_{bb}+\tau_{\bar b\bar b})$，$\hat R=(\tau_{bb}+\tau_{\bar b\bar b})/(\tau_{00}+\tau_{aa})$。在 $\hat\Sigma^\circ$ 里 $\hat t=-(\hat y_b+\hat y_{\bar b})/(1-\hat y_a)<0$，$\hat t'=-(\hat y_b-\hat y_{\bar b})/(1+\hat y_a)$，$\lvert\hat t'\rvert<\lvert\hat t\rvert$，$\hat R=(1+\hat y_a)/(1-\hat y_a)$。第 $a$ 行当拍的一拍把它们变成

$$
\hat t\mapsto\chi(c\hat t),\qquad \hat t'\mapsto\chi(c\hat t'),\qquad \hat R\mapsto\hat R^2\,\frac{1+c^2\hat t'^2}{1+c^2\hat t^2}.
$$

记 $\hat t_m,\hat t'_m$ 为第 $a$ 行连续当拍 $m$ 拍之后的值，$\hat\Phi_a=-\sum_{m\ge0}2^{-m-1}\ln\bigl[(1+c^2\hat t_m'^2)/(1+c^2\hat t_m^2)\bigr]$，它只依赖于 $(\hat t,\hat t')$，是连续的。从 $\hat\Sigma^\circ$ 里一点出发一直走 $F_a$：$\ln\hat R<\hat\Phi_a$ 时有限拍内离开 $\hat\Sigma^\circ$；$\ln\hat R>\hat\Phi_a$ 时，$\hat y_b\ne\hat y_{\bar b}$ 则有限拍内离开，$\hat y_b=\hat y_{\bar b}$ 则态一直满足 $\hat y_b=\hat y_{\bar b}$，不离开 $\hat\Sigma^\circ$，趋于足的端点 $\hat{\mathbf e}_a$；$\ln\hat R=\hat\Phi_a$ 时，若不离开就收敛到 $F_a$ 在 $\hat\Sigma$ 里的一个不动点。这些不动点是平谱、$\hat{\mathbf e}_a$，$c>\tfrac12$ 时另有另两条足上的 $x_*\hat{\mathbf e}_b$、$x_*\hat{\mathbf e}_{\bar b}$ 与 $\hat\Sigma^\circ$ 里唯一的

$$
\hat y^{(a)}:\qquad \hat y_a=\frac{2c-1}{2c+1},\qquad \hat y_b=\hat y_{\bar b}=\frac{x_*}{2c+1}.
$$

在坐标 $(\ln\hat R,\hat t,\hat t')$ 里 $F_a$ 在 $\hat y^{(a)}$ 处的导数是三角的，本征值 $2$、$(1-c)/c$、$2c$，所以 $\hat y^{(a)}$ 是鞍点，趋于它的态恰是曲线 $\{\hat t'=0,\ \ln\hat R=\hat\Phi_a\}$。证：在一对里，去相干之后 $\sigma_i+\sigma_j=s$、$\sigma_i-\sigma_j=cs\hat t$（$s=\tau_{ii}+\tau_{jj}$），所以 $\sigma_i^2+\sigma_j^2=\tfrac12s^2(1+c^2\hat t^2)$，$\sigma_i^2-\sigma_j^2=cs^2\hat t$；归一不改变这些比，三个式子由此得到。$y\mapsto\chi(cy)$ 是奇的、递增的；$c>\tfrac12$ 时它在 $(0,1]$ 里的不动点只有 $x_*$，导数在那里是 $(1-c)/c<1$，$\hat t\ne0$ 时 $\hat t_m$ 单调地趋于 $\pm x_*$；$c\le\tfrac12$ 时 $\chi(cy)<y$（$0<y\le1$），$\hat t_m\to0$。级数的每一项的绝对值不超过 $2^{-m-1}\ln(1+c^2)$，一致收敛，所以 $\hat\Phi_a$ 连续。由 $\ln\hat R_{m+1}=2\ln\hat R_m+\ln\bigl[(1+c^2\hat t_m'^2)/(1+c^2\hat t_m^2)\bigr]$，

$$
\ln\hat R_n=2^n\bigl(\ln\hat R_0-\hat\Phi_a\bigr)-2^n\sum_{m\ge n}2^{-m-1}\ln\frac{1+c^2\hat t_m'^2}{1+c^2\hat t_m^2},
$$

后一项的绝对值不超过 $\ln(1+c^2)$。由 $\hat\Phi_a$ 的定义，后一项就是 $\hat\Phi_a(\hat t_n,\hat t'_n)$，即 $\ln\hat R_n=2^n(\ln\hat R_0-\hat\Phi_a)+\hat\Phi_a(\hat t_n,\hat t'_n)$。$\hat t'=0$ 时 $\hat t'_n=0$、$\hat t_n<0$，$\hat\Phi_a(\hat t_n,0)=\sum_{m\ge0}2^{-m-1}\ln(1+c^2\hat t_{n+m}^2)>0$；所以 $\hat y_b=\hat y_{\bar b}$、$\ln\hat R\ge\hat\Phi_a$ 时每一拍 $\hat R_n>1$，$0<\hat y_a<1$，$\hat y_b=\hat y_{\bar b}=-\tfrac12\hat t_n(1-\hat y_a)>0$，态一直在 $\hat\Sigma^\circ$ 里。$\ln\hat R<\hat\Phi_a$ 时 $\hat R_n\to0$，$\hat y_a=(\hat R-1)/(\hat R+1)$ 有限拍内变为负。$\ln\hat R>\hat\Phi_a$ 时 $\hat R_n\to\infty$，$\hat y_a\to1$，又 $\sum_l\hat y_l\le1$，所以态（若不离开）趋于 $\hat{\mathbf e}_a$；这时由 (b)（$j=a$），$\lvert\hat w_{b\bar b}\rvert$ 每拍乘以 $(1+\hat y_a)/(1-\hat y_a)\to\infty$，所以 $\hat w_{b\bar b}\ne0$ 时有限拍内离开，$\hat w_{b\bar b}=0$ 保持不变。$\ln\hat R=\hat\Phi_a$ 时 $\ln\hat R_n=-\sum_{i\ge0}2^{-i-1}\ln\bigl[(1+c^2\hat t_{n+i}'^2)/(1+c^2\hat t_{n+i}^2)\bigr]$ 收敛，$\hat t_n,\hat t'_n$ 也收敛，所以态收敛，极限是 $F_a$ 的不动点（连续性），不在开的正区里。不动点：恰有一个分量为零的点一拍进入正区（(a)），不是不动点；第 $a$ 条轴上 $F_a$ 是 $t\mapsto\chi(t)$，不动点 $0,1$；另两条轴上是 $t\mapsto\chi(ct)$，不动点 $0$，$c>\tfrac12$ 时还有 $x_*$；三个分量都为正时 $\hat t<0$、$\lvert\hat t'\rvert<\lvert\hat t\rvert$，所以要 $c>\tfrac12$、$\hat t=-x_*$、$\hat t'=0$、$\hat R=1+c^2x_*^2=2c$，解出 $\hat y^{(a)}$。导数：$\hat t$、$\hat t'$ 的一拍不含 $\hat R$，三个对角元是 $2$、$\chi(c\cdot)$ 在 $x_*$ 与 $0$ 处的导数 $(1-c)/c$ 与 $2c$。趋于 $\hat y^{(a)}$ 要 $\hat t'_n\to0$，$c>\tfrac12$ 时只有 $\hat t'=0$ 才行，又要 $\hat R_n$ 收敛，只有 $\ln\hat R=\hat\Phi_a$ 才行；反过来，曲线上的态由上面的恒等式不离开 $\hat\Sigma^\circ$，$\hat t_n\to-x_*$、$\hat t'_n=0$、$\hat R_n$ 收敛，所以极限是 $\hat y^{(a)}$。

(d) 足旁。设 $0<c<1$，$q=t_0\hat{\mathbf e}_1$，$0<t_0\le1$（另两条足由下标的置换）。有 $q$ 在 $\hat\Sigma$ 里的邻域 $W$ 与只依赖 $q,c$ 的 $\mathsf n_1$，使 $W\cap\hat\Sigma^\circ$ 里的每个态有长不超过 $\mathsf n_1+2$ 的出口词，所以从任何 $a_0$ 出发 $\mathsf n_1+2$ 拍内进入正区的概率不小于 $4^{-(\mathsf n_1+1)}$。轴不变；第 1 条轴上 $F_1$ 是 $t\mapsto\chi(t)\ge t$，$F_2,F_3$ 是 $t\mapsto\chi(ct)\ge ct$。所以从 $q$ 沿行序列 $1^n$ 与 $2\,1^n$ 走，前 $n+1$ 拍里第一个分量一直不小于 $ct_0$。记 $\mathsf q_0=(1+ct_0/2)/(1-ct_0/2)>1$，$\mathsf n_1=\lceil\ln(1/\tanh\tfrac{\hat\ell}2)/\ln\mathsf q_0\rceil$；再由 $F_1,F_2$ 在 $\hat\Sigma$ 上连续，取 $W$ 使从 $W$ 出发沿这两条行序列的前 $\mathsf n_1+1$ 拍里 $\hat y_1\ge ct_0/2$（$\mathsf n_1$ 先定，$W$ 后取）。取 $\hat y\in W\cap\hat\Sigma^\circ$，$A=\operatorname{artanh}\hat w_{23}$。只要还在 $\hat\Sigma^\circ$ 里，由 (b)：第 1 行当拍时 $\lvert\hat w_{23}'\rvert=\frac{1+\hat y_1}{1-\hat y_1}\lvert\hat w_{23}\rvert\ge\mathsf q_0\lvert\hat w_{23}\rvert$；第 2 行当拍时 $\lvert\hat w_{23}'\rvert\ge\lvert\tanh(A+\hat\ell)\rvert$。若 $\lvert A\rvert\ge\hat\ell/2$，走 $1^{\mathsf n_1}$：在 $\lvert\hat w_{23}\rvert$ 达到 $\mathsf q_0^{\mathsf n_1}\tanh\tfrac{\hat\ell}2\ge1$ 之前必须离开；否则先走一拍第 2 行，$\lvert A+\hat\ell\rvert>\hat\ell/2$，再走 $1^{\mathsf n_1}$。离开时若在坐标面上，再走一拍（哪一行都可以，(a)）。$\hat w_{23}=0$ 的态也包括在内；$t_0=1$ 时 $W$ 是足的端点的邻域。

(e) 平谱旁。设 $0<c<1$。有只依赖 $c$ 的 $\varepsilon_{\mathrm a}>0$，使 $\hat\Sigma^\circ$ 里 $\bar y=\max_l\hat y_l\le\varepsilon_{\mathrm a}$ 的每个态都有出口词。这与 [J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families)「大六边形族」第 7 条 (d) 是同一种自举，一拍换成这里的。记 $b_0$ 为 $\hat y_l$ 最小的指标，则 $\max_l\hat\omega_l=\hat\omega_{b_0}\ge\bar y$。每拍让一个既不是当时的 $b_0$、也不是上一拍当拍的行当拍（总有一个）。这时 $d_{b_0}=c$，另两个 $d$ 一个是 $1$、一个是 $c$，所以 $\hat\theta_{b_0}=\hat\omega_{b_0}$；对另两个指标 $b'$，$\hat\theta_{b'}=(d_{b_0}d_{b''}/d_{b'})\,\hat y_{b_0}\hat y_{b''}/\hat y_{b'}\le\hat y_{b''}\le\bar y$；又 $1+\lvert\hat\mu\rvert^2\le1+3\bar y^2$。若 $\hat\omega_{b_0}\ge1$，这一拍离开。否则 $\hat\omega_{b_0}'=2\hat\omega_{b_0}(1-\hat\theta_{b'})(1-\hat\theta_{b''})/\bigl((1-\hat\theta_{b_0})(1+\lvert\hat\mu\rvert^2)\bigr)\ge\mathsf g(\bar y)\,\hat\omega_{b_0}$，$\mathsf g(x)=2(1-x)^2/(1+3x^2)$，而一拍之后的 $\max_l\hat\omega_l$ 不小于 $\hat\omega_{b_0}'$。每个分量每拍至多乘以 $2d_j$，相邻两拍当拍的行不同，所以每两拍至多乘以 $4c$。取 $\varepsilon_{\mathrm b}$ 使 $\mathsf g(\varepsilon_{\mathrm b})>\max(1,2\sqrt c)$（$\mathsf g(0)=2$，所以 $c<1$ 时可以），$\mathsf a=\ln(4c)/\bigl(2\ln\mathsf g(\varepsilon_{\mathrm b})\bigr)<1$。只要 $\bar y$ 一直不超过 $\varepsilon_{\mathrm b}$，$\mathsf n_0=\lceil\ln(1/\bar y(0))/\ln\mathsf g(\varepsilon_{\mathrm b})\rceil+1$ 拍内离开，其间 $\bar y\le2\bar y(0)\max(1,4c)^{\mathsf n_0/2}\le C_{\mathrm e}\,\bar y(0)^{1-\max(\mathsf a,0)}$，$C_{\mathrm e}$ 只依赖 $c$；取 $\varepsilon_{\mathrm a}\le\varepsilon_{\mathrm b}$ 使右边不超过 $\varepsilon_{\mathrm b}$，自举成立。

(f) 内部不动点。设 $\tfrac12<c<1$，$\hat y^{(a)}$ 有出口词。取 $a=1$。$\hat y^{(1)}$ 上 $\hat w_{23}=0$。走一拍第 2 行：若离开，完成；否则得到 $p'\in\hat\Sigma^\circ$，由 (b)，$\hat w_{23}(p')=\frac{1+c\hat y_1}{1-c\hat y_1}\tanh\hat\ell\ne0$，即 $\hat t'(p')\ne0$。从 $p'$ 一直走 $F_1$：$\hat t'_m$ 不为零且 $\lvert\hat t'_m\rvert\to x_*$。由 (c)，或者有限拍内离开，或者收敛到平谱、$\hat{\mathbf e}_1$、$x_*\hat{\mathbf e}_2$、$x_*\hat{\mathbf e}_3$、$\hat y^{(1)}$ 之一；$\hat t'$ 在 $\hat\Sigma$ 上连续，在平谱、$\hat{\mathbf e}_1$ 与 $\hat y^{(1)}$ 处为零，所以极限是 $x_*\hat{\mathbf e}_2$ 或 $x_*\hat{\mathbf e}_3$，有限拍之后落进 (d) 的 $W$，接上那里的出口词。

(g) 第 2 条 (ii)。正区里的态不用走，坐标面上的一拍进入；其余的卦限由成对变号化到 $\hat\Sigma^\circ$。设 $\hat y\in\hat\Sigma^\circ$，一直走 $F_1$。由 (c)，或者有限拍内离开（再至多一拍进入正区），或者 $F_1^n(\hat y)$ 一直在 $\hat\Sigma^\circ$ 里并收敛到 $q\in\{0,\ \hat{\mathbf e}_1,\ x_*\hat{\mathbf e}_2,\ x_*\hat{\mathbf e}_3,\ \hat y^{(1)}\}$（后三个只在 $c>\tfrac12$ 时出现）。$q=0$：$n$ 足够大时 $\max_l\hat y_l\le\varepsilon_{\mathrm a}$，用 (e)。$q$ 在轴上：$n$ 足够大时落进 (d) 的 $W$。$q=\hat y^{(1)}$：(f) 的出口词 $w$ 使 $\{z:F_wz\ \text{在正区里}\}$ 是含 $\hat y^{(1)}$ 的开集，$n$ 足够大时 $F_1^n(\hat y)$ 在其中。所以 $\hat{\mathfrak X}_k$ 只含平谱与三条足；它们确实在里面：平谱不动，不在正区里；平面族不变，最大本征值二重，不在正区里。由 (c)，一直用第 $a$ 行而不离开 $\hat\Sigma^\circ$ 的态含于 $\{\ln\hat R=\hat\Phi_a\}\cup\{\hat y_b=\hat y_{\bar b}\}$；$(\hat R,\hat t,\hat t')$ 是单形内部的光滑坐标，连续函数的图像与平面都零测，所以勒贝格几乎每个乘积为负的态一直用同一行就进入正区。是否每个这样的态都有只用一行的出口词，没有证明；上面的证明不需要这一点。$0.55\le c<1$ 时：$\hat\Delta_k$ 里的态在另两个根标架上的对角元都是 $\tfrac14$（同「永不到达集里的线性族」第 3 条的理由），所以它落进 $\mathcal J(\rho_1,\mathfrak E)$ 只能经第 $k$ 列，这时三个比不超过 $\rho_1<\tfrac12$，由「根标架旁的同步」第 2 条末句在正区里；反过来，正区里的态由第 2 条 (a) 在有限拍内三个比都小于 $\rho_1$，非对角元为零，在 $\operatorname{int}\mathcal J(\rho_1,\mathfrak E)$ 里。两边合起来，$\hat{\mathfrak X}_k=\mathfrak X(\rho_1,\mathfrak E)\cap\hat\Delta_k=\mathfrak X_c\cap\hat\Delta_k$。

(h) 第 2 条 (i)。记 $\mathcal K=\{\hat y\in\hat\Sigma:\ \lvert\hat y\rvert\ge\hat\varepsilon\}$，它是紧的。记 $\mathsf w_n(\hat y)$ 为从 $\hat y$ 出发第 $n$ 拍在正区里的概率对三个 $a_0$ 取的最小值；正区不变，所以它就是 $n$ 拍内进入的概率，对 $n$ 不减；它是有限多个“行序列的概率乘以开集的示性函数与连续映射的复合”之和的最小值，所以下半连续。$\mathcal K$ 里的轴点组成三段紧线段 $\{t\hat{\mathbf e}_l:\ \hat\varepsilon\le t\le1\}$，用有限个 (d) 的 $W$ 盖住；$\mathcal K$ 去掉这些开集是紧集，其中的点不在轴上：坐标面上的 $\mathsf w_1=1$，$\hat\Sigma^\circ$ 里的有出口词，所以某个 $\mathsf w_n>0$，由下半连续性它在一个邻域里大于这个值的一半。取有限子覆盖，$\hat M$ 取各拍数的最大值，$\hat\varpi$ 取各下界的最小值。正区里的态已经进入，其余的卦限由成对变号化到这里；根标架上对角时只有一列系数，$\lvert m\rvert=\lvert\hat y\rvert=\lvert\zeta\rvert$。

第 1 条。初态在正区里时已完成，在坐标面上时一拍进入；其余的化到 $\hat\Sigma^\circ$。由 (a)，在永不进入正区的事件 $\mathcal E$ 上，态一直在 $\hat\Sigma^\circ$ 里，不在轴上，不是平谱。结论 4 第 2 条（$2^{-3/2}\le c\le1$，无论 $a_0$）给出：几乎必然有无穷多拍 $\lvert\hat y(n)\rvert>r_c$。取 $\hat\varepsilon=r_c$ 与 (h) 的 $\hat M,\hat\varpi$。（态，当拍的行）是马尔可夫链。取停时 $T_1<T_2<\cdots$，$T_{i+1}$ 是 $T_i+\hat M$ 之后第一个 $\lvert\hat y(n)\rvert>r_c$ 的拍（没有就记为 $\infty$）。由强马尔可夫性与第 2 条 (i)（下界对每个起始的行成立，各个窗口互不重叠），$\Pr\bigl(\mathcal E\cap\{T_N<\infty\}\bigr)\le(1-\hat\varpi)^N$；除去一个零概率集，$\mathcal E$ 含于 $\{T_N<\infty\ \text{对一切}\ N\}$，令 $N\to\infty$ 得 $\Pr(\mathcal E)=0$。进入之后留在正区里是结论 6，其后的性质见所引各条。$c<1$ 用在 (d) 的 $\hat\ell>0$、(e) 的 $\mathsf a<1$ 与 (f) 的平移；$c\ge2^{-3/2}$ 只用在结论 4 第 2 条。

第 3 条。(i)：记 $\mathcal B_C$ 为“对一切 $n$ 与 $l$ 都有 $\lvert\ln\Pi_l(n)-n\Lambda\rvert\le C+n\lvert\Lambda\rvert/4$”这一事件，$\Pi_1\Pi_2\Pi_3(n)=e^{3n\Lambda}$，$\Lambda<0$。由有限马尔可夫链的强大数律，几乎必然 $\tfrac1n\ln\Pi_l(n)\to\Lambda$，所以有 $C$ 使 $\Pr(\mathcal B_C)\ge\tfrac12$ 对三个 $a_0$ 都成立。只要一直在 $\hat\Sigma^\circ$ 里，由一拍的式子

$$
\ln\hat y_l(n)\le\ln\hat y_l(0)+\ln\Pi_l(n),\qquad \ln\hat\omega_l(n)\le\ln\hat\omega_l(0)+3n\Lambda-2\ln\Pi_l(n)-\sum_{j<n}\ln\bigl(1-\hat\theta_l(j)\bigr),
$$

这里丢掉了不为正的 $\ln(1-\hat\theta_{l'})$、$\ln(1-\hat\theta_{l''})$ 与 $-\ln(1+\lvert\hat\mu\rvert^2)$。$\hat\theta_l\le\hat\omega_l$，$\hat\omega_l\le\tfrac12$ 时 $-\ln(1-\hat\theta_l)\le2\hat\omega_l$。在 $\mathcal B_C$ 上 $3n\Lambda-2\ln\Pi_l(n)\le\tfrac12n\Lambda+2C$。取 $\hat\delta$ 使 $\hat\delta e^{2C+1}\le\tfrac12$ 且 $2\hat\delta e^{2C+1}/(1-e^{\Lambda/2})\le1$。若 $\max_l\hat\omega_l(0)\le\hat\delta$，归纳得 $\max_l\hat\omega_l(n)\le\hat\delta e^{2C+1}e^{n\Lambda/2}\le\tfrac12$，于是每拍 $\hat\theta_l<1$，永不离开 $\hat\Sigma^\circ$（(a)），并且 $\hat y_l(n)\le\hat y_l(0)\,e^{C}e^{3n\Lambda/4}\to0$。$\hat y_l^2=\hat\omega_{l'}\hat\omega_{l''}$，所以这些态的 $\hat y_l$ 都不超过 $\hat\delta$；$\hat y=s(1,1,1)$ 的 $\hat\omega_l=s$。对任意 $0<\mathsf p<1$ 取 $C$ 使 $\Pr(\mathcal B_C)\ge1-\mathsf p$，再取对应的 $\hat\delta$，得到“一致地趋于一”。(ii)：$\hat\theta_l\ge c^2\hat\omega_l>1$，由 (a) 恰有这一个分量变为负。(iii)：“当”由马尔可夫性与 (i)。“仅当”：设 $\Pr(\mathcal E)>0$（$\mathcal E$ 同第 1 条的证明，是永不进入正区的事件）。由结论 4 第 1 条，几乎必然 $\hat y(n)\to0$。在 $\mathcal E$ 上，若 $\max_l\hat\omega_l(n)\ge\hat\delta$ 无穷多次，则在 $\bar y$ 已不超过 $\varepsilon_{\mathrm b}2^{-\mathsf k}$ 的这些拍，(e) 的走法在至多 $\mathsf k=\lceil\ln(1/\hat\delta)/\ln\mathsf g(\varepsilon_{\mathrm b})\rceil+1$ 拍内离开（这些拍里 $\bar y$ 至多乘以 $2^{\mathsf k}$，自举成立），给定此前的历史，其条件概率不小于 $4^{-\mathsf k}$；由莱维零一律，这个事件与 $\mathcal E$ 之交的概率为零。所以在 $\mathcal E$ 上几乎必然最终 $\max_l\hat\omega_l<\hat\delta$，这条轨道的前缀就是所说的行序列。

第 4 条。$c=1$ 时 $D=I$，一拍是 $\lambda\mapsto\lambda^2/\sum\lambda^2$，与行无关，保持本征值的次序与相等。$m=-\hat y$ 时本征值是 $\lambda_0=\tfrac14(1-\sum_l\hat y_l)$（最小）与 $\lambda_l=\tfrac14(1+\sum_{l''}\hat y_{l''}-2\hat y_l)$，最大的在 $\hat y_l$ 最小处。最大本征值单重时态趋于纯态，纯态是开的正区的内点，所以有限拍内进入。两个最小的分量相等（$\hat y_{l'}=\hat y_{l''}\le\hat y_l$）时最大本征值二重，最大与最小之和减去中间两个是 $\lambda_0-\lambda_l\le0$，次序与相等都保持，所以永不进入。这些态构成零测集。

**解释，不是定理。** 带号的坐标里正区是 $m_1m_2m_3>0$，乘积为负的一侧由三张坐标面 $m_l=0$ 与它隔开。在正区里，一个模比另两个之积小得越多，下一拍它被抬得越多（一拍的因子是 $1+\mu_{l'}\mu_{l''}/\mu_l$）；J.5.8「恰在分界处」的读法里，把轨道弹回的是三张面 $m_l=m_{l'}m_{l''}$（对数坐标里 $v_l=v_{l'}+v_{l''}$）旁的这种增益。在乘积为负的一侧，同一个因子就是 $1-\hat\theta_l$，$\hat\theta_l$ 一过一，那个模就变号，轨道穿过坐标面进入正区；面 $\hat\theta_l=1$ 正是出口。$c<2^{-3/2}$ 时平谱吸引，三个模一起缩小；在典型的行序列上，$\hat\omega_l$ 已经很小的态的 $\hat\omega_l$ 也按指数缩小，来不及走到出口（第 3 条 (i)）。但每个态都有把它送到出口的行序列（第 2 条 (ii)），所以永不进入只以正的概率发生。

## 保留率低于 0.55 时的根标架

本节只看在某个根标架上对角的态，用「根标架旁的同步」那里的三个比 $r=(r_1,r_2,r_3)$ 与一拍 $F_a$；那里的第 2 条 (b) 与第 3、4 条要 $0.55\le c<1$。第 1 至 3 条把同步推到 $0.5001$（第 1、2 条的区域只在 $c$ 大于约 $0.5098$ 时可用，第 3 条在 $0.51$ 以下换用另一个吸收集），第 4、5 条说 $c\le\tfrac12$ 与分界处的两件事，都只是这一片里的结论。记 $\hat\kappa=(1-c)/(1+c)=\sqrt{g(0)}$。

1. 随上一拍的行而定的区域（手工推导）。设 $\tfrac12<c<1$，$r_*\le\hat\rho<1$，$\hat\beta\ge0$，并且

   $$
   g(\hat\beta)\le\hat\rho,\qquad(\hat\rho+\hat\kappa\hat\beta)^2\le\hat\beta,\qquad(\hat\kappa\hat\rho+\hat\beta)^2\le\hat\beta,\qquad\hat\beta\le\tfrac14(1+c)^2 .
   $$

   记 $\hat K_a=\{r:\ r_a\le\hat\rho,\ r_b\le\hat\beta\ (b\ne a)\}$。则对一切 $a,a'$ 有 $F_{a'}(\hat K_a)\subset\hat K_{a'}$；在 $\hat K_a$ 里三个比都小于一，所以标号 $0$ 一直是最大本征值的向量。
2. 吸收（手工推导）。在第 1 条的条件下，另设 $r_*<\hat\rho_1\le\hat\rho$，记 $\hat\varphi(x)=\max\bigl\{(\hat\rho_1+\hat\kappa x)^2,\ (\hat\kappa\hat\rho_1+x)^2,\ 4x^2/(1+c)^2\bigr\}$，并设对某个 $n$ 有 $\hat\varphi^n(\hat\rho_1)\le\hat\beta$。则 $\hat\rho_1\le\tfrac14(1+c)^2$，所以 $r_*<\tfrac14(1+c)^2$，即 $c$ 大于约 $0.509755$（数值根）。从正区或某个 $U$ 出发的轨道，在有限拍之后对以后的每一拍 $n$ 都有 $r(n)\in\hat K_{a_n}$（$r(n)$ 是第 $n$ 拍之后的比，$a_n$ 是第 $n$ 拍的行）；所需拍数只依赖于 $c$、$\hat\rho_1$ 与出发时的 $\max_lr_l$。
3. 同步推到 $0.5001$（计算机辅助的证明）。设 $0.5001\le c<0.55$。按 $c$ 分成两段，每段再分成小区间，每个小区间有一个速率 $\hat\alpha$（$c$ 落在两个小区间的公共端点上时取其中任一个）。第一段是 $0.51\le c<0.55$：

   | $c$ 的小区间 | $\hat\alpha$ |
   | --- | --- |
   | $[0.51,0.5105]$ | $0.136$ |
   | $[0.5105,0.511]$ | $0.045$ |
   | $[0.511,0.512]$ | $0.102$ |
   | $[0.512,0.513]$ | $0.190$ |
   | $[0.513,0.515]$ | $0.251$ |
   | $[0.515,0.52]$ | $0.337$ |
   | $[0.52,0.53]$ | $0.478$ |
   | $[0.53,0.55]$ | $0.641$ |

   第二段是 $0.5001\le c<0.51$（块长 $k$ 用于证明 (vi)、(viii)）：

   | $c$ 的小区间 | 块长 $k$ | $\hat\alpha$ |
   | --- | --- | --- |
   | $[0.5001,0.5002]$ | $12$ | $0.018$ |
   | $[0.5002,0.5005]$ | $10$ | $0.008$ |
   | $[0.5005,0.501]$ | $10$ | $0.043$ |
   | $[0.501,0.5015]$ | $10$ | $0.046$ |
   | $[0.5015,0.502]$ | $10$ | $0.087$ |
   | $[0.502,0.503]$ | $8$ | $0.034$ |
   | $[0.503,0.504]$ | $8$ | $0.038$ |
   | $[0.504,0.506]$ | $8$ | $0.079$ |
   | $[0.506,0.508]$ | $8$ | $0.083$ |
   | $[0.508,0.51]$ | $8$ | $0.087$ |

   几乎必然地（例外的零测集只依赖于行序列），对同一个根标架上、以同一个向量作标号 $0$、各从正区出发（第一段上也可以从某个 $U$ 出发）的两条轨道 $r(n)$、$\tilde r(n)$，

   $$
   \limsup_{n\to\infty}\tfrac1n\ln\lVert r(n)-\tilde r(n)\rVert\le-\hat\alpha .
   $$

   由此：在正区上（第一段上在各个 $U$ 上也是），（比，上一拍的行）这条马尔可夫链有唯一的平稳分布，它是 $\bigl(\lim_nF_{a_1}\circ F_{a_2}\circ\cdots\circ F_{a_n}(0),\,a_1\bigr)$ 的分布，$a_1,a_2,\dots$ 是平稳的行序列，极限几乎必然存在；「根标架旁的同步」第 4 条的第一句对从正区出发的轨道成立，即对每一行 $b$，$\tfrac1n\ln M_b^{+}(n)\to-\gamma_c$，三行的 $\gamma_c$ 相同，与初态和起始的行无关，并且不小于那里的正的下界，所以六个横向指数全为负；$c\ge0.513$ 时这对从 $U$ 出发的轨道也成立。第二段上这一句的证明只写出相对第一段的改动（证明 (vii)）。第二段上另有：沿正区里的每条轨道，在对数模坐标 $u_l=\ln m_l$ 里，前 $n$ 拍的雅可比矩阵之积 $DF^{(n)}$ 几乎必然满足 $\limsup_n\tfrac1n\ln\lVert DF^{(n)}\rVert\le-\hat\alpha$，即导数余圈最大的李雅普诺夫指数不超过 $-\hat\alpha$。第 4 条的级数界 $\lvert\gamma_c-\hat\gamma_c\rvert\le16\mathcal B_*$ 在第一段上也成立，但这里 $16\mathcal B_*$ 大于 $1.9$，远大于 $\gamma_c$，这个界没有数值意义；第二段上没有证明。第 6 条（吸引一个邻域）以及“对每一条门序列都同步”，在 $0.5001\le c<0.55$ 时都没有证明。
4. $c\le\tfrac12$（手工推导）。设 $0<c\le\tfrac12$。$g$ 在 $[0,1]$ 上的不动点只有 $1$，$g(r)>r$ 在 $[0,1)$ 上处处成立，$g'(1)=2c$，即 $1-g(r)=2c(1-r)+O\bigl((1-r)^2\bigr)$。$c\downarrow\tfrac12$ 时 $r_*\to1$、$x_*\to0$：带相干的闭合帧 $(r_*,0,0)$ 并到 $r_a=1$、另两个比为零的态上；那个态的本征值是 $\tfrac12,\tfrac12,0,0$，最大的两个相等，是 $F_a$ 的不动点，不在正区里。几乎必然地（例外的零测集只依赖于行序列），正区里的每一条轨道都有 $\limsup_n\max_lr_l(n)=1$：最大的两个本征值无穷多次任意接近。对照：$c>\tfrac12$ 时这个上极限不超过 $r_*<1$（「根标架旁的同步」第 2 条 (a)）。
5. 分界处的平面族（手工推导）。设 $c=2^{-3/2}$。在根标架上对角、只有一个模 $y\in(0,1]$ 不为零的态（平面族，结论 6），几乎必然 $\liminf_ny_n=0$，$\limsup_ny_n=1$：它无穷多次任意接近平谱，又无穷多次任意接近 $y=1$，本征值不收敛。所以在根标架上对角的态里，$c=2^{-3/2}$ 时，以最大本征值的向量作标号 $0$：三个模都为零的是平谱；三个都为正（正区，结论 6 后的陈述）或恰有两个不为零（一拍之后进入正区）的态，本征值几乎必然不收敛；恰有一个不为零的是这里的平面族；三个模都不为零、乘积为负的态几乎必然在有限拍内进入正区（「根标架上对角的一片」第 1 条）。

证明。第 1 条：用「根标架旁的同步」那里的一拍，$N=(1+c)+(1-c)r_{a'}\ge1+c$。$a'=a$ 时，$r_a'=g(r_a)\le g(\hat\rho)\le\hat\rho$（$g$ 递增，$\hat\rho\in[r_*,1]$），另两个比不超过 $(2\hat\beta/N)^2\le4\hat\beta^2/(1+c)^2\le\hat\beta$。$a'\ne a$ 时，$r_{a'}\le\hat\beta$，$r'_{a'}=g(r_{a'})\le g(\hat\beta)\le\hat\rho$；不当拍的一对是 $\{a,b\}$（$b$ 是第三行），$r_a'\le\bigl((1+c)r_a+(1-c)r_b\bigr)^2/(1+c)^2\le(\hat\rho+\hat\kappa\hat\beta)^2\le\hat\beta$，同理 $r_b'\le(\hat\kappa\hat\rho+\hat\beta)^2\le\hat\beta$。$\hat\rho<1$，$\hat\beta\le\tfrac14(1+c)^2<1$，所以三个比都小于一。

第 2 条：$1+\hat\kappa=2/(1+c)$，所以 $\hat\varphi(\hat\rho_1)=4\hat\rho_1^2/(1+c)^2$。若 $\hat\rho_1>\tfrac14(1+c)^2$，则 $\hat\varphi(\hat\rho_1)>\hat\rho_1$；$\hat\varphi$ 递增，于是 $\hat\varphi^n(\hat\rho_1)$ 随 $n$ 递增，恒大于 $\hat\rho_1>\tfrac14(1+c)^2\ge\hat\beta$，与假设矛盾。所以 $\hat\varphi(\hat\rho_1)\le\hat\rho_1$，$\hat\varphi^j(\hat\rho_1)$ 随 $j$ 递减。由「根标架旁的同步」第 2 条，轨道在有限拍内到达 $\max_lr_l\le\hat\rho_1$，拍数只依赖于 $c$、$\hat\rho_1$ 与出发时的 $\max_lr_l$：从正区出发用 (a)；从 $U$ 出发用 (b)，那里的推导只用到 $r_*<\rho\le\tfrac14(1+c)^2$，这里成立，不需要 $c\ge0.55$。此后对拍数 $j$ 归纳：当拍那一行的比不超过 $\hat\rho_1$，另两个不超过 $\hat\varphi^j(\hat\rho_1)\le\hat\rho_1$。下一拍留在同一行时同第 1 条的第一种情形；换到另一行 $a'$ 时，它的比不超过 $\hat\rho_1$，所以 $r'_{a'}\le g(\hat\rho_1)\le\hat\rho_1$，另两个比按第 1 条第二种情形的估计各不超过 $\hat\varphi^{j+1}(\hat\rho_1)$。$j\ge n$ 之后即在 $\hat K_{a_n}$ 里。

第 3 条。(i)–(iv) 证第一段，(v)–(viii) 证第二段。(i) 块的界。取 $k$ 拍为一块（第一段的第一个小区间 $k=10$，其余 $k=8$），用随上一拍的行 $a$ 而定的加权范数 $\lVert x\rVert_{(a)}=\max\{\lvert x_a\rvert,\,2\lvert x_b\rvert,\,2\lvert x_{\bar b}\rvert\}$。对长为 $k$ 的每个行序列 $w=(w_1,\dots,w_k)$，用程序算出 $F_w$ 在 $\hat K_1$ 上、从 $\lVert\cdot\rVert_{(1)}$ 到 $\lVert\cdot\rVert_{(w_k)}$ 的李普希茨常数的上界 $\hat L(1;w)$：把 $\hat K_1$ 等分成 $8^3$ 个小盒；在每个小盒上，按一拍的式子对各个比的单调性逐拍推出像的外包盒，再与 $\hat K_{w_i}$ 求交（由第 1 条这是合法的）；用「根标架旁的同步」第 3 条证明里的雅可比矩阵元，在盒上逐项取绝对值的上界，按非负矩阵连乘，再取加权的行和。$c$ 在整个小区间上按区间算术处理（$g$ 随 $c$ 递减：$\sqrt g=(A-cB)/(A+cB)$，$A=1+r$，$B=1-r$）；每次双精度浮点运算之后把结果向外移一个最小的可表示单位，取对数时另加 $10^{-12}$ 的余量。$\hat K_1$ 是凸的，由中值不等式，所得的数确是李普希茨常数的上界；由行的置换对称，$\hat L(a;w)$ 对一般的 $a$ 也是。在每个区间上算得

$$
\sum_w\Pr(w\mid1)\ln\hat L(1;w)\le-k\hat\alpha ,
$$

$\Pr(w\mid1)$ 按链的转移概率计（留在上一拍的行 $\tfrac12$，换到另两行各 $\tfrac14$）。左边最后对 $3^k$ 项的求和是普通的浮点求和，没有定向舍入；按浮点逐项求和的标准误差界，它的误差不超过 $3^k\cdot2^{-53}$ 乘以各项绝对值之和，在八个区间上折成每拍都不超过 $2\times10^{-12}$；余量最小的区间 $[0.5105,0.511]$ 上算得的每拍平均是 $-0.04546$，比 $-\hat\alpha$ 还小 $4.6\times10^{-4}$，远大于这个误差。第 1、2 条的条件同样用向外的舍入、在区间左端 $c_-$ 核对（$g$ 与 $\hat\kappa$ 都随 $c$ 递减，左端最坏），参数取 $\hat\rho=\hat\rho_1=r_*(c_-)+0.002$，$\hat\beta=\hat s^2+0.002$，$\hat s$ 是 $c=c_-$ 时 $\hat\kappa\hat s^2-\hat s+\hat\rho=0$ 较小的根；全部成立，吸收各需 $2$ 到 $5$ 拍。

(ii) 同步。按 $k$ 拍分块，第 $j$ 块的行序列 $w^{(j)}$ 与它之前那一拍的行组成的对是相邻两块的函数，相邻的块组成一条有限、不可约的马尔可夫链。由强大数律（文献结果，用法同「根标架旁的同步」第 4 条），$\ln\hat L$ 沿块的时间平均几乎必然趋于它的平稳均值；平稳时上一拍的行等可能，由对称性这个均值就是上式左边，不超过 $-k\hat\alpha$。两条轨道都被吸收之后，从下一个块的边界起逐块相乘，即得所说的上极限；不满一块的部分只乘上一个有界的常数，两种范数只差因子二。

(iii) 平稳分布。行的链对称、可逆，倒过来读的块序列与原来同律，所以同样的块界给出拉回的复合的相邻两项之差几乎必然按指数衰减，可和，复合几乎必然收敛；同步加上“每个初态都在有限拍内被吸收”给出唯一性。

(iv) 横向指数。照「根标架旁的同步」第 4 条的证明，只改一处：那里用的 $\lVert r(n)-X_n^{(k)}\rVert\le q_1^k\rho_1$（$X_n^{(k)}$ 是从 $0$ 出发、按最近 $k$ 拍的行走出的点）换成常数乘以“$1$ 与最近 $k$ 拍的窗口上的块乘积的界中较小的那个”。它是有限个行的函数，强大数律给出时间平均之差不超过李普希茨常数乘以它的平稳期望；由 (ii)，平稳时窗口上的界依概率趋于零，由有界收敛定理这个期望在 $k\to\infty$ 时趋于零。这里只在正区与 $\hat K_a$ 的交上用到乘子的对数 $\psi_b$：这个交是凸的（正区由三个模为正给出，模的分子是比的一次式），$r(n)$ 与 $X_n^{(k)}$ 都在里面（$0$ 在里面，两者都不变），在它上面 $1+\mu_b\ge1$、$1+\lvert\mu\rvert^2\le4$，与第 4 条相同，所以 $\psi_b$ 李普希茨。（在整个 $\hat K_a$ 上 $m_l\ge\min\{(1-\hat\rho-\hat\beta)/(1+\hat\rho+\hat\beta),\,(1-2\hat\beta)/(1+2\hat\beta)\}$，在所取的参数下不小于 $-0.063$，这里用不到。）$\gamma_c$ 的下界仍由结论 6 后面的远拍份额给出。$c\ge0.513$ 时所取的参数满足 $\hat\rho+\hat\beta<1$ 与 $2\hat\beta<1$，$\hat K_a$ 含在正区里，所以从 $U$ 出发、被吸收之后的轨道也在正区里。级数界：照「根标架旁的同步」第 4 条证明里“级数与下一阶”那一段，只改一处。那里在 $[0,\rho]^3$（$\rho<\tfrac12$）上得到 $\Sigma_\psi$ 的李普希茨常数 $48$，而 $c\le9-6\sqrt2\approx0.515$ 时 $r_*\ge\tfrac12$，这样的 $\rho$ 不存在；这里改在正区与 $[0,\rho]^3$ 的交上取（$\rho>r_*$）。这个交是凸的，有限拍之后的 $r(n)$（「根标架旁的同步」第 2 条 (a)）与那里的 $Y_n$（三个模是 $1,x^{(\mathfrak n_n)},x^{(\mathfrak n_n)}$，都为正）都在里面，在它上面仍有 $0<m_l\le1$，那里的估计照用。那一段用到的「根标架旁的同步」第 7 条只要 $\tfrac12<c<1$ 与 $r_*<\tfrac14(1+c)^2$（本节第 2 条）；$\tfrac1n\sum_b\ln M_b^{+}(n)\to-3\gamma_c$ 由上面得到；截断 $\min\{\mathfrak n_n,\mathfrak N\}$ 用到的 $g'(r_*)=(1-c)/c<1$ 与强大数律对 $\tfrac12<c<1$ 都成立。所以 $\lvert\gamma_c-\hat\gamma_c\rvert\le16\mathcal B_*$ 对 $0.51\le c<0.55$ 成立。

(v) 第二段的吸收集与坐标。这里 $r_*$ 接近一，第 1、2 条的区域不存在，所以换吸收集、坐标与范数；强大数律与倒读的块序列照 (ii)、(iii)。记 $c_-$ 为小区间的左端，$\rho=r_*(c_-)+0.002$（$r_*$ 随 $c$ 递减，所以 $\rho>r_*(c)$ 在整个小区间上成立），$m_{\rm lo}=c_-^2(1-\rho)^2/32$，在模的坐标里令

$$
K'=\bigl\{m:\ m_{l'}+m_{l''}-m_l\le1,\ \ (1+\rho)(m_{l'}+m_{l''})-(1-\rho)m_l\ge1-\rho,\ \ m_l\ge m_{\rm lo}\ \ (l=1,2,3)\bigr\}.
$$

第一组不等式与 $m_l>0$（由第三组给出）合起来就是正区（[J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)「正区的闭包与三足」），第二组就是 $r_l\le\rho$（由那里的恒等式 $1-r_l=2(m_{l'}+m_{l''})/(1+\sum_km_k)$），所以 $K'$ 是含在正区里的紧的凸多面体，含 $r=0$（三个模都是一）。由「根标架旁的同步」第 2 条 (a)，正区与 $\{\max_lr_l\le\rho\}$ 的交在每个 $F_a$ 下不变，从正区出发的轨道在有限拍内进入它，所需拍数对门序列一致，但依赖于出发时的 $\max_lr_l$；由 J.5.8「分界到 $\tfrac12$」第 4 条的证明，从这个交出发一拍之后每个模不小于 $c^2(1-\rho)^2/32\ge m_{\rm lo}$。所以 $K'$ 在每个 $F_a$ 下不变，并在有限拍内吸收从正区出发的每条轨道；从 $U$ 出发的轨道不在第二段的结论之内。坐标改用对数模 $u_l=\ln m_l\le0$。一拍是 $m'=Q(D\,m)$（「六个标架上的本征值」），记 $\mu=Dm$；$D$ 是对角的，所以

$$
\frac{\partial u_l'}{\partial u_l}=w_l-2\nu_l,\qquad \frac{\partial u_l'}{\partial u_k}=(1-w_l)-2\nu_k\quad(k\ne l),\qquad w_l=\frac{\mu_l}{\mu_l+\mu_{l'}\mu_{l''}},\qquad \nu_k=\frac{\mu_k^2}{1+\lvert\mu\rvert^2}.
$$

第 $l$ 行的绝对值之和不超过 $w_l+2(1-w_l)+2\sum_k\nu_k\le2+2\lvert\mu\rvert^2/(1+\lvert\mu\rvert^2)$，正区里 $\lvert\mu\rvert^2\le3$，所以在整个正区上一拍的雅可比矩阵的行和范数不超过 $\tfrac72$。距离取 $u$ 坐标里的 $\lVert\cdot\rVert_\infty$，矩阵取它诱导的行和范数，不再随上一拍的行加权。在 $K'$ 上 $m_{\rm lo}\le m_l\le1$；$r$ 是 $m$ 的分式线性函数，分母 $1+\sum_km_k=4\lambda_0\ge1$，又 $a,b\le0$ 时 $\lvert e^a-e^b\rvert\le\lvert a-b\rvert$；反过来 $m$ 也是 $r$ 的分式线性函数，分母 $1+\sum_kr_k\ge1$，而 $\ln$ 在 $[m_{\rm lo},1]$ 上是 $1/m_{\rm lo}$-李普希茨的；所以在 $K'$ 上 $r$ 坐标与 $u$ 坐标互相李普希茨，同步的速率与导数余圈的指数在两种坐标里相同。

(vi) 第二段的块界与同步。记 $A^{(p)}$ 为 $K'$ 在长度不小于 $45$、最后一个字母为 $p$ 的一切行序列下的像之并，即走过至少 $45$ 拍、上一拍的行为 $p$ 的态。由行的置换对称（$F_{\sigma a}\circ\sigma=\sigma\circ F_a$，$\sigma K'=K'$），$A^{(p)}$ 由 $A^{(1)}$ 交换第 $1$ 与第 $p$ 个坐标得到。(viii) 的计算给出一组盒，它们在 $u$ 坐标里的并盖住 $A^{(1)}$，并对长为 $k$ 的每个行序列 $w$ 给出 $\hat L(w)\ge\sup\{\lVert DF_w(x)\rVert_\infty:\ x\in A^{(1)}\}$，$DF_w$ 是 $F_w$ 在 $u$ 坐标里的雅可比矩阵；上一拍的行为 $p$ 时用置换之后的行序列与同一个界。在每个小区间上算得 $\sum_w\Pr(w\mid1)\ln\hat L(w)\le-k\hat\alpha$。两条轨道都进入 $K'$ 之后，取模的坐标里连接两者的线段 $\gamma_0$：它在 $K'$ 里（凸），在 $u$ 坐标里长度有限（$m\ge m_{\rm lo}$）。让它的每一点沿同一条行序列走；走过至少 $45$ 拍之后，曲线的每一点都在上一拍的行对应的 $A^{(p)}$ 里，所以每过一块，曲线在 $u$ 坐标里的长度至多乘以这一块的 $\hat L$；两条轨道在 $u$ 坐标里的距离不超过曲线的长度，不满一块的拍各乘以至多 $\tfrac72$。这给出两条轨道本身的同步，不只是无穷小的收缩，而且包络不必连通。由 (ii) 的强大数律得第二段的上极限；块的相位只有 $k$ 种，对它们取交之后，例外的零测集仍只依赖于行序列。同样的块界对单点成立，给出 $DF^{(n)}$ 的上极限，有限拍的前缀只乘一个有限的常数。平稳分布照 (iii)，拉回的复合从 $r=0$ 出发，它在 $K'$ 里。

(vii) 第二段的横向指数。照 (iv)，改三处：那里的 $\lVert r(n)-X_n^{(k)}\rVert$ 换成常数乘以“$1$ 与最近 $45+jk$ 拍（$j$ 个整块，前面再加 $45$ 拍）的窗口上块界之积中较小的那个”，$X_n^{(\cdot)}$ 从 $r=0$ 出发，它与窗口起点的 $r$ 都在 $K'$ 里，两者的距离用 (vi) 的路径论证；乘子的对数 $\psi_b$ 在正区上对 $r$ 李普希茨（$1+\mu_b\ge1$，$1+\lvert\mu\rvert^2\le4$），$K'$ 在 $r$ 坐标里也是凸多面体（三组约束对 $r$ 都是一次的）；$\gamma_c$ 的下界仍由结论 6 后面的远拍份额给出。这里只写出这三处改动：(iv) 其余各步与这个下界在第二段上沿用 (iv) 的论证，没有对 $K'$ 逐步另写一遍。(iv) 末尾级数界的那一段在第二段上没有做。

(viii) 第二段的计算。$c$ 的十进制端点、$\rho$ 与 $m_{\rm lo}$ 都取成双精度数，用精确的有理运算核对 $\rho>r_*(c_-)$ 与 $m_{\rm lo}\le c_-^2(1-\rho)^2/32$。包络从对数坐标里原点 $\lfloor2\ln m_{\rm lo}\rfloor/2$、宽 $\tfrac12$ 的格盒出发，丢掉 $K'$ 的某个约束在整个盒上都被违反的盒，再分五层（第一层就用宽 $\tfrac12$ 的盒，以后每层先把盒等分成八个，最后宽 $\tfrac1{32}$），每层三次选择：对每个盒、每个上一拍的行与每个长为 $3$ 的行序列算像的外包盒，换回第 $1$ 行的坐标，只留与这些像相交的盒；所以包络盖住走过至少 $45$ 拍的态。对包络的每个盒与每个长为 $k$ 的行序列，沿序列逐拍算区间雅可比矩阵与像的外包盒（中值形式与逐分量单调的外包之交，再与包络换到当拍行之后的外包长方体求交），按非负矩阵连乘，取行和，再对盒取最大。$c$ 在整个小区间上作为区间参与运算。每一次双精度浮点运算之后，结果按相对 $2^{-50}$ 加绝对 $2^{-1000}$ 向外放宽；加减乘除按 IEEE 754 正确舍入，所以这样得到的都是确实的上下界。指数与对数不用现成的函数：$e^x$ 写成 $2^j\cdot2^{i/32}\cdot e^s$，$\lvert s\rvert\le0.02$（$s<0$ 时用 $e^s=1/e^{-s}$），$e^s$ 用八项泰勒多项式，上界另加显式的余项 $1.03\,s^8/8!$；$x=2^jz$ 时 $\ln x$ 写成 $j\ln2+2\operatorname{artanh}t$，$t=(z-1)/(z+1)$，$\lvert t\rvert<0.18$，用十一项级数，上界另加显式的余项；两者的系数都非负，按方向舍入的霍纳法给出下界与上界。$\ln2$ 与 $2^{i/32}$ 的上下界用精确的有理运算核对（前者用 $\sum_j1/(j2^j)$ 与尾项的界，后者比较 $32$ 次幂与 $2^i$）。最后对 $3^k$ 项的加权求和，每一项是 $2$ 的幂乘以一个对数的上界（精确），每次相加都向上舍入，所以印出的每拍上界本身就是上界，不需要另加误差估计。这些界只依赖于双精度加减乘除的正确舍入与上面写出的推导，不依赖任何现成初等函数的误差界；它们还依赖于程序确实实现了这里所述的算法，这不是形式验证。十个小区间上都满足 $\sum_w\Pr(w\mid1)\ln\hat L(w)\le-k\hat\alpha$（每拍上界见“数值”一节）；余量最小的是 $[0.5002,0.5005]$，每拍上界比 $-\hat\alpha$ 只小 $1.1\times10^{-4}$，但它是有保证的上界。$[0.5002,0.51]$ 的九个小区间上，另外两套各自独立写成的外包程序（舍入的放宽量不同，初等函数用的是系统函数库，依赖它的误差界）给出相同的盒数与相同的每拍上界，到它们所印的全部位数（五位与六位小数）；本段所述的有保证的计算沿用其中一套的外包算法。$[0.5001,0.5002]$ 上另有一套独立写成、同样有保证的程序复算：它每次运算之后把结果向外挪一个末位，指数与对数的外包另行推导（对数只拿系统函数库的值作初值，结论不依赖它的精度），得到相同的盒数 $18074$，每拍上界就近取到九位小数也是 $-0.018336818$；两套程序依据的是同一份算法描述。

第 4 条：令 $s=\sqrt r$，$g(r)=r$ 化为 $(s-1)\bigl((1-c)s^2-2cs+(1-c)\bigr)=0$（「根标架旁的同步」第 1 条的证明），二次式的判别式是 $4(2c-1)$，$c<\tfrac12$ 时没有实根，$c=\tfrac12$ 时是二重根 $s=1$，所以 $[0,1)$ 里没有不动点；又 $g(0)>0$，故 $g(r)>r$。$g'=8c\sqrt g/N^2$，在 $r=1$ 处 $N=2$，$g'(1)=2c$。$c\downarrow\tfrac12$ 时 $s_*=(1-c)/(c+\sqrt{2c-1})\to1$，$x_*=\sqrt{2c-1}/c\to0$。上极限：第 $a$ 行连续当拍 $j$ 拍之后 $r_a\ge g^j(0)$，而 $g^j(0)$ 递增趋于 $g$ 唯一的不动点 $1$；“连续 $j$ 拍是同一行”这样的段，由 $j$ 元组的链的强大数律，几乎必然无穷多次出现。正区不变，标号 $0$ 一直是最大本征值的向量（「根标架旁的同步」第 2 条 (a) 的证明，那里这一步只用到结论 6），所以 $\max_lr_l\le1$，上极限是一。

第 5 条：平面族在根标架上的一拍是 $y'=\chi(d_by)$，$b$ 是不为零的那个模的行，$d_b=1$（第 $b$ 行当拍）或 $c$（「顶点族：只剩一个极化」后面那一段）。“第 $b$ 行是否当拍”是一条两状态链，转移概率与结论 5 第 4 条证明里顶点类型的链相同；$c=2^{-3/2}$ 时 $\ln2c=-\tfrac12\ln2$。由 $\chi(z)\le2z$，$\ln y_n\le\ln y_{n_0}+W_n-W_{n_0}$，$W_n$ 就是那里均值为零的游动，它几乎必然上下振荡（文献结果，见那里），所以 $\liminf_ny_n=0$。$y_n$ 不趋于零：记 $\hat u=\ln\operatorname{artanh}y$。当拍时 $\operatorname{artanh}y'=2\operatorname{artanh}y$ 精确成立（$\tanh2t=\chi(\tanh t)$）；不当拍时，记 $t=\operatorname{artanh}y$，$\operatorname{artanh}y'=2\operatorname{artanh}(c\tanh t)\ge2c\tanh t\ge2ct(1-t^2)$。记 $s=1$ 或 $0$ 表示一拍里第 $b$ 行当拍或不当拍，$s'$ 是下一拍的。所以 $t^2\le\tfrac12$ 时 $\hat u'\ge\hat u+\xi(s')-2e^{2\hat u}$，$\xi(1)=\ln2$，$\xi(0)=\ln2c$。取 $\hat f$ 使 $\hat f(1)-\hat f(0)=\tfrac12\ln2$，则给定 $s$ 时 $\xi(s')+\hat f(s')-\hat f(s)$ 的条件期望为零。矩阵 $\begin{pmatrix}2&1/4\\1&3/8\end{pmatrix}$（元素是 $s$ 到 $s'$ 的转移概率乘以 $e^{2\xi(s')}$，行与列按 $1,0$ 排）的谱半径 $\hat\varrho\approx2.1415>1$，取它的正的佩龙向量 $\hat v$，令 $\hat\Psi=\hat u+\hat f(s)+\hat Ae^{2\hat u}\hat v(s)$。由 $e^{2\hat u'}\ge e^{2\hat u+2\xi(s')}(1-4e^{2\hat u})$，$\hat\Psi$ 的条件增量不小于 $e^{2\hat u}\bigl[\hat A\min\hat v\,(\hat\varrho-1-4\hat\varrho e^{2\hat u})-2\bigr]$；取 $\hat A$ 足够大、$\hat u_0$ 足够负，$\hat u\le\hat u_0$ 时它为正。从任一拍 $n_0$ 起把 $\hat\Psi$ 停在 $\hat u$ 第一次超过 $\hat u_0$ 的时刻：停住的过程是下鞅，并且有上界，因为两种拍都有 $\operatorname{artanh}y'\le2\operatorname{artanh}y$，停时 $\hat u\le\hat u_0+\ln2$。由鞅收敛定理（文献结果：R. Durrett，*Probability: Theory and Examples*，第 5 版（2019），[10.1017/9781108591034](https://doi.org/10.1017/9781108591034)，定理 4.2.11（核对的是作者公开的 2019 年 1 月 11 日版本），$\sup_n\mathbb E X_n^{+}<\infty$ 的下鞅几乎必然收敛到有限的极限；这里 $X_n^{+}$ 有一致的上界），它几乎必然收敛到有限的极限。而在“从 $n_0$ 起 $\hat u$ 一直不超过 $\hat u_0$ 且 $y_n\to0$”上 $\hat\Psi\to-\infty$，所以这个事件的概率为零；对 $n_0$ 取并，$y_n\to0$ 的概率为零。于是对某个有理的 $\varepsilon>0$，$y_n>\varepsilon$ 无穷多次；其后接 $j$ 拍第 $b$ 行，$\operatorname{artanh}y$ 恰乘以 $2^j$，由莱维零一律（用法同结论 5 第 4 条）得 $\limsup_ny_n=1$。由结论 4 第 3 条，本征值若收敛，极限是平谱，与 $\limsup_ny_n=1$ 矛盾。末句的分类见结论 6 与「根标架上对角的一片」第 1 条。

## 数值（`NUM`）

- 根基里的一拍：二十万个随机的单叶混合态（$c$ 在 $[0.55,1)$ 里，三个比在 $[0,\rho]$ 里，$\rho$ 在 $[0,0.45]$ 里，非对角元随机），第 2 条左边与右边之比的最大值是 $0.99999999$，界成立而且是紧的；第 4 条的两端被越过的量不超过 $1.7\times10^{-16}$。第 3 条的恒等式在三千个随机点上的相对误差不超过 $8.9\times10^{-16}$，与完整一拍的有限差分线性化相差不超过 $7\times10^{-14}$。
- 引理：完整的 $4\times4$ 模型，一般的混合态，三个比取到 $\rho$，六个非对角元取 $\pm\mathfrak E_0$，循环的行序列（随机的起始行与方向），走 $6/\mathfrak d_{\nu_\rho}$ 拍：$\mathfrak o(n)/\bigl(\mathfrak K\mathfrak E_0e^{-\mathfrak d_{\nu_\rho}n}\bigr)$ 的最大值在 $c=0.65,\ 0.7,\ 0.8,\ 0.9$ 是 $0.22,\ 0.23,\ 0.24,\ 0.25$，三个比始终不超过 $\rho$。非对角元取 $30\mathfrak E_0$ 与 $300\mathfrak E_0$ 时（在引理的范围之外）这个最大值仍约为 $0.25$。从随机的初态沿循环的行序列走，$c=0.75$（$\rho=0.0302$）的 $300$ 个与 $c=0.9$（$\rho=0.00356$）的 $200$ 个全部到达 $\mathcal J(\rho,\mathfrak E_0)$，拍数的最小值、中位数、九成分位与最大值依次是 $1383,\ 1712,\ 2017,\ 3600$ 与 $10086,\ 12356,\ 14490,\ 18615$。
- 定理：$c=0.7,\ 0.8,\ 0.9$，初始的非对角元取 $10^{-8},\ 10^{-12},\ 10^{-20}$，随机的行序列。在 $p=\tfrac12$ 的九个事件 (Y1)–(Y3) 都成立的路径上，$\mathfrak o_l(n)/\bigl(\mathfrak B\mathfrak Ee^{-\mathcal Y^{(l)}_n}\bigr)$ 最大为 $0.243$；界只在这些事件不成立的路径上被越过，那些路径多数仍然收敛。$c=0.8$、$\rho=0.0271$（$\mathfrak o_\rho\approx0.0433$）时，从 $\mathcal J(\rho,\delta)$ 的随机的态出发（在这个根标架上，最大的对角元取 $1$、另三个在 $[0,\rho]$ 上各自均匀再一起归一，标号 $0$ 在四个向量中均匀地取；非对角元取对称的标准高斯矩阵，再缩放到最大的绝对值是 $\delta$；起始的行均匀；每五拍检查一次），始终不离开 $\mathcal J(\rho,\mathfrak o_\rho)$ 的比例在 $\delta=10^{-3},\ 10^{-4},\ 10^{-5},\ 10^{-6},\ 10^{-8}$ 是 $0.167,\ 0.400,\ 0.620,\ 0.727,\ 0.897$，所有样本最后的非对角元都低于 $10^{-12}$；失败的比例随 $\delta$ 按约 $0.14$ 到 $0.21$ 的幂次下降（最小二乘拟合约为 $3.1$ 乘以 $\delta$ 的 $0.18$ 次方），而定理的界在这里的幂次是 $\mathfrak k_3$，不超过 $0.025$（$\varepsilon_3\downarrow0$ 时的上确界 $0.02464$），常数保守得多。
- 二分：随机的高斯混合初态，随机的行序列，邻域取三个比不超过 $\max\{1.5r_*,\ r_*+0.002\}$、非对角元不超过 $10^{-3}$（$c=0.6$ 时这不是本页任何一个显式的邻域）。$c=0.6$、$0.75$ 各 $200$ 个、四万拍，$c=0.9$ 的 $100$ 个、二十万拍，全部进入这个邻域并最终贴近根标架；进入的拍数的中位数、九成分位与最大值依次是 $1230,\ 2433,\ 5630$；$3530,\ 8661,\ 16170$；$27795,\ 67359,\ 126320$。每个样本最终所在的根标架都是它第一次进入的那个锥的根线所在的根标架；这对第 1 种情形的每条轨道都成立（「二分」第 1 种情形）。几乎所有样本都离开过这个邻域又回来，$c=0.9$ 时最多 $75$ 次。$c=0.99$ 的 $40$ 个在一百五十万拍内只有 $3$ 个进入，这一行只说明窗口不够长。九维的、勒贝格均匀的随机初态，随机的行序列（判据：离某个根标架的列外范数持续小于 $10^{-6}$）：$c=0.36,\ 0.4,\ 0.5,\ 0.6,\ 0.7,\ 0.8,\ 0.9$ 各 $2000,\ 2000,\ 2000,\ 2000,\ 1000,\ 600,\ 400$ 个全部落定，落定拍数的中位数与最大值依次是 $650$ 与 $2920$、$720$ 与 $2880$、$1200$ 与 $5460$、$2265$ 与 $8930$、$4770$ 与 $16800$、$13055$ 与 $61530$、$60710$ 与 $202150$；$c=0.7$ 的 $1000$ 个纯态也全部落定（$5025$ 与 $17600$）。末态都在正区里，$c\ge0.5$ 时都在 $U$ 里，$c=0.36,\ 0.4$ 时只有 $54\%$ 与 $80\%$ 在 $U$ 里。落定之前约一半的拍数离十二个六维镜面族 $\{\upsilon^-=0\}$（四十八个公共面在其中）的相对距离不到 $10^{-3}$；落定时间与初态到各族的距离的秩相关都在 $\pm0.08$ 以内，只与到根标架的距离有 $-0.2$ 到 $-0.3$ 的相关。
- 永不到达集附近：$c=0.75$，循环的行序列，从离顶点族、公共面、棱的距离为 $10^{-1}$ 到 $10^{-10}$ 的态出发，到达上一条的邻域（非对角元不超过 $10^{-3}$）所需的拍数，距离每小一个数量级约多 $390$ 到 $420$ 拍：顶点从 $1400$ 到 $4930$，面从 $2410$ 到 $5940$，棱从 $2390$ 到 $6110$。随机的行序列也能离开（单个样本，$3\times10^3$ 到 $3.4\times10^4$ 拍）。$c=0.7$，族上一点与随机态按 $1-s$、$s$ 混合，随机的行序列，各 $100$ 个样本全部落定；落定拍数的中位数在 $s=10^{-2},\ 10^{-5},\ 10^{-8},\ 10^{-11}$ 时是：公共面上的纯态 $10430,\ 15440,\ 21255,\ 31075$，棱上的纯态 $7065,\ 8615,\ 11575,\ 12780$，顶点 $5800,\ 6215,\ 6680,\ 7720$，平面族在根标架上的部分 $3930,\ 2675,\ 2185,\ 1850$，平谱 $4780,\ 4660,\ 5085,\ 4865$。公共面上 $s$ 每小一个数量级约多 $2300$ 拍，即每拍约 $0.001$ 的逃离率，与 J.5「一般的初态（`NUM`）」里两列打平时偏离 $\upsilon^-$ 的增长率（$c=0.7$ 时 $0.0010$–$0.0011$）一致；把它读成“面是排斥的，只是对数地排斥”是解释。$c=0.55,\ 0.6,\ 0.8$ 时从这些族各混入 $10^{-3}$ 与 $10^{-7}$ 的随机态（每种两个样本），四万拍内除 $c=0.8$、公共面、$10^{-7}$ 的两个样本外全部落定，$10^{-3}$ 时那里要两万二千到两万六千拍。
- 公共面的法向：面上的态，随机的行序列，一拍在三维法向（镜面族的反射取 $-1$ 的本征空间）上的雅可比矩阵，用贝内廷法求最大的李雅普诺夫指数：$c=0.55$ 时约 $0.0033$（十六条链，两次独立的运行合起来在 $0.0029$–$0.0035$ 之间），$c=0.7$ 时约 $0.0011$（$0.0009$–$0.0012$），为正。这里每拍要把态放回镜面族（法向的读数为正，舍入沿法向逐拍放大）并修补锥的约束（面上的轨道常贴近棱、片与角，浮点舍入会把态推到这些块错的一侧）；只用面上坐标的正项式子计算时两者都不需要，结果与这两个读数一致（[J.5.11](appendix-j-s05-s11-klein64-common-face.md#sec-klein64-common-face)「数值」）。这只是浮点证据，不证明公共面排斥；在面的哪些块上法向指数已经证明为正，见 J.5.11。
- 根标架上对角的一片：一直用同一行，从狄利克雷分布的初态出发，$c=0.52$ 到 $0.97$ 下 $3000$ 个全部进入正区，最多 $11$ 拍；$c=0.52,\ 0.55,\ 0.7$ 时用二分法找到的胜负分界与 $\hat\Phi_a$ 的级数一致到 $10^{-15}$。随机的行序列：$c=0.36$ 到 $0.6$ 各 $2000$ 个全部进入正区，最多 $40$ 拍；从平面族的线段偏 $10^{-10}$ 出发，各 $300$ 个最多用 $25$ 拍（$c=0.52$）、$12$ 拍（$0.55$）、$11$ 拍（$0.7$），不随偏离变慢。九维里一直用同一行时，$400$ 个随机态全部趋于顶点族的纯态。
- 根标架上对角的一片里乘积为负的态进入正区的拍数（在对数坐标里迭代，离开乘积为负一侧的判据是某个 $\hat\theta_l\ge1$；双精度的本征值表示会把 $\hat y_a$ 舍入成一、把态舍入到轴上或平谱上，误判进入与否，所以不用）。本征值取狄利克雷 $(1,1,1,1)$ 分布、只留乘积为负的初态各两万个，三组随机种子：$c=0.95,\ 0.8,\ 0.6,\ 0.5,\ 0.4,\ 0.36,\ 2^{-3/2}$ 时全部进入，$99.9\%$ 分位数是 $6$–$7,\ 7$–$8,\ 10,\ 12$–$13,\ 17,\ 24,\ 22$–$24$ 拍，最大值随种子变化，在 $9$–$12,\ 9$–$11,\ 12$–$17,\ 20$–$23,\ 26$–$44,\ 44$–$55,\ 38$–$46$ 拍之间。另一组独立的程序，上限三十万拍，$c=2^{-3/2},\ 0.4,\ 0.5,\ 0.6,\ 0.8$：同类初态两万个，最大 $41,\ 24,\ 18,\ 17,\ 12$ 拍；贴近坐标面、贴近足（含端点与 $\hat w=0$）、贴近平谱（$\sum_l\hat y_l$ 在 $10^{-30}$ 到 $10^{-2}$）、两个最小分量相等的各五千个全部进入，最大依次是 $5,\ 18,\ 2,\ 9,\ 9$；$202,\ 57,\ 21,\ 24,\ 14$；$10455,\ 753,\ 292,\ 195,\ 129$；$58,\ 42,\ 17,\ 19,\ 17$ 拍；$c=0.6,\ 0.8$ 时贴近 $\hat y^{(a)}$ 的各五千个最大 $13,\ 11$ 拍。$1500$ 位精度的本征值表示，$c=2^{-3/2},\ 0.4,\ 0.5,\ 0.8$ 各 $150$ 个贴近足与足端点的态（一半 $\hat w=0$）全部进入，最大 $33,\ 28,\ 14,\ 4$ 拍。从 $\hat y=s(1,1,1)$ 出发各两千条行序列（一组随机种子），上限十万拍：$c=2^{-3/2}$ 时 $s=10^{-6}$ 全部在 $688$ 拍内、$s=10^{-20}$ 全部在 $5564$ 拍内进入；$c=0.37$、$s=10^{-20}$ 全部在 $1133$ 拍内进入。这些样本上尾看起来接近指数，只是这些初态的统计。用 $120$ 位精度沿直线求 $\ln\hat R=\hat\Phi_1$ 的根，这个曲面在 $c=2^{-3/2},\ 0.4,\ 0.5,\ 0.6,\ 0.8$ 下都存在；只走第 1 行 $150$ 拍，$c<\tfrac12$ 趋于平谱，$c=\tfrac12$ 缓慢趋于平谱，$c=0.6$ 趋于 $x_*\hat{\mathbf e}_2$ 或 $x_*\hat{\mathbf e}_3$，$c=0.6,\ 0.8$ 时 $\hat y_2=\hat y_3$ 上的根趋于 $\hat y^{(1)}$；$c=0.8$ 时其余的根也趋于 $x_*\hat{\mathbf e}_2$ 或 $x_*\hat{\mathbf e}_3$，但算出的轨道在第 $127$ 到 $130$ 拍离开，这是求根精度所限：沿曲面 $\hat y_1$ 每拍缩小到约 $\tfrac14$，而由「根标架上对角的一片」(c) 的恒等式，求根的误差每拍加倍，二分 $380$ 步的根只能跟到约 $380/3$ 拍；同一条直线上的根改用 $300$ 位精度、二分 $980$ 步，到第 $329$ 拍才离开，第 $320$ 拍时 $\hat y_1$、$\hat y_3$ 约为 $10^{-191}$。从这些点出发换成随机的行，各 $200$ 条全部进入，最多 $13$ 拍。
- 分界以下永不进入的比例（两万拍内没有进入；各组幸存者最后的 $\ln\max_l\hat\omega_l$ 的最大值在 $-10353$ 与 $-31$ 之间）。初态 $\hat y=s\,e^{U}$，$U$ 的三个分量独立、在 $[-\tfrac12,\tfrac12]$ 上均匀，各三千个，$s=10^{-2},\ 10^{-6},\ 10^{-20},\ 10^{-60}$：$c=0.15$ 时 $41\%,\ 96\%,\ 100\%,\ 100\%$；$c=0.25$ 时 $11\%,\ 77\%,\ 99.9\%,\ 100\%$；$c=0.30$ 时 $0.7\%,\ 41\%,\ 98\%,\ 100\%$；$c=0.34$ 时 $0\%,\ 0.03\%,\ 33\%,\ 96\%$。狄利克雷初态各两万个，以“进入之前 $\max_l\hat\omega_l$ 已降到 $10^{-9}$ 以下”记为不进入，三组随机种子：$c=0.15,\ 0.25,\ 0.30,\ 0.33$ 时约 $5\%$（$4.7\%$–$5.0\%$）、约 $0.5\%$（$0.47\%$–$0.53\%$）、$0$–$0.01\%$、$0$。越靠近分界，需要的 $\hat\delta$ 越小。随机抽到的 $18764$ 个满足 $c^2\max_l\hat\omega_l>1$ 的态，每一行当拍都一拍进入正区。
- 保留率低于 0.55 时的根标架：第 3 条第一段的计算在单核上每个区间十几秒（$k=10$ 的区间约三分钟）。这个计算在八个区间上给出的每拍上界是 $-0.13695,\ -0.04546,\ -0.10243,\ -0.19015,\ -0.25125,\ -0.33738,\ -0.47835,\ -0.64156$，第 3 条所列的 $\hat\alpha$ 是它们各向零截到三位小数。另一套独立的实现每次运算都向外舍入，对数与最后的求和用多精度，雅可比矩阵的对角元用更紧的 $8c\sqrt g/N^2$；它覆盖全部八个区间，每拍上界依次是 $-0.15020,\ -0.05916,\ -0.11466,\ -0.19988,\ -0.26017,\ -0.34641,\ -0.48753,\ -0.65230$，都比上面的更负，第 1、2 条的条件与吸收拍数也相同；余量最小的区间 $[0.5105,0.511]$ 另用多精度的区间算术对全部 $6561$ 个词完整重算，得 $-0.05893$。在随机的点、随机的 $c$ 与随机的词上，真实的雅可比矩阵与像点从未越出所算的界（两组共两万一千次，真实范数与界之比最大 $0.992$），轨道被吸收之后从未离开 $\hat K_{a_n}$。第 3 条第二段：十个小区间上有保证的每拍上界依次是 $-0.018336818\ (k=12)$；$-0.008111529,\ -0.043654770,\ -0.046202128,\ -0.087627438\ (k=10)$；$-0.034819700,\ -0.038330285,\ -0.079187787,\ -0.083332967,\ -0.087210634\ (k=8)$（九位小数，就近取整），所列的 $\hat\alpha$ 是它们各向零截到三位小数；包络的盒数依次是 $18074,\ 11775,\ 7293,\ 7049,\ 4200,\ 4817,\ 4691,\ 2652,\ 2513,\ 2453$，块中途像为空的分支一个也没有。单核用时：块长 $8$ 的小区间约一分钟，块长 $10$ 的约七到十九分钟，$[0.5001,0.5002]$ 约三点七小时。每拍上界随块长近乎线性地下降，块长每加一约降 $0.02$：$[0.5001,0.5002]$ 上块长 $8,9,10$ 时是 $+0.0563,\ +0.0395,\ +0.0202$，$[0.5002,0.5005]$ 上是 $+0.0371,\ +0.0138,\ -0.0081$。按这个趋势，$[0.50005,0.5001]$ 约要块长 $14$ 以上，块长每加一用时约乘以三，估计单核三十小时以上，没有算。外包的自检：$e^x$ 的外包在 $1424188$ 个点、$\ln x$ 的在 $1101217$ 个点（含各个化简分界两侧的点）上与五十位精度的值比较，没有一次越界；在随机的 $c$ 区间、随机的小盒、盒里随机的点与长 $1$ 到 $5$ 的随机行序列上，一拍的像、多拍的像与块范数从未越出所算的界（两千二百四十万次比较，参照用长双精度，真实范数与界之比最大 $0.9998$）；$[0.5002,0.5005]$ 上从 $K'$ 出发的 $400$ 条随机轨道各走两万拍，第 $45$ 拍以后的七百九十八万个态全部落在包络里。根标架上的长时间运行（六十四条链各六万拍）：$\gamma_c$ 在 $c=2^{-3/2},\ 0.36,\ 0.40,\ 0.45,\ 0.50,\ 0.55$ 是 $0.1007,\ 0.0983,\ 0.0824,\ 0.0635,\ 0.0475,\ 0.0348$，纵向最大的指数与 J.5「一般的初态（`NUM`）」所列的吻合；单独一行的横向指数与三行平均之差不超过 $0.0013$，在一到两个标准误之内。同一条行序列下的 $406$ 个初态（含 $(1-10^{-9},0,0)$ 这样贴近打平面的态），$c$ 从 $2^{-3/2}$ 到 $0.6$，都在 $300$ 拍内重合到机器精度。周期的行序列的周期轨道唯一且吸引，但它一拍的谱半径在分界附近趋于一（$c=0.354$ 时周期 $(1,1,2)$ 是 $0.9983$），所以对每一条门序列一致的压缩在分界处退化。打平面旁的尾：$\varepsilon$ 从 $0.3$ 到 $0.003$ 时 $\Pr\{1-\max_lr_l<\varepsilon\}$ 的局部斜率，$c=2^{-3/2},\ 0.38,\ 0.42$ 时是 $1.66$–$1.82$、$1.79$–$2.48$、$3.87$–$4.29$；下一节的近似式给 $1.732,\ 2.317,\ 3.873$，二维横向余循环按词枚举到十拍给约 $1.70,\ 2.30$ 与几乎相同的第三个值（精确到约 $\pm0.02$），这些斜率区分不了两者。分界 $c=2^{-3/2}$：$16845$ 个随机的、三个模之积为负的态全部在 $47$ 拍内进入正区，从离平谱 $10^{-4}$ 处出发的 $2000$ 个在两万拍内全部进入（中位数 $38$ 拍）；平面族每次运行四百万拍，$y$ 反复回到接近一（越过 $\tfrac12$ 几十到上百次），其间 $\ln y$ 下探到约 $-1000$。

## 尚未证明的部分

- 永不到达集 $\mathfrak X_c$ 的刻画：除四十八个公共面与「永不到达集里的线性族」的 $83$ 个族之外它还有没有别的态，没有证明。这些已知的部分都不在 $\hat{\mathcal G}$ 里；由「所在的锥不再变化」第 4 条，若 $\hat{\mathcal G}$ 里的态都不在 $\mathfrak X_c$ 里，则 $\mathfrak X_c$ 零测。在根标架上对角的一片里它恰是平谱与三条足（$0.55\le c<1$，「根标架上对角的一片」第 2 条）。九维里它是否零测不知道：一直用同一行会把一般的态送到顶点族，而顶点族在 $\mathfrak X_c$ 里，所以那一片里的常行论证（一直用同一行时不进入正区的态零测，「根标架上对角的一片」(g)）搬不过来。[J.5.3](appendix-j-s05-s03-klein64-closed-families.md#sec-klein64-closed-families) 的数值里，「根的锥」第 6 条的六维族中有一部分样本在所走的拍数内一直没有贴近根标架；它们是否是第 2 种情形，不知道。证明大概要在每个不变族旁做局部的线性化（「顶点族的横向」「从顶点到根的通道」已有一部分），再加上族外的紧性论证。
- 勒贝格几乎所有的单叶初态是否几乎必然是第 1 种情形。由「永不到达集与取法无关」第 2 条，这等价于对几乎所有的初态链不趋于 $\mathfrak X_c$；即使 $\mathfrak X_c$ 零测也不够：它含六维的公共面，面内的动力学不收敛，要证的是沿面内的轨道有一致的正的横向排斥。[J.5.11](appendix-j-s05-s11-klein64-common-face.md#sec-klein64-common-face) 证明了其中一部分（$2^{-3/2}<c<1$）：平谱与中心块上法向指数不小于 $\Lambda$（中心块上对每一条行序列），角上从正锥出发的法向扰动几乎必然增长，片上不支在角与平谱上的遍历平稳概率的最大法向指数为正；轨道层面，从 $\mathcal A_r$（更一般地，J.5「根的锥」的 $\mathcal A_r^{(k')}$）里法向分量为正的态出发，对每一条行序列不趋于中心块，并几乎必然不趋于片（因而不趋于角、负顶点线与平谱），但不排除反复回到这些块旁；棱与面的内部只有数值，排斥存在但很弱（上一节与 J.5.11「数值」）；即使那里补成定理，到几乎所有初态还缺一步，这一步可以精确地归结成两件轨道层面的事（J.5.11「尚未证明的部分」(c)）。$\eta$ 很小时这正是 [J.5.2](appendix-j-s05-s02-klein64-slow-diffusion.md#sec-klein64-mixed-initial-states) 做的事；$\eta$ 不小时那里的展开不适用。
- 态是否几乎必然进入某个锥，$\eta$ 不小时没有证明。由「二分」第 1 种情形，第 1 种情形发生时态从某拍起在最终那条根线的锥的内部，所以若几乎必然是第 1 种情形，则几乎必然进入某个锥；进入的第一个锥就是最终的根线。
- $0.55\le c\le c_3$ 时的显式常数：本页的方法要 $\nu_\rho>\sqrt c$，即 $\rho<\tfrac12(1-\sqrt c)$，它与 $\rho>r_*$ 在 $c\le c_3$ 时不相容。那里只有不显式的 $\mathfrak E_*$；要覆盖这一段，大概要把每拍的界换成多拍窗口上的平均乘子。$2^{-3/2}<c<0.55$ 时二分没有证明：它依赖的第 6 条在那里没有证明，「保留率低于 0.55 时的根标架」的同步只到 $0.5001$，而且只是几乎必然的；那里已有的是根标架上对角的一片里的结论（「根标架上对角的一片」）。
- 保留率低于 0.55 时的根标架。$2^{-3/2}<c<0.5001$ 时的同步与三行横向指数相等且为负没有证明，数值支持它们（上一节，及 [J.5.8](appendix-j-s05-s08-klein64-root-low-retention.md#sec-klein64-root-low-retention)「数值」）。$c\le\tfrac12$ 时没有一个吸收的、离开打平面（最大的两个本征值相等）的紧集：轨道无穷多次贴近打平面（第 4 条）。解释：在对数模坐标里，贴近三条足与贴近平谱处，任一行序列的导数在任一固定范数下都不小于一减一个趋于零的量，那里是中性而不是扩张；$2^{-3/2}\le c\le\tfrac12$ 时轨道几乎必然无穷多次任意贴近某个压扁的态与平谱（J.5.8「分界到 $\tfrac12$」第 2 条），所以第 3 条那种在固定范数下对每个行序列取上确界再平均的块界在那里给不出负数，与块长、包络多精细都无关。这个观察只是解释，没有写成证明；它涉及的只是固定范数下的这种方法；随状态变化的权重不在此列，例如以离三条足与平谱的远近为权的漂移不等式，它在三条足与平谱两处的核对没有完成。$\tfrac12<c<0.5001$ 时 $K'$ 仍是紧的，第 3 条第二段的方法原则上可用，但 $c\downarrow\tfrac12$ 时 $m_{\rm lo}\to0$，同一行连续当拍时的极限点（三个模是 $1,x_*,x_*$）趋于压扁的态，所需块长与盒数都增加（上一节），这条路只能逼近 $\tfrac12$，不能越过。$0.5001\le c<0.55$ 时没有证明的是：对每一条门序列都同步（第一段块界里最坏的词单拍为正，最大约 $+0.30$，这只说明界粗糙）与「根标架旁的同步」第 6 条；第二段上从 $U$ 出发的轨道与第 4 条的级数界也没有证明；那个级数界在第一段上成立（第 3 条），但 $16\mathcal B_*$ 大于 $1.9$，没有数值意义。根标架上对角、乘积为负的态在 $2^{-3/2}\le c\le\tfrac12$ 时也几乎必然进入正区（「根标架上对角的一片」第 1 条）。
- 一条猜测，有数值支持。$2^{-3/2}<c<\tfrac12$ 时，平稳分布满足 $\Pr\{1-\max_lr_l<\varepsilon\}=\varepsilon^{\theta_c+o(1)}$，$\theta_c>0$ 是打平面上二维横向余循环的矩李雅普诺夫方程的正根；把不当拍的因子都取作 $2$，得到近似式 $(2c)^{-\theta}=(4-3\cdot2^{-\theta})/(2-2^{-\theta})$ 的正根，它不是 $\theta_c$ 本身，数值上略大（上一节）。
- 根标架上对角的一片：进入正区所需拍数的尾（指数或多项式的界）没有证明，第 1 条只给出几乎必然有限；卡在回到 $\lvert m\rvert>r_c$ 的时间，结论 4 第 2 条只说无穷多次，没有给出速率。第 2 条的 $\hat M$、$\hat\varpi$ 与第 3 条的 $\hat\delta$ 没有显式值；第 3 条 (iii) 的集合没有显式的边界，它是否稠密、永不进入的概率作为初态的函数都没有求出。
- 常数极其保守：$\mathfrak E(p)$ 与 $\mathfrak G_c$ 只用来说明正的概率有显式的下界，不描述真实的量（见上一节）。
