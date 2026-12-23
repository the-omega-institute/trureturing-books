# Finite Li Estimation and Phase Access

A bounded native route score estimates each fixed Li coefficient under the full original persistent zero-occurrence law. A finite Fejer identity cancels the inverse-square sampling weight exactly. Pure phase copies provide exact attenuated harmonics, with quadratic copy order in the harmonic for each fixed visibility strictly between zero and one. At an unknown mixed radius with a known positive floor, finitely many local measurement settings instead give a uniform approximation: harmonic error $\epsilon$ and phase error $\delta_\phi$ produce Li-mean bias at most $(S_n\epsilon+L_n\delta_\phi)/(2A)$. Below we prove the effect, actual moments and a finite RMS guarantee for independent complete batches, retaining all signs, multiplicities and postguess scoring records.

How does the fixed native $30^3$ loop supply the inputs? A specified all-branch controlled projector model gives finite mixed copies on the same path. Separating radius and argument yields a sufficient $O(\delta_\phi^{-2})$ call count per copy at a fixed radius floor; the existing near-pure coordinate certificate and its cubic call budget remain valid. A distinct route, given a full horizontal quaternion carrier with preserved common reference, approximates any circle target with angular error below $\varepsilon/2$ using fewer than $672/\varepsilon$ loops, followed by two fixed native conversion addresses. The [complete preparations and source boundaries](appendix-g-fixed-loop-phase-production.md) form one companion topic. Raw endpoints, a single Hopf ray, ordinary READ and classical WRITE retain their actual interfaces. Mathematical deductions are `ARGUED`; actual preparation, references and readout remain `MODEL`.

When calibration or apparatus depends on retained history, [Conditional Li Scores and Reusable Memory](appendix-g-conditional-li-history.md) proves deterministic finite-horizon drift and martingale bounds for this same score and transfers risk through complete-process distance. Actual conditional calibration and all-memory return have distinct explicit contracts.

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

The [effective occurrence source centered at zero](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-parameters) computes a name of $A=A_b$ and samples the original law exactly from the actual completed $\xi$ function: uniformly relative to any Cauchy name of $b>0$, and autonomously for computable $b$. Labels are explicitly $(\sigma,k)$, retaining every analytic multiplicity, without a $\lambda_n$ input or cutoff. Actual fair bits and their conditional independence from apparatus/memory remain `MODEL` inputs. The exact nominal $J$ lottery is a separate existing contract; deciding $b=1/2$ or its zero support from an arbitrary name is not supplied.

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

Any event in a finite $N$-copy instrument pulls back to an input effect $0\le E\le I$. Use the normalized Dicke states $|D_k\rangle=\binom{N}{k}^{-1/2}\sum_{x\in\{0,1\}^N:|x|=k}|x\rangle$, where $|x|$ is Hamming weight. The input is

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

### Exact heralded preparation of harmonic phase states

<a id="mirror-arc-qomega-route-exact-harmonic-preparation"></a>

`MODEL / ARGUED` Given the pure same-occurrence phase states of $S$, define $P_{N,j}$ as the largest uniform probability with which an instrument on $N$ copies prepares the exact pure output $(|0\rangle+e^{ij\theta}|1\rangle)/\sqrt2$, for integer $j\ge1$. Here success is flagged, failure arbitrary, and the probability is the same at every actual occurrence. Equivalently one may require a worst-case guarantee over the whole circle. Write $p_k=2^{-N}\binom Nk$ on $0\le k\le N$ and zero otherwise. Then

$$
P_{N,j}=1-\sum_{r=0}^{j-1}\left|\sum_{\ell\ge0}(-1)^\ell p_{r+\ell j}\right|.
$$

This equals $\Pr(\tau_j\le N)$, where $\tau_j$ is the first time a fair simple random walk from zero reaches either $-j$ or $j$. One fixed sequential quantum protocol attains this optimum for every $N$ simultaneously and has mean consumption $j^2$, the optimal worst-phase expected copy cost over the full circle. In particular $P_{N,j}=0$ for $N<j$, $P_{j,j}=2^{1-j}$, and $P_{N,1}=1$ for $N\ge1$. If $j\ge2$ is fixed and $N\ge1$, put $\eta_j=\cos(\pi/(2j))$. The exact failure exponent follows from

$$
\eta_j^N\le1-P_{N,j}\le j\eta_j^N.
$$

The theorem also gives a sharp quadratic copy threshold in the high-harmonic regime. As $j\to\infty$ with $N/j^2\to\alpha>0$,

$$
1-P_{N,j}\longrightarrow
S(\alpha)=\frac4\pi\sum_{m=0}^\infty
\frac{(-1)^m}{2m+1}\exp\left[-\frac{\pi^2(2m+1)^2}{8}\alpha\right].
$$

The limit is the survival probability up to time $\alpha/8$ of Brownian motion with generator $\partial_x^2$, starting at zero and killed at $\pm1/2$. Thus for each required success $0<v<1$, the minimum $N$ satisfies $N/j^2\to\alpha_v$, where $S(\alpha_v)=1-v$.

**Finite-copy proof.** The symmetric input vector is $\sum_{k=0}^N\sqrt{p_k}z^kD_k$, $z=e^{i\theta}$. Every exact success Kraus operator sends this vector to $f(z)(|0\rangle+z^j|1\rangle)$ for some polynomial $f$. Indeed the two output component polynomials satisfy $g_1(z)=z^jg_0(z)$ at the infinitely many distinct actual phases, so the identity holds everywhere. Its degree implies $\deg f\le N-j$. If success is constant at the actual phases, the corresponding trigonometric polynomial extends as the same constant. In the full-circle worst-case problem, averaging input rotations and compensating by output rotations of $j$ times the angle preserves exactness and makes the probability constant, at least the original worst-case value.

More directly, write each multiplier as $f_\nu(z)=2^{-1/2}\sum_k c_{\nu,k}z^k$ and put $t_k=\sum_\nu |c_{\nu,k}|^2$. The average success is $\sum_k t_k$ by Fourier orthogonality. The diagonal entries of the success effect in the Dicke basis are $(t_k+t_{k-j})/(2p_k)$. Conversely every feasible diagonal choice admits the fixed Kraus operators, for $0\le k\le N-j$,

$$
K_k=\sqrt{t_k/(2p_k)}\,|0\rangle\langle D_k|
+\sqrt{t_k/(2p_{k+j})}\,|1\rangle\langle D_{k+j}|.
$$

Here $t_k\ge0$ is that branch's uniform probability and is zero outside the indexing range. Summing their diagonal squared effects, the entire success operation is trace nonincreasing exactly when $t_k+t_{k-j}\le2p_k$ for $0\le k\le N$. The optimum maximizes $\sum_k t_k$. A square root of the complementary effect completes the instrument. Gour and Spekkens give the number-shift Kraus form and single-shift optimum, and Marvian and Spekkens give the general stochastic $U(1)$-covariant transformation criterion, Corollary 27 and Section IX.A. [Gour and Spekkens, Lemma 2 and Theorem 5](https://doi.org/10.1088/1367-2630/10/3/033023) · [Marvian and Spekkens](https://doi.org/10.1088/1367-2630/15/3/033001)

The constraints split into disjoint paths with vertex capacities $p_{r+\ell j}$ and edge amounts $t_{r+\ell j}/2$. Each edge consumes equal mass from both parity classes, so the total edge mass is at most the smaller parity mass. Writing the two parity masses as $a_r,b_r$, the total success is at most $\sum_r2\min(a_r,b_r)=1-\sum_r|a_r-b_r|$.

