# Prime-power weights at critical spectral bandwidth

The examples below track how height cutoffs and boundary terms affect prime-power readings.

## Signed cutoff bias for equal-response windows at adjacent prime powers {#ou-app-prime-pair-signed-tail}

`MODEL` In the [composable smoothing windows](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows), averaging along a slope depends only on the mean displacement.

Take $\ell=\log8$, $d=\log(9/8)/8$, $b=7d$, and centers $c_L=\ell+2d$ and $c_R=\ell+6d$. Define

$$
T_b(x)=(1-|x|/b)_+,\qquad
p_k(x)=\frac{k+1}{2d}(1-|x|/d)_+^k,\qquad
W_k=T_b*p_k,\quad k=1,2 .
$$

Here $y_+=\max(y,0)$. Both $p_k$ are even probability densities supported on $[-d,d]$. The union of the positive-frequency windows is $[\ell-6d,\ell+14d]$. The inequalities $8^7>7^4\,9^3$ and $10^4\,8^3>9^7$ place it strictly inside $(\log 7,\log 10)$. (`CERT` [144-bit certificate and output](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7337956540))

`ARGUED` At offsets $2d$ and $6d$, the probability averages stay on the affine segments of the tent over $[d,3d]$ and $[5d,7d]$, respectively. Thus $W_k(2d)=5/7$ and $W_k(6d)=1/7$. Ordering the two readings by center gives the full response and inverse

$$
Y=Aw,\quad w=(w_8,w_9)^{\mathsf T},\quad w_n=\frac{\Lambda(n)}{\sqrt n},
\qquad
A=\frac17\begin{pmatrix}5&1\\1&5\end{pmatrix},\qquad
A^{-1}=\frac1{24}\begin{pmatrix}35&-7\\-7&35\end{pmatrix}.
$$

`MODEL` Treat the weights at the two known addresses as model inputs. When comparing a pair of weights with its swap, label the reports by the left and right window centers. Write the reported pair as $Y(w)+e$, allowing any error pair $e$ in the closed box $[-\eta,\eta]^2$, with $\eta\ge0$.

`ARGUED` Write $Pw=(w_9,w_8)^{\mathsf T}$. The response matrix above gives $Y(w)-Y(Pw)=(4/7)(w_8-w_9)(1,-1)^{\mathsf T}$. The centers are $(4/7)|w_8-w_9|$ apart in each coordinate, so the boxes are disjoint exactly when $2\eta<(4/7)|w_8-w_9|$. When the distance is positive and equals $2\eta$, they meet only at the midpoint of the centers. For error-free readings, $Y_L+Y_R=(6/7)(w_8+w_9)$ and $|Y_L-Y_R|=(4/7)|w_8-w_9|$. Once the window labels are dropped, the unordered readings and these two quantities determine each other.

`ARGUED` Now use the actual zeta zeros with their critical-line location from [@thm-ou-ch03-imported-rh]. The projection $\rho\mapsto\gamma$ can be inverted by $\rho=1/2+i\gamma$ and counts each occurrence with its analytic multiplicity. An even test folds together the conjugate halves, and $\zeta(1/2)\ne0$ excludes ordinate $0$. With the angular-frequency convention $V_{k,c}(s)=\int_{\mathbb R}h_{k,c}(t)e^{-ist}\,dt$, use

$$
\begin{aligned}
V_{k,c}(s)&=W_k(s-c)+W_k(s+c),\\
h_{k,c}(t)&=\frac b\pi\cos(ct)\operatorname{sinc}^2(bt/2)\phi_k(t),\\
\phi_1(t)&=\frac{2(1-\cos z)}{z^2},\qquad
\phi_2(t)=\frac{6(1-\operatorname{sinc}z)}{z^2},\qquad z=dt .
\end{aligned}
$$

Here $\operatorname{sinc}z=\sin z/z$ with value one at zero. By convolution, $\phi_k$ is the characteristic function of $p_k$. Integrating $(k+1)\int_0^1(1-u)^k\cos(zu)\,du$ by parts gives the stated formulas, each extending continuously to one at zero. Both $h_{k,c}$ are entire and decay as $O((1+|\Re t|)^{-4})$ on each fixed horizontal strip.

`ARGUED` Guinand–Weil gives $Y_{k,c}=\sum_{n\ge2}w_n W_k(\log n-c)=C_{k,c}-\pi\sum_\gamma h_{k,c}(\gamma)$. The background $C_{k,c}$ includes the two pole terms and the gamma term.

The constant terms vanish because $\int h_{k,c}(t)\,dt=V_{k,c}(0)=0$. In the series for $\psi=\Gamma'/\Gamma$, express $(j+1/4+it/2)^{-1}$ by a Laplace integral, rescale its variable to $2s$, and take the real part using evenness. Fourier inversion at $t=\pm i/2$ supplies the pole terms. This gives

$$
C_{k,c}=\int_0^\infty V_{k,c}(s)
\left[e^{s/2}+e^{-s/2}-\frac{e^{-s/2}}{1-e^{-2s}}\right]\,ds .
$$

