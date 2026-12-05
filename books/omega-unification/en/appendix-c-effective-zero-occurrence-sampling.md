# Exact Sampling and Costs of Zero Occurrences

<a id="ou-zero-occurrence-main"></a>

Can fair bits sample the full signed, multiplicity-sensitive Poisson law of the actual zeta zeros exactly? For the original law centered at zero with width $b>0$, they can, uniformly relative to any Cauchy name of $b$; an autonomous digital sampler exists exactly for computable $b$. Using the book's classical RH input, certified contour counts of the actual completed zeta function give computable ordered occurrences without deciding simplicity or equality of roots. A finite-stage interval sampler uses between the entropy and the entropy plus seven fair bits in expectation. The same law has infinite mean rank and absolute height, so short records and finite expected bit consumption coexist with infinite expected comparison cost for sequential inversion.

This page retains [C.7's original normalization](ch03-s04-poisson-preparations-and-clock-readouts.md) and supplies the effective construction, records and cost analysis for its law centered at zero. The mathematics below is an `ARGUED` written deduction; RH is the existing frozen statement [RH], and each imported classical fact has its stated source. Physical fresh randomness, native calibration, reference return and integrability of actual acquisition/runtime costs remain distinct `MODEL` contracts. [Finite Li Estimation](appendix-g-finite-li-phase-access.md) and [Conditional Li Scores](appendix-g-conditional-li-history.md) use this mathematical source at the precise scopes below.

Write $\mathbb N_+=\{1,2,\ldots\}$. All logarithms are natural except $\log _2$ and Shannon entropy, which use base two. Let $\gamma_k$, in nondecreasing order and with repetitions, be the positive ordinates of the analytic zeros of $\xi$. The construction below establishes this sequence effectively under RH. Its occurrence alphabet and signed heights are
$$
\mathcal O=\{-1,+1\}\times\mathbb N_+,
\qquad \gamma_{(\sigma,k)}=\sigma\gamma_k.
\tag{1}
$$
A repeated ordinate occupies as many consecutive ranks as its analytic multiplicity. These ranks are different labels, even when their heights coincide.

**Main result (`ARGUED`).** Use the classical RH statement [RH] and the completion, normalization and counting facts in Section 1. Then the following statements hold.


1. There is one ordinary total algorithm which, on input $(k,m)\in\mathbb N_+\times\mathbb N$, returns rational $l_{k,m}\leq\gamma_k\leq u_{k,m}$ with $u_{k,m}-l_{k,m}\leq2^{-m}$. It uses the actual analytic representation (7), finite certified counts, and searches whose termination is proved in Section 2. It uses no zero, equality, simplicity, or multiplicity-decision oracle.

2. For every real $b>0$, the original law is
   $$
   p_{(\sigma,k)}=\frac{A_b}{b^2+\gamma_k^2},\qquad
   A_b=\frac{b}{Z_b(0)}>0,\qquad
   \sum_{\sigma,k}p_{(\sigma,k)}=1.
   \tag{2}
   $$
   Uniformly relative to any Cauchy name of $b$, $A_b$, all these probabilities, and certified finite-prefix masses approaching one are computable. In the ordinary finite-program, fair-bit, finite-label model with no noncomputable advice, an almost-surely halting exact sampler of (2) exists if and only if $b$ is computable.

3. On the named-input domain there is one exact sampler returning the labels (1), using an independent fair-bit tape. Every deterministic stage between bit requests terminates, and its number $B$ of requested bits satisfies
   $$
   H(p):=\sum_o p_o\log _2(1/p_o)
   \ \leq\ \mathbb E B\ \leq\ H(p)+7<\infty.
   \tag{3}
   $$
   This effective construction is separate from the imported ideal DDG optimum between $H(p)$ and $H(p)+2$.

4. For each fixed real $b>0$, as $k,T\to\infty$,
   $$
   \begin{aligned}
   \gamma_k&\sim\frac{2\pi k}{\log k},\\
   p_{(\sigma,k)}&\sim\frac{A_b(\log k)^2}{4\pi^2 k^2},\\
   \Pr\{|\gamma_O|>T\}&\sim\frac{A_b}{\pi}\frac{\log T}{T}.
   \end{aligned}
   \tag{4}
   $$
   Every fixed nonnegative logarithmic moment of rank or absolute height is finite. Among $q\geq0$, the rank and absolute-height $q$-moments are finite exactly for $q<1$, including divergence at $q=1$.

5. There are explicit self-delimiting finite occurrence records with finite expected length. For every fixed precision $m$, an exact occurrence label plus a rational signed-height enclosure of width at most $2^{-m}$ has length
   $$
   O\bigl(m+1+\log(2+k)+\log(2+\gamma_k)\bigr)
   \tag{5}
   $$
   on occurrence $(\sigma,k)$, hence finite expected length. There is no deterministic finite cap on fair bits, injective finite-alphabet label length, or ordinary bit/output-machine steps for an exact realization of (2).

6. Canonical sequential inversion has infinite expected ideal comparison count. Any eventual positive linear charge in rank or absolute height has infinite expectation. Nonnegative actual costs are governed by the exact sum/integral in (34)–(36). Explicit polylogarithmic-rank or power-height bounds of exponent less than one are integrable when actually supplied; neither such an upper bound nor finite expected arithmetic/physical runtime is asserted for the provider constructed here.

7. A separately initialized instance, using fair bits fresh conditional on the full reached history and all relevant retained memory, has conditional output law $p$. An independently supplied exact nominal harmonic lottery gives joint conditional law $p_ow_j$. This supplies the occurrence-sampling part of the [conditional calibration contract](appendix-g-conditional-li-history.md#conditional-li-calibration), retaining its other calibration, secrecy, record and memory premises. Section 8 treats null histories and constant-score boundaries.

The inference order is actual compact analytic evaluation and nonvanishing at the origin, certified finite counts, rank refinement, normalization and named probabilities, the effective sampler, information and moment estimates, records and cost distinctions, and finally the conditional consumer bridge. The classical counting formula also supplies the elementary convergence needed for normalization. No unknown Li coefficient is an input at any step.

## 1. Arithmetic input and classical results

<a id="ou-zero-occurrence-premises"></a>

The inputs have distinct roles.

**RH arithmetic input.** The book's frozen declaration [RH] states that every zero of $\zeta$ outside $\{1,-2,-4,\ldots\}$ has real part $1/2$. We use it to locate the zeros of the actual completion and interpret contour counts as real ranks. Effective evaluation and sampling are proved separately on this page.

**Classical analytic identities.** The completion and theta identities [N1]–[N3] are
$$
\xi(s)=\tfrac12s(s-1)\Gamma(s/2)\pi^{-s/2}\zeta(s),
\tag{6}
$$
together with the zeta theta integral and theta series. Multiplying those identities first where their factors are regular, then continuing analytically, gives
$$
\boxed{\quad
\xi(s)=\frac12+\frac{s(s-1)}2
\int_1^\infty
\bigl(x^{s/2}+x^{(1-s)/2}\bigr)\omega(x)\,\frac{dx}{x},
\qquad \omega(x)=\sum_{n=1}^\infty e^{-\pi n^2x}.
\quad}
\tag{7}
$$
All powers here use the real logarithm of $x\geq1$. Section 2 proves the effective convergence and evaluation properties required here, rather than reading them into the identity. The classical fact that $\Gamma$ has no zeros and has its poles at the nonpositive integers is [N4].

**Original normalization identity.** Under RH, [P] pairs the Hadamard product and takes its logarithmic derivative, with every analytic multiplicity, to give
$$
Z_b(0)=\sum_{\sigma,k}\frac{b}{b^2+\gamma_k^2}
=\frac{\xi'(1/2+b)}{\xi(1/2+b)},\qquad b>0.
\tag{8}
$$
The quotient is real at this real argument. Section 3 deduces a computable normalizer from the actual formulas (7) and (8). The scope of (8) is exactly $b>0$, center zero, both conjugate signs and every analytic multiplicity slot. It supplies neither a zero list nor a tail oracle. We do not use [P]'s finite-window numerical statements here.

**Counting, classical input.** From [BPT], Section 2, equations (4)–(6), use the multiplicity-sensitive Riemann–von Mangoldt statement
$$
N_{\rm mid}(T)=L(T)+O(\log T),\qquad
L(T)=\frac{T}{2\pi}\left(\log\frac{T}{2\pi}-1\right)+\frac78.
\tag{9}
$$
The paper's convention gives a zero at the upper endpoint half its multiplicity. The error statement is for large $T$; no effective constant is inferred from its $O$-notation. For $T>2$, monotonicity gives
$$
N_{\rm mid}(T-1)\leq N_+(T)\leq N_{\rm mid}(T+1),
\qquad N_+(T):=\#\{k:\gamma_k\leq T\}.
$$
Since $L(T\pm1)=L(T)+O(\log T)$, it follows that
$$
N_+(T)=L(T)+O(\log T).
\tag{10}
$$
Also the full multiplicity $m(T)$ at a height $T$ is at most
$N_{\rm mid}(T+1)-N_{\rm mid}(T-1)=O(\log T)$.
These inequalities explain the endpoint conversion, including repeated roots. We use neither [BPT] Theorem 1's tail-error estimate nor its small-height computations. Its $C^2$, decreasing, convex test-function assumptions, integral conditions, lower-height restrictions, and half-endpoint tail convention therefore do not license any unstated effective estimate here. Our tail asymptotic is proved directly from the right-closed count (10).

In particular (10) gives infinitely many positive occurrences and unbounded distinct heights. Finitely many zeros occur in each compact set because $\xi$ is a nonzero entire function, as shown below. The elementary dyadic-shell estimate
$$
\sum_{\gamma_k>R}\frac1{b^2+\gamma_k^2}
\leq \sum_{j\geq0}\frac{N_+(2^{j+1}R)}{(2^jR)^2}
=O_b\!\left(\frac{\log R}{R}\right)
\tag{11}
$$
holds for large $R$, for each fixed $b>0$. Finite small heights add a finite sum. Thus the series in (8) converges and is strictly positive. Estimate (11) is an existence/convergence argument, not an effective tail certificate.

**Sampling and consumer facts.** Section 4 retains [D15]'s DDG statement in its exact-real/tree-access model; Section 7 instantiates [D3]'s sequential comparison count. We reuse [L]'s conditional-risk and whole-process comparison proofs. Section 8 identifies exactly which premise this construction supplies. None of these citations gives analytic zero access or physical freshness.

## 2. Deriving effective access to actual analytic occurrences

<a id="ou-zero-occurrence-analytic"></a>

### 2.1 Compact evaluation, derivatives, and moduli

<a id="ou-zero-occurrence-evaluation"></a>

For an integer $R\geq1$, consider $|s|\leq R$. For $x\geq1$,
$$
\omega(x)\leq\frac{e^{-\pi x}}{1-e^{-3\pi x}}\leq2e^{-3x}.
\tag{12}
$$
Indeed $n^2\geq1+3(n-1)$, $\pi>3$, and $e^{-9}<1/2$. The same reasoning, starting at $n=N+1$, gives
$$
\sum_{n>N}e^{-\pi n^2x}
\leq2e^{-3(N+1)^2x}.
\tag{13}
$$
The $d$th $s$-derivative of either power in (7) has absolute value at most
$x^{(R+1)/2}(\log x/2)^d$. As $\log x\leq x$, a valid common integer majorant is
$$
M=\left\lceil(R+1)/2\right\rceil+d,
\qquad
\left|\partial_s^d
[(x^{s/2}+x^{(1-s)/2})\omega(x)/x]\right|
\leq4x^M e^{-3x}.
\tag{14}
$$
The polynomial factor $s(s-1)/2$ and its first two derivatives have explicit bounds $(R^2+R)/2$, $(2R+1)/2$, and 1. Leibniz's rule therefore gives a bound for each derivative of $\xi$ in terms of finitely many majorants (14).

For an integer $M\geq0$ and rational $X\geq1$, integration by parts $M$ times gives
$$
\int_X^\infty x^M e^{-3x}\,dx
=e^{-3X}\sum_{j=0}^M\frac{M!}{j!\,3^{M-j+1}}X^j.
\tag{15}
$$
Every coefficient is rational, the exponential has effective rational bounds, and the expression tends effectively to zero by searching over integer $X$. This is an explicit uniform tail estimate for the analytic representation, not for the zero sum. It justifies differentiation under the integral on each compact set and proves that (7) defines an entire function.

Here are the remaining details of a total rational evaluator. Choose integer $X$ to make the bounds (14)–(15), including the polynomial factors, smaller than a desired rational error. On $[1,X]$, truncate the theta sum at $N$. Bound the omitted integral using (13), the bounded powers and logarithms on this interval, and its length; increase $N$ until this bound is below a second prescribed error. For the resulting finite integral use a rational mesh. Its integrand and the needed derivatives are combinations of $s$, $x$, $\log x$, $\pi$, and exponential functions.

For clarity, the needed quadrature modulus can itself be computed, without a differentiability oracle. Each differentiated power term has the form
$$
c(s)\,x^{a(s)-1}(\log x/2)^j e^{-\pi n^2x},
\quad a(s)=s/2\text{ or }(1-s)/2,\quad j\leq d,
$$
where $c$ is an explicit polynomial. Differentiating in $x$ adds the three terms with factors $(a-1)/x$, $j/(x\log x)$, and $-\pi n^2$; the middle term is interpreted as the polynomial-log expression $(j/2)(\log x/2)^{j-1}/x$, zero for $j=0$, so there is no singularity at $x=1$. Bound $1/x\leq1$, $|a-1|\leq R+2$, $|\log x|\leq X$, $\pi n^2\leq4N^2$, and the powers by $X^{\lceil R+1\rceil}$. Bound the polynomial coefficients on $|s|\leq R$ directly. Summing these finitely many bounds yields a rational derivative bound $D$. A left Riemann sum on a mesh of size $\Delta$ then differs from the integral by at most $D(X-1)\Delta$. Choosing $\Delta$ sufficiently small and approximating the finitely many elementary evaluations with total weighted error below a third prescribed error completes the evaluator. Rational series for exponential and logarithm with their remainder bounds, and any ordinary computable name of $\pi$, suffice for these elementary operations. No comparison of a named real with zero is used.

These elementary evaluations do not hide additional real advice. For $|z|\leq M$, the exponential power series has remainder at order $J$ at most $e^M M^{J+1}/(J+1)!$; use the rational upper bound $3^{\lceil M\rceil+1}$ on $e^M$. For rational $1\leq x\leq X$, put $y=(x-1)/(x+1)$. The series $\log x=2\sum_{j\geq0}y^{2j+1}/(2j+1)$ has tail after $J$ terms at most $2y^{2J+1}/((2J+1)(1-y^2))$, and $0\leq y\leq(X-1)/(X+1)<1$. Both bounds tend to zero by increasing $J$. Finally $\pi=16\arctan(1/5)-4\arctan(1/239)$, with the alternating rational arctangent series and its first-omitted-term bound, gives a computable name of $\pi$. To check this last identity, if $\alpha=\arctan(1/5)$, then $\tan(2\alpha)=5/12$, $\tan(4\alpha)=120/119$; subtracting $\arctan(1/239)$ gives tangent one at an angle between zero and $\pi/2$, hence angle $\pi/4$. Complex powers in (7) are evaluated as the exponential of their exponent times this real logarithm. Thus every requested elementary approximation in the quadrature is a finite rational computation.

The same construction works for $d=0,1,2$, and indeed each fixed $d$. Evaluating the majorant integrals from 1 to infinity and rounding upward gives computable rational bounds $B_d(R)$ for $\sup_{|s|\leq R}|\xi^{(d)}(s)|$. These provide compact Lipschitz moduli, in particular for $\xi$ and $\xi'$. Thus evaluation at rational complex points and at complex points supplied by Cauchy names is uniform: obtain a compact containing the input from a coarse name, approximate the input rationally, and use the corresponding derivative bound to control the change in value.

Let
$$
F(z)=\xi(1/2+iz).
\tag{16}
$$
For $|z|\leq R$, apply the preceding bounds on $|s|\leq R+1$. Since $F^{(d)}(z)=i^d\xi^{(d)}(1/2+iz)$, the same effective evaluation and derivative bounds hold for $F$.

### 2.2 The origin is not a zero, and the counted roots are the intended ones

<a id="ou-zero-occurrence-origin"></a>

We prove $\xi(1/2)>0$ without a numerical zero check. The paired eta series
$$
\eta(s)=\sum_{n\geq1}\bigl((2n-1)^{-s}-(2n)^{-s}\bigr)
$$
converges locally uniformly on $\Re s>0$. To see this, write each difference as $s\int_{2n-1}^{2n}x^{-s-1}dx$; on a compact with $\Re s\geq\delta>0$ its modulus is bounded by a constant times $n^{-1-\delta}$. On $\Re s>1$, separating the even terms of the absolutely convergent zeta series gives
$\eta(s)=(1-2^{1-s})\zeta(s)$. Analytic continuation extends this identity to $s=1/2$. Every paired summand is positive there, so
$$
\eta(1/2)\geq1-1/\sqrt2>0,
\qquad
\zeta(1/2)=\frac{\eta(1/2)}{1-\sqrt2}<0.
$$
Equation (6), with its finite nonzero factors at $1/2$, now gives
$$
\xi(1/2)=-(1/8)\Gamma(1/4)\pi^{-1/4}\zeta(1/2)>0.
\tag{17}
$$
The gamma factor is positive by its positive-real integral. In particular, $F(0)\ne0$, and $F$ is not identically zero.

Formula (7) gives $\xi(0)=\xi(1)=1/2$ and $\xi(s)=\xi(1-s)$. At $s=-2n$, $n\geq1$, the latter identity gives $\xi(-2n)=\xi(1+2n)\ne0$, since in (6) at $1+2n>1$ all factors are finite and nonzero and the zeta Dirichlet series is positive. Away from $0,1,-2,-4,\ldots$, the prefactor in (6) is finite and nonzero by [N4]; hence its zeros, with analytic multiplicity, are exactly the nontrivial zeta zeros. This also handles the apparent poles of the factorized expression: (7) is the entire continuation and supplies the displayed nonzero values at the exceptional points. For explicit use on the contours, let $z=x+iy$ and suppose $F(z)=0$. Its image is $s=1/2-y+ix$. The exceptional completion values just treated are nonzero, so this is a nontrivial zeta zero. The imported RH theorem gives $\Re s=1/2$, hence $y=0$. Together with (17), this proves
$$
F(x+iy)=0\ \Longrightarrow\ y=0,
\qquad F(0)\ne0.
\tag{17a}
$$
Conjugation of (7) and its symmetry give the pair $\pm\gamma$ with equal analytic multiplicities. Equation (17) excludes height zero. These are precisely the support and multiplicities in (1), rather than an auxiliary root problem.

**Boundary lemma.** For every pair of real numbers $0\leq a<c$ and every real $h>0$, if $F(a)\ne0$ and $F(c)\ne0$, then
$$
F(z)\ne0\quad\text{for all }z\in
\partial\bigl([a,c]+i[-h,h]\bigr).
\tag{17b}
$$
Indeed, a point on either horizontal side has nonzero imaginary part and therefore cannot be a zero by (17a). A zero on either vertical side would, by (17a), have imaginary part zero, and would thus be exactly $a$ or $c$, contrary to the endpoint hypotheses. In particular, for the left edge of a rectangle starting at zero, $z=iy$ can be a zero only if $y=0$, which (17) excludes. Equivalently its image is the real segment $s=1/2-y$: at $y\ne0$ the nonexceptional points are excluded by RH, at the exceptional points $s=0,1,-2,-4,\ldots$ the preceding nonzero completion-value calculation applies, and at $y=0$ equation (17) applies. Nonvanishing of this entire edge therefore uses both the root identification and RH in (17a), as well as the nonzero central value (17).

### 2.3 Finite zero-free certificates and integer counts

<a id="ou-zero-occurrence-counts"></a>

Consider any rational rectangle in the $z$-plane and its boundary $C$, with positive orientation. A finite certificate that $F$ has no zero on $C$ is available by sampling each side on a rational mesh. Let $B_1$ bound $|F'|$ on a disk containing the rectangle and let $\Delta$ bound the distance from every boundary point to a sampled point. At a sample $z_j$, obtain a rational complex approximation $v_j$ with error at most $\epsilon$. If rational lower bounds verify at every sample that
$$
|v_j|-\epsilon-B_1\Delta>a>0
\tag{18}
$$
then $|F(z)|>a$ on the whole boundary. Modulus lower bounds in (18) can be checked by squaring nonnegative rational quantities, so the verifier consists of finite rational operations and finite requested evaluations. It always terminates, whether or not the certificate succeeds.

Conversely, if $F$ has no zero on a specified compact boundary, its continuous modulus has a positive minimum there. Taking finer meshes and smaller evaluation errors eventually verifies (18), with some positive rational $a$. Thus existence of a zero-free boundary implies eventual discovery of a certificate by enumeration. We never wait indefinitely on the claim that one fixed unsuccessful boundary is zero-free.

For an accepted boundary compute
$$
\nu(C)=\frac1{2\pi i}\int_C\frac{F'(z)}{F(z)}\,dz.
\tag{19}
$$
There is effective certified quadrature for this integral. If $B_2$ bounds $|F''|$, the derivative of its quotient along each side is bounded using
$$
\left|(F'/F)'\right|\leq B_2/a+B_1^2/a^2.
\tag{20}
$$
Parameterizing a side of length $\ell$ over $[0,1]$, the derivative of the integrand including $dz$ is bounded by $\ell^2(B_2/a+B_1^2/a^2)$. The rational-mesh error follows as in Section 2.1. Quotient evaluation errors are also controlled by the certified lower bound $a$; refine them and the approximation to $\pi$ until the approximation to (19) has complex error less than $1/4$.

Explicitly, if the approximations to $F,F'$ have errors at most $\epsilon<a/2$, the approximate denominator has modulus at least $a/2$, and subtraction of the two quotients bounds their error by $2\epsilon/a+2B_1\epsilon/a^2$. This bound and (20) prescribe finite evaluation precisions and a finite mesh for any target error. They establish termination of the count calculation after a boundary certificate has been accepted.

To justify its integer interpretation, the zeros inside the rectangle are finite: otherwise they would have a compact accumulation point and force the nonzero entire function to vanish identically. At a zero $r$ of analytic multiplicity $d$, local power-series factorization gives $F(z)=(z-r)^d g(z)$, $g(r)\ne0$. Hence $F'/F=d/(z-r)+g'/g$. Remove disjoint small circles around the interior zeros; on the remainder the logarithmic derivative is holomorphic. Cauchy's theorem makes its boundary integral zero, and integrating each small-circle singular term gives $2\pi i d$; the holomorphic term has zero integral. Therefore (19) is exactly the sum of the interior analytic multiplicities, with no root on the boundary. Its value is a nonnegative integer. Rounding the real part of an approximation with error less than $1/4$ recovers that integer uniquely. This proof of soundness does not use RH; RH is used below to interpret the counted zeros as an ordered real list.

### 2.4 A total rank-enclosure construction

<a id="ou-zero-occurrence-ranks"></a>

All searches in this paragraph mean enumeration of finite candidate data followed by terminating verifiers, or equivalently fair dovetailing of finite stages. They never mean running a nonvanishing semidecision to completion on each candidate before trying the next one.

For $r>0$ rational consider the rectangle
$[0,r]+i[-1,1]$. Equation (17) supplies $F(0)\ne0$; for every $r$ with $F(r)\ne0$, the boundary lemma (17b), with $a=0,c=r,h=1$, makes all four sides zero-free. This includes the entire left edge, using (17a), not just its midpoint. For every integer $k\geq1$, the count (10) supplies a finite $\gamma_k$. There are infinitely many rational $r>\gamma_k$ with $F(r)\ne0$: in any bounded open interval strictly beyond $\gamma_k$, local finiteness excludes only finitely many points. Each such rectangle contains at least $k$ positive occurrences, with full multiplicity. By Section 2.3 its genuinely zero-free compact boundary has a finite discoverable certificate, and the subsequent count calculation terminates. Enumerate rational $r>0$, meshes, precisions, and candidate bounds as above; accept the first certified rectangle whose integer count is at least $k$. At least one such finite candidate succeeds, so this enumeration terminates even if other rational boundaries pass through zeros. It gives a certified upper region with some count $M\geq k$; in particular its successful boundary certificate also proves $F(r)\ne0$.

Next enumerate finite rational partitions
$$
0=a_0<a_1<\cdots<a_s=r,
\qquad a_i-a_{i-1}\leq2^{-m},
\tag{21}
$$
and simultaneous zero-free certificates for all rectangle boundaries
$[a_{i-1},a_i]+i[-1,1]$. For each candidate that passes these finite boundary verifiers, perform the terminating quadratures (19) for all its cells. A suitable partition exists: start with a rational partition whose widths are strictly smaller than $2^{-m}$. Its finitely many widths have a positive minimum and a positive margin below $2^{-m}$. Choose disjoint small open neighborhoods of its interior division points so that moving each point within its neighborhood preserves the ordering and the width bound. There are only finitely many real zeros in $[0,r]$, so each neighborhood contains rational choices avoiding every zero. Keep the two endpoints fixed: $F(0)\ne0$ by (17), and $F(r)\ne0$ by the already accepted outer-boundary certificate. Thus every endpoint $a_i$, including $a_0=0$ and $a_s=r$, satisfies $F(a_i)\ne0$. Apply (17b) with $a=a_{i-1},c=a_i,h=1$ to each cell. Every cell boundary is genuinely zero-free, including its internal vertical sides. The finite union of these compact boundaries has a positive minimum modulus; Section 2.3 therefore supplies simultaneous finite successful certificates, after which all finitely many count calculations terminate. This finite joint witness occurs in the enumeration, proving termination of the partition search without a decision that a proposed division point is or is not a root.

Let its nonnegative counts be $M_i$. Their sum is $M$, because the interiors cover the large rectangle except for internal zero-free boundaries. Let $i$ be the least index with $M_1+\cdots+M_i\geq k$. Then
$$
\gamma_k\in[a_{i-1},a_i],
\qquad a_i-a_{i-1}\leq2^{-m}.
\tag{22}
$$
All positive zeros below $a_{i-1}$ have been counted, and the entire multiplicity in the selected cell has been retained. The construction may put several distinct roots in that cell, or one multiple root; either case proves (22) for every rank assigned to the cell. It never asserts that a cell contains a single distinct root. Consequently it needs neither a test that two roots are equal nor a decision about a root's multiplicity. Repeating this total construction at each requested $m$ is a uniform Cauchy enclosure algorithm for every rank. Nested enclosures may be obtained by intersecting the finitely many returned intervals if desired.

This is coverage of the actual analytic zero occurrences, not an unexplained zero enumeration. Its finite verifiers use the actual function (7), count all zeros in the specified region, and choose the correct cumulative rank under RH. No total algorithm for counting through an arbitrary prescribed zero endpoint is claimed. The finite label $(\sigma,k)$, the short enclosure (22), and a separately printed contour certificate are different outputs; only the first two are needed by the sampling construction.

## 3. Normalization, effective parameters, and the exact parameter boundary

<a id="ou-zero-occurrence-parameters"></a>

A Cauchy name in this proof is an oracle returning on request $j$ a rational $b_j$ with $|b_j-b|\leq2^{-j}$. An ordinary computable positive real has such a name produced by a fixed total program. An arbitrary positive real also has names, which need not be computable. In a relative algorithm each finite oracle query is available; no bound on the physical production time or length of arbitrary oracle responses is implied.

### 3.1 Uniform named probabilities and normalized prefixes

<a id="ou-zero-occurrence-prefixes"></a>

Given a name with the domain promise $b>0$, search for $j$ with $b_j-2^{-j}>0$. This halts and supplies positive rational lower and upper bounds on $b$. Use Section 2.1 to evaluate $\xi$ and $\xi'$ at the named real $s=1/2+b$. Under RH this point has no zero, since $s>1/2$. A search through successively accurate enclosures of $\xi(s)$ therefore finds a positive lower bound for its modulus; division is then effective. Formula (8) gives a name of $Z_b(0)$. It is strictly positive by (11) and the positive occurrence summands, so another terminating nonzero-lower-bound search permits division by it. Thus
$$
A_b=b\,\xi(1/2+b)/\xi'(1/2+b)
\tag{23}
$$
is a uniformly named positive real. Equation (23) is interpreted through the already proved positive quotient in (8), not as division at a possibly unknown zero. In particular, $\xi'$ is nonzero at this argument because $Z_b(0)>0$ and $\xi\ne0$.

There is no singular branch at $b=1/2$: it makes $s=1$, where (7) evaluates the entire function and its derivative directly. We never evaluate the uncancelled zeta pole in (6). The same representation handles all other apparent removable points without an equality test.

Combine (22) and (23) with the positive denominator $b^2+\gamma_k^2$ to compute (2) uniformly in $(\sigma,k)$ and the name. Their sum is exactly one by (8), with all signs and multiplicities. For example, for every rational $0<\epsilon<1$, search through increasing $K$ and increasing precision until a rational certified lower bound exceeds $1-\epsilon$ for the finite sum
$$
M_K=2\sum_{k=1}^K\frac{A_b}{b^2+\gamma_k^2}
\tag{24}
$$
Each candidate calculation is finite. One can take at search stage $t$ the first $t$ ranks and approximate their total within $2^{-t}$. Since $M_t\uparrow1$, eventually its lower enclosure is greater than $1-\epsilon$. The returned data certify
$0\leq1-M_K<\epsilon$, an effective normalized finite-prefix mass bound for the entire law. No effective constant in (11), finite-tail modulus, root equality test, or external tail oracle is needed. Refining (24) changes a certificate, not the sampling law.

For a computable $b$, all these relative computations are ordinary terminating digital computations after substituting its name program. For a noncomputable $b$, they remain relative computations using that name. Thus the theorem retains the original every-real-$b$ law and specifies the effective-input boundary instead of replacing the law by one restricted family.

### 3.2 Why autonomous exact sampling forces a computable width

<a id="ou-zero-occurrence-computable-width"></a>

Fix the model precisely: a sampler is one ordinary finite program with no noncomputable constants, oracle, advice, or initial state. Its only random input is an independent fair-bit stream; it halts almost surely and prints a finite label from the fixed canonical alphabet (1). Deterministic computation can take unbounded time. The following elementary fact applies to this model.

For any such program, the probability of each output label is uniformly computable. Indeed, enumerate the finite bit strings on which a computation halts after exactly those requested bits, together with its finite execution witness. These minimal halting strings form a prefix-free set. Dovetailing all finite simulations and discarding duplicate witnesses effectively enumerates them. For a given label $o$, sums of their dyadic cylinder masses give increasing rational lower bounds $l_o$ on $p_o$. Enumerating all other output labels gives increasing rational lower bounds $r_o$ on $1-p_o$. Almost-sure halting implies $l_o+r_o\uparrow1$. To approximate $p_o$ within $\epsilon$, wait until $l_o+r_o>1-\epsilon$, then use the interval $[l_o,1-r_o]$. This search terminates, including when an atom is zero. It does not assume a computable expected runtime or a computable halting-time tail in advance.

Choose two certified distinct positive heights as follows. Section 2 gives a computable name of $x=\gamma_1$. Enumerate $k,m$ and the enclosures of $\gamma_1$ and $\gamma_k$, until they certify $0<x<y:=\gamma_k$ by disjoint ordered intervals with positive lower endpoint. Unbounded distinct heights and $x>0$ ensure termination. This step does not assume that ranks one and two differ. Put $u=x^2<v=y^2$, and let $P=p_{(+,1)}$, $Q=p_{(+,k)}$. Both probabilities are computable from any autonomous sampler as above, and
$$
P=\frac{A_b}{b^2+u},\qquad Q=\frac{A_b}{b^2+v},\qquad
P>Q>0,\qquad
b^2=\frac{Qv-Pu}{P-Q}.
\tag{25}
$$
The last identity follows by cross multiplying $P(b^2+u)=Q(b^2+v)$. Its denominator is strictly positive; searching the computable difference for a positive lower bound terminates. Arithmetic on computable reals and the nonnegative square root compute $b$. The numerator is positive by the identity and $b>0$, so there is no ambiguous sign or equality branch.

Conversely, for every computable $b>0$, Section 4 constructs such an autonomous sampler by using its total name program. This proves the claimed if and only if. It concerns this actual family, with its certified distinct heights; it is not an obstruction inferred from an unrelated distribution. A real parameter known as a mathematical object, or access to an arbitrary name, is explicitly outside the no-advice model of this necessity argument.

## 4. An effective exact sampler with an additive entropy bound

<a id="ou-zero-occurrence-sampler"></a>

Order the signed labels by $i=2k-1$ for $(+,k)$ and $i=2k$ for $(-,k)$. Write $p_i$ for (2), $S_0=0$, and $S_i=\sum_{j\leq i}p_j$. Every $p_i>0$, $S_i<1$, and $S_i\uparrow1$. The half-open intervals
$$
I_i=[S_{i-1},S_i)
\tag{26}
$$
partition $[0,1)$. A fair-bit tape has a uniform real $U=\sum_{j\geq1}\beta_j2^{-j}$. A dyadic number has two expansions, but the set of tapes representing dyadic endpoints, or any of the countably many $S_i$, has probability zero. The all-ones tape representing 1 is also null.

The construction is as follows. At stage $n=0,1,\ldots$, exactly $n$ fair bits have been read. Put $h_n=2^{-n}$ and let $D_n=[a_n,a_n+h_n]$ be their closed binary cylinder interval, with $D_0=[0,1]$. Perform these finite deterministic operations:

* Obtain from (24) an even finite prefix length $N_n$ with $S_{N_n}>1-h_n$. At $n=0$ any nonempty positive prefix suffices.
* Compute rational enclosures $[L_i,U_i]$ of $S_i$, for $1\leq i\leq N_n$, of width at most $h_n/4$, with $L_0=U_0=0$. These require finitely many named probabilities. In particular $U_i-S_i\leq h_n/4$ and $S_i-L_i\leq h_n/4$.
* If an $i\leq N_n$ satisfies the strict rational inequalities
  $$
  a_n>U_{i-1},\qquad a_n+h_n<L_i,
  \tag{27}
  $$
  print that signed occurrence and halt. Otherwise request one more fair bit and enter stage $n+1$.

Every computation in a stage terminates by Sections 2 and 3; there are only finitely many indices to check. Even a tape that will never halt requests its next bit after finite deterministic work. In particular no positive-probability cylinder can enter an equality semidecision which waits forever before the next bit. All tests in (27) compare rational numbers. They neither inspect the binary digits of an exact real probability nor decide a real equality.

Whenever the algorithm returns $i$, (27) implies $D_n\subset(S_{i-1},S_i)$, so $U$ has the correct interval label. Two indices cannot pass simultaneously because their exact interiors are disjoint. For a tape with $U\in(S_{i-1},S_i)$, $U<1$, eventually $S_{N_n}>S_{i-1}$, so $N_n\geq i$. The cell diameter $h_n$ and enclosure error both tend to zero. Once $5h_n/4$ is smaller than the distance from $U$ to either endpoint, (27) holds. Thus the algorithm halts off a null set, and its output probabilities are exactly $|I_i|=p_i$. No tail occurrence is discarded, conditionally resampled, or renormalized.

Here is an explicit quantitative bit bound. Let $B$ be the halting stage, equivalently the number of fair bits requested. If stage $n$ fails and $U\in I_i$ with $i\leq N_n$, then $U$ lies within $5h_n/4$ of one of that interval's endpoints. Otherwise $a_n\geq U-h_n>S_{i-1}+h_n/4\geq U_{i-1}$, and $a_n+h_n\leq U+h_n<S_i-h_n/4\leq L_i$, proving acceptance. Within $I_i$ the total measure of this endpoint region is at most
$\min(p_i,(5/2)h_n)\leq\min(p_i,4h_n)$.
The uncovered tail beyond $N_n$ has mass less than $h_n$. Previous failures can only reduce the event in question, so
$$
\Pr\{B>n\}\leq\sum_{i\geq1}\min(p_i,4\,2^{-n})+2^{-n}.
\tag{28}
$$
For any $0<p\leq1$, put $r=\lceil\log _2(4/p)\rceil$. Then
$$
\begin{aligned}
\sum_{n\geq0}\min(p,4\,2^{-n})
&\leq rp+\sum_{n=r}^\infty4\,2^{-n}\\
&=rp+8\,2^{-r}
\leq p\bigl(\log _2(1/p)+5\bigr).
\end{aligned}
\tag{29}
$$
The inequalities use $r\leq\log _2(4/p)+1$ and $4\,2^{-r}\leq p$, also when $4/p$ is an exact power of two. The tail-sum formula for a nonnegative integer variable and Tonelli's theorem applied to (28) give
$$
\mathbb E B=\sum_{n\geq0}\Pr\{B>n\}
\leq H(p)+5\sum_i p_i+\sum_{n\geq0}2^{-n}
=H(p)+7.
\tag{30}
$$
Section 5 proves $H(p)<\infty$ for this actual law. To see the universal lower bound, the minimal halting bit strings are prefix-free with masses $q_\ell=2^{-|\ell|}$ totaling one. If leaf $\ell$ outputs $i$, then $q_\ell\leq p_i$. Consequently
$$
H(p)=\sum_\ell q_\ell\log _2(1/p_{i(\ell)})
\leq\sum_\ell q_\ell|\ell|=\mathbb E B,
$$
where grouping and summation are legitimate for the nonnegative terms. This also covers infinite expectations without an unstated integrability assumption.

For comparison, define $\nu(x)=\sum_{n\geq0}(x-2^{-n}\lfloor2^n x\rfloor)$. Here $\nu(x)$ is a probability's binary-tail sum; its argument distinguishes it from the contour count $\nu(C)$ in (19). [D15], Chapter XV, Theorems 2.1 and 3.1, supplies an ideal DDG tree attaining the optimal expected fair-bit count $\sum_i\nu(p_i)$, with
$H(p)\leq\sum_i\nu(p_i)\leq H(p)+2$, including countable vectors when this sum is finite. Its exact-real manipulation/storage and tree/probability access assumptions are retained. Our law has finite entropy, so it has such a mathematical tree. That theorem is not an effective procedure for resolving dyadic probability digits. Equations (24), (27)–(30) prove the separate effective $+7$ result, with total deterministic stages. The number of arithmetic steps in those stages, name-query costs, working memory, and zero-certification costs are not counted as fair bits.

## 5. Law-specific tails, entropy, and moments

<a id="ou-zero-occurrence-moments"></a>

This section fixes an arbitrary real $b>0$; it needs no effective name. All constants and asymptotic thresholds may depend on that fixed $b$. The positive normalizer is finite by (11). From (10),
$$
N_+(T)=\frac{T\log T}{2\pi}+O(T),\qquad
m(T)=O(\log T).
$$
The sequence $\gamma_k\to\infty$ because compact zero sets are finite with multiplicity. At $T=\gamma_k$, the ranks in that full jump satisfy
$N_+(T)-m(T)< k\leq N_+(T)$. Therefore
$$
k=\frac{\gamma_k\log\gamma_k}{2\pi}+O(\gamma_k).
\tag{31}
$$
In particular $k$ is bounded above and below by positive constants times $\gamma_k\log\gamma_k$ for large $k$. Taking logarithms shows
$\log k=\log\gamma_k+\log\log\gamma_k+O(1)$, so $\log k/\log\gamma_k\to1$. Divide (31) by its positive leading term and substitute this last limit to obtain the first formula in (4). With fixed $b$, $b^2/\gamma_k^2\to0$; inserting the first formula in (2) gives the second formula in (4), at both signs and every repeated rank.

For the strict tail, put $f_b(t)=(b^2+t^2)^{-1}$. With the right-closed count $N_+$, finite partial summation gives for $0<T<R$
$$
\sum_{T<\gamma_k\leq R}f_b(\gamma_k)
=f_b(R)N_+(R)-f_b(T)N_+(T)
-\int_T^R f_b'(t)N_+(t)\,dt.
$$
For example, this identity follows by writing each atom's contribution to the integral of the step function; an atom at $T$ is in $N_+(T)$ and cancels, whereas one at $R$ is retained. Thus it includes the complete multiplicity at either endpoint with exactly the displayed strict/weak conventions. Letting $R\to\infty$, the boundary term at $R$ tends to zero by (10), and the nonnegative integral converges. Hence
$$
\sum_{\gamma_k>T}\frac1{b^2+\gamma_k^2}
=-\frac{N_+(T)}{b^2+T^2}
+\int_T^\infty\frac{2tN_+(t)}{(b^2+t^2)^2}\,dt.
\tag{32}
$$
Insert $N_+(t)=c_0t\log t+O(t)$, $c_0=1/(2\pi)$. The boundary main term is $-c_0\log T/T+O_b(1/T)$. In the integral the $O(t)$ part contributes $O_b(1/T)$. Replacing $(b^2+t^2)^{-2}$ by $t^{-4}$ in its main term has error $O_b(\log T/T^3)$: for large $T$, the pointwise relative error is $O_b(t^{-2})$, whose resulting integral is bounded by a constant times $\int_T^\infty\log t/t^4\,dt$. Finally
$$
2c_0\int_T^\infty\frac{\log t}{t^2}\,dt
=2c_0\frac{\log T+1}{T}.
$$
Combining these terms proves that (32) is asymptotic to $c_0\log T/T$. The two sign copies multiply this by $2A_b$, giving the third formula in (4). A multiple zero at $T$ has been entirely excluded, not given half weight. Its possible mass is also $O_b(\log T/T^2)$, smaller than the main tail, consistently with the exact endpoint identity.

For completeness, the moment tests follow from positive-series comparisons, not just a tail heuristic. The second formula in (4) shows that for all sufficiently large $k$, $p_{(\sigma,k)}$ lies between positive fixed multiples of $(\log k)^2/k^2$. Thus
$$
\sum_{\sigma,k} k^q p_{(\sigma,k)}<\infty
\quad\Longleftrightarrow\quad 0\leq q<1,
\qquad(q\geq0).
$$
For $q<1$, logarithmic powers are dominated by a smaller positive power of $k$, giving convergence. At $q=1$, $\sum (\log k)^2/k$ diverges by its integral; for $q>1$ the summands dominate the $q=1$ terms. For heights, the first formula in (4) yields
$$
\gamma_k^q p_{(\sigma,k)}
\sim A_b(2\pi)^{q-2}k^{q-2}(\log k)^{2-q}.
\tag{33}
$$
The series converges for $q<1$. At $q=1$ its comparison is a positive multiple of $(\log k)/k$, whose series diverges. Once $\gamma_k\geq1$, every $q>1$ dominates the first moment. At $q=0$ both moments are the normalized mass one.

For every fixed real $r\geq0$, $\log(2+\gamma_k)=O(\log(2+k))$ and the two logarithms are asymptotic as $k\to\infty$. The series $\sum k^{-2}(\log k)^{r+2}$ converges, for example by the substitution $x=e^u$ in its integral, which becomes an exponential times a fixed power. This proves every claimed nonnegative logarithmic moment. Also
$\log _2(1/p_{(\sigma,k)})=O_b(\log(2+k))$ for large $k$; finitely many initial positive atoms have finite logarithms. Thus $H(p)<\infty$, completing (3). Both sign copies and each multiplicity slot have been included in every series. None of these fixed-$b$ estimates is uniform over all $b>0$, and none is used as the effective tail certificate in (24).

## 6. Finite records and the absence of deterministic finite caps

<a id="ou-zero-occurrence-records"></a>

For $k\geq1$, let $\ell(k)=1+\lfloor\log _2 k\rfloor$. The Elias gamma code of $k$ is $\ell(k)-1$ zeros followed by the $\ell(k)$-bit binary expansion of $k$. It is self-delimiting: the initial zero count determines the length of the following binary part. Prepend one sign bit. The occurrence code has length $2\ell(k)\leq2+2\log _2 k$, so its expected length is finite by Section 5. Its decoded value remains the exact occurrence label even at repeated heights.

Here is a compact rational enclosure payload with an explicit rounding rule. Given $k$ and a requested integer $m\geq0$, obtain from (22) a positive-height interval of width at most $2^{-(m+3)}$, and let $c$ be its rational midpoint. Set $d=2^{m+2}$ and choose the nearest integer $r$ to $dc$, with a fixed rule at rational ties. Since $c>0$, $r\geq0$. Its error satisfies
$$
|\gamma_k-r/d|
\leq2^{-(m+4)}+2^{-(m+3)}
<2^{-(m+2)}=1/d.
$$
Thus $[(r-1)/d,(r+1)/d]$ is an enclosure of width $2^{-(m+1)}\leq2^{-m}$. Multiply it by the stored sign and reverse endpoints for the negative sign. Encode $r+1$ by the same self-delimiting positive-integer code; encode $m+1$ too if $m$ is not an external fixed request. The rational interval is recovered from these integers, so its endpoints need not be printed as unrestricted rational fractions.

The chosen integer obeys $r+1\leq 2^{m+2}(\gamma_k+1)+2$. Therefore its code length is $O(m+1+\log(2+\gamma_k))$. The precision header has length $O(\log(m+2))\leq O(m+1)$. Adding the occurrence code proves (5), with absolute coding constants. At every fixed $m$ the expected length is finite because the required logarithmic moments are finite. All steps generating this particular compact payload terminate by Section 2; no bound on their expected number of arithmetic operations follows.

This payload is a rational approximation with an exact rank label. If a consumer additionally requires a fully printed analytic count certificate, its meshes, function enclosures, contours, and quadratures can be supplied by retaining the successful finite witnesses of Section 2. Their lengths and generation costs have not been bounded by (5). Nor does (5) bound live working memory during the searches, an arbitrary policy's retained transcript, or the cost of acquiring physical records. At a fixed finite number of batches, fixed-precision compact records alone have finite expected total length by linearity; the rest of an adaptive transcript is an additional specified resource.

Every label of (1) has positive mass in (2), so the support is infinite. If a deterministic bound $D$ on fair-bit queries existed for an exact sampler, there would be at most $2^D$ full bit-prefix possibilities; deterministic computation on those possibilities could produce only finitely many labels. This contradicts the infinite positive support. Over a finite alphabet there are only finitely many strings of bounded length, so no injective occurrence code has a deterministic finite length cap. A deterministic finite bound on ordinary bit/output-machine steps bounds both queried bits and printed symbols, and gives the same contradiction. These are worst-case impossibilities in the declared machine models. They do not conflict with (3), finite expected compact length, or almost-sure termination.

## 7. Actual-law cost separation and the remaining cost obligations

<a id="ou-zero-occurrence-costs"></a>

### 7.1 Sequential inversion and positive linear charges

<a id="ou-zero-occurrence-linear-cost"></a>

In the ideal exact-real sequential inversion model, compare a real uniform $U$ successively with $S_1,S_2,\ldots$ and stop at its first selected interval. With the one-based label index $i$ of Section 4, the number of comparisons is $i$ almost surely, ignoring null equalities. This is exactly [D3]'s $X+1$ with $X=i-1$. Since $i\geq k$, Section 5 proves its expected comparison count infinite. If one first selects a positive rank from the paired masses and subsequently uses a sign bit, sequential rank inversion likewise costs $k$ comparisons and has infinite expectation.

A fixed finite cached prefix does not remove this divergence. After bypassing at most $L$ sequential comparisons, the remaining count is at least $(i-L)_+$, whose expectation is infinite: if it were finite, $i\leq L+(i-L)_+$ would have finite expectation. The cache may improve finite initial work, but it cannot change the divergent rank tail in this model.

More generally let $C\geq0$ be an actual extended-valued cost for one draw, including any internal randomness. If for some $c>0$ and $k_0$ its conditional expected cost given $(\sigma,k)$ is at least $ck$ for every $k\geq k_0$ and both signs, then $\mathbb E C=\infty$. The same conclusion holds for an eventual lower bound $c\gamma_k$. It also holds when the lower bound is pathwise, since then it holds conditionally. The divergent first moments in Section 5 prove these assertions after deleting a finite initial sum. Bounds on an event or subset require that subset's own weighted lower sum to diverge; the assertion is not silently extended to arbitrary sparse subsets.

These conclusions concern specified algorithms or charges. They are not lower bounds of infinite expected runtime for every exact sampler. In particular Section 4's finite expected bit count measures a different resource from sequential ideal comparisons.

### 7.2 The exact expectation to be bounded

<a id="ou-zero-occurrence-cost-integral"></a>

For any nonnegative actual cost $C$, define $c(o)=\mathbb E[C\mid O=o]$, an extended number well defined because every $p_o>0$. Tonelli's theorem gives
$$
\mathbb E C=\sum_o p_o c(o)
=\int_0^\infty\Pr\{C>s\}\,ds.
\tag{34}
$$
One proof is to write $C=\int_0^\infty\mathbf1_{\{C>s\}}ds$, interchange nonnegative sums/integrals, and partition by the disjoint events $O=o$. No signed cancellation or prior integrability is needed.

For a deterministic finite adaptive horizon $K$, write $H_{a-1}$ for the actual full prebatch history, and suppose the conditional source law is $p_ow_j$ as in Section 8. If $C_a\geq0$ and $c_a(h,o,j)=\mathbb E[C_a\mid H_{a-1}=h,O_a=o,J_a=j]$, then, with the usual almost-everywhere kernel convention,
$$
\mathbb E\sum_{a=1}^K C_a
=\sum_{a=1}^K\int
\sum_{o,j}p_ow_j c_a(h,o,j)\,dP_{H_{a-1}}(h).
\tag{35}
$$
Conditional Tonelli followed by the tower property proves this identity, including infinite values. If an actual sampler lacks that conditional law, replace $p_ow_j$ by its actual conditional kernel in (35). A marginal law, or an ideal process's kernel, cannot substitute for it.

For fixed finite constants, a supplied upper profile $c(o)\leq M(1+(\log(2+k))^r)$, $r\geq0$, is integrable by Section 5. So is $M(1+\gamma_k^q)$ with $0\leq q<1$. A history-dependent coefficient needs its corresponding integrated bound in (35); pointwise finiteness at each history alone does not provide a finite expectation. The word “sublinear” without a quantitative integrable profile is insufficient: the profile $\gamma_k/\log(2+\gamma_k)$ is sublinear in height, but (33) and $\log\gamma_k\sim\log k$ make its weighted series comparable to $\sum_k1/k$, which diverges.

For the native consumer, at its fixed precision/calibration targets, let $c_{\rm occ}$, $c_{\rm sample}$, $c_{\rm select}$, $c_{\rm cal}$, and $c_{\rm reference}$ be the actual conditional expected nonnegative charges for the following tasks, with any internal randomness already averaged:

* $C_{\rm occ}$: acquiring the exact occurrence label and the requested signed-height approximation, and any separately required analytic/physical record certificate;
* $C_{\rm sample}$: obtaining the fair bits or other certified random inputs and executing probability, prefix, and analytic-certification computations for the occurrence draw;
* $C_{\rm select}$: selecting the preparation word or table entry using the supplied record and the actual selection certificates;
* $C_{\rm cal}$: acquiring and maintaining the specified coin, gate, source, and readout calibration certificates;
* $C_{\rm reference}$: acquiring, maintaining, and, where required, jointly returning reference/memory systems with the prescribed spectator-inclusive guarantee.

For their sum, the residual expected-cost obligation is exactly
$$
\sum_{a=1}^K\int\sum_{o,j}p_ow_j
\bigl(c_{\rm occ}+c_{\rm sample}+c_{\rm select}
+c_{\rm cal}+c_{\rm reference}\bigr)(a,h,o,j)
\,dP_{H_{a-1}}(h)<\infty,
\tag{36}
$$
with initialization and genuinely one-time costs additionally charged when incurred. A certified reusable cost follows its reuse contract; it is neither automatically multiplied per copy nor automatically free thereafter. The [logical resource formulas (36)–(38) in L](appendix-g-conditional-li-history.md#conditional-li-costs) bound logical totals under a producer cap. They are distinct from (36) here, which concerns full acquisition/runtime integrability. This page supplies terminating mathematical record-generation subroutines and finite expected fair-bit consumption. It gives no growth bound for deterministic search costs and no apparatus costs, so it does not discharge (36).

## 8. The conditional source kernel and the unchanged native consumer

<a id="ou-zero-occurrence-kernel"></a>

### 8.1 Fresh initialization as an explicit premise

<a id="ou-zero-occurrence-freshness"></a>

Fix $b>0$ and a name used by the sampler. At each batch let $\mathcal G$ contain the full reached prebatch classical history, the already selected policy configuration, and every relevant retained classical memory variable. For quantum memory, the corresponding freshness assumption is a product fair-tape state with the entire conditional retained quantum state; fictitious simultaneous classical values are not assigned to noncommuting observables. The mathematical classical version is
$$
\Pr\{\text{new tape begins with }v\mid\mathcal G\}
=2^{-|v|}\quad\text{almost surely, for every finite bit word }v.
\tag{37}
$$
The sampler is separately initialized, with no previous partially consumed tape, saved output, or hidden prior sampling state. Its algorithm and parameter law are the fixed ones above. An implementation may choose a measurable history-dependent implementation or name of the same real parameter only if its conditional program still has that same law at each reached history; such a variant is an extra instantiated premise, not a consequence of a name's marginal correctness.

For the fixed implementation, the event of output $o$ is the disjoint union of its minimal halting cylinders. Apply (37) to each cylinder and use conditional monotone convergence. Their conditional masses sum to the same value $p_o$ computed in Section 4. Their total mass is one, so conditional probability of nontermination is zero almost surely. Thus
$$
\Pr\{O=o\mid\mathcal G\}=p_o\quad\text{almost surely for every }o.
\tag{38}
$$
Because the alphabet is countable, one common full-measure set can be chosen for all labels. If a discrete history $h$ has positive probability, integrate (38) on $\{H=h\}$ and divide by its positive probability to obtain $\Pr(O=o\mid H=h)=p_o$. This establishes the claim at every positive-probability discrete history, not just a marginal average. At a null history, a regular conditional distribution is defined only up to versions; it may be assigned $p$ by convention. This convention is not evidence about an apparatus on an unreached history. On standard finite/countable history spaces, or standard Borel extensions when used, these kernels are well defined with that usual almost-everywhere qualification.

Let the existing exact nominal lottery independently supply $J$ with weights $w_j$, in the strong conditional sense
$\Pr(J=j\mid\mathcal G,\text{occurrence tape})=w_j$. Then the tower property and (38) give
$$
\Pr\{O=o,J=j\mid\mathcal G\}=p_ow_j.
\tag{39}
$$
For $w_j=0$, (39) simply gives zero; no conditional division on that event is used. This proof assumes the exact $J$ contract and does not construct a support/equality decision procedure for it from arbitrary real parameter names. The law of $b$ is fixed through the horizon. Adaptive calibration changes may occur as in [L], but they do not change (2) or the nominal $w_j$.

Condition (37), including the independence from relevant memory, is a MODEL input for an actual random source. Mathematical fair-bit algorithms do not certify it physically. A correct occurrence marginal, the distribution of one producer output, or the return of a reference marginal does not prove (37) or (39). For instance, drawing one $O_*\sim p$ and reusing it gives the correct marginal every time but conditional future occurrence $O_*$ after the first recorded draw; since every $p_o<1$, that kernel differs from (38). This falsifies precisely the assertion that correct single-draw marginals imply fresh conditional draws. It is the same source distinction retained in [L], Section 6's sampler paragraph, and requires no new concentration argument.

### 8.2 Supplied conditions and retained contracts

<a id="ou-zero-occurrence-consumer"></a>

Use exactly the source experiment: the occurrence is persistent within a batch; signs and multiplicity slots remain separate; the selected harmonic, preparation sign and common octant rotor are not leaked to the fixed detector; routes have the stated equal priors; ties use their prescribed fair kernel. The detector guesses first. Retained route truth is then compared with the guess to form $U$, and retained $J$ supplies the score. All draws and scoring records are retained. The mathematical history used to condition a theorem is not an extra detector input.

For reference, put $\theta_o=2\arctan(1/(2\gamma_o))$, $d_n(o)=1-\cos(n\theta_o)$, and use the same real signed-occurrence convention $\lambda_n=\sum_o d_n(o)$ as [L]'s [score formulas (1)–(5)](appendix-g-conditional-li-history.md#conditional-li-score). Convergence also follows directly here: the geometric factorization of $1-e^{in\theta}$ gives $d_n\leq n^2d_1=n^2/[2(\gamma_o^2+1/4)]$, and (11) makes this positive majorant summable. For $n\geq1,t\geq2$, retain exactly [L]'s gain (6),
$$
g=g_t=\begin{cases}
\tfrac14\sqrt{1-2^{1-t}},&t\text{ odd},\\
\tfrac18(1+\sqrt{1-2^{2-t}}),&t\text{ even},
\end{cases}\qquad 0<g_t<1/4.
$$
Put
$$
\delta=b^2-1/4,\quad a_0=n+2\delta,\quad
a_j=2(n-j)\ (1\leq j<n),\quad a_n=-2\delta.
$$
When the mathematically specified active set $I_n=\{1\leq j\leq n:a_j\ne0\}$ is nonempty, take the fixed nominal table $0<v_j\leq1$ on $I_n$, weights $w_j=|a_j|/(v_jT_v)$, $T_v=\sum_{I_n}|a_j|/v_j$, and unchanged score
$$
c=\frac{ga_0}{2A_b},\qquad R=\frac{T_v}{4A_b},\qquad
X=c+\frac{T_v\operatorname{sgn}(a_J)}{2A_b}(U-1/2)
\in\{c-R,c+R\}.
\tag{40}
$$
There is no $\lambda_n$ input. Equation (39) supplies the conditional-sampling part of clause 1 of [L]'s [calibration contract](appendix-g-conditional-li-history.md#conditional-li-calibration). Persistent within-batch occurrences, postguess records, detector restrictions, the actual conditional shared-rotor/equal-prior/fair-tie kernels, and calibration certificates remain separate premises. When that page's actual conditional calibration and budget also hold, reuse its [risk formulas (16), (18)](appendix-g-conditional-li-history.md#conditional-li-risk) for deterministic finite $K$. Its [iid formula (20)](appendix-g-conditional-li-history.md#conditional-li-iid) needs the additional iid complete-batch premise. Likewise its [whole-process formulas (24)–(28)](appendix-g-conditional-li-history.md#conditional-li-process) need the separate spectator/memory comparison for the entire process. Scalar conditional output probabilities do not certify that quantum joint-channel contract.

In particular, [L]'s [deterministic finite primitive-slot cap](appendix-g-conditional-li-history.md#conditional-li-process) is not a deterministic cap on this sampler's individual bit queries or arithmetic steps. Treating an exact occurrence kernel as one abstract slot still requires a separate certificate for its full joint action on retained systems. Expanding it into bit-level operations gives unbounded possible length by Section 6; finite expected bit consumption cannot establish a deterministic finite-slot premise.

Section 6's rational signed-height enclosure supplies any requested mathematical accuracy. In particular, choosing $m$ with $2^{-m}\leq\delta_\phi/128$ gives a midpoint error no larger than this, as required by the [fixed-loop producer's height reader](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate). Its [finite rational-turn and selection proof](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-fixed-loop-compiler) and [phase, reset and joint-reference contracts](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary) remain the producer's responsibility. This replaces the mathematical analytic approximation provider. Actual records, source calibration, physical memory and costs retain their contracts; termination of a digital subroutine does not certify them.

The exact boundaries remain as follows. At $t=1$, $g_1=0$; the native target is zero and one uses zero score, with no division by $g_1$. Exactly $n=1,b=1/2$ makes the harmonic active set empty. The original identity $d_1(o)/p_o=1/(2A_b)$ and normalization give $\lambda_1=1/(2A_b)$, so the source's constant score $X=g_t/(2A_b)$ needs no lottery or sampling for that estimator. The occurrence-law theorem itself remains valid there. At $n=1,b\ne1/2$, only order one is active. At $b=1/2,n\geq2$, the truly zero top coefficient is omitted. These are mathematical case statements; the occurrence algorithm never tests $b=1/2$. No procedure for deciding that equality or the zero support of $J$ from an arbitrary Cauchy name is assumed. Operational use of a case-specific nominal $J$/score interface retains its existing exact contract or separately provided case information. A high-height phase-zero limit is not an additional finite occurrence, and no discarded or selected failure is used to modify the full law.
## 9. Scope of the references

<a id="ou-zero-occurrence-references"></a>

* **[RH]** The book's *Riemann Zero Spectrum*, Section 3.1, declaration `D5/S3/Zeros/GRH.riemannHypothesis`. It supplies the location of classical zeta zeros on the critical line; effective access and sampling on this page are written deductions.
* **[P]** The opening paired-Hadamard logarithmic-derivative normalization in C.7, *Poisson Preparations and Clock Readouts*. Here the center is $u=0$, the width is $b>0$, and both signs and all analytic multiplicities are retained. General centers and numerical preparations keep their original scope.
* **[G]** The book's *Finite Li Estimation and Phase Access*: the [finite Fejer estimator](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fejer-estimator), [fixed-radius score and costs](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-fixed-radius-score), and [rational record table](appendix-g-finite-li-phase-access.md#mirror-arc-qomega-route-rational-record-table). We reuse their independent score, readout and error proofs.
* **[N1]** NIST *Digital Library of Mathematical Functions*, 25.4.4, the completion identity (6).
* **[N2]** NIST DLMF, 25.5.13, the zeta theta integral, with its $s\ne1$ restriction before completion and analytic continuation. Formula (7), Section 2.1 and Section 2.2 prove the entire effective representation and removable values here.
* **[N3]** NIST DLMF, 25.5.14, $\omega(x)=\sum_{n\geq1}e^{-n^2\pi x}$. Effective zero access is not imported from these three identities.
* **[N4]** NIST DLMF, 5.2(i), Euler's integral and analytic continuation: $\Gamma$ has no zeros and has simple poles at the nonpositive integers. This handles ordinary completion factors; Section 2.2 treats the exceptional completion values separately.
* **[BPT]** Richard P. Brent, David J. Platt, Timothy S. Trudgian, *Accurate estimation of sums over zeros of the Riemann zeta-function*, *Mathematics of Computation* **90** (2021), 2923–2935, [DOI:10.1090/mcom/3652](https://doi.org/10.1090/mcom/3652). We use [arXiv:2009.13791v1](https://arxiv.org/pdf/2009.13791v1), the Introduction's analytic-multiplicity/half-endpoint convention and Section 2, equations (4)–(6), $N=L+Q$, $Q=O(\log T)$. Equation (10) explicitly converts to a right-closed count. Neither tail Theorem 1 nor its numerical small-height extension is used.
* **[D3]** Luc Devroye, *Non-Uniform Random Variate Generation*, Springer (1986), Chapter III, Section 2.1, p. 85. The ideal exact-real sequential comparison count is $X+1$, instantiated here with $X=i-1$; this gives no arithmetic/provider runtime bound.
* **[D15]** The same book, Chapter XV, Theorems 2.1 and 3.1, pp. 772–773 and 778–779. Its DDG optimum retains the exact-real/tree-access model. This page proves the effective $+7$ construction in (24), (27)–(30).
* **[L]** The book's *Conditional Li Scores and Reusable Memory*: [conditional calibration](appendix-g-conditional-li-history.md#conditional-li-calibration), [risk formulas (16), (18)](appendix-g-conditional-li-history.md#conditional-li-risk), [iid formula (20)](appendix-g-conditional-li-history.md#conditional-li-iid), [whole-process formulas (22)–(28)](appendix-g-conditional-li-history.md#conditional-li-process), and [actual resource formulas (36)–(38)](appendix-g-conditional-li-history.md#conditional-li-costs). Section 8 retains its actual contracts at their exact scopes.

[RH]: ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh
[P]: ch03-s04-poisson-preparations-and-clock-readouts.md
[G]: appendix-g-finite-li-phase-access.md
[N1]: https://dlmf.nist.gov/25.4#E4
[N2]: https://dlmf.nist.gov/25.5#E13
[N3]: https://dlmf.nist.gov/25.5#E14
[N4]: https://dlmf.nist.gov/5.2#i
[BPT]: https://arxiv.org/pdf/2009.13791v1
[D3]: https://luc.devroye.org/chapter_three.pdf
[D15]: https://luc.devroye.org/chapter_fifteen_1.pdf
[L]: appendix-g-conditional-li-history.md
