# C.13 第一条红线的规范句子与纯有理证书 {#sec-ou-appc-red-line-one-rational}

[@prob-ou-ch15-three-unclosed-red-lines] 的第一条红线要求在 `axioms = []` 的库里陈述并证明一条与经典黎曼猜想同强度的纯算术句子。[第 15.5.4 节](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-arbitrary-prime-rank-rational-bound)给出了对任意素数秩成立的有理除数和界，[附录 C.1](appendix-c.md#sec-ou-appc-robin-explicit-precision) 给出了 Robin 判官的预定成功索引。本节补上四件事：一条只含自然数的规范句子，它在经典栈里与黎曼猜想互推，并有一个用素数乘积 $\prod_pp/(p-1)$ 写出的等价形式；它对全部狄利克雷 $L$ 函数的推广，连同推广所需的、对一切模一致的等差数列显式界；任意素数秩界的更小常数与一把不含常数的素数阶乘尺；有界素数秩时不含实数的 Robin 型句子及其有限证书。四者都是手工推导（`ARGUED`）加精确复算或区间复算（`CERT`），都还没有进入零公理库。末尾的 [C.13.7](#ou-red-line-one-conditional-metatheorem) 另记一条条件元定理：规范句子若在一个固定的经典一阶理论中可证，零公理 Lean 中就有它的闭项；这个理论可以带良序形式的选择，它描述的类型塔也可以加长。

## C.13.1 只含自然数的规范句子 {#ou-red-line-one-canonical-sentence}

对正整数 $m$，记 $b(m)$ 为 $m$ 的二进制位数，$\lfloor\sqrt m\rfloor$ 为整数平方根，并置

$$
E(m)=m+\lfloor\sqrt m\rfloor\,b(m)^2 .
$$

规范句子是“对每个正整数 $m$，$R_\psi(m)$ 成立”，其中

$$
R_\psi(m):\qquad (2E)!\cdot\operatorname{lcm}(1,2,\dots,m)\ \le\ \sum_{j=0}^{2E}E^j\,\frac{(2E)!}{j!},\qquad E=E(m).
$$

两边都是自然数，判定 $R_\psi(m)$ 只需有限次整数运算。式中没有 $e$、$\gamma$、对数，也没有精度索引。

**手工推导（`ARGUED`）。** 记 $\psi(m)=\log\operatorname{lcm}(1,\dots,m)$。它是切比雪夫函数 $\psi(x)=\sum_{n\le x}\Lambda(n)$ 在整数点的值：$\operatorname{lcm}(1,\dots,m)$ 中素数 $p$ 的指数是满足 $p^k\le m$ 的最大 $k$，所以 $\log\operatorname{lcm}(1,\dots,m)=\sum_{p^k\le m}\log p=\sum_{n\le m}\Lambda(n)$；下面引用的冻结定理都是对这个切比雪夫函数陈述的。把 $R_\psi(m)$ 两边除以 $(2E)!$，右端是 $e^E$ 的幂级数的前 $2E+1$ 项之和，小于 $e^E$。所以 $R_\psi(m)$ 推出

$$
\psi(m)<m+\lfloor\sqrt m\rfloor\,b(m)^2 .
$$

*由规范句子推出黎曼猜想，不借用临界线定理。* 设 $\zeta$ 有零点 $\rho$ 满足 $1/2<\operatorname{Re}\rho<1$，取 $\sigma=(1/2+\operatorname{Re}\rho)/2$。[`psi_two_sided_power_excursions_of_off_line_zero`](lean:D5/S3/Weil/Mertens/PsiPowerExcursions.psi_two_sided_power_excursions_of_off_line_zero) 给出任意大的实数 $u$ 使 $\psi(u)-u>u^\sigma$。令 $m=\lfloor u\rfloor$，则 $\psi(m)=\psi(u)$，故 $\psi(m)-m>u^\sigma$。另一方面 $\lfloor\sqrt m\rfloor\,b(m)^2\le\sqrt u\,(\log_2u+1)^2$，而 $\sigma>1/2$，所以 $u$ 足够大时它小于 $u^\sigma$，与上面的不等式矛盾。右半临界带内因此没有零点，[`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh) 把这一结论化为黎曼猜想。这里只需要 $\psi$ 的单侧上界，因为冻结定理对两个方向的偏离都给出了任意大的见证。

*由黎曼猜想推出规范句子。* [冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)提供 [`abs_psi_sub_self_le_seven_eighths_of_five_thousand_le`](lean:D5/S3/Weil/Mertens/Cryptids/Schoenfeld.abs_psi_sub_self_le_seven_eighths_of_five_thousand_le) 的前提，后者对实数 $x\ge5000$ 给出 $\lvert\psi(x)-x\rvert\le\tfrac78\sqrt x\log^2x$。当 $m\ge5000$ 时 $\lfloor\sqrt m\rfloor\ge(1-5000^{-1/2})\sqrt m$ 且 $b(m)>\log_2m$，于是

$$
\lfloor\sqrt m\rfloor\,b(m)^2\ \ge\ \frac{1-5000^{-1/2}}{(\log2)^2}\,\sqrt m\log^2m\ >\ 2\sqrt m\log^2m\ >\ \tfrac78\sqrt m\log^2m+\log2 ,
$$

即 $2\operatorname{lcm}(1,\dots,m)\le e^{E}$。另一方面，对整数 $E\ge1$，

$$
\sum_{j>2E}\frac{E^j}{j!}\ \le\ \frac1{2E+1}\sum_{j\ge0}j\,\frac{E^j}{j!}=\frac{E}{2E+1}\,e^E<\frac{e^E}2 ,
$$

所以 $\sum_{j\le2E}E^j/j!>e^E/2\ge\operatorname{lcm}(1,\dots,m)$，即 $R_\psi(m)$。余下的 $1\le m<5000$ 是有限的整数检查。右端求和中 $j=E$ 的一项是 $E^E(2E)!/E!$，而由 $(1+1/E)^E\ge2$ 归纳得 $E!\cdot2^{E-1}\le E^E$，所以只要 $\operatorname{lcm}(1,\dots,m)\le2^{E(m)-1}$ 就有 $R_\psi(m)$。这一整数不等式对 $1\le m\le6000$ 逐个验证成立；$1\le m\le200$ 另按原式逐项判定，全部成立（[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/4e301fac2c5d313836ab1f882d4c9d50b310716a/experiments/ch39-omega-research/replay/canonical-sentence-finite-check.py)）。

在经典栈里临界线定理已经冻结，规范句子因此是定理，上面第二段就是它的证明。第一段说明它没有丢掉内容：在零公理库里证明这条句子，再搬回经典栈，就重新得到黎曼猜想。这条句子不涉及 Robin 不等式的锐常数 $e^\gamma$，逐点的 Robin 陈述仍由[附录 C.1 的判官](appendix-c.md#sec-ou-appc-robin-explicit-precision)承担。

**欧拉乘积形式。** 规范句子可以改用 [C.13.4](#ou-arbitrary-rank-sharper-constant) 估计的那个量来写；这样，C.13.4 只用有理数运算证明的界与红线要的界，是同一个量的两个右端。以下记号只在本小节余下部分使用。对实数 $y\ge1$ 记 $P(y)=\prod_{p\le y}\frac p{p-1}$（空积为 $1$），对整数 $K\ge1$ 记 $P_K=P(2^K-1)$，即 C.13.4 的 $\prod_{p<2^K}p/(p-1)$。对整数 $x\ge2$ 取 $q=2^{b(x)}$，记 $\ell(x)=m/q$，其中 $m$ 是满足 $x^q\le2^m$ 的最小整数；于是 $\log_2x\le\ell(x)<\log_2x+\frac1x$，且 $b(x)-1\le\ell(x)\le b(x)$。欧拉乘积形式是“对每个整数 $x\ge2$ 与每个满足 $2^K>x$ 的整数 $K$，$R_P(x,K)$ 成立”，其中

$$
R_P(x,K):\qquad \lfloor\sqrt x\rfloor\cdot\bigl\lvert\ell(x)\,P_K-K\,P(x)\bigr\rvert\ \le\ K\,b(x)^3 .
$$

两边都是有理数，通分后是自然数之间的比较。式中没有对数、指数与阶乘，也没有 Mertens 乘积定理里的常数 $e^\gamma$：$P(x)$ 与 $\log_2x$ 之间的比例由第二个深度 $K$ 上的同一个乘积给出。记 $D_P(x,K)=\lvert\ell(x)P_K-K\,P(x)\rvert/K$，$R_P(x,K)$ 就是 $D_P(x,K)\le b(x)^3/\lfloor\sqrt x\rfloor$，右端与 $K$ 无关。这条句子在经典栈里同样与黎曼猜想互推。

**手工推导（`ARGUED`）加区间复算（`CERT`）。** 两个方向都经过 $A(y)=\sum_{p^k\le y}\frac1{k\,p^k}$。$\log P(y)-A(y)$ 是满足 $p\le y<p^k$ 的各项 $\frac1{k\,p^k}$ 之和。$p>\sqrt y$ 的素数各贡献不超过 $\frac1{2p(p-1)}$，而对整数 $n>\sqrt y$ 求和 $\frac1{n(n-1)}$ 得 $\frac1{\lfloor\sqrt y\rfloor}$；$p\le\sqrt y$ 的素数各贡献不超过 $\frac2{3y}$，这样的素数在 $y\ge81$ 时不超过 $\frac{\sqrt y}2$ 个。所以 $y\ge81$ 时

$$
0\ \le\ \log P(y)-A(y)\ \le\ \frac1{2\lfloor\sqrt y\rfloor}+\frac1{3\sqrt y}\ \le\ \frac1{\sqrt y}.
$$

$A$ 在素数幂 $n$ 处的跳跃是 $\Lambda(n)/(n\log n)$，$\psi$ 在同一处的跳跃是 $\Lambda(n)$。记 $\Delta_\psi(t)=\psi(t)-t$，并对常数 $c_0$ 记 $r(t)=A(t)-\log\log t-c_0$；$c_0$ 的值在两个方向里各自指定。分部求和给出，对 $y>y_0\ge2$，

$$
\begin{aligned}
r(y)-r(y_0)&=\Bigl[\frac{\Delta_\psi(t)}{t\log t}\Bigr]_{y_0}^{y}+\int_{y_0}^{y}\Delta_\psi(t)\,\frac{\log t+1}{t^2\log^2t}\,dt,\\
\Delta_\psi(y)-\Delta_\psi(y_0)&=\Bigl[t\log t\;r(t)\Bigr]_{y_0}^{y}-\int_{y_0}^{y}r(t)\,(\log t+1)\,dt .
\end{aligned}
$$

*由黎曼猜想推出欧拉乘积形式。* 与上面一样，冻结的临界线定理与 Schoenfeld 型界给出 $\lvert\Delta_\psi(t)\rvert\le\frac78\sqrt t\log^2t$（$t\ge5000$）。第一式的被积函数于是不超过 $\frac78(\log t+1)\,t^{-3/2}$，积分收敛，可以取 $c_0$ 使 $r(y)\to0$，并且 $y\ge5000$ 时

$$
\lvert r(y)\rvert\le\frac78\cdot\frac{\log y}{\sqrt y}+\frac78\cdot\frac{2\log y+6}{\sqrt y},\qquad
\bigl\lvert\log P(y)-\log\log y-c_0\bigr\rvert\le\epsilon(y)=\frac{21\log y+50}{8\sqrt y}.
$$

$\epsilon$ 递减，$\epsilon(5000)<\frac{41}{100}$。记 $a_\infty=e^{c_0}\log2$，上式就是：$y\ge5000$ 时 $P(y)/(a_\infty\log_2y)$ 落在 $e^{-\epsilon(y)}$ 与 $e^{\epsilon(y)}$ 之间。$P_K$ 等于 $y$ 从下方趋于 $2^K$ 时的 $P(y)$，所以 $K\ge13$ 时 $P_K/(a_\infty K)$ 落在 $e^{-\epsilon(2^K)}$ 与 $e^{\epsilon(2^K)}$ 之间。取 $K=22$ 直接算出 $P_{22}/22=1.23458\ldots$，由此 $\frac65<a_\infty<\frac{13}{10}$。设 $x\ge5000$、$2^K>x$，记 $v=\log_2x$ 与 $\epsilon=\epsilon(x)$。这时 $\epsilon(2^K)<\epsilon$，而 $0\le\ell(x)-v<\frac1x$，所以

$$
\Bigl\lvert\ell(x)\frac{P_K}K-P(x)\Bigr\rvert\ \le\ a_\infty\Bigl(v\,(e^{\epsilon}-e^{-\epsilon})+\frac{e^{\epsilon}}x\Bigr)\ \le\ a_\infty\Bigl(\frac{21}{10}v\,\epsilon+\frac8{5x}\Bigr),
$$

后一步用 $\epsilon\le\frac{41}{100}$。乘以 $\sqrt x$，代入 $\epsilon$ 与 $a_\infty<\frac{13}{10}$，并用 $x\ge5000$ 时 $\frac8{5\sqrt x}<\frac1{40}$，右端不超过 $\frac{13}{10}\bigl(\frac{21}{80}v(21\log2\cdot v+50)+\frac1{40}\bigr)<5v^2+18v$，而 $v>12$ 时 $5v^2+18v<v^3<b(x)^3$。所以 $x\ge5000$ 时 $R_P(x,K)$ 成立。余下 $2\le x<5000$。$K\le22$ 时逐对计算。$K\ge23$ 时 $P_K/K$ 落在 $\frac{P_{22}}{22}\,e^{-\epsilon(2^{22})-\epsilon(2^{23})}$ 与 $\frac{P_{22}}{22}\,e^{\epsilon(2^{22})+\epsilon(2^{23})}$ 之间，即 $(1.187,\,1.284)$ 之内；$D_P(x,K)=\bigl\lvert\ell(x)\frac{P_K}K-P(x)\bigr\rvert$ 是 $P_K/K$ 的凸函数，要比较的 $b(x)^3/\lfloor\sqrt x\rfloor$ 与 $K$ 无关，所以只需在区间两端核对。全部成立；$D_P(x,K)$ 与 $b(x)^3/\lfloor\sqrt x\rfloor$ 之比都小于 $0.116$，最大处在 $x=3$。

*由欧拉乘积形式推出黎曼猜想。* 设句子成立。对满足 $2^K>x$、$2^{K'}>x$ 的两个深度各用一次 $R_P$，再用 $\ell(x)\ge1$，得 $\bigl\lvert\frac{P_K}K-\frac{P_{K'}}{K'}\bigr\rvert\le\frac{2\,b(x)^3}{\lfloor\sqrt x\rfloor}$。对整数 $n\ge2$ 取 $x=2^{n-1}$，则 $b(x)=n$，每一对 $K,K'\ge n$ 都合格，右端是 $2n^3/\lfloor2^{(n-1)/2}\rfloor$，随 $n$ 趋于零。所以 $P_K/K$ 是柯西列，记极限为 $a_\infty$。固定 $x$ 并令 $K$ 增大，得 $\lvert a_\infty\,\ell(x)-P(x)\rvert\le b(x)^3/\lfloor\sqrt x\rfloor$（$x\ge2$）。取 $x=2^{30}$，右端是 $31^3/2^{15}<1$，而 $P(x)\ge2$，故 $a_\infty>0$。对实数 $y\ge2$ 取 $x=\lfloor y\rfloor$，则 $P(y)=P(x)$，$\lvert\ell(x)-\log_2y\rvert\le\frac3x$，于是 $P(y)=a_\infty\log_2y+O(\log^3y/\sqrt y)$，$\log P(y)=\log\log y+\log\frac{a_\infty}{\log2}+O(\log^2y/\sqrt y)$。取 $c_0=\log\frac{a_\infty}{\log2}$，由 $\log P-A$ 的界得 $r(y)=O(\log^2y/\sqrt y)$，第二式给出 $\Delta_\psi(y)=O(\sqrt y\log^3y)$。若 $\zeta$ 有零点 $\rho$ 满足 $1/2<\operatorname{Re}\rho<1$，取 $\sigma=(1/2+\operatorname{Re}\rho)/2$；上面用过的冻结偏离定理给出任意大的 $u$ 使 $\psi(u)-u>u^\sigma$，而 $\sqrt u\log^3u$ 除以 $u^\sigma$ 趋于零，矛盾。右半临界带内因此没有零点，同一条 [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh) 给出黎曼猜想。这一方向没有用到 $a_\infty$ 的数值，也没有用到 C.13.4。

*同一个量的三级。* $D_P(x,K)$ 的三个右端对应三级结论。第一级是有界：对每个整数 $x\ge2$ 与每个 $2^K>x$，$D_P(x,K)<27$；它只用 C.13.4 的两条直线与那里的收敛速度：$K'>K\ge7$ 时 $\frac{P_{K'}}{K'}$ 与 $\frac{P_K}K$ 之差的绝对值小于 $\frac{P_K}K\cdot\frac{173}{28K-173}$。记 $b=b(x)$，则 $P_{b-1}\le P(x)\le P_b$，$b-1\le\ell(x)\le b$，$K\ge b$。设 $b\ge14$。上侧以 $b-1$ 为参照深度，$\ell(x)\frac{P_K}K-P(x)\le b\,\frac{P_K}K-P_{b-1}$ 小于 $\bigl(\frac{6173}{5000}+\frac9{b-1}\bigr)\bigl(1+\frac{173\,b}{28b-201}\bigr)$。下侧以 $b$ 为参照深度，$K>b$ 时 $P(x)-\ell(x)\frac{P_K}K\le P_b-(b-1)\frac{P_K}K$ 小于 $\bigl(\frac{6173}{5000}+\frac9b\bigr)\bigl(1+\frac{173(b-1)}{28b-173}\bigr)$，$K=b$ 时它不超过 $P_b/b$，仍在这个界内。两个界都随 $b$ 递减，$b=14$ 时小于 $27$，$b\to\infty$ 时趋于 $\frac{6173}{5000}\cdot\frac{201}{28}<9$。$b\le13$ 时对 $K\le22$ 逐对计算，对 $K\ge23$ 用两条直线把 $P_K/K$ 夹在 $\frac{2469}{2000}-\frac8{23}$ 与 $\frac{6173}{5000}+\frac9{23}$ 之间，再在两端核对，得 $D_P<6$。

第二级是趋于零：$x\to\infty$ 时 $D_P(x,K)\to0$，对 $K$ 一致。冻结的 [`MediumPNT`](lean:D5/S3/Weil/PrimeNumberTheorem/MediumPNT.MediumPNT) 给出常数 $c_\ast>0$ 使 $\Delta_\psi(t)=O\bigl(t\,e^{-c_\ast(\log t)^{1/10}}\bigr)$。代入第一式并换元 $w=\log t$，被积函数成为 $O\bigl(e^{-c_\ast w^{1/10}}(w+1)/w^2\bigr)$，而 $e^{-c_\ast w^{1/10}}=O(w^{-2})$，所以积分收敛，可以取 $c_0$ 使 $r(y)\to0$，并且边界项与尾部积分都是 $o(1/\log y)$。于是 $r(y)=o(1/\log y)$，$P(y)=a_\infty\log_2y+o(1)$，$P_K=a_\infty K+o(1)$；再用 $\ell(x)\le b(x)\le K$ 就得到 $D_P(x,K)\to0$。反过来，设 $x\to\infty$ 时 $D_P(x,K)\to0$ 对 $K$ 一致。上一段的柯西论证照样给出极限 $a_\infty>0$ 与 $P(y)=a_\infty\log_2y+o(1)$，于是 $r(y)=o(1/\log y)$，第二式给出 $\Delta_\psi(y)=o(y)$，即 $\psi(y)\sim y$。第二级因此与素数定理互推。

第三级是 $R_P$ 本身，与黎曼猜想互推。第一级的证明只用有理数运算。第二级介于两者之间。由它可得：对每个 $\varepsilon>0$ 存在 $K_0$，使 $K'>K\ge K_0$ 时 $\lvert K\,P_{K'}-K'\,P_K\rvert\le\varepsilon K'$。对每个固定的 $\varepsilon$，这一句可以由一对有限的系数表用有理数运算证明，而且每个 $\varepsilon$ 都有这样的表（C.13.4 末尾）；但“每个 $\varepsilon$ 都有表”这件事的证明用到带余项的素数定理，不是有理数运算。第三级在同一族表上也有读法：黎曼猜想与“对每个 $\varepsilon>0$，每个充分大的长度 $\mathcal L$ 都带一对系数表，极限带宽不超过 $\mathcal L^{-1/2+\varepsilon}$，系数绝对值之和不超过 $\mathcal L^{1/2+\varepsilon}$”互推，把“每个充分大的长度”减弱为“从某个 $X$ 起每个区间 $[X,2X]$ 里有一个长度”时仍然互推（记号与证明见 C.13.4 末尾）；由黎曼猜想得到这些表的证明用到 $\zeta$ 的两条解析估计（文献结果，未在本书形式化），不是有理数运算。第三级在零公理库里的证明就是第一条红线要的东西。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/euler-product-sentence-certificate.py)

两种形式都不涉及狄利克雷 $L$ 函数，后者由下一小节的句子承担。

## C.13.2 狄利克雷 GRH 的规范句子 {#ou-dirichlet-grh-canonical-sentence}

$R_\psi$ 只管 $\zeta$。把最小公倍数换成一个剩余类里的素数幂之积，把单侧条件换成双侧条件，同一写法就覆盖全部狄利克雷 $L$ 函数。取整数 $q\ge1$、$m\ge1$ 和 $1\le a\le q$ 且 $\gcd(a,q)=1$，置 $F=\varphi(q)$，

$$
P=\prod_{\substack{p^k\le m\\ p^k\equiv a\pmod q}}p,\qquad
D=\lfloor\sqrt m\rfloor\,b(qm)^2,\qquad
E^{+}=m+FD,\qquad
E^{-}=\max(m-FD,\,0).
$$

乘积取遍不超过 $m$ 且落在该剩余类里的素数幂 $p^k$（$k\ge1$），每个贡献一个因子 $p$，所以 $\log P$ 就是 $\psi(m;q,a)=\sum_{n\le m,\ n\equiv a\ (\mathrm{mod}\ q)}\Lambda(n)$。对自然数 $n$ 记 $T(n)=\sum_{j=0}^{2n}n^j\,(2n)!/j!$，约定 $0^0=1$。句子 $S_{\mathrm{GRH}}$ 是“对每组 $(q,a,m)$，下面两条都成立”：

$$
\begin{aligned}
(2E^{+})!\cdot P^{F}&\ \le\ T(E^{+}),\\
(2E^{-}+1)\,T(E^{-})+2\,(E^{-})^{2E^{-}+1}&\ \le\ (2E^{-}+1)!\cdot P^{F}.
\end{aligned}
$$

四端都是自然数。$q=1$ 时 $P=\operatorname{lcm}(1,\dots,m)$，$E^{+}=E(m)$，第一条就是 $R_\psi(m)$。

**手工推导（`ARGUED`）。** *句子说了什么。* 第一条两边除以 $(2E^{+})!$，右端小于 $e^{E^{+}}$，所以 $F\psi(m;q,a)<m+FD$。第二条两边除以 $(2n+1)!$，其中 $n=E^{-}$：左端是 $\sum_{j\le2n}n^j/j!+2t$，$t=n^{2n+1}/(2n+1)!$。$e^n$ 的幂级数中 $j\ge2n+1$ 的各项，后项与前项之比不超过 $1/2$，其和不超过 $2t$，所以左端不小于 $e^n$，即 $F\psi(m;q,a)\ge E^{-}\ge m-FD$。合起来，

$$
-D\ \le\ \psi(m;q,a)-\frac{m}{\varphi(q)}\ <\ D .
$$

反过来，只要

$$
\Bigl\lvert\psi(m;q,a)-\frac{m}{\varphi(q)}\Bigr\rvert\ \le\ D-\log2 ,
$$

两条就都成立。第一条：此时 $P^F\le e^{E^{+}}/2$，而 C.13.1 已证整数 $E\ge1$ 时 $\sum_{j\le2E}E^j/j!>e^E/2$。第二条：$n=0$ 时它读作 $1\le P^F$；$n\ge1$ 时 $n^j/j!$ 在 $j\ge n$ 上不增，$t$ 不超过它前面的两项，三项之和小于 $e^n$，故 $t<e^n/3$，左端除以 $(2n+1)!$ 后小于 $e^n+t<2e^n$，而条件给出 $P^F\ge2e^n$。

*由句子推出狄利克雷 GRH。* 取模 $N$ 的特征 $\chi$，$\delta=1$（主特征）或 $0$。$\psi(x,\chi)=\sum_{n\le x}\chi(n)\Lambda(n)=\sum_a\chi(a)\,\psi(x;N,a)$，求和取遍既约剩余类，而 $\sum_a\chi(a)=\delta\varphi(N)$。在 $m=\lfloor x\rfloor$ 处用句子，得

$$
\lvert\psi(x,\chi)-\delta x\rvert\ \le\ \varphi(N)\bigl(\lfloor\sqrt m\rfloor\,b(Nm)^2+1\bigr)=O_N\bigl(\sqrt x\log^2x\bigr).
$$

$\operatorname{Re}s>1$ 时分部求和给出 $-\frac{L'}{L}(s,\chi)-\frac{\delta s}{s-1}=s\int_1^\infty\bigl(\psi(x,\chi)-\delta x\bigr)x^{-s-1}\,dx$。按上面的估计，右端的积分在 $\operatorname{Re}s>1/2$ 内闭一致地绝对收敛，是那里的全纯函数；$L(s,\chi)$ 在全平面亚纯，所以等式延拓到这个半平面，$L'/L$ 在其中除主特征的 $s=1$ 外没有极点，$L(s,\chi)$ 在其中没有零点。这就是 [`LFunction_ne_zero_of_half_lt_re`](lean:D5/S3/Zeros/GRH.LFunction_ne_zero_of_half_lt_re) 的陈述。开临界带的左半边随之也没有零点：本原特征的函数方程把零点 $\rho$ 送到同一函数的零点 $1-\bar\rho$，非本原特征比诱导它的本原特征只多出有限个欧拉因子，它们的零点都在 $\operatorname{Re}s=0$ 上。于是得到 [`LFunction_eq_zero_re`](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re) 的陈述。亚纯延拓、函数方程与诱导关系是文献结果，未在本书形式化；见 Davenport《Multiplicative Number Theory》讲 $L$ 函数的函数方程与本原特征的各章。与 C.13.1 不同，这一方向没有可引的冻结声明：所钉提交里“线外零点迫使 $\psi$ 偏离”只有 $\zeta$ 的版本。

*由狄利克雷 GRH 推出句子。* 分两段。$1\le m\le65280$ 时不需要任何假设：记 $D_1=\lfloor\sqrt m\rfloor\,b(m)^2$，逐个验证得 $D_1\ge m$ 且 $\psi(m)\le D_1$（等号 $D_1=m$ 出现在 $m=1,65024,65280$，而 $m=65281$ 时 $D_1<m$）。于是 $FD\ge D_1\ge m$，$E^{-}=0$，第二条成立；又 $F\psi(m;q,a)\le F\psi(m)\le FD=E^{+}-m\le E^{+}-1$，即 $P^F\le e^{E^{+}-1}<e^{E^{+}}/2$，第一条成立。$m\ge65280$ 时，[冻结的狄利克雷 GRH](lean:D5/S3/Zeros/GRH.LFunction_eq_zero_re)提供 C.13.3 的前提，后者给出 $\lvert\psi(m;q,a)-m/\varphi(q)\rvert\le\tfrac{19}{25}\sqrt m\log^2(qm)$，对所有 $q\ge1$ 一致。另一方面 $\lfloor\sqrt m\rfloor\ge(1-65280^{-1/2})\sqrt m$，$b(qm)>\log_2(qm)$，所以

$$
D-\log2\ \ge\ \frac{1-65280^{-1/2}}{(\log2)^2}\,\sqrt m\log^2(qm)-\log2\ >\ 2.07\,\sqrt m\log^2(qm)-\log2\ >\ \tfrac{19}{25}\sqrt m\log^2(qm),
$$

充分条件满足。

在经典栈里，$S_{\mathrm{GRH}}$ 因此是定理，它的依据是冻结的临界线定理、C.13.3 的手工推导和那里列出的文献输入；反方向说明它与 [@thm-ou-ch03-imported-rh] 的狄利克雷部分同强度。$\zeta$ 的两步在所钉提交里各有冻结声明（C.13.1 引的 Schoenfeld 型界，以及[积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)）；等差数列的显式界与特征版本的偏离定理都没有，所以这里两个方向都停在 `ARGUED`。`CERT` 复算程序用区间算术核对有限段上的 $D_1\ge m$ 与 $\psi(m)\le D_1$，以及本小节、下一小节用到的全部数值常数。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/dirichlet-grh-sentence-certificate.py)

## C.13.3 由狄利克雷 GRH 得到的、对一切模一致的等差数列显式界 {#ou-explicit-grh-progression-bound}

$S_{\mathrm{GRH}}$ 对 $q$ 没有限制，$q$ 可以远大于 $m$。它需要的界因此要对一切模一致，并带着能与 $D$ 直接比较的常数。

**手工推导（`ARGUED`）。** 设每个狄利克雷 $L$ 函数（含 $\zeta$）在 $0<\operatorname{Re}s<1$ 内的零点都在临界线上。则对实数 $x\ge65280$、整数 $q\ge1$ 与 $\gcd(a,q)=1$，记 $X=\log x$、$Q=\log q$，有

$$
\Bigl\lvert\psi(x;q,a)-\frac{x}{\varphi(q)}\Bigr\rvert\ \le\ \sqrt x\,\bigl(c_1X^2+c_2XQ+c_3X+c_4Q+c_5\bigr)\ \le\ \tfrac{19}{25}\,\sqrt x\,\log^2(qx),
$$

其中 $c_1\le0.20875$，$c_2\le0.83497$，$c_3\le2.8605$，$c_4\le7.4084$，$c_5\le28.030$。前提由 [@thm-ou-ch03-imported-rh] 提供。推导分五步；$\chi$ 是模 $k$ 的本原特征（$k=1$ 时是 $\zeta$，此时 $\delta=1$，否则 $\delta=0$），$\rho=\tfrac12+i\gamma$ 取遍它的非平凡零点，$\psi_\Gamma=\Gamma'/\Gamma$。

*一、零点的局部计数。* 文献输入是 $L'/L$ 的部分分式（未在本书形式化；Davenport 同书讲 $\xi(s,\chi)$ 的无穷乘积的一章）：

$$
\frac{L'}{L}(s,\chi)=-\frac{\delta}{s-1}-\frac12\log\frac k\pi-\frac12\psi_\Gamma(w)+B(\chi)+\sum_\rho\Bigl(\frac1{s-\rho}+\frac1\rho\Bigr),\qquad \operatorname{Re}B(\chi)=-\sum_\rho\operatorname{Re}\frac1\rho ,
$$

其中 $w=s/2$（偶特征）、$(s+1)/2$（奇特征）或 $s/2+1$（$\zeta$）。在 $s=2+it$ 取实部，零点一侧是 $M(t)=\sum_\rho\frac{3/2}{9/4+(t-\gamma)^2}$，各项为正。另一侧，$\lvert L'/L(s,\chi)\rvert\le\lambda_2=\sum_n\Lambda(n)n^{-2}\le0.569975$；由 $\psi_\Gamma$ 的级数，对 $u>0$ 有 $\operatorname{Re}\psi_\Gamma(u+iv)\le\log\lvert u+iv\rvert+\psi_\Gamma(u)+1/u-\log u$，在 $u=1,\tfrac32,2$ 三处右端的常数至多是 $1-\gamma$；又 $\lvert w\rvert\le(4+\lvert t\rvert)/2$。于是

$$
M(t)\le\tfrac12\log\bigl(k(4+\lvert t\rvert)\bigr)+\lambda_2-\tfrac12\log\pi+\tfrac12(1-\gamma-\log2)+1 .
$$

满足 $\lvert\gamma-t\rvert\le\tfrac12$ 的零点各贡献至少 $3/5$，所以这样的零点至多有 $\bar n(t)=\tfrac56\log\bigl(k(4+\lvert t\rvert)\bigr)+c_n$ 个，$c_n\le1.43739$。

*二、$s=0$ 处的常数。* 设 $k\ge3$。把部分分式在 $s=0$ 与 $s=2$ 相减，零点项变成 $-\sum_\rho2/(\rho(2-\rho))$，其绝对值不超过 $4M(0)$，因为 $\tfrac94+\gamma^2\le9(\tfrac14+\gamma^2)$。$t=0$ 时 $w$ 是实数，第一步的恒等式直接给出 $M(0)\le\lambda_2+\tfrac12\log(k/\pi)+\tfrac12\psi_\Gamma(w)$，$w=1$（偶）或 $\tfrac32$（奇）。奇特征时两处的 $\psi_\Gamma$ 项相差 $1$，于是 $\lvert L'/L(0,\chi)\rvert\le\lambda_2+1+4M(0)\le2\log k+1.6334$。偶特征在 $s=0$ 有单零点，$L'/L=1/s+b_0+O(s)$，两处的 $\psi_\Gamma$ 常数项相同，于是 $\lvert b_0\rvert\le\lambda_2+4M(0)\le2\log k$。

*三、平滑后的显式公式。* 记 $\psi_1(x,\chi)=\int_0^x\psi(t,\chi)\,dt$。把 $-\frac{L'}{L}(s,\chi)\,x^{s+1}/(s(s+1))$ 的留数加起来（文献结果，未在本书形式化；$\zeta$ 的情形见 Ingham《The Distribution of Prime Numbers》中 $\psi_1$ 的显式公式，本原特征的情形见[附录 A 引用的积分显式公式](appendix-a-native-gate-calibration-and-clocks.md#ou-smoothed-prime-power-native-scheduling)），对 $x>1$ 得

$$
\psi_1(x,\chi)=\delta\,\frac{x^2}2-\sum_\rho\frac{x^{\rho+1}}{\rho(\rho+1)}+R(x),
$$

零点和绝对收敛。$R$ 来自 $s=0$、$s=-1$ 与平凡零点：偶特征时 $s=0$ 是二阶极点，$R'(x)=-\log x-b_0+\sum_{r\ge1}x^{-2r}/(2r)$；奇特征时 $R'(x)=-L'/L(0,\chi)+1/x+\sum_{r\ge1}x^{-2r-1}/(2r+1)$；$\zeta$ 时 $R'(x)=-\log2\pi+\sum_{r\ge1}x^{-2r}/(2r)$。用第二步，$x>2$ 时三种情形都有 $\lvert R'(x)\rvert\le\log x+2\log k+1.64$。

*四、差分与零点和。* 取 $2<x_1<x_2$，$h=x_2-x_1$，$T\ge2$。差商 $\Delta=(\psi_1(x_2,\chi)-\psi_1(x_1,\chi))/h-\delta(x_1+x_2)/2$ 中，每个零点的贡献是 $\frac1{h\rho}\int_{x_1}^{x_2}t^\rho\,dt$，其绝对值既不超过 $x_2^{1/2}/\lvert\rho\rvert$，也不超过 $2x_2^{3/2}/(h\lvert\rho\rvert^2)$。对 $\lvert\gamma\rvert\le T$ 用前者，对 $\lvert\gamma\rvert>T$ 用后者：

$$
\lvert\Delta\rvert\le x_2^{1/2}Z_1+\frac{2x_2^{3/2}}{h}Z_2+\log x_2+2\log k+1.64,\qquad Z_1=\sum_{\lvert\gamma\rvert\le T}\frac1{\lvert\rho\rvert},\quad Z_2=\sum_{\lvert\gamma\rvert>T}\frac1{\lvert\rho\rvert^2}.
$$

对非负函数 $g$ 有 $\sum_\rho g(\gamma)\le\int\bar n(t)\,\sup_{\lvert u-t\rvert\le1/2}g(u)\,dt$，因为每个零点恰对长为 $1$ 的一段 $t$ 满足 $\lvert t-\gamma\rvert\le\tfrac12$。对 $g(u)=\mathbf 1[\lvert u\rvert\le T]/\max(\tfrac12,\lvert u\rvert)$ 与 $g(u)=\mathbf 1[\lvert u\rvert>T]\,u^{-2}$ 分别使用，并把 $\bar n$ 中的 $k$ 放大成 $q$，得

$$
\begin{aligned}
Z_1&\le4\bigl(\tfrac56(Q+\log5)+c_n\bigr)+2\bigl(\tfrac56Q+c_n\bigr)\log(2T)+\tfrac56\bigl(\log^2T-\log^22\bigr)+\tfrac53I,\\
Z_2&\le\frac2U\Bigl(\tfrac56Q+c_n+\tfrac56(\log U+1)+\frac{15}{8U}\Bigr),
\end{aligned}
$$

其中 $U=T-1$，$I=\int_0^9\log(1+v)\,dv/v\le3.95067$。

*五、回到剩余类。* 模 $q$ 的特征 $\chi$ 由某个模 $k\mid q$ 的本原特征 $\chi^*$ 诱导，$\psi(t,\chi)$ 与 $\psi(t,\chi^*)$ 只差 $p\mid q$ 的素数幂，差的绝对值不超过 $(Q/\log2)\log t$。$\psi(\cdot\,;q,a)$ 单调不减，所以它在 $x$ 处的值夹在它在 $[x-h,x]$ 与 $[x,x+h]$ 上的平均值之间；把平均值按特征展开，主特征给出 $(x\mp h/2)/\varphi(q)$，其余各项由 $\max_\chi\lvert\Delta_\chi\rvert$ 控制。取 $h=\sqrt x$、$y=x+h$、$T=2\sqrt x+2$，得

$$
\Bigl\lvert\psi(x;q,a)-\frac{x}{\varphi(q)}\Bigr\rvert\le\frac h2+y^{1/2}Z_1+\frac{2y^{3/2}}{h}Z_2+\log y+2Q+1.64+\frac{Q}{\log2}\log y .
$$

在 $x\ge65280$ 上把右端各项放大成 $X$、$Q$ 的多项式，就是 $c_1,\dots,c_5$；例如 $c_1=\tfrac5{24}\sqrt{1+65280^{-1/2}}$。最后一个不等号等价于

$$
\bigl[(C-c_1)X^2-c_3X-c_5\bigr]+\bigl[(2C-c_2)X-c_4\bigr]Q+CQ^2\ \ge\ 0,\qquad C=\tfrac{19}{25}.
$$

第一个方括号是 $X$ 的开口向上的二次式，在 $X_0=\log65280$ 处的值至少为 $8.01$，导数至少为 $9.36$；第二个方括号对 $X$ 递增，在 $X_0$ 处至少为 $0.186$。三项在 $X\ge X_0$、$Q\ge0$ 上都非负。

$\lambda_2$、$c_n$、$I$、五个系数和 $X_0$ 处的三个数由上一小节的复算程序用区间算术给出。同类的显式界见[第 3 章引用的 Ernvall-Hytönen 与 Palojärvi 的论文](ch03-s04-s06-periodic-probes-and-rotation-axes.md)（文献结果，未在本书形式化）；这里另行推导，是因为句子需要一条对一切 $q\ge1$ 成立、常数自带出处的界。常数 $19/25$ 远非最优：对 $1\le q\le13$ 与 $q=30,210,2310$，在 $65280\le x\le10^7$ 上逐个跳点计算（`NUM`），$\lvert\psi(x;q,a)-x/\varphi(q)\rvert/(\sqrt x\log^2(qx))$ 的最大值约为 $0.0051$，出现在 $q=3$、$a=1$、$x$ 从左侧趋近 $69991$ 处。

## C.13.4 任意素数秩的除数和界与更小的常数 {#ou-arbitrary-rank-sharper-constant}

沿用[第 15.5.4 节](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-arbitrary-prime-rank-rational-bound)的记号：$c(x)$ 是二进深度，$B=c(n)$，$L=c(B)$，$h_i=\sum_{d=2^i}^{2^{i+1}-1}1/d$。

**手工推导（`ARGUED`）。** 对每个整数 $j\ge1$ 和每个整数 $n\ge16$，

$$
\frac{\sigma_1(n)}{n}<\bigl(A_jL+D_j\bigr)\frac{L}{L-1},\qquad
A_j=2h_j\bigl(1+2^{-j}\bigr),\qquad
D_j=2h_j\Bigl(\frac92+\frac{3}{2^{j+3}}\Bigr)+3h_j+2\sum_{i<j}(h_i-h_j).
$$

$A_j$ 与 $D_j$ 都是有理数。$j=2$ 时 $A_2=319/168$，$D_2=22143/2240$。$j=5$ 时 $A_5<1.446$，$D_5<9.474$，由此对每个 $n\ge16$ 有

$$
\frac{\sigma_1(n)}{n}<\frac32L+22 .
$$

正文的界 $6L^2/(L-1)$ 从 $L=3$ 起弱于它。

证明分五步。取 $q=2^j$，$x=B\ge4$，$S$ 为不超过 $x$ 的全部素数，$P_S=\prod_{p\in S}p/(p-1)$。正文已证大于 $B$ 的素因子对欧拉乘积的贡献小于 $L/(L-1)$，所以 $\sigma_1(n)/n<P_S\cdot L/(L-1)$，只需证 $P_S<A_jL+D_j$。

*权重。* 对素数 $p$，令 $m_p$ 为满足 $p^q\le2^{m}$ 的最小整数 $m$，并置 $w(p)=m_p/q$。于是 $2^{m_p-1}<p^q\le2^{m_p}$，且 $w(p)\le c(p)+1$。

*平均。* 取正文的截断几何变量 $J_p$，截断上限为 $qM$，$M$ 是待定的正整数；再取整数权 $V=\sum_{p\in S}m_pJ_p$。对 $0\le t<qM$，事件 $V\le t$ 的权重恰为 $T(t)/P_S$，其中 $T(t)$ 是 $\prod_pp^{-a_p}$ 对满足 $\sum_pm_pa_p\le t$ 的指数向量求和。由 $\sum_{t<qM}1_{V>t}=\min(V,qM)$ 与 $\mathbb EJ_p\le1/(p-1)$ 得

$$
P_S\,(M-\mu)\ \le\ \frac1q\sum_{t=0}^{qM-1}T(t),\qquad \mu=\sum_{p\in S}\frac{w(p)}{p-1}.
$$

*调和比较。* 满足 $\sum_pm_pa_p\le t$ 的不同指数向量给出不同的整数 $d=\prod_pp^{a_p}$，且 $d^q\le2^t$，故 $d<2^{\lfloor t/q\rfloor+1}$，$T(t)\le\sum_{i\le\lfloor t/q\rfloor}h_i$。由 $h_{i+1}\le h_i$，对每个 $i\ge0$ 有 $\sum_{i'\le i}h_{i'}\le(i+1)h_j+g_j$，其中 $g_j=\sum_{i<j}(h_i-h_j)$。代入并对 $t$ 求和：

$$
P_S\,(M-\mu)\ \le\ h_j\,\frac{M(M+1)}2+g_jM .
$$

*$\mu$ 的有理上界。* 记 $v_p$ 为 $p$ 在 $x!$ 中的指数。下面四条都是整数或有限有理事实。

1. $u<2^{c(u)+1}$，且 $\sum_{u\le x}(c(u)+1)=(L+1)x-2^{L+1}+L+2\le Lx+L+1$，所以 $x!<2^{Lx+L+1}$。再由 $2^{m_p-1}<p^q$ 得 $\sum_p(m_p-1)v_p<q(Lx+L+1)$。
2. 记 $\Omega(u)$ 为 $u$ 的素因子个数（计重数），则 $2^{\Omega(u)}\le u$，所以 $\sum_pv_p=\sum_{u\le x}\Omega(u)\le\sum_{u\le x}c(u)\le(L-1)x+L+1$。
3. 不超过 $x$ 的素数之积小于 $4^x$（由 $\binom{2m+1}{m}<4^m$ 归纳），这样的素数至多 $(x+1)/2$ 个，所以 $\sum_{p\le x}m_p<2qx+(x+1)/2$。
4. $\sum_p(c(p)+1)/(p(p-1))<7/4$。对 $p<2^{10}$ 的 $172$ 个素数精确求和，其值小于 $1.713$；其余按二进块用 $\sum_{d=2^i}^{2^{i+1}-1}1/(d(d-1))=1/(2^i-1)-1/(2^{i+1}-1)$ 求和，至多 $11/1023+2/1024<0.013$。

由 $v_p\ge\lfloor x/p\rfloor>x/p-1$ 得 $x\sum_pw(p)/p<\sum_pw(p)v_p+\sum_pw(p)$。代入前三条，除以 $x$，再用 $(L+1)/x\le3/4$ 与 $x\ge4$：

$$
\sum_{p\le x}\frac{w(p)}p<\Bigl(1+\frac1q\Bigr)L+\frac{11}4+\frac3{8q}.
$$

再由 $w(p)/(p-1)=w(p)/p+w(p)/(p(p-1))$、$w(p)\le c(p)+1$ 与第 4 条，

$$
\mu<\bar\mu:=\Bigl(1+\frac1q\Bigr)L+\frac92+\frac3{8q}.
$$

*取 $M$。* 令 $M=2\lceil\bar\mu\rceil$，则 $M-\mu>M/2$，调和比较给出 $P_S<h_j(M+1)+2g_j<2h_j\bar\mu+3h_j+2g_j=A_jL+D_j$。

$A_j$ 随 $j$ 严格递减。经典分析给出 $h_j\to\log2$，所以这一族乘法常数的下确界是 $2\log2\approx1.3863$，没有哪个 $j$ 取到它。损失出在调和比较：它把小于 $2^{\lfloor t/q\rfloor+1}$ 的 $S$-光滑数放大成了全部整数，$S$-光滑数指素因子都在 $S$ 中的正整数。把其中一部分确定不光滑的整数减掉，常数就降到 $2\log2$ 以下。

**手工推导（`ARGUED`）加精确复算（`CERT`）。** 对每个整数 $n\ge16$，

$$
\frac{\sigma_1(n)}{n}<\frac54L+11 .
$$

它对每个 $L$ 都强于 $\frac32L+22$。它来自下面的一般不等式。记 $R=L+1$，$\lambda=h_{10}-2^{-11}$，$\delta=\frac{145}{28}+\frac Lq$。取整数 $r$ 满足 $R\le r\le(3R+2)/2$，平均长度取 $M=2r$，并记

$$
I(k)=\sum_{d=1}^{M-1-k}\min(d,k),\qquad \psi(k)=\frac{I(k)}{k+1},\qquad \Xi=\sum_{k=R}^{M-2}\psi(k),
$$

$$
\gamma(d)=\alpha d-\alpha_0-\frac{\theta_2d^2+\theta_1d+\theta_0}{R},\qquad \Phi(k)=\frac1{k+1}\sum_{d=1}^{M-1-2k}\max\bigl(\gamma(d),0\bigr),\qquad \Xi'=\sum_{k=R}^{r-1}\Phi(k),
$$

其中 $\alpha=\lambda-h_j/q$，$\alpha_0=g_j/q$，$\theta_2=\frac12\bigl(1+\frac1q\bigr)h_j$，$\theta_1=\bigl(1+\frac1q\bigr)\bigl(\frac12h_j+g_j\bigr)+\frac{145}{28}h_j$，$\theta_0=\frac{145}{28}g_j$。则对每个整数 $j\ge1$，

$$
P_S\,(2r-\mu)<h_j\,r(2r+1)+2g_jr-\lambda\bigl(\Xi-\psi(R)\,\delta\bigr)-\bigl(\Xi'-\Phi(R)\,\delta\bigr).
$$

含 $\Xi$ 的一项与含 $\Xi'$ 的一项分别来自下面的第一层与第二层扣除。证明沿用上面的权重、平均与 $\mu$ 的上界。前六步证明一般不等式，后两步由它得到 $\frac54L+11$。

*两侧的二进估计。* 记 $\beta_K=\sum_{p<2^{K+1}}w(p)/p$。对每个整数 $K\ge2$，

$$
K-\frac{11}4<\beta_K<\Bigl(1+\frac1q\Bigr)K+\frac{17}7 .
$$

取 $N=2^{K+1}-1$，并让 $v_p$ 表示 $p$ 在 $N!$ 中的指数。此时 $\sum_{u\le N}c(u)=(K-1)(N+1)+2$。上界重复“$\mu$ 的有理上界”的前三条：$N!<2^{K(N+1)+1}$，$\sum_pv_p\le(K-1)(N+1)+2$，$\sum_{p\le N}m_p<2qN+(N+1)/2$，再由 $v_p>N/p-1$ 得

$$
\beta_K<\Bigl(1+\frac1q\Bigr)K+2+\frac{K+1}N+\frac1q\Bigl(\frac{2K+3}{2N}-\frac12\Bigr).
$$

$K=2$ 时后两项是 $3/7$ 与 $0$；$K\ge3$ 时 $(K+1)/N\le4/15$，括号为负。下界用相反方向的事实：$u\ge2^{c(u)}$ 给出 $N!\ge2^{(K-1)(N+1)+2}$，$p^q\le2^{m_p}$ 再给出 $\sum_pm_pv_p\ge q\bigl((K-1)(N+1)+2\bigr)$，而 $v_p=\sum_{i\ge1}\lfloor N/p^i\rfloor<N/(p-1)$。所以 $\sum_{p\le N}w(p)/(p-1)>K-1$，减去第 4 条的 $7/4$ 即得下界。

*扣除。* 设 $\tau=\lfloor t/q\rfloor$，$k\ge R$。二进块 $[2^k,2^{k+1})$ 里的素数 $p$ 都大于 $x$。取这样的 $p$ 和一个素因子都小于 $2^k$ 的整数 $1\le e<2^{\tau-k}$，乘积 $d=pe$ 小于 $2^{\tau+1}$，且不是 $S$-光滑数。$p$ 是 $d$ 的最大素因子，$e=d/p$，所以不同的 $(p,e)$ 给出不同的 $d$，没有重复扣除。记 $W_k=\sum_{2^k\le p<2^{k+1}}1/p$，并记 $E(\tau,k)$ 为这些 $e$ 的倒数和，就有

$$
T(t)\le\sum_{i\le\tau}h_i-\sum_{k=R}^{\tau-1}W_k\,E(\tau,k) .
$$

*两层。* 记 $n=\tau-k$。小于 $2^k$ 的整数的素因子都小于 $2^k$，所以 $E(\tau,k)\ge\sum_{i<\min(n,k)}h_i$，这是第一层。$n>k$ 时，小于 $2^n$ 而有素因子不小于 $2^k$ 的整数可以写成 $p'e'$：$p'$ 是它的最大素因子，落在某个块 $[2^{k'},2^{k'+1})$ 里，$k\le k'<n$，而 $1\le e'<2^{n-k'}$。这些整数的倒数和至多 $\sum_{k'=k}^{n-1}W_{k'}\sum_{i<n-k'}h_i$，从 $\sum_{i<n}h_i$ 里减去它，得到 $E(\tau,k)$ 的另一个下界。两个下界合起来是

$$
E(\tau,k)\ge\sum_{i<\min(n,k)}h_i+\max\bigl(G(n,k),0\bigr),\qquad G(n,k)=\sum_{i=k}^{n-1}h_i-\sum_{k'=k}^{n-1}W_{k'}\sum_{i<n-k'}h_i ,
$$

其中 $n\le k$ 时两个和都是空的，$G(n,k)=0$。$G$ 是第二层。

*$h_i$ 的有理下界。* 记 $\eta_N=\sum_{d=N+1}^{2N}1/d$。于是 $\eta_{N+1}-\eta_N=1/((2N+1)(2N+2))>0$，$h_i=\eta_{2^i}+2^{-i-1}$，$\lambda=\eta_{2^{10}}$。所以 $i\ge10$ 时 $h_i>\eta_{2^i}\ge\lambda$，$i<10$ 时 $h_i\ge h_{10}>\lambda$。又 $1/((2u+1)(2u+2))<\frac14\bigl(\frac1u-\frac1{u+1}\bigr)$，所以 $N<2^{10}$ 时 $\lambda-\eta_N<\frac14\bigl(\frac1N-2^{-10}\bigr)$。于是对每个 $N\ge1$ 有 $\eta_N>\lambda-1/(4N)$。

*第二层的下界。* 设 $n>k\ge R$，$d=n-k$。由 $p^q\le2^{m_p}$，块 $[2^{k'},2^{k'+1})$ 里的素数满足 $w(p)\ge k'$，所以 $W_{k'}\le(\beta_{k'}-\beta_{k'-1})/k'$。调和比较对每个整数 $u\ge1$ 给出 $\sum_{i<u}h_i\le uh_j+g_j$。记 $F(k')=\bigl((n-k')h_j+g_j\bigr)/k'$，它为正，且随 $k'$ 递减。对 $k'$ 分部求和，再对 $\beta_{k'}$（$k'\ge k$）用上界、对 $\beta_{k-1}$ 用下界：

$$
\sum_{k'=k}^{n-1}W_{k'}\sum_{i<n-k'}h_i\le\sum_{k'=k}^{n-1}\bigl(\beta_{k'}-\beta_{k'-1}\bigr)F(k')<\Bigl(1+\frac1q\Bigr)\sum_{k'=k}^{n-1}F(k')+\Bigl(\frac{145}{28}+\frac{k-1}q\Bigr)F(k) .
$$

由 $1/k'\le1/k$，右端小于 $(\theta_2d^2+\theta_1d+\theta_0)/k+(dh_j+g_j)/q$。再由 $\sum_{i=k}^{n-1}h_i>\lambda d$ 与 $k\ge R$ 得

$$
G(n,k)>\gamma(n-k) .
$$

*分部求和。* 对 $\tau<M$ 求和。第一层用 $h_i>\lambda$，扣除的量大于 $\lambda\sum_{k=R}^{M-2}W_kI(k)$。第二层里 $\tau=2k+d$，$1\le d\le M-1-2k$，扣除的量不小于 $\sum_{k=R}^{r-1}W_k\,(k+1)\,\Phi(k)$。由 $w(p)\le c(p)+1$ 得 $W_k\ge(\beta_k-\beta_{k-1})/(k+1)$。逐项比较两个和得 $I(k)-I(k+1)=\min(M-1-k,k)-\max(0,M-2-2k)$，它在 $k\ge R$ 且 $M\le3R+2$ 时非负，所以 $\psi$ 在 $R\le k\le M-1$ 上不增，且 $\psi(M-1)=0$。置 $\varepsilon_k=\beta_k-k$，则

$$
\sum_{k=R}^{M-2}\psi(k)\bigl(\beta_k-\beta_{k-1}\bigr)=\Xi+\psi(M-2)\,\varepsilon_{M-2}-\psi(R)\,\varepsilon_{L}+\sum_{k=R}^{M-3}\bigl(\psi(k)-\psi(k+1)\bigr)\varepsilon_k .
$$

对 $k\ge R$ 用 $\varepsilon_k>-11/4$，对 $\varepsilon_L$ 用上界 $L/q+17/7$，右端大于 $\Xi-\psi(R)\,\delta$。$\Phi$ 非负，在 $R\le k\le r$ 上不增，且 $\Phi(r)=0$；把 $\psi$ 与 $M-1$ 换成 $\Phi$ 与 $r$，同一恒等式给出 $\sum_{k=R}^{r-1}\Phi(k)(\beta_k-\beta_{k-1})\ge\Xi'-\Phi(R)\,\delta$。与平均和调和比较合并，即得一般不等式。

*主项。* 把 $I(k)=k\bigl(M-\frac{3k+1}2\bigr)+\frac12(2k+1-M)_+(2k-M)_+$ 代入并求和，其中 $t_+=\max(t,0)$：

$$
\Xi=\frac{(2r-R-1)(2r-3R+10)}4-(r-1)(r+3)+(2r+1)\Bigl(r\,\eta_r-\frac12-\sum_{u=R+1}^{r}\frac1u\Bigr),\qquad \psi(R)=\frac{R(4r-3R-1)}{2(R+1)} .
$$

由 $\eta_r>\lambda-1/(4r)$ 与 $\sum_{u=R+1}^{r}1/u\le(r-R)/(R+1)$，

$$
\Xi>2\lambda r^2-2rR+\frac34R^2+(1+\lambda)r-\frac74R-\frac14-\frac{(2r+1)(r-R)}{R+1} .
$$

对 $\Xi'$，记 $m=r-R$，$Q(D)=\sum_{d=1}^{D}\gamma(d)$。$(k+1)\Phi(k)$ 与 $1/(k+1)$ 都随 $k$ 不增。两个同向单调的序列 $u_k$、$v_k$ 满足 $m\sum u_kv_k\ge\sum u_k\sum v_k$，这由 $\sum_{k,k'}(u_k-u_{k'})(v_k-v_{k'})\ge0$ 展开得到；而 $\sum_{k=R}^{r-1}1/(k+1)\ge m^2/\sum_{k=R}^{r-1}(k+1)=2m/(R+r+1)$。再由 $\max(\gamma,0)\ge\gamma$，

$$
\Xi'\ge\frac{2}{R+r+1}\sum_{i=0}^{m-1}Q(2i+1)=\frac{2}{R+r+1}\Bigl[\Bigl(\alpha-\frac{\theta_1}R\Bigr)\frac{m(m+1)(4m-1)}6-\frac{\theta_2}R\cdot\frac{m(m+1)(4m^2-1)}6-\Bigl(\alpha_0+\frac{\theta_0}R\Bigr)m^2\Bigr].
$$

*取 $r$。* 取 $j=9$ 与 $r=\lceil3R/2\rceil$，于是 $2m-1\le R$。$\gamma$ 是 $d$ 的凹函数；由 $\alpha>\alpha_0$ 与 $\alpha>\theta_2$，$R\,\gamma(1)$ 与 $\gamma(R)$ 都随 $R$ 递增，$R=16$ 时两者为正。所以 $R\ge16$ 时 $\gamma$ 在 $1\le d\le R$ 上为正，$\Phi(R)=Q(2m-1)/(R+1)$。`CERT` 复算程序用精确有理数核对三件事。其一，$R\ge16$ 时把 $\Xi$、$\Xi'$ 换成上面的下界后，一般不等式的右端不超过 $\bigl(\frac54L+9\bigr)(2r-\bar\mu)$：两端之差乘以 $R(R+1)(R+r+1)$ 后，在 $R$ 的每个奇偶类上是五次多项式，程序核对它在起点的值与各阶差分非负。所以 $L\ge15$ 时 $P_S<\frac54L+9$，乘以 $L/(L-1)$ 后不超过 $\frac54L+11$。其二，$2\le L\le14$ 时直接算出 $\prod_{p<2^{L+1}}p/(p-1)$，乘以 $L/(L-1)$ 后小于 $\frac54L+11$。其三，取 $L=3,4,5$ 并让 $S$ 为 $2^{L+1}$ 以下的全部素数，从 $P_S(M-\mu)$ 到一般不等式右端的每个中间不等式都成立；对 $q=512$ 与 $2\le K\le17$，两侧的二进估计成立；对 $q=512$ 与 $16\le k<n\le20$，用 $2^{20}$ 以下的素数算出的 $G(n,k)$ 大于 $\gamma(n-k)$ 中把 $R$ 换成 $k$ 所得的值，这是“第二层的下界”在用 $k\ge R$ 之前的形式。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/large-prime-removal-certificate.py)

第二层不能省。只扣第一层并让 $r/R$ 接近一个定值 $\kappa$ 时，右端除以 $2r-\bar\mu$，关于 $L$ 的首项系数是

$$
a_j(\kappa)=\frac{2(h_j-\lambda^2)\kappa^2+2\lambda\kappa-\frac34\lambda+\frac{\lambda}{q}\bigl(2\kappa-\frac32\bigr)}{2\kappa-1-\frac1q}.
$$


同样的论证对每个 $i$ 给出下界 $h_i-2^{-i-1}$，可以代替 $\lambda$。令 $i\to\infty$、$j\to\infty$，经典分析给出 $a_j(\kappa)\to\log2\cdot\frac{2(1-\log2)\kappa^2+2\kappa-3/4}{2\kappa-1}$。它在 $\kappa=\frac12+\frac12\sqrt{1+\frac1{2(1-\log2)}}\approx1.3108$ 处最小，所以只扣第一层时，乘法常数的下确界是

$$
\log2\cdot\Bigl(2-\log2+\sqrt{(1-\log2)\bigl(\tfrac32-\log2\bigr)}\Bigr)\approx1.2507>\frac54 .
$$

加上第二层并取 $r=\lceil3R/2\rceil$，$j=9$ 时首项系数小于 $1.2452$；在同一极限下它趋于 $\log2\cdot\bigl(\frac{67}{20}-\frac94\log2\bigr)\approx1.2410$。

另一方面，[`gronwall_envelopes`](lean:D5/S3/Weil/GronwallLowerEnvelope.gronwall_envelopes) 说明对任意 $\varepsilon>0$ 都有任意大的 $n$ 满足 $\sigma_1(n)\ge(1-\varepsilon)e^\gamma n\log\log n$，而 $\log\log n\ge L\log2+\log\log2$。因此任何对全部 $n$ 成立的界 $\sigma_1(n)/n\le aL+b$ 都必须有 $a\ge e^\gamma\log2\approx1.2345$。$\frac54$ 与这个下界只差因子 $1.013$；不扣时差 $2/e^\gamma\approx1.123$。

这条下界要用实数、$e^\gamma$ 与 $\log\log n$。只用整数与有限有理事实，也能从下侧夹住乘法常数。

**手工推导（`ARGUED`）加精确复算（`CERT`）。** 对每个整数 $L\ge2$，存在整数 $n$ 满足 $c(c(n))=L$ 且

$$
\frac{\sigma_1(n)}{n}>\max\Bigl(\frac76L-13,\ \frac65L-18\Bigr).
$$

所以任何对全部 $n\ge16$ 成立的界 $\sigma_1(n)/n\le aL+b$ 都有 $a\ge\frac65$，而上面已证 $a=\frac54$ 可行。本小节末尾换一种权，把这两个数改进为 $1.2345$ 与 $1.2346$。满足 $c(c(n))=L$ 的 $n$ 只有有限个，取其中 $\sigma_1(n)/n$ 最大的一个，所以只需对两个界分别给出 $n$。第一个界在 $L<150$ 时较大，它只减去一个和，证明分六步。第二个界再加回一个和，另用五步。素数仍只通过两侧的二进估计进入。

*构造。* 取整数 $m\ge3$，置 $k=3m$，$D=8m$，

$$
n_m=\prod_{p<2^k}p^{a_p},\qquad p^{a_p}<2^D\le p^{a_p+1}.
$$

记 $\Psi(D,k)$ 为素因子都小于 $2^k$ 的整数 $1\le e<2^D$ 的倒数和。这样的 $e$ 所含的每个素数幂都小于 $2^D$，所以 $e$ 整除 $n_m$，于是 $\sigma_1(n_m)/n_m=\sum_{d\mid n_m}1/d\ge\Psi(D,k)$。

*大小。* 设 $i\ge2$。块 $[2^i,2^{i+1})$ 里的素数在 $(2^{i+1})!$ 中的指数是 $1$，在 $(2^i)!$ 中的指数是 $0$，所以它们的乘积整除 $\binom{2^{i+1}}{2^i}$，小于 $4^{2^i}$。每个这样的素数又大于 $2^i$，所以个数小于 $2^{i+1}/i$。块 $[2,4)$ 里有两个素数。于是小于 $2^k$ 的素数至多 $s_k=\sum_{i=1}^{k-1}2^{i+1}/i$ 个。$s_6=512/15<128/3$，且 $s_{k+1}=s_k+2^{k+1}/k$；归纳步等价于 $(2k-3)(k-2)\le2k(k-3)$，即 $k\ge6$，所以 $k\ge6$ 时 $s_k\le2^{k+1}/(k-3)$。由 $p^{a_p}<2^D$ 得 $n_m<2^{Ds_k}$，而 $k\ge9$ 时 $Ds_k\le\frac{8k}3\cdot\frac{2^{k+1}}{k-3}\le2^{k+3}$。所以 $c(c(n_m))\le k+2$。

*一层。* 上侧证明里的 $E(\tau,k)$ 就是 $\Psi(\tau-k,k)$。“两层”一步的第二个下界和“第二层的下界”里的分部求和只用到 $K\ge2$ 时的两侧二进估计，不依赖 $R$。所以对 $D>k\ge3$ 有

$$
\Psi(D,k)\ \ge\ \sum_{i<D}h_i-\sum_{k'=k}^{D-1}W_{k'}\sum_{i<D-k'}h_i\ >\ \lambda D-\Bigl(1+\frac1q\Bigr)\sum_{k'=k}^{D-1}F(k')-\Bigl(\frac{145}{28}+\frac{k-1}q\Bigr)F(k),
$$

其中 $F(k')=\bigl((D-k')h_j+g_j\bigr)/k'$。上侧在这里把 $1/k'$ 放大成 $1/k$。下侧要把被减去的和估得更准，所以保留 $\sum1/k'$。

*弦。* 对整数 $a<b$ 与 $a\le x\le b$，由 $(x-a)(x-b)\le0$ 得 $1/x\le(a+b-x)/(ab)$。对 $x$ 求和，$\sum_{x=a}^{b-1}1/x\le\frac12\bigl(\frac ba-\frac ab\bigr)+\frac12\bigl(\frac1a-\frac1b\bigr)$。把 $3m\le k'<8m$ 分成五段 $im\le k'<(i+1)m$，$3\le i\le7$：

$$
\sum_{k'=3m}^{8m-1}\frac1{k'}\ \le\ \frac12\sum_{i=3}^{7}\Bigl(\frac{i+1}i-\frac i{i+1}\Bigr)+\frac12\Bigl(\frac1{3m}-\frac1{8m}\Bigr)=\frac{1661}{1680}+\frac5{48m}.
$$

*常数。* $\sum_{k'=k}^{D-1}F(k')=(Dh_j+g_j)\sum_{k'=k}^{D-1}1/k'-(D-k)h_j$。代入弦的界，按 $m$ 整理：

$$
\Psi(8m,3m)>\Bigl[8\lambda-\Bigl(1+\frac1q\Bigr)\frac{611}{210}h_j-\frac5qh_j\Bigr]m-\Bigl(1+\frac1q\Bigr)\Bigl(\frac56h_j+\frac{1661}{1680}g_j+\frac{5g_j}{48m}\Bigr)-\Bigl(\frac{145}{28}-\frac1q\Bigr)\Bigl(\frac53h_j+\frac{g_j}{3m}\Bigr)-\frac{g_j}q .
$$

取 $j=9$。`CERT` 方括号大于 $\frac72$；被减去的三项之和随 $m$ 增大而减小，$m=3$ 时小于 $\frac{15}2$。所以 $m\ge3$ 时 $\sigma_1(n_m)/n_m>\frac72m-\frac{15}2$。

*换成 $L$。* 设 $L\ge11$，取 $m=\lfloor(L-2)/3\rfloor$，则 $m\ge3$，$3m\ge L-4$，$c(c(n_m))\le3m+2\le L$。$c(n_m)\ge2^L$ 时取 $n=n_m$，否则取 $n=2^sn_m$，$s=2^L-c(n_m)$；两种情形都有 $c(c(n))=L$。$n_m$ 的因子都是 $n$ 的因子，所以

$$
\frac{\sigma_1(n)}{n}\ge\frac{\sigma_1(n_m)}{n_m}>\frac72m-\frac{15}2\ge\frac76(L-4)-\frac{15}2>\frac76L-13 .
$$

$L\le12$ 时 $\frac76L-13\le1$，而 $n\ge2$ 时 $\sigma_1(n)/n>1$。

`CERT` 同一个复算程序的第四部分核对：$2^{24}$ 以下每个块的素数个数、$6\le k\le200$ 的 $s_k$ 与 $m\le4$ 的 $c(c(n_m))$；$m\le120$ 的弦界；$m=1,2$ 时在真实素数上从 $\sigma_1(n_m)/n_m$ 到分部求和之前的每个中间不等式，以及 $m=1,2,3$ 时分部求和这一步；最后是上面的常数。

*加回一个和。* 设 $k\ge3$，$k<D\le3k+3$，记 $S(m)=\sum_{i<m}h_i$。“两层”一步把 $e'$ 放大成了小于 $2^{D-k'}$ 的全部整数。其实 $e'$ 的素因子都不超过 $p'$，所以被减去的倒数和至多 $\sum_{k'=k}^{D-1}W_{k'}\Psi(D-k',k'+1)$。记 $m=D-k'$。“扣除”一步给出 $\Psi(m,k'+1)$ 的上界：取块 $[2^{\kappa},2^{\kappa+1})$ 里的素数 $p''$，$\kappa\ge k'+1$，再取素因子都小于 $2^{\kappa}$ 的整数 $1\le e''<2^{m-\kappa-1}$。乘积 $p''e''$ 小于 $2^m$，两两不同，且有素因子不小于 $2^{k'+1}$。由 $D\le3k'+3$ 得 $m-\kappa-1\le\kappa$，所以每个 $e''<2^{m-\kappa-1}$ 都合格，它们的倒数和是 $S(m-\kappa-1)$。于是 $\Psi(D-k',k'+1)\le S(D-k')-G(k')$，其中

$$
G(k')=\sum_{\kappa=k'+1}^{D-k'-2}W_{\kappa}\,S(D-k'-\kappa-1).
$$

记 $K=\lfloor(D-3)/2\rfloor$；$k'>K$ 时 $G(k')$ 是空和。所以

$$
\Psi(D,k)\ \ge\ S(D)-\sum_{k'=k}^{D-1}W_{k'}S(D-k')+\sum_{k'=k}^{K}W_{k'}G(k').
$$

被减去的和照“一层”处理，下面估计加回的和。

*内层。* 固定 $k\le k'\le K$。“分部求和”一步的恒等式对任何非负且不增的 $\varphi$ 与整数 $3\le a\le b$ 给出

$$
\sum_{\kappa=a}^{b}\varphi(\kappa)\bigl(\beta_\kappa-\beta_{\kappa-1}\bigr)\ \ge\ \sum_{\kappa=a}^{b}\varphi(\kappa)-\delta_a\,\varphi(a),\qquad \delta_a=\frac{145}{28}+\frac{a-1}q .
$$

由 $W_{\kappa}\ge(\beta_{\kappa}-\beta_{\kappa-1})/(\kappa+1)$，可取 $\varphi(\kappa)=S(D-k'-1-\kappa)/(\kappa+1)$ 与 $a=k'+1$。求和项用 $S(m)\ge\lambda m$，被减去的一项用 $S(m)\le mh_j+g_j$ 与 $\delta_{k'+1}\le\delta^*=\frac{145}{28}+\frac Kq$：

$$
\begin{aligned}
G(k')&\ \ge\ \lambda J(k')-B(k'),\\
J(k')&=\sum_{x=k'+2}^{D-k'-1}\frac{D-k'-x}{x},\qquad B(k')=\delta^*\,\frac{(D-2k'-2)h_j+g_j}{k'+2}.
\end{aligned}
$$

*外层。* $J$ 非负，$B$ 为正，$J(k')/(k'+1)$ 与 $B(k')/k'$ 都随 $k'$ 不增。正的部分与负的部分各自单调，所以分开估计。含 $J$ 的和用 $W_{k'}\ge(\beta_{k'}-\beta_{k'-1})/(k'+1)$ 与上一步的不等式；含 $B$ 的和用 $W_{k'}\le(\beta_{k'}-\beta_{k'-1})/k'$ 与“第二层的下界”里的分部求和：

$$
\sum_{k'=k}^{K}W_{k'}G(k')\ \ge\ \lambda\Bigl(\mathcal D-\delta_k\frac{J(k)}{k+1}\Bigr)-\Bigl(1+\frac1q\Bigr)\sum_{k'=k}^{K}\frac{B(k')}{k'}-\delta_k\frac{B(k)}{k},
$$

其中

$$
\mathcal D=\sum_{k'=k}^{K}\frac{J(k')}{k'+1}=\sum_{k<a<b\le D-a}\frac{D+1-a-b}{ab}.
$$

再把两处分母放大：$J(k)\le\frac{(D-2k-2)(D-2k-1)}{2(k+2)}$，$\sum_{k'=k}^{K}B(k')/k'\le\frac{\delta^*}{k(k+2)}\sum_{k'=k}^{K}\bigl((D-2k'-2)h_j+g_j\bigr)$。

*切线。* 取 $D=3k$ 与 $k=4s$。于是 $K=6s-2$，上一步末尾的和有 $\frac12(k-2)$ 项，$\sum_{k'=k}^{K}(D-2k'-2)=\frac14k(k-2)$。$\sum_{x=4s}^{12s-1}1/x$ 用八段弦，至多 $\frac{30581}{27720}+\frac1{12s}$。$\mathcal D$ 要从下侧估计，改用切线：对 $c>0$ 与 $x>0$，由 $(x-c)^2\ge0$ 得 $1/x\ge(2c-x)/c^2$。对 $is\le a<(i+1)s$ 取 $c=(i+\frac12)s$，对 $i's<b\le(i'+1)s$ 取 $c=(i'+\frac12)s$。两个切线值都为正，权 $D+1-a-b$ 也为正，所以把 $1/(ab)$ 换成两个切线值的乘积，得到 $\mathcal D$ 的下界 $\mathcal D^-$。求和范围里 $(i,i')$ 只取六对，每一对上求和的端点都是 $s$ 的一次式，所以 $s^4\mathcal D^-$ 是 $s$ 的至多五次的多项式。

*合并。* 以上各步合起来是 $\Psi(12s,4s)>\Lambda(s)$，其中

$$
\begin{aligned}
\Lambda(s)={}&\lambda D-\Bigl(1+\frac1q\Bigr)\Bigl[(Dh_j+g_j)\Bigl(\frac{30581}{27720}+\frac1{12s}\Bigr)-2kh_j\Bigr]-\delta_k\,\frac{2kh_j+g_j}{k}\\
&+\lambda\Bigl(\mathcal D^--\delta_k\,\frac{(k-2)(k-1)}{2(k+1)(k+2)}\Bigr)\\
&-\frac{\delta^*}{k(k+2)}\Bigl[\Bigl(1+\frac1q\Bigr)\Bigl(\frac{k(k-2)}4h_j+\frac{k-2}2g_j\Bigr)+\delta_k\bigl((k-2)h_j+g_j\bigr)\Bigr].
\end{aligned}
$$

第一行是“一层”，后两行是加回的和。$\Lambda(s)$ 乘以 $s^4(4s+1)(4s+2)$ 后是 $s$ 的至多七次的多项式。取 $j=9$。`CERT` 多项式 $s^4(4s+1)(4s+2)\bigl(\Lambda(s)-\frac65\cdot4s+12\bigr)$ 在 $s=3$ 处的值为正，前七阶差分都非负。所以 $k=4s\ge12$ 时 $\Psi(3k,k)>\frac65k-12$。$\Lambda(s)/(4s)$ 的极限约为 $1.2027$（`NUM`）。

“大小”一步对 $D=3k$ 给出 $Ds_k\le3k\cdot\frac{2^{k+1}}{k-3}\le2^{k+3}$，只要 $k\ge12$。所以把“构造”里的 $D$ 换成 $3k$ 所得的整数 $n'_k$ 满足 $c(c(n'_k))\le k+2$ 与 $\sigma_1(n'_k)/n'_k\ge\Psi(3k,k)$。设 $L\ge14$，取 $k=4\lfloor(L-2)/4\rfloor$，则 $k\ge12$，$k\ge L-5$，$k+2\le L$。同“换成 $L$”一步，必要时乘上 $2$ 的幂，得到 $c(c(n))=L$ 的 $n$，并且

$$
\frac{\sigma_1(n)}{n}>\frac65k-12\ge\frac65(L-5)-12=\frac65L-18 .
$$

$L\le15$ 时 $\frac65L-18\le0$。

`CERT` 复算程序的第五部分核对：$s\le12$ 时的弦界、切线下界与每个切线值为正，以及 $J(k)$ 与 $\sum B(k')/k'$ 的上界，都用精确有理数逐项求和；$12\le k\le200$ 时的大小条件；在真实素数上，$(k,D)=(3,9),(3,12),(4,12),(4,15),(5,15)$ 时“加回一个和”末尾的不等式；$s=1,2$ 时在 $2^{24}$ 以下的真实素数上，被减去的和小于、加回的和大于 $\Lambda(s)$ 里与之对应的部分；最后是上面的多项式与常数。

**手工推导（`ARGUED`）。** 上侧与下侧的各层来自同一个恒等式：最大素因子为 $p$ 的整数 $d=pe$ 里，$e$ 取遍素因子不超过 $p$ 的一切整数。把它逐层展开，上界与下界交替出现。把素数倒数和换成积分以后，上侧展开到第 $s$ 层得到的乘法常数是 $c_s\log2$，其中

$$
e^\gamma\le c_s\le e^\gamma+\frac1s\int_{s+1}^\infty(u-s-1)\,\rho(u)\,du ,
$$

这里 $\rho$ 是 Dickman 函数，推导用到 $\int_0^\infty\rho=e^\gamma$（文献结果，未在本书形式化）。右端趋于 $e^\gamma$。下侧展开到第 $s$ 层时，对 $D\le(s+1)k$ 是等式，乘法常数至少是 $\log2\cdot\int_0^{s+1}\rho$，它随 $s$ 递增并趋于 $e^\gamma\log2$。所以在这一极限下，两侧逐层加深时乘法常数都趋于 $e^\gamma\log2$。数值上（`NUM`）$c_1\log2\approx1.25074$，$c_2\log2\approx1.23490$，$\log2\cdot\int_0^2\rho\approx1.11854$，$\log2\cdot\int_0^3\rho\approx1.21961$，而 $e^\gamma\log2\approx1.23455$。一层的下界在 $D>2k$ 时不再是等式，但仍然成立：记 $u=D/k$，它的首项是 $\log2\cdot(2u-1-u\log u)$，在 $u=e$ 处最大，为 $(e-1)\log2\approx1.19102$，所以一层取不到 $\frac65$。上面的有理证明在上侧用两层取到 $\frac54$，在下侧用一层取到 $\frac76$、用两层取到 $\frac65$；更深各层的有理证明本书没有给出。

逐层展开每加深一层，乘法常数只移动一小步。换一条路可以把两侧直接夹到四位小数：给每个整数乘上一个随大小几何衰减的权。欧拉乘积于是拆成两个因子，一个与带权的调和和比较，另一个与截断的指数和比较，两者都能用有限的有理事实从两侧估计。同一组二进估计还给出两个不同深度上乘积之比的界，把结果传到每一个深度。

**手工推导（`ARGUED`）加精确复算（`CERT`）。** 记 $P_K=\prod_{p<2^K}p/(p-1)$。对每个整数 $K\ge1$，

$$
\frac{2469}{2000}K-8<P_K<\frac{6173}{5000}K+9 .
$$

由此，对每个整数 $n\ge16$，

$$
\frac{\sigma_1(n)}{n}<\frac{6173}{5000}L+12 ,
$$

而对每个整数 $L\ge2$，存在整数 $n$ 满足 $c(c(n))=L$ 且

$$
\frac{\sigma_1(n)}{n}>\frac{2469}{2000}L-11 .
$$

所以任何对全部 $n\ge16$ 成立的界 $\sigma_1(n)/n\le aL+b$ 都有 $a\ge1.2345$，而 $a=1.2346$ 可行；上面由实数给出的 $e^\gamma\log2\approx1.234545$ 落在两者之间。上侧在 $L\ge65$ 时强于 $\frac54L+11$，下侧对每个 $L$ 都强于 $\frac76L-13$ 与 $\frac65L-18$。证明分十六步，素数仍只通过两侧的二进估计进入。

*乘法权。* 取整数 $j\ge1$，$q=2^j$，再取有理数 $0<y<1$，置 $\xi=y^q$，$\xi_1=y^{q+1}$。记 $v_p(e)$ 为素数 $p$ 在整数 $e$ 中的指数，把 $w$ 延拓到正整数：$w(e)=\sum_pv_p(e)\,w(p)$。于是 $w(de)=w(d)+w(e)$，$\xi^{w(e)}=y^{qw(e)}$ 是有理数。设 $2^i\le e<2^{i+1}$。由 $p^q\le2^{m_p}$ 得 $e^q\le2^{qw(e)}$，所以 $w(e)\ge i$。由 $2^{m_p-1}<p^q$ 得 $2^{qw(e)-\Omega(e)}\le e^q<2^{q(i+1)}$，而 $\Omega(e)\le i$，所以 $qw(e)<(q+1)(i+1)$。于是

$$
\xi_1^{\,i+1}\le\xi^{w(e)}\le\xi^{i}.
$$

*拆开乘积。* 对每个素数 $p$ 记 $y_p=\bigl(1-\xi^{w(p)}\bigr)/(p-1)$，则 $p/(p-1)=\bigl(1-\xi^{w(p)}/p\bigr)^{-1}(1+y_p)$。所以

$$
P_K=Z\prod_{p<2^K}(1+y_p),\qquad Z=\prod_{p<2^K}\Bigl(1-\frac{\xi^{w(p)}}p\Bigr)^{-1}.
$$

*$Z$ 的上侧。* 记 $u_p=\xi^{w(p)}/p$，它小于 $\frac12$。对整数 $A\ge1$ 置 $Z_A=\prod_{p<2^K}(1+u_p+\dots+u_p^A)$。把它展开，得到 $\xi^{w(e)}/e$ 对两两不同的整数 $e$ 的和：$e$ 取遍素因子都小于 $2^K$、各指数不超过 $A$ 的整数。这些 $e$ 都小于某个 $2^{I+1}$，而 $\xi^{w(e)}\le\xi^{c(e)}$，所以

$$
Z_A\le\sum_{i\le I}\xi^ih_i\le\sum_{i<j}(h_i-h_j)+h_j\sum_{i\le I}\xi^i<g_j+\frac{h_j}{1-\xi}.
$$

又 $Z_A=Z\prod_p\bigl(1-u_p^{A+1}\bigr)\ge Z\bigl(1-\pi_K2^{-A-1}\bigr)$，其中 $\pi_K$ 是小于 $2^K$ 的素数个数。$A$ 可以任意大，所以 $Z\le g_j+h_j/(1-\xi)$。

*$Z$ 的下侧。* 设 $K\ge3$，$n>K$。小于 $2^n$ 的整数里每个素数的指数都小于 $n$，所以 $Z\ge Z_n\ge\Sigma_n-\Sigma_n^*$，其中 $\Sigma_n=\sum_{e<2^n}\xi^{w(e)}/e$，$\Sigma_n^*$ 是其中有素因子不小于 $2^K$ 的各项之和。这样的 $e$ 可以写成 $pe'$，$p\ge2^K$ 是素数，$e'<2^n$，而 $\xi^{w(pe')}=\xi^{w(p)}\xi^{w(e')}$，所以 $\Sigma_n^*\le\Sigma_n\sum_{2^K\le p<2^n}\xi^{w(p)}/p$。块 $[2^k,2^{k+1})$ 里的素数满足 $w(p)\ge k$，于是 $\xi^{w(p)}/p\le\frac{\xi^k}k\cdot\frac{w(p)}p$。$\xi^k/k$ 为正且随 $k$ 递减，“第二层的下界”里的分部求和给出

$$
\sum_{2^K\le p<2^n}\frac{\xi^{w(p)}}p\le\sum_{k=K}^{n-1}\frac{\xi^k}k\bigl(\beta_k-\beta_{k-1}\bigr)<\Bigl(1+\frac1q\Bigr)\sum_{k=K}^{n-1}\frac{\xi^k}k+\delta_K\,\frac{\xi^K}K\le\bar\omega,
$$

$$
\omega=\frac{\xi^K}{K(1-\xi)},\qquad\bar\omega=\Bigl(1+\frac1q\Bigr)\omega+\delta_K\,\frac{\xi^K}K,\qquad\delta_K=\frac{145}{28}+\frac{K-1}q .
$$

另一方面，由“乘法权”一步，$\Sigma_n\ge\sum_{i<n}\xi_1^{\,i+1}h_i$。记 $\lambda_j=h_j-2^{-j-1}$；“$h_i$ 的有理下界”一步的论证对每个 $i\ge0$ 给出 $h_i>\lambda_j$。所以 $\bar\omega<1$ 时，对每个 $n>K$，

$$
Z\ \ge\ \lambda_j\,\xi_1\,\frac{1-\xi_1^{\,n}}{1-\xi_1}\,(1-\bar\omega).
$$

$\xi_1^{\,n}$ 可以小于任何正有理数，所以 $Z\ge\lambda_j\,\frac{\xi_1}{1-\xi_1}\,(1-\bar\omega)$。

*素数和。* 对 $1/q$ 的正整数倍 $t$ 记 $f(t)=(1-\xi^t)/t$。$f(m/q)=q(1-y)\,(1+y+\dots+y^{m-1})/m$ 是一列递减的项的平均，所以 $f$ 不增，$t\ge1$ 时 $f(t)\le f(1)=1-\xi$。$y_p=f(w(p))\cdot\frac{w(p)}{p-1}$，而块 $[2^k,2^{k+1})$ 里的素数满足 $k\le w(p)\le k+1$。记 $\mu_k=\sum_{p<2^{k+1}}w(p)/(p-1)$，$\mu_0=0$。对每个整数 $k\ge1$，

$$
k-1<\mu_k<\Bigl(1+\frac1q\Bigr)k+\frac{117}{28}.
$$

$k\ge2$ 时，下界已在两侧的二进估计里证明，上界是 $\beta_k$ 的上界加第 4 条的 $\frac74$；$k=1$ 时 $\mu_1=1+w(3)/2$，而 $1<w(3)\le2$。记 $Y_1=\sum_{p<2^K}y_p$。按块求和得 $\sum_{k=1}^{K-1}f(k+1)(\mu_k-\mu_{k-1})\le Y_1\le\sum_{k=1}^{K-1}f(k)(\mu_k-\mu_{k-1})$，再对 $k$ 分部求和，并把 $\mu_k$ 换成它的下界或上界：

$$
U'\le Y_1\le\Bigl(1+\frac1q\Bigr)U+\frac{117}{28}(1-\xi),\qquad U=\sum_{k=1}^{K-1}f(k),\quad U'=\sum_{k=3}^{K}f(k).
$$

*平方和。* $1-\xi^{w(p)}\le1-\xi^{c(p)+1}\le(c(p)+1)(1-\xi)$。记 $Y_2=\sum_{p<2^K}y_p^2$，则

$$
Y_2\le(1-\xi)^2\sum_{d=2}^{2^K-1}\frac{(c(d)+1)^2}{(d-1)^2}<12\,(1-\xi)^2 .
$$

右端的和里，$d<2^{10}$ 的部分精确求和，小于 $10.95$。$i\ge10$ 时由 $1/(d-1)^2<1/(d-2)-1/(d-1)$，块 $[2^i,2^{i+1})$ 上 $1/(d-1)^2$ 之和小于 $\frac1{2^i-2}-\frac1{2^{i+1}-2}\le2^{-i}$，这个块的部分至多 $(i+1)^2/2^i$。而 $(i+1)^2/2^i=t_i-t_{i+1}$，$t_i=(i^2+4i+6)/2^{i-1}$，所以这些块合计小于 $t_{10}=\frac{146}{512}$。

*截断的指数和。* 对整数 $M\ge0$ 与有理数 $s\ge0$ 记 $E_M(s)=\sum_{m=0}^{M}s^m/m!$，并记 $H_n=\sum_{k=1}^{n}1/k$，$\ell_n=\sum_{k=1}^{n}\xi^k/k$。下面三条都是有限事实。（i）逐项比较两边的展开式，$a,b\ge0$ 时 $E_M(a)\,E_{M'}(b)\le E_{M+M'}(a+b)$，$E_M(a+b)\le E_M(a)\,E_M(b)$；$0\le u<1$ 时 $E_M(u)\le1/(1-u)$。（ii）把 $E_M(\ell_n)$ 按 $\xi$ 的幂展开，$\xi^m$ 的系数等于 $m$ 个元素的全部置换中，圈数不超过 $M$ 且圈长都不超过 $n$ 的置换所占的比例：圈长依次为 $k_1,\dots,k_r$ 的有序圈组有 $m!/(k_1\cdots k_r)$ 组，每个恰有 $r$ 个圈的置换对应其中 $r!$ 组。所以每个系数都在 $0$ 与 $1$ 之间，$m\le\min(M,n)$ 时等于 $1$，从而

$$
\frac{1-\xi^{\min(M,n)+1}}{1-\xi}\le E_M(\ell_n)\le\frac1{1-\xi}.
$$

（iii）由（i），$E_M(H_{n+1})\le\frac{n+1}n\,E_M(H_n)$，$E_{M+1}(H_{n+1})\ge\frac{n+2}{n+1}\,E_M(H_n)$。设有理数 $\Gamma^-<\Gamma^+$ 满足：对每个 $M$ 有 $E_M(H_q)\le\Gamma^+q$，并且对某个 $M$ 有 $E_M(H_q)\ge\Gamma^-(q+1)$。$n\ge q$ 时，第一式说明 $E_M(H_n)/n$ 随 $n$ 不增，第二式给出 $E_{M+n-q}(H_n)/(n+1)\ge E_M(H_q)/(q+1)$；$n<q$ 时反过来，$E_M(H_n)/(n+1)\le E_{M+q-n}(H_q)/(q+1)$，$E_M(H_n)/n\ge E_M(H_q)/q$。所以对每个 $n\ge1$：每个 $M$ 都满足 $E_M(H_n)\le\Gamma^+(n+1)$，并且存在 $M$ 满足 $E_M(H_n)\ge\Gamma^-n$。

*乘积与和。* 把 $\prod_{p<2^K}(1+y_p)$ 展开，记 $\Pi_m$ 为 $m$ 个不同素数上 $y_p$ 的乘积之和。$Y_1^m$ 是全部有序 $m$ 元组上的和：分量两两不同的元组合计 $m!\,\Pi_m$，某两个位置相同的元组合计至多 $\binom m2Y_2Y_1^{m-2}$。所以 $\frac{Y_1^m}{m!}-\frac{Y_2}2\cdot\frac{Y_1^{m-2}}{(m-2)!}\le\Pi_m\le\frac{Y_1^m}{m!}$，$m<2$ 时没有被减去的一项。对 $m$ 求和，对每个整数 $M\ge0$，

$$
\Bigl(1-\frac{Y_2}2\Bigr)E_M(Y_1)\le\prod_{p<2^K}(1+y_p)\le E_{\pi_K}(Y_1).
$$

*参数。* 取有理数 $0<\vartheta<qK$ 与 $y=1-\frac{\vartheta}{qK}$。对 $0\le u<1$ 有 $1-qu\le(1-u)^q\le(1+u)^{-q}\le(1+qu)^{-1}$，所以

$$
\frac{\vartheta}{K+\vartheta}\le1-\xi\le\frac{\vartheta}K .
$$

于是 $U\le(K-1)(1-\xi)<\vartheta$，$\xi^K\le\bigl(\frac K{K+\vartheta}\bigr)^K$，$\omega\le\frac1{\vartheta}\bigl(\frac K{K+\vartheta}\bigr)^{K-1}$。

*上侧。* 设 $n\ge K$。$U+\ell_n=H_{K-1}+\sum_{k=K}^{n}\xi^k/k\le H_{K-1}+\omega$。设 $\omega<1$，由（i）（ii）（iii），

$$
E_{\pi_K}(U)\,\frac{1-\xi^{n+1}}{1-\xi}\le E_{\pi_K}(U)\,E_n(\ell_n)\le E_{\pi_K+n}(H_{K-1}+\omega)\le\frac{\Gamma^+K}{1-\omega}.
$$

$n$ 可以任意大，所以 $E_{\pi_K}(U)\le\Gamma^+K(1-\xi)/(1-\omega)$。再由“素数和”一步与（i），$E_{\pi_K}(Y_1)\le E_{\pi_K}(U)\,E_{\pi_K}\bigl(\frac Uq+\frac{117}{28}(1-\xi)\bigr)\le E_{\pi_K}(U)/\bigl(1-\frac{\vartheta}q-\frac{117}{28}\cdot\frac{\vartheta}K\bigr)$。与 $Z$ 的上侧相乘，并用 $K(1-\xi)\le\vartheta$：

$$
P_K\le\frac{\Gamma^+\bigl(h_jK+g_j\vartheta\bigr)}{(1-\omega)\bigl(1-\frac{\vartheta}q-\frac{117}{28}\cdot\frac{\vartheta}K\bigr)},
$$

只要分母的两个因子都为正。

*下侧。* $U'=H_K-\ell_K-f(1)-f(2)$，而 $f(1)+f(2)\le2(1-\xi)\le2\vartheta/K$。由（i）（ii），对每个 $M$ 有 $E_M(H_K)\le E_M(U')\,E_M(\ell_K)\,E_M\bigl(f(1)+f(2)\bigr)\le E_M(U')/\bigl((1-\xi)(1-2\vartheta/K)\bigr)$；由（iii）取 $M$ 使 $E_M(H_K)\ge\Gamma^-K$。又 $\frac{1-\xi}{1-\xi_1}=\frac{1+y+\dots+y^{q-1}}{1+y+\dots+y^{q}}\ge\frac q{q+1}$，$\xi_1=\xi y\ge\bigl(1-\frac{\vartheta}K\bigr)\bigl(1-\frac{\vartheta}{qK}\bigr)$，所以 $(1-\xi)\frac{\xi_1}{1-\xi_1}\ge\frac q{q+1}-\frac{\vartheta}K$。把 $Z$ 的下侧、“乘积与和”的下侧、$Y_1\ge U'$ 与 $Y_2\le12\vartheta^2/K^2$ 合起来：

$$
P_K\ge\lambda_j\,\Gamma^-K\Bigl(\frac q{q+1}-\frac{\vartheta}K\Bigr)(1-\bar\omega)\Bigl(1-\frac{6\vartheta^2}{K^2}\Bigr)\Bigl(1-\frac{2\vartheta}K\Bigr),
$$

只要四个括号都为正。

*对 $K$ 一致。* 由算术—几何平均不等式，$(1+\vartheta/K)^K$ 与 $(1+\vartheta/K)^{K-1}$ 都随 $K$ 不减。取整数 $K_0\ge3$，则 $K\ge K_0$ 时 $\xi^K\le\nu_0$，$\omega\le\omega_0$，$\bar\omega\le\bar\omega_0+\frac{145}{28}\cdot\frac{\nu_0}K$，其中

$$
\nu_0=\Bigl(\frac{K_0}{K_0+\vartheta}\Bigr)^{K_0},\qquad\omega_0=\frac1{\vartheta}\Bigl(\frac{K_0}{K_0+\vartheta}\Bigr)^{K_0-1},\qquad\bar\omega_0=\Bigl(1+\frac1q\Bigr)\omega_0+\frac{\nu_0}q .
$$

上侧的第二个分母等于 $(1-\vartheta/q)(1-\chi_1/K)$，$\chi_1=\frac{117}{28}\vartheta/(1-\vartheta/q)$，而 $1/(1-\chi_1/K)\le1+\chi_2/K$，$\chi_2=\chi_1K_0/(K_0-\chi_1)$。下侧先把 $1-\bar\omega$ 换成它的下界 $(1-\bar\omega_0)-\frac{145}{28}\cdot\frac{\nu_0}K$，再用 $(1-r_2)(1-r_3)\ge1-r_2-r_3$，$r_2=6\vartheta^2/K^2$，$r_3=2\vartheta/K$；展开时舍去非负的乘积项 $\frac{145}{28}\cdot\frac{\vartheta\nu_0}K$，被减去的一项里把前两个括号分别放大成 $\frac q{q+1}$ 与 $1-\bar\omega_0$。设 $\vartheta<q$，$\omega_0<1$，$\chi_1<K_0$，且下侧的四个括号在 $K=K_0$ 处把 $\bar\omega$ 换成 $\bar\omega_0+\frac{145}{28}\cdot\frac{\nu_0}{K_0}$ 后都为正。那么对每个整数 $K\ge K_0$，

$$
a^-K-b^-\le P_K\le a^+K+b^+ ,
$$

$$
a^+=\frac{\Gamma^+h_j}{(1-\omega_0)(1-\vartheta/q)},\qquad b^+=\frac{\Gamma^+\bigl(g_j\vartheta+h_j\chi_2+g_j\vartheta\chi_2/K_0\bigr)}{(1-\omega_0)(1-\vartheta/q)},
$$

$$
a^-=\lambda_j\Gamma^-\frac q{q+1}(1-\bar\omega_0),\qquad b^-=\lambda_j\Gamma^-\Bigl[\vartheta(1-\bar\omega_0)+\frac q{q+1}\cdot\frac{145}{28}\nu_0+\frac q{q+1}(1-\bar\omega_0)\Bigl(\frac{6\vartheta^2}{K_0}+2\vartheta\Bigr)\Bigr].
$$

*取数。* 取 $j=20$，$\vartheta=\frac{17}2$，$K_0=512$。`CERT` 复算程序的第六部分把每次除法向不利的一侧舍入到 $2^{-256}$，得到可用的 $\Gamma^->1.781071$ 与 $\Gamma^+<1.781074$，以及

$$
a^->1.23451,\qquad b^-<32.6,\qquad a^+<1.23459,\qquad b^+<56.6 .
$$

所以 $K\ge512$ 时 $\frac{2469}{2000}K-33<P_K<\frac{6173}{5000}K+57$。

*比值。* 这两条直线只管 $K\ge512$。把同一组二进估计用在一段素数上，可以比较任意两个 $K$。设 $K'>K\ge2$，记 $\delta_*=\frac{145}{28}$ 与 $T_{K,K'}=\sum_{2^K\le p<2^{K'}}1/(p-1)$。块 $[2^k,2^{k+1})$ 里的素数满足 $k\le w(p)\le k+1$，所以 $\frac1{k+1}\cdot\frac{w(p)}{p-1}\le\frac1{p-1}\le\frac1k\cdot\frac{w(p)}{p-1}$。按块求和，

$$
\sum_{k=K}^{K'-1}\frac{\mu_k-\mu_{k-1}}{k+1}\le T_{K,K'}\le\sum_{k=K}^{K'-1}\frac{\mu_k-\mu_{k-1}}{k}.
$$

对 $k$ 分部求和。两端的和里，$k\ge K$ 的 $\mu_k$ 系数为正，$\mu_{K-1}$ 的系数为负，各换成“素数和”一步里相应一侧的界。换完以后重新合并，只留下 $\mu_{K-1}$ 的两个界之差 $\delta_K$：

$$
H_{K'}-H_K-\frac{\delta_K}{K+1}<T_{K,K'}<\Bigl(1+\frac1q\Bigr)\bigl(H_{K'-1}-H_{K-1}\bigr)+\frac{\delta_K}K .
$$

$T_{K,K'}$ 与 $j$ 无关，而 $j$ 可以任意大，所以

$$
H_{K'}-H_K-\frac{\delta_*}{K+1}\le T_{K,K'}\le H_{K'-1}-H_{K-1}+\frac{\delta_*}K .
$$

$P_{K'}/P_K=\prod_{2^K\le p<2^{K'}}\bigl(1+\frac1{p-1}\bigr)$。“乘积与和”一步的两个不等式对任意有限多个非负有理数成立，这里用在这些 $1/(p-1)$ 上，记 $\pi$ 为它们的个数。上侧：设 $K\ge6$，则 $\delta_*/K<1$，由（i），

$$
\frac{P_{K'}}{P_K}\le E_\pi\bigl(T_{K,K'}\bigr)\le E_\pi\Bigl(\frac{\delta_*}K\Bigr)\prod_{k=K}^{K'-1}E_\pi\Bigl(\frac1k\Bigr)\le\frac1{1-\delta_*/K}\prod_{k=K}^{K'-1}\frac k{k-1}=\frac{K'-1}{K-1}\cdot\frac1{1-\delta_*/K}.
$$

下侧：$1/(p-1)^2<\frac1{p-2}-\frac1{p-1}$，所以这一段上 $1/(p-1)^2$ 之和小于 $1/(2^K-2)$，它的一半不超过 $2^{-K}$。记 $G=H_{K'}-H_K$，$M=K'-K$，$\delta'=\delta_*/(K+1)$。把 $\prod_{k=K+1}^{K'}\bigl(1+\frac1k\bigr)=\frac{K'+1}{K+1}$ 展开并逐项比较，$E_M(G)\ge\frac{K'+1}{K+1}$。$G\ge\delta'$ 时，由（i），$E_M(G)\le E_M(G-\delta')\,E_M(\delta')\le E_M(G-\delta')/(1-\delta')$，所以

$$
\frac{P_{K'}}{P_K}\ge\bigl(1-2^{-K}\bigr)E_M\bigl(T_{K,K'}\bigr)\ge\bigl(1-2^{-K}\bigr)E_M(G-\delta')\ge\bigl(1-2^{-K}\bigr)(1-\delta')\,\frac{K'+1}{K+1}.
$$

$G<\delta'$ 时 $\frac{K'+1}{K+1}\le E_M(G)\le\frac1{1-G}<\frac1{1-\delta'}$，上式右端小于 $1$，不等式照样成立。于是对 $K'>K\ge6$，

$$
\frac{K'+1}{K+1}\Bigl(1-\frac{\delta_*}{K+1}\Bigr)\bigl(1-2^{-K}\bigr)\le\frac{P_{K'}}{P_K}\le\frac{K'-1}{K-1}\cdot\frac1{1-\delta_*/K}.
$$

*传回每个 $K$。* 设 $K_0$、$a^\pm$、$b^\pm$ 满足“对 $K$ 一致”一步的结论。固定 $K\ge6$，取 $K'>\max(K,K_0)$。比值的上侧给出 $P_K\ge\frac{a^-K'-b^-}{K'-1}\,(K-1)\bigl(1-\frac{\delta_*}K\bigr)$，下侧给出 $P_K\le\frac{a^+K'+b^+}{K'+1}\,\Theta_K$，其中

$$
\Theta_K=\frac{(K+1)^2}{(K+1-\delta_*)\bigl(1-2^{-K}\bigr)},\qquad\Theta_K-K=\frac1{1-2^{-K}}\Bigl(1+\delta_*+\frac{\delta_*^2}{K+1-\delta_*}+\frac K{2^K}\Bigr).
$$

$K'$ 可以任意大，这时两个分式分别任意接近 $a^-$ 与 $a^+$。所以对每个 $K\ge6$，

$$
a^-(K-1)\Bigl(1-\frac{\delta_*}K\Bigr)\le P_K\le a^+\Theta_K ,
$$

$b^\pm$ 不再出现。左端大于 $a^-(K-1-\delta_*)$，而 $1+\delta_*=\frac{173}{28}$。取“取数”一步的 $a^->\frac{2469}{2000}$ 与 $a^+<\frac{6173}{5000}$。$K\ge7$ 时 $P_K>\frac{2469}{2000}\bigl(K-\frac{173}{28}\bigr)>\frac{2469}{2000}K-8$，$K\le6$ 时 $\frac{2469}{2000}K-8<0$。$\Theta_K-K$ 随 $K$ 递减，$K=29$ 时 $\frac{6173}{5000}(\Theta_K-K)<9$，所以 $K\ge29$ 时 $P_K<\frac{6173}{5000}K+9$。$K\ge16$ 时，上面 $L\ge15$ 的结论 $P_S<\frac54L+9$ 用在 $B=2^K-1$ 上（这时 $L=K-1$，$S$ 是小于 $2^K$ 的全部素数）给出 $P_K<\frac54K+8$；$16\le K\le28$ 时它不超过 $\frac{6173}{5000}K+9$；$K\le15$ 时直接计算。开头的两条直线于是对每个 $K\ge1$ 成立。

*回到 $L$。* 上侧：$S$ 里的素数都小于 $2^{L+1}$，所以 $\sigma_1(n)/n<P_{L+1}\cdot L/(L-1)$。记 $a=\frac{6173}{5000}$。$L\ge23$ 时

$$
\frac{\sigma_1(n)}n<\bigl(a(L+1)+9\bigr)\frac L{L-1}=aL+2a+9+\frac{2a+9}{L-1}<aL+12 .
$$

$L\le22$ 时 $\frac54L+11\le aL+12$。下侧：设 $K\ge6$，取 $n_K=\prod_{p<2^K}p^{a_p}$，$p^{a_p}<2^{2K}\le p^{a_p+1}$。小于 $2^K$ 的素数除 $2$ 以外都是奇数，所以 $\pi_K\le2^{K-1}$，

$$
\frac{\sigma_1(n_K)}{n_K}=\prod_{p<2^K}\frac p{p-1}\Bigl(1-\frac1{p^{a_p+1}}\Bigr)\ge P_K\bigl(1-\pi_K2^{-2K}\bigr)\ge P_K\bigl(1-2^{-K-1}\bigr).
$$

“大小”一步给出 $n_K<2^{2Ks_K}$ 与 $2Ks_K\le2K\cdot\frac{2^{K+1}}{K-3}\le2^{K+3}$，所以 $c(c(n_K))\le K+2$。设 $L\ge10$，取 $K=L-2$。同“换成 $L$”一步，必要时乘上 $2$ 的幂，得到 $c(c(n))=L$ 的 $n$。由上侧的直线，$P_{L-2}<2L$，所以

$$
\frac{\sigma_1(n)}n\ge P_{L-2}\bigl(1-2^{-L+1}\bigr)>\frac{2469}{2000}(L-2)-8-\frac{2L}{2^{L-1}}>\frac{2469}{2000}L-11 .
$$

$L\le9$ 时 $\frac{2469}{2000}L-11<1$，而 $n=2^{2^L}$ 满足 $c(c(n))=L$。

`CERT` 复算程序的第六部分核对：（i）（ii）（iii）里的不等式与系数在小的精确情形上成立；平方和小于 $12$；$q=2,4$ 且 $k\le9$ 时 $\mu_k$ 的两个界；$q=2,4$、$K=3,5,8$、$\vartheta=\frac34,1,\frac52$ 时，在真实素数上从“拆开乘积”到“下侧”各步的不等式，其中 $Z$ 的下侧把素数取到 $2^{11}$，“上侧”的三个不等式取 $n=K$，两步末尾的界只在其条件成立的参数上核对；“取数”一步的六个数；七个 $K\ge512$ 上，“上侧”与“下侧”两步末尾的界落在闭式给出的两条直线之间；把 $\vartheta$ 与 $K_0$ 换成 $2$ 与 $16$ 时，闭式给出的两条直线约为 $1.1291K-9.44$ 与 $1.3499K+28.32$，$16\le K\le22$ 时用 $2^{22}$ 以下的真实素数算出的 $P_K$ 落在它们之间，例如 $P_{22}\approx27.161$。第七部分核对：$2^{22}$ 以下的真实素数上，“比值”一步关于 $T_{K,K'}$ 与 $P_{K'}/P_K$ 的两个结论；$q=2,4$ 与 $2^{10}$ 以下的素数上，这一步的每个中间不等式，其中下侧拆开 $E_M(G)$ 的一处不涉及素数，另在 $6\le K\le12$、$K<K'\le40$ 上核对，$G\ge\delta'$ 与 $G<\delta'$ 两种情形都出现；$K\le22$ 时算出的 $P_K$ 满足“传回每个 $K$”一步的两个界与开头的两条直线，以及那里在 $K=29$ 与 $16\le K\le28$ 处的两个比较；“回到 $L$”里的各个不等式，以及 $6\le K\le9$ 时的 $n_K$；下面关于收敛速度与可行斜率的各个数值比较。

**手工推导（`ARGUED`）加精确复算（`CERT`）。** 这些步骤对每组参数都成立，所以两条直线的斜率可以任意接近，而加法常数不随之增长。对每个整数 $j\ge8$ 取 $q=K_0=2^j$ 与 $\vartheta=j$。$E_M(H_q)$ 随 $M$ 不减，$M>2H_q$ 以后每一项至多是前一项的一半，所以可以取 $\Gamma^\pm$ 满足 $\Gamma^+/\Gamma^-\le\bigl(1+\frac1q\bigr)\bigl(1+\frac1{100(q+1)}\bigr)$。记这时的两个斜率为 $a_j^\pm$。那么对每个整数 $K\ge6$，

$$
a_j^-(K-1)\Bigl(1-\frac{\delta_*}K\Bigr)\le P_K\le a_j^+\Theta_K,\qquad a_j^+-a_j^-<\frac{2j+6}{2^j}.
$$

第一式是“传回每个 $K$”一步，只需要“对 $K$ 一致”一步的条件成立；第二式逐个估计闭式里的因子。$h_j>\frac12$，所以 $h_j/\lambda_j\le1/(1-\frac1q)$。$j\ge8$ 时 $j/q\le\frac1{32}$，$j^2/q\le\frac14$。取 $s=\lceil q/j\rceil$，由 $(1+\frac1s)^s\ge2$ 与 $(1+\frac jq)^{-j}\ge1-\frac{j^2}q$ 得 $(1+\frac jq)^q\ge(1+\frac1s)^{j(s-1)}\ge2^j(1+\frac jq)^{-j}\ge\frac34\,2^j$，所以 $\nu_0\le\frac4{3q}$，$\omega_0\le\frac{11}{8jq}$，$\bar\omega_0\le\frac1{5q}$。条件于是都成立：$\vartheta<q$，$\omega_0<1$，$\chi_1\le\frac{117}{28}\cdot\frac{32}{31}\,j<2^j$，四个括号在 $K=K_0$ 处都大于 $\frac12$。又

$$
\frac{a_j^+}{a_j^-}=\frac{\Gamma^+}{\Gamma^-}\cdot\frac{h_j}{\lambda_j}\cdot\frac{1+1/q}{(1-\omega_0)(1-j/q)(1-\bar\omega_0)}\le1+\frac{1.04\,j+3.6}{q}.
$$

这里 $1/(1-j/q)\le1+\frac{32}{31}\cdot\frac jq$；其余因子合起来不超过 $(1+x)^2\bigl(1+\frac x{100}\bigr)/\bigl((1-x)(1-\frac{11}{64}x)(1-\frac x5)\bigr)$，$x=\frac1q$，而 $0\le x\le\frac1{256}$ 时这个有理函数不超过 $1+3.41x$。$K\ge16$ 时 $P_K<\frac54K+8$（“传回每个 $K$”一步），所以 $a_j^-\le\frac54$，$a_j^+-a_j^-\le\frac54\cdot\frac{1.04j+3.6}q$，$a_j^+<\frac{67}{50}$。于是 $K\ge29$ 时 $a_j^-K-8<P_K<a_j^+K+10$：斜率任意接近，加法常数与 $j$ 无关。复算程序对 $8\le j\le16$ 直接算出两个斜率并核对条件与第二式，例如 $a_{16}^->1.2345$，$a_{16}^+<1.2349$。

“比值”一步还给出收敛的速度。$K'>K\ge7$ 时，它把 $\frac{P_{K'}/K'}{P_K/K}$ 夹在 $\frac K{K+1}\bigl(1-\frac{\delta_*}{K+1}\bigr)\bigl(1-2^{-K}\bigr)$ 与 $\frac K{K-1}\cdot\frac1{1-\delta_*/K}$ 之间，两者与 $1$ 的距离都小于 $\frac{1+\delta_*}{K-1-\delta_*}=\frac{173}{28K-173}$：通分后两边只差一个正项。所以

$$
\Bigl\lvert\frac{P_{K'}}{K'}-\frac{P_K}K\Bigr\rvert<\frac{P_K}K\cdot\frac{173}{28K-173}\qquad(K'>K\ge7),
$$

由 $P_K<\frac{6173}{5000}K+9$，$K\ge50$ 时右端小于 $10/K$：有理数列 $P_K/K$ 的收敛带着显式的有理误差，不用实数。

可行的斜率由此完全确定。对有理数 $a$，下面三条等价：（甲）存在有理数 $b$，使 $\sigma_1(n)/n\le aL+b$ 对全部 $n\ge16$ 成立；（乙）对每个整数 $K\ge6$ 有 $P_K\le a\,\Theta_K$；（丙）$\sigma_1(n)/n<aL+12$ 对全部 $n\ge16$ 成立。（丙）推出（甲）。设（乙）在某个 $K$ 处不成立，记 $a'=P_K/\Theta_K>a$。比值的下侧给出 $K'>K$ 时 $P_{K'}\ge a'(K'+1)$，“回到 $L$”的构造于是对每个 $L\ge K+3$ 给出满足 $c(c(n))=L$ 与 $\sigma_1(n)/n\ge a'(L-1)\bigl(1-2^{-L+1}\bigr)\ge a'(L-2)$ 的 $n$；$a'>a$，所以任何 $b$ 都被超过，（甲）不成立。设（乙）成立。$K\ge7$ 时 $a\,\Theta_K\ge P_K>\frac{2469}{2000}\bigl(K-\frac{173}{28}\bigr)$，而 $\bigl(K-\frac{173}{28}\bigr)/\Theta_K$ 任意接近 $1$，所以 $a\ge\frac{2469}{2000}$。$a\ge\frac54$ 时（丙）来自 $\frac54L+11$。$a<\frac54$ 时，$L\ge40$ 用 $\sigma_1(n)/n<P_{L+1}\cdot\frac L{L-1}\le a\,\Theta_{L+1}\frac L{L-1}<aL+12$，其中 $\Theta_{L+1}\frac L{L-1}-L=\bigl(\Theta_{L+1}-L-1\bigr)\frac L{L-1}+\frac{2L}{L-1}$ 随 $L$ 递减，$L=40$ 时小于 $\frac{48}5$；$L\le39$ 用 $\frac54L+11\le aL+12$。

所以可行的斜率恰好是不小于每个 $P_K/\Theta_K$ 的有理数：$\frac{6173}{5000}$ 与每个 $a_j^+$ 可行，小于某个 $a_j^-$ 的数不可行，可行时加法常数总可以取 $12$。经典分析把这些下界的上确界认作 $e^\gamma\log2$（Mertens 第三定理，文献结果，未在本书形式化）。上面各个加法常数都随 $\delta_*=\frac{145}{28}$ 增减，它是 $\mu_k$ 的上下界之差；复算程序在 $2^{22}$ 以下的素数上给出的余量表明，对 $2\le K<K'\le22$，“比值”一步关于 $T_{K,K'}$ 的结论把 $\delta_*$ 换成 $\frac3{10}$ 仍然成立。下面把这个差收窄到 $\frac{239}{500}$，并说明更长的系数表可以把它压到任意小。于是对每个固定的 $\varepsilon>0$，“$K\,\lvert P_{K'}/K'-P_K/K\rvert\le\varepsilon$ 从某个 $K$ 起成立”有一个只用有理数运算的证明；它对全部 $\varepsilon$ 成立这件事，即这个量趋于零，在经典栈里由素数定理给出，见 [C.13.1](#ou-red-line-one-canonical-sentence) 的第二级。

**手工推导（`ARGUED`）加区间复算（`CERT`）。** $\mu_k$ 的上下界之差可以收窄。Chebyshev 用阶乘的整系数组合估计素数；把组合里的步长取成分数，同一办法给出比“素数和”一步窄得多的界，并且在每个细深度上成立。这里 $q$ 可以是任意正整数，$m_p$ 与 $w(p)$ 的定义照旧。对整数 $M\ge1$ 记 $\Upsilon_M=\sum_{p^q\le2^M}w(p)/(p-1)$，于是 $k\ge1$ 时 $\mu_k=\Upsilon_{q(k+1)}$。对每个正整数 $q$ 与每个整数 $M\ge7q$，

$$
\frac Mq-\frac{261}{250}\ \le\ \Upsilon_M\ \le\ \Bigl(1+\frac1q\Bigr)\frac Mq-\frac{283}{500}.
$$

两个常数相差 $\varsigma=\frac{239}{500}$。在 $M=q(k+1)$ 处，这是 $k-\frac{11}{250}\le\mu_k\le\bigl(1+\frac1q\bigr)k+\frac1q+\frac{217}{500}$（$k\ge6$）。由它得到细深度的比值：对 $K'>K\ge7$，

$$
\Bigl(1-\frac{\varsigma}K\Bigr)\bigl(1-2^{-K}\bigr)\ \le\ \frac{K\,P_{K'}}{K'\,P_K}\ \le\ \frac1{1-\varsigma/K},
\qquad\text{从而}\qquad
\bigl\lvert K\,P_{K'}-K'\,P_K\bigr\rvert\ \le\ K'\,P_K\Bigl(\frac{239}{500K-239}+2^{-K}\Bigr).
$$

用 $P_K<\frac{6173}{5000}K+9$，$\bigl(\frac{6173}{5000}K+9\bigr)\bigl(\frac{239}{500K-239}+2^{-K}\bigr)$ 的两个加项都随 $K$ 递减，$K=12$ 时不超过 $1$，$K=466$ 时不超过 $\frac35$。所以 $K'>K\ge12$ 时 $\lvert K\,P_{K'}-K'\,P_K\rvert\le K'$，$K'>K\ge466$ 时它不超过 $\frac35K'$。前面的收敛速度乘以 $KK'$ 后，$K'$ 的系数是 $\bigl(\frac{6173}{5000}K+9\bigr)\frac{173}{28K-173}$，$K=7$ 时约为 $133$，$K$ 很大时约为 $7.63$。

*归结。* 这里的对数都以 $2$ 为底。对正有理数 $X$ 与有理数 $\frac ab$（$b>0$），“$\log_2X\le\frac ab$”是整数事实 $X^b\le2^a$ 的写法；推导只把这样的不等式相加，或乘以正有理数。取 $N$ 为满足 $N^q\le2^M$ 的最大整数，$M\ge7q$ 时 $N\ge2^7$。$p^q\le2^M$ 当且仅当 $p\le N$，而 $\log_2p\le w(p)<\log_2p+\frac1q$。记 $\mathcal S(N)=\sum_{p\le N}\frac{\log_2p}{p-1}$，则 $\mathcal S(N)\le\Upsilon_M<\mathcal S(N)+\frac1q\sum_{p\le N}\frac1{p-1}$。奇素数 $p$ 的 $p-1$ 是不超过 $N-1$ 的正偶数，而 $H_r\le\log_2r+1$，所以 $N\ge4$ 时 $\sum_{p\le N}\frac1{p-1}\le1+\frac12H_r\le\log_2N$，其中 $r=\lfloor\frac{N-1}2\rfloor\le\frac{N^2}8$。又 $\log_2N\le\frac Mq<\log_2(N+1)$。所以只需证明：对每个整数 $N\ge2^7$，

$$
\log_2(N+1)-\frac{261}{250}\ \le\ \mathcal S(N)\ \le\ \log_2N-\frac{283}{500}.
$$

*阶乘。* $\prod_{n=1}^{X-1}\bigl(1+\frac1n\bigr)^n=X^X/X!$。二项式展开给出 $\bigl(1+\frac1n\bigr)^n\le\sum_{i\le16}\frac1{i!}+\frac{18}{17\cdot17!}$。由算术—几何平均不等式，$\bigl(1+\frac1n\bigr)^n$ 随 $n$ 不减，$\bigl(1+\frac1n\bigr)^{n+1}$ 随 $n$ 不增，所以每个 $\bigl(1+\frac1n\bigr)^{n+1}$ 都不小于 $(1+10^{-7})^{10^7}$，后者不小于它的二项式展开的前 $17$ 项之和。取 $\varpi^+=\frac{189097}{131072}$ 与 $\varpi^-=\frac{756387}{524288}$：第一个上界的 $\log_2$ 不超过 $\varpi^+$，那 $17$ 项之和的 $\log_2$ 不小于 $\varpi^-$。把 $n\log_2\bigl(1+\frac1n\bigr)\le\varpi^+$ 与 $n\log_2\bigl(1+\frac1n\bigr)\ge\varpi^--\log_2\frac{n+1}n$ 对 $n<X$ 求和，对整数 $X\ge1$ 得

$$
X\log_2X-(X-1)\varpi^+\ \le\ \log_2X!\ \le\ X\log_2X-(X-1)\varpi^-+\log_2X .
$$

对有理数 $y\ge1$ 与 $X=\lfloor y\rfloor$，由此 $y\log_2y-y\varpi^+-\log_2y\le\log_2X!\le y\log_2y-(y-2)\varpi^-+\log_2y$：下侧用 $X\log_2\frac yX\le X\log_2\bigl(1+\frac1X\bigr)\le\varpi^+$ 与 $X>y-1$。

*阶梯。* 取有理数 $\varrho_1,\dots,\varrho_{36}$，满足 $\sum_mm\,\varrho_m=36$，记 $\mathcal H(z)=\sum_m\varrho_m\lfloor mz\rfloor$。于是 $0\le z<\frac1{36}$ 时 $\mathcal H(z)=0$，并且 $\mathcal H(z+1)=\mathcal H(z)+36$。$\mathcal H$ 只在分母不超过 $36$ 的分数处跳变；区间 $[\frac1{36},1)$ 里这样的分数有 $395$ 个，记为 $z_1<\dots<z_{395}$，并置 $z_{396}=1$。下侧用的一组系数 $\varrho^-$ 在每个 $z_i$ 处满足 $\mathcal H(z_i)\le36z_i$，上侧用的一组 $\varrho^+$ 满足 $\mathcal H(z_i)\ge36z_{i+1}$。$\mathcal H$ 在每个 $[z_i,z_{i+1})$ 上不变，所以 $\frac1{36}\le z<1$ 时下侧的阶梯满足 $\mathcal H(z)\le36z$，上侧的阶梯满足 $36z\le\mathcal H(z)$。$z\ge1$ 时用 $\mathcal H(z+1)=\mathcal H(z)+36$ 退到 $z$ 的小数部分：小数部分不小于 $\frac1{36}$ 时两式照旧；小于 $\frac1{36}$ 时 $\mathcal H(z)=36\lfloor z\rfloor$，下侧仍有 $\mathcal H(z)\le36z$，上侧只有 $36z<\mathcal H(z)+1$。Legendre 公式 $\log_2X!=\sum_{p^i\le X}\lfloor X/p^i\rfloor\log_2p$ 与 $\bigl\lfloor\lfloor mN/36\rfloor/p^i\bigr\rfloor=\lfloor mN/(36p^i)\rfloor$ 给出 $\sum_m\varrho_m\log_2\lfloor mN/36\rfloor!=\sum_{p^i\le N}\mathcal H\bigl(\frac N{36p^i}\bigr)\log_2p$，$p^i>N$ 的项为零。记 $\mathcal T(N)=\sum_{p^i\le N}\frac{\log_2p}{p^i}$，则 $N\,\mathcal T(N)=\sum_{p^i\le N}36\cdot\frac N{36p^i}\log_2p$。逐项比较，并注意 $\frac N{36p^i}\ge1$ 就是 $p^i\le\frac N{36}$，

$$
\sum_m\varrho^-_m\log_2\Bigl\lfloor\frac{mN}{36}\Bigr\rfloor!\ \le\ N\,\mathcal T(N)\ \le\ \sum_m\varrho^+_m\log_2\Bigl\lfloor\frac{mN}{36}\Bigr\rfloor!+\sum_{p^i\le N/36}\log_2p .
$$

两组系数的分母都整除 $2^{34}$，所以乘以公分母后，这是若干阶乘的整数幂与素数的整数幂之间的比较。

*主项与余项。* 设 $N\ge36$。把阶乘的界代入上式，取 $y=mN/36$，正系数与负系数各用一侧。对一组系数记 $\mathcal C=\sum_m\lvert\varrho_m\rvert$ 与 $\mathcal N=-\sum_{\varrho_m<0}\varrho_m\frac m{36}$，并置

$$
\eta^-=\sum_m\varrho^-_m\frac m{36}\log_2\frac m{36}-\varpi^+-(\varpi^+-\varpi^-)\,\mathcal N^-,\qquad
\eta^+=\sum_m\varrho^+_m\frac m{36}\log_2\frac m{36}-\varpi^-+(\varpi^+-\varpi^-)\,\mathcal N^+ .
$$

由 $\sum_m\varrho_m\frac m{36}=1$ 得 $\mathcal T(N)\ge\log_2N+\eta^--\mathcal C^-(\log_2N+2\varpi^+)/N$，以及 $\mathcal T(N)\le\log_2N+\eta^++\mathcal C^+(\log_2N+2\varpi^+)/N+\frac1N\sum_{p^i\le N/36}\log_2p$。余下三个估计：对 $n$ 归纳，$\prod_{p\le n}p\le4^{n-1}$（$n=2r+1$ 时 $(r+1,2r+1]$ 里的素数都整除 $\binom{2r+1}r\le4^r$），所以 $\sum_{p\le n}\log_2p\le2n$；每个 $p\le\sqrt y$ 至多多出 $\log_2y$，所以 $\sum_{p^i\le y}\log_2p\le2y+\lfloor\sqrt y\rfloor\log_2y$；$\mathcal S(N)-\mathcal T(N)=\sum_{p\le N}\log_2p\sum_{p^i>N}p^{-i}$，按 $p\le\lfloor\sqrt N\rfloor$ 与否分开：前一部分每个素数至多贡献 $\frac2N\log_2p$，合计不超过 $\frac4{\lfloor\sqrt N\rfloor}$；后一部分是 $\sum\frac{\log_2p}{p(p-1)}$，用分部求和与 $\sum_{p\le n}\log_2p\le2n$，不超过 $\frac4{\lfloor\sqrt N\rfloor}+\frac2{N-1}$。所以 $0\le\mathcal S(N)-\mathcal T(N)\le\frac8{\lfloor\sqrt N\rfloor}+\frac2{N-1}$。

*合并。* 设 $N\ge2^{26}$，$2^\nu\le N<2^{\nu+1}$。上面每个余项在这一块上都不超过一个随 $\nu$ 递减的量，取 $\nu=26$：

$$
\mathcal S(N)-\log_2(N+1)\ \ge\ \eta^--\mathcal E^-,\qquad \mathcal S(N)-\log_2N\ \le\ \eta^++\frac1{18}+\mathcal E^+,
$$

其中 $\mathcal E^-=\bigl(27\,\mathcal C^-+2\varpi^+\mathcal C^-+\varpi^+\bigr)/2^{26}$，$\mathcal E^+=\bigl(27\,\mathcal C^++2\varpi^+\mathcal C^+\bigr)/2^{26}+\frac{27}{6\cdot2^{13}}+\frac8{2^{13}}+\frac2{2^{26}-1}$；$\frac1{18}$ 来自 $\frac2{36}$。`CERT` 复算程序核对两组系数的斜率与 $395$ 处阶梯条件（精确），核对 $\varpi^\pm$，并得到 $\eta^--\mathcal E^-\ge-\frac{261}{250}$ 与 $\eta^++\frac1{18}+\mathcal E^+\le-\frac{283}{500}$，余量分别约为 $4\times10^{-4}$ 与 $9\times10^{-4}$。$2^7\le N<2^{26}$ 时，$\mathcal S$ 在相邻素数之间不变，程序在全部 $3\,957\,779$ 段上直接核对两侧。条件 $M\ge7q$ 不能放宽成 $M\ge6q$：$q=474$、$M=2934$ 时 $N=73$，上侧不成立，程序精确核对了这一处。

*细深度的比值。* 设 $K'>K\ge7$。素数 $p$ 满足 $2^K\le p<2^{K'}$ 当且仅当 $qK<m_p\le qK'$，而 $\frac1{p-1}=\frac q{m_p}\cdot\frac{w(p)}{p-1}$ 是恒等式，所以 $T_{K,K'}=\sum_{m=qK+1}^{qK'}\frac qm\bigl(\Upsilon_m-\Upsilon_{m-1}\bigr)$，逐层求和不丢因子。对 $m$ 分部求和：$m>qK$ 的 $\Upsilon_m$ 系数为正，$\Upsilon_{qK}$ 的系数为负，各换成相应一侧的界，得

$$
H_{qK'}-H_{qK}-s\ \le\ T_{K,K'}\ \le\ \Bigl(1+\frac1q\Bigr)\bigl(H_{qK'}-H_{qK}\bigr)+s,\qquad s=\frac{q\varsigma+K}{qK+1}<1 .
$$

余下照“比值”一步，乘积改取在 $m=qK+1,\dots,qK'$ 上。上侧：$\frac{P_{K'}}{P_K}\le E_\pi(T_{K,K'})\le\frac1{1-s}\prod_m\frac1{1-(1+\frac1q)\frac1m}$，而 $\prod_m\frac m{m-1}=\frac{K'}K$，$qK>K'-K$ 时其余因子的乘积不超过 $1/\bigl(1-\frac{K'-K}{qK}\bigr)$。下侧：记 $G=H_{qK'}-H_{qK}$，则 $E_{q(K'-K)}(G)\ge\prod_m\bigl(1+\frac1m\bigr)=\frac{qK'+1}{qK+1}$，于是 $G\ge s$ 时 $\frac{P_{K'}}{P_K}\ge\bigl(1-2^{-K}\bigr)(1-s)\frac{qK'+1}{qK+1}$；$G<s$ 时右端小于 $1$，不等式照样成立。$P_{K'}/P_K$ 与 $q$ 无关，而 $q$ 可以任意大，这时 $s$ 趋于 $\varsigma/K$，两个界分别趋于所写的两端。程序在真实素数上核对了有限 $q$ 的两步与最后的两端。

同一论证对别的长度与别的系数表同样适用。取整数 $\mathcal L\ge2$ 与有理数 $\varrho_1,\dots,\varrho_{\mathcal L}$，$\sum_mm\,\varrho_m=\mathcal L$，把上面的 $36$ 都换成 $\mathcal L$：阶梯条件写在 $[\frac1{\mathcal L},1)$ 里分母不超过 $\mathcal L$ 的分数上，“主项与余项”对 $N\ge\mathcal L$ 照旧成立，上侧多出的一项 $\frac1N\sum_{p^i\le N/\mathcal L}\log_2p$ 不超过 $\frac2{\mathcal L}+\frac{\log_2N}{\sqrt{N\mathcal L}}$。$\varpi^\pm$ 可以取得任意接近 $\log_2e$，这时一张表的 $\eta^\pm$ 趋于 $\eta_\infty=\sum_m\varrho_m\frac m{\mathcal L}\log_2\frac m{\mathcal L}-\log_2e$。一对表的极限带宽记为 $\mathcal W=\eta^+_\infty+\frac2{\mathcal L}-\eta^-_\infty$，其中 $\eta^\pm_\infty$ 分别是上侧、下侧那张表的 $\eta_\infty$。对每个有理数 $\varsigma'>\mathcal W$，同样的有限核对给出从某个 $N$ 起宽为 $\varsigma'$ 的带；起点由余项算出，不需要逐段核对。“细深度的比值”一步把 $\varsigma$ 换成 $\varsigma'$、把 $K\ge7$ 换成相应的起点后照旧，所以从某个 $K$ 起，对 $K'>K$ 有 $\lvert K\,P_{K'}-K'\,P_K\rvert\le K'\,P_K\bigl(\frac{\varsigma'}{K-\varsigma'}+2^{-K}\bigr)$，其中 $K'$ 的系数从某个 $K$ 起小于任何一个大于 $\frac{6173}{5000}\varsigma'$ 的数。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/narrow-band-certificate.py)

**手工推导（`ARGUED`）。** 极限带宽可以任意小，并且有速率：存在常数 $c,C>0$，对每个充分大的整数 $\mathcal L$ 有一对长为 $\mathcal L$ 的表，使

$$
\mathcal W\ \le\ C\exp\bigl(-c\,(\log\mathcal L)^{1/20}\bigr).
$$

于是每个正的带宽都有一对证明它的表。反过来，若每个正的带宽都有表，这些带把 $\mathcal S(N)-\log_2N$ 越夹越紧，它收敛；这个方向只用每对表各自的有限核对。前一个方向的证明如下，它用到冻结的 [`MediumPNT`](lean:D5/S3/Weil/PrimeNumberTheorem/MediumPNT.MediumPNT)，也就是带余项的素数定理。

*构造。* 以下 $\mu(j)$ 是 Möbius 函数（带括号，与带下标的 $\mu_k$ 无关），$\mathcal M(t)=\sum_{j\le t}\mu(j)/j$，$\mathcal M^\ast(x)=\sup_{t\ge x}\lvert\mathcal M(t)\rvert$，不带下标的 $\log$ 是自然对数。把一张表看成带号的质量分布 $\sigma$：在 $n=\mathcal L/m$ 处放质量 $\varrho_m$。记 $\mathcal G_\sigma(y)=\int\{y/n\}\,d\sigma(n)$，$\{\cdot\}$ 是小数部分。归一条件是 $\int\frac{d\sigma}n=1$，这时 $\mathcal G_\sigma(\mathcal Lz)=\mathcal Lz-\mathcal H(z)$，所以下侧的阶梯条件就是 $1\le y<\mathcal L$ 时 $\mathcal G_\sigma(y)\ge0$，上侧的是 $\mathcal G_\sigma(y)\le0$。先看一个不在网格上的分布 $\sigma_\infty$：每个整数 $j\ge1$ 处质量 $\mu(j)$，再加 $[1,\infty)$ 上的密度 $\mathcal M(t)\,dt$。它在 $[1,t]$ 上的总质量是 $t\,\mathcal M(t)$，而 $y\ge1$ 时 $\sum_{k\le y}\frac yk\,\mathcal M\bigl(\frac yk\bigr)=y\sum_{n\le y}\frac1n\sum_{i\mid n}\mu(i)=y$，即 $\int\lfloor y/n\rfloor\,d\sigma_\infty(n)=y$：它的阶梯与直线处处重合。分三步把它改成一张表，以下侧为例。截断：只留 $n\le x_0=\lfloor\sqrt{\mathcal L}\rfloor$ 的部分 $\sigma_0$，记 $\phi=\int\frac{d\sigma_0}n-1$。$y\le x_0$ 时 $\mathcal G_{\sigma_0}(y)=\phi\,y$；$y>x_0$ 时 $\mathcal G_{\sigma_0}(y)=\phi\,y+\sum_{k<y/x_0}\bigl[\frac yk\,\mathcal M\bigl(\frac yk\bigr)-x_0\,\mathcal M(x_0)\bigr]$，每个方括号的绝对值不超过 $\frac{2y}k\,\mathcal M^\ast(x_0)$，所以 $\lvert\mathcal G_{\sigma_0}(y)\rvert\le y\bigl(\lvert\phi\rvert+2\mathcal M^\ast(x_0)\bigl(1+\log\frac y{x_0}\bigr)\bigr)$。取整：把每份质量挪到相邻的网格点 $\mathcal L/m$ 上，正的质量朝 $n$ 增大的方向，负的朝 $n$ 减小的方向。一份质量 $a$ 从 $n$ 挪到 $n'$，$\mathcal G$ 改变 $a\bigl(\lfloor y/n\rfloor-\lfloor y/n'\rfloor\bigr)-a\,y\bigl(\frac1n-\frac1{n'}\bigr)$，第一项按所选方向不小于零；$\frac1n$ 的网格间距是 $\frac1{\mathcal L}$，总质量不超过 $2x_0$（因为 $\lvert\mathcal M\rvert\le1$，见冻结的 [`abs_reciprocalSum_le_one`](lean:D5/S3/Arith/MoebiusLogarithmic/ReciprocalBound.abs_reciprocalSum_le_one)），所以 $\mathcal G$ 至多下降 $\frac{2x_0}{\mathcal L}\,y$。$\mathcal M$ 是取有理值的阶梯函数，挪动后各点的质量都是有理数。缓冲：在 $n=\mathcal L$ 处加质量 $\Delta\,\mathcal L$，它在 $0\le y<\mathcal L$ 上给 $\mathcal G$ 加上 $\Delta\,y$。取有理数 $\Delta\ge\lvert\phi\rvert+\frac{2x_0}{\mathcal L}+2\mathcal M^\ast(x_0)\bigl(1+\log\frac{\mathcal L}{x_0}\bigr)$，$1\le y<\mathcal L$ 时就有 $\mathcal G\ge0$；最后除以 $\int\frac{d\sigma}n$ 归一，$\mathcal L$ 大时这个数不小于 $\frac12$。上侧把两个挪动方向与缓冲的符号都反过来。

*损失。* 对 $n\ge1$，$\int_1^\infty\{y/n\}\,y^{-2}dy=\frac{\log n+1-\gamma}n$，$\gamma$ 是 Euler 常数。对一张表求和，$\log_2e\int_1^\infty\mathcal G_\sigma(y)\,y^{-2}dy=-\gamma\log_2e-\eta_\infty$。$\mathcal S(N)-\log_2N$ 的极限是 $-\gamma\log_2e$（见下一步），所以下侧那张表离极限的距离就是上式的左端，上侧那张表的距离是 $\frac2{\mathcal L}$ 减去它自己的左端，$\mathcal W$ 是两者之和。对 $\sigma_0$，$\int_1^\infty\mathcal G_{\sigma_0}(y)\,y^{-2}dy=\mathcal M(x_0)(\log x_0+1-\gamma)-\int_{x_0}^\infty\mathcal M(t)(\log t-\gamma)\frac{dt}t$；这里用到 $\int_1^\infty\mathcal M(t)\frac{dt}t=1$ 与 $\int_1^\infty\mathcal M(t)\log t\,\frac{dt}t=\gamma$，它们来自 $\int_1^\infty\mathcal M(t)\,t^{-s}dt=\frac1{(s-1)\zeta(s)}$ 在 $s=1$ 处的值与导数。取整使这个积分改变不超过 $\frac{2x_0}{\mathcal L}(\log(2x_0)+1)$，缓冲使它增加 $\Delta(\log\mathcal L+1-\gamma)$。合起来，$\mathcal W$ 不超过 $\mathcal M^\ast(x_0)(\log\mathcal L)^2$、$\int_{x_0}^\infty\mathcal M^\ast(t)(\log t+1)\frac{dt}t$ 与 $\frac{x_0}{\mathcal L}\log\mathcal L$ 三者之和的一个常数倍。

*速率。* 冻结的 [`MediumPNT`](lean:D5/S3/Weil/PrimeNumberTheorem/MediumPNT.MediumPNT) 给出常数 $c_\ast>0$ 使 $\psi(x)-x=O\bigl(x\,e^{-c_\ast(\log x)^{1/10}}\bigr)$。分部求和得 $\mathcal T(y)=\log_2y-\gamma\log_2e+R(y)$，$R(y)=O\bigl(e^{-c'(\log y)^{1/10}}\bigr)$，常数项由 $\zeta$ 在 $s=1$ 处的展开认出；$\mathcal S-\mathcal T$ 趋于零，所以 $\mathcal S(N)-\log_2N$ 的极限也是 $-\gamma\log_2e$。恒等式 $\mu(n)\log n=-\sum_{d\mid n}\mu(d)\Lambda(n/d)$（$\Lambda$ 是 von Mangoldt 函数）给出 $\mathcal M(x)(\log x-\gamma)=-\log2\sum_{d\le x}\frac{\mu(d)}d\,R\bigl(\frac xd\bigr)$。把右端按 $d\le x/U$ 与否分开，$U=e^{\sqrt{\log x}}$：前一部分的绝对值不超过 $(\log x+1)\sup_{y\ge U}\lvert R(y)\rvert$；后一部分把 $R$ 写回定义，交换求和并分部求和，不超过 $\mathcal M^\ast(x/U)$ 的 $O(\log U)$ 倍。于是 $\mathcal M^\ast(x)$ 不超过 $\sup_{y\ge U}\lvert R(y)\rvert$ 的常数倍加上 $\mathcal M^\ast(x/U)$ 的 $O\bigl((\log x)^{-1/2}\bigr)$ 倍；迭代约 $\frac12\sqrt{\log x}$ 次，得 $\mathcal M^\ast(x)=O\bigl(e^{-c''(\log x)^{1/20}}\bigr)$。代入 $x_0=\lfloor\sqrt{\mathcal L}\rfloor$，上一步的三项都是 $O\bigl(e^{-c(\log\mathcal L)^{1/20}}\bigr)$。

*速率的含义。* 对一对长为 $\mathcal L$ 的表与整数 $N\ge2$，“主项与余项”在 $\varpi^\pm$ 趋于 $\log_2e$ 时读作 $\bigl\lvert\mathcal T(N)-\log_2N+\gamma\log_2e\bigr\rvert\le\mathcal W+\frac{\mathcal C(\log_2N+3)}N+\frac{\log_2N}{\sqrt{N\mathcal L}}$，$\mathcal C$ 取两张表的较大者；极限夹在两张表给出的上下界之间，所以两张表各自到极限的距离都不小于零、不超过 $\mathcal W$。$N<\mathcal L$ 时它照样成立：$y=mN/\mathcal L<1$ 的那些项里 $\lfloor y\rfloor!=1$，而 $0<y<1$ 时 $y\log_2y-y\varpi^+\le0\le y\log_2y-(y-2)\varpi^-$；上侧多出的一项这时为零。所以表随长度怎样增长，决定能证到怎样的误差项。设 $A,B\ge0$，$0<\theta\le1$，并且从某个 $X$ 起每个区间 $[X,2X]$ 里都有一个长度 $\mathcal L$ 带一对表，$\mathcal W\le A\,\mathcal L^{-\theta}$ 且 $\mathcal C\le\mathcal L^B$。对给定的 $N$，在 $X=N^{1/(B+\theta)}$ 处取这样的 $\mathcal L$（它可以大于 $N$），得 $\mathcal T(N)-\log_2N+\gamma\log_2e=O\bigl(N^{-h}\log N\bigr)$，$h=\frac\theta{B+\theta}$。$h<1$ 时分部求和给出 $\psi(x)-x=O\bigl(x^{1-h}\log x\bigr)$，而 $-\frac{\zeta'}{\zeta}(s)-\frac s{s-1}=s\int_1^\infty(\psi(x)-x)\,x^{-s-1}dx$ 的右端就在 $\operatorname{Re}s>1-h$ 内全纯，$\zeta$ 在这个半平面没有零点。

*包络。* 表的损失可以归结为 $t\,\mathcal M(t)$ 在网格上的振幅。记 $\mathcal V(t)=t\,\mathcal M(t)$（$t\ge1$），$t<1$ 时 $\mathcal V(t)=0$；对一张归一的表记 $\mathcal F_\sigma(t)$ 为 $\sigma$ 在 $[1,t]$ 上的总质量。$\int\lfloor y/n\rfloor\,d\sigma(n)=\sum_{k\ge1}\mathcal F_\sigma(y/k)$，而“构造”一步已有 $\sum_{k\ge1}\mathcal V(y/k)=y$，所以 $y\ge1$ 时

$$
\mathcal G_\sigma(y)\ =\ \sum_{k\ge1}\Bigl[\mathcal V\Bigl(\frac yk\Bigr)-\mathcal F_\sigma\Bigl(\frac yk\Bigr)\Bigr].
$$

$y<\mathcal L$ 时右端只用到 $t<\mathcal L$ 处的 $\mathcal F_\sigma(t)$，$n=\mathcal L$ 处的质量 $\varrho_1$ 不在其中。所以只要 $1\le t<\mathcal L$ 时 $\mathcal F_\sigma(t)\ge\mathcal V(t)$，上侧的阶梯条件就成立；$\mathcal F_\sigma(t)\le\mathcal V(t)$ 则下侧的成立。$\mathcal F_\sigma$ 在每个 $\bigl[\frac{\mathcal L}{m+1},\frac{\mathcal L}m\bigr)$ 上是常数。对 $1\le m<\mathcal L$，记 $\mathcal V^+_m$ 与 $\mathcal V^-_m$ 为 $\mathcal V$ 在闭区间 $\bigl[\frac{\mathcal L}{m+1},\frac{\mathcal L}m\bigr]$ 上的上确界与下确界；$\mathcal V$ 在相邻整数之间是有理系数的一次函数，所以它们是有理数。上侧的表让 $\mathcal F_\sigma$ 在第 $m$ 个区间上等于 $\mathcal V^+_m$：$\varrho_{\mathcal L}=\mathcal V^+_{\mathcal L-1}$，$\varrho_m=\mathcal V^+_{m-1}-\mathcal V^+_m$（$2\le m<\mathcal L$），再取 $\varrho_1$ 使 $\sum_mm\,\varrho_m=\mathcal L$。下侧的表用 $\mathcal V^-_m$。记 $\mathcal A_{\mathcal L}=\sum_{m<\mathcal L}\bigl(\mathcal V^+_m-\mathcal V^-_m\bigr)$，它是各区间上振幅之和。这一对表满足

$$
\mathcal W\ \le\ \frac{3+4\,(1+\log\mathcal L)\,\mathcal A_{\mathcal L}}{\mathcal L},\qquad\mathcal C\ \le\ 3+4\,\mathcal A_{\mathcal L}.
$$

系数和：相邻两个闭区间有公共端点，所以 $2\le m<\mathcal L$ 时 $\lvert\varrho_m\rvert$ 不超过第 $m-1$ 与第 $m$ 个区间上的振幅之和；$\mathcal V(1)=1$ 在第 $\mathcal L-1$ 个区间里，$\lvert\varrho_{\mathcal L}\rvert$ 不超过 $1$ 加该区间上的振幅；$\sum_{m\ge2}m\,\varrho_m=\mathcal V^\pm_1+\sum_{m<\mathcal L}\mathcal V^\pm_m$，与 $\sum_{m<\mathcal L}\mathcal V(\mathcal L/m)=\mathcal L-1$ 比较，得 $\lvert\varrho_1\rvert\le1+\lvert\mathcal V^\pm_1\rvert+\mathcal A_{\mathcal L}$，而 $\lvert\mathcal V^\pm_1\rvert$ 不超过 $\lvert\mathcal V(\mathcal L)\rvert$ 加第 $1$ 个区间上的振幅，$\lvert\mathcal V(\mathcal L)\rvert\le1+\mathcal A_{\mathcal L}$（从 $\mathcal V(1)=1$ 沿相邻区间的公共端点走到 $\mathcal L$）。合起来，$m\ge2$ 的各项之和不超过 $1+2\mathcal A_{\mathcal L}$ 减去第 $1$ 个区间上的振幅，$\lvert\varrho_1\rvert$ 不超过 $2+2\mathcal A_{\mathcal L}$ 加上这个振幅。带宽：$\mathcal G_\sigma(y+\mathcal L)=\mathcal G_\sigma(y)$，$0\le y<1$ 时 $\mathcal G_\sigma(y)=y$，所以 $\int_1^\infty\mathcal G_\sigma(y)\,y^{-2}dy=\sum_{k\ge0}\int_1^{\mathcal L}\mathcal G_\sigma(y)\,(y+k\mathcal L)^{-2}dy+\sum_{k\ge1}\int_0^1y\,(y+k\mathcal L)^{-2}dy$；后一个和在 $0$ 与 $\frac{\zeta(2)}{2\mathcal L^2}$ 之间，前一个和的绝对值不超过 $(1+\zeta(2))\int_1^{\mathcal L}\lvert\mathcal G_\sigma(y)\rvert\,y^{-2}dy$。在上面的恒等式里换元 $t=y/k$，$\int_1^{\mathcal L}\lvert\mathcal G_\sigma(y)\rvert\,y^{-2}dy\le\sum_{k\le\mathcal L}\frac1k\int_1^{\mathcal L}\lvert\mathcal V-\mathcal F_\sigma\rvert\,t^{-2}dt\le(1+\log\mathcal L)\int_1^{\mathcal L}\lvert\mathcal V-\mathcal F_\sigma\rvert\,t^{-2}dt$。每个区间上 $\int t^{-2}dt=\frac1{\mathcal L}$，上下两张表的 $\mathcal F_\sigma$ 在第 $m$ 个区间上相差 $\mathcal V^+_m-\mathcal V^-_m$，所以两张表的最后一个积分之和不超过 $\mathcal A_{\mathcal L}/\mathcal L$。代入“损失”一步里两张表到极限的距离，$\mathcal W\le\frac2{\mathcal L}+\log_2e\,\bigl[(1+\zeta(2))(1+\log\mathcal L)\frac{\mathcal A_{\mathcal L}}{\mathcal L}+\frac{\zeta(2)}{2\mathcal L^2}\bigr]$，而 $\log_2e\,(1+\zeta(2))<4$，$\mathcal L\ge2$ 时 $\log_2e\,\frac{\zeta(2)}{2\mathcal L^2}<\frac1{\mathcal L}$。

*下界。* 反过来，带宽不会小于 $\mathcal L^{-1/2}$ 的一个固定倍数，系数和也不能与带宽同时小：$\mathcal L\ge1000$ 时任何一对长为 $\mathcal L$ 的表满足 $\mathcal W\ge\frac1{45\sqrt{\mathcal L}}$ 与 $\mathcal C\,\mathcal W\ge\frac1{700}$。于是“速率的含义”一步里的 $\theta$ 与 $B$ 必有 $\theta\le\frac12$ 与 $B\ge\theta$，从而 $h=\frac\theta{B+\theta}\le\frac12$：由表读出的误差指数不超过 $\frac12$，这一点不用 $\zeta$ 的零点。证明：对任何归一的表，Möbius 反演把包络一步的恒等式倒过来，$1\le t<\mathcal L$ 时 $\mathcal V(t)-\mathcal F_\sigma(t)=\sum_{d\le t}\mu(d)\,\mathcal G_\sigma(t/d)$。对满足 $X\ge32$ 与 $2X\le\mathcal L$ 的实数 $X$，记 $\mathcal I_\sigma(X)=\int_X^{2X}\lvert\mathcal V-\mathcal F_\sigma\rvert\,t^{-2}dt$。逐项换元 $t=dy$，$\mathcal I_\sigma(X)\le\int_1^{2X}\lvert\mathcal G_\sigma(y)\rvert\,y^{-2}\Bigl(\sum_{X\le dy<2X}\frac1d\Bigr)dy$，括号里对整数 $d\ge1$ 求和。这个和不超过 $1$：记 $z=X/y$，$d$ 取遍 $[z,2z)$ 里的整数；$z\le3$ 时按 $z$ 落在 $(0,\frac12]$、$(\frac12,1]$、$(1,\frac32]$、$(\frac32,2]$、$(2,\frac52]$、$(\frac52,3]$ 逐段列举，和依次是 $0$、$1$、$\frac12$、$\frac56$、$\frac7{12}$、$\frac{47}{60}$；$z>3$ 时由 $\frac1d\le\int_{d-1/2}^{d+1/2}\frac{dt}t$，和不超过 $\log\frac{2z+1/2}{z-1/2}<\log\frac{13}5<1$。于是 $\mathcal I_\sigma(X)\le\int_1^{\mathcal L}\lvert\mathcal G_\sigma(y)\rvert\,y^{-2}dy$。只在 $[X,2X)$ 这一段上积分时，每个 $y$ 对应的那些 $\frac1d$ 之和有界，所以这里不出现 $\log\mathcal L$。按包络一步对 $\int_1^\infty\mathcal G_\sigma\,y^{-2}dy$ 的分解，下侧的表到极限的距离不小于 $\log_2e\int_1^{\mathcal L}\lvert\mathcal G_\sigma\rvert\,y^{-2}dy$，上侧的也是（用 $\frac2{\mathcal L}\ge\log_2e\,\frac{\zeta(2)}{2\mathcal L^2}$）；所以每张表到极限的距离不小于 $\log_2e\cdot\mathcal I_\sigma(X)$，而 $\log_2e>\frac{36}{25}$。$\mathcal W$ 是两张表到极限的距离之和，陈述里的 $\mathcal C$ 取两张表的较大者；从这里起 $\mathcal C$ 指所论那张表自己的系数绝对值之和。只需对每张表证：$X=2\sqrt{\mathcal L}$ 时 $\mathcal I_\sigma(X)\ge\frac1{125\sqrt{\mathcal L}}$，并且有一个这样的 $X$ 使 $\mathcal C\,\mathcal I_\sigma(X)\ge\frac1{2000}$；这时每张表到极限的距离不小于 $\frac1{90\sqrt{\mathcal L}}$，它与这张表的 $\mathcal C$ 之积不小于 $\frac1{1400}$，两张表相加即得所说的两个界。设整数 $j\ge2$ 无平方因子，记 $a_j$ 为 $\sigma$ 在开区间 $(j-\frac12,j+\frac12)$ 内各点质量的绝对值之和。$0<u<\frac12$ 时 $\mathcal V(j+u)-\mathcal V(j-u)=\mu(j)+u\bigl(\mathcal M(j)+\mathcal M(j-1)\bigr)$，由 $\lvert\mathcal M\rvert\le1$ 它的绝对值不小于 $1-2u$，而 $\mathcal F_\sigma(j+u)-\mathcal F_\sigma(j-u)$ 的绝对值不超过 $a_j$；所以 $\lvert\mathcal V-\mathcal F_\sigma\rvert$ 在 $j+u$ 与 $j-u$ 两处的值之和不小于 $1-2u-a_j$，对 $u$ 从 $0$ 积到 $\frac12$，得 $\int_{j-1/2}^{j+1/2}\lvert\mathcal V-\mathcal F_\sigma\rvert\,dt\ge\frac14-\frac{a_j}2$。设实数 $X\ge32$，$2X\le\mathcal L$，记 $\mathcal N(X)$ 为 $[X+\frac12,2X-\frac12]$ 里无平方因子的整数的个数；这些整数各自的开区间互不相交，都在 $(X,2X)$ 里。这一段里的整数不少于 $X-2$ 个，其中被某个素数的平方整除的至多 $\sum_{p\le\sqrt{2X}}\bigl(\frac{X-1}{p^2}+1\bigr)$ 个。$\sum_pp^{-2}<\frac14+\frac19+\frac1{25}+\frac1{49}+\frac1{20}<\frac{12}{25}$：$p\ge11$ 的各项之和不超过 $\sum_{k\ge5}(2k+1)^{-2}<\int_{9/2}^\infty(2x+1)^{-2}dx=\frac1{20}$。不超过 $\sqrt{2X}$ 的素数至多 $\frac12\sqrt{2X}$ 个：$\sqrt{2X}\ge8$，除 $2$ 以外的素数都是奇数，而 $1$ 与 $9$ 不是素数。所以 $\mathcal N(X)\ge\frac{13}{25}X-\sqrt{X/2}-2$。把各个 $j$ 的积分相加，并用 $t^{-2}\ge(2X)^{-2}$，得两个界。其一，$(X,2X)$ 里的网格点 $\mathcal L/m$ 至多 $\frac{\mathcal L}{2X}+1$ 个，每个至多落在一个开区间里，没有网格点的开区间上 $a_j=0$，所以 $\mathcal I_\sigma(X)\ge\frac1{16X^2}\bigl(\mathcal N(X)-\frac{\mathcal L}{2X}-1\bigr)$。其二，各 $a_j$ 之和不超过 $\mathcal C$，所以 $\mathcal I_\sigma(X)\ge\frac1{16X^2}\bigl(\mathcal N(X)-2\,\mathcal C\bigr)$。在第一个界里取 $X=2\sqrt{\mathcal L}$（$\mathcal L\ge1000$ 时 $X\ge32$ 且 $2X\le\mathcal L$）：括号不小于 $\frac{79}{100}\sqrt{\mathcal L}-\mathcal L^{1/4}-3$，而 $\mathcal L\ge1000$ 时 $\mathcal L^{1/4}<\frac{18}{100}\sqrt{\mathcal L}$ 且 $3<\frac{19}{200}\sqrt{\mathcal L}$，所以括号大于 $\frac{103}{200}\sqrt{\mathcal L}$，$\mathcal I_\sigma(X)>\frac{103}{12800\sqrt{\mathcal L}}>\frac1{125\sqrt{\mathcal L}}$。最后，$\sum_mm\,\varrho_m=\mathcal L$ 给出 $\mathcal C\ge1$；在第二个界里取 $X=\max(32,8\,\mathcal C)$。若 $2X\le\mathcal L$：$\mathcal C\ge4$ 时 $X=8\,\mathcal C$，$\mathcal N(X)-2\,\mathcal C\ge\frac{54}{25}\mathcal C-2\sqrt{\mathcal C}-2\ge\frac{33}{50}\mathcal C$，于是 $\mathcal C\,\mathcal I_\sigma(X)\ge\frac{33}{51200}>\frac1{2000}$；$\mathcal C<4$ 时 $X=32$，$\mathcal N(32)\ge\frac{266}{25}$，而 $\mathcal C\bigl(\frac{266}{25}-2\,\mathcal C\bigr)$ 在 $1\le\mathcal C\le4$ 上不小于它在两个端点的值中较小的那个 $\frac{216}{25}$，于是 $\mathcal C\,\mathcal I_\sigma(32)\ge\frac{216}{25\cdot16384}>\frac1{2000}$。若 $2X>\mathcal L$，则 $X=8\,\mathcal C$，$\mathcal C>\frac{\mathcal L}{16}$，这时改在 $2\sqrt{\mathcal L}$ 处用已证的 $\frac1{125\sqrt{\mathcal L}}$，得该处 $\mathcal C\,\mathcal I_\sigma>\frac{\sqrt{\mathcal L}}{2000}>\frac1{2000}$。

*临界线一级。* 黎曼猜想是[冻结的临界线定理](lean:D5/S3/Zeros/GRH.riemannHypothesis)。下面用它的两条推论，每条都对每个 $\varepsilon>0$ 成立。第一条有冻结依据：非平凡零点都在临界线上，平凡零点的实部为负，所以 $\zeta$ 在 $\operatorname{Re}s>\frac12$、$s\ne1$ 处不为零；[`ordinary_mobius_prefix_of_zero_free`](lean:D5/S3/Weil/ZetaPntBounds/MobiusShortAverage.ordinary_mobius_prefix_of_zero_free) 取 $\theta=\frac12$，由此给出常数 $D$，使一切整数 $N\ge1$ 满足 $\bigl\lvert\sum_{j\le N}\mu(j)\bigr\rvert\le D\,N^{1/2+\varepsilon}$。第二条是文献结果，未在本书形式化：$\frac1{\zeta(s)}=O\bigl((1+\lvert\operatorname{Im}s\rvert)^\varepsilon\bigr)$ 在 $\operatorname{Re}s\ge\frac12+\varepsilon$ 上一致成立，见 Titchmarsh《The Theory of the Riemann Zeta-function》讲黎曼猜想的推论的一章。第一条经分部求和，连同“速率”一步的 $\mathcal M(t)\to0$，给出 $\mathcal M(x)=O(x^{-1/2+\varepsilon})$；下面说的第一条估计指这个形式。只用第一条估计，已有 $\mathcal A_{\mathcal L}=O(\mathcal L^{2/3+\varepsilon})$：$m\ge\sqrt{\mathcal L}$ 的区间按下面证明的第一步，振幅之和不超过 $3\sqrt{\mathcal L}$；$m<\sqrt{\mathcal L}$ 时第 $m$ 个区间长 $\frac{\mathcal L}{m(m+1)}$，其上的振幅不超过 $2\sup\lvert\mathcal V\rvert=O\bigl((\mathcal L/m)^{1/2+\varepsilon}\bigr)$，也不超过 $\frac{2\mathcal L}{m(m+1)}+1$（斜率与跳跃的绝对值都不超过 $1$），前一个界用于 $m\le\mathcal L^{1/3}$，后一个用于其余的 $m$，两部分都是 $O(\mathcal L^{2/3+\varepsilon})$。于是 $\mathcal L$ 充分大时包络表有 $\mathcal W\le\mathcal L^{-1/3+2\varepsilon}$ 与 $\mathcal C\le\mathcal L^{2/3+2\varepsilon}$，$h$ 可以取任意小于 $\frac13$ 的数；这一步不用文献结果，输入只有上面的冻结声明与本小节的手工推导。由这两条估计可得：对每个 $\varepsilon>0$，每个充分大的 $\mathcal L$ 都满足 $\mathcal A_{\mathcal L}\le\mathcal L^{1/2+\varepsilon}$。这时包络表有 $\mathcal W\le\mathcal L^{-1/2+2\varepsilon}$ 与 $\mathcal C\le\mathcal L^{1/2+2\varepsilon}$，所以 $h$ 可以取任意小于 $\frac12$ 的数；连同下界，$\mathcal L$ 充分大时，长为 $\mathcal L$ 的一对表的带宽的下确界夹在 $\frac1{45\sqrt{\mathcal L}}$ 与 $\mathcal L^{-1/2+2\varepsilon}$ 之间，由表读出的指数的上确界是 $\frac12$。反过来，设对每个 $\varepsilon>0$，从某个 $X$ 起每个 $[X,2X]$ 里都有一个长度 $\mathcal L$ 带一对表，$\mathcal W\le\mathcal L^{-1/2+\varepsilon}$ 且 $\mathcal C\le\mathcal L^{1/2+\varepsilon}$；这时 $h=\frac12-\varepsilon$，$\zeta$ 在 $\operatorname{Re}s>\frac12$ 内没有零点，[`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh) 由此给出黎曼猜想。所以下面三句互推：黎曼猜想；对每个 $\varepsilon>0$，每个充分大的 $\mathcal L$ 都带这样一对表；对每个 $\varepsilon>0$，从某个 $X$ 起每个 $[X,2X]$ 里都有一个 $\mathcal L$ 带这样一对表。其中由黎曼猜想到表的方向依赖第二条估计，它是文献结果。这个方向的证明如下。$m\ge\sqrt{\mathcal L}$ 的那些区间都在 $t\le\sqrt{\mathcal L}$ 里：$\mathcal V$ 的斜率与它在整数处的跳跃的绝对值都不超过 $1$，每个整数至多落在两个闭区间里，所以它们的振幅之和不超过 $3\sqrt{\mathcal L}$。再看 $m<\sqrt{\mathcal L}$ 的区间，按 $M\le m<2M$ 分组，$M$ 取 $2$ 的幂；这一步里的 $M$、$F$、$r$、$u$、$n$ 是局部记号，与上文同名的量无关。这一组的区间都在 $[\frac{\mathcal L}{2M},\frac{\mathcal L}M]$ 里，长度都大于 $\frac{\mathcal L}{4M^2}$，同一区间里两点之比都在 $[\frac M{M+1},\frac{M+1}M]$ 里。对 $r>0$ 记 $F(r)=\sup_u\lvert\mathcal V(ur)-\mathcal V(r)\rvert$，$u$ 取遍 $[\frac M{M+1},\frac{M+1}M]$；$\mathcal V$ 右连续，上确界可以只对可数个 $u$ 取，所以 $F$ 可测。第 $m$ 个区间上的振幅不超过 $2F(r)$，$r$ 是这个区间里的任意一点；把这个不等式平方，对 $r$ 在区间上取平均，再对这一组求和，这一组的振幅平方和不超过 $\frac{16M^2}{\mathcal L}\int_0^{\mathcal L/M}F(r)^2dr$。下面估计这个积分。取 $\frac M{M+1}\le u_1<u_2\le\frac{M+1}M$，$\delta=u_2-u_1$，对实数 $x>0$ 记 $f(x)=\mathcal V(u_2x)-\mathcal V(u_1x)$。“损失”一步的积分给出 $\int_0^\infty f(x)\,x^{-s-1}dx=\frac{u_2^s-u_1^s}{(s-1)\zeta(s)}$（$\operatorname{Re}s>1$）；由第一条估计，左端在 $\operatorname{Re}s>\frac12$ 内绝对收敛，右端由临界线定理在那里全纯，所以等式在直线 $\operatorname{Re}s=\frac12+\varepsilon$ 上成立，Plancherel 等式给出 $\int_0^\infty\lvert f(x)\rvert^2x^{-2-2\varepsilon}dx=\frac1{2\pi}\int\bigl\lvert\frac{u_2^s-u_1^s}{(s-1)\zeta(s)}\bigr\rvert^2\lvert ds\rvert$，积分沿这条直线。由 $\lvert u_2^s-u_1^s\rvert\le\min\bigl(2u_2^{1/2+\varepsilon},\,\lvert s\rvert\,\delta\,u_1^{-1/2+\varepsilon}\bigr)$、$\frac12\le u_1<u_2\le2$ 与第二条估计，在 $\lvert\operatorname{Im}s\rvert=\frac1\delta$ 处分开，右端是 $O(\delta^{1-2\varepsilon})$，常数只依赖 $\varepsilon$；于是 $\int_0^{\mathcal L/M}\lvert f(x)\rvert^2dx=O\bigl((\mathcal L/M)^{2+2\varepsilon}\delta^{1-2\varepsilon}\bigr)$。$F$ 用逐次对分控制：$[\frac M{M+1},\frac{M+1}M]$ 的长度小于 $\frac2M$，把它对分 $n$ 次，$n$ 是使 $2^n\ge2\mathcal L$ 的最小整数，于是 $n\le\log_2\mathcal L+2$，每个小段乘以 $\frac{\mathcal L}M$ 后长度小于 $1$；对 $r\le\frac{\mathcal L}M$，从 $\frac{Mr}{M+1}$ 到 $[\frac{Mr}{M+1},\frac{(M+1)r}M]$ 里任何一点的增量，是每层至多一个小段上的增量之和，再加一个长度小于 $1$ 的余段上的增量，后者的绝对值不超过 $2$。记第 $i$ 层第 $k$ 个小段上的 $f$ 为 $f_{i,k}$，则 $F(r)\le2\sum_i\max_k\lvert f_{i,k}(r)\rvert+4$，而 $\bigl(\sum_i\max_k\lvert f_{i,k}\rvert\bigr)^2\le n\sum_{i,k}\lvert f_{i,k}\rvert^2$。第 $i$ 层有 $2^i$ 个小段，各长不到 $\frac2{M2^i}$，这一层各小段的 $\int_0^{\mathcal L/M}\lvert f_{i,k}(r)\rvert^2dr$ 之和是 $O\bigl(2^i(\mathcal L/M)^{2+2\varepsilon}(M2^i)^{-1+2\varepsilon}\bigr)$，由 $2^i<4\mathcal L$ 它是 $O\bigl(\mathcal L^{2+4\varepsilon}M^{-3}\bigr)$；对各层求和，并注意 $M^2<\mathcal L$ 时 $\frac{\mathcal L}M<\mathcal L^2M^{-3}$，得 $\int_0^{\mathcal L/M}F(r)^2dr=O\bigl(\mathcal L^{2+5\varepsilon}M^{-3}\bigr)$，这一组的振幅平方和是 $O\bigl(\mathcal L^{1+5\varepsilon}M^{-1}\bigr)$。这一组至多有 $M$ 个区间，由 Cauchy–Schwarz 不等式，振幅之和是 $O\bigl(\mathcal L^{1/2+3\varepsilon}\bigr)$；$M$ 至多有 $\log_2\mathcal L$ 个取值，所以 $\mathcal A_{\mathcal L}=O\bigl(\mathcal L^{1/2+4\varepsilon}\bigr)$，把 $\varepsilon$ 换成 $\frac\varepsilon5$ 即得所说的界。证明里没有对 $\mathcal L$ 取平均，取平均的是每个区间里的参考点 $r$。上游还有一条两个方向都已冻结的有理判据，用的是同一个 $\mathcal M$：记 $\Delta_j=\mathcal M(j)-\mathcal M(\lfloor j/2\rfloor)$，[`riemannHypothesis_iff_cofinal_energy_pow`](lean:D5/S3/Weil/ZetaPntBounds/FiniteDyadicMobiusEnergy.riemannHypothesis_iff_cofinal_energy_pow) 说黎曼猜想等价于：对每个正整数 $k$ 与每个自然数 $N$，有整数 $P\ge N$ 使 $\bigl(\sum_{1\le j<P}\Delta_j^2\bigr)^k\le P$。这条等价是经典栈里的定理，它的右边只用有理数运算。

*零点矩。* 用 $\zeta$ 的一个零点，可以把下界的常数提高十倍以上，并且对每个 $\mathcal L\ge2$ 成立。对 $\operatorname{Re}s>1$，分部求和给出 $\zeta(s)=\frac s{s-1}-s\int_1^\infty\{u\}\,u^{-s-1}du$；右端在 $\operatorname{Re}s>0$ 内全纯，所以等式在那里也成立。由此，对实数 $n\ge1$ 与 $\operatorname{Re}s>0$、$s\ne1$，$\int_1^\infty\{y/n\}\,y^{-s-1}dy=\frac1{(s-1)n}-\frac{\zeta(s)}{s\,n^s}$；$s\to1$ 时它回到“损失”一步的积分。设 $\zeta(\rho)=0$，$0<\operatorname{Re}\rho<1$。这时第二项为零，对一张归一的表积分，得

$$
\int_1^\infty\mathcal G_\sigma(y)\,y^{-\rho-1}dy\ =\ \frac1{\rho-1}.
$$

右端与表无关。记 Hurwitz $\zeta$ 函数 $\zeta(s,x)=\sum_{k\ge0}(k+x)^{-s}$；$1\le u<\mathcal L$ 时令 $x_u=u/\mathcal L$，$0\le u<1$ 时令 $x_u=1+u/\mathcal L$。把包络一步按周期 $\mathcal L$ 的分解用于 $y^{-\rho-1}$ 与 $y^{-2}$，得 $\int_1^\infty\mathcal G_\sigma\,y^{-\rho-1}dy=\mathcal L^{-\rho-1}\int_0^{\mathcal L}\mathcal G_\sigma(u)\,\zeta(\rho+1,x_u)\,du$ 与 $\int_1^\infty\lvert\mathcal G_\sigma\rvert\,y^{-2}dy=\mathcal L^{-2}\int_0^{\mathcal L}\lvert\mathcal G_\sigma(u)\rvert\,\zeta(2,x_u)\,du$；$\mathcal L\ge2$ 时 $0<x_u\le\frac32$。记 $\kappa_\rho$ 为 $\zeta(2,x)/\lvert\zeta(\rho+1,x)\rvert$ 在 $0<x\le\frac32$ 上的下确界。由 $\lvert\zeta(\rho+1,x)\rvert\le\zeta(1+\operatorname{Re}\rho,x)$，并且 $x\to0$ 时比值趋于无穷，$\kappa_\rho$ 是正数。对上面的恒等式取绝对值，得

$$
\int_1^\infty\lvert\mathcal G_\sigma\rvert\,y^{-2}dy\ \ge\ \frac{\kappa_\rho\,\mathcal L^{\operatorname{Re}\rho-1}}{\lvert\rho-1\rvert}.
$$

$\mathcal L\ge2$ 时，每张表到极限的距离不小于 $\log_2e\int_1^\infty\lvert\mathcal G_\sigma\rvert\,y^{-2}dy$。下侧的表在 $[1,\infty)$ 上 $\mathcal G_\sigma\ge0$，两者相等。上侧的表按包络一步的分解，两者之差是 $\frac2{\mathcal L}$ 减去 $2\log_2e\sum_{k\ge1}\int_0^1y\,(y+k\mathcal L)^{-2}dy$，而后者不超过 $\log_2e\,\frac{\zeta(2)}{\mathcal L^2}<\frac2{\mathcal L}$。下面用一个具体的零点。Hardy 函数 $Z(t)=e^{i\vartheta(t)}\zeta(\frac12+it)$（$\vartheta(t)=\operatorname{Im}\log\Gamma(\frac14+\frac{it}2)-\frac t2\log\pi$）对实数 $t$ 取实值且连续；球算术给出它在 $t=14.1347$ 处为负、在 $t=14.1348$ 处为正，所以有零点 $\rho_0=\frac12+i\gamma_0$，$14.1347<\gamma_0<14.1348$，$\lvert\rho_0-1\rvert<14.1437$。在 $(0,\frac1{10}]$ 上用 $\zeta(2,x)\ge x^{-2}$ 与 $\lvert\zeta(\rho_0+1,x)\rvert\le x^{-3/2}+\zeta(\frac32)$，在 $[\frac1{10},\frac32]$ 上用步长 $10^{-4}$ 的网格与 $\partial_x\zeta(s,x)=-s\,\zeta(s+1,x)$，球算术给出 $\kappa_{\rho_0}>1.198$。于是对每个 $\mathcal L\ge2$，每张长为 $\mathcal L$ 的表到极限的距离大于 $\frac5{41\sqrt{\mathcal L}}$，每一对表满足 $\mathcal W>\frac{10}{41\sqrt{\mathcal L}}$。这个界不涉及 $\mathcal C$；$\mathcal C\,\mathcal W$ 的界仍来自“下界”一步。若 $\zeta$ 有零点 $\rho$ 满足 $\frac12<\operatorname{Re}\rho<1$，同一个不等式给出：对每个 $\mathcal L\ge2$，每一对长为 $\mathcal L$ 的表都满足 $\mathcal W\ge2\log_2e\,\kappa_\rho\,\mathcal L^{\operatorname{Re}\rho-1}/\lvert\rho-1\rvert$。所以，若对每个 $\varepsilon>0$ 都有无穷多个长度 $\mathcal L$ 带一对表、$\mathcal W\le\mathcal L^{-1/2+\varepsilon}$，则 $\zeta$ 在 $\frac12<\operatorname{Re}s<1$ 内没有零点，同一条 [`golden_right_half_strip_implies_rh`](lean:D5/S3/Weil/ZetaBridge/RightHalfStripRiemannReduction.golden_right_half_strip_implies_rh) 给出黎曼猜想；上面互推的三句因此也与这一句互推，而这一句不要求系数和的界。这个论证与“下界”一步一样只给出 $\mathcal L^{-1/2}$ 的阶；只用固定的有限个零点，这类论证不能超过这个阶。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/cfbf1f1d008383a7fd68573b16a2fc8374065646/experiments/ch39-omega-research/replay/optimal-table-width-zero-moment.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/cfbf1f1d008383a7fd68573b16a2fc8374065646/experiments/ch39-omega-research/replay/optimal-table-width-zero-moment-certificate.py)

