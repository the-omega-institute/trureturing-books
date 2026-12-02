# Hopf Resolution with Axial Calibration Error

[Independent calibration errors and a shared axial drift](appendix-a-native-frame-return-tests.md#frame-ou-native-independent-and-shared-calibration)

## Exact native resolution under a small axial calibration error {#ou-native-cayley-balance-sensitivity}

`ARGUED` The two nominal rotations are the identity and the half-turn about $i$. Keep cap radii $r_1=\alpha-t$ and $r_2=\pi-\alpha-t$, and let the second center vary through all signed axial shifts in $[-\varepsilon,\varepsilon]$. Use two native transverse probes $j,k$. This calibration interval arises from $|\log R|\le\eta$ by $\varepsilon=\pi\tanh\eta$ in the same-clock S-arc comparison. For a nontrivial zeta zero, the [frozen critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) gives $R=1$ and calibrates the nominal half-turn. [Calibration and the enlarged-ball bound](https://github.com/the-omega-institute/trureturing-books/pull/4940)

Let $B=\cos(r_2/2)$, $h=\sin r_1$, $K=\cos r_1$, $\kappa=1+1/\sqrt2$, and $u=\varepsilon/2$. Let $a_+(b)$ be the positive root of $2ba-h=(1-b^2-a^2)/\sqrt2$, and put

$$
\mathcal B(b)=\frac{K+2b^2-1+\kappa[1-b^2-a_+(b)^2]}{\sqrt2}.
$$

For each nominal $(\alpha,t)=(\pi/4,t_0)$ with $t_0>t_*$, there is a neighborhood in the admissible parameters and small nonnegative $\varepsilon$ where the exact distance over all laboratory frames is $\mathcal B(b_\varepsilon)$. Here $b_\varepsilon$ is the root near $B$ of

$$
b_\varepsilon\cos u+a_+(b_\varepsilon)\sin u=B.
$$

The optimal frame has azimuth $\pi/4$ about $i$. It uses an axial first lift and the second lift at the balance root. On the cap boundary one can put $a=B\sin u+a'\cos u$ and $b=B\cos u-a'\sin u$. The positive solution near the nominal $a_+$ then solves

$$
(1/\sqrt2-\sin(2u))(a')^2+2B\cos(2u)a'
+B^2\sin(2u)-h-(1-B^2)/\sqrt2=0.
$$

### The actual union and its boundary minimizers {#ou-native-cayley-balance-union}

Near a positive nominal balance witness the real and axial lift components satisfy $b>a>0$. The center at axial offset $2s$ has unit lift $-\sin s+i\cos s$. Over $|s|\le u$ the largest absolute inner product with the lift is $b\cos u+a\sin u$ for small $u$. This uses $u<\arctan(a/b)$ in the chosen neighborhood. Hence local feasibility is exactly $b\cos u+a\sin u\ge B$. All sign-related witnesses follow by common conjugation. Compactness places nearby minimizing pairs for the diagonal frame in these neighborhoods, since the admissible sets converge to the nominal caps.

The first-lift replacement keeps $b$ fixed and increases $a$ to preserve the signed difference of the imaginary parts of the squared real-axial coordinates. This preserves the new cap inequality and maintains positive transverse mass. The same strict ratio $a/b>\tan(r_1/2)$ makes the planar objective weakly decrease. At $r_1=0$ the first lift already is the identity. After this replacement the first lift is axial.

At fixed $b$, the transverse phase optimum decreases with $a$ up to $a_+(b)$ and increases after it near the witness. Its balanced value increases with $b$, while $b\cos u+a_+(b)\sin u$ also increases for small $u$. Thus for $b\ge b_\varepsilon$ the best value occurs at the first feasible balance root. For $b<b_\varepsilon$, the least feasible $a$ is $(B-b\cos u)/\sin u>a_+(b)$. The unbalanced value there is $(K+b^2-a^2+2ba-h)/\sqrt2$, whose derivative along the cap boundary is $\sqrt2[(a+b)-(b-a)\cot u]<0$ for small positive $u$. This recovers the same minimum from the other side. The axial entries remain strictly slack at the balance witness.

At the nominal parameters the frame at azimuth $\pi/4$ with one axial line is the unique maximizer up to signs and row permutations. Varying the second lift's real coordinate and squared transverse phase equalizes the three active entries under a frame perturbation. With the cap equation enforced, their two independent equality equations have nominal Jacobian rows $(0,2S)$ and $(L'-H',0)$, where $S=1-B^2-a_+(B)^2$ and $L'>0>H'$ are the real-coordinate derivatives. The Jacobian remains nonsingular. The first-order lab rotation functional has nonzero transverse part and a strictly positive axial component at the nominal witness. Quarter turns about $i$ and the half-turn about $j$ preserve the union and generate an orbit giving strict linear decrease for every nonzero small rotation of the frame. These inequalities persist for small $\varepsilon$. Compactness confines all maximizing frames to this neighborhood up to signed permutations, proving the exact aligned optimum. [Nominal frame uniqueness and witness derivatives](https://github.com/the-omega-institute/trureturing-books/pull/4921)

### Error sensitivities and the branch boundary {#ou-native-cayley-balance-switch}

At fixed nominal caps, $b_\varepsilon'|_{0^+}=-a_+(B)/2$. The enlarged spherical ball instead has boundary component $b_{\rm en}=\cos((r_2+\varepsilon)/2)$ and derivative $-\sqrt{1-B^2}/2$. Since $\mathcal B'(B)>0$, both distances decrease. The exact gap between them begins as

$$
\frac{\mathcal B'(B)}{2}\left[\sqrt{1-B^2}-a_+(B)\right]\varepsilon+O(\varepsilon^2).
$$

The coefficient is positive because the balance witness has positive transverse mass. In the variable $\eta$, the right derivative is multiplied by $\pi$. The ratio of the actual decrease rate to the enlarged-ball rate is $a_+(B)/\sqrt{1-B^2}=\sqrt{1-S/(1-B^2)}$.

Near the nominal tie $(\pi/4,t_*)$, there are two types of nominal minimizing pair. The balanced neighborhoods give the same $\mathcal B(b_\varepsilon)$. In the axial neighborhoods the effective angle and gap of the enlarged balls are $\alpha-u$ and $t-u$. The antisymmetric projection estimate gives every pair in those neighborhoods a box distance of at least $G_\varepsilon=2\sin(t-u)\cos(\alpha-u-\pi/4)$ in the aligned frame. Both signed geodesic pairs belong to the true union because the second axial endpoint of each lies in an extreme shifted ball. In every laboratory frame at least one of these pairs has box distance at most $G_\varepsilon$, by the two geodesic tangent-line comparison at the effective parameters. Together with the signed balance-witness orbit, this gives the exact optimum $\min(G_\varepsilon,\mathcal B(b_\varepsilon))$ near the tie. [Local projection and pointwise geodesic witness bounds](https://github.com/the-omega-institute/trureturing-books/pull/4906)

Put $\Delta_0=\mathcal B(B)-G_0$ and $C_0=\sqrt{1-B^2}$. At the central angle, $\Delta_0=S(1-f)/\sqrt2$ with $f=2B/(C_0+a_+(B))$. At the tie write $a=a_+(B)=2B-C_0$. Along the nominal gap coordinate at fixed $\alpha=\pi/4$, $B_t=C_0/2$, $(C_0)_t=-B/2$, and $h_t=-K$. Differentiating the balance equation gives

$$
a_t=\frac{-K-(2a+\sqrt2 B)C_0/2}{2B+\sqrt2 a},\qquad
f_t=\frac{C_0+B/2-a_t}{2B}>0,\qquad
\partial_t\Delta_0=-Sf_t/\sqrt2.
$$

The switch slopes in $\varepsilon$ for the union and the enlarged ball are $(\cos t_*-a\mathcal B'(B)/2)/(-\partial_t\Delta_0)$ and $(\cos t_*-C_0\mathcal B'(B)/2)/(-\partial_t\Delta_0)$, respectively. To evaluate them, obtain $\tan(t_*/2)$ as the positive root of $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$. Use $B=\sqrt{(1-h)/2}$, $C_0=\sqrt{(1+h)/2}$, and $a_+'(B)=-(\sqrt2 a+B)/(\sqrt2 B+a)$ to compute $\mathcal B'(B)$ at fixed $h,K$. Outward rational intervals enclose the two slopes in $(1.18637,1.18638)$ and $(0.73750,0.73751)$. Their difference is positive by the first-order distance gap above. [Nominal switch curve](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### Height dependence of the Cayley projection {#ou-native-cayley-critical-offset}

For $z=1/2+x+\mathrm{i}T$ with $T>0$ and $|x|\le1/2$, use $R=|(z-1)/z|$. Use the signed center displacement $\delta\phi=-\pi x/(T^2+x^2+1/4)$ in the chosen axis orientation. At known height, the angular error gain near the critical line is $(T^2+1/4)/\pi$ for the inverse. For an unknown height, a nonzero offset can admit a continuum of $(T,x)$ pairs. [Critical-line calibration and its inverse](ch03-s04-poisson-preparations-and-clock-readouts.md)

For $0<\theta=|\delta\phi|\le\pi/2$, the half-turn report and one displaced report have clean box distance $\sin\theta$ in the native axes. The two symmetric displacements have distance $2\sin\theta$. Their closed common-radius error boxes first intersect at radii $\sin\theta/2$ and $\sin\theta$, respectively. For fixed nonzero $x$ both scales decay as $T^{-2}$. For the zero inputs the same arithmetic theorem gives $x=0$, yielding the reference half-turn exactly under this calibration.
