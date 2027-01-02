# I.23 How Many Separations Identify a Source Whose Exponents Are Unknown {#sec-appendix-i-23}

This page proves the statements of [§39.2](ch39-s25-axiom-omega-five-tier-deduction-cascade.md#rem-ch39-dipole-source-identification) of Chapter 39 about a spin dipole source of which only the number of nonconstant terms is known. I.23.1 states them, I.23.2 to I.23.5 treat signed sources, and I.23.6 treats sources that are nonnegative on the spectrum. Everything here is a `manual derivation`.

## I.23.1 The Statements {#sec-appendix-i-23-1}

Let $0 < \gamma_1 < \gamma_2 < \cdots \to \infty$ be the spectral points, each listed once, with weights $p_j > 0$ and $\sum_j p_j = 1$. Put $t_j = \gamma_j^2$ and $q(s) = \bigl(1 + s + \frac{s^2}{3}\bigr)e^{-s}$. For a polynomial $f$ and a separation $x > 0$ let

$$
Lf(x) = \sum_j p_j\,f(t_j)\,q(x\gamma_j).
$$

The series and all its derivatives in $x$ converge uniformly on $x \ge x_0$ for every $x_0 > 0$, because $q$ decays exponentially. The exact signed reading of a source $P$ at separation $x$ is $1 - L(P^2)(x)$.

For $e \ge 1$ let $\mathcal{P}_e$ be the set of all $P(t) = 1 + \sum_{r\in E}a_rt^r$ with real $a_r$, where $E$ is any set of at most $e$ positive integers. The set $E$ is not known. A set of separations **identifies** $\mathcal{P}_e$ if two sources in $\mathcal{P}_e$ that have equal readings at all its points are the same polynomial. For every spectrum as above and every $e \ge 1$ the following holds.

1. Any $4e-1$ distinct separations identify $\mathcal{P}_e$, and some set of $4e-2$ distinct separations does not.
2. No set of $2e$ separations identifies $\mathcal{P}_e$. Two sources with equal readings exist even if the exponents of one must be taken from $r_1, \ldots, r_e$ and those of the other from $s_1, \ldots, s_e$, for any prescribed $r_1 < s_1 < r_2 < s_2 < \cdots < r_e < s_e$. With the exponents $1, 2, \ldots, 2e$ both have degree at most $2e$.
3. Almost every choice of $2e+1$ separations identifies $\mathcal{P}_e$. The exceptions form a set of Lebesgue measure zero in $(0,\infty)^{2e+1}$.
4. Let $\mathcal{P}_e^+$ be the set of those $P \in \mathcal{P}_e$ with $P(t_j) \ge 0$ for all $j$. Any $2e$ distinct separations identify $\mathcal{P}_e^+$, and no $2e-1$ do, even if all coefficients are required to be positive.

For $e = 1$ both $4e-1$ and $2e+1$ equal $3$, so any three separations identify one unknown term and no two do. For $e \ge 2$ the two numbers differ, and it matters whether the separations may be chosen.

## I.23.2 Counting Zeros, and Why Any $4e-1$ Separations Suffice {#sec-appendix-i-23-2}

The number of sign changes of a finite or infinite real sequence is counted after its zeros have been dropped. Two rules are used.

- **Zero rule** (proved in §39.2). If $c_1, c_2, \ldots$ are real, not all zero, with $V < \infty$ sign changes, and $\sum_j\lvert c_j\rvert e^{-x\gamma_j}$ converges for every $x > 0$, then $\sum_j c_jq(x\gamma_j)$ has at most $V$ zeros $x > 0$, counted with multiplicity.
- **Descartes' rule.** A nonzero polynomial has at most as many positive roots, counted with multiplicity, as its sequence of coefficients has sign changes. Write $V(A)$ for that number.

Let $P = 1 + p$ and $Q = 1 + \tilde p$ be different sources in $\mathcal{P}_e$. Put $A = P - Q = p - \tilde p$, $B = P + Q = 2 + p + \tilde p$ and $D = P^2 - Q^2 = AB$. The readings agree at $x$ exactly when $LD(x) = 0$. Neither $A$ nor $B$ is the zero polynomial, so $D(t_j) \ne 0$ for all but finitely many $j$. Between two spectral points where $D$ has opposite signs lies a root of $D$ of odd multiplicity. Hence

$$
\text{the number of zeros of } LD \text{ on } (0,\infty)\text{, counted with multiplicity, is at most } V(A) + V(B). \tag{1}
$$

Let $n \ge 1$ be the number of different exponents that occur in $p$ or in $\tilde p$. If $n \le 2e-1$, then $V(A) \le n-1$ and $V(B) \le n$, and the sum is at most $4e-3$. If $n = 2e$, then $p$ and $\tilde p$ have $e$ terms each and no common exponent. List the $2e$ exponents in increasing order. Somewhere two neighbours belong to different sources. Let $a$ and $b$ be the coefficients of $p$ and $\tilde p$ there. In $A$ they appear as $a$ and $-b$, in $B$ as $a$ and $b$, so exactly one of the two polynomials changes sign at this place. Each of the other $2e-2$ pairs of neighbours contributes at most $1$ to $V(A)$ and at most $1$ to $V(B)$, and the step from the constant term $2$ of $B$ to its next term contributes at most $1$. Therefore

$$
V(A) + V(B) \le 1 + 2(2e-2) + 1 = 4e-2 .
$$

By (1) two different sources never have equal readings at $4e-1$ separations.

## I.23.3 Two Sources That Agree at $4e-2$ Separations {#sec-appendix-i-23-3}

**Two polynomials.** Let $f$ be a polynomial of degree $e-1$ with the simple roots $t_3, t_5, \ldots, t_{2e-1}$ and $f(t_1) < 0$, and let $h$ be a polynomial of degree $e-1$ with the simple roots $t_{2e+2}, t_{2e+4}, \ldots, t_{4e-2}$. For $e = 1$ both are nonzero constants. All roots are positive, so all $e$ coefficients of $f$ and of $h$ are different from zero. Choose $T$ with $t_{2e} < T < t_{2e+1}$ and put $g(t) = (t/T)^sh(t)$ with an integer $s \ge e$. As $s \to \infty$, $g$ tends to $0$ at $t_1, \ldots, t_{2e}$, and $\lvert g\rvert$ tends to infinity at $t_{2e+1}, t_{2e+3}, \ldots, t_{4e-1}$. For a suitable $s$ this gives

- $\lvert g\rvert < \lvert f\rvert$ at $t_1$ and at $t_2, t_4, \ldots, t_{2e}$, and $f = 0 \ne g$ at $t_3, t_5, \ldots, t_{2e-1}$;
- $\lvert g\rvert > \lvert f\rvert$ at $t_{2e+1}, t_{2e+3}, \ldots, t_{4e-1}$, and $g = 0 \ne f$ at $t_{2e+2}, t_{2e+4}, \ldots, t_{4e-2}$.

So $f^2 - g^2$ is positive at $t_k$ for even $k$ and negative for odd $k$, where $2 \le k \le 4e-1$, and $f - g < 0$ at $t_1$. Multiply $f$ and $g$ by one positive constant so that also $\lvert f(t_1)\rvert + \lvert g(t_1)\rvert < 1$.

**The sources.** For an integer $N \ge 1$ put $\tau = t/t_1$ and

$$
P = 1 + \tau^Nf, \qquad Q = 1 + \tau^Ng, \qquad D_N = P^2 - Q^2 = 2\tau^N(f-g) + \tau^{2N}(f^2-g^2).
$$

Both sources have $e$ nonconstant terms, and $P \ne Q$. At $t_1$ one has $D_N = (f-g)(2+f+g) < 0$, whatever $N$ is. At $t_k$ with $2 \le k \le 4e-1$ one has $\tau > 1$, so $\tau^{-2N}D_N \to f^2 - g^2 \ne 0$. For large $N$ the sign of $D_N(t_k)$ is therefore $(-1)^k$ for $k = 1, \ldots, 4e-1$, and $\tau^{-2N}\lvert D_N\rvert$ stays above a positive constant at these points.

**One spectral point dominates.** Fix $k \le 4e-1$ and read at $x = 4N/\gamma_k$. Put $u_j = \gamma_j/\gamma_k$ and $\psi(u) = ue^{1-u}$. The function $\psi$ has its only maximum $\psi(1) = 1$ on $(0,\infty)$ and tends to $0$ at infinity. Since $u_j \to \infty$, there is $\delta < 1$ with $\psi(u_j) \le \delta$ for all $j \ne k$. Write $\tau_j = t_j/t_1 = (\gamma_j/\gamma_1)^2$. Then $\tau_j^{2N}e^{-x\gamma_j} = \tau_k^{2N}e^{-4N}\psi(u_j)^{4N}$. Divide all terms of $LD_N(x)$ by $\tau_k^{2N}e^{-4N}$.

- The term $j = k$ becomes $p_k\,\tau_k^{-2N}D_N(t_k)\bigl(1 + 4N + \frac{16N^2}{3}\bigr)$. It has the sign $(-1)^k$ and, for large $N$, its modulus stays above a positive constant.
- There are constants $C$ and $R$ with $\lvert D_N(t_j)\rvert \le C\tau_j^{2N}(1+t_j)^R$ for all $j$ and $N$, because $\tau_j \ge 1$. Also $q(x\gamma_j) \le (1+4Nu_j)^2e^{-x\gamma_j} \le (1+4N)^2(1+u_j)^2e^{-x\gamma_j}$. The terms with $j \ne k$ therefore add up to at most

$$
C(1+4N)^2\,\delta^{4N-4}\sum_j p_j(1+t_j)^R(1+u_j)^2\psi(u_j)^4 ,
$$

which tends to $0$, since the sum is finite and does not depend on $N$.

For large $N$ the sign of $LD_N$ at $4N/\gamma_k$ is thus $(-1)^k$ for every $k = 1, \ldots, 4e-1$. These $4e-1$ separations are distinct. Between neighbouring ones $LD_N$ has a zero, which gives $4e-2$ distinct positive separations at which $P$ and $Q$ have equal readings. This proves statement 1. Subsets of these separations show that for every $m \le 4e-2$ some set of $m$ separations fails.

## I.23.4 No Set of $2e$ Separations Suffices {#sec-appendix-i-23-4}

Let $r_1 < s_1 < r_2 < \cdots < r_e < s_e$ be positive integers and $x_1, \ldots, x_{2e}$ distinct separations. For $c = (a_1, \ldots, a_e, b_1, \ldots, b_e) \in \mathbb{R}^{2e}$ put $p = \sum_ia_it^{r_i}$ and $\tilde p = \sum_ib_it^{s_i}$. The differences of the readings of $1 + p$ and $1 + \tilde p$ vanish when $F(c) = 0$, where

$$
F(c) = 2Mc + K(c), \qquad Mc = \bigl(L(p-\tilde p)(x_i)\bigr)_i, \qquad K(c) = \bigl(L(p^2-\tilde p^2)(x_i)\bigr)_i .
$$

**$M$ is invertible.** For $c \ne 0$ the polynomial $p - \tilde p$ is nonzero with at most $2e$ terms, so it has at most $2e-1$ positive roots. By the zero rule $L(p-\tilde p)$ cannot vanish at $2e$ separations.

**$K(c) \ne 0$ for $c \ne 0$.** The supports of $p$ and $\tilde p$ are disjoint, so $p - \tilde p$ and $p + \tilde p$ are both nonzero. Let $n$ of the coefficients be different from zero, and order the corresponding exponents. A pair of neighbours from different sources contributes exactly $1$ to $V(p-\tilde p) + V(p+\tilde p)$, as in I.23.2. A pair from the same source contributes at most $2$. Because the exponents interlace, between two neighbours from the same source at least one coefficient has been dropped, so there are at most $2e-n$ such pairs. Hence

$$
V(p-\tilde p) + V(p+\tilde p) \le (n-1) + (2e-n) = 2e-1 .
$$

By Descartes' rule and the zero rule $L(p^2-\tilde p^2)$ has at most $2e-1$ zeros, so it cannot vanish at $2e$ separations.

**A second zero of $F$.** The components of $K$ are quadratic forms, so $\lvert K(c)\rvert \ge \mu\lvert c\rvert^2$, where $\mu > 0$ is the minimum of $\lvert K\rvert$ on the unit sphere. On a sphere $\lvert c\rvert = \rho$ with large $\rho$ this exceeds $\lvert 2Mc\rvert$. The maps $2\theta Mc + K(c)$ with $0 \le \theta \le 1$ have no zero there, so $F$ and $K$ have the same Brouwer degree at $0$ on the ball $\lvert c\rvert < \rho$. The degree of $K$ at $0$ equals its degree at a regular value $y \ne 0$ close to $0$, which exists by Sard's theorem. It is a sum of numbers $\pm1$, one for each preimage of $y$. Since $K(-c) = K(c)$, the preimages come in pairs $c, -c$, so their number is even and the degree of $F$ is even. But $c = 0$ is a zero of $F$ with the invertible derivative $2M$, and it alone would give the degree $\pm1$. So $F$ has a zero $c \ne 0$. There $p \ne \tilde p$, and $1 + p$ and $1 + \tilde p$ are two different sources with equal readings at all $2e$ separations. This proves statement 2. Smaller sets of separations fail as well.

## I.23.5 Almost Every Choice of $2e+1$ Separations Suffices {#sec-appendix-i-23-5}

Put $m = 2e+1$. Fix two sets $E_1, E_2$ of at most $e$ positive integers. The coefficients of a pair $P, Q$ with exponents in $E_1$ and $E_2$ form a vector $c \in \mathbb{R}^d$ with $d = \lvert E_1\rvert + \lvert E_2\rvert \le 2e$. Let $U \subset \mathbb{R}^d$ be the open set where $P \ne Q$, and put $G(c,x) = L(P^2-Q^2)(x)$, a smooth function of $c$ and $x$. For $c \in U$ every zero of $G(c,\cdot)$ has finite multiplicity by (1).

Let $x = (x_1, \ldots, x_m)$ be a point at which some pair with $c \in U$ has equal readings, and let $k_i$ be the multiplicity of the zero $x_i$ of $G(c,\cdot)$. Then $\partial_x^{k_i-1}G(c,x_i) = 0 \ne \partial_x^{k_i}G(c,x_i)$. By the implicit function theorem there are a neighbourhood of $c$ and a neighbourhood of $x_i$ in which the equation $\partial_x^{k_i-1}G(c',x') = 0$ means $x' = \varphi_i(c')$ with a smooth function $\varphi_i$. For a fixed $(k_1, \ldots, k_m)$, all such pairs $(c,x)$ near the given one therefore lie on the graph of the smooth map $\varphi = (\varphi_1, \ldots, \varphi_m)$.