**与 Diamond–Erdős 定理的关系（文献结果，未在本书形式化）。** 用阶乘的整系数组合夹住素数，始于 Chebyshev 的《Mémoire sur les nombres premiers》（1852）。这类组合给出的上下常数可以任意接近 $1$。Erdős 与 Kalmár 在 1937 年得到这一结论，Rosser 大约同时独立得到；Erdős 与 Kalmár 当时没有发表，Diamond 与 Erdős 在《On sharp elementary prime number estimates》（*L'Enseignement Mathématique* 第 26 卷，1980 年，第 313–321 页）中重建了证明。这个存在性证明用到素数定理；反过来，若对每个 $\varepsilon>0$ 都有这样的组合，$\psi(x)/x$ 的上、下极限就都是 $1$，这正是素数定理。本节的表处在同样的位置：每一对表的带宽由有限核对证明；每个正的带宽都有表，这一点上面用带余项的素数定理证明，反过来它推出 $\mathcal S(N)-\log_2N$ 收敛。两者的对象有两处不同。其一，这里的步长是分数 $\mathcal L/m$，Chebyshev 的步长是整数。其二，把 Chebyshev 的组合 $\sum_\nu\alpha_\nu\log\lfloor x/\nu\rfloor!$ 看成在整数 $\nu$ 处放质量 $\alpha_\nu$ 的分布，它满足 $\int\frac{d\sigma}n=\sum_\nu\alpha_\nu/\nu=0$，夹住的是 $\psi(x)/x$；这里 $\int\frac{d\sigma}n=1$，夹住的是 $\mathcal S(N)-\log_2N$。上面的速率、下界、临界线一级的互推与零点矩是本节的手工推导；零点矩一步的两个常数由球算术认证。

