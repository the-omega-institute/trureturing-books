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

## Trace concentration from two resolvent settings {#ou-two-setting-resolvent-trace}

In [finite spectral inversion](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings), the choice of observations determines how much of the spectrum can be identified. Now replace direct observation of the spectrum by random selection of a mode, using the quadratic resolvent kernel of [@def-ou-ch12-shared-clock] to read a quantity related to spectral spread.

**A receiver of known trace (MODEL / ARGUED).** By [@thm-ou-ch03-imported-rh], draw an actual positive zero ordinate $\gamma$, counting multiplicity, with probability proportional to $\gamma^{-2}$ (on the full spectrum or through $Q=4096$), with normalizing constant $C$. Independently draw a mode uniformly from a connected weighted nineteen-vertex graph Laplacian $L$ with known trace $p_1=2688$, including the constant zero mode. The normalized eigenvalues $w_i=\lambda_i/p_1$ sum to one, and the target trace concentration is $\chi=\sum w_i^2$. The controller has independently calibrated scale $A>0$ and ordinate $\gamma$. Multiplying $(\gamma/A)^2L$ by $aA^2/(p_1\gamma^2)$ sets the failure probability at setting $a\ge0$ to $q_a(w)=aw/(1+aw)$. Each packet permits at most two attempts, continuing only after failure and retaining the drawn mode, with fresh conditionally independent randomness.

**Calibrating the common gain at prime $2$.** Put $d=1/32$ and $W_e(\gamma)=\operatorname{sinc}^4(d\gamma)\cos((\log 2+e)\gamma)$, where $\operatorname{sinc}(z)=\sin(z)/z$ extends continuously to zero and $|e|\le2^{-36}$. Use the signed reference score $B=-\mathbf1_{\{\gamma\le Q\}}\gamma^2W_e(\gamma)$ and let $H=-\sum_{0<\gamma\le Q}W_e(\gamma)$, counting multiplicity. With common gain $g>0$, the reference mean is $gH/C$, and the mean of $B$ times any outcome indicator is $gHP/C$, where $P$ is the outcome probability. This factorization uses the cancellation of the ordinate by the controller and independent selection of the receiver mode.

Let $\varphi$ be the probability density of the sum of four independent uniforms on $[-d,d]$, shifted to $\log 2$, with $\varphi(\log 2)=32/3$. Its support lies in $(1/2,1)$ and contains just the prime-power atom at $\log 2$. At $e=0$ the positive-lag explicit formula gives

$$
2H_\infty=\frac{32\log2}{3\sqrt2}
-\int\varphi(u)\left(2\cosh(u/2)-\frac{e^{-u/2}}{1-e^{-2u}}\right)du.
$$

