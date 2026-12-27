# Actual Xi Scalar Acquisition and Finite-Window Simplicity Semidecision {#sec-om-appc-actual-xi-acquisition}

The [upper-peak certificate for infinite occurrence spectra](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-infinite-adaptive-certificate) needs complete readings; a truncated zero list cannot stand in for the whole source. For the actual Riemann xi function, this section constructs a mathematically computable supplier: identify the exact scalar from the compensated zero expansion, obtain rational reports from a pole-free theta integral with proved errors, then compose with closed-window bisection. Two further mechanisms dispense with RH: a total contour count with disjoint one-zero disks, and a finite cover directly excluding common zeros of the function and its derivative. Apart from the frozen declaration cited in the [collision example](#sec-om-appc-contour-collision), all new arguments are **manual derivations**. That declaration concerns only the values and increments of two quadratics, not xi. No certified xi evaluator is implemented or run here, no actual zero window has been certified simple, and no all-height simplicity theorem is proved.

## The Actual Compensated Expansion Fixes the Complete Reading {#sec-om-appc-xi-scalar-identity}

Use exactly the library's entire function $\xi=\mathtt{xiReading}$. For $s\ne0,1$,

$$
\xi(s)=\frac{s(s-1)}2\pi^{-s/2}\Gamma(s/2)\zeta(s),
\qquad \xi(0)=\xi(1)=\frac12.
$$

At poles of $\Gamma(s/2)$, the Gamma–zeta product in this formula is understood by analytic continuation, rather than by multiplying totalized special-function values. Every scalar upper-peak probe below has $\operatorname{Re}s>1/2$ and avoids these poles.

Write $L=\xi'/\xi$, using the quotient only at nonzeros. The library's [normalized resolvent identity](https://github.com/the-omega-institute/trureturing/blob/1ae44ef889589c757a43a8c922bb91d4835d4638/D5/S3/Zeros/Resolvent/XiNormalizedResolvent.lean#L311) gives the absolutely convergent expansion for complete nontrivial-zero data

$$
\sum_n m_n\left(\frac1{s-\rho_n}+\frac1{\rho_n}\right)=L(s)-L(0).
$$

Here the $\rho_n$ are distinct and $m_n$ are positive integer analytic multiplicities. The [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $\rho_n=1/2+i\gamma_n$ with $\gamma_n\in\mathbb R$; existing zero summability gives $\sum_n m_n/(1+\gamma_n^2)<\infty$. Keep both signs of the ordinates and every multiplicity. These data are proof objects, not inputs to the algorithm below.

Fix rational $c$ and positive rational $h$, and put $s=1/2+h+ic$, $s^*=1-\overline s=1/2-h+ic$. Actual xi zeros are exactly the nontrivial zeros, so RH makes both values nonzero; when $s=1$, use the entire value $1/2$. Reflection, conjugation and their differentiated identities give $L(s^*)=-\overline{L(s)}$. Subtract the two absolutely convergent expansions first, canceling $L(0)$ and **every compensator**. Termwise,

$$
\frac1{h+i(c-\gamma_n)}-\frac1{-h+i(c-\gamma_n)}
=\frac{2h}{(c-\gamma_n)^2+h^2},
$$

so the complete unit-occurrence reading is

$$
U_h(c):=\sum_n\frac{m_nh^2}{(\gamma_n-c)^2+h^2}
=h\operatorname{Re}L(1/2+h+ic).
$$

This extends the library's existing [zero-center anchor formula](https://github.com/the-omega-institute/trureturing/blob/1ae44ef889589c757a43a8c922bb91d4835d4638/D5/S3/Analytic/ShiftedXiPoisson/ActualXiInteriorCoefficient.lean#L147), rather than constructing another zero theory. The exact xi expansion fixes the background to zero; a model multiplied by an extra entire function cannot inherit this formula without proof. No divergent uncompensated complex series is used and no tail is omitted.

## A Pole-Free Theta Integral with Explicit Enclosures {#sec-om-appc-xi-theta-enclosures}

Put $\psi(x)=\sum_{n\ge1}e^{-\pi n^2x}$. Throughout the complex plane,

$$
\begin{aligned}
I(s)&=\int_1^\infty\psi(x)\bigl[x^{s/2-1}+x^{(1-s)/2-1}\bigr]\,dx,\\
J(s)&=\int_1^\infty\psi(x)\frac{\log x}{2}
\bigl[x^{s/2-1}-x^{(1-s)/2-1}\bigr]\,dx,\\
a(s)&=s(s-1)/2,\\
\xi(s)&=1/2+a(s)I(s),\\
\xi'(s)&=(s-1/2)I(s)+a(s)J(s).
\end{aligned}
$$

To check the normalization, first split the Mellin integral for completed zeta at one in $\operatorname{Re}s>1$. In the lower part substitute $x=1/y$ and use $1+2\psi(x)=x^{-1/2}[1+2\psi(1/x)]$. The two elementary integrals contribute $-1/s-1/(1-s)$; the remainder is $I(s)$. Multiplication by $a(s)$ gives exactly the constant $1/2$. Exponential theta decay dominates the integrals and their derivatives uniformly on each compact set of $s$, so $I$ is entire and $I'=J$. Analytic continuation gives the formulas also at $0,1$. This respects the library's pole-removed completed-zeta convention and does not redefine xi.

Explicit effective errors avoid replacing the reading oracle with an integral oracle. For fixed rational complex $s=\sigma+it$, choose an integer $k\ge0$ and rational $B$ satisfying

$$
k\ge\sigma/2-1,\qquad k\ge(1-\sigma)/2-1,
\qquad B\ge|\sigma|+|t|+3.
$$

Write $\alpha=s/2-1$, $\beta=(1-s)/2-1$, $q=x^\alpha+x^\beta$ and $r=(\log x/2)(x^\alpha-x^\beta)$, using the real logarithm for powers of positive $x$. Since $|\alpha|+|\beta|\le|s|+5/2\le B$ and $\log x\le x$, for $x\ge1$,

$$
|q|\le2x^k,\quad |r|\le x^{k+1},\quad
|\partial_xq|\le Bx^k,\quad
|\partial_xr|\le(1+B/2)x^k.
$$

Let $\psi_N$ sum only $1\le n\le N$, with $N\ge1$, and put $a_N=3(N+1)^2$. Using $3<\pi<4$, $e^{-3}<1/2$ and $n^2\ge(N+1)^2+j$ when $n=N+1+j$, geometric summation gives

$$
\begin{aligned}
0\le\psi(x)&\le2e^{-3x},&
0\le\psi(x)-\psi_N(x)&\le2e^{-a_Nx},\\
\psi_N(x)&\le2,&
|\psi_N'(x)|&\le4\sum_{n\ge1}n^2 2^{-n}=24.
\end{aligned}
$$

For $a>0$, integer $j\ge0$ and $X\ge1$, integration by parts, inducting from $j=0$, gives

$$
E_j(X;a):=e^{-aX}\sum_{v=0}^j
\frac{j!}{(j-v)!}\frac{X^{j-v}}{a^{v+1}}
=\int_X^\infty x^je^{-ax}\,dx.
$$

Choose rational $X>1$. Replacing each complete integral by $\psi_N$ on $[1,X]$ gives respective absolute errors at most

$$
\delta_I=4E_k(X;3)+4E_k(1;a_N),\qquad
\delta_J=2E_{k+1}(X;3)+2E_{k+1}(1;a_N).
$$

The first term controls the infinite integration tail; the second conservatively integrates the omitted theta tail to infinity. Both can be made arbitrarily small. The two truncated integrands have derivative norm bounds on $[1,X]$

$$
C_I=(48+2B)X^k,\qquad
C_J=24X^{k+1}+(2+B)X^k.
$$

A left Riemann sum with $m$ equal subintervals therefore adds respective errors at most $C_I(X-1)^2/(2m)$ and $C_J(X-1)^2/(2m)$. Integrate the difference from the left endpoint using $C|x-x_{\mathrm{left}}|$ on each subinterval and sum; the argument also holds for complex values. If each node integrand report has error at most $\eta$, add $(X-1)\eta$.

All nodes are rational. Rational range reduction and series with remainders give arbitrarily fine enclosures of $\pi,\exp,\log,\sin,\cos$; complex powers are compositions of these functions. Finite node computations thus return rational complex centers with proved absolute radii. First increase $X,N$ until both tail errors fit their budgets, then increase $m$ and refine the node enclosures. The displayed bounds prove that each search terminates. Use rational outward upper bounds for exponentials in the tail estimates too. Combining the resulting $I,J$ reports with the xi formulas constructs, for arbitrarily small positive rational $\varepsilon_a,\varepsilon_b$, rational complex $a,b$ such that

$$
|\xi'(s)-a|\le\varepsilon_a,\qquad
|\xi(s)-b|\le\varepsilon_b.
$$

Specifically, errors $d_I,d_J$ in $I,J$ propagate as $|a(s)|d_I$ and $|s-1/2|d_I+|a(s)|d_J$, using rational upper bounds on the coefficient norms. At $a(s)=0$, use the exact xi value and remaining derivative formula; never divide by $s$ or $s-1$. This proves the computable existence of a certified evaluation construction. It supplies no implementation, actual run or efficient bit-complexity bound.

## Quotient Refinement Terminates at Each Probe {#sec-om-appc-xi-quotient-refinement}

For these reports put $r=\max(|\operatorname{Re}b|,|\operatorname{Im}b|)$ and $A=|\operatorname{Re}a|+|\operatorname{Im}a|$. When $d=r-\varepsilon_b>0$, we have $|b|\ge r>0$, $|\xi(s)|\ge d$, and

$$
\left|\frac{\xi'(s)}{\xi(s)}-\frac ab\right|
\le\frac{\varepsilon_a}{d}+\frac{A\varepsilon_b}{dr}.
$$

Write the difference as $(\xi'-a)/\xi+a(b-\xi)/(\xi b)$ and bound the two terms. Consequently the rational numbers

$$
u=h\operatorname{Re}(a/b),\qquad
e=h\left(\frac{\varepsilon_a}{d}+\frac{A\varepsilon_b}{dr}\right)
$$

satisfy $|u-U_h(c)|\le e$. Refine both radii toward zero until $d>0$ and $e\le1/10$. Since frozen RH guarantees xi is nonzero here, $b$ tends to a nonzero value, $r$ to a positive number, and $A$ stays bounded. Both tests eventually pass without an advance lower bound for xi. The quotient $a/b$ is exactly rational complex; any additional rounding needs its own error allowance.

The theta integral itself uses no RH. RH identifies the quotient with the complete positive reading and guarantees per-request quotient termination. This uses the existing proof and is not an independent RH proof. Per-query termination gives no uniform precision or runtime bound as $h$ shrinks or $|c|$ grows.

## An Oracle-Free Semidecision on a Closed Rational Window {#sec-om-appc-xi-window-semidecision}

Fix rational $A<B$ and run the existing upper-peak bisection on $I=[A,B]$. For each closed cell $[a,b]$, take $h=b-a$, $c=(a+b)/2$, and obtain $u,e$ as above. Accept only when $u+e<8/5$; otherwise split into two closed children and process breadth first. All cell data and comparisons are rational, and each acquisition terminates.

Every occurrence in the cell lies within $h/2$ of its center and contributes at least $4/5$ to $U$. Two occurrences, including a double zero or two occurrences at an endpoint, force $U\ge8/5$ and cannot be accepted. A finite accepted cover therefore proves all nontrivial zeros in the window simple, with no zero-list or count input.

Conversely, suppose all zeros in $I$ are simple, and choose any $R>0$. Reciprocal-square summability gives finitely many occurrences in $[A-R,B+R]$, say $N_R$. Its repeated exterior values stay a positive distance from $I$, and its distinct values have positive minimum separation. Hence some $r_0>0$ makes every radius-$r_0$ neighborhood centered in $I$ contain at most one local occurrence. All other local terms total at most $h^2N_R/r_0^2$, and the complete exterior coefficient $C_R$, already proved finite in the [upper-peak certificate for infinite occurrence spectra](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-infinite-adaptive-certificate), bounds every exterior term. Thus

$$
U_h(c)\le1+h^2(N_R/r_0^2+C_R).
$$

At sufficiently deep levels the added term is at most $1/8$, and every allowed report satisfies

$$
u+e\le U_h(c)+2e\le\frac98+\frac15=\frac{53}{40}<\frac85.
$$

Only finitely many cells precede that level, each evaluation terminates, and every reached cell at that level accepts. The whole algorithm therefore **terminates exactly when all zeros in the closed window are simple**. A multiple zero leaves a failed child containing it at every level, including shared endpoints, preventing termination. The $r_0,N_R,C_R$ used in this termination proof are existential proof objects, not hidden algorithm inputs.

This removes the oracle requirement for a single complete reading. The unimplemented mathematical construction is still not an executed certified program. An unfinished search gives no negative conclusion, no uniform stopping depth for arbitrary simple windows has been computed, and no all-height simplicity follows. With a supplied finite depth the search terminates and labels unresolved leaves INCONCLUSIVE. Only the preceding effective quantitative bounds and separation-or-repetition promise turn it into two-way finite discrimination. Rational probe positions are exact in this mathematical computation; physical registration still needs a position-error budget. General Hecke, Dedekind and Artin GRH, and the actual-source realization and global transfer problems of independent RH routes, remain separate.

## Total Contour Counts and One-Zero Disks Without RH {#sec-om-appc-contour-certificate}

Positive scalar peaks need real-zero location; a complex contour can count every zero inside the contour directly. The following **manual derivation** assembles the classical argument principle and Rouche method into a finite rational certificate. It claims neither a new complex-analysis principle nor an implemented verifier.

Let $f$ be a nonzero entire function. Assume rational complex enclosures of $f,f'$ at every rational complex point can be obtained with any requested positive rational absolute error, with each request terminating. On every closed rational rectangle, assume computable positive rational bounds $M_1\ge|f'|,M_2\ge|f''|$. Fix a closed rational rectangle $K$, allowing a degenerate segment. A certificate chooses an open rational rectangle $R$ strictly containing $K$, certifies its boundary nonvanishing and total interior zero count $k\ge0$ with analytic multiplicities, then supplies $k$ pairwise-disjoint closed rational disks strictly inside $R$, each containing exactly one zero. The disks need not cover $K$ geometrically: the total count excludes all other zeros. The case $k=0$ certifies zero-freeness.

**Errors on the entire boundary.** Subdivide $\partial R$ counterclockwise into rational axis-parallel panels, with consecutive vertices $z_j$ and the final vertex equal to the first. Put $d_j=z_{j+1}-z_j$, $\ell_j=|d_j|$, so $\ell_j$ is rational. At each left endpoint obtain

$$
|f(z_j)-a_j|\le e_{0j},\qquad
|f'(z_j)-b_j|\le e_{1j},
\qquad 0<r_j\le|a_j|,\quad A_j\ge|b_j|.
$$

Here $a_j,b_j$ are rational complex numbers; the other quantities are rational, with nonnegative errors. Squared comparisons and square-root bisection supply rational norm brackets. Use derivative bounds on closed $R$ and require a common rational $\delta>0$ such that

$$
r_j-e_{0j}-M_1\ell_j\ge\delta>0.
$$

Integrating $f'$ along each panel gives $|f|\ge\delta$ on the entire boundary, including every corner and the closing panel. Split the quotient difference as $(f'-b_j)/f+b_j(a_j-f)/(fa_j)$ to obtain the node error and boundary derivative bound

$$
\eta_j=\frac{e_{1j}}\delta+\frac{A_je_{0j}}{\delta r_j},\qquad
\left|\frac{f'(z_j)}{f(z_j)}-\frac{b_j}{a_j}\right|\le\eta_j,
\qquad B=\frac{M_2}\delta+\frac{M_1^2}{\delta^2}\ge|(f'/f)'|.
$$

The rational complex quadrature and rational error therefore satisfy

$$
Q=\sum_jd_j\frac{b_j}{a_j},\qquad
E=\sum_j\ell_j\eta_j+\frac B2\sum_j\ell_j^2,
\qquad
\left|\int_{\partial R}\frac{f'}f\,dz-Q\right|\le E.
$$

For the last estimate, integrate $|g(z)-g(z_j)|\le B|z-z_j|$ on each panel, where $g=f'/f$. This contributes $B\ell_j^2/2$, and the node error adds $\ell_j\eta_j$. The complex increment $d_j$ retains orientation; the contour integral has not been replaced by an arc-length integral.

**Recognizing an integer with rational inequalities.** Take a rational enclosure $|\pi-p_0|\le e_\pi$, with $p_-=p_0-e_\pi>0$. For a proposed integer $k\ge0$ define

$$
D_k=|\operatorname{Re}Q|+|\operatorname{Im}Q-2p_0k|+2ke_\pi,
\qquad D_k+E<p_-.
$$

This strict test certifies exactly $k$ zeros in $R$, counting multiplicity. To explain the analytic input, divide $f$ by the factors $(z-\rho)^{m_\rho}$ for its finitely many zeros in the closed rectangle. Boundary nonvanishing makes the remaining factor holomorphic and nonzero on a neighborhood of that rectangle. Its logarithmic derivative has integral zero by Cauchy's theorem. Each zero factor contributes $2\pi i m_\rho$, so the true integral is $2\pi iN$, where $N$ is the actual nonnegative integer count. The error bounds give

$$
2\pi|N-k|\le E+D_k<p_-\le\pi,
$$

forcing $N=k$. The library already provides the [weighted rectangle argument principle](lean:D5/S3/Weil/ZetaAnalytic/RectangleLogDeriv.rectangleIntegral'_mul_logDeriv) with these analytic multiplicities; weight one supplies this analytic interface. The finite enclosures, integer test and simplicity assembly below remain unverified in Lean.

**The local certificate for each disk.** For a rational center $q$ and radius $r>0$, obtain rational bounds $u\ge|f(q)|$, $0<v\le|f'(q)|$ from point enclosures: add the value error to a norm upper bound and subtract the derivative error from a norm lower bound. Require

$$
u+\frac{M_2}2r^2<vr.
$$

Integrating $f''$ twice along the segment from $q$ to $z$ gives $|f(z)-f(q)-f'(q)(z-q)|\le M_2|z-q|^2/2$. On the circle, the difference between $f$ and $f'(q)(z-q)$ is therefore strictly smaller in modulus than the latter. Explicitly,

$$
F_t(z)=f'(q)(z-q)+t\bigl[f(z)-f'(q)(z-q)\bigr],
\qquad 0\le t\le1
$$

never vanishes on the circle. Compactness of the circle times the parameter interval gives a common positive denominator bound, so $\int F_t'/F_t$ depends continuously on $t$. The same factorization and Cauchy argument on a circle makes its quotient by $2\pi i$ an integer, hence constant. It is one at $t=0$, and thus one at $t=1$. A sum of positive analytic multiplicities equal to one means exactly one simple zero; the circle is zero-free too.

Four coordinate inequalities check strict containment of each disk in $R$. For different disks require $|q_i-q_j|^2>(r_i+r_j)^2$, a rational comparison. The $k$ disks account for $k$ zeros with multiplicity, equal to the count in all of $R$, so none is missed. Every zero in $K$, including its boundary, is therefore simple.

## When a Certificate Exists: Completeness on a Closed Window {#sec-om-appc-contour-completeness}

Conversely, suppose every zero in $K$ is simple. A fixed compact neighborhood of $K$ has finitely many zeros. Its multiple zeros lie outside $K$, at positive distance from it. Choose a thin enough collar without multiple zeros, then a rational rectangle $R$ strictly containing $K$ inside that collar, with its four sides avoiding the finitely many zero coordinates. Only finitely many simple zeros lie in $R$; denote their count by $k$.

Fix $M_2$ on closed $R$. For each zero $\rho$, put $d=|f'(\rho)|>0$. Choose a small positive rational radius $r$ and rational center $q$ with $|q-\rho|<r/8$, $M_2r\le d/8$, keeping all closed disks disjoint and strictly inside $R$. Taylor estimates give

$$
|f(q)|\le\frac{dr}8+\frac{M_2r^2}{128}
\le\frac{129}{1024}dr<\frac{dr}4,
\qquad
|f'(q)|\ge d-\frac{M_2r}8\ge\frac{63}{64}d>\frac d2.
$$

Sufficiently precise point enclosures give $u<dr/4$, $v>d/2$. Since $M_2r^2/2\le dr/16$, the strict disk test passes. Unknown roots and $d$ occur only in this existence proof, not as algorithm inputs.

On the boundary, $|f|$ has a positive minimum $\mu$. Fix rational $0<\delta<\mu/4$; fine enough panels and point errors satisfy the boundary lower bound. With $M_1,M_2,\delta$ fixed, mesh and error refinement give $E\to0$, $Q\to2\pi ik$. Refining the pi enclosure also gives $D_k\to0$, so the integer test passes. No disks are needed when $k=0$.

Fairly enumerate finite rational rectangles, subdivisions, disks, integers, requested precisions and rational bounds. Each candidate makes finitely many prescribed-precision evaluation requests, each terminating; all other geometry and error tests use rational arithmetic. Reject a failed boundary lower bound instead of refining a quotient indefinitely inside a bad candidate. A simple $K$ has a successful finite candidate, eventually visited; soundness prevents acceptance if $K$ contains a multiple zero. Thus the search **terminates exactly when every zero in closed $K$ is simple**, including zero-free cases. An unfinished search gives no negative answer; this argument supplies no stopping bound from qualitative simplicity alone.

## Effective Actual-Xi Bounds and the Complete Ordinate Band {#sec-om-appc-contour-actual-xi}

Take $f(z)=\xi(1/2+iz)$. Since $f(i/2)=\xi(0)=1/2$, it is not identically zero. The pole-free theta expression above already supplies arbitrary-precision enclosures of $f,f'$ at every rational complex point. Only the raw entire-function evaluator, which uses no RH, is reused here; the scalar quotient supplier relying on RH for positivity and nonvanishing is not.

Effective compact derivative bounds are also needed. Put $T=I''$ and differentiate the integral once more:

$$
\begin{aligned}
T(s)&=\frac14\int_1^\infty\psi(x)(\log x)^2
\bigl[x^{s/2-1}+x^{(1-s)/2-1}\bigr]\,dx,\\
\xi''(s)&=I(s)+2(s-1/2)J(s)+a(s)T(s).
\end{aligned}
$$

The same compact exponential domination permits both differentiations. On the transformed compact rectangle choose an integer $H\ge1$ with $|s|\le H$, then an integer $k\ge H$. For $x\ge1$, both powers have modulus at most $x^k$ and $\log x\le x$. Define positive rational numbers

$$
B_j=\sum_{v=0}^j\frac{j!}{(j-v)!3^{v+1}},\qquad
\int_1^\infty x^je^{-3x}\,dx=e^{-3}B_j\le B_j.
$$

Integration by parts proves the identity recursively. With $\psi(x)\le2e^{-3x}$ this gives $|I|\le4B_k$, $|J|\le2B_{k+1}$, $|T|\le B_{k+2}$. Put $A_0=H(H+1)/2$, $A_1=H+1/2$. Valid bounds are

$$
\begin{aligned}
M_1&=1+4A_1B_k+2A_0B_{k+1},\\
M_2&=1+4B_k+4A_1B_{k+1}+A_0B_{k+2}.
\end{aligned}
$$

Here $|a|\le A_0$, $|s-1/2|\le A_1$, and the chain-rule factors for $f',f''$ are $i,-1$, both of modulus one. On a given rational $z$ rectangle, any integer $H\ge1/2+\max|\operatorname{Re}z|+\max|\operatorname{Im}z|$ with $H\ge1$ suffices. These bounds use finite rational arithmetic but may be very large; they imply no practical efficiency claim.

For rational $A<B$, take

$$
K=[A,B]+i[-1/2,1/2].
$$

The map $s=1/2+iz$ satisfies $\operatorname{Re}z=\operatorname{Im}s$, $\operatorname{Im}z=1/2-\operatorname{Re}s$. The [existing correspondence](lean:D5/S3/Analytic/ShiftedXiPoisson/ShiftedPoissonSemigroup.xiReading_eq_zero_iff_nontrivial) between xi zeros and nontrivial zeta zeros uses no RH, so $K$ contains all nontrivial zeros in the closed ordinate band $[A,B]$. In the open critical strip the analytic factor relating xi and zeta is nonvanishing, and the affine coordinate derivative is $i\ne0$, preserving analytic multiplicity. A certificate therefore exists exactly when every nontrivial zeta zero in that closed band is simple; strict outer containment retains the boundary ordinates.

The construction needs no zero list, occurrence-count or gap oracle, and uses no RH. It replaces the positive real-zero measure by complex function enclosures, boundary nonvanishing, a total count and local isolation. It certifies simplicity alone, without proving critical-line location, so it is not an independent RH proof. The finite mathematical certificate construction remains unimplemented and unchecked in Lean; no actual band has been certified, no smaller or faster certificate is claimed, and no all-height simplicity decision follows.

## A Joint Value/Derivative Margin Without Counting {#sec-om-appc-joint-margin-certificate}

The contour certificate also returns a total zero count. If the question is only whether every zero in a closed window is simple, one can instead exclude common zeros of $f,f'$. Let the nondegenerate closed rational rectangle $K=[a,b]+i[c,d]$ lie in a compact convex rectangle $U$, with $f$ holomorphic on an open neighborhood of $U$. Fix a positive rational $\lambda$ and put

$$
J_f(z)=|f(z)|+\lambda|f'(z)|,\qquad
m_f(K)=\min_{z\in K}J_f(z).
$$

Every zero in $K$ is simple exactly when $m_f(K)>0$. Indeed, $J_f$ is continuous, attains its minimum on this nonempty compact set, and vanishes exactly where $f=f'=0$. The local Taylor expansion identifies a simple zero with a nonzero derivative. The criterion includes a zero-free window; an identically zero function fails both sides. Simple zeros on sides or corners cause no exception, and the window boundary need not be zero-free.

**Finite rational test.** Supply genuine positive rational bounds $|f'|\le M_1$, $|f''|\le M_2$ throughout $U$. Partition $K$ into finitely many closed rational rectangles $C_j$, with rational centers $q_j$ and rational radii $r_j$ at least half the width plus half the height. Thus $|z-q_j|\le r_j$ for every $z\in C_j$. Acquire rational complex reports with positive rational errors

$$
|v_{0j}-f(q_j)|\le\eta_{0j},\qquad
|v_{1j}-f'(q_j)|\le\eta_{1j}.
$$

For $k=0,1$, rational square-root bisection supplies nonnegative rational $l_{kj}$ satisfying

$$
l_{kj}^2\le(\operatorname{Re}v_{kj})^2+(\operatorname{Im}v_{kj})^2
\le(l_{kj}+\eta_{kj})^2.
$$

Set $L=M_1+\lambda M_2$. Accept only when every following rational number is strictly positive, returning $B=\min_jB_j>0$:

$$
B_j=l_{0j}+\lambda l_{1j}-\eta_{0j}-\lambda\eta_{1j}-Lr_j.
$$

Integrating along the segment in convex $U$ from the center to any point of its cell gives $|f(z)-f(q_j)|\le M_1r_j$ and $|f'(z)-f'(q_j)|\le M_2r_j$. Reverse triangle inequalities then give $J_f(z)\ge B_j$. The closed cells cover all of $K$, so $J_f\ge B>0$, including boundaries, corners and zeros missed by point sampling. Acquisition at $p_j$ with $|p_j-q_j|\le\sigma_j$ instead uses radius $r_j+\sigma_j$, provided the relevant points and connecting segments lie in $U$. Arithmetic tests cannot certify their own derivative bounds, evaluation errors or position bounds.

**Completeness and stopping.** If every zero in the window is simple, then $m=m_f(K)>0$. Use an $n\times n$ uniform partition with common radius and error budget

$$
r=\frac{(b-a)+(d-c)}{2n},\qquad
E=\eta_0+\lambda\eta_1.
$$

The norm brackets give $l_k\ge|f^{(k)}(q)|-2\eta_k$, hence

$$
B_j\ge J_f(q_j)-3E-Lr\ge m-3E-Lr.
$$

There are three error charges: the complex report, the norm bracket, and the error explicitly subtracted in the test. Taking $E<m/12$, $Lr<m/4$ gives $B_j>m/2$. The unknown $m$ need not enter the algorithm: successively take $n=2^t$, $\eta_0=\eta_1=2^{-t}$, making only finitely many requested-precision evaluations and rational tests at each stage. If each evaluation terminates, so does every stage, and a sufficiently late stage accepts. With a multiple zero, soundness prevents acceptance at every stage. This remains a **semidecision halting exactly when the window is simple**, with no finite negative answer for a multiple-zero window.

If a margin $m_f(K)\ge m_*>0$ is supplied, $E<m_*/12$ and an integer $n>2L((b-a)+(d-c))/m_*$ suffice. This is a sufficient bound of $n^2$ joint value/derivative requests, or $2n^2$ separate complex evaluations, for this uniform cover; no optimality or polynomial-time claim follows. A two-dimensional cover may cost more than a contour or a scalar adaptive strategy with a separation promise.

For actual $f(z)=\xi(1/2+iz)$, reuse the preceding raw theta evaluation construction and effective $M_1,M_2$, requiring no RH and no scalar quotient. With $K=[A,B]+i[-1/2,1/2]$, the same unconditional zero dictionary and multiplicity transport retain all nontrivial zeros in the closed ordinate band. Thus this test needs no real-zero location, zero table, total count, isolating disks or zero-free boundary. Its evaluator remains unimplemented and its proof manual; it supplies no actual-band certificate, critical-line location theorem or all-height simplicity theorem.

## Perturbation Stability and Normalization Costs {#sec-om-appc-joint-margin-stability}

The accepted $B$ also connects the certificate to stability in function spaces. If $g$ is holomorphic near $K$ and

$$
\sup_K|g-f|+\lambda\sup_K|g'-f'|<B,
$$

reverse triangle inequalities give $J_g>0$, so every $g$-zero in $K$ is simple. This preserves no root count: simple zeros can still cross the window boundary. If $f,g$ are holomorphic near the closed collar $K_\rho=\{z:\operatorname{dist}(z,K)\le\rho\}$, $\rho>0$, and $\sup_{K_\rho}|g-f|\le\delta$, Cauchy's derivative formula on each radius-$\rho$ circle centered at $z\in K$ gives $|g'(z)-f'(z)|\le\delta/\rho$. Thus

$$
\delta(1+\lambda/\rho)<B
$$

also suffices. The collar and holomorphy there are genuine hypotheses; value errors on $K$ alone cannot replace them.

Numerical margins change with normalization. Let $g=uf$, where $u$ is holomorphic and nonvanishing near $K$, with $0<\alpha\le|u|\le A$, $|u'|\le\beta$ on $K$. The product rule and its triangular inverse give

$$
\frac{\alpha^2}{\alpha+\lambda\beta}J_f
\le J_g\le(A+\lambda\beta)J_f.
$$

The upper bound uses $|g'|\le\beta|f|+A|f'|$. For the lower bound, $|f|\le|g|/\alpha$ and $|f'|\le|g'|/\alpha+\beta|g|/\alpha^2$ imply $J_f\le(1/\alpha+\lambda\beta/\alpha^2)J_g$. Multiplicities are unchanged, while margins, derivative bounds and acquisition costs change. For $h(z)=f(az+b)$, $a\ne0$, the exact weight relation is $J_{h,\lambda}(z)=J_{f,\lambda|a|}(az+b)$; the xi rotation has $|a|=1$.

Full coverage and regularity cannot be omitted. For any finitely many distinct sample nodes $q_1,\ldots,q_N$, $N\ge1$, and an unsampled interior point $w$, put

$$
\begin{aligned}
P(z)&=\prod_j(z-q_j)^2,& a_0&=-1/P(w),\\
b_0&=-P'(w)a_0/P(w),& g(z)&=1+P(z)[a_0+b_0(z-w)].
\end{aligned}
$$

Substitution gives $g(q_j)=1$, $g'(q_j)=0$, matching every sample of the zero-free function $f=1$, but $g(w)=g'(w)=0$. This polynomial is not asserted to satisfy any separately fixed derivative bounds; it certainly has finite derivative bounds on a compact set. The counterexample shows that finite exact samples cannot supply missing global bounds, and does not contradict the cover certificate with genuine derivative bounds.

## Collisions Still Limit Uniform Absolute Precision {#sec-om-appc-contour-collision}

On a fixed rectangle containing $[-1,1]$, compare $f_\varepsilon(z)=z^2-\varepsilon^2$ for rational $0<\varepsilon<1$ with $f_0(z)=z^2$. The former has two simple zeros; the latter has a double zero at zero. Yet at every complex point

$$
|f_\varepsilon-f_0|=\varepsilon^2,\qquad
f_\varepsilon'=f_0'=2z.
$$

The common value report $z^2-\varepsilon^2/2$, with absolute error $\varepsilon^2/2$, and exact derivative report $2z$ are compatible with both, even with their shared exact total count of two. The algebraic part of this comparison is a [frozen declaration](lean:D5/S3/Algebra/RootDifferenceProducts.double_root_within_every_budget). Over every commutative ring (with carrier in the lowest universe, `Type` in Lean), $z^2$ and $z^2-e^2$ differ everywhere by the constant $e^2$, have the same increments everywhere, and the second equals $(z-e)(z+e)$. For every positive rational budget $b$ there is a positive rational $e$ with $e^2\le b$ and $e\ne-e$. On the strict backend it uses only `OmegaInit` and `OmegaMath` with axiom record `[]`; the official backend records `propext`. Thus no fixed positive absolute value-error budget universally distinguishes simple and double roots in this analytic class. This counterfamily is neither an alternate realization of actual xi nor a lower bound on actual-xi runtime.

For $\lambda\ge\varepsilon/2$, the joint margin retains this quadratic scale exactly: $m_{f_\varepsilon}(K)=\varepsilon^2$. Put $r=|z|$. The reverse triangle inequality gives $J_{f_\varepsilon}(z)\ge|r^2-\varepsilon^2|+2\lambda r$. For $r\le\varepsilon$, the right side is $\varepsilon^2+r(2\lambda-r)\ge\varepsilon^2$; for $r\ge\varepsilon$, it increases and is at least $2\lambda\varepsilon\ge\varepsilon^2$. Equality holds at $z=0$. All positive-order derivatives of the two candidates agree, so exact derivative data do not remove the value-report collision ambiguity. With fixed $\lambda$, window and derivative bounds, the preceding sufficient uniform mesh can take $n=O(\varepsilon^{-2})$, or $O(\varepsilon^{-4})$ cells. This is a sufficient cost of that cover, not a lower bound for all certificates.

For the simple roots $\pm\varepsilon$, use radius $r=\varepsilon/2$ and $M_2=2$. The exact local margin is $|f_\varepsilon'(\varepsilon)|r-M_2r^2/2=3\varepsilon^2/4$. With a value report centered at zero with error $e_0$ and a derivative report centered at $\pm2\varepsilon$ with error $e_1$, the local test passes whenever

$$
e_0+\frac\varepsilon2e_1<\frac34\varepsilon^2.
$$

This also ensures a positive derivative lower bound, displaying quadratic value precision and linear derivative precision for these disks. It claims no optimal complexity for all analytic certificates. Each accepted certificate has finite strict margins, consistently with unrestricted search remaining a semidecision.
