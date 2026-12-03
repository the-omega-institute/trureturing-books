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

The two turns can also be compared through the accelerations recorded at their stations.

<a id="mirror-octant-route-accelerometers"></a>

**What agrees between one quarter-circle and a pair of perpendicular quarter-circles when the stations carry clocks and accelerometers?** `MODEL` Use the round sphere of radius $R$ in the [octant triangle](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout) for spatial rulers, with spacetime metric $N^2dt^2-R^2d\Omega^2$ and light speed one. Let $N=1+\lambda X$, where $X$ is the first coordinate of a point divided by $R$, and take $0<|\lambda|<1$. Label three stations by their unit radial vectors $p=e_z,\ q=e_x,\ u=e_y$. The direct route $p\to u$ follows a single great-circle quadrant. The route through $q$ follows two quadrants meeting at a right angle. Both give the same stationary endpoint clock-rate ratio $r=N(u)/N(p)=1$.

`ARGUED` An accelerometer records a tangent vector. Set $\mathbf g=\operatorname{grad}\log N$. Transport the final reading back along the specified route using spatial Levi-Civita parallel transport and compare $\mathbf T_\Gamma=rP_\Gamma^{-1}\mathbf g(u)-\mathbf g(p)$. In ambient coordinates $\mathbf g=\lambda e_x/R$ at both endpoints. Along the direct great circle in the $yz$ plane the constant vector $e_x$ stays tangent and returns as $e_x$. Transport by way of $q$ takes $e_x$ at $u$ to $-e_y$ at $q$, then preserves $-e_y$ along the great circle in the $xz$ plane. Hence

$$
\mathbf T_{\rm direct}=0,\qquad
\mathbf T_{\rm via}=-\frac{\lambda}{R}(e_x+e_y),\qquad
\|\mathbf T_{\rm via}-\mathbf T_{\rm direct}\|=\frac{\sqrt2\,|\lambda|}{R}.
$$

The routes specify the order of the rotations. Comparing only stationary endpoint rates makes the itineraries equivalent. Calibrating a direction along each route gives a measurable difference at the same stations. This calculation uses a static metric and the specified spatial parallel transport. Timing a traveler also requires the speed history.

<a id="mirror-reunion-path-field-gradient"></a>

