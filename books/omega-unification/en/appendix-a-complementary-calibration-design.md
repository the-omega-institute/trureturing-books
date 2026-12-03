# Choosing complementary calibration settings

The instrument reports the optimal box separation of the native Hopf probes. The first and second preparation centers have independent axial shift budgets $2v$ and $2u$, and $e$ bounds the common shift. Put $P=u+v$, $d=v-u$, $Q_+=e+2v$, and $Q_-=e+2u$. In the strict central balance branch, $\mathscr B(P,Q)$ is the optimal separation with the two minimizing center angles $Q$ and $\pi+Q-2P$ in the diagonal lab. The balanced preparations at $\pi/4$ and $3\pi/4$ yield $\mathscr B(P,Q_+)$ and $\mathscr B(P,Q_-)$, respectively. A central geodesic gap lies in $0<t_g<t_*$, and a central balance gap in $t_*<t_b\le\pi/4$. [Complementary preparation-angle inversion](https://github.com/the-omega-institute/trureturing-books/pull/5006)

## How do symmetric probes near a pole compare Gram blocks? {#ou-near-pole-sorted-gram-contrast}

**Near-pole Gram contrasts (`MODEL / ARGUED / CERT`).** Both preparations use the same eight positive zero ordinates, with $T_i=(\gamma_i/\gamma_0)^2$. Fix the two low sites at $t_0=1$ and $t_1=T_1$. Each preparation chooses one site in each of the six tail bands $[T_i-1/100,T_i+1/100]$ for $i=2,\ldots,7$. In each preparation, the masses satisfy $X_i\ge0$, $\sum_i X_i=1$, and $X_0+X_1\ge\delta^2$. The one-turn preparation must satisfy $X_0\ge3X_1$, and the two-turn preparation must satisfy $X_1\ge3X_0$. At each low site $j=0,1$ use the three probes $h_j+\sigma(\sqrt{t_j}-m\delta)$, $m=1,2,3$, for each $\sigma=\pm1$. Each fit may choose its own $|h_j|\le\delta/2$. Measure the six distinct entries of the block with kernel $K(x,y)=\sum_p w_p/[(x-p)(y-p)]$, where $w_{\pm\sqrt{t_i}}=X_i/2$. The two blocks at site $j$ share a gain $g_j\in[G,18G]$, where $G>0$. Each block has its own constant background and each entry can receive any additive error of magnitude at most $\varepsilon$ after gain. [Enclosures for the positive zero ordinates](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Use $c=(1,-2,1)$ and sort the two $c^{\mathsf T}Kc$ contrasts of the measured blocks at each labeled site. The six entry coefficients sum to zero and have absolute sum $16$. Thus two clean reports at maximum sorted-coordinate distance $D_{\rm read}$ can meet at their midpoint with per-entry error $D_{\rm read}/32$.

Set $s=T_1$, $a=T_2-1/100$, $b=T_7+1/100$, and $V=24875/7424$. The pair of poles at squared height $t$ contributes, per unit mass and gain, $\delta^4 k(r,t)$ to leading order at a different site of squared height $r$, where $k(r,t)=2[(\sqrt r-\sqrt t)^{-6}+(\sqrt r+\sqrt t)^{-6}]$. Write $(A,B,C,D)=(k(1,a),k(1,b),k(s,a),k(s,b))$ and $q=VD-3B$. For preparations $P$ (one turn) and $Q$ (two turns), constrain $(g_0^Q/g_0^P)(g_1^P/g_1^Q)$ to $[\kappa^{-1},\kappa]$ with $\kappa=9-[216(3VC-A-q/6)+24]\delta^4$.

At this setting the least per-entry error for agreement, divided by $G\delta^4$, tends to $(1/9+q/6)/[32(1+V/3)]$, about $0.002510665$ at the enclosure centers. The leading optimal low-site totals are $\delta^2$ for $P$ and $3\delta^2$ for $Q$. At this ratio the two gains at site $0$ and the gain for $Q$ at site $1$ can all tend to $G$, with the remaining gain tending to $9G$. The first site is centered to leading order and the second uses $|h_1|/\delta\to1/2$. This threshold uses deterministic entry errors and the signed preparation rule. [Asymptotic bound and independent entrywise calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7378957517)

## How do three native right-corner phases determine one Hopf axis? {#calibration-three-scale-corner-axis}

`MODEL` Use the same oriented unit axis $n$ in three independently prepared trials, with common quaternion coordinates $i,j,k$ fixed by left translation and a consistent phase sign. Give both legs of the right corner length $h$, $2h$ and $3h$ in the three respective trials. Start each trial at $q_t=(1+ti+tj+t^2k)/(1+t^2)$, where $t$ is the tangent of half that trial's leg length. The word endpoints of $W_i=(1,33)$ and $W_j=(1,65)$ specify the two short arcs. Close them with the reverse of the direct arc specified by $W_k=(1,14)$. Take the connection $\langle q^{-1}dq,n\rangle$. At leg length $s$ the signed phase integral is $J_n(s)=V(s)\cdot n$, where
$$
V(s)=(f-s\cos s,\ f\cos s-s,\ s\sin s),\qquad
f=\frac{\arccos(\cos^2 s)}{\sqrt{1+\cos^2 s}} .
$$
Even if the detector records only the complex phase $e^{-iJ_n}$, all three integrals lie in $(-\pi,\pi)$ for sufficiently small $h$, uniformly over unit axes. The principal argument then recovers the signed value with the specified convention. [Loop, connection and edge calculation](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`ARGUED` Form the matrix $A_h$ with rows $V(mh)^\mathsf{T}$ for $m=1,2,3$. The three readings are $A_h n$. Write $v_r=(1,2^r,3^r)^\mathsf{T}$. In the orthonormal basis $k,(2i-j)/\sqrt5,(i+2j)/\sqrt5$, the edge formula above gives the three columns
$$
h^2v_2+O(h^4),\qquad
\frac{\sqrt5}{3}h^3v_3+O(h^5),\qquad
-\frac{1}{5\sqrt5}h^5v_5+O(h^7).
$$
Since $v_2\times v_3=(36,-18,4)$ and $(v_2\times v_3)\cdot v_5=432$, the determinant satisfies $|\det A_h|\sim144h^{10}/5$. The cross product of the first two columns has order five, and both other column pairs have higher orders. The operator norm of the second exterior power, the product of the two largest singular values, is therefore asymptotic to $(\sqrt5/3)\|v_2\times v_3\|h^5$. Dividing the absolute determinant by that product gives
$$
\sigma_{\min}(A_h)\sim\frac{216}{5\sqrt{2045}}\,h^5 .
$$

Thus the three readings determine $n$ uniquely for every sufficiently small positive $h$. If the three phase integrals have a joint Euclidean error of at most $\varepsilon$, linear inversion has axis error at most $\varepsilon/\sigma_{\min}(A_h)$. Knowing that the axis has unit length still gives the same worst-case error order. Choose a right singular vector $v$ for the smallest singular value and a unit vector $w$ perpendicular to it. The two unit axes $\sqrt{1-r^2}\,w\pm rv$ have readings exactly $2r\sigma_{\min}(A_h)$ apart. At $r=\min(1,\varepsilon/\sigma_{\min}(A_h))$ both allow the same noisy record, giving every estimator a worst-case error of at least $r$. Uniform recovery as $h\to0$ therefore requires and is ensured by $\varepsilon=o(h^5)$. If only two scales $ah,bh$ are retained, their row cross product has leading term $(\sqrt5/3)a^2b^2(b-a)h^5(i+2j)/\sqrt5$. Thus they are independent for sufficiently small positive $h$. The two unit axes along $V(ah)\times V(bh)$ both give two zero readings. This line tends to the line through $i+2j$ as $h\to0$.

`MODEL` If the base scale has rational $t=\tan(h/2)$ with $0<t<2-\sqrt3$, the three preparations use $t$, $2t/(1-t^2)$ and $(3t-t^3)/(1-3t^2)$, all rational and in $(0,1)$. For example, $t=1/20$ gives $40/399$ and $1199/7940$ for the other two settings. This constructs the three initial states, gate endpoints and their inner products exactly. Each initial state is supplied by the preparation. The phase values come from the chosen connection and the signed readout along the arcs.

### Can squared phases from twelve native loops at one scale determine the axis line? {#calibration-tetrahedral-squared-phase-axis}

`MODEL` Keep the detector axis $n$ fixed and prepare twelve conjugates of the preceding right corner with the same leg length $h$. Address $30030$ cycles $i,j,k$. The words $W_i=(1,33)$ and $W_j=(1,65)$ give half-turns about the corresponding axes and generate the even coordinate sign changes. Write $P$ for one of the twelve resulting rotations. For the chosen native conjugation $q\mapsto u q\bar u$, prepare the conjugated initial state and word endpoints and traverse the conjugated short arcs. Conjugation is an isometry, so it preserves leg lengths, endpoint overlaps and logarithmic times. It sends $q^{-1}dq$ to $u(q^{-1}dq)\bar u$, so the loop integral vector becomes $PV(h)$. Rational initial coordinates give rational conjugated endpoints. The experiment rotates each loop with the detector calibration held fixed across trials. Rotating the detector axis along with the loop would preserve every inner product. [Native conjugations and edge convention](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

Suppose the detector reports the square of the real phase integral, $y_P=(n\cdot PV)^2$, where $V=(a,b,c)=V(h)$. A calibrated cosine detector also yields this reading at small phase. With $x=J^2$, the response $2(1-\cos J)=2(1-\cos\sqrt{x})=x+O(x^2)$ has a smooth inverse near zero. These readings require the specified detector response. [Frame readout with seven fixed rays](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-periodic-so3-extension)

`ARGUED` Give symmetric matrices the Frobenius norm and the twelve raw readings the Euclidean norm. Set $(\mathcal L_h D)_P=(PV)^\mathsf T D(PV)$. For each cyclic permutation, averaging over its four even sign changes applies one cyclic permutation of $(a^2,b^2,c^2)$ to the diagonal of $D$. If $C$ has these three rows, the map from the diagonal to all twelve readings has the singular values of $2C$. Since $a\sim2h^3/3$, $b\sim-h^3/3$ and $c\sim h^2$, the matrix $C/h^4$ tends to a permutation matrix. All three singular values of the diagonal map are therefore asymptotic to $2h^4$.

Across each group of four readings, the sign functions of the three cross terms are orthogonal to each other and to the constant. Write $E_{ij}$ for a matrix unit. Each off-diagonal basis direction $(E_{ij}+E_{ji})/\sqrt2$ has coefficient $\sqrt2(PV)_i(PV)_j$. Summing its square over the twelve readings gives each of the three off-diagonal columns the same length
$$
\lambda_h=\sqrt{8(a^2b^2+b^2c^2+c^2a^2)}
\sim \frac{2\sqrt{10}}{3}\,h^5 .
$$
These three columns are mutually orthogonal and orthogonal to all diagonal columns. For every sufficiently small $h>0$, the least singular value is therefore exactly $\lambda_h$. The twelve readings determine $nn^\mathsf T$. Its two signed unit representatives give identical data.

Actual axis lines attain this weakest gain. The lines through $(i+j)/\sqrt2$ and $(i-j)/\sqrt2$ have a purely off-diagonal projector difference of Frobenius length $\sqrt2$. Their readings are exactly $\sqrt2\lambda_h$ apart. More generally, the lines through $\cos\beta\,i\pm\sin\beta\,j$ have projector distance $\sqrt2|\sin(2\beta)|$ and reading distance exactly $\lambda_h$ times this value. At total measurement error at most $\varepsilon$, linear inversion estimates the projector with error at most $\varepsilon/\lambda_h$. Any two lines with reading distance at most $2\varepsilon$ allow the same midpoint record. Uniform recovery of the axis line as $h\to0$ is therefore possible precisely when $\varepsilon=o(h^5)$. This bound concerns absolute squared-phase errors on the twelve shrinking loops.

## Which axial readings distinguish the headings of the two orthogonal loops? {#ou-heading-projections-two-laps}

`MODEL` Start at $j$ and read the signed projection $Y_m$ of the transported unit vector onto $j$ after each lap. Choosing either native loop and its traversal direction independently and uniformly at each lap amounts to rotating about one of the four oriented axes $i,k,-i,-k$ through a fixed angle with cosine $c=15/17$ and sine $s=8/17$. For comparison, choose an oriented axis independently and uniformly from the entire $i,k$ circle at each step, with the same rotation angle and an assigned elapsed time $\tau$ per step. Both clocks read $2\tau$ after two steps. The continuous choice of headings belongs to the comparison model. [Native loops and their rotation angle](ch02-quaternion-clocks-and-haar-zeros.md#ou-norm17-corner-decoding)

`ARGUED` Let $\phi_1,\phi_2$ be the first two headings. The first projection is $Y_1=c$. Projecting after the second rotation gives $Y_2=c^2-s^2\cos(\phi_2-\phi_1)$. Repeating the same heading gives $2c^2-1$, reversing gives $1$, and perpendicular headings give $c^2$. Put $U=(c^2-Y_2)/s^2$. For native loops $U=-1,0,1$ with probabilities $1/4,1/2,1/4$. In the comparison experiment $U$ is the cosine of a uniform angle. Consequently $T_4(U)=8U^4-8U^2+1$ is always $1$ for native loops and averages to zero in the comparison. The fourth moments of the raw projection differ by $s^8/8$, with the larger value for the native loops.

Even with readings at several whole-lap times, every joint polynomial of total degree at most three has the same mean in the two models. Given the previous unit vector $(x,y,z)$, the next projection has the form $cy+s(x\sin\phi-z\cos\phi)$. Averaging over the four headings integrates every angular frequency that occurs through degree three exactly. The transverse term and its cube average to zero, and its square averages to $(x^2+z^2)/2=(1-y^2)/2$ before multiplication by $s^2$. The one-step average is therefore a polynomial in $y$ of at most the original degree. Starting at the latest observation time, take the conditional mean and multiply by each earlier observation factor in turn. The total degree bound gives the joint result.

Which heading preparations can two laps identify? For independent draws from any common law $\mu$, the Chebyshev identity $T_h(\cos v)=\cos(hv)$ gives
$$
\mathbb E T_h(U)=\left|\int e^{ih\phi}\,d\mu(\phi)\right|^2 .
$$
If $\mathbb E T_4(U)=1$, $e^{4i\phi}$ is almost surely constant, placing all mass on four equally spaced headings. If $\mathbb E T_1(U)=\mathbb E T_2(U)=0$, the first condition gives equal weights within each opposite pair, and the second gives the two pairs equal total weight. Conversely, uniform mass on any rotated square gives precisely these three means. They therefore identify the native four-heading law up to an overall rotation.

General preparations can have larger ambiguities. Divide the circle into $24$ ticks and draw uniformly from either $\{0,1,4,6\}+\{0,12\}$ or $\{0,1,3,7\}+\{0,12\}$. In each four-element set modulo $12$, every unordered circular distance from one through six occurs once. Lifting to $24$ ticks gives equal counts to the two lifts of each directed difference modulo $12$. Hence the entire law of $Y_2$ agrees. The largest gap between successive headings is six ticks in the first set and five in the second, which distinguishes them under rotations and reflections. [Amiot and Sethares, Example 9, sets with the same counts of circular differences](https://sethares.engr.wisc.edu/paperspdf/AlgofScales.pdf)

### How far can the heading law lie from a uniform square when the three readings have errors? {#ou-heading-projections-square-noise}

`MODEL` In the [two-lap heading experiment](#ou-heading-projections-two-laps), draw both headings independently from the same law $\mu$. Write $m_k=\int e^{ik\phi}\,d\mu$ and $t_k=\mathbb E T_k(U)=|m_k|^2$. Suppose the three population means satisfy $t_4\ge1-\delta$, $t_1\le\varepsilon_1$, $t_2\le\varepsilon_2$, with all error parameters in $[0,1]$. Give the circle its shortest-arc distance in radians, and let $W_1$ be the corresponding Wasserstein distance. Write $\sigma_\theta$ for the uniform law on $\theta+j\pi/2$, $j=0,1,2,3$. Some orientation $\theta$ then satisfies
$$
W_1(\mu,\sigma_\theta)\le a+\frac{\pi}{2}
\sqrt{2(\sqrt{\varepsilon_1}+a)^2+(\sqrt{\varepsilon_2}+2a)^2},
\qquad a=\frac{\pi}{4\sqrt2}\sqrt{1-\sqrt{1-\delta}} .
$$

`ARGUED` Choose $\theta=\arg(m_4)/4$, or any orientation if $m_4=0$. Move each heading to the nearest square vertex by an arc of length $r\le\pi/4$. Since $1-\cos(4r)\ge32r^2/\pi^2$ and its mean is $1-|m_4|$, the mean transport cost is at most $a$. Write $p_j$ for the vertex weights and $b_k$ for their Fourier coefficients. The function $e^{ik\phi}$ is $k$-Lipschitz, so $|b_k|\le\sqrt{\varepsilon_k}+ka$ for $k=1,2$. Parseval on four points gives $4\sum_j(p_j-1/4)^2=2|b_1|^2+|b_2|^2$. Moving the excess weight to deficient vertices costs at most $\pi$ per unit of mass. Cauchy–Schwarz now gives the bound. The two-lap means provide only $|m_4|$, so this certifies distance to a square up to rotation.

Each square-root order is attained separately. First mix $\sigma_t$ and $\sigma_{-t}$ with equal weights, $0<t\le\pi/8$. Then $m_1=m_2=0$ and $\delta=\sin^2(4t)$. The distance to the nearest uniform square is exactly $t$. Indeed, modulo $\pi/2$ the two headings lie $2t$ apart, giving mean distance at least $t$ to any point, and transport to the original square costs $t$. Next keep the vertices fixed and take $0<t<1/4$. The weights $(1/4+t,1/4,1/4-t,1/4)$ have $|m_1|=2t$ as their only low-order discrepancy among the three readings. The alternating weights $1/4+(-1)^jt$ have only $|m_2|=4t$ at low order. Every uniform rotated square has vanishing first and second coefficients, so Lipschitz continuity bounds the respective distances below by $|m_1|$ and $|m_2|/2$.

For an experiment with $N$ independent two-lap records, suppose $c=15/17$ and $s=8/17$ are calibrated and each $Y_2$ has absolute readout error at most $e$. Clip $(c^2-Y_2)/s^2$ to $[-1,1]$. Since $\max_{[-1,1]}|T_k'|=k^2$, the detector contributes at most $k^2 e/s^2$ to the error in the $k$th mean. For $0<\alpha<1$, Hoeffding's inequality and a union bound give simultaneous coverage of at least $1-\alpha$, with error at most $k^2 e/s^2+\sqrt{2\log(6/\alpha)/N}$ between each measured sample mean and its population value. Intersect each confidence interval with $[0,1]$, then use the upper limits for the first two means and the lower limit for the fourth in the distance certificate.

### Can two reference loops recover the heading that the two-lap reading loses? {#ou-heading-projections-reference-pair}

`MODEL` Take one unknown heading $\phi$ from a repeatable preparation in the $i,k$ plane. Starting from $j$, the first loop about $(\cos\phi,0,\sin\phi)$ gives $r=(-s\sin\phi,c,s\cos\phi)$ with $c=15/17$ and $s=8/17$. Append two known native loops and measure the final signed $j$ coordinate. Use two settings with net appended rotations $W_1=A^{-2}$ and $W_2=(AB)^{-1}$, where $A,B$ denote the rotations about $i,k$ above and the rightmost factor acts first. The raw readings come from separate trials of the same preparation. Both settings finish at the assigned time $3\tau$. [Two-lap axial reading](#ou-heading-projections-two-laps)

`ARGUED` To see what the detector measures before those two reference loops, pull its axis back. The two vectors $W_\ell^{-1}j$ are $(0,161,240)/289$ and $(-136,225,120)/289$. For either vector $(u,v,w)$ the scalar observation is its dot product with $r$. Subtract $cv$ and divide by $s\sqrt{u^2+w^2}$ to obtain $\cos(\phi-\beta_\ell)$. The effective view angles are $\beta_1=0$ and $\beta_2=\beta=\arg(15+17i)$.

For the unknown law $\mu$, write $a_h+i b_h=\int e^{ih\phi}\,d\mu$. Averaging $T_h$ of the normalized readings gives $a_h$ in the first setting and $a_h\cos(h\beta)+b_h\sin(h\beta)$ in the second. Here $2\cos(2\beta)=-64/257$. If $\beta/\pi$ were rational, this number would be a rational algebraic integer and hence an integer. Thus $\sin(h\beta)\ne0$ for every integer $h\ge1$. The two distributions recover all Fourier coefficients and therefore determine any probability measure on the heading circle, including point masses. [Gröchenig and Jaming, the two-projection theorem on quadratic surfaces](https://www.cambridge.org/core/journals/journal-of-the-institute-of-mathematics-of-jussieu/article/abs/cramerwold-theorem-on-quadratic-surfaces-and-heisenberg-uniqueness-pairs/39E037579DBAC3760E33444900D054E0)

For example, a uniform heading and the density $(1+\lambda\sin(2\phi))/(2\pi)$, $0<|\lambda|\le1$, give identical distributions in the first setting by reflection. In the second, the $T_2$ averages are $0$ and $255\lambda/514$. For a finite harmonic $h$, errors at most $\epsilon$ in each of the two Chebyshev averages give an error at most $(1+|\cos(h\beta)|)\epsilon/|\sin(h\beta)|$ in $b_h$. A conservative explicit lower bound for the denominator is $17/514^{h/2}$ since the imaginary part of $(15+17i)^h$ is a nonzero integer divisible by $17$. Exact identification uses the population distributions. The error estimate applies to the moments that a finite experiment has actually measured.

### What does a finite set of harmonics determine about the full heading law? {#ou-heading-projections-finite-spectrum}

`MODEL` Use the two directions $0,\beta=\arg(15+17\mathrm i)$ of the [equal-clock reference experiment](#ou-heading-projections-reference-pair). Both settings sample the same unknown heading law $\mu$. Retain only the Chebyshev means of orders $1\le h\le H$. Suppose the population mean in setting $\ell$ at order $h$ lies within $e_{\ell h}$ of its reported value. Use the shortest circular arc in radians as the cost for the Wasserstein distance $W_1$. For any probability law $\nu$ fitting all these intervals, put
$$
D_h=2\sqrt{e_{1h}^2+
\left(\frac{e_{2h}+|\cos(h\beta)|e_{1h}}{|\sin(h\beta)|}\right)^2}.
$$
Its distance from the true law satisfies
$$
W_1(\mu,\nu)\le 2\pi\sin\frac{\pi}{2(H+2)}
+\left(2\sum_{h=1}^H\frac{D_h^2}{h^2}\right)^{1/2}.
$$

`ARGUED` The first reference measures the real part of the Fourier coefficient. The second measures that real part times $\cos(h\beta)$ plus the imaginary part times $\sin(h\beta)$. Two feasible laws differ in each mean by at most twice its interval radius, giving a complex coefficient difference at most $D_h$. For the higher orders put $c_j=\sqrt{2/(H+2)}\sin((j+1)\pi/(H+2))$ for $0\le j\le H$. Relative to probability Haar measure on the circle, $K(t)=|\sum_{j=0}^H c_j e^{ijt}|^2$ is a probability density of degree $H$. The sine recurrence gives $\int\cos t\,K(t)\,dt/(2\pi)=\sum_{j=0}^{H-1}c_jc_{j+1}=\cos(\pi/(H+2))$. On the principal interval $|t|\le\pi$ one has $|t|\le\pi|\sin(t/2)|$. Adding an independent angle with density $K$ thus costs at most $\pi\sin(\pi/(2(H+2)))$ on average. After smoothing both laws, their difference has only the first $H$ orders, with each coefficient bounded by $D_h$. For every real $1$-Lipschitz test function $f$, Parseval gives $\sum_{h\in\mathbb Z}h^2|\widehat f_h|^2\le1$. Apply Cauchy–Schwarz in the Wasserstein dual formula, then add the two smoothing costs to obtain the bound.

Exact knowledge through order $H$ can still leave uncertainty of order $1/H$. Rotate one uniform regular $(H+1)$-gon through $\pi/(H+1)$. Both polygons give identical retained means in both settings. Their distance is exactly $\pi/(H+1)$ because this is the distance from each vertex to its nearest vertex on the other polygon. For an individual $h\le H$, the densities $(1\pm t\sin(h\phi))/(2\pi)$ also exhibit the effect of a small denominator. All first-view means coincide. In the second view only order $h$ differs, with means $\pm t\sin(h\beta)/2$. At $t=\min(1,2e_{2h}/|\sin(h\beta)|)$ the laws allow a common record, and the test function $\sin(h\phi)/h$ bounds their distance below by $t/h$.

In an experiment, a per-trial folded-angle error of at most $\eta_\ell$ radians in setting $\ell$ contributes at most $h\eta_\ell$ to the order-$h$ cosine reading. If calibration instead bounds the normalized cosine error by $\xi_\ell$ after clipping to $[-1,1]$, use $h^2\xi_\ell$. For $N_\ell$ independent trials per setting, add $\sqrt{2\log(4H/\alpha)/N_\ell}$ to the applicable detector bound. Hoeffding's inequality and a union bound give simultaneous coverage of at least $1-\alpha$. Substitution of those radii $e_{\ell h}$ yields a confidence radius for the full circular law.

## Minimum number of scalar settings and smallest limiting gain {#ou-native-complementary-design}

`ARGUED` Two exact scalar settings from this calibrated family cannot locally identify all three budgets, even when a deterministic rule chooses the second setting from the first report. Inside an open sector of positive budgets, the first report is continuous and locally analytic after choosing its branch. If this report is constant on an open set, its level set contains a disk. Otherwise a regular level has a two-dimensional disk by the implicit function theorem. On any small circle in the disk the second chosen setting is fixed and its report is continuous. A nonconstant continuous real function on that circle takes every intermediate value on both arcs between a minimum and a maximum. Thus two distinct budget triples share both reports. The two complementary balanced records and one geodesic record attain the minimum count.

The largest limiting noise coefficient is $L_e$ in the strict-branch complementary protocol. For a balanced gap $t_b$, set $h=\sin(\pi/4-t_b)$, $B=\sqrt{(1-h)/2}$, $K=\sqrt{1-h^2}$, $r=\sqrt2$, and $\kappa=1+1/r$. Write $a=\sqrt{1+B^2+rh}-rB$, $S=1-B^2-a^2$, and $D_0=(K+2B^2-1+\kappa S)/r$. The axial derivative and the derivative in the combined budget $P$ are

$$
c_b=\frac{-H'(D_0-S)-L'D_0}{L'-H'},\qquad
p_b=-\frac{a}{r}\bigl[4B-2\kappa(B+a\,a_B)\bigr],
$$

where $L'=r(B-a)$, $H'=-r(B+a)-2a$, and $a_B=-(ra+B)/(rB+a)$. For the $P$ derivative set $u=P$ and $v=e=0$, so $Q=0$. The cap equation $b\cos P+a_+(b)\sin P=B$ gives $b_P=-a$ at zero, with the first cap and the azimuth fixed.

Put $z_g=1/(2\cos t_g)$. Since $p_b<0<c_b$, $L_e=(1-p_b/c_b)z_g+1/c_b$ exceeds the other rows. It is also the limiting coefficient when the three budgets are scored jointly by their largest absolute error. Each coordinate midpoint gives an upper bound and the $e$ coordinate supplies the lower bound.

Partition $0\le h\le996/4096$ into 996 equal cells. Exact rational interval arithmetic with outward 192-bit square-root endpoints bounds the derivatives of the displayed expressions on every cell. It gives $c_b'>0.46$, $p_b<-0.167$, and $\partial_h L_e<-0.11$. The derivative in $h$ is affine in $z_g$, so evaluate only $z_g=1/2$ and $z_g=1/(2\cos t_*)$. Obtain $y=\tan(t_*/2)$ as the positive root of $(\sqrt2+1)y^2+2(\sqrt2-1)y+1-\sqrt2=0$, and use $h_*=(1-y^2-2y)/[\sqrt2(1+y^2)]<996/4096$.

The largest gain increases strictly with each gap. Its infimum lies in $(3.34141,3.34142)$ and is approached by $t_g\downarrow0$ and $t_b\downarrow t_*$ from the balanced side. Each gain uses the small-budget limit for a fixed design. The strict geodesic and balanced conditions continue to restrict the budgets as the two gaps approach their respective endpoints.

## The best native laboratory frame across the entire quarter-turn allocation {#calibration-native-all-frame-quarter-turn}

`ARGUED` Fix $\alpha=\pi/4$ and the native transverse probes $j,k$. Take one rotation from each of the rotation-angle balls of radii $\pi/4-t$ and $3\pi/4-t$ about the identity and the half-turn about $i$. A laboratory frame reports both rotated probes in its three orthogonal coordinates. Minimize the maximum absolute difference of these six coordinates over the pair of rotations, then maximize this distance over frames. For every $0<t\le\pi/4$, the planar frame turned by $\pi/4$ about $i$ attains this maximum.

Write $h=\sin(\pi/4-t)$, $\beta=(1-h)/2$, $B=\sqrt\beta$, $m=\sqrt{1-h^2}-h$, and $\kappa=1+1/\sqrt2$. Put

$$
a_*=\sqrt{1+\beta+\sqrt2h}-\sqrt{2\beta},
\qquad S=1-\beta-a_*^2,\qquad F=\frac{m+\kappa S}{\sqrt2}.
$$

The maximum distance is $\min(2\sin t,F)$. The planar aligned calculation proves that this value is attained. The geodesic witnesses bound all frames by $2\sin t$. To bound them by $F$ above the finite threshold $t_*$, the certificate below covers $0\le h\le1/4$. Indeed, at $h=1/4$ the expression $\sqrt2\cos t-(\sqrt2-1)\sin t$ exceeds one because $\sqrt{15}>1+2\sqrt2$. Its strict monotonicity in $t$ gives $h_*=\sin(\pi/4-t_*)<1/4$. For $t\ge t_*$, the strict witness bounds off the aligned frame give uniqueness up to signs and coordinate permutations. Left multiplication by the half-turn exchanges the balls and transfers the result to $\alpha=3\pi/4$. [Exact aligned-frame distance](https://github.com/the-omega-institute/trureturing-books/pull/4873) · [Balanced-witness derivatives](https://github.com/the-omega-institute/trureturing-books/pull/4906)

### Reducing the space of frames {#calibration-native-frame-cover-chart}

A sign change makes a laboratory frame positively oriented while preserving the box norm. Relative to the aligned frame, lift its rotation to a unit quaternion. Among the proper signed laboratory coordinate permutations, choose one maximizing the absolute scalar part $q_0$ of that quaternion and choose its lift with $q_0>0$. Multiplication by signed quarter turns about each coordinate axis cannot increase $q_0$. Hence $|q_0\pm q_j|/\sqrt2\le q_0$ for each imaginary coordinate $q_j$. It follows that the chart

$$
q=\frac{(1,r_1,r_2,r_3)}{\sqrt{1+\|r\|^2}}
$$

satisfies $|r_j|\le\sqrt2-1$. Conjugating by a half-turn about $j$ or quarter turns about $i$ preserves both candidate balls and sends the two probes and the aligned laboratory axes to signed permutations of themselves. It rotates $r$ by the same spatial rotation. The half-turn lets us take $r_3\ge0$, and quarter turns put the first two components in the first quadrant. The replay covers the larger cube $0\le r_j\le27/64$.

### Interval witnesses away from the aligned frame {#calibration-native-frame-cover-outer}

Each accepted box in the four variables $h,r_1,r_2,r_3$ uses one witness family. The first rotor is an axial boundary rotation with a fixed sign. The second has axial component $B$ and real part $\xi\sqrt{1-\beta}$, with a stored binary fraction $\xi\in[-1,1]$. Its transverse radius is $\sqrt{(1-\beta)(1-\xi^2)}$, with direction given by the normalization of two stored binary fractions. These choices produce exact admissible lifts for every $h$ in the box.

Candidate discovery chooses the constants using ordinary floating-point arithmetic. Acceptance encloses the six report differences and $F$ with outward intervals. Each difference must stay strictly between minus the interval lower bound for $F$ and that lower bound. The report rotation in chart coordinates is exact as a rational function of $r$. For a canonical vector $v$ its coordinates in the perturbed frame are

$$
v+\frac{2[r\times(r\times v)-r\times v]}{1+\|r\|^2}.
$$

Bisection retains both closed halves. Every outer box is accepted by these tests or lies wholly inside the local cube $|r_j|\le1/512$.

### A derivative bound on the local cube {#calibration-native-frame-cover-local}

The positive balanced witness at $r=0$ has planar report difference $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$. Its two off-diagonal entries and its lower-right entry saturate the norm, with axial entries strictly slack. Let $L'$ be the common derivative of the two off-diagonal absolute entries in the second lift's real part, and $H'$ the derivative of the lower-right absolute entry. They have opposite signs, $L'>0>H'$. A change of the squared transverse phase gives opposite derivatives to the two off-diagonal entries, with magnitude $S>0$.

Use the linear changes in the real part and squared transverse phase that equalize the three active derivatives at zero. If the desired phase change is $\delta\theta$, the replay rotates the transverse lift by the exact complex factor $(1-\tau^2+2\mathrm{i}\tau)/(1+\tau^2)$ with $\tau=\delta\theta/4$. This has the prescribed first derivative for the squared phase and keeps the transverse factor unit. The three common gradients in chart coordinates are $2\ell$ at zero, where $\ell$ denotes the derivative in physical rotation-vector coordinates.

The conjugation orbit rotates $\ell_\perp$ through four quarter turns and can reverse $\ell_3$. Consequently for each $r$ there is an orbit copy for which the linear change is bounded above by $-2\min(\|\ell_\perp\|/\sqrt2,\ell_3)\|r\|$, using $\ell_3>0$ for the positive witness. The replay verifies this positive coefficient and bounds the Euclidean norm of the gradient error for each of the three active entries by a strictly smaller number on each of 1024 intervals in $h$. It also verifies positive transverse mass and strict slack for all three other entries throughout the local cube. Integrating the enclosed gradients along the segment from zero to the chosen chart point then gives a witness of distance at most $F$.

The replay uses binary64 round-to-nearest followed by outward `nextafter` on each arithmetic operation. The acceptance tests use no trigonometric library values beyond the stored constants that define feasible witness directions. The checked run has 446,554 accepted outer boxes, 9,081 inner boxes and an empty pending list. The local gradient comparison has margin above $0.1982$. Run from the repository root with a binary64 C++17 toolchain.

```sh
c++ -std=c++17 -O2 -fno-fast-math -ffp-contract=off \
  books/omega-unification/replay/native-quarter-turn-frame-certificate.cpp \
  -o /tmp/native-quarter-turn-frame-certificate
/tmp/native-quarter-turn-frame-certificate
```

### Persistence for the two native axes at finite gaps {#ou-frame-quarter-turn-native-persistence-derivation}

For every fixed $0<t_0<t_*$, the best box distance over laboratory frames for $j,k$ stays equal to $2\sin t\cos(\alpha-\pi/4)$ near $(\pi/4,t_0)$. Here $t_*$ is the root of $\sqrt2\cos t_*-(\sqrt2-1)\sin t_*=1$. Characterize the central equality pairs in the frame at azimuth $\pi/4$. For the lifts write $a_j,b_j$ for their real and axial parts and $S_j=1-a_j^2-b_j^2$. In this subsection put $\ell=\pi/4-t_0$, $A=\cos(\ell/2)$, $\beta=\sin^2((\pi/4+t_0)/2)$, $Y=b_2^2$, $K=\cos\ell$, $h=\sin\ell$, $m=\sqrt2\sin t_0$, and $\kappa=1+1/\sqrt2$. Thus $Y\ge\beta$. Write $S_Y(a)=1-Y-a^2$. The positive balance root $a_+(Y)$ satisfies $2\sqrt Y\,a_+(Y)-h=S_Y(a_+(Y))/\sqrt2$.

The scaled balance value $m+\kappa S_\beta(a_+(\beta))$ exceeds $2m$. A pair attaining $2m$ satisfies $\kappa S_2+2(Y-\beta)\le m<\kappa S_\beta(a_+(\beta))$. Use the first-lift replacement of the finite-gap calculation with weak upper inequalities. After common conjugation by the half-turn about $j$ if needed, replace the first lift with the positive axial boundary lift at fixed $Y$ and signed difference $2a_2b_2-2a_1b_1$. This weakly decreases $s=|S_2-S_1|$ and strictly decreases $p=(a_1^2-b_1^2)-(a_2^2-b_2^2)$ unless the first lift is already axial at this endpoint. A strict decrease would contradict equality in the scaled planar objective $p+g(s,|2a_2b_2-2a_1b_1|)$. [Planar reduction and first-lift replacement](https://github.com/the-omega-institute/trureturing-books/pull/4873)

With the first lift fixed, the balance points and the $a_2=0$ endpoint have value strictly above $2m$. At the other endpoint $a_2=\sqrt{1-Y}$ the concave value has endpoint values $2m$ at $\beta$ and $2K>2m$ at $A^2$. Thus $Y=\beta$ is required, and concavity on each branch excludes every non-endpoint minimizer. The only two central minimizing pairs are the positive and negative axial geodesic pairs, both also minimizing the full report.

Continuity and compactness then force nearby minimizing pairs for azimuth $\pi/4$ to lie in those two neighborhoods. In the positive neighborhood, write the planar report with probes $j,k$ as its two columns. The lower-left entry minus the upper-right entry divided by two removes the anti-linear terms. In the difference of reports this gives $F_2-F_1$, where $F_j=F(a_j,b_j)$ and $F(a,b)=\sqrt2 ab-(a^2-b^2)/\sqrt2$. Here $\partial_b F>0$ and $\partial_a F<0$, since at both limiting lifts $a>b>0$. Removing the first transverse part at fixed $a_1$ increases $F_1$, and removing the second at fixed $b_2$ decreases $F_2$. The axial angle constraints then bound their difference below by $\sin(\alpha+t-\pi/4)-\sin(\alpha-t-\pi/4)$. Common conjugation handles the negative pair. The geodesic upper bound gives equality, uniformly for $t_0$ in any compact subinterval of $(0,t_*)$ by a finite cover. The same local derivative argument works as $(\alpha,t)\to(\pi/4,0)$ because nonparallel native probes localize the minimizing pair to a contact, proving the native joint limit.

### The native transition curve near the branch tie {#ou-frame-quarter-turn-native-transition-derivation}

Now take $(\alpha,t)$ close to $(\pi/4,t_*)$. Keep the natives $j,k$ and first fix the azimuth $\phi=\pi/4$. Use $B=\sin((\alpha+t)/2)$, $\beta=B^2$, $h=\sin(\alpha-t)$, $M=2\sin\alpha\sin t$, and $N=2\cos\alpha\sin t$. Let $S_+=1-\beta-a_+^2$ with $2Ba_+-h=S_+/\sqrt2$. The canonical frame distance is

$$
\frac{M+\min(N,\kappa S_+)}{\sqrt2}.
$$

At the central parameters the equality argument uses $m=\kappa S_+$. The lower bounds $a_+/B\ge h/(2\beta)$ and $\sqrt2-1$ are both strictly larger than $\tan((\alpha-t)/2)$ there, so the weak inequalities still justify the first-lift replacement. The endpoint comparisons in the planar minimization now retain both the axial and the balance witnesses, with $Y=\beta$ in each. At a balance witness the transverse squared amplitude lies entirely in the smaller planar component and can have either sign there. The axial entries have absolute differences at most one. Therefore compactness localizes any nearby minimizer to an axial or balanced neighborhood. The axial neighborhood gives the geodesic value $(M+N)/\sqrt2$ by the antisymmetric projection estimate above.

In a balanced neighborhood the planar minimum remains $p+g(s,q)$ in the same scaled units, with $p>q>0$ and $q=2a_2b_2-2a_1b_1$. Replacing the first lift at fixed $Y$ and $q$ stays feasible, since the second lift has strictly positive transverse mass and $a_2/\sqrt Y>\tan((\alpha-t)/2)$ at the central witness. The replacement weakly decreases $p,s$. With the first lift axial, put $S=1-Y-a_2^2$. Below the balance point, $S+\sqrt{S^2-q^2}$ decreases with $a_2$ by $S'<0$ and $q'>0$. Above the point, $S+q$ increases locally because $a_2<\sqrt Y$. At the central root the latter inequality follows by testing the balance equation at $a_2=B$ and using $h<1/3$. The positive balance root decreases with $Y$, so $dS/dY\ge-1$ along it. Thus the full scaled balance value increases with $Y$ at rate at least $2-\kappa$ and is minimized at $\beta$. The axial entries of the balance witness remain below the planar value in this neighborhood.

For arbitrary laboratory frames, the upper bound $(M+N)/\sqrt2$ is attainable there exactly when

$$
(\cos\alpha+\sin\alpha)\cos t-
[\sin\alpha-(\sqrt2-1)\cos\alpha]\sin t\ge1 .
$$

For the canonical frame this follows by testing the balance equation at $a_2=\sqrt{1-\beta-\gamma N}$, where $\gamma=1/\kappa$. The balance value lies below the geodesic value exactly when $2B\sqrt{1-\beta-\gamma N}<\sin(\alpha+t)-\gamma N$. Both sides are positive near the tie. Squaring reduces the inequality to $4\beta-2\sin(\alpha+t)+\gamma N>0$, which reverses the displayed criterion.

To see that the criterion also applies when the frame varies, put $\delta=|\alpha-\pi/4|$. Both geodesic pairs must saturate the frame bound. If they use the same laboratory line, the two witnessing tangent lines are $2\delta$ apart in the projective angle, and the laboratory line must be their transverse midpoint. If they use different laboratory lines, the two tangents are $\pi/2-2\delta$ apart. Equality in the triangle inequality for the orthogonal laboratory lines puts both on the transverse circle, extending the arc of the tangents by $\delta$ at each end. These positions give the canonical transverse axes. If only the midpoint line is transverse and the complementary frame is tilted, then only one entry saturates at the positive contact. Vary the second lift at fixed axial part. The quadratic coefficient of the saturated entry can be made $\sin\phi-\cos\phi\tan((\alpha+t)/2)-1<0$ by the transverse phase. The other entries have strict slack, so the norm decreases. The same single-entry perturbation applies at $\delta=0$. Hence a frame attaining the upper bound must be canonical up to signs and coordinate permutations. Compactness of the frame space gives strict loss when the canonical balance branch is smaller.

The equality boundary is a smooth graph $t_c(\alpha)$ through $t_c(\pi/4)=t_*$, since the $t$-derivative of its left side is negative there. Its slope is

$$
t_c'(\pi/4)=-\frac{\sin t_*}{\sqrt2\sin t_*+(\sqrt2-1)\cos t_*}
=-0.4750152029\ldots .
$$

### Optimality of the planar frame on the balance branch {#calibration-frame-balance-local-optimum}

The [native transition curve](appendix-a-native-frame-return-tests.md#ou-frame-quarter-turn-native-transition) defines the local parameters and gives the equality condition for the two branches.

`ARGUED` Fix the two native probes $j,k$. In a sufficiently small neighborhood of the tie $(\alpha,t)=(\pi/4,t_*)$, the same two-branch formula gives the optimum over all laboratory frames. At the positive balance witness, write $F=(M+\kappa S_+)/\sqrt2$, $S=S_+$, and choose a positive real transverse square in laboratory coordinates. The difference of planar reports is then $\left(\begin{smallmatrix}2S-F&-F\\ F&-F\end{smallmatrix}\right)$. Its axial row is $(z_p,z_q)$ with Euclidean norm $2\sqrt{S(1-S)}>0$. The axial row and the upper-left entry are strictly slack.

At fixed $b_2=B$, the derivatives of the two active off-diagonal absolute entries in $a_2$ are $L'=\sqrt2(B-a_+)>0$. The derivative of the active diagonal absolute entry is $H'=-\sqrt2(B+a_+)-2a_+<0$. Varying the squared transverse phase changes the two off-diagonal absolute entries oppositely, with speed $S$, and leaves the active diagonal unchanged to first order. Thus the two equations equalizing the three active entries have invertible derivative in $a_2$ and the phase. The implicit function theorem supplies feasible equalized witnesses in a neighborhood of the frame, with all other entries still slack.

For an infinitesimal laboratory rotation vector $\omega$ in the oriented canonical frame, the report rows change by $-[\omega]_\times$ acting on the report. The mean signed change of the two off-diagonal absolute entries and the signed change of the active diagonal are

$$
L_{\rm fr}=(F-S)\omega_3+(z_p\omega_1+z_q\omega_2)/2,\qquad
H_{\rm fr}=-F\omega_3-z_q\omega_1 .
$$

The equalized witness changes by $\ell(\omega)=(-H'L_{\rm fr}+L'H_{\rm fr})/(L'-H')$. Its transverse part is nonzero since $(z_p,z_q)\ne0$. At the tie $F=(1+\sqrt2)S$, its axial coefficient has numerator $S[(4+3\sqrt2)a_+-\sqrt2 B]>0$. Indeed, $a_+/B\ge\sqrt3-\sqrt2$ from the balance equation with $h\ge0$ and $\beta\le1/2$. Both nonzero components persist near the tie.

Conjugating the witness by quarter turns about $i$ preserves the candidate balls and permutes and signs the probe and laboratory coordinates. Its four copies rotate the transverse part of $\ell$ and preserve its axial part. Conjugating by the half-turn about $j$ reverses the axial part. For $\omega_3\ne0$, the average of the four copies with axial sign opposite $\omega_3$ is negative. For $\omega_3=0$, one of the four rotated transverse parts is negative on $\omega$. On the unit sphere the smallest orbit functional is therefore bounded above by a negative constant. The resulting smooth test pairs give distance at most $F-c\|\omega\|+O(\|\omega\|^2)$ with $c>0$ uniform near the tie.

By continuity and the central equality-frame characterization, every maximizing frame is near the canonical frame up to signed permutations when the parameters approach the tie. The geodesic upper bound gives optimality when its branch is smaller. When the balanced branch is smaller, the strict local descent of its witness bound gives optimality as well. The exact maximum over frames is therefore $(M+\min(N,\kappa S_+))/\sqrt2$ throughout this neighborhood.

## When does antipodal cap separation obey an exact sine law? {#frame-test-antipodal-exact-box}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-exact-box)

### Sharp uniform threshold {#frame-test-antipodal-sine-sharp}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-sine-sharp)

### Midpoint test for a finite angular gap {#frame-test-antipodal-midpoint-box}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-midpoint-box)

### Axis and body-diagonal frames {#frame-test-antipodal-frame-comparison}

[See the full derivation](appendix-g-spherical-cap-box-distance.md#ou-fiber-antipodal-frame-comparison)

## Calibration on real spinor rays {#calibration-ou-return-real-spinor-ray-calibration}

<a id="ou-complementary-real-ray-calibration"></a>

`ARGUED` Which preparations can test the bilateral frame if the detector compares only real spinor rays $[q]=\{q,-q\}$? Use the [three mixed four-gate circuits](appendix-a-native-gate-calibration-and-clocks.md#ou-protocol-four-body-diagonals) and [the fourth body-diagonal circuit and bilateral inversion formula](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound). A single bilateral change of coordinates acts on every gate in the negative component, and the positive component keeps its reference calibration. Use three independently calibrated states

$$
x_1=1,\qquad x_2=(1+i+j+k)/2,\qquad x_3=(1+i-j-k)/2 .
$$

In the reference frame the last two are the images of $1$ under native addresses $165,10010$, respectively. Their relative rays must be known independently of the frame under test. The three vectors are linearly independent, and $\langle x_1,x_2\rangle=\langle x_1,x_3\rangle=1/2$. If the real action $T\in SO(4)$ of a mixed loop fixes each ray, write $Tx_j=s_jx_j$. Orthogonality forces all three signs $s_j$ to agree. On the complement of their three-dimensional span the sign must also agree because $\det T=1$. Thus $T=I$ or $T=-I$.

The negative identity is impossible for the four-gate commutators here. If $K_L q\overline{K_R}=-q$ for every $q$, then $q=1$ gives $K_L=-K_R$. Using all quaternions forces the factors to be real scalars of opposite sign. One has chord $2$ from $1$, exceeding the native commutator bound $3/2$. Hence passing one loop on all three projective preparations forces an identity return on every signed input. Passing the mixed loops about the three distinct body diagonals above then constrains both fixed frames by the preceding commutator criterion. In contrast, all four orthogonal basis rays $[1],[i],[j],[k]$ are insensitive to the sign reversals of the [native conjugation loop](appendix-a-native-frame-return-tests.md#ou-native-bilateral-conjugation-example) $q\mapsto jq\bar j$.

`ARGUED` Suppose the unknown loop itself is generated by the 64 native gates in the reference frame. Which actions can an absolute-trace detector distinguish after one appended instruction? Both spinor factors lie in the group $2T$ of 24 Hurwitz units. Identifying opposite signs independently in each factor gives $144$ ray actions in $(2T/\{\pm1\})^2$. For an appended trigram pair $(a_s,a_t)$ and an unknown action $(u,v)$, the reading is $4|\operatorname{Re}(a_su)|\,|\operatorname{Re}(a_tv)|$. On either side the four rays $1,\mathbf i,\mathbf j,\mathbf k$ give eight identical values of $1/2$. Each of the other eight rays has a unique peak of $1$ at its inverse trigram. Even after every appended instruction has been tried, one class of $16$ actions still gives a flat table. There are also $16$ classes of four and $64$ singletons. Every action in the flat class gives $1$ at every address.

`CERT` Use the first twelve primes in order to select both steps at the same positive zero. Interval sign checks at the third and sixth positive zeros give ray factors $(\mathbf j,\mathbf i)$ and $(\mathbf i,\mathbf k)$. Both actions belong to the flat class. Append the same two-step word of the third zero to each. Their absolute traces become $4$ and $0$.

`ARGUED` In this finite group, every projective inverse has a two-step native representation. Appending a candidate's inverse makes an absolute trace of $4$ unique to that candidate. Within the flat class, three row tests and three column tests identify the cell. A two-step setting can only mark one row, one column, one cell, or return a constant on this class. Any fixed five settings give at most $12$ distinct reports, so six additional settings are necessary here. [Two-step witnesses at actual zeros and integer replay of the ray classes](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314670038)

At finite precision there is also a sign consistency test. Suppose each projective chord $\min_{s=\pm1}\|Tx_j-sx_j\|$ is at most $\eta<1/2$, and take the nearest signs. The triangle inequality for inner products of unit vectors gives $|\langle Tx_1,Tx_j\rangle-s_1s_j\langle x_1,x_j\rangle|\le2\eta$. For $j=2,3$, opposite signs would make the left side equal to $1$. Thus the three signs still agree inside this error window. This finite-error conclusion synchronizes the signs. Quantitative angle recovery also depends on the sizes of the measured returns.

`ARGUED` The same three projective inputs also give a quantitative signed return bound. Choose any one of these four mixed commutator words. Suppose the true projective chords of the three preparations on this word are all at most $\eta$. For noisy reports one can use the largest reported value plus the absolute error bound per reading as $\eta$. Write $\lambda=1-1/\sqrt2$ and $C=\sqrt{3/\lambda}$. If $\eta<\sqrt{7\lambda/12}$, then the return chord on every signed unit input is at most $C\eta$.

The Gram matrix of the three preparations has diagonal entries $1$. The first preparation has inner product $1/2$ with each of the others, which are mutually orthogonal. Its smallest eigenvalue is $\lambda$. The prescribed $\eta$ is below $1/2$, so the nearest signs have a common value $s$. Let $U$ be their span, $\Pi_U$ its orthogonal projection, and $A=T-sI$. Since $\sum_j x_jx_j^\mathsf T\ge\lambda\Pi_U$,

$$
3\eta^2\ge\sum_j\|Ax_j\|^2\ge\lambda\,\operatorname{tr}(\Pi_U A^\mathsf T A)\ge\lambda\|A\|_{\rm op}^2 .
$$

The last inequality follows from the two rotation planes in real dimension four. Since $sT$ preserves orientation, the largest singular value of $A$ occurs at least twice. Removing one direction still leaves at least its square in the trace. If $s=-1$, the real parts $a,b\in[-1/8,1]$ of the commutators give $\|T+I\|_{\rm op}^2\ge2(1+ab)\ge7/4$, where the middle expression is the mean squared chord on an orthonormal basis. This conflicts with $C^2\eta^2<7/4$. The three projective readings therefore select the positive sign and give the stated signed bound.

If all three projective probes on each of the four loops satisfy $\eta<\sqrt{2\lambda/9}$, then $C\eta<\sqrt{2/3}$. Using $C\eta$ as the upper bound for $D$ in the [bilateral angle formula](appendix-a-native-frame-return-tests.md#ou-native-four-word-bilateral-bound) constrains both frame angles. This uses $12$ projective readings and allows a detector that cannot distinguish the two signs on a ray. The finite-error thresholds are sufficient conditions.

`CERT` The same number of inputs allows a choice of native rays with a better error bound. Keep $x_1=1$ and $x_2=(1+i+j+k)/2$, and choose $x_3'=(1+i+j-k)/2$ as the third state. With an independent reference calibration, addresses $165$ and $3$ prepare the last two states from $1$, respectively. All pairwise inner products are $1/2$. The Gram eigenvalues are $2,1/2,1/2$.

`ARGUED` Substitution in the preceding error bound gives $C=\sqrt6$. For any one of these four commutator words, if all three true projective chords are at most $\eta<1/3$, then $C\eta<\sqrt{2/3}$. Applying the same true error bound to the $12$ reports on four words therefore controls both angles by the preceding bilateral formula.

`ARGUED` Among the $12$ real rays determined by the $24$ Hurwitz units, this choice maximizes the smallest Gram eigenvalue used in the three-input sign test. Here the edges joining nonorthogonal preparations must connect the three vertices. The absolute inner product of two different native rays is either $0$ or $1/2$, directly from the coordinate basis and the half-integral sign vectors. A connected triple contains a pair of absolute inner product $1/2$, whose two-dimensional Gram submatrix has smallest eigenvalue $1/2$. Extend a minimizing eigenvector on those two coordinates by zero and use its Rayleigh quotient in the full matrix to get $\lambda_{\min}\le1/2$. The stated triple attains the bound. This optimality concerns the Gram error estimate. The actual tolerance of a bilateral calibration also depends on the loop structure.

### How should an observer weight the twelve native probe rays? {#ou-twelve-hurwitz-probe-weights}

`MODEL` Prepare each probe ray $s$ in the same calibrated real four-dimensional frame. Starting from a scalar seed, choose an ordered address $(a,b)$ and apply one gate $G_{a,b}(q)=h_aq\bar h_b/4$, with eight choices $h=(1,\pm1,\pm1,\pm1)$ on each side. On a repeatably prepared unit input $u$, the ideal reading is the fidelity $\kappa_s(u)=(s\cdot u)^2$, using a unit representative of $s$. Assign weights $w_s\ge0$ summing to one across the four coordinate rays $e_0,\dots,e_3$ and eight half-integral rays $(1,\pm1,\pm1,\pm1)/2$. Compare two inputs by the weighted mean squared difference $L_w(u,v)=\sum_s w_s(\kappa_s(u)-\kappa_s(v))^2$. Its square root is the root-mean-square readout difference. The worst case below is the minimum of $L_w$ over all real orthogonal unit input pairs. [Probes and one-step preparation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359328706)

`ARGUED` The existing equal-weight distance formula gives $L_w(u,v)=[1-(u\cdot v)^2]/6$ when each ray has weight $1/12$. Every orthogonal pair then has mean squared difference $1/6$ and root-mean-square difference $1/\sqrt6$. The worst-case separation for any weight vector is at most $1/6$. With probability $1/3$, sample uniformly from the six unordered pairs of coordinate axes. With probability $2/3$, use $(e_0+e_1)/\sqrt2$ and $(e_0-e_1)/\sqrt2$. The two test types give a coordinate probe mean squared differences $1/2$ and $0$, and a half-integral probe $0$ and $1/4$. Thus every probe has mean squared difference $1/6$ under the mixture. For any normalized weights, this average bounds the minimum from above. [Equal-weight distance for the twelve references](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout) · [The two types of orthogonal test](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359478077)

`CERT` To check equality, take $35$ orthogonal pairs of rays with rational representatives as rows and the twelve fixed probes as columns. The entries of $M$ are squared fidelity differences after normalizing the input representatives. The four groups are the six axis pairs, one $e_0\mathbin{\pm}e_1$ pair, the $24$ pairs $5e_i\mathbin{\pm}(3e_j+4\epsilon e_k)$ with distinct $i,j,k$, $j<k$, and $\epsilon=\pm1$, and the four pairs $(1,a,1,b),(1,a,-1,-b)$ with $a,b=\pm1$. Assign group masses $1/3,2/9,2/9,2/9$ and split each mass uniformly across its rows. Exact rational arithmetic gives column rank $12$, strictly positive row probabilities, and weighted column means of $1/6$. [Python block of the second comment, lines 21–56 of the body, with the four input groups, column-mean assertion and rank loop](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359478077) [Pinned replay source](https://github.com/the-omega-institute/trureturing-books/blob/01c83d5c7bf2c07d619aaa9166ed01c2af5d49e4/books/omega-unification/replay/native-hurwitz-probe-weights.py)

`ARGUED` If a weight vector gives separation at least $1/6$ on every real orthogonal unit input pair, it does so on all $35$ rows. Each row has positive probability and their weighted average is exactly $1/6$, so every row must attain equality. Full column rank gives at most one solution to $Mw=\mathbf 1/6$. Equal ray weights are therefore the unique optimum for these twelve probes. [Equality from the finite witness](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359478077)

`CERT` Use the fixed integer seed $(2,0,0,0)$ from the gate-count test. Apply exactly one gate at each of the $64$ specified addresses. All $64$ pass the divisibility test modulo four. Counting by output ray gives eight addresses for each of the four coordinate rays and four for each of the eight half-integral rays. [Integer preparation in the gate-count test](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-gate-identification) · [Python block of the first comment, lines 26–34 of the body, with the divisibility assertion and address counts](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359328706) [Pinned replay source](https://github.com/the-omega-institute/trureturing-books/blob/01c83d5c7bf2c07d619aaa9166ed01c2af5d49e4/books/omega-unification/replay/native-hurwitz-probe-distance.py)

`ARGUED` Addresses that yield the same ray give the same fidelity. The optimal address weights are exactly the allocations of mass across these $64$ explicitly selected one-step addresses whose total for each ray is $1/12$. Splitting this mass evenly within each ray gives $1/96$ per coordinate-ray address and $1/48$ per half-integral-ray address. [Summing weights by output ray](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359478077) · [Existing equal split within each ray](appendix-a-native-haar-moment-denominators.md#ou-native-projective-sixth-moment)

### When do two fidelity probes determine the quadratic character of the norm? {#ou-rational-gram-character-probes}

`MODEL` The preceding Gram matrix describes calibration on real rays. Here we fix a single nonzero rational quaternion $q$. A probe ray represented by a nonzero rational vector $a$ returns the exact rational number $\kappa_a=(a\cdot q)^2/(N(a)N(q))$, where $N(q)=q\cdot q$. For an odd prime $\ell$, let $c_\ell(r)$ be the quadratic character of the residue of the unit part $\ell^{-v_\ell(r)}r$ of a nonzero rational $r$. The target $c_\ell(N(q))$ is invariant under nonzero rational rescaling. If an integer representative has squared norm $p^k$ for a prime $p\ne\ell$ and $k\ge1$, this character is $\chi_\ell(p)^k$.

`ARGUED` Every nonzero report gives $c_\ell(N(q))=c_\ell(N(a))c_\ell(\kappa_a)$. Coordinate probes can return zero. Modulo seven any three coordinate axes suffice. Three zeros put the state on the remaining axis, where the squared norm is a rational square. For any two axes, the vectors with unmeasured coordinates $(1,1)$ and $(1,2)$ both give two zeros, but their squared norms $2$ and $5$ have opposite $c_7$ values. The 64 bilateral gates defined by left and right multiplication by unit quaternions preserve squared norm, so the same character can be read before and after a gate word. [Coordinate probes and norm preservation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7358930381)

`ARGUED` Two fixed, linearly independent rational probes decide the character for every nonzero rational input exactly when their Gram determinant $g=N(a)N(b)-(a\cdot b)^2$ has odd $v_\ell(g)$ and $c_\ell(g)=1$. A double zero confines the input to their common orthogonal complement. In a rational orthogonal basis its norm is $As^2+Bt^2$. Let $M$ have the two probes and the two kernel basis vectors as columns. Its block-diagonal Gram matrix gives $gAB=\det(M)^2$. If the coefficients have valuations of the same parity, rescale one basis vector by an integer power of $\ell$ to equalize the valuations, then remove the common power of $\ell$ to obtain unit coefficients $A_0,B_0$. For any nonzero target $h$, the sets $A_0\{x^2\}$ and $h-B_0\{y^2\}$ in $\mathbf F_\ell$ each have $(\ell+1)/2$ elements and must intersect. Lifting integer representatives gives both signs in the common kernel. If the parities differ, the nonzero term of lowest valuation determines the sign, and the two basis vectors realize $c_\ell(A)$ and $c_\ell(B)$ respectively. With opposite parities, the double zero thus determines the sign exactly when $c_\ell(A)=c_\ell(B)$. In that case the answer can be computed in advance from either basis vector. The fact that $gAB$ is a rational square gives the Gram criterion. A single probe or two collinear probes leave a three-dimensional kernel, where two coefficients always have valuations of the same parity and therefore give an ambiguous zero reading on the full rational domain. [Prime-by-prime Gram criterion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359104591)

`ARGUED` Modulo seven the orthogonal probes $(0,2,-1,0)$ and $(0,3,6,-5)$ attain the two-probe lower bound. The norm on their common kernel is $s^2+14t^2$, whose unit character is positive at every nonzero input. This assumes that the specified probe rays are available and that their readings are exact. [Rational orthogonal calibration](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359008898)

`CERT` Among the twelve Hurwitz unit rays, the 66 distinct pairs give 18 Gram determinants equal to $1$ and 48 equal to $3/4$. [Rational replay of all pairs](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359104591)

`ARGUED` The valuation of $1$ is always even. The valuation of $3/4$ is odd only at $\ell=3$, where $c_3(3/4)=+1$. Thus exactly the 48 nonorthogonal pairs in this dictionary suffice modulo three.

### How many readings does knowing the cut direction save? {#ou-registered-and-hidden-native-cut-probes}

`MODEL` Can an observer use the cut direction before taking the readings that identify a real ray in four dimensions? The instrument has four coordinate probes and the eight half-integral probes $(1,\pm1,\pm1,\pm1)/2$. Each unit probe $s$ reports $(s\cdot u)^2$ on a unit input $u$. One cut constrains the input to be perpendicular to one native anchor ray. Two cuts constrain it to be perpendicular to two distinct native anchors. The observer chooses the probes in advance using the available preparation information and must then distinguish every allowed input.

| Constraint on the input | Anchors supplied | Only the constraint type supplied |
| --- | ---: | ---: |
| One cut | 5 | 9 |
| Two cuts with orthogonal anchors | 2 | 9 |
| Two cuts with nonorthogonal anchors | 2 | 6 |

`ARGUED` Each entry gives the minimum number of probes guaranteeing recovery. For one known cut, take its anchor as the first axis. Two of the other three axis readings give the third by normalization. The half-integral probes restrict to four body-diagonal readings, of which three determine the three off-diagonal entries of the ray projector. Too few axes or body-diagonal directions leave a pair of indistinguishable rays. With two known anchors the input lies in a plane. Two probes whose projections are neither parallel nor perpendicular determine both components of the doubled direction angle and hence the direction modulo $\pi$. A single squared reading has a reflection ambiguity. [Criterion for one cut](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360256766) · [Criterion for two cuts](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360301527)

`ARGUED` With the anchors hidden, one cut or two cuts with orthogonal anchors require nine probes. Three from each of the three native orthonormal bases recover all readings. If two rays of one basis are missing, they themselves are indistinguishable inputs. The other two rays of that basis are common hidden anchors. For hidden nonorthogonal anchors, three probes from each half-integral basis suffice. Completing the two missing readings gives all pairwise coordinate products from the eight sign directions. These products determine the ray if at least three coordinates are nonzero. If exactly two are nonzero the anchor constraint forces equal magnitudes. A single nonzero coordinate is incompatible with the constraint. [Recovery with hidden anchors](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360437163)

`CERT` To check the last lower bound, enumerate primitive integer vectors with coordinates of magnitude at most three and first nonzero coordinate positive. Exactly $156$ of these rays are perpendicular to a pair of nonorthogonal native anchors. For each five-probe set, compare their five fidelity readings by integer cross multiplication. Every one of the $792$ sets has two distinct inputs with the same report, each carrying its own valid anchor pair. Every five-probe design therefore has a counterexample. Interpreting a reading count as elapsed time requires a clock evolution law. [Integer replay and anchor witnesses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7360543897)

### Can bilateral gates exchange two mirror readings after restoring the same section? {#ou-bilateral-registered-chair-observer}

`MODEL` The preceding calibration compares real spinor rays. Here we compare two tilings in the imaginary three-space $V=\mathrm{span}(i,j,k)$. Use the undecorated seven-cell carrier of Chair44, formed by removing the positive corner cell of a $2\times2\times2$ cube. Each tiling uses translates of the tile in the same orientation, with translation lattices $L_+=\ker(x+2y+4z\bmod7)$ and $L_-=\ker(x+4y+2z\bmod7)$. Take the three face-normal lines as coordinate axes. Choose the direction on each axis that has positive projection onto the notch diagonal $d=i+j+k$, and fix the orientation of space. This permits cyclic relabeling of the axes. Take one tile's bounding-box center as the origin and record every center displacement in a closed ball, including the origin. Measure the radius in unit-cube edge lengths. [Seven-cell carrier and panel contacts](https://github.com/the-omega-institute/trureturing-books/blob/9cb52c0a96d77a929470ed3131a4190ed0b996d0/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md#sec-ch30-9-3) · [Sampling the centers of the two lattices](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357482199)

`ARGUED` The seven cell origins represent all seven residue classes in either quotient, so each lattice gives a translation tiling. Translations by seven units along the three coordinate axes are independent periods. The reflection $S(x,y,z)=(x,z,y)$ exchanges the lattices and preserves the single tile. If a rigid motion matches whole tiles, the face normals force its linear part to be a signed axis permutation, and the notch direction forces all signs to be positive. The cyclic permutations are the orientation-preserving choices. They preserve each of the two distinct lattices, so no such motion exchanges the whole-tile tilings. [Derivation of whole-tile isometries and periods](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357509971)

`MODEL` Allow any finite word in the 64 bilateral geometric gates, including the empty word. Each step acts by $X\mapsto u_\epsilon X\bar u_\eta$, with $u_\epsilon=(1+\epsilon_1i+\epsilon_2j+\epsilon_3k)/2$ and the two sign triples chosen independently. Intermediate steps may leave $V$. Require the final map to send the whole of $V$ back to itself and fix the directed vector $d$. A fixed priority order and divisibility tests at every step further restrict the words that a program can execute. [Definition of the gates](https://github.com/the-omega-institute/trureturing-books/blob/9cb52c0a96d77a929470ed3131a4190ed0b996d0/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3) · [Calibration at the final step](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357578004)

`ARGUED` A word acts by $T(X)=UX\bar W$. Since $V^\perp=\mathbb R1$, the final map preserves $V$ exactly when $U\bar W=s\in\{\pm1\}$. Then $T|_V=s\,\mathrm{Ad}_U$, where $\mathrm{Ad}_U(X)=UX\bar U$. Conjugation by each left generator has zero diagonal and off-diagonal entries $(\epsilon_a\epsilon_b\pm\epsilon_c)/2$, where $c$ is the remaining axis. Its entries are integers. Orthogonality forces exactly one $\pm1$ entry in each row and column, so the matrix is a signed coordinate three-cycle. The product has even permutation and positive sign product. If $T(d)=d$ as well, all final coordinate signs are positive, forcing $s=1$. The resulting actions form the cyclic group $C_3$. The empty word gives the identity, and the one-step gates with matching factors $u=(1+(i+j+k))/2$ or $u=(1-(i+j+k))/2$ give the two opposite three-cycles. Cycling the axes scales each set of congruence weights by a unit modulo seven, so each lattice is preserved. [Derivation for all finite words](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357578004)

`ARGUED` Below closed-ball radius $\sqrt5$, both lattices contain only the origin and, when within range, $\pm(1,1,1)$. Axial displacements of squared norm $1$ or $4$ fail the congruence tests, as do signed sums of two coordinate units at squared norm $2$. At squared norm $3$, the three signed weights sum to a multiple of seven only when all signs agree. Integer vectors of squared norm $5$ are permutations of $(\pm2,\pm1,0)$. For $L_+$, doubling the weights $1,2,4$ gives $2,4,1$ modulo seven. These residues are disjoint from their negatives, so the unit term must have the matching weight with opposite sign. The congruence therefore keeps the three cyclic permutations of $(2,-1,0)$ and their negatives. Applying $S$ gives the six points in $L_-$, disjoint from the first six. The first distinguishing closed-ball radius in the oriented tile frame is therefore exactly $\sqrt5$. [Radius lower bound and shell derivation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357482199)

`CERT` For each lattice, take only its six integer displacements of squared norm $5$ specified above. Evaluate $(v_x-v_y)(v_y-v_z)(v_z-v_x)(v_x+v_y+v_z)$ at each point. In $L_+$, the representative $(2,-1,0)$ gives $3(-1)(-2)(1)=6$. Cycling the axes and negating the vector preserve the value. Exchanging the last two axes reverses its sign. The two sums over six points are $36$ and $-36$, respectively. [Exact six-point formula and representative calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357482199)

`ARGUED` Changing what the instrument records changes what it can distinguish. Since $S$ is a distance-preserving bijection, recording only distances and multiplicities gives the same report at every radius. With the frame removed, central symmetry of the lattices lets the proper rotation $-S$ exchange them as well. Orthogonally projecting the displacements in the closed ball onto the plane $y=z$ gives identical points with identical multiplicities at every common radius, since this projection $P$ satisfies $PS=P$. [Distance-preserving pairing for radial records](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357482199)

[Continue with gate actions that agree at one initial state.](appendix-a-rational-orthogonal-gates.md#sec-ou-gate-coincidences)

#### Exact projection counts for the six-point mirror shells {#ou-seven-chair-shadow-integer-replay}

`CERT` Use the integer points of squared norm exactly $5$ in the lattices $L_+,L_-$ above. Call the two six-point sets $A,B$. Form all $36$ differences $a-b$ with $a\in A,\ b\in B$. Divide each by the greatest common divisor of its absolute coordinates and choose the representative $n$ whose first nonzero coordinate is positive. For each normal, use the integer vector $K_n(a)=(n\cdot n)a-(a\cdot n)n$ as the counting key for a shell point $a$. For each key, take the smaller of the two shell counts and sum these minima. The table gives all normals obtained from the cross-shell differences and their shared counts for exact orthogonal projections of this fixed shell pair in a common frame.

| Normal representatives | Shared count per direction |
| --- | ---: |
| $(1,-1,0),(1,0,-1),(0,1,-1)$ | 6 |
| $(1,1,0),(1,0,1),(0,1,1)$ | 2 |
| $(4,-1,-1),(1,-4,1),(1,1,-4)$ | 2 |
| $(1,1,-1),(1,-1,1),(1,-1,-1)$ | 2 |

[Original cross-product replay code](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7358807476) · [Prime-power preparations modulo seven and total variation](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-mod-seven-mirror-shell-projections)

#### What prime information survives in two coordinates with a hidden scale? {#ou-hidden-frame-prime-residues}

`MODEL` In the quotient modulo seven, start with one of four named defect triples $(0,2,6),(0,6,4),(0,6,2),(0,4,6)$. For $X\ge2$, draw a prime power $p^j\le X$ with $j\ge1$ and $p\ne7$, weighted by $\log p$. Write $N=p^j\bmod7$ and $k_s=\Pr(N=s)$. The preparation may choose the seed using $N$. It then draws a fresh uniform affine map $t\mapsto at+b$ with $a\ne0$ for all three coordinates. Finally it adds $N$ to the third reading, producing $(x,y,z')$. The observer knows the coordinate labels. The mirror and calibration are hidden.

`ARGUED` A single coordinate is uniform. From $(x,z')$ read the difference $d=z'-x$. Conditional on $N=n$, this is uniform over the six residues other than $n$. Its population histogram $q_s=\Pr(d=s)$ therefore gives $k_s=1-6q_s$. For any nonprincipal character modulo seven extended by $\chi(0)=0$, we obtain $-6\,\mathbb E\chi(d)=\sum_s k_s\chi(s)$. Repeated samples of two coordinates thus estimate all five complex character sums. [Conditional laws and coordinatewise inversion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362683427)

For instrument calibration, allow any nonzero input $N$ and take the worst case over that input and all allowed hidden preparation strategies. A known prior at a particular cutoff can give additional information. For example, at $X=2$ the input always equals $2$. To decode an individual input, keep all three coordinates and compute $z'-x-c(y-x)$ for $c=3,5$. The unordered pair of results is $\{N,J\}$. Exactly one linear form cancels the seed, while the other adds a uniform nonzero difference. Discard zero and choose fairly if two candidates remain. The worst-case success probability is $7/12$. With a uniform nonzero input and a fresh fair mirror choice, both nonzero candidates give the same likelihood for the full report, establishing optimality. [Single-trial decoding and total variation bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362767258)

Draw $N$ once for the whole trial. Each round is one three-coordinate query. The preparation may choose a new seed from $N$ and the history, then independently draw a uniform $(a,b)$ for all three coordinates and add $N$ to the third reading. Intersect the pairs and discard zero. Ambiguity remains after $t$ rounds with probability exactly $5/6^t$, since all the extra candidates must equal the same incorrect nonzero residue. Two rounds give an optimal worst-case success probability of $67/72$. Stopping when a single candidate remains gives zero-error identification in an optimal worst-case mean of two three-coordinate queries. Under a uniform nonzero input and independent fair mirror choices each round, two surviving candidates give the same likelihood for the full history. A zero-error decoder must then continue. This yields the matching bounds for two-round success and mean query count. [Fresh calibrations and the stopping rule](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362806391)

#### What is the smallest common period cell for the seven-cell tiling and edge signs when every coordinate square is negative? {#ou-seven-chair-negative-face-period}

`MODEL` Give the preceding same-orientation tilings of the seven-cell carrier an independently prescribed edge-sign observable. Fix the labeled coordinate axes and either tile-origin lattice $L=L_+$ or $L_-$. Give each undirected unit edge of the integer cubic grid a sign and require a product of $-1$ around each elementary coordinate square. A common period must preserve both the edge signs and the tile origins. The model uses the carrier occupancy and edge signs. The relief geometry of the full Chair44 tile constrains its panel contacts. [Edge-sign model](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361951272) · [Chair44 panels and periods, §§1.2–2](https://arxiv.org/html/2609.19214v1)

`ARGUED` The original cell of volume seven cannot support these signs. Take all seven parallel squares of one orientation in the quotient. Each edge in either direction appears twice, giving total product $+1$, whereas seven negative squares give $-1$. A common period lattice is contained in $L$, so its cell volume is a multiple of seven. Doubling the original cell attains the next possible volume. Put $\ell(x,y,z)=x+y\pmod2$ and $h(x,y,z)=y+z\pmod2$. Give the positive $i$-edge from $v$ the sign $(-1)^{\ell(v)h(e_i)}$. Exchanging unit steps along any two distinct axes changes the product by $(-1)^{\ell(e_i)h(e_j)+\ell(e_j)h(e_i)}=-1$. Every translation in $L\cap\ker\ell$ preserves this assignment. The least common period cell therefore has volume $14$ for either origin lattice. [Seven-cell obstruction and fourteen-cell construction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361951272)

`ARGUED` Since $L$ has index seven, $7v\in L$ and $7v\equiv v\pmod2$ for every $v\in\mathbb Z^3$. Thus reduction modulo two identifies $L/2L$ with $\mathbb F_2^3$. Every index-two sublattice of $L$ has the form $P=L\cap\ker\ell$ for a nonzero linear form $\ell$ modulo two.

`CERT` For each triple of axis weights, $(1,2,4)$ and $(1,4,2)$ modulo seven, the replay enumerates the seven nonzero forms $\ell$. On each $\mathbb Z^3/P\cong\mathbb Z/7\times\mathbb Z/2$, set the increment on axis $i$ to $(w_i,\ell(e_i))$. There is one sign variable per vertex and axis and one square equation per vertex and axis pair. Binary elimination uses $42$ variables and $42$ equations requiring the XOR of the four edge bits to be one. Exactly three forms work for each $L$, namely $\ell=x+y,x+z,y+z$. Each consistent system has rank $26$ and leaves $16$ free sign bits. [Original comment, `replay()` code block](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7361951272)

`ARGUED` On the fourteen-vertex quotient graph, each vertex has an independent choice of sign reference. Multiply each edge sign by the reference signs at its two endpoints. Each reference sign occurs twice around a square, preserving the square product. The graph is connected, so only the two constant choices fix all edge signs and each orbit has $2^{13}$ assignments. Thus each minimal cell admits eight equivalence classes under vertex sign changes.

`MODEL / ARGUED` If the seven-cell period of the origins is retained, how many squares must have positive edge product? Use the positive unit $x$ step to label the quotient modulo seven and the starting vertex to label a positive coordinate square. The seven products for any fixed normal multiply to $+1$, so an odd number must be positive. Each of the three normals therefore contributes at least one defect. `CERT` Placing one at each normal and testing the $7^3$ location triples $(d_x,d_y,d_z)$ gives fourteen compatible triples per origin lattice. Thus three defects suffice. Translate to $d_x=0$. With axis steps $(1,2,4)$ the pairs $(d_y,d_z)$ are exactly $(2,6),(6,4)$. With $(1,4,2)$ they are $(6,2),(4,6)$. `ARGUED` A translation can put one reported defect at any site. Reporting $d_z-d_y$ for the $y$- and $z$-normal defects gives $4,5$ modulo seven on the first lattice and $2,3$ on the second. With the positive $x$ direction calibrated, two defect positions distinguish the mirror lattices in a minimum-defect cell. [Seven-cell defect equations and replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362117270)

## Which correlations survive two cuts on the same prime power? {#ou-paired-prime-octant-characters}

`MODEL` Draw one prime power $n=p^j\le X$ coprime to $105$ with weight $\log p$, where $j\ge1$ and $X\ge2$. The total weight $A(X)$ is the sum of these $\log p$ terms. Write $x_i=(n/\ell_i)$ for the Legendre symbols with $\ell_i=3,5,7$. Starting at a fixed signed axis, use horizontal transport along the short arcs of the octahedron, with one step per edge. Delete one edge from each of the three coordinate great circles. A setting $e\in\{\pm1\}^3$ prescribes whether the two deleted edges incident to axis $i$ use the same endpoint ($e_ix_i=1$) or opposite endpoints ($e_ix_i=-1$). The instrument reports the number $M_e$ of directed shortest routes that return with a negative sign. [Prime-power preparation and deletion settings](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363376739)

`CERT` For every deletion pattern and signed start, the first negative return takes six steps. If at most one axis uses opposite endpoints, $M_e=2$. Otherwise $M_e=6$. Thus $b_e=(4-M_e)/2$ is the majority sign among the three $e_ix_i$. [Integer recurrence for the six-step routes](#ou-paired-prime-octant-route-replay)

`ARGUED` Set $e^0=(+,+,+)$ and let $e^i$ flip only axis $i$. Hold the same input $n$ and read $b_0,b_i$ at settings $0,i$. If the other two signs agree, flipping $i$ leaves the majority unchanged. If they disagree, it reverses the majority. Thus $b_0b_i=x_jx_k$ for the two other axes $j,k$. Three paired settings give the means of all three pair products. Applying $2b_e=\sum_i e_ix_i-(\prod_i e_i)(\prod_i x_i)$ to the four marginal means gives four orthogonal rows, so we can recover the three single-sign means and the mean of the triple product. Walsh inversion gives the eight population probabilities from these seven means. By the Chinese remainder theorem, each sign triple represents six unit classes modulo $105$. The eight point masses span the space of input laws, so checking the inverse on them extends the identity by linearity to every input law. [Paired readings and inversion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363455581)

`CERT` The finite replay enumerates the $48$ unit classes modulo $105$ and checks the inverse for the point mass at each of the eight sign inputs. [Unit-class enumeration in `replay()`](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363376739) · [Point-mass inversion in `replay()`](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363455581)

`MODEL` If the instrument only compares sampled routes, hold the same $n$ across two settings. Conditional on $n$ and both deletion patterns, make four mutually independent draws, two uniformly with replacement from the $M_e$ directed shortest negative-return routes of each setting. Each setting reports just whether its two routes coincide. [Anonymous route sampling protocol](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363510385)

`ARGUED` In one setting the coincidence indicator $I$ satisfies $\Pr(I=1\mid M)=1/M$, so $6I-2$ is unbiased for $b=(4-M)/2$. Conditional on the input and both deletion patterns, the indicators from the two settings are independent, so the product of the two estimates is unbiased for $b_0b_i$. [Collision probability and sign correlations](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363510385)

`ARGUED` Let $\Delta(X)$ be the total variation distance between the eight population probabilities and the uniform law. The Dirichlet GRH theorem in Chapter 3 supplies the zero condition in Theorem 3 of the cited paper for modulus $105$ and its divisors. Theorem 3 gives prime-power weight $X/48+O(\sqrt X\log^2 X)$ in each unit class modulo $105$. Each sign class combines six unit classes, and the total weight is $A(X)=X+O(\sqrt X\log^2 X)$. Normalizing gives $\Delta(X)=O(X^{-1/2}\log^2 X)$. [@thm-ou-ch03-imported-rh] · [Unit-class estimate, Theorem 3](https://arxiv.org/pdf/2003.01925v4#page=2)

`ARGUED` Conversely, for every nonempty set of axes $J$, the absolute mean of the corresponding Legendre-symbol product is at most $2\Delta(X)$. Suppose that for every $\epsilon>0$, $\Delta(X)=O_\epsilon(X^{-1/2+\epsilon})$ holds at all sufficiently large real cutoffs. Multiplying by $A(X)\le X\log X$ and absorbing the logarithm gives $O_\eta(X^{1/2+\eta})$ for the unnormalized Mangoldt sums of the seven nonprincipal quadratic characters, for every $\eta>0$. Passing to primitive characters adds at most $\log X$ per restored base prime. Mellin integration of the primitive sums, the Euler product, and the functional equation then put all nontrivial zeros of the corresponding real primitive $L$-functions of conductors $3,5,7,15,21,35,105$ on the critical line. The normalized principal character has mean one. [Analytic converse for the seven characters](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363562790) · [Euler product and functional equation](https://dlmf.nist.gov/25.15)

### Integer recurrence for the six-step routes {#ou-paired-prime-octant-route-replay}

`ARGUED` Adjacent vertices $u,v$ are orthogonal unit pure imaginary quaternions. The horizontal lift of the short arc is a quarter turn about $u\times v$, given by left multiplication by $(1+u\times v)/\sqrt2$. The rotation axis stays perpendicular to the points on the arc, so the lift has no fibre component about the current axis. [Octahedral short arcs and horizontal lifts](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octahedral-phase-readout)

`CERT` Choose one of the four edges to delete on each coordinate great circle, then choose any of the six signed starting axes. This gives $4^3\cdot6$ inputs. Initialize the count at the starting axis with quaternion $1$ to one. At each step along a retained edge $u\to v$, change the current quaternion numerator $Q$ to $(1+u\times v)Q$ and add its count to the new state $(v,(1+u\times v)Q)$. The common denominator at step $t$ is $(\sqrt2)^t$. At even steps the count of negative returns is the count at the starting axis with numerator $-2^{t/2}$. At odd steps no integer numerator equals $-(\sqrt2)^t$. Iterate through step six. Grouping by the number $0,1,2,3$ of axes with opposite endpoints gives $48,144,144,48$ inputs. The respective counts at step six are $2,2,6,6$, and all earlier counts are zero. The replay covers octahedra with one missing edge per great circle and their signed starting axes. [Deletion incidences and route counts](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7363376739)

## A detector with common gain and bias {#ou-native-complementary-affine-detector}

`ARGUED` Allow every separation report to have the same unknown multiplicative gain $a>0$. Use two strict geodesic gaps $0<t_1<t_2<t_*$ and the complementary balance pair at $t_b$. With $W=\max(Q_+,Q_-)-P$, the measured values are $g_j=2a\sin(t_j-P)\cos W$ for $j=1,2$, and $b_\pm=a\mathscr B(P,Q_\pm)$. The ratio $g_1/g_2=\sin(t_1-P)/\sin(t_2-P)$ strictly decreases with $P$. Its derivative is $-\sin(t_2-t_1)/\sin^2(t_2-P)$.

With $P$ known, the smaller balanced report uses $M=\max(Q_+,Q_-)$ since $\mathscr B$ decreases in its second coordinate. The ratio $g_2/\min(b_+,b_-)$ is $2\sin(t_2-P)\cos(M-P)/\mathscr B(P,M)$. Its $M$ derivative at zero budgets is $2\sin t_2\,c_b/\mathscr B(0,0)^2>0$, so it determines $M$ for small budgets. Divide $g_2$ by $2\sin(t_2-P)\cos(M-P)$ to recover $a$. Then invert each labeled balance report divided by $a$ to recover $Q_+,Q_-$. The same decoder applies at $u=v$. For fixed gaps and gains in a compact positive interval, the denominators and monotonicity derivatives are bounded away from zero, giving a locally Lipschitz inverse.

An additional common additive bias is read by a fifth setting at $t=0$. The nominal balls have a common axial point. Choosing zero independent shifts and then applying any permitted common shift gives a feasible coincident pair. The clean separation is zero, so this setting reads the bias. Subtract that report from the four nonzero-gap reports and apply the gain decoder. A componentwise error of at most $\xi$ in the raw reports gives at most $2\xi$ in each corrected report. The null error cancels from the difference of the two balanced reports.

The same noisy zero-gap reading enters all four corrected reports. Its effect is included in the sharp local error coefficients by taking the absolute row sums in the raw coordinates. At the nominal gain $a_0$, write $B_0=\mathscr B(0,0)$, $s_j=\sin t_j$, $c_j=\cos t_j$, and $\Delta=\sin(t_2-t_1)$. For raw increments $z_0,z_1,z_2,z_+,z_-$ write $\widehat z_i=z_i-z_0$. The inverse linearization is

$$
\begin{aligned}
\Delta b&=z_0,\\
\Delta P&=\frac{s_1\widehat z_2-s_2\widehat z_1}{2a_0\Delta},&
\Delta a&=\frac{c_1\widehat z_2-c_2\widehat z_1}{2\Delta},\\
\Delta d&=\frac{z_--z_+}{2a_0c_b},\\
\Delta e&=(p_b/c_b-1)\Delta P+
\frac{B_0}{a_0c_b}\Delta a-\frac{\widehat z_++\widehat z_-}{2a_0c_b},\\
\Delta u&=(\Delta P-\Delta d)/2,&\Delta v&=(\Delta P+\Delta d)/2.
\end{aligned}
$$

In particular the raw error coefficients for $P,a,d$ are $s_2/(a_0\Delta)$, $c_1/\Delta$, and $1/(a_0c_b)$. If $R_1,R_2$ are the coefficients of $z_1,z_2$ in the $e$ row, its coefficient is $|R_1|+|R_2|+1/(a_0c_b)+|1/(a_0c_b)-R_1-R_2|$. The last term is the contribution of $z_0$. The forward and inverse remainders have relative Lipschitz size $O(\rho)$ in a parameter neighborhood of radius $\rho$. The compatible-range midpoint and opposite raw coordinate perturbations in the interior therefore give the matching minimax limit. This uses the same double-limit convention as the calibrated three-record comparison.

## Minimum count with an uncalibrated detector {#ou-native-affine-minimum-settings}

`ARGUED` Five scalar settings are necessary to recover the three positive budgets together with the detector gain and bias. Allow each next setting to be any deterministic function of the exact previous reports. Use the same native-probe box separation, with any fixed preparation angle and gap for which the rotation balls are defined. A fixed setting produces a semialgebraic scalar function of $\tan u,\tan v,\tan(e/2),a,b$. To see this, encode each axial rotation by its cosine and sine on the unit circle. The allowed offsets satisfy $\cos\delta_v\ge\cos(2v)$, $\cos\delta_u\ge\cos(2u)$ and $\cos\delta_e\ge\cos e$ on the short offset arcs. The three cosine thresholds are rational in the listed tangent coordinates. Unit quaternions, rotation balls with fixed radii, and orthonormal lab frames are semialgebraic. The box norm of the differences of the two probe columns uses a finite maximum of absolute values. Expressing the inner minimum and outer maximum by quantifiers over the compact sets preserves semialgebraicity by real quantifier elimination. The reported value applies the affine map $y\mapsto ay+b$ to this optimum.

Begin with a five-dimensional open region of positive budgets and gain. At any fixed transcript choose a relatively open differentiable cell of its surviving semialgebraic parameter manifold on which the next scalar report is differentiable. If the report is locally constant, an open patch survives with its full dimension. If it varies on a connected differentiable cell of full dimension, some point has a nonzero differential and a regular level locally lowers the dimension by one. Restrict that level to a sufficiently small semialgebraic neighborhood. The next chosen setting is the same throughout this surviving level. After at most four such readings there is still a positive-dimensional set with one transcript. This proves the lower bound even if the rule selecting settings is discontinuous. The five-setting decoder attains the count on its local strict branches.

## Best limiting budget gain for the five settings {#ou-native-affine-optimal-gaps}

`ARGUED` Score $u,v,e$ by their largest absolute error, with each raw reading having error at most $\xi$. Fix the nominal gain $a_0>0$. For one strict balanced gap $t_b$ and strict geodesic gaps $0<t_1<t_2<t_*$, put $A=1-p_b/c_b$, $m=B_0/c_b$, and $N(t)=m\cos t-A\sin t$. The worst limiting budget coefficient is the $e$ coefficient
$$
L_e=\frac1{a_0}\left[\frac2{c_b}+\frac{N(t_2)}{\sin(t_2-t_1)}\right].
$$

Indeed, the geodesic entries of its inverse row are $R_1=-N(t_2)/(2a_0\sin(t_2-t_1))$ and $R_2=N(t_1)/(2a_0\sin(t_2-t_1))$. For $\mu=(t_1+t_2)/2$ and $\nu=(t_2-t_1)/2$, their sum is $(A\cos\mu+m\sin\mu)/(2a_0\cos\nu)$. Using the expressions for $p_b,c_b$ above and $B_0=D_0$, the 996-cell rational enclosure gives
$$
m\cos t_*-(A+1/2)\sin t_*>0.5,\qquad
\frac1{c_b}-\frac{A+m\sin t_*}{2\cos(t_*/2)}>0.4.
$$

These bounds give $R_1<0<R_2$ and a positive coefficient of the zero-gap reading. Summing the absolute entries of the $e$ row gives the displayed $L_e$. The first bound also gives $N(t_2)>\sin t_2/2$, so $L_e$ exceeds the equal $u,v$ coefficients $\sin t_2/[2a_0\sin(t_2-t_1)]+1/(2a_0c_b)$. Taking the midpoint of each compatible coordinate range gives the joint upper bound, and the $e$ coordinate supplies the lower bound.

Since $N(t_2)>0$, this coefficient increases strictly in $t_1$. Its $t_2$ derivative is $-N(t_1)/(a_0\sin^2(t_2-t_1))<0$. For fixed $t_b$, the infimum is approached as $t_1\downarrow0$ and $t_2\uparrow t_*$, with value $a_0^{-1}[2/c_b+m\cot t_*-A]$. The same cells, with outward dyadic square-root bounds, give a strictly negative derivative of the bracket in $h=\sin(\pi/4-t_b)$. Thus its infimum is approached with $t_b\downarrow t_*$ from the balanced side and lies in $(6.00979,6.00980)/a_0$. The limiting noise coefficient is evaluated at each fixed strict design before the design gaps approach these endpoints.

## What changes if every gap is positive? {#ou-native-affine-positive-geodesic-gaps}

`ARGUED` Keep the two complementary strict balance settings, and replace the zero-gap setting by a third strict central geodesic gap. On positive geodesic gaps the linearized report is $\Delta b-2a_0\cos t\,\Delta P+2\sin t\,\Delta a$. Three distinct gaps identify these three increments, because a line intersects the unit circle at most twice. The $e$ inverse row assigns the two balance weights $-1/(2a_0c_b)$. Its three geodesic weights $W_j$ in units of $1/a_0$ must obey
$$
\sum_j W_j=1/c_b,\qquad
\sum_j W_j\cos t_j=A/2,\qquad
\sum_j W_j\sin t_j=m/2.
$$

Put $s=t_*/2$, $C=\cos s$, $S_s=\sin s$, $X=(AC+mS_s)/2$, and $Y=(-AS_s+mC)/2$. The function $[1+C-2\cos(t-s)]/(1-C)$ has absolute value at most one on $[0,t_*]$. Multiplying each weight by that function and summing gives a lower bound on $\sum_j|W_j|$. Adding the two balance magnitudes gives
$$
a_0 L_e\ge\frac{2(1/c_b-X)}{1-C}.
$$

The same lower bound holds with any fixed number of positive geodesic settings. In the tangent model choose $\Delta b=(1+C)/(1-C)$, $\Delta P=C/[a_0(1-C)]$, $\Delta a=-S_s/(1-C)$ and $\Delta d=0$. Then each geodesic increment is the test function above. Set $\Delta e=2(1/c_b-X)/[a_0(1-C)]$ to make both balance increments equal to $-1$. Opposite perturbations in this direction can share a noisy report, giving the lower bound even if the inverse is nonlinear.

The bound is attained in the limit with geodesic gaps approaching $0,s,t_*$. The two endpoint weights have sum $(1/c_b-X)/(1-C)$ and difference $Y/S_s$, with the right endpoint weight taken first in the difference. The middle weight is $(X-C/c_b)/(1-C)$. The same rational cells give two positive endpoint weights and a negative middle weight, matching the signs of the test function. At these limiting geodesic nodes the equal $u,v$ coefficients multiplied by $a_0$ are $C/[2(1-C)]+1/(2c_b)$, below the $e$ coefficient. The derivative of the bound in $h$ is strictly negative on the 996 cells. After optimizing the balanced gap too, the infimum lies in $(46.15693,46.15694)/a_0$.

For each fixed positive geodesic gap the indicated $P$ derivative tends to $-2a_0$ as the gap tends to zero. The true zero-gap setting has derivative zero in all three budgets, since its feasible sets already intersect. This accounts for the different limiting gains.

## Prerequisites for the observation axes and gate readings

<a id="mirror-arc-prime-throat-signed-octant-word"></a>

**If the same generators are each used once, which observation can reveal their order?** `MODEL` Take the norm-five prime rotor $1+2i$ from the information-generability lab. Here it acts by left multiplication $A(q)=(1+2i)q$ on a quaternion register. The source lab acts on spatial directions by rotor conjugation. Use the signs from three orthogonal cuts to label the spatial octant and also record the four normalized coordinate squares. Choose the output representative with $w>0$ to fix its overall sign. [§30.6](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s06-information-generability-and-missing-arc-gaps.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/arc-completeness-missing-gap-sandbox/main.js) · [§30.7](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s07-octant-information-atom-and-taiji-self-similar-sphere.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/octant-taiji-sphere-nesting-sandbox/main.js)

Use the throat operation $J(q)=\bar q i$, namely $J(w,x,y,z)=(x,w,-z,y)$. Starting at $q=(0,1,1,1)$, integer arithmetic gives
$$
A(Jq)=(1,2,-3,-1),\qquad J(Aq)=(1,-2,-3,-1).
$$
`ARGUED` Both outputs have squared norm $15$ and all four squared coordinate shares agree at $(1,4,9,1)/15$. Their spatial octants are $(+,-,-)$ and $(-,-,-)$. The squared projection $(w+x)^2/(2\|q\|^2)$ onto the common waist ray $(1,1,0,0)$ gives $3/10$ and $1/30$. Adding this one rational reading reveals an order contrast of $4/15$. [§30.8](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s08-mobius-klein-taiji-and-projective-throat-reflux.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/taiji-klein-mobius-reflux-sandbox/main.js)

Append six identical $A$ steps to each instruction sequence. Both now use seven $A$ operations and one $J$. Inverting their known common rotation for calibration recovers the same contrast. This borrows the seven-to-one counts of the first Spectre/Mystic substitution column as a controlled word inventory. The seven outer chairs and central chair of Chair44 specify a spatial assembly. Its legality and the aperiodicity question require the respective tile matching rules. The experiment here measures how much order information survives in counts. [§30.9](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/en/ch30-s09-spectre-chair44-and-taiji-klein-aperiodic-projection.md) · [lab source](https://github.com/the-omega-institute/trureturing-books/blob/f35c157f78cd78f87ef03b67d056f117cff63ec6/books/quantum-geometry/viz/spectre-chair44-taiji-klein-sandbox/main.js)

## Path markers, axis information and hexagram sampling

<a id="mirror-pole-midpoint-detector-axis-knowledge"></a>

**Can changing the direction of the memory measurement reveal more route information at the same [terminal fringe visibility](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility)?** `MODEL` Prepare a pure spin along $w$. At the midpoint the direct and broken Bloch vectors are $w$ and $v=\cos\alpha\,w-\sin\alpha\,h$. Record the two spin eigenstates along a unit axis $n$ in two marker states with fixed overlap $\kappa\in[0,1)$. The reduced marker mixtures differ only in their weights, so their trace distance is
$$
D_n=\tfrac12 |n\cdot(w-v)|\sqrt{1-\kappa^2}.
$$

`ARGUED` If $h$ is calibrated, choose $n$ parallel to $w-v$ to attain the maximum $\sin(\alpha/2)\sqrt{1-\kappa^2}$. If one deterministic axis must be chosen before $h$ is known, write $n_\parallel=n\cdot w$ and $n_\perp=n-n_\parallel w$. Over the transverse circle the minimum of $|n\cdot(w-v)|$ is $\max\{0,(1-\cos\alpha)|n_\parallel|-\sin\alpha\|n_\perp\|\}$. Only $n=\pm w$ maximizes the worst-case distance, at $\sin^2(\alpha/2)\sqrt{1-\kappa^2}$.

In the same experiment at a given $h$, both specified axes lie in the plane $(w,h)$. Write the marker as a sum-record component multiplying $I$ and a difference-record component multiplying the Pauli operator $\sigma_n$. The two record components are orthogonal because $\kappa$ is real. The branch overlap is $\big[(1+\kappa)+(1-\kappa)\cos\alpha\big]/2$. The axis and its inverse-rotated image differ by $\alpha$, and their cross product is perpendicular to the initial Bloch vector $w$. The two axis choices therefore give the same terminal fringe while leaving different amounts of route information in the marker. For example, with $\cos\alpha=3/5$, $\sin\alpha=4/5$ and $\kappa=3/5$, the calibrated-direction and fixed longitudinal markers give distances $4/(5\sqrt5)$ and $4/25$, respectively, at the same visibility $23/25$.

<a id="mirror-pole-marked-clock-two-calibrations"></a>

**When both the [midpoint marker](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility) and a clock delay affect port brightness, how can they be measured separately?** `MODEL` Fix a known detour angle $\alpha$ and mark spin only along $w$. Write $p=(1-\cos\alpha)/2$, giving branch visibility $V=1-p(1-\kappa)>0$. Introduce a scalar phase delay $d$ independent of the spin and record. Recombine at one event with storage states matched and other phases calibrated. For example, for equatorial detour $\beta=\pi/2$ retain the first half and its marker. Move the direct clock at speed $v$ along its remaining $\pi/2$ and wait $5\pi/4-\pi/(2v)$ inside this half. First arrivals still agree. The direct-minus-broken proper-time difference is $d=\pi/4-(\pi/2)q(v)$, where $q(v)=v/(1+\sqrt{1-v^2})$. The speeds $3/5,4/5,12/13$ give $+\pi/12,0,-\pi/12$, respectively. The two arms share one critical-line zero draw. Use the full signed spectrum with multiplicity and weights $1/[Z(1+\gamma^2)]$, and set $F(t)=\mathbb E\cos(\gamma t)$. At controlled gain $g$ the dark-port reading is $P(g)=[1-VF(gd)]/2$. [Upstream frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/074c85a26518083daac921bba2e56bbcc98d66e4/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json)

`ARGUED` Measuring zero gain gives $V=1-2P(0)$ and $\kappa=1-2P(0)/p$. For $d\ne0$, the [first prime corner in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives $g_*=\log2/|d|$ with slope jump $J=-V|d|\log2/(2Z\sqrt2)$. The two measurements must satisfy
$$
\frac{g_*J}{1-2P(0)}=-\frac{(\log2)^2}{2Z\sqrt2}.
$$
The readings recover the marker overlap and the magnitude of the delay separately. The symmetric zero spectrum gives identical curves for $d$ and $-d$. A scan restricted to $0<g<G$ contains the first corner only when $|d|>\log2/G$. At $d=0$ the curve is constant. Absolute error $\epsilon$ in zero-gain brightness gives at most $2\epsilon/p$ absolute error in $\kappa$, reducing overlap resolution for a small detour angle. With an exact continuous trace at arbitrarily small gains, the short-delay law $ZF(t)=Z+(|t|/2)\log|t|+O(|t|)$ gives $\lim_{g\downarrow0}[P(g)-P(0)]/[g\log(1/g)]=V|d|/(4Z)$. This distinguishes what can be resolved from the whole trace and from its prime corners alone. A finite zero table has a smooth response and requires a separate calibration. [Short-delay derivation](https://github.com/the-omega-institute/trureturing-books/blob/eb0754d540818334186b8b7bf522c16d4735b32f/books/omega-unification/en/ch03-s04-s09-prime-power-local-recovery.md#prime-local-clock-law-local-logarithm)

<a id="mirror-pole-complex-marker-phase-disk"></a>

**Can a terminal fringe change when the midpoint marker states differ only by phase and their record alone cannot identify the route?** `MODEL` In the [midpoint spin marker on matched-clock routes](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-pole-midpoint-whichway-visibility), now allow a complex overlap $\kappa=\langle m_+|m_-\rangle$, with $|\kappa|\le1$, in the marking isometry. The relative controlled phase is an apparatus calibration. Specifying the two marker rays alone leaves that phase undetermined. Put $p=(1-\cos\alpha)/2$ for $0<\alpha<\pi/2$.

`ARGUED` The joint branch overlap is $\zeta=1-p+p\kappa$, and the marker-only trace distance is $D_{\rm mem}=p\sqrt{1-|\kappa|^2}$. They satisfy
$$
D_{\rm mem}^2+|\zeta-(1-p)|^2=p^2 .
$$
A two-dimensional marker can realize every allowed $\kappa$. Thus $\zeta$ fills the disk of center $1-p$ and radius $p$, with $|\zeta|\ge\cos\alpha>0$. For example, $\kappa=-1$ gives the same marker ray and $D_{\rm mem}=0$, yet $\zeta=\cos\alpha$ and the dark-port probability at zero reference phase is $p$. The relative phase induced between the spin sectors is measurable at the terminal port.

With an [independent zero-clock delay](#mirror-pole-marked-clock-two-calibrations), vary the reference phase $\vartheta$ to obtain $P_\vartheta(g)=[1-\mathrm{Re}(e^{i\vartheta}\zeta)F(gd)]/2$. Then $(1-2P_0(g))+i(2P_{\pi/2}(g)-1)=\zeta F(gd)$. Its two components at zero gain measure $\zeta$. Dividing the complex reading at any gain by the zero-gain reading recovers $F(gd)$ independently of the marker phase.

<a id="mirror-pole-marker-random-axis-disclosure"></a>

**When a [midpoint analyzer axis](#mirror-pole-midpoint-detector-axis-knowledge) can be randomized and logged, when should it lie in the transverse plane?** `MODEL` Fix the unknown route direction $h$ first. Independently draw an axis $n$ and retain its label. After marking, disclose $h$ to the decoder for equal-prior discrimination of the direct and broken routes. Write $A=1-\cos\alpha$ and $B=\sin\alpha$. For a given $h$, marker trace distance with the axis log available is $\sqrt{1-\kappa^2}\,\mathbb E_n|n\cdot(Aw+Bh)|/2$.

`ARGUED` Randomly rotating the choice of axis about $w$ equalizes performance across $h$ at the original strategy's azimuthal average. It suffices to use a fixed polar angle $\delta\in[0,\pi/2]$ and uniform azimuth, then optimize that angle. Put $a=A\cos\delta,\ b=B\sin\delta$. The quantity to maximize is the uniform azimuthal mean of $|a+b\cos\phi|$. For $a\ge b$ it equals $a$. For $0\le t=a/b\le1$ the integral gives
$$
\frac{2AB}{\pi}\frac{\sqrt{1-t^2}+t\arcsin t}{\sqrt{A^2+B^2t^2}} .
$$
The derivative has the sign of $A^2\arcsin t-B^2t\sqrt{1-t^2}$. With $x=\arcsin t$, the ratio $t\sqrt{1-t^2}/\arcsin t=\sin(2x)/(2x)$ decreases strictly, so any interior critical point is a minimum. Comparing the longitudinal and transverse endpoints gives optimal worst-case trace distance $\sqrt{1-\kappa^2}\max\{A/2,B/\pi\}$. The crossover is $\tan(\alpha/2)=2/\pi$. Small detours favor uniform transverse axes.

If the decoder never receives $h$, a uniform direction prior bounds worst-case discrimination from above. The transverse component averages to zero. Every logged axis law then yields trace distance at most $\sqrt{1-\kappa^2}\,A/2$, attained for every $h$ by $n=w$. The disclosure time of the path label determines whether axis randomization improves the result.

<a id="mirror-pole-marker-optimal-finite-axis-catalogue"></a>

**If a [random transverse axis](#mirror-pole-marker-random-axis-disclosure) must come from $K$ settings, how much worst-case resolution remains?** `MODEL` Disclose $h$ after marking. Draw an unoriented transverse unit axis $n_j$ with probability $p_j$ and log its label. Choose both directions and weights freely, with at most $K\ge2$ settings. Worst-case trace distance with the log available is $\sin\alpha\sqrt{1-\kappa^2}/2$ times $\min_{\|h\|=1}\sum_j p_j|n_j\cdot h|$, with $h$ in the transverse plane.

`ARGUED` The last factor is the centered inradius of the planar segment sum $Z=\sum_j p_j[-n_j,n_j]$. Collinear axes give zero. Otherwise $Z$ has perimeter $4\sum_jp_j=4$ and at most $m\le2K$ sides, since each generating segment is traversed in each direction along the boundary. If $Z$ contains a disk of radius $r$, move all support lines inward until they touch the disk. Their polygon lies inside the original one. The angles $\delta_j$ between successive outward normals sum to $2\pi$, so its perimeter is $2r\sum_j\tan(\delta_j/2)\ge2mr\tan(\pi/m)$. The factor $m\tan(\pi/m)$ decreases for $m\ge3$, yielding
$$
r\le \frac1K\cot\!\left(\frac{\pi}{2K}\right).
$$
Equally spaced unoriented axes with equal probabilities give the regular $2K$-gon and attain the bound. For two orthogonal axes the worst-case distance is $\sin\alpha\sqrt{1-\kappa^2}/4$. As the number of settings grows, it tends to $\sin\alpha\sqrt{1-\kappa^2}/\pi$.

<a id="mirror-pole-marking-hexagram-hours"></a>

**When the 64 hexagram gates choose the midpoint spin analyzer, do one and two updates supply the same route information?** `MODEL` Set $w=i,\ q_0=1$. At each step independently draw left and right trigrams $l,r$ uniformly from $\{(1\pm i\pm j\pm k)/2\}$. Update $q\mapsto l q r^{-1}$ and use $n=q i q^{-1}$ as the signed marking axis. The decoder retains the axis label and learns $h=h_jj+h_kk$ after marking. [Bilateral gates in *Quantum Geometry*, §38.18](https://github.com/the-omega-institute/trureturing-books/blob/main/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

`ARGUED` Of the 64 first-step choices, 16 give each of $+i,-i$ and eight give each of $+j,-j,+k,-k$. On unoriented coordinate lines every trigram shifts cyclically by one, with four choices for each direction. The difference of left and right exponents has expectation $1/4$ under either nontrivial character of the cyclic group of order three. After $m$ independent updates the line probabilities are $P_i=(1+2\cdot4^{-m})/3$ and $P_j=P_k=(1-4^{-m})/3$. For $m\ge1$ both signs on each line are equiprobable. Within either cyclic class the four rotations cover all four orientation-preserving diagonal sign changes, and multiplication by independent rotations preserves uniformity within the resulting class.

Put $A=1-\cos\alpha,\ B=\sin\alpha$. The [marker with logged axes](#mirror-pole-marker-random-axis-disclosure) gives trace distance $\sqrt{1-\kappa^2}[A P_i+B P_j(|h_j|+|h_k|)]/2$ at fixed $h$. The worst azimuth makes the sum of absolute components one. An extra step improves worst-case distance for $B>2A$ and lowers it for $B<2A$. At $\tan(\alpha/2)=1/2$ the pair $(\cos\alpha,\sin\alpha)$ equals $(3/5,4/5)$, and every step count has worst-case distance $\sqrt{1-\kappa^2}/5$. If the signed axis labels are discarded with the apparatus's original positive and negative marker labels left in place, sign symmetry gives identical memory mixtures on both routes for every $m\ge1$.

<a id="mirror-pole-hexagram-minimum-axis-labels"></a>

**Can the six signed outcomes of the [hexagram-generated analyzer](#mirror-pole-marking-hexagram-hours) be compressed into fewer log labels?** `MODEL` After at least one update, every $n\in\{\pm i,\pm j,\pm k\}$ has positive probability $\mu_n$. Allow deterministic processing of the classical axis label alone while preserving the already prepared marker state. Take $0\le\kappa<1$, $0<\alpha<\pi/2$, $A=1-\cos\alpha$ and $B=\sin\alpha$. Grouping axes into log classes $b$ gives the following marker trace distance at a disclosed $h$:
$$
\frac{\sqrt{1-\kappa^2}}2\sum_b\left|\sum_{n\in b}\mu_n\,n\cdot(Ai+Bh)\right|.
$$

`ARGUED` Preserving all six-label information for every previously unknown $h$ requires equality in the absolute-value triangle inequality within each class. The six signed terms are proportional to $\pm A,\ \pm B h_j,\ \pm B h_k$. For any two distinct labels one can choose a unit azimuth $h$ making their contributions strictly opposite in sign. Merging any two therefore loses distinction for some azimuth. The smallest log preserving the full distance in every direction has six labels.

If the particular $h$ is disclosed before compression, one bit suffices. Group the axes by the sign of $n\cdot(Ai+Bh)$, assigning zero terms arbitrarily. The triangle inequality is now an equality for this $h$. With no axis label retained the two marker mixtures agree by sign symmetry. The six-label and one-bit requirements correspond to different disclosure times.

## Pointer and spin measurements along semicircular routes

<a id="mirror-hexagram-native-semicircle-pointer-gap"></a>

**A smooth semicircle can reproduce the endpoint pointer of a [twice-orthogonal gate path](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-hexagram-antipodal-two-right-count). Can native gates trace that semicircle?** `MODEL` Set $u=i,v=j$, giving $w=(i+j)/\sqrt2$. The comparison route must consist of native short great-circle arcs and follow one smooth semicircle to its first arrival at the south pole. Use common ambient coordinates at the two poles.

`ARGUED` A gate cannot go directly from north to south, so the semicircle must contain an interior Hurwitz label. An equatorial label is a directed coordinate axis. A label with all four coordinates $\pm1/2$ fixes a unit body diagonal as equator direction. Each such direction is realizable in two steps through a corresponding intermediate point. The semicircle through the face diagonal $w$ contains no interior gate label. Write $n$ for an admissible smooth direction, with endpoint transport $H_n=I-2nn^\mathsf T$. The largest absolute dot product of $n$ with $w$ is $\sqrt{2/3}$, attained at $n_\pm=(i+j\pm k)/\sqrt3$. Hence
$$
\min_n\|H_n-H_w\|_{\rm op}
=\min_n 2\sqrt{1-(w\cdot n)^2}=\frac{2}{\sqrt3}.
$$
A pointer initially aimed along $w$ attains the displayed operator norm as its final vector distance. Synchronizing endpoint clocks also preserves this discrepancy. The bound depends on the intermediate points the gate family supplies.

<a id="mirror-hexagram-native-semicircle-mixture-gap"></a>

**Can an observer reproduce the two right turns by randomly choosing an [available smooth semicircle](#mirror-hexagram-native-semicircle-pointer-gap) and reading the mean pointer?** `MODEL` Fix the target bisector $w=(i+j)/\sqrt2$. Choose the smooth direction $n$ with probability $p_n$ and read the mean three-component endpoint pointer in a common frame. Its mean transport is $\overline H=\sum_n p_n H_n$.

`ARGUED` Preparing and reading along $w$ gives
$$
w^\mathsf T(\overline H-H_w)w=2\bigl(1-\mathbb E(n\cdot w)^2\bigr)\ \ge\ 2/3.
$$
Choose the lines $n_\pm=(i+j\pm k)/\sqrt3$ with equal probability. Their second moment is $(2/3)ww^\mathsf T+(1/3)kk^\mathsf T$. Thus $\overline H-H_w=(2/3)(ww^\mathsf T-kk^\mathsf T)$ has operator norm exactly $2/3$. Equality requires all the mass on those two lines. Unequal weights leave a transverse component, giving a larger vector discrepancy already on input $w$. The optimal mixture therefore fixes the total probability on each line.

<a id="mirror-hexagram-coherent-pointer-half"></a>

**Can coherent erasure at the endpoint recover the two-turn transport despite the [mean-pointer discrepancy](#mirror-hexagram-native-semicircle-mixture-gap)?** `MODEL` Encode the pointer as a coherent three-dimensional state. Use common endpoint frames and align branch clocks, phases and auxiliary records. A control selects one native smooth semicircle. Normalized control preparation and a rank-one success projection give a successful operation $K=\sum_n z_n H_n$, with $\sum_n|z_n|\le1$ by Cauchy–Schwarz.

`ARGUED` Put $w=(i+j)/\sqrt2$ and $n_\pm=(i+j\pm k)/\sqrt3$. Substitution in $H_n=I-2nn^\mathsf T$ gives
$$
H_w=\tfrac34(H_{n_+}+H_{n_-})-\tfrac12 H_k.
$$
Prepare the three paths with amplitudes equal to the square roots of $3/8,3/8,1/4$, apply a minus sign on the $k$ branch and project back onto the prepared control. Then $K=H_w/2$ and the success probability is $1/4$ on every pointer input. Upon success the transport agrees with the two-turn target, including its action on a pointer entangled with a reference.

Two matrix elements bound the success rate directly. Put $L(X)=X_{kk}-X_{ij}$. Every native axis or body-diagonal semicircle has $|L(H_n)|\le1$, while $L(H_w)=2$. If $K=cH_w$, it follows that $2|c|\le\sum_n|z_n|\le1$. Thus $1/4$ is optimal for one controlled route choice and one rank-one success projection. Recording the success flags still identifies the preparation statistically.

<a id="mirror-hexagram-shared-control-spin-or-pointer"></a>

**Can the same [coherently erased paths](#mirror-hexagram-coherent-pointer-half) serve either a pointer or a spin probe?** `MODEL` Fix the book's [left-invariant spin reference](ch03-s04-s08-s02-clock-cycles-and-reunion.md#mirror-antipodes-right-joins-bisector-spin). An oriented semicircle has spin transport $S_n=-n$, which changes sign on reversing $n$. The probe belongs to the direct sum of distinguishable pointer and spinor sectors. The target acts as $H_w$ and $S_w$ on these sectors, with calibrated relative phases.

`ARGUED` For a spinor alone, equally weighted preparation and erasure on $n_\pm=(i+j\pm k)/\sqrt3$ give $(S_{n_+}+S_{n_-})/2=\sqrt{2/3}\,S_w$. Every allowed semicircle obeys $|n\cdot w|\le\sqrt{2/3}$. Projecting the successful operator's spin coefficient onto $w$ therefore bounds the success probability by $2/3$, which this choice attains.

Now require one control to give the same success amplitude in both sectors. Keep the [pointer experiment's](#mirror-hexagram-coherent-pointer-half) line probabilities $3/8,3/8,1/4$ and its minus sign on the third line. On each body-diagonal line choose the two orientations with conditional probability difference $\sqrt{2/3}$. Balance the two orientations on the $k$ line. Orientation reversal preserves the pointer transport. The $k$ spin contributions cancel and the body diagonals give $(3/8)\sqrt{2/3}(S_{n_+}+S_{n_-})=S_w/2$. The common success operation is $(H_w\oplus S_w)/2$, with probability $1/4$ on every superposition of sectors. The pointer sector already enforces the matching upper bound.

<a id="mirror-hexagram-shared-path-tensor-witness"></a>

**If a pointer and a spinor travel together, does the [simulation of either probe](#mirror-hexagram-shared-control-spin-or-pointer) reproduce every joint reading?** `MODEL` Carry both probes on the selected smooth route, which applies $H_n\otimes S_n$. Compare process amplitudes coherently at the endpoint. One controlled route choice followed by erasure gives an operator in the complex linear span of these tensor products. Keep $w=(i+j)/\sqrt2$.

`ARGUED` For a pointer operator $A$ take $h(A)=A_{kk}-A_{ii}$. For a spin operator $B$ take $s(B)$ to be minus its quaternion $j$ coefficient, extended complex linearly. A calibrated process reference can read the linear functional $h\otimes s$. On a single semicircle its value is
$$
h(H_n)s(S_n)=2(n_i^2-n_k^2)n_j.
$$
It vanishes for every native axis. Every body diagonal satisfies $n_i^2=n_k^2$, so it also vanishes there. Every coherent sum preserves this zero. The two-turn target $H_w\otimes S_w$ gives $1/\sqrt2$. Hence a shared smooth-route address permits no nonzero success amplitude that reproduces the entire joint transport.

With independent route controls on the two probes, [pointer success](#mirror-hexagram-coherent-pointer-half) at $1/4$ and [spin success](#mirror-hexagram-shared-control-spin-or-pointer) at $2/3$ give joint success probability $1/6$. Whether the two probes are required to travel together changes the observable result.

<a id="mirror-hexagram-coherent-pointer-rh-delay"></a>

**How can a clock mismatch be detected in the [coherent smooth-path simulation](#mirror-hexagram-coherent-pointer-half)?** `MODEL` Use the ultrastatic product of the unit sphere and time, in units with light speed one. The two-turn path has length $3\pi/2$, travels at $3/5$ and arrives at $T=5\pi/2$ with proper time $2\pi$. Each body-diagonal semicircle travels at $4/5$ and waits $5\pi/4$ before arrival, matching both clocks. The third semicircle, through $k$, travels at $3/5$ and waits $5\pi/6$. It arrives simultaneously with proper time $13\pi/6$. Its excess proper time is $D=\pi/6$. Erase all other distinguishing records and use a common zero clock so this arm retains the phase $e^{i\delta}$, where $\delta=g\gamma D$.

`ARGUED` The success operation becomes $K(\delta)=H_w/2+(1-e^{i\delta})H_k/4$. In separate preparations aim the pointer along $w=(i+j)/\sqrt2$ and $v=(i-j)/\sqrt2$. Averaging over the [normalized paired-zero clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives the per-attempt success probabilities
$$
P_w=\frac{1+F_\eta(gD)}8,\qquad
P_v=\frac{5-3F_\eta(gD)}8,\qquad
P_v-P_w=\frac{1-F_\eta(gD)}2.
$$
At zero gain both preparations give $1/4$. In the full-spectrum explicit formula the difference meets its first positive prime corner at $g=6\log2/\pi$, with right-minus-left derivative jump $-\pi\eta\log2/(12Z\sqrt2)$. Counting the successes and failures separately for the two input preparations gives this readout.

<a id="mirror-hexagram-rational-second-catalog-tensor"></a>

**The [joint probe](#mirror-hexagram-shared-path-tensor-witness) distinguishes the original smooth routes. What changes if the same gate set can be operated at one additional rational orientation?** `MODEL` Fix the target and observation frame. Add a gate setting physically rotated about $k$ with cosine $3/5$ and sine $4/5$. Together the original and rotated settings supply smooth semicircles with directions
$$
n_1=i,\quad n_2=j,\quad n_3=(3i+4j)/5,\quad n_4=(-4i+3j)/5 .
$$
Both probes travel on the same route in each arm. Erase coherently using a common calibrated endpoint frame.

`ARGUED` Set $a=(7,-7,35,5)/(24\sqrt2)$. Expanding the four independent planar cubic coefficients gives $\sum_r a_r n_r^{\otimes3}=w^{\otimes3}$ for $w=(i+j)/\sqrt2$. Contracting two indices gives $\sum_r a_r n_r=w$ as well. With $H_n=I-2nn^\mathsf T$ and $S_n=-n$, the two identities imply $\sum_r a_r H_{n_r}\otimes S_{n_r}=H_w\otimes S_w$. Write $L=\sum_r|a_r|=9/(4\sqrt2)$. Preparing and projecting with amplitudes $\sqrt{|a_r|/L}$ and applying the sign of $a_r$ on each branch gives state-independent success probability $1/L^2=32/81$.

A single route still faces an arithmetic restriction. A rational orthogonal map taking an axis or a body diagonal to the line of $w$ would send its integer direction vector to $(\lambda,\lambda,0)$ for a rational $\lambda$. Norm preservation forces $2\lambda^2=1$ or $3$, neither of which has a rational solution. The four rationally oriented amplitudes nevertheless give the exact joint transport.

## Joint preparation from one or two catalogues

<a id="mirror-hexagram-rational-joint-success-supremum"></a>

**With [an additional rational orientation](#mirror-hexagram-rational-second-catalog-tensor), how close can success get to one while the joint transport stays exact?** `MODEL` Fix $w=(i+j)/\sqrt2$ and allow finitely many rational spatial rotations of the available gates. The control selects a single route and the endpoint erasure has one coherent success port. First use the four directions $i,j,ci+sj,-si+cj$ with positive rational $c,s$ satisfying $c^2+s^2=1$.

`ARGUED` Expanding the four cubic tensors gives a decomposition of $w^{\otimes3}$ with coefficients
$$
(a_1,a_2,a_3,a_4)=\frac{(s^2-c^2,\ c^2-s^2,\ c+s,\ s-c)}{2\sqrt2\,cs}.
$$
The preceding joint pointer–spin construction succeeds with probability $L^{-2}$, where $L=\sum_r|a_r|=(\max(c,s)+|s^2-c^2|)/(\sqrt2\,cs)$. Take rational $r$ tending to $\sqrt2-1$ and set $c=(1-r^2)/(1+r^2)$, $s=2r/(1+r^2)$. Then $L\to1$. Every accepted transformation is already exact. Its probability approaches one.

Suppose a finite setting succeeded with probability one. Write $U_n=H_n\otimes S_n$ for the joint unitary on each arm and $z_n$ for its coefficient. All $U_n$ have the same Hilbert–Schmidt norm and $\sum|z_n|\le1$. Equality in the triangle inequality forces each contributing $U_n$ to be proportional to $U_w$ by a phase. Equality of simple tensors then makes the pointer reflections proportional. Their traces are one, so the reflections coincide and $n=\pm w$. The [rational norm constraint](#mirror-hexagram-rational-second-catalog-tensor) excludes such an individual route. One is thus the supremum for these exact simulations, and every finite rational setting has success probability strictly below one.

<a id="mirror-hexagram-uniform-address-joint-synthesis"></a>

**What address resources does the [exact synthesis with four rational directions](#mirror-hexagram-rational-second-catalog-tensor) require?** `MODEL` Prepare and erase the uniform state on $N=64^m$ address strings, $m\ge1$. Decode each address to one of the four semicircles and one sign $+1$ or $-1$. The radix is 64 and the routing table is part of the experiment. Let $d_j$ be the excess of positive over negative addresses for route $j$. The success operator is $N^{-1}\sum_j d_jU_j$, with $U_j=H_{n_j}\otimes S_{n_j}$.

`ARGUED` The four $U_j$ are linearly independent. Taking the pointer partial trace recovers the linear coefficient because $\operatorname{tr}H_n=1$. Removing the linear term from the original matrix elements then recovers $n^{\otimes3}$. The four planar cubic tensors are independent by the homogeneous Vandermonde determinant for four distinct projective directions. Exact synthesis therefore forces the net address counts to be a multiple of $(7,-7,35,5)$. Its entries have greatest common divisor one, so the multiplier is an integer. Each positive multiple costs at least $54$ addresses, giving the maximum $t=\lfloor N/54\rfloor$. The remaining $N-54t$ addresses come in pairs and can cancel with opposite signs on the same route. Thus the optimal success probability is
$$
P_m=\frac{1152}{N^2}\left\lfloor\frac{N}{54}\right\rfloor^2 .
$$
One layer of 64 addresses gives $P_1=9/32$. Increasing the control depth brings $P_m$ to the limit $32/81$. Since three divides $54$, no finite $64^m$ removes the remainder.

<a id="mirror-hexagram-double-catalog-joint-optimum"></a>

**Can the body-diagonal semicircles improve joint success when all routes in the [two settings with cosine $3/5$ and sine $4/5$](#mirror-hexagram-rational-second-catalog-tensor) are available?** `MODEL` One control can choose any smooth axis or body-diagonal semicircle in either setting. The pointer and spinor travel together. A single coherent success port must implement $U_w=H_w\otimes S_w$ exactly on every input.

`ARGUED` For $n=(x,y,z)$ take the cubic
$$
f(n)=x^3+\tfrac92x^2y-y^3.
$$
It is a linear reading of the joint process amplitude. The pointer partial trace gives the linear spin coefficient. Removing the linear term from the joint matrix entries gives every component of $n^{\otimes3}$. On the four planar directions $i,j,(3i+4j)/5,(-4i+3j)/5$, the values of $f$ are $1,-1,1,1$. On $k$ it vanishes. Insert the unnormalized body-diagonal planar coordinates $(\pm1,\pm1)$ or their rotated images into the cubic. The values are $\pm9/2$ or $\pm5/2$. Normalizing divides by $3\sqrt3$, giving absolute value at most $\sqrt3/2$. Reversing a direction changes the sign.

Every available semicircle thus has $|f(n)|\le1$, while $f(w)=9/(4\sqrt2)$. If $cU_w=\sum_n z_nU_n$ is the success operation, then $|c| f(w)\le\sum_n|z_n|\le1$. The success probability is at most $32/81$, attained by the [four-axis construction](#mirror-hexagram-rational-second-catalog-tensor). Saturation forces every body-diagonal contribution to have zero weight.

## Single joint probes and repeated bisector memories

<a id="mirror-hexagram-joint-choi-one-sided"></a>

**When the [pointer and spinor travel together](#mirror-hexagram-shared-path-tensor-witness), can a single endpoint measurement identify the two-turn target with zero false alarms on native smooth paths?** `MODEL` Prepare the six-dimensional joint probe maximally entangled with a six-dimensional reference. Transport along $n$ produces the normalized process vector $v_n=\operatorname{vec}(H_n\otimes S_n)/\sqrt6$. At the endpoint measure the projector onto the orthogonal complement of the span of the native smooth process vectors. Every native smooth route and every coherent combination gives zero counts in that port.

`ARGUED` Put $d=m\cdot n$. The process-vector inner product is $d(4d^2-1)/3$, since the trace of the pointer matrix product is $4d^2-1$ and the spin matrix inner product is $2d$. For integer-direction calculations set $V_a=\|a\|^3 v_{a/\|a\|}$. Its Gram inner product is
$$
G(a,b)=\frac{4(a\cdot b)^3-(a\cdot b)\|a\|^2\|b\|^2}{3}.
$$
Take $a=i+j$, so $\|V_a\|^2=8$, and let $b_\pm=i+j\pm k$. Compare
$$
B=(V_i+V_j)/2+(V_{b_+}+V_{b_-})/4
$$
with $V_a$ by taking inner products against the three axes and four representatives of the body-diagonal lines. The formula gives matching entries throughout: $2/3$ on each of $i,j$, $20/3$ on each of $b_+,b_-$, and zero on the remaining directions. Thus $B$ is the orthogonal projection and $\|B\|^2=4$. The target clicks in the selected port with probability $(8-4)/8=1/2$. Any positive measurement effect with zero false alarms on all smooth routes must annihilate their whole span. On this fixed preparation its detection probability is therefore at most $1/2$.

<a id="mirror-hexagram-perfect-one-shot-shared-probe"></a>

**Can changing the [joint probe preparation](#mirror-hexagram-joint-choi-one-sided) raise the two-turn detection probability from one half to one?** `MODEL` Take the calibrated oriented target bisector $w=(i+j)/\sqrt2$ and set $t=(i-j)/\sqrt2$. Prepare a spin-one coherent pointer and a spin-half probe polarized along the same direction $d$. Use the four directions $+k,-k,+t,-t$ with weights $1/6,1/6,1/3,1/3$. Keep a coherent purification using four orthogonal reference labels and denote the full input by $\Psi$. At the endpoint project onto the known target output $(U_w\otimes I)\Psi$.

`ARGUED` Put $a=w\cdot n$. The relative spin rotor is $g=(-w)^\dagger(-n)=-wn=a-w\times n$. Its spatial rotation $R(g)$ gives the relative pointer transport, since $R(-n)=-H_n$. The joint relative transport is therefore $R(g)\otimes g$. A spin-one coherent state is the symmetric product of two aligned spin-half states. For three aligned factors the matrix element is the cube of $a\pm i(w\times n)\cdot d$, with the sign depending on the spin convention. Pairing opposite polarizations cancels the imaginary part. With $b=t\cdot n$ and $c=k\cdot n$, the overlap between the target output and the candidate output reduces to
$$
\langle\Psi|(U_w^\dagger U_n\otimes I)|\Psi\rangle
=a(a^2-b^2-2c^2).
$$
For axes $i,j$ we have $a^2=b^2,c=0$. On the $k$ axis $a=0$. A body diagonal has either $a=0$ or $b=0$ and $a^2=2c^2$. Every native smooth semicircle therefore has zero overlap, as does every coherent combination. The two-turn target has overlap one. This ideal endpoint measurement distinguishes the specified target from these smooth routes in one traversal. It uses a known bisector, shared transport and a reference kept coherent through readout.

<a id="mirror-hexagram-unknown-bisector-universal-port"></a>

**If the laboratory axes are known but the two-turn bisector is unknown, how often can a [joint probe](#mirror-hexagram-joint-choi-one-sided) detect the bends in one traversal?** `MODEL` Any of the six unoriented face-diagonal lines may be the target. Send the pointer and spinor together once and allow a retained reference. Require one success port with zero false alarms for every native smooth semicircle. Score the least detection probability over the six targets.

`ARGUED` Cube rotations permute the six targets transitively. Average any strategy over these rotations and retain the setting label. Each target now has the original average detection probability. The input can be purified. The six-dimensional probe splits into spin $3/2$ and spin $1/2$ sectors, still inequivalent and irreducible on the binary octahedral group. For the identity, six quarter turns, eight third turns and nine half turns, the spin-$3/2$ character magnitudes are $4,0,1,0$ and the spin-$1/2$ magnitudes are $2,\sqrt2,1,0$. The two characters have zero inner product. The symmetrized probe density is therefore uniform in each sector with weight $p$ on spin $3/2$.

Put $d=m\cdot n$. The two sectors give normalized output overlaps $2d^3-d$ and $d$, respectively, hence $G_p(d)=2p\,d^3+(1-2p)d$. Write $v_n$ for the output at unit direction $n$ and $V_a=\|a\|^3 v_{a/\|a\|}$. For $a=i+j$, the [projection onto the native smooth span](#mirror-hexagram-joint-choi-one-sided) is again $B=(V_i+V_j)/2+(V_{i+j+k}+V_{i+j-k})/4$, as one checks by taking the seven inner products using $G_p$. The squared residual is $6p$ out of $\|V_a\|^2=8$. Every zero-false-alarm port annihilates the smooth span, giving the bound $3p/4$. A purification of the uniform spin-$3/2$ input and projection onto that span's orthogonal complement attain **$3/4$** on all six lines with a single port.

<a id="mirror-hexagram-six-bisector-rays"></a>

**After the [universal detector](#mirror-hexagram-unknown-bisector-universal-port) fires, can its remaining joint state identify the bisector line?** `MODEL` Take six equally likely lines represented by $i+j,i-j,i+k,i-k,j+k,j-k$ and normalize their directions. Write $r_1,\ldots,r_6$ for the unit residual states in the success port of the spin-$3/2$ experiment. Every line has the same detection probability, so the prior stays uniform.

`ARGUED` Subtract the smooth projections from the preceding $G_1$ overlaps and normalize the residuals. Their Gram matrix is
$$
G=\frac12\begin{pmatrix}
2&0&-1&-1&-1&-1\\0&2&-1&-1&1&1\\-1&-1&2&0&-1&1\\-1&-1&0&2&1&-1\\-1&1&-1&1&2&0\\-1&1&1&-1&0&2
\end{pmatrix}.
$$
Multiplication gives $G^2=2G$ with trace six. The states span three dimensions and obey $\sum_a|r_a\rangle\langle r_a|=2I$ on their span. Use the six effects $|r_a\rangle\langle r_a|/2$. Each input then receives its correct label with probability $1/2$. For any measurement the mean correct-label probability is bounded by the sum of the effects' traces divided by six, namely $3/6$. This proves optimality conditional on the port firing. Counting both steps, each attempt confirms the bends and correctly guesses the line with probability $3/8$. Opposite waypoint orders still share a line.

<a id="mirror-hexagram-k-successful-bisector-memories"></a>

**If the [same face-diagonal bisector](#mirror-hexagram-six-bisector-rays) is held fixed across $k$ independent successful probes, how can the observer pool the memories?** `MODEL` The six lines are equally likely. Each success retains a copy of $r_a$. Put $t=2^{-k}$. The Gram matrix $G_k$ of the joint memories $r_a^{\otimes k}$ is the entrywise $k$th power of the single-copy matrix.

`ARGUED` For odd $k$ the off-diagonal signs persist and the eigenvalues are $1+2t,1-2t$, each threefold. For even $k$ only the three orthogonal pairs have zero overlap and every other off-diagonal entry is $t$. The adjacency matrix of the three pairs gives eigenvalues $1+4t,1-2t,1$, with multiplicities one, two and three. Let $X$ have the six inputs as columns. The square-root measurement uses columns $XG_k^{-1/2}$, taking the inverse on the support. Symmetry gives $\sqrt{G_k}$ a common diagonal $h=\operatorname{tr}\sqrt{G_k}/6$, so the correct-guess probability is $h^2$. For the matching bound use the dual operator $Y=h\sqrt{XX^\dagger}/6$ on the support. Each input $x$ has $\langle x|Y^{-1}|x\rangle=6$ and hence $Y\ge |x\rangle\langle x|/6$. Its trace is $h^2$.

Suppose the observer may report an inconclusive result but every direction label must be correct. Averaging over cube rotations gives equal conclusive probability $s$ on each line. Orthogonal labels on success require the failure Gram matrix $G_k-sI$ to be positive semidefinite. Conversely every such remainder gives an isometric implementation. The best conclusive probability is therefore $1-2^{1-k}$. One accepted record allows guessing, while two accepted records identify the direction without error half the time. These are conditional probabilities. For $k$ independent trials from the start the probability of obtaining all $k$ accepted records is $(3/4)^k$.

<a id="mirror-hexagram-one-traversal-unambiguous-label-obstruction"></a>

**Can a single joint traversal sometimes report a specific bisector with no false reports on any other bisector or smooth route?** `MODEL` The unknown route is one of the [six face diagonals](#mirror-hexagram-six-bisector-rays) or a native smooth semicircle. Allow any preparation, reference and endpoint measurement. Carry the pointer and spinor on the route only once.

`ARGUED` First use a maximally entangled input on the full six-dimensional probe to vectorize the process. This representation is injective. Subtract the smooth-span projection for each face diagonal. The normalized residuals still have the [six-line Gram matrix](#mirror-hexagram-six-bisector-rays): taking $p=2/3$ in $G_p(d)$ multiplies all residual inner products by the same factor before normalization. Hence $\sum_b |r_b\rangle\langle r_b|=2I$. Apply the identity to $r_a$ and remove its own term to obtain $r_a=\sum_{b\ne a}r_b\langle r_b|r_a\rangle$. Each target **process operator** is thus in the linear span of the five other targets and the smooth processes. This relation survives every choice of input and reference. An endpoint effect annihilating the other outputs must also annihilate the target it would label.

When the same route may be used twice, [two accepted memories](#mirror-hexagram-k-successful-bisector-memories) give a concrete procedure. Each bend detector succeeds with probability $3/4$. Given two successes, an error-free direction label is possible with conditional probability $1/2$. Each target therefore yields its correct bisector with probability $9/32$ per attempted pair, with no false reports on smooth paths or other directions.

## Finite calibration and stability of native path clocks

<a id="mirror-arc-hurwitz-finite-path-clock-condition"></a>

**To make every equal-depth route with common endpoints in the [64-gate family](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-uniform-two-step-source) take equal time, must the observer inspect arbitrarily long histories?** `MODEL` The twenty-four signed Hurwitz rotors are vertices. A step from $x$ can reach every vertex except $-x$, including a wait at $x$. Give each step an additive clock increment $W(x,y)$ depending only on its endpoint labels. Require equal total readings for any two admissible two-step paths with common endpoints.

`ARGUED` Comparing $x,x,y$ with $x,y,y$ gives a common wait cost $c$. Subtract this from every increment to obtain $d$. A wait pair compared with a backtrack gives $d(x,y)=-d(y,x)$. When $x\to z$ is available, compare a route through $y$ with a wait and the direct edge to get $d(x,y)+d(y,z)=d(x,z)$. Fix a north pole $p$ and put $\phi(x)=d(p,x)$ for $x\ne-p$. Set $\phi(-p)=d(p,t)+d(t,-p)$ for any $t\ne\pm p$. The two-step test makes this independent of $t$. The triangle identity fixes edges away from the south pole, and the definition and antisymmetry cover its incident edges. Thus every admissible edge has
$$
W(x,y)=c+\phi(y)-\phi(x).
$$
Conversely any $m$-step route then takes time $mc+\phi(\mathrm{end})-\phi(\mathrm{start})$. This proves both directions of the two-step criterion. Requiring reciprocal edge times in addition makes the vertex potential constant and all steps equally long. If inserting one wait must also preserve the duration, then $c=0$. With nonnegative costs in both directions every step would then have zero cost. Applying this test to one versus two orthogonal turns requires specifying the duration of a turn and its relation to a gate step.

<a id="mirror-arc-hurwitz-finite-clock-stability"></a>

**If [two-step timing tests](#mirror-arc-hurwitz-finite-path-clock-condition) resolve a discrepancy only to $\epsilon$, how does it propagate to a longer route?** `MODEL` Assume the true time totals on any two two-step paths with common endpoints differ by at most $\epsilon$. Fix $p$ and a vertex $t\ne\pm p$. Set $c=W(p,p)$, $\phi(x)=W(p,x)-c$ for $x\ne-p$, and $\phi(-p)=W(p,t)+W(t,-p)-2c$.

`ARGUED` On an edge away from the south pole, compare $p,x,y$ with $p,p,y$ to obtain $|W(x,y)-c-\phi(y)+\phi(x)|\le\epsilon$. For a non-wait edge into the south pole compare $p,x,-p$ with $p,t,-p$, again giving $\epsilon$. For a non-wait edge out of the south pole compare $t,-p,y$ with $t,p,y$ and use $|W(p,t)+W(t,p)-2c|\le\epsilon$, giving $2\epsilon$. Compare the waits at $p,t$ and then at $t,-p$ along their common edges to bound the south-pole wait error by $2\epsilon$. Every edge therefore satisfies
$$
|W(x,y)-c-\phi(y)+\phi(x)|\le2\epsilon .
$$
Summing along a path cancels the intermediate potential values. An $m$-step clock differs from $mc+\phi(\mathrm{end})-\phi(\mathrm{start})$ by at most $2m\epsilon$. Two routes of the same depth and endpoints then differ by at most $4m\epsilon$. These bounds use the measured two-step tolerance directly.

<a id="mirror-arc-native-unitary-flat-transport"></a>

**Replace the [two-step clock comparison](#mirror-arc-hurwitz-finite-path-clock-condition) by a comparison of full pointer or spin transport. Can short routes certify all equal-depth routes?** `MODEL` Use probe spaces of the same dimension at every vertex and give each native edge a unitary $U_{xy}$. Compare complete products with calibrated reference phases. The route from $x$ through $y$ to $z$ gives $U_{yz}U_{xy}$. Include waits.

`ARGUED` At a reference vertex $p$ put $C=U_{pp}$ and take $G_x=U_{px}C^\dagger$ for $x\ne-p$, so $G_p=I$. For the south pole use $G_{-p}=U_{t,-p}U_{pt}(C^\dagger)^2$ with $t\ne\pm p$. Two-step equality makes this independent of $t$. Comparing $p,x,y$ with $p,p,y$ gives $U_{xy}=G_y C G_x^\dagger$ on edges away from the south pole. Edges into the south pole follow from its definition. For an edge leaving it, compare $t,-p,y$ with $t,p,y$ and use $U_{tp}U_{pt}=C^2$. The south-pole wait follows by comparing $-p,-p,t$ with $-p,t,t$.

Multiplication along a route cancels every intermediate $G_x^\dagger G_x$. The transport from $x$ to $y$ in $m$ steps is consequently $G_y C^m G_x^\dagger$ for every such route. Conversely this form passes all two-step tests. The criterion concerns the full operator being compared. A spin sign invisible to an ordinary pointer requires a coherent reference to be read.

<a id="mirror-arc-finite-gain-flat-clock-alias"></a>

**Can near-dark readings at finitely many gains bound the magnitude of a [two-step clock discrepancy](#mirror-arc-hurwitz-finite-path-clock-condition) $D$?** `MODEL` Use the paired Poisson zero clock with port probability $p_g(D)=[1-F_\eta(gD)]/2$. Every zero has positive mass. Exact darkness at one nonzero gain requires every $\gamma gD$ to be a whole cycle. For $gD\ne0$, use the frozen RH theorem [@thm-ou-ch03-imported-rh] and the [sharp Landau sum in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff). For each fixed nonzero integer $k$, take $x=e^{|kgD|}>1$. Then $\sum_{0<\gamma\le T}e^{ikgD\gamma}=O_{k,gD}(T)$. Divide by the zero count with multiplicity $N(T)\sim T\log T/(2\pi)$ and apply Weyl’s criterion to get equidistribution on the circle. Exact darkness therefore forces $D=0$.

`ARGUED` Now prescribe finitely many gains $g_1,\ldots,g_k$ and any positive tolerance. Keep finitely many zeros whose remaining probability mass is less than half the tolerance. Simultaneous integer approximation to the retained $g_j\gamma/(2\pi)$ gives arbitrarily large integers $D$ returning all phases close to whole cycles. A common exact period can be multiplied arbitrarily. Otherwise simultaneous approximation gives an unbounded recurrence sequence. Each retained contribution can be made arbitrarily small and every omitted contribution to each port is bounded by the omitted mass.

This also occurs in a gate graph with positive clocks. Increase one native edge time by $D$ above a common positive beat. Two-step differences have values among $0,\pm D,\pm2D$. Include the original gains and their doubles in the simultaneous approximation. Every tested dark port can then be below tolerance while a true two-step discrepancy reaches $D$. An inference from finite-precision fixed-gain data therefore needs a delay bound or additional gain sampling.

<a id="mirror-arc-minimum-native-clock-comparison-bank"></a>

**How many two-step clock differences certify the [equal-depth timing law](#mirror-arc-hurwitz-finite-path-clock-condition) on all native routes?** `MODEL` Assign one unknown real time to each directed edge, including waits. A comparison returns one scalar difference between two two-step paths with common endpoints. Each of twenty-four rotors has twenty-three outgoing edges, for $552$ unknowns.

`ARGUED` The equal-time model has one beat duration and twenty-four vertex potentials modulo a common additive constant, hence dimension $24$. Specifying this subspace by linear comparisons requires at least $552-24=528$ independent differences. Nonnegative edge times give the same lower bound since a strictly positive constant clock admits small perturbations in any undetected direction.

Exactly $528$ suffice. Fix poles $p,S=-p$ and a third point $t$. The twenty-three edges out of $p$ and the edge $t\to S$ are free. Use one common-endpoint comparison for each remaining edge:

| Edge being determined | First two-step route | Second two-step route |
| --- | --- | --- |
| $x\to y$ away from $S$, $x\ne p$ | $p,x,y$ | $p,p,y$ |
| $x\to S$, $x\notin\{p,t,S\}$ | $p,x,S$ | $p,t,S$ |
| $S\to y$, $y\notin\{p,S\}$ | $t,S,y$ | $t,p,y$ |
| $S\to S$ | $S,S,t$ | $S,t,t$ |

In table order each equality fixes a new edge. Passing all comparisons forces the vertex-potential formula and attains the lower bound. With tolerance $\epsilon$ per comparison, the [edgewise estimates](#mirror-arc-hurwitz-finite-clock-stability) give a discrepancy at most $4m\epsilon$ between two $m$-step paths with common endpoints.

<a id="mirror-arc-native-address-clock-ranks"></a>

**The [528 endpoint-clock comparisons](#mirror-arc-minimum-native-clock-comparison-bank) pool gate addresses that follow the same edge. What if each address carries its own clock?** `MODEL` Record the signed initial rotor $x$ and the gate address $g=(l,r)$, with destination $T_gx=l x r^{-1}$. There are $64$ addresses at each of $24$ registers, giving $1536$ local durations. Require equality of all address histories with the same depth and endpoints.

`ARGUED` Select a representative address on each directed edge and compare it with every other address reaching the same endpoint from that source. If the comparison must use two steps, append the same wait address to both alternatives. Pooling clocks on each edge takes $1536-552=984$ independent differences. The additional $528$ endpoint comparisons give $1512$ in total. The flat clock model still has dimension $24$, so this count is minimal for scalar linear comparisons.

A different instrument assigns a time $w_g$ to each address independently of the register. Passing all the route comparisons requires $w_g=c+\phi(T_gx)-\phi(x)$. Each $T_g$ permutes a finite set. Summing around one full cycle of that permutation gives $w_g=c$. The converse follows immediately, so all sixty-four addresses must take equal time for this instrument. Restricted to its $64$-dimensional parameter space the comparisons have a one-dimensional nullspace. A basis of $63$ independent comparisons can therefore be selected. The counts depend on which variables the clock actually registers.

## Native address phases, labels and closed-path calibration

<a id="mirror-arc-native-address-flat-phase-characters"></a>

**If each of the sixty-four addresses supplies a register-independent unit phase, does equality along common-endpoint routes of equal depth force a common phase on every address?** `MODEL` On the signed Hurwitz group $G$ use the same $z_{lr}$ at all inputs $x$ for the address taking $x$ to $l x r^{-1}$. Compare phases with a calibrated reference. Apply the [two-step transport criterion](#mirror-arc-native-unitary-flat-transport) in one dimension after comparing parallel gate addresses. It gives $z_{lr}=C f(l x r^{-1})/f(x)$ for a unit constant $C$ and a circle-valued function normalized by $f(1)=1$.

`ARGUED` Fix the right trigram and compose the permutation for one left trigram with the inverse for another. This produces pure left multiplication by $l_1 l_2^{-1}$. Since every address has a register-independent multiplier, the ratio of the two $f$ readings under each such left translation is independent of $x$. Trigram quotients cover every group element except $-1$, and hence generate $G$. Thus $f(hx)=f(h)f(x)$ for all $h,x$, so $f$ is a character $\chi$. Conversely every character gives equal phase at fixed depth and endpoints, with

$$
z_{lr}=C\,\chi(lr^{-1}).
$$

The commutator subgroup of the binary tetrahedral group is $Q_8$, with cyclic abelianization of order three. Up to a common phase there are exactly three settings. They differ by endpoint phases. If the phases come from one set of real address times and common-endpoint equality holds at two nonzero gains of irrational ratio, every real clock difference must vanish: a nonzero difference cannot be a whole cycle at both gains. The corresponding [real address clocks](#mirror-arc-native-address-clock-ranks) must then take equal time.

<a id="mirror-arc-random-gain-flat-clock-certificate"></a>

**How can [fixed-gain recurrence](#mirror-arc-finite-gain-flat-clock-alias) be removed so that dark-port counts bound a true time difference?** `MODEL` On every trial draw a gain uniformly on $[0,G]$, independently of the Poisson-weighted zero ordinate. Let $\gamma_1$ be the smallest positive ordinate. Set $\operatorname{sinc}(x)=\sin(x)/x$ with value one at zero. Averaging the gain gives dark-port probability $\bar p=[1-\mathbb E_\gamma\operatorname{sinc}(G\gamma D)]/2$.

`ARGUED` For $0\le x\le1$ the sine Taylor bound gives $1-\operatorname{sinc}(x)\ge19x^2/120$. The sinc function decreases from one to $\pi$ in its argument, and for $x>\pi$ it is at most $1/\pi$. Together with $|\gamma|\ge\gamma_1$ this gives

$$
\bar p\ \ge\ \frac{19}{240}\min\{(G\gamma_1D)^2,1\}.
$$

An upper bound $b<19/240$ for this average therefore implies $|D|\le\sqrt{240b/19}/(G\gamma_1)$ without a prior bound on the delay.

Run $n$ independent trials on each of the [528 two-step comparisons](#mirror-arc-minimum-native-clock-comparison-bank). If at least one true port probability exceeds $b$, the probability that every port stays dark is at most $(1-b)^n$, already bounded by the $n$ observations on that one comparison. The prespecified all-dark certification rule thus controls the probability of a false certificate. When it passes, use the displayed delay bound as the per-comparison tolerance $\epsilon$. It gives the global bound $4m\epsilon$ for any two $m$-step paths with common endpoints.

<a id="mirror-arc-native-character-optimal-erased-endpoint"></a>

**When all equal-depth paths to a given endpoint agree in phase, which measurement can still identify the address phase setting?** `MODEL` Start the [coherent sixty-four-gate sum](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum) at the identity program and fix the depth $m\ge1$. Select one of the three [address characters](#mirror-arc-native-address-flat-phase-characters) with equal priors, indexed by $k=0,1,2$. Write $\omega=e^{2\pi i/3}$. Project each fresh control back onto the uniform superposition and retain the final program when every projection succeeds. Let $|j\rangle$ be the normalized uniform superposition of the four programs in coset $j$. Set $t=4^{-m}$ and $a=(1+2t,1-t,1-t)/3$. The accumulated character depends only on the endpoint coset. The retained state is $\sum_{j=0}^2 b_j\omega^{kj}|j\rangle$, where $b=a/\|a\|_2$. Counting the programs in the original basis gives the same distribution for all three settings.

`ARGUED` Allow any measurement on a single retained state. Equal priors allow simultaneous cyclic averaging of the measurement and its guess labels without changing mean performance. In this covariant measurement the effect $E_0$ for guessing zero has every diagonal entry equal to $1/3$ on the three-dimensional coset span. Positivity bounds the magnitude of every off-diagonal entry by $1/3$. The success probability is at most $(\sum_j b_j)^2/3$, attained by measurement in the discrete Fourier basis. Thus

$$
P(\text{correct}\mid\text{all erasures succeed})=\frac1{1+2\cdot16^{-m}},\qquad
P(\text{all erasures succeed and guess is correct})=\frac1{12}.
$$

One and two steps give conditional success probabilities $8/9$ and $128/129$. Counting every preparation multiplies this probability by the erasure success rate $(1+2\cdot16^{-m})/12$. A rejected trial gives no identification result under this scoring rule.

<a id="mirror-arc-hurwitz-minimum-interior-relabels"></a>

**What is the fewest local changes needed to connect two $m$-step paths with the same endpoints on the [twenty-four signed rotors](#mirror-arc-hurwitz-finite-path-clock-condition)?** `MODEL` Each change replaces one interior vertex, keeping both adjacent steps executable. Put $c_i=(-1)^i x_i$. The native rule $x_{i+1}\ne-x_i$ becomes the requirement that neighboring colors differ. Let $a,b$ be the two color sequences and $D$ their set of differing interior sites. Insert a swap edge between adjacent sites if their colors exchange places, so $a_i=b_{i+1}$ and $a_{i+1}=b_i$. Write $\nu$ for the smallest number of sites meeting every swap edge.

`ARGUED` The minimum number of changes is $|D|+\nu$. Every differing site must change. In an initially swapped pair the first site to move cannot go straight to its target, so at least one endpoint needs a temporary color. The sites making extra moves cover all swap edges. To attain the bound, give each site of a minimum cover a temporary color, avoiding its own initial and target colors and the initial, target and current colors of both neighbors. Twenty-four colors suffice. Next require any neighbor whose current color blocks a site's target to move before that site. On a line a directed cycle of such dependencies could only join two adjacent sites waiting on each other. The temporary colors broke each original mutual dependency and introduced none. Recolor in the remaining precedence order to reach the target.

For $m-1$ interior sites the worst case takes $(m-1)+\lfloor(m-1)/2\rfloor$ changes. Even-indexed interior sites cover every swap edge. Alternating two colors absent at the endpoints, and swapping them throughout the interior, attains the count. If each legal two-step replacement changes the total clock reading by at most $\epsilon$, the discrepancy between the two specified paths is at most $(|D|+\nu)\epsilon$. The move count is exact. Attaining the time bound from the triangle inequality additionally requires compatible local errors.

<a id="mirror-arc-native-fractional-clock-gate-law"></a>

**Can one uniform update of the sixty-four gates be divided into two half ticks with exactly the same endpoint readings?** `MODEL` Use the twelve [projective rotor programs](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-coherent-path-sum), writing the input as $x\in A_4$ with Klein four subgroup $H$. This experiment samples the address classically. The eight trigram rotors uniformly fill the two nonidentity cosets of $A_4/H$. For tick length $t>0$, assign total probability $s_t=(1+2\cdot4^{-t})/3$ uniformly among the thirty-two addresses with matching left and right cosets, and distribute the rest uniformly among the other thirty-two.

`ARGUED` At any input the output $l x r^{-1}$ is uniform within a given endpoint coset. Fix the left and right cosets and one right rotor. Varying the left rotor over its four labels sweeps out that endpoint coset. The quotient increments have probabilities $s_t,(1-s_t)/2,(1-s_t)/2$. Thus the three quotient Fourier multipliers of the transition matrix $K_t$ are $1,4^{-t},4^{-t}$, and all within-coset zero-sum components are erased. For positive tick lengths this gives $K_tK_u=K_{t+u}$ exactly. At a full tick $s_1=1/2$ recovers the uniform gate, while two half ticks with $s_{1/2}=2/3$ give exactly its endpoint transition matrix.

On the three observable cosets the transitions tend to the identity as $t\downarrow0$. Their continuous-time generator has off-diagonal entries $(\log4)/3$ and diagonal entries $-2(\log4)/3$. On the twelve labels any positive subdivision immediately averages within the starting coset in the zero-time limit. The right limit is the coset-averaging projection. A continuous homogeneous finite-state Markov semigroup starting from the twelve-dimensional identity gives an invertible matrix exponential at every finite time, whereas the full-tick matrix has rank three. The half tick here is specified by its address probabilities. Relating it to a spatial right turn requires a turn protocol.

## Half-tick gates and continuous marking

<a id="mirror-arc-half-tick-native-address-information"></a>

**In the [native half-tick refinement](#mirror-arc-native-fractional-clock-gate-law), how much dependence between the left and right trigram draws is required if both stay uniformly distributed?** `MODEL` Let each address $L,R$ be marginally uniform on its eight trigrams. Its label in the two nonidentity cosets is then a fair bit. To realize the tick-$t$ endpoint transition, the probability that the two bits agree must be $s_t=(1+2\cdot4^{-t})/3$.

`ARGUED` The two fair marginals force the matching cells of the joint table to have probabilities $s_t/2$ each and the nonmatching cells $(1-s_t)/2$ each. Data processing bounds the full address mutual information below by

$$
I(L;R)\ \ge\ \log 2-h(s_t),\qquad h(s)=-s\log s-(1-s)\log(1-s).
$$

Choosing the four internal labels independently and uniformly given the two coset bits attains this bound and realizes the full transition. At a full tick the draws can be independent. At a half tick the minimum is $(5/3)\log2-\log3$, approximately $0.0566$ nats.

Divide a full tick into $n$ equal steps with independent fresh address pairs. The minimum mutual information between the complete left and right address sequences is $n[\log2-h(s_{1/n})]$. The minimum per step tends to $\log2$, while the number of nonmatching coset draws in a full tick is binomial with parameters $n$ and $2(1-4^{-1/n})/3$. It converges to a Poisson law of mean $(2/3)\log4$. These counts measure the dependence needed to choose gates and the number of actual moves between the three cosets, respectively.

<a id="mirror-arc-coherent-half-gates-memory-cut"></a>

**When the [two half ticks](#mirror-arc-native-fractional-clock-gate-law) are implemented coherently, can a record made at their midpoint change the endpoint reading?** `MODEL` At each step prepare the address control with amplitudes $\sqrt{p_{lr}}$, apply the controlled rotor gate, and project the control back onto the same preparation. On success, the unnormalized program operator is $K_t=\sum p_{lr}U_{lr}$. Thus the operator for success at both half ticks is $K_{1/2}^2=K_1$, exactly the operator for success at one full tick. The retention probability and unnormalized final state agree for every input, including one entangled with an external reference.

`ARGUED` Start at the identity program and let $|j\rangle$ denote the normalized uniform state in each coset. After the first successful half tick the unnormalized vector is $(2/3,1/6,1/6)/2$, with squared norm $1/8$. On this three-dimensional span the second half tick has diagonal entries $2/3$ and off-diagonal entries $1/6$, giving each column squared norm $1/2$. If the intermediate coset $j$ is copied to orthogonal memory states and that record is ignored, the three branch probabilities add. Both projections succeed with probability $(1/8)(1/2)=1/16$. Without the record the probability is $3/32$.

More generally associate $|j\rangle$ with a unit memory state $|m_j\rangle$ and give all distinct memory states the same real overlap $\lambda$. The diagonal contribution is still $1/16$, and every interference term is multiplied by $\lambda$. The probability of success at both steps becomes $(2+\lambda)/32$. The three-state Gram matrix has eigenvalues $1+2\lambda,1-\lambda,1-\lambda$, so the full range $-1/2\le\lambda\le1$ is achievable. How the intermediate record distinguishes paths thus selects a final count that tests equivalence between one tick and two half ticks.

<a id="mirror-arc-coherent-half-gate-clock-input-sign"></a>

**Does distinguishing the intermediate cosets of the [two coherent half ticks](#mirror-arc-coherent-half-gates-memory-cut) always lower the final success count?** `MODEL` Put $A=K_{1/2}$. Split the program space into the uniform state on all twelve labels, the two-dimensional zero-sum space among uniform coset states, and the nine within-coset zero-sum directions. Write $\Pi_0,\Pi_1,\Pi_2$ for their orthogonal projections. The eigenvalues of $A$ on them are $1,1/2,0$, respectively. Count trials on which both control projections succeed.

`ARGUED` Without an intermediate record the success effect is $A^4$. With an orthogonal coset record, let $P_j$ project onto coset $j$. The effect is $A(\sum_j P_j A^2 P_j)A=A^2/2$, since the diagonal expectation of $A^2$ in each normalized uniform coset state is $1/2$. The difference in probabilities, unrecorded minus recorded, therefore has effect

$$
A^4-\tfrac12 A^2=\tfrac12\Pi_0-\tfrac1{16}\Pi_1.
$$

Preparing the uniform twelve-label state lowers success from $1$ to $1/2$ upon recording. Preparing any normalized zero-sum superposition of the uniform coset states raises it from $1/16$ to $1/8$. All mixed preparations give a difference in $[-1/16,1/2]$, with both endpoints attainable. Including a reference system leaves this interval valid. With a common real overlap $\lambda$ between distinct memory states, the difference is multiplied by $1-\lambda$. The bound concerns the response of this particular final count to the intermediate record.

<a id="mirror-arc-frequent-marked-native-clock-paths"></a>

**If one [coherent tick](#mirror-arc-coherent-half-gates-memory-cut) is subdivided ever more finely and the coset is recorded after every part, how often do the retained paths move?** `MODEL` Start in the normalized uniform state of one coset. Divide a full tick into $n$ equal coherent segments. At each step project the address control back onto its preparation and copy the resulting coset into a fresh orthogonal memory. Retain trials on which all control projections succeed. On the three cosets the amplitude matrix of each segment has diagonal $s=(1+2a)/3$ and off-diagonal $u=(1-a)/3$, where $a=4^{-1/n}$.

`ARGUED` From every coset the next step succeeds with probability $d=s^2+2u^2=(1+2a^2)/3$. The probability for a recorded path multiplies the squared matrix elements along its steps. The full-tick retention probability is

$$
d^n=\left(\frac{1+2\cdot16^{-1/n}}{3}\right)^n\longrightarrow 16^{-2/3}.
$$

Within the retained sample the probability of changing coset at each step is $p_n=2u^2/d$ regardless of the previous records. The number of changes therefore has distribution $\mathrm{Binomial}(n,p_n)$. Write $\ell=\log4$. Expanding $u=\ell/(3n)+O(n^{-2})$ gives

$$
\Pr(\text{at least one change}\mid\text{all retained})
=1-(1-p_n)^n\sim\frac{2\ell^2}{9n}.
$$

Frequent orthogonal records thus leave a retained path in its starting coset with probability tending to one, while the full sample retains only the fraction above. The two observed ratios test the recorded trajectory and the control projections with their respective denominators.

<a id="mirror-arc-native-clock-continuous-monitor-strength"></a>

**If every [recording step](#mirror-arc-frequent-marked-native-clock-paths) leaves only a weak mark, how does record strength enter the total count?** `MODEL` Work on the span of the three uniform coset states. Let $P$ project onto their completely uniform superposition and put $\ell=\log4$. A coherent gate of duration $h$ has success operator $K_h=\exp[-h\ell(I-P)]$. At each step prepare fresh unit memory states with a common overlap $e^{-\kappa h}$ between distinct cosets, where $\kappa\ge0$. Ignoring the memory applies $e^{-\kappa h}\mathrm{Id}+(1-e^{-\kappa h})\mathcal D$, with $\mathcal D$ keeping the diagonal in the coset basis.

`ARGUED` At fixed total duration, expanding each finite-dimensional step to first order gives the limiting equation for the unnormalized successful state $X$,

$$
X'=-\ell\{I-P,X\}+\kappa(\mathcal D X-X).
$$

Here $\{A,X\}=AX+XA$. Let $T=\operatorname{tr}X$ be the retention probability and $b=\operatorname{tr}(PX)$ the unnormalized weight in the uniform state. Each coset has squared overlap $1/3$ with that state. Thus $T'=-2\ell(T-b)$ and $b'=\kappa(T/3-b)$. Starting with one uniform coset state yields

$$
T''+(2\ell+\kappa)T'+\tfrac43\ell\kappa T=0,\qquad T(0)=1,\quad T'(0)=-4\ell/3 .
$$

At $\kappa=0$ this gives $T(t)=(1+2e^{-2\ell t})/3$. As $\kappa\to\infty$ one characteristic root tends to $-4\ell/3$ and the other to minus infinity. The initial conditions make the coefficient of the fast term tend to zero, so $T(t)\to e^{-4\ell t/3}$ at fixed $t$. At $t=1$ this recovers the retention probability for fully distinguishing marks after every step.

<a id="mirror-arc-zero-clock-scale-for-weak-marks"></a>

**How should a paired-zero clock triggering [weak observations](#mirror-arc-native-clock-continuous-monitor-strength) be calibrated as the tick is subdivided?** `MODEL` At each segment independently draw a signed zero ordinate $\gamma$ from the full paired spectrum with fixed-width Poisson weights, using the book's [frozen classical RH input](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18), or from a normalized finite paired table. Trigger an orthogonal coset record with probability $\sin^2(g\gamma/2)$ and ignore the record. The trigger is independent of the program. The mean operation on the program is $(1-p)\mathrm{Id}+p\mathcal D$, where $p=[1-F(g)]/2$ and $F(g)=\mathbb E\cos(g\gamma)$.

`ARGUED` Divide the tick into $n$ pieces. When $np_n\to\kappa<\infty$, the successful gate and marking operation have the first-order expansion yielding continuous monitoring at rate $\kappa$. The full spectrum has $1-F(g)\sim c|g|\log(1/|g|)$ with $c>0$. For a fixed finite table, $1-F(g)=Vg^2/2+O(g^4)$ with $V=\mathbb E\gamma^2>0$. [Full-spectrum cusp and finite-table error fractions](appendix-a-native-haar-moment-denominators.md#mirror-hexagram-rejected-fraction-small-gain)

Fix $b>0$. At $g_n=b/(n\log n)$ the full spectrum gives $np_n\to cb/2$ and the finite table gives $np_n\to0$. At $g_n=b/\sqrt n$ the finite table instead gives $np_n\to Vb^2/4$, while the full spectrum gives a diverging mean number of triggers $np_n$. These are counts of independently prepared trigger signals. Counting records within the successful gate subensemble additionally involves its retention probability.

<a id="mirror-arc-shared-zero-clock-clustered-cuts"></a>

**If one zero ordinate is shared across a whole tick, do records occur on the same fraction of runs?** `MODEL` Use the [full-spectrum segment gain](#mirror-arc-zero-clock-scale-for-weak-marks) $g_n=b/(n\log n)$. Draw $\gamma$ once for the run. Conditional on it, the triggers are independent, each with probability $\sin^2(g_n\gamma/2)$. Prepare all $n$ trigger signals in advance and let $N_n$ count them, including runs later rejected by a control projection. As with fresh zero draws, $\mathbb E N_n=n[1-F(g_n)]/2\to cb/2$.

`ARGUED` Let $S_n$ be the sum of $2n$ independent fair steps of size $\pm1/2$. Since $\mathbb E e^{ixS_n}=\cos^{2n}(x/2)$,

$$
\Pr(N_n>0)=\mathbb E[1-F(g_n S_n)]\sim\frac{cb}{2\sqrt{\pi n}},\qquad
\mathbb E[N_n\mid N_n>0]\sim\sqrt{\pi n}.
$$

Every nonzero argument satisfies $0<g_n|S_n|\le b/\log n$, so the cusp $1-F(x)\sim c|x|\log(1/|x|)$ applies uniformly. The central limit theorem and bounded second moments give $\mathbb E|S_n|/\sqrt n\to1/\sqrt\pi$. Split the logarithm as $\log[1/(g_n\sqrt n)]+\log(\sqrt n/|S_n|)$. The second term, multiplied by $|S_n|/\sqrt n$, has bounded absolute expectation. The first is asymptotic to $(\log n)/2$. This proves the probability asymptotic, and division of the mean count gives the conditional mean.

With independent fresh zero draws at every segment, $N_n$ instead converges to a Poisson law of mean $cb/2$. A shared ordinate concentrates the same limiting mean count into increasingly rare runs with increasingly dense marks. A final score between zero and one can change from the completely unmarked experiment only on the event $N_n>0$, so the absolute difference in its unconditional mean is bounded by that vanishing probability.
