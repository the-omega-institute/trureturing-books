# Axial Spin crossover at four RH stations

## Axial Spin crossover for two short station intervals

Use the RH spectral four-station Gram and its proportional clock repair with two right joins. The repair keeps the signed endpoints and the total direct logarithmic clock. Let $M=K(0)$, $C(x)=K(x)/M$, $e(x)=1-C(x)$, and $T=t_1+t_2+t_3$. Write $z_{\rm RH}$ and $z_{\rm right}$ for the magnitudes of the endpoint-axis components of their closed normal Spin lifts. The loop consists of the three consecutive minor arcs followed by the reversed direct arc.

The frozen classical Riemann hypothesis supplies the critical-line premise of the kernel's cosine expansion. The coefficients of that expansion are positive, which gives the spectral Gram readout used here. [Frozen RH input](https://github.com/the-omega-institute/trureturing/blob/338f2bbc502a672036225eb6ee3ff513f7b68b87/D5/S3/Zeros/GRH.lean#L18) · [Cosine expansion of the actual kernel](https://github.com/the-omega-institute/trureturing/blob/338f2bbc502a672036225eb6ee3ff513f7b68b87/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelGlobalStrictPositivity.lean#L38)

Let the long interval have length $(1-r)T$ and the two short intervals have lengths $a=\beta rT$ and $b=(1-\beta)rT$. Put $\ell=\log(1/T)$, $\kappa=\log(1/r)$, $L=\ell+\kappa$, $X=r\kappa/\ell$, and $Y=L^{-2}$. Write $H_\beta=-\beta\log\beta-(1-\beta)\log(1-\beta)$ and $A_\beta=H_\beta^2/(4\beta(1-\beta))$. As $T,r\downarrow0$ with $\beta$ in a compact subinterval of $(0,1)$, the following errors are uniform.

- With adjacent short intervals, $2\log(z_{\rm RH}/z_{\rm right})=3X-A_\beta Y+o(X+Y)$.
- With the long interval between the short intervals, $2\log(z_{\rm RH}/z_{\rm right})=X\bigl(3-\kappa/(4L)+o(1)\bigr)>0$.

In the adjacent case, for each fixed $\beta$ there are exact axial equalities at fractions
$$
r\sim \frac{H_\beta^2}{12\beta(1-\beta)\ell\log\ell}.
$$
The spectral axial magnitude is smaller at any fixed positive multiple of $1/(\ell\log\ell)$ below the indicated coefficient, and larger at any fixed multiple above it. On that scale the repaired principal normal rotation angle exceeds the spectral one by an amount asymptotic to $H_\beta T\sqrt r/(4M)$. Thus the two normal transports at an axial equality still belong to different rotation conjugacy classes.

### Rescaling the clocks and the four-volume