**最优带宽的证书（`CERT`）。** 记 $\mathcal W_{\min}(\mathcal L)$ 为长为 $\mathcal L$ 的一对表的极限带宽 $\mathcal W$ 的下确界。由归一条件，$\eta_\infty=\frac1{\mathcal L}\sum_m\varrho_m\,m\log_2m-\log_2\mathcal L-\log_2e$，所以下侧的表要使 $\sum_m\varrho_m\,m\log_2m$ 最大，上侧的表要使它最小；两者都是线性规划，约束就是归一条件与上面的阶梯条件。于是 $\mathcal W_{\min}(\mathcal L)$ 可以从两侧夹住：一对具体的表给出上界，只需逐条核对阶梯条件；一组非负乘子经线性规划的弱对偶给出下界，不需要知道最优解。$\mathcal L=360$、$720$、$1024$、$1440$、$2003$、$3000$ 时，$\mathcal W_{\min}(\mathcal L)$ 依次落在 $[0.1896338,0.1896342]$、$[0.1454710,0.1454714]$、$[0.1371134,0.1371139]$、$[0.1132275,0.1132280]$、$[0.1143491,0.1143497]$、$[0.0879400,0.0879406]$ 里。长度 $36$ 时，上面证明窄带的那对表的极限带宽是 $0.47509$（五位小数），与 $\mathcal W_{\min}(36)$ 相差不到 $10^{-5}$；$\varsigma=\frac{239}{500}$ 略大于它，因为那是从 $N=2^7$ 起成立的带宽。表与乘子的核对只用整数，对数用球算术求值。[证明](https://github.com/the-omega-institute/trureturing-experiments/blob/a157fc65b7e30f8958e0b86f9639522f22331f5e/experiments/ch39-omega-research/replay/optimal-table-width.md) · [复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/a157fc65b7e30f8958e0b86f9639522f22331f5e/experiments/ch39-omega-research/replay/optimal-table-width-certificate.py)

**最优带宽随长度的走势（`NUM`）。** 以下是双精度线性规划的数值，没有证书。对 $96\le\mathcal L\le3000$ 的 $23$ 个长度（$7$ 个 $360$ 的倍数、$5$ 个 $2$ 的幂、$7$ 个素数与另外 $4$ 个 $12$ 的倍数）求解，$\mathcal W_{\min}(\mathcal L)\sqrt{\mathcal L}$ 都在 $3.2$ 与 $5.4$ 之间。在这一范围内它不是常数：它随长度总体上升，并且依赖 $\mathcal L$ 的算术。$360$ 的倍数从 $\mathcal L=360$ 的 $3.60$ 升到 $1800\le\mathcal L\le2520$ 的 $4.50$ 至 $4.63$，$2$ 的幂从 $\mathcal L=128$ 的 $3.70$ 升到 $\mathcal L=2048$ 的 $4.75$，素数从 $\mathcal L=359$ 的 $4.55$ 升到 $\mathcal L=2999$ 的 $5.31$；大小相近时，素数长度比 $360$ 的倍数大 $12\%$ 到 $26\%$。这种上升是像 $\log\mathcal L$、像 $\log\mathcal L$ 的某个幂，还是在 $5$ 到 $5.5$ 附近停下，这些数据分不开，所以它们也不回答 $\mathcal W_{\min}(\mathcal L)\sqrt{\mathcal L}$ 是否有界。在 $\mathcal L\ge1000$ 的 $13$ 个长度上，$\mathcal W_{\min}(\mathcal L)$ 约是零点矩一步的下界 $\frac{10}{41\sqrt{\mathcal L}}$ 的 $17$ 到 $22$ 倍。

::: {.problem #prob-ou-optimal-table-width-log-factor title="最优系数表的带宽与 $\mathcal L^{-1/2}$ 之间是否差一个对数因子"}
对每个 $\mathcal L\ge2$，$\mathcal W_{\min}(\mathcal L)>\frac{10}{41\sqrt{\mathcal L}}$（零点矩一步）；对每个 $\varepsilon>0$，$\mathcal L$ 充分大时 $\mathcal W_{\min}(\mathcal L)\le\mathcal L^{-1/2+\varepsilon}$（临界线一级，由黎曼猜想到表的方向用到一条文献结果）。“下界”与“零点矩”两步的论证都只给出 $\mathcal L^{-1/2}$ 的阶。$\mathcal W_{\min}(\mathcal L)\sqrt{\mathcal L}$ 是否有界？若无界，它是否与 $\log\mathcal L$ 同阶？上一段的数值随长度上升，但分不开这几种情形。
:::

## C.13.5 素数阶乘尺 {#ou-primorial-ruler}

上一小节的界对一切 $n$ 一致成立，代价是加法常数很大。知道 $n$ 落在哪两个相邻素数阶乘之间时，有一把不含任何常数的尺子。

**手工推导（`ARGUED`）。** 设 $p_1<p_2<\cdots$ 为全体素数。若 $k\ge1$ 且 $p_1\cdots p_k\le n<p_1\cdots p_{k+1}$，则 $\omega(n)\le k$，并且

$$
\frac{\sigma_1(n)}n<\prod_{p\mid n}\frac{p}{p-1}\le\prod_{i\le k}\frac{p_i}{p_i-1}.
$$

若 $n$ 有 $k+1$ 个不同素因子 $q_1<\dots<q_{k+1}$，则 $q_i\ge p_i$，$n\ge p_1\cdots p_{k+1}$，矛盾。第一个不等号来自各素数幂上的有限几何和。第二个不等号：$n$ 的第 $i$ 小素因子不小于 $p_i$，而 $p/(p-1)$ 关于 $p$ 递减，补上的因子都大于 $1$。

对 $16\le n\le10^6$ 的精确复算中，$\sigma_1(n)/n$ 与这把尺子之比最大为 $0.842$，在 $n=27720$ 处取到；与上一小节 $j=2$ 的界之比最大只有 $0.193$，在 $n=720720$ 处取到。

## C.13.6 有界素数秩的 Robin 型有理句子 {#ou-bounded-rank-rational-robin}

对正整数 $K$ 和有理数 $0\le y<K$，置

$$
U_K(y)=\Bigl(\frac{K}{K-y}\Bigr)^{K}.
$$

它是有理数，关于 $y$ 递增，并且 $U_K(y)\ge e^y$，因为 $1-y/K\le e^{-y/K}$。对有理数 $g>0$ 和正整数 $k$，记 $T_k(g,K)$ 为下述句子：对每个满足 $n>5040$ 且 $\omega(n)\le k$ 的整数 $n$，令 $y=\sigma_1(n)/(gn)$，则

$$
y<K,\qquad U_K(y)<K,\qquad U_K\bigl(U_K(y)\bigr)\le n .
$$

句中只有自然数与有理数的四则运算和整数幂。

**与 Robin 不等式的关系（经典推理）。** 若 $T_k(g,K)$ 成立且 $g<e^\gamma$，则 $e^{e^{y}}\le U_K(U_K(y))\le n$，即 $\sigma_1(n)\le g\,n\log\log n<e^\gamma n\log\log n$。对 $g=177/100$，不等式 $g<e^\gamma$ 有一个有理证书。$H_N-\log(N+1)$ 递增趋于 $\gamma$，所以 $e^\gamma>e^{H_N}/(N+1)\ge\prod_{j\le N}E_4(1/j)/(N+1)$，其中 $E_4(x)=\sum_{i\le4}x^i/i!$。取 $N=211$，精确有理运算给出 $\prod_{j\le211}E_4(1/j)>\tfrac{177}{100}\cdot212$；$211$ 是使这一不等式成立的最小 $N$。

**手工推导（`ARGUED`）：$T_{22}(177/100,1024)$ 成立，$T_{23}(177/100,1024)$ 不成立。** 记 $h(n)=\sigma_1(n)/n$。下文把三条不全成立的整数 $n\ge2$ 叫作反例，不论它是否大于 $5040$。$U_K$ 递增，所以检验是单调的：若一族整数都满足 $h(n)\le H$ 与 $n\ge N$，而 $y=H/g$ 满足 $y<K$、$U_K(y)<K$、$U_K(U_K(y))\le N$，这一族就不含反例。这时说 $(H,N)$ 通过检验。

*压缩。* 设 $n$ 恰有 $m$ 个不同的素因子。把它们依次换成前 $m$ 个素数 $p_1<\dots<p_m$，再把指数按不增的次序分给 $p_1,\dots,p_m$，得到 $n'$。则 $\omega(n')=m$，$n'\le n$，$h(n')\ge h(n)$。理由有两条。其一，$h(p^a)=1+p^{-1}+\dots+p^{-a}$ 关于 $p$ 递减。其二，对素数 $p<q$ 与指数 $a<b$，有 $p^bq^a<p^aq^b$ 与 $h(p^b)h(q^a)\ge h(p^a)h(q^b)$，因为 $h(p^b)/h(p^a)$ 关于 $p$ 递减。于是 $n'$ 不是反例时，$(h(n'),n')$ 通过检验，$n$ 也不是反例；反例的压缩形仍是反例。某个秩没有压缩形的反例时，这个秩就没有反例。有的话，这个秩的每个反例都不小于其中最小的压缩形反例。

