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

**Which arithmetic multiplicity?** Let $K/\mathbb Q$ be finite Galois with group $G$, let $J\le G$, and set $F=K^J$. In Artin formalism the exponents for this fixed field are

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
