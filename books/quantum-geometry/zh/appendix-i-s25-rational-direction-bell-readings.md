# I.25 分母受限的有理方向贝尔读数的量级与下界 {#sec-appendix-i-25}

本页证明[§38.67.2.2](ch38-s67-canonical-quantum-probabilities-from-64-lagrangian-fibers-malus-chsh-ghz-and-hom.md#sec-ch38-67-2-2)中关于四个有理方向分母不超过 $N$ 时贝尔读数的两条断言：I.25.1 证明平面内亏量 $8 - S_{\max}(N)^2$ 的量级是 $N^{-4+o(1)}$，I.25.2 证明把方向放进任意维数时下界 $\frac{4}{N^4}$ 与取等的 $N \in \{1, 13\}$ 都不变。两节都是手工推导，未形式化，不计入 Lean 验证。

## I.25.1 分母受限的有理方向贝尔读数的量级（`手工推导`） {#sec-appendix-i-25-1}

本节证明[§38.67.2.2](ch38-s67-canonical-quantum-probabilities-from-64-lagrangian-fibers-malus-chsh-ghz-and-hom.md#sec-ch38-67-2-2)所述的量级。记 $S_{\max}(N)$ 为四个平面有理单位方向的分母都不超过 $N$ 时 CHSH 读数的最优值，$q_r$ 为前 $r$ 个奇素数之积（$q_1 = 3$，$q_2 = 15$，$q_3 = 105$，……）。结论：对每个 $r \ge 1$ 有只依赖 $r$ 的常数 $c_r$，使一切 $N \ge 2$ 满足 $8 - S_{\max}(N)^2 \le N^{-4 + 4/(q_r + 1) + c_r/\sqrt{\ln N}}$；于是对每个 $\varepsilon > 0$，$N$ 充分大时 $8 - S_{\max}(N)^2 < N^{-4 + \varepsilon}$，配合那里的下界 $\frac{4}{N^4}$，量级是 $N^{-4 + o(1)}$。那里的公式只用到容易的一半：若 $C = u^2 + v^2$，$\gcd(u, v) = 1$，$u$、$v$ 一奇一偶，而 $C$ 有约数 $D$ 满足 $C/N \le D \le N$，则取 $d = D$、$e = C/D$ 得到一个分母不超过 $N$ 的设定，它的读数满足 $8 - S^2 = 4(u^2 - 2uv - v^2)^2/C^2$。

**佩尔数的轨道。** 记 $\alpha = 1 + \sqrt2$、$\beta = 1 - \sqrt2$，则 $\alpha + \beta = 2$、$\alpha\beta = -1$、$\alpha - \beta = 2\sqrt2$。佩尔数 $P_n = (\alpha^n - \beta^n)/(\alpha - \beta)$ 满足 $P_0 = 0$、$P_1 = 1$、$P_{n+1} = 2P_n + P_{n-1}$：$0, 1, 2, 5, 12, 29, 70, 169, 408, 985, \ldots$。由递推，相邻两项互素且一奇一偶。令 $A_n = (\alpha^n + \beta^n)/2$。因 $\alpha - 1 = \sqrt2 = 1 - \beta$，有 $P_{n+1} - P_n = A_n$；展开得 $A_n^2 - 2P_n^2 = (\alpha\beta)^n = (-1)^n$；又 $1 + \alpha^2 = 2\sqrt2\,\alpha$、$1 + \beta^2 = -2\sqrt2\,\beta$，所以 $8(P_n^2 + P_{n+1}^2) = \alpha^{2n}(1 + \alpha^2) + \beta^{2n}(1 + \beta^2) = 2\sqrt2\,(\alpha^{2n+1} - \beta^{2n+1})$，即 $P_n^2 + P_{n+1}^2 = P_{2n+1}$。于是对奇数 $m = 2n + 1$ 取 $u = P_{n+1}$、$v = P_n$：$C = u^2 + v^2 = P_m$，$u^2 - 2uv - v^2 = (u - v)^2 - 2v^2 = A_n^2 - 2P_n^2 = (-1)^n$。所以只要 $P_m$ 有约数 $D$ 满足 $P_m/N \le D \le N$，就有 $8 - S_{\max}(N)^2 \le 4/P_m^2$。

**分圆因子。** 对 $d \ge 2$ 令 $\Phi_d = \prod (\alpha - \zeta^k \beta)$，乘积取遍 $1 \le k \le d$、$\gcd(k, d) = 1$，$\zeta = e^{2\pi\mathrm{i}/d}$。$\Phi_2 = \alpha + \beta = 2$；$d \ge 3$ 时 $\varphi(d)$ 为偶数，$k$ 与 $d - k$ 的因子互为共轭，所以 $\Phi_d > 0$。交换 $\alpha$ 与 $\beta$ 后每个因子变为 $-\zeta^k(\alpha - \zeta^{-k}\beta)$，而 $\prod_{\gcd(k,d)=1} (-\zeta^k) = (-1)^{\varphi(d)}\zeta^{d\varphi(d)/2} = 1$，所以 $\Phi_d$ 关于 $\alpha$、$\beta$ 对称，是 $\alpha + \beta = 2$ 与 $\alpha\beta = -1$ 的整系数多项式，从而是正整数。把 $\prod_{k=0}^{m-1}(x - \zeta_m^k y) = x^m - y^m$ 的因子按 $k/m$ 的既约分母分组得 $x^m - y^m = \prod_{d \mid m}\Phi_d(x, y)$，而 $\Phi_1(\alpha, \beta) = \alpha - \beta$，所以

$$
P_m = \prod_{d \mid m,\ d > 1} \Phi_d .
$$

大小：$\Phi_d = \alpha^{\varphi(d)}\prod_{\gcd(k,d)=1}(1 - \zeta^k z)$，$z = \beta/\alpha = -(3 - 2\sqrt2)$，$\lvert z\rvert < 0.172$。由 $\prod_{k=0}^{d-1}(1 - \zeta_d^k z) = 1 - z^d$ 作默比乌斯反演得 $\prod_{\gcd(k,d)=1}(1 - \zeta^k z) = \prod_{e \mid d}(1 - z^e)^{\mu(d/e)}$。其中 $e = 1$ 的因子满足 $\lvert\ln\lvert 1 - z\rvert\rvert < 0.16$，$e \ge 2$ 的因子满足 $\lvert\ln\lvert 1 - z^e\rvert\rvert \le \lvert z\rvert^e/(1 - \lvert z\rvert^e) < 1.25\lvert z\rvert^e$，而 $\sum_{e \ge 2}\lvert z\rvert^e < 0.036$，所以对一切 $d \ge 2$ 有 $\lvert\ln\Phi_d - \varphi(d)\ln\alpha\rvert < 0.21$。于是对 $m$ 的任何一组大于 $1$ 的约数 $T$，$D_T := \prod_{d \in T}\Phi_d$ 整除 $P_m$，且 $\bigl\lvert\ln D_T - \ln\alpha\sum_{d \in T}\varphi(d)\bigr\rvert < 0.21\,\lvert T\rvert \le 0.21\,\tau(m)$，$\tau(m)$ 为 $m$ 的约数个数。

**子集和引理。** 设正整数 $x_1, \ldots, x_n$ 按某个次序排列，$T_i = x_1 + \cdots + x_i$，$G = \max\bigl(1, \max_i (x_i - T_{i-1})\bigr)$。则 $[0, T_n]$ 中每个整数与这列数的某个子集和相距不超过 $G/2$。证明：对 $i$ 归纳，前 $i$ 个数的子集和集合含 $0$ 与 $T_i$，相邻两个的间隔不超过 $\max(G_{i-1}, x_i - T_{i-1})$，其中 $G_{i-1}$ 是前 $i - 1$ 个数的对应间隔：新集合是旧集合与它平移 $x_i$ 后的并；$x_i \le T_{i-1}$ 时两部分的范围 $[0, T_{i-1}]$ 与 $[x_i, T_i]$ 相接或重叠，并集中相邻两点之间的开区间不含两部分的任何点，尤其不含 $x_i$ 与 $T_{i-1}$，所以整个落在某一部分的范围内，长度不超过 $G_{i-1}$；$x_i > T_{i-1}$ 时只多出一个长 $x_i - T_{i-1}$ 的间隔。反过来，若一列数的子集和取遍 $[0, T_n]$，把它按不减次序排列后就有 $x_i \le 1 + T_{i-1}$，否则 $T_{i-1} + 1$ 取不到。

**硬币性质。** 多重集 $\{\varphi(d) : d \mid q_r\}$ 的子集和取遍 $[0, q_r]$。对 $r$ 归纳：$r = 1$ 时它是 $\{1, 2\}$。设 $q_r = p_r q_{r-1}$，先用欧几里得的办法：$q_{r-1} + 2$ 是奇数且不被 $3, 5, \ldots, p_{r-1}$ 整除，它的素因子至少是 $p_r$，所以 $p_r \le q_{r-1} + 2$。从 $q_{r-1}$ 到 $q_r$，多重集添上 $(p_r - 1)\varphi(d)$（$d \mid q_{r-1}$）。先列旧元素，它们取遍 $[0, q_{r-1}]$ 且总和为 $\sum_{d \mid q_{r-1}}\varphi(d) = q_{r-1}$；再按 $\varphi(d)$ 不减的次序列新元素，$d_1 = 1$ 在最前。由旧多重集的硬币性质，$\varphi(d_i) \le 1 + \sum_{l < i}\varphi(d_l)$，所以新元素 $(p_r - 1)\varphi(d_i)$ 与此前总和 $q_{r-1} + (p_r - 1)\sum_{l < i}\varphi(d_l)$ 之差不超过 $p_r - 1 - q_{r-1} \le 1$。由引理，新多重集的子集和间隔至多 $1$，即取遍 $[0, q_r]$。

**三段式排列。** 设 $q = q_r$，$j > q$ 是与 $q$ 互素的奇数，$m = qj$。多重集 $M = \{\varphi(d) : d \mid m,\ d > 1\}$ 的总和是 $m - 1$，它的元素是 $\varphi(d)\varphi(j')$（$d \mid q$，$j' \mid j$，$(d, j') \ne (1, 1)$）。这样排列：先是 $\varphi(d)$（$1 < d \mid q$，按不减次序）；再对 $j$ 的每个约数 $j' > 1$ 按 $j'$ 递增依次列出 $\varphi(j')\varphi(d_i)$（$d_i \mid q$，按 $\varphi$ 不减次序，$d_1 = 1$ 在最前）。第一段里元素 $\varphi(d_i)$ 与此前总和之差不超过 $2$，因为此前总和是 $\sum_{1 < l < i}\varphi(d_l) = \sum_{l < i}\varphi(d_l) - 1$。第 $j'$ 段里元素 $\varphi(j')\varphi(d_i)$ 之前至少已列出第一段（总和 $q - 1$）与本段前 $i - 1$ 个元素，所以差不超过 $\varphi(j')\varphi(d_i) - (q - 1) - \varphi(j')\sum_{l < i}\varphi(d_l) \le \varphi(j') - q + 1 \le j - q$。由引理，$[0, m - 1]$ 中每个整数与 $M$ 的某个子集和相距不超过 $(j - q)/2$。

**选 $m$。** 对 $N \ge 2$ 记 $L = \ln N/\ln\alpha$，$\ell(x) = \ln x/\ln\alpha$。因 $P_m = \alpha^m(1 - z^m)/(2\sqrt2)$ 而 $\ell(2\sqrt2) = 1.1797\ldots$，$m \ge 15$ 时 $m - 1.18 < \ell(P_m) < m - 1.17$。取 $j \equiv 1 \pmod{2q}$，$j > 1$，于是 $j \ge 2q + 1$ 为奇数且与 $q$ 互素，$m = qj \ge 15$，$\tau(m) = 2^r\tau(j) \le 2^{r+1}\sqrt{j}$。令 $t = \ell(P_m)/2$，由上段取子集 $T$ 使 $\bigl\lvert\sum_{d \in T}\varphi(d) - t\bigr\rvert \le (j - q)/2 + 1/2$，则 $\lvert\ell(D_T) - t\rvert \le (j - q)/2 + 1/2 + 0.21 \cdot 2^{r+1}\sqrt{j}/\ln\alpha < (j - q + 1)/2 + 2^{r-1}\sqrt{j} =: G'$。若

$$
(q + 1)\,j + 2^r\sqrt{j} \;\le\; 2L + q + 0.17, \tag{I.25.1}
$$

则 $m \le 2L + 1.17 - 2G'$，从而 $L - t > L - (m - 1.17)/2 \ge G'$，于是 $\ell(P_m) - L = 2t - L \le t - G' < \ell(D_T) < t + G' \le L$：约数 $D = D_T$ 满足 $P_m/N \le D \le N$，所以 $8 - S_{\max}(N)^2 \le 4/P_m^2 < 33\,\alpha^{-2qj}$（$P_m > \alpha^m/(2\sqrt2)$ 对奇数 $m$ 成立）。

**收尾。** (I.25.1) 的左边随 $j$ 递增，设 $x^*$ 是它与右边相等的实数解。$N$ 充分大时 $x^* \ge 2q + 1$，取满足 (I.25.1) 的最大的 $j \equiv 1 \pmod{2q}$，它大于 $x^* - 2q$。又 $x^* \le L$（$L \ge 2$ 时），故 $(q + 1)x^* \ge 2L - 2^r\sqrt{L}$，$2qx^* \ge \frac{4qL}{q + 1} - 2^{r+1}\sqrt{L}$，而 $\alpha^{L} = N$，所以

$$
8 - S_{\max}(N)^2 \;<\; 33\,\alpha^{4q^2}\,\alpha^{-2qx^*} \;\le\; 33\,\alpha^{4q^2}\, N^{-4 + 4/(q + 1)}\,\alpha^{2^{r+1}\sqrt{L}} \;\le\; 33\,\alpha^{4q^2}\, N^{-4 + 4/(q + 1)}\,e^{2^{r+1}\sqrt{\ln N}} ,
$$

末步用了 $\ln\alpha < 1$。$N$ 不够大的情形只有有限多个，对它们用 $8 - S_{\max}(N)^2 \le 8$ 补足常数，便得到对一切 $N \ge 2$ 成立的 $c_r$。给定 $\varepsilon > 0$，取 $r$ 使 $4/(q_r + 1) \le \varepsilon/3$，则 $N$ 充分大时 $c_r/\sqrt{\ln N} \le \varepsilon/3$，即 $8 - S_{\max}(N)^2 \le N^{-4 + 2\varepsilon/3} < N^{-4 + \varepsilon}$。证毕。

## I.25.2 任意维数的有理方向贝尔读数的下界（`手工推导`） {#sec-appendix-i-25-2}

本节证明[§38.67.2.2](ch38-s67-canonical-quantum-probabilities-from-64-lagrangian-fibers-malus-chsh-ghz-and-hom.md#sec-ch38-67-2-2)所述与维数无关的下界：分母都不超过 $N$ 的有理单位向量 $a_0, a_1, b_0, b_1 \in \mathbb{R}^n$ 满足 $8 - S^2 \ge 4/N^4$，其中 $S = a_0 \cdot b_0 + a_0 \cdot b_1 + a_1 \cdot b_0 - a_1 \cdot b_1$，等号只在 $N \in \{1, 13\}$ 出现。记 $G$ 为矩阵 $(a_i \cdot b_j)_{i, j}$，分母记作 $d_{a_0}, d_{a_1}, d_{b_0}, d_{b_1}$。

**引理。** 对任意单位向量 $S^2 \le 4 + 4\lvert\det G\rvert$。令 $w = b_0 + b_1$、$u = b_0 - b_1$，则 $w \cdot u = 0$ 且 $\lvert w\rvert^2 + \lvert u\rvert^2 = 4$，可写 $\lvert w\rvert = 2\cos t$、$\lvert u\rvert = 2\sin t$，$0 \le t \le \pi/2$。若 $w = 0$ 或 $u = 0$，则 $b_1 = \mp b_0$，$S = 2a_1 \cdot b_0$ 或 $2a_0 \cdot b_0$，$S^2 \le 4$。否则取单位向量 $\hat w = w/\lvert w\rvert$、$\hat u = u/\lvert u\rvert$，令 $p_i = a_i \cdot \hat w$、$q_i = a_i \cdot \hat u$，则 $p_i^2 + q_i^2 \le 1$。由 $b_0 = (w + u)/2$、$b_1 = (w - u)/2$ 得 $a_i \cdot b_0 = p_i\cos t + q_i\sin t$、$a_i \cdot b_1 = p_i\cos t - q_i\sin t$，于是 $S = a_0 \cdot w + a_1 \cdot u = 2(p_0\cos t + q_1\sin t)$，$\det G = \sin 2t\,(q_0 p_1 - p_0 q_1)$。因此

$$
\frac{S^2}{4} = p_0^2\cos^2 t + q_1^2\sin^2 t + p_0 q_1\sin 2t \le 1 - (q_0^2\cos^2 t + p_1^2\sin^2 t) + p_0 q_1\sin 2t \le 1 + \sin 2t\,(\lvert p_0 q_1\rvert - \lvert p_1 q_0\rvert) \le 1 + \lvert\det G\rvert ,
$$

第一步用 $p_0^2 \le 1 - q_0^2$、$q_1^2 \le 1 - p_1^2$，第二步用 $q_0^2\cos^2 t + p_1^2\sin^2 t \ge \lvert q_0 p_1\rvert\sin 2t$，末步用三角不等式 $\lvert p_0 q_1\rvert \le \lvert p_1 q_0\rvert + \lvert p_0 q_1 - p_1 q_0\rvert$。取等迫使 $p_0^2 + q_0^2 = p_1^2 + q_1^2 = 1$，即 $a_0, a_1$ 落在 $b_0, b_1$ 张成的平面内。又由柯西—施瓦茨不等式 $\lvert\det G\rvert \le \lvert p_0 q_1\rvert + \lvert p_1 q_0\rvert \le 1$。

**定理的证明。** $a_i \cdot b_j$ 的分母整除 $d_{a_i} d_{b_j}$，所以 $\det G = k/D$，$D = d_{a_0} d_{a_1} d_{b_0} d_{b_1} \le N^4$，$k$ 为整数。若 $\lvert\det G\rvert < 1$，则 $\lvert k\rvert \le D - 1$，由引理 $8 - S^2 \ge 4(1 - \lvert\det G\rvert) \ge 4/D \ge 4/N^4$。若 $\lvert\det G\rvert = 1$，则因 $\sin 2t \le 1$ 与 $\lvert p_0 q_1 - p_1 q_0\rvert \le 1$，必有 $\sin 2t = 1$ 与 $\lvert p_0 q_1 - p_1 q_0\rvert = 1$：前者给出 $b_0 \perp b_1$，后者使引理末尾那条柯西—施瓦茨估计处处取等，给出 $p_0^2 + q_0^2 = p_1^2 + q_1^2 = 1$ 与 $(p_0, q_0) \perp (p_1, q_1)$，即四个方向共面且 $a_0 \perp a_1$。这时 $G$ 的两行是 $a_0, a_1$ 在标准正交基 $b_0, b_1$ 下的坐标，$G$ 是有理正交矩阵：旋转 $\frac1C\begin{pmatrix} p & -q \\ q & p \end{pmatrix}$ 给出 $S = 0$；反射 $\frac1C\begin{pmatrix} p & q \\ q & -p \end{pmatrix}$（$p^2 + q^2 = C^2$，$\gcd(p, q) = 1$，于是 $p, q, C$ 两两互素）给出 $S = 2(p + q)/C$ 与 $8 - S^2 = 4(p - q)^2/C^2 \ge 4/C^2$，而 $p/C = a_0 \cdot b_0$ 已是既约分数，$C \mid d_{a_0} d_{b_0} \le N^2$。两种情形都得 $8 - S^2 \ge 4/N^4$。若等号成立，则有理数 $S$ 满足 $S^2 = 4(2N^4 - 1)/N^4$，$2N^4 - 1 = (SN^2/2)^2$ 是整数的平方，由 §38.67.2.2 引用的 Ljunggren 方程 $X^2 + 1 = 2N^4$ 的解集得 $N \in \{1, 13\}$；$N = 13$ 时平面三元组 $(119, 120, 169)$ 确实取到等号。