*压缩形。* 压缩形由不增的指数向量 $(a_1,\dots,a_m)$ 决定。固定前 $j$ 个指数，其中末一个为 $b$，再添 $t$ 个素数的全部延拓满足

$$
h\le h\bigl(p_1^{a_1}\cdots p_j^{a_j}\bigr)\prod_{j<i\le j+t}h\bigl(p_i^{\,b}\bigr),\qquad n\ge p_1^{a_1}\cdots p_j^{a_j}\,p_{j+1}\cdots p_{j+t}.
$$

这一对界对每个 $0\le t\le k-j$ 都通过检验时，整个分支不含秩不超过 $k$ 的反例。$a_1$ 没有上界：对 $a_1\ge a$ 的整族，改用 $h<\prod_{i\le1+t}p_i/(p_i-1)$ 与 $n\ge2^{a}p_2\cdots p_{1+t}$，其中 $0\le t\le k-1$。它对某个 $a$ 通过后，对更大的 $a$ 也通过。

*全部整数。* 对有压缩形反例的秩 $m$，记其中最小者为 $\ell_m$。按递增次序选取素数及其指数。已选部分为 $d$，下一个素数不小于 $q$，其后还要 $r$ 个素数时，记 $Q$ 为 $q$ 与紧接它的 $r$ 个素数之积。分支内的整数满足 $h<h(d)\prod_{p\mid Q}p/(p-1)$ 与 $n\ge dQ$，反例还须满足 $n\ge\ell_m$。这两个界关于 $q$ 单调，固定 $q$ 后关于它的指数也单调，所以每一层只检查有限个情形。