**Optimal sequential realization.** Keep an accumulator in the state $\psi(k\theta)=(|0\rangle+z^k|1\rangle)/\sqrt2$, initially the known state $\psi(0)=|+\rangle$. Apply CNOT with the accumulator as control and a fresh phase copy as target, then measure the target in the computational basis. Outcome zero leaves $\psi((k+1)\theta)$, and outcome one leaves $\psi((k-1)\theta)$ up to the common scalar phase $z$. Both outcomes have probability $1/2$ at every phase and after every past outcome. Stop when $k=\pm j$ and apply the fixed Pauli $X$ at $-j$. This is a phase-independent instrument whose success by budget $N$ is the hitting probability $\Pr(\tau_j\le N)$.

To identify this probability, define $\delta_N(r)=\sum_{\ell\in\mathbb Z}(-1)^\ell p_{r+\ell j}$ for integral $r$. The binomial recursion gives $b_N(s)=[b_{N-1}(s-1)+b_{N-1}(s+1)]/2$, where $b_N(s)=\delta_N((N+s)/2)$ on sites with $s\equiv N\pmod2$. At $s=j$ and $s=-j$, whenever their parity permits them, binomial reflection $k\mapsto N-k$ pairs summands with opposite signs, giving zero boundary values. Initially $b_0$ equals the mass at zero in $-j<s<j$. Uniqueness of this killed-walk recursion therefore gives $b_N(s)=\Pr(S_N=s,\tau_j>N)$ on the interior, where $S_N$ is the walk position. Since $\delta_N(r+j)=-\delta_N(r)$, select one representative of every residue with $-j\le2r-N<j$. Interior values are nonnegative, and any boundary value is zero. Thus $\sum_r|\delta_N(r)|=\Pr(\tau_j>N)$, attaining the capacity upper bound.

The walk has finite mean stopping time because every block of $2j$ steps has a positive exit chance uniformly over its current interior position. The equations $m(k)=1+[m(k-1)+m(k+1)]/2$ with $m(\pm j)=0$ give $m(k)=j^2-k^2$. For any exact full-circle stopping protocol, completing by step $N$ defines an $N$-copy success instrument by padding unused inputs. Its circle-average success is at most $P_{N,j}$. The tail-sum formula and Tonelli give circle-average expected cost at least $\sum_{N\ge0}\Pr(\tau_j>N)=j^2$, and worst-phase expected cost is at least that average. The single sequential realization attains equality.

**Fixed and growing harmonic order.** Put $\delta_r=\sum_{\ell\ge0}(-1)^\ell p_{r+\ell j}$ and $z_s=\exp(i(2s+1)\pi/j)$, $0\le s<j$. Then $\sum_r\delta_r z_s^r=((1+z_s)/2)^N$. Inversion of this finite Fourier transform gives $\delta_r=j^{-1}\sum_sz_s^{-r}((1+z_s)/2)^N$. The triangle inequality in either direction yields the failure bounds, since the maximum modulus of $(1+z_s)/2$ is $\eta_j$.

For growing $j$, index the roots by signed odd integers $h\in(-j,j]$. With $x=(r-N/2)/j$, write

$$
j\delta_r=\sum_{\substack{h\ {\rm odd}\\-j<h\le j}}
\cos^N\left(\frac{\pi h}{2j}\right)e^{-i\pi hx}.
$$

For each fixed $h$, $\log\cos(\pi h/(2j))=-\pi^2h^2/(8j^2)+O_h(j^{-4})$. The bound $\cos y\le e^{-y^2/2}$ for $|y|\le\pi/2$ and $N/j^2\to\alpha>0$ dominate all summands by a summable Gaussian independent of $j$ for large $j$. The displayed functions therefore converge uniformly in $x$ to the continuous antiperiodic function $F_\alpha(x)=\sum_{h\ {\rm odd}}e^{-\alpha\pi^2h^2/8}e^{-i\pi hx}$. The absolute value has period one, so the Riemann sum of $|j\delta_r|/j$, over an interval of length one with any starting point, converges to the integral of $|F_\alpha|$ over one period. On $(-1/2,1/2)$, the series is the Dirichlet heat kernel from zero: the normalized even eigenfunctions are $\sqrt2\cos((2m+1)\pi x)$, and the odd eigenfunctions vanish at zero. Positivity gives the integral as the heat survival mass, whose termwise integration gives $S(\alpha)$. The survival is continuous, strictly decreasing from one to zero, since the killed Brownian transition density is positive inside the interval and a path can exit in every positive additional time. Monotonicity in $N$ follows by discarding an input, so the diffusive limit at $\alpha_v-\varepsilon$ and $\alpha_v+\varepsilon$ squeezes the least copy count to the stated constant.

**Exact coins and simultaneous quadratures.** The same $P_{N,j}$ is the optimal full-circle worst-case or equal-success probability for an exact conditional cosine coin. To prove the upper bound, let its success and signed-success probabilities be $s,h$. The identity $h=s\cos(j\theta)$ extends to the circle. At angles $\pi l/j$ the successful sign must equal $(-1)^l$. Average the inputs separately over the even and odd grid indices $l=0,\ldots,2j-1$. Let $v_a=\sum_{k\equiv a\ ({\rm mod}\ 2j)}\sqrt{p_k}D_k$. The two resulting states decompose into mutually orthogonal residue blocks $r=0,\ldots,j-1$, with unnormalized vectors $v_r+v_{r+j}$ and $v_r-v_{r+j}$. This follows by summing the roots of unity in the two grids. In block $r$ their common squared norm is $a_r+b_r$ and their inner product is $a_r-b_r$. A no-error sign measurement can be compressed to each block. In an isometric dilation the two vectors have mutually orthogonal successful parts, so their inner product equals the inner product of their failure parts. Cauchy–Schwarz and the arithmetic-geometric mean give mean failure at least $|a_r-b_r|$ in this block. Summing gives the same converse as for exact phase production. The sequential pure-state output followed by $X$ measurement attains it. This coin converse also bounds the worst-phase expected copy cost of a stopping instrument that is exact on the full circle by $j^2$ from below, using the same finite-grid mean in the tail-sum argument.

After the successful pure-state preparation the receiver can choose whether to measure $X$ or $Y$. Requiring both signs $A,B\in\{\pm1\}$ in one success event, with conditional means $\cos(j\theta),\sin(j\theta)$, changes the threshold to $2j$ and the first-threshold optimum to $4^{1-j}$. Independence of the two signs is unnecessary for the converse. For any successful outcome $(a,b)$, positivity forces every measurement amplitude to vanish at the $j$ roots of $z^j=-a$ and the disjoint $j$ roots of $z^j=-ib$. The two marginal identities extend from the actual support. Thus each amplitude is divisible by $(1+az^j)(1-ibz^j)$, proving the degree bound. At $N=2j$ the joint probabilities are $4d_{ab}(1+a\cos(j\theta))(1+b\sin(j\theta))$ with $d_{ab}\ge0$. Comparing both cosine marginals makes the common success $s$ a constant-plus-sine function, and comparing both sine marginals makes it a constant-plus-cosine function. Therefore $s$ is constant and all four $d_{ab}$ equal one $d$. The coefficient vectors of the amplitudes occupy Dicke levels $0,j,2j$ with coefficients proportional to $1,a-ib,-iab$. Summing the four effects gives diagonal entries $4d/p_0,8d/p_j,4d/p_{2j}$. Consequently $s=16d\le\min(4p_0,2p_j)=4^{1-j}$, since $\binom{2j}{j}\ge2$. Applying the first-threshold phase preparation separately to two fresh $j$-copy blocks and measuring $X$ on one and $Y$ on the other attains the bound.