The pairs $(c,x)$ with a given $(k_1, \ldots, k_m)$ form a subset of $\mathbb{R}^{d+m}$, so countably many of these neighbourhoods cover them. The corresponding points $x$ lie in countably many images of open sets of $\mathbb{R}^d$ under smooth maps into $\mathbb{R}^m$. Since $d < m$, each image has measure zero. There are countably many $(k_1, \ldots, k_m)$ and, because the exponents are integers, countably many pairs $E_1, E_2$. All choices of $2e+1$ separations that fail thus lie in a set of measure zero. This proves statement 3. The same proof applies to every $m \ge 2e+1$.

## I.23.6 Sources That Are Nonnegative on the Spectrum {#sec-appendix-i-23-6}

**Any $2e$ separations suffice.** Let $P \ne Q$ be in $\mathcal{P}_e^+$. Then $B(t_j) = P(t_j) + Q(t_j) \ge 0$, and if $B(t_j) = 0$, then $P(t_j) = Q(t_j) = 0$ and $A(t_j) = 0$. So $D(t_j)$ always has the sign of $A(t_j)$. The polynomial $A$ has at most $2e$ terms and hence at most $2e-1$ positive roots. By the zero rule $LD$ has at most $2e-1$ zeros.

**No $2e-1$ suffice.** Take distinct separations $x_1, \ldots, x_{2e-1}$ and interlacing exponents as in I.23.4, and define $M$ and $K$ with these $2e-1$ separations. The linear map $M\colon \mathbb{R}^{2e} \to \mathbb{R}^{2e-1}$ has a null vector $c^0 \ne 0$. Let $p^0 - \tilde p^0$ be the corresponding polynomial. Its $L$ has $2e-1$ zeros, so by the zero rule and Descartes' rule its coefficients change sign at least $2e-1$ times. It has at most $2e$ terms, so none of its coefficients vanishes and their signs alternate. The exponents of $p^0$ and $\tilde p^0$ alternate too, and $\tilde p^0$ enters with a minus sign. Hence all coefficients of $p^0$ and of $\tilde p^0$ have the same sign, and after multiplying $c^0$ by a constant all are positive and the first one is $1$.