Partial summation with $N_+(t)\le t\log t$ for $t\ge Q$ bounds the absolute discarded tail by $4d^{-4}Q^{-3}(\log Q/3+1/9)<1/5000$. The lag error is at most $|e|Q\log Q/d$. Rational bounds give $7/5<H<12/5$. Allow independently admissible deterministic absolute errors of at most $\delta$ in every population report, including the reference, and put $\varepsilon=C\delta/g$. Dividing by the perturbed reference gives probability error at most $2\varepsilon/(H-\varepsilon)\le2\varepsilon$ when $\varepsilon\le1/3$. [Positive-lag explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Zero-count bound](https://doi.org/10.1016/j.jnt.2021.06.032)

**Optimal error rate with two settings (ARGUED).** Let $U_a=\sum_i q_a(w_i)$, $V_a=\sum_i q_a(w_i)^2$ and $M_{ab}=\sum_i q_a(w_i)q_b(w_i)$. The stopped law at ordered settings $a,b$ is $(1-U_a/19,(U_a-M_{ab})/19,M_{ab}/19)$. Direct calculation gives $V_a=U_a-aU'_a$ and $M_{ab}=(bU_a-aU_b)/(b-a)$ for $a\ne b$, with $M_{aa}=V_a$. In the stated error box, with at most two nonnegative settings, deterministic feedback from the first report to the second setting, and both mixed orders available, the minimax absolute error for estimating $\chi$ is $\Theta(\varepsilon^{2/3})$.

For the upper bound use the fixed settings $t,2t$. Clearing denominators verifies

$$
\begin{aligned}
y^2&=3y-4q_1(y)^2-\frac{3}{2}q_2(y)-\frac{1}{4}q_2(y)^2\\
&\quad+\frac{4y^6}{(1+y)^2(1+2y)^2}.
\end{aligned}
$$

Estimate $\chi$ by $(3t-4\widehat V_t-3\widehat U_{2t}/2-\widehat V_{2t}/4)/t^2$. Each sum has reading error at most $38\varepsilon$, and $\sum w_i=1$ gives total absolute error at most $4t^4+(437/2)\varepsilon/t^2$. Set $t=\varepsilon^{1/6}$ to obtain the claimed order.

The lower bound must hold for nearly coincident settings and arbitrarily large setting ratios. Let $h=\varepsilon^{1/6}\le1$ and take six exceptional weights $w_i=i/100$ ($i=7,\ldots,12$) and twelve weights $b_0=43/1200$. Put $u=a/(1+a)$, $l_i=1-w_i$ and $E(u)=\prod_{i=7}^{12}(1-l_i u)$. Retain the $k$ queried settings at least $h$, counting repeats, and denote their compactified coordinates by $\alpha_j$. Use the first $2k+2$ exceptional weights to construct $R(u)=\sum_i c_i u/(1-l_i u)$, imposing $R'(0)=0$. Require the first $2k$ Newton coefficients of $G(u)=R'(u)/u$ on the doubled nodes $\alpha_1,\alpha_1,\ldots,\alpha_k,\alpha_k,0$ to vanish and the final coefficient to be one. Thus $G(u)=\prod_j(u-\alpha_j)^2 J(u)$ with $J(0)=1$. Write $D=\prod_j\alpha_j^2$, with empty product one.

This repeated-node interpolation system has a uniform inverse bound for nodes in $[0,1]$. Every initial Wronskian of the basis $(1-l_i u)^{-2}$ for $R'$ becomes a Vandermonde determinant in the distinct $l_i/(1-l_i u)$ after removing positive row and column factors. Successively dividing by the first basis function, differentiating and applying Rolle's theorem shows that a nonzero combination of $m$ functions has at most $m-1$ zeros counted with multiplicity. The homogeneous interpolation conditions would force at least $2k+2$ such zeros for $R'$, so only the zero solution is possible. Divided differences extend continuously to coincident nodes, and compactness bounds $R,J,J'$ uniformly.

Replace $E$ by $E(1+\eta R)$. The leading two coefficients of the weight polynomial are unchanged ($\sum c_i=0$), and the signs alternate at the endpoints of the six fixed intervals $((2i-1)/200,(2i+1)/200)$ for sufficiently small $\eta$ uniformly. Thus six positive real roots above $b_0$ remain. Realize the spectrum by giving every edge of $K_{19}$ weight $p_1b_0/19$ and incrementing six disjoint edges by their respective $p_1(w_i-b_0)/2$. The second logarithmic derivative at $u=0$ gives the exact change $\Delta\chi=-\eta D$, while

$$
\Delta U_a=\frac{\eta u^2(1-u)G(u)}{1+\eta R(u)}.
$$

Both $\Delta U_a=\Delta V_a=0$ at retained settings. At an omitted setting, $u\le h/(1+h)\le\alpha_j$, and the double factors give $|G|+u|G'|=O(D)$, so $\Delta U,\Delta V=O(\eta Dh^2)$. With two omitted settings, $D=1$ and $|\Delta U'_a|=O(\eta h)$, giving the mixed difference $O(\eta h^2)$ by the divided difference, including coincidence. With one retained setting the double zero cancels the potential small denominator $\alpha_j-u$ in the mixed formula, giving $O(\eta Dh^2)$ again. Two retained settings give zero mixed difference. Since $D\ge(h/2)^4$, choose a fixed sufficiently small $c_0>0$ and set $\eta=c_0h^4/D$. Every report gap in units of $g/C$ is at most $\varepsilon$, while $|\Delta\chi|=c_0\varepsilon^{2/3}$. Even with deterministic feedback, use the baseline receiver's exact first report to fix the second setting, then construct the perturbation for those two settings. The baseline transcript belongs to both error boxes, so any estimate has worst error at least half the concentration gap. The constant is independent of the setting ratio. For any fixed two positive settings, retaining both nodes also gives spectra with identical exact readings and distinct concentrations.

**Rational witness with widely separated settings (NUM / ARGUED).** On the baseline spectrum take $0<h\le1/16$, $a=h/2$, $b=1/h$ and $\varepsilon=h^6$. Put $\beta=b/(1+b)$ and $\eta=2^{-30}h^4$, using the explicit perturbation $E+\eta u^2(u-\beta)^3$. The signs at the same six interval boundaries and the trace are preserved. The triple zero preserves the two-attempt law at $b$, and the report gaps at $a$ and in the mixed orders are below $\varepsilon$. The second coefficient at fixed trace gives $\Delta\chi=2\eta\beta^3$. At $h=1/16$ the ratio is $512$ and the concentration gap is exactly $1/42202348650496$.

**Independent terminal-window calibration (MODEL).** On round $S^3$ fix start $x=(1,0,0,0)$ and endpoint $v=(9/25,12/25,4/5,0)$. Let the memory window be the plane spanned by $v$ and the unit incoming tangent $T$. The labelled complement share $m=1-(x\cdot v)^2-(x\cdot T)^2$ classifies the orbits of terminal tangent lines under rotations fixing $x,v$. Independently calibrate feasible $m$ to $32(\chi-1/18)$. The direct arc and the right-angle two-leg route through $(3/5,4/5,0,0)$ have $m=0,16/25$, respectively, with identical endpoints and endpoint-only Hopf readings. Nine weights $(1-e_0)/18$ and nine $(1+e_0)/18$, with $e_0=0,3/5$ respectively, realize the required concentrations. For any $0<m<1-(x\cdot v)^2$, choose $x\cdot T=-\sqrt{1-(x\cdot v)^2-m}$ and $\tan\theta=-(x\cdot T)/(x\cdot v)$, and make a right-angle turn at $\cos\theta\,v-\sin\theta\,T$. Thus both shares of the widely separated setting witness can be realized by right-angle routes to the same endpoint, with gap exactly $1/1318823395328$. At $\varepsilon=2^{-32}$ and $t=1/16$ the upper bound gives absolute complement-share error below $1/400$. The geometry and independent instrument calibration are premises of this model. The rate concerns a deterministic error box for population means, and finite samples require separate joint control of the reports. [Common-endpoint arc geometry](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-isotropic-continuations) · [Error bounds, interpolation argument and rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290222954)

## Stopping caps and variance with two additive loads {#ou-two-load-stopped-trace}

The preceding example changes a multiplicative setting at known scale. Another design adds a known load to the failure odds and extends the packet to the first success or a cap. **Synthetic receiver (MODEL / ARGUED).** Draw a fresh independent zero ordinate and uniform nineteen-mode draw for each packet, with graph trace $2688$ and eighteen positive eigenvalues greater than $8$. The controller knows $\gamma$ and $s_0>0$ and multiplies the squared projected height $(\gamma/A)^2$ by $8000^2/(s_0\gamma^2)$ to give a common scale $r=(8000/A)^2/s_0$. Here $r$ may be unknown. Set $x_i=r\lambda_i/2688$, with $x_0=0$. The failure probability at load $\ell=0$ or a fixed $\ell>0$ is $q_\ell(x)=(x+\ell)/(1+x+\ell)$. Given the mode and loads, trials are conditionally independent, and loading preserves the spectrum and distribution of mode draws. The prime-$2$ score from the preceding section can serve as the normalizing reference, with exactly normalized outcome probabilities given by the following stopped law.

For a pure-load packet with cap $h_\ell$, its stopped law and the first $h_\ell$ survival probabilities $p_{\ell,k}=19^{-1}\sum_{i=0}^{18}q_\ell(x_i)^k$ determine one another. Remove the known zero mode and expand $(1-q_\ell)^k$ to obtain $\sum_{i=1}^{18}(1+\ell+x_i)^{-k}$ for $1\le k\le h_\ell$. Two pure-load caps summing to eighteen suffice to recover the eighteen positive effective modes, including multiplicities, so two caps of nine suffice. Reconstruction gives $r=\sum x_i$, $A=8000/\sqrt{s_0r}$ and $\chi=\sum x_i^2/r^2$.

Injectivity follows from a zero bound for inverse powers. For distinct shifts $a_j>0$, $1\le k\le h_j$ and positive integer $m$, a nonzero combination of the $M=\sum h_j$ functions $(a_j+x)^{-k-m}$ has at most $M-1$ zeros counted with multiplicity on $x\ge0$. It is the Laplace transform of $t^m\sum_j e^{-a_jt}P_j(t)$, with $\deg P_j<h_j$. After removing $t^m$, the exponential polynomial has at most $M-1$ real zeros, by multiplying by the inverse of the first exponential, differentiating $h_1$ times, and inducting with Rolle's theorem. If the transform had $M$ zeros counting multiplicity, its integrand would be orthogonal to the $M$ corresponding evaluation and derivative kernels $t^b e^{-xt}$. Interpolate in their span to place simple zeros at the positive sign changes of the integrand, filling the remaining constraints at distinct negative points for a total of $M-1$. The same exponential-polynomial zero bound excludes all further zeros, so choosing the interpolant's overall sign gives a strictly positive integral against the integrand, a contradiction.

For two candidate eighteen-element multisets, the difference $D(x)$ of cumulative counts starts and ends at zero. Expanding each jump into unit steps gives at most eighteen excursions from zero and seventeen sign changes. Take $M=18,m=1$. Interpolate in the span of the measured inverse powers' derivatives at the sign changes of $D$, filling unused zeros beyond both spectra on $x\ge0$. The zero bound gives a combination with a strictly signed integral against nonzero $D$, whereas integration by parts and equality of moments force this integral to be zero. Hence the two multisets coincide.

If packets have cap eight, switching between the two loads along the all-failure history gives products of kernels reducible by partial fractions to a constant and inverse powers up to order eight at each pole. Success probabilities are differences of consecutive survivals. Thus matching sixteen pure-load moments gives identical laws under any predictable switching and allocation between packets. At eighteen distinct positive effective modes those sixteen moment gradients together with the gradients of $\sum x_i$ and $\sum x_i^2$ are independent. A combination vanishing at eighteen nodes would, after two derivatives, give at least sixteen zeros of the inverse-power derivative combination, contradicting the bound with $M=16,m=3$. The residual affine function must also vanish identically. The inverse function theorem gives a local family varying $\chi$ at fixed sixteen moments and scale $r$. The synthetic spectrum below gives an interior point. Number the nineteen vertices from $0$ to $18$ and the eighteen nonconstant modes by $j=1,\ldots,18$. Assign descending normalized weights $w_j$ to orthogonal vectors $(1,\ldots,1,-j,0,\ldots,0)$ with $j$ leading ones. Mode $j$ has its $-j$ entry at vertex $j$. For vertex indices $0\le i<j\le18$, the normalized Laplacian entry $L_{ij}$ is $-w_j/(j+1)+\sum_{k>j}w_k/[k(k+1)]\le-w_j/19$. The edge weights are strictly positive and the spectral gap condition persists under perturbation. The cap-eight ambiguity therefore occurs within the connected graph class even at known scale.

**Cost per consumed attempt (NUM / ARGUED).** Take $\ell=1$ and $x_i=1/18+(19-2i)/1000$ for $1\le i\le18$, locally allowing variation in all positive effective modes and the scale. A loaded packet reaches the ninth attempt with probability about $0.00478836$. The Jacobian for the eighteen survival probabilities of the two cap-nine arms is $J_{(\ell,k),i}=kq_\ell(x_i)^{k-1}/[19(1+\ell+x_i)^2]$. At distinct modes $J$ is invertible, but in this example $\|J^{-1}\|_2>10^{12}$ in Euclidean norm. Splitting an equal pair by $\pm t$ changes moments by only $O(t^2)$, so a uniform Lipschitz inverse bound fails at repeated modes.

For each pure load, the nested failure indicators have covariance $\Sigma_{ij}=p_{\ell,\max(i,j)}-p_{\ell,i}p_{\ell,j}$ and mean attempt cost $C_\ell=\sum_{k=0}^{h_\ell-1}p_{\ell,k}$ with $p_{\ell,0}=1$. Solve $J^\mathsf{T}u=\nabla_x\chi$ and put $V_\ell=C_\ell u_\ell^\mathsf{T}\Sigma_\ell u_\ell$. These indicators span the centered outcome space of a stopped packet, and the local inverse of the empirical moments attains the regular local variance bound. At budget $B$ of consumed attempts, with fixed fractions $f_\ell$ used by the two arms, the local asymptotic coefficient of $B\operatorname{Var}(\widehat\chi)$ is $\sum_\ell V_\ell/f_\ell$, minimized at $(\sqrt{V_0}+\sqrt{V_1})^2$.

Rational calculations give the optimum for the two cap-nine arms as approximately $2.9717624560\times10^{21}$, with unloaded fraction about $0.019970362$. With a single unloaded cap-eighteen setting the coefficient is about $1.299371520853$. With only loads $0,1$ and no extra reference arms, predictable switching within cap nine also has a directional lower bound. In the direction changing only loaded $p_{1,9}$, all-failure branches with fewer than nine loaded attempts carry zero directional information. A pure loaded branch changes just the two cells $p_{1,8}-p_{1,9}$ and $p_{1,9}$. Adding conditional Fisher information gives a local squared-error coefficient lower bound of $u_{1,9}^2 C_1 p_{1,9}(p_{1,8}-p_{1,9})/p_{1,8}\ge4.63090\times10^{14}$ for estimators locally unbiased in that direction. These statistical conclusions concern a specified spectral neighborhood and count consumed attempts. The deterministic error rate of the two multiplicative settings and the local variance coefficients here use their respective error models.

With the independent complement-share calibration of the preceding section, the share variance coefficient is multiplied by $32^2$. For the direct and fixed right-angle routes, the direct route has eighteen equal positive effective modes, and the broken route has nonzero variance across modes. At load zero, $p_{0,2}-19p_{0,1}^2/18$ is proportional to the variance of failure probabilities across positive modes, so two exact survival readings suffice for this binary example. The necessity of cap nine concerns quantitative recovery across the continuous spectral family. [Recovery argument, rank condition and exact calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7293403193)

## Two-arm switching imbalance under full spectral marginals {#ou-full-marginal-biased-switch}

[Two-arm agreement](appendix-a-transfer-spectrum.md#sec-ou-appa-two-arm-reciprocal-pairs) uses the distribution conditional on both clicks to recover synthetic reciprocal pairs. Reading the difference of the single-click probabilities per attempted packet allows the two prescribed full-spectrum marginals to constrain the adverse coupling.

**Arrival-triggered discordance (MODEL / ARGUED).** On the unit two-sphere travel from $n=e_3$ directly to $v=(12/25,3/5,16/25)$ or along perpendicular great-circle arcs through $u=(3/5,0,4/5)$. The terminal tangent of the broken route is $(-9/25,4/5,-12/25)$, and normals to the two terminal planes $W$ can be taken as $(-v_2,v_1,0)$ and $(-4/5,0,3/5)$. The squared complement shares of the fixed axis, $\lambda=\|\Pi_{W^\perp}n\|^2$, are thus $0,9/25$. Independently calibrate the measuring and reference arms' squared-height bandwidths to $a=\tau g(1+199\lambda)$ and $b=\tau h k$, with $k=7.9324$ and $\tau,g,h\in[1/2,2]$ allowed to vary with the route and input pair. Arrival triggering discards the difference in elapsed times. Co-rotating the path and detector preserves the shares, while a common remount at $n=v$ makes both shares zero.

By [@thm-ou-ch03-imported-rh], fold conjugate zero pairs and square the positive ordinates, giving distinct heights $X_j=\gamma_j^2$ with analytic multiplicities $\mu_j$. Each raw input has full-spectrum marginal probability $w_j=\mu_j/(CX_j)$ with $C=\sum_j\mu_j/X_j$. Allow arbitrary coupling and randomized pair-dependent retention, with average retained occupancy of the first height $L=X_1$ (averaged over the two input positions per attempt) at least $m=w_1/2$. Switch the assignments after retention, with conditional probability $\theta$ of a nominated assignment satisfying $|2\theta-1|\le\beta$, where $\beta=0.321025$. At bandwidth $d$ the marginal click probability is $q_d(x)=x/(x+d)$. Let $S$ be the reference-only click rate minus the measuring-arm-only click rate, both per attempted packet. Joint clicks cancel exactly, allowing any conditional joint click law with the specified marginals.

For $4<k<(1816/25)/4$, adverse gains bring the lower and higher bandwidths to their closest values $\tau A,\tau B$, with $(A,B)=(2,k/2)$ for the direct arc and $(A,B)=(2k,908/25)$ for the broken arc. Write $f_\tau=q_{\tau A}-q_{\tau B}$, $g_\tau=q_{\tau A}+q_{\tau B}$ and $d_\tau=2-g_\tau$. The minimum target signed score (direct $-S$, broken $S$) for a retained pair $(x,y)$ is the cost

$$
c_\beta(x,y)=\min_{1/2\le\tau\le2}
\frac{f_\tau(x)+f_\tau(y)-\beta|g_\tau(x)-g_\tau(y)|}{2}.
$$

The ratio $f_\tau(x)/d_\tau(x)=(B-A)x/[(A+B)x+2\tau AB]$ increases with height and decreases with $\tau$. Thus if $\beta<(B-A)X_2/[(A+B)X_2+4AB]$, each pair omitting the first height has positive cost. A pairwise sign guarantee must also control $(L,x)$ as $x\to\infty$ at $\tau=2$, giving the imbalance ceiling $(B-A)L/[(A+B)L+4AB]$ for each route. The full spectrum is unbounded, so above this value there are adverse pairs with high partners.

**Quantile formula for the worst population score (ARGUED).** Where every pair omitting the first height has positive cost, symmetrize the retained subcoupling, whose row and column marginals are bounded by $w$. Discarding pairs that omit the first height can only lower the target score. Write $\ell$ for the retained mass at $(L,L)$, and $v_j$ for the retained mass at each of $(L,X_j),(X_j,L)$. Then

$$
0\le v_j\le w_j\ (j\ge2),\qquad
m\le\ell+\sum_{j\ge2}v_j\le w_1,\qquad \ell\ge0.
$$

These conditions also suffice. Complete the raw coupling with the product of the residual marginals divided by their common total mass if positive, and reject that additional component. The cost per unit of first-height incidence is $c_\beta(L,L)$ for the self-pair (capacity $w_1$), or $2c_\beta(L,X_j)$ for a cross-pair (capacity $w_j$). Form the probability law of costs using these capacities, let $Q_c$ be its increasing quantile, and let $n_-$ be the total capacity of negative costs. Filling the cheapest available capacity first, allowing fractional use at the cutoff cost, gives the exact population minimum

$$
\int_0^t Q_c(u)\,du,\qquad t=\min(w_1,\max(m,n_-)).
$$

In particular, additional retention can lower the score when negative-cost capacity exceeds the incidence floor. Here $L>2\sqrt{AB}$, so $f_\tau$ decreases and $g_\tau$ increases on $[L,\infty)$ at every admissible scale. The highest cross-pair partners are therefore cheapest, and the self-pair is inserted according to its own cost.

**Finite capacity example (NUM / ARGUED).** At fixed lower and higher bandwidths $2,8$, take three synthetic squared heights $(20,45,5000)$ and switching imbalance $11/20$. The same formula with marginal weights $(4,3,1)/8$ gives exact worst score $89095395/3857702464$ at first-height incidence $1/4$. Changing the weights to $(4,1,3)/8$ with the same floor $1/4$ gives worst score $-14526495/3857702464$ at incidence $3/8$. The same floor permits two different optimal retention levels.

**Full-spectrum tail certificate (NUM / ARGUED).** Use the numerical inputs $14.134725142\pm3\times10^{-9}$ for the first positive ordinate and $X_2>441$ for the next distinct squared height, with squared endpoints $L_-,L_+$ for the first. Both routes satisfy the condition for pairs omitting the first height to have positive cost. Put $r_0=(B-A)L_-/[(A+B)L_-+4AB]$ and $\delta_0=(\beta-r_0)/L_->0$. Using $f_\tau\ge r_0d_\tau$, the cross-pair cost per unit of incidence is at least $(A+B)H(x)$, where

$$
H(x)=\min_{1/2\le\tau\le2}
\tau\left(\frac{\beta+r_0}{x+2B}-\delta_0\right).
$$

The measure $\eta$ of retained first-height incidence indexed by the higher input satisfies $\eta([L,\infty))\ge m$ and $\eta((Y,\infty))\le\Pr(X>Y)$ for $Y>L$. By $1/X\le2/(X+Y)$ on that tail and $\mu_1\ge1$, we have $\Pr(X>Y)/m\le4L_+ M_Y$ with $M_Y=\sum_j\mu_j/(X_j+Y)$. The Hadamard–Stieltjes representation of §12.4.2 gives the normalized resolvent $\mathbb E_w[q_Y(X)]=M_Y/C$. For $R>1/2$ and $z=1/2+R$ the paired product and Euler product give

$$
\begin{aligned}
M_{R^2}&=\frac{\xi'(z)}{2R\xi(z)}\\
&=\frac1{2R}\left(\frac1z+\frac1{z-1}
+\frac{\psi(z/2)-\log\pi}{2}
-\int e^{-zu}\,d\nu(u)\right),\\
\nu&=\sum_{n\ge2}\Lambda(n)\delta_{\log n}.
\end{aligned}
$$

The prime-power measure is positive. Dropping its negatively signed integral and using $\psi(z/2)\le\log(z/2)$ bounds the resolvent above. The limit at $z=1$ gives $M_{1/4}=1+(\gamma_E-\log(4\pi))/2$, with $C\le(1+1/(4L_-))M_{1/4}<1/40$, hence $m>1/10$. [Full-spectrum Stieltjes representation](ch12-shared-arithmetic-clock.md#sec-ou-ch12-hadamard-endpoint-and-haar-sharpening) · [Frozen normalized logarithmic derivative zero sum, given zero data and nonvanishing](lean:D5/S3/Zeros/Resolvent/XiNormalizedResolvent.xi_reading_normalized_resolvent_hasSum)

For increasing radii $R_i$ take $H_i=H(R_i^2)$ with final level $H_{N+1}=-2\delta_0$. This decreasing staircase bounds $H$ below. The self-pair cost is bounded separately by the response at $\tau=1/2$, which exceeds the first step times $A+B$. With $H_1>0$, integration gives the lower bound on the target population score

$$
m(A+B)\left[H_1-\sum_{i=1}^N(H_i-H_{i+1})4L_+M_{R_i^2}\right].
$$

The negative tail term accounts for all retained incidence, so retention may exceed the floor. Using radii starting at $1100$, increasing by a factor of $21/20$ rounded up, through $40000$, and rational logarithm enclosures gives $S<-1.31\times10^{-8}$ on the direct arc and $S>1.15\times10^{-7}$ on the broken arc, a population gap exceeding $1.28\times10^{-7}$. The cut $5\times10^{-8}$ survives absolute errors up to $3\times10^{-8}$ in each discordance rate. The pairwise sign guarantee has an imbalance ceiling below $0.32101153$ at every reference bandwidth (the calculated upper bound is approximately $0.321011506828$). Population separation thus uses the full spectral marginal capacities, and the sharp population imbalance threshold remains undetermined. The numerical enclosures use the stated zero data as inputs, and the errors concern population probability reports. Independent identically distributed attempts would additionally permit concentration bounds for the signed discordance outcome in $[-1,1]$. [Quantile argument, finite coupling and rational tail certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300932711)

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

## Recovering the folded relative-phase law from an unordered cosine pair {#ou-shared-origin-cosine-pair-inversion}

`MODEL / ARGUED` Two coherent arms report the unordered pair $\{x,y\}=\{\cos U,\cos(U+X)\}$ from the same trial, where the common origin $U$ is uniform modulo $2\pi$ conditional on the relative phase $X$. Either channel alone has the arcsine law $m$. Together the reports give two unordered candidate roots

$$
xy\pm\sqrt{(1-x^2)(1-y^2)}.
$$

These are $\cos X$ and $\cos(2U+X)$. The second has law $m$ and is independent of the first. If $\nu$ is the law of $\cos X$, a uniformly chosen root, counted with multiplicity, has law $M=(\nu+m)/2$. Thus $\nu=2M-m$. This identifies the folded phase law. Reflection $X\mapsto-X$ gives the same observation law.

Given the roots $a,b$, the squares of the sum and difference are $(x+y)^2=(1+a)(1+b)$ and $(x-y)^2=(1-a)(1-b)$. The shift $U\mapsto U+\pi$ makes the sign of a nonzero sum fair. When the sum is zero, the absolute difference already determines the report. Randomized maps therefore recover the law of either unordered pair from the other. Contraction of total variation under sampling gives the bounds for the two observation laws $P_1,P_2$

$$
\tfrac12 d_{\rm TV}(\nu_1,\nu_2)\le d_{\rm TV}(P_1,P_2)\le d_{\rm TV}(\nu_1,\nu_2).
$$

The lower bound is attained by the two conditional arcsine laws on the negative and positive halves. Mixed-sign root pairs have the same law and mass $1/2$, while same-sign pairs have disjoint supports. If both folded laws are supported on a known countable set, the auxiliary root almost surely lies outside the set. Selecting the root in the set attains the upper bound. An instrument that reads two oriented vectors directly can also recover their short-arc distance under an arbitrary shared origin. [Short-arc readings with a shared origin](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

**Finite spectral gaps on the actual boundary.** Use the actual-boundary speeds, waiting time and frame, with $J=\arcsin(10^{-4})$. Relative to a coherent bypass, the transport angle $\vartheta$ is $-J$ on $\Gamma_1$ and zero on $\Gamma_2$. Use the three simple positive zeros below height $26$. By [@thm-ou-ch03-imported-rh] they have the form $1/2+i\gamma_j$. On each arm normalize the weights $4/(4+d^2)$ over the nine ordered gaps $d=\gamma_i-\gamma_j$, including zero gaps. Write $D_1,D_2$ for the arm gaps and allow each route any coupling. Use $X=\vartheta+(J/100)(D_1-D_2)$ and require $U$ to be uniform conditional on the route and both gaps. The first three ordinates have diameter at most $10.876135$, so the magnitude of the added phase is below $\beta J$ for $\beta=136/625$. The two ranges of $|X|$ are $[(1-\beta)J,(1+\beta)J]$ and $[0,\beta J]$, both below $\pi$. The two folded laws have disjoint finite supports, so an exact paired reading identifies the route almost surely. [Two clocks and the transport angle](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration) · [Zero count](appendix-a-window-cutoffs-and-path-memory.md#ou-app-two-axis-weight-recovery)

`NUM` Allow arbitrary additive error of at most $J/100$ in each normalized cosine reading. Choose $\Gamma_1$ when the reported absolute difference exceeds $(\beta+2/100)J=(297/1250)J$. The true difference on $\Gamma_2$ is below $\beta J$. On $\Gamma_1$ it is $2|\sin(X/2)\sin(U+X/2)|$, and the reported difference can shrink by at most $2J/100$. For $r_*=(\beta+4/100)J/[2\sin((1-\beta)J/2)]$, the threshold is crossed on $\Gamma_1$ with probability at least $1-2\arcsin(r_*)/\pi>78.6\%$. With equal priors, the single-trial success probability exceeds $89.3\%$. The error bound applies to the two reported cosines, and the common phase still follows the specified uniform law. [Inversion, sharp bounds and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7329986058)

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
B&=A^{-1},\\
K_t&=B\operatorname{diag}(t,1,1,1,1,1)B^{\mathsf T},\\
F&=K_t c,\\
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

## One Hopf vector and a delayed sign {#ou-hopf-delayed-sign}

For a sign triple $s$ let $u_s=(1+s_1i+s_2j+s_3k)/2$. Use the same unknown bilateral gate $H(q)=u_\alpha q\bar u_\beta$ twice from a known Clifford preparation $q=w+xi+yj+zk$ with $w^2+x^2=y^2+z^2=1/2$. Record $Y=h(Hq)$ and the sign of $F=i\cdot h(H^2q)$, where $h(r)=ri\bar r$. Allow independent adversarial errors strictly below a common radius in Euclidean vector norm and absolute scalar value before taking the sign. The trajectory is exact. The largest achievable radius for distinguishing all 64 gates is $1/\sqrt{18}$.

Let $A,B,Q$ denote conjugation by $u_\alpha,u_\beta,q$. Since $u_s^3=-1$, we have $H^3=I$, $Y=AQB^{-1}i$ and $F=(Ai)\cdot Q(Bi)$. For $\beta=(l,m,n)$ the pair $(B^{-1}i,Bi)$ is $(mk,nj)$ if $lmn=1$ and $(-nj,-mk)$ otherwise. Replace $\beta$ by $(-l,m,-n)$ or $(-l,-m,n)$ respectively. This pairs gates with identical first readings for every preparation and opposite second scalars. Thus even repeated fresh first readings require an extra bit.

The eight rotations $A$ realize both nonidentity cyclic shifts with all four sign patterns of product one per shift. This follows from the same images of $i$ and cyclic symmetry. Both signs of each input column occur, so the 32 pair labels are the two shifts of $Qj,Qk$ with all eight signs. Let $D$ be their minimum distance, counting coincidences as zero. A single bit must distinguish the mates, so even with an ideal bit a midpoint limits the radius to $D/2$. For the delayed sign the radius is exactly $\min(D/2,\min|F|)$ by nearest-label decoding and the possibility of a zero scalar at the sign boundary.

Since $Q_{ii}=0$, the last two components of both columns lie on a common line perpendicular to $Qi$. Up to exchanges the magnitudes are
$$
X=(s,ca,cb),\quad Z=(c,sa,sb),\quad s^2+c^2=a^2+b^2=1,\quad 0\le s\le c,\quad 0\le b\le a.
$$
Thus $\min|F|=sb$. Compare a single sign change, aligned columns and distinct shifts of the first column to obtain
$$
D/2\le\min\{sb,(c-s)/\sqrt2,\sqrt{3-(s+ca+cb)^2}/2\}.
$$

If $D/2\ge1/\sqrt{18}$, then $1/3\le s<11/21$, $b\ge1/(\sqrt{18}s)$ and $s+c(a+b)\le5/3$. The sum is smallest at the lower bound on $b$ by monotonicity. There the reverse inequality follows by squaring positive sides twice from
$$
P(s)=(1-s^2)^2(18s^2-1)-[2s^2(8-15s+9s^2)]^2\ge0.
$$
Substitute $s=(1+11t)/(3+21t)$ for $t\ge0$. The polynomial $(3+21t)^8P(s)$ has zero constant and all other coefficients positive by expansion. Thus equality forces $s=1/3$, $a=b=1/\sqrt2$. A rotation attaining both bounds is
$$
Q=\frac13\begin{pmatrix}0&1&2\sqrt2\\-3/\sqrt2&2&-1/\sqrt2\\-3/\sqrt2&-2&1/\sqrt2\end{pmatrix}.
$$
Its orthonormal columns have positive orientation. The largest dot product between distinct labels is $8/9$ by enumeration in the replay. The required $c=2\sqrt2/3$ excludes rational preparations, but rational rotations of each circle from $(1/2,1/2)$ are dense and the radius is continuous.

### Drift between readings {#ou-hopf-delayed-drift}

After the first reading let the intermediate attitude undergo an arbitrary rotation of principal angle at most $\theta$, before the second application of the gate. The first reading is unchanged. The second Hopf vector can move anywhere in its spherical cap of radius $\theta$, since conjugation by the final rotation preserves the angle budget. Its least angular distance to the sign equator over the gates before drift is $\arcsin(sb)$. Hence a fixed preparation has common strict radius
$$
\min\{D/2,\sin((\arcsin(sb)-\theta)_+)\}.
$$
Indeed the closest mates can both reach the equator once the margin is exhausted. Since $sb\le1/2$, no positive radius survives $\theta\ge\pi/6$.

Set $s=\sin(\pi/4-t)$, $c=\cos(\pi/4-t)$ for $0\le t\le\pi/4$ and define
$$
L(t)=\arcsin(s/\sqrt2)-t,\qquad t_0=\pi/4-\arctan((1+1/\sqrt2)/2).
$$
For $L(t_0)\le\theta<\pi/6$ the sharp radius is $\sin t$ at the unique solution of $L(t)=\theta$. Indeed the aligned columns bound the radius by $(c-s)/\sqrt2=\sin t$, increasing in $t$, and $b\le1/\sqrt2$ gives a decreasing scalar bound meeting it there.

Take $Qj=(s,c/\sqrt2,-c/\sqrt2)$, $Qk=(c,-s/\sqrt2,s/\sqrt2)$ and $Qi=Qj\times Qk$. Within one shift of one column the half-distance is at least $s/\sqrt2$. Between shifts of a single column the smallest half-distances are $(s-c/\sqrt2)/\sqrt2$ and $(c-s/\sqrt2)/\sqrt2$, both at least $\sin t$ since $s/c\ge(1+1/\sqrt2)/2$. Across columns the largest dot products for equal and different shifts are $2sc$ and $1/\sqrt2+sc/2$ respectively. The latter is no larger since $sc\ge\sqrt2/3$. Thus the aligned bound is attained, as is the scalar bound.

### A one-variable test for intermediate drift {#ou-hopf-delayed-intermediate}

For $0\le\theta<\pi/6$ test a proposed positive radius $\rho\le1/\sqrt{18}$. Put $u=\sin(\theta+\arcsin\rho)$ and $H_0=1-2\rho^2$. Vary only $0<s\le1/\sqrt2$ with $c=\sqrt{1-s^2}$ and $2sc\le H_0$. Form the interval
$$
u/s\le b\le1/\sqrt2,\qquad s+c(a+b)\le\sqrt{3-4\rho^2},\qquad a=\sqrt{1-b^2}.
$$
The radius is attainable exactly when for some such $s$ the interval is nonempty and at least one endpoint satisfies
$$
c^2a+s^2b+scab\le H_0.
$$

Indeed take $Qj=(s,ca,-cb)$ and $Qk=(c,-sa,sb)$ with the oriented completion. Every allowed magnitude pattern is realized. The sign margin gives the lower endpoint and covers all single-coordinate flips. The sum bound controls both within-column shifts since $s+c(a+b)\ge c+s(a+b)$, and $a+b$ increases with $b$. For different columns the aligned dot product is at most $2sc$ and the larger of the two shifted maxima is the displayed left side since $(c^2-s^2)(a-b)\ge0$. Both maxima are realized by matching signs. That left side is concave in $b$ since both $a$ and $ba$ are concave. Its minimum on the interval occurs at an endpoint.

At $\sin\theta=1/5$ the replay certifies $0.13912845<\rho_{\max}<0.13912846$. The lower witness uses $(s,b)=(0.601851029825,0.555573289611)$. For the upper exclusion bisect $[0,0.71]$. On each subinterval $[l,h]$ use $b\ge u/h$, $c\ge\sqrt{1-h^2}$ in the sum test and $c-s\le\sqrt{1-l^2}-l$ in the aligned test. Outward rational square-root bounds suffice to exclude every interval.

### At most 40 candidate abscissae {#ou-hopf-delayed-finite}

Reject $u>1/2$ immediately. Otherwise set $L=\sqrt{3-4\rho^2}$, $h=\sqrt2-1$ and use
$$
(s,c)=\frac{(2x,1-x^2)}{1+x^2},\qquad (b,a)=\frac{(2y,1-y^2)}{1+y^2},\qquad 0\le x,y\le h.
$$
Clear the positive denominators of the following four boundary expressions, in order, using factors $1$, $J$, $J$, $J^2$ with $J=(1+x^2)(1+y^2)$
$$
y-h,\qquad sb-u,\qquad s+c(a+b)-L,\qquad c^2a+s^2b+scab-H_0.
$$
Take the six pairwise resultants in $y$. At every real root $x$ in range apply the original endpoint test including the aligned constraint. This is sufficient. If feasible, minimize $x$ on the compact feasible set. Both parameters are positive. At least two displayed expressions vanish there. Otherwise one can first move $y$ slightly to make all four constraints strict. For the sum constraint decrease $y$, for the scalar constraint increase it, and for the last constraint use strict concavity in $b$ to move downhill. At the upper endpoint decrease $y$. Now decrease $x$ slightly, which relaxes the aligned constraint and contradicts minimality.

The bidegrees are bounded by $(0,1),(2,2),(2,2),(4,4)$, giving degree sum at most $2+2+4+8+16+16=48$. In lexicographic pair order, direct symbolic expansion gives degrees at most $2,2,4,8,14,16$. Divide the fifth and sixth resultants by $x^2$ and $(1-x^2)^2$ respectively. The replay verifies exact polynomial division. Neither factor vanishes for $0<x\le h$, leaving degree sum at most $40$. The first three resultants are nonzero by evaluation at $x=0$ since $L>\sqrt2$ and $H_0>1/\sqrt2$. For the two other pairs involving the scalar condition use $x=1$, where $b=u$ excludes both denominator zeros and $b=H_0$ since $u\le1/2<H_0$. The sum condition there reduces to a nonzero multiple of $1+y^2$. For the last pair use $x=0$. The cleared sum excludes $y=\pm i$, and a common root would give $a=H_0$, $b=L-H_0$, impossible since $H_0^2+(L-H_0)^2\ge(8/9)^2+(2/3)^2>1$.

### An aligned optimum below the drift transition {#ou-hopf-delayed-aligned}

For $4/5\le r\le(1+1/\sqrt2)/2$ define
$$
c_r=(1+r^2)^{-1/2},\quad s_r=rc_r,\quad k=\sqrt{1+4r+r^2}-r,\quad
b_r=(k-\sqrt{2-k^2})/2,\quad u_r=s_rb_r,
$$
$$
\rho_r=(c_r-s_r)/\sqrt2,\qquad \theta_r=\arcsin u_r-\arcsin\rho_r .
$$
The sharp radius at $\theta_r$ is $\rho_r$. The angle increases strictly since $k$ increases from $7/5$ to $\sqrt2$, so $b_r$ increases from $3/5$ to $1/\sqrt2$. This covers approximately $15.673^\circ$ through $22.809^\circ$ and meets the large-drift formula at its upper endpoint.

The proposed parameters saturate the scalar, aligned and sum tests. For the shifted cross term put $p=s_rc_r\ge20/41$. Cauchy–Schwarz bounds it by $\sqrt{1-2p^2}+p/2\le2p$ since $17p^2\ge4$.

For a better radius the aligned and scalar bounds require $\sqrt2u_r\le s\le s_r$ and $b\ge u_r/s$. The smallest sum at fixed $s$ is $f(s)=s+c(a+b)$ evaluated at $b=u_r/s$. On this interval $b\ge3/5$, $a\le4/5$. Direct differentiation gives
$$
f''(s)=-\frac{a+b}{c^3}+\frac{2b}{c}(1-b/a)
+\frac{c}{s^2}\left(2b(1-b/a)-b^2/a^3\right)<0.
$$
Indeed $2b(1-b/a)\le1/2$ and $b^2/a^3\ge45/64$. Thus the minimum is at an endpoint.

At the right endpoint $f(s_r)=\sqrt{3-4\rho_r^2}$. At the left endpoint $z=\sqrt2u_r$ the value is $g(z)$ for $g(x)=x+\sqrt{2-2x^2}$. If $z\ge1/\sqrt3$, monotonicity gives $g(z)\ge g(s_r)\ge f(s_r)$. Otherwise $z\ge12\sqrt2/(5\sqrt{41})>0.53$ and $r<5/6$ since $\sqrt2u_{5/6}>1/\sqrt3$. Thus $g(z)\ge g(0.53)>\sqrt{181/61}\ge f(s_r)$, using the right endpoint formula at $r=5/6$. A larger radius would require a sum strictly below both endpoint values, which is impossible.

The same optimum extends down to $r=3/4$, or approximately $11.228^\circ$. On $3/4\le r\le4/5$ one has $11/20<b_r\le3/5$. For the shifted cross term divide by $s_rc_r$. The required inequality is
$$
a/r+rb+ab\le2.
$$
For fixed $b=b_r$ the expression decreases with the ratio because $b<a/r^2$. At ratio $3/4$ it is concave in $b$ with derivative $1/10$ at $b=3/5$, so its maximum on this interval is $599/300<2$.

For the obstruction, $b=u_r/s\ge b_r>11/20$ gives $b^2/a^3>1/2$, so the same curvature proof applies. Write $z_r=\sqrt2u_r$ and $J(r)=\sqrt{1+4r/(1+r^2)}=f(s_r)$. The left endpoint lies on the increasing part of $g$ since $z_{4/5}<1/\sqrt3$. Both $z_r$ and $J(r)$ increase. Split at $r=77/100$ and use
$$
g(z_{3/4})>1.717>J(77/100),\qquad
g(z_{77/100})>1.722>J(4/5).
$$
These inequalities give the same endpoint contradiction.

### Symmetric preparation at small drift {#ou-hopf-delayed-symmetric}

For $1/3\le z\le0.41$ put
$$
w=\sqrt{1-z^2},\quad R=w/2-z/\sqrt2,\quad \theta=\arcsin(z/\sqrt2)-\arcsin R.
$$
The angle increases from zero to about $7.290^\circ$. The sharp radius is $R$. Take $s=z$ and $a=b=1/\sqrt2$. The scalar and sum bounds are equalities. The aligned bound holds since $(w-z)/\sqrt2\ge R$. The shifted cross slack $1-2R^2-1/\sqrt2-zw/2$ is positive at $1/3$ and increasing, with derivative $(\sqrt2-1/2)(1-2z^2)/w-z>0$.

A better radius requires $sb>z/\sqrt2$, hence $s>z$. For $s-z\le0.01$ minimize the column sum at $b=z/(\sqrt2s)$. Its derivative in $s$ with $z$ fixed is
$$
1-(s/c)(a+b)-(c/s)b(1-b/a)>0,
$$
since $s/c<0.47$, $c/s<3$, $b\ge1/(1.03\sqrt2)$ and $b/a>0.93$. Thus even this minimum exceeds $z+\sqrt2w$, contradicting the sum bound.

For the rest the replay visits 20929 nodes by bisecting a longest side of the enclosing box for $(z,s,b)$ on a grid of step $10^{-9}$. It discards boxes covered by the derivative argument or outside the parameter range, then tests the scalar, aligned, shifted cross and sum inequalities. Each positive product on a lower bound uses lower endpoints, with square roots rounded down by integer square root. Upper bounds round in the other direction. For $1-2R^2$ use the lower bound on $R$ at the largest $z$. All leaves are excluded before the grid limit.

### The two interior transitions {#ou-hopf-delayed-transitions}

Use the aligned parameter $r$ and radius $\rho_r$ above. Take the interval ending at $r=3/4$ and starting where $z=0.41$, with
$$
z=(\sqrt{3-4\rho_r^2}-2\sqrt2\rho_r)/3,\quad
B=z/(\sqrt2s_r),\quad K=b_r,\quad
G(r,b)=a/r+rb+ab-2 .
$$
Thus the symmetric formula at $z$ gives this same radius. Here $0.71<r\le0.75$, $0.41\le z<0.437$. Let $r_1,r_2$ be the respective zeros of $G(r,B)$ and $G(r,K)$. The largest possible scalar margin $sb$ subject to vector radius at least $\rho_r$ is
$$
U(r)=s_r\begin{cases}
B&r\le r_1,\\
b\text{ with }G(r,b)=0,\ B\le b\le K&r_1<r<r_2,\\
K&r\ge r_2 .
\end{cases}
$$

The symmetric choice attains $s_rB$ by the same slack estimates through $z=0.437$. Any improvement needs $sb>z/\sqrt2$. For $s\le0.55$ repeat the symmetric exclusion on $0.41\le z\le0.437$. The near-endpoint derivative stays positive with $s/c<0.51$, and the replay checks the remaining boxes in 19541 nodes. Thus $0.55<s\le s_r\le0.60$ by the aligned test. Here $0.48<b<0.56$. The lower bound follows from the scalar requirement. At $b=0.56$ the column sum exceeds $\sqrt{73/25}$ at both ends of the interval in $s$, hence everywhere by concavity. This exceeds or equals the allowed sum.

Increase $s$ to $s_r$ at fixed $sb$. Throughout this move $0.48<b<0.56$, $0.65<s/c\le0.75$. The column sum decreases by the derivative above since $1-0.65(1.35)-(4/3)0.48(0.32)<0$. The shifted cross term decreases too. Its partial derivative in $s$ is $-2s(a-b)+(1-2s^2)ab/c<0$ by $a>0.828$, $c\ge0.8$. Its partial derivative in $b$ has the sign of $G_b(s/c,b)>0$. Thus at the endpoint the two remaining tests are exactly $b\le K$ and $G(r,b)\le0$.

For $0.65\le t\le0.75$ and $0.48\le b\le0.56$ direct bounds give
$$
0<G_b(t,b)=t-b/(ta)+a-b^2/a<0.65,\qquad G_t(t,b)=b-a/t^2<-0.9.
$$
Both $B,K$ are in this strip. Differentiating the symmetric radius gives $0<z'<0.75$ since $|\rho_r'|<0.68$ and $1/\sqrt2+z/(2\sqrt{1-z^2})>0.92$. Thus $B'<0.75/(\sqrt2\cdot0.578)<1$. Also $0<K'=k'a/(a-K)<1$ at $b=K$ since $0<k'<0.31$ and $K<0.56$. Hence both boundary functions decrease strictly. Exact substitution brackets their zeros by
$$
0.7173737202<r_1<0.7173737203,\qquad
0.7302856254<r_2<0.7302856255 .
$$

Before the first zero no larger margin is possible. Between zeros the increasing function of $b$ crosses zero between $B$ and $K$. After the second zero $K$ is feasible and exceeds $B$ since $K>0.535$ and $B<0.437/(\sqrt2\cdot0.589)<0.525$. This proves the formula. The optimal radius is $\rho_r$ at $\theta=\arcsin U(r)-\arcsin\rho_r$. Indeed $U$ is continuous and increasing by the derivative signs, and increasing the radius requires a larger scalar margin while tightening the vector constraint. The transitions occur near $7.6774^\circ$ and $9.5735^\circ$.

### Multiplicity at the two interior transitions {#ou-hopf-delayed-multiplicity}

At $r_1$ there are exactly two optimal sorted pairs $(s,b)$, namely $(z,1/\sqrt2)$ and $(s_r,B)$. At $r_2$ only $(s_r,K)$ is optimal. Indeed any optimal preparation must have $sb=U(r)$ by the scalar bound and maximality of the margin. For $s\le0.55$ the box exclusions use strict violations, hence also apply at equality. The near-endpoint derivative excludes every $s>z$ there. At $s=z$ one needs $b=1/\sqrt2$, possible only at the first transition because $K>B$ at the second.

For $s>0.55$ the shift to $s_r$ at fixed margin strictly decreases the shifted cross term whenever $s<s_r$. At both transitions the endpoint already satisfies $G=0$, so any such move would have started with a violation. This leaves only the stated endpoint preparations.

In fixed coordinates the column with smaller first magnitude can be chosen in two ways. Choose both first signs and the signs of the other two entries in that column independently. Its last two magnitudes admit two orders if $a>b$, one if $a=b$. The other column's last two entries are then forced by collinearity and orthogonality, and the cross product fixes the remaining column. Since all magnitudes are positive and $s<c$, these choices are distinct. The symmetric count is $2\cdot2^4=32$ and the asymmetric count is $2\cdot2^4\cdot2=64$. Thus there are $32+64=96$ rotations at the first transition and $64$ at the second, with $192$ and $128$ unit quaternion lifts respectively.

### Optimal preparations and the forced jump {#ou-hopf-delayed-jump}

Write $\theta_1,\theta_2$ for the two interior transitions and $\theta_3=L(t_0)$ for the start of the large-drift formula. For $0\le\theta<\pi/6$ the fixed-coordinate rotation count is
$$
N(\theta)=\begin{cases}
32&0\le\theta<\theta_1,\\
96&\theta=\theta_1,\\
64&\theta_1<\theta<\theta_3,\\
32&\theta_3\le\theta<\pi/6.
\end{cases}
$$
Indeed the symmetric exclusion also rules out ties for $s>z$ in its range. On the interior branches the fixed-margin move strictly decreases both the column sum and the shifted cross term. At least one binds at the asymmetric endpoint, so no other asymmetric optimum occurs. Before the first transition the shifted test already fails at that endpoint for margin $s_rB$. For $r\ge3/4$ on the aligned branch, strict concavity excludes all interior ties. The left endpoint comparison is strict unless the two endpoints coincide, since $g$ decreases strictly beyond its maximum. At the right endpoint the sum constraint forces $b=b_r$. Finally the two opposing large-drift bounds force both their intersection and $b=1/\sqrt2$. This proves the count by the preceding sign enumeration.

At $r_1$ set $\delta=\arcsin s_r-\arcsin z$ and $\epsilon=\pi/4-\arcsin B$. The least principal rotation angle between the two sets of limiting optimizers is
$$
2\arccos\big(\cos(\delta/2)\cos(\epsilon/2)\big)\approx18.5814^\circ.
$$
Indeed write the first row and column tails as unit vectors $v,u$ in the plane. With $J$ the positive quarter turn the remaining block is $-(Ju)(Jv)^T$ by orientation. For two rotations the relative trace is therefore $p+q+pq$ where $p,q$ are the respective row and column inner products. It is increasing in each, and matching sorted magnitudes and signs attains their maxima $\cos\delta,\cos\epsilon$ simultaneously. The trace formula gives the angle. Hence no continuous selection of optimal attitudes crosses the first transition. At the second the two parameter formulas meet, so keeping the signs fixed gives a continuous selection.

### Cost of continuous calibration {#ou-hopf-delayed-continuous}

On $[0,\theta_2]$ let $P$ be the pointwise optimal radius and $S$ the radius along the continued symmetric formula with fixed signs. Among continuous calibrated rotations with achieved radius $A$, one has
$$
\min_Q\max_\theta(P-A)=P(\theta_2)-S(\theta_2)\in(0.010023,0.010025).
$$
The symmetric path attains this. Up to $\theta_1$ the loss vanishes. Afterwards $U'>1$ since $b'=-G_r/G_b>0.9/0.65$, $s_r>0.578$ and $s_r'>0.512$. Thus $|dP/d\theta|<0.68/(1+0.68)<0.41$ by differentiating the angle. Meanwhile $|dS/d\theta|>0.5$ since $|R'|>0.92$, $(\arcsin(z/\sqrt2))'<0.75$ and $1/\sqrt{1-R^2}<1.02$ there. Both radii decrease. Comparing sines of the angles at the two rational bounds for $r_2$ brackets the terminal symmetric parameter in $(0.433554,0.433555)$, giving the displayed bounds.

For necessity suppose the loss never exceeds $0.0101$. The sorted parameter $s$ is continuous even at a change of column order. It starts below $1/2$ and cannot equal $1/2$. Here are reproducible details of the exclusion. Require vector radius at least $P-0.0101$ and scalar margin at least $U-0.0105$, using $U=\sin(\theta+\arcsin P)$ throughout since $0.0101/\sqrt{1-1/18}<0.0105$. Test three boxes with $0\le b\le0.708$.

* Initially use $0.5\le s\le0.708$ and $P=U=1/\sqrt{18}$.
* At $s=1/2$ before the switch use $1/3\le z\le0.414013$, $P=R$, $U=z/\sqrt2$.
* At $s=1/2$ afterwards use $0.717373\le r\le0.730286$, $P=\rho_r$ and the lower bound $U\ge0.414/\sqrt2+r-0.717374$ from the derivative and the bracket for $r_1$.

Bisect a longest side on the same integer grid, breaking ties in parameter, $s$, $b$ order. Use the right parameter endpoint for the lower radius and the left for the lower margin. Apply the earlier outward product tests for the scalar, aligned, shifted and squared sum bounds, discarding also boxes wholly beyond the sorted range. All three boxes close in 279 nodes altogether. Hence at the terminal angle $s<1/2$. The restricted symmetric exclusion through $z=0.437$ already rules out any improvement over $S$ there for $s\le0.55$. This proves necessity.

### Across the full drift range {#ou-hopf-delayed-global}

For continuous calibrated rotations on $[0,\pi/6]$ the worst additive loss satisfies
$$
0.01612\le\inf_Q\max_\theta(P-A)\le0.01613 .
$$
Use $r$ as a clock by setting $P=\rho_r$ and $\theta=\arcsin U-\arcsin P$ with the corresponding optimal scalar margin on each branch. Extend the symmetric formula back to $r=0.605$ (negative angle) for interval bounds only. The angle increases and the radius decreases. For loss budget $d$ and $p=P-d>0$ test
$$
sb\ge\sin(\theta+\arcsin p),\quad 2sc\le1-2p^2,\quad
(s+c(a+b))^2\le3-4p^2,\quad c^2a+s^2b+scab\le1-2p^2 .
$$

Even with $d=0.01613$ at zero drift, the tests exclude $s\ge0.5135$. At $r=0.82$ the required scalar margin exceeds $0.5135/\sqrt2$. Thus every path within budget crosses $s=0.5135$ between these times. With $d=0.01612$ the tests exclude the entire crossing section. This proves the lower bound independently of how often the path changes direction.

For the upper bound linearly interpolate $(s,b)$ in $r$ with the following triples scaled by $10^{-8}$, replacing the final star by $b_{3/4}$ after scaling. Keep signs fixed, restrict to nonnegative angles and continue from $r=3/4$ along the exact aligned and large-drift optima up to their limiting rotation.

```
60500000 33333300 70710600
70000000 40000000 70710600
71300000 41600000 68000000
71700000 46000000 61200000
71800000 47000000 60100000
72081878 48000000 59497150
72215180 48500000 59230310
72339688 49000000 58963640
72455330 49500000 58697090
72562057 50000000 58430620
72659848 50500000 58164200
72748710 51000000 57897780
72828675 51500000 57631320
72899800 52000000 57364790
72962160 52500000 57098150
73015852 53000000 56831350
73089866 53500000 56564350
73159538 54000000 56297120
73200000 55000000 55800000
73300000 57000000 55100000
74000000 59000000 55100000
75000000 60000000 *
```

Here are details of the interval certificate. Use 128-bit Arb balls. On each clock interval use the left angle and right radius for exclusion, reversing the endpoints for sufficiency. Evaluate the intermediate root by 42 bisections of $[0.48,0.56]$ using the sign of $G$. The earlier transition brackets separate every evaluated grid endpoint. For exclusion bisect $b$ on $[0,0.708]$ until one inequality fails on each box, allowing depth 12 initially and 28 at the crossing. If undecided, bisect the outer variable, initially $s\in[0.5135,0.708]$ and at the crossing $r\in[0.605,0.82]$. For sufficiency enclose each interpolated coordinate by its endpoint hull and bisect the clock interval until all four inequalities hold throughout. Outer splits round the midpoint down on the $10^{-8}$ grid. The crossing and path calculations close in 79 and 15673 outer nodes respectively.