The finite digamma sums are bounded by $O(\log(2+|t|))$ on the real axis, which is integrable against $h_{k,c}$. On the frequency side the exponential series converges uniformly on the support, which stays away from zero. [Guinand–Weil formula, Lemma 5](https://arxiv.org/pdf/1309.1526v1#page=6) · [Digamma series, equation 5.7.6](https://dlmf.nist.gov/5.7.E6)

**Which frequencies leave a cubic term?** `ARGUED` Retain $|\gamma|\le H$ and use the same background to form $Y_{k,c,H}$. The bias $E_{k,c}=Y_{k,c,H}-Y_{k,c}$ equals $\pi\sum_{|\gamma|>H}h_{k,c}(\gamma)$. The unit-height zero count is $O(\log(2+|t|))$, yielding an absolute-sum bound of $O(H^{-3}\log(2H))$ for both kernels. The signed sum also uses the phases of the terms.

Fix $\lambda>0$ and put $D_\lambda=\Lambda(e^\lambda)e^{-\lambda/2}$, with value zero away from prime powers. Divide the fixed-frequency Landau formula by $e^{\lambda/2}$ to obtain $S_\lambda(t)=\sum_{0<\gamma\le t}e^{i\lambda\gamma}=-D_\lambda t/(2\pi)+R_\lambda(t)$, with $R_\lambda(t)=O_\lambda(\log(2t))$. Partial summation of this right-closed prefix gives, for $m>1$,

$$
\sum_{\gamma>H}\frac{e^{i\lambda\gamma}}{\gamma^m}
=-\frac{D_\lambda}{2\pi(m-1)H^{m-1}}
 -\frac{R_\lambda(H)}{H^m}
 +m\int_H^\infty \frac{R_\lambda(t)}{t^{m+1}}\,dt .
$$

The last two terms together are $O_\lambda(H^{-m}\log(2H))$. The value $R_\lambda(H)$ accounts for the endpoint even when $H$ equals a zero ordinate. The linear density term is real, so only the cosine tail contains it. [Fixed-frequency Landau sum, Gonek's equation (1)](https://www.sas.rochester.edu/mth/people/faculty/gonek-steve/assets/pdf/8-landau-form.pdf#page=1) · [Original project discussion of the sharp endpoint, #1927](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7290785838)

Pairing positive and negative ordinates gives $E_{k,c}=(4/b)\sum_{\gamma>H}(1-\cos b\gamma)\cos(c\gamma)\phi_k(\gamma)/\gamma^2$. For $p_1$ the tail is

$$
E_{1,c}=\frac8{bd^2}\sum_{\gamma>H}
\frac{(1-\cos b\gamma)(1-\cos d\gamma)\cos(c\gamma)}{\gamma^4}.
$$

The numerator has frequencies $c$, $c\pm b$, $c\pm d$, and $c\pm b\pm d$, all on the grid $\ell+jd$ with $-6\le j\le14$. Only $j=0,8$ can match prime powers. The only matches are $c_L+b-d=\log 9$ for the left window and $c_R-b+d=\log 8$ for the right. Both cosine coefficients are $1/4$.

For $p_2$, the constant in the numerator of $\phi_2$ leaves only $c,c\pm b$. The indices $-5,2,9$ on the left and $-1,6,13$ on the right miss both addresses. The quadratic density still has a corner at its center, so $\phi_2$ retains its leading inverse-square term.

The part containing $\operatorname{sinc}(d\gamma)$ carries an extra $1/\gamma$ and is a sine combination on the same fixed frequency set. The imaginary part of the partial summation formula bounds it by $O(H^{-5}\log(2H))$. In left-to-right order, the bias vectors are

$$
E_1(H)=-\frac{(w_9,w_8)^{\mathsf T}}{3\pi bd^2 H^3}
       +O(H^{-4}\log(2H)),\qquad
E_2(H)=O(H^{-4}\log(2H)).
$$

With fixed windows and backgrounds, the first kernel's recovery bias has a nonzero cubic term. The ratio of the second kernel's recovery bias to the first's, measured in the maximum norm, is $O(\log(2H)/H)$.

`MODEL` To compare the two hypotheses at a finite height $H$, specify a calibrated truncated reading $Y_{k,H}(v)$ for each $v\in\{w,Pw\}$ and define $E_k(H;v)=Y_{k,H}(v)-Av$. The report is $Y_{k,H}(v)+e$, allowing any error in the closed box $\|e\|_\infty\le\eta_{\rm rep}$ with $\eta_{\rm rep}\ge0$. For the actual $\zeta$ spectrum above this gives $E_k(H;w)=E_k(H)$. The swapped hypothesis needs its own specified truncated reading.

`ARGUED` After applying $A^{-1}$, the exact worst error relative to $v$ is $\|A^{-1}E_k(H;v)\|_\infty+7\eta_{\rm rep}/4$. Choose a recovery coordinate with maximal absolute truncation bias. Align the signs of the errors with its inverse row, choosing their overall sign to add to the bias. The report boxes are disjoint exactly when $\|Y_{k,H}(w)-Y_{k,H}(Pw)\|_\infty>2\eta_{\rm rep}$. If only upper bounds on the two bias norms are available, add the larger bound to $\eta_{\rm rep}$ to get a common enclosing radius around the full-reading centers. Disjoint enclosing boxes suffice for discrimination.

`CERT` The table covers the actual ζ spectrum with $w=(\log 2/\sqrt 8,\log 3/3)^{\mathsf T}$, both kernels $k=1,2$, cutoffs $H=128,256,512,1024$, and zero reporting error. Use $144$-bit Arb ball arithmetic in python-flint 0.9.0 and the right-closed prefix of the actual positive ordinates, counted with analytic multiplicity. [144-bit certificate and output](https://github.com/the-omega-institute/trureturing-books/issues/1927#issuecomment-7337956540)

Split the background integral in $s=c+du$ at $u=-8,-7,-6,-1,0,1,6,7,8$. Subtract the finite zero sum and the exact prime-side reading. The table gives rounded values of $\|A^{-1}E_k(H)\|_\infty$.

| Cutoff $H$ | Positive ordinates | Linear density $p_1$ | Quadratic density $p_2$ |
| ---: | ---: | ---: | ---: |
| 128 | 42 | $3.80163748\times10^{-3}$ | $4.86480999\times10^{-3}$ |
| 256 | 111 | $2.08240941\times10^{-4}$ | $4.54990211\times10^{-4}$ |
| 512 | 278 | $8.66065399\times10^{-6}$ | $3.85650966\times10^{-5}$ |
| 1024 | 668 | $2.99785059\times10^{-6}$ | $2.92774175\times10^{-6}$ |

The biases reverse order by size between $H=512$ and $1024$.

[Main result in Prime Frequencies and Clock Filtering](ch03-s04-s04-prime-frequency-clock-filters.md#ou-prime-pair-signed-tail)

::: {.proposition #prop-ou-poisson-tail-prime-cube title="Poisson tail Gram matrices and the six-prime cube" status="written-proof" proof="pf-ou-poisson-tail-prime-cube" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix D, Poisson tail Gram matrices and the six-prime cube" request="https://github.com/the-omega-institute/trureturing-requests/issues/1597"}
Fix a width $a>0$. The full Poisson law assigns weight proportional to $(a^2+\gamma^2)^{-1}$ to the signed ordinates of the actual $\zeta$ zeros, counted with multiplicity. Condition this law on $|\gamma|>H$ and write $F_H(s)=\mathbb E[\cos(s\gamma)\mid |\gamma|>H]$. For any fixed grid of distinct real times $t_1,\ldots,t_d$, let $K_H(i,j)=F_H(t_i-t_j)$. Put $L_H=\log(H/(2\pi))+1$, $B_{ii}=0$, and $B_{ij}=b(t_i-t_j)$ for $i\ne j$, where $b(s)=\Lambda(e^{|s|})e^{-|s|/2}$ and $\Lambda$ vanishes outside the integer prime powers. Then in operator norm,

$$
K_H=I-\frac{B}{L_H}+O(H^{-1}) .
$$

On a fixed grid the error is uniform over every bounded range $0<a\le A$. The Gram matrix of the original full Poisson law on the same grid is strictly positive definite.

Choose $(p_1,\ldots,p_6)=(2,3,5,7,11,13)$ and take as the $64$ time addresses the logarithms $t_S=\log\prod_{i\in S}p_i$ of the squarefree subset products, including $0$ for the empty subset. The nonzero entries of the limit $B=\lim_{H\to\infty}L_H(I-K_H)$ lie exactly on the $192$ undirected edges of the six-dimensional Boolean cube. Its Walsh eigenvalues are $\lambda_\epsilon=\sum_{i=1}^6\epsilon_i(\log p_i)/\sqrt{p_i}$ for $\epsilon\in\{-1,1\}^6$. Their minimum spacing $\Delta$ satisfies the strict bounds

$$
0.0064602246089990<\Delta<0.0064602246089991 .
$$
:::

::: {.proof #pf-ou-poisson-tail-prime-cube}
Use the classical RH input from this section to write the zeros as $\rho=1/2+i\gamma$. Pairing positive and negative ordinates doubles each cosine contribution, so the factor $2$ cancels in the normalized mean over the positive ordinates. [Classical Riemann hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis)

For a fixed nonzero lag $s$, the fixed-frequency Landau tail formula above gives the main density $-b(s)/(2\pi)$. At zero lag, the Riemann–von Mangoldt count gives the main density $\log(u/(2\pi))/(2\pi)$. Write $M_s$ for the cosine sum over the positive tail weighted by $w(u)=(a^2+u^2)^{-1}$, so $M_0$ is the unnormalized tail mass. Bound the two right-closed prefix remainders by $C_s\log(2u)$ and $C_0\log(2u)$ for all $u\ge H$. For $H\ge 2\pi$, partial summation gives an endpoint term and an integral term. Using $w(u)\le u^{-2}$ and $|w'(u)|\le 2u^{-3}$, their combined absolute value is at most $C_jD_H$ for $j=s,0$, where $D_H=(2\log(2H)+1/2)/H^2$.

In the two main-density integrals replace $w(u)$ by $u^{-2}$, using $0\le u^{-2}-w(u)\le a^2u^{-4}$ to bound the error. With $h=L_H/(2\pi H)$, the difference of $M_s$ from $-b(s)/(2\pi H)$ is bounded by $E_s$, and the difference of $M_0$ from $h$ is bounded by $E_0$, where

$$
\begin{aligned}
E_s &= C_sD_H+\frac{b(s)a^2}{6\pi H^3},\\
E_0 &= C_0D_H+\frac{a^2}{2\pi H^3}
       \left(\frac{\log(H/(2\pi))}{3}+\frac19\right).
\end{aligned}
$$

If $E_0<h$, the quotient $F_H(s)=M_s/M_0$ gives

$$
\left|F_H(s)+\frac{b(s)}{L_H}\right|
\le r_s:=\frac{E_s+(b(s)/L_H)E_0}{h-E_0}.
$$

For each fixed lag, $r_s=O(H^{-1})$, uniformly for $0<a\le A$ by bounding the errors with $A$. The diagonal is exactly $1$. The maximum absolute row sum of the symmetric remainder is at most $(d-1)\max_s r_s$, with the maximum over the grid's nonzero lags. This bounds the operator norm, and the single-point case follows directly. The full Gram is an average of outer products of phase vectors, so its quadratic form dominates the positive tail probability times the quadratic form of $K_H$. Since $K_H\to I$, the least eigenvalue of $K_H$ is at least $1/2$ for all sufficiently large $H$. This proves strict positive definiteness of the full Gram.

By unique factorization the ratio of the larger address product to the smaller is an integer prime power exactly when the subsets differ by one prime $p_i$, in which case the ratio is $p_i$. Thus $B=\sum_{i=1}^6[(\log p_i)/\sqrt{p_i}]X_i$, where $X_i$ flips bit $i$. Each bit contributes $32$ undirected edges. The normalized Walsh vector $S\mapsto 2^{-3}\prod_{i\in S}\epsilon_i$ has eigenvalue $\epsilon_i$ under $X_i$. Distinct Walsh vectors are orthogonal by summing over a bit on which their signs differ. They form an orthonormal basis and give the stated limiting spectrum. To enclose each $\log p$, take $140$ terms of the inverse hyperbolic tangent series and bound its remainder by a geometric tail. Enclose $\sqrt p$ by integer square roots. The rational replay sorts the intervals of the signed sums, verifies that they are disjoint, and subtracts adjacent intervals to certify the strict enclosure for the minimum spacing. [Rational replay of the minimum spacing](https://github.com/the-omega-institute/trureturing-experiments/blob/9db4eed870d1fdbce9e1e434148443d8c622c12b/experiments/omega-unification/written-proof-certificates/six-prime-clocks.py)

At a height $H\ge2\pi$ where the prefix bounds hold and $E_0<h$, suppose $63 L_H\max_s r_s<\Delta/2$. Then Weyl's perturbation bound places each ordered eigenvalue of $L_H(I-K_H)$ within $63 L_H\max_s r_s$ of the corresponding eigenvalue of $B$, so the finite-height eigenvalue intervals are disjoint. The certified lower endpoint for $\Delta$ can serve in this sufficient condition.
:::

## Four Gaussian readings at a fixed latitude {#ou-four-gaussian-latitude-inverse}

On the fixed latitude, take a sufficiently small known heat scale $s$, a common cutoff $T\ge4/s$ and the specified drift and background bounds. The four Gaussian spectral readings then control the signed coordinate to within a constant times the reading error. Endpoints related by reflection in the transverse coordinate give the same ideal readings at matched drift and background. [Stability estimate for the four heat readings](appendix-f-finite-cap-heat-traces.md#ou-heat-four-gaussian-latitude)

## Three prime pairs for a Gaussian waist clock {#ou-waist-gaussian-clock-prime-pairs}

The [three-pair Gaussian clock calculation](appendix-g-waist-spin-calibration.md#ou-waist-gaussian-clock-prime-pairs) gives the common error radius for distinguishing the equal-length routes when one prime may fail in each preparation.

## Reading prime powers from click parity after nine laps {#ou-waist-odd-count-single-cutoff}

In the nine-lap, three-slot model, the parity of the click count retains the total variation distance of the full record. An empty window at the same height cutoff calibrates the population odd-count gaps for estimating prime-power weights. [Parity readout, window and cutoff error](appendix-g-two-route-arrival-and-proper-time.md#ou-nine-lap-prime-power-contrast)

## Multiple signals with a shared phase from five prime-clock stations {#ou-prime-stations-with-shared-phase}

`MODEL` Encode two coherent paths as early and late modes $|E\rangle,|L\rangle$. A phase shifter leaves the early path unchanged and multiplies the late path by $z$. Draw $z$ once per batch, apply the same setting to every signal in the batch, and discard the setting label. Compare a phase drawn uniformly on the circle with a draw from five phases at prime $2$, given by $z_j=\exp(i\gamma_j\log 2)$, where $\gamma_j$ is the ordinate of the $j$th positive zero in order of height and $j\in\{1,2,6,7,11\}$. Draw the reference independently after preparing the signals and selecting the gate. Write $M_m=\sum_j w_j z_j^m$ and choose the weights $w_j$ to satisfy $M_0=1,\ M_1=M_2=0$. `CERT` Interval enclosures of the fixed zero ordinates give a unique solution to these equations and establish that all five weights are positive. [Construction of the five positive weights](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7330269339)

`ARGUED` For $r$ signals, the histories with exactly $k$ late paths span the range of the projector $\Pi_k$. Given a joint input $\rho$, the five-point average multiplies $\Pi_k\rho\Pi_\ell$ by $M_{k-\ell}$. The uniform average retains only the blocks with $k=\ell$. The two references agree for every input and measurement exactly when $M_1,\ldots,M_r$ all vanish. If some $M_m$ is nonzero, superpose two histories whose late-path counts differ by $m$ and tune the detector phase to read their interference. The five-point reference therefore implements the exact uniform average on one or two signals, including inputs entangled with an auxiliary system that bypasses the phase shifter.

`ARGUED` Three signals reveal the first difference. Only coherence between $|EEE\rangle$ and $|LLL\rangle$ can distinguish the references. `CERT` Interval arithmetic for the five stations gives $|M_3|\simeq0.694250576$. `ARGUED` Write $p_0,p_3$ for the probabilities of these two extreme histories and $B$ for their off-diagonal input block, which may act on the auxiliary system. The trace distance of the outputs is $D=|M_3|\,\|B\|_1$. The factorization of a positive block matrix gives $\|B\|_1\le\sqrt{p_0p_3}\le1/2$. An equal superposition of the two extreme histories attains $D=|M_3|/2$ by measuring their symmetric and antisymmetric combinations with the phase set by the third moment. Three independent, pure, balanced early–late inputs give $p_0=p_3=1/8$ and hence $D=|M_3|/8$.

`MODEL` Now consider storage with classical flags. For each signal, the early and late coherent storage ports each have unconditional probability $1/4$. Shift the phase only on signals that enter storage, and generate the full set of storage flags before and independently of the common reference draw. Conditional on all three entering storage, the signals remain in a product of pure, balanced early–late states. `ARGUED` The conditional trace distance in that block is $|M_3|/8$. In every other flag block, at most two signals receive a phase shift. Since $M_1=M_2=0$, the two references give identical outputs in those blocks. The trace distance adds over orthogonal flag blocks with their probability weights, so per prepared batch $D=p_{\mathrm{all}}|M_3|/8$, where $p_{\mathrm{all}}$ is the probability that all three are stored. If the three flagged storage operations are also mutually independent, the probability of all three entering storage is $(1/2)^3=1/8$, giving $D=|M_3|/64$. With equal priors the optimal probability of identifying the reference is $(1+D)/2$. If each signal receives its own independent phase draw, every tensor power of the two single-signal channels still agrees. [Three-signal readout and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7330935632)

`MODEL` Keeping one gate bit tests whether the agreement survives a change of observation angle. Let both references phase-shift the same single-signal preparation and report whether $\Re(ze^{-i\theta})\ge0$, counting the boundary as positive. Fix the known direction $\theta$ in advance. `ARGUED` Write $q_\theta$ for the five-point mass in the positive semicircle and $t_\theta=\sum_{j:+}w_jz_j$ for its unnormalized first moment. The corresponding quantities for the uniform reference are $1/2,e^{i\theta}/\pi$. In the positive-flag block, the mass difference determines the diagonal entries of the output difference and the moment difference determines the off-diagonal entries. Align the detector with the phase of the moment difference. The difference map becomes a real linear combination of the identity channel and a sign flip on the late path. The sum of the absolute coefficients gives an upper bound even with an auxiliary system. The two operations send a balanced pure input to orthogonal states, attaining the bound. The negative-flag block has the opposite sign, so the optimal single-signal trace distance is $D(\theta)=\max(|q_\theta-1/2|,|t_\theta-e^{i\theta}/\pi|)$.

`ARGUED` As the direction varies, the selected stations change only at the ten boundary directions $\arg z_j\pm\pi/2$. Within each interval the mass and first moment are constant. To find the extrema of the moment difference, check the endpoints and any directions in the interval parallel or antiparallel to the first moment. `CERT` Using the cited interval enclosures for the ordinates and weights, check each interval and the boundary stations of the closed semicircles. This gives $\min_\theta D(\theta)\simeq0.0683420244$ and $\max_\theta D(\theta)\simeq0.205314841$. At $101.82^\circ$, for example, the positive flag selects stations 2, 6 and 7. Its frequency alone attains the minimum distance. Every fixed direction leaves a detectable difference. `ARGUED` If each batch draws a fresh, uniform, hidden direction and produces a single flag for the batch, every station has positive-flag probability $1/2$. The references then agree exactly on one or two signals. [Ten angular intervals and the single-signal trace distance](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7331287334)

`MODEL` Recording one gate bit for each signal lets a pair of bits and one interference reading separate two kinds of memory. For the first signal draw a uniform hidden direction and independently draw a phase from the chosen reference. For the second, reuse the phase with probability $s$ and the direction with probability $c$. The two decisions are independent, and each quantity that is refreshed is drawn independently. Record the semicircle sign $F_i=\operatorname{sgn}\Re(z_i e^{-i\theta_i})$ for each signal. Prepare $(|EL\rangle+|LE\rangle)/\sqrt2$ and, after the phase shifts, project onto the symmetric and antisymmetric combinations of these histories to obtain $Y=\pm1$. `ARGUED` Phase reuse gives mean interference one. Independent phases give zero because their first moment vanishes, so $\mathbb E Y=s$. Write $G=\mathbb E(F_1F_2)$ and $H=\mathbb E(F_1F_2Y)$. For phases separated by the shorter angle $d$, a common uniform direction gives mean sign product $K(d)=1-2d/\pi$. For independently drawn phases write $g=\mathbb E K(d)$ and $J=\mathbb E[K(d)\cos d]$. Then $G=c[s+(1-s)g]$ and $H=c[s+(1-s)J]$.

`ARGUED` Uniform phases give $g=0$ and $J_0=4/\pi^2$. Substitute the measured $s$ into $W=[s+(1-s)J_0]G-sH$. The uniform reference gives zero for every pair of reuse probabilities. At the five stations $W=c(1-s)[(1-s)gJ_0+s(g+J_0-J)]$. `CERT` Summing over two independent station draws with the cited interval enclosures gives approximately $0.02502656$ and $0.02632536$ for the two coefficients in brackets. Both are positive. `ARGUED` The three population means exclude every uniform-reference reuse model precisely when $c>0,\ s<1$. At $c=0$ the flags are independent and fair. At $s=1$ their conditional distribution is independent of the chosen common station. The full two-signal channels with flags coincide at either boundary. [Paired interference, the continuous reference and the five-station double sum](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7332465176)

## How many copies are needed once the delayed slot is hidden? {#ou-waist-erased-delay-copies}

`MODEL / ARGUED` The four-mode experiment uses one mounting and four independent uniform mode phases shared by all copies. A coherence can survive by following a directed cycle back to its starting mode. Use the [equal-clock waist routes](appendix-a-arc-body-transport.md#ou-body-equal-clock-rate-geodesics) and encode the first fork's outgoing sign in the four-mode state $G_\sigma$ of the [occupation-count example](appendix-h-four-spectrum-clock-readings.md#ou-waist-occupation-count). The angular frequencies $(-\alpha,\alpha,\beta,-\beta)$ come from the first two positive ordinates and their conjugates. Conditional on the spectral times, prepare and evolve the copies independently. Apply one uniform within-port permutation and one diagonal rephasing to the entire block. Conditional on the permutation and the spectral schedule, the phases are independent and uniform on the circle across modes. Both routes use the same law for the entire spectral schedule, drawn independently of the mounting permutation. Retain port identities and store the joint state coherently for a Born measurement. [@thm-ou-ch03-imported-rh] · [@ex-ou-first-two-ordinates-prime-certificate]

The shared rephasing keeps entries whose row and column words have the same mode counts. Fix an orientation of the square. Let $p_j,q_j$ count traversals of edge $j$ in the two directions and let $\ell$ count diagonal slots. Balance at each vertex makes $p_j-q_j$ the same integer $k$ on every edge. The total number of marked factors has the parity of $k$, so only odd $k$ can distinguish the routes. The number of slots is $n=4|k|+2\sum_j\min(p_j,q_j)+\ell$. The full states therefore agree through three copies. A signed term at four or five copies consists of one oriented square and at most one diagonal slot. Its cycle frequencies have multiset $\{-S,-D,D,S\}$ in every mounting, where $S=\alpha+\beta$ and $D=\beta-\alpha$. Exchangeable times give the same averaged phase for every ordering. The two orientation-preserving mountings cancel the two orientation-reversing ones, so the full states agree through five copies.

Delay a specified slot by $\tau$ relative to the common baseline of the other slots, and write $F=\mathbb E[\sin(\alpha\tau)\sin(\beta\tau)]$. For four copies, averaging over the mountings gives signed balanced entries of magnitude $2|F|/16^4$. When $F\ne0$, the $48$ entries lie in six four-dimensional blocks. Each cross block is $ikJ_2$ or its adjoint, with $J_2$ the two-by-two all-ones matrix and $k=2F/16^4$. Each block has nonzero eigenvalues $\pm2k$, so the full trace distance is $12|k|=3|F|/8192$.

Choose the delayed slot uniformly and independently of the mounting permutation, draw its delay $\tau$ independently from the common delay law, and then erase the slot label. For row word $r=(0,2,1,3,0,2)$ and column word $c=(2,1,3,0,2,0)$, the last two slots traverse one edge in opposite directions. Across the four mountings the cycle signs are $(-,+,+,-)$ and the absolute frequencies of the extra edge are $(S,D,D,S)$ in the same order. In the uniform average over the delayed slot the four cycle positions cancel. The other two positions give the entry $2i\,\mathbb E[4(\cos(D\tau)-\cos(S\tau))]/(4\cdot6\cdot16^6)=2iF/(3\cdot16^6)$. The averaged state is permutation invariant, so averaging the effect $(I+i\lvert r\rangle\langle c\rvert-i\lvert c\rangle\langle r\rvert)/2$ over slot permutations preserves its click gap $2|F|/(3\cdot16^6)$. The click gap lower-bounds the full six-copy trace distance.

At six copies the slot count allows one square with two diagonal slots, which still cancels, or one square with a backtrack. Choosing a different orientation or backtrack can reverse the sign or interchange $S$ and $D$, preserving the magnitude. Each of the two orientations and four backtrack edges gives $6!/2!$ slot orders because exactly one directed edge occurs twice. Thus for $F\ne0$ there are $2880$ nonzero entries of equal magnitude in the difference. For these one-delay schedules the full states at four labeled copies and at six unlabeled copies coincide exactly when $F=0$. `NUM` On $[0.08,0.09]$ the two sines are positive and the logarithm of their product is strictly concave. The interval calculation at both endpoints gives $F>0.898$ for any law supported there. Four copies are then necessary and sufficient with the delay label, and six with it erased. With independent blocks sampled under a fixed acquisition law, the click frequency converges to its population probability. [Cycle counts, full-state differences and interval calculations](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7337101770)

## How can one pool of zeros support feedback on a three-slot clock? {#ou-adaptive-three-slot-prime-tails}

The direct and broken routes give the same Hopf endpoint. Within the stated error budget, comparing the tail probabilities of the lower and upper gaps in the calibrated three-slot clock identifies the route. Bounding every possible threshold query at once allows the feedback test to reuse the same spectral sample. [Adaptive thresholds and sample counts](appendix-g-two-route-arrival-and-proper-time.md#ou-three-slot-adaptive-clock-sampling)

## One fixed exchange setting for equal-time routes {#ou-fixed-exchange-recurrent-lags}

For the specified full-spectrum tent window and common lag offsets, recurrent lags allow a fixed exchange analyzer to retain over $99\%$ of the continuously locked gap. [Recurrence and readout bounds](appendix-g-two-route-arrival-and-proper-time.md#ou-recurrent-exchange-phase-estimate)

## Reading two spectral draws through a phase aperture {#ou-app-prime-fresnel-pairing}

Compare two spectral draws at the same aperture settings. Use ideal point endpoints, the one-dimensional free propagator at the midpoint cut, and the Gaussian aperture. [Midpoint cut and aperture calibration](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-native-fresnel-midcut)

<a id="filter-fresnel-prime-tag"></a>

**Can a prime-power phase distinguish a shared absolute ordinate from an independent redraw?** `MODEL` Use the native right corner with a randomized sign for the phase gradient and the matched aperture width $\sigma^2=a$. In the midpoint-cut calibration choose units and settings $M=L=\hbar=K=g=1$, giving $a=\operatorname{artanh}(t^2)$ and $d=\sqrt2\,t/(1+t^2)$. At a given positive ordinate $\gamma$, divide the intensities at the two aperture centers $d,0$ by their respective mask-off intensities, then take the difference. This gives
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

Retain the $668$ terms with $0<\gamma\le H=1024$ for the common draw and the $10142$ terms with $0<\gamma\le H=10000$ for the redraw. Enclose each tabulated height within $3\cdot10^{-9}$. For $H\ge2\pi e$, the tail bound counting multiplicities is $\sum_{\gamma>H}\gamma^{-2}\le L_H$. Use the local recovery formula for $L_T$ at $T=H$. Thus the unnormalized denominator tail for the redraw lies in $[0,2L_H]$ and the signed numerator tail has magnitude at most $2L_H$. For the common draw multiply both bounds by $e^{-aH^2/2+dH}$ since this envelope decreases beyond $H>d/a$. The tail bounds apply to unnormalized sums. A mean conditional on catalogue retention must first be multiplied by its retained weight. Interval division with the enlarged positive denominator and signed numerator includes all omitted zeros in the table. [Odlyzko's zero tables and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Tail bound for positive ordinates](https://doi.org/10.1090/mcom/3652) · [Tail bound in the local recovery calculation](ch03-s04-s09-prime-power-local-recovery.md#prime-local-native-lap-finite-zero-certificate)

<a id="filter-fresnel-finite-mark-couplings"></a>

**If two clocks always give the readings predicted by independent sampling, must the two sampled heights be independent?** `MODEL` Restrict the [cut experiment](#filter-fresnel-prime-tag) to $n$ distinct positive ordinates $\gamma_j$, with the same known strictly positive marginal $p$ on both sides. Let $P_{ij}$ be the probability that the cut uses $\gamma_i$ and the clock uses $\gamma_j$. Write $w(t)_i=W_t(\gamma_i)$ and $c_x(j)=\cos(\gamma_j\log x)$. The reading is $w(t)^TPc_x/(w(t)^Tp)$. Form $A$ from the constant row $\mathbf1^T$ and the clock rows $c_x^T$, and let $r$ be its rank.

`ARGUED` Put $E=P-pp^T$. On any nonempty open interval of arc parameters, all the marks give their independent readings precisely when $EA^T=0$, subject also to the marginal constraint $\mathbf1^TE=0$. For necessity, each $W_t(\gamma_j)$ is real analytic on $0<t<1$. A linear combination vanishing on an open interval vanishes throughout. As $t\uparrow1$, $a=\operatorname{artanh}(t^2)\to\infty$ and $d\to1/\sqrt2$. Divide by $e^{-a\gamma_j^2/2}$ for the smallest height. Only its coefficient survives, multiplied by the positive factor $\cosh(\gamma_j/\sqrt2)-1$. Eliminating heights in order proves linear independence. Each row of the perturbation must therefore lie in $\ker A$. Its first $n-1$ rows can be chosen freely there, and the column sums determine the final row. Strict positivity of the product law gives local dimension $(n-1)(n-r)$ for perturbations with identical readings. For any $m$ prescribed marks, $m+2$ distinct positive heights suffice to obtain different joint laws with the same readings.

`CERT` Take the first four actual positive ordinates with $p_j$ proportional to $(1+\gamma_j^2)^{-1}$, and let the rows of $A$ be $\mathbf1^T,c_2^T,c_6^T$ in that order. Delete column $j$ to obtain $A_{-j}$ and set $b_j=(-1)^{j-1}\det A_{-j}$, $v=b/\|b\|_\infty$. Enclosing $14.134725142,21.022039639,25.010857580,30.424876126$ within $3\cdot10^{-9}$ each puts the signed minors in $(-0.757,-0.756)$, $(1.316,1.317)$, $(-0.736,-0.735)$ and $(0.174,0.175)$ respectively. With $\epsilon=p_4^2/2$ the matrix
$$
 P=pp^T+\epsilon(e_1-e_4)v^T
$$
is strictly positive, and $Av=0$ preserves the marginals and every reading of the two marks. Any three columns in this catalogue are independent. An example supported on a subset of these four heights therefore requires all four. Every nonzero perturbation row changes four cells, and the zero column sums require at least two rows. The displayed perturbation changes exactly eight cells. These counts refer to absolute ordinates. [Odlyzko's zero tables and stated accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

Adding delay $\log11$ gives $1.87664<v^Tc_{11}<1.87665$. At $t=1/64$ alone the difference from the independent reading is $\epsilon(w_1-w_4)v^Tc_{11}/(w^Tp)\in(-0.019114,-0.019113)$. To recover any joint law with the prescribed marginals on these four heights, take the nine combinations of $t=1/10,1/16,1/32$ and $x=2,6,11$. Form $B$ from the row $\mathbf1^T$ followed by the three rows $w(t)^T$, and append $c_{11}^T$ to $A$ to form $C$. Interval substitution gives $0.0062072<\det B<0.0062073$, and $v^Tc_{11}\ne0$ makes $C$ invertible. Multiplying each of the nine readings by its known denominator $w(t)^Tp$ and supplying the known marginals gives all entries of $BPC^T$. Inverting on both sides recovers $P$. Positive four-height joint laws with fixed marginals have nine degrees of freedom, so nine fixed scalar linear readings are also necessary to identify all of them.

<a id="filter-fresnel-nine-readout-errors"></a>

**How accurately can nine intensity ratios determine a single joint probability?** `MODEL` Use the [nine readings on the first four positive zeros](#filter-fresnel-finite-mark-couplings) with the probe matrices and both marginals $p$ calibrated. The tabulated ordinate intervals enclose the amplification for each admissible exact calibration. Keep the clocks $\log2,\log6,\log11$ and take arc parameters $h/10,h/16,h/32$ in that order. Divide each probe row of the preceding matrix $B$ by $w(t)^Tp$ to form $\widetilde B_h$. Delete the first column of each of $\widetilde B_h^{-1},C^{-1}$ to obtain $L_h,R$, respectively. Write $\|A\|_\infty=\max_i\sum_j|A_{ij}|$ and $\|A\|_{\max}=\max_{ij}|A_{ij}|$.

`ARGUED` Let $E$ be the error matrix in the nine normalized readings, with $|E_{rs}|\le\delta$. With the marginals fixed, the error in the recovered probability matrix is $L_hER^T$. Its exact worst-case amplification is
$$
 K(h)=\sup_{\|E\|_{\max}\le1}\|L_hER^T\|_{\max}
     =\|L_h\|_\infty\|R\|_\infty .
$$
Taking absolute values term by term gives the upper bound. For equality, choose the maximum absolute row sum in each factor and use the outer product of those two rows' sign vectors for $E$.

`CERT` At the original scale $h=1$, interval inversion with the preceding ordinate enclosures yields $61.7748<K(1)<61.7751$. The maximizing rows are row three of $L_1$ and row one of $R$. Both have sign vector $s=(-1,1,-1)^T$. For $\delta=10^{-4}$ take the two tables
$$
 P_\pm=pp^T\pm\delta(L_1s)(Rs)^T .
$$
Every entry in both tables exceeds $0.011$, both have marginals $p$, and each of the nine readings differs from its product-law reading by exactly $\delta$ in magnitude. For the third cut height and first clock height, $P_{31}$ differs between the two tables by $2\delta K(1)\in(0.0123549,0.0123551)$. If the observed readings equal those of the product law, either table meets the error budget. Every estimator then incurs error at least $\delta K(1)$ in that cell for one of them. Here $\delta$ bounds errors in the final normalized ratios.

`ARGUED` As $h\downarrow0$, $K(h)=h^{-4}(\kappa+O(h^2))$. Set $\xi_j=\gamma_j^2$, $\mu=p^T\xi$, with powers of vectors taken componentwise. In the normalized row $w(t)^T/(p^Tw(t))$ the coefficients of $1,t^2,t^4$ are polynomials in $\xi$ of degrees one, two and three, with leading coefficients $1/\mu,-1/(3\mu),19/(360\mu)$. Let $J$ have rows $\mathbf1^T,\xi^T/\mu,-(\xi^2)^T/(3\mu),19(\xi^3)^T/(360\mu)$. Replacing these leading monomials by the full coefficient polynomials left-multiplies $J$ by a unit lower triangular matrix. Let $V$ have first row $(1,0,0,0)$ and remaining rows $(0,1,b,b^2)$ for $b=10^{-2},16^{-2},32^{-2}$. Multiplying $\widetilde B_h$ by $V^{-1}$ on the left and dividing the third and fourth rows by $h^2,h^4$ gives the coefficient matrix up to $O(h^2)$. The distinct nodes give invertibility of both $V$ and $J$. The unit lower triangular transformation fixes the last basis vector $e_4$. Delete the first column of $J^{-1}e_4e_4^TV^{-1}$ to obtain $D$. Then $\kappa=\|D\|_\infty\|R\|_\infty$. Maintaining a fixed bound on the cellwise inversion error thus requires a normalized reading-error budget of order $h^4$ at these shrinking arc parameters.

`CERT` For these four specified ordinates, enclose each tabulated value within $3\cdot10^{-9}$. Over this interval box, use the leading coefficients of the Lagrange basis polynomials to enclose $J^{-1}e_4$ and $e_4^TV^{-1}$, and use cofactors and the determinant to enclose $R$. The row-sum norms give $68.0548<\kappa<68.0551$. [Zero table and stated precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="filter-fresnel-gain-budget"></a>

**How much resolution can aperture width or phase gain recover on a shrinking arc?** `MODEL` Use the [same nine normalized intensity ratios](#filter-fresnel-nine-readout-errors) at $t=h/m$ for $m=10,16,32$, adjusting the physical settings at the cut. In the preceding units $a=\operatorname{artanh}(t^2)$ and $d=\sqrt2\,t/(1+t^2)$. Put $v=\sigma^2/a>0$, $b=v/(1+v^2)\le1/2$ and apply the phase gradient $\pm g\gamma$ with equal probabilities. Dividing the intensities at the two aperture centers by their respective mask-off intensities, the Gaussian formula gives the difference
$$
 W(\gamma)=e^{-A\gamma^2}(\cosh(D\gamma)-1),\qquad
 A=bag^2,\quad D=2bdg .
$$
Each clock records $w^TPc_x/(w^Tp)$ with $w_j=W(\gamma_j)$ and the preceding finite catalogue, marginals and clock calibration.

`ARGUED` Allow any positive width and nonzero gain at each of the three settings. Set $r=h\max_m|g_m|$. As $r\to0$, put $\xi_j=\gamma_j^2$ and expand $W/(D^2/2)$ to obtain the vector $\xi+(D^2/12-A)\xi^2+O(r^4)$. Here $A=O(r^2)$, $D=O(r)$, the remainder is uniform over the four heights and all widths, and the $p$-mean tends to $p^T\xi>0$. Let $u_j$ be proportional to $\prod_{\ell\ne j}(\xi_j-\xi_\ell)^{-1}$ with $\max|u_j|=1$. Lagrange interpolation gives $u^T\mathbf1=u^T\xi=u^T\xi^2=0$. The two tables
$$
 P_\pm=pp^T\pm0.005\,u(e_1-e_4)^T
$$
have the same marginals and are strictly positive since $\min p_j>0.108$. Their largest cell difference is $0.01$, yet each of the nine normalized readings differs by only $O(r^4)$. With a fixed gain these candidates persist under any choice of the three aperture widths. Uniformly bounded inverse amplification down to arbitrarily small arcs therefore requires a maximum phase gain of at least order $1/h$.

`CERT` A common physical gain $g=1/h$ across the three settings with matched apertures $\sigma^2=a$ attains that order. Throughout $0<h\le0.1$ each mean contrast $w^Tp$ exceeds $0.3295$, and the nine-reading error amplification defined above is below $68$. To reproduce the uniform bounds put $z=h^2/m^2$ and enclose the whole interval with $1\le\operatorname{artanh}(z)/z\le1+z^2/[3(1-z^2)]$. Use
$$
 A=\frac{\operatorname{artanh}(z)/z}{2m^2},\qquad
 D=\frac{\sqrt2}{m(1+z)} .
$$
Interval evaluation on the four ordinates gives $w^Tp$ and the normalized rows, followed by the inverse row sums. Suppose the marked and unmarked mean intensities at each aperture center have absolute error at most $\epsilon$ in units of its calibrated mask-off intensity. Both the numerator and denominator differences then have error at most $2\epsilon$. Since $|Q_x|\le1$, the cellwise probability error is at most $68\cdot4\epsilon/(0.3295-2\epsilon)$ for $2\epsilon<0.3295$. Both mask-off intensities are at least $1/(e\sqrt2)$ times the open-cut endpoint intensity. At matched width their respective fractions are $1/\sqrt2$ and $e^{-d^2/(2a)}/\sqrt2$, with $d^2\le2a$.

Restoring the length scale $L$, the largest required phase gradient on the catalogue is $\gamma_4/(Lh)$. For a free probe with finite kinetic energy entering the phase element independently of the gradient sign, multiplication by $e^{\pm i\gamma Y/(Lh)}$ shifts transverse momentum by $\pm\hbar\gamma/(Lh)$. Averaging over the two signs increases kinetic energy by $\hbar^2\gamma^2/(2ML^2h^2)$. These are the phase-gradient and probe-energy scales for this resolution.

## How does a smoothed count distinguish split momentum intervals? {#ou-finite-band-variance-gap}

Take the Fourier window $\widehat g(h)=[1-(8h/7)^2]_+^2$. Using the critical-line theorem [@thm-ou-ch03-imported-rh], unfold the positive zeros counted with multiplicity. Smoothing the count with $g$ at an origin drawn uniformly on $[0,T\log T/(2\pi)]$ gives a limiting variance of $49/320$. In the stationary scalar determinantal model of intensity $1$, a fully occupied momentum set $E$ of length $1$ gives $S_E(h)=1-|E\cap(E+h)|$ and variance $V(E)=\int|\widehat g(h)|^2S_E(h)\,dh$. Compare $I=[0,1]$ and $E_\delta=[0,1-\delta]\cup[1,1+\delta]$ for $0<\delta\le1/8$. Both structure factors equal $|h|$ when $2\delta\le|h|\le7/8$. At positive frequencies their difference near zero is a triangle of base $2\delta$ and height $\delta$. Thus $V(I)=49/320$, the variance gap is asymptotic to $2\delta^2$, and the $L^1$ distance to the nearest occupied unit interval is $2\delta$. At the split $\delta=1/8$, the variance gap is $4816531/169414560$. [Band-limited variance derivation and exact calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294519185)

## A two-band click detector under clock jitter {#ou-detector-split-band-click-jitter}

**Detector model.** On the equal-length one-turn and two-turn waist routes, prepare stationary scalar determinantal click processes with occupied sets $E=[0,1]$ and $E=[0,1/2]\cup[1,3/2]$, respectively, and kernel $k_E(r)=\int_E e^{2\pi i u r}\,du$. Before clock displacement, the tent $W(h)=(1-2|h|)_+$ applied to the structure factor $1-|E\cap(E+h)|$ plus the unit atom at zero gives $13/12$ and $7/6$. In common calibrated time units, activate jitter with independent probability $q$ per trial. When active, move each click independently by $+7/16$ or $-7/16$ with equal probability. Otherwise keep its original time. Independently retain each click with probability $0<p\le1$, gate displaced timestamps on $[0,1/2]$, and erase the setting. Integrate the two-point density $1-|k_E(r)|^2$ over pairs of positions before displacement that land in the gate, then average over displacement and retention. At a unique $q\approx0.948135666439$, the two expectations $\mathbb E[N(N-1)]$ agree. The probability of at least two clicks in the first $1/16$ is higher on the one-turn route by more than $p^2/6144$. The band assignment is part of the detector preparation. Testing it with actual zeros requires a calibrated transfer to the readout port. [Montgomery's pair correlation theorem](https://doi.org/10.1090/pspum/024/9944) · [Equal-length waist routes](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Derivation and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342633269)

## Which prime phases escape an endpoint-only test? {#ou-four-multiple-endpoint-only}

`MODEL` Fix a prime $p$ and sample uniformly from the ordinates $0<\gamma\le T$ of nontrivial Riemann zeta zeros, counting multiplicities. The phase in turns is $x=\{\gamma\log p/(2\pi)\}$. A phase passes when $|mx-j|>t$ for $m=1,2,3,4$ and every integer $j$. The instrument applies a prescribed forward displacement of $d$ turns to the same starting phase. Compare testing both endpoints with testing every point of the closed segment. Both readings fail when $x+d>1$. The denominator is the total count $N(T)$ with multiplicity. [Continuous-scan and zero-displacement lengths in `clearance_volume`](https://github.com/the-omega-institute/trureturing/blob/7e4de48a511d408669e5e0ffe7256794091e932f/D5/S3/Observer/Conditioning/FourMultiplePhaseClearance.lean#L210-L215)

`ARGUED` For $0<t<1/7$ and $0\le d\le t/2+\min(t/6,(1-7t)/12)$, the starts that pass both endpoint tests and fail the whole-segment test have total length $2\max(0,d-t/2)$. Reduce $j/m$ to $a/q$. The widest forbidden interval with this center has radius $t/q$. Between neighbors $a/q,b/r$ of the Farey sequence of order four, this leaves an open window of length $(1-(q+r)t)/(qr)$. The shortest of the six windows has length $(1-7t)/12$. The gaps around $1/4$ and $3/4$ have width $t/2$. Every other interior gap is at least $2t/3$ wide and cannot be crossed at $d\le2t/3$. Crossing a closed gap $[u,v]$ requires $v-d<x<u$. The neighboring windows each have length at least $d-t/2$, so in the stated step range each narrow gap contributes a disjoint length $\max(0,d-t/2)$ of starts. The two tests agree through $d=t/2$ and disagree on a set of positive measure just above it. [Original interval derivation](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7377421891) · [Exact check at rational parameters](#ou-four-multiple-endpoint-only-exact)

`ARGUED` Fix $p,t,d$. By the frozen theorem [@thm-ou-ch03-imported-rh], the nontrivial zeros have the form $\rho=1/2+i\gamma$. At each fixed integer $k>0$, take the base $p^k$ in the sharp-cutoff Landau formula and divide by $p^{k/2}$. This gives $\sum_{0<\gamma\le T}e^{ik\gamma\log p}=O_{p,k}(T)$. Negative frequencies follow by conjugation. The multiplicity count $N(T)\sim T\log T/(2\pi)$ makes the average at every nonzero frequency tend to zero. By Weyl’s criterion the lengths of these acceptance and missed-crossing sets, each with finite boundary, are their limiting frequencies among all $N(T)$ ordinates. [Sharp-cutoff formula in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Fixed-frequency argument](https://github.com/the-omega-institute/trureturing/issues/38714#issuecomment-7361978540)

### Exact arithmetic at the chosen step {#ou-four-multiple-endpoint-only-exact}

`CERT` Take $t=1/40$ and $d=1/64$ of a turn. The six open windows have lengths $7/32$, $11/160$, and $7/48$, each appearing twice by reflection. Every window is longer than $d$, so the whole-segment acceptance length is $2(7/32+11/160+7/48)-6/64=371/480$. Each narrow gap adds $1/64-1/80=1/320$ of starts that pass both endpoint tests. The endpoint acceptance length is therefore $371/480+1/160=187/240$. All three fractions use a whole turn as the denominator and apply to this tolerance and step.

`ARGUED` At the same parameters and for any fixed prime $p$, the Landau and Weyl argument above gives limiting acceptance fractions $187/240$ for the endpoints and $371/480$ for the whole segment. The limiting missed-crossing fraction is $1/160$ among the positive zero ordinates counted with multiplicity.

## The lower event and the residual mixed-energy estimate {#ou-three-clock-residual-mixed-energy-calculation}

Fix three distinct primes as clock labels. Put $L=\log T$, take $0<\epsilon<1/2$ and $D^{1-2\epsilon}\asymp L$, and set $\delta=D^{-1-\epsilon}$ and $n=\lceil1/\delta\rceil-1$. At each positive zero ordinate $0<\gamma\le T$, clock $r$ has phase $x_r=\gamma\log r/(2\pi)\bmod 1$ in turns. Before reading the ordinates, choose a set of at most $CD$ centers for each clock, with $C$ independent of $D$. The lower event $E_{\rm lower}$ occurs when all three phases lie within the closed $\delta$ neighborhoods of their respective sets. Circular distance is $\|x-y\|=\min_{j\in\mathbb Z}|x-y-j|$.

One choice is a prescribed denominator $d_r\le D$ for each clock, with grid $\{a/d_r:0\le a<d_r\}$. The [rational-match construction](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-three-clock-infinite-directional-obstruction) uses rational points on the unit circle as centers, so the two coordinates of $e^{2\pi i x}$ admit a common denominator $q\le D$. In the usual parametrization by a reduced slope $a/b$, the denominator before cancellation is $a^2+b^2$, and the common factor is at most $2$. Counting integer pairs with $a^2+b^2\le2D$ and adding the point missed by the parametrization gives $O(D)$ centers. A chord radius of $\delta$ also works for these points because the chord neighborhoods lie inside the circular neighborhoods of radius $\delta$ in turns. The set of all ordinary phase fractions $x=a/q$ with $q\le D$ exceeds the center count used here.

For any of the center sets, let $V$ be its closed $2\delta$ neighborhood. Use the unit-integral Fejér kernel $F_m$ with $m=n+1$. On $\|y\|\le 1/(2m)$ the sine bounds give $F_m(y)\ge4m/\pi^2$. For $x$ in the closed $\delta$ neighborhood, $x-y$ belongs to $V$ throughout that interval since $1/(2m)\le\delta$. Thus $P(x)=(\pi^2/4)(\mathbf 1_V*F_m)(x)$ is at least one on the neighborhood, lies between $0$ and $\pi^2/4$ everywhere, and has degree at most $n$. Its mean is $O(D\delta)=O(D^{-\epsilon})$. Parseval's identity and the uniform bound give squared Fourier norm $O(D^{-\epsilon})$ as well.

Choose any two distinct primes $p,q$ among the three. Write $\lambda=k\log p+\ell\log q$ and $\mu_T(k,\ell)=N(T)^{-1}\sum_{0<\gamma\le T}e^{i\gamma\lambda}$, counting zeros with multiplicity. Take the empirical mean of the product of the two majorants. The constant and axis terms contribute $O(D^{-\epsilon})$ together. An axis term is the constant coefficient of one majorant times the empirical mean of the other majorant minus its constant coefficient. The empirical mean is bounded by the same uniform bound on the majorant. Cauchy–Schwarz bounds the high mixed contribution by $O(D^{-\epsilon}\sqrt S)$, where $S$ sums $|\mu_T(k,\ell)|^2$ for $1\le |k|,|\ell|\le n$ and $|\lambda|>L$.

The low mixed modes satisfy $\sum_{1\le|k|,|\ell|\le n,\ |\lambda|\le L}|\mu_T(k,\ell)|=O_M(L^{-M})$ for every fixed $M>0$. With classical RH, normalize the sharp-height Landau formula by $\sqrt{x}N(T)$ at $x=e^{|\lambda|}$. The bound $|\lambda|^{-1}\le L^{O(1)}$ for the two fixed prime logarithms leaves a remainder of $O(L/\sqrt T+T^{-1}L^{O(1)})$. For $|\lambda|\le C\log L$, the nearest prime power $Q$ satisfies $Q\le 2x$. Unique factorization gives $|\lambda|-\log Q\ne0$ for mixed modes. The Baker–Wüstholz bound gives $\bigl\lvert|\lambda|-\log Q\bigr\rvert\ge\exp[-O((\log L)^2)]$. The estimate $|J_T(v)|\le 2/|v|$ now makes the normalized prime-power term smaller than any fixed inverse power of $L$. For $C\log L<|\lambda|\le L$, $|J_T(v)|\le T$ gives $O(e^{-|\lambda|/2})$. Since $n=L^{O(1)}$, choosing a sufficiently large fixed $C$ proves the sum bound. The event fraction is therefore $O(D^{-\epsilon}+D^{-\epsilon}\sqrt S)$ and tends to zero if $S=o(D^{2\epsilon})$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [The sharp-height Landau formula](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) · [Baker–Wüstholz bound for logarithmic forms](https://doi.org/10.1515/crll.1993.442.19)

The same sharp-ordinate Landau formula controls a larger part of this required energy. For $L<|\lambda|\le W_A=2L-A\log L$ it gives
$$
|\mu_T(k,\ell)|^2\ll e^{-|\lambda|}+L^2 e^{|\lambda|}/T^2.
$$
The first term bounds the prime-power main term even without a near-prime separation estimate. For each $k$, the positive and negative $\lambda$ ranges consist of progressions of step $\log q$. The geometric sums bound their first term by $O_q(e^{-L})$ and their second term by $O_q(L^2e^{W_A}/T^2)$. Therefore the total energy for $L<|\lambda|\le W_A$ is $O(n/T+nL^{2-A})$.

The remaining part can be tested on zero differences. For the distinct ordinates $t_1<\cdots<t_J$, let $K_{ij}=\exp(-|t_i-t_j|/h)$. If $r_j=\exp(-(t_{j+1}-t_j)/h)$, the inverse quadratic form is
$$
v^*K^{-1}v=|v_1|^2+\sum_{j<J}\frac{|v_{j+1}-r_jv_j|^2}{1-r_j^2}.
$$
This follows by factoring the covariance of $Y_{j+1}=r_jY_j+\sqrt{1-r_j^2}\,Z_{j+1}$ for independent variance-one innovations. Cauchy–Schwarz in this covariance gives $|\sum_j u_j|^2\le C_h u^*Ku$ with the sharp constant $C_h=1+\sum_{j<J}(1-r_j)/(1+r_j)\le 1+T/(2h)$. Take $u_j=m_j e^{it_j\lambda}$, where $m_j$ is the multiplicity at $t_j$. Write $B_h$ for the mean of $u^*Ku/N(T)$ over the mixed frequencies with $|\lambda|>W_A$. For $0<h\le T$ the residual energy is $O(n^2 B_h/(hL))$. For a fixed $\eta>0$, choose $A$ large enough that the intermediate strip contributes $O(D^{2\epsilon-\eta})$. At $h=D^{1+2\epsilon+\eta}$, a bound of $B_h=O(1)$ would also give residual energy $O(D^{2\epsilon-\eta})$. The event bound above then gives a fraction of $O(D^{-\epsilon}+D^{-\eta/2})$. Establishing this growing-scale average for actual zeros remains open.

## Calibrating four prime readings in a wide window {#ou-wide-window-four-prime-calibration-calculation}

The two equal-length waist routes have the same ordered endpoints and use the same four prime channels. Exact phase ratios separate their ideal readings at fixed heights. In the wide-window experiment, sampling the height and applying the specified correlated calibration corrections can give the two routes identical report laws. [Four-channel preparation, window and calibration bounds](appendix-a-waist-design-corrections.md#ou-waist-wide-window-prime-share-calibration)

## Can three cross-port powers recover an eight-point preparation? {#ou-eight-ordinate-cross-port-powers}

Calibrate the eight frequencies as $x_j=\gamma_j/44$ from the first eight positive ordinates and subtract their mean. Then assume that each port spectral atom is positive semidefinite of rank at most one, its diagonal weights are known, and the mixed moments of degrees zero through four vanish. The cross-port powers at times $1,2,3$ determine the mixed weights up to a common phase. For any preset pair of times, some admissible common diagonal weights allow two preparations inequivalent under common phase to give identical powers. [Two-port inversion and error bound](appendix-a-waist-design-corrections.md#ou-coherent-eight-ordinate-inversion)

## How much coherent phase do three-point correlations recover? {#ou-determinantal-phase-recovery}

In the stationary scalar determinantal model, two-point readings give the squared modulus of the kernel. The curvature as two of three probes coalesce also constrains its phase. Suppose every candidate law has finite absolute moments of all orders. The local readings determine the centered moments up to a single reflection common to all orders. If the moment sequence is determinate, the readings recover the centered law up to that reflection. Recovering the original mean requires a separate location reading. A three-band construction illustrates when more probes are needed. [Phase recovery, three-band examples and probe spacings](appendix-d-agreement-counts-and-height-reuse.md#ou-determinantal-phase-recovery-derivation)

## Euler factors and zero-height cutoffs

**A prime-power weight outside the open critical strip.** Let $L_2(z)=\zeta(z)(1-2^{-z})$ be the principal Dirichlet $L$-function modulo $2$. The extra factor is nowhere zero in the open strip, so the two lists of zeros agree with multiplicities. The frozen Riemann Hypothesis theorem gives $\rho=1/2+i\gamma$ for these common zeros. The two sources therefore give identical normalized centered Poisson readings at each shared lag and width $\eta>0$. [Frozen Riemann Hypothesis theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Positive-lag explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`MODEL` Take $p_0=(4+2i+2j+k)/5$, $p_1=ip_0i^*$ and $p_2=kp_0k^*=jp_1j^*$. Compare the direct short arc from $p_0$ to $p_2$ with the two orthogonal legs through $p_1$. Fix $u=(1+i+j+k)/2$ and use the squared projections of the Hopf vector $G(q)kG(q)^*$ onto the $k$ axis and its orthogonal complement, where $G(q)=uqu^*$. Both routes end at $p_2$ and give the memory reading $(9/25,16/25)$. Use a common constant speed and choose a common affine calibration of travel duration so that the window is centered at $\log 8$ on the direct arc and $\log 6$ on the broken route. [Direct and broken routes with native half-turns](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-direct-broken-frame-alias)

Set $\ell=\log2$ and $d=\ell/64$. Test the prime-power measure with $g_c(s)=e^{s/2}\max(1-|s-c|/d,0)$ and divide by $\ell$. The direct window contains only $8=2^3$. The broken window contains no prime powers. After deleting the Euler factor at $2$, both retained scores are zero. Given separate access to the boundary term, sum $\widehat g_c(w)=\int g_c(s)e^{iws}\,ds$ at the complex centered coordinates $w=2\pi n/\ell+i/2$ and divide by $\ell$. The Fourier series of the periodization of $e^{-s/2}g_c(s)$, evaluated at zero, gives $1$ on the direct route and $0$ on the broken route. Using just the real ordinates would multiply the direct boundary score by $\sqrt8$.

Suppose the preparation uses $\zeta$ with a fixed fraction $t$ and $L_2$ otherwise, and reports the normalized means of the retained and boundary scores separately. The direct route gives $(t,1-t)$ and the broken route gives $(0,0)$. For fixed $t$, the routes remain distinguishable for absolute error per coordinate below $\max(t,1-t)/2$. The smallest tolerance across all mixing fractions is $1/4$. At $t=1/2$, an error of $1/4$ allows both routes to report $(1/4,1/4)$. The sum is already determined by the common full spectrum together with the pole and gamma background and retains the route distinction alone. Keeping only $|n|\le128$ in the boundary term still gives a gap of at least $0.94993934$ between the summed scores. [Boundary term derivation and interval check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300724382)

Now impose a height cutoff within a single zero spectrum. On the signed Poisson zero spectrum with center $u$ and half-width $a$, the three-gate reversal contrast is $\sum_{k=0}^{6} b_k\mathbb E\cos(kt\gamma)$ with $16(b_0,\ldots,b_6)=(3,-9,9,-4,3,-3,1)$. The full-spectrum small-gain result in the chapter gives leading term $At(3/32)\log(65536/28125)$. We now track the mass lost at the cutoff.

`ARGUED` How much zero bandwidth does an instrument need to read the positive full-spectrum signal at small phase gain? Put $t=\pi h/3>0$ and $L=\log(1/t)$. Accept the labels $|\gamma|\le H$ and renormalize, writing $\Delta_{u,H}(h)$ for the resulting contrast. Keep the center $u$ and width $a$ fixed. If $tH/L\to c\in(0,\infty)$, then

$$
\lim_{t\downarrow0}\frac{\Delta_{u,H}(h)}{At}
=\frac{3}{32}\log(65536/28125)-\frac{3}{16\pi c},
\qquad A=a/Z_a(u).
$$

Hence for $c>2/(\pi\log(65536/28125))$ the truncated spectrum eventually gives a positive contrast, and for $0<c<2/(\pi\log(65536/28125))$ it gives a negative one. The phase bandwidth $tH$ grows logarithmically on this discrimination scale.

Pair the signed ordinates in the rejected tail. Their normalized weight at a positive height is $2A/\gamma^2+O(\gamma^{-4})$. The positive zero count $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$ gives a nonoscillatory tail mass of $A(\log(H/(2\pi))+1)/(\pi H)$ to leading order, with error $O(\log H/H^2)$. Multiplying by the gate contrast's constant harmonic $b_0=3/16$ produces the second term of the limit. For each $1\le k\le6$, integrating $\cos(ktx)$ against the smooth weighted density by parts gives $O(\log H/(tH^2))$. Stieltjes integration by parts against the counting error bounds its boundary and derivative terms by $O(\log H/H^2+t\log H/H)$. Both contributions are $o(t)$ at the specified scale. The kernel remainder contributes only $O(\log H/H^3)$. Subtract this tail from the full contrast above. The accepted mass tends to one, so its renormalization preserves the limit. At the critical constant this limit is zero and the leading term alone gives no sign.

`ARGUED` How much further must the zero bandwidth extend at its critical scale? Keep $L=\log(1/t)$ and put $b_0=3/16$, $C=(3/32)\log(65536/28125)$ and $c_*=b_0/(\pi C)$. Set the phase cutoff $T=tH=c_*(L+\eta\log L+s)$ for fixed $\eta,s$. Write $W(T)=\sum_{k=1}^6 b_k\sin(kT)/k$. Then

$$
\frac{L\Delta_{u,H}(h)}{At}
=C[(\eta-1)\log L+s-1-\log(c_*/(2\pi))]
+\frac{W(T)}{\pi c_*^2}+o(1).
$$

Thus at $T=c_*L$ the truncated reading is eventually negative, while $\eta>1$ gives an eventually positive reading. On the finer scale $\eta=1$, $s=1+\log(c_*/(2\pi))$, the sign depends on the phase at the band edge. In fact $W(\pi/2)=-31/60$ and $W(3\pi/2)=31/60$. Since $T$ increases continuously and without bound for sufficiently large $L$, two sequences of gains decreasing to zero can retain the respective signs.

To see the edge term, integrate the smooth tail of each nonconstant harmonic by parts once more. Write $f(x)=\log(x/(2\pi))/x^2$. The leading term of $\int_H^\infty f(x)\cos(ktx)\,dx$ is $-f(H)\sin(kT)/(kt)$. Its remainder is bounded by a constant times $\log H/(t^2H^3)$ because $f'$ is eventually monotone and tends to zero. After division by $t$ the remainder is $O(L^{-2})$. The previous zero-counting error and the full-spectrum small-phase remainder are both $o(1/L)$ after this normalization. The unnormalized accepted reading divided by $At$ thus equals

$$
C-\frac{b_0}{\pi}\frac{L+\log T-\log(2\pi)+1}{T}
+\frac{L+\log T-\log(2\pi)}{\pi T^2}W(T)+o(1/L).
$$

The expansion uses the original spectrum's unit total mass. The rejected mass is $O(t)$, so restoring the conditional normalization changes only the higher-order remainder.

<a id="ou-shared-prime-power-unordered-ports"></a>

**Unordered ports on a shared prime-power clock (`MODEL / ARGUED / CERT`).** Use even windows narrow enough to isolate each $n=p^k$ with $p=2,3,5,7$ and $k=1,2$. Add the completed explicit formulas for two primitive Dirichlet factors unramified at these primes, with their known backgrounds subtracted and the local determinants supplied exactly. Use [@thm-ou-ch03-imported-rh] for the separate zeta and Dirichlet critical-line inputs. Write $a,b$ for the local character values and $B_k=\operatorname{Re}(a^k+b^k)$ for the normalized even residue. The determinant $ab$ gives $|a+b|^2=2B_1^2-B_2-2\operatorname{Re}(ab)$. Since $|a^2+b^2|^2=(|a+b|^2-2)^2$, each prime supplies a positive gain. Use $G=(\log p)^2p^{-k}|a^k+b^k|^2$ at each address. Take the equal-length waist routes with the second one-turn corner and let $\beta$ be their terminal pointer separation. For this corner $(\cos\beta,\sin\beta)=(47959,9240)/48841$, so $\beta\notin(\pi/2)\mathbb Z$. At a multiple of $\pi/2$ the ports would merely coincide or exchange places at every phase. The instrument supplies the common phase $x=\phi+\tau\log n$. The two routes give the same unordered pair $\{G\cos^2 x,G\sin^2 x\}$ at phases $x$ and $x-\beta$ exactly when $2x-\beta$ is a multiple of $\pi/2$, provided $G>0$. [Waist transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

At the first positive zeta ordinate $\tau=\gamma_1$ from [@ex-ou-first-two-ordinates-prime-certificate], the 24 pairs of addresses from different primes have $2\gamma_1\log(n/m)$ at distance greater than $0.024960$ radians from $(\pi/2)\mathbb Z$. Each candidate can have one whole prime block replaced, at possibly different primes. Two live blocks at distinct primes still survive, and a common $\phi$ cannot make both blind. For a concrete collision, use $\zeta$ and the primitive quadratic character modulo $677$. The four primes are nonresidues, so only $4,9,25,49$ have positive gains in this bank. With a cap of $48$ and the blocks at $2,3$ removed from the comparison, only $25$ remains and $\phi=\beta/2-\tau\log25$ makes it blind. At cap $49$ a continuously adjustable clock $\tau=\pi/(8\log(7/5))$ makes both $25$ and $49$ blind when $\phi$ is again chosen as $\beta/2-\tau\log25$. If each route can fit its own origin, shifting one by $\beta$ makes every reading agree. [Derivation and interval certificate](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7359668134)

<a id="ou-registered-two-row-height"></a>

**How high must two readings reach when the origin law can vary?** `MODEL` On the unit round three-sphere, the direct arc from $1$ to $Q=(1+i+j+k)/2$ and the two orthogonal legs through $(1+i)/\sqrt2$ give the same terminal Hopf reading $Qi\bar Q=j$. Assign the routes signs $\sigma=+1,-1$ and use a separate instrument to encode the sign in the log-delay $t=H(B+\sigma Z)$, with $H=1/16$, $|B|\le3/8-\eta$, and $\eta>0$. Independently of $B$, draw $Z$ from $(-1/4,1/8,3/8)$ with probabilities $(2/5,1/2,1/10)$, respectively. The routes use the same two labeled readings. Each route can fit its own origin law, positive gain, and additive offset, with the gain and offset shared by its two rows.

`ARGUED` By classical RH [@thm-ou-ch03-imported-rh], use the actual signed zero ordinates $\gamma$ with multiplicities $m_\gamma$. Each row is the population reading $\operatorname{Re}\sum_{|\gamma|\le T}m_\gamma c_\gamma\,\mathbb E e^{i\gamma t}$ with budget $\sum_\gamma m_\gamma|c_\gamma|\le1$. Put $n=\lceil\log_2(1/\eta)\rceil\ge64$. At $T=256\cdot113/(Hn\eta)$, two rows can be chosen whose difference before gain always has sign $\sigma$ and magnitude greater than $1/(40Cn)$, where $C$ is independent of $\eta$. Subtracting the rows cancels their shared offset, and positive gain preserves the sign. If the gain is at least $g_0>0$, an absolute report error strictly below $g_0/(80Cn)$ per row also preserves the sign.

Start with an odd step function whose six positive-side cells of width $1/8$ have values $(2,3,3,-2,-4,3)$ and whose exterior values are zero. Widen the smoothing radius of the prime-$2$ window from $\eta$ to $n\eta/2$. Put $D=H/8$ and $d=Hn\eta$. The odd function $U(x)=x(\sin x/x)^4$, extended by $U(0)=0$, gives the correction $F_d(t)=64\sum_{q=-6}^6 c_q U((t-qD)/d)$. Take $c_{-q}=c_q$ and $(c_0,\ldots,c_6)=(5,2,-1,-6,-3,10,-33)/40$. Replacing $q$ by $-q$ in $F_d(-t)$ and using the oddness of $U$ gives $F_d(-t)=-F_d(t)$.

Let $kD$ be a grid point nearest to $HB$. The three clock shifts on the plus route are $-2D,D,3D$, so the nearest translates share the argument $(HB-kD)/d$. After removing the common factor $64$, their mean coefficient is $(4c_{k-2}+5c_{k+1}+c_{k+3})/10$. Substitution gives $(1,0,0,0,0,0,-1)/10$ in order for $k=-3,\ldots,3$. Just inside the left boundary the argument is positive, and just inside the right boundary it is negative. Both surviving terms thus compensate for smoothing across the boundary. The remaining translates are controlled by $64\sum_{q=-6}^6|c_q|=184$ and $|U(x)|\le |x|^{-3}$ for $x\ne0$. The explicit formula isolates the prime $2$, and a band-limited kernel transfers the continuous-frequency correction to the actual ordinates. At $\eta=2^{-68}$ the sufficient cutoff is about $2.009\times10^{24}$. Before rounding it is exactly $1/34$ of the sufficient cutoff from smoothing at radius $\eta$ alone. [Construction, spectral budget, and rational calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7300020017)

For the lower bound, each route may take $B=-\sigma(1-8\eta/3)Z'$, with $Z'$ an independent copy of $Z$. Swapping $Z,Z'$ on the minus route couples the two delays at mean distance $13\eta/300$. With unit gains and the same offset, every admissible row differs by at most $13\eta T/300$ between routes, so an absolute report error of $13\eta T/600$ permits coordinatewise midpoint reports. To guarantee that the two records differ by at least $\kappa/n$ in their largest coordinate, for fixed $\kappa>0$, one needs $T\ge300\kappa/(13\eta n)$. Together with the construction, the least height for a margin of order $1/n$ in the rows before gain scales as $1/(\eta n)$. For a uniform margin in the raw reports one also needs a gain floor $g_0>0$. The two within-route contrasts then have opposite signs and magnitudes greater than $g_0/(40Cn)$, so the report vectors are more than $g_0/(40Cn)$ apart in the maximum norm. With a common offset and gain $\kappa/(4n)$ on both routes, the unit row budget bounds every report-coordinate difference by $\kappa/(2n)$ at every cutoff. At $\eta=0$, exchangeability makes the two delay laws identical.

<a id="ou-two-clock-jensen-cutoff-proof"></a>

**How high must the zero cutoff be to compare a mixture of spectral readings with a reading at the mean rate?** `MODEL` The two legs have equal durations and use a common rate scale. Assign rates $(0,1)$ or $(1,0)$ with equal probability. Sample one leg, multiply its rate by the common probe delay $t>0$, and read the spectral response at the resulting argument $0$ or $t$. A second protocol applies the mean rate $1/2$ and reads at $t/2$. For fixed spectral width $\eta>0$, the raw paired-zero response is $Y_H(s)=2\sum_{0<\gamma\le H}\cos(s\gamma)/(\eta^2+\gamma^2)$ with positive ordinates counted with multiplicity. The difference in expected readings is $\Delta_H(t)=(Y_H(0)+Y_H(t))/2-Y_H(t/2)$. A single coherent clock accumulating the rates over total delay $t$ would give the endpoint reading $Y_H(t/2)$ for either assignment. Once the cutoff retains a positive ordinate, normalization divides both protocol readings by the same $Y_H(0)>0$.

`ARGUED` Put $L=\log(1/t)$ and take exactly $H=\kappa L/t$ with fixed $\kappa>0$. As $t\downarrow0$,
$$
\frac{\Delta_H(t)}{t}=\frac{\log 2}{4}-\frac{1}{2\pi\kappa}
-\frac{\log L}{2\pi\kappa L}+O_{\eta,\kappa}(L^{-1}).
$$
The contrast is eventually positive for $\kappa>2/(\pi\log 2)$ and eventually negative for $0<\kappa\le 2/(\pi\log 2)$. The sign at equality uses the specified exact cutoff. If only $Ht/L\to\kappa$, the first two terms still give the limit.

For the full spectrum $Y=Y_\infty$, the [unit-width expansion at zero delay](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-law-local-logarithm) gives $Y(s)=Y(0)+s\log(s)/2+B s+O(s^2)$. Changing the fixed width changes each weight by $O_\eta(\gamma^{-4})$, so the difference series has a uniformly absolutely convergent second derivative and the expansion still holds. Substituting $t$ and $t/2$ cancels the linear term and gives $\Delta_\infty(t)=t\log(2)/4+O_\eta(t^2)$.

Write $R_H(s)=Y(s)-Y_H(s)$. Applying the multiplicity count $N(x)=x(\log(x/(2\pi))-1)/(2\pi)+O(\log x)$ on $(H,\infty)$ gives $R_H(0)=(\log(H/(2\pi))+1)/(\pi H)+O_\eta(\log H/H^2)$. Both $s=t$ and $s=t/2$ admit the [tail estimates above](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail). One integration by parts in the cosine integral of the smooth main density gives $O(\log H/(sH^2))$. Stieltjes integration by parts against the counting remainder bounds the boundary and differentiated weight terms together by $O_\eta(\log H/H^2+s\log H/H)$. Thus each oscillatory tail is $O_{\eta,\kappa}(t/L)$. Subtract $(R_H(0)+R_H(t))/2-R_H(t/2)$ from the full contrast and use $\log H=L+\log L+\log\kappa$. The threshold tests this combination of preparation and spectral readout. A proper-time interpretation needs an additional calibration.

The same tail estimate also applies to a clock interrupted by a projection at a path junction.

**A corner-projection experiment (model example, ARGUED).** Use the direct route $1\to-j$ of gate $143$ and the broken route $1\to k\to-j$ of two successive gates $210$, with the speed schedules giving equal arrival events and proper times. Carry a coherent clock independent of the spinor motion, with phase advance proportional to proper time. By the frozen classical RH theorem [@thm-ou-ch03-imported-rh], the nontrivial zeros have real part $1/2$. For this clock preparation, assign each signed mode at a positive height $\gamma\le\Gamma$ weight $m_\gamma/(2Z_\Gamma\gamma^2)$, where $m_\gamma$ is analytic multiplicity and $Z_\Gamma=\sum_{0<\gamma\le\Gamma}m_\gamma/\gamma^2$. Project onto the prepared line at the endpoint of the direct route and at both the corner and endpoint of the broken route, leaving the prescribed motion intact. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Gates and speed schedules](ch03-s04-poisson-preparations-and-clock-readouts.md)

Put $F_\Gamma(t)=Z_\Gamma^{-1}\sum_{0<\gamma\le\Gamma}m_\gamma\cos(\gamma t)/\gamma^2$, where $t$ is the total phase time. Each leg of the broken route takes half the proper time, giving unnormalized return amplitudes $F_\Gamma(t)$ and $F_\Gamma(t/2)^2$. For a preparation retaining just one conjugate pair with the input bracket $14.134724\le\gamma\le14.134726$, at $t=0.01$ the direct-minus-broken amplitude is $-\sin^2(\gamma t/2)$, between $-0.0050$ and $-0.0049$. Every fixed nonempty cutoff also gives a negative difference at sufficiently short times.

Write $D_\Gamma(t)=F_\Gamma(t)-F_\Gamma(t/2)^2$, $Z=\lim_{\Gamma\to\infty}Z_\Gamma$ and $L=\log(1/t)$. The full spectrum reverses the short-time contrast, giving $D_\infty(t)\sim t\log 2/(4Z)$. As $t\downarrow0$ with $\Gamma t/L\to\lambda>0$, we have $ZD_\Gamma(t)/t\to(\log 2)/4-1/(2\pi\lambda)$. The leading discrimination threshold for equal legs is therefore $\lambda_*=2/(\pi\log 2)\approx0.91845$. The tail estimate uses the harmonic $1-2\cos(v/2)+\cos v$, and the product of the two single-leg losses is $O(t^2L^2)$. At $\Gamma t=\lambda_*(L+\kappa\log L+O(1))$, the eventual sign for fixed $\kappa\ne1$ is the sign of $\kappa-1$. [Derivation and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298714079)

Move the extra check on the broken route to a fraction $a\in(0,1)$ of the total proper time, allowing it to occur away from the corner. Both routes use the same coherent source, calibrated phase advance and ideal projections. A trial succeeds if every check returns the initial-state line. Counting over all initial trials, the success probabilities are $F_\Gamma(t)^2$ with the terminal check alone and $[F_\Gamma(at)F_\Gamma((1-a)t)]^2$ with the extra check. At sufficiently short phase times both return amplitudes are positive, so squaring preserves the sign of their difference when taken in the same order.

Use $\Gamma=L/t$ for both check times. Subtract the terminal-only success probability from the success probability with the extra check and divide by $t/Z$. The result tends to $1/\pi-(\log 2)/2\approx-0.02826370$ for $a=1/2$ and to $1/\pi-\log 2+(3/8)\log 3\approx0.03714231$ for $a=1/4$. At this cutoff the midpoint check lowers the success probability and the quarter-time check raises it for sufficiently small $t$. [Derivation and independent calculation for the choice of check time](https://github.com/the-omega-institute/trureturing-books/issues/6171#issuecomment-7370271527)

<a id="ex-ou-waist-frequency-sign-pairing"></a>

**Two fair clicks on equal-length waist routes (model example, ARGUED).** On the round waist put $x=\sin(\pi/8)$, $y=\cos(\pi/8)$, $A=yi+xk$ and $D=yj+xk$. The great-circle paths $A\to k\to D$ and $A\to i\to j\to D$ make one and two right turns, respectively, and both have angular length $3\pi/4$. In static product spacetime a simultaneous start at the same constant subluminal speed gives a common arrival event and equal proper times. Transport the initial pointer $j$ along each path to obtain the orthogonal arrival directions $xj-yk$ and $-i$. A shared isometric calibration encodes them as $e_1^+$ and $e_2^+$ in a four-mode clock. Use classical RH [@thm-ou-ch03-imported-rh] to place the two conjugate zero pairs at $1/2\pm\mathrm i\gamma_j$, where $\gamma_1,\gamma_2$ are the first two distinct positive ordinates. At phase lag $h$ the clock multiplies $e_j^\pm$ by $e^{\pm\mathrm i\gamma_j h}$, with the same conversion from elapsed proper time on both routes. [Waist transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) · [Tabulated ordinates](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-native-real-echo-blind-order)

For a permutation $\pi$ of the two indices, pair $e_j^+$ with $e_{\pi(j)}^-$ and let the two detector outcomes project onto the spans of the sum and difference directions $(e_j^+\pm e_{\pi(j)}^-)/\sqrt2$, respectively. Apply the same ideal projective measurement twice with free evolution of lag $h$ in between. Keep only the two signs in order from each trial. The first click projects the initial positive mode onto a superposition of the paired modes. At the second click their relative phase gives match probability $(1+\cos((\gamma_j+\gamma_{\pi(j)})h))/2$. Each click has fair sign probabilities when read on its own. Free evolution preserves the positive-frequency plane, on which both single-click effects are half the identity. A detector whose states stay in that plane with these fixed effects gives four equally likely ordered pairs. Crossing the negative partners gives both routes the frequency $\gamma_1+\gamma_2$, so their joint laws coincide at every common lag. At $h=1/20$ the common law is about $0.09298$ from the uniform law in total variation.

`CERT` With same-height pairing and nominal lag $h_0=1/20$, the match probabilities differ by about $0.33171$. A match and a mismatch each split equally between their two ordered records, so the match bit retains the full total variation. If the lag on each route can shift independently by up to $0.001$, with each lag fixed independently of the first sign, the separation still exceeds $0.29938$. Cosine is strictly decreasing over the phase range up to the first overlap, which occurs when $2\gamma_1(h_0+\varepsilon)=2\gamma_2(h_0-\varepsilon)$. The smallest lag-error radius that allows the laws to coincide is thus $h_0(\gamma_2-\gamma_1)/(\gamma_2+\gamma_1)\approx0.00979515$. At lag-error radius $0.001$, the smallest absolute reporting-error radius per match probability that allows a common report is half the minimum gap, about $0.14969017$. [Derivation and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7346198927)

<a id="ou-unread-waist-terminal-pass"></a>

**Distinguishing waist routes by the last projection alone.** `MODEL` If the intermediate projections still take place but only the last result is reported, a trial can count as a pass even if it left the prepared line and returned later. Take the rational one- and two-turn routes of equal length on the waist sphere. They depart from the same point at the same constant subluminal speed, with instantaneous turns and no stops, so they have the same arrival event and elapsed proper time. Parallel transport the same initial pointer along both routes. Choose the corner giving the smaller terminal angle $\Delta$, with squared chord length $17056900/1895470369$, so $u=\sin^2(\Delta/2)=4264225/1895470369$. [Equal-length waist routes and rational chord lengths](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

A shared analyzer sets the one-turn arrival azimuth to zero and encodes azimuth $\varphi$ as $e^{i\varphi J/2}\psi_H$. Here $J$ multiplies by the sign of the ordinate and $\psi_H$ is the unit preparation above with multiplicity-weighted inverse-square weights and cutoff $H$. Let $P$ project onto its line and $Q=I-P$. Apply the binary Lüders measurement at arrival and after each of $n$ equal phase gaps $h=T/n$, for $n+1$ checks in all. After arrival both routes use the generator $G$ that multiplies by the signed ordinate, with step evolution $W=e^{ihG}$. Each unread projection updates $\rho$ to $P\rho P+Q\rho Q$. This block formula follows from the finite-dimensional partial-trace identity for a recording register. [Marginal identity for unread records](lean:D5/S3/Quantum/Decoherence/NonselectiveMarginalization.nonselective_recording_marginal)

`ARGUED` Since $J\psi_H\perp\psi_H$, the unread arrival projection gives weights $\cos^2(\varphi/2),\sin^2(\varphi/2)$ on the two starting directions $\psi_H,J\psi_H$. Let $p_P,p_Q$ be the respective last-pass probabilities starting from these unit states. Counting all launches, the one-minus-two-turn gap is $g_n=u(p_P-p_Q)$. If every check must pass, the gap is $u|a|^{2n}$, where $a=\langle\psi_H,W\psi_H\rangle$. With absolute reporting radius $\eta$ on each probability, the closed intervals for the last-pass readings are disjoint exactly when $|g_n|>2\eta$.

`NUM` Take $H=23$ and four gaps of $1/50$. The window contains two positive ordinates, both simple, in $[14.134724,14.134726]$ and $[21.022039,21.022041]$. Divide each complex amplitude by the corresponding prepared amplitude. In these coordinates $P$ takes the weighted mean and $Q$ subtracts it. Step through the phases and the two projections, adding the squared norms of the histories that end in a pass. The last-pass gap lies in $[0.000913154,0.000913179]$, and the all-pass gap lies in $[0.001437473,0.001437481]$. Both readings distinguish the routes, with different gaps. [Two-ordinate window](appendix-a-window-cutoffs-and-path-memory.md#ou-app-li-two-axis-short-time) · [Interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342420795)

`ARGUED` Fix the total phase time $T>0$ and take nonempty cutoffs $H_n$ with $H_n\log n/n\to\lambda\in[0,\infty)$. Using classical RH and the zero count with multiplicity gives

$$
g_n\ \longrightarrow\ u\exp\!\left(-\frac{\lambda T^2}{2\pi Z}\right),
\qquad Z=\sum_{\gamma>0}\frac{m_\gamma}{\gamma^2}.
$$

By sign symmetry, $a$ is real. Since $hH_n\to0$, the cosine expansion gives $h^2N(H_n)/Z_{H_n}$ as the leading term of the one-step escape probability $\ell=1-a^2$. Thus $n\ell\to\lambda T^2/(2\pi Z)$ and the all-pass gap tends to the stated limit. The last-pass gap also depends on returns. For $0<a<1$, let $x=QW^*\psi_H/\sqrt{\ell}$ and take the polar decomposition $V(I_Q-(1-a)xx^*)$ of $QWQ$ on the complement. The Gram matrix of powers of $V$ controls the first-pass amplitudes, bounding the probability of a pass within $n$ steps from any unit state in the complement by

$$
B_n=\min\!\left(1,\frac{n\ell\|A_n\|}{(1-(1-a)/2)^2}\right),
\qquad A_n=\frac1n\sum_{j=0}^{n-1}(V^*)^jxx^*V^j .
$$

Both the return contribution starting from $P$ and the last-pass probability starting from $Q$ are at most $B_n$, so $|g_n-ua^{2n}|\le u B_n$. If $\ell=0$, both subspaces are invariant. For $\lambda=0$, $n\ell\to0$ gives $B_n\to0$.

For $\lambda>0$, extend $V$ by the identity on $P$. The block matrices show that the extension differs from $W$ in operator norm by $O(\sqrt{\ell})=o(hH_n)$, since $\sqrt{N(H_n)/Z_{H_n}}/H_n\to0$. The sine of a small angle differs from the angle only at higher order, so the two angle operators differ by $o(1)$ in norm after division by $hH_n$. Also, $x$ approaches the normalization of $-iG\psi_H$. The factor $G$ cancels the inverse-square weighting, so the scaled height distribution is governed by $N(yH)/N(H)\to y$. The spectral law in $x$ of the normalized eigenphases of $V$ therefore tends to the uniform distribution on $[-1,1]$. In the squared Hilbert–Schmidt norm of $A_n$, the normalized geometric sum has modulus at most $\pi/(TH_n d)$ for two normalized phases separated by at least $d>0$. The atomless limiting law makes the contribution of phases close together arbitrarily small. Thus $\|A_n\|\to0$, giving the same limit for the last-pass and all-pass gaps. [Zero count](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2) · [Return bound on the complement](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342420795)

A single signed pair illustrates the role of spectral spread. Choose step sizes separately so that $n\ell\to1$, for instance $n=m^2$ with single-mode step angle $2\arctan(1/(2m))$. The two states switch with probability $\ell$, so the difference between their last-pass probabilities is $(1-2\ell)^n\to e^{-2}$, while the all-pass probability tends to $e^{-1}$ as $(1-\ell)^n$. A bound on cumulative one-step escape alone does not force the two limits to agree. The fixed-$T$ argument for the actual zeros uses spectral spread in the complement and covers the finite values of $\lambda$ above. [Single-pair calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7342420795)

**Two fidelity readings from a common start (model example).** Compare the route prefixes at the coordinate time when the broken route reaches its corner. In units of one leg length divided by the speed of light, the direct route is still waiting, and the two elapsed proper times are $5/3$ and $4/3$, respectively. Advance the coherent clock's phase time at $3q/5$ per unit of proper time to obtain delays $q$ and $4q/5$. Prepare the departure state and both prefix states from the same full-spectrum source, with weight $m_\gamma/(2Z\gamma^2)$ on each signed mode. Choose one orthogonal projection within $|\gamma|\le 12/(5q)$ for both pairs. Require each of the three preparations to pass at least half the time. After both members of a pair pass, read the squared overlap of the normalized outputs.

Put $a_1=1$ and $a_2=4/5$. From each band-limited prefix state subtract its component along the band-limited departure state, then divide by the square root of the corresponding full-spectrum dissimilarity ($1$ minus squared overlap). Rescale the zero-counting integral by $u=q\gamma$, so that the band numerator integrates over $0\le u\le12/5$. The full-spectrum normalization uses $(1-\cos(a_i u))/u^2$, bounded at zero and integrable at infinity. The normalized residual Gram matrix therefore tends to $B$ as $q\downarrow0$. With $f_i(u)=(e^{ia_i u}-1)/(u\sqrt{a_i})$, its entries are $B_{ij}=\pi^{-1}\int_0^{12/5}\Re(\overline{f_i(u)}f_j(u))\,du$. For an explicit evaluation, put $J(s)=s\operatorname{Si}(sR)-(1-\cos(sR))/R$, $R=12/5$, where $\operatorname{Si}(v)=\int_0^v(\sin u)/u\,du$. Integration by parts gives $B_{ij}=[J(a_i)+J(a_j)-J(|a_i-a_j|)]/(\pi\sqrt{a_i a_j})$. Interval evaluation gives $B_{12}\simeq0.59637448$ and diagonals about $0.65481$ and $0.55298$. Each exceeds $1/2$, so separate calibration can preserve either reading exactly. A shared projection must also control linear combinations of the residuals. Let $r_i$ be the acceptance probability of prefix $i$. Under exact preservation, projecting and removing the accepted start gives a normalized output residual of squared norm $r_i$. Both input prefixes approach the departure state, so their acceptance probabilities approach each other. The two output residual norms are both at least $1/\sqrt{2}$ and the difference between the norms tends to zero. The squared norm of three times the first residual minus four times the second then has limit inferior at least $1/2$. Orthogonal projection and removal of the departure component can only shrink this norm, yet the same combination in the band has limiting squared norm below $0.428$. One projection therefore cannot preserve both readings exactly.

`ARGUED` Treat the acceptance as the quantity to optimize, allowing values below the previous one-half target. Fix $R>0$ and two distinct positive scaled delays, use the band $|\gamma|\le R/q$, and take $B$ from the preceding integral with upper limit $R$. The common orthogonal projection may be calibrated for each $q$ and the chosen band and delays. Measure joint acceptance by the lowest acceptance probability among the start and both prefixes. Let $x,y$ be the diagonal entries of $B$, $h=|B_{12}|$, and $m=\min(x,y)$. As $q\downarrow0$, the optimal acceptance preserving both fidelities exactly tends to $\rho_2=(xy-h^2)/(x+y-2h)$ at rank at most two. At rank at most three the limit is $m$ if $h\le m$ and $\rho_2$ otherwise. To see where rank enters, take a convergent subsequence of acceptances. All three states approach one another, so their acceptances have a common limit $r$. The limiting Gram matrix $C$ of the two normalized output residuals has both diagonal entries equal to $r$ and satisfies $0\preceq C\preceq B$. At rank two the start uses one dimension, so the residuals are collinear and $|C_{12}|=r$. Rank three permits any magnitude up to $r$. Aligning the phase with $B_{12}$ gives the determinant conditions $(h-r)^2\le(x-r)(y-r)$ and $\max(0,h-r)^2\le(x-r)(y-r)$, respectively. Together with $r\le m$ these yield the two bounds. Scaling the optimal $C$ down slightly leaves room to adjust the residual lengths to the actual full-spectrum dissimilarities. The resulting contraction preserves both fidelities exactly and can be realized by projection using spare in-band dimensions. The rank-three bound holds at every higher rank. For this pair of delays both limits are about $0.42772310$ at $R=12/5$. At $R=6$ they are about $0.87908581$ and $0.89118549$, respectively. [Contraction, rank constraint and bandwidth integrals](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320360319) · [Projection limits for several delays](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-coherent-prefix-many-delays)

Return to $a_1=1$, $a_2=4/5$ and $R=12/5$. The spectral projection that keeps the whole band still distinguishes the routes. Put $b(q)=q\log(1/q)/(2Z)$. For sufficiently small $q$, the reported dissimilarity for the direct route exceeds that for the broken route by more than $b(q)/16$, even when each delay can shift by up to $q/20$ and each squared overlap has absolute reporting error at most $b(q)/100$. Indeed, uniformly over this compact range of normalized delays $a$, the zero-counting asymptotic gives whole-band dissimilarity $b(q)\,2J(a)/\pi+O(q)$. Since $J'(a)=\operatorname{Si}(aR)>0$, the smallest leading gap occurs at $a=19/20,17/20$ and its coefficient lies in $(0.10641304,0.10641306)$. For sufficiently small $q$ the two remainders together cost at most $b(q)/100$. Subtracting both reporting errors gives the stated bound. The routes have the same terminal spinor, arrival event, and elapsed proper time. [Interval checks of the numerical coefficients](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7320470020) · [Joint bandwidth, error bounds, and independent calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307680602)

A [marked swap measurement](ch03-s04-s19-three-exposure-clocks-and-spectral-cutoffs.md#ou-marked-swap-lag) can distinguish the same two prefixes by a single-bit click probability averaged over all records.

<a id="ou-waist-binary-tie-arrival-filter"></a>

**An arrival filter when the binary records agree.** `MODEL` The fidelity experiment above compares separately prepared states. Within a single trip, one can instead project at a trigger and let each branch evolve to arrival. The binary records can then agree exactly even when a directional test in the complementary subspace distinguishes the routes. Take the one- and two-turn routes on the actual boundary at depth $1/100$, with length ratio $h=L_2/L_1$, time unit $\ell=L_1/c$ and common arrival time $T_{\rm arr}=\ell(h^2+1/4)$. Keep the moving speeds and shift the one-turn wait $W=\ell(h^2-1)$ onto its first leg, after moving for $m=5\ell(9/4-h^2)/18$. The length integrals give $1.99<h^2<2.01$, so the common trigger $4T_{\rm arr}/9$ falls strictly within the wait. Subtracting the moving segment's clock deficit $2m/5$ gives a fraction $r=5/9$ of total proper time on the one-turn route. The constant-speed two-turn route reads $s=4/9$. The measurements leave the prescribed motion intact. [Routes on the actual waist and clock calibration](appendix-a-actual-normal-frame-dynamics.md#ou-actual-boundary-joined-clock-calibration)

Carry a separate coherent clock whose state at proper-time fraction $t$ is $x(t)=U(t)x(0)$, with $U(t)$ multiplying ordinate $\gamma$ by $e^{i\varepsilon t\gamma}$. Use the signed ordinates given by classical RH [@thm-ou-ch03-imported-rh], with first Li weights $1/(1/4+\gamma^2)$ counted with multiplicity. Taper by $w(|\gamma|/H)$ and normalize to obtain squared amplitudes. The taper $w(v)$ equals one for $v\le1/2$ and zero for $v\ge1$. Between them it follows $1-3z^2+2z^3$, where $z=2v-1$. At trigger and arrival use the same pair $P,Q$, where $P$ projects onto $\operatorname{span}\{x(0),x(1)\}$ and $Q=I-P$. Both trigger branches continue coherently without a reset.

`ARGUED` Write $F(t)=\langle x(0),x(t)\rangle$ and $k=F(1)$. Sign symmetry makes $F$ real and even. The endpoint Gram matrix gives $Px(t)=\alpha_t x(0)+\beta_t x(1)$ with $\alpha_t=[F(t)-kF(1-t)]/(1-k^2)$ and $\beta_t=\alpha_{1-t}$. The trigger-pass branch arrives as $y_t=U(1-t)Px(t)$, and the other branch as $x(1)-y_t$. The routes have the same trigger-pass probability $p=\|Px(t)\|^2$ because sign reversal followed by $U(1)$ swaps $x(r),x(s)$ and preserves the plane. In the orthonormal basis beginning with $x(1)$, the coordinates of $Py_t$ are $(p,N_t/\sqrt{1-k^2})$, where $N_t=\alpha_t F(1-t)+\beta_t F(2-t)-kp$. Hence the two joint probabilities that end in a pass are $p^2+N_t^2/(1-k^2)$ and $(1-p)^2+N_t^2/(1-k^2)$. The remaining two follow from the common trigger marginals.

Let $M=\sum_\gamma m_{|\gamma|}/(1/4+\gamma^2)$ be the full first Li mass over signed ordinates with multiplicity. Put $S=\varepsilon/M$, $L=\log(1/\varepsilon)$ and $b=SL$. Set $H=\kappa L/\varepsilon$. At the fixed positive delays used here, the centered Poisson clock expansion gives $1-F(t)=\nu t-(S/2)t\log t-B_H+o(S)$, where $\nu=b/2+O(S)$ and the fraction of mass removed satisfies $B_H/S\to A/(\pi\kappa)$ with $A=18-24\log 2$. The oscillatory tail is $o(S)$. Substituting into the coordinates above, the gap in the probability of passing both checks, divided by $S$, tends to $C-DA/(\pi\kappa)$, where

$$
g(t)=(1+t)\log(1+t)-t\log t,\qquad
C=rs[rg(s)-sg(r)]>0,\qquad D=2rs(r-s)>0.
$$

Strict concavity of $g$ and $g(0)=0$ give $C>0$. The limits at $\kappa=DA/(2\pi C)$ and $2DA/(\pi C)$ are $-C$ and $C/2$. For sufficiently small $\varepsilon$ the opposite signs persist, and continuity of the taper gives a common cutoff between them at which all four ordered binary probabilities agree exactly. There $N_r,N_s=b rs+O(S)>0$, so equality of the squares gives $Py_r=Py_s$. For either trigger label the conditional arrival states within the endpoint plane agree, and the total complementary mass agrees as well. [Centered Poisson clock expansion](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) · [Existence of the matching cutoff](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326786509)

Filter along $Qx(13/9)$ within $Q$, using a separately prepared reference with the same calibration and cutoff. The leading term of $\langle Qx(t),Qx(v)\rangle/b$ is $\min(t,v)-\min(t,1)\min(v,1)$ with error $O(1/L)$. This is the inner product of interval indicators after projecting off the direction of $[0,1]$. The reference direction corresponds to $[1,13/9]$. The trigger-pass branch contributes click coefficients $100/729$ and $64/729$ on this line. The other branch has complementary vector $-Qy_t$ and gives the same coefficients. Counting all launches, the one- and two-turn click probabilities are $(200/729)b+O(S)$ and $(128/729)b+O(S)$, with gap $(8/81)b+O(S)$.

If the filter effect within $Q$ changes by at most $1/20$ in operator norm, either click probability changes by at most $1/20$ of the total complementary probability. That probability has leading term $2b(1220/6561)$. Allowing an additional absolute reporting error of at most $b/100$ per route still leaves a reported one-turn excess above $b/25$ at sufficiently small gain. The cutoff argument gives existence at small gain without a numerical onset for the actual spectrum. The directional reading requires shared coherent preparation, phase calibration and filter reference. [Filter coefficients and error bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7326786509)

`ARGUED` We can also reweight a finite spectrum to preserve selected readings. The frozen classical RH theorem fixes the real part of each nontrivial zero at $1/2$. Count its ordinate $\gamma=\operatorname{Im}\rho$ with multiplicity and normalize $H(\gamma)=(3\varepsilon/4)\operatorname{sinc}^4(\varepsilon\gamma/4)$ to obtain a probability law $\mu$ on folded ordinates, where $\varepsilon=1/64$ and $\operatorname{sinc} u=\sin(u)/u$. Set $\ell_x=\log 4-\varepsilon/2+x\varepsilon/4$ and $f_x(\gamma)=\sin(\gamma/2)\sin((\ell_x-1/2)\gamma)$ for $x=0,1$. The mean of each carrier comes from cosine readings at lags $\ell_x-1$ and $\ell_x$. [Classical RH](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Paired harmonic readings](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-paired-harmonic-memory)

Write $S(u)=\sum_\gamma H(\gamma)\cos(u\gamma)$ for the cosine reading of the full spectrum. Then $\mathbb E f_x=[S(\ell_x-1)-S(\ell_x)]/[2S(0)]$. Use interval arithmetic to solve for the two means and unit mass, taking numerically checked brackets for the first four positive ordinates as inputs. Zeros 1, 2, and 4 give positive weights about $0.792,0.026,0.182$ and zeros 1, 3, and 4 give positive weights about $0.734,0.079,0.187$. A nonzero three-column minor of the constraint matrix makes the solution set an affine line. Each candidate endpoint has a different zero coordinate, which turns negative when the line is extended past that endpoint. The feasible laws on the first four positive ordinates therefore form exactly the segment between the two endpoints. Every preparation on the segment gives the same normalized affine reading $\mathbb E(c_0+c_1f_0+c_2f_1)$.

`NUM` Both normalized preparations measure the nonnegative function $1+f_0f_1$. The full-spectrum reading is $\sum_\gamma H(\gamma)(1+f_0(\gamma)f_1(\gamma))/S(0)$, summing with multiplicity. A reweighted finite probability law $\nu$ gives $\mathbb E_\nu[1+f_0f_1]$. Subtracting $1$ in each case leaves a mixed moment between $0.15627$ and $0.15647$ on the full spectrum and between $0.04701$ and $0.04852$ on the segment. In the cosine expansion for the full spectrum, $4$ supplies the only prime-power term in each first moment, while $16$ supplies the only one in the mixed moment.

Use the same height-dependent probability $r=3/4+f_1/4$ for both preparations. After drawing a height, use a single fair draw for both signs $\sigma,\tau$ with probability $r$, and draw them independently otherwise. Given the height and the signs, generate two independent $\pm1$ readings $U,V$ with means $\sigma\sin(\gamma/2)$ and $\tau\sin((\ell_0-1/2)\gamma)$. The mean of $UV$ is $(3/4)\mathbb E f_0+(1/4)\mathbb E(f_0f_1)$. For a binary reading the total variation is half the absolute difference of means. Since the first moments agree, the total variation between the product laws is one eighth of the mixed-moment gap. For every preparation on the segment it exceeds $0.01346$. [Explicit formula and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7291405279)

## Optimal positive phase compression at small bandwidth {#ou-appa-positive-phase-compression-details}

The [general leading-term formula](appendix-a-transfer-spectrum.md#ou-appa-li-cayley-positive-compression) expresses the leading constant as the squared norm of the monic orthogonal polynomial divided by $(2m)!$, times a minimum operator norm. The one- and two-node cases give explicit constants. Restricting the nodes to actual zeros requires a further approximation.

For $m=1$, the sharp constant is $h_1(\mu)(1/24+1/(8\sqrt5))$. In the even block of $H_2$, the matrix on the constant and the degree-two normalized Legendre polynomial has diagonal entries $1/6,0$ and off-diagonal entry $1/\sqrt{180}$. The odd eigenvalue is $-1/6$. For $m\ge2$, moving the nodes strictly improves the fixed Gaussian rule's leading constant. The kernel of $H_{2m}$ is positive away from the diagonal. Its largest positive eigenvalue is simple, with a positive eigenfunction, and strictly dominates the other eigenvalues in modulus. This follows by applying the absolute-value inequality to its quadratic form, with equality only at functions of constant sign. Differentiating the largest eigenvalue along $-H_{2m-2}$ gives a strictly negative derivative.

For $m=2$ put $t=1/10+c_1/6$. On degrees $0,2,4$, the diagonal of $H_4+c_1H_2$ is $(t-1/30,1/30,0)$ and its off-diagonal entries in positions $(0,2)$ and $(0,4)$ are $(6t+4/35)/\sqrt{180}$ and $1/210$. The remaining even off-diagonal entry is zero. The odd block on degrees $1,3$ has diagonal $(-t,0)$ and off-diagonal entry $-1/(10\sqrt{21})$. The minimizing $t$ is the unique root in $(0,1/1000)$ of

$$
264600t^3-34020t^2+1596t-1=0 .
$$

At that value the even block has eigenvalues $t$ and $\pm\sqrt{1/(1323000t)}$, and the odd block has strictly smaller norm. The extremal even eigenvalues both increase with $t$ near the root. For the negative eigenvalue $\lambda$, its derivative has the sign of $1+2BB'/(\lambda-1/30)$, with $B=(6t+4/35)/\sqrt{180}$ and $2BB'<1/30$ there. The positive eigenvalue has positive derivative by the same formula. The two norm branches have opposite slopes at their intersection, so convexity gives the global minimum. Dividing the resulting norm by $4!$ gives approximately $0.001437408310$, to be multiplied by $h_2(\mu)$.

**Restriction to actual zeros.** By [@thm-ou-ch03-imported-rh], each nontrivial zeta zero has the form $1/2+i\gamma$ with $\gamma$ real. For a fixed integer $r\ge1$, put $p=2r-1$. The tail law $\mu_T$ gives the same mass proportional to $(\gamma^2+1/4)^{-r}$ to each of the two frequencies $u=\pm Ta(\gamma)$ for every positive zero ordinate $\gamma>T$, counting multiplicity, where $a(t)=2\arctan(1/(2t))$. Normalize over both signs. Let $b=n/T$ and take $T\to\infty$ and $b\to0$. The Riemann–von Mangoldt formula and Stieltjes integration by parts give $\int u^{2j}\,d\mu_T\to p/(p+2j)$ for every fixed $j$. Indeed the unnormalized moment is asymptotic to $T^{-p}\log T/[\pi(p+2j)]$, obtained by inserting the smooth counting density and changing variable to $T/t$. Odd moments vanish. The limiting probability law $\mu_\infty$ has density $(p/2)|u|^{p-1}$ on $[-1,1]$ and positive fixed-degree moment Gram determinants.

Apply the moment fit at each $T$ to the moments of $\mu_T$ itself. Its degree-$m$ Gauss polynomial and weights converge to those of $\mu_\infty$, by the positive Gram determinants, simple interior roots and the Vandermonde formula for the weights. In the moment Jacobian near the limiting rule the weighted Hermite columns are independent. The inverse function theorem at that limiting rule gives one neighborhood on which the inverse derivative is bounded. Therefore the lower even moment changes used in the optimal fit can be made uniformly for all large $T$, while retaining symmetry, positive weights and separated internal nodes. The top moment difference tends to $h_m(\mu_\infty)$. For the lower bound on any sequence with error $O(b^{2m})$, the bounded coefficient extraction is independent of $T$, and a weak limit of the fitted measures must be the Gaussian rule of $\mu_\infty$. The same reflection argument then gives the displayed constant with $\mu_\infty$. Both arguments use the current moments and require no rate for the convergence of the low-order moments.

The counting formula guarantees at least one zero in every interval of sufficiently large fixed length at high ordinate. Each fitted nonzero frequency is uniformly away from zero and from the endpoints, so it has a genuine frequency on the same sign branch within $O(T^{-1})$. For $m=2k$, replace the $k$ positive nodes with such frequencies and use their negatives as the other nodes. Match even moments through degree $2k-2$ against the fitted continuous rule by changing the total pair weights. The squared nodes have separated limits, giving a uniformly bounded inverse for their Vandermonde matrix. The weights therefore change by $O(T^{-1})$ and remain positive. All even moments of degree below $d=m$ agree, and odd moments vanish. For $m=2k+1$, put $d=m+1$. Replace the central zero by a single positive actual frequency $u_*$ satisfying $0<u_*\le b^{d-1}/T$, possible because the ordinates are unbounded. Use signed pairs for the other nodes. The squared-node Vandermonde matrix including $u_*^2$ has a uniformly bounded inverse, so matching even moments through degree $2k$ again changes weights by $O(T^{-1})$. The odd part from the unpaired node has kernel bounded by $b u_*\le b^d/T$.

In both cases the unmatched even moments of any degree $\ell$ differ by $O((1+\ell)/T)$, using the uniform node and weight bounds and the derivative bound for $u^\ell$ on $[-1,1]$. Summing the Taylor series from degree $d$ gives extra operator error $O(b^d/T)$. Thus $Tb^{2m-d}\to\infty$ makes the extra error $o(b^{2m})$, and the actual-zero restriction preserves the same leading constant.

## Reweighting actual zeros for coherent phase readings

<a id="ou-three-phase-positive-bandwidth"></a>

**Positive reweighting for three phases over a lag band.** `ARGUED` Keep the same $\operatorname{sinc}^4$ window, with $u=1/256$ and $H(\gamma)=3u\operatorname{sinc}^4(u\gamma)$. Classical RH supplies the signed ordinates on the critical line. Count them with analytic multiplicity and normalize by $Z=\sum_\gamma H(\gamma)$ to obtain the probability law $\mu$. Let $M=\mathbb E_\mu\gamma^2$. A preparation $\nu$ with bandwidth $B$ may redistribute probability over actual conjugate zero pairs with $|\gamma|\le B$ and $H(\gamma)>0$. Split each pair's probability evenly between signs and preserve the second moment $M$ exactly. The three phases $e^{ijt\gamma}$, $j=-1,0,1$, use the same draw. One set of weights serves all lags $h\le t\le2h$, and the error is the maximum relative deviation of the smallest Gram eigenvalue from its full-spectrum value. [Three-phase Gram readouts](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-frame-phase-gram) · [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

Write $D_\nu(t)=\mathbb E_\nu(1-\cos(t\gamma))^2$. The second moment keeps at least half the mass below a fixed height, and the positive heights are bounded away from zero. Thus the odd eigenvalue $2\mathbb E_\nu\sin^2(t\gamma)$ has a positive lower bound of order $h^2$ throughout the band. The even block has determinant $2\operatorname{Var}_\nu(\cos(t\gamma))$ and larger eigenvalue $3+O(h^2)$, so its smaller eigenvalue is $2D_\nu(t)/3+O(h^4)$. The $\sin^4(u\gamma)$-weighted full count through height $Y$ is $3Y\log Y/(8\pi)+O(Y)$ by the zero count and Landau bounds at frequencies $2u,4u$. Partial summation and $\int_0^\infty(1-\cos x)^2/x^4\,dx=\pi/6$ give a full-spectrum minimum asymptotic to $Kt^3\log(1/t)$, where $K=1/(8u^3Z)$. The smaller even eigenvalue also governs any preparation with bounded relative error. [Frozen Landau envelope](lean:D5/S3/Weil/ZetaExplicit/LandauUniformCutoff.actual_cutoff_landau_envelope)

Put $x=t/h$. The contribution of an absolute ordinate of scaled height $y=h|\gamma|$ to $D_\nu(xh)/x^3$, relative to its contribution at the first lag, is

$$
q_y(x)=\frac1{x^3}\left(\frac{\sin(xy/2)}{\sin(y/2)}\right)^4 .
$$

For $1<x\le2$ and $0<y<\pi$, $q_y(x)$ decreases with $y$ because $z\cot z$ decreases on $(0,\pi)$. The normalized curve of any positive mixture therefore lies at or above the band-edge curve. If $hB\to b\in(0,2\arccos(2^{-1/4})]$, the minimum of $q_b$ is $1$. Its maximum $r_b$ occurs at $x=\min(2,2z_0/b)$, where $4z_0\cot z_0=3$ and $0<z_0<\pi/2$. The first lag and this peak force a limiting maximum relative error of at least $(r_b-1)/(r_b+1)$.

Three actual zero pairs attain the limit. Choose two fixed active ordinates whose squares straddle $M$ and one ordinate $g_h$ near the cutoff with $hg_h\to b$. The weighted count ensures that every fixed relative interval at the band edge eventually contains an ordinate with positive window weight. Give the near-edge pair total probability

$$
p_h=\frac{3Kh^3\log(1/h)}{(1+r_b)(1-\cos(hg_h))^2}.
$$

Its contribution to the second moment is only $O(h\log(1/h))$. Solve the unit-mass and second-moment equations for the two fixed weights, which are both positive for sufficiently small $h$. The fixed pairs contribute only $O(h^4)$ to $D_\nu$. The eigenvalue ratio tends uniformly to $2q_b(x)/(1+r_b)$.

The band-edge peak strictly decreases with $b$, and widening the band keeps all previously feasible weights. Bracketing the target with fixed scaled bandwidths on either side shows that at a whole-band tolerance of $20\%$, the least bandwidth is asymptotic to $2\arccos((3/4)^{1/4})/h\approx0.7494688654/h$. Here the band-edge profile rises from $1$ to its peak $3/2$ at $x=2$. When $hB\to1$, checking only the endpoints gives a limiting optimum of about $8.52\%$. The whole-band optimum tends to about $10.21\%$, with the peak at $t/h\approx1.68946$ (`NUM`). At this bandwidth the two endpoints can meet a $9\%$ tolerance, while the interior prevents meeting it throughout the band. These thresholds describe the limit $h\downarrow0$. Error at a fixed $h$ depends on the finite spectrum and its weights. [Positive-mixture bound, three-pair construction, and numerical thresholds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7294155176)

<a id="ou-five-phase-exact-zero-pair-compression"></a>

**Exact reweighting for five phases and a second moment (`ARGUED`).** Use the full-spectrum weights $H(\gamma)=3u\,\operatorname{sinc}^4(u\gamma)$ above, with $u=1/256$. By the critical-line theorem [@thm-ou-ch03-imported-rh], sum over both signs of the real ordinates with analytic multiplicity and write $Z=\sum_\gamma H(\gamma)$ for the normalizing constant. The zero count $O(T\log T)$ and decay $H(\gamma)=O(|\gamma|^{-4})$ give a finite total weight and second moment. The alternating $\eta(1/2)$ series also gives $\zeta(1/2)\ne0$. For the normalized ordinate $\Gamma$, set $F(s)=\mathbb E\cos(s\Gamma)$ and $\mu_2=\mathbb E\Gamma^2$. The five-phase Gram has entries $G_{jk}=F((j-k)t)$, $0\le j,k\le4$.

At each $0<t<1/512$, choose actual conjugate pairs $\pm x$ with $x>0$ and $H(x)>0$. The nonnegative pair masses sum to one, with each mass split evenly between the signs. Both the pairs and their masses may depend on $t$. The expectation of the report vector $(x^2,\cos(tx),\cos(2tx),\cos(3tx),\cos(4tx))$ belongs to the convex hull of its actual values. Carathéodory's theorem in five dimensions thus gives at most six pairs reproducing $G$ and $\mu_2$ exactly. [Frozen theorem on integrals in the actual convex hull](https://github.com/the-omega-institute/trureturing/blob/d5c400a96791976b4bef6048c6db3339564687db/D5/S3/Analytic/Convexity/MeasurableFiniteMoments.lean#L108)

The gamma term gives the obstruction to using five pairs. With the convention $\widehat g(\gamma)=\int g(v)e^{i\gamma v}\,dv$, the inverse transform of $H$ is the fourfold box convolution $g=3u(\mathbf1_{[-u,u]}/(2u))^{*4}$, or

$$
g(v)=\frac1{32u^3}\sum_{j=0}^4(-1)^j\binom4j(v-(2j-4)u)_+^3 .
$$

Apply the explicit formula to $g_s(v)=[g(v+s)+g(v-s)]/2$. For the piecewise polynomial tests here, first convolve with a smooth even probability density and then take the limit. At least quadratic transform decay controls the zero sum and the gamma integral. For $0<s<2u$ the support radius is $4u+s<\log2$, so the prime term vanishes. The pole term is $2H(i/2)\cosh(s/2)$. The gamma term integrates $K(v)[g_s(0)-g_s(v)]$ over the positive half-line, with $K(v)=2e^{-v/2}/(1-e^{-2v})$, and has a constant multiple of $g_s(0)$. Locally at each interior $s$, the integral near $v=0$ uses a single cubic piece, and the difference contains a factor $v^2$. Away from zero, integrate each translate on its own intervals between moving knots. The kernel there is analytic with an exponentially decaying tail. This gives real analyticity of $F$ on $0<s<2u$. [Frozen classical explicit formula](https://github.com/the-omega-institute/trureturing/blob/d5c400a96791976b4bef6048c6db3339564687db/D5/S3/Weil/ZetaBridge/ClassicExplicitFormula.lean#L138)

For the remainder $r_s=g_s-g-s^2g''/2$, each truncated cubic at a knot $\kappa$ contributes $(s-|v-\kappa|)_+^3/2$ with its original coefficient. Thus $r_s(0)=c s^3$ near zero, with $c=3/(32u^3)$. Since $K(v)=1/v+O(1)$, integrating the constant difference from $v=s$ gives $c s^3\log(1/s)$. The difference on $0<v<s$ and the constant gamma contribution give $O(s^3)$. The bumps away from zero and the pole remainder are $O(s^4)$. A finite active spectrum would give an $O(s^4)$ remainder, so there are infinitely many active pairs and $Z>0$. It follows that

$$
F(s)=1-\frac{\mu_2s^2}{2}+a s^3\log(1/s)+O(s^3),\qquad a=c/Z>0 .
$$

Include the mass coordinate. Let $\Delta(t)$ be the determinant with five distinct candidate columns $(1,x_i^2,\cos(tx_i),\ldots,\cos(4tx_i))^{\mathsf T}$ followed by the target column $(1,\mu_2,F(t),\ldots,F(4t))^{\mathsf T}$. Subtract the constant and quadratic terms from the four cosine rows. Expanding by the target column, the leading candidate minor uses the distinct even degrees $4,6,8$. This gives $t^{18}$ and the Vandermonde factor in the squared ordinates. The target column supplies $t^3\log(1/t)$. The determinant of the frequency rows $(k^4/4!,-k^6/6!,k^8/8!,k^3)$ for $k=1,2,3,4$ equals $1/14$. The contributions from the target's mass and second-moment entries are $O(t^{28})$. Hence

$$
\Delta(t)\sim \frac{a}{14}t^{21}\log(1/t)\prod_{i<j}(x_j^2-x_i^2).
$$

Each five-pair selection can match only at isolated zeros of this nonzero analytic determinant, even with signed weights. Extend smaller supports by zero weights and take the union over the countable set of five-tuples. Six pairs are therefore necessary and sufficient outside at most countably many lags. For a fixed finite catalogue there are only finitely many candidate exceptions in each compact interior subinterval. If a five-pair tuple has $\Delta(t)\ne0$, the Euclidean distance from the target column to the span of its candidate columns is $|\Delta(t)|/\|n\|_2$, where $n$ is the vector of signed cofactors along the target column. For a fixed finite catalogue the minimum of these distances is positive outside the candidate exceptions. Uniform approximate separation over unbounded catalogues would require a separate bound. [Spline derivation, determinant and calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7296361411)

Return to the [spectral cutoff experiments](appendix-a-window-cutoffs-and-path-memory.md#ou-app-window-tail).

<a id="grouped-prime-power-tail-proof"></a>

**Bandwidth by exponent and inclusive endpoints (`ARGUED`).** Use $g, H, X, h, T$ and the full-spectrum formula $S_\infty=P-C+I$ from C.9.7, with $U=T/32$. [Pinned test data](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/omega-unification/en/ch03-s04-s09-s01-prime-jump-calibration.md#jump-signed-prime-power-test-data)

Split $g=\sum_{r=1}^{12}g_r$ by prime-power exponent, and write $H_r=\widehat g_r$, $A_r=\sum_p|a_{p^r}|$ and $P_r=\sum_p\epsilon_p E_{p^r}/r$, so $\sum_r P_r=C$ in the full-spectrum formula. Use $n_r=279857^r$ and $b_r=1/[2(n_r+1)]$. The wider spacing of the smaller powers allows a larger $b_r$. This narrows the averaging kernel in height while keeping each expanded bump isolated from neighboring integer logarithms. Use the even, unit-mass kernel $K_b(v)=(3b/8\pi)\operatorname{sinc}^4(bv/4)$, where $\operatorname{sinc}x=\sin x/x$ with value $1$ at zero. Its transform $Q_b=\widehat K_b$ is supported in $[-b,b]$. The transform of $\operatorname{sinc}(bv/4)$ is proportional to the indicator of $[-b/4,b/4]$. Its fourfold convolution has support $[-b,b]$. The unit mass follows from $\int_{\mathbb R}\operatorname{sinc}^4 x\,dx=2\pi/3$, obtained by Parseval from the triangular transform of $\operatorname{sinc}^2 x$. Integrating $\operatorname{sinc}^4 x\le\min(1,|x|^{-4})$ gives

$$
\int |v|K_b(v)\,dv<6/b,\qquad
\int_{|v|\ge w}K_b(v)\,dv\le \frac{64}{\pi(bw)^3}\quad(w>0).
$$

Write $\chi=1_{[-U,U]}$ and $M_r=1-\chi*K_{b_r}$. The Cauchy estimate in C.9.7 gives $\|\phi''\|_1<96$ by integrating $2e\,d^{-2}e^{-1/(4d)}$ with $d=1-|x|$. Thus $|H_r(t)|\le\min(4hA_r,192A_r/(ht^2))$ for $t\ne0$, with the first bound also valid at zero. Split at $V=1/h$. For $|\gamma|\le V$ use $4hA_r N(V)$, and for $|\gamma|>V$ use $(384A_r/h)\int_V^\infty N(v)v^{-3}\,dv$. The global count in C.9.7 and $\log V<\log(2U)<161$ give $\sum_\gamma m_\gamma |H_r(\gamma)|<10^6 A_r$.

For the refined near-bound, on $0<x<1$ the logarithmic derivative of $|\phi'|$ has numerator $1-3x^4$ over $x(1-x^2)^2$. Thus $|\phi'|$ is unimodal and $\|\phi''\|_1=4\max_{0<x<1}|\phi'(x)|\le32/e<12$. The last inequality follows by putting $z=(1-x^2)^{-1}$ in $|\phi'(x)|\le2e z^2e^{-z}$. Every zero whose indicator can change for $|v|\le U/2$ satisfies $h|\gamma|\ge125/4$, including zeros at the closed endpoints. With

$$
H_r(t)=2h\,\widehat{\phi}(ht)\sum_p a_{p^r}\cos\bigl(t\log(p^r)\bigr),
$$

two integrations by parts give $|\widehat{\phi}(h\gamma)|\le12/(125/4)^2=192/15625$. Compared with $\|\phi\|_1\le2$, this multiplies the near translation bound by $96/15625$.

The replacement of $1-\chi$ by $M_r$ averages the error from translating the window. For $|v|\le U/2$, a change from $\chi(\gamma)$ to $\chi(\gamma-v)$ can occur only within distance $|v|$ of $U$ or $-U$. Cover the two closed intervals by at most $|v|+2$ closed windows of length $4$. Cover each interval of length $2|v|$ from its left endpoint with consecutive windows, using one window if $v=0$. Their centers $y$ satisfy $U-|v|-2\le |y|\le U+|v|+2$, hence $|y|\ge8$ and $|y|+4<2U$. The analytic multiplicity in each is bounded by $(256/41)\log(|y|+4)<1100$. For instance, if $v>0$, $-U$ lies in the closed window and $-U-v$ lies outside it. For $v<0$ the symmetric example occurs at $U$. The two closed intervals include the full analytic multiplicity at their endpoints. For $|v|>U/2$, use the full absolute sum bound. Integrating against $K_{b_r}$ gives the following bounds for the two regions. [Closed-window multiplicity bound](lean:D5/S3/Weil/Mertens/Cryptids/VonMangoldtCount/Integral.sum_analyticOrderNatAt_fourWindow_le_of_riemannHypothesis)

$$
4hA_r\,1100(6/b_r+2)\frac{96}{15625},\qquad
\frac{64\cdot10^6 A_r}{3(b_r U/2)^3}.
$$

Fourier inversion gives $f_r=g_r-g_r*L_r$, where $L_r(u)=Q_{b_r}(u)\sin(Uu)/(\pi u)$ with its continuous value at zero, and $\widehat f_r=H_r M_r$. The test $f_r$ is real, even, smooth and compactly supported. Since $h+b_r<1/(n_r+1)$, its expanded bumps sample only their original integer logarithms and $f_r(0)=0$. Evaluating the convolution at each bump's center gives the prime term $D_rP_r$ in the same Weil formula, where

$$
D_r=1-\frac{2}{\pi}\int_0^1\phi(x)Q_{b_r}(hx)\frac{\sin(125x/2)}{x}\,dx .
$$

Here $hU=125/2$. Let $D$ denote the coefficient obtained by putting $Q_{b_r}(hx)=1$ in the integral. The first moment of $K_{b_r}$ gives $|Q_{b_r}(u)-1|\le6|u|/b_r$, so the replacement in the prime term costs at most $4h|P_r|/b_r$. The sum of the absolute values of the pole and archimedean kernels from C.9.7 is less than $4\sqrt{n_r+1}$ on $1<|u|\le\log(n_r+1)$. Since $|Q_{b_r}|\le1$ and $b_rU>1$, integration of $\min(U,1/|u|)/\pi$ over $[-b_r,b_r]$ gives $\|L_r\|_1\le(2/\pi)(1+\log(b_rU))<108$. Hence the continuous terms cost at most $4\sqrt{n_r+1}\cdot4hA_r\cdot109$ in group $r$. Apply the frozen Weil formula from C.9.7 to each $f_r$. Its Fourier transform decays rapidly, so the zero sum and archimedean integral both converge absolutely. The four errors enclose $R_U$ around $-DC$.

`CERT` For the same test function and closed cutoff, the refined rational enclosure is

$$
R_U\in [2731879038729397618745629725385244796,
          2731879038729397618745629725385253362]\times10^{-66}.
$$

Its width is $8566\times10^{-66}=8.566\times10^{-63}<10^{-62}$. The replay uses fourth-root scale $10^{58}$, group rounding scale $10^{72}$ and $1{,}200$ panels with $36$ nodes. The closed endpoints remain included.

<a id="grouped-prime-power-tail-replay"></a>

**Rational replay for the signed tail at a closed cutoff (`CERT`).** The Python 3 program rebuilds the twelve groups of weights from the fixed primes, signs and coefficient equations and checks the outward rounding for both the signed tail and the closed-window sum.

The replay sums the four bounds across all twelve groups and checks that their sum is below $6\times10^{-61}$. It brackets $p^{-1/4}$ at scale $10^{58}$ by integer fourth powers and evaluates the integral for $D$ by rational interpolation on $1{,}200$ panels with $36$ symmetric nodes per panel. The near translation term includes the factor $96/15625$, and the group weights use outward rounding at scale $10^{72}$. For $F(x)=\phi(x)\sin(125x/2)/x$, the Cauchy radius $\min(1-x,48/125)$ gives $|F^{(36)}(x)|/36!<(375/2)144^{36}$. Indeed, the identity $\sin(125z/2)/z=\int_0^{125/2}\cos(tz)\,dt$ bounds the sine factor in the disk by $(125/2)e^{24}$. Put $d=1-x$. For $d\le48/125$, use the bump bound $e\,e^{-1/(4d)}$ and maximize $d^{-36}e^{-1/(4d)}$ at $1/(4d)=36$, giving $(144/e)^{36}$. For $d>48/125$, the Cauchy bound is at most $(125/2)e^{25}(125/48)^{36}$, also below $(375/2)144^{36}$. The formula for the sine factor extends to $x=0$, and flatness gives the bound at $x=1$. The product of the $36$ node factors on the normalized panel $[-1,1]$ has absolute value at most $1$ by pairing opposite nodes. The integrated interpolation error is therefore at most $(375/2)(144/2400)^{36}$. The program adds this error to the outward-rounded Taylor evaluations. It evaluates $e^{-z}$ with $z=x^2/(1-x^2)$ by reducing the argument by $256$ before squaring eight times. At $z\ge200$, it uses $0\le e^{-z}<10^{-70}$. The sine and cosine use argument reduction by $64$ followed by six double-angle steps. Their reduced arguments have absolute value below $1$, so the first omitted terms bound the alternating remainders. Machin's formula supplies the rational bounds on $\pi$. It then subtracts the tail interval from the full-spectrum interval using the same prime weights and the bounds on $P,I$ above. [Pinned test data](https://github.com/the-omega-institute/trureturing-books/blob/ec641113b65f8428f8901395dd8f69f5c6fd8fb5/books/omega-unification/en/ch03-s04-s09-s01-prime-jump-calibration.md#jump-signed-prime-power-test-data)

[Replay source](https://github.com/the-omega-institute/trureturing-experiments/blob/5ac313da070123180eb671f3d267ca5cb0395221/experiments/ch39-omega-research/replay/grouped-prime-power-tail.py)

<a id="ou-waist-tent-delay-contact-calculation"></a>

**When can the first eight zero pairs or the full spectrum give equal route readings?** `MODEL` On the round waist use a one-turn route $(P,P)$ and a route with two like right turns $(\epsilon,b,\epsilon)$, where $\tan\epsilon=1/4$, $b=2\arctan((1+\sqrt2)\tan\epsilon)$ and $P=\epsilon+b/2$. The relation $\sin P=\sqrt2\cos\epsilon\sin(b/2)$ makes the endpoint cosines equal. Align the endpoints and traverse both equal-length routes at the same constant subluminal speed in the ultrastatic product. Their coordinate times agree, as do their proper times. Close both routes by the same short geodesic and register the transport as $q=A+Bi$. The two values of $B/A$ are $\tan^2(P/2)$ and $\tan(b/2)\sin\epsilon$, giving products of squared shares $x=A^2B^2$ of approximately $0.02816627$ and $0.02053841$. [Waist transport](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport) [Tent window and route preparation](ch03-s04-s04-prime-frequency-clock-filters.md#ou-waist-tent-delay-contact)

At address $(h,k)$ feed the squared overlap $u=\operatorname{Re}(h q\bar k)^2$ into the calibrated response $F(u)=8(1+3u-4u^2)/15$. At native addresses $0,6,1,2$, the overlaps squared are $A^2,B^2,(A+B)^2/4,(A-B)^2/4$. Combining the responses with weights $(1,1,-1,-1)/4$ gives $-4/15+4x/3$. Subtract the same reading at departure spin $1$ to obtain $4x/3$. Endpoint differencing cancels fixed address offsets on either route, and the zero-sum weights cancel address-independent offsets at either endpoint. [Native gate calibration](appendix-g-waist-spin-calibration.md)

Draw a signed ordinate with the tent weights calibrated in Chapter 3. The ordinate, address, and setting $m\in\{4,6\}$ are independent, with uniform address and setting. Both endpoints in a trial share all three draws. Before averaging, use a coherent reference to multiply the endpoint difference by $\cos((\log m+v_m)\gamma)$ and flip its sign at $m=4$. Keep the population mean $R=(4/3)x\kappa$, where $C=S/Z$ uses each preparation's own tent mass, and $\kappa=[C(\log6+v_6)-C(\log4+v_4)]/2$. Each route may fit its own $|v_4|,|v_6|\le\delta$, held fixed during acquisition. [Classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

`ARGUED / CERT` With the first eight pairs and $\delta\le0.009$, $C$ decreases near $\log4$ and increases near $\log6$. Thus $\kappa$ is minimized with both offsets at $-\delta$ and maximized with both at $+\delta$. The derivative certificate samples at $j/2000$. Write $M_2=\sum_\gamma H(\gamma)\gamma^2/Z$ for these eight zero pairs. Termwise differentiation gives $|C''|\le M_2$. The absolute derivatives on the two grids exceed $0.47889$ and $0.30294$, respectively. The nearest grid point introduces an error of at most $M_2/4000<0.240710$, so both signs persist between samples. For the full spectrum with $\delta\le0.015$, the unnormalized readings satisfy $S(\log6+v)=B(\log6+v)$ and $S(\log4+v)=B(\log4+v)-(\log2)(1-|v|/\eta)/2$. The smooth background obeys $0<B'<1/5$ on the relevant intervals. Divide both expressions by this preparation's total mass $Z$ to obtain $C=S/Z$. At $\log4$ the prime-square cusp puts the minimum at $v_4=0$, with the maximum still at $+\delta$. Hence the full-spectrum extrema of $\kappa$ use $(v_6,v_4)=(-\delta,+\delta),(+\delta,0)$, respectively. [Enclosures for the first eight positive ordinates](appendix-a-transfer-spectrum.md#sec-ou-appa-finite-spectral-readings)

Continuity fills each route's report interval. Write $x_1>x_2$ for the share products and $\kappa_-,\kappa_+$ for the positive extrema above. The signed gap between the facing endpoints is $G=(4/3)(x_1\kappa_--x_2\kappa_+)$. Interval bounds put the first contact radii in $(0.0086,0.0087)$ for the eight pairs and $(0.014,0.015)$ for the full spectrum. At $\delta=0.009$ the eight pairs can give exactly equal reports, while the full-spectrum $(3Z/2)G$ lies between $0.0010249330$ and $0.0010249331$. With an additional closed additive error radius $e$ on each report, a common report is possible exactly when $G\le2e$. The radius $\delta$ bounds timing offsets at the settings, while $e$ bounds the final scalar report. [Endpoint cancellation, first contact and interval bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7344434543)

## Power readings at a registered height bin and phase readings near prime 2 {#ou-registered-height-four-shutters-details}

The direct and broken paths have the same endpoint shares. With rising and falling weights assigned to the two paths, four powers from a registered height bin separate them within the stated error budget. A half-integer frequency shift near prime $2$ provides a phase test. [Four power readings with three shutters and the phase at a half-step frequency shift](appendix-g-octant-path-clock-readouts.md#ou-octant-registered-height-prime-phase)

## Paired zeros, one prime and full-spectrum error under a window shift

<a id="mirror-arc-paired-zero-quarter-shift"></a>

**Can shifting the observation center forward by one sample interval distinguish a time reflection using the same Riemann zeros?** `MODEL` Take the four-step intensity records $(1,0,1,1/5,1)$ and $(1,1/5,1,0,1)$. Their sample times relative to the midpoint are $u=-1/2,-1/4,0,1/4,1/2$. Subtracting the second record from the first gives the signed measure $D=(\delta_{1/4}-\delta_{-1/4})/5$. The book's [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis) places the nontrivial zeros on the line with real part $1/2$. Using conjugation symmetry, select a nonempty finite collection of positive ordinates $0<\gamma\le H$. Give each conjugate pair a positive total weight $w_\gamma$, split equally between the signs, with all pair weights summing to one. For calibrated gain $g>0$ the real detector kernel is $C(u)=\sum_\gamma w_\gamma\cos(g\gamma u)$.

`ARGUED` At the midpoint symmetry gives $\int C(u)\,dD(u)=0$. Move the same detector's reference from $u=0$ to $u=+1/4$, one full sample interval later. Its difference reading becomes

$$
\int C(u-1/4)\,dD(u)=\frac15\sum_\gamma w_\gamma[1-\cos(g\gamma/2)]
=\frac25\sum_\gamma w_\gamma\sin^2(g\gamma/4).
$$

If $0<g\le4/H$, every sine argument lies in $(0,1]$. Concavity gives $\sin x\ge x\sin 1$ there, so the difference is at least $g^2\sin^2(1)\sum_\gamma w_\gamma\gamma^2/40>0$. These two histories are equivalent under the centered reading and distinguishable under the displaced reading. RH identifies the spectral line. The path samples and the calibrated gain are additional model data.

<a id="mirror-arc-calibrated-prime-window-smoothing"></a>

**At fixed bandwidth, can smoothing remove the first-order calibration error in the prime contribution to the route reading?** `MODEL` For the reflected midpoint records use the displacement factor $(1-\cos(at))/5$ with $a=\log2+\delta$. Put $K_W(x)=(1-|x|/W)_+$ and compare the frequency windows $F_1=K_{2L}$ and $F_2=(K_L*K_L)/(2L/3)$ in the explicit formula, where the star denotes convolution. Both peak at one and have support $[-2L,2L]$. Take $L>0$ and $|\delta|+2L<\log(3/2)$. Only the prime power $2$ can contribute after modulation. For $|\delta|\le L$ its contribution is $[\log2/(10\pi\sqrt2)]F_j(\delta)$. The comparison concerns the prime term in the [explicit formula](appendix-a-two-shape-tangent-clocks.md#ou-native-bridge-weil-prime-trace).

`ARGUED` Write $r=|\delta|/L\le1$. The triangular window has relative loss $1-F_1(\delta)=r/2$. Rescaling the convolution variable by $L$ and integrating between the breakpoints of the two piecewise linear factors gives $(K_L*K_L)(\delta)=L(2/3-r^2+r^3/2)$. Hence

$$
1-F_2(\delta)=\frac32r^2-\frac34r^3 .
$$

Both windows give nonnegative inverse Fourier weights. The triangle transforms back to a squared sinc and its convolution square to a positive multiple of the squared weight. At $r=1/10$ the first window loses $1/20$ of the aligned prime contribution and the smoothed window loses $57/4000$ at the same support width. The smoothed loss is strictly smaller throughout $0<r<1-1/\sqrt3$. An error estimate for the complete spectral reading must also include the calibration response of the pole and gamma terms.

<a id="mirror-arc-quarter-shift-one-prime-weil"></a>

**Can the quarter-shifted contrast select a single prime from the prime-power term in the explicit formula?** `MODEL` In the [displaced-window experiment](#mirror-arc-paired-zero-quarter-shift), subtract $(1,1/5,1,0,1)$ from $(1,0,1,1/5,1)$. The displaced difference at ordinate $t$ is $(1-\cos(at))/5$, where $a$ is half the gain. Take $a=\log 2$ and choose $0<L<\log(3/2)$. Set $K_L(x)=(1-|x|/L)_+$ and weight each frequency by its inverse Fourier transform $b_L(t)=L\,\operatorname{sinc}^2(Lt/2)/(2\pi)$, where $\operatorname{sinc}(y)=\sin(y)/y$ is continued at zero. Let $h(t)=b_L(t)(1-\cos(at))/5$. Use the [book's explicit formula and Fourier convention](appendix-a-two-shape-tangent-clocks.md#ou-native-bridge-weil-prime-trace), $\widehat h(x)=\int h(t)e^{-ixt}\,dt$.

`ARGUED` Modulation gives $\widehat h(x)=[K_L(x)-(K_L(x-a)+K_L(x+a))/2]/5$. Of the positive prime-power logarithms, only $\log 2$ belongs to the support, with $\widehat h(\log 2)=-1/10$. The central band ends before $\log 2$ and the positive shifted band ends before $\log 3$. Using the [book's frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), sum over both signs of the real ordinates of the nontrivial zeros with multiplicity to obtain

$$
\sum_\gamma h(\gamma)=h(i/2)+h(-i/2)+\frac1{2\pi}\int_{\mathbb R}h(t)\bigl[\Re\psi(1/4+it/2)-\log\pi\bigr]\,dt+\frac{\log2}{10\pi\sqrt2},
$$

where $\psi=\Gamma'/\Gamma$. The test $h$ is entire and decays as $O((1+|t|)^{-2})$ in every fixed horizontal strip, giving absolute convergence of the zero sum and the integral. The left side is the unnormalized nonnegative spectral reading. The last term is the entire prime-power contribution at this bandwidth. The full reading also contains the pole and gamma terms.

<a id="mirror-arc-full-zero-trace-symmetric-error"></a>

**Can a two-sided gain scan bound the error in the whole zero reading?** `MODEL` Subtract the record $(1,1/5,1,0,1)$ from $(1,0,1,1/5,1)$, using the midpoint as time zero. The result is $D=(\delta_{1/4}-\delta_{-1/4})/5$. Shifting the real cosine detector to $+1/4$ gives the single-frequency difference $(1-\cos(a\gamma))/5$, where $a$ is half the gain. For $L>0$ let $B(t)=\operatorname{sinc}^4(Lt/2)$, with $\operatorname{sinc}(y)=\sin(y)/y$ continued by $1$ at zero. Using the [book's frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), sum over all signed zero ordinates with multiplicity and put $S(a)=\sum_\gamma B(\gamma)(1-\cos(a\gamma))/5$ and $M_2=\sum_\gamma B(\gamma)\gamma^2$. Summing over dyadic intervals using $N(T)=O(T\log T)$ and $B(t)=O((1+|t|)^{-4})$ gives $M_2<\infty$.

`ARGUED` Make one reading at $a+\eta$ and one at $a-\eta$ and average them equally. Their deviation from $S(a)$ is

$$
\frac{S(a+\eta)+S(a-\eta)}2-S(a)=\frac15\sum_\gamma B(\gamma)\cos(a\gamma)[1-\cos(\eta\gamma)].
$$

Thus the absolute error is at most $M_2\eta^2/10$ for all real $a,\eta$. At $a=0$, dominated convergence gives limit $M_2/10$ for the deviation divided by $\eta^2$, so the uniform constant is sharp. A single setting $S(a+\eta)$ generally retains the term $S'(a)\eta$. The symmetric scan can also be centered at $a=\log2$. The bound covers the entire spectral reading. The two-setting protocol uses equal and opposite half-gain offsets to cancel the linear terms. At $a=0$, evenness gives $S(-\eta)=S(\eta)$, so either setting alone suffices there.

## Prime-power readings and Gram differences at shared zeros

<a id="mirror-arc-rotor-prime-power-height-contrast"></a>

**Can two settings of the same bilateral gate read out the prime-power weight?** `MODEL` Fix an integer $m\ge2$, apply $(L,R)$ followed by $(R,L)$, and test whether the spinor returns to $+1$. Conditional on a positive zero ordinate $\gamma$, let the first pair of corresponding trigram signs share one sign. Draw the second pair independently with common mean $\cos(\gamma\log m+\phi)$, and draw two independent fair signs for the third pair. Use independent sources across pairs. Let $P_0(\gamma),P_{\pi/2}(\gamma)$ be the conditional return probabilities at reference phases $\phi=0,\pi/2$. Measure each row in both settings. Define the height-normalized contrast $D_m(T)=T^{-1}\sum_{0<\gamma\le T}(P_{\pi/2}-P_0)$, counting ordinates with analytic multiplicity.

`ARGUED` Returning requires all three left-right sign products to agree. The first product equals one and the third is an independent fair sign, giving $P_\phi=(1+\cos^2(\gamma\log m+\phi))/4$. Subtracting settings gives $-\cos(2\gamma\log m)/4$. Use the [book’s classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) in the [explicit formula of Appendix C.1](appendix-c.md) at $x=m^2$ and divide by $\sqrt x=m$. For a prime power $m$ the resonant integral equals $T$ and $\Lambda(m^2)=\Lambda(m)$. For an $m$ with at least two distinct prime factors the nearest prime power contributes a bounded oscillatory integral. Therefore for every fixed $m$,

$$
D_m(T)=\frac{\Lambda(m)}{8\pi m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

`CERT` Use `acb.zeta_zeros(1, 129)` at 128-bit precision to separate successive ordinates, then sum $-\cos(2\gamma\log m)/(4\cdot284)$ over the first 128 entries. Height 284 includes exactly the first 128 positive ordinates. At 128-bit interval precision the left side for $m=2,4,6$ lies respectively in $(0.013813,0.013815)$, $(0.002978,0.002981)$ and $(-0.000880,-0.000877)$. Their respective limits are $\log2/(16\pi)$, $\log2/(32\pi)$ and zero.

If one independent gate trial is run per setting per row, replacing the two conditional probabilities by their return indicators gives an estimator $\widehat D_m$. Let $N(T)$ count the sampled ordinates. With an empty window both sums vanish. For $N(T)>0$ and $u>0$, Hoeffding’s inequality yields $\Pr(|\widehat D_m-D_m|\ge u)\le2\exp[-u^2T^2/N(T)]$, since there are $2N(T)$ independent terms of range length one. An additional systematic probability bias of at most $\epsilon_T$ per setting per row contributes at most $2\epsilon_T N(T)/T$ to the normalized bias. Thus the sampling fluctuations tend to zero, and $\epsilon_T=o(1/\log T)$ suffices for the calibration bias to vanish as well. The model specifies both the prime-power weight predicted by the explicit formula and the precision needed to observe it in randomized gate trials.

<a id="mirror-arc-prime-gram-joined-leg-defect"></a>

**Does multiplying the real readings of two prime-clock legs reproduce the reading of the whole path?** `MODEL` Fix distinct primes $p,q$. At each positive zero ordinate $\gamma$ give three labels $m_a=1,p,pq$ the phases $2\gamma\log m_a$. Give equal weight to each row through height $T$ with analytic multiplicity and denote the row count by $N(T)>0$. Let $G_{ab}$ be the mean cosine of the phase difference. The matrix is positive semidefinite, since the three planar unit vectors on each row give a Gram matrix. Using the same zero and the same conjugate sign on both legs gives $G_{13}$ as the real reading of the full path. If the two legs draw their zeros independently and also draw independent fair conjugate signs, each complex phase has a real expectation and the mean of their product is $G_{12}G_{23}$.

`ARGUED` Put $h_T=T/(2\pi N(T))$, $A=\log(p)/p$ and $B=\log(q)/q$. Use [classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [fixed-frequency estimates in Appendix C.1](appendix-c.md) at $p^2,q^2,(pq)^2$ to obtain

$$
G=I-h_T
\begin{pmatrix}0&A&0\\ A&0&B\\0&B&0\end{pmatrix}
+O_{p,q}\!\left(\frac{\log T}{T}\right).
$$

The first two frequencies are prime powers and the third has two distinct prime factors. The error holds entrywise. Thus $G_{13}=O_{p,q}(\log T/T)$, while the independent-leg product has leading term $ABh_T^2$. Since $h_T\log T\to1$, we get $(\log T)^2(G_{13}-G_{12}G_{23})\to-AB$. The same positive semidefinite matrix supplies a combination insensitive to the first-order shift: use weights $B,-A$ on labels $1,pq$ and zero on the middle label. The matrix multiplying $h_T$ annihilates this combination. The other two eigenvalue shifts are $\pm h_T\sqrt{A^2+B^2}+O_{p,q}(\log T/T)$.

For $p=2,q=3,T=284$, interval enclosures of the 128 positive ordinates give $G_{13}\in(0.00779,0.00780)$ and $G_{12}G_{23}\in(0.01427,0.01428)$. Both observations use the same primes and zero catalogue. Keeping the same row and sign across the join changes the measured contrast.

## Calibrating the compact lift with an empty window {#ou-compact-lift-empty-window-calculation}

`MODEL / ARGUED` An empty window can also calibrate the background of the compact lift $L$ from Chapter 3. In a fixed Hopf frame, encode $v_3i+v_1j+v_2k$ as the unit vector $y=(v_3,v_1+iv_2)$ and take the first coordinate line as the memory window. A calibrated phase $\alpha$ on the second coordinate gives squared lift norm $N_\alpha(y)=1+\operatorname{Re}(e^{i\alpha}z)$, where $z=\bar y_1y_2$. A polar tilt and the same tilt followed by an azimuthal quarter-turn end at $(4i+3j)/5$ and $(4i+3k)/5$. Both have memory share $16/25$ and reading $\sqrt2(N_\alpha-1)=12/25$ at $\alpha=-\pi/4$. [The compact lift](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge)

Set $\delta=1/20$. Convolve four uniform probability densities on $[-1/80,1/80]$ and divide by the result at zero. The even window $g$ has half-width $\delta$ and cosine transform $H(\gamma)=(3\delta/4)\operatorname{sinc}^4(\delta\gamma/4)$, where $\operatorname{sinc}(x)=\sin(x)/x$. By classical RH the nontrivial zeros have the form $1/2+i\gamma$. At each ordinate, average the squared norms at phases $-\pi/2\pm t\gamma$ and subtract $1$. Sum with weights $H(\gamma)$ over signed ordinates with analytic multiplicity to get $Q_t=(\operatorname{Im}z)\sum_\gamma H(\gamma)\cos(t\gamma)$. [@thm-ou-ch03-imported-rh]

For $t>\delta$ the explicit formula gives $Q_t=(\operatorname{Im}z)(B_t-A_t)$. Here $A_t=\sum_{n\ge2}\Lambda(n)g(\log n-t)/\sqrt n$. The pole and Gamma background $B_t$ is the integral over the positive half-line of $2\cosh(u/2)-e^{-u/2}/(1-e^{-2u})$ against $g(u-t)\,\mathrm du$. The reference window at $v=\log6$ contains no prime powers and has $B_v>0$, so $(B_t/B_v)Q_v-Q_t=A_t\operatorname{Im}z$. [Explicit formula for compactly supported twice continuously differentiable tests](lean:D5/S3/Weil/ZetaExplicit/Main.EF_lit_zetaZeroConfig) · [Normalization](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

At $t=\log4$ the window samples only $2^2$. The full reading for the second endpoint exceeds the first by $6\log(2)/25$. Using $H(\gamma)\le192\delta^{-3}|\gamma|^{-4}$ and the two-sided Li sum $\sum_\gamma(\gamma^2+1/4)^{-1}=2+\gamma_{\rm E}-\log(4\pi)<1/20$, the shared cutoff $|\gamma|\le2500$ perturbs the coefficient of $\operatorname{Im}z$ by less than $1/40$. The gap still exceeds $37/250$. At $t=\log10$ the full readings coincide, and at the same cutoff the absolute gap is less than $9/500$. These bounds concern omitted spectral terms with the balancing coefficient set by the full background. [Full Li sum](lean:D5/S3/Weil/ZeroData/ActualReciprocalSquareBounds.actual_pairWeight_hasSum) · [Li sum bound](https://github.com/the-omega-institute/trureturing/blob/97be6150ea27d5693f8c9d93a1d5976565afedad/D5/S3/Weil/Mertens/IntegratedExplicit/RobinActualWeightedBound.lean#L277) · [Balancing identity and tail estimate](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290684048)

The phases $0,-\pi/2$ already recover $z$. Every diagonal phase still measures only $z$, while the memory share $p=|y_1|^2$ obeys $p(1-p)=|z|^2$. On unit rays the ambiguity is exactly the involution $[y_1,y_2]\mapsto[\bar y_2,\bar y_1]$. For example, $(4/5,3i/5)$ and $(3/5,4i/5)$ give identical readings with shares $16/25$ and $9/25$. If a calibrated Hadamard mixing $(y_1,y_2)\mapsto(y_1+y_2,y_1-y_2)/\sqrt2$ is available first, the squared norm is $1/2+p$. The two states then give $57/50$ and $43/50$, respectively.

An automorphic implementation requires calibrating the Petersson Gram matrix of the chosen window and realizing the coherent preparation, phase drive, and mixing controls. The Hermitian Gram matrix here determines the lift norm. For real Gram rank with fixed reference vectors, a rotor orbit can contain different ranks, and pointers of the same rank can lie in different orbits. [Exact counterexamples in both directions](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

## Complementary visibility and finite-height prime-power responses

<a id="mirror-arc-prime-square-one-two-turn-holonomy"></a>

**Can the horizontal phase difference between one and two right-angle turns identify prime-power frequencies in the height limit for each fixed integer frequency?** `MODEL` On the [common-endpoint Clifford routes](appendix-a-native-transverse-probe-resolution.md#mirror-arc-clifford-common-endpoint-clock-carrier), use $S_1=[0,T/2]$ and $S_2=[0,T/4]\cup[3T/4,T]$ respectively for first-axis travel, using the second axis on the complement. Keep the one-turn and two-turn schedules fixed across all rows. Use a known positive zero ordinate $\gamma$ and fixed integer $m\ge2$ to set the metric parameter

$$
d_\gamma(t)=\epsilon\cos(2\pi t/T-3\pi/4+2\gamma\log m),\qquad 0<\epsilon<1 .
$$

This is a family of experimental inputs selected by the zeros. Read the horizontal endpoint phases against a common reference, calibrating the sign as the first-minus-second difference of metric-connection integrals, denoted $\Delta_\gamma$.

`ARGUED` The two schedules exchange only $I=[T/4,T/2]$ and $J=I+T/2$. The modulation changes sign on $J$, and $I$ has midpoint $3T/8$. Direct integration gives

$$
\Delta_\gamma=\sqrt2s\left(\int_I d_\gamma-\int_J d_\gamma\right)
=\frac{2s\epsilon T}{\pi}\cos(2\gamma\log m).
$$

If $2s\epsilon T/\pi<\pi$, the principal phase reading gives this signed real value. Both routes reach the same spinor on each row and have zero difference in their round-connection phases.

Normalize by height $X$ and count $0<\gamma\le X$ with analytic multiplicity. Use the [book’s frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) in the [explicit formula of Appendix C.1](appendix-c.md) at fixed $x=m^2$, divide by $m$, and take real parts. This yields

$$
\frac1X\sum_{0<\gamma\le X}\Delta_\gamma
=-\frac{s\epsilon T}{\pi^2m}\Lambda(m)
+O_{m,s,\epsilon,T}\!\left(\frac{\log^2 X}{X}\right).
$$

For a prime power $m$ the resonant integral equals $X$. If $m$ has at least two distinct prime factors the nearest prime power gives a bounded integral. Set $s=\epsilon=1/2$ and $T=2\pi$ so that the calibrated phase difference has amplitude one radian. Multiplying the [certified height-normalized gate contrast $D_m(284)$](#mirror-arc-rotor-prime-power-height-contrast) by $-4$, the height-normalized phase sum is about $-0.05526$ for $m=2$ and $0.00351$ for $m=6$. Their limits are $-\log2/(4\pi)$ and zero. The zeros select the calibrated metric schedules here. The resulting signal belongs to this specified transport experiment.

<a id="mirror-arc-complementary-visibility-prime-frequency"></a>

**How can a prime-power signal survive after complementary routes erase the sign of each individual transport phase?** `MODEL` In the [experiment with route inputs selected by positive ordinates of Riemann zeta zeros](#mirror-arc-prime-square-one-two-turn-holonomy), fix an integer $m\ge2$ and put $\theta=2\gamma\log m$. Give equal weights to the first-axis set $S=[0,T/4]\cup[T/2,3T/4]$ and its complement. Under the drive $d(t)=\epsilon\sin(4\pi t/T+\theta+\phi)$, direct integration gives phases $\pm A\cos(\theta+\phi)$ relative to round transport, where $A=\sqrt2s\epsilon T/\pi$. Read the real part $V_\phi=\cos(A\cos(\theta+\phi))$ of the normalized coherent sum against the same reference. Use two preparations, $\phi=0,\pi/2$, for each positive zero ordinate.

`ARGUED` Put $Q_\gamma(A)=2(V_{\pi/2}-V_0)/A^2$. The second-order expansion of cosine at zero with remainder at most $|x|^4/24$ gives

$$
|Q_\gamma(A)-\cos(4\gamma\log m)|\le (A^2/12)(\sin^4\theta+\cos^4\theta)\le A^2/12 .
$$

Let $N(X)$ count $0<\gamma\le X$ with analytic multiplicity. The [book's frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) identifies the real part of each normalized zero contribution with the critical-line cosine. At fixed $x=m^4$ in the [explicit formula of Appendix C.1](appendix-c.md), $\Lambda(m^4)=\Lambda(m)$ and $\sqrt{x}=m^2$. Thus

$$
\frac1X\sum_{0<\gamma\le X}Q_\gamma(A)=-\frac{\Lambda(m)}{2\pi m^2}
+O_m\!\left(\frac{\log^2 X}{X}\right)+E_X,\qquad |E_X|\le\frac{N(X)A^2}{12X}.
$$

Since $N(X)=O(X\log X)$, using $A=1/\log X$ gives the fixed-$m$ limit with a finite nonzero gain at each height. The limit is strictly negative for prime powers and zero for integers with at least two distinct prime factors. If each visibility reading has absolute error at most $\eta$, the additional per-row error in $Q_\gamma$ is at most $4\eta/A^2$. Lower gains therefore require more precise readout.

If each visibility has absolute error at most $\eta$, the height-normalized measurement error is at most $4\eta N(X)/(XA^2)$. For $A=1/\log X$, the bound $N(X)=O(X\log X)$ gives the sufficient condition $\eta=o((\log X)^{-3})$.

`CERT` For height 284 and $A=1/4$, evaluate the first 129 positive zeros with 128-bit ball arithmetic and check that ordinates 128 and 129 bracket 284. Summing $Q_\gamma$ over the first 128 ordinates and dividing by 284 gives $-0.01186,-0.02936,-0.06213$ for $m=2,4,6$ respectively, rounded to five decimal places. At this height the two-prime integer $m=6$ gives the largest magnitude of the three, an explicit distinction between finite-height amplitude ranking and the prime-power limit criterion.

<a id="ou-four-click-calibration-thresholds"></a> When only the total of four clicks is reported, fixing every labelled three-click marginal still allows a fourth-order parity term to vary. Common and separately fitted calibrations give different thresholds for coincidence. [Count laws under the two calibrations](appendix-a-waist-design-corrections.md#ou-four-click-population-and-calibration)

<a id="mirror-arc-four-route-fourth-order-prime-harmonic"></a>

**Can a change in route weights move the first angle-dependent prime-power signal from second to fourth order?** `MODEL` In the [coherent sum over complementary arcs](#mirror-arc-complementary-visibility-prime-frequency), put $H=T/2$, $\omega=2\pi/H$ and $\lambda=s/\sqrt2$. A three-turn route uses the first-axis set $S(a,c)=[0,a]\cup[a+c,H+c]$. For the drive $d(t)=\epsilon\sin(\omega t+\theta)$ its connection integral relative to round transport is $(2\lambda\epsilon/\omega)\operatorname{Re}(e^{i\theta} Z)$ with $Z=(1-e^{i\omega a})(1-e^{i\omega c})$. Take $(a,c)/H=(1/4,3/4)$ or $(1/4,1/4)$, giving $Z=2$ or $-2i$, respectively. Include the complementary route for each setting and weight all four equally. Every turn takes place at an integer multiple of one eighth of a run.

`ARGUED` Writing $B=4\lambda\epsilon/\omega$ for the gain, the normalized coherent sum is

$$
V(\theta)=\tfrac12[\cos(B\cos\theta)+\cos(B\sin\theta)] .
$$

Its quadratic term $-B^2/4$ is independent of $\theta$, and its quartic term is $B^4(3+\cos4\theta)/192$. Rotate the input angle by $\pi/4$ and take the difference to get

$$
\left|\frac{96[V(\theta)-V(\theta+\pi/4)]}{B^4}-\cos4\theta\right|\le\frac{2B^2}{15}.
$$

For this bound use the sixth-order remainder $|x|^6/720$ for each cosine and $\cos^6\theta+\sin^6\theta\le1$. An error of at most $\eta$ in each coherent-sum reading contributes at most $192\eta/B^4$ to the scaled difference.

Set $\theta=2\gamma\log m$ for a fixed integer $m\ge2$, counting $0<\gamma\le X$ with analytic multiplicity. With the [book's verified classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis), the [explicit formula of Appendix C.1](appendix-c.md) at $x=m^8$ gives $-\Lambda(m)/(2\pi m^4)$ as the limit of the sum of $\cos4\theta$ divided by $X$. The additional height-normalized error of the four-route difference is at most $2N(X)B^2/(15X)$, which tends to zero for $B=1/\log X$. With absolute error at most $\eta$ per coherent reading, the height-normalized measurement error is at most $192\eta N(X)/(XB^4)$. For $B=1/\log X$, the sufficient condition $\eta=o((\log X)^{-5})$ makes this error vanish.

`CERT` At $B=1/4$ and height 284, 128-bit ball arithmetic on the first 128 positive ordinates gives the summed scaled differences divided by 284 as $-0.02942,-0.05601,-0.00105$ for $m=2,4,6$ respectively, rounded to five decimal places. The same endpoint budget thus permits different leading angular harmonics according to the symmetry of the four-route preparation.

## Can six prime references detect a shared clock? {#ou-shared-prime-clock-experiment}

Fix $a>0$. Weight the signed ordinates $|\gamma|>H$ of the actual $\zeta$ zeros by $(a^2+\gamma^2)^{-1}$, counting analytic multiplicity, and normalize to obtain the Poisson high-tail law. For $p_j=2,3,5,7,11,13$, prepare bit $j$ in $(\lvert0\rangle+e^{i\Gamma_j\log p_j}\lvert1\rangle)/\sqrt2$. The shared-clock preparation uses one draw $\Gamma_j=\Gamma$ for all six bits, while the independent preparation redraws from the same law for each bit. The two preparations have equal priors. Each conditional state is a six-qubit product, so both averaged states are fully separable. Sharing refers to the random ordinate driving the reference phases.

::: {.proposition #prop-ou-shared-prime-clock-readout title="Local and collective discrimination of six-prime clocks" status="written-proof" proof="pf-ou-shared-prime-clock-readout" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix D, Local and collective discrimination of six-prime clocks" request="https://github.com/the-omega-institute/trureturing-requests/issues/1603"}
Use the preparations above and the book's classical Riemann hypothesis input [@thm-ou-ch03-imported-rh]. Set $L=\log(H/(2\pi))+1$ and $b_j=(\log p_j)/\sqrt{p_j}$. Measure Pauli $X$ on each bit. For any set $S$ of $k=2,\ldots,6$ distinct reference bits, the joint cumulant under the shared preparation is

$$
-\frac{(k-1)!}{L^k}\prod_{j\in S}b_j+O(H^{-1}),
$$

so it is strictly negative for sufficiently large $H$. Under independent redraws the joint cumulants vanish exactly. As $H\to\infty$, the optimal collective success probability $P_{\rm joint}$ and the success probability $P_X$ of local $X$ measurements with the optimal classical decision both have the expansion

$$
\frac12+\frac{C_2}{L^2}+\frac{C_4}{L^4}+\frac{C_6}{L^6}+O(H^{-1}).
$$

For $x\in\{-1,1\}^6$, write $e_k(x)=\sum_{|S|=k}\prod_{j\in S}b_jx_j$. For $k=2,4,6$, $C_k=256^{-1}\sum_x\operatorname{sign}(e_2(x))e_k(x)$. The three coefficients lie in the respective rational open intervals

$$
\begin{aligned}
&(0.3166583167852744,\,0.3166583167852745),\\
&(-0.0529809744523630,\,-0.0529809744523629),\\
&(-0.0052902754098362,\,-0.0052902754098361).
\end{aligned}
$$

The difference satisfies $0\le P_{\rm joint}-P_X=O(L^2/H^2)$.
:::

::: {.proof #pf-ou-shared-prime-clock-readout}
Write $F_H(s)=\mathbb E\cos(s\Gamma)$ for the tail mean. With the classical RH input, use the fixed-frequency Landau tail estimate on this page at power $m=2$. Replacing $\gamma^{-2}$ by $(a^2+\gamma^2)^{-1}$ costs $O_a(H^{-3}\log H)$ in the positive tail, by the pointwise bound $a^2\gamma^{-4}$ and the zero count. Partial summation of the positive zero count with main density $\log(u/(2\pi))/(2\pi)$ gives tail mass $L/(2\pi H)+O_a(H^{-2}\log H)$. The factor $2$ from the two signs cancels upon normalization. Thus at fixed $s\ne0$ we have $F_H(s)=-\Lambda(e^{|s|})e^{-|s|/2}/L+O_{s,a}(H^{-1})$, where $\Lambda$ vanishes outside integer prime powers. [Fixed-frequency Landau tail estimate](#ou-app-prime-pair-signed-tail) · [@prop-ou-poisson-tail-prime-cube]

Given the ordinates, the $X$ outcomes are independent with means $\cos(\Gamma_j\log p_j)$. Each marginal mean is $m_j=F_H(\log p_j)=-b_j/L+O(H^{-1})$. For a shared draw, a product of cosines at two or more distinct primes expands into cosines at frequencies $s=\sum_{j\in S}\pm\log p_j$. By unique factorization, $e^{|s|}$ is neither one nor an integer prime power, so each shared product moment of this kind is $O(H^{-1})$. In the partition formula for the joint cumulant, only the partition into singletons can contribute above that error scale. Its coefficient $(-1)^{k-1}(k-1)!$ times $\prod_{j\in S}m_j$ gives the negative leading term. Independent outcomes have zero mixed cumulants.

In the computational basis, let $T$ mark the bits set to $1$, at address $t_T=\log\prod_{j\in T}p_j$. The $(T,U)$ entry of the shared state $\rho$ is $F_H(t_T-t_U)/64$. Only addresses differing in a single bit $j$ contribute an off-diagonal leading term $-b_j/L$ to $64\rho$. With $X_j$ the bit flip on coordinate $j$, this gives $\rho=(I-\sum_j b_jX_j/L)/64+O(H^{-1})$. Symmetry of the signed tail gives zero sine means, so the independent state is $\sigma=2^{-6}\bigotimes_j(I+m_jX)$.

Write $\delta=\rho-\sigma=D+E$ with $D=\operatorname{diag}_X\delta$ and $E$ the off-diagonal part in the product $X$ basis. This is the Walsh basis on the address cube, indexed by the sign record $x$. Expanding the product for $\sigma$ gives $\|E\|=O(H^{-1})$ in fixed dimension and

$$
D_{xx}=-\frac1{64}\sum_{k=2}^6(-1)^k e_k(x)L^{-k}+O(H^{-1}).
$$

For equal priors, the optimal classical decision chooses the preparation more likely to produce $x$. This gives $P_X=1/2+\|D\|_1/4$, where $\|\cdot\|_1$ is the trace norm. A binary collective measurement uses an effect $0\le M\le I$ to decide for the shared preparation and succeeds with probability $1/2+\operatorname{Tr}(M\delta)/2$. The positive spectral projector of $\delta$ maximizes this expression, giving $P_{\rm joint}=1/2+\|\delta\|_1/4$.

The rational replay encloses the $b_j$ and enumerates all $64$ sign records, certifying $\min_x|e_2(x)|>0.0674954$ and the coefficient intervals above. For sufficiently large $H$, the sign of $D_{xx}$ is therefore $-\operatorname{sign}(e_2(x))$ and $|D|\succeq cL^{-2}I$ for some $c>0$. Pairing $x$ with $-x$ after taking absolute values cancels the odd powers and leaves $C_2,C_4,C_6$. [Rational replay of the six-prime readings](https://github.com/the-omega-institute/trureturing-experiments/blob/9db4eed870d1fdbce9e1e434148443d8c622c12b/experiments/omega-unification/written-proof-certificates/six-prime-clocks.py)

For Hermitian $A$ and positive definite $Y$, apply Hilbert–Schmidt Cauchy–Schwarz to $Y^{1/2}$ and $Y^{-1/2}|A|$, then use $2uv\le u^2+v^2$ to get $2\operatorname{Tr}|A|\le\operatorname{Tr}Y+\operatorname{Tr}(A^2Y^{-1})$. Set $A=D+E$ and $Y=|D|$. The terms linear in $E$ vanish in the trace because $E$ has zero diagonal. Hence

$$
0\le\|D+E\|_1-\|D\|_1
\le\tfrac12\operatorname{Tr}(E^2|D|^{-1})=O(L^2/H^2).
$$

This gives the same expansion in logarithmic powers for both measurements and allows a finite-height advantage for the collective measurement.
:::

## Uniform error for a moving three-phase prime window {#ou-three-phase-prime-window-error}

`ARGUED` Let $a_j=m_j\omega+n_j\nu>0$ for $1\le j\le3$, where $m_j,n_j\in\mathbb Z$ and $\omega>0$. Suppose $\alpha=\nu/\omega$ satisfies $\|k\alpha\|\ge\kappa |k|^{-\sigma}$ for all $k\ne0$, with $\kappa>0$ and $1\le\sigma<2$. Here $\|\cdot\|$ is distance to the nearest integer. For real offsets $\phi=(\phi_1,\phi_2,\phi_3)$ and any map $H:\{\pm1\}^3\to[-1,1]$, put

$$
f_\phi(t)=H\bigl((s(a_jt+\phi_j))_{j=1}^3\bigr),
\qquad
C_\phi=\int_{\mathbb T^2}H\bigl((s(m_jx+n_jy+\phi_j))_{j=1}^3\bigr)\,\frac{dx\,dy}{(2\pi)^2}.
$$

Use $\mathbb T=\mathbb R/(2\pi\mathbb Z)$ and $s(u)=\operatorname{sgn}(\cos u)$ with a fixed sign at zeros. Write $S_f(B,T)=\sum_{B<\log p\le B+T}(\log p)f_\phi(\log p)/p$ and let $W(B,T)$ be the same sum with $f_\phi=1$. The window has left endpoint $B\ge0$ and length $T>0$. There exist constants $K,A>0$ that depend only on the frequency representation and the Diophantine parameters, such that for all offsets, maps $H$ and windows,

$$
\begin{aligned}
|S_f(B,T)-C_\phi W(B,T)|&\le K+A(1+B)^2e^{-B/2},\\
|W(B,T)-T|&\le A(1+B)^2e^{-B/2}.
\end{aligned}
$$

Hence for $W(B,T)>0$ the normalized mean differs from $C_\phi$ by at most the first bound divided by $W(B,T)$. In particular the error is $O(T^{-1})$ as $T$ grows uniformly in $B$ and $\phi$. The term involving $B$ comes from the prime weights.

Taking the supremum over $|H|\le1$ and dividing by two bounds the total variation distance between the full three-sign prime law and the torus law by $(K+A(1+B)^2e^{-B/2})/(2W(B,T))$.

**Continuous windows.** Put $L=2\pi/\omega$. The shift by $B$ adds $a_jB$ to the offsets and leaves $C_\phi$ unchanged by torus translation. Thus we may take the left endpoint as zero for the continuous integral. Write

$$
F(v)=\int_0^L H\bigl((s(a_ju+\phi_j+n_jv))_{j=1}^3\bigr)\,du.
$$

A complete block of length $L$ with index $r$ contributes $F(2\pi r\alpha)$. On $[0,L]\times[0,2\pi]$ every sign boundary has form $u=(\pi/2+\ell\pi-\phi_j-n_jv)/a_j$ for an integer $\ell$. The number of lines meeting the rectangle is bounded in terms of the frequency data uniformly in $\phi$. Add $u=0,L$. Between successive intersections in $v$, the order and the sign labels of consecutive intervals in $u$ are fixed, so $F$ is affine there. Identically coincident lines can be treated as one boundary. For each $v$ only finitely many $u$ are cosine zeros, so dominated convergence gives continuity at intersections and at the periodic join. The slopes and number of pieces are uniformly bounded. Consequently $F'$ has uniformly bounded variation, and integration by parts on the pieces gives $|\widehat F(k)|\le M/k^2$ for $k\ne0$, with a uniform $M$. In the mean of $F$ change variables to $x=\omega u$, $y=\nu u+v$ modulo $2\pi$. The inner $v$ integral covers a whole circle, so $\widehat F(0)=LC_\phi$.

For $N\le k<2N$, their points $k\alpha\bmod1$ and zero have pairwise circular separation at least $\kappa/(2N)^\sigma$. If their distances from zero are sorted as $d_1\le\cdots\le d_N$, at most two points of each successive separation length fit on the two sides of zero, so $d_j\ge\kappa j/(2(2N)^\sigma)$. It follows that $\sum_{N\le k<2N}\|k\alpha\|^{-1}=O_{\kappa,\sigma}(N^\sigma\log(2N))$. Since $|1-e^{2\pi ik\alpha}|\ge4\|k\alpha\|$, summing dyadic blocks gives

$$
\sum_{k\ne0}\frac{|\widehat F(k)|}{|1-e^{2\pi ik\alpha}|}<\infty
$$

uniformly in $H,\phi$. The geometric sum over any number of complete blocks costs at most $2/|1-e^{2\pi ik\alpha}|$ for mode $k$. Absolute convergence and an incomplete final block of discrepancy at most $2L$ give $|\int_B^{B+T} f_\phi(t)\,dt-C_\phi T|\le K$ for one uniform $K$.

**Prime windows.** The [prime-weight comparison for intervals of log length at most one](ch15-s05-s02-prime-octant-records.md#ou-spin-fixed-pair-prime-extension) gives a bound $O((1+j)^2e^{-j/2})$ on each subinterval of $[j,j+1]$ for integer $j\ge0$, including either endpoint convention, using the frozen RH Chebyshev estimate. In a unit cell the three cosines have a bounded number of zeros in terms of $a$. Split the part of the window in that cell into intervals of constant $f_\phi$ and include tied prime atoms separately. Each such atom costs at most $(j+1)e^{-j}$. Sum over $j\ge\lfloor B\rfloor$ to get $S_f(B,T)=\int_B^{B+T}f_\phi(t)\,dt+O_a((1+B)^2e^{-B/2})$. The same estimate with the constant reading gives the result for $W$. The constants remain uniform even when a prime is at the right endpoint or at a cosine zero.

The arithmetic error can also be evaluated directly. For all $x\ge1$, $|\theta(x)-x|\le8\sqrt x(1+\log x)^2$. Above $5000$ combine the frozen bound for $\psi(x)$ with $\psi(x)-\theta(x)\le \sqrt x(\log x)^2/\log 2$. Below $5000$, use $|\theta(x)-x|\le x(1+\log x)$ and $\sqrt x/(1+\log x)<8$. On a half-open subinterval of $[j,j+1]$, partial summation has two endpoint terms and an integral of log length at most one. Each costs at most $8(j+2)^2 e^{-j/2}$. Reinstating the prescribed value at a right endpoint costs at most $2(j+1)e^{-j}$. The number of constant pieces in a cell is at most $M_a=4+\sum_j\lceil a_j/\pi\rceil$. With $b=\lfloor B\rfloor$, $q=e^{-1/2}$, put

$$
P(B)=26(b+2)^2e^{-b/2}\frac{1+q}{(1-q)^3}.
$$

Summing the cell bounds uses $b+r+2\le(b+2)(r+1)$ and $\sum_{r\ge0}(r+1)^2q^r=(1+q)/(1-q)^3$. Thus the unnormalized comparison errors for $S_f$ and $W$ are at most $M_aP(B)$ and $P(B)$, respectively. In particular, $T>P(B)$ guarantees positive prime mass.

**Finite parity experiment.** For $a=(1,\sqrt2,1+\sqrt2)$, take $(\omega,\nu)=(1,\sqrt2)$. If $m$ is nearest to $k\sqrt2$, then $|2k^2-m^2|\ge1$ gives $\|k\sqrt2\|\ge(2\sqrt2|k|+1/2)^{-1}$. Hence this triple satisfies the hypothesis with $\sigma=1$. With zero offsets and $H(x)=x_1x_2x_3$, its torus mean is $1/2$ by the [three-sign calculation](ch15-s05-s02-prime-octant-records.md#ou-prime-three-phase-parity). Uniform even masks make all pair marginals exactly uniform at each nonempty prime window and preserve its parity. Flipping one registered sign under the second hypothesis yields equal-prior optimal success $(1+|S_f(B,T)/W(B,T)|)/2$ with the calibrated gain-one read. The estimate above gives $3/4+O(T^{-1})$ uniformly over the window origin.

**Sharp order at the prefix.** Set $B=0$, take $H(x)=x_1x_2x_3$ and suppose $|C_\phi|<1$. Put $D(T)=S_f(0,T)-C_\phi W(0,T)$ and $G(T)=\int_0^T(f_\phi(t)-C_\phi)\,dt$. The summable cell errors show that $D(T)-G(T)$ converges to a constant. Let $L=\limsup_{T\to\infty}|D(T)|$. If $L$ is finite, then for every $\epsilon>0$ the oscillation of $G$ on a sufficiently late tail is at most $2(L+\epsilon)$. On an interval of length $T$ in that tail, $G$ is monotone on each constant-sign piece. There are at most $4+T\sum_j a_j/\pi$ such pieces, by the spacing of the cosine zeros. Its total variation per unit time tends to $1-C_\phi^2$ since $|f_\phi-C_\phi|=1-C_\phi f_\phi$ almost everywhere. Bounding the variation of each piece by the tail oscillation and sending $\epsilon$ to zero gives

$$
\limsup_{T\to\infty} T\left|\frac{S_f(0,T)}{W(0,T)}-C_\phi\right|
\ge \frac{\pi(1-C_\phi^2)}{2\sum_j a_j}.
$$

Here $W(0,T)/T\to1$ and the inequality also holds when $L$ is infinite. Half the lower bound applies to the total variation error by testing with parity. The same is true for absolute error in calibrated success, since $S_f/W$ converges to $C_\phi$ and thus the absolute-value map preserves their difference eventually. This also holds for every cutoff if $C_\phi=0$. For the resonant zero-offset example the success-error lower bound after multiplication by $T$ is $3\pi/[32(1+\sqrt2)]$.

**Finite bound from a zero-ordinate certificate.** The prime-window comparison above uses only the three fixed positive frequencies. It can be combined with a finite certificate when the full integer-relation lattice is unknown. Use the squared Fejér kernel and its normalization $A_m=(2m^2+1)/(3m)$ from the [three-sign calculation](ch15-s05-s02-prime-octant-records.md#ou-prime-three-phase-parity). Let $m\ge2$, $d=2m-2$, and suppose

$$
\Delta\le |k_1a_1+k_2a_2+k_3a_3|
\quad\text{for every all-odd }k\in\mathbb Z^3\text{ with } |k_j|\le d,
\qquad \Delta>0.
$$

For $H(x)=x_1x_2x_3$, put $J_d=(4/\pi)\sum_{1\le k\le d,\,k\ \mathrm{odd}}1/k$. Then

$$
\left|\int_B^{B+T} f_\phi(t)\,dt\right|
\le \frac{6T}{A_m}+\frac{4\pi}{A_m}\sum_{j=1}^3\frac1{a_j}
     +J_d^3\min\{T,2/\Delta\}.
$$

Indeed each smoothed sign has uniform bound one and period $2\pi/a_j$ as a function of time. Its $L^1$ error from the original sign, averaged over that period, is at most $2/A_m$. The error is nonnegative, so the integral over the remaining partial period is at most the full-period integral $4\pi/(a_jA_m)$. Telescope the three factors to get the first two terms. The smoothed product has only the indicated odd modes, whose absolute coefficients sum to at most $J_d^3$ by the cosine-sign coefficients and the probability normalization of the kernel. Integrating each exponential over the window costs at most $\min\{T,2/\Delta\}$, independently of the offsets. Add $M_aP(B)$ to the right side and divide by $W(B,T)$ to bound the absolute normalized prime parity mean. For the ordinates $(\gamma_1,\gamma_4,\gamma_5)$, the integer interval certificate in the cited calculation gives $\Delta=(30560-8991)/10^9$ for $m=500$. This yields a finite-window upper bound on the calibrated parity advantage for these actual ordinates using only their tabulated intervals and the frozen Chebyshev input.

**A smaller bound using the mode weights.** For the same three ordinate intervals and $m=500$, the integrated smoothed product has magnitude less than $1.1$ in every window. In the continuous bound above this replaces $J_d^3\min\{T,2/\Delta\}$ by $\min\{J_d^3T,1.1\}$.

Let $h=(14134725142,30424876126,32935061588)$ be the tabulated centers at scale $10^9$. Write $N_v=\sum_{|s|<m}(m-|s|)(m-|v-s|)_+$, where $x_+=\max(x,0)$. The squared Fejér taper at $v$ is $N_v/N_0$. For positive odd $v\le d$ put

$$
Q=10^{12},\qquad L_0=10^5,\qquad
c_v=\left\lceil\frac{637L_0N_v}{1000vN_0}\right\rceil,
\qquad Q_1=2\sum_{v=1,3,\ldots,997}c_v .
$$

Because $2/\pi<637/1000$, $c_v/L_0$ bounds the absolute smoothed sign coefficient for both modes $\pm v$. For each positive odd $i\le d$ and signed odd $j$ with $|j|\le d$, define $k_0=2\lfloor-(h_1i+h_2j)/(2h_3)\rfloor+1$. It is a nearest odd integer to the center of the third coordinate resonance. Enumerate $k=k_0+2r$ for $-16\le r\le16$ and retain $|k|\le d$. For retained triples set $D_{ijk}=|h_1i+h_2j+h_3k|-3(i+|j|+|k|)>0$. The integration bound on the retained terms, including their simultaneous negatives, is at most

$$
\frac1Q\sum_{\text{retained }(i,j,k)}
\left\lceil\frac{4\cdot 10^9 Q\,c_i c_{|j|} c_{|k|}}{D_{ijk}L_0^3}\right\rceil .
$$

The factor four includes the bound $2/|k\cdot a|$ on one exponential and the two simultaneous signs. Each omitted third coordinate is at center distance at least $33h_3$ in the scaled linear form. Subtracting the largest possible ordinate error gives a gap of at least $(33h_3-9d)/10^9$. The omitted sum is bounded by $2\cdot10^9(Q_1/L_0)^3/(33h_3-9d)$. Using integer division with the displayed ceilings gives $N_0=83333500$, $Q_1=448858$, and $15139311$ retained triples. The retained numerator is $924762796301$, and the omitted bound rounded up to units $1/Q$ is $166411942295/Q$. Their sum is less than $1.1$. For the full continuous parity integral add the smoothing and partial-period errors from above. For the prime law add $M_aP(B)$ and normalize by $W(B,T)$.

For example, $B\ge50$ and $T\ge1200$ guarantee that calibrated success for these three ordinates is less than $0.5095$ at every offset. Indeed $M_a=30$, $(4\pi/A_{500})\sum_j a_j^{-1}<0.006$, and $P(B)\le P(50)<10^{-4}$. The last inequality follows from $e>27/10$, $q<5/8$, and the formula for $P$. Then $(6T/A_{500}+1.106+30\cdot10^{-4})/[2(T-10^{-4})]<0.0095$ for $T\ge1200$ by direct comparison.
