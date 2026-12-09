# Finite jets and the boundary of global simplicity {#sec-appm-finite-jets-and-simplicity}

[Nyman multiplicity sampling](appendix-m-nyman-multiplicity-sampling.md) recovers weights from sufficiently many exact readings when a multiplicity bound is given. Without a prior restriction on the whole spectrum, finite information meets another boundary: even exact preservation of any prescribed finite Taylor data and of every zero and its multiplicity in a disk permits a multiple zero far away. The following is a complete manual derivation, not separately checked in Lean. It identifies insufficient information in an analytic model; the actual arithmetic function carries additional constraints.

## What is preserved and what changes {#sec-appm-finite-jets-statement}

Consider the real even entire function

$$
F(z)=C\prod_{j\ge1}(1-u_jz^2)^{m_j},\qquad
C\in\mathbb R\setminus\{0\},\quad u_j>0,\quad
m_j\in\mathbb Z_{\ge1},\quad \sum_jm_ju_j<\infty,
$$

with infinitely many distinct $u_j$. Weighted summability gives locally uniform convergence of the product, with zeros exactly $\pm u_j^{-1/2}$ of multiplicity $m_j$. It does not by itself imply entire order one.

Fix $R\ge0$, an integer $N\ge0$ and $M\ge2$. We construct functions $F_n$ in the same class such that $F_n\to F$ locally uniformly, $F_n^{(k)}(0)=F^{(k)}(0)$ for every $0\le k\le N$, and their zeros and multiplicities in $|z|\le R$ agree exactly. Meanwhile $F_n$ has zeros of exact multiplicity $M$ at $\pm T_n$, where $T_n\to\infty$. All zeros remain real; if the base has only simple zeros, every zero of $F_n$ except the inserted pair is simple. A specified finite positive order of the base is preserved.

## A finite polynomial compensates the jet exactly {#sec-appm-finite-jets-compensator}

Set $q=\max\{1,\lceil N/2\rceil\}$. Select $q$ distinct parameters whose zeros lie outside the disk, relabel them $u_1,\ldots,u_q$, and put

$$
P_0(w)=\prod_{i=1}^q(1-u_iw)=\sum_{j=0}^qa_jw^j,
\qquad H(z)=F(z)/P_0(z^2).
$$

The quotient denotes the entire function obtained by cancelling one copy of each selected factor. The roots $b_i=1/u_i$ of $P_0$ are distinct positive numbers greater than $R^2$. Choose disjoint closed intervals $[\ell_i,r_i]\subset(R^2,\infty)$ around them with $P_0(\ell_i)P_0(r_i)<0$ and with no squared zero of $H$ inside except possibly the remaining copies at $b_i$. The absence of finite zero accumulation permits this choice. If the base is simple, $H$ has no zero in these intervals.

For real $\epsilon$ define the finite polynomial

$$
P_\epsilon(w)=\sum_{n=0}^qw^n
 \sum_{j=0}^na_j\binom{M+n-j-1}{n-j}\epsilon^{n-j}.
$$

It is the truncation through degree $q$ of the formal series $P_0(w)(1-\epsilon w)^{-M}$. Multiplying $M$ geometric series gives the degree-$h$ coefficient $\binom{M+h-1}{h}$. Multiplication back by $(1-\epsilon w)^M$ therefore cancels every coefficient through degree $q$ exactly. Some polynomial $Q_\epsilon$ satisfies

$$
(1-\epsilon w)^MP_\epsilon(w)-P_0(w)
=w^{q+1}Q_\epsilon(w).
$$

Define

$$
\begin{aligned}
F_\epsilon(z)&=H(z)P_\epsilon(z^2)(1-\epsilon z^2)^M,\\
F_\epsilon(z)-F(z)&=z^{2q+2}H(z)Q_\epsilon(z^2).
\end{aligned}
$$

The last identity is an entire-function identity, so derivatives at zero agree through order $2q+1$, including the requested $N$-jet. This step has no approximation error.

As $\epsilon\to0$, the coefficients of $P_\epsilon$ tend to those of $P_0$. For sufficiently small $|\epsilon|$, the nonzero signs at all interval endpoints persist. The intermediate value theorem supplies a root in each interval. Since $\deg P_\epsilon\le q$, these $q$ distinct real roots exhaust the degree: every root is simple and there are no other complex roots. Since $P_\epsilon(0)=1$, it has the form $\prod_i(1-v_i(\epsilon)w)$ with $v_i(\epsilon)>0$. Repeating the argument in arbitrarily smaller fixed isolating intervals gives $v_i(\epsilon)\to u_i$.

Choose $B$ greater than every $r_i$, restrict further to $0<\epsilon<1/B$, and avoid the countable set $\{u_j:j\ge1\}$. Then $\epsilon^{-1}$ exceeds every replacement root, $H(\pm\epsilon^{-1/2})\ne0$, and $P_\epsilon(\epsilon^{-1})\ne0$. The two zeros of $1-\epsilon z^2$ are simple, so $F_\epsilon$ has exact multiplicity $M$ at each of $\pm\epsilon^{-1/2}$. Choose such $\epsilon_n\downarrow0$ and set $T_n=\epsilon_n^{-1/2}$.