**If two clocks reunite with matching clock faces and gyroscopes, which local reading can still distinguish their routes?** `MODEL` Prescribe two moves $X,Y$ in a flat laboratory. They advance distances $a>0$ along the positive $x$ axis and $b>0$ along the positive $y$ axis, respectively. Each begins and ends at rest, with smooth acceleration and deceleration. Translate the same speed history to the next starting point. Each move uses only collinear velocities, so its Fermi–Walker frame returns to its original orientation at rest. Two words with the same counts of $X,Y$ reunite at the same spacetime event with equal accumulated proper time and aligned gyroscopes. [Reunion and frame transport](#mirror-smooth-reunion-velocity-triangle)

Add a passive phase probe for a prescribed static Abelian connection $\alpha$ with curvature $d\alpha=f(x)\,dx\wedge dy$. Assume the guide maintains the prescribed motion and the probe retains coherence. Start with $A_0=XY,\ B_0=YX$ and concatenate $A_{m+1}=A_m B_m,\ B_{m+1}=B_m A_m$, reading words from left to right. Write $L_m(f)$ for the difference of the integrals of $\alpha$ along $A_m,B_m$. Stokes' formula gives $L_0(f)=b\int_0^a f(x)\,dx$. At level $m$ the common spatial displacement is $(2^m a,2^m b)$. With $T_d f(x)=f(x+d)$, concatenation therefore gives $L_{m+1}(f)=L_m(f)-L_m(T_{2^m a}f)$.

`ARGUED` The four-leg routes $XYYX$ and $YXXY$ have equal readings for every constant $f$. With the linear gradient $f(x)=B_0+gx$, their integral difference is exactly $-g a^2b$. In general each finite difference lowers polynomial degree by one. Thus $L_m$ vanishes on every polynomial of degree below $m$, and the first visible power gives

$$
L_m(x^m)=(-1)^m m!\,2^{m(m-1)/2} a^{m+1}b .
$$

The instrument measures the phase modulo $2\pi$ after multiplication by the coupling. A calibrated gain in the small-phase range or continuous phase unwrapping during a gain scan can recover the signed integral difference. This specified probe tests which classes of fields give equal responses on two equal-clock routes.

With the stations fixed, linear lapse, tidal curvature and the interior bounds lead to an inverse measurement of station rates.

<a id="mirror-four-leg-linear-lapse-clock"></a>

**If the laboratory's stationary clocks run at different rates, do the four exchanged legs still give equal proper times?** `MODEL` Use the [four-leg reunion](#mirror-reunion-path-field-gradient) in the static metric $d\tau^2=N(x)^2dt^2-dx^2-dy^2$ with $c=1$ and $N(x)=1+gx>0$ across the apparatus. Fix the coordinate speed profile and duration of each type of move, keeping all legs timelike. The routes $XYYX$ and $YXXY$ still reunite at a single event, each crossing the same two horizontal column intervals once. Their horizontal contributions agree column by column since the metric is independent of $y,t$. The first route makes both vertical moves at $x=a$. The second makes them at $x=0,2a$.

`ARGUED` For a vertical move of coordinate duration $h$ and speed $v(t)$ write $W(N)=\int_0^h\sqrt{N^2-v(t)^2}\,dt$. The first clock minus the second reads $\Delta\tau=2W(1+ga)-W(1)-W(1+2ga)$. If the vertical move has nonzero displacement and $ga\ne0$, then $W''(N)=-\int_0^h v(t)^2/(N^2-v(t)^2)^{3/2}\,dt<0$, giving $\Delta\tau>0$. Expanding near zero gradient gives

$$
\Delta\tau=(ga)^2\int_0^h\frac{v(t)^2}{(1-v(t)^2)^{3/2}}\,dt+O((ga)^3).
$$

For an ideal move with instantaneous start and stop and speed $v=3/5$ in between, the quadratic coefficient is $45h/64$. The first-order terms cancel because the average position of the vertical legs is the same on both routes. Flat spacetime already realizes the clock experiment. For $g\ne0$ the inertial coordinates $T=(x+1/g)\sinh(gt),\ \xi=(x+1/g)\cosh(gt)-1/g$ put the metric in the form $dT^2-d\xi^2-dy^2$. The stationary observers and the worldlines they control change with the prescription. This single reunion clock difference leaves the spacetime curvature undetermined.

<a id="mirror-reunion-redshift-acceleration-curvature"></a>

**A four-leg reunion can show a clock difference in a flat accelerated laboratory. Which additional reading tests tidal curvature?** `MODEL` In the [static four-leg experiment](#mirror-four-leg-linear-lapse-clock) let $x$ measure radial proper distance and use the metric $N(x)^2dt^2-dx^2-dy^2$ with positive twice continuously differentiable $N$. Take two clocks from $x_0$ to $x_1>x_0$ with the same horizontal speed history. One waits for coordinate duration $h$ before departure and the other waits for the same duration after arrival. They reunite at one event. The latter clock minus the former reads $h(N_1-N_0)$. Calibrating with the home station's stationary clock reading $hN_0$ gives the rate ratio $r=N_1/N_0$. Also measure the signed proper accelerations $g_i$ of the two stationary stations along the common positive $x$ axis.

`ARGUED` A stationary worldline has unit tangent $N^{-1}\partial_t$ and signed proper acceleration $g=N'/N$. In this metric define the radial tidal quantity $E=N''/N$. Two freely falling clocks with an infinitesimal radial separation and momentarily at rest relative to their local stationary observers have radial relative acceleration $-E$ times that separation. The fundamental theorem of calculus gives

$$
r g_1-g_0=\frac{N'(x_1)-N'(x_0)}{N_0}
=\int_{x_0}^{x_1}\frac{N(x)}{N_0}\,E(x)\,dx .
$$

A nonzero reading implies nonzero tidal curvature somewhere in the interval. Vanishing on every subinterval is equivalent to affine $N$, which gives flat spacetime here. If $E$ has a known constant sign on the interval, a single zero reading implies that it vanishes throughout. A single pair of endpoints can miss sign-changing curvature. For instance, replace $N=1+gx$ on $[0,L]$ by $1+gx+\varepsilon x^2(x-L)^2$, with nonzero $\varepsilon$ small enough to keep $N>0$. The endpoint rates and accelerations agree exactly with the affine case, while $E$ is nonzero at interior points.

<a id="mirror-static-hidden-rate-bound"></a>

**If both endpoint clocks and accelerometers agree with an accelerated flat laboratory, how far can an interior clock depart from the prediction?** `MODEL` Fix the rate normalization in the [endpoint clock experiment](#mirror-reunion-redshift-acceleration-curvature) and use radial proper distance $x\in[0,L]$. Let $b(x)$ be a positive affine reference rate. Suppose $N$ and $N'/N$ agree with the reference at both ends. An independent bound $|N''|\le K$ then gives

$$
\max_{0\le x\le L}|N(x)-b(x)|\le \frac{KL^2}{16}.
$$

`ARGUED` Put $u=N-b$. Both $u$ and $u'$ vanish at either end. At an interior maximum $z$ of $|u|$, the derivative vanishes too. On $[0,z]$ its magnitude is at most $K\min(x,z-x)$. Integrating gives $|u(z)|\le Kz^2/4$. Integrating back from the right gives $K(L-z)^2/4$. Taking the smaller bound proves the estimate. To attain it, take $u''=K$ on the first and last quarters and $u''=-K$ on the middle half. Integrating from $u(0)=u'(0)=0$ gives $u(L)=u'(L)=0$ and $u(L/2)=KL^2/16$. This profile has Lipschitz first derivative. Compress it into a slightly shorter interior interval, scale its height by the square of the length factor, extend by zero and smooth. The smooth profiles approach the bound while preserving the derivative bound and all four endpoint readings.

With clocks alone the parabolic envelopes give the sharp bound $KL^2/8$, attained by $u=Kx(L-x)/2$. Adding the two accelerometer readings halves the largest discrepancy that can be hidden. For a grid of stations matching the same affine reference, replace $L$ by the largest station spacing. If the prior is a tidal bound $|N''/N|\le\kappa$, a calibrated upper limit $N\le U$ supplies $K=U\kappa$.

<a id="mirror-three-column-finite-clock-inverse"></a>

**What can two reunion readings tell us about the clocks at the outer stations?** `MODEL` Use the routes of the [four-leg permutation experiment](#mirror-four-leg-linear-lapse-clock) with a general positive static lapse $N(x)$. Both routes reunite within each run. Their reunion events can differ between runs. Calibrate the central stationary rate $N_c$ against coordinate time. In one run each transverse leg lasts $T$ at constant coordinate speed $v>0$. In a second run replace both transverse legs with waits of the same duration. In each run subtract the clock reading with one leg at each outer station from the reading with both legs at the center. The radial contributions cancel within each run. Assume all three rates exceed $v$ and put $f(N)=\sqrt{N^2-v^2}$. The moving and waiting contrasts $\Delta_v,\Delta_0$ give two means directly,

$$
A=N_c-\frac{\Delta_0}{2T}=\frac{N_-+N_+}{2},\qquad
B=f(N_c)-\frac{\Delta_v}{2T}=\frac{f(N_-)+f(N_+)}{2}.
$$

`ARGUED` Write the larger outer rate as $A+d$ and the smaller as $A-d$. Set $B\pm e=f(A\pm d)$. Taking the sum and difference of the two squares gives $Be=Ad$ and $B^2+e^2=A^2+d^2-v^2$. Eliminating $e$ yields

$$
d^2=\frac{B^2(A^2-B^2-v^2)}{A^2-B^2}.
$$

Strict concavity gives $B\le f(A)$, so the denominator is at least $v^2$. For example, take $v=3/5,\ N_c=1$. Readings $\Delta_0/T=1/4,\ \Delta_v/T=7/20$ give $A=7/8,\ B=5/8,\ d=1/8$. The outer rates are $3/4$ and $1$. This example requires a nonaffine lapse on the equally spaced stations, since $N_c$ differs from the endpoint mean. Exchanging the outer stations preserves both readings. One labeled endpoint comparison fixes their order. Infinitely many rate profiles between stations still give these data.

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

The four-column readings give a sign gap that can be tested directly.

<a id="mirror-reunion-four-strip-zero-sign-test"></a>

**Is the sign difference resolvable at a specific delay and finite reading precision?** Set $s=3/20$ in the [four-column exchange probe](#mirror-reunion-zero-spectrum-field). With area normalization the signal for a single signed ordinate pair is

$$
K(t)=\frac{\sin t-2\sin(3t/4)+2\sin(t/4)}{4t},\qquad t=s|\gamma|.
$$

`CERT` At $\gamma_1=14.134725142\pm3\cdot10^{-9}$ the reading satisfies $-0.015994<K(s\gamma_1)<-0.015993$. At the same delay the full centered spectrum gives a reading in $(0.02240,0.02549)$. For a source promised to be one of these two preparations the intervals remain disjoint even with absolute measurement error at most $0.018$. A threshold of $0.003$ classifies the reading.

For replication, enclose each of the first $10142$ positive ordinates within $3\cdot10^{-9}$ of its tabulated value and accumulate $Z_n=\sum 2/(1+\gamma^2)$ and $N_n=\sum 2K(s\gamma)/(1+\gamma^2)$ with outward rounding. This gives $0.04586940495<Z_n<0.04586940499$ and $0.00110121561<N_n<0.00110121563$. The signed four-column integral of a cosine gives $|K|\le1/4$. Bound the absolute omitted numerator by $(0.04614-\inf Z_n)/4$, then divide the whole numerator interval by $Z\in[\inf Z_n,0.04614]$. [Full centered spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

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

A calibrated window can also be used to identify the prime powers it contains.

<a id="mirror-two-delay-single-arithmetic-window"></a>

**Can one window identify the active subset when the arithmetic strengths are calibrated?** `ARGUED` Take a finite dictionary with at most one copy of each $n=p^k$. When present, its strength is $\log p/\sqrt n$. Subtract other known terms from the net signal. For this dictionary, assume the available scan range admits a center $c<\min\log n$, a half-width $h>0$, and an integer $L>\max n^2$ with $e^{2(c+h)}=L+\sqrt[3]{2}=:D$. The full signal window and every required empty reference band must be accessible and satisfy the [timing conditions](#mirror-two-delay-neighbor-prime-resolution). Then $c<\log n<c+h$ for every candidate. Multiplying one corrected reading by the known factor $2e^{c+h}\sinh h$ gives
$$
 \sum_{n=p^k\ {\rm on}} \log p\, (D n^{-3/2}-n^{1/2}).
$$
The real logarithms of distinct primes are rationally independent. Baker's theorem gives their linear independence over the algebraic numbers. If two active sets give the same reading, each prime therefore satisfies $D\sum_k s_k p^{-3k/2}=\sum_k s_k p^{k/2}$ with difference coefficients $s_k\in\{-1,0,1\}$. Both sums before multiplication by $D$ belong to $\mathbb Q(\sqrt p)$. The cubic number $D$ lies outside that field, forcing both sums to vanish. Separate even and odd indices on the right using the rational independence of $1,\sqrt p$. In each group the largest power of $p$ with a nonzero coefficient exceeds the sum of all lower powers, so every $s_k$ vanishes. This gives exact identification for the finite dictionary with one window setting. The setting requires all raw probabilities used in its corrected reading. [Baker, *Linear forms in the logarithms of algebraic numbers II*](https://www.cambridge.org/core/journals/mathematika/article/abs/linear-forms-in-the-logarithms-of-algebraic-numbers-ii/123780AC339E1DAD5460D936F2C863CE)

`CERT` Take $c=\log28$, $D=1400+\sqrt[3]2$, $h=\tfrac12\log D-c$ and reference $v=0.36$. Suppose exactly two of $29,31,32,37$ are active. Sort the six predicted net readings, using the individual contributions $\log p\,(D/n-n)/(\sqrt n\,(D/28-28))$. The minimum spacing lies in $(0.04205024,0.04205026)$. An absolute error below $0.02102512$ in the corrected reading suffices for nearest-value decoding. This margin applies to this dictionary and setting. Unknown individual gains introduce the [exterior-scan ambiguity](#mirror-two-delay-unknown-prime-brackets).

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

For Fourier readings, a single unit-amplitude probe gives a different resolution radius.

<a id="mirror-reunion-raw-frequency-radius"></a>

**How far apart are the closest routes when the noise bound is on the raw instrument readings?** Keep the unit probe amplitudes and normalization of the [frequency experiment](#mirror-reunion-column-fourier-noise). Set $n=2K+1\ge3,\ s_k=\operatorname{sinc}(\pi k/n)$ and include both conjugate frequencies in the error norm. In the readings $Z_k$ before correcting for the column width, the distance between the two closest distinct routes is

$$
d_1=\frac1n\sqrt{\sum_{k=-K}^K s_k^2}.
$$

`ARGUED` If just one column differs by one, each normalized Fourier coefficient difference has magnitude $1/n$, giving exactly $d_1$. Such a pair is feasible whenever at least one vertical move is available. Any other integer height difference with squared norm at least two has squared raw reading distance at least $2q/n$ by Parseval, with $q=s_K^2$.

To compare the bounds write $g(y)=\operatorname{sinc}^2(\sqrt y)=2\int_0^1(1-v)\cos(2v\sqrt y)\,dv$. For $0\le y\le(\pi K/n)^2$, the interior second derivative of the cosine term in $y$ has the sign of $\sin z-z\cos z$, with $z=2v\sqrt y\in[0,\pi]$. This expression starts at zero and has derivative $z\sin z\ge0$. Thus $g$ is convex and lies below its endpoint chord. Evaluate at $y=(\pi k/n)^2$ and average over the frequencies. This gives $\sum s_k^2/n\le1-(1-q)(K+1)/(3K)\le(2+q)/3<2q$, using $q>4/\pi^2>2/5$ at the last step. Every integer difference of squared norm at least two therefore gives a greater distance. A raw reading error below $d_1/2$ uniquely determines the path, and at equality the midpoint between two closest readings is ambiguous.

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

For three dwell clocks, the first prime corner and the origin coefficient give complementary calibrations.

<a id="mirror-three-station-first-prime-inverse"></a>

**Which unknown clock rate does the first prime corner identify at three stations?** `MODEL` Let the two outer clocks and the central one have constant rates $N_-,N_+,N_c>0$ in a common calibrated delay unit. At each station separately measure the same centered width-one Poisson zero mean $M(sN)$, retaining the signed combination $C(s)=M(sN_-)+M(sN_+)-2M(sN_c)$. Here $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$ counts zeros with multiplicity. The phase coupling to the dwell time and the absolute channel gains require calibration. The book’s frozen classical RH declaration places the zeros on the critical line. The spectral ordinates are their actual imaginary parts. [Frozen declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [Positive-delay jumps in the full explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Combine the weights at each distinct rate $r$, giving $w_r=\mathbf1_{N_-=r}+\mathbf1_{N_+=r}-2\mathbf1_{N_c=r}$. If any nonzero weight remains, let $R$ be its largest rate. The first positive slope jump occurs at $u=\log 2/R$ because every slower term still has argument below $\log2$. The right derivative minus the left derivative is $J=w_R R\log 2/(\sqrt2 Z)$. Its location gives $R$ and its signed height gives the integer $w_R$. Subtract the whole function $w_R M(sR)$ and read the first positive corner of the residual. One such record per nonzero weight recovers all visible rates. If the data consist only of the location and height of each successive first corner, three distinct rates need three records in the worst case. Fix the larger two rates and their weights. The third rate can vary continuously below them while the first two records stay fixed. A corner record requires a population delay scan resolving one-sided slopes. Every finite catalogue gives a smooth cosine sum.

For three distinct rates, weight $-2$ identifies the center and the two outer rates form an unordered pair. Equal outer rates distinct from the center give $+2,-2$. A center equal to one outer rate gives $-1,+1$, with $-1$ marking their common rate. If all three are equal, $C$ vanishes identically and every common positive rate fits. Other prime corners can cancel completely in the original curve. Take $N_-=N_+=2,\ N_c=4$. At $s=\log2$ the arguments reach $\log4$ and $\log16$. Since $2\Lambda(4)/\sqrt4=4\Lambda(16)/\sqrt{16}=\log2$, the total slope jump there vanishes. Successive subtraction still identifies the two rates at $\log2/4,\log2/2$.

<a id="mirror-three-station-origin-and-anchor"></a>

**Can an origin reading replace a corner scan, and which station needs a label?** `ARGUED` For the [three-station contrast](#mirror-three-station-first-prime-inverse), the full-spectrum expansion $M(t)=1+t\log t/(2Z)+O(t)$ at the origin gives a rate reading
$$
 S=2Z\lim_{s\downarrow0}\frac{C(s)}{s\log s}=N_-+N_+-2N_c=\sum_r w_r r .
$$
For three distinct rates, the first two residual corners give $(r_1,w_1),(r_2,w_2)$. The third weight is $w_3=-w_1-w_2$ and its rate is $(S-w_1r_1-w_2r_2)/w_3$. If the first two weights sum to zero, the three clocks have exhausted their weight pattern and no third rate is needed. If exactly two distinct rates are known to be present, the first corner and $S$ suffice. With three distinct rates, one corner and $S$ can still be ambiguous. With central rate $4$, take outer rates $1,3$ or $3/2,5/2$. Both configurations have the same first corner and $S=-4$. The counts here refer to features of a population curve, each requiring a set of delays. [Logarithmic expansion at the origin](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

The full $C$ is invariant under interchanging the outer stations. Retain a first corner $u_-$ of the labeled negative-side channel $M(sN_-)$ as well. It gives $N_-=\log2/u_-$ and assigns the two outer rates. When $C$ vanishes identically, this also supplies the three clocks’ common rate. Given a prior upper bound $N_-\le B$, even a single labeled population mean suffices. The analytic remainder in the local explicit formula gives $M'(t)=\log t/(2Z)+O(1)$, so $M$ decreases strictly on some $(0,t_0)$. Choose $0<s<t_0/B$ and invert $M(sN_-)$ on that known monotone interval. For two candidate outer rates $a,b$, an absolute error below $|M(sa)-M(sb)|/2$ in this reading suffices to distinguish them. If only $C$ is retained, no precision resolves the ordering of unequal outer rates.

Even absolute, labeled rates at all three stations leave freedom in the field between them. In static spatial arclength coordinates $x=-h,0,h$, the positive lapse functions $1+z/4$ and $1+z/4+z^2(1-z^2)/8$ with $z=x/h$ agree at the three stations. For the metric $-N^2dt^2+dx^2$, their central scalar curvatures are respectively zero and $-1/(2h^2)$, yet every spectral dwell mean and every corner here agrees. These data test the rates at the stations. Proper time along a route also depends on the intervening metric and the worldline. [Three stationary clocks and curvature](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-static-three-clock-curvature)

## Three-station clock calibration and spectral drift {#mirror-reunion-study-station-spectrum}

<a id="mirror-three-clock-affine-spectral-sign"></a>

**Three equally spaced stationary clocks have rates in arithmetic progression. Do their readings from a probe tuned to zeta-zero ordinates also form an arithmetic progression?** `MODEL` Take positive rates $A-d,A,A+d$ with $0<d<A$. At each station use the local stationary clock to set the delay for a calibrated cosine mean $M$ over the same coordinate duration $s$. Compare $C(s)=M(s(A-d))+M(s(A+d))-2M(sA)$. The zero ordinates specify the detector preparation. The three means can be measured in separate trials. For each nonempty fixed finite table of paired zeros with positive weights, the cosine expansion gives $C(s)=-\mathbb E(\gamma^2)d^2s^2+O(s^4)$.

`ARGUED` With the book's classical RH input, the width-one full paired spectrum has a [local explicit formula](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm). At positive delays, $ZM(t)=H(t)+\tfrac12\sinh(t)\log t$, where $H$ is analytic at zero and $Z$ is total spectral mass. The three-station contrast cancels the constant, linear and $s\log s$ terms, giving

$$
\lim_{s\downarrow0}\frac{2Z C(s)}{s}
=(A-d)\log(A-d)+(A+d)\log(A+d)-2A\log A>0 .
$$

The strict sign follows from strict convexity of $x\log x$. At sufficiently short positive delays each fixed finite table gives a negative reading, while the full spectrum gives a positive one. The first positive corner occurs at $s=(\log2)/(A+d)$. Only the fastest clock reaches the prime two there. Its right-minus-left derivative jump is $(A+d)\log2/(Z\sqrt2)$.

`CERT` A fixed delay also allows a numerical comparison. Take $A=1,\ d=1/2,\ s=2/25$. Each ordinate $\gamma$ contributes $2\cos(s\gamma)(\cos(s\gamma/2)-1)$. The first pair gives $-0.1326<C<-0.1325$. Use the [first 10142 positive ordinates and total mass bound](#mirror-reunion-four-strip-zero-sign-test), enclosing each ordinate within $3\cdot10^{-9}$ of its tabulated value. Sum with weights $2/(1+\gamma^2)$ and outward rounding. The prefix mass exceeds $0.04586940$. Since the total mass is below $0.04614$, the omitted mass is less than $0.00027060$. The omitted numerator has magnitude at most four times that mass. The full spectrum gives $0.1423<C<0.1906$. Absolute errors up to $0.03$ in each measured mean change the contrast by at most $0.12$, so its sign still distinguishes the first pair from the full spectrum.

<a id="mirror-three-station-common-drift-resolution"></a>

**How can two or three dwell clocks remove instrument drift at three finite delays?** `MODEL` Sample every labeled channel $i$ synchronously at $s_j=u+jh$ for $j=-1,0,1$ and $u>h>0$. The raw record is $y_{ij}=M(N_i s_j)+d(s_j)+a_i+b_i s_j+e_{ij}$. The additive drift $d$ is common to all channels. Each channel has its own unknown offset and linear trend $a_i,b_i$, with raw errors $|e_{ij}|\le\epsilon$. Use the common gain calibration of the [three-station spectral means](#mirror-three-station-first-prime-inverse). Let $K_i=y_{i,-1}-2y_{i,0}+y_{i,1}$. Then $K_i-K_l$ cancels both the common drift and the channel-specific affine terms, with error at most $8\epsilon$. A smooth common drift can take arbitrary values at the three exposures by quadratic interpolation. If channel $i$ also has a remainder with second derivative bounded in magnitude by $L_i$, adding $(L_i+L_l)h^2$ to the difference error gives a sufficient bound.

`ARGUED` For two specified rate assignments let $F_{ij}$ be the difference of their theoretical net readings, $k_i=F_{i,-1}-2F_{i,0}+F_{i,1}$ and $W=\max_i k_i-\min_i k_i$. After allowing the common drift and channel-specific affine terms, the minimum distance between the two noiseless assignments in the raw maximum norm is exactly $W/8$. A difference of two rows followed by the three-point difference has absolute coefficient sum eight, giving the lower bound. Set $m=(\min k_i+\max k_i)/2$ and choose a common drift with second difference $m$. The remaining row $i$ has second difference $k_i-m$. Subtracting an affine function can leave precisely $(1,-1,1)(k_i-m)/4$, attaining the bound. Thus with separately bounded arbitrary raw errors, guaranteed discrimination holds exactly when $W>16\epsilon$. At equality the midpoint of two nearest noiseless records fits both assignments. One channel allows the drift to absorb any three sampled values. With just two delay settings, each channel’s affine adjustment absorbs any difference. This model therefore requires at least two channels and three synchronous settings for discrimination to be possible.

<a id="mirror-three-station-prime-drift-margin"></a>

**Can three finite delays reliably label a fast and a slow clock channel?** `CERT` Restrict the decision to the two candidate rates $1,2$. Set $u=\log2/2$, $h=1/8$ and use [three synchronous exposures](#mirror-three-station-common-drift-resolution) with the full width-one Poisson zero law. Write $Q_r=M(r(u-h))-2M(ru)+M(r(u+h))$ and $D=Q_2-Q_1$. The fast channel crosses $\log 2$ within its scan, with the next corner at $\log3$ outside. The slow channel stays below the first prime. The finite difference also contains the smooth contribution. It tests these two rate templates.

For the [first 10142 tabulated positive ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/), enclose each height within $3\cdot10^{-9}$ of its entry. Accumulate $Z_n=\sum w_\gamma$ and $P_n=\sum w_\gamma f(\gamma)$ with outward rounding, where $w_\gamma=2/(1+\gamma^2)$ and
$$
 f(\gamma)=-4\cos(2u\gamma)\sin^2(h\gamma)+4\cos(u\gamma)\sin^2(h\gamma/2).
$$
This gives $0.04586940495<Z_n<0.04586940499$ and $0.05441077<P_n<0.05441079$. Since $|f|\le8$, the omitted numerator has absolute value at most $8(0.04614-\inf Z_n)$. Dividing the full numerator interval by $Z\in[\inf Z_n,0.04614]$ gives $1.13233<D<1.23341$. The same prefix normalized on its own gives $1.18620<P_n/Z_n<1.18622$. [Complete spectral mass bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

If the two labeled rates are $(2,1)$ or $(1,2)$, the sign of $K_1-K_2$ identifies their order. Discrimination is guaranteed when every raw error satisfies $\epsilon<D/8$. This is the exact threshold under arbitrary common drift and separate affine channel drifts. With exactly one fast clock among three, choose the channel with largest $K_i$. The same $\epsilon<D/8$ guarantees the correct choice, and any two candidate positions admit a common record at the boundary. If the decision must also distinguish three slow clocks from a fast clock at a specified station, the exact threshold becomes $D/16$. Thus raw errors below $0.14154$ and $0.07077$, respectively, suffice for the full spectrum. These bounds apply to the two specified rates with synchronous readings and calibrated channel gains.

<a id="mirror-three-station-drift-channel-bounds"></a>

**How can a candidate rate assignment be tested when exposure errors and drift curvature vary by channel?** `ARGUED` Use the [synchronous differences](#mirror-three-station-common-drift-resolution). Each raw error ranges separately over $[-\epsilon_{ij},\epsilon_{ij}]$. Each channel has a smooth drift with $|d_i''|\le L_i$ and unrestricted offset and slope, together with an arbitrary common drift. For a candidate rate assignment $A$, compute its theoretical second differences $Q_i^A$. The full allowance for independent perturbations on channel $i$ is
$$
 t_i=\epsilon_{i,-1}+2\epsilon_{i,0}+\epsilon_{i,1}+L_i h^2 .
$$
The observed $K_i$ are compatible with $A$ exactly when the closed intervals $[K_i-Q_i^A-t_i,\ K_i-Q_i^A+t_i]$ have a common point. That point is the common drift’s second difference. The second difference integrates $d_i''$ against a triangle of area $h^2$. Constant second derivatives realize the whole interval $[-L_i h^2,L_i h^2]$, and the separate exposure errors likewise span their allowance. An affine term fits whatever remains in each row with zero second difference. This gives a compatibility test for all three original readings.

Put $k_i=Q_i^A-Q_i^B$. Two assignments admit a common record exactly when the intervals $[k_i-2t_i,k_i+2t_i]$ intersect jointly. A finite family of closed intervals on the real line has a common point precisely when every pair intersects. Guaranteed discrimination therefore requires and suffices that some pair $i,l$ satisfy $|k_i-k_l|>2(t_i+t_l)$. For example, use the [prime-two window](#mirror-three-station-prime-drift-margin) to test whether one specified channel has changed from slow to fast, keeping the other clocks as references. Take $t_i=0.30$ on that channel and $0.20,0.60$ on the two references. The first reference gives a threshold of $1.00$, below the certified $D>1.13233$. The other reference alone gives a threshold of $1.80$, above $D<1.23341$, and admits a shared record. The independent error calibration thus determines what an extra reference clock contributes.

## Static clock rates and tidal shear along a route {#mirror-reunion-study-tidal-shear}

<a id="mirror-two-orthogonal-clock-tidal-vector"></a>

**Which readings agree for a direct comparison and for two comparisons along perpendicular legs?** `MODEL` Extend the [radial station experiment](#mirror-reunion-redshift-acceleration-curvature) to a static metric with Euclidean spatial rulers, $ds^2=N(x,y)^2dt^2-dx^2-dy^2$, where $N$ is positive and twice continuously differentiable. Use units with light speed one. Each station records its stationary acceleration $\mathbf g=\nabla\log N$ in the same parallel spatial frame. From $p$ to $q$ measure the stationary clock-rate ratio $r_{pq}=N(q)/N(p)$. For light emitted at the starting station, the ratio of received to emitted frequency is $1/r_{pq}$. Multiply the final accelerometer reading by the stationary clock-rate ratio $r_{pq}$ and subtract the initial one, calling the difference $\mathbf T_{pq}$. For every piecewise smooth route $\Gamma$,

$$
\mathbf T_{pq}=r_{pq}\mathbf g(q)-\mathbf g(p)
=\frac{\nabla N(q)-\nabla N(p)}{N(p)}
=\frac{1}{N(p)}\int_{\Gamma}(\operatorname{Hess}N)\,d\mathbf x .
$$

`ARGUED` The two readings compose as $r_{pu}=r_{pq}r_{qu}$ and $\mathbf T_{pu}=\mathbf T_{pq}+r_{pq}\mathbf T_{qu}$. The weight converts the second comparison to the starting clock's scale. A direct route and two perpendicular legs give the same endpoint readings. In a square of side $h$ take $p=(0,0),\ q=(h,0),\ u=(h,h)$ and choose $N=1+\lambda xy$ positive throughout the square. The first acceleration difference is $(0,\lambda h)$ and the second is $(\lambda h,0)$, with $r_{pq}=1$. Their sum is exactly the direct reading $(\lambda h,\lambda h)$. Moving the station in the $x$ direction changes its $y$ component, revealing the mixed second derivative. With the convention $\operatorname{Hess}N/N$ for the tidal tensor, both diagonal entries vanish and the off-diagonal entry is $\lambda/N$. For freely falling particles initially at rest in the local stationary frame, an infinitesimal separation $\xi^x$ along $x$ gives the geodesic-deviation component $(D^2\xi/d\tau^2)^y=-(\lambda/N)\xi^x$. Any nonzero $\lambda$ gives agreement of endpoint comparisons in the presence of local tidal shear. The composition rule concerns calibrated stationary readings. The proper time accumulated by a traveling clock requires integrating along its worldline.

## Orthogonal apertures, returns and transported directions {#mirror-reunion-study-orthogonal-readouts}

<a id="mirror-quarter-hop-finite-aperture"></a>

**What fraction of two orthogonal hops enters a finite window about the one-hop equator?** `MODEL` Fix a start $p$ on the unit quaternion sphere $S^3$. Choose a midpoint $v$ uniformly on the unit two-sphere in $p^\perp$, then choose the endpoint $w$ uniformly on the unit two-sphere in $v^\perp$. Each leg is a great-circle quadrant. The rule makes adjacent stations orthogonal. Requiring the tangents of the arcs to meet at a right angle additionally gives the book's [right-turn preparation](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations).

Put $t=p\cdot w$ and normalize the projection onto the starting equator as $n=(w-tp)/\sqrt{1-t^2}$. Since $p\perp v$, conditional on $v$ the value $t$ is the coordinate along a unit axis of a point uniform on a two-sphere. It is uniform on $[-1,1]$. At fixed $t$ the rotations fixing $p$ still act transitively on its equator, so $n$ is uniform there and independent of $t$. The exceptional values $t=\pm1$ have probability zero.

`ARGUED` A window $|t|\le\varepsilon$, with $0<\varepsilon\le1$, accepts exactly a fraction $\varepsilon$ of trials. Recording just the projected direction $n$ among accepted trials reproduces the one-hop endpoint distribution at every positive aperture. Recording the original longitudinal component as well gives a conditional mean square of $\varepsilon^2/3$, compared with zero after one hop. At a generic fixed endpoint $w$, the midpoint $v$ remains uniform on the unit circle in $p^\perp\cap w^\perp$. Rotations fixing $p,w$ preserve the preparation and act transitively on that circle. Its conditional measure also gives a geometric interpretation of the zero-width slice. These paths carry positive probabilities. A coherent quantum path sum requires amplitudes and phases for the individual paths.

<a id="mirror-four-ray-random-hop-test"></a>

**Can a return measurement against the starting ray distinguish four native rays from the full quaternion sphere?** `MODEL` Start at $p=1$. In the continuous preparation, draw each new station uniformly on the two-sphere perpendicular to the current one. In the discrete preparation, use the [four orthogonal rays accessible in §38.18](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-native-joint-subgroup), $1,i,j,k$, and move uniformly to one of the other three rays. Let $w_n$ be the endpoint after $n$ hops and $Q_n=|p\cdot w_n|^2$ its projection success probability. Given the current point, the projection of $p$ onto its orthogonal space has squared length $1-Q_n$. Isotropy divides this equally among three orthogonal coordinates in expectation. In the discrete walk, leaving the start gives zero return probability for that step, and from any other ray one of the three choices returns to the start. Both preparations therefore give

$$
\mathbb E(Q_{n+1}\mid Q_n)=\frac{1-Q_n}{3},\qquad
\mathbb E Q_n=\frac14+\frac34(-1/3)^n .
$$

`ARGUED` After two hops a single preparation returns with probability $1/3$ in both models. Prepare two product copies of the same sampled endpoint and project each onto $p$. Both succeed with probability $\mathbb E Q_2^2$. On the continuous sphere $p\cdot w_2$ is uniform on $[-1,1]$, giving fourth moment $1/5$. On the discrete rays $Q_2$ is zero or one and its second moment is $1/3$. Sharing one endpoint gives a gap of $2/15$ in the double-success probability. Redrawing the endpoint independently gives $1/9$ in both cases. The instruments can stay fixed throughout this comparison. The joint preparation determines what they can distinguish.

<a id="mirror-right-turn-midpoint-vector"></a>

**Can one direction marker reveal which midpoint a path visited?** `MODEL` On the round unit quaternion sphere use signed endpoints $p=1$ and $u=i$. The direct arc is a great-circle quadrant. A route through $m$ consisting of two quadrants has $m\perp p,u$. Its midpoints range over the circle $m=j\cos\theta+k\sin\theta$, and the legs meet orthogonally. Parallel transport the same initial unit tangent vector $u$ along each route using the round Levi-Civita connection.

`ARGUED` The direct arc is $p\cos t+u\sin t$. Its unit tangent starts at $u$ and ends at $-p$. The first leg through $m$ lies in $\operatorname{span}(p,m)$, so the constant vector $u$ is perpendicular to its plane and reaches $m$ unchanged. The second leg is $m\cos t+u\sin t$. Its initial tangent $u$ ends at $-m$. Calling the final transported vector $V$, the direct arc gives $|\langle V,p\rangle|^2=1$ and every path through a midpoint gives zero. The vector gap is always $\sqrt2$. Recording the full oriented vector recovers the midpoint as $m=-V$. An instrument that records only the unoriented line recovers the midpoint ray. The endpoint position agrees across the entire family. The directional comparison requires carrying a reference along the route.

<a id="mirror-finite-aperture-right-turn-continuation"></a>

**Can one more turn distinguish paths that display the same projected direction inside the observer's window?** `MODEL` Use the [finite-aperture midpoint experiment](#mirror-quarter-hop-finite-aperture). The two-hop path goes from $p$ through $v$ to $w$ and passes when $|t|\le\varepsilon$, where $t=p\cdot w$ and $0<\varepsilon\le1$. The instrument displays the normalized projection of $w$ into $p^\perp$ while the traveler remains at $w$. Continue from the actual endpoint by a great-circle quadrant whose initial tangent is perpendicular to the incoming tangent. Draw its endpoint $z$ uniformly on the unit circle in $v^\perp\cap w^\perp$. The direct path has predecessor $p$, so the same continuation rule gives $p\cdot z=0$.

`ARGUED` On the two-hop path $p\perp v$. Its projection into the continuation plane has length $\sqrt{1-t^2}$. With $\phi$ uniform on the circle, the conditional law of $p\cdot z$ at fixed $t$ is therefore $\sqrt{1-t^2}\cos\phi$. In the accepted population $t$ is uniform on $[-\varepsilon,\varepsilon]$, giving

$$
\mathbb E\!\left[(p\cdot z)^2\,\middle|\,|t|\le\varepsilon\right]
=\frac12\left(1-\frac{\varepsilon^2}{3}\right).
$$

The fully open window gives $1/3$. As the aperture shrinks to zero the acceptance probability tends to zero and the conditional reading tends to $1/2$. Thus the same projected direction law at every aperture can coexist with a detectable memory of the route after one common continuation. The actual endpoint and incoming path specify the plane for that continuation.

## Coherent midpoint amplitudes and winding {#mirror-reunion-study-coherent-winding}

<a id="mirror-coherent-midpoint-fourier-modes"></a>

**Which phases can be read when paths through different midpoints recombine coherently?** `MODEL` Fix the [endpoints and transported marker of the right-turn paths](#mirror-right-turn-midpoint-vector). Give the midpoint circle the normalized measure $d\theta/(2\pi)$. Add a coherently controlled midpoint label. Its joint wave function with the direction marker is $\Psi_d(\theta)=-e^{\mathrm i d\theta}(j\cos\theta+k\sin\theta)$, where $d$ is a prescribed integer. Here $\mathrm i$ is the complex phase unit and $j,k$ are orthogonal unit vectors in the marker space. The joint state has norm one. Fix a common oriented $j,k$ frame and use integer $\ell$. Reading the label in the orthonormal modes $e^{\mathrm i\ell\theta}$ gives the unnormalized marker amplitude

$$
V_\ell=\int_0^{2\pi}e^{-\mathrm i\ell\theta}\Psi_d(\theta)\frac{d\theta}{2\pi}.
$$

`ARGUED` Expanding each sine and cosine into two exponentials gives $V_{d+1}=-(j-\mathrm i k)/2$ and $V_{d-1}=-(j+\mathrm i k)/2$, with all other amplitudes zero. The unconditional probability is $\|V_\ell\|^2$, giving one half for each mode. Reading the marker alone gives a reduced state with equal weight on $j$ and $k$, independent of $d$. The joint readout therefore detects a winding number hidden from the marker. If the midpoints are restricted to the four calibrated signed directions at $\theta=0,\pi/2,\pi,3\pi/2$, replacing the normalized integral by the four-sample mean $\tfrac14\sum$ gives a discrete Fourier readout retaining just the residue classes $d\pm1$ modulo four, each with probability one half. Adding four to $d$ preserves every amplitude in the four-point preparation and moves each mode of the continuous preparation by four. Four-point mode probabilities alone also coincide for $d$ and $d+2$. Each broken path has spatial length $\pi$. A comparison of proper times further requires a spacetime metric and specified motion. This path sum depends on the specified measure, phase and readout.

<a id="mirror-midpoint-winding-one-shot"></a>

**How many trials does it take to read the winding of a coherent midpoint preparation?** `MODEL` In the [coherent midpoint circle](#mirror-coherent-midpoint-fourier-modes) measure both the label's Fourier mode $\ell$ and the marker in its two circular polarizations $h_\pm=(j\mp\mathrm i k)/\sqrt2$. The two marker states are orthogonal in the complex inner product. Let the prepared winding be an integer $d$.

`ARGUED` The only joint outcomes are $(d+1,h_+)$ and $(d-1,h_-)$, each with probability one half. Subtracting one from $\ell$ for the positive polarization and adding one for the negative polarization recovers $d$ in one trial. On four equally spaced midpoints, the same rule gives $d\bmod4$. The preparation and polarization measurement supply the phase reference.

After discarding the direction marker, the continuous label is an equal mixture of the two modes adjacent to $d$. If $d$ and $d+2$ are equally likely alternatives, the common mode $d+1$ occurs with probability one half and only the other half of trials identifies the candidate. The optimal single-trial success probability is $3/4$. Both reduced states are diagonal in the mode basis, so the bound applies to every measurement on the label alone. On four midpoints the two candidates have identical pairs of modes and the label reveals only the parity of the winding. The four-point joint readout still distinguishes these two candidates exactly.

<a id="mirror-midpoint-aperture-winding-overlap"></a>

**How much winding information survives if the observer accepts a fixed fraction of midpoint paths?** `MODEL` On the [coherent midpoint circle](#mirror-coherent-midpoint-fourier-modes) compare integer windings $d$ and $d+k$, with $k\ne0$. Let a window transmit each path coherently with real amplitude $\sqrt{w(\theta)}$, $0\le w\le1$. Record that the path passed and leave its position unresolved. Both preparations pass with probability $\alpha=\int w(\theta)\,d\theta/(2\pi)>0$. Since the direction marker has unit norm at every midpoint, the transmitted joint states have overlap

$$
F_k=\frac{1}{2\pi\alpha}\int_0^{2\pi}w(\theta)e^{\mathrm i k\theta}\,d\theta,\qquad
0\le |F_k|\le\frac{\sin(\pi\alpha)}{\pi\alpha}.
$$

`ARGUED` Rotate the complex plane to the direction of $F_k$. The objective is then the integral of $\cos(k\theta-\beta)$ at fixed total weight. Moving weight from a lower cosine value to a higher one increases the integral. Set $w=1$ where $\cos(k\theta-\beta)\ge\cos(\pi\alpha)$ and zero elsewhere. For any nonzero integer $k$ the phase covers the circle uniformly, giving the stated sine factor. The constant window $w=\alpha$ gives zero overlap. Convex combinations of these two windows realize every intermediate magnitude. For equal prior probabilities the optimal success probability conditional on passage is $(1+\sqrt{1-|F_k|^2})/2$.

Four equally spaced midpoints give an extreme example. Set $k=2$ and transmit two of the four midpoints. Adjacent points have opposite values of $e^{2\mathrm i\theta}$, so the normalized overlap is zero and discrimination is perfect. Opposite points have the same phase factor, giving unit overlap and optimal success probability $1/2$. Both windows transmit half the paths. The choice of directions accounts for the difference.

## Spectral parity, lost modes and finite-trial evidence {#mirror-reunion-study-parity-loss}

<a id="mirror-midpoint-rh-parity-clock"></a>

**How can a binary measurement couple a zero clock to the coherent right-turn experiment?** `MODEL` Fix an integer winding $d$ in the [joint midpoint preparation](#mirror-coherent-midpoint-fourier-modes). In each trial draw one signed zero ordinate $\gamma$ and use it for all coherent midpoint components. Program a delay $T+a\cos\theta$ at angle $\theta$, with $T\ge a>0$. The common phase $e^{\mathrm i\gamma T}$ drops out of the probabilities. If the observed mode is $\ell$ and the circular polarization sign is $\sigma=\pm1$, put $n=\ell-d-\sigma$. Removing the known shift leaves the squared Fourier coefficients of the unit phase function $e^{\mathrm i a\gamma\cos\theta}$ as the conditional law of $n$. These are the weights $J_n(a\gamma)^2$ from the [circular autocorrelation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer), where $J_n$ is the Bessel function of the first kind.

`ARGUED` A half-turn translation multiplies mode $n$ by $(-1)^n$. Taking the inner product of the translated phase function with itself at the original angle gives an odd-mode probability that can be counted directly. Writing $M(t)=\mathbb E\cos(\gamma t)$ gives

$$
P_{\rm odd}(a)=\frac12\left(1-\frac1{2\pi}\int_0^{2\pi}M(2a\cos\theta)\,d\theta\right).
$$

Each fixed nonempty finite zero table gives $P_{\rm odd}(a)=a^2\mathbb E(\gamma^2)/2+O(a^4)$. For the width-one full spectrum using the book's classical RH input, let $Z$ be the total normalizing mass. The [expansion at zero](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $M(t)=1+|t|\log|t|/(2Z)+O(|t|)$. Averaging $|\cos\theta|$, whose mean is $2/\pi$, gives $P_{\rm odd}(a)=a\log(1/a)/(\pi Z)+O(a)$. At a single frequency, Parseval's identity for the angular derivative gives $\mathbb E(n^2\mid\gamma)=a^2\gamma^2/2$. With pair weights proportional to $2/(1+\gamma^2)$ the full spectrum has $\mathbb E(n^2)=\infty$ at every $a>0$, while the parity probability remains defined.

<a id="mirror-rh-midpoint-mode-tail"></a>

**What fraction of a full-spectrum zero-clock preparation escapes a finite window of angular modes?** `MODEL` Fix $0<2a<\log2$ in the [midpoint phase readout](#mirror-midpoint-rh-parity-clock). Write $p_n=\mathbb E J_n(a\gamma)^2$ for the mode probabilities of the width-one full paired spectrum. By [circular autocorrelation](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-hopf-observer), $p_n$ is the $n$th Fourier coefficient of $H(\phi)=\mathbb E_\theta M(a x\cos\theta)$, where $x=2|\sin(\phi/2)|$ and $\theta$ is uniform.

`ARGUED` Let $Z$ be total spectral mass. The [analytic decomposition of the explicit formula at zero](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives the first logarithmic term $[a/(\pi Z)]x\log x$ in $H$. Its coefficient uses $\mathbb E|\cos\theta|=2/\pi$. After this term is subtracted the first derivative has bounded variation. Indeed, near zero one can expand the analytic part in $x$ and average $\sinh(a x|\cos\theta|)\log(a x|\cos\theta|)$. The next logarithmic term is $O(x^3\log x)$ and a linear term contributes only a finite corner at zero. At the other angles all delays are below the first prime and the profile is smooth. The remainder therefore has Fourier coefficients $O(n^{-2})$. For $n\ge1$ the coefficient of $x^\alpha$ near $\alpha=1$ is

$$
-\frac{\Gamma(\alpha+1)\sin(\pi\alpha/2)}{\pi}\,
\frac{\Gamma(n-\alpha/2)}{\Gamma(n+1+\alpha/2)} .
$$

This follows from the beta integral for the cosine coefficient. Differentiating in $\alpha$ and using the gamma-ratio asymptotic gives $(\log n+O(1))/(\pi n^2)$ for the coefficient of $x\log x$. Thus, at fixed $a$ as the integer window size $B$ grows,

$$
p_n=\frac{a}{\pi^2Z}\frac{\log|n|}{n^2}+O(n^{-2}),\qquad
\Pr(|n|>B)\sim\frac{2a}{\pi^2Z}\frac{\log B}{B}.
$$

Summing over the two sides also gives $\mathbb E[|n|\mathbf1_{|n|\le B}]\sim a(\log B)^2/(\pi^2 Z)$. The positive absolute moment $\mathbb E|n|^r$ is finite precisely for $0<r<1$. These are full-spectrum asymptotics in the stated amplitude range.

<a id="mirror-rh-midpoint-fifty-two-trials"></a>

**How many independent trials suffice to distinguish the first zero pair from the full spectrum by mode parity?** `MODEL` Set $a=1/40$ in the [midpoint zero-clock measurement](#mirror-midpoint-rh-parity-clock). In each independently prepared trial read one mode parity. Assume calibrated measurements and the two promised preparations, the first zero pair and the width-one full paired spectrum. For an ordinate $\gamma$ the odd-mode probability is $[1-J_0(\gamma/20)]/2$.

`CERT` The first pair has odd-mode probability below $0.06052$. The full-spectrum probability exceeds $0.21792$. For verification use the first 32 pairs from the [tabulated ordinates and total mass bound](#mirror-reunion-four-strip-zero-sign-test). Enclose each positive ordinate within $3\cdot10^{-9}$ of its tabulated value. Put $y=\gamma/20$ and sum $J_0(y)=\sum_{k\ge0}(-1)^k(y/2)^{2k}/(k!)^2$ through $k=40$ using interval arithmetic. These ordinates have $0<y<7$, so the absolute remainder is bounded by the magnitude of the term at $k=41$. Weight each odd probability by $2/(1+\gamma^2)$, sum and divide by the upper total mass bound $0.04614$. The resulting lower endpoint exceeds $0.2179254$. The first 32 pairs have mass above $0.03470583$, so the omitted mass is below $0.01143417$. Each omitted odd probability lies in $[0,1]$, so its weighted contribution can be dropped for this lower bound.

`ARGUED` Run 52 trials. Classify the preparation as the full spectrum if at least seven outcomes are odd, and as the first pair otherwise. Under the first pair, the error probability is bounded by the upper tail $\Pr(X\ge7)<0.03639$ of $\operatorname{Bin}(52,0.06052)$. Under the full spectrum it is bounded by the lower tail $\Pr(X\le6)<0.04535$ of $\operatorname{Bin}(52,0.21792)$. Both bounds use finite binomial sums and their monotonicity in the success probability. They quantify sampling error under the specified independent preparation.

## Prime-power signals on the circle and four directions {#mirror-reunion-study-prime-responses}

<a id="mirror-midpoint-parity-prime-abel"></a>

**What becomes of a prime-power signal after averaging over the midpoint circle, and what does a scan recover?** `MODEL` Set $R=2a$ and use the [odd-mode population probability](#mirror-midpoint-rh-parity-clock) to define $G(R)=1-2P_{\rm odd}(R/2)$. Since $M$ is even, changing the angular cosine variable to the delay $t$ gives

$$
G(R)=\frac{2}{\pi}\int_0^R\frac{M(t)}{\sqrt{R^2-t^2}}\,dt,\qquad
\int_0^s\frac{R\,G(R)}{\sqrt{s^2-R^2}}\,dR=\int_0^s M(t)\,dt .
$$

`ARGUED` After exchanging the integrals, the inner integral is $\int_t^s R\,dR/\sqrt{(s^2-R^2)(R^2-t^2)}=\pi/2$, by substituting $R^2=t^2+(s^2-t^2)y$. Absolute integrability follows from $|M|\le1$. An exact continuous scan therefore recovers $M(s)$ after one differentiation. If the uniform error in $G$ is at most $\delta$, the recovered **integrated reading** $\int_0^s M$ has error at most $s\delta$. This bound applies before differentiation.

At $b=\log(p^k)>0$ the [full-spectrum explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives a derivative jump $J=\log(p)/(Z\sqrt{p^k})$ in $M$. After subtracting a smooth background, its new right-hand term begins with $J(t-b)$. Put $R=b+h$ and substitute $t=b+hy$. Since $\int_0^1 y/\sqrt{1-y}\,dy=4/3$, the new term in $G$ is

$$
\frac{8J}{3\pi\sqrt{2b}}\,h_+^{3/2}+O(h_+^{5/2}),\qquad h_+=\max(h,0).
$$

The contribution of delays bounded away below $b$ is smooth at $b$, including the integrable origin logarithm. The first derivative of $G$ stays continuous at the prime-power location. Its centered second difference divided by $h^{3/2}$ converges to the displayed coefficient. The first prime occurs at instrumental amplitude $a=(\log2)/2$.

<a id="mirror-four-midpoint-prime-corners"></a>

**How do prime corners appear when the midpoint circle is replaced by four directions?** `MODEL` In the [zero-clock parity measurement](#mirror-midpoint-rh-parity-clock), prepare four signed angles $\theta_j=\delta+j\pi/2$, $j=0,1,2,3$, in a uniform coherent superposition. Calibrate their delays $T+a\cos\theta_j$. Measure the four-point Fourier mode and circular polarization, then remove the known winding and polarization shifts. A residue modulo four determines the remaining mode's parity. Put $R=2a$, $c=\cos\delta,\ s=\sin\delta$ with $0\le\delta\le\pi/4$. A half-turn exchanges the two pairs of opposite labels, so

$$
G_{4,\delta}(R)=1-2P_{\rm odd}(R/2)=\tfrac12\bigl(M(cR)+M(sR)\bigr).
$$

`ARGUED` At orientation $\delta=0$ one has $M(R)=2G_{4,0}(R)-1$. At $\delta=\pi/4$ the reading is directly $M(R/\sqrt2)$. For the full centered width-one paired spectrum, the explicit formula gives the following corners. If $c>s>0$, the first corner is at $R=(\log2)/c$, with right-minus-left derivative jump $cJ_2/2$, where $J_2=\log2/(Z\sqrt2)$. The second location is the earlier of $(\log2)/s$ and $(\log3)/c$, with jumps added if they coincide. For instance, $c=4/5,\ s=3/5$ give the first two locations $5\log2/4$ and $5\log2/3$, both due to the prime two. The second jump is three quarters of the first. For equal rates the entire first jump is $cJ_2$. With the same zero input, the continuous circle gives a [three-halves power onset](#mirror-midpoint-parity-prime-abel) and the four directions retain a first-derivative jump. Changing the midpoint preparation tests the difference. A finite zero table gives an analytic four-point mean with zero derivative jump.

<a id="mirror-midpoint-prime-three-sample-noise"></a>

**Can three measurements at finite precision detect a prescribed prime-power response?** `MODEL` Use the [angular average](#mirror-midpoint-parity-prime-abel) $G=1-2P_{\rm odd}$ and measure at $b-h,b,b+h$, where $b=\log(p^k)$, $0<h<b$ and the window contains no other prime-power location. Compare two calibrated instrument models, one retaining the response of amplitude $J=\log(p)/(Z\sqrt{p^k})$ and one subtracting that known response. The local differential operator in the explicit formula is $\partial_t^2-1$, so a unit derivative jump contributes $\sinh(t-b)$ starting at $b$. Only the last of the three readings acquires the increment $JL_b(h)$, where

$$
L_b(h)=\frac2\pi\int_b^{b+h}\frac{\sinh(t-b)}{\sqrt{(b+h)^2-t^2}}\,dt
\ \ge\ \frac{8h^{3/2}}{3\pi\sqrt{2(b+h)}}.
$$

The lower bound uses $\sinh(t-b)\ge t-b$ and $b+h+t\le2(b+h)$. Each model can fit its own background $B$ with unknown offset and slope and an independently calibrated bound $|B''|\le K$. If each $G$ reading has absolute error at most $\epsilon$, uniform discrimination over this additive background and error model is possible exactly when

$$
J L_b(h)>2Kh^2+8\epsilon .
$$

`ARGUED` The second difference removes offset and slope. The background difference ranges over $[-Kh^2,Kh^2]$, all attained by quadratics. The errors contribute every value in $[-4\epsilon,4\epsilon]$. The sets of possible second differences are thus two such intervals displaced by the signal increment. If they overlap, take a common second difference. The two triples then differ by an affine function, which the backgrounds can absorb. Equality also permits a common record. For $p^k=2$ and $h=(\log3-\log2)/4$, the bound $Z<0.04614$ gives $JL_b(h)>0.230848$. With a calibrated $K\le10$ and absolute error at most $0.00316$ per $G$ reading, the three samples distinguish the models. For the raw odd-mode probabilities the corresponding sufficient error bound is $0.00158$ per reading.
