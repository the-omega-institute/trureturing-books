# Appendix C Finite Trace Precision and Simple-Spectrum Certificates

[Chapter 15](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes) separates two questions: whether an exact trace prefix determines a spectrum of known dimension, and whether the same data with errors can exclude repeated roots. This appendix supplies a positive certificate for the second question. Its mechanism is concrete: propagate each trace error to the characteristic coefficients, then preserve opposite signs on either side of every candidate root. All arguments are manual derivations, with no new Lean verification; the finite rational example concerns no actual zeta zeros.

## C.1 Newton Error Propagation with Nonlinear Terms Retained {#sec-om-appc-newton-errors}

Let $d\ge1$ and let $P(x)=\sum_{k=0}^dc_kx^{d-k}$ be real and monic, with $c_0=1$. Write its first $d$ power sums as $p_i$; for the characteristic polynomial of a self-adjoint $d\times d$ matrix, $p_i=\operatorname{Tr}(A^i)$, counting eigenvalues with multiplicity. Newton's identities give

$$
k c_k=-\sum_{i=1}^k p_i c_{k-i},\qquad 1\le k\le d.
$$

Suppose real reports $\widehat p_i$ have independently guaranteed error bounds $|p_i-\widehat p_i|\le\varepsilon_i$, where $\varepsilon_i\ge0$. Compute $\widehat c_k$ by the same recurrence from $\widehat c_0=1$, and define

$$
\begin{aligned}
B_0&=1,& B_k&=\frac1k\sum_{i=1}^k\varepsilon_iB_{k-i},\\
E_0&=0,& E_k&=\sum_{j=1}^k|\widehat c_{k-j}|B_j,\qquad 1\le k\le d,\\
\widehat P(x)&=\sum_{k=0}^d\widehat c_kx^{d-k},&
F(x)&=\sum_{k=1}^dE_k|x|^{d-k}.
\end{aligned}
$$

Then $B_k,E_k\ge0$, and

$$
|c_k-\widehat c_k|\le E_k,\qquad
|P(x)-\widehat P(x)|\le F(x).
$$

**Proof.** Put $\delta_i=p_i-\widehat p_i$, and define $D_k$ by $D_0=1$ and $kD_k=-\sum_{i=1}^k\delta_iD_{k-i}$. Induction and the triangle inequality give $|D_k|\le B_k$. The finite convolution satisfies

$$
c_k=\sum_{j=0}^k\widehat c_{k-j}D_j.
$$

Indeed, call the right side $C_k$. In $kC_k$, split $k=(k-j)+j$, apply the recurrences for $\widehat c$ and $D$ respectively, and regroup the finite sums to obtain $kC_k=-\sum_{i=1}^k(\widehat p_i+\delta_i)C_{k-i}$. Since $C_0=1$, triangular uniqueness gives $C_k=c_k$. Subtracting the convolution's $j=0$ term proves the coefficient bound; polynomial evaluation and the triangle inequality prove the evaluation bound. At $x=0$, evaluate the constant term in the usual polynomial sense.

No first-order approximation replaces the errors. For example,

$$
E_1=\varepsilon_1,\qquad
E_2=|\widehat c_1|\varepsilon_1+
\frac{\varepsilon_1^2+\varepsilon_2}{2}.
$$

Taking $\widehat c_1=\widehat c_2=0$, $\delta_1=\varepsilon_1$ and $\delta_2=0$ attains coefficient error $\varepsilon_1^2/2$; deleting this term invalidates a general coefficient bound. Rational reports, error bounds and guard points require only finitely many rational operations and comparisons.

## C.2 From Strict Sign Guards to Simple Real Roots {#sec-om-appc-sign-certificate}

Choose $d$ intervals $(l_j,r_j)$ with $l_j<r_j$ and $r_j\le l_{j+1}$. Require the reported polynomial to satisfy, on every interval,

$$
\widehat P(l_j)\widehat P(r_j)<0,\qquad
|\widehat P(l_j)|>F(l_j),\qquad
|\widehat P(r_j)|>F(r_j).
$$

The evaluation bound makes the true $P$ have the same sign as $\widehat P$ at each endpoint. The intermediate value theorem supplies a root in each open interval. Their interiors are disjoint, giving $d$ distinct real roots. A monic degree-$d$ polynomial has at most $d$ roots counted with multiplicity, so these exhaust all roots and each has multiplicity one. This also proves real-rootedness, rather than assuming it. If $r_j<l_{j+1}$, the corresponding roots satisfy $\lambda_{j+1}-\lambda_j>l_{j+1}-r_j$; touching endpoints suffice for simplicity but supply only a zero numerical gap bound. The known degree and all $d$ intervals are essential.

**A rational example.** Take

$$
\begin{aligned}
Q(x)&=(x-2)^2(x-4)+\frac9{256},\\
(p_1,p_2,p_3)&=\left(8,24,\frac{20453}{256}\right),
\qquad \varepsilon=\frac9{1392512}.
\end{aligned}
$$

Every report satisfying $|\widehat p_i-p_i|\le\varepsilon$, with declared error bounds $\varepsilon_i=\varepsilon$, passes the certificate on these three intervals:

$$
\left(\frac74,\frac{31}{16}\right),\qquad
\left(\frac{33}{16},\frac94\right),\qquad
\left(\frac{15}4,\frac{17}4\right).
$$