**Success restricted to the actual RH phases.** The support of the signed zero phases is narrow, and allowing nonconstant success strictly improves the preceding minimax objective on that support. For $N=3,j=2$, let $c=\inf_o\cos(\theta_o)$. The first positive ordinate $\gamma_1>14$ gives $c=(4\gamma_1^2-1)/(4\gamma_1^2+1)>3/5$. The exact optimum of the pure-state support-specific problem is $3(1+c)/8=3\gamma_1^2/(4\gamma_1^2+1)$, attained by the single success operator

$$
A=|0\rangle\left(\tfrac{\sqrt3}{2}\langle D_0|+\tfrac12\langle D_1|\right)
+|1\rangle\left(\tfrac12\langle D_2|+\tfrac{\sqrt3}{2}\langle D_3|\right).
$$

Its rows are orthonormal and its success is $3(1+\cos\theta)/8$. For the converse, the linear multipliers of the normalized target have coefficient Gram matrix $H\succeq0$ of size two, and success is $v^\dagger H v$ for the column $v=(1,z)^\top$. If the normalized target multiplier has coefficients $c_{\nu,0},c_{\nu,1}$, then $H_{ab}=\sum_\nu\overline{c_{\nu,a}}c_{\nu,b}$. The success effect on levels $0,1$ is $\begin{pmatrix}4H_{00}&4H_{01}/\sqrt3\\4H_{10}/\sqrt3&4H_{11}/3\end{pmatrix}$, and on levels $2,3$ the capacity scalings are reversed. Complex conjugation and Dicke reversal compensated by output $X$ both reflect the phase, so averaging preserves feasibility and cannot decrease the minimum over the signed support. This reduces $H$ to $\begin{pmatrix}x&y\\y&x\end{pmatrix}$ with $x\ge|y|$. Replacing $y$ by $|y|$ preserves the two effect-block spectra and improves success on the support. The effect blocks have largest eigenvalue $(8x+4\sqrt{x^2+3y^2})/3$. For $x>0$ put $u=y/x\in[0,1]$. The objective is at most $(3/2)(1+cu)/(2+\sqrt{1+3u^2})$. Its derivative has the sign of $c(2\sqrt{1+3u^2}+1)-3u$, nonnegative because $3u/(2\sqrt{1+3u^2}+1)$ increases to $3/5$. The optimum is $u=1$, $x=3/16$, realized by $A$ above. The full-circle value at these copy counts is $1/2$. [First zero enclosure](appendix-a-window-cutoffs-and-path-memory.md)

**Use in the full-law Li estimator.** At a fixed setting $j$ measuring $X$ on the prepared successful spinor gives the full conditional cosine and measuring $Y$ gives the sine. Returning a fair sign on failure yields the all-run cosine visibility $P_{N,j}$. Alternatively, run the sequential instrument to its first boundary at the same occurrence and selected setting, using exactly $j^2$ copies in expectation. Repeating fixed $N$-copy blocks at the same occurrence and setting gives mean $N/P_{N,j}$ for $P_{N,j}>0$. This operation keeps the original occurrence law and harmonic lottery. If each fresh block redraws the occurrence, accepting only successes weights the original occurrence law by the success function. Even constant success at a fixed harmonic can change the lottery weights when settings are redrawn. For the nonconstant three-copy filter above, the completed success-fair cosine mean is $3\cos(2\theta)/8+3[\cos\theta+\cos(3\theta)]/16$. The uniform-visibility score requires a constant multiple of the selected harmonic. Retaining the occurrence and setting through the sequential walk avoids both changes. The theorem concerns pure-state production and assumes that the collective instrument and fresh copies are supplied.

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

This effect belongs to the established covariant phase-measurement framework. D'Ariano, Macchiavello and Perinotti, *Optimal phase estimation for qubits in mixed states*, Phys. Rev. A **72**, 042327 (2005), [DOI:10.1103/PhysRevA.72.042327](https://doi.org/10.1103/PhysRevA.72.042327), [Section II, Eqs. (4), (9)–(10), (16)–(20)](https://ar5iv.labs.arxiv.org/html/quant-ph/0411133#S2), give covariant seed POVMs and their cosine moment. The pure symmetric-space instance here is directly $M(d\phi)=(|e_\phi\rangle\langle e_\phi|+P_{\rm sym}^{\perp})d\phi/(2\pi)$, where $|e_\phi\rangle=\sum_{k=0}^Ne^{ik\phi}|D_k\rangle$ and $P_{\rm sym}^{\perp}$ projects onto the nonsymmetric complement. Fourier orthogonality gives $\int M=I$ and $\int\cos(j\phi)M(d\phi)=H_{N,j}$. We prove the finite-copy bounds and Li-score consequences below, without borrowing a bound from that paper's asymptotic numerical results.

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

### A uniform finite readout at unknown mixed radius

<a id="mirror-arc-qomega-route-mixed-radius-effect"></a>

**Can an unknown radius bounded away from zero still carry a readable higher phase harmonic?** `ARGUED / MODEL` It admits a uniform approximation. Given a known rational floor $0<r_*<1$, integer $j\ge1$ and rational $0<\epsilon_j<1$, the finite effect below receives only conditional tensor copies for the same occurrence and common reference,

$$
\rho(r,\phi)^{\otimes N_j},\qquad
\rho(r,\phi)=\frac{I+r\cos\phi\,X+r\sin\phi\,Y}{2},\qquad r_*\le r\le1.
$$

It reads neither the occurrence, actual radius, phase nor producer's selection record, and receives no unknown phase gate or additional phase-bearing ancilla. Every run returns a retained sign with exact mean $h_j(r)\cos(j\phi)$, where $1-\epsilon_j\le h_j(r)\le1$. The score never divides by the unknown $h_j(r)$; finite error remains a bias. A copy interface with a known positive real floor may supply a certified positive rational lower floor.

**Why not demand exact nonzero visibility independent of radius?** An event of a finite instrument pulls back to $0\le E\le I$, and a sign to the contraction $B=2E-I$; branches using at most $N$ copies can be padded with unused inputs. For binary strings $a,b$, direct matrix multiplication gives

$$
\langle a|\rho(r,\phi)^{\otimes N}|b\rangle
=2^{-N}r^{d(a,b)}e^{i(|a|-|b|)\phi},\qquad
c_k(r)=r^{|k|}P_k(r^2).
$$

Here $d(a,b)$ is Hamming distance, $c_k$ is the mean's Fourier coefficient, $|k|\le N$, and $\deg P_k\le\lfloor(N-|k|)/2\rfloor$: the distance is at least the weight difference in modulus and differs from it by an even integer. If the mean is independent of radius on a nondegenerate interval at every phase, each $c_k$ is constant on that interval. Polynomial identity makes it constant everywhere; at $r=0$ its value is zero for $k\ne0$. Thus such a mean is phase-independent, and exact $v\cos(j\phi)$ requires $v=0$. Requiring the identity at all actual zero phases for each radius in the interval still permits the earlier actual-support extension. A curve assigning just one unknown radius to each phase is outside this conclusion.

