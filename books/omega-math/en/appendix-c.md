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

The preceding certificates test the spectrum of one specified operator. When that operator commutes with a nonabelian symmetry, its full spectrum and its spectrum on a representation multiplicity space answer different simplicity questions. The following finite arguments are manual proofs; the arithmetic comparison retains its local analytic hypotheses.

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

Applying $E_{ra}$ recovers every $e_r\otimes w_{j,a}$, proving generation and the minimum. These are finite-dimensional existence statements for chosen complex seeds; no infinite spectral realization or noisy recovery is asserted. A single group-orbit seed allows $n_{\chi,\gamma}\le d_\chi$, which permits repeated eigenvalues of $B_\chi$ when $d_\chi>1$. Ordinary cyclicity of each $B_\chi$ is a sufficient finite test for factorwise simplicity. Ordinary cyclicity of the full $A$ instead forces $m_\gamma=1$, excluding even multiplicity forced by the symmetry.

**Two explicit $S_3$ operators.** On $\mathbb C[S_3]$, take left translation $L_g\delta_h=\delta_{gh}$ and right translation $R_g\delta_h=\delta_{hg^{-1}}$. They commute. For $u=(12)$, $v=(23)$ and $w=(13)$, put

$$
A=R_u+2R_v,\qquad C=R_u+R_v+R_w.
$$

Both are self-adjoint integer matrices commuting with every $L_g$. The regular representation has trivial and sign sectors once each and the two-dimensional standard representation twice. On the standard multiplicity space, $u,v$ are involutions, and $uv$ is a three-cycle, so $uv+(uv)^{-1}=-I$. Thus $(u+2v)^2=3I$ and its trace is zero. The eigenvalues on this multiplicity space are $\sqrt3,-\sqrt3$, each once; the trivial and sign values are $3,-3$. For $C$, the central transposition class sum is $3,-3,0$ on the three irreducibles, respectively: its standard scalar is $3\chi_{\mathrm{std}}((12))/2=0$. Consequently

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

The last identity requires $z$ outside the spectrum; the heat-trace identity holds for real $t$. Even complete heat traces or resolvent traces counting multiplicity cannot distinguish the two factor-simplicity patterns. The loss concerns representation labels, independently of truncation or rounding.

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

At $k=0$, identity powers again give $w_0=2$ and moment $1$ for each one-dimensional block. If the standard block has real eigenvalues $r,s$, then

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

Here the discriminant is the product of squared differences over all unordered root pairs. The second identity partitions those pairs within and between blocks. To prove the first while allowing internal repetitions, use the target basis $1,x,\ldots,x^{d-1},p,xp,\ldots,x^{e-1}p$. Since $p$ is monic, its change-of-basis determinant is one. The matrix becomes block triangular, with diagonal blocks multiplication by $q$ modulo $p$ and the identity. In $\mathbb R[x]/(p)$ the monic basis $b_0=1$, $b_j=\prod_{i=1}^j(x-\lambda_i)$ satisfies $xb_j=\lambda_{j+1}b_j+b_{j+1}$, with $b_d=0$. Multiplication by $x$ is triangular with diagonal $\lambda_i$, so multiplication by $q$ has diagonal $q(\lambda_i)$; taking determinants proves the root-difference product. Thus $R\ne0$ excludes exactly cross-block collisions; if both blocks are internally simple, $pq$ is simple. A weighted product $p^aq^b$ requires keeping its weights separately: for example, $a>1$ already repeats every $p$-root in the product.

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

The strict test $|\det S(\widehat p,\widehat q)|>\mathcal B$, computed entirely from reports, therefore certifies disjoint block spectra. The reported polynomials need not themselves be real-rooted. Every mixed and higher-order error term remains. This is a sufficient certificate, with no claim to give the exact distance to the entire collision set.

**The same four readings, with linear and quadratic scales.** For $0<h\le1/4$, take

$$
\begin{aligned}
A_h&=\operatorname{diag}(1-h,3),& B_h&=\operatorname{diag}(1+h,5),\\
p_h&=(x-1+h)(x-3),&q_h&=(x-1-h)(x-5),\\
R(p_h,q_h)&=-4h(4+h)(2-h),&|R(p_h,q_h)|&\ge119h/4.
\end{aligned}
$$

Each block stays internally simple at $h=0$, where the only cross-block collision is at $1$; for $h>0$ the minimum cross-block gap is $2h$. Reading the first two traces of each block, or the first four ordinary traces of their direct sum, gives two lists of four real scalars each:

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