Write $c_i=C(t_i)$, $s_i=\sqrt{1-c_i^2}$, and $\tau_i=-\log c_i$. Set $c=C(T)$ and $\lambda=-\log c/\sum_i\tau_i$. The product Gram repair has leg cosines $\widetilde c_i=\exp(-\lambda\tau_i)$ and $\prod_i\widetilde c_i=c$. The corrected RH cusp has
$$
K(x)=M+\tfrac12 x\log x+c_0x+R(x),\qquad |R''(x)|\le4.
$$
For a pair of intervals write
$$
B(u,v)=C(u+v)-C(u)C(v),\qquad
E(u,v)=\tfrac12\bigl((u+v)\log(u+v)-u\log u-v\log v\bigr).
$$
The uniform cusp estimate gives $B(u,v)\sim E(u,v)/M$ for all positive pairs. Indeed, the remainder in the additive difference is at most $4uv$, and the product correction to $B$ is $-e(u)e(v)$. For $v\le u$ the lower bound $E(u,v)\ge(v/2)(\log2+\log(u/v))$ makes these errors uniformly lower order. This also gives $e(x)\sim x\log(1/x)/(2M)$ uniformly on shrinking positive intervals. [Pinned RH cusp source](https://github.com/the-omega-institute/trureturing/blob/338f2bbc502a672036225eb6ee3ff513f7b68b87/D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.lean#L308)

The sum of the three unscaled deficits minus $e(T)$ is asymptotic to $Tr\kappa/(2M)$. Apply the additive cusp difference first to the two short intervals and then to their sum and the long interval. The first entropy term is $rT H_\beta/2$ and the second is asymptotic to $Tr\kappa/2$. The total of the pair products $e(t_i)e(t_j)$ is $O(T^2r\ell L)$, which is $o(Tr\kappa)$ because $T\ell L/\kappa\to0$. Comparing $c$ with $\prod_i c_i$ and taking logarithms gives $-\log\lambda\sim X$. The logarithmic derivative of $1-\exp(-x)$ with respect to $x$ on a logarithmic scale is $x/(\exp x-1)=1+O(x)$. Consequently
$$
\sum_i\log\frac{1-c_i}{1-\widetilde c_i}=3X+o(X).
$$

Let $Q_0,\ldots,Q_3$ be the spectral Gram realization on the unit sphere and put $W_i=(Q_i-c_iQ_{i-1})/s_i$. Let $\mathcal D$ be the determinant of the unit Gram of $Q_0,W_1,W_2,W_3$. The triangular change of variables has determinant $1/(s_1s_2s_3)$. Apply the axial four-volume identity from the registered transport calculation. [Four-vertex transport](appendix-g-reflected-route-transport.md)

$$
z_{\rm RH}^2=\frac{\mathcal D\prod_i(1-c_i)}{4(1-c)},\qquad
z_{\rm right}^2=\frac{\prod_i(1-\widetilde c_i)}{4(1-c)} .
$$
The repaired residual vectors and initial vertex are orthonormal. For the spectral Gram, with $T_{i-1}=\sum_{j<i}t_j$, the relevant exact correlations are
$$
\langle Q_0,W_i\rangle=\frac{B(T_{i-1},t_i)}{s_i},\qquad
\langle W_i,W_j\rangle=\frac{B(d,t_j)-c_iB(d+t_i,t_j)}{s_is_j}
\quad(i<j),\qquad d=\sum_{i<k<j}t_k .
$$
Here $B(0,x)=0$. In both arrangements the off-diagonal entries go to zero. For a unit Gram near the identity, $-\log\mathcal D$ is the sum of squares of the off-diagonal entries above the diagonal, with an error bounded by a constant times their maximum absolute entry times that sum.

### Dependence on the order of the intervals

With the long interval last, the short pair has correlation $-c_1B(a,b)/(s_1s_2)$, whose square is $(1+o(1))A_\beta Y$. The two correlations of a short residual with the long residual have squares $O(r\kappa^2/(\ell L))$, using the displayed formula and $B(u,(1-r)T)=O(Tr\kappa)$ for $0\le u\le rT$. Their total is $o(X+Y)$. When $\kappa/\ell\to0$ the bound is $o(X)$. On any subsequence with $\kappa/\ell$ bounded below, $X=o(Y)$ since $r=e^{-\kappa}$. The squared couplings to $Q_0$ are bounded by $O(Tr/L+Tr^2\kappa^2/\ell)=o(X)$. This proves $\log\mathcal D=-A_\beta Y+o(X+Y)$. Path reversal preserves the four-volume magnitude and leg sine product, so the same determinant applies when the long interval comes first.

When the long interval is in the middle, the sum of squares of its correlations with the short residuals is $(1+o(1))r\kappa^2/(4\ell L)$ by applying the adjacent formula to the two large-to-small ratios. The couplings to $Q_0$ have squared size $O(Tr^2\kappa^2/\ell+Tr\kappa^2/L)=o(X)$. For the separated short residuals use their gap $d=(1-r)T$. On the interval $[d,d+a]$ the derivative
$$
\partial_u B(u,b)=C'(u+b)-C'(u)+(1-C(b))C'(u)
$$
is $O(b/T+bL\ell)$ by the cusp derivatives. The numerator $B(d,b)-c_1B(d+a,b)$ is then $O(ab/T+abL^2)$, so the separated correlation is $O(r/L+TrL)$. Its square is $o(X)$ because $r=e^{-\kappa}$. This proves the middle-interval formula.

For adjacent shorts choose $r=(A_\beta/3\pm\varepsilon)/(\ell\log\ell)$ with $0<\varepsilon<A_\beta/3$. Then $Y\sim\ell^{-2}$ and $X\sim(A_\beta/3\pm\varepsilon)\ell^{-2}$. Opposite signs and continuity give an axial equality between the two fractions for every sufficiently small $T$. On this bracket $Y\sim\ell^{-2}$ and $X\sim r\log\ell/\ell$ uniformly, so every root in it has the stated asymptotic location.

### The full rotation at the axial equality

Take the long interval last and $r\asymp1/(\ell\log\ell)$. Split the closed loop along $Q_0Q_2$ into two fan triangles. The second triangle has legs of times $m=a+b$ and $T-m$. Its Spin vector has magnitude
$$
V_{\rm big}=\tfrac12\sqrt{e(m)e(T-m)}\bigl(1+o(\ell^{-1})\bigr).
$$
The triangle's vector numerator is the cross product of the two initial tangent projections. Its squared area is the three-vertex Gram determinant. Evaluating that determinant at the middle vertex gives $(1-C(m)^2)(1-C(T-m)^2)-B(m,T-m)^2$. The scalar numerator is $1+C(m)+C(T-m)+C(T)$. The squared normalized Gram correction is $O(r\kappa^2/(\ell L))=o(\ell^{-1})$. The first triangle has vector magnitude $O(mL)$, a factor $O(\sqrt r)$ smaller.

The angle between the two fan normals has cosine $O(\ell^{-1})$. To see this, project $Q_1,Q_3$ off the common plane spanned by $Q_0,Q_2$. The first unit residual is a linear combination with bounded coefficients in the nearly orthonormal triple $Q_0,W_1,W_2$. The second is the normalized projection of $W_3$. Its norm before normalization is $1+o(1)$ and the three correlations of $W_3$ with that triple are $O(\ell^{-1})$. In the repaired frame the two fan normals are orthogonal. In either frame, multiplying the two short triangle lifts changes the squared vector magnitude relative to $V_{\rm big}^2$ by $O(r+\sqrt r/\ell)=o(\ell^{-1})$.

The first leg of the repaired big triangle has cosine $\exp(-\lambda(\tau_1+\tau_2))$. Its deficit divided by $e(m)$ is $1+H_\beta/\ell+o(\ell^{-1})$, since combining the two short deficits adds $mH_\beta/(2M)$ and $\lambda=1-O(\ell^{-2})$ on this scale. The long deficit changes only by relative $O(\ell^{-2})$. The repaired big triangle is exactly right. Thus the full repaired Spin vector is longer by an amount asymptotic to $H_\beta\sqrt{e(m)e(T-m)}/(4\ell)$. The principal angle is twice the arcsine of the vector norm, which gives the stated angle discrepancy. Reversing the path preserves the angle magnitudes.

At $T=2^{-1024}$ and $\beta=1/2$, outward evaluation using $|R(x)|\le2x^2$ also brackets an axial equality between $r=2^{-17}$ and $r=2^{-13}$ for adjacent shorts. A finite cover by closed subintervals certifies the strict full rotation gap throughout the bracket. The same two endpoint fractions give positive spectral-minus-repaired axial differences with the long interval in the middle.

### The shortest prime-phase prefix at an axial equality

Choose the same orientation sign in both realizations and register the signed departure axis. Write $V_{\rm RH},V_{\rm right}$ for the full Spin vector norms and $z>0$ for their common axial magnitude. The inversion-odd two-beat readout observes the vector $U=w\mathbf v$, where $w=\sqrt{1-|\mathbf v|^2}$ on these short loops. Let $d$ and $g$ be the gaps between its two axial magnitudes and its two transverse radii. Put $p=V_{\rm RH}^2$, $q=V_{\rm right}^2$, and $\Delta=q-p>0$. Rationalizing the differences gives
$$
d=\frac{z\Delta}{\sqrt{1-p}+\sqrt{1-q}},\qquad
g=\frac{\Delta(1+z^2-p-q)}
{\sqrt{(1-p)(p-z^2)}+\sqrt{(1-q)(q-z^2)}} .
$$
Here the spectral readout has the larger axial magnitude and the repaired readout has the larger transverse radius. At the roots on the crossover scale,
$$
z\sim\frac{\sqrt{\beta(1-\beta)}\,rT\ell}{4M},\qquad
V_{\rm RH}\sim V_{\rm right}\sim\frac{T\sqrt r\,\ell}{4M}.
$$
The axial identity gives the first estimate and the large fan triangle gives the second. In particular $z/V_{\rm RH}\to0$. The angle gap gives $V_{\rm right}-V_{\rm RH}\sim H_\beta T\sqrt r/(8M)$. Substituting into the exact difference formulas yields
$$
g\sim\frac{H_\beta T\sqrt r}{8M},\qquad
d\sim\frac{H_\beta\sqrt{\beta(1-\beta)}\,r^2T^3\ell^2}{128M^3}.
$$

Since $0<d<g$, the sharp equal absolute error allowance at which a common odd report first becomes possible is $d+\sqrt{2g^2-d^2}\sim\sqrt2 H_\beta T\sqrt r/(8M)$. The first attaining prefix of actual positive ordinates ends at index $22$. Rows $5,12,18,19$ provide all diagonal types and rows $13,22$ are the two doubled transverse coordinate rows. For any earlier prefix the rolls can produce a transverse difference $(g,0)$, giving an error allowance at most $g+d$. The four diagonal rows alone force at least this value after index $19$. A single doubled transverse reading still permits a transverse difference perpendicular to it, while the pair at $13,22$ reaches the full leading constant. The even part of the paired raw traces changes by $o(g)$ under the attaining rolls because its derivative in the vector part vanishes at the identity. Thus index $22$ is also the first prefix attaining the leading raw paired-trace threshold. [Finite signed prime readouts](appendix-a-native-rh-spectral-realization.md)

For the finite equal-short bracket above, the replay applies the exact formulas with $z^2$ taken from the spectral Gram. They apply to both lifts at every root inside the bracket. It verifies $0<d<g$ there and encloses the full odd collision radius between $T\sqrt r$ and $4T\sqrt r$. The prefix certificate uses the same archived gate addressing convention.

### Finite tilt on the comparable native schedule

For the comparable native branch of the signed prime panel, use its scale $s$, logarithm $\ell$, and constants $D,G,J=G+D/3$. Both weighted vectors have limiting latitude $\lambda_0=\arctan(1/3)$ from the transverse plane. Their norm gap is $\Delta R\sim (3J/\sqrt{10})s/\ell$. If the allowed independent tilt angles tend to $\eta_0>0$, the full odd panel collision radius is asymptotic to
$$
\frac{3J}{\sqrt5\cos\bigl((\lambda_0-\eta_0)_+\bigr)}\,\frac{s}{\ell}.
$$
The formula also holds with $\eta_0=0$ if the tilt budget $\eta$ tends to zero and $\eta\ell\to\infty$.

The row envelope is $L(v)=\max(2\|v\|_\infty,\|v\|_1)$. Its unit ball has vertices given by all signed coordinate permutations of $(1/2,1/2,0)$. Indeed, in a fixed orthant every extreme point of the constrained cube has coordinates zero or one half and at most two nonzero coordinates. The origin and one-coordinate points are convex combinations of the signed two-coordinate points. Thus its dual norm is half the sum of the two largest absolute components. At latitude $\lambda\ge0$, the maximum over azimuths is half the larger of $\sqrt2\cos\lambda$ and $\sin\lambda+\cos\lambda$. For $0\le\eta_0<\lambda_0$, the limiting latitude band is $[\lambda_0-\eta_0,\lambda_0+\eta_0]$. The transverse pair gives the greater maximum on this band because $2\lambda_0<\pi/4$, and it occurs at the lower edge. For $\eta_0\ge\lambda_0$, the band contains the equator and the maximum is $1/\sqrt2$.

The two actual latitude bands yield overlapping intervals of axial components, because their centers differ by $O(s/\ell)$ and the available changes exceed that scale. Choose the shared axial component closest to zero and the same transverse azimuth along a diagonal. The two vectors then have transverse radii differing by $\Delta R/\cos((\lambda_0-\eta_0)_+)$ to leading order, giving the displayed upper bound. For an optimal pair with difference $v$, the upper bound gives $\|v\|=O(\Delta R)$. Its projection on the shorter vector's unit direction $n$ is $\Delta R+O(\|v\|^2/s)$, by the difference of squared norms. Apply $n\cdot v\le L^*(n)L(v)$ and the band maximum to get the same leading lower bound. This connects the vanishing-tilt plateau $\sqrt2 J$ to the constant $3J/\sqrt5$ attained once the limiting budget reaches $\lambda_0$.

### Adjacent short intervals with a vanishing split

Let the shorter fraction $\beta$ tend to zero and put $h=\log(1/\beta)$. Keep the two short intervals adjacent, in either order. For $T,r,\beta\downarrow0$, the axial comparison becomes
$$
2\log(z_{\rm RH}/z_{\rm right})=
X\left(3-\frac{\kappa}{4L}\right)-P+o(X+P),
\qquad P=\frac{\beta h^2}{4L(L+h)}.
$$
Write $k_0=h+\log\ell$, $L_0=\ell+k_0$, and
$$
r_0=\frac{\beta\ell h^2}{4 k_0 L_0(L_0+h)(3-k_0/(4L_0))}.
$$
There is an axial equality at $r\sim r_0$ for every choice $\beta=\beta(T)\to0$. The principal angle gap remains positive on this scale, with
$$
\theta_{\rm right}-\theta_{\rm RH}
\ \sim\ \frac{T\sqrt{r\ell L}}{4M}
\left(\frac{\beta h}{L}-\left(2-\frac{\kappa}{4L}\right)X\right).
$$

To obtain the axial formula, use $a=\beta rT$, $b=(1-\beta)rT$, $m=a+b$, and let $l=T-m$. Write $W_a,W_b,W_l$ for the residual vectors of those legs, ordered by their positions in the route. The estimates on $B$ give $B(a,b)\sim ah/(2M)$ and $B(b,l)\sim m\kappa/(2M)$. The squared short-short correlation is therefore asymptotic to $P$. The larger short residual against the long one has squared correlation asymptotic to $r\kappa^2/(4\ell L)$. For the order $(a,b,l)$ this is the adjacent residual formula. For $(b,a,l)$ use $B(m,l)-B(a,l)\sim m\kappa/(2M)$, since $B(a,l)=O(a(\kappa+h))=o(m\kappa)$. Replacing the factor $c_b$ by one in that difference produces a lower-order term.

For the smaller short residual against the long one, the numerator of the exact residual correlation is $O(a(\kappa+h))$ even if the larger short interval lies between them. In fact, for $0<u\le m$, the cusp gives $\partial_u B(u,l)=O(\log(1+l/u))$. The error from the product derivative is bounded by a constant times $T\ell\log(1/u)$, which is uniformly lower order since $\log(1+l/u)\gtrsim\kappa$. The integral of the decreasing logarithm over an interval of length $a$ is largest at zero, where it is $O(a(\kappa+h))$. The extra numerator term from $1-c_a$ is bounded by a constant times $a(L+h)m\kappa=o(a(\kappa+h))$. After normalization the squared correlation is
$$
O\left(\frac{\beta r(\kappa+h)^2}{\ell(L+h)}\right)
 = o\left(\frac{r\kappa^2}{\ell L}\right).
$$
The squared coupling of the second short residual to $Q_0$ is at most $O(a^2h^2/(a(L+h)))$ in either order. This is $O(m L P)=o(P)$. The long coupling is $O(Tr^2\kappa^2/\ell)=o(X)$ after squaring. The log determinant is the negative sum of the squared correlations to this order. The clock term is still $3X+o(X)$, since the split contributes $mH_\beta/(2M)=o(m\kappa)$ to the total deficit. Combining the terms proves the axial comparison.

The definition of $r_0$ gives $\log(1/r_0)=k_0+o(k_0)$. Indeed, after subtracting $k_0$, the logarithm is a sum of $\log k_0-2\log h$, $\log(L_0/\ell)$, $\log((L_0+h)/\ell)$ and a bounded term. Each is $o(k_0)$. Consequently at $r=u r_0$, the ratio $X(3-\kappa/(4L))/P$ equals $u+o(1)$ uniformly for $1/2\le u\le2$. Opposite signs at the ends and continuity supply a root. At every root in this interval the ratio is $1+o(1)$ by the axial formula, giving $r/r_0\to1$.

For the full angle, let $\Gamma=\beta h/L$ and $A=1+c$ where $c=C(T)$. At $r\asymp r_0$, $L+h=O(L)$ and $\kappa+h=O(\kappa)$. The larger spectral triangle has squared Spin norm exactly
$$
\frac{e(m)e(l)}{2A}\left(1-\frac{B(m,l)^2}{(1-C(m)^2)(1-C(l)^2)}\right).
$$
The repaired right triangle has the same denominator and the product of its repaired deficits as numerator. The first deficit before clock scaling is $1-c_a c_b=e(m)+B(a,b)$, so its relative increase is asymptotic to $\Gamma$. The common clock multiplier reduces both deficits by relative $X+o(X)$. Thus the relative difference of squared triangle norms in units of $e(m)e(l)/(2A)$ is $\Gamma-2X+X\kappa/(4L)+o(\Gamma)$.

For both closed loops the smaller fan's squared norm divided by the larger one's is $O(\beta r L/\ell)=o(\Gamma)$ on this scale. In the spectral loop, project $W_a$ and $W_l$ off $\operatorname{span}(Q_0,Q_2)$. These projections give the directions of the two fan normals after the same orthogonal quarter-turn about the fan diagonal in the tangent space. For either short-leg order the projection of $Q_1$ is proportional to the projection of $W_a$. In the orthonormal basis of the common plane given by $Q_0$ and the unit tangent toward $Q_2$, the coefficients of $W_a$ are $O(\sqrt\beta)$. This follows from the short-short correlation and the ratio of leg sines, which is $O(\sqrt\beta)$. The coefficients of $W_l$ are $O(\sqrt r\,\kappa/\sqrt{\ell L})$ by the larger-short and initial correlations. The smaller-short versus long correlation bound above then shows that the two fan normals have cosine $O(\sqrt{\beta r}\,\kappa/\sqrt{\ell L})$. The normalized cross term in their product is $O(\beta X)=o(\Gamma)$. In the repaired loop the normals are orthogonal. This controls the squared norm of each product to relative $o(\Gamma)$ of its larger fan norm.

At a root $X/\Gamma\sim h/[4(L+h)(3-\kappa/(4L))]$, which is at most $1/11+o(1)$. The leading squared-norm gap is therefore positive. Rationalizing the norm difference and applying twice the arcsine gives the principal-angle formula. Reversing the route keeps these comparisons. The replay at $T=2^{-1024}$ gives opposite axial signs at $r_0/2$ and $2r_0$ for $\beta=2^{-8},2^{-64},2^{-256}$, with positive rotation gaps at both endpoints.

The common axial magnitude divided by the full vector norm is of order $\sqrt{\beta r(L+h)/\ell}=o(1)$ at these roots by the four-volume identity. The exact weighted difference formulas then give $0<d<g$ with $g\sim(\theta_{\rm right}-\theta_{\rm RH})/2$. The registered detection threshold is asymptotic to $(\theta_{\rm right}-\theta_{\rm RH})/\sqrt2$ and prefix $22$ again first attains it.

### Native word endpoints on the crossover schedules

The repaired marked stations on both crossover scales cannot be successive endpoints of words in the 64 native bilateral Hurwitz gates. The largest short chord divided by the long chord is asymptotic to $\sqrt{\max(\beta,1-\beta)rL/\ell}$ on both scales, because the clock multiplier tends to one. Since $rL/\ell=r+X\to0$, the ratio tends to zero. The total angular span also tends to zero.

The native endpoint actions belong to the finite signed group of order $288$. For any three word actions having total angular span $A_\mathrm{tot}$, each action and its inverse displaces the initial unit quaternion by at most $2A_\mathrm{tot}$. Every element of the generated subgroup therefore displaces it by at most $574A_\mathrm{tot}$ by a shortest Cayley path. At sufficiently small span, the orbit average is nonzero. Its unit normalization $w$ is fixed by the subgroup. On $w^\perp$, such bilateral Hurwitz actions act by tetrahedral rotations after left multiplication by $w^{-1}$. Their nonidentity axes are the three coordinate axes carrying half-turns and the four body diagonals carrying inverse third-turns. [Signed Hurwitz action group](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md)

Let $R$ be the common distance of each vertex from the line of $w$. Any long chord is at most $2R$. A positive short chord is either $2$ or $\sqrt3$ times the perpendicular distance to the relevant axis in the tangent coordinates. Pull the second axis back by the first rotation to express both distances from the same initial point. For distinct axes their mutual line angle belongs to a fixed finite positive set. The projective triangle inequality then gives a fixed positive lower bound for the larger short chord divided by $R$. For a shared axis, two half-turns or inverse third-turns give backtracking. Two equal third-turns give an equilateral triple on the cyclic orbit. In the former case the round-right Gram rule would read $1=c_s^2$, and in the latter $c_s=c_s^2$, where $0<c_s<1$ is the common short-leg cosine. Thus a positive round-right short join requires distinct axes and forces a positive lower bound on the largest-short to long chord ratio. This contradicts the clock asymptotics. The argument covers composite words between the marked stations, since their endpoint actions still belong to the same finite group.

### Cutting the outer arcs of a native branch

The cubic-middle native branch supplies a marked normal realization when its first and last arcs can be cut. Use its full four-vertex product Gram with middle deficit $m_{\rm N}(x)\sim x^6/2$ and equal outer deficits $e_{\rm N}(x)\sim x^2$. The middle deficit is analytic in $x$ with positive leading coefficient, so for each small required middle deficit $\widetilde e_2$ there is a unique small $x>0$ with $m_{\rm N}(x)=\widetilde e_2$. Keep the interior vertices and shorten the two outer arcs to the angles of the prescribed repaired deficits $\widetilde e_1,\widetilde e_3$. This is possible precisely when $\max(\widetilde e_1,\widetilde e_3)\le e_{\rm N}(x)$. Incidence directions at both joins are preserved. The cross-overlap rule survives because each cut vertex is a linear combination of the two full outer-arc vertices and the full Gram factors across the middle edge. Thus the cut route has the exact proportional normal clocks and signed endpoint overlap. [Native cubic-middle branch](appendix-g-matched-clock-prime-readouts.md)

Place the larger short interval in the middle and the long interval last. The cut criterion is asymptotically the comparison of $\widetilde e_2/\widetilde e_3^3$ with $1/2$, since $m_{\rm N}/e_{\rm N}^3\to1/2$. The comparable crossover has $\widetilde e_2/\widetilde e_3^3\to\infty$, so the cuts exist. For $\beta\to0$ the ratio is asymptotic to $4M^2 rL/(T^2\ell^3)$. At an axial equality with $\beta/(T^2\ell^2)\to u\in(0,\infty)$, the crossover formula gives $h\sim2\ell$, $L\sim3\ell$ and $r\sim\beta/85$. Hence the limit ratio is $12M^2u/85$. The cuts exist for $u>85/(24M^2)$, while this branch has too short an outer arc for $u<85/(24M^2)$. The criterion concerns prescribed minor normal arcs and their normal clock, with the first and last marks allowed to lie inside the outer native arcs.

### Body length at fixed station heights

For two realizations with the same scalar heights at all four marked stations in a compact regular belt, every spectral leg has strictly greater inverse-Gauss length than the corresponding repaired leg. This also holds for the cut realization. To see this, fix endpoint heights $u_0,u_1$ and vary the small normal angle $\theta$ of their arc. Write $u_\theta(v)$ for the scalar height along the arc at normal fraction $v\in[0,1]$. It is the sine interpolation of $u_0,u_1$. In these coordinates the squared physical speed is
$$
S_\theta(v)=\mu(u_\theta)^2\theta^2+\nu(u_\theta)(\partial_v u_\theta)^2,
\quad
\mu(u)=\frac{1}{\sqrt2}-\frac{1}{2\sqrt{1-u^2}},\quad
\nu(u)=\frac{1/2-\mu(u)^2}{1-u^2}.
$$
This follows from the latitude form of the inverse-Gauss metric with $u=\sin\lambda$. [Regular inverse-Gauss metric](appendix-a-induced-geodesic-orthogonal-clocks.md)

For all angles between the two feasible values, $|u_1-u_0|\le\theta$. Sine interpolation and its first derivative in $v$ differ from linear interpolation by $O(\theta^2)$, with $\theta$-derivatives $O(\theta)$ uniformly in $v$. Thus $\partial_v u_\theta=O(\theta)$ and $\partial_\theta S_\theta=2\mu(u_\theta)^2\theta+O(\theta^2)>0$ in the regular belt. Integrating the square root proves strict monotonicity at fixed heights. The clock multiplier obeys $\lambda<1$ on the crossover scale, hence the spectral normal angles all exceed the repaired angles. The resulting actual length gap is legwise, and therefore persists after summing the folded path. This argument controls the derivative uniformly even when the clock correction is smaller than any fixed power of the total span.

### Equal total body length with movable interior heights

Whenever the two outer cuts exist on the cubic-middle branch and the larger short interval is in the middle, the spectral and cut paths admit a common signed endpoint registration with exactly the same total inverse-Gauss length. Take the native cut realization in the waist mount given by left multiplication by $\bar i$ and keep its two endpoints fixed. The spectral Gram can be realized with those same signed endpoints because their common overlap is exact. The spectral interior pair can then turn together about the oriented endpoint chord.

Write $\theta_1,\theta_2$ for the spectral short angles and $\theta_3$ for the long one. Here $\theta_1\le\theta_2=o(\theta_3)$, and each cut angle is asymptotic to its spectral counterpart. In the native mount the scalar height is the first imaginary coordinate before multiplication by $\bar i$. The successive tangent coordinates of the full branch are $(z,x,y),(x,y,z),(x,-y,-z),(z,-x,-y)$ with $x>0$, $z\sim-x^3/2$ and $y\sim x^5/4$. The forward unit height slopes of its two short arcs and long arc tend to $(k,0,p)$, where $k=1/\sqrt2$ and $p=-1/\sqrt2$. Taking a subarc does not change these limits because the full arcs shrink. Both routes approach the waist, and the common direct unit chord also has height slope tending to $p$. The two spectral short directions projected transverse to that chord tend to an orthonormal pair by the residual Gram estimates. Use the roll $\phi$ so their respective height slopes tend to $k\cos\phi,k\sin\phi$ uniformly on a fixed small interval about zero.

Put $F(b)=\sqrt{\mu(0)^2+\nu(0)b^2}$. The body length of a short arc with normal angle $\theta$ and initial height slope $b$ is $\theta(F(b)+o(1))$ uniformly near the waist. For the long arc, compare the lengths from its initial point $Q_2$ and from the common start $Q_0$ to the common end. The first variation in the initial point is minus the physical metric pairing with the direct unit normal direction divided by its physical norm, up to $o(1)$ in the derivative. In local round coordinates this follows by writing the inverse-Gauss length as the coordinate displacement norm in the initial metric plus $O(|D|^2)$, where $D$ is the endpoint displacement. The sine interpolation of the minor arc gives derivative error $O(|D|)$ by differentiating its scaled speed. Along the displacement of $Q_2$ from $Q_0$, the common direction changes by $O(\theta_2/\theta_3)=o(1)$, so the integrated derivative error is $o(\theta_2)$. The short directions are transverse to the direct chord up to $o(1)$, hence the paired first variation from the two short displacements is $-F'(p)(\theta_1 b_1+\theta_2 b_2)+o(\theta_2)$. This estimate compares lengths directly and stays valid if $\theta_2$ is of cubic order in $\theta_3$.

Subtract the common direct length from each folded length. With $q=\theta_1/\theta_2\in[0,1]$, their difference, spectral minus native, divided by $\theta_2$ is
$$
q\{F(k\cos\phi)-F(k)-F'(p)k(\cos\phi-1)\}
+F(k\sin\phi)-F(0)-F'(p)k\sin\phi+o(1).
$$
The displayed function vanishes at zero and its derivative there is $-kF'(p)>0$, uniformly in $q$. The values at any sufficiently small fixed opposite rolls therefore have opposite signs for all sufficiently short spans. The exact length functions are continuous in the roll. A roll between those values gives equal total length, and the common fixed speed then gives equal travel time on the prescribed body paths. This construction uses movable spectral interior heights and keeps the normal Spin comparison and all prescribed normal overlaps.

### First logarithmic correction to the outer cut threshold

Let $\beta_*=85T^2\ell^2/(24M^2)$ and $\delta=\log\ell/\ell$. The choice $\beta=\beta_*$ leaves the outer arc of the cubic-middle branch too short. More generally, if $\beta/\beta_*=1+v\delta+o(\delta)$ with fixed $v$, the cuts exist for $v>56/255$ and the outer arc is too short for $v<56/255$.

For this range put the larger short leg in the middle. The first crossover formula gives $r\sim\beta/85$, so both $h$ and $\kappa$ equal $2\ell-2\log\ell+O(1)$. In this range the axial comparison at a root improves to
$$
X\left(3-\frac{\kappa}{4L}\right)
=\frac{\beta h^2}{4L(L+h)}(1+O(\ell^{-1})).
$$
Indeed each deficit is its length times its logarithm divided by $2M$, with relative error $O(\ell^{-1})$. The two entropy differences are $B(a,b)=a(h+O(1))/(2M)$ and $B(b,l)=m(\kappa+O(1))/(2M)$, since the cusp remainder and the product correction in each difference are bounded by a constant times the smaller interval. The exact clock excess has the same leading large-short to long term, with relative error $O(\ell^{-1})$. The smaller-short to long squared correlation is $O(\beta X)$. The initial correlations and the higher log-determinant terms are $o((X+P)/\ell)$ by the exponential smallness of $r$ and $\beta$. These bounds give the stated relative improvement.

The middle to long deficit comparison becomes
$$
\frac{\widetilde e_2}{\widetilde e_3^3}
=\frac{4M^2\beta}{T^2\ell^2}\,
\frac{h^2}{4\kappa(L+h)(3-\kappa/(4L))}(1+O(\ell^{-1})).
$$
The last fraction is $f(2-2\delta)+O(\ell^{-1})$ with $f(y)=y/[4(1+2y)(3-y/(4(1+y)))]$. Here $f(2)=3/85$ and $f'(2)/f(2)=28/255$. Thus the ratio equals $\tfrac12[1+(v-56/255)\delta+o(\delta)]$. The native ratio $m_{\rm N}(x)/e_{\rm N}(x)^3$ is $1/2+O(x)=1/2+o(\delta)$ by the analytic branch and $x=O(\sqrt{T\ell})$ on this scale. Comparison gives the cut criterion.

The next threshold coefficient uses the linear cusp constant. Write $d_0=-2c_0$, $K_*=85/(24M^2)$, and suppose
$$
\frac{\beta}{\beta_*}=1+\frac{56}{255}\delta+\frac{w}{\ell}+o(\ell^{-1}).
$$
The cuts exist for $w>w_*$ and the outer arc is too short for $w<w_*$, where
$$
w_*=\frac{28\log K_*+176\log85+566d_0}{255}-\frac9{17}.
$$
To retain errors $o(\ell^{-1})$ relative to the axial terms, replace the deficit logarithms by their exact linear-cusp shifts $\ell+d_0$, $L+d_0$, $L+h+d_0$. The entropy terms use $h+1+o(1)$ and $\kappa+1+o(1)$ because $(1-s)\log(1/(1-s))=s+O(s^2)$ for $s=\beta,r$. The cusp remainder, product correction and all other residual terms make exponentially small relative contributions. In particular the clock gain is $3r(\kappa+1)/(\ell+d_0)$ to the stated relative precision. The axial balance thus gives
$$
\frac{\widetilde e_2}{\widetilde e_3^3}
=\frac{4M^2\beta}{T^2(\ell+d_0)^2}\,
\frac{(h+1)^2}{4(\kappa+1)(L+h+d_0)
  \bigl(3-(\kappa+1)/(4(L+d_0))\bigr)}
\bigl(1+o(\ell^{-1})\bigr).
$$
Here $h=2\ell-2\log\ell-\log K_*+o(1)$ and $\kappa=h+\log85+o(1)$. Expanding the logarithm of the displayed ratio yields $-\log2+(w-w_*)/\ell+o(\ell^{-1})$. The error in the cubic native branch ratio is $O(\sqrt{T\ell})=o(\ell^{-1})$, giving the strict comparisons.

There is an exact threshold curve $\beta_{\rm cut}(T)$ in this critical range. To show uniqueness, use coordinates $\beta=T^2\ell^2 u$ and $r=\beta\rho$, with $u$ in a fixed compact interval about $K_*$ and $\rho$ in one about $1/85$. The normalized axial difference $2\log(z_{\rm RH}/z_{\rm right})/\beta$ converges in $C^1$ in these two coordinates to $(17/3)\rho-1/15$. The cut comparison $\widetilde e_2/\widetilde e_3^3-m_{\rm N}(x)/e_{\rm N}(x)^3$ converges in $C^1$ to $12M^2 u\rho-1/2$.

For the derivative estimates, each parameter derivative of $a,b,m$ is bounded by a constant times its own length and that of $l$ is $O(m)$. In the cusp remainder difference on two adjoining intervals $v,w$, the parameter derivative pairs $\partial v$ with $R'(v)-R'(v+w)$ and $\partial w$ with $R'(w)-R'(v+w)$. The bound on $R''$ makes both contributions $O(vw)$, as for the undifferentiated difference. The entropy formulas give the same leading terms under differentiation, since $\partial h$ and $\partial\kappa$ are bounded. For the separated smaller-short versus long residual, write the numerator difference as an integral of $\partial_v B(v,l)$ over $[b,m]$. On that interval the first derivative is $O(\ell)$, its $v$ derivative is $O(1/m)$, and its $l$ derivative is $O(1/T+\ell^2)$ by the cusp derivatives. Differentiating the integral, using an interval of integration of length one and the change of variables $v=b+ta$, keeps the bound $O(a\ell)$. The normalized remainder terms in the determinant consequently tend to zero with their first derivatives also after division by $\beta$. On the cut side, the analytic equations give $\partial x=O(x)$ by $m_{\rm N}'(x)\sim3x^5$ and $\partial\widetilde e_2=O(\widetilde e_2)$. Hence the derivatives of the native deficit ratio tend to zero. This proves both $C^1$ limits.

The axial equation therefore has a unique local root $\rho_T(u)$ with $\partial_u\rho_T=o(1)$. Along it the cut comparison is strictly increasing in $u$, with opposite signs on the two sides of $K_*$. At its unique zero the long cut reaches the full native outer endpoint. On the larger-$u$ side there is spare outer length and on the smaller side the branch is too short. The exact curve has $\beta_{\rm cut}(T)/\beta_* =1+(56/255)\delta+w_*/\ell+o(\ell^{-1})$ by the strict comparisons.

### Middle-leg time under the common endpoint registration

In the waist mount of the cut construction, the physical spectral middle leg is strictly longer for every spectral roll. At common fixed speed the spectral middle leg therefore takes more time even at equal total travel times. This holds for both crossover scales whenever the larger short interval is the middle one and the cuts exist.

Write $\Theta=\theta_2$ and $A=\theta_1$. The native middle endpoints have equal scalar height $x$ and $x\asymp\Theta^{1/3}$. By the sine formula its physical length is $\widetilde\theta_2[\mu(x)+O(x^2\Theta^2)]$, where $\widetilde\theta_2$ is the repaired middle angle. Along the spectral middle arc let $u(s)$ be the scalar height at unit normal speed. Its initial value differs from $x$ by $O(A)$ uniformly in the roll, because both first legs start at the same point and have comparable angles. Near the waist the physical speed satisfies
$$
\sqrt{\mu(u)^2+\nu(u)(u')^2}\ \ge\
\mu(x)+c(u')^2-C\{x|u-x|+|u-x|^2\}
$$
for fixed $c,C>0$. Here $|u'|\le1$ and $\mu'(u)=O(|u|)$. Use $|u(s)-x|\le O(A)+\int_0^s|u'|$ in the negative terms. Cauchy–Schwarz and the positive quadratic term absorb the integrals of $u'$ for small $\Theta$. The resulting spectral length lower bound is
$$
\Theta\,[\mu(x)-O(xA+A^2+x^2\Theta^2)] .
$$
On the comparable-short crossover $xA+A^2+x^2\Theta^2=o(X)$ by $r\asymp1/(\ell\log\ell)$. On the vanishing-split crossover use $A^2\asymp T\beta r(L+h)$, $\Theta^2\asymp TrL$, and $r/\beta\asymp\ell h^2/[\kappa L(L+h)]$. Then $xA/X$ is bounded by $T^{2/3}\beta^{1/6}$ times a polynomial in $\ell$ and $h$, which tends to zero. The ratios $A^2/X$ and $x^2\Theta^2/X$ tend to zero by the same bounds and exponential decay in $\ell$ and $\kappa$. Finally $\Theta-\widetilde\theta_2\sim\Theta X/2$. This uses $-\log\lambda\sim X$ and logarithmic derivative $1/2+O(\Theta^2)$ of the normal angle with respect to the leg clock. Subtracting the native length upper bound from the spectral lower bound leaves a strictly positive difference, uniformly in the roll.

### Induced right angles on the octahedral mounts

The cubic-middle cut has two round-right joins. In every octahedral mount of this branch lying in the regular belt, both joins have nonzero material inner product at sufficiently small scales. Cuts preserve the joining tangents, so it suffices to test the full outer arcs. The inverse-Gauss scales in the meridian and angular directions are unequal in the belt. At a round-right join its material inner product vanishes exactly when at least one of the two scalar height derivatives vanishes. [Gauss scales and right joins](appendix-a-arc-body-transport.md#ou-body-normal-right-join-transport)

Let $m=(m_0,m_x,m_y,m_z)$ be the scalar height row in the native tangent coordinates and $h_i$ the four heights. For an octahedral mount the row, up to sign, is a coordinate axis, a normalized sum or difference of two coordinate axes, or $(1,\pm1,\pm1,\pm1)/2$. Write $c_o,c_m$ for the outer and middle leg cosines. The derivative numerators at the two joins are
$$
c_o h_1-h_0,\quad h_2-c_mh_1,\quad c_mh_2-h_1,\quad h_3-c_o h_2 .
$$
The first numerator has leading order $x(m_x-m_y)$. If $m_x=m_y$ its next candidate is $-m_0x^2$. When both cancel, its cubic coefficient is $-(m_x+m_z)/2$. Cancellation of all these coefficients would require a row proportional to $(0,1,1,-1)$, which is absent from the list. At the last numerator the corresponding candidates are $-x(m_x+m_y)$, $m_0x^2$, and $(m_x-m_z)x^3/2$. Full cancellation would require $(0,1,-1,1)$, also absent. These coefficients use $z\sim -x^3/2$ and $1-c_o\sim x^2$.

The middle pair of numerators have the common difference term $h_2-h_1=-2(m_y y+m_z z)$, and their remaining terms are $(1-c_m)h_1$ and $-(1-c_m)h_2$. If $m_z\ne0$ their first nonzero order is cubic. If $m_z=0$ and $m_y\ne0$ it is quintic. With both zero, the two heights agree and are nonzero for small $x$, so the remaining terms are nonzero. Thus neither join has a vanishing height derivative. The finite row list makes this exclusion uniform over the admissible mounts.

### A continuous mount with two induced right joins

Write $s=\sqrt{1-x^2-y^2-z^2}$ for the common scalar coordinate of the full cubic-middle native vertices. Take the scalar observation row $(-x,s,0,0)/\sqrt{s^2+x^2}$ in those coordinates. Its pairing with both middle vertices $(s,x,y,z)$ and $(s,x,-y,-z)$ is zero. Their entire minor arc therefore lies on the waist. The full normal product Gram is preserved by this continuous mounting, and both cut joins are now right in the body metric because the middle height derivative vanishes at each end. The new row tends to the first imaginary axis. Consequently the limiting height slopes $(k,0,p)$ and the roll argument for exact total body length remain valid. This gives two induced right joins on the repaired path together with a common signed endpoint registration, equal total inverse-Gauss length and the strict normal Spin gap. The earlier finite-row calculation applies to the octahedral mounts.

The spectral path in this registration cannot also have two induced right joins. More generally let $H$ and $p$ denote the limiting initial height and limiting height slope of the direct normal chord in a compact regular belt. Let $\mathcal C_1,\mathcal C_2$ be the positive magnitudes of the two negative spectral normal tangent products at the joins. For adjacent intervals $a,b,l$ these are $B(a,b)/(s_a s_b)$ and $B(b,l)/(s_b s_l)$. Denote the four signed spectral height slopes at the joins by $b_1,b_2^+,b_2^-,b_3$, with the middle superscripts referring to the two ends of the same forward arc. If both material products vanish, then
$$
\nu(h_1)b_1 b_2^+=\mu(h_1)^2\mathcal C_1,\qquad
\nu(h_2)b_2^- b_3=\mu(h_2)^2\mathcal C_2 .
$$
The second equation implies $|b_2^-|\gtrsim\mathcal C_2$. Along the middle arc its height derivative changes by $O(\theta_2)$ since $u''=-u$ at unit normal speed. Here $\theta_2/\mathcal C_2=O(\sqrt T\,L\sqrt\ell/\kappa)=o(1)$, so $b_2^+/b_2^-\to1$. The two metric coefficients agree to leading order because the stations coalesce within the belt. Dividing the equations gives $|b_3|=(1+o(1))|b_1|\mathcal C_2/\mathcal C_1$. The long direction tends to the direct direction and the first short direction is transverse, so $b_3\to p$ and $\limsup |b_1|\le\sqrt{1-H^2-p^2}$.

On the comparable-short crossover $\mathcal C_2/\mathcal C_1\to0$, so a spectral double body-right mount must have $p=0$. For the vanishing split, on a subsequence with $\kappa/L\to b$, the determinant balance gives $\mathcal C_2^2/\mathcal C_1^2\to b/(12-b)$. Thus simultaneous spectral body rightness implies $p^2\le(1-H^2)b/12$. The continuous mount constructed above has $H=0$ and $p=-1/\sqrt2$ and violates either condition.

### Both paths with two induced right joins

On the comparable-short crossover there is another continuous mounting in which both paths have two induced right joins and the same total body length. The needed split satisfies
$$
\frac{1/2-\beta}{\sqrt r}\longrightarrow 1+\frac3{\sqrt2}.
$$
The totals refer to the specified inverse-Gauss minor arcs with common signed endpoints. The mount preserves the full normal clock. Along the prescribed body arcs the tangent planes are the orthogonal complements of the same normal paths, so ambient projection gives exactly the same transport as on the round normal paths. Their principal body rotation angles therefore differ by the positive crossover gap. [Actual normal connection](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

For $\beta$ close to $1/2$, choose $r=r(T,\beta)$ as the axial root. This choice is continuous. In fact, for $r=\sigma/(\ell\log\ell)$ in a compact positive $\sigma$ interval about $A_{1/2}/3$, the normalized axial difference $\ell^2\,2\log(z_{\rm RH}/z_{\rm right})$ converges in $C^1$ in $(\sigma,\beta)$ to $3\sigma-A_\beta$. To differentiate the residual estimates, note that the derivatives of $a,b$ are bounded by their lengths and that of the long interval by $O(m)$. The cusp remainder difference has derivative $O(ab)$ by the difference of its first derivatives, as in the critical-range calculation above. For a separated short-to-long covariance, integrate $\partial_u B(u,l)$ over an adjoining short-length interval and differentiate after scaling to the unit interval. The lower end $u=b$ is comparable to $m$, so the derivative bounds are $O(\kappa)$, $O(1/m)$, and $O(1/T+\ell L)$ for the integrand and its derivatives in $u,l$. They preserve the earlier residual orders with first derivatives. The entropy and short-short determinant factors give the displayed $C^1$ limit. Its positive $\sigma$ derivative gives the unique local axial root for each such $\beta$.

Realize both normal Grams with the same signed endpoints $P_0,P_3$ and fix their oriented direct tangent $n$ at $P_0$. The repaired product Gram comes from the cubic-middle cut. Choose a unit height axis in the orthogonal complement of its two middle vertices so its middle arc lies on the waist. The projection of $n$ onto this two-dimensional plane has length tending to one. Parametrize the height axis by its projection $p$ onto $n$, on the branch with limiting first repaired slope $-1$ at $p=0$. This branch exists because the direction in the plane perpendicular to $n$ approaches the first repaired short direction up to sign. For the spectral path use a roll $\phi$ about the endpoints with limiting middle slope $+1$ at $(p,\phi)=(0,0)$.

On fixed small neighborhoods, the spectral slopes of the first, middle and third arcs tend in $C^1$ in $(\phi,p)$ to $\sqrt{1-p^2}\sin\phi$, $\sqrt{1-p^2}\cos\phi$ and $p$. The limiting orthonormality and transversality follow from the residual Gram and the dominance of the long chord. The height axis varies smoothly in $p$ in its two-plane, while the projected spectral transverse directions rotate by $\phi$ exactly. The two body-right equations, after dividing by the positive angular coefficients of the height products, tend in $C^1$ to
$$
 (1-p^2)\sin\phi\cos\phi=0,\qquad p\sqrt{1-p^2}\cos\phi=0.
$$
Their Jacobian at $(0,0)$ is the identity. Hence for every small $T$ and nearby $\beta$ there is a continuous branch of solutions, tending to $(0,0)$. The actual spectral middle slope tends to $+1$ on this branch. The two exact body-right equations give first and long slopes of orders $O(\mathcal C_1)$ and $O(\mathcal C_2)$, respectively. The repaired joins are both body-right by the zero middle height.

Let $\mu=\mu(0)$, $\nu=\nu(0)$, and $\lambda_{\rm m}=1/\sqrt2$. All heights are $O(\theta_3)$ because the repaired middle is on the waist and the endpoints are shared. A body leg of angle $\theta_i$ and normalized height chord $b_i$ has length $\theta_i F(b_i)+O(\theta_i\theta_3^2)$. This follows from the even coefficients $\mu(u),\nu(u)$ near zero and sine interpolation of the height. The spectral lengths therefore sum to
$$
\lambda_{\rm m}\theta_2+\mu(\theta_1+\theta_3)+o(\theta_3 r).
$$
Indeed $\mathcal C_1=O(1/\ell)$, $\mathcal C_2=O(\sqrt r\,\kappa/\ell)$, and the spectral slopes have squared norm $1+O(\mathcal C_1^2+\mathcal C_2^2+\theta_3^2)$ by the normalized chord Gram. In this norm estimate the off-diagonal short correlations multiply the small outer slopes. The resulting speed errors are bounded by $O(\theta_2\mathcal C_1^2+\theta_3\mathcal C_2^2+\theta_3^3)=o(\theta_3 r)$.

Using signed endpoint height equality and $\widetilde b_1\to-1,\widetilde b_2=0$, the repaired long height slope is $\widetilde b_3=(\theta_1+\theta_2)/\theta_3+o(\sqrt r)=\sqrt{2r}(1+o(1))$ as $\beta\to1/2$. Here the spectral long slope is $o(\sqrt r)$ and all repaired angles equal their spectral angles up to relative $O(X)=o(r)$. The product Gram gives $\widetilde b_1^2+\widetilde b_3^2=1+O(\theta_3^2)$, so the repaired first speed differs from $\lambda_{\rm m}$ by $O(r)$. The repaired long speed is $\mu+(\nu/\mu)r+o(r)$. Thus the spectral total minus the repaired one is
$$
(\lambda_{\rm m}-\mu)(\theta_2-\theta_1)-(\nu/\mu)\theta_3 r+o(\theta_3 r).
$$
Set $1/2-\beta=\xi\sqrt{r(T,1/2)}$ for a fixed bounded $\xi\ge0$. The axial root varies with $r(T,\beta)/r(T,1/2)\to1$, and differentiating the individual cusp angles at fixed $r$ gives $(\theta_2-\theta_1)/(\theta_3 r)\to\sqrt2\,\xi$. The normalized body difference tends to $\sqrt2(\lambda_{\rm m}-\mu)\xi-\nu/\mu$. It is negative at zero and positive above $(\lambda_{\rm m}+\mu)/(\sqrt2\mu)=1+3/\sqrt2$. Continuity yields an exact matched length, and the uniform expansion gives the asserted split. The common fixed speed gives equal total travel time.

On this branch the middle body lengths differ by $(\lambda_{\rm m}-\mu)\theta_2+o(\theta_2)$, with the spectral middle longer. The leading short-leg time differences cancel in the completed total, with the longer leg supplying the correction of order $\theta_3r$.
