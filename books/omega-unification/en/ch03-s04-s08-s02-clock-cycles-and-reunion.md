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

<a id="mirror-reunion-path-field-gradient"></a>

**If two clocks reunite with matching clock faces and gyroscopes, which local reading can still distinguish their routes?** `MODEL` Prescribe two moves $X,Y$ in a flat laboratory. They advance distances $a>0$ along the positive $x$ axis and $b>0$ along the positive $y$ axis, respectively. Each begins and ends at rest, with smooth acceleration and deceleration. Translate the same speed history to the next starting point. Each move uses only collinear velocities, so its Fermi–Walker frame returns to its original orientation at rest. Two words with the same counts of $X,Y$ reunite at the same spacetime event with equal accumulated proper time and aligned gyroscopes. [Reunion and frame transport](#mirror-smooth-reunion-velocity-triangle)

Add a passive phase probe for a prescribed static Abelian connection $\alpha$ with curvature $d\alpha=f(x)\,dx\wedge dy$. Assume the guide maintains the prescribed motion and the probe retains coherence. Start with $A_0=XY,\ B_0=YX$ and concatenate $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$, reading words from left to right. Write $L_m(f)$ for the difference of the integrals of $\alpha$ along $A_m,B_m$. Stokes' formula gives $L_0(f)=b\int_0^a f(x)\,dx$. At level $m$ the common spatial displacement is $(2^m a,2^m b)$. With $T_d f(x)=f(x+d)$, concatenation therefore gives $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$.

`ARGUED` The four-leg routes $XYYX$ and $YXXY$ have equal readings for every constant $f$. With the linear gradient $f(x)=B_0+gx$, their integral difference is exactly $-g a^2b$. In general each finite difference lowers polynomial degree by one. Thus $L_m$ vanishes on every polynomial of degree below $m$, and the first visible power gives

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

The instrument measures the phase modulo $2\pi$ after multiplication by the coupling. A calibrated gain in the small-phase range or continuous phase unwrapping during a gain scan can recover the signed integral difference. This specified probe tests which classes of fields give equal responses on two equal-clock routes.

<a id="mirror-reunion-gradient-finite-resolution"></a>

**With the endpoints fixed, how much contrast survives when the two routes are cut into finer legs?** In the [orthogonal concatenation](#mirror-reunion-path-field-gradient) fix the common spatial endpoint $(X,Y)$ and set $N=2^m,\ a=X/N,\ b=Y/N$. Each route makes $N$ horizontal and $N$ vertical moves. To specify the spatial resolution of the field, suppose $|f^{(m)}|\le M$ on $[0,X]$. In units of the full bounding rectangle's area the sharp bound is

$$
\frac{|L_m(f)|}{XY}\le M X^m\,2^{-m(m+5)/2}.
$$

`ARGUED` Write each difference $f(x)-f(x+d)$ as $-\int_0^d f'(x+y)\,dy$. Iteration gives an $m$-fold integral with shifts $a,2a,\ldots,2^{m-1}a$, in addition to the original integral over a cell of width $a$ and height $b$. Multiplying the lengths and substituting $a,b$ gives the bound, with equality for $f(x)=Mx^m/m!$. If one has only an amplitude bound $|f|\le C$, the signed sum over $N$ cells in distinct columns gives $|L_m|/(XY)\le C/N$. Smoothly approximate the appropriate sign times $C$ on each column interval, narrowing the transitions, to approach this amplitude bound.

A cosine field and a sine field can be applied separately to measure the complex response. For $f(x)=e^{i\kappa x}$ put $\operatorname{sinc}u=\sin(u)/u$ and $\operatorname{sinc}0=1$. Then

$$
\frac{|L_m(f)|}{XY}=\frac{1}{N^2}
\left|\operatorname{sinc}\frac{\kappa X}{2N}\right|
\prod_{\ell=0}^{m-1}2\left|\sin\frac{2^\ell\kappa X}{2N}\right|.
$$

The sinc factor integrates over one cell. Each exchange adds one sine factor. For example, for $m\ge1$ every integer multiple of $4\pi$ in $\kappa X$ makes the factor at the longest shift $X/2$ vanish. Both distinct routes then agree on this whole family of fields. Varying the spatial frequency tests whether a difference becomes visible again.

<a id="mirror-monotone-path-moment-completeness"></a>

**Given the endpoint and the move count in each direction, which fields identify the whole route?** `MODEL` Allow all monotone words in the [orthogonal moves](#mirror-reunion-path-field-gradient), each with $n$ horizontal steps of width $a$ and $m$ vertical steps of height $b$, where $n\ge2$. Counting columns from zero, the path crosses column $j$ at height $b h_j$, with integers $0\le h_0\le\cdots\le h_{n-1}\le m$. These heights determine every turn. Choose the connection $\alpha=-yf(x)\,dx$ and take the path with all horizontal moves first as reference. The relative integral is

$$
-b\sum_{j=0}^{n-1} h_j\int_{ja}^{(j+1)a}f(x)\,dx .
$$

`ARGUED` Apply the fields $f(x)=1,x,\ldots,x^{n-1}$. For the power $x^k$ the column integral is a degree-$k$ polynomial in $j$ with leading coefficient $a^{k+1}$. These polynomials form a basis, and evaluation on the $n$ distinct columns gives an invertible matrix. The unwrapped phase readings therefore recover every height.

If the highest measured degree is $n-2$, the vertical move budget determines whether all the readings can coincide on distinct paths. Their height difference must have the form $d_j=\lambda(-1)^j\binom{n-1}{j}$. This finite difference vector kills every lower degree, and the measurement matrix has a one-dimensional nullspace. A nonzero $\lambda=d_0$ is an integer. Append $d_{-1}=d_n=0$. The sum of positive increments cannot exceed the $m$ upward moves of a single path. Alternation gives this sum exactly as $\sum_j|d_j|=2^{n-1}|\lambda|$. Conversely assign the positive increments to the first path and the magnitudes of the negative increments to the second, adding any remaining common vertical moves after the final column. Thus an indistinguishable pair exists precisely when $m\ge2^{n-1}$. The next power $x^{n-1}$ gives an absolute integral difference $b|\lambda|a^n(n-1)!$. For example at $n=3,m=4$ the heights $(1,1,4)$ and $(0,3,3)$ have identical constant and linear field readings, while the quadratic field separates them by $2ba^3$.

<a id="mirror-reunion-zero-spectrum-field"></a>

**Can equal-clock routes distinguish a full zero spectrum from a finite cutoff when the probe's spatial profile is calibrated by the zero clock?** `MODEL` In the [fixed-endpoint field probe](#mirror-reunion-gradient-finite-resolution) make two concatenation exchanges. The four columns carry signs $+,-,-,+$. At calibrated $s>0$ prescribe the static curvature density $f(x)=M(sx/X)$, where $M(t)=\mathbb E\cos(\gamma t)$ is the normalized cosine reading of one centered zero preparation. Put $C(s)=L_2(f)/(XY)$ and $J(t)=\int_0^t M(v)\,dv$. Integration over the four columns gives

$$
4sC(s)=J(s)-2J(3s/4)+2J(s/4).
$$

`ARGUED` Write $r=x/X$ and use $\mathcal L(g)=\tfrac14\int_0^1 e(r)g(r)\,dr$ for the four column signs $e(r)$. This kills $1,r$ and gives $\mathcal L(r^2)=1/64$. For any fixed, nonempty finite zero cutoff, $C(s)=-\mathbb E(\gamma^2)s^2/128+O(s^4)$. For the width-one full spectrum with the book's classical RH input, the [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) has nonanalytic term $\sinh(t)\log t/(2Z)$, where $Z$ is the normalizing mass. At $t=sr$ the term $sr\log s$ also cancels, leaving

$$
C(s)=\frac{s}{128Z}\left(16\log2-9\log3\right)+O(s^2).
$$

The bracket is positive since $2^{16}>3^9$. For sufficiently small positive $s$ the full spectrum and each fixed finite cutoff therefore have opposite signs. The available range of $s$ depends on the cutoff. The full spectrum has a further identifiable feature at $s=\log2$. Only $J(s)$ reaches the first prime power there. Both $C$ and $C'$ are continuous, and the right limit minus the left limit of $C''$ is $1/(4Z\sqrt2)$. This signal uses the prescribed field profile and phase readout.

<a id="mirror-hexagram-path-concatenation-census"></a>

**Do repeated exchanges of two perpendicular legs eventually give identical transport for the 64 hexagram gates?** `MODEL` Attach a fixed [§38.18 bilateral gate](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner) to each move $X,Y$ of the [field-probe experiment](#mirror-reunion-path-field-gradient). Each gate acts by $q\mapsto u_s q u_t^{-1}$, where $u_s=(1+s_1i+s_2j+s_3k)/2$ and the two sign triples are chosen independently from eight possibilities. This compares the rotor actions of selected gates. A priority-ordered divisibility program additionally requires input registers and eligibility rules. In operator product order set $P_0=XY,\ Q_0=YX$ and iterate $P_{m+1}=P_mQ_m,\ Q_{m+1}=Q_mP_m$. Equality in the table means equality on every input.

| Exchange level | Single-side equal, opposite, other (64 pairs) | Bilateral equality on signed rotors (4096 pairs) | Bilateral equality on rays (4096 pairs) |
| --- | --- | --- | --- |
| $0$ | $16,0,48$ | $256$ | $256$ |
| $1$ | $16,24,24$ | $832$ | $1600$ |
| $m\ge2$ | $40,0,24$ | $1600$ | $1600$ |

`ARGUED` The table admits an integer calculation. Enumerate the eight choices for each single-side factor. Store doubled coordinates $(r,v)=2u$ with a three-vector $v$, and use $((r w-v\cdot z),\,r z+w v+v\times z)/2$ for every multiplication. The output is again a doubled coordinate vector. For each pair start the iteration at $(u_su_t,u_tu_s)$. If the sign triples differ in zero or three positions the factors commute, giving $16$ pairs. For the $24$ pairs differing in one position the products are opposite at level $1$ and equal from level $2$. For the $24$ pairs differing in two positions the ordered products return to their initial values after four iterations, and neither sign gives equality at any of those four levels. Checking these four iterations verifies the counts for all levels. Bilateral equality on signed rotors requires the two sides to agree individually up to the same sign. On rays the signs are independent. These conditions give the last two columns.

For example choose $(1+i+j+k)/2$ and $(1+i-j-k)/2$ as the left factors of $X,Y$ and use the same right factor for both. At level $1$ the two left products are precisely the original second and first rotors, respectively. The identical right transport preserves their difference. As the level increases, every fixed low-degree static Abelian field reading can agree while the same pair of hexagram gates continues to distinguish the order.

<a id="mirror-two-delay-unknown-prime-brackets"></a>

**Where should two additional windows be centered when the prime-power locations are uncertain?** `MODEL` Use the empty reference band of the [two-delay measurement](#mirror-two-delay-neighbor-prime-resolution) and subtract other calibrated terms. For two unknown positive responses, the net reading at center $c$ is $g(c)=\sum_{j=1}^2 a_jW_h(x_j-c)/\sinh h$, with $x_1<x_2$ and measured strengths $a_j>0$. The full explicit formula prescribes $x_j=\log n_j$ and $a_j=\Lambda(n_j)/\sqrt{n_j}$. Unknown transmission or position calibration makes their separate estimation an inverse problem.

Let every window cover both locations. For centers to the left of both, the reading $g_L(c)$ satisfies
$$
 2\sinh h\,g_L(c)=e^{h+c}B-e^{-h-c}A,\qquad
 A=\sum_j a_je^{x_j},\quad B=\sum_j a_je^{-x_j}.
$$
Centers to the right also measure only $A,B$. Even a continuous exterior scan admits exact ambiguity. Consider the prime-power candidates $(m,n)=(29,37),(31,32)$, at the logarithms of these integers. For each pair put $b_m=(n^2-1000)/(n^2-m^2)$, $b_n=1-b_m$, and take strengths $(m b_m,n b_n)$. Both give $(A,B)=(1000,1)$ with positive strengths. This example compares two active responses. A common rescaling can bring every strength into the attenuation regime.

Two distinct left centers first determine $A,B$. If calibrated position ranges leave an open gap between the two sources, take two further readings at distinct centers inside the gap. Continuing the formula for $g_L$ into the gap gives
$$
 D(c)=\frac{g_L(c)-g(c)}{2\coth h}=a_1\sinh(c-x_1).
$$
Thus $2D(c)=e^c b-e^{-c}d$, where $b=a_1e^{-x_1},\ d=a_1e^{x_1}$. The two-row coefficient matrix has absolute determinant $2\sinh|c_2-c_1|$. This gives $x_1=\tfrac12\log(d/b)$ and $a_1=\sqrt{bd}$, and the remaining pair $(B-b,A-d)$ recovers the second response. With only one interior center, suppose both true positions lie strictly inside their continuous calibration ranges and the windows have positive margins to all side and support boundaries. A small variation of $x_1$ is then allowed. Set $a_1=D(c)/\sinh(c-x_1)$ and recover $x_2,a_2$ from the two remaining positive moments. Strict ordering and positivity persist under small perturbations, so these three readings admit a family of solutions.

For bounded error write the four net readings as $g=Mq$, with $q=(b_1,d_1,b_2,d_2)$, $b_j=a_je^{-x_j}$ and $d_j=a_je^{x_j}$. In each row of $2\sinh h\,M$, the coefficient pair is $(e^{h+c},-e^{-h-c})$ for a source to the right of the center and $(-e^{c-h},e^{h-c})$ for one to its left. If the absolute reading errors are bounded by $\eta_i$, the componentwise error of $\widehat q=M^{-1}\widehat g$ is at most $|M^{-1}|\eta$, taking entrywise absolute values. Include [truncation and probability errors](#mirror-two-delay-neighbor-prime-resolution) and background subtraction in $\eta_i$. A center error of $J_i$ adds at most $J_i\coth h\sum_j a_j$, using a calibrated upper bound on total strength. If the resulting intervals $b\in[b_-,b_+]$, $d\in[d_-,d_+]$ have positive lower endpoints, the position lies between $\tfrac12\log(d_-/b_+)$ and $\tfrac12\log(d_+/b_-)$, and the strength between $\sqrt{b_-d_-}$ and $\sqrt{b_+d_+}$. If the position interval intersected with its prior range covers exactly one candidate prime-power logarithm, the discrete position is identified.

<a id="mirror-hexagram-executable-prefixes"></a>

**When every step must pass an integer divisibility check, can the halt time reveal the order?** `MODEL` Read each [paired hexagram word](#mirror-hexagram-path-concatenation-census) in execution order, trying only its scheduled gate and recording the number of steps before the first failure. The words have the same counts of $X,Y$, and one begins with $XY$ while the other begins with $YX$ up to interchange of names. By the [coset criterion for integer gates](ch03-s04-s11-composable-smoothing-windows.md), inputs of even coordinate sum pass every step. On an odd-sum register a gate is executable precisely when its two trigrams are in the same coset modulo $Q_8$, and an accepted output still has odd coordinate sum. Exactly $32$ of the $64$ gates meet this condition.

`ARGUED` On odd-sum inputs, $1024$ of the $4096$ ordered gate pairs let both routes finish, and $1024$ halt both immediately. For the other $2048$, one route halts after one move and the other after zero. Among the $1024$ pairs that finish, compare endpoint transport. The two columns require equality on every odd-sum input, respectively as signed values and as real projective quaternion rays $[q]=\{q,-q\}$ at fixed norm.

| Exchange level | Equal signed outputs | Equal real projective outputs |
| --- | --- | --- |
| $0$ | $64$ | $64$ |
| $1$ | $352$ | $544$ |
| $m\ge2$ | $544$ | $544$ |

To reproduce the count, separate the two one-side trigrams by the parity of their Hamming distance. Of the $32$ even-distance pairs, $8$ give equal products and $24$ a noncentral difference at every level. The odd-distance counts start the same, become $8$ equal and $24$ opposite at level $1$, and are all equal from level $2$. Executability of both gates requires the same distance parity on the two sides and the same coset for their initial trigrams. Within a distance class the latter condition retains exactly half the pairs: flipping every sign in both triples on one side interchanges the two cosets and preserves the indicated counts. At level $1$ this gives $(8^2+8^2+24^2)/2=352$ signed equalities. Testing integer basis vectors and $e_i+2e_j$ forces a consistent projective sign across odd-sum inputs. These results use specified gate schedules. Running a list that instead selects the first divisible instruction requires the actual priority list.

<a id="mirror-reunion-column-fourier-noise"></a>

**With measurement error, when is the recovered path still unique?** In the [column reconstruction experiment](#mirror-monotone-path-moment-completeness) take an odd number $n\ge3$ of horizontal steps and at least one vertical step. Apply the real and imaginary parts of $e^{2\pi i kx/(na)}$ as fields, with $|k|\le(n-1)/2$. Divide the signed phase integral by $-abn$ and combine the two readings into $Z_k$. Integration within each cell of width $a$ gives exactly

$$
Z_k=e^{\pi ik/n}\operatorname{sinc}(\pi k/n)H_k,\qquad
H_k=\frac{1}{n}\sum_{j=0}^{n-1}h_j e^{2\pi ikj/n}.
$$

`ARGUED` Divide out the known complex factor. For conjugate-symmetric frequency errors, Parseval's identity gives $\|\Delta h\|_2/\sqrt n=\|\Delta H\|_2$. Raw frequency error $\|\Delta Z\|_2$ is thus amplified in root mean square height error by at most $1/\operatorname{sinc}(\pi(n-1)/(2n))<\pi/2$. For unrestricted real height perturbations, an error supported on the highest frequency pair attains the bound.

The path heights are integers. In the calibrated frequency readings the Euclidean distance between distinct paths is therefore at least $1/\sqrt n$. This is attained by the all-zero height vector and the vector with a single unit in its last column. If the total reading error satisfies $\|\Delta H\|_2<1/(2\sqrt n)$, the nearest feasible path uniquely recovers the true order. At equality the midpoint of the displayed pair is consistent with both routes. The norm includes all $n$ frequencies, with negative frequencies supplied by conjugation. The phase integrals use calibrated unwrapped readings.

<a id="mirror-two-delay-unknown-prime-grid"></a>

**How can a row of windows locate both responses without knowing where the gap is?** `ARGUED` Sample the [two-response signal](#mirror-two-delay-unknown-prime-brackets) on an equally spaced grid $c_j=c_0+j\delta$. Cover the nodes adjacent to both candidate locations and take one extra sample at each end. Require that the intervals $[c_j-\delta,c_j+\delta]$ used for differencing contain no outer kernel edge $x_i\pm h$. Form
$$
 L_j=\frac{2\cosh\delta\,g(c_j)-g(c_j-\delta)-g(c_j+\delta)}{2\coth h}.
$$
On each smooth branch the hyperbolic sine obeys a three-point recurrence. Across the kernel center the two branches differ by $2\coth h\,\sinh|c-x_i|$, so each source contributes exactly $a_i\sinh((\delta-|x_i-c_j|)_+)$ to $L_j$. If the locations are more than $3\delta$ apart, at least one zero node separates the two nonzero clusters. A single nonzero node marks a source on that node. For a source lying inside a cell at $x=c_j+r$, the adjacent positive readings satisfy $(L,R)=(L_j,L_{j+1})=a(\sinh(\delta-r),\sinh r)$. Thus
$$
 V_\pm=\frac{L+e^{\pm\delta}R}{\sinh\delta}=a e^{\pm r},\qquad
 r=\tfrac12\log(V_+/V_-),\quad a=\sqrt{V_+V_-}.
$$

If every net reading has absolute error at most $e$, each $L_j$ has error at most $b=(1+\cosh\delta)\tanh h\,e$. If every positive node has true value greater than $2b$, a threshold of $b$ finds the clusters. Given the correct cell and $a\ge a_{\min}>0$, put $q=e^\delta(1+e^\delta)b/(a_{\min}\sinh\delta)<1$. Both $V_\pm$ have relative error at most $q$, giving a location error at most $-\log(1-q)$ and relative strength error at most $q$. Include the [finite-spectrum and probability errors](#mirror-two-delay-neighbor-prime-resolution) in $e$. A center error of $J$ contributes at most a further $J\coth h\sum_i a_i$ to the calibrated two-source signal, since the translated normalized kernel is $\coth h$-Lipschitz.

`CERT` Take $h=0.06$ and read from $3.41$ to $3.49$ with spacing $\delta=0.01$, subtracting other known terms. With the arithmetic strengths at $31,32$, the positive nodes are $3.43,3.44$ and $3.46,3.47$. The smallest exceeds $0.000522$. If calibration achieves $e\le10^{-6}$ for every net reading, then $b<1.20\cdot10^{-7}$ and the location error above is below $0.000199$ in log coordinates. This precision is a measurement requirement. A common unknown shift of the centers and both locations leaves the net readings identical. Absolute locations require an external delay calibration.
