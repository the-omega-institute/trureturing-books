# C.13 第一条红线的规范句子与纯有理证书 {#sec-ou-appc-red-line-one-rational}

[@prob-ou-ch15-three-unclosed-red-lines] 的第一条红线要求在 `axioms = []` 的库里陈述并证明一条与经典黎曼猜想同强度的纯算术句子。[第 15.5.4 节](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#ou-arbitrary-prime-rank-rational-bound)给出了对任意素数秩成立的有理除数和界，[附录 C.1](appendix-c.md#sec-ou-appc-robin-explicit-precision) 给出了 Robin 判官的预定成功索引。本节补上四件事：一条只含自然数的规范句子，它在经典栈里与黎曼猜想互推；它对全部狄利克雷 $L$ 函数的推广，连同推广所需的、对一切模一致的等差数列显式界；任意素数秩界的更小常数与一把不含常数的素数阶乘尺；有界素数秩时不含实数的 Robin 型句子及其有限证书。四者都是手工推导（`ARGUED`）加精确复算或区间复算（`CERT`），都还没有进入零公理库。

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

**手工推导（`ARGUED`）。** 记 $\psi(m)=\log\operatorname{lcm}(1,\dots,m)$。把 $R_\psi(m)$ 两边除以 $(2E)!$，右端是 $e^E$ 的幂级数的前 $2E+1$ 项之和，小于 $e^E$。所以 $R_\psi(m)$ 推出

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

所以 $\sum_{j\le2E}E^j/j!>e^E/2\ge\operatorname{lcm}(1,\dots,m)$，即 $R_\psi(m)$。余下的 $1\le m<5000$ 是有限的整数检查。右端求和中 $j=E$ 的一项是 $E^E(2E)!/E!$，而由 $(1+1/E)^E\ge2$ 归纳得 $E!\cdot2^{E-1}\le E^E$，所以只要 $\operatorname{lcm}(1,\dots,m)\le2^{E(m)-1}$ 就有 $R_\psi(m)$。这一整数不等式对 $1\le m\le6000$ 逐个验证成立；$1\le m\le200$ 另按原式逐项判定，全部成立。

在经典栈里临界线定理已经冻结，规范句子因此是定理，上面第二段就是它的证明。第一段说明它没有丢掉内容：在零公理库里证明这条句子，再搬回经典栈，就重新得到黎曼猜想。这条句子不涉及 Robin 不等式的锐常数 $e^\gamma$，逐点的 Robin 陈述仍由[附录 C.1 的判官](appendix-c.md#sec-ou-appc-robin-explicit-precision)承担；它也不涉及狄利克雷 $L$ 函数，后者由下一小节的句子承担。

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

在经典栈里，$S_{\mathrm{GRH}}$ 因此是定理，它的依据是冻结的临界线定理、C.13.3 的手工推导和那里列出的文献输入；反方向说明它与 [@thm-ou-ch03-imported-rh] 的狄利克雷部分同强度。$\zeta$ 的两步在所钉提交里各有冻结声明（C.13.1 引的 Schoenfeld 型界，以及[积分显式公式](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula)）；等差数列的显式界与特征版本的偏离定理都没有，所以这里两个方向都停在 `ARGUED`。`CERT` 复算程序用区间算术核对有限段上的 $D_1\ge m$ 与 $\psi(m)\le D_1$，以及本小节、下一小节用到的全部数值常数。[复算程序](../assets/dirichlet-grh-sentence-certificate.py)

## C.13.3 GRH 下对一切模一致的等差数列显式界 {#ou-explicit-grh-progression-bound}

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

$\lambda_2$、$c_n$、$I$、五个系数和 $X_0$ 处的三个数由上一小节的复算程序用区间算术给出。同类的显式界见[第 3 章引用的 Ernvall-Hytönen 与 Palojärvi 的论文](ch03-s04-s06-periodic-probes-and-rotation-axes.md)（文献结果，未在本书形式化）；这里另行推导，是因为句子需要一条对一切 $q\ge1$ 成立、常数自带出处的界。常数 $19/25$ 远非最优：对 $1\le q\le13$ 与 $q=30,210,2310$，在 $65280\le x\le10^7$ 上逐个跳点计算（`NUM`），$\lvert\psi(x;q,a)-x/\varphi(q)\rvert/(\sqrt x\log^2(qx))$ 的最大值约为 $0.0051$，出现在 $q=3$、$a=1$、$x$ 从左侧趋近 $69991$ 处。[原始算例](https://github.com/the-omega-institute/trureturing-books/issues/6877#issuecomment-7388955953)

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

$A_j$ 随 $j$ 严格递减。经典分析给出 $h_j\to\log2$，所以这一族乘法常数的下确界是 $2\log2\approx1.3863$，没有哪个 $j$ 取到它。另一方面，[`gronwall_envelopes`](lean:D5/S3/Weil/GronwallLowerEnvelope.gronwall_envelopes) 说明对任意 $\varepsilon>0$ 都有任意大的 $n$ 满足 $\sigma_1(n)\ge(1-\varepsilon)e^\gamma n\log\log n$，而 $\log\log n\ge L\log2+\log\log2$。因此任何对全部 $n$ 成立的界 $\sigma_1(n)/n\le aL+b$ 都必须有 $a\ge e^\gamma\log2\approx1.2345$。这一平均法的下确界与这个下界之间还差因子 $2/e^\gamma\approx1.123$。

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

`CERT` 复算程序只用整数。它把 $K/(K-y)$ 乘以 $2^{64}$ 后取整，再连续平方十次得到 $K=2^{10}$ 次幂，每次平方后除以 $2^{64}$ 并取整。各步都向上取整，得到 $U_K$ 的上界；都向下取整，得到下界。一对 $(H,N)$ 通过检验只凭上界认定，一个整数是反例只凭下界认定，没有一处两种界都下不了结论。[复算程序](../assets/bounded-rank-robin-certificate.py) 记

$$
n_0=2^8\cdot3^4\cdot5^3\cdot7^2\cdot11^2\cdot13\cdot17\cdots83=1776726809977614383898695466902433312000,
$$

其中 $13$ 到 $83$ 的 $18$ 个素数各出现一次。结果有四条。

1. 秩不超过 $23$ 的压缩形反例只出现在秩 $1$ 至 $4$（共 $22$ 个）与秩 $23$（$3$ 个）。
2. 秩 $1$ 至 $4$ 的反例共 $29$ 个，最大的是 $5040$，其中也有 $2520$，与这两个数是 Robin 不等式的例外一致。所以 $T_{22}(177/100,1024)$ 成立。
3. 秩 $23$ 的反例恰有三个：$n_0$、$\tfrac32n_0$ 与 $3n_0$。三者的 $U_K(U_K(y))/n$ 依次约为 $1.0772$、$1.0046$、$1.1598$。所以 $T_{23}(177/100,1024)$ 不成立。
4. $5040<n<n_0$ 的整数都不是反例，不论它有多少个素因子。前 $27$ 个素数之积大于 $n_0$，所以 $n<n_0$ 推出 $\omega(n)\le26$；对秩不超过 $26$ 且 $n\le n_0$ 的整数重做上面两步，只剩不超过 $5040$ 的 $29$ 个反例与 $n_0$ 本身。

这四条另由一份独立编写的同法程序复算，结果相同。把整数舍入换成 $192$ 位球算术，同一棵搜索树给出相同的结果，对 $n_0$ 还用不经舍入的整数幂确认了 $U_K(U_K(y))>n_0$。$T_{22}$ 成立与秩 $23$ 的三个反例还由一套不经压缩、方法不同的程序得到。$\omega(n)\le11$ 的部分另按素因子集合直接枚举过，共判定 $6079034$ 个 $n>5040$ 的整数。[各套程序的复算记录](https://github.com/the-omega-institute/trureturing-books/issues/6839)

经典栈里已有 [`robin_of_card_primeFactors_le_eight`](lean:D5/S3/Arith/Robin/FewDistinctPrimes.robin_of_card_primeFactors_le_eight)，它给出 $\omega(n)\le8$ 时的 Robin 不等式。$T_{22}$ 在更大的范围内给出不含实数的加强陈述。由上面的经典推理，$\omega(n)\le22$ 且 $n>5040$ 时 $\sigma_1(n)\le\tfrac{177}{100}n\log\log n$，对 $5040<n<n_0$ 的全部整数也是如此。证明只用有限几何和、$U_K$ 的单调性与有限多次比较，不经过黎曼猜想。

句子在 $n_0$ 处失败，不是因为这个不等式吃紧：$\sigma_1(n_0)/(n_0\log\log n_0)\approx1.7493<g$。损失来自 $K$ 有限。在 $n_0$ 处 $y\approx4.4513$，$e^{y}\approx85.73$，而 $u=U_K(y)\approx86.57$；外层 $\log U_K(u)=u+u^2/(2K)+\cdots$ 又比 $u$ 多出约 $3.88$。合起来 $\log U_K(U_K(y))\approx90.45$，越过了 $\log n_0\approx90.38$。同一程序在 $K=512$ 与 $K=2048$ 时给出的最大成立秩分别是 $14$ 与 $29$。对任何固定的 $K$，句子都不可能对所有 $k$ 成立：三条合起来要求 $e^y\le U_K(y)<K$，而 $\sigma_1(n)/n$ 无界。固定 $g<e^\gamma$ 时，不论怎样随 $k$ 增大 $K$，句子也不可能对所有 $k$ 成立，否则与上面引用的 Gronwall 下包络矛盾。所以要让 $k$ 无界增长，必须同时增大 $K$ 并让 $g$ 趋近 $e^\gamma$。

这几项结果把第一条红线的义务分成两层。$T_{22}$ 的证明是有限的：压缩引理之外只有 $196573$ 次整数比较，每次比较至多做四十次平方和四次除法。把它写进零公理库，还缺除数和的定义与积性、素因子分解、压缩引理、“向上取整的平方仍是上界”这一条，以及两步搜索不漏整数的证明；这些都还没有写。[库内缺口清单](https://github.com/the-omega-institute/trureturing-books/issues/6838#issuecomment-7385409551)规范句子则与黎曼猜想同强度：在 `axioms = []` 下证明它，等于给出一个不经过选择公理与实数连续统的证明，这仍是 [@prob-ou-ch15-three-unclosed-red-lines] 中的 `OPEN` 项。
