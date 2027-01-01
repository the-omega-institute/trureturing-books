# Sharp stability near the parallel Hopf normal

Near the parallel Hopf normal, identical ordered pair laws leave a sharp three-projector ambiguity of order $\min(A,\delta)$: both the departure $A$ from the parallel plane and the angular slack $\delta$ constrain the signal. The linear estimate comes from a quadratic error after cancellation of orbit coordinates; a further pair correction makes the estimate linear in the slack. At the exact parallel endpoint, the [odd-order recovery theorem](appendix-g-native-hopf-trace-parity.md#ou-native-hopf-odd-recovery-theorem) explains the resulting rigidity.

## Model and sharp ambiguity {#ou-native-hopf-parallel-stability-theorem}

Fix the signed native right-factor class of $\sigma=(1,1,1)$, put $s=\sigma/\sqrt3$, and let $P=n^\perp$ for a real unit normal $n$. Set $b=|n\cdot\sigma|$, $A=3-b^2$, and

$$
\nu_*(b)=\frac{(b-1)^2}{4(2-b)},\qquad
\alpha_*(b)=\arccos(-\nu_*(b)).
$$

Normalized quaternion states retain their actual signs. An adjacent step applies the identity or $x\mapsto\ell x\bar r_\tau$, where $\ell=(1+\alpha)/2$, $\alpha\in\{-1,1\}^3$, and $r_\tau=(1+\tau)/2$, $\tau=\pm\sigma$. Positive row scaling cancels on normalization. For a unit clock $u$ write $p(x)=xu\bar x$ and

$$
\mathcal P(v)=\frac{I+v\cdot\boldsymbol{\sigma}}2,\qquad
\mathcal T_u(x,y,z)=\operatorname{tr}\bigl(\mathcal P(p(x))\mathcal P(p(y))\mathcal P(p(z))\bigr),\qquad
I(x,y,z)=\frac{\det[p(x),p(y),p(z)]}{4}.
$$

Here $\boldsymbol{\sigma}$ denotes the Pauli matrices, and $I(x,y,z)$ is the imaginary part of the ordered trace. Its real part is one quarter of one plus the three pairwise Bloch dot products. The frozen 23-lag targets used for the lower bound retain the hypotheses of the pinned spectral input; the matching construction is conditional on those inputs. [Native model and matching identities](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md) · [Ordered trace identity](https://github.com/the-omega-institute/trureturing/blob/6aafbed3737daaa48341091a91220d7eb1333394/D5/S3/Quantum/Information/GroupInvariantPsi/C129QubitBargmann.lean#L52)

For a stationary law, the signed and directional Hopf deficits are

$$
c_k=\langle x_t,x_{t+k}\rangle,\qquad
d_k=\mathbb E(1-c_k),\qquad
d_k^u=\mathbb E\bigl(1-\langle x_tu\bar x_t,x_{t+k}u\bar x_{t+k}\rangle\bigr).
$$

::: {.theorem #thm-ou-native-hopf-parallel-stability title="Sharp near-parallel ambiguity and quantitative bounds" status="written-proof" proof="pf-ou-native-hopf-parallel-stability" repository="https://github.com/the-omega-institute/trureturing-books" source="The near-parallel stability theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4666"}
Suppose two stationary laws have the same positive signed deficit $d_1>0$ and satisfy $d_1^u=d_1$ for every unit $u\in P$, and their ordered normalized-state pair distributions agree at lags one and two. The modulus $\mathcal G$ of the difference of their expected complex three-projector traces at times $0,1,2$ satisfies, uniformly for every unit clock $u$,

$$
\mathcal G\le\frac{128d_1A}{2-b},\qquad
\mathcal G\le\frac{2d_1A}{3(2-b)}\quad(u=\pm s).
$$

If each adjacent signed angle is at most $\alpha_*(b)+\delta$ with $\delta\ge0$ and $0\le A\le(2-\sqrt3)/16$, the additional bound is

$$
\mathcal G\le d_1\min\left\{\frac{128A}{2-b},\,28736\delta\right\}.
$$

Conversely, for $0<A\le1/2$ and $0<\delta\le1$, a positive constant $C_{\mathrm{gap}}$, independent of $A,\delta$, azimuth, prescribed unit clock and frozen span $T$, gives two finite stationary laws on the same original 735-row table with

$$
\mathcal G\ge C_{\mathrm{gap}}\min(A,\delta).
$$

The laws exactly match all 23 frozen signed and whole-plane Hopf targets, have equal ordered normalized-state pair laws at every lag, and have maximum sampled signed angle strictly below $\alpha_*(b)+\delta$. They may depend on the prescribed clock. Thus the supremum ambiguity has sharp order $\Theta(\min(A,\delta))$ for $0<A\le(2-\sqrt3)/16$, $0<\delta\le1$, uniformly in the frozen span at its positive deficit $d_1(T)$. Equality at zero slack, whenever an exact match at the infimum exists, gives zero ambiguity in this range.
:::

::: {.proof #pf-ou-native-hopf-parallel-stability}

### Mean-square distance to the parallel orbit

Let $r=(1+\sigma)/2$, $C=\{1,r^2,r^{-2}\}$, and $\Delta(x,y)=\min_{g\in C}\|y-xg\|$. For a relative quaternion $q=\bar x y=c+w$, choose the orientation of $w$ to obtain $\sigma\cdot w=c-1$. Reversing the orientation swaps the two nonidentity elements of $C$. The identity step has $\Delta=0$. The native sign equality gives $c\ge-1/2$, and the squared distances to the identity and the appropriate nonidentity group element are $2(1-c)$ and $2(c+1/2)$. Since the two nonnegative factors sum to $3/2$, it follows that $\Delta^2\le(8/3)(1-c)(c+1/2)$. Under the loss-weighted adjacent law $\beta$ with density $(1-c)/d_1$, the sharp-angle moment inequality gives $\nu=-\mathbb E_\beta c\ge(b-1)^2/[4(2-b)]$. Thus

$$
\mathbb E\Delta^2\le \frac83 d_1(1/2-\nu)
\le \frac{2d_1A}{3(2-b)}.
$$

At the axial clocks $u=\pm s$ the sign equality also gives $\|p(x)-p(y)\|^2=16(1-c)(c+1/2)/3$. Centering the determinant at $p(y)$ bounds its absolute value by $\|p(x)-p(y)\|\|p(z)-p(y)\|$. Taking expectations, using Cauchy–Schwarz and stationarity, and adding the bounds for the two laws gives the claimed axial estimate. The real part is fixed by the pair distributions.

### A quadratic error in the orbital displacement

Call a step close if $\Delta<1/4$. For a close nonidentity step with $y=\ell x r^j$, $j\in\{-1,1\}$, choose the nearest $q_0\in C$ to $q$. Since $\bar x\ell x=qr^{-j}$, it is within $\Delta$ of $q_0r^{-j}\in\{r,r^{-1},-1\}$. The real part of $\ell$ is $1/2$, so the last case is excluded. It follows that for one of the eight unit axes $h=\alpha/\sqrt3$,

$$
\theta=\|xs\bar x-h\|\le 2\Delta/\sqrt3,\qquad
\ell\in\{r_h,r_h^{-1}\},\qquad r_h=(1+\sqrt3 h)/2 .
$$

The open radius-$1/2$ caps around the eight axes are disjoint, since the minimum distance between the axes is $2/\sqrt3$. On the set of states satisfying $\|xs\bar x-h\|<1/2$, the maps $x\mapsto r_h x r$ and $x\mapsto r_h x r^{-1}$ commute and preserve this distance. Their cubes are the identity, since $r_h^3=r^3=-1$. Choose the lexicographically least state $x_0$ of each finite orbit as its reference. In each orbit write the states as

$$
x_{a,j}=r_h^{a+j}x_0 r^{a-j},\qquad (a,j)\in(\mathbb Z/3)^2 .
$$

For $\theta>0$ these nine labels are distinct. A stabilizing transformation would require $r_h^{a+j}=x_0 r^{-(a-j)}\bar x_0$. The axes on the two sides are neither equal nor opposite, so both powers must be real. It follows that $a+j=a-j=0\bmod 3$, and then $a=j=0\bmod 3$. When $\theta=0$ the states depend only on $a$. A nonidentity close step changes one coordinate by $\pm1$, because its left and right powers are independently $\pm1$. An identity step leaves both coordinates unchanged. Two successive close steps containing a nonidentity step stay in the same orbit. The baseline case in which both steps are identities always has determinant zero.

On an orbit put $m=(u\cdot s)(h\cdot x_0 s\bar x_0)$, $k=a-j\bmod3$, and $h\cdot p(x_{a,j})=m+z_k$. These three heights $z_k$ sum to zero, since averaging the three rotations of $u$ about $s$ gives $(u\cdot s)s$. Each satisfies $|z_k|\le\theta$, because the projection of $\bar x_0 h x_0$ perpendicular to $s$ has norm at most $\theta$. Define $\chi(0)=0,\ \chi(1)=1,\ \chi(-1)=-1$ and

$$
\gamma=\sin(4\pi/3)\bigl(1-(u\cdot s)^2\bigr),\qquad
K(x,y)=\det[h,p(x),p(y)] .
$$

Rotate $x_0s\bar x_0$ to $h$ by a shortest left rotor and apply it to $x_0$, obtaining $x'_0$ with $\|x'_0-x_0\|\le\theta$. The corresponding $x'_{a,j}$ lie on the aligned orbit and equal $x'_0 r^{2a}$. Their Bloch vectors make the angle $4\pi/3$ per increment of $a$ around $h$. The orbit maps are quaternion isometries, so each original state is within $\theta$ of its aligned counterpart. The Bloch map is $2$-Lipschitz, by inserting the mixed product into a difference of sandwiches. It follows that $|K(x_i,x_{i+1})-\gamma\chi(a_{i+1}-a_i)|\le4\theta$, and the same holds for any ordered pair in the orbit.

For a triple $(X_0,X_1,X_2)$ of original states in one orbit, expand the determinant in its normal components along $h$. Since three vectors tangent to $h^\perp$ have determinant zero, this gives the exact cyclic sum $\sum_i(m+z_{k_i})K(X_{i+1},X_{i+2})$, with indices modulo three. Define

$$
J=\gamma\sum_{i=0}^2 z_{k_i}\chi(a_{i+2}-a_{i+1}).
$$

The difference between the determinant and the sum of $mK$ over the three cyclic edges plus $J$ has absolute value at most $12\theta^2$.

The quantity $J$ splits into functions of the two adjacent pairs and the long pair. Put $L(x,y)=0$ on holds and on steps changing $a$. For a step changing $j$ by $\beta=\pm1$ from index $k$, put $L(x,y)=\gamma\beta z_{k+\beta}$. Then $J-L(x,y)-L(y,z)$ depends only on the first and last states of a two-step path. To check this, a return has zero $J$ and the two $L$'s cancel. A displacement in $a$ alone has zero $J$ on a path with a hold or on a path visiting all three distinct $a$'s, since in the latter case the three $z_k$'s sum to zero. A displacement in $j$ alone also has zero $J$, and the $L$'s give the same sum along any two-step path since their sum around a full $j$-cycle is zero. For a mixed displacement $(\alpha,\beta)$ with $\alpha,\beta=\pm1$, write $g_\beta(k)=z_{k-\beta}-z_k$. For the two paths $a$ then $j$, and $j$ then $a$, the difference of their values of $J$ is

$$
\gamma\chi(\alpha)\bigl(g_\beta(k+\alpha)+g_\beta(k)\bigr).
$$

The difference of their $L$-sums has that same value. In fact the zero sum of the $z$'s gives $L_j(k,\beta)=\gamma[g_\beta(k+2)-g_\beta(k+1)]/3$. Its increment for $k\mapsto k+1$ is $-\gamma g_\beta(k+2)=\gamma(g_\beta(k+1)+g_\beta(k))$; reversing the increment gives the formula for $\alpha=-1$. This exhausts the possible displacements. If $\theta=0$, all $z$'s are zero, so the same splitting holds on the three-state orbit.

Write $N(x,z)$ for the residual determined by the endpoints. For a pair in one orbit choose any permitted two-step path to define $N$; every displacement in the two coordinates admits such a path. Extend $mK,L,N$ by zero on pairs outside these orbits, and extend $L$ by zero on pairs which are not a one-step move within an orbit. These are functions of the normalized state pair alone. The lexicographic reference, a minimum over finitely many maps, makes the choice measurable. For $N$ and $L$ the aligned case uses zero. The predictor of the determinant is the three cyclic $mK$-terms plus $L(x,y)+L(y,z)+N(x,z)$, so its expectation depends on just the lag-one and lag-two ordered pair laws.

For a triple of close steps the error is bounded by $16(\Delta(x,y)^2+\Delta(y,z)^2)$, using the tilt estimate for any nonidentity step and the zero-error case of two identities. For other triples the error is at most $11$, since the determinant is bounded by one, each $mK$ and $L$ by one, and $N$ by five. Their probability is at most $16\mathbb E[\Delta(x,y)^2+\Delta(y,z)^2]$. Hence for one law the expected determinant error is at most $384\mathbb E\Delta^2$. Divide by four for the imaginary trace and add the bounds for two laws. With the mean-square estimate this gives $128 d_1 A/(2-b)$.

### Quantitative separation on the original table

Take $0<A\le1/2$, orient $n$ so $n\cdot\sigma=b$, and put $g=(\sqrt3 n-bs)/\sqrt A$, $e=(\sqrt A\,s-bg)/\sqrt3$. In the oblique height proof let $d_0=1/2-\nu$ be the starting compression and $F$ be the unit axis perpendicular to $s,g$. The proof of the rational rounding bound supplies a fixed pool whose convex hull of rescaled moments contains the ball of Frobenius radius $\rho/(60000\sqrt5)$ around the rescaled starting moment, where $\rho=\min(1,\delta/A)$. Indeed before rounding the inradius is $\rho/(30000\sqrt5)$, and the surrogate vertices move by at most $3\rho/10^6$, less than half the inradius. The scaling $S$ fixes $s$ and multiplies $s^\perp$ by $A^{-1/2}$. All pool launches obey the strict angular budget and $c<0$. [Rounded moment pool](https://github.com/the-omega-institute/trureturing-books/blob/6ac77fb590b97da6086f0a8bfb30237157358d2f/books/omega-unification/en/appendix-g-native-hopf-oblique-height.md#an-oblique-upper-bound-with-exact-rational-moments)

Use the affine family $M(d)$ from the ordered-pair theorem, with trace $1-\nu$, $M_{ss}=(1+\nu)/3$, compression $dI_P$ and no off-diagonal entry in the $F$ direction. Its rescaled moment is $SM(d)S/(1+\nu)$. In the $(s,F,g)$ frame the derivative of $M(d)$ has $ss$ entry zero, $FF$ entry $1$, $gg$ entry $-1$, and $sg$ entry $-(3+b^2)/(2b\sqrt A)$. The latter follows by differentiating $e^{\mathsf T}M(d)e=d$. Since $b^2\ge5/2$, after rescaling and dividing by $1+\nu\ge1$ the Frobenius norm of the derivative is at most $4/A$. Therefore $|d-d_0|\le A\rho/(240000\sqrt5)$ keeps the moment in the same rational hull. Every Hopf-to-signed ratio in $[1-\omega,1+\omega]$ is realized on this pool, where

$$
\omega=\frac{\min(A,\delta)}{120000\sqrt5},\qquad R(d)=2(1-\nu-d).
$$

Let $D$ be the frozen mismatch matrix, $\mu(T)=D^{-1}d(T)$, $\mu_*=\inf_T\min_j\mu_j(T)>0$, and $a=D^{-1}h_0$ for the lag vector $(h_0)_j=1_{3\nmid j}$, $1\le j\le23$. The [uniform mask margin argument](appendix-g-native-hopf-trace-parity.md#ou-native-hopf-uniform-mask-margin) proves continuity and positivity on the closed frozen span interval, including its endpoints, so this infimum is a positive minimum. The same continuity and positivity give uniform positive lower and finite upper bounds for the frozen $d_1(T)$. Set

$$
\kappa=\min\left\{\frac{\mu_*}{2(1+\|a\|_\infty)},\frac{1}{20(1+\|a\|_1)}\right\},
\qquad \epsilon=\kappa\omega .
$$

The face mass $\epsilon$ gives $m_j=\mu_j-\epsilon a_j\ge\mu_j/2>0$ and $R_j=(\mu_j-\frac43\epsilon a_j)/m_j$ with $|R_j-1|\le\omega/3$. Also $\epsilon+\sum_jm_j<9/10+1/20$. Thus each required $R_j$ uses the fixed rational pool, and positive hold mass remains. The same binary and hold contributions go into both laws. The tetrahedral face family and its reversed family have identical ordered pair distributions at every lag. The compensation identities

$$
D m+\epsilon h_0=d(T),\qquad
D(m_j R_j)_j+\tfrac43\epsilon h_0=d(T)
$$

give the signed and all-in-plane Hopf matches. The finite table and its guards are those of the ordered-pair theorem. Its faces have angle $\pi/2<\alpha_*(b)+\delta$. [Tetrahedral ordered-pair theorem and compensation](https://github.com/the-omega-institute/trureturing-books/blob/dfc41a6235b77e90e02ebfd34723c5485c00dda3/books/omega-unification/en/appendix-g-native-hopf-ordered-pair-laws.md)

For a given clock choose a twist with rotated coordinates $(\xi,\eta,\zeta)$, so the two imaginary means differ by $2\epsilon|\xi\eta\zeta|$. The maximum of $|\xi\eta\zeta|$ over the seven fixed twists is continuous on the unit sphere and everywhere positive by the twist argument. Its minimum is therefore positive. This proves a uniform $C_{\mathrm{gap}}\min(A,\delta)$ gap. For $\delta\ge c A$ with fixed $c>0$ the lower order agrees with the upper order in $A$.


### The small-slack estimate

Let $c_*=-\nu_*(b)$ be the signed contact scalar; it is distinct from the positive lower gap constant $C_{\mathrm{gap}}$. Keep the same lag-one exact matches and ordered pair-law equality at lags one and two. The adjacent angle bound implies $c\ge c_*-\delta$ by the Lipschitz bound for cosine, even when the upper angle exceeds $\pi$. Under the loss weights $\beta=(1-c)/d_1$, the moment inequality gives $\mathbb E_\beta(c-c_*)\le0$. Therefore

$$
\mathbb E\!\left[(1-c)(c-c_*)_+\right]
\le d_1\mathbb E_\beta(c_*-c)_+\le d_1\delta .
$$

Take $0\le A\le(2-\sqrt3)/16$, so $c_*+1/2=A/[4(2-b)]\le 1/64$. Use the same close-step cutoff $\Delta<1/4$ and orbital predictor for the determinant. If a step is not close, its distances to the identity and the appropriate nonidentity group element are both at least $1/4$. The two squared-distance formulas then give $1-c\ge1/32$ and $c+1/2\ge1/32$, whence $c-c_*\ge1/64$. At each lag-one occurrence the probability of such a step is at most $2048d_1\delta$.

For the close nonidentity steps, use coordinates $(a,j)$ on the nine-state orbit as before. The $j$-step is the case in which the close relative group element is the identity. Indeed, in the orbit proof the nearest relative element is $q_0=r^{i+t}$ when the left and right exponents are $i,t\in\{-1,1\}$: the axis and sign are fixed by comparing $q_0r^{-t}$ to the left half-unit. The $j$-step has $i=-t$; the $a$-step has $i=t$. On a close $j$-step, $1-c=\Delta^2/2$, $c>31/32$ and $c-c_*>1$. The squared tilt $\theta^2$ of its orbit satisfies $\theta^2\le(8/3)(1-c)$. Thus the expected squared tilt on the event of a close $j$-step is at most $8d_1\delta/3$. On an exactly aligned orbit the $j$-move is the identity, and the tilt is zero.

For a fixed $j$ and an orbit of positive tilt let $R_j$ be the determinant of $p(x_{0,j}),p(x_{1,j}),p(x_{2,j})$ minus the sum of the three cyclic $mK$ terms of that triple. On this triple $J=0$ by the zero sum of the heights, so $|R_j|\le12\theta^2$. Define a pair correction, on a common orbit at the same $j$, by

$$
B(x_{a,j},x_{a',j})=\frac{R_j}{3}\chi(a'-a).
$$

Set it to zero on pairs outside that case and on exactly aligned orbits. This is measurable by the same finite orbit labeling. It is bounded by $4\theta^2\le1$ on the caps. Add the three cyclic $B$ terms to the preceding predictor. On any triple using only $a$-moves and holds, within a cap orbit the residual $J$ and both adjacent $L$'s vanish. The old long-pair correction $N$ also vanishes because a path with fixed $j$ realizes each of those endpoint displacements. If a vertex is repeated, both the determinant and the cyclic sum of each antisymmetric pair term vanish. For three distinct vertices at fixed $j$, the cyclic sum of $B$ equals $R_j$ or $-R_j$ according to the cyclic orientation. Thus the modified predictor is exact in either case. An aligned orbit was already exact. Two identity steps outside a cap also give zero determinant and zero predictor.

For a triple of close steps with at least one $j$-step, the modified predictor has determinant error at most $24\theta^2$ by the original quadratic bound and the three $B$ terms. At stationarity the contribution of these triples to the mean error is at most $24(16/3)d_1\delta=128d_1\delta$, by charging the common squared tilt to either occurrence of a $j$-step. For other triples the error is at most $14$, and the probability of at least one step that is not close is at most $4096d_1\delta$. The mean determinant error for one law is at most $57472d_1\delta$. The expectation of the modified predictor uses only the common ordered pair laws at lags one and two. After dividing by four and comparing the two laws, the difference of their imaginary means is at most $28736d_1\delta$. The real means coincide. Combining with the $128d_1 A/(2-b)$ bound and the frozen lower construction gives the order $\Theta(\min(A,\delta))$ for $0<A\le(2-\sqrt3)/16$ and $0<\delta\le1$, at the fixed positive frozen $d_1(T)$. The two constants may differ. The zero-slack conclusion applies whenever an exact match at the infimum exists.
:::
