# I.24 谱关于均值对称时最少要几对比较 {#sec-appendix-i-24}

本页证明第 38 章[§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md#rem-ch38-least-comparisons-for-a-gate)关于最少比较对数的断言中，该注记第 4 款没有涵盖的情形：谱关于均值对称，且均值为 $0$，或 $0$ 不严格介于最小与最大特征值之间。I.24.1 列出结论，I.24.2 证明上界 $D+1$，I.24.3 至 I.24.5 判定奇偶性何时排除 $D$，I.24.6 与 I.24.8 处理小尺寸情形，I.24.7 处理均值为 $0$ 的情形，并证明那时在 $\mathbb R$ 上 $D$ 对总不够。

## I.24.1 结论 {#sec-appendix-i-24-1}

设 $\mathbb K=\mathbb R$ 且 $n\ge3$，或 $\mathbb K=\mathbb C$ 且 $n\ge2$。设 $H$ 是 $\mathbb K^n$ 上的自伴算子，不是恒等的倍数，特征值的均值为 $\bar\lambda$；$\mathcal M$ 是 $H$ 的全部正交或酉共轭构成的紧致流形，维数为 $D$。读数 $r_H(x)=x^\ast Hx/x^\ast x$、比较与失配同正文注记。本页始终假定计重数的谱关于 $\bar\lambda$ 对称，且 $\bar\lambda=0$ 或 $0$ 不严格介于最小与最大特征值之间。此时 $H'\mapsto2\bar\lambda-H'$ 把 $\mathcal M$ 映到自身，且不改变任何失配。说 $k$ 对比较有**线性反演**，是指 $H$ 满足这 $k$ 对比较，并且有常数 $C$，使每个 $H'\in\mathcal M$ 到 $H$ 与 $2\bar\lambda-H$ 中较近者的距离不超过最大失配的 $C$ 倍。记 $N(H)$ 为这样的最小 $k$。

1. $N(H)$ 是 $D$ 或 $D+1$（`手工推导`）。
2. 若 $N(H)=D$，则存在 $d>0$，使特征值为各出现一次的 $\bar\lambda-d$ 与 $\bar\lambda+d$，以及重数为 $n-2$ 的 $\bar\lambda$，并且 $n-1$ 是 $2$ 的幂。其余的谱都有 $N(H)=D+1$（`手工推导`）。在这个例外族中，$\mathbb R$ 上 $D=2n-3$，$\mathbb C$ 上 $D=4n-6$。
3. 在此族中若 $\lvert\bar\lambda\rvert\ge d$，则 $\mathbb C$ 上 $n=2$、$\mathbb R$ 与 $\mathbb C$ 上 $n=3$ 时 $N(H)=D$（`手工推导`），$\mathbb R$ 上 $n=5$ 时也有 $N(H)=D$（计算机辅助的证明）。
4. 在此族中若 $\bar\lambda=0$，则 $\mathbb C$ 上 $n=2$ 时 $N(H)=D=2$（`手工推导`），$\mathbb C$ 上 $n=3$ 时 $N(H)=D=6$（计算机辅助的证明）。$\mathbb R$ 上若 $\bar\lambda=0$，则对每个 $n\ge3$ 都有 $N(H)=D+1$；$\mathbb R^3$ 上特征值为 $-d,0,d$ 时这个数是 $4$，$\mathbb R^5$ 上特征值为 $-d,0,0,0,d$ 时是 $8$（`手工推导`）。

尚未判定（`OPEN`）的有：$\mathbb C$ 上 $n=5$（$14$ 或 $15$），以及 $n=9,17,33,\dots$ 时 $\mathbb C$ 上的此族与 $\mathbb R$ 上 $\lvert\bar\lambda\rvert\ge d$ 的此族。奇偶论证在那里什么也排除不了。常数 $C$ 没有算出。

相位恢复中出现同样的奇偶性。$n=2^k+1$ 时，秩不超过 $2$ 的复矩阵构成奇数次的代数簇，所以少于 $4n-4$ 个强度总不足以在相差一个相位的意义下确定 $\mathbb C^n$ 中的向量（`文献结果`：A. Conca、D. Edidin、M. Hering 与 C. Vinzant，"An algebraic characterization of injectivity in phase retrieval"，*Appl. Comput. Harmon. Anal.* 38, 346-356, 2015, [doi:10.1016/j.acha.2014.06.005](https://doi.org/10.1016/j.acha.2014.06.005)，Proposition 5.4 与 Lemma 5.5）。固定谱的态所需测量数的拓扑下界见 M. Kech、P. Vrana 与 M. M. Wolf，"The role of topology in quantum tomography"，*J. Phys. A* 48, 265303, 2015, [doi:10.1088/1751-8113/48/26/265303](https://doi.org/10.1088/1751-8113/48/26/265303)。

**记号。** 写 $H'=\bar\lambda+K$，$H=\bar\lambda+K_0$。所有 $K$ 的迹为 $0$，它们构成 $K_0$ 的轨道 $O$。$K\in O$ 时 $-K\in O$，所以可以谈论 $O$ 上的奇函数与成对的 $\pm K$。$O$ 在 $K$ 处的切向量是交换子 $[A,K]$，其中 $A$ 反自伴。它们的迹为 $0$，且 $\operatorname{tr}([A,K]K)=0$。

## I.24.2 至少 $D$ 对，至多 $D+1$ 对 {#sec-appendix-i-24-2}

**从比较到奇函数。** 设 $k$ 对比较 $(x_i,y_i)$ 有线性反演。若 $\bar\lambda\ne0$，$\mathcal M$ 上的全部读数都不小于零或都不大于零，所以失配就是 $\lvert L_i(K)\rvert$，其中 $L_i(K)=r_K(x_i)-r_K(y_i)$。若 $\bar\lambda=0$，取符号 $e_i$ 使 $r_{K_0}(x_i)=e_ir_{K_0}(y_i)$，令 $L_i(K)=r_K(x_i)-e_ir_K(y_i)$，失配不超过 $\lvert L_i(K)\rvert$。两种情形下 $L_i$ 都是 $O$ 上在 $K_0$ 处为零的奇函数，且有常数 $c>0$ 使 $\max_i\lvert L_i(K)\rvert\ge c\operatorname{dist}(K,\pm K_0)$。所以公共零点只有 $\pm K_0$；沿一条过 $K_0$、速度为 $\tau\ne0$ 的曲线看，可知没有 $\tau\ne0$ 被所有微分同时零化。因此 $k\ge D$。$k=D$ 时，就得到 $D$ 个奇函数，它们恰有一对公共零点，且微分在那里可逆。

**引理 1。** 设 $K$ 自伴，且对每个 $x\in\mathbb K^n$，$x,K_0x,Kx$ 在 $\mathbb R$ 上线性相关。则 $K=\alpha K_0+\beta$，$\alpha,\beta$ 为实数。

*证明。* 设 $K_0e=\lambda e$，$\lvert e\rvert=1$，$w$ 为任意向量，取 $x=e+\varepsilon w$。从 $K_0x$ 中减去 $\lambda x$，除以 $\varepsilon$，令 $\varepsilon\to0$，得 $e$、$(K_0-\lambda)w$、$Ke$ 在 $\mathbb R$ 上相关。设 $b$ 是 $Ke$ 中与 $e$ 正交的部分。因 $(K_0-\lambda)w$ 与 $e$ 正交，$b$ 是 $K_0-\lambda$ 的像中每个非零向量的实数倍。这个像的实维数至少为 $2$；否则 $\mathbb K=\mathbb R$ 且 $\lambda$ 的重数为 $n-1\ge2$，对称的谱不允许这样。所以 $b=0$。于是 $K_0$ 的每个特征向量都是 $K$ 的特征向量，$K$ 在 $K_0$ 的每个特征空间上是实标量 $\mu_\lambda$。对三个不同的特征值，取 $x$ 为三个特征向量之和，相关性说明三点 $(\lambda,\mu_\lambda)$ 共线。所以全部这些点在一条直线上。$\square$

**引理 2。** 设 $S$ 是 $\mathbb K^n$ 的单位球面，维数为 $s$；$P\subset S\times S$ 是满足 $r_{K_0}(x)=r_{K_0}(y)$ 且 $x$、$y$ 都不是 $K_0$ 的特征向量的 $(x,y)$ 全体。它是 $2s-1$ 维流形。设 $K\ne0$ 自伴且迹为 $0$，$\sigma=\pm1$，并设 $r_K(x)=\sigma r_K(y)$ 在 $P$ 的某个非空开子集上成立。则 $\sigma=1$，且 $K$ 是 $K_0$ 的倍数。

*证明。* $r_{K_0}$ 在 $S$ 上的临界点就是 $K_0$ 的特征向量，所以 $P$ 是所述维数的流形，且在 $P$ 中一对向量的两个分量附近，$r_{K_0}$ 都是淹没。固定 $y$ 可见，在某个 $x_0$ 附近，$r_K$ 在 $r_{K_0}$ 的等值集上为常数。所以在 $x_0$ 附近的每个 $x$ 处，$r_K$ 在 $S$ 上的梯度是 $r_{K_0}$ 的梯度的实数倍，$x,K_0x,Kx$ 在 $\mathbb R$ 上相关。这是关于 $x$ 的一组多项式方程，在开集上成立，因而对一切 $x$ 成立。由引理 1 与迹为零，$K=\alpha K_0$，$\alpha\ne0$。若 $\sigma=-1$，则 $r_{K_0}(x)=-r_{K_0}(y)=-r_{K_0}(x)$ 在 $x_0$ 附近为零，而 $x_0$ 不是临界点，矛盾。$\square$

**$D+1$ 对足够。** 取 $(x_i,y_i)\in P$，$i=1,\dots,D+1$。下面的集合都是半代数集（其维数见 J. Bochnak、M. Coste 与 M.-F. Roy, *Real Algebraic Geometry*, Springer, 1998, [doi:10.1007/978-3-662-03718-8](https://doi.org/10.1007/978-3-662-03718-8), §2.8）。由引理 2，对 $O$ 中异于 $\pm K_0$ 的每个 $K$ 与每个符号 $\sigma$，$P$ 中满足 $r_K(x)=\sigma r_K(y)$ 的对构成维数不超过 $2s-2$ 的集合。所以，使某个 $K\in O\setminus\{\pm K_0\}$ 对一切 $i$ 满足 $r_K(x_i)=\pm r_K(y_i)$ 的取法，其维数不超过 $D+(D+1)(2s-2)$，小于 $(D+1)(2s-1)$。$K_0$ 处的非零切向量 $\tau$ 不是 $K_0$ 的倍数，因为 $\operatorname{tr}(\tau K_0)=0$。所以，使某个单位切向量 $\tau$ 对一切 $i$ 满足 $r_\tau(x_i)=r_\tau(y_i)$ 的取法也构成维数更低的集合。避开这两个集合以及 $r_{K_0}(x_i)=0$ 的对。于是 $H$ 满足全部比较，且全部失配只在 $\pm K_0$ 处同为零。在 $\pm K_0$ 附近，失配为 $\lvert r_K(x_i)-r_K(y_i)\rvert$（$\bar\lambda=0$ 时也是如此），这些函数的微分是单射。所以在 $\pm K_0$ 附近，最大失配不小于到 $\pm K_0$ 的距离的正常数倍；由紧性，换一个常数后这在整个 $O$ 上成立。结论 1 得证。

最后一步下面还要用：**若 $\bar\lambda\ne0$，且 $D$ 个满足 $L_i(K_0)=0$ 的函数 $L_i$ 在 $O$ 上的公共零点只有 $\pm K_0$，在 $K_0$ 处的微分是单射，则这 $D$ 对比较有线性反演。** 若 $\bar\lambda=0$，只要对每个 $e\in\{1,-1\}^D$，函数组 $r_K(x_i)-e_ir_K(y_i)$ 都有这两条性质，结论同样成立。因为失配等于 $\lvert r_K(x_i)-e_ir_K(y_i)\rvert$，其中 $e$ 依赖于 $K$，而有限多个常数有正的最小值。

## I.24.3 奇偶性 {#sec-appendix-i-24-3}

设 $Q$ 是 $O$ 按 $K\sim-K$ 所得的商。它是 $D$ 维闭流形。$O$ 上的奇函数就是 $Q$ 上某个实线丛 $\Lambda$ 的截面。设 $\omega\in H^1(Q;\mathbb F_2)$ 是它的第一 Stiefel–Whitney 类。$D$ 个奇函数的公共零点处若微分可逆，就称这个零点横截。

**事实。** 若 $D$ 个奇函数的公共零点都横截，则公共零点 $\pm K$ 的对数与 $\omega^D[Q]$ 同奇偶。特别地，这个奇偶性对所有这样的 $D$ 元组都相同。

这是经典结论：横截截面的零点代表最高 Stiefel–Whitney 类，这里是 $\Lambda^{\oplus D}$ 的（`文献结果`：J. W. Milnor 与 J. D. Stasheff, *Characteristic Classes*, Princeton University Press, 1974, [doi:10.1515/9781400881826](https://doi.org/10.1515/9781400881826)）。与取法无关这一点可以直接看出：两个这样的 $D$ 元组由奇函数的一般同伦相连，同伦的零点构成 $Q\times[0,1]$ 中的紧致曲线，而紧致曲线的端点个数为偶数。

由 I.24.2，有线性反演的 $D$ 对比较给出 $D$ 个恰有一对横截零点的奇函数。所以

$$
N(H)=D\ \Longrightarrow\ \omega^D[Q]=1. \tag{1}
$$

*例。* 取 $\mathbb R^4$ 上的 $H=\operatorname{diag}(-3,-1,1,3)$，$D=6$。六个元素 $K_{ij}$（$i<j$）是奇函数。它们恰在 $O$ 中的 $24$ 个对角矩阵处同为零，共 $12$ 对。在 $\operatorname{diag}(l_1,\dots,l_4)$ 处，切向量的元素是 $A_{ij}(l_j-l_i)$，所以这些零点横截。$12$ 是偶数，故 $N(H)=7$。

## I.24.4 族外的谱 {#sec-appendix-i-24-4}

设谱不是 $\bar\lambda-d$、$\bar\lambda$（$n-2$ 重）、$\bar\lambda+d$ 的形式。下面证明 $\omega^D[Q]=0$。由 (1) 与结论 1，这就给出 $N(H)=D+1$。

群 $E=\{1,-1\}^n$ 以对角矩阵 $g$ 按 $K\mapsto gKg$ 作用在 $O$ 上。这个作用与 $K\mapsto-K$ 交换，所以 $E$ 也作用在 $Q$ 与 $\Lambda$ 上。

*不动点。* 设 $\pm K$ 不动，即 $gKg=\chi(g)K$，$\chi$ 是 $E$ 的特征标。若 $\chi=1$，$K$ 是对角矩阵。若 $\chi\ne1$，对角元全为零，且 $K_{ij}\ne0$ 迫使 $g_ig_j=\chi(g)$ 对一切 $g$ 成立。不同的 $\{i,j\}$ 给出不同的特征标，所以 $K$ 在对角线上方只有一个非零元，记为 $c$。它的特征值是 $\lvert c\rvert$、$-\lvert c\rvert$ 与 $0$（$n-2$ 重），这已被排除。所以 $Q$ 中的不动点是有限多对 $\pm K$，其中 $K$ 为对角矩阵，且 $E$ 在 $\Lambda$ 位于它们上方的纤维上作用平凡。

*一个关系式。* 设 $H_E^\ast$ 是系数为 $\mathbb F_2$ 的等变上同调。它是 $H^\ast(BE)=\mathbb F_2[t_1,\dots,t_n]$ 上的模，其中 $t_i$ 的非零线性型对应 $E$ 的非平凡特征标。设 $\omega_E\in H_E^1(Q)$ 是 $\Lambda$ 连同 $E$ 作用的类。各不动点周围互不相交的不变小球合成开集 $V$；$E$ 在球心上方的纤维上作用平凡，所以 $\omega_E$ 在 $V$ 上为零。$Q$ 的其余每一点的稳定子群 $\Gamma\ne E$，该点有一个由互不相交的小球合成的不变开邻域，可等变地映到 $E/\Gamma$。存在非零线性型在 $\Gamma$ 上为零，即在 $H_E^\ast(E/\Gamma)=H^\ast(B\Gamma)$ 中为零，所以它在这个邻域上为 $0$。由紧性，$V$ 与有限多个这样的邻域 $U_1,\dots,U_q$ 覆盖 $Q$，相应的线性型记为 $\ell_1,\dots,\ell_q$。分别在开覆盖各成员上为零的类，其乘积为 $0$。所以在 $H_E^\ast(Q)$ 中 $\ell_1\cdots\ell_q\,\omega_E=0$，从而 $\ell_1\cdots\ell_q\,\omega_E^D=0$。

*积分。* 沿 Borel 构造 $Q_E\to BE$ 的纤维 $Q$ 积分，得到映射 $H_E^D(Q)\to H^0(BE)=\mathbb F_2$，它对 $H^\ast(BE)$ 线性，并把 $\omega_E^D$ 送到 $\omega^D[Q]$（等变上同调与这个映射见 T. tom Dieck, *Transformation Groups*, de Gruyter, 1987, [doi:10.1515/9783110858372](https://doi.org/10.1515/9783110858372), 第 III 章）。作用于上面的关系式，得到多项式环 $\mathbb F_2[t_1,\dots,t_n]$ 中的等式 $\ell_1\cdots\ell_q\cdot\omega^D[Q]=0$。各 $\ell_j$ 的乘积在其中不为零，所以 $\omega^D[Q]=0$。

## I.24.5 例外族 {#sec-appendix-i-24-5}

设特征值为 $\bar\lambda-d$、$\bar\lambda$（$n-2$ 重）、$\bar\lambda+d$。缩放使 $d=1$。此时 $K=ab^\ast+ba^\ast$，$a,b$ 是正交的单位向量：若 $u,v$ 是 $K$ 对应 $1$ 与 $-1$ 的单位特征向量，取 $a=(u+v)/\sqrt2$，$b=(u-v)/\sqrt2$。下面证明 $\omega^D[Q]$ 与 $\frac12\binom{2n-2}{n-1}$ 同奇偶。

**$\mathbb R$ 上。** $\pm K$ 对应一对无序的正交直线 $\{\mathbb Ra,\mathbb Rb\}$，且 $r_K(z)=2(a\cdot z)(b\cdot z)/\lvert z\rvert^2$。取 $z_1,\dots,z_{2n-2}\in\mathbb R^n$，其中任意 $n$ 个线性无关。作用 $(\sum z_iz_i^{\mathsf T})^{-1/2}$ 之后，可设 $\sum z_iz_i^{\mathsf T}=1$。考察 $D=2n-3$ 个奇函数 $r_K(z_i)-r_K(z_{i+1})$。

- 在公共零点处，所有 $r_K(z_i)$ 等于同一个数 $c$，且 $0=\operatorname{tr}K=\sum z_i^{\mathsf T}Kz_i=c\sum\lvert z_i\rvert^2$。所以 $c=0$，即 $(a\cdot z_i)(b\cdot z_i)=0$ 对一切 $i$ 成立。$a$ 与 $b$ 各自至多与这 $2n-2$ 个向量中的 $n-1$ 个正交，所以 $a$ 恰与其中 $n-1$ 个正交，$b$ 恰与其余的正交。反过来，把这些向量分成各含 $n-1$ 个的两组，就确定了 $\mathbb Ra$ 与 $\mathbb Rb$，且 $a\cdot b=\sum(a\cdot z_i)(b\cdot z_i)=0$。所以共有 $\frac12\binom{2n-2}{n-1}$ 对零点。
- 它们都横截。设速度 $a'\perp a$、$b'\perp b$ 满足 $a'\cdot b+a\cdot b'=0$，且微分在其上为零。$K$ 的速度迹为 $0$，同上可得 $(a'\cdot z_i)(b\cdot z_i)+(a\cdot z_i)(b'\cdot z_i)=0$ 对一切 $i$ 成立。$a\cdot z_i=0$ 时 $b\cdot z_i\ne0$，所以 $a'\cdot z_i=0$。这样的 $n-1$ 个向量张成 $a$ 的正交补，所以 $a'=0$。同理 $b'=0$。

**$\mathbb C$ 上。** 写 $K=R+\mathrm iA$，$R$ 为实对称，$A$ 为实反对称。此时 $D=2(2n-3)$。取 $2n-3$ 个一般的实线性型 $f_j(R)$ 与 $2n-3$ 个一般的实线性型 $g_j(A)$ 作为奇函数。复共轭把 $O$ 与公共零点集映到自身。它使 $\pm K$ 这一对不动，当且仅当 $A=0$ 或 $R=0$。

- $R=0$ 的 $K$ 构成 $2n-4$ 维流形（$\mathbb R^n$ 中的定向平面）。$2n-3$ 个一般的 $g_j$ 在其上没有公共零点。
- $A=0$ 的 $K$ 构成实轨道，维数为 $2n-3$。对一般的 $f_j$，其上的公共零点有限且在实轨道中横截，由实情形，零点对数与 $\frac12\binom{2n-2}{n-1}$ 同奇偶。$O$ 在这样的 $K$ 处的切空间，是实切空间加上 $\mathrm i$ 乘一个 $2n-3$ 维的反对称矩阵空间。一般的 $g_j$ 合起来在这有限多个空间上都是单射。所以这些零点在 $O$ 中横截。
- 若 $A\ne0$ 且 $R\ne0$，则对固定的 $K$，选取线性型可以任意指定 $f_j(R),g_j(A)$ 的值。所以由参数横截性定理（V. Guillemin 与 A. Pollack, *Differential Topology*, Prentice-Hall, 1974, 第 2 章 §3），对几乎所有取法，这类零点都横截。

于是全部零点都横截，由紧性只有有限多个。共轭把第三类零点对两两互换，所以总对数的奇偶性与 $\mathbb R$ 上相同。

**二项式系数。** $N!$ 中 $2$ 的指数等于 $N$ 减去 $N$ 的二进制中 $1$ 的个数。所以 $\binom{2N}{N}$ 中 $2$ 的指数就是 $N$ 的二进制中 $1$ 的个数，$\frac12\binom{2N}{N}$ 为奇数当且仅当 $N$ 是 $2$ 的幂。取 $N=n-1$，结合 (1) 与 I.24.4，结论 2 得证。

## I.24.6 $\lvert\bar\lambda\rvert\ge d$ 时的小尺寸 {#sec-appendix-i-24-6}

缩放使 $d=1$。由 I.24.2 末尾，只需给出 $D$ 对比较，使函数 $L_i(K)=r_K(x_i)-r_K(y_i)$ 在 $K_0$ 处为零，在 $O$ 上的公共零点只有 $\pm K_0$，且在 $K_0$ 处的微分是单射。

**$\mathbb C$ 上 $n=2$。** 取 $K_0=\operatorname{diag}(1,-1)$。比较 $(1,1)$ 与 $(1,-1)$、$(1,\mathrm i)$ 与 $(1,-\mathrm i)$。两个函数是 $2\operatorname{Re}K_{12}$ 与 $-2\operatorname{Im}K_{12}$。它们同为零时 $K$ 是对角矩阵，即 $K=\pm K_0$；而 $K_0$ 处的切向量由它的 $12$ 元决定。

**$\mathbb R$ 上 $n=3$。** 取 $K_0=\operatorname{diag}(1,0,-1)$。比较 $(1,1,0)$ 与 $(1,-1,0)$、$(0,1,1)$ 与 $(0,1,-1)$、$(1,0,-1)$ 与 $(1,-4,1)$。三个函数在 $K_0$ 处都为零。设它们在 $K\in O$ 处为零。前两个给出 $K_{12}=K_{23}=0$。记 $K_{22}=q$，则 $K_{11}+K_{33}=-q$。第三个说 $\frac{-q-2K_{13}}2=\frac{15q+2K_{13}}{18}$，即 $K_{13}=-\frac65q$。此时 $q$ 是 $K$ 的特征值。若 $q=\pm1$，则 $11,13,33$ 各元构成的块以 $0$ 与 $-q$ 为特征值，于是 $K_{11}K_{33}=K_{13}^2=\frac{36}{25}$，$K_{11}+K_{33}=-q$；因 $1-4\cdot\frac{36}{25}<0$，实数不可能满足。所以 $q=0$，$K$ 是 $K_{22}=0$ 的对角矩阵，即 $K=\pm K_0$。$K_0$ 处的切向量对角元为 $0$，同样的方程给出 $K'_{12}=K'_{23}=0$ 与 $K'_{13}=0$。

**$\mathbb C$ 上 $n=3$。** 再添三对：$(1,\mathrm i,0)$ 与 $(1,-\mathrm i,0)$，$(0,1,\mathrm i)$ 与 $(0,1,-\mathrm i)$，$(1,0,\mathrm i)$ 与 $(1,0,-\mathrm i)$。它们说 $K_{12}$、$K_{23}$、$K_{13}$ 都是实数。所以对 $K$ 与对切向量都归结为实情形。

**$\mathbb R$ 上 $n=5$。** 取 $K_0=e_1e_2^{\mathsf T}+e_2e_1^{\mathsf T}$。七对比较是

| | $x$ | $y$ |
| --- | --- | --- |
| 1 | $(0,2,0,3,2)$ | $(2,0,-1,-3,-1)$ |
| 2 | $(1,0,-3,-1,1)$ | $(0,2,-2,1,1)$ |
| 3 | $(2,0,0,-3,1)$ | $(0,1,-1,3,2)$ |
| 4 | $(3,0,-2,-3,-2)$ | $(1,0,0,-2,3)$ |
| 5 | $(0,3,-3,2,2)$ | $(2,0,-2,-1,1)$ |
| 6 | $(3,0,-1,-2,-3)$ | $(1,0,0,-2,3)$ |
| 7 | $(1,0,1,-1,-3)$ | $(0,1,-1,-1,3)$ |

每个向量的第一或第二个分量为 $0$，所以 $K_0$ 的读数全为零。零点只有 $\pm K_0$ 这一点在 I.24.8 中证明。

## I.24.7 均值为零 {#sec-appendix-i-24-7}

**参考读数必为零。** 设 $\bar\lambda=0$，且 $D$ 对比较有线性反演。对*每个* $e\in\{1,-1\}^D$，$D$ 个奇函数 $L_i^e(K)=r_K(x_i)-e_ir_K(y_i)$ 在 $\pm K_0$ 之外没有公共零点，因为公共零点满足全部比较。若它们根本没有公共零点，则 $\omega^D[Q]=0$，与 (1) 矛盾。所以对每个 $e$ 都有 $L_i^e(K_0)=0$，因而

$$
r_{K_0}(x_i)=r_{K_0}(y_i)=0\quad\text{对一切 }i. \tag{2}
$$

失配不超过 $\lvert L_i^e\rvert$，所以同 I.24.2，对每个 $e$，$L^e$ 在 $K_0$ 处的微分都是单射。

**$\mathbb C$ 上 $n=2$：两对比较。** 取 $K_0=\operatorname{diag}(1,-1)$。$O$ 的元素是满足 $K_{11}=-K_{22}=v_3$、$K_{12}=v_1-\mathrm iv_2$ 的矩阵，$v$ 为实单位向量。比较 $(1,1)$ 与 $(1,\mathrm i)$、$(1,1)$ 与 $(5,3+4\mathrm i)$。三个向量的读数是 $v_1$、$v_2$ 与 $\frac{3v_1+4v_2}5$。若两个失配都为零，则 $v_2=\pm v_1$，且 $\lvert v_1\rvert$ 等于 $\frac75\lvert v_1\rvert$ 或 $\frac15\lvert v_1\rvert$，所以 $v_1=v_2=0$，$K=\pm K_0$。最大失配是 $(v_1,v_2)$ 的连续函数，在 $0$ 之外为正，且一次齐次，所以不小于 $\lvert(v_1,v_2)\rvert$ 的正常数倍，从而不小于 $K$ 到 $\pm K_0$ 的距离的正常数倍。

**$n=3$ 的判据。** 取 $K_0=\operatorname{diag}(1,0,-1)$，设迹为 $0$ 的自伴矩阵上的 $D$ 个线性型在 $K_0$ 处为零（$\mathbb R$ 上 $D=3$，$\mathbb C$ 上 $D=6$）。若它们线性无关，公共核由 $K_0$ 与另一个矩阵 $K_1$ 张成，可规范化使 $K_{11}=K_{33}=-\frac y2$；记它的元素 $y=K_{22}$，$u=K_{12}$，$v=K_{23}$，$z=K_{13}$。则**它们在 $O$ 上的公共零点只有 $\pm K_0$ 且在 $K_0$ 处的微分是单射，当且仅当这些线性型无关，并且**

$$
y\ne0,\qquad 2\lvert yz-uv\rvert>y^2+\lvert u\rvert^2+\lvert v\rvert^2. \tag{3}
$$

理由如下。$K_0$ 处的切空间由对角元为 $0$ 的矩阵组成，维数为 $D$。所以单射等价于线性型无关且 $y\ne0$。迹为 $0$ 的非零矩阵是 $O$ 中元素的正倍数，当且仅当行列式为 $0$。而 $\det(tK_0+K_1)=-yt^2+(\lvert u\rvert^2-\lvert v\rvert^2)t+\frac{y^3}4+\frac y2(\lvert u\rvert^2+\lvert v\rvert^2)+2\operatorname{Re}(uv\bar z)-y\lvert z\rvert^2$。它关于 $t$ 的判别式是 $(y^2+\lvert u\rvert^2+\lvert v\rvert^2)^2-4\lvert yz-uv\rvert^2$。没有其他零点，当且仅当判别式为负。

**$\mathbb C$ 上 $n=3$：六对比较。** 取

| | $x$ | $y$ |
| --- | --- | --- |
| 1 | $(1,-2\mathrm i,-\mathrm i)$ | $(1,1-2\mathrm i,-1)$ |
| 2 | $(1,0,1)$ | $(1,\mathrm i,-1)$ |
| 3 | $(1,1+\mathrm i,-1)$ | $(1,2\mathrm i,-\mathrm i)$ |
| 4 | $(1,1+\mathrm i,-1)$ | $(1,-2\mathrm i,-1)$ |
| 5 | $(1,-1-\mathrm i,-1)$ | $(1,1+\mathrm i,-1)$ |
| 6 | $(1,3,-\mathrm i)$ | $(1,1-2\mathrm i,-1)$ |

第一、第三位的分量模长都是 $1$，所以 (2) 成立。对 $64$ 个符号向量 $e$ 中的每一个，线性型 $L_i^e$ 都线性无关，且 (3) 成立。这是一项有理数的有限计算，见 I.24.8。所以这六对比较有线性反演。

**$\mathbb R$ 上 $D$ 对比较总不够。** 设 $\mathbb K=\mathbb R$，$n\ge3$，$\bar\lambda=0$。下面证明 $N(H)=D+1$。由 I.24.1 的结论 2，只剩例外族且 $n$ 为奇数的情形。缩放到 $d=1$，并选取标准正交基 $c_1,\dots,c_n$ 使 $K_0=c_1c_2^{\mathsf T}+c_2c_1^{\mathsf T}$。假设有 $D=2n-3$ 对比较 $(x_i,y_i)$ 具有线性反演。

*设定。* 设 $V$ 是 $\mathbb R^n$ 中标准正交向量对 $(a,b)$ 的集合，这是 $D$ 维紧致流形。$O$ 的每个元素都可写成 $K=ab^{\mathsf T}+ba^{\mathsf T}$，$(a,b)\in V$，并且 $r_K(x)=2(a\cdot x)(b\cdot x)/\lvert x\rvert^2$。由 $(a,b)$ 变号和交换 $a$、$b$ 得到的八个向量对给出 $\pm K$，别的向量对都不给出 $\pm K$。交换不改变 $K$，变号一次则把 $K$ 变成 $-K$。因为 $n$ 是奇数，$V$ 的这八个变换保持定向：在 $\mathbb R^{2n}$ 上，变号一次与交换的行列式都是 $(-1)^n=-1$，并且都反转由 $\lvert a\rvert^2$、$\lvert b\rvert^2$ 与 $a\cdot b$ 的梯度构成的法标架的定向。由 (2)，比较中的每个向量 $x$ 都满足 $x_1x_2=0$。若 $x_1=0\ne x_2$，称 $x$ 为 $A$ 型；若 $x_2=0\ne x_1$，称为 $B$ 型；若 $x_1=x_2=0$，称为 $0$ 型。

*局部度。* 设 $T$ 是 $V$ 在 $(c_1,c_2)$ 处的切空间。它的元素是 $z=(a',b')$，其中 $a'=(0,\tau,w')$，$b'=(-\tau,0,w'')$，$\tau\in\mathbb R$，$w',w''\in\mathbb R^{n-2}$。设 $p_i,q_i$ 是 $x_i,y_i$ 处读数的微分。在 $A$ 型向量 $x$ 处，它是 $2x_2(a'\cdot x)/\lvert x\rvert^2$，只依赖 $(\tau,w')$；$B$ 型时是 $2x_1(b'\cdot x)/\lvert x\rvert^2$，只依赖 $(\tau,w'')$；$0$ 型时为 $0$。由 (2) 之后的说明，对每个 $e$，方程组 $p_i=e_iq_i$（对一切 $i$）只有解 $z=0$。所以对每个 $z\ne0$，都有某个 $i$ 使 $\lvert p_i\rvert\ne\lvert q_i\rvert$。第 $i$ 位的标号是 $x_i^+,x_i^-,y_i^+,y_i^-$ 之一，对应的 $T$ 上的函数依次为 $p_i-\lvert q_i\rvert$、$-p_i-\lvert q_i\rvert$、$q_i-\lvert p_i\rvert$、$-q_i-\lvert p_i\rvert$。在每一位各选一个标号，记为 $\eta$，这些函数组成映射 $g_\eta\colon T\to\mathbb R^D$，它是一次齐次的，且只有零点 $0$。取定 $V$ 的定向，$T$ 随之定向。设 $N(\eta)$ 是 $g_\eta$ 的度，即一般值的原像按雅可比行列式的符号计数所得的个数。它对所有值都相同，并且只要不为 $0$，每个值就都能取到。这里与下文使用连续映射的布劳威尔度，以及同伦中全部零点留在一个固定紧致集内时度不变这一性质（`文献结果`：A. Dold，*Lectures on Algebraic Topology*，第 2 版，Springer，1980，1995 年重印，[doi:10.1007/978-3-642-67821-9](https://doi.org/10.1007/978-3-642-67821-9)，第 VIII 章 §4）。标号的型就是其向量的型。

1. 若 $-\eta$ 表示把所有符号反转，则 $N(-\eta)=-N(\eta)$，因为 $g_{-\eta}(z)=g_\eta(-z)$，而 $D$ 是奇数。
2. 设 $e_i=\pm1$，固定第 $i$ 位以外的各位。标号 $x_i^+$ 与 $y_i^{-e_i}$ 的度之和，等于第 $i$ 位取 $p_i-e_iq_i$ 的映射的度。理由如下：设 $f$ 与 $f'$ 是这两个标号的函数。在任一点它们至多有一个为正，所以考察第 $i$ 个分量为正的值的原像，可知这个和是第 $i$ 位取 $\max(f,f')$ 时的度。在其余分量都为零的点 $z\ne0$ 处，$\lvert p_i\rvert\ne\lvert q_i\rvert$，那里 $\max(f,f')$ 与 $p_i-e_iq_i$ 同号。所以连接这两个映射的线段上，没有映射在 $0$ 之外有零点，两个度相等。其余分量中有一些是 $\pm(p_j-e_jq_j)$ 时，同样成立。
3. 因此第 $i$ 位四个标号的度之和为 $0$：$x_i^+,y_i^-$ 给出函数 $p_i-q_i$，$x_i^-,y_i^+$ 则给出 $-(p_i-q_i)$。在每一位都应用 2，可知对每个 $e$ 与任意符号 $\sigma_i$，$N(\eta)$ 对 $2^D$ 种选择 $\eta_i\in\{x_i^{\sigma_i},y_i^{-e_i\sigma_i}\}$ 求和，等于以 $\sigma_i(p_i-e_iq_i)$ 为分量的可逆线性映射的度。所以这个和是 $\pm1$。
4. 若 $\eta$ 含有 $0$ 型标号，则 $N(\eta)=0$，因为对应的函数处处不为正。

*整体步骤。* **设 $\eta$ 同时含有 $A$ 型与 $B$ 型标号。则 $N(\eta)=0$，除非全部 $A$ 型标号同号，且全部 $B$ 型标号都取相反的符号。** 由 4，可设没有 $0$ 型标号。设 $u_i$ 是 $\eta_i$ 的向量，$v_i$ 是该对比较的另一个向量，$\sigma_i$ 是 $\eta_i$ 的符号。设 $R\subset V$ 是 $a\cdot u_i$ 与 $b\cdot u_i$ 取下述符号的开集：$A$ 型时，$b\cdot u_i$ 与 $u_{i,2}$ 同号，乘积 $(a\cdot u_i)(b\cdot u_i)$ 的符号为 $\sigma_i$；$B$ 型时，$a\cdot u_i$ 与 $u_{i,1}$ 同号，乘积的符号为 $\sigma_i$。对 $t>0$，在 $\overline R$ 上考虑以 $\lvert r_K(u_i)\rvert-\lvert r_K(v_i)\rvert-t$ 为分量的映射 $F_t$。在 $R$ 的边界点处，有某个 $r_K(u_i)$ 为 $0$，所以 $F_t$ 有一个分量为负。$t$ 很大时，所有分量处处为负。所以 $F_t$ 在 $R$ 上关于 $0$ 的度与 $t$ 无关，等于 $0$。

$t$ 很小时，$F_t$ 的零点都靠近 $\overline R$ 中全部失配的公共零点，也就是靠近 $\pm K_0$ 之上的八个向量对中落在 $\overline R$ 里的那些。先看 $(c_1,c_2)$。在它附近，$R$ 由 $\sigma_ir_K(u_i)>0$（对一切 $i$）给出。在那里 $F_t$ 与以 $\sigma_ir_K(u_i)-\lvert r_K(v_i)\rvert-t$ 为分量的映射一致，而后者在 $R$ 之外总有负分量。精确到一阶，它是 $g_\eta-t(1,\dots,1)$。因为 $\lvert g_\eta(z)\rvert$ 不小于 $\lvert z\rvert$ 的正常数倍，这一点的贡献是 $N(\eta)$。再看其余向量对。在 $\overline R$ 中，$A$ 型时 $b\cdot u_i\,u_{i,2}\ge0$，$B$ 型时 $a\cdot u_i\,u_{i,1}\ge0$，而两种型都出现，所以另外三个向量对 $(\pm c_1,\pm c_2)$ 都不在 $\overline R$ 中。在 $(\varepsilon c_2,\varepsilon'c_1)$ 处（$\varepsilon,\varepsilon'=\pm1$），$A$ 型时 $a\cdot u_i$ 与 $\varepsilon u_{i,2}$ 同号，$B$ 型时 $b\cdot u_i$ 与 $\varepsilon'u_{i,1}$ 同号。所以只有当所有 $A$ 型标号的 $\sigma_i=\varepsilon$、所有 $B$ 型标号的 $\sigma_i=\varepsilon'$ 时，这个向量对才有贡献。若 $\varepsilon\varepsilon'=1$，把 $(c_1,c_2)$ 变到这个向量对的变换保持 $K$ 与定向，所以贡献仍是 $N(\eta)$。因此 $0=N(\eta)$ 或 $0=2N(\eta)$，只有 $\varepsilon\varepsilon'=-1$ 时例外，而这正是被排除的情形。

*有一对比较不含 $B$ 型向量。* 设第一对比较不含 $B$ 型向量；若它不含 $A$ 型向量，就交换 $c_1$ 与 $c_2$。取 $e_1=-1$，$\sigma_1=1$，其余 $e_i$ 与 $\sigma_i$ 任意。此时 3 中第一位的标号是 $x_1^+$ 与 $y_1^+$。若其余各位的标号中有 $B$ 型，则带有这些标号的两项之和为 $0$：由 3，它是 $x_1^-$ 与 $y_1^-$ 两项之和的相反数，而由整体步骤，这两个和中至少有一个的各项都为零。所以只剩不含 $B$ 型的项。若有某对比较不含 $A$ 型向量，则由 4，剩下的项全为零，与值为 $\pm1$ 矛盾。否则每对比较属于两类之一：既有 $B$ 型向量又有 $A$ 型向量，记 $i\in M$，并把其中的 $A$ 型向量称为 $x_i$；不含 $B$ 型向量，记 $i\in M'$。由 2，剩下的项之和，是 $i\in M$ 处分量为 $\sigma_ip_i-\lvert q_i\rvert$、$i\in M'$ 处分量为 $\sigma_i(p_i-e_iq_i)$ 的映射的度。所以这个度是 $\pm1$，于是有 $z\in T$，使 $i\in M$ 时 $\sigma_ip_i(z)>0$，$i\in M'$ 时 $p_i(z)=e_iq_i(z)$。但 $D$ 个线性型 $p_i$（$i\in M$）与 $p_i-e_iq_i$（$i\in M'$）只依赖 $(\tau,w')\in\mathbb R^{n-1}$，而 $D=2n-3>n-1$。所以它们之间有非平凡的线性关系；因为 $M'$ 的线性型无关，关系中有某个 $i\in M$ 的 $p_i$ 系数 $\lambda_i\ne0$。这个关系与 $\sigma_i$ 无关，而 $i\in M$ 时 $\sigma_i$ 仍可任取。在 $\lambda_i\ne0$ 处取 $\sigma_i$ 为 $\lambda_i$ 的符号。对这样选定的符号取上述的 $z$，在那里这个关系给出 $\sum_{i\in M}\lambda_ip_i(z)=0$，但各项都 $\ge0$，且有一项为正。矛盾。

*每对比较都含两种型的向量。* 设 $x_i$ 为 $A$ 型，$y_i$ 为 $B$ 型。取 $e_1=-1$，$i>1$ 时 $e_i=1$，所有 $\sigma_i=1$。3 中各项的标号，第一位是 $x_1^+$ 或 $y_1^+$，其余各位是 $x_i^+$ 或 $y_i^-$。第一位是 $y_1^+$ 时，整体步骤只留下 $N(y_1^+,y_2^-,\dots,y_D^-)$ 一项。第一位是 $x_1^+$ 时，把仅在第二位不同的两项合并。由 3，它们的和是 $-N(x_1^+,x_2^-,\dots)-N(x_1^+,y_2^+,\dots)$，其中第二项由整体步骤为 $0$，而其余标号中有 $B$ 型时第一项也为 $0$。所以

$$
\pm1=N(y_1^+,y_2^-,\dots,y_D^-)-N(x_1^+,x_2^-,x_3^+,\dots,x_D^+). \tag{4}
$$

右边两项都是 $0$。考虑对一切 $i$ 取标号 $x_i^{\sigma_i}$。若第 $i$ 位以外的符号不全相等，则由 3 与整体步骤，$x_i^+$ 与 $x_i^-$ 的度之和为 $0$。因为 $D\ge3$，这样逐个变号可以从任一含有两种符号的 $\sigma$ 到达任一另外的这种 $\sigma$：两个异号的位允许其余各位取任意符号，然后可由另一对位接替它们。所以 $\lvert N\rvert$ 对所有这些 $\sigma$ 取同一值。$D$ 个线性型 $p_i$ 只依赖 $(\tau,w')\in\mathbb R^{n-1}$，所以有非平凡关系 $\sum\lambda_ip_i=0$。在 $\tau=1$、$w'=w''=0$ 处所有 $p_i$ 为正，所以 $\lambda_i$ 中两种符号都有。取 $\sigma_i$ 为 $\lambda_i$ 的符号，$\lambda_i=0$ 时任取。于是不可能对一切 $i$ 都有 $\sigma_ip_i>0$，所以 $g_\eta$ 取不到分量全为正的值，$N=0$。以 $y_i$ 与 $w''$ 作同样的论证，可知另一项也是 $0$。这与 (4) 矛盾。

所以 $D$ 对比较总没有线性反演，由结论 1 得 $N(H)=D+1$。$\square$

## I.24.8 两项有限计算（计算机辅助的证明） {#sec-appendix-i-24-8}

每项计算都由两套独立编写的程序完成，未经形式验证。

**$\mathbb C^3$ 上的六对比较。** 对 $64$ 个向量 $e$ 中的每一个，在 $\mathbb Q$ 上解六个线性方程 $L_i^e=0$，未知量是 $y,u,v,z$ 的七个实坐标。每次解空间都是一维，且解 $K_1$ 满足 (3)。$\frac{4\lvert yz-uv\rvert^2}{(y^2+\lvert u\rvert^2+\lvert v\rvert^2)^2}$ 在 $64$ 种情形中的最小值是 $6.69\ldots$，而它只须大于 $1$。

**$\mathbb R^5$ 上的七对比较。** 迹为 $0$、秩不超过 $2$ 的非零实对称矩阵是 $O$ 中元素的正倍数。七个函数与迹是 $15$ 维对称矩阵空间上八个无关的线性型。设 $W$ 是它们的公共核，维数为 $7$；$R_m$ 是 $W$ 上 $m$ 次齐次多项式的空间。要找的是全部 $3\times3$ 子式在 $W\setminus0$ 中的公共零点。设 $I_m\subset R_m$ 由这些子式与 $m-3$ 次单项式的乘积张成，$I_m^\perp$ 是 $R_m$ 上在 $I_m$ 上为零的线性泛函的空间。精确计算给出 $\dim I_4^\perp=\dim I_5^\perp=35$。$W$ 上的线性型 $l$ 按 $(T_l\varphi)(f)=\varphi(lf)$ 定义 $T_l\colon I_5^\perp\to I_4^\perp$。若 $w\in W$ 是全部子式的非零公共零点，则求值泛函 $\epsilon_m(f)=f(w)$ 是 $I_m^\perp$ 的非零元，且 $T_l\epsilon_5=l(w)\epsilon_4$。取 $l$ 使 $T_l$ 可逆，则对每个这样的 $w$ 都有 $l(w)\ne0$。对另一个线性型 $l'$，商 $\frac{l'(w)}{l(w)}$ 是 $35$ 次多项式

$$
\chi(t)=\det\bigl(T_l^{-1}T_{l'}-t\bigr)\in\mathbb Q[t]
$$

的根，$\epsilon_5$ 是相应的特征向量。在所用的坐标下，$\chi$ 以 $t_0=\frac{l'(K_0)}{l(K_0)}$ 为一重根；用精确算术按 Sturm 定理计算，$\chi$ 除以 $t-t_0$ 的商没有实根。所以每个实的 $w$ 对应的值都是 $t_0$，它的 $\epsilon_5$ 与 $K_0$ 的成比例，$w$ 是 $K_0$ 的倍数。$K_0$ 处的微分在七维切空间上的矩阵秩为 $7$。I.24.6 中的断言得证。

第二套程序的论证不同。它以整数算术隔离出 $35$ 个互异的复零点（不计倍数），其中只有 $K_0$ 是实的。这就是全部零点，因为秩不超过 $2$ 的 $5\times5$ 对称矩阵构成 $8$ 维、$35$ 次的射影簇（`文献结果`：J. Harris 与 L. W. Tu，"On symmetric and skew-symmetric determinantal varieties"，*Topology* 23, 71-84, 1984, [doi:10.1016/0040-9383(84)90026-0](https://doi.org/10.1016/0040-9383%2884%2990026-0)），而八个超平面与这样的簇的交，其各不可约分支的次数之和不超过 $35$（W. Fulton, *Intersection Theory*, 第 2 版, Springer, 1998, [doi:10.1007/978-1-4612-1700-8](https://doi.org/10.1007/978-1-4612-1700-8), §8.4）。这 $35$ 个点都是孤立的，所以它们就是全部交集。
