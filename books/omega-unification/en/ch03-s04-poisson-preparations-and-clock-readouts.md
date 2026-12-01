# C.7 Poisson Preparations and Clock Readouts

Write $\gamma_n$ for the height of the $n$th positive zeta zero, counted with multiplicity. The starting point is the finite window around $\gamma_{11431}$ in [§3.4](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4). Here the preparation draws from the full spectrum of signed zero ordinates. At a chosen center it uses the normalized Poisson weights below. For several centers, first draw the center, then draw the signed ordinate conditional on it. Flavor probabilities and clock intensities are averaged over that same draw.

For geometric tests, compare [constant-speed timing and parallel transport](#ou-isotropic-speed-transport) with [observations of isotropic arc pairs](ch03-s04-s01-isotropic-arc-pair-observations.md). For the passage from frame transport to arithmetic readings, see [zero-spectrum readouts and prime smoothing](ch03-s04-s09-zero-readouts-and-prime-smoothing.md). For ordered transport and endpoint identification, see [spinor clocks and native gate readouts](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md). For prime readings under independent subdivision, see [composable smoothing windows](ch03-s04-s11-composable-smoothing-windows.md).

**How much of the full zero spectrum can a positive kernel assign to the chosen shell?** The classical Riemann Hypothesis [@thm-ou-ch03-imported-rh] puts every nontrivial zero on the critical line, at $1/2+i\gamma$ ([frozen Lean declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis)). Count each zero with its multiplicity. For $a>0$ and a real center $u$, pair the zeros of the completed function $\xi$ at heights $\gamma$ and $-\gamma$. Logarithmic differentiation of the paired Hadamard product gives the exact normalization
$$
 Z_a(u)=\sum_\gamma \frac{a}{a^2+(u-\gamma)^2}
       =\operatorname{Re}\frac{\xi'}{\xi}(1/2+a+iu).
$$
Take $u=\gamma_{11431}$. The central zero's fraction is $1/[aZ_a(u)]$. Its reciprocal is one plus the sum over the other zeros of $a^2/[a^2+(u-\gamma)^2]$, hence increases strictly with $a$. The two adjacent indexed zeros are separated from the center. Evaluating the logarithmic derivative by its zeta and gamma factors and bracketing the half-weight crossing gives $0.486195579875<a<0.486195579878$ at that crossing.

At widths $0.1$, $0.5$ and $1$, respectively, the central fractions are approximately $0.94825$, $0.48888$ and $0.26080$. The nineteen positive ordinates from $11422$ to $11440$ together carry $0.99716$, $0.96348$ and $0.92237$. The denominator includes both signs of every zero, including all heights outside the finite window. Thus a Poisson weighting of the arithmetic shell can favor its central label strongly, with a quantitative resolution cost. The center and the map from each label to a physical observable remain model inputs.

The Poisson weights give a test of one flavor reading. Center them at zero $11431$ and use the fixed local quark action with coefficients $(1486,5202,5069,6322)/2048$ of [Chapter 8](ch08-flavor-hierarchy-and-ckm.md). At each of the nineteen nearby positive zeros compute $P_j=|V_{ub}(\gamma_j)|^2$. Consider an incoherent preparation that uses the full-spectrum Poisson weights $w_j$. If $A=\sum_{\rm window}w_jP_j$ and $r=1-\sum_{\rm window}w_j$, then $A\le\langle |V_{ub}|^2\rangle\le A+r$. Only the probability bound $0\le P_j\le1$ is needed at all remaining signed ordinates.

At width $a=0.001$, the full average lies between $1.3900\times10^{-5}$ and $1.4201\times10^{-5}$. This entire interval is inside the squared flavor window $(0.003732\pm0.000055)^2$ of the model. At $a=0.5$ the contribution from the nineteen computed labels alone exceeds $1.4931\times10^{-5}$, above the upper edge. Thus broadening the same normalized arithmetic preparation can rule out this flavor reading regardless of how the unresolved labels are completed. The center, the local quark action and incoherent sampling are explicit physical choices.

Narrowing this preparation also changes the norm of the native clocks. Let $\omega_1=\theta_{724}-\theta_{244}$, $\omega_2=\theta_{804}-\theta_{244}$ and $v(t)=(1,e^{i\omega_1t},e^{i\omega_2t})^T$. Form $G=\sum_j w_jv(\gamma_j-u)v(\gamma_j-u)^\dagger$. For a unit vector $c$, the observable $c^\dagger Gc$ is the mean squared amplitude of its three clock components. The full signed-height sum uses the same Poisson weights. The contribution from the nineteen computed heights is a positive matrix $G_W$, and the rest lies between zero and $3rI$ as a quadratic form because $\|v(t)\|^2=3$.

At $a=0.001$, the smallest eigenvalue of $G$ lies between $1.80\times10^{-8}$ and $9.18\times10^{-7}$. At $a=0.5$ it exceeds $0.00208$. For the lower bounds it suffices to test the leading principal minors of $G_W-\lambda I$. The upper bound uses coefficients proportional to $(\omega_2-\omega_1,-\omega_2,\omega_1)$, which cancel the amplitude and its first derivative at the center. Thus at these two specified widths the preceding flavor test and the mean-square amplitude condition $c^\dagger Gc\ge 10^{-3}$ for every unit coefficient vector $c$ give opposite outcomes. The mean-square threshold is an illustrative independent requirement. The calculation concerns the shell clock Gram matrix; identifying a corresponding automorphic theta lift would additionally require a Weil kernel and the hypotheses of the Rallis formula.

How many of the four quark readings survive under the same preparation? Condition the centered Poisson weights on the $1278$ positive labels $10815$–$12092$. Average the four squared matrix entries and the signed Jarlskog invariant of the fixed action before reconstructing the three mixing sines and the phase. All four closed windows hold exactly for $0\le a\le a_*$, where $0.04249808655226<a_*<0.04249808655228$ and $a=0$ denotes the pure center. The first crossing is the lower edge $L=0.04183-0.000055$ of the second sine. Its sign is the sign of the weighted sum of $|V_{cb}|^2+L^2|V_{ub}|^2-L^2$. This sum with unnormalized weights decreases up to $a=0.05$. Bounding its positive and negative summands at opposite ends of each interval keeps it strictly negative at every larger width.

On $0\le a\le0.05$ the preceding clock trial vector gives a smallest eigenvalue below $0.000535$ for both the conditioned clock and the full-spectrum clock. Indeed the unnormalized weight $a^2/(a^2+d^2)$ at distance $d>0$ increases with width, the central weight is $1$, and every omitted clock vector has squared norm $3$. Thus no width can satisfy the four **catalogue-conditioned** flavor windows together with the illustrative mean-square clock amplitude floor $0.001$. The catalogue calculation uses the listed ordinates, while extending the clock bound to all signed heights uses normalization over the full Poisson spectrum. Conditioning the flavor measurement on the catalogue is a physical choice.

For the single transition $|V_{ub}|^2$, a full-spectrum preparation can meet both tests at $a=0.08$. Extend the fixed local shell action to all $8193$ positive zeros from $7335$ through $15527$. At every remaining signed height allow any unitary fixing the unit radial vector $p=(1,5,29)^T/\sqrt{867}$. Splitting the first and third coordinate vectors along $p$ and its orthogonal plane gives $|V_{ub}|\le (29+\sqrt{866\cdot26})/867$. The residual Poisson mass is below $0.000004294$. Even assigning every residual transition its radial upper bound leaves the full average between $1.40187\times10^{-5}$ and $1.42020\times10^{-5}$, inside the squared flavor window. The three leading principal minors of the computed clock matrix minus $0.001I$ are positive after normalization over the full Poisson spectrum. Every omitted contribution is positive semidefinite, so each unit coefficient vector has mean-square clock amplitude above the same threshold. This joint witness uses the single flavor observable, the wider range of the fixed action and radial preservation outside it.

Under the `MODEL` assumption that the same local action applies at all signed heights, the `CERT` interval bounds below cover the phase torus and the finite width intervals. [Poisson-width replay and interval bounds](https://github.com/the-omega-institute/trureturing-books/pull/4005#issuecomment-7263284418) What happens to the second sine if the fixed local action is used at every signed zero height? The two independent shell phases range over a torus. Enclosing the Schur response and the unitary exponential throughout this torus gives $|V_{cb}|<0.065$ and $|V_{ub}|<0.03$ uniformly. Put $L=0.04183-0.000055$ and $m_j=|V_{cb}|^2+L^2|V_{ub}|^2-L^2$ at each height. The full Poisson average of $m_j$ is strictly negative throughout $0.05\le a\le20$. Thus the second mixing sine falls below its window throughout that range, even when the first transition and the clock can pass together.

For the sign check, sum the positive and negative terms separately on the $1278$ indexed heights. An upper bound for every residual margin is $0.065^2+L^2\cdot0.03^2-L^2$. On a width interval, evaluate the positive part and the residual weight at its upper endpoint and the negative part at its lower endpoint, using the increasing unnormalized Poisson masses. The paired logarithmic derivative formula for critical-line zeros supplies the residual mass at each endpoint. Together with the small-width clock bound, this excludes a joint fit of all four readings and the $0.001$ clock floor for $0\le a\le20$. This conclusion assumes the same local action on the entire signed spectrum.

The convergence to the Haar mean is an `ARGUED` consequence of equidistribution and Abel summation. The numerical lower bound for that mean and the bounds for reflected pairs have `CERT` interval replays. [Haar lower sum and reflected-pair certificates](https://github.com/the-omega-institute/trureturing-books/pull/4005#issuecomment-7263285043)

Broadening the full-spectrum preparation indefinitely gives another flavor test. Keep the local action on both signs of the spectrum and fix the center $u$. At positive zero ordinates the two shell phases are jointly equidistributed. Indeed the map $(x_{244},x_{724},x_{804})\mapsto(x_{724}-x_{244},x_{804}-x_{244})$ sends the joint Haar law of the three arc coordinates onto Haar measure on the two-torus. [Zero-driven shell frequencies, §2.3](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-3) Write $h$ for the continuous torus function $|V_{ub}|^2$. With $N(T)$ counting positive heights, the unweighted sum of $h-\int h$ up to $T$ is $o(N(T))$. Integration by parts against the decreasing kernel $P_a(t)=a/(a^2+t^2)$ transfers this estimate to the normalized Poisson average as $a\to\infty$. On any fixed initial interval the contribution is $O(1/a)$, while the positive half of the normalization grows as $(\log a)/4$. Reflection preserves the Haar mean, and translating the kernel to $u$ changes each weight by a factor between $e^{-|u|/a}$ and $e^{|u|/a}$. The full normalized preparation therefore converges to $\int h$.

A lower sum on a $64\times64$ phase grid puts $\int h$ above $2.468\times10^{-5}$, exceeding the squared upper edge $0.003787^2$. To control each cell, differentiate the Schur response using its internal linear solve. The integral formula for the derivative of a unitary exponential bounds the variation of its transition amplitude by the norm of the differentiated Hermitian action. Subtract the resulting mean variation from the amplitude at the cell center, take its positive part, and square to bound the cell's mean probability from below. Thus all sufficiently large widths overshoot even this single flavor window. The averaging argument gives the limit. The reflected-pair estimate below supplies an explicit sufficient width.

A pointwise estimate gives a finite width by pairing the ordinates $t$ and $-t$. Write $h(\theta)=|V_{ub}(\theta)|^2$ for the fixed shell action, so these ordinates have responses $h(\theta)$ and $h(-\theta)$. Within each pair the Poisson weights have relative difference $\delta=2ut/(a^2+t^2+u^2)$, with $|\delta|\le |u|/\sqrt{a^2+u^2}$. For $|\delta|\le39/50$, the possible pair means lie between the two mixtures with weights $89/100$ and $11/100$ exchanged. An adaptive interval calculation starting on a $64\times64$ torus grid bounds both mixtures from below throughout every cell. It subtracts the Schur and unitary-exponential derivative bounds times the cell half-width from each central amplitude before taking the positive part and squaring. Both mixtures exceed $0.000014342>0.003787^2$ everywhere. The full normalized mean is a convex combination of these pair means. At $u=\gamma_{11431}$, every $a\ge |u|\sqrt{979}/39$ therefore overshoots the upper edge. This sufficient width is approximately $8897.08961$.

These width tests can be joined across the whole half-line. On the same torus, applying the derivative bound to each individual transition gives $h(\theta)=|V_{ub}(\theta)|^2>f_0=8.5\times10^{-6}$ uniformly. For each of the $8193$ positive heights numbered $7335$ through $15527$, put $d_j=\gamma_j-u$ and $k_j(a)=a^2/(a^2+d_j^2)$. Write $D(a)=\sum_{\gamma}k_\gamma(a)$ for the full signed normalization. On a cell $l\le a\le r$, positivity and monotonicity give
$$
\langle h\rangle_a\ \ge\ f_0+\frac{\sum_j k_j(l)[h(\theta_j)-f_0]}{D(r)} .
$$
The right-hand side exceeds $0.003787^2$ on the seven successive cells with endpoints $20$, $40$, $100$, $500$, $1500$, $4000$, $6000$ and $9000$. The final cell overlaps the reflected-pair bound for all larger widths.

Together with the small-width mean-square clock bound and the second-sine exclusion, this covers every $a\ge0$ at $u=\gamma_{11431}$. No centered Poisson width of this fixed full-spectrum action can reproduce all four quark windows while every unit clock coefficient vector satisfies $c^\dagger Gc\ge0.001$. The choice of shell action, the center, the incoherent readout and the illustrative mean-square requirement all enter this exclusion. A mechanism that changes any of them requires its own test.

The center choice, mixing rule and seven-pulse energy prescription below are `MODEL` inputs. The joint witness, minimum support and record counts, and classification of supports admitting at least one feasible inverse temperature are `CERT` results for those preparations. [Clock, record-count and Gibbs certificates](https://github.com/the-omega-institute/trureturing-books/pull/4005#issuecomment-7263285568) Does the exclusion persist if the preparation may use several centers? Use six centers with rational mixing probabilities. Center six separately normalized full-spectrum Poisson distributions at the ordinates of the positive zeros numbered $11431,11432,11831,11033,10889,11433$ and mix them with respective weights $(8108000,441263,288147,555044,183275,424271)/10^7$. Give every component the same nonzero width $a=10^{-5}$. In the resulting law, the total mass away from the six specified heights is below $2.82\times10^{-10}$. Use the fixed quark matrices on those six heights, and allow arbitrary unitary flavor matrices everywhere else. The full incoherent average then gives mixing sines within $10^{-7}$ of $0.22498614$, $0.04177712$ and $0.00374989$, and a phase within $0.00004$ of $1.14190$. All four ranges lie inside the book's windows.

Using the same weights and a common phase origin, the Gram contribution from just the six specified heights already has all three leading principal minors positive after subtracting $0.001I$. The full spectrum therefore gives $c^\dagger Gc>0.001$ for every unit coefficient vector $c$. This preparation passes both tests with a strictly positive width and a nonzero spectral tail. It introduces six controlled centers and their mixing probabilities. Their microscopic preparation remains a physical input.

How many of those six centers are necessary at $a=10^{-5}$ if their mixing probabilities may vary? Three suffice. Put weights $(613,361,26)/1000$ on $11431,11432,10889$, respectively. After bounding the full signed tail as above, the reconstructed sines lie within $10^{-7}$ of $0.22496424$, $0.04178407$ and $0.00374700$, and the phase lies within $0.00002$ of $1.14200$. The three-center Gram contribution alone again gives $c^\dagger Gc>0.001$ for every unit $c$.

For any one or two of the six allowed centers, choose a unit coefficient vector orthogonal to their clock vectors. At each chosen center its amplitude vanishes. The remaining probability mass for each separately normalized kernel is $1-1/[aZ_a(u)]$. Even allowing arbitrary mixing of the two kernels, three times the largest of these six residual masses is below $2.78\times10^{-9}$. Since every clock vector has squared norm $3$, this bounds the mean-square amplitude of the chosen direction. Thus three is the minimum number from this specific list at this width. The rational mixture supplies a preparation that attains that minimum.

If the mixing probabilities can be chosen afresh, how many equally weighted records suffice for the joint test? Keep exactly three distinct centers drawn from the same six at $a=10^{-5}$. The smallest possible record count is $35$. Its unique allocation is $20$ records at $11431$, $14$ at $11432$ and $1$ at $10889$. These weights pass all four flavor windows and the $0.001$ mean-square clock requirement, even allowing any unitary flavor action on the unresolved tail.

For each support and each positive integer allocation, enclose the five averaged flavor observables before reconstructing the phase. The known clock Gram contribution gives a lower matrix bound. Adding three times the remaining mass times the identity gives an upper bound, so a negative determinant after subtracting the required floor certifies a failing direction. Enumerating all $130900$ allocations with at most $35$ records leaves the stated allocation alone. The count measures equal preparation probabilities in this six-center design.

Can a single inverse temperature set the mixture weights? Keep the same six candidate centers and the common width $a=10^{-5}$. At each center let $p_i$ be the squared modulus of the mean forward transfer amplitude over the first seven pulses of the shell. Use the bare propagation clock energy $E_i=2-2\cos(\arccos\sqrt{p_i}/8)$. Give each center in a chosen support a weight proportional to $e^{-\beta E_i}$ before the Poisson spreading. This assumes equal prior occupations and retains one ground mode per active center.

Exactly two subsets of the six candidate centers meet all four flavor windows and the $0.001$ mean-square clock floor for at least one inverse temperature $\beta\ge0$. One consists of $11431,11432,11033,10889$; the other adds $11433$. Both pass throughout $44000\le\beta\le45000$, allowing arbitrary unitary flavor values on the unresolved tail. For the exclusions, order the active energies and rescale their gaps by the first positive gap $\Delta E$. With $x=e^{-\beta\Delta E}$, every resulting weight is proportional to a nonnegative real power of $x$. Interval bounds over $0\le x\le1$ either put a flavor reading outside its window or exhibit a clock direction with too small a mean-square amplitude. Thus imposing this thermal law raises the smallest allowed support from three to four. Selecting the active centers and populating only their ground modes remain preparation assumptions.

The following `CERT` enclosures test the `MODEL` choices of a detuned clock, an unresolved quark channel and common phase shifts using the same family of kernels on the signed spectrum. Each test specifies its own mixing weights. [Clock and flavor calculations](https://github.com/the-omega-institute/trureturing-books/pull/4025#issuecomment-7262927211)

All six centers can stay active if the seven-pulse preparation includes a small additional energy at one center. Add $\delta\ge0$ only to the ground energy at $11831$. For $0\le\delta\le0.0000504$, every $\beta\ge0$ still fails at least one requirement. At $\delta=0.0000506$ and $\beta=55300$, all six Gibbs weights are positive and the joint test passes. The first mixing sine lies between $0.22495508$ and $0.22495509$, narrowly above its lower edge. The other two sines and the phase also lie inside their windows, and the clock Gram contribution from the six heights alone satisfies the $0.001$ mean-square floor.

The exclusion covers both continuous parameters. Use $x=e^{-\beta(E_{11831}-E_{11431})}$ and bound the extra exponent $\delta/(E_{11831}-E_{11431})$ independently on each rectangle. The sign tests on the flavor readings and an upper Rayleigh bound for the weakest clock direction then apply throughout that rectangle. The infimum of offsets opening a feasible temperature thus lies between $0.0000504$ and $0.0000506$ in the model's clock energy units. The offset at the selected center is a separate model input.

Can a single coherent quark mixing matrix reproduce all five averaged observables? Denote the four averaged probabilities in the order $us,cb,ub,cd$ by $x,y,z,t$, and the averaged signed Jarlskog invariant by $J$. Put $A=(1-x-z)t$, $B=x(1-t-y)$ and $C=zy$. Orthogonality of the first two rows of a unitary matrix closes a triangle with squared sides $A,B,C$. Its signed area has magnitude $|J|/2$, so a single matrix requires $H=4AC-(B-A-C)^2-4J^2=0$. For every mixture of the six candidate Poisson centers at $a=10^{-5}$ satisfying the $0.001$ mean-square clock floor, the fixed shell action instead gives $H>3.18\times10^{-14}$. This additional test uses all five averaged observables, including the magnitude of the interference term left free when only its phase is read.

For the pure center matrices, expand $H$ as a homogeneous quartic in the six probabilities by using their sum as the unit constant. Each pure fourth-power coefficient vanishes. All mixed coefficients in the multinomial basis exceed $1.6540\times10^{-12}$. At each center a unit difference of the two phased clock components cancels there; its squared amplitude at the other five centers is below $0.116704668$. With the clock floor this bounds the largest preparation probability, and the mixed terms alone contribute above $4.21\times10^{-14}$. To restore the positive Poisson width, compute the fixed action at each center and at its nearest $32$ labels on either side. Bound the remaining signed-spectrum contribution with the full-spectrum Poisson denominator and unitarity. The induced change in $H$ is below $1.03\times10^{-14}$. Coherent interpretation of all five readings would therefore require changing the preparation or the action.

The loss of coherence also appears in a channel measurement. Let each unresolved zero apply its quark unitary to one half of a maximally entangled pair of three-state systems, and use the same unitary basis at every height. The output $\sigma$ is the normalized Choi state of the random unitary channel. If the clock satisfies the preceding mean-square floor, then $1-\operatorname{tr}\sigma^2>3.81\times10^{-9}$ for any of the six-center preparations at the specified width. For the $35$-record preparation alone the deficit is between $4.0782\times10^{-6}$ and $4.0820\times10^{-6}$.

For unitary matrices $U_i,U_j$ the squared overlap of their Choi vectors is $|\operatorname{tr}(U_i^\dagger U_j)/3|^2$. Every pair of distinct specified centers has an overlap deficit exceeding $4.45\times10^{-7}$. Summing just their positive contributions to the purity deficit gives the lower bound, using the preceding cap on the largest preparation probability. For the record preparation the center probabilities are explicit, and bounding the omitted pair mass gives the upper bound. An entangled probe and a common phase convention on the flavor basis are additional measurement assumptions.

`MODEL` Can two equal orthogonal displacements detect the sign of quark CP violation? Assume one coherent CKM matrix $V_{ij}=\langle u_i,d_j\rangle$, and suppose the laboratory can prepare coherent combinations of flavor projections and read an oriented three-state phase. Start at $p=u_i$. For distinct up labels $i,k$ and distinct down labels $j,l$, project $p$ onto $d_j$ and remove its $p$ component to obtain $X$. Project $p$ first onto $d_l$ and then onto $u_k$ to obtain $Y$. Normalize $X$ to $x$, subtract $x\Re\langle x,Y\rangle$ from $Y$ and normalize the remainder to $y$. Assume both normalizations are nonzero. The calibration makes $x,y$ orthogonal in the real metric, and both are complex orthogonal to $p$. Move an angle $a$ from $p$ along each tangent and call the resulting states $q_x,q_y$, so that $q_x=p\cos a+x\sin a$ and likewise for $y$.

`ARGUED` The real endpoint inner product is $\cos^2 a$ for both $V$ and its complex conjugate. At the same speed these routes have equal clock readings. The oriented phase $\Phi=\arg(\langle p,q_x\rangle\langle q_x,q_y\rangle\langle q_y,p\rangle)$ changes sign under conjugation. Let $Q=V_{ij}\overline{V_{kj}}V_{kl}\overline{V_{il}}$ and let $m$ be the third up label. For $0<a<\pi/2$ the exact response is

$$
\tan\Phi=\eta\tan^2 a,\qquad
\eta=\frac{\Im Q}{\sqrt{(\Im Q)^2+|V_{il}V_{kl}V_{ij}V_{mj}|^2}} .
$$

Indeed $\langle X,Y\rangle=Q$ and subtracting the real projection leaves its imaginary part unchanged. Column normalization gives the squared denominator as $\|X\|^2\|Y\|^2-(\Re Q)^2$. The quartet's imaginary part is the signed Jarlskog invariant with the chosen ordering. The curve lies on the real round two-sphere spanned by $p,x,y$. Measuring its phase requires the complex flavor structure and a phase reference.

`CERT` At the [Chapter 8 quark benchmark](ch08-flavor-boundaries-and-gates.md#sec-ou-ch08-dynamical-z3-higgs-blind-transfer-strong-cp) with mixing sines and phase $(0.22501,0.04183,0.003732,1.147)$, the largest $|\eta|$ among the $36$ ordered choices lies in $(0.99995328,0.99995329)$. It is attained for $(i,k;j,l)=(c,t;b,d)$ and $(c,u;d,b)$, which have the same denominator and quartet imaginary part. All other choices give $|\eta|<0.99913$. With $\tan a=1/10$ these two maximizing settings each separate the conjugate models by a phase in $(0.01999839,0.01999841)$ radians. The first setting normalizes a second tangent of length between $0.00074584$ and $0.00074586$, so implementing the preparation requires control at this small amplitude scale.

`MODEL` Suppose preparation introduces additive errors in the two raw tangents $X,Y$ before their real orthogonalization. Allow arbitrary errors in the fixed complex space $p^\perp$ with $\|\Delta X\|^2+\|\Delta Y\|^2\le r^2$. The measured signed numerator becomes $J_{\rm read}=\Im\langle X+\Delta X,Y+\Delta Y\rangle$. Assume $X,Y$ are complex linearly independent and $J_0=\Im\langle X,Y\rangle\ne0$. The distance from this preparation to a zero reading is

$$
r_*=\frac{\sqrt{h+g+2|J_0|}-\sqrt{h+g-2|J_0|}}{2},\qquad h=\|X\|^2,\quad g=\|Y\|^2 .
$$

For $r<r_*$ every admissible preparation retains the ideal sign. At $r=r_*$ the phase can reach zero, and reversal of the sign is possible precisely when $r>r_*$. The underlying CKM matrix stays fixed in this preparation-error experiment.

`ARGUED` Set $U=(\mathrm iX+Y)/\sqrt2$ and $W=(\mathrm iX-Y)/\sqrt2$. This change preserves the joint error norm, and the signed numerator is $(\|U\|^2-\|W\|^2)/2$. The nearest equal-length pair retains both directions and takes their common length to be the arithmetic mean of the two lengths. The reverse triangle inequality proves optimality. Moving the two radii just past equality reverses the sign. Both rescalings are positive near equality and preserve complex linear independence, so the orthogonalized tangents at the threshold still give a defined phase.

`CERT` At the same quark benchmark, $(i,k;j,l)=(u,t;b,d)$ uniquely maximizes $r_*$ among the $36$ settings, with $0.00372611<r_*<0.00372613$. The runner-up $(t,u;d,b)$ gives $0.00361062<r_*<0.00361064$. For the two settings that maximize the normalized phase response, $(c,t;b,d)$ and $(c,u;d,b)$, the raw-error radii are respectively in $(0.00074513,0.00074515)$ and $(0.00014224,0.00014227)$. The choice of setting thus depends on whether uncertainty enters the raw preparation or the final phase reading.

Can shifting the clock phase restore gravity while preserving the quark readings? Keep the $35$-record preparation with weights $20:14:1$ and its full Poisson width $a=10^{-5}$. Add common offsets $\phi,\psi$ to the $724$ and $804$ clock phases at every height, both in the shell action and in any readout using those phases. The flat Regge variation in [Chapter 10](ch10-s03-finite-hinge-loads.md) requires the mean of $(1+\cos(\theta+\phi))/2$ to equal $4-2\sqrt3$, with $\theta=(\theta_{724}-\theta_{244})\gamma$. Let $M$ denote the mean of $e^{i\theta}$ over the three ideal centers. The mean over the full broadened preparation differs from $M$ by at most twice the probability leaking away from each component's own center, averaged over the components.

The gravity equation confines $\phi$ modulo $2\pi$ to intervals of radius $10^{-8}$ around $-3.89503260$ and $-0.89821095$. On each interval, propagate the two shifted phases through the Schur action and scan the entire remaining phase circle in $\psi$ by interval subdivision. At every point at least one of the four flavor readings falls outside its window, including the allowed contribution of the full signed tail. Hence a common recalibration of both clock origins leaves this preparation incompatible with the flat hinge readout. Using a different shift for gravity and flavor would introduce a separate phase reference.

A [clock filter for a selected prime frequency](ch03-s04-s04-prime-frequency-clock-filters.md) connects the four-center preparation to accepted records and the transported-frame readout.

<a id="ou-octant-orthogonal-routes"></a>

Two paths of orthogonal arcs can agree at the endpoint and differ on a transported frame. On the unit sphere start at $e_1$. Take the great-circle quarter turn directly to $e_3$, or follow the quarter turns through $e_2$ to $e_3$. Parallel transport sends the initial tangent $e_2$ to $e_2$ on the direct route and to $-e_1$ on the broken route. For the probe $\cos\phi\,e_1+\sin\phi\,e_2$, both final axial readings equal $\cos\phi$. The two readings along $e_2$ are $\sin\phi$ and zero. Take $\phi=\omega\gamma$ on records accepted by the [four-factor gate after erasing the center label](ch03-s04-s04-prime-frequency-clock-filters.md). Here $m_2=\mathbb E[e^{2i\omega\gamma}\mid\mathrm{accepted}]$. The mean squared difference along $e_2$ is $(1-\operatorname{Re}m_2)/2$, between $0.50399$ and $0.50401$, while the squared axial difference vanishes on every record. These `CERT` readings use the specified gate. A physical clock requires an additional rule. At the same constant angular speed the travel times have ratio $2$ to $1$ for the broken and direct routes. Signed position readings along the way require different numbers of shutters for a shared calibrated axis and for independently fitted axes. [Three and four shutters on the routes](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance)

A shared Cayley probe relates the transverse clock difference to a Fejér square (`MODEL`, hand derivation). Use [@thm-ou-ch03-imported-rh] for the critical-line input and set $z=1-1/(1/2+i\gamma)$ for a zero of ordinate $\gamma$. Use a sphere of radius $1/5$ and the same probe $(\operatorname{Re}z\,e_1+\operatorname{Im}z\,e_2)/5$ on both routes. In local inertial coordinates with $c=1$ and signature $(+---)$, read the transported spatial vector $x$ as $X=(0,x)$. Fix the observer $U=(5/3,4/3,0,0)$. Its signed time component is $U\cdot X=-4x_1/3$. Both routes read $\operatorname{Re}z/5$ along the final axis. The direct route sends $e_2$ to $e_2$, while the broken route sends it to $-e_1$, so the direct signed reading is zero and the broken reading differs from it by $\Delta=4\operatorname{Im}z/15$. For a squared memory readout, normalize each transported probe and choose the line spanned by $e_3$ as the memory window. Both routes then give the same memory share $(\operatorname{Re}z)^2$. For the fixed observer the signed component has gain $4/3$ from Euclidean errors in $x$.

Write $m_2=\mathbb E z^2$ and use the two-term Fejér kernel $F_2(w)=|1+w|^2/2$. Since $F_2(-z^2)/2=(\operatorname{Im}z)^2$, any normalized zero weights give

$$
\mathbb E\Delta^2=\frac{8}{225}(1-\operatorname{Re}m_2)
=\frac{16}{225}\,\mathbb E\frac{\gamma^2}{(\gamma^2+1/4)^2}.
$$

The heights give a direct error bound. Set $f(t)=t^2/(t^2+1/4)^2$. This function decreases for $t\ge1/2$, so sampling on $A\le|\gamma|\le B$ with $A\ge1/2$ puts $\mathbb E\Delta^2$ between $16f(B)/225$ and $16f(A)/225$. Substituting the first 128 approximate ordinates in the table of positive zeros used by the [dual quaternion clocks film](ch02-quaternion-clocks-and-haar-zeros.md) with equal weights gives a mean square of about $1.13\times10^{-5}$ (`NUM`).

The first eight positive zero heights lie in $[14,44]$. Throughout this window the direct reading is zero and the magnitude of the broken reading is at least $4\cdot44/[15(44^2+1/4)]=704/116175$. With absolute measurement error below $352/116175$, this observer can identify the route by comparing the magnitude of a single reading with that threshold.

Giving those eight zeros equal weight with multiplicity yields $0.00011278893822<\mathbb E\Delta^2<0.00011278893826$ (`CERT`). Center an interval of radius $10^{-9}$ on each of the first eight stored decimal approximations. Hardy's $Z(t)$ has opposite signs at the ends of each interval, and the argument principle gives the count $N(46)=8$. Each interval therefore contains one simple zero. Averaging the monotone function $16f/225$ at the respective endpoints gives the stated bounds. [Zero isolation and rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265325656)

For $T<\gamma\le2T$ with equal weights counting multiplicities, the [zero count](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2) gives the asymptotic mean square $8/(225T^2)$. With $L=\log(T/(2\pi))$ the count is $T(L+2\log 2-1)/(2\pi)+O(\log T)$. Integrating by parts in the main term of the count and using $f(t)=t^{-2}+O(t^{-4})$ gives a window sum of $(L+1-\log 2)/(4\pi T)+O(\log T/T^2)$. The spectral input, probe preparation and observer calibration each enter the comparison of the two routes.

`ARGUED` When can two spatial quarter turns agree with a single one on *every* input? Model an actively applied $90^\circ$ rotation about a unit imaginary quaternion $u$ by $q_u=(1+u)/\sqrt2$ acting by conjugation. Fix the target axis $n$. Apply the turn about $u$ first and the turn about $v$ second. The complete family giving the same rotation as $q_n$ is
$$
u\cdot n=\sqrt2-1,\qquad v=(n-u-n\times u)/\sqrt2.
$$
Indeed, the scalar part of $q_vq_u$ is $(1-v\cdot u)/2\ge0$, so equality as spatial rotations forces $q_vq_u=q_n$. The product $q_n\bar q_u$ has scalar part $(1+n\cdot u)/2$ and vector part $(n-u-n\times u)/2$. Setting the scalar part to $1/\sqrt2$ gives the circle of allowed $u$ and the stated $v$, which is a unit vector because $q_n\bar q_u$ is a unit quaternion. Every solution satisfies $u\cdot v=1-\sqrt2$. Perpendicular axes of rotation therefore fail this endpoint test. This experiment allows a continuum of axes. On the Hopf base $H(p)=p\,i\,\bar p$, conjugation of the base by $q_u$ is induced by left multiplication by $q_u$ on spinors. A native gate with independent left and right factors has its own action. At the intermediate spinor, the incoming and outgoing travel tangents have dot product $u\cdot v=1-\sqrt2$ after normalization. Thus the corner of the path also differs from a right angle. In §38.18 a native trigram has real part $1/2$, giving spatial angle $2\pi/3$ under conjugation. The continuous quarter-turn experiment and the native bilateral gate use different operations.

For the active $90^\circ$ rotations just defined, take $1\to q_n$ as the direct route and $1\to q_u\to q_n$ as the broken route on the unit spinor sphere. Join consecutive vertices by shortest great-circle arcs. The vertices $1,q_u,q_n$ are pairwise at distance $\pi/4$. Both routes have the same final spinor, yet the broken route takes twice as long at the same constant arc speed. Their union with the direct route reversed bounds an equilateral triangle on a totally geodesic unit two-sphere. The spherical cosine law gives $\cos A=\sqrt2-1$ for each interior angle. Levi-Civita transport around the loop rotates the tangent plane of that two-sphere through an angle of magnitude $3\arccos(\sqrt2-1)-\pi$ and fixes the normal tangent direction in the spinor sphere. The sign of the rotation depends on the direction of traversal. The common speed and this choice of transport specify the clock and frame measurements.

`ARGUED` The same loop gives a detector test on a finite window of zeta zeros. The classical RH theorem ([frozen critical-line theorem](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/D5/S3/Zeros/GRH.lean#L18)) puts each nontrivial zero at $1/2+i\gamma$. Choose a nonempty finite multiset of ordinates with normalized nonnegative weights invariant under $\gamma\mapsto-\gamma$, counting multiplicities. In an oriented orthonormal frame of the triangle plane, assign the tangent probe $p_\gamma=(\cos(\omega\gamma),\sin(\omega\gamma))$. Compare the two transports in the same frame by composing the broken transport with the inverse of the direct one. Write their signed relative angle as $E$ and set $C=\sum_\gamma w_\gamma\cos(2\omega\gamma)$. For a detector in direction $(\cos\beta,\sin\beta)$ the weighted mean squared readout difference is
$$
D_\beta=(1-\cos E)\,[1-C\cos(E-2\beta)].
$$
Indeed the difference on each record is $-2\sin(E/2)\sin(\omega\gamma+E/2-\beta)$, and the sine term at frequency $2\omega$ cancels on conjugate pairs. A single detector can be blind when $C\cos(E-2\beta)=1$. For orthogonal detectors the two squared differences sum to $2(1-\cos E)$ on every record. Thus their weighted sum also has that value for every window, and at least one detector has mean square at least $1-\cos E$. The window, the conversion $\gamma\mapsto\omega\gamma$ and the tangent detectors belong to the measurement model.

Return to the [octant routes](#ou-octant-orthogonal-routes) on the unit two-sphere. Append the same rotation $W$ to both to test whether their axial equivalence survives. Write $U$ for the direct rotation and $V$ for the broken one. For every input to have equal final $e_3$ readings requires $U^TW^Te_3=V^TW^Te_3$. The relative rotation $VU^{-1}$ is a quarter turn about $e_3$, so its fixed vectors form exactly that axis. The equality therefore persists for every input precisely when $W^Te_3=\pm e_3$. For example, after a common positive quarter turn about $e_1$ the two transported initial tangents have axial readings one and zero. The common endpoint still agrees.

Among the $24$ orientation-preserving rotations of the coordinate axes, $8$ preserve this equivalence for all inputs and $16$ separate the routes. For each of the latter rotations the two readings on the accepted-record octant probe differ by $\pm\sin\phi$. The mean squared difference on the accepted signed-zero records is again between $0.50399$ and $0.50401$. The counting and gluing criterion are exact geometry. The average uses the conditional clock law. A path equivalence used to compose physical operations needs a specified set of observable quantities and allowed subsequent operations.

<a id="ou-rational-quarter-turn-parity"></a>

`ARGUED` Allow each beat to use any unit axis with rational components in a fixed oriented orthonormal basis. A single oriented probe can still miss a beat. A turn about $e_3$ sends $e_1$ to $e_2$, and a second turn about $e_2$ leaves that probe at $e_2$. Read two nonparallel oriented probes from the same initial frame and the rotation must also carry their cross product to the final cross product. The three vectors span space. Express both the initial and final orthonormal frames as column matrices $F_0,F$ in the prescribed coordinates. The two probes then determine the active rotation $R=FF_0^{\mathsf T}$. Write $Q_u=(1,u)$ for one beat. On the rational quaternion rays used in the AXIOM-Ω model, representatives of the same conjugation differ by a nonzero rational factor. Clearing denominators extends multiplicativity of the squared norm $N$ to these rational representatives. Each beat has $N(Q_u)=2$. The ray for an $\ell$-beat word therefore has square class $[2^\ell]$, where $[s]$ denotes a positive rational number $s$ modulo rational squares. [The rational ray model in Omega Math, §3.2](https://github.com/the-omega-institute/trureturing-books/blob/bcb437580689d072cc3121685f53286e0961d750/books/omega-math/en/ch03-canonical-ternion-manifold.md#sec-ch03-canonical-ternions) · [Rational adjoint action in §5.3](https://github.com/the-omega-institute/trureturing-books/blob/bcb437580689d072cc3121685f53286e0961d750/books/omega-math/en/ch05-rational-cayley-rotations.md#def-ch05-rational-adjoint) · [Squared norm multiplicativity for integer quaternions](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.normSq_mul)

Read $1+\operatorname{tr} R$ and $1+2R_{jj}-\operatorname{tr} R$ for $j=1,2,3$. These are $4w^2/N(q),4x^2/N(q),4y^2/N(q),4z^2/N(q)$ in order, where $q=(w,x,y,z)$ represents $R$. All four are nonnegative and sum to four. Any nonzero entry has class $1$ for even or $2$ for odd. Turning once about each of $k,i,k$ in that order gives the half-turn ray $(0,1,0,1)$, whose vector entries report odd parity. A rational oriented orthonormal change of basis preserves the class. An instrument reporting in real coordinates needs a known calibration back to the prescribed coordinates, since parity cannot be read from the real conjugacy class alone. Approximate the exact real axes above by rational unit axes and the frame angle between two beats and one can tend to zero. A finite denominator bound gives a positive gap for this comparison. [Published derivation of the exact readings](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7301604663) · [Denominator bounds and a hand calculation](appendix-a-native-frame-return-tests.md#ou-app-native-rational-quarter-turn-resolution)

Can the one-arc and two-arc transports be identified for every observer while allowing arbitrary concatenations? Suppose an invariant of the full rotation group respects multiplication and identifies both routes in the octant. It sends their relative quarter turn to the identity and hence does the same to quarter turns about every axis. This forces the invariant to be constant on $SO(3)$. Indeed, let $H(n)$ be the quarter turn about the unit axis $n$. A quaternion lift of $H(n)H(m)^{-1}$ has scalar part $(1+n\cdot m)/2$. For any desired rotation angle $\alpha\in[0,\pi]$, choose $n\cdot m=2\cos(\alpha/2)-1$. Simultaneously rotating $n$ and $m$ gives the required rotation axis. Thus two such factors suffice for every rotation.

There is a quantitative version for a multiplicative invariant taking values in a group with a bi-invariant distance. If the image of each relative quarter turn has distance at most $\varepsilon$ from the identity, the image of every rotation has distance at most $2\varepsilon$ from it. The factor $2$ is attained for the identity map and the ordinary rotation-angle distance by a half turn. This conclusion concerns invariants of the rotation alone. An observable that remembers the endpoints or the observer axis carries further data, as in the preceding axial readout.

There is a finite path geometry in which endpoint equivalence composes exactly. Use the six signed coordinate vectors on the unit sphere as endpoints, join any two orthogonal ones by their short great-circle arc, and let a future route be specified by its successive vertices. If only the endpoint is observed, all paths to the same vertex are equivalent under every such continuation. Exactly $6$ classes suffice. If the observable also reads the parallel transport of an initial coordinate tangent, the coarsest equivalence preserving these data has $24$ classes. At each vertex the tangent has four possible coordinate directions. A loop around an octant cycles through all four. A common next arc rotates both the endpoint and tangent by its prescribed quarter turn, so the pair also suffices for every continuation.

A spin reference changes this count once more. Use the continuous spin lift from the identity along each short arc and allow coherent comparison with a reference arm. Four traversals of the octant loop return the whole classical frame and multiply the spin transport by $-I$. Each of the $24$ frames therefore admits both spin lifts, giving $48$ distinct transports for an experiment that can resolve the relative sign. The specified observable and admissible arc set determine all three equivalence relations.

**ARGUED.** Terminal measurements also classify continuous spinor paths. Take two piecewise smooth paths $q$ with common endpoints. Project each to the Hopf sphere for a fixed fiber axis $n$, then lift its projection horizontally from the common initial spinor using the standard connection. Integrating the rotation in body coordinates gives $J(q)=\int\operatorname{Im}(\bar q\,dq)$. The lifted endpoint is $q(T)\exp[-n(n\cdot J(q))]$. The paths therefore give the same signed terminal spinor for every unit axis exactly when their $J$ vectors agree. If the difference is nonzero, its axial projections fill an interval of positive length and some fall outside the integer multiples of $2\pi$. Equality of $J$ leaves room for an intermediate observation to distinguish the paths. Traverse a quarter great circle along each of the body directions $i,j,-i,-j$, then repeat those four steps. The path returns to $1$, and the eight contributions to $J$ cancel. After the first leg the Hopf projection $P_j(q)=qj\bar q$ reads $-j$, while a spinor held at $1$ reads $j$. [Terminal phase, finite axis sets and readout precision](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268507546)

What time can be assigned to the one-arc and two-arc routes? For the three orthogonal directions $A,B,C$, give each directed edge an additive real duration $t_{ij}$. A universal equality for every ordering would require $t_{ij}+t_{jk}=t_{ik}$. Adding the conditions for $ABC$ and $ACB$ gives $t_{BC}+t_{CB}=0$. Cycling the labels shows that every nonnegative duration must vanish. If signed clock increments are allowed, the full family of solutions is $t_{ij}=T_j-T_i$ for three event readings $T_i$. On future-directed edges of increasing $T$ these increments are positive. Choosing which ordered routes represent physical futures is an additional clock prescription.

There is also a finite-resolution test. Let $\varepsilon$ be the largest absolute discrepancy between a two-edge duration and its direct duration over all orderings. Applying the same sum to the discrepancies yields $2\varepsilon\ge t_{BC}+t_{CB}$, and likewise for the other pairs. Equal positive durations on all six edges attain this lower bound on every pair. This obstruction to a universally positive, additive clock already holds in the finite geometry, independently of the zero distribution.

The signed zeta spectrum supplies a clock test for the elapsed-time assumption. Use the same sampled ordinate on both paths, with positive probability on every signed ordinate, and measure their relative phase $F(t)=\mathbb E\,e^{it\gamma}$. Here $t$ is the difference of the two elapsed parameters in spectral units. $|F(t)|=1$ holds exactly when $t=0$. Equality in the mean of unit phases would force every positive-zero phase to coincide. For fixed $t\ne0$, set $x=e^{|t|}$. The critical-line theorem gives $x^\rho/\sqrt{x}=e^{i|t|\gamma}$, with complex conjugation for $t<0$. Landau's formula then gives an unweighted positive-zero phase sum of order $O_t(T)$ up to height $T$, whereas the number of terms grows as $T\log T/(2\pi)$. The unweighted mean therefore tends to zero, ruling out a common phase. The choice to encode physical elapsed time through this spectral phase is a `MODEL` input. [Landau's formula and zero phases](https://www.ford126.web.illinois.edu/wwwpapers/fz.pdf)

Give each sign of a zero pair $\pm\gamma$ weight $1/[2W(\gamma^2+1/4)]$, where $W=\sum_{\gamma>0}(\gamma^2+1/4)^{-1}$. The mean phase is now real, $C(t)=\mathbb E\cos(t\gamma)$. Set the clock to $s=\log 2$ and compare the readings one interval $h$ before and after it with the central reading. Landau’s formula gives $[C(s+h)+C(s-h)-2C(s)]/h\to\log 2/(2W\sqrt2)$ as $h\downarrow0$, approximately $10.6108$. At $s=\log 6$ the same limit is zero because $6$ has two distinct prime factors. Truncating the numerator to the first 100,000 positive ordinates while retaining the full-spectrum $W$ in the denominator gives approximately $10.4956$ and $-0.0527$, respectively, at $h=10^{-3}$. [Derivation and zero-table calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7266045423)

Finite precision changes the inference. For every tolerance there are arbitrarily late delays at which $F(t)$ is as close to one as prescribed. Take finitely many ordinates carrying almost all the probability and apply simultaneous Dirichlet approximation to their phases at integer multiples of any chosen starting delay. Bound the contribution of the omitted mass to $|1-F(t)|$ by twice that mass. For the native four-center preparation at the integer delay $174638078236500740893$, a `CERT` calculation gives $0<1-\operatorname{Re}F(t)<1.15\times10^{-9}$. Thus exact unit visibility distinguishes zero delay, while finite-resolution visibility alone gives no global upper bound on elapsed-time mismatch.

A bounded speed range makes this clock test quantitative. Suppose both orthogonal routes on the unit sphere are traversed at a common angular speed $v$. Their delay is $t=\pi/(2v)$ in the chosen clock units. For $\pi/4\le v\le\pi/2$ it lies in $[1,2]$. Over this whole interval the minimum of the squared visibility loss $1-|F(t)|^2$ lies between $0.0487256$ and $0.0487258$. At unit speed the loss lies between $0.23902646$ and $0.23902648$. These `CERT` intervals concern the original four-center law and the paired readout.

To see why the bound holds throughout the interval, draw two ordinates independently from that law. The expected value of one minus the cosine of their phase difference equals the squared visibility loss. Keep only each mixture component's own central atom, giving a six-pair sum with nonnegative terms. If the retained mass is $p$, the uncounted contribution is at most $2(1-p^2)$. Interval subdivision bounds the finite sum from below for every delay in $[1,2]$, and the delay $1.0308432$ supplies the upper bound on its full-spectrum minimum.

[Arrival time and proper time along two routes](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) constructs matching clocks for the direct and broken octant routes, derives arrival conditions under speed and acceleration limits, and compares short-distance clock readings across directions.

<a id="ou-isotropic-speed-transport"></a>[Isotropic speed, spherical transport and the additive orthogonal clock](appendix-a-two-shape-tangent-clocks.md#ou-shape-isotropic-speed-transport).

<a id="ou-poisson-delay-cusp"></a>

How does a small timing error enter the arithmetic clock? For the full signed Poisson mixture above, let $F(t)=\mathbb E e^{it\gamma}$ and $D(t)=1-\Re F(t)$. Write $p_j$ for the center probabilities, $u_j$ for the center heights, $a$ for the common width and $Z_j$ for the full-spectrum normalizers at the respective centers. With $A=\sum_j p_j a/Z_j$ and $B=1-\gamma_{\rm E}-\log(2\pi)$, the short-time expansion is

$$
D(t)=\frac A2|t|[\log(1/|t|)+B]+O\!\left(t^2\log^2(1/|t|)\right).
$$

Pair the signed ordinates, counting multiplicity. The paired rational kernels have leading term $2/\gamma^2$ with remainder $O(\gamma^{-4})$ for positive $\gamma$. Since $1-\cos x\le x^2/2$, the remainder contributes $O(t^2)$. In the remaining sum replace the positive zero count by its smooth density $\log(x/(2\pi))/(2\pi)$. The counting discrepancy is $O(\log x)$ at large $x$. Integrating it against the derivative of $(1-\cos(tx))/x^2$, split at $1/|t|$, gives the displayed error. The integrals of $(1-\cos y)/y^2$ against $1$ and $\log y$ are respectively $\pi/2$ and $\pi(1-\gamma_{\rm E})/2$. [Zero count with explicit discrepancy](https://arxiv.org/abs/2107.06506)

The odd part of the paired kernel is $O(\gamma^{-3})$, so $|\Im F(t)|=O(|t|)$. The loss $1-|F(t)|^2$ has twice the displayed leading expression with the same error order. Thus dividing the arithmetic loss by the timing error gives unbounded gain near zero, while the conditional `CERT` enclosure for the native four-center preparation of Poisson width $10^{-5}$ puts the coefficient $A$ within $0.000001\times10^{-10}$ of $10^{-10}$ for this preparation. Two equal orthogonal legs add their scalar times exactly. Measuring the real-part deficits $D(t)$ and $D(2t)$ at the single-leg and combined times isolates the coefficient through $[2D(t)-D(2t)]/(|t|\log2)\to A$. This is a prediction for a chosen arithmetic readout and a specified distribution of ordinates.

The [three-exposure and finite-window experiments](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md) distinguish the effect of a detector cutoff from the effect of sharing a single ordinate across observations.

The [orthogonal gate and endpoint experiments](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md) compare curvature, integer execution and transported frames along one-step and two-step routes.

<a id="ou-full-cayley-hopf-preparation"></a>[Recovering a Cayley preparation from its Hopf coordinates](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-signed-hopf-cayley-preparation).

Four signed whole-circle measurements suffice to recover the center and radius of the translated chart. [Calibrating a translated chart from signed flux](appendix-a-two-shape-tangent-clocks.md#ou-chart-flux-translations)

Equal and unequal splits of the same S-arc constrain the semicircle clock and the spatial gradients of its rate. [Inferring the clock rate from splits of an S-arc](appendix-a-two-shape-tangent-clocks.md#ou-s-arc-clock-calibration)

`MODEL` Feed the timing difference $\Delta_R$ of each S-arc pair to the same signed-zero clock. Its real and imaginary parts carry different information about the gradient. Take the native four-center Poisson preparation of width $a=10^{-5}$ and retain the same ordinate $\gamma$ on both routes. Write $p_j$ for the mixture probabilities, $u_j$ for the centers and $L_j=(\xi'/\xi)(1/2+a+i u_j)$. Pairing positive and negative zeros gives

$$
\lim_{t\to0}\frac{\Im F(t)}{t}
=\mu=\sum_j p_j\left(u_j+a\frac{\Im L_j}{\Re L_j}\right).
$$

<a id="ou-paired-ordinate-sine-derivative"></a>

Indeed, at positive ordinate $\gamma$ the difference between positive and negative weights is $O(\gamma^{-3})$ and remains summable after multiplication by $\gamma$. Each term of the derivative series is bounded in absolute value by $\gamma$ times the absolute weight difference. The derivative series therefore converges uniformly, and termwise differentiation gives a continuous $I'$. The paired logarithmic derivative gives the expression above. A `CERT` interval evaluation gives $11139.0108374204<\mu<11139.0108374205$. With arclength time calibrated in the chosen phase units, put $b=4(1-p)\partial_n w(z)$. The geometry above gives $\Delta_R=bR^2+O(R^3)$. Thus $\Im F(\Delta_R)/R^2\to\mu b$ retains the sign of the derivative, while the real-part deficit satisfies $D(\Delta_R)/(R^2\log(1/R))\to A|b|$ with $A$ from the earlier cusp expansion. The same arithmetic preparation supplies both gradient readings. Their physical units come from the assumed clock coupling.

`CERT` The signed clock also has an invertible interval near zero delay. For the native four-center preparation of width $a=10^{-5}$, put $I(t)=\Im F(t)$. On $|t|\le10^{-4}$ one has $I'(t)>4912$, so the absolute difference between two delays in this interval is at most the absolute difference between their readings divided by $4912$. The first positive stationary point, the smallest positive solution of $I'(t)=0$, lies in $(0.00014099855220,\ 0.00014099855231)$.

The certificate uses the asymmetry at positive centers. The excess of positive over negative weight at each positive zero ordinate $\gamma$, multiplied by $\gamma$, gives a positive coefficient in the cosine expansion of the derivative. The coefficients sum to $\mu$. Retain only the pair at each component's own central ordinate. The total of all omitted coefficients is below $0.000006112$. The retained cosine sum is strictly decreasing throughout the region spanning the first stationary window. Adding and subtracting the omitted mass encloses the full derivative and locates its first zero. If an instrument calibrates the total orthogonal reading as a delay in the invertible interval, measuring $I$ gives the total, and loop transport then recovers the unordered split between the legs.

The same arithmetic clock can distinguish the two geometric experiments above. Let $F(t)=\mathbb E e^{it\gamma}$ use the full signed four-center Poisson preparation of this section, with the same sampled ordinate $\gamma$ retained on both paths. Choose clock phase proportional to arclength traveled, with unit speed and unit radius so that arclength measures elapsed time. The two semicircles forming the Taiji S-arc together have the length of the outer semicircle, hence every record has relative phase $1$ and any spectral average gives full visibility. Connecting the three Dazhuang states by the short spherical arcs gives the two-gate path an excess length of $\pi/2$ over the single-gate path. The coherent mean is then $F(\pi/2)$. Applying the earlier unit-speed `CERT` bound for the same preparation, the loss $1-|F(\pi/2)|^2$ lies between $0.23902646$ and $0.23902648$.

`MODEL` In a dimensionless Hopf coordinate $z=x+iy$, put $w=(1+|z|^2)^{-1/2}$, fix the rotational connection $\omega=-\Im(\bar z\,dz)/(1+|z|^2)$, and compare the three coframes $\sigma_b=w e^{i(x+bx^2)}dz$ for $b=-1,0,1$. Let the clock integrate $|\sigma_b(\dot z)|$. Take the Taiji S-arc of radius $R=1/32$ with the left segment occupying a fraction $p=1/4$ of the diameter, and close it along the reversed outer upper semicircle. Add a radial leg from the center to the start and retrace it at the end to form the loop $L$. Let $L^*$ be its reflection under $z\mapsto-\bar z$. Use the same zero ordinate for both paths. The instrument also records signed displacement $D_b(P)=\int_P e^{i\int_{P\text{ start}}^{z}\omega}\sigma_b$ in the common departure frame. Define the mirrored reading $C_b=-\Re[D_b(L)+D_b(L^*)]/[2\pi R^3p(1-p)]$.

`ARGUED` Reflection preserves $w|dz|$, so the loops take equal time and each record has relative clock phase $1$. Write $E=e^{i\int\omega}$, with the integral accumulated from departure. Reflection reverses the sign of $\omega$ and sends $dz$ to $-d\bar z$. Half the sum of the mirrored displacements therefore has the same real part as $\oint_L Ew\,i e^{ix}\sin(bx^2)\,dz$, which gives $C_0=0$. For $i e^{ix}\sin(bx^2)$, the terms through degree three are $ibx^2-bx^3$. We have $\oint_L x^3 dx=0$, and Green’s formula and the first area moments of the three half-disks give $\oint_L x^2 dz=i\pi R^3p(1-p)$. The normalized leading term is thus $b$. Applying $d+i\omega$ to $\sigma_b$ gives torsion $-(1+2bx)w e^{i(x+bx^2)}dx\wedge dy$. At the center all three coframes have torsion $-dx\wedge dy$, and the $x$-derivative of its real coefficient there is $-2b$.

`CERT` The arcs have total length $2\pi R$, and $\omega=0$ along the radial legs, so $|Ew-1|\le(2\pi+1/2)R^2$. Multiply by $|\sin(bx^2)|\le R^2$, add the Taylor remainder $R^4/2+R^6/6$, then integrate over the full length $(2\pi+2)R$ and normalize. This gives $|C_b-b|\le(2\pi+2)(2\pi+1+R^2/6)R^2/[\pi p(1-p)]$. Substituting $R=1/32$ and $p=1/4$, expanding and using $3<\pi<4$ bounds the right-hand side strictly by $[16+6+2/3+(8/3)/(6\cdot32^2)]/[(3/16)32^2]=52225/442368<1/8$. With absolute measurement error at most $1/20$, the reading for $b=0$ lies between the thresholds $\pm1/2$. Each reading for $b=\pm1$ clears its corresponding threshold by more than $1-1/8-1/20-1/2=13/40$.

The Dazhuang pair and its single-gate equivalent still act identically on every spinor. The phase difference arises from arclength accumulated along the way. A clock with one beat per instruction instead measures one extra beat. Independently resampling the ordinate on each arm also changes the averaged cross term. This allows the time calibration and the physical shared-preparation assumption to be tested separately for the same operators and endpoints.

Uniformly sampling a hexagram at each step gives a further test of linear error propagation. Choose the left and right trigrams independently at each step and refresh both choices between steps. Each bilateral instruction preserves the Euclidean length of a difference of spinors exposed to that same instruction. The mean of either trigram is the real quaternion $1/2$, so after $n$ steps the mean of that difference is $4^{-n}$ times its initial value. A second observation loses its initial direction after one step. For any fixed unit input, its output second-moment matrix is $I_4/4$, since the eight left spinors have this second moment and right multiplication by any fixed unit quaternion is orthogonal. Thus preserved single-record error and decaying averaged readings coexist in this preparation.

For a readout of the entire accumulated gate, use normalized counting measure on the $288$ rotations. The transition operator has eigenvalues $1,-1/2,1/4,-1/8,1/16,0$ with multiplicities $1,4,20,64,64,135$. To compute these, lift a function to pairs of Hurwitz units. Identification of simultaneous signs leaves the sectors in which the two factors are both even or both odd. On each side form the $12$-dimensional averaging matrix in each sign sector, then multiply its eigenvalues across the two factors. The gate distribution is invariant under inversion, so on functions of mean zero the sharp norm after $n$ steps is $2^{-n}$ in the uniform $L^2$ norm. Independent uniform gate selection is a preparation choice.

The gate action, arrival event and proper time can also agree in a single experiment. Use the [static-product spacetime used for the octant routes](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) with a spinor sphere of radius $R$ as its spatial factor. Put $L=\pi R/2$ and $b=L/c$. The Dazhuang pair travels along $1\to k\to-j$ at the constant speed $3c/5$. The single-gate route waits at $1$ for $9b/4$ and then travels along $1\to-j$ at $12c/13$. The pair takes coordinate time $10b/3$. Travel on the single-gate route takes $13b/12$, giving the same $10b/3$ including the wait. The clocks accumulate $(10b/3)(4/5)$ and $9b/4+(13b/12)(5/13)$, respectively, both equal to $8b/3$ of proper time. The shared endpoint event persists under spacetime coordinate changes, and the elapsed proper time of each carried clock is a scalar.

The broken route executes gate $210$ twice, and the direct route executes gate $143$ once. The resulting operations agree on every input spinor. The spatial curves, speed schedules and gate readout are joint specifications of this experiment. In an arithmetic projection using the same ordinate $\gamma$, any proper-time phase $e^{i\gamma\tau}$ then agrees record by record. A detector that records a visit to $k$ still distinguishes the worldlines. The example specifies a collection of spacetime and spinor observations that agree together and one additional observation that can resolve the path history.

<a id="ou-native-right-turn-proper-time-witness"></a>

**What does a reunion clock record when a worldline is cut into two segments or replaced by a different worldline with a right turn?** Record a clock midway along its own worldline. The two proper-time increments add exactly to the elapsed time over the full trip. Quantum propagation has a composition rule as well. On a complete intermediate slice, summing or integrating the products of the two segment amplitudes over all intermediate states recovers the original propagation amplitude. Candidate histories can contribute different phases through their actions. [Feynman's path amplitudes and composition](https://doi.org/10.1103/RevModPhys.20.367)

`MODEL` In flat spacetime take $\epsilon>0$ and start two ideal clocks at the same event. The first travels $3c\epsilon/4$ along the $x$ axis, then the same distance along the $y$ axis. Each leg takes coordinate time $5\epsilon/4$. The second travels uniformly in a straight line to the same reunion event. From $d\tau^2=dt^2-(dx^2+dy^2)/c^2$ the folded-route clock reads $2\epsilon$, and the direct-route clock reads $\sqrt{82}\,\epsilon/4$. At every scale $\epsilon$, the relative excess on the direct route is $(\sqrt{82}-8)/8$. This experiment specifies its clock and travel speeds. The book's spherical right triangle with the logarithmic arc clock gives an exact equality under its own clock law.

`ARGUED` Suppose the proper time of every timelike route were an endpoint difference $H(B)-H(A)$ of one differentiable clock label. Every future timelike tangent $v$ would satisfy $c^2[dH(v)]^2=-g(v,v)$. Quadratic forms agreeing on an open cone agree on the whole tangent space. Yet $dH\otimes dH$ has rank at most one and a nondegenerate spacetime metric has rank equal to the spacetime dimension. The endpoint requirement therefore fails in dimension two or higher. Using the one-step and two-step orthogonal routes as a unifying relation calls for specifying both the family of routes and the reading to be compared.

<a id="ou-native-differential-dwell"></a>

**If the clocks agree at reunion, do stationary clocks at the two waiting sites tick at the same rate?** `MODEL` Compare the single gate $143$ with two executions of gate $210$. The arms leave the same event and arrive together at $-j$. Now allow stationary clocks on the sphere to run at different rates relative to a common reference. Use a static metric $ds^2=-c^2N(q)^2dt^2+h_q(dq,dq)$ with $N(q)>0$, and calibrate $N(1)=1$ using the stationary clock at $1$. Choose timelike travel schedules. Add the same coordinate waiting time $D\ge0$ to each arm, at $1$ on the direct path and at $k$ on the broken path. Allow stopping and restarting while keeping the scheduled moving legs fixed. Waiting executes the identity gate. At each reunion compare the two carried clocks, writing $d(D)$ for elapsed proper time on the broken arm minus that on the direct arm.

`ARGUED` A stationary clock at $q$ gains $N(q)D$ during its extra wait. The metric is independent of $t$, so shifting subsequent motion by $D$ preserves the proper time accumulated on every moving leg. Thus

$$
d(D)-d(0)=[N(k)-N(1)]D .
$$

A baseline reading $d(0)=0$ is compatible with different stationary rates at the two sites. If $D_1\ne D_2$ and the clocks agree at each reunion, $d(D_1)=d(D_2)=0$, then $N(k)=N(1)$ and $d(0)=0$. They subsequently agree at every dwell setting. With an arbitrary normalization of $t$, dividing the measured change by the extra time $N(1)D$ on the stationary reference clock gives $N(k)/N(1)-1$. The original constant-lapse product metric predicts zero slope. Repeat the comparison at stationary sites $p,q(a)$ separated by distance $a$ in unit direction $u$ from $p$. For smooth $N$ the measured slope is $a\,\partial_u\log N(p)+O(a^2)$. The clock difference can vanish as the arc shrinks while its ratio to the separation still detects a rate gradient at fixed extra reference time. Determining the full function $N(q)$ requires measurements elsewhere or a dynamical equation.

`MODEL` Suppose the paths can be recombined coherently with equal amplitudes, and a probe accumulates the proper-time action $-mc^2\tau$. The mass term contributes a relative phase $-mc^2d(D)/\hbar$. If the remaining phase difference $\phi$ is controlled and independent of $D$, one output port has probability $(1+\cos[\phi-mc^2d(D)/\hbar])/2$. The two alternatives enter this sum as amplitudes. Varying the wait can move the fringes while the composed gate action stays fixed. Scanning the reference phase gives the relative phase modulo $2\pi$. Direct proper-time readings resolve this whole-cycle ambiguity. [Feynman on path amplitudes and action](https://doi.org/10.1103/RevModPhys.20.367)

<a id="ou-native-four-fringe-dwell-clock"></a>

**How can fringes at the same cut test which clock a path uses?** `MODEL` Use the native routes of the [dwell experiment](#ou-native-differential-dwell), gate $143$ on the direct arm and $210,210$ on the broken arm. In separate runs prepare a probe in calibrated internal levels $E_0,E_1$. Use the same guided trajectories, endpoint and recombiner for both levels. For each level select two extra coordinate dwell times $D_0,D_1$. The proper time on the broken arm minus that on the direct arm is $d_h=d(0)+[N(k)-N(1)]D_h$ for $h=0,1$. Normalize the two-arm intensity in each setting and scan the analyzer phase $\phi$. Define a complex fringe $F_{jh}$ by $P_+(\phi)=[1+\Re(e^{i\phi}F_{jh})]/2$. At $\phi=0,-\pi/2$, the port differences $2P_+-1$ give its real and imaginary parts, respectively.

For normalized arm weights $p_h,1-p_h$ and path-marker states $a_h,b_h$, the fringe contains the factor $2\sqrt{p_h(1-p_h)}\langle a_h|b_h\rangle$. Combine it with the dwell-dependent apparatus phase into $C_h$. Assume that calibration gives the same $C_h$ for both internal levels at a given dwell setting. Allow an additional dwell-independent phase $L_j$ for each level. Under this condition the proper-time action gives $F_{jh}=C_hL_j e^{-iE_jd_h/\hbar}$. If all four fringes are nonzero, their cross ratio cancels the two visibilities, the environmental phases and the level offsets, giving
$$
Q=\frac{F_{11}F_{00}}{F_{01}F_{10}}
=\exp\!\left[-i\,\frac{E_1-E_0}{\hbar}\,\bigl(N(k)-N(1)\bigr)\,(D_1-D_0)\right].
$$
This gives a doubly differential phase measurement on the same pair of gate paths. A quantum-clock interferometry proposal compares the gravitational redshift using two internal levels and two clock initialization times. [Doubly differential quantum-clock measurement](https://doi.org/10.1103/PhysRevX.10.021014)

`ARGUED` For example, set $N(1)=1,\ N(k)=3/2$, $(E_1-E_0)/\hbar=2\,\mathrm{s}^{-1}$ and $D_1-D_0=(\pi/2)\,\mathrm{s}$. The proper-time model gives $Q=-i$. A label clock that counts the gates and adds no beats for waiting gives $Q=1$. The two phases differ by $\pi/2$. If each fringe phase has angular error at most $e$ radians, the phase of $Q$ has error at most $4e$, so $e<\pi/16$ suffices to distinguish the predictions. The measurement gives a phase modulo $2\pi$. Clocks carried along the arms can compare their elapsed proper times independently.

A marker allowed to depend jointly on internal level and dwell setting gives an exact counterexample. Replace $d_h$ by any label difference $d'_h$ and physically apply the phase $e^{-iE_j(d_h-d'_h)/\hbar}$ to the marker on the broken arm. Multiplication by that arm's factor $e^{-iE_jd'_h/\hbar}$ restores the same joint path-marker state, so all normalized port probabilities and marker coincidences agree. This requires a physical phase operation conditioned on the arm. Orthogonal markers erase the unconditional fringe if their labels are discarded, leaving $Q$ undefined. Resolving the marker in a superposition basis can produce conditional fringes. The two models with identical joint states also give identical conditional fringes. [Conditional counts in a quantum eraser](https://doi.org/10.1103/PhysRevA.25.2208)

<a id="ou-native-stationary-light-reciprocity"></a>

**If stationary clocks tick at the same rate, must two pulses sent in opposite directions around one loop return together?** `MODEL` A stationary clock launches two pulses simultaneously around a fixed guide made from the broken path and the direct path of a triangle. Use the stationary metric
$$
ds^2=-c^2N(q)^2\bigl(dt-\beta_q(dq)\bigr)^2+h_q(dq,dq)
$$
with $N>0$, spatial metric $h$ and a one-form $\beta$ integrating to a time. Assume $cN\|\beta\|_h<1$ over the experimental region. A stationary clock obeys $d\tau=N\,dt$. A future-directed light pulse on the guide obeys $dt=\beta_q(dq)+ds_h/(cN)$. Let $p$ be the launch site. Reversing the guide negates the integral of $\beta$ and preserves the length term, so the launch clock measures return-time difference $2N(p)\oint\beta$ and mean duration $N(p)\oint ds_h/(cN)$. Changing the time coordinate to $t'=t+f(q)$ replaces $\beta$ by $\beta+df$ and preserves both loop readings. [Sagnac effect in stationary spacetime](https://arxiv.org/abs/1808.07914)

`ARGUED` In a local plane put $N=1$, give $h$ its Euclidean metric, and take $\beta=\kappa(x\,dy-y\,dx)/2$. Visit $(0,0),(a,0),(a,a)$ in order and return along the reverse of the direct route. All dwell clocks run at the same rate, yet the positive-minus-negative return difference is exactly $\kappa a^2$. The mean optical time is $(2+\sqrt2)a/c$. Repeating the same oriented comparison over $n$ laps multiplies both times by $n$. Under a total mean optical time budget $T$, the absolute cumulative difference is at most $|\kappa|caT/(2+\sqrt2)$ and vanishes as the triangle shrinks. Maintaining a fixed nonzero difference in this model requires total mean optical time growing at least as $1/a$.

<a id="ou-native-spherical-optical-clock-budget"></a>

**On the spinor sphere, does the small-arc limit depend on which clock sets the budget?** `MODEL` Use a great two-sphere of radius $R$ in the spinor three-sphere, labeling positions by unit coordinates $(X,Y,Z)$. Put the corner $B$ at the north pole and the endpoints at $A=(\sin a,0,\cos a)$ and $C=(0,\sin a,\cos a)$ with $0<a<\pi/2$. The two legs of angular length $a$ meet orthogonally at $B$. The direct side has angular length $d=\arccos(\cos^2 a)$. For the native clock $T(s)=-K\log\cos s$ one has $T(d)=2T(a)$. The direct route and the two-leg route agree exactly, and a full triangular circuit costs $4T(a)$.

Give the light probe the preceding stationary metric with $N=1$ and $\beta=\xi R^2(X\,dY-Y\,dX)/(1+Z)$, where $\xi$ has units of time per area. In colatitude $\theta$ and longitude $\varphi$ the form is $\xi R^2(1-\cos\theta)d\varphi$. Choose $c|\xi|R\tan(a/2)<1$ so the entire triangle meets the optical time-coordinate condition. The oriented circuit $B,A,C,B$ has unit-sphere area equal to its spherical excess
$$
E(a)=2\arctan\bigl(\tan^2(a/2)\bigr).
$$
Parallel transport of a spatial tangent vector around the circuit turns it through angle of magnitude $E(a)$. The exterior derivative $d\beta$ is $\xi$ times physical area form, so the counterpropagating guided pulses have return difference $\Delta\tau=2\xi R^2 E(a)$ and mean duration $T_{\rm opt}=R(2a+d)/c$.

`ARGUED` With a fixed native clock budget $C_0>0$, one can complete $n=\lfloor C_0/[4T(a)]\rfloor$ laps. Using $E(a)\sim a^2/2$, $4T(a)\sim2Ka^2$ and $d\sim\sqrt2 a$ gives
$$
n\Delta\tau\longrightarrow\frac{C_0\xi R^2}{2K},\qquad
nT_{\rm opt}\sim\frac{C_0 R(2+\sqrt2)}{2Kc\,a}.
$$
A fixed mean optical time budget allows only $O(1/a)$ laps, making the cumulative time difference tend to zero. Both limits use the same spinor triangle. The first charges each lap to the logarithmic arc clock. The second uses the stationary launch clock to measure how long the light actually takes to return.

<a id="ou-native-hopf-optical-fiber-return"></a>

**When the Hopf direction returns to its starting point, has the spinor returned too?** Section 38.18 projects a spinor onto a spherical direction. Draw the preceding triangle on the base of the Hopf fibration. For $z=(z_1,z_2)\in S^3\subset\mathbb C^2$, use $\pi(z)=(2\Re(\bar z_1z_2),2\Im(\bar z_1z_2),|z_1|^2-|z_2|^2)$ with fibre action $z\mapsto e^{i\chi}z$. Define the one-form $\eta=\Im(\bar z_1dz_1+\bar z_2dz_2)$. Near the north pole write $z=e^{i\chi}(\cos(\theta/2),e^{i\varphi}\sin(\theta/2))$. Then

$$
\eta=d\chi+\tfrac12(1-\cos\theta)d\varphi,\qquad
d\eta=\tfrac12\pi^*\omega ,
$$

where $\omega$ is the outward area form of the unit sphere. Its total area is $4\pi$. For $\xi\ne0$ a smooth global one-form $\beta$ on the base cannot satisfy $d\beta=\xi R^2\omega$, since an exact two-form integrates to zero over a closed surface. On the spinor three-sphere, $2\xi R^2\eta$ is globally smooth.

`MODEL` Give guided light on the spinor space the spatial metric $h=R^2\pi^*g_{S^2}+L^2\eta^2$ and shift $\beta=2\xi R^2\eta$, where $g_{S^2}$ is the unit base metric and $L>2c|\xi|R^2$. The probe spacetime has metric $-c^2(dt-\beta)^2+h$. Horizontally lift the positively oriented triangular loop $B,A,C,B$ on the base, imposing $\eta=0$. Integration and Stokes' theorem give a final phase of $-E/2$ relative to the starting spinor, modulo $2\pi$, where $E$ is the spherical excess above. Complete the guide by travelling monotonically along the fibre through $\Phi_m=E/2+2\pi m$, with $m\in\mathbb Z$. This returns to the same signed spinor. Send two pulses simultaneously in opposite directions along this complete guide. The source clock registers each pulse on completion of its assigned itinerary, including every prescribed fibre turn. A pulse that crosses the source earlier continues along its guide. Let $\Delta\tau_m$ be the forward completion time minus the reverse completion time, and $\bar T_m$ their mean. Then

$$
\Delta\tau_m=4\xi R^2\Phi_m,\qquad
\bar T_m=\frac{R(2a+d)+L|\Phi_m|}{c}.
$$

Increasing the winding number $m$ by one changes the completion-time difference by $8\pi\xi R^2$ and leaves the projected guide unchanged. The mean uses the specified horizontal lift and fibre segment.

`ARGUED` Tag this time difference with a pair of zero ordinates $\pm\gamma$, $\gamma>0$, from the book's classical RH input. Let the gain $g$ convert this time difference to the spectral variable. The positive-height phase $e^{ig\gamma\Delta\tau_m}$ is identical for every winding precisely when $4g\gamma\xi R^2\in\mathbb Z$. For $\xi\ne0$, choosing $g=(4\gamma|\xi|R^2)^{-1}$ gives $e^{i\,\operatorname{sgn}(\xi)E/2}$. The equal-weight average of the phases at the two ordinates is $\cos(E/2)$. For $\tan(a/2)=1/2$ the instrument reads $4/\sqrt{17}$ for every $m$, although the source clock resolves the windings. The numerical prediction uses the specified coupling and gain calibration.

<a id="ou-native-hopf-optimal-return-cut"></a>

**Does closing the spinor after each lap give the same clock difference as closing it only at the end?** Keep the triangle and light probe above. Let the guide move along the fibre while its projection advances. Write $\ell=R(2a+d)$ for the physical length of one lap on the base sphere and require a spinor return after $n\ge1$ laps. In the northern section extending across the triangular disk every closed lift satisfies $\oint\eta=\Phi_{n,m}=nE/2+2\pi m$. The integer counts fibre winding relative to that section, with the projected route fixed throughout.

`ARGUED` Let $v$ be forward speed along the prescribed base route, measured at radius $R$, and set $w=\eta(\dot z)$. The spinor guide has length $\int\sqrt{v^2+L^2w^2}\,du$. The triangle inequality for the integral of the plane vector $(v,Lw)$ gives the least mean return time for counterpropagating light at fixed $m$, together with the return-time difference
$$
\bar T^{\min}_{n,m}=\frac{\sqrt{(n\ell)^2+L^2\Phi_{n,m}^2}}{c},\qquad
\Delta\tau_{n,m}=4\xi R^2\Phi_{n,m}.
$$
Setting $w=\Phi_{n,m}v/(n\ell)$ attains the bound. Start with a horizontal lift and add fibre phase in proportion to the base arclength already traversed. The resulting lift closes exactly.

If the guide may choose its winding, the earliest mean return has $|\Phi_{n,m}|=\operatorname{dist}(nE/2,2\pi\mathbb Z)\le\pi$. At a midpoint two windings attain the same mean with opposite signed gaps. Closing at the end of every lap picks $m=0$ each time to minimize its mean. For $\tan(a/2)=1/2$, the phase per lap is $\alpha=E/2=\arctan(1/4)$. At thirteen laps $13\alpha$ exceeds $\pi$. Per-lap closure accumulates $4\xi R^2(13\alpha)$, while a guide with minimum mean time and only a terminal closure gives $4\xi R^2(13\alpha-2\pi)$. Both records have the same thirteen projected laps and the same final spinor. The imposed closures change the guide and its return-time difference.

A purely horizontal guide at this angle never returns exactly to its starting spinor after a positive finite number of laps. If $\alpha/\pi$ were rational, $e^{2i\alpha}=(15+8i)/17$ would be a root of unity. Its sum with its conjugate, $30/17$, would be a rational algebraic integer and hence an integer, a contradiction. Density of irrational rotations still allows the fibre phase to come arbitrarily close to its starting value. Finally consider the shrinking triangles above. At fixed native budget $C_0$ and $n=\lfloor C_0/[4T(a)]\rfloor$, the accumulated $nE/2$ tends to $C_0/(8K)$. Away from the ties $(2\mathbb Z+1)\pi$, the limiting return-time difference for the fastest terminal closure is $4\xi R^2$ times the representative of this limit modulo $2\pi$ in $(-\pi,\pi)$. At a positive tie budget the sign is also determined. Write $t=\tan^2(a/2)$, so that $T(a)=2K\operatorname{artanh}t$ and $E/2=\arctan t$. Since $0<\arctan t<\operatorname{artanh}t$, we have $nE/2<C_0/(8K)$. Approaching an odd multiple of $\pi$ from below makes the residual of the fastest guide tend to $+\pi$.

<a id="ou-native-conformal-clock-degeneracy"></a>

**Can a clock at the source determine clock rates elsewhere by timing every possible light return?** `MODEL` A stationary clock at $p$ sends and receives light along guides with prescribed spatial tracks. Take ideal mirrors or guide junctions with zero dwell time. For any smooth positive spatial function $\Omega(q)$ with $\Omega(p)=1$, change the stationary spacetime metric from $g$ to $g'=\Omega^2 g$. In the notation above, $N'=\Omega N$, $h'=\Omega^2h$ and $\beta'=\beta$. Every future-directed light segment obeys

$$
dt=\beta+\frac{ds_{h'}}{cN'}=\beta+\frac{ds_h}{cN}.
$$

The source clock advances by $N(p)$ per unit $dt$ in both metrics. Every return time recorded at $p$ therefore agrees for individual guides, detours, repeated laps and their concatenations. Tagging those times with the same gain and the same zero ordinate gives identical spectral phases trial by trial.

`ARGUED` On the [global spinor guide](#ou-native-hopf-optical-fiber-return) use $N=1$, the smooth shift $\beta=2\xi R^2\eta$, and $L>2c|\xi|R^2$. Each itinerary starts and ends at the same marked point of the full spinor space. Take $p$ over the north pole, and choose $\Omega=\exp(\lambda X)$ with $X$ the first coordinate on the unit base sphere and $\lambda\in\mathbb R$. The rate of a stationary clock $q$ over $A$ relative to the source is $1$ in $g$ and $\exp(\lambda\sin a)$ in $g'$. Equal coordinate dwells of duration $D$ at the two sites now add a proper-time difference $D[\exp(\lambda\sin a)-1]$. Dividing by $aD$ recovers $\lambda$ in the shrinking-arc limit. Alternatively, let an independently calibrated clock at $q$ send one pulse per proper period. Stationarity gives successive pulses the same coordinate travel time, so the frequency received at $p$ divided by the local emission frequency at $q$ is $N'(q)/N'(p)$. Both measurements introduce a clock along the route. With the source clock fixed, single-source round-trip light times depend only on the integrals of the optical terms above along closed guides. A prediction of regional clock rates from path equivalence needs an additional measurable clock law or dynamics fixing $\Omega$.

<a id="ou-native-optical-einstein-clock"></a>

**Which stationary clock rates survive the vacuum field equation?** `MODEL` Specialize the [source return experiment](#ou-native-conformal-clock-degeneracy) to a connected patch with $x^0=ct$, $\eta=\operatorname{diag}(-1,1,1,1)$ and $g'=\Omega(\mathbf x)^2\eta$. Normalize the positive $C^2$ factor by $\Omega(0)=1$. Put $F=1/\Omega$. Using the [three-clock curvature convention](#ou-static-three-clock-curvature), the conformal Ricci tensor is
$$
\operatorname{Ric}'_{\mu\nu}=\frac{2\partial_\mu\partial_\nu F}{F}
+\eta_{\mu\nu}\left(\frac{\Delta F}{F}-\frac{3|\nabla F|^2}{F^2}\right),
$$
where the derivatives in $\Delta$ and $\nabla$ are Euclidean spatial derivatives. The time component of $\operatorname{Ric}'=\Lambda g'$ sets the parenthesis equal to $\Lambda/F^2$. The spatial components then give $\partial_i\partial_jF=0$. Hence $F=1+\mathbf b\cdot\mathbf x$ throughout the patch. Substitution gives $\Lambda=-3|\mathbf b|^2$ and verifies the converse wherever $F>0$. In this stationary class, $\Lambda=0$ fixes every normalized clock rate to one. [Kühnel and Rademacher, *Conformally Einstein product spaces*](https://arxiv.org/abs/1607.03332)

`ARGUED` Fix $\Lambda=-3k^2$ with $k>0$. On $|kx|<1$, both $\Omega_\pm=(1\pm kx)^{-1}$ satisfy the same field equation. At the labelled point $x=1/(2k)$ the stationary clock rates relative to the source are $2/3$ and $2$, respectively. Both give a source time of $1/(kc)$ for the straight round trip to that point. Indeed, $dt=|d\mathbf x|/c$ along every prescribed ideal light guide of zero dwell, so all source return records agree. Reflection $x\mapsto-x$ interchanges the two metrics and takes the positive marker to the negative side. The rate test requires retaining the marker.

The scalar equation $R'=4\Lambda$ alone admits more clock profiles. Here $R'=-6\Omega^{-3}\Delta\Omega$. The local positive solution of $\Omega''=2k^2\Omega^3$ with $\Omega(0)=1$ and $\Omega'(0)=0$ has $R'=-12k^2$ throughout its interval. At the source $\operatorname{Ric}'_{00}=2k^2$, while the tensor equation requires $\Lambda g'_{00}=3k^2$.

<a id="ou-native-hopf-winding-heat-sum"></a>

**If several return routes meet at one cut, which time differences survive their sum?** On the Hopf base loop above, set $\delta=nE/2$. The closed lifts have fibre integrals $\phi_m=\delta+2\pi m$. Use the [spinor optical probe](#ou-native-hopf-optical-fiber-return) with $\beta=2\xi R^2\eta$ and $L>2c|\xi|R^2$, so the source-clock gap is $4\xi R^2\phi_m$. Draw one winding in each trial, then send light along its guide of least mean return time. `MODEL` For $u>0$, give winding $m$ normalized weight proportional to $\exp(-\phi_m^2/(4u))$. These are the conditional weights of a real Gaussian of variance $2u$ given its value $\delta$ modulo $2\pi$, as in the heat kernel on a circle. The route-selection rule is an adjustable part of the preparation.

Read the delay with one positive zero height $\gamma$ and gain $g$, and set $b=4g\gamma\xi R^2$. Reference phases a quarter period apart give the two quadratures of the mean complex phase
$$
F(b)=\frac{\sum_m e^{-\phi_m^2/(4u)} e^{ib\phi_m}}{\sum_m e^{-\phi_m^2/(4u)}}
=\frac{\sum_{k\in\mathbb Z}e^{-u(k-b)^2}e^{ik\delta}}
        {\sum_{k\in\mathbb Z}e^{-uk^2}e^{ik\delta}} .
$$
`ARGUED` The second expression follows by Poisson summation of the shifted Gaussian. Every winding has positive weight, so $|F(b)|=1$ precisely for $b\in\mathbb Z$, when $F(b)=e^{ib\delta}$. At $\delta=\pi$ and $b=1/2$, every individual guide gives $+i$ or $-i$. Negation pairs all $\phi_m$ at equal weights, giving $F=0$ for every $u>0$. A balanced cosine readout over both zero heights already vanishes on each guide. The sine quadrature at a signed height distinguishes an individual guide from the full mixture.

The cut angle admits an exact preparation. For any integer $n\ge5$ take $a=2\arctan\sqrt{\tan(\pi/n)}$. Then $nE/2=\pi$ and $a\sim2\sqrt{\pi/n}$ as $n$ increases. Since $0<E/2<\pi/4$, five is the minimum number of laps attaining this cut angle. Keeping the three specified base segments per lap gives native clock cost $4nT(a)\to8\pi K$. This budget counts the base laps. The optical mean time of the actual guide in class $m$ is $\sqrt{(n\ell)^2+L^2\phi_m^2}/c$. At fixed $u$, the finite moment $\mathbb E\phi_m^2$ is independent of $n$. Applying $\sqrt{x^2+y^2}\le x+y^2/(2x)$ shows that the ensemble mean time is asymptotic to $n\ell/c\sim2R(2+\sqrt2)\sqrt{\pi n}/c$. This preparation selects a guide with a positive probability and then averages its phase. Feynman's real-time path integral assigns action-dependent amplitudes to histories. Using it to model such an experiment requires a choice of those amplitudes and a coherent recombination protocol. [Feynman's path amplitudes](https://doi.org/10.1103/RevModPhys.20.367)

<a id="ou-native-radar-moving-clock-inverse"></a>

**Can a clock that travels out and returns recover the clock rates along a light guide?** `MODEL` Place instant reflectors at a family of endpoints along one prescribed, non-self-intersecting stationary guide from $p$. Each experiment uses the segment from $p$ to its endpoint $q$. For a reflection event let $\tau_e$ and $\tau_r$ be emission and reception times on the source clock. Define radar distance $r=c(\tau_r-\tau_e)/2$ and radar time $s=(\tau_r+\tau_e)/2$. Integrate the future light-segment formula in both directions, choosing a common zero for the source clock, to obtain
$$
r=N(p)\int_p^q\frac{ds_h}{N},\qquad
s=N(p)\left(t-\int_p^q\beta\right).
$$
The shift reverses sign on the return leg. On the two-dimensional spacetime swept out by this guide the metric is $f(r)^2(-c^2ds^2+dr^2)$, with $f(r)=N(q)/N(p)$.

`ARGUED` Transport an ideal clock to radar distance $r$ and back along the same guide at fixed radar speed $|dr/ds|=v$, with $0<v<c$ and negligible turnaround time. Write $C(r)$ for the elapsed time it records. Integrating proper time along its worldline gives
$$
C(r)=A\int_0^r f(x)\,dx,\qquad A=\frac{2}{v}\sqrt{1-v^2/c^2},\qquad f(r)=C'(r)/A .
$$
For example, at $v=3c/5$ with $f(r)=1+kr>0$ the reading is $C(r)=8(r+kr^2/2)/(3c)$. Every radar echo gives the same round-trip light time $2r/c$ at that distance. The quadratic term of the travelling clock's reading measures $k$.

Suppose each reading of $C$ has absolute error at most $\epsilon$, and $f$ is $H$-Lipschitz in radar distance. When both $r\pm h$ are accessible, differencing the two recorded trips gives
$$
\left|\frac{C_{\rm obs}(r+h)-C_{\rm obs}(r-h)}{2hA}-f(r)\right|
\le \frac{\epsilon}{Ah}+\frac{Hh}{2}.
$$
The second term is the average of $H|x-r|$ over the interval. For $H,\epsilon>0$ and an accessible spacing, choosing $h=\sqrt{2\epsilon/(AH)}$ gives the bound $\sqrt{2\epsilon H/A}$. This recovers the stationary clock rate relative to the source along the specified guide. The extra data are the elapsed times on the travelling clock for trips to different turning points.

<a id="ou-native-radar-optimal-clock-error"></a>

**Can additional turning points improve the worst-case clock-rate estimate at one position?** Use the [travelling clock](#ou-native-radar-moving-clock-inverse) with reading $C(r)=A\int_0^r f(x)\,dx$. On the guide $f(0)=1$, $f>0$, and the rate ratio $f$ has Lipschitz constant at most $H>0$. Each reading has an unknown error of absolute value at most $\epsilon>0$, and errors may be correlated. Set $\delta=\epsilon/A$, $h=\sqrt{2\delta/H}$ and $b=Hh<1$. At the interior point $r_0$, suppose the accessible guide extends more than $(1+\sqrt2)h$ to the left and more than $h$ to the right. The two trips turning at $r_0-h$ and $r_0+h$ already estimate $f(r_0)$ to within $b$.

`ARGUED` Even a reading at every turning point allows this worst-case error. Centre a triangular pulse of height $b$ at $r_0$, with slopes of magnitude $H$. Immediately to its left place a negative triangular pulse of depth $b/\sqrt2$ with the same slope magnitude. Write $w$ for this function, extended by zero elsewhere. In order from left to right, the signed areas are $-\delta$ and $2\delta$. Thus $\left|\int_0^r w(x)\,dx\right|\le\delta$ at every $r$. The two candidate rates $f_\pm=1\pm w$ are positive and satisfy both the source calibration and the slope bound. The entire record $Y(r)=Ar$ is consistent with either candidate, while their values at $r_0$ differ by $2b$. Every estimate incurs an error of at least $b$ for one candidate. The two-trip worst-case error $\sqrt{2\epsilon H/A}$ is therefore optimal. If smooth rates are required, convolving $w$ with a nonnegative smooth unit-mass kernel of sufficiently small support preserves the primitive and slope bounds and yields separations arbitrarily close to $2b$.

At $\epsilon=0$, exact cumulative readings at every radius recover $f$ by differentiation. Finitely many exact readings can still miss the rate at a specified point. Take $B(x)=(x-r_0)\psi(x)$, where $\psi$ is smooth, equals one near $r_0$, and has support missing the source and every other sampled radius. Even a measurement at $r_0$ has $B(r_0)=0$. Replacing the constant rate by $1+\lambda B'$ with sufficiently small nonzero $|\lambda|$ preserves the calibration, gives identical cumulative readings at every sampled radius, and changes the rate at $r_0$ by $\lambda$.

<a id="ou-native-einstein-directional-radar"></a>

**With the vacuum field equation fixed, how many directions must a travelling clock probe?** In the [stationary conformal Einstein model](#ou-native-optical-einstein-clock), take $F(\mathbf x)=1+\mathbf b\cdot\mathbf x$, $\Omega=1/F$, and source $\mathbf0$. Fix $\Lambda=-3k^2<0$, so $|\mathbf b|=k$. In a marked optical ball of radius $R$ with $kR<1$, send the [travelling clock](#ou-native-radar-moving-clock-inverse) to radius $R$ along unit direction $e$ and back on the same guide at fixed radar speed $v$. Each trip gives one elapsed proper time at the return. The §38.18 bilateral gate $q\mapsto u q\bar u$ with $u=(1+i+j+k)/2$ cyclically permutes the orthogonal axes $i,j,k$. Aligning these axes with three laboratory guides is part of the preparation.

`ARGUED` In these coordinates radar distance is Euclidean radial distance. Write $A=2\sqrt{1-v^2/c^2}/v$ and $z=R\,\mathbf b\cdot e$. The clock reads

$$
C_e=AR\,G(z),\qquad G(z)=\int_0^1\frac{du}{1+uz}
=\frac{\log(1+z)}{z},\qquad G(0)=1 .
$$

For $z>-1$, $G'(z)=-\int_0^1 u(1+uz)^{-2}du<0$. One exact trip therefore recovers the component of $\mathbf b$ along its guide. Three linearly independent directions determine $\mathbf b$. Two directions cannot guarantee identification for every field, even if the first result determines the second direction. Supply the first reading $AR$, choose the second direction by that rule, and take a unit vector $n$ perpendicular to both directions. The two admissible fields $\mathbf b=\pm k n$ both give $AR$ on both trips and have different rates at the marked point $Rn$. Each counted trial permits one directed guide, one turning point and one accumulated reading.

For orthonormal guides with an absolute timing error at most $\epsilon$ per trip, clip each normalized reading to $G([-kR,kR])$ before inversion. Since $-G'(z)\ge1/[2(1+kR)^2]$, the Euclidean error over all three recovered components is at most $2\sqrt3(1+kR)^2\epsilon/(AR^2)$. The bound increases as the guides shrink. It depends on the timing precision of the travelling clock and on the distance travelled along each guide.

<a id="ou-native-einstein-right-turn-clock-slice"></a>

**Which direction of a rate field does agreement between a direct route and a two-leg right turn test?** In the [stationary vacuum rate family](#ou-native-optical-einstein-clock), $F(\mathbf x)=1+\mathbf b\cdot\mathbf x$ and $\Omega=1/F$. Travel from the origin to $R(e_1+e_2)$, where $e_1,e_2$ are marked orthogonal unit vectors. Two clocks leave at the same event and meet again after coordinate time $T$. The direct clock moves uniformly at $\sqrt2 R/T$. The folded route travels distance $R$ along $e_1$ and then $R$ along $e_2$, at speed $2R/T<c$ on each leg. Assume $\rho=\sqrt2 R|\mathbf b|<1$. To compare the rate profiles sampled by the two routes, divide each proper time by its calibrated speed factor and the duration, writing $M=\tau/(T\sqrt{1-v^2/c^2})$.

`ARGUED` Write $u=t/T$ and $b_j=\mathbf b\cdot e_j$. Use $D$ for the direct route and $B$ for the folded route. We have $M=\int_0^1du/F(\mathbf x(u))$. At each common coordinate time the difference between the two factors is $F_B-F_D=R(b_1-b_2)\min(u,1-u)$, giving

$$
M_D-M_B=R(b_1-b_2)\int_0^1\frac{\min(u,1-u)}{F_D F_B}\,du .
$$

The integral is strictly positive. The corrected readings agree exactly when $b_1=b_2$. Exchanging the order of the two axes on the folded route reverses the sign of the difference. Along both routes $1-\rho\le F\le1+\rho$, and $\int_0^1\min(u,1-u)du=1/4$. The magnitude lies between $R|b_1-b_2|/[4(1+\rho)^2]$ and $R|b_1-b_2|/[4(1-\rho)^2]$. With $\mathbf b$ fixed and the guides shrinking, $(M_D-M_B)/R$ tends to $(b_1-b_2)/4$.

Testing all pairs from three orthonormal axes gives three equalities precisely when $b_1=b_2=b_3$. For example, $\mathbf b=k(1,1,1)/\sqrt3$ gives exact equality on every one of these right-turn tests while the stationary rate varies along the body diagonal. The equality concerns the corrected readings. Each raw proper time also includes its own speed factor, and both readings can be compared at the same reunion event.

<a id="ou-native-einstein-three-right-turn-axes"></a>

**Which three marked right turns detect every direction of the rate field?** `MODEL` Repeat the [direct and folded clock comparison](#ou-native-einstein-right-turn-clock-slice) at the same $R,T$ for three settings. Start with the marked ordered axes $(i,j)$. The §38.18 conjugations at addresses $30030$ and $910$ have rotors $(1+i+j+k)/2$ and $(1+i-j+k)/2$. They send $(i,j)$ to $(j,k)$ and $(k,-i)$ respectively. The gates select orientations of the guides. The experiment separately prescribes their spacetime paths and moving clocks. [Native axis cycles](appendix-a-hopf-fiber-clocks.md#ou-fiber-clock-gradient)

`ARGUED` Let $H$ have one row $e-f$ per ordered setting. Here the rows are $(1,-1,0),(0,1,-1),(1,0,1)$. For $s=(1,-1,1)^{\mathsf T}$, the Gram matrix $HH^{\mathsf T}=I+ss^{\mathsf T}$ has eigenvalues $1,1,4$. The smallest singular value $1$ is optimal among all three-setting designs with equally weighted signed coordinate axes and perpendicular legs. Each row has two nonzero entries of magnitude one. Rows with different supports share one coordinate and have inner product $\pm1$. Three rows on the same support lie in a plane. Thus some two rows have inner product $d$ with $|d|\ge1$. The smaller eigenvalue of their $2$-by-$2$ Gram matrix is $2-|d|$, bounding the full smallest eigenvalue from above.

Write $\delta_\ell=M_D-M_B$ for each corrected reading and $\rho=\sqrt2 R|\mathbf b|<1$. Its positive integral factor gives $|\delta_\ell|\ge R|(H\mathbf b)_\ell|/(4(1+\rho)^2)$. Hence
$$
\|\delta\|_2\ge\frac{R|\mathbf b|}{4(1+\rho)^2},\qquad
\max_\ell|\delta_\ell|\ge\frac{R|\mathbf b|}{2\sqrt{11}(1+\rho)^2}.
$$
For the second bound, $(HH^{\mathsf T})^{-1}=I-ss^{\mathsf T}/4$. The convex function $\|H^{-1}y\|_2^2$ reaches a maximum on the unit cube at a vertex. There it equals $3-(s^{\mathsf T}y)^2/4$, with maximum $11/4$. The largest-channel bound has a sharp leading coefficient for this design as $R\to0$ with $\mathbf b$ fixed. Along $(3,1,-1)/\sqrt{11}$ all three row projections equal $2/\sqrt{11}$, and each integral factor tends to $1/4$. If each corrected contrast has absolute error at most $\epsilon$, a lower bound greater than $2\epsilon$ separates every possible record of this field from every possible record of the constant-rate field.

<a id="ou-native-mirror-clock-einstein-hessian"></a>

**What does the sum of the two opposite orders of a right turn measure?** `MODEL` Consider the wider family of stationary spacetimes $g=\Omega(\mathbf x)^2\eta$, where $\eta$ is Minkowski and $\Omega>0$ is three times continuously differentiable. Use one marked optical Cartesian chart. Calibrate at the starting point $p$ by its stationary clock and set $f(\mathbf x)=\Omega(\mathbf x)/\Omega(p)$. Use the schedules of the [right-turn comparison](#ou-native-einstein-right-turn-clock-slice), with $R$ measured in the fixed optical chart. Divide each elapsed proper time by $\Omega(p)T\sqrt{1-v^2/c^2}$ to obtain the route average $M=\int_0^1 f(\mathbf x(u))du$, with $u=t/T$. For orthogonal unit vectors $e,j$, the direct route is $\mathbf x_D=p+Ru(e+j)$. The folded routes start along $e$ and $j$, respectively. With $w=e-j$ and $m(u)=\min(u,1-u)$ their coordinates are $\mathbf x_\pm=\mathbf x_D\pm R m(u)w$.

`ARGUED` From the three reunion clocks form the half-difference $O=(M_+-M_-)/2$ and the mean folded reading minus the direct reading $E=(M_++M_-)/2-M_D$. Expand on either side of the direct route in direction $w$. Since $\int_0^1m\,du=1/4$ and $\int_0^1m^2\,du=1/12$, this gives

$$
O=\tfrac R4\,df_p(w)+O(R^2),\qquad E=\tfrac{R^2}{24}\,\nabla^2 f_p(w,w)+O(R^3).
$$

Here $\nabla^2$ denotes ordinary spatial second derivatives in the fixed chart. Since $f(p)=1$, the clock combination

$$
Q(w)=\lim_{R\to0}\frac{24}{R^2}\left(E-\tfrac43 O^2\right)
=-\nabla^2(1/f)_p(w,w)
$$

tests the second derivative of the reciprocal rate. Take $w=e_i+e_j$ and $e_i-e_j$ for $i<j$, reversing the second guide to obtain the plus sign. The six readings determine the entire symmetric matrix. The difference between signs gives four times the corresponding off-diagonal entry. Their half-sum gives a sum of two diagonal entries, and the three such sums determine all three diagonal entries.

Passing all six tests at one point determines the second derivatives there. For example, $\Omega=1+\lambda x_1^3>0$ near the origin with $\lambda\ne0$ passes all six there. Repeating the measurements throughout a connected open region uses $1/f=\Omega(p)/\Omega$. All readings vanish everywhere exactly when $1/\Omega$ is affine in the fixed coordinates. This recovers the form of the [stationary conformal vacuum family](#ou-native-optical-einstein-clock). A prescribed cosmological constant further requires the affine slope to have the correct magnitude, which can be checked by first-order clock measurements. Finite arcs approximate the limits above.

<a id="ou-native-mirror-clock-resolution"></a>

**At what arc size can a noisy clock resolve second-order changes in its rate?** Repeat the [three reunion routes](#ou-native-mirror-clock-einstein-hessian) after reversing both guide directions. This gives six normalized clock readings on opposite sides of the same source. Write $O_R,E_R$ for the half-difference and mean folded reading minus the direct reading in the original orientation, and $O_{-R},E_{-R}$ after reversal. Form $v=(O_R-O_{-R})/2$ and $u=(E_R+E_{-R})/2$. On a ball containing the six routes assume $|\nabla f|\le G$ and operator-norm bounds $D_3,D_4$ on its third and fourth derivatives.

`ARGUED` Take the half-difference and half-sum of $f(p+\mathbf x)$ and $f(p-\mathbf x)$. The remainder after the linear term of the half-difference is at most $D_3|\mathbf x|^3/6$. The remainder after the quadratic expansion of the half-sum is at most $D_4|\mathbf x|^4/24$. Since $|\mathbf x|\le\sqrt2 R$ and $w=e-j$,

$$
\left|v-\tfrac R4 df_p(w)\right|\le \tfrac{\sqrt2}{3}D_3R^3,\qquad
\left|u-\tfrac{R^2}{24}\nabla^2 f_p(w,w)\right|\le \tfrac13 D_4 R^4 .
$$

Both $|v|$ and $|Rdf_p(w)/4|$ are at most $\sqrt2 GR/4$. If each normalized reading has absolute error at most $\sigma$, the errors in $u,v$ are at most $2\sigma,\sigma$, respectively. Compute $\widehat Q=24(u_{\rm obs}-4v_{\rm obs}^2/3)/R^2$ from the measurements. Factoring the difference of squares gives the bound for $Q(w)$ above

$$
|\widehat Q-Q(w)|\le BR^2+\frac{48\sigma+32\sigma^2}{R^2}+
\frac{16\sqrt2 G\sigma}{R},\qquad B=8D_4+\tfrac{32}{3}G D_3 .
$$

For $B>0$ one may take $R=((48\sigma+32\sigma^2)/B)^{1/4}$ if the guide region allows it. With fixed derivative bounds the resulting error is $O(\sqrt\sigma)$. Here $\sigma$ bounds each elapsed time after normalization by its speed factor and time scale.

Two indistinguishable preparations give a matching order. Let $a=w/\sqrt2$, $D_4>0$, $0<\sigma<1$, $\ell=(\sigma/(2D_4))^{1/4}$, and take

$$
f_\pm(p+\mathbf x)=1\pm\tfrac{\sigma}{2}
\bigl(1-\cos(\mathbf x\cdot a/\ell)\bigr).
$$

Both positive rates equal one at $p$ and have vanishing gradient there. Their fourth-derivative norms are at most $D_4$. They satisfy any fixed positive bounds $G,D_3$ for sufficiently small $\sigma$. The normalized average on every guide lies within $\sigma$ of one, so the entire constant record is consistent with either model. Yet the two $Q(w)$ values are $\pm\sqrt{2D_4\sigma}$. When the reading errors may be correlated, adding more routes with the same kind of readout cannot improve the worst-case error order.

<a id="ou-native-signed-zero-mirror-clock"></a>

**Can clocks storing only Riemann-zero phases test the second derivative of the reciprocal rate?** For the [three corrected readings of the mirrored turn](#ou-native-mirror-clock-einstein-hessian) $M_+,M_-,M_D$, choose a pair of ordinates $\pm\gamma$, $\gamma>0$, from the book's frozen classical RH input. First retain the positive-height label and choose a calibrated gain giving $\kappa=g\gamma\ne0$. Store $U_j=\exp(i\phi+i\kappa M_j)$ on each route. The shared reference phase $\phi$ in a trial may be unknown. Take the imaginary parts of two products

$$
o=\frac{\Im(U_+\bar U_-)}{2\kappa},\qquad
e=\frac{\Im(U_+U_-\bar U_D^{\,2})}{2\kappa}.
$$

`ARGUED` The common reference phase cancels in each product. Put $O=(M_+-M_-)/2$ and $E=(M_++M_-)/2-M_D$. The two readings equal $\sin(2\kappa O)/(2\kappa)$ and $\sin(2\kappa E)/(2\kappa)$. At fixed gain, $O=O(R)$ and $E=O(R^2)$. The bound $|\sin x-x|\le |x|^3/6$ gives $o-O=O(R^3)$ and $e-E=O(R^6)$. The limit of $24(e-4o^2/3)/R^2$ thus recovers $Q(w)$ above, using phase products throughout.

If both heights have equal weight and the sign goes unrecorded, the result depends on what else the instrument retains. Take $f_1=(1+\mathbf b\cdot\mathbf x)^{-1}$ and $f_2=2-f_1$ on a ball where both are positive, calibrated at the origin. Every corrected route gives $M_j^{(2)}=2-M_j^{(1)}$. Suppose one common sign $S=\pm1$ is equally likely in each trial and the instrument reads only the inter-route phases $e^{iS\kappa(M_j-M_l)}$. Their full joint distribution is identical in the two models, with sign reversal pairing every record of that trial. For repeated observations the same argument applies if the full sequence of signs has a law invariant under simultaneous reversal. Independent fair signs on successive trials satisfy this condition. At the origin the first model gives $Q_1(w)=0$, while the second gives $Q_2(w)=-4[df_1(w)]^2$. The observations therefore leave the two second-order clock laws indistinguishable whenever $\mathbf b\cdot w\ne0$.

A phase reference supplies an additional reading. For the phase difference $\kappa d$, insert a known quarter-period bias before pairing the heights, with $S$ multiplying the bias as well. The paired reading becomes $\cos(\kappa d+\pi/2)=-\sin(\kappa d)$. For the reflected fields above, choose $d=M_+-M_-$. If $\mathbf b\cdot w\ne0$, this sine reading is nonzero for sufficiently small $R$ and resolves the two models. Multiplication by $i$ after pairing gives $i\cos(\kappa d)$. The protocol uses the signed zero ordinates, their common sampling rule and the point where the reference enters the measurement.

<a id="ou-native-timelike-double-scale"></a>

**If each leg of a turn lasts twice as long in proper time, does the direct clock also read twice as much?** `MODEL` Set $c=1$ in a Lorentzian spacetime of constant sectional curvature $\kappa$. At an event $B$ choose two future unit timelike vectors $U,V$. Define the bend rapidity by $g(U,V)=-\cosh\eta$ and write $k=\cosh(\eta/2)$. An ideal clock travels from $A_h=\exp_B(-hU)$ to $B$ and on to $C_h=\exp_B(hV)$ in proper time $2h$. A second clock measures the direct timelike geodesic duration $d(h)$ between the same events. Repeat with the same two tangents and proper duration $2h$ per leg. Use a convex normal neighborhood throughout, with positive curvature for de Sitter spacetime. The tangents are four-velocities. A right angle in a spatial guide requires a separate calibration.

Put $R=1/\sqrt{|\kappa|}$, with $S=\sinh$, $C=\cosh$ for positive curvature and $S=\sin$, $C=\cos$ for negative curvature. Taking the ambient inner product of the endpoints on the standard quadric gives $C(d(h)/R)=C(h/R)^2+\operatorname{sgn}(\kappa)\cosh\eta\,S(h/R)^2$. The double-angle identity then gives
$$
S\!\left(\frac{d(h)}{2R}\right)=k S(h/R),\qquad d(h)=2kh\quad(\kappa=0).
$$

`ARGUED` A nonzero bend has $k>1$. At $x=h/R>0$, the second derivative of $\operatorname{arsinh}(k\sinh x)$ is $k(1-k^2)\sinh x/(1+k^2\sinh^2x)^{3/2}<0$. That of $\arcsin(k\sin x)$ is $k(k^2-1)\sin x/(1-k^2\sin^2x)^{3/2}>0$. In the latter case use the local principal branch with $2x<\pi/2$ and $k\sin(2x)<1$. Both functions vanish at zero, so
$$
d(2h)-2d(h)
\begin{cases}<0,&\kappa>0,\\=0,&\kappa=0,\\>0,&\kappa<0.\end{cases}
$$

For small $h$ the difference is $-2\kappa(k^3-k)h^3+O(h^5)$. Flat spacetime already gives a clock difference $d(h)-2h=2(k-1)h$. Comparing the two scales cancels this contribution from the bend. If $\eta=0$, the routes coincide and the difference between scales vanishes for every curvature. This experiment uses travelling clocks. A regional comparison of stationary rates also requires the two observers' worldlines and a protocol for exchanging signals.

<a id="ou-native-right-turn-observer"></a>

**Which observers see the same bend as a right angle?** At the turn in the [two-scale clock experiment](#ou-native-timelike-double-scale), write the incoming and outgoing future unit four-velocities as $U=(k,s,\mathbf0)$ and $V=(k,-s,\mathbf0)$, with $k=\cosh(\eta/2)$, $s=\sinh(\eta/2)>0$, and at least two spatial dimensions. They determine $\Gamma=-g(U,V)=2k^2-1$. Take an observer of future unit velocity $W=(w_0,w_1,\mathbf w_\perp)$. Put $\gamma_U=-g(U,W)$ and $\gamma_V=-g(V,W)$. The observed spatial directions lie along $U-\gamma_U W$ and $V-\gamma_V W$.

`ARGUED` The inner product of these projected vectors is $\gamma_U\gamma_V-\Gamma$. Substituting $w_0^2=1+w_1^2+|\mathbf w_\perp|^2$ gives the condition for a right angle,
$$
w_1^2+k^2|\mathbf w_\perp|^2=s^2 .
$$
Exclude the two tips $W=U,V$, where one leg is at rest and has no spatial direction. Observers inside the ellipsoid see an obtuse angle, and those outside see an acute angle. Requiring equal speeds for the two legs gives $\gamma_U=\gamma_V$, hence $w_1=0$ and $|\mathbf w_\perp|=s/k$. Each leg then has squared speed $1-1/\Gamma$. With just one spatial dimension the only solutions are the two excluded tips.

For example, at $k=5/4$ an equal-speed observer measures a right angle and speed $3/\sqrt{17}$ on each leg. In flat spacetime the broken clock records $2h$ and the direct clock $5h/2$. Changing observer changes the spatial angle. The proper times on the two worldlines can be compared at reunion and are invariant under that change.

<a id="ou-native-timelike-sectional-clock"></a>

**If curvature varies across space, what does shrinking a pair of reunion experiments measure?** Keep the [turn event and both unit tangents](#ou-native-timelike-double-scale) fixed in a smooth Lorentzian metric. Let $d(h)$ be the local direct proper time from $\exp_B(-hU)$ to $\exp_B(hV)$. Write $k=\cosh(\eta/2)>1$ and let $K$ be the sectional curvature at $B$ of the timelike plane spanned by $U,V$. Use the convention $\mathcal R(U,V,V,U)=K[g(U,U)g(V,V)-g(U,V)^2]=-K\sinh^2\eta$. In normal coordinates at $B$ the signed squared geodesic interval satisfies
$$
-d(h)^2=-4k^2h^2-\tfrac13 h^4\mathcal R(U,V,V,U)+O(h^5).
$$

The fourth-order term comes from integrating the quadratic curvature term of the metric along the straight coordinate chord. The true geodesic differs from this chord by $O(h^3)$, and the first variation of flat energy at the chord vanishes with endpoints fixed. The fourth-order coefficient therefore agrees. [Geodesic interval expansions in normal coordinates](https://arxiv.org/abs/0903.2087)

`ARGUED` Taking the positive square root and using $\sinh^2\eta=4k^2(k^2-1)$ gives $d(h)=2kh-K(k^3-k)h^3/3+O(h^4)$. The bend rapidity can be estimated from the same two measurements. Put
$$
\widehat k=\frac{8d(h)-d(2h)}{12h},\qquad
\widehat K=-\frac{d(2h)-2d(h)}{2h^3(\widehat k^3-\widehat k)}.
$$

For a fixed nonzero bend, $\widehat k=k+O(h^3)$ and $\widehat K=K+O(h)$. If each proper-time reading has absolute error at most $\epsilon$, the noise in $\widehat k$ is at most $3\epsilon/(4h)$. Before division by the bend factor, the noise in $[d(2h)-2d(h)]/(2h^3)$ is at most $3\epsilon/(2h^3)$. Taking the bend towards zero also sends $\widehat k^3-\widehat k$ towards zero in the noiseless limit. Shrinking the arcs selects the local curvature of this tangent plane, while fixed clock precision limits the usable scale.

<a id="ou-native-coherent-two-route-clock"></a>

**If the phase at an interference port has zero frequency slope, did either clock record elapsed time?** `MODEL` Recombine two prescribed routes coherently and use an angular frequency $\omega$ to label the proper times $\tau_1,\tau_2$ by phases. Keep the complex arm amplitudes $a,b$ fixed as the frequency is scanned, with $a+b\ne0$. Measure both quadratures against a known phase reference and normalize by the zero-frequency amplitude to obtain
$$
A(\omega)=\frac{a e^{i\omega\tau_1}+b e^{i\omega\tau_2}}{a+b}.
$$
This experiment adds amplitudes from two selected guides. Applying a Feynman path integral to a broader class of histories also requires their action and a preparation specifying which histories contribute. [Feynman's path amplitudes](https://doi.org/10.1103/RevModPhys.20.367)

`ARGUED` The zero-frequency phase slope is $\Re[-iA'(0)]=\Re[(a\tau_1+b\tau_2)/(a+b)]$. Interference can place it outside the interval between the clock readings. For example, take $\tau_1=1,\tau_2=2$ in common time units and $a=2/3,b=-1/3$. The normalized amplitude $A=2e^{i\omega}-e^{2i\omega}$ has $A'(0)=0$ while both proper times are positive. The physical port intensity is $|a+b|^2|A|^2$.

To test whether two contributing times are distinguishable, set $C=A A''-(A')^2$. Direct expansion gives
$$
C=-\frac{ab}{(a+b)^2}(\tau_1-\tau_2)^2 e^{i\omega(\tau_1+\tau_2)}.
$$
For an ideal continuous scan with $ab\ne0$, $C=0$ holds precisely for equal times. If $C\ne0$, evaluate $S=-iC'/C$ and $P=(A''-iS A')/A$ at zero frequency. These are the sum and product of the proper times. Their unordered values are the roots of $z^2-Sz+P=0$. The example gives $C(0)=2,S=3,P=2$. With intensity measurements alone, shifting both times by $\delta$ multiplies $A$ by $e^{i\omega\delta}$ and preserves the entire intensity curve. If an arm has zero amplitude at the port, its time is also inaccessible there.

An intensity scan still gives the gap magnitude. With $I=|A|^2$ and $q=a\bar b/|a+b|^2$, the oscillating part is $2\Re(q e^{i\omega(\tau_1-\tau_2)})$. Wherever $I'\ne0$ the squared gap equals $-I'''/I'$, while at an extremum with $I''\ne0$ it equals $-I''''/I''$. Sampling only at multiples of $\Delta$ aliases gaps differing by $2\pi/\Delta$. To infer absolute times from the complex scan, calibrate the frequency-dependent reference delay, since an instrumental factor $e^{i\omega\delta}$ would add $\delta$ to both inferred times.

<a id="ou-native-two-route-four-frequencies"></a>

**Can four frequency settings replace a continuous phase scan?** Use the common reference of the [coherent two-route clock](#ou-native-coherent-two-route-clock) at equally spaced angular frequencies $j\Delta$. Write $A_j=\alpha z_1^j+\beta z_2^j$ with $\alpha+\beta=1$, $\alpha\beta\ne0$ and $z_\ell=e^{i\Delta\tau_\ell}$. Assume both times lie in the known half-open interval $[0,2\pi/\Delta)$. Each recovered phase root then corresponds to one time.

`ARGUED` Put $H=A_0A_2-A_1^2=\alpha\beta(z_1-z_2)^2$. If $H\ne0$, solving $A_{j+2}=S A_{j+1}-P A_j$ at $j=0,1$ gives
$$
S=\frac{A_0A_3-A_1A_2}{H},\qquad P=\frac{A_1A_3-A_2^2}{H}.
$$
The roots of $z^2-Sz+P$ recover the unordered times, and $A_0,A_1$ then give the amplitude assigned to each root. When the phases approach each other or an arm fades, the denominator has small magnitude $4|\alpha\beta|\sin^2[\Delta(\tau_1-\tau_2)/2]$. Even exact knowledge of $A_0,A_1,A_2$ can leave a continuum of solutions. Set $z_1=e^{i\theta}$ and $z_2=-e^{-i\theta}$ with $\cos\theta\ne0$, and take $\alpha=-z_2/(z_1-z_2)$ and $\beta=z_1/(z_1-z_2)$. The first three samples are always $(1,0,1)$ and the fourth is $2i\sin\theta$. For example $\theta=\pi/6$ and $\pi/3$ give different pairs of positive times with identical first three complex readings. This construction allows unknown complex amplitudes and measures both quadratures against the same calibrated reference at every setting.

Many three-reading experiments already distinguish the pair. For $m=A_1,n=A_2$ and $H\ne0$, a candidate unit root $z$ requires its partner to be $w=(n-mz)/(m-z)$. Put $c=m-\bar m n$. Expanding $|w|=1$ gives $2\Re(\bar c z)=1-|n|^2$. For $c\ne0$ this line meets the unit circle in at most two points, and each physical distinct pair uses both intersections. For $c=0$ compatible data have $|n|=1$ and the circle constraint leaves a continuum, as in the example. The absolute unnormalized arm amplitudes require the original normalization reading.

<a id="ou-native-redshift-relay-sphere"></a>

**Can direct transmission and a right-angle relay be exactly equivalent while regional clocks run at different rates?** `MODEL` Set $c=1$ and use the metric $g=L(x)^2[-dt^2+R^2 h_{\rm round}]$ on a patch of the unit sphere, where $R>0$ and $L(x)>0$ is smooth and independent of $t$. A stationary clock at $x$ accumulates $L(x)\,dt$ in a coordinate interval $dt$. Place stationary observers at $A,B,C$ so the shorter great-circle arcs $AB,BC$ meet at a right angle at $B$ and each has positive length below one quarter of a great circle. Send one beam directly from $A$ to $C$ and another through an ideal relay at $B$. The relay redirects the signal instantaneously and preserves the carrier frequency measured in its rest frame. Null geodesic paths survive conformal rescaling and the optical metric is round. Each route's coordinate light travel time is therefore $R$ times its total angular length.

`ARGUED` Let $k$ be an affinely parametrized light-ray tangent. If $\xi=L u$ is a conformal Killing field along the observer four-velocity $u$, so $\nabla_{(a}\xi_{b)}=\psi g_{ab}$, then $g(\xi,k)$ is conserved along each null geodesic. With observed frequency proportional to $\nu=-g(u,k)$, the product $L\nu$ is conserved on each leg. In the static spherical experiment $\xi=\partial_t$ is Killing. The direct and relayed **frequency ratios** are respectively
$$
\frac{\nu_C}{\nu_A}=\frac{L(A)}{L(C)},\qquad
\frac{L(A)}{L(B)}\frac{L(B)}{L(C)}=\frac{L(A)}{L(C)} .
$$

Take $L(A)=1,L(B)=2,L(C)=3/2$. Both transmissions arrive at two thirds of the emitted frequency. In the same coordinate interval the clock at $B$ accumulates twice as much proper time as the one at $A$. If the signals depart simultaneously, the direct beam arrives first. Stationarity permits the frequency ratios to be compared even at these different reception times. The metric and relay rule specify which observable composes along the route and which pair of clocks records a regional difference. [Clock comparisons and the relativistic redshift potential](https://doi.org/10.1103/PhysRevD.95.104037)

<a id="ou-native-nine-null-redshift-probes"></a>

**How many light-ray directions test the endpoint frequency law at a single event?** For the [relayed redshift experiment](#ou-native-redshift-relay-sphere) fix a smooth candidate field $\xi=L u$. In an orthonormal tetrad normalize the affine light tangent to $k=(1,\mathbf n)$ with $|\mathbf n|=1$. The local observable is $F(\mathbf n)=-d(L\nu)/d\lambda=H(k,k)$, where $H_{ab}=\nabla_{(a}\xi_{b)}$ and frequency units give $\nu=-g(u,k)$. Testing for zero in all directions tests the conformal Killing equation $H=\psi g$ at this event.

`ARGUED` In three spatial dimensions first read the six signed coordinate axes. Put $T_i=[F(e_i)+F(-e_i)]/2=H_{00}+H_{ii}$ and $D_i=[F(e_i)-F(-e_i)]/4=H_{0i}$. Then take three body diagonals $\mathbf n=\mathbf s/\sqrt3$ with successive sign vectors $(+,+,+),(+,-,-),(-,+,-)$. For each sign vector compute
$$
y(\mathbf s)=\tfrac32\left[F(\mathbf s/\sqrt3)-\tfrac13\sum_iT_i-\tfrac2{\sqrt3}\sum_i s_iD_i\right].
$$
The coefficients of the remaining unknowns $H_{12},H_{13},H_{23}$ in these three equations are $(1,1,1),(-1,-1,1),(-1,1,-1)$, a nonsingular matrix. If all nine readings vanish, all off-diagonal components vanish and $H_{ii}=-H_{00}$. The six axes alone miss, for example, $H_{12}$. A symmetric form in four dimensions has ten components. Since every multiple of $g$ disappears on every light ray, at least nine independent scalar readings are required to test this condition for arbitrary local data. One can prescribe any symmetric derivative at a point while keeping $\xi$ timelike on a neighborhood.

If every $F$ reading has magnitude at most $\epsilon$, then $|T_i|\le\epsilon$, $|D_i|\le\epsilon/2$ and $|y|\le\tfrac32(2+\sqrt3)\epsilon$. Adding or subtracting pairs of the three equations bounds each spatial off-diagonal entry by the same bound. These measurements are directional derivatives at the specified event and frequency normalization. An endpoint law across a region requires the local condition along the rays throughout that region.

<a id="ou-native-affine-timestamp-transfer"></a>

**Can direct and two-stage clock comparisons agree everywhere when both rates and clock origins vary?** `MODEL` On each edge of the twelve-ray graph convert stationary clock timestamps by $f_{pq}(t)=a_{pq}t+b_{pq}$, with $a_{pq}>0$ and the inverse map on reversal. Assume the readings refer to the same synchronization event or that the signal travel delays have been corrected. On each genuine triangular face compare $f_{pr}$ with $f_{qr}\circ f_{pq}$ at two distinct starting timestamps. Both conversions are affine, so equality at those two samples gives equality everywhere on the face. Testing only at a starting time of zero allows arbitrary inconsistent slopes to pass if all intercepts vanish.

`ARGUED` Passing these comparisons on the $48$ true faces implies there are site rates $N_p>0$ and clock origins $u_p$ satisfying
$$
f_{pq}(t)=\frac{N_q}{N_p}(t-u_p)+u_q .
$$
The transfer around the generator of the fundamental group squares to the identity. An orientation-preserving real affine map with this property satisfies $a^2=1$ and $(1+a)b=0$, hence $a=1,b=0$. Every loop transfer is consequently the identity. Transferring the reading of one reference clock to each site along any path gives $t_p=N_pt_{\rm ref}+u_p$, yielding the formula. For example take three clocks reading $t_{\rm ref},2t_{\rm ref}+1,3t_{\rm ref}-2$. The direct conversion from the first to the third is $3t-2$. Converting first to $2t+1$, then multiplying by $3/2$ and subtracting $7/2$, gives the same timestamp. [Extra dwells at two sites and local clock rates](#ou-native-differential-dwell)

Now suppose the instrument keeps only a dial position of period $L_p>0$, and require a single source revolution to match a single target revolution, $f_{pq}(t+L_p)=f_{pq}(t)+L_q$. The slope is then fixed at $L_q/L_p$. Dividing each clock reading by its own period converts every edge transfer to an additive shift on the unit circle. Twice the shift around the same generator must be a whole number of turns, so one traversal can give zero or half a turn. Both possibilities occur in the preceding twelve-ray face tables. Globally consistent real timestamp transfers allow different local rates. A wrapped dial needs an additional generator reading to determine its global offset within a period.

<a id="ou-native-monotone-clock-tests"></a>

**If the rate varies with the clock reading, can local two-stage transfers still define a global real time?** `MODEL` Let each $f_{pq}$ be a strictly increasing homeomorphism of the real time axis, with the inverse on reversal. Suppose direct and two-stage transfers agree **as functions on the whole time axis** on all $48$ genuine faces. There are still site calibrations $g_p$ such that $f_{pq}=g_q\circ g_p^{-1}$. For an increasing real-line homeomorphism $F$, the inequality $F(t)>t$ implies $F(F(t))>F(t)>t$. A strict inequality in the other direction propagates as well. The generator transfer satisfies $F^2=\mathrm{id}$, so it fixes every timestamp. Transferring readings from a reference vertex gives the same $g_p$ along every route to $p$.

Finite sampling now certifies less. Perform any finite set of timestamp comparisons on the identity edge table and choose a small open interval avoiding all timestamps that occurred. On one edge replace the conversion by $t\mapsto t+\lambda\psi(t)$ with a nonzero smooth function $\psi$ supported in the interval and $|\lambda|\sup|\psi'|<1$. Use its inverse on reversal. Every sampled value is preserved, but a genuine face containing that edge has a discrepancy within the interval. Even a deterministic protocol choosing each new query from the preceding readings has such a counterexample on its finite identity transcript.

`ARGUED` A derivative calibration supplies a bound between neighboring readings. On a source-clock interval $[u,v]$ write $D(t)=f_{qr}(f_{pq}(t))-f_{pr}(t)$ and suppose $|D''|\le B$ with $|D|\le\epsilon$ at both endpoints. Subtract the linear interpolant of $D$ and bracket the remainder by two parabolas using the second-derivative bound. This gives
$$
|D(t)|\le\epsilon+\tfrac B2(t-u)(v-t)\le\epsilon+B(v-u)^2/8 .
$$
On this interval take a direct transfer of constant positive slope $m$ and let the two-stage transfer exceed it by $\epsilon+B(t-u)(v-t)/2$. Taking $m>B(v-u)/2$ keeps both increasing and attains the bound at the midpoint. If each of the three maps has $|f'|\le M, |f''|\le K$ on the required domains, including the intermediate image, the chain rule gives $B=K(M^2+M+1)$. The bound applies to timestamp discrepancies on the specified face.

<a id="ou-native-iterated-real-clock-error"></a>

**If two transfers around a loop nearly return a timestamp, how far can one transfer move it?** `MODEL` Fix a strictly increasing real timestamp transfer $F$ around one loop, using the same calibration on every traversal. In the units of the starting clock write $d_n(t)=F^n(t)-t$. This is the discrepancy after converting the timestamp of the same event around the loop $n$ times. If $F(t)>t$, each further increment has the same sign, and the same reasoning applies for $F(t)<t$. Thus $|d_1(t)|\le |d_2(t)|$. The double traversal bounds the one-traversal error.

`ARGUED` If the measured slopes obey $0<m\le F'\le M$ between $t$ and $F(t)$, the mean value theorem bounds the second increment between $m$ and $M$ times the first in magnitude. Hence
$$
\frac{|d_2(t)|}{1+M}\le |d_1(t)|\le\frac{|d_2(t)|}{1+m}.
$$
If the slope bounds cover all the relevant intervals up to the $n$th traversal, then $|d_n(t)|/|d_1(t)|$ lies between $\sum_{j=0}^{n-1}m^j$ and $\sum_{j=0}^{n-1}M^j$ whenever $d_1(t)\ne0$. Affine transfers of slope $m$ or $M$ attain the endpoints.

Without a slope calibration, even measurements over the entire time axis admit no universal improvement on the factor one. Take a smooth nonnegative function $\phi$ of integral one supported in an interval shorter than one. Choose $\delta>0$, define an increasing real time coordinate by $g'=\delta+\phi$, and set $F(g(x))=g(x+1)$. The maximum shifts in one and two traversals are the maximal integrals of $g'$ over intervals of lengths one and two, giving $1+\delta$ and $1+2\delta$. Their ratio can approach one. A dial reporting phase within a period can return exactly after two half-turns while a single transfer shifts by half a period. The real-time error bounds use unwrapped timestamps.

<a id="ou-native-rate-triangle-composition"></a>

**Can local clock rates vary while every direct comparison agrees with two comparisons in succession?** `MODEL` On the [twelve rays of the fixed-overlap walk](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md#ou-native-sampled-lift-kernel), assume that the two lifts of each ray give the same stationary clock reading. For each adjacent pair $p,q$, repeat the preparation, adding the same coordinate wait $D>0$ to both arms while preserving the elapsed times on their moving legs. Compare the carried clocks at a common reunion event in each run. If the additional stationary readings are $\Delta_p,\Delta_q>0$, the change in contrast is $d(D)-d(0)=\Delta_q-\Delta_p$, yielding $R_{pq}=1+[d(D)-d(0)]/\Delta_p$. Only the pair of runs needs a common dwell standard. Use one calibration per edge and set $R_{qp}=1/R_{pq}$. There are $48$ undirected edges. If one positive rate $N(p)$ per site explains the data, then $R_{pq}=N(q)/N(p)$. Transferring the rate from $p$ to $r$ via $q$ multiplies the two measured ratios.

`ARGUED` Direct and two-stage transfers need to be compared on just $37$ three-edge cycles of the ray graph. Each edge reading comes from its own clock comparison. Some of these cycles use geometrically collinear rays, and the two paths can have opposite signed lifts. Write $A,B,C$ for the three parts of four rays each. Every pair from different parts is adjacent. Choose representatives $a,b,c$. Fix $N(a)=1$, use the eight edges from $a$ into $B,C$, then use the three edges from $b$ to the other vertices in $A$. These readings set all twelve rates. Check the remaining edges in three stages. The $16$ triangles $(a,B_i,C_j)$ cover every edge from $B$ to $C$. The $12$ triangles $(A_i,b,C_j)$ with $A_i\ne a$ cover the remaining edges from $A$ to $C$. The $9$ triangles $(A_i,B_j,c)$ with $A_i\ne a,B_j\ne b$ cover the remaining edges from $A$ to $B$. In each case test $R_{pq}R_{qr}=R_{pr}$. All tests pass exactly when the reconstructed $N$ accounts for every edge. The product along any closed route is then one.

The log edge readings have $48$ independent coordinates. The twelve log rates have $11$ degrees of freedom after removing a common offset, so a linear cycle test requires at least $37$ independent constraints. Assigning rates $1,2,3$ to the three parts gives a direct reading of $3$ from $A$ to $C$ and a two-stage reading of $2\cdot(3/2)=3$ through $B$. Local rates vary and both comparisons agree everywhere. Elapsed proper time along a moving worldline also requires a velocity schedule and a metric.

<a id="ou-static-three-clock-curvature"></a>

**Can three stationary clocks distinguish an accelerated frame's rate gradient from curvature?** `MODEL` In a static $1+1$ dimensional spacetime strip, let $s$ be measured proper spatial arclength and take the line element $-c^2N(s)^2dt^2+ds^2$, with $N>0$. Place clocks at $-h,0,h$. Compare dwell times over the same coordinate duration and normalize to the central clock to obtain $r_\pm=N(\pm h)/N(0)$. Use $[\nabla_\mu,\nabla_\nu]V^\alpha=R^\alpha{}_{\beta\mu\nu}V^\beta$ and $R_{\beta\nu}=R^\alpha{}_{\beta\alpha\nu}$. The connection coefficients $\Gamma^t{}_{ts}=N'/N$ and $\Gamma^s{}_{tt}=c^2NN'$ give scalar curvature $R=-2N''/N$ for this two-dimensional metric. The signed proper acceleration of a stationary observer is $c^2N'/N$, so a positive affine lapse can produce a rate gradient in flat spacetime. [Dwell-clock rate ratios](#ou-native-differential-dwell) · [Clocks in a Rindler frame, Appendix A](https://doi.org/10.1103/PhysRevX.10.021014)

`ARGUED` At finite spacing the clocks give the following reading. Integrating $N''$ against the triangular weight on the two half-intervals gives the exact identity
$$
R_h=-\frac{2}{h^2}(r_++r_--2)
=\int_{-h}^h\frac{h-|s|}{h^2}\,\frac{N(s)}{N(0)}R(s)\,ds .
$$
An exact $R_h\ne0$ certifies curvature of the same sign somewhere on the arc. For $N$ four times continuously differentiable put $B_4=\sup_{[-h,h]}|N^{(4)}|/N(0)$. Taylor expansion at the center cancels the odd terms and gives $|R_h-R(0)|\le B_4h^2/6$. If each reported normalized rate ratio has absolute error at most $\eta$ and $h$ is known exactly, the total error bound for the central curvature is $B_4h^2/6+4\eta/h^2$. A measured value whose magnitude exceeds that bound determines the sign of the central curvature.

Write $z=s/h$. Take $N_0=1+z/4$ and $N_\pm=1+z/4\pm z^2(1-z^2)/8$. All three positive functions give the same clock readings $(3/4,1,5/4)$ and the same ratio $5/3$ between the outer clocks. The flat lapse $N_0$ and both alternatives give $R_h=0$, yet the latter have central curvatures $\mp1/(2h^2)$. Both attain the truncation bound. If the curvature is independently known to be constant on the strip, one measurement suffices for exact inversion. Set $u=(r_++r_-)/2$. The equation $N''+(R/2)N=0$ gives $R=2(\arccos u)^2/h^2$ for $u<1$, $R=0$ at $u=1$ and $R=-2(\operatorname{arcosh}u)^2/h^2$ for $u>1$. With positive curvature, positivity of $N$ on the entire interval forces $h\sqrt{R/2}<\pi/2$, fixing the branch of the inverse cosine.

<a id="ou-native-minimax-clock-cycle"></a>

**With noisy rate ratios, can twelve clocks account for all the readings?** `MODEL` Write $x_{pq}=\log R_{pq}=-x_{qp}$ on each edge. Assigning a log rate $u(p)$ to every vertex predicts $u(q)-u(p)$ for each comparison. Let $E=\min_u\max_{pq}|x_{pq}-u(q)+u(p)|$ be the smallest log tolerance that fits all edges at once.

`ARGUED` Sum the oriented readings around a cycle $C$. All predicted differences cancel. The measured sums give the exact answer
$$
E=\max_C\frac{\left|\sum_{pq\in C}x_{pq}\right|}{|C|},
$$
where $C$ ranges over simple cycles and $|C|$ is the number of edges. Every edge tolerance bounds this maximum from above. Conversely, let $E_0$ denote the maximum and give each directed edge weight $x_{pq}+E_0$. Every directed cycle has nonnegative weight. Add a source with a zero-weight edge to each vertex, and take shortest-path distances as $u$. Then $u(q)-u(p)\le x_{pq}+E_0$, and the reverse edge supplies the lower bound. The clock rates admit a common scale factor. If the instrument guarantees that each ratio is within a factor $e^\eta$ of its true value, the readings are compatible with a set of site rates exactly when $E\le\eta$.

A test of three-edge cycles gives sharp bounds. Let $\delta$ be the largest absolute oriented sum on the $64$ triangles that use one vertex from each part. Then $\delta/3\le E\le\delta$. A cycle of $m$ edges using two parts can be joined to any vertex of the third part to form $m$ triangles. A cycle using all three parts splits into $m-2$ triangles. If one color occurs once, form a fan from that vertex. If every color occurs at least twice, some vertex has neighbors of different colors, since otherwise the cycle alternates between two colors. Remove that vertex and proceed by induction on the remaining three-color cycle. Interior edge readings cancel when the triangles are added. A single nonzero undirected edge attains the lower bound. For the upper bound put $+1$ around an oriented square in two parts, $-1$ on its reverse edges and zero elsewhere. The square has mean one and every triangle sum has magnitude at most one.

<a id="ou-native-noisy-anchor-triangles"></a>

**How much tolerance do we lose by testing fewer clock triangles?** `ARGUED` The $37$ comparisons chosen on the complete tripartite ray graph are exactly the triangles containing at least one of the three anchors $a,b,c$. Let $D$ be the largest absolute log cycle sum on these triangles, and let $E$ be the minimum edge tolerance for a single set of site rates. These comparisons suffice for reconstruction with exact data. For arbitrary noisy data the sharp bounds are
$$
D/3\le E\le 7D/3 .
$$

Calibrate first from $a$ to the parts $B,C$, and then from $b$ to the remaining vertices of $A$. This sets the errors on eleven tree edges to zero. The error on any edge from $B$ to $C$ is the triangle sum through $a$, with magnitude at most $D$. For an edge from $A$ to $C$, the triangle through $b$ uses one previously estimated edge, giving a bound $2D$. For an edge from $A$ to $B$, the triangle through $c$ gives $D+2D+D=4D$. Repeat the construction for all six orderings of the parts, using the same anchors. Set each log rate assignment to zero at a common reference and average the six assignments. Each edge occurs twice in each of the three roles, so its prediction error is at most $(D+2D+4D)/3$.

For sharpness choose three vertices $i,j,k$, all distinct from their respective anchors, and write $H_{ijk}=x_{ij}+x_{jk}-x_{ik}$. Each term uses just one edge. Cancellation gives
$$
H_{ijk}=H_{ajk}+H_{ibk}+H_{ijc}-H_{abk}-H_{ajc}-H_{ibc}+H_{abc}.
$$
Assign the seven measured sums on the right the values $+1$ or $-1$ according to their displayed signs, and assign zero to the other measured sums. Starting with the tree, solve for one new edge at a time to realize all thirty-seven prescribed values. The untested triangle then has $H_{ijk}=7$, forcing an error of at least $7/3$ on some edge under every site rate assignment. A single nonzero edge reading attains the lower bound. If all $64$ triangles pass the same absolute threshold, the worst-case edge tolerance falls from $7/3$ times the threshold to the threshold itself.

<a id="ou-native-face-phase-torsion"></a>

**If every native triangular face passes a phase test, can a closed route still acquire half a turn?** `MODEL` Assign a unit complex phase $z_{pq}$ to each directed edge of the twelve-ray graph, with inverse phase on reversal. A face test compares $z_{pr}$ with $z_{pq}z_{qr}$. Changing the phase origins of the detectors multiplies $z_{pq}$ by $s(q)/s(p)$ and preserves every closed product. Initially test the three-edge cycles whose signed spinors bound genuine triangular faces.

`ARGUED` Choose a unit representative $v_p$ on each ray and put $h_{pq}=\operatorname{sgn}\langle v_p,v_q\rangle$. Of the $64$ three-edge cycles, $48$ have sign product $+1$. Their representatives can be chosen to make all three overlaps $1/2$, giving a triangular face of the regular 24-cell. The other $16$ have sign product $-1$ and zero Gram determinant, so their rays lie on one real projective line. The two products respectively give Gram determinants $1/2$ and $0$. Radially project the boundary of the convex hull of the $24$ Hurwitz units to $S^3$ and identify antipodes. The resulting edges and triangular faces form the two-skeleton of a cell decomposition of $\mathbb RP^3$. [Faces of the regular 24-cell and the Hurwitz units](https://doi.org/10.1007/s00010-025-01162-9)

When all $48$ tests pass, the phase of a loop depends only on its homotopy class, since moving a path across a triangular face preserves phase. Conversely, choose phase origins along a spanning tree. The remaining edge phases are then determined by their loop products. Attaching the three-cells preserves the fundamental group, and the fundamental group of $\mathbb RP^3$ has order two. This leaves two classes of readings. In one, every loop gives $+1$. The other is represented by the edge signs $h_{pq}$. Take $x=1$, $y=(1+i+j+k)/2$ and $z=(1-i-j-k)/2$. Around $x,y,z,x$ the three overlap signs are $+,-,+$. This additional loop distinguishes the two classes. Going around it twice gives $+1$ in both. A positive real clock-rate ratio whose square is one must equal one, so transfers of positive stationary rates have no such half-turn ambiguity.

`MODEL` A pair of actual zero ordinates can read this sign. Draw $\Gamma=\pm\gamma$ with equal probabilities, $\gamma>0$, and retain the same ordinate along the entire route. With spectral gain $g>0$, put differential delay zero on positive edges. On each negative edge assign delay $\pi/(g\gamma)$ in one orientation and its negative on reversal. Both ordinate signs give edge phase $e^{ig\Gamma t_{pq}}=h_{pq}$, so spectral averaging preserves the extra loop's half-turn. The signed reference delays calibrate phase. Physical travel times require a separate clock model. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="ou-native-dual-gain-real-face-delay"></a>

**How accurately can two spectral gains rule out whole turns of delay on a triangular face?** `MODEL` Orient each [genuine triangular face](#ou-native-face-phase-torsion) and sum the same antisymmetric real edge delays as $\tau=t_{AB}+t_{BC}+t_{CA}$. Hold one catalogued positive zero ordinate $\gamma$ fixed. Two calibrated gains give face phases $\exp(ig\gamma\tau),\exp(ir g\gamma\tau)$ with $g>0$ and $r=\sqrt2$. If both phases equal one exactly, $g\gamma\tau/(2\pi)$ and its multiple by $r$ must be integers, hence $\tau=0$. In a noisy experiment a known bound $|\tau|\le T$ allows each face to be tested. An absolute delay bound $L$ on every edge gives $T=3L$.

Put $x=g\gamma|\tau|/(2\pi)$, $X=g\gamma T/(2\pi)$ and $b=1/(2r)$. For $0\le x<b$ both phases lie inside their first half-turn. If $X\ge b$, denote distance to the nearest integer by $\|y\|_{\mathbb Z}$ and compute
$$
d(X)=\min_{b\le x\le X}\max\{\|x\|_{\mathbb Z},\|rx\|_{\mathbb Z}\}.
$$
Enumerate integer pairs $0\le m\le\lfloor X+1/2\rfloor$, $0\le n\le\lfloor rX+1/2\rfloor$. Clip $(m+n)/(1+r)$ to $[b,X]$ to obtain $v$, then take the least value of $\max(|v-m|,|rv-n|)$ over the pairs. For fixed $m,n$ the maximum error is minimized where the two absolute deviations agree between $m$ and $n/r$, or at the nearest interval endpoint if that point falls outside.

Suppose each reported phase lies within $a$ radians of the unit phase and the instrument's angular error is at most $\eta$ per face phase. Then $a+\eta<2\pi d(X)$ guarantees $x<b$ and $|\tau|\le(a+\eta)/(r g\gamma)$. If $X<b$, the prior alone puts the delay in this local range. When a face phase is formed by multiplying three measured edge phases, the sum of their angular error bounds may be used for $\eta$. If both zero delay and a competing delay with $x\ge b$ are allowed noisy readings, the smallest error radius admitting a common report is exactly $\pi d(X)$. A midpoint of a shortest arc in each channel attains it. For a fixed pair with normalized separation $s=g\gamma|\tau-{\tau}'|/(2\pi)$, the common-report radius is $\pi\max(\|s\|_{\mathbb Z},\|rs\|_{\mathbb Z})$. Assume $2X\ge b$. Among all pairs of delays in $[-T,T]$ with normalized separation at least $b$, the smallest per-channel error radius admitting a common report is $\pi d(2X)$. For a specific pair of signed readings $\phi_j$ with gains $k_1=g\gamma$, $k_2=rg\gamma$, all feasible delays are obtained by intersecting $[-T,T]$ with both sets $\bigcup_{q\in\mathbb Z}[(\phi_j+2\pi q-\eta)/k_j,(\phi_j+2\pi q+\eta)/k_j]$. Only intervals meeting the prior need to be tested.

`CERT` Take $g=1,\ T=5.5$ and the first positive ordinate $\gamma_1=14.134725142\pm0.000000003$. For every $\gamma_1$ in this enclosure, the finite minimum occurs at $(m,n)=(12,17)$, giving $x_*=29/(1+r)$ and $d(X)=(17-12r)/(1+r)$. The true phase separation is $2\pi d(X)\approx0.07661282$ radians and the common-report radius is $0.03830641$ radians. Set $A=1,\ B=(1+i+j+k)/2,\ C=(1+i+j-k)/2$. Each pair of representatives has inner product $1/2$. Give $AB$ the delay $\tau_*=2\pi x_*/\gamma_1\approx5.33967486$, reverse its sign on $BA$ and set all other edge delays to zero. On this face the two principal phase angles have opposite signs and the stated separation from zero. Every other face incident on the edge has the same absolute delay, and all remaining faces have zero delay. The critical radius is thus attained by a single assignment of edge delays. As the prior range grows, positive Pell solutions $n^2-2m^2=\pm1$ give $|n-rm|=1/(n+rm)\to0$. Every fixed positive tolerance eventually admits a distant delay. [Tabulated zero ordinates](https://www.lmfdb.org/zeros/zeta/)

<a id="ou-native-face-phase-precision"></a>

**How accurate must the face comparisons be to resolve a half-turn on a loop?** `MODEL` Order the coordinate rays $A_0,\ldots,A_3$ as $1,i,j,k$. Choose representatives of $B_0,\ldots,B_3$ with real part $1/2$ and imaginary sign triples $--+,-+-,+--,+++$ in that order. Take the ray of $C_j=\overline B_j$ for the third part. Computing the overlap signs gives the face condition $i\mathbin{\oplus}j\mathbin{\oplus}k\ne0$ for $(A_i,B_j,C_k)$, where $\oplus$ denotes bitwise exclusive-or on two bits. Write $H_{ijk}$ for the phase product around the three parts in order, and $P_{ijk}=H_{ijk}H_{jki}H_{kij}$.

`ARGUED` Suppose the phase of every one of the $48$ faces is within circular distance $\epsilon$ radians of the identity. For any of the other $16$ three-edge loops, the angular distance of its reading from $\{0,\pi\}$ is at most $\min(\pi/2,8\epsilon)$. Translating the three indices by exclusive-or shifts whose sum under exclusive-or is zero sends the chosen loop to $000$ and preserves the faces. Cancelling oriented edges gives
$$
H_{000}^{\,2}=\frac{P_{001}P_{002}P_{112}}{P_{012}P_{021}H_{111}} .
$$
The nine factors in the numerator and the seven in the denominator are genuine faces. The angular distance from the identity after two traversals is therefore at most $16\epsilon$. For a unit complex number $z$, the distance from $z^2$ to $1$ equals twice the distance from $z$ to $\{1,-1\}$.

The bound is attained. Assign weights to edges directed from $A$ to $B$, $B$ to $C$ and $C$ to $A$, using only the two endpoint indices. Give weight $8/3$ to a pair of zeros, $-5/6$ to exactly one zero, $-1/3$ to equal nonzero indices, and $2/3$ to distinct nonzero indices. Negate the weight on reversal. Every genuine face has total weight $\pm1$, while $000$ has weight $8$. Use the weights multiplied by $\alpha=\min(\epsilon,\pi/16)$ as edge phase angles to attain the bound. At $\epsilon=\pi/16$ the loop reading can lie exactly halfway between zero and a half-turn. Here $\epsilon$ bounds the measured closure error of a whole face. An instrument measuring edges separately must propagate the errors of all three readings.

<a id="ou-native-face-phase-correction"></a>

**Can all sixteen extra loops return the same lift sign?** `MODEL` For each oriented triangular face $f$, take the principal argument $\theta_f\in(-\pi,\pi)$ of its measured phase $e^{i\theta_f}$ and negate it on reversal. All face phases come from a common edge phase table. Assume $|\theta_f|<\pi/4$ on each face. Each octahedral cell has eight faces. The oriented sum of their arguments is a multiple of $2\pi$, since every boundary edge phase cancels its inverse. Its magnitude is strictly less than $2\pi$, so the sum vanishes exactly.

`ARGUED` The face angles therefore form a real cocycle. The second real cohomology of $\mathbb RP^3$ vanishes, so there are oriented real edge angles $a_e$ whose sum on each face equals $\theta_f$. Removing $a_e$ from the original edge phases leaves unit product on every face. Two choices of $a_e$ differ by edge angles whose sum on every face is zero. The first real cohomology also vanishes, so that difference only changes the phase origins at the vertices. The corrected lift sign is consequently the same on all sixteen extra loops.

For a single loop $L$, its sixteen-face identity provides the correction directly. Sum the measured principal arguments of its numerator faces, subtract those of its denominator faces, and divide by two to obtain $\kappa_L$. The boundary identity for the doubled loop gives $\kappa_L=\sum_{e\in L}a_e$. Thus $H_L e^{-i\kappa_L}$ reads the common sign. In the preceding weight table with $\alpha=\pi/12$, the angle of $000$ is $2\pi/3$, closer to a half-turn. Correcting by the observed face angles gives $+1$. Suppose each face argument is recovered on the same branch with error at most $\eta$, and the loop readout has circular error at most $\sigma$. Then $\sigma+8\eta<\pi/2$ suffices to distinguish the two corrected signs.

<a id="ou-native-minimal-phase-sector-switch"></a>

**How many faces must complete a winding during a continuous switch from the zero phase class to the half-turn class?** `MODEL` Tune the reciprocal edge phases continuously, with all $48$ triangular faces passing the phase test at the initial and final calibrations. Each face traces a closed path on the unit circle from $+1$ back to $+1$. Write $w_f$ for its oriented winding number. If the two calibrations have different global signs, at least three distinct faces have nonzero winding. Each of those faces passes through $-1$ at some point.

`ARGUED` Lift each edge angle continuously along the tuning interval and write $a_e$ for its net change. Its oriented sum on a face $f$ is $2\pi w_f$. If all windings vanish, these real edge increments close on every face. Vanishing first real cohomology then makes the increments a change of vertex phase origins. Also, the oriented sum of face windings on each octahedral cell boundary vanishes. Take a dual graph with one vertex per cell and one edge per shared triangular face. The nonzero windings form a divergence-free flow on this graph. The graph is simple, coming from the dual 24-cell with antipodes identified. Each face separates distinct cells and an adjacent pair shares just one face. A nonzero flow requires a cycle, hence at least three distinct faces.

Three suffice. With the preceding exclusive-or labels and cyclic $A,B,C$ orientation, set $w_{003}=w_{112}=w_{221}=1$ and all other windings to zero. The three faces form a dual triangle. Let $e_0,e_1,e_2$ be the real and first two imaginary coordinate axes. The adjacent cell normal rays for the three faces are respectively the pairs $[e_0-e_1],[e_0-e_2]$, then $[e_0-e_1],[e_1-e_2]$, then $[e_0-e_2],[e_1-e_2]$. The induced boundary orientations give opposite contributions in each of the three cells. Vanishing second real cohomology supplies real edge angles $a_e$ with sum $2\pi w_f$ on each face. Tune the edge phases as $e^{it a_e}$ for $0\le t\le1$. Exactly those three faces wind once. In the sixteen-face identity for twice the $000$ loop, only $112$ among these faces occurs, with coefficient $+1$. The final accumulated angle around $000$ is therefore $\pi$, realizing the switch.

<a id="ou-native-sixteen-switch-monitors"></a>

**How many faces must be chosen in advance and monitored continuously to determine whether a tuning run switches the global sign?** `ARGUED` With flat initial and final calibrations the answer is $16$. Sum the unwrapped edge angle changes along the $000$ loop over the whole run. Its doubled-loop identity gives the sign ratio
$$
\frac{H_{000}(1)}{H_{000}(0)}
   =(-1)^{\sum_{f\in M}s_f w_f},
$$
where $M$ consists of the sixteen distinct faces in the identity and $s_f$ is the numerator or denominator sign. Monitoring their complex phases gives their winding numbers and hence the parity of the total. The dual graph contains sixteen switching three-edge loops and each dual edge belongs to exactly one. The dual 24-cell has the same exclusive-or labels. Two indices in different parts determine just one third index for which the sum under exclusive-or is zero. The resulting three-face supports are disjoint, and each admits the three-face switch above. Any smaller fixed set misses an entire support. A switch on that support produces the same monitored records as a constant calibration.

`MODEL` Which phase information must the detector retain? Use a pair of actual zero ordinates $\pm\gamma$ with equal weights, retain one sign around each face, and choose gain $g>0$. For the edge angles $a_e$ of a three-face switch, compare differential delays $t a_e/(g\gamma)$ and $\min(t,1-t)a_e/(g\gamma)$, with $0\le t\le1$. The first protocol switches the sign. The second retraces its path after the midpoint. The paired average gives the cosine. The readings coincide on every face at every time, since $w_f$ is integral and $\cos(2\pi w_f t)=\cos(2\pi w_f(1-t))$. Even perfect continuous cosine records on all $48$ faces therefore leave the switch ambiguous. Retaining the oriented complex phases permits the sixteen-face test above.

<a id="ou-native-paired-winding-noise-radius"></a>

**How much noise can the detector tolerate if the two zero ordinates receive different weights?** `MODEL` Keep the same pair of actual ordinates $\pm\gamma$, prepare them with known probabilities $p,1-p$, and read both phase components. Write $s=2p-1$. On a face whose positive-ordinate phase angle is $\theta$, the complex mean is
$$
F_p(\theta)=\cos\theta+i s\sin\theta .
$$
Assume flat endpoint calibrations and a continuous complex record on each monitored face, with additive error of magnitude at most $\eta$ at each time. Under these conditions the sharp uniform criterion for identifying a global sign switch is $\eta<|s|$.

`ARGUED` When $s\ne0$, the ellipse traced by $F_p$ surrounds the origin. Its semiaxes are $1,|s|$, giving minimum clearance $|s|$. Below that error, deforming the observed curve back to the ideal one along straight segments always avoids the origin. Join any displaced endpoints to the known ideal value $1$ by straight segments. The resulting winding number is $\operatorname{sgn}(s)w_f$, preserving the parity required for switch detection. The sixteen faces identified above suffice.

Conversely, compare the full three-face switch with its halfway retracing protocol. Their real parts agree at all times, and their imaginary parts differ by at most $2|s|$ on every face. Taking the midpoint of the two complex readings on each face gives a continuous record within $|s|$ of both protocols. At that error even all $48$ face records leave the switch ambiguous. For $p=3/4$ the sharp radius is $1/2$. In the symmetric preparation $p=1/2$ the two noiseless records already coincide. This bound applies to additive error in the complex population mean. Estimating that mean with finite trials also incurs sampling error.

<a id="ou-native-held-ordinate-winding"></a>

**Does averaging a finite number of runs erase a winding if the zero sign is held throughout each run?** `MODEL` Draw a sign $S_j=\pm1$, positive with probability $p$, for each replay of the same edge calibration. Keep the ordinate $S_j\gamma$ at every face and time in that replay. Suppose the detector can read the calibrated complex value $e^{iS_j\theta_f(t)}$ conditional on the label. Pointwise averaging over $N$ independent replays gives the exact empirical curve
$$
\cos\theta_f(t)+i\widehat s\sin\theta_f(t),\qquad
\widehat s=(2K-N)/N ,
$$
where $K$ counts the positive labels. The whole experiment has the same $\widehat s$. For odd $N$, $|\widehat s|\ge1/N$. Even at $p=1/2$ the sixteen monitored face traces determine a global switch. The sign of $\widehat s$ reverses only the winding direction and preserves parity. For a continuous observed curve with additional complex error strictly below $1/N$ at every time, join its final and initial readings to the known ideal value $1$ by straight segments. The resulting closed curve retains the winding. Both connectors stay in the right half-plane, and the straight-line deformation from the observed trace to the ideal one avoids the origin.

`ARGUED` With ideal continuous readings and even $N$, a tie in the counts has probability $q=\binom{N}{N/2}[p(1-p)]^{N/2}$. Allowing randomized guesses, the best success guaranteed over all tuning protocols is $1-q/2$. If any monitored trace has a nonzero imaginary part at any time, the winding rule applies. If every trace is real and one varies, the sample has tied and a fair guess suffices. If all sixteen traces are constant at their initial value $1$, their continuous true face phases are also constant at $1$, certifying no switch. For the matching upper bound give equal prior weight to the full switch and the halfway retracing protocol. In the tie event their records coincide. At $p=1/2$, two replays guarantee success $3/4$ and three guarantee success one. These values depend on a common sampled label throughout each replay and on access to its conditional complex readout.

<a id="ou-native-sampled-ellipse-winding"></a>

**How often must the detector sample to avoid losing a winding?** `MODEL` Keep the paired-ordinate ellipse $F_p$, with $s=2p-1\ne0$ and complex sample error at most $\eta<|s|$. Assume each true unwrapped face angle has speed bound $V>0$, so it can change by at most $Vh$ in time $h$. Use a uniform sampling interval $h$ and flat initial and final calibrations. The sharp criterion for uniform switch detection over finite runs of arbitrary duration is
$$
Vh+2\arcsin(\eta/|s|)<\pi .
$$

`ARGUED` Divide the imaginary component of the measured value by $s$. The result lies within a disk of radius $\eta/|s|$ about the true unit phase. Tangents from the origin to this disk bound the angle estimation error by $a=\arcsin(\eta/|s|)$. Consecutive estimates on the correct lift are at most $Vh+2a$ apart. Below $\pi$, taking the nearest angular representative at each step recovers the winding. The face phase is known to be $1$ at both endpoints. Applying this rule to the sixteen selected faces determines the switch.

For the converse, use the three-face switch. Drive all its edges by a single angle $u$, giving the three active faces angles $w_fu$ with $|w_f|=1$. From zero let the two protocols go to $+a,-a$, then in one sampling interval to $\pi-a,-\pi+a$, respectively. That change has magnitude $\pi-2a$. Continue to $+\pi,-\pi$ and finally advance both by $+\pi$. If $Vh\ge\pi-2a$, the critical step meets the speed bound and the other stages can use as many intervals as needed. At the ends of the critical gap and throughout the two preparation stages the complex sample pairs are at most $2|s|\sin a=2\eta$ apart. They coincide during the final advance. Samplewise midpoints are consistent with both a final angle of $2\pi$ and one of zero. This gives the worst case when the run can be long enough. At $p=3/4,\eta=1/4$ the required grid satisfies $Vh<2\pi/3$, with ambiguity already at equality.

<a id="ou-native-flat-frame-spin-defects"></a>

**When the spatial frame closes on every triangular face, can one choose a spinor on each edge that also closes on every face?** `MODEL` Assign a three-dimensional rotation to each directed edge of the twelve-ray graph, with the inverse on reversal. Suppose the frame returns to its starting orientation around all $48$ genuine triangular faces. The net rotation around a generator of the fundamental group squares to the identity, so it is either the identity or a half-turn. Changing the starting frame can align any two half-turn axes. Lift each edge to a unit quaternion $U_{pq}$, with $U_{qp}=U_{pq}^{-1}$. Its ordered product on each face is $+1$ or $-1$. Both project to the identity spatial rotation.

`ARGUED` In the identity class all face products can be $+1$. In the half-turn class the minimum number of faces with product $-1$ is **three**. With no negative faces the spinor transports too would represent the fundamental group. The image of its generator would square to $+1$. The only such unit quaternions are $\pm1$, both projecting to the identity rotation. A half-turn actually lifts to one of two opposite unit imaginary quaternions, each squaring to $-1$ when the same loop is repeated using the same edge lifts. The doubled loop is contractible in the face complex. With negative faces its ordered spin product still depends on the path. Now restrict to an octahedral cell boundary. This sphere is simply connected, so vertex frame changes can make its projected edge transports the identity. Lifting those changes makes the edge spinors central signs while preserving the face signs. Multiplying the eight faces then cancels every edge with its inverse. Each octahedron therefore meets an even number of negative faces. These faces form an even-degree subgraph of the simple dual graph, containing a cycle if nonempty. Every cycle of a simple graph has at least three edges.

To attain the bound, use the three-face winding above. Take real edge angles $a_e$ with face sum $2\pi$ on $003,112,221$ and zero elsewhere, and with sum $\pi$ on $000$. Choose a unit imaginary quaternion $I$ and set $U_e=\exp(Ia_e/2)$. Precisely those three faces give $-1$, and the spatial holonomy of $000$ is a half-turn. Every flat frame table in this class is related to this example by vertex frame changes. Fix the frames along a spanning tree and align the half-turn axes at the root. Lifting those changes preserves the central face products, so the minimum applies to each such frame table.

<a id="ou-native-defect-gate-word-cost"></a>

**Which hexagram addresses produce a negative spinor on the three faces?** Fix the axis $I=i$ in the [three-face construction](#ou-native-flat-frame-spin-defects). The primes $2,3,5$ specify the left trigram signs, and $7,11,13$ the right signs, with a positive sign when the corresponding prime divides the address. Each instruction acts by $q\mapsto Lq\bar R$. Executing the addresses in the displayed order gives these actions for every input $q$. The empty word costs zero instructions.

| Action | Addresses in execution order | Composed $(L,R)$ | Minimum |
| --- | --- | --- | ---: |
| $q\mapsto q$ | empty | $(1,1)$ | 0 |
| $q\mapsto iq$ | $2,10010$ | $(i,1)$ | 2 |
| $q\mapsto-iq$ | $1,3003$ | $(-i,1)$ | 2 |
| $q\mapsto-q$ | $1,6,10$ | $(1,-1)$ | 3 |

`ARGUED` Every single gate has a right trigram of scalar part $1/2$, so none acts by pure left multiplication on every input. The smallest scalar part of a product of two trigrams is $-1/2$. Both factor pairs $(1,-1),(-1,1)$ for the antipodal action require a factor $-1$, proving the three-step lower bound. To implement $\operatorname{Ad}(i)=\operatorname{Ad}(-i)$ directly on labelled spatial vectors, the word $1,33$ gives the pair $(-i,-i)$. A single bilateral gate implementing this half-turn on the three imaginary basis vectors would also have to fix $1$, since it preserves four-dimensional orientation and the half-turn preserves spatial orientation. This gives $L=R$, and conjugation by a single trigram has order three. The half-turn thus requires two steps. Both $\operatorname{Ad}(\pm1)$ take the empty word.

`CERT` A reproducible edge table uses row and column indices from $0$ through $3$. The three matrices record exponents $e$ on the forward edges $A_iB_j,B_jC_k,A_iC_k$, respectively. The lift is $i^e$ and the reverse edge takes its inverse.
$$
E_{AB}=\begin{pmatrix}0&0&0&0\\0&2&1&1\\0&1&2&1\\0&1&1&0\end{pmatrix},\quad
E_{BC}=\begin{pmatrix}1&0&0&2\\0&-1&0&0\\0&0&-1&0\\0&0&0&1\end{pmatrix},\quad
E_{AC}=\begin{pmatrix}0&0&0&0\\1&1&0&2\\1&0&1&2\\1&0&0&1\end{pmatrix}.
$$
Around $A,B,C,A$, add the first two edge exponents and subtract the third. Among the $48$ genuine faces, $003,112,221$ give $2$ and the others give $0$. The additional loop $000$ gives $1$, so its spatial transport is a half-turn. On a negative face the final spinor $-q$ has signed inner product $-1$ with the input $q$. The other faces give $+1$. A spatial frame returns to its starting orientation on all of them.

Executing every edge separately once requires $27$ identities, $14$ left multiplications by $i$, two by $-i$ and five antipodal actions. The total is $47$ instructions for the signed table or $32$ for spatial conjugations. The minimum signed total remains $47$ under central sign changes at the vertices. Fix $\sigma_{A_0}=0$, enumerate the other eleven binary labels and replace every exponent by $e_{pq}+2(\sigma_p-\sigma_q)\bmod 4$. Sixteen edges always have odd exponent. Among the $2048$ labellings, the least number of edges with exponent $2$ is five, attained by five labellings. The edge table also gives a direct lower bound. The three negative triangles and the two six-edge loops $A_0B_1C_3A_1B_0C_1A_0$ and $A_0B_2C_3A_2B_0C_2A_0$ share no edges. Each uses only central edges and has product $-1$, so each must retain a negative central edge. These totals count independent prescribed inputs and outputs on each edge. If only the final action of a negative face is required, the three-step word in the table suffices.

<a id="ou-native-central-lift-twist"></a>

**Which lifts remain possible with the same spatial edge table and the same three negative faces?** Fix each spatial rotation and each signed face product from the [native gate table](#ou-native-defect-gate-word-cost). Any two admissible lifts differ on each edge by a central sign. These relative signs multiply to $+1$ on every face, so their products around loops define a homomorphism from $\pi_1(\mathbb{RP}^3)$ to $\{\pm1\}$. Fix the sign at $A_0$. Changing signs at the other eleven vertices gives distinct tables. The relative sign around a generating loop can be $+1$ or $-1$, and any two tables in the same class can be matched by propagating vertex signs along a spanning tree. There are exactly two classes of $2^{11}$ tables each.

`ARGUED` Write the edge lift as $U_e=i^{e}$. Inverting every edge exchanges the two classes. Indeed $U_e^{-1}=(-1)^e U_e$, every face has an even exponent sum, and the sum around loop $000$ is odd. Corresponding edges have the same minimum instruction count. Inversion fixes $\pm1$ and exchanges $i$ with $-i$, each costing two instructions. This pairs all $4096$ tables with costs preserved on every edge. In the preceding enumeration of vertex signs, if $n_2$ edges have exponent $2\bmod4$, the table costs $32+3n_2$ instructions. Five tables in each class attain the minimum of $47$, and one per class attains the maximum of $104$.

One traversal of the oriented loop $A_0B_0C_0A_0$ distinguishes the classes. Calibrate the signed $i$ axis at the root and prepare any unit spinor $q$. The two outputs are $iq$ and $-iq$. Their real inner products with the reference $iq$ are $+1$ and $-1$, giving AXIOM-Ω readings $1$ and $0$. In the two tree-gauge representatives the native words $2,10010$ and $1,3003$ implement the respective transports. Comparison with the input $q$ itself gives zero in both cases. Traversing the loop twice ends at $-q$ in either class. The single traversal and signed reference axis supply the distinction.

<a id="ou-native-signed-loop-coherent-port"></a>

**How well does one interference measurement identify the lift when the signed reference axis is known within an angular cap?** `MODEL` Give the [two lifts of the generating loop](#ou-native-central-lift-twist) equal prior probabilities and write $\sigma=\pm1$ for their sign. A balanced splitter takes the same unknown unit input $q$ into both arms. Express the relative calibration error in a common real four-dimensional frame. The signal arm returns $\sigma w$ with $\angle(w,iq)\le\varepsilon$, and the reference arm executes a hexagram word $G$. Phase-lock the arms with calibrated path visibility $v\in[0,1]$. Read a binary output port after recombination and retain the setting used. Its probability is
$$
\Pr(+\mid\sigma,G,q,w)=\tfrac12[1+\sigma v\langle w,Gq\rangle].
$$
At full coherence this is one quarter of the squared norm of the sum of the two amplitudes. Partial coherence scales the interference term by $v$. A projective reading confined to the signal arm gives the same projector for both signs. The physical measurement also requires a coherent splitter, phase lock and recombiner in addition to the native gates.

`ARGUED` Fix the input and the relative calibration error before the reader privately chooses a setting. The reader knows the cap, the setting and the port. Write $c_\varepsilon=\max(0,\cos\varepsilon)$ for $0\le\varepsilon\le\pi$. Express the discrimination bias as $2P_{\rm correct}-1$. With two reference gates, $2,10010$ give $Gq=iq$ and the optimal worst-case bias is $v c_\varepsilon$. For one fixed gate the worst-case bias is zero. Indeed for $G(q)=Lq\bar R$ one has $\langle iq,Gq\rangle=\Re(-iLq\bar R\bar q)$. Varying $q$ makes $q\bar R\bar q$ range over the sphere with real part $1/2$ and imaginary radius $\sqrt3/2$. The overlap therefore ranges over an interval centered at $\pm1/4$ with half-width $3/4$. Even at $w=iq$ some input makes the port independent of the sign.

With a single reference gate and a randomized setting, the optimal bias is exactly $v c_\varepsilon/4$. Draw the addresses $30,30030,15,15015$ with equal probabilities, reversing the port labels for the last two. Adding the bilateral trigram actions with these signs gives the following identity for every $q$.
$$
G_{30}q+G_{30030}q-G_{15}q-G_{15015}q=iq .
$$
The resulting mean signed port contrast is $v\langle w,iq\rangle/4$. For optimality, draw $q$ uniformly on the unit spinor sphere and $w$ uniformly at angle $\min(\varepsilon,\pi/2)$ from $iq$. Then $\mathbb E[w\mid q]=c_\varepsilon\,iq$. Every single native gate satisfies $|\mathbb E_q\langle iq,Gq\rangle|=1/4$ because the imaginary part of $q\bar R\bar q$ averages to zero. A binary decoder depending on the labelled gate multiplies that setting's contrast by a number in $[-1,1]$. The resulting average bounds the worst case from above for every randomized one-gate strategy. With any two-gate word, the same argument uses $|\langle iq,Gq\rangle|\le1$ to give the two-gate upper bound. Once the cap reaches the equator, a fair guess attains zero bias. At $\varepsilon=\pi/3,\ v=4/5$, the worst-case single-shot success probabilities are $7/10$ for two gates, $11/20$ for one randomized gate and $1/2$ for one fixed gate.

<a id="ou-native-spin-defect-zero-spectrum"></a>

**After randomizing the edge lift signs, does counting the negative faces distinguish the two frame classes?** `MODEL` Fix a face-flat spatial frame table. Use $b=0,1$ for identity or half-turn frame transport around the generator. Independently choose either spin lift with equal probability on each of the $48$ undirected edges, using its inverse on reversal. Let $W$ count the faces with spin product $-1$ among the $48$ faces. One trial uses the same edge sign in every face that contains it.

`ARGUED` On the dual graph the negative faces form an edge set with even degree at each vertex. Let $M$ be the sixteen faces in the identity for twice the $000$ loop. The parity of the negative faces in $M$ equals $b$, since the spin transport around the generator squares to $(-1)^b$. First gauge the flat frame table to the common-axis representative above and apply the sixteen-face identity to its commuting lifts. Flipping one edge lift preserves the parity since each edge occurs an even number of times in the doubled boundary. Vertex frame changes also preserve central face signs. This condition and eleven independent even-degree conditions at dual vertices give all constraints. Indeed, after fixing a spanning tree the integer face matrix on the remaining edges has $36$ unit factors and one factor of $2$, giving rank $36$ modulo two. All $2^{36}$ defect patterns in a class are equally likely.

Put $F_b(t)=\mathbb E_b e^{itW}$. Take a dual vertex subset $S$ up to complementation, and let $d_S$ be the size of the symmetric difference of $M$ with the edge cut $\partial S$. Averaging sign characters for the twelve parity constraints gives
$$
F_0(t)-F_1(t)=2^{-47}\sum_{S\ {\rm mod}\ S^c}
(1+e^{it})^{48-d_S}(1-e^{it})^{d_S}.
$$
To reproduce the count, keep one dual vertex outside $S$ and vary membership of the other eleven. For each face compare the memberships of its two neighboring cells and take the exclusive-or of that bit with membership in $M$. The values $d_S=16,18,20,22,24,26,28,30$ occur $96,96,288,96,672,288,480,32$ times, respectively. The first fifteen moments of $W$ therefore agree between the classes.

`MODEL` Accumulate one calibrated delay $\tau$ per negative face. Draw independently from an equally weighted pair of actual zero ordinates $\pm\gamma$, $\gamma>0$, retaining one ordinate throughout the accumulation. At gain $g$ the paired reading is $\Re F_b(t)$ with $t=g\gamma\tau$. The difference of the two readings at small delay is $3t^{16}/1024+O(t^{18})$. At $t=\pi/2$ the difference is exactly $1/8192$. This spectral readout uses the total number of negative faces in the table. Recording their positions also permits direct measurement of the intersection parity on the sixteen faces. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="ou-native-noisy-spin-face-readouts"></a>

**Can a single incorrect face sign hide the global frame class?** `MODEL` Continue to randomize the edge lift signs fairly, with equal class priors. Now let each of the $48$ face detectors independently report the wrong sign with probability $0<q<1/2$. On the dual graph each erroneous face toggles degree parity at its two incident cells. A single erroneous face is identified by these two odd vertices, after which the intersection parity on the sixteen faces $M$ can be corrected.

`ARGUED` Let $A_v(k)$ be the joint probability that the erroneous edges have odd vertex set $v$ and intersection parity $k$ with $M$. When all $48$ signs are recorded, the smallest class error probability is
$$
\sum_v \min\{A_v(0),A_v(1)\}.
$$
The true configurations are uniform within each class. The likelihood of a reported configuration thus depends only on its odd vertex set and its sixteen-face parity. For reported parity $j$ and true class $b$, the error parity is $j\mathbin{\oplus}b$. To compute $A$, start with unit mass at $(\varnothing,0)$ and process one face at a time. Retain the state with weight $1-q$. With weight $q$, toggle the two incident vertices and the parity bit if the face lies in $M$.

The error probability at small $q$ is $336q^2+O(q^3)$. Group pairs of distinct erroneous faces by their odd vertices to reproduce the coefficient. There are $48$ boundaries consisting of adjacent vertices. In each case one two-edge path through the third part gives parity opposite to the single edge. There are $18$ same-part pairs, each with eight two-edge paths split four to four between the parities. Among four-vertex boundaries, $216$ have two matchings of opposite parity, and $180$ have two matchings of the same parity. Thus the second-order coefficient is $48+18\cdot4+216$. At $q=1/100$, the optimal error from all faces is about $0.026611$. Reading only the fixed sixteen faces gives parity error $[1-(1-2q)^{16}]/2$, about $0.138101$.

<a id="ou-native-spin-count-optimal-gain"></a>

**If the probe sees only the total defect count, which zero-clock gain best resolves the frame class?** `MODEL` Keep the independent fair edge lifts. Prepare the two frame classes with equal prior probabilities and measure the paired-ordinate phase at a balanced output port. Given the count $W$, the port clicks with probability $(1+\cos(tW))/2$, where $t=g\gamma\tau$. The optimal gain settings satisfy $t=\pi/2\bmod\pi$. Even then the one-trial success probability is only $1/2+1/32768$.

`ARGUED` Set $x=\cos t$. Inserting the eight cut counts above gives $F_0-F_1=e^{24it}f(x)$, with
$$
8192 f(x)=(1-x)^8(1+x)^9 P(x),\qquad
P(x)=2x^7-2x^6+6x^5+2x^4+x^3+3x^2-x+1 .
$$
To check the maximum, write $f'=3x(x-1)^7(x+1)^8Q(x)/2048$ with $Q=4x^7-4x^6+10x^5+4x^4-x^3+4x^2-2x+1$. In the degree-seven Bernstein basis on $[-2/3,0]$ and $[0,2/3]$, the minimum coefficients of $P$ are $1,55/63$ and those of $Q$ are $1,91/135$, respectively. Both polynomials are positive on these intervals. Thus $f$ increases up to its maximum at zero and then decreases within this range. For $2/3\le|x|\le1$, $|P|\le18$ gives $8192|f(x)|\le36(5/9)^8<1$. Therefore $|F_0-F_1|$ attains $1/8192$ only at $x=0$, where $e^{24it}=1$ and the real part attains the same value.

The difference in click probabilities is half this real part. The optimal one-trial success with equal priors is one half plus half the absolute difference in click probabilities. Reading the integer $W$ directly and comparing the two count polynomials coefficient by coefficient instead gives optimal success $8590515233/17179869184$, about $0.500034$. Discarding the defect locations leaves only a small statistical difference from a globally distinguishable sign.

<a id="ou-native-spin-face-erasure-budget"></a>

**How many face detectors must be chosen in advance to tolerate a missing report?** `MODEL` The task is to identify the global frame class from one static sign table, allowing any valid configuration in the class. Every functioning detector reports its sign correctly. With no fault the minimum is $16$ faces. Allowing one flagged missing report requires $32$. Two flagged missing reports or one unflagged sign reversal require all $48$.

`ARGUED` The sixteen nontrivial three-edge loops of the dual graph partition the faces into disjoint triples. Each triple can support the difference of two allowed tables in opposite classes. To tolerate one erasure each triple must be covered at least twice. Two erasures require all three. With one unflagged error the two projected classes must be separated by distance at least three, again requiring all three faces in every triple. Conversely the full interclass distance is three, enough for either of the latter two faults.

For one erasure there is an explicit layout with $32$ faces. The dual vertices are the rays of the coordinate normals $e_i\pm e_j$. Partition them into the following three blocks, choosing the displayed representatives.
$$
\begin{aligned}
&\{e_0-e_1,e_0-e_2,e_0-e_3,-e_1-e_2,-e_1-e_3,-e_2-e_3\},\\
&\{e_0+e_1,e_0+e_2,e_1-e_3,e_2-e_3\},\qquad
\{e_0+e_3,e_1-e_2\}.
\end{aligned}
$$
Monitor only the edges between blocks. The blocks contain $12,4,0$ internal edges. The chosen representatives have positive dot product across each internal edge, so every loop within a block closes on its signed lift. On a dual cycle $C$ its lift sign is $(-1)^{|M\cap C|}$. To check this directly, first orient each normal by its first nonzero coordinate. The set of negative-dot-product edges then differs from $M$ by the cut of the six vertices $[e_i+e_j]$, which meets each cycle evenly. After one crossing edge goes unreported, at most one unobserved edge joins distinct blocks. No simple cycle can use that edge. The difference of two opposite-class sign tables must therefore appear in the surviving reports.

<a id="ou-native-spin-face-tag-redraw"></a>

**What happens if the count clock draws a new zero sign at every negative face?** `MODEL` Fix one randomly lifted table per trial and add the same delay $\tau$ at each negative face. Previously the whole trial shared one zero ordinate. Now redraw independently with equal weights from the same pair $\pm\gamma$ at every negative face, reading phase at the end as before. Write $t=g\gamma\tau$. Given $W$, the complex mean phase is $(\cos t)^W$, with unit phase when the count is zero.

`ARGUED` Let $P_0,P_1$ be the count polynomials for the two classes, with $P_b(1)=2^{36}$. Redrawing gives contrast $[P_0(\cos t)-P_1(\cos t)]/2^{36}$. The dual cut formula now takes the real argument $x=\cos t$, so every term is nonnegative. The smallest symmetric difference has size $16$ and $1-\cos t=t^2/2+O(t^4)$. The first term near zero delay is therefore $3t^{32}/2^{26}$ with remainder $O(t^{34})$. Sharing an ordinate gives first term $3t^{16}/1024$. At the common setting $t=\pi/2$, redrawing retains only $W=0$, giving contrast $2^{-36}$. Sharing the sign gives $2^{-13}$, a factor of $2^{23}$ larger.

Even after retuning the gain, the maximum contrast with redraws is only about $1.67628\times10^{-11}$. To reproduce the maximum, differentiate the cut polynomial for the unnormalized $P_0-P_1$ and divide by $48x^2(x-1)^{15}(x+1)^{17}$. The remaining polynomial has degree thirteen. Its Sturm sequence has $7,7,6,6$ sign variations at the four rational points $-1,0.25373187,0.25373189,1$, respectively. Apart from the known stationary point zero and the endpoints, the unique root in the indicated interval gives the optimum. Both preparations have the same one-face ordinate distribution. The difference comes from whether a trial retains its sampled sign.

Can a clock accumulate using only the composed gate action? Take all $288$ bilateral Hurwitz rotations as states and require $T(AB)=T(A)+T(B)$. Since the group is finite, a real-valued clock of this kind vanishes everywhere. Periodic phases allow other readings. The commutator subgroup of the one-sided Hurwitz group is the quaternion group $Q_8$, with quotient $C_3$. The bilateral group takes the direct product of two Hurwitz groups and identifies simultaneous negatives. The identified central element lies in $Q_8\times Q_8$, so the bilateral commutator subgroup has $32$ elements and the largest Abelian quotient is $C_3\times C_3$. It has exactly $9$ multiplicative characters into the unit circle, one of them trivial. Every such clock takes values among the cube roots of unity.

Dazhuang has order $3$ in this quotient, and the corresponding single gate maps to its square. Periodic clocks can therefore distinguish one execution of Dazhuang from two, while every such clock agrees on the corresponding single gate and two Dazhuang executions. Assigning positive, unbounded elapsed time to repeated instructions requires retaining path history or adding an external parameter. For a specified nonzero spectral ordinate $\gamma$, realizing the physical phase $e^{i\gamma t}$ as a character of this finite group also requires compatibility with every gate relation. An order-three gate, for example, must satisfy $e^{3i\gamma t}=1$.

[Recovering a gate action from phase samples](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-hopf-phase-sample-identification).

[Sampling gate words with zero ordinates](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-poisson-ordinate-gate-sampling).

Use the unit-quaternion model of AXIOM-Ω from §39.1 of *Quantum Geometry*. Its carrier is $S^3\subset\mathbb R^4$, its ternary comparison is $[x,y,z]=xy^{-1}z$, and its reading is $\kappa(x,y)=(1+\langle x,y\rangle)/2$, with the ambient Euclidean inner product. Endpoint transport from $x$ to $y$ acts on any state $w$ by $T_{xy}(w)=[y,x,w]$. Law I gives

$$
T_{xy}(x)=y,\qquad
T_{yz}(T_{xy}(w))=[z,y,[y,x,w]]=[[z,y,y],x,w]=T_{xz}(w).
$$

Thus the direct route and the route through any intermediate point give the same endpoint transport map. Law II preserves readings under either side of heap transport. The rank-five selection in §39.1 uses the minimality clause of Law III together with reading completeness, chain connectivity, and zero-touching to identify this model.

The sign and size of the difference between accumulated reference readings depend on the position of the probe. For the vertex probe the leading difference is linear in the leg length, and for the antipodal probe it is cubic. [Integrating a fixed spherical reference along a right corner](appendix-a-two-shape-tangent-clocks.md#ou-spherical-reference-arc-integral)

The arc integral is a chosen observable constructed from the model reading. Using it as a detector readout requires an accumulation rule, and interpreting the arcs as physical trajectories also requires a spacetime metric, admissible motion, and clock coupling. The gap above uses unit-sphere arclength. With physical arclength on a sphere of radius $R$, the integrated gap is multiplied by $R$. The [static-product octant example](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes) with equal arrival and proper times retains the difference above because waiting contributes zero spatial arclength. For smaller triangles take the parameter $T(a)=-\log\cos a$ used in this section, so $T(d)=2T(\epsilon)$. In the projection onto zeta-zero ordinates, the routes then accumulate equal spectral phases when they share the same sampled ordinate. The geometric calculation is independent of the zero spectrum and applies to the chosen readout and the right-angle arc pair studied here.

[Quartic Hopf readouts after random hexagram gates](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-random-gate-quartic-detector).

Labeled gates turn the Clifford-torus memory share into a reading of the spinor rotation matrix. For readout counts and error bounds with fixed or adaptive settings, see [spinor readout with labeled gates](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-labeled-gate-spinor-readout).

An isotropic preparation can give one orthogonal hop and a two-hop turn the same distribution of endpoints. [Endpoints and Hopf observations of isotropic arc pairs](ch03-s04-s01-isotropic-arc-pair-observations.md) compares the turn laws distinguishable from a full spinor or a fixed-axis projection.

Which observers see an orthogonal turn as a spatial right angle? In a local Lorentzian tangent space with signature $(-,+,+,+)$, let $X=(0,1,0,0)$ and $Y=(0,0,1,0)$ be two spatial directions of one rest frame. Compare those same tangent vectors for an observer of four-velocity $U=\Gamma(1,\beta_x,\beta_y,\beta_z)$, with light speed set to $1$. Orthogonal projection onto that observer's rest space gives spatial Gram entries $h_U(X,Y)=g(X,Y)+g(U,X)g(U,Y)$. Thus the measured spatial angle satisfies

$$
\cos\theta_U=\frac{\Gamma^2\beta_x\beta_y}
 {\sqrt{(1+\Gamma^2\beta_x^2)(1+\Gamma^2\beta_y^2)}} .
$$

It stays right exactly when $\beta_x\beta_y=0$. At fixed speed $\beta$, the largest possible absolute cosine is $\beta^2/(2-\beta^2)$, attained by a boost in the plane with equal absolute components. Indeed, with the sum of the squared planar components fixed, their product is largest when they are equal, and the resulting maximum increases with that sum. For $(\beta_x,\beta_y,\beta_z)=(2/3,2/3,0)$ one obtains $\Gamma=3$ and $\cos\theta_U=4/5$. Retaining the two temporal projections as well as the spatial Gram entry recovers the invariant $g(X,Y)=0$. This local comparison specifies a Lorentzian metric and the projection used by each observer. The round spinor arc construction alone supplies spatial angle data in its chosen frame.

Do the same round arcs fix the transport of a frame? On the AXIOM-Ω unit-quaternion model, require a smooth affine connection invariant under both left and right translations. In the left translation frame, every such connection on left-invariant vector fields has the form $\nabla^\lambda_XY=\lambda[X,Y]$ for a real $\lambda$. Conjugations act as all rotations of the three-dimensional imaginary tangent space, so the bilinear map must be rotation-equivariant. The tensor product of two vector representations contains one vector summand, in its antisymmetric part, leaving one cross-product coefficient. Each choice preserves the round metric. The term $[X,X]$ vanishes in the geodesic equation, so all choices give the same parametrized great-circle arcs. [Bi-invariant connections on Lie groups](https://arxiv.org/abs/1408.0975)

Their torsion is $(2\lambda-1)[X,Y]$ and their curvature is $R(X,Y)Z=\lambda(\lambda-1)[[X,Y],Z]$. Torsion freedom selects the round Levi-Civita transport at $\lambda=1/2$. Since $S^3$ is simply connected, requiring transport along every path to depend only on its endpoints selects precisely the flat connections at $\lambda=0,1$. Group inversion exchanges left and right translations and takes $\lambda$ to $1-\lambda$. Requiring inversion also to preserve the connection again selects $\lambda=1/2$. Thus the same arc lengths and endpoint comparisons admit two flat transports with universal path independence. Inversion symmetry selects a curved frame transport that can distinguish path histories.

`ARGUED` Two ordered orthogonal arcs can measure this connection. At the unit quaternion $1$, mark the perpendicular tangent directions $i,j$. Walk an angular length $a$ along $i$, parallel transport $j$ along this first leg, and walk an angular length $b$ along the transported direction. In the left translation frame the first leg sends $j$ to $e^{-\lambda ai}j e^{\lambda ai}$, so the endpoint is $q_{ij}=e^{(1-\lambda)ai}e^{bj}e^{\lambda ai}$. Every connection gives the same radial reading $\Re q_{ij}=\cos a\cos b$. For $0<b<\pi$, signed AXIOM-Ω comparisons with the calibrated axes $j,k$ recover a phase,

$$
\frac{j\cdot q_{ij}+\mathrm i\,k\cdot q_{ij}}{\sin b}
=\exp\!\bigl(\mathrm i(1-2\lambda)a\bigr).
$$

Here $\mathrm i$ is the complex unit used to record the two real readings. Two first-leg lengths with irrational ratio identify any real $\lambda$, since agreement would require both phase differences to be integer multiples of $2\pi$. The flat connections $\lambda=0,1$ give opposite signs to the $k$ component for $0<a<\pi$, although their radial readings coincide.

Now exchange the initially marked axes and use the same small angular length $\epsilon$ on each leg. The difference of the two endpoints has $k$ component $2\sin\epsilon\,\sin((1-2\lambda)\epsilon)$, and the other components differ by at most order $\epsilon^3$. Thus requiring the quaternion chord error under exchange to be $o(\epsilon^2)$ selects precisely $\lambda=1/2$ in this family. The residual chord length then has leading term $\epsilon^3/\sqrt2$. `MODEL` The experiment needs the initial calibrated axes and a procedure that transports the second direction using the selected connection.

Can the single octant test distinguish all the connections just described? Use the direct arc $1\to j$ and the two arcs $1\to i\to j$ in the unit-quaternion model. On a leg $q(t)=q(0)\exp(tX)$ the frame velocity $V$ in left coordinates obeys $V'=-\lambda[X,V]$. Write $C=\cos(\lambda\pi/2)$ and $S=\sin(\lambda\pi/2)$. End-to-end tangent transport in these coordinates is conjugation by $C-Sj$ on the direct arc and by $(C+Sk)(C-Si)$ on the broken arc. The two rotations of the tangent space agree precisely when the two conjugating quaternions agree up to sign. The $i$ and $k$ components of the broken expression force $CS=0$, and each of these possibilities gives agreement. Thus this particular frame comparison is blind to **every integer** $\lambda$.

More quantitatively, let $H$ be the direct transport inverted and composed with the broken transport. The frame discrepancy is $3-\operatorname{tr}H=4[1-(C^3+S^3)^2]$. It equals $2$ for Levi-Civita transport at $\lambda=1/2$. The value $\lambda=2$ passes the octant test despite having nonzero curvature. For a fixed connection, repeating the comparison on shrinking right triangles probes transport around arbitrarily small loops. Universal agreement there forces curvature to vanish in every tangent plane and leaves only the two flat choices $\lambda=0,1$. The scale range in which the equivalence is tested therefore matters even when the observer retains the full final frame.

A linear approximation to an arc can fail even as every fixed-ordinate trajectory converges. On the original four-center signed Poisson law, consider a unit vector rotated through the unwrapped angle $\phi=\omega\gamma$. An explicit Euler calculation in $N$ equal steps multiplies it by $(1+i\phi/N)^N$. For every finite positive $N$ its mean squared length is infinite. Indeed, the squared length is at least $\phi^2/N$. For all sufficiently large positive ordinates, the component centered at label $11431$ alone gives each zero a probability at least $33a/(78Z\gamma^2)$, where $Z$ normalizes its kernel $a/[(\gamma-u)^2+a^2]$. Thus each such zero contributes at least the same positive number to the mean square. The exact rotation has squared length one at every ordinate.

The Cayley step $(1+ih/2)/(1-ih/2)$ preserves length for every real $h$. For $h=\phi/N$, its $N$ steps converge at each ordinate to the exact rotation. The squared distance stays at most $4$, so its average converges to zero under the same probability law. If the observable needs only the endpoint, take the principal representative $|\phi|\le\pi$ before stepping. The angular error is then at most $\pi^3/(12N^2)$, below $0.000631$ radians for $N=64$. Choosing a representative in this way discards the winding count. This `CERT` calculation separates a failure of the unwrapped first-order step from the stability of exact orthogonal transport. [Rational step errors on the full spectrum](appendix-a-window-cutoffs-and-path-memory.md#ou-app-pade-arc-error)

[Continue in §3.4.2 with the three-window filter at zeros 8236 and 8359.](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4-next-window)
