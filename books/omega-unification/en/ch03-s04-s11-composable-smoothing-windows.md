# C.10 Composable Smoothing Windows {#window-composable-prime-windows}

Use the integrated remainder $U$ and Li mass $M$ from the [Fejér bound for a smoothed prime remainder](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-rh-prime-smoothing-window).

Can a resolution rule make one direct arc and two orthogonal legs agree on the **entire smoothed prime reading**? Fix $\beta>1$ and take the finite positive measure $\mu_\beta=\sum_{n\geq2}\Lambda(n)n^{-\beta}\delta_{\log n}$ in logarithmic coordinates. It places an atom at each prime power. For an arc of length $a$, let the instrument convolve with a centered Gaussian of variance $V(a)\geq0$, taking zero variance to mean the identity. For an acute spherical right triangle with legs $a,b$, the direct length $d$ satisfies $\cos d=\cos a\cos b$. Use independent kernels on the legs. Requiring the direct and broken routes to yield equal prime-reading measures for all these triangles characterizes precisely

$$
V(a)=D[-\log\cos a],\qquad D\geq0 .
$$

`ARGUED` Gaussian variances add, proving sufficiency. Conversely $\widehat\mu_\beta(0)>0$, so continuity permits cancellation of the common factor $\widehat\mu_\beta$ in a neighborhood of zero. At any nonzero frequency the Gaussian multiplier $e^{-V\xi^2/2}$ distinguishes different values of $V$. Equal readings therefore force $V(d)=V(a)+V(b)$. Putting $u=-\log\cos a$ gives a nonnegative additive function on the positive half-line. Nonnegativity gives monotonicity, and approximation by rationals gives $Du$. This uniqueness uses Gaussian windows, independent composition and observation of the whole measure. The argument also applies to any finite positive measure of nonzero mass.

The same example quantifies when a linear operation amplifies errors. On square-integrable reading errors, forward convolution with variance $V>0$ is a contraction because the multiplier has magnitude at most one. For recovery from the smoothed reading with error spectrum confined to $|\xi|\leq B$, the inverse has exact norm $e^{VB^2/2}$ on that space. Concentrating errors near the band edge approaches this value. Without the band restriction the inverse is unbounded. RH supplied the preceding arithmetic remainder bound. The different forward and inverse error behavior here follows from the specified observation window.

**Reading two prime powers in a fixed band (hand derivation).** Use classical RH [@thm-ou-ch03-imported-rh]. Set $B=\log(9/8)$ and read at $c_1=\log8+B/4$ and $c_2=\log9-B/4$. Put $b=7B/8$ and $d=B/8$. Let $W_n$ be the convolution of the tent $(1-|x|/b)_+$ with $n$ uniform probability densities, each supported on $[-d/n,d/n]$. The two windows have half-width $B$, and their positive logarithmic supports contain only the integer addresses $8$ and $9$. At offsets $B/4$ and $3B/4$ the averaging stays on the same linear segment of the tent. The sum of the uniform displacements has zero mean, so the responses at those offsets are $5/7$ and $1/7$ for every $n$.

At each center $c$, sum the prime-power masses $\Lambda(m)/\sqrt m$ against $W_n(\log m-c)$. In angular Fourier frequency, use

$$
h_c(t)=\frac b\pi\cos(ct)\operatorname{sinc}^2(bt/2)\operatorname{sinc}^n(dt/n),
\qquad \operatorname{sinc}(x)=\frac{\sin x}{x}\quad(x\ne0),\quad \operatorname{sinc}(0)=1 .
$$

