# Finite Li Estimation and Phase Access

A bounded score estimates each fixed Li coefficient under the finite harmonic preparation conditions below, retaining the original persistent zero-occurrence law and sharing one signed occurrence across each native two-arc batch. A finite harmonic expansion cancels the inverse-square sampling weight exactly. Finitely many phase states supply attenuated harmonics, and the score compensates for their attenuation. With conditionally independent pure copies and collective effects, each fixed visibility strictly between zero and one has quadratic copy order in the harmonic, allowing polynomial score radius with the exact occurrencewise Li mean. Can the fixed native $30^3$ loop supply these copies? In an explicit controlled projector model, an all-branch process on the same path supplies finite mixed phase copies with uniform finite error and call bounds. A separate route, given an additional full horizontal quaternion carrier with a preserved common reference, approximates any circle target with angular error below $\varepsilon/2$ using fewer than $672/\varepsilon$ loops, followed by two fixed native conversion addresses. Raw endpoints and a single Hopf ray do not supply that carrier, and ordinary READ and classical WRITE do not determine the required joint coherent operation. We first prove the estimator, precision and finite-table approximation, then prove the two finite preparations and their source boundaries. Mathematical deductions are `ARGUED`; experimental preparation and readout remain `MODEL`.

## Li coefficients and native route deficits

<a id="mirror-arc-qomega-route-li-deficit"></a>

**What does zero positivity measure in the two-arc experiment?** `MODEL / ARGUED` Use the book's [frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis) and write $z_\rho=1-1/\rho$ for each nontrivial zero. Its modulus is one, so $C=\operatorname{Re}z_\rho^n$ lies in $[-1,1]$. In the [tangent-probe experiment](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count) choose the initial tangent $e_2$ with probability $(1+C)/2$, and $e_3$ otherwise. The copies share both this choice and the hidden rotor. Switching the initial tangent interchanges the two output axes, so the route density difference is multiplied by $C$. Keeping the original interpretation of the outcomes gives success $1/2+g_t C$. An observer who knows the calibration and can swap labels attains $1/2+g_t|C|$.

Relative to the axial benchmark $1/2+g_t$, sum the fixed rule's deficits over conjugate zero pairs with multiplicity. The result is

$$
 \sum_{\rho} g_t(1-\operatorname{Re}z_\rho^n)=g_t\lambda_n .
$$

Each deficit is nonnegative and is $O_n(|\operatorname{Im}\rho|^{-2})$ at large height. Here $\lambda_n$ is the classical Li coefficient. The sum is across calibrations. Assigning the arithmetic phase to the preparation coin is part of the experiment.

