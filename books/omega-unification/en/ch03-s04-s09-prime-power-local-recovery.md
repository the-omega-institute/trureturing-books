# Prime-power jumps, clock calibration and stable recovery

<a id="local-prime-power-jumps-and-the-curvature-of-a-nonlinear-clock"></a>

<a id="local-recovery-of-prime-power-jumps-from-integrated-readings"></a>

## Recovering jumps from integrated readings

The local second difference measures how the integrated reading changes across an isolated prime power.

At what scale is the integrated reading smooth? Write $r_+=\max(r,0)$ on the positive real axis. The [finite sum for the integrated remainder](ch03-s04-s11-composable-smoothing-windows.md#ou-window-fejer-tails) gives

$$
H(x):=U(x)+x\log x-(1+\gamma_E)x
=\sum_{n\ge 2}\frac{\Lambda(n)}{n}(x-n)_+,\qquad
U''=\sum_{n\ge 2}\frac{\Lambda(n)}n\,\delta_n-\frac{dx}{x}.
$$

`ARGUED` Only finitely many hinges contribute on each bounded interval. The first identity gives continuity of $U$. Each hinge has a step as its first derivative and a unit point mass at $n$ as its distributional second derivative, giving the second identity. The background curvature $-1/x$ is smooth everywhere. Each prime power contributes a definite jump in slope. The [Fejér remainder estimate](ch03-s04-s11-composable-smoothing-windows.md#ou-window-fejer-tails) uses the [frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) to bound the large-scale error. The local identity follows from the definition.

Set $\Delta_h^2 f(x)=f(x+h)-2f(x)+f(x-h)$. A window of width parameter $h$ responds to a single hinge by $(h-|x-n|)_+$. At an integer $m\ge 2$, taking $0<h<1$ gives

$$
\frac{\Delta_h^2 H(m)}h=\frac{\Lambda(m)}m.
$$

If each of the three readings of $U$ has absolute error at most $\delta$ and the analytic background is known exactly, the recovered value has error at most $4\delta/h$. Endpoint errors $+\delta$ and midpoint error $-\delta$ attain the bound. When the smoothing window covers two prime powers, shifting the window provides a second reading. Use the [critical-line theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) to express the zero terms in the explicit formula as a sum over real ordinates. Evaluate the fourth-power sinc window of half-width $B=\log(9/8)$ at $\log 8+B/4$ and $\log 9-B/4$. The difference of the readings is $11/16$ of the difference in the weights. Recovering that component amplifies opposing errors by $16/11$. [Two-window readings and finite-height error bounds](appendix-c.md#ou-overlapping-prime-power-windows)

**A midpoint reading for the total mass (manual derivation).** Keep the half-width $B$ and move the right window to $\log 8+B/2$, so that it responds equally to $8$ and $9$. Let $m,n\in\{4,6\}$ be the sinc powers of the left and midpoint windows, respectively, and use $F_m$ from Appendix C. The rows of the response matrix are $(a_m,b_m)=(F_m(1/4),F_m(3/4))$ and $(f_n,f_n)$, with $f_4=1/4$ and $f_6=79/704$. The midpoint gives the total mass, and the two labelled readings recover the individual weights. Keep the zeros with $|\gamma|\le H$, counted with multiplicity, and invert the full response matrix directly. Each reading has absolute error at most $\eta$. The inverse matrix has its largest absolute row sum in the second row, with value $G_{mn}=(1+a_m/f_n)/(a_m-b_m)$. Errors of opposite sign attain this gain.

In the finite cosine expansion of $\sin^m(Bt/m)\cos(ct)$, the only terms at $\log 8,\log 9$ come from the fourth-power midpoint window, with coefficient $-1/4$ at each frequency. Use the critical-line theorem and the right-closed Landau sum in Appendix C.1, then apply partial summation with $t^{-m}$. Put $C=16(w_8+w_9)/(\pi B^3)$, where $w_8=\log 2/\sqrt{8}$ and $w_9=\log 3/3$. The leading truncation bias of the fourth-power midpoint reading is $CH^{-3}$, and the truncation remainders in both readings are $o(H^{-3})$. Set $\eta=sCH^{-3}$. Dividing by $CH^{-3}$, the worst error of direct inversion tends to $G_{mn}s$, with an additional $a_m/[f_4(a_m-b_m)]$ when the midpoint uses the fourth power. This constant comes from the midpoint entry in the second row of the inverse. The line for a sixth-power left window and a fourth-power midpoint crosses the two equal-power lines at $79/97$ and $11575/5473$. For fixed $s$ between those crossings, this mixed choice has the smallest worst error for sufficiently large $H$. The line for a fourth-power left window and a sixth-power midpoint lies above the two-sixth-power line for positive $s$. When calibration removes the fourth-power midpoint resonance, two fourth-power windows have the smallest leading error at the same positive noise scale.

The same prime-power measure can calibrate a short-arc split. Measure the signed difference of the mean direct and broken readings through a Gaussian window of variance $192^{-2}$. For Gaussian calibration of the direct and broken short-arc readings, use a fair sign on the direct route and a joint leg-sign law invariant under simultaneous sign reversal. Suppose both leg durations and the probability of opposite signs are positive. When the total duration is $1/32$, the height and curvature readings at the prime $2$ determine the unordered durations and the probability of opposite signs. When only the upper bound $1/32$ is known, three exact ordinary readings, starting at $\log2$ and moving one window width to the right each time, suffice. When the signs always agree, every split gives zero signed mean difference. [Calibration, degenerate cases and a two-window collision](appendix-c.md#ou-prime-two-short-arc-calibration)

<a id="jump-dyadic-prime-remainder"></a>

**How small is the smoothed prime remainder as a short window moves through dyadic centers?** `ARGUED` The [normalized density](ch03-s04-s09-s01-prime-jump-calibration.md#readout-ou-local-prime-jump-density) divides the reading by a growing main term. Here we keep the absolute discrepancy. For an integer $j\ge2$, set $T=2^j$, $L=\log T$, and $b=L/T$. Place the window at log lag $c=3L+\theta$, with $|\theta|\le1$. On the integer scale the center is $x=e^c$ and the window is $[xe^{-b},xe^b]$. Use the weight $w(u)=(1-u^2)^3/6$ for $|u|\le1$ and zero elsewhere. Count only primes, with reading and continuous main term

$$
P_p(c)=\sum_p\frac{\log p}{\sqrt p}\,w\!\left(\frac{\log p-c}{b}\right),
\qquad B(c)=b\sqrt{x}\int_{-1}^1 w(u)e^{bu/2}\,du .
$$

A prime near the center receives more weight, which falls smoothly to zero at the edges. For almost every fixed shift $\theta$, the entire dyadic sequence eventually satisfies $|P_p(3L+\theta)-B(3L+\theta)|\le L^{-1/2}$. The prescribed center $\theta=0$ corresponds to $x=2^{3j}$. The mean square below bounds the measure of exceptional shifts. The prescribed center requires its own estimate.

`CERT` The table gives two finite calculations at unshifted centers. The bounds use the displayed $j$, the window weight and main term just defined, and the full prime lists generated by sieving the given integer ranges. Compute each $\log(p)/\sqrt p$ and its window weight, then subtract $B$ using its even exponential series. The last column separately sums the weights $\log(p)/\sqrt{p^k}$ with the same window for $p^k$ with $k\ge2$. Adding this correction preserves the sign in both windows.

| $j$ | Inclusive integer range | Primes | Extra prime powers | Open interval for $P_p-B$ | Open interval for the prime-power correction |
|---:|:---|---:|---:|:---|:---|
| 7 | 2019145–2178173 | 10924 | 12 | $(-0.01136384,-0.01136382)$ | $(0.00417833,0.00417835)$ |
| 8 | 16417715–17144589 | 43794 | 13 | $(0.04071202,0.04071205)$ | $(0.00176970,0.00176972)$ |

Use 45-digit decimal intervals to resolve the ceiling and floor of the endpoints. Run a full sieve through $2^{3j+1}$, marking composites from $p^2$ for each prime base, and cross-check the window lists with a segmented sieve. For logarithms, exponentials, and square roots, round to nearest and take one outward step at each endpoint. Use directed rounding for the other operations. With $z=b/2$, term $r$ in $B/(b\sqrt x)$ is $16z^{2r}/[(2r)!(2r+1)(2r+3)(2r+5)(2r+7)]$. After $0\le r\le5$ the tail lies between zero and $(16/105)z^{12}/[12!(1-z^2/(13\cdot14))]$. The certificate covers the two readings for these finite inputs. The linked sources give the prime and prime-power generation rules and the arithmetic rounding primitives, respectively. The table can be recomputed by combining them as above. [Pinned prime and prime-power generator](https://github.com/the-omega-institute/trureturing-experiments/blob/4bc25b8106f1bc5a5e49672de594aaf5bda52296/experiments/ch39-omega-research/replay/ch39-shell-channel-prime-readings.py#L18-L37) · [Decimal rounding interface in CPython 3.14.8](https://github.com/python/cpython/blob/v3.14.8/Doc/library/decimal.rst) · [CPython 3.14.8 implementation](https://github.com/python/cpython/blob/v3.14.8/Modules/_decimal/_decimal.c)

**From actual zeros to the mean square over shifts.** `ARGUED` The frozen classical Riemann hypothesis puts each nontrivial zero at $1/2+i\gamma$. Sum over distinct signed ordinates and write $m_\gamma$ for analytic multiplicity. The alternating series gives $\eta(1/2)>0$, and $\eta(s)=(1-2^{1-s})\zeta(s)$ excludes $\gamma=0$. Set $H=1/b$, $M=\lceil L^4\rceil$, and $U=MH$, and define

$$
W(y)=\int_{-1}^1 w(u)e^{iyu}\,du,\qquad
J_U(c)=2b\sum_{0<\gamma\le U}m_\gamma\cos(c\gamma)W(b\gamma).
$$

By the positive-lag explicit formula, removing the cutoff gives $J_\infty=B-P_\Lambda-A$. Here $P_\Lambda$ replaces the prime sum with all atoms $\Lambda(n)/\sqrt n$, and $A=b\int_{-1}^1w(u)e^{-5(c+bu)/2}/(1-e^{-2(c+bu)})\,du=O(bx^{-5/2})$. The zero extension of $w$ is $C^2$, with $w'''(u)=12u-20u^3$ inside the window. Its third derivative has total variation $32+32/\sqrt5$ including the jumps at the endpoints. Thus $|W(y)|\le\min(16/105,(32+32/\sqrt5)|y|^{-4})$, with $W(0)=16/105$. One can first mollify the window with smooth compactly supported convolutions and pass to the limit using this decay and the bound of $O(\log(3+|\gamma|))$ ordinates per unit height interval. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Positive-lag explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Unit-height count in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

On $V<\gamma\le2V$, bound each $|W(b\gamma)|$ by $O((bV)^{-4})$. Sum over $V=2^rU$ to get a spectral tail of $O(\log(2+U)/(bU)^3)=O(L^{-11})$. For each $k\ge2$, powers in the window have $O(bx^{1/k}/k+1)$ possible integer bases and weights $O(L/(k\sqrt x))$, with $k=O(L)$. Thus $P_\Lambda-P_p=O(bL+L\log L/\sqrt x)=O(L^2/T)$. Both estimates hold uniformly for $|\theta|\le1$, so

$$
J_U(3L+\theta)= -\bigl(P_p(3L+\theta)-B(3L+\theta)\bigr)+O(L^{-11}+L^2/T).
$$

Integrating the square retains the phases between ordinates. Group signed ordinates into unit bins $[n,n+1)$ and let $a_n$ be the sum of absolute values of $b\,m_\gamma W(b\gamma)$ in bin $n$. Counting and decay give $a_n\ll b\log(3+|n|)/(1+(b|n|)^4)$. Sum first up to $|n|\le H$ and then over successive dyadic shells to get $\sum_n a_n^2\ll bL^2$. The weight $2/(1+\theta^2)$ majorizes the indicator of $[-1,1]$ and has Fourier transform $2\pi e^{-|\xi|}$. Bins $n,m$ contribute at most a constant times $a_na_m e^{-\max(0,|n-m|-1)}$. Apply $2a_na_m\le a_n^2+a_m^2$ and sum over the bin differences to obtain

$$
\int_{-1}^1 |J_U(3L+\theta)|^2\,d\theta\ll bL^2=L^3/T .
$$

The same proof works for the full spectrum $J_\infty$. Since $P_p-B=-J_\infty+O(L^2/T)$, the prime remainder satisfies the same mean-square bound. At threshold $L^{-1/2}$, the set of shifts that exceed it has measure $O(L^4/T)$, summable along $T=2^j$. Borel–Cantelli gives the eventual bound along the sequence for the same fixed shift. For any $\epsilon>0$, the smaller threshold $T^{-1/2}L^{2+\epsilon}$ gives a set of measure $O(L^{-1-2\epsilon})$ at each $j$. Apply the argument for a countable sequence of positive $\epsilon$ tending to zero. Then for almost every fixed shift, both readings eventually satisfy this smaller threshold for each $\epsilon>0$.

**Energy of the cumulative remainder after subtracting its mean.** `ARGUED` Return to $c=3L$. Let $D(v)$ accumulate the prime atoms $\log(p)/\sqrt p$ at $v=\log(p/x)$ over $(-b,v]$, and subtract the integral of the density $\sqrt x\,e^{v/2}$ over that interval. Let $P$ subtract the mean on $[-b,b]$, and write $\|f\|_T^2=T\int_{-b}^b|f(v)|^2\,dv$. Define

$$
F_U(v)=\sum_{0<|\gamma|\le U}\frac{m_\gamma e^{i\gamma(3L+v)}}{i\gamma},
\qquad E_T=\|PD\|_T^2,\qquad Q_T=\|PF_U\|_T^2 .
$$

In the expansion of $Q_T$, multiply the coefficient at $\gamma$ by the conjugate coefficient at $\gamma'$ and by the kernel
$2L[\operatorname{sinc}(b(\gamma-\gamma'))-\operatorname{sinc}(b\gamma)\operatorname{sinc}(b\gamma')]$, where $\operatorname{sinc}(y)=\sin(y)/y$ with value one at zero. Combine multiplicities at each signed ordinate before expanding. The diagonal term $Q_T^{\rm diag}$ is nonnegative. Use $1-\operatorname{sinc}^2 y\ll\min(1,y^2)$ and the unit-bin bound $\sum m_\gamma^2\le(\sum m_\gamma)^2\ll\log^2(3+|n|)$. Summing below and above $H$ gives $Q_T^{\rm diag}\ll Lb\log^2(2+H)=O(L^4/T)$.

For $|\gamma|\le H$, subtract the value of that part of the sum at $v=0$. Then $|e^{i\gamma v}-1|\le b|\gamma|$ gives a uniform $O(L)$ bound. For higher ordinates, group by sign and by $kH\le|\gamma|<(k+1)H$. The sum of absolute coefficients is $s_k\ll\log(2+(k+1)H)/k$. For each sign, majorize the square integral with $2/(1+(v/b)^2)$. Its Fourier transform $2\pi b e^{-b|\xi|}$ gives the same decay in bin separation as above. Combine the bounds for the two signs. From bin $K$ onward the normalized squared tail is at most a constant times $L\sum_{k\ge K}s_k^2\ll L\log^2(2+KH)/K$, by dyadic summation in $k$. The estimate also holds for partially included bins. Taking $K=1$ gives $Q_T=O(L^3)$, and taking $K=M$ gives $\|F_\infty-F_U\|_T=O(L^{-1/2})$.

The tail bound gives convergence to $F_\infty$ in the window's $L^2$ space. Differentiate in distributions against compactly supported smooth functions in the window and apply the explicit formula. It gives $D=-F_\infty$ plus a constant and minus the cumulative extra prime powers and smooth background. These two corrections have total mass $O(L^2/T)$ and hence a mean-subtracted norm of $O(L^{5/2}/T)$. It follows that

$$
|\sqrt{E_T}-\sqrt{Q_T}|\ll L^{-1/2}+L^{5/2}/T,\qquad
-CL^4/T\le Q_T^{\rm off}\le CL^3,\qquad
E_T=O(1)\ \Longleftrightarrow\ Q_T^{\rm off}=O(1),
$$

Here $C$ is an absolute constant and $Q_T^{\rm off}=Q_T-Q_T^{\rm diag}$ is the signed off-diagonal sum. Take the odd function $\phi(u)=u(1-u^2)^2=-w'(u)$. Integration by parts gives $J_U(3L)=\int_{-1}^1\phi(u)F_U(bu)\,du$ and $P_p-B=\int_{-1}^1\phi(u)D(bu)\,du$. Since $\int\phi=0$ and $\int\phi^2=256/3465$, Cauchy–Schwarz gives $Q_T\ge(3465/256)L|J_U(3L)|^2$ and $E_T\ge(3465/256)L|P_p-B|^2$. The same calculation bounds the change in the odd projection under a perturbation $\delta F$ by $\sqrt{256/(3465L)}\,\|P\delta F\|_T$. Bounded energy controls this projection. A single projection gives a lower bound on the energy.

**Do the Landau main terms at fixed frequencies control the prescribed center?** `MODEL` Start with the actual positive ordinates, keeping every occurrence with its analytic multiplicity. At sufficiently sparse scales $j=2^k$, move all points of $I=[5H/4,5H/4+H/L]$ to the nearest points of either $2\pi\mathbb Z/(3L)$ or $(2\mathbb Z+1)\pi/(3L)$, choosing one lattice for the whole block. Keep all points outside the block and reflect the resulting spectrum to negative heights. The two lattices give $\cos(3L\gamma)=+1$ and $-1$ respectively throughout the block. Count coincident points with multiplicity.

`ARGUED` Riemann–von Mangoldt counting gives $\sim H/(2\pi)$ points in the block. After the displacement they still satisfy $1\le b\gamma\le2$. The identity $W(y)=2\int_0^1\phi(u)\sin(yu)\,du/y$ and the bound $\sin(yu)\ge yu/3$ give $W(y)\ge16/315$ on this range. For sufficiently large $j$, the two lattices therefore contribute at least $8/(315\pi)$ and at most $-8/(315\pi)$, respectively. The contribution from outside the block is common to both choices. One choice gives a total absolute reading at least $8/(315\pi)$. The next block has $H$ larger by a factor $2^j/2$, placing it above this cutoff $U$. Successive choices define a single spectrum.

Each displacement is at most $\pi/(3L)$, so at most $O(\log(2+V))$ points can cross a counting cutoff at $V$. The counting main term and its $O(\log(2+V))$ error are preserved. For each fixed $t\ne0$, the change in each $e^{it\gamma}$ is $O_t(1/L)$. Full and partial blocks contribute a total change $O_t(V/\log V)$ since the sum of their $H/L$ is dominated by the last block reached. The cutoff crossings add $O(\log(2+V))$, for a total change of $o(V)$. The positive-height phase sum thus retains the actual Landau main term $-V\Lambda(e^{|t|})/(2\pi e^{|t|/2})$, with $\Lambda$ set to zero away from prime powers. This holds for each fixed $t$, whereas the prescribed frequency $t=3L$ grows with $j$. [Sharp-cutoff Landau formula in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

Keeping the cumulative displacement small allows $|J_U(3L)|\gg L$ even with the same fixed-frequency main terms. `MODEL / ARGUED` Use the longer block $[1.1H,1.9H]$, which contains $\asymp HL$ points. Order the original ordinates by height, write $\delta_n$ for the displacement of point $n$, and put $d=2\pi/(3L)$. On either chosen lattice, round each point to a neighboring lattice point so that $S_n=\sum_{i\le n}\delta_i$ stays in $[-d/2,d/2]$. The two candidate sums are $d$ apart and bracket $S_{n-1}$, so one belongs to that interval. A point already on the lattice may stay in place. Each displacement satisfies $|\delta_n|\le d$.

For fixed $t\ne0$, expand $e^{it(\gamma_n+\delta_n)}$ to first order. On every prefix of the block the quadratic errors sum to $O_t(HLd^2)$. For the linear term, sum by parts over the displacements. The total variation of $e^{it\gamma_n}$ on the ordered points is at most $0.8|t|H$, so the linear term is $O_t(d(1+H))$. Both bounds are $O_t(H/L)$. Only $O(\log(2+V))$ points can cross a cutoff. Summing over the sparse blocks again preserves the counting accuracy and the linear Landau term at each fixed frequency. At the prescribed frequency the two possible block readings now differ by $\gg bHL\asymp L$. Successive lattice choices as above give a single model spectrum with $|J_U(3L)|\gg L$ along the subsequence. The odd projection and the diagonal bound then give $Q_T^{\rm off}\gg L^3$. [Estimate for each prefix](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351395884)

The model that preserves the fixed-frequency main terms can also satisfy a gap bound $y-x\gg(\log(2+x))^{-2}$ for adjacent positive heights $x<y$. In each interval $[k+1/4,k+3/4]$, place a cut at the midpoint of the largest empty gap, including the interval endpoints as gap boundaries. Write $\ell=\log(2+k)$. The unit-bin count is $O(\ell)$, so the cut is at least $c/\ell$ from the nearest point and there are $O(\ell)$ points between successive cuts. Prescribe spacing $s=\eta/\ell^2$ on this segment for a small constant $\eta>0$.

Start with singleton groups. Arrange each group's points at spacing $s$ about their original mean. Whenever the gap between adjacent groups is less than $s$, merge and rearrange them. For groups of sizes $m,n$ and means $c_1\le c_2$, the merger condition is $c_2-c_1<(m+n)s/2$. Substituting the new mean $(mc_1+nc_2)/(m+n)$ shows that the new endpoints enclose the original points of both groups. Each merger removes one group. At termination the spacings are at least $s$, the old and new points of each group span $O(\eta/\ell)$, and their displacements sum to zero. Choosing $\eta$ small preserves the gap across each cut as well. Reflect the positive heights to obtain the negative spectrum.

`ARGUED` For fixed $t$, expand $e^{itx}$ about the group mean. The constant and linear terms cancel between the two arrangements. The total error is $O_t(1/\ell)$ per segment and $O_t(V/\log(2+V)+\log(2+V))$ up to any cutoff $V$, including $O(\log(2+V))$ points in the last segment. The counting function itself changes by at most $O(\log(2+V))$ since only points near the cutoff can cross it. At the moving center $3L$, heights below $\sqrt H$ contribute $o(1)$. The remaining retained points change phase by $O(\eta)$, and $b\sum |W(bx)|\ll L$. Boundedness of $W'$ gives a further $O(b^2N(U+1))=o(1)$ from changes in the weights. Crossing the cutoff costs $O(b\log U)=o(1)$. For sufficiently small fixed $\eta$, the original absolute reading of at least $c_0L$ therefore remains $\gg L$. This gives a single simple model spectrum with the stated gap, counting accuracy, and linear main terms at every fixed frequency. [Derivation of the spacing bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353062107)

Starting from a density allows gaps on the scale of the mean spacing while retaining every fixed-frequency main term. Put $A_{\log n}=-\Lambda(n)/(2\pi\sqrt n)$, set $A_{-t}=A_t$, and set the coefficient at every other nonzero frequency to zero. At large heights $x$ use the density
$$
\rho(x)=\frac{\log(x/(2\pi))}{2\pi}
   +2\sum_{2\le n\le\log x} A_{\log n}\cos(x\log n).
$$
The perturbation is $O(\sqrt{\log x}\log\log x)=o(\log x)$, so the density is eventually positive. Integrating each term from its activation point $e^n$ gives counting discrepancy $O(\sqrt{\log V})$ from the smooth term $N_0$, since $\sum_{n\le\log V}\Lambda(n)/(\sqrt n\log n)\ll\sqrt{\log V}$. After multiplication by $e^{itx}$ for fixed $t\ne0$, the resonant term contributes $A_tV+O_t(1)$. The other terms are bounded using $1/|t\pm\log n|$, and the base density contributes $O_t(\log V)$. Choices on a bounded initial interval change these estimates by a bounded amount.

Replace each interval of unit mass by its centroid. This changes counts by at most one. The density is uniformly asymptotic to $\log x/(2\pi)$ on these intervals, so adjacent centroids are $(2\pi+o(1))/\log x$ apart. First-order terms cancel about the centroid, giving total discretization error $O_t(V/\log V)$ at fixed frequencies. Apply the two-lattice rounding above on the long blocks. Each point moves by at most $2\pi/(3L)$. Since $\log x/L\to1$ there, the resulting gaps are at least $(2\pi/3+o(1))/\log x>1/\log x$, and only $O(1)$ points can cross any counting cutoff. Successive block choices still give $|J_U(3L)|\gg L$. This single simple spectrum attains those readings with all fixed-frequency main terms, gaps on the scale of the mean spacing, and $O(\sqrt{\log V})$ counting discrepancy.

One can also impose simplicity and an $O(1)$ discrepancy from the smooth counting function by constructing the ordinates directly. `MODEL` Start with simple positive ordinates defined by $N_0(\beta_n)=n$ on the increasing branch of $N_0(y)=y(\log(y/(2\pi))-1)/(2\pi)$. Move the points of $[1.1H,1.9H]$ to one of the same two lattices. `ARGUED` The initial spacing $\sim2\pi/L$ exceeds the lattice spacing, so the $O(1/L)$ displacements preserve simplicity and change the count at any cutoff by $O(1)$. At fixed $t\ne0$, integrating the density $N_0'$ by parts contributes $O_t(\log(2+V))$, while the $O(1)$ counting discrepancy contributes $O_t(V)$. There are $\asymp HL$ points in the block. Choose the lattice giving $|J_U(3L)|\gg L$ to obtain $Q_T^{\rm off}\gg L^3$ along the subsequence.

There is an obstruction to uniformly bounded counting discrepancy. If $D(x)=N(x)-N_0(x)=o(x)$ and all fixed-frequency main terms hold, integration by parts in $\int_1^V e^{itx}\,dD(x)$ at $t=\log p$ gives a limiting mean Fourier coefficient of modulus $1/(2\pi\sqrt p)$ for $D$. For any finite set of primes, the normalized Gram matrix of their exponentials on $[1,V]$ tends to the identity. Bessel's inequality gives a lower bound for the limit inferior of the mean square, namely $\sum_{p\le P}1/(4\pi^2p)$ for every $P$. Hence $V^{-1}\int_1^V|D(x)|^2\,dx\to\infty$. [Density construction and mean-square obstruction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353902758)

For any prescribed nondecreasing $G(V)\to\infty$, the pointwise counting discrepancy can still be $O(1+G(V))$. Replace the density's activation condition by $n\le\min(\log x,G(x)^2)$, starting where $G$ is nonnegative. Every fixed resonant term eventually turns on, and the counting error only needs to be summed up to the smaller threshold. Centroid discretization and sparse-block rounding each add a bounded counting error. The same model thus retains the natural spacing, the fixed-frequency main terms, and the large readings at sparse centers for an arbitrarily slowly diverging discrepancy envelope. [Choosing activation heights for a prescribed envelope](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7354441747) In each case the counting and fixed-frequency inputs alone leave room for failure at the prescribed centers. Realizing the projection with an oriented clock or gate remains a `MODEL`. It requires calibrating the same signed lag, gain, and spectral weights. A physical implementation requires independent measurements.

**What do readings on either side tell us about the center?** `ARGUED` Write $c=3L$. On a window of half-width $h=bL^{-3/2}$, the pointwise bound $|J_U(c)|\ll L^{-1/2}$ is equivalent to the local mean-square bound $(2h)^{-1}\int_{-h}^h |J_U(c+\theta)|^2\,d\theta\ll L^{-1}$. Differentiate termwise, count ordinates up to $H$, and sum the fourth-power decay of $W$ on dyadic shells above $H$ to get $\sup|J'_U|\ll L/b$. Readings throughout the window then differ by $O(L^{-1/2})$, and the mean-square bound supplies at least one point satisfying the pointwise bound.

How wide a window can we use if we know its mean square? Give $[-1,1]$ the even weight $K(t)=(9-15t^2)/8$. Its integral is one and its second moment is zero, so it preserves a constant reading and cancels the quadratic variation about the center. Put $A_h=\int_{-1}^1 K(t)J_U(c+ht)\,dt$. Since $\int_{-1}^1 K^2=9/8$, Cauchy–Schwarz gives the first of the following bounds for $0<h\le b$.

$$
|A_h|\le\frac32\left(\frac1{2h}\int_{-h}^h |J_U(c+\theta)|^2\,d\theta\right)^{1/2},
\qquad |A_h-J_U(c)|\ll L(h/b)^3 .
$$

For the second bound, write $\widehat K(y)=\int_{-1}^1 K(t)\cos(yt)\,dt$. Expanding the cosine through its quadratic term gives $|1-\widehat K(y)|\ll\min(|y|^4,1)$. Each frequency contributes at most $2b m_\gamma |W(b\gamma)|\,|1-\widehat K(h\gamma)|$ to the error. The sum for $\gamma\le H$ is $O(L(h/b)^4)$. On $H<\gamma\le1/h$ the two factors have product $O((h/b)^4)$. Up to $U$, each unit height interval contains $O(L)$ zeros with multiplicity, so this range contributes $O(L(h/b)^3)$. Above $1/h$ the fourth-power decay gives the same bound on summing dyadic shells. At $h=bL^{-1/2}$ the signed average is therefore within $O(L^{-1/2})$ of the central reading. An ordinary mean square of $O(L^{-1})$ on this wider window suffices for the desired pointwise bound. In the reverse direction the central bound directly controls the signed average $A_h$ on this scale.

::: {.problem #prob-ou-dyadic-prime-fixed-center title="The smoothed prime remainder at the prescribed dyadic centers"}
`OPEN` For the actual zeta zeros, does $|J_U(3L)|=O(L^{-1/2})$ hold for every sufficiently large $j$? By the explicit formula this is equivalent to $|P_p-B|=O(L^{-1/2})$ at the same centers. Uniform boundedness of the full off-diagonal energy is a separate question.
:::

**Equal slope jumps and different clock levels (four actual zeros, `MODEL / ARGUED / CERT`).** Use the critical-line theorem [@thm-ou-ch03-imported-rh]. Fold conjugate zero pairs onto the positive ordinates. The reference probability law $p_0$ gives $\gamma$ mass $w_\gamma=2m_\gamma/[M(1/4+\gamma^2)]$, where $m_\gamma$ is its multiplicity and $M=2+\gamma_{\rm E}-\log(4\pi)$ is the total reciprocal-square mass over both signs. Use the four positive-ordinate enclosures of radius $10^{-6}$ centered at $14.134725,21.022040,25.010858,30.424876$. For these four ordinates $\gamma_j$ put $c_j=(4\gamma_j^2-1)/(4\gamma_j^2+1)$ and $d_j=1/\prod_{k\ne j}(c_j-c_k)$. Set $b_j=d_j/\sum_k|d_k|$. Write $w_j=w_{\gamma_j}$. Add $\tau b_j$ at these four sites and retain every other weight to obtain the model preparation $p_\tau$. For the comparison choose distinct $\tau,\sigma$ in $(-\min_{b_j>0}w_j/b_j,\ \min_{b_j<0}w_j/(-b_j))$, so all masses stay positive. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Ordinate enclosures](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Quadratic interpolation gives $\sum_j b_j c_j^k=0$ for $k=0,1,2$. The first three normalized Li readings, defined as the means of $(1-T_n(c))/(1-c)$ for Chebyshev polynomials $T_n$, therefore agree for every $\tau$. In a calibrated Hopf frame the tilt gives $(r,0,c)$ and a quarter turn about the third axis gives $(0,r,c)$, where each sampled ordinate $\gamma$ gives $c=(4\gamma^2-1)/(4\gamma^2+1)$ and $r=\sqrt{1-c^2}$. Assign $p_\tau$ to the first route and $p_\sigma$ to the second. The axial squared projection has the same mean on both routes. A labelled window along the first axis reads $\mathbb E_{p_\tau}r^2>0$ on the first route and zero on the second.

In log-time $y=\log x$, read $F_\tau(y)=\mathbb E_{p_\tau}\cos(\gamma y)$. The integrated explicit formula gives $F_0$ from $U(e^y)$ with the constant and trivial-zero corrections. At $y=\log(p^k)$ its derivative jumps by $\log p/(M\sqrt{p^k})$. The added term $\tau B(y)$, with $B(y)=\sum_j b_j\cos(\gamma_j y)$, is smooth, so every slope jump agrees. At $\log 2$ the ordinate enclosures give $-0.270735<B(\log 2)<-0.270731$. With the reference level and $B(\log 2)$ calibrated, an absolute clock error of at most $\eta$ gives an error below $3.7\eta$ in $\tau$ for $\eta>0$. [Integrated explicit formula](lean:D5/S3/Weil/Mertens/IntegratedExplicit/WholeFormula.actual_integrated_explicit_formula) · [Derivation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284810974)

Independent control of lag and time sum lets a projected squared overlap detect the slope jump at prime $2$.

**A squared-overlap reading at the path junction ($\log 2$, model example).** The frozen declaration `D5/S3/Zeros/GRH.riemannHypothesis` in [@thm-ou-ch03-imported-rh] places every nontrivial zero at $1/2+i\gamma$. For this preparation use the full signed spectrum, with weight $m_\gamma/(2Z\gamma^2)$ on each mode at $\pm\gamma$, where $m_\gamma$ is the analytic multiplicity and $Z=\sum_{\gamma>0}m_\gamma/\gamma^2$. Let $x_t$ have phases $e^{\pm i\gamma t}$ for real preparation times $t$ relative to a fixed phase origin. In each pair the same orthogonal projector $P_\sigma=(I+\sigma J)/2$ acts on both states, where $J$ exchanges the two signs at each height and $\sigma=\pm1$. Condition on success at both endpoints. For lag $y=t-s$ and time sum $u=s+t$, the squared overlap of the two normalized outputs is

$$
F_\sigma(y,u)=\frac{[C(y)+\sigma C(u)]^2}{[1+\sigma C(u-y)][1+\sigma C(u+y)]},
\qquad C(y)=Z^{-1}\sum_{\gamma>0}\frac{m_\gamma}{\gamma^2}\cos(\gamma y).
$$

The two denominator factors are twice the individual projection success probabilities. Multiplying either output by a nonzero complex scalar leaves $F_\sigma$ unchanged. Put $c=\log 2$. At $u=c/2$ both throughput factors are differentiable at $y=c$. The fidelity derivative therefore jumps by $2[C(c)+\sigma C(c/2)]\Delta C^\prime(c)/[(1+\sigma C(-c/2))(1+\sigma C(3c/2))]$. The explicit formula gives $\Delta C^\prime(c)>0$, and $C(c)+\sigma C(c/2)$ lies in $(-0.34,-0.32)$ for $\sigma=+1$ and $(-0.43,-0.41)$ for $\sigma=-1$. Both jumps are negative. At $u=0$, the identity $P_\sigma x_{-t}=\sigma P_\sigma x_t$ makes both fidelities equal to $1$ at every nonzero lag. The explicit formula gives $C^\prime(v)=(4Z)^{-1}\log v+O(1)$ as $v\downarrow0$, while $C$ is locally Lipschitz near each nonzero lag. If $|C(y)|=1$, every mode has the same sign there, forcing $C(y+v)=\pm C(v)$. At any $y\ne0$ this would reproduce the singularity at zero. Hence both channels have positive throughput and the unprojected fidelity is $C(y)^2<1$.

Take a round sphere with quarter arcs of length one and a static product metric with light speed one. The direct route $e_1\to e_3$ waits $9/4$ and travels at speed $12/13$. The broken route $e_1\to e_2\to e_3$ travels both legs at speed $3/5$. Both finish at coordinate time $10/3$ and proper time $8/3$. At the junction's coordinate time $5/3$, their proper times are $5/3$ and $4/3$. Use the conversion $y=(3c/4)\tau$ to center separately prepared lag scans at $5c/4$ and $c$, respectively.

In each scan fix one channel and read at the prescribed center and at offsets $\pm h$, with $h=1/32$ and nominal sum $u=c/2$. Subtract twice the central fidelity from the sum of the two outside readings, then divide by $h$. Both projection success probabilities exceed $1/3$ at every setting when each time sum may err by up to $1/16384$. If each fidelity reading may also err by up to $1/256$, the broken-route score minus the direct-route score is strictly below $-29/10$ for all four choices of the routes' channels. Using the integrated explicit formula and $\gamma_1>14$, interval arithmetic with the time-sum errors included bounds the score difference before reading errors by $(-5.9,-3.9)$ for the positive broken channel and $(-7.2,-5.0)$ for the negative one. Each bound covers both direct channels. The absolute coefficients of the six reading errors sum to $8/h=256$, so their contribution to the score difference is at most one. [Projection formula and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304105136)

A compactly supported window can also read four short-arc directions independently. In logarithmic coordinates, put mass $\Lambda(n)/\sqrt n$ at each of $\pm\log n$. Suppose the total duration of the two legs is one of $jh$ for $j=1,2,3,4$, and the right trigram aligns the two orthogonal probe readings so that their signs agree. Write $d_j$ for the probability mass with positive direction minus that with negative direction at the $j$th duration. The single-step reference chooses an independent fair sign at the same duration. Use the kernel $W(t/h)/h$ with $W(u)=(1-(u/r)^2)_+^4$ and $r=1/4$. At $\log p+ih$, take the two-step reading minus the single-step reading and multiply by $2h\sqrt p/\log p$. The coefficient of $d_j$ contributed by the central prime $p$ is exactly $W(i-j)-W(i+j)=\mathbf1_{i=j}$. The normalization accounts for the weight of the central prime.

Let $\Delta_-,\Delta_+$ be the distances from $\log p$ to the nearest other log prime-power site on each side in the two-sided measure, including the negative sites. Starting from scale zero, all four readings equal their respective $d_i$ exactly while $h\le\min\{\Delta_-/(3+r),\Delta_+/(8+r)\}$. Throughout this range each window receives only the central prime's contribution. The denominators come from the two extreme offsets $1-4$ and $4+4$. At $p=127$ the first site to enter is $128=2^7$ on the right. At $p=257$ it is $256=2^8$ on the left. The normalized linear readout of the short-arc directions then has condition number one. Window width also determines the bandwidth needed to reproduce it using the explicit formula with critical-line zeros. At a fixed center, truncating to $|\gamma|\le B/h$ for $B\ge2$ gives a normalized zero tail of $O_p(\log(2+B/h)/B^3)$ by four integrations by parts and the zero count in unit frequency intervals. [Compact windows, neighboring prime powers and the frequency cutoff](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7279752537)

The four directions can still be read separately when the sampling positions are known only to a fraction of the bin spacing. Suppose both preparations are measured at $\log p+(i+b_i)h$, with each $|b_i|\le E<1/2$. Give the window a flat top of height one on $|u|\le E$ and let it vanish for $|u|\ge1-E$. If $h\le\min(\Delta_-/4,\Delta_+/9)$, only the central prime can contribute. Bin $i$ lands on the flat top, while every other bin lies at least $1-E$ from the center. The four readings therefore still give the individual $d_i$. Half a bin is the sharp limit for four independently positioned samples. With alternating shifts of plus and minus half a bin, the first two samples coincide and so do the last two. This leaves at most two independent readings for the four direction masses. Even knowing that the first sign is fair can leave different direction distributions with identical data. [Flat-top windows, an exact half-bin collision and the cost in bandwidth](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7280129512) [Reversing a scan under common linear drift](appendix-c.md#ou-prime-reversed-clock-scans) still distinguishes two preparations with the same absolute displacement law and signed mean. If the window width stays fixed while the bin spacing $h$ shrinks, three mirror bins can cancel to fifth order in the pooled reading. Each bin still has a first-order signal, and the transport distance between the two signed preparations is $h/5$. [Fixed-window example and zero-tail bound](appendix-a-window-cutoffs-and-path-memory.md#ou-appc-pooled-direction-bins)

**Two ordered windows at prime $5$ (worked model).** Join consecutive vertices of $i\to k$ and $i\to j\to k$ by shortest arcs. Use the same constant speed on both routes, allow instantaneous turns, and assign a lag of $\log2$ per edge. For $n=(i+2j+2k)/3$, the squared Hopf projection $\langle qkq^*,n\rangle^2$ is $4/9$ at the shared endpoint $k$. Take a window reading at arrival and another after the common continuation $k\to i$, adding $\log(5/4)$ to both lags. The nominal centers are $\log(5/2),\log5$ for the direct route and $\log5,\log10$ for the broken route.

Use the peak-one cubic spline $F_4$ with half-width $d=(4/5)\log(11/10)$ and allow each center to drift independently by at most $d/4$. In exponential coordinates the window and drift extend by a factor of at most $11/10$ in either direction. The two outer windows have no prime powers in their interiors, and $11$ can only touch the zero-valued boundary of the last window. The middle window sees only $5$. Compute the continuous background integral at the actual center. By the frozen critical-line theorem, each nontrivial zero has the form $1/2+i\gamma$, so the zero sum can be indexed by its signed ordinate. Subtract from that integral the weighted cosine sum over the positive and negative ordinates with multiplicity. The resulting prime-power score is $A(c)=\int F_4((u-c)/d)\,d\mu(u)$, where $\mu$ has mass $\Lambda(m)/\sqrt m$ at $\log m$. [Frozen classical RH statement](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Full-spectrum calibration and spline window](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Within each ordered pair multiply the corrected scores by a common unknown gain $g\in[g_0,2g_0]$, with $g_0>0$, and add the same unknown offset $q$. The observer receives only the two ordered scores. Subtracting the first reading from the second cancels the offset. A positive difference selects the direct route and a negative difference selects the broken route. Set $m=(23/32)g_0\log5/\sqrt5$, where $23/32$ is the minimum window value over the drift range. The absolute difference is at least $m$ before noise. Absolute errors strictly below $m/2$ in each reading preserve its sign. At $m/2$, the zero-offset records $(0,m)$ and $(m,0)$ can both be moved to their midpoint.

How much drift is tolerable once the last window begins to see the prime $11$? In the same full-spectrum model allow each center to drift independently by at most $sd$, $0\le s\le1$. Write $w_n=\Lambda(n)/\sqrt n$, $A=w_5 F_4(s)$ and $J=w_{11}F_4(5/4-s)$. The first window always scores zero and the middle window has minimum score $A$. Only the prime powers $9,11$ can enter the last window, on opposite sides of its center. The atom at $11$ is closer and heavier, giving maximum score $J$. Independent drifts attain the required pair of extrema simultaneously. The minimum ordered difference on the direct route is $D=g_0 A$. On the broken route the maximum $U$ is $g_0(J-A)$ for $J\le A$ and $2g_0(J-A)$ for $J>A$. The differences from either preparation fill an interval, and the unknown offset translates each record arbitrarily along $(1,1)$. When $D>U$, a threshold of $(D+U)/2$ tolerates any per-reading absolute error strictly below $(D-U)/4$. At equality the records can meet. When $D\le U$, even noiseless records can coincide.

The zero threshold loses strict sign discrimination at $J=A$. The optimal threshold continues to discriminate until $J=3A/2$. Both crossings lie in $1/2<s<3/4$, where the two spline values are $2(1-s)^3$ and $2(s-1/4)^3$. With $\alpha_\lambda=(\lambda w_5/w_{11})^{1/3}$, the solution of $J=\lambda A$ is $s_\lambda=(\alpha_\lambda+1/4)/(1+\alpha_\lambda)$. For $\lambda=1,3/2$ these are $0.62472014$ and $0.65002447$, respectively. At $s=5/8$, for example, either route can give a positive difference, while the optimal threshold still tolerates absolute errors of $0.01880g_0$ per reading. [Drift thresholds, sharp error radius and window checks](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318777759)

The finite spectrum has its own measurable boundary. Retain the 111 pairs with $|\gamma|\le256$ and the same center-dependent background. Each finite cosine score now needs its actual extrema, including the first window that nominally contains no prime power. Write $[l_j,h_j]$, $j=1,2,3$, for the three score ranges in order and put $v=l_2-h_1$, $w=h_3-l_2$. Dividing by $g_0$, the minimum direct difference is $\min(v,2v)$ and the maximum broken difference is $\max(w,2w)$. On the positive axis the background expands as $e^{u/2}-\sum_{k\ge1}e^{-(2k+1/2)u}$. Integrating term by term against the spline and bounding the finite cosine sum gives an absolute second derivative below $4400$ with respect to the window center. Linear interpolation on a mesh of spacing $h$ therefore misses the score by at most $4400h^2/8$. Using 4096 cells per window puts the supremal drift ratio for noiseless finite-spectrum discrimination between $0.64986$ and $0.64987$. The normalized gap between the two endpoints exceeds $0.000020647$ at $s=0.64986$ and is below $-0.000007036$ at $s=0.64987$. At $s=5/8$, a 1024-cell enclosure places the normalized gap in $[0.074064129510,0.074092718100]$. Dividing by four gives a sharp per-reading radius between $0.0185160g_0$ and $0.0185232g_0$. [Finite zero sum, background tail and continuous-center enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7318909121)

Return to the original drift $s=1/4$ and its margin $m=(23/32)g_0w_5$. With only $|\gamma|\le256$ and the full-spectrum weights, the zero-count bound gives a truncation error below $0.019g$ per reading. An additional instrument error of at most $g_0/5$ per reading keeps the total error below $0.238g_0<m/2$. [Zero count, truncation bound, and reproducible calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7302831890)

## Can three unlabeled prime-power jumps calibrate a frame angle? {#prime-local-three-label-calibration}

`MODEL` Use the frozen critical-line theorem and count all paired zero ordinates with multiplicity in the real characteristic function $F_\eta$ of the centered Poisson preparation. Suppose an instrument scans a positive lag interval along a control coordinate $u$, reporting $Y(u)=aF_\eta(b+vu)+B(u)$. The constants $a,v$ are positive, the lag origin $b$ is unknown and the background $B$ has a continuous first derivative. The explicit formula gives a derivative jump of height $H_i=av(\eta/Z)\Lambda(n_i)/\sqrt{n_i}$ at $b+vu_i=\log n_i$ for each prime power $n_i$. The factor $v$ comes from differentiation in the control coordinate. [Frozen critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Explicit formula and local slope jumps](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Select three equally spaced jump positions $u_1<u_2<u_3$ in the scan, allowing other jumps between them. Equal spacing gives the integer identity $n_2^2=n_1n_3$. Unique factorization forces all three to be powers of the same prime $p$ with exponents in arithmetic progression, of positive integer step $k$. Hence
$$
r=(H_1/H_2)^2=p^k,\qquad H_2^2=H_1H_3,\qquad
v=\frac{\log r}{u_2-u_1}.
$$
The measured $r$ determines the prime and exponent step, leaving the starting exponent unknown. The amplitude, spectral normalization and lag origin all cancel. If two scans share a gain $g$ and $v=g\Theta$, measuring $v_0$ on the direct and orthogonally broken reference paths with known frame difference $\Theta_0=2\arctan(1/5)$ gives the unknown angle as $\Theta_0v/v_0$. The two scans may have different backgrounds. This reading uses a positive angle and assumes the stated affine relation between control and lag. [Geometric calibration from the right corner](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-small-native-latitude-trace)

Suppose $n_i\le M$, $v\le V$, and each actual jump has been located within $\epsilon$ of its reported position $\tilde u_i$. The following strict criterion upgrades approximate equal spacing to exact equal spacing.
$$
V\bigl(|\tilde u_1-2\tilde u_2+\tilde u_3|+4\epsilon\bigr)
 <\log\!\frac{M^2}{M^2-1}.
$$
If $n_1n_3$ and $n_2^2$ are distinct integers, each at most $M^2$, their logarithms differ by at least the right-hand side. If the measured heights at the located jumps also have relative error at most $0\le e<1$, the true $r$ lies between $(\tilde H_1/\tilde H_2)^2$ multiplied by $((1-e)/(1+e))^2$ and by its reciprocal. If this interval contains a single positive prime power, it identifies $p^k$. The error conditions concern the positions and heights of individually located jumps.

Once the speed is known, a jump belonging to another prime can also recover the origin. At a fourth selected jump $u_4$ compute $x=\exp(v(u_4-u_1))$. Its true value is $n_4/n_1$. Write it in lowest terms as $a_4/b_4$. If $a_4>1$ has a prime divisor different from $p$, the two labels are coprime, so $a_4=n_4$ and $b_4=n_1$. Then $b=\log b_4-vu_1$, and the first jump height gives the amplitude $a=H_1 Z\sqrt{b_4}/(v\eta\log p)$. For example, if the chosen triple comes from $4,8,16$ and the fourth jump comes from $9$, the exponentiated relative position is $9/4$. Its denominator identifies the first label as $4$. With only selected jumps of a single prime and unknown amplitude, adding $j$ to every exponent, adding $j\log p$ to the lag origin, and multiplying the amplitude by $p^{j/2}$ preserves all the selected positions and heights.

For a finite-precision version, bound all labels by an integer $M\ge2$. Enclose $x$ from the position and speed intervals. Distinct reduced fractions with different denominators at most $M$ are separated by at least $1/(M(M-1))$, since their cross products differ by a nonzero integer. Fractions with the same denominator differ by at least $1/M$. Thus an interval narrower than $1/(M(M-1))$ contains at most one positive fraction with numerator and denominator at most $M$. Enumerating that fraction and checking its numerator's prime divisors implements the origin recovery above.

With calibrated speed and unknown origin, retaining all three measured positions can tolerate more error than retaining only their second difference. Fix $v>0$ and a label bound $M$. Let $\mathcal A$ contain the strictly increasing triples of prime powers with $n_1n_3=n_2^2$, and $\mathcal N$ the other strictly increasing triples of prime powers. Each located position can have an independent error bounded by $\epsilon$. When both classes are nonempty, define
$$
R_M=\min_{\boldsymbol n\in\mathcal A,\boldsymbol m\in\mathcal N}
\frac{\max_i(m_i/n_i)}{\min_i(m_i/n_i)},\qquad
D_M=\min_{\boldsymbol m\in\mathcal N}
\frac{\max(m_1m_3,m_2^2)}{\min(m_1m_3,m_2^2)} .
$$
Using all three positions, uniform discrimination is possible exactly for $\epsilon<\log R_M/(4v)$. Indeed, the coordinate differences between two triples are $v^{-1}\log(m_i/n_i)$ plus a common constant. Choose this constant so the largest and smallest differences are negatives of each other. The least maximum distance is then $\log(\max_i(m_i/n_i)/\min_i(m_i/n_i))/(2v)$, and the error boxes first intersect at half that distance. Using only $\tilde u_1-2\tilde u_2+\tilde u_3$ gives the threshold $\epsilon<\log D_M/(8v)$, because the errors in that statistic fill $[-4\epsilon,4\epsilon]$.

`CERT` For $M=32$, enumerate $n=p^k\le32$ and group the ordered triples. Exactly five belong to $\mathcal A$. Comparing the two minima by integer cross multiplication gives $R_{32}=32/31$, attained by $(2,4,8)$ and $(8,16,31)$, and $D_{32}=289/288$, attained by $(9,17,32)$. At each threshold a midpoint record is compatible with both classes, so the bounds are sharp for their respective observables.

<a id="prime-local-smooth-three-peak-cutoff"></a>

**How precisely does a cutoff at 20,000 locate three smooth peaks?** A jump position can calibrate a clock. Smoothing the point mass behind the jump produces a peak, whose position can shift when the spectrum is truncated or the scan is sampled on a grid. Here the three search intervals and their labels are fixed in advance.

`ARGUED` Use the half-width $\delta=1/64$ and set $\phi(x)=\exp(1-1/(1-x^2))$ for $|x|<1$, extended by zero. The window has unit peak height. Define $\Phi(y)=\int_{-1}^1\phi(x)\cos(yx)\,dx$ and use the positive-axis background $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$ from §G.5.2. In the angular-frequency convention the corrected reading is

$$
P_H(s)=\int_{-\delta}^{\delta}\phi(x/\delta)B(s+x)\,dx
       -2\delta\sum_{0<\gamma\le H}\Phi(\delta\gamma)\cos(s\gamma).
$$

Take $H=20000$. The sum includes every actual positive ordinate up to and including $H$, counted with analytic multiplicity. The factor $2$ includes the conjugate zeros. The frozen classical RH gives real part $1/2$. The alternating $\eta$ series is positive at $1/2$, and $\zeta(1/2)=\eta(1/2)/(1-\sqrt2)$, so no ordinate zero contributes. Test the explicit formula against the average of the windows centered at $s$ and $-s$, $\bigl[\phi((u-s)/\delta)+\phi((u+s)/\delta)\bigr]/2$. The full-spectrum reading is
$P_\infty(s)=\sum_{n=2}^4 w_n\phi((s-\log n)/\delta)$ with $w_n=\Lambda(n)/\sqrt n$. The von Mangoldt function is $\Lambda(p^k)=\log p$ for primes $p$ and integers $k\ge1$, and is zero otherwise. The test window is supported away from the origin. Its transform $\delta\Phi(\delta\gamma)\cos(s\gamma)$ is entire and rapidly decreasing in every fixed horizontal strip. The two half-weights give one mass per prime power. Only the bumps at $2,3,4$ enter the search range, and each is supported strictly inside its interval in the table. The pole and Gamma terms retain their exact integral at the cutoff. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) · [Positive-axis explicit formula in §G.5.2](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Carneiro, Chandee and Milinovich, 2013 preprint, Lemma 5](https://arxiv.org/abs/1309.1526v1)

`ARGUED / CERT` Each closed interval has a unique continuous global maximum at $\widehat s_n$. Set $h=10^{-5}$ and sample the half-step grid $(k+1/2)h$ for $k\in\mathbb Z$ within each interval. Each interval also has a unique highest grid point $g_n$. Distances are in log units, and the height enclosures are for the grid points.

| $n$ | Search interval | Strict bound on $\lvert\widehat s_n-\log n\rvert$ | $g_n$ | Enclosure for $P_H(g_n)$ |
| --- | --- | ---: | ---: | --- |
| $2$ | $[2/3,9/10]$ | $1.453\times10^{-6}$ | $0.693145$ | $[0.490128802,0.490129323]$ |
| $3$ | $[9/10,5/4]$ | $1.140\times10^{-6}$ | $1.098615$ | $[0.634283821,0.634284342]$ |
| $4$ | $[5/4,17/12]$ | $2.152\times10^{-6}$ | $1.386295$ | $[0.346573329,0.346573850]$ |

`ARGUED` The Fourier decay of the window controls the omitted tail. For $y>0$, use the analytic extension of the window from the interior of the interval to deform the path in $\int_{-1}^1\phi(x)e^{iyx}\,dx$ to $z=x+i(1-|x|)$. The path lies in the closed unit disk and touches its boundary at $z=i$, where the extended integrand is analytic. Shrinking arcs at the endpoints have $|\phi(z)|$ uniformly bounded. Put $d=1-|x|$. In $2/(1-z^2)=1/(1-z)+1/(1+z)$, the real part of the term at the nearer endpoint is $1/(2d)$, and the real part of the other is at least $1/2$. Thus

$$
|\Phi(y)|\le 2\sqrt2\,e^{3/4}\int_0^1 e^{-1/(4d)-yd}\,dd
\le \frac{2\sqrt\pi\,e^{3/4}e^{-q}}{q\sqrt{q-1}},\qquad q=\sqrt y>1.
$$

For the second inequality, extend the integral to $d>0$, substitute $d=e^u/(2q)$ and combine the two halves of the $u$-axis. The integral becomes $q^{-1}\int_0^\infty\cosh(u)e^{-q\cosh(u)}\,du$. The inequalities $1+u^2/2\le\cosh u\le e^{u^2/2}$ give the Gaussian bound.

For $t\ge H$ we have $\sqrt{t/64}>17$ and $2\sqrt\pi\,e^{3/4}<8$. Set $f_j(t)=t^j e^{-\sqrt{t/64}}/\sqrt{t/64}$ for $j=0,1,2$. These functions are positive and decreasing. The tails are absolutely summable, which permits termwise differentiation up to order two. Let $N(t)$ count $0<\gamma\le t$ with multiplicity and set $M(t)=t(\log(t/(2\pi))-1)/(2\pi)$. Hasanalizade, Shen and Wong give $|N(t)-M(t)|\le C(t)=0.1038\log t+0.2573\log\log t+9.3675$ for $t\ge e$. Since $C(H)<12$ and $C(t)/t$ decreases on $[H,\infty)$, integrating by parts with the right-continuous count and using $C(t)\le12t/H$ gives

$$
\begin{aligned}
\sup_s |(P_H-P_\infty)^{(j)}(s)|
 &\le \frac1{16}\sum_{\gamma>H} f_j(\gamma)\\
 &\le \frac1{16}\left[\int_H^\infty f_j(t)M'(t)\,dt
         +24f_j(H)+\frac{12}{H}\int_H^\infty f_j(t)\,dt\right]
 < E_j ,
\end{aligned}
$$

where the supremum is over the whole search range and $(E_0,E_1,E_2)=(2.60\times10^{-7},0.00581,132)$. The counting error at $H$ contributes at most $12f_j(H)$. In the integral, the counting error is bounded using $\int_H^\infty t(-f_j'(t))\,dt$, which gives the other $12f_j(H)$ and the final integral. [Original zero-count estimate, Corollary 1.2](https://arxiv.org/abs/2107.06506v1)

`CERT` To reproduce the tail constants in rational arithmetic, take $a=1767/100$ and $b_*=2119/10^{11}$. Check $64a^2<H$ and $b_*\sum_{k=0}^{80}a^k/k!>1$, so that $e^{-a}<b_*$. Substitute $t=64q^2$, lower the limit of integration to $a$ and use $M'(64q^2)\le(9+2(q-a)/a)/6$. Put $L_j=\sum_{k=0}^{2j}\binom{2j}{k}a^{2j-k}k!$ and let $U_j$ be the same sum with $(k+1)!$ in place of $k!$. Set

$$
I_j=128\cdot64^j b_*L_j,\qquad
J_j=\frac{128\cdot64^j b_*}{6}(9L_j+2U_j/a),\qquad
F_j=H^j b_*/a .
$$

It then suffices to compare $(J_j+24F_j+12I_j/H)/16<E_j$.

`ARGUED / CERT` A second tail bound comes from integrating $\Phi$ by parts ten times. In $|z-x|<d=1-|x|$, the reciprocal term at the nearer endpoint has real part at least $1/(2d)$ and the other has real part at least $1/2$. Cauchy's estimate as the radius tends to $d$ gives $|\phi^{(10)}(x)|\le10!d^{-10}e^{3/4-1/(4d)}$. Substitute $u=1/(4d)$ and use $2e^{3/4}<5$ and $\int_0^\infty u^8e^{-u}\,du=8!$ to get $\|\phi^{(10)}\|_1\le D_{10}=5\cdot10!\cdot8!\cdot4^9$. All derivatives of the window vanish at the endpoints, so $|\Phi(y)|\le D_{10}|y|^{-10}$ for $y\ne0$. Apply the same right-closed partial summation with $f(t)=t^{-p}$ and use $2\pi>6$ and $\log(H/(2\pi))<9$ to get

$$
\sum_{\gamma>H}\gamma^{-p}
<\frac{H^{1-p}}{6}\left(\frac{9}{p-1}+\frac{1}{(p-1)^2}\right)+\frac{36}{H^p},
\qquad p=10-j,\quad j=0,1,2 .
$$

Multiplying by $2\delta^{-9}D_{10}$ bounds the height, slope and curvature tails by $2.302\times10^{-6}$, $0.0518$ and $1185$, respectively, with strict inequalities. The adjacent-grid comparisons below use the tighter contour bounds.

`ARGUED` Put $\rho=10^{-4}$ and $v=(\rho/\delta)^2$. Within each search interval, at distance at least $\rho$ from $\log n$, the full-spectrum height drops by more than $v/3$, since $w_n>1/3$ and $1-e^{-v/(1-v)}\ge v$. This exceeds $2E_0$ plus the full-spectrum height loss at the nearest grid point, which is at most $z_h/(1-z_h)$ for $z_h=(h/(2\delta))^2$. The continuous and grid maxima therefore lie inside the $\rho$-neighborhood. This excludes the search endpoints as well. Since $\phi''(x)=\phi(x)(-2+6x^4)/(1-x^2)^4$, in these neighborhoods $-P_\infty''$ exceeds $m_n=4000,5100,2700$, respectively. For example, insert the lower weight bounds $0.49,0.63,0.34$ into $4096w_n(1-v/(1-v))(2-6v^2)$. As $E_2<m_n$, the truncated profile is strictly concave there. Its derivative vanishes at $\widehat s_n$, and $P_\infty'(\log n)=0$, giving $|\widehat s_n-\log n|<E_1/m_n$.

`CERT` For $n=2,3,5$, compute $2\sum_{k=0}^{39}z^{2k+1}/(2k+1)$ with $z=(n-1)/(n+1)$ and a remainder below $2z^{81}/[81(1-z^2)]$. Use $\log4=2\log2$. These enclosures check the window boundaries and the nearest grid points. Write $d_n=|g_n-\log n|<h/2$. Symmetry and the curvature bound make the full-spectrum reading at $g_n$ at least $m_n h(h/2-d_n)$ higher than either neighbor. The slope tail can change each difference by at most $E_1h$. The remaining gaps strictly exceed $5.4677\times10^{-8},5.8622\times10^{-8},5.9650\times10^{-8}$, respectively. Local strict concavity rules out farther grid points in the neighborhood. To reproduce the peak heights, enclose $\sqrt n$ between $\lfloor\sqrt{n\,10^{40}}\rfloor/10^{20}$ and that value plus $10^{-20}$. Apply $1-x\le e^{-x}\le1-x+x^2/2$ at $x=(d_n/\delta)^2/[1-(d_n/\delta)^2]$ and multiply by $w_n$. Add and subtract $E_0$ and round outwards to the displayed precision. At 128-bit precision the Python interface `arb(20000).zeta_nzeros()` to FLINT 3.6.0 independently returns the exact count $N(20000)=22491$. [FLINT 3.6.0 zero-count program](https://github.com/flintlib/flint/blob/v3.6.0/src/acb_dirichlet/zeta_nzeros.c)

Suppose the absolute reading error at each grid point is at most $10^{-6}$, with either sign allowed at each point. The height-loss comparison still confines the reported peak to the $\rho$-neighborhood after adding $2\times10^{-6}$. The exact grid point can change. Choose the neighbor closer to the center. Between that point and $g_n$, $-P_\infty''<8200$, so the difference in their $P_H$ values is below $8200h^2/2+E_1h<4.7\times10^{-7}$. Starting from exact readings, raising just that neighbor's reading by $10^{-6}$ makes it the highest reported point in its interval. To check the adjacent differences directly from the zeros, use a complete ordinate catalogue with certified analytic multiplicities, and evaluate the finite sum and background integral with error at most $2\times10^{-8}$ on each difference to a neighbor. Global grid optimality follows from the uniform localization and local strict concavity proved above.

`MODEL / CERT` Prescribe clock reports $u_n=b+A g_n$ with $A>0$. Fit an affine clock using the reports at labels $2$ and $3$, with $\widehat A=(u_3-u_2)/\log(3/2)$ and $\widehat b=u_2-\widehat A\log2$. Writing $\alpha=\log2/\log(3/2)$, the held-out label $4$ gives

$$
\begin{aligned}
R &= u_4-u_2-\alpha(u_3-u_2),\\
\frac R{\widehat A}
  &= \frac{g_4-g_2}{g_3-g_2}\log(3/2)-\log2
 \in[-5.543238\times10^{-6},-5.543237\times10^{-6}] .
\end{aligned}
$$

The same rational log enclosures give the last interval. The negative sign depends on selecting the grid points in the table. Raising just the exact reading at $0.693155$ by $10^{-6}$ moves the selected peak for label $2$ from $0.693145$ to $0.693155$, still within $10^{-4}$ of $\log 2$. Refitting with the selected points changes $R/\widehat A$ from about $-5.543237396\times10^{-6}$ to about $+1.551828189\times10^{-6}$.

Substituting continuous peaks for grid points gives a two-sided bound $|R|/A<5.13\times10^{-6}$ from the location errors. If the three clock reports have additional absolute errors $\epsilon_n$, their contribution to the absolute error in $R$ is at most $(\alpha-1)\epsilon_2+\alpha\epsilon_3+\epsilon_4$, and the error in the fitted gain is at most $(\epsilon_2+\epsilon_3)/\log(3/2)$. The third peak is held out of the clock fit. Its location proof uses $\Lambda(4)=\log 2$.

Using this arithmetic prediction on routes of the minimal arc body calls for independently measured route durations and calibration of the directed observation axis, the conversion to positive lag and the multiplicity-weighted spectral response. One ray class can contain opposite directed endpoints, so a directed reading uses the calibrated axis. The constant-speed law for equal arc lengths constrains the arc-length parametrization. Predicting joint peak shifts also requires the joint observation law for shared or independently redrawn spectral samples. [Directed endpoints and projective readings](appendix-a-cayley-label-information.md#ou-cayley-squared-orthogonal-projections)

<a id="prime-local-shared-phase-clock-residual"></a>

**How often does shifting the grid reverse the clock residual?** `MODEL` Use the same three labeled peaks, windows, and positive affine clock as above. Draw one phase $\theta$ uniformly on $[0,1)$ per scan. In each window select the highest exact reading on the same grid $h(\mathbb Z+\theta)$ with $h=10^{-5}$. Write $g_n=h(k_n+\theta)$ and $u_n=b+Ag_n$ for $n=2,3,4$. The clock fitted at 2 and 3 has gain $\widehat A=(u_3-u_2)/L$, with $L=\log(3/2)$ and $\alpha=\log2/L$. For $d_{ij}=k_i-k_j$ the held-out residual at 4 satisfies

$$
R/A=h(d_{42}-\alpha d_{32}),\qquad
R/\widehat A=Ld_{42}/d_{32}-\log2.
$$

`ARGUED / CERT` At full spectrum the symmetric peak in each window is centered at $\ell_n=\log n$. Apart from ties of probability zero, $k_n=\lfloor\ell_n/h+1/2-\theta\rfloor$. At phase zero the three indices are $(69315,109861,138629)$. Each falls by one at $\tau_n=\{\ell_n/h+1/2\}$, where braces denote fractional part. In label order the switch phases are approximately $(0.218055995,0.728866811,0.936111989)$. The disjoint phase intervals give the following distribution. The first row joins the two ends of the unit interval.

| Phase | $(d_{32},d_{42})$ | $10^6R/\widehat A$ (approx.) | Probability (approx.) |
|---|---|---:|---:|
| $[0,\tau_2)\cup(\tau_4,1)$ | $(40546,69314)$ | $+1.551828189$ | $0.281944005$ |
| $(\tau_2,\tau_3)$ | $(40547,69315)$ | $-5.543237396$ | $0.510810816$ |
| $(\tau_3,\tau_4)$ | $(40546,69315)$ | $+11.551954172$ | $0.207245178$ |

Although a majority of scans give a negative residual, $\mathbb E(R/A)=0$. Indeed $e_n=(g_n-\ell_n)/h=\{\theta-\tau_n\}-1/2$ almost surely, so each individual rounding error has zero mean. The three errors depend on the same draw. For $v=\{\tau_j-\tau_i\}$, integrating the product of the two sawtooths across its break at $v$ gives $\operatorname{Cov}(e_i,e_j)=1/12-v(1-v)/2$.

**Which signs survive a finite spectral cutoff?** `ARGUED` Use the height and curvature tail bounds above, which apply to every $H\ge20000$ by absolute summability of their positive majorants. For any phase, the nearest grid point lies within $h/2$ of $\ell_n$. The same height comparison confines every maximizing grid point to $|s-\ell_n|<\rho=10^{-4}$. Here $P_H$ is strictly concave, and the full profile satisfies $-P_\infty''>m_n$ with $(m_2,m_3,m_4)=(4000,5100,2700)$. Write $D_n(x)=P_H(\ell_n+x+h/2)-P_H(\ell_n+x-h/2)$ for the height difference of two neighbors. Their full-spectrum difference vanishes at $x=0$ and its derivative is less than $-m_n h$ when both neighbors lie in the neighborhood. A slope tail bound $E_1$ changes the difference by less than $hE_1$. Thus $D_n$ has a unique local root $x_n$ with $|x_n|<E_1/m_n$. Strict concavity and the signs of the adjacent differences select the grid point nearest to $\ell_n+x_n$. The switch phases now have real lifts $\sigma_n=\tau_n+x_n/h$.

At $H=20000$ put $\lambda_n=0.00581/(m_n h)$. Every grid index agrees with its full-spectrum value on $(\tau_2+\lambda_2,\tau_3-\lambda_3)$, of length greater than $0.25163924$. Under the common phase, the probability of any index changing is at most $\sum_n\lambda_n<0.474357$, by taking the union of the arcs from each original switch to its displaced switch. Starting at $\theta=1/2$, the residual is negative. In the next period the switches occur at $\sigma_3$, $\sigma_4$ and $1+\sigma_2$, with $\sigma_3<1+\sigma_2$. In event orders $(3,2,4)$ and $(3,4,2)$ the successive signs, including the initial one, are $(-,+,+,-)$. In order $(4,3,2)$ they are $(-,-,+,-)$. These follow by decreasing the corresponding $k_n$ by one in the residual formula. Simultaneous switches have zero interval between them. The probability $p_H$ of a negative residual therefore satisfies

$$
p_{20000}=\sigma_3-\max(\sigma_2,\sigma_4-1),\qquad
0.25163924<p_{20000}<0.76998239.
$$

`CERT` A higher cutoff certifies the majority sign. At $H_0=30000$ use $a=21.65$ and $b_*=396/10^{12}$ in the contour tail certificate above. Rational arithmetic gives $64a^2<H_0$ and $b_*\sum_{k=0}^{80}a^k/k!>1$. The same exponential sums at $11,3,9$ certify $e^{11}>H_0$, $e^3>11$ and $6e^9>H_0$, giving $C(H_0)<12$ and the stated bound on $M'$. For $j=1$ the expression $(J_1+24F_1+12I_1/H_0)/16$ is below $0.000159$. Its positive absolute tail majorizes the slope error at every $H\ge H_0$. Even with $E_1=0.00017$, the three switch intervals now lie in $(0,1)$ in their original disjoint order. The residual has the same three possible values as the table. In particular,

$$
p_H=\sigma_3-\sigma_2,\qquad
|p_H-(\tau_3-\tau_2)|<
\frac{0.00017}{h}\left(\frac1{4000}+\frac1{5100}\right),
\qquad 0.5032<p_H<0.5184\quad(H\ge30000).
$$

The rational logarithm enclosures above give both probability intervals. At finite $H$ the uniform shift gives $\mathbb E(g_n)=\ell_n+x_n$, hence $\mathbb E(R/A)=x_4+(\alpha-1)x_2-\alpha x_3$. The majority sign at $H=20000$ can be determined by locating the displaced switches. Using these probabilities for arc-route timings requires a scan with the specified common phase, labeled positive lags and a calibrated affine clock. [Three-peak spectral input and tail bounds](#prime-local-smooth-three-peak-cutoff)

**Where do the switches actually occur at height 20,000?** `CERT` Write $Q(y)=P_{20000}(y+h/2)-P_{20000}(y-h/2)$ and let $(k_2,k_3,k_4)=(69315,109861,138629)$. The center of the comparison at phase $s$ is $y=h(k_n-1/2+s)$. The zero of $Q$ gives $\sigma_n$. The following integer pairs enclose the three switches. Divide both endpoints by $2^{24}$.

| Label | Left numerator | Right numerator |
|---|---:|---:|
| 2 | 3658330 | 3658331 |
| 3 | 12228406 | 12228407 |
| 4 | 15705347 | 15705348 |

The switches preserve their full-spectrum order. Subtracting the interval for $\sigma_2$ from that for $\sigma_3$ gives $8570075/2^{24}<p_{20000}<8570077/2^{24}$. Thus 51.0816276% to 51.0816396% of these scans give a negative residual. For comparison, the full-spectrum probability is about 51.0810816%.

FLINT 3.6.0 isolates the first 22,492 positive ordinates in ordered disjoint balls and verifies that exactly the first 22,491 lie below the stated cutoff. The contribution of ordinate $\gamma$ to $Q$ is $4\delta\Phi(\delta\gamma)\sin(y\gamma)\sin(h\gamma/2)$. On the grid $x=j/512$ use Poisson summation for the window transform and the two background integrals. At $|t|\le312.5$ the aliases satisfy $|2\pi\,512k\pm t|>52^2|k|$ for nonzero integer $k$. The preceding contour bound makes their sum smaller than $16e^{-52}(1+2/52+2/52^2)<2^{-68}$. On the same contour $|B(s+\delta z)|<4$ at the queried positions. Multiplying by $4\delta$ for each background integral bounds the combined alias error by $2^{-67}$. With these errors included, 112-bit ball arithmetic verifies a positive $Q$ at each left endpoint and a negative $Q$ at each right endpoint. Strict local concavity supplies the unique intervening switch. [C source and error budget](https://github.com/the-omega-institute/trureturing-experiments/blob/c63b23bc134dd5e5d56ac6a02619e760910e1f9e/experiments/ch39-omega-research/replay/ch39-prime-peak-shared-grid.md) · [Phase brackets and independently reproducible inputs](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7352332304)

**How much shared reading error can reverse the half-grid result?** `ARGUED / CERT` Fix $\theta=1/2$ and allow one additive function of lag with Lipschitz constant at most $K$. To get a positive residual, at least one selected peak must move right for label 2 or 4, or left for label 3. A single grid step of any one of these kinds suffices. Put $t_n=g_n+h,g_n-h,g_n+h$, respectively, and $T_n=[P_{20000}(g_n)-P_{20000}(t_n)]/h$. The direct interval calculation gives $0.011320231444<T_2<0.011320231446$, $0.011891863279<T_3<0.011891863281$ and $0.016009061620<T_4<0.016009061622$.

For a winning point $t$ in one of the three directions, $K\ge[P_{20000}(g_n)-P_{20000}(t)]/|t-g_n|$. Within the strictly concave neighborhood the first step minimizes this secant slope. Farther out let $d=|g_n-\log n|\le h/2$ and $x=|t-\log n|$. For $\rho\le x<\delta$ the slope is bounded below by $w_n[(x/\delta)^2-d^2/(\delta^2-d^2)]/(x+d)-0.00581$. The lower bound increases in $x$ and decreases in $d$ here. Inserting $x=10^{-4}$, $d=h/2$ and $w_n>1/3$ gives more than $0.12$. For $x\ge\delta$ the full peak has vanished. The height bound and $|t-g_n|\le0.35$ give more than $0.97$ using the smallest peak weight $\log2/2$. Thus $K<T_2$ preserves the negative sign. For $K>T_2$ the error $K\max(0,h-|s-t_2|)$ raises just the right neighbor of peak 2 among all grid points, making the residual positive. At equality that neighbor and the original peak tie. [Three adjacent differences in the finite spectrum](https://github.com/the-omega-institute/trureturing-experiments/blob/c63b23bc134dd5e5d56ac6a02619e760910e1f9e/experiments/ch39-omega-research/replay/ch39-prime-peak-shared-grid.c)

<a id="prime-local-observer-clock-mixture"></a>

**Can four prime powers test a population of unlabelled observer clocks?** `MODEL` Control the master delay $t$. Each acquisition draws a constant rate $\nu=0,1,1/2,1/3$ independently of the other acquisitions and of the spectral sample. Let $w_0$ be the fraction of stopped clocks and $w_d$ the fraction running at $1/d$. The fractions are nonnegative and sum to one. In the centered Poisson preparation of width one, set $Y(s)=2\sum_{\gamma>0}\cos(\gamma s)/(1+\gamma^2)$, counting positive ordinates with multiplicity. With a known delay origin the instrument measures the mean $G(t)=w_0Y(0)+\sum_{d=1}^3w_dY(t/d)$. Multiply a normalized cosine mean by the calibrated $Y(0)$ first. The cited frozen declaration places the real part of each nontrivial zero at $1/2$. The experiment specifies the rates and the sampling law. [Critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Explicit formula for paired zeros](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $t_n=n\log2$ and $J_n=2^{n/2}[G'(t_n+)-G'(t_n-)]/\log2$. Rate $1/d$ moves the lag of a prime power $p^k$ from $k\log p$ to $dk\log p$ and scales the derivative jump to $(\log p)p^{-k/2}/d$. Unique factorization gives
$$
J_n=\sum_{\substack{d\in\{1,2,3\}\\ d\mid n}}\frac{w_d}{d}\,2^{(n-n/d)/2}.
$$
The jumps at $2,4,8$ yield $w_1=J_1$, $w_2=\sqrt2(J_2-J_1)$ and $w_3=\tfrac32(J_3-J_1)$, leaving $w_0=1-w_1-w_2-w_3$. All four values must be nonnegative. The separate reading at $64$ must satisfy $R=J_6-2J_2-2J_3+3J_1=0$. If a fraction $h$ instead runs at $1/6$ and the original fractions now satisfy $w_0+w_1+w_2+w_3=1-h$, then $R=2\sqrt2\,h/3$. Other instrument errors can also give a nonzero residual. These four jump heights give identical readings for an extra $1/5$ clock and a stopped clock of the same weight. [Guinand–Weil explicit formula, Carneiro and Milinovich, Lemma 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

`CERT` At each $t_n$ replace the jump height by $D_n=[G(t_n-\delta)-2G(t_n)+G(t_n+\delta)]/\delta$ and apply the same scale factor to obtain $\widehat J_n$. Take $0<\delta\le0.01$. Even with the $1/6$ clocks, only the center can carry a jump in each window, since every jump is at the logarithm of an integer and $\log(65/64)>0.01$. The full-spectrum bound is $|Y(s)|\le Y(0)<0.04614$. The continuous part of $Y''$ is $Y-B$ there, with $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$. For $d\le3$ one has $0.22<t/d<4.17$, giving $|Y-B|\le0.047+2\cosh(4.17/2)+(1-e^{-0.44})^{-1}<12$. For $d=6$ one has $t/d>0.11$. Replacing $0.44$ by $0.22$ in the denominator exponent and multiplying by $d^{-2}$ still gives a bound below $12$. Integration against the triangular window therefore contributes at most $12\delta$. If each of the twelve raw readings is within $\epsilon$ of its true mean, then
$$
|\widehat R-R|\le \frac{12+7\sqrt2}{\log2}\left(12\delta+\frac{4\epsilon}{\delta}\right).
$$
Call the bound $E$. The catalogue has $R=0$, so an observation with $|\widehat R|>E$ rules it out. If the only extra rate is $1/6$, then $R=2\sqrt2\,h/3$. The two error intervals are disjoint when $R>2E$, equivalently when the fraction $h>3E/\sqrt2$. At equality the closed intervals meet at $\widehat R=E$, so this bound alone cannot guarantee detection. At $\delta=10^{-5}$ and $\epsilon=3\cdot10^{-10}$, the residual error bound is $E=24\cdot10^{-5}(12+7\sqrt2)/\log2\approx0.00758263$. The corresponding fraction threshold is $3E/\sqrt2\approx0.01608519$ (about $1.61\%$). A $10\%$ fraction at rate $1/6$ gives $R=\sqrt2/15>0.09428$, so the error intervals of the two models are disjoint. If the only error comes from independently sampled cosine records, each of the $m$ observations per setting lies in $[-Y(0),Y(0)]$. Hoeffding’s inequality and a union bound over the twelve means give joint success probability at least $1-\alpha$ when $m\ge 2Y(0)^2\epsilon^{-2}\log(24/\alpha)$. At $\alpha=0.05$ and $Y(0)<0.04614$, a conservative sufficient budget is $3\cdot10^{17}$ records per setting. [Full-spectrum normalization bound](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

<a id="prime-local-clock-prime-divisor-inverse"></a>

**What can a single prime-power sequence recover when all running rates are reciprocal integers?** `MODEL` In the [independent rate mixture](#prime-local-observer-clock-mixture) allow rates $1/d$ for $d=1,\ldots,D$ and a stopped remainder. Fix a prime $p\ge5$, put $z=p^{-1/2}$, and let $J_n$ be the right-minus-left derivative jump of the unnormalized mean $G$ at $n\log p$, divided by $z\log p$. Unique factorization of prime powers and the derivative factor for rate $1/d$ give
$$
J_n=\sum_{d\mid n} a_d z^{n/d-1},\qquad a_d=w_d/d,
$$
with zero coefficients outside the catalogue. The coefficient of $a_n$ is one in row $n$; every other unknown has smaller index. Subtract the contributions already recovered to obtain $a_n$. At the settings $n\le N$, a running clock of denominator greater than $N$ makes the same jump contribution as an equal mass of stopped clocks.

`ARGUED` Suppose each normalized jump has absolute error at most $\eta$. Write $E$ for the largest error in the first $N$ reconstructed coefficients. The proper-divisor weights in each row sum to at most $\sum_{k\ge2}z^{k-1}=z/(1-z)<1$, giving $E\le\eta+Ez/(1-z)$. For $n\le\min(N,D)$ this yields
$$
|\widehat w_n-w_n|\le n\,\frac{1-z}{1-2z}\,\eta .
$$
For example, with $p=17$ and raw derivative-jump error $e$, the right side is less than $2.15\,n e$. The order of the loss in $n$ is necessary. With settings restricted to $n\le D$, move mass $h$ from stopped clocks to rate $1/D$. Only the last normalized jump changes, by $h/D$. Even with all recursion coefficients known, the change in the largest-denominator weight can be $D$ times the jump discrepancy. These bounds start with errors in the measured derivative jumps. Errors in three-point mean readings must first be converted to jump units.

<a id="prime-local-observer-clock-spectral-sampling"></a>

**Can repeated readings of one observer reduce the sample budget for the four-jump test?** `MODEL` Use the [four-rate clock residual](#prime-local-observer-clock-mixture). Each record holds one unknown rate $\nu\in[0,1]$ and one identified zero fixed across twelve control delays $u$, returning the conditional cosines $\cos(\nu\gamma u)$. The records are independent, and the rate and ordinate are independent. Broaden the zero preparation to width $\kappa=2/\delta$. Write $T(a)=\sum_\gamma(a^2+\gamma^2)^{-1}$ and sample an ordinate with law $Q_\kappa(\gamma)=1/[T(\kappa)(\kappa^2+\gamma^2)]$, counting both signs with multiplicity. The apparatus must read a conditional cosine at each delay within a record. Independent binary clicks would require an additional noise term in the following recordwise cancellation bound.

`ARGUED` For $n=(6,2,3,1)$ set $b_n=(8,-4,-4\sqrt2,3\sqrt2)/\log2$ and $A=\sum|b_n|$. Write $C(u)=\cos(\nu\gamma u)$ and $\Delta_\delta^2 C(t)=C(t-\delta)-2C(t)+C(t+\delta)$. Record
$$
Z=\frac{T(\kappa)(\kappa^2+\gamma^2)}{1+\gamma^2}\sum_n b_n\frac{\Delta_\delta^2 C(t_n)}{\delta}.
$$
In the expectation the sampling law $Q_\kappa$ cancels the change of weight, so $\mathbb EZ$ equals the three-point residual $R_\delta$ at spectral width one. Since $|\Delta_\delta^2 C|\le4\min(1,\gamma^2/\kappa^2)\le8\gamma^2/(\kappa^2+\gamma^2)$, we have $|Z|\le8AT(\kappa)/\delta$ without labelling the clock rate. For $s=a+1/2>1$ put $U(a)=1/s+1/(s-1)+\tfrac12\log(s/(2\pi))$. The paired Hadamard product gives $aT(a)=(\xi'/\xi)(s)\le U(a)$, using $\zeta'(s)/\zeta(s)\le0$ and $\psi(s/2)\le\log(s/2)$ in the upper bound. Thus $|Z|\le4AU(\kappa)$ grows at most logarithmically in $1/\delta$. [Prime-side normalization estimate](ch03-s04-s09-s01-prime-jump-calibration.md#readout-ou-local-prime-jump-density)

`CERT` At $\delta=10^{-5}$ and $\kappa=200000$, one has $|Z|<655.154$. Hoeffding’s inequality for $2\cdot10^9$ independent records gives $|\overline Z-R_\delta|\le0.04$ with probability above $0.95$. If a complete catalogue through $|\gamma|\le H$ is used, draw from the conditional law and replace $T(\kappa)$ in $Z$ by the sum $T_H(\kappa)$ over that catalogue. The mean is then the unnormalized truncated residual. Its omitted tail is at most
$$
\frac{4A}{\delta}\sum_{|\gamma|>H}\frac{1}{1+\gamma^2}
\le\frac{8A\,T(H)}{\delta}\le\frac{8A\,U(H)}{H\delta}.
$$
The first bound uses $|\Delta_\delta^2 C|\le4$ and the second uses $\gamma^2>H^2$. For $H=10^{11}$ the tail bound is below $0.002969$. The curvature bias across the four windows is at most $12A\delta<0.003792$. Their sum with $0.04$ stays below $\sqrt2/30$, half the residual separation between the original catalogue and one containing ten percent of clocks at rate $1/6$. Thresholding at that midpoint gives a $95\%$ test for the two classes. The remaining error allowance in residual units is about $0.0003804$. If each cosine has absolute error at most $e$ and the weights are exact, an additional allowance of $4Ae\,\max_{|\gamma|\le H}[T_H(\kappa)(\kappa^2+\gamma^2)/(1+\gamma^2)]/\delta$ covers these errors. This budget requires repeatable records, calibrated cosines, and the stated complete catalogue or a full-spectrum sampler. The frozen declaration supplies the real parts of the zeros. Ordinates and instrument readings are separate inputs.

## Clock curvature from two labeled jumps {#prime-local-two-label-clock-curvature}

`MODEL` Allow a smooth lag $s(u)>0$ with $s'(u)>0$ throughout the observation window. The amplitude $a>0$ is constant and the background has a continuous first derivative. Independently identify two jump labels $n_i=p_i^{k_i}$ and put $D_i=H_i\sqrt{n_i}/\log p_i$. Differentiation of $aF_\eta(s(u))$ gives $D_i=(a\eta/Z)s'(u_i)$. Thus
$$
\rho=D_2/D_1=s'(u_2)/s'(u_1),\qquad
\bar v=\frac{\log(n_2/n_1)}{d},\qquad d=u_2-u_1>0 .
$$
The heights give the ratio of endpoint speeds. The logarithmic separation of the prime powers gives the mean speed across the interval. If the clock is quadratic throughout the window, its derivative is affine and the two endpoint speeds average to $\bar v$. Hence
$$
s'(u_1)=\frac{2\bar v}{1+\rho},\qquad
s'(u_2)=\frac{2\rho\bar v}{1+\rho},\qquad
s''=\frac{2\bar v(\rho-1)}{d(1+\rho)}.
$$
Together with $s(u_1)=\log n_1$, these data recover the entire quadratic clock. Either height then recovers the amplitude. For example, labels $4,16$ at $u_1=0,u_2=1$ with $\rho=3$ give $s(u)=\log4+(\log2)(u+u^2)$.

For a general smooth clock, $\rho\ne1$ still rules out constant speed throughout this interval, while $\rho=1$ allows variation in the interior. Adding $c(u-u_1)^2(u-u_2)^2$ to any strictly increasing quadratic clock on the closed interval preserves positive derivative for sufficiently small $|c|$ if the original derivative is positive there. Both selected jump positions and heights are exactly preserved. Extending these endpoint data to a curvature profile therefore requires a specified clock family.

`ARGUED` For a general clock, equal normalized jump heights improve the error bound for linear interpolation. Put $d=u_2-u_1$ and $v=(\log n_2-\log n_1)/d$, and let $\ell(u)$ be the line through the endpoint readings. Assume $s'$ has Lipschitz constant at most $L$ on this interval. The two positions alone give $|s(u)-\ell(u)|\le Lx(d-x)/2$ for $x=u-u_1$. If the heights also give $D_1=D_2$, even with unknown instrument amplitude the pointwise bound improves to
$$
|s(u)-\ell(u)|\le \frac{L}{4}x(d-x).
$$
For $f=s-\ell$, the endpoint values vanish and $f'(u_1)=f'(u_2)$, giving $\int_0^d f''(u_1+t)\,dt=0$. Integrating twice gives $f(u_1+x)=-\int_0^dG_x(t)f''(u_1+t)\,dt$, where $G_x(t)=\min(x,t)(d-\max(x,t))/d$. This triangular kernel has maximum $H=x(d-x)/d$. For uniform $t$ its values are uniform on $[0,H]$. Subtracting $H/2$ from the kernel leaves the integral unchanged, and $\int_0^d|G_x-H/2|\,dt=dH/4$. This proves the pointwise bound, whose maximum is $Ld^2/16$.

For $0<x<d$ set $f''(u_1+t)=L\,\operatorname{sign}(G_x(t)-H/2)$ and choose the integration constants to give zero endpoint values. This attains the pointwise bound, and reversing the sign attains the other extreme. At $x=d/2$ the extremizers have $f'=0$ at both endpoints and $|f'|\le Ld/4$ throughout. Thus when $v>Ld/4$, both $\ell+f$ and $\ell-f$ have positive speed and give identical endpoint locations and jump heights at the same amplitude. Their midpoint readings differ by $Ld^2/8$. Any estimator using only those endpoint data therefore incurs worst-case midpoint error at least $Ld^2/16$.

`ARGUED` If the endpoint speed difference is known only to satisfy $|s'(u_2)-s'(u_1)|\le B$, the same calculation gives a bound that varies continuously with precision. For $L>0$ let $b=\min(1,B/(Ld))$. Then
$$
|s(u)-\ell(u)|\le \frac{Lx(d-x)}4(1+2b-b^2).
$$
Subtract $\tau=H(1-b)/2$ from the triangular kernel and use $|\int f''|\le\min(B,Ld)$ for the constant part. The remaining contribution is bounded by $L\int|G_x-\tau|$. Uniformity of the kernel values makes the sum exactly the displayed bound. Taking $f''=\pm L\,\operatorname{sign}(G_x-\tau)$ attains the pointwise bound in this function class. At the midpoint these extremizers have $|f'|\le Ld(1+b)/4$. If the mean speed exceeds that value, both signs of the perturbation give monotone clocks. Sharpness here uses the coarsened constraint $|\Delta s'|\le B$. More precise endpoint heights may give additional information.

For example, with unknown common amplitude the height ratio $\rho=D_2/D_1$ gives a usable $B$. Each endpoint speed differs from the interval mean $v$ by at most $Ld/2$, so one can take $B=(v+Ld/2)\min(|\rho-1|,|\rho^{-1}-1|)$. If only a positive interval for $\rho$ is known, take the supremum of the expression over that interval.

`ARGUED` For nonnegative scan speed, the sharp bound is smaller than $Ld^2/16$ when $0<v<Ld/4$ and equals it at $v=Ld/4$. Suppose $L>0$, $0<v\le Ld/4$, and the normalized endpoint jump heights agree with unknown overall amplitude. Put $H=\sqrt{vLd}$. The worst uniform error of the straight interpolant is
$$
\sup_s\|s-\ell\|_\infty=\frac{(H-v)^2}{L}.
$$
To find the scans responsible for this error, extend the velocity periodically around a circle of circumference $d$, using the equality of its endpoint values. Fix an observation arc of length $x$ and average the speed with its reflection about the arc midpoint. Both the total integral and the arc integral are preserved. Write the resulting profile as $w(r)$ at distance $r$ from that midpoint. The triangular profile $q(r)=\max(H-Lr,0)$ has the same total integral. Where $q>0$, the Lipschitz bound makes $w-q$ nondecreasing. On the remaining interval $w-q\ge0$. Equal total integrals then imply that the integral of $w$ over every centered subarc is at most that of $q$. Centering $q$ attains the bound in the class of nonnegative velocities. Define $F(x)=2\int_0^{x/2}q(r)\,dr-vx$. Applying the arc bound to both the arc and its complement places the interpolation error in $[-F(d-x),F(x)]$. The maximum of $F$ occurs at $x=2(H-v)/L$ and gives the displayed sharp bound.

An estimator free to choose its interpolant can take the midpoint of this interval at each position and add it to $\ell$. Since $F$ is concave, the largest half-width is $F(d/2)$. Centering the triangular velocity on the first and second semicircles gives two clocks with identical endpoint speeds and midpoint readings separated by $2F(d/2)$. Mixing both velocities with an arbitrarily small fraction of the constant speed $v$ makes both strictly positive. The same instrument amplitude then gives the same positive endpoint heights for both clocks. Thus $F(d/2)$ is the minimax uniform error with unknown overall amplitude. It equals $vd/2$ for $0<v\le Ld/16$ and $d(H-v)/2-Ld^2/16$ for $Ld/16\le v\le Ld/4$. For instance, at $L=d=1$ and $v=1/64$, the worst error drops from $49/4096$ for the straight interpolant to $1/128$ for the pointwise midpoint. The bounds describe the closure of the possible readings. When an extreme velocity vanishes on an interval, mixing it with the constant speed approaches the bound with positive speeds. For any prescribed equal positive readings, a single positive gain can match both velocities in each mixed pair.

<a id="prime-local-prime-two-three-common-gain"></a>

**Can we calibrate on prime $2$ and test the same gain on prime $3$?** `MODEL` Choose routes with one and two orthogonal joins and measure their total durations $t_1,t_2$ independently with an external clock. In the round $S^3$ example, equal lengths at a common constant speed give equal durations. On the actual arc body, the registered normal clock $-k\log c$ retains its scale $k$. Here the quantity under test is a common positive gain $g$ from external duration to spectral delay. Fix the window origins, backgrounds and amplitudes in advance. The two routes drive spectral readouts centered at $y_2=\log 2+gt_1$ and $y_3=\log 3+gt_2$, respectively. Use the prime $2$ report to constrain $g$, then test the held-out prime $3$ report. The route itself must drive the spectral phase while the external clock records the time separately. Programming the phase from the fitted $gt_i$ would build the gain under test into the report. [Equal-length orthogonal routes](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-four-leg-gram) · [Registered normal clock](appendix-a-actual-body-transport.md#ou-normal-clock-selection)

`ARGUED` Set $h=1/10$. Let $W(u)=(1-u^2)^4$ for $|u|\le1$, extend it by zero, and put $K_h(s)=W(s/h)/h$. For $p=2,3$ take $A_p=\log(p)/\sqrt p$ and put the center on the right of the peak at $y=\log p+hu$, $0\le u\le1$. The union of the window supports, $[\log p-h,\log p+2h]$, lies in the positive half-line and contains exactly one prime-power location, $\log p$. The von Mangoldt measure $\mu=\sum_{n\ge2}\Lambda(n)\delta_{\log n}/\sqrt n$ therefore gives the exact response

$$
\frac h{A_p}(\mu*K_h)(y)=R(u),\qquad R(u)=(1-u^2)^4 .
$$

The frozen classical RH theorem places the nontrivial zeros on the critical line. The positive-axis explicit formula gives $\mu=B-\sum_\gamma m_\gamma e^{i\gamma s}$, with $B(s)=2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})$, signed ordinates $\gamma$ and multiplicities $m_\gamma$. With $\widehat K_h(\gamma)=\int_{\mathbb R}K_h(s)e^{-i\gamma s}\,ds$, the cutoff readout is

$$
S_{p,T}(y)=\frac h{A_p}\left[(B*K_h)(y)-
\sum_{|\gamma|\le T}m_\gamma\widehat K_h(\gamma)e^{i\gamma y}\right].
$$

This sum retains every zero up to the cutoff with its explicit-formula weight. Pairing makes it real. The report $r_p$ differs from $S_{p,T}$ by at most $m_p$, an additional error allowance in normalized units covering numerical spectral evaluation, background and reporting. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Positive-axis explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

The endpoint values of $W,W',W'',W'''$ all vanish. Inside the window, $W^{(4)}(u)=144-1440u^2+1680u^4$ takes the values $144,-1152/7,384$ at $0,\sqrt{3/7},1$, respectively. Including the jumps to zero at both ends gives total variation $C=17376/7$. Four integrations by parts followed by a Stieltjes integration by parts give $|\widehat K_h(\gamma)|\le C/(h|\gamma|)^5$. Smooth the translated window by compactly supported mollification within the positive half-line. The same summable majorant controls the transforms, so the explicit formula extends to this $C^3$ window.

The count $N_+(v)$ of positive ordinates with multiplicity satisfies $N_+(v)\le v\log v$ for $v\ge4096$. Partial summation gives $\sum_{\gamma>T}m_\gamma\gamma^{-5}\le 5\int_T^\infty N_+(v)v^{-6}\,dv$. Accounting for both signs, for $T\ge4096$ we obtain

$$
|S_{p,T}(y)-R(u)|\le E_p(T),\qquad
E_p(T)=\frac{10C}{A_p h^4 T^4}\left(\frac{\log T}{4}+\frac1{16}\right).
$$

The counting bound follows from a main term at most $v\log v/6+7/8$ and an error at most $\log v+10$. [Hasanalizade, Shen and Wong, *Counting zeros of the Riemann zeta function*, Corollary 1.2](https://arxiv.org/abs/2107.06506v1)

Let $t_i\in[a_i,b_i]$ with $a_i>0$, and set the total error $e_p=E_p(T)+m_p$. If the calibration band $[r_2-e_2,r_2+e_2]$ lies within $(0,1)$, the decreasing inverse $U(r)=\sqrt{1-r^{1/4}}$ gives

$$
\begin{aligned}
u_-&=U(r_2+e_2),& u_+&=U(r_2-e_2),\\
g&\in[hu_-/b_1,hu_+/a_1],\\
v_-&=u_-a_2/b_1,& v_+&=u_+b_2/a_1 .
\end{aligned}
$$

If $v_+\le1$, the held-out report $r_3$ lies in $[R(v_+)-e_3,R(v_-)+e_3]$. When both durations and both additive errors can vary independently throughout their intervals, the endpoints are attainable and continuity gives the whole interval. A common zero catalogue or a deterministic tail can constrain the error combinations, so the interval serves as an enclosure in that case. For positive gain and positive duration the right half-window has $0<u\le1$ and response range $[0,1)$. Intersect the calibration band with this range before inversion. An empty intersection excludes the model, including a band touching the range closure only at $1$. If feasible responses approach $1$, zero is an unattained lower bound for the offset. The window edge $u=1$ is included. If $v_->1$, the second route cannot reach the prescribed half-window. If $v_-\le1<v_+$, replace $v_+$ in the enclosure by $1$, where the edge response is $R(1)=0$.

Inside the half-window write $q=t_2/t_1$ and $u=gt_1/h$. For first-order changes $\delta R_2,\delta R_3$ of the ideal responses, we have $\delta R_3=R'(qu)\big[q\,\delta R_2/R'(u)+u\,\delta q\big]$. The slope vanishes at both the peak and the edge, so the interior linear estimate applies only away from those endpoints. The numerical example below uses the exact inverse bounds.

<a id="prime-local-prime-two-three-common-gain-replay"></a>

`CERT` Take $T=4096$, $t_1,t_2\in[0.999,1.001]$, $m_2,m_3\le0.001$, and suppose the calibration report is $r_2=81/256$. The tail errors are below $4\times10^{-6}$ and $3.1\times10^{-6}$, respectively, so $0.001004$ bounds the total error in either window. The comparisons $R(0.4994)>r_2+0.001004$ and $R(0.5006)<r_2-0.001004$ bracket the inverse. The duration ratio lies between $999/1001$ and $1001/999$. The resulting outer enclosure for the held-out report is $[0.31270,0.32012]$. This exclusion tests the common gain jointly with the prescribed right branch, fixed origins and common response, independent duration records, complete cutoff preparation with signed spectral coefficients, and verified instrumental allowances. A report outside the enclosure is inconsistent with these assumptions together. A passing report also permits unequal route gains. A route timing discrepancy and a prime-channel offset can give the same pair of readings. [Primary zero-count bound, Corollary 1.2](https://arxiv.org/abs/2107.06506v1)

The rational calculation uses $\log x=2\sum_{j\ge0}z^{2j+1}/(2j+1)$, with $z=(x-1)/(x+1)$. It keeps the first $20$ terms and bounds the remainder by a geometric series. The last check fixes both durations at $1$ and assigns gains $g_1=1/20$ and $g_2=3/40$. With those same routes and durations, the ideal calibration is $81/256$ and the held-out value is $2401/65536$, outside the acceptance interval throughout the allowed error budget.

```python
from fractions import Fraction as Q

def log_bounds(x):
    z = (x - 1) / (x + 1)
    lower = 2 * sum(z**(2*j + 1) / (2*j + 1) for j in range(20))
    return lower, lower + 2*z**41 / (41*(1 - z*z))

def response(u):
    return (1 - u*u)**4

h, T = Q(1, 10), 4096
log2_lo, log2_hi = log_bounds(Q(2))
log3_lo, _ = log_bounds(Q(3))
assert log2_lo > h and 12*log2_hi < Q(42, 5)
assert min(log_bounds(Q(3, 2))[0], log_bounds(Q(4, 3))[0]) > 2*h

variation = 2*(144 + 384 + 2*Q(1152, 7)) + 768
assert variation == Q(17376, 7)
for p, lower, amplitude, limit in (
    (2, log2_lo, Q(49, 100), Q(4, 10**6)),
    (3, log3_lo, Q(63, 100), Q(31, 10**7)),
):
    assert lower**2 > p*amplitude**2
    tail = 10*variation*(Q(42, 20) + Q(1, 16)) / (amplitude*h**4*T**4)
    assert tail < limit

r, e = Q(81, 256), Q(1004, 10**6)
lo, hi = Q(4994, 10000), Q(5006, 10000)
assert 0 < r - e < r + e < 1
assert response(lo) > r + e and response(hi) < r - e
v_min, v_max = lo*Q(999, 1001), hi*Q(1001, 999)
assert 0 < v_min < v_max < 1
left, right = response(v_max) - e, response(v_min) + e
assert Q(31270, 10**5) < left <= right < Q(32012, 10**5)
assert response(Q(1, 2)) == r and response(Q(3, 4)) == Q(2401, 65536)
assert response(Q(3, 4)) + e < Q(31270, 10**5)
assert response(Q(0)) == 1 and response(Q(1)) == 0
```

Whether an independent instrument passes the test remains an empirical question. The enclosure uses the arithmetic response of actual prime powers and the specified error budget. The example supplies a hypothetical calibration report. An instrument test requires the two external durations, the prime $2$ calibration report and the held-out prime $3$ report.

## At which weights is recovery from the prime-power reading stable? {#prime-local-mangoldt-probe-stability}

`ARGUED` Probe cancellation gives uniqueness for exact readings. With noise, the error also depends on division by the probe multiplier. For $\beta>1$ retain the unnormalized $\mu_\beta$, whose Fourier multiplier is $P_\beta(\xi)=-\zeta'(\beta-i\xi)/\zeta(\beta-i\xi)$. Its smallest modulus over the full frequency axis is

$$
m_\beta=\inf_{\xi\in\mathbb R}|P_\beta(\xi)|
=\max\left(0,\frac{2\log 2}{2^\beta-2^{-\beta}}+\frac{\zeta'(\beta)}{\zeta(\beta)}\right).
$$

When $m_\beta>0$, the $L^2$ operator norm for recovering a route error from a reading error is exactly $1/m_\beta$. When $m_\beta=0$, a unit-norm perturbation can be concentrated on a band where the multiplier is arbitrarily small. Continuity gives such bands positive length.

`ARGUED` In the absolutely convergent Euler product put $q=p^{-\beta}$ and $z=e^{i\xi\log p}$. The contribution of a prime is $(\log p)qz/(1-qz)$. As $z$ runs around the unit circle, this contribution traces a circle with real center $c_p=(\log p)q^2/(1-q^2)$ and radius $r_p=(\log p)q/(1-q^2)$. Rational independence of the logarithms of any finite set of primes gives dense joint phases for a common frequency. The tails converge absolutely and uniformly, so the closure of the multiplier range is the set of sums over all these circles. Write $C=\sum c_p$ and $R=\sum r_p$. The largest radius is $r_2$ because $y/\sinh(\beta y)$ decreases for $y>0$. For finitely many prescribed lengths, the vector sums fill the annulus from the largest uncancelled length to the total length. Rotating one vector sweeps the interval in the triangle inequality for two lengths, and the remaining vectors can be added successively. Passing to the limit as the tail length tends to zero gives the closed annulus about $C$ with inner and outer radii $\max(0,2r_2-R),R$. Since $0<C<R$ and $C+R=P_\beta(0)$, its distance to the origin gives the displayed formula.

`ARGUED` The threshold $\beta_*$ is the unique solution of the following equation, and the inverse is bounded precisely for $\beta>\beta_*$.

$$
\sum_{p\ge3}\frac{(2^\beta+1)\log p}{p^\beta-1}=\log 2.
$$

Isolating the prime $2$ in $2r_2=P_\beta(0)$ gives this equation. For every $p\ge3$, the ratio $(2^\beta+1)/(p^\beta-1)$ decreases strictly. The weighted sum diverges as $\beta\downarrow1$ by the simple pole of $\zeta$, and tends to zero as $\beta\to\infty$ by dominated convergence. This threshold is also the supremum of the real parts of the zeros of $\zeta'$ determined by Arias de Reyna and van de Lune. [Original paper](https://arxiv.org/abs/1107.5134)

`CERT` Interval evaluation of $2r_2+\zeta'(\beta)/\zeta(\beta)$ at $2.8130140202528$ and $2.8130140202530$ gives negative and positive signs respectively. Thus at $\beta=3$ the full-frequency inverse is stable. At $\beta=2$ exact identification still holds, while the full-frequency error amplification is unbounded.

`ARGUED` Two weights individually below the threshold can stabilize recovery together. For the same route error $f\in L^2$, observe $\mu_a*f,\mu_b*f$ at $a=5/2$ and $b=14/5$. Their individual full-frequency floors vanish, yet for every real frequency $\xi$,

$$
|2P_b(\xi)-P_a(\xi)|>0.02629 .
$$

One prime-power coefficient gives this bound. Put $w(n)=2n^{-b}-n^{-a}$, positive for $n<2^{10/3}$ and negative above that cutoff. Write $M_s=-\zeta'(s)/\zeta(s)$. The positive coefficients end at integer $10$, so the full absolute coefficient mass is exactly

$$
S=\sum_{n\ge2}\Lambda(n)|w(n)|
=2\sum_{n=2}^{10}\Lambda(n)w(n)-(2M_b-M_a).
$$

Separate the coefficient at $n=2$. The reverse triangle inequality bounds the modulus below by $2(\log2)w(2)-S$ for arbitrary phases on the other terms, in particular those generated by a common frequency.

`CERT` Interval evaluation puts this lower bound between $0.02629742$ and $0.02629744$. Cauchy–Schwarz and Plancherel then give

$$
\|f\|_2 \le \frac{\sqrt5}{0.02629}
\left(\|\mu_a*f\|_2^2+\|\mu_b*f\|_2^2\right)^{1/2}.
$$

These two separately calibrated readings with the original weights jointly control the error on the same route. The coefficient comes from one explicit linear combination and leaves room for a smaller optimal joint constant.

`ARGUED` Can an instrument restricted to a different tuning range also select stable observations? For any $1<a<b$, finitely many weights in $I=[a,b]$ suffice for a strictly positive full-frequency floor of the joint readings. This includes intervals lying entirely below $\beta_*$. The existence argument does not specify the number of weights in advance.

Choose a phase $z_p$ of modulus $|z_p|=1$ for each prime and extend completely multiplicatively to $z_n$. Put $F_z(s)=\sum_{n\ge2}\Lambda(n)z_n n^{-s}$. The series converges absolutely and uniformly on every compact subset of $\Re s>1$, and is holomorphic there. The space of phase choices is compact. The function $z\mapsto\max_{\beta\in I}|F_z(\beta)|$ on this space is continuous because the finite sums are continuous and their tails are uniform over phases. Its value cannot vanish. Analytic uniqueness would then give $F_z\equiv0$, whereas $2^\sigma F_z(\sigma)\to(\log 2)z_2\ne0$ along the real axis as $\sigma\to\infty$. Thus the minimum $A_I$ of this maximum over phase choices is strictly positive.

Put $B_I=\sum_{n\ge2}\Lambda(n)(\log n)n^{-a}<\infty$. Choose a finite grid in $I$ so that every weight has a grid point at distance less than $A_I/(2B_I)$. The derivative has modulus at most $B_I$, so for each phase choice at least one grid multiplier has modulus at least $A_I/2$. Taking the physical frequency phases $z_p=e^{i\xi\log p}$ gives the uniform bound for all frequencies. The preceding pair of rational weights also provides a reproducible numerical floor.

## Complete delay curves, short intervals and finite samples {#prime-local-what-delay-data-identify}

<a id="prime-local-all-delay-clock-law"></a>

**What can the full delay curve recover when the possible clock rates are unknown?** `MODEL` On each preparation draw a rate $X$ in $[0,1]$, hold it fixed for that run, and draw the zero independently. Use the [centered Poisson spectrum](ch03-s04-s09-s01-prime-jump-calibration.md#jump-observer-clock-mixture) as a reference and put $Y(t)=\sum_{\gamma>0}2\cos(\gamma t)/(1+\gamma^2)$, counting positive ordinates with multiplicity. The frozen critical-line input supplies the zero interpretation of this spectral readout. The experiment supplies the exact mean $G(t)=\mathbb E Y(Xt)$ at every delay. For example, half the clocks stopped and half running at $1/4$ give $G(t)=[Y(0)+Y(t/4)]/2$.

`ARGUED` For $0<a<1$ put $I_a(H)=\int_0^\infty [Y(0)-H(t)]t^{-1-a}\,dt$. The kernel integral $K_a=\int_0^\infty(1-\cos u)u^{-1-a}\,du$ is positive and finite because the numerator is bounded by $u^2/2$ near zero and by two at infinity. Changing variables in each nonnegative term and applying Tonelli's theorem to the sum and expectation gives
$$
I_a(Y)=K_a\sum_{\gamma>0}\frac{2\gamma^a}{1+\gamma^2},\qquad
\frac{I_a(G)}{I_a(Y)}=\mathbb E X^a .
$$
The classical zero-counting bound $N(T)=O(T\log T)$ ensures convergence. The contribution on $2^k\le\gamma<2^{k+1}$ is $O((1+k)2^{-k(1-a)})$. A stopped clock contributes zero to the numerator. In the example the integral ratio at $a=1/2$ is $1/4$. [Fractional absolute moments from characteristic functions](https://arxiv.org/abs/1809.07460)

Let $M(z)=\int_{(0,1]}x^z\,d\mu(x)$ for the probability law $\mu$ of the rates. It is holomorphic on $\operatorname{Re}z>0$ since $x^b|\log x|^k$ is bounded for each lower bound $b>0$ on the real part and each fixed $k$. Two laws giving the same complete delay curve agree on $M(a)$ for $0<a<1$, hence throughout the half-plane. All their positive integer moments agree, and their total probability fixes the zeroth moment. Uniform polynomial approximation of continuous functions on $[0,1]$ gives equality of the laws. The stopped fraction also equals $1-\lim_{a\downarrow0}M(a)$. This uniqueness result uses exact means over all delays.

<a id="prime-local-finite-window-stopped-fraction"></a>

**How much of the clock population is actually stopped if the main clock is observed only up to $T$?** `MODEL` Keep the independent sampling of the [full delay curve](#prime-local-all-delay-clock-law) and denote the stopped fraction by $p_0=\Pr(X=0)$. Divide the positive spectral weights $2/(1+\gamma^2)$ by $Y(0)$ and draw the ordinate $\gamma$ from this probability law. Then $F(t)=G(t)/Y(0)=\mathbb E\cos(\gamma Xt)$. Average under a triangular time window, defining $\operatorname{sinc}(u)=\sin(u)/u$ with value one at zero. Integrating each cosine gives
$$
A_T=\frac2T\int_0^T(1-t/T)F(t)\,dt
=\mathbb E\operatorname{sinc}^2(\gamma XT/2).
$$
`ARGUED` Every stopped clock contributes one. Each running clock makes a nonnegative contribution tending to zero as $T\to\infty$. Bounded convergence gives $A_T\ge p_0$ and $A_T\to p_0$. If all running rates share a lower bound $\eta>0$ and $\gamma_1$ is the least positive ordinate, then
$$
0\le A_T-p_0\le(1-p_0)\min\left(1,\frac{4}{\gamma_1^2\eta^2T^2}\right).
$$
A uniform error $\epsilon$ in the normalized means introduces at most $\epsilon$ error in $A_T$, because the time window is nonnegative and integrates to one.

Arbitrarily slow clocks give a finite-window ambiguity. Compare a population of stopped clocks with one running at a fixed small rate $x>0$. Their stopped fractions are one and zero. For any spectral cutoff $H>0$ the maximum separation of the normalized means satisfies
$$
\sup_{0\le t\le T}|1-\mathbb E\cos(\gamma xt)|
\le \tfrac12 (xTH)^2+2\Pr(\gamma>H).
$$
First control the spectral tail by choosing $H$, then decrease $x$. The separation throughout the observation window can be made smaller than any positive error tolerance. For fixed $T$ and any such tolerance there is therefore a noisy record compatible with both populations. The worst-case absolute error in estimating the stopped fraction is at least $1/2$.

<a id="prime-local-clock-law-local-logarithm"></a>

**How much of the clock-rate law is present in an exact short-delay curve before the first prime-power jump?** `MODEL` Keep the [independently sampled rate](#prime-local-all-delay-clock-law) $X\in[0,1]$. On $0<s<\log2$ the [paired-zero explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) gives
$$
Y''(s)-Y(s)=-2\cosh(s/2)+\frac{e^{-s/2}}{1-e^{-2s}}.
$$
Subtracting $1/(2s)$ from the right side leaves a function analytic at zero. The same differential operator applied to $\sinh(s)\log s$ gives $2\cosh(s)/s-\sinh(s)/s^2=1/s+O(s)$ with analytic remainder. Subtract half this logarithmic solution from $Y$. The resulting linear ordinary differential equation has an analytic forcing term at zero, so its solution is an analytic particular solution plus a homogeneous one. Thus for small positive $s$,
$$
Y(s)=H(s)+\tfrac12\sinh(s)\log s,\qquad H(0)=Y(0),
$$
with $H$ analytic at zero.

`ARGUED` Substituting $s=Xt$ and taking expectations gives $G(t)=A(t)+\tfrac12\log t\,\mathbb E\sinh(Xt)$. The function $A$ is analytic at zero. The series for $H(Xt)$ converges uniformly on a small disk, and boundedness of $X|\log X|$ controls the series for $\sinh(Xt)\log X$, using its continuous limit at $X=0$. The coefficient of $t^{2k+1}\log t$ is therefore
$$
\frac{\mathbb E X^{2k+1}}{2(2k+1)!},\qquad k=0,1,2,\ldots .
$$
For example, the $t\log t$ coefficient is half the mean rate. If a nonzero analytic coefficient starts at order $n$, multiplying it by $\log t$ produces an unbounded $n$th derivative. This makes the decomposition into analytic and logarithmic parts unique. The same ordinary differential equation extends $H(s)=Y(s)-\sinh(s)\log(s)/2$ real analytically throughout $0<s<\log2$. On each interior compact interval the bound $0\le X\le1$ also gives a real analytic mean. Exact readings on any nonempty open subinterval therefore determine the logarithmic coefficients near zero.

These odd moments suffice to determine the rate law. Push the measure $x\,d\mu(x)$ forward under $x\mapsto x^2$ on $[0,1]$. Its $k$th moment is $\mathbb E X^{2k+1}$. Polynomial approximation on the compact interval determines that measure. It recovers $\mu$ on every interval bounded away from zero, and total probability determines the mass at zero. This conclusion uses an entire open interval of exact means. [Finite windows and readout error](#prime-local-finite-window-stopped-fraction)

<a id="prime-local-clock-finite-exact-alias"></a>

**Can exact means at any prescribed finite set of delays determine the fraction of stopped clocks?** `MODEL` Allow any rational rate $x\in[0,1]$, sampled independently of the zero ordinate. For fixed delays $t_1,\ldots,t_m$, put $\phi(t)=Y(t)/Y(0)$ and form the individual-rate readout vector $v(x)=(1,\phi(t_1x),\ldots,\phi(t_mx))$. The spectral weights are summable, so $v$ is continuous at zero. Its first coordinate retains total probability.

`ARGUED` Choose finitely many positive rational rates $x_1,\ldots,x_d$ whose vectors form a basis of the span of all positive rational rate vectors. This finite-dimensional space is closed and hence contains $v(0)$. For positive rational $u<\min_j x_j$, write
$$
v(0)-v(u)=\sum_j a_j(u)v(x_j).
$$
As $u\downarrow0$ the left side tends to zero, so every coefficient in this fixed basis tends to zero. The first coordinate gives $\sum_j a_j(u)=0$. The signed measure $\delta_0-\delta_u-\sum_j a_j(u)\delta_{x_j}$ integrates each prescribed readout to zero. Its support points are distinct, so its positive and negative parts each have mass $W=1+\tfrac12\sum_j|a_j(u)|$. Normalize each by $W$ to obtain two rate distributions with **identical exact means** at every prescribed delay. Their stopped fractions are $1/W$ and zero, with a difference arbitrarily close to one.

Every estimator based on these exact means receives the same input under both preparations. Its worst-case absolute error is at least half the difference in stopped fractions. Sending $u\downarrow0$ gives a lower bound of $1/2$, attained by the constant estimate $1/2$. This bound takes the worst case over the allowed rate distributions. The [continuous short-delay experiment](#prime-local-clock-law-local-logarithm) supplies means on an entire open interval.

## Clock rates with tagged zero ordinates {#prime-local-clock-rate-spectral-tags}

<a id="prime-local-correlated-clock-spectral-label"></a>

**If the observer's rate depends on the sampled zero, can all delays still identify the rate law?** `MODEL` Keep the [normalized positive spectrum](#prime-local-all-delay-clock-law), allowing the rate $X$ and ordinate $\gamma$ within a record to be dependent. Choose two distinct positive ordinates $g<h$ and put $r=g/h$. Take an equal probability mass $\lambda>0$ from each spectral atom and pair all remaining probability mass with a stopped clock $X=0$.

| Selected ordinate | Clock rate in the first preparation | Clock rate in the second preparation |
|---|---:|---:|
| $g$ | $1$ | $r$ |
| $h$ | $r^2$ | $r$ |

`ARGUED` The observed frequencies $\gamma X$ on the two selected masses are $g,gr$ in the first preparation and $gr,g$ in the second. Thus the complete curves $\mathbb E\cos(\gamma Xt)$ agree pointwise, and both experiments use the same marginal distribution of zero ordinates. Their stopped fractions are both $1-2\lambda$. The first population nevertheless has a higher mean rate by $\lambda(1-r)^2>0$. Retain the ordinate label and read $\mathbb E[\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)]$. The difference between the two readings is $\lambda[\cos(gt)-\cos(grt)]$, strictly negative at $t=\pi/g$ since $0<r<1$. This single tagged mean separates the two preparations. The construction preserves the probability of each ordinate while changing how rates and ordinates are paired in a record.

<a id="prime-local-two-ordinate-clock-values"></a>

**How large is the tagged contrast at the first two positive zeros?** `CERT` Use $g=14.134725142$ and $h=21.022039639$ in the [two correlated preparations](#prime-local-correlated-clock-spectral-label), enclosing each tabulated ordinate with half-width $3\cdot10^{-9}$. Since $Y(0)<0.047$, each of these positive ordinates has probability at least $2/[(1+h^2)\,0.047]>0.05$. Assign $5\%$ of the full population at each ordinate and stop the remaining $90\%$. Substituting the ordinate intervals gives
$$
0.00536685<0.05(1-g/h)^2<0.00536687,\qquad
0.02422732<0.05[1+\cos(\pi g/h)]<0.02422734.
$$
The first quantity is the mean-rate gap. The second is the absolute difference of the full-population means of $\mathbf1_{\{\gamma=g\}}\cos(\gamma Xt)$ at the calibrated delay $t=\pi/g\simeq0.22226061$. A conditional mean computed only among records with label $g$ requires division by the total probability of that label. [Odlyzko's table of positive zero ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## How do three noisy function values recover a jump height? {#prime-local-noisy-function-values}

`ARGUED` The calibrations above use derivative jump heights. If the instrument reports function values, a known jump center admits a worst-case error calculation. Translate that center to $0$ and take an interval $[-w,w]$ containing no other jump. Let the true curve $f$ be continuous with derivative Lipschitz constant at most $L>0$ on each side. Each reported function value has absolute error at most $\delta>0$. To estimate $H=f'(0+)-f'(0-)$, take
$$
h=\min(w,2\sqrt{\delta/L}),\qquad
\widehat H=\frac{Y(h)-2Y(0)+Y(-h)}h .
$$
Each secant slope differs from its one-sided derivative by at most $Lh/2$, and the three reading errors contribute at most $4\delta/h$. Thus $|\widehat H-H|\le Lh+4\delta/h$. This is the smallest worst-case error guaranteed on the stated local function class, even if the entire interval is observed. When the window is wide enough it equals $4\sqrt{L\delta}$.

For sharpness put $f_*(\pm x)=-\delta+(2\delta/h+Lh/2)x-Lx^2/2$ for $0\le x\le h$. Since $h\le2\sqrt{\delta/L}$, this curve increases from $-\delta$ to $\delta$ as $x$ increases. If $h<w$ its slope reaches zero at $h$, so extend it as the constant $\delta$. The curve satisfies $|f_*|\le\delta$ on the whole interval and its jump at the center is exactly $Lh+4\delta/h$. Both $f_*$ and $-f_*$ admit the identically zero observation, forcing this error on any estimator. Adding the same sufficiently large multiple of $|x|$ to both curves gives an example with two positive jump heights. The sharp bound allows the local background to vary. Extra information about the full prime spectrum or the explicit-formula background can impose additional constraints.

### Can four whole-lap readings locate a prime power between grid points? {#prime-local-native-lap-grid}

`MODEL` Fix the half-angle parameter of each leg of a native right-corner loop at $t=1/2$. Traversing a full lap in either direction costs $\tau=4K\log(5/3)$. Let the detector convert **elapsed clock time** to delay with calibrated gain $g>0$ and known origin. Within each trial, retain one signed ordinate $\Gamma$ from the centered Poisson preparation across all $k$ laps. The mean cosine of $g\Gamma k\tau$ is $F_\eta(kd)$ with $d=g\tau$. Traversal direction and the final frame therefore leave the sample times unchanged. Take four consecutive points $s_{j-1},s_j,s_{j+1},s_{j+2}$ with $s_k=kd$ and $s_{j-1}>0$. Calibrate the width $\eta>0$ and smooth forcing, leaving both local homogeneous coefficients free. Suppose that after subtracting any known neighboring jumps, the union $(s_{j-1},s_{j+2})$ of the two windows contains one jump of unknown height $J>0$ at $s_j+x$, $0\le x\le d$. [Native loop clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget) · [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Prime-power explicit formula for paired zeros](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`ARGUED` Put $D=\eta d$. Apply the three coefficients $(1,-2\cosh D,1)$ at each of the two centers $s_j,s_{j+1}$ and subtract the calibrated forcing response. In the raw $F_\eta$ units this adds $(\eta/Z)\int_{-d}^d W_d(u)B(s_k+u)\,du$ at center $s_k$, with the smooth forcing $B$ and window $W_d$ in the linked explicit formula. The hyperbolic sine window gives the residuals $U=J\sinh(D-\eta x)/\eta$ and $V=J\sinh(\eta x)/\eta$. Hence
$$
 P=U+e^D V,\qquad M=U+e^{-D}V,\qquad
 x=\frac{\log(P/M)}{2\eta},\qquad J=\frac{\eta\sqrt{PM}}{\sinh D}.
$$
Indeed $P,M=(J\sinh D/\eta)e^{\pm\eta x}$, both positive even at the cell endpoints. Three consecutive raw readings give only one difference that annihilates the homogeneous solutions. Moving an interior jump and rescaling its height can preserve that difference. The two free homogeneous coefficients then match all three raw readings. If the spacing or absolute origin is unknown, the lap counts alone do not assign an absolute logarithmic position.

If each raw reading has absolute error at most $\delta$, put
$$
 r=\frac{2\eta\cosh D\,(1+e^D)\delta}{J\sinh D}.
$$
For $r<1$, inserting the four noisy readings gives $|\widehat x-x|\le\operatorname{artanh}(r)/\eta$ and $|\widehat J/J-1|\le r$. The coefficients of the four raw errors in $P$ are $(1,-e^{-D},-e^{2D},e^D)$. Replacing $D$ by $-D$ gives the coefficients for $M$. Together with $0\le x\le d$, these rows bound both relative errors by $r$. A known lower bound on the jump height can replace $J$ in this sufficient bound.

`CERT` Take $gK=1/16$ and $\eta=4$, so $4d=\log(5/3)$. Since $(5/3)^5<2^4<(5/3)^6$ and $(5/3)^7<3^4$, only $\log2$ lies between laps four and seven among prime-power positions. No positive integer lap lands on the logarithm of an integer, since $(5/3)^k$ would then be an integer fourth power. Substitution of $e^{4x}=2^4(3/5)^5=3888/3125$ gives $P/J=2592/15625$ and $M/J=625/5832$. The four samples recover $\log2$ between laps five and six and its jump height, which in the explicit formula is $\eta\log2/(Z\sqrt2)$.

`ARGUED` Isolation requires independent information. If a cell contains several positive jumps $(x_a,J_a)$, their contributions to all lattice readings on either side depend only on $\sum_a J_a e^{\pm\eta x_a}$. Indeed, the causal response of each jump vanishes before its position and equals $J_a\sinh(\eta(s-s_j-x_a))/\eta$ afterward. Two jumps of height $J_0$ at offsets $d/4,3d/4$ give exactly the same readings at every integer lap as one of height $2J_0\cosh(D/4)$ at $d/2$. A continuous delay scan separates the three positions. This ambiguity concerns a local model with arbitrary jumps. The prime-power catalogue can independently establish how many jumps lie in a particular window.

<a id="prime-local-native-lap-two-widths"></a>

Can measurements on that same lap grid test whether the cell contains more than one jump location? Prepare two Poisson half-widths $0<\eta_1<\eta_2$ and keep the same cell, positive masses and elapsed-clock gain. For a prime power $m_a$ at offset $x_a$, the explicit formula gives $J_a(\eta)=\eta b_a/Z_\eta$, where $b_a=\Lambda(m_a)/\sqrt{m_a}$ is common to the two preparations. Account for neighboring jumps and the smooth forcing separately at each width. With $U_\eta,V_\eta$ the two residuals from the four settings, form
$$
S_\pm(\eta)=\frac{Z_\eta}{\sinh(\eta d)}(U_\eta+e^{\pm\eta d}V_\eta)
=\sum_a b_a e^{\pm\eta x_a},\qquad P(\eta)=S_+(\eta)S_-(\eta).
$$
A common change of origin for the offsets cancels in the product. For a nonempty cell, $P(\eta_2)=P(\eta_1)$ holds exactly when all its mass lies at one location. Indeed $P(\eta)=\sum_a b_a^2+2\sum_{a<b}b_ab_b\cosh(\eta(x_a-x_b))$. Every separated pair makes a strictly positive contribution to the difference. The power series of the hyperbolic cosine gives
$$
P(\eta_2)-P(\eta_1)\ge
(\eta_2^2-\eta_1^2)\sum_{a<b} b_ab_b(x_a-x_b)^2 .
$$
For two fixed positive masses approaching one another, the ratio of the two sides tends to one. Disjoint certified product intervals with the higher-width interval above the lower-width interval therefore detect distinct locations. A uniform positive margin requires additional information about the masses and their separation.

`CERT` Take $d=1/21$ and $j=72$ by calibrating $g=1/(21\tau)$. The four sample times $71/21,\ldots,74/21$ bracket just $\log31$ and $\log32$, both in the central cell. The preceding and following prime powers are $29$ and $37$. For widths $1,2$, set $t=32/31$ and use $\cosh(\log t)=(t+t^{-1})/2$. The product difference is exactly $(2977/984064)b_{31}b_{32}$, about $0.0002286250$. Here $b_{31}=\log31/\sqrt{31}$ and $b_{32}=\log2/\sqrt{32}$.

### Can two Poisson widths locate two unknown jumps? {#prime-local-native-four-moment-inverse}

`MODEL` In the [two-width lap experiment](#prime-local-native-lap-two-widths), use widths $\eta,2\eta$ and retain both residuals separately at each width. Suppose the calibrated cell contains one or two distinct positions $s_i$ with positive weights $b_i$. In the explicit formula $b_i=\Lambda(e^{s_i})e^{-s_i/2}$. After restoring the known cell origin and removing each width's normalization, the same arithmetic weights and positions in both preparations give $A=M_{-2},B=M_{-1},C=M_1,D=M_2$, where $M_k=\sum_i b_i z_i^k$ and $z_i=e^{\eta s_i}$. The products $AD$ and $BC$ used in the preceding test discard the individual moment values.

`ARGUED` The missing total weight $T=M_0$ is the unique root in $[0,\sqrt{BC}]$ of
$$
 f(T)=T^3-(AD+2BC)T+AC^2+B^2D=0.
$$
The symmetric matrix with rows $(A,B,T),(B,T,C),(T,C,D)$ is a sum of at most two rank-one matrices $b_i(z_i^{-1},1,z_i)^{\mathsf T}(z_i^{-1},1,z_i)$. Its determinant is $-f(T)$. Cauchy–Schwarz gives $T^2\le BC$. The two-width product inequality gives $AD\ge BC$, strictly for distinct positions, so $f'(u)\le BC-AD$ on the interval and $f$ is strictly decreasing in its interior.

Put $H=AT-B^2$. For a single position $H=0$, $z=C/T$, and its weight is $T$. For two positions $H=b_1b_2(z_1^{-1}-z_2^{-1})^2>0$. Their nodes are the roots $z_1<z_2$ of
$$
 z^2-\frac{AC-BT}{H}\,z+\frac{BC-T^2}{H}=0 .
$$
Indeed the moments obey $M_{k+2}=(z_1+z_2)M_{k+1}-z_1z_2M_k$ for $k=-2,-1$. Now $s_i=\log z_i/\eta$, $b_1=(z_2T-C)/(z_2-z_1)$ and $b_2=T-b_1$. Both divisions show the loss of resolution as nodes merge.

`CERT` At $\eta=1$ choose grid spacing $d=10/77$ and center index $j=16$. The union of the two windows is $(150/77,180/77)$, and the middle cell $(160/77,170/77)$ contains $\log8,\log9$. Its guards contain no additional prime power. The four exponentials at the grid boundaries respectively lie in $(7.014,7.016),(7.987,7.989),(9.095,9.097),(10.356,10.358)$. These brackets follow from the degree-$24$ exponential series with the positive tail bounded by $(x^{25}/25!)/(1-x/26)$. With $b_8=\log2/\sqrt8$ and $b_9=\log3/3$ the cubic returns $T=b_8+b_9$, and the node polynomial is exactly $z^2-17z+72$.

Four channels alone cannot certify that there are at most two arbitrary positive jumps. For instance, at nodes $70,140,210,280,350$ the signed weights $(71,-944,2646,-2624,875)$ sum to zero after multiplication by $z^k$ for each $k=-2,-1,1,2$. Splitting the signs gives three positive jumps and two positive jumps with identical observations. All five nodes lie inside the cell $(64,512)$ in the $z$ coordinate for $\eta=1,d=\log8,j=2$. The total weights differ by $24$. In fact any compatible positive measure with at least three distinct positions makes the matrix positive definite, since the functions $z^{-1},1,z$ are independent on its support. Its total weight $T_{\rm true}$ then satisfies $f(T_{\rm true})<0$, and strict decrease puts that weight above the two-node reconstruction. A known prime-power catalogue provides independent support information for the arithmetic example above.

### Can a finite zero catalogue reject one location in the 31/32 cell? {#prime-local-native-lap-finite-zero-certificate}

`MODEL` Use the four whole-lap settings $s_k=k/21$ for $k=71,\ldots,74$ and the two calibrated Poisson widths $w=1,2$. Keep the same signed zero throughout a trial. The full normalized mean is $F_w(s)$ with known $Z_w$. In the arithmetic units $Y_w=Z_w F_w/w$, the finite catalogue contributes
$$
 Y_{w,T}(s)=2\sum_{0<\gamma\le T}\frac{\cos(s\gamma)}{w^2+\gamma^2}.
$$
Count multiplicities and pair both signs. A cosine mean conditional on retention must be multiplied by $Z_{w,T}/w$, where $Z_{w,T}=2w\sum_{0<\gamma\le T}(w^2+\gamma^2)^{-1}$. The frozen theorem fixes the real parts. The catalogue supplies the ordinate intervals. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Two-width test and cell calibration](#prime-local-native-lap-two-widths)

`ARGUED` Measure offsets from the midpoint of the cell. Write $A_w,B_w$ for the arithmetic sums of the midpoint-centered hyperbolic cosine and sine, respectively, so $P(w)=A_w^2-B_w^2$. Their raw four-reading rows are $r_w^A=(v_++v_-)/2$ and $r_w^B=(v_+-v_-)/2$. For $d=1/21$, $E=e^{wd}$, use
$$
 v_+=\frac{w E^{-1/2}}{\sinh(wd)}(1,-E^{-1},-E^2,E),\qquad
 v_-=\frac{w E^{1/2}}{\sinh(wd)}(1,-E,-E^{-2},E^{-1}).
$$
Apply these rows to the four $Y_{w,T}$. Include the calibrated smooth forcing in each contrast: at centers $k=72,73$ add $I_k=\int_{-d}^{d}W_d(u)B(s_k+u)\,du$ to its three-point difference in $Y$ units. Thus the two exponential rows receive additive terms $w E^{\mp1/2}(I_{72}+E^{\pm1}I_{73})/\sinh(wd)$ before taking the half-sum and half-difference. [Window and forcing in the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Form the intervals for $A_2-A_1,A_2+A_1,B_2-B_1,B_2+B_1$ before multiplying. Let $r_w$ be the matching row for $A$ or $B$. For sign $\epsilon=\pm1$, enlarge the finite sum interval by the following tail radius, with $T\ge2\pi e$,
$$
 2L_T\left(\|r_2+\epsilon r_1\|_1+\frac{3\|r_2\|_1}{T^2}\right),\qquad
 L_T=\frac{\log(T/(2\pi))+1}{2\pi T}
       +0.28\,\frac{2\log T+1/2}{T^2}.
$$
Indeed $\sum_{\gamma>T}\gamma^{-2}\le L_T$ for positive ordinates. At every omitted ordinate the two widths see the same four cosines. Collecting their rows over $1+\gamma^2$ leaves the correction from $(4+\gamma^2)^{-1}-(1+\gamma^2)^{-1}$, bounded in absolute value by $3/\gamma^4$. This also retains the cancellation of the two shared raw settings in each exponential row. For empirical conditional means, a simultaneous absolute-error bound $\varepsilon_w$ at each setting adds $\sum_{w=1,2}\|r_w\|_1 Z_{w,T}\varepsilon_w/w$ to each corresponding radius. [Positive-ordinate tail bound, Lemma 1 and Example 1](https://doi.org/10.1090/mcom/3652)

`CERT` Taking the $10{,}142$ positive ordinates through $T=10{,}000$ gives
$$
 0.00003120 < (A_2-A_1)(A_2+A_1)-(B_2-B_1)(B_2+B_1) < 0.00042602 .
$$
The lower bound excludes a single jump location. To reproduce it, enclose each tabulated ordinate within $3\cdot10^{-9}$, sum its four cosines with $112$-bit ball arithmetic, and integrate the known forcing on each half of the window with validated quadrature. After the tail enlargement, the four intervals in the order above lie respectively inside $(0.00026954,0.00042208)$, $(1.43425,1.52408)$, $(-0.010781,-0.008643)$ and $(-0.032331,-0.025926)$. The displayed product uses the unrounded intervals. Only the smooth forcing and zero catalogue enter the calculation. The independently known prime-power product difference is about $0.0002286250$. At $T=5000$ this enclosure spans zero. [Odlyzko's first 100,000 zeros and ordinate error](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

## At what scale do discrete prime-power jumps give a smooth density? {#prime-local-local-prime-jump-density}

`ARGUED` Let $g\in C_c^2(\mathbb R)$ be nonnegative, even, supported in $[-1,1]$, and of integral one. For a central log lag $S\ge2$ and half-width $0<w\le1$, use the actual prime-power jumps to define the normalized reading
$$
R(S,w)=\frac{e^{-S/2}}{w}\sum_{n\ge2}\frac{\Lambda(n)}{\sqrt n}\,
 g\!\left(\frac{\log n-S}{w}\right).
$$
Each prime and prime power in the window contributes individually. Write $\widehat g(t)=\int g(u)e^{itu}\,du$. Apply the positive-lag explicit formula to the shifted and scaled window. The frozen critical-line theorem gives real oscillation frequencies for the zero terms, yielding
$$
R(S,w)=M(w)-e^{-S/2}\sum_\gamma e^{i\gamma S}\widehat g(w\gamma)-E(S,w),
\quad M(w)=\int g(u)\cosh(wu/2)\,du .
$$
Here $\gamma$ runs over both signs with multiplicity. The nonnegative term $E(S,w)$ averages the smooth-background contribution $e^{-5s/2}/(1-e^{-2s})$ with the stated normalization and is at most $e^{-3S+5w/2}/(1-e^{-2(S-w)})$. This follows from $2\cosh(s/2)-e^{-s/2}/(1-e^{-2s})=e^{s/2}-e^{-5s/2}/(1-e^{-2s})$. Two integrations by parts give $|\widehat g(t)|\le\min(1,\lVert g''\rVert_1/t^2)$. Sum over $|\gamma|\le1/w$ and then over successive dyadic height bands, using the zero count with multiplicity $N(T)=O(T\log(2+T))$. This gives
$$
|R(S,w)-M(w)|=O_g\!\left(e^{-S/2}\frac{\log(2/w)}{w}+e^{-3S}\right).
$$
Thus if $w\to0$ and $e^{S/2}w/\log(2/w)\to\infty$, the local jump average tends to one. On the integer scale the half-width is asymptotic to $e^S w$, specifying the observation scale of the smooth limit. [Frozen critical-line declaration](https://github.com/the-omega-institute/trureturing/blob/51b3225a38a341ff6436cd5f8851868f0d52d311/D5/S3/Zeros/GRH.lean#L18) · [Guinand–Weil explicit formula, Lemma 2.2](https://www.math.bas.bg/mathmod/Proceedings_CTF/CTF-2023/files_CTF-2023/05-Carneiro-Milinovich.pdf)

Put $\mu_j=\int u^jg(u)\,du$. The symmetric window gives $M(w)=1+\mu_2w^2/8+\mu_4w^4/384+O_g(w^6)$. For example, $w=S^{1/3}e^{-S/6}$ gives $R(S,w)=1+O_g(S^{2/3}e^{-S/3})$. For $0<w\le1/2$, read half-widths $w$ and $2w$ at the same center. The smooth term of $(4R(S,w)-R(S,2w))/3$ is $1-\mu_4w^4/96+O_g(w^6)$. With $w=S^{1/5}e^{-S/10}$ this signed combination differs from one by $O_g(S^{4/5}e^{-2S/5})$. The linear combination cancels the known quadratic bias. If each actual reading can have absolute error $\epsilon$, the additional error of the combination can reach $5\epsilon/3$.

A Poisson mass gives a computable error bound at finite window width. Put $D=\lVert g''\rVert_1$ and $Z_\eta=\sum_\gamma\eta/(\eta^2+\gamma^2)$. Since $(\eta^2+\gamma^2)|\widehat g(w\gamma)|\le\eta^2+D/w^2$, every $\eta>0$ gives
$$
|R(S,w)-M(w)+E(S,w)|\le e^{-S/2}\left(\eta+\frac{D}{\eta w^2}\right) Z_\eta .
$$
The Hadamard product gives $Z_\eta=(\xi'/\xi)(1/2+\eta)$. For $\eta=\sqrt D/w$ and $t=1/2+\eta>1$, apply $\zeta'(t)/\zeta(t)\le0$ and $\psi(t/2)\le\log(t/2)$ to the real logarithmic derivative of $\xi(t)$. This bounds $Z_\eta$ by $1/t+1/(t-1)+\tfrac12\log(t/(2\pi))$. Thus the same computable estimate recovers the small-window order $\log(1/w)/w$. Here $\psi$ is the digamma function.

`CERT` Take $g(u)=35(1-u^2)^3/32$ for $|u|\le1$ and zero outside. Then $D=84/(5\sqrt5)$ by the extrema of $g'$ at $\pm1/\sqrt5$ and its total variation. Put $S=\log65536$, $w=1/8$. On the prime side, sieve primes up to $\lceil65536e^{1/8}\rceil$, generate their successive powers and retain those with $|\log(n/65536)|<1/8$. There are $1476$ terms. Arithmetic with $180$-bit intervals gives $0.98809086<R<0.98809088$. Independently the smooth mean satisfies $1.00021703<M<1.00021704$. For example, use $\mu_0=1$ and $\mu_{2j}=(2j-1)\mu_{2j-2}/(2j+7)$ in the even series of $\cosh$, bounding the tail by the exponential series. At $\eta=1/2$ the identity $2Z_{1/2}=2+\gamma_{\rm E}-\log(4\pi)$ bounds the absolute zero term by $0.08681$, and the smooth-background remainder is below $4.9\times10^{-15}$. The finite prime-side reading lies inside this error interval obtained using the entire zero spectrum.

`ARGUED` When both windows see the same data, the amplification due to linear processing can be computed for each error model. With $g$ as above, add one bounded background $b$ to the normalized log-density, with $\|b\|_\infty\le\epsilon$. A single window incurs the error $\int g(u)b(S+wu)\,du$. Positivity and unit mass give an absolute bound of $\epsilon$, attained by a constant background. The combination $(4R(S,w)-R(S,2w))/3$ that cancels the quadratic bias responds to this same background through the kernel
$$
K(x)=\frac{4g(x)-g(x/2)/2}{3}.
$$
Its integral is one. It is positive for $|x|<a=2/\sqrt7$ and negative for $a<|x|<2$, with the crossing given by $2(1-a^2)=1-a^2/4$. Write $G(t)=\int_0^t g(u)\,du$. Integrating the positive and negative parts gives
$$
\|K\|_1=\frac43\bigl(4G(a)-G(a/2)\bigr)-1=\frac{839}{147\sqrt7}-1=1.15722580\ldots .
$$
The largest absolute error from the common background is therefore $1.15722580\ldots\,\epsilon$. The choice $b(S+wx)=\epsilon\,\operatorname{sign}K(x)$ attains the bound, and continuous backgrounds approach it. If errors bounded by $\epsilon$ are added separately to the two completed readings, opposite signs give the larger worst-case factor $5/3$.

A relative error of at most $\epsilon$ in each prime-power weight affects both windows through that same weight. Write $x_n=(\log n-S)/w$ and $c_n=e^{-S/2}\Lambda(n)/(w\sqrt n)$. The combined reading is $\sum_n c_n K(x_n)$. Choosing the sign of each relative error to match $K(x_n)$ gives the exact largest absolute error $\epsilon\sum_n c_n|K(x_n)|$.

`CERT` At $S=\log65536$ and $w=1/8$, extending the sieve to twice the window width gives $2998$ prime powers. The same interval computation puts the combined reading in $(0.98538396,0.98538398)$ and the absolute-error factor in $(1.14495424,1.14495427)$. Their ratio gives the worst relative-error factor $1.16193716\ldots$ for these weights and this operation.

**When does the first hard-cutoff increment change sign?** `CERT` Use the even kernel above, a shared center $S=\log257+\delta$ with $|\delta|\le1/160$, and a shared half-width $w\in[15/1024,17/1024]$. The window contains just the prime powers $256=2^8$ and $257$ throughout. Raising the zero cutoff from height $255$ to $256$ adds only the 111th positive zero and its conjugate, counting with multiplicity. By the frozen critical-line theorem [@thm-ou-ch03-imported-rh], the difference is exactly $J=-2e^{-S/2}\widehat g(w\gamma)\cos(\gamma S)$, where $\gamma$ is that zero's positive ordinate.

The Fourier factor attains its minimum at the widest window, between $0.328272464443$ and $0.328272464444$. Thus the entire width interval shares the sign boundary given by the first cosine crossing. A closed symmetric offset bound guarantees a strictly positive forward increment precisely when its radius is below $r_*=\log257-(450\pi+\pi/2)/\gamma=0.005586825782075\ldots$. The increment vanishes at $\delta=-r_*$ and changes sign just beyond that point to the left. Separate centers or widths for the two cutoffs require a new subtraction formula. Using this spectral reading for two physical clocks requires a separate calibration. [Zero count, kernel moments, and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7346758751)

If the shared center stays within $|\delta|\le1/200$, the instrument has a sharp error threshold. Where the increment is positive, $\log J$ is strictly concave in the center $S$, so the minimum lies at an endpoint. Comparing the two endpoints at the widest window gives $J_{\min}=0.006128135336609\ldots$, attained at the left endpoint. If the readings have separate additive errors each bounded in magnitude by $\epsilon$, the reported increment is guaranteed to stay strictly positive exactly when $\epsilon<J_{\min}/2$. At equality the two errors can take opposite limiting values and erase the increment.

**When the two half-widths differ slightly.** `CERT` Keep the same center interval. Use half-width $w$ at cutoff $255$ and $w-d$ at cutoff $256$, both in the width interval above. Let $A_T$ be the explicit-formula reading at cutoff $T$, and let $Y_T=A_T-R$ subtract the prime-power reading $R(S,v)$ at that channel's own half-width. The comparison now gives

$$
Y_{256}(S,w-d)-Y_{255}(S,w)=J(S,w-d)+Y_{255}(S,w-d)-Y_{255}(S,w).
$$

The width correction includes the changes in the original $110$ zero pairs, the main term, the trivial-zero contribution, and the two prime-power atoms. For $0\le d\le1/200000$, interval derivative bounds and endpoint comparisons place the minimum at $S=\log257-1/200,\ w=17/1024$, where it is strictly decreasing in $d$. If the absolute error bound is $61/20000$ per channel, the first width difference at which strict positivity can fail lies in $(0.0000018115856301,0.0000018115856303)$. At $d=1/200000$, the sharp error radius drops to $0.003025250910231070\ldots$. Adding the maximum error to the lower-cutoff reading and subtracting it from the higher-cutoff reading then gives a difference of about $-0.00004949818$ at the minimizing window. A physical clock that registers the shared center still needs independent calibration of both widths to use this sign test. [Width correction, endpoints, and threshold calculation](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7353287377)

<a id="prime-local-native-prime-common-offset"></a>

**Can a smoothed prime-power scan distinguish a common clock offset from a relative route delay?** `MODEL` On the prime side of this section's explicit formula, first form $Y(S)=e^{S/2}R(S,w)$, then translate the whole profile along the log coordinate. Take $g(u)=35(1-u^2)_+^3/32$, $w=1/128$, $h=1/64$, and normalize the scan by its mass on $I=[\log8-1/16,\log9+1/16]$. For every shift of magnitude at most $2h$, only $8=2^3$ and $9=3^2$ contribute, with their complete smoothing kernels inside the window. The nearest exterior prime powers are $7,11$, with $\log7+2h+w<\inf I$ and $\log11-2h-w>\sup I$. [Explicit formula for the smoothed primes and zeros](#prime-local-local-prime-jump-density)

The unshifted normalized profile is the density of $X=\log n+wU$, where $U$ has density $g$ and the independent choice $n=8,9$ has weights proportional to $\log2/\sqrt8,\log3/3$, respectively. Writing $p=\Pr(n=8)$ gives $\operatorname{Var}X=w^2/9+p(1-p)\log^2(9/8)\in(0.00333878,0.00333879)$. Let the reference channel record the law of $X+J$, where $|J|\le h$ is a common clock offset independent of $X$, either constant or random. With route labels retained, the difference of the two means reads a fixed additional delay. Now pool the two routes in equal proportions, using the midpoint of their delays as origin. A common offset alone also gives $X+J$ in the route channel. A relative delay $2h$ gives $X+J+hE$, where $E=\pm1$ has equal probabilities and is independent of $X,J$.

`ARGUED` Subtracting the reference variance from the route variance gives exactly $0$ and $h^2=1/4096$, respectively. The entire common-offset law may be unknown. The route channel alone admits an exact counterexample. A common clock jitter taking $\pm h$ with equal probabilities on coincident routes gives the same profile pointwise as a zero clock offset and two route delays $\pm h$. The relative delay is the calibrated clock quantity under test. For the native right corner at $t=1/2$, a probe timing spherical arclength can set its gain per radian to $2h/[2\arccos(3/5)-\arccos(9/25)]$. This realizes the stated delay difference between the direct and broken routes. The logarithmic clock on that construction assigns them equal times. [The two clock laws at the native corner](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-halfturn-spinor-corner)

`CERT` Split $I$ into $N=1024$ equal bins with midpoint positions and allow each normalized histogram total variation distance at most $\epsilon=1/2048$ from its exact bin probabilities. Put $L=|I|=\log(9/8)+1/8$. Rounding to bin midpoints moves each point by at most $L/(2N)$. Standard deviation is the $L^2$ distance to the constants and therefore changes by at most $L/(2N)$. Both standard deviations are at most $L/2$, giving a variance discretization error of at most $L^2/(2N)$ for either profile. The formula $\operatorname{Var}Z=\min_{a\in I}\mathbb E(Z-a)^2$ bounds the additional variance error from total variation by $L^2\epsilon$. Thus the measured variance difference has total error at most $L^2(1/N+2\epsilon)=L^2/512<0.00011513<1/8192$. Thresholding at $1/8192$ distinguishes the two specified clock settings.

<a id="prime-local-native-prime-plateau-phase-lift"></a>

**Can a raw prime count restore whole turns of a zero phase on a traveling clock?** `MODEL` Spend a known coordinate time $T>0$ in a region with constant clock rate $\nu$. Use a calibrated origin $s_0$ and gain $g>0$ so the dimensionless delay is $s=s_0+gT\nu$. The fine channel retains both quadratures $e^{i\gamma s}$ at a labeled positive ordinate $\gamma$. A separately readable counter synchronized to the clock increments by $\log p$ whenever the delay crosses $\log(p^k)$. Its reading is the right-continuous Chebyshev function
$$
 A(s)=\psi(e^s)=\sum_{p^k\le e^s}\log p
      =\log\operatorname{lcm}(1,\ldots,\lfloor e^s\rfloor).
$$
This is the cumulative raw prime-side jump reading. The frozen classical RH fixes the real parts of the zeros. The fine channel also requires an ordinate and a calibrated phase origin. [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18)

`ARGUED` For successive prime powers $q<q'$, the counter identifies the half-open plateau $[\log q,\log q')$. Each increment is at least $\log2$, so nearest-level decoding works if the counter error relative to the actual $A(s)$ is smaller than $(\log2)/2$, including at jumps. On this plateau, the complex phase uniquely determines $s$ precisely when the length $\ell=\log(q'/q)$ satisfies $\ell\le2\pi/\gamma$. At equality the right endpoint already belongs to the next plateau. For multiple phases an alias exists precisely when some $0<d<\ell$ satisfies $\gamma_j d\in2\pi\mathbb Z$ for every retained ordinate. One channel gives a finite list of whole-turn candidates on the plateau, which can be tested individually against the others.

`CERT` On $s\ge\log2$ the longest plateau runs from $2$ to $3$ in the prime-power list and has length $\log(3/2)$. On $s\ge\log7$ the maximum is $\log(16/13)$, attained from $13$ to $16$. Enumerate the prime powers from $2$ through $27$ and compare successive ratios with left endpoint at most $25$. For larger $q$, Nagura's theorem supplies a prime between $q$ and $6q/5$. Enclose the first four tabulated positive ordinates $14.134725142,21.022039639,25.010857580,30.424876126$ within $3\cdot10^{-9}$ each. On the first domain only the first ordinate can read every $s$ unambiguously on its own with the counter. At the second ordinate, $s=\log2+0.01$ and $s+2\pi/\gamma_2$ give exactly the same two readings. On the second domain each of the first three ordinates suffices, while the fourth gives an alias at $\log13$ and $\log13+2\pi/\gamma_4<\log16$. [Nagura's prime-interval bound](https://doi.org/10.3792/pja/1195570997) · [Odlyzko's zero tables and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

For a calibrated exact frequency and circular phase error at most $\epsilon$, the condition $\gamma\ell+2\epsilon\le2\pi$ confines the compatible delays to a single lift of diameter at most $2\epsilon/\gamma$. Adjacent lifts of the uncertainty interval are separated by $(2\pi-2\epsilon)/\gamma$, and two points in one half-open plateau are strictly less than $\ell$ apart, which covers equality. For the first ordinate, $\epsilon\le0.2760$ radians suffices on every plateau with $s\ge\log2$. If only a central frequency $\widehat\gamma$ and an error radius $\eta$ are known, measure a reference phase with the same physical zero, gain and phase reference at the decoded left endpoint and take the quotient of the two phases. The remaining delay $u=s-\log q$ belongs to $[0,\ell)$, so frequency uncertainty contributes at most $\eta\ell$ to angular error. If the two angular measurement errors have bounds summing to $\epsilon_0$, put $E=\epsilon_0+\eta\ell$. When $\widehat\gamma\ell+2E<2\pi$, the compatible regional rates have diameter at most $2E/(\widehat\gamma gT)$.

## Measuring rate moments and detecting dark-port events {#prime-local-clock-moments-and-detection}

<a id="prime-local-mean-clock-three-samples"></a>

**How accurately can three noisy delay readings measure the mean clock rate?** `MODEL` Use the [logarithmic coefficient for the mean rate](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) and take the unnormalized readings $G(0),G(t),G(2t)$ with $0<t\le1/4$. The three delays give the estimator
$$
D_t=\frac{G(2t)-2G(t)+G(0)}{t\log2}.
$$
`ARGUED` On $0<s\le1/2$ the explicit formula gives $Y''(s)=1/(2s)+E(s)$ with $|E(s)|\le3$. In detail, $|Y(s)|<0.047$ and $2\cosh(s/2)\le2\cosh(1/4)$. The remaining difference satisfies
$$
\left|\frac{e^{s/2}}{2\sinh s}-\frac1{2s}\right|
\le\frac{e^{1/4}}4+\frac{s\cosh(1/2)}{12},
$$
using $e^{s/2}-1\le se^{1/4}/2$ and $\sinh s-s\le s^3\cosh(1/2)/6$. The curve $Y(xs)$ for a running rate $x>0$ has singular curvature $x/(2s)$ and a remainder bounded by $3x^2$. The function $(x/2)s\log s$ extends continuously to zero and has three-point difference $xt\log2$. After its subtraction the remaining difference integrates the curvature against a triangle of base $2t$ and area $t^2$. A stopped clock has zero difference. It follows that
$$
|D_t-\mathbb E X|\le \frac{3t\,\mathbb E X^2}{\log2}.
$$
If all three absolute readout errors are at most $\epsilon$, the total error is at most $(3t+4\epsilon/t)/\log2$. Taking $\epsilon=10^{-6}$ and $t=2\sqrt{\epsilon/3}$ gives a bound below $0.0100$. The running rates may approach zero arbitrarily closely.

<a id="prime-local-clock-shared-orthogonal-signs"></a>

**Does the observer repeat a readout on a shared path or draw the path anew each time?** `MODEL` In the [flat-spacetime return protocol](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget), fix the laboratory duration $T$ and the midpoint time $T/2$. For each selected path setting $\nu$, set the midpoint displacement magnitude to $d=\nu cT/(1+\nu^2)$ and use constant straight-line velocity on each leg. Write $X=\tau/T=(1-\nu^2)/(1+\nu^2)$ for the route's proper-time fraction. Calibrate the axes in the [two ideal projective measurements](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-retained-clock-angle) so that the cosine of their angle is $n\cdot m=X$, and retain the sign product $U=st$. Several independently prepared qubits can use the same path setting, with identity evolution between each pair of measurements. The apparatus specifies the relation between the clock and the axes.

`ARGUED` Each preparation has $\mathbb E[U\mid X]=X$. Two preparations sharing a path and independent conditional on it give $\mathbb E[U_1U_2]=\mathbb E X^2$. Redrawing the path independently for each gives $(\mathbb EX)^2$. The difference is the variance of clock rates across paths. Choosing $\nu=1/2$ and $\nu=1/3$ with equal probability gives rates $3/5$ and $4/5$. Both protocols have single-copy mean $7/10$, while their two-copy product means are $1/2$ and $49/100$. Recording only whether $U_1$ and $U_2$ agree gives a difference of $1/200$ in agreement probability.

For $k$ preparations conditionally independent on a shared path, the same argument gives $\mathbb E\prod_{i=1}^kU_i=\mathbb E X^k$. If a separate experiment takes the same rate law and samples its zeros independently, the odd-$k$ readings can be checked against the [logarithmic coefficients before the first prime jump](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm). In the example the three-copy product has mean $91/250$, predicting coefficient $91/3000$ for $t^3\log t$ in the zero curve.

<a id="prime-local-six-delay-third-clock-moment"></a>

**Can six delays distinguish the third rate moment from the mean rate?** `MODEL` Choose $t,2t,4t,8t,16t,32t$, all before the first prime-power jump. Define the dilation $(Ef)(t)=f(2t)$ and combine the [early-delay means](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) by $P(E)=(E-1)(E-2)^2(E-4)(E-8)$. Since $E(t^k)=2^kt^k$, this cancels all polynomials of degree at most three. On $t\log t$ the first factor $E-2$ leaves $2t\log2$, which the second copy cancels.

`ARGUED` Apply $E-8$ first to $t^3\log t$, leaving $8t^3\log2$. The remaining factors multiply $t^3$ by $(8-1)(8-2)^2(8-4)=1008$. The original coefficient is $\mathbb E X^3/12$, so
$$
\frac{P(E)G(t)}{672(\log2)t^3}=\mathbb E X^3+O(t),\qquad t\downarrow0.
$$
The analytic terms of order four and higher contribute $O(t^4)$, and the next logarithmic remainder is $O(t^5(1+|\log t|))$. These bounds hold uniformly over rate laws on $[0,1]$. On a fixed small disk the series for $H(Xt)$ is uniformly bounded, and $X^k|\log X|\le1/(ke)$ for $k\ge1$, with $e$ the base of the natural logarithm.

The absolute coefficients of the polynomial $P$ sum to $(1+1)(1+2)^2(1+4)(1+8)=810$. If each raw mean has absolute error at most $\epsilon$, the additional third-moment error is at most $810\epsilon/[672(\log2)t^3]$. For sufficiently small error, taking $t=\epsilon^{1/4}$ gives total error $O(\epsilon^{1/4})$ for this six-point estimator.

<a id="prime-local-clock-stopped-dark-port"></a>

**How many independent outputs distinguish a slow clock from a stopped one using a dark port?** `MODEL` Give equal prior probability to two preparations. One has all clocks stopped and the other has all clocks running at a specified rate $x>0$. At a fixed master delay $t$, draw an ordinate independently from the normalized Poisson spectrum on each trial and retain one binary output of a balanced interferometer. The phase origin makes the stopped output bright, and the detector has zero dark counts. With $s=xt$, the dark-port probability is $p(s)=[1-Y(s)/Y(0)]/2$ for a running clock and zero for a stopped clock.

`ARGUED` Decide for the running preparation as soon as any dark output occurs, and for the stopped preparation if all $N$ trials are bright. The probability of an all-bright record is one under stopping and $(1-p(s))^N$ under running. The rule therefore attains the minimum equal-prior error $(1-p(s))^N/2$. For $0<\alpha<1/2$ and $0<p(s)<1$ the fewest records reaching the target risk are
$$
N_{\min}=\left\lceil\frac{\log(1/(2\alpha))}{-\log(1-p(s))}\right\rceil.
$$
The [early-delay expansion](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $p(s)=s\log(1/s)/[4Y(0)]+O(s)$. As $s\downarrow0$ with fixed $\alpha$, this gives $N_{\min}\sim4Y(0)\log(1/(2\alpha))/[s\log(1/s)]$. If the device instead samples a fixed finite catalogue with weights normalized within it, termwise cosine expansion gives $p_H(s)=s^2\mathbb E_H[\gamma^2]/4+O_H(s^4)$ and the required number grows as $s^{-2}$. These budgets depend on the spectral bandwidth used. The decision is between the two specified preparations.

Return to the [prime-power calibration tests](ch03-s04-s09-s01-prime-jump-calibration.md#jump-local-prime-power-recovery).

## Finite spectral resolution of shutter and Fresnel prime readings {#prime-local-shutter-retention-gain}

<a id="prime-window-shutter-critical-retention"></a>

**How high must the zero catalogue reach to retain a given fraction?** `ARGUED` Keep the uniform fixed-width shutter covering the entire run. At $p=2,3$, normalize by the respective full-spectrum leading signal $b_pm$. For the display that measures the spectrum first put $z=4gHt$. On bounded intervals of $z$,
$$
 \frac{I}{b_pm}=Q(z)+O_{p,\eta,g}(t\log(2/t)),\qquad
 Q(z)=2\int_0^1 uJ(zu)\,du
     =J(z)-\frac{2}{\pi z}\left(1-\frac{\sin z}{z}\right),\qquad Q(0)=0 .
$$
During the transit, sample the two legs for equal times. The leading delays divided by $4gt$ are $u=f_0(v)$ and $u=1-f_0(v)$, respectively. Under constant angular speed each is already uniform. For the logarithmic clock reset on each leg, $f_0(v)=\sqrt v$, so the two densities are $2u$ and $2(1-u)$. Their equal mixture is again uniform. Weighting by signal amplitude therefore gives the density $2u$ in the integral for both clock laws. Integration by parts gives the closed form. The error follows from the prime-weighted sum above and the uniform $O(t^2)$ error in the within-leg profile. For the display that averages the delay first, the original kernel gives $II/(b_pm)=J(Hm)+O_{p,\eta}(m\log(2/m))$.

Since $Q'(z)=4(1-\sin z/z)/(\pi z^2)>0$ for all $z>0$, $Q$ increases strictly from zero to one. For a target fraction $0<q<1$, the leading critical heights are $Q^{-1}(q)/(4gt)$ and $J^{-1}(q)/m$, respectively, where $m\sim(8Kg/W)t^3$. For $q=1/2,0.9,0.95$, bisecting the closed form on $[0.1,128]$ with $160$-bit ball arithmetic puts $Q^{-1}(q)$ in $(2.63196225,2.63196226)$, $(12.65679038,12.65679039)$ and $(25.42645279,25.42645280)$. The corresponding values of $J^{-1}(q)$ are about $1.69957,5.33148,13.02469$. At finite $t$, the error budget for the measured fraction must include the asymptotic remainder along with catalogue and measurement errors. [Original cutoff kernel and its numerical inverse](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-prime-bandwidth)

The two critical readouts have different sensitivity to the height near $z_0=2\pi$. From $Q'(2\pi)=1/\pi^3$ and $J'(z)=2(1-\cos z)/(\pi z^2)$,
$$
 Q(z_0+y)-Q(z_0)=y/\pi^3+O(y^2),\qquad
 J(z_0+y)-J(z_0)=y^3/(12\pi^3)+O(y^4).
$$
Suppose the normalized reading interval is centered at the respective critical value and has total error radius $\epsilon$. After inverting $Q$, both endpoints have parameter errors asymptotic to $\pi^3\epsilon$. After inverting $J$, the errors are asymptotic to $(12\pi^3\epsilon)^{1/3}$. These errors refer to the respective scaled heights. Both primes share the calibration after this normalization.

<a id="prime-window-shutter-shared-prime-records"></a>

**Can two prime channels tell whether they sampled the same zero?** `MODEL` Draw one uniform time from the fixed shutter of width $W$ on each trial. Both prime channels see the same delay $h=gR$, which vanishes outside the transit. At $p=2,3$ draw a signed ordinate $\Gamma_p$ from the centered Poisson law with half-width $\eta$ and normalizer $Z$. Within each channel evaluate all three cosines on its one label. Across channels compare a shared draw $S$ with independent draws $I$, independent of the shutter time in both cases. Record the real conditional cosine values and form
$$
 X_p=-2\cos(\Gamma_p\log p)(1-\cos(\Gamma_p h)),\qquad Y=X_2X_3 .
$$
Sampling fresh labels and times for each joint record makes the records independent. At $h=0$ the product vanishes identically.

`ARGUED` Let $F=F_\eta$ be the full normalized characteristic function and let $\Delta_h^2$ be the symmetric second difference. With a shared label, the cosine product identity gives the exact conditional mean
$$
 \mathbb E_S[Y\mid h]=\tfrac12(\Delta_h^2)^2 F(\log6)
                  +\tfrac12(\Delta_h^2)^2 F(\log(3/2)).
$$
Both centers lie strictly between prime-power locations. The explicit formula is smooth on neighborhoods of these points, so the leading term is $c_4 h^4$, where $c_4=[F^{(4)}(\log6)+F^{(4)}(\log(3/2))]/2$. Under independent draws the conditional mean factors, with leading term $j_2j_3h^2$ from the two derivative jumps $j_p=(\eta/Z)\log(p)/\sqrt p$. At $\eta=1/2$ the explicit half-width formula gives $142.34870<c_4<142.34873$ and $145.70406<j_2j_3<145.70409$. For instance on an atom-free interval use $F^{(4)}=\eta^4F-(\eta/Z)(\eta^2 B+B'')$ with the smooth forcing $B$. This evaluates the fourth derivative without differentiating a spectral moment series. [Half-width formula and prime-power terms](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-spectral-clock-corners)

Put $L=\log(1/t)$ and $a=\eta/Z$. Each calibrated clock gives a uniform limiting distribution of $h/(4gt)$ during the moving fraction $(4K/W)t^2+O(t^6)$ of the shutter. The resulting full-shutter means and variances obey the following equivalents when $\eta=1/2$.
$$
\begin{aligned}
 \mathbb E_S Y&\sim(4K/W)c_4(4g)^4t^6/5,&
 \operatorname{Var}_S Y&\sim(40Kg/W)a\,t^3L,\\
 \mathbb E_I Y&\sim(4K/W)j_2j_3(4g)^2t^4/3,&
 \operatorname{Var}_I Y&\sim(64Kg^2/(3W))a^2 t^4L^2 .
\end{aligned}
$$
For the second moments first fix $h\downarrow0$. The signed Poisson weights in $y=h|\Gamma|$ have leading density $(a/\pi)h\log(1/h)\,dy/y^2$ on compact subintervals of $(0,\infty)$. In the squared readings the limiting phase averages of $\cos^2(\Gamma\log p)$ and $\cos^2(\Gamma\log2)\cos^2(\Gamma\log3)$ are $1/2$ and $1/4$. Every nonconstant mode has nonzero frequency and cumulative cosine sum $O(H)$ by Landau, compared with the $H\log H$ zero count. The integrals of $(1-\cos y)^2/y^2$ and $(1-\cos y)^4/y^2$ are $\pi/2$ and $5\pi/4$ over $(0,\infty)$, by expanding in cosines. The powers control the small-$y$ tail and $y^{-2}$ controls the large-$y$ tail. Consequently $\mathbb E[X_p^2\mid h]\sim a h\log(1/h)$ and $\mathbb E_S[Y^2\mid h]\sim5a h\log(1/h)$. Independence multiplies the two single-channel second moments. Integrating over the shutter gives the displayed variances. [Fixed-frequency formula](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

The gap between the model means has order $t^4$. For the empirical mean of $Y$ to have root-mean-square error at most a fixed fraction of that gap, the required record counts have orders $t^{-5}L$ under $S$ and $t^{-4}L^2$ under $I$. These rates also hold on conditioning each label on $|\Gamma|\le H=t^{-5}$. The omitted Poisson mass is $O((\log H)/H)$, and the bounded first and second moment integrands vanish outside the moving fraction. The resulting absolute errors are $O(t^2(\log H)/H)=o(t^6)$.

`CERT` A finite test at $t=1/32$, $\eta=1/2$, $K=g=W=1$ uses constant angular speed within each leg and the $668$ positive ordinates through $H=1024$. Condition on these pairs. The shared and independent means of $Y$ lie respectively in $(0.0009132,0.0009151)$ and $(0.0018529,0.0018544)$, with second moments below $0.03265$ and $0.01921$. Classify an empirical mean above $0.001384$ as independent. With $3{,}000{,}000$ independent joint records, Chebyshev's inequality gives an error probability below $5\%$ under either model. This is a sufficient number for these conditional cosine measurements.

To reproduce the bounds, normalize the positive pair weights proportional to $(1/4+\gamma^2)^{-1}$ and enclose each listed ordinate within $3\cdot10^{-9}$. Average over $2048$ midpoint panels in the angular time of one leg and multiply by $T/W$, since reversing the second leg preserves its delay profile. For $u_\gamma=1-\cos(\gamma h(v))$ use $|u_\gamma|\le2$, $|u_\gamma'|\le\gamma|h'|$ and $|u_\gamma''|\le\gamma^2|h'|^2+\gamma|h''|$. With [the two interpolation derivative bounds in the finite example](ch03-s04-s04-prime-frequency-clock-filters.md#filter-shutter-prime-bandwidth), the product rule and the midpoint error bound $\sup|f''|/(24\cdot2048^2)$ enclose all four integrals. [Odlyzko's ordinate intervals](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="prime-window-fresnel-prime-tag"></a>

**Can a prime-power phase reveal whether the midpoint cut keeps the same zero?** `MODEL` Use the native right corner with a randomized sign for the phase gradient and the matched aperture width $\sigma^2=a$. In the preceding calibration choose units and settings $M=L=\hbar=K=g=1$, giving $a=\operatorname{artanh}(t^2)$ and $d=\sqrt2\,t/(1+t^2)$. At a given positive ordinate $\gamma$, divide the intensities at the two aperture centers $d,0$ by their respective mask-off intensities, then take the difference. This gives
$$
 W_t(\gamma)=e^{-a\gamma^2/2}\bigl(\cosh(d\gamma)-1\bigr).
$$
Draw an ordinate from the centered Poisson law of width one. After pairing signs, the weight at positive $\gamma$ is proportional to $2m_\gamma/(1+\gamma^2)$ with multiplicity $m_\gamma$. For an integer $x>1$ also record $\cos(\Gamma'\log x)$ and weight this reading by the aperture contrast, giving $Q_x=\mathbb E[W_t(\Gamma)\cos(\Gamma'\log x)]/\mathbb E W_t(\Gamma)$. Both factors are even, so sharing the absolute ordinate suffices. This statistic is a ratio of population means. An independent redraw gives exactly $\mathbb E\cos(\Gamma'\log x)$ for every arc parameter. [Phase readings at matched aperture width](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-native-paired-phase-cut)

`ARGUED` With a common draw from the full spectrum,
$$
 \lim_{t\downarrow0}\log(1/t)\,Q_x=-\frac{\Lambda(x)}{\sqrt x}.
$$
Write both numerator and denominator as unnormalized sums over positive heights. Replacing $(1+\gamma^2)^{-1}$ by $\gamma^{-2}$ changes each sum by $O(t^2)$ since $W_t(\gamma)\le C t^2\gamma^2$ and $\sum_\gamma(1+\gamma^2)^{-1}<\infty$. Put $u=t\gamma$ and $f_t(u)=e^{-a u^2/(2t^2)}(\cosh(du/t)-1)/u^2$, extending continuously at zero. Both $f_t$ and $f_t'$ are uniformly bounded on $[0,1]$ and have a common Gaussian bound at infinity. Write $I=\int_0^\infty e^{-u^2/2}(\cosh(\sqrt2 u)-1)u^{-2}\,du>0$. Since $a/t^2=1+O(t^4)$ and $d/t=\sqrt2+O(t^2)$, $\int f_t=I+O(t^2)$. Partial summation of $2t^2 f_t(t\gamma)$ against the Riemann–von Mangoldt count gives denominator $(t/\pi)[I\log(1/t)+O(1)]$. The corresponding Landau cosine count has main term $-H\Lambda(x)/(2\pi\sqrt x)$. Partial summation of its $O_x(\log(2+H))$ remainder costs $O_x(t^2\log(2/t))$, giving numerator $-tI\Lambda(x)/(\pi\sqrt x)+O_x(t^2\log(2/t))$. In particular $Q_x=O_x(t)$ at integers other than prime powers. For a fixed finite catalogue, $W_t(\gamma)/t^2\to\gamma^2$, so the common reading tends to the finite cosine mean with weights $m_\gamma\gamma^2/(1+\gamma^2)$. [Frozen classical RH declaration](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) · [Landau's fixed-frequency formula, equation (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

`CERT` At $t=1/64$ the following intervals enclose the full-spectrum population readings.

| $x$ | Common absolute ordinate | Independent redraw |
|---|---:|---:|
| $2$ | $(-0.234440,-0.234439)$ | $(-0.3825,-0.3686)$ |
| $6$ | $(0.040865,0.040866)$ | $(0.2843,0.2977)$ |

Use the $668$ positive ordinates below $H=1024$ for the common draw and the $10142$ below $H=10000$ for the redraw. Enclose each tabulated height within $3\cdot10^{-9}$. By the bound $\sum_{\gamma>H}\gamma^{-2}\le L_H$ above, the unnormalized denominator tail for the redraw lies in $[0,2L_H]$ and the signed numerator tail has magnitude at most $2L_H$. For the common draw multiply both bounds by $e^{-aH^2/2+dH}$ since this envelope decreases beyond $H>d/a$. The tail bounds apply to unnormalized sums. A mean conditional on catalogue retention must first be multiplied by its retained weight. Interval division with the enlarged positive denominator and signed numerator includes all omitted zeros in the table. [Odlyzko's zero tables and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Tail bound for positive ordinates](https://doi.org/10.1090/mcom/3652)

## Random cuts and the frequency response of an exposure window {#prime-local-window-exposure-and-cuts}

<a id="prime-exposure-open-arc-random-cut"></a>

**How can one test accumulated timing error on an open arc from the past pole to the future pole?** `MODEL` On a path let $v(u)\in[0,1]$ be the rate at normalized master time $0\le u\le1$. Write $Q(a)=\int_0^a v(u)\,du$ and $S=Q(1)$. A clock holding the path's mean rate and the clock following the path both read $S$ on arrival. Their discrepancy en route is $F(a)=Q(a)-aS$. Independently of the path, draw one cut with density $6a(1-a)$. With probability $a$ read the first leg's average $Q(a)/a$, otherwise read the second leg's average $[S-Q(a)]/(1-a)$. Denote the selected rate by $R$. The experimenter randomizes the choice. Subtracting cumulative readings at segment endpoints gives the segment means after division by their durations.

`ARGUED` Conditional on the path and cut, $R$ has mean $S$. Its possible deviations are $F(a)/a$ and $-F(a)/(1-a)$, with conditional variance $F(a)^2/[a(1-a)]$. Integration against the cut density gives the exact identity
$$
\mathbb E(R-S)^2=6\,\mathbb E\int_0^1 |Q(a)-aS|^2\,da .
$$
Hold the selected rate throughout a probe or probe the whole-path mean rate for the same delay. Each record independently samples a signed ordinate from the complete width-one spectral law. At $t=1/10$ the difference of unnormalized population readings $D=\mathbb E[Y(tR)-Y(tS)]$ satisfies $D\ge3mt^2\,\mathbb E\int_0^1|F(a)|^2da$, where $m=2.942$ bounds $Y''$ below. Thus $D=0$ precisely when almost every path keeps its own constant rate almost everywhere. Indeed $F$ is absolutely continuous and $F'=v-S$ almost everywhere. [Spectral curvature and clock preparation](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

For instance, take arc parameter $\nu=1/3$ in the first half and $\nu=1/2$ in the second. The rates are $4/5,3/5$, giving $S=7/10$ and $F(a)=\min(a,1-a)/10$. Then $\int F^2=1/1200$ and the selected segment rate has mean-square discrepancy $1/200$. In this model the accumulated clocks differ by $1/20$ at the equator and agree at the endpoint.

<a id="prime-exposure-moving-window-blindness"></a>

**Does sliding the start of a memory window reveal every variation missed by a fixed cut?** `MODEL` Suppose the same path repeats exactly with master period one and rate $v(u)\in[0,1]$. Repetition is a separate preparation assumption. The whole-period average is $S=\int_0^1 v$. Starting at a time $U$ chosen uniformly and independently of the path, read the mean $R_h=h^{-1}\int_U^{U+h}v(u)\,du$ over width $h\in(0,1)$, continuing into the next period if necessary. The reference holds that measured rate throughout its run. The moving clock accumulates a full period. Each preparation independently samples a signed ordinate from the centered width-one full spectrum and keeps it throughout the record. Compare the unnormalized population means by $D_h=\mathbb E[Y(tR_h)-Y(tS)]$ at $t=1/10$. [One-delay readout](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

`ARGUED` On each path $\mathbb E_U R_h=S$. Write $\widehat v_k=\int_0^1 v(u)e^{-2\pi iku}\,du$ and $\operatorname{sinc}(z)=\sin(z)/z$. Integrating each Fourier mode over the window, then using Parseval's identity and the curvature bound $m=2.942$, gives
$$
D_h\ge\frac{mt^2}{2}\,\mathbb E\sum_{k\ne0}|\widehat v_k|^2\operatorname{sinc}^2(\pi kh).
$$
The exact gap vanishes precisely when almost every path has all its nonconstant Fourier modes supported on $kh\in\mathbb Z$, since then its window average equals $S$ almost everywhere. Width $h=p/q$ in lowest terms misses all multiples of $q$. For any finite family of rational widths the least common multiple of the denominators still gives an invisible harmonic. An exact reading at one irrational width determines whether the rate is constant along almost every path.

For example, $v(u)=[1+\cos(12\pi u)]/2$ evades every translated window of widths $1/2$ and $1/3$. Precision matters even at an irrational width. The rates $v_k(u)=[1+\cos(2\pi ku)]/2$ all have variance $1/8$, but their means over every fixed positive width converge uniformly to $1/2$ as $k\to\infty$, so $D_h\to0$. Both the width and the measurement error enter a quantitative test for rate variation.

<a id="prime-exposure-ou-rational-clock-window-powers"></a>

**How many rational window widths reveal the powers of a periodic clock when the start is unlabelled?** `MODEL` Repeat the same real rate $v(u)$ along each prepared path, with period one. Write $S$ for that path’s full-period mean. For a fixed width $h$, draw an independent uniform starting point $U$ on the period and read $R_h=h^{-1}\int_U^{U+h}v(u)\,du$, extending the path periodically. Assume the centred second moment can be measured on each path and averaged over the same path preparation, giving $V(h)=\mathbb E(R_h-S)^2$. Suppose every path has nonzero Fourier frequencies only at $1\le |k|\le N$. Write $P_k=2\mathbb E|\widehat v(k)|^2$ for $k=1,\ldots,N$.

`ARGUED` Exactly $N$ widths suffice. Put $q=2N+1$ and take $h_m=m/q$ for $1\le m\le N$. Set $D_m=h_m^2V(h_m)$ and complete the table with $D_0=0$ and $D_{q-m}=D_m$. Averaging over the start cancels cross terms between distinct frequencies. The magnitude of the window multiplier at $k$ is $|\sin(\pi k h)/(\pi k h)|$. Hence
$$
D_m=\sum_{k=1}^N\frac{P_k}{2\pi^2k^2}\big(1-\cos(2\pi km/q)\big),\qquad
P_k=-\frac{8\pi^2k^2}{q}\sum_{m=1}^N D_m\cos(2\pi km/q).
$$
The inverse follows from orthogonality on the $q$-point Fourier grid. With fewer than $N$ preset widths, the linear map from the $N$ powers to these moments has a nonzero kernel. A sufficiently small perturbation of a small, strictly positive power vector along the kernel gives two distinct power tables with identical readings. Both are realized by low-amplitude cosine sums with mean $1/2$ and values in $[0,1]$. This proves minimality for observations of these second moments alone.

If each estimate of $V(h_m)$ has absolute error at most $\epsilon$, the inverse and $\sum_{m=1}^N m^2=N(N+1)q/6$ give
$$
|\widehat P_k-P_k|\le\frac{4\pi^2 k^2 N(N+1)}{3q^2}\,\epsilon.
$$
This propagates errors in the estimated second moments. For frequencies known to lie in a finite set $K$ of positive integers, choose an odd $q$ for which all $k\in K$ are nonzero and distinct modulo $q$ up to sign. Fourier orthogonality separates their powers, so the half-grid measurement matrix has full column rank. Any $|K|$ linearly independent rows suffice, and the smallest singular value of that submatrix certifies the error amplification. If two frequencies fall in the same nonzero residue pair $\{r,-r\}$ modulo $q$, every width $m/q$ reads only their combined contributions $P_k/k^2$ in that residue class. Even full recovery of the powers leaves the harmonic phases undetermined by these uniform-start second moments.

<a id="prime-exposure-ou-clock-bispectrum-reconstruction"></a>

**How can three readings recover a periodic clock rate when the starting time is unlabelled?** `MODEL` Repeat a single deterministic real rate $v(u)$ of period one and known mean $S$. Suppose the positive frequencies of $v-S$ are $1,\ldots,N$, with all coefficients $c_k$ nonzero. Their magnitudes come from the [rational-window power measurements](#prime-exposure-ou-rational-clock-window-powers). Use a finite window $h=1/(2N)$ and write $w(u)=h^{-1}\int_u^{u+h}v(x)\,dx-S$. Its Fourier coefficients are $b_k=c_ke^{\pi ikh}\operatorname{sinc}(\pi kh)$, where $\operatorname{sinc}x=\sin(x)/x$. The amplitude factor is at least $2/\pi$ throughout the band. Each joint record reads three windows at directed delays $0,s,t$ from the same uniformly drawn start $U$. The absolute starting time may be discarded.

`ARGUED` Set $q=3N+1$. Measure $C(s,t)=\mathbb E_U[w(U)w(U+s)w(U+t)]$ at $s=m/q,\ t=n/q$ for $0\le m,n<q$. Even the start average has an exact grid implementation. Sample $U$ uniformly on the $q$ grid points relative to any unknown origin. The product has harmonics of order at most $3N$ in $U$, so this average equals the integral over a period. Let $B_{kl}$ be the normalized two-dimensional discrete Fourier coefficient of $C$ on the lag grid, using a negative exponential. Expanding the three factors and averaging gives $B_{kl}=b_kb_l\overline{b_{k+l}}$ for $k,l>0$ and $k+l\le N$. This bispectrum retains the three-time phase information.

Translate the origin so that $b_1$ is positive real. For $\theta_k=\arg b_k$, the entries $B_{1,k}$ alone give $\theta_{k+1}=\theta_k-\arg B_{1,k}\pmod{2\pi}$. The known magnitudes and window factors then recover $c_k$, determining $v$ up to a single translation. If every estimated grid moment has absolute error at most $\delta$, normalization bounds the error of every $B_{1,k}$ by $\delta$ as well. For $N\ge2$ let $\rho=\min_{1\le k<N}|b_1b_kb_{k+1}|>\delta$. A disk of radius $\delta$ around a true entry subtends a half-angle of at most $\arcsin(\delta/\rho)$ at the origin. In the same choice of origin the circular error in phase $j$ is at most $(j-1)\arcsin(\delta/\rho)$ radians. This error budget applies to estimated third moments. [Bendory et al., bispectrum inversion by frequency marching](https://doi.org/10.1109/TSP.2017.2775591)

A missing coefficient can remove every triple linking the phases on either side. Take $v_\phi(u)=1/2+a\cos(2\pi u)+a\cos(6\pi u+\phi)$ with $0<a\le1/4$. Its centred frequencies are odd, so no three signed frequencies sum to zero. All centred third correlations vanish, and the powers are independent of $\phi$. The fundamental phase is fixed, so distinct $\phi$ modulo $2\pi$ give different translation classes. A mixture of curves yields their average bispectrum. Recovering an individual curve requires repeated measurements of that curve.

<a id="prime-exposure-random-width-excursion"></a>

**Can randomized widths expose drift anywhere along a repeated path?** `MODEL` Fix a path repeating every unit of master time, with rate $v\in[0,1]$ and mean $S$. Put $F(u)=\int_0^u(v-S)$ and extend it periodically. Choose a uniform start $U$ independently of the path and independently draw width $H\in(0,1)$ with density $3h^2$. Let $R$ be the mean rate in that window. Each path gives $\mathbb E(R\mid v)=S$ and
$$
\mathbb E[(R-S)^2\mid v]
=3\int_0^1\!\int_0^1 |F(u+h)-F(u)|^2\,du\,dh
=6V,\qquad V=\int_0^1(F-\bar F)^2\,du,\quad\bar F=\int_0^1F\,du .
$$
The width density cancels the squared denominator from averaging over the window. Integration over a full period gives the second equality. The period and held-window experiments use the same population of profiles and probe duration. Each record independently samples a signed ordinate from the centered width-one full spectrum and holds it fixed. At $t=1/10$ the gap in the unnormalized readings satisfies $D=\mathbb E[Y(tR)-Y(tS)]\ge3mt^2\,\mathbb E V$ with $m=2.942$. It vanishes precisely when almost every path keeps a constant rate almost everywhere. [One-delay strong convexity bound](ch03-s04-s09-two-leg-clock-sharing.md#jump-native-single-delay-clock-sharing)

`ARGUED` Write $B=\max F-\min F$. For $0<S<1$, the derivative of $F$ lies between $-S$ and $1-S$. On the way from the minimum to the maximum, the time spent crossing a height interval is at least its width divided by $1-S$. The return journey adds at least its width divided by $S$. Backtracking is allowed. Integrate a nonnegative continuous weight $w(F)$ against $F'\le1-S$ on the outward arc and against $-F'\le S$ on the return. Taking $w(y)=(y-\bar F)^2$ gives
$$
V\ge\frac{1}{S(1-S)}\int_{\min F}^{\max F}(y-\bar F)^2\,dy
\ge\frac{B^3}{12S(1-S)} .
$$
The weight $w=1$ gives the feasible range $B\le S(1-S)$. Throughout this range the variance bound is attained by climbing and descending at the maximal slopes and spending the remaining time at the midpoint height. For $S=0$ or $1$ the rate is constant. Combining the bounds gives $\mathbb E B^3\le D/(mt^2)$. The excursion $B$ is the largest relative drift between any two points on the path and is independent of the observer's clock origin.

<a id="prime-exposure-full-spectrum-peak-exposure"></a>

**Does the zero catalogue change the number of random cuts needed to detect a small timing excursion?** `MODEL` A repeatable path has whole-path mean rate $0<S<1$, $F(u)=\int_0^u(v-S)$, $0\le v\le1$, and peak $\max |F|\ge A>0$. Independently choose a uniform cut on each trial. Two arms use the same signed ordinate to compare the accumulated clock with its mean-rate reference. Assume coherent arms, unit visibility and a calibrated zero phase. Draw each signed ordinate with probability $[(1+\gamma^2)Y(0)]^{-1}$ from the full catalogue, counting multiplicity. Fix the exposure at $t=1/10$. The relative phase is $t\gamma F(u)$. Averaging over this preparation gives dark-port probability $[Y(0)-Y(tF(u))]/[2Y(0)]$.

`ARGUED` Write $c=S(1-S)$. Reaching a peak and returning to zero takes at least $1/c$ units of time per unit of height traversed in both directions together. Weight this passage by the nonnegative even port probability. For $0<A\le c$ the minimum single-record detection probability is
$$
p_\infty(A)=\frac{1}{2Y(0)c}\int_0^A [Y(0)-Y(tx)]\,dx
=\frac{t}{8Y(0)c} A^2\log(1/A)+O_{t,S}(A^2).
$$
Using rate $1$ and then $0$ to reach height $A$ and return as fast as possible, and spending the remaining time at $F=0$, attains the bound. The asymptotic uses $Y(s)=H(s)+\frac12\sinh(s)\log s$ with $H$ analytic at zero. [Local expansion of the full spectral trace](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm)

For a fixed finite catalogue, normalize by the retained mass and denote its second moment by $M_2=\mathbb E\gamma^2>0$. The same cut and path optimization give $p_{\rm fin}(A)=t^2 M_2 A^3/(12c)+O(A^5)$. To detect at least one event on the worst admissible path with miss probability at most $\alpha\in(0,1)$ requires $\lceil\log\alpha/\log(1-p)\rceil$ independent records. With $S,t,\alpha$ fixed, the full spectrum takes $\Theta(A^{-2}/\log(1/A))$ records, and a fixed finite catalogue takes $\Theta(A^{-3})$. These counts refer to ideal detections. The instrument cost of preparing unbounded ordinates requires a separate specification.

<a id="prime-exposure-cut-ordinate-maximal-drift"></a>

**Two clocks agree on arrival but once differed by $A$. What is the least chance a random inspection detects it?** `MODEL` Fix a path with rate $v\in[0,1]$ and whole-path mean $0<S=\int_0^1v<1$. At an independent uniform cut $u$, compare the accumulated clock with a reference calibrated to the same path's mean. Put $F(u)=\int_0^u(v-S)$ and $A=\max|F|$. Both arms use the same signed ordinate. After subtracting the common phase, an ideal balanced interferometer gives conditional dark-port probability $\sin^2(\theta F(u)/2)$, where $\theta$ is the selected absolute ordinate times the calibrated gain and exposure. This requires coherent arms, known $S$ and unit visibility. Reading the output at the endpoint requires preserving the relative phase after the cut. [Accumulated timing on the path](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)

`ARGUED` Write $c=S(1-S)$. Then $A\le c$. For a positive peak $A$, the slope bounds $F'\le1-S$ and $-F'\le S$ require at least $A/(1-S)$ to reach it and $A/S$ to return to zero. A negative peak exchanges the two durations. Integrating a nonnegative continuous weight $w(F)$ against these slope bounds shows that its time integral on the two sides of a positive peak is at least $\int_0^A w(z)\,dz/c$, even with backtracking. At a negative peak the corresponding weight is $w(-z)$. The even weight $w(z)=\sin^2(\theta z/2)$ therefore gives the exact least dark-port probability
$$
p_{\min}(\theta,A,S)=\frac{A-\sin(\theta A)/\theta}{2S(1-S)} .
$$
This holds for every positive $\theta$. It is attained by using rate $1$ for duration $A/(1-S)$, rate $0$ for $A/S$, and rate $S$ for the remaining time. The rates are model parameters. A timelike relativistic clock approximates rate zero in the light-speed limit.

At $\theta=4\pi$, the conditional port probability increases from zero to one over $0\le |F|\le1/4$. Opposite signs of the drift have the same reading. Suppose the same path is reproducible and has peak drift at least $A$. With independent cuts and detections, the probability of zero counts in $N$ records is at most $[1-p_{\min}(\theta,A,S)]^N$. Intermediate readings thus give a quantitative comparison between clocks that agree at the endpoints.

## Optimal fixed cuts and unlabelled observation times {#prime-local-fixed-and-unlabelled-exposure}

<a id="prime-exposure-minimum-phase-exposure"></a>

**If the observer can change the phase gain on every trial, what is the least total cost of detecting peak timing drift?** `MODEL` On a reproducible path fix the whole-path mean rate $0<S<1$, write $c=S(1-S)$, and suppose the maximum accumulated timing discrepancy is at least $0<A\le c$. Each record selects a gain $\theta>0$ before drawing its independent uniform cut $u$. The dark-port probability is $\sin^2(\theta F(u)/2)$, where $F(u)=\int_0^u(v-S)$. Assign cost $\theta$ to that record and accumulate cost until the first dark count. This resource model describes an ideal apparatus with adjustable exposure or reference gain.

`ARGUED` A triangular discrepancy of height $A$ climbs and returns at the maximal allowed speeds, then stays at zero. The same path minimizes the click probability for every $\theta$, giving $p_{\min}=A[1-\sin(\theta A)/(\theta A)]/(2c)$. With $z=\theta A$,
$$
\frac{p_{\min}}{\theta}=\frac{A^2}{2c}\frac{z-\sin z}{z^2}\le\frac{A^2}{2\pi c}.
$$
The last fraction has its unique global maximum at $z=\pi$. The derivative has numerator $2\sin z-z(1+\cos z)$, positive on $(0,\pi)$ by $\tan(z/2)>z/2$, and negative on $(\pi,2\pi)$. For $z\ge2\pi$, use $(z+1)/z^2<1/\pi$. The fixed setting $\theta=\pi/A$ therefore needs at most $2c/A$ independent trials on average for the first click, and its worst-case expected total cost is $2\pi c/A^2$.

The same triangular path gives a lower bound for adaptive choices. Conditional on the history before trial $j$, its success probability satisfies $p_j\le\theta_j A^2/(2\pi c)$. For a strategy whose first click time $T$ is almost surely finite, $\mathbb E\sum_{j=1}^T p_j=1$, since the expectations sum the probabilities of first success on each trial. Hence $\mathbb E\sum_{j=1}^T\theta_j\ge2\pi c/A^2$. For example, at $S=1/2,A=1/20$ the optimum gain is $20\pi$, the worst single-record success probability is $1/10$, and the expected total cost is $200\pi$. These figures count gain selected before the cut. Fixed overheads per detection depend on the instrument.

<a id="prime-exposure-fraction-of-full-peak-signal"></a>

**How high must the catalogue reach to retain a fixed fraction of the signal from peak drift $A$?** `MODEL` Fix the exposure $t=1/10$ and put $w=tA$, $c=S(1-S)>0$. In the uniform-cut coherent dark-port experiment draw only ordinates $0<|\gamma|\le H$, normalizing by the retained mass $Z_H=2\sum_{0<\gamma\le H}(1+\gamma^2)^{-1}$ and counting multiplicities. The two arms share the draw. Among paths with peak at least $A$, the fastest possible climb and return gives the weakest signal. Integrating each frequency's port probability over that triangular discrepancy yields
$$
p_H(A)=\frac{A}{2cZ_H}\sum_{0<\gamma\le H}\frac{2[1-\operatorname{sinc}(w\gamma)]}{1+\gamma^2},
\qquad \operatorname{sinc}(x)=\sin(x)/x .
$$

`ARGUED` As $A\downarrow0$, choose $H=L/w$ with fixed $L>0$, and denote the full catalogue's weakest signal by $p_\infty(A)$. The retained fraction tends to
$$
\frac{p_H(A)}{p_\infty(A)}\longrightarrow
\Phi(L)=\frac4\pi\int_0^L\frac{1-\operatorname{sinc}u}{u^2}\,du .
$$
Indeed the positive-ordinate count $N(T)=T[\log(T/(2\pi))-1]/(2\pi)+O(\log T)$ gives weak convergence of $w\,dN(u/w)/\log(1/w)$ to $du/(2\pi)$ on fixed positive intervals. Near zero the factor $[1-\operatorname{sinc}u]/(u^2+w^2)$ is uniformly bounded and the limiting upper mass of $[0,\delta]$ is $O(\delta)$. Also $Z_H\to Y(0)$. This gives the integral with finite upper limit. For the full coefficient one can use $\operatorname{sinc}u=\int_0^1\cos(ru)\,dr$ and $\int_0^\infty(1-\cos v)v^{-2}dv=\pi/2$ to check that the full integral is $\pi/4$. The fraction increases strictly from zero to one as $L$ increases, with $\Phi(L)=2L/(3\pi)+O(L^3)$ near zero. For example $0.5523<\Phi(3)<0.5525$ and $0.9025<\Phi(13)<0.9027$. These are limiting fractions. To reproduce them, integrate the power series for $1-\operatorname{sinc}u$ after division by $u^2$. Sum $(-1)^{j+1}L^{2j-1}/[(2j-1)(2j+1)!]$ from $j=1$ to $50$, bound the remainder by the first omitted term and multiply by $4/\pi$. [Frozen critical-line input and zero spectrum](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

Under an instrument cost of $t|\gamma|$ per record, partial summation against the zero count gives $\mathbb E_H[t|\gamma|]\sim t(\log H)^2/[2\pi Y(0)]$. Each record independently redraws its ordinate and cut. The next cost is incurred when earlier records have produced no click, giving worst expected total cost $\mathbb E_H[t|\gamma|]/p_H(A)$ until the first click. This is asymptotic to $[4c/(\pi\Phi(L))]A^{-2}\log(1/A)$. Under this cost model the untruncated width-one law already has infinite expected cost for a single record. Both the signal fraction and the cost refer to the specified spectral preparation.

<a id="prime-exposure-optimal-fixed-cuts"></a>

**Once the initial and final poles are marked, how many more marks guarantee sensitivity to a peak drift $A$?** `MODEL` Fix a repeatable open arc with mean rate $0<S<1$. Set $c=S(1-S)$ and $F(u)=\int_0^u(v-S)$, with $0\le v\le1$. Both endpoints have $F=0$. Read the accumulated clock discrepancy at $n$ marked interior times. First consider exact readings, then finite sampling at a phase port.

`ARGUED` Suppose $|F|\le\delta$ at every mark and endpoint. On a gap of width $b$, the upper discrepancy at distance $x$ from the left endpoint is at most $\delta+\min((1-S)x,S(b-x))$. For negative drift exchange $S$ and $1-S$. Thus $|F|\le\delta+cb$ throughout the gap. In particular, when every mark reads zero and the longest gap has width $b_{\max}$, a peak of height $cb_{\max}$ can still occur. On that gap alone take rate $1$ for time $Sb_{\max}$ and rate $0$ for time $(1-S)b_{\max}$, using rate $S$ elsewhere. A timelike worldline approximates the model's zero rate in the light-speed limit.

Equal spacing minimizes $b_{\max}$ at $1/(n+1)$. For $0<A\le c$, the least number of marks guaranteeing a nonzero exact reading on every path with peak at least $A$ is therefore $\lfloor c/A\rfloor$. When $c/A$ is an integer, one fewer mark leaves just enough room to hide a peak of height $A$. Even if the observer chooses the next mark from earlier exact readings, the partition generated by an all-zero history admits the same counterexample. [Accumulated timing within a memory window](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)

For example, at $S=1/2,A=1/20$ four equally spaced interior marks can miss the excursion. Five equally spaced interior marks guarantee $|F|\ge1/120$ at some mark. At each mark make $N$ independent coherent probes with phase gain $\theta=4\pi$, giving conditional dark-port probability $\sin^2(2\pi F)$. Since $|F|\le1/4$, the probability of zero counts at all marks is at most $[1-\sin^2(\pi/60)]^N$. This bound assumes a calibrated phase reference and known mean rate.

<a id="prime-exposure-unlabelled-cut-time-origin"></a>

**Do identical cut histograms at every gain imply that two clocks agree at the same marked time?** `MODEL` Use only the rates $4/5,3/5$ from arc parameters $\nu=1/3,1/2$. Split the run into two blocks, using the faster rate in the first half of each block and the slower rate in the second. The first path takes block lengths $1/3,2/3$ in that order. The second takes $2/3,1/3$. Both have mean rate $S=7/10$. Within each block the clock discrepancy $F(u)=\int_0^u(v-S)$ traces a triangle with slopes $\pm1/10$ and returns to zero at the block endpoints.

`ARGUED` A block of length $b$ has peak $b/20$. At a uniform time in the block the ascending and descending branches each distribute the reading uniformly on $[0,b/20]$. Discarding the time label of a uniform cut thus gives the same law on both paths,
$$
\tfrac13\,{\rm Unif}[0,1/60]+\tfrac23\,{\rm Unif}[0,1/30].
$$
This includes any observation depending only on the current discrepancy, at any gain and under any independent zero preparation. If the two-block profile repeats periodically, an observer can make several readings at fixed offsets from one anonymous uniform start. The second periodic profile is a translate of the first by $1/3$, so even the joint law of all the ordered readings agrees. This multiple-time statement uses the repeated preparation.

Retaining the initial pole as a time mark gives a decisive test. At $u=1/3$ the first path has $F=0$ and the second $F=1/30$. Drive the mean-rate reference and moving clock with the same selected ordinate and use phase gain $\theta=30\pi$. The ideal balanced recombiner gives respective dark-port probabilities $\sin^2(\theta F/2)$ of $0$ and $1$. The pole mark specifies which pair of events the observer compares. [Accumulated timing discrepancy](ch03-s04-s09-two-leg-clock-sharing.md#jump-clock-integrated-memory-partitions)
