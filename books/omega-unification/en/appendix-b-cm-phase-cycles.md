# CM Phase Networks and Global Cycle Obstructions {#sec-ou-appb-cm-phase-cycles}

The [common-completion and Gram-consistency topic](appendix-b-cm-gram-consistency.md) first separates complete actions, exact moduli and native chord rounding. This page retains phases from one source: four-coordinate signed networks, correlated boxes and first-square certificates lead to a longer cycle missed by every proper principal block, followed by a sufficient repair using one common phase gauge. All added arguments are complete manual derivations (`ARGUED`), without Lean verification.

The support-parity classification also raises a quantitative question: if only small entries leave a safe support, how much spectral reserve survives modulus? The leakage bounds, sharp constant and signed-tail obstruction below turn exact sparsity into a computable error certificate.

The established background remains the [76,149-line `grh-compact` proof and the Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge), with frozen certified scope classical RH and Dirichlet GRH. These finite Gram counterexamples extend neither that scope nor general Dedekind, Hecke or Artin GRH, zero simplicity, or an independent complete human proof.

## A signed-network test for the same entrywise modulus {#sec-ou-appb-cm-phase-network}

Entrywise modulus need not preserve positivity, yet a particular source may still admit a determinant comparison for every phase assignment. The following complete manual argument (`ARGUED`, without Lean verification) reduces that question to positivity of a real symmetric matrix of order three. It uses one exact modulus matrix; the interval version below explains separately how rounded inputs enter.

Let $H$ be a complex Hermitian matrix of order four with nonnegative diagonal; it need not be positive semidefinite. Write

$$
C=|H|=\begin{pmatrix}h_0&a&d&h\\a&h_1&u&w\\d&u&h_2&z\\h&w&z&h_3\end{pmatrix},
$$

and define seven nonnegative scalar weights

$$
\begin{aligned}
A&=h_3adu,& B&=h_2ahw,& C_w&=h_1dhz,& D&=h_0uwz,\\
P&=adwz,& Q_c&=ahuz,& R_c&=dhuw.
\end{aligned}
$$

Choose real allocations $\alpha,\beta$ satisfying

$$
\alpha\ge Q_c,\qquad\beta\ge Q_c,\qquad
(\alpha-Q_c)(\beta-Q_c)\ge Q_c^2,
$$

and form

$$
K=\begin{pmatrix}
A+D-\alpha-R_c&R_c&-(D-\alpha)\\
R_c&B-\beta+C_w-R_c&-C_w\\
-(D-\alpha)&-C_w&C_w+D-\alpha-P
\end{pmatrix}.
$$

If $K\succeq0$, then $\det H\le\det C$. Checking all seven principal minors of $K$ for nonnegativity suffices, including zero and singular cases. This is only a sufficient test for the complete phase comparison; existence of a passing allocation is not claimed.

**Phase loss is network energy.** Diagonal unitary conjugation makes $H_{01},H_{02},H_{03}$ simultaneously real and nonnegative: choose a cancelling unit phase for each nonzero entry, and phase $1$ for a zero entry. This preserves determinants and entrywise moduli. Then write

$$
\begin{aligned}
H_{12}&=u e^{i\theta},&H_{13}&=w e^{i\phi},&H_{23}&=z e^{i\psi},\\
\delta&=\theta+\psi-\phi,&L(t)&=1-\cos t.
\end{aligned}
$$

Phases multiplying zero coefficients are arbitrary. In the determinant, diagonal terms, transpositions and disjoint transpositions are phase independent; each pair of opposite three-cycles contributes a positive cosine term, and each pair of opposite four-cycles a negative one. Subtracting the expansion with all phases zero gives

$$
\begin{aligned}
\det H-\det C&=-2E,\\
E={}&A L(\theta)+B L(\phi)+C_w L(\psi)+D L(\delta)\\
&-P L(\phi-\psi)-Q_c L(\theta+\psi)-R_c L(\phi-\theta).
\end{aligned}
$$

The allocation conditions say precisely that $\bigl(\begin{smallmatrix}\alpha-Q_c&-Q_c\\-Q_c&\beta-Q_c\end{smallmatrix}\bigr)\succeq0$. Its complex quadratic form gives $Q_c|p+q|^2\le\alpha|p|^2+\beta|q|^2$. Take $p=e^{i\phi}(e^{i\delta}-1)$ and $q=e^{i\phi}-1$, then divide by $2$ to obtain

$$
Q_c L(\theta+\psi)\le\alpha L(\delta)+\beta L(\phi).
$$

Put $x=e^{i\theta},y=e^{i\phi},s=e^{i(\phi-\psi)}$ and $v=(x-1,y-1,s-1)^T$. Substitution in the loss identity and expansion of each edge give

$$
\begin{aligned}
2E\ge{}&A|x-1|^2+(B-\beta)|y-1|^2+C_w|y-s|^2\\
&+(D-\alpha)|x-s|^2-P|s-1|^2-R_c|y-x|^2\\
={}&v^*Kv\ge0.
\end{aligned}
$$

This also gives the quantitative reserve $\det C-\det H\ge v^*Kv$. The coefficients $B-\beta,D-\alpha$ may be negative; test the whole network. The complex quadratic form of real symmetric $K$ is the sum of its real quadratic forms on $\Re v,\Im v$.

The seven-minor test needs no invertibility. Necessity follows by restriction to principal subspaces. Conversely, for every $\varepsilon>0$, each leading principal determinant of $K+\varepsilon I$ is a polynomial with nonnegative principal-minor coefficients and leading coefficient $1$, hence is positive. Sylvester's criterion and $\varepsilon\to0$ give $K\succeq0$. For the network energy after fixing the allocation, the test is also necessary: set $(x,y,s)=(e^{i\varepsilon r_1},e^{i\varepsilon r_2},e^{i\varepsilon r_3})$, divide by $\varepsilon^2$ and pass to the limit to recover every $r^TKr$. The initial estimate for $Q_c$ can still lose information.

**A strict extension of fixed allocation.** A simpler sufficient condition is

$$
\begin{aligned}
A&\ge3P/4,&B&\ge5P/4+63Q_c/62,\\
C_w&\ge5P/4+63R_c/62,&D&\ge3P/4+63(Q_c+R_c).
\end{aligned}
$$

Take $\alpha=63Q_c,\beta=63Q_c/62$; the allocation determinant is zero. At equality in all four bounds, put $r_1=(2,0,-1)^T,r_2=(0,2,-1)^T,r_3=(62,1,-63)^T$. Then

$$
K=\frac{3P}{8}r_1r_1^T+\frac{5P}{8}r_2r_2^T+\frac{R_c}{62}r_3r_3^T\succeq0.
$$

Nonnegative excesses in $A,B,C_w,D$ add nonnegative multiples of $e_1e_1^T,e_2e_2^T,(e_2-e_3)(e_2-e_3)^T,(e_1-e_3)(e_1-e_3)^T$, respectively. Thus every instance of the fixed conditions passes the network test.

Containment is strict on the [real symmetric $Q$ in the consistency topic](appendix-b-cm-gram-consistency.md) and $C_0=2|Q^4|$ themselves, retaining both complete actions $b,c$ and $F=7828$. Their weights are

$$
\begin{aligned}
A&=2907569088,&B&=104724230400,\\
C_w&=8026138368,&D&=912356110080,\\
P&=3577620960,&Q_c&=48741336576,&R_c&=5471400960.
\end{aligned}
$$

The third and fourth fixed-condition slacks are $-62171653032/31$ and $-2505729570408$, so both fail. Instead choose $\alpha=\beta=2Q_c$, giving

$$
\frac{K}{864}=\begin{pmatrix}
940173154&6332640&-943140552\\
6332640&11338304&-9289512\\
-943140552&-9289512&948289299
\end{pmatrix}.
$$

All principal minors of this scaled matrix are listed below, indexed by the three coordinates of $v$.

| Principal indices | Principal minor |
| --- | --- |
| $1$ | $940173154$ |
| $2$ | $11338304$ |
| $3$ | $948289299$ |
| $12$ | $10619866703321216$ |
| $13$ | $2042040318414342$ |
| $23$ | $10665697318810752$ |
| $123$ | $14956904233261650554112$ |

All are positive, so every Hermitian phase assignment with these moduli satisfies the determinant comparison. This is the existing four-site illustration, not a high-dimensional native CM carrier. For the real input $R=Q^2$, the native chord algorithm returns exactly twice the modulus of each real dot product, so $U=C_0$ and every defect is zero.

Singular sources can pass too. Take the Gaussian-integer row matrix

$$
R_s=\begin{pmatrix}2&0&2&0\\0&2&0&2\\2&2&0&0\\1&1&1&1\end{pmatrix},
\qquad H_s=2R_sR_s^T.
$$

It is entrywise nonnegative and singular, with weights $(A,B,C_w,D,P,Q_c,R_c)=(0,0,8192,8192,0,0,4096)$. With $\alpha=\beta=0$, the certificate $K=4096(1,1,-2)^T(1,1,-2)$ is singular and positive semidefinite. More generally, on the face $A=B=P=Q_c=0$, the complete phase comparison is equivalent to

$$
C_w\ge R_c,\qquad D\ge R_c,\qquad C_wD\ge R_c(C_w+D).
$$

Here $E=C_wL(\psi)+DL(\delta)-R_cL(\psi-\delta)$, with independent $\psi,\delta$. The complex quadratic form of the chord differences gives sufficiency; two independent small phases give the necessary matrix $\bigl(\begin{smallmatrix}C_w-R_c&R_c\\R_c&D-R_c\end{smallmatrix}\bigr)\succeq0$. The zero source passes as well, without any reciprocal.

**Interval inputs and an envelope no allocation can repair.** If $0\le\ell_{ij}\le C_{ij}\le u_{ij}$ with exact diagonal $h_i$, take

$$
\begin{aligned}
A_-&=h_3\ell_{01}\ell_{02}\ell_{12},&B_-&=h_2\ell_{01}\ell_{03}\ell_{13},\\
(C_w)_-&=h_1\ell_{02}\ell_{03}\ell_{23},&D_-&=h_0\ell_{12}\ell_{13}\ell_{23},\\
P_+&=u_{01}u_{02}u_{13}u_{23},& (Q_c)_+&=u_{01}u_{03}u_{12}u_{23},\\
(R_c)_+&=u_{02}u_{03}u_{12}u_{13}.
\end{aligned}
$$

