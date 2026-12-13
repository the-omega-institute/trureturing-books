# Finite moments of limiting prime amplitudes {#ou-zeta-all-height-finite-moments}

The [all-height prime-amplitude limits](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-measure-limits) have common total mass $G>0$. Divide each such measure by $G$ to obtain a probability. If two of these probabilities $P,Q$ have identical moments of orders $0,\ldots,n$, where $n\ge1$, then
$$
 W_1(P,Q)\le\frac{C}{\log(n+1)}.
$$
The constant is uniform over the limit class. A bound for unequal moments quantifies how errors in the scalar readings affect distributional resolution.

## The analytic moment comparison

By the [uniform exponential tails](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-limit-density), for any fixed $0<a<1/6$ the integrals of $e^{a|x|}$ are bounded uniformly over the probability class. Let $F(z)=\int e^{izx}\,d(P-Q)(x)$. It is analytic in $|\operatorname{Im}z|<a$ and bounded there by a common constant $M_a$. The conformal map $\phi(z)=\tanh(\pi z/(4a))$ sends this strip to the disk and $\phi(0)=0$. Write
$$
 E_n=\sum_{j=0}^n\left|[w^j]\sum_{k=0}^n
 \frac{i^k}{k!}\left(\int x^k\,d(P-Q)(x)\right)
 \left(\frac{4a}{\pi}\operatorname{arctanh}w\right)^k\right|.
$$
This is the sum of absolute coefficients of the degree-$n$ Taylor polynomial of $F\circ\phi^{-1}$ at zero, computed entirely from the given moment differences. Subtract that polynomial, divide the remaining function by $w^{n+1}$, and apply the maximum principle on circles of radius tending to one. Thus
$$
 |F(t)|\le E_n+(M_a+E_n)|\phi(t)|^{n+1}
$$
for real $t$. Put $T=(a/\pi)\log(n+1)$. For $|t|\le T$, $1-|\phi(t)|\ge 2/(\sqrt{n+1}+1)\ge 1/\sqrt{n+1}$. Hence the power on the right is at most $e^{-\sqrt{n+1}}$.

## From Fourier data to Wasserstein distance

Choose any fixed even nonnegative Schwartz probability density $k$ with angular Fourier support in $[-1,1]$, and let $k_T(x)=Tk(Tx)$. Coupling each probability with an independent displacement of density $k_T$ bounds its Wasserstein distance to its convolution by $\int|x|k(x)\,dx/T$. By Fourier inversion the supremum norm of the difference of the two convolved densities is at most $T\sup_{|t|\le T}|F(t)|/\pi$.

For a $1$-Lipschitz test vanishing at zero, the integral of its absolute value on $[-T,T]$ is at most $T^2$. Outside this interval the integral against the sum of the convolved laws is at most the sum of their second moments divided by $T$. For $T\ge1$ these moments are uniformly bounded by the exponential-moment bound and the second moment of $k$. Kantorovich–Rubinstein duality therefore gives
$$
 W_1(P,Q)\le C_a/T+(2/\pi)T^3 E_n,\qquad T\ge1.
$$
Here the term $T^3M_a e^{-\sqrt{n+1}}$ is absorbed into $C_a/T$. When the first $n$ moments agree, $E_n=0$. Fix $a$ and enlarge the constant for the finitely many $n$ with $T<1$, using the common first-moment bound. This proves the uniform resolution stated above.

## Moment tolerance and sharpness under the tail assumption {#ou-zeta-all-height-moment-tolerance}

Write $\Delta m_k=\int x^k\,d(P-Q)(x)$. Since the coefficients of $(\operatorname{arctanh}w)^k$ are nonnegative, their sum through degree $n$ is at most $\rho^{-n}(\operatorname{arctanh}\rho)^k$ for $0<\rho<1$. Take $\rho=n/(n+1)$ and use $\Delta m_0=0$. The transformed error therefore satisfies
$$
 E_n\le e\sum_{k=1}^n\frac{|\Delta m_k|}{k!}
        \left(\frac{2a}{\pi}\log(2n+1)\right)^k.
$$
A common raw moment discrepancy at most $\tau$ gives $E_n\le e\tau(2n+1)^{2a/\pi}$. The added term in the Wasserstein estimate is at most $C_a\tau(2n+1)^{2a/\pi}\log^3(n+1)$ when $T\ge1$.

The logarithmic order is sharp for the wider class of smooth probability densities with a common exponential envelope. Put $T_n=(2/\pi)\log(4n)$ and
$$
 H_n(z)=\tanh^{2n}(\pi z/4)
       [e^{-(z-T_n)^2}+e^{-(z+T_n)^2}],\qquad
 h_n(x)=\frac1{2\pi}\int_{\mathbb R}e^{-itx}H_n(t)\,dt.
$$
For $|\operatorname{Im}z|\le1$, the hyperbolic tangent has modulus at most one, as follows from $|\tanh(u+iv)|^2=(\sinh^2u+\sin^2v)/(\sinh^2u+\cos^2v)$ for $|v|\le\pi/4$. The two Gaussians have a uniformly bounded integral along these horizontal lines. Shift the inverse Fourier integral to imaginary part $-\operatorname{sgn}x$. The vertical segments vanish by Gaussian decay and $|h_n(x)|\le(e/\sqrt\pi)e^{-|x|}$. The function $h_n$ is real, even and smooth. Its Fourier transform has a zero of order $2n$ at zero, so the moments of $h_n$ vanish through degree $n<2n$.

Take the probability density $b(x)=Z^{-1}\exp[-(3/4)\sqrt{1+x^2}]$. For a fixed $\epsilon>0$ sufficiently small, $\epsilon|h_n|\le b/2$ for all $n$, since $b\ge Z^{-1}e^{-3/4}e^{-|x|}$. Thus $b\pm\epsilon h_n$ are positive smooth probability densities with identical moments through order $n$ and a common envelope $3e^{-3|x|/4}/(2Z)$. The $1$-Lipschitz test $\cos(T_n x)/T_n$ separates them in $W_1$ by at least $2\epsilon H_n(T_n)/T_n$. Here $\tanh(\pi T_n/4)=(4n-1)/(4n+1)$, whose $2n$th power is at least $e^{-4/3}$ by $\log(1-y)\ge-y/(1-y)$. As $\log(4n)\le2\log(n+1)$, this gives the asserted lower bound of order $1/\log(n+1)$. Sharpness within the specific class of prime-amplitude limits remains open.

## Windowed moments from a controlled Hopf preparation {#ou-zeta-all-height-windowed-native-moments}

MODEL / ARGUED. Let $K_r,F_r,A=c_*/r,S(r)=r^3e^{A/2}$ and $\mu_r$ be as in the weak-limit theorem. Suppose a programmable preparation supplies $q_u(X)=\exp(j uX/2)$, where $X$ has density $K_r$, independently of the zeta ordinate in the [calibrated prime-2 contrast](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout). Its $i$-axis Hopf coordinate is $\cos(uX)$. By linearity in the density matrix, the average numerator contrast is the reference contrast times $\mathbb E\cos(uX)=F_r(u)$. The gain and offset must be common throughout the mixture and corresponding reference. The ratio identity also holds for a common finite zero prefix having positive reference contrast. If the ideal reference is at least $d>e$ and both contrasts have absolute error at most $e$, the ratio error is at most $2e/(d-e)$. A uniform preparation angle error $\alpha$ adds at most $\alpha$.

Fix $L\ge1$ and a nonnegative integer $k$, and take $r$ sufficiently small that $A\ge2(L+1)$. Choose a Lipschitz cutoff $\chi_L$ equal to one on $[-L,L]$, zero outside $[-L-1,L+1]$ and between zero and one elsewhere, and put $\psi_k(t)=t^k\chi_L(t)$. On $I=[A-L-1,A+L+1]$ use a mesh of maximum spacing $\delta$ and a piecewise constant estimate $\widehat F_r$ from one decoded reading per interval, with absolute reading error at most $\epsilon$. Then
$$
 \widehat M_{r,k,L}=\frac{c_*^2}{G S(r)}\int_I
       \frac{e^{u/2}}{u}|\widehat F_r(u)|\psi_k(u-A)\,du,\qquad
 \left|\widehat M_{r,k,L}-\frac1G\int\psi_k\,d\mu_r\right|
 \le C_{k,L}r^{-2}(\epsilon+r\delta+e^{-\kappa\sqrt A}).
$$
Indeed $|F_r(u)-F_r(v)|\le r|u-v|$. The integral of $e^{u/2}/u$ over $I$ is $O_L(e^{A/2}/A)$, giving the factor $O_L(r^{-2})$ after division by $S(r)$. For the prime comparison use $d\nu=e^{-u}d\vartheta(e^u)$ and $v=e^{-u}\vartheta(e^u)-1=O_L(e^{-\kappa\sqrt A})$ on $I$. The identity $d\nu-du=dv+v\,du$ and integration by parts against $e^{u/2}|F_r(u)|\psi_k(u-A)/u$, whose supremum and Lipschitz bounds are $O_{k,L}(e^{A/2}/A)$ and whose endpoint values vanish, give the last error term. Integrating against $d\nu$ yields the prime sum exactly. Evaluating the corresponding finite prime sum directly removes the exponential remainder and has the same reading-error bound by $\pi(x)\ll x/\log x$.

Along a near-optimal subsequence $\mu_r\Rightarrow\mu$, suppose $\epsilon=o(r^2)$ and $\delta=o(r)$ at each fixed $k,L$. Weak convergence gives convergence to the windowed moment of $\mu/G$. Then $L\to\infty$ gives the full limiting moment, with cutoff error at most $C_{a,k}e^{-aL/2}$ by the uniform limiting exponential moment and $|t|^k\le C_{a,k}e^{a|t|/2}$. A quantitative rate of the initial weak convergence would be needed for a finite-stage certificate for the selected limiting law. The programmable input supplies the dependence on $K_r$, while the frozen RH spectral source supplies the calibrated reference.

## Escape of full finite-scale moments {#ou-zeta-all-height-moment-escape}

Every all-height near-optimal kernel sequence admits an admissible perturbation with the same weak limits, still near-optimal in both error models, for which all fixed positive-order raw moments of the shifted coordinate $t=\log p-A$ tend to $+\infty$.

Choose an even admissible density $H_r$ with first absolute moment at most $r/2$ and bandwidth $B_r$, by dilation of a fixed admissible kernel. For $M$ large enough to separate the band $[M-B_r,M+B_r]$ from both original Fourier supports, put $H_{r,M}(x)=H_r(x)(1+\cos Mx)$. Its mass is one since $\widehat H_r(M)=0$, and its moment is at most $r$. On the positive remote band its Fourier transform is $\widehat H_r(u-M)/2$. Define
$$
 Q_r(M)=\frac12\sum_{|\log p-M|\le B_r}p^{-1/2}|\widehat H_r(\log p-M)|.
$$
At each fixed $r$, the prime number theorem on a fixed positive-length interval about $M$ where $|\widehat H_r(u-M)|\ge1/2$ gives $Q_r(M)\gg_r e^{M/2}/M$. Put $D=M-A$ and $\lambda=S(r)D^{-1/2}/(c_*^2Q_r(M))$. Increase $M$ so that $D\ge\max(A^4,2B_r)$, $0<\lambda\le\min(r,1/2)$ and $\lambda(P(H_r)+1+M+B_r)\le S(r)D^{-1/2}$, where $P(H_r)=\sum_p p^{-1/2}|\widehat H_r(\log p)|$. All these conditions hold eventually by the exponential lower bound on $Q_r(M)$.

The mixture $K'_r=(1-\lambda)K_r+\lambda H_{r,M}$ is admissible with moment at most $r$. Its rescaled prime-amplitude measure has mass exactly $D^{-1/2}$ on the remote band $[D-B_r,D+B_r]$. Off that band the change in total variation is at most $\lambda\mu_r(\mathbb R)+(c_*^2/S(r))\lambda P(H_r)$ by the reverse triangle inequality. The full variation tends to zero and the masses tend to $G$. The higher-prime-power sum of $H_{r,M}$ is $O(1+M+B_r)$, by bounding squares with the harmonic sum through $\exp((M+B_r)/2)$ and the higher exponents by $C\sum_{j\ge2}j^{-3/2}$. Hence the higher-power sum of $K'_r$ is $o(S(r))$ by the choice of $\lambda$ and the [all-height comparison](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-precision). Its prime-only sum divided by $S(r)$ tends to $G/c_*^2$, so both normalized objectives tend to $2G/(\pi c_*^2)$.

Every negative prime location satisfies $t\ge-A$. For every integer $k\ge1$,
$$
 \int t^k\,d\mu'_r(t)\ge2^{-k}D^{k-1/2}-A^k\mu'_r(\mathbb R)
 \longrightarrow+\infty.
$$
Here $D\ge A^4$ and $4k-2>k$. This shows why a finite-scale reconstruction uses a bounded frequency window before taking the weak limit.

## Convexity and exact finite-moment identification {#ou-zeta-all-height-limit-affine-dimension}

The class $\mathcal L$ of normalized all-height limiting prime-amplitude laws is convex. It can be identified exactly by a common finite list of initial moments if and only if its affine hull is finite-dimensional. In that case the inverse from the finite moment list is Lipschitz in $W_1$.

Let $\mu,\nu$ be two unnormalized limits of mass $G$. The weak-limit characterization supplies profile sequences converging to them and of masses tending to $G$. Every fixed profile has a recovery family for all sufficiently small $r$. Choose a common decreasing sequence of scales $r_j$ so that both recoveries at index $j$ have bounded-Lipschitz errors and normalized cost errors at most $1/j$. The two recovered kernels $K_j,L_j$ are near-optimal. For $0\le\lambda\le1$ their mixture $D_j=\lambda K_j+(1-\lambda)L_j$ is admissible with moment at most $r_j$. The all-height objective is convex since it is a supremum of the absolute values of linear arithmetic functionals. Thus $D_j$ is near-optimal by the variational lower limit. On each prime its rescaled measure satisfies $\mu_{D_j}\le\lambda\mu_{K_j}+(1-\lambda)\mu_{L_j}$. All three masses tend to $G$, so the positive difference tends to zero in total variation. This proves that $\lambda\mu+(1-\lambda)\nu$ is a limit and hence proves convexity.

Fix $P_0\in\mathcal L$ and let $V$ be the real linear span of $P-P_0$ over $P\in\mathcal L$. Each $\sigma\in V$ has mass zero and a finite exponential moment against its total variation, since it is a finite linear combination of these laws. The moment functionals $m_k(\sigma)=\int t^k\,d\sigma(t)$ separate $V$ by analyticity and Fourier uniqueness. If $V$ is finite-dimensional, the descending subspaces of common kernels of $m_1,\ldots,m_n$ have zero intersection and stabilize. Thus some finite moment map is injective. Equivalence of norms on $V$ bounds its Kantorovich–Rubinstein norm by a fixed constant times the maximum discrepancy in those moments. This is the claimed $W_1$ bound on $P-Q$; when $V=\{0\}$ the result is immediate.

If $V$ has infinite dimension, choose $n+2$ affinely independent members $P_1,\ldots,P_{n+2}$ of $\mathcal L$. A nonzero vector $(a_j)$ solves $\sum_j a_j m_k(P_j)=0$ for $0\le k\le n$. Since $\sum_j a_j=0$, the positive and negative coefficients have a common absolute sum $s>0$. The two corresponding convex combinations divided by $s$ are distinct by affine independence and match through order $n$. The actual dimension of $V$ remains open.

## Quantitative approximation by finite-energy profiles {#ou-zeta-all-height-finite-energy-approximation}

For every normalized limit $P=\mu/G$ and sufficiently large $R$, there is a real-output control with energy at most $R+480e^{-R/6}$. Its energy-centered law $Q_R$, normalized by its own mass, satisfies
$$
 W_1(P,Q_R)\le C(1+R)e^{-R/6},\qquad
 \left|\int x^k\,d(P-Q_R)(x)\right|\le C_k(1+R)^k e^{-R/6}
 \quad(k\in\mathbb Z_{\ge1}).
$$
The constants are uniform over $P$. Use the repaired profile $\eta_R$ of the [weak-limit proof](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-measure-limits). Put $P_R=\eta_R/m_R$, $d=445e^{-R/6}$, $\varepsilon_R=480e^{-R/6}$. Since $m_R\ge G$, the repair inequality implies $P_R(g)\le e^{\varepsilon_R}P(g_d)$ for every bounded nonnegative Lipschitz $g$, where $g_d(x)=\sup_{|y-x|\le d}g(y)$. Extension from compact tests follows by increasing compact cutoffs and dominated convergence. Applying it to $M\pm f$ for $|f|\le M$ and $\mathrm{Lip}(f)\le K$ gives
$$
 |(P_R-P)(f)|\le2M(e^{\varepsilon_R}-1)+e^{\varepsilon_R}Kd.
$$
Decreasing Lipschitz approximations to the closed half-lines give $P_R([x,\infty))\le e^{\varepsilon_R}P([x-d,\infty))$ and $P_R((-\infty,x])\le e^{\varepsilon_R}P((-\infty,x+d])$. Thus the two laws have a uniform bound $Ce^{-t/6}$ on the mass of $|x|\ge t$ by the [limit tails](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-limit-density).

Clip the argument of a $1$-Lipschitz test vanishing at zero to $[-R,R]$. Its supremum is at most $R$ and integrated tails give clipping cost $O(e^{-R/6})$ in both expectations. The bounded-test inequality gives the claimed Wasserstein rate for $P_R$. For the clipped $k$th power the supremum and Lipschitz bounds are $R^k$ and $kR^{k-1}$. Each discarded expectation is at most $Ck\int_R^\infty t^{k-1}e^{-t/6}dt$, which gives the moment rate for $P_R$. The profile has energy $B(z_R)\le\delta_R\le R+\varepsilon_R$. The energy-centered probability $Q_R$ is $P_R$ translated by $-s_R$ for $0\le s_R=\delta_R-B(z_R)\le2\varepsilon_R$. Translation costs at most $s_R$ in $W_1$. The integrand difference in a moment is bounded by $ks_R(|x|+s_R)^{k-1}$, with expectation $O_k(\varepsilon_R)$ by the uniform tails. The estimate gives approximation for each given limit law. An effective choice of target law and a convergence rate for a prescribed kernel sequence remain open.

## Improved resolution within the limit class {#ou-zeta-all-height-improved-moment-resolution}

With $0<a<1/6$ and the same transformed error $E_n$, put $T=(a/\pi)\log(n+1)$. For normalized all-height limit laws $P,Q$,
$$
 W_1(P,Q)\le C_a T^{-5/4}(1+\log T)^{1/4}+(2/\pi)T^3E_n,\qquad T\ge1.
$$
Matching through order $n\ge1$ gives $O((\log(n+1))^{-5/4}(1+\log\log(n+2))^{1/4})$.

Take $h=1/T$, let $Y$ have the even bandlimited Schwartz density used above, and put $L=\log(1/h)$ and $R=12L$ for small $h$. In the comparison of $P$ and its smoothing by $hY$, replacing $P$ by $Q_R$ costs at most $2W_1(P,Q_R)=O((1+R)h^2)$ by contraction under convolution. The density $u(t)=e^{t/2}|R_z(B-t)|/m$ of $Q_R$ has $B\le R+480e^{-R/6}$ and $m\ge G$. The bound $|R'_z(v)|\le2(v+B)$ for $v\ge0$ and the continuous zero extension at the cutoff show that $u$ is locally absolutely continuous and
$$
 \int_{-M-1}^{M+1}|u'(t)|\,dt\le\tfrac12+C(1+R+M)e^{M/2},\qquad M\ge1.
$$
The exponential's derivative contributes at most $\frac12\int u$, and the remaining derivative is bounded by $Ce^{t/2}(1+R+|t|)$ on its support. The uniform tail estimate for $P_R$ carries over to $Q_R$ under the bounded translation.