`CERT` 复算程序只用整数。它把 $K/(K-y)$ 乘以 $2^{64}$ 后取整，再连续平方十次得到 $K=2^{10}$ 次幂，每次平方后除以 $2^{64}$ 并取整。各步都向上取整，得到 $U_K$ 的上界；都向下取整，得到下界。一对 $(H,N)$ 通过检验只凭上界认定，一个整数是反例只凭下界认定，没有一处两种界都下不了结论。[复算程序](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/bounded-rank-robin-certificate.py) 记

$$
n_0=2^8\cdot3^4\cdot5^3\cdot7^2\cdot11^2\cdot13\cdot17\cdots83=1776726809977614383898695466902433312000,
$$

其中 $13$ 到 $83$ 的 $18$ 个素数各出现一次。结果有四条。

1. 秩不超过 $23$ 的压缩形反例只出现在秩 $1$ 至 $4$（共 $22$ 个）与秩 $23$（$3$ 个）。
2. 秩 $1$ 至 $4$ 的反例共 $29$ 个，最大的是 $5040$，其中也有 $2520$，与这两个数是 Robin 不等式的例外一致。所以 $T_{22}(177/100,1024)$ 成立。
3. 秩 $23$ 的反例恰有三个：$n_0$、$\tfrac32n_0$ 与 $3n_0$。三者的 $U_K(U_K(y))/n$ 依次约为 $1.0772$、$1.0046$、$1.1598$。所以 $T_{23}(177/100,1024)$ 不成立。
4. $5040<n<n_0$ 的整数都不是反例，不论它有多少个素因子。前 $27$ 个素数之积大于 $n_0$，所以 $n<n_0$ 推出 $\omega(n)\le26$；对秩不超过 $26$ 且 $n\le n_0$ 的整数重做上面两步，只剩不超过 $5040$ 的 $29$ 个反例与 $n_0$ 本身。

