# J.5.1 两端之间的起伏：通道里的一条随机游动 {#sec-klein64-channel-walk}

[J.5](appendix-j-s05-klein64-two-sheet-beat.md#sec-klein64-two-sheet-beat)「从顶点到根的通道」第 3 条说：在通道里，朝根倾斜的分量与沿顶点的分量之比 $\alpha/w$ 每拍只乘以一个因子 $f$。$\ln\lvert\alpha/w\rvert$ 平均每拍只长约 $\tfrac1{12}\eta^2$，单拍的步长却是 $\eta$ 的量级：起伏比漂移大一个量级。于是有三个问题：起伏多大；态朝根走了一段之后退回来的概率多大；走完一段要多少拍。答案由一条只有两种步长的随机游动给出，其中出现一个几乎不依赖 $c$ 的数 $\tfrac15$：比值曾经退回到出发值的 $e^{-x}$ 倍以下的概率约为 $e^{-x/5}$；在通道的两端，这个概率在 $e^{-\kappa_\circ x}$ 的两个常数倍之间，$\kappa_\circ=\tfrac15+\tfrac1{500}\eta+O(\eta^2)$。

下面的结论都是由 J.5 保留门标签的接法（`MODEL`）出发的手工推导，另有浮点证据（`NUM`）与解释，各处分别标明。

**记号。** 沿用 J.5：$c=1-\eta$ 是保留率；第 $j$ 拍把第 $j-1$ 拍之后的态变成第 $j$ 拍之后的态，当拍的行是 $a_j$（「随动坐标里的一拍」：留在原行的概率 $\tfrac12$，换到另两行各 $\tfrac14$），$a_0$ 是出发之前那一拍的行；固定一行 $a$，另两行记 $b,\bar b$，$n_a$ 是第 $1$ 到第 $n$ 拍里当拍是第 $a$ 行的拍数；通道 $\mathcal C_{a,k,s}$ 的坐标 $\xi,w,\alpha,\beta$，因子 $f$，$\varkappa(y)=(1-y)/(1+y)$，$\varphi$，$\varsigma_*(\xi_0)$，$\nu_\pm(\xi_0)=\tfrac12\bigl((1+c)\pm(1-c)\varsigma_*(\xi_0)\bigr)$，$\delta_\pm(\xi_0)$，$x_+$，$x_*$，$r_*$，$\xi_{\mathrm r}$，$c_2$，区域 $\mathcal R$，$M_a^{+}(n)$ 与 $\gamma_c$ 都同 J.5。本页另引入的记号只在本页有效：游动 $\mathcal Y^{\nu}_n$，比值的对数 $\mathcal X_n$，示性数 $I_j$，矩的指数 $\vartheta$，矩函数 $\mathcal L_\nu$，特征根 $\mathfrak r_\nu$，漂移 $\mathfrak d_\nu$，方差 $\mathfrak v_\nu$，零点 $\vartheta_\nu$，本征向量 $\mathfrak h$，常数 $\mathfrak C_\nu$，鞅 $\mathcal Z_n$，首达拍数 $\mathfrak t_x$，两个指数 $\kappa_\pm$，两端的步长之和 $\mathcal V_n$，以及第三节两端的游动所用的：底空间 $\mathfrak B$，底的态 $\mathfrak g_n$，步长函数 $\mathfrak f$，它的利普希茨常数 $\mathfrak l$，底的压缩常数 $\mathfrak k$，常数 $\mathfrak D_\vartheta$、$C_4$、$C_5$、$C_6$，两端的矩函数 $\mathcal L_\circ$，它的负零点 $\vartheta_\circ$，指数 $\kappa_\circ=\lvert\vartheta_\circ\rvert$，两端的漂移 $\mathfrak d_\circ$ 与方差 $\mathfrak v_\circ$，本征函数 $\mathfrak H$，泊松方程的解 $\mathfrak w$，鞅 $\mathcal M_n$。与 J.5 同名而不同义的有三个：$\vartheta$ 与 $\kappa$ 在 J.5 结论 7、8 里是另外的量，$x$ 在本页是游动的行程，不是 J.5 的跨叶相干。

## 一条只有两种步长的游动

**定义。** 固定一行 $a$ 与一个数 $\nu$，$c<\nu<1$。记 $I_j=1$（第 $j$ 拍当拍是第 $a$ 行）或 $I_j=0$（否则），令

$$
\mathcal Y^{\nu}_n=\sum_{j=1}^{n}\Bigl(I_j\ln c+(1-I_j)\ln\frac{\nu}{c}\Bigr)=n_a\ln c+(n-n_a)\ln\frac{\nu}{c},\qquad \mathcal Y^{\nu}_0=0 .
$$

只有“当拍是不是第 $a$ 行”起作用。由「门把二十四胞的顶点互换」与「随动坐标里的一拍」，$I_j$ 是两个状态的马尔可夫链：从 $I=1$ 出发下一拍仍为 $1$ 的概率是 $\tfrac12$，从 $I=0$ 出发下一拍为 $1$ 的概率是 $\tfrac14$，平稳分布是 $\Pr(I=1)=\tfrac13$。向下的一步只有 $\ln c<0$，向上的一步是 $\ln(\nu/c)>0$。

**两种步长的游动（手工推导）。** 对每个起始的 $I_0$，第 1、2 条对 $c<\nu<1$ 成立，第 3 至 7 条另设 $\nu>\sqrt c$（漂移为正）：

1. 漂移与方差。几乎必然 $\mathcal Y^{\nu}_n/n\to\mathfrak d_\nu=\tfrac13\ln c+\tfrac23\ln\tfrac\nu c=\tfrac23\ln\tfrac{\nu}{\sqrt c}$，这就是 J.5 的 $\delta_\pm$ 的那个式子；$\operatorname{Var}(\mathcal Y^{\nu}_n)/n\to\mathfrak v_\nu=\tfrac{10}{27}\ln^2\tfrac{c^2}{\nu}$。例：$c=0.8$、$\nu=0.9$ 时 $\mathfrak d_\nu\approx0.00414$，$\mathfrak v_\nu\approx0.0430$，两者之比约为 $10.4$。
2. 矩函数。对实数 $\vartheta$，$\mathbb E\bigl[e^{\vartheta\mathcal Y^{\nu}_n}\mathrel{\big|}I_0\bigr]$ 是 $\mathfrak T_\vartheta^{\,n}(1,1)^{\!\top}$ 在 $I_0$ 那一行的分量，

   $$
   \mathfrak T_\vartheta=\begin{pmatrix}\tfrac12c^{\vartheta}&\tfrac12(\nu/c)^{\vartheta}\\ \tfrac14c^{\vartheta}&\tfrac34(\nu/c)^{\vartheta}\end{pmatrix},
   $$

   行与列依次是 $I=1$、$I=0$。记 $\mathfrak r_\nu(\vartheta)$ 为 $\mathfrak T_\vartheta$ 较大的本征值，即 $\mathfrak r^2-\bigl(\tfrac12c^{\vartheta}+\tfrac34(\nu/c)^{\vartheta}\bigr)\mathfrak r+\tfrac14\nu^{\vartheta}=0$ 的较大根，$\mathcal L_\nu(\vartheta)=\ln\mathfrak r_\nu(\vartheta)$。则 $\tfrac1n\ln\mathbb E\bigl[e^{\vartheta\mathcal Y^{\nu}_n}\mathrel{\big|}I_0\bigr]\to\mathcal L_\nu(\vartheta)$，与 $I_0$ 无关；$\mathcal L_\nu$ 是凸函数，$\mathcal L_\nu(0)=0$，$\mathcal L_\nu'(0)=\mathfrak d_\nu$，$\mathcal L_\nu''(0)=\mathfrak v_\nu$。
3. 指数。$\mathcal L_\nu$ 恰有一个负的零点 $\vartheta_\nu$；$\mathcal L_\nu$ 在 $(\vartheta_\nu,0)$ 上为负，在 $(-\infty,\vartheta_\nu)$ 与 $(0,\infty)$ 上为正。方程

   $$
   1-\tfrac12c^{\vartheta}-\tfrac34(\nu/c)^{\vartheta}+\tfrac14\nu^{\vartheta}=0
   $$

   恰有两个实根 $0$ 与 $\vartheta_\nu$；在 $\vartheta_\nu$ 处 $\mathfrak T_\vartheta$ 的另一个本征值 $\tfrac14\nu^{\vartheta_\nu}$ 小于一。所以 $\vartheta_\nu$ 就是这个方程唯一的负根。
4. 回摆的概率。记 $\mathfrak h=(\mathfrak h(1),\mathfrak h(0))$ 为 $\mathfrak T_{\vartheta_\nu}$ 的正的右本征向量，$\mathfrak h(1)/\mathfrak h(0)=(\nu/c)^{\vartheta_\nu}/(2-c^{\vartheta_\nu})$，$\mathfrak C_\nu=\max\{\mathfrak h(1)/\mathfrak h(0),\ \mathfrak h(0)/\mathfrak h(1)\}$。对每个 $x>0$，

   $$
   \frac{c^{\lvert\vartheta_\nu\rvert}}{\mathfrak C_\nu}\,e^{-\lvert\vartheta_\nu\rvert x}\ \le\ \Pr\Bigl(\inf_{n\ge0}\mathcal Y^{\nu}_n\le-x\mathrel{\Big|}I_0\Bigr)\ \le\ \mathfrak C_\nu\,e^{-\lvert\vartheta_\nu\rvert x}.
   $$

5. 两个方向的平均都增长。$\mathcal L_\nu(1)>0$；若 $\vartheta_\nu>-1$，又有 $\mathcal L_\nu(-1)>0$。所以几乎必然 $\mathcal Y^{\nu}_n\to+\infty$，而 $\mathbb E\,e^{\mathcal Y^{\nu}_n}$ 与 $\mathbb E\,e^{-\mathcal Y^{\nu}_n}$ 都按指数增长。
6. 首达的平均拍数。对 $x>0$，记 $\mathfrak t_x$ 为 $\mathcal Y^{\nu}_n\ge x$ 的第一拍。则 $\mathbb E\,\mathfrak t_x<\infty$，并且

   $$
   \mathbb E\bigl[\mathfrak t_x\mathrel{\big|}I_0\bigr]=\frac{\mathbb E\bigl[\mathcal Y^{\nu}_{\mathfrak t_x}\mathrel{\big|}I_0\bigr]+\tfrac13I_0\ln(\nu/c^2)}{\mathfrak d_\nu},\qquad x\le\mathcal Y^{\nu}_{\mathfrak t_x}<x+\ln\frac\nu c .
   $$

7. $\nu_0=\tfrac12(1+c)$，即 $\beta=0$ 时非 $a$ 的拍的 $cf$。$\eta\to0$ 时，

   $$
   \begin{aligned}
   \mathfrak d_{\nu_0}&=\tfrac1{12}\eta^2+\tfrac1{12}\eta^3+O(\eta^4),\qquad \mathfrak v_{\nu_0}=\tfrac56\eta^2+\tfrac{35}{36}\eta^3+O(\eta^4),\qquad \mathfrak v_{\nu_0}/\mathfrak d_{\nu_0}=10+\tfrac53\eta+O(\eta^2),\\
   \mathcal L_{\nu_0}(\vartheta)&=\tfrac1{12}\eta^2\vartheta(1+5\vartheta)-\tfrac1{72}\eta^3\vartheta(11\vartheta^2-35\vartheta-6)+O(\eta^4),\\
   \vartheta_{\nu_0}&=-\tfrac15+\tfrac6{125}\eta+\tfrac{131}{6250}\eta^2+O(\eta^3),\qquad \mathcal L_{\nu_0}(1)=\tfrac12\eta^2+\tfrac5{12}\eta^3+O(\eta^4),\qquad \mathcal L_{\nu_0}(-1)=\tfrac13\eta^2+\tfrac59\eta^3+O(\eta^4),
   \end{aligned}
   $$

   $\mathcal L_{\nu_0}$ 的余项对有界的 $\vartheta$ 一致。例：$c=0.8,\ 0.9,\ 0.95$ 时 $\vartheta_{\nu_0}\approx-0.18945,\ -0.19498,\ -0.19755$；$c=0.8$ 时 $\mathfrak C_{\nu_0}\approx1.0221$，可以代回第 3 条的方程验算：$1-\tfrac12(0.8)^{\vartheta}-\tfrac34(1.125)^{\vartheta}+\tfrac14(0.9)^{\vartheta}$ 在 $\vartheta=-0.18945$ 处为零。

读法：行的重复（留在原行的概率是 $\tfrac12$，不是独立抽行时的 $\tfrac13$）把方差放大到独立抽行时的 $\tfrac53$ 倍；方差与漂移之比约为 $10$，零点约为 $-\tfrac15$，两者是同一件事：$\mathcal L_{\nu_0}$ 到领头阶是 $\mathfrak d\vartheta+\tfrac12\mathfrak v\vartheta^2$，零点是 $-2\mathfrak d/\mathfrak v$。

证明。第 1 条：$\mathcal Y^{\nu}_n=n\ln(\nu/c)+\ln(c^2/\nu)\sum_{j\le n}I_j$。漂移由有限马尔可夫链的强大数律（J.5 所用的文献结果）得到。平稳时 $I$ 的均值是 $\tfrac13$、方差是 $\tfrac29$；转移矩阵 $\bigl(\begin{smallmatrix}1/2&1/2\\1/4&3/4\end{smallmatrix}\bigr)$ 的另一个本征值是 $\tfrac12-\tfrac14=\tfrac14$，所以 $\operatorname{Cov}(I_0,I_m)=\tfrac29\,4^{-m}$，$\operatorname{Var}\bigl(\sum_{j\le n}I_j\bigr)/n\to\tfrac29\bigl(1+2\sum_{m\ge1}4^{-m}\bigr)=\tfrac29\cdot\tfrac53=\tfrac{10}{27}$；起始分布不是平稳分布时，协方差只差一个按 $4^{-j}$ 衰减的量，极限不变。

第 2 条：$\mathcal Y^{\nu}_n$ 的第 $j$ 步只依赖 $I_j$，所以 $\mathbb E\bigl[e^{\vartheta\mathcal Y^{\nu}_n}\mathrel{\big|}I_0\bigr]=\sum\mathfrak p(I_0,I_1)e^{\vartheta\mathfrak e(I_1)}\cdots\mathfrak p(I_{n-1},I_n)e^{\vartheta\mathfrak e(I_n)}$，$\mathfrak p$ 是转移概率，$\mathfrak e(1)=\ln c$、$\mathfrak e(0)=\ln(\nu/c)$，这就是 $\mathfrak T_\vartheta^{\,n}$ 的行和。$\mathfrak T_\vartheta$ 的元都为正，较大的本征值是单重的，有正的左右本征向量，所以 $\mathfrak T_\vartheta^{\,n}(1,1)^{\!\top}$ 的两个分量都与 $\mathfrak r_\nu(\vartheta)^n$ 只差有界的正因子。特征多项式的迹与行列式是 $\tfrac12c^{\vartheta}+\tfrac34(\nu/c)^{\vartheta}$ 与 $\tfrac38\nu^{\vartheta}-\tfrac18\nu^{\vartheta}=\tfrac14\nu^{\vartheta}$。凸性：由赫尔德不等式，$\vartheta\mapsto\ln\mathbb E\,e^{\vartheta\mathcal Y^{\nu}_n}$ 是凸的，凸函数的逐点极限是凸的。$\vartheta=0$ 时 $\mathfrak T_0$ 是转移矩阵，$\mathfrak r=1$。记 $p(\mathfrak r,\vartheta)$ 为特征多项式，$p(1,0)=0$，$\partial_{\mathfrak r}p(1,0)=2-\tfrac54=\tfrac34$，$\partial_\vartheta p(1,0)=-\tfrac12\ln c-\tfrac34\ln\tfrac\nu c+\tfrac14\ln\nu=\tfrac14\ln c-\tfrac12\ln\nu$，所以 $\mathfrak r'(0)=\tfrac43\bigl(\tfrac12\ln\nu-\tfrac14\ln c\bigr)=\mathfrak d_\nu$；再对 $p(\mathfrak r(\vartheta),\vartheta)=0$ 求一次导数，直接计算得 $\mathfrak r''(0)-\mathfrak r'(0)^2=\mathfrak v_\nu$。

第 3 条：$\mathcal L_\nu$ 凸、$\mathcal L_\nu(0)=0$、$\mathcal L_\nu'(0)=\mathfrak d_\nu>0$（因为 $\nu>\sqrt c$），所以它在 $0$ 的左侧附近为负；正矩阵的较大本征值不小于它的对角元，$\mathfrak r_\nu(\vartheta)\ge\tfrac12c^{\vartheta}\to\infty$（$\vartheta\to-\infty$）。所以有负的零点；凸函数在 $(-\infty,0)$ 上至多一个零点，符号由凸性得到。方程的左边是 $p(1,\vartheta)=(1-\mathfrak r_+)(1-\mathfrak r_-)$，$\mathfrak r_\pm$ 是两个本征值，所以 $\mathcal L_\nu$ 的零点都是它的根。反过来它至多有两个实根：把它写成 $-\tfrac12e^{\vartheta\ln c}+\tfrac14e^{\vartheta\ln\nu}+1-\tfrac34e^{\vartheta\ln(\nu/c)}$，指数依次增大（$\ln c<\ln\nu<0<\ln(\nu/c)$，用到 $c<\nu<1$）。任取 $\ln c<u<\ln\nu$，乘以 $e^{-u\vartheta}$ 再求导，得到四个指数依次增大、系数依次为 $+,+,+,-$ 的指数和；再取 $-u<v<\ln(\nu/c)-u$，乘以 $e^{-v\vartheta}$ 再求导，四个系数全为负，函数严格递减。所以前一个导数至多一个零点，方程至多两个根。在 $\vartheta_\nu$ 处 $\mathfrak r_+=1$，两根之积是行列式，所以 $\mathfrak r_-=\tfrac14\nu^{\vartheta_\nu}$，它小于单重的 $\mathfrak r_+=1$。

第 4 条：记 $\kappa=\lvert\vartheta_\nu\rvert$。$\mathfrak T_{\vartheta_\nu}\mathfrak h=\mathfrak h$ 的第一行是 $\tfrac12c^{\vartheta_\nu}\mathfrak h(1)+\tfrac12(\nu/c)^{\vartheta_\nu}\mathfrak h(0)=\mathfrak h(1)$，即所写的比；$2-c^{\vartheta_\nu}>0$，因为对角元 $\tfrac12c^{\vartheta_\nu}$ 小于本征值 $1$。令 $\mathcal Z_n=e^{\vartheta_\nu\mathcal Y^{\nu}_n}\mathfrak h(I_n)$。$\mathbb E\bigl[e^{\vartheta_\nu(\mathcal Y^{\nu}_{n+1}-\mathcal Y^{\nu}_n)}\mathfrak h(I_{n+1})\mathrel{\big|}I_0,\dots,I_n\bigr]=(\mathfrak T_{\vartheta_\nu}\mathfrak h)(I_n)=\mathfrak h(I_n)$，所以 $\mathcal Z_n$ 是正的鞅。记 $\mathfrak t$ 为 $\mathcal Y^{\nu}_n\le-x$ 的第一拍，$\{\inf_n\mathcal Y^{\nu}_n\le-x\}=\{\mathfrak t<\infty\}$；停在 $\mathfrak t\wedge n$ 的过程仍是鞅，$\mathbb E\,\mathcal Z_{\mathfrak t\wedge n}=\mathfrak h(I_0)$。上界：$\mathcal Z\ge0$，在 $\{\mathfrak t\le n\}$ 上 $\mathcal Z_{\mathfrak t}\ge e^{\kappa x}\min\mathfrak h$，所以 $\Pr(\mathfrak t\le n)\le\mathfrak h(I_0)e^{-\kappa x}/\min\mathfrak h$，令 $n\to\infty$。下界：$\mathfrak t$ 之前 $\mathcal Y^{\nu}>-x$，向下的一步恰是 $\ln c$，所以 $\mathcal Y^{\nu}_{\mathfrak t}>-x-\lvert\ln c\rvert$，$\mathcal Z_{\mathfrak t\wedge n}\le\max\mathfrak h\cdot e^{\kappa(x+\lvert\ln c\rvert)}$，有界。由第 1 条，几乎必然 $\mathcal Y^{\nu}_n\to+\infty$，在 $\{\mathfrak t=\infty\}$ 上 $\mathcal Z_n\to0$。由有界收敛，$\mathfrak h(I_0)=\mathbb E[\mathcal Z_{\mathfrak t};\mathfrak t<\infty]\le\Pr(\mathfrak t<\infty)\max\mathfrak h\cdot e^{\kappa x}c^{-\kappa}$。两个界里的 $\mathfrak h(I_0)/\min\mathfrak h$ 与 $\max\mathfrak h/\mathfrak h(I_0)$ 都不超过 $\mathfrak C_\nu$。

第 5 条：凸、$\mathcal L_\nu(0)=0$、$\mathcal L_\nu'(0)>0$ 给出 $\mathcal L_\nu(1)>0$；$-1<\vartheta_\nu$ 时 $-1$ 在负零点的左侧，由第 3 条 $\mathcal L_\nu(-1)>0$。

第 6 条：令 $\mathfrak u(1)-\mathfrak u(0)=\tfrac13\ln(c^2/\nu)$。直接验证 $\mathbb E[\,\mathfrak e(I_{n+1})\mid I_n]-\mathfrak d_\nu=\mathfrak u(I_n)-\mathbb E[\,\mathfrak u(I_{n+1})\mid I_n]$（$I_n=1$ 时两边都是 $\tfrac16\ln(c^2/\nu)$，$I_n=0$ 时都是 $-\tfrac1{12}\ln(c^2/\nu)$），所以 $\mathcal Y^{\nu}_n-n\mathfrak d_\nu+\mathfrak u(I_n)-\mathfrak u(I_0)$ 是鞅。在 $\mathfrak t_x\wedge n$ 处取期望：$\mathcal Y^{\nu}_{\mathfrak t_x\wedge n}<x+\ln(\nu/c)$，$\mathfrak u$ 的差有界，所以 $\mathfrak d_\nu\mathbb E(\mathfrak t_x\wedge n)$ 有界，$\mathbb E\,\mathfrak t_x<\infty$；又 $\lvert\mathcal Y^{\nu}_{\mathfrak t_x\wedge n}\rvert\le x+\ln(\nu/c)+\lvert\ln c\rvert\,\mathfrak t_x$，由控制收敛得 $\mathbb E\,\mathcal Y^{\nu}_{\mathfrak t_x}=\mathfrak d_\nu\mathbb E\,\mathfrak t_x-\mathbb E[\mathfrak u(I_{\mathfrak t_x})-\mathfrak u(I_0)]$。最后一步是向上的，$I_{\mathfrak t_x}=0$，所以 $\mathfrak u(I_{\mathfrak t_x})-\mathfrak u(I_0)=-I_0\bigl(\mathfrak u(1)-\mathfrak u(0)\bigr)=\tfrac13I_0\ln(\nu/c^2)$。

第 7 条：把 $\ln c=-\eta-\tfrac12\eta^2-\tfrac13\eta^3-\cdots$ 与 $\ln\nu_0=\ln(1-\tfrac12\eta)$ 代入第 1、2 条的式子展开。零点：方程的左边是 $-\tfrac1{16}\eta^2\vartheta(1+5\vartheta)+\tfrac1{16}\eta^3\vartheta(\vartheta^2-6\vartheta-1)+O(\eta^4)$；令 $\vartheta=-\tfrac15+a_1\eta$，$\eta^3$ 的系数是 $\tfrac1{16}\bigl(a_1-\tfrac6{125}\bigr)$，所以 $a_1=\tfrac6{125}$，下一阶同样求出。$\eta=0$ 时 $\mathfrak T_\vartheta$ 就是转移矩阵，本征值 $1$ 是单重的，所以 $\mathfrak r$ 在 $\eta=0$ 附近是 $(\eta,\vartheta)$ 的解析函数，余项对有界的 $\vartheta$ 一致。

## 夹住通道里的乘积

**夹逼（手工推导）。** 在下面三种情形里，对每一条门序列、每一个 $n$，

$$
\mathcal Y^{\nu_-}_n\ \le\ \mathcal X_n-\mathcal X_0\ \le\ \mathcal Y^{\nu_+}_n ,
$$

两边的游动用同一条行的序列，$\nu_\pm$ 按各情形取。

1. 区域 $\mathcal R$。设 $c>c_2$，$\xi_0$ 与 $\mathcal R$ 同 J.5「从顶点到根的通道」第 8 条，$\nu_\pm=\nu_\pm(\xi_0)$，态在 $\mathcal R$ 里、$w_0\ne0$、$\alpha_0\ne0$，$\mathcal X_n=\ln\lvert\alpha_n/w_n\rvert$。这就是那里写出的不等式，取了对数。
2. 顶点一端的线性化。设 $0.6\le c<1$，$p_0\ge x_+$，$\nu_\pm$ 同 J.5「顶点族的横向」（即 $\nu_\pm(x_+)$）。记 $(\alpha_n,\beta_n)$ 为那里从 $v_+$ 出发的横向扰动 $n$ 拍之后在 $v_\pm$ 下的分量（含标量因子，$\alpha_0=1$、$\beta_0=0$），$\mathcal X_n=\ln(\lvert\alpha_n\rvert/p_n)$；这是通道的 $\ln\lvert\alpha/w\rvert$ 在顶点一端的线性化（那里 $\lvert w\rvert=p$）。那里的横向长度 $\ell_n$ 满足 $\bigl\lvert\ln\ell_n-(\mathcal X_n-\mathcal X_0)\bigr\rvert\le\ln(1/x_+)+\tfrac12\ln\bigl(1+\varsigma_*^2\bigr)$。
3. 根一端。设 $\varkappa(c\xi_{\mathrm r})<c$（$c$ 大于约 $0.579$），$\nu_\pm=\nu_\pm(\xi_{\mathrm r})$。底轨道在第 $k$ 列的根标架上，从 $T=[0,r_*]^3$ 里出发（$r$ 坐标同 J.5「根标架旁的同步」），且 $\lvert\beta_0\rvert\le\varsigma_*(\xi_{\mathrm r})\lvert\alpha_0\rvert$；纯的根态（$m=(1,1,1)$，$\beta_0=0$）在内。这里 $w=0$，把 $\mathcal X_n-\mathcal X_0$ 记为前 $n$ 拍的 $\ln f_j$ 之和；由通道第 5 条它等于 $-\ln M_a^{+}(n)+\ln(\alpha_n/\alpha_0)$，并且 $\xi_{\mathrm r}\le\alpha_n/\alpha_0\le1/\xi_{\mathrm r}$，所以

   $$
   \mathcal Y^{\nu_-}_n-\ln\frac1{\xi_{\mathrm r}}\ \le\ -\ln M_a^{+}(n)\ \le\ \mathcal Y^{\nu_+}_n+\ln\frac1{\xi_{\mathrm r}} .
   $$

这里 $M_a^{+}(n)$ 的下标从 $1$ 起算：$M_a^{+}(n)=(\alpha_n/\alpha_0)\prod_{j=1}^{n}f_j^{-1}$，与 J.5 写的 $\prod_{j<n}$ 只是记法不同。

证明。三种情形都只用到：$\mathcal X_j-\mathcal X_{j-1}=\ln f_j$；当拍是第 $a$ 行时 $f_j=c$；否则 $f_j=\bigl((1+c)\pm(1-c)\beta/\alpha\bigr)/2c$（$\beta/\alpha$ 取这一拍之前的态），只要 $\lvert\beta/\alpha\rvert\le\varsigma_*$，它就在 $\nu_-/c$ 与 $\nu_+/c$ 之间。情形 1 是 J.5 通道第 8 条的结论。情形 2：J.5「顶点族的横向」第 2 至 4 条的证明里，去掉标量 $(p_n/p_0)c^{2n_a-n}$ 之后，第 $a$ 行当拍时 $\lvert\alpha\rvert$ 不变，否则乘以 $\tfrac12\bigl((1+c)\pm(1-c)\beta/\alpha\bigr)$，并且一切 $\lvert\beta_n/\alpha_n\rvert\le\varsigma_*$；所以 $\ln\lvert\alpha_n\rvert-\ln(p_n/p_0)=n_a\ln c+\sum\ln\bigl(\tfrac12((1+c)\pm(1-c)\beta/\alpha)/c\bigr)$，后一个和取遍不是第 $a$ 行的拍，这正是 $\ln f$ 之和。$\ell_n$ 在 $\lvert\alpha_n\rvert$ 与 $\lvert\alpha_n\rvert\sqrt{1+\varsigma_*^2}$ 之间，$p_n,p_0\in[x_+,1]$。情形 3：J.5「根标架旁的同步」第 2 条，$\varkappa(c\xi_{\mathrm r})<c$ 时 $c>9-6\sqrt2$，$r_*<\tfrac12$，$T$ 在正区里且不变；在 $T$ 里每个模在 $\xi_{\mathrm r}$ 与 $1$ 之间（模对自己的比递增、对另两个递减）。由「从顶点到根的通道」第 5 条，$\xi=m_a$、$\lvert\alpha\rvert=\tfrac12(m_b+m_{\bar b})\in[\xi_{\mathrm r},1]$，符号不变；$y=d_a\xi\ge c\xi_{\mathrm r}$，$\varkappa(y)\le\varkappa(c\xi_{\mathrm r})$。由通道第 3 条，$\lvert\beta'/\alpha'\rvert$ 不超过 $\varkappa(y)\lvert\beta/\alpha\rvert$ 或 $\varkappa(y)\varphi(\lvert\beta/\alpha\rvert)$，$\varphi$ 递增，$\varkappa(c\xi_{\mathrm r})\varphi(\varsigma_*)=\varsigma_*<1$，所以 $\lvert\beta/\alpha\rvert\le\varsigma_*$ 对每一拍成立。代入 $M_a^{+}$ 的式子即得。

**推论（手工推导）。** 记 $\kappa_\pm=\lvert\vartheta_{\nu_\pm}\rvert$。推论要用 $\nu_->\sqrt c$：情形 1 由通道第 8 条的第二个条件，情形 2 由「顶点族的横向」第 1 条，情形 3 要 $c>c_{\mathrm r}\approx0.6692$（通道第 5 条）。在此之下第一节的结论对 $\nu_\pm$ 都适用。

1. 回摆的概率。在情形 1 与 2 里，对每个 $x>0$ 与每个 $a_0$，

   $$
   \frac{c^{\kappa_+}}{\mathfrak C_{\nu_+}}\,e^{-\kappa_+x}\ \le\ \Pr\Bigl(\inf_{n\ge0}(\mathcal X_n-\mathcal X_0)\le-x\Bigr)\ \le\ \mathfrak C_{\nu_-}\,e^{-\kappa_-x}.
   $$

   即：$\lvert\alpha/w\rvert$ 曾经退回到出发值的 $1/K$ 以下的概率在 $K^{-\kappa_+}$ 与 $K^{-\kappa_-}$ 的常数倍之间。$\nu$ 越大，漂移越大，回摆越难，所以较慢衰减的上界来自 $\nu_-$。数值（第一节第 3、4 条的式子）：

   | 情形 | $c$ | $\nu_-$ | $\nu_+$ | $\kappa_-$ | $\kappa_+$ | $\mathfrak C_{\nu_-}$ | $\mathfrak C_{\nu_+}$ |
   | --- | --- | --- | --- | --- | --- | --- | --- |
   | 区域 $\mathcal R$ | $0.8$ | $0.89833$ | $0.90167$ | $0.1349$ | $0.2423$ | $1.0155$ | $1.0286$ |
   | 区域 $\mathcal R$ | $0.9$ | $0.949844$ | $0.950156$ | $0.1724$ | $0.2174$ | $1.0092$ | $1.0117$ |
   | 顶点一端 | $0.8$ | $0.89850$ | $0.90150$ | $0.1404$ | $0.2371$ | $1.0162$ | $1.0279$ |
   | 顶点一端 | $0.9$ | $0.949849$ | $0.950151$ | $0.1732$ | $0.2167$ | $1.0093$ | $1.0117$ |
   | 根一端 | $0.8$ | $0.89814$ | $0.90186$ | $0.1286$ | $0.2481$ | $1.0148$ | $1.0293$ |
   | 根一端 | $0.9$ | $0.949835$ | $0.950165$ | $0.1712$ | $0.2186$ | $1.0092$ | $1.0118$ |

   区域 $\mathcal R$ 用 $\mathcal Q$ 在 $(0,1]$ 里最大的根作 $\xi_0$（$c=0.8$ 时 $0.9616$，$c=0.9$ 时 $0.9934$）。两个指数之间的差来自 $\varsigma_*$ 的粗的界：$\nu_+-\nu_-=(1-c)\varsigma_*=O(\eta^3)$，而漂移是 $O(\eta^2)$，所以 $\kappa_\pm$ 只差 $O(\eta)$ 的相对量。下一节在两端把指数定为一个数 $\kappa_\circ$，并展开到 $O(\eta^2)$。
2. 根一端的放大。在情形 3 里，对每个 $K>1$，

   $$
   \frac{c^{\kappa_+}\xi_{\mathrm r}^{\kappa_+}}{\mathfrak C_{\nu_+}}\,K^{-\kappa_+}\ \le\ \Pr\Bigl(\sup_{n\ge0}M_a^{+}(n)\ge K\Bigr)\ \le\ \frac{\mathfrak C_{\nu_-}}{\xi_{\mathrm r}^{\kappa_-}}\,K^{-\kappa_-}.
   $$

   这是 J.5「根标架旁的同步」第 5 条（“这种稳定不是对每一条门序列的”）的定量版本：那里说单独一行的 $M_a^{+}$ 没有一致的上界，这里说横向偏离被放大 $K$ 倍的概率只按 $K$ 的一个小的负幂衰减，下一节对 $0.55\le c<1$ 与从 J.5「根标架旁的同步」第 3 条的立方体 $[0,\rho_1]^3$ 出发的底轨道证明这个幂恰为 $-\kappa_\circ$，$\kappa_\circ=\tfrac15+\tfrac1{500}\eta+O(\eta^2)$。
3. 平均与典型。在情形 1 里，$\tfrac1n\ln\mathbb E\lvert\alpha_n/w_n\rvert$ 的上下极限在 $\mathcal L_{\nu_-}(1)$ 与 $\mathcal L_{\nu_+}(1)$ 之间，$\tfrac1n\ln\mathbb E\lvert w_n/\alpha_n\rvert$ 的在 $\mathcal L_{\nu_+}(-1)$ 与 $\mathcal L_{\nu_-}(-1)$ 之间；$\kappa_+<1$ 时（表中各行都是如此）四个数都为正：两个方向的平均都按指数增长，尽管几乎必然 $w_n/\alpha_n\to0$（J.5 通道第 8 条）。情形 3 里，$\tfrac1n\ln\mathbb E\,M_a^{+}(n)$ 的上下极限在 $\mathcal L_{\nu_+}(-1)$ 与 $\mathcal L_{\nu_-}(-1)$ 之间，首项都是 $\tfrac13\eta^2$（$c=0.8$ 时区间约为 $[0.0178,\,0.0200]$），尽管几乎必然 $M_a^{+}(n)\to0$，速率是 $\gamma_c=\tfrac1{12}\eta^2+O(\eta^3)$（J.5「根标架旁的同步」第 4 条，$0.55\le c<1$；$c=0.8$ 时约 $0.0044$）。
4. 通过所需的拍数。记 $\mathfrak t_x$ 为 $\mathcal X_n-\mathcal X_0\ge x$ 的第一拍。在情形 1 与 2 里，

   $$
   \frac{x}{\mathfrak d_{\nu_+}}\ \le\ \mathbb E\,\mathfrak t_x\ \le\ \frac{x+\ln(\nu_-/c)+\tfrac13\ln(\nu_-/c^2)}{\mathfrak d_{\nu_-}} .
   $$

证明。第 1 条：由夹逼，$\{\inf_n\mathcal Y^{\nu_+}_n\le-x\}\subset\{\inf_n(\mathcal X_n-\mathcal X_0)\le-x\}\subset\{\inf_n\mathcal Y^{\nu_-}_n\le-x\}$，代入第一节第 4 条。第 2 条：$\sup_nM_a^{+}(n)\ge K$ 就是 $\inf_n\bigl(-\ln M_a^{+}(n)\bigr)\le-\ln K$；由情形 3 的不等式，它推出 $\inf_n\mathcal Y^{\nu_-}_n\le-\ln(K\xi_{\mathrm r})$，又被 $\inf_n\mathcal Y^{\nu_+}_n\le-\ln(K/\xi_{\mathrm r})$ 推出；$K\xi_{\mathrm r}\le1$ 时上界大于一，不必证。第 3 条：$e^{\mathcal Y^{\nu_-}_n}\le\lvert\alpha_n/w_n\rvert/\lvert\alpha_0/w_0\rvert\le e^{\mathcal Y^{\nu_+}_n}$，取期望，用第一节第 2 条；倒数同理；$\xi_{\mathrm r}e^{-\mathcal Y^{\nu_+}_n}\le M_a^{+}(n)\le\xi_{\mathrm r}^{-1}e^{-\mathcal Y^{\nu_-}_n}$。$\mathcal L_{\nu_\pm}(-1)$ 的首项：$\nu_\pm-\nu_0=O(\eta^3)$，由第一节第 7 条。第 4 条：由夹逼，$\mathcal Y^{\nu_+}$ 到达 $x$ 不晚于 $\mathcal X-\mathcal X_0$，后者不晚于 $\mathcal Y^{\nu_-}$；代入第一节第 6 条，$\mathbb E\,\mathcal Y_{\mathfrak t_x}\ge x$、$\tfrac13I_0\ln(\nu_+/c^2)\ge0$ 给出下界，$\mathbb E\,\mathcal Y_{\mathfrak t_x}<x+\ln(\nu_-/c)$、$I_0\le1$ 给出上界。

**解释，不是定理。** 在区域 $\mathcal R$ 里，拍数的起伏：按游动的中心极限定理的启发，$\mathfrak t_x$ 的方差约为 $\mathfrak v x/\mathfrak d^3$，标准差与均值之比约为 $\sqrt{\mathfrak v/(\mathfrak d\,x)}\approx\sqrt{10/x}$。在通道的两端这已是定理（下一节「两端的首达拍数」），比里的常数是 $\mathfrak v_\circ/\mathfrak d_\circ=10-\tfrac56\eta+O(\eta^2)$。所以行程 $x$ 不比 $10$ 大得多时（振幅之比不比 $e^{10}\approx2\times10^4$ 大得多），所需的拍数的起伏与它本身一样大。数值见最后一节。

## 两端的指数：五分之一

上面的两个指数 $\kappa_\pm$ 只差 $O(\eta)$ 的相对量，因为 $\beta/\alpha$ 只被粗地夹在 $[-\varsigma_*,\varsigma_*]$ 里。在两端，$\beta/\alpha$ 到 $O(\eta^3)$ 是由上一拍的行定出的，这把指数定到 $O(\eta^2)$。不止于此：在两端，步长是当拍的行与一个一致压缩的“底”的函数，$\mathcal V_n$ 是一条马尔可夫加性的游动，所以矩函数的极限存在，回摆的指数恰是一个数 $\kappa_\circ$，首达拍数服从中心极限定理。

**两端的步长（手工推导）。** 顶点一端取情形 2，根一端取情形 3。下面的 $O(\cdot)$ 指 $c\to1$，常数对一切门序列一致：

1. 从第二拍起，这一拍之前的 $\beta/\alpha$ 满足：上一拍是第 $b$ 行时为 $\tfrac14\eta^2+O(\eta^3)$，是第 $\bar b$ 行时为 $-\tfrac14\eta^2+O(\eta^3)$，是第 $a$ 行时为 $O(\eta^4)$。
2. 于是从第二拍起，记 $\mathfrak s_j=+1$（第 $j$ 拍是第 $b$ 行）或 $-1$（是第 $\bar b$ 行），不是第 $a$ 行的拍的步长是

   $$
   \ln f_j=\ln\frac{\nu_0}c+\tfrac18\eta^3\,\mathfrak s_j\mathfrak s_{j-1}\,[\,a_{j-1}\ne a\,]+O(\eta^4),
   $$

   只依赖相邻两拍的行；$[\,\cdot\,]$ 在条件成立时为一，否则为零。

证明。第 1 条，顶点一端：由 J.5 结论 5 第 3 条，$p\in[x_+,1]$，而 $c\,x_+=\tfrac13\bigl(c+\sqrt{c^2+6c-3}\bigr)=1-\eta+O(\eta^2)$，所以 $1-p=O(\eta^2)$，$\varkappa(p)=O(\eta^2)$，$\varkappa(cp)=\tfrac12\eta+O(\eta^2)$；又 $\lvert\beta/\alpha\rvert\le\varsigma_*=O(\eta^2)$（「顶点族的横向」第 4 条）。由通道第 3 条的递推，第 $a$ 行当拍时 $\beta'/\alpha'=\varkappa(p)\beta/\alpha=O(\eta^4)$；第 $b$ 行（取 $+$）或 $\bar b$ 行（取 $-$）当拍时

$$
\frac{\beta'}{\alpha'}=\varkappa(cp)\,\frac{\pm(1-c)+(1+c)\beta/\alpha}{(1+c)\pm(1-c)\beta/\alpha}=\Bigl(\tfrac12\eta+O(\eta^2)\Bigr)\Bigl(\pm\tfrac12\eta+O(\eta^2)\Bigr)=\pm\tfrac14\eta^2+O(\eta^3).
$$

根一端：由通道第 5 条，$\beta/\alpha=(m_b-m_{\bar b})/(m_b+m_{\bar b})$；代入 J.5「根标架旁的同步」里 $m_l=(1+r_l-r_{l'}-r_{l''})/(1+r_1+r_2+r_3)$，得 $\beta/\alpha=(r_b-r_{\bar b})/(1-r_a)$。在 $T$ 里 $r_*=s_*^2=\tfrac14\eta^2+O(\eta^3)$；当拍是第 $l$ 行的一拍之后，$r_l'=g(r_l)=\bigl(\tfrac12\eta+O(\eta^2)\bigr)^2=\tfrac14\eta^2+O(\eta^3)$，另两个比不超过 $4r_*^2/(1+c)^2=O(\eta^4)$（那里第 1、2、7 条）。所以上一拍是 $b$ 时 $\beta/\alpha=\tfrac14\eta^2+O(\eta^3)$，是 $\bar b$ 时为 $-\tfrac14\eta^2+O(\eta^3)$，是 $a$ 时分子是 $O(\eta^4)$。第 2 条：$\ln f_j=\ln\tfrac{\nu_0}c+\ln\bigl(1+\mathfrak s_j\tfrac{1-c}{1+c}\,\beta/\alpha\bigr)$，$\tfrac{1-c}{1+c}=\tfrac12\eta+O(\eta^2)$，$\beta/\alpha=O(\eta^2)$，所以它是 $\ln\tfrac{\nu_0}c+\tfrac12\eta\,\mathfrak s_j\,\beta/\alpha+O(\eta^4)$，代入第 1 条。

**两端的底（手工推导）。** 在两端，步长只依赖当拍的行与一个“底”的态，而底每拍都被一致压缩；于是 $\mathcal V_n$ 是一条马尔可夫加性的游动。设定如下。

根一端：设 $0.55\le c<1$，$\rho_1$ 同 J.5「根标架旁的同步」第 3 条（$r_*<\rho_1<\tfrac12$，$q(\rho_1)<1$）。底空间 $\mathfrak B=[0,\rho_1]^3$，底的态 $\mathfrak g_n$ 是第 $n$ 拍之后根标架上的三个比 $r$，$\mathfrak g_n=F_{a_n}(\mathfrak g_{n-1})$；步长 $\mathfrak f(r,a)=\ln c$，$\mathfrak f(r,b)$、$\mathfrak f(r,\bar b)$ 是 $\ln\bigl(((1+c)\pm(1-c)\,\beta/\alpha)/2c\bigr)$，$\beta/\alpha=(r_b-r_{\bar b})/(1-r_a)$（「两端的步长」的证明）。$[0,r_*]^3$ 与纯的根态都在 $\mathfrak B$ 里。

顶点一端：设 $0.6\le c<1$。底空间 $\mathfrak B=[x_+,1]\times[-\varsigma_*,\varsigma_*]$，底的态 $\mathfrak g_n=(p_n,\varsigma_n)$，$\varsigma=\beta/\alpha$ 带符号；一拍是 $p'=\Psi(d_ap)$ 与「顶点族的横向」证明里 $\beta/\alpha$ 的递推；步长 $\mathfrak f(\mathfrak g,a)=\ln c$，否则是 $\ln\bigl(((1+c)\pm(1-c)\varsigma)/2c\bigr)$。情形 2 的出发点（$p_0\ge x_+$，$\varsigma_0=0$）在 $\mathfrak B$ 里。

两端都记 $\mathcal V_n=\sum_{j=1}^{n}\mathfrak f(\mathfrak g_{j-1},a_j)$，即前 $n$ 拍的 $\ln f_j$ 之和：顶点一端它就是 $\mathcal X_n-\mathcal X_0$，根一端它与 $-\ln M_a^{+}(n)$ 只差 $\ln(\alpha_n/\alpha_0)$（情形 3）。$(a_n,\mathfrak g_n)$ 是一条马尔可夫链，“出发的态”指 $(a_0,\mathfrak g_0)\in\{1,2,3\}\times\mathfrak B$。下面各条在两端的设定下都成立：

1. 压缩。每一种当拍的行的一拍把 $\mathfrak B$ 映入自身，利普希茨常数不超过某个 $\mathfrak k<1$：根一端用上确界范数，$\mathfrak k=q(\rho_1)$；顶点一端用 $\lvert\Delta\varsigma\rvert+C_4\lvert\Delta p\rvert$，$C_4=8$，$\mathfrak k<0.92$。$\mathfrak f(\cdot,b)$ 有界、利普希茨（常数记为 $\mathfrak l$）；不是第 $a$ 行的拍的步长都为正，向下的一步只有 $\ln c$。
2. 矩函数的极限。对每个实数 $\vartheta$，令 $\mathfrak D_\vartheta=2\exp\bigl(\lvert\vartheta\rvert(2\sup\lvert\mathfrak f\rvert+\mathfrak l\operatorname{diam}\mathfrak B/(1-\mathfrak k))\bigr)$。有一个数 $\mathcal L_\circ(\vartheta)$，使对每个出发的态与每个 $n$，

   $$
   \mathfrak D_\vartheta^{-1}\,e^{n\mathcal L_\circ(\vartheta)}\ \le\ \mathbb E\bigl[e^{\vartheta\mathcal V_n}\mathrel{\big|}a_0,\mathfrak g_0\bigr]\ \le\ \mathfrak D_\vartheta\,e^{n\mathcal L_\circ(\vartheta)} .
   $$

   所以 $\tfrac1n\ln\mathbb E\,e^{\vartheta\mathcal V_n}\to\mathcal L_\circ(\vartheta)$，对出发的态一致，极限与出发的态无关。
3. 漂移。$\mathcal L_\circ$ 是凸函数，$\mathcal L_\circ(0)=0$，在 $0$ 处可导，$\mathcal L_\circ'(0)=\mathfrak d_\circ$；从每个出发的态，几乎必然 $\mathcal V_n/n\to\mathfrak d_\circ$，并且 $\mathfrak d_\circ>0$。根一端 $\mathfrak d_\circ=\gamma_c$；顶点一端 $\mathfrak d_\circ$ 是情形 2 的 $\tfrac1n\ln\ell_n$ 的几乎必然的极限，在 $\delta_-$ 与 $\delta_+$ 之间，与「顶点族的横向」第 4 条的值相差 $O(\eta^5)$。
4. 零点。$\mathcal L_\circ(\vartheta)\ge\vartheta\ln c-\ln2$。$\mathcal L_\circ$ 恰有一个负的零点 $\vartheta_\circ$，在 $(\vartheta_\circ,0)$ 上为负，在 $(-\infty,\vartheta_\circ)$ 与 $(0,\infty)$ 上为正。记 $\kappa_\circ=\lvert\vartheta_\circ\rvert$。
5. 根一端的 $M_a^{+}$。在 $\mathfrak B$ 上 $\lvert\alpha\rvert=\tfrac12(m_b+m_{\bar b})$ 在 $(1-2\rho_1)/(1+2\rho_1)$ 与 $1$ 之间，所以 $\bigl\lvert-\ln M_a^{+}(n)-\mathcal V_n\bigr\rvert\le\ln\frac{1+2\rho_1}{1-2\rho_1}$；$\ln M_a^{+}(n)$ 的矩函数的极限是 $\mathcal L_\circ(-\vartheta)$，它的正零点是 $\kappa_\circ$。

证明。第 1 条，根一端：J.5「根标架旁的同步」第 2 条 (b) 与第 3 条（$\rho_1<\tfrac12<\tfrac14(1+c)^2$）。在 $\mathfrak B$ 上 $1-r_a>\tfrac12$，$\lvert\beta/\alpha\rvert\le\rho_1/(1-\rho_1)<1$，所以非 $a$ 行的步长里对数的自变量在 $1$ 与 $(1+c)/c$ 之间，$\mathfrak f$ 有界、利普希茨，且非 $a$ 行的步长为正。顶点一端：$p\ge x_+$ 与 $\lvert\varsigma\rvert\le\varsigma_*$ 都不变（J.5 结论 5 第 3 条，「顶点族的横向」第 2 至 4 条的证明）；沿 $p$ 每拍至多乘以 $\tfrac{40}{49}$（那里第 5 条）；固定 $p$ 时 $\varsigma$ 的一拍的导数是 $\varkappa(y)$ 或 $4c\,\varkappa(y)/\bigl((1+c)\pm(1-c)\varsigma\bigr)^2$，而 $\varkappa(y)\le\bar\varkappa<\sqrt c/(1+\sqrt c+c)<\tfrac13$、$(1+c)-(1-c)\varsigma_*>2\sqrt c$（那里第 1 条及其证明），所以它不超过 $\bar\varkappa<\tfrac13$。固定 $\varsigma$ 时，$\lvert\varkappa'\rvert\le2$，$\lvert\varsigma\rvert$ 与 $\lvert\varsigma'\rvert/\varkappa(y)$ 都不超过 $\varphi(\varsigma_*)\le\varphi(\varsigma_0)=\varsigma_0(1+\sqrt c+c)/\sqrt c$，后者随 $c$ 递减，$c=0.6$ 时约为 $0.39$；所以 $\varsigma'$ 对 $p$ 的导数的绝对值不超过 $2\varphi(\varsigma_0)<0.8$。取 $C_4=8$，得 $\mathfrak k\le\max\{\tfrac13,\ \tfrac{40}{49}+0.1\}<0.92$，与 $\eta$ 无关。步长对 $\varsigma$ 的导数不超过 $(1-c)/(2\sqrt c)$；非 $a$ 行的步长不小于 $\ln(\nu_-/c)>0$（那里第 1 条，$\nu_->\sqrt c>c$）。

第 2 条：同一条行的序列下，从 $\mathfrak g$ 与 $\mathfrak g'$ 出发的两条底轨道在 $k$ 拍之后相距不超过初始距离的 $\mathfrak k^k$ 倍，所以两个 $\mathcal V_n$ 相差不超过 $\mathfrak l\lvert\mathfrak g-\mathfrak g'\rvert/(1-\mathfrak k)$。把 $\mathbb E[e^{\vartheta\mathcal V_n}\mid a_0,\mathfrak g_0]$ 按第一拍的行 $a_1$ 展开：转移概率之比 $\mathfrak p(a_0,a_1)/\mathfrak p(a_0',a_1)\le2$，第一步的 $e^{\vartheta\mathfrak f}$ 之比不超过 $e^{2\lvert\vartheta\rvert\sup\lvert\mathfrak f\rvert}$，其后是从同一行、两个底的态出发的 $n-1$ 拍，期望之比不超过 $e^{\lvert\vartheta\rvert\mathfrak l\operatorname{diam}\mathfrak B/(1-\mathfrak k)}$。所以对任意两个出发的态，两个期望之比不超过 $\mathfrak D_\vartheta$。记 $\overline S_n$、$\underline S_n$ 为这个期望对出发的态的上、下确界。由马尔可夫性，$\overline S_{n+m}\le\overline S_n\overline S_m$，$\underline S_{n+m}\ge\underline S_n\underline S_m$；由 Fekete 引理（文献结果），$\tfrac1n\ln\overline S_n$ 收敛到它的下确界，$\tfrac1n\ln\underline S_n$ 收敛到它的上确界；又 $\overline S_n\le\mathfrak D_\vartheta\underline S_n$，两个极限相等，记为 $\mathcal L_\circ(\vartheta)$，于是 $e^{n\mathcal L_\circ}\le\overline S_n\le\mathfrak D_\vartheta\underline S_n\le\mathfrak D_\vartheta e^{n\mathcal L_\circ}$。

第 3 条：凸性由赫尔德不等式。先说忘记出发的态：$\mathfrak p(x,y)=\tfrac34\cdot\tfrac13+\tfrac14[x=y]$，所以两条行的链可以每拍以概率 $\tfrac34$ 抽同一行、此后一致，$m$ 拍后仍不一致的概率不超过 $4^{-m}$；一致之后两个底的态按 $\mathfrak k$ 收缩。于是对 $\{1,2,3\}\times\mathfrak B$ 上有界、对底的态利普希茨的函数 $h$，$\mathbb E[h(a_m,\mathfrak g_m)\mid a_0,\mathfrak g_0]$ 随出发的态的起伏不超过 $C_h(m+1)\lambda^m$，$\lambda=\max\{\mathfrak k,\tfrac14\}$；由此平稳分布 $\pi$ 存在且唯一。记 $\bar{\mathfrak f}(a,\mathfrak g)=\mathbb E[\mathfrak f(\mathfrak g_0,a_1)\mid a_0=a,\mathfrak g_0=\mathfrak g]$，$\mathfrak d_\circ=\pi(\bar{\mathfrak f})$，$\mathfrak w=\sum_{m\ge0}\mathbb E[\bar{\mathfrak f}(a_m,\mathfrak g_m)-\mathfrak d_\circ\mid a_0,\mathfrak g_0]$：级数一致收敛，$\mathfrak w$ 有界、对底的态利普希茨，满足泊松方程 $\bar{\mathfrak f}-\mathfrak d_\circ=\mathfrak w-\mathbb E[\mathfrak w(a_1,\mathfrak g_1)\mid a_0,\mathfrak g_0]$。于是 $\mathcal V_n-n\mathfrak d_\circ=\mathcal M_n+\mathfrak w(a_0,\mathfrak g_0)-\mathfrak w(a_n,\mathfrak g_n)$，$\mathcal M_n$ 是鞅，增量 $\mathfrak f(\mathfrak g_{j-1},a_j)-\mathfrak d_\circ+\mathfrak w(a_j,\mathfrak g_j)-\mathfrak w(a_{j-1},\mathfrak g_{j-1})$ 的绝对值不超过一个常数 $C_6$。由 Azuma–Hoeffding 不等式（文献结果），$\mathbb E\,e^{\vartheta\mathcal M_n}\le e^{n\vartheta^2C_6^2/2}$，所以 $\mathcal L_\circ(\vartheta)\le\mathfrak d_\circ\vartheta+\tfrac12C_6^2\vartheta^2$；由詹森不等式 $\mathbb E\,e^{\vartheta\mathcal V_n}\ge e^{\vartheta\mathbb E\mathcal V_n}$，而 $\mathbb E\,\mathcal V_n-n\mathfrak d_\circ$ 有界，所以 $\mathcal L_\circ(\vartheta)\ge\mathfrak d_\circ\vartheta$。两个界在 $0$ 处相切，所以 $\mathcal L_\circ'(0)=\mathfrak d_\circ$。增量有界的鞅满足 $\mathcal M_n/n\to0$（鞅的强大数律，文献结果），所以几乎必然 $\mathcal V_n/n\to\mathfrak d_\circ$。根一端，$\mathcal V_n$ 与 $-\ln M_a^{+}(n)$ 只差有界量（第 5 条），由 J.5「根标架旁的同步」第 4 条，$\mathfrak d_\circ=\gamma_c>0$；顶点一端，由情形 2，$\mathcal V_n$ 与 $\ln\ell_n$ 只差有界量，「顶点族的横向」第 3、4 条给出所说的范围，$\delta_->0$。

第 4 条：从任何出发的态，前 $n$ 拍都是第 $a$ 行的概率不小于 $\tfrac14\cdot2^{-(n-1)}$，那时 $\mathcal V_n=n\ln c$，取对数即得下界；它在 $\vartheta\to-\infty$ 时趋于正无穷。$\mathcal L_\circ$ 凸、$\mathcal L_\circ(0)=0$、$\mathcal L_\circ'(0)>0$，所以在 $(0,\infty)$ 上 $\mathcal L_\circ(\vartheta)\ge\mathfrak d_\circ\vartheta>0$，在 $0$ 的左侧附近为负；凸函数在 $(-\infty,0)$ 上从正无穷降到负值，恰有一个零点，符号如所说。第 5 条：$\xi=m_a$、$\lvert\alpha\rvert=\tfrac12(m_b+m_{\bar b})$（J.5 通道第 5 条），$\mathfrak B$ 里每个模在 $(1-2\rho_1)/(1+2\rho_1)$ 与 $1$ 之间（J.5「根标架旁的同步」第 2 条末句）；恒等式见情形 3。

**矩函数与指数（手工推导，到所写的阶）。** 「两端的底」第 2 条的 $\mathcal L_\circ$ 在两端各有一个。对 $\lvert\vartheta\rvert\le1$ 一致地，

$$
\mathcal L_\circ(\vartheta)\ =\ \mathcal L_{\nu_0}(\vartheta)+\tfrac1{48}\eta^3\vartheta+\lvert\vartheta\rvert\,O(\eta^4),
$$

两端的展开相同。所以在 $[-1,0)$ 上，$\mathcal L_\circ$ 在 $\vartheta<\vartheta_*-C_3\eta^2$ 处为正、在 $\vartheta_*+C_3\eta^2<\vartheta<0$ 处为负（$C_3$ 只依赖于「两端的步长」第 2 条的常数），其中

$$
\vartheta_*=-\Bigl(\tfrac15+\tfrac1{500}\eta\Bigr).
$$

于是负零点 $\vartheta_\circ$ 在 $\vartheta_*$ 的 $O(\eta^2)$ 邻域里，漂移也定到下一阶：

$$
\kappa_\circ=\tfrac15+\tfrac1{500}\eta+O(\eta^2),\qquad \mathfrak d_\circ=\tfrac1{12}\eta^2+\tfrac5{48}\eta^3+O(\eta^4).
$$

根一端的 $\ln M_a^{+}$ 的矩函数是 $\mathcal L_\circ(-\vartheta)$（「两端的底」第 5 条），正的零点是 $\kappa_\circ$。

证明。$\mathcal L_\circ$ 与出发的态无关（「两端的底」第 2 条），所以可以从情形 2、3 的出发集合里取态（它们在 $\mathfrak B$ 里），「两端的步长」适用。把那里第 2 条的余项去掉，得到一条由相邻两拍的行定出步长的游动 $\widetilde{\mathcal V}_n$：第 $a$ 行的拍是 $\ln c$，否则是 $\ln(\nu_0/c)+\varepsilon\,\mathfrak s_j\mathfrak s_{j-1}[a_{j-1}\ne a]$，$\varepsilon=\tfrac18\eta^3$。第一拍之后每拍 $\lvert\ln f_j-\widetilde{\mathfrak e}_j\rvert\le C_1\eta^4$，第一拍差一个有界量，所以 $\mathbb E\,e^{\vartheta\mathcal V_n}$ 与 $\mathbb E\,e^{\vartheta\widetilde{\mathcal V}_n}$ 之比在 $e^{\pm(C_1\lvert\vartheta\rvert\eta^4n+C_2)}$ 之间。$\widetilde{\mathcal V}_n$ 的矩函数是 $3\times3$ 正矩阵 $\mathfrak A(x,y)=\mathfrak p(x,y)e^{\vartheta\widetilde{\mathfrak e}(x,y)}$（$x,y$ 是相邻两拍的行，$\mathfrak p$ 是行的链的转移概率，$\widetilde{\mathfrak e}(x,y)$ 是相应的步长）的较大本征值的对数。$\varepsilon=0$ 时步长只看“是不是第 $a$ 行”，而这个投影本身是第一节的两状态链，所以对数是 $\mathcal L_{\nu_0}(\vartheta)$。对 $\varepsilon$ 求导：较大本征值的对数的导数是 $\vartheta$ 乘以修正项 $\mathfrak s_j\mathfrak s_{j-1}[a_{j-1}\ne a]$ 在倾斜的平稳分布下的均值；$\vartheta$ 有界时倾斜的分布与平稳分布只差 $O(\eta)$，而平稳时这个均值是 $\tfrac23\bigl(\tfrac12-\tfrac14\bigr)=\tfrac16$（上一拍是 $b$ 或 $\bar b$ 的概率是 $\tfrac23$，下一拍同行的概率是 $\tfrac12$、换到另一行的是 $\tfrac14$）。二阶项是 $O(\varepsilon^2)$。所以 $\widetilde{\mathcal L}(\vartheta)=\mathcal L_{\nu_0}(\vartheta)+\tfrac1{48}\eta^3\vartheta+\vartheta\,O(\eta^4)$。零点：用第一节第 7 条的展开，令 $\vartheta=-\tfrac15+a'\eta$。$\eta^2$ 项 $\tfrac1{12}\vartheta(1+5\vartheta)$ 在 $-\tfrac15$ 处为零、导数是 $-\tfrac1{12}$，贡献 $-\tfrac1{12}a'\eta^3$；$\eta^3$ 项 $-\tfrac1{72}\vartheta(11\vartheta^2-35\vartheta-6)$ 在 $-\tfrac15$ 处是 $\tfrac1{250}=\tfrac1{12}\cdot\tfrac6{125}$；修正项是 $\tfrac1{48}\cdot\bigl(-\tfrac15\bigr)$。三者之和为零，$a'=\tfrac6{125}-\tfrac1{20}=-\tfrac1{500}$。不等式里的余项是 $\lvert\vartheta\rvert O(\eta^4)$，而 $\vartheta\mapsto\tfrac1{12}\vartheta(1+5\vartheta)$ 在 $-\tfrac15$ 处的导数不为零，所以变号点离 $\vartheta_*$ 不超过 $O(\eta^2)$。漂移：$\mathcal L_\circ$ 与 $\widetilde{\mathcal L}$ 在 $0$ 处都为零、都可导（「两端的底」第 3 条；$\widetilde{\mathcal L}$ 是正矩阵的单重本征值的对数），两者之差不超过 $C_1\lvert\vartheta\rvert\eta^4$；除以 $\vartheta$ 再令 $\vartheta\to0$，得 $\bigl\lvert\mathfrak d_\circ-\mathfrak d_{\nu_0}-\tfrac1{48}\eta^3\bigr\rvert\le C\eta^4$，再用第一节第 7 条。

读法：零阶模型给出的 $\tfrac6{125}\eta$ 与修正项给出的 $-\tfrac1{20}\eta$ 几乎抵消，所以指数在很大的范围里贴着 $\tfrac15$（下面的数值在 $c=0.7$ 到 $0.99$ 上都在 $0.199$ 与 $0.201$ 之间）。修正项的来源也看得见：上一拍在第 $b$ 行留下 $\beta/\alpha>0$，这一拍若仍是 $b$，$f$ 略大；行在链上倾向于重复，所以平均每拍多出 $\tfrac1{48}\eta^3$ 的漂移。同一个展开说明两端的起伏统计到这一阶相同。

**回摆与爬升的精确指数（手工推导）。** 设定与范围同「两端的底」。这把推论第 1 条（情形 2）与第 2 条里两个指数 $\kappa_\pm$ 的夹逼换成同一个指数 $\kappa_\circ$；根一端的范围也从 $c>c_{\mathrm r}$ 放宽到 $0.55\le c<1$。

1. 本征函数。有一个函数 $\mathfrak H:\{1,2,3\}\times\mathfrak B\to(0,\infty)$，$\max\mathfrak H\le\mathfrak D_{\vartheta_\circ}\min\mathfrak H$，固定行时 $\ln\mathfrak H$ 对底的态利普希茨（常数 $\kappa_\circ\mathfrak l/(1-\mathfrak k)$），满足 $\mathbb E\bigl[e^{\vartheta_\circ\mathfrak f(\mathfrak g_0,a_1)}\mathfrak H(a_1,\mathfrak g_1)\mathrel{\big|}a_0,\mathfrak g_0\bigr]=\mathfrak H(a_0,\mathfrak g_0)$。
2. 回摆的概率。对每个出发的态与每个 $x>0$，

   $$
   c^{\kappa_\circ}\,\frac{\mathfrak H(a_0,\mathfrak g_0)}{\max\mathfrak H}\,e^{-\kappa_\circ x}\ \le\ \Pr\Bigl(\inf_{n\ge0}\mathcal V_n\le-x\mathrel{\Big|}a_0,\mathfrak g_0\Bigr)\ \le\ \frac{\mathfrak H(a_0,\mathfrak g_0)}{\min\mathfrak H}\,e^{-\kappa_\circ x}.
   $$

   顶点一端，这就是 $\lvert\alpha/w\rvert$ 的线性化曾经退回到出发值的 $1/K$ 以下的概率：它在 $K^{-\kappa_\circ}$ 的两个常数倍之间，两个常数之比不超过 $c^{-\kappa_\circ}\mathfrak D_{\vartheta_\circ}$。
3. 根一端的放大。对每个从 $\mathfrak B$ 出发的态（含 $[0,r_*]^3$ 与纯的根态）与每个 $K>1$，

   $$
   c^{\kappa_\circ}\Bigl(\frac{1-2\rho_1}{1+2\rho_1}\Bigr)^{\kappa_\circ}\frac{\mathfrak H(a_0,\mathfrak g_0)}{\max\mathfrak H}\,K^{-\kappa_\circ}\ \le\ \Pr\Bigl(\sup_{n\ge0}M_a^{+}(n)\ge K\Bigr)\ \le\ \Bigl(\frac{1+2\rho_1}{1-2\rho_1}\Bigr)^{\kappa_\circ}\frac{\mathfrak H(a_0,\mathfrak g_0)}{\min\mathfrak H}\,K^{-\kappa_\circ}.
   $$

   所以横向偏离被放大 $K$ 倍的概率恰按 $K^{-\kappa_\circ}$ 衰减：$\ln\Pr/\ln K\to-\kappa_\circ$（$K\to\infty$）。
4. 非格点。对任何实数 $\gamma$ 与 $\delta>0$，有一条底的周期轨道（行按一个有限的序列周期地重复，底的态是相应复合映射在 $\mathfrak B$ 里的不动点），它一个周期的步长之和减去周期乘以 $\gamma$ 不在 $\delta\mathbb Z$ 里。

证明。第 1 条：令 $\mathfrak H_N$ 为 $\mathbb E[e^{\vartheta_\circ\mathcal V_n}\mid a_0,\mathfrak g_0]$ 对 $n=0,\dots,N-1$ 的平均（$\mathcal L_\circ(\vartheta_\circ)=0$）。由「两端的底」第 2 条，它的值在 $\mathfrak D^{-1}_{\vartheta_\circ}$ 与 $\mathfrak D_{\vartheta_\circ}$ 之间，任意两点的值之比不超过 $\mathfrak D_{\vartheta_\circ}$；由那里第 2 条的证明里路径的比较，固定行时 $\ln\mathfrak H_N$ 对底的态一致利普希茨。由 Arzelà–Ascoli 定理（文献结果），有一致收敛的子列，极限记为 $\mathfrak H$。把一拍的倾斜期望作用在 $\mathfrak H_N$ 上，与 $\mathfrak H_N$ 只差 $O(\mathfrak D_{\vartheta_\circ}/N)$；一拍的倾斜期望对上确界范数连续，取极限即得等式。第 2 条：照第一节第 4 条的证明，把 $\mathfrak h(I_n)$ 换成 $\mathfrak H(a_n,\mathfrak g_n)$：$e^{\vartheta_\circ\mathcal V_n}\mathfrak H(a_n,\mathfrak g_n)$ 是正的鞅；向下的一步恰是 $\ln c$（「两端的底」第 1 条），所以首次 $\mathcal V_n\le-x$ 时 $\mathcal V_n>-x-\lvert\ln c\rvert$；几乎必然 $\mathcal V_n\to+\infty$（那里第 3 条）。第 3 条：由「两端的底」第 5 条，$\sup_nM_a^{+}(n)\ge K$ 推出 $\inf_n\mathcal V_n\le-\ln K+\ln\frac{1+2\rho_1}{1-2\rho_1}$，又被 $\inf_n\mathcal V_n\le-\ln K-\ln\frac{1+2\rho_1}{1-2\rho_1}$ 推出，代入第 2 条（$x\le0$ 时上界不小于一，不必证）。第 4 条，根一端：记 $\mathfrak B_+=\{r\in\mathfrak B:r_b\ge r_{\bar b}\}$，$N$ 同 J.5「根标架旁的同步」。当拍是 $a$ 时 $r_b-r_{\bar b}$ 乘以 $4c(r_b+r_{\bar b})/N^2\ge0$；当拍是 $b$ 时，一拍之后 $\sqrt{r_b'}-\sqrt{r_{\bar b}'}$ 与 $(1-c)(1-r_a)+(1+c)(r_b-r_{\bar b})$ 同号，为正。所以 $\mathfrak B_+$ 在 $F_a$、$F_b$ 下不变，$F_b\circ F_a^{\,k}$ 的不动点在 $\mathfrak B_+$ 里；沿这条周期为 $k+1$ 的轨道，$b$ 拍之后 $r_b>r_{\bar b}\ge0$，其后的 $a$ 拍保持严格的不等号，所以 $b$ 拍之前的 $\beta_k=(r_b-r_{\bar b})/(1-r_a)>0$；又由那里第 7 条，$r_b,r_{\bar b}\le\mathcal B^{k}(\rho_1)\to0$，所以 $\beta_k\to0$。若对某个 $\gamma,\delta$，一切周期轨道一个周期的步长之和减去周期乘以 $\gamma$ 都在 $\delta\mathbb Z$ 里：$F_a$ 的不动点（周期 $1$）给出 $\ln c-\gamma\in\delta\mathbb Z$，于是 $\ln\bigl(((1+c)+(1-c)\beta_k)/2c\bigr)-\gamma\in\delta\mathbb Z$ 对一切 $k$ 成立；左边收敛而取无穷多个不同的值，与 $\delta\mathbb Z$ 离散矛盾。顶点一端相同，用 $\varsigma\ge0$ 代替 $r_b\ge r_{\bar b}$：第 $a$ 行的一拍把 $\varsigma$ 乘以 $\varkappa(p)$，$p<1$ 时它为正且不超过 $\bar\varkappa<1$；$b$ 拍把 $\varsigma\ge0$ 送到正数；$b$ 拍之后 $p=\Psi(cp)<1$，$a$ 拍保持 $p<1$。

**两端的首达拍数（手工推导）。** 设定与范围同「两端的底」。记 $\mathfrak t_x$ 为 $\mathcal V_n\ge x$ 的第一拍。

1. 方差。$\mathfrak v_\circ=\lim_{n\to\infty}\operatorname{Var}(\mathcal V_n)/n$ 存在，与出发的态无关，并且 $\mathfrak v_\circ>0$。
2. 均值。有常数 $C_5$，与 $x$、与出发的态无关，使 $\bigl\lvert\mathbb E\,\mathfrak t_x-x/\mathfrak d_\circ\bigr\rvert\le C_5$。
3. 中心极限。$x\to\infty$ 时，对每个出发的态，$(\mathfrak t_x-x/\mathfrak d_\circ)/\sqrt{\mathfrak v_\circ x/\mathfrak d_\circ^3}$ 依分布趋于标准正态分布，并且 $\operatorname{Var}(\mathfrak t_x)/x\to\mathfrak v_\circ/\mathfrak d_\circ^3$。所以标准差与均值之比是 $\sqrt{\mathfrak v_\circ/(\mathfrak d_\circ x)}\,(1+o(1))$。
4. 比里的常数。$\eta\to0$ 时 $\mathfrak v_\circ=\tfrac56\eta^2+\tfrac{35}{36}\eta^3+O(\eta^4)$，与第一节的 $\mathfrak v_{\nu_0}$ 到这一阶相同；于是

   $$
   \frac{\mathfrak v_\circ}{\mathfrak d_\circ}=10-\tfrac56\eta+O(\eta^2).
   $$

   第一节第 7 条的 $\mathfrak v_{\nu_0}/\mathfrak d_{\nu_0}=10+\tfrac53\eta+O(\eta^2)$ 说的是另一条游动：只看“当拍是不是第 $a$ 行”，非 $a$ 行的步长固定为 $\ln(\nu_0/c)$。两端的游动多出「两端的步长」第 2 条的修正项，它使漂移多出 $\tfrac1{48}\eta^3$、方差到 $\eta^3$ 不变，所以 $\eta$ 的系数从 $+\tfrac53$ 变成 $-\tfrac56$；两者的首项都是 $10$，并不矛盾。

证明。第 1 条：沿用「两端的底」第 3 条证明里的 $\mathfrak w$ 与 $\mathcal M_n$。$\mathcal M_n$ 的增量的条件方差是 $(a_{j-1},\mathfrak g_{j-1})$ 的有界、对底的态利普希茨的函数；由那里的遗忘估计，它前 $n$ 项的平均在均方意义下收敛到它在平稳分布下的均值，记为 $\mathfrak v_\circ$；于是 $\operatorname{Var}\mathcal M_n/n\to\mathfrak v_\circ$，而 $\mathcal V_n-n\mathfrak d_\circ-\mathcal M_n$ 有界，所以 $\operatorname{Var}\mathcal V_n/n\to\mathfrak v_\circ$。若 $\mathfrak v_\circ=0$，则鞅的增量在平稳分布的支撑上恒为零；支撑是闭集，含 $F_a$ 的不动点（从支撑里的点出发连续施 $F_a$，每一步的概率不小于 $\tfrac14$）；沿这个不动点，一拍的增量是 $\ln c-\mathfrak d_\circ\ne0$，矛盾。第 2 条：越过量 $\mathcal V_{\mathfrak t_x}-x$ 在 $0$ 与 $\sup\mathfrak f$ 之间；由下面的尾估计 $\mathbb E\,\mathfrak t_x<\infty$，对 $\mathcal V_n-n\mathfrak d_\circ-\mathfrak w(a_0,\mathfrak g_0)+\mathfrak w(a_n,\mathfrak g_n)$ 用可选停止，得 $\mathfrak d_\circ\mathbb E\,\mathfrak t_x=\mathbb E\,\mathcal V_{\mathfrak t_x}-\mathfrak w(a_0,\mathfrak g_0)+\mathbb E\,\mathfrak w(a_{\mathfrak t_x},\mathfrak g_{\mathfrak t_x})$，可取 $C_5=(\sup\mathfrak f+2\sup\lvert\mathfrak w\rvert)/\mathfrak d_\circ$。第 3 条：由鞅中心极限定理（文献结果；增量有界，条件方差的平均依概率收敛），$\mathcal M_n/\sqrt n$ 依分布趋于方差为 $\mathfrak v_\circ$ 的正态分布；几乎必然 $\mathfrak d_\circ\mathfrak t_x/x\to1$（「两端的底」第 3 条）；增量有界的鞅满足 Anscombe 定理（文献结果）的一致连续条件（由 Doob 极大不等式），所以 $\mathcal M_{\mathfrak t_x}/\sqrt{x/\mathfrak d_\circ}$ 有同样的极限；而 $\mathfrak d_\circ\mathfrak t_x-x=-\mathcal M_{\mathfrak t_x}+O(1)$。方差：由 Azuma–Hoeffding 不等式的极大形式（文献结果），$\Pr(\max_{k\le n}\lvert\mathcal M_k\rvert\ge y)\le2e^{-y^2/(2nC_6^2)}$；$\{\mathfrak t_x>n\}\subset\{\mathcal V_n<x\}$，$\{\mathfrak t_x\le n\}\subset\{\max_{k\le n}\mathcal V_k\ge x\}$，取 $n=x/\mathfrak d_\circ\pm s\sqrt x$，得 $\Pr\bigl(\lvert\mathfrak t_x-x/\mathfrak d_\circ\rvert>s\sqrt x\bigr)\le Ce^{-c'\min\{s,s^2\}}$，$C,c'$ 与 $x$ 无关；所以 $(\mathfrak t_x-x/\mathfrak d_\circ)^2/x$ 一致可积，方差与中心极限一起收敛。第 4 条：$\mathfrak v_\circ$ 与出发的态无关，也与 $\rho_1$ 的取法无关；$c$ 接近一时取 $\rho_1=2r_*$，这时 $q(\rho_1)\to0$。$\mathcal V_n-\mathcal Y^{\nu_0}_n$（同一条行的序列）是非 $a$ 行的拍的 $\ln\bigl(1\pm\tfrac{1-c}{1+c}\,\beta/\alpha\bigr)$ 之和；在 $\mathfrak B$ 上每一项的绝对值是 $O(\eta^3)$，对底的态的利普希茨常数是 $O(\eta)$，而 $\operatorname{diam}\mathfrak B=O(\eta^2)$（顶点一端 $1-x_+$ 与 $\varsigma_*$ 都是 $O(\eta^2)$）。由遗忘估计，相隔 $m$ 拍的两项的协方差不超过 $C\eta^6(m+1)\lambda^m$，$\lambda$ 对 $\eta$ 一致小于一（顶点一端由「两端的底」第 1 条的 $C_4=8$、$\mathfrak k<0.92$），所以 $\operatorname{Var}(\mathcal V_n-\mathcal Y^{\nu_0}_n)\le C\eta^6n$。由闵可夫斯基不等式，$\bigl\lvert\sqrt{\mathfrak v_\circ}-\sqrt{\mathfrak v_{\nu_0}}\bigr\rvert=O(\eta^3)$；$\sqrt{\mathfrak v_{\nu_0}}$ 是 $\eta$ 的量级，所以 $\mathfrak v_\circ-\mathfrak v_{\nu_0}=O(\eta^4)$，代入第一节第 7 条。比值：$\bigl(\tfrac56+\tfrac{35}{36}\eta\bigr)/\bigl(\tfrac1{12}+\tfrac5{48}\eta\bigr)=10\bigl(1+\tfrac76\eta\bigr)\bigl(1-\tfrac54\eta\bigr)+O(\eta^2)=10-\tfrac56\eta+O(\eta^2)$，$\mathfrak d_\circ$ 的展开见「矩函数与指数」。

## 读法

**解释，不是定理。** 每条先说哪部分已经证明。

- 五个 $e$ 倍。已经证明的是：在两端，回摆 $e^{x}$ 倍的概率在 $e^{-\kappa_\circ x}$ 的两个常数倍之间，$\kappa_\circ=\tfrac15+\tfrac1{500}\eta+O(\eta^2)$（「回摆与爬升的精确指数」）；区域 $\mathcal R$ 里只有第二节的上下界。“回摆 $e^{x}$ 倍的概率约为 $e^{-x/5}$”取了 $\tfrac15$ 并略去常数，是解释。按它，退回十倍的概率约 $0.63$，退回一千倍约 $0.25$，退回 $10^{10}$ 倍才降到约 $1\%$。
- 与 J.5 的对照。J.5「根标架旁的同步」后的解释用布朗运动的近似得到 $\tfrac15$（漂移的两倍除以方差）；本页在区域 $\mathcal R$ 里把它变成了上下界，在两端变成了一个精确的指数 $\kappa_\circ$ 与它的展开。J.5「一般的初态」的“根标架旁的横向指数与爬升高度”一条里，按 $e^{-\theta x}$ 拟合的 $\theta$ 在 $0.185$ 与 $0.212$ 之间；“全态检验”一条里，$\varepsilon$ 每小两个数量级，逃逸的比例降为原来的 $0.3$ 到 $0.5$ 倍，$100^{-1/5}\approx0.40$。“随机取的叶内 $4\times4$ 初态”一条里非对角部分“间歇地被放大到 $10^{-3}$ 左右后又回落”是 $c=0.4,\ 0.5$ 的现象，不在本页的范围里（本页的结论要 $c\ge0.55$），只是同一种机制。
- 通道的首达拍数。J.5「一般的初态」的“通道”一条：从倾斜角 $\theta=10^{-6}$ 的纯态出发，第一次 $2w^2/\lvert\zeta\rvert^2<10^{-6}$ 的拍数中位数在 $c=0.6,\ 0.7,\ 0.8,\ 0.9$ 是 $587,\ 1401,\ 3422,\ 17756$（各 $100$ 条链）。由通道第 1、8 条，出发时 $\xi=1$、$\lvert w\rvert=\cos2\theta$、$\lvert\alpha\rvert=\sin2\theta$、$\beta=0$，$\mathcal X_0=\ln\tan2\theta\approx\ln(2\times10^{-6})\approx-13.1$；通道里系数的平方和是 $\lvert\zeta\rvert^2=\xi^2+2w^2+2\alpha^2+2\beta^2$，到达时 $\xi$、$\lvert\alpha\rvert$ 都接近一，判据约为 $\lvert w\rvert<1.2\times10^{-3}$，$\mathcal X\approx6.7$。所以行程约 $x\approx20$，$\mathfrak v/\mathfrak d$ 约为 $10$（两端的 $\mathfrak v_\circ/\mathfrak d_\circ$ 在 $c=0.8$ 是 $9.8$），标准差与均值之比约为 $0.7$：一百条链的中位数本身有约百分之十的抽样误差。$c=0.8$ 时上面推论第 4 条给出 $3700\le\mathbb E\,\mathfrak t\le6940$（用区域 $\mathcal R$ 的 $\nu_\pm$，$x=19.9$；判据与 $\mathcal X\ge x$ 只是近似相同），带修正的漂移 $\mathfrak d_{\nu_0}+\tfrac1{48}\eta^3\approx0.00431$ 给出 $x/\mathfrak d\approx4600$；均值大于中位数，因为分布右偏。下一节的数值与这四个中位数相差至多约百分之十三，与抽样误差同一量级。
- 时间尺度。漂移要盖过起伏，行程要远大于 $\mathfrak v/\mathfrak d\approx10$：振幅之比远大于 $e^{10}$ 之前，贴近根标架的轨道回到顶点旁是常事，不是例外。

## 数值（`NUM`）

- 两端的矩函数。对最近 $L$ 拍的行的全部 $3^L$ 种历史建状态，每种历史从固定的态出发按这 $L$ 拍迭代，得到下一拍的步长，组成转移算子，用幂法求较大本征值，二分求零点，方差与漂移用对称差商。根一端从纯的根态 $r=(0,0,0)$ 出发，用 J.5「根标架旁的同步」的 $F_a$ 迭代，步长是 $\ln M_b^{+}$ 的乘子 $\ln\bigl(2d_b(1+\mu_b)/(1+\lvert\mu\rvert^2)\bigr)$；顶点一端从 $p=1$、$\beta/\alpha=0$ 出发，步长是 $\ln c$ 或 $\ln\bigl(((1+c)\pm(1-c)\beta/\alpha)/2c\bigr)$。$L=5,\ 7,\ 9$。根一端 $\ln M_b^{+}$ 的矩函数的正零点：$c=0.7$ 时三个 $L$ 给 $0.20051,\ 0.20009,\ 0.20007$；$c=0.8,\ 0.9,\ 0.95,\ 0.99$ 时 $0.20030,\ 0.20019,\ 0.20010,\ 0.20002$（$L=7,\ 9$ 相同）。顶点一端负零点的绝对值：$c=0.7,\ 0.8,\ 0.9,\ 0.95,\ 0.99$ 时 $0.19911,\ 0.19987,\ 0.20009,\ 0.20007,\ 0.20002$（$c=0.7$ 时 $L=5$ 给 $0.19910$，其余各 $L$ 相同）。$\tfrac15+\tfrac1{500}\eta$ 在这五个 $c$ 是 $0.20060,\ 0.20040,\ 0.20020,\ 0.20010,\ 0.20002$。方差除以 $\eta^2$：$c=0.8$ 时根一端 $1.0803$、顶点一端 $1.0801$；$c=0.9$ 时都是 $0.9421$；$c=0.99$ 时都是 $0.8432$（$\tfrac56+\tfrac{35}{36}\eta\approx0.8431$）。漂移除以 $\eta^2$：$c=0.8,\ 0.9$ 时根一端是 $-0.10995,\ -0.09503$，即 $\gamma_c\approx0.004398,\ 0.000950$，与 J.5「一般的初态」里一千万拍的时间平均相同；顶点一端是 $0.10970,\ 0.09498$。$\mathcal L(1)/\eta^2$：根一端（$\mathbb E\,M_b^{+}$ 的增长率）$c=0.8,\ 0.9$ 时 $0.468,\ 0.393$；顶点一端 $0.602,\ 0.547$。两端互为 $\pm\vartheta$：根一端的 $\mathcal L(1)/\eta^2$ 与顶点一端的 $\mathcal L(-1)/\eta^2$ 在 $c=0.8,\ 0.9$ 是 $0.4685$ 与 $0.4686$、$0.3933$ 与 $0.3933$。
- 两端的方差与漂移之比、本征函数的起伏。同上的转移算子，$L=8$（与 $L=6$ 在所列的位数上相同，只有 $c=0.55$ 的比值取 $L=10$ 的值，$L=8$ 给 $9.751$；$c=0.55,\ 0.6$ 时根一端 $L=8,\ 10$ 的零点相差不到 $10^{-5}$），漂移与方差由截断链的泊松方程求出。$c=0.55,\ 0.6$ 时根一端的 $\kappa_\circ$ 是 $0.19719,\ 0.19878$，$c=0.6$ 时顶点一端是 $0.19726$。$\mathfrak v_\circ/\mathfrak d_\circ$：根一端 $c=0.55,\ 0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95,\ 0.99$ 时 $9.750,\ 9.716,\ 9.746,\ 9.825,\ 9.914,\ 9.958,\ 9.992$；顶点一端 $c=0.6$ 到 $0.99$ 时 $9.791,\ 9.794,\ 9.846,\ 9.919,\ 9.959,\ 9.992$。$(10-\mathfrak v_\circ/\mathfrak d_\circ)/\eta$ 在 $c=0.9,\ 0.95,\ 0.99$ 是 $0.861,\ 0.848,\ 0.836$（根一端）与 $0.811,\ 0.824,\ 0.832$（顶点一端），趋于 $\tfrac56\approx0.833$；两状态模型的 $10+\tfrac53\eta$ 在 $c=0.8$ 是 $10.33$。截断的转移算子在 $\vartheta_\circ$ 处的正本征向量（$\mathfrak H$ 的近似）最大与最小之比：根一端 $c=0.6,\ 0.7,\ 0.8,\ 0.9,\ 0.95,\ 0.99$ 时 $1.059,\ 1.039,\ 1.023,\ 1.011,\ 1.005,\ 1.001$，顶点一端在所列的位数上相同（$c=0.6$ 时 $1.058$）；所以「回摆与爬升的精确指数」第 2 条的两个常数在数值上落在 $c^{\kappa_\circ}/1.023\approx0.934$ 与 $1.023$ 之间（$c=0.8$）。
- 根一端的游动的抽样。按「两端的底」直接迭代根一端的底与步长，$c=0.8$，从 $r=(0,0,0)$、$a_0=a$ 出发，两万条独立的链，每条在 $\mathcal V_n\ge35$ 时停止。$\Pr(\inf_n\mathcal V_n\le-x)\,e^{\kappa_\circ x}$ 在 $x=2,\ 5,\ 10,\ 15$ 是 $0.981,\ 0.976,\ 0.976,\ 1.025$（标准误 $0.005,\ 0.009,\ 0.018,\ 0.031$），与上一条的区间 $[0.934,\,1.023]$ 相容。$\mathfrak t_{20}$ 的均值 $4586$（标准误约 $22$），标准差 $3165$；$x/\mathfrak d_\circ=4548$，$\sqrt{\mathfrak v_\circ x/\mathfrak d_\circ^3}=3187$；标准差与均值之比 $0.690$，$\sqrt{\mathfrak v_\circ/(\mathfrak d_\circ x)}=0.701$。标准化之后的偏度是 $1.94$：$x=20$ 时分布离正态还远，中心极限是 $x\to\infty$ 的结论。
- 步长的修正项。沿精确的通道迭代（J.5 通道第 2 条的四维映射），分别从顶点旁（$w=1$、$\alpha=10^{-9}$）与根旁（$\xi=\alpha=1$、$w=10^{-9}$）出发各四千拍，按相邻两拍的行分组求 $\bigl(\ln f_j-\ln(\nu_0/c)\bigr)/\eta^3$ 的平均：上一拍是第 $a$ 行时为零（到舍入误差），同行与换行时符号相反、绝对值在 $c=0.9,\ 0.95,\ 0.98,\ 0.99$ 约为 $0.152,\ 0.138,\ 0.130,\ 0.127$，趋于 $\tfrac18$。
- 回摆的概率。精确的通道迭代，从 $\mathcal R$ 里的纯态 $\xi=1$、$\lvert w\rvert=\lvert\alpha\rvert=\tfrac1{\sqrt2}$、$\beta=0$ 出发（倾斜角 $\tfrac\pi8$，$\mathcal X_0=0$），$a_0=a$，各四万条独立的链，每条链在 $\mathcal X_n-\mathcal X_0\ge40$ 时停止（此后再回到 $-2$ 以下的概率由推论 1 不超过 $\mathfrak C_{\nu_-}e^{-42\kappa_-}$，$c=0.8$ 时约 $0.004$，$c=0.9$ 时约 $0.0007$），记录 $\inf_n(\mathcal X_n-\mathcal X_0)$。$\inf\le-x$ 的频率在 $x=2,\ 5,\ 10$：$c=0.8$ 时 $0.654,\ 0.359,\ 0.131$，$c=0.9$ 时 $0.661,\ 0.363,\ 0.135$（标准误约 $0.002$）；$e^{-x/5}$ 是 $0.670,\ 0.368,\ 0.135$。推论 1 的上下界（区域 $\mathcal R$ 的 $\nu_\pm$）：$c=0.8$ 时 $[0.567,\,0.775]$、$[0.274,\,0.517]$、$[0.082,\,0.264]$，$c=0.9$ 时 $[0.625,\,0.715]$、$[0.326,\,0.426]$、$[0.110,\,0.180]$，频率都在里面。$a_0=b$ 时，$c=0.8$ 是 $0.638,\ 0.351,\ 0.129$，$c=0.9$ 是 $0.656,\ 0.359,\ 0.135$。沿途 $\lvert\beta/\alpha\rvert$ 最大为 $0.0161$（$c=0.8$）与 $0.0031$（$c=0.9$），都低于 $\varsigma_*(\xi_0)$。由 $x=5$ 与 $x=10$ 的频率之比估出的指数是 $0.202$（$c=0.8$）与 $0.198$（$c=0.9$）。
- 首达拍数。精确的通道迭代，从倾斜角 $10^{-6}$ 的纯态出发，$a_0=a$，判据同 J.5（第一次 $2w^2/\lvert\zeta\rvert^2<10^{-6}$），每个 $c$ 四千条链。中位数在 $c=0.6,\ 0.7,\ 0.8,\ 0.9$ 是 $664,\ 1409,\ 3744,\ 17103$，均值 $816,\ 1753,\ 4587,\ 21268$，标准差与均值之比 $0.67,\ 0.71,\ 0.70,\ 0.71$（$\sqrt{\mathfrak v/(\mathfrak d x)}$ 是 $0.74,\ 0.73,\ 0.72,\ 0.72$）；到达时 $\mathcal X$ 的平均是 $6.88,\ 6.81,\ 6.77,\ 6.73$。J.5 的一百条链的中位数 $587,\ 1401,\ 3422,\ 17756$ 与此相差至多约百分之十三（$c=0.6$ 时），与一百个样本的中位数的抽样误差同一量级。把通道换成上一节的游动 $\widetilde{\mathcal V}_n$（行程 $x$ 取上面到达时 $\mathcal X$ 的平均减去 $\mathcal X_0$，约 $19.9$ 到 $20.0$），中位数是 $718,\ 1476,\ 3740,\ 16765$；$c=0.6$ 时差约 $8\%$，那里 $\eta^4$ 的项不小，而且 $c=0.6<c_2$，通道的结论没有证明。

## 尚未证明的部分

- 两端的矩函数的极限 $\mathcal L_\circ$ 只展开到所写的阶，没有闭式；它是否实解析、是否处处 $\mathcal L_\circ''>0$，没有证明（由压缩型系统的转移算子在利普希茨函数空间上的拟紧性与解析扰动，这可以预期，但这里没有逐条核对）。回摆的概率是否有精确的渐近 $\Pr(\inf_n\mathcal V_n\le-x)\sim C\,e^{-\kappa_\circ x}$，没有证明：「回摆与爬升的精确指数」第 4 条给出了周期轨道形式的非格点性质（用于更新定理还要说明上同调方程的解连续），所需的马尔可夫更新定理的其余假设（倾斜之后的转移算子在虚方向上的谱半径小于一等）没有核对。
- 区域 $\mathcal R$ 的中间，$\beta/\alpha$ 不由上一拍的行定出，底也不是一个固定的压缩系统，只证明了第二节的粗的上下界；回摆的频率在数值上贴着 $e^{-x/5}$。猜测（没有证明）：从 $\mathcal R$ 出发的回摆概率的指数等于顶点一端的 $\kappa_\circ$，因为深的回摆发生在 $\lvert\alpha/w\rvert$ 很小、通道贴近顶点族的地方；两端的 $\kappa_\circ$ 在 $c=0.8$ 只差约 $4\times10^{-4}$，数值分不出。
- 通道之外，锥里一般的态没有这样的标量乘积，本页的结论只适用于通道与两端的线性化。第二节的夹逼在 $c\le c_2$ 时（区域 $\mathcal R$）、$c<0.6$ 时（顶点一端）、$\varkappa(c\xi_{\mathrm r})\ge c$ 时（根一端）没有结论；两端的精确指数与首达拍数的中心极限在根一端 $c<0.55$、顶点一端 $c<0.6$ 时没有结论（缺的分别是 J.5「根标架旁的同步」第 3 条的压缩与「顶点族的横向」第 1 条的不等式）。
- 首达拍数的中心极限只对两端的游动证明了；通道全程（从顶点旁穿过区域 $\mathcal R$ 到根旁）的首达拍数的分布与 $\sqrt{10/x}$ 的起伏只是解释，那里只证明了均值的上下界（推论第 4 条）。
