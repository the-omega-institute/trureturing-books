# Three-Clock Cycles, Prime Diagonals, and Equal-Clock Reunions

<a id="mirror-two-delay-prime-noncancellation"></a>

**Can the unshifted response cancel exactly at an interior prime-power crossing?** `ARGUED` For the shared, width-one law and nonparallel axes let $u=\log n$, $|v|=\log m$ in the [mixed square](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals), with $n=p^a$ and $m=q^b$ prime powers. Positive $s,t$ imply $u>|v|$, hence $n>m$. The two atom strengths are distinct. For $p=q$ this follows from the strict decrease of $\log p/\sqrt{p^a}$ in $a$. For distinct primes, equality would give $\alpha=\log p/\log q=\sqrt{p^a/q^b}$. The logarithm ratio is irrational by unique prime factorization. The square root would make it algebraic, so the Gelfond–Schneider theorem would make $q^\alpha$ transcendental, whereas $q^\alpha=p$. Thus the signed population limit $J(u)-J(v)$ is nonzero at every such crossing. [Schneider, *Transzendenz von Potenzen*](https://doi.org/10.1515/crll.1935.172.65)

There is no positive uniform gap for this exact distinction. With $n=2^{a+1}$ and $m=2^a$ the limit equals $(1/\sqrt2-1)\log2/(Z\sqrt{2^a})$, which tends to zero. With a bounded catalogue of possible prime powers, evaluating the finite list of differences by refining logarithm and square-root intervals terminates with a positive separation for each pair. In addition to that population separation, the four-corner measurement has a finite-step and a probability-estimation error.

<a id="mirror-two-delay-neighbor-prime-resolution"></a>

**How close can two known prime-power locations be when only a finite zero catalogue is measured?** `ARGUED` Use the four-corner reading $B_h$ with $K=\sin^2\beta>0$, a common signed zero on both legs, and width-one pair weights $2/(1+\gamma^2)$. Keep a fixed prefix ending at height $H$, having mass $Z_H$ and normalized cosine mean $M_H$. Calibrate both $Z_H$ and the center difference $M_H(u)-M_H(v)$ from the same catalogue. Let $u=s+t$, $v=s-t>h>0$ and $u-v>h$, so that all four physical delays stay positive. Define
$$
 W_h(y)=\sinh\big((h-|y|)_+\big),\qquad
 I_h(x)=\int_{-h}^h W_h(y)\left(2\cosh((x+y)/2)-\frac{e^{-(x+y)/2}}{1-e^{-2(x+y)}}\right)\,dy.
$$
The corrected reading is
$$
 T_H(u,v)=
 \frac{Z_H\{4B_h/K-2(\cosh h-1)(M_H(u)-M_H(v))\}+I_h(u)-I_h(v)}{\sinh h}.
$$
The [@thm-ou-ch03-imported-rh] places every nontrivial zeta zero on the critical line. Including all signed ordinates with multiplicity, integrating the explicit formula against $W_h$ gives $T_\infty=\sum_{m\ge2}a_m[W_h(\log m-u)-W_h(\log m-v)]/\sinh h$ with $a_m=\Lambda(m)/\sqrt m$. Thus the archimedean background is removed at finite width. A bound $U_H\ge Z-Z_H$ on the unobserved mass gives
$$
 |T_H-T_\infty|\le\frac{4(1+\cosh h)U_H}{\sinh h}.
$$
Indeed each unnormalized omitted cosine sum is bounded by $U_H$, and the weights $1,-2\cosh h,1$ occur at each of the two diagonal centers. Using unnormalized sums avoids any assumption about the average phase of missing ordinates. [Calibrated mixed square](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-inverse-leg-prime-diagonals) · [Finite-width explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Choose the reference band $[v-h,v+h]$ free of prime powers in log coordinates. Center two measurements at $x_1=\log n_1$, $x_2=\log n_2$, distance $d>0$ apart, and require the union of their bands to contain only those two candidate locations. Their full responses are $a_1+\rho a_2,\rho a_1+a_2$, where $a_i=a_{n_i}$ and $\rho=W_h(d)/\sinh h$. The inverse has maximum row sum $1/(1-\rho)$. If each raw Bell probability has absolute error at most $\epsilon$, four probabilities per corner and four corners give an additional error at most $64Z_H\epsilon/(K\sinh h)$ per corrected reading. Hence each inferred strength has error at most
$$
 E=\frac{4(1+\cosh h)U_H+64Z_H\epsilon/K}{\sinh h\,(1-\rho)}
$$
with exactly calibrated delays, center differences and background integrals. Add any independently bounded errors in the two corrected readings before applying the inverse row sum. To distinguish zero from a strength at least $a_{\min}$ at a known site, $2E<a_{\min}$ suffices. When $0<d<h$, the denominator is $\sinh h-\sinh(h-d)$, asymptotic to $d\cosh h$ as $d\downarrow0$ at fixed $h$. This quantifies the loss of precision for overlapping bands.

<a id="mirror-two-delay-primes-thirty-one-thirty-two"></a>

**Can the finite catalogue distinguish the adjacent signals from $31$ and $32=2^5$?** `CERT` Use the [two-window estimator](#mirror-two-delay-neighbor-prime-resolution) with perpendicular axes, reference $v=0.5$, half-width $h=0.05$, measurement centers $x_1=\log31$, $x_2=\log32$, and absolute error at most $10^{-5}$ in each raw Bell probability. The windows overlap because $\log(32/31)<h$. The neighboring prime powers outside their union are $29$ and $37$, and the reference band is empty. Here $0.36489<\rho<0.36490$, so each window includes over one third of the other atom's strength. The [@thm-ou-ch03-imported-rh] identifies the full signed-ordinate spectrum in the explicit-formula and tail comparison. The two full-spectrum strengths are respectively $\log31/\sqrt{31}>0.61676$ and $\log2/\sqrt{32}>0.12253$.

| Retained positive ordinates, with their conjugates | Upper bound on omitted mass | Bound $E$ per inferred strength |
|---:|---:|---:|
| $10142$ | $0.000270596$ | $0.06911$ |
| $100000$ | $0.000048200$ | $0.01308$ |

Use the tabulated heights with radius $3\cdot10^{-9}$, sum their pair weights with outward rounding, and take $U_H=0.04614-\inf Z_H$. The last positive heights are approximately $9998.85$ and $74920.83$. To check the direct finite-catalogue prediction, put $C_H(x)=2\sum_{\gamma>0}^{H}w_\gamma(\cos(h\gamma)-\cosh h)\cos(x\gamma)$ with $w_\gamma=2/(1+\gamma^2)$. At each center evaluate $(C_H(x)-C_H(v)+I_h(x)-I_h(v))/\sinh h$ and invert the two-by-two matrix. Bound each background integral by dividing $[-h,h]$ into 512 equal closed cells, enclosing its integrand on each and summing the cell widths times these enclosures. For the $100000$-pair prefix the resulting zero-noise strengths lie in $(0.61462,0.61868)$ and $(0.12051,0.12459)$. For measured $B_i$ use the matrix $A$ with diagonal entries one and off-diagonal entries $\rho$. Calibrate its inverted additive offset by taking the midpoint of each component of $A^{-1}(I_h(x_i)-I_h(v)-2(\cosh h-1)(F_i-F_v))_i/\sinh h$, where $F_i=\sum_{0<\gamma\le H}w_\gamma\cos(x_i\gamma)$ and $F_v$ uses $v$. The same 512-cell interval calculation gives radius below $0.002034$ per component. For the measured part use the midpoint of $Z_H$ in $4Z_H A^{-1}(B_i)_i/\sinh h$. Its resulting calibration error is below $4.4\cdot10^{-9}$, since $|B_i|\le4+16\epsilon$. Together with $E$, total uncertainty is below $0.0152$. Within this calibrated two-site response model, a threshold of $0.061$ separates an empty site from either stated strength. [Odlyzko's zero table and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Complete Poisson mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="mirror-two-delay-common-reference-height"></a>

**Can a shared reference lower the required cutoff?** `ARGUED` Both [overlapping windows](#mirror-two-delay-neighbor-prime-resolution) subtract the same reference $v$. Write the omitted spectral contributions at the two centers and at $v$ as $e_1,e_2,e_v$, each of magnitude at most $C=2(1+\cosh h)U_H/\sinh h$. The first reconstructed strength has tail error $(e_1-\rho e_2-(1-\rho)e_v)/(1-\rho^2)$, and the other interchanges the two centers. The sum of the three absolute numerator coefficients is two. Keeping the original allowance for the separately measured raw probabilities gives the sharper per-strength bound
$$
 E_{\rm ref}=\frac{4(1+\cosh h)U_H}{\sinh h(1-\rho^2)}
             +\frac{64Z_H\epsilon}{K\sinh h(1-\rho)}.
$$
The tail term gains a factor $1/(1+\rho)$ compared with treating both reference subtractions as separately variable.

`CERT` With the [settings for $31$ and $32$](#mirror-two-delay-primes-thirty-one-thirty-two), take $U_H=0.04614-Z_H$. The displayed bound decreases strictly with $Z_H$. Substitution gives an affine function with negative slope. Using radius $3\cdot10^{-9}$ for each listed height, the bounds for the first $7877$ and $7878$ pairs lie respectively in $(0.06126878,0.06126880)$ and $(0.06126307,0.06126309)$. Half the smaller strength is $\log2/(2\sqrt{32})\in(0.06126613,0.06126614)$. Thus $7878$ pairs, ending at height approximately $8041.48509$, are the first prefix to satisfy this particular sufficient inequality with exact background and center calibration. The margin there is about $0.000003$. At $10142$ pairs the bound is below $0.050880$, allowing a further $0.01038$ of per-strength calibration error while staying below half the smaller strength. The underlying zero locations and the two mixed-square windows are identical in these comparisons.

<a id="mirror-three-clock-intensity-inverse"></a>

**Which populations survive a return-intensity measurement?** In the [three rational clock model](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes) let $a,b,c$ be the probabilities assigned to clocks $3/5,4/5,1$ in that order. Write $x=\theta/5$. Removing the common phase gives $I(x)=|a+b e^{ix}+c e^{2ix}|^2$. Two settings suffice to list every ordered distribution compatible with the **entire curve**. Put $L=I(\pi),\,H=I(\pi/2)$ and compute

$$
b'=\frac{1\pm\sqrt L}{2},\qquad K=\frac{1+L-2H}{8}.
$$

`ARGUED` The two readings give $L=(1-2b)^2$ and $H=(a-c)^2+b^2$, so $K=ac$. Keep each candidate satisfying $0\le b'\le1,\ K\ge0,\ (1-b')^2\ge4K$. The two roots of $z^2-(1-b')z+K$ are the endpoint weights. Include both orders and remove duplicate triples. Every resulting distribution gives the same curve because its first two cosine coefficients are $2b'(1-b')$ and $2K$, and $I(0)=1$ fixes the constant. There are at most four ordered solutions. Starting from an actual triple $(a,b,c)$, a different middle weight exists precisely when $b\ne1/2$ and $b^2\ge4ac$. The example with numerators $(1,5,6)$ and $(3,7,2)$ over the common denominator $12$, together with the two endpoint reversals, exhausts all four solutions.

<a id="mirror-three-clock-mean-and-fringe"></a>

**Does the reunion fringe reveal the mean elapsed time?** `MODEL` Give the common master beat of the [three rational arcs](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes) unit duration. Additionally prescribe that the clock in each arm runs at its constant rate $q_j$ throughout the beat. Sampling the path labels then gives mean accumulated reading $\mu=\sum_jp_jq_j$. Twice differentiating the unreferenced return curve $P(\theta)=|\sum_jp_j e^{i\theta q_j}|^2$ reveals the variance through its curvature at the origin, $P''(0)=-2\operatorname{Var}(q)$.

`ARGUED` Take the [four populations compatible with one curve](#mirror-three-clock-intensity-inverse) in the order with numerators $(1,5,6),(6,5,1),(3,7,2),(2,7,3)$ over the denominator $12$. Each has clock variance $59/3600$, while the four mean readings are $53/60,43/60,47/60,49/60$. At the referenced phase setting $\theta=5\pi/2$, the three sines are $-1,0,1$. The imaginary amplitude reads $D=c-a$ directly. With the quadrature convention whose bright probability is $P_Y=(1+\operatorname{Im}A)/2$, the mean is $\mu=(4+D)/5=(3+2P_Y)/5$. If the intensity readings have also supplied $K=ac$, then $a+c=\sqrt{D^2+4K}$. Combining this with $D=c-a$ and normalization recovers the unique population, including on the boundary of the probability triangle. A physical interpretation as proper time requires a prescribed coupling of a co-moving clock to the arc.

<a id="mirror-three-clock-cycle-inverse"></a>

**Can the observer recover the three weights from evolved states at the endpoint?** `MODEL` Use the [three-arc return experiment](ch03-s04-s08-s01-spectral-loops-and-gate-order.md#mirror-three-rational-clock-fringes) with known rates $q=(3/5,4/5,1)$ and path populations $(a,b,c)$. Prepare three pure states $|\psi_0\rangle,|\psi_s\rangle,|\psi_{2s}\rangle$ in a common path basis. In $|\psi_t\rangle$ arm $j$ gains phase $tq_j$ relative to the preparation. Measure the oriented cyclic permutation $V:|u,v,w\rangle\mapsto|v,w,u\rangle$ on the copies. Recording its three eigenvalues gives the complex mean

$$
B(s)=\langle\psi_0|\psi_s\rangle\langle\psi_s|\psi_{2s}\rangle\langle\psi_{2s}|\psi_0\rangle
=A(s)^2\overline{A(2s)} .
$$

The experiment uses ordinary evolution for the indicated durations and a joint readout. An overall phase on any one state cancels in the cyclic product.

`ARGUED` Set $z=e^{is/5}$ and $F(z)=a+bz+cz^2$. The result $B=F(z)^2 F(z^{-2})$ is a Laurent polynomial with exponents from $-4$ to $4$. Its extreme coefficients are $h_4=c^2a,\ h_{-4}=a^2c$. Measure $s_j=10\pi j/9$ for $j=1,2,3,4$. The relations $B(0)=1$ and $B(s_{9-j})=\overline{B(s_j)}$ supply all nine values at ninth roots of unity. Discrete Fourier inversion gives both coefficients. If $ac>0$, put $K=(h_4 h_{-4})^{1/3}=ac$. Then $a=h_{-4}/K,\ c=h_4/K,\ b=1-a-c$. The relative phase in the three-state measurement therefore resolves the populations even when the [full two-state return intensity](#mirror-three-clock-intensity-inverse) has several solutions.

Allowing an endpoint weight to vanish produces an explicit ambiguity in these measurements. Moving $(r,1-r,0)$ to $(0,r,1-r)$ raises every occupied rate by $1/5$, multiplying the amplitude by $e^{is/5}$. All two-state returns and all the above three-state cycle readings agree, while the mean clock rate rises by $1/5$. This translation can be resolved by a labelled path reading or an independent absolute phase reference.

<a id="mirror-three-clock-spectral-cycle"></a>

**What can three arc states reveal at reunion when they share one zero clock?** `MODEL` In the [oriented three-state cycle](#mirror-three-clock-cycle-inverse), draw one zero ordinate $\gamma$ from an even law on each trial and multiply all three durations $0,s,2s$ by this same $\gamma$. Draw afresh between trials. Set $M(t)=\mathbb E\cos(\gamma t)$ and $x=s/5$. Compare the arc populations $p=(1,5,6)/12$ and $w=(3,7,2)/12$. Their two-state return probabilities agree at every $\gamma$. The difference of their mean oriented cycle readings $\Delta=\mathbb E(B_p-B_w)$ is real and satisfies

$$
144\Delta=-5+4M(x)+4M(2x)-4M(3x)+M(4x).
$$

`ARGUED` Write $F(z)=a+bz+cz^2$. Pair the coefficients at exponents $k$ and $-k$ in $F(z)^2F(z^{-2})$. After subtracting the two preparations, the coefficients at harmonics $k=0,1,2,3,4$ have numerators $-5,4,4,-4,1$ over $144$. A single signed zero pair gives $\Delta=-1/18$ at $|\gamma|x=\pi/2$. For any bounded zero cutoff, the zeroth, second and fourth moments of these normalized coefficients vanish and the sixth moment is $10$. Expanding the cosines gives $\Delta=-\mathbb E(\gamma^6)x^6/72+O(x^8)$.

For the centered width-one full spectrum using the book's classical RH input, the [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$ with total normalizing mass $Z$. The first moment of the harmonic coefficients is $1/36$. Thus the full-spectrum signal starts as $\Delta=|x|\log|x|/(72Z)+O(|x|)$. Its first positive prime corner is at $x=(\log 2)/4$. Only $M(4x)$ reaches the first prime power there. The right derivative minus the left derivative of $\Delta$ in $x$ is $\log 2/(36Z\sqrt2)$, with an additional factor of one fifth for the instrumental duration $s$. Sharing the ordinate is a preparation condition. Under that condition the cycle reading compares two specified populations of paths.

<a id="mirror-orthogonal-boost-clock-and-frame"></a>

**Do two perpendicular transformations agree with one direct transformation at a common final velocity?** `MODEL` Give the [rational arc clock rate](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) its flat $2+1$ dimensional spacetime interpretation with light speed one. Set $\nu=\tanh(\eta/2)$. The velocity is $2\nu/(1+\nu^2)=\tanh\eta$, and the clock rate is $q=(1-\nu^2)/(1+\nu^2)=1/\cosh\eta$. Apply active positive boosts along calibrated laboratory axes $x,y$, with rapidities $\alpha,\beta$ in that order. Compare $L=B_y(\beta)B_x(\alpha)$ with the single standard rotation-free boost $C$ from rest to the same final four-velocity. The endpoint here belongs to velocity space.

`ARGUED` Acting on the rest four-velocity $e_0=(1,0,0)$ gives $Le_0=(g,X,Y)=(\cosh\alpha\cosh\beta,\sinh\alpha,\cosh\alpha\sinh\beta)$. During an equal laboratory interval of subsequent inertial motion the clock rate is $1/g=q_1q_2$ for both preparations. Now mark an oriented axis on the initial rest frame and compare its transport. Write $u=(X,Y)^\mathsf T$. The standard boost has off-diagonal blocks $u^\mathsf T,u$ and spatial block $I+uu^\mathsf T/(1+g)$. Removing the common final velocity gives $C^{-1}L$, which fixes $e_0$. Matrix multiplication gives its spatial action as

$$
\frac{1}{1+p^2}
\begin{pmatrix}1-p^2&-2p\\2p&1-p^2\end{pmatrix},
\qquad p=\tanh(\alpha/2)\tanh(\beta/2).
$$

For $\nu_1=1/2,\nu_2=1/3$ the elementary rates are $3/5,4/5$. The final four-velocity is $(25/12,4/3,5/4)$ and the common rate is $12/25$. In the final rest frame the marked axes have inner product $35/37$ and oriented sine $12/37$. Both the endpoint clock rate and frame transport can therefore be tested on the same observation slice. Comparing proper times accumulated during acceleration or specifying a spacetime reunion requires locations and durations for the boosts. The [bilateral rotor gates of §38.18](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) provide a separate realization of orthogonal transformations. This example uses the Lorentz group.

<a id="mirror-reunion-ordered-velocity-triangle"></a>

**Can order leave a trace when both clocks actually reunite and their entire elapsed proper times are counted?** `MODEL` Set the speed of light to one. Two clocks start from rest at one event in a flat laboratory. The first moves along $x$ at speed $4/5$ for laboratory duration $h>0$, then along $y$ at speed $3/5$ for another $h$, and stops. The second takes the legs in the opposite order. Velocity changes instantaneously at departure, the corner and arrival, with continuous position. Both clocks reunite at event $(2h,4h/5,3h/5)$ and return to rest. The legs contribute proper times $3h/5,4h/5$. Both clocks read $7h/5$.

`ARGUED` Put an initially $x$-pointing mark on each clock and specify its transport at the turns. For consecutive future unit four-velocities $u,v$, use the boost $H(u,v)$ in their plane that sends $u$ to $v$ and fixes their Lorentz-orthogonal complement. With metric $(+,-,-)$ write $S_w z=z-2\langle w,z\rangle w/\langle w,w\rangle$. Since $\langle u+v,u+v\rangle=2(1+\langle u,v\rangle)$, direct substitution gives $H(u,v)=S_{u+v}S_u$ and $H(v,u)=H(u,v)^{-1}$. Keep the mark fixed during each inertial leg. Put $T=(1,0,0),\ U=(5/3,4/3,0),\ V=(5/4,0,3/4)$. Multiplying the three factors along $T\to U\to V\to T$ sends the initial mark $(0,1,0)$ to $(0,35/37,-12/37)$. Reversing the legs traverses the velocity triangle backwards, giving $(0,35/37,12/37)$ in the common final laboratory frame.

At reunion the two unit marks have angle cosine $1081/1369$ and oriented sine $840/1369$ from the first mark to the second. Departure and arrival events, total proper time, final velocity and the marked directions can all be compared. The first three comparisons agree, and the marks still distinguish the concatenation order. The numerical result uses the stipulated instantaneous boosts and frame transport.

<a id="mirror-orthogonal-boost-inverse"></a>

**Can the endpoint clock and a marked axis recover the rates of the two perpendicular boosts?** In the [common-velocity Lorentz model](#mirror-orthogonal-boost-clock-and-frame) let $q_i=1/\cosh\eta_i$ be the elementary rates of the two finite boosts and $q=q_1q_2$ the final rate. The marked axis gives the magnitude $|\Omega|$ of the residual rotation. Put $p=|\tan(\Omega/2)|$. Allow continuous rapidities in this model.

`ARGUED` Set $S=q_1+q_2$. Using $\tanh^2(\eta_i/2)=(1-q_i)/(1+q_i)$ gives

$$
p^2=\frac{1+q-S}{1+q+S},\qquad
S=(1+q)\cos\Omega,\qquad
q_1,q_2=\frac{S\pm\sqrt{S^2-4q}}{2}.
$$

The two final readings thus give the unordered elementary rates. At fixed $0<q<1$, let $q_1$ run through $[q,1]$ and $q_2=q/q_1$. Their sum ranges over $[2\sqrt q,1+q]$, and every $p$ from zero to $(1-\sqrt q)/(1+\sqrt q)$ is attained. The endpoint $p=0$ allows a zero rapidity. The largest rotation occurs only at equal elementary rates. For example $q=12/25,\cos\Omega=35/37$ imply $S=7/5$, giving rates $3/5,4/5$.

The extremal angle also sets a precision limit. At fixed $q$, raise $\cos\Omega$ by a feasible amount $\varepsilon$ above its minimum $2\sqrt q/(1+q)$. The two elementary rates then differ by exactly $\sqrt{4(1+q)\sqrt q\,\varepsilon+(1+q)^2\varepsilon^2}$. Near equal rates a linear change in the measured cosine can correspond to a square-root change in this separation. Assigning the rates to an ordered pair additionally requires directional labels.

<a id="mirror-two-boost-angle-from-reversal"></a>

**If the axes may be oblique, can the observer separate their angle from the two elementary clock rates?** `MODEL` Keep the [standard final frame](#mirror-orthogonal-boost-clock-and-frame). The first boost is along $x$. Use the same two finite positive rapidities $\alpha,\beta$ and the same noncollinear oriented angle $\phi$ in two experiments. Reverse only the second boost in the second experiment. In each run remove the standard boost to its own final four-velocity and measure the oriented marked-axis angle $\Omega_+,\Omega_-$. Also read the forward final clock rate $1/g_+$. Write $\nu_1=\tanh(\alpha/2),\nu_2=\tanh(\beta/2)$ and set $d+ie=\nu_1\nu_2 e^{i\phi}$.

`ARGUED` In the disk representation of the planar Lorentz group, the boost along direction $\theta$ with half-rapidity parameter $\nu$ has diagonal entries $1/\sqrt{1-\nu^2}$, upper right entry $\nu e^{i\theta}/\sqrt{1-\nu^2}$ and its conjugate below. Multiplying the two boosts gives upper left entry $(1+d+ie)/\sqrt{(1-\nu_1^2)(1-\nu_2^2)}$. When a standard boost is multiplied on the right by a rotation, the argument of the upper left entry is the rotation half-angle and its squared magnitude is $(g_++1)/2$. Reversing the second boost changes both $d,e$ to their negatives. Thus $t_\pm=\tan(\Omega_\pm/2)$ satisfy $t_+=e/(1+d),\ t_-=-e/(1-d)$. Inverting gives

$$
d=\frac{t_++t_-}{t_--t_+},\qquad
e=\frac{-2t_+t_-}{t_+-t_-},\qquad
R=\frac{2((1+d)^2+e^2)}{g_++1}.
$$

Here $R=(1-\nu_1^2)(1-\nu_2^2)$ and $P=d^2+e^2=\nu_1^2\nu_2^2$. The numbers $\nu_1^2,\nu_2^2$ are the two roots of $z^2-(1+P-R)z+P$, and $\phi$ is the argument of $d+ie$. The elementary clock rates are recovered up to order. For $\nu_1=1/2,\nu_2=1/3$ and $(\cos\phi,\sin\phi)=(3/5,4/5)$, the three instrument readings are $t_+=4/33,\ t_-=-4/27,\ g_+=161/60$. For collinear axes both rotations vanish and the single forward clock constrains only the magnitude of the combined signed rapidity.

<a id="mirror-three-clock-two-cycle-settings"></a>

**How many age configurations suffice when the observer can only swap two states and cycle three?** `MODEL` In the [three-state cycle experiment](#mirror-three-clock-cycle-inverse), restrict each preparation to equally spaced ages $(0,s,2s)$ and suppose the endpoint populations $a,c$ are positive. At a fixed $s$ separate trials can measure both swap means and the full complex cycle mean $B$. Two fixed choices of $s$ suffice to recover the ordered populations. Every single choice admits indistinguishable strictly positive populations.

`ARGUED` Write $x=s/5,\ u=\cos x,\ K=ac,\ D=c-a$. At the first setting take $u=-3/5,\ \sin x=4/5$. Expanding $I(y)=|a+be^{iy}+ce^{2iy}|^2$ gives $(1-I(y))/(2(1-\cos y))=b(1-b)+2(1+\cos y)K$. The swaps at $y=x,2x$ determine $K$ because $\cos2x=-7/25$. The three-state Gram determinant is $1-2I(x)-I(2x)+2\operatorname{Re}B$. Computing the Vandermonde determinant in path coordinates gives $bK(2-2u)^2(2-2\cos2x)$ for the same quantity, determining $b$.

The oriented cycle also reads the endpoint order. For $\sin x>0$ put $J(u)=\operatorname{Im}B/[2\sin x(1-u)]$. Write $a+be^{ix}+ce^{2ix}=e^{ix}[b+(1-b)u+iD\sin x]$, substitute into $B$ and expand to get

$$
J(u)=D[b(2b-1)-4Ku(1+u)],\qquad
D=\frac{25}{24K}\,[J(-3/5)-J(0)] .
$$

At the second setting $\cos x=0,\sin x=1$ only the imaginary cycle mean is needed. Then $(a,c)=((1-b-D)/2,(1-b+D)/2)$.

To see why one setting can fail, fix any $u$ and take $a=(1-b)/3,\ c=2(1-b)/3$. At $b=1/3$ the bracket above is at most $-1/81$, since $-4u(1+u)\le1$. It tends to one as $b$ tends to one. Some strictly positive population between these values has $D>0$ and a real cycle. Exchanging its endpoints conjugates $B$ and preserves both swaps, so the full record agrees. When $\sin x=0$ the cycle is already real. For example at $u=-3/5$ the triples $(13,26,25)/64$ and $(25,26,13)/64$ both give $I(x)=1/40,\ I(2x)=9/100,\ B=-3/400$. This lower bound applies to the stipulated joint readout.

<a id="mirror-smooth-reunion-velocity-triangle"></a>

**Can two clocks still reunite with equal readings and different gyroscope directions under bounded acceleration?** `MODEL` Use the three future unit four-velocities $T,U,V$ of the [velocity triangle](#mirror-reunion-ordered-velocity-triangle). Fix a proper-acceleration cap $A>0$. Replace each change from $u$ to $v$ by a smooth interval of proper duration $d$. On the unit velocity hyperboloid put $\eta=\operatorname{arcosh}\langle u,v\rangle$. Choose a smooth increasing $f:[0,1]\to[0,1]$ with $f(0)=0,\ f(1)=1$ and all positive-order derivatives zero at the endpoints. Integrating $\exp[-1/(z(1-z))]$ on $(0,1)$ and normalizing gives one example. Set $\sigma=f(\tau/d)$ and prescribe the four-velocity

$$
w(\tau)=\frac{\sinh((1-\sigma)\eta)\,u+\sinh(\sigma\eta)\,v}{\sinh\eta}.
$$

`ARGUED` Along this velocity geodesic the proper acceleration magnitude is $\eta|f'(\tau/d)|/d$. Taking $d\ge\|f'\|_\infty\max\eta/A$ enforces the cap on all three ramps. The first clock visits $T,U,V,T$ with inertial dwells of proper durations $3h/5,4h/5$ at $U,V$. Its total proper time is $P=3d+7h/5$. Prescribe $w_2(\tau)=w_1(P-\tau)$ for the second clock. All velocities remain future directed, and both clocks start and finish at rest. Substitution gives $\int_0^P w_2\,d\tau=\int_0^P w_1\,d\tau$. The clocks reunite at one spacetime event and both read $P$. The common endpoint includes the displacement during the ramps.

Along each velocity geodesic Fermi–Walker transport is exactly the [boost in the plane of the two velocities](#mirror-reunion-ordered-velocity-triangle). A rest mark $E$ orthogonal to $w$ satisfies $\dot E=-\langle\dot w,E\rangle w$ in signature $(+,-,-)$. The unit tangent mark in the boost plane satisfies this equation by differentiation in rapidity. A mark normal to the entire plane stays fixed and also satisfies it. Thus changing the ramp duration or speed profile preserves the endpoint action on the marks. The velocity triangles have opposite orientations. At reunion the gyroscopes still have angle cosine $1081/1369$ and oriented sine $840/1369$. Reversing the velocity schedule gives equal elapsed times and the common endpoint. Composing the segment transports gives the direction reading.

<a id="mirror-reunion-steering-time-infimum"></a>

**With a thrust bound on every turn, how much proper time does the equal-clock reunion require?** `MODEL` In the [bounded-acceleration reunion](#mirror-smooth-reunion-velocity-triangle), the two clocks must visit $U,V$ in opposite orders, starting and ending at rest. At $U,V$ impose inertial dwells of proper durations $3h/5,4h/5$, with $h>0$. Fix a proper-acceleration cap $A>0$ and allow the location and laboratory time of reunion to depend on the schedule. The sharp lower bound for the common clock reading is

$$
P_{\inf}=\frac{7h}{5}+\frac1A\log\frac{25+\sqrt{481}}2 .
$$

`ARGUED` Proper acceleration magnitude is speed on the unit future velocity hyperboloid. Each change of velocity therefore takes at least the hyperbolic distance between its endpoints divided by $A$. Along $T,U,V,T$ the distances are $\operatorname{arcosh}(5/3),\operatorname{arcosh}(25/12),\operatorname{arcosh}(5/4)$. Their sum gives the logarithm in the bound. With piecewise continuous acceleration, follow each shortest geodesic at constant hyperbolic speed $A$ to attain all three bounds. The other clock takes the reversed velocity schedule, reuniting after the same proper time with the marked-direction difference already computed.

If the entire velocity history must be smooth, acceleration vanishes continuously at the boundary of every positive inertial dwell. The change of velocity therefore cannot attain the distance bound at constant speed $A$. Replace the ends of each constant-acceleration segment by progressively shorter smooth transitions below the cap, and adjust its duration so the integrated speed still equals the required distance. The total time then approaches the bound arbitrarily closely. The same value is a minimum for piecewise continuous acceleration and an infimum for smooth histories.
