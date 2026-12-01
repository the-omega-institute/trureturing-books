# H.2.1 Link Reflection Positivity for Native Circular-Arc Paths {#ou-native-pell-link-reflection}

`MODEL` Consider the 96-state rational unit Pell orbit from [the native shell calculation](appendix-a-rational-orthogonal-gates.md#ou-native-integral-clock-gap). Write $H$ for the 24 Hurwitz units. The odd-norm integral-prefix operator group $K$ consists of the maps $q\mapsto Aq\bar B$ with $A,B\in H$ and $A\bar B\in Q_8$, identifying $(A,B)$ with $(-A,-B)$. Equivalently it is the 96 even signed coordinate permutations, with both permutation and sign parity even. The orbit is free under $K$. The 32 integral native addresses are the pairs with sign triples of even Hamming distance, and they act by a three-cycle of coordinate slots. Both this alphabet and its inverses are preserved by conjugation in $K$.

Fix a positive function $w$ of a raw acute overlap $u\in(0,N)$ and give a legal instruction edge $X\to gX$ weight $w(X\cdot gX)$, excluding edges whose overlaps are outside $(0,N)$. For instance, the logarithmic arc clock $-\log(u/N)$ gives the Boltzmann weight $(u/N)^\beta$ for real $\beta\ge0$. Include every admissible address with its multiplicity, including its inverse. Let $A(X,Y)$ be the sum of these weights over addresses taking $X$ to $Y$. At least one acute edge leaves the canonical point $(1,0,t,t)$, as address 1 gives overlap $1+t^2$, and by transitivity every point has positive total weight. Inverse closure and orthogonality give $A(X,Y)=A(Y,X)$. Conjugation invariance and transitivity give the same positive row sum $d$ at every point. Thus $P=A/d$ is a symmetric stochastic transfer matrix with uniform stationary measure $\mu$.

There is a canonical three-class obstruction to positivity for this choice of single-instruction time. Identify each state with the unique $k\in K$ taking the canonical state to it, and use the character of $K$ into $A_4/V_4\simeq\mathbb Z/3\mathbb Z$ given by its underlying coordinate permutation modulo the Klein four subgroup. There are 32 states in each class. Every acute instruction changes class by $+1$ or $-1$. Conjugation invariance makes the total one-step probability of either class increment independent of the initial state. Inverse symmetry makes those two probabilities equal, since reversal exchanges increments and the uniform measure is stationary. Each is therefore $1/2$. This argument works for every specified positive overlap weight $w$.

The real observable $f$ taking values $2,-1,-1$ on the three classes satisfies $Pf=-f/2$. In $L^2(\mu)$ its squared norm is 2, so

$$
\langle f,Pf\rangle=-1,\qquad \langle f,P^2 f\rangle=1/2.
$$

For independent exact checks, using doubled sign trigrams $(1,\pm1,\pm1,\pm1)$, multiply their left and conjugate right factors against each of the four basis vectors and divide the resulting matrix by four. Precisely 32 matrices are integral, all with nonzero class increment. On $t=2,12,70$ the unweighted acute row degree is respectively $22,24,24$. For weights $u$ the corresponding row sums are $100,3460,117604$, and for weights $u^2$ they are $548,503428,576436004$. In each case the exact integer row identity for $f$ is $2Af=-df$.

`ARGUED` For a finite reversible stationary Markov chain with transition $P$, consider the reflection about the link between times 0 and 1. For any observable $F$ of its future path with times at least 1, let $g(x)$ be the conditional expectation of $F$ given $X_1=x$. Stationarity, reversal symmetry and the Markov property give the reflection pairing

$$
\mathbb E[\overline{F\circ\vartheta}\,F]=\langle g,Pg\rangle_{L^2(\mu)},\qquad \vartheta(n)=1-n.
$$

Thus link reflection positivity for all such path observables is equivalent to positivity of the transfer. The displayed $f$ is an actual negative pairing on the native single-instruction carrier. Now sample the same stationary path only at the ends of two-instruction blocks. Its transfer is $T=P^2$, with the intermediate native state summed using the prescribed arc weights. The link pairing is $\langle g,Tg\rangle=\|Pg\|^2\ge0$, for every future path observable. This establishes link reflection positivity for the complete blocked finite path measure, including the clock-dependent weights. Reflection about a time site has the distinct pairing $\|g\|^2$ without a crossing transfer.

The blocking length has an exact parity criterion. Every odd power $P^{2m+1}$ retains the negative class eigenvalue $(-1/2)^{2m+1}$ and every even power $P^{2m}$ is positive semidefinite. The least positive blocking length giving link positivity is two. On its three-class sector, the nonconstant modes have transfer eigenvalue $1/4$ and dimensionless energy $-\log(1/4)=\log4$. This number also occurs in the canonical Pell directed-word prefix comparison in the same orbit. The normalized clock mismatch there is $\Delta_{\mathrm{prefix}}=2\log(N/(t^2+2t))$, satisfying the exact relation

$$
\log4-\Delta_{\mathrm{prefix}}=2\log\!\left(1+\frac{4t-1}{N}\right),\qquad
\sqrt N(\log4-\Delta_{\mathrm{prefix}})\longrightarrow4\sqrt2.
$$

The energy belongs to the chosen two-instruction transfer, while the clock mismatch belongs to its stated individual paths. Their quantitative agreement in the large-shell limit is independent of the positive overlap weight in the transfer. A physical equality of these two calibrations still needs an intertwining map between the energy and path-clock observables.

In the two-instruction model the OS Hilbert space is the completion of the future observables modulo the null space of their pairing, equivalently the range of $T^{1/2}$ in $L^2(\mu)$ under the map $F\mapsto T^{1/2}g$. The equivalence follows because every function $g$ is the conditional expectation of a one-site observable. Symmetry and stochasticity put the spectrum of $P$ in $[-1,1]$. The positive reconstructed transfer on the range therefore has spectrum in $(0,1]$. With a fixed physical duration $a>0$ per block one can define the finite self-adjoint nonnegative Hamiltonian $\mathsf H=-a^{-1}\log(T|_{\operatorname{ran}T})$ and unitary evolution $e^{-it\mathsf H}$. This is the finite path construction for a specified time blocking and arc weight. Extending it to the entire minimal circular-arc body, deriving its microscopic time and weight selection, and proving Lorentzian field reconstruction remain the broader analytic questions in [the second red line](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#prob-ou-ch15-three-unclosed-red-lines).

**Extension to the rational unit sphere.** Allow every rational unit quaternion and every one of the 64 native bilateral addresses, including intermediate states with changed coordinate denominator. The finite group $G=(H\times H)/\{(1,1),(-1,-1)\}$ acts on this countable sphere, so it partitions into finite orbits of size at most 288. For each orbit $O$ let $h(O)$ be the minimum positive common coordinate denominator occurring there. The number of orbits of minimum height $h$ is at most $(2h+1)^4$, by choosing one numerator of that denominator. Give each point in $O$ mass $h(O)^{-6}/Z$, where $Z$ is the sum of these weights over all rational points, finite since $|O|\le288$ and $\sum_{h\ge1}h^4/h^6<\infty$. This defines a full-support probability invariant under $G$.

The acute-edge graph has positive degree at every point of this larger carrier. Indeed for a unit quaternion $q$, let $\alpha\in\{\pm1\}^3$ and let $\alpha'=\operatorname{Ad}_{\bar q}\alpha$. Choose $\beta\in\{\pm1\}^3$ whose signs make $\alpha'\cdot\beta=\|\alpha'\|_1$, so the overlap for the pair of corresponding half-trigrams is $(1+\|\alpha'\|_1)/4$. This lies in $(0,1]$ because $\|\alpha'\|_2=\sqrt3$. If it equals one, then $\alpha'$ is a sign triple, and flipping one sign of $\beta$ changes the overlap to $1/2$. Therefore each point has a positive nontrivial overlap. Conjugation in $G$ preserves the 64-address alphabet and all overlaps, so the weighted row sum is constant and positive within each orbit. As above the transition is symmetric within that orbit. The resulting Markov operator is a self-adjoint contraction on the direct sum of the finite $L^2$ spaces with the orbit masses just defined. Its square has link reflection positivity on the whole stationary rational path model by the same conditional-expectation identity.

The one-instruction obstruction persists on this carrier. The full $G$ orbit of the odd Pell point has 288 states, because an operator fixing an odd integer quaternion must belong to the integral subgroup $K$ and the $K$ stabilizer there is trivial. On this orbit its unique group labels have the class character $G\to H/Q_8$ of the left factor. All 64 letters change this class by either nonzero residue, the two probabilities being equal by conjugation and inverse symmetry. The contrast again gives eigenvalue $-1/2$. Extend it by zero on the other orbits. Its norm is positive under the full-support measure, giving a strict negative one-instruction pairing. Hence even blocking is again exactly the criterion for positivity of the complete rational path model.

For the two-instruction model the reconstructed space is the closure of the range of $P$ in the weighted direct sum. Diagonalize on each finite orbit and retain the eigenvectors of $P^2$ with eigenvalues $\lambda>0$. For any fixed block duration $a$, define energy $-a^{-1}\log\lambda$ on these modes. The domain consists of vectors whose energy-weighted coefficients are square summable. This densely defined diagonal Hamiltonian is self-adjoint and nonnegative, and multiplication by the unit phases $e^{it\log\lambda/a}$ gives its real-time unitary group, even if the nonzero eigenvalues accumulate at zero. The construction also restricts to any nonempty union of full native orbits, with the same height prescription after normalization. To identify the original chosen meridians of $\mathcal B_\Omega$ with these paths requires a map preserving their domain and connections, and a derivation of the physical duration and weight. The height exponent six is a specified measure choice in this existence result.

<a id="ou-native-endpoint-continuous-limit"></a>

**Continuous limits of finite endpoint ranges.** `ARGUED` A static observation of a native endpoint path
has at most 288 values, or 144 if it identifies antipodes; this also holds on the real unit carrier.
In one common metric target, any joint finite-dimensional limit with almost surely continuous paths
is therefore a random constant. Random preparations and persistent marks, endpoint time changes,
blocking and stopping preserve this pathwise bound when the observation is fixed along each path.
The [complete finite-range proof and native instantiation](appendix-a-actual-body-transport.md#ou-boundary-native-endpoint-limit)
give the exact sampling hypotheses, signed acute guard, and scope for body registration and interpolation.

**The quotient transition of the boundary observation.** The [complete registration-fiber proof](appendix-a-actual-body-transport.md#ou-boundary-native-observation) shows that for every strictly positive acute weight and finite $n\ge1$, this full rational kernel $P^n$ fails strong lumpability and the boundary observation of the specified full-support stationary law is non-Markov. The same proof retains the lumpable twelve-Hurwitz-ray exception and the almost-everywhere Markov factor for the real Haar preparation. With addresses and the actual acute raw clocks retained, the coarsest refinement is projective equality, by the complete [guarded return tomography argument](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state).

<a id="ou-raw-duration-coarsening"></a>

**Raw summed durations obstruct every further coarsening.** `ARGUED` For every $n\ge1$ and every state observation $\sigma=\phi\circ\rho$ coarser than $\rho$, the original full rational unit carrier has no representative-independent joint factor law for $(\sigma(X_n),S_n)$, where $S_n$ sums the raw durations of the $n$ actual acute instructions. The duration marginal already obstructs this even when $\sigma$ is constant.

Use $x=i,v=(3i+4j)/5$, the Hurwitz unit group $H$, and address $g(q)=Aq\bar B$ from the [registration-fiber proof](appendix-a-actual-body-transport.md#ou-boundary-native-observation), where $A=(1+i+j+k)/2,B=(1+i+j-k)/2$. The entire orbit of $x$ lies in $H$, where distinct units have overlaps only in $\{0,\pm1/2,\pm1\}$. Every legal edge therefore has overlap $1/2$, giving $S_n=n\log2$ almost surely. In contrast, direct multiplication gives $gv=(-1+7i+7j+k)/10$ and $v\cdot gv=49/50$. Alternating $g,g^{-1}$ for any $n$ steps gives a legal path with this overlap on every edge. Strictly positive weights give the path positive probability. Thus $S_n=t_n:=n\log(50/49)$ has positive probability at $v$ and zero probability at $x$. Since $\sigma(x)=\sigma(v)$, this disproves each proposed joint factor law.

The difference also survives the specified two-sided stationary reversible preparation. Let $S_n^-,S_n^+$ sum the $n$ instruction durations immediately before and after time zero, respectively; put $r_n(q)=\Pr(S_n^+=t_n\mid X_0=q)$ and $C_\sigma=\sigma(x)=\sigma(v)$. Given $X_0$, past and future are independent. Reversing the addresses replaces each letter by its inverse and preserves overlaps and durations, so reversibility makes both conditional probabilities equal to $r_n(X_0)$. Hence

$$
\operatorname{Cov}\!\left(1_{\{S_n^-=t_n\}},1_{\{S_n^+=t_n\}}
\mid\sigma(X_0)=C_\sigma\right)
=\operatorname{Var}_\mu\!\left(r_n(X_0)\mid\sigma(X_0)=C_\sigma\right)>0.
$$

Strictness follows because $x,v$ have positive mass in that fiber and $r_n(x)=0<r_n(v)$. This excludes conditionally independent past and future raw block clocks given the coarse state, and a predictive transition for the next endpoint and block duration based on that state alone. It does not assert that every coarse state sequence is itself non-Markov: a constant sequence remains Markov.

The [finite Hurwitz and Haar exceptions](appendix-a-actual-body-transport.md#ou-boundary-native-observation) retain their raw-clock joint factors: the former has $S_n=n\log2$ deterministically; the latter uses injective registration on the invariant conull domain $\mathcal D$ to recover the state and all legal edge durations.

**The spectral clock and a positive Euclidean companion.** Keep the full multiplicity-weighted signed Poisson zero law. Under the imported RH theorem `D5.S3.Zeros.GRH.riemannHypothesis` its support gives the actual nontrivial zeros on the critical line. Let $p_\lambda$ be the aggregate probability of absolute ordinate $\lambda>0$, so $\sum_\lambda p_\lambda=1$. Its calibrated real-time cosine reading is $C(t)=\sum_\lambda p_\lambda\cos(\lambda t)$. It cannot itself serve as a reflection-positive Euclidean Hankel kernel $C(s+t)$ on positive times. In fact, by absolute convergence and the elementary long-interval integrals of cosines,

$$
\lim_{R\to\infty}\frac1R\int_0^R C(t)dt=0,\qquad
\lim_{R\to\infty}\frac1R\int_0^R C(t)^2dt=\frac12\sum_\lambda p_\lambda^2>0.
$$

If $C$ were nonnegative at every sufficiently large time, then $C^2\le C$ there, contradicting these limits. Hence there are arbitrarily large positive $t$ with $C(2(t/2))<0$, which violate the diagonal reflection inequality. This obstruction uses the full discrete spectral law and persists at any fixed positive clock gain by rescaling time.

The Euclidean positive-energy companion is $L(t)=\sum_\lambda p_\lambda e^{-\lambda t}$ on $t\ge0$. For finitely many nonnegative times $t_j$ and complex coefficients $v_j$ its exact reflection pairing is

$$
\sum_{i,j}\bar v_i v_j L(t_i+t_j)=\sum_\lambda p_\lambda\left|\sum_j v_j e^{-\lambda t_j}\right|^2\ge0.
$$

The sum defines an analytic function on the open right half-plane, with continuous boundary values by the summable probability weights. Its real part at time $it$ is $C(t)$. Equivalently the squared-summable spectral space has positive multiplication Hamiltonian $H_\Gamma(\lambda)=\lambda$ and vector with coordinates $\sqrt{p_\lambda}$. Its real-time unitary correlation has real part $C(t)$. The positive-energy prescription gives a precise time continuation for this specified spectral observable.

## Reflecting the zero spectrum at a common tilt {#ou-same-tilt-zero-reflection}

Tilt the same clock toward real time with positive slope $r$. With conjugation at one end the reflection matrix remains a Gram matrix. Applying the same slope at both ends allows the lowest level to give a negative reflection reading. [The spectral argument and finite exposures](appendix-a-window-cutoffs-and-path-memory.md#ou-tilted-zero-reflection-shutters)

One joint native model uses a fixed gain $\kappa>0$ and the blocked transfer $T=P^2$. On the product Hilbert space, $T\otimes e^{-a\kappa H_\Gamma}$ is positive and has energy $\mathsf H\otimes I+I\otimes\kappa H_\Gamma$ on the spectral support. A different joint model retains the same ordinate throughout each path and reweights each acute edge by its actual logarithmic overlap clock $\tau(X,Y)=-\log((X\cdot Y)/N)$. For an absolute ordinate $\lambda$, replace $w(u)$ by $w(u)e^{-\kappa\lambda\tau(X,Y)}$. The conditional native transition $P_\lambda$ is again symmetric and normalized on each orbit, since the weight depends only on the overlap. With the same full spectral probabilities and orbit measure, the enlarged persistent-mark carrier has self-adjoint contraction $\bigoplus_\lambda P_\lambda$. Two native instructions have the positive transfer $\bigoplus_\lambda P_\lambda^2$. Its reflection pairing is the sum over the marks of $p_\lambda\|P_\lambda g_\lambda\|^2$. This remains nonnegative for observations that hide the mark. Each conditional class contrast on the Pell orbit still has eigenvalue $-1/2$ before blocking and $1/4$ afterward. Both constructions specify the spectral and path couplings explicitly. A physical identification of the reconstructed block time with the sum of variable edge durations requires an additional time construction.

`ARGUED` This existing positive persistent spectral coupling also retains the [support obstruction for $x,v,D_n$ above](appendix-a-actual-body-transport.md#ou-boundary-native-observation). For every finite $\lambda$, the weight $w(u)e^{-\kappa\lambda\tau}$ is strictly positive. Thus for every finite $n$ the same $D_n$ satisfies $P_\lambda^n(x,\rho^{-1}D_n)>0$ and $P_\lambda^n(v,\rho^{-1}D_n)=0$. If the mark is visible, apply the conditional-variance proof at each fixed mark of positive spectral probability. If it is hidden, retain the original stationary product law $\mu(q)p_\lambda$ on $(q,\lambda)$, transfer $T=\bigoplus_\lambda P_\lambda^n$, and observation $\rho(q)$ alone. The two conditional event probabilities given $(q,\lambda)$ are $r(q,\lambda)=P_\lambda^n(q,\rho^{-1}D_n)$. The same conditional-variance identity holds and is strictly positive because $r$ is positive at $x$ and zero at $v$. Since $0\le r,r^2\le1$ and $\sum p_\lambda=1$, all mixed expectations converge absolutely and every tail error is at most that tail's spectral mass. No zero truncation or persistent-mark resampling is used. RH remains the proved input [@thm-ou-ch03-imported-rh], whose frozen record uses the three standard axioms `Classical.choice`, `Quot.sound`, and `propext`. The new support and conditional-variance arguments are written deductions; positive spectral smoothing does not remove the native-orbit information hidden by tip registration.

Likewise, put $r_{n,\lambda}(q)=\Pr_\lambda(S_n=n\log(50/49)\mid X_0=q)$. At every finite mark, $r_{n,\lambda}(x)=0<r_{n,\lambda}(v)$ because reweighting removes no legal edge. With the mark visible, the raw-clock conditional variance is strictly positive at each mark of positive probability. With it hidden, the variance is that of $r_{n,\lambda}(q)$ under $\mu(q)p_\lambda$ conditional on $\sigma(q)$ and is again strictly positive. Thus the full persistent RH reweighting retains the joint endpoint/duration obstruction for every state coarser than $\rho$. The bound $0\le r_{n,\lambda}\le1$ ensures convergence of the infinite mark mixture. Projective equality retains the geometric successor and duration of each given address; the current ray alone does not determine the hidden persistent mark's predictive law. Geometric $F$ also has no involutive lift through $\rho$ on this uncollapsed full projective carrier, by the [tip-fiber test](appendix-a-actual-body-transport.md#ou-boundary-native-geometric-reflection); its ordinary rational formula and square-class restrictions retain their stated scope.

<a id="ou-native-persistent-posterior"></a>

**Predictive state of the same persistent native process.** `ARGUED` How much predictive information belongs to the current complete ray and to the hidden mark? The [exact classification in spinor reconstruction](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure) answers this: away from the 24 real binary-octahedral rays, the least deterministic predictive state retaining the ray must also retain the effective mark $z=\kappa\lambda$. The original rational-unit preparation contains only the 12 Hurwitz exception rays. An observer who does not read the mark instead retains the current ray and its history-conditioned posterior. We derive that posterior from the original normalizer.

Keep the full rational unit sphere, orbit-height law $\mu$, complete absolute-ordinate probabilities $p_\lambda$ and fixed positive gain $\kappa$ above. The probabilities still aggregate all signed occurrences with $|\gamma|=\lambda$, counting multiplicities, at the original Poisson center and width. There is no truncation, resampling or refresh. Observe at every instruction epoch, recording each complete ray $x_j=[q_j]$ and each actual raw duration; address labels may be retained or erased. Rays identify antipodal points without collapsing the whole imaginary subspace. Adjacent legal rays determine the unique positive overlap $u=|q_j\cdot q_{j+1}|$ and $\tau=-\log u$, since the actual guard requires positive signed overlap. This contract does not cover endpoint-only records, hidden intermediate instructions or cuts at random physical times.

On the unit carrier write $a=(\ell,r)$ and $g_aq=L_\ell q\overline{R_r}$, where $L_\ell=(1+\ell_1i+\ell_2j+\ell_3k)/2$ and $R_r$ has the same form. Admit exactly $0<u_a(q)=q\cdot g_aq<1$, without turning negative overlaps into legal edges. With the original finite strictly positive weight $w(u)$, define on a native $G$-orbit $O$

$$
\begin{aligned}
D_O(z)&=\sum_{a\text{ legal at }q}w(u_a(q))e^{-z\tau_a(q)},\\
K_z(q,a)&=\frac{w(u_a(q))e^{-z\tau_a(q)}}{D_O(z)},\qquad q\in O.
\end{aligned}
$$

Every address and its multiplicity remains in the sum. Acute-edge existence above gives $0<D_O(z)<\infty$. For $h\in G$, the map $a\mapsto hah^{-1}$ bijects the actual alphabet and satisfies $u_{hah^{-1}}(hq)=u_a(q)$. Thus the entire histogram of legal durations is constant on $O$, beyond constancy of the row sum. Write $T_O$ for its finite duration set and $c_O(t)$ for the number of addresses of duration $t$. Given the same persistent mark and the full past, the next duration always has law

$$
f_{O,z}(t)=\frac{c_O(t)w(e^{-t})e^{-zt}}{D_O(z)},\qquad t\in T_O.
$$

Multiplication of conditional probabilities proves that successive durations are IID conditional on the mark and starting orbit. The rays need not be independent, and no irreducibility of the acute graph is required. This conditional composition law comes from the original kernel; matching single-step marginals cannot replace it.

For a legal record of length $n$, put $S_n=\sum_{j=1}^n\tau_j$. Conditional on the initial ray and mark, its likelihood is

$$
\left(\prod_{j=1}^n w(e^{-\tau_j})\right)
\frac{e^{-zS_n}}{D_O(z)^n}.
$$

After address erasure, all legal addresses reaching the same successor ray have the same positive overlap. Multiply the leading product by their known multiplicities at each step; this factor is still independent of the mark. The initial ray and mark are independent under the specified product preparation, so Bayes' formula gives

$$
\pi_n(\lambda)=
\frac{p_\lambda e^{-\kappa\lambda S_n}D_O(\kappa\lambda)^{-n}}
{\displaystyle\sum_\nu p_\nu e^{-\kappa\nu S_n}D_O(\kappa\nu)^{-n}}.
$$

The denominator is finite and strictly positive: after restoring the common positive factor, each summand is prior mass times an actual record probability bounded by one. At $n=0$, $\pi_0=p$. On the binary-octahedral exception, each row has 24 equally weighted addresses and every duration is $\log2$. All marks therefore have the same record likelihood and $\pi_n=p$ throughout.

At the current ray, the predictive probability of the next address is $\sum_\lambda\pi_n(\lambda)K_{\kappa\lambda}(q_n,a)$. Update the posterior with the conditional probability of the next observed record. Hence $(x_n,\pi_n)$ closes all future prediction, and $(x_n,n,S_n)$ realizes it from the specified prior, since the current ray determines its native orbit. A posterior truncation has predictive error controlled by its current posterior tail mass; the initial prior tail mass generally cannot replace it.

Minimality here concerns all future laws. The [infinite raw-clock history proof](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification) shows that the future duration mean recovers $z$ almost surely on each nonexceptional orbit. Different posteriors therefore give different infinite future mixture laws. If all finite cylinder probabilities agreed, their countable-product path laws would agree, contradicting the different distributions of the recovered mark. With the ray retained, posterior equality is thus exactly predictive equivalence; on the exception the posterior can be discarded altogether.

Finite-history statistics have an exact equivalence classification as well. Put $\ell_O(z)=\log D_O(z)$. Differentiating the finite sum gives $\ell_O''(z)=\operatorname{Var}_{O,z}(\tau)>0$, with strictness exactly on nonexceptional orbits. At fixed $n$, equality of posteriors, by taking the ratio of any two positive prior masses, forces equality of $S_n$. If $(n,S)$ and $(n',S')$ give the same posterior, then on every supported mark

$$
-(S-S')z-(n-n')\ell_O(z)=\text{constant}.
$$

With at least three distinct marks, strict convexity excludes $n\ne n'$, and then $S=S'$. The original complete zero law has infinitely many distinct marks. With only two supported marks, one posterior odds realizes the state across different $n$; with one mark there is no hidden-mark uncertainty. These statements classify predictive equivalence and do not bound the number of numerical storage registers.

These conclusions assume exact relative weights $w$, known $\kappa$, and exact ray and clock readings. If $\kappa$ is unknown, a single persistent path identifies $z$. It distinguishes neither the sign of the original ordinate nor an occurrence label within an aggregated absolute ordinate. If relative weights are also unknown, $z\mapsto z+c$ and $w(u)\mapsto w(u)u^{-c}$ preserve every conditional kernel wherever $z+c>0$, giving further calibration ambiguity. The real-unit extension keeps finite strictly positive Borel weights. The classification, likelihood and limits are written deductions on the specified `MODEL`, valid for any finite or countable law of distinct finite positive marks with positive masses. Proved RH [@thm-ou-ch03-imported-rh] supplies the actual critical-line zero identity in the original model; these probability deductions are not new RH proofs.

**Which filters of the actual elapsed arc clock preserve positivity?** Keep a symmetric nonnegative edge kernel $A$ on a finite state space and symmetric positive edge durations $\tau_{xy}$. For a real function $f$ on positive elapsed times, form the unnormalized two-instruction kernel

$$
K_f(x,y)=\sum_z A(x,z)A(z,y)f(\tau_{xz}+\tau_{zy}).
$$

The filter preserves positive semidefiniteness for every such choice of symmetric edge kernel and clock exactly when $[f(s_i+s_j)]_{i,j}$ is positive semidefinite for every finite list of positive durations. For sufficiency, each fixed intermediate point $z$ contributes the matrix $[f(\tau_{xz}+\tau_{zy})]_{x,y}$ multiplied by the nonnegative edge weight on both indices, which preserves positivity, and their sum is positive. For necessity take a star with one center and as many leaves as the given list of durations, with unit weights and edge durations $s_i$. The two-instruction block of $K_f$ on the leaves is exactly $[f(s_i+s_j)]$. In particular, every positive mixture of exponential filters $e^{-\lambda t}$, $\lambda\ge0$, satisfies the criterion. The Euclidean companion $L$ above is such a mixture, and its actual clock weighting requires no choice of a time-independent edge duration.

There is also an exact failure for the actual native Pell arcs when conditioning on a specified total elapsed duration. The directed two-address path $(1,26)$ from $X$ to $Y$ has consecutive positive integer overlaps $u=t^2+2t$ and $v=t^2+t$, and hence total duration $\tau_*=-\log(uv/N^2)$. Take the exact elapsed-time filter $f=1_{\{\tau_*\}}$. Since $uv=t^2(t+1)(t+2)$ and $(t+1)(t+2)$ lies strictly between the consecutive squares $(t+1)^2$ and $(t+2)^2$, the integer $uv$ is not a square. Every returning two-step native path $x\to z\to x$ has identical overlap on both edges by symmetry, so its overlap product is a square. No such path has total duration $\tau_*$. Thus the filtered matrix has zero diagonal at every state, while $K_f(X,Y)>0$ from the given two-address path. It has a strictly negative quadratic pairing on the contrast supported with values $1$ at $X$ and $-1$ at $Y$. This obstruction holds for any positive acute edge weighting. Even blocking and positive Laplace filtering therefore have exact reflection positivity, whereas exact selection by the actual summed instruction clock has a concrete native obstruction.

**A stationary physical clock can still fail reflection positivity.** Fix one Pell orbit and one persistent absolute ordinate $\lambda$, and use the stationary two-instruction addressed chain for $P_\lambda^2$. Give each block its actual summed duration $\ell$ and let $a_\lambda=\mathbb E_\lambda\ell$. All block durations have a positive minimum $m$ on this finite carrier. The stationary elapsed-time path law is obtained by integrating the block-epoch law against uniform phase $r\in[0,\ell)$ and dividing by $a_\lambda$. Time shifts preserve this probability by splitting a shift shorter than $m$ into intervals staying in the block and intervals entering the next block, and applying shift invariance of the epoch law to the latter. Repeating and inverting these shifts proves stationarity. It is also invariant under path reversal with phase $r\mapsto\ell-r$, because every addressed block and its reversed inverse have the same stationary probability and duration.

At time within a block with endpoints $Y_0,Y_1$ observe $F=f(Y_0)$ in its first half and $F=f(Y_1)$ in its second half, with the class contrast $f=(2,-1,-1)$. This nearest-endpoint observation is unchanged under the reversal at the same physical time. For $0<q<m/2$, a forward elapsed-time shift of length $q$ changes $F$ only during the phase interval of length $q$ just before a block midpoint. Crossing a block boundary alone gives the same endpoint observation on both sides. Consequently its stationary autocorrelation satisfies

$$
R_\lambda(q)=R_\lambda(0)-\frac{q}{2a_\lambda}\mathbb E_\lambda[(f(Y_1)-f(Y_0))^2]
=R_\lambda(0)-\frac{3q}{2a_\lambda}.
$$

The last expectation uses $\|f\|^2=2$ and $\langle f,P_\lambda^2 f\rangle=1/2$ at block epochs. For distinct positive test times $s,t$ with $2\max(s,t)<m/2$, the Hankel determinant is $R_\lambda(2s)R_\lambda(2t)-R_\lambda(s+t)^2=-(3/(2a_\lambda))^2(s-t)^2<0$. Since the observation is reversal-even, this is an actual negative Euclidean reflection test. The same calculation holds after mixing the stationary per-mark time laws, with a strictly negative finite mean slope because $a_\lambda\ge m$. In the persistent-mark model $a_\lambda=2\sum_e\tau_e w_e e^{-\kappa\lambda\tau_e}/\sum_e w_e e^{-\kappa\lambda\tau_e}$ over the acute outgoing instructions at a state. Its derivative is $-2\kappa\operatorname{Var}_\lambda(\tau_e)<0$, since different acute clock overlaps occur on the orbit. Thus even the mean duration needed to calibrate the block energy varies with the mark.

**Haar and selected-ray constraints on the geometric identification.** The full rational stationary law above cannot realize every scalar Omega Haar moment. In the real normalized Haar realization the variable $k(q)=(\operatorname{Re}q)^2$ has moments $C_j/4^j$ at all nonnegative integer orders, where $C_j$ are Catalan numbers. Its distribution has no atoms, since each level surface is a finite union of latitudes or poles of zero surface measure. A countably supported probability gives an atom $s$ of its scalar distribution. The polynomials $[1-(x-s)^2]^n$ on $[0,1]$ have values in $[0,1]$ tending to the indicator of $s$. Equality of all moments forces equality of these polynomial expectations and hence of the atom masses, a contradiction. On rational states the coefficients of these polynomials are rational as well. The obstruction remains under projection to rational rays using the homogeneous scalar reading. On the real carrier take finite strictly positive Borel weights $w$ so that the transition kernel is measurable. On the real unit sphere the actual normalized Haar measure is stationary for these native symmetric overlap weights by changing variables through each orthogonal gate and pairing it with its inverse. The even-block reflection proof extends to this real carrier.

The specified rational height law and real Haar law both have $\mathbb E k=1/4$ and $\mathbb E(k\circ F)=3/4$. The [native path test of geometric reflection](appendix-a-actual-body-transport.md#ou-boundary-native-geometric-reflection) proves these means from $G$-invariance and gives the complete fixed two-instruction link pairing $-\|Ph\|^2<0$ for the full-support rational law, with $h=k-1/2$, including the persistent RH-mark extension. Ordinary time-index link reflection positivity remains as proved in this section.

There is a separate exact vertex constraint for the selected minimal circular-arc body. The literal projective map from rational unit quaternions omits the two named half-beat rays $[1:1:0:0]$ and $[1:0:1:0]$, whose normalization would require a rational $c$ with $2c^2=1$. More generally the squared-norm square class of a rational ray is invariant under all 64 native orthogonal gates. Starting from $[1:0:0:0]$, of square class one, cannot reach either half-beat ray, of square class two, even on the entire rational projective carrier. The original selected meridians therefore require a vertex and connector map accounting for this square class and intertwining their stipulated past–future involution with the physical reflection. The block model, the Haar measure on the real carrier, and the elapsed-time obstruction provide concrete constraints on such a map.