这四条另由一份独立编写的同法程序复算，结果相同。把整数舍入换成 $192$ 位球算术，同一棵搜索树给出相同的结果，对 $n_0$ 还用不经舍入的整数幂确认了 $U_K(U_K(y))>n_0$。$T_{22}$ 成立与秩 $23$ 的三个反例还由一套不经压缩、方法不同的程序得到。$\omega(n)\le11$ 的部分另按素因子集合直接枚举过，共判定 $6079034$ 个 $n>5040$ 的整数。

经典栈里已有 [`robin_of_card_primeFactors_le_eight`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight)，它给出 $\omega(n)\le8$ 时的 Robin 不等式。$T_{22}$ 在更大的范围内给出不含实数的加强陈述。由上面的经典推理，$\omega(n)\le22$ 且 $n>5040$ 时 $\sigma_1(n)\le\tfrac{177}{100}n\log\log n$，对 $5040<n<n_0$ 的全部整数也是如此。证明只用有限几何和、$U_K$ 的单调性与有限多次比较，不经过黎曼猜想。

句子在 $n_0$ 处失败，不是因为这个不等式吃紧：$\sigma_1(n_0)/(n_0\log\log n_0)\approx1.7493<g$。损失来自 $K$ 有限。在 $n_0$ 处 $y\approx4.4513$，$e^{y}\approx85.73$，而 $u=U_K(y)\approx86.57$；外层 $\log U_K(u)=u+u^2/(2K)+\cdots$ 又比 $u$ 多出约 $3.88$。合起来 $\log U_K(U_K(y))\approx90.45$，越过了 $\log n_0\approx90.38$。同一程序在 $K=512$ 与 $K=2048$ 时给出的最大成立秩分别是 $14$ 与 $29$。对任何固定的 $K$，句子都不可能对所有 $k$ 成立：三条合起来要求 $e^y\le U_K(y)<K$，而 $\sigma_1(n)/n$ 无界。固定 $g<e^\gamma$ 时，不论怎样随 $k$ 增大 $K$，句子也不可能对所有 $k$ 成立，否则与上面引用的 Gronwall 下包络矛盾。所以要让 $k$ 无界增长，必须同时增大 $K$ 并让 $g$ 趋近 $e^\gamma$。