Clip $hY$ to $[-1,1]$ to obtain a symmetric variable $Z$. This costs $O(h^3)$ in $W_1$ by the third absolute moment of $Y$. Let $U$ be the distribution function of $Q_R$. For $|z|\le1$,
$$
 \int_{-M}^M|U(x-z)-U(x)+zu(x)|\,dx
 \le \frac{z^2}{2}\int_{-M-1}^{M+1}|u'(t)|\,dt .
$$
Write the remainder as the integral of $u(x)-u(x-v)$ from $0$ to $z$ and integrate the derivative bound in $x$. Symmetry cancels the linear term in expectation. Outside $[-M,M]$, Fubini bounds $\int_{|x|>M}|U(x-z)-U(x)|\,dx$ by $|z|Q_R(|t|\ge M-1)$. Each point counted between $x$ and $x-z$ contributes on an interval of $x$ of length at most $|z|$. The distribution-function formula for $W_1$ and the bounds on $\mathbb E|Z|$ and $\mathbb E Z^2$ give a smoothing cost at most $C[h^2(1+R+M)e^{M/2}+he^{-M/6}+h^3]$. With $M=\tfrac32(L-\log L)$ this is $O(h^{5/4}L^{1/4})$.

Use this bound for smoothing both $P$ and $Q$ with the original bandlimited kernel. Fourier inversion and integration over $[-T,T]$ give the same bound $T^3\sup_{|t|\le T}|F(t)|/\pi$ as above. Uniform third absolute moments of the smoothed laws give exterior error $O(T^{-2})$. The strip bound then gives the displayed coefficient on $T^3E_n$ and an exponentially small term absorbed into the first term. The common first moment bound covers the bounded range of $T$.

## Signed weak limits of prime amplitudes {#ou-zeta-all-height-signed-prime-limits}

For any all-height near-optimal sequence with $\mu_r\Rightarrow\mu$, replace $|F_r(\log p)|$ in $\mu_r$ with $F_r(\log p)$ to get a signed measure $\sigma_r$. Then $\sigma_r\Rightarrow w_\mu(t)\,dt$ for a unique continuous $w_\mu$ such that $|w_\mu|$ is the density of $\mu$. The signs of any two such densities agree wherever both are nonzero.

