# H.2.2 A Randomized Hopf Readout with Positive Reflection Form

The information retained by a randomized readout depends on the observation clock and reflection cut. We first retain the epoch-link positivity result for the two-arm direction chain, then classify finite-output readings on a fixed complete native orbit. Under the specified stationary source-holding preparation and raw-time reflection, the full future cylinder algebra is positive exactly when every supported persistent mark has emission probabilities independent of the orbit state. Static emission-distribution information can survive; its strict-future reflection transfer is the identity.

## The exact condition on a signed readout {#ou-native-hopf-randomized-positive-orientation}

`ARGUED` Use the native two-copy direction chain of [the signed Hopf comparison](appendix-h-native-reflection-and-elapsed-time.md#ou-native-hopf-orientation-reflection). The fixed-axis orientation is $S\in\{-1,0,1\}$, and $g=|S|-2/9$. Let a finite readout label $Y$ have emission probabilities $e_y(S)$, with one draw at each epoch and draws independent conditional on the state path. Each emission function has a unique expansion $e_y=\alpha_y+\beta_yS+\gamma_yg$.

The full cylinder algebra of $Y$ has ordinary link reflection positivity exactly when
$$
e_y(0)=\frac{e_y(1)+e_y(-1)}2
$$
for every label $y$. Indeed the conditional mean of $\mathbf1_{\{Y_1=y\}}-\mathbf1_{\{Y_0=y\}}$ at the first state of the positive half is $(P-I)e_y$. The transfer $P$ kills $S$, and the odd-by-odd component $S$ is orthogonal to the even component of $g$. The reflected form is $-11\gamma_y^2/288$. When all $\gamma_y$ vanish, the emission functions lie in $\operatorname{span}(1,S)$. The transfer sends that span into constants, so applying an emission multiplication after each transfer keeps all conditional likelihoods in the same positive subspace.

In particular take a bit $B\in\{-1,1\}$ with $\Pr(B=b\mid S)=(1+b\lambda S)/2$ and $0\le\lambda\le1$. At $\lambda=1$ it records the orientation exactly whenever $S=\pm1$ and uses a fair bit at $S=0$. Two conditionally independent bits from the same state give a different record. Their product has conditional mean $\lambda^2 S^2$, whose successive time difference has reflected form $-11\lambda^4/288$.

The same one-bit record can retain the exact relative dot product $D=v_-\cdot v_+$. Here $SD=0$, $P D=P S=0$, and $P(D^2-1/3)=(D^2-1/3)/4$. Every joint emission $\mathbf1_{\{D=d\}}(1+b\lambda S)/2$ lies in $\operatorname{span}(1,D,D^2,S)$. The transfer sends that space into $\operatorname{span}(1,D^2)$, and $D^2=d^2$ on the support of the emission. All conditional likelihoods therefore stay in the positive span, which has transfer eigenvalues $1,1/4,0$.

The bit can choose the fixed prime-window lag $s(2b)$ with an independent spectral draw at the calibrated finite cutoff $Q\ge4096$. Using the critical-line frequencies and acceptance weights of the prime-two score, its conditional mean is
$$
\frac{R_Q(2)+R_Q(-2)}2
+\lambda S\,\frac{R_Q(2)-R_Q(-2)}2 .
$$
The two nonzero orientation signs have mean gap at least $4c\lambda$ by the positive secant bound for $R_Q$. The spectral draw and reported score are an independent postprocessing of the one-bit observation, so the reflected form remains positive on the resulting record. [Finite-height prime-two score](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

## Port discrimination and copy counts for equal-clock routes {#ou-labelled-native-port-discrimination}

**Can pooling native addresses hide a difference between equal-clock routes?** In the arithmetic proof of classical RH, the one-sided criterion selects a quadratic twist whose $L$-functions are nonzero throughout the rectangle containing a putative zero. This prevents the twisted terms from cancelling the log-derivative pole under examination. A related experimental choice is to retain a label on a probe whose response can change sign. The following calculation uses the bilateral gate model and a spin port along $+k$. [One-sided criterion, twist selection](https://github.com/the-omega-institute/trureturing/blob/16e7c342b89d321134d741b131168ac1dbf2b96b/D5/S3/Zeros/GRH/New/Endgame/OneSidedCriterion.lean#L43)

`MODEL` Prepare repeatable unit spinors $Q,Q'=Qe^{i\theta}$ sharing the Hopf direction $h=Qi\bar Q$. Apply address $(L,R)$ before measuring the port, retaining the spinor until this gate. Write $O_Qv=Qv\bar Q$. The click probability is $p=(1+n\cdot O_Qv)/2$ with $n=\bar L kL$ and $v=\bar R iR$. Across the 64 addresses these two effective axes range independently and uniformly over $\{\pm i,\pm j\}$ and $\{\pm j,\pm k\}$. Their unlabelled mean click probability is exactly $1/2$ for each preparation. The four addresses $1,11,2,22$ give the positive axis pairs $(i,j),(i,k),(j,j),(j,k)$ in that order. For the [direct arc and right-angle detour](appendix-a-hopf-fiber-clocks.md#ou-fiber-right-corner-two-lifts) of time $K_0\log10$, their four probabilities are $(1/5,9/10,9/10,4/5)$ and $(4/5,9/10,9/10,1/5)$.

`ARGUED` Let $\Delta p$ be the difference of the two probabilities at a labelled address. Its mean square on the four settings equals that on all 64 and satisfies
$$
\operatorname{mean}\bigl((\Delta p)^2\bigr)=\frac{\sin^2\theta}{4}\bigl(1+(k\cdot h)^2\bigr).
$$
Indeed, on $i^\perp$ the difference $O_{Q'}-O_Q$ is $2|\sin\theta|$ times an isometry onto $h^\perp$ when $\sin\theta\ne0$. Projection of that plane onto $k^\perp$ has singular values $1,|k\cdot h|$. The four probability contrasts are half the entries of this projected difference. At least one has magnitude $\ge|\sin\theta|/2$. At $\theta\in\pi\mathbb Z$ all four vanish. In the stated route pair the mean square is $9/50$.

Four is the minimum fixed list when the spin port is fixed, the addresses are applied one at a time, and the common Hopf direction and spinor can vary freely. If an axis pair $(u,v)$ is missing even up to sign, choose $O_Q$ sending $v$ to $u$ and the other transverse coordinate axis to $k$, with the third image determined by orientation. Set $\theta=\pi/2$. Among the four matrix entries, only the omitted entry changes. Thus any three fixed addresses admit a blind pair of spinors. This minimum concerns the continuous input model. In the displayed native route pair the single known address $1$ already separates the endpoints.

<a id="ou-fiber-twin-coordinate-decisions"></a>

**How many copies distinguish the two routes if the observer can change native gates and coordinate probes after each reading?** `MODEL` Choose $Q=D$ or $E$ once with equal priors in the [direct-arc and right-corner experiment](appendix-a-hopf-fiber-clocks.md#ou-fiber-right-corner-two-lifts). Each independent preparation repeats that same route, and each copy gives one port reading. Previous outcomes may select any native word $T(q)=Lq\bar R$, followed by measurement of $H_i(T(Q))$ along a signed coordinate axis. The click probability is always $(1+n\cdot Qm\bar Q)/2$ for signed coordinate axes $n,m$. Conjugation by a native rotor permutes these axes, so both word factors can be absorbed into the probe choices.

`ARGUED` In the ordered basis $i,j,k$, the three columns of each conjugation $v\mapsto Qv\bar Q$ are

$$
R_D=\frac15\begin{pmatrix}0&-3&4\\0&4&3\\-5&0&0\end{pmatrix},\qquad
R_E=\frac15\begin{pmatrix}0&3&4\\0&4&-3\\-5&0&0\end{pmatrix}.
$$

Corresponding entries are equal or have opposite signs with magnitude $3/5$. Each setting therefore produces a route-independent bit or the bit from a probe clicking with probabilities $1/5,4/5$, up to reversing the labels. Independent randomness simulates the first type, and a fresh outcome from the fixed probe supplies the second. Applying that simulation successively to the settings specified by each history reproduces any adaptive coordinate-probe experiment using the same number of fixed-probe copies. Address $1$ and the fixed $+k$ detector attain these probabilities.

The equal-prior decision uses a majority vote with random tie breaking. Six copies give conditional error $181/3125$ on either route. Seven give $521/15625$. Extra copies may always be discarded, so seven is the minimum in this measurement class for error at most $5\%$ on both routes.

<a id="ou-fiber-twin-rational-feedback"></a>

**How many preparations distinguish the equal-clock routes if the observer stores just the previous bit?** `MODEL` Apply the same address $1$ to the endpoints of the [two equal-clock arcs](appendix-a-hopf-fiber-clocks.md#ou-fiber-right-corner-two-lifts) and extract ideal pure qubits. Choose one route with equal priors and prepare copies independently conditional on that choice. Label the broken route $+$ and the direct route $-$. Their Bloch vectors are $(a,0,\pm b)$ with $a=4/5,\ b=3/5$. Calibrate projective detectors along the following rational directions. Measure the first copy along $+k$ and store its outcome $s=\pm1$. Measure the second along $(3s/5,0,4/5)$ and each of the third and fourth along $(4s/5,0,3/5)$. Overwrite $s$ after every measurement and report its final sign.

`ARGUED` Let $q$ be the current probability of a wrong decision. With probe $(sd,0,e)$, the next error probability conditional on a correct preceding decision is $(1-ad-be)/2$. A wrong preceding decision increases it by $ad$. Symmetry gives the same recursion $q'=(1-ad-be)/2+adq$ on either true route. After one copy $q_1=1/5$, and after two $q_2=29/250$. On each of the last two copies a correct decision is retained with certainty, while an error persists with probability $16/25$. Thus

$$
q_4=\frac{29}{250}\left(\frac{16}{25}\right)^2
=\frac{3712}{78125}<0.05 .
$$

Four copies also attain the minimum copy count for this error goal. The two pure states have squared overlap $16/25$. Diagonalizing the equal-prior density-matrix difference on the span of the two product states gives minimum average error $(1-\sqrt{1-(16/25)^n})/2$ for arbitrary joint measurements. For three copies it exceeds $0.05$. The bound applies to the specified pure-qubit outputs. The tilted probes require calibration in a common frame, and the experimental clock supplies the copy index. [Acín et al. on adaptive individual measurements](https://doi.org/10.1103/PhysRevA.71.032338) · [Two-state collective bound in the text](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-lune-gram-width)

## Which Hopf readings collide when the prime shell is hidden? {#ou-waist-erased-prime-shell-hopf}

`MODEL / ARGUED` Use the same terminal spinors of the equal-length waist pair. In a common frame, calibrate the one-turn route to the identity and the two-turn route to left multiplication by $s=(180-19i)/181$, the two-turn spin relative to the one-turn spin. Give the routes equal priors. On either route, draw $p=5$ or $181$ with equal probability and then draw $x=(a+bi+cj+dk)/p$ uniformly from signed integer quadruples with $a^2+b^2+c^2+d^2=p^2$ and $\gcd(a,b,c,d)=1$. The instrument records either the full Hopf pointer or its signed $j$ component. The route laws come from $h(x)=xi\bar x$ and $h(sx)$. [Waist routes and relative spin calibration](appendix-g-waist-spin-calibration.md#thm-ou-shell-single-calibration)

For example, the two-turn input $(-4,-2,2,-1)/5$ and one-turn input $(-144,-108,0,-19)/181$ give the same $j$ component $5472/32761$, with $i$ components $3/5$ and $32039/32761$, respectively. These collisions are equalities of recorded coordinates for random inputs. Even at fixed memory, real Gram rank can change within a single norm-five rotor orbit and can agree across different orbits. [Two exact counterexamples for real Gram rank and norm-five orbits](appendix-g-waist-spin-calibration.md#ou-waist-gram-rank-rotor-orbit)

For an exact report, choose the more probable route at that reading. The optimal error is half the sum of the smaller route masses at each reading. The shells $5,181$ have $240,263536$ inputs, respectively, and for either readout their within-shell overlap counts are $16,1456$. With the shell retained, both readouts give error $49/2715$. After subtracting the within-shell common mass, the full pointer has no cross-shell coincidences. Undoing the rotation and comparing coprime prime denominators forces at least one unrotated pointer to be integral. Its transverse numerators are multiples of four over an odd denominator, so the integral pointers are poles already paired within each shell. The signed scalar has four residual coincidences at $\pm5472/32761$ and $\pm22348/32761$. Per sign, the one-turn $181$ shell has residual counts $256,64$ and the two-turn $5$ shell has $16,8$, respectively. Convert counts to masses using the shell weights before taking the minimum at each atom. With the label erased the full-pointer error stays at $49/2715$ and the scalar error rises to $4609/247065$. [Integer enumeration and overlap calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334427280)

`ARGUED` Now allow a separate bounded adversarial additive error for every route and preparation in the unlabelled report. Use Euclidean distance for the pointer and absolute distance for the scalar. Two atoms from opposite routes can share a report when their separation is at most twice the error radius. In a capacitated matching of the route masses, matched atoms can report their midpoint. A minimum-weight vertex cover leaves disjoint report sets for the remaining masses. Thus the optimal worst-case error is half the maximum matched mass. Comparing the finite integer distances puts the first increase of full-pointer risk at radius $116/181^3$, where the risk is $8933/494130$. For the signed scalar the first increase is at $12/181^4$, where the risk is $18451/988260$. The error balls are closed, so the increases occur at the thresholds. [Distance check and matching calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334427280)

A zero clock can also select the shell. Take positive ordinates $\gamma$ from the critical-line theorem, counting multiplicity with weights $\gamma^{-2}/S_2$, where $S_2=\sum_{\gamma>0}\gamma^{-2}$. Given $\gamma$, select shell $181$ with probability $(1+\cos(t\gamma))/2$ on either route and shell $5$ otherwise. The marginal probability for $181$ is $1-\Psi(t)/(4S_2)$, with $\Psi$ given by the prime-power ramps. The risks and thresholds above use equal shell weights. The finite integer-shell comparison is independent of RH. [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Inverse-square zero law and prime-power formula](appendix-a-shell-projection.md#ou-ch12-residue-native-count)

## How do two feedback-selected delays detect a labeled tetrahedron's reflection? {#ou-tetrahedral-port-delay-feedback}

`MODEL / ARGUED` In addition to choosing port labels, an observer can choose the delay using the first probability report. Use the critical-line theorem [@thm-ou-ch03-imported-rh] and four positive ordinates in the intervals of radius $10^{-6}$ centered at $14.134725,21.022040,25.010858,30.424876$, respectively. In spectral-label order the tetrahedron has vertices $v_1=(1,1,1)$, $v_2=(1,-1,-1)$, $v_3=(-1,1,-1)$, $v_4=(-1,-1,1)$. The second route registers the quarter turn $R(x,y,z)=(x,-z,y)$ together with the exchange of labels $3,4$, giving $Sv_j$ for $S(x,y,z)=(x,-y,z)$. The two static Gram matrices agree. The normalized first vertex also gives the same axial population $(1+1/\sqrt3)/2$ along $e_1$. If the exchange is dropped, the fitted window axis can absorb $R$ alone, and the reports can coincide at every delay.

For either list of vertices $w_j$, the positive effects $E_j=I/4+w_j\cdot\sigma/8$ sum to $I$, where $\sigma$ is the vector of Pauli matrices. They give the compressed unitary clock $A(t)=\sum_j e^{i(t+\tau)\gamma_j}E_j$. Each route can fit its own catalogue within the intervals, constant clock offset $|\tau|\le1/1000$, and unit window axis $m$, all fixed across both settings of that route. Clock rate and time direction are calibrated. Set $P=(I+m\cdot\sigma)/2$ and $Q=I-P$. Starting from fresh preparations in each input port, read the four labeled probabilities $p_{a\leftarrow b}=\operatorname{tr}(aA(t)bA(t)^*)$ and the two escape probabilities given by the missing mass in each input column.

Keep the survival contrast $d=p_{P\leftarrow P}-p_{Q\leftarrow Q}$ and directed transfer contrast $j=p_{Q\leftarrow P}-p_{P\leftarrow Q}$. Each raw probability estimate used in these contrasts has absolute error at most $1/100$, so each contrast has error radius $1/50$. Measure first at $103/32$ and form $s_0=\sqrt{(d/(11/20))^2+(j/(53/200))^2}$ from the reported contrasts. Choose $15/8$ for the second delay when $s_0\ge3/5$, and $65/32$ otherwise. Time the second delay from a fresh preparation.

`ARGUED / CERT` The Pauli product makes the clean survival and transfer contrasts linear in the window axis. Pull the reflected axis back to the original coordinates. The survival row keeps its sign and the directed-transfer row reverses sign. For any two fixed delays the routes may take identical catalogues and offsets and choose a unit axis perpendicular to both transfer rows. The two directions then have equal transfer probabilities. Reflection preserves both survival and both escape probabilities as well, so the full labeled records coincide. This also gives an exact collision at a single setting.

To bound the feedback schedule, suppose both routes give the same report. The half-sum and half-difference of the original and pulled-back axes have squared norms summing to one. Subtracting the report constraints puts the half-difference close to the common kernel of the two survival rows and the half-sum close to the common kernel of the two transfer rows. Rational interval bounds on the smallest nonzero singular values, the row perturbations from the catalogue and clock offset, and the raw probability errors force $s_0<0.49$ on the $15/8$ branch and $s_0>0.67$ on the $65/32$ branch. Each bound would select the other branch, so two feedback settings are necessary and sufficient under the stated error model. [Port rows, error bounds, and rational certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293739261)

## Background clicks and sample size for short-arc rotation readings {#ou-randomized-short-arc-background-clicks}

`MODEL` Fix a null parameter $0<\lambda<1$, $\lambda\ne1/2$. At each known arc scale $c$, fix the order of the mirrored routes and a common oriented, labeled initial frame. Before measurement, preset a reference to the predicted $R_\lambda(c)$. The comparator reads the principal angle of $R_\lambda(c)^{-1}R_{\rm actual}(c)$, the mismatch between the observation and the preset. If the actual connection has parameter $\lambda$, the angular mismatch is zero. At $1-\lambda$ the input is the distance of the full labeled frame from the reference, $\Delta=d_{\rm rot}(R_\lambda,R_{1-\lambda})\sim a c^3$, where $a=2\lambda(1-\lambda)|2\lambda-1|$. This reading needs a directional reference. The unsigned angle between the routes alone is identical at both parameters. Prepare a fresh trial of the [zero-spectrum detector for shrinking arcs](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-exposure-shrinking-arc-counts) each time, at fixed gain $g>0$. The triangular-window cusp on the critical line gives the signal-click probability under the alternative,
$$
p=(1-F(g\Delta))/2\sim\frac{3ga}{2\eta Z}\,c^3\log(1/c).
$$
Allow an independent background click with known probability $q$ on each trial, and record one when either signal or background fires. The two parameter values now give Bernoulli laws with click probabilities $q$ and $r=q+(1-q)p$.

`ARGUED` Give the two parameters equal prior probability. Let $N_\alpha$ be the least number of trials for which the optimal average error is at most a fixed $0<\alpha<1/2$. Put $\rho=\sqrt{qr}+\sqrt{(1-q)(1-r)}$. The affinity of the two laws for $N$ independent trials is $\rho^N$. Bounding the pointwise minimum by the geometric mean and bounding total variation by Cauchy–Schwarz place the optimal average error between $(1-\sqrt{1-\rho^{2N}})/2$ and $\rho^N/2$. Also $2(1-\rho)=(\sqrt r-\sqrt q)^2+(\sqrt{1-r}-\sqrt{1-q})^2$. Rationalizing each difference shows that $1-\rho$ is bounded above and below by positive multiples of $p^2/(q+p)$ uniformly for $0\le q\le q_{\max}<1$. Consequently
$$
N_\alpha=\Theta_{\alpha,q_{\max}}\!\left(\frac{q+p}{p^2}\right).
$$
A background probability of order $p$ or smaller preserves the trial count of order $1/p$. A fixed positive background raises it to order $1/p^2$, or $c^{-6}/\log^2(1/c)$ for these connections. The background probability, fresh preparations and reference frame are conditions on the detector model.

For fixed $0<q<1$ the leading constant is also accessible. Write $z_{1-\alpha}$ for the standard normal quantile at $1-\alpha$. The likelihood-ratio threshold for the observed click fraction expands to $q+(r-q)/2+O_q((r-q)^2)$. If $N(r-q)^2$ tends to a finite positive limit, the centered and standardized binomial counts under both parameters converge to the standard normal law. Monotonicity of the optimal error in $N$ then gives $N_\alpha\sim4q z_{1-\alpha}^2/((1-q)p^2)$. At $q=0$ the optimal average error is exactly $(1-p)^N/2$, giving $N_\alpha\sim\log(1/(2\alpha))/p$.

When background and signal are comparable, the limiting error has a direct count interpretation. If $q/p\to\kappa\ge0$ and $Np\to t<\infty$, the total counts under the two hypotheses converge in total variation to $\operatorname{Pois}(t\kappa)$ and $\operatorname{Pois}(t(\kappa+1))$, respectively. Indeed, both one-trial probabilities $x=q,r$ satisfy $Nx^2\to0$, so the binomial-to-Poisson approximation error vanishes. The count is sufficient, and the limiting optimal average error is half the sum of the pointwise minimum of the two Poisson mass functions. The single-trial affinity also satisfies $1-\rho\sim p(\sqrt{\kappa+1}-\sqrt\kappa)^2/2$.

## Calibrating clicks that share a zero ordinate {#ou-shared-li-click-calibration}

The background clicks above occur on independently prepared trials. If a block draws just one ordinate, its clicks can be correlated after averaging over that draw, even if they are independent at each ordinate. The next three readouts use the critical line from [@thm-ou-ch03-imported-rh]. Write $Y=\gamma^2+1/4$ and $X=1/Y$. The canonical probability at each distinct positive ordinate $\gamma$ is $\mu_*\{\gamma\}=m_\gamma X/\lambda_1$, where $m_\gamma$ is its analytic multiplicity and $\lambda_1$ is the first Li coefficient. The mean paired Li kernel under this law is $\lambda_n/\lambda_1$. Reweighted preparations use the same kernels. Each instrument model specifies how the clicks are generated and assigned to routes. [Paired sum over the actual zeros](lean:D5/S3/Weil/Probability/ActualCanonicalLiForwardPairedResolvent.canonicalLiCoefficient_eq_actual_pairSum) · [Positive-ordinate enclosures](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

### An auxiliary aperture for reporting four clicks as one bit {#ou-li-four-click-auxiliary-aperture}

`MODEL` In a common quaternion frame the click probability is the squared real part. At aperture $\sigma>1/2$, set $\tan^2\beta_\sigma=(\sigma^2-1/4)X$ with $0<\beta_\sigma<\pi/2$. The one-turn and two-turn endpoints are $e^{j\beta_\sigma}$ and $e^{k\pi/4}e^{j\beta_\sigma}$, giving probabilities $p_\sigma=Y/(Y+\sigma^2-1/4)$ and $p_\sigma/2$. The four shots use apertures $a,2a,a,2a$ with $a>1/2$ at one hidden ordinate and click independently given that ordinate. The two-turn arm uses $\mu_*$. The one-turn arm may use a normalized law $v\mu_*$ with $1/50\le v(\gamma)\le11/10$ and $\mathbb E_{\mu_*}v=1$. A separate auxiliary reading measures the one-shot population rate on that same one-turn preparation.

`ARGUED` The conditional probability of at least one click on the one-turn route is $F=1-(1-p_a)^2(1-p_{2a})^2$. Put $A=a^2-1/4$ and $D=4a^2-1/4$. Matching the linear terms of $F$ and $p_\tau$ at $Y=0$ gives $\tau^2=1/4+AD/[2(A+D)]$, so $\tau/a\to\sqrt{2/5}$. A common denominator gives $1\le F/p_\tau\le6/5$. Write $K_\sigma=\mathbb E_{\mu_*}p_\sigma$ and allow the auxiliary rate to differ from $K_\tau$ by at most $\delta$. The positive part of the signed auxiliary mass $p_\tau(v-1)\mu_*$ is at most $K_\tau/10$, and its positive and negative masses differ by at most $\delta$. Weighting by $F/p_\tau$ shows that the reweighting can reduce the clean one-turn click rate by at most $K_\tau/50+6\delta/5$.

Report $1$ on every positive count. On zero counts each arm's probability of falsely reporting $1$ can differ by at most $h$ from a common nominal value $u\in[0,b]$, with $0\le b<1$. The common false-positive rate scales the clean contrast by $1-u$, and the two deviations can reduce it by a further $2h$. Let $D_a^*$ be the clean one-turn rate minus the two-turn rate when both use $\mu_*$. The total variation of the reported bit laws is at least

$$
\max\{0,(1-b)(D_a^*-K_\tau/50-6\delta/5)-2h\}.
$$

Rescaling the ordinates using the leading Riemann–von Mangoldt count $N(T)\sim T\log T/(2\pi)$ with multiplicity gives $D_a^*/K_a\to179/288$ and $K_\tau/K_a\to\sqrt{5/2}<19/12$ by full-spectrum integration. If $\delta\le0.045K_\tau$ and $\limsup_{a\to\infty}2h/[(1-b)K_a]\le1/500$, the lower limit of total variation divided by $(1-b)K_a$ is at least $3617/7200>1/2$. The relative auxiliary error constrains the spectral reweighting. The absolute false-positive error constrains the report on zero counts. Both concern population probabilities. [Finite-aperture inequality, full-spectrum integration and exact calculations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291485094)

`MODEL / ARGUED / NUM` Exact auxiliary calibration still leaves room to change the four-shot rate. On the actual catalogue, the rational function $F$ of $X$ has two double poles. A finite set of Li polynomials and the single-pole auxiliary kernel cannot span it. A small weight change on finitely many actual sites can therefore keep those calibrations exact and still change the four-shot rate. At $a=1$, the auxiliary aperture is $\tau=3/4$. On a synthetic catalogue of squared heights $1/2,5/4,11/4,23/4$, start with equal probabilities and add $(-17/7420,29/2120,-1/40,101/7420)$, respectively. The two preparations agree in total mass, the means of the first and second Li kernels ($1$ and $4-X$), and the auxiliary rate. The chance of at least one click in four shots falls by $1068481/11376106560$. [Exact rational example](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291485094)

### The aperture identification boundary with three shared-ordinate shots {#ou-li-three-click-aperture-identification}

`MODEL` Draw $X$ once per block and take three conditionally independent shots with success probability $r_b=(1+bX)^{-1}$ at aperture $b>0$. Keep the population probabilities of all eight ordered words and the exact means of the second and third paired Li kernels, $4-X$ and $9-6X+X^2$. Each word with $k$ successes has probability $\mathbb E[r_b^k(1-r_b)^{3-k}]$. Conversely, summing words whose first $j$ bits are all $1$ gives $R_j=\mathbb E r_b^j$. The equivalent data are $\mathbb E X,\mathbb E X^2$ and $R_1,R_2,R_3$. Both fits share every weight outside the adjustable sites.

`ARGUED` When only the first five enclosed positive zeros can be reweighted, the aperture and weights are globally unique. Compare $a<b$, set $t_i=r_b(X_i)$, and let $s_j$ be the $j$th elementary symmetric sum of these five $t_i$. At each node the cubic $G(t)=t^3-s_1t^2+s_2t$ equals $s_3-s_4/t_i+s_5/t_i^2$, which is quadratic in $X_i$. Reweighting that keeps mass and the two spectral moments therefore leaves $\mathbb E G(r_b)$ unchanged. The enclosures give $\sum_{i=1}^5Y_i/Y_5>3.0221$. Since $t_i/t_5\ge Y_i/Y_5$, one has $s_1>3t_5$ and $s_2>s_1^2/3$, so $G$ is strictly increasing. On a fixed preparation, increasing the aperture strictly lowers the mean of $G$, contradicting equality of the three click moments. At a common aperture, multiplying $1,X,X^2,t,t^2$ by $t^2$ gives a polynomial basis through degree four. Evaluation at the five nodes determines the weights.

`ARGUED / NUM` Free the sixth site and the canonical report at aperture $1000$ can be matched exactly at $1000.01$. With the third click moment included, clearing denominators gives a polynomial basis through degree five. Interpolation on the six nodes at the new aperture gives six weight corrections from the five original moments and total mass. Rational enclosures of the actual ordinates and the full-spectrum bound $0\le r_a-r_b\le(b-a)/(4a)$ put all six fitted weights above $0.0002$ and the first above $0.19$. The interpolation identity gives exact equality of reports, and the interval calculation establishes positivity. [Weight elimination, interpolation and rational interval certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7303489330)

`MODEL / ARGUED` On the round sphere of unit quaternions with a common oriented frame, set $Q=e^{j\alpha}$ and $U=e^{k\pi/4}Q$, where $\tan^2\alpha=bX$ and $0<\alpha<\pi/2$. The broken route follows two orthogonal short arcs $1\to Q\to U$. The direct route takes the short arc $1\to U$. Calibrate the clicks using the signed $k$ component $2r_b-1$ of the Hopf vector. The mean squared axial share is $1-4R_1+4R_2$, so it agrees for the two preparations that match the report. Use the canonical preparation at $1000$ on the direct route and the fitted preparation at $1000.01$ on the broken route. Both travel at the same constant arclength speed $v_0$. The direct length is $\arccos(\cos\alpha\cos(\pi/4))<\pi/2$. The broken length is $\alpha+\pi/4$, which exceeds $\pi/2$ at the first zero of the fitted preparation. With deadline $\pi/(2v_0)$, the probabilities of arriving late are zero and greater than $0.19$, respectively. [Axial shares and elapsed durations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7303489330)

### How should a reference bit depend on the covariance bound? {#ou-li-reference-bit-covariance}

`MODEL` Both routes use $\mu_*$. Put $Z=4\gamma^2/(4\gamma^2+1)$ and draw an independent uniform drift $j\in[-1,1]$. Let $b=1/1000$, $d=9/250000$, $p=Z(b+dj)$ and $e=dZ$. The instrument makes four Bernoulli measurements in two pairs. Both pairs have mean $p$ on the one-turn route. On the two-turn route the pair means are $p+e,p-e$. Within each pair the covariance is $e^2$ times a coefficient in $[-\kappa,\kappa]$. The conditional law of the two coefficients may vary by route and with $(Z,j)$. Given $(Z,j)$ and these coefficients, the pairs are independent. Both routes use the same reference calibration $r(Z,j)=\Pr(B=1\mid Z,j)$. Given $(Z,j)$, the reference bit $B$ is independent of the four readings and the coefficients. Keep only the total count $K$ and $B$. This instrument can be assigned to the endpoint-matched, equal-length one-turn and two-turn waist routes. With the one-turn arrival line as the memory axis, the calibrated transport pointers have squared shares in its orthogonal complement of $0$ and $85377600/2385443281$, respectively. [Equal-length waist routes and transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

`ARGUED / NUM` Take $\kappa=433/500$. With $r=(1+j)/2$, the one-turn arm can use the coefficient pair $(-\kappa,-\kappa)$ and the two-turn arm can mix the three corners $(\kappa,\kappa),(-\kappa,\kappa),(\kappa,-\kappa)$ to give identical joint reports. The zeroth and first binomial moments already agree. The gaps in the other three moments integrate to zero against $1$ and $j$ at each ordinate. The mixing weights use the quadratic $(3j^2-1)/2$, whose mean and first drift moment vanish and whose second drift moment is $2/15$. These cancellations match both count tables, for $B=0$ and $B=1$. [Mixing weights and exact rational check of the joint moments](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332705127)

`ARGUED` Write $g_m$ for the two-turn minus one-turn gap in the conditional binomial moment $\mathbb E[\binom{K}{m}\mid Z,j]$, and let $C=3-4\kappa^2$. Multiplying the two count-generating polynomials and bounding the coefficients on their allowed intervals gives

$$
g_4-pg_3+\bigl(p^2-(1+\kappa)e^2\bigr)g_2\ \ge\ Ce^4.
$$

If the instrument can address one actual ordinate $Z=z_0$, set $B=1$ precisely there and when $|j|\le\epsilon$. Put $p_0=bz_0$ and $e_0=dz_0$. Score the report by $B[\binom{K}{4}-p_0\binom{K}{3}+(p_0^2-(1+\kappa)e_0^2)\binom{K}{2}]$. On the flagged interval the conditional mean gap of the score without $B$ is at least $e_0^4[C-4\kappa\epsilon-(4\kappa+2)\epsilon^2]$. At $\kappa=433/500$ and $\epsilon=1/100000$, the bracket is $176699317/1250000000000$. The flag occurs with positive probability, so the joint reports separate. For every specified $0\le\kappa<\sqrt3/2$, a sufficiently small positive $\epsilon$ guarantees the same separation.

For any fixed calibration $r$, there is a $\kappa_0<\sqrt3/2$ depending on $r$ such that the reports can be matched at every $\kappa_0<\kappa<\sqrt3/2$. Use normalized covariances $(-\kappa,-\kappa)$ on the one-turn route. On the two-turn route mix the corners $(\kappa,\kappa),(-\kappa,\kappa),(\kappa,-\kappa)$. Its two pairs have different bit means $p+e,p-e$. Write $H$ for the conditional mean of the second covariance coefficient minus the first and put $a=g_2/e^2$. Multiplication of the two pair count polynomials gives $g_3=2pg_2+2e^3H$. With $Q=(1+\kappa)e^2-p^2$, this mixture gives $g_4=Qg_2+pg_3+Ce^4$. The three weights are $w=(1-\kappa)/\kappa+a/(2\kappa)$ and $(1-w)/2\pm H/(4\kappa)$.

Let $P$ project onto $V=\operatorname{span}(1,r)$. For a bounded basis $f_i$, put $u_i=((I-P)(Qf_i),(I-P)(pf_i))$ and $G_{ij}=\langle u_i,u_j\rangle$. Solve $Gc=-C(\mathbb E[f_i e^4])_i$ and set $(g_2,g_3)=\sum_i c_i u_i$. Both components are orthogonal to $V$, and the equations give $\mathbb E[f_i g_4]=0$. This matches every count cell conditional on the reported bit. The system is independent even when $V$ has dimension two. If a nonzero $f\in V$ had both $pf$ and $((1+\kappa)e^2-p^2)f$ in $V$, continuous drift would make $f,pf$ span $V$. Using $1\in V$ to eliminate $f$ would then make the second multiplier affine in $p$. Its quadratic term rules this out on any fixed ordinate's drift interval. At $\kappa_*=\sqrt3/2$ the Gram inverse is continuous, and $e>784d/785$. Hence both $a=g_2/e^2$ and $H=(g_3-2pg_2)/(2e^3)$ are uniformly $O(C)$. The limiting weights are $w_*=(1-\kappa_*)/\kappa_*$ and two copies of $(1-w_*)/2$, all strictly positive. Uniform convergence gives a common positive margin near $\kappa_*$. This Gram matrix concerns the probability moments seen by the reference bit. The route assignment and transport follow from the specified geometric models. [Flagging bound and Gram argument for fixed calibrations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332705127)

## The fixed orbit, raw clock and finite queries {#ou-native-finite-channel-contract}

The classification and proofs below are `ARGUED` written deductions within the existing `MODEL`. Classical RH is the proved frozen input [@thm-ou-ch03-imported-rh], supplying the critical-line identity of the actual zeros; the probability arguments added here have no new Lean verification. Fix the [known complete finite native ray orbit and preparation of the uniform negative certificate](appendix-h-native-uniform-reflection-certificate.md#ou-native-uniform-preparation), writing $O$ and $d=|O|$. Complete rays identify only $q$ and $-q$. Knowing the orbit means knowing all states, literal addresses and legal overlaps, rather than a finite observed path segment.

Keep all 64 bilateral addresses $b$ with their multiplicities, the original signed guard and actual holding times:

$$
0<u_b(x)=q\cdot g_bq<1,\qquad
\tau_b(x)=-\log u_b(x),\qquad x=[q]\in O.
$$

Taking an absolute value does not make a negative overlap legal. The finite nonempty legal-duration set $T_O$ gives $\delta=\min T_O>0$ and $L=\max T_O<\infty$. The weights $w(u)$ are finite and strictly positive at every attained legal overlap, with equal overlaps still sharing a weight; the gain $\kappa>0$ is finite.

Let $\xi$ index every original signed zero occurrence, including the separate occurrences counted by multiplicity. If its ordinate is $\gamma_\xi$, the full original prior is

$$
\rho_\xi=
\frac{a_0}{Z_{a_0}(u_0)\bigl(a_0^2+(u_0-\gamma_\xi)^2\bigr)},
\qquad \sum_\xi\rho_\xi=1,
\qquad z_\xi=\kappa|\gamma_\xi|,
$$

with the original $a_0>0$ and $u_0\in\mathbb R$. Each path draws $\xi$ once and retains it throughout, without truncation or refresh. Every instruction still composes the original conditional kernel at that same mark:

$$
K_{z_\xi}(x,b)=
\frac{w(u_b(x))e^{-z_\xi\tau_b(x)}}{D_O(z_\xi)},
\qquad
D_O(z)=\sum_{b\text{ legal at }x}w(u_b(x))e^{-z\tau_b(x)}.
$$

The complete duration histogram is constant on the orbit, so $D_O$ and the mean duration $m_\xi$ do not depend on the source, and $\delta\le m_\xi\le L$. Inverse-address symmetry gives both epoch endpoint marginals the uniform law $\pi_O(x)=1/d$. [Strict acute reachability](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits) makes the legal graph connected; every legal literal address has positive probability at every finite mark.

Let $Q_\xi$ be the two-sided stationary epoch law of that kernel and let $\Phi_r$ shift the raw-time phase. Use the specified component-normalized preparation

$$
P=\sum_\xi\rho_\xi P_\xi,\qquad
P_\xi(G)=\frac1{m_\xi}
\mathbb E_{Q_\xi}\int_0^{\tau_0}G(\Phi_r\omega)\,dr.
$$

Since $\mathbb E_{Q_\xi}\tau_0=m_\xi$, each $P_\xi$ is a probability law. The phase integral gives stationarity. Every source has the same mean duration, so the source law at a time cut remains $\pi_O$, and the mark law is exactly $\rho_\xi$. The reading $X(t)$ holds the source ray throughout each half-open interval and changes to the next source when the epoch completes. We have not substituted an age-zero start or a different Palm length bias. Aggregation by absolute ordinate into the existing $p_\lambda$ is notation only; the mark-dependent cases below must retain every original occurrence.

Let the output alphabet $\mathcal A$ be finite, with fixed emission probabilities

$$
e_y(x,\xi)\ge0,\qquad \sum_{y\in\mathcal A}e_y(x,\xi)=1.
$$

Start with a mark-blind channel, meaning $e_y(x,\xi)=e_y(x)$. Only a separately declared mark-dependent channel may use specified fields of $\xi$. Both are time-homogeneous pointwise memoryless channels: probabilities depend only on the current declared state and permitted persistent fields, not on holding age, a pending address, history, another dynamic arm or an external clock drive.

For every finite set $D\subset\mathbb R$ of distinct raw query times, define

$$
\Pr(Y_t=y_t\text{ for all }t\in D)
=\sum_\xi\rho_\xi\,
\mathbb E_{P_\xi}\prod_{t\in D}e_{y_t}(X(t),\xi).
$$

Thus emissions at distinct times are independent conditional on the original path and the same persistent mark. Summing any unused label restores the smaller-set law because $\sum_y e_y=1$, so the finite queries are consistent. This requires no càdlàg noisy output path, jointly measurable continuous-time version or implemented physical acquisition.

**One exposure has one label.** Merge functions at the same time first: $f(Y_t)g(Y_t)=(fg)(Y_t)$ has conditional mean $\sum_y e_y(x,\xi)f(y)g(y)$, generally not the product of the two conditional means. Two independently emitted bits from the same state constitute a different joint-label channel, whose entire joint emission probabilities must be tested. This convention also governs coincident times arising when products of different cylinders are expanded.

The future algebra $\mathcal C_+$ contains all bounded complex functions of labels at finitely many strictly positive times. Ordinary reflection sends a query $t$ to $-t$ and fixes the persistent mark, without a spatial reflection or twist. Write

$$
Q(F,G)=\mathbb E[\overline{F(\Theta Y)}G(Y)],\qquad
(\Theta Y)_t=Y_{-t}.
$$

This notation uses only finite-query laws. The positive and negative query sets are disjoint; no redraw at time zero is needed.

## Exact classification for the full future cylinder algebra {#ou-native-finite-channel-classification}

**Classification.** On this fixed orbit with the specified preparation, $Q$ is positive on all of $\mathcal C_+$ if and only if, for every label $y$ and every supported mark $\xi$, there is a probability vector $c(\xi)$ such that

$$
e_y(x,\xi)=c_y(\xi)\qquad\text{for every }x\in O.
$$

For a mark-blind channel this is one fixed vector $c$, independent of both $x$ and $\xi$. The condition erases dynamic state information; expressly permitted static mark information can survive. Necessity uses actual label cylinders and requires neither ray inversion from labels nor access to the hidden mark.

**Necessity.** Fix a label $y$, put $h_\xi(x)=e_y(x,\xi)$, and define

$$
\begin{aligned}
A_y&=\sum_\xi\rho_\xi\frac1d\sum_{x\in O}h_\xi(x)^2,\\
b_y&=\sum_\xi\frac{\rho_\xi}{2m_\xi d}
\sum_{x\in O}\sum_{b\text{ legal at }x}
K_{z_\xi}(x,b)
\bigl(h_\xi(g_bx)-h_\xi(x)\bigr)^2.
\end{aligned}
$$

The inner sum counts each original literal address separately, without first averaging transition kernels. The two epoch endpoints are uniform, and $h_\xi\ge0$, so

$$
\mathbb E_{Q_\xi}(h_\xi(x_1)-h_\xi(x_0))^2
\le 2\pi_O(h_\xi^2),\qquad
0\le b_y\le A_y/\delta\le1/\delta.
$$

This controls the full prior sum without an ordinate moment or exchange of an unbounded derivative. For $0<r<\delta$ the two exposures are distinct, and conditional emission independence gives the actual observed correlation

$$
C_y(r):=\mathbb E[\mathbf1_{\{Y_0=y\}}\mathbf1_{\{Y_r=y\}}]
=\sum_\xi\rho_\xi\mathbb E_{P_\xi}[h_\xi(X_0)h_\xi(X_r)].
$$

In each component's phase integral, an interval of length $r$ crosses at most one native jump; precisely the terminal phase segment of length $r$ on the current edge crosses that edge. The [source-holding affine identity](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-holding-reflection-detail), applied separately at every mark, therefore gives

$$
\begin{aligned}
\mathbb E_{P_\xi}(h_\xi(X_r)-h_\xi(X_0))^2
&=\frac r{m_\xi}\mathbb E_{Q_\xi}(h_\xi(x_1)-h_\xi(x_0))^2,\\
C_y(r)&=A_y-b_y r\qquad(0<r<\delta).
\end{aligned}
$$

The second equation expands the square and uses stationarity. It assumes neither independence of rays within a path nor a Markov source-holding process after hiding the mark. Here $A_y$ is the limit of the distinct-exposure correlation as $r\downarrow0$; the square at the same exposure is instead

$$
\mathbb E[\mathbf1_{\{Y_0=y\}}^2]
=\sum_\xi\rho_\xi\pi_O(h_\xi),
$$

which generally differs. All reflection lags below are strictly positive, so the two diagonals are not identified.

If $b_y>0$, then $A_y>0$. In any prescribed future window $(0,T)$, take $a=\min(\delta/8,T/4)$, $s=a$ and $t=2a$. The reflection matrix of the two actual label indicators is

$$
H_y=\begin{pmatrix}
A_y-2ab_y&A_y-3ab_y\\
A_y-3ab_y&A_y-4ab_y
\end{pmatrix},\qquad
\det H_y=-a^2b_y^2<0.
$$

The bound $b_y\le A_y/\delta$ gives $A_y-4ab_y\ge A_y/2>0$. Set

$$
c=\frac{A_y-3ab_y}{A_y-4ab_y},\qquad
F=\mathbf1_{\{Y_a=y\}}-c\mathbf1_{\{Y_{2a}=y\}}.
$$

Then $1<c\le5/4$, and completing the square gives

$$
Q(F,F)=-\frac{a^2b_y^2}{A_y-4ab_y}<0.
$$

It uses only the four distinct exposures $-2a,-a,a,2a$. Stationarity also permits translating the same four-point score to $0,a,3a,4a$, without changing the clock units or preparation.

Full positivity consequently requires every $b_y=0$. Every term defining $b_y$ is nonnegative; every original supported occurrence has $\rho_\xi>0$, every source has mass $1/d$, and every legal address has positive probability. Thus, for every such $\xi$, $h_\xi(g_bx)=h_\xi(x)$ on every legal edge. Connectivity propagates equality across all of $O$, giving the required constant vector. This inference remains valid when the mark is hidden: the observer has never been granted a direct reading of $h_\xi(X_t)$ or $\xi$.

**Sufficiency for arbitrary cylinders.** If $e_y(x,\xi)=c_y(\xi)$, then conditional on $\xi$ all labels at distinct queries are IID and independent of the native path. The original path is still integrated under its original $P_\xi$. For a cylinder $F=f(Y_{t_1},\ldots,Y_{t_n})$, first merge coincident times so that the $t_j>0$ are distinct, and put

$$
\Phi_F(\xi)=\sum_{y_1,\ldots,y_n\in\mathcal A}
f(y_1,\ldots,y_n)\prod_{j=1}^n c_{y_j}(\xi).
$$

Finite sums and products can be placed on the finite union of their query times and merged according to the single-exposure convention. Every function on a finite alphabet is a finite linear combination of label-tuple indicators, so this covers the entire cylinder algebra. The reflected negative query set is disjoint from the positive set and has the same conditional product law given $\xi$. Hence, for arbitrary $F,G\in\mathcal C_+$,

$$
Q(F,G)=\sum_\xi\rho_\xi\overline{\Phi_F(\xi)}\Phi_G(\xi),
\qquad Q(F,F)=\sum_\xi\rho_\xi|\Phi_F(\xi)|^2\ge0.
$$

This proves sufficiency for arbitrary finite products and complex functions; positivity of a two-point linear sector has not been taken as sufficient.

## Surviving static information and the reflection transfer {#ou-native-finite-channel-static-transfer}

For a mark-blind channel the entire finite-query law is IID with fixed law $c$, independent of the original path and its persistent mark. The known $O$ is not another random quantity to recover. Thus neither changing ray/body state information nor hidden mark information survives here.

With hidden mark dependence, let $\nu$ be the pushforward of the original prior by $\xi\mapsto c(\xi)$ onto the finite probability simplex. Two marks give identical complete finite-record laws exactly when their emission vectors agree: different vectors already differ in a one-label marginal, whereas equal vectors give equal product probabilities. The surviving static equivalence relation is therefore $c(\xi)=c(\xi')$. A finite output alphabet does not force finitely many static classes: one binary emission probability can take distinct values on a countable mark set. This does not imply perfect mark recovery from one finite record.

The square-sum formula identifies the reflection seminorm's null space exactly as $\Phi_F=0$ almost surely. Every cylinder mean is a polynomial in the $c_y$; conversely, reading a label tuple at distinct positive times realizes every monomial $\prod_jc_{y_j}$ as a conditional mean. These polynomials contain constants, are closed under complex conjugation and separate points on the compact probability simplex. Stone–Weierstrass and density of continuous functions in $L^2$ of a finite Borel measure give the completed reflection quotient

$$
\mathcal H_{\mathrm{refl}}\simeq L^2(\nu).
$$

Every raw-time forward shift $h\ge0$ changes query times but leaves $\Phi_F$ unchanged. It therefore preserves the null space and induces on this completion

$$
T_h=I,\qquad H_{\mathrm{refl}}=0.
$$

This follows directly from the finite-query formula, without assuming a continuous-path reconstruction of the noisy output. In the mark-blind case $\nu$ is a point mass and the reflection space is one-dimensional; hidden mark dependence adds static sectors only. If a persistent field $M(\xi)$ is separately visible, permitting bounded functions of it as cylinder coefficients, the same proof gives the $L^2$ space of the static pair $(M,c)$; if all of $\xi$ is visible, it is $L^2(\rho)$. An infinite visible mark is an additional static coordinate, not free information inside one finite output label. A detector permitted to use only $|\gamma_\xi|$ must also make $c$ depend only on that field; it cannot thereby distinguish signs or multiplicity occurrences at the same ordinate.

This is a Hilbert seminorm quotient. The map $F\mapsto\Phi_F$ is generally not an algebra homomorphism, and its null space need not be an ideal. For a fair IID bit, $[B_t]=0$ but $[B_t^2]=[1]\ne0$. Same-exposure products and noise variance remain in the original observation algebra; taking the quotient has not converted them into independent redraws.

**The alternative shared-time-zero boundary convention.** If the future algebra also contains $Y_0$, both reflected halves must share that exposure. Conditional on $(\xi,Y_0=y)$, the strictly positive and negative queries are independent. Put $\Psi_F(\xi,y)=\mathbb E[F\mid\xi,Y_0=y]$. Then

$$
Q(F,F)=\sum_\xi\rho_\xi\sum_y c_y(\xi)|\Psi_F(\xi,y)|^2\ge0.
$$

For hidden marks the means depend only on $(c(\xi),y)$; polynomial density again gives the $L^2$ space of that static pair. Every strictly positive shift moves the zero-time label to a new exposure, so its induced operator is the conditional projection onto $L^2(\nu)$, while $T_0=I$. If the cut label has nonzero conditional variance given $c$, this operator family is discontinuous at zero. With a declared visible field, include that field in the conditioning, with the same conclusion. The identity transfer on the strict-future space and this shared-cut noise boundary are separate conventions; neither produces nontrivial continuous native dynamics.

## Lawful body fibers, support and limits {#ou-native-finite-channel-domains}

For the [lawful full-imaginary registration](appendix-h-native-uniform-reflection-certificate.md#ou-native-uniform-body-polynomial) $\rho:\mathbb{RP}^3\to K$, a body channel must first factor as $e_y(x,\xi)=\widetilde e_y(\rho(x),\xi)$. The entire pure-imaginary ray plane collapses at the future tip; all other fibers are singletons. All tip preimages must share emission probabilities, while the original source masses and fiber multiplicities remain. Pulling the channel back to $O$, the classification forces $\widetilde e_y$ to be constant on $\rho(O)$. It recovers neither collapsed tip directions nor hidden address decompositions; the proof needs neither fiber inversion nor a Markov body process.

The original selected spindle is defined only on $E=\operatorname{span}(1,i,j)$, which contains no complete native orbit. For example, the existing legal address $L=(1+i+j+k)/2$, $R=(1+i+j-k)/2$ takes $i$ to $(1+i+j-k)/2$ at overlap $1/2$, leaving $E$. The [distinction between full orbits and registration](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits) is therefore essential: a channel defined only on this spindle is not a channel on the original complete process. Projection, address restriction or discarded exits would change the process. A separately supplied lawful registration covering all of $O$ must be tested through its actual pullback.

Truly zero-mass marks and channel values outside the orbit are unconstrained. Every original supported occurrence has positive prior mass, and every source has mass $1/d$. If $A_y=0$, that label is absent at every supported state and mark. The condition $b_y=0$ is exactly markwise orbit constancy. In the positive class, $Q(F,F)=0$ exactly when $\Phi_F=0$ almost surely. Coincident test times also make the affine determinant zero, but that equality cannot establish full positivity.

The constant-duration reversible Hurwitz exception obeys the same classification: path reversibility does not make a nonconstant emission positive. A single supported mark, hidden signs or multiplicities, and $\kappa=0$ with the same positive edge support do not remove necessity. The formulas persist as finite positive parameters approach zero gain. Zero weights deleting edges, infinite tilts, a changed guard, age-dependent readouts, an external clock drive, state resets or mark refreshes require a different process contract. As emission probabilities approach orbit constancy, $b_y$ can tend to zero, so no uniform negative margin over all nonconstant channels is claimed here.

The fixed $O$'s positive duration floor is essential to controlling the full prior sum. In a separately specified multi-orbit ensemble, emission vectors depending only on invariant orbit and mark data remain sufficient by the same square-sum proof; retained orbit information is static. A global body channel must also agree on registration fibers shared across orbits. No necessity theorem for arbitrary hidden orbit mixtures is proved here. In particular, orbit localization readable from complete rays has not been treated as a label-readable event, nor has a uniform floor been supplied for mixtures with $\delta(O)\downarrow0$.

## The raw-time comparison with independently phased arms {#ou-native-hopf-independent-phase-raw-time}

Epoch-link positivity does not specify the two arms' phase relation at one common raw-time cut. For an explicit comparison use the original signed-Hurwitz two-arm carrier. Draw the same persistent mark from the full $\rho_\xi$ first; conditional on it, draw two independent two-sided stationary native epoch paths, keeping the original addresses and multiplicities. All holds on this carrier equal $\ell=\log2$, and a direction $v\in\{\pm i,\pm j,\pm k\}$ moves uniformly to the four perpendicular directions in one step. The original kernel here is mark independent, but the prior has not been deleted.

Independently draw $R_-,R_+\sim\operatorname{Unif}[0,\ell)$, also independently of the paths, and define

$$
v_a(t)=v_{a,\lfloor(t+R_a)/\ell\rfloor},\qquad a\in\{-,+\}.
$$

This is the product preparation of the original stationary holding suspensions, with independent phases. Pairing epoch states at the same integer $n$ gives the product chain above, but the actual arm times are $n\ell-R_-$ and $n\ell-R_+$, generally different. Jumps in a common raw-time record are not synchronized. This comparison declares a second persistent dynamic arm, so it is also not an undeclared substitution into the fixed single-source pointwise-channel classification.

At common raw times read $S(t)=k\cdot(v_-(t)\times v_+(t))$, emitting the bit above at each distinct exposure, with strength denoted $\eta=\lambda\in[0,1]$. Each coordinate of one arm is killed by a single epoch transition. For $r\ge0$, if $r<\ell$ the fraction of phases crossing no epoch is $1-r/\ell$; the coordinate correlation after at least one step is zero. Hence

$$
\begin{aligned}
\mathbb E[v_i(0)v_j(r)]&=\frac{\delta_{ij}}3(1-r/\ell)_+,\\
\mathbb E[S(0)S(r)]&=\frac29(1-r/\ell)_+^2,\\
R_B(r):=\mathbb E[B_0B_r]&=\frac{2\eta^2}{9}(1-r/\ell)_+^2\qquad(r>0).
\end{aligned}
$$

The second equation expands $S=v_{-,1}v_{+,2}-v_{-,2}v_{+,1}$ and uses arm independence and the first equation; the third uses conditional emission independence at distinct times. The same-exposure square is $R_B(0)=1$, which is not substituted into the third equation.

Take $s=\ell/8$ and $t=\ell/4$. The squared factors at the three reflection lags are $9/16,25/64,1/4$. The actual bit cylinder therefore has

$$
Q\left(B_s-\frac{25}{16}B_t,B_s-\frac{25}{16}B_t\right)
=\frac{2\eta^2}{9}\left(\frac9{16}-\frac{(25/64)^2}{1/4}\right)
=-\frac{49\eta^2}{4608}<0\qquad(\eta>0).
$$

At $\eta=0$ the bit-only record is fair IID and its reflection form is nonnegative. If the original dot product $D=v_-\cdot v_+$ is also retained, then $R_D(r)=(1-r/\ell)_+^2/3$, and the same calculation gives $Q(D_s-25D_t/16,D_s-25D_t/16)=-49/3072$. The joint record fails positivity even at $\eta=0$.

For independent postprocessing of the bit at each exposure, suppose some output label has different row probabilities $q_y(1),q_y(-1)$. Put $a_y=(q_y(1)+q_y(-1))/2$ and $d_y=(q_y(1)-q_y(-1))/2\ne0$. Its centered indicator $Z_t=\mathbf1_{\{Y_t=y\}}-a_y$ has distinct-time correlation $d_y^2R_B(r)$, multiplying the negative value above by $d_y^2$. This remains negative when $\eta>0$; equal rows for every output label erase that bit information. The original prime-score's nonzero orientation mean gap thus cannot supply a raw-time positivity bridge retaining that information; its epoch postprocessing positivity remains valid under its original contract.

Averaging a uniform arm at a single time makes the bit fair, but averaging its entire persistent path retains the displayed temporal correlations. Drawing a fresh uniform arm at each exposure changes the joint law and cannot be justified by the one-time average. All times here retain the original $-\log u$ units, without arm synchronization, phase resets or a clock change.

## When does a first-order maximizing perturbation put mass at the distant level? {#ou-li-first-reading-support-threshold}

`ARGUED` Use the real Cayley phase coordinate $y=1-2/(1+4g^2)$ along the axis. Fix six synthetic levels $(x,\ell,s_1,s_2,s_3,r)=(-12/13,0.995,0.996,0.997,0.998,0.999)$. Give each conjugate pair a nonnegative weight $a_y$ and take raw readings $L_j=2\sum_y a_y(1-T_j(y))$ for $1\le j\le6$, where $T_j$ is the Chebyshev polynomial of the first kind. In units of the reference $M=L_1>0$, the mass $2a_y(1-y)/M$ is $1/3$ at each of $s_1,s_2,s_3$ and zero elsewhere. A competing preparation may vary all weights and the total mass. The target is the combined normalized mass at $x,\ell$. [Cayley map](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap) · [Raw Li-type readings for axial memory](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Put $\delta_j=(L'_j-L_j)/M$ and impose the deterministic budget $\delta_1^2/t+\sum_{j=2}^6\delta_j^2\le\varepsilon^2$, with $t=0$ fixing the first reading. For a mass increment $v$ measured in units of $M$, define $A_{j,y}=(1-T_j(y))/(1-y)$, so $Av=\delta$. The polynomials have successive degrees $0$ through $5$, which makes their evaluation matrix invertible at the six distinct levels. Set $c=(1,1,0,0,0,0)^{\mathsf T}$. Since the first row of $A$ is all ones, the target mass is exactly $c^{\mathsf T}v/(1+\delta_1)$. At fixed $t$ as $\varepsilon\downarrow0$, the first-order problem maximizes $c^{\mathsf T}v$ in the ellipsoid subject to $v_x,v_\ell,v_r\ge0$ at the three initially empty levels.

$$
\begin{aligned}
B&=A^{-1},\
K_t&=B\operatorname{diag}(t,1,1,1,1,1)B^{\mathsf T},\
F&=K_t c,\
N&=F-K_te_xF_x/(K_t)_{xx}.
\end{aligned}
$$

Here $e_x$ is the coordinate vector for the distant level. By Cauchy–Schwarz the unrestricted maximizing direction is parallel to $F$. If $F_x\le0$, the objective vector $c-e_x F_x/(K_t)_{xx}$ gives an upper bound on the half-space $v_x\ge0$. Equality holds in direction $N$, where $v_x=0$. The denominator $(K_t)_{xx}$ is positive even at $t=0$. Rational arithmetic gives positive intercepts and slopes for $F_\ell,F_r$ and for $(K_t)_{xx}N_r$. The last expression is affine because the dependence of $K_t$ on $t$ is through a rank-one term, and the quadratic terms cancel. The value $N_\ell=c^{\mathsf T}N$ is the squared sharp slope on the section where $v_x=0$, and is at least its positive value at $t=0$.

The affine function $F_x(t)$ has negative intercept and positive slope. Its zero $t_*=-F_x(0)/(F_x(1)-F_x(0))$ satisfies $2.320889<t_*<2.320890$. The worst first-order direction is therefore along $N$ for $t\le t_*$ and along $F$ for $t>t_*$. Only the latter gives the distant level positive mass. When the distant level is allowed, the squared sharp slopes in the two regimes are $c^{\mathsf T}N$ and $c^{\mathsf T}F$. Excluding it gives $c^{\mathsf T}N$ throughout. At $t=16$ their ratio is about $1.527946$. The initially positive masses stay positive for sufficiently small perturbations, and $|\delta_1|\le\varepsilon\sqrt t$, so the sharp maximum of the target is $C_t\varepsilon+O_t(\varepsilon^2)$, with $C_t$ the slope above. This threshold concerns the synthetic catalogue in the small-error limit. [Derivation and rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7267408939)

## Correspondence with the positive intrinsic prime-clock target {#ou-native-finite-channel-positive-target}

The [positive transfer on the intrinsic arc body](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-guarded-intrinsic-epoch) uses the two-leg epoch transfer $A_h^2$ with observation time $h^2/7$ and yields the scalar Friedrichs operator $H=-\Delta_F$ and tangent operator $K=\nabla^*\nabla$. Its prime-power random clock, the bounded-energy $O(N^{-1/2})$ error supplied by proved RH, and positive theta compensation retain their own probability, mass and clock contracts. [Prime-power clock](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-positive-prime-power-clock) · [Curvature gap](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-tangent-curvature-clock-gap)

An asserted exact correspondence must supply all joint finite-query laws preserving the specified probability and raw clock, compatible with ordinary reflection and time translation, and retaining same-exposure products. Matching emission means, one two-point sector, an endpoint registration or equal-time AXIOM-Ω Gram data does not meet that condition. A cylinder correspondence satisfying it preserves reflection inner products, hence induces an isometry $J$ on the corresponding completed reflection spaces and intertwines their transfers. Here $T_h=I$, so the target must satisfy

$$
S_{\mathrm{target}}(h)J=J\qquad(h>0).
$$

The image can lie only in the target transfer's fixed subspace, retaining no strictly positive-energy mode. For a declared probability-preserving intrinsic heat target, that space is $\ker H$; scalar zero-energy functions on the connected intrinsic body are constants. The original prime clock, however, includes a mass $m>0$: $\Phi_N(0)=m$, so $e^{-h\Phi_N(H)}1=e^{-hm}1$. This is a killed subprobability transfer, not fixing even constants, and cannot silently be treated as a normalized stationary probability transfer.

If a comparison separately declares removal of the mass factor, it must explicitly use $\psi(E)=\Phi(E)-\Phi(0)$. If the proposed image $Jv$ of a source quotient vector $v$ is a target eigenmode of energy $E>0$, this strictly increasing clock makes its correlation decay by $e^{-h\psi(E)}<1$, differing from the source's static correlation by $(1-e^{-h\psi(E)})\|Jv\|^2$. In particular, the existing $K\ge4+2\sqrt2$ gives $\|e^{-h\psi(K)}\|\le e^{-h\psi(4+2\sqrt2)}<1$, leaving no nonzero fixed vector to receive a static image. This is an obstruction under a specified correspondence contract. A dynamic correspondence from the native raw clock to the intrinsic target, and a physical realization, remain unsupplied; the full unification problem remains unresolved.

## Hidden randomized labels in the midpoint erasure experiment {#ou-native-midpoint-hidden-random-labels}

Use the eight numbered midpoint lines and the nonloop comparison graphs from the deterministic endpoint-label experiment. Let $0<t\le1/4$, $N=1+2t^2$, $C_*=(1-t)^2/(2N)$, and $C_i=(1-2t+3t^2)/(2N)$. The instrument now sees a label sampled from $p_e$ using the exact endpoint $e$. It receives the nominal midpoint $v$ and emits a report according to $K_v^\ell$, supported in the overlap cap $H_v$ at squared threshold $r$. The decoder receives $e$ and the report. It compares the mixed laws $\sum_\ell p_e(\ell)K_v^\ell$ on the edges of $e$. For $C_*<r\le C_i$, five labels suffice for exact erasure. With four hidden labels the optimal worst total variation lies strictly above $1/56$ and at most $1/5$. The deterministic four-label optimum is $1/3$. [Deterministic endpoint labels and comparison graphs](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-native-midpoint-erasure-label-budget)

### A bound from the common report mass on trees

Let each law $P_v$ be supported in $H_v$ and write its density $f_v$ with respect to the sum of the laws on a tree. Root the tree at $z$. Follow a path from $z$ to a vertex of minimum density at each report value. The sum of the positive density decreases along that path bounds $f_z-\min_v f_v$. Integrating gives
$$
P_z\bigl((\bigcap_v H_v)^c\bigr)\le
\int(f_z-\min_v f_v)\le\sum_{u\to v}\operatorname{TV}(P_u,P_v).
$$
Here the minimum density vanishes outside the common cap. This also applies to mixture laws, because all labels at a nominal vertex respect its cap.

Write $K,J,I,O$ for $[k],[j],[i]$ and the identity. In each row below the two trees share the listed root and their vertices contain one of the forbidden cap sets $0137,0457,1236,2456$. The two edge lists belong to the corresponding two endpoint graphs. If a label has weights $w,z>0$ on the two endpoints and their trees have $A,B$ edges respectively, the root label law has mass outside the two cap intersections at most $A\delta/w$ and $B\delta/z$, with $\delta$ the worst edge variation. The two intersections are disjoint, so their mass bounds give $w\le A\delta/(1-B\delta/z)$ when the denominator is positive.

| Endpoints | Root | First tree | Second tree |
| --- | ---: | --- | --- |
| $K,J$ | 3 | $13$ | $23,26$ |
| $K,I$ | 2 | $26$ | $13,23$ |
| $K,O$ | 2 | $26,46$ | $25$ |
| $J,K$ | 1 | $01$ | $13,37$ |
| $J,I$ | 2 | $26$ | $13,23$ |
| $J,O$ | 0 | $04,45$ | $07$ |
| $I,K$ | 1 | $01$ | $13,37$ |
| $I,J$ | 3 | $13$ | $23,26$ |
| $I,O$ | 0 | $01,13$ | $07$ |
| $O,K$ | 2 | $25$ | $26,46$ |
| $O,J$ | 0 | $07$ | $04,45$ |
| $O,I$ | 0 | $07$ | $01,13$ |
| $3,J$ | 2 | $12$ | $23,26$ |
| $3,I$ | 4 | $24$ | $45,46$ |
| $4,K$ | 3 | $03$ | $13,37$ |
| $4,I$ | 5 | $05$ | $45,57$ |

Suppose $\delta\le1/56$. With four labels, each axial endpoint has a label of weight at least $1/4$. These labels are distinct, since a shared label of weight at least $1/4$ at both endpoints would give $1\le4(A+B)\delta=12\delta$. Let $\alpha_j,\beta_j$ bound the main label weights below for the half turns and the identity, starting at $\alpha_0=\beta_0=1/4$. The first twelve tree pairs bound the total weights outside the main labels by $a_{h,j}\delta,a_{o,j}\delta$, where
$$
a_{h,j}=\frac2{1-2\delta/\alpha_j}+\frac2{1-\delta/\beta_j},
\qquad
a_{o,j}=\frac3{1-2\delta/\alpha_j},
\qquad
(\alpha_{j+1},\beta_{j+1})=(1-a_{h,j}\delta,1-a_{o,j}\delta).
$$
Use $j=0,1$. Extracting the main label from an axial edge mixture bounds its edge variation by $h\delta$ for a half turn and $o\delta$ for the identity, with $h=(1+a_{h,1})/\alpha_2$ and $o=(1+a_{o,1})/\beta_2$. The last four tree pairs bound the two conflicting labels at either third-turn endpoint by total weight $u\delta=2\delta/(1-2\delta/\alpha_2)$.

For endpoint $3$, the $K$ label has variation at least $1-2h\delta$ on edge $12$, since it forms a forbidden tree with $K$ edges $13,26$. For endpoint $4$, the $J$ label obeys the same bound on edge $03$ via $J$ edges $01,37$. The other labels' edge variations are at most one. Extraction from the mixture bounds the $K$ weight at endpoint $3$ and the $J$ weight at endpoint $4$ by $p=(1+\delta)/(2-2h\delta)$. The identity label therefore has weight at least $1-p-u\delta$ on both endpoints. Edge $24$ of endpoint $3$ lies within a $K$ four-cycle at distance two, and edge $05$ of endpoint $4$ lies at distance two in a $J$ four-cycle. The identity label's variation on these two edges is at most $s\delta$, where $s=(1+2hp+u)/(1-p-u\delta)$.

The tree with edges $42,25,50,07$ covers the forbidden set $0457$. Its two identity edges $25,07$ each have variation at most $o\delta$ in the identity label. The tree inequality requires $(2s+2o)\delta\ge1$. The denominators above are positive up to $1/56$, and the upper bound is nondecreasing there. Evaluating it at $1/56$ gives $46805529597987700/47190406744058921<1$. The same argument applies to the finite laws obtained by reporting the set of caps that contain each report. The weights and finite laws then range over compact simplexes, so their minimum cannot have value $1/56$. This gives the strict bound for the original experiment as well.

### Four labels attaining worst variation $1/5$

Use six report directions, with columns of the following table in order $012467,013456,023567,123457,0123,4567$. The first four are the unit directions of $(0,1+t,1-t),(0,1-t,-1-t),(0,1-t,1+t),(0,-1-t,1-t)$. They serve the named sets at squared overlap $L=(1+t^2)/(2N)\ge C_i$. The last two are the directions of $(2t,t-1,1-t)$ and $(-2t,t-1,1-t)$. In the first of these two directions the dot products on vertices $0,2$ have squared overlap $C_i$, and those at $1,3$ have at least that size. Reflection of the first coordinate gives the last set. Each row entry is a six-digit vector of masses in units of $1/5$.

| Nominal vertex | $K$ | $J$ | $I$ | $O$ |
| --- | --- | --- | --- | --- |
| 0 | 410000 | 041000 | 000050 | 203000 |
| 1 | 100400 | 040100 | 000050 | 320000 |
| 2 | 400100 | 004010 | 000050 | 002300 |
| 3 | 001400 | 014000 | 000050 | 030200 |
| 4 | 400100 | 040001 | 000005 | 020300 |
| 5 | 000401 | 041000 | 000005 | 003200 |
| 6 | 410000 | 014000 | 000005 | 230000 |
| 7 | 100400 | 004001 | 000005 | 302000 |

The four axial endpoints each use their own label. Third-turn endpoints $3,6,8,9$ use $K,O$ with equal probabilities, and $4,5,7,10$ use $J,O$ with equal probabilities. Their edge unions are the complete graphs on $1247$ and $0356$ respectively. The largest half $L^1$ difference of the rows of each axial group is $1/5,1/5,0,1/5$, in order $K,J,I,O$. Each of the two mixed groups also has maximum $1/5$. The six support constraints and the row differences hold throughout $C_*<r\le C_i$. The exact four-label optimum within these bounds remains open.
