# CM Phase Networks and Global Cycle Obstructions {#sec-ou-appb-cm-phase-cycles}

The [common-completion and Gram-consistency topic](appendix-b-cm-gram-consistency.md) first separates complete actions, exact moduli and native chord rounding. This page retains phases from one source: four-coordinate signed networks, correlated boxes and first-square certificates lead to a longer cycle missed by every proper principal block, followed by a sufficient repair using one common phase gauge. All added arguments are complete manual derivations (`ARGUED`), without Lean verification.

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