The uniform estimate below makes this checkable by hand. Here one may take $H=46$, $X=17/4$ and $C=H(X^2+2X+3)=10879/8$. The absolute values of $Q$ at the six endpoints are respectively $27/256,111/4096,113/4096,19/256,187/256,333/256$, all greater than $2\varepsilon C$; their signs are negative, positive, positive, negative, negative, positive. Thus all three roots are positive and simple, and the first two have gap strictly greater than $1/8$. This is a synthetic finite spectrum.

**Why is sufficient precision available for every separated spectrum?** If $0\le\varepsilon_i\le\varepsilon\le1$, induction, keeping $B_0=1$ separate, gives

$$
kB_k\le\varepsilon\bigl(1+(k-1)\varepsilon\bigr)\le k\varepsilon,
\qquad E_k\le\varepsilon\sum_{j=0}^{k-1}|\widehat c_j|.
$$

For a fixed real-simple polynomial $P$, choose rational isolating intervals whose endpoints are not roots. Put $H_0=\sum_{k=0}^d|c_k|$ and $C_0(x)=H_0\sum_{k=1}^d k|x|^{d-k}$. Apply the bound in the reverse direction, centering the recurrence at the true data and perturbing to the report, to obtain $|\widehat c_k|\le|c_k|+\varepsilon\sum_{j<k}|c_j|\le H_0$. Both the actual evaluation error and the report's computed $F(x)$ are therefore at most $\varepsilon C_0(x)$. If every endpoint satisfies $2\varepsilon C_0(x)<|P(x)|$, the reported signs are correct and their absolute values exceed $F(x)$. Finitely many nonzero endpoint margins ensure some positive precision works. The certificate itself uses only reported data and declared errors; the true coefficients here serve the completeness proof and are no additional hidden inputs.

## C.3 Precision on the Squared-Gap Scale Near One Double Root {#sec-om-appc-gap-precision}

Retain Chapter 15's $P(x)=(x-a)^2R(x)$, $Q_t=P-\sigma t$, $\sigma=\operatorname{sign}R(a)$, disjoint radius-$\eta$ neighborhoods, outer endpoint set $G$, and positive $\tau,m,M$. Write $c_k(P)$ for the coefficients of $P$, and take

$$
\begin{aligned}
H&=1+\sum_{k=0}^d|c_k(P)|,&
X&=\max\left(1,\max_{x\in G}|x|\right),\\
C&=H\sum_{k=1}^d kX^{d-k}>0,&
r(t)&=\sqrt{\frac{t}{4M}}.
\end{aligned}
$$

Assume $0<t<\min(1,\tau/2)$. Since $\tau\le M\eta^2$, we have $r(t)<\eta$. In the central neighborhood, $R$ has sign $\sigma$ and $m\le|R|\le M$; hence the two inner guards satisfy

$$
\sigma Q_t(a\pm r(t))=r(t)^2|R(a\pm r(t))|-t\le-\frac{3t}{4}.
$$

The outer guards retain the sign of $P$, with $|Q_t(x)|\ge\tau-t>t$. In increasing order use $(a-\eta,a-r(t))$, $(a+r(t),a+\eta)$ and each $(b_i-\eta,b_i+\eta)$. Every guard has absolute value at most $X$ and true evaluation magnitude at least $3t/4$, while the sum of absolute coefficients of $Q_t$ is at most $H$.

Suppose the reported first $d$ traces each have error at most a common $\varepsilon$, declared as the error bound, where

$$
0\le\varepsilon\le\frac{t}{4C}.
$$

The preceding estimate bounds both the actual evaluation error and the certificate's $F$ by $\varepsilon C\le t/4$. Thus every reported endpoint has the correct sign and $|\widehat P|\ge t/2>F$. **Every** such report passes the certificate, with central gap greater than $2r(t)=\sqrt{t/M}$. The actual gap obeys Chapter 15's $2\sqrt{t/M}\le g(t)\le2\sqrt{t/m}$. Consequently the sufficient error radius $t/(4C)$ is at least $mg(t)^2/(16C)$; conversely, at radius $dt/2$ the midpoint report is compatible with both the simple and repeated spectra, and $dt/2\le dMg(t)^2/8$. Along this fixed isolated-collision pencil, the error radius that guarantees certification of all reports has order $g(t)^2$, with constants independent of $t$. This does not locate the nearest collision in the full trace space, optimize constants, or address several simultaneous clusters.

A different quantifier must be kept separate: fix a report equal to the exact traces of $Q_t$, allow only its $d$th trace to have error, and keep lower traces exact. Then $E_k=0$ for $k<d$ and $E_d=\varepsilon_d/d$. The outer guards and the shared central guard $a$ certify simplicity when $\varepsilon_d<dt$; at $\varepsilon_d=dt$, the repeated-root polynomial $P$ is already compatible. This restricted-slice threshold is strict and sharp. The threshold $dt/2$ concerns a common report that may lie midway between two true spectra; the reporting conventions cannot be interchanged.

These certificates connect finite traces, coefficient errors and finite spectral gaps. Applying them to arithmetic zeros still requires a multiplicity-preserving spectral correspondence, full dimension, and independently proved actual trace errors. They neither construct a zeta spectral operator nor resolve the open simplicity problem.