At a single known $r>0$, the existing $A_j$ has mean $2^{1-j}r^j\cos(j\phi)$, so nonzero exact visibility remains available. For $N<j$ there is no nonzero exact $j$-mode. At $0\le r<1$ the input is full rank: probability one forces $E=I$, which cannot give probability zero at another phase. Finite full visibility is therefore impossible. The preceding section proved the pure $j\ge2$ obstruction and $j=1$ exception. Zero copies give constants; including radius zero or permitting radii approaching zero makes uniform error below one impossible by continuity, and a fair sign attains one. Order $j=0$ is constant, $v=0$ needs no copies, and negative visibility follows by reversal; the singleton promise $r_*=1$ returns to the pure interface.

**How do finitely many settings retain just the desired harmonic?** Put

$$
k_j=\left\lceil\frac{4j^2}{r_*^2\epsilon_j}\right\rceil,
\quad N_j=2k_j,\quad
Q_j=\min\{2^q:2^q>N_j+j\},\quad \alpha_\ell=2\pi\ell/Q_j.
$$

Choose $0\le\ell<Q_j$ uniformly. Measure the first $k_j$ copies in $X_\alpha=\cos\alpha X+\sin\alpha Y$, and the other $k_j$ in $Y_\alpha=-\sin\alpha X+\cos\alpha Y$. For the respective plus counts $a,b$, define

$$
\begin{aligned}
W_{ab}&=(2a-k_j+i(2b-k_j))/k_j,\\
u(w)&=w/|w|\ (w\ne0),\qquad u(0)=1,\\
b_{\ell ab}&=\operatorname{Re}[e^{ij\alpha_\ell}u(W_{ab})^j],\qquad
q_{\ell ab}=(1+b_{\ell ab})/2.
\end{aligned}
$$

Return plus with the known probability $q_{\ell ab}$. A zero estimate is retained with probability $(1+\cos(j\alpha_\ell))/2$, without inferring the true phase. Let $\Pi_{\alpha,a,b}$ sum the local tensor eigenprojections with those counts; for each fixed $\alpha$ they are orthogonal and sum to $I$. Since $|b_{\ell ab}|\le1$,

$$
E_+=Q_j^{-1}\sum_{\ell,a,b}q_{\ell ab}\Pi_{\alpha_\ell,a,b},
\qquad E_-=I-E_+,\qquad B_j^{\rm mix}=2E_+-I
$$

are valid fixed binary effects and a self-adjoint contraction. Their positive square roots also give a finite instrument retaining every run.

In unrotated coordinates put $F(r,\psi)=\mathbb E_{r,\psi}u(W)^j$. Count probabilities are products of binomial probabilities with parameters $(1+r\cos\psi)/2$ and $(1+r\sin\psi)/2$, so $F=\sum_{d=-N_j}^{N_j}c_d(r)e^{id\psi}$. Reflection $\psi\mapsto-\psi$ replaces $b$ by $k_j-b$, conjugating $W,u(W)^j$, including the real zero convention. Thus $F(r,-\psi)=\overline{F(r,\psi)}$, and coefficient comparison makes every $c_d(r)$ real. The finite rotation average is

$$
\frac1{Q_j}\sum_{\ell=0}^{Q_j-1}e^{ij\alpha_\ell}F(r,\phi-\alpha_\ell)
=c_j(r)e^{ij\phi}=:h_j(r)e^{ij\phi}.
$$

The geometric sum retains only terms with $Q_j\mid(j-d)$; since $|j-d|\le N_j+j<Q_j$, precisely $d=j$ survives. Taking the real part proves the exact single-harmonic mean. The real polynomial $h_j(r)=r^jP(r^2)$ has $h_j(0)=0$. No unbiased nonlinear angle estimate has been assumed.

**Uniform error.** For $v=e^{i\psi}$ the conditional product law gives

$$
\mathbb EW=rv,\qquad \mathbb E|W-rv|^2=(2-r^2)/k_j.
$$

The triangle and reverse triangle inequalities give $|u(w)-v|\le2|w-rv|/r$; at zero the right side is two, so the bound still holds. The difference of two unit powers is at most $j$ times the difference of the bases. Consequently

$$
0\le1-\operatorname{Re}[\overline v^ju(w)^j]
=\tfrac12|u(w)^j-v^j|^2
\le\frac{2j^2|w-rv|^2}{r^2}.
$$

Take expectations and then average over $\psi=\phi-\alpha_\ell$; the left side is exactly $1-h_j(r)$. Therefore

$$
0\le1-h_j(r)\le\frac{2j^2(2-r^2)}{k_jr^2}
\le\frac{4j^2}{k_jr_*^2}\le\epsilon_j.
$$

The maximum error over phases is exactly $1-h_j(r)$, attained at $j\phi\in\pi\mathbb Z$. Full-visibility obstruction makes $h_j(r)<1$ for $r<1$, and also for pure inputs at $j\ge2$. Substituting $\epsilon_j=0$ does not give zero error. This finite Fourier average proves a product-input mean, without asserting a continuously covariant instrument on arbitrary inputs. The framework remains the covariant phase estimation cited above; this paragraph proves the unknown-radius uniform constants directly.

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

## Fixed-positive-radius production, scoring and complete costs

<a id="mirror-arc-qomega-route-fixed-radius-score"></a>

