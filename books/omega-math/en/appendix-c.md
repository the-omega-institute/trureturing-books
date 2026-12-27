# Appendix C Finite Trace Precision and Simple-Spectrum Certificates

[Chapter 15](ch15-rational-hecke-ramanujan-spectrum.md#rem-ch15-independent-rh-routes) separates two questions: whether an exact trace prefix determines a spectrum of known dimension, and whether the same data with errors can exclude repeated roots. This appendix supplies a positive certificate for the second question. Its mechanism is concrete: propagate each trace error to the characteristic coefficients, then preserve opposite signs on either side of every candidate root. Apart from the frozen citations given where they are used, all arguments are manual derivations, with no new Lean verification; the finite rational example concerns no actual zeta zeros. The citations that use only `OmegaInit` and `OmegaMath` cover only the algebraic and counting steps stated where they are used. The identities for determinants, difference arrays, the discriminant of two lists of roots and the three traces hold over every commutative ring (with carrier in the lowest universe, `Type` in Lean). The error bounds, the counting threshold, the explicit $S_3$ matrices and the example with paired roots concern integer data and rational data after clearing denominators. The origin of the spectra, the analytic estimates and the error bounds for real data remain manual derivations. The axiom record of these citations is `[]` on the strict backend. On the official backend it is also `[]` for the quotient determinant, difference arrays, the discriminant of two lists of roots and the identities from three traces, while the others record `propext`.

Beyond power moments, the [Cauchy acquisition study](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-resolvent-acquisition) compares complete trace resolvents with labelled graph readings. Total mass enters a Pick matrix as a constant feature row, but only a complete counting source lets full rank certify simplicity. An [optimal fixed bank](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-optimal-fixed-probes) uses complete unit counts and known compact support to reconstruct the counting polynomial, for $M\ge2$, from $\lceil M/2\rceil$ designed complex readings; every smaller prescribed bank admits simple/repeated ambiguity. A separate [bad-bank construction](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-counting-probe-ambiguity) shows that more probes need not make every bank good. The [clustered precision proof](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-clustered-resolvent-precision) gives matching worst-case order $\Delta^M$ at fixed heights, connecting Newton power-moment counterexamples to resolvent readings. Complete manual proofs, explicit separation margins and actual collision sources distinguish exact probe counts, direct rank certificates and noisy simplicity.

In contrast to fixed heights, the [near-real scalar certificate](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-near-real-scalar-certificate) uses positive peaks and a complete occurrence-count upper bound to prove directly that each disjoint cell contains exactly one occurrence, without a previously certified simple reference. The complete manual argument also gives unit-peak tolerance, actual repeated-source comparisons and nominal probe-position errors, making the extra acquisition requirements of shrinking heights explicit. A [predetermined upper-peak grid](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-count-free-grid) removes the count and center inputs for local certification, with a separate complete-source gap promise ensuring every report passes. Its full proof gives matching nonadaptive query order and count-free registration bounds, while keeping positive exterior terms distinct from signed errors. The [adaptive bisection proof](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-adaptive-scalar-certificate) then refines only unresolved windows and charges peaks by level to reduce queries. It separates count/gap-free semidecision from a finite promise decision at a design depth, retaining position and complete-tail requirements.

The [actual-xi acquisition study](appendix-c-actual-xi-acquisition.md#sec-om-appc-actual-xi-acquisition) then supplies the complete scalar mathematically through the existing compensated xi expansion, pole-free theta integrals and rational quotient enclosures. Its full manual proof separates terminating individual queries from a finite-window simplicity semidecision; neither an implemented evaluator nor an actual-zero certificate is supplied.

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

For rational data Lean verifies [the coefficient bound](lean:D5/S3/Algebra/NewtonRecursionErrorBounds.coefficient_error_bound) and [the evaluation bound](lean:D5/S3/Algebra/NewtonRecursionErrorBounds.value_error_bound). The declarations are stated for integers. Multiplying $x$ by a common denominator $N$, and $p_k$, $c_k$ and their bounds by $N^k$, reduces rational data to this case. There $B_k$ need only satisfy $kB_k\ge\sum_{i=1}^k\varepsilon_iB_{k-i}$, and any upper bound may replace $\lvert\widehat c_k\rvert$, so rounding up along the way is allowed.

**Proof.** Put $\delta_i=p_i-\widehat p_i$, and define $D_k$ by $D_0=1$ and $kD_k=-\sum_{i=1}^k\delta_iD_{k-i}$. Induction and the triangle inequality give $|D_k|\le B_k$. The finite convolution satisfies

$$
c_k=\sum_{j=0}^k\widehat c_{k-j}D_j.
$$

Indeed, call the right side $C_k$. In $kC_k$, split $k=(k-j)+j$, apply the recurrences for $\widehat c$ and $D$ respectively, and regroup the finite sums to obtain $kC_k=-\sum_{i=1}^k(\widehat p_i+\delta_i)C_{k-i}$. Since $C_0=1$, triangular uniqueness gives $C_k=c_k$. Subtracting the convolution's $j=0$ term proves the coefficient bound; polynomial evaluation and the triangle inequality prove the evaluation bound. At $x=0$, evaluate the constant term in the usual polynomial sense.

No first-order approximation replaces the errors. [The first two bounds](lean:D5/S3/Algebra/NewtonRecursionErrorBounds.first_two_bounds) are

$$
E_1=\varepsilon_1,\qquad
E_2=|\widehat c_1|\varepsilon_1+
\frac{\varepsilon_1^2+\varepsilon_2}{2}.
$$

Taking $\widehat c_1=\widehat c_2=0$, $\delta_1=\varepsilon_1$ and $\delta_2=0$ attains coefficient error $\varepsilon_1^2/2$; deleting this term invalidates a general coefficient bound. [The coefficient bounds are attained in every degree](lean:D5/S3/Algebra/NewtonRecursionErrorBounds.coefficient_bounds_attained): when every report is zero and the true power sums are $-\varepsilon_i$, the coefficient error equals $E_k$ for each $1\le k\le d$. The polynomial with these power sums need not have only real roots. Rational reports, error bounds and guard points require only finitely many rational operations and comparisons.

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

**The derivative kernel reads the same collision determinant (manual derivation).** Sign guards exclude repeated roots through polynomial values; the Hermite–Biehler route instead studies positivity of a complex kernel. In finite dimension their ranks correspond exactly, but interior positivity and simplicity on the real boundary must be distinguished. Let $p$ be a monic real-rooted polynomial of degree $d\ge1$, with distinct real roots $\lambda_j$ of positive integer multiplicities $m_j$, where $1\le j\le r$ and $\sum_jm_j=d$. Fix $\varepsilon>0$ and set

$$
\begin{aligned}
E(z)&=p(z)+i\varepsilon p'(z),& E^\#(z)&=\overline{E(\bar z)},\\
K_\varepsilon(z,w)&=
\frac{E(z)\overline{E(w)}-E^\#(z)\overline{E^\#(w)}}{2i(\bar w-z)},
&\operatorname{Im}z,\operatorname{Im}w&>0.
\end{aligned}
$$

This passage fixes that normalization; a kernel with denominator $2\pi i(\bar w-z)$ is smaller by a factor of $\pi$. Put $f_j(z)=p(z)/(z-\lambda_j)$, interpreted as a polynomial quotient. Expanding the numerator and using $p'/p=\sum_jm_j/(z-\lambda_j)$ gives

$$
K_\varepsilon(z,w)=\varepsilon\sum_{j=1}^r m_jf_j(z)\overline{f_j(w)}.
$$

Explicitly, the expanded numerator is $2i\varepsilon(p'(z)\overline{p(w)}-p(z)\overline{p'(w)})$, and each logarithmic-derivative difference is $(\bar w-z)/((z-\lambda_j)(\bar w-\lambda_j))$, canceling the denominator exactly. The right side also supplies the polynomial extension to every real boundary value. Every interior Gram matrix is therefore positive semidefinite without assuming simple roots.

For distinct upper-half-plane points $z_1,\ldots,z_n$, in fact

$$
\operatorname{rank}(K_\varepsilon(z_a,z_b))_{a,b=1}^n=\min(n,r).
$$

Its feature matrix is $S_{aj}=f_j(z_a)$, with positive weights $\varepsilon m_j$. Removing the nonzero row factors $p(z_a)$ reduces the rank calculation to $1/(z_a-\lambda_j)$. If $n\le r$, a vanishing row combination gives a rational function $\sum_a c_a/(z_a-x)$ vanishing at all $\lambda_j$. Multiplication by $\prod_a(z_a-x)$ leaves a numerator of degree at most $n-1$ with at least $n$ distinct roots, so it is zero. Evaluation at $x=z_a$ gives every $c_a=0$. If $n\ge r$, apply the same argument to a vanishing column combination $\sum_j b_j/(z-\lambda_j)$: its numerator has degree at most $r-1$ and vanishes at all $z_a$, forcing every $b_j=0$. This proves the rank formula.

Write $s_k=\sum_jm_j\lambda_j^k$ and $H_d=(s_{a+b})_{0\le a,b<d}$, and take exactly $d$ distinct interior samples. With $V(z)=\prod_{a<b}(z_b-z_a)$, the exact normalization is

$$
\det(K_\varepsilon(z_a,z_b))_{a,b=1}^d
=\varepsilon^d|V(z)|^2\det H_d.
$$

The proof includes repeated roots. If $r<d$, both matrices have rank $r$, so both determinants vanish. If $r=d$, every multiplicity is one. Let column $j$ of $B$ contain the coefficients of $f_j$ in the basis $1,x,\ldots,x^{d-1}$, and put $L_{ja}=\lambda_j^a$, $Z_{ba}=z_b^a$, where $0\le a<d$. Evaluation at the roots gives $LB=\operatorname{diag}(p'(\lambda_j))$. Put $D=\prod_{j<k}(\lambda_k-\lambda_j)^2$. The Vandermonde formula gives $(\det L)^2=D$, while pairing root differences gives $\prod_jp'(\lambda_j)=(-1)^{d(d-1)/2}D$, hence $(\det B)^2=D$. Now $S=ZB$, $K=\varepsilon SS^*$ and $H_d=L^{\mathsf T}L$ prove the identity.

Thus, for known degree $d$, simplicity is equivalent to $H_d\succ0$ and to positive definiteness of the kernel Gram matrix at any $d$ distinct interior points. For $d\ge2$, smaller sample sizes cannot replace this uniformly: take $d-1$ distinct real roots and repeat one; every interior Gram matrix of size at most $d-1$ remains positive definite. For $p_h(z)=z^2-h^2$ and $\varepsilon=1$, the kernel is $2(z\bar w+h^2)$; at $i,2i$ its determinant and $\det H_2$ both equal $4h^2$, while each one-point reading stays strictly positive at $h=0$. Chapter 15's Newton interface can first recover $p$ from the first $d$ exact traces and then generate higher moments by recurrence. This determinant identity asserts no new bound on noisy acquisition cost.

**Why can strict interior positivity in infinite dimension still allow double zeros?** For any nonzero real entire function $F$, replace $p$ by $F$ in the same derivative kernel. Its removable real boundary diagonal is

$$
K_\varepsilon(x,x)=\varepsilon(F'(x)^2-F(x)F''(x)).
$$

This follows by taking the limit of $\varepsilon(F'(x)F(w)-F(x)F'(w))/(w-x)$. If $F(x)=(x-\lambda)^mg(x)$ with $g(\lambda)=c\ne0$, direct differentiation gives

$$
F'^2-FF''=m(x-\lambda)^{2m-2}g^2
 +(x-\lambda)^{2m}(g'^2-gg'').
$$

The boundary diagonal has exact zero order $2m-2$, with leading coefficient $\varepsilon mc^2$. At a real zero of $F$, the boundary diagonal is positive exactly when the zero is simple. Moreover,

$$
E(z)=(z-\lambda)^{m-1}\bigl((z-\lambda)g(z)
 +i\varepsilon(mg(z)+(z-\lambda)g'(z))\bigr).
$$

The bracket is nonzero at $\lambda$, so $E$ and $E^\#$ each have exact zero order $m-1$. Since $F,F'$ are real on the real axis, absence of real zeros of $E$ is exactly simplicity of all real zeros of $F$. If a definition of Hermite–Biehler includes this boundary condition, it must be checked separately.

A complete counterexample is $F(z)=\cos^2z$. Every real zero $\pi/2+k\pi$ is double, yet Gram matrices at distinct interior points are strictly positive definite at every finite size. Expanding $E(z)=\cos z(\cos z-2i\varepsilon\sin z)$ gives

$$
\begin{aligned}
K_\varepsilon(z,w)
 &=2\varepsilon\cos z\overline{\cos w}
     \frac{\sin(z-\bar w)}{z-\bar w}\\
 &=\varepsilon\cos z\overline{\cos w}
     \int_{-1}^1e^{it(z-\bar w)}\,dt.
\end{aligned}
$$

The integral formula follows by direct integration of the exponential. Each finite Gram quadratic form is consequently the integral of the squared modulus of a finite exponential sum, hence nonnegative. If it is zero, the continuous nonnegative integrand vanishes on the whole interval. Taking derivatives of orders $0,\ldots,n-1$ at zero gives the Vandermonde system in the distinct $z_j$, forcing all exponential coefficients to vanish. Since $\cos z_j\ne0$ in the upper half-plane, the original Gram vector vanishes too. This proves strict positive definiteness at every finite size. In particular, the interior satisfies $|E(z)|^2-|E^\#(z)|^2=4\operatorname{Im}z\,K_\varepsilon(z,z)>0$, while the real boundary is $2\varepsilon\cos^2x$, vanishing at every double zero.

This infinite-rank counterexample tests the logical relation between kernel positivity and boundary multiplicity; it is not an arithmetic spectral realization. For actual zeros, critical-line localization and interior positivity still leave the nonzero boundary derivative to be proved independently. The finite case likewise needs its full degree and full rank. The precision analysis next explains why approaching a collision prevents a uniform error margin from following from strict positivity.

**Shifted phase retains multiplicity (manual derivation).** The kernel's boundary degeneracy can also be read above the real axis. Let a nonzero real entire function be given by the normally convergent product

$$
F(z)=c z^{m_0}e^{-az^2+bz}
 \prod_{\gamma\ne0}[(1-z/\gamma)e^{z/\gamma}]^{m_\gamma},
\qquad \sum_{\gamma\ne0}m_\gamma/\gamma^2<\infty.
$$

Here $c\ne0$ and $b$ are real, $a\ge0$, and $m_0$ is a nonnegative integer; the distinct nonzero real zeros $\gamma$ are locally finite, with positive integer multiplicities $m_\gamma$. The product itself is a hypothesis, not an inference from finite truncations. Include the origin in subsequent sums when $m_0>0$. For $x\in\mathbb R$ and $h>0$, the complete reading is

$$
P_h(x)=-h\operatorname{Im}\frac{F'(x+ih)}{F(x+ih)}
 =2ah^2+\sum_\gamma\frac{m_\gamma h^2}{(x-\gamma)^2+h^2}.
$$

The proof must retain the tail. A compensated factor has logarithmic derivative $m_\gamma[1/(z-\gamma)+1/\gamma]=m_\gamma z/[\gamma(z-\gamma)]$; on $|z|\le M$ with $|\gamma|>2M$, its modulus is at most $2Mm_\gamma/\gamma^2$. This series therefore converges locally uniformly off the zeros, where the product tail is nonzero. The Cauchy formula on a slightly larger zero-free disk permits differentiation of the locally uniform product limit and division by its nonzero value. Hence $F'/F=m_0/z-2az+b+\sum_{\gamma\ne0}m_\gamma[1/(z-\gamma)+1/\gamma]$. Real compensating terms contribute no imaginary part, while $-2az$ gives the positive term $2ah^2$, proving the identity. A finite/far split also gives continuity for fixed $h$.

At a zero $\lambda$ of multiplicity $m$,

$$
m\le P_h(\lambda)\le m+h^2B_\lambda,\qquad
B_\lambda=2a+\sum_{\gamma\ne\lambda}
 \frac{m_\gamma}{(\lambda-\gamma)^2}<\infty.
$$

Its own contribution is exactly $m$; the remaining denominators are at least $(\lambda-\gamma)^2$. There are finitely many nearby zeros separated from $\lambda$, and the far tail is bounded by $4m_\gamma/\gamma^2$, proving finiteness of $B_\lambda$. Thus $P_h(\lambda)\to m$; a complete-reading cap $P_h<2$ on a region containing the zero excludes repeated zeros. Dropping a nonnegative tail preserves a lower obstruction, but cannot supply this upper certificate.

**The sharp resolution of two peaks.** Two unit-multiplicity zeros have midpoint $\mu$ and gap $\Delta=2\alpha h$, where $\alpha\ge0$. Set $t=(x-\mu)/h$, $\beta=\alpha^2$, $u=t^2$, and $q=1+\beta$. Their contribution satisfies

$$
\begin{aligned}
S_\alpha(t)&=\frac1{1+(t-\alpha)^2}+\frac1{1+(t+\alpha)^2}
 =\frac{2(u+q)}{D(u)},\\
D(u)&=u^2+2(1-\beta)u+q^2
 =(u-\beta)^2+2u+2\beta+1>0,\\
\frac{d}{du}\frac{2(u+q)}{D(u)}
 &=\frac{2[4\beta q-(u+q)^2]}{D(u)^2}.
\end{aligned}
$$

The derivative numerator strictly decreases for $u\ge0$. If $\beta\le1/3$, the maximum occurs at $u=0$; otherwise its unique nonnegative sign change is $u_*=2\sqrt{\beta(1+\beta)}-(1+\beta)>0$. The attained global maximum is therefore

$$
M(\alpha)=
\begin{cases}
2/(1+\alpha^2),&\alpha^2\le1/3,\\
\bigl(1+\sqrt{1+\alpha^{-2}}\bigr)/2,&\alpha^2>1/3.
\end{cases}
$$

The first branch gives $MD(u)-2(u+q)=2u(u+1-3\beta)/q\ge0$, with equality at $u=0$; the second gives $MD(u)-2(u+q)=M(u-u_*)^2$, with equality at $u=u_*$. Expansion using $[\sqrt{\beta(1+\beta)}]^2=\beta(1+\beta)$ verifies these identities. Both branches give $3/2$ at $\beta=1/3$; only the first is used at $\alpha=0$. For $1<C<2$, $M$ strictly decreases from $2$ to the limit $1$ as $\alpha$ increases. Solving $M=C$ yields

$$
\beta_C=
\begin{cases}
2/C-1,&3/2\le C<2,\\
1/[4C(C-1)],&1<C\le3/2,
\end{cases}
\qquad
\begin{aligned}
(\forall t,\ S_\alpha(t)\le C)&\iff\alpha^2\ge\beta_C,\\
(\forall t,\ S_\alpha(t)<C)&\iff\alpha^2>\beta_C.
\end{aligned}
$$

The strict version uses actual attainment. If the complete reading is at most $C$ on the whole real line, nonnegativity forces every distinct pair's gap to be at least $2h\sqrt{\beta_C}$. This is only necessary: other terms may still violate the cap. On a bounded observation interval, an attaining peak must belong to the interval before the full two-peak threshold applies. Measuring only the midpoint generally gives just $\beta\ge2/C-1$, strictly weaker when $C<3/2$.

**A complete finite-interval certificate.** Let finite sample points cover a nonempty compact interval $I$ with radius $r$. If $R\ge1$ and $(R-1)^2\ge R(r/h)^2$, then $P_h(x)\le RP_h(y)$ whenever $|x-y|\le r$. For each atom put $v=(y-\gamma)/h$ and $d=(x-y)/h$; for $R>1$, the denominator comparison is equivalent to

$$
R[1+(v+d)^2]-(1+v^2)
 =(R-1)\left(v+\frac{Rd}{R-1}\right)^2
 +\frac{(R-1)^2-Rd^2}{R-1}\ge0.
$$

For $R=1$ the condition forces $r=0$ and the conclusion is equality. Summing the complete nonnegative series and retaining the constant $2ah^2$ proves the comparison. Solving the quadratic inequality gives the sharp factor $R_{\min}=(\sqrt{4+(r/h)^2}+r/h)^2/4$: for $1<R<R_{\min}$, choose $|d|=r/h$ and make the square vanish, leaving a negative remainder. For $R=1$ and $r>0$, evaluating at the atom center and at distance $r$ also gives a counterexample. A rational $R$ satisfying the condition suffices. Genuine full-sample upper bounds $P_h(y_j)\le U_j$ with $R\max_jU_j<2$ then certify simplicity of every zero in $I$.

Actual evaluation must also control the denominator. If $|F-X|\le\epsilon$, $|F'-Y|\le\delta$, and $|X|>\epsilon$ at a sample, then

$$
\left|\frac{F'}F-\frac YX\right|
 \le\frac{\delta}{|X|-\epsilon}
 +\frac{|Y|\epsilon}{|X|(|X|-\epsilon)}.
$$

Write the difference as $(F'-Y)/F+Y(X-F)/(FX)$ and use $|F|\ge|X|-\epsilon>0$ with the triangle inequality. Thus $-h\operatorname{Im}(Y/X)$ plus $h$ times the right side supplies a bound $U_j$. Complete function and derivative tails and a positive denominator margin are indispensable; this formula alone supplies no actual $\Xi$ evaluation certificate.

Within this product class, every zero in $I$ is simple if and only if some $h>0$ satisfies $\sup_I P_h<2$. For existence, enlarge $I$ by one unit on either side and list its finitely many zeros. Choose $0<\eta<1/3$, smaller than one third of their minimum distinct-root gap and one third of the distance to $I$ of every multiple zero in that enlarged interval; empty lists impose no restriction. These multiple zeros lie outside $I$, at positive distances. At most one zero lies within $\eta$ of any $x\in I$; if present it is simple and contributes at most $1$. The other bounded zeros contribute at most $h^2$ times their total multiplicity divided by $\eta^2$. Zeros outside the enlarged interval have summable reciprocal-square distances to $I$: after removing a finite part, their distance is at least $|\gamma|/2$. Including the Gaussian term gives the uniform bound $P_h(x)\le1+B_Ih^2$ with $B_I<\infty$ independent of $x,h$. Small $h$ puts this below some $1<C<2$; a fine grid then makes $RC<2$. The reverse implication follows from the multiplicity lower bound. This is existence only, supplying no effective arithmetic $h$ or actual errors and requiring no uniform minimum gap for an unbounded zero set.

**Phase energy equals a Cauchy Gram trace square (manual derivation).** Beyond a pointwise peak, an integrated reading directly connects phase and kernel data. Take $M\ge1$ real numbers $\lambda_1,\ldots,\lambda_M$, listed by zero occurrences and allowing repetitions, and fix $h>0$. For this finite target alone, define

$$
\begin{aligned}
P_h^{\mathrm{tar}}(t)&=\sum_{j=1}^M\frac{h^2}{(t-\lambda_j)^2+h^2},\\
\mathcal S_h&=\frac{2}{\pi h}\int_{\mathbb R}(P_h^{\mathrm{tar}}(t))^2\,dt,
&C_{jk}&=\frac{2h}{2h-i(\lambda_j-\lambda_k)}.
\end{aligned}
$$

The integral is absolutely convergent: the finite sum is bounded on compact sets and is $O(t^{-2})$ at infinity. With the complex inner product linear in its first variable, $C$ is the Gram matrix of $q_j(x)=\sqrt{2h}e^{-hx}e^{i\lambda_jx}$ in $L^2(0,\infty)$. Integrate $e^{-(2h-i(\lambda_j-\lambda_k))x}$; the endpoint at infinity vanishes because $h>0$. The frozen theorem [`weightedEnergy_eq_gram`](lean:D5/S3/Analytic/ExponentialGramWeightedEvaluation.weightedEnergy_eq_gram), taken with weight $2h$, gives exactly the corresponding quadratic-form identity: $\int_0^\infty e^{-2hx}\lvert\sum_ja_je^{i\lambda_jx}\rvert^2\,dx=\frac1{2h}\sum_{j,k}\overline{a_j}\,C_{kj}a_k$. Thus $C$ is Hermitian positive semidefinite, $C_{jj}=1$, and

$$
\operatorname{Tr}C=M,\qquad
\mathcal S_h=\operatorname{Tr}(C^2)
 =\sum_{j,k=1}^M\frac{4h^2}{(\lambda_j-\lambda_k)^2+4h^2}.
$$

This is $\operatorname{Tr}(C^2)$, not $(\operatorname{Tr}C)^2$. The matrix equality follows by multiplication using $C_{kj}=\overline{C_{jk}}$; the integral equality reduces to

$$
\int_{\mathbb R}
\frac{h^2}{(t-a)^2+h^2}\frac{h^2}{(t-b)^2+h^2}\,dt
=\frac{2\pi h^3}{(a-b)^2+4h^2}.
$$

To avoid a Fourier normalization convention, put $x=t-a$, $d=a-b\ne0$, $\beta=h^4/(d^2+4h^2)$ and $\alpha=-2\beta/d$. Expansion over a common denominator gives

$$
\frac{h^4}{(x^2+h^2)((x+d)^2+h^2)}
=\alpha\left(\frac{x}{x^2+h^2}-\frac{x+d}{(x+d)^2+h^2}\right)
 +\beta\left(\frac1{x^2+h^2}+\frac1{(x+d)^2+h^2}\right).
$$

The first bracket, integrated as a whole, has primitive $\tfrac12\log[(x^2+h^2)/((x+d)^2+h^2)]$, with limit zero at both ends; its two terms need not be separately absolutely integrable. The two terms in the second bracket each integrate to $\pi/h$. When $d=0$, substitution $x=h\tan\theta$ gives $\int_{\mathbb R}h^4/(x^2+h^2)^2\,dx=\pi h/2$, agreeing with the same formula. Expanding the finite square and summing proves the energy identity, including all repeated terms.

**A strict, sharp integer threshold.** Group the distinct positions $\gamma_\ell$ with positive integer multiplicities $m_\ell$. Then $M=\sum_\ell m_\ell$ and

$$
\mathcal S_h\ge\sum_\ell m_\ell^2,\qquad
\mathcal S_h<M+2\ \Longrightarrow\ \lambda_1,\ldots,\lambda_M
\text{ are distinct}.
$$

If any multiplicity is at least two, then $\sum_\ell m_\ell^2-M=\sum_\ell m_\ell(m_\ell-1)\ge2$; equivalently, one repeated pair contributes two ordered off-diagonal terms equal to one. Hence [the positive integers $m_\ell$ are all one if and only if $\sum_\ell m_\ell^2<\sum_\ell m_\ell+2$](lean:D5/S3/Combinatorics/Partitions/UnitMultiplicitySquareSum.multiplicities_one_iff_square_sum_lt), and with a single two and otherwise ones the two sides are equal. Conversely, if the positions are distinct, put $Q=\sum_{j<k}(\lambda_j-\lambda_k)^{-2}$. Finite summation gives

$$
0\le\mathcal S_h-M\le8h^2Q.
$$

Thus the finite target is simple if and only if some scale $h>0$ gives $\mathcal S_h<M+2$. For $M\ge2$, $4h^2Q<1$ suffices; for $M=1$, always $\mathcal S_h=1$. The constant two cannot be increased: one double position and otherwise simple positions have energy tending to $M+2$ as $h\downarrow0$. Strictness is essential too: for $M=2$ with coincident occurrences, $\mathcal S_h=4=M+2$ at every scale.

If $M\ge2$ and a certified upper bound satisfies $\mathcal S_h\le B<M+2$, put $e=B-M$. All off-diagonal terms are positive, so $0<e<2$. Retaining the two ordered terms for each pair and rearranging gives

$$
\frac{8h^2}{(\lambda_j-\lambda_k)^2+4h^2}\le e,
\qquad
(\lambda_j-\lambda_k)^2\ge4h^2\left(\frac2e-1\right)>0
\quad(j\ne k).
$$

Equality holds when $M=2$ and $B=\mathcal S_h$, so the gap bound is sharp as well. The energy carries no representation labels and cannot recover the factor identities lost by ordinary traces in C.4.

**A window certificate retaining all exterior contributions.** Return to the full product above and its complete reading $P_h$. Select finitely many zeros with their complete multiplicities, totaling $M$ occurrences, all lying in $[u+R,v-R]$, where $I=[u,v]$ and $R>0$. Here $M$ must be the true occurrence count, not the number of distinct positions; additional unselected zeros inside $I$ are allowed. Positivity gives $0\le P_h^{\mathrm{tar}}\le P_h$. At $t=v+s$, $s\ge0$, we have $P_h^{\mathrm{tar}}(t)\le Mh^2/(R+s)^2$, and likewise on the left. Integrating $(R+s)^{-4}$ gives

$$
\begin{aligned}
\frac2{\pi h}\int_{\mathbb R\setminus I}(P_h^{\mathrm{tar}})^2
 &\le\frac{4M^2h^3}{3\pi R^3},\\
\mathcal S_h&\le B_h:=\frac2{\pi h}\int_I P_h(t)^2\,dt
                  +\frac{4M^2h^3}{3\pi R^3}.
\end{aligned}
$$

Thus $B_h<M+2$ certifies simplicity of the selected zeros and yields the preceding gap bound. Exterior contributions stay in $P_h$ as nonnegative terms; they need not be subtracted. Directly enclosing the full function ratio includes them, whereas evaluation through a truncated zero sum still requires a complete upper tail bound. The leakage correction is essential: for $F(z)=z^2$, $h=1$ and $I=[-1/10,1/10]$, we have $P_h(t)=2/(1+t^2)\le2$. The normalized integral over the window alone is at most $8/(5\pi)<4=M+2$, although the true full-line energy is exactly four. The count cannot be inflated either: misreporting $M=3$ would let the same double zero pass the false threshold five.

Partition $I$ into finitely many panels $J_k$ of lengths $\ell_k$. If whole-panel enclosures give $0\le P_h(t)\le U_k$ and a rational $0<\pi_-<\pi$ is chosen, use the following upper bound. When $h,R,\ell_k,U_k$ are rational too, its evaluation uses only rational arithmetic:

$$
B_{\mathrm{cert}}
 =\frac2{\pi_-h}\sum_k\ell_kU_k^2
    +\frac{4M^2h^3}{3\pi_-R^3}.
$$

Test $B_{\mathrm{cert}}<M+2$. Point samples alone do not provide panel bounds. Specifically, suppose the entire panel at $z=t+ih$ satisfies $|F-\widehat F|\le\eta_0$, $|F'-\widehat F'|\le\eta_1$, $|\widehat F|\ge b>\eta_0$ and $|\widehat F'|\le D$. The preceding ratio-subtraction argument gives uniformly

$$
\left|\frac{F'}F-\frac{\widehat F'}{\widehat F}\right|
\le\delta:=\frac{\eta_1}{b-\eta_0}
       +\frac{D\eta_0}{b(b-\eta_0)}.
$$

If $u_k$ bounds $-h\operatorname{Im}(\widehat F'/\widehat F)$ on the whole panel, take $U_k=u_k+h\delta$ and require $U_k\ge0$. This retains the positive denominator margin, both value and derivative errors, and all exterior contributions; it supplies no actual $\Xi$ enclosure.

There is also an existence converse on a fixed window. For this converse only, additionally suppose the target comprises every zero in $I$, the endpoints are not zeros and the target is simple. Local finiteness and inverse-square summability give

$$
\begin{aligned}
C_I&:=2a+\sum_{\gamma\notin I}
 \frac{m_\gamma}{\operatorname{dist}(\gamma,I)^2}<\infty,\\
0\le P_h-P_h^{\mathrm{tar}}&\le C_Ih^2\quad\text{on }I,
&\int_I P_h^{\mathrm{tar}}&\le\pi Mh,\\
B_h&\le\mathcal S_h+4C_IMh^2
 +\frac{2|I|C_I^2}{\pi}h^3
 +\frac{4M^2h^3}{3\pi R^3}.
\end{aligned}
$$

The finitely many nearby exterior zeros have positive distance from $I$; sufficiently far distances are at least $|\gamma|/2$, proving finiteness of $C_I$. Squaring $P_h\le P_h^{\mathrm{tar}}+C_Ih^2$, integrating the cross term and retaining leakage proves the last bound. Since $\mathcal S_h\to M$, its right side tends to $M$ too, so sufficiently small $h$ makes the ideal certificate pass. At fixed $h$, continuity allows upper panel sums to approach the integral; errors must be refined accordingly, with $\pi_-\uparrow\pi$ as well. A fixed $\pi_-=3$ has limiting inflation factor $\pi/3$ and need not pass for arbitrarily large $M$. The sufficient certificate permits additional zeros in the window, while the existence converse requires the target to be complete. For an infinite zero set, localize before integrating; no finite full-line energy is assigned here to the infinite $\Xi$ zero set. Real-zero location supplies no actual energy margin, so zero simplicity remains a separate arithmetic open problem.

**From collision determinants to a usable spectral margin (manual derivation).** The trace square gives a scalar certificate; the full matrix also retains projection residuals between exponential features. Keep the finite occurrence list above, write $n=M\ge1$, $\alpha=2h>0$, and put $H=(\sum_{j=1}^n\lambda_j^{r+s})_{0\le r,s<n}$. Repeated values are allowed. The exact identity is

$$
D:=\det C=\prod_{j<k}\frac{(\lambda_j-\lambda_k)^2}{\alpha^2+(\lambda_j-\lambda_k)^2}
=\frac{\det H}{\prod_{j<k}(\alpha^2+(\lambda_j-\lambda_k)^2)}.
$$

The full normalization of the classical Cauchy determinant matters here, beyond its sign. For independent variables $x_j,y_k$, multiply $\det((x_j+y_k)^{-1})$ by $\prod_{j,k}(x_j+y_k)$. The resulting polynomial has total degree at most $n(n-1)$ and is alternating separately in both variable lists. It is therefore a constant times $\prod_{j<k}(x_k-x_j)(y_k-y_j)$. The constant is one for $n=1$. For general $n$, multiply the rational expression by $x_n+y_n$ and set $x_n=-y_n$. Only the last diagonal cofactor survives in the determinant; each additional ratio in the product is

$$
\frac{(-y_n-x_j)(y_n-y_j)}{(x_j+y_n)(-y_n+y_j)}=1.
$$

Induction gives constant one. This is a rational-function identity, hence a polynomial identity after clearing denominators. The general formula is also a frozen declaration, [`det_cauchyMatrix`](lean:D5/S3/Arith/Lattices/HilbertSmith/CauchyDeterminant.det_cauchyMatrix), valid over any field for two variable lists with every $x_i+y_j\ne0$, with repetitions within a list allowed. The strict backend adds [`quotient_matrix_determinant`](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.quotient_matrix_determinant), which replaces the field by a commutative ring, requires only that every $x_i+y_j$ be invertible, and states the identity after multiplication by all denominators. The substitution and simplification below remain manual derivations. Substitute $x_j=h-i\lambda_j$, $y_j=h+i\lambda_j$; every denominator has real part $\alpha>0$. Numerators pair into squared gaps, while the denominator is $\alpha^n\prod_{j<k}(\alpha^2+(\lambda_j-\lambda_k)^2)$. The scaling factor $\alpha^n$ in $\det C$ cancels it, proving the first identity, including repetitions. Finally, write $H=VV^\mathsf T$ with $V_{rj}=\lambda_j^r$; the Vandermonde determinant proves the second. The product formula used here holds with weights over a commutative ring: [the matrix $\bigl(\sum_jb_{ij}w_jb'_{kj}\bigr)$ with $n$ rows, summed over $n$ points, has determinant $\det b\,\det b'^{\mathsf T}\prod_jw_j$, and with more rows than points the determinant is zero](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.weighted_gram_determinant).

Thus the rank of $C$ is exactly the number of distinct occurrence values: repeated values give duplicate rows, whereas selecting one representative of each distinct value gives a principal matrix with strictly positive determinant. Together with the preceding positive semidefiniteness, this proves that $C$ is positive definite exactly when every occurrence is distinct. It has the same collision locus as the finite trace-Hankel matrix above. This does not overturn the infinite-dimensional counterexample with strict interior kernels and repeated boundary zeros.

If the first $n-1$ anchors are distinct, write $C=\begin{pmatrix}A&b\\b^*&1\end{pmatrix}$, allowing the last occurrence to coincide with an anchor. The block determinant and product formulas give

$$
s:=1-b^*A^{-1}b=\frac{\det C}{\det A}
 =\prod_{j<n}\frac{(\lambda_n-\lambda_j)^2}{\alpha^2+(\lambda_n-\lambda_j)^2}.
$$

This is the squared projection residual of the last normalized feature against the anchor span. With no anchors, $s=1$; otherwise $0\le s<1$, and $s=0$ exactly at an anchor collision. Now suppose all occurrences are distinct. Diagonal cofactors of the inverse give

$$
\begin{aligned}
R_j:=(C^{-1})_{jj}&=\prod_{k\ne j}\left(1+\frac{\alpha^2}{(\lambda_j-\lambda_k)^2}\right),\\
T:=\operatorname{Tr}(C^{-1})&=\sum_jR_j
 =\frac{\operatorname{Tr}(\operatorname{adj}C)}{\det C},\\
\frac1T&\le\ell:=\lambda_{\min}(C)\le\frac nT,
&\ell&\le\frac1{\max_jR_j}.
\end{aligned}
$$

All these real numbers are strictly positive. The largest eigenvalue of $C^{-1}$ is $1/\ell$, between the average and sum of its positive eigenvalues and at least each diagonal entry. This proves the last two bounds. The ratio $D/\operatorname{Tr}(\operatorname{adj}C)$ therefore supplies a spectral lower bound; determinant magnitude alone loses the scale retained by small principal minors.

**Two different exponents in a tight cluster.** Fix $n\ge2$, distinct real $\mu_j$, $\alpha>0$ and real $\lambda_0$. For $0<\delta\le1$ set $\lambda_j=\lambda_0+\delta\mu_j$ and define positive constants independent of $\delta$:

$$
\begin{aligned}
L&=\sum_j\prod_{k\ne j}\frac{\alpha^2}{(\mu_j-\mu_k)^2},
&U&=\sum_j\prod_{k\ne j}\left(1+\frac{\alpha^2}{(\mu_j-\mu_k)^2}\right),\\
c_-&=\prod_{j<k}\frac{(\mu_j-\mu_k)^2}{\alpha^2+(\mu_j-\mu_k)^2},
&c_+&=\prod_{j<k}\frac{(\mu_j-\mu_k)^2}{\alpha^2}.
\end{aligned}
$$

Extracting $\delta^{-2(n-1)}$ from each $R_j$ leaves factors $\delta^2+\alpha^2/(\mu_j-\mu_k)^2$, bounded factor by factor by the endpoints defining $L,U$. Applying the same comparisons to the determinant product yields

$$
\begin{aligned}
L&\le\delta^{2(n-1)}T\le U,\\
\frac{\delta^{2(n-1)}}U&\le\ell\le\frac{n\delta^{2(n-1)}}L,\\
c_-\delta^{n(n-1)}&\le D\le c_+\delta^{n(n-1)}.
\end{aligned}
$$

These bounds hold on the entire stated parameter interval; they are not numerical fits. The Schur residual also has exponent $2(n-1)$. For $n>2$ the determinant exponent $n(n-1)$ is larger, whereas the adjugate ratio recovers the smallest-eigenvalue scale within a factor $n$.

**The error model determines the precision claim.** Suppose a Hermitian report $\widehat C$ has an independently proved operator-norm error $\|\widehat C-C\|\le\varepsilon$. Positive definiteness of $\widehat C-\varepsilon I$ then certifies distinct occurrences. Entrywise errors at most $\eta$ permit $\varepsilon=n\eta$, since the error quadratic form is at most $\eta(\sum_j|v_j|)^2\le n\eta\|v\|^2$. A rational Hermitian report and rational margin can be tested with exact LDL pivots, without treating an approximate determinant sign as a certificate. Every report in the error ball passes if $2\varepsilon<\ell$; $\varepsilon<1/(2T)$ suffices. This is an a priori scale bound in terms of the true $T$. The actual a posteriori test uses the report and proved error, without extracting $T$ directly from untrusted data.

For general Hermitian uncertainty this exponent cannot improve. For a unit $\ell$-eigenvector $v$, the matrix $C-\ell vv^*$ is singular positive semidefinite at distance exactly $\ell$. Conversely, every singular Hermitian $Q$ has a unit kernel vector $w$, so $\|C-Q\|\ge w^*Cw\ge\ell$.

Even an exact unit diagonal retains the same obstruction when the candidate class consists of all positive-semidefinite correlation matrices. Move a coordinate maximizing $R_j$ to the last position, put $s=1/R_j$, and use that coordinate's blocks $A,b$. For

$$
B=\begin{pmatrix}A&b\\b^*&1-s\end{pmatrix},\qquad
Q=\operatorname{diag}(I,(1-s)^{-1/2})\,B\,
   \operatorname{diag}(I,(1-s)^{-1/2})
$$

the first matrix has zero Schur complement. Thus $B$ is positive semidefinite of rank $n-1$, with kernel vector $(-A^{-1}b,1)$. Since $n\ge2$, we have $0<s<1$; congruence gives a singular positive-semidefinite $Q$ with unit diagonal. The difference has only its last off-diagonal row and column nonzero, of the form $\begin{pmatrix}0&u\\u^*&0\end{pmatrix}$, with nonzero eigenvalues $\pm\|u\|$. Consequently

$$
\|Q-C\|=\bigl((1-s)^{-1/2}-1\bigr)\|b\|
 \le n\sqrt{n-1}\,\ell\qquad(s\le1/2).
$$

Here $\|b\|\le\sqrt{n-1}$ and $s\le n/T\le n\ell$. The bound $(1-s)^{-1/2}-1\le s$ on $0\le s\le1/2$ reduces after squaring to $1-s-s^2\ge0$. The cluster eventually satisfies this condition. Together with the kernel-vector lower bound, the distance to singular positive-semidefinite unit-diagonal matrices lies between $\ell$ and $n\sqrt{n-1}\ell$. The midpoint report between $C,Q$ is compatible with both ranks at an error radius of half their distance. The necessary and sufficient precision scales therefore have the same exponent for this specified correlation-matrix error class.

This $Q$ **need not be the Cauchy matrix of another real occurrence list**. These bounds therefore give no acquisition lower bound for constrained Cauchy sources, labelled eigenvalues or the first $n$ ordinary traces, and construct no ambiguity involving an actual repeated $\Xi$ zero. With $n=2$, $\alpha=4$ and occurrences $0,3$, exact arithmetic gives

$$
C_{12}=\frac{16-12i}{25},\qquad \ell=\frac15,
\qquad Q_{12}=\frac{4-3i}{5},\qquad Q_{11}=Q_{22}=1.
$$

This $Q$ is singular positive semidefinite and $\|Q-C\|=1/5$, attaining the general lower bound. The Cauchy matrix of two coincident real occurrences instead has every entry one, unlike this $Q$.

**Real-source constraints change precision (manual derivation).** The singular correlation matrix above need not be realizable by real occurrence values. Now constrain both candidates to the same source class: fix $n\ge2$, $\alpha>0$ and all occurrence labels, and write

$$
C(\lambda)_{jk}=\frac{\alpha}{\alpha-i(\lambda_j-\lambda_k)},\qquad
R(\lambda)_{jk}=|C(\lambda)_{jk}|^2
 =\frac{\alpha^2}{\alpha^2+(\lambda_j-\lambda_k)^2}.
$$

Repeated occurrences are allowed. The complex matrix uses calibrated feature phases; independent unknown phases would replace it by $UC(\lambda)U^*$ for a diagonal unitary $U$, a different information model. The squared-modulus matrix is unchanged by that transformation. The scalar phase energy does not automatically supply the complete matrix readings used below.

First decide whether data belong to this source class. For a complex matrix $Z$ with every entry nonzero, put $W_{jk}=1/Z_{jk}$, an entrywise reciprocal rather than a matrix inverse. [The exact necessary and sufficient conditions](lean:D5/S3/LinearAlgebra/Matrix/DifferenceArrays.reciprocal_array_iff) are

$$
\operatorname{Re}W_{jk}=1,\qquad
W_{jk}+W_{k\ell}-W_{j\ell}=1.
$$

The conditions hold for all indices. Necessity follows from $W_{jk}=1-i(\lambda_j-\lambda_k)/\alpha$. Conversely, taking three equal indices in the second condition gives $W_{jj}=1$. Fix a reference label $r$ and set $\lambda_j=-\alpha\operatorname{Im}W_{jr}$; taking $\ell=r$ in that condition and subtracting imaginary parts reconstructs the displayed $W_{jk}$, whose reciprocal gives $Z=C(\lambda)$. The source is therefore unique up to common translation. Over every commutative ring, [an array consists of the differences of one family of numbers if and only if the three-index additivity holds, and the family is unique up to a common translation](lean:D5/S3/LinearAlgebra/Matrix/DifferenceArrays.array_of_differences_iff). Hermitian symmetry, unit diagonal and positive semidefiniteness follow. Those properties alone do not characterize the class: the correlation witness above has $1/Q_{12}=(4+3i)/5$, with real part different from one. Even pairwise satisfaction of the real-part condition need not give additive differences: gaps $1,1,3$ violate the three-index condition.

Squared moduli also admit a complete realizability criterion. Let a real symmetric matrix $Z$ satisfy $Z_{jj}=1$ and $0<Z_{jk}\le1$, and put

$$
D_{jk}=\alpha^2(1/Z_{jk}-1),\qquad
J=I-\frac1n\mathbf1\mathbf1^{\mathsf T},\qquad
B=-\frac12JDJ.
$$

Then $Z=R(\lambda)$ if and only if $B$ is positive semidefinite of rank at most one. If $D_{jk}=(\lambda_j-\lambda_k)^2$, expansion gives $B=(J\lambda)(J\lambda)^{\mathsf T}$. Conversely, let $r_j$ be the row means of $D$ and $m$ its overall mean; symmetry and zero diagonal give

$$
B_{jk}=-\tfrac12(D_{jk}-r_j-r_k+m),\qquad
B_{jj}=r_j-m/2,\qquad
D_{jk}=B_{jj}+B_{kk}-2B_{jk}.
$$

The finite real spectral decomposition writes a positive-semidefinite $B$ of rank at most one as $vv^{\mathsf T}$, including $v=0$. The last identity gives $D_{jk}=(v_j-v_k)^2$, hence $Z=R(v)$. Nonzero rank-one factorizations differ only by a common sign, so the source is unique up to translation and reflection. This one-dimensional squared-distance constraint cannot be replaced by entrywise reciprocals or positive semidefiniteness alone.

**The exact distance to a real collision source.** Let $\lambda$ be distinct, put $g=\min_{j<k}|\lambda_j-\lambda_k|>0$, and let $\mathcal S$ be the real source lists with the same label count and at least one repetition. In the maximum-entry norm the exact distance is

$$
d_C:=\inf_{\nu\in\mathcal S}\|C(\lambda)-C(\nu)\|_{\max}
 =\rho_C(g):=\frac{g}{\sqrt{\alpha^2+g^2}}.
$$

Every repeated candidate has some $\nu_p=\nu_q$, making that matrix entry one. Its distance from the original entry is $|\lambda_p-\lambda_q|/\sqrt{\alpha^2+(\lambda_p-\lambda_q)^2}\ge\rho_C(g)$. Squaring and cross multiplying positive denominators proves the monotonicity. To attain the bound, choose a closest pair $p,q$ and move only $\lambda_p$ to $\lambda_q$. This real-source witness changes only row and column $p$, with error exactly $\rho_C(g)$ at the collision pair. For any other label put $x=\lambda_p-\lambda_r$, $y=\lambda_q-\lambda_r$; then $|x|,|y|\ge g$ and $|x-y|=g$, so

$$
\left|\frac{\alpha}{\alpha-ix}-\frac{\alpha}{\alpha-iy}\right|
 =\frac{\alpha|x-y|}{\sqrt{\alpha^2+x^2}\sqrt{\alpha^2+y^2}}
 \le\frac{\alpha g}{\alpha^2+g^2}\le\rho_C(g).
$$

Thus the infimum is attained. Each entry modulus is bounded by the operator norm; the row-and-column difference above has norm equal to the Euclidean norm of its off-diagonal vector. Consequently,

$$
\rho_C(g)\le\inf_{\nu\in\mathcal S}\|C(\lambda)-C(\nu)\|_{\mathrm{op}}
 \le\sqrt{n-1}\,\rho_C(g).
$$

For the whole fixed-height cluster $\lambda_j=\lambda_0+\delta\mu_j$, with distinct fixed $\mu_j$, the real-source distance therefore has order $\delta$ in both norms. The earlier distance to arbitrary singular correlation matrices has order $\delta^{2(n-1)}$. The candidate class has changed; the operator norm has not.

Keep exact sources distinct from measurement reports. If $\|\widehat Z-C(\lambda)\|_{\max}\le\eta$ is independently proved, a sufficient a posteriori noncollision test is

$$
|1-\widehat Z_{jk}|>\eta\quad(j<k).
$$

A repeated occurrence would make some true entry one, immediately contradicting the test. For a fixed true source, the reverse triangle inequality makes every report in its error ball pass if $2\eta<\rho_C(g)$. This threshold is sharp for reliable decisions covering both simple and repeated sources: the arithmetic midpoint between the original matrix and the attaining collision-source matrix is compatible with both at radius $\rho_C(g)/2$. Both candidates are real sources; the midpoint report need not belong to the source class. The unknown true $g$ specifies an a priori performance scale; the a posteriori test uses the report and proved error.

**After losing phase, a whole cluster and an external anchor differ.** Put $d_R=\inf_{\nu\in\mathcal S}\|R(\lambda)-R(\nu)\|_{\max}$. A collision entry immediately gives

$$
d_R\ge\rho_R(g):=\frac{g^2}{\alpha^2+g^2}.
$$

For two points collapse attains this bound, with exact common-report ambiguity radius $\rho_R(g)/2$; no equality is claimed for general multiple-point sources. For the whole cluster $\lambda_j=\lambda_0+\delta\mu_j$, put $m=\min_{j<k}|\mu_j-\mu_k|>0$, $M=\max_{j<k}|\mu_j-\mu_k|$. Collapse a closest pair again; affected old and new differences satisfy $|x|,|y|\le\delta M$ and $|x-y|=\delta m$. The entrywise identity gives

$$
\begin{aligned}
\left|\frac{\alpha^2}{\alpha^2+x^2}-\frac{\alpha^2}{\alpha^2+y^2}\right|
 &=\frac{\alpha^2|x-y||x+y|}{(\alpha^2+x^2)(\alpha^2+y^2)},\\
\frac{\delta^2m^2}{\alpha^2+\delta^2m^2}
 &\le d_R\le\frac{2\delta^2mM}{\alpha^2}.
\end{aligned}
$$

Thus squared-modulus precision for this whole cluster has order $\delta^2$. Replacing the true matrix in the a posteriori test by $R$, the condition $2\eta<\rho_R(g)$ makes every report pass; the midpoint between the two real sources above gives ambiguity at an error of the same order. This matches the exponent, not an optimal general multiple-point constant.

A fixed external anchor can restore a linear scale. Take $\lambda=(0,\delta,b)$ with $b>0$ and $0<\delta\le b/2$, and put $F(t)=\alpha^2/(\alpha^2+t^2)$. If a candidate's first two labels collide, their two anchor entries must coincide. The maximum error is therefore at least half the difference of the two original entries:

$$
\frac{|F(b)-F(b-\delta)|}{2}
 =\frac{\alpha^2\delta(2b-\delta)}{2(\alpha^2+b^2)(\alpha^2+(b-\delta)^2)}
 \ge c\delta,\qquad c=\frac{3\alpha^2b}{4(\alpha^2+b^2)^2}>0.
$$

If the collision involves the anchor, the corresponding original gap is at least $b/2$, giving error at least $q=b^2/(4\alpha^2+b^2)$. The three possible collision pairs exhaust all repeated triples; since $\delta\le b/2$, the lower bound is $\min(c,2q/b)\delta$. Collapsing the first pair gives the upper bound $2b\delta/\alpha^2$: use the entrywise difference identity for the anchor entries and $\delta^2/(\alpha^2+\delta^2)\le\delta^2/\alpha^2$ for the collision entry. Squared-modulus precision is therefore linear in this geometry, rather than quadratic; omitted exterior data can change the precision exponent.

These are manual finite real-source results. Approximate satisfaction of the realizability conditions is not exact membership; establishing the true candidate's source and bounding report errors are separate obligations. The phase convention, fixed height, complete labels and error norm cannot be dropped, nor can scalar energy recover all matrix entries. Actual zero data must still be acquired noncircularly: assuming distinct zeros to construct a matrix cannot prove those zeros distinct.

**Unknown feature phases: collision and mirror orientation have different precision (manual derivation).** Retain the same $n\ge2$, $\alpha>0$, complete occurrence labels and real-source class, but now allow diagonal-unitary transformations $UC(\lambda)U^*$ without permuting labels. Use $\|E\|_{\max}=\max_{j,k}|E_{jk}|$ throughout; simultaneous unitary rephasing preserves this norm, rank and multiplicities. Squared moduli remain unchanged, while three-point cyclic products retain additional information.

For a Hermitian unit-diagonal matrix $Z$ with every entry nonzero, put $T_{ijk}(Z)=Z_{ij}Z_{jk}Z_{ki}$. Entry moduli and all triangles $T_{ij0}$ rooted at a fixed label $0$ determine exactly its diagonal-unitary orbit. Phase cancellation proves necessity. Conversely, if these quantities agree for $Z,W$, set $u_i=Z_{i0}/W_{i0}$; equal moduli give $|u_i|=1$ and $u_0=1$. Substitute $Z_{j0}=u_jW_{j0}$ and $Z_{0i}=\overline{u_i}W_{0i}$ in the rooted-triangle equality and cancel the nonzero root edges to obtain $Z_{ij}=u_iW_{ij}\overline{u_j}$. This concerns complete nonzero matrices, not arbitrary sparse graphs.

For a Cauchy source, put $x=\lambda_i-\lambda_j$, $y=\lambda_j-\lambda_k$ and $z=\lambda_k-\lambda_i=-x-y$. Direct multiplication gives

$$
\begin{aligned}
D&=(\alpha^2+x^2)(\alpha^2+y^2)(\alpha^2+z^2)>0,\\
\operatorname{Re}T_{ijk}&=\frac{\alpha^4(\alpha^2+x^2+xy+y^2)}D>0,\\
\operatorname{Im}T_{ijk}&=-\frac{\alpha^3xyz}D.
\end{aligned}
$$

Indeed, the three original denominators multiply to $\alpha(\alpha^2+x^2+xy+y^2)-ixy(x+y)$, with squared modulus $D$; taking its reciprocal proves the formulas. The imaginary part is nonzero exactly when the three values differ, and reflection $\lambda\mapsto-\lambda$ reverses its sign.

Sparse acquisition needs its own geometry and error budget. The [companion section](appendix-c-sparse-cauchy-acquisition.md#sec-om-appc-sparse-cauchy) retains the complete two-anchor reconstruction, real-source orbit criterion and tree collision obstruction. It then proves oriented recovery from sparse triangle products, full noisy separation bounds and a matching cubic simplicity-precision scale for a specified five-label family. Apart from the frozen citations given where they are used, these additions are manual. Each cited theorem supplies only the finite algebraic step it states, and the frozen real-rephasing theorem supplies only its stated criterion.

**Collision distance with unknown phases.** Let the true source be distinct, with $g=\min_{i<j}|\lambda_i-\lambda_j|>0$ and $L=\max_i\lambda_i-\min_i\lambda_i$, retaining the repeated-source set $\mathcal S$. Define

$$
\begin{aligned}
d_{\mathbb T}(\lambda)&=\inf_{\nu\in\mathcal S,\ U\text{ diagonal unitary}}
 \|C(\lambda)-UC(\nu)U^*\|_{\max},\\
q_\alpha(g)&:=1-\frac{\alpha}{\sqrt{\alpha^2+g^2}}
 \le d_{\mathbb T}(\lambda)\le\frac{gL}{\alpha^2}.
\end{aligned}
$$

Some pair entry of a repeated candidate has modulus one. The reverse triangle inequality and monotonicity of $q_\alpha$ prove the lower bound. An explicit source witness proves the upper bound: move label $p$ of a closest pair onto $q$, keeping all other values fixed; set $t=\lambda_p-\lambda_q$, choose $u_p=(2\alpha+it)/(2\alpha-it)$ and leave every other phase one. This phase has exactly unit modulus. For an affected $r\ne p$, put $x=\lambda_p-\lambda_r$ and $y=\lambda_q-\lambda_r$, so $x-y=t$. Exact cancellation removes the linear term:

$$
\begin{aligned}
C(\lambda)_{pr}-u_pC(\nu)_{pr}
 &=-\frac{\alpha t(x+y)}{(2\alpha-it)(\alpha-ix)(\alpha-iy)},\\
|C(\lambda)_{pr}-u_pC(\nu)_{pr}|^2
 &=\frac{\alpha^2t^2(x+y)^2}{(4\alpha^2+t^2)(\alpha^2+x^2)(\alpha^2+y^2)}.
\end{aligned}
$$

Using $|t|=g$, $|x|,|y|\le L$ and the positive denominator bounds gives error at most $gL/\alpha^2$. The other column follows by conjugation; diagonal and unaffected entries agree. Rational inputs keep the entire witness in Gaussian rationals, without phase optimization.

For two labels the lower bound is attained exactly: align the repeated source's off-diagonal unit phase with the original entry, giving error $q_\alpha(g)$. Their midpoint report is compatible with both actual candidates at radius $q_\alpha(g)/2$, and the triangle inequality excludes smaller radii; the report need not be a source. The earlier $\alpha=4$, source $0,3$ witness $Q_{12}=(4-3i)/5$ fails calibrated membership but is a rephased repeated source, so $1/5$ is now an actual collision distance. No attained infimum or exact constant is claimed for general $n$.

Along the fixed distinct shape $\lambda_i=\lambda_0+\delta\mu_i$, $\delta\downarrow0$, put $m=\min_{i<j}|\mu_i-\mu_j|>0$ and $M=\max_i\mu_i-\min_i\mu_i$, so $g=\delta m$ and $L=\delta M$. The identity

$$
q_\alpha(g)=\frac{g^2}{\sqrt{\alpha^2+g^2}(\sqrt{\alpha^2+g^2}+\alpha)}
$$

and the two-sided bounds prove quadratic collision distance. The explicit witness's midpoint gives ambiguity of the same order. With an independently certified report error at most $\eta$, the a posteriori test $|\widehat Z_{ij}|+\eta<1$ for every $i<j$ excludes repetitions; every report in the error ball passes if $2\eta<q_\alpha(g)$. This is sharp for two labels and need not exploit all geometry for larger sources.

A separated anchor still restores the linear scale. Source entries have modulus at most one, so $||v|^2-|w|^2|\le2|v-w|$. Gauge invariance of squared moduli gives $d_R\le2d_{\mathbb T}\le2d_C$. In the preceding triple $(0,\delta,b)$, set $q=b^2/(4\alpha^2+b^2)$, $c=3\alpha^2b/(4(\alpha^2+b^2)^2)$ and $k=\min(c,2q/b)>0$. Its already proved lower bound gives

$$
\frac{k\delta}{2}\le d_{\mathbb T}(0,\delta,b)\le\frac{\delta}{\alpha}
\qquad(b>0,\ 0<\delta\le b/2).
$$

The calibrated closest-pair collapse supplies the upper bound. Quadratic scaling concerns the whole shrinking cluster and does not follow from its smallest gap alone.

**Mirror orientation has a cubic scale.** Define $e_{\mathbb T}(\lambda)=\inf_U\|C(\lambda)-UC(-\lambda)U^*\|_{\max}$. Telescoping a product of three factors of modulus at most one bounds its difference by the sum of three entry errors. Gauge phases cancel and reflection conjugates the product, so

$$
e_{\mathbb T}(\lambda)\ge\frac23\max_{i,j,k}|\operatorname{Im}T_{ijk}|.
$$

Root-edge normalization gives an explicit upper bound. Put $r_i=|C_{i0}|>0$ and $v_i=\overline{C_{i0}}/r_i$. Then $H_{ij}=v_iC_{ij}\overline{v_j}=T_{ij0}/(r_ir_j)$; the reflected source normalizes to $\overline H$. These are actual orbit representatives with entry difference $2|\operatorname{Im}T_{ij0}|/(r_ir_j)$. For this rooted triangle's differences $x,y,z$, the formula becomes

$$
\frac{|\operatorname{Im}T_{ij0}|}{r_ir_j}
 =\frac{\alpha|xyz|}{(\alpha^2+x^2)\sqrt{\alpha^2+y^2}\sqrt{\alpha^2+z^2}}
 \le\frac{|xyz|}{\alpha^3}.
$$

Along the same fixed shape, choose three different values with $V=(\mu_i-\mu_j)(\mu_j-\mu_k)(\mu_k-\mu_i)\ne0$. Then

$$
\begin{aligned}
\frac{\delta^3|V|}{\alpha^3(1+\delta^2M^2/\alpha^2)^3}
 &\le|\operatorname{Im}T_{ijk}|\le\frac{\delta^3|V|}{\alpha^3},\\
e_{\mathbb T}(\lambda)&\le\frac{2\delta^3M^3}{\alpha^3}.
\end{aligned}
$$

Together with the triangle lower bound this proves cubic orientation distance; with at most two distinct values the distance is zero. Reflection preserves distinctness and multiplicities, so orientation ambiguity is not a collision witness.

For report entry errors at most $\eta$, expand the error in the true three-factor product, retaining three linear, three quadratic and one cubic term:

$$
|T_{ijk}(\widehat Z)-T_{ijk}(Z)|\le3\eta+3\eta^2+\eta^3.
$$

A reported imaginary part whose absolute value strictly exceeds this budget certifies its true sign. This supplies cubic sufficient orientation precision; the midpoint of the actual rooted mirror representatives gives ambiguity of the same order, proving the worst-case exponent sharp. Squared moduli cannot distinguish reflection at any precision. Thus calibrated collision detection has a linear scale, unknown-phase whole-cluster collision detection a quadratic scale, and its mirror orientation a cubic scale, with different candidate classes and information. Complete counts, noncircular acquisition of matrices or cyclic products, positive denominator margins, all exterior zeros, Gaussian factors and normalization errors still need independent certification. These finite manual arguments establish no actual $\Xi$ zero simplicity.

**Adaptive height and the missing acquisition.** If $h=\kappa\delta$ for fixed $\kappa>0$, then

$$
C_{jk}=\frac{2\kappa}{2\kappa-i(\mu_j-\mu_k)},\qquad
0\le\operatorname{Tr}(C^2)-n
 \le8\kappa^2\sum_{j<k}\frac1{(\mu_j-\mu_k)^2}.
$$

The matrix is independent of $\delta,\lambda_0$, with fixed positive determinant and spectral margin. The trace-square bound follows directly from the preceding pair identity and denominator bound. Sufficiently small $\kappa$ also passes the strict $n+2$ certificate. This explains the need for adaptive resolution without providing its choice or measurement for free. Actual $\Xi$ still requires a complete occurrence count, noncircular acquisition of the full matrix or equivalent source data, denominator margins for values and derivatives, and every required exterior-zero, Gaussian and normalization error. The scalar phase-energy identity has acquired no off-diagonal entries. Nor can the scalar monotonicity that retains positive exterior contributions be transferred without proof to determinants or inverses. This comparison constructs no map from arithmetic theta-lift spaces to these occurrence features and supplies neither an independent RH proof nor actual simplicity.

**The fixed-resolution global obstruction.** Let $N(T)$ count zeros in $(0,T]$ with multiplicity, and fix $h,L>0$. Each zero contributes integral $2h\arctan L$ on its own radius-$Lh$ neighborhood, using the antiderivative $h\arctan((x-\gamma)/h)$. All these neighborhoods lie in $[-Lh,T+Lh]$. Integrate only this finite zero sum and compare with the nonnegative complete reading to obtain

$$
\begin{aligned}
\sup_{[-Lh,T+Lh]}P_h
 &\ge\frac{2h\arctan L\,N(T)}{T+2Lh},\\
(\forall x,\ P_h(x)\le C)
 &\Longrightarrow N(T)\le\frac{2C(T+2h)}{\pi h}\quad(L=1).
\end{aligned}
$$

No infinite sum and integral have been interchanged. For $\Xi(z)=\xi(1/2+iz)$, the chapter's [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies real-zero location. The Hadamard product gives the class above with $a=0$; this is a literature input, see Titchmarsh, *The Theory of the Riemann Zeta-Function*, 2nd ed., revised by Heath-Brown (Oxford, 1986), §2.12. The zero sum for $P_h$ needed here is also available without the product formula: [subtracting reflected points](appendix-c-actual-xi-acquisition.md#sec-om-appc-xi-scalar-identity) in the frozen [normalized resolvent expansion](lean:D5/S3/Zeros/Resolvent/XiNormalizedResolvent.xi_reading_normalized_resolvent_hasSum) (a manual derivation) gives the formula with no $2ah^2$ term. Only the main term of the count is used: the frozen theorem [`zeta_cumulative_count_coarse`](lean:D5/S3/Weil/ZeroData/ZetaOrdinatePhaseStiffness.zeta_cumulative_count_coarse) unconditionally supplies constants $U>1$ and $D\ge0$ such that, for $T\ge U$, the count $N(T)$ with multiplicity satisfies $\lvert N(T)-T\log T/(2\pi)\rvert\le DT$. The finer formula $N(T)=T\log(T/(2\pi))/(2\pi)-T/(2\pi)+O(\log T)$ is in Chapter 9 of the same book and is not needed below. Since $N(T)/T\to\infty$, every finite global cap fails at every fixed $h>0$, even if all zeros are simple. More quantitatively, for each fixed $L$ the displayed supremum divided by $\log T$ has lower limit at least $h\arctan L/\pi$; arbitrarily large fixed $L$ makes this coefficient approach $h/2$, but the interval also changes with $L$.

The reading target is therefore an adaptive finite-interval certificate with complete errors. Using the supplied RH real-zero input does not create another independent RH proof; no actual $\Xi$ cap or simplicity result has been obtained here. The next section quantifies the trace precision of a different certificate along a specified collision family.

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

## C.4 Symmetry Multiplicity and Factorwise Simplicity {#sec-om-appc-symmetry-multiplicity}

The preceding certificates test the spectrum of one specified operator. When that operator commutes with a nonabelian symmetry, its full spectrum and its spectrum on a representation multiplicity space answer different simplicity questions. Apart from the frozen citations given where they are used, the following finite arguments are manual proofs; the arithmetic comparison retains its local analytic hypotheses.

**Two kinds of cyclic probe.** Let a finite group $G$ act unitarily on a nonzero finite-dimensional complex Hilbert space $H$, and let the self-adjoint $A$ commute with that action. In the decomposition into inequivalent complex irreducibles, Schur's lemma gives

$$
H=\bigoplus_\chi V_\chi\otimes M_\chi,\qquad
U(g)=\bigoplus_\chi U_\chi(g)\otimes I,\qquad
A=\bigoplus_\chi I\otimes B_\chi.
$$

Here $d_\chi=\dim V_\chi$, each $B_\chi$ is self-adjoint, and $n_{\chi,\gamma}$ is the dimension of its $\gamma$-eigenspace, with zero allowed. The full $\gamma$-eigenspace has dimension $m_\gamma=\sum_\chi d_\chi n_{\chi,\gamma}$. For freely chosen seeds $b_1,\ldots,b_q$, distinguish the spans of $A^k b_j$ and of $U(g)A^k b_j$, including $k=0$. Their least possible seed counts are respectively

$$
q_A=\max_\gamma\sum_\chi d_\chi n_{\chi,\gamma},\qquad
q_{G,A}=\max_{\chi,\gamma}\left\lceil\frac{n_{\chi,\gamma}}{d_\chi}\right\rceil.
$$

For the first formula, projection onto a full eigenspace leaves at most $q$ projected seeds. Conversely choose a basis of each eigenspace, pad each list to $q_A$, and sum its $j$th vectors over eigenvalues to form $b_j$. Lagrange polynomials in $A$ isolate each eigenspace and recover every chosen basis vector. This proves both necessity and attainment, retaining collisions between different representation sectors in the sum.

For the second formula, write each seed component in $V_\chi\otimes E_{\chi,\gamma}$ as $\sum_{a=1}^{d_\chi}e_a\otimes w_{j,a}$. Group translates and powers of $A$ cannot leave $V_\chi\otimes\operatorname{span}\{w_{j,a}\}$, so generation requires $n_{\chi,\gamma}\le qd_\chi$. For attainment, partition a basis of each $E_{\chi,\gamma}$ into $q$ lists of length at most $d_\chi$ and use them as these coefficient vectors. The central projectors $Q_\chi=(d_\chi/|G|)\sum_g\overline{\chi(g)}U(g)$ isolate $\chi$, and Lagrange projectors isolate $\gamma$. Matrix-coefficient orthogonality gives every matrix unit on an irreducible unitary block:

$$
\frac{d_\chi}{|G|}\sum_{g\in G}
 \overline{U_\chi(g)_{ab}}\,U_\chi(g)=E_{ab}.
$$

Applying $E_{ra}$ recovers every $e_r\otimes w_{j,a}$, proving generation and the minimum. These are finite-dimensional existence statements for chosen complex seeds; no infinite spectral realization or noisy recovery is asserted. A single group-orbit seed allows $n_{\chi,\gamma}\le d_\chi$, which permits repeated eigenvalues of $B_\chi$ when $d_\chi>1$. Every $B_\chi$ is cyclic in the ordinary sense if and only if factorwise simplicity holds, so this is a necessary and sufficient finite test. Ordinary cyclicity of the full $A$ instead forces $m_\gamma=1$, excluding even multiplicity forced by the symmetry.

**Two explicit $S_3$ operators.** On $\mathbb C[S_3]$, take left translation $L_g\delta_h=\delta_{gh}$ and right translation $R_g\delta_h=\delta_{hg^{-1}}$. They commute. For $u=(12)$, $v=(23)$ and $w=(13)$, put

$$
A=R_u+2R_v,\qquad C=R_u+R_v+R_w.
$$

Both are self-adjoint integer matrices commuting with every $L_g$. The regular representation has trivial and sign sectors once each and the two-dimensional standard representation twice. On the standard multiplicity space, $u,v$ are involutions, and $uv$ is a three-cycle, so $uv+(uv)^{-1}=-I$. Thus $(u+2v)^2=3I$ and its trace is zero. The eigenvalues on this multiplicity space are $\sqrt3,-\sqrt3$, each once; the trivial and sign values are $3,-3$. For $C$, the central transposition class sum is $3,-3,0$ on the three irreducibles, respectively: its standard scalar is $3\chi_{\mathrm{std}}((12))/2=0$. This gives [the two characteristic polynomials](lean:D5/S3/LinearAlgebra/Matrix/ThreeLetterRegularTraces.transposition_sums_characteristic_polynomials) and the respective seed counts

$$
\begin{aligned}
\det(xI-A)&=(x^2-9)(x^2-3)^2,& q_A&=2,\\
\det(xI-C)&=x^4(x^2-9),& q_C&=4.
\end{aligned}
$$

In both cases $\delta_1$ has full group-orbit span, since $L_g\delta_1=\delta_g$. Yet the standard multiplicity operator is simple for $A$ and is the zero operator on a two-dimensional space for $C$. A single group-orbit probe therefore distinguishes neither factor simplicity nor the ordinary seed count. No limiting or rounding argument is involved.

**All ordinary traces can lose factor labels (manual derivation).** The preceding two operators have different full characteristic polynomials. On the same left regular representation, now let $c=(123)$ and define

$$
Q=\frac{2I-R_c-R_{c^{-1}}}{3},\qquad
X=Q(I+R_u),\qquad Y=2(I-Q).
$$

The central class sum $R_c+R_{c^{-1}}$ acts by $2$ on the trivial and sign representations and by $-I$ on the standard representation. Thus $Q$ is exactly the rank-four standard isotypic orthogonal projection. It commutes with the self-adjoint involution $R_u$, so $X,Y$ are rational self-adjoint positive-semidefinite matrices commuting with every left translation. On the standard multiplicity space, $R_u$ has eigenvalues $1,-1$. The three sectors of $X$ are therefore $0,0,\{0,2\}$, while those of $Y$ are $2,2,\{0,0\}$. Counting the standard representation dimension two, both full spectra are $\{0,0,0,0,2,2\}$. Hence

$$
\begin{aligned}
\det(xI-X)&=\det(xI-Y)=x^4(x-2)^2,\\
\operatorname{Tr}(X^k)&=\operatorname{Tr}(Y^k)=2^{k+1}\quad(k\ge1).
\end{aligned}
$$

At $k=0$ both traces equal $6$, interpreting the zeroth operator power as the identity. The standard multiplicity block of $X$ is simple, whereas that of $Y$ has a repeated eigenvalue. The information obstruction persists with a known strictly positive spectral floor: for rational $\alpha,\beta>0$, set $X_\alpha=\alpha I+\beta X$, $Y_\alpha=\alpha I+\beta Y$. Both full spectra have $\alpha$ four times and $\alpha+2\beta$ twice, while their standard multiplicity blocks are $\{\alpha,\alpha+2\beta\}$ and $\{\alpha,\alpha\}$. Thus for either $Z\in\{X_\alpha,Y_\alpha\}$,

$$
\begin{aligned}
\operatorname{Tr}(Z^k)&=4\alpha^k+2(\alpha+2\beta)^k\quad(k\ge0),\\
\operatorname{Tr}(e^{-tZ})&=4e^{-t\alpha}+2e^{-t(\alpha+2\beta)},\\
\operatorname{Tr}(zI-Z)^{-1}&=\frac4{z-\alpha}+\frac2{z-\alpha-2\beta}.
\end{aligned}
$$

The last identity requires $z$ outside the spectrum; the heat-trace identity holds for real $t$. Lean verifies, for integer matrices after clearing denominators, that [$X$ and $Y$ have the same characteristic polynomial, that all powers of $X_\alpha$ and $Y_\alpha$ have equal traces, and that $QX=X$ while $QY=0$](lean:D5/S3/LinearAlgebra/Matrix/ThreeLetterRegularTraces.equal_traces_of_different_blocks). The heat and resolvent traces come from the spectra and remain manual derivations. Even complete heat traces or resolvent traces counting multiplicity cannot distinguish the two factor-simplicity patterns. The loss concerns representation labels, independently of truncation or rounding.

**Recovering multiplicity blocks with character-resolved traces.** For the specified finite-dimensional decomposition in this section, put $p_{\chi,k}=\operatorname{Tr}(B_\chi^k)$ and $T_k(g)=\operatorname{Tr}(U(g)A^k)$. Tensor-product traces and direct-sum additivity give $T_k(g)=\sum_\chi\chi(g)p_{\chi,k}$. Multiplying by the conjugate character and averaging over the group, character orthogonality immediately gives

$$
p_{\chi,k}=\frac1{|G|}\sum_{g\in G}\overline{\chi(g)}T_k(g)
=\frac{\operatorname{Tr}(Q_\chi A^k)}{d_\chi}\qquad(k\ge0).
$$

Here $Q_\chi$ is the central projection defined above. The isotypic projection trace includes the representation dimension: at $k=0$, the left side is $\dim M_\chi$, whereas the projection trace is $d_\chi\dim M_\chi$. A sum over class representatives must still include the class sizes, rather than giving each representative equal weight.

For the $S_3$ regular representation, let $E_k=T_k(e)$, $F_k=T_k(u)$, $C_k=T_k(c)$, write $a,b$ for the one-dimensional sector eigenvalues, and put $w_k=\operatorname{Tr}(B_{\mathrm{std}}^k)$. The three class sizes are $1,3,2$, and the trivial, sign and standard characters are $(1,1,1)$, $(1,-1,1)$ and $(2,0,-1)$. Therefore

$$
\begin{aligned}
E_k&=a^k+b^k+2w_k,&F_k&=a^k-b^k,&C_k&=a^k+b^k-w_k,\\
w_k&=\frac{E_k-C_k}{3},&a^k&=\frac{E_k+2C_k+3F_k}{6},&b^k&=\frac{E_k+2C_k-3F_k}{6}.
\end{aligned}
$$

Multiplied by $3$ and $6$, the second line consists of [identities in every commutative ring](lean:D5/S3/LinearAlgebra/Matrix/ThreeLetterRegularTraces.block_moments_from_three_traces). At $k=0$, identity powers again give $w_0=2$ and moment $1$ for each one-dimensional block. If the standard block has real eigenvalues $r,s$, then [there is likewise the identity](lean:D5/S3/LinearAlgebra/Matrix/ThreeLetterRegularTraces.block_discriminant_from_traces)

$$
6(E_2-C_2)-(E_1-C_1)^2
=9(2w_2-w_1^2)=9(r-s)^2.
$$

Strict positivity therefore detects exactly simplicity of this two-dimensional block; for a larger block, positive variance alone does not prove simplicity. For the above $X,Y$ and $k\ge1$, both identity-class traces are $2^{k+1}$ and both transposition-class traces vanish, but their three-cycle traces are $-2^k$ and $2^{k+1}$, respectively. The test gives $36$ and $0$. The first two moments in the identity and three-cycle channels suffice for this standard block, whereas all ordinary traces together do not. This claims no two-channel requirement for arbitrary precombined measurements: the projector-weighted channel $\operatorname{Tr}(QA^k)/2$ already gives $w_k$ directly.

The labelled determinant factorizations are

$$
\begin{aligned}
X:&\quad x\cdot x\cdot[x(x-2)]^2,\\
Y:&\quad(x-2)\cdot(x-2)\cdot[x^2]^2.
\end{aligned}
$$

Both products have order four at zero, but their standard factors have orders one and two. Every factor is a polynomial, so no poles cancel. Holomorphy and noncancellation alone therefore still do not recover factor labels from the product. These are finite determinant factors, not actual Artin $L$-functions; the arithmetic comparison below additionally needs a multiplicity-preserving correspondence, correct normalization, domains, convergence and complete errors. This finite manual proof constructs no arithmetic spectral realization and proves no zeta zero simple.

**Labels can also change the precision exponent at a collision (manual derivation).** After recovering the block moments, internal simplicity and absence of common eigenvalues remain separate questions. Let $A,B$ be specified self-adjoint blocks of known positive dimensions $d,e$, with real eigenvalues $\lambda_i,\mu_j$ listed with multiplicity. Put

$$
p(x)=\prod_{i=1}^d(x-\lambda_i),\qquad
q(x)=\prod_{j=1}^e(x-\mu_j).
$$

The first $d,e$ traces of the respective blocks recover $p,q$ by Newton recurrence. In ascending coefficient bases, define the Sylvester matrix $S(p,q)$ as the matrix of $(u,v)\mapsto qu+pv$, where $\deg u<d$ and $\deg v<e$: its first $d$ columns are shifts of $q$, and its last $e$ columns are shifts of $p$. Then

$$
\begin{aligned}
R(p,q):=\det S(p,q)&=\prod_{i,j}(\lambda_i-\mu_j),\\
\operatorname{Disc}(pq)&=\operatorname{Disc}(p)\operatorname{Disc}(q)R(p,q)^2.
\end{aligned}
$$

Here the discriminant is the product of squared differences over all unordered root pairs. The second identity partitions those pairs within and between blocks; with the product of root differences in place of $R$ it [holds over every commutative ring](lean:D5/S3/Algebra/RootDifferenceProducts.discriminant_of_two_lists). To prove the first while allowing internal repetitions, use the target basis $1,x,\ldots,x^{d-1},p,xp,\ldots,x^{e-1}p$. Since $p$ is monic, its change-of-basis determinant is one. The matrix becomes block triangular, with diagonal blocks multiplication by $q$ modulo $p$ and the identity. In $\mathbb R[x]/(p)$ the monic basis $b_0=1$, $b_j=\prod_{i=1}^j(x-\lambda_i)$ satisfies $xb_j=\lambda_{j+1}b_j+b_{j+1}$, with $b_d=0$. Multiplication by $x$ is triangular with diagonal $\lambda_i$, so multiplication by $q$ has diagonal $q(\lambda_i)$; taking determinants proves the root-difference product. Thus $R\ne0$ excludes exactly cross-block collisions; if both blocks are internally simple, $pq$ is simple. A weighted product $p^aq^b$ requires keeping its weights separately: for example, $a>1$ already repeats every $p$-root in the product.

Two kernel dimensions must remain distinct. If $g=\gcd(p,q)$ has degree $r$, write $p=gp_1,q=gq_1$. Coprimality makes all solutions of $qu+pv=0$ precisely $u=p_1w,v=-q_1w$, with $\deg w<r$, so the nullity of $S$ is $\sum_t\min(m_A(t),m_B(t))$. By contrast, $X\mapsto AX-XB$ multiplies eigenvector matrix units by $\lambda_i-\mu_j$, giving nullity $\sum_t m_A(t)m_B(t)$. For $p=x^2,q=x^3$ the counts are $2,6$.

**From labelled errors to strict separation.** Apply C.1 separately to real trace reports for the two blocks, obtaining reported polynomials $\widehat p,\widehat q$ and coefficient-error bounds $E_{p,k},E_{q,k}$. Define

$$
\begin{aligned}
M_p&=\sum_{k=0}^d|\widehat c_{p,k}|,&\eta_p&=\sum_{k=1}^dE_{p,k},\\
M_q&=\sum_{k=0}^e|\widehat c_{q,k}|,&\eta_q&=\sum_{k=1}^eE_{q,k},\\
\mathcal B&=(M_q+\eta_q)^d(M_p+\eta_p)^e-M_q^dM_p^e.
\end{aligned}
$$

Expand the determinant multilinearly in its columns and subtract the term taking only reported columns. Each remaining term is bounded by the product of its column $\ell^1$ norms: the absolute Leibniz sum contains only some of the nonnegative terms in the product of all column sums. The first $d$ reported columns have norm $M_q$ and errors at most $\eta_q$, and the last $e$ have bounds $M_p,\eta_p$. Summing every nonempty error-column combination gives exactly

$$
|R(p,q)-\det S(\widehat p,\widehat q)|\le\mathcal B.
$$

For rational matrices Lean verifies [this kind of error bound](lean:D5/S3/LinearAlgebra/Matrix/DeterminantErrorBounds.determinant_error_bound) and [the criterion for a nonzero determinant that follows from it](lean:D5/S3/LinearAlgebra/Matrix/DeterminantErrorBounds.determinant_nonzero_of_error_bound), stated for integer matrices after clearing denominators. That the Sylvester determinant equals the product of root differences remains the manual derivation above. The strict test $|\det S(\widehat p,\widehat q)|>\mathcal B$, computed entirely from reports, therefore certifies disjoint block spectra. The reported polynomials need not themselves be real-rooted. Every mixed and higher-order error term remains. This is a sufficient certificate, with no claim to give the exact distance to the entire collision set.

**The same four readings, with linear and quadratic scales.** For $0<h\le1/4$, take

$$
\begin{aligned}
A_h&=\operatorname{diag}(1-h,3),& B_h&=\operatorname{diag}(1+h,5),\\
p_h&=(x-1+h)(x-3),&q_h&=(x-1-h)(x-5),\\
R(p_h,q_h)&=-4h(4+h)(2-h),&|R(p_h,q_h)|&\ge119h/4.
\end{aligned}
$$

For rational $h$ Lean verifies the last line for [the product of root differences](lean:D5/S3/Algebra/RootDifferenceProducts.split_pair_difference_product), and also [the eight power sums](lean:D5/S3/Algebra/RootDifferenceProducts.split_pair_power_sums) in the two lists of readings below. Each block stays internally simple at $h=0$, where the only cross-block collision is at $1$; for $h>0$ the minimum cross-block gap is $2h$. Reading the first two traces of each block, or the first four ordinary traces of their direct sum, gives two lists of four real scalars each:

$$
\begin{aligned}
L_h&=(4-h,10-2h+h^2,6+h,26+2h+h^2),\\
U_h&=(10,36+2h^2,154+6h^2,708+12h^2+2h^4),\\
\|L_h-L_0\|_\infty&=2h+h^2,&\|U_h-U_0\|_\infty&=12h^2+2h^4.
\end{aligned}
$$

Closed coordinate-error boxes of radius $\varepsilon$ around two specified exact lists intersect exactly when their center distance is at most $2\varepsilon$. The triangle inequality proves necessity, and the midpoint proves sufficiency. Thus a common report for the separated and specified colliding spectra first becomes possible at $\varepsilon=h+h^2/2$ with labels, and at $\varepsilon=6h^2+h^4$ with ordinary traces. If the fixed report is the exact separated list, compatibility begins at the full center distance. These are exact thresholds for the specified pair of models; no nearest-collision problem has been solved.

Both scales also admit sufficient certificates valid for **every** report, rather than only obstructions. First suppose each of the four labelled readings has error at most the declared $\varepsilon\le h/4096$. Then $\varepsilon\le1/16$, and the quadratic case of C.1 gives

$$
M_p\le9,\qquad M_q\le15,\qquad
\eta_p\le6\varepsilon,\qquad\eta_q\le8\varepsilon.
$$

Indeed, the sum of coefficient-error bounds for a quadratic is $(|\widehat a_1|+3/2)\varepsilon+\varepsilon^2/2$. The reported first moments have absolute values at most $65/16,101/16$, giving the last two bounds. The true coefficient norms are $8-4h\le8$ and $12+6h\le27/2$; applying the same estimate in reverse, centered at the true data, gives the first two bounds. The error polynomial has nonnegative coefficients, so

$$
\mathcal B\le(15+8\varepsilon)^2(9+6\varepsilon)^2-15^2 9^2
\le50000\varepsilon.
$$

The last constant follows by direct expansion: the difference on the right divided by $\varepsilon$ increases for positive $\varepsilon$ and equals $740025/16<50000$ at $\varepsilon=1/16$. Hence $2\mathcal B\le100000h/4096<119h/4\le|R(p_h,q_h)|$. The determinant-error bound makes the reported determinant's absolute value at least $|R|-\mathcal B>\mathcal B$, so every report passes the separation certificate.

For the four ordinary traces, suppose each coordinate error is at most the declared $\varepsilon\le h^2/10000$. The true polynomial is

$$
P_h=\bigl((x-1)^2-h^2\bigr)(x-3)(x-5).
$$

Choose the four C.2 intervals $(1/2,1)$, $(1,3/2)$, $(5/2,7/2)$, $(9/2,11/2)$. At the ordered guard points $1/2,1,3/2,5/2,7/2,9/2,11/2$, the signs are $+,-,+,+,-,-,+$. The magnitude at $1$ is $8h^2$; lower bounds at the other six points are respectively

$$
135/64,\quad63/64,\quad175/64,\quad297/64,\quad585/64,\quad1615/64,
$$

each at least $8h^2$. The true coefficient norm is $24(4-h^2)\le96$. Since $\varepsilon\le1$, C.1 gives $B_j\le\varepsilon$; the reverse estimate bounds every reported coefficient in absolute value by $96$. Both the actual evaluation error and the envelope computed from the report are therefore at most

$$
96\varepsilon\sum_{j=1}^4j(11/2)^{4-j}=23748\varepsilon
$$

at every guard point. Twice this bound is strictly less than $8h^2$. Every report retains the guard signs, with reported magnitudes strictly exceeding their error envelopes. C.2 gives one simple real root in each of the four open intervals with disjoint interiors.

Along this fixed transversal-collision family, both the sufficient radius and the common-report ambiguity radius have order $h$ for labelled data and order $h^2$ for ordinary data. The comparison uses equal scalar reading counts and retains all higher-order trace terms; it asserts no such label advantage for arbitrary internal repetitions or simultaneous collisions. If labels come from the character projection above, errors for the normalized block traces must first be proved: raw-channel errors cannot simply be reused. Arithmetic applications additionally need a correspondence preserving labels and zero orders, complete spectral scope and control of omitted spectrum. The finite separation certificate supplies none of those interfaces.

**Which arithmetic multiplicity?** The product discriminant above separates internal simplicity, cross-block separation and weights. Arithmetic factorization has the same distinctions. Let $K/\mathbb Q$ be finite Galois with group $G$, let $J\le G$, and set $F=K^J$. In Artin formalism the exponents for this fixed field are

$$
\zeta_F(s)=\prod_\chi L(s,\chi)^{a_\chi},\qquad
 a_\chi=\dim V_\chi^J.
$$

These weights come from the permutation representation $\mathbb C[G/J]$: Frobenius reciprocity gives its irreducible multiplicities $a_\chi$. At each unramified prime, the Frobenius cycles on cosets have the residue degrees as their lengths. The determinant Euler factor is therefore the Dedekind Euler factor, and decomposition into irreducibles supplies the displayed exponents. At a ramified prime, Artin factors use the inertia-invariant spaces. Even if those finitely many factors are omitted in this comparison, they are holomorphic and nonzero in $\operatorname{Re}s>0$: their Frobenius eigenvalues are roots of unity and $|p^{-s}|<1$. Thus the unramified determinant comparison suffices for the following local-order calculation once meromorphic continuations on a common connected domain are supplied and the identity theorem is applied; full Artin formalism includes the ramified factors as well.

At a fixed $s_0$ in the open critical strip, assume these continuations have nonzero meromorphic germs of finite orders $\nu_\chi$. Writing each germ as $(s-s_0)^{\nu_\chi}$ times a holomorphic unit gives

$$
\operatorname{ord}_{s_0}\zeta_F=\sum_\chi a_\chi\nu_\chi.
$$

Negative orders represent poles. If every factor is holomorphic there, the orders are nonnegative, and a factor zero contributes without cancellation. Without that hypothesis the weighted-order identity alone cannot transfer zero localization: weights $(1,1,2)$ and orders $(-2,0,1)$ sum to zero. The germs $t^{-2},1,t$ exhibit the cancellation algebraically; they are not an Artin counterexample.

For $S_3$, the characters on the identity, transposition and three-cycle classes are $(1,1,1)$, $(1,-1,1)$ and $(2,0,-1)$. In its Galois closure the weights are $(1,1,2)$. For a nonnormal cubic fixed field, $J$ has order two and $a_\chi=(d_\chi+\chi((12)))/2$, giving $(1,0,1)$. Hence

$$
\zeta_K=\zeta L_{\mathrm{sgn}}L_{\mathrm{std}}^2,\qquad
\zeta_F=\zeta L_{\mathrm{std}}.
$$

If $L_{\mathrm{std}}$ has a simple zero at $s_0$ and the other factors are holomorphic and nonzero there, the two Dedekind orders are exactly $2$ and $1$. This conditional comparison exhibits no actual arithmetic zero. It explains why simplicity of each primitive factor differs from simplicity of a Dedekind product. A spectral approach must identify the correct multiplicity spaces and preserve arithmetic orders before applying the finite certificates. Neither the symmetry calculation nor Artin factorization supplies the missing holomorphy, general zero localization or factorwise simplicity results. The zeta-zero simplicity problem in Chapter 15 remains open.

Enlarging one fixed-field product to all intermediate fields gives a sharper boundary for label loss. [Subfield orders and rational orbits](appendix-c-artin-subfield-orders.md#sec-om-appc-artin-subfields) supplies the complete manual reconstruction, separates the recoverable $S_3$ case from the remaining $C_3$ ambiguity, and retains signed orders and the independent holomorphy requirement.