All new or moved zeros lie outside the disk. The modified factors are nonzero inside, so the original zeros and multiplicities there are unchanged. Only finitely many factors change, preserving weighted summability. The fixed function $H$, coefficient convergence and $(1-\epsilon z^2)^M\to1$ give local uniform convergence throughout the plane, including compact sets containing the old anchors. If the base is simple, $H$ has no zeros in the replacement intervals, so no further collisions occur.

Removing and multiplying finitely many factors also preserves finite positive order. On sufficiently large circles, a fixed polynomial's modulus is bounded above and below by positive constants times its leading power, so these operations change the logarithm of maximum modulus by only $O(\log r)$. Counting positive zeros with multiplicity, the old and new counts differ by at most $q+M$ at every height, and by exactly $M$ above all changed locations. Thus a leading asymptotic equivalence with diverging main term, and a counting asymptotic error class with diverging error scale, are preserved. The original sharp numerical error constant need not be preserved.

## Two strict positivity properties allow multiple zeros {#sec-appm-finite-jets-positivity}

For $z$ in the upper half-plane define $h_F(z)=-F'(z)/F(z)$. The logarithmic derivative must sum opposite zeros in pairs:

$$
\begin{aligned}
h_F(z)&=\sum_j\frac{2m_ju_jz}{1-u_jz^2},\\
K_F(z,w)&=\frac{h_F(z)-\overline{h_F(w)}}{z-\overline w}
=\sum_jm_j\sum_{\sigma\in\{-1,1\}}
 \frac1{(\sigma u_j^{-1/2}-z)(\sigma u_j^{-1/2}-\overline w)}.
\end{aligned}
$$

The paired logarithmic derivative converges locally uniformly away from the real zeros. The kernel series converges absolutely because its tail terms are bounded by a constant times $m_ju_j$. At distinct upper-half-plane nodes $z_1,\ldots,z_d$, the quadratic form is

$$
\sum_{i,k}c_i\overline{c_k}K_F(z_i,z_k)
=\sum_jm_j\sum_{\sigma\in\{-1,1\}}
 \left|\sum_i\frac{c_i}{\sigma u_j^{-1/2}-z_i}\right|^2.
$$

If it vanishes, the rational function $\sum_i c_i/(x-z_i)$ vanishes at infinitely many distinct real points. Its numerator after clearing denominators has degree at most $d-1$ and must vanish identically. Evaluating the cleared identity at each $z_i$ gives every $c_i=0$. Every such finite kernel matrix is therefore strictly positive definite. Finite factor changes retain infinite support, so the same proof applies to $F_n$. Strict positivity requires positive atom masses and sufficient support, without requiring all masses to be one.

For any fixed $a>0$, put $E_a(z)=F(z+ia)$ and $E_a^\#(z)=\overline{E_a(\overline z)}=F(z-ia)$. For $z=x+iy$ with $y>0$ and each real zero $\lambda$,

$$
|z+ia-\lambda|^2-|z-ia-\lambda|^2=4ay>0.
$$

The numerator $F(z+ia)$ is nonzero. If $F(z-ia)=0$, the strict inequality follows immediately. Otherwise every root factor in the ratio of absolute paired products is greater than one. Retaining any single factor gives a fixed lower bound strictly greater than one for all sufficiently long partial products. Product convergence gives a finite nonzero limit for the ratio. Hence

$$
|E_a(z)|>|E_a^\#(z)|\qquad(\operatorname{Im}z>0).
$$

Positive integer powers preserve this inequality, so it also holds for every $F_n$, however large the inserted $M$ is. This is the strict Hermite–Biehler inequality for a shifted function, rather than a simplicity condition for the unshifted function.

## An explicit base and the arithmetic boundary {#sec-appm-finite-jets-arithmetic-boundary}

Take $F(z)=\sin(\pi z)/(\pi z)$ with removable value one at zero. The [paired sine product](https://dlmf.nist.gov/4.22.E1) gives $u_j=1/j^2$ and $m_j=1$, so the base has order one and only simple zeros. Select integer anchors beyond the disk, take half-integers $T_n\to\infty$ and put $\epsilon_n=T_n^{-2}$, using the tail that satisfies the smallness conditions above. The inserted points never coincide with the original integer zeros. All coefficients of $P_\epsilon$ are rational, and finite rational arithmetic checks the jet identity directly.

For $\Xi(z)=\xi(1/2+iz)$, the [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies real-zero localization; its classical paired product supplies this analytic class without assuming simplicity. The construction also preserves its prescribed finite jet and compact zero divisor. It does not preserve its Dirichlet series, Euler product, complete arithmetic explicit formula or identity as the same arithmetic function. It proves no multiple zero of the actual $\Xi$ and does not refute simplicity methods that use those additional arithmetic structures.

A finite jet, complete zero data in a fixed disk, real-zero localization, finite positive order, both strict positivity properties and leading counting asymptotics can jointly permit remote multiple zeros. This differs from finite trace recovery with a known degree bound, and from a full analytic germ: agreement of every Taylor coefficient forces equality of the entire functions. The control at all heights required by the [Burnol–Li defect](appendix-m.md#rem-appm-burnol-li-multiplicity-penalty) remains additional global information.