Consider $2Mc + \varepsilon K(c) = 0$ with the first coordinate of $c$ fixed at $1$. At $\varepsilon = 0$, $c = c^0$ this holds. The derivative in the other $2e-1$ coordinates is $2M$ restricted to polynomials with $2e-1$ given exponents. It is invertible, because a nonzero polynomial of this kind has at most $2e-2$ positive roots. The implicit function theorem gives solutions $c(\varepsilon) \to c^0$ for small $\varepsilon > 0$. Then $F(\varepsilon c(\varepsilon)) = \varepsilon\bigl(2Mc(\varepsilon) + \varepsilon K(c(\varepsilon))\bigr) = 0$, and all coefficients of $\varepsilon c(\varepsilon)$ are positive. The two sources are different, positive on $[0,\infty)$ and have equal readings at $x_1, \ldots, x_{2e-1}$. This proves statement 4, since a smaller set can be enlarged to $2e-1$ separations.

## I.23.7 Scope {#sec-appendix-i-23-7}

The proofs use only the first $4e-1$ spectral points and the fact that a polynomial with at most $4e-2$ positive roots cannot vanish at all spectral points. The statements therefore also hold for a finite spectrum with at least $4e-1$ points.

For $e \ge 2$ and $2e+1 \le m \le 4e-2$ there are sets of $m$ separations that fail, and they are exceptional in the sense of measure. Which sets these are is not determined here. Statement 3 concerns exact readings. It gives no bound on how far apart the readings of two different sources must be, so it says nothing about readings with errors.

The number $2s+1$ also occurs for real vectors with at most $s$ nonzero entries that are to be found from the squares of affine measurements: at least $2s+1$ measurements are needed if $s$ is smaller than the dimension, and generic measurements of that number suffice (`literature result`: B. Gao, Q. Sun, Y. Wang and Z. Xu, "Phase retrieval from the magnitudes of affine linear measurements", *Adv. Appl. Math.* 93, 121-141, 2018, [doi:10.1016/j.aam.2017.09.004](https://doi.org/10.1016/j.aam.2017.09.004), Theorem 2.5). There each measurement vector may be chosen freely. Here one number $x$ fixes the whole reading and the set of possible exponents is infinite, so statements 2 and 3 do not follow from that theorem.