这几项结果把第一条红线的义务分成两层。$T_{22}$ 的证明是有限的：压缩引理之外只有 $196573$ 次整数比较，每次比较至多做四十次平方和四次除法。把它写进零公理库，还缺除数和的定义与积性、素因子分解、压缩引理、“向上取整的平方仍是上界”这一条，以及两步搜索不漏整数的证明；这些都还没有写。规范句子则与黎曼猜想同强度：在 `axioms = []` 下证明它，等于给出一个不经过选择公理与实数连续统的证明，这仍是 [@prob-ou-ch15-three-unclosed-red-lines] 中的 `OPEN` 项。

## C.13.7 经典类型塔中的证明给出零公理闭项 {#ou-red-line-one-conditional-metatheorem}

规范句子在零公理下有没有证明，现在不知道。可以先问一个较弱的问题：假如它在某个经典系统里有证明，这个证明能不能机械地搬进零公理的 Lean？对下面这个具体的系统，答案是能（`ARGUED`，手工推导；所附 Lean 草图未经编译）。

取单类一阶语言，符号是 $\in$、两个分层谓词、$0$、$S$、$+$、$\cdot$ 与标签函数 $\iota$。理论 $\mathcal T$ 描述两座塔。第一座从自然数出发，每升一层取上一层对象的全体集合；第一座塔各层的对象经 $\iota$ 贴上层号，合成第二座塔的底层，再同样逐层上升。公理是：每个对象恰在一层；自然数上的后继公理与加法、乘法的递归式；每层对任意公式的概括，公式里可以有对全部对象的量词；后继层的外延；对任意公式的自然数归纳。逻辑是带等词的经典一阶逻辑。$\mathcal T$ 不含选择公理。把 [C.13.1](#ou-red-line-one-canonical-sentence) 的规范句子写成 $\mathcal T$ 的句子有两种写法。句子 $\Phi$ 把幂、阶乘、右端的和、整数平方根与二进制位数这五个函数的图像，各写成“含初值、且对递推一步封闭的最小集合”，量词跑遍自然数的集合。句子 $\Phi_{\mathrm{ar}}$ 只用 $0$、$S$、$+$、$\cdot$ 与自然数上的量词，五个图像改用哥德尔 $\beta$ 函数编码的有限序列写出。两种写法里 $\operatorname{lcm}(1,\dots,m)$ 都换成“存在一个正的公倍数使不等式成立”，这与原式在初等算术中等价。

**条件元定理。** 若 $\mathcal T\vdash\Phi$ 或 $\mathcal T\vdash\Phi_{\mathrm{ar}}$，则不加任何公理的 Lean 4 中有类型为 `∀ m, Rψ m = true` 的闭项。这里 `Rψ : Nat → Bool` 是照 $R_\psi$ 逐项写出的判定函数，只用结构递归；由 $\mathcal T$ 中的推导得到这个项的变换是原始递归的。

证明分四步。第一步是解释：$\mathcal T$ 的对象解释成带指标的对 `⟨p, v⟩`，指标 `p : Bool × Nat` 记录塔与层；各层的类型由 `Nat.rec` 到 `Type` 的大消去给出，第 $k+1$ 层是第 $k$ 层到 `Prop` 的函数类型；等词解释成遗传外延相等，量词限制在遗传地尊重这种相等的对象上。第二步，公式作哥德尔—根岑否定翻译，每条译式都稳定（双重否定可消），并且尊重上面的相等。第三步逐条验证公理与规则：经典逻辑公理的译式在直觉主义逻辑中可证；概括的见证由 `Prop` 的非直谓性直接写出；归纳化为 `Nat.rec`。全程用到的排中律只针对 `Nat`、`Bool` 与指标的等式，都由结构递归证出，不引用公理。第四步回到布尔值：五个图像在解释下恰是相应的 Lean 递归函数，句子的译式于是推出 `¬¬ (Rψ m = true)`，布尔等式可判定，双重否定可以去掉；对 $\Phi_{\mathrm{ar}}$，这一步只用带余除法与沿序列编码的归纳。[证明全文](https://github.com/the-omega-institute/trureturing-experiments/blob/61fbb9b2f549714bd9ab11e64cc19a0a61569f51/experiments/ch39-omega-research/replay/rh-sentence-zero-axiom-interpretation.md)写出了理论、解释、每条公理的译式与所用的自然数引理。[独立复核](https://github.com/the-omega-institute/trureturing-experiments/blob/61fbb9b2f549714bd9ab11e64cc19a0a61569f51/experiments/ch39-omega-research/replay/rh-sentence-zero-axiom-interpretation-review.md)逐条重读了其中的定义等式与消去步骤，补写了五处细节，记录了十四条没有成功的反例尝试，并把解释、各条引理、各条公理的译式与两种写法的末步写成证明项，交给一个专为此写的[小类型检查器](https://github.com/the-omega-institute/trureturing-experiments/blob/61fbb9b2f549714bd9ab11e64cc19a0a61569f51/experiments/ch39-omega-research/replay/rh-sentence-zero-axiom-interpretation-check/run_all.sh)。这个检查器的定义等式只有 $\beta$、$\delta$、$\iota$ 三种归约，没有公理入口；上述证明项全部通过，故意写错的陈述与改坏的定义全部被拒。它不是 Lean 内核，对一切推导的归纳也没有机械化。

两种写法在 $\mathcal T$ 中等价，所以元定理的两个前提是同一个前提（`ARGUED`，手工推导）：$\mathcal T\vdash\Phi\leftrightarrow\Phi_{\mathrm{ar}}$。推导只用自然数上的后继公理、加法与乘法的递归式、自然数归纳和五条不含集合量词的底层概括，不用外延、标签与更高层的概括。由编码推出最小集合是沿序列的归纳。反方向要一条延长引理：一段由 $\beta$ 函数编码的有限序列总能换一组编码，保留原有各项，并再接上一个指定的值；它由带余除法、贝祖等式、模数 $1+(i+1)D$ 两两互素与一步中国剩余定理在皮亚诺算术中证出。另有一条不经过集合层的短路线：若皮亚诺算术能证 $\Phi_{\mathrm{ar}}$，把这个推导作否定翻译后直接解释进 `Nat`，归纳化为 `Nat.rec`，同样得到闭项。短路线的前提更强，所以不能代替上面的元定理。[接口的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/9575deb57d26301faca138cc67edee5677bd6b4f/experiments/ch39-omega-research/replay/rh-sentence-arithmetic-interface.md)写出等价的两个方向与短路线。它的[检查程序](https://github.com/the-omega-institute/trureturing-experiments/blob/9575deb57d26301faca138cc67edee5677bd6b4f/experiments/ch39-omega-research/replay/rh-sentence-arithmetic-interface-check/run_all.sh)用一个专为此写的一阶证明检查器核对了等价的整条推导和其中用到的公理实例，用同一个小类型检查器核对了短路线的证明项，故意改错的陈述全部被拒。两个检查器都不是 Lean 内核，也没有经过第三方核对。

前提里可以带选择（`ARGUED`，手工推导，没有机器检查）。给语言添一个二元谓词 $\prec$，并添三条要求：$\prec$ 只比较同一层的对象；在两座塔的每一层上它是严格线序，高一层的每个非空集合都有 $\prec$ 最小元；概括与归纳的公式里可以出现 $\prec$。记所得的理论为 $\mathcal T(\prec)+\mathrm{AC}^+$。它证明每一层都能良序。两层同在第二座塔且层差固定，或一层在第一座塔而另一层在第一座塔或是第二座塔的某个固定层时，它证明选择模式。见证的层号随自变量变化时，“取层号最低、同层中 $\prec$ 最小的见证”是它里面可定义的选择函数。**选择消去。** 若 $\mathcal T(\prec)+\mathrm{AC}^+$ 证明一个只含 $0$、$S$、$+$、$\cdot$ 与自然数量词的句子，或证明 $\Phi$，则 $\mathcal T$ 也证明它。所以条件元定理的前提可以放宽成 $\mathcal T(\prec)+\mathrm{AC}^+\vdash\Phi$ 或 $\mathcal T(\prec)+\mathrm{AC}^+\vdash\Phi_{\mathrm{ar}}$。证明分两步。第一步在理论之外：一个推导只有有限长，但里面第二座塔的层号可以是变元；用紧致性与鸽巢原理把这些层号折叠到某个界 $n$ 以内，推导就落进第二座塔只有层号不超过 $n$ 的各层的片段。这一步不给出 $n$ 的上界。第二步在 $\mathcal T$ 内部：沿一个固定的良序造带类型的可构造层级，凝聚由显式封闭的包直接证出，得到一个满足完整概括、且每层有可定义良序的内模型；构造只用到第二座塔层号不超过 $n+21$ 的各层。只含自然数量词的句子在内模型里外同真；$\Phi$ 也是，因为五个图像在内外都是全函数的图像。[选择消去的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/24cf120f101e1b378d35dbee9598e7458b5ba3a7/experiments/ch39-omega-research/replay/rh-sentence-choice-elimination.md)写出全部引理。[独立复核](https://github.com/the-omega-institute/trureturing-experiments/blob/24cf120f101e1b378d35dbee9598e7458b5ba3a7/experiments/ch39-omega-research/replay/rh-sentence-choice-elimination-review.md)以找错为目的重推了每条引理，没有发现实质错误，指出的八处缺步已经补进证明；它[所附的程序](https://github.com/the-omega-institute/trureturing-experiments/blob/24cf120f101e1b378d35dbee9598e7458b5ba3a7/experiments/ch39-omega-research/replay/rh-sentence-choice-elimination-check/run_all.sh)在有限的小结构上检验折叠、翻译与凝聚的组合部分，不能代替证明。复核还划出一条使用边界。只要 $\mathcal T(\prec)+\mathrm{AC}^+$ 相容，它就没有公式能对一切层号统一地定义第二座塔里一层到另一层的嵌入，其中两层的层号之差是变元。若把这样的嵌入当作新符号加进理论并允许它进入概括与归纳，那么只要各片段相容，新理论就能证明一条 $\mathcal T$ 证不出的算术句，即“各片段全都相容”，它的推导不能换成 $\mathcal T$ 的推导（这一条只有概要）。所以改写经典证明时，不能把层号为变元的第二座塔对象编进同一个有限序列。

塔可以加长（`ARGUED`，手工推导；证明项由两个小类型检查器核对，Lean 草图没有编译）。把层号换成用自然数编码的层记号。哪些数是记号，记号怎样排序，每个记号是底层、后继还是极限，后继记号的前驱是谁，各由一个不加任何公理的 Lean 4 闭项给出；这个零公理系统还要证明每个记号对次序可达（Lean 的 `Acc`），并且 $0$ 是底层，$1$ 是前驱为 $0$ 的后继记号，后继记号的前驱总排在它前面。这样的一组数据称为由零公理系统证明可达的层记号系统，记作 $\mathfrak N$。理论 $T_{\mathfrak N}$ 描述沿 $\mathfrak N$ 的塔：底层是自然数，后继层是前一层对象的全体集合，极限层是一切较低层的对象贴上层号后的并。公理照 $\mathcal T$ 的写法，概括与归纳仍对任意公式成立；另加关于 $\mathfrak N$ 的初等算术事实（都由零公理系统证明），以及沿 $\mathfrak N$ 的超限归纳，也对任意公式成立。$T_{\mathfrak N}$ 不含选择公理。**加长的塔。** 若 $T_{\mathfrak N}\vdash\Phi$ 或 $T_{\mathfrak N}\vdash\Phi_{\mathrm{ar}}$，则同样有类型为 `∀ m, Rψ m = true` 的闭项。$\mathcal T$ 可以翻译进长为 $\omega\cdot2$ 的塔的理论，所以上面的条件元定理是它的特例。

按长度谈论这样的塔，要加一个相容条件（`ARGUED`；这一段关于长度、强度与反例的说法都是手工推导，不在机器核对之内）：记号的次序是线序；有紧邻前元的记号恰是后继记号，它的前驱就是那个紧邻前元；其余的非零记号恰是极限记号。缺了这个条件，长度相同的两套记号可以给出强度不同的理论；即使有这个条件，理论能证明什么仍与记号的写法有关。已经写出的记号系统序型是 $\varepsilon_0$、$\varepsilon_{\varepsilon_0}$ 与 $\Gamma_{\varepsilon_0}$，都满足相容条件；截取它们的前段，就得到从 $2$ 到 $\Gamma_{\varepsilon_0}$ 的每一个长度。可达性不能减弱成“次序确实是良序”：有一套可计算的记号，序型只是 $\omega$，它的理论却证明一条零公理系统证不出的 $\Pi^0_1$ 句子（设零公理系统没有矛盾）。[加长的塔的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/628464106c63c3e89ce311c596fa9fe1f2162542/experiments/ch39-omega-research/replay/rh-sentence-tower-generalization.md)把公式、推导与公理写成零公理 Lean 内部的归纳类型，整条元定理成为一个闭项。[两个小类型检查器](https://github.com/the-omega-institute/trureturing-experiments/blob/628464106c63c3e89ce311c596fa9fe1f2162542/experiments/ch39-omega-research/replay/rh-sentence-tower-generalization-check/run_all.sh)由不同的作者写成，都接受这个闭项：对任意的 $\mathfrak N$ 核对一次，对序型为 $\omega$、$\varepsilon_0$、$\varepsilon_{\varepsilon_0}$、$\Gamma_{\varepsilon_0}$ 的四个具体系统各核对一次，后四次不留任何假设。故意改坏的证明、公理与检查规则全部被发现。从带变元名的推导换成这种内部写法的一步，只有手工证明。两个检查器都不是 Lean 内核；它们实现的内核规则，包括 `Acc` 到 `Type 1` 的大消去与定义的证明无关性，都凭记忆写下，没有对照内核源码。

塔更长时，前提里的选择同样可以消去（`ARGUED`，手工推导，没有机器检查）。$\mathfrak N$ 与 $T_{\mathfrak N}$ 同上，不要求相容条件。给语言添一个二元谓词 $\prec$，要求它良序全体对象（每个可定义的非空类都有最小元），自然数按通常次序排在最前，贴同一层的标签不改变先后，并且可以出现在概括与归纳的公式里；记所得的理论为 $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$。这比两座塔时的逐层良序强，所以下面的结论对只要求逐层良序的前提也成立。**长塔上的选择消去。** 在 $\mathfrak N$ 的全部记号之上接一个极限记号，再接四个后继记号，得到 $\mathfrak N'$，它仍是由零公理系统证明可达的层记号系统。若 $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$ 证明一个只含 $0$、$S$、$+$、$\cdot$ 与自然数量词的句子，或证明 $\Phi$，则不含选择的 $T_{\mathfrak N'}$ 也证明它。代价只是塔顶多出的这五层。证明在 $T_{\mathfrak N'}$ 内部造一个内模型。新接的极限层装得下原来各层的全部对象，它上面的四层装得下这些对象的集合、有序对、二元关系与有限序列，以及满足关系。从空的良序开始，每一步在末尾添上一个还没有的对象：先添自然数，再添已有对象的标签，再添由已有对象可定义的集合；每次都取编码最小的一个，所以不用选择。这样得到的良序两两可以比较，全部这种良序的并仍是这样的良序，因此不能再加长。不能再加长，就是说每个可定义的集合都已经在里面，这正是概括；添加的先后就是所要的 $\prec$。这里不用紧致性，也不用可构造层级的坍缩与凝聚。只含自然数量词的句子与 $\Phi$ 在内模型里外同真，理由与两座塔时相同。[长塔上选择消去的证明](https://github.com/the-omega-institute/trureturing-experiments/blob/628464106c63c3e89ce311c596fa9fe1f2162542/experiments/ch39-omega-research/replay/rh-sentence-long-tower-choice-elimination.md)写出全部引理；独立复核以找错为目的重推了每条引理，没有推翻定理，指出的四处漏写或写错的条件已经改正，改正后的文字没有再经复核。加长的塔还放宽上面的使用边界：层号是变元的对象，只要各层号有一个公共的极限记号作上界，就可以贴上那一层的标签，编进同一个有限序列（这一条只有概要）。与“加长的塔”合起来：$T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$ 证明 $\Phi$ 或 $\Phi_{\mathrm{ar}}$ 时，零公理 Lean 中同样有类型为 `∀ m, Rψ m = true` 的闭项。

经典栈里黎曼猜想的 Lean 证明能不能写进 $\mathcal T(\prec)+\mathrm{AC}^+$，有一组可以逐条检查的充分条件（`ARGUED`，手工推导，没有机器检查；其中关于 Lean 核语言的描述凭记忆写出，没有对照源码）。设一份 Lean 4 证明的结论是 `∀ m, Rψ m = true`，只用 `propext`、`Quot.sound` 与 `Classical.choice` 三条公理。给证明和它用到的声明中每一处 `Type` 指定两座塔里固定的一层，一条声明要用在几个层上就写几份，然后连同层数重新检查类型。要点是：函数类型至少比定义域高一层，也不低于值域；`Type` 自己比指定给它的层高一层；结构体、不相交的并、有限分支的归纳类型与商不另外加高；一族类型若都在第一座塔、层数却没有公共的界，它的和与积就落在第二座塔；命题不论量词约束什么，都算在最低处；两处 `Type` 只有指定的层相同才算相等。**片段判据。** 若有一种指定使全部检查通过，结论与三条公理的陈述直接或间接用到的常量（`Nat`、`Eq`、`Rψ`、`Iff`、`Nonempty`、`Quot` 等）都是标准的，并且核直接求值的自然数函数（如 `Nat.div`）都已证明取通常的值，则 $\mathcal T(\prec)+\mathrm{AC}^+\vdash\Phi$；再由选择消去与条件元定理，零公理的闭项存在。对一份写定的证明，层数上的障碍只有一种：某一处 `Type` 既要装下第二座塔里的类型，又要对抬高层数的构造封闭，例如 $X\mapsto(X\to\mathrm{Prop})$。Lean 的每个 `Type u` 都同时做得到这两件事，两座塔里没有一层做得到。[判据与可靠性证明](https://github.com/the-omega-institute/trureturing-experiments/blob/36d16c0558b0795d00e8161860090ed25de4c8af/experiments/ch39-omega-research/replay/rh-sentence-lean-fragment-criterion.md)写出了全部规则、解释与常见库写法所在的层。还没有任何一份实际的证明过了这套检查，所以经典栈里的证明能不能这样改写，仍然不知道。对冻结的黎曼猜想证明的源码做过一次只读的摸底（`ARGUED`，两位读者的手算；没有运行 Lean，也没有运行这套检查，库里的定义凭记忆）。照源码的写法，上同调与 $p$ 进比较部分用作定义域的大范畴只能放在第二座塔的底层。照原样指定层数，有四处正落在上面这种障碍里，加长塔没有用。四处都可以局部改写，因为源码里实际用到的类型族都有公共的上界，另有几处要随之改动；这些改写都没有写成 Lean。概形的部分在库里，判断不了。[摸底](https://github.com/the-omega-institute/trureturing-experiments/blob/bc7edcdf63415cbffd78e8bccf87e753d6fff50d/experiments/ch39-omega-research/replay/rh-sentence-frozen-proof-level-survey.md)与[复核](https://github.com/the-omega-institute/trureturing-experiments/blob/bc7edcdf63415cbffd78e8bccf87e753d6fff50d/experiments/ch39-omega-research/replay/rh-sentence-frozen-proof-level-survey-review.md)写出了位置、约束与改法。判据里的层还可以放宽成语境中变元的函数（`ARGUED`，手工推导，两位读者；规则在一个玩具检查器上的样例与对照是精确计算；没有运行 Lean）：许可层是若干自然数项的线性式的最大值，许可写出一个层数有限的项自己的层数，并许可“有公共有限界的族”这样的限制类型。放宽以后判据仍然可靠，判据必须拒绝的那些例子照旧被拒绝。在照源码写的骨架上，四处里有三处只加标注就通过，不必改写；连续性引理一处在证明文字不改时仍然标不出来，缺的是一族见证的公共的界，补上它要改动证明，真实源码里至少有两条引理要重证或改陈述。这时陈述都读成“对每个层数有限的环”，库里“有一切小余极限”的实例要换成有界族的版本。这些结论只对骨架成立，不是对源码的检查。[规则、可靠性与四处的重判](https://github.com/the-omega-institute/trureturing-experiments/blob/929addb98e04b8a955d72043d5c1b4a08036a8a2/experiments/ch39-omega-research/replay/rh-sentence-level-functions.md)与[复核](https://github.com/the-omega-institute/trureturing-experiments/blob/929addb98e04b8a955d72043d5c1b4a08036a8a2/experiments/ch39-omega-research/replay/rh-sentence-level-functions-review.md)。

这几条元定理挪动了证明义务，没有履行它。现在没有人给出 $\Phi$ 或 $\Phi_{\mathrm{ar}}$ 在 $\mathcal T$、$\mathcal T(\prec)+\mathrm{AC}^+$、某个 $T_{\mathfrak N}$ 或 $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$ 中的推导：经典栈里黎曼猜想的证明写在带全域层级与选择公理的类型论中，把它改写进 $\mathcal T(\prec)+\mathrm{AC}^+$ 或某个 $T_{\mathfrak N}(\prec)+\mathrm{AC}^{\mathrm{gl}}$ 是另一件没有做的事。改写进前者还要守住上面的使用边界，改写进后者则每个类型族都要有事先写出的记号上界；经典证明做不做得到，除上面的手工摸底外没有人检查过。所附 Lean 代码没有编译，也没有运行 `#print axioms`。所以 [@prob-ou-ch15-three-unclosed-red-lines] 第 1 款仍是 `OPEN`；元定理说明的只是，它可以由这些一阶理论之一中的可证性推出。
