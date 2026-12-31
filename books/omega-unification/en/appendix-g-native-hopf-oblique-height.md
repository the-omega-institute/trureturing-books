# Height bounds and the maximal-angle boundary of exact Hopf matching

Fix one native antipodal right-factor class, represented by $\sigma\in\{-1,1\}^3$. For $P=n^\perp$ with $\|n\|=1$, orient $n$ so $b=n\cdot\sigma\ge0$ and set $A=3-b^2$. Work in the signed model of the sharp-angle theorem, with its positive lag-one target, 23 frozen masks and lags, period cap 41, real stationary probabilities, original first-passing rows and full integer-state height. Its angle infimum is $\alpha_*=\arccos c_*$, where $c_*=-\nu_*$ and $\nu_*=(b-1)^2/[4(2-b)]$. Let $H_\delta(P,\sigma)$ denote the infimal full-state height over tables and families of exact laws for every frozen span with a strict angle budget $\alpha_*+\delta$. [Sharp-angle theorem and fixed-table model](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md)

## The angle threshold and height law {#ou-native-hopf-oblique-height-law}

::: {.theorem #thm-ou-native-hopf-oblique-height title="Height bounds for exact oblique Hopf matching" status="written-proof" proof="pf-ou-native-hopf-oblique-height" repository="https://github.com/the-omega-institute/trureturing-books" source="The angle threshold and height law" request="https://github.com/the-omega-institute/trureturing-requests/issues/4633"}

The maximal native one-step angle $2\pi/3$ separates two quantitative regimes.

1. One pool of at most seven binary launch pairs on the common 711-row table works for every real observation plane and every frozen span in the fixed right class. Its maximum sampled angle is $2\pi/3$, and its full-state height is at most $725\sqrt{132}$. Thus any strict budget greater than $2\pi/3$ suffices at this bounded height independently of the plane.
2. For $0<b<\sqrt3$ and $0<\delta\le1$ in radians, a universal constant gives
   $$
   H_\delta(P,\sigma)\le C\max\{A^{-1/2},\sqrt A/\delta\}.
   $$
   If the strict budget satisfies $\alpha_*+\delta\le 2\pi/3$, every exact law on an arbitrary original one-class table at a single frozen span has height at least $\sqrt{3(2-b)}/(4\sqrt A)$. In particular the height has sharp order $A^{-1/2}$ when $\delta$ is comparable to $A$ and the strict budget excludes $2\pi/3$. This includes $\delta=2\pi/3-\alpha_*$ as $b$ tends to $\sqrt3$ from below.

:::

The upper estimates here concern signed angular slack at exact readout. At $b=0$ the separate perpendicular height theorem gives the sharper order $\delta^{-1/2}$. A further result below controls the distance to the two sharp-angle contacts for near-optimal oblique laws. [Perpendicular height theorem](https://github.com/the-omega-institute/trureturing-books/blob/db079cea51004071ff8f3fb32ea5aaff1a0366d1/books/omega-unification/en/appendix-g-native-hopf-perpendicular-height.md)

::: {.proof #pf-ou-native-hopf-oblique-height}

## Moment and implementation identities

For adjacent normalized states, write the signed relative quaternion as $q=c+w$. On a contributing row of the negative right sign reverse $w$ so that $\sigma\cdot w=c-1$. This sign choice preserves the lag-one quadratic reading. Let $\beta$ denote the law on contributing adjacent pairs after weighting by $(1-c)/d_1$, and put $\nu=-\mathbb E_\beta c$ and $M=\mathbb E_\beta ww^{\mathsf T}/(1-c)$. Exact whole-plane matching implies

$$
M\succeq0,\qquad \operatorname{tr}M=1-\nu,\qquad
M|_P=(1/2-\nu)I_P,\qquad \sigma^{\mathsf T}M\sigma=1+\nu,
\qquad \nu_*\le\nu\le 1/2.
$$

Here $M|_P$ is the compression. These are the lag-one moment identities of the sharp-angle theorem. The squared signed constraint gives $(1-c)^2\le3(1-c^2)$, hence $c\ge-1/2$ on each contributing adjacent pair. Define $t=w/(1-c)$, so $t$ belongs to the affine plane $\mathcal H=\{t:\sigma\cdot t=-1\}$. Normalizing $(1-c)\beta$ to probability gives weights $\theta$ and the second moment $Q=M/(1+\nu)$. Conversely, let nonnegative real weights $\theta_i$ sum to one and let a finite list $t_i\in\mathcal H$ realize $Q=\sum_i\theta_i t_it_i^{\mathsf T}$, where $(1+\nu)Q$ satisfies those identities. Use

$$
q(t)=\frac{\|t\|^2-1+2t}{1+\|t\|^2},\qquad
\beta_i=\theta_i\frac{1+\|t_i\|^2}{1+\operatorname{tr}Q}.
$$

Then $\sum_i\beta_i=1$, $\mathbb E_\beta c=-\nu$, and $\mathbb E_\beta[(1-c)tt^{\mathsf T}]=M$. For every unit $u\in P$, the $\beta$-mean of the Hopf-to-signed deficit ratio is $2(1-\nu-u^{\mathsf T}Mu)=1$.

For a rational $t\in\mathcal H$ with denominator dividing $N$, there is an equal-norm primitive binary pair of integer payloads with height at most $N\sqrt{2(1+\|t\|^2)}$ before tagging. In fact, fix an integer pure quaternion $B\perp\sigma$ of norm $\sqrt2$, put $r=(1+\sigma)/2$, and use $G(X)=rX\bar r$. The identities $rB=B\bar r$ and $\bar r(1+t)\bar r=t-1$ give $G(B(1+t))=B(t-1)=B(1+t)q(t)$. To see the sandwich identity, expand $(1-\sigma)(1+t)(1-\sigma)/4$ using $\sigma t+t\sigma=2$ and $\sigma t\sigma=3t+2\sigma$. Clearing the denominator by $N$ and dividing the coordinate gcd preserves $q(t)$. The imaginary-coordinate matrix of $G$ is $(-I+\sigma\sigma^{\mathsf T}+[\sigma]_\times)/2$, where $[\sigma]_\times v=\sigma\times v$. It is an integral orthogonal matrix and preserves primitivity.

All constructions below use $\|t_i\|^2<1$, so $c_i<0$. For a frozen span $T$ give the mask indexed by $j$ and the launch indexed by $i$ total cycle weight $\mu_j(T)\beta_i/(1-c_i)$, uniform across its phases. Here $\mu(T)=D^{-1}d(T)$ uses the frozen positive mask weights of the sharp-angle theorem. Their sum is less than $9/10$, leaving positive mass for the unit hold. Equal-bit samples have zero deficit. Opposite-bit samples give the same signed and Hopf deficits in either order, so the preceding ratio identity matches every frozen lag for every unit $u\in P$. In the existing table a row of source tag $g$ passes at a tagged primitive state of tag $a$ precisely if $g$ divides $a$, by coprimality of its successive phase tags and primitivity preservation by $G^{\pm1}$. Decreasing source tags therefore select the intended row. This gives the full frozen cycle period and multiplies maximum payload height by at most 725. [Fixed table, guard proof and mask law](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md)

## Seven common launches

For $A>0$, set $s=\sigma/\sqrt3$, $g=(n-bs/\sqrt3)/\sqrt{A/3}$, and choose a unit $f$ perpendicular to $s,g$. Then $n=(b/\sqrt3)s+\sqrt{A/3}\,g$, and $P$ has orthonormal basis $f,k$, where $k=\sqrt{A/3}\,s-(b/\sqrt3)g$. Write $d=1/2-\nu$ and take a diagonal $M$ in the ordered basis $s,f,g$ with entries $(1+\nu)/3,d,d/3$. The trace and the $\sigma$-moment are the required ones. Its compression onto $P$ is $dI_P$ exactly when $A(1+\nu)+b^2d=9d$, which holds for

$$
d=\frac{3A}{4(6-b^2)},\qquad \nu=\frac12-d.
$$

In particular $d\ge0$ and $\nu\ge1/8$. For $A=0$ use $M=ss^{\mathsf T}/2$ and any orthonormal pair $f,g\in s^\perp$. Put $Q=M/(1+\nu)$ and $E=\sigma^\perp$. In both cases

$$
Q=\frac{ss^{\mathsf T}}3+m\left(\frac{\Pi_E}4+\frac{ff^{\mathsf T}}2\right),\qquad
m=\operatorname{tr}(Q|_E)=\frac{4A}{3(9-b^2)}\le\frac49.
$$

Let $d_i$ be the three coordinatewise sign transforms by $\sigma$ of $(1,-1,0),(1,0,-1),(0,-1,1)$, and write $e_i=d_i/\sqrt2$. The three-direction identity from the perpendicular proof gives $\sum_i\lambda_i e_i e_i^{\mathsf T}=\Pi_E/4+ff^{\mathsf T}/2$, where $\lambda_i=2(e_i\cdot f)^2/3$ are nonnegative and sum to one. It follows directly by expanding the matrix entries in coordinates with directions $(1,0),(1/2,\sqrt3/2),(1/2,-\sqrt3/2)$.

Use the seven rational parameters $t_0=-\sigma/3$ and $t_0\pm d_i/2$. Give the center weight $1-2m$ and the two atoms at direction $i$ weight $m\lambda_i$ each. Under this mixture the opposite offsets cancel their cross terms, and their second moment is $ss^{\mathsf T}/3 + m\sum_i\lambda_i e_i e_i^{\mathsf T}=Q$. At $A=0$ only the center has positive weight. In all cases the center has weight at least $1/9$. The squared radii are $1/3$ at the center and $5/6$ at the outer points. Thus the scalar overlaps are $-1/2$ and $-1/11$, and the largest sampled angle is exactly $2\pi/3$. A common denominator $N=6$ gives maximum payload norm at most $\sqrt{132}$ in the preceding lift. The mask law gives the first result with the same seven pairs for all $n,T$.

## The height obstruction on excluding the center

Write $q_0=-r=q(t_0)$, and before the sign convention let $\tau=\pm\sigma$ be the actual right sign of a contributing row, with $q_{0,\tau}=-(1+\tau)/2$. If $V$ is the actual integer source and $G_\mathrm{row}$ its unscaled letter, the signed-relative distance to the center equals

$$
\|q-q_0\|=\frac{\|G_\mathrm{row}(V)-Vq_{0,\tau}\|}{\|V\|}.
$$

Reversing the imaginary part for the negative sign preserves this distance. The two vectors in the numerator have half-integer coordinates. For $G_\mathrm{row}$ this follows since both half-unit multiplication matrices have entries $\pm1/2$ and each product entry adds four signed quarters. If the strict budget excludes $2\pi/3$, every contributing $q$ differs from $q_0$, and therefore the distance is at least $1/(2H)$. Stereographic coordinates give

$$
\|q(t)-q(t_0)\|=\frac{2\|t-t_0\|}{\sqrt{(1+\|t\|^2)(1+\|t_0\|^2)}}\le2\|t-t_0\|.
$$

Under the moment weights $\theta$, the second moment around $t_0$ is $\operatorname{tr}Q-1/3$ because $t-t_0\perp\sigma$. Using $\nu\ge\nu_*$ and $1/2-\nu_*=A/[4(2-b)]$ yields

$$
\frac1{16H^2}\le \mathbb E_\theta\|t-t_0\|^2
=\frac{4(1/2-\nu)}{3(1+\nu)}\le\frac{A}{3(2-b)}.
$$

This proves the stated lower bound for arbitrary original tables, including tables with a different tag layout. Since $1/2-\nu_*=A/[4(2-b)]$ and the derivative of $\arccos$ has magnitude between $1$ and $2/\sqrt3$ on $[-1/2,0]$, the gap $2\pi/3-\alpha_*$ is comparable to $A$ with universal constants.

## An oblique upper bound with exact rational moments

Suppose $0<b<\sqrt3$ and $0<\delta\le1$. Set $\eta=\delta/4$. The second root $\nu^+$ in the sharp-angle determinant condition satisfies $\Delta=\nu^+-\nu_*=bA/[2(4-b^2)]$. Choose $l=\min(\eta/2,\Delta/2)$ and $\nu=\nu_*+l$. In the ordered orthonormal basis $e=(\sigma-bn)/\sqrt A, f=n\times e,n$, take $M$ from the sharp-angle theorem (11), with diagonal $d,d,\nu$, $d=1/2-\nu$, and only the $e,n$ off-diagonal entry $h(\nu)/(2b\sqrt A)$, where $h(\nu)=(b^2-1)/2+(4-2b^2)\nu$. It satisfies the full moment identities. The $e,n$ block has trace $1/2$ and determinant

$$
\frac{l}{2b}\left(1-\frac{l}{\Delta}\right)\ge\frac{l}{4b}.
$$

Also $d\ge A/16$ since $\Delta/(1/2-\nu_*)=2b/(2+b)$ and $l\le\Delta/2$. Write $Q=M/(1+\nu)$, and define $S$ to be identity on $\mathbb R\sigma$ and multiplication by $A^{-1/2}$ on $E=\sigma^\perp$. Put $\widetilde Q=SQS$ and $\rho=\min(1,\delta/A)$. The rescaled moment still satisfies $\sigma^{\mathsf T}\widetilde Q\sigma=1$. Since $l/b\ge \min(\delta,A)/16$, $\det(S)^2=A^{-2}$, and $1+\nu\le3/2$, its determinant is at least $\rho/3456$. Its trace is $1/3+(\operatorname{tr}Q-1/3)/A<2$ by the bound proved in the preceding section. Consequently $\lambda_{\min}(\widetilde Q)\ge\rho/13824$.

The desired shell for the physical parameters is

$$
L<\|t\|^2<1,\qquad L=\frac{1-\nu_*-\eta}{1+\nu_*+\eta}.
$$

All resulting scalars are negative and greater than $-\nu_*-\eta$. Since $\nu_*+\eta\le3/4$, the angle exceeds $\alpha_*$ by less than $2\eta<\delta$. Let $R^2=\operatorname{tr}Q=(1-\nu)/(1+\nu)$. We have $R^2-L\ge(32/49)(\eta-l)\ge4\delta/49$. Also $1-R^2\ge\min(\delta,A)/24$: for $b\ge1/2$ use $l\ge\min(\delta,A)/32$, and for $b<1/2$ use $\nu_*\ge1/32$. Under $S$, the squared radius of a parameter of $\mathcal H$ changes from $u$ to $1/3+(u-1/3)/A$. The rescaled moment trace is therefore separated from both rescaled shell boundaries by at least $\rho/24$.

Consider an orthonormal basis of the five-dimensional space of symmetric perturbations $F$ with $\sigma^{\mathsf T}F\sigma=0$, in the Frobenius norm. The ten vertices $\widetilde Q\pm(\rho/30000)F_i$ are positive definite and in the open rescaled trace shell because $|\operatorname{tr}F_i|\le\sqrt3$. They contain a Frobenius ball of radius $\rho/(30000\sqrt5)$ around $\widetilde Q$ in the affine moment space. Rank reduction at fixed trace and fixed $\sigma$-moment expresses each vertex as a mixture of at most four rank-one moments $\widetilde t\widetilde t^{\mathsf T}$, with $\widetilde t\in\mathcal H$ and squared radius equal to the vertex trace. Indeed at rank $r\ge2$ the supported symmetric matrices have dimension $r(r+1)/2>2$, so a nonzero trace-zero perturbation preserving the $\sigma$-moment reaches lower rank in both directions. Each reduction preserves the two affine constraints and decreases rank along each branch. [Fixed-radius rank reduction](https://github.com/the-omega-institute/trureturing-books/blob/a9a1f96b1d67b01400b81b100e305c1be4d64c25/books/omega-unification/en/appendix-g-native-hopf-lift-infimum.md#exact-finite-rational-mixtures-at-every-strict-slack)

Map each such atom to $t=S^{-1}\widetilde t$. Round its first two coordinates to the grid with denominator $N=\lceil 2000000/(\rho\sqrt A)\rceil$ and solve $\sigma\cdot t'=-1$ exactly for the third coordinate. Then $t'\in\mathcal H$ is rational and $\|t'-t\|<2/N$. The difference lies in $E$, so its rescaled norm is at most $\rho/10^6$. The rescaled atom norm before rounding is less than $\sqrt2$, since its squared norm is its vertex trace and the vertex lies within $\rho/30000$ of a matrix of trace at most $1/3+1/[3(2-\sqrt3)]$. Thus the rescaled squared-radius and rank-one-moment errors are each at most $3\rho/10^6$. This keeps every atom strictly in the shell. It also moves each surrogate vertex by less than half the inradius. In every unit support direction, some surrogate vertex still has positive support relative to $\widetilde Q$. Separating a point from a finite convex hull would violate this property, so $\widetilde Q$ is an exact convex combination of the rounded rescaled moments. Applying $S^{-1}$ yields an exact rational-atom representation of $Q$ with at most forty atoms.

The linear lift gives payload height at most $2N$, and the common mask table gives full-state height at most $1450N$. This proves the displayed upper bound, since $(\rho\sqrt A)^{-1}=\max(A^{-1/2},\sqrt A/\delta)$ and the latter is at least $1/\sqrt3$. In particular the upper constant on $0<b\le b_1<\sqrt3$ stays uniform as $b\to0$.

## Stability of the two oblique contacts

Retain the loss-weighted law $\beta$ and $0<b<\sqrt3$. Suppose every contributing overlap obeys $c\ge c_*-\varepsilon$, where $\varepsilon$ is a scalar slack. Define

$$
z=\frac{(1-b)e+\sqrt A\,n}{\sqrt{4-2b}},\qquad
w_\pm=\frac{3-b}{4(2-b)}\bigl(n-\sigma\pm n\times\sigma\bigr).
$$

The vector $z$ is a unit normal to the endpoint contact plane. The exact identity, valid for every original table and exact whole-plane law at lag one, is

$$
\mathbb E_\beta\frac{(z\cdot w)^2}{1-c}=z^{\mathsf T}Mz=\frac{\nu-\nu_*}{b}\le\frac{\varepsilon}{b}.
$$

Indeed the numerator of $z^{\mathsf T}Mz$ is $(1-b)^2(1/2-\nu)+A\nu+(1-b)h(\nu)/b$, with constant $-(1-b)^2/(2b)$ and coefficient $4/b-2$. The upper bound follows from $\mathbb E_\beta c=-\nu$. This identity uses only the exactly fixed entries of $M$ and permits an arbitrary $f,n$ entry of the law's moment.

To obtain concentration at the contacts, let $v=(n-\sigma)/\sqrt{4-2b}$ and write $w=a v+p f+g z$. These are orthonormal axes. As $\sigma\cdot v\ne0$ and $\sigma\cdot f=0$, the signed constraint gives $|a-a_*|\le C_b(|c-c_*|+|g|)$, with $a_*$ the common $v$ coordinate of the endpoint pair. The norm equation gives $|p^2-p_*^2|\le C_b'(|c-c_*|+|g|)$, where $p_*=\sqrt A(3-b)/[4(2-b)]>0$ is the absolute $f$ coordinate of the contacts. Dividing by $|p|+p_*$ gives the same bound for $||p|-p_*|$ with a larger constant. Selecting the sign of $p$ therefore gives squared distance to the nearer contact bounded by a constant times $(c-c_*)^2+g^2$.

Since $\mathbb E_\beta(c-c_*)\le0$ and $c-c_*\ge-\varepsilon$, we have $\mathbb E_\beta|c-c_*|\le2\varepsilon$ and $\mathbb E_\beta(c-c_*)^2\le4\varepsilon$. Also $\mathbb E_\beta g^2\le2\varepsilon/b$, by the normal-moment identity. Thus the loss-weighted mean squared distance to $\{w_+,w_-\}$ is $O_b(\varepsilon)$. The split by the sign of $p$ has mass difference $O_b(\sqrt\varepsilon)$: the function $w_e w_f/(1-c)$ takes opposite nonzero values at the two contacts and has average zero by $M_{ef}=0$. On $c\le1/2$ compare it to its value at the nearer contact with the preceding distance bound and Cauchy–Schwarz. On $c>1/2$ its absolute value is at most one by $\|w\|^2=1-c^2$, and this exceptional set has probability at most $4\varepsilon$. Hence for sufficiently small $\varepsilon$, each of the two contact labels carries at least a quarter of the loss mass and has an actual contributing pair within $O_b(\sqrt\varepsilon)$ of its corresponding contact. The constants of this stability statement may be taken uniform on compact subintervals of $0<b<\sqrt3$.

:::