`NUM` The first harmonic where swapping labels improves any reading is $n=23$. For positive ordinates the phase $\theta_j=2\arctan(1/(2\gamma_j))$ decreases with height, and $\pi/(2\theta_1)=22.2120321\ldots$. At $n=23$ we have $23\theta_1<\pi$ and $23\theta_2<\pi/2$, so only the lowest conjugate pair switches. With two copies $g_2=1/8$. The two summed deficits agree at $1.31233102\ldots$ for $n=22$. At $n=23$ they are $1.42627148\ldots$ and $1.39842403\ldots$, using an independent evaluation of the coefficients of $\log\xi(1/(1-u))$. [Derivation and replay](https://github.com/the-omega-institute/trureturing-books/issues/6142#issuecomment-7397473720)

## A bounded estimator from finite harmonics

<a id="mirror-arc-qomega-route-fejer-estimator"></a>

**Can bounded native readings estimate the same Li coefficient under the original persistent zero-occurrence law?** `MODEL / ARGUED` Yes, provided one can independently select the required finite harmonic preparations and retain the setting label and true route record for later scoring. The preceding Li identity is an unweighted sum across calibrations; sampling the same-harmonic deficit by probability instead gives a weighted mean. A finite Fejer expansion absorbs that weight into known coefficients. Each batch prepares one harmonic and uses one fixed binary detector.

Fix integers $n\ge1,t\ge2$ and width $b>0$. Let $o$ index every signed analytic occurrence of a nontrivial zero, retaining each occurrence at a multiple zero. By the RH result imported above, write $\rho_o=1/2+i\gamma_o$ and draw $O$ from the original full persistent law

$$
\begin{aligned}
p_o&=\Pr(O=o)=\frac{A}{b^2+\gamma_o^2},\qquad
A=\frac{b}{Z_b(0)}>0,\qquad \sum_o p_o=1,\\
\theta_o&=2\arctan\frac1{2\gamma_o},\qquad
C_j(o)=\cos(j\theta_o),\qquad d_j(o)=1-C_j(o).
\end{aligned}
$$

Here $Z_b(0)=\sum_o b/(b^2+\gamma_o^2)$, and $A$ is the known normalizing constant of the [original Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md). Neither signs nor multiplicities are merged. The preceding real Li convention is $\lambda_n=\sum_o d_n(o)$, twice the positive-ordinate sum with multiplicity; convergence of this real series is proved below.

State the preparation access as $H_{\rm fin}$: choose one setting $J$ by a finite lottery independent of $O$. Given $O=o,J=j$, choose tangent $e_2$ with probability $(1+C_j(o))/2$, and $e_3$ otherwise. Draw this tangent once, use the same preparation law for either route with equal route priors, and share both the tangent choice and one independent uniform eight-octant rotor across all $t$ spins. The preparation side can read the occurrence to set this coin. The fixed detector receives neither $O,J$ nor the true route and first guesses the route. Only afterward is the retained true route used to form the success bit $U\in\{0,1\}$, and the retained $J$ used to score it. Unselected harmonics have no outcomes; no benchmark trial or coupling between harmonics is supplied.

Put $\delta=b^2-1/4$ and define the entirely known coefficients

$$
\begin{aligned}
a_0&=n+2\delta,\qquad
a_j=2(n-j)\quad(1\le j<n),\qquad a_n=-2\delta,\\
S_n&=\sum_{j=1}^n|a_j|=n(n-1)+2|\delta|,\qquad
c=\frac{g_t a_0}{2A}.
\end{aligned}
$$

When $S_n>0$, select $J$ with probability $|a_j|/S_n$ among settings with $a_j\ne0$. Using exactly the $g_t$ of the [original octant route experiment](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count), the actual payoff and conclusions are

$$
\begin{aligned}
X&=c+\frac{S_n}{2A}\operatorname{sgn}(a_J)(U-1/2),\\
X&\in\left\{c-\frac{S_n}{4A},\ c+\frac{S_n}{4A}\right\},\\
\mathbb E[X\mid O=o]&=\frac{g_t d_n(o)}{p_o},\qquad
\mathbb E X=g_t\lambda_n,\qquad
\operatorname{Var}X\le\frac{S_n^2}{16A^2}.
\end{aligned}
$$

Thus $X/g_t$ estimates $\lambda_n$ with variance at most $S_n^2/(16A^2g_t^2)$. No coefficient uses the unknown $\lambda_n$. The payoff may be negative and is not a success probability. Its bound is uniform in height for fixed $n,t$.

**How does a fixed detector supply the scored bit?** Let $P_a$ project onto the span of the two axis states $|+a\rangle^{\otimes t},|-a\rangle^{\otimes t}$. Label the two routes so their axial-input mixtures are $\sigma_0=(P_y+P_z)/4$ and $\sigma_1=(P_x+P_y)/4$, giving $D_t=\sigma_0-\sigma_1=(P_z-P_x)/4$. This is the shared-rotor distribution of the [original octant route experiment](appendix-g-prototile-observer-readouts.md#mirror-arc-qomega-route-copy-count). Up to row and column phases, the overlap matrix of the two axis bases is

$$
2^{-t/2}\begin{pmatrix}1&1\\1&(-1)^t\end{pmatrix}.
$$

For odd $t$ both singular values are $2^{(1-t)/2}$; for even $t$ they are $2^{1-t/2},0$. On its principal-angle plane, each singular value $s$ gives a projector difference of trace zero and determinant $-(1-s^2)$, hence eigenvalues $\pm\sqrt{1-s^2}$; zero eigenvalues on intersections are omitted. Thus $\|D_t\|_1=4g_t$, where

$$
g_t=\begin{cases}
\tfrac14\sqrt{1-2^{1-t}},&t\text{ odd},\\[2pt]
\tfrac18(1+\sqrt{1-2^{2-t}}),&t\text{ even}.
\end{cases}
$$

In particular, $g_1=0$, $g_2=1/8$, and $0<g_t<1/4$ at every finite $t\ge2$. After the shared tangent coin, the route states are $\tau_0(C)=(\sigma_0+\sigma_1)/2+CD_t/2$ and $\tau_1(C)=(\sigma_0+\sigma_1)/2-CD_t/2$. Set $Q_t=\operatorname{sgn}D_t$, zero on its kernel. Measure the effect $M=(I+Q_t)/2$ to guess route zero and $I-M$ to guess route one. Kernel ties are fair. Since $\operatorname{Tr}D_t=0$ and $\operatorname{Tr}(Q_tD_t)=\|D_t\|_1$,

$$
\begin{aligned}
q(C)&=\frac{\operatorname{Tr}(M\tau_0(C))+\operatorname{Tr}((I-M)\tau_1(C))}{2}\\
&=\frac12+\frac C2\operatorname{Tr}(MD_t)=\frac12+g_t C.
\end{aligned}
$$

Consequently $\mathbb E[U\mid o,J=j]=q(C_j(o))$. To include the scoring record in the state, put $Z=\operatorname{diag}(1,-1)$ and $\omega_t(C)=\tfrac12\sum_{r=0}^1|r\rangle\langle r|\otimes\tau_r(C)$. Its success effect is $F_t=(I+Z\otimes Q_t)/2$. This is bookkeeping for a spin guess followed by comparison with the classical route, without disclosing that route to the detector. If the scoring record is also discarded, the equal-prior state $(\tau_0(C)+\tau_1(C))/2$ is independent of $C$; an unlabeled guess bit cannot serve as $U$.

**Why does the finite expansion cancel the inverse-square weight exactly?** Direct division gives $z_o=(\gamma_o^2-1/4+i\gamma_o)/(\gamma_o^2+1/4)=e^{i\theta_o}$ and $d_1(o)=1/[2(\gamma_o^2+1/4)]$. From $1-z^n=(1-z)\sum_{r=0}^{n-1}z^r$ and $d_n=|1-z^n|^2/2$, obtain $d_n=d_1F_n$, where the unnormalized Fejer polynomial is

$$
\begin{aligned}
F_n(\theta)&=\left|\sum_{r=0}^{n-1}e^{ir\theta}\right|^2
=n+2\sum_{j=1}^{n-1}(n-j)\cos(j\theta),\\
\frac{d_n(o)}{p_o}
&=\frac{F_n(\theta_o)+2\delta d_n(o)}{2A}
=\frac{a_0+\sum_{j=1}^n a_jC_j(o)}{2A}.
\end{aligned}
$$

In the expanded double sum, there are $n$ terms with exponent difference zero and $n-j$ each with differences $+j$ and $-j$. The usual normalized Fejer kernel is $F_n/n$. The second identity uses $b^2+\gamma_o^2=(\gamma_o^2+1/4)+\delta$. These are finite occurrencewise identities, with no exchange of infinite sums. Averaging the single selected setting now gives

$$
\begin{aligned}
\mathbb E[X\mid o]
&=c+\frac{S_n}{2A}\sum_{j:a_j\ne0}\frac{|a_j|}{S_n}
 \operatorname{sgn}(a_j)g_tC_j(o)\\
&=\frac{g_t}{2A}\left(a_0+\sum_{j=1}^n a_jC_j(o)\right).
\end{aligned}
$$

This proves the conditional mean. With $r=S_n/(4A)$, the literal binary outcomes satisfy $(X-c)^2=r^2$. Hence the conditional variance is $r^2-(g_td_n(o)/p_o-c)^2$ and the full-law variance is $r^2-(\mathbb EX-c)^2$, both at most $r^2$. Both endpoints actually occur because $0<q(C_j)<1$ at every selected setting. In particular, $F_t$ is not a projection on fair ties; squaring a first-moment operator cannot replace the actual second payoff moment. The variance here follows directly from the two numerical endpoints.

**Passing from finite occurrences to the original full law.** Riemann--von Mangoldt counting for signed occurrences with multiplicity, $N(R)=\#\{o:0<|\gamma_o|\le R\}$, gives $N(R)=O(R\log(2+R))$ and $N(2R)-N(R)\sim R\log R/\pi$. The modulus bound in the finite factorization gives $0\le d_n\le n^2/[2(\gamma_o^2+1/4)]$. On a shell $2^\ell R<|\gamma_o|\le2^{\ell+1}R$, both $p_o$ and fixed-$n$ $d_n(o)$ are $O((2^\ell R)^{-2})$, and the occurrence count is $O(2^\ell R\log(2+2^\ell R))$. Summing $2^{-\ell}\log(2+2^\ell R)/R$ gives omitted probability $\epsilon_R=O(\log(2+R)/R)$ and omitted real Li sum $\sum_{|\gamma_o|>R}d_n(o)=O_n(\log(2+R)/R)$.

Let $\mathcal O_R=\{o:|\gamma_o|\le R\}$, $m_R=\sum_{\mathcal O_R}p_o=1-\epsilon_R$ and $\bar C_{j,R}=\sum_{\mathcal O_R}p_oC_j(o)$, keeping the original weights. The finite identity is

$$
\begin{aligned}
\mathbb E[X\mathbf1_{\{O\in\mathcal O_R\}}]
&=\frac{g_t}{2A}\left(a_0m_R+\sum_{j=1}^n a_j\bar C_{j,R}\right)\\
&=g_t\sum_{o\in\mathcal O_R}d_n(o).
\end{aligned}
$$

The constant term is $a_0m_R$. Since $a_0>0$, put $B=c+r$; then $|X|\le B$. The omitted first moment has absolute value at most $B\epsilon_R$, and the omitted second moment is at most $B^2\epsilon_R$. Letting $R\to\infty$ proves the full mean and finite variance. This cutoff is a proof device, with neither sampler renormalization nor a required occurrence filter at the instrument.

**Boundaries.** Precisely $n=1,b=1/2$ gives $S_n=0$. No harmonic lottery is needed: take the constant $X=g_t/(2A)$. The identity $d_1/p_o=1/(2A)$ and original normalization already imply $\lambda_1=1/(2A)$, using the known normalizer. At $n=1,b\ne1/2$ there is only $J=1$, and the payoff is $g_t(1+2\delta)/(2A)-(\delta/A)(U-1/2)$. At $b=1/2,n\ge2$, the top coefficient $a_n$ vanishes and only settings $1,\ldots,n-1$ are needed. For $t=1$, all $P_a=I$, $D_1=0$ and $g_1=0$; choose $X=0$ for the zero native target, without division by $g_1$. If $d_n(o)=0$, the conditional target $g_td_n(o)/p_o$ vanishes but the stochastic $X$ need not vanish on each trial. At $C_n=-1$ the fixed-label deficit is $2g_t$, whereas relabeling gives zero deficit. This construction always uses $C_j$, rather than $|C_j|$. All bounds fix $n,t$ and give no bound uniform over every harmonic order.

**Why not amplify the same-harmonic common readout?** Apply the same self-adjoint score operator $W_o$ to the benchmark and calibrated states at the same $n$, even allowing dependence on the occurrence. Their difference is $\omega_t(1)-\omega_t(C_n)=d_n Z\otimes D_t/4$, of trace zero and trace norm $2g_td_n$. If $W_o$ has spectral diameter $\ell_o$, subtracting its spectral midpoint leaves norm $\ell_o/2$. Trace duality gives

$$
\left|\operatorname{Tr}W_o[\omega_t(1)-\omega_t(C_n)]\right|
\le \ell_o g_td_n.
$$

At $d_n>0$, obtaining $g_td_n/p_o$ therefore requires $\ell_o\ge1/p_o$. The operator $(F_t-I/2)/p_o$ attains this diameter and target contrast. At high height $\theta_o=1/\gamma_o+O(\gamma_o^{-3})$, so $d_n/p_o\to n^2/(2A)>0$, with $d_n>0$ eventually and $p_o\to0$. Thus no family of common score operators with uniformly bounded spectral diameters can realize the prescribed contrast at every occurrence. The finite harmonic construction uses a known baseline and separately selected preparation, without imposing that common contrast.

**What changes for actual inverse-weighted noise?** Given the same $o$, let benchmark and same-harmonic success bits $U_B,U_C$ have means $q(1),q(C_n(o))$. For any binary coupling write $\alpha_o=\Pr(U_B=1,U_C=0\mid o)$, $\beta_o=\Pr(U_B=0,U_C=1\mid o)$ and $r_o=\alpha_o+\beta_o$. Their marginals give $\alpha_o-\beta_o=g_td_n$, hence $r_o\ge g_td_n$. Nonnegative summation for $Y=(U_B-U_C)/p_o$ gives exactly

$$
\mathbb E|Y|=\sum_o r_o,\qquad
\mathbb E Y^2=\sum_o\frac{r_o}{p_o}
\ge g_t\sum_o\frac{d_n(o)}{p_o}=\infty.
$$

The last step uses the positive limit above and infinitely many distinct heights. With conditionally independent shots, $\alpha_o=q(1)[1-q(C_n)]$ and $\beta_o=[1-q(1)]q(C_n)$ both tend to $q(1)[1-q(1)]>0$. Thus $\mathbb EY_+=\sum_o\alpha_o=\infty$ and $\mathbb EY_-=\sum_o\beta_o=\infty$; the full signed mean is undefined. A general coupling is integrable exactly when $\sum_o r_o<\infty$, and only then may its conditional means be summed to give $\mathbb EY=g_t\lambda_n$. An extra abstract coupling using $V\sim\operatorname{Unif}[0,1]$ independently of $O$, $U_B=\mathbf1_{\{V\le q(1)\}}$, $U_C=\mathbf1_{\{V\le q(C_n)\}}$ attains $r_o=g_td_n$ and is integrable, still with infinite second moment. The native protocol does not automatically supply this coupling.

**The exact single-harmonic boundary.** With only the original $\omega_t(C_n(o))$ preparation, every fixed bounded measurement with numerical scores independent of the occurrence has mean $\alpha+\beta C_n(o)$, because the state is affine in $C_n$. For $n\ge2,t\ge2$ it cannot equal $g_td_n(o)/p_o$ at every actual occurrence. Otherwise the finite expansion makes their difference a trigonometric polynomial vanishing at infinitely many distinct positive phases tending to zero. Analyticity forces it to vanish identically, contradicting cosine orthogonality: its $\cos((n-1)\theta)$ coefficient is $g_t/A\ne0$. The affine one-setting or constant construction at $n=1$ is exactly the exception above. This boundary concerns occurrencewise structural representation by one preparation. It does not exclude an accidental single aggregate equality, arithmetic on a recorded occurrence, or finite harmonic access. The result proved here is manual mathematics under $H_{\rm fin}$; preparation and scoring remain `MODEL`, with their physical selection undetermined by RH.

## Finite phase inputs and the actual zero support

<a id="mirror-arc-qomega-route-finite-phase-access"></a>

**Can finitely many phase states supply the estimator's harmonics?** `MODEL / ARGUED` They supply attenuated harmonics, and an explicitly larger bounded score preserves the same conditional Li mean. For harmonic $j$, the greatest visibility with exactly $j$ phase-state copies is $2^{1-j}$. For $j\ge2$, no finite number of unknown phase-state copies deterministically supplies the full-visibility coin. A separately supplied repeatable phase gate instead needs exactly $j$ calls. We connect these two access conditions to the [finite Fejer estimator](#mirror-arc-qomega-route-fejer-estimator), keeping the same occurrence $O$, original law $p_o$, coefficients $a_j$, fixed detector and $g_t$. The arguments below are written deductions; physical preparation remains `MODEL`.

**Two phase inputs.** The copy interface $S$ supplies, before the hidden rotor acts, at most $N$ conditional tensor copies for one persistent occurrence $o$,

$$
|\psi(\theta_o)\rangle^{\otimes N},\qquad
|\psi(\theta)\rangle=\frac{|0\rangle+e^{i\theta}|1\rangle}{\sqrt2}.
$$

All copies share a calibrated $X,Y$ phase reference. Finite instruments, ancillas and classical randomness are independent of $\theta$, and every run returns a sign and is retained. The producer owns the correlation between occurrence and phase; the processing instrument neither reads the occurrence nor adjusts gates to the unknown phase. These are fresh supplied copies, not clones of one unknown state. The query interface $Q$ separately supplies a repeatable gate $V(\theta)=\operatorname{diag}(1,e^{i\theta})$ for that same unknown phase, with each ordinary call to $V$ or $V^\dagger$ counted once, and fixed calibrated preparation and readout. This grants neither a free coherent direct-sum selection between $V$ and $V^\dagger$ nor a controlled version of the unknown gate.

**Why does the actual RH support suffice?** Positive ordinates give $\theta_\gamma=2\arctan(1/(2\gamma))$. Riemann--von Mangoldt counting makes the positive zero heights unbounded. Analytic zeros are isolated on compact sets and have finite multiplicities, so infinitely many distinct heights give distinct phases tending to zero. Every original occurrence has $p_o>0$, so an almost-sure occurrencewise identity holds at each occurrence. If a finite Laurent polynomial vanishes at all these $z_o=e^{i\theta_o}$, multiplication by a sufficient power of $z$ gives an ordinary polynomial with infinitely many distinct roots. It is identically zero. This algebraic extension licenses testing the fixed effect's formula at $0$ and $\pi/j$ below; those test angles are not asserted to be available arithmetic preparations.

Any event in a finite $N$-copy instrument pulls back to an input effect $0\le E\le I$. Normalized symmetric weight states $|D_k\rangle$ write the input as

$$
|\Psi_N(\theta)\rangle
=\sum_{k=0}^N\sqrt{\binom Nk/2^N}\,e^{ik\theta}|D_k\rangle.
$$

Thus the event probability $\langle\Psi_N|E|\Psi_N\rangle$ has trigonometric degree at most $N$. Fixed ancillas, finite feedforward and classical mixtures are included in this pullback. Bounded numerical scores similarly pull back to bounded self-adjoint operators. The actual-support extension therefore applies to conditional means of both probabilities and scores.

## Copy visibility and successful branches

**Exact visibility at the least copy count.** Suppose the output sign must satisfy $\mathbb E[B_j\mid o]=v\cos(j\theta_o)$, $j\ge1$. Nonzero $v$ requires $N\ge j$. At full visibility $v=1$, the extended effect has expectation one on $|\Psi_N(0)\rangle$ and zero on $|\Psi_N(\pi/j)\rangle$. Positivity forces the effect to fix the first vector and kill the second, so they must be orthogonal. Their overlap magnitude is $\cos(\pi/(2j))^N$, strictly positive for $j\ge2$ and finite $N$, a contradiction. For $j=1$, one $X$ measurement suffices; $N=0$ gives constants only.

When $N=j$, put $B=2E-I$, so $\|B\|\le1$. The $e^{ij\theta}$ coefficient of its mean has just one term, $2^{-j}\langle0^j|B|1^j\rangle$. Comparing with $v/2$ gives $|v|\le2^{1-j}$. Define

$$
A_j=|0^j\rangle\langle1^j|+|1^j\rangle\langle0^j|,
\qquad E_\pm=(I\pm A_j)/2.
$$

$A_j$ swaps these two vectors and vanishes on their orthogonal complement, so it is a norm-one self-adjoint operator. These are valid binary effects with mean exactly $2^{1-j}\cos(j\theta)$. Mixing in a fair sign or reversing the output realizes every smaller absolute visibility. At $N>j$ the same visibility remains attainable by ignoring extra copies, and the finite-copy full-visibility obstruction still holds. No optimal visibility for general $N>j$ is computed here.

The least-copy construction needs only local measurements. Choose uniformly an even-cardinality subset $S\subseteq\{1,\ldots,j\}$. Measure $Y$ on $S$ and $X$ elsewhere, multiply the measured signs, then multiply by $(-1)^{|S|/2}$. Tensor independence conditional on the same $o$ gives mean

$$
\frac1{2^{j-1}}\sum_{|S|\ {\rm even}}(-1)^{|S|/2}
 (\sin\theta)^{|S|}(\cos\theta)^{j-|S|}
=2^{1-j}\operatorname{Re}(\cos\theta+i\sin\theta)^j
=2^{1-j}\cos(j\theta).
$$

Use $j-1$ fair bits for the first positions and set the last bit to enforce even parity. Every run returns $\pm1$, without an entangling gate or successful-branch selection. Fresh conditionally independent first-harmonic bits obtained by measuring only $X$ are different records: their $j$-fold product has mean $\cos^j\theta$, generally not $\cos(j\theta)$. Redrawing the occurrence independently for each input further replaces that conditional power with products of separate occurrence averages.

**A finite conversion using only the first axis.** The local $X/Y$ construction is not a necessary interface for attenuated harmonics. Suppose only fresh conditionally independent $X$ bits for the same occurrence are supplied, with plus probability $p=(1+\cos\theta)/2$. The Chebyshev polynomial $T_j$ satisfies $T_j(\cos\theta)=\cos(j\theta)$: the cosine addition formula gives the recurrence $T_{j+1}(x)=2xT_j(x)-T_{j-1}(x)$ with $T_0=1,T_1=x$. Since the degree-$j$ Bernstein basis spans all polynomials of degree at most $j$, unique real coefficients $\beta_k$ give

$$
T_j(2p-1)=\sum_{k=0}^j\beta_k\binom jk p^k(1-p)^{j-k}.
$$

For linear independence of this basis, divide by $(1-p)^j$ at $p<1$ and put $u=p/(1-p)$, reducing to independence of monomials. The endpoints give $\beta_0=(-1)^j,\beta_j=1$, hence $M_j=\max_k|\beta_k|\ge1$. Count plus outcomes $K$ among $j$ bits, then output plus with the known probability $(1+\beta_K/M_j)/2$. The conditional binomial law gives all-run sign mean $\cos(j\theta)/M_j$. These records therefore also enter the score below with a known positive visibility. Failure of the plain product of bits to give the higher harmonic does not preclude a general conversion. No optimal visibility is claimed for this conversion.

**A successful branch cannot be normalized for free.** Suppose a finite-copy instrument returns successful plus and minus outcomes or failure. Let total success be $s(\theta_o)>0$ and the successful conditional sign mean be exactly $\cos(j\theta_o)$. Write $h$ for the unnormalized plus-minus probability difference. Both $s,h$ have degree at most $N$, and actual-support extension gives $h=s\cos(j\theta)$. If the nonzero real trigonometric polynomial $s$ has highest degree $d$, the product's highest coefficient is $s_d/2$ and cannot cancel. Hence $d+j\le N$. In particular, $N=j$ forces success probability to be constant. The successful sign operator is also a contraction, and its top Fourier coefficient again gives

$$
0<s\le2^{1-j}\qquad(N=j).
$$

Projecting onto $|G_\pm\rangle=(|0^j\rangle\pm|1^j\rangle)/\sqrt2$ as the two successful effects gives unnormalized probabilities $2^{-j}(1\pm\cos(j\theta))$ and attains this bound. Retaining failure and returning a fair sign restores the all-run effects $(I\pm A_j)/2$, with visibility $2^{1-j}$. Trying at most $K$ fresh $j$-copy blocks, stopping at the first success and returning a fair sign if all fail, gives visibility $1-(1-2^{1-j})^K$ using at most $jK$ copies. For $j\ge2$ this stays below one at every finite $K$. Unlimited retry has mean copy count $j2^{j-1}$ and unbounded worst-case count. General success $s(o,J)$ changes the retained original joint weight $p_ow_J$ to a weight proportional to $p_ow_Js(o,J)$. Even though this example's success is independent of the occurrence, redrawing $J$ after each failure reweights the harmonic lottery by $2^{1-J}$. The all-run score below makes neither change.

### Quadratic copies and fixed visibility

<a id="mirror-arc-qomega-route-quadratic-phase-copies"></a>

**Does exponential attenuation constrain every finite-copy budget?** `ARGUED / MODEL` No. Keep $S$'s same-occurrence, common-reference, conditionally independent pure copies as the only phase-bearing input, allowing phase-independent collective binary effects. For each fixed $0<v<1$, the necessary and sufficient copy order for exact sign mean $v\cos(j\theta_o)$ is $\Theta(j^2)$. Here $v$ is fixed; the sufficient constants are not asserted optimal. The mechanism reads all coherences separated by $j$ in symmetric weight space.

For integers $N\ge j\ge1$, put $p_k=2^{-N}\binom Nk$, zero outside $0\le k\le N$. Define operators on the entire $N$-qubit space by

$$
\begin{aligned}
L_{N,j}&=\sum_{k=0}^{N-j}|D_k\rangle\langle D_{k+j}|,\\
H_{N,j}&=(L_{N,j}+L_{N,j}^\dagger)/2,\\
\beta_{N,j}&=\sum_{k=0}^{N-j}\sqrt{p_kp_{k+j}}.
\end{aligned}
$$

$L_{N,j}$ is zero on the nonsymmetric complement, and $L_{N,j}^\dagger L_{N,j}$ projects onto $D_j,\ldots,D_N$, so $\|L_{N,j}\|=1$ and $\|H_{N,j}\|\le1$. Substitution of $\Psi_N$ gives $\langle L_{N,j}\rangle=\beta_{N,j}e^{ij\theta}$. Thus $(I\pm H_{N,j})/2$ are positive full-space effects summing to $I$, with sign mean exactly $\beta_{N,j}\cos(j\theta)$ and no other harmonic; the complement returns a fair sign. Their positive square roots are Kraus operators of a finite instrument, retaining every run. The finite sum obeys $0<\beta_{N,j}<1$: positivity is immediate, and Cauchy–Schwarz for the two zero-padded unit amplitude sequences gives the upper bound. Equality would require a nonzero finite support invariant under a nonzero translation, which is impossible.

This effect belongs to the established covariant phase-measurement framework. D’Ariano, Macchiavello and Perinotti, *Optimal phase estimation for qubit mixed states*, Phys. Rev. A **72**, 042327 (2005), [DOI:10.1103/PhysRevA.72.042327](https://doi.org/10.1103/PhysRevA.72.042327), [Section II, Eqs. (4), (9)–(10), (16)–(20)](https://ar5iv.labs.arxiv.org/html/quant-ph/0411133#S2), give covariant seed POVMs and their cosine moment. The pure symmetric-space instance here is directly $M(d\phi)=(|e_\phi\rangle\langle e_\phi|+P_{\rm sym}^{\perp})d\phi/(2\pi)$, where $|e_\phi\rangle=\sum_{k=0}^Ne^{ik\phi}|D_k\rangle$ and $P_{\rm sym}^{\perp}$ projects onto the nonsymmetric complement. Fourier orthogonality gives $\int M=I$ and $\int\cos(j\phi)M(d\phi)=H_{N,j}$. We prove the finite-copy bounds and Li-score consequences below, without borrowing a bound from that paper's asymptotic numerical results.

**A finite visibility bound.** Let $q_k=\sqrt{p_k}$, $q\in\ell^2(\mathbb Z)$, and let $U$ be unit translation. Since $\langle q,U^jq\rangle=\beta_{N,j}$, telescoping gives

$$
2(1-\beta_{N,j})=\|q-U^jq\|^2
\le j^2\|q-Uq\|^2=2j^2(1-\beta_{N,1}).
$$

Adjacent probabilities satisfy $p_{k+1}/p_k=(N-k)/(k+1)$, and $\sqrt{ab}\ge2ab/(a+b)$. Hence

$$
\begin{aligned}
\beta_{N,1}&\ge\sum_{k=0}^{N-1}\frac{2p_kp_{k+1}}{p_k+p_{k+1}}\\
&=\frac2{N+1}\sum_{k=0}^Np_k(N-k)=\frac N{N+1},\\
\beta_{N,j}&\ge1-\frac{j^2}{N+1}.
\end{aligned}
$$

The last step uses the binomial mean $\sum kp_k=N/2$. Given known $0<v<1$, take $N=\max\{j,\lceil j^2/(1-v)\rceil-1\}$, so $\beta_{N,j}\ge v$. Multiplying $H_{N,j}$ by the known number $v/\beta_{N,j}\le1$ gives a contraction $G$ whose effects $(I\pm G)/2$ have probabilities exactly $(1\pm v\cos(j\theta))/2$. This is all-run attenuation, without success normalization. In particular, $N=2j^2-1$ suffices for $v=1/2$, using only finite binomial sums and radicals for its parameters.

**Why is quadratic order necessary too?** Every allowed binary instrument, including fixed ancillas, randomness and finite feedforward, pulls back to a fixed self-adjoint contraction $B$; an at-most-$N$ protocol can be padded with unused copies. The preceding [actual-support extension](#mirror-arc-qomega-route-finite-phase-access) extends the exact occurrencewise mean to all real angles. Put $K=\sum_{\ell=1}^N|1\rangle\langle1|_\ell$ and $f(\theta)=\langle\Psi_N|B|\Psi_N\rangle$. The conditional pure product input gives $\Psi_N'=iK\Psi_N$, $\langle K\rangle=N/2$ and $\operatorname{Var}K=N/4$. Differentiating, subtracting both scalar means and applying Cauchy–Schwarz gives

$$
|f'(\theta)|\le2\|(K-N/2)\Psi_N\|\,\|(B-f)\Psi_N\|
\le\sqrt N\sqrt{1-f(\theta)^2}.
$$

Here $B^2\le I$. At $\theta=\pi/(2j)$, exact $f=v\cos(j\theta)$ has $f=0$ and $|f'|=vj$, so $N\ge v^2j^2$, in addition to the proved degree bound $N\ge j$. These lower bounds cover every permitted collective effect and use pure independent inputs, rather than repeatable phase gates or extra phase-bearing entangled inputs. Together with the construction they prove quadratic order for fixed $0<v<1$.

At $v=0$ a fair sign needs no copies; $|v|>1$ violates binary probabilities, and negative visibility follows by sign reversal. At $j=1$, one $X$ measurement still gives $v=1$; the finite full-visibility obstruction for $j\ge2$ remains. At $N=j$, our $H_{j,j}=A_j/2$ and $\beta_{j,j}=2^{-j}$ do not replace the original least-copy optimum $2^{1-j}$. At fixed $j$, $\beta_{N,j}\to1$ as $N\to\infty$, without producing a finite full-visibility instrument. Exact pure phase production and exact collective-effect realization are separate `MODEL` inputs; a finite symmetric-space matrix supplies no native compiler, gate count, total runtime or hardware speedup.

## Visibility compensation and resource cost

**How does the same detector remove attenuation?** On the active set $I_n=\{1\le j\le n:a_j\ne0\}$ it suffices to have known $0<v_j\le1$ and retained signs of mean $v_jC_j(o)$. Put

$$
T_v=\sum_{j\in I_n}\frac{|a_j|}{v_j},\qquad
w_j=\frac{|a_j|}{v_jT_v},\qquad
X_v=c+\frac{T_v\operatorname{sgn}(a_J)}{2A}(U-1/2).
$$

For $T_v>0$, draw $J$ independently of $O$ with law $w_j$, and use one sign to select $e_2$ or $e_3$ for the whole $t$-spin batch. Keep one independent uniform octant rotor shared across the batch, equal route priors, the original detector, labels and fair kernel ties. The detector receives neither the occurrence, $J$, phase copies nor the preparation sign. Only after its guess do $J$ and the true route enter scoring. The original affine calculation $q(C)=1/2+g_tC$ then gives

$$
\begin{aligned}
\mathbb E[U\mid o,J=j]&=1/2+g_tv_jC_j(o),\\
\mathbb E[X_v\mid o]
&=c+\frac{g_tT_v}{2A}\sum_{j\in I_n}w_j\operatorname{sgn}(a_j)v_jC_j(o)\\
&=\frac{g_t}{2A}\left(a_0+\sum_{j=1}^na_jC_j(o)\right)
=\frac{g_td_n(o)}{p_o}.
\end{aligned}
$$

This holds at every original occurrence. Coefficients use only $n,b,A$ and known visibilities, without $\lambda_n$. With $r_v=T_v/(4A)$, the literal payoff and variances are

$$
\begin{aligned}
X_v&\in\{c-r_v,c+r_v\},\qquad \mathbb EX_v=g_t\lambda_n,\\
\operatorname{Var}(X_v\mid o)&=r_v^2-(g_td_n(o)/p_o-c)^2,\\
\operatorname{Var}X_v&=r_v^2-(g_t\lambda_n-c)^2\le r_v^2.
\end{aligned}
$$

Since $0<g_t<1/4$, both correctness values have positive probability at every $o,J$, so both endpoints actually occur. The identity $(X_v-c)^2=r_v^2$ gives the variances directly; the upper bound is attained exactly when its corresponding squared term vanishes. These are signed scores, not probabilities. Within the same single-harmonic lottery class $c+a_J(U-1/2)/(2Aw_Jv_J)$, the radius is $\max_j|a_j|/(4Aw_jv_j)$. If it is at most $L/(4A)$, then $w_j\ge|a_j|/(Lv_j)$, so summation gives $L\ge T_v$. Equality holds precisely at the displayed active-set allocation. This optimality is confined to that score class.

**Copies, probes and score cost.** For the local construction $v_j=2^{1-j}$,

$$
\begin{aligned}
T_n&=\sum_{j=1}^{n-1}(n-j)2^j+|\delta|2^n
=2^n(2+|\delta|)-2n-2,\\
m&=\begin{cases}
n,&\delta\ne0,\\
n-1,&\delta=0,\ n\ge2,\\
0,&\delta=0,\ n=1.
\end{cases}
\end{aligned}
$$

The finite-sum identity is $\sum_{j=1}^{n-1}(n-j)2^j=2^{n+1}-2n-2$: both sides vanish at $n=1$, and incrementing $n$ increases both by $\sum_{j=1}^{n}2^j=2^{n+1}-2$. A batch needs at most $m$ original phase states and $t$ separately prepared native route spins. At $J=j$ it measures only $j$ copies and uses $j-1$ fair selector bits. The expected consumed copy count is $\sum_jjw_j\le m$. The score radius is $T_n/(4A)$ and its variance bound is $T_n^2/(16A^2)$. This local construction at the least copy count has explicit exponential score cost; it is not a universal cost lower bound when more copies are allowed. General-copy visibility optimization and compilation of collective measurements are separate questions.

When $m>0$, the conditional target has highest nonzero harmonic exactly $m$. If $N$ copies in $S$ are the only phase-bearing input, any bounded occurrence-independent processing and scoring has conditional degree at most $N$. Actual-support extension forces $N\ge m$, attained by the local construction as a worst-case copy count. This requires the identity at every occurrence; it is not an unconditional estimation problem permitting the unknown aggregate answer as a preassigned constant. If $M$ independent complete batches are separately supplied, their average score has variance at most $r_v^2/M$. Estimating $\lambda_n$ divides by $g_t$ only for $t\ge2$. This is no temporal-average assertion and assigns no physical preparation time to the phase source.

**Polynomial scores with quadratic copies.** Assume $I_n\ne\varnothing$ and $t\ge2$. To compose the new effect with the same consumer, reuse the existing local readings that already suffice at orders one and two. Apply this table only on the active set; $\mathcal B_j$ denotes the self-adjoint sign contraction.

| Order $j$ | Phase copies $N_j$ | Visibility $v_j$ | $\mathcal B_j$ |
| --- | --- | --- | --- |
| $1$ | $1$ | $1$ | Pauli $X$ |
| $2$ | $2$ | $1/2$ | Existing local $A_2$ |
| $j\ge3$ | $2j^2-1$ | $1/2$ | $H_{N_j,j}/(2\beta_{N_j,j})$ |

Thus take $T=T_v=2S_n-|a_1|$ and $w_j=|a_j|/(v_jT)$, writing the same score as $X_{\rm h}=X_v$ and $r=T/(4A)$. Retain every signed analytic occurrence and multiplicity, original $p_o$ and the same persistent mark; all $N_J$ copies arrive before the hidden rotor. Keep the shared single tangent, independent shared rotor, equal route priors, fixed detector, labels, fair ties and postguess scoring specified above. Since $Tw_jv_j=|a_j|$, the conditional-mean and literal-endpoint formulas just proved give

$$
\begin{aligned}
\mathbb E[X_{\rm h}\mid o]&=g_td_n(o)/p_o,\\
X_{\rm h}&\in\{c-r,c+r\},\qquad r\le S_n/(2A),\\
\operatorname{Var}X_{\rm h}&=r^2-(g_t\lambda_n-c)^2\le r^2,\\
\mathbb EX_{\rm h}^2&=r^2+2cg_t\lambda_n-c^2.
\end{aligned}
$$

Both endpoints occur, and the variance upper bound is attained exactly when the mean equals $c$; conditional variance uses the corresponding conditional mean. The finite-original-mass mean remains $g_t[a_0m_R+\sum_ja_j\bar C_{j,R}]/(2A)$. The original-mass limit below uses the earlier shell estimates and applies with this $r$, giving full mean $g_t\lambda_n$ without truncation or renormalization. The radius is $O(n^2/A)$ and the variance bound $O(n^4/A^2)$ at fixed $b,A,t$.

Let $m=\max I_n$. A batch consumes the selected row's $N_J$ copies, with worst count $1$ for $m=1$, $2$ for $m=2$, and $2m^2-1$ for $m\ge3$; its exact mean consumption is $\sum_jw_jN_j$. Put $H_n=\sum_jj^2|a_j|=n^2(n^2-1)/6+2n^2|\delta|$, whose finite-sum derivation appears in the [rational record table](#mirror-arc-qomega-route-rational-record-table). Mean consumption is at most $4H_n/T$, since each row has $N_j/v_j\le4j^2$. From order three upward each batch also needs one collective binary effect across $N_J$ copies; orders one and two retain local measurements. Separately, it uses $t$ native route probes. The matrix has $N_J+1$ symmetric weight levels, without a collective-processing time or source-production cost bound. For $M\ge1$ separately supplied independent complete batches, their average score divided by $g_t$ has variance at most $T^2/(16A^2g_t^2M)$. This does not follow from within-batch copy independence and is no temporal-average claim. The table gives sufficient budgets, without optimal constants.

**Actual preparation error for the new effect.** Keep the original sampler, lottery and score table fixed, and write $\mathbb E_p$ for full-original-law averaging. Let the actual $N_j$-qubit state be $\rho_{o,j}$ with a certificate $D(\rho_{o,j},\tau_{\theta_o}^{\otimes N_j})\le\Gamma_j(o)\le1$, where $\tau_\theta=|\psi(\theta)\rangle\langle\psi(\theta)|$ and $D=\|\cdot\|_1/2$. The table's $\|\mathcal B_j\|\le1$ directly gives $|\operatorname{Tr}(\mathcal B_j\rho_{o,j})-v_jC_j(o)|\le2\Gamma_j(o)$. Let the actual sign mean be $s_j(o)$, differing from $\operatorname{Tr}(\mathcal B_j\rho_{o,j})$ by at most $\nu_j(o)$. Let actual native correctness be $q_j(o)$, certified by $|q_j(o)-(1/2+g_ts_j(o))|\le\xi_j(o)$. Define $\Delta_j(o)=s_j(o)-v_jC_j(o)+[q_j(o)-(1/2+g_ts_j(o))]/g_t$. Then

$$
\begin{aligned}
|\Delta_j(o)|&\le2\Gamma_j(o)+\nu_j(o)+\xi_j(o)/g_t,\\
\mu_o:=\mathbb E[X_{\rm h}^{\rm act}\mid o]
&=\frac{g_t}{2A}\left(a_0+\sum_ja_j[C_j(o)+\Delta_j(o)/v_j]\right),\\
\left|\mathbb EX_{\rm h}^{\rm act}/g_t-\lambda_n\right|
&\le\frac1{2A}\sum_j\frac{|a_j|}{v_j}\mathbb E_p[2\Gamma_j+\nu_j+\xi_j/g_t].
\end{aligned}
$$

This is a new proof from linear scoring and trace duality, without importing the local parity reading's product-coordinate cancellation. For genuine conditional product inputs, take $N=N_j$. Subtracting tensor factors gives

$$
\bigotimes_{\ell=1}^N\rho_\ell-\tau^{\otimes N}
=\sum_{\ell=1}^N\left(\bigotimes_{k<\ell}\rho_k\right)\otimes(\rho_\ell-\tau)\otimes\tau^{\otimes(N-\ell)}.
$$

Density operators have trace norm one, so one-copy distances $\eta_\ell$ allow the joint certificate $\Gamma_j\le\min(1,\sum_{\ell=1}^{N_j}\eta_\ell)$. If each is at most $\eta$ and readout is ideal, Li bias is at most $\eta\sum_j|a_j|N_j/(Av_j)\le4H_n\eta/A$. Branchwise product certificates conditional on a shared classical calibration variable also suffice, by conditioning first and then averaging.

Arbitrary correlated inputs require a joint certificate; approximate marginals cannot be treated as products. Specifically, let $f_\ell=1-\operatorname{Tr}(\tau\rho_\ell)$. Commuting target projectors give $I-\tau^{\otimes N}\le\sum_\ell(I-\tau)_\ell$, followed by the [pure-target distance proof](#mirror-arc-qomega-route-correlated-precision), allowing the joint certificate $\Gamma_j\le\sqrt{\min(1,\sum_\ell f_\ell)}$. This square-root bound applies to any $N_j$ and differs from the linear product bound. A one-copy marginal distance $\eta_\ell$ gives $f_\ell\le\eta_\ell$ by testing $I-\tau$; certificates must still be conditional on the same $o,j$.

Write $\mu$ for the actual full mean. Whenever $U$ remains binary, the assigned score satisfies $(X_{\rm h}^{\rm act}-c)^2=r^2$ trialwise, so actual variance is $r^2-(\mu-c)^2$ and second moment $r^2+2c\mu-c^2$; conditional formulas use $\mu_o$. With ideal native affine readout, both endpoints still occur even for imperfect inputs. Arbitrary additional native faults may suppress an endpoint, while preserving these moment identities. The finite-mass mean sums the displayed $\mu_o$ with original $p_o$, always retaining constant $a_0m_R$ and the same-weight $\Delta_j/v_j$ error sum. The bound $|X_{\rm h}^{\rm act}|\le c+r$ still controls omitted moments. At fixed parameters and score table, bounded $\Gamma_j,\nu_j,\xi_j$ tending to zero at each occurrence give the ideal full mean by dominated convergence, then second-moment and variance convergence by the moment identities. Empty active sets use the next section's constant without copies; $t=1$ uses zero score without division by $g_1$. These certificates do not repair an altered sampling law or record.

## Repeatable queries and the original-mass limit

**Alternative cost with a repeatable phase gate.** In $Q$, prepare $|+\rangle$, call $V(\theta)$ exactly $j$ times on the same qubit, and measure $X$, giving full mean $\cos(j\theta)$. Each query conjugates a density matrix and increases Fourier degree by at most one. Phase-independent channels, measurements and sums of classical branches preserve the bound. Thus a bounded output from at most $q$ queries has degree at most $q$. Actual-support extension gives $q\ge j$, or $q\ge m$ for the conditional Li target, and the constructions attain both bounds. Taking $v_j=1$ restores the original score with $T_v=S_n$, at most $m$ queries and $t$ probes. The $\mathrm{SU}(2)$ representative $e^{-i\theta Z/2}$ of $V$ differs by a scalar phase, irrelevant to an ordinary uncontrolled call; relative phases under coherent control require a further interface specification. The copy source and repeatable-query source are separately declared resources.

**Original-mass limit and degeneracies.** Retain every signed analytic occurrence with multiplicity, without filtering or redrawing the mark. With the same $m_R,\bar C_{j,R},\epsilon_R$, the conditional identity gives

$$
\mathbb E[X_v\mathbf1_{\{O\in\mathcal O_R\}}]
=\frac{g_t}{2A}\left(a_0m_R+\sum_ja_j\bar C_{j,R}\right)
=g_t\sum_{o\in\mathcal O_R}d_n(o).
$$

The preceding shell argument gives $\epsilon_R=O(\log(2+R)/R)$ and real Li tail $O_n(\log(2+R)/R)$. The bound $|X_v|\le c+r_v$ controls omitted first and second moments by $(c+r_v)\epsilon_R$ and $(c+r_v)^2\epsilon_R$, respectively. This proves the full mean and variance, always keeping constant term $a_0m_R$. Truncation serves only the proof and does not change sampling. At $n=1,b=1/2$ the active set is empty: take $X_v=g_t/(2A)$ with no phase input. At $t=1$ take zero score, without division by $g_1$. An active coefficient with $v_j=0$ cannot be inverted in this lottery; omit only truly zero coefficients. If a finite occurrence has $d_n(o)=0$, only its conditional mean vanishes. The phase $\theta=0$ is instead the high-height accumulation point, not a finite occurrence, and the continuously extended $d_n/p$ there equals $n^2/(2A)$.

## Preparation precision under the full original law

<a id="mirror-arc-qomega-route-preparation-precision"></a>

**Does a small phase-copy error incur exponential Li bias?** `MODEL / ARGUED` For conditional product preparations, the local parity reading attenuates the error together with the signal. The compensated mean therefore has an explicit polynomial error coefficient. The literal score radius remains $T_n/(4A)$. Fix $n,b,t,A$ with $t\ge2$, and retain every signed analytic occurrence, multiplicity, the original law $p_o$ and the persistent within-batch mark $O$. Keep the same fixed detector, labels, fair ties, equal route priors, and one tangent choice and one independent uniform octant rotor shared across the batch. Route truth and $J$ enter scoring only after the guess.

Formulas involving a harmonic lottery below first assume $I_n\ne\varnothing$; the empty-set case is given at the end of this unit. For every $o,J=j$, supply a conditional product state before the hidden rotor,

$$
\begin{aligned}
\rho_{o,j}&=\bigotimes_{\ell=1}^j\rho_{o,j,\ell},\\
z_{o,j,\ell}&=\operatorname{Tr}(\rho_{o,j,\ell}X)
 +i\operatorname{Tr}(\rho_{o,j,\ell}Y),\qquad |z_{o,j,\ell}|\le1,\\
|z_{o,j,\ell}-e^{i\theta_o}|&\le\varepsilon_{o,j,\ell},\qquad
h_j(o)=\operatorname{Re}\prod_{\ell=1}^jz_{o,j,\ell},\qquad
e_j(o)=\min\left(2,\sum_{\ell=1}^j\varepsilon_{o,j,\ell}\right).
\end{aligned}
$$

Here $X,Y$ are actual jointly calibrated orthogonal Pauli axes. Factors may be mixed and nonidentical; their third Bloch components need no further restriction. The nonnegative error certificates concern the emitted states. This conditional joint product law is stronger than calibration of each copy's averaged marginal.

For each Pauli string, the preceding even-subset local reading has a factorized expectation. Averaging over all $2^{j-1}$ even subsets extracts the real part of $\prod_\ell(x_\ell+i y_\ell)$, so its literal returned sign satisfies

$$
\mathbb E[B_j\mid o,j]=v_jh_j(o),\qquad v_j=2^{1-j}.
$$

Put $u_o=e^{i\theta_o}$. Replacing the factors one at a time gives the identity

$$
\prod_{\ell=1}^jz_{o,j,\ell}-u_o^j
=\sum_{\ell=1}^j(z_{o,j,\ell}-u_o)
 \left(\prod_{k<\ell}z_{o,j,k}\right)u_o^{j-\ell}.
$$

Every other factor has modulus at most one, as do both products on the left. Hence $|h_j(o)-C_j(o)|\le e_j(o)$. Take $v_j=2^{1-j}$ and $T_v=T_n$ in the existing compensated score, denoting its actual payoff by $X_{\rm p}$ and conditional mean by $\mu_o$. Then

$$
\begin{aligned}
X_{\rm p}&=c+\frac{T_n\operatorname{sgn}(a_J)}{2A}(U-1/2),
\qquad w_j=\frac{|a_j|}{v_jT_n},\\
\mu_o&=\frac{g_t}{2A}\left(a_0+\sum_{j\in I_n}a_jh_j(o)\right)\\
&=\frac{g_td_n(o)}{p_o}
 +\frac{g_t}{2A}\sum_{j\in I_n}a_j[h_j(o)-C_j(o)],\\
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
&\le\frac1{2A}\sum_{j\in I_n}|a_j|\mathbb E_p e_j(O).
\end{aligned}
$$

The subscript $p$ denotes averaging under the full original law. The equality $w_jv_jT_n=|a_j|$ cancels visibility for both the signal and this structured preparation error. If each coordinate error is at most $\varepsilon$, then

$$
\begin{aligned}
L_n&=\sum_{j\in I_n}j|a_j|
 =\frac{n(n^2-1)}3+2n|\delta|,\\
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
&\le\frac1{2A}\sum_{j\in I_n}|a_j|\min(2,j\varepsilon)
 \le\frac{L_n\varepsilon}{2A}.
\end{aligned}
$$

The coefficient formula follows by adding the top-order term to $2\sum_{j=1}^{n-1}j(n-j)=n(n^2-1)/3$. Every coefficient depends on the known $n,b,A$, without inserting the unknown $\lambda_n$ into preparation or scoring.

**Finite mass and actual variance.** Put $r_{\rm p}=T_n/(4A)$ and $\mu=\mathbb EX_{\rm p}$. For a nonempty active set, the literal endpoints remain $c\pm r_{\rm p}$ and both occur: any preparation sign has mean in $[-1,1]$, so the original detector's success lies in $[1/2-g_t,1/2+g_t]\subset(0,1)$. Thus

$$
\begin{aligned}
\operatorname{Var}(X_{\rm p}\mid o)&=r_{\rm p}^2-(\mu_o-c)^2,\\
\operatorname{Var}X_{\rm p}&=r_{\rm p}^2-(\mu-c)^2\le r_{\rm p}^2,\\
\mathbb E[X_{\rm p}\mathbf1_{\{O\in\mathcal O_R\}}]
&=\frac{g_t}{2A}\left(a_0m_R+
 \sum_{j\in I_n}a_j\sum_{o\in\mathcal O_R}p_oh_j(o)\right).
\end{aligned}
$$

The first two identities follow from the trialwise equality $(X_{\rm p}-c)^2=r_{\rm p}^2$, using the actual, possibly biased means. Each variance upper bound is attained exactly when its corresponding mean equals $c$. In the last identity the constant term is still $a_0m_R$. Subtracting the ideal finite Li sum leaves precisely the $h_j-C_j$ error sum with the same original weights. Since $|X_{\rm p}|\le c+r_{\rm p}$, omitted first and second moments are bounded by $(c+r_{\rm p})\epsilon_R$ and $(c+r_{\rm p})^2\epsilon_R$. The preceding shell bounds permit $R\to\infty$ and prove the full-law conclusions. The cutoff is not an instrument operation.

Likewise, if a family of product preparations has $e_j(o)\to0$ at each occurrence, dominated convergence with $e_j\le2$ and $\sum_op_o=1$ gives the ideal full mean. For a fixed score table, $\mathbb EX_{\rm p}^2=r_{\rm p}^2+2c\mu-c^2$, and the difference between actual and ideal variances is at most $2r_{\rm p}|\mu-g_t\lambda_n|$. Second moments and variances therefore converge too. If the stated accuracy holds on original mass $1-\eta$ and the remaining mass has arbitrary product inputs, that remainder contributes at most $2\eta$ to each $\mathbb E_pe_j$. No inverse-probability factor returns.

A fixed common phase offset is included: $z_\ell=e^{i(\theta_o+\Delta)}$ remains a product, with harmonic error at most $\min(2,j|\Delta|)$. If conditioning on a common calibration variable gives products and every branch satisfies the coordinate certificate, condition first and then average. Calibration of averaged marginals alone is insufficient. Separately, suppose the actual local sign mean differs from $v_jh_j$ by at most $\nu_j(o)$, and actual native success differs from $1/2+g_t\mathbb E[B_j\mid o,j]$ by at most $\xi_j(o)$. The additional normalized Li bias is at most

$$
\frac1{2A}\sum_{j\in I_n}\frac{|a_j|}{v_j}
 \mathbb E_p\left[\nu_j(O)+\frac{\xi_j(O)}{g_t}\right].
$$

This follows directly from the original score's linear response to sign mean and success probability. General readout, axis or native-channel errors cannot automatically borrow the cancellation proved for product coordinate error.

## Correlated inputs and the limits of one-axis calibration

<a id="mirror-arc-qomega-route-correlated-precision"></a>

**Does closeness of each marginal suffice?** Write $\tau_\theta=|\psi(\theta)\rangle\langle\psi(\theta)|$ and use trace distance $D(\rho,\sigma)=\|\rho-\sigma\|_1/2$. This section allows any correlated $j$-qubit state $\rho_{o,j}$, with $\rho_{o,j,\ell}$ now denoting its one-qubit reductions. The even-subset reading still has mean $m_j(o)=\operatorname{Tr}(A_j\rho_{o,j})$: expanding $X+iY=2|0\rangle\langle1|$ gives exactly the preceding norm-one observable $A_j$. Its expectation generally cannot be replaced by a product of marginal coordinates.

An actual joint certificate $D(\rho_{o,j},\tau_{\theta_o}^{\otimes j})\le\Gamma_j(o)$ gives $|m_j-v_jC_j|\le2\Gamma_j$ by trace duality. For the same $T_n$ score, it follows that

$$
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
\le\frac1A\sum_{j\in I_n}\frac{|a_j|}{v_j}\mathbb E_p\Gamma_j(O).
$$

This sufficient joint-distance bound retains $1/v_j$ and is not an optimal cost claim over all protocols. If only marginals are supplied, put $f_\ell=1-\operatorname{Tr}(\tau_{\theta_o}\rho_{o,j,\ell})$. The one-site projectors commute, and their common eigenbasis gives $I-\tau_{\theta_o}^{\otimes j}\le\sum_\ell(I-\tau_{\theta_o})_\ell$. Consequently

$$
D(\rho_{o,j},\tau_{\theta_o}^{\otimes j})
\le\sqrt{1-\operatorname{Tr}(\tau_{\theta_o}^{\otimes j}\rho_{o,j})}
\le\sqrt{\min(1,\sum_\ell f_\ell)}.
$$

For the first inequality, diagonalize the difference of two pure states in their two-dimensional span: their distance is the square root of their squared-overlap deficit. Decompose $\rho$ into pure states, then apply trace-norm convexity and square-root concavity. A marginal distance at most $\eta_\ell$ gives $f_\ell\le\eta_\ell$ by testing the effect $I-\tau$. A marginal complex-coordinate error at most $\varepsilon_\ell$ gives $f_\ell=[1-\operatorname{Re}(e^{-i\theta_o}z_\ell)]/2\le\varepsilon_\ell/2$. This supplies square-root continuity at fixed order. Exact target pure marginals force their tensor product as the joint state.

**Square-root error can actually occur.** Take $n=3,b=1/2$, so $a_1=4,a_2=2$. Retain every original occurrence and use exact input at $j=1$. Put $R_*=1/[2\tan(\pi/12)]$. On $E=\{o:|\gamma_o|\ge R_*\}$ we have $|\theta_o|\le\pi/6$, hence $\cos(2\theta_o)\ge1/2$. On $E$, replace the $j=2$ input by

$$
\begin{aligned}
|\Phi_o\rangle&=\sqrt{1-\alpha}|+_{\theta_o}\rangle^{\otimes2}
 +\sqrt\alpha|-_{\theta_o}\rangle^{\otimes2},\qquad0<\alpha<1/17,\\
|\pm_\theta\rangle&=(|0\rangle\pm e^{i\theta}|1\rangle)/\sqrt2.
\end{aligned}
$$

Outside $E$ keep the exact product. The local vectors are orthogonal, so each marginal is $(1-\alpha)\tau_\theta+\alpha\tau_\theta^\perp$, with trace distance $\alpha$ and complex-coordinate error $2\alpha$. The two diagonal and the cross matrix elements of $A_2$ between these product vectors all equal $\cos(2\theta)/2$. Thus $m_2=[1/2+\sqrt{\alpha(1-\alpha)}]\cos(2\theta)$. Put $K_E=\sum_Ep_o\cos(2\theta_o)\ge\Pr(E)/2>0$. The actual full mean shift is

$$
\mathbb EX_{\rm p}-g_t\lambda_3
=\frac{2g_tK_E}{A}\sqrt{\alpha(1-\alpha)}.
$$

Misapplying the product bound would declare an absolute shift at most $4g_t\Pr(E)\alpha/A$. Since $\sqrt{\alpha(1-\alpha)}>4\alpha$, the actual shift is strictly larger. Infinitely many distinct actual heights ensure $\Pr(E)>0$. This counterexample satisfies the approximate pure-marginal promise and violates the product premise; its error still vanishes as $\alpha\to0$.

The weaker one-axis promise gives no zero-error guarantee for this local $X/Y$ reading. Again take $n=3,b=1/2$ and supply the product $\tau_{\theta_o}\otimes\tau_{-\theta_o}$ at $j=2$. Both $X$-plus probabilities are exactly $(1+\cos\theta_o)/2$, but $m_2=1/2$ instead of $\cos(2\theta_o)/2$. Keeping $j=1$ exact gives full mean shift $(g_t/A)\mathbb E_p[1-\cos(2\theta_O)]>0$: each finite nonzero ordinate has phase in $(-\pi,\pi)\setminus\{0\}$, making the integrand strictly positive. The second input has the wrong sign in its $Y$ component. The counterexample concerns this local reading. The preceding Bernstein conversion still synthesizes attenuated harmonics from conditionally independent one-axis records, and $j=1$ does require only $X$.

## A finite calibrated phase table

<a id="mirror-arc-qomega-route-calibrated-phase-table"></a>

**Can a finite table cover every original occurrence at unbounded height?** `MODEL / ARGUED` It can cover them to a specified accuracy. Declare a fixed $K\ge2$ entry state table, independent of the occurrence, with nominal phases $\phi_k=2\pi k/K$, $0\le k<K$. Each emitted table state's complex coordinate is within $\kappa$ of $e^{i\phi_k}$. From the retained original occurrence record, the preparation side obtains a phase estimate with circular error at most $h$, selects its nearest entry with fixed ties, and supplies the required $j$ product states conditional on $o,j$. The detector does not receive the table index.

The nearest grid angle is at most $\pi/K$ away, and complex chord distance is no greater than circular angular distance. The triangle inequality gives per-copy error $\varepsilon\le\kappa+h+\pi/K$, hence

$$
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
\le\frac{L_n}{2A}\left(\kappa+h+\frac\pi K\right).
$$

For $L_n>0$ and desired Li-mean error $\beta>0$ satisfying $2A\beta>L_n(\kappa+h)$, a sufficient table size is

$$
K\ge\max\left(2,
 \left\lceil\frac{\pi L_n}{2A\beta-L_n(\kappa+h)}\right\rceil\right).
$$

This is a sufficient size, with no minimality claim. With exact selection, every $|\gamma_o|>1/[2\tan(\pi/(2K))]$ has $|\theta_o|<\pi/K$ and uses the phase-zero entry; boundary ties follow the fixed rule. Both signs and every multiplicity remain separate draws with their original $p_o$. Sharing a preparation entry does not merge random occurrences. No tail is deleted or renormalized.

The table counts $K$ actual calibrated states, and one address takes $\lceil\log_2K\rceil$ bits. At selected $j$ it still consumes $j$ fresh phase inputs, $j$ local measurements and $j-1$ even-subset selector bits, plus $t$ native probes. Worst and mean copy counts and the score radius are those above. The actual common frame, table-state synthesis, conditional product law for repeated outputs and phase-record precision are `MODEL` obligations. Finite table size gives no uniform time for reading unbounded-height records, obtaining precision certificates or calibrating an apparatus. Latent common fluctuations require either a branchwise product-coordinate certificate or the preceding joint-distance bound. At fixed $n,b,t,A$, letting $K\to\infty$ and $h,\kappa\to0$ gives first- and second-moment convergence under the full original law as proved above.

## A rational Cayley record table and its exactness boundary

<a id="mirror-arc-qomega-route-rational-record-table"></a>

**Is there a fully rational finite table when the retained record is readable?** `MODEL / ARGUED` This is a separately declared classical-record interface. It supplies a certified occurrence-to-entry selector and calibrated coins, directly approximating the $H_{\rm fin}$ tangent coin without consuming unknown phase-state copies or an unknown phase gate.

Put $x_o=\cos\theta_o=(\gamma_o^2-1/4)/(\gamma_o^2+1/4)$. Choose an integer $D\ge0$ and the $K_D=2^{D+1}+1$ rational grid points $x_k=k/2^D$, $-2^D\le k\le2^D$. The preparation side certifies $|\widehat x_o-x_o|\le\chi$, clips its estimate to $[-1,1]$, and selects a nearest grid point with fixed ties. Clipping cannot increase error, so $|x_k-x_o|\le2^{-D-1}+\chi$. For every active $j$ store

$$
q_{j,k}=\frac{1+T_j(x_k)}2,\qquad
T_0(x)=1,\quad T_1(x)=x,\quad
T_{j+1}(x)=2xT_j(x)-T_{j-1}(x).
$$

The cosine recurrence above gives $T_j(\cos\theta)=\cos(j\theta)$, so $q_{j,k}$ is rational and lies in $[0,1]$. Suppose each actual table coin's sign mean is within $\kappa_j$ of $2q_{j,k}-1$, and draw it once for all probes in the batch. At $x=\cos\theta\in(-1,1)$, differentiation gives $T_j'(x)=j\sin(j\theta)/\sin\theta$. A finite geometric sum gives $|\sin(j\theta)|\le j|\sin\theta|$, so $|T_j'|\le j^2$, extending to the endpoints by polynomial continuity. Thus the actual sign mean $\widetilde C_j(o)$ obeys

$$
|\widetilde C_j(o)-C_j(o)|
\le j^2(2^{-D-1}+\chi)+\kappa_j.
$$

Use the original full-visibility lottery $w_j=|a_j|/S_n$ and original score $X_{\rm r}=c+S_n\operatorname{sgn}(a_J)(U-1/2)/(2A)$. The same fixed detector's affine response yields

$$
\begin{aligned}
H_n&=\sum_{j\in I_n}j^2|a_j|
 =\frac{n^2(n^2-1)}6+2n^2|\delta|,\\
\left|\frac{\mathbb EX_{\rm r}}{g_t}-\lambda_n\right|
&\le\frac{H_n(2^{-D-1}+\chi)+\sum_{j\in I_n}|a_j|\kappa_j}{2A},\\
X_{\rm r}&\in\{c-r_{\rm r},c+r_{\rm r}\},\qquad r_{\rm r}=\frac{S_n}{4A},\\
\operatorname{Var}X_{\rm r}&=r_{\rm r}^2-(\mathbb EX_{\rm r}-c)^2\le r_{\rm r}^2.
\end{aligned}
$$

The coefficient formula adds the top-order term to $2\sum_{j=1}^{n-1}j^2(n-j)=n^2(n^2-1)/6$. With exact records and ideal coins, Li bias is at most $H_n/(A2^{D+2})$. If $H_n>0$, taking $D\ge\max(0,\lceil\log_2(H_n/(4A\beta))\rceil)$ suffices for any prescribed $\beta>0$. The smaller radius uses the additional classical-record access; it does not violate the full-visibility restriction when unknown phase-state copies are the sole input.

**What do the finite random bits and record certificate cost?** Since $T_j$ has integer coefficients, the denominator of $q_{j,k}$ divides $2^{Dj+1}$. Let $m$ be the preceding largest active harmonic and put $R_D=mD+1$. An ideal nominal coin uses $R_D$ independent fair bits to draw $V$ uniformly in $\{0,\ldots,2^{R_D}-1\}$, returning plus exactly when $V<2^{R_D}q_{j,k}$. Every run is retained. There are at most $|I_n|K_D$ integer thresholds, each stored in $R_D+1$ bits. This excludes existing parameters, the grid convention and native apparatus. Actual randomness or execution error belongs in $\kappa_j$; nominal rational values do not certify it. Each batch adds one table coin and uses $t$ native probes, without phase copies. Three and one fair bits can choose the original octant rotor and equal-prior route, respectively, with the kernel guess still fair. The original $O$ sampler and exact $J$ lottery remain supplied `MODEL` inputs. Arbitrary real $b$ may give nondyadic lottery weights, so this is not a finite worst-case bit or runtime bound for the whole apparatus.

Grid boundaries are rational. For $-1\le r<1$, the finite comparisons can be written as

$$
x_o\le r\quad\Longleftrightarrow\quad
\gamma_o^2\le\frac{1+r}{4(1-r)}.
$$

An exact label does not perform these comparisons. The preparation side must supply comparison certificates including ties, or the stated $\chi$-accurate estimate. For a nonnegative height approximation with error at most $\zeta$, the derivative of $x(r)=(r^2-1/4)/(r^2+1/4)$ on $r\ge0$ is $r/(r^2+1/4)^2$, maximized at $r=1/(2\sqrt3)$ with value $3\sqrt3/2$. This gives the certificate $\chi=(3\sqrt3/2)\zeta$; for a prescribed accuracy $\chi$, it suffices to have $\zeta\le2\chi/(3\sqrt3)$. A grid address takes $\lceil\log_2K_D\rceil$ bits. The producer still owes the actual cost of obtaining the records, comparisons and calibration certificates.

At high height $x_o\to1$, so sufficiently high occurrences can share endpoint $x_k=1$, whose nominal coins all return plus. Every original occurrence is still sampled with its original mass, retains its sign and multiplicity record, and contributes one score. The finite-mass formula uses $a_0m_R+\sum_ja_j\sum_{\mathcal O_R}p_o\widetilde C_j(o)$, without replacing the constant term by $a_0$. The bound $|X_{\rm r}|\le c+r_{\rm r}$ gives the same omitted-moment bounds as before. At fixed $n,b,t,A$, letting $D\to\infty$, $\chi\to0$ and $\kappa_j\to0$ therefore gives ideal first and second moments under the entire original law. The actual sampler is never truncated.

**Why is a finite table still not an exact occurrencewise source?** Suppose $t\ge2,m>0$. A fixed finite table, a deterministic entry choice for each $(o,j)$, and otherwise occurrence-independent processing have finitely many possible entry tuples and hence finitely many conditional score means. The required target is $g_tP(x_o)/(2A)$, where $P(x)=a_0+\sum_{j\in I_n}a_jT_j(x)$. The leading coefficient of $T_m$ is nonzero and $a_m\ne0$, so $P$ is a nonconstant degree-$m$ polynomial. Infinitely many distinct actual positive heights give distinct $x_o$ tending to one. If the target took finitely many values there, one value would repeat on an infinite subsequence, giving infinitely many roots of $P$ minus that constant, a contradiction. The same argument applies to the finite state table above, whose deterministic index tuples are also finite.

This boundary concerns exact occurrencewise representation and does not exclude accidental equality of the aggregate mean. Allowing arbitrary occurrence-dependent probabilities for mixing entries supplies an additional, possibly infinitely precise preparation coin outside the finite-image premise. At $n=1,b=1/2$, $S_n=T_n=L_n=H_n=0$: no table or lottery is needed, and known normalization gives constant $X=g_t/(2A)$. At $n=1,b\ne1/2$, only $j=1$ is active and $L_n=H_n=S_n=2|\delta|$. At $b=1/2,n\ge2$, omit exactly the zero top coefficient as before. For $t=1$ choose zero native score, without dividing by $g_1$. These are fixed-order approximation and boundary results; an actual occurrence-to-calibrated-state or coin producer remains an explicit obligation.

## The native phase preparation obligation

**Which preparation step does the native $q_\gamma$ provide?** The [critical-line preparation and two-gate readouts in *Quantum Geometry* §38.18.4](https://github.com/the-omega-institute/trureturing-books/blob/c3c9f5f716c67f98bdbe7d5cfca5973a2fc68e58/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) specify $q_h=(s+hi+sj+hk)/\sqrt{2(s^2+h^2)}$. Set its scale $\lambda=1$, hence $s=1/2$, and $h=\gamma_o$. Direct quaternion multiplication gives

$$
\begin{aligned}
q_\gamma&=\frac{1/2+\gamma i+(1/2)j+\gamma k}{\sqrt{2(\gamma^2+1/4)}},\\
q_\gamma i\bar q_\gamma
&=\frac{\gamma}{\gamma^2+1/4}j+\frac{\gamma^2-1/4}{\gamma^2+1/4}k\\
&=\sin\theta_\gamma\,j+\cos\theta_\gamma\,k.
\end{aligned}
$$

In the oriented Pauli frame $X=k,Y=j,Z=-i$, this is exactly the Bloch vector of $|\psi(\theta_\gamma)\rangle$. A common right phase $q_\gamma e^{i\alpha}$ leaves $H_i(q)=qi\bar q$ unchanged. Put $u=(1+i+j+k)/2$. The native addresses give $H_1(q)=\bar uqu$, $H_{1001}(q)=\bar uq\bar u$, $H_{30030}(q)=uq\bar u$ and $H_{30}(q)=uqu$. In execution order, $1\to1001$ therefore composes to $\bar u^2q=-uq$ and $30030\to30$ to $u^2q$, with right factors cancelling exactly. Since $\operatorname{Ad}_u$ cycles $i\to j\to k\to i$, a final laboratory $i$ analyzer reads $\cos\theta_\gamma$ and $\sin\theta_\gamma$, respectively. Given a calibrated binary spin analyzer, these pure-left words or the existing chiral instructions implement the local $X/Y$ measurements with at most two chiral $u$ operations per copy. This does not identify general intermediate bilateral four-dimensional maps with qubit channels.

These fixed gates do not generate the unknown arithmetic phase source. Indeed, put $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. From $u^3=-1$ and its cyclic conjugation of the axes, $Q_8\cup Q_8u\cup Q_8u^2$ is a closed 24-element Hurwitz group containing every octant unit. The kernel of bilateral action consists only of $(1,1),(-1,-1)$: evaluation at $q=1$ forces the two factors to agree, and commutation with $i,j,k$ makes them real central units. These words therefore give at most $24^2/2=288$ signed real four-dimensional actions. The identities $g_1g_2=j,g_2g_1=i$ and $g_1=u$ in §38.18.4 also show that its chiral generators attain this group. Finiteness follows from these actual matrices, not merely a finite alphabet; separately supplied parameterized microloops lie outside this closure statement. Fixed words cannot create the infinitely many unknown Cayley phase gates $V(\theta_o)$ from an occurrence-independent reset.

The native chapter specifies $q_h$ as a preparation and separately assumes fresh copies. The physical obligation here is to supply conditional tensor copies of the exact $q_{\gamma_o}$ for one original analytic occurrence, with a common reference before the hidden rotor, or separately to supply repeatable $V(\theta_o)$. A rational height proxy is not automatically the actual $\gamma_o$. This coupling, repeatability and calibration follow from neither RH, $\mathrm{AXIOM}$-$\Omega$, the equal-length S-arc law nor gate names. Independently redrawing the octant rotor turns each phase state into $I/2$ because $\sum_\sigma R_\sigma=0$, giving $(I/2)^{\otimes N}$ for multiple copies; subsequent processing cannot recover phase. A shared rotor instead gives an average of tensor powers and can retain correlations, but it is not the conditional pure product input in $S$. The resource composition thus keeps the native route experiment while locating the phase-source obligation on its preparation side.

## Fixed instruction loops and referenced phase states

<a id="mirror-arc-qomega-route-fixed-loop-compiler"></a>

**What does the fixed loop supply, and what does finite compilation still require?** `ARGUED / MODEL` The word in [native fixed-time loops §G.3.2](ch03-s04-s03-native-directions-and-loop-calibration.md#calibration-ou-native-clock-loops) consists of three individually executed addresses $30$. Its instruction arcs are not replaced by the constant arc joining the whole word's endpoints. Retain its $L=(1+i+j+k)/2$, $H_{30}(q)=LqL$ and connection $\alpha=\langle q^{-1}dq,i\rangle$. Put $v=(i+j+k)/\sqrt3$. Since $L=e^{\pi v/3}$ and $L^3=-1$, the vertices from $1$ are $1,L^2,L^4,1$; the three shortest directed arcs concatenate to

$$
q(s)=e^{sv},\quad 0\le s\le2\pi,\qquad
\alpha(q'(s))=\frac1{\sqrt3},\qquad J=\frac{2\pi}{\sqrt3}.
$$

Each leg has angular length $2\pi/3$ and endpoint overlap $-1/2$. The raw endpoint is still $1$, and the word acts identically on every input. The right fiber action is $q\mapsto qe^{i\phi}$, so the horizontal lift is $\widetilde q(s)=q(s)e^{-is/\sqrt3}$: its connection value is $1/\sqrt3-1/\sqrt3=0$. Retaining this lift through $N$ consecutive traversals of the base path gives

$$
h_N=e^{-iNJ},\qquad H_i(h_N)=h_Ni\bar h_N=i.
$$

These are four different objects: the connection integral $NJ$, the full horizontal carrier $h_N$, the constant terminal ray $i$, and parallel transport of tangent vectors. Round $S^3$ Levi-Civita transport around this complete great circle is the identity: the unit tangent along the circle returns to itself, and the two constant vectors perpendicular to its plane remain parallel. Tangent transport on the projected sphere belongs to another tangent bundle; its reading does not automatically supply an executable full quaternion. Repeatedly reading the numerical value $J$ supplies neither copies nor a phase gate.

**An existing fixed word converts the full carrier.** Given $h_N$, execute addresses $1\to30$. The preceding address formulas and $L^2=-\bar L$ give the full endpoint map

$$
\begin{aligned}
K(q)&=H_{30}(H_1(q))=qL^2=-q\bar L,\\
H_i(K(h_N))&=h_N(\bar L iL)\bar h_N
 =h_Nk\bar h_N\\
&=\cos(2NJ)k+\sin(2NJ)j.
\end{aligned}
$$

Thus, in the same $X=k,Y=j,Z=-i$ frame, the converted pure state is $\tau_{2NJ}$, rather than $\tau_{-NJ}$. The conversion uses two fixed endpoint actions, without a variable slope, reversed loop or arbitrary-angle control. One existing chiral right gate $q\mapsto q\bar L$ gives the same ray; we consistently charge two addresses below. This conversion must act on the full carrier: $h_N$ and $h_Ne^{i\chi}$ have the same input Hopf ray but output phases differing by $-2\chi$. For example, $1,i$ both have input ray $i$ and convert to $k,-k$, respectively. Consequently $K$ does not descend to a map depending only on the input Hopf ray; its four-dimensional formula does not automatically define a qubit channel. The allowed overall sign $h_N\mapsto-h_N$ leaves the output unchanged. Without a retained horizontal carrier, raw $30^{3N}$ followed by $K$ always gives $H_i(K(1))=k$, independently of $N$.

**Finite positive-index compilation with explicit constants.** Given a rational tolerance $0<\varepsilon\le1$ and target $e^{i\theta}$, suppose the selector supplies a rational number of turns $\widehat y$ with $2\pi d_{\mathbb T}(\widehat y,\theta/(2\pi))\le\varepsilon/4$, where $d_{\mathbb T}(x,y)=\min_{a\in\mathbb Z}|x-y-a|$. A finite computation produces a positive integer $N\le Q<672/\varepsilon$ such that

$$
d_{\rm ang}(2NJ,\theta)<\frac\varepsilon2,
\qquad |e^{2iNJ}-e^{i\theta}|<\frac\varepsilon2,
\qquad d_{\rm ang}(a,b)=2\pi d_{\mathbb T}(a/(2\pi),b/(2\pi)).
$$

Here is the complete construction. Starting from $(U_0,V_0)=(1,0)$, iterate

$$
U_{r+1}=7U_r+12V_r,\qquad V_{r+1}=4U_r+7V_r.
$$

Choose the first $U_r\ge48/\varepsilon$ and set $Q=U_r,P=2V_r$. The recurrence preserves $U_r^2-3V_r^2=1$, odd $U_r$ and even $V_r$, hence $\gcd(P,Q)=1$. For $r\ge1$, $1/2<V_r/U_r<1/\sqrt3$, so consecutive $U$ values have ratio below $7+4\sqrt3<14$. First crossing therefore gives $48/\varepsilon\le Q<672/\varepsilon$. Put $\beta=2/\sqrt3$. The strict estimate is

$$
0<\beta-\frac PQ
=\frac{2}{\sqrt3 Q(Q+\sqrt3 V_r)}<\frac1{Q^2}.
$$

The last inequality follows from $V_r>Q/2$. Round the rational $Q\widehat y$ to a nearest integer $k$, allowing either choice at a tie, and reduce $k$ modulo $Q$. Solve $PN\equiv k\pmod Q$ by the Euclidean algorithm, choosing $1\le N\le Q$; residue zero corresponds to $N=Q$. Then

$$
\begin{aligned}
d_{\mathbb T}(N\beta,\widehat y)
&\le N|\beta-P/Q|+\frac1{2Q}<\frac3{2Q},\\
d_{\rm ang}(2NJ,\theta)
&<\frac{3\pi}{Q}+\frac\varepsilon4
\le\left(\frac\pi{16}+\frac14\right)\varepsilon
<\frac\varepsilon2.
\end{aligned}
$$

Here $2NJ=2\pi N\beta$. Chord length is bounded by the shorter arc length, proving the second conclusion. All comparisons, rounding and modular inversion use finite rational or integer arithmetic. Each recurrence step multiplies $U$ by at least seven, so threshold search terminates too. This proves the $O(1/\varepsilon)$ loop count under the declared fixed-loop controls; density alone supplies no such bound. For comparison, if the $M+1$ candidate angles from at most $M$ loops cover the entire circle with angular radius $a<\pi$, interval length forces $M+1\ge\pi/a$. This is a full-circle covering lower bound; it is not a worst-case lower bound on the actual discrete RH phase support.

**Signed occurrences, ties and limits.** The selector receives the batch's retained original occurrence $o$, without redrawing it. Decode the target through the circle value

$$
z(\gamma)=\frac{\gamma^2-1/4+i\gamma}{\gamma^2+1/4},
$$

which has no branch jump. For nonzero $\gamma$ this is $e^{i\theta_o}$; a negative sign takes its conjugate, and multiplicity labels remain separate. Its speed along the real $\gamma$ axis is $|z'(\gamma)|=1/(\gamma^2+1/4)\le4$. A signed height certificate of error at most $\varepsilon/32$, followed by a rational-turn circle approximation of angular error at most $\varepsilon/8$, therefore supplies the compiler's $\varepsilon/4$ input certificate. Rounding acts only on the obtained rational $\widehat y$; no decision whether the true phase lies exactly on a grid boundary is required. At $\gamma=0$ the circle formula extends continuously to $-1$, represented by $\theta=\pi$; no actual nontrivial zero has this ordinate. As $|\gamma|\to\infty$, $z\to1$. A certificate $|\gamma|\ge8/\varepsilon$ permits target approximation zero since $|\theta|\le1/|\gamma|\le\varepsilon/8$. Every original occurrence still retains its mass and record.

The turn computation after a rational height proxy can also be made fully finite. Put $B=\lceil128/\varepsilon\rceil$ and approximate $\arctan x$ on $|x|\le1$ by $S_B(x)=\sum_{a=0}^B(-1)^a x^{2a+1}/(2a+1)$, whose alternating-series remainder is at most $1/(2B+3)$. Take rational $\widehat\pi=4S_B(1)>3$; the lower bound follows from $S_7(1)>3/4$ and increasing odd partial sums. For $|x|>1$ use $\arctan x=\operatorname{sgn}(x)\pi/2-\arctan(1/x)$, where $x=1/(2\widehat\gamma)$. Substitute $S_B$ and $\widehat\pi$, then multiply by two. The resulting rational angle $\widehat\theta$ has error at most $3\varepsilon/128$, and $|\widehat\pi-\pi|\le\varepsilon/64$. Thus $\widehat y=\widehat\theta/(2\widehat\pi)$ has angular error relative to the proxy target at most $\varepsilon/32+\varepsilon/48=5\varepsilon/96<\varepsilon/8$. We used $|\theta|\le\pi<4$ and $\widehat\pi>3$; a zero proxy instead gives $\widehat y=1/2$ directly. This is one explicit algorithm for the required rational-turn certificate, with no exact real comparison.

Compilation also covers the target $\theta=0$. Since $N\beta$ is never an integer for positive integer $N$, that target is not hit exactly. If zero loops are allowed, $N=0$ gives it exactly. Tolerance $\varepsilon=0$ is outside the finite compilation result; finite exact hits at other actual targets have not been established either. An occurrence label, RH and a formal real expression do not themselves supply a height certificate. Denote its acquisition cost by $C_{\rm occ}(o,\varepsilon)$; no uniform time or bit-complexity bound over unbounded heights has been supplied.

**Clocks, drift and cost.** Ideal compilation specifies $3N$ raw-path addresses and two conversion addresses per copy, totaling $3N+2<2016/\varepsilon+2$. A declared clock of $\tau$ per address gives $(3N+2)\tau$. This is the path-instruction schedule; any additional time for horizontal tracking, resets and certificates must be charged separately. If the raw round $S^3$ instruction arcs run at angular speed $w>0$, the loop portion takes $2\pi N/w$, with conversion time charged separately. The horizontal path has speed $|v-i/\sqrt3|=\sqrt{2/3}$ in the unit parameter, hence length $2\pi N\sqrt{2/3}$; speeds on different paths cannot silently be identified as one physical clock. The negative overlaps lie outside the positive-overlap domain of $-c\log\cos a$, so its small-arc estimates cannot price this fixed loop.

One explicit noise model adds a right fiber-angle error $\Delta_r$, with $|\Delta_r|\le\eta$, to the ideal horizontal terminal on each loop. Let the common reference's fiber-angle error be at most $\sigma_0$, and conversion and final-state calibration contribute complex Bloch-coordinate error at most $\kappa$. If these certificates hold for the emitted states, triangle inequalities and phase doubling give, per copy,

$$
|z_{\rm out}-e^{i\theta_o}|
\le E:=\min\left(2,\frac\varepsilon2+2Q\eta+2\sigma_0+\kappa\right).
$$

Coherent drift of one sign can accumulate as $N\eta$. Independent centered random errors obey a different bound: if each $\Delta_r$ has mean zero and variance at most $\sigma^2$, then $\mathbb E|\sum_r\Delta_r|\le\sigma\sqrt N$, giving mean coordinate error at most $\varepsilon/2+2\sigma\sqrt Q+2\sigma_0+\kappa$, capped at two. This conclusion requires the declared independence; noise in other directions needs a separate state certificate. For example, $\eta\le\varepsilon/(8Q)$ and $2\sigma_0+\kappa\le\varepsilon/4$ give the deterministic bound $E\le\varepsilon$. The required per-loop accuracy tightens as $Q$ grows. Calibration cost $C_{\rm cal}(\eta,\sigma_0,\kappa)$ and the horizontal device's cost are charged separately. No noise floor, optimality or physical speedup has been proved here.

**Composition with the full original-law consumer.** The remaining `MODEL` producer map is precisely

$$
(o,\varepsilon,\text{common reference},\text{fresh reset})
\longmapsto N(o,\varepsilon)
\longmapsto h_{N(o,\varepsilon)}
\mathrel{\mathop{\longmapsto}^{K}}\rho_{o,j,\ell}.
$$

The middle step must track the horizontal lift along the same base loop, preserve the full terminal carrier and reference, and retain fiber phase between loops. It cannot relabel the raw gate endpoint as the horizontal endpoint. Since $H_{30}(qe^{i\chi})$ generally differs from $H_{30}(q)e^{i\chi}$, applying the same addresses directly to the previous horizontal terminal does not ensure the same base loop. Each local copy reruns the whole process from the same calibrated initial fiber, uses the same original occurrence, and is delivered before the hidden rotor. Cloning or reusing an unknown state after readout is not part of this contract; a conversion that consumes the carrier requires fresh preparation. Conditional on the occurrence and any declared common calibration variable, resets must give a product state, or use the [joint-error certificate for correlated inputs](#mirror-arc-qomega-route-correlated-precision) instead. A ray, a measured integral or ordinary endpoint gates alone do not implement this middle producer map.

For $t\ge2$ and a nonempty active set, if every copy has the uniform certificate $E$ and the stated conditional product property, the [preparation-precision result](#mirror-arc-qomega-route-preparation-precision) gives directly

$$
\left|\frac{\mathbb EX_{\rm p}}{g_t}-\lambda_n\right|
\le\frac{L_n E}{2A},\qquad
X_{\rm p}\in\left\{c-\frac{T_n}{4A},c+\frac{T_n}{4A}\right\}.
$$

Each active harmonic $j$ uses $j$ fresh processes, hence at most $j(3Q+2)$ production addresses, in addition to the existing local readout and $t$ route probes. $C_{\rm occ}$, finite selection arithmetic, each reset, reference preservation, horizontal tracking and $C_{\rm cal}$ are distinct costs; address count cannot replace them. Both literal payoff endpoints still occur, and variance remains $T_n^2/(16A^2)-(\mathbb EX_{\rm p}-c)^2$. The finite-original-mass formula still contains $a_0m_R+\sum_j a_j\sum_{\mathcal O_R}p_oh_j(o)$. Thus first letting $R\to\infty$, then $E\to0$ at fixed $n,b,t,A$, the preceding omitted-moment bounds and bounded convergence give the ideal first and second moments. No tail deletion, postselection, operational reweighting or target-value coefficient enters. Empty active sets and $t=1$ retain the preceding constant or zero scores.

This full-carrier route still requires a horizontal-carrier device beyond the registered endpoint controls, with a preserved common reference and repeatable reset, whose output after the same fixed $K$ meets the two-coordinate and conditional product certificates; $C_{\rm cal}$ and its actual clock must also be charged. Finite compilation has settled how many ideal fixed loops approximate a decoded target. We next give a different, explicitly specified joint-operation model on the same base path that writes the loop phase directly into a probe. Its input is a controlled projector operation, rather than previously supplied unknown phase copies.

## All-branch controlled projector preparation on the same loop

<a id="mirror-arc-qomega-route-controlled-projector-copy"></a>

**Can a specified coherent model turn the loop phase into relative-phase copies with finitely many operations?** `ARGUED / MODEL` It can do so to a finite certified accuracy. Along the complete curve $q(s)=e^{sv}$, $0\le s\le2\pi$, supply a phase-fixed controlled projector dilation at each sample and retain every branch. With $M$ samples per loop and $m$ loops, the exact probe coordinate is computed below and approaches $e^{imJ}$ with an explicit finite error. Here $m$ denotes the loop count; harmonic order remains $j$. This probe reads the phase with weight one and does not pass through the old full-attitude converter $K$, so its phase is not doubled. Every added joint control, common reference, path sample and occurrence-precision certificate is an explicit `MODEL` input. The channel and error proofs are manual deductions, with no new Lean verification claim.

**Specify the systems on which the operations act.** The signal $S$, probe $C$ and each step's flag $E_a$ are ordinary complex qubits. A right-handed signal Pauli frame associates the quaternion axes $(i,j,k)$ with $(\sigma_x,\sigma_y,\sigma_z)$. Put

$$
\begin{aligned}
G&=(\sigma_x+\sigma_y+\sigma_z)/\sqrt3,\qquad R(s)=e^{-isG},\\
P_0&=|\psi_0\rangle\langle\psi_0|=(I+\sigma_x)/2,\\
|\psi(s)\rangle&=R(s)|\psi_0\rangle,\qquad
P(s)=R(s)P_0R(s)^\dagger.
\end{aligned}
$$

This is the same projected curve $H_i(q(s))$: its Bloch vector rotates through $2s$ about $v$ and has constant axial component $1/\sqrt3$. Thus $s=0$ to $2\pi$ includes **both** traversals of the projected circle, and $R(2\pi)=I$. Choose integers $M\ge1,m\ge0$, set $h=2\pi/M$, $N=mM$, and use in order $P_a=P(rh)$, where $r=1+((a-1)\bmod M)$, $1\le a\le N$, with $Q_a=I-P_a$. The sample family is independent of the occurrence; the occurrence selects only the loop count.

Each $E_a$ starts freshly in $|0\rangle$. The separately supplied known joint gates are

$$
\begin{aligned}
W_a&=P_a\otimes I_{E_a}+Q_a\otimes X_{E_a},\\
U_a&=\Pi_0\otimes I_{SE_a}+\Pi_1\otimes W_a,
\qquad \Pi_c=|c\rangle\langle c|_C.
\end{aligned}
$$

The relations $P_aQ_a=0$ and $X_{E_a}^2=I$ prove that both gates are unitary. Their specification fixes the branch phases of $W_a$ and its phase relative to the idle arm, rather than just the ordinary signal channel. The complete word is $U_N\cdots U_1$, with the earliest action on the right. For a history $e\in\{0,1\}^N$, put $A_{a,0}=P_a,A_{a,1}=Q_a$ and $K_e=A_{N,e_N}\cdots A_{1,e_1}$. The complete isometry on fresh flag inputs is

$$
\begin{aligned}
|0\rangle|\psi\rangle&\longmapsto|0\rangle|\psi\rangle|0^N\rangle,\\
|1\rangle|\psi\rangle&\longmapsto|1\rangle\sum_eK_e|\psi\rangle|e\rangle,
\qquad \sum_eK_e^\dagger K_e=I.
\end{aligned}
$$

For completeness, sum over the last flag first and successively use $P_a+Q_a=I$. At $N=0$, use empty products and the unique empty history. For an arbitrary input in control blocks, $\sigma=(\sigma_{cd})_{c,d=0}^1$, tracing all flags gives exactly

$$
\sigma\longmapsto
\begin{pmatrix}
\sigma_{00}&\sigma_{01}K^\dagger\\
K\sigma_{10}&\Lambda(\sigma_{11})
\end{pmatrix},\qquad
K=K_{0^N},\quad \Lambda(D)=\sum_eK_eDK_e^\dagger.
$$

This is a completely positive trace-preserving map, without conditioning on any flag result. Only the all-zero history interferes with the idle arm. Every other history remains in $\Lambda$ and retains its probability mass.

**Exact phase, mixedness and orientation.** Initialize $|+\rangle_C\langle+|\otimes P_0$. Since $G^2=I$ and $\langle\psi_0|G|\psi_0\rangle=1/\sqrt3$, each consecutive pair of lifts obeys

$$
\begin{aligned}
\langle\psi(s+h)|\psi(s)\rangle
&=f:=\cos h+i\sin h/\sqrt3,\\
KP_0&=f^NP_0,\qquad z_{m,M}=f^N,\\
\rho_C(m,M)&=\frac12
\begin{pmatrix}1&\overline{z_{m,M}}\\z_{m,M}&1\end{pmatrix},\\
\operatorname{Tr}(\rho_CX_C)+i\operatorname{Tr}(\rho_CY_C)&=z_{m,M}.
\end{aligned}
$$

Successive projector multiplication leaves these consecutive inner products, and each loop ends at $|\psi(2\pi)\rangle=|\psi_0\rangle$, proving the second line. The signal is also disturbed: consecutive Bloch axes have dot product $k_M=1-(4/3)\sin^2h$, and unread projection projects the Bloch vector onto the new axis at each step. Thus $\Lambda(P_0)=(I+k_M^N\sigma_x)/2$, taking the empty product $k_M^0=1$ at $N=0$. The four blocks of the joint $CS$ output are $P_0/2,\overline zP_0/2,zP_0/2,\Lambda(P_0)/2$. In the pure dilation retaining the flags, the active arm is

$$
z|\psi_0\rangle|0^N\rangle+
\sqrt{1-|z|^2}|F\rangle,
\qquad |F\rangle\perp\mathcal H_S\otimes|0^N\rangle.
$$

Define normalized $F$ only when its coefficient is nonzero. The other histories carry the visibility loss; normalizing a selected history would remove it incorrectly. For $m>0,M\ge3$, $|z|^2=[1-(2/3)\sin^2h]^N<1$. The probe eigenvalues are $(1\pm|z|)/2$, so the finite output is strictly mixed. At $m=0$ the probe is $|+\rangle$; $M=1,2$ sample only $P_0$ and give $z=1$, missing the intermediate geometry. The nontrivial pure phase state is obtained in the fine-sampling limit.

The oriented cap area for both traversals is $\Omega=4\pi(1-1/\sqrt3)$, so the spinor phase $-\Omega/2\equiv J\pmod{2\pi}$ agrees with $f^{mM}\to e^{imJ}$ at fixed $m$. The sign can also be checked directly: the quaternion $h_m=e^{-imJi}$ is represented here by $e^{imJ\sigma_x}$, acting on $\psi_0$ as $e^{imJ}$. Reversing chronological orientation conjugates $z$. The old $K$ converts a full attitude by conjugation and produces $2mJ$; here the relative coefficient between control arms is $mJ$. The fixed alignment from probe $X_C,Y_C$ to consumer $X,Y$ must be calibrated. Dephasing spent flags in their computational basis leaves this reduced output unchanged when they never interact again; dephasing $C$ erases the relative coefficient.

**A finite uniform error bound.** Let a sign variable $B\in\{\pm1\}$, used solely in the algebraic proof, have mean $1/\sqrt3$. Then $f=\mathbb Ee^{ihB}$ and $\operatorname{Var}B=2/3$. The inequality $|e^{ix}-1-ix|\le x^2/2$, applied after centering, gives $|f-e^{ih/\sqrt3}|\le h^2/3$. Telescoping factors of modulus at most one gives

$$
|z_{m,M}-e^{imJ}|
\le\min\left(2,\frac{4\pi^2m}{3M}\right),\qquad
D(\rho_C,\tau_{mJ})=\frac12|z_{m,M}-e^{imJ}|.
$$

The trace-distance equality follows from the difference's eigenvalues $\pm|z-e^{imJ}|/2$. The algebraic variable $B$ adds no apparatus noise assumption.

**Finite loop selection for the phase of weight one.** Given rational $0<\varepsilon\le1$, the occurrence reader supplies rational turns $\widehat y$ at circle distance at most $\varepsilon/32$ from $\theta_o/(2\pi)$. Starting at $(D_0,F_0)=(1,0)$, iterate

$$
D_{r+1}=2D_r+3F_r,\qquad F_{r+1}=D_r+2F_r.
$$

Take the first $D=D_r\ge8/\varepsilon$ and put $F=F_r$. The identity $D^2-3F^2=1$ gives $\gcd(D,F)=1$. For $r\ge1$, $1/2\le F/D<1/\sqrt3$ and $D_{r+1}/D_r<4$. Search therefore terminates, $8/\varepsilon\le D<32/\varepsilon$, and

$$
0<\frac1{\sqrt3}-\frac FD
=\frac1{\sqrt3 D(D+\sqrt3 F)}<\frac1{3D^2}.
$$

Round rational $D\widehat y$ to its nearest integer $k$ with a fixed tie rule, solve $mF\equiv k\pmod D$, and take $0\le m<D$. Then

$$
\begin{aligned}
d_{\mathbb T}(m/\sqrt3,\widehat y)&<\frac1{3D}+\frac1{2D}=\frac5{6D},\\
d_{\rm ang}(mJ,\theta_o)&<\frac{5\pi}{3D}+\frac{\pi\varepsilon}{16}
\le\frac{13\pi\varepsilon}{48}<\varepsilon.
\end{aligned}
$$

All steps use finite integer or rational arithmetic, without deciding whether the true phase is exactly on a boundary. The preceding rational-turn algorithm run with tolerance $\varepsilon/2$ supplies this input: signed height error at most $\varepsilon/64$ gives total angular error at most $\varepsilon/8$, hence turn error below $\varepsilon/32$. Acquisition still costs $C_{\rm occ}(o,\varepsilon/64)$. The circle value $z(\gamma)$ preserves the sign; negative ordinates select conjugate targets and multiplicity labels remain separate. Its continuous target at $\gamma=0$ is $-1$, and its high-height limit is $1$, without a branch jump. Allowing $m=0$ hits the zero-angle target exactly; positive $m/\sqrt3$ is never an integer. Zero tolerance and finite exact hits at other targets are not proved here.

**Combining sampling, reset and phase-reference errors.** For a rational coordinate tolerance $0<E\le1$, put

$$
\varepsilon=E/3,\qquad B_E=\lceil96/E\rceil,\qquad
M=\left\lceil\frac{4(22/7)^2B_E}{E}\right\rceil.
$$

Every occurrence uses the same $M$ and sampled path, selecting only $m<B_E$. Since $\pi<22/7$, mesh error is below $E/3$ and selection error below $E/3$; each copy uses at most $N\le B_EM$ controlled calls. Let the joint signal/probe initialization have trace-distance error $d_0$, each independent fresh flag preparation or replacement have half-diamond error at most $r$, each controlled gate have operator-norm error at most $\nu$ relative to its specified phase, sample projectors obey $\|\widetilde P_a-P_a\|\le d_P$, and final reference alignment have error $d_f$. These certify the actual relevant systems; half-diamond norm means $\|\cdot\|_\diamond/2$ and includes arbitrary retained spectators.

The inequality $\|W_P-W_{\widetilde P}\|\le2d_P$, the bound of half-diamond distance of unitary conjugations by unitary operator distance, channel contraction and successive triangle inequalities give actual-to-ideal finite-circuit probe distance at most

$$
d=d_0+N(r+\nu+2d_P)+d_f,
\qquad
|z_{\rm out}-e^{i\theta_o}|
\le\min\left(2,\varepsilon+\frac{4\pi^2m}{3M}+2d\right).
$$

The $2d$ bound also covers errors leaving the equator: test the norm-one Pauli observable along the difference of the two transverse coordinates and use trace duality. Taking $d_0,d_f\le E/48$ and each of $r,\nu,2d_P$ at most $E/[24(B_EM+1)]$ gives $d\le E/6$ and total coordinate error at most $E$. A parameter error $|\Delta s|\le\xi$ gives $d_P\le\sqrt{2/3}\xi$, because $\|P'(s)\|=\sqrt{2/3}$. Systematic relative active-arm phase belongs in $\nu$, rather than being dismissed as a global phase. A quantum memory serving as reference requires the corresponding joint-channel error including the reference-return condition below in place of the relevant gate error. An ideal external classical frame is a separately specified model. Calibration of averaged marginals alone supplies neither certificate.

The deterministic bound needs no stepwise noise independence. Separately, in a model of independent mean-zero scalar active-arm phase errors, independent also of the process, per-step variance at most $\sigma^2$ gives $|\mathbb Ee^{i\Delta_a}-1|\le\sigma^2/2$. Product telescoping bounds the additional averaged coordinate error by $N\sigma^2/2$. This is neither a bound for arbitrary stochastic gate errors nor a noise floor.

**Actual resources and clocks.** The specified dilation needs $N=mM$ controlled operations, $N$ clean flag inputs, one fixed $P_0$ preparation and one $|+\rangle_C$ preparation per copy. The full unitary realization retains $N$ flags and two data qubits; tracing each spent flag immediately is equivalent. Reusing one flag requires its initial preparation and $N-1$ unconditional replacements; returning it clean adds one further replacement. A discarded bath may retain information, without unitary restoration of all environments. Any memory or bath used again belongs in the certificate. At $N=0$ no flag is needed. The sample table has $M$ entries with $\lceil\log_2M\rceil$ bits per index, and the control schedule can cycle. The full-gate conjugation decomposition uses at most $N$ fixed couplings and $2N$ signal rotations, all added model operations.

If a sequential clock assigns $\tau_U$ to each controlled operation and $\tau_E$ to each clean flag input, this portion costs $N(\tau_U+\tau_E)\le B_EM(\tau_U+\tau_E)$. Temporarily measuring each $C$ in elapsed time, the complete sequential account is

$$
\begin{aligned}
T_{\rm copy}={}&T_{\rm init}+N(\tau_U+\tau_E)
+C_{\rm occ}+C_{\rm select}\\
&+C_{\rm sample}+C_{\rm cal}+C_{\rm reference}+T_{\rm align}.
\end{aligned}
$$

Here $T_{\rm init}$ includes fresh signal/probe preparation or reset for each copy, $C_{\rm select}$ is finite selection arithmetic, and the other terms pay for certificates, sample calibration and the reference process. A separately executed native scaffold adds $3m$ addresses, costing $3m\tau$ at $\tau$ per address; under a separately declared raw-arc angular speed $w$, its loop portion is $2\pi m/w$. Neither raw-path clock prices the added couplings, nor can either be replaced by the positive logarithmic clock undefined on these negative-overlap arcs. The sufficient model call bounds are $m=O(E^{-1}),M=O(E^{-2}),N=O(E^{-3})$, with no optimality, physical speedup or uniform runtime over unbounded heights. No device-cost bounds for $C_{\rm cal}$, $C_{\rm sample}$, $C_{\rm reference}$ or $C_{\rm occ}$ attaining these accuracies are supplied.

**Composition with the same full original-law Li consumer.** Conditional on the same occurrence $o$, repeat the circuit $j$ times on product initial systems, environments with no feedback and fixed independent controls. Tracing each local environment gives exactly $\rho_C(m(o),M)^{\otimes j}$. This repeats a known preparation, rather than cloning an unknown state. A conditional product and coordinate certificate on every branch of a shared classical calibration variable also suffice. When a finite quantum reference is reused, a single-output marginal theorem cannot replace a joint return or reset certificate.

Under this premise, put $h_j(o)=\operatorname{Re}\prod_{\ell=1}^jz_{o,j,\ell}$. Keep $v_j=2^{1-j}$, $T_v=T_n$ and $w_j=|a_j|/(v_jT_n)$; telescoping gives $|h_j-C_j|\le\min(2,jE)$. Every signed analytic occurrence and multiplicity keeps $p_o=A/(b^2+\gamma_o^2)$, and the persistent mark is not redrawn within a batch. Use the returned even-subset sign to select one tangent, and share one independent octant rotor across the batch. Retain the $H_{\rm fin}$ detector, original labels, fair kernel ties, equal route priors and comparison with route truth after the guess. Then

$$
\begin{aligned}
X_{\rm p}&=c+\frac{T_n\operatorname{sgn}(a_J)}{2A}(U-1/2)
\in\{c-T_n/(4A),c+T_n/(4A)\},\\
\mathbb E[X_{\rm p}\mid o]&=\frac{g_t}{2A}\left(a_0+\sum_{j\in I_n}a_jh_j(o)\right),\\
\left|\mathbb EX_{\rm p}/g_t-\lambda_n\right|&\le\frac{L_nE}{2A}.
\end{aligned}
$$

Each $j$ needs at most $jB_EM$ added controlled calls, plus the original consumer's $j$ local measurements, $j-1$ selector bits and $t$ route probes. Both payoff endpoints still occur, with variance $T_n^2/(16A^2)-(\mathbb EX_{\rm p}-c)^2$ and equality in the upper bound precisely when the mean is $c$. The finite-original-mass formula is still

$$
\mathbb E[X_{\rm p}\mathbf1_{\{O\in\mathcal O_R\}}]
=\frac{g_t}{2A}\left(a_0m_R+
\sum_{j\in I_n}a_j\sum_{o\in\mathcal O_R}p_oh_j(o)\right).
$$

With $B_{\rm score}=c+T_n/(4A)$, omitted first and second moments are at most $B_{\rm score}\epsilon_R$ and $B_{\rm score}^2\epsilon_R$. First let $R\to\infty$; then at fixed $n,b,t,A$ let $E\to0$. The preceding bounded-convergence argument gives the ideal first and second moments. There is no operational cutoff, postselection, reweighting or coefficient using the unknown answer. At $n=1,b=1/2$ use constant $g_t/(2A)$ without a producer; at $t=1$ use zero score without dividing by $g_1$, and omit other zero coefficients according to the original active set. If the actual outputs instead have only a correlated joint certificate, use the preceding $\Gamma_j$ bound; marginal accuracy cannot be substituted into the product conclusion.

## Source boundary for joint operations and reset

<a id="mirror-arc-qomega-route-coherent-source-boundary"></a>

**Which source operations suffice, and which joint information remains unspecified?** `ARGUED / MODEL` The [read/write contract in *Quantum Geometry*](https://github.com/the-omega-institute/trureturing-books/blob/484a02c6a690b647dd63639e48ce01cbfce8c67c/books/quantum-geometry/en/ch34-s21-perception-action-holonomy.md#sec-ch34-21-1) supplies unread pinching, WRITE selected by stored classical records, apparatus steering and common frame changes. Its reset example explicitly supplies $\mathcal R_0(A)=\operatorname{Tr}(A)|0\rangle\langle0|$. Each mathematical contract has a definite role, but selection by classical records has not specified coherent control's off-diagonal blocks.

At one step $P$, the literal dilation requires the fresh-flag isometry $|0\rangle\psi\mapsto|0\rangle\psi|0\rangle$, $|1\rangle\psi\mapsto|1\rangle(P\psi|0\rangle+Q\psi|1\rangle)$. However, provided spent environments never feed back, the producer needs only a weaker retained $CS$ channel. Put $B_P=\Pi_1\otimes Q$ and $A_P=I-B_P$. Then

$$
\begin{aligned}
\Phi_P(\sigma)&=A_P\sigma A_P+B_P\sigma B_P,\\
\Phi_P\!\begin{pmatrix}D_{00}&D_{01}\\D_{10}&D_{11}\end{pmatrix}
&=\begin{pmatrix}
D_{00}&D_{01}P\\PD_{10}&PD_{11}P+QD_{11}Q
\end{pmatrix}.
\end{aligned}
$$

The complementary projectors $A_P,B_P$ have ranks three and one. This is **joint two-outcome pinching**: coherence within the three-dimensional complement must survive, rather than splitting that complement into three classical outcomes. The formula follows by tracing $E$ in the fresh-flag dilation. Each later step acts only on current $CS$ and a new flag and therefore commutes with tracing every old flag. Induction gives the same retained $CS$ output for the entire finite word, including correlations with any retained spectator. A genuine joint READ of $\{A_P,B_P\}$ therefore suffices. An unrestricted Toffoli on arbitrary flag inputs outside the fresh $|0\rangle_E$ domain is unnecessary, as is retaining a full dilation in an apparatus satisfying this reduced contract.

One identity covers the whole path family and both traversals:

$$
U_{P(s)}=(I_C\otimes R(s)\otimes I_E)U_{P_0}
(I_C\otimes R(s)^\dagger\otimes I_E).
$$

The channel $\Phi_{P(s)}$ has the corresponding conjugacy identity. In the $P_0,Q_0$ basis, $U_{P_0}$ flips $E$ exactly when $C=1,S\in Q_0$, identifying the literal model's fixed coupling. Multiplying $R(s)$ and its inverse by matched scalar phases cancels those phases exactly, leaving $P(s)$ and both joint formulas unchanged. The separate datum is the **active arm's phase relative to the idle arm**.

To prove source non-implication, even additionally granting every ordinary $SE$ unitary channel permits replacing $W_P$ by $e^{i\chi}W_P$ without changing that channel or either classical branch. Its controlled extension instead has $01$ block $e^{-i\chi}D_{01}P$ and the conjugate factor in the $10$ block. These are valid completely positive trace-preserving extensions. On the actual first-step input $|+\rangle\langle+|\otimes P_0$,

$$
p(s)=\operatorname{Tr}(P(s)P_0)
=1-\frac23\sin^2s\ge\frac13.
$$

The choices $\chi=0,\pi$ give probe marginal distance $p(s)$ and retained $CS$ distance $\|P_0P(s)\|_1=\sqrt{p(s)}$. The latter follows by diagonalizing the difference through the singular values of its off-diagonal block $P_0P(s)$. Thus the ambiguity affects a reached input. In any nonempty finite word, step phases multiply $z$ by $e^{i\sum_a\chi_a}$; inserting $\pi$ at one step reverses nonzero $z$. Dephasing the control gives another extension with the same classical branches. These examples show that the restricted source contracts do not determine the joint coherent action; they do not contradict the model explicitly granting $U_P$. A separate grant of arbitrary joint channels on composite systems, or of this joint READ, itself supplies the additional model capability.

The [native bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/484a02c6a690b647dd63639e48ce01cbfce8c67c/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-4) act on quaternions as $q\mapsto aq\bar b$, with six-bit classical addresses; the source has not bound them to independent $C,S,E$ tensor ports. A single ray is not automatically a suitable carrier for every gate: take $G(q)=Lq\bar L$. Then $H_i(1)=H_i(i)=i$, but $G(1)=1,G(i)=j$ and the output readings are $i,-i$. The source also includes paired references and joint singlet readout, so no assumption that all operations are local is licensed, nor does finite endpoint closure rule out path holonomy. The conclusion is that the carrier and coherent extension have not been source-instantiated, rather than physical nonimplementability.

**What does the source's local reset already prove?** Once $E$ is identified as the local port of $\mathcal R_0$, expand any spectator state as $\omega_{AE}=\sum_{a,b}\omega_{ab}\otimes|a\rangle\langle b|$. Then

$$
(\operatorname{id}_A\otimes\mathcal R_0)(\omega_{AE})
=\operatorname{Tr}_E(\omega_{AE})\otimes|0\rangle\langle0|.
$$

Thus replacement exactly decouples even entangled inputs, and half-diamond error $r$ automatically bounds correlated-input error by $r$. No additional axiom of spectator decoupling after this reset is needed. It neither restores a different already-correlated reference $R$ nor certifies absence of feedback from a reused bath.

The finite mixed output illustrates why returning a reference marginal is insufficient. Write its spectral decomposition as $\rho=\lambda_+\rho_++\lambda_-\rho_-$, with orthogonal pure eigenstates and $\lambda_\pm=(1\pm|z|)/2$. A reference can retain one bit drawn with these weights and emit the same selected eigenstate on each call. Both its own marginal and every emitted marginal are correct, but two outputs have state $\lambda_+\rho_+^{\otimes2}+\lambda_-\rho_-^{\otimes2}$. For $O=\rho_+-\rho_-$, the joint $O\otimes O$ mean is one, whereas the product output gives $|z|^2<1$. Exact pure marginals force a product in the limiting boundary case, where this witness does not apply.

For a concrete repeated-use realization, one sufficient joint certificate is

$$
\frac12\left\|\widehat{\mathcal G}_a\circ\mathcal I_\eta
-\mathcal I_\eta\circ\mathcal G_a\right\|_\diamond\le e_a,
\qquad \mathcal I_\eta(D)=D\otimes\eta_R.
$$

Here $R$ lists all reused memory, $\mathcal G_a$ is the ideal retained channel with required replacements, and actual $\widehat{\mathcal G}_a$ includes the corresponding reference action. This certifies both correct coherent action and reference decoupling from arbitrary spectators. Contraction and successive triangle inequalities bound the whole finite word and then $j$ preparation runs by initial error plus $\sum_a e_a$, including reset and preparation steps. Full diamond-domain control is sufficient; a proved invariant containing all reached joint inputs permits the same certificate on that domain and its spectator correlations alone. A discarded bath never used again need not return to its initial state; reused memory must be included.

The finite phase-copy map and original-law consumer are therefore composed within the explicit coherent model on the same loop. Native tensor encoding, a phase-fixed joint coupling or joint READ, and a reusable reference process with actual costs remain uninstantiated. The next useful source task is to check **one actually proposed native joint port** for $D_{01}P,PD_{10}$, coherence in the rank-three complement and the reference-return certificate over the finite horizon, together with its costs. That evidence would decide whether the existing producer applies to the port. In the absence of new port or process evidence, this source analysis ends at the precise boundary above; assuming the same controlled interface again cannot establish an endogenous physical source or a unified theory.