For two fixed real-output profiles $b_i(t)=e^{t/2}R_{z_i}(\delta_i-t)$ with $\delta_i\ge B(z_i)$, take their [bounded-shift recoveries](appendix-g-prime-quantile-precision.md#ou-zeta-finite-cutoff-profiles) at the same $r$ and average the kernels. The local signed Fourier limits and the Stieltjes prime comparison give limiting prime-amplitude mass $\frac12\int|b_1+b_2|$. Above $u=A/2$, the sum of the two polynomial Fourier envelopes is integrable after multiplication by $e^{(u-A)/2}A/u$. Below that threshold its contribution before normalization is $O(e^{A/4})$. The mixture has cutoff at most $A+O(1)$, so the higher-power sum is $O(A)=o(S(r))$ by harmonic summation for squares and absolute convergence for larger exponents. The [all-height lower bound](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-precision) therefore gives
$$
 \int|b_1+b_2|\ge2G,\qquad
 \int(|b_1|+|b_2|-|b_1+b_2|)
 \le(\|b_1\|_1-G)+(\|b_2\|_1-G).
$$
For the repair profiles $b_R=e^{t/2}R_{z_R}(\delta_R-t)$, $|b_R|$ tends locally uniformly to the density of $\mu$ along integer $R$. Total mass convergence upgrades this to $L^1$. The real identity $|a-b|=||a|-|b||+|a|+|b|-|a+b|$ and the displayed estimate give a unique signed $L^1$ limit $w_\mu$, independent of the repair subsequences. On every compact interval where $|w_\mu|>0$, the late $b_R$ have constant sign by continuity and local convergence of their absolute values. Their $L^1$ limit fixes the sign there, and setting it to zero where the absolute density vanishes gives a continuous representative. Applying the estimate between two repair families gives pairwise sign agreement by continuity.

For the original signed measures fix a compact Lipschitz test $f$ on $[-T,T]$. Use the [explicit repair](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-effective) with fixed $R>T+2$ large enough that $445e^{-R/6}<1$. On $u-A\in[-T,T]$ the cutoff equals one and the additive low-frequency correction vanishes for small $r$. The repaired transform there is $N_0^{-1}(F_r*\phi_s)(u/q)$ before the final Schwartz approximation, with $N_0\to1$, $1\le q\le1+136r e^{-R/6}$ and $\phi_s$ a probability density supported on $|t|\le36e^{-R/6}$. The final approximation may have $o(1)$ total error in the normalized signed coefficients by coefficientwise convergence on a finite common enlarged support.

Stieltjes prime replacement applies to the two signed tests by the bound and Lipschitz estimate on each transform. In the convolution change variables to $u=q(v+t)$, with $t$ averaged against $\phi_s$. On the union of the shifted and unshifted test windows, $|u-v|\le444e^{-R/6}+o(1)$ and $|v-A|\le T+1$. With $W(u)=e^{u/2}/u$, the Jacobian factor $qW(u)/W(v)=(v/(v+t))e^{(u-v)/2}$ is $1+O(e^{-R/6})+o(1)$ there. The shifted weighted test differs from $f(v-A)$ by at most $C_f e^{-R/6}+o(1)$. Its error is integrated against $W(v)|F_r(v)|$, whose normalized mass on this window is bounded by the full normalized prime amplitude plus $o(1)$ by absolute Stieltjes replacement. Therefore
$$
 \limsup_{r\to0}|\sigma'_r(f)-\sigma_r(f)|\le C_f e^{-R/6}
$$
for the repaired signed measure $\sigma'_r$ at fixed $R$. The total variations of $\sigma_r$ equal $\mu_r$ and are tight and bounded. For any signed subsequential weak limit, extract a further subsequence at each fixed integer $R$ so that the signed repaired measures converge on compact tests to $b_R(t)\,dt$ by the bounded-shift theorem. Let $R$ tend to infinity in the fixed-test comparison and use $b_R\to w_\mu$ in $L^1$. The signed weak limit is $w_\mu(t)\,dt$, since compact Lipschitz tests separate signed measures and tightness extends the convergence to bounded continuous tests.


## Sampling a signed window {#ou-zeta-signed-window-sampling}

Put $c=c_*$, $A=c/r$ and $S(r)=r^3e^{A/2}$. Fix a window $I=[A-L,A+L]$ and a bounded real test $f$ supported in $[-L,L]$. Conditional on the chosen frequency $u$ and the calibration shared within one experiment, the signal $Y\in[-1,1]$ has mean $DF_r(u)$, and the reference draws $R\in[-1,1]$ have mean $D\ge d>0$. The reference draws are conditionally independent and identically distributed and are conditionally independent of the signal. The contrast $D$ can vary with frequency and calibration.

Put $W=\sum_{\log p\in I}p^{-1/2}$. Return zero if $W=0$. Otherwise choose a prime with probability $p^{-1/2}/W$ and take one signal at $u=\log p$. Convert each reference draw $R$ independently to a step of $+1$ with probability $(1+R)/2$ and to $-1$ otherwise. Let $\tau$ be the first visit of the walk from zero to $+1$. On $\{\tau>n\}$ the position at step $n$ is at most zero, so the probability is at most $e^{-nD^2/2}$. Stop the centered walk and its square minus the accumulated variance at $\tau\wedge n$ and let $n$ tend to infinity. The centered stopped value is bounded by $2\tau$, and $\tau$ has finite second moment. The two identities give
$$
 \mathbb E[\tau\mid u,\text{calibration}]=D^{-1},\qquad
 \mathbb E[\tau^2\mid u,\text{calibration}]=D^{-2}+(1-D^2)D^{-3}.
$$
Thus $Y\tau$ has conditional mean $F_r(u)$, and $Z=c^2 W f(\log p-A)Y\tau/S(r)$ is unbiased for $\int f\,d\sigma_r$. Prime counting gives $W\ll_L e^{A/2}/A$. The sample mean of $N$ independent experiments has mean-square error at most $C_{L,d}\|f\|_\infty^2/(Nr^4)$. Each experiment uses at most $1+d^{-1}$ signal and reference draws in expectation, with prime sampling supplied as a classical operation. For confidence $1-\alpha$, use blocks of $O_{L,d,f}(r^{-4}\epsilon^{-2})$ experiments to obtain a mean with failure probability at most $1/4$. Take the median of $O(\log(1/\alpha))$ independent block means.

The prime-2 probe subtracts two four-setting contrasts. Let $a_\ell$ be the resulting eight coefficients, whose absolute sum is $K_0=4+8\cosh(\eta h)$. Choose one setting with probability $|a_\ell|/K_0$ and multiply the ancilla outcome by $\operatorname{sgn}a_\ell$. This bounded draw has mean equal to the contrast divided by $K_0$. With analyzer $i$, preparing $\exp(juX/2)$ has mean Hopf coordinate $F_r(u)$, and the reference rotor has coordinate one. The normalized reference in the ideal model satisfies $D\ge 2J(1-1/1000)(h/2)/K_0$. Conditional on the shared timing offset, fresh settings, ordinate draws, and measurements give the required independence. [Calibrated prime-2 probe](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout)

## Optimal sample size in a fixed window {#ou-zeta-signed-window-sample-complexity}

Fix $L>0$ and a nonzero real Lipschitz test $f$ compactly supported in $(0,L)$. At each query, a classically chosen frequency $u\in[A-L,A+L]$ supplies the rotation register of $\exp(juX/2)$, with $X$ drawn independently from an unknown even kernel $K$. The registers are the sole access to $K$. The procedure may store registers, measure them jointly, and choose later frequencies from earlier classical outcomes. Uniformly over admissible kernels of first absolute moment exactly $r$, the optimal sample size for estimating $\int f\,d\sigma_r$ to error $\epsilon$ with probability at least $1-\alpha$ has order
$$
 r^{-4}\epsilon^{-2}\log(1/\alpha),\qquad 0<\alpha\le 1/4,
$$
for sufficiently small $r$ and $0<\epsilon\le\epsilon_0(f,L)$. Both hard inputs can also preserve any specified exact-moment near-optimal family's normalized all-height amplification up to an increase $O_{f,L}(\epsilon)$. If $\epsilon\to0$ and the base absolute laws converge weakly, both inputs retain their absolute and signed weak limits.

Zero endpoint corrections and the parameter $\nu=cs$ in the bounded-shift recovery give kernels $H_{r,s}$ of exact moment $r$ for each fixed $s\ge0$. Their actual cutoffs are $A+s+o(1)$ and
$$
 A^2\widehat H_{r,s}(A+x)\longrightarrow \frac{c}{2}(s-x)_+^2
$$
locally uniformly. The quadratic term is the convolution of the uncorrected profiles. The prime measure $Ae^{-A/2}\sum_p p^{-1/2}\delta_{\log p-A}$ tends on compact tests to $e^{x/2}\,dx$ and has bounded mass on the window. The shift-zero transform eventually vanishes on the support of $f$. The target at shift $s$ tends to $B_f(s)=\frac12\int f(x)e^{x/2}(s-x)_+^2\,dx$, using $c^2/(r^3 A^3)=1/c$. Since $B_f'''(s)=e^{s/2}f(s)$ on $(0,L)$, choose one $s\in(0,L)$ with $B_f(s)\ne0$. The absolute difference $M_r$ of the two targets tends to $|B_f(s)|>0$. [Bounded-shift recovery](appendix-g-prime-quantile-precision.md#ou-zeta-finite-cutoff-profiles)

Use a common base $K_r$ and mix each recovery into it with weight $\lambda=3\epsilon/M_r$. Take $K_r=H_{r,0}$ for the uniform lower bound, and the specified base family for the near-optimal assertion. For a small enough $\epsilon_0$ the weight is in $(0,1/2]$. Both mixtures have moment $r$, their targets are separated by $3\epsilon$, and their transforms differ by $O_{f,L}(\epsilon r^2)$ across the query window. The recoveries have all-height amplification $O_L(S(r))$, so convexity gives the stated cost bound. The normalized prime amplitudes of the base and recoveries are bounded. Coefficientwise $||a|-|b||\le |a-b|$ bounds the changes from the base absolute and signed measures in total variation by $O_{f,L}(\epsilon)$. [All-height amplification comparison](appendix-g-prime-quantile-precision.md#ou-zeta-all-height-precision)

Evenness makes the register diagonal in the fixed orthonormal pair $1,j$, with probabilities $(1+\widehat K(u))/2$ and $(1-\widehat K(u))/2$. The base transform for the uniform lower bound tends uniformly to zero on the query window by the edge limit. For a near-optimal base, the rigidity theorem at one fixed height gives convergence of the scaled law in $W_1$ to $K_*$ with $\widehat K_*(1)=0$, which implies the same local uniform convergence. Both inputs have diagonal probabilities in $[1/4,3/4]$ for small $r$. A classical basis label suffices to simulate the register and its subsequent measurements by preparing the corresponding pure state. The simulation retains the original rule for adaptive queries. The Bernoulli relative entropy bound $(p-q)^2/[q(1-q)]$ and the conditional chain rule bound the transcript entropy by $O_{f,L}(N\epsilon^2r^4)$. An estimator that distinguishes targets separated by $3\epsilon$ gives a binary test with both errors at most $\alpha$. Data processing bounds its entropy below by $(1-2\alpha)\log((1-\alpha)/\alpha)$. [Rigidity of the optimal kernel](appendix-g-prime-quantile-precision.md#ou-zeta-optimal-prime-kernel-rigidity)

Measuring in the pair $1,j$ gives one sign with mean $\widehat K(u)$. Select a prime with probability $p^{-1/2}/W$ on the window and weight the sign by $c^2 W f(\log p-A)/S(r)$. The estimator is unbiased and has single-shot second moment $O_{f,L}(r^{-4})$. The same block-median argument gives the matching upper bound.

### The whole window and a prescribed bandwidth {#ou-zeta-signed-whole-window}

The same optimal sample order, access conditions, and near-optimal-family conclusions hold for every nonzero real Lipschitz test $f$ compactly supported in $(-L,L)$. Both hard inputs in the near-optimal-family assertion can also have exactly the actual bandwidth of the base kernel.

Fix the shift $\delta=L+1$ and take $\nu=c\delta$ in the bounded-shift recovery. Compare the zero endpoint corrections with $(h,0)$, where $h$ is real, smooth and compactly supported in $(0,\infty)$ and $E(h)\le c\delta$. The two limiting boundary profiles differ by $b\int_0^v h(y)\sqrt{v-y}\,dy$, where $b=2\sqrt{c/\pi}$. The prime comparison above gives the limiting target difference with $g(v)=e^{(\delta-v)/2}f(\delta-v)$ as
$$
 \frac bc\int_0^\infty h(y)H(y)\,dy,\qquad H(y)=\int_y^\infty (v-y)^{1/2}g(v)\,dv.
$$
Here $g$ is continuous, nonzero and compactly supported in $(0,\infty)$. Absolute Fubini and the beta integral give
$$
 \int_y^\infty (z-y)^{-1/2}H(z)\,dz=\frac\pi2\int_y^\infty (v-y)g(v)\,dv.
$$
The interchange is absolute since the inner beta integral against $|g(v)|$ gives $(\pi/2)\int_y^\infty(v-y)|g(v)|\,dv<\infty$. If $H$ vanished on the positive half-line, differentiating the right side twice would give $g=0$. By continuity, choose a nonnegative, nonzero smooth bump $h$ where $H$ has a strict constant sign and scale it by a positive factor to meet the energy bound. The target difference remains nonzero. The two recovered kernels have exact moment $r$, actual cutoffs $A+\delta+o(1)$, and a Fourier difference $O_{f,L}(r^2)$ on the query window. The preceding mixture and relative-entropy arguments apply with these two recoveries and the same choices of base. The sampling upper bound uses the same estimator.

For the near-optimal-family assertion, the [strict-budget consequence](appendix-g-prime-quantile-precision.md#ou-zeta-strict-budget-descent) gives actual bandwidth strictly above $A+\delta+1$ for the base kernel at sufficiently small $r$. Above both recovery cutoffs the mixture transform equals the base transform times $1-\lambda>0$. It therefore has exactly the actual bandwidth of the base, for each of the two mixtures.

### Sharp cost of the reference contrast {#ou-zeta-signed-window-contrast-cost}

Suppose the procedure receives only signal and reference readings in $[-1,1]$. It chooses a frequency $u\in I$ for each experiment and can take repeated readings at that frequency under one shared, unobserved contrast $D\in[d,1]$, where $0<d\le1$ is known. Conditional on the preceding history, $u$ and $D$, the fresh readings within the experiment are independent and have the means $D\widehat K(u)$ and $D$, respectively. The contrast may depend on $u$ and the history before that experiment. Under the whole-window hypotheses above, the least worst-case total number of signal and reference readings is
$$
 \Theta_{f,L}\!\left(d^{-2}r^{-4}\epsilon^{-2}\log(1/\alpha)\right),
$$
uniformly in $d$. The guarantee uses a deterministic cap on the total number of readings. The lower bound uses the same hard kernels, including the same-bandwidth choice for a given near-optimal family.

Sample the prime as above, take the mean $\bar Y$ of $m=\lceil d^{-2}\rceil$ signal readings, and use the reference walk up to its first hit $\tau_k$ of $k=\lceil d^{-1}\rceil$. The $k$ successive one-level crossing times are independent given the calibration by the strong Markov property. Their moments above give conditional mean $D^{-1}$ and second moment $D^{-2}+(1-D^2)/(kD^3)$ for $\tau_k/k$. By conditional independence, $\bar Y\tau_k/k$ has mean $\widehat K(u)$ and conditional second moment bounded by
$$
 \left(\widehat K(u)^2+\frac1{mD^2}\right)
 \left(1+\frac{1-D^2}{kD}\right)\le4 .
$$
The expected number of readings in this experiment is at most $m+k/d=O(d^{-2})$, uniformly conditional on its starting history. The weighted estimate using $c^2 W f(\log p-A)/S(r)$ has mean $\int f\,d\sigma_r$ given the preceding history, and its conditional variance is $O_{f,L}(r^{-4})$.

In a block of $n$ experiments, the centered weighted estimates have orthogonal increments by their conditional mean identity. The conditional variance of their average is $O_{f,L}(r^{-4}/n)$. Choose $n=O_{f,L}(r^{-4}\epsilon^{-2})$ large enough for error probability at most $1/8$. Conditional Markov bounds the probability that the full block would exceed a deterministic budget of $O(nd^{-2})$ by $1/8$ with a sufficiently large constant. Stop at that budget and report a fixed value if the block is incomplete. The probability of a bad block conditional on the preceding blocks is at most $1/4$. For $B$ blocks with bad-block indicators $J_b$, iterated conditioning gives $\mathbb E 2^{\sum_b J_b}\le(5/4)^B$. The median thus fails with probability at most $(5/(4\sqrt2))^B$. Taking $B=O(\log(1/\alpha))$ gives the stated cap.

For the lower bound take the permitted binary readings with $D=d$ everywhere. The reference law is identical on the whole-window hard pair. The signal probabilities are $(1+d\widehat K_i(u))/2$, lie in $[1/4,3/4]$ on that pair for small $r$, and differ by $O_{f,L}(d\epsilon r^2)$ at every allowed query. For a cap of $N$ readings, the conditional relative entropy chain rule gives a total at most $O_{f,L}(Nd^2\epsilon^2r^4)$, including adaptive queries and early stopping. The two test values differ by $3\epsilon$, so the binary testing bound above yields the matching lower bound. In the randomized prime-2 probe the upper bound applies when the timing offset is shared across all fresh readings of an experiment.

### One bit of the sampled ordinate changes the optimal cost {#ou-zeta-signed-window-ordinate-bit}

In the ideal prime-2 probe put $c_2=\log 2$ and $b=h/2$. Each call uses a fresh signed ordinate $\Gamma$ from the full normalized Poisson law at width $1/2$, with multiplicity. Choose $(s,q)$ from $\{c_2-2h,c_2-h,c_2+h,c_2+2h\}\times\{\pm1\}$ before the draw. With the actual lag $s+\beta$, the returned sign $Z$ has conditional mean
$$
 C+By,\qquad C=\cos(\Gamma(s+\beta))\cos(\Gamma b),\qquad B=-q\sin(\Gamma(s+\beta))\sin(\Gamma b).
$$
Here $y=\widehat K(u)$ for signal and $y=1$ for reference. At each experiment the offset $|\beta|\le b$ is set after the frequency $u$ and prior history, before the fresh setting choices. All fresh calls in that experiment share the offset, with conditional independence as in the contrast bound. The controller knows its settings and chooses frequencies classically. Under the whole-window hypotheses, as $h$ tends to zero the optimal deterministic call budget is
$$
 \Theta_{f,L}\!\left(r^{-4}\epsilon^{-2}\log(1/\alpha)\right)
 \begin{cases}
 h^{-2}, & \text{with the sign alone},\\
 [h\log(1/h)]^{-1}, & \text{with the sign and the sampled ordinate}.
 \end{cases}
$$
One auxiliary bit calculated from the ordinate suffices for the second order. The budget counts rejected calls. [Prime-2 controlled readout](appendix-g-finite-prime-readout-calibration.md#ou-prime-two-window-signed-readout)

For the improved upper bound, choose $s=c_2\pm2h$ with equal probabilities and independently choose a fair $q$. Accept if $1/10\le|\Gamma|b\le3/20$ and $|\sin(\Gamma s)|\ge1/3$. The band has probability of order $b\log(1/b)$ by the zero count with multiplicity, since a fixed band of heights proportional to $1/b$ contains order $b^{-1}\log(1/b)$ ordinates of mass comparable to $b^2$. On that band the two nominal phases differ in absolute value by $8|\Gamma|b\in[4/5,6/5]$. Its distance from $\pi\mathbb Z$ is at least $4/5>2\arcsin(1/3)$, so at least one setting is accepted. Write $p_h\asymp h\log(1/h)$ for the acceptance probability. For an accepted call return $-q\,\operatorname{sgn}(\Gamma)\operatorname{sgn}(\sin(\Gamma s))Z$. Averaging over $q$ cancels $C$. The multiplier of $y$ is $\sin(|\Gamma|b)\operatorname{sgn}(\sin(\Gamma s))\sin(\Gamma(s+\beta))$, which is at least $\sin(1/10)(1/3-3/20)>0$. Signal and reference have the same accepted distribution of $(\Gamma,s)$. The accepted draws therefore satisfy the preceding contrast bound with a constant floor. The geometric waiting time for the next accepted draw has mean $1/p_h$ and is independent of its accepted record conditional on the experiment's offset. The expected raw cost of the stopped reference walk therefore scales by $1/p_h$. Apply the preceding block truncation in raw calls and take the median. [Zero counting and tail bound](appendix-a-native-rh-global-observables.md)

For the bit implementation, choose a further independent fair sign $\xi$ and ask the probe for the bit indicating that the two acceptance conditions hold and $\operatorname{sgn}(\Gamma)\operatorname{sgn}(\sin(\Gamma s))=\xi$. The fair sign halves the acceptance probability and preserves the conditional distribution of $(\Gamma,s)$ on acceptance. Return $-q\xi Z$ on an accepted call. It equals the corrected sign above, and the same proof doubles the raw budget constant.

For the lower bound even with the ordinate, fix $\beta=0$ and use the whole-window hard pair. Its coordinates satisfy $|y_i|\le1/2$ and $|y_1-y_0|=O_{f,L}(\epsilon r^2)$. Since $C\pm B$ are cosines, $|C|+|B|\le1$. Therefore $1-(C+By_i)^2\ge(1-|C|)/2$ and $B^2/(1-C^2)\le\sin^2(\Gamma b)$ when $|C|<1$. At $|C|=1$ the sign laws coincide. The conditional Bernoulli relative entropy is bounded by a constant times $|y_1-y_0|^2\sin^2(\Gamma b)$. The ordinate law is common and $\mathbb E\sin^2(\Gamma b)=O(b\log(1/b))$. Below $1/b$ use $\sin^2(\Gamma b)\le b^2\Gamma^2$ and the cumulative zero count. Above $1/b$ use the Poisson mass tail. Summing conditional information over adaptive calls and testing the target gap $3\epsilon$ gives the second lower order. The same bound holds for the bit, which is computed from the ordinate and controller choices.

When the ordinate is erased, the eight randomized settings give the upper bound with contrast floor proportional to $h$. The leading odd response has slope $J>0$ and the derivative of the smooth remainder is $O(h^3)$ uniformly for small $h$. For the lower bound keep the chosen settings in the transcript and again fix $\beta=0$. In each such setting the mean is $[F_{1/2}(s+b)+F_{1/2}(s-b)]/2+q[F_{1/2}(s+b)-F_{1/2}(s-b)]y/2$. The distributional formula gives a continuous, locally Lipschitz $F_{1/2}$ near $c_2$, so the multiplier of $y$ is $O(h)$. The first positive ordinate obeys $3\pi<c_2\gamma_1<7\pi/2$, hence its positive weight gives $|F_{1/2}(c_2)|<1$. For small $h$ the means on the hard pair stay uniformly away from $\pm1$. The per-call relative entropy is then $O_{f,L}(h^2\epsilon^2r^4)$ even with known settings. The same binary test proves the first lower order. [Local distributional formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Ordinate bounds](appendix-a-transfer-spectrum.md#ou-finite-spectral-ordinate-boxes)

#### One-bit readout with a finite zero cutoff {#ou-zeta-signed-window-ordinate-cutoff}

Each primitive call draws directly from the Poisson law conditioned on $0<|\Gamma|\le H$. Keep the same target, accuracy and shared timing offset as above. Put $U=\min(H,1/(64h))$. For sufficiently large $H$ and small $h>0$, the optimal deterministic call budget with full ordinate access is
$$
\Theta_{f,L}\!\left(\frac{r^{-4}\epsilon^{-2}\log(1/\alpha)}{h^2 U\log U}\right).
$$
The constants are uniform in $H$ and $h$. The probe attains the same order by returning $Z$ and the acceptance bit $\mathbf 1\{U/2<|\Gamma|\le U,\ \sin(c_2|\Gamma|)\ge1/8\}$. The budget counts every rejected call. At $H=\infty$ this gives the full-law order using acceptance only at heights up to $1/(64h)$.

The frozen classical RH input gives $x^\rho=\sqrt x\,e^{i\gamma\log x}$. The [fixed-base Landau formula in Appendix C.1](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff) at $x=2,4$ gives $\sum_{0<\gamma\le X}e^{ikc_2\gamma}=O(X)$ for $k=1,2$. Subtract at $X=U$ and $U/2$. The band $(U/2,U]$ contains order $U\log U$ positive zero occurrences, counting multiplicity. For a uniform band occurrence $\gamma$ write $V=\sin(c_2\gamma)$. Then $\mathbb E V=O(1/\log U)$ and $\mathbb E V^2=1/2+O(1/\log U)$. For large $U$ we have $\mathbb E V\ge-1/16$ and $\mathbb E V^2\ge3/8$, which give $\mathbb E\max(V,0)\ge(\mathbb E V^2+\mathbb E V)/2\ge5/32$. Because $\max(V,0)\le1$, at least $1/28$ of the band occurrences satisfy $V\ge1/8$. Each signed occurrence in the band has mass comparable to $U^{-2}$, since its original mass has that order and the mass of the conditioning interval is bounded between a fixed positive constant and one. Thus the acceptance probability is $p\asymp(\log U)/U$.

Fix the nominal position $s=c_2-2h$ and choose an independent fair shift sign $q$ on each call. On acceptance,
$$
|\Gamma|\,|s+\beta-c_2|\le5/128,\qquad \sin(|\Gamma|(s+\beta))\ge11/128.
$$
Also $hU/4<b|\Gamma|\le hU/2\le1/128$. Return $-qZ$ on acceptance. The conditional average over $q$ cancels the intercept and gives $y\sin(|\Gamma|(s+\beta))\sin(b|\Gamma|)$. Consequently the accepted signal and reference have a common contrast bounded below by a fixed positive multiple of $hU$. The acceptance bit is independent of $q$, the input and the offset. Given the preceding accepted records, the next request for an accepted reading has expected raw cost $1/p$. Applying this cost to the stopped reference walk and the preceding block cap gives the factor $(hU)^{-2}/p\asymp(h^2 U\log U)^{-1}$.

For the lower bound, use the whole-window hard pair and fix $\beta=0$. With the full ordinate, the relative entropy per raw call is $O_{f,L}(\epsilon^2r^4\,\mathbb E_H\sin^2(b\Gamma))$, where $\mathbb E_H$ is expectation under the conditioned law. For $H\le1/(64h)$, bound $\sin^2(b\gamma)$ by $b^2\gamma^2$ and sum against the Poisson weights with multiplicity to obtain $O(h^2H\log H)$. For $H>1/(64h)$, divide the full-law bound $O(h\log(1/h))$ by the mass of the conditioning interval to get $O(h^2 U\log U)$. Apply the relative entropy chain rule to the adaptive transcript and test the $3\epsilon$ target gap for the matching lower bound. Data processing transfers the bound to the acceptance bit.

#### Calibration from the same signal state {#ou-zeta-signed-window-adjacent-calibration}

The finite-cutoff budget is also optimal when every call uses the unknown signal state at the selected frequency. Keep the same acceptance bit, timing offset and ordinate law. Use adjacent settings $s_1=c_2-2h$ and $s_2=c_2-h$. Choose the setting index $j$ and shift sign $q$ independently and fairly on each call. At fixed $\Gamma,\beta$, write the conditional mean of $Z$ as $C_j-qD_jy$, where
$$
C_j=\cos(\Gamma(s_j+\beta))\cos(\Gamma b),\qquad
D_j=\sin(\Gamma(s_j+\beta))\sin(\Gamma b).
$$
Since $s_2-s_1=2b$, cosine subtraction and sine addition both give
$$
C_1-C_2=D_1+D_2
=2\sin\bigl(\Gamma(s_1+b+\beta)\bigr)\sin(\Gamma b)\cos(\Gamma b).
$$
Therefore $Z$ at $s_1$ and $-Z$ at $s_2$ form a sign whose mean after averaging over $j,q$ is $(D_1+D_2)/2$. The sign $-qZ$ has mean $y(D_1+D_2)/2$. Use different fresh calls for these two readings. After accepting, they supply independent calibration and signal signs conditional on the experiment's shared offset. The calibration sign comes from the same unknown state and averaging over $q$ cancels its dependence on $y$.

The acceptance bit depends only on the ordinate. The accepted offset phase for either setting differs from $c_2|\Gamma|$ by at most $5/128$, so both shifted sines at $|\Gamma|$ are at least $11/128$. With $hU/4<b|\Gamma|\le hU/2$, the two sign streams thus have a common positive contrast of order $hU$. The geometric waiting time is independent of the accepted reading and still has mean $1/p$. Apply the stopped reference walk and the same cap on raw calls to obtain the previous budget. The lower bound above covers the larger class of procedures that can also prepare a separate reference. [Budget from two streams with a common contrast](#ou-zeta-signed-window-contrast-cost)

#### Which timing choices must stay private? {#ou-zeta-signed-window-timing-visibility}

Use the frozen classical RH input and the measured sign model above. The hidden offset $\beta\in[-b,b]$ is sampled independently of the fresh zero ordinate. Its law can depend on the query frequency, the past, and either the nominal position $s$ or the shift sign $q$. If the law sees $q$, the signed prime target can be unidentifiable even with the full zero spectrum. If it sees $s$ and $q$ is private, any fixed nonempty finite cutoff can still make the target unidentifiable. Here $r,\epsilon$ are sufficiently small, with thresholds allowed to depend on the fixed cutoff. With the full spectrum and a fresh fair $q$ sampled after the offset, a single nominal position $s=2b$ attains the sharp call order
$$
\frac{r^{-4}\epsilon^{-2}\log(1/\alpha)}{b\log(1/b)}
$$
uniformly for sufficiently small $b>0$. This order counts calls to the measured-sign probe. In both impossibility statements, reference calls are allowed when the offset law can distinguish the preparation type.

At a retained ordinate $\gamma$, put $a=\cos(b\gamma)$ and $d=\sin(b\gamma)$. Writing $\phi(\gamma)=\mathbb E e^{i\gamma\beta}$ and $y=\widehat K(u)$, the conditional sign mean is
$$
\operatorname{Re}\bigl(e^{i\gamma s}\phi(\gamma)(a+iqyd)\bigr).
$$
Use the two recovery kernels at the common shift $S=L+1$. Use the uncorrected kernel for input zero and mix it with the corrected kernel for input one, with weight $3\epsilon$ divided by their target separation. The two inputs have moment $r$ and target gap $3\epsilon$. The uncorrected quadratic edge gives $A^2y_0\to(c/2)(S-x)^2$ uniformly for $u=A+x$, $|x|\le L$. Thus $y_0,y_1\asymp r^2$ and $y_0/y_1=1+O(\epsilon)$ uniformly on the query window. [Whole-window lower bound](#ou-zeta-signed-whole-window)

If $q$ is visible, at input $\ell$ take offsets $b$ and $-b$ with probabilities $(1+qy_{1-\ell})/2$ and $(1-qy_{1-\ell})/2$. Both inputs then give the same product $(a+iqy_0d)(a+iqy_1d)$ inside the real part for every real $s,\gamma$.

For visible $s$ and a fixed finite cutoff, use the uniform offset law at input zero. Write $\phi_i^0$ for its moments at the distinct positive retained ordinates $\gamma_i$. At input one prescribe
$$
\phi_i=e^{-i\gamma_i s}\bigl(\operatorname{Re}(e^{i\gamma_i s}\phi_i^0)
+i(y_0/y_1)\operatorname{Im}(e^{i\gamma_i s}\phi_i^0)\bigr).
$$
These moments give the same conditional means for both $q$ and both signs of the ordinate. Their change from $\phi^0$ is $O(\epsilon)$ uniformly in $s,u$. To realize the change, let $V$ be the vector of the retained cosines and sines of $\beta$, and let $\bar V$ and $G$ be its mean and covariance under the uniform law. A linear combination of the entries of $V$ that is constant on the interval has all coefficients zero, by independence of the distinct exponential frequencies. Therefore $G$ is positive definite. If $\Delta$ lists the prescribed real moment increments, the density $1+(G^{-1}\Delta)^{\mathsf T}(V-\bar V)$ relative to the uniform law has mass one and realizes them. It is positive for sufficiently small $\epsilon$ at each fixed cutoff.

Both constructions leave the two inputs with the same conditional binary law at every observed ordinate. Use a common offset law on reference calls if those calls are available. Iterated conditioning gives identical adaptive transcripts, and the disjoint success intervals give worst-case failure probability at least $1/2$.

If every nominal setting satisfies $|s|\le M$, the error threshold at finite cutoff can be made explicit. Let $m\ge1$ be the number of distinct positive retained ordinates. When the offset law sees $s$ and the shift sign $q$ stays private, every call budget has worst-case failure probability at least $1/2$ for sufficiently small $r$ whenever
$$
0<\epsilon\le c_{f,L}[C(1+M/b)]^{-2m}.
$$
Here $C$ is absolute, and the smallness requirement on $r$ depends only on the fixed test and window. The zero count $m\lesssim H\log(3+H)$ implies that uniform success probability greater than $1/2$ at error tolerance $\epsilon<c_{f,L}$ requires cutoff height $H$ satisfying
$$
\log(c_{f,L}/\epsilon)\lesssim H\log(3+H)\log(2+M/b).
$$

Let $\nu$ be uniform probability on $[-b,b]$ and $\nu_s$ its image under $\beta\mapsto-2s-\beta$. Put $D=2m+1$, $\tau=b/D$, and $\Omega=\{0,\pm\gamma_1,\ldots,\pm\gamma_m\}$. For $t>b$ write $t=\beta_0+N\tau$, with $N=\lfloor(t+b)/\tau\rfloor$ and $\beta_0\in[-b,-b+\tau)$. Divide $z^N$ by the monic polynomial with roots $e^{i\omega\tau}$ for $\omega\in\Omega$, retaining repetitions if nodes coincide. Write the remainder as $\sum_{j<D}q_{Nj}z^j$. Conjugation symmetry gives real coefficients and the identity
$$
e^{i\omega t}=\sum_{j<D}q_{Nj}e^{i\omega(\beta_0+j\tau)}
\qquad(\omega\in\Omega).
$$
The interpolation points lie in $[-b,0)$. For $t<-b$ apply the identity at $-t,-\omega$ and reflect the interpolation points into $(0,b]$. Keep points already in $[-b,b]$ unchanged.

In the Newton expansion of the remainder, the order-$k$ divided difference of $z^N$ equals the sum of all monomials of total degree $N-k$ in the $k+1$ nodes. This follows from the divided-difference recursion and extends to repeated nodes by continuity. There are $\binom Nk$ monomials and every node has modulus one. The degree-$k$ Newton product has coefficient absolute sum at most $2^k$, so
$$
\sum_{j<D}|q_{Nj}|\le\sum_{k<D}2^k\binom Nk
\le D[6e(1+M/b)]^{D-1}.
$$
The last bound uses $D\le N\le2D(1+M/b)$ on the extrapolation branches and $\binom Nk\le(eN/k)^k$.

Integrate these signed point replacements against $\nu_s(dt)$. Each extrapolation branch uses at most $2D+2$ source grid cells because the source interval has length $2b$. In each source cell a fixed interpolation index gives a translation or reflection. The image cells corresponding to different indices are disjoint up to endpoints. The resulting measure therefore has a real signed density $w_s$ relative to $\nu$ with
$$
\|w_s\|_\infty\le1+(2D+2)D[6e(1+M/b)]^{D-1}.
$$
Its moments on $\Omega$ equal those of $\nu_s$, including mass one at zero frequency.

Put $k=y_0/y_1$. At input one use density $(1+k)/2+(1-k)w_s/2$ relative to $\nu$. The ratio bound $|1-k|\le C_{f,L}\epsilon$ and the stated tolerance make this density differ from one by at most $1/2$, and its integral equals one. The reflected moment is $e^{-2i\omega s}\overline{\phi^0(\omega)}$, so the mixture preserves the real part of $e^{i\omega s}\phi^0(\omega)$ and scales the imaginary part by $k$. This matches the binary conditional law at every query, ordinate, and shift sign. The adaptive testing argument above then applies.

##### The sharp radius at a fixed finite spectrum {#ou-zeta-signed-window-fixed-spectrum-radius}

At one fixed query frequency, compare two positive coordinates $0<y_0\le y_1\le1$. Keep the $m$ distinct positive ordinates $\gamma_j$ fixed, retain the ordinate, shift sign $q$, and measurement sign $Z$, and allow all nominal settings in $[-M,M]$ with $M>0$. The offset law still sees $s$ and is chosen before the current shift sign and ordinate. Write $\Delta_b$ for the supremum of $1-y_0/y_1$ for which the two one-call families intersect at every setting. The laws realizing intersection may depend on $s$ and on the input.

Set $N=2m$ and $x_j=\gamma_j^2$. Let $\ell_j$ be the Lagrange basis at the nodes $x_j$ and define
$$
F(t)=1-\sum_j\ell_j(0)\cos(\gamma_j t),
\qquad a=\frac{\prod_j\gamma_j^2}{N!},
\qquad A=\max_{|s|\le M}|F(2s)|.
$$
Then $A>0$ and
$$
\lim_{b\downarrow0}\frac{\Delta_b}{b^{2m}}
=\frac{2^{3-2m}a}{A}.
$$

For small $b$, the sine and cosine of $b\gamma_j$ are nonzero at every retained ordinate. Comparing the two shift-conditioned means gives equality of the real parts of $e^{is\gamma_j}\phi_i(\gamma_j)$ and scales the input-zero imaginary part by $k=y_0/y_1$ to obtain the input-one imaginary part. Equivalently, the input-one moments must equal those of the mixture of the input-zero law and its image under $t\mapsto-2s-t$, with reflected weight $(1-k)/2$.

The degree-$N$ Taylor polynomial at zero determines every element of the real span of $1,\cos(\gamma_jt),\sin(\gamma_jt)$. For the even coefficients the interpolation nodes are $0,x_1,\ldots,x_m$. For the odd coefficients they are $x_1,\ldots,x_m$ after extracting $\gamma_j$ from the sine coefficients. Both systems are Vandermonde systems. Let $f_r$ have Taylor polynomial $t^r$ for $1\le r\le N$. Interpolation gives $\sum_j\ell_j(0)x_j^d$ equal to one for $d=0$, zero for $1\le d<m$, and $(-1)^{m+1}\prod_j x_j$ for $d=m$, by subtracting $\prod_j(x-x_j)$ from $x^m$. Thus $F(t)=a t^N+O(t^{N+2})$, $f_N=F/a$, and $A>0$.

This same moment bounds any feasible $\lambda=(1-k)/b^N$. Choose a fixed $s_*$ with $0<s_*\le M$ and $F(-2s_*)>0$. Both offset laws have $F$-moment $O(b^N)$. The difference of their $F$-moments is $(1-k)/2$ times the input-zero average of $F(-2s_*-t)-F(t)$, which is bounded below by a positive constant for small $b$. Hence every feasible $\lambda$ stays bounded.

In the rescaled coordinates $\Phi_b(t)=(b^{-r}f_r(t))_{r=1}^N$, the moment hull $K_b=\operatorname{conv}\Phi_b([-b,b])$ converges to the hull $K$ of $(x,x^2,\ldots,x^N)$ for $x\in[-1,1]$. The hull $L_{b,s,\lambda}$ of the mixtures
$$
(1-\lambda b^N/2)\Phi_b(bx)+(\lambda b^N/2)\Phi_b(-2s-bx),
\qquad -1\le x\le1,
$$
intersects $K_b$ exactly when the two observation families intersect. The reflected term tends to zero in each coordinate $r<N$ and to $\lambda F(2s)/(2a)$ in the last. The convergence is uniform over $x$, $s$ and bounded $\lambda$ and persists for the hulls in Hausdorff distance.

The difference body $K-K$ meets the last coordinate axis in $[-D,D]e_N$, where $D=2^{2-N}$. For the upper bound, two laws with the same lower moments have their difference of $N$th moments equal to their difference of integrals of $2^{1-N}T_N$, the monic Chebyshev polynomial with uniform norm $2^{1-N}$. Equality follows at the sorted extrema $z_0<\cdots<z_N$ of $T_N$. The weights $w_j=1/\prod_{i\ne j}(z_j-z_i)$ vanish in sums against degrees below $N$ and give one against $z^N$, by leading coefficients in Lagrange interpolation. Their signs agree with $T_N(z_j)$ and their absolute sum is $2^{N-1}$. Normalizing their positive and negative parts gives two laws with the required difference $D$.

The moment body $K$ is full dimensional by the Vandermonde determinant on any $N+1$ distinct points. Its difference body contains a ball about zero and hence, by convexity, balls of a common positive radius about any closed subsegment of $(-D,D)e_N$. When $\lambda<2aD/A$, the limiting bodies $K-K-(\lambda F(2s)/(2a))e_N$ therefore all contain a common ball about zero. Uniform convergence of their support functions implies $0\in K_b-L_{b,s,\lambda}$ for small $b$ and all settings. Conversely, take $s$ attaining $A$ and pass to a limit along any bounded feasible sequence of $\lambda$. Membership of zero in the difference body gives $\lambda A/(2a)\le D$ in the limit. This proves the formula.

##### Endpoint settings and a growing cutoff {#ou-zeta-signed-window-joint-cutoff}

*Hand derivation.* Let $H$ bound the distinct retained ordinates, put $d=2m+1$, and write $\lambda_*=2^{3-2m}a/A$ for the leading coefficient above. If $2MH\le d/2$, the only maximizers of $|F(2s)|$ on $[-M,M]$ are $s=\pm M$. With $\rho=2MH/d$ and $\sigma^2=\sum_j\gamma_j^2/((m+1)d)$, one has

$$
2M^2\sigma^2(1-\rho^2)
\le\log\!\left(\frac{\lambda_*(2M)^{2m}}{2^{3-2m}}\right)
\le2M^2\sigma^2(1+4\rho^2).
$$

The finite-spectrum limit defining $\lambda_*$ still takes $b\downarrow0$ for each retained set. For the actual zeta spectrum truncated at $H$, the endpoint conclusion holds under the frozen RH for every fixed $M>0$ and all sufficiently large $H$. The displayed logarithm is then $2M^2\sigma^2(1+O_M((\log\log H)^{-2}))$.

To see the endpoint property, put $x_0=0$ and let $X=\sum_{j=0}^m P_jx_j$ for uniform simplex proportions $(P_0,\ldots,P_m)$. Let $U$ be independent with density proportional to $(1-u^2)^{m-1}$ on $[-1,1]$ and define $h(z)=\mathbb E\cos(zU)$. Then

$$
F(t)=a t^{2m}G(t),\qquad
G(t)=\mathbb E h(t\sqrt X),\qquad
\sigma^2=\frac{\bar x}{d},\qquad \bar x=\mathbb E X.
$$

The interpolation remainder for $g(x)=\cos(t\sqrt x)$ gives $F(t)=(-1)^m(\prod_{j=1}^m x_j)g[x_0,\ldots,x_m]$. The divided difference is $\mathbb E g^{(m)}(X)/m!$. For a monomial $x^{m+k}$ this follows from the simplex moments and the complete homogeneous polynomial in the nodes of degree $k$. The power series then gives the formula for $g$. The beta moments $\mathbb E U^{2k}=(1/2)_k/(m+1/2)_k$ give $g^{(m)}(x)=(-1)^m m!t^{2m}h(t\sqrt x)/(2m)!$ by termwise differentiation.

Integration by parts gives $h''+(d-1)h'/z+h=0$. While $h>0$ put $q=-h'/h$. It obeys

$$
q'=q^2-(d-1)q/z+1,\qquad
q(z)=z/d+z^3/(d^2(d+2))+O(z^5).
$$

Fix $0<Z_0\le d/2$ and set $K=2/(1+\sqrt{1-4Z_0^2/d^2})$. The functions $z/d$ and $Kz/d$ are lower and upper solutions on $(0,Z_0]$. The upper residual is $K-1-K^2z^2/d^2\ge0$ and the lower residual is $-z^2/d^2$. The expansion orders them near zero. Comparison bounds $q$ and integration gives
$$
e^{-Kz^2/(2d)}\le h(z)\le e^{-z^2/(2d)},\qquad
-z h'(z)\le (Kz^2/d)h(z).
$$
The positive lower bound excludes a first zero on this interval.

At $0<t\le2M$ use $Z_0=tH$ and $c=t^2/(2d)$. Jensen gives $G(t)\ge e^{-Kc\bar x}$, where $K-1\le4(tH/d)^2$. For the upper bound let $E_j$ be independent mean-one exponentials. Their sum $T$ has mean $n=m+1$ and is independent of the uniform proportions $(E_j/T)$. Conditioning on the proportions and using Jensen gives
$$
\mathbb E e^{-c(X-\bar x)}
\le \mathbb E e^{-(c/n)\sum_j E_j(x_j-\bar x)}
=\prod_{j=0}^m(1+c(x_j-\bar x)/n)^{-1}.
$$
The logarithm of the product is at most $c^2H^2\bar x/n$. Indeed the shifts sum to zero, have magnitude at most $1/4$, and satisfy $-\log(1+u)+u\le u^2$. Combining with $h(t\sqrt X)\le e^{-cX}$ bounds $\log G(t)$ between $-c\bar x(1+4(tH/d)^2)$ and $-c\bar x(1-(tH/d)^2)$. Also $-tG'(t)\le(d/2)G(t)$ since $K\le2$. Thus $F$ is positive and strictly increasing on $(0,2M]$. The normalized coefficient in the display is $1/G(2M)$, giving the bounds.

Now assume $0<b\le M/2$, $bH<\pi/2$, and $(2M+b)H\le d/2$. The exact hidden radius satisfies

$$
\log\Delta_b=-2m\log(M/b)+O(m).
$$

uniformly in the ordinate set, with an absolute implicit constant. In fact, the signed density above gives $\Delta_b\ge1/(1+\sup_s\|w_s\|_\infty)$, using the nonnegative probability density $1+\delta(w_s-1)/2$ at relative gap $\delta=1-y_0/y_1$. For the upper bound take $s=M$ and $B=2M-b$. Under matching, the input-one direct $F$-moment is at most $F(b)$. Its expression as the input-zero direct and reflected mixture is at least $\delta F(B)/2$, since $F$ is nonnegative and increasing up to $2M+b$. Thus $\Delta_b\le2F(b)/F(B)$. The bounds on $G$ yield $F(b)/F(B)\le(b/B)^{2m}e^{d/4}$. Together with the density lower bound and $M/b\ge2$, this proves the logarithmic estimate.

For two specified coordinates with $\delta>2F(b)/F(B)$ an explicit test at $s=M$ uses the sampled absolute-ordinate index $J$ of probability $p_J>0$ and the two signs. Put

$$
W_*=1-\frac{\ell_J(0)}{p_J}\left(
\frac{\cos(M\gamma_J)}{\cos(b\gamma_J)}Z
-\frac{\sin(M\gamma_J)}{y_1\sin(b\gamma_J)}qZ\right).
$$

Its conditional mean under input one is at most $F(b)$. Under input zero the conditional mean is at least $\delta F(B)/2$, because the contrast divided by $y_1$ scales the rotated imaginary moments by $y_0/y_1$ and leaves the real moments intact. Let $g=\delta F(B)/2-F(b)>0$ and $D_*=\sup|W_*-1|$ over the finite alphabet. Testing the sample mean against the midpoint gives error at most $\exp(-ng^2/(8D_*^2))$ after $n$ calls by conditional Hoeffding, including offset laws depending on the observed past.

For zeta, the Riemann–von Mangoldt count with multiplicity is of order $H\log H$. The frozen theorem `riemannHypothesis` in `D5.S3.Zeros.GRH` supplies RH for the bound $S(t)=O(\log t/\log\log t)$. This bounds each jump by $O(\log H/\log\log H)$ at heights at most $H$. Hence $m\gg H\log\log H$. This gives the endpoint result for fixed $M$ and the joint estimate uniformly for $0<b\le1/H$ at sufficiently large $H$. [Frozen RH declaration](https://github.com/the-omega-institute/trureturing/blob/a19094368d5f93838c5f275a589d5846b7818580/Golden/Frozen/state/D5/S3/Zeros/GRH.lean.json) · [Carneiro, Chandee and Milinovich, Theorem 2](https://doi.org/10.1007/s00208-012-0876-z)

##### Testing with separated actual ordinates {#ou-zeta-signed-window-spaced-ordinate-test}

*Hand derivation.* When some retained ordinates lie very close together, the endpoint score can use a subset with controlled spacing. Use the preceding private-shift model at a fixed query frequency. Fix $M>0$, compare two specified coordinates $0<y_0<y_1\le1$, and take $0<b\le M/2$. Write $\delta=1-y_0/y_1$. There is an integer $J\ge1$ depending only on $M$. Set
$$
h=\frac1{16M},\qquad
n=\max\!\left(J+1,\left\lceil\frac{\log(4/\delta)}{2\log(M/b)}\right\rceil\right),
\qquad H_n=h(J+n+1).
$$
Suppose $bH_n\le1$. Use the full Poisson-weighted ordinate law or its conditioning to $0<|\Gamma|\le H$ with $H\ge H_n$. At the single nominal setting $s=M$, the following number of calls suffices for maximal error $0<\alpha\le1/8$.
$$
C_M n^{4J+8}C_0^n(b y_1\delta)^{-2}\log(1/\alpha).
$$
Here $C_0$ is absolute. The offset law may depend on the observed past.

The fixed-length zero count supplies the selected ordinates. Counting multiplicity, the open interval $(t-h/8,t+h/8)$ contains $(h/(8\pi))\log t+o(\log t)$ zeros. The main term follows from the Riemann–von Mangoldt formula. The frozen RH and the bound on $S(t)$ cited above give an $o(\log t)$ endpoint error, using the limits from inside the interval. Thus $J$ can be chosen so that each such interval centered at $h(J+j)$ contains an actual positive ordinate. Choose one $\gamma_j$ from each interval for $1\le j\le n$. These are distinct and satisfy $hj\le\gamma_j\le H_n\le2hn$. Since $(2M+b)H_n\le5n/16<(2n+1)/2$, the preceding endpoint test applies to the selected spectrum.

Use the preceding score $W_*$ on selected observations, with $\ell_j$ interpolating at the selected squared ordinates and $p_j$ the actual absolute-ordinate probability, including both signs and all occurrences. Assign score one to every unselected observation. In the conditional expectation, $1/p_j$ cancels the probability of the selected observation. The correction therefore gives the sum over selected modes and the constant term integrates to one. The two conditional mean bounds remain valid and the budget counts every call.

Let $B=2M-b$ and form $F,a,G$ from the selected spectrum. Since $B\ge3M/2$ and $e^{3/8}<3/2$, the preceding ratio bound gives $F(b)/F(B)\le(b/B)^{2n}e^{(2n+1)/4}\le(b/M)^{2n}\le\delta/4$. Also $a\ge h^{2n}(n!)^2/(2n)!\ge(h/2)^{2n}$ and $G(B)\ge e^{-(2n+1)/4}$. With $Bh/2\ge3/64$ this gives $F(B)\ge c_0^n$ for an absolute $c_0>0$. The two conditional mean bounds are therefore separated by at least $\delta c_0^n/4$.

The interpolation weights use only the spacing of the selected ordinates. At unshifted nodes $j^2$, the absolute Lagrange coefficient at zero is
$$
\prod_{k\ne j}\frac{k^2}{|k-j|(k+j)}
=\frac{2(n!)^2}{(n-j)!(n+j)!}\le2.
$$
Replacing $j$ by $J+j$ leaves the denominator factors no smaller and increases the numerator product by at most $\prod_{k=1}^n(1+J/k)^2\le C_J n^{2J}$. Write $\gamma_j/h=J+j+e_j$ with $|e_j|\le\varepsilon=1/8$. Each numerator factor increases by at most $(1+\varepsilon/(J+k))^2$. The two kinds of denominator factors retain at least the fractions $1-2\varepsilon/|k-j|$ and $1-2\varepsilon/(2J+k+j)$. The inequalities $\log(1+u)\le u$ and $-\log(1-u)\le2u$ bound the three logarithmic costs by $2\varepsilon$, $8\varepsilon$ and $4\varepsilon$ times the harmonic sum, respectively. Hence $|\ell_j(0)|\le C_J n^{2J+2}$.

The full Poisson law has a finite normalizing constant and conditioning on the cutoff can only raise the retained probabilities. Thus $p_j\ge c/(1+\gamma_j^2)$ and $p_j^{-1}\le C_M n^2$. Since $bh\le b\gamma_j\le1$, the sine and cosine denominators are at least $bh\sin(1)$ and $\cos(1)$, respectively. The score therefore satisfies $D_*\le C_M n^{2J+4}/(b y_1)$. Substituting this range and the mean separation into the conditional Hoeffding bound and rounding up gives the stated call budget. The budget counts measurement calls given the selected ordinates and their sampling probabilities.

##### Testing with alternating phases {#ou-zeta-signed-window-alternating-phase}

*Hand derivation.* Now take $h=\pi/(2M)$ and choose $J\ge2$ even, large enough that every interval of radius $h/8$ centered at $h(J+j)$ contains a positive ordinate. With $0<b<1/(eh)$ choose

$$
n=\max\!\left(J+1,\left\lceil\frac{\log(16/\delta)}{2\log(1/(ehb))}\right\rceil\right),
\qquad H_n=h(J+n+1).
$$

Suppose $bH_n\le1/2$ and the law retains all ordinates through $H_n$. A test at $s=M$ has deterministic call budget $O_M((by_1\delta)^{-2}\log(1/\alpha))$ for maximal error $0<\alpha\le1/8$.

Select one $\gamma_j$ from each of the first $n$ intervals. Use the preceding interpolation polynomial $F(t)=1-\sum_j\ell_j(0)\cos(\gamma_j t)$ and put $L=1+\sum_j|\ell_j(0)|$. The simplex and beta representation above gives $0\le F(\beta)\le (bH_n)^{2n}/(2n)!\le(ehb)^{2n}\le\delta/16$ for $|\beta|\le b$, using $H_n\le2hn$. The reflected phase $(2M+\beta)\gamma_j$ is within $\pi/8+1/2<\pi/3$ of $\pi(J+j)$. Since $\operatorname{sgn}\ell_j(0)=(-1)^{j-1}$, it follows that $-\ell_j(0)\cos((2M+\beta)\gamma_j)\ge|\ell_j(0)|/2$ and $F(2M+\beta)\ge L/2$.

Use $W_*/L$, with score $1/L$ on unselected observations. At input one its mean conditional on the current offset is $F(\beta)/L$. At input zero that mean is $[(1-\delta/2)F(\beta)+(\delta/2)F(2M+\beta)]/L$. Thus the means conditioned on the past are at most $\delta/16$ and at least $\delta/4$, respectively. On a selected ordinate the factor in parentheses in $W_*$ has absolute value at most $C/(by_1\gamma_j)$. Since $p_j^{-1}\le C(1+\gamma_j^2)$ and $\gamma_j\ge h$, the second moment of the nonconstant part is at most $C_M(by_1)^{-2}\sum_j\ell_j(0)^2/L^2\le C_M(by_1)^{-2}$.

If the conditional variance is at most $V$, the block mean tested against $\delta/8$ makes an error only if the sum of its centered increments has magnitude at least the block length times $\delta/16$. The increments are orthogonal conditional on the initial history. Chebyshev gives conditional error at most $1/4$ in blocks of $\lceil 1024V/\delta^2\rceil$ calls. For each block error indicator $E_i$, the conditional expectation of $3^{E_i}$ is at most $3/2$. Iteration and Markov's inequality give probability at most $(\sqrt3/2)^K$ of at least half of $K$ blocks erring. This gives the stated bound and allows the offset law to depend on the observed past.

##### Sharp call cost from a band of retained ordinates {#ou-zeta-signed-window-high-band-cost}

*Hand derivation.* Put $U=\min(H,(2b)^{-1})$, with $H=\infty$ for the full Poisson law. For each fixed $\kappa>0$, when $U$ is sufficiently large and $\delta\ge b^\kappa$, the optimal deterministic call budget for the same two specified scalar inputs and maximal error $0<\alpha\le1/8$ has order

$$
\frac{\log(1/\alpha)}{y_1^2\delta^2 b^2 U\log U}.
$$

One endpoint setting $s=M$ attains this order. The lower bound allows adaptive nominal settings.

Choose a fixed even $n\ge2$ with $n-1>\kappa$. Form disjoint groups of $n$ consecutive phase cells in $[U/2,U]$, each starting at an odd multiple of $h$. The cells have radius $h/8$ as above. There are $G\asymp_{M,n}U$ groups. The same fixed-interval count gives $\asymp_M\log U$ occurrences per cell, uniformly in the band. Each cell has probability $P_{gj}\asymp_M\log U/U^2$ in either sampling law, because the normalizer is bounded between one fixed zero's contribution and the full Poisson mass.

For each group select a node in each cell independently according to its conditional ordinate law. Every resulting polynomial satisfies $F(2M+\beta)\ge L/2$ and $0\le F(\beta)\le (bU)^{2n}/(2n)!$. Each squared node is at least $U^2/4$, and $|\gamma_k^2-\gamma_1^2|\le2Uh(n+1)$. Hence $L\ge|\ell_1(0)|\ge[U/(8h(n+1))]^{n-1}$. This gives $F(\beta)/L\le C_{M,n}b^{n-1}(bU)^{n+1}\le\delta/16$ for all sufficiently large $U$.

The pooled score has constant term $G^{-1}\sum_g\mathbb E(1/L_g)$. On an observation in cell $(g,j)$, take its ordinate as the node of that cell and draw the other nodes independently from their cell laws. Subtract $\ell_j(0)/(G L_g P_{gj})$ times the same parenthesized factor in $W_*$. Outside the cells keep only the constant. The probability $P_{gj}$ cancels in expectation and the observed ordinate has the required conditional law. The conditional means are therefore the average normalized means over groups and node choices. They are at most $\delta/16$ at input one and at least $\delta/4$ at input zero. Averaging out the auxiliary draws gives a deterministic score.

On this band the parenthesized factor is bounded by $C/(bUy_1)$. The score has at most one nonconstant term per call. Its conditional variance is bounded by

$$
\frac{C}{G^2(bUy_1)^2}\sum_{g,j}\frac{\mathbb E(\ell_j(0)^2/L_g^2)}{P_{gj}}
\ \le\ \frac{C_{M,n}}{b^2 y_1^2 U\log U},
$$

using $\sum_j\ell_j(0)^2/L_g^2\le1$ in each group. The preceding block argument gives the upper bound.

For the lower bound choose the same independent uniform offset on $[-b,b]$ in both worlds at every setting. Put $t=b|\Gamma|$, $v=s|\Gamma|$ and $c_t=\sin(t)/t$. The binary means are $u_i=c_t(\cos t\cos v-qy_i\sin t\sin v)$. For $0<t\le1/2$ let $R=\cos t\sin v+qy_0\sin t\cos v$. Orthogonal rotation gives $1-u_0^2\ge 1-c_t^2+c_t^2R^2$. Here $1-c_t^2\ge c t^2$, $c_t$ and $\cos t$ are bounded below, and $\cos t|\sin v|\le |R|+t$. Thus the denominator is at least a constant times $\sin^2 v$, while $|u_1-u_0|\le y_1\delta t|\sin v|$. The binary divergence is at most $(u_1-u_0)^2/(1-u_0^2)$ and is zero at $\sin v=0$. For $t\ge1/2$, $\sup|c_t|<1$ gives divergence at most $C(y_1\delta)^2$.

Averaging the two bounds gives per-call divergence at most $C y_1^2\delta^2 b^2 U\log U$. Below height $U$ the Poisson-weighted expectation of $t^2$ is at most $C b^2 N(U)\ll b^2 U\log U$. If the law extends above $U=(2b)^{-1}$, partial summation gives tail mass $O(\log U/U)$, of the same order. The adaptive transcript chain rule bounds divergence after $N$ calls by $N$ times the per-call bound. Jensen's inequality gives affinity at least $e^{-D/2}$ for transcript divergence $D$. The variation bound by affinity gives maximal testing error at least $e^{-D}/4$, proving the lower call order.

##### Growing groups and one ordinate bit {#ou-zeta-signed-window-growing-groups}

*Hand derivation.* Fix $A>0$. The sharp call order also holds for $\delta\ge b^{(\log U)^A/4}$ at sufficiently large $U$. In addition to the signs $q,Z$, the controller needs only one ordinate bit per call with fresh shared randomness.

Let $n$ be the largest even integer at most $(\log U)^A$. Take cells of radius $r=C/\log\log U$ centered at $hk+\theta_\ell$, with shifts $\theta_\ell$ spaced by $3r$ in $[-h/16,h/16]$. Keep complete cells in $[U/2,U]$. The $K\asymp_M1/r$ shifts give pairwise disjoint cells. The zero count in each cell is $(r/\pi)\log U+O(r)+O(\log U/\log\log U)$ by the fixed RH bound on $S(t)$ at its endpoints. Taking fixed $C$ sufficiently large, the Poisson probability of each cell is comparable to $(\log U)/(K U^2)$. In each shift use every consecutive $n$-cell block with odd starting index. This gives $G\asymp_M KU$ blocks, since $n=o(U)$. The inequality $r+|\theta_\ell|\le h/8$ ensures $F(2M+\beta)/L\ge1/2$ as before.

At the exact centers $\nu_j=a+h(j-1)$, with $a\asymp U$ and $P=\prod_k\nu_k^2$, the absolute interpolation coefficient is

$$
\frac{P}{\nu_j^2 h^{n-1}(j-1)!(n-j)!\prod_{k\ne j}(\nu_k+\nu_j)}.
$$

Replacing $\nu_j^2$ by $a^2$ and each sum by $2a$ changes its logarithm by $O_M(n^2/U)$, leaving a common factor times $\binom{n-1}{j-1}$. A displacement of at most $r$ in each node changes the logarithms of numerator and sum factors by $O(nr/U)$ in total. The difference factors contribute $O_M(r\log n)$ by summing $r/(h|k-j|)$ over $k\ne j$. All errors are bounded uniformly for $n\le(\log U)^A$. Dividing by $L$ gives $|\ell_j(0)|/L\le C_{M,A}2^{1-n}\binom{n-1}{j-1}$. The direct-term calculation above gives

$$
0\le F(\beta)/L\le b^{n-1}(bU)^{n+1}\frac{(8h(n+1))^{n-1}}{(2n)!}\le (C_Mb)^{n-1}\le\delta/16.
$$

For the last two inequalities use $(2n)!\ge(2n/e)^{2n}$, $bU\le1/2$, $n-1\ge(\log U)^A/2$ and $\log(1/(C_M b))\ge3\log(1/b)/4$ for large $U$.

Average the normalized scores over all blocks and node choices. At an observed cell sum the contributions from its containing blocks, averaging their coefficients over the other nodes. Each possible position $j$ occurs at most once for that cell. The binomial bound therefore gives a constant bound on the sum of absolute normalized coefficients. Division by $G$ and the cell probability gives a one-call correction bounded by $C_{M,A}/(b y_1\log U)$ and supported on cells of total probability $O(\log U/U)$. The mean separation survives the average and the variance is again $O(1/(b^2y_1^2U\log U))$. The block argument and uniform-offset information bound give both call bounds.

Write the deterministic pooled score as $c-Z[f_0(\gamma)+qf_1(\gamma)]$, with $\gamma=|\Gamma|$ and $D\ll1/(b y_1\log U)$ bounding both coefficient functions. After the offset is chosen draw independent shared fair coins $J\in\{0,1\}$ and $R\in\{-1,1\}$. On the cells report a bit $B_{\rm bit}$ equal to one with probability $1/2+R f_J(\gamma)/(2D)$, and report zero off the cells. The conditional expectation of $4DRB_{\rm bit}Zq^J$ given $\gamma,q,Z$ is $Z[f_0(\gamma)+qf_1(\gamma)]$. Averaging also over the ordinate, the second moment given the past is at most $16D^2$ times the band probability. Thus the encoded score attains the upper order and the full-ordinate lower bound still applies.

##### Estimating an unknown scalar {#ou-zeta-signed-window-unknown-scalar}

*Hand derivation.* In the same scalar model let $y\in[-1,1]$ be unknown. For sufficiently large $U$, $b^{(\log U)^A/4}\le\varepsilon\le1/8$ and $0<\alpha\le1/8$, the sharp deterministic budget to estimate $y$ to absolute error $\varepsilon$ with failure probability at most $\alpha$ has order

$$
\frac{\log(1/\alpha)}{\varepsilon^2b^2U\log U}.
$$

Use the growing groups with target gap $\varepsilon$ and setting $s=M$. Write the score designed for reference $v>0$ as $c-A_0-B_0/v$, with $A_0=Zg_0(\gamma)$, $B_0=qZg_1(\gamma)$, $g_0=f_0$ and $g_1=v f_1$. The coefficients depend only on the band and sampling parameters. Both are bounded by $D_0\ll1/(b\log U)$. Let $r_0,\rho$ be the direct and reflected normalized means given the past, so $0\le r_0\le\varepsilon/16$ and $1/2\le\rho\le1$, using $|F|\le L$. The cosine identities in the endpoint score give

$$
a=\mathbb E[c-A_0\mid\mathrm{past}]=(r_0+\rho)/2,\qquad
\mathbb E[B_0\mid\mathrm{past}]=y(a-r_0).
$$

Use the same encoding with $g_J,D_0$. The estimators $4D_0 R B_{\rm bit}Z\mathbf 1_{\{J=0\}}$ and $4D_0 R B_{\rm bit}qZ\mathbf 1_{\{J=1\}}$ have the respective conditional means of $A_0,B_0$. Each has conditional variance $O(1/(b^2U\log U))$. Within a block average $c$ minus the first estimator and average the second estimator. Conditional Chebyshev and a union bound put both averages within $\varepsilon/16$ of their predictable averages with conditional probability at least $3/4$ in blocks of $\lceil C_{M,A}/(\varepsilon^2b^2U\log U)\rceil$ calls. On that event the first average is at least $1/4-\varepsilon/16>1/8$. Subtracting $y$ times it from the second observed average has absolute value at most $3\varepsilon/16$. The ratio is within $\varepsilon$ of $y$. Clip it to $[-1,1]$, use zero when the denominator is at most $1/8$, and take a median over $O(\log(1/\alpha))$ blocks using the previous bound on conditional block errors.

For the lower bound use $y_0=1/2$ and $y_1=1/2+3\varepsilon$, which have disjoint $\varepsilon$-success intervals. The uniform-offset information bound uses only their absolute gap. It gives divergence $O(\varepsilon^2b^2U\log U)$ per call with full ordinate access and adaptive settings. The same two-point argument proves the lower order.

##### Recovery from the full spectrum {#ou-zeta-signed-window-full-spectrum-recovery}

For the full-spectrum upper bound with $q$ private, set $x=(s+\beta)/b\in[1,3]$ and take a fixed integer $m>3$. Use the half-integer grid $\xi_n=(n+\tfrac12)\pi/m$, $n\ge0$. Choose $\delta>0$ so that the bands $|\lambda-\xi_n|<\delta$ are disjoint, $e^{m\delta}-1<1$, and $|\sin\lambda|\ge\tfrac12\sin(\pi/(2m))$ on every band. Each band contains at least $M\asymp b^{-1}\log(1/b)$ actual positive zero occurrences at the rescaled frequencies $\lambda=b\gamma$. Indeed the main term of the count increment is bounded below by a constant times $b^{-1}\log((n+1)/b)$, while the endpoint errors are $O(\log((n+1)/b))$. Choose $M$ occurrences in each band and label them $k=1,\ldots,M$.

For a fixed $k$, the normalized cosines at $\lambda_{nk}$ perturb the orthonormal half-integer cosine basis of $L^2(0,m)$. In the Taylor expansion of their synthesis operator, the term of degree $j$ has norm at most $(m\delta)^j/j!$ by orthonormality of the corresponding cosine or sine system and $\|x^j\|_\infty=m^j$. The perturbation norm is at most $e^{m\delta}-1$, so the synthesis operator is invertible with a uniform inverse bound. Expand the derivative of $\min(x,1)$ in the perturbed cosines with coefficients $a_{nk}$. Then $\sum_n|a_{nk}|^2\le C_m$ uniformly in $k$. Integration from zero is continuous from $L^2(0,m)$ into $C([0,m])$, so $\sum_n(a_{nk}/\lambda_{nk})\sin(\lambda_{nk}x)=1$ on $[1,3]$, with uniform convergence there.

Given the absolute ordinate, assign an occurrence uniformly among its multiplicities. A selected occurrence $(n,k)$ has probability $p_{nk}$ proportional to $(\gamma_{nk}^2+1/4)^{-1}$. On it use the score
$$
-qZ\,\frac{a_{nk}}{M p_{nk}\lambda_{nk}\sin\lambda_{nk}},
$$
and use zero on unselected occurrences. Conditional on an occurrence and the current offset, averaging $-qZ$ gives $y\sin(\lambda_{nk}x)\sin\lambda_{nk}$. Thus the mean score is $y$ by averaging the $M$ integrated series. The disjoint occurrence labels and $p_{nk}\lambda_{nk}^2\gtrsim b^2$ give second moment at most $C_m/(Mb^2)$. Averaging over the auxiliary label given $q,Z,\Gamma$ preserves the mean and can only decrease the second moment.

Apply the prime weights above to obtain conditional second moment $O_{f,L}(r^{-4}/[b\log(1/b)])$. Finite score tables have the same bound and can make the conditional bias at most $\epsilon/2$ by uniform convergence. Conditional Chebyshev and block medians give the upper call order even when the offset changes with the history. The earlier per-call divergence bound at offset zero is valid for arbitrary nominal positions, since its trigonometric inequalities are pointwise in $s$. Its factor $\mathbb E\sin^2(b\Gamma)=O(b\log(1/b))$ yields the matching lower order. [Full-ordinate divergence and block estimates](#ou-zeta-signed-window-ordinate-bit)

## Comparing labeled transports in an unknown common frame {#ou-zeta-transport-common-frame}

`MODEL / ARGUED` Consider two specified families of transport rotations $(R_i^{(a)})_{i\in I}$ with $a\in\{0,1\}$ and the same finite nonempty label set $I$. In world $a$, a single unknown rotation $F_a\in SO(3)$ multiplies all $R_i^{(a)}$ on the left and stays fixed across calls. A call chooses a label $i$, a unit input direction $v$ and a unit analyzer $n$. Its Hopf coordinate is $y=\langle n,F_aR_i^{(a)}v\rangle$. Write $d_{\rm rot}$ for principal-angle distance and set

$$
\Delta=\max_{i,j\in I}d_{\rm rot}\bigl((R_i^{(0)})^{-1}R_j^{(0)},(R_i^{(1)})^{-1}R_j^{(1)}\bigr).
$$

Under the power-weighted spectral readout below, for $\Delta>0$ the optimal deterministic call budget for worst-case error at most $0<\alpha\le1/8$ is

$$
\Theta\!\left(\frac{\log(1/\alpha)}{\Delta^2 b^2T_*}\right).
$$

The two labels at a maximizing pair suffice for this order. At $\Delta=0$, the two worlds admit identical observation laws and worst-case error is at least $1/2$.

Put $D_i=R_i^{(0)}(R_i^{(1)})^{-1}$. Multiply the two relative rotations by $R_i^{(0)}$ on the left and $(R_j^{(1)})^{-1}$ on the right. Bi-invariance makes their distance equal to $d_{\rm rot}(D_i,D_j)$, so $\Delta$ is the diameter of the residual rotations. Also $d_{\rm rot}(F_0R_i^{(0)},F_1R_i^{(1)})=d_{\rm rot}(D_i,F_0^{-1}F_1)$. The least possible maximum discrepancy is the radius of the smallest enclosing metric ball,

$$
\delta_*=\min_{G\in SO(3)}\max_i d_{\rm rot}(D_i,G),\qquad \Delta/2\le\delta_*\le\Delta .
$$

Compactness gives a minimizing center. The triangle inequality on a diametral pair gives the lower bound, and any $D_i$ serves as a center for the upper bound. For two routes the midpoint of a shortest rotation arc attains the lower bound. At $\Delta=0$, choosing $F_0^{-1}F_1$ equal to the common $D_i$ makes every projection agree.

The upper radius bound is also attained. Three residual rotations about one axis through $0,\pm 2\pi/3$ have diameter $2\pi/3$. Their unit-quaternion lifts define three unoriented lines at spacing $\pi/3$ in the scalar-axis plane. A lift of any center projects to this plane with length at most one. For a nonzero projection, symmetry puts its direction at $\phi\in[0,\pi/6]$, so its absolute inner product with the representative at $-\pi/3$ is at most $\cos(\phi+\pi/3)\le1/2$. A zero projection also satisfies this bound. The principal-angle formula gives a maximum distance of at least $2\pi/3$, attained at the identity.

For the upper call bound, choose a maximizing pair. On each route, use two orthogonal unit inputs $v_1,v_2$ and estimate the six coordinates of their output columns to precision $\varepsilon=\Delta/64$. Fit those columns by least squares over rotations, which attains a minimum by compactness. Comparison with the true columns gives combined Euclidean error at most $2\sqrt6\,\varepsilon$. For rotations a distance $t$ apart and relative axis $u$, the squared sum of the two column differences is

$$
4\sin^2(t/2)\left(2-\sum_{\ell=1}^2\langle u,v_\ell\rangle^2\right)\ge4\sin^2(t/2).
$$

It follows that each fitted rotation has angle error at most $\pi\sqrt6\,\varepsilon$. The relative rotation cancels the common left factor and has error less than $\Delta/2$. Choose the nearer candidate. The twelve scalar estimates each use failure probability $\alpha/12$.

For the lower bound, fix $F_0^{-1}F_1$ at a minimizing center for the entire experiment. Each allowed query has projection difference at most $2\sin(\delta_*/2)\le\Delta$. With the uniform offsets below, the full-ordinate divergence per call is at most $C\Delta^2b^2T_*$. The conditional relative entropy chain rule applies to adaptive transcripts. Data processing on the terminal decision gives total divergence at least $(1-2\alpha)\log((1-\alpha)/\alpha)$, which gives the matching call bound.

### Scalar calibration on the power-weighted spectrum {#ou-zeta-transport-power-weighted-calibration}

`MODEL / ARGUED` Use the positive zero ordinates from the frozen classical RH, with each analytic occurrence counted separately. Fix $\sigma>1$ and give each occurrence weight proportional to $(1+\gamma^2)^{-\sigma/2}$, optionally conditioning on $0<\gamma\le H$. After choosing the nominal setting $|s|\le M$, the hidden offset $\beta\in[-b,b]$ may depend on the history, setting and query. Then draw a fresh ordinate and fair shift sign $q$ independently. The measurement sign $Z$ has conditional mean

$$
\cos((s+\beta)\gamma)\cos(b\gamma)-qy\sin((s+\beta)\gamma)\sin(b\gamma).
$$

For fixed $\sigma$ and $M>0$ and sufficiently small $b$, a fixed $y\in[-1,1]$ can be estimated to any $0<\varepsilon\le1/8$ from the measurement sign and one encoded ordinate bit at cost $O(\log(1/\alpha)/(\varepsilon^2b^2T_*))$, with full-spectrum factor

$$
T_*=\begin{cases}
b^{-(3-\sigma)}\log(1/b),&1<\sigma<3,\\
(\log(1/b))^2,&\sigma=3,\\
1,&\sigma>3 .
\end{cases}
$$

At finite height set $U=\min(H,1/(2b))$ and use $T_*=(\log U)^2$ when $\sigma=3$. For any fixed $0<\theta<1$, a sufficient cutoff is $H\ge C s^{-1}(\log(2/\varepsilon))^{1/\theta}$. The construction takes $s=8b$ for $1<\sigma<3$, $s=U^{-1/2}$ for $\sigma=3$, with $U=1/(2b)$ on the full spectrum, and a sufficiently small fixed positive $s$ for $\sigma>3$. Constants may depend on $\sigma,\theta,M$. Choose them so that $s\le M$ and $b/s\le1/8$. [Frozen classical RH input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

The zero count gives order $V\log V$ occurrences in each sufficiently high dyadic band $[V,2V]$. Multiplying by the occurrence weights and summing yields

$$
T=\mathbb E[\gamma^2\mathbf 1_{\{s\gamma\le1/2\}}]\asymp T_*,
\qquad \mathbb E\min((b\gamma)^2,1)\lesssim b^2T_*.
$$

For the first comparison, sum band contributions $V^{3-\sigma}\log V$ up to $1/(2s)$. The sufficient height includes this range. At $\sigma=3$, $\log(1/s)=\tfrac12\log U$. At $\sigma>3$ the second moment converges and the fixed selected interval contains positive mass. For the second comparison, use the same sum below $1/b$ and sum band masses $O(V^{1-\sigma}\log V)$ above it. The finite-height normalizer stays between the weight of one fixed low zero and the full normalizer. The uniform-offset bound with a full ordinate is pointwise in $\gamma$. It bounds the Bernoulli divergence by $C|y-y'|^2\min((b\gamma)^2,1)$, so summing with the new weights gives the claimed information bound. [Pointwise uniform-offset argument](appendix-g-native-hopf-nine-reads.md#ou-nine-hopf-single-bit-drifting)

For the construction write $a=b/s$, $z=s\gamma$, $t=(s+\beta)/s$ and $B_0=\mathbf 1_{\{0<z\le1/2\}}$. The odd score $X=q(1-Z)B_0$ has conditional mean $yD(t)$, where

$$
D(t)=\mathbb E[B_0\sin(az)\sin(tz)]\asymp bsT
$$

is positive on $[1-a,1+a]$. The fair sign makes the conditional mean of $qB_0$ zero. On acceptance, $1-\mathbb E[Z\mid q,\gamma,\beta]\le C z^2$ by $1-\cos x\le x^2/2$, $|\sin x|\le|x|$ and $|y|\le1$. Thus $\mathbb E[X^2\mid\beta]\le Cs^2T$. The function $D$ is odd in $t$, with derivatives of every order bounded by $CbsT$ on each fixed bounded $t$ interval because $z\le1/2$.

Use period $8$ with frequencies $\xi_n=n\pi/4$. Choose an even cutoff $\chi$ and an odd cutoff $\psi$ supported in $(-4,4)$, equal to one on $[-2,2]$ and $[3/4,5/4]$ respectively, with derivative bounds $C A^j(j!)^{1/\theta}$. To construct them, convolve uniform interval laws of half widths $c j^{-1/\theta}$ to obtain an even kernel of arbitrarily small support, then convolve slightly larger interval indicators with it. Differentiating the first $j$ uniform kernels gives finite signed measures. Their total variations times the next kernel's density bound give $C A^j(j!)^{1/\theta}$. A further convolution gives a continuous derivative. A symmetric interval gives $\chi$. For $\psi$, subtract the reflection of the cutoff for the positive interval.

Put $F=\psi D$. This is even and agrees with $D$ on the offset range. Use the weighted Fourier norm $\|f\|_\kappa=\sum_n e^{\kappa|n|^\theta}|\widehat f_n|$. Its weight is submultiplicative since $|n+m|^\theta\le |n|^\theta+|m|^\theta$. The derivative bounds and Leibniz rule give $\|F\|_\kappa\lesssim bsT$ and $\|\chi(e^{iut}-1)\|_\kappa\lesssim |u|$ for $|u|\le1$. Indeed, integration by parts $\lfloor c|n|^\theta\rfloor$ times for small fixed $c$ gives decay $Ce^{-c'|n|^\theta}$ times $bsT$ and $|u|$ respectively. Choosing $0<\kappa<c'$ gives summability.

Choose a sufficiently small fixed $\delta>0$. In each band $|\nu-\xi_n|\le\delta$ for $1\le n\le N$, choose $K\asymp s^{-1}\log(1/s)$ distinct actual occurrences with scaled frequencies $\nu_{nk}=s\gamma_{nk}$. The choices can satisfy $|\cos(a\nu_{nk})|^{-1}\lesssim n+1$. When $a\xi_n\le\pi/8$, the cosine stays away from zero throughout the band. Otherwise $n\gtrsim1/a$, and the band contains a subinterval of length comparable to $\delta$ at distance at least a fixed multiple of $\delta$ from the cosine zeros. On that interval the cosine has absolute value at least $c_\delta a$. The unscaled subinterval has length of order $\delta/s$ and height of order $(n+1)/s$. The Riemann–von Mangoldt main term there gives $\gtrsim_\delta s^{-1}\log((n+1)/s)$ occurrences with endpoint errors $O(\log((n+1)/s))$. Small enough $s$ makes the main term dominate. At finite height require $(\xi_N+\delta)/s\le H$.

Set $\nu_{0k}=0$ and $\nu_{-n,k}=-\nu_{nk}$. For each $k$, let $E_k c$ be the Fourier coefficients of

$$
\sum_{|n|\le N}c_n e^{i\xi_nt}\chi(t)\bigl(e^{i(\nu_{nk}-\xi_n)t}-1\bigr).
$$

Submultiplicativity gives $\|E_k c\|_\kappa\le C\delta\|c\|_\kappa$. With $P_N$ the frequency projection and $C\delta<1/2$, solve $(I+P_N E_k)c^{(k)}=P_N\widehat F$ by a Neumann series. This gives $\|c^{(k)}\|_\kappa\lesssim bsT$. Reflection and conjugation preserve the equation, giving real symmetric coefficients. Since $\chi=1$ on the offset interval,

$$
D_k(t)=c_0^{(k)}+2\sum_{n=1}^N c_n^{(k)}\cos(\nu_{nk}t)
$$

agrees there with the periodic function of coefficients $(I+E_k)c^{(k)}$. The latter agrees with $F$ on all low Fourier coefficients. The difference has weighted norm $O(bsT)$, giving $|D_k-D|\lesssim bsT e^{-\kappa N^\theta}$ on the offset interval. A sufficiently large multiple of $(\log(2/\varepsilon))^{1/\theta}$ for $N$ makes this error at most $\varepsilon D/32$ and fits the stated finite cutoff.

Each chosen occurrence has probability $p_{nk}\asymp s^\sigma(n+1)^{-\sigma}$. At a repeated ordinate, choose its occurrence index uniformly after reading the ordinate. Use the deterministic reference term $K^{-1}\sum_k c_0^{(k)}$ and score $Z w_{nk}$ with $w_{nk}=2c_n^{(k)}/(Kp_{nk}\cos(a\nu_{nk}))$ on selected occurrences and zero elsewhere. Averaging over $q$ gives reference mean $K^{-1}\sum_k D_k(t)$. The coefficient decay and cosine bound give $|w_{nk}|\le A_b=CbsT/(Ks^\sigma)$. The probability of a selected occurrence is $O(Ks^\sigma)$.

After the offset, choose the odd or reference branch with equal probability and apply the reciprocal branch probability when decoding. The odd branch retains $B_0$. On the reference branch use a shared fair sign and uniform draw. The bit is true when the occurrence is selected, the sign matches the weight and the draw is at most $|w|/A_b$. Decode a true bit as the shared sign times $2A_b$ and a false bit as zero. The decoded weight has mean $w$ and second moment at most $2A_b^2$ on selected occurrences. The conditional variance of the reference score is at most

$$
C A_b^2 K s^\sigma\ \lesssim\ s^2T\,\frac{b^2T}{s^{\sigma-1}\log(1/s)}\ \lesssim\ s^2T .
$$

The last ratio is $O((b/s)^2)$, $O(\log U/U)$ and $O(b^2)$ in the subcritical, critical and supercritical cases, respectively.

Average both scores over a block. Their predictable means are $y$ times the average of $D$ and a positive reference value within $\varepsilon/32$ of that average in relative error. Martingale orthogonality and conditional Chebyshev give $O(1/(\varepsilon^2b^2T))$ calls per block to put both sample means within $c\varepsilon bsT$ of their predictable averages with probability at least $3/4$. For small fixed $c$ the denominator is positive and their ratio differs from $y$ by at most $\varepsilon$. One can output zero on a nonpositive denominator. The block median needs $O(\log(1/\alpha))$ blocks since each block has conditional failure probability at most $1/4$ given the past. This yields the scalar estimate used for the transport test.

### How much directional error can fixed native-axis readings tolerate? {#ou-zeta-transport-finite-signed-queries}

`MODEL / ARGUED` Let $\mathcal Q$ be a finite nonempty set of queries $(i,v,n)$, each specifying a label, unit input direction and oriented unit analyzer. The common frame $F_a$ is fixed in each world and belongs to $\mathcal F_r=\{F:d_{\rm rot}(F,I)\le r\}$ with $0\le r\le\pi$. Once the query and nominal setting are announced, the report may vary within the closed angular cap of radius $\eta$ centered at $F_aR_i^{(a)}v$. The timing offset can be chosen jointly with the report. Draw the fresh shift sign, zero ordinate and encoding coins after both choices. Write $p_a=\angle(n,F_aR_i^{(a)}v)$ for a candidate polar angle. On the full power-weighted spectrum, for sufficiently small positive shift scale $b$ at fixed nominal-setting bound $M>0$ and exponent $\sigma>1$, the two worlds can produce identical transcript laws against every adaptive controller exactly when $\eta$ is at least the following threshold.

$$
\rho_{\mathcal Q}(r)=\frac12\min_{F_0,F_1\in\mathcal F_r}
                    \max_{(i,v,n)\in\mathcal Q}|p_0-p_1|.
$$

The possible report angles about the analyzer are exactly $J_\eta(p)=[\max(0,p-\eta),\min(\pi,p+\eta)]$. The spherical triangle inequality gives containment. Motion on a meridian through the center attains every angle in the interval. Let $I_\eta(p)=\cos J_\eta(p)$ be the signed scalar interval and define

$$
g_\eta=\min_{F_0,F_1\in\mathcal F_r}\max_{\mathcal Q}
    \operatorname{dist}\bigl(I_\eta(p_0),I_\eta(p_1)\bigr),
$$

where intersecting intervals have distance zero. Compactness gives both minima. Two polar intervals intersect exactly when $|p_0-p_1|\le 2\eta$, so $g_\eta=0$ exactly when $\eta\ge\rho_{\mathcal Q}(r)$. Fix a minimizing pair of frames in that case and choose a common polar angle at each query. Both worlds realize it on their respective meridians and use the same offset. The scalar projections agree, so the measurement laws conditioned on shift sign and ordinate also agree. Induction over the queries establishes equality of transcript laws even for adaptive choices. The construction includes equality at the threshold.

For $g_\eta>0$ on the full power-weighted spectrum and sufficiently small $b>0$, the optimal deterministic call budget at worst-case error $0<\alpha\le1/8$ is of order $\log(1/\alpha)/(b^2T_*g_\eta^2)$. Fix the query count, spectral exponent $\sigma>1$ and nominal-setting bound $M>0$. The finite-height upper bound uses the cutoff condition at precision $\varepsilon=g_\eta/16$. On repeated calls to one query, the scalar $y$ may vary within its true interval and depend on the offset. The odd and reference scores have conditional means $yD(t)$ and $\widetilde D(t)$, where $D(t)>0$ and the reference approximates $D(t)$ uniformly. After conditioning on the past and averaging over the current choices, the predictable sum ratio with the exact $D(t)$ denominator is a positively weighted average of scalars in the interval. Both score means are $O(bsT)$. Since $s^2T\le1/4$ and $b\le s/8$, variability in the current choices contributes at most $O(s^2T)$ to the variance. The same block medians give an estimate within $\varepsilon$ of the interval at the required confidence. Each call retains the measurement sign and one encoded ordinate bit, with the shift sign and shared coding coins known to the controller. Do this for every query and test whether one frame in a candidate world makes every estimate fit its interval to precision $\varepsilon$. The true world fits on the simultaneous success event. If both worlds fit, the two frames have interval gaps at most $2\varepsilon$ at every query, contradicting the definition of $g_\eta$. A finite frame net also suffices. A frame shift of at most $\varepsilon$ moves each scalar interval endpoint by at most $\varepsilon$, so a fitting tolerance of $2\varepsilon$ still separates the worlds. [Scalar calibration](#ou-zeta-transport-power-weighted-calibration)

For the lower bound take a pair attaining $g_\eta$. At each query choose the closest two points in the scalar intervals and realize them by report directions. With independent uniform offsets, the per-call conditional relative entropy under full ordinate observation is at most $C g_\eta^2 b^2T_*$. The adaptive chain rule and the binary decision bound give the matching lower order. Write $\rho=\rho_{\mathcal Q}(r)$. For $0\le\eta<\rho$, one has $2\sin\rho\,\sin(\rho-\eta)\le g_\eta\le2(\rho-\eta)$. The upper bound uses a minimizing pair of frames for $\rho$ and the Lipschitz bound for cosine. For any frame pair, choose a query with $|p_1-p_0|\ge2\rho$ and order its two angles as $p_-\le p_+$. The facing interval endpoints are unclipped and their scalar gap is $2\sin((p_-+p_+)/2)\sin((p_+-p_-)/2-\eta)$. The polar midpoint is at least $\rho$ from either pole, giving the lower bound.

The role of finite truncation is visible when only one distinct positive ordinate $\gamma$ is retained. Take a known frame and a single query with center angles $0,\pi/2$, so $\rho=\pi/4$. Let $d=\cos(b\gamma)\in(0,1)$, $\eta=\arctan d$, and take the projections $y_0=\cos\eta$ and $y_1=\sin\eta=d y_0$. At $v=s\gamma$, choose the means $\mathbb E e^{i(s+\beta)\gamma}$ to be $d e^{iv}$ and $d\cos v+i\sin v$, respectively. Both points are in the convex hull of the arc $e^{i[v-b\gamma,v+b\gamma]}$ when $0<b\gamma<\pi/2$. Indeed they are in the unit disk, with real part at least $d$ after rotation by $e^{-iv}$. Allowed random offsets therefore realize both means. Their real parts agree and their imaginary parts agree after multiplication by the respective $y_0,y_1$. The sign laws coincide under either shift sign. This example has $g_\eta>0$ and remains indistinguishable under that narrow truncation.

#### The minimum number of fixed coordinate readings {#ou-zeta-transport-six-signed-entries}

From $q=1$, the first strictly guarded step gives only $\{\pm j,\pm k\}$ and at most two such steps reach all six oriented coordinate axes. The readout design assumes that the relevant input and analyzer pairs are independently selectable and repeatable at each label while the common frame stays fixed. Reversing the input or analyzer negates the projection and preserves the absolute polar gap. The signed coordinate queries therefore give the entries of the effective rotation $A=F_aR_i^{(a)}$. [Native-axis reachability](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)

A fixed set of entries determines every rotation in $SO(3)$ exactly when it contains two whole rows or two whole columns. The cross product of two complete orthogonal rows or columns determines the third. If two unread entries lie in distinct rows and columns, choose a signed permutation rotation supported on both cells. Flipping their two signs preserves determinant one and leaves all measured entries equal. If there is no such pair, the unread entries all lie on a single row or column. Indeed two unread entries in the same row force every other unread entry into that row, since their columns differ. If no two unread entries share a row, choose one of them and every other unread entry must share its column. Thus six fixed readings are necessary, and the six-reading designs that attain the minimum consist of two whole rows or columns.

With only first-step directions available at both input and analyzer, the exact readout is the $j,k$ block $B$. Set $J=\operatorname{diag}(-1,1,1)$. A rotation $A$ has the same block as exactly the members of $\{A,JAJ\}$, with coincidence allowed. The missing $i$ coordinates of the two measured columns form a row $w$, with $w^{\mathsf T}w=I_2-B^{\mathsf T}B$ by column orthogonality. This outer product determines $w$ up to sign. The cross product then fixes the third column. Conjugation by $J$ gives the other sign. For example, the rational unit quaternions $(3\pm4j)/5$ induce rotations with the same $B=\operatorname{diag}(1,-7/25)$ and $i,k$ off-diagonal readings differing by $48/25$. Access to the third coordinate axis on either side removes this ambiguity.

Put $\delta_r=\min_{F_0,F_1\in\mathcal F_r}\max_i d_{\rm rot}(F_0R_i^{(0)},F_1R_i^{(1)})$. If two whole rows or columns are read on every label, some center coordinate differs by at least $2\sin(\delta_r/2)/\sqrt6$. Apply the earlier two-column norm inequality to the label of greatest rotation discrepancy, transposing both rotations for the row design. Angular error $\eta$ moves each scalar by at most $\eta$, so

$$
\left(\frac{2\sin(\delta_r/2)}{\sqrt6}-2\eta\right)_+
\le g_\eta\le 2\sin(\delta_r/2).
$$

This bound is uniform as the transports approach each other. For $\eta\le\sin(\delta_r/2)/(2\sqrt6)$, the scalar gap has order $\delta_r$. Hence the call exponents for the orthogonal fold and complementary connections below persist with call-dependent report and timing errors whenever the angular error stays below this fixed fraction of transport separation.

### Direct arcs, orthogonal folds and complementary connections {#ou-zeta-transport-orthogonal-comparisons}

`MODEL / ARGUED` Compare a direct arc and a two-leg orthogonal fold at their common endpoint on the round $S^3$, with the original logarithmic clock. Let $h$ be the leg length and $\lambda$ the connection parameter. At fixed $L\ge1$, $|\lambda|\le L$, and small $h$, the relative angle is $2|\lambda(1-\lambda)|h^2(1+O_L(h^2))$. Read the transport rotations with the preceding Hopf spectral law. To test $\lambda\in\{0,1\}$ against $|\lambda(1-\lambda)|\ge\eta$ for small $0<\eta$, the optimal budgets are of order $\log(1/\alpha)/(\eta^2h^4 b^2T_*)$ for an unknown common frame and $\log(1/\alpha)/(\eta^2h^2 b^2T_*)$ for a known frame. [Direct and orthogonal transport angle](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-one-right-route-flatness)

For an unknown frame, estimate the relative rotation to precision $c_L\eta h^2$ to separate the identity from the alternative. Set $\lambda_\eta=(1-\sqrt{1+4\eta})/2$, for which $|\lambda_\eta(1-\lambda_\eta)|=\eta$. The two-label comparison at $0,\lambda_\eta$ gives the lower order. For a known frame use input $i$ and analyzer $Fk$ on the direct arc. The scalar is $\sin(2\lambda c)$ for direct arc length $c\asymp h$. Its derivative on $[-L,L]$ is at least $c$ for small $h$. Under the alternative, $\lambda$ differs from both $0$ and $1$ by at least $\eta/(L+1)$. This single coordinate gives separation of order $\eta h$. For the pair $0,\lambda_\eta$, the route rotations differ by $O(\eta h)$ since each leg rotor has form $e^{-\lambda h_\ell p_\ell}$ and the metric triangle inequality sums the changes along the legs. The information bound gives the known-frame lower order.

#### The fold threshold on first-step signed axes {#ou-zeta-transport-first-step-fold}

`MODEL / ARGUED` Use the direct arc and plus fold as the two labels, with input directions and analyzers restricted to the signed $j,k$ axes reachable in the first strictly guarded step. All four axis pairs at each label can be chosen independently and used repeatedly. The input basis is known, and each world has one arbitrary but fixed common left frame. The paths and their transports are inputs to this experiment. Compare the flat connections $\lambda\in\{0,1\}$ with one fixed $0<\lambda<1$. The two paths have the same endpoint and logarithmic clock. The angular ambiguity threshold and scalar gap are

$$
\rho=\frac a2+O_\lambda(h^4),\qquad
g_\eta=\frac{(a-2\eta)_+}{\sqrt2}+O_{\lambda,C}(h^4),
\qquad
a=\frac{\sin(\lambda h)\sin((1-\lambda)h)}{\cos(c/2)}
      \sin(\lambda c)
 =\sqrt2\,\lambda^2(1-\lambda)h^3+O_\lambda(h^5).
$$

Here $c$ is the direct arc length with $\cos c=\cos^2h$, and $a$ is the magnitude of the omitted $i$ component of the unit-quaternion lift of the relative rotation. The scalar expansion holds uniformly for $0\le\eta\le C a$ at each fixed $C$. For fixed $0<\epsilon_0<1/2$ and $0\le\eta\le(1/2-\epsilon_0)a$, the optimal deterministic call budget on the full power-weighted spectrum is of order $\log(1/\alpha)/(b^2T_*h^6)$ for sufficiently small $h$. At finite height use the preceding sufficient cutoff at scalar precision $g_\eta/16$. [Gap and call budget for finite signed queries](#ou-zeta-transport-finite-signed-queries) · [First-step axis reachability](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)

Let $P$ select rows $j,k$, and let $S=\operatorname{diag}(1,-1,-1)$ be the half-turn about the omitted axis. The $j,k$ block of $A$ determines the possibilities $A$ and $SAS$, where the second choice reverses the omitted components of the two measured columns. For relative rotations $U_0,U_1$, the two sets of effective rotations are $A,AU_0$ and $B,BU_1$, with $A,B$ independently arbitrary in $SO(3)$. Choosing whether to conjugate at each label gives four conditions for equal readings.

$$
U_1=U_0,\qquad U_1=SU_0S,\qquad
\operatorname{tr}(U_1SU_0^{-1})=-1,\qquad
\operatorname{tr}(U_0U_1^{-1}S)=-1.
$$

Conjugating only at the second label gives $B=A$ and $A^{-1}SA=U_1SU_0^{-1}$. Conjugating only at the first gives $B=SAS$ and $A^{-1}SA=U_0U_1^{-1}S$. A proper rotation is conjugate to $S$ exactly when its trace is $-1$. For the flat world $U_0=I$, the union of the four conditions is $a=0$. Indeed, trace $-1$ is equivalent to a zero real part of the unit-quaternion lift, and $i$ is a lift of $S$.

**Relative rotation and finite-scale bounds.** In the plus-fold convention, $M=e^{jc/2}$ and $U_+=Me^{i\beta}$. Normalize the imaginary parts of $Me^{i\beta}$ and $e^{-i\beta}M$ to obtain the leg directions $p,v$. The component of their sum perpendicular to $j$ points along $-k$, so the perpendicular component of $p\times v$ points along $+k$. The fold rotor $T_\lambda$ has perpendicular component $dk$, where $d=\sin(\lambda h)\sin((1-\lambda)h)/\cos(c/2)$. The $i$ component of the relative lift $e^{\lambda cj}T_\lambda$ is $d\sin(\lambda c)$, which is positive for the interior connection under consideration. [Transport on the mirrored paths](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs) · [Equal clock and flat connections](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-one-right-route-flatness)

For any alternative relative rotation $U=U_1$, put $W=(U-I)P^{\mathsf T}$. If $U$ has principal angle $\theta$ and unit axis $u$, then $(U-I)^{\mathsf T}(U-I)=4\sin^2(\theta/2)(I-uu^{\mathsf T})$. Its restriction to the two measured columns gives $2a$ as the smaller singular value of $W$, with the same conclusion at the identity. Omitting the leading left singular direction attains $\min_B\|PBW\|_{\mathrm F}=2a$. The two alternative blocks differ by $PBW$, and the maximum entry magnitude of a $2\times2$ matrix is at least half its Frobenius norm. The maximum entry gap on either label against the flat block is therefore at least $\|PBW\|_{\mathrm F}/4$. Taking this minimizing $B$ and setting $A=B$ gives the upper bound. Thus $a/2\le g_0\le2a$ and $g_\eta\ge(g_0-2\eta)_+$. The Lipschitz bound for cosine gives $\rho\ge a/4$. Deleting the lift's $i$ component and normalizing gives an ambiguous rotation at distance $2\arcsin a$ from $U$. Using its ambiguous frames moves the polar angles on the second label by at most $2\arcsin a$, giving $\rho\le\arcsin a$. At $a=1$ the general bound $\rho\le\pi/2$ gives the same upper bound.

Write the relative lift of the plus fold as $w+a i+y j+z k$. From $c=\sqrt2h+O(h^3)$, $p_j=v_j=1/\sqrt2+O(h^2)$ and $(p\times v)_j=O(h)$, the $j$ component of the fold lift is $-\sqrt2\lambda h+O_\lambda(h^3)$. The inverse direct lift cancels its linear term, giving $y=O_\lambda(h^3)$. Also $z=\lambda(1-\lambda)h^2+O_\lambda(h^4)$ and $w=1+O_\lambda(h^4)$. Quaternion conjugation gives

$$
(U-I)j=-2z i+2a k+O_\lambda(h^4),\qquad
(U-I)k=2y i-2a j+O_\lambda(h^4).
$$

Take $B$ to be rotation about $i$ through $\pi/4$ and $A=BU^{1/2}$, with the square root on the short arc. Since $PBi=0$ and $U^{1/2}-I=(U-I)/2+O_\lambda(h^4)$, the absolute entry differences on both labels are $a/\sqrt2+O_\lambda(h^4)$. The center entries have magnitudes $1/\sqrt2+O_\lambda(h^3)$, so the corresponding polar-angle gaps are $a+O_\lambda(h^4)$. Each facing scalar endpoint moves by $\eta/\sqrt2+O_{\lambda,C}(h^4)$. These estimates give the two upper bounds.

Choose frames minimizing $g_\eta$. The upper bound and $\eta=O(a)$ make every scalar center gap at most $g_\eta+2\eta=O_{\lambda,C}(a)$. Thus $PB(U-I)j=O_{\lambda,C}(a)$, so $PBi=O_{\lambda,C}(h)$ because $z$ has order $h^2$. Orthogonality gives $\|PBj\|_2,\|PBk\|_2=1+O_{\lambda,C}(h^2)$, and consequently $\|PB(U-I)k\|_2=2a+O_{\lambda,C}(h^4)$.

Each projection $X=PBk,PBUk,PAk$ has squared norm $1+O_{\lambda,C}(h^2)$, since the latter two differ from the first by $O_{\lambda,C}(a)$. For its two polar angles $p_n$ this gives $\sum_{n=j,k}\sin^2 p_n=2-\|X\|_2^2$. Taylor expansion of cosine bounds the Euclidean movement from the center to any pair of reports by $\eta(1+O_{\lambda,C}(h^2))+O(\eta^2)$, including intervals clipped at a pole. The two alternative intervals at each coordinate are both within gap $g_\eta$ of the same flat interval. Connecting the two alternative centers through the flat center incurs four movements between a center and an interval point and two interval gaps. Thus

$$
2a\le 2\sqrt2\,g_\eta+4\eta+O_{\lambda,C}(h^4).
$$

This bounds the scalar gap from below. At $\eta=\rho$ one has $g_\rho=0$ and the angular upper bound gives $\rho=O_\lambda(a)$, so the same inequality gives the angular lower bound. For fixed $\kappa>0$ and $3<\nu<4$, taking $\eta=a/2-\kappa h^\nu$ gives $g_\eta\sim\sqrt2\kappa h^\nu$ and a geometric factor $h^{-2\nu}$ in the full-spectrum budget. The exact ambiguity boundary is $\eta\ge\rho$.

#### A connection range that approaches flatness {#ou-zeta-transport-first-step-uniform}

The first-step comparison holds uniformly for $0<\lambda<1$ as the alternative approaches either flat connection. With the same $a$ as above, for any fixed $C$ and $0\le\eta\le Ca$,

$$
\rho=\frac a2+O(ah),\qquad
g_\eta=\frac{(a-2\eta)_+}{\sqrt2}+O_C(ah),\qquad
a=\sqrt2\,\lambda^2(1-\lambda)h^3(1+O(h^2)).
$$

The sine product gives the uniform expansion of $a$, and $z=a\cot(\lambda c)=\lambda(1-\lambda)h^2(1+O(h^2))$. To bound $y$, write $\ell=\lambda h$, $s=\lambda c$, $D_0=p_j=v_j=1/\sqrt2+O(h^2)$ and $E_0=(p\times v)_j=O(h)$. Multiplying the two leg rotors and the inverse direct rotor gives

$$
y=\sin s\cos^2\ell-\cos s(2D_0\sin\ell\cos\ell+E_0\sin^2\ell).
$$

Taylor expansion in $h$ to linear order gives $\lambda(c-2D_0 h)$ plus a remainder of order $h^3$ in $C^2([0,1])$ with respect to $\lambda$. In particular, $\sup_\lambda|y''(\lambda)|=O(h^3)$. At both flat endpoints the relative lift is $1$ for small $h$, by continuity and its uniform proximity to $1$. The interpolation bound with $y(0)=y(1)=0$ gives $|y|\le\lambda(1-\lambda)\sup|y''|/2$.

Now $z^2=O(ah)$ and $w=1+O(z^2)$. The two measured column increments have the preceding linear forms with remainder $O(ah)$, as does the linear approximation of the short square root. The same balanced frame gives the upper bounds with this remainder since the retained entries stay away from the poles. At frames minimizing $g_\eta$, the center gaps are $O_C(a)$. The $j$ column forces $PBi=O_C(a/z)=O_C(\lambda h)$, so $yPBi=O_C(ah)$ and the $k$ column has measured difference $2a+O_C(ah)$ in Euclidean norm. The three $k$ projections have squared norms $1+O_C(h^2)$ by orthogonality and their mutual $O_C(a)$ differences. Their cosine report intervals therefore give $2a\le 2\sqrt2\, g_\eta+4\eta+O_C(ah)$ by the same four movements and two gaps. Applying the inequality at $\eta=\rho$ proves the angular lower bound.

For the composite alternative $\lambda\in[\delta,1-\delta]$, $0<\delta\le1/2$, the minimum of $a$ is $a_\delta$. The two-sine factor is symmetric and increasing up to $1/2$, and $\sin(\lambda c)$ is increasing throughout. For $\eta\le Ca_\delta$, the scalar lower bound is the infimum of $(a-2\eta)_+/\sqrt2-O_C(ah)$ over $a\ge a_\delta$. If $a_\delta>2\eta$, this bound is increasing in $a$ for small $h$. For $a_\delta\le2\eta$ the asserted leading lower bound follows from nonnegativity of the gap. Taking $\lambda=\delta$ gives the upper bound. The composite angular threshold and scalar gap thus have the displayed expansions with $a_\delta$ in place of $a$.

For any fixed fraction below $a_\delta/2$, the optimal full-spectrum budget is of order

$$
\frac{\log(1/\alpha)}{b^2T_*\,\delta^4(1-\delta)^2h^6}.
$$

This holds also for $\delta$ depending on $h$. The upper bound fits the finite set of measured coordinate intervals over all frames and parameters in the composite alternative. The lower bound uses the single parameter $\delta$. Use the same finite-height condition at the composite gap divided by $16$. On the entire open interval $(0,1)$, $g_0$ approaches zero at the flat endpoints, so the uniform budget is infinite at every fixed error level below $1/2$.

##### The critical offset at the central connection {#ou-zeta-transport-first-step-central}

At $\lambda=1/2$, the same signed-axis experiment distinguishes flat transport even at the critical fifth-order offset. Put $t=\sin(c/2)=\sin h/\sqrt2$, $d=\cos(c/2)$, $D=\sin^2(h/2)/d$, $a=Dt$, and $\eta_0=a/2-at^2$. Then

$$
\rho=\eta_0+\frac{a^2}{2}+o(h^6),\qquad
g_\eta=\frac{(a-2\eta-2at^2+a^2)_+}{\sqrt2}+o(h^6)
\quad\text{for }\eta=\eta_0+O(h^6).
$$

For the tolerance $\eta=a/2-\kappa h^5$, the critical constant is $\kappa_*=1/(8\sqrt2)$, since $at^2=\kappa_*h^5+O(h^7)$. At $\kappa=\kappa_*$ the residual gap is $g_\eta\sim a^2/\sqrt2\sim h^6/(32\sqrt2)$. This gives geometric factor $h^{-12}$ in the optimal full-spectrum budget. For fixed $\kappa>\kappa_*$ the gap is asymptotic to $\sqrt2(\kappa-\kappa_*)h^5$, giving factor $h^{-10}$. For $\kappa<\kappa_*$ the two worlds admit identical records for small $h$. At a finite height, use the preceding sufficient cutoff at precision $g_\eta/16$ whenever the gap is positive.

Write $v_0=ti+dk$. The relative lift is $w+Dv_0$, where $w=\sqrt{1-D^2}$. Indeed, the plus rotor has real part $r=\cos^2(h/2)$, transverse part $Dk$, and $j$ component $v$ with $dv=-t[\cos h+\sin^2(h/2)]=-tr$ by the leg product. Multiplying by the inverse direct lift $d+tj$ cancels that $j$ component.

Let $R$ be the short square root of the alternative relative rotation. Write the two effective alternative frames as $C R^{-1},C R$ and the common flat frame as $A$. Put $b_0=PCi$, $m=PCj$, $\ell=PCk$, $Y=db_0-t\ell$, $x=(Cj)_i$, $y=(Ck)_i$, $J=PAj$, and $K=PAk$. The alternative projections are

$$
wm\pm DY\quad\text{at input }j,\qquad
\ell+t(1-w)Y\pm am\quad\text{at input }k.
$$

Changing the order of the two signs within a column leaves the comparison with its common flat center unchanged. Denote the average alternative column by $M_j$ or $M_k$.

**An upper bound from a tilted frame.** Take $e=(j+k)/\sqrt2$, $f=(k-j)/\sqrt2$, and $\phi=2\arcsin(t)-D/2-2h^3$. Use $Ci=\cos\phi\,i+\sin\phi\,f$, $Cj=e$, $Ck=-\sin\phi\,i+\cos\phi\,f$. Then $Y=\sin(\phi-\arcsin t)f$ and $M_k=L f$, where $L=\cos\phi+t(1-w)\sin(\phi-\arcsin t)$. Set $J=e$. To define $K=L'f$, take $L'/\sqrt2$ to be the cosine of the midpoint of the angles with cosines $(L+a)/\sqrt2$ and $(L-a)/\sqrt2$. The other coordinate has the reflected angles and the same midpoint construction. Since $L'=L+O(a^2)$ and $1-L$ has order $h^2$, one obtains a proper flat frame by taking its $j$ column to be $e$ and its $k$ column with projection $L'f$ and omitted component of magnitude $\sqrt{1-(L')^2}$.

The largest $j$ polar difference from its flat center is at most $1-w+D\sin(\phi-\arcsin t)+O(a^2)=a-2Dh^3+O(h^6)$. The largest $k$ difference is half the difference between the two alternative angles, namely $a/\sqrt{2-L^2}+O(a^3)=a-2at^2+a^2+O(h^7)$ because $\sin^2\phi=4t^2-2tD+O(h^4)$. The $j$ difference is smaller by order $h^5$, since $2Dh^3/h^5\to1/2$ and $2at^2/h^5\to1/(4\sqrt2)$. This proves the angular upper bound. In the sixth-order window the $j$ intervals overlap. The positive part of the $k$ angle difference minus $2\eta$ gives the scalar upper bound after multiplication by the cosine slope $1/\sqrt2+O(h^2)$.

**Localization of minimizing frames.** For $\eta=a/2+O(h^5)$ the same frame bounds $g_\eta$ above by $(a-2\eta-2at^2)_+/\sqrt2+O(h^6)$. The maximal angular difference is still on $k$, and both columns convert angular gaps to scalar ones with slopes $1/\sqrt2+O(h^2)$. At minimizing frames the scalar center discrepancies are $O(a)$, and the first-column argument gives $PCi=O(h)$ since $C=B R$ and $R-I=O(h^2)$. The three scalar centers of each column are within $O(a)$ of its $M_j$ or $M_k$. The norm of the two polar sines is $\sqrt{2-\|M\|^2}+O(a)$, since the center projections and their means have norms at most one. Thus the two alternative centers in a column have difference in norm at most

$$
4\eta\sqrt{2-\|M\|^2}+2\sqrt2\,g_\eta+O(a^2).
$$

For $j$ this bounds $2D\|Y\|$, giving $\|Y\|\le t+O(h^3)$ and $\|b_0\|\le2t+O(h^3)$. For $k$ it bounds $2a\sqrt{1-x^2}$, with $M_k=\ell+O(h^6)$ and $x^2+y^2=\|b_0\|^2$. Expanding gives

$$
\sqrt2\,g_\eta\ge a-2\eta-\frac a2\|b_0\|^2-O(h^6).
$$

Using $\|b_0\|\le2t+O(h^3)$ and $g_\eta\ge0$ gives the matching fifth-order scalar estimate. In particular, for $\eta=\eta_0-L_0 h^6$ and sufficiently large fixed $L_0$, the gap is positive. The angular upper bound already gives $\rho\le\eta_0+O(h^6)$, so $\rho=\eta_0+O(h^6)$.

**Lower bound in the sixth-order window.** Now let $\eta=\eta_0+O(h^6)$. The upper bound gives $g_\eta=O(h^6)$, so the last inequality forces $\|b_0\|^2\ge4t^2-O(h^3)$. Combining this with $\|db_0-t\ell\|\le t+O(h^3)$ and $\|\ell\|=1+O(h^2)$ gives $b_0/(2t)=\ell+o(1)$ by expanding the squared norm. Orthogonality then gives $x=o(h)$ and $y^2\sim4t^2$.

Even near a pole, the inverse cosine bound puts each alternative polar angle within $2\eta+O(\sqrt{g_\eta})=O(a)$ of the flat angle. The two alternative $k$ directions are within $O(a)$ in angle of $Ck$, since the square-root rotation has sine $D$ and its axis has cross product with $k$ of norm $t$. The sine is 1-Lipschitz in angle, so the sines of the flat and alternative polar angles each differ from $\sqrt{1-\ell_n^2}$ by $O(a)$, including at the poles. Each movement within its clipped report interval has absolute scalar displacement at most $\eta$ times the sine at its center plus $O(\eta^2)$ by Taylor's formula for cosine. Thus the two movements total at most $2\eta\sqrt{1-\ell_n^2}+O(\eta a+\eta^2)=2\eta\sqrt{1-\ell_n^2}+O(h^6)$ on coordinate $n$. Taking the larger center difference over the two signs gives

$$
a|m_n|+|K_n-\ell_n|\le 2\eta\sqrt{1-\ell_n^2}+O(h^6).
$$

Squaring after dropping the second term, with $1-\ell_n^2=m_n^2+(b_0)_n^2$, gives $(b_0)_n^2\ge4t^2m_n^2-O(h^3)$. As $b_0/(2t)=\ell+o(1)$, both $\ell_n^2\ge m_n^2-o(1)$. Their squared norms and both row sums $m_n^2+\ell_n^2$ tend to one, so each absolute entry tends to $1/\sqrt2$. In this regime the preceding coordinate inequality gives $K-\ell=O(h^5)$ because $\sqrt{1-\ell_n^2}=|m_n|+O(h^2)$.

Put $E=J-wm$. The corresponding $j$ inequality is $D|Y_n|+|E_n|\le2\eta\sqrt{1-m_n^2}+O(h^6)$. Take its dot product with the vector of weights $|Y_n|/\|Y\|$. The weighted sine sum is at most $\sqrt{2-\|m\|^2}=\sqrt{1+x^2}$ by Cauchy–Schwarz. Since $2\eta=a+O(h^5)$ and $x=O(h)$, the weighted right side is at most $a+O(h^5)$. On the left, $D\|Y\|\ge D(t-O(h^2))=a-O(h^4)$. Both weights tend to $1/\sqrt2$, so $E=O(h^4)$. The flat Gram determinant $(1-\|J\|^2)(1-\|K\|^2)-(J\cdot K)^2$ vanishes because the omitted row has rank at most one. At $(wm,\ell)$ the expression is $D^2y^2$. Expanding about that pair, with $m\cdot\ell=-xy=o(h^2)$ and $K-\ell=O(h^5)$, gives $0=D^2y^2-2w(m\cdot E)y^2+o(h^6)$. Indeed the change in the second diagonal factor is $O(h^5)$, multiplied by the first factor $O(h^2)$. The change in the cross term before squaring is $O(h^4)$, multiplied by $m\cdot\ell=o(h^2)$, and the correction $\|E\|^2y^2$ is smaller still. Hence $m\cdot E=D^2/2+o(h^4)$. Since the weights approach the coordinate magnitudes of $m$, the weighted contribution of $|E_n|$ is at least $D^2/2+o(h^4)$. It follows that $\|Y\|\le t-D/2+o(h^2)$ and $\|b_0\|^2\le4t^2-2tD+o(h^3)$.

Finally add the two signed facing inequalities in the $k$ column and divide by two so its flat center cancels. The averaged alternative polar sine differs from $\sqrt{1-\ell_n^2}$ by $O(h^6)$, using the two opposite order-$a$ deviations and their order-$h^6$ midpoint shift. The flat sine differs by $O(h^5)$. These differences multiply $\sin\eta$, so $a|m_n|\le g_\eta+2\eta\sqrt{1-\ell_n^2}+o(h^6)$. Taking norms and expanding yields $\sqrt2\,g_\eta\ge a-2\eta-a\|b_0\|^2/2+o(h^6)\ge a-2\eta-2at^2+a^2+o(h^6)$. Nonnegativity gives the positive part. The fifth-order localization permits $\eta=\rho$ in this inequality, proving the matching angular lower bound.

#### Signed readouts from the native integer square {#ou-zeta-transport-native-square-fold}

`MODEL / ARGUED` The native row and column swaps give a shrinking right fold whose route endpoints and two signed readout settings have exact gate realizations. In the same two-route model with an unknown fixed common left frame per world, compare flat transport with Levi-Civita transport. If $h$ is the common leg length and $a=\sin(\Phi/2)$, where $\Phi$ is the Levi-Civita relative angle, then

$$
\rho=\frac{a}{2\sqrt3}+O(ah),\qquad
g_\eta=\left(\frac a2-\sqrt3\,\eta\right)_++O_{C_0}(ah)
\quad(0\le\eta\le C_0a),\qquad a\sim h^2/4.
$$

For error below any fixed fraction of $a/(2\sqrt3)$, the optimal full-spectrum call order is $\log(1/\alpha)/(b^2T_*h^4)$ under the inherited spectral and timing assumptions. At finite height use the sufficient cutoff at scalar precision $g_\eta/16$. Exact ambiguity begins at the true radius $\rho$.

Use the square with $x=n+1$, $y=n$, $n\ge1$, $M=x^2+y^2$, and $q=(x^2,xy,xy,y^2)/M$. Write $C_{\rm s}$ for the column swap and $R_{\rm s}$ for the row swap. From $P_0=C_{\rm s}q$ to $R_{\rm s}q$, compare the direct endpoint word $R_{\rm s}C_{\rm s}$ with the two legs through $q$, using words $C_{\rm s}$ and $R_{\rm s}$ in that order. Each recorded leg is the short arc of a complete endpoint word. The two leg overlaps are $1-1/M=\cos h$ and the direct overlap is $\cos^2h$, so the logarithmic clocks agree. The square also specifies the individual gate words and their separately charged instruction times. [Native integer square and instruction clocks](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-integer-square-observers)

At $q=e^{i\theta}e^{j\theta}$ with $2\theta=\pi/2-h$, the outgoing column and row body axes are $p=i\sin h+k\cos h$ and $j$. Their normal $N=j\times p=i\cos h-k\sin h$ gives a constant ambient unit normal $qN$ along the triangle. Its body coordinate at $P_0=q e^{hp}$ is $e^{-hp}N=\cos h\,N-\sin h\,j$. The normal is parallel along each arc, and the rotation around it from the two transports has magnitude $\Phi=2\arctan(\tan^2(h/2))$ by spherical excess. Thus the relative rotation $U$ at the starting point has unit axis $i+O(h)$ up to sign, and half-angle sine $a\sim h^2/4$. [Right-triangle transport angle](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)

To obtain readout settings, prepare fresh copies of the same calibrated launch spinor $P_0$. For each copy use one gate with left and right trigram sign triples $(-++,+--)$ or $(+++,++-)$. If the gate is $G$, its body axis is the Hopf image of $\bar P_0G(P_0)$. At the limit $P_*=(1+i+j+k)/2$ the two axes are $j,k$. This follows by conjugating the left factors of the addresses $(++-,+--)$ and $(+++,++-)$ at seed $1$ by $P_*$, leaving the right factors fixed. At the actual $P_0$, multiplication gives overlap $1/2+xy(x+y)/M^2$ for both gates, strictly between zero and one since $xy\le M/2$ and $x+y<M$. As $P_0=P_*+O(h)$, the resulting axes $v_j,v_k$ differ from $j,k$ by $O(h)$. Use those two oriented axes for both input and analyzer in the calibrated nominal frames, with independently selectable and repeatable pairs at each route label. [Guarded settings at seed \(1\)](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)

For the minimax calculation write the flat effective rotations as $A,A$ and the alternative rotations as $B U^{-1/2},B U^{1/2}$, where $A,B$ range independently over $SO(3)$ and $U^{1/2}$ is the short square root. The two flat transports agree, and the common left frame in each world permits this reparametrization. Let $P$ select coordinates $j,k$, and let $V$ have columns $v_j,v_k$. Put $L=PBP^{\mathsf T}$ and let $J$ denote rotation by $\pi/2$ in the $j,k$ plane. The alternative blocks $X_\pm=V^{\mathsf T}B U^{\pm1/2}V$ satisfy

$$
X_\pm=V^{\mathsf T}BV\ \pm aLJ+O(ah),
\qquad
\|X_+-X_-\|_{\rm F}=2a\|L\|_{\rm F}+O(ah).
$$

Here $U^{\pm1/2}=I\pm a[i]_\times+O(ah)$ with the sign of the axis chosen consistently, $[i]_\times z=i\times z$, and $V=P^{\mathsf T}+O(h)$. Reversing the axis interchanges the signs. The block of two rows and two columns always satisfies $1\le\|L\|_{\rm F}^2=1+B_{ii}^2\le2$.

For the upper bounds choose $A=B$ with all four entries of $L$ equal to $1/2$. Such a rotation fixes $(j+k)/\sqrt2$ and sends $(k-j)/\sqrt2$ to $i$. Each center scalar difference has magnitude $a/2+O(ah)$. The centers are $1/2+O(h)$, so each polar difference is $a/\sqrt3+O(ah)$ and each facing endpoint moves by $(\sqrt3/2)\eta+O_{C_0}(ah)$. These give the stated upper bounds.

At frames minimizing $g_\eta$, each center discrepancy is $O_{C_0}(a)$ by the upper bound and the fact that each interval point lies within $\eta$ of its scalar center. Thus all three center blocks are $L+O_{C_0}(h)$ entrywise. Each block $Z$ has vector of polar sines of Euclidean norm $\sqrt{4-\|Z\|_{\rm F}^2}=\sqrt{4-\|L\|_{\rm F}^2}+O_{C_0}(h)$. For all four coordinates together, any move from this center block to a block of reports costs at most $\eta$ times that norm plus $O(\eta^2)$, by Taylor expansion of cosine in angle, including clipped intervals. Connect the two alternative centers through the shared flat center by choosing closest interval points on each label. There are four center-to-report moves and two interval gaps, each gap of Frobenius norm at most $2g_\eta$. Therefore

$$
2a\|L\|_{\rm F}\le4\eta\sqrt{4-\|L\|_{\rm F}^2}+4g_\eta+O_{C_0}(ah).
$$

Using $\|L\|_{\rm F}\ge1$ and $g_\eta\ge0$ gives the matching scalar lower bound. The angular upper bound allows $\eta=\rho=O(a)$, where $g_\rho=0$, so the same inequality gives the angular lower bound. Since $h^2\sim2/M$ on these primitive integer preparations, the geometric call factor is also of order $M^2$.

#### One-step gate choices resolve the blind Cayley bend {#ou-zeta-transport-native-cayley-bend}

`MODEL / ARGUED` In the calibrated two-route experiment, ideal $j,k$ settings cannot distinguish the Cayley square's $j$-first bend from the diagonal. Actual one-step settings recover the distinction. Let $t=n/m\to0$ for coprime integers $m>n>0$, and put $h=2\arctan t$. Use $(++-,+--)$ for the setting tending to $j$ and either $(+++,++-)$ or $(+--,++-)$ for the setting tending to $k$. The angular thresholds are $h^4/8+O(h^5)$ and $h^3/4+O(h^4)$, respectively. At errors below any fixed fraction of the respective threshold, the full-spectrum geometric call factors are $h^{-8}$ and $h^{-6}$. Both routes use complete-word endpoint arcs with the same logarithmic clock. [Native Cayley square](appendix-a-native-cayley-projections.md#ou-native-rational-cayley-square)

Start at $q=(1,t,t,t^2)/(1+t^2)$ and first use conjugation by $i$. This first body direction is $-j$. Put $c=\cos h$ and $s=\sin h$. The two body increments are $c-sj$ and $c-csi+s^2k$, obtained by multiplying each endpoint by the conjugate of its start on the left. Their product is $c^2-si-csj$. The triangle is right since the leg overlaps are $c$ and the diagonal overlap is $c^2$. The first tangent direction $-j$ crossed with the diagonal's imaginary part gives $-sk$. Its ambient lift is parallel on all sides, so the Levi-Civita relative rotation $U$ has axis $k$ up to sign and angle $\Phi=2\arctan(t^2)$ by spherical excess. If $V$ contains the ideal columns $j,k$, the image of $(U-I)V$ is a line. Choose a left frame $B$ carrying that line into the omitted analyzer direction $i$. Then $V^{\mathsf T}B V=V^{\mathsf T}BUV$, which also fits the flat world with frame $B$. [Right-triangle transport](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-right-loop-frame-budget)

For an actual setting with left and right trigram units $(L,R)$ use $v=r i\bar r$ with $r=\bar qLq\bar R$. All three overlaps equal $1/2$ at $t=0$. The change in each is at most $2\|q-1\|=2\sqrt2\,t/\sqrt{1+t^2}<1/2$ for $0<t\le1/6$, by unitarity of $L,R$ and the triangle inequality. This gives the strict guard. Write $v_j,v_k,v'_k$ for the three settings in the order given above. Write $r=r_0+r_i i+r_j j+r_k k$. The axis coordinates are $1-2(r_j^2+r_k^2)$, $2(r_i r_j+r_0 r_k)$, and $2(r_i r_k-r_0 r_j)$. Substitution of $q=1+t(i+j)+t^2(k-1)+O(t^3)$ gives

$$
\begin{aligned}
v_j&=2ti+(1-2t^2)j+4t^2k+O(t^3),\\
v_k&=2tj+(1-2t^2)k+O(t^3),\\
v'_k&=k-4ti+2tj+O(t^2).
\end{aligned}
$$

Here the $i$ coordinate of $v_k$ has no quadratic term. The omitted unit normal $\nu$ is the normalized cross product of the two setting vectors. Its $k$ component is $4t^2+O(t^3)$ with $v_k$ and $4t+O(t^2)$ with $v'_k$. With $d=\sin(\Phi/2)=t^2/\sqrt{1+t^4}$, put $a=d|\nu\cdot k|$. Thus $a=4t^4+O(t^5)$ or $4t^3+O(t^4)$, and $a/d=O(t)$. Fresh copies of $q$ allow both axes as independently selected inputs and analyzers. On the odd-odd minimum shell, left translation by its Hurwitz unit conjugates each $L$ by that unit and preserves $r$ and the guard. [One-step Hopf settings](appendix-g-native-hopf-curvature.md#ou-forward-clock-native-cap-axes)

For either pair the exact quantities $\rho,g_\eta$ of the common-frame experiment satisfy

$$
\rho=a/2+O(at),\qquad
g_\eta=(a-2\eta)_+/\sqrt2+O_{C_0}(at)
\quad (0\le\eta\le C_0a).
$$

To prove this with nonorthogonal settings, let $V$ have the actual columns and choose orthonormal $e,f$ in their plane with $f$ the normalized projection of $k$ and $e=j+O(t)$. Then $f=k+O(t)$, $V=(e,f)(I+O(t))$, and $D=U-I$ obeys $D^{\mathsf T}D=4d^2(I-kk^{\mathsf T})$. Hence $De,Df$ are orthogonal of lengths $2d,2a$. The identity $D z=\sin\Phi\, k\times z+(1-\cos\Phi)(k(k\cdot z)-z)$, with the sign of $\Phi$ chosen for $U$, gives $De/(2d)=\pm\nu+O(t)$. For $f$ the first term has direction $\pm e$ and length $|\sin\Phi|\,|\nu\cdot k|$. The second term has length $(1-\cos\Phi)|\nu\cdot k|$. Thus $Df/(2a)=\pm e+O(t)$.

For an upper bound choose $B$ sending $De/(2d)$ to $\nu$ and $Df/(2a)$ to $(e+f)/\sqrt2$. Both $Be,Bf$ are then within $O(t)$ of two orthonormal balanced vectors in the analyzer plane. Write the two alternative effective rotations as $B,BU$, absorbing the first route into the common left frame. The two flat rotations agree. Choose their shared rotation $A=BS$, where $S$ is the plane rotation through a signed angle $a$ with sign chosen so $B(S-I)f=BDf/2+O(at)$. The change on $e$ has length $a+O(a^2)$ along $Bf$ up to $O(a^2)$. Thus all center discrepancies are at most $a/\sqrt2+O(at)$, including when returning from $e,f$ to the actual columns. The polar sines are $1/\sqrt2+O(t)$. Cosine interval movements give the scalar upper bound and the polar differences give the angular upper bound.

At a minimizing pair for $g_\eta$, each alternative center is $O_{C_0}(a)$ from the flat center. Consequently $V^{\mathsf T}BDV=O_{C_0}(a)$ and $V^{\mathsf T}BDe=O_{C_0}(a)$. The direction $BDe/(2d)$ lies within $O_{C_0}(t)$ of $\pm\nu$. By orthogonality the measured norm of $BDf$ is $2a+O_{C_0}(at)$. The actual second input has coefficients $1+O(t)$ along $f$ and $O(t)$ along $e$, so its measured change still has norm $2a+O_{C_0}(at)$. Before applying $B$, the actual second input makes angle $\pi/2+O(t)$ with $De$. The corresponding two-coordinate center at the first label therefore has norm $1+O_{C_0}(t)$, as do the two other centers within $O_{C_0}(a)$ of it. For each, the polar-sine vector has norm $1+O_{C_0}(t)$. Connecting the alternative centers through the flat center uses four moves of norm at most $\eta(1+O_{C_0}(t))+O(\eta^2)$ and two gaps of norm at most $\sqrt2 g_\eta$. This gives $2a\le4\eta+2\sqrt2 g_\eta+O_{C_0}(at)$. The scalar lower bound follows, and at $\eta=\rho=O(a)$ the vanishing gap gives the angular lower bound. At the true threshold the closed intervals permit exact ambiguity. Below a fixed fraction of the threshold, the inherited spectral comparison uses $g_\eta\asymp a$ and, at finite height, scalar precision $g_\eta/16$. [Signed spectral comparison](#ou-zeta-transport-finite-signed-queries)

Among one-step settings whose guard margin stays positive as $t\to0$, the cubic threshold has the best possible order. Every such axis is $O(t)$ from one of $\pm j,\pm k$ by the seed classification and the smooth finite gate alphabet. Write the alternative rotations symmetrically as $BU^{-1/2},BU^{1/2}$. Choose $A=B$ to be rotation by $\pi/4$ about $i$. It preserves the limiting measurement plane and puts all limiting scalar magnitudes at $1/\sqrt2$. The skew part of $U^{\pm1/2}$ is $\pm d[k]_\times$, which sends the limiting input plane into the missing direction $i$. Its measured entries are thus $O(dt)$, and the symmetric part minus the identity is $O(d^2)$. All polar differences are $O(t^3)$, simultaneously for the entire menu. The pair using $(+--,++-)$ attains this order.

The exact transition for a shrinking guard margin, including the optimal full-menu constants, follows from the 64 letters at the Cayley launch. [Guard margin and resolution](appendix-a-native-cayley-projections.md#ou-native-cayley-guard-resolution)

#### Complementary connections on mirrored folds

For the two reflected folds, compare $\mu=1-\lambda$ with $0<\lambda<1$, $\lambda\ne1/2$. The two parameters have equal principal angles for their relative rotations. Their labeled relative rotations are separated by

$$
2\arccos|1-4B^2 D^2|,\qquad
B=\frac{\sin(\lambda h)\sin((1-\lambda)h)}{\cos(c/2)},\quad D=\sin((2\lambda-1)h).
$$

For small $h$ this is $4\arcsin(\sqrt2 B|D|)\asymp\lambda(1-\lambda)|2\lambda-1|h^3$ uniformly in the stated range. The labeled comparison gives optimal unknown-frame call order $\log(1/\alpha)/([\lambda(1-\lambda)|2\lambda-1|]^2 h^6 b^2T_*)$. [Exact distance for complementary parameters](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs)

For a known frame the individual folded rotor is $T(\lambda)=e^{-\lambda hv}e^{-\lambda hp}$ for orthogonal unit imaginary quaternions $p,v$. Differentiating gives $T'(\lambda)=-h(p+v)+O(h^2)$ uniformly on $[0,1]$. Integrating from $\lambda$ to $\mu$ gives rotor separation of order $|\lambda-\mu|h$. The rotors have positive inner product at small $h$, so the rotation distance has the same order. The two orthogonal columns contain a scalar coordinate with separation of this order, giving the upper bound. The same bound on the projection gap for every query on either route gives the lower bound. The known-frame call order is therefore $\log(1/\alpha)/((2\lambda-1)^2h^2b^2T_*)$. At finite height apply the sufficient cutoff at the scalar precision used in each upper bound.

##### First-step axes distinguish complementary connections {#ou-zeta-transport-first-step-mirrors}

The same two mirror labels retain the cubic separation when both input and analyzer are limited to signed $j,k$ pairs, with the first-step assumptions above. Let $U_0,U_1$ be the minus-to-plus relative rotations at $\lambda,1-\lambda$. Their lifts in the mirror convention have the form $w+a_s i+z_s k$ for $s=0,1$. Multiplying the mirrored rotors gives $w=1-2B^2$ and

$$
\Delta=|a_1-a_0|=2B\sqrt{1+\cos^2h}|D|,\qquad
|z_1-z_0|=2B\sin h\,|D|.
$$

In the mirrored product formula $e=k$ and $j\times e=i$. At each parameter $\nu_s\in\{\lambda,1-\lambda\}$, $z_s=2B\cos^2(\nu_s h)$ and $a_s$ is $-2B$ times the $j$ component of the plus rotor, which is uniformly $O(h)$. Hence $z_s=2B(1+O(h^2))$ and $a_s=O(Bh)$. For distinct complementary interior parameters and every $0<c<\pi/2$, $w>0$ and $\Delta>0$. The differing $i$ components exclude both $U_1=U_0$ and $U_1=SU_0S$. The lifts of the two mixed half-turn products have real parts of magnitude $w\Delta$, which excludes the other two possibilities for exact ambiguity. [Mirrored rotor products](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-mirrored-right-arcs)

For small $h$, taking the same effective frame at the minus label in both worlds gives $g_0,\rho=O(\Delta)$ by the upper bound on relative rotation distance. At frames minimizing $g_0$, let $X=PA$ and $Y=PB_1$ be the measured rows of the two effective minus-label frames. On $j,k$, both $Y-X$ and $YU_1-XU_0$ have column norms at most $\sqrt2 g_0$. Quaternion conjugation gives the exact identities

$$
w(U_s-I)k=-a_s(U_s+I)j,\qquad
(U_s-I)j=-2wz_s i+2(w^2-1)j+2wa_s k.
$$

If $\|Xj\|\ge1/\sqrt2$, subtract the first identities projected by $Y,X$. Each sum or difference of the two label discrepancies has norm at most $2\sqrt2 g_0$. It follows that $\Delta\|X(U_0+I)j\|\le2\sqrt2(w+|a_1|)g_0$, and the norm on the left is at least $\sqrt2-O(B)$.

Otherwise $\|Xi\|,\|Xk\|\ge1/\sqrt2$ by orthonormality of the measured rows. The other two columns agree to $O(g_0)$, so $(Yi)(Yi)^{\mathsf T}=(Xi)(Xi)^{\mathsf T}+O(g_0)$ and $Yi=\sigma Xi+O(g_0)$ for $\sigma\in\{-1,1\}$, by projecting along and perpendicular to $Xi$. The second identity then gives the difference of the measured $j$ increments as

$$
2w[-(z_1\sigma-z_0)Xi+(a_1-a_0)Xk]+O(Bg_0).
$$

For $\sigma=-1$, the $i$ term has size of order $B$, while $\Delta=O(Bh)$, contradicting the bound $O(g_0)=O(\Delta)$ on the difference for small $h$. For $\sigma=1$, the norm of the bracket is at least $\Delta(1/\sqrt2-\sin h/\sqrt{1+\cos^2h})$. Both cases that can occur thus give $g_0\gtrsim\Delta$ uniformly, and $g_0\le2\rho$ gives the angular lower bound.

Consequently the threshold and zero-error gap are each of order $\Delta\asymp\lambda(1-\lambda)|2\lambda-1|h^3$. They vanish at coincident parameters or at the flat endpoints. For error below a sufficiently small fixed fraction of $\Delta$, $g_\eta\ge(g_0-2\eta)_+$ preserves this scale. The power-weighted full-spectrum call order is $\log(1/\alpha)/(b^2T_*\Delta^2)$, with the same sufficient cutoff at $g_\eta/16$.