The explicit formula gives this prime-power sum as $\pi$ times the pole and gamma background minus $\pi\sum_\gamma h_c(\gamma)$, with both signs of the ordinates counted with multiplicity. The two full readings multiply $(\Lambda(8)/\sqrt8,\Lambda(9)/3)$ by a matrix with diagonal $5/7$ and off-diagonal $1/7$. Both the sum and the difference can be recovered. The inverse gain in the maximum norm is exactly $7/4$, attained by reading errors of opposite signs. [Explicit formula, Lemma 5](https://arxiv.org/pdf/1309.1526#page=6)

Cut the spectrum at integer height $H$, retaining $|\gamma|\le H$. The magnitude of each omitted term after multiplication by $\pi$ is bounded by $4/(b\gamma^2)\,[n/(d|\gamma|)]^n$. Summing over shells with the unit-height count in [Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) gives a truncation bound of $O(H^{-3}\log H)$ for fixed $n=2$. When $H\ge6/d$, choose $n=\lfloor dH/3\rfloor$. The omitted terms now have a factor of at most $3^{-n}$, giving a truncation bound of $O(H^{-1}\log H\,e^{-(d\log3)H/3})$. Calibrate the background for each kernel. With additional absolute error $\eta$ in the background-corrected readings, the mass error is at most $7/4$ times the sum of the reading and truncation error bounds.

Put $q=2^{-n-1}$. Two geometric series give the tail bound for one reading

$$
\frac{400}{bH}\left(\frac{n}{dH}\right)^n\left[\frac{\log(5H)}{1-q}+\frac{q\log2}{(1-q)^2}\right].
$$

At $H=4096$, the two bounds on the recovered mass error from truncation alone are below $0.020900$ and $4.267\times10^{-9}$, respectively.

**Choosing the convolution order from the first sidelobe** `ARGUED` The same band and two-window response also allow $n=\lfloor dH/\alpha\rfloor$ with fixed $\alpha>0$ and sufficiently large $H$. Put $M(\alpha)=\sup_{x\ge\alpha}|\operatorname{sinc}(x)|$, and write $E_c(\alpha,H)=\pi\sum_{|\gamma|>H}|h_c(\gamma)|$ for the absolute tail of one reading. Every omitted ordinate satisfies $d|\gamma|/n>\alpha$. For integer $H\ge2$ with $H\ge2\alpha/d$, summing over the doubling intervals gives the explicit upper bound $400[2\log(5H)+2\log 2]M(\alpha)^n/(bH)$.

`ARGUED` The actual zeros attain the exponential rate of this bound. For any $0<\delta<M(\alpha)$, choose a short interval to the right of $\alpha$ on which $|\operatorname{sinc}|\ge M(\alpha)-\delta$. Scale it by $n/d$ to get an interval whose height and length are both of order $H$. The Riemann–von Mangoldt formula counts zeros there on the order of $H\log H$. The constant Fourier coefficient of $\sin^2(bt/2)\cos^2(ct)$ is $1/4$. By Landau's zero-sum formula, each remaining fixed nonzero harmonic contributes $O(H)$ across the interval. Since $|\cos(ct)|\ge\cos^2(ct)$, the tail is at least $C(\log H)/H\,[M(\alpha)-\delta]^n$ for a constant $C>0$ independent of $H$. Taking exponential rates and letting $\delta$ tend to zero gives
$-\lim_{H\to\infty} H^{-1}\log E_c(\alpha,H)=(d/\alpha)\log(1/M(\alpha))$.
This rate measures the absolute tail. Cancellation can make the signed truncation bias smaller. [Landau's zero-sum formula, equation (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1)

`ARGUED` Let $s_1$ be the peak of the first sidelobe of $|\operatorname{sinc}|$, numerically $0.217234$. For $x\ge2\pi$, $|\operatorname{sinc}(x)|$ is bounded by $1/(2\pi)$, below the value of the first sidelobe at $3\pi/2$, which is $2/(3\pi)$. Thus on $0<\alpha\le\pi$, $M(\alpha)=\max(\operatorname{sinc}(\alpha),s_1)$. Before the two branches meet, $\log(\alpha/\sin\alpha)/\alpha$ increases strictly with $\alpha$ because the numerator is strictly convex and starts at zero. After they meet, $\log(1/s_1)/\alpha$ decreases strictly. For $\alpha\ge\pi$, a point before $\alpha+\pi$ satisfies $|\sin x|=1$, so the rate divided by $d$ is at most $\log(\alpha+\pi)/\alpha\le\log(2\pi)/\pi<0.585015$. At the intersection this quantity is about $0.597902$, making the intersection the unique optimum among these fixed-$\alpha$ convolution schedules.

`NUM` The choice $\alpha\approx2.553566$ raises the exponential rate per unit height from about $0.007493$ to $0.008803$. At $H=4096$, the baseline $\alpha=3$ and the exact intersection give the two orders $n=20,23$, respectively. Multiplying both absolute tail bounds by $7/4$ gives bounds of $1.930\times10^{-12}$ and $1.978\times10^{-14}$ on the mass error from truncation alone. [Sidelobe optimization, finite-height calculation and numerical precision](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7344769368)

**Which cutoffs can synchronized convolution windows identify?** `MODEL` Keep the same two labeled centers and use the fourth- and sixth-power sinc tests of Appendix C.1. Stack their two mass response matrices as $Aw=(M_4w,M_6w)$. The four readings share an unknown right-closed cutoff $H\in[L,U]$. Starting from zero, let $b_k$ accumulate the changes $-2\pi h_c(\gamma)$ from the conjugate pairs in $(L,H]$. Include all multiplicities at a given height together. The index $k$ labels the resulting prefixes. After subtracting an estimate of the truncation bias at the reference height $L$, the reading is $y=Aw+b_k+e$, with $\|e\|_\infty\le\varepsilon$ in the units scaled by $\pi$. A separate catalogue through integer height $T\ge U$ can estimate the reference bias. Include the Appendix C.1 tail $D_m(T)$, catalogue error and measurement error in $\varepsilon$. [Fourth- and sixth-power tests, response matrices and tail bounds](appendix-c.md#ou-overlapping-prime-power-windows)

`ARGUED` Let $\mathcal W$ be the nonempty set of mass pairs allowed by the instrument model. Two prefixes can produce the same report exactly when some $\Delta w\in\mathcal W-\mathcal W$ gives $\|b_k-b_\ell+A\Delta w\|_\infty\le2\varepsilon$. Subtracting the reports proves necessity. Their noiseless midpoint proves sufficiency. Take half the infimum of this distance over admissible mass differences and distinct prefixes. Below this threshold every report identifies its prefix. Above it some pair can give the same report. At equality, ambiguity occurs exactly when some pair of distinct prefixes and an admissible mass difference attain the infimum. A single possible prefix gives an infinite threshold. The actual zeta masses are fixed at $(\log 2/\sqrt8,\log 3/3)$, so the distance is then $\|b_k-b_\ell\|_\infty$. If the instrument's two masses can vary freely in the nonnegative quadrant, every real mass difference is feasible. Write $Q(u,v)=v-M_6M_4^{-1}u$. The distance is the gauge of $Q(b_k-b_\ell)$ in $Q[-1,1]^4$. With only one kernel its mass matrix is invertible, so varying the two free masses allows any two prefixes to give the same exact report.

`ARGUED` If only the total mass $\sigma$ is calibrated, the mass difference has the form $\Delta w=(d,-d)$ with $|d|\le\sigma$. Flip the second coordinate of each pair of readings. Write $r$ for the resulting difference vector and $d\lambda$ for the mass contribution, where $\lambda=(11/16,11/16,13357/22528,13357/22528)$. The distance is at most $t$ exactly when $[-\sigma,\sigma]$ and the four intervals $[(-t-r_i)/\lambda_i,(t-r_i)/\lambda_i]$ have a common point. Pairwise intersection suffices, so the distance is the maximum of the terms $|\lambda_j r_i-\lambda_i r_j|/(\lambda_i+\lambda_j)$ and $(|r_i|-\sigma\lambda_i)_+$. Once the prefix is identified, fourth-power inversion gives a mass error of at most $16\varepsilon/11$. For free masses this bound can still be attained with both kernels because the sixth-power response is smaller for opposite mass changes.For each of the finitely many prefix pairs, all three calibrations attain the minimum. Fixed masses give a single difference, and a fixed total gives a compact interval. For free masses, the invertible first block $M_4$ forces the distance to grow without bound with the mass difference.

`NUM` Take $\sigma=\log 2/\sqrt8+\log 3/3$. In $[64,80]$, the thresholds in order of increasing calibration lie in $(3.3875010,3.3875024)$, $(3.8927258,3.8927273)$ and $(8.8147693,8.8147710)$, each times $10^{-4}$. In $[480,512]$, they lie in $(2.9991011,2.9991036)$, $(3.0675063,3.0675087)$ and $(6.5743015,6.5743064)$, each times $10^{-8}$. Enumerate all prefix pairs with counts $14$ through $21$ and $256$ through $278$, respectively. All three calibrations attain their band minima at $(18,20)$ and $(275,277)$, respectively. To reproduce the enclosures, bound each jump using the catalogue's ordinate error of $3\times10^{-9}$. For free masses, compare the projection with the support value in each direction perpendicular to a generating segment of $Q[-1,1]^4$. [Zero catalogue and input precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)These values assume that the entries in Odlyzko’s table of the first 100,000 positive ordinates lie within the stated error radius. The two bands require 28 and 253 prefix comparisons. [Pairwise calculation and error bounds](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7343339659)

**Resolving jumps as the cutoff crosses a zero (hand derivation, `ARGUED`).** A fixed band also lets us ask what happens as the height cutoff crosses one zero. Use the [triangular and cubic B-spline windows](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) at the fixed centers $a=\log8$ and $b=\log9$, with half-width $B=b-a$. Both kernels give the same labelled pair of full readings $(\Lambda(8)/\sqrt8,\Lambda(9)/3)$, with inverse gain one in the maximum norm. Their fixed-center truncation biases are $\Theta(H^{-1})$ and $\Theta(H^{-3})$, respectively. The smooth background has no jump. The explicit formula gives a jump vector $-D_m m_\gamma\gamma^{-m}\sin^m(B\gamma/m)(\cos(a\gamma),\cos(b\gamma))$ at a positive ordinate $\gamma$, where $m=2,4$, $D_m=2m^m/[p_m(0)B^{m-1}]$, and $m_\gamma$ is the analytic multiplicity. Absolute errors of at most $\eta$ in each channel on each side give at most $2\eta$ error in the difference, in the maximum norm.

Divide by the scale $D_m m_\gamma\gamma^{-m}$. The largest absolute jump across the two channels is $J_2=\sin^2(2q)C$ or $J_4=\sin^4(q)C$, where $q=B\gamma/4$, $t=(a+b)\gamma/2$, and $C=|\cos t\cos2q|+|\sin t\sin2q|$. On the critical line supplied by [@thm-ou-ch03-imported-rh], the fixed-frequency Landau sum makes every nonconstant torus character average to zero, since $\log8$ and $\log9$ are rationally independent. Thus $(q,t)$ modulo $\pi$ is asymptotically uniform when the zeros are sampled with multiplicity from a long prefix. For uniform $t$, put $V=|\cos t|$ and $A_s=(2/\pi)\mathbb E[V^{-s}]$. Take the prefix limit first, then let the common normalized threshold $\varepsilon$ decrease. The fractions below threshold satisfy

$$
P(J_2\le\varepsilon)\sim A_{1/2}\varepsilon^{1/2},\qquad
P(J_4\le\varepsilon)\sim A_{1/4}\varepsilon^{1/4},\qquad
P(\max(J_2,J_4)\le\varepsilon)\sim \tfrac12 A_{1/2}\varepsilon^{1/2}.
$$

Modulo $\pi$, the quadratic window factor has a double zero at each of $q=0,\pi/2$, and the quartic factor has a fourth-order zero only at $q=0$. Near each zero, $C$ tends to $V$. After dividing the transverse displacement by $\varepsilon^{1/m}$, the admissible interval length is bounded by an integrable $O(V^{-1/m})$. Away from the zeros of the window factors, the fraction of uniform $t$ for which both cosines are below the required bound is $O(\varepsilon)$. Only $q=0$ contributes to the leading joint fraction, so reading both kernels halves the leading fraction missed by the quadratic window. If the quartic threshold is $\lambda\varepsilon^2$ with fixed $\lambda>0$, the two rescaled conditions at their common zero are $4y^2V\le1$ and $y^4V\le\lambda$. The joint fraction divided by $\sqrt\varepsilon$ tends to $(2/\pi)\mathbb E\min\{1/(2\sqrt V),(\lambda/V)^{1/4}\}$. The fractions count multiplicities. Translate each kernel's threshold back to measurement units with its own scale. At fixed absolute precision the normalized precision varies with $\gamma$.

**Signed cutoff bias at the same response.** `MODEL` Set $B=\log(9/8)$ and place the centers inward at $c_1=\log8+B/4$ and $c_2=\log9-B/4$. The underlying tent has half-width $b=7B/8$, and the displacement density has half-width $d=B/8$. Retain the left and right labels and read the weighted contributions from $8=2^3$ and $9=3^2$. Convolve the tent with two even densities of the same width. The first vanishes linearly at the edges and is the displacement density for $n=2$ above. The second vanishes quadratically.

`ARGUED` Each prime power lies on an affine slope. Both displacement densities have mean zero, so replacing the kernel preserves the diagonal response $5/7$, cross-response $1/7$ and inverse gain $7/4$ in the maximum norm.

`ARGUED` With cutoff $|\gamma|\le H$, take the bias to be the truncated reading minus the full reading. With the linear density, the left window has a resonance at $\log 9$ and the right at $\log 8$. Their leading $H^{-3}$ biases are proportional to $-w_9$ and $-w_8$, respectively, where $w_n=\Lambda(n)/\sqrt n$. The quadratic density removes the mixed sidebands responsible for those terms, leaving a signed bias of $O(H^{-4}\log(2H))$.

Both spectral tests still have fourth-power pointwise decay and the same $O(H^{-3}\log(2H))$ bound from summing absolute values. The window shapes, centers and background calibrations are fixed in this comparison. The order of the biases by size can reverse at finite heights. [Derivation and numerical values in the critical spectral bandwidth appendix](appendix-a-prime-weights-at-critical-bandwidth.md#ou-app-prime-pair-signed-tail) `CERT` The finite-cutoff reversal can be replayed at the specified inputs. [144-bit certificate and output](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7337956540)

**Calibrating the truncation tail with a shared zero catalogue (manual derivation).** When all windows use the same catalogue, an empty window measures the total omitted spectral weight. Use the [sinc kernels and background from Appendix C.1](appendix-c.md#ou-overlapping-prime-power-windows) with half-width $B=1/8$ and modulate the fourth- or sixth-power kernel $K_m$ to form $h_j(t)=2K_m(t)\cos(jt\log2)$ for $j=0,1,2$. The explicit formula smooths the logarithmic prime-power measure $\sum_{n\ge2}\Lambda(n)n^{-1/2}\delta_{\log n}$. The three windows are respectively empty, centered on the isolated prime $2$, and centered on the isolated prime power $4$. Their full readings $Y_j$ are $0,(\log2)/\sqrt2,(\log2)/2$. Classical RH [@thm-ou-ch03-imported-rh] gives real ordinates for the actual zeros. Form the right-closed prefix $L_j=\pi[A(h_j)-\sum_{|\gamma|\le H}h_j(\gamma)]$ with multiplicity and both signs. Write $r_j=L_j-Y_j$. Send the nonnegative weight $2\pi K_m(\gamma)$ of each omitted ordinate to $x=\cos(\gamma\log2)$. The resulting measure has total mass $T=r_0$, first moment $r_1$, and integral of $2x^2-1$ equal to $r_2$.

Let $I_0$ and $I_1$ be nonempty bounded closed intervals for $T$ and $r_1$, respectively. The third channel reports $\ell$, with the true $L_2$ in $[\ell-\eta_2,\ell+\eta_2]$. The completion model allows all choices in this error box for which $T$ and $r_1$ come from a finite positive measure on $[-1,1]$ and $T\le D_m(H)$. Use the count bound from Appendix C.1 with the present half-width $B=1/8$ and integer cutoff $H\ge2$. Put $M=\min(\max I_0,D_m(H))$ and $d=\min_{x\in I_1}|x|$. The box is feasible exactly when $M\ge\max(0,\min I_0,d)$. Indeed, $|r_1|\le T$, and we can choose $T=M$ and the first moment in $I_1$ nearest zero. For $T>0$, nonnegative variance and $x^2\le1$ give $2r_1^2/T-T\le r_2\le T$. An atom at the mean attains the lower endpoint, and a mixture at the endpoints of $[-1,1]$ attains the upper one. The lower bound decreases with $T$ and increases with $|r_1|$, so both endpoints can use mass $M$ and the first moment nearest zero. Convex combinations of those two measures keep the same mass and first moment and realize every intervening $r_2$. Combining this range with the third channel's error interval gives the full completion interval for the prime power $4$

$$
[\ell-\eta_2-M,\ \ell+\eta_2+M-2d^2/M].
$$

If $M=0$, the only feasible tail measure is the zero measure, and we use $d^2/M=0$. The midpoint $\ell-d^2/M$ has worst-case absolute error $\eta_2+M-d^2/M$, which is optimal by the two endpoints. Sharpness is over all finite positive tail measures compatible with the error box and the count bound, including the actual $\zeta$ tail. Using the mass interval alone gives radius $\eta_2+M$, so in a feasible box the calibration at the prime $2$ reduces the radius exactly when $I_1$ excludes zero. For exact reports with $T>0$, the midpoint $L_2-r_1^2/T$ has local maximum-norm gain $(1+|r_1|/T)^2$ with respect to $(L_2,r_1,T)$. When $T=0$, $r_1=0$ and the midpoint extends continuously to $L_2=\ell$. Integrating along line segments in the feasible cone bounds the global gain by $4$.

At $H=256$, the first $111$ positive ordinates and the background terms give exact-calibration radii of about $9.016\times10^{-4}$ and $3.22\times10^{-5}$ for the fourth and sixth powers. Around those nominal readings, allowing absolute error $10^{-5}$ in each channel gives radii of about $9.248\times10^{-4}$ and $5.31\times10^{-5}$. Only the fourth power still has an interval $I_1$ excluding zero, while the sixth power has less tail mass. The known weight of the prime power $4$ checks the completion. Feeding an arc clock or a fiber reading into these windows still requires phase calibration. [Table of positive ordinates](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/index.html)

`ARGUED` Suppose the receiver adds a common offset $|\delta|\le\eta$ to all three readings. Keep the same catalogue and half-width. Record $a=T+\delta$, $b=r_1+\delta$ after subtracting the known prime-$2$ weight, and $c=L_2+\delta$. Write $\nu$ for the pushforward of the omitted weights and $D\ge0$ for its mass bound. For estimation, let the unknown $Y_2$ range over the reals and the competing tails over all finite nonnegative measures on $[-1,1]$. The known arithmetic weights in the actual windows allow a check. The difference $k=a-b=\int(1-x)\,d\nu$ removes the offset. Put $M=\min(D,a+\eta)$. The report is feasible exactly when $k\ge0$ and $M\ge\max(0,a-\eta,k/2)$, in which case $M$ is the greatest feasible mass. For a feasible report with $M>0$, the range of $Y_2$ is exactly $[c-a,c-a+4k-2k^2/M]$. Indeed, $Y_2-(c-a)=2\int(1-x^2)\,d\nu$. Placing masses $k/2,M-k/2$ at $-1,1$ attains the lower endpoint. At a fixed mass $T>0$ the variance bound gives the upper bound $4k-2k^2/T$, which is nondecreasing in $T$. Placing all mass $M$ at $1-k/M$ attains the upper endpoint. Mixing the two measures attains every intermediate value. For a feasible report with $M=0$, the only reading is $c-a$. In the same estimation model, $a=c=1,b=1/2,\eta=1/4,D=2$ gives minimax absolute error $4/5$ for a common offset. Allowing the three offsets to vary independently throughout the same interval increases the radius to $29/20$. [Endpoint measures for a common offset](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7329876585)

`MODEL` For a two-step experiment, fix a frequency half-width $B\in\{1/8,1/10\}$ and kernel order $m\in\{4,6\}$. Use the tail count bound of Appendix C.1 and the [classical Riemann hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) invoked above. The selected $K_m$ gives normalized positive tail weights on ordinates $\gamma>256$. The four tail-moment enclosures use the background and prime-power terms of the Guinand–Weil explicit formula, subtracting the right-closed prefix of $111$ positive ordinates counted with multiplicity and their negative partners. Each nominal positive ordinate has radius $3\times10^{-9}$. [Four-window tail-moment certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7331333928) Assume that the experiment can draw $p=(1-\cos(\gamma\log 2))/2$ from these weights or implement an equivalent gate control. Draw the initial state uniformly from the twelve Hurwitz unit rays $[q]=\{q,-q\}$, independently of the parameters. The bilateral gate sends $[q]$ to $[u_aq\bar u_b]$, where $u_a=(1,a)/2$ and $a\in\{\pm1\}^3$. Conditional on the parameters, draw the gates independently. At each step use one uniform trigram for both sides with probability $p$, and otherwise draw the two trigrams independently and uniformly. The fresh mechanism independently draws two values of $p$ from the same window. The held mechanism uses a single draw for both steps.

`CERT` Let $C,A$ count transitions for independent trigrams and a shared trigram, respectively. Both kernels have denominator $64$, with each of the eight shared-trigram addresses counted eight times in $A$. Record the three ordered ray labels. The [anchor and adjacent-edge fidelities](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7332335698) also determine the same sign. A path $i,j,k$ records a hit when $(A-C)_{ij}(A-C)_{jk}>0$. Write $\mu=\mathbb E p$ and $V=\operatorname{Var}(p)$. Across the four windows the fresh hit probability $f=(71-38\mu+95\mu^2)/128$ is below $0.631401$, and the held hit probability $f+95V/128$ exceeds $0.703480$. Use one mechanism throughout $1024$ independent trials, resetting the initial state and phases each time. The windows may follow any predetermined sequence. Select the held mechanism on at least $684$ hits. Coupling each trial through its own independent uniform draw bounds the fresh count from above by the common upper-rate binomial count and the held count from below by the common lower-rate count. Exact binomial tails bound the probability of selecting held under fresh draws by $0.8024\%$, and that of selecting fresh under held draws by $0.6224\%$. [Four-window tail moments and finite-sample error bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7333077622)

A clock with finitely many possible displacements admits a local calibration at the prime 2. For example, let $R$ of the 64 hexagram gates act in succession. For each gate, reset the spin to an unbiased state, measure along $i$, transport by the right trigram, and measure along $j$. Both legs have length $h$. The total signed time takes values $2hk$ with probabilities $p_k$, where $-R\le k\le R$. Place weights $w_n=\Lambda(n)/\sqrt n$ at both $\pm\log n$, smooth with a Gaussian of standard deviation $h$, and translate the reading by the clock displacement. At $x_j=\log2+2hj$, divide by the isolated peak height $w_2/(\sqrt{2\pi}h)$. The contribution from the positive atom at $\log2$ is then $\sum_k e^{-2(j-k)^2}p_k$. A neighboring lattice site has coefficient $e^{-2}$, and a site two steps away has coefficient $e^{-8}$.

For $R\le63$ and $0<h\le1/2048$, all other atoms together, including those at negative positions, contribute at most $16\exp[-\log^2(3/2)/(16h^2)]$ to each matrix entry. Even after including these atoms and the off-diagonal terms from the prime 2, the $2R+1$ readings recover every displacement mass. An absolute error of at most $\varepsilon>0$ in each normalized reading gives an error below $1.373\varepsilon$ in each recovered mass. The estimate assumes the positions and the width of the window track the arc length accurately. With these same $i,j$ axes and a fixed Gaussian window width, there are two randomized preparations, each hiding the removal of $m$ gates ($1\le m\le16$), whose deletion laws are independent of $h$. On any fixed compact interval of positive length, their maximum raw reading difference is $\Theta(h^{4m})$. The explicit formula connects the same prime-power heat reading to the actual zeta zeros. The precision of its inversion also depends on the spatial resolution of the measurement. [Prime-2 peak height, translation matrix and error units](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7281969027)

The choice of error norm also affects what can be inferred about the increment law. Use a two-sided prime-power measure with mass $\Lambda(n)/\sqrt n$ at each $\pm\log n$, and write $P_v$ for its smoothing by a Gaussian of variance $v>0$. When the preparation produces a random increment $W$ of law $\mu$, the complete heat trace is $F_\mu(t)=\int P_v(t-w)\,d\mu(w)$. The frozen classical RH theorem fixes $\operatorname{Re}\rho=1/2$. The explicit formula uses each nontrivial zero’s ordinate $\gamma=\operatorname{Im}\rho$ as a frequency, with multiplicity. Here the absolute error of the complete trace is compared with total variation error in the increment law.

Even under a bound on the exponential moment, a few exact readings can agree for different increment laws. Add eight possible symmetric shifts to a common positive Jacobi theta noise. Linear elimination matches the total weight, both pole coefficients, the second and fourth moments, and three complete heat readings. Normalize the positive and negative parts of a null vector separately, then mix each law with the same narrow Gaussian to obtain two positive densities. At $v=1$ the two increment laws give exactly the same complete heat trace $F_\mu$ at $\log 2,\log 3,\log 5$. Their characteristic functions also agree at the ordinate of every nontrivial zeta zero. Each satisfies $\mathbb E e^{|W|/2}<2$, and their total variation distance is at least $13/15480$. Interval certificates check the tail bound and the specific mixture weights in this construction. [Finite-reading matching and interval verification](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7277936957)

Even with observations at every center, absolute readout error gives no uniform control of total variation. Start with a uniform density on $[-a,a]$ and add or subtract an even perturbation made of cosines at adjacent frequencies. Choose their amplitude ratio so that the exponential moments at $\pm1/2$ still agree. Cosine orthogonality keeps the total variation distance at least $1/8$. For fixed $v>0$, write the readout with the pole term removed as $Q_v(t)=P_v(t)-2e^{v/8}\cosh(t/2)$. The derivatives of the gamma and real-frequency zero terms are uniformly bounded. Integration by parts against cosines $n$ and $n+1$ has zero boundary terms. The maximum absolute difference of the two complete heat traces over the real axis is thus at most $a\lVert Q_v'\rVert_\infty/(n\pi)$. To turn the precision of a common instrument into an error bound on the increment laws of the once- and twice-orthogonal paths, one needs stronger constraints on the laws that the physical preparation can produce (hand derivation, `ARGUED`). [Compactly supported witnesses and uniform readout error](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7277936957)

If an instrument allows only bounded smoothing windows, can independent composition remain exact at every scale? Suppose that at a fixed logarithmic clock time the shift kernel has support diameter $W<\infty$ and variance $v>0$. If it equals the convolution of $n$ identically distributed independent short-leg kernels, then necessarily

$$
n\leq\frac{W^2}{4v}.
$$

The upper and lower support endpoints of an independent sum are the sums of the corresponding endpoints. Each short leg therefore has support diameter $W/n$. A distribution of diameter $w$ has mean squared displacement from the interval midpoint at most $w^2/4$, which also bounds its variance. Adding variances gives $v\leq n(W/n)^2/4$. Fair draws from the two endpoints on each short leg attain the bound. For example, at duration $s/n$ use shifts $\pm W/(2n)$, giving a bounded binomial law over the full duration. Suppose the original hypothesis only equates the smoothed $\mu_\beta$ readings and both the original and short-leg kernels have compact support. Since $\widehat\mu_\beta$ is nonzero near zero, the kernel transforms agree there. Compact support makes them entire, so the full kernels agree and the bound applies.

`ARGUED` Independent identically distributed short legs thus cannot combine nonzero resolution width, a deterministic finite window for the full duration, and arbitrary equal-time subdivision. Inter-stage memory admits a different clock. Draw one fair sign, and on every segment of duration $s$ use the same sign times $As$. The cumulative shift then agrees with the direct shift in each trial under any subdivision, with bounded support throughout. The preceding Gaussian construction allows independent subdivision and has unbounded tails at positive variance. Applying the earlier bounded-window Fejér remainder estimate to it requires additional control of the tail contribution.

## Calibrating the compact lift with an empty window {#ou-compact-lift-empty-window}

In this compactly supported model, the empty window at $v=\log6$ gives $Q_v=(\operatorname{Im}z)B_v$, where $B_v$ is the pole and Gamma background. Scaling the reference reading by the background ratio at $t=\log4$ gives the difference $(B_t/B_v)Q_v-Q_t$, which distinguishes two routes with equal memory share. Diagonal phase readings can also coincide at different shares, which a calibrated mixing step can distinguish. [Empty-window calibration, truncation error and mixing](appendix-a-prime-weights-at-critical-bandwidth.md#ou-compact-lift-empty-window-calculation)

## C.10.1 Gaussian tails in the Fejér gap {#ou-window-fejer-tails}

For the independently composable Gaussian clock, the definition of $U$ supplies the missing tail control. Let $Y=L+\sqrt v\,Z$ with $Z$ standard normal and $v=v(L)>0$. If $v=o(L^2)$, then for every $0<c<1/48$ and all sufficiently large $L$,

$$
\mathbb E\,U(e^Y)\ \leq\ M e^{L/2+v/8}-c(L^2+v).
$$

`ARGUED` Choose $c<c'<1/48$ and let $y_0$ be a logarithmic threshold for the frozen Fejér bound at $c'$. The [finite sum defining $U$](https://github.com/the-omega-institute/trureturing/blob/96e023b1ccd664b4bc2035c6efdabd902b2d6411/D5/S3/Arith/Robin/CompleteMertensPeak.lean#L43) makes $U(e^y)$ bounded for $y\leq y_0$. Only finitely many prime powers occur there, and $x\log x\to0$ as $x=e^y\downarrow0$. At large arguments $\Lambda(n)\leq\log n$ gives $U(x)=O(x(1+\log^2x))$, ensuring Gaussian integrability. The positive part of $U(e^Y)-M e^{Y/2}+c'Y^2$ can occur only for $Y<y_0$, where it is at most $A+c'Y^2$ for a constant $A$ independent of $L,v$. Cauchy–Schwarz and the Gaussian tail bound put its expectation at

$$
O\!\left((1+L^2+v)\exp\!\left[-\frac{(L-y_0)^2}{4v}\right]\right).
$$

Here $\mathbb E Y^4=L^4+6L^2v+3v^2$. When $v=o(L^2)$ the error is $o(L^2+v)$ and is absorbed by $(c'-c)(L^2+v)$. Finally $\mathbb E e^{Y/2}=e^{L/2+v/8}$ and $\mathbb E Y^2=L^2+v$. At equal total variance the direct and independently subdivided Gaussian observations therefore share the same RH remainder bound when the window standard deviation is small compared with the logarithmic coordinate $L$.

`ARGUED` When the Gaussian standard deviation is comparable to $L$, or much larger, the frozen Fejér inequality still gives a quantitative quadratic gap. For $v>0$ put $a=L/\sqrt v$ and let $\phi,\Phi$ denote the standard normal density and distribution function. For every $0<c<1/48$, once $L$ is sufficiently large the following holds simultaneously for all $v>0$:

$$
\mathbb E\,U(e^Y)\le M e^{L/2+v/8}-c(L^2+v)\rho(a),\qquad
\rho(a)=\Phi(a)+\frac{a\phi(a)}{1+a^2}.
$$

Choose $c<c'<1/48$ and write $y_+=\max(y,0)$. The frozen gap beyond its threshold and the boundedness of $U(e^y)$ below that threshold yield a constant $C$ with $U(e^y)\le M e^{y/2}-c'(y_+)^2+C$ for every real $y$. Integrating the normal density on $[-a,\infty)$ using $\phi'(z)=-z\phi(z)$ gives $\mathbb E[(Y_+)^2]=(L^2+v)\Phi(a)+L\sqrt v\,\phi(a)$, with the left side denoting the expectation of the squared positive part. Moreover $\rho(0)=1/2$ and $\rho'(a)=2\phi(a)/(1+a^2)^2$. Thus $\mathbb E[(Y_+)^2]\ge(L^2+v)/2$ whenever $L\ge0$. Absorbing $C$ with $(c'-c)L^2/2$ gives a threshold independent of the window width.

For narrow windows $\rho(a)\to1$. When $\sqrt v/L\to\infty$, the fraction tends to $1/2$. This last coefficient is also the limit of what follows from the pointwise gap and boundedness below the threshold alone. The comparison function $F(y)=M e^{y/2}-(y_+)^2/48$ satisfies those same pointwise assumptions and its Gaussian average contains exactly the displayed $\rho(a)$. This identifies the fraction retained by this averaging argument for very broad windows. Additional information about the arithmetic function could strengthen the bound.

`ARGUED` How much of the gap follows from a calibration of symmetry and variance alone? Take a shift $S$ symmetric about zero, with variance $v$ and $L\ge0$. Assume $\mathbb E[e^{L+S}(1+(L+S)^2)]<\infty$ so that the arithmetic reading is integrable. Pairing signs at fixed $|S|$ gives $\mathbb E[(L+S)_+^2]=\mathbb E f_L(S^2)$, where

$$
f_L(u)=
\begin{cases}
L^2+u,&u\le L^2,\\
(L+\sqrt u)^2/2,&u>L^2 .
\end{cases}
$$

This function is concave and satisfies $f_L(u)\ge L^2+u/2$ pointwise. Consequently the squared positive-part moment has sharp lower and upper bounds $L^2+v/2$ and $f_L(v)$. The equiprobable shifts $\pm\sqrt v$ attain the upper bound. To approach the lower bound, assign mass $v/(2R^2)$ to each of $\pm R$ and the rest to zero, with $R>\max(L,\sqrt v)$. The squared positive-part moment is $L^2+v/2+Lv/R-vL^2/(2R^2)$, which tends to the stated infimum as $R\to\infty$. The global envelope above now gives, for each $0<c<1/48$ and all sufficiently large $L$, the uniform estimate

$$
\mathbb E\,U(e^{L+S})\le M e^{L/2}\mathbb E e^{S/2}-c(L^2+v/2).
$$

Each clock retains its own exponential moment. The sharp infimum concerns the quadratic term in the envelope. If the instrument calibrates only zero mean and permits skewness, the sharp infimum drops to the Jensen bound $L^2$. Indeed, give $S$ the value $-R$ with probability $v/(R^2+v)$ and $v/R$ otherwise. It retains mean zero and variance $v$, while the squared positive-part moment tends to $L^2$. At fixed variance, a calibration of sign symmetry thus strengthens the smoothing estimate obtained from the pointwise RH bound.

Suppose the instrument also calibrates $\mathbb E e^{|S|}\le2$. The quadratic loss from $S<-L$ is at most $2\sup_{s\ge L}s^2e^{-s}$. Choose $c<c'<1/48$ in the global envelope $U(e^y)\le M e^{y/2}-c'(y_+)^2+C$. Since $\mathbb E(L+S)^2=L^2+v$, removing the negative tail loses at most the bound above. The slack $(c'-c)(L^2+v)$ absorbs that loss and $C$ uniformly for large $L$. How accurately must the clock law be known to control the leading coefficient? If two laws have total variation distance at most $\varepsilon$, removing their common part leaves measures of mass at most $\varepsilon$. Cauchy–Schwarz bounds each residual half-exponential integral by $\sqrt{2\varepsilon}$, so the coefficients $M\mathbb E e^{S/2}$ differ by at most $M\sqrt{2\varepsilon}$. The square-root exponent is attained even when all labelled zero readings and the moments through degree four agree exactly.

### Stability of the Fejér coefficient under an exponential moment bound {#ou-fejer-exponential-clock-stability}

`ARGUED` Let $S$ be a symmetric displacement in logarithmic time, $\beta=1/2$, and $M$ the first Li mass. Fix $\alpha\ge\beta$ and $B>1$ and suppose $\mathbb E e^{\alpha|S|}\le B$. For two clock laws $\mu,\nu$, let $\tau=\sup_A|\mu(A)-\nu(A)|>0$ be their total variation distance. Then removing their common measure leaves each residual with mass $\tau$ and exponential integral at most $B-1+\tau$ at tilt $\alpha$. Put $p=\beta/\alpha$. Hölder gives $\int e^{\beta|s|}\,d\mu_{\rm res}\le(B-1+\tau)^p\tau^{1-p}$, with the original bound applying at $p=1$. Symmetry turns the half-exponential moment into a hyperbolic cosine integral. Since $1\le\cosh(\beta s)\le(1+e^{\beta|s|})/2$, the two leading coefficients differ in absolute value by at most
$$
\frac M2\big[(B-1+\tau)^p\tau^{1-p}-\tau\big].
$$

Why does measuring the mean phase at every labelled zero leave this exponent sharp? Let $\Theta$ have the normalized positive even Jacobi theta density. Its Gaussian bound gives all exponential moments. The complex Fourier identity, after normalization, gives $T(z)=\mathbb E e^{z\Theta}=\xi(1/2+z)/\xi(1/2)$. By [@thm-ou-ch03-imported-rh] one has $T(i\gamma)=0$ at every signed nontrivial zero ordinate. [Frozen Fourier identity](lean:D5/S3/Analytic/Fourier/XiThetaTransform.source_theta_fourier_eq_xi) · [Frozen positivity and Gaussian bound](lean:D5/S3/Zeros/Jensen/SourceThetaMomentBounds.source_theta_gaussian_bound)

Let $\sigma_r$ assign equal mass to $\pm r$. Set $r_j=2j\log 2$, $q=2^{-2\alpha}$, $K=\mathbb E e^{\alpha|\Theta|}$, $\lambda=\min(1,B-1)/(64K)$ and $t_j=\lambda q^{5j}$. One fixed reference clock contains $t_j\Theta*(126\sigma_0+50\sigma_{2r_j})$ for every $j\ge1$. Fill its remaining mass with a narrow centered Gaussian whose exponential moment at tilt $\alpha$ in absolute value is at most $1+(B-1)/2$. Convolution here adds an independent shift. In the $j$th comparison clock replace only the $j$th component by $t_j\Theta*(175\sigma_{r_j}+\sigma_{5r_j})$. The reference theta mass is $176\lambda q^5/(1-q^5)<1$. The old components and one replacement together cost at most $\lambda K(126q^5/(1-q^5)+50q^3/(1-q^3)+175q^4+1)<32\lambda K$ in exponential moment because $q\le1/2$. Both clocks therefore meet the cap.

The two laws have total variation distance at most $176t_j$. At the radii $(0,1,2,5)$ the weights $(-126,175,-50,1)$ cancel powers zero, two and four. Symmetry cancels the odd moments. Convolution preserves these equalities, and the factor $T(i\gamma)$ makes all the labelled readings agree. Put $P_j(z)=\cosh(5r_jz)-50\cosh(2r_jz)+175\cosh(r_jz)-126$. The coefficient difference is $Mt_jT(\beta)P_j(\beta)$. As $j\to\infty$, $P_j(\beta)\sim 2^{5j}/2$ and $t_j2^{5j}=\lambda^p t_j^{1-p}$. For sufficiently small $\varepsilon$, the first index with $176t_j\le\varepsilon$ satisfies $q^5\varepsilon<176t_j\le\varepsilon$. Thus the largest possible coefficient gap at total variation distance at most $\varepsilon$ has order $\varepsilon^{1-p}$. At $\alpha=\beta=1/2$, the total variation distance tends to zero as $j\to\infty$, while $t_j2^{5j}=\lambda$ gives a coefficient difference tending to $M\lambda T(1/2)/2>0$. Already at $j=1$ the difference is $161M\lambda T(1/2)/2048$. [Shift construction and coefficient calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7304870722)

## C.10.2 Window slopes under independent subdivision {#ou-window-slope-subdivision}

`ARGUED` The initial response of the gap to a change in window center also tests independent orthogonal subdivision. Write $F_S(L)=\mathbb E[(L+S)_+^2]$ for symmetric $S$ with $\mathbb E S^2=v>0$. The derivative of the squared positive part is $2x_+$, with Lipschitz constant $2$. Hence

$$
0\le F_S(L)-v/2-L\mathbb E|S|\le L^2,\qquad L\ge0.
$$

This gives $F_S'(0)=\mathbb E|S|$ and bounds the first correction when $\sqrt v$ greatly exceeds $L$, including regimes with $L$ large enough for the arithmetic comparison. Under variance calibration alone the largest slope is $\sqrt v$, attained by equiprobable shifts $\pm\sqrt v$. If the whole shift must be the sum $X_1+X_2$ of two independent identically distributed symmetric legs, the largest slope is exactly $\sqrt{2v/3}$. Conditional on their magnitudes, averaging over the signs gives $\mathbb E|X_1+X_2|=\mathbb E\max(|X_1|,|X_2|)$. With $Q(u)$ the quantile of $|X_1|$, this is $\int_0^1 2uQ(u)\,du$. Cauchy–Schwarz and $\int_0^1 Q(u)^2\,du=v/2$ give the bound. Uniform legs on $[-\sqrt{3v/2},\sqrt{3v/2}]$ have $Q(u)$ proportional to $u$ and attain equality.

If the shift admits independent identically distributed symmetric increments at every equal subdivision count $n$, the largest slope is $\sqrt{2v/\pi}$, attained only by a centered Gaussian terminal law. Each increment has variance $v/n$. From $\cos x\ge1-x^2/2$, for fixed frequency $\xi$ and sufficiently large $n$ we have $\phi_S(\xi)\ge(1-v\xi^2/(2n))^n$, and hence $\phi_S(\xi)\ge e^{-v\xi^2/2}$ for the real characteristic function $\phi_S$. Apply the scalar identity $|x|=(2/\pi)\int_0^\infty(1-\cos(\xi x))\,d\xi/\xi^2$ and interchange the nonnegative integrals. This gives $\mathbb E|S|\le\mathbb E|N(0,v)|=\sqrt{2v/\pi}$. Equality forces the continuous characteristic function to agree everywhere with the Gaussian characteristic function. The three slopes constrain the window response obtained by averaging the frozen pointwise gap. A spacetime interpretation also requires calibration of displacement against the geometric path.

`ARGUED` The optimal two-leg slope also determines a distributional distance. Let $X_1,X_2$ be independent copies of a symmetric leg $X$ of variance $v/2$, with $v>0$, and set $A=\sqrt{3v/2}$. If the observed or computed whole-window slope is $m=\mathbb E|X_1+X_2|$, its squared Wasserstein distance of order two from the uniform leg is given by the identity

$$
W_2^2\bigl(\mathcal L(X),{\rm Unif}[-A,A]\bigr)
=v-Am=A\big(\sqrt{2v/3}-m\big).
$$

Optimal transport on the real line pairs quantiles. By symmetry the squared distance is $\int_0^1(Q(u)-Au)^2\,du$, where $Q$ is the absolute-leg quantile. Each squared term integrates to $v/2$, and the quantile formula above gives the cross term $-Am$. A slope deficit of at most $\delta$ therefore places the leg distribution within $\sqrt{A\delta}$ of this uniform law.

If for every $n\ge1$ the common leg law is a sum of $n$ independent identically distributed symmetric increments, the Gaussian slope bound for the whole window gives

$$
W_2^2\bigl(\mathcal L(X),{\rm Unif}[-A,A]\bigr)
\ge v\bigl(1-\sqrt{3/\pi}\bigr).
$$

The Gaussian leg of variance $v/2$ attains this positive separation and is the unique attaining law in this class. Equality first forces the whole shift to be Gaussian. The squared leg characteristic function is then a strictly positive Gaussian characteristic function, and continuity together with the value $1$ at the origin selects its positive square root. The same window slope therefore constrains the leg law in a single split and quantifies the change in law needed to extend that split to arbitrarily many subdivisions.

## C.10.3 Jump sizes from the window slope {#ou-window-levy-jumps}

`ARGUED` When the window slope is close to its Gaussian upper bound, what jump sizes does this constrain? Suppose the terminal law is a symmetric finite-variance Lévy clock with Brownian variance $b$, terminal jump measure $\nu$ and $v=b+\int x^2\,\nu(dx)>0$. Use the characteristic function $\phi_S(t)=\exp[-bt^2/2+\int(\cos(tx)-1)\,\nu(dx)]$. For $Z\sim N(0,v)$ write the slope deficit as $\delta=\mathbb E|Z|-\mathbb E|S|$. At every threshold $R>0$,

$$
\int_{|x|\ge R}x^2\,\nu(dx)\le\frac{R^2}{J_v(R)}\,\delta,\qquad
J_v(x)=\frac{x^2}{\sqrt{2\pi v}}-\big(\mathbb E|Z+x|-\mathbb E|Z|\big).
$$

Set $g(u)=\cos u-1+u^2/2\ge0$. In the absolute-moment Fourier formula write $\phi_S(t)$ as $e^{-vt^2/2}\exp[\int g(tx)\,\nu(dx)]$. Using $e^w-1\ge w$ and interchanging nonnegative integrals gives $\delta\ge\int J_v(x)\,\nu(dx)$. Here $J_v(x)$ equals $(2/\pi)\int_0^\infty e^{-vt^2/2}g(tx)\,dt/t^2$, which gives the displayed formula upon expanding $g$. Set $A=\sqrt{2/(\pi v)}$. Then $J_v(0)=J'_v(0)=0$ and $J''_v(x)=A(1-e^{-x^2/(2v)})$. Hence $J_v(x)/x^2=A\int_0^1(1-u)(1-e^{-x^2u^2/(2v)})\,du$ is positive and increasing for $x>0$, giving the tail variance bound.

For fixed $R$ the coefficient is sharp to first order at the Gaussian law. Use equiprobable jumps $\pm R$ with Poisson rate $\epsilon$ and independent Gaussian variance $v-\epsilon R^2$. The tail variance is exactly $\epsilon R^2$. Taking the limit of $(e^{\epsilon g(tR)}-1)/\epsilon$ in the Fourier integral yields $\delta/\epsilon\to J_v(R)$. For $\epsilon R^2\le v/2$ the bound $g(tR)\le t^2R^2/2$ gives integrable Gaussian domination. Since $J_v(x)$ vanishes to fourth order at zero, this measurement is most sensitive to jumps of a specified positive size. The threshold $R$ makes the choice of clock resolution explicit.

`ARGUED` Lowering the threshold to zero has a cost. Fix terminal variance $v>0$ and use jumps of size $\pm h$ at total rate $v/h^2$ with no Brownian part. All the variance of the terminal law $K_h$ comes from jumps. Its characteristic function $\phi_h(t)=\exp[(v/h^2)(\cos(ht)-1)]$ converges pointwise to the Gaussian characteristic function of variance $v$. Thus $K_h$ converges weakly to $G_v=N(0,v)$, and the absolute first moment converges by the uniform second-moment bound. The window slope approaches the Gaussian upper bound while the total jump variance stays equal to $v$.

These clocks also quantify the precision of a finite-resolution prime reading. Add an independent Gaussian displacement kernel of variance $g>0$, writing $G_g$ also for its density. Then in $L^2$,

$$
\frac{G_g*(K_h-G_v)}{h^2}\ \longrightarrow\ \frac{v}{24}G_{g+v}^{(4)} .
$$

The cosine remainder gives $0\le\log\phi_h(t)+vt^2/2\le vh^2t^4/24$. The exponential has derivative at most one on the negative half-line, so the characteristic-function difference divided by $h^2$ is bounded by $vt^4/24$. Its pointwise limit is $(vt^4/24)e^{-vt^2/2}$. After multiplication by $e^{-gt^2/2}$, dominated convergence and Plancherel give the displayed limit. Convolution with any of the preceding prime-power measures $\mu_\beta$ changes the right side to $(v/24)\mu_\beta*G_{g+v}^{(4)}$. This is nonzero because $\widehat\mu_\beta$ is nonzero near the origin. The prime-reading distance between this pure jump clock and the Brownian clock therefore has exact order $h^2$ at fixed resolution. Their unsmoothed endpoint laws are mutually singular, one being supported on a lattice and the other continuous, so their total variation distance is one.

`ARGUED` Can one window slope calibrate the jump size in this equal-jump clock? Fix $v$, put $z=v/h^2$, and write $D$ for the difference of two independent Poisson counts with mean $z/2$, so $S_h=hD$. Shifting indices in the Poisson sum gives $\mathbb E[D f(D)]=(z/2)\mathbb E[f(D+1)-f(D-1)]$. Take $f$ to be the sign function, zero at the origin. This gives $\mathbb E|D|=z[\Pr(D=0)+\Pr(D=1)]$. By Fourier inversion of the lattice characteristic function the bracket equals $\pi^{-1}\int_0^\pi(1+\cos\theta)e^{-z(1-\cos\theta)}\,d\theta$. Substituting $u=2\sqrt z\sin(\theta/2)$ expresses the slope using a standard normal variable $Z$,

$$
\frac{\mathbb E|S_h|}{\sqrt{2v/\pi}}
=\mathbb E\sqrt{\big(1-Z^2/(4z)\big)_+}.
$$

The right side increases strictly with $z$, with endpoint limits zero and one. The slope thus identifies $h$ in this calibrated equal-jump Poisson model. As $h\downarrow0$, expand the square root on $Z^2\le2z$ with remainder bounded by a constant times $Z^4/z^2$. The complementary Gaussian tail is exponentially small. The slope deficit $\delta_h$ therefore satisfies

$$
\frac{\delta_h}{\sqrt{2v/\pi}}=\frac{h^2}{8v}+O(h^4/v^2).
$$

This gives a cross-check between two observables in the same experiment. Divide the preceding prime-reading $L^2$ distance by $\delta_h$. As $h\downarrow0$ the ratio tends to $v^{3/2}\sqrt{\pi/2}\,\|\mu_\beta*G_{g+v}^{(4)}\|_2/3$. The unknown jump size cancels. This calibration formula assumes an equal-jump clock with independent Poisson arrivals.

## C.10.4 Finite harmonics of the clock {#ou-window-finite-harmonics}

`ARGUED` If the clock also contains an unknown Brownian variance, a finite frequency experiment can separate the two components. Assume a single symmetric jump size $R>0$, Poisson rate $\lambda>0$ and independent Brownian variance $b\ge0$ over the full duration. Use the calibrated prime channels at $t,2t,4t$ to remove the displacement probe and instrument response. This gives the positive real characteristic values $\phi(s)=\exp[-bs^2/2+\lambda(\cos(sR)-1)]$, with $t>0$. Define the frequency-doubling contrast

$$
B(s)=\log\phi(2s)-4\log\phi(s)=2\lambda(1-\cos(sR))^2 .
$$

A Gaussian instrument convolution also cancels automatically in this contrast. With a calibrated range $0<tR\le\pi$, one has $B(t)>0$ and

$$
c=\frac12\sqrt{\frac{B(2t)}{B(t)}}-1,\qquad
R=\frac{\arccos c}{t},\qquad
\lambda=\frac{B(t)}{2(1-c)^2},\qquad
b=\frac{2}{t^2}\big[\lambda(c-1)-\log\phi(t)\big].
$$

Indeed $1-\cos(2u)=2(1-\cos u)(1+\cos u)$ gives $c=\cos(tR)$, and the remaining identities follow from the same characteristic exponent. In this frequency scan, recovering $b$ requires the value of $\phi(t)$ with the instrument's Gaussian variance removed. Without the range restriction, $R$ and $R+2\pi/t$ have exactly the same readings at every integer multiple of the base frequency. For general symmetric jump measures one still has $B(s)=2\int(1-\cos(sx))^2\,\nu(dx)$. Inversion from just the three frequencies uses the single-jump-size assumption.

`MODEL / ARGUED` In a different calibration, let the gain $g$ scale the clock displacement alone. Give the two arms independent copies of the displacement and add independent centered Gaussian phase errors with the same variance $s^2$ at both settings. Subtracting the arm phases cancels their common phase origin. For a clock with Brownian variance $b$ alone, the paired cosine mean after removing known probe factors is $R_1(g)=e^{-bg^2-s^2}$. Write $\ell(g)=-\log R_1(g)$. Two settings $0<u<v$ give $b=(\ell(v)-\ell(u))/(v^2-u^2)$. If each log reading has absolute error at most $\eta$, opposite errors attain the bound $\eta/[4(v^2-u^2)]$ on $b/8$, the log multiplier of the Fejér leading term.

Use the critical-line translation phases from [@thm-ou-ch03-imported-rh]. Take ordinates $\gamma_1,\gamma_2$ within $10^{-6}$ of $14.134725$ and $21.022040$, respectively, and set $u=39\gamma_2-58\gamma_1$ and $v=u+10^{-6}$. Assume the realized gains are calibrated. The error multiplier is at most $250000000000/90827$ throughout the beat enclosure. Now take a Brownian clock of variance $440$, add independent symmetric Poisson jumps of absolute size $1$ and total rate $1$, and set the instrument variance to zero. The paired log reading increases by $D(g)=2(1-\cos g)$. Let $m=(D(v)-D(u))/(v^2-u^2)$ and $a=D(u)-mu^2$. A jump-free clock of Brownian variance $440+m$ and instrument variance $a$ reproduces both readings exactly. Here $0<m<1$ and $a>0$. The clock with jumps has the larger physical log multiplier by $\cosh(1/2)-1-m/8$, which lies between $0.00266$ and $0.00268$. [Two-setting calculation and single-size jump counterexample](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7323913892)

`ARGUED` Adding $3t$ to the existing $t,2t,4t$ readings tests the single-jump-size assumption itself. Take a general symmetric finite-variance Lévy clock and assume its jumps lie in $0<t|x|\le\pi$. Put $\ell_k=\log\phi(kt)$ with $\ell_0=0$ and $\ell_{-k}=\ell_k$, and compute

$$
d_k=(\ell_{k+2}-4\ell_{k+1}+6\ell_k-4\ell_{k-1}+\ell_{k-2})/4,\qquad k=0,1,2.
$$

The fourth difference cancels the Brownian part. With $y=\cos(tx)$ the cosine addition formula gives $d_k=\int(1-y)^2\cos(ktx)\,\nu(dx)$. The integrals exist even at infinite jump activity because the weight vanishes to fourth order at zero. Set $m_0=d_0$, $m_1=d_1$ and $m_2=(d_0+d_2)/2$. These are the first three moments in $y$ of the weighted measure $(1-y)^2\nu(dx)$. If $m_0>0$, one has $m_0m_2-m_1^2\ge0$, with equality exactly when the weighted measure is supported at a single cosine value. In the stated range this is equivalent to having a single nonzero absolute jump size, given by $\arccos(m_1/m_0)/t$. If $m_0=0$ the jump measure vanishes in this range.

Omitting $3t$ can conceal a mixture. Take $t=1$, zero Brownian variance and symmetric jumps of sizes $\pi/3$ and $2\pi/3$ at rate $1/2$ each. Then $\ell_1=-1$, $B(1)=5/2$ and $B(2)=9/2$. These three frequencies also fit a single-jump-size clock exactly. Its cosine is $c=3/(2\sqrt5)-1$, its rate is $(5/4)/(1-c)^2$ and its Brownian variance is $2-(5/2)/(1-c)>0$. With the additional reading at $3t$, the original mixture gives $m_0=5/4$, $m_1=-1/2$ and $m_2=5/16$, so its determinant is $9/64$. The single-size prediction is zero. The test uses calibrated characteristic values. An independent Gaussian convolution of unknown resolution also cancels in the fourth difference.

`CERT` For this two-size example the smallest maximum coordinate difference from $(\ell_1,\ell_2,\ell_3,\ell_4)$ to any single-size model with nonnegative Brownian variance is exactly $3/38$. Thus if each side can incur arbitrary errors of at most $\eta$ in each coordinate, the two prediction boxes are disjoint for $\eta<3/76$ and can first meet at equality.

To check this value, form $K=\left(\begin{smallmatrix}m_0&m_1\\m_1&m_2\end{smallmatrix}\right)$. A perturbation $(a,b,c,d)$ in the four log readings changes the three moments, in order, by

$$
(-8a+2b)/4,\qquad (7a-4b+c)/4,\qquad(-12a+8b-4c+d)/8 .
$$

On the centered error box of side length $2\cdot3/38$, enumerating the $16$ sign patterns gives a positive semidefinite $K$ at every vertex. The center matrix is positive definite. By affinity and convexity every perturbation at radius strictly below $3/38$ retains positive definiteness. The boundary change $(1,-1,1,-1)3/38$ yields $(m_0,m_1,m_2)=(20/19,-5/19,5/76)$. A single-size model with cosine $-1/4$, jump rate $64/95$ and Brownian variance $3/19$ realizes all four readings at this boundary point. This supplies a matching attainable upper bound. The error boxes first meet at half the maximum coordinate distance and contain the midpoint of the reading vectors at that radius.

`MODEL / CERT` If the instrument erases labels, match the readings before taking the midpoint. Classical RH [@thm-ou-ch03-imported-rh] places the zeros on the critical line. Use the first two positive ordinates $\gamma_1,\gamma_2$ and set $k=\gamma_2/\gamma_1$ and $F=1+k$. On the same normalized displacement $X$ in a shot, probe $X-h$ and $X+h$ with a common phase origin. At each offset use its displacement $x$ to compute the three Fejér scores $(1+\cos(2\pi f x))/2$ at $f=1,k,F$, then sort them and erase the frequency labels. Keep both triples and erase the offset signs. The record distance $D$ is the smaller of the maximum coordinate differences under the two pairings. In this distance the smallest error budget per preparation allowing a shared report is still $D/2$, attained by taking the coordinatewise midpoint after matching. [Prime-power calibration of the first two ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

Set $a=1/(1+k+k^2)$ and $b=ka$. Prepare $X=\pm a$ or $X=\pm b$ with equal probabilities for the signs. Each preparation gives a deterministic record, since negating $X$ only swaps the triples. At zero offset the records agree by cosine reflection, using $Fa+kb=a+Fb=1$ and $ka=b$. Take $h=10^{-4}$ and put $m=\pi(1+k)\sin(2\pi b)$. At the original radii $D-mh$ lies in $(4.84,4.85)h^2$. Change the radii to $a+h/6$ and $b+kh/6-7h^2/4$, respectively, and $D-mh$ lies in $(-4.79,-4.76)h^2$. At error budget $mh/2$ per preparation the original reports are disjoint, and the shifted preparations can give the same report. [Interval calculation of the matching distance](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7334027790)

That shared report also allows two different coefficients in the Fejér upper bound. Set $p=2\pi/\gamma_1$ and smooth the same preparation by choosing an independent fair offset $\pm h$. For radius $r$ the half-exponential moment of the displacement in logarithmic time is $\cosh(pr/2)\cosh(ph/2)$, strictly increasing for positive $r$. Multiplying this moment by the first Li mass gives the leading coefficient in the upper bound at sufficiently large log centers. [Exponential-moment calibration](#ou-fejer-exponential-clock-stability)

`ARGUED` Returning to the symmetric Lévy clock, four calibrated readings also constrain the range of jump sizes. Given a proposed range, can a Brownian component account for the rest of the signal? Within the half-period above, map each nonzero jump size to $y=\cos(tx)$ and write the proposed cosine interval as $[l,u]\subseteq[-1,1]$. Divide the weighted measure $(1-y)^2\nu(dx)$ by its total mass $m_0>0$. Its mean and variance are $a=m_1/m_0$ and $s^2=m_2/m_0-a^2$. Consider $s^2>0$, which requires $l<a<u$. Set

$$
q=a+\frac{s^2}{a-l},\qquad p=\frac{q-a}{q-l},\qquad J=\frac{p}{1-l}+\frac{1-p}{1-q}.
$$

Check $q\le u$ and $q<1$ before evaluating $J$. Jumps in the proposed interval and a nonnegative Brownian variance reproduce all four readings exactly when both conditions hold and $m_0J\le-\ell_1$. The largest admissible Brownian variance is then $2(-\ell_1-m_0J)/t^2$.

To see the bound, let $Y$ have the normalized weighted law. Taking expectations in $(Y-l)(u-Y)\ge0$ gives $q\le u$. Even if $u=1$, every nonzero jump in the specified half-period has $Y<1$, and positive variance gives $\mathbb E[(Y-l)(1-Y)]>0$, so $q<1$. Assigning weights $p$ and $1-p$ to $l$ and $q$ reproduces the given mean and variance. For $f(y)=1/(1-y)$, let the quadratic $H$ agree with $f$ at $l$ and match its value and derivative at $q$. Putting the terms over a common denominator gives

$$
f(y)-H(y)=\frac{(y-l)(y-q)^2}{(1-l)(1-q)^2(1-y)}\ge0,\qquad l\le y<1 .
$$

All distributions with these two moments have the same $\mathbb E H(Y)$. Consequently $\mathbb E f(Y)\ge J$, with equality for the two-point law above. At the lowest frequency, $-\ell_1=bt^2/2+m_0\mathbb E f(Y)$. To attain the bound, divide each weighted mass at $y$ by $(1-y)^2$, split the resulting rate evenly between the two jump directions, and add the computed Brownian variance. Starting from $\ell_1$, the differences $d_0,d_1,d_2$ determine $\ell_2,\ell_3,\ell_4$ in turn, so the construction reproduces every reading.

In the preceding $t=1$ example, $a=-2/5$ and $s^2=9/100$. Taking $l=-1/2$ gives $q=1/2$ and $m_0J=1=-\ell_1$. Equality in the remainder forces support on those two nodes, both of which carry positive weight. Thus any clock reproducing all four readings has an essential supremum of absolute jump sizes of at least $2\pi/3$. The original two-size clock attains it. Over the full half-period, setting $l=-1$ gives $q=-1/4$, $p=1/5$, and $m_0J=37/40$. The maximum Brownian variance for the same observations is $3/20$. Both bounds use readings corrected for instrument response and assume a symmetric Lévy clock.

`ARGUED` Two routes pass the four frequency checks even if the checks are repeated at every split. Keep the frequency scale $t=1$. Call the clock attaining the lower bound on maximum jump angle $A$ and the clock attaining the upper bound on Brownian variance $B$. Per unit of geometric time, $A$ has symmetric total jump rate $1/2$ at each cosine value $1/2,-1/2$ and zero Brownian variance. For $B$ the symmetric total rates at $-1,-1/4$ are $1/16,16/25$, respectively, and the Brownian variance is $3/20$. The recurrence $\cos((k+1)x)=2\cos x\cos(kx)-\cos((k-1)x)$ gives the unit-time log characteristic values

$$
(\ell_1,\ell_2,\ell_3,\ell_4,\ell_5,\ell_6)_A=(-1,-3/2,-1,-3/2,-1,0),\qquad
(\ell_1,\ell_2,\ell_3,\ell_4,\ell_5,\ell_6)_B=(-1,-3/2,-1,-3/2,-13/4,-27/8).
$$

Let the direct route use $A$ for geometric time $T>0$. A second route concatenates two legs with independent increments, spending a total time $r\in[0,T]$ under $B$ and the remaining time under $A$. On any subinterval, the log readings add in proportion to the duration spent under each clock. The four separate frequency means therefore agree on every subinterval. For the full displacement $S$, the sixth harmonic gives the exact timing signal $\phi(6)=\mathbb E\cos(6S)=e^{-27r/8}$, since every jump angle of $A$ is an integer multiple of $\pi/3$. Thus $r=-(8/27)\log\phi(6)$. This measures accumulated time. Independent real increments have the same convolution in either order.

An instrument restricted to the original frequencies can take two conditionally independent binary readings $Y_2,Y_4\in\{-1,1\}$ on the same displacement endpoint, with respective conditional means $\cos(2S)$ and $\cos(4S)$. The cosine product identity gives $\phi(6)=2\mathbb E(Y_2Y_4)-\phi(2)$, which also identifies $r$. With separately redrawn endpoints the product mean is just $\phi(2)\phi(4)$. Identifying the times of two orthogonal legs with these independent real increments calls for a test of the actual preparation and shared-endpoint measurement.

`ARGUED` The choice of two frequencies on one endpoint changes the cost of detecting a very short second leg. Fix $T>0$ and independently repeat the route preparation. Take two conditionally independent third-harmonic readings on the same endpoint $S$. Each returns a sign with conditional mean $\cos(3S)$. The probability of opposite signs is

$$
p_r=\mathbb E[(1-\cos^2(3S))/2]=(1-e^{-27r/8})/4.
$$

The direct route always gives matching signs because it has $S\in(\pi/3)\mathbb Z$. A single mismatch detects the concatenated route. In $n$ independent records the false-positive probability is zero and the miss probability is exactly $(1-p_r)^n$. At $r=0$ the two routes coincide and every finite record count gives zero probability of detecting a mismatch. For $r>0$ and $0<\epsilon<1$, the minimum number of records for this test to bring the miss probability down to $\epsilon$ is $\lceil\log(\epsilon)/\log(1-p_r)\rceil$. As $r\downarrow0$, its ratio to $32\log(1/\epsilon)/(27r)$ tends to one.

The shared-endpoint second and fourth harmonics also recover $r$, but distinguishing the routes at fixed error probabilities in the same short-time limit takes more records. Set $z=e^{-3T/2}$. In the order $(++,+-,-+,--)$, the four probabilities under the direct route are $(3+5z,1-z,1-z,3-3z)/8$, all strictly positive. The concatenated route changes every cell probability by the same absolute amount $\delta=(1-e^{-27r/8})/8$. Write $P_0,P_r$ for the two single-record laws and set $D=\sum_j(P_r(j)-P_0(j))^2/P_0(j)=\delta^2\sum_j1/P_0(j)$. Independence and Cauchy–Schwarz bound the total variation for $n$ records by $\tfrac12\sqrt{(1+D)^n-1}$. Keeping both error probabilities at most $1/4$ requires total variation of at least $1/2$. Hence $n\ge\log 2/\log(1+D)$, of order $r^{-2}$. Conversely, threshold the observed frequency of two positive signs halfway between its predictions. The binomial variance bound gives a sufficient record count of the same order. With calibrated readings independent conditional on the endpoint, the direct route assigns zero probability to opposite signs at the third harmonic. A threshold can also save records when the event has positive probability on both routes. For two waist routes, a folded phase under random tetrahedral mountings gives separated click probabilities. Independent shots let a binomial likelihood ratio distinguish the routes from the click count. [Tetrahedral mountings and the phase threshold](appendix-g-fixed-clock-shutters.md#ou-tetrahedral-folded-phase-clicks)

In the tetrahedral threshold experiment, $W$ is centered Gaussian jitter with variance $v$ fixed within each route. Each route retains at least $17/20$ of the 198th harmonic. With the intervals for the first two positive ordinates this gives $v<0.0361$. If the same $W$ also perturbs the logarithmic coordinate of the prime remainder under a separate coupling, its exponential moment is $\mathbb E e^{W/2}=e^{v/8}$. By the RH Fejér bound in C.10.1, for any fixed $0<c<1/48$ and all sufficiently large $L$, uniformly over these variances, $\mathbb E U(e^{L+W})\le M e^{L/2+v/8}-cL^2$ (here $M$ is the first Li mass). Testing the actual remainder requires its own variance calibration because uncertainty in the variance changes the exponential envelope.

`MODEL` A second shared-displacement example allows unknown complex gains in the readout channels. Use the classical RH theorem [@thm-ou-ch03-imported-rh] and the first two positive ordinates $\gamma_1,\gamma_2$, enclosed within $10^{-6}$ of $14.134725$ and $21.022040$. Each completed arc adds an independent centered Gaussian displacement, and waiting adds zero. The direct and broken routes add one and two increments, respectively. Their arrival times, proper times, and squared axial memory shares can still agree. [Octant transport](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-octant-orthogonal-routes) · [Speed schedules with equal proper times](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-proper-time-spacetime-routes)

Normalize this section's prime-power measure at $\beta=8$ and take its log position $X$ independent of the clock displacement $W$. On each record $Y=X+W$, first form $(e^{i\gamma_2Y})^{39}(e^{-i\gamma_1Y})^{58}=e^{ifY}$ with $f=39\gamma_2-58\gamma_1$, then average. Use weights $1$ and $e^{sY}$ for the two rows, normalize each row by its total weight, and read both quadratures at $\pm f$. Divide each cell by the complex prime reference for its tilt. In the resulting table $Q(u,\pm f)$, the cross ratio $Q(s,f)Q(0,-f)/[Q(s,-f)Q(0,f)]$ cancels every nonzero complex row and column gain.

`ARGUED / CERT` Set $s=1/(312f)$ and take variance $440$ per arc. Tilting the Gaussian displacement of total variance $V$ shifts its mean to $Vs$, so the cross-ratio phase is $2Vsf$. Before gains, the cell moduli are about $0.634$ on the direct route and $0.402$ on the broken route. Their cross-ratio phases differ by $880/312\approx2.8205$ radians.

The same design allows variance in $[430,450]$ per arc and independent symmetric compound-Poisson increments with jump magnitudes at most $1$ and total intensity at most $100$ per arc. Each route can fit each carrier within $0.000139$ of its ordinate. Form $f$ from those carriers and use its readback $\widehat f$ with $|\widehat f-f|\le10^{-5}$ and $|s-1/(312\widehat f)|\le10^{-6}$. If the gain product in every direct-route cell has modulus at least $m>0$, the two sets of reports are still disjoint at absolute complex error at most $0.0909m$ per cell, measured after normalization and prime-reference removal. [Error bound and reproduction](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7316124881)

## C.10.5 Identifying native jump angles and transport axes {#ou-window-native-transport}

`ARGUED` Suppose the jumps are restricted to principal angles of the [one-sided Hurwitz units generated by the bilateral gate words](ch03-s04-poisson-preparations-and-clock-readouts.md) of §38.18. What do the first four readings then say about the transport axis? For each native left multiplication, record its principal angle from the identity, give it an independent fair sign, and add the signed angles along the route. An independent scalar Brownian displacement may also contribute. The real parts of $\{\pm1,\pm i,\pm j,\pm k\}$ and $(\pm1\pm i\pm j\pm k)/2$ give the possible nonzero-angle cosine values $-1,-1/2,0,1/2$. Identity gates contribute zero to this reading.

For the four readings of the example, the weighted masses in that order and the corresponding Brownian variance are precisely

$$
(w_{-1},w_{-1/2},w_0,w_{1/2})=(x,9/8-3x,3x,1/8-x),\qquad b=x,\qquad 0\le x\le1/8 .
$$

Indeed, the kernel of the three moment constraints on these four nodes is spanned by $(1,-3,3,-1)$. The third difference kills every quadratic, and the first three columns have a nonzero Vandermonde determinant. Starting with the masses of clock $A$, nonnegativity gives the displayed interval. Substitution in $-\ell_1=b/2+\sum_y w_y/(1-y)$ gives $b=x$. Dividing by the respective $(1-y)^2$ yields the actual rates $(x/4,1/2-4x/3,3x,1/2-4x)$. The sharp cap on Brownian variance for these one-sided native angles is therefore $1/8$. At unit time the fifth and sixth harmonics give $\ell_5=-1-12x$ and $\ell_6=-24x$. Either reading identifies the free parameter.

If all noncentral jump spinors must also share an axis, only $x=0$ survives. Whenever $x>0$, both cosine values $0$ and $-1/2$ have positive rates. The former requires a pure imaginary coordinate unit with a coordinate axis. In the latter case the three imaginary components are all $\pm1/2$, giving a body diagonal of the cube. The axes cannot coincide. At $x=0$ two spinors and their inverses on the same body diagonal realize $\pi/3$ and $2\pi/3$. This uniquely determines the scalar clock law. The four frequencies still admit different choices of body diagonal. For gates with changing axes, the ordered spinor product requires its own reading. Summing principal angles records only the angle of each step.

`ARGUED` Does scalar clock $A$ actually use a common gate axis? An order-swap experiment tests this. Let each jump angle have cosine $\pm1/2$ and allow any of the four unoriented body diagonals as a spinor axis. Draw two independent gates $P,Q$. Starting from the identity spinor, replay the same recorded gate words in both orders, giving $PQ$ and $QP$. Compare the endpoints with the [signed AXIOM-Ω reading](ch03-s04-s10-spinor-clocks-and-native-gate-readouts.md) $\kappa_\Omega(PQ,QP)=(1+\langle PQ,QP\rangle)/2$. The value is one for a common axis and exactly $1/2$ for distinct axes. Indeed,

$$
\|PQ-QP\|^2=4\|\operatorname{Im}P\times\operatorname{Im}Q\|^2 .
$$

Both imaginary parts have length $\sqrt3/2$, and the absolute cosine between different body diagonals is $1/3$. Thus distinct axes give squared chord distance $2$. If the draws share an axis distribution $(p_j)_{j=1}^4$, then $2(1-\mathbb E\kappa_\Omega)=1-\sum_jp_j^2$. This vanishes exactly for a common axis and reaches its maximum $3/4$ for uniformly distributed axes. The swap requires replay of the same pair. If both gates are independently redrawn from the same full spinor distribution, the pair is exchangeable and the two orders have identical unconditional endpoint distributions.

The same quantity can be read in the short-time limit when only whole segments can be exchanged. Take unit total jump rate and two durations $u,v>0$, with independent Poisson increments and independent, identically distributed jump marks. Let $P,Q$ be the products within the two segments, keeping the original order inside each, and put $D=1-\sum_jp_j^2$. The probability of exactly one jump in each is $uv e^{-(u+v)}$. A segment with no jumps gives zero swap deficit. Since $0\le1-\kappa_\Omega\le1$,

$$
0\le\mathbb E(1-\kappa_\Omega)-Duv e^{-(u+v)}/2
\le(1-e^{-u})(1-e^{-v})-uv e^{-(u+v)} .
$$

Consequently $2\mathbb E(1-\kappa_\Omega)/(uv)\to D$ as $u,v$ each tend to zero. With all four scalar prime-channel readings held fixed, this ordered transport measurement can still distinguish common-axis and varying-axis preparations.

`ARGUED` For scalar clock law $A$, Hopf readings at one fixed duration can recover the probability of each axis. Take unit jump rate and suppose that, conditional on the axis and angle, the physical preparation applies a spinor and its inverse with equal probabilities. Use three orthogonal imaginary units as inputs. Their mean Hopf directions at the same duration $h>0$ give the three columns of a matrix $R_h$. Choose unit representatives $u_j$ for the four body diagonals and put $M=\sum_jp_j u_ju_j^{\mathsf T}$. The principal spinor angles $\pi/3$ and $2\pi/3$ both give a spatial rotation with cosine $-1/2$. Averaging the rotation matrices of a spinor and its inverse cancels the sine term. For axis $u_j$ the result is $-I/2+3u_ju_j^{\mathsf T}/2$. Composing independent jumps and summing over the Poisson count yields

$$
R_h=\exp[3h(M-I)/2],\qquad
M=I+\frac{2}{3h}\log R_h,\qquad
p_j=\frac{9u_j^{\mathsf T}Mu_j-1}{8}.
$$

Here $R_h$ is positive definite, so the real symmetric matrix logarithm is defined. The last formula uses the squared inner product $1/9$ between different body diagonals. Thus the mean directions in a calibrated frame identify the individual axes and give a cross-check on the swap experiment, $1-\sum_jp_j^2=9(1-\operatorname{tr}(M^2))/8$. Uniform axis probabilities give $R_h=e^{-h}I$. For a single axis the mean direction along it retains unit length.

The two matrices $R_h,\widetilde R_h$ of any two admissible models have smallest eigenvalues at least $e^{-3h/2}$. In the resolvent integral for the difference of their logarithms, $R_h-\widetilde R_h$ occurs between two inverse matrices. Their operator norms contribute a factor bounded by $\int_0^\infty(e^{-3h/2}+s)^{-2}\,ds=e^{3h/2}$. Each axis probability therefore differs by at most $3e^{3h/2}\|R_h-\widetilde R_h\|_{\rm op}/(4h)$. The duration minimizing this error bound is $h=2/3$ in units of the reciprocal total jump rate.

`ARGUED` If the physical gate may favor either orientation, does one observation duration still identify transport? Keep unit jump rate and principal angles $\theta\in\{\pi/3,2\pi/3\}$. Fix a unit representative $u$ on each axis, and write $\sigma\in\{-1,1\}$ for the orientation of a gate. Put $d=\mathbb E[\sigma\sin(2\theta)u]$ and let $[d]_\times z=d\times z$. Averaging a single-jump rotation matrix and subtracting the identity gives the generator of mean Hopf directions,

$$
K=3(M-I)/2+[d]_\times,\qquad R_h=e^{hK},\qquad \|d\|\le\sqrt3/2 .
$$

For any complex unit eigenvector, the symmetric part of $K$ contributes a real scalar, and the skew part has operator norm $\|d\|$. Thus for $0<h<2\pi/\sqrt3$ every eigenvalue of $hK$ has imaginary part in $(-\pi,\pi)$. [Uniqueness of the principal matrix logarithm](https://nhigham.com/2020/11/17/what-is-the-matrix-logarithm/) gives $K=\log(R_h)/h$. Its symmetric and skew parts recover the four axis probabilities and the mean orientation vector.

This single-duration bound is sharp for the full generator. Given any $h\ge2\pi/\sqrt3$, take $d=\pm(\pi/h)u$ on a single body diagonal. Adjusting the orientation probabilities separately at the two principal angles realizes either value with identical principal-angle jump rates and the same independently signed scalar records. On the plane perpendicular to the axis both generators contract by $e^{-3h/2}$ and rotate by $\pi$ and $-\pi$, respectively. They have the same mean direction matrix at that duration.

Exact matrices at two known durations $h_1,h_2$ can remove the ambiguity. For an irrational duration ratio, two candidate generators that agree in their exponentials at both times also agree at every integer combination of the times. Matrix exponentials are invertible, and exponentials of the same generator commute. These times are dense, so continuity gives equality of the exponential curves everywhere. Their derivatives at zero then identify the generator. For $h_1=mg,\ h_2=ng$ with coprime positive integers $m,n$, Bézout's identity recovers $R_g$. This design identifies every admissible generator exactly when $g<2\pi/\sqrt3$. The quantity recovered is the generator of mean directions. Distinct mark probabilities within an axis and angle can give the same mean orientation vector.

`ARGUED` Which details of a jump gate are lost in its mean direction? In the unit-rate preparation above, a jump applies a half-integer Hurwitz unit $q=(a,s_1,s_2,s_3)/2$. The four coordinates are signs $\pm1$ with arbitrary joint law and equal mass on the two real-part levels. Retain the accumulated ordered spinor $Q_h$ and the cumulative displacement $S_h$ from the same trial. Each scalar increment is the principal spinor angle with an independent fair sign, so $2\cos S=a$ for a single jump. The calibrated prime displacement channel supplies both unweighted means and joint means weighted by $\cos S_h$. For $I\subseteq\{1,2,3\}$ put $F_I(Q)=\prod_{j\in I}2\langle Q,e_j\rangle$, where the $e_j$ are the three imaginary coordinate units and the empty product is one. Define

$$
G_{b,I}(h)=\mathbb E[(1+2b\cos S_h)F_I(Q_h)/2],\qquad
m_{b,I}=G_{b,I}(0)+G'_{b,I}(0+),\qquad b=\pm1 .
$$

Given the endpoint, use each reference $e_j$ once in conditionally independent signed linear measurements. The product of the outcomes times $2^{|I|}$ is unbiased for $F_I$. In a duration $h$ the probabilities of zero and one jump are $e^{-h}$ and $he^{-h}$, respectively, and the probability of additional jumps is $O(h^2)$. The integrand is bounded, so $m_{b,I}$ is exactly the single-jump expectation of $\mathbf1_{a=b}\prod_{j\in I}s_j$. For any three target signs $z_j$, expanding the indicator of their match gives

$$
\Pr(a=b,s=z)=\frac18\sum_{I\subseteq\{1,2,3\}}m_{b,I}\prod_{j\in I}z_j .
$$

Thus at most three signed linear spinor measurements per endpoint suffice in this design. Two can fail even with exact data at every duration. Conditional on $a=1$, use the two laws $(1+\eta s_1s_2s_3)/8$ and $(1-\eta s_1s_2s_3)/8$, with $0<\eta<1$. Use the same gate law on the other real-part level. The two conditional laws agree on every sign monomial of degree at most two. Given the jump count, the principal angles and the scalar signs, the ordered spinor product is linear in each jump gate separately. For any specified history of at most two signed linear measurements on the same endpoint, its conditional probability has degree at most two in each gate. Choosing the next reference from preceding outcomes preserves the degree bound. Integrating over the independent gates in turn gives the same joint law of scalar displacement and signed outcomes for both models. Recovery with three uses the short-time slopes, signed endpoints and a common record for the spinor and prime channels.

`ARGUED` A single observation duration also suffices to recover the full gate law without estimating a short-time slope. Keep the independently signed principal-angle displacement and at most three signed linear measurements sharing each endpoint. Let $L_q$ denote the real matrix for left multiplication by $q$. Take $V_d(q)=L_q^{\otimes d}$ for $0\le d\le3$, with $V_0=1$. Every entry is a signed coordinate monomial of degree $d$ in the endpoint, so its mean is available from products of coordinate-reference measurements. At two calibrated prime frequencies measure

$$
B_{k,d}(h)=\mathbb E[\cos(kS_h)V_d(Q_h)],\qquad k=1,2 .
$$

Write $C_{k,d}=\mathbb E[\cos(k\theta)V_d(q)]$ for the single-jump matrix. Conditional on the gates, the independent displacement signs make the mean complex phase a product of single-jump cosines. The tensor representation respects gate multiplication in order. Averaging the independent products over the jump count gives $B_{k,d}(h)=\exp[h(C_{k,d}-I)]$. At the first frequency the two principal angles have weights $1/2,-1/2$. At the second both have weight $-1/2$. With $N_{b,d}=\mathbb E[\mathbf1_{a=b}V_d(q)]$, these equations give

$$
N_{+,d}=C_{1,d}-C_{2,d},\qquad N_{-,d}=-C_{1,d}-C_{2,d}.
$$

For $0<h<4\pi/\sqrt3$ the principal matrix logarithm gives each $C_{k,d}=I+\log B_{k,d}(h)/h$. To check the range, the eigenvalues of $L_q$ are $e^{\pm i\theta}$. Thus $V_d(q)$ is orthogonal with eigenphases $(d-2j)\theta$, $0\le j\le d$. For the native angles the absolute sine of each phase is at most $\sqrt3/2$. The single-jump weights at both frequencies have absolute value $1/2$, so the skew part of $C_{k,d}$ has norm at most $\sqrt3/4$. After multiplication by $h$ the eigenvalue imaginary parts lie in the open strip of the principal logarithm. Finally, applying $N_{b,d}$ to $1^{\otimes d}$ gives the coordinates of $q^{\otimes d}$ weighted by the real-part level. These include every sign moment used in the preceding inversion. The stated duration range is sufficient for exact data.

There is a simple limit on how small the single-jump weights can be. For an arbitrary real frequency $\xi$, put $z=\cos(\xi\pi/3)$. The other weight is $2z^2-1$. If $|z|<1/2$, then $|2z^2-1|>1/2$. Hence the larger of the two absolute weights at any frequency is at least $1/2$. Both selected frequencies attain this minimum while supplying linearly independent pairs of weights.

`ARGUED` Can an observer restricted to Hopf directions identify a signed jump gate? Keep the scalar principal-angle record and half-integer jump model. Each directional measurement returns a binary sign whose conditional mean is a chosen matrix entry $R_{ij}(q)=e_i\cdot(qe_j\bar q)$. At a duration $0<h<4\pi/\sqrt3$, at most two conditionally independent directional measurements on each endpoint, paired with the two prime frequencies above, recover all jump probabilities.

Use $R(q)^{\otimes d}$ in place of the left-multiplication tensors, with $0\le d\le2$. The eigenphases of the direction representation are $0,\pm2\theta$, and tensor phases are sums of these. For the native angles the absolute sine of every such phase is again at most $\sqrt3/2$. The same two frequencies and principal logarithms therefore recover the unnormalized means of single entries and products of two entries on each real-part level. At one jump, direct quaternion expansion gives

$$
R_{32}-R_{23}=a s_1,\qquad R_{32}+R_{23}=s_2s_3,\qquad
(R_{32}-R_{23})(R_{32}+R_{23})=a s_1s_2s_3 .
$$

Cycling the imaginary coordinates supplies all three individual signs and all three pair products. The scalar channel has resolved the level label $a$. The last product supplies the triple parity, giving all eight probabilities on each level by the preceding inversion. In particular, although $R(q)=R(-q)$, the two gates have opposite real-part signs at a single jump. Two directional measurements are also necessary in the worst case. The opposite parity perturbations above agree on every quadratic spinor-coordinate moment conditional on the real-part level, hence on every single binary direction reading. Conditioning on the jump count and scalar increments and integrating gate by gate extends the equality to arbitrary durations. The count here is per binary directional measurement.

## C.10.6 The Fejér bound and displacement variance conditional on return {#ou-window-return-variance}

`ARGUED` Applying the frozen Fejér criterion to classical RH gives an inequality that also applies to these spinor records. Use the unit-rate clock above and give each principal angle $\theta_j$ an independent fair displacement sign. Let $E$ be any positive-probability event determined by the physical gates, such as a return of the endpoint spinor to the identity. Conditional on the gates and on $E$, the displacement is still symmetric. For every $0<c<1/48$, one threshold for sufficiently large $L$ works for all durations $h>0$ and all such events,

$$
\mathbb E[U(e^{L+S_h})\mid E]\le
M e^{L/2}\mathbb E\!\left[\left.\prod_j\cosh(\theta_j/2)\right|E\right]
-c\!\left(L^2+\tfrac12\mathbb E\!\left[\left.\sum_j\theta_j^2\right|E\right]\right).
$$

Starting with the [frozen Fejér gap in this chapter](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-fejer-gap), take $c<c'<1/48$ and use the preceding global envelope $U(e^y)\le M e^{y/2}-c'(y_+)^2+C$. Conditional on the gates, the exponential moment is the stated product of hyperbolic cosines and the displacement variance is the sum of squared angles. Pairing the signs bounds the mean squared positive part below by $L^2$ plus half this variance. Condition first on the gate sequence and then average over $E$. The constant $C$ is absorbed uniformly by $(c'-c)L^2$. Bounded angles and a Poisson count ensure integrability at each fixed duration.

Two endpoint selections give different windows in this arithmetic bound. Write $p(q)$ for the single-jump mark probabilities and $\theta(q)$ for the principal angle. As $h\downarrow0$, the conditional sum of squares in the variance term on return to $Q_h=1$ is

$$
\mathbb E\!\left[\left.\sum_j\theta_j^2\right|Q_h=1\right]
=h^2\sum_q p(q)p(q^{-1})\theta(q)^2+O(h^3).
$$

A single half-integer gate cannot return. With exactly two jumps the second must invert the first, and the return probability has constant term one. Three or more jumps contribute $O(h^3)$ to the sum of squares because every angle is bounded. Conditional on $Q_h\ne1$, a single jump dominates as $h\downarrow0$. The two principal angles have equal mass, so the conditional sum of squares tends to $5\pi^2/18$. The reconstructed gate law supplies the inverse-pair coefficient. This comparison concerns the observable window correction in the RH bound. The difference of the actual prime remainders in the two subsamples requires a separate estimate.

`ARGUED` With the same scalar prime displacement clock, the variance correction on return can start at quadratic or cubic order. For each angle $\theta$ and body diagonal $j$, let $w_{\theta j}$ be the total jump probability on the inverse pair and $d_{\theta j}$ the difference between its two orientation probabilities. The quadratic coefficient above is

$$
C_2=\tfrac12\sum_{\theta,j}\theta^2(w_{\theta j}^2-d_{\theta j}^2),\qquad
0\le C_2\le 5\pi^2/72 .
$$

The mass of each angle level is $1/2$, so the sum of $w_{\theta j}^2$ within it is at most $1/4$. Concentrating each level on one axis with the two orientations equally probable attains the upper bound. The lower bound is attained exactly when each inverse pair has at most one orientation of positive mass.

When $C_2=0$, three jumps already guarantee a return contribution. In this case the real-part level with principal angle $2\pi/3$ has at most four positive-mass gates, each of which cubes to the identity. Let $C_3$ be the coefficient of $h^3$ in the conditional sum of squares on return. Counting only paths that draw the same gate on all three jumps gives

$$
C_3\ge \tfrac12(2\pi/3)^2\sum_{\theta(q)=2\pi/3}p(q)^3
\ge \pi^2/576 .
$$

The last inequality uses the level mass $1/2$ and convexity of the cube. There are finitely many three-jump paths, and paths with more jumps contribute $O(h^4)$ to the sum of squares. The return probability is $1+O(h)$. Hence for $C_2=0$ the conditional sum of squares is $C_3h^3+O(h^4)$, whereas for $C_2>0$ the leading term is $C_2h^2$. Both orders occur. Fixing one orientation per occupied inverse pair realizes the cubic case. This difference in gate sequences enters the preceding Fejér bound through the conditional window variance.

`CERT` The cubic lower bound $\pi^2/576$ is attainable. Use the following doubled integer quaternions, dividing by $2$ before applying a gate,

$$
(-1,-1,1,1),\quad(-1,-1,1,-1),\quad(-1,-1,-1,1),\quad(-1,1,1,1),\quad(1,-1,-1,1).
$$

Use each of the first four gates with probability $1/8$ and the last with probability $1/2$. Number the gates from $1$ to $5$ in the displayed order. None of the $25$ ordered pairs multiplies to the identity. Among the $125$ ordered triples, precisely $(j,j,j)$ with $1\le j\le4$ return. To check, multiply the listed integer quaternions and compare the products to $(4,0,0,0)$ for pairs and $(8,0,0,0)$ for triples. Hence $C_2=0$ and $C_3=4(1/8)^3(2\pi/3)^2/2=\pi^2/576$. The example preserves the scalar prime displacement clock with equal mass on the two principal angles.

## C.10.7 Reversed gate words and three return observations {#ou-window-reversed-words}

`CERT` A returning three-gate word and its reversal can have exactly the same scalar displacement and different transport endpoints. Use the half-integer Hurwitz gates and keep each displacement sign attached to its gate. A returning pair consists of a gate and its inverse, so the reversed pair also returns. Three gates suffice. Take the doubled coordinates $2P=(1,1,1,1)$, $2Q=(-1,1,-1,1)$ and $2R=(-1,-1,1,1)$. Quaternion multiplication gives $PQR=1$ and $RQP=i$, with AXIOM-Ω endpoint reading $1/2$. The three real displacements have the same sum in either order on every replay. Reversal permutes the gates while applying each in its original direction.

Draw the three gates independently and uniformly from the $16$ half-integer units and retain the records with $PQR=1$. Exactly $128$ of all $4096$ triples are retained. Write $B$ for records returning in both orders and $F$ for records returning only in the forward order. There are $32$ records in $B$ and $96$ in $F$. In $F$ each of the six reverse endpoints $\pm i,\pm j,\pm k$ occurs $16$ times. Count the gates of principal angle $2\pi/3$ in each record. In $B$, $24$ triples contain one and $8$ contain three. In $F$, $24$ contain none and $72$ contain two. The count compares the integer triple product with $(8,0,0,0)$ and then sorts by the reverse product and the three real-part signs.

Draw independent fair displacement signs for the gates, let $S$ be their sum of signed principal angles, and write $u=\cos(\xi\pi/3)$ and $v=\cos(2\xi\pi/3)$. The conditional characteristic functions differ by

$$
\mathbb E[\cos(\xi S)\mid B]-\mathbb E[\cos(\xi S)\mid F]
=(3u^2v+v^3-u^3-3uv^2)/4=(v-u)^3/4 .
$$

Both second moments are $5\pi^2/6$ and the fourth moments also agree. Since $v-u=-\pi^2\xi^2/6+O(\xi^4)$, the first difference occurs at the sixth moment, where $B$ exceeds $F$ by $5\pi^6/6$. At unit frequency the difference of the calibrated conditional displacement readings is $-1/4$. In the frozen Fejér bound the two quadratic corrections agree, while the exponential moment factors differ by $(\cosh(\pi/3)-\cosh(\pi/6))^3/4$. The conditional readings select records using the forward and reverse endpoints of the same gate triple.

`CERT` The $64$ bilateral instructions of §38.18 distinguish three observers' return tests directly. Draw each instruction $H_{\alpha,\beta}(z)=u_\alpha z\bar u_\beta$ independently and uniformly, with $u_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$. Select three-instruction words whose forward action fixes **every input**, then replay those same instructions in reverse order. Within this selection the reverse word acts as the identity on every input with probability $1/10$. Its signed output on input $1$ returns with probability $1/4$. Its Hopf direction $zi\bar z$ on that input returns with probability $3/5$.

Enumerate the $8^3$ trigram triples on each side. There are $8$ triples with forward product $-1$, all with reverse product $-1$. The $24$ triples with forward product $1$ have reverse products distributed uniformly over $\{\pm i,\pm j,\pm k\}$, with $4$ occurrences each. The full forward action is the identity when its two products are both $1$ or both $-1$, giving $24^2+8^2=640$ words. All $64$ double-negative words reverse to the identity action. Among the remaining $576$, the two reverse factors are independent uniform pure imaginary units. The output on the identity input equals $1$ with probability $1/6$, equals $-1$ with probability $1/6$, and equals each pure imaginary unit with probability $1/9$. Exactly $\pm1,\pm i$ preserve the measured Hopf direction, giving the three stated fractions.

For example, in the book's left-to-right execution order the addresses $(2,273,4290)$ act as the identity on every input, while their reversal sends $1$ to $-1$. A scalar clock gives an exact comparison. Suppose each native instruction contributes its left trigram's principal angle with an independent fair sign. Every scalar increment is then $\pm\pi/3$. In every nonempty selection above determined by the gate words, the sum $S$ of the three increments has $\mathbb E\cos(\xi S)=\cos^3(\xi\pi/3)$. The entire scalar prime smoothing window agrees in this preparation, while the transport return fractions can be measured for each specified observer.

`ARGUED` One fixed input tests whether the reversal of any of the $640$ words still acts as the identity on all inputs. Prepare $z=(1+i+j)/\sqrt3$ and use the same $z$ as the AXIOM-Ω reference. The identity action gives score one. Every other reversal acts by $g(z)=Lz\bar R$, and the two factors $L,R$ range independently over the signed imaginary coordinate units. Let $O_z$ be the spatial rotation matrix of $v\mapsto zv\bar z$. Then $\langle g(z),z\rangle=L\cdot O_zR$. The largest score for a nonidentity action is consequently $(1+\max_{ij}|(O_z)_{ij}|)/2$. The proposed $z$ gives

$$
O_z=\tfrac13
\begin{pmatrix}1&2&2\\2&1&-2\\-2&2&-1\end{pmatrix}.
$$

Every nonidentity action scores at most $5/6$, with equality attained. The smallest gap from the identity score is $1/6$, corresponding to minimum endpoint chord distance $\sqrt{2/3}$. If the candidate readings each have absolute error at most $\eta$, their intervals are disjoint for $\eta<1/12$ and can touch at equality.

This gap is optimal over all unit inputs for a single reference equal to the input. In fact any real $3\times3$ orthogonal matrix $O$ satisfies $\max_{ij}|O_{ij}|\ge2/3$. Suppose all entries had absolute value less than $2/3$. The row norms ensure that every entry is nonzero. In the inner product of two rows one term must have the opposite sign from the other two. Drop that column and take the absolute coordinates of the two remaining planar vectors. Each length exceeds $\sqrt5/3$, and after normalization each coordinate is less than $2/\sqrt5$. Both direction angles lie strictly between $\arctan(1/2)$ and $\arctan 2$. Their inner product before normalization therefore exceeds $(5/9)(4/5)=4/9$, where $4/5$ is the cosine of the difference between the endpoint angles. The dropped term has absolute value less than $4/9$, contradicting orthogonality. All signed axis pairs occur in the reversal sample. With the input itself as reference, the gap between the identity score and the nearest nonidentity score is therefore at most $1/6$. The displayed input attains this bound.

`ARGUED` If the reversed action varies between preparations, how can binary readings recover the mass $p$ of the global identity? Allow several input settings under one unknown gate law. Each trial uses one AXIOM-Ω binary measurement referenced to the input, with positive probability $\kappa_\Omega(z,gz)$. For input $z_k$, let $s_k=2\mathbb E\kappa_\Omega(z_k,gz_k)-1$ be the mean signed reading. For imaginary coordinate axes $i,j$, pair the two opposite nonidentity actions. Write $D_{ij}$ for their mass difference, taking $L=e_i,R=e_j$ as the positive action. Then

$$
s_k=p+\sum_{i,j} D_{ij}(O_{z_k})_{ij}.
$$

Use the four inputs $1,i,j,k$ equally often, with settings independent of the gate. This gives $p=(s_1+s_2+s_3+s_4)/4$ because the four diagonal rotation matrices sum to zero. On pooled records the probability of a positive result is $(1+p)/2$. In the uniform return sample above it is exactly $11/20$.

Four inputs are also the minimum for identifying $p$ from the separate single-binary means under an arbitrary unknown gate law. Give the identity and all $18$ nonidentity actions positive mass. Then $p$ and the nine $D_{ij}$ can vary independently in an open neighborhood. Pair totals can compensate for a change in $p$, while pair differences vary separately. Consequently the linear observations identify $p$ exactly when real weights $w_k$ exist with $\sum_k w_k=1$ and $\sum_k w_k O_{z_k}=0$. Otherwise a sufficiently small perturbation in their kernel preserves every mean and changes $p$.

Set $H=\sum_k w_k z_kz_k^{\mathsf T}$, viewing spinors as real four-dimensional columns. The conditions on the weights are equivalent to $H=I/4$. Indeed $\operatorname{tr}H=1$, and the vanishing means of the three rotation diagonals give equal coordinate-square means of $1/4$. Sums and differences of the paired off-diagonal entries give zero means for all six spinor-coordinate cross products. The rank of $H$ thus requires at least four inputs even for signed weights. With exactly four inputs the column matrix $Z$ is invertible, and $Z\operatorname{diag}(w)Z^{\mathsf T}=I/4$ forces each weight to be positive. Scaling each column by $2\sqrt{w_k}$ yields an orthogonal matrix. The unit inputs were therefore mutually orthogonal with weights $1/4$. This result assumes one binary measurement per trial and a common gate law across the settings.

Multiplying the output of a complete word by an independent fair sign leaves every ray reading unchanged. How much of this difference can a signed readout retain? Fix the word length $k\ge1$ and use the real parts of distinct prime phases to choose the six signs of each instruction. By the frozen [classical Riemann hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis), every actual zero supplies $p^{\rho-1/2}=e^{i\gamma\log p}$. With distinct primes across all letters, Landau's fixed-frequency formula and Weyl's criterion give the independent uniform address law in the positive-zero limit with multiplicity. The one-sided Hurwitz product has probability difference $\operatorname{Re}(u)[2^{-k}+c_r(-1/4)^k]/3$ between spinors $u$ and $-u$, where $c_r=2$ on the quaternion subgroup $Q_8$ and $c_r=-1$ on the other two cycle cosets. In each nonzero coset the imaginary parts of the four trigrams sum to zero. Thus a single averaging step scales the real part by $1/2$ and the real part times $c_r$ by $-1/4$. Multiplying the left and right sign differences gives total variation $[5\,2^{-k}-2(-1/4)^k]^2/18$ between the native word and the randomized-sign preparation on signed transformations.

`CERT` One signed inner product retains this total variation. Normalize $q=(0,2,2,3)$ to a unit input $X$ and read $\langle X,LX\bar R\rangle$. When both real parts are nonzero, choose positive-real-part lifts on each side. The resulting set of readings is separated from its negative by at least $1/34$. A transformation with a zero real part on either side has zero probability difference between the preparations. Deciding between the two reading sets therefore preserves the full statistical difference. For the affine fidelity $(1+\langle X,LX\bar R\rangle)/2$, an instrument using the same conditional error law for the same scalar under both preparations still separates the two sets of signed mass at error radius strictly below $1/136$. The squared norm $17$ is minimal among primitive integer inputs attaining the stated total variation at every word length. [One-sided recurrence, finite reading sets and the minimum-norm enumeration](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312994690)

How much sign information reaches a detector that only flashes or stays dark? Given the signed inner product $t$, the detector flashes with probability $(1+t)/2$. Fix the native word and its final sign, then measure independent copies. Write $D_m$ for the total variation distance between the click-count distributions of the two preparations on $m$ copies. Put $a=4^{-k}$. Every unit input gives $D_1=D_2=a/2$ and $D_3=D_4=(5a-a^2)/8$. With two copies, exactly one click has the same probability in both preparations. The third copy brings the third moment of the signed inner product into play. For a single instruction, two measurements of that instruction give $1/8$. Drawing the instruction and sign afresh each time gives $9/64$.

For the input of squared norm $17$ above, more copies of the same word bring $D_m$ closer to the total variation $D_\infty$ of the full scalar reading. Every finite sample loses some information because two click rates with opposite mass differences both assign positive probability to every count. The hardest rates to distinguish are $26/68$ and $27/68$, together with their simultaneous complements. Their binomial tails determine the rate of approach. At fixed $k$ one has $\lim_{m\to\infty}-m^{-1}\log(D_\infty-D_m)\approx0.00011367658614$. [Click moments, native gate enumeration, and interval evaluation of the binomial tail rate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313225036)

For a word of length one, the fifth copy begins to resolve the input orientation. Write conjugation by the input quaternion as a three-dimensional rotation $O$. Total variation after five measurements increases strictly with $\sum_{ij}O_{ij}^4$ and reaches $331/2048$ exactly when the rotation permutes the three coordinate axes up to sign. The coordinate input $X=1$ attains this value. The integer input of squared norm $17$ trails from five through sixteen measurements. At seventeen it reaches about $0.19052019$, exceeding the coordinate input's limit of $3/16$ even for a direct scalar reading. It stays ahead as the number of copies increases. [Fifth moment and exact counts at the crossover](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313343317)

`ARGUED` The three-instruction experiment's observer dependence persists for long words. Draw $n$ independent uniform native bilateral instructions and condition on the forward action being the identity on every input. As $n\to\infty$, the conditional probabilities of a global return, a signed endpoint return on input $1$, and a return of its Hopf direction under reversal tend, respectively, to

$$
1/32,\qquad 1/8,\qquad 1/2 .
$$

In each nonempty selection the scalar displacements from independent fair signs on the left trigrams still have exact characteristic function $\cos^n(\xi\pi/3)$.

It suffices to track two spinors on one side. At step $n$ write $F_n=u_n\cdots u_1$ for the forward product and $R_n=u_1\cdots u_n$ for the reverse product. The pair $(F_n,R_n^{-1})$ is updated by left multiplication by $(u,u^{-1})$. Let $H$ be the Hurwitz unit group and $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. In the abelian quotient $H/Q_8$ the two coordinates lie in inverse cosets, confining the states to a subgroup of at most $24\cdot8=192$ pairs.

`CERT` Start at the identity pair. At each step extend each state by the eight possible updates and add their path counts. The $8^4$ paths of exactly four steps reach all $192$ pairs, with at least $15$ paths to each. The four-step law consequently contains the uniform subgroup law with weight $192\cdot15/8^4=45/64$. Further left multiplication preserves the uniform law, so the total variation distance to it after $n$ steps is at most $(19/64)^{\lfloor n/4\rfloor}$.

In the limit the one-sided forward product is uniform on $H$. Conditional on either specified central sign for this product, the reverse product is uniform on $Q_8$. Independence of the two sides makes the forward global return probability tend to $2/24^2=1/288$, so conditioning on this event preserves convergence. The two reverse factors are then independent uniform elements of $Q_8$. They equal the same central sign with probability $2/8^2$, and they coincide with probability $1/8$. Their quotient is uniform on $Q_8$, four elements of which fix direction $i$. These facts give the three limits above.

`CERT` The signed endpoint and Hopf observers approach their long-word limits at rate $4^{-n}$. Write their conditional return probabilities as $P_S(n),P_H(n)$. Along even $n$, the quantities $4^n(P_S(n)-1/8)$ and $4^n(P_H(n)-1/2)$ tend to $71/2,26$, respectively. Along odd $n$ their limits are $10,8$.

The one-sided $192$-state recurrence gives these coefficients. Let $v_n$ be the vector of path counts on all states and $T$ the integer matrix for one extension. Computing the first seven vectors verifies $p(T)v_0=0$ in each coordinate, where

$$
p(X)=X(X-8)(X-4)(X+4)(X-2)(X+2).
$$

Multiplication by $T^n$ gives the identity at every step. The roots are distinct. After normalization by the factor $8$ per step, the leading one-sided correction is of order $t=2^{-n}$, with remainder $O(t^2)$. For each specified central sign $s$, let $a_s,b_s,c_s$ be the joint probabilities that the forward product equals $s$ and that the reverse product equals $1,-1,i$, respectively. Each of the six pure units has the same joint probability $c_s$ because cube rotations permute the trigrams and act transitively on those six units. Set $w_s=192(a_s,b_s,c_s)$. Solving for the root coefficients from the initial six vectors gives the following limits of $(w_s-(1,1,1))/t$, with $s=1$ followed by $s=-1$ in each row.

$$
\begin{array}{c|rrr|rrr}
n\ \mathrm{even}&68&4&-4&4&4&-4\\
n\ \mathrm{odd}&-10&-10&6&-10&22&-10
\end{array}
$$

Put $U_s=a_s+b_s+6c_s$. The conditioning denominator is $\sum_s U_s^2$. The numerator for the signed endpoint is $\sum_s(a_s^2+b_s^2+6c_s^2)$. The Hopf numerator is $\sum_s[(a_s+b_s+2c_s)^2+(4c_s)^2]$, grouping the quaternion subgroup fixing direction $i$ and its other coset. Subtracting $1/8$ of the denominator from the endpoint numerator gives a sum of squared deviations of the eight probabilities from their within-level mean. Subtracting $1/2$ of the denominator from the Hopf numerator gives $\sum_s(a_s+b_s-2c_s)^2/2$. Thus the linear corrections vanish for both observers. Substituting the table yields the stated limits.

## C.10.8 Reversal contrast and bandwidth on the zero spectrum {#ou-window-zero-spectrum-reversal}

`ARGUED` Can paired zeros distinguish the $B,F$ classes of the uniform three-gate half-integer experiment when their ordinary variances agree? Draw a spectral label independently of the word and use the ordinates $\pm\gamma$ of a conjugate pair on the critical line to read $\cos(\gamma S)$. Multiplying the ordinate by the displacement sets the phase scale for this experiment. From the preceding characteristic functions, putting $x=\cos(\pi\gamma/3)$ gives the $B$ minus $F$ contrast

$$
D(\gamma)=(2x^2-x-1)^3/4 .
$$

The first positive ordinate $\gamma_1$ satisfies $14.134<\gamma_1<14.135$. [Odlyzko's table of zeros](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1)

Thus $2<\gamma_1-12<3$, giving $-1<x<-1/2$ on this scale. The factorization $2x^2-x-1=(2x+1)(x-1)$ gives $d=D(\gamma_1)>0$. A reading tagged with the first pair therefore distinguishes the two conditional windows.

If the label is erased and only the total weight $w$ of the first pair is known, suppose the remaining positive spectral weights are carried by unknown real frequencies. A sufficient condition for a strictly positive pooled contrast is

$$
w>\frac{729}{729+2048d}.
$$

Indeed $-9/8\le2x^2-x-1\le2$, with the lower bound attained at $x=1/4$. The mean contrast on the unknown part is therefore at least $-729/2048$, while the first pair contributes $wd$. In the model allowing any real frequencies at the remaining weights, this threshold is sharp. Choosing $\cos(\pi\gamma/3)=1/4$ gives exact cancellation at equality. Restricting the remaining support to actual zeros retains sufficiency. Evaluating their actual contribution requires the corresponding ordinates and weights.

`CERT` With the zero labels erased, averaging over the full spectrum can preserve the three-gate reversal contrast or reverse its sign. Use the [positive Poisson spectral weights of this chapter](ch03-s04-poisson-preparations-and-clock-readouts.md) with half-width $a=1/2$ and real center $u$. Let $\Delta(u)$ be the mean of the preceding $D(\gamma)$ over all signed ordinates. With a common gate law and phase calibration the enclosures are

$$
0.2419<\Delta(0)<0.5170,\qquad
1.9292<\Delta(21)<1.9324,\qquad
-0.2104<\Delta(25)<-0.2072 .
$$

The enclosures include all unlisted zeros. Set $K(y)=a/(a^2+y^2)$ and $Z(u)=\operatorname{Re}(\xi'/\xi)(1/2+a+iu)$, counting zero multiplicities. On the first $128$ positive ordinates, put $w_j=(K(u-\gamma_j)+K(u+\gamma_j))/Z(u)$, $A=\sum_jw_jD(\gamma_j)$ and $r=1-\sum_jw_j$. The global bounds on the preceding cubic give $A-729r/2048\le\Delta(u)\le A+2r$. At $u=0$ use $Z(0)=1+\gamma_{\rm E}/2-\log(4\pi)/2$. At the other two centers use the logarithmic derivative of the completed $\xi$ function. Interval evaluation of the zeros, kernel weights and remainder gives respectively $0.11670<r<0.11671$, $0.00131<r<0.00132$ and $0.00130<r<0.00131$.

The contrast $D$ is bounded. For centers in any compact interval the Poisson kernel is dominated by a constant times $1/(1+\gamma^2)$, so $\Delta$ is continuous. At least one center in $21<u<25$ therefore gives identical pooled readings for the two conditional windows. Keeping the spectral labels at that center permits the positive first-pair contrast of the preceding passage to distinguish them. The spectral center varies while the gate selections and native jump angles stay fixed.

`CERT` One of these cancellation centers can be calibrated in isolation. Keep $a=1/2$ and put $H(u)=Z(u)\Delta(u)$. Throughout $24\le u\le24+1/8$,

$$
-0.276<H'(u)<-0.228 .
$$

Moreover $H(24.08)>0$ and $H(24.11)<0$. Hence exactly one center $u_*$ in the stated interval gives $\Delta(u_*)=0$, with $24.08<u_*<24.11$. Since $Z(u_*)>0$, this is also a simple zero of the normalized reading. For any center in that interval, if a measured unnormalized contrast $\widehat H$ satisfies $|\widehat H-H(u)|\le\epsilon$, then $|u-u_*|\le(|\widehat H|+\epsilon)/0.228$.

The derivative check includes every omitted zero. Beyond the first $128$ pairs we have $|\gamma|>283$, so $|u-\gamma|>258$ at the selected centers and $|\partial_u K(u-\gamma)|\le2K(u-\gamma)/258$. Subtracting the listed mass from the full normalizer at the left endpoint bounds the unnormalized omitted mass there by $0.00272$. Integrating the logarithmic slope bound keeps that mass below $0.00272\exp[(2/258)/8]<0.00273$ throughout the interval. Since $|D|\le2$, the total omitted contribution to $H'$ has magnitude less than $0.000043$. These estimates also give a summable uniform bound for termwise differentiation. Divide the interval into $32$ equal parts and sum the interval derivatives of the listed kernels on each. All these sums lie in $(-0.2751,-0.2288)$. Adding the omitted derivative gives the stated slope enclosure. The two signs that bracket the root follow from the full-spectrum remainder calculation above.

`ARGUED` Does the negative contrast at center $25$ persist if the phase gain is reduced continuously? Replace the phase of each label by $h\gamma S$ and let $\Delta_u(h)$ be the conditional contrast at fixed center $u$ and width $a>0$, using the full Poisson zero spectrum. Put $A=a/Z_a(u)$. As $h\to0$,

$$
\Delta_u(h)=\frac{A\pi}{32}\log\!\left(\frac{65536}{28125}\right)|h|
+O\!\left(h^2\log^2(1/|h|)\right).
$$

The linear coefficient is positive. At any fixed nonzero label, $D(h\gamma)=-\pi^6(h\gamma)^6/864+O((h\gamma)^8)$. Thus averaging any fixed finite set of nonzero labels with fixed positive weights gives a negative contrast for sufficiently small $h>0$. The full spectrum changes the observed sign in the small-phase limit.

To compute the coefficient, set $t=\pi h/3$ and expand $\mathbb E[(\cos(2t\gamma)-\cos(t\gamma))^3]/4$ as $\sum_{k=0}^6 b_k\mathbb E\cos(kt\gamma)$, where

$$
16(b_0,b_1,b_2,b_3,b_4,b_5,b_6)=(3,-9,9,-4,3,-3,1).
$$

The coefficients satisfy $\sum b_k=0$ and $\sum kb_k=0$. Substituting the chapter's [short-delay expansion for paired zeros](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) cancels both the $|t|\log(1/|t|)$ term and the constant term proportional to $k$. The leading remainder is $(A/2)|t|\sum_{k=1}^6kb_k\log k$, where the sum equals $(3/16)\log(65536/28125)$. The finitely many harmonic remainders all have the stated error order. Boundedness of the label contrasts gives continuity of the full-spectrum reading in the gain. For $a=1/2,u=25$ the preceding enclosure gives $\Delta_{25}(1)<0$, while the contrast is positive at sufficiently small positive gain. At least one gain $0<h<1$ therefore gives equal readings for the two return classes.

`ARGUED` At phase step $t=\pi h/3$, accept only zero labels $|\gamma|\le H$ and renormalize their mass. Put $L=\log(1/t)$. When $tH/L\to c>0$, the threshold for a positive small-gain three-gate reversal contrast is $c_*=2/[\pi\log(65536/28125)]$. The contrast is eventually negative for fixed $c<c_*$ and positive for fixed $c>c_*$. It remains negative at $tH=c_*L$. Adding $c_*\eta\log L$ makes the contrast positive for $\eta>1$. At $\eta=1$, the remaining constant offset and the phase at the band edge can decide the sign. [Derivation of the rejected tail and its edge phase](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail)

### How many Fejér apertures distinguish a two-pair replacement? {#ou-fejer-two-pair-tail-mass}

`ARGUED` Use the critical-line theorem [@thm-ou-ch03-imported-rh] and take the squared Cayley phases $e^{\pm i\theta_\gamma}$ of each actual conjugate pair, where $\theta_\gamma=4\arctan(1/(2\gamma))$. Give the pair total first-Li weight $p_\gamma=m_\gamma/[\lambda_1(\gamma^2+1/4)]$, with analytic multiplicity $m_\gamma$. Keep every term at $\gamma\le T$ and replace the tail by at most two arbitrary conjugate phase pairs with nonnegative weights. Every reading is a weighted sum of $F_{jN}$ on the same replacement, where $F_n(\theta)=|n^{-1}\sum_{l=0}^{n-1}e^{il\theta}|^2$. Let $E_k$ be the infimum, over replacements, of the largest absolute discrepancy among the first $k$ readings. One instrument supplies the exact tail mass $B=\sum_{\gamma>T}p_\gamma$ before windowing. The other allows this mass to vary. [First-Li weights](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations) · [Comparison with two height windows](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Put $x=\sin^2(N\theta/2)$ and place mass $p_\gamma F_N(\theta_\gamma)$ at each tail coordinate $x_\gamma=\sin^2(N\theta_\gamma/2)$ to obtain $\mu$. The geometric sum gives $F_{jN}=F_N P_j(x)$, with $P_j(x)=F_j(2\arcsin\sqrt{x})$ a polynomial of degree $j-1$. Four apertures thus determine the moments of degrees zero through three, which two-node Gaussian quadrature matches exactly. The fourth moment it misses is the minimum squared norm of a monic quadratic,

$$
D_{\rm tail}=\min_{a,b\in\mathbb R}\int (x^2-ax+b)^2\,d\mu(x).
$$

Put $q=\sin^2(N\theta_T/2)$, where $\theta_T=4\arctan(1/(2T))$. As $N\to\infty$ and $T/N\to\infty$, we have $q\sim N^2/T^2$. Partial summation with the Riemann–von Mangoldt count in §3.2 gives a limit of $1/(2j+1)$ for the $j$th moment of $\mu$ divided by $Bq^j$. These are the moments of the square of a uniform variable on $[0,1]$. The limiting monic orthogonal quadratic is $y^2-6y/7+3/35$, so $D_{\rm tail}\sim (64/11025)Bq^4$.

A two-node replacement with maximum error $O(D_{\rm tail})$ must reproduce the limiting mass and moments through degree three. If one scaled node $x/q$ escaped to infinity, the bounded third moment would force that node's contribution through degree two to vanish. A single remaining node cannot give the positive limiting variance. Both scaled nodes are therefore bounded and both carry a positive fraction of the mass in the limit. With fixed raw mass, $\sum_i u_i(1-F_N(\phi_i))=O(Bq)$ also forces both phases onto the near-zero inverse branch of $x$, where $u_i,\phi_i$ are the replacement pair masses and phases. Indeed, each $F_N(\phi_i)$ must approach one. For $|\phi_i|\le\pi$, the sine quotient first bounds $N|\phi_i|$, and its rescaled limit then forces $N\phi_i\to0$. On this branch the factor

$$
R_N(x)=\frac{N^2\sin^2(\arcsin(\sqrt{x})/N)}{x}
$$

recovers raw from windowed weights, with the continuous value at zero. The fourth-moment discrepancy is asymptotic to $D_{\rm tail}$. The mass equation requires it to cancel against the discrepancies of lower degree in the Taylor expansion of $R_N$.

Let $e$ be the vector of original readings minus replacement readings and write $D=D_{\rm tail}$. With four apertures, the mass constraint yields $a\cdot e=-(128/1575)D+o(D)$, where $a=(8/5,-4/5,8/35,-1/35)$. With five, set $w=(105/128,-15/8,405/256,-5/8,25/256)$ and $g=(5/3,-20/21,5/14,-5/63,1/126)$. Then $w\cdot e=D+o(D)$, and fixed mass also gives $g\cdot e=o(D)$. Since $\|w\|_1=5$ and $\|w-(63/128)g\|_1=447/128$, the sharp limits are

$$
\begin{aligned}
&E_4/D\longrightarrow 128/4185,\qquad E_5/D\longrightarrow 128/447 &&\text{(fixed mass)},\\
&E_4=0,\qquad E_5/D\longrightarrow 1/5 &&\text{(free mass)}.
\end{aligned}
$$

The attaining limits of $e/D$ are $(128/4185)(-1,1,-1,1)$ for four apertures with fixed mass, $(128/447)(-88/105,-1,1,-1,1)$ for five with fixed mass, and $(1,-1,1,-1,1)/5$ for five with free mass. For attainability, adjust the moments of degrees zero through three using an error vector that saturates the dual bound and apply two-node Gaussian quadrature. Its scaled nodes and weights converge to the two interior nodes and positive weights of the limiting quadrature. For fixed mass, rescale the raw weights to correct the remaining $o(D)$ mass discrepancy, which changes each reading by only $o(D)$. With free mass, exact agreement on the first four apertures holds for sufficiently large $N,T/N$. [Asymptotic argument and exact rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268330082)

If each spectrum's report on each reading can incur an independently chosen additive error of absolute value at most $0.12D$, the error intervals overlap in every coordinate precisely when the largest clean discrepancy is at most $0.24D$. For sufficiently large $N,T/N$, five apertures separate the spectra with exact tail mass and permit a common report with free mass. An exact finite example shows how apertures alone can conceal a difference in mass. Take $N=2$ and the conjugate pairs generated by $(3+4i)/5$ and $(-3+4i)/5$, with respective total masses $1/4$ and $1$. Both phases give $x=\sin^2\theta=16/25$ and both windowed masses $u F_2$ are $1/5$. Hence every $F_{2j}$ reading agrees exactly. [Exact calculation for the synthetic phases](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7268330082)

## C.10.9 Retention and transport of zero labels {#ou-window-label-transport}

`ARGUED` A cancellation at $u_*$ still permits a detectable reading if the same label can be retained across two comparisons. In each comparison independently prepare the two conditional windows $B,F$ and subtract their binary phase readings. At a given label $\gamma$ this difference has conditional mean $D(h\gamma)$. Make the two comparisons independent conditional on the same label. The mean product is then $J_u(h)=\mathbb E[D(h\gamma)^2]$. With independently redrawn labels its mean is $\Delta_u(h)^2$. The shared-label experiment can redraw the gate words for each comparison.

`CERT` For $a=1/2,h=1$ throughout $24.08\le u\le24.11$, one has $J_u(1)>0.45$, including at the exact cancellation center where $\Delta_{u_*}(1)=0$. At the midpoint $u_0=24.095$, the first $128$ zero pairs alone contribute more than $0.4783$ with full-spectrum normalization, and all omitted terms are nonnegative. Each unnormalized Poisson kernel satisfies $|\partial_u\log K|\le1/a=2$. Its sum $Z$ obeys the same logarithmic slope bound. Hence each label's normalized weight across this interval is at least its midpoint weight times $e^{-4(0.015)}$, giving the claimed lower bound.

`ARGUED` At small gain this shared-label comparison has its own observable scale. Put $t=\pi h/3$ and expand $(\cos(2x)-\cos x)^6/16$ as $\sum_{k=0}^{12}q_k\cos(kx)$. The coefficients sum to zero and satisfy $\sum kq_k=-15/64$. The latter identity follows by squaring the earlier cubic cosine expansion and collecting the sum and difference frequencies. The same full-spectrum short-delay expansion gives $J_u(h)=\frac{15A}{128}|t|\log(1/|t|)+O(|t|)$. Sharing the label retains a first-order term with a logarithm, whereas separately drawn labels give the square of the mean contrast. The same question about spectral preparation arises when a label can be retained either with its original sign or with its sign reversed over two orthogonal-arc comparisons. [Matched-delay packet readout](appendix-g-octant-path-clock-readouts.md#ou-octant-matched-delay-packet-readout) An instrument can also reuse a different quantity, the raw reading at the common left endpoint of several delay windows.

**Fejér windows with a shared left reading (`MODEL / ARGUED / CERT`).** The critical-line theorem [@thm-ou-ch03-imported-rh] gives real part $1/2$ for every nontrivial zero. Write $K(t)=\sum_{\gamma>0}2m_\gamma\cos(\gamma t)/(1/4+\gamma^2)$, where $m_\gamma$ is the multiplicity and $M=K(0)$. Give each signed ordinate probability $m_\gamma/[M(1/4+\gamma^2)]$. In a calibrated oriented frame start from the unit Hopf direction $(R,0,Z)$ with $R>0$. Given a signed ordinate $\pm\gamma$, both routes turn around the second axis through that ordinate times $t+hV_1$. The second route then turns around the third axis through the same ordinate times $hV'_1$. The shutter $V_1$ has probabilities $1/4,1/2,1/4$ at $-1/2,0,1/2$, and $V'_1$ is an independent copy conditional on the ordinate. Put $V_2=V_1+V'_1$. Pairing the signs with equal weight gives the full-spectrum mean of the signed transverse sum $x+y$ as $A_j(t)=R\,\mathbb E K(t+hV_j)/M$. At the same delay the third coordinate agrees trial by trial under the paired preparation. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

Set $b=9/8$. Each route has one fixed unknown normalized lag $\ell\in[-2,2]$. For half-width $uh$, average the readings at the left endpoint $t=h(\ell-b)$ and right endpoint $t+2uh$, then subtract $\cosh(uh/2)$ times the midpoint reading. Use the half-widths $9h/8,2h,9h/20,h/16$ and reuse the same left reading in all four windows. Let each distinct raw error range freely over $[-\tau,\tau]$. For the difference vector $a$ obtained by subtracting route one from route two, let $d_h$ be the minimum of the following quantity when their lags vary independently, with $C_i=\cosh(u_i h/2)$.

$$
\max\left\{\max_i\frac{|a_i|}{1+C_i},\ \max_{i<k}\frac{|a_i-a_k|}{1+C_i+C_k}\right\}.
$$

The shared left error must lie in every interval allowed by the individual windows. Pairwise intersection of these intervals gives the displayed expression and the exact guarantee $2\tau<d_h$. By the [full-spectrum cusp remainder bound](lean:D5/S3/Weil/Mertens/IntegratedExplicit/ActualKernelCusp.cusp_remainder_bound), dividing the reading differences by $Rh\log(1/h)/(2M)$ gives the limiting contrast of $\mathbb E[(u-|u+\ell-b+V_j|)_+]$ for route one minus the same quantity for route two. The first three limiting readings coincide at route lags $(121/80,67/40)$. With the fourth window included, exact arithmetic on $792$ rectangles between the tent breakpoints gives $2M d_h/[Rh\log(1/h)]\to1/1280$. The limiting problem has a unique minimizer at $(241/160,67/40)$, where every contrast is $1/640$. The error threshold concerns calibrated mean readings. Finite sampling requires its own measurement error bound. [Breakpoint calculation and finite-scale error bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7289993803)

For a reversible stationary clock, doubling the lag gives $R(2t)\ge R(t)^2$. An oriented three-label clock can give a negative difference, and two gains can recover its direction. In a finite experiment, a folded phase can distinguish the routes even with the gate labels and lag erased. [Clock orientation from two lags and two gains](appendix-a-meridian-clock-tomography.md#ou-lagged-clock-direction-and-erasure)

**What can a finite-band signed phase detector miss?** `MODEL / ARGUED` Take four equally weighted height groups with $16$ equally weighted synthetic phases $\phi_j=2\pi j/16$ in each. On the first two groups use $u=\cos(4\phi_j)$ and $v=\sin(4\phi_j)$, respectively. On the other two groups use $a=(-1)^j$ and $d=(-1)^j$, respectively. Extend each function by zero outside its group. At rate-one Poisson refreshes let the transition from $x$ to $y$ have probability $(1+K_\lambda(x,y))/64$, where $K_\lambda(x,y)=[u(x)v(y)-v(x)u(y)]/2+\lambda[a(x)d(y)-d(x)a(y)]$ and $0\le\lambda<1$. The row and column sums are one and the mean rate of actual label changes is $63/64$. Use the relative error density $(1+(2/3)\cos(4e))/(2\pi)$ independently of the labels and retain the signed phase difference. The alternating signs give zero sums against every retained Fourier mode, including the constant. The two terms of the kernel act on disjoint groups. Thus for any initial label, any number of refreshes and any lag, the noisy phase-difference law is independent of $\lambda$. The unfiltered law can change. From phase zero in the third group, the probability of seeing phase zero after two refreshes is $1/16$ for $\lambda=0$ and $975/16384$ for $\lambda=7/8$. Reversing the clock transposes the transition matrix and reflects the stationary difference law. Its fourth-sine mean has initial slopes $\pm1/192$ for the two directions before any independent sign flip.

The stationary jump entropy production counts each ordered flux $F_{xy}=(1+K_\lambda(x,y))/64^2$ times $\log(F_{xy}/F_{yx})$, with the labels even under time reversal. The last two groups contribute $(\lambda/8)\log((1+\lambda)/(1-\lambda))$, which grows without bound. For $\lambda=1-2^{-64}$ this increment exceeds $3$ nats per unit of clock time. A preparation with initial density $1+\delta a$ relative to the uniform law, $0<\delta\le1$, and a readout of $d$ at lag $s>0$ give a mean divided by $\delta$ of $e^{-s}\sin(s\lambda/4)/4$. Its initial slope at $\lambda=7/8$ is $7/128$. The extra probe reads a direction that the original instrument averages away.

For separately prepared clocks on the [equal-time waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport), traversed at a common constant subluminal speed in the static product spacetime, a common terminal planar rotation of the two readings cancels in the difference. Assigning different clock kernels to the routes requires separate preparations or a calibrated interaction. For actual positive zero ordinates, the [classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [sharp-cutoff Landau estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) allow the finite-band cancellation construction within separated height windows at phase $4\log(9/8)(\gamma-T)$ and Gaussian width $\sqrt T$. This is an existence argument at sufficiently large height. A thermodynamic interpretation requires local detailed balance and specified reservoirs. [Prepared clock derivation and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7377139794)

<a id="ou-window-masked-detuning-collisions"></a>

**Independent detunings with a three-phase mask (MODEL / ARGUED).** Compare the routes with azimuths $\phi=0,\pi/2$. For $0<a<1$, cut $[1,2]$ at $1+a$ into $I_1,I_2$. Use $W_I,Z_I,\theta_q,g_2,g_3$ from the labeled mixed readings. The four gates in a cell share the ordinate and $\psi=\phi+U$, with $U$ uniform on $0,2\pi/3,4\pi/3$ and averaged out. Here $X_q(s,\psi)=g_2(3\theta_q+\alpha+s+\psi)g_3(2\theta_q+s+\psi)$. Let $J_{jk}^I(t)$ be the within-label mean of $X_6(2\pi j/3+t,\psi)X_5(2\pi k/3+2t,\psi)$. Each route fits its own $\alpha$, $\kappa=\eta_6$ and $|\eta_5|\le1$, holding them fixed across both bands and all settings. The four equally weighted phase settings use a common phase reference and calibrated gain. [Band weights and the unmasked mixed readings](ch03-mixed-prime-power-windows.md#ou-fejer-haar-split-detunings)

With $\zeta_3=e^{2\pi i/3}$ and $t_n=n\pi/6$, take

$$
S_I=\frac1{36}\sum_{n=0}^{3}\sum_{j,k=0}^{2}J_{jk}^I(t_n)\zeta_3^{-2j-k}e^{-4it_n}.
$$

The mixed Fourier bin cancels additive row and column offsets in each setting. For the two pairs of gates, the grid selects harmonic sums $s\equiv2,\ t\equiv1\pmod3$, the mask retains $s+t\equiv0\pmod3$, and the phase settings select $s+2t\equiv4\pmod{12}$. The surviving tuples have no zero carrier. The only integral carrier comes from $(2,0,-2,3)$, at $\log2+\kappa/H$. Calibrate $V_I=-Z_I S_I/(CA_2H)$ using the known total weight and $C=1/(3456\pi^3)$, $A_2=\log2/(2\pi\sqrt2)$. In the finite-height ranges below, all the other carriers lie outside the smoothing resonance bands. The leading term is $e^{3i\phi}F_I(\kappa)$, where $F_I(\kappa)=\int_I e^{i\kappa x}\,dx$ is the band integral.

Let $B_*(a)$ be the smallest common bound $B$ for which the two azimuths share a leading report with independently fitted $|\kappa|\le B$. For irrational $a$, $B_*(a)=\infty$. For reduced $a=p/q$ with $4\mid q$, $B_*(a)=\pi q/2$. Otherwise it is $2\pi q/g$, where $g$ is the largest greatest common divisor with $12$ among members of $\{p,q-p\}$ divisible by $4$, or $1$ if there are none. If both components and their sum are nonzero, equality of the component ratios forces the detunings to differ by an integer multiple of $2\pi$. The ratio of the sums is then real and cannot offset the azimuth factor $-i$. Solving the remaining cases, where the sum vanishes, exactly one band vanishes, or both bands vanish, gives the stated thresholds. With shared detuning, only a common null gives a collision. [Derivation for the three degenerate cases](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290994554)

For $a=3/8$, $F_{I_1}(4\pi)=(-1+i)/(4\pi)$ and $F_{I_2}(4\pi)=-F_{I_1}(4\pi)$. At $-4\pi$ the other route gives the same two nonzero readings after multiplication by $-i$. For $a=3/10$, the first leading collision is the common null at $20\pi$. Using classical RH [@thm-ou-ch03-imported-rh] and the sharp-cutoff Landau estimate, the calibrated arithmetic error in each band is below $5\times10^{-13}$ at $H=2^{100}$ for $|\kappa|\le20\pi$. Allow an additional absolute error of at most $5\times10^{-13}$ in each real cell, separately, and propagate it through the mixed bin and its calibrated gain. The interval certificate gives a distance greater than $1/1000$ between the actual report sets for $|\kappa|\le8\pi$, measured by the maximum modulus of the two band differences. The same cell-error budget allows both azimuths to report the zero pair at $20\pi$. [Landau sum in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Finite-height and cell-error certificate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290994554)

## C.10.10 Measuring three-time memory across orthogonal arcs {#ou-window-three-time-memory}

`MODEL / ARGUED` First consider the memory window of a coherent spectral clock. Using the classical RH theorem, take a signed pair of zero ordinates $\pm\alpha$ and prepare the unit vector $x=(e_\alpha+e_{-\alpha})/\sqrt2$. On the orthogonal spectral basis let $U(t)e_\gamma=e^{it\gamma}e_\gamma$ and fix the projection $Py=x\langle x,y\rangle$. Read the unnormalized complex Gram matrix at the start and at time $t$. Since $Px=x$, projection changes only the terminal squared norm, with loss $\sin^2(\alpha t)$. Set $r=\pi/\alpha$. The Gram matrix is preserved at $2r,5r$. The identity $U(r)=U(5r)U(2r)^{-2}$ gives preservation at $r$ as well, while the held-out lag $h=r/3$ gives loss exactly $3/4$. [@thm-ou-ch03-imported-rh]

Use the actual equal-leg orthogonal route, whose normal-clock duration per leg is $\tau=\log(4777/4745)$. Both routes share the gain $h/\tau$ and, without shutters, the terminal state $U(2h)x$. The shutters leave the geometry and clock unchanged. Project at the endpoint of the direct arc, and at both the pivot and endpoint of the broken route, requiring both projections to succeed. Conditional on initial acceptance, the direct probability is $\cos^2(2\alpha h)=1/4$, and the joint folded probability is $\cos^4(\alpha h)=1/16$, a gap of $3/16$. [Actual equal-leg orthogonal route](appendix-a-actual-normal-frame-dynamics.md#ou-normal-mark-persistence)

`CERT` Use the calibration interval $\alpha\in(14.1347251417346,14.1347251417348)$ and command $r=0.22226061$. Allow absolute spectral timing errors of $10^{-6}$ at each probe and each folded leg, at most $2\cdot10^{-6}$ on the direct total, and absolute reporting errors of $10^{-3}$ on each route probability. The two probe losses are then below $2.1\cdot10^{-10}$ and the reported acceptance gap remains above $0.18544$. [Ordinate calibration](appendix-b-cm-arithmetic-tests.md) · [Projection calculation and rational error bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7322961909)

`ARGUED` Removing the height cap on preparations even permits loss exactly $1$ at $h$ with arbitrarily small losses at $6h,15h$. For fixed $h$, the Landau bound and zero-counting formula give density of $e^{i\gamma h}$ on the unit circle. Choose two actual zero pairs with the positive-ordinate phases approaching $1$ and $e^{2\pi i/3}$, whose cosines are $a>0>b$. Assign total preparation weights $-b/(a-b)$ and $a/(a-b)$ to the first and second pairs respectively, equally split between the signs. The projected amplitude at $h$ vanishes exactly, while all spectral phases at both probes approach $1$. For each tolerance the same channel is used at every setting, with no common upper height bound across tolerances. [Landau bound](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

`ARGUED` With the stochastic mark clocks, even when the two gains recover transition matrices at **every delay**, a three-time record can retain hidden memory. Index the three selected zero labels by $\mathbb Z/3$. The first clock assigns independent uniform labels to every site of a doubly infinite sequence. The second draws independent uniform $U,V$ for each block of three sites and writes $U,V,-U-V$ in that order. Different blocks are independent. Choose an independent uniform offset among the three possible block alignments to make the sequence stationary under shifts. Both clocks advance one site at Poisson times of rate $\lambda$, independently of the sequence, and read the current site.

Both clocks have two-time transition matrices $P_\tau=e^{-\lambda\tau}I+(1-e^{-\lambda\tau})\Pi$, with every entry of $\Pi$ equal to $1/3$. At the start, pivot and endpoint, use independent readings of the conditional character means for $\chi(j)=e^{2\pi i j/3}$ and take their product. For dimensionless leg durations $u=\lambda s,v=\lambda t$, the independent mark clock gives $e^{-(u+v)}$. The block clock adds $uv e^{-(u+v)}/3$, contributed by one jump per leg spanning a complete block. The excess peaks at $e^{-2}/3$ when $u=v=1$.

`ARGUED` In the right spherical triangle the direct angle $d$ and the leg lengths $a,b$ satisfy $\cos d=\cos a\cos b$. Under the clock $T(x)=-K\log\cos x$ with $w=\lambda T(d)$ fixed, equal legs maximize the excess at $w^2e^{-w}/12$. At fixed jump rate and shrinking $d$ its leading term is $\lambda^2K^2d^4/48$. Timing each leg at constant speed $v$ gives leading term $\lambda^2d^2/(6v^2)$.

`ARGUED` With dimensionless duration $m$ on each leg, ideal label observations need $\Theta(m^{-2})$ independent records for both testing errors at most $1/4$. Taking one randomly selected gain with fair-sign replacement at each time requires $\Theta(m^{-4})$ records. If the label can be retained for $r$ independent unit-gain sign readings per time, the least fixed depth that recovers the ideal record order is $\Theta(\log(1/m))$. [Three-label laws, the two instruments and the depth bounds](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-memory)

## C.10.11 Prime-power resonances and slope jumps {#ou-window-prime-slope-jumps}

`ARGUED` What does the three-gate reversal reading measure on the prime side? Use the centered Poisson zero spectrum of half-width $a>0$, with $A=a/Z_a(0)$. Before reading the gate phase, weight each record by $2[\cosh(aw)-\cos(w\gamma)]$ from the [prime-frequency filter](ch03-s04-s04-prime-frequency-clock-filters.md), where $w>0$. After averaging over zeros, the explicit formula assigns each harmonic $\cos(kt\gamma)$ a prime-power window of half-width $w$. Its shape is $W(x)=\sinh(a(w-|x|))/a$ for $|x|\le w$ and zero outside. Use the unconditioned weighted mean and evaluate the pole and gamma terms separately in the formula.

Fix any prime $p$ and first take $t=\log p$. Choose narrow windows so each positive-frequency window contains only its central power $p^k$, $1\le k\le6$, and the window at zero contains no prime power. It suffices that $w<\tfrac12\log(1+p^{-6})$, since adjacent integer logarithms are at least $\log(1+p^{-6})$ away from these centers. Put $z=p^{-1/2}$. Every selected power has $\Lambda(p^k)=\log p$, so the prime term in the gate contrast is exactly

$$
-AW(0)\log p\sum_{k=1}^{6} b_k z^k>0 .
$$

Multiplying the sum by $16/z$ gives $-9(1-z)-z^2(4-3z)-z^4(3-z)$, which is negative for $0<z<1$. Now take $t=(\log p)/6$. Unique factorization makes $p^{k/6}$ nonintegral for $1\le k<6$. The same $w$ can be decreased to exclude prime powers from all these windows. Only harmonic $6$ then retains $p$, giving prime term $-AW(0)(\log p)/(16\sqrt p)<0$. The same native gates have prime contributions of opposite signs at the two phase gains. Identifying that sign from the total instrument reading requires accounting for the corresponding pole and gamma backgrounds.

`ARGUED` A delay scan can expose the prime term in the slope of the **total reading**. With the same fixed narrow window and unconditioned mean, denote the total by $H(t)$ and its right derivative minus its left derivative by $[H']_{t_0}$. Near either resonance the windows of all nonconstant harmonics are separated from frequency zero. The pole term is smooth. Here the gamma background is a smooth density convolved with the compact window, so differentiation may act on the smooth density. The constant harmonic has zero delay derivative. These backgrounds therefore make equal contributions to the two one-sided slopes.

A prime power centered at $kt_0=\log n$ contributes a slope jump of $2A\cosh(aw)\,k b_k\Lambda(n)/\sqrt n$, since the central slope of $W$ changes from $+\cosh(aw)$ to $-\cosh(aw)$. With the windows strictly narrowed there are no coincident edge hits. Putting $z=p^{-1/2}$ gives

$$
[H']_{\log p}=2A\cosh(aw)\log p\sum_{k=1}^{6}k b_k z^k<0,\qquad
[H']_{(\log p)/6}=\tfrac34 A\cosh(aw)(\log p)z>0 .
$$

The first sign follows from $16\sum k b_k z^k/z=(1-z)^2(6z^3-3z^2-9)$. At either delay the jump is the limit $\lim_{\epsilon\downarrow0}[H(t_0+\epsilon)-2H(t_0)+H(t_0-\epsilon)]/\epsilon$. The same gate reading can therefore distinguish the response at a single prime from its entire family of powers. At finite resolution the smooth background still contributes to the difference.

`ARGUED` The two slope jumps associated with one prime give an observable that needs no absolute amplitude calibration. Use a common window width, spectral width and linear readout scale for both scans. Take the magnitude of the negative jump of the prime-power family divided by the positive jump of the isolated prime. This gives

$$
R(p)=\left|\frac{[H']_{\log p}}{[H']_{(\log p)/6}}\right|
=(1-z)^2\left(\tfrac32+\tfrac12 z^2-z^3\right),\qquad z=p^{-1/2}.
$$

The spectral normalizer, common gain and slope of the window at its tip all cancel. Even different differentiable additive backgrounds in the two scans leave the slope jumps unchanged. The derivative with respect to $z$ is $(1-z)[-3+z-5z^2(1-z)]<0$, so distinct primes have distinct ratios. When the two resonances are assigned to the same prime, the ratio gives an independent check of the assignment. At large $p$, $R(p)=3/2-3/\sqrt p+O(p^{-1})$, and the responses grow closer. Extending the same expression continuously to real $x>1$ gives $R(x+1)-R(x)\sim3/(2x^{3/2})$, the scale of amplitude-ratio resolution for neighboring integer parameters.

`ARGUED` How the three delays use a sampled zero changes the statistical cost of reading a slope jump. Suppose the instrument can retain the full label $\gamma$ and evaluate conditional means at that label. Fix either resonance $t_0>0$ above and choose a fixed isolating width $w$ with $w/t_0$ irrational. Put $C=\cosh(aw)$ and $G(\gamma)=2[C-\cos(w\gamma)]$. Evaluating the three settings $t_0-\epsilon,t_0,t_0+\epsilon$ on one record gives the unscaled second difference

$$
Y_\epsilon=-4G(\gamma)\sum_{k=1}^6 b_k\cos(kt_0\gamma)\sin^2(k\epsilon\gamma/2).
$$

Its mean is $\epsilon[H']_{t_0}+O(\epsilon^2)$ by one-sided smoothness of the windows and background. Under the full centered Poisson zero law its single-record variance satisfies

$$
\operatorname{Var}(Y_\epsilon)\sim
\frac{189}{32}A(C^2+1/2)\,\epsilon\log(1/\epsilon).
$$

To obtain the coefficient, restrict $y=\epsilon|\gamma|$ to a compact interval away from zero. Classical RH and Landau's formula bound the exponential sum $\sum_{0<\gamma\le T}e^{is\gamma}=O_s(T)$ for each fixed $s\ne0$, whereas the zero count has leading term $T\log T/(2\pi)$. After partial summation the leading squared reading averages $t_0\gamma,w\gamma$ uniformly on the two-dimensional torus. The irrational ratio eliminates every nonconstant mode. Counting both signs gives asymptotic weight $(A/\pi)\epsilon\log(1/\epsilon)\,dy/y^2$ in the scaled variable. The squared reading is bounded by a constant times $\min(y^4,1)$, so partial summation of the zero count makes both tails arbitrarily small on this scale. [Landau's formula and the zero count](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf)

The torus average gives $32(C^2+1/2)\sum b_k^2\sin^4(ky/2)$. Using $\int_0^\infty\sin^4(ky/2)\,dy/y^2=\pi k/8$ and $\sum k b_k^2=189/128$ gives the displayed coefficient, since the squared mean is lower order. For a specified prime, fixed window and fixed positive root-mean-square error tolerance, $O(\epsilon^{-1}\log(1/\epsilon))$ independent label records therefore suffice to estimate the jump. This cost assumes that each record retains one label for all three conditional readings.

`ARGUED` Which prime reading measures a departure from a right junction? Let $e$ be the inner product of the unit tangent directions from the junction to the two endpoints, with leg lengths $a_1,a_2\in(0,\pi/2)$. Use the clock $T(x)=-K\log\cos x$ with $K>0$. The spherical cosine law gives $\cos d=\cos a_1\cos a_2+\sin a_1\sin a_2\,e$, where $d$ is the direct arc. The sum of leg times minus the direct time is exactly $\delta=K\log(1+\tan a_1\tan a_2\,e)$ when $\cos d>0$.

On the same gate reading, add and subtract this delay from the resonance $t_0$ and subtract twice the reading at the reference. This protocol assumes the instrument can feed the path time difference into the frequency scan in a common unit of delay. Write $E_{t_0}=H(t_0+\delta)+H(t_0-\delta)-2H(t_0)$. For fixed legs as $e\to0$,

$$
E_{t_0}=[H']_{t_0}K\tan a_1\tan a_2\,|e|+O(e^2).
$$

At an exact right junction both resonance contrasts vanish. For sufficiently small nonzero misalignment the two departures have opposite signs and $|E_{\log p}/E_{(\log p)/6}|\to R(p)$. If both arms have length $b\downarrow0$ at fixed nonzero $e$, then $E_{t_0}=[H']_{t_0}K b^2|e|+O(b^4)$. Varying the prime at the same junction gives a cross-check: the slope ratio changes with the prime while the geometric factor is common. At leading order this symmetric reading determines the magnitude of the misalignment.

## C.10.12 Integer execution domains and timing gaps under gate fusion {#ou-window-integer-gate-fusion}

`ARGUED` When a program is replaced by a single gate with the same endpoint action, what can an observer distinguish along the route? Use the $64$ bilateral rotors of *Quantum Geometry* §38.18, labeled by the product of the primes assigned positive signs. Impose an operational condition: the input is $x\in\mathbb Z^4$ and all four coordinates must be integral after each prefix. This models an observer who stores integer records at each step. Integrality can be checked before normalization, while angles are measured on the sphere of common norm.

Which gates can a co-mounted click detector execute? Each of the eight Hurwitz trigrams acts by conjugation as a signed cyclic permutation of the three imaginary coordinates, with shift $+1$ or $-1$. If the shifts on the two sides of $q\mapsto lq\bar r$ agree, $l\bar r$ is a coordinate unit and $rq\bar r$ preserves the integer lattice. If the shifts differ, every gate-matrix entry is $\pm1/2$, so the output is integral exactly when the four input coordinates sum to an even integer. The sum has the same parity as the squared norm, which every gate preserves. Even squared norm therefore admits all $64$ gates at each step. Odd squared norm admits the $32$ gates whose shifts agree at that step.

Fix the common unit input and detector axis $n$. For a normalized register quaternion $q$, let $R(q)$ denote its conjugation on imaginary quaternions. The signed reading is $n^{\mathsf T}AR(q)B^{\mathsf T}n$, and the click probability is one plus this reading, divided by two. In this octant experiment the right net rotation $B=B_2B_1$ ranges over the twelve tetrahedral rotations. The left rotation is $A=BQ$, with $Q_y=\operatorname{diag}(-1,1,-1)$ or $Q_z=\operatorname{diag}(-1,-1,1)$. Choose $A_1=B_1Q$ and $A_2=B_2$ to match the shifts at each step. On odd squared norm the $32^2=1024$ allowed two-step histories give $48$ net adjoint pairs, including all $24$ that this experiment uses. Take integer inputs $3k\pm4j$ and $3k\mp4i$ with equal sign weights. With the two relative gates chosen independently of the sign with probabilities $2/3,1/3$ and $B$ uniform conditional on the relative gate and sign, the untagged click probabilities on the direct and broken routes are $157/225$ and $31/75$. [Two-step gate distribution](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291281377)

`CERT` To store any phase $\theta$ at one integer radius $R$, choose the direction $(x,y)/R$ nearest in angle to $(\cos\theta,\sin\theta)$ among the points $x^2+y^2=R^2$. For adjacent lattice points $u,v$, the largest squared sine of the angular error on their arc is $(R^2-u\cdot v)/(2R^2)$. The least positive integer radius for which the sine stays at most $1/64$ around the entire circle is $292825$. Its $540$ directions attain a worst squared sine of exactly $1/6890$. One can enumerate primitive Pythagorean triples and their dilations, order the points by slope, and test adjacent dot products. Gaussian integer factorization gives an independent enumeration. [Integrality and the exact radius search](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291973011)

Write the nearest direction into the two registers $xk+yj$ and $xk-yi$. The resulting error in the transverse fraction $V=\sin^2\theta$ is at most $1/\sqrt{6890}$. To specify the prime-three phase distribution, use [the critical-line theorem from classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) to take the real ordinates $\gamma$ of all nontrivial zeros, counting both signs with analytic multiplicity. Set $h=\log(65/64)$ and $\theta=\gamma\log(3)/2$. Sample with weight $G_h(\gamma)=2(\cosh h-\cos(h\gamma))/(1+\gamma^2)$ divided by $Z_h=\sum_\gamma G_h(\gamma)$, and put $H(t)=\sum_\gamma G_h(\gamma)\cos(t\gamma)$. The relative gate $Q$ may depend on the hidden height. Keep $\Pr(Q=Q_z)=1/3$ and draw $B$ uniformly conditional on the height, $Q$, and the common axis. Both direct-route click probabilities have absolute slope $2/3$ in $V$. On the broken route only the $Q_z$ mode has this nonzero absolute slope. Quantization therefore changes the two population probabilities by at most $2/(3\sqrt{6890})$ and $2/(9\sqrt{6890})$, respectively. Put $\mu=\mathbb E V$ and write $v_z=\mathbb E[V\mid Q_z]$ separately for each route. Averaging $B$ conditional on the height and relative gate gives $p_D=(5+6\mu-4v_z)/9$ and $p_B=(5-2v_z)/9$. The explicit formula at $\log3$ and the two-sided normalization give $\mu=(1-H(\log3)/Z_h)/2>0.609$. For any gate-selection event of mass $1/3$, $s-3\mathbb E(s-V)_+\le v_z\le t+3\mathbb E(V-t)_+$, where $x_+=\max(x,0)$. Take $s=0.46$ and $t=0.85$. For each nonnegative residual $s(1-V)-(s-V)_+$ and $(1-t)V-(V-t)_+$, sum just the first $4096$ zero pairs and divide by an upper bound for $Z_h$. The resulting lower bounds on the residual means give $0.21019<v_z<0.95691$. Substitution yields $p_D>0.53484$ and $p_B<0.50885$. Including the quantization error leaves the direct probability above $0.5268$ and the broken probability below $0.5116$. [Two-sided normalization and prime windows](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291545678) · [Prime-phase distribution and the full-spectrum bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291397533)

If the register only has to approximate $V$, sort the levels $y^2/R^2$ of its lattice points. The best worst-case error is half the largest gap between levels. For tolerance $1/64$, the least radius is $226525$, with $136$ distinct levels. Allowing phase-dependent randomized preparation reduces the radius for one click to one. Given $V$, prepare $(j,-i)$ with probability $V$ and $(k,k)$ otherwise, with this preparation draw independent of the joint choice of gates and detector axis conditional on the height. For either route and each relative gate, averaging over the conditionally uniform $B$ gives a click probability affine in $V$, so averaging the draw recovers that probability exactly.

A separate two-probe measurement can detect this replacement. Conditional on the height and on the outcome of the shared preparation draw, draw fresh unit vectors $u,v$ independently and uniformly from the four vertices of a regular tetrahedron. Each ordered pair has conditional probability $1/16$. Use the same probes, phase and preparation draw on both routes. Read $u^{\mathsf T}R(q)v$ on each route and average the squared difference. Independence and $\mathbb E[uu^{\mathsf T}]=\mathbb E[vv^{\mathsf T}]=I/3$ make this mean the expected squared Frobenius norm of the difference of the rotation matrices divided by $9$. Writing $\mu=\mathbb E V$, the ideal mean is $(16\mu-8\mathbb E[V^2])/9$, while the unit-radius preparation gives $8\mu/9$. Their difference is $8\mathbb E[V(1-V)]/9$, which equals $(1-H(\log9)/Z_h)/9$ for the prime-three phase law. The cited prime-power window puts this gap between $0.12389$ and $0.12391$. [Randomized phase preparation, the shared squared reading, and the scalar radius search](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7292037512)

`CERT` Among all $64^2$ ordered two-gate words, exactly $640$ have a composite matrix equal to the complete signed matrix of a native gate. Every such word has the same sequential domain as its single-gate realization. Among $64^3$ ordered three-gate words, $78336$ have a single-gate realization of this kind. In $26112$ cases the sequential domain is strictly smaller, a fraction of $1/3$. For example, applying addresses $1,2,7$ to input $(1,0,0,0)$ gives

$$
(1,0,0,0)\ \longrightarrow\ (1,0,0,0)\
\longrightarrow\ (1/2,1/2,-1/2,1/2)\
\longrightarrow\ (0,-1,0,0).
$$

The fused gate has address $1365$. It accepts this input, while sequential execution encounters half-integers at an intermediate step. For the enumeration, form $2M$ for each prefix matrix $M$ and check entrywise that its entries are either all even or all odd. The first case preserves integrality on the whole integer lattice. The second requires the four initial coordinates to have even sum. The sequential domain is the intersection of these prefix conditions. Comparing that intersection with the domain of the final matrix reproduces the counts. Equal endpoint matrices agree on every real input. Extending this equivalence to intermediate readings requires specifying which states the observer admits.

`ARGUED` Can durations agree exactly when a two-gate route has integral endpoints and a pivot with four strictly half-integral coordinates? Let $x,y,z$ be the start, pivot and endpoint and let $N$ be their common integer squared norm. Require both legs and the direct arc to be positive and acute and use the logarithmic clock at unit scale. Write $m=\|x-y\|^2,n=\|y-z\|^2,d=\|x-z\|^2$ for the squared chords. The first two are odd since each summand has the form $(j+1/2)^2=j(j+1)+1/4$. The last is positive and even because $x,z$ are integral with equal norm. The sum of leg durations minus the direct duration is $\delta=\log(Q/P)$ with

$$
P=(2N-m)(2N-n),\qquad Q=2N(2N-d),\qquad
|\delta|\ge-\log\!\left(1-\frac1{(2N-1)^2}\right).
$$

Put $D=(2N-1)^2$. The denominator $P\le D$ is positive and odd, while $Q$ is positive and even. For $Q<P$ we have $Q/P\le1-1/D$. For $Q>P$ we must have $P<D$, since $P=D$ would give $m=n=1$ and $d\ge2$ would imply $Q\le D-1$. It follows that $Q/P\ge1+1/(D-1)$ when $Q>P$, giving the same lower bound.

`CERT` Addresses $165,3$ send $x=(j+1,j,0,0)$ through $y=(j+1/2,j+1/2,1/2,1/2)$ to $z=(j,j+1,0,0)$. For every integer $j\ge1$, $N=2j^2+2j+1$ and $(m,n,d)=(1,1,2)$, so $\delta=\log(1-1/(2N-1)^2)$ attains the bound. The unit tangent directions from the pivot to the two endpoints have inner product $-1/(4N-1)$, by the spherical cosine law with leg cosine $1-1/(2N)$ and direct cosine $1-1/N$. These shrinking arcs thus approach an actual right junction. At a fixed prime and isolating window, the symmetric resonance contrast on this family satisfies $E_{t_0}\sim[H']_{t_0}/(4N^2)$. This calculation connects the intermediate integrality test, the timing error and the prime reading on explicit inputs.

`ARGUED` Does the loss of intermediate executability disappear in long gate programs? Draw $n\ge1$ native gates independently and uniformly, conditional on their complete signed matrix being realizable by one native gate. The conditional probability that this gate accepts a strictly larger integer domain than sequential execution is

$$
\frac12-\frac{3}{2(2^n-(-1)^n)} .
$$

It vanishes at $n=1,2$, equals $1/3$ at $n=3$ and tends to $1/2$. This compares sets of executable inputs. The outcome for a specified input also depends on the parity of its coordinate sum.

Classify the $24$ Hurwitz units on each side modulo the quaternion group $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. The quotient is $C_3$. Each native gate has independent left and right rotor increments whose classes are equiprobably $+1,-1$. Put $h=(-1/2)^n$. A walk on either side ends in each given nonzero class with probability $(1-h)/3$, by the three-state transition recurrence. A native endpoint requires both rotor products to lie in nonzero classes with real parts of the same sign, since the pair allows simultaneous sign reversal.

Within either specified increment class the four allowed rotors average to the real quaternion $1/2$. Their imaginary parts cancel coordinate by coordinate. Conditional on the complete class increments, independence gives the product rotor mean $2^{-n}$. For a nonzero final class the real part can only be $\pm1/2$, so its probability of being positive is $1/2+2^{-n}$. Given both class histories ending in nonzero classes, the probability of matching real-part signs is therefore the same constant $q=(1+4^{1-n})/2$.

The fused matrix is integral precisely when the two final classes agree, as seen by applying $L u\bar R$ to each coordinate basis unit $u\in Q_8$. Conditional on a native endpoint, this has probability $1/2$. For **every prefix** to be integral the increments must agree at every step, an event of probability $2^{-n}$. Within that event the final class is nonzero with probability $2(1-h)/3$, and the matching-sign probability is still $q$. Divide this joint probability by the full native endpoint probability $[2(1-h)/3]^2q$ and subtract from $1/2$ to obtain the formula. The limit depends on the native gate distribution and the integer observation rule.

`ARGUED` When can two routes be substituted inside any program for this integer observer? Put $E=\{x\in\mathbb Z^4:\sum_i x_i\equiv0\pmod2\}$. Each native gate maps $E$ bijectively onto itself. The matrix parity test above gives integral outputs for even coordinate sum. Orthogonality preserves squared norm, whose parity agrees with the coordinate sum on integral inputs. The inverse gate is also native, giving bijectivity. A program can thus be represented by its final matrix $M$ and one flag recording whether it accepts all integral inputs or only $E$. Here the observer records whether every check succeeded and the final output, and discards the intermediate coordinate values.

Under concatenation the matrices multiply in order, and the flags for restriction to $E$ combine by logical OR. If either segment requires $E$, the composite requires $E$, since any preceding segment accepting every input is a parity-preserving bijection on the integer lattice. This rule covers adding programs on either side.

`CERT` There are exactly $384$ reachable observation states. Every one of the $288$ signed endpoint matrices can be implemented by a program restricted to $E$. Prepend any native gate with half-integral entries and its inverse to an implementation to preserve the endpoint and introduce the intermediate check. Another $96$ states accept the entire integer lattice, generated by programs using integral gate matrices throughout. Distinct matrices give different outputs on some $2e_j\in E$, since those vectors span real space. For the same matrix the two flags are distinguished by any input with odd coordinate sum. Equality of matrix and flag therefore preserves substitution under arbitrary concatenation and distinguishes exactly the differences visible to this observer.

`CERT` How many repeatable integer inputs identify all $384$ observation states? Assume independent copies of the same unknown program and access to either rejection or the full signed output coordinates. Two inputs suffice. First use $x=(4,1,1,0)$. Its coordinate sum is even, so every program accepts it. Generate the $288$ endpoint matrices from the $64$ bilateral rotors and apply them to $x$. The $288$ different images identify the matrix in one reading. Next use $(1,0,0,0)$, whose acceptance or rejection identifies the domain flag. One input cannot suffice. An even-sum input misses the flag, and an odd-sum input is rejected by every matrix restricted to $E$.

Among even-sum probes that individually identify every endpoint matrix, $x$ has the least possible squared norm, $18$. A probe and all its images lie on the same integer shell, which must contain at least $288$ points to distinguish all matrices. Enumerating the integer quadruples at squared norms $2,4,6,8,10,12,14,16$ gives shell sizes $24,24,96,24,144,96,192,24$ respectively, all too small. The shell at squared norm $18$ has $312$ points and the probe above has the required orbit. The least Euclidean distance between different orbit points is $\sqrt2$. By invariance of distance under the group it suffices to compute distances to the other images from $x$. On the unit sphere the separation is $1/3$, so nearest-point decoding still identifies the matrix uniquely with Euclidean output error strictly below $1/6$.

## C.10.13 A lower bound on repeated readings with a retained label {#ou-window-label-repeat-bound}

`ARGUED` Read the zero labels at three times spaced by $t$, with $m=\lambda t$ the mean jump count on each leg. Allow a budget of $O(m^{-2})$ records. The actual phase readings on the first three zero pairs give an explicit lower bound on the repeat depth. Write $P_r,Q_r$ for the single-transcript laws of the independent-mark and three-site block clocks, respectively, with $r$ readings per retained label at each time. For a triple $X=(x,y,z)$ the block-clock label probability minus the independent-clock probability is $\alpha U_X$, where $U_X=(3\mathbf1_{x+y+z=0}-1)/27$ and indices add modulo $3$. With unit gain and fair-sign replacement the positive-sign probability is $p_i=(1+v_1(i)/4)/2$. [Construction of the mark clocks and phase readout](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-memory). For each label $i$ and candidate constant label $j$ define

$$
B_{ij}=\frac{p_i^2}{p_j}+\frac{(1-p_i)^2}{1-p_j},\qquad
B=\max_{x,y,z}\min_j B_{xj}B_{yj}B_{zj}.
$$

The matrix entry is the second moment of the single-sign likelihood ratio for label $i$ relative to label $j$. Let $G_X$ be the transcript law for a fixed triple $X=(x,y,z)$ with $r$ readings per time. The independent mark clock includes the component starting at $j$ with no jumps on either leg, so its observed law satisfies $P_r\ge e^{-2m}G_{(j,j,j)}/3$ cell by cell for each $j$. Taking a minimizing $j$ and using conditional independence gives $\sum G_X^2/P_r\le3e^{2m}B^r$. Combine these laws with coefficients $\alpha U_X$. The triangle inequality for the weighted square norm and $\sum|U_X|=4/3$ give $\chi^2(Q_r\Vert P_r)\le3e^{2m}(4\alpha/3)^2B^r$.

`CERT` Evaluating all $27$ label triples against every constant candidate gives $1.422567<B<1.422568$. With both testing errors at most $1/4$, total variation between the independent product laws is at least $1/2$. Combining the single-record divergence bound, $\alpha=m^2e^{-2m}/3$ and the record budget gives the necessary depth $r\ge[2/\log B]\log(1/m)-O(1)$ with $5.6743<2/\log B<5.6744$. This coefficient bounds the required depth from below for the specified unit-gain protocol. Classifying each label from its observed positive-sign frequency gives a sufficient depth. [Frequency classification in the appendix](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-memory).

## C.10.14 Prime smoothing and record counts on shrinking native arcs {#ou-window-small-arc-smoothing}

`ARGUED` On the short-arc family of addresses $165,3$, feed the timing error into the prime-smoothing window from the start of this section. Normalize $\mu_\beta$ to a probability law $\nu$ for $\beta>1$. Each route convolves $\nu$ with a centered Gaussian of variance $Dt$, with fixed $D>0$ and logarithmic route duration $t$. This assumes both routes can run on rational spinors and the instrument reads the final smoothed prime law. Write $t_N=-\log(1-1/N)$ for the direct time and $s_N=t_N+\log(1-1/(2N-1)^2)$ for the sum of leg times. If $P_N,Q_N$ are the corresponding readings, their total variation distance satisfies

$$
\|P_N-Q_N\|_{\mathrm{TV}}\sim\frac{\phi(1)}{4N},
\qquad
\phi(1)=\frac{e^{-1/2}}{\sqrt{2\pi}} .
$$

Let $g_v$ denote the centered normal density of variance $v$. In the variance ratio $\rho$, the derivative $\partial_\rho g_\rho|_{\rho=1}=(x^2-1)\phi(x)/2$ uses the standard normal density $\phi$. Half its absolute integral is $\phi(1)$, giving total variation asymptotic to $\phi(1)|s_N/t_N-1|$ for the two kernels. Here $t_N\sim1/N$ and $t_N-s_N\sim1/(4N^2)$.

The same leading term survives convolution with the prime law. Convolution contracts total variation, giving the kernel distance as an upper bound. For a lower bound select finitely many distinct prime-power logarithms with total mass above $1-\eta$ and take disjoint fixed neighborhoods of them. The absolute mass of the kernel difference outside a neighborhood of its center is lower order than the kernel distance. Indeed on rescaling by $\sqrt{Dt_N}$ the difference density divided by the variance-ratio offset converges in $L^1$ to the integrable derivative above. The finite mixture therefore attains its selected mass times the kernel distance to leading order. The remaining mass can reduce that value by at most $\eta$ times the kernel distance. Letting $\eta\downarrow0$ proves the claim. The coefficient describes the full smoothed distribution. At any fixed frequency $\xi$, the absolute characteristic-function difference is only $D\xi^2|\widehat\nu(\xi)|/(8N^2)+o(N^{-2})$.

`ARGUED` The same prime law, logarithmic clock and variance calibration permit a different small-arc response. Use the [prime-power jump clock](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-prime-power-jump-clock) with $\beta>1$. Its finite jump measure $J$ assigns mass $p^{-k\beta}/(2k)$ to each of $\pm k\log p$, with total mass $\lambda=\log\zeta(\beta)$. Set $D=\int u^2\,dJ(u)$ so that this clock and the preceding Gaussian clock have variance $Dt$ at every time. Write $P_N^J,Q_N^J$ for the jump-clock readings on the same input $\nu$. Along the sharp family of addresses $165,3$,

$$
\|P_N^J-Q_N^J\|_{\mathrm{TV}}
\sim \frac{\|\nu*J-\lambda\nu\|_{\mathrm{TV}}}{4N^2}.
$$

For zero-mass signed measures use half the total variation mass. The convolution generator $L=J-\lambda\delta_0$ is finite, so its convolution exponential $\exp_*(tL)$ is differentiable in total variation with derivative $L*\exp_*(tL)$. Integrating between the two shrinking times shows that the difference of the readings divided by their time difference tends to $\nu*L$. This signed measure is nonzero. The input $\nu$ has no atom at zero, while $\nu*J$ assigns zero the exact mass

$$
\sum_{p,k\ge1}\nu(\{k\log p\})\,\frac{p^{-k\beta}}{2k}>0 ,
$$

with outer sum over primes $p$ and inner sum over positive integers $k$. This gives a directly checkable positive lower bound on the numerator of the coefficient. Substituting $|s_N-t_N|\sim1/(4N^2)$ gives the formula. With the same clock and variance, the total variation response of the entire prime distribution has order $N^{-1}$ under Gaussian smoothing and $N^{-2}$ under finite-rate prime-power smoothing. Distinguishing the two predictions requires calibrating the observer's smoothing kernel.

`ARGUED` Suppose each experiment returns just one real value from the smoothed distribution. How many independent records distinguish the direct route from the broken one on the native arc family? Assume the prime input law, the kernel and $N$ are known, with fresh input and noise per record. For both error probabilities at most $1/4$, the minimum record count is $\Theta(N^2)$ with the Gaussian clock and $\Theta(N^3)$ with the finite-rate prime-power jump clock.

For the Gaussian clock the total variation above has order $\Theta(1/N)$. An event attaining this distance thus gives a probability gap of that order. Thresholding its observed frequency takes $O(N^2)$ records. Conversely put $r=s_N/t_N$. Even observing the normal displacement separately gives single-record relative entropy only $(r-1-\log r)/2\sim1/(64N^2)$ for the broken route relative to the direct one. Adding an independent route-invariant random prime input contracts relative entropy. Relative entropy adds for independent samples, so Pinsker's inequality makes the two readings indistinguishable in total variation for $o(N^2)$ records.

For the jump clock use the event that the **actual output is zero**. Write $b=(\nu*J)(\{0\})>0$. The convolution exponential gives probability $bt+O(t^2)$ with derivative $b+O(t)$. Both route probabilities have order $\Theta(1/N)$, and their gap is $b|t_N-s_N|(1+o(1))=\Theta(1/N^2)$. The variance of the observed frequency makes $O(N^3)$ records sufficient. Even the full jump count has Poisson relative entropy only $\lambda t_N(r\log r-r+1)\sim\lambda/(32N^3)$ for the broken route relative to the direct one. Conditional on the count, the jump marks have a route-invariant law. Data processing and the same product-law bound therefore exclude $o(N^3)$ records. Attaining the jump-clock bound from the real output assumes the instrument can identify exact cancellation to zero. Finite readout resolution requires its own model.

`ARGUED` A finite-resolution instrument can attain the prime-power jump clock's $\Theta(N^3)$ record count using a single threshold. Let $Y$ be its observed value and $X$ the true output, with fixed finite error bound $|Y-X|\le\eta$. Assume a calibrated conditional readout law common to the two routes at each $X$, with independent records. Use the bit $I=\mathbf1_{Y<\log2-\eta}$. With no jumps the prime input satisfies $X\ge\log2$, so this bit is always zero.

Choose a positive integer $k$ satisfying $k\log2>2\eta$. If the input is $\log2$ and the sole jump is $-k\log2$, the bit must fire even at the maximum positive readout error. Write $g(x)=\Pr(I=1\mid X=x)$. Differentiating the jump clock's convolution exponential at zero gives

$$
\Pr_t(I=1)=b_\eta t+O(t^2),\qquad
b_\eta=\int g\,d(\nu*J)\ge\nu(\{\log2\})\,\frac{2^{-k\beta}}{2k}>0 .
$$

For the same bounded function $g$ the derivative is $b_\eta+O(t)$. The preceding rare-event variance and probability-gap estimates now apply, and the relative entropy bound from the full Poisson count still gives necessity. For each fixed finite $\eta$, a single noisy threshold thus retains the optimal order $\Theta(N^3)$. Its constant can deteriorate with the error bound because a larger $k$ may be needed for a guaranteed threshold crossing.

`ARGUED` What readout resolution preserves the record count of the Gaussian clock? Suppose the meter adds independent centered normal error of variance $\sigma_N^2$. Set $v_N=\sigma_N^2+Dt_N$ and $\Delta_N=D(t_N-s_N)$. The variance parameters for the two readings are $v_N$ and $v_N-\Delta_N$, with $\Delta_N\sim D/(4N^2)$. If $v_N\to0$, the preceding separation of prime atoms gives total variation asymptotic to $\phi(1)\Delta_N/v_N$. If $v_N\to v_*>0$, it is asymptotic to $\Delta_N\|\nu*\partial_v g_{v_*}\|_1/2$. The latter coefficient is positive. The Fourier transform of the signed derivative contains the factor $-\xi^2 e^{-v_*\xi^2/2}\widehat\nu(\xi)/2$, and $\widehat\nu$ is continuous and close to one near zero. Differentiability of the kernel in variance in $L^1$ gives this limit.

In both regimes, with independent real readings and both errors at most $1/4$, the minimum record count has order $\Theta((v_N/\Delta_N)^2)$. An event attaining the total variation gives sufficiency. Even revealing the random prime input leaves normal relative entropy of only $(\Delta_N/v_N)^2(1+o(1))/4$, giving necessity. For $\sigma_N^2=cN^{-q}$, $c>0$, $q\ge0$, the resulting cost is $\Theta(N^{4-2\min(q,1)})$. Fixed Gaussian instrument noise gives a quartic cost. Once noise variance decays as fast as $1/N$ or faster, the quadratic cost returns. The threshold concerns readout variance.

`ARGUED` Bounded error in the measured value and false positives in the threshold bit have different sample costs. Use the preceding threshold that can be triggered by one negative jump. After thresholding, independently flip the resulting bit with probability $q_N$, assuming $0\le q_N\le q_*<1/2$ with the same known probability on both routes. For this bit the critical false-positive scale is $1/N$. The independent record count needed for both error probabilities at most $1/4$ is

$$
\Theta\!\left(N^3+q_NN^4\right).
$$

Write the original click probability as $u(t)=bt+O(t^2)$ with $b>0$ and $u'(t)=b+O(t)$. The flipped probability is $v(t)=q_N+(1-2q_N)u(t)$. Both routes thus click with probability $\Theta(q_N+1/N)$, while the no-click probability stays bounded below and the gap in click probabilities is $\Theta(N^{-2})$. Thresholding the click frequency at the midpoint of the two expectations gives the upper bound by its variance. For necessity, the single-record chi-square divergence for Bernoulli probabilities $v_s,v_t$ is exactly $(v_s-v_t)^2/[v_t(1-v_t)]$. Its reciprocal has the same order, and the product-law total variation bound gives necessity. A fixed positive false-positive probability requires a quartic record count. A rate of order $1/N$ or smaller retains the cubic count.

`ARGUED` Which preparations make the two arc times exactly equivalent to a phase observer? Reduce the prime input $X\sim\nu$ to $e^{ihX}$ at a fixed frequency $h$. A second preparation draws an actual nontrivial zero $\rho$ with fixed probability weights and returns $(\rho-1)/\rho$. The [critical-line criterion](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-calibration-ou-right-spectral-orientations) puts the latter phases on the same circle. Either preparation gives a fixed atomic probability law $A$, with coincident phases counted together. On the family of gate addresses $165,3$, write $t=t_N$, $s=s_N$ and $\epsilon=(t-s)/t\sim1/(4N)$. The rational spinor experiment supplies these times. Choosing which preparation the clock acts on is an additional observation rule.

At time $u$ add a centered Gaussian displacement of variance $b_Nu$ modulo $2\pi$ and an independent compound Poisson displacement of rate $\lambda_N$ and mark law $J_N$ on the circle. Both routes use the same parameters and zero deterministic drift. If $b_N>0$, the two output laws coincide **exactly when the initial law is normalized Haar measure** $H$. Indeed the $k$th Fourier multiplier at time $u$ is $\exp(u[-b_Nk^2/2+\lambda_N(\widehat J_N(k)-1)])$. For each nonzero integer $k$ its modulus strictly decreases with $u$. Equal outputs therefore force every nonconstant Fourier coefficient of the initial law to vanish. Fourier uniqueness gives $H$, and convolution preserves $H$.

For a calibrated preparation $\mu=mA+(1-m)H$, $0<m\le1$, suppose $v=b_Nt\to0$ and $\lambda_Nt\to0$. Let $P_u$ denote the output law and $n_N$ the fewest independent exact phase readings for which a test makes each of the two route errors at most $1/4$. Then

$$
\|P_t-P_s\|_{\rm TV}\sim \frac{m\phi(1)}{4N},
\qquad \frac{n_N}{N^2}\longrightarrow
\frac{128[\Phi^{-1}(3/4)]^2}{m}.
$$

Here $\Phi$ is the standard normal distribution function. A pure prime or zero preparation costs about $58.23N^2$ readings to leading order. Replacing half the input draws by independent uniform phases doubles this cost. The result assumes that the observer knows the input law and records an exact angle on each fresh draw.

To see which measurements retain the information, select finitely many distinct atoms of total mass $q$ in $\mu$. In a window of radius $R\sqrt v$ around each selected angle $x$, read a bounded function $f((Y-x)/\sqrt v)$ of the signed local displacement. Read zero elsewhere, and take $f$ supported in $[-R,R]$. The windows are eventually disjoint. For $Z$ standard normal and $S(z)=(z^2-1)/2$, the mean and second moment at either time tend to $q\,\mathbb E[f(Z)]$ and $q\,\mathbb E[f(Z)^2]$. The difference of means, direct minus broken, divided by $\epsilon$ tends to $q\,\mathbb E[f(Z)S(Z)]$.

Indeed $(g_1-g_{1-\epsilon})/\epsilon\to\phi S$ in $L^1$. After this rescaling, each selected atom sees its own window and every other fixed atom eventually misses all windows at each fixed displacement. Dominated convergence over atoms handles accumulation points. Haar contributes the same mean on both routes and its window mass tends to zero. For the jump laws $K_u$, the total variation mass bounds $\|K_t-\delta_0\|_1\le2\lambda_Nt$ and $\|K_t-K_s\|_1\le2\lambda_N(t-s)$ follow by coupling the jump counts. Expanding the convolution difference shows the jumps change the two-law difference by $O(\epsilon\lambda_Nt)=o(\epsilon)$ in variation mass. Wrapping and convolution contract variation, and both Haar outputs coincide. Thus the upper bound is $m\epsilon\,\mathbb E|S(Z)|/2+o(\epsilon)$. Taking $f=\operatorname{sgn}(S)\mathbf1_{[-R,R]}$, then $R\to\infty$ and $q\uparrow m$, gives the matching lower bound because $\mathbb E|S(Z)|/2=\phi(1)$.

For the testing upper bound take $f=S\mathbf1_{[-R,R]}$ and compare the sample mean with the midpoint of its two known means. If $n/N^2\to c>0$, the bounded-variable central limit theorem for independent triangular arrays applies for fixed windows. The limiting variance is $q\mathbb E[f(Z)^2]-q^2(\mathbb Ef(Z))^2$, and $\mathbb E[S(Z)^2]=1/2$. Expanding the windows in rescaled coordinates and then taking $q\uparrow m$ gives a limiting upper bound $\Phi(-\sqrt{cm}/(8\sqrt2))$ on the optimal worst error.

For the reverse bound reveal which draws used $A$. A uniform draw can be generated independently of the time. On the atomic draws additionally reveal the input, the unwrapped Gaussian displacements, the jump counts and their marks. Write $M$ for the number of atomic draws, so $M/n\to m$ in probability. With $r=s/t$, the relative entropy cost of replacing the counts on the broken route by the direct-route counts is $nm\lambda_Nt(r\log r-r+1)=o(1)$. The marks have a common conditional law. Pinsker's inequality shows that the replacement changes the optimal equal-prior error by $o(1)$. Conditional on $M$, the Gaussian likelihood test compares the sum of squared displacements in units of $v$ with $Mr(-\log r)/(1-r)$. The statistic has laws $\chi^2_M$ and $r\chi^2_M$. The two standardized distances from the threshold tend to $\sqrt{cm}/(8\sqrt2)$ in magnitude, since $r(-\log r)/(1-r)=1-\epsilon/2+O(\epsilon^2)$. The chi-square central limit theorem thus gives the same limit for the optimal equal-prior error with the extra observations. This bounds the original worst error from below. The limit is strictly decreasing in $c$, so inversion at $1/4$ gives the displayed record count.

`ARGUED` Does an exact fidelity measurement retain the distinction between the two clocks? Choose a unit imaginary quaternion $e$ and the projective ray $R(\theta)=[\cos(\theta/2)+e\sin(\theta/2)]$ on its real great circle. Continuing the same step twice from the identity takes $R(\theta)$ to $R(2\theta)$ by the [heap doubling law](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#thm-ou-ch15-heap-orthogonality-taiji-anchors). At $\theta=\pi/2$ the two fidelities to the identity are $1/2$ and $0$. Choose a reference ray $R(2a)$. First prepare the noisy phase $Y$ as above, then repeat this same rotation $d$ times. The squared overlap $\kappa=(1+\cos(dY-2a))/2$ determines the folded angle $U=\arccos(2\kappa-1)\in[0,\pi]$. This calculation uses real rays for general zero phases. The reference at $a=0$ is the integer scalar ray.

If both routes use the same $d\in\{1,2\}$, this single exact fidelity retains the preceding sample constant $128[\Phi^{-1}(3/4)]^2/m$ and the total variation coefficient $m\phi(1)/4$. Select windows around finitely many folded atom locations and scale their widths by $d\sqrt v$. In the interior the local standardized displacement tends to $Z$ or $-Z$ according to the preimage. At $0$ and $\pi$ it tends to $|Z|$ or $-|Z|$. The variance score $S$ and its sign are even, so the preceding window tests retain both of their limiting contrasts, including at the endpoints. The probability of a folded uniform draw landing in these windows tends to zero. The full phase bounds apply by data processing. An exact real overlap is the instrument output in this argument.

If the direct route uses $d=1$ and the broken route uses $d=2$, let $p_x,q_x$ be the masses assigned to $x$ by folding the respective **noiseless** atomic inputs. Sum over the union of their atom locations. On the same shrinking family, the single-reading total variation tends to

$$
L=\frac m2\sum_x\int_{\mathbb R}
\left|p_x\phi(z)-q_x\,\frac{\phi(z/2)}2\right|\,dz
\ \ge\ 2m[\Phi(w)-\Phi(w/2)],\qquad w=\sqrt{8\log(2)/3}.
$$

The uniform outputs agree and the chance of a jump tends to zero. For finitely many input atoms take disjoint neighborhoods of their folded locations. At each interior center the two densities, in units of $\sqrt v$, approach the displayed Gaussians in $L^1$ since $s/t\to1$. Gaussian mass crossing a fixed neighborhood boundary tends to zero. Folding an endpoint doubles the density on one half-line and preserves the same integral. Truncation changes the variation by at most the discarded input mass on each route, which proves the formula for countably many atoms. The inequality is the integral triangle inequality, using the crossing $\phi(w)=\phi(w/2)/2$. It is sharp exactly when $p_x=q_x$ for all $x$. Otherwise there are indices with both signs of $p_x-q_x$, and their contributions have opposite signs throughout a neighborhood of $w$.

For example, condition the prime input on $2$ and $8$, with weights proportional to $2^{-\beta}$ and $8^{-\beta}$. At $h=2\pi/(3\log 2)$ and $a=0$, both depths send these two atoms to the same respective folded centers $2\pi/3$ and $0$. Even at this best match the limit is $0.3226745688\ldots\,m$. A selected RH zero at angle $\theta_0$ also gives matching centers if $a=3\theta_0/4$. The limiting distinction measures the order of the operations. If each route first raises the noiseless rotation to its prescribed power and then adds Gaussian noise, the local variance ratio tends to one, and the total variation in the prime example tends to zero.

**Distinguishing one phase application from two at every reference angle (MODEL / ARGUED).** Fix the classical RH input [@thm-ou-ch03-imported-rh] and any probability weights on positive zero heights $\gamma$. At each selected height give the two conjugate Cayley angles $\theta=\pm2\arctan(1/(2\gamma))$ equal probability. Compare applying the same phase once or twice, with no evolution during the endpoint reading. At a common reference angle $a$ the exact fidelity is $\kappa_d=(1+\cos(d\theta-2a))/2$ at depth $d=1,2$. The calculation holds for every symmetric law with $0<|\theta|\le T<\pi/3$, which includes all the zero heights since $\gamma_1>14$. Write $T_k(\cos u)=\cos(ku)$ and $A_k=\mathbb E[\cos(k\theta)-\cos(2k\theta)]$. Symmetry gives the depth-one minus depth-two difference in $\mathbb E T_k(2\kappa_d-1)$ as $D_k=A_k\cos(2ka)$. For $k=1,2$ the integrand $2\sin(3k\theta/2)\sin(k\theta/2)$ is positive.

The least separation guaranteed by these two moments over all references is $\inf_a\max(|D_1|,|D_2|)=C$, where $C=2A_1A_2/(A_1+\sqrt{A_1^2+8A_2^2})$. Indeed, for $x=|\cos(2a)|$ between $0$ and $1/\sqrt2$, $A_1x$ increases while $A_2(1-2x^2)$ decreases. They cross at $x=C/A_1$. Beyond $1/\sqrt2$ both absolute gaps increase. This gives equality for the two-moment criterion. Since $|T_k|\le1$ on $[-1,1]$, the two exact fidelity laws have total variation distance at least $C/2$ at every reference. For the first conjugate pair, inserting $\gamma_1\approx14.134725$ gives $A_1\approx0.0074860$, $A_2\approx0.0297570$, and the lower bound $C/2\approx0.0024217$.

A single Bernoulli trial with conditional click probability $\kappa_d$ has marginal click-probability gap $D_1/2$, which vanishes at $\cos(2a)=0$. If the instrument can retain the sampled signed phase, two conditionally independent trials $B_1,B_2$ at the same reference also measure the second moment. Conditional on $\theta$, the mean of $(2B_1-1)(2B_2-1)$ is $(2\kappa_d-1)^2$, and $T_2(u)=2u^2-1$. Thus the joint bit laws distinguish the two depths at every fixed reference. Redrawing the signed phase independently before the second trial gives the product of the single-bit laws and retains their blind angle.

**How much reference-angle jitter can the two moments tolerate? (MODEL / ARGUED).** Let the doubled reference $2a$ acquire an unobserved offset $\xi$, independent of the sampled signed phase and drawn from the same law at both depths. For repeated clicks in one preparation, retain the same offset and signed phase. Write $m_k=\mathbb E e^{ik\xi}$. Averaging the calibrated contrasts gives $D_k=A_k\operatorname{Re}(e^{2ika}m_k)$. Some nominal reference annihilates both contrasts exactly when $\operatorname{Re}(m_2\overline{m_1}^{\,2})=0$. Indeed, if $m_1=0$, the second harmonic has a zero in $a$. Otherwise let $\phi=\arg m_1$. At every zero of $D_1$ we have $e^{4ia}=-e^{-2i\phi}$, so $D_2=-A_2\operatorname{Re}(m_2e^{-2i\phi})$.

If the physical reference error $\xi/2$ lies almost surely within $\eta<\pi/8$ of a fixed center, the two contrasts distinguish the depths at every nominal reference, for any law in that interval. Absorb the center into $a$. Then $|m_1|\ge\mathbb E\cos\xi\ge\cos(2\eta)>0$. At a zero of $D_1$ the second contrast has magnitude at least $A_2\cos(4\eta)$ because
$$
\operatorname{Re}(m_2e^{-2i\phi})
=2\mathbb E\cos^2(\xi-\phi)-1
\ge 2|m_1|^2-1\ge\cos(4\eta).
$$
Equal masses at the two endpoints attain this bound. At $\eta=\pi/8$ that law gives $m_2=0$ and both contrasts vanish at $a=\pi/4$ for a centered interval. This proves the sharp distribution-free radius for these two moments.

For the chapter's full Li-weighted preparation, the occurrence weight of a positive conjugate pair is $|1-z_\gamma|^2/\lambda_1$ with multiplicities included. Set $\lambda_0=0$. The identity $2(1-\cos\theta)\cos(k\theta)=\cos((k-1)\theta)+\cos((k+1)\theta)-2\cos(k\theta)$ gives $M_k=\mathbb E\cos(k\theta)=(\lambda_{k+1}+\lambda_{k-1}-2\lambda_k)/(2\lambda_1)$ for $k\ge1$, since $\lambda_j=2\sum_{\gamma>0}(1-\cos(j\theta_\gamma))$. Consequently the exact value of $C$ for the complete zero distribution uses only its first five Li coefficients, via $A_1=M_1-M_2$ and $A_2=M_2-M_4$. Evaluating the Taylor coefficients of $\log\xi(1+u)$ gives $A_1\approx0.00240646935$, $A_2\approx0.00957933428$ and $C/2\approx0.000778597125$. The exact expression remains valid independently of rounding.

`ARGUED` A phase detector with fixed bins loses the arc-time distinction at the quadratic sample scale. Let $r=s/t=1-\epsilon$, with $\epsilon\sim1/(4N)$, $0<v=b_Nt\to0$ and $\lambda_Nt\to0$. Apply the same finite interval partition $Q$ of the circle to each fresh draw on both routes. Fixed thresholds on $(1+\cos(d\theta-2a))/2$ also qualify, since their preimages have finitely many endpoints for fixed depth $d\ge1$ and reference angle $a$. For any fixed law of the initial phase $X$ and $n=O(N^2)$ independent reports, the total variation between the two report laws tends to zero. Both the optimal equal-prior error and the optimal randomized worst-case error tend to $1/2$. The preceding constant $128[\Phi^{-1}(3/4)]^2/m$ for exact phases uses windows around the atoms whose widths shrink on the scale $\sqrt v$.

First replace the short route's Poisson count by a count with the long route's mean $\mu=\lambda_Nt$, keeping the common conditional mark law. For $n$ draws the relative entropy cost is $n\mu(r\log r-r+1)=o(1)$, so Pinsker's inequality gives a vanishing change in total variation. Under the long route write $R_N=Q(X+\sqrt v Z+J)$ modulo $2\pi$, where $Z$ is standard normal and $J$ is the independent sum of the marks. The modified short route replaces $Z$ by a centered normal of variance $r$. Its density ratio is $L_r(z)=r^{-1/2}\exp((1-1/r)z^2/2)$. The quotient $(L_r(Z)-1)/\epsilon$ converges in $L^2$ to $T=(1-Z^2)/2$, since the derivative of $L_r(z)$ for $1/2\le r\le1$ with respect to $r$ is bounded by $C(1+z^2)$.

The chance of a jump tends to zero. On draws with no jump, shrinking the displacement gives the one-sided bin label $R_\infty=Q(X+\operatorname{sgn}(Z)0)$, including when $X$ lies at an endpoint. Thus $R_N\to R_\infty$ in probability. The sign of $Z$ is independent of $Z^2$ and of the initial phase, so $\mathbb E[T\mid R_\infty]=0$. For a bin $j$ set $E=\{R_N=j\}$. If its limiting probability is positive, $\mathbb E[T\mathbf1_E]\to0$. If its probability tends to zero, $(\mathbb E[T\mathbf1_E])^2/\Pr(E)\le\mathbb E[T^2\mathbf1_E]\to0$, with zero contribution from an empty bin. Summing over the bins gives $\|\mathbb E[T\mid R_N]\|_2\to0$.

The report likelihood ratio is $\mathbb E[L_r(Z)\mid R_N]$. Conditional expectation contracts the $L^2$ error in the likelihood expansion, so the single-report $\chi^2$ divergence is $o(\epsilon^2)$. Independence makes the product divergence $(1+o(\epsilon^2))^n-1\to0$. This proves the total variation claim after restoring the original jump law. The best equal-prior error is half of one minus the total variation, and a fair coin gives worst-case error $1/2$.

## C.10.15 Hopf directions at the endpoints of integer programs {#ou-window-integer-hopf-directions}

`ARGUED` Suppose the integer observer reads success or rejection and only the final Hopf direction $h(q)=qi\bar q/\|q\|^2$. Which routes remain substitutable? Take nonzero integer inputs. Within one domain, right-multiplying the output of a signed matrix $M$ by any of $\pm1,\pm i$ preserves its direction. A common native suffix can expose the difference due to right multiplication by $i$. A global sign preserves integrality at every prefix and the final direction.

`CERT` Direct observation gives $72$ classes with even-sum domain and $24$ with full domain, for $96$ in total. Allowing common suffixes gives $144$ and $48$ respectively, for $192$ in total. Substitutability then holds exactly when the domain flags agree and the two matrices agree up to global sign. For the enumeration take input $x=(4,1,1,0)$ and compare the direction of the original program with its direction after appending address $1$, an integral gate. In each domain the fiber of a single direction consists exactly of the four right-multiplied actions above. A pair of directions has fiber exactly $M,-M$. An additional odd-sum input tests the domain, distinguishing every observable class. Common prefixes are also allowed by this criterion because matrix sign and domain compose consistently.

If one trial uses one input and one suffix, three readings are necessary in the worst case, even when the second trial can depend on the first outcome. An odd-sum first input is rejected by all even-domain states, which one remaining direction reading cannot distinguish. An even-sum first input gives the same outcome for identity matrices with either domain flag, so on that branch the second input must have odd sum. Write $S$ for the first suffix matrix and let $R_i$ denote right multiplication by $i$. The even-domain identity and the even-domain action $S^{-1}R_iS$ also agree on that first reading and both reject the second input. Their matrices differ by more than a global sign. The finite matrix check supplies this reachable witness for every $S$.

`CERT` How accurate must the directions be in the three-trial experiment? Assume acceptance or rejection is recorded exactly. Use the even-sum input $x=(4,1,1,0)$ and denote the unit directions from the direct reading and from appending address $1$ by $(u_1,u_2)$. The matrices modulo global sign give $144$ distinct direction pairs. For two different pairs write $d_j=\|u_j-v_j\|$. Enumeration gives

$$
\min(d_1^2+d_2^2)=4/9,\qquad
\min\max(d_1^2,d_2^2)=26/81 .
$$

A combined Euclidean error less than $1/3$ over the two three-coordinate outputs therefore permits nearest-point recovery of the matrix up to sign in six coordinates. With separate Euclidean errors less than $\sqrt{26}/18$ per reading, minimizing the maximum of the two distances also gives unique recovery. Both radii are sharp for their respective metrics: take two output pairs at minimum separation and form their coordinatewise midpoint, which is half the minimum separation from each. This permits additive three-coordinate errors, so observed vectors can lie off the sphere. For an integer calculation use the quaternion $2Mx$ and divide its Hopf vector by $4\|x\|^2=72$ to obtain a unit reading without floating-point angles.

Continue with [prime-power recovery from local second differences](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-local-prime-power-recovery).
