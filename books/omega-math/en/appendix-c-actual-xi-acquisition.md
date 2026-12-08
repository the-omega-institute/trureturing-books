# Actual Xi Scalar Acquisition and Finite-Window Simplicity Semidecision {#sec-om-appc-actual-xi-acquisition}

The [upper-peak certificate for infinite occurrence spectra](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-infinite-adaptive-certificate) needs complete readings; a truncated zero list cannot stand in for the whole source. For the actual Riemann xi function, this section constructs a mathematically computable supplier: identify the exact scalar from the compensated zero expansion, obtain rational reports from a pole-free theta integral with proved errors, then compose with closed-window bisection. All new arguments are **manual derivations, not checked in Lean**. No certified xi evaluator is implemented or run here, no actual zero window has been certified simple, and no all-height simplicity theorem is proved.

## The Actual Compensated Expansion Fixes the Complete Reading {#sec-om-appc-xi-scalar-identity}

Use exactly the library's entire function $\xi=\mathtt{xiReading}$. For $s\ne0,1$,

$$
\xi(s)=\frac{s(s-1)}2\pi^{-s/2}\Gamma(s/2)\zeta(s),
\qquad \xi(0)=\xi(1)=\frac12.
$$

At poles of $\Gamma(s/2)$, the Gamma–zeta product in this formula is understood by analytic continuation, rather than by multiplying totalized special-function values. Every algorithmic probe below has $\operatorname{Re}s>1/2$ and avoids these poles.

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

Conversely, suppose all zeros in $I$ are simple, and choose any $R>0$. Reciprocal-square summability gives finitely many occurrences in $[A-R,B+R]$, say $N_R$. Its repeated exterior values stay a positive distance from $I$, and its distinct values have positive minimum separation. Hence some $r_0>0$ makes every radius-$r_0$ neighborhood centered in $I$ contain at most one local occurrence. All other local terms total at most $h^2N_R/r_0^2$, and the complete exterior coefficient $C_R$, already proved finite in the preceding study, bounds every exterior term. Thus

$$
U_h(c)\le1+h^2(N_R/r_0^2+C_R).
$$

At sufficiently deep levels the added term is at most $1/8$, and every allowed report satisfies

$$
u+e\le U_h(c)+2e\le\frac98+\frac15=\frac{53}{40}<\frac85.
$$

Only finitely many cells precede that level, each evaluation terminates, and every reached cell at that level accepts. The whole algorithm therefore **terminates exactly when all zeros in the closed window are simple**. A multiple zero leaves a failed child containing it at every level, including shared endpoints, preventing termination. The $r_0,N_R,C_R$ used in this termination proof are existential proof objects, not hidden algorithm inputs.

This removes the oracle requirement for a single complete reading. The unimplemented mathematical construction is still not an executed certified program. An unfinished search gives no negative conclusion, no uniform stopping depth for arbitrary simple windows has been computed, and no all-height simplicity follows. With a supplied finite depth the search terminates and labels unresolved leaves INCONCLUSIVE. Only the preceding effective quantitative bounds and separation-or-repetition promise turn it into two-way finite discrimination. Rational probe positions are exact in this mathematical computation; physical registration still needs a position-error budget. General Hecke, Dedekind and Artin GRH, and the actual-source realization and global transfer problems of independent RH routes, remain separate.