Every $L$ is nonnegative. Substituting four lower bounds for the positive weights and three upper bounds for the negative weights therefore gives a lower bound for $E$. Apply the same allocation and $K$ test to these bounds. This compares energies, rather than arbitrary entries of $K$. Rational endpoints give a rational certificate.

For normalized native chords $U=\chi/A_{\rm scale}^2$, $A_{\rm scale}\ge1$, the [source-faithful estimate](appendix-b-cm-gram-consistency.md#source-faithful-gram-bounds-after-native-chord-rounding) gives

$$
C_{ij}\ge\sqrt{25/26}\max(0,U_{ij}-34/(35A_{\rm scale}^2))
\ge\frac{49}{50}\max(0,U_{ij}-1).
$$

Independent lower products can nevertheless be too coarse. For the same zero-defect $C_0$, take $u_{ij}=(C_0)_{ij}$ and off-diagonal $\ell_{ij}=\max(0,49((C_0)_{ij}-1)/50)$. For every choice of $\alpha,\beta$, the resulting matrix $K_{\rm env}$ satisfies

$$
(1,0,1)K_{\rm env}(1,0,1)^T
=A_-+(C_w)_--P_+-(R_c)_+
=-\frac{1355820257611}{2500}<0.
$$

The allocations cancel completely in this direction. Equivalently, set $\phi=\delta=0,\psi=-\theta$: the relaxed energy is this negative number times $L(\theta)$. Thus reallocating cannot repair this independent lower-product envelope; its failure does not mean that the exact source fails. Tighter endpoints can use actual integer squared-modulus defects, or retain correlations between products.

**Retain the six variables of one source.** The same endpoints suffice: constructing $K$ from shared variables avoids the loss from independent product extrema. Fix the nonnegative diagonal $h_i$ and let $c=(a,d,h,u,w,z)$ range over the closed box $0\le\ell_i\le c_i\le u_i$. Fix one pair of real ratios throughout the box,

$$
\lambda\ge1,\qquad\mu\ge1,\qquad(\lambda-1)(\mu-1)\ge1,
$$

and take $\alpha(c)=\lambda Q_c(c),\beta(c)=\mu Q_c(c)$. These satisfy the allocation conditions pointwise, including $Q_c=0$. Each source variable occurs at most once in each weight, so every entry of $K(c)$ is affine in each $c_i$ separately; joint affinity in all six variables is not required.

For $\ell_i<u_i$ take $t_i=(c_i-\ell_i)/(u_i-\ell_i)$; for $\ell_i=u_i$ take $t_i=0$. Both cases give $0\le t_i\le1$ and $c_i=(1-t_i)\ell_i+t_i u_i$. For $\varepsilon\in\{0,1\}^6$, let $c_\varepsilon$ have coordinate $i$ at the lower endpoint when $\varepsilon_i=0$ and the upper endpoint otherwise. Successive affine interpolation gives

$$
\begin{aligned}
K(c)&=\sum_{\varepsilon\in\{0,1\}^6}\omega_\varepsilon K(c_\varepsilon),\\
\omega_\varepsilon&=\prod_{i=1}^6 t_i^{\varepsilon_i}(1-t_i)^{1-\varepsilon_i},
\qquad\omega_\varepsilon\ge0,\qquad\sum_\varepsilon\omega_\varepsilon=1.
\end{aligned}
$$

Zeroth powers in these weights equal $1$. Thus, for any fixed real $m$, $K(c)-mI\succeq0$ throughout the box if and only if all $64$ vertices satisfy it: necessity follows by inclusion of the vertices, and sufficiency by taking each vector's quadratic form in the convex combination. This includes collapsed intervals, zero endpoints and singular PSD matrices. Interpolate the matrix, not its nonlinear determinant or principal minors; arbitrarily changing allocation ratios between vertices also invalidates this identity.

For the same $C_0$, retain the exact diagonal $(92,5932,1910,2242)$. The six endpoints rejected by the independent product envelope are precisely

| Variable | Lower endpoint | Upper endpoint |
| --- | --- | --- |
| $a$ | $5537/50$ | $114$ |
| $d$ | $49/10$ | $6$ |
| $h$ | $7007/50$ | $144$ |
| $u$ | $18571/10$ | $1896$ |
| $w$ | $163611/50$ | $3340$ |
| $z$ | $15337/10$ | $1566$ |

Take $\lambda=\mu=2$ and $m=400000000$. At each vertex compute all seven products from the same source coordinates, then compute $K-mI$. Its three leading principal minors have the following exact minima over all vertices; bit strings follow $(a,d,h,u,w,z)$, with $0$ for a lower endpoint and $1$ for an upper endpoint.

| Principal indices | Minimum | A minimizing vertex |
| --- | --- | --- |
| $1$ | $951411023619871/1250$ | $111000$ |
| $12$ | $203979073058571016886052241681/39062500$ | $000101$ |
| $123$ | $404853072555959331846594362490903520216771/488281250000$ | $000101$ |

These finite rational calculations require only substitution of the listed $64$ endpoint choices and expansion of three determinants; $50^4(K-mI)$ is an integer matrix at every vertex. All three minima are strictly positive, so Sylvester's criterion makes $K-mI$ positive definite at every vertex. Matrix interpolation and the preceding phase-energy identity therefore prove, for every modulus choice in the box and every Hermitian phase assignment,

$$
\det|H|-\det H\ge400000000\bigl(|x-1|^2+|y-1|^2+|s-1|^2\bigr).
$$

This does not require $H\succeq0$ or assert an optimal uniform margin. All six lower endpoints are positive. Hence the determinants are equal exactly when $x=y=s=1$, equivalently when diagonal unitary conjugation takes $H$ to $|H|$: necessity follows from the strict reserve and sufficiency from determinant invariance. Scaling both diagonal and off-diagonal data by $\kappa\ge0$ scales all seven weights, $K$ and the determinant difference by $\kappa^4$, giving margin $400000000\kappa^4$; at $\kappa=0$ the margin is zero and phases are arbitrary.

A conditional Gram consequence follows: if $H\succeq0$ lies in this box, then $|H|\succeq0$. Its order-one principal minors are nonnegative and its order-two minors equal those of $H$. For order three, $\Re(H_{ij}H_{jk}H_{ki})\le|H_{ij}H_{jk}H_{ki}|$ makes each minor dominate its counterpart in $H$; the full determinant is nonnegative by the comparison just proved. Thus all principal minors of $|H|$ are nonnegative, and the preceding $\varepsilon I$ argument includes singular cases. This applies to actual moduli in this source box, does not transfer to arbitrary rounded majorants $U$, and does not assert that every Hermitian matrix in the box is itself PSD.

The identical endpoints therefore give two different outcomes: the independent product relaxation always has the preceding negative direction, whereas every correlated network matrix has the strict reserve above. The surrounding box does not additionally impose $C_0$'s two complete actions on every source; the original example alone retains those actions and $F=7828$. This is a complete manual argument with finite exact arithmetic support, without Lean verification.

**Phase reserves for native first squares.** The preceding rejecting example shows that correlations can be necessary; each source still needs checking. The [fixed-version source and exact certificate](https://github.com/the-omega-institute/trureturing-experiments/tree/055704a6daf5a078e281303fcc4a6f01a1e41718/experiments/cm-eleven-sector/p1217-1232/first-square-phases) retain complete eleven-sector first-square blocks at $p=1217,\ldots,1232$ and sites $0,511$. Choosing any four sectors gives $16\cdot2\binom{11}{4}=10560$ sources. Let $Q_{\rm int}$ be the original Hermitian integer matrix, $D_0=2^{20}$, $Z$ the selected principal block of $Q_{\rm int}^2$, and $H=2Z/D_0^2$. This is the first square.

Write $U_{ij}=\chi(\Re Z_{ij},\Im Z_{ij})$. Fix the diagonal and let the six moduli vary independently over

$$
h_i=2Z_{ii}/D_0^2,\qquad
\frac{49(U_{ij}-1)}{50D_0^2}\le c_{ij}\le\frac{U_{ij}}{D_0^2}.
$$

All lower endpoints are positive. Actual moduli satisfy this enclosure by the direct integer comparisons $49^2(U_{ij}-1)^2\le10000|Z_{ij}|^2\le2500U_{ij}^2$, without approximate radicals. One independent product envelope suffices per source here; correlated vertices need not be enumerated. With $\alpha=\beta=2Q_c$, the network quadratic form for $v=(X,Y,S)^T$ is

$$
\begin{aligned}
v^*Kv={}&A|X|^2+B|Y|^2+C_w|Y-S|^2+D|X-S|^2\\
&-P|S|^2-R_c|Y-X|^2-2Q_c(|Y|^2+|X-S|^2).
\end{aligned}
$$

Replace the four positive weights by lower products and the three negative weights by upper products to obtain $K_{\rm env}$. Every square is nonnegative, so $K(c)\succeq K_{\rm env}$ throughout the box, without assuming jointly attainable product extrema. Integer coordinates are $100Z_{ii},49(U_{ij}-1),50U_{ij}$. All weights have degree four, so $N=S_0K_{\rm env}$ is integral for $S_0=50^4D_0^8$. The certificate expands all seven principal minors of each of the $10560$ matrices $N-(S_0/512)I$: all $73920$ are strictly positive; separate elimination checks all $31680$ positive pivots. Three-variable completion of squares therefore gives $K_{\rm env}\succeq I/512$. The preceding phase identity now proves, for every modulus choice in the box and every Hermitian phase assignment,

$$
\det|H|-\det H\ge\frac{|x-1|^2+|y-1|^2+|s-1|^2}{512}.
$$

Equality holds precisely when $x=y=s=1$, equivalently when diagonal unitary conjugation takes $H$ to $|H|$; positive lower endpoints justify the gauge without division by zero. If additionally $H\succeq0$, the preceding comparison of principal minors at each order also gives $|H|\succeq0$, including singular cases.

The actual complex sources have a strict phase loss. These nonzero integer cycles have arguments $\theta,\phi,\phi-\psi$, respectively, unchanged by gauge and positive normalization:

$$
t_\theta=Z_{01}Z_{12}Z_{20},\quad
t_\phi=Z_{01}Z_{13}Z_{30},\quad
t_s=Z_{01}Z_{13}Z_{32}Z_{20}.
$$

For $t=r+ib\ne0$, put $q(t)=b^2/(r^2+b^2)$, except that negative real values use $q(t)=4$. The identity $2(1-\cos u)-\sin^2u=(1-\cos u)^2\ge0$ gives $|t/|t|-1|^2\ge q(t)$. The three cycles from the same source satisfy

$$
\rho=q(t_\theta)+q(t_\phi)+q(t_s)>1/5000,\qquad
\det|H|-\det H>1/2560000.
$$

The certificate retains the exact rational minimum at $p=1231$, site $0$, sectors $(2,8,9,10)$. All three terms must belong to the same complex matrix; a nonzero imaginary part on one edge is insufficient. This is a complete manual argument with finite exact arithmetic support, without Lean verification. It transfers no positivity to arbitrary rounded majorants, bounds no full native operator norm, and supplies no missing fourth-power entries from scalar samples. Native carrier bounds and the continuous $17/2$ target are unchanged.

The network test also rejects the four-row universal counterexample. The Gram matrix of rows $(1,0),(1,1),(0,1),(-1,1)$ has $\det H=0,\det|H|=-4$, but weights $(A,B,C_w,D,P,Q_c,R_c)=(0,0,0,0,0,1,0)$. Every admissible $\beta\ge1$ makes the middle diagonal entry of $K$ equal to $-\beta<0$. Hence this criterion asserts neither positivity preservation under entrywise modulus nor exact Gram structure for arbitrary rounded majorants. It and the [rounding corrections](appendix-b-cm-gram-consistency.md#sec-ou-appb-cm-four-coordinate-defects) test source phases and rounding losses separately, without changing any carrier bound or the continuous $17/2$ target.

## Weighted envelope reserves for all eleven sectors {#sec-ou-appb-cm-weighted-endpoint-envelopes}

After the four-coordinate phase tests, ask whether retaining all eleven sectors at an endpoint already gives a positive reserve independent of phase. The following complete manual derivation (`ARGUED`, without Lean verification) answers yes. It compares the entire magnitude envelope directly, without first deleting edges, choosing a safe support or paying two leakage loadings.

First give a certificate that can be checked directly. Let $H$ be a complex Hermitian matrix on a finite nonempty index set, with diagonal $h_i\ge0$. Let $U$ be a real symmetric nonnegative matrix with zero diagonal and $|H_{ij}|\le U_{ij}$ for $i\ne j$. If positive real weights $w_i$ satisfy

$$
r_i=\sum_jU_{ij}\frac{w_j}{w_i},\qquad
h_i-r_i>\gamma\quad\text{for every }i,
$$

then $H\succ\gamma I$ and $|H|\succ\gamma I$, where $|H|$ always denotes entrywise modulus. This holds for the fixed diagonal, every smaller magnitude and every Hermitian phase assignment, without assuming source positivity.

**Edge squares give the complete proof.** For any complex vector $x$, put $y_i=|x_i|$. Pair each off-diagonal term with its conjugate and bound its real part below by its negative magnitude:

$$
\begin{aligned}
x^*Hx&\ge\sum_i h_i y_i^2-2\sum_{i<j}U_{ij}y_iy_j\\
&=\sum_i(h_i-r_i)y_i^2
+\sum_{i<j}\frac{U_{ij}}{w_iw_j}(w_jy_i-w_iy_j)^2.
\end{aligned}
$$

For the second line, expand each edge square and collect the coefficients of $y_i^2$. The squares are nonnegative, and $x\ne0$ makes at least one $y_i>0$. The right side therefore strictly exceeds $\gamma\|x\|_2^2$. The matrix $|H|$ is also Hermitian and has the same diagonal and off-diagonal envelope, so the same argument applies.

**Apply this to the original FIRST-square endpoints.** Use the preceding section's [original square receipt](https://github.com/the-omega-institute/trureturing-experiments/blob/055704a6daf5a078e281303fcc4a6f01a1e41718/experiments/cm-eleven-sector/p1217-1232/r307-square-certificates.json). For each $p=1217,\ldots,1232$, take only sample $0$ at site $0$ and sample $4$ at site $511$. These give $32$ complete $11\times11$ Hermitian principal blocks $Z$, each retaining all $55$ off-diagonal pairs. Keep the physical normalization

$$
D_0=2^{20},\qquad H_0=\frac{2Z}{D_0^2},\qquad
h_i=\frac{2Z_{ii}}{D_0^2}.
$$

For $Z_{ij}=a+ib$ with $i\ne j$, put $q_{ij}=\lceil\sqrt{a^2+b^2}\rceil$. With $u=\max(|a|,|b|)$ and $v=\min(|a|,|b|)$, define the original chord upper bound by

$$
\chi(a,b)=\begin{cases}
2u+\lceil2v/5\rceil,&12v\le5u,\\
\lceil(7u+4v)/4\rceil,&12v>5u,\ 4v\le3u,\\
\lceil(53u+46v)/35\rceil,&\text{otherwise}.
\end{cases}
$$

Both envelopes have zero diagonal; off the diagonal, set $U^{\rm tight}_{ij}=2q_{ij}/D_0^2$ and $U^{\rm chord}_{ij}=\chi(a,b)/D_0^2$. Integer squares check $q_{ij}^2\ge a^2+b^2$ and $\chi(a,b)^2\ge4(a^2+b^2)$ on every edge, so both bound $|(H_0)_{ij}|$.

The [versioned positive integer weights and verifier](https://github.com/the-omega-institute/trureturing-experiments/tree/d5727fc542bf062dd4d199344c214364506c8e6d/experiments/cm-eleven-sector/p1217-1232/weighted-endpoint-envelopes) retain one eleven-entry vector $w$ for each endpoint block. No common vector across all blocks is claimed. The row acceptance conditions are exactly

$$
\begin{aligned}
50\left(2Z_{ii}w_i-\sum_{j\ne i}2q_{ij}w_j\right)&>683D_0^2w_i,\\
2\left(2Z_{ii}w_i-\sum_{j\ne i}\chi(\Re Z_{ij},\Im Z_{ij})w_j\right)&>27D_0^2w_i.
\end{aligned}
$$

All $32\cdot11\cdot2=704$ integer inequalities hold strictly. Thus, for each block's fixed original diagonal, every Hermitian matrix $H$ satisfying the respective envelope obeys

$$
\begin{aligned}
|H_{ij}|\le U^{\rm tight}_{ij}\ (i\ne j)&\ \Longrightarrow\ H,|H|\succ(683/50)I,\\
|H_{ij}|\le U^{\rm chord}_{ij}\ (i\ne j)&\ \Longrightarrow\ H,|H|\succ(27/2)I.
\end{aligned}
$$

The actual source $H_0$ and its entrywise modulus satisfy both bounds. The original positive chord-envelope matrix with that same diagonal satisfies the second bound. Verification reads only the existing receipt and saved weights and uses exact integer arithmetic; it requires neither another native matrix computation nor a numerical eigensolver.

This controls the complete eleven-sector FIRST-square principal blocks at these two sites, not other sites, cross-site blocks or the full $5632$-dimensional matrix. It gives no operator-norm upper bound, supplies no missing fourth-power receipt entries and changes neither the complete Gamma/tail budget nor the continuous $17/2$ target. This source-specific magnitude certificate answers a different question from the universal classification of all supported sources below.

## Which fourth-power block does one source's square block control? {#sec-ou-appb-cm-power-compression}

The FIRST-square endpoint reserve does transfer to the same source's exact fourth power, as a bound on its Hermitian Gram block. The following complete manual derivation (`ARGUED`, without Lean verification) also shows that even fixing the entire positive definite FIRST-square block leaves arbitrarily negative directions in the fourth-power entrywise modulus.

**Keep one source and its normalization.** For a finite complex Hermitian matrix $Q$, split the coordinates into the selected set $S$ and its complement:

$$
Q^2=\begin{pmatrix}B&X\\X^*&C\end{pmatrix},\qquad
K=(Q^4)_{SS}=B^2+XX^*\succeq B^2.
$$

Here $v^*Bv=\|Q(v,0)\|^2\ge0$. Block multiplication gives the identity without an inverse, including singular $B$ and an empty complement. For the original integer source retain

$$
\begin{aligned}
H_2&=2Q_{\rm int}^2/D_0^2,&H_4&=2Q_{\rm int}^4/D_0^4,\\
B_2&=(H_2)_{SS},&Y&=(H_2)_{S,S^c},&K_4&=(H_4)_{SS}.
\end{aligned}
$$

Since $H_2^2=2H_4$, we have $K_4=(B_2^2+YY^*)/2$. If $\gamma\ge0$ and $B_2\succeq\gamma I$, unitary diagonalization of $B_2$ and squaring each eigenvalue give $K_4\succeq\gamma^2I/2$; a strict premise gives a strict conclusion. This does not use monotonicity of squaring for arbitrary ordered matrices. Thus the preceding section's same $32$ eleven-coordinate endpoint blocks give

$$
\begin{aligned}
B_2\succ(27/2)I&\ \Longrightarrow\ K_4\succ(729/8)I,\\
B_2\succ(683/50)I&\ \Longrightarrow\ K_4\succ(466489/5000)I.
\end{aligned}
$$

This concerns exact powers of the same unrounded $Q_{\rm int}$. A supplier rounding between powers needs its own analysis; this identity does not fill its missing entries.

**Which fourth-power blocks can a fixed FIRST-square block realize?** Fix an $n\ge1$ dimensional $B\succeq0$ and a Hermitian matrix $K$. A Hermitian source $Q$ of order $2n$ with $(Q^2)_{SS}=B$ and $(Q^4)_{SS}=K$ exists if and only if

$$
E:=K-B^2\succeq0,\qquad \ker B\subseteq\ker E.
$$

For necessity, $E=XX^*\succeq0$. If $Bv=0$, the norm identity above forces $Q(v,0)=0$, hence $Q^2(v,0)=0$, so $X^*v=0$ and $Ev=0$. For sufficiency, take the positive semidefinite square root $R=B^{1/2}$. Let $R^\dagger$ invert $R$ on $(\ker B)^\perp$ and vanish on its kernel, and let $\Pi$ project onto that orthogonal complement. Finite-dimensional unitary diagonalization constructs these operators, with $RR^\dagger=R^\dagger R=\Pi$. Since $E$ is Hermitian and annihilates $\ker B$, its range lies in $(\ker B)^\perp$, giving $\Pi E\Pi=E$. Therefore

$$
T=(R^\dagger E R^\dagger)^{1/2},\qquad
Q=\begin{pmatrix}0&R\\R&T\end{pmatrix},\qquad
(Q^4)_{SS}=B^2+RT^2R=B^2+E.
$$

The inequality $R^\dagger E R^\dagger\succeq0$ ensures that the square root exists; the same block multiplication gives $(Q^2)_{SS}=R^2=B$. No commutation of $B,E$ is required. For $B\succ0$, the attainable set is exactly all $K\succeq B^2$; for $B=0$, only $K=0$ is possible. For example, $B=\operatorname{diag}(0,1)$ and $E=\operatorname{diag}(1,0)$ satisfy positivity but fail the kernel condition. In physical variables the equivalent conditions are $E_{\rm phys}:=K_4-B_2^2/2\succeq0$ and $\ker B_2\subseteq\ker E_{\rm phys}$: apply the result to $Q_{\rm int}/D_0$ with $B=B_2/2,K=K_4/2$. This is an existence result for arbitrary Hermitian completions, without an integer or native CM realization guarantee.

**Why does the entrywise modulus still have no lower bound?** Use a four-cycle with one negative edge:

$$
\begin{aligned}
A&=\begin{pmatrix}0&1&0&-1\\1&0&1&0\\0&1&0&1\\-1&0&1&0\end{pmatrix},&V&=I_4+A,\\
A^2&=2I_4,&V^2&=3I_4+2A\succ0.
\end{aligned}
$$

The last positivity follows from the eigenvalues $3\pm2\sqrt2>0$. Fix any $n\ge4$ dimensional $B\succ0$, let $J$ embed four coordinates, and set $K_t=B^2+t^2JV^2J^*$ for $t\ge0$. The characterization above realizes every $K_t$ by a Hermitian source whose FIRST-square block is exactly $B$. Extend $u=(1,-1,1,-1)^T$ by zero to all coordinates, and let $C_B$ be the sum of all $|(B^2)_{ij}|$ on these four embedded coordinates. Then

$$
u^*|K_t|u\le C_B-4t^2,\qquad
\frac{u^*|K_t|u}{\|u\|^2}\le C_B/4-t^2\longrightarrow-\infty.
$$

For the proof, compare edges directly. The four diagonal contributions are those of $B^2$ plus $12t^2$. Each of the four cycle edges contributes at most $-4t^2+2|(B^2)_{ij}|$, since $u_i u_j=-1$. Each of the two chords contributes at most twice its absolute entry. Summing gives the bound. This also applies to abstract completions of each fixed exact positive native endpoint block, without reproducing the remaining native source data.

A fully explicit common integer source is also available. Group coordinates as selected four, selected seven and unselected four, and for an integer $t\ge0$ take

$$
Q_{0,t}=\begin{pmatrix}0_4&0&I_4\\0&I_7&0\\I_4&0&tV\end{pmatrix},\qquad
Q_{{\rm int},t}=3D_0Q_{0,t}.
$$

This is a real symmetric integer matrix of order $15$. Its null-vector equations successively force the last four, middle seven and first four coordinates to vanish, so it is invertible. Direct multiplication gives $(Q_{0,t}^2)_{SS}=I_{11}$ and $(Q_{0,t}^4)_{SS}=(I_4+t^2V^2)\oplus I_7$, hence

$$
\begin{aligned}
B_2&=18I_{11},\\
K_4&=162\bigl(\bigl[(1+3t^2)I_4+2t^2A\bigr]\oplus I_7\bigr),\\
|K_4|(u,0)&=162(1-t^2)(u,0).
\end{aligned}
$$

The FIRST-square block is fixed and exceeds both native reserve thresholds. The exact fourth-power block remains positive definite, while its entrywise modulus is singular at $t=1$ and indefinite for every integer $t\ge2$, with an unbounded negative eigenvalue. After removing the factor $162$, the four-coordinate source and modulus determinants are $(1+6t^2+t^4)^2$ and $(1-t^2)(1+7t^2)(1+3t^2)^2$, respectively. Every proper principal block leaves paths after deleting vertices, so vertex signs remove its phases and its determinant still equals that of the positive definite source.

These synthetic sources do not satisfy native CM fixed-diagonal, complete-action or tail conditions. The conclusion distinguishes exact Gram lower bounds from modulus/chord-envelope certificates. It changes no missing fourth-power supplier entry, norm upper bound, cross-site or full $5632$ dimensional control, Gamma/tail budget or continuous $17/2$ target. The support classification below further identifies when the graph itself can prevent such modulus loss.

## What survives truncation between powers? {#sec-ou-appb-cm-rounded-power-reserve}

One rounding step separates exact powers from the actual supplier. The following complete manual derivation (`ARGUED`, without Lean verification) reuses the original magnitude envelope: truncation toward zero only shrinks off-diagonal moduli, so the weighted lower bound pays one diagonal rounding unit, rather than a full-matrix error norm.

**Keep the supplier's operation order.** Let $A=Q_{\rm int}$ be a finite Gaussian-integer Hermitian matrix, $Q=A/D_0$, $Z=A^2$, and define

$$
\begin{aligned}
D_0&=2^{20},&E&=4096,&P&=D_0^2/E=2^{28},\\
R_{ij}&=\operatorname{trunc}(\Re Z_{ij}/P)
+i\operatorname{trunc}(\Im Z_{ij}/P),\\
\widehat B_2&=2R_{SS}/E,&
\widehat K_4&=2(R^2)_{SS}/E^2.
\end{aligned}
$$

Here $\operatorname{trunc}$ truncates real numbers toward zero; floor is incorrect for negative inputs. Its oddness makes $R$ Hermitian, without requiring $R\succeq0$. Since $Z_{ii}$ is the sum of squared moduli of row $i$ of $A$, the FIRST-square block $H=2Z_{SS}/D_0^2$ satisfies

$$
0\le H_{ii}-(\widehat B_2)_{ii}<2/E,\qquad
|(\widehat B_2)_{ij}|\le|H_{ij}|.
$$

For the second inequality, each component's absolute value shrinks; square and add. This does not assert $\widehat B_2\preceq H$.

**Complete transfer proof with one diagonal unit.** Suppose a symmetric nonnegative envelope $a_{ij}\ge|H_{ij}|$ ($i\ne j$), positive weights $w_i$ and $\gamma\ge0$ satisfy

$$
\rho_i=H_{ii}-\sum_{j\ne i}a_{ij}w_j/w_i>\gamma+2/E.
$$

Then $d_i=(\widehat B_2)_{ii}-\sum_{j\ne i}a_{ij}w_j/w_i>\gamma$. For any complex vector $v$, put $u_i=|v_i|$. The preceding edge-square argument gives directly

$$
v^*\widehat B_2v\ge\sum_i d_i u_i^2
+\sum_{i<j}\frac{a_{ij}}{w_iw_j}(w_ju_i-w_iu_j)^2.
$$

For $v\ne0$, at least one $u_i>0$, proving $\widehat B_2\succ\gamma I$. Cauchy--Schwarz then gives

$$
\gamma\|v\|^2<v^*\widehat B_2v
\le\|v\|\,\|\widehat B_2v\|.
$$

Divide by the positive $\|v\|$ and square. Since $\gamma\ge0$, this yields $\|\widehat B_2v\|^2>\gamma^2\|v\|^2$, including $\gamma=0$. Split $R$ by $S,S^c$ and put $Y_E=2R_{S,S^c}/E$. Then

$$
\widehat K_4=\frac{\widehat B_2^2+Y_EY_E^*}{2}
\succ\frac{\gamma^2}{2}I.
$$

This follows from block multiplication and nonnegative squared norms. It needs no positivity of the full source, spectral decomposition, global rounding norm or upper bound for $\|Q\|$, and includes an empty complement.

**Strict integer acceptance on the same endpoints.** Use the original square receipt and versioned positive weights linked above, with $a_{ij}=2q_{ij}/D_0^2$ and $\gamma=683/50$. The new conditions are exactly

$$
50E\left(2Z_{ii}w_i-2\sum_{j\ne i}q_{ij}w_j\right)
>(683E+100)D_0^2w_i.
$$

All $32\cdot11=352$ hold strictly. The minimum original $\rho_i$ occurs at carrier $1218$, site $511$, row $0$. Its exact excess over the required threshold is

$$
\frac{18934128340056542669063}{1385946645475576774656}
-\frac{683}{50}-\frac{2}{4096}
=\frac{35510777491945144751}{34648666136889419366400}>0.
$$

Thus the same $32$ endpoints satisfy $\widehat B_2\succ(683/50)I$ and $\widehat K_4\succ(466489/5000)I$. These are lower bounds for the deterministic supplier derived from saved inputs, without claiming that the full $R$, $R^2$ or missing fourth-power receipts have been generated. All original $704$ FIRST-square inequalities remain. Since $P$ is integral, the diagonal debit can be sharpened to $2(P-1)/D_0^2$; the larger $2/E$ already leaves strict reserve here, without a claim of optimal native error.

**Zero local rounding error still cannot bound fourth-power entry error.** Take twelve coordinates with $S=\{0,\ldots,10\}$. For any integer $t\ge0$, let the real symmetric integer matrix $A_t$ have only these nonzero entries:

$$
(A_t)_{0,11}=(A_t)_{11,0}=3D_0,\qquad
(A_t)_{jj}=3D_0\ (1\le j\le10),\qquad
(A_t)_{11,11}=D_0t+1.
$$

Set $Q_t=A_t/D_0$ and construct $R_t$ by the same rule. Direct multiplication, followed by $3E/D_0=3/256<1$, gives

$$
\begin{aligned}
(Q_t^2)_{SS}&=(R_t/E)_{SS}=9I_{11},\\
(Q_t^2)_{0,11}&=3t+3/D_0,&(R_t/E)_{0,11}&=3t,\\
(2Q_t^4)_{SS}&=\operatorname{diag}(162+18(t+1/D_0)^2,162,\ldots,162),\\
2(R_t^2)_{SS}/E^2&=\operatorname{diag}(162+18t^2,162,\ldots,162).
\end{aligned}
$$

The physical FIRST-square block stays $18I_{11}$ and its local rounding error stays zero, but the first-entry difference between the two fourth powers is $36t/D_0+18/D_0^2$, unbounded with $t$. Even the full $F_t=Q_t^2-R_t/E$ is uniformly bounded: only entries $0,11$ and $11,0$ have error $3/D_0$, and entry $11,11$ has error in $[0,1/E)$. Absolute row sums give $\|F_t\|<259/D_0$. The power being approximated grows, rather than the rounding unit.

This integer family is not claimed to pass native fixed-width range checks for arbitrarily large $t$ or reproduce CM coefficients, diagonals, actions or tails. In the preceding order-fifteen modulus counterexample, $EQ_t^2$ is integral for every integer $t$, so $R_t/E=Q_t^2$ with no rounding error anywhere; its fourth-power modulus still has eigenvalue $162(1-t^2)$. The result here preserves a rounded Gram lower bound at the specified endpoints. It supplies no modulus/chord positivity, missing supplier entries, norm upper bound, cross-site or full $5632$-dimensional certificate, and changes no Gamma/tail budget or continuous $17/2$ target. The support classification next asks a different question: when can the graph alone preserve modulus positivity?

## The exact parity boundary of the support graph {#sec-ou-appb-cm-support-parity}

The network test uses particular magnitudes. What universal guarantee can the support graph alone provide? Odd and even cycles enter the determinant with opposite signs, so unbalanced cycles need not all cause the same obstruction. The following complete manual derivation (`ARGUED`, without Lean verification) makes no priority claim.

Fix a finite simple graph $G$. A Hermitian matrix $H$ is supported by it when all off-diagonal entries on nonedges vanish; allowed edges may also vanish. Put $M_{ij}=|H_{ij}|$, including the diagonal. The following are equivalent:

1. Every $H\succeq0$ supported by $G$ has $M\succeq0$.
2. $G$ has no simple even cycle of length at least four.
3. Each edge belongs to at most one simple cycle, and every simple cycle is odd.

For every supported $H\succeq0$ under these graph conditions, every vertex subset $S$ and every real $\delta\ge0$, respectively,

$$
\det M_S\ge\det H_S\ge0,\qquad
H\succeq\delta I\ \Longrightarrow\ M\succeq\delta I.
$$

Thus the least eigenvalue does not decrease; this is not the matrix order comparison $M\succeq H$. An even cycle permits a failing source, without making every particular source fail.

**Graph structure and phase choice.** Three internally disjoint paths between two distinct endpoints form a theta graph. Two of their lengths have the same parity, so their union is a simple even cycle. If two distinct simple cycles share at least two vertices, take a segment of the second with interior outside the first and join it to the two arcs between its endpoints in the first. This gives a theta graph; if every vertex lies on the first cycle, an edge belonging only to the second supplies the segment. Consequently, without even cycles, distinct cycles meet in at most one vertex and are odd, proving the second condition implies the third. The converse is immediate. Isolated vertices, bridges and multiple components are allowed.

In the actual nonzero support of $H$, delete one edge from each cycle to obtain a spanning forest: each cycle is broken, while the alternative path around a deleted edge loses no other edge, so connectivity is unchanged. Choose a root in each component and set $d_{\rm root}=1$; along an oriented tree edge $ij$, propagate

$$
d_j=d_i\frac{\overline{H_{ij}}}{|H_{ij}|}.
$$

Then the diagonal unitary matrix $D=\operatorname{diag}(d_i)$ makes every tree edge of $D^*HD$ positive real, preserving positivity and all principal determinants. Each remaining chord belongs only to its own cycle, whose other edges are already positive real. Zero edges never enter a division.

**Remove one odd-cycle phase, including singular cases.** Suppose a nonzero edge $e$ of a PSD Hermitian matrix $A$ belongs to exactly one simple cycle $C=(v_0,\ldots,v_{m-1},v_0)$, whose other edges are positive real. Replace $e$ and its conjugate entry by their positive moduli, giving $A'$. Put

$$
p_C=A_{v_0v_1}A_{v_1v_2}\cdots A_{v_{m-1}v_0}.
$$

For any vertex subset $S$, permutation expansion gives

$$
\det A'_S-\det A_S=
\begin{cases}
0,&C\not\subseteq S,\\
2(-1)^{m-1}(|p_C|-\Re p_C)\det A_{S\setminus C},&C\subseteq S.
\end{cases}
$$

Here $C$ in set operations denotes its vertex set, and the empty determinant is $1$. A permutation term using both directions of $e$ contains a transposition, with unchanged factor $|A_e|^2$. Otherwise the permutation cycle using $e$ has length at least three and must be exactly $C$ by uniqueness. Its two orientations both have sign $(-1)^{m-1}$ and sum to $2\Re p_C$; the remaining vertices contribute the complementary determinant. Removing the phase changes only $\Re p_C$ to $|p_C|$, proving the identity.

For odd $m$, the right side is nonnegative: every complementary principal determinant of $A\succeq0$ is nonnegative, and $\Re p_C\le|p_C|$. Hence all principal minors of $A'$ are nonnegative and $A'\succeq0$. The criterion used here includes singular matrices. If all principal minors of a Hermitian matrix $T$ are nonnegative, then for $\varepsilon>0$ and every nonempty $S$,

$$
\det(T_S+\varepsilon I)
=\sum_{U\subseteq S}\varepsilon^{|S|-|U|}\det T_U>0.
$$

The empty-set term is $\varepsilon^{|S|}$, so every leading principal minor of $T+\varepsilon I$ is strictly positive. The strict Sylvester criterion follows by completing the square in the first coordinate and inducting on the Schur complement. Thus $T+\varepsilon I\succ0$; taking $\varepsilon\to0$ in each quadratic form gives $T\succeq0$. Necessity follows by restricting a PSD quadratic form and multiplying its nonnegative eigenvalues. No possibly zero principal determinant is divided out.

After the forest gauge, apply the odd-cycle identity to each remaining chord in turn. Cycle edges are disjoint, so a step leaves another cycle's positive real edges unchanged. Each step preserves PSD and increases every principal determinant, ending exactly at $M$. This proves the third condition implies the first, and the determinant comparison. Apply the same result to $H-\delta I$, whose modulus is $M-\delta I$, to obtain the spectral reserve. If $H\succ0$, complementary determinants stay strictly positive at every step, so $\det M=\det H$ holds exactly when every nonzero cycle product is positive real. This equality characterization is not asserted for singular sources, where complementary determinants can vanish.

**An integer Gram counterexample on every even cycle.** Fix even $n\ge4$, with indices modulo $n$. Set $s_i=1$ for $i<n-1$, set $s_{n-1}=-1$, and let $T_{i,i+1}=s_i$, with all other entries zero. Put

$$
A=T+T^T,\qquad B=I+T,\qquad
R=\sum_{k=0}^{n-1}(-T)^k.
$$

Then $T^n=-I$, and the geometric sum gives $RB=2I$. In any fixed row, the nonzero coordinate of $T^k$ visits every position once, so all entries of $R$ are $\pm1$. Expanding squares row by row gives the exact identity

$$
n^2\|y\|^2-\|Ry\|^2
=\sum_i\sum_{j<k}|R_{ij}y_j-R_{ik}y_k|^2\ge0.
$$

Substitute $y=Bx$ and use $RBx=2x$ to obtain $\|Bx\|^2\ge4\|x\|^2/n^2$. Also $B^TB=2I+A$, so the symmetric integer matrix

$$
K_n=4n^2I+2(n^2+1)A=2(n^2+1)B^TB-4I
$$

has the following integer Gram factorization. Write $B_j$ for row $j$ of $B$. Form a rectangular integer matrix $C_n$ from every row $R_{ij}B_j-R_{ik}B_k$ for each $i$ and $j<k$, followed by $n^2+2$ copies of each row $B_j$. The square identity above gives

$$
\begin{aligned}
K_n&=C_n^TC_n,\\
x^*K_nx
&=\sum_i\sum_{j<k}|(R_{ij}B_j-R_{ik}B_k)x|^2
+(n^2+2)\|Bx\|^2\\
&\ge(4+8/n^2)\|x\|^2.
\end{aligned}
$$

The last line also follows directly from $2(n^2+1)\|Bx\|^2-4\|x\|^2$ and the lower bound for $\|Bx\|$. There are no hidden irrational square roots, and the source is positive definite. Yet the alternating vector $v_i=(-1)^i$ satisfies

$$
|A|v=-2v,\qquad |K_n|v=-4v,\qquad v^T|K_n|v=-4n<0.
$$

Every nonempty proper induced support is a union of paths. Propagating signs along them gives $D_S$ with

$$
D_S(K_n)_SD_S=|K_n|_S\succeq(4+8/n^2)I,\qquad
\det|K_n|_S=\det(K_n)_S>0.
$$

Thus, for any finite test order $k$, an even $n>k$ escapes every such smaller principal-block test. For an actual symmetric integer square, take

$$
Q_n=\begin{pmatrix}0&C_n^T\\C_n&0\end{pmatrix},\qquad
(Q_n^2)_{\{0,\ldots,n-1\}}=K_n.
$$

The proper-block conclusion concerns this specified order-$n$ block, not the whole larger $Q_n^2$. The four-cycle also has a shorter square source: $A_4^2=2I$, so $(I+A_4)^2=3I+2A_4$ has determinant $1$, while its modulus has determinant $-63$. All its proper principal determinants equal their positive same-source values.

If $G$ contains a simple even cycle, place $K_n$ on its vertices and $4I$ on the remaining vertices, setting all other entries to zero. This positive definite integer Gram source is supported by $G$, even if the cycle has chords in $G$, and the alternating vector still gives a negative modulus quadratic form. This proves the first condition implies the second and completes the equivalence.

Unbalanced odd cycles can therefore be safe, while arbitrarily long even cycles can hide a global obstruction. This criterion quantifies over all sources supported by the specified graph. These synthetic witnesses are not identified with native CM matrices and add no native operator-norm or fourth-power supplier conclusion. The six-dimensional square source and its dense variant below make this failure concrete.

## Sharp leakage reserves near a safe support {#sec-ou-appb-cm-support-leakage}

Nonedge entries that vanish in an ideal support may only have a small bound in an actual source. The following complete manual derivation (`ARGUED`, without Lean verification) quantifies that departure. It uses the preceding no-even-cycle support criterion, without requiring balanced source phases.

Let $G$ be a finite simple graph with no simple even cycle, and let $A$ be a complex Hermitian matrix on its vertices with $A\succeq\mu I$, $\mu\ge0$. Write $M(A)_{ij}=|A_{ij}|$. Let $E$ retain only the off-diagonal entries of $A$ on nonedges of $G$, with zero diagonal, and put $B=A-E$. All norms in this section are Euclidean operator norms, and matrix inequalities use Loewner order. For real $s\ge\|E\|$, $t\ge\|M(E)\|$,

$$
\begin{aligned}
M(A)&\succeq(\mu-s-t)I,\\
\|E\|\le\|M(E)\|&\ \Longrightarrow\ M(A)\succeq(\mu-2t)I.
\end{aligned}
$$

Thus $\mu=2t$ already guarantees PSD; strict inequality gives a positive spectral reserve. Setting $E=0$ recovers reserve preservation on an exact support. This does not assert $M(A)\succeq A$.

**Load the sparse matrix diagonally.** Since

$$
X=B+(s-\mu)I=(A-\mu I)+(sI-E)\succeq0,
$$

the preceding support criterion gives $M(X)\succeq0$. Both $A$ and $X$ have nonnegative diagonal, so $M(X)=M(B)+(s-\mu)I$. The off-diagonal supports of $B,E$ are disjoint and $E$ has zero diagonal; hence $M(A)=M(B)+M(E)$. Adding $M(E)\succeq-tI$ proves the first bound. For every vector $x$, coordinatewise $|Ex|\le M(E)|x|$ gives

$$
\|Ex\|_2\le\|M(E)|x|\|_2\le\|M(E)\|\|x\|_2.
$$

Taking the supremum over unit vectors proves the second bound. This uses neither a Frobenius norm in place of the operator norm nor a simultaneous removal of all nonzero phases.

**A weighted certificate without eigenvalue computation.** Choose any positive real weights $w_i$ and put

$$
r_i=\sum_j|E_{ij}|\frac{w_j}{w_i},\qquad R=\operatorname{diag}(r_i).
$$

The finer diagonal certificate is

$$
M(A)+2R-\mu I\succeq0.
$$

To prove it, write $E_{ij}=a e^{i\phi}$, $a>0$, for each unordered nonzero tail edge $ij$. Its contribution to $x^*(R-E)x$ is exactly

$$
a\left|\sqrt{\frac{w_j}{w_i}}x_i-e^{i\phi}\sqrt{\frac{w_i}{w_j}}x_j\right|^2.
$$

Its contribution to $x^*(R+M(E))x$ is the same square with the phase removed and the minus sign replaced by a plus sign. Summing over edges proves $R-E\succeq0$ and $R+M(E)\succeq0$. Thus

$$
Y=B+R-\mu I=(A-\mu I)+(R-E)\succeq0.
$$

This $Y$ is supported by $G$ and has nonnegative diagonal, so $M(Y)=M(B)+R-\mu I\succeq0$. Finally,

$$
M(A)+2R-\mu I=M(Y)+(R+M(E))\succeq0.
$$

In particular, $2\max_i r_i\le\mu$ guarantees PSD; strict inequality gives a positive reserve of at least $\mu-2\max_i r_i$. The weights need not come from an irreducible matrix or a positive Perron eigenvector. More generally, real diagonal loadings $S,T$ satisfying $S-E\succeq0$ and $T+M(E)\succeq0$ give $M(A)+S+T-\mu I\succeq0$ by the same argument.

**The factor two is sharp for arbitrary Gram diagonals.** Even one omitted edge prevents a uniform improvement. For integers $m\ge1$, set

$$
\begin{aligned}
H_m&=\begin{pmatrix}1&m&0&-1/4\\m&2m^2&m^2&0\\0&m^2&2m^2&m\\-1/4&0&m&1\end{pmatrix},\\
\mu_m&=\frac{m^2}{4m^2+5},\qquad
\nu_m=\frac{m^2}{4m^2+4},\qquad K_m=24H_m.
\end{aligned}
$$

Take the safe support to be the path $0\!-\!1\!-\!2\!-\!3$, with omitted edge $03$. The signed and magnitude tail norms of $H_m$ both equal $1/4$; those of $K_m$ both equal $6$. This $K_m$ is the integer Gram matrix $C_m^TC_m$, where the nine rows of $C_m$ are

$$
\begin{gathered}
(2,6m,6m,2),\quad(1,0,0,1),\quad(2,0,0,2),\\
\text{three copies of }(2,2m,-2m,-2),\qquad
\text{three copies of }(1,0,0,-1).
\end{gathered}
$$

To verify the factorization directly, put $s_x=x_0+x_3$, $t_x=x_1+x_2$, $u_x=x_0-x_3$, $v_x=x_1-x_2$. Expansion gives

$$
24x^*H_mx=4|s_x+3mt_x|^2+5|s_x|^2+12|u_x+mv_x|^2+3|u_x|^2,
$$

exactly the squared rows above. Orthogonal decomposition into the symmetric and antisymmetric subspaces of coordinate reversal splits $H_m$ into

$$
P_m=\begin{pmatrix}3/4&m\\m&3m^2\end{pmatrix},\qquad
N_m=\begin{pmatrix}5/4&m\\m&m^2\end{pmatrix}.
$$

The diagonal of $P_m-I/4$ is positive and its determinant is $m^2/2-1/8>0$. Also $\mu_m<1/4$ and

$$
\det N_m=\frac{m^2}{4}=(\operatorname{tr}N_m)\mu_m,
\qquad\det(N_m-\mu_m I)=\mu_m^2>0.
$$

The first diagonal of $N_m-\mu_m I$ is positive too. Completing two-variable squares gives $H_m\succ\mu_m I$, hence $K_m\succ24\mu_m I$. Yet the explicit vector $z_m=(1,-1/m,1/m,-1)^T$ satisfies

$$
\frac{z_m^*M(H_m)z_m}{\|z_m\|^2}=-\nu_m.
$$

Expand directly, or note that deleting edge $03$ gives a path matrix annihilating $z_m$: making that edge positive instead gives quadratic form $-1/2$, while $\|z_m\|^2=2+2/m^2$. The loss from the guaranteed source reserve to this negative modulus direction, divided by the omitted-edge norm, is therefore at least

$$
4(\mu_m+\nu_m)
=\frac{4m^2}{4m^2+5}+\frac{m^2}{m^2+1}
>2-\frac{9}{4m^2}\longrightarrow2.
$$

For any proposed universal constant $c<2$, choose an integer $m$ with $m^2>9/[4(2-c)]$. Then

$$
z_m^*\bigl[M(K_m)-(24\mu_m-6c)I\bigr]z_m<0.
$$

This refutes the reserve with $c$ in place of $2$; no finite $m$ is claimed to attain the limiting equality. Every proper induced support is a forest, so its phases switch away and every proper principal modulus block retains its source's positive determinant. Dividing $K_m$ by $m^2$ also sends the tail norm to zero while its modulus remains indefinite: small absolute leakage must be compared with the source gap. Unequal diagonals are allowed here. Normalizing to unit diagonal is a diagonal congruence that changes both spectral reserve and tail operator norm, so this proof does not determine the optimal constant for correlation matrices. These integer Gram sources are not claimed to have native CM actions or tails.

**No uniform signed-tail replacement constant.** Signed cancellation cannot by itself reduce the magnitude envelope. For an integer $r\ge1$, put $c=2^r$, $n=c^2$, and define the Walsh matrix on binary indices $i,j\in\{0,1\}^{2r}$ by

$$
W_{ij}=(-1)^{i\cdot j},\qquad
E=\begin{pmatrix}0&W\\W^T&0\end{pmatrix},\qquad
A=(c+1)I+E.
$$

The exponent uses the dot product modulo two. Equal rows have inner product $n$. For distinct rows, choose a bit where their binary indices differ and pair summands by flipping that bit: opposite signs cancel. Thus $WW^T=nI$, $E^2=c^2I$, and

$$
cI+E=\frac{(cI+E)^2}{2c}\succeq0,\qquad A\succeq I.
$$

Since $E$ has zero diagonal and trace, both eigenvalues $c,-c$ occur, and the minimum eigenvalue of $A$ is exactly $1$. Choose the empty graph as safe support; $E$ is precisely the full off-diagonal tail. Both nonzero blocks of $M(E)$ have every entry equal to $1$: its eigenvalues on the two constant-side vectors' span are $n,-n$, and it vanishes on vectors whose sum on each side is zero. Hence

$$
\begin{aligned}
\|E\|&=c,&\|M(E)\|&=n,\\
\lambda_{\min}M(A)&=c+1-n,&
\frac{\lambda_{\min}A-\lambda_{\min}M(A)}{\|E\|}&=c-1\longrightarrow\infty.
\end{aligned}
$$

All source entries are integers. Already $c\ge4$ refutes the incorrect $M(A)\succeq(1-2\|E\|)I$; the unbounded ratio rules out every dimension-independent signed-norm replacement constant. It violates neither the magnitude bounds nor the weighted certificate above. Exact sparsity, magnitude leakage and signed cancellation therefore have different guarantees. The six-cycle below makes the global omission concrete.

## Sharp phase reserves in every dimension {#sec-ou-appb-cm-normalized-cycle-loss}

The factor two for unequal diagonals need not remain optimal after normalization. This complete manual derivation (`ARGUED`, without Lean verification) uses equal magnitudes to cancel a diagonal entry in the squared Gram difference. It gives a half-chord bound in every dimension and, with one residual phase in a fixed gauge, a squared-sine modulus bound. The sharp minimum-edge bound for four-cycles follows.

Let $A=\begin{pmatrix}I_h&B\\B^*&I_k\end{pmatrix}$, $B\in\mathbb C^{h\times k}$, $h,k\ge1$, and $M(A)_{ij}=|A_{ij}|$. All norms remain Euclidean operator norms. Singular value decomposition gives eigenvalues $1\pm\sigma_j(B)$, with extra eigenvalues $1$ when the dimensions differ, so

$$
\begin{aligned}
\lambda_{\min}A&=1-\|B\|,&\lambda_{\min}M(A)&=1-\|\,|B|\,\|,\\
\delta:=\lambda_{\min}A-\lambda_{\min}M(A)&=\|\,|B|\,\|-\|B\|\ge0.
\end{aligned}
$$

The last inequality follows from coordinatewise $|Bx|\le|B||x|$ and requires no $A\succeq0$.

**The squared Gram difference acts on two orthogonal directions.** Let $X,Y\in\mathbb C^{h\times k}$ differ only at $(i,j)$, with $|X_{ij}|=|Y_{ij}|=t$. Put $d=X_{ij}-Y_{ij}$, $q=\|X\|$, $p=\|Y\|$, and define $r,c\ge0$ by $r^2=\sum_{\ell\ne j}|X_{i\ell}|^2,\quad c^2=\sum_{a\ne i}|X_{aj}|^2,\quad \alpha=\min(r,c),\quad\beta=\max(r,c)$.

Take the coordinate unit vector $e=e_j$ and set $w_j=0$, $w_\ell=\overline{X_{i\ell}}$ for $\ell\ne j$. Then $w\perp e$ and $\|w\|=r$. Entrywise expansion gives $H:=X^*X-Y^*Y=dwe^*+\bar d ew^*,\qquad \|H\|=|d|r$.

The $(j,j)$ entry cancels because the magnitudes agree. For every vector $v$, orthogonality gives $\|Hv\|^2=|d|^2(r^2|v_j|^2+|w^*v|^2)\le|d|^2r^2\|v\|^2$, using Cauchy–Schwarz only on the off-$j$ coordinates of $v$. Equality holds at $v=e$, including when $r=0$. From $\|X^*X\|=q^2$ and the reverse triangle inequality, $|q^2-p^2|\le|d|r$. Repeating on the adjoints gives the bound $|d|c$. Both norms dominate the Euclidean lengths of their selected row and column, so $q,p\ge\sqrt{t^2+\beta^2}$. If $d\ne0$, then $t>0$, hence

$$
|q-p|\le\frac{|d|\alpha}{q+p}\le\frac{|d|\alpha}{2\sqrt{t^2+\beta^2}}<\frac{|d|}{2}=t\sin(\vartheta/2),\qquad0<\vartheta\le\pi,
$$

where $\vartheta$ is the principal phase separation. If $d=0$, the norms agree. If $r=0$ or $c=0$, the squared Gram calculation also gives $q=p$, including every one-dimensional side. No nonnegativity of the other entries, positive source or simple top singular value is needed.

**One residual phase saves another sine factor for modulus.** First fix row and column unit phases making $B$ nonnegative real outside $(i,j)$, and write $B_{ij}=te^{i\theta}$, $P=|B|$. Define $r,c,\alpha,\beta$ using the row and column of $B$, and put $q=\|P\|$, $p=\|B\|$. There is a real nonnegative unit vector $v$ with $\|Pv\|=q$: finite-dimensional compactness gives a maximizing vector, and taking coordinatewise absolute values cannot decrease its image norm. Thus

$$
q^2-p^2\le\|Pv\|^2-\|Bv\|^2=2t(1-\cos\theta)v_j\sum_{\ell\ne j}P_{i\ell}v_\ell\le t(1-\cos\theta)r.
$$

The last step uses Cauchy–Schwarz and $2v_j\|v_{\ne j}\|\le1$; the imaginary part cancels because $v$ is real. Repeating on the adjoints gives $c$, and division by the same positive denominator yields

$$
0\le\delta\le\frac{t(1-\cos\theta)\alpha}{q+p}<E:=t\sin^2(\theta/2)=\frac{|B_{ij}-t|^2}{4t}\qquad(E>0).
$$

Define $E=0$ when $t=0$. If $E=0$, then $B=P$ and $\delta=0$. Consequently $A\succeq\mu I$ implies $M(A)\succ(\mu-E)I$ for $E>0$; already $\mu\ge E>0$ guarantees positive definiteness, including threshold equality. A zero budget preserves the reserve. The angle and magnitude belong to this same gauge. When all four cycle edges are nonzero, choose any edge and gauge along the other three edges to obtain $\delta<t$. If an edge is missing, the support is a forest and all phases switch away, giving $\delta=0$. The loss is therefore at most the smallest of the four edge magnitudes, including singular sources.

**Repair several phases in succession.** Fix row and column phases making all entries outside a finite set $F$ nonnegative. Replace entries in $F$ by their magnitudes one at a time, with principal phase separations $\vartheta_{ij}$, assigning angle zero to zero entries. Apply only the generic half-chord bound at each step and sum:

$$
T=\sum_{(i,j)\in F}|B_{ij}|\sin(\vartheta_{ij}/2),\qquad0\le\delta<T,\qquad M(A)\succ(\mu-T)I\quad(A\succeq\mu I,\ T>0).
$$

When $T=0$ the loss is zero. Thus $\mu\ge T>0$ guarantees positive definiteness, whereas $\mu=T=0$ guarantees only PSD. Since $T\le T_0:=\sum_F|B_{ij}|$, the earlier magnitude budget also survives: $\delta<T_0$ when $T_0>0$. If deleting one edge leaves balanced cycle phases, use the single-phase squared-sine bound; every chordless even cycle qualifies because deletion leaves a path. Intermediate targets generally retain other phases, so the squared-sine terms cannot simply replace the terms of $T$. Both budgets are weighted magnitude sums, not tail operator norms. On general masks a magnitude sum can exceed twice the tail norm and does not replace the factor two for arbitrary tails.

**One rational family gives sharpness at two scales.** For integers $m\ge2$, put $d=m^2+1$, $u=(m^2-1)/d$, $v=2m/d$, so $u^2+v^2=1$. Let $B_r=r\begin{pmatrix}u&-v\\v&u\end{pmatrix}$, $0<r<1$, and form $A_r$ from it. Since $B_r^TB_r=r^2I_2$, the source minimum eigenvalue is exactly $\mu_r=1-r$. The modulus minimum is $1-r(u+v)$, attained on $(1,1,-1,-1)$. Delete edge $03$, with $t_r=rv$. Then

$$
\frac{\mu_r-\lambda_{\min}M(A_r)}{t_r}
=\frac{u+v-1}{v}=1-\frac1m.
$$

For any $c<1$, choose an integer $m>1/(1-c)$. This vector makes the quadratic form of $M(A_r)-(\mu_r-ct_r)I$ negative. Thus the factor one is the supremum, with no equality when all four edges are positive. Two radial scales distinguish different phenomena.

Take $r=u$. Then $\mu_r=2/d$, and

$$
\lambda_{\min}M(A_u)=-\frac{2m(m^2-2m-1)}{d^2}<0\qquad(m\ge3).
$$

Every proper induced support is a forest, so it switches to its own modulus and all proper principal modulus blocks remain positive definite. An integer Gram certificate is explicit: set $D=d^2$ and take

$$
C_m=\begin{pmatrix}
D&0&(m^2-1)^2&-2m(m^2-1)\\
0&D&2m(m^2-1)&(m^2-1)^2\\
0&0&2md&0\\0&0&0&2md
\end{pmatrix},\qquad C_m^TC_m=D^2A_u.
$$

Indeed, $C_m/D=\begin{pmatrix}I_2&B_u\\0&vI_2\end{pmatrix}$, which gives the identity by multiplication. The first indefinite modulus in this family, $m=3$, has source gap $1/5$ and modulus gap $-3/25$. Its source is the column Gram matrix of the matrix with integer rows $(25,0,16,-12)$, $(0,25,12,16)$, $(0,0,15,0)$, $(0,0,0,15)$, divided by $625$.

Instead take $r=3/5$. The source gap remains $2/5$, its maximum eigenvalue remains $8/5$, and its condition number remains $4$, while the loss ratio is still $1-1/m$. The modulus stays positive definite because $u+v\le\sqrt2<5/3$. An integer Gram factor has rows $(5d,0,3(m^2-1),-6m)$, $(0,5d,6m,3(m^2-1))$, $(0,0,4d,0)$, $(0,0,0,4d)$. Its Gram matrix is $(5d)^2A_{3/5}$: the corresponding rational factor has lower-right block $(4/5)I_2$. Sharpness therefore does not depend on approaching a singular source. The first scale exhibits indefinite moduli; the second gives optimal loss at a fixed positive source gap. Embedding $B_r$ by zeros in any rectangle with $h,k\ge2$ preserves both norms and the changed-entry magnitude, while adding only unit eigenvalues to the Gram source. Thus the factor one is optimal in every fixed rectangular dimension; this asserts no optimal constant for each individual longer chordless cycle.

**Half-chord sharpness at every fixed nonzero angle.** In the family above with $r=3/5$, replace the negative entry $-rv$ by $-rve^{i\vartheta}$ to obtain $Y$, and write $X=B_r$. Set $s=\sin(\vartheta/2)>0$. Multiplication gives $\|X\|=r$, $\|Y\|=r\sqrt{1+2uvs}$, hence $\frac{\|Y\|-\|X\|}{rv s}=\frac{2u}{\sqrt{1+2uvs}+1}\longrightarrow1\qquad(m\longrightarrow\infty)$.

The source gap is still exactly $2/5$ with condition number $4$. The target is positive definite too, since $\|Y\|\le r\sqrt2<1$. Zero embeddings give sharpness in every fixed rectangle with $h,k\ge2$. Except at $\vartheta=\pi$, however, $Y$ is not $|X|$; this family does not establish angle-wise modulus sharpness.

**Modulus sharpness at every fixed nonzero angle.** For integers $m\ge2$, set $R=m^3$, $X_\theta=\begin{pmatrix}R&e^{i\theta}\\m&R\end{pmatrix}$, $P=|X_\theta|$. Put $s^2=\sin^2(\theta/2)>0$ and $D_\theta=4R^2(m^2+1+2m\cos\theta)+(m^2-1)^2,\qquad q_\theta=\sqrt{\frac{2R^2+m^2+1+\sqrt{D_\theta}}2}$.

The characteristic equation gives $\|X_\theta\|=q_\theta$, $\|P\|=q_0$. Since $D_0-D_\theta=16R^2ms^2$, rationalizing twice gives

$$
\frac{q_0-q_\theta}{s^2}=\frac{8R^2m}{(\sqrt{D_0}+\sqrt{D_\theta})(q_0+q_\theta)}\ge\frac{2R^2m}{(2R(m+1)+m^2-1)(R+m)}\longrightarrow1.
$$

Here $D_\theta\le D_0$, $\sqrt{D_0}\le2R(m+1)+m^2-1$, and $q_\theta\le q_0\le R+m$; the last bound follows by splitting off $RI$ and bounding the off-diagonal matrix by its norm $m$. The strict upper bound is already one, proving the squared-sine coefficient optimal at every nonzero phase. Scaling both matrices by $(3/5)/(R+m)$ gives bipartite Gram matrices with gap at least $2/5$ and condition number at most $4$. Zero embeddings give every fixed $h,k\ge2$. This asserts neither an exact gap $2/5$ nor an explicit integer Gram factor for this second family.

**Which metric does diagonal normalization preserve?** For a bipartite source $H$ with diagonal $d_i>0$, put $D_0=\operatorname{diag}(d_i)$ and $A=D_0^{-1/2}HD_0^{-1/2}$; within each part all off-diagonal entries vanish. Positive diagonal congruence commutes with entrywise modulus. If deleting edge $ij$ leaves balanced cycle phases, first fix a gauge making the remaining entries nonnegative. Set $t=|H_{ij}|/\sqrt{d_id_j}$ and let $\theta$ be that normalized edge's residual phase. Then $H\succeq\mu D_0$ implies

$$
M(H)\succ(\mu-t\sin^2(\theta/2))D_0\qquad(t\sin^2(\theta/2)>0).
$$

A zero budget preserves the reserve. The weaker $M(H)\succeq(\mu-t)D_0$ and the four-cycle minimum-normalized-edge bound also survive. This is a relative bound in the $D_0$ metric. It does not preserve the numerical unnormalized Euclidean gap or tail norm, and is consistent with factor-two sharpness above. The block singular-value argument does not apply to general nonbipartite unit-diagonal sources. These rational families assert no native CM realization, fixed-width range acceptance for arbitrary parameters, eleven-sector result or fourth-power improvement. We now return to global support: even a normalized four-cycle can have positive proper modulus blocks but an indefinite full modulus, while longer cycles can evade larger local tests.

## Every proper principal block can still miss a cycle {#sec-ou-appb-cm-global-cycle-obstruction}

Four-coordinate tests already detect the four-row counterexample. In higher dimension, even positivity of every proper principal modulus block, together with determinant domination over the same source, need not imply global positivity. The following complete manual construction (`ARGUED`) puts the missing information on one six-cycle.

Use indices $0,\ldots,5$. Let real symmetric $A$ equal $1$ on edges $01,12,23,34,45$, equal $-1$ on $50$, and vanish elsewhere. Counting length-three paths gives $A^3=3A$: the three backtracking paths to an adjacent vertex have the same sign, while the two paths to the opposite vertex cancel. Set

$$
\begin{aligned}
P&=39I+12A-2A^2,\\
Z=P^2&=1521I+792A,\\
P(219I-156A+70A^2)&=8541I.
\end{aligned}
$$

The last two identities follow by expansion using $A^3=3A$. Since $P$ is symmetric and invertible, $Z$ is a positive definite integer Gram matrix. The same identity gives a strict reserve:

$$
Z-117I=\frac37\left(33(4A+7I)^2+176(A^2-3I)^2+75I\right)\succ0.
$$

Each squared matrix on the right contributes a squared Euclidean norm to the quadratic form, and the final term is strictly positive. Separating real and imaginary parts covers complex vectors.

Deleting any vertex breaks the unique six-cycle; every proper induced support is a union of paths and isolated vertices. Starting at one root per component, propagate vertex signs along the edge signs. The resulting diagonal sign matrix $D_S$ satisfies

$$
D_SZ_SD_S=|Z|_S\succ117I\qquad(\varnothing\ne S\subsetneq\{0,\ldots,5\}).
$$

Thus all $62$ nonempty proper principal blocks of the source and its modulus have equal positive determinants. No global sign assignment exists, since the product of the six edge signs is $-1$. For $v=(1,-1,1,-1,1,-1)^T$, the ordinary unsigned six-cycle has eigenvalue $-2$, so

$$
|Z|v=-63v,\qquad v^T|Z|v=-378<0.
$$

The determinants expose the missing cycle directly. For $t=88/169$, we have $Z/1521=I+tA$. All edge signs switch away in proper principal minors on this support; only the two oriented six-cycle terms change sign in the full determinant. Hence

$$
\begin{aligned}
\det(I+tA)&=(1-3t^2)^2>0,\\
\det(I+t|A|)&=(1-4t^2)(1-t^2)^2<0,\\
\det(I+t|A|)-\det(I+tA)&=-4t^6.
\end{aligned}
$$

Permutation expansion also verifies these identities; $1/2<t<1/\sqrt3$ gives the stated signs. The local tests miss a cycle phase, with no mixing of unrelated sources.

## The obstruction persists without zero entries

Zero edges are inessential. Put $J=\mathbf1\mathbf1^T$, $W=Z+J$ and $V=|W|$. Then $W\succ117I$; its diagonal is $1522$, its five positive cycle edges are $793$, edge $05$ is $-791$, and every remaining off-diagonal entry is $1$. Thus every entry of $V$ is positive. Let $E$ equal $1$ only at $05,50$. Then

$$
V=|Z|+J-2E.
$$

On a proper subset the sign gauge above gives $|Z|_S\succ117I$, while $J_S\succeq0$ and $|x^TE_Sx|=|2x_0x_5|\le\|x\|^2$, interpreting absent coordinates as zero. Thus every $V_S\succ115I$. But $\mathbf1^Tv=0$ and $v_0v_5=-1$ give

$$
v^TVv=-378+4=-374<0.
$$

Every same-source determinant comparison survives too. If $S$ omits $0$ or $5$, then $W_S=V_S$. Otherwise put $T=S\setminus\{0,5\}$, $C=W_T$, and let $a,b$ be the positive edge columns from $0,5$ to $T$. For nonempty $T$, $C\succ0$. In the Schur expansion the only sign-sensitive term in edge $y=W_{05}$ is $2y\,a^TC^{-1}b\det C$. Changing $y=-791$ to $791$ gives

$$
\det V_S-\det W_S=4\cdot791\,a^T\operatorname{adj}(C)b.
$$

For empty $T$ the difference is zero. Substituting the specified integer entries gives every nonzero proper difference below; all unlisted differences vanish, and concatenated indices denote subsets.

| Subsets $S$ | $\det V_S-\det W_S$ |
| --- | ---: |
| $015,045$ | $2509052$ |
| $025,035$ | $3164$ |
| $0125,0345$ | $1831405464$ |
| $0135,0245$ | $3821080536$ |
| $0145$ | $5647872888$ |
| $0235$ | $4613112$ |
| $01235,02345$ | $2785264526772$ |
| $01245,01345$ | $5569453942164$ |

This exhausts proper subsets containing $05$: empty $T$ gives zero, and the four singletons, six pairs and four triples in $T\subset\{1,2,3,4\}$ are exactly the listed cases. The adjugate identity or permutation expansion of matrices of order at most five gives these integers. Thus every proper subset has $\det V_S\ge\det W_S>0$. The two full expansions instead give

$$
\det W=433004748003765639,\qquad
\det V=-551584267682981769.
$$

This dense source is also a principal block of an actual integer square. Stack a row of ones below $P$ to form the integer $7\times6$ matrix $B$. Then

$$
B^TB=W,\qquad
Q=\begin{pmatrix}0_{6\times6}&B^T\\B&0_{7\times7}\end{pmatrix},\qquad
(Q^2)_{\{0,\ldots,5\}}=W.
$$

Here $Q$ is a symmetric integer matrix of order thirteen. Multiplying by $2/D_0^2$, $D_0=2^{20}$, preserves every sign, and multiplies each order-$k$ determinant comparison by $(2/D_0^2)^k$. This is a synthetic finite source, without any claim to be a native CM supplier or to have its complete actions or tails. In particular it does not refute the stronger universal network reserve above: on block $0123$ of $V$, the displayed order and $\alpha=\beta=2Q_c$ make the middle diagonal entry of $K$ equal to $-994941415<0$, already failing that sufficient condition. Other allocations and global consequences of all the stronger conditions are outside this counterexample's scope.

## A sufficient global repair: one common phase gauge

For a positive semidefinite Hermitian source $H$, the diagonal is nonnegative. On its nonzero off-diagonal support, regard $H_{ij}/|H_{ij}|$ as an oriented edge phase. Choose a spanning forest, fix one root phase per component, and propagate unit vertex phases along its edges so that every transformed tree edge is positive real. A chord becomes positive real exactly when the oriented phase product on its fundamental cycle is $1$. If every chord passes, one common diagonal unitary matrix $D$ satisfies

$$
D^*HD=|H|\succeq0.
$$

Isolated vertices and zero edges require no division; forest propagation uses only nonzero edges. For $m$ support edges, $n$ vertices and $c$ components, there are $m-n+c$ chords, hence that many fundamental cycles to check. This is sufficient, not necessary: a positive modulus need not have balanced phases. The signed six-cycle above lacks exactly one global condition. Actual proper-block determinant comparisons and one common global gauge therefore provide different evidence; neither replaces a complete native operator-norm certificate.

