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