**How does the finite mixed output estimate the same Li coefficient?** Combine the proved mixed effect with the [producer's separate radius/argument certificate](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate). Uniformly over all original occurrences, the producer gives $r_o>r_*$ and $d_{\rm ang}(\phi_o,\theta_o)<\delta_\phi$, with common mesh $M_\phi$, selected loop count $m(o)<B_\phi$, and $P(o)=m(o)M_\phi<Q_\phi$ calls per copy. Copies arrive before the hidden rotor; the ideal joint input conditional on the same $o,j$ is $\rho(r_o,\phi_o)^{\otimes N_j}$. No radius limit toward one is required. Assume $t\ge2$ and a nonempty active set, abbreviate $g=g_t$, and retain the existing $a_j,S_n,L_n,c$.

The required mathematical occurrence reader is supplied by the [actual-zero rank enclosures](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-ranks): choose $m$ with $2^{-m}\leq\delta_\phi/128$ and take the midpoint of a [compact signed enclosure](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-records). This meets the cited producer's sufficient height accuracy. Its finite turn/selection proof is reused. Actual truth records, calibration, references, conditional product/joint-input certificates and their costs remain obligations of the realization.

Any known nominal table $0<v_j\le1$ can also be retained: after the mixed reading, keep its sign with probability $v_j$, otherwise return a fair sign, then use the original $T_v,w_j,X_v$. The ideal finite sign mean is $v_j f_j(o)$, where $f_j(o)=h_j(r_o)\cos(j\phi_o)$, giving

$$
|f_j(o)-C_j(o)|\le\min(2,\epsilon_j+j\delta_\phi).
$$

The phase term follows by integrating the derivative of cosine along a shortest lifted arc, including across the seam. One sign selects one tangent shared across all $t$ probes, which also share one independent uniform octant rotor with equal route priors. Preserve the original detector, labels and fair kernel ties. The detector receives neither $O,J$, copies, sign, counts, selection record nor route truth. Compare its guess with the retained true route only afterward to obtain $U$, and score using retained $J$. Every signed analytic occurrence and multiplicity is still sampled with its full original $p_o$; the mark is persistent within the batch, without failure filtering or reweighting.

**Actual joint error and actual mean.** Require the actual processing input to satisfy

$$
D(\widehat\rho_{o,j},\rho(r_o,\phi_o)^{\otimes N_j})\le\Gamma_j(o).
$$

Let $s_j(o)$ be the actual sign mean after nominal attenuation and $q_j(o)=\Pr(U=1\mid o,j)$. Bound the absolute differences $s_j-v_j\operatorname{Tr}(B_j^{\rm mix}\widehat\rho_{o,j})$ by $\nu_j$, and $q_j-(1/2+gs_j)$ by $\xi_j$. Trace duality for the contraction bounds mixed-effect error by $2\Gamma_j$. Define $y_j=(q_j-1/2)/(gv_j)$. Linear scoring and $T_vw_jv_j=|a_j|$ give the exact actual identities and bias bound

$$
\begin{aligned}
\mu_o:=\mathbb E[X_v\mid o]
&=\frac g{2A}\left(a_0+\sum_{j\in I_n}a_jy_j(o)\right),\quad \mu=\mathbb EX_v,\\
\left|\mu/g-\lambda_n\right|&\le\mathfrak b,\\
\mathfrak b&=\frac1{2A}\sum_{j\in I_n}|a_j|\mathbb E_p\left[
\epsilon_j+j\delta_\phi+2\Gamma_j+\frac{\nu_j}{v_j}+\frac{\xi_j}{gv_j}\right].
\end{aligned}
$$

With no residuals and common $\epsilon$, this is $(S_n\epsilon+L_n\delta_\phi)/(2A)$. The compensation uses known nominal $v_j$, never the unknown actual radius or $h_j(r_o)$. Taking $v_j=1$ retains the original $H_{\rm fin}$ lottery and radius $S_n/(4A)$; taking $v_j=1/2$ gives $T_v=2S_n$, without asserting exact half visibility for finite mixed outputs.

Put $R_v=T_v/(4A)$. Trialwise $X_v\in\{c-R_v,c+R_v\}$ and $(X_v-c)^2=R_v^2$, so

$$
\begin{aligned}
\operatorname{Var}(X_v\mid o)&=R_v^2-(\mu_o-c)^2,\\
\mathbb EX_v^2&=R_v^2+2c\mu-c^2,\qquad
\operatorname{Var}X_v=R_v^2-(\mu-c)^2\le R_v^2.
\end{aligned}
$$

These use the actual biased means; each variance bound is an equality precisely when its corresponding mean equals $c$. Under the ideal native channel, $1/2+gs_j\in(0,1)$, so both payoff endpoints occur with positive probability; their numerical values can be negative. The moment identities survive additional native errors. If $\xi_j<1/2-g$ at every selected setting, both endpoints still have positive probability; otherwise one may disappear.

For any finite original-occurrence set $F$, put $m_F=\sum_Fp_o$. Exactly,

$$
\mathbb E[X_v\mathbf1_{O\in F}]
=\frac g{2A}\left(a_0m_F+\sum_{j\in I_n}a_j\sum_{o\in F}p_oy_j(o)\right).
$$

The constant remains $a_0m_F$. The bound $|X_v|\le B_v:=c+R_v$ bounds omitted absolute first and second moments by $B_v(1-m_F)$ and $B_v^2(1-m_F)$. The finite Fejer identity also gives $0\le d_n/p_o\le(a_0+S_n)/(2A)$, bounding the omitted Li sum by $(a_0+S_n)(1-m_F)/(2A)$. Normalization makes $m_F\to1$ along any finite exhaustion, proving the full-law formulas without operational truncation. Then, at fixed score table, send the harmonic, phase and weighted residual errors to zero to obtain $\mu\to g\lambda_n$. Pointwise vanishing errors suffice too, by dominated convergence using $|y_j|\le1/(2gv_j)$. The moment identity gives second-moment convergence, and both centered means lie in $[-R_v,R_v]$, giving

$$
|\operatorname{Var}X_v-\operatorname{Var}X_{v,\mathrm{ideal}}|
\le2R_v|\mu-g\lambda_n|.
$$

**Why do mixed marginal certificates fail?** For genuine products, replacing factors still gives $\Gamma_j\le\min(1,\sum_{\ell=1}^{N_j}d_\ell)$, because all other density factors have trace norm one; target factors may be mixed. In contrast, for $0<r<1,N\ge2$, the joint state

$$
\Sigma=\frac{1+r}{2}\tau_\phi^{\otimes N}
+\frac{1-r}{2}\tau_{\phi+\pi}^{\otimes N}
$$

has every marginal exactly $\rho(r,\phi)$, but its two-site $X_\phi\otimes X_\phi$ mean is one, versus $r^2$ under the product target. Joint distance is therefore at least $(1-r^2)/2$. For odd $j$ this mixed effect has mean $rh_j(1)\cos(j\phi)$ on $\Sigma$, whose error from the target one at $\phi=0$ is at least $1-r$. A pure-target projector union bound cannot certify a mixed product. If radius, phase and joint-error promises hold on each branch conditional on a common classical calibration variable, prove the result on each branch and average. Reused quantum memory requires a genuine joint certificate.

The producer's [channel-error and joint reference-return proofs](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary) apply across all $N_j$ preparations and retained spectators. In particular, each copy obeys

$$
d_\ell\le d_{0,\ell}+P(o)(e_{\rm flag}+\nu_{\rm gate}+2d_P)+d_{f,\ell}.
$$

These are initialization trace distance, flag replacement half-diamond error, controlled-unitary operator error, projector operator error and final alignment trace distance, respectively. The difference $W_P-W_{\widetilde P}=(P-\widetilde P)\otimes(I-X)$ has norm at most $2d_P$. Expanding the difference of unitary conjugations, also with arbitrary spectators, bounds half-diamond distance by unitary operator distance; sequential contraction and triangle inequalities prove the displayed bound. Reused quantum references require the joint return contract across the whole batch and all memory, with errors summed stepwise. Returning the reference marginal alone is insufficient. Joint distance also covers actual outputs leaving the equator.

**A finite RMS guarantee.** Take $v_j=1$, $R=S_n/(4A)$. Separately supply $K\ge1$ independent identically distributed complete batches, each redrawing $O$ from its full original law and supplying independent systems and randomness. Then

$$
\widehat\lambda=(gK)^{-1}\sum_{k=1}^KX_k,\qquad
\mathbb E(\widehat\lambda-\lambda_n)^2
\le\mathfrak b^2+\frac{R^2}{g^2K}.
$$

For $\beta>\mathfrak b$, taking $K\ge\max(1,\lceil R^2/[g^2(\beta^2-\mathfrak b^2)]\rceil)$ suffices. Within-batch products do not imply between-batch independence, and increasing $K$ does not remove bias. Concretely, choose positive rationals $\epsilon,\delta_\phi$ between one half and the whole of $\min(1/2,A\beta/(2S_n))$ and $\min(1/2,A\beta/(2L_n))$, respectively. Ideal implementation then has bias at most $\beta/2$. Put $\zeta=\min(1,A\beta/(8S_n))$. Uniform certificates $\Gamma_j,\nu_j,\xi_j/g\le\zeta$ add bias at most $\beta/4$. Taking

$$
K\ge\max\left(1,\left\lceil\frac{S_n^2}{4A^2g^2\beta^2}\right\rceil\right)
$$

gives mean-square error at most $13\beta^2/16<\beta^2$, including those residuals. Here $\xi_j\le g<1/2-g$, so both endpoints retain positive probability. With $N_{\max}=\max_jN_j$, a sufficient product-implementation budget is $d_{0,\ell}+d_{f,\ell}\le\zeta/(2N_{\max})$ and $e_{\rm flag}+\nu_{\rm gate}+2d_P\le\zeta/(2N_{\max}Q_\phi)$. The previous bound gives $d_\ell\le\zeta/N_{\max}$ and then the required joint certificate. Acquiring these actual certificates still has a cost.

The [complete history-dependent argument](appendix-g-conditional-li-history.md#conditional-li-iid) retains this iid formula at its original strength and explains why adaptive drift requires cross terms.

**Count each resource, including all copies and batches.** Put $\overline N=\sum_jw_jN_j$. A selected batch consumes exactly $N_J$ mixed copies and $N_J$ local measurements. The ideal producer uses $P(O)=m(O)M_\phi$ calls per copy, so its exact batch count is $N_JP(O)$. Independence of $J,O$ makes its expectation $\overline N M_\phi\mathbb E_pm(O)\le\overline NQ_\phi$. Worst-case upper bounds for $K$ batches are

$$
\begin{aligned}
N_{\rm copies},N_{\rm local}&\le K N_{\max},\\
N_{\rm calls},N_{\rm clean}&\le K N_{\max}Q_\phi,\\
N_{\rm native}&=Kt.
\end{aligned}
$$

The expected call total is $K\overline N M_\phi\mathbb E_pm(O)$. At fixed $n,r_*$, even the producer portion has sufficient batch budget $O(\epsilon^{-1}\delta_\phi^{-2})$; the full account retains $N_J,K$. At fixed $b,A,t,r_*$, the RMS choices above make all logical counts polynomial in $n,1/\beta$, with additional constants involving $r_*^{-2}$ and $(1-r_*)^{-1}$. No total-cost comparison with the near-pure route follows.

These count phase copies, local measurements, controlled calls, clean flag inputs and native probes, respectively. By construction $N_j\le8j^2/(r_*^2\epsilon_j)+2$, and the least larger power of two satisfies $Q_j\le2(N_j+j)$.

The readout also uses $\log_2Q_J$ fair setting bits, two counters of $\lceil\log_2(k_J+1)\rceil$ bits each, and one output coin. Static readout tables have at most $\sum_j Q_j(k_j+1)^2$ known probabilities and $2\sum_jQ_j$ axis settings; the producer has one common $M_\phi$-entry sample schedule. Each probability has a finite expression using roots of unity, integers, square roots and integer powers, without a bit-complexity bound for calibrating algebraic probabilities. Rounding to the nearest dyadic of denominator $2^D$ permits a coin using $D$ fair bits, with sign-mean error at most $2^{-D}$ charged to $\nu_j$. The rounded mean no longer has a claimed exact single Fourier mode. Optional nominal attenuation additionally uses its keep coin and a fair sign on the other branch; $v_j=1$ needs neither. The original rotor and equal-prior route use three and one fair bits, with a fair guess on kernel ties. The original $O$ sampler and possibly nondyadic $J$ lottery retain their declared costs.

Across all $K$ batches there are also $\sum_{k=1}^K\log_2Q_{J_k}$ setting bits, $K$ output coins (or $KD$ fair bits for rounded implementation), $4K$ rotor/route bits and at most $K$ fair kernel guesses. Each batch resets two counters, performs $N_{J_k}$ count updates and draws $O,J$ once. The two counters can be reused between batches; optional attenuation coins are additional per batch when used.

Each production run initializes one signal and one probe and uses $P$ clean flag inputs. For $P>0$, a reused flag needs initial preparation and $P-1$ unconditional replacements; returning it clean adds one more. At $P=0$ no flag is needed. Producing and measuring copies sequentially while tracing spent flags needs at most three production qubits, or at most $t+3$ data qubits including the native probes, plus reference, readout apparatus and classical workspace. Storing all outputs first needs $N_J$ output qubits plus production workspace. Retaining every dilation can occupy $N_J(P+2)$ qubits, with native probes additional. These realizations have distinct environment-return conditions; a discarded bath never used again need not be restored.

Streaming classical workspace also holds a $\lceil\log_2Q_J\rceil$-bit setting index, the two counters above, a $\lceil\log_2|I_n|\rceil$-bit harmonic label, route/rotor/sign/guess records, and producer loop counters of $\lceil\log_2B_\phi\rceil$ and $\lceil\log_2M_\phi\rceil$ bits. Pell integers use $O(\log(1/\delta_\phi))$ bits; the original occurrence and its rational precision certificate have no supplied uniform length bound. Averaging scores can count the two endpoint outcomes, adding $O(\log(K+1))$ counter bits and representations or precision certificates for the known real coefficients. Static tables and working registers have separate storage costs.

Absence of a uniform length bound differs from an expectation statement. At fixed precision the [sign/rank and rational-enclosure code](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-records) has finite expected length, and every generation terminates. That bound covers neither a separately printed full analytic certificate, search workspace nor an arbitrary policy's retained transcript.

On declared sequential clocks, charge each actual controlled call and clean input at $\tau_U,\tau_E$. The running term is $\sum_{k,\ell}P(O_k)(\tau_U+\tau_E)$, plus each signal/probe initialization, final alignment, local reading, counter update, coin, native preparation/detection and postguess score. Charge one-time table construction and calibration when actually established. Charge $C_{\rm occ},C_{\rm select},C_{\rm sample},C_{\rm cal},C_{\rm reference}$ according to actual acquisition or maintenance of their certificates, sharing a cost across copies or batches only with certified reuse. The $\tau_U$ term already pays for the full controlled operation; decomposing it into a fixed coupling and two signal rotations replaces that term. A separately executed native scaffold adds $3m$ addresses per copy, or $2\pi m/w$ at raw-arc speed $w$; these are alternative clocks, and the positive logarithmic clock cannot price negative-overlap arcs. Logical calls do not price certificate, reference, calibration or unbounded-height record acquisition, so this is no physical runtime or speedup result.

The five actual charges must satisfy the [original-law and actual-history integrability contract](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-cost-integral). Logical call counts and the $H(p)+7$ fair-bit bound do not establish it. [Height-ordered sequential inversion](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-linear-cost) has infinite expected comparisons; this is a cost of that algorithm, rather than a lower bound for every exact sampler. Analytic-certification/provider growth and integrability of the actual apparatus costs still require separate bounds.

**Near-pure overlap and boundaries.** The existing collective-effect table already permits finite near-pure production: equatorial coordinate error $E$ gives one-copy pure-target distance $E/2$; genuine products give $\Gamma_j\le N_jE/2$, and the existing table gives normalized bias at most $E\sum_j|a_j|N_j/(2Av_j)$. The local parity route has the finer coordinate cancellation proved above. The fixed-radius route adds uniform coverage of $[r_*,1]$, without assuming a missing or more costly prior route. At $n=1,b=1/2$, use constant $g/(2A)$ without lottery, production or variance. At $n=1,b\ne1/2$, use just order one; at $b=1/2,n\ge2$, omit the truly zero top coefficient. At $t=1$, use zero score without division by $g_1$. A zero ideal conditional mean forces neither individual payoffs nor a biased mean to vanish. Fixed positive radius, positive error budgets, genuine joint inputs and the stated actual records are conditions of the finite guarantee.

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

**What do the finite random bits and record certificate cost?** Since $T_j$ has integer coefficients, the denominator of $q_{j,k}$ divides $2^{Dj+1}$. Let $m$ be the preceding largest active harmonic and put $R_D=mD+1$. An ideal nominal coin uses $R_D$ independent fair bits to draw $V$ uniformly in $\{0,\ldots,2^{R_D}-1\}$, returning plus exactly when $V<2^{R_D}q_{j,k}$. Every run is retained. There are at most $|I_n|K_D$ integer thresholds, each stored in $R_D+1$ bits. This excludes existing parameters, the grid convention and native apparatus. Actual randomness or execution error belongs in $\kappa_j$; nominal rational values do not certify it. Each batch adds one table coin and uses $t$ native probes, without phase copies. Three and one fair bits can choose the original octant rotor and equal-prior route, respectively, with the kernel guess still fair. Mathematical exact sampling of $O$ is supplied by the [named-width construction](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-sampler). Its actual fair bits and conditional freshness, together with the separately supplied exact $J$ lottery, retain their existing `MODEL` contracts. Arbitrary real $b$ may give nondyadic lottery weights, so this is not a finite worst-case bit or runtime bound for the whole apparatus.

Grid boundaries are rational. For $-1\le r<1$, the finite comparisons can be written as

$$
x_o\le r\quad\Longleftrightarrow\quad
\gamma_o^2\le\frac{1+r}{4(1-r)}.
$$

An exact label does not perform these comparisons. The preparation side must supply comparison certificates including ties, or the stated $\chi$-accurate estimate. For a nonnegative height approximation with error at most $\zeta$, the derivative of $x(r)=(r^2-1/4)/(r^2+1/4)$ on $r\ge0$ is $r/(r^2+1/4)^2$, maximized at $r=1/(2\sqrt3)$ with value $3\sqrt3/2$. This gives the certificate $\chi=(3\sqrt3/2)\zeta$; for a prescribed accuracy $\chi$, it suffices to have $\zeta\le2\chi/(3\sqrt3)$. A grid address takes $\lceil\log_2K_D\rceil$ bits. The producer still owes the actual cost of obtaining the records, comparisons and calibration certificates.

One can use the accuracy-estimate branch: the [total rank-enclosure construction](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-ranks) supplies a mathematical height approximation at any requested $\zeta>0$, for every unbounded rank. A nonnegative rational proxy then gives the stated $\chi$ certificate by this derivative bound. It does not decide equality of the true height to a grid boundary; this branch rounds the rational estimate and retains its error. Actual record acquisition, selection execution and calibration remain separately charged.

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

The raw endpoint of the fixed $30^3$ loop is $1$, whereas its full horizontal terminal is $h_m=e^{-imJi}$, $J=2\pi/\sqrt3$. Given that full carrier and a common reference, fixed addresses $1\to30$ convert it to $\tau_{2mJ}$; positive integer selection gives angular error below $\varepsilon/2$ using fewer than $672/\varepsilon$ loops. A single Hopf ray cannot execute this conversion. The [complete proof](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-fixed-loop-compiler) retains the path, Pell selector, finite height reader, drift bounds, original-law composition and costs of this distinct route.

## All-branch controlled projector preparation on the same loop

<a id="mirror-arc-qomega-route-controlled-projector-copy"></a>

A different specified joint operation uses $M$ projections per loop and $m$ loops on the same path, producing an equatorial mixed probe with exact coordinate

$$
z_{m,M}=(\cos(2\pi/M)+i\sin(2\pi/M)/\sqrt3)^{mM}.
$$

It reads the weight-one phase $mJ$, without the full-carrier route's phase doubling. Every flag history is retained. The [complete channel, finite coordinate error and existing near-pure composition](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-controlled-projector-copy) and [separate radius/argument certificate at a fixed floor](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-radius-argument-certificate) give two valid precision budgets for this same producer; the latter supplies this page's mixed readout.

## Source boundary for joint operations and reset

<a id="mirror-arc-qomega-route-coherent-source-boundary"></a>

The producer needs a phase-fixed controlled joint action, or a joint two-outcome READ preserving coherence within the rank-three complement. Ordinary READ, classical WRITE and six-bit native addresses have not specified that joint extension. Local replacement reset already decouples arbitrary spectators exactly; a reused quantum reference additionally needs a joint return certificate. The [complete source argument](appendix-g-fixed-loop-phase-production.md#mirror-arc-qomega-route-coherent-source-boundary) gives reached-input phase ambiguity, the mixed-marginal counterexample and the reference-return contract. These concrete contracts still determine the physical source and actual clocks of the finite construction.

## Exact harmonic sampling cost under the original Li law

<a id="mirror-arc-qomega-route-li-copy-allocation"></a>

`MODEL / ARGUED` Retain $O,J$ in the original full-occurrence experiment while the exact stopped harmonic walk supplies the selected pure phase output. The [pointwise stopped-cost converse](appendix-g-finite-trigram-channel-moments.md#ou-hopf-circle-joint-harmonics) proves that this output has optimal mean copy cost $j^2$ at every actual phase. For the existing one-selected-harmonic estimator, choose any positive independent weights $w_j$ on $I_n=\{j:a_j\ne0,\ j\ge1\}$ and put $g=g_t>0$. On obtaining the selected phase state, measure $X$ to supply the shared tangent coin in the existing native preparation. The same detector and postguess route record give $\mathbb E[U\mid o,j]=1/2+g C_j(o)$.

Write $c_0=a_0/(2A)$, $K=1/(16A^2g^2)$, and use the normalized score
$$
Y_w=c_0+\frac{a_J(U-1/2)}{2Agw_J},\qquad
H(w)=\sum_{j\in I_n}\frac{a_j^2}{w_j},\qquad C(w)=\sum_{j\in I_n}w_j j^2.
$$
The Fejér identity gives $\mathbb E[Y_w\mid o]=d_n(o)/p_o$ and $\mathbb E Y_w=\lambda_n$. Since $(U-1/2)^2=1/4$ on every run, $\mathbb E[(Y_w-c_0)^2]=K H(w)$ and $\operatorname{Var}(Y_w)=K H(w)-(\lambda_n-c_0)^2$. The scores are bounded for fixed $n,w$ and all moments are taken under the full original signed law. The expected supplied phase-copy count is $C(w)$.

Put $L=\sum_j j|a_j|$ and $R=\sum_j|a_j|/j$. The exact sharp cost–centered-second-moment bound and its equality allocation are
$$
C(w)\mathbb E[(Y_w-c_0)^2]\ge K L^2,\qquad
w_j^*=\frac{|a_j|}{jR},\qquad C(w^*)=L/R,\qquad H(w^*)=LR.
$$
Cauchy–Schwarz on $j\sqrt{w_j}$ and $|a_j|/\sqrt{w_j}$ proves the bound, with equality precisely at the displayed normalized weights. These weights depend only on the existing coefficients, without the unknown Li value. With $\delta=b^2-1/4$, direct summation gives $L=n(n^2-1)/3+2n|\delta|$ and $R=2(n\sum_{j=1}^{n-1}1/j-(n-1))+2|\delta|/n$. If each native probe also has declared relative price $\kappa\ge0$, replace $j^2$ by $j^2+\kappa t$ throughout the cost. The sharp allocation is then proportional to $|a_j|/\sqrt{j^2+\kappa t}$, and the centered product bound is $K(\sum_j|a_j|\sqrt{j^2+\kappa t})^2$. This uses a specified price per probe. Cost-aware allocation by square-root weights is established Monte Carlo methodology. [Giles](https://doi.org/10.1287/opre.1070.0496) · [Rhee and Glynn](https://doi.org/10.1287/opre.2015.1404)

For comparison with actual variance, set $q=(\lambda_n-c_0)^2/K=4g^2(2A\lambda_n-a_0)^2$, and $S=\sum_j|a_j|$. The normalized score mean gives $0\le q\le4g^2S^2<S^2$, using $g=g_t<1/2$. Let $Z(r)=\sum_j|a_j|/\sqrt{j^2+r}$. There is a unique $r\ge0$ satisfying $q=rZ(r)^2$, since $rZ(r)^2$ increases strictly from zero to $S^2$. The exact variance-cost optimum in this lottery class is
$$
w_j(r)=\frac{|a_j|}{Z(r)\sqrt{j^2+r}},\qquad
\min_w C(w)\operatorname{Var}(Y_w)=K\left(\sum_j\frac{|a_j|j^2}{\sqrt{j^2+r}}\right)^2 .
$$
Indeed $C(H-q)$ diverges at the simplex boundary with an omitted active coefficient. Its interior stationary equations are $j^2(H-q)-Ca_j^2/w_j^2+\eta=0$. Multiplication by $w_j$ and summation gives $\eta=Cq$, and hence $w_j(r)$ with $r=Cq/(H-q)$. Substitution gives $q=rZ^2$ and the stated value. Uniqueness of $r$ proves global optimality, including the single-active-index case directly. This benchmark uses the unknown Li mean through $q$. The optimum is a finite-support instance of Theorem 4 in [Rhee and Glynn](https://doi.org/10.1287/opre.2015.1404).

For fixed $b,A$ and fixed $t\ge2$, the elementary bound $\lambda_n=O(n\log(2+n))$ follows by splitting the zero sum at height $n$, using $d_n\le\min(2,n^2/[2(\gamma^2+1/4)])$ and Riemann–von Mangoldt counting. Hence $q=O(n^2\log^2 n)$ and $C(w)\le n^2$. Uniformly, $C(w)\operatorname{Var}(Y_w)\ge K L^2-Kn^2q$, while $w^*$ gives at most $K L^2$. Consequently the answer-independent allocation attains the sharp leading variance–copy product within this restricted class,
$$
\inf_w C(w)\operatorname{Var}(Y_w)\sim\frac{n^6}{144 A^2g^2}.
$$
The radius-optimal lottery $w_j=|a_j|/S$ gives product asymptotic to $n^6/(96A^2g^2)$ since $S=n(n-1)+2|\delta|$ and $\sum_jj^2|a_j|=n^2(n^2-1)/6+2n^2|\delta|$, using $q=O(n^2\log^2n)$. For a fixed RMS tolerance $\beta>0$, using $\lceil KH(w^*)/\beta^2\rceil$ independently supplied complete batches gives the same leading expected copy budget divided by $\beta^2$. It uses expected copy counts and a planned number of independent batches. If $I_n=\varnothing$, the score is constant with no phase cost. If $g=0$, the native target $g\lambda_n$ is zero and normalization by $g$ is unavailable.

### Cayley phase and ordinate clock

The Cayley input is $z_o=(\gamma_o+i/2)/(\gamma_o-i/2)$, with $z_o\to1$ at high positive ordinates. The fixed-base Landau limit and Riemann–von Mangoldt counting give, for each real $u\ne0$,
$$
\frac{1}{N_+(T)}\sum_{0<\gamma_o\le T}e^{iu\gamma_o}\longrightarrow0.
$$
Therefore the unit phases $e^{iu\gamma_o}$ do not converge along the positive ordinates. For a finite-copy exact success Kraus amplitude with two output coordinates $P_0(z),P_1(z)$, producing the pure ordinate-clock state would require $P_1(z_o)=e^{iu\gamma_o}P_0(z_o)$. If $P_0$ is identically zero, then $P_1$ is too. Otherwise $P_1/P_0$ is a rational function, defined on all sufficiently high positive distinct phases, whose modulus there is one. Its meromorphic limit at $z=1$ is then a finite unit number, contradicting the Landau conclusion. Every exact success amplitude is zero. The same holds at every finite stopping count by pulling that event back to a finite-input CP map, and a countable union proves that finite exact clock production has zero probability at each occurrence.

An additional supply of independent pure states with phase $u\gamma_o$ at the same original occurrence enables the harmonic walk directly. Its exact expected cost is $j^2$, since the Landau limit at all nonzero integer multiples of $u$ ensures infinitely many distinct clock phases. The original detector then gives $\mathbb E U=1/2+gF_b(ju)$, with $F_b(s)=\sum_o p_o e^{is\gamma_o}$ real by signed pairing. The statistic $(U-1/2)/g$ has exact mean $F_b(ju)$ and squared value $1/(4g^2)$. The [existing explicit-formula identity](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md) gives the slope jump of $F_b(ju)$ as a function of $u$ at $u=\log(m)/j$ equal to $jA\Lambda(m)/\sqrt m$. The extra phase-state source and native probes are declared resources of this experiment.

### Classical clock coins and the full-law cost

The fixed-base Landau limit applied to every nonzero integer multiple of $u$ gives equidistribution of $e^{iu\gamma}$ along positive occurrences by Weyl's criterion. For $0<v\le1$ let the target bit probability be $f_v(\gamma)=(1+v\cos(u\gamma))/2$. Any all-run instrument with a fixed finite copy cap has a continuous probability at the test input $\theta=0$. The two limiting target values $(1-v)/2$ and $(1+v)/2$ therefore force uniform probability error at least $v/2$, attained by a fair coin.

Allow now an almost-surely finite stopping count $T$ at every actual occurrence, and uniform probability error $\epsilon<v/2$. Put $r=v-2\epsilon$. The finite probabilities $a_N(\theta),b_N(\theta)$ of stopping by $N$ with output one or zero are nonnegative continuous effect probabilities. Each is bounded on the actual support by its final output probability. Taking the two opposite limiting target subsequences gives $a_N(0),b_N(0)\le(1-v)/2+\epsilon$, so $s_N(0)=\Pr_0(T\le N)\le1-r$. For $x_\gamma=\sin^2(\theta_\gamma/2)=1/(4\gamma^2+1)$, the trace distance of the $N$ input copies from their value at zero is $\sqrt{1-(1-x_\gamma)^N}\le\sqrt{Nx_\gamma}$. Therefore $\Pr_\gamma(T>N)\ge\max(0,r-\sqrt{Nx_\gamma})$. Summing this decreasing tail and comparing with its integral gives
$$
\mathbb E_\gamma T\ \ge\ \frac{r^3}{3x_\gamma}=\frac{r^3}{3}(4\gamma^2+1).
$$
Under the original weights, $p_o\mathbb E_o T$ is bounded below by a quantity tending to $4Ar^3/3>0$ along the infinitely many high occurrences. The full original-law expected copy count is infinite. For $v=1,\epsilon=0$, the finite stop effect annihilates $|+\rangle^{\otimes N}$ by positivity and hence is bounded by its complementary projection. This improves the tail bound to $(1-x_\gamma)^N$ and the mean bound to $1/x_\gamma$.

A classical bit can nevertheless have exact attenuated probability $f_v$ with almost-sure finite stopping at each occurrence for every $0<v<1$. Measuring each supplied copy in $X$ gives independent Bernoulli bits at $x_\gamma$. The function $G(x)=(1+v\cos((u/2)\sqrt{(1-x)/x}))/2$ is continuous for $0<x<1$ and stays between $(1-v)/2$ and $(1+v)/2$. Choose an integer $k$ with $2^{-k}\le(1-v)/2$, so $\min(G(x),1-G(x))\ge\min(x,1-x)^k$. The Keane–O'Brien Bernoulli-factory criterion yields an exact almost-surely finite classical factory on this domain. Taking $v=1-2\epsilon$ also gives arbitrary positive uniform probability error $\epsilon<1/2$ for the full-visibility clock bit. These factories obey the infinite original-law mean cost bound. [Nacu and Peres, statement of the Keane–O'Brien criterion](https://doi.org/10.1214/105051604000000549)
