# H.2.1 Reflection Positivity and Elapsed Time for Native Arc Paths

## Link reflection positivity of two-step native circular-arc paths {#ou-native-pell-link-reflection-detail}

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

In the two-instruction model the OS Hilbert space is the completion of the future observables modulo the null space of their pairing, equivalently the range of $T^{1/2}$ in $L^2(\mu)$ under the map $F\mapsto T^{1/2}g$. The equivalence follows because every function $g$ is the conditional expectation of a one-site observable. Symmetry and stochasticity put the spectrum of $P$ in $[-1,1]$. The positive reconstructed transfer on the range therefore has spectrum in $(0,1]$. With a fixed physical duration $a>0$ per block one can define the finite self-adjoint nonnegative Hamiltonian $\mathsf H=-a^{-1}\log(T|_{\operatorname{ran}T})$ and unitary evolution $e^{-it\mathsf H}$. This is the finite path construction for a specified time blocking and arc weight. Extending it to the entire minimal circular-arc body, deriving its microscopic time and weight selection, and proving Lorentzian field reconstruction remain the broader analytic questions in [the second red line](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#prob-ou-ch15-three-unclosed-red-lines). For the equal-duration clock on the 24 Hurwitz units, the [correlated-trigram transfer](appendix-a-transfer-spectrum.md#ou-hurwitz-shared-trigram-reflection) gives the exact one-step positivity threshold.

**The arc clock with the acute guard on the rational unit sphere.** Now allow every rational unit quaternion and every one of the 64 native bilateral addresses, including intermediate states with changed coordinate denominator. The finite group $G=(H\times H)/\{(1,1),(-1,-1)\}$ acts on this countable sphere, so it partitions into finite orbits of size at most 288. For each orbit $O$ let $h(O)$ be the minimum positive common coordinate denominator occurring there. The number of orbits of minimum height $h$ is at most $(2h+1)^4$, by choosing one numerator of that denominator. Give each point in $O$ mass $h(O)^{-6}/Z$, where $Z$ is the sum of these weights over all rational points, finite since $|O|\le288$ and $\sum_{h\ge1}h^4/h^6<\infty$. This defines a full-support probability invariant under $G$.

The acute-edge graph has positive degree at every point of this larger carrier. Indeed for a unit quaternion $q$, let $\alpha\in\{\pm1\}^3$ and let $\alpha'=\operatorname{Ad}_{\bar q}\alpha$. Choose $\beta\in\{\pm1\}^3$ whose signs make $\alpha'\cdot\beta=\|\alpha'\|_1$, so the overlap for the pair of corresponding half-trigrams is $(1+\|\alpha'\|_1)/4$. This lies in $(0,1]$ because $\|\alpha'\|_2=\sqrt3$. If it equals one, then $\alpha'$ is a sign triple, and flipping one sign of $\beta$ changes the overlap to $1/2$. Therefore each point has a positive nontrivial overlap. Conjugation in $G$ preserves the 64-address alphabet and all overlaps, so the weighted row sum is constant and positive within each orbit. As above the transition is symmetric within that orbit. The resulting Markov operator is a self-adjoint contraction on the direct sum of the finite $L^2$ spaces with the orbit masses just defined. Its square has link reflection positivity on the whole stationary rational path model by the same conditional-expectation identity.

The one-instruction obstruction persists on this carrier. The full $G$ orbit of the odd Pell point has 288 states, because an operator fixing an odd integer quaternion must belong to the integral subgroup $K$ and the $K$ stabilizer there is trivial. On this orbit its unique group labels have the class character $G\to H/Q_8$ of the left factor. All 64 letters change this class by either nonzero residue, the two probabilities being equal by conjugation and inverse symmetry. The contrast again gives eigenvalue $-1/2$. Extend it by zero on the other orbits. Its norm is positive under the full-support measure, giving a strict negative one-instruction pairing. Hence even blocking is again exactly the criterion for positivity of the complete rational path model.

For the two-instruction model the reconstructed space is the closure of the range of $P$ in the weighted direct sum. Diagonalize on each finite orbit and retain the eigenvectors of $P^2$ with eigenvalues $\lambda>0$. For any fixed block duration $a$, define energy $-a^{-1}\log\lambda$ on these modes. The domain consists of vectors whose energy-weighted coefficients are square summable. This densely defined diagonal Hamiltonian is self-adjoint and nonnegative, and multiplication by the unit phases $e^{it\log\lambda/a}$ gives its real-time unitary group, even if the nonzero eigenvalues accumulate at zero. The construction also restricts to any nonempty union of full native orbits, with the same height prescription after normalization. To identify the original chosen meridians of $\mathcal B_\Omega$ with these paths requires a map preserving their domain and connections, and a derivation of the physical duration and weight. The height exponent six is a specified measure choice in this existence result.

<a id="ou-native-body-support-retention-detail"></a>

**Which actual body information survives on the positive support?** `ARGUED` On the [two complete constant-duration exception components](appendix-a-actual-body-transport.md#ou-native-exception-body-algebras), the maximal isometrically reconstructable body-reading algebras are the Hurwitz three-class algebra $\mathcal A_H\cong\mathbb C^3$ and the constants $\mathcal A_R=\mathbb C1$ on the second real component. The mechanism intersects the support of the positive-support logarithm above with the actual registration fibers. Positive two-instruction transfer alone does not preserve all equal-time information. The [shared-clock zero-spectral-atom criterion](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7281924890) gives the general mechanism; the following finite argument supplies the complete application and exact loss.

Fix one complete component $O$, retaining its twenty-four signed unit states, all 64 addresses and multiplicities, strict signed guard, finite strictly positive weights and original persistent-mark preparation. Body readings are antipodal-even, so compute on the twelve rays with the original component probability $\pi(x)=1/12$ and inner product $\langle f,g\rangle_\pi=\frac1{12}\sum_{x\in O}\bar f(x)g(x)$. Let $P$ be this projective transfer, $T=P^2$, and $\mathcal B=\{f\circ\rho:f:\rho(O)\to\mathbb C\}$ the space of all body pullbacks. Use the same symbol for a reading and its pullback. The original duration is constantly $\ell=\log2$. For any finite effective mark $z=\kappa\lambda$, every legal weight shares the positive factor $w(1/2)e^{-z\ell}$, which cancels from each row; the entire original persistent-mark mixture therefore has the same kernel on these components, also at $z=0$. The original stationary source-holding ray process $X(t)$ advances two $P$ transitions at spacing $a=2\ell$, also at a stationary random phase. Put $Y(t)=\rho(X(t))$.

The exact retention contract asks, for a unital conjugation-closed subalgebra $\mathcal A\subseteq\mathcal B$, for a linear isometry $J$ into a Hilbert space $\mathscr H$ and a strongly continuous semigroup $S(t)$, $t\ge0$, of positive self-adjoint contractions with $S(0)=I$, such that every $f,g\in\mathcal A$ and $n\in\mathbb Z$ satisfy

$$
\langle Jf,S(|n|a)Jg\rangle_{\mathscr H}
=\mathbb E[\overline{f(Y(0))}g(Y(na))]
=\langle f,T^{|n|}g\rangle_\pi.
$$

The case $n=0$ preserves the original equal-time inner product; stationary reversibility supplies the same formula for negative sampled lags. This is a two-time reconstruction contract. An autonomous Markov factor for the observed process and identification of its unsampled paths are separate requirements.

**The three-class transfer from literal addresses.** At the Hurwitz input $1$, every legal successor $h=(1+\epsilon_1i+\epsilon_2j+\epsilon_3k)/2$ has overlap $1/2$. For right factor $B=(1+\beta_1i+\beta_2j+\beta_3k)/2$, the left factor must be $A=hB$. The condition $\operatorname{Re}A=1/2$ is $\sum_j\epsilon_j\beta_j=-1$, with exactly three sign-triple solutions; each resulting $A$ is a literal half-unit factor. Left multiplication by any Hurwitz unit conjugates and permutes the left-factor alphabet, transporting these counts to every state. The three cosets of $H/Q_8$ are exactly $C_0,C_+,C_-$, and the eight legal increments reach each ray of the other two classes. Every different-class successor therefore has three addresses and probability $3/24=1/8$, with no within-class transition.

The signed unit lifts of the second real orbit are $rH$, where $r=(1+i)/\sqrt2$. Conjugation by $r$ is a signed coordinate-axis permutation and preserves the Hurwitz factors and alphabet. Left multiplication by $r$ therefore transports the same address counts and overlaps to this orbit. Direct multiplication sends the three classes to $D_1,D_2,D_3$, the three complementary coordinate-support matchings, each with four rays. This comparison does not adjoin $r$ as a native gate. Both components consequently have the same complete-tripartite transfer. Let $\mathcal Q$ be the orthogonal projection averaging within each four-ray class and $\Pi$ the mean over all twelve rays. Then

$$
P=\frac{3\Pi-\mathcal Q}{2},\qquad
T=\frac{3\Pi+\mathcal Q}{4}
=\Pi+\frac14(\mathcal Q-\Pi),\qquad
\operatorname{ran}T=\operatorname{ran}\mathcal Q.
$$

Here $P$ has eigenvalues $1,-1/2,0$ with multiplicities $1,2,9$. This is the antipodal-even twelve-ray spectrum, rather than the spectrum of the complete twenty-four-state signed operator. All original signed paths and address multiplicities remain in the process.

**Necessity and sufficiency for isometric retention.** For $R=S(a)$ in the contract, $Rv=0$ implies $\|S(a/2)v\|^2=\langle v,Rv\rangle=0$. Repeated halving and strong continuity give $v=0$, so $R$ is injective. Take the real polynomial $h(t)=(t-1)(t-1/4)$. The displayed transfer satisfies $Th(T)=0$ and $h(T)=(I-\mathcal Q)/4$. The sampling contract supplies all nonnegative integer moments, so for every $v=Jf$,

$$
\|Rh(R)v\|^2=\|Th(T)f\|_\pi^2=0,\qquad
\|h(R)v\|^2=\|h(T)f\|_\pi^2
=\frac1{16}\|(I-\mathcal Q)f\|_\pi^2.
$$

These identities follow by expanding the squares of the real polynomials. Injectivity first forces $h(R)v=0$ and then $(I-\mathcal Q)f=0$. Enlarging the target Hilbert space therefore cannot retain a body reading with a zero-mode component. Conversely, on $\operatorname{ran}\mathcal Q$ the positive-support logarithm in the original inner product gives

$$
S(t)=\Pi+e^{-t}(I-\Pi),\qquad
\mathsf H=I-\Pi,\qquad e^{-a}=1/4.
$$

With $J$ the inclusion, this satisfies the entire contract. Exact retention is thus equivalent to $\mathcal A\subseteq\mathcal B\cap\operatorname{ran}\mathcal Q$. Hurwitz registration fibers lie within the classes, so this intersection is the three-class function algebra. On the second real component the future-tip fiber meets all three classes, so the intersection is exactly the constants. This proves both maximality statements. The Hurwitz retained energies in raw-clock units are $0,1,1$; on constants $S(t)=I$.

**Exact loss of the equal-time Gram matrix.** Orthogonal support projection, before applying the logarithm, deletes exactly

$$
\begin{aligned}
L(f,g)&=\langle f,g\rangle_\pi-\langle\mathcal Qf,\mathcal Qg\rangle_\pi
=\langle(I-\mathcal Q)f,(I-\mathcal Q)g\rangle_\pi,\\
D(f)&=L(f,f)=\frac1{12}\sum_{E}\sum_{x\in E}|f(x)-m_E|^2,
\qquad m_E=\frac14\sum_{x\in E}f(x).
\end{aligned}
$$

Here $E$ ranges over the three classes of the selected component. Every positive sampled lag has $\langle f,T^ng\rangle=\langle\mathcal Qf,T^n\mathcal Qg\rangle$, $n\ge1$, whereas the difference at $n=0$ is exactly $L(f,g)$. For any finite list of readings the loss Gram matrix $[L(f_i,f_j)]$ is positive semidefinite and vanishes exactly when every $f_i$ is class constant. On the second real component $\mathcal Qf$ need not itself be a body reading: it can distinguish hidden representatives of the same future tip. Isometric retention holds on the intersection computed above.

On the Hurwitz body let $p,c$ be the past- and future-tip values, $b_\epsilon$ the octant values, and $m_\sigma=\frac14\sum_{\epsilon_1\epsilon_2\epsilon_3=\sigma}b_\epsilon$. Since the four ray values in $C_0$ are $p,c,c,c$, the exact loss is

$$
D_H(f)=\frac{|p-c|^2}{16}
+\frac1{12}\sum_{\sigma=\pm1}\sum_{\epsilon_1\epsilon_2\epsilon_3=\sigma}|b_\epsilon-m_\sigma|^2.
$$

Thus the ten-dimensional body space has seven independent lost directions. Zero loss requires exactly $p=c$ and equality of the four values in each sign-product group, or $f\in\mathcal A_H$.

On the second real body put $c=f(C)$, $x_{j,\pm}=f(\rho[1\pm e_j])$, $u_j=(x_{j,+}+x_{j,-})/2$, $d_j=(x_{j,+}-x_{j,-})/2$, and $\bar u=\frac13\sum_j u_j$, and write $\operatorname{Var}_\pi(f)=\|f-\Pi f\|_\pi^2$. The class mean is $m_j=(u_j+c)/2$. Substituting each class's four values gives

$$
\begin{aligned}
D_R(f)&=\frac1{12}\sum_j|u_j-c|^2+\frac16\sum_j|d_j|^2,\\
\operatorname{Var}_\pi(f)&=\frac16\sum_j|u_j-\bar u|^2+\frac16\sum_j|d_j|^2+\frac14|\bar u-c|^2,\\
D_R(f)-\tfrac12\operatorname{Var}_\pi(f)&=\frac18|\bar u-c|^2+\frac1{12}\sum_j|d_j|^2,\\
\operatorname{Var}_\pi(f)-D_R(f)&=\frac1{12}\sum_j|u_j-\bar u|^2.
\end{aligned}
$$

Hence $\operatorname{Var}_\pi(f)/2\le D_R(f)\le\operatorname{Var}_\pi(f)$. Lower equality holds exactly when each ordinary pair has equal values and $\bar u=c$; upper equality holds exactly when the three pair means agree. Zero loss occurs exactly for constants. Within the seven-dimensional body space, $u_j=-c$ with arbitrary $d_j$ describes four completely zero-transfer directions. The further two-dimensional centered space $c=0,d_j=0,\sum_j u_j=0$ retains exactly half its squared norm under support projection. The loss form thus has rank six; the six nonconstant body directions are not all transfer zero modes.

Both components have the same actual coordinate witness: the [continuous body reading](appendix-a-actual-body-transport.md#ou-boundary-body-reflection-dependencies) $k=(1+|W|-U)^2=q_0^2/\|q\|^2$. On Hurwitz its values are $1,0,0,0$ on the axial class and constantly $1/4$ on the half-unit classes. On the second real component each class has values $1/2,1/2,0,0$. Both therefore satisfy $\mathcal Qk=1/4$, $\|k-1/4\|_\pi^2=1/16$, and $P(k-1/4)=0$. This $1/16$ of equal-time information disappears at every positive sampled lag, excluding isometric reconstruction of either full body algebra.

Further even blocking retains the same zero modes. A nonzero centered retained Hurwitz reading $g$, with $\Pi g=0$, has original correlation $-\|g\|^2/2$ at raw time $\ell$, whereas $S(\ell)$ gives $+\|g\|^2/2$. The semigroup therefore interpolates precisely the stipulated even-epoch correlations; it does not identify the source-holding native path between samples with that semigroup. These are written deductions on the original `MODEL`. Classical RH remains the proved frozen input [@thm-ou-ch03-imported-rh], and a complete intertwiner between the original process and actual-body dynamics still requires a separate construction.

<a id="ou-native-endpoint-continuous-limit-detail"></a>

**Continuous limits of finite endpoint ranges.** `ARGUED` A static observation of a native endpoint path
has at most 288 values, or 144 if it identifies antipodes; this also holds on the real unit carrier.
In one common metric target, any joint finite-dimensional limit with almost surely continuous paths
is therefore a random constant. Random preparations and persistent marks, endpoint time changes,
blocking and stopping preserve this pathwise bound when the observation is fixed along each path.
The [complete finite-range proof and native instantiation](appendix-a-actual-body-transport.md#ou-boundary-native-endpoint-limit)
give the exact sampling hypotheses, signed acute guard, and scope for body registration and interpolation.

Can an observer start a tick anywhere while timing one continuous pointer? Take the positive zeros with indices $1,2,6,7,11$ and their prime-two phases $z_j$ with weights satisfying $E z=E z^2=0$. Each tick waits with probability one half and otherwise takes the phase difference of two independent draws. Write $U_t$ for the circle-valued pointer, $T$ for the tick length, and $R_t=U_{t+T}\bar U_t$ for the increment over a sliding tick. Suppose every starting time gives the same phase-difference law, whose support $D$ contains only twenty-one points. With probability one, the increments $R_t$ at all rational starting times belong to $D$. A continuous visible pointer then has continuous sliding increments, which must keep one random value $A$ along the entire time axis.

The first harmonic over two ticks is now $E A^2=1/2$. Repeating the whole tick independently gives $(E A)^2=1/4$. When readings are taken only at a predetermined clock edge, one may move at constant speed along a fresh, independently sampled short arc in each interval and reproduce the independent ticks exactly. Moving the starting time uniformly across a tick usually makes the window straddle two arcs with different angular velocities. For the actual five station weights, the sliding increment lies outside $D$ with probability about $0.610721$. Even on the same circle, retaining the position of the clock edge changes the predicted reading. [Five-station law, sliding time window, and speed-limited error bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7334353954) For the two Taiji travel times, the [distributional comparison of arc clocks](appendix-a-arc-body-taiji-subarc-clocks.md#ou-taiji-six-station-transport) gives the least mean angular error for constant-speed pointers and the six-station increment law.

**The quotient transition of the boundary observation.** The [complete registration-fiber proof](appendix-a-actual-body-transport.md#ou-boundary-native-observation) shows that for every strictly positive acute weight and finite $n\ge1$, this full rational kernel $P^n$ fails strong lumpability and the boundary observation of the specified full-support stationary law is non-Markov. The same proof retains the lumpable twelve-Hurwitz-ray exception and the almost-everywhere Markov factor for the real Haar preparation. With addresses and the actual acute raw clocks retained, the coarsest refinement is projective equality, by the complete [guarded return tomography argument](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-guarded-addressed-state).

<a id="ou-raw-duration-coarsening-detail"></a>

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

### Reflecting the zero spectrum at a common tilt {#ou-same-tilt-zero-reflection-detail}

Tilt the same clock toward real time with positive slope $r$. With conjugation at one end the reflection matrix remains a Gram matrix. Applying the same slope at both ends allows the lowest level to give a negative reflection reading. [The spectral argument and finite exposures](appendix-a-window-cutoffs-and-path-memory.md#ou-tilted-zero-reflection-shutters)

One joint native model uses a fixed gain $\kappa>0$ and the blocked transfer $T=P^2$. On the product Hilbert space, $T\otimes e^{-a\kappa H_\Gamma}$ is positive and has energy $\mathsf H\otimes I+I\otimes\kappa H_\Gamma$ on the spectral support. A different joint model retains the same ordinate throughout each path and reweights each acute edge by its actual logarithmic overlap clock $\tau(X,Y)=-\log((X\cdot Y)/N)$. For an absolute ordinate $\lambda$, replace $w(u)$ by $w(u)e^{-\kappa\lambda\tau(X,Y)}$. The conditional native transition $P_\lambda$ is again symmetric and normalized on each orbit, since the weight depends only on the overlap. With the same full spectral probabilities and orbit measure, the enlarged persistent-mark carrier has self-adjoint contraction $\bigoplus_\lambda P_\lambda$. Two native instructions have the positive transfer $\bigoplus_\lambda P_\lambda^2$. Its reflection pairing is the sum over the marks of $p_\lambda\|P_\lambda g_\lambda\|^2$. This remains nonnegative for observations that hide the mark. Each conditional class contrast on the Pell orbit still has eigenvalue $-1/2$ before blocking and $1/4$ afterward. Both constructions specify the spectral and path couplings explicitly. A physical identification of the reconstructed block time with the sum of variable edge durations requires an additional time construction.

`ARGUED` This existing positive persistent spectral coupling also retains the [support obstruction for $x,v,D_n$ above](appendix-a-actual-body-transport.md#ou-boundary-native-observation). For every finite $\lambda$, the weight $w(u)e^{-\kappa\lambda\tau}$ is strictly positive. Thus for every finite $n$ the same $D_n$ satisfies $P_\lambda^n(x,\rho^{-1}D_n)>0$ and $P_\lambda^n(v,\rho^{-1}D_n)=0$. If the mark is visible, apply the conditional-variance proof at each fixed mark of positive spectral probability. If it is hidden, retain the original stationary product law $\mu(q)p_\lambda$ on $(q,\lambda)$, transfer $T=\bigoplus_\lambda P_\lambda^n$, and observation $\rho(q)$ alone. The two conditional event probabilities given $(q,\lambda)$ are $r(q,\lambda)=P_\lambda^n(q,\rho^{-1}D_n)$. The same conditional-variance identity holds and is strictly positive because $r$ is positive at $x$ and zero at $v$. Since $0\le r,r^2\le1$ and $\sum p_\lambda=1$, all mixed expectations converge absolutely and every tail error is at most that tail's spectral mass. No zero truncation or persistent-mark resampling is used. RH remains the proved input [@thm-ou-ch03-imported-rh], whose frozen record uses the three standard axioms `Classical.choice`, `Quot.sound`, and `propext`. The new support and conditional-variance arguments are written deductions; positive spectral smoothing does not remove the native-orbit information hidden by tip registration.

Likewise, put $r_{n,\lambda}(q)=\Pr_\lambda(S_n=n\log(50/49)\mid X_0=q)$. At every finite mark, $r_{n,\lambda}(x)=0<r_{n,\lambda}(v)$ because reweighting removes no legal edge. With the mark visible, the raw-clock conditional variance is strictly positive at each mark of positive probability. With it hidden, the variance is that of $r_{n,\lambda}(q)$ under $\mu(q)p_\lambda$ conditional on $\sigma(q)$ and is again strictly positive. Thus the full persistent RH reweighting retains the joint endpoint/duration obstruction for every state coarser than $\rho$. The bound $0\le r_{n,\lambda}\le1$ ensures convergence of the infinite mark mixture. Projective equality retains the geometric successor and duration of each given address; the current ray alone does not determine the hidden persistent mark's predictive law. Geometric $F$ also has no involutive lift through $\rho$ on this uncollapsed full projective carrier, by the [tip-fiber test](appendix-a-actual-body-transport.md#ou-boundary-native-geometric-reflection); its ordinary rational formula and square-class restrictions retain their stated scope.

<a id="ou-native-persistent-posterior-detail"></a>

**Predictive state of the same persistent native process.** `ARGUED` How much predictive information belongs to the current complete ray and to the hidden mark? The [exact classification in spinor reconstruction](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure) answers this: away from the 24 real binary-octahedral rays, the least deterministic predictive state retaining the ray must also retain the effective mark $z=\kappa\lambda$. The original rational-unit preparation contains only the 12 Hurwitz exception rays. An observer who does not read the mark instead retains the current ray and its history-conditioned posterior. We derive that posterior from the original normalizer.

Keep the full rational unit sphere, orbit-height law $\mu$, complete absolute-ordinate probabilities $p_\lambda$ and fixed positive gain $\kappa$ above. The probabilities still aggregate all signed occurrences with $|\gamma|=\lambda$, counting multiplicities, at the original Poisson center and width. There is no truncation, resampling or refresh. Observe at every instruction epoch, recording each complete ray $x_j=[q_j]$ and each actual raw duration; address labels may be retained or erased. Rays identify antipodal points without collapsing the whole imaginary subspace. Adjacent legal rays determine the unique positive overlap $u=|q_j\cdot q_{j+1}|$ and $\tau=-\log u$, since the actual guard requires positive signed overlap. This contract does not cover endpoint-only records, hidden intermediate instructions or cuts at random physical times.

The [joint posterior at a source-holding cut](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction) and
[age-censored filter](#ou-native-censored-epoch-filter-detail) specify those observation and preparation contracts separately.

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

### Orbit return relaxation under the full Poisson mark law {#ou-native-poisson-return-relaxation}

`ARGUED` Can the native source state approach uniformity at instruction epochs while its path retains memory of a hidden zero mark that is never redrawn? It can. Fix one complete finite signed orbit or complete ray orbit $O$, of size $d$, retaining all 64 addresses, the strict guard and address multiplicities. We derive the exact slow leading term of epoch returns, the Abel return term for the same source-holding clock, and a nonzero long-time averaged covariance of a bounded jump reading; the [pointwise native-time proof](appendix-h-native-pointwise-return.md#ou-native-pointwise-return-law) gives the same slow leading term. Results in this section are conditioned on the fixed orbit. The [exact baselines, sufficient controls, and rate obstruction for the whole original geometric preparation](appendix-h-native-pointwise-return.md#ou-native-geometric-return-baselines) are proved separately, without exchanging orbit limits here.

**The actual mark tail comes first.** Use the [full signed Poisson preparation](ch03-s04-poisson-preparations-and-clock-readouts.md), with fixed $a>0$ and $u\in\mathbb R$. If the positive ordinate $\lambda$ has multiplicity $m_\lambda$, its absolute-mark mass is

$$
p_\lambda=\frac{a m_\lambda}{Z_a(u)}
\left[\frac1{a^2+(u-\lambda)^2}+\frac1{a^2+(u+\lambda)^2}\right].
$$

The frozen classical RH theorem [@thm-ou-ch03-imported-rh] supplies the critical-line positions of these actual zeros; it supplies neither native sampling nor physical calibration. Separately, use the Riemann-von Mangoldt zero count with multiplicities,

$$
N_+(T)=\frac{T}{2\pi}\log\frac{T}{2\pi}-\frac{T}{2\pi}+O(\log T).
$$

This is the version with remainder of the counting law used in the [spectral cutoff argument](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-spectrum-cutoff-refinement). For fixed center and width, the paired kernels sum to $2a/t^2+O(t^{-4})$. Stieltjes partial summation gives

$$
\begin{aligned}
\int_{(T,\infty)}t^{-2}dN_+(t)
&=-\frac{N_+(T)}{T^2}+2\int_T^\infty\frac{N_+(t)}{t^3}dt\\
&=\frac{\log(T/(2\pi))+1}{2\pi T}
+O\!\left(\frac{\log T}{T^2}\right),\\
q(T):=\sum_{\lambda>T}p_\lambda
&=\frac{a}{\pi Z_a(u)}\frac{\log(T/(2\pi))+1}{T}
+O\!\left(\frac{\log T}{T^2}\right).
\end{aligned}
$$

The boundary term at infinity vanishes, and integrating the kernel remainder gives $O(\log T/T^3)$; the counting remainder gives the larger displayed error. Thus $q(T)\sim A\log T/T$, where $A=a/(\pi Z_a(u))$. The law $p$ already combines both signs and multiplicities. No simplicity assumption or finite-window renormalization enters.

**The spectral layers determine the leading term.** Write $P_z$ for the state transition matrix of the actual address kernel above on $O$. Its weights remain $w(v)e^{-z(-\log v)}=w(v)v^z$, with fixed $0<w(v)<\infty$ and $z=\kappa\lambda$, $\kappa>0$. Use the [overlap-layer definitions](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-levels): $U=v_1>\cdots>v_k$, $n_0=d$, $n_j$ is the number of components of the graph with overlap at least $v_j$, $n_k=1$, and $b_j=\log(U/v_j)$. The normalizing row sum is $m_Uw(U)U^z(1+o(1))$. The same min-max proof gives the nonconstant spectral gaps

$$
\begin{aligned}
\nu_{j,\ell}(z)&=c_{j,\ell}e^{-b_jz}(1+o(1)),\\
c_{j,\ell}&=\frac{w(v_j)\mu_{j,\ell}}{m_Uw(U)}>0,
\qquad 1\le\ell\le n_{j-1}-n_j.
\end{aligned}
$$

Here $\mu_{j,\ell}$ still comes from the layer Laplacian counting each address. Fixed positive weights change the prefactors $c$, but leave the exponents, component dimensions and following mixture coefficient unchanged. Conjugation transitivity makes the return at each state equal to the normalized trace. Under the original epoch product preparation, the hidden-mark return excess is

$$
\begin{aligned}
E_n&:=\sum_\lambda p_\lambda(P_{\kappa\lambda}^n)(x,x)-\frac1d,\\
E_n&=C_O\frac{\log\log n}{\log n}
+o\!\left(\frac{\log\log n}{\log n}\right),\\
C_O&=\frac{a\kappa}{\pi Z_a(u)d}
\sum_{j=1}^k(n_{j-1}-n_j)b_j.
\end{aligned}
$$

To justify the infinite-mixture limit, take a mode with $b>0$ and put $L=\log n/(\kappa b)$. Fix $0<\epsilon<1$. At all sufficiently large marks its gap lies between $c_-e^{-\kappa b\lambda}$ and $c_+e^{-\kappa b\lambda}$. In this range below $(1-\epsilon)L$, the $n$th power of a positive transition eigenvalue is at most $\exp(-c_-n^\epsilon)$; the finitely many remaining marks each have a strictly positive gap. Above $(1+\epsilon)L$, the power tends uniformly to one, with error at most $c_+n^{-\epsilon}$. The middle band contributes at most its probability mass. Since $q((1\pm\epsilon)L)/q(L)\to(1\pm\epsilon)^{-1}$, squeezing and then taking $\epsilon\downarrow0$ makes this mode's contribution asymptotic to

$$
q(L)\sim A\kappa b\,\frac{\log\log n}{\log n}.
$$

Inverse address pairs give the spectral lower bound $-1/2$ for every $P_z$, so negative transition modes contribute at most $2^{-n}$ in absolute value. Modes with $b=0$ stay away from one at large marks and have a uniform gap on bounded mark intervals, hence decay exponentially. There are finitely many modes, giving $C_O$ by summation. This coefficient is positive exactly when the top-overlap graph is disconnected, namely $n_1>1$. If $n_1=1$, then $P_z$ tends to the connected top-layer kernel as $z\to\infty$. Continuity, connectivity on finite intervals and the lower bound $-1/2$ give a fixed $r<1$ such that $|E_n|\le(d-1)r^n/d$ for every $n\ge1$. When $k=1$, $b_1=0$, hence $C_O=0$, and this bound applies as well.

**A complete native instance with positive coefficient.** Take the complete signed orbit of the Pell input $q=(1+2j+2k)/3$ above, with no restriction to the 96-state integral prefix. Its $G$ action is free, so $d=288$. Pair the eight factors $s_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$ and evaluate $q\cdot s_\alpha q\bar s_\beta$. The eligible overlaps and address multiplicities are

$$
\begin{array}{c|rrrrrrrr}
v&17/18&8/9&5/6&2/3&5/9&1/2&5/18&2/9\\
c(v)&4&2&4&8&4&2&8&8
\end{array}.
$$

The four top-layer pairs $(\alpha,\beta)$ are $(---,+--)$, $(-++,+++)$, $(+--,---)$ and $(+++,-++)$, with three entries in each sign string. The next layer has $(--+,-+-)$ and $(++-,+-+)$. These counts can be checked directly in the quaternion multiplication formula. We determine the components directly, avoiding counts from a restricted alphabet. Let $R$ be the Hurwitz automorphism $i\mapsto-i,j\mapsto k,k\mapsto j$, and put $p=s_{---}$, $r=s_{-++}$. The top layer consists exactly of $(p,Rp),(r,Rr)$ and their inverses. Since $\bar p r=k$ and conjugation by $p$ cycles the three coordinate axes, $p,r$ generate $H$. The top subgroup is therefore the graph $\{(A,RA):A\in H\}/\{\pm(1,1)\}$, of order 12. For the next-layer pair $A=s_{--+},B=s_{-+-}$, cancel the graph element with the same left factor to obtain $(1,(RA)^{-1}B)=(1,p)$. Conjugating these right factors by the graph generates the normal closure of $p$ in $H$, which is all of $H$: its noncentral commutator with a coordinate unit and its conjugates generate $Q_8$, and $p$ supplies the order-three quotient. Thus this layer generates all of $G$. Freeness converts the coset counts to $n_1=24,n_2=1$, with all later $n_j=1$, so

$$
C_O=\frac{23a\kappa}{288\pi Z_a(u)}\log\frac{17}{16}>0.
$$

The top layer was computed on the complete alphabet. Neither integral-prefix degrees nor its three-class counts were transferred to this orbit.

### Abel returns for the same source-holding clock {#ou-native-source-held-abel-return}

`ARGUED` Retain the actual paths, durations and cut phases of the [stationary source-holding preparations](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations). Still fix $O$, and put $\tau_{\min}=-\log U>0$, $\tau_{\max}=\max T_O$, $m_z=m_O(z)$ and $\bar m_O=\sum p_\lambda m_{\kappa\lambda}$. Conditioned on this orbit, the component preparation has time-mark law $\alpha_\lambda=p_\lambda$, whereas the original Palm preparation has $\alpha_\lambda=p_\lambda m_{\kappa\lambda}/\bar m_O$. For each, define

$$
\begin{aligned}
R_\alpha(t)&=\Pr_\alpha(X(t)=X(0)\mid O),\\
\mathcal A_\alpha(s)&=s\int_0^\infty e^{-st}\left(R_\alpha(t)-\frac1d\right)dt.
\end{aligned}
$$

Here $X$ reads the current signed state or complete ray, consistently with the choice of $d$. As $s\downarrow0$,

$$
\begin{aligned}
\mathcal A_{p}(s)&=C_O\frac{\log\log(1/s)}{\log(1/s)}
+o\!\left(\frac{\log\log(1/s)}{\log(1/s)}\right),\\
\mathcal A_{\mathrm{Palm}}(s)&=\frac{\tau_{\min}}{\bar m_O}C_O
\frac{\log\log(1/s)}{\log(1/s)}
+o\!\left(\frac{\log\log(1/s)}{\log(1/s)}\right).
\end{aligned}
$$

These are leading terms for Abel time averages. The [pointwise return law](appendix-h-native-pointwise-return.md#ou-native-pointwise-return-law) follows from a separate product estimate on the actual duration layers; the Abel proof below supplies no Tauberian inference.

**The exact holding-time transform.** Let $Q_z(t)_{xy}$ be the one-step probability of reaching $y$ from $x$ with duration $t$, summing addresses separately. Each $Q_z(t)$ is symmetric with row sum $f_{O,z}(t)$. Set

$$
\begin{aligned}
B_z(s)&=\sum_{t\in T_O}e^{-st}Q_z(t),\qquad P_z=\sum_tQ_z(t),\\
\phi_z(s)&=\sum_t e^{-st}f_{O,z}(t),\qquad
g_z(s)=\frac{1-\phi_z(s)}{s m_z},\qquad L_z=I-P_z.
\end{aligned}
$$

At an epoch origin, survival before the first completion has transform $(1-\phi_z(s))I/s$. Decomposing at that completion gives the renewal equation and the source transition transform $(1-\phi_z(s))(I-B_z(s))^{-1}/s$. At a stationary cut, the pending edge and residual time $r$ have joint density $Q_z(t)\,dr/m_z$ for $0<r<t$. Thus the first-completion transform is $(P_z-B_z(s))/(m_zs)$, and residual survival has transform $1/s-(1-\phi_z(s))/(m_zs^2)$. Joining this first segment to the epoch renewal equation gives the exact identity

$$
\begin{aligned}
s\widehat F_z(s)&=I-g_z(s)L_z(I-B_z(s))^{-1},\\
F_z(t)_{xy}&=\Pr_z(X(t)=y\mid X(0)=x).
\end{aligned}
$$

The inverse exists because $\phi_z(s)<1$. This calculation retains source holding and does not replace it by exponential holding times.

**A finite matrix argument uniform in the mark.** The constant row sums of the $Q_z(t)$ give

$$
I-B_z(s)=(1-\phi_z(s))I+L_{B,z},\qquad
L_{B,z}:=\phi_z(s)I-B_z(s)\ge0.
$$

Comparing graph energies edge by edge, and using $1-e^{-st}=s\int_0^t e^{-sr}dr$, gives the quadratic-form bounds

$$
\begin{aligned}
e^{-s\tau_{\max}}(s m_z I+L_z)
&\le I-B_z(s)\le s m_z I+L_z,\\
e^{-s\tau_{\max}}&\le g_z(s)\le1.
\end{aligned}
$$

Invert on the orthogonal complement of the constants, multiply by $L_z\ge0$, and take traces. Commutation is unnecessary: $\operatorname{tr}(L_zD^{-1})=\operatorname{tr}(L_z^{1/2}D^{-1}L_z^{1/2})$ preserves order, and $\operatorname{tr}[L_z(s m_zI+L_z)^{-1}]\le d-1$. The exact transform therefore yields

$$
\frac1d\operatorname{tr}s\widehat F_z(s)-\frac1d
=\frac1d\sum_{\ell=2}^d\frac{s m_z}{s m_z+\nu_\ell(z)}+O(s),
$$

uniformly for all $z\ge0$, with an error constant depending only on this orbit's $d,\tau_{\max}$. Mixing against any probability law of marks leaves an $O(s)$ error. The fractions are comparison quantities in the proof; $F_z$ still describes the actual process.

Since $\tau_{\min}\le m_z\le\tau_{\max}$, for each mode with $b>0$ these fractions tend uniformly to zero and one on the two sides of $\lambda=(1\pm\epsilon)\log(1/s)/(\kappa b)$. The error below the lower threshold is $O(s^\epsilon)$, as is the finite-mark contribution. The preceding tail squeeze gives the same leading coefficient. Modes with $b=0$ contribute $O(s)$. Finally, the finite duration law concentrates on $\tau_{\min}$ as $z\to\infty$, so $m_z\to\tau_{\min}$ and

$$
\sum_{\lambda>T}\frac{p_\lambda m_{\kappa\lambda}}{\bar m_O}
\sim\frac{\tau_{\min}}{\bar m_O}q(T).
$$

The bound $\sup_{\lambda>T}|m_{\kappa\lambda}-\tau_{\min}|\to0$ controls the difference directly, with no spectral moment assumption. Bounded transition probabilities and $\sum\alpha_\lambda=1$ justify all exchanges of Laplace integrals and mark sums. If the top graph is connected, its uniform positive gap also gives $\mathcal A_\alpha(s)=O(s)$; its pointwise exponential bound follows separately from the [stopped-product proof](appendix-h-native-pointwise-return.md#ou-native-pointwise-boundaries).

### Observable jump memory after source-state relaxation {#ou-native-window-memory}

`ARGUED` In either stationary preparation on the same fixed orbit, choose $0<h<\tau_{\min}$ and use the bounded finite-window reading

$$
J_h(t)=\mathbf1\{X(t+h)\ne X(t)\}
$$

to record a jump. At most one instruction completes in the window, and every strictly eligible edge changes the complete ray, so this remains observable after address erasure. The stationary residual formula gives $\mathbb E_zJ_h(0)=h/m_z$. Each completion contributes a time interval of length $h$ to this reading; these intervals are disjoint, with boundary error at most $2h$. Conditional on the mark, complete durations are IID and bounded, so the strong law gives $S_n/n\to m_z$. The initial residual is bounded, and the inverse-count inequalities give the completion count $C(T)/T\to1/m_z$. Consequently

$$
\frac1T\int_0^T J_h(t)dt\longrightarrow\frac h{m_z}
\quad\text{almost surely}.
$$

$$
\lim_{T\to\infty}\frac1T\int_0^T
\operatorname{Cov}_\alpha(J_h(0),J_h(t))dt
=h^2\operatorname{Var}_\alpha(1/m_{\kappa\lambda}).
$$

For the second identity multiply the first limit by $J_h(0)$, apply bounded convergence, use the conditional mean $h/m_z$, and subtract the square of the unconditional mean. Neither pointwise mixing nor nonarithmetic holding times are required; the Cesaro covariance is not a pointwise limit. The original full multiple-mark law gives strict positivity on every nonconstant-duration orbit: differentiating the finite sum gives $m'_z=-\operatorname{Var}_z(\tau)<0$, and both choices of $\alpha$ retain every mark. Constant-duration exceptions, single-mark preparations and the boundary $\kappa=0$ have zero variance. In general the exact criterion is whether $m_{\kappa\lambda}$ is constant almost surely under the chosen $\alpha$.

This is an explicit observation consequence of the [persistent posterior](#ou-native-persistent-posterior-detail) and [stationary path memory](appendix-a-actual-body-transport.md#ou-native-stationary-mark-memory): vanishing epoch and [pointwise native-time return excess](appendix-h-native-pointwise-return.md#ou-native-pointwise-return-law) do not erase the common mark from distant jump windows. The result concerns complete rays on a fixed orbit. Body registration can hide jumps, and different orbits have no shared positive duration floor. Source holding, positive $w$, gain $\kappa$, time preparation and physical clock calibration remain specified `MODEL` contracts. RH supplies the arithmetic spectral positions; it selects none of these dynamical contracts and does not establish physical unification.

<a id="ou-native-censored-epoch-filter-detail"></a>

**Age censoring of an unfinished instruction.** `ARGUED` Extend the epoch record to a
[source-holding raw-clock cut](appendix-a-actual-body-transport.md#ou-native-raw-cut-prediction)
under its contract of no advance preview of the pending edge. When addresses are disclosed, use the [complete addressed density and posterior](appendix-h-native-record-posteriors.md), which retains both pending selections and develops a same-window short/slow comparison and paid return in the same fixed native model.
Starting from the original epoch product preparation, suppose $n$ instructions have completed,
with sum $S_n$, observed current age $a$ and no subsequent jump.
Then $H_{O,z}(a)=\sum_{t>a}f_{O,z}(t)$ gives the exact posterior

$$
\pi_{n,a}(\lambda)=
\frac{\pi_n(\lambda)H_{O,\kappa\lambda}(a)}
{\sum_\nu\pi_n(\nu)H_{O,\kappa\nu}(a)}.
$$

Substitution of $\pi_n$ normalizes the likelihood
$p_\lambda e^{-\kappa\lambda S_n}D_O(\kappa\lambda)^{-n}H_{O,\kappa\lambda}(a)$;
the remaining factors from completed ray/address records are mark independent.
Feasible ages satisfy $0\le a<\max T_O$. Every finite mark has a positive survival factor at most one,
so the denominator is finite and positive. At $a=0$, $H=1$ recovers the epoch posterior;
at a supported duration use strict $t>a$.
The first edge after the cut is conditioned on survival; after completion the original persistent kernel continues.

A stationary preparation needs its own initial law. Put $\bar m_O=\sum_\lambda p_\lambda m_O(\kappa\lambda)$.
Given the complete current ray, the joint mark/age densities under the
[two stationary preparations](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations) are

$$
\begin{aligned}
P^{\mathrm{Palm}}(\lambda,A\in da\mid x)
&=\frac{p_\lambda H_{O,\kappa\lambda}(a)}{\bar m_O}\,da,\\
P^{\mathrm{comp}}(\lambda,A\in da\mid x)
&=\frac{p_\lambda H_{O,\kappa\lambda}(a)}{m_O(\kappa\lambda)}\,da.
\end{aligned}
$$

Both normalize because $\int_0^\infty H_{O,z}(a)da=m_O(z)$.
Observed age gives mark posteriors proportional to $p_\lambda H_{O,z}(a)$ and
$p_\lambda H_{O,z}(a)/m_O(z)$, respectively. Hidden age instead gives, after integration,
posteriors proportional to $p_\lambda m_O(z)$ and $p_\lambda$.
The age conditionals are regular conditional densities almost everywhere;
the survival formula supplies a natural version at every feasible age.
Further actual history must condition the joint law again.

**Finite records, population laws and unbounded elapsed time.** Under the original epoch preparation
or these two stationary preparations, finite data still do not certify the realized mark.
Given the initial ray, every legal finite word and feasible survival factor is positive at every mark.
For an exact stationary waiting time with unknown age, use Lebesgue density rather than
positive point probability of an exact reading. Record laws at different marks are mutually
absolutely continuous on every finite time window. A fixed orbit's positive minimum duration
bounds its number of jumps, legal words are countable, and the feasible density support is mark independent.
An almost surely finite nonanticipating stopping rule also gives no zero-error certificate:
a positive-probability certificate event meets some finite-time stopping event in positive probability,
and absolute continuity makes that same event possible at another mark.

At known age, the exact first-jump population ratio at two distinct surviving total durations
$t_1,t_2>a$ still gives $z$ by the [epoch population inversion](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification),
replacing $f_j$ by
$f_{O,z}(t_j)/H_{O,z}(a)$. If only one duration survives, this first-jump law does not identify $z$;
subsequent complete instructions still can.
Under the specified stationary phase contract, given $x,z$ with age hidden,

$$
\Pr(R>r\mid x,z)=\frac{\sum_t(t-r)_+f_{O,z}(t)}{m_O(z)},\qquad
\Pr(R\le r\mid x,z)=\frac r{m_O(z)}\quad(0<r<t_*(O)).
$$

Integrating phase within each edge proves these formulas. The exact conditional population law
therefore determines $m_O(z)$, and then $z$ off the exception.
It uses no unobserved age as data and makes no assertion for arbitrary alternative age laws
or assignment of an individual mark from an already mixed population.

From any such cut the time to the $n$th completion is $U_n=R_0+\sum_{j=1}^{n-1}\tau_j$.
The first residual is bounded, so $R_0/n\to0$; the [complete-duration limit](appendix-a-hopf-fiber-clocks.md#ou-native-clock-history-identification) gives $U_n/n\to m_O(z)$.
If $C(t)$ counts completions after the cut, nonexplosion and bounded maximum duration give $C(t)\to\infty$.
The inequalities $U_{C(t)}\le t<U_{C(t)+1}$ imply $C(t)/t\to1/m_O(z)$ almost surely.
This requires $t\to\infty$ and recovers $z$ off the exception even with hidden initial age.
The rational exception mass remains $24/Z$ under the epoch preparation and $P^{\mathrm{comp}}$,
and is $(24/Z)\log2/M_\mu$ under $P^{\mathrm{Palm}}$; recovery applies to the respective complements.
Known gain is needed for $\lambda=z/\kappa$. Ordinate sign, occurrence labels sharing an absolute ordinate,
and the calibration ambiguity $z\mapsto z+c$, $w(u)\mapsto w(u)u^{-c}$ with unknown relative weights
remain as in the epoch argument.
Source holding changes none of the observation contracts of the geometric results,
continuous endpoint limit or nearest-endpoint reflection test.

<a id="ou-native-source-holding-reflection-detail"></a>

**Reversal and the full-ray reflection form in the source-held raw clock.** `ARGUED`
In the [stationary raw-clock preparations](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations),
the source ray is read until its instruction completes. Ordinary elapsed-time reversal of this complete-ray process
holds exactly for preparations supported on the
[constant-duration exception $\mathcal E$](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-native-mark-erasure).
Nevertheless, every stipulated stationary component probability, including these reversible exceptions,
has a strictly negative OS pairing on the complete-ray cylinder algebra; two positive-time readings suffice.
The issue is which endpoint owns a holding interval and which interval lengths an elapsed-time cut sees.

Dependence between holding time and successor direction is an established issue in semi-Markov reversal theory;
see the direction-time independence condition in Ertel, van der Meer and Seifert,
[*Operationally Accessible Uncertainty Relations for Thermodynamically Consistent Semi-Markov Processes*, Section II.5](https://arxiv.org/html/2111.13113#S2.SS5).
The direct proof below gives the exact consequence for this native process, including atomic durations and hidden-mark mixtures,
without importing an unchecked extension of that paper's density formulation.

Keep all 64 addresses with multiplicity, the signed guard $0<u<1$, finite strictly positive weights,
a finite mark value $z=\kappa\lambda$ on each path (retaining the full countable spectral mixture),
and the original instruction-by-instruction conditional composition;
weights on the real carrier are Borel functions.
Write $i=(O,\lambda)$, $m_i=m_O(z)$ and $\delta(O)=\min T_O>0$ for the existing component data,
$p_i(x,y)$ for the address-erased complete-ray epoch kernel, and $\pi_O$ for the uniform ray law on its orbit.
Inverse addresses make $p_i$ symmetric. The full duration histogram is orbit constant, so the source-ray law
at a time cut under $P_i$ is also $\pi_O$: summing the length bias at each source gives the same $m_i$.
Take any component probability $\alpha(di)$, allowing orbit/mark correlations, and put
$P_\alpha=\int P_i\alpha(di)$. Neither finite $J_\alpha=\int m_i^{-1}\alpha(di)$
nor a uniform cross-orbit holding-time floor is assumed.

Reflection here is $(\Theta X)(t)=X(-t)$, without the spatial reflection $F$.
The full complete-ray future cylinder algebra contains all bounded Borel functions of rays at finitely many positive times;
For every such $F$, OS positivity requires $Q_\alpha(F)=\mathbb E_{P_\alpha}[\overline{F(\Theta X)}F(X)]\ge0$.
Every deterministic time has zero probability of being an epoch in each component and hence in the mixture.
On the space of right-continuous paths with left limits, use $X((-t)-)$ for reversal;
it has the same deterministic-time cylinder laws as the displayed convention.
The full-path total variation below also uses this right-continuous version.
Every legal address changes the complete ray: otherwise the absolute overlap is one, violating the guard.
Adjacent legal rays therefore determine their duration
$\tau(x,y)=-\log|q_x\cdot q_y|$, with unit representatives $q_x,q_y$.
The absolute value decodes an already legal positive overlap and admits no negative-overlap edge.

**Exact reversal classification.** Let $\mathscr S$ be the two-sided ray-path event that every complete interval
holding $x_n$ has length $L_n=\tau(x_n,x_{n+1})$.
Each path has only finitely many genuine jumps on compact time windows. Dense rational-time complete-ray readings
therefore recover these intervals, neighboring rays and lengths, making $\mathscr S$ measurable;
$P_\alpha(\mathscr S)=1$.
After reversal the same interval has successor $x_{n-1}$, so the reversed path belongs to $\mathscr S$ exactly when
$L_n=\tau(x_n,x_{n-1})=L_{n-1}$ for every $n$.
Off $\mathcal E$, the [original conditional duration law](#ou-native-persistent-posterior-detail)
is IID with at least two positive-probability values.
The probability that all subsequent complete durations agree is zero: if their probabilities are $a_j$,
the probability that the first $N$ agree is $\sum_j a_j^N\to0$.
Stationary suspension length-biases the current edge; subsequent complete instructions retain the original conditional law.
Thus $\Theta_*P_i(\mathscr S)=0$ off the exception.
On $\mathcal E$ all durations are $\ell=\log2$, and the kernel is mark independent and reversible.
Reversing the stationary epoch ray sequence and sending uniform phase $r\mapsto\ell-r$ preserves $P_i$.
Writing $e_\alpha=\alpha\{i:O\subset\mathcal E\}$ gives

$$
P_\alpha=\Theta_*P_\alpha\quad\Longleftrightarrow\quad e_\alpha=1,
\qquad
\|P_\alpha-\Theta_*P_\alpha\|_{\mathrm{TV}}=1-e_\alpha,
\quad \|P-Q\|_{\mathrm{TV}}:=\sup_B|P(B)-Q(B)|.
$$

The event $\mathscr S$ gives the lower bound, since $\Theta_*P_\alpha(\mathscr S)=e_\alpha$.
The exceptional submeasure of mass $e_\alpha$ shared by the two laws gives the upper bound.
The event does not read the mark, so the conclusion holds for hidden or visible marks and component mixtures.
Rational-time cylinders generate the measurable structure of these paths; failure of reversal invariance therefore
also appears in some finite cylinder law. The exact total variation formula concerns complete infinite paths.
It asserts neither singularity in every finite window or sparse sampling nor a finite-record discrimination rate.

**A negative cylinder without a uniform holding-time floor.** For a bounded real ray reading $f$,
fix a component and take $0\le u<\delta(O)$. At most one jump is crossed.
In the stationary phase integral the phases crossing the next epoch have length exactly $u$, so

$$
\begin{aligned}
\mathbb E_{P_i}(f(X_u)-f(X_0))^2
&=\frac{u}{m_i}\mathbb E_{Q_i}(f(x_1)-f(x_0))^2,\\
R_i^f(u):=\mathbb E_{P_i}[f(X_0)f(X_u)]
&=\pi_O(f^2)-\frac{u}{2m_i}\mathbb E_{Q_i}(f(x_1)-f(x_0))^2.
\end{aligned}
$$

The second identity expands the squared increment using stationarity alone; it requires neither reversal invariance
nor a Markov source-holding process.
To obtain one test under the full mixture, put $B_n=\{O:\delta(O)\ge1/n\}$.
The finite legal-overlap formulas make $\delta$ a Borel invariant readable from the current complete ray;
$B_n$ increases to all orbits. Choose $\alpha(B_n)>0$ and set $\epsilon=1/n$.
The ten projector coordinates $\phi_{ab}([q])=q_aq_b$ for unit $q$, $0\le a\le b\le3$, separate complete rays.
Every legal edge changes at least one coordinate, so at least one $\phi=\phi_{ab}$ satisfies

$$
\begin{aligned}
A&=\int_{B_n}\pi_O(\phi^2)\,\alpha(di)>0,\\
b&=\int_{B_n}\frac{\mathbb E_{Q_i}(\phi(x_1)-\phi(x_0))^2}{2m_i}\,\alpha(di)>0.
\end{aligned}
$$

Take $h(x)=1_{B_n}(O(x))\phi(x)$. This is a current-ray observable in the original law,
not a separately conditioned physical preparation.
It vanishes along the entire path outside $B_n$; inside $B_n$, $m_i\ge\epsilon$, so
$b\le2\|\phi\|_\infty^2/\epsilon<\infty$.
Integrating the preceding identities gives $R_h(u)=A-bu$ for $0\le u<\epsilon$.
Only a bounded local intensity is integrated. The argument applies when $J_\alpha=\infty$
and exchanges no divergent global derivative with an integral.

In any prescribed future window $(0,T)$, choose distinct positive $s,t<T$ small enough that
$2\max(s,t)<\epsilon$ and $R_h(2t)>0$.
By stationarity, the ordinary reflection matrix of $h(X_s),h(X_t)$ and its determinant are

$$
H=\begin{pmatrix}A-2bs&A-b(s+t)\\A-b(s+t)&A-2bt\end{pmatrix},
\qquad \det H=-b^2(s-t)^2<0.
$$

The actual two-time cylinder
$F=h(X_s)-R_h(s+t)h(X_t)/R_h(2t)$ therefore has
$Q_\alpha(F)=\mathbb E_{P_\alpha}[\overline{F(\Theta X)}F(X)]=\det H/R_h(2t)<0$.
Negativity also holds in the full continuous complete-ray cylinder algebra and in the projector-coordinate polynomial cylinder algebra.
Indeed, the time-cut marginal is a Borel probability on compact $\mathbb{RP}^3$, including for rationally supported preparations.
Continuous functions are dense in its $L^2$ space. Projector coordinates separate points and their algebra contains constants,
so Stone–Weierstrass makes their polynomials uniformly dense in continuous functions.
Approximate $h$ by these polynomials in that $L^2$ norm.
Stationarity gives the same approximation error at every positive and reflected test time;
Cauchy–Schwarz makes the finitely many reflection products converge.
A sufficiently good finite-degree approximation retains a strictly negative pairing.
No continuity of the jump paths is required. On a fixed known complete orbit, the [uniform finite certificate](appendix-h-native-uniform-reflection-certificate.md#ou-native-uniform-certificate) extends this affine proof to prespecified times, coefficient, and geometric negative margin, with a lawful body polynomial, readout/timing errors, and independent whole-record confidence bounds. Arbitrary orbit mixtures retain the existence scope proved here.

**An explicit negative value in the reversible exception.** On the rational-unit carrier the exception consists of twelve Hurwitz rays.
Set $h_H(x)=1_{\{x=[1]\}}$, which vanishes on every other native orbit.
If this orbit has time mass $e_H>0$, the uniform source law and constant duration $\ell$ give
$R_H(u)=(e_H/12)(1-u/\ell)$ for $0\le u<\ell$: a legal single jump must leave $[1]$.
At $s=\ell/8,t=\ell/4$,

$$
Q_\alpha\bigl(4h_H(X_s)-5h_H(X_t)\bigr)=-\frac{e_H}{24}.
$$

The Hurwitz-only preparation thus gives $-1/24$, despite having reversible paths and an erasable mark.
For the original rational height law the three preparations have exact exceptional time masses

$$
e_{\mathrm{comp}}=\frac{24}{Z},\qquad
e_{\mathrm{Palm}}=\frac{24\ell}{ZM_\mu},\qquad
e_{\mathrm{mark}}=\frac{24\ell}{Z}\sum_\lambda\frac{p_\lambda}{B_\mu(\kappa\lambda)}.
$$

Each lies strictly between zero and one: nonexceptional orbits also have positive mass,
and every preparation density is finite and strictly positive.
The explicit negative values are respectively $-1/Z$, $-\ell/(ZM_\mu)$ and
$-(\ell/Z)\sum_\lambda p_\lambda/B_\mu(\kappa\lambda)$; the full-path reversal distances are respectively $1-e$.
The real exception has 24 rays and is null in the separately specified Haar preparation,
so all three absolutely continuous suspensions have $e=0$.
Their forward and reversed complete path laws are mutually singular.
Their OS obstruction follows from positive-mass localization by $B_n$; a Haar-null Hurwitz atom cannot establish it.

For a general localized reading the slope vanishes exactly when its difference across every legal edge
vanishes on almost every selected component.
[Acute connectivity](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits) makes this equivalent to being orbit constant.
Orbit invariants and the persistent mark alone, if visible, are constant along each path, and their algebra has
$Q(F)=\mathbb E|F|^2$.
The determinant vanishes in this zero-energy case or when $s=t$; the full complete-ray algebra always supplies a reading with $b>0$.
Thus the conclusion does not exclude positivity on smaller algebras.
A single finite mark, hidden marks or $\kappa=0$ leaves the geometric support and negativity arguments intact;
zero weights or an infinite-tilt limit deleting edges changes the hypotheses.

This calculation uses stationary source-holding preparations; the age-zero epoch-started experiment remains a different experiment.
The two-instruction epoch theorem for $P_\lambda^2$ uses its Markov link cut.
The Pell nearest-endpoint observation below uses a reversal-even block-midpoint convention.
Neither identifies outgoing-edge-dependent source intervals with a positive ordinary elapsed-time reflection form.
The [local absolute-continuity criterion for actual positions](#ou-actual-position-os-obstruction-detail)
concerns continuous paths and cannot be applied directly to these jump paths.
Classical RH remains the proved input [@thm-ou-ch03-imported-rh]; these probability deductions for the specified native process
add neither a physical identification nor a new Lean-verified statement.

<a id="ou-native-registered-body-reflection-detail"></a>

**Reversal and a negative two-time pairing on the actual registered body.** `ARGUED`
Collapsing the future tip hides some instructions. Does it also hide the obstruction to ordinary elapsed-time reversal?
The following exact conclusions answer this for the same process.
Use the [actual full-imaginary-space boundary and geometric dependencies](appendix-a-actual-body-transport.md#ou-boundary-body-reflection-dependencies),
and put $Y(t)=\rho(X(t))\in K$, $P_\alpha^Y=\rho_*P_\alpha$, with registration applied pointwise to paths.
Retain the original 64 addresses, multiplicities, strict signed guard $0<u<1$, raw duration $\tau=-\log u$,
finite strictly positive weights (Borel on the real carrier), one finite persistent mark $z=\kappa\lambda$ per path,
and the original conditional instruction composition.
Allow $\kappa=0$, any component probability $\alpha$ with orbit/mark correlations, hidden marks,
no uniform duration floor and $J_\alpha=\infty$.
The rational-unit preparation and the separately specified real/Haar preparations use this argument on their respective carriers;
no rational preparation on other square classes is added.
Reflection is still ordinary time reflection $\Theta Y(t)=Y((-t)-)$, without geometric $F$.
With the same $e_\alpha=\alpha\{i:O\subset\mathcal E\}$,

$$
P_\alpha^Y=\Theta_*P_\alpha^Y\ \Longleftrightarrow\ e_\alpha=1,
\qquad
\|P_\alpha^Y-\Theta_*P_\alpha^Y\|_{\mathrm{TV}}=1-e_\alpha,
\quad \|P-Q\|_{\mathrm{TV}}=\sup_B|P(B)-Q(B)|.
$$

Moreover, for every $\alpha$ and every $T>0$ there are distinct $s,t\in(0,T)$,
a real polynomial $p$ of the actual ambient coordinates $(U,W_1,W_2,W_3)$ and a real number $c$ such that

$$
F=p(Y_s)-c\,p(Y_t),\qquad
Q_\alpha^Y(F):=\mathbb E_{P_\alpha^Y}[\overline{F(\Theta Y)}F(Y)]<0.
$$

We prove the complete-path event and finite-cylinder statements separately.

**A path event reading only uncollapsed intervals.** Define $\mathscr S_K$ as follows.
For every complete maximal constant interval whose current body state is $b\ne C$ and whose next body state is $c\ne C$,
its length must equal $\tau(\rho^{-1}b,\rho^{-1}c)=-\log|q_b\cdot q_c|$, using unit ray representatives.
On these intervals of the forward process, the neighboring preimages form an already legal edge;
the absolute value decodes its positive overlap and admits no negative-overlap edge.
The event puts no condition on lengths of $C$ intervals: one such interval can merge several invisible instructions within the tip.
Uncollapsed fibers are singletons and a legal edge changes its complete ray.
Thus every tested uncollapsed interval is exactly one raw source-holding interval, and $P_\alpha^Y(\mathscr S_K)=1$.

This is a body-path measurable event. Every compact window has finitely many raw jumps and hence finitely many visible jumps.
Every nonempty constant open interval contains a rational time; rational readings recover its endpoints, length and successor
by rational suprema and infima. For example, for rational $r$ inside it, the right endpoint is the supremum of those rational $a>r$
for which $Y(v)=Y(r)$ at every $v\in[r,a)\cap\mathbb Q$; use the analogous formula on the left.
Limits of rational readings after the right endpoint give its successor.
Enumeration by rational times, with duplicates removed, recovers all complete intervals.
These operations and the uncollapsed inverse are Borel, so imposing the displayed equalities on all such intervals is measurable.
Incomplete or infinite intervals are not tested. Under the stipulated component laws, finite-chain irreducibility
gives recurrent visits to uncollapsed points, so a run of hidden instructions within the tip also terminates almost surely.

On every nonexceptional component, the uncollapsed path $Ly\to Lq\to Lz$ proved in the body page recurs almost surely,
with $\tau(Ly,Lq)\ne\tau(Lq,Lz)$.
The forward central interval holds $\rho(Lq)$ for length $\tau(Lq,Lz)$.
After reversal its successor is $\rho(Ly)$, so $\mathscr S_K$ requires the different length $\tau(Lq,Ly)$.
Consequently $\Theta_*P_i^Y(\mathscr S_K)=0$.
On $\mathcal E$, the existing full-ray reversal proof gives the reversible stationary law of constant duration $\ell=\log2$.
Pointwise deterministic registration preserves its reversal invariance, including when tip intervals merge.
Thus $\Theta_*P_\alpha^Y(\mathscr S_K)=e_\alpha$.
This event gives the total variation lower bound $1-e_\alpha$.
The common reversible exceptional submeasure of mass $e_\alpha$ gives the matching upper bound and the stated equivalence.
The event reads no mark, orbit label, address or direction within the tip; arbitrary hidden-component mixtures cannot cancel the obstruction.

**Localizing a body reading in the original preparation.** Retain $\delta(O)=\min T_O>0$ and
$B_n=\{O:\delta(O)\ge1/n\}$ from the full-ray proof.
The finite legal-overlap formulas make these Borel orbit invariants, and $B_n$ increases to all orbits.
Choose $\alpha(B_n)>0$, put $\epsilon=1/n$, use the continuous body reading $k$ above, and define

$$
h(b)=\begin{cases}
1_{B_n}(O(\rho^{-1}b))\,k(b),&b\ne C,\\
0,&b=C.
\end{cases}
$$

This is a bounded Borel body reading. Since $k(C)=0$, its pullback is exactly
$1_{B_n}(O(x))k(\rho x)$ on every ray, including inputs from different orbits registered at the same tip.
It vanishes along the whole path in every unselected component, without changing or conditioning the physical preparation.
In the epoch expressions below, abbreviate $k(\rho x)$ to $k(x)$.
For selected components and $0\le u<\epsilon$, the preceding stationary phase calculation crosses at most one raw instruction and gives

$$
\begin{aligned}
R_h(u)&=\mathbb E[h(Y_0)h(Y_u)]=A-bu,\\
A&=\int_{B_n}\pi_O(k^2)\,\alpha(di)>0,\\
b&=\int_{B_n}\frac{\mathbb E_{Q_i}(k(x_1)-k(x_0))^2}{2m_i}\,\alpha(di)>0.
\end{aligned}
$$

Strict positivity follows from the positive edge energy of $k$ on every orbit.
The bounds $0\le k\le1$ and $m_i\ge\epsilon$ give $b\le1/(2\epsilon)<\infty$.
An invisible tip-to-tip edge contributes zero increment; a merged body interval is never substituted for one raw instruction.
Only bounded local intensity is integrated, even if the global intensity diverges.
In any $(0,T)$ choose distinct sufficiently small positive $s,t$ with $2\max(s,t)<\epsilon$ and $A-2bt>0$.
Stationarity gives reflection determinant $-b^2(s-t)^2$, so $c=(A-b(s+t))/(A-2bt)$ yields

$$
Q_\alpha^Y\bigl(h(Y_s)-c h(Y_t)\bigr)
=-\frac{b^2(s-t)^2}{A-2bt}<0.
$$

Finally replace this actual body reading by a coordinate polynomial.
The time-cut marginal $\mu_K$ is a Borel probability on compact $K$, including for rational-unit-supported preparations.
Continuous real functions are dense in $L^2(\mu_K)$.
Ambient coordinates separate points of $K$ and their algebra contains constants, so Stone–Weierstrass makes coordinate polynomials
uniformly dense in the continuous functions.
Take real polynomials $p_j\to h$ in this $L^2$ space, and put $F_j=p_j(Y_s)-c p_j(Y_t)$.
Stationarity bounds the error on each of the forward and reflected sides by $(1+|c|)\|p_j-h\|_2$.
Cauchy–Schwarz bounds $Q(F_j)-Q(F)$ by these errors times a sum of bounded $L^2$ norms.
Hence $Q(F_j)\to Q(F)<0$, and some finite-degree polynomial supplies the required witness.
The degree, test times and negative magnitude may depend on $\alpha$; there is no uniform experimental resolution or degree bound here.

On the rational Hurwitz exception, the original $h_H$ is exactly the past-tip indicator, since that tip has preimage $[1]$ alone.
Thus the existing explicit value $Q(4h_H(Y_{\ell/8})-5h_H(Y_{\ell/4}))=-e_H/24$ holds unchanged.
Other square classes in the real exception are covered by the general $k$ argument, including invisible tip-to-tip edges.
The original three rational preparations retain their stated $e$ and $1-e$ formulas.
The three real Haar suspensions still have $e=0$, so their complete forward and reversed body path laws are mutually singular.
This infinite-path statement asserts neither singularity in every finite window or sparse sampling nor a finite-record discrimination rate.
If $e<1$, rational-time cylinders generate the path measurable structure, so some finite deterministic-time body cylinder law fails reversal invariance.
The determinant vanishes for a chosen zero-edge-energy reading or $s=t$;
the algebra of readings constant along paths still has $Q(F)=\mathbb E|F|^2$.
The full body algebra always contains the positive-energy reading constructed above and fails ordinary OS positivity even when $e=1$.
These are written deductions on the existing `MODEL`; classical RH remains the proved frozen input [@thm-ou-ch03-imported-rh].
The [four zero-fit physical derivations](ch15-s05-projection-bridge-hexagram-gates-and-three-red-lines.md#sec-ou-ch15-5-4) remain at $0/4$.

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

## Antipodal joining and the three possible spectral bands {#ou-boundary-native-acute-three-bands}

`ARGUED` On a fixed complete signed orbit, the first threshold joining a spinor to its antipode is the whole-orbit connectivity threshold $B$. Before connection the signed components occur in antipodal pairs. On a free orbit, the component counts can decrease from $288$ through $96$ and $24$ to $1$. A fixed nonfree orbit can omit further decreases. Thus at most three overlap layers lower the component count and produce spectral bands. [Overlap levels and return probabilities](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-levels)

Use the four tetrahedral vectors $\alpha_i$ of sign product $+1$, with squared norm three. If $R$ is the rotation by quaternion conjugation, set $D_{ij}=\alpha_i^\mathsf{T}R\alpha_j$ and $O_{ij}=(1+D_{ij})/4$. The matrix with rows $(1,\alpha_i^\mathsf{T})/2$ is orthogonal. It conjugates $\operatorname{diag}(1,R)$ to $O$, so $O$ is orthogonal of determinant one with row and column sums one. At cutoff $v>1/2$ a position contributes one inverse pair if $O_{ij}\ge v$ or $O_{ij}\le 1/2-v$. The first case has equal left and right sign products. The second uses the opposite right sign and overlap $1/2-O_{ij}$. The overlap-one addresses can be included here as self-loops. With a right increment in group coordinates, its action on the actual orbit is unchanged because it fixes the seed.

Two occupied positions in a row or column force both types there. With two entries of one type, the sum of one forces an entry of the opposite type among the other two. Two occupied positions in one row also force an occupied position in a different row. Indeed, let $c=(4v-1)/3$. All rows and columns of $D/3$ have sum zero and squared norm $4/3$. If the other rows were empty, their entries would have modulus below $c$, giving $c^2>1/3$. In the occupied row, the smaller remaining entry $p$ after removing two qualifying entries has $p^2\le2/3-c^2<c^2$. The other three entries of its column lie in $(-c,c)$ and sum to $-p$. Their sum of squares is strictly below $2c^2+p^2$. On the closed cube the maximum at this sum occurs at a vertex with two entries $c,-c$. The column norm and the bound on $p$ instead give a sum of squares $4/3-p^2\ge2c^2+p^2$, a contradiction. The column version follows by transposition.

If both types occur and there are two distinct axes on each side, the group generated by the qualifying addresses is the whole group. Take the ratio of two addresses of opposite types, after choosing the positive sign product on the left in each inverse pair. Its left factor lies in $Q_8$ and its right factor lies outside $Q_8$. The fourth power therefore gives identity on the left and an element outside $Q_8$ on the right. Each side generates $H$, since two different axes give distinct order-three subgroups of $A_4$. The conjugates of an element outside $Q_8$ normally generate $H$. Its commutator with a coordinate unit gives a noncentral element of $Q_8$, and conjugation supplies the other axes. Thus the right factor is in the generated subgroup, and the surjective left projection gives the full product. This handles repeated rows or columns and mixed types in a matching.

A matching of one type extends to an orientation-preserving map of the four tetrahedral axes with their prescribed signs. Equal signs require an even permutation. Opposite signs require an odd permutation followed by negating all four vectors. With at most two matches, either parity can be chosen on the unused positions. For three or four matches of the wrong parity, reorder the columns by the forced permutation and, in the opposite-sign case, interchange $O$ with $J/2-O$ for the all-one matrix $J$. The result $F$ is orthogonal with determinant minus one and fixes the all-one vector. Its matched diagonal entries are at least $v$. Its trace is at most two, so four matches are impossible. With three, the fourth row is unoccupied. The centered entries of that row have absolute value below $v-1/4$ and squared sum $3/4$. This gives $v>(1+\sqrt3)/4>2/3$.

Write $u$ for a unit $-1$ eigenvector of $F$ perpendicular to the all-one vector, and $t$ for the rotation cosine on the remaining two-plane. Its diagonal is
$$
F_{ii}=(1+3t)/4-(1+t)u_i^2.
$$
The three matched entries imply $u_i^2\le(1-v)/2<1/6$ there. Set $m=\max_{i\le3}|u_i|$. The first three coordinates have the same weak sign. With mixed signs, their magnitudes lie in $[0,m]$ and the zero sum would give $\|u\|^2\le6m^2<1$, by taking the maximum of the squared norm over the eight corners. With a shared sign, $u_4^2+m^2\ge5/6$. In fact, after choosing the first three magnitudes as $m,a,b$, this is equivalent to $2m^2-4(a^2+b^2)+2m(a+b)+2ab\ge0$. The expression is concave separately in $a,b$ and nonnegative at all four corners of $[0,m]^2$. It follows that the smallest matched diagonal plus $F_{44}$ is at most $(1+3t)/2-(5/6)(1+t)\le1/3$. Thus $F_{44}\le1/2-v$ and gives the opposite type. This excludes the wrong parity.

The resulting axis map lifts to a normalizer of $H$, since it permutes the eight literal half-units. It turns the matched addresses into diagonal ones. A single inverse pair has order three and cannot exchange antipodes. Two matched axes generate the diagonal copy of $A_4$ and determine the axis map. Their conjugation action preserves the real coordinate of the transformed seed. This coordinate is nonzero. For a purely imaginary unit seed $p$, two matching overlaps above $1/2$ would require two squared projections $|\langle p,\alpha_i\rangle|^2>2$, since $4u_a-1=-3+2|\langle p,\alpha_i\rangle|^2$. Their sum is at most four by the largest eigenvalue of the two rank-one forms. Hence no disconnected threshold component contains an antipodal pair, including in nonfree orbits.

The connectivity bound $B\ge1/2$ covers the last joining level. Before it the generated group can pass only from the trivial group to order three and then to the diagonal group of order twelve. A change of component count on the actual orbit requires one of these inclusions to be strict. At every disconnected level the signed and projective return plateaus agree because the projective component and vertex counts are both halved. For the free seed $(6,3,1,0)/\sqrt{46}$, exact quaternion multiplication gives all three drops at $44/46$, $40/46$ and $39/46$.

### Return curves on a free orbit with all three bands {#ou-boundary-native-acute-three-band-return}

`ARGUED` Suppose that adding the overlap layers $U,V,B$, in decreasing order, gives the three decreases in component count and the subgroup chain $1<C_3<D<G$, with $D$ a twisted diagonal $A_4$. The top layer consists of one inverse pair. Its components are triangles, so at fixed time $\tau$ the return tends to $1/3+(2/3)e^{-3\tau/2}$ in both the signed and projective representations.

At $V$ the four $C_3$ components within each $D$ component form the natural four-point carrier of $A_4$. Its stabilizer of one point cycles the other three. Each of the $r$ critical addresses outside $C_3$ always leaves its current component, so the compressed adjacency has off-diagonal weight $r/3$. The counting Laplacian has eigenvalue $4r/3$ with multiplicity three in each $D$ component. The top row multiplicity is two, giving return limit $1/12+(1/4)e^{-2r\tau/3}$ at time $\tau(U/V)^s$ in both representations.

At $B$, turn $D$ into the ordinary diagonal by the normalizer. The component of $(l,r)$ is given by $x=l\bar r\in H$. A critical increment $(a,b)$ after mixing within this component sends $x$ to $l k a\bar b\bar k\bar r$, with $k$ uniform in $H$. This is left multiplication by a uniform conjugate of $a\bar b$. Let $r_d$ count critical literal addresses with Hamming distance $d$ between the two sign triples in the new coordinates. For $d=1,2,3$, the real part of $a\bar b$ is $1/2,0,-1/2$, respectively. Distance zero contributes holding.

| Antipodal parity | Representation | Counting Laplacian eigenvalue | Multiplicity |
| --- | --- | --- | --- |
| Even | Constant | $0$ | 1 |
| Even | Nontrivial quotient characters | $3(r_1+r_3)/2$ | 2 |
| Even | Adjoint | $r_1+4r_2/3+r_3$ | 9 |
| Odd | Natural spinor | $r_1/2+r_2+3r_3/2$ | 4 |
| Odd | Two quotient twists | $5r_1/4+r_2+3r_3/4$ | 8 |

Uniform conjugacy-class averaging acts by character divided by dimension. The two nontrivial $H/Q_8$ characters give ratio $-1/2$ at odd distance after pairing inverses and ratio one at even distance. The adjoint and natural spinor ratios are $(4x^2-1)/3$ and $x$ for real part $x$. The two quotient twists multiply the spinor ratio by the quotient character. Subtracting the weighted ratios from the row sum gives the displayed eigenvalues. The listed representations exhaust the regular representation since their squared dimensions sum to $24$.

For $q=(6,3,1,0)/\sqrt{46}$, the first two levels use respectively one and two opposite-sign pairs. They are the positions $(3,2)$ and $(1,3),(2,4)$ in the tetrahedral order $(-1,-1,1),(-1,1,-1),(1,-1,-1),(1,1,1)$. Their common normalizer extends the match by the permutation $(3,4,2,1)$ with signs reversed. At $39/46$ the same-sign positions $(1,1),(4,4)$ add four distance-one addresses in these diagonal coordinates. The intermediate return is $1/12+(1/4)e^{-8\tau/3}$. At time $\tau(U/B)^s$, the even and odd heat traces tend to $T_+=1+2e^{-3\tau}+9e^{-2\tau}$ and $T_-=4e^{-\tau}+8e^{-5\tau/2}$. The signed return tends to $(T_++T_-)/288$ and the projective return to $T_+/144$. The probability of returning with opposite sign conditional on return to the ray tends to $(1-T_-/T_+)/2$.

### The first sign-return term after a diagonal stage {#ou-boundary-native-acute-critical-sign-onset}

`ARGUED` Whenever the stronger subgroup is diagonal after the normalizer change, only Hamming-distance-one addresses move between its components at $B$. At least two entries on the same-sign diagonal of $O$ then exceed $B$, and all stronger addresses belong to that diagonal. A distance-two address would give $O_{ij}=B$ off the diagonal. If $i$ or $j$ has a stronger diagonal entry, the corresponding row or column has two entries of sum greater than $2B$. One other entry is then below $1/2-B$, giving a stronger off-diagonal address. Otherwise $i,j$ are the two other axes. Their rows are unoccupied above $B$, so the centered squared norm gives $B\ge(1+\sqrt3)/4>2/3$. Swap columns $i,j$. This gives the improper orthogonal matrix used above with three diagonal entries at least $B$. Its fourth diagonal is at most $1/3-B<1/2-B$, again yielding a stronger off-diagonal address.

A distance-three address at $B$ would give $O_{ii}=1/2-B$. That row is unoccupied above $B$ and also gives $B\ge(1+\sqrt3)/4$. Write the transformed unit spinor as $w+\mathbf v$ and $r=\|\mathbf v\|$. The sum of the two stronger diagonal overlaps is at most $2-r^2$, since the sum of the corresponding two rank-one forms has top eigenvalue four. As both overlaps exceed $B$, every diagonal entry is at least $1-3r^2/2>3B-2>1/2-B$. Thus distance three is also excluded.

This compression applies to a nonfree orbit with the diagonal stage as well. Its stabilizer normalizes the stronger subgroup because it preserves all address overlaps by conjugation. A pair normalizing the diagonal must have factors differing by a central sign. The pairs that differ by a minus sign negate the nonzero real coordinate of the transformed seed, so the signed stabilizer lies in the diagonal. The contracted signed carrier still has $24$ equally weighted components. At the $B$ time scale, use $\theta=\tau r_1/m_U$. The contracted walk jumps uniformly among the eight positive-real half-units at unit rate in $\theta$.

The limiting opposite-sign probability conditional on return to the ray is
$$
\frac12\left(1-\frac{4e^{-\theta/2}+8e^{-5\theta/4}}{1+2e^{-3\theta/2}+9e^{-\theta}}\right)
=\frac{\theta^3}{384}+O(\theta^4)
\qquad(\theta\downarrow0).
$$
The formula uses the odd heat trace divided by the even one. Geometrically, after mixing within the diagonal components, a sign flip requires three positive half-unit jumps. Each of the eight triples made of three copies of the same half-unit has product $-1$. Any pair that can be completed to product $-1$ by a third positive-real half-unit must have real part $-1/2$, which requires that the first two sign triples agree. The cubic coefficient is therefore $(8/8^3)/3!$.

## The exact elapsed-time renewal law of the native Pell class contrast {#ou-pell-elapsed-renewal-law-detail}

`ARGUED` In the signed 96-state Pell orbit and the actual-duration nearest-endpoint observation above, fix a persistent mark $z=\kappa\lambda$. Write $D(z)=\sum_e w(u_e)e^{-z\tau_e}$, where $\tau_e=\log(N/u_e)>0$ over the common acute row with all address multiplicities, and assume the stated conditional native transition law at every instruction. For any raw overlap the two nonzero class increments have equal outgoing counts, by conjugation invariance, inverse symmetry and counting over the transitive orbit. Thus the conditional pair of duration and class increment given every past is a fixed product law, with the increment uniform on $\{-1,1\}$. Iteration makes these pairs independent at successive instructions, conditional on the mark. The block duration $L=\tau_1+\tau_2$ has finite positive support, mean $a$, and Laplace transform $\phi(s)=[D(z+s)/D(z)]^2$. The contrast has block factor $\alpha=1/4$ and squared norm 2.

At a stationary elapsed-time origin write $B(t)$ for the number of block midpoints crossed in time $t$. Conditional on durations and the initial phase the contrast correlation is $R_z(t)=2\mathbb E\alpha^{B(t)}$. The duration law viewed from a block midpoint is the original independent block law. The $n$th following midpoint has displacement $L_0/2+L_1+\cdots+L_{n-1}+L_n/2$. For the count of successors $N(t)$ at this midpoint origin put $G_P(t)=\mathbb E\alpha^{N(t)}$. Using $\alpha^N=(1-\alpha)\sum_{n>N}\alpha^{n-1}$ yields $G_P(t)=\Pr(Y>t)$, where $Y=L_0/2+L_1+\cdots+L_J+L_{J+1}/2$ and $J$ is independent with $\Pr(J=j)=(1-\alpha)\alpha^j$, $j\ge0$. The block lengths in this expression are independent.

The stationary midpoint point process has intensity $1/a$. In the integral over uniform phase of each current block, sum over midpoint indices and reindex the stationary block record to each indicated midpoint. The resulting phase intervals partition the real line, giving the ordinary block law and Lebesgue intensity $1/a$. Applying this identity to the pathwise telescope $1-\alpha^{B(t)}=(1-\alpha)\sum_{u\in(0,t]\ \mathrm{midpoint}}\alpha^{\#\mathrm{midpoints\ in\ }(u,t]}$ gives the exact formula

$$
\frac{R_z(t)}2=1-\frac{1-\alpha}{a}\int_0^t G_P(v)\,dv=\frac{1-\alpha}{a}\mathbb E[(Y-t)_+].
$$

The second equality uses $\mathbb E\alpha^{B(t)}\to0$ as $t\to\infty$. In particular, writing $m=\min L>0$, the correlation is exactly affine throughout $0\le t\le m$, where its initial slope is $-2(1-\alpha)/a$. Its normalized Laplace transform at real $s>0$ is

$$
\int_0^\infty e^{-st}\frac{R_z(t)}2\,dt=\frac1s-\frac{1-\alpha}{as^2}+\frac{(1-\alpha)^2\phi(s/2)^2}{as^2(1-\alpha\phi(s))}.
$$

Define $r>0$ by $\alpha\mathbb E e^{rL}=1$, equivalently $D(z-r)=2D(z)$. This root is unique by positivity of the durations. The law is nonarithmetic. Indeed the Pell parameter $k\ge2$ in $N=2k^2+1=h^2$ is even. The common row contains the positive acute overlaps $w=k^2+1$, $u=k(k+2)$ and $v=k(k+1)$ by the exact native word computations. Any prime $p\mid k+1$ is odd, divides $v$, and divides neither $u$ nor $w$ since $k\equiv-1\pmod p$. Therefore $v/w$ and $u/w$ have different $p$-valuations, respectively positive and zero. Their positive logarithms have irrational ratio, by raising a hypothetical rational logarithm ratio to integral powers and comparing valuations. The three supported block durations $2\log(N/w),2\log(N/u),2\log(N/v)$ have two differences with irrational ratio, excluding even an affine lattice containing the support.

For the exact leading coefficient, tilt the block law $F$ to $F_r(dx)=\alpha e^{rx}F(dx)$, a probability of mean $\mu_r=\alpha\mathbb E[L e^{rL}]$. Let $H_r(dx)=e^{rx}\operatorname{Law}(L/2)(dx)$ and $U_r=\sum_{j\ge0}F_r^{*j}$. The geometric sum identity gives $e^{rx}\operatorname{Law}(Y)(dx)=(1-\alpha)H_r*U_r*H_r(dx)$. By Blackwell's renewal theorem, $U_r((t,t+\delta])\to\delta/\mu_r$ for each fixed $\delta>0$. On each interval of width $\delta$ the renewed exponential tail integral is squeezed by the two endpoint exponentials. The minimum step $m$ bounds the renewal mass of each interval uniformly, giving geometric domination, and $\delta\downarrow0$ yields $1/(r\mu_r)$. The finite half-block measures have total mass $\phi(-r/2)$ each, so $e^{rt}G_P(t)\to(1-\alpha)\phi(-r/2)^2/(r\mu_r)$. Applying the stationary tail integral above proves

$$
R_z(t)\sim C_z e^{-rt},\qquad C_z=\frac{2(1-\alpha)^2\phi(-r/2)^2}{a r^2\mu_r}>0.
$$

There are uniform exponential bounds on this fixed Pell shell over all marks. At a block epoch $T=\min\{n\ge1:S_n>t\}$ with $S_n$ the sum of the first $n$ durations, the bounded stopping identity for the mean-one martingale $\alpha^n e^{rS_n}$ gives $\alpha^{-1}e^{-r(t+M)}\le\mathbb E\alpha^{T-1}\le\alpha^{-1}e^{-rt}$, where $M=\max L$. A stationary origin has residual time in $[0,M]$, and the epoch and midpoint counts differ by at most one. Thus $2\alpha e^{-rM}e^{-rt}\le R_z(t)\le2\alpha^{-1}e^{rM}e^{-rt}$. Since $r\le\log(4)/m$, these constants can be uniform. Strict positivity of the duration variance gives $\partial_z\log[D(z-r)/D(z)]=\mathbb E_z\tau-\mathbb E_{z-r}\tau<0$, so the decay roots increase strictly with the marks. For the full RH absolute-ordinate occurrence law the mixed stationary correlation consequently has leading term $p_{\lambda_1} C_{\kappa\lambda_1}e^{-r_{\kappa\lambda_1}t}$, with the sum of the higher-mark contributions bounded by $O(e^{-r_{\kappa\lambda_2}t})$ for the second distinct ordinate. Here the weights refer to persistent marks at stationary observation.

The conditional native sampling premise is essential to this law. A reversible alternative samples the first address as before, and the second from its conditional original distribution given the opposite class increment. That sign class has conditional mass $1/2$, so the duration law is unchanged, every one-instruction marginal remains the original one, and the two-edge path law is the original law multiplied by twice the indicator of zero total class increment. This multiplier is invariant under reversing the block, giving reversibility. Every block contrast then stays constant, despite the same independent elapsed durations. The geometric arc clocks and original one-instruction marginals therefore leave a dynamical composition condition to be determined. The exact decay above uses the specified conditional composition.

**The tail amplitude cannot be normalized as a positive semigroup on later shells.** Write $K=C_z/2$, $Y=e^{r\tau}$, $M_1=\mathbb E\log Y$, $J_1=\mathbb E(Y\log Y)$, and $V_1=\mathbb E\sqrt Y$. The independent two-instruction duration law gives $\mathbb EY=2$, $a=2M_1/r$, $\mu_r=J_1/r$, hence $K=9V_1^4/(32M_1J_1)$. The initial normalized slope is $-b$, with $b/r=3/(8M_1)$.

For every later Pell parameter $k\ge12$ the minimum and maximum acute overlap are $U_-=k^2-2k$ and $U_+=k^2+2k$. The duration ratio $\tau_{\max}/\tau_{\min}\le5/3$ follows from $U_+^5\le N^2U_-^3$: at $k=12$ the ratio of the two sides is $9680832/10440125$, and both factors $(U_+/U_-)^3$ and $(U_+/N)^2$ decrease thereafter. Write $A=\min Y$, $B=\max Y$. Then $B\le A^{5/3}$ and $A\le2\le B$, giving $A\ge a_0=2^{3/5}>3/2$. The variance $\sigma^2$ is at most $(2-A)(B-2)$. On $[a_0,2]$ the convex function $A^{5/3}-2$ is bounded above by its secant, so

$$
\sigma^2\le (2^{5/3}-2)(2-a_0)/4<3/20.
$$

In addition $M_1\ge(3/5)\log2>3/8$, giving $r>b$. The exact square-root remainder about 2 gives $V_1/\sqrt2=1-\mathbb E[(Y-2)^2/(4(\sqrt Y+\sqrt2)^2)]>497/500$. For $h(y)=(y+2)\log y$ one has $h''(y)=(y-2)/y^2\le1/8$. The upper Taylor bound about 2 implies $M_1+J_1/2\le2\log 2+\sigma^2/32<279/200$, using $\log2<25/36$ from the geometric tail of the inverse hyperbolic tangent series at $1/3$. Since $M_1J_1\le(M_1+J_1/2)^2/2$ and $(497/500)^4\ge122/125$, we obtain the explicit uniform gap

$$
 K>\frac{9760}{8649}>\frac98.
$$

The bound holds for every strictly positive overlap weighting at every persistent mark on these shells. A normalized matrix coefficient of a nonnegative self-adjoint Hamiltonian is a Laplace transform of a probability measure. If its leading rate is $r$, then its leading coefficient is the spectral mass at $r$, at most one. Thus the exact leading rate and leading amplitude of the specified physical-time correlation cannot both be attained by such a normalized semigroup. Among normalized fits with rate $r$ the minimum asymptotic scaled absolute error is $K-1$, attained by the single spectral rate $r$. The gap remains as the Pell shell grows, with $K\to9/[16(\log2)^2]$ uniformly over weights because the acute durations concentrate near $\log2$.

The first shell $k=2$ has a wider duration range and permits both sides of the threshold. For an exact example let $e=1/100000$, $p_5=p_6=e$, $p_2=50952933697/52282968750000$ and $p_8=3264435634808/3267685546875$. The four positive rational probabilities sum to one and have $\sum p_u(9/u)^4=2$, giving $r=4$. Set $M_0=4p_8/9$, $J_0=(4/9)p_8(9/8)^4+(16/3)p_2(9/2)^4$, $V=\sum p_u(9/u)^2$. The inequalities $\log(9/8)>1/9$, $\log(9/2)>4/3$ give $M_1>M_0$, $J_1>J_0$. Exact rational cross multiplication gives $27V^4<64M_0J_0$, whence $K<2/3$. Concentrating positive weights near any one overlap instead gives the deterministic limiting coefficient greater than one. Continuity also realizes equality. The normalization obstruction for the exact short-time affine correlation persists in either regime.

## Reflection positivity of the full physical position algebra {#ou-actual-position-os-obstruction-detail}

`ARGUED` Consider a compact position space $K\subset\mathbb R^d$ with continuous involution $R:K\to K$ and a stationary probability law on continuous two-sided paths $X$ in the same physical elapsed clock. Assume that the paths are almost surely locally absolutely continuous. The past–future map acts by $(\Theta X)_t=R(X_{-t})$. Give the polynomial algebra of the position coordinates at finitely many times in $0<t<T$, for any fixed $T>0$, the reflection form

$$
Q(F)=\mathbb E[\overline{F(\Theta X)}F(X)].
$$

This form is nonnegative on the whole stated position algebra precisely when almost every path is constant at a point fixed by $R$. The proof also gives a local obstruction for a single reflection-even scalar position readout without requiring an integrable velocity or a uniform speed bound across preparations.

First, the continuous functions $g_j(x)=x_j-(Rx)_j$ are reflection-odd. By polynomial approximation on the compact carrier, the positivity assumption at each $h\in(0,T)$ implies $Q(g_j(X_h))\ge0$. As $h\downarrow0$, continuity and bounded convergence give a limit $-\mathbb E[g_j(X_0)^2]$. Hence $RX_0=X_0$ almost surely, and stationarity and path continuity give this identity simultaneously at all times. For the actual spindle reflection $R(U,W)=(1-U,W)$ the coordinate polynomial $U-1/2$ already tests the first condition at the cut.

Now let $Y_t=f(X_t)$ be any bounded real reflection-even readout differentiable almost surely at zero, with derivative $d$. If $\Pr(d\ne0)>0$, choose $\eta>0$, and put $b(a)=\max(-1,\min(1,a))$. The observed two-time secants give the bounded probes $B_h=b((Y_{2h}-Y_h)/(h\eta))$. The two factors in the reflection form tend respectively to $b(-d/\eta)$ and $b(d/\eta)$, so

$$
\lim_{h\downarrow0} Q(B_h)=-\mathbb E\min(1,d^2/\eta^2)<0.
$$

For polynomial probes, fix a bound $M>0$ for $|Y_t|$. The Bernstein polynomial of degree $n$ approximating $x\mapsto b(x/(h\eta))$ on $[-2M,2M]$ has norm at most one and uniform error at most $2M/(h\eta\sqrt n)$. This follows by interpreting its value as a binomial mean and using the Lipschitz constant of the clipped function and the binomial variance. Taking $n$ with $h\sqrt n\to\infty$ gives the same strictly negative limiting form for a polynomial of the two scalar positions. For a continuous readout $f$, the resulting two-time function is continuous on $K^2$ and can itself be uniformly approximated by coordinate polynomials on that compact set. For bounded Borel $f$ use the sum of the forward and reflected two-time position laws on $K^2$. Continuous functions are dense in its $L^2$ space, coordinate polynomials are uniformly dense in the continuous ones, and Cauchy–Schwarz gives convergence of the reflected products. Consequently even a positive two-point covariance of $Y$ is insufficient to establish positivity of its full polynomial cylinder algebra.

After the first cut test, the coordinate readouts themselves are reflection-even on the support. Local absolute continuity gives differentiability at almost every time on almost every path. Fubini and stationarity imply differentiability almost surely at the deterministic cut. If the whole position algebra were positive, the two-reading test would force every coordinate derivative to vanish there almost surely. Stationarity, Fubini, and the fundamental theorem for locally absolutely continuous functions then give constant paths. Conversely, constant paths at fixed points of $R$ yield $Q(F)=\mathbb E|F|^2$.

Apply the local even-readout test to the genuine meridional arc metric of the spindle, whose line element is $d\theta/\sqrt2$. Its rational radial invariant is $J=\cos^2\theta\sin^2\theta=4U^2(1-U)^2$, so the coordinate polynomial $Y=1-32U^2(1-U)^2=\cos(4\theta)$ is reflection-even. A stationary uniform phase on the retraced meridian with physical arclength rate $w>0$ gives $Y_t=\cos(\Phi+4\sqrt2 w t)$. On the centered two-semicircle S arc put $x=U-1/2$, $y=W$ and $\rho=1/4$. The two circle equations give $x^2+y^2=2\rho |x|$. Thus the even coordinate polynomial $Y=(x^2+y^2)/(2\rho^2)-1$ equals $|x|/\rho-1=\cos(s/\rho)$ in the arclength coordinate $s$ from the past tip. The same stationary retraced constant-rate construction applies. A half-Cauchy frequency preparation of parameter $\lambda>0$ has $\mathbb E[Y_0Y_t]=e^{-\lambda|t|}/2$. Its linear position sector therefore passes every positive-time Hankel test. Each path nevertheless has a finite rate and derivative $d=-\omega\sin\Phi$ almost surely. The two-reading polynomial obstruction applies, with negative limiting magnitude at least $(2/3)(1-(2/\pi)\arctan(2\eta/\lambda))$ by restricting to $\omega\ge2\eta$ and $|\sin\Phi|\ge1/2$. The exact constant-rate S experiment and the actual spherical arc clock thus place a constraint on which observables and time laws can support a nontrivial positive reconstruction. The finite two-instruction native and joint Regge reflection forms concern their specified cuts and observables.

For stationary continuous time-homogeneous Markov paths the full position polynomial criterion, without absolute continuity, is exactly support on the fixed locus of $R$ together with reversibility of every transition. The cut proof gives the fixed locus. A one-time probe at $h<T$ then has form $\langle g,P_{2h}g\rangle$. Polynomial density, contraction and polarization imply self-adjointness of $P_{2h}$, and the semigroup property extends this to every positive time. Conversely detailed balance and conditioning on the cut give the squared conditional norm. The waist circle of the actual revolved boundary permits reversible Brownian motion on its fixed locus, while the centered S-divider has just its join as fixed point. On that S-divider a moving arclength diffusion can still be positive on the reflection-pair quotient algebra: fold stationary Brownian motion on the circle of circumference $2L$ to $s\in[0,L]$ by $s=\min(q,2L-q)$, with $L$ the S length. The projection is Markov by the symmetric heat kernel and reversible for uniform $ds/L$. Reflection acts on the arc by $s\mapsto L-s$. The readout $Z=(U-1/2)^2$ separates the reflected pairs. Every polynomial cylinder in $Z$ therefore has the positive ordinary Markov conditional-square form. The even contrast $Y$ above has normalized cosine arclength frequency $2\pi/L$, so diffusivity $D=\lambda(L/(2\pi))^2$ gives exactly the same two-point exponential covariance as the half-Cauchy finite-speed mixture. Their full quotient-algebra reflection forms differ by the clipped-secant test.

## Reflection positivity of the signed Hopf comparison {#ou-native-hopf-orientation-reflection}

ARGUED. Use the 64 bilateral addresses on the signed Hurwitz orbit. At each step choose among the addresses with signed overlap in $(0,1)$, using weights that depend only on this overlap and a retained mark. The only eligible overlap is $1/2$. For any starting unit $q$, rewrite an allowed image as $qw$, with $w=\bar q a q\bar b$ for the addressed factors $a,b$. Conjugation by a Hurwitz unit permutes the eight positive half-units. For $w=(1+s)/2$ and $b=(1+\beta)/2$, the condition $\Re(wb)=1/2$ is $s\cdot\beta=-1$. The three Hamming-distance-two choices of $\beta$ give the multiplicity of each eligible $w$. The transition is therefore uniform over those eight relative factors even when the tilt uses an actual critical-line mark. Each instruction has elapsed time $K\log 2$.

The fixed Hopf readout $v=qi\bar q$ takes the six signed coordinate directions. The eight relative half-units send $i$ to the four perpendicular signed directions twice each, so the readout is itself a Markov chain with transition $1/4$ to each perpendicular direction. The uniform law is stationary. The transfer has eigenvalue $1$ on constants, $-1/2$ on centered functions of the unsigned axis and $0$ on functions odd under sign reversal. A deterministic coarsening of this one-arm chain has a positive ordinary link-reflection form on all its cylinders precisely when each label has the same count in each antipodal pair. An unequal count gives a negative form for the centered label indicator. Equal counts give either the constant record or two labels containing one direction per pair, with a uniform independent label after each step.

Take two independent copies of the signed direction chain, with independence conditional on the retained mark if the mark is shared. With $u=k$ fixed, record the orientation $S=u\cdot(v_-\times v_+)$. Let $f=\mathbf1_{\{S\ne0\}}$ and $g=f-2/9$. The unsigned axes have transfer $(J-I)/2$, where $J$ is the three-by-three all-ones matrix. On that product chain, $f$ marks exactly the axis pairs $(i,j),(j,i)$. The two centered one-axis marginals of $g$ are both $(1/9,1/9,-2/9)$. Their joint squared norm is $4/81$, and the centered-by-centered component has squared norm $10/81$. The respective product-transfer eigenvalues are $-1/2$ and $1/4$. The sign $S$ is odd on both copies and has eigenvalue zero. Consequently the one-time form on all functions of $S$ is positive semidefinite, with reflected form $1/162$ for $g$.

The two-time observable $F=f(S_1)-f(S_0)$ has conditional mean $(P-I)g$ at the first state of the positive half, where $P$ is the product transfer. Conditional independence at the reflection cut and reversibility give its reflected form
$$
-\frac12\left(\frac32\right)^2\frac4{81}
+\frac14\left(\frac34\right)^2\frac{10}{81}
=-\frac{11}{288}.
$$
This witness already uses $|S|$. At two-instruction observation epochs the transfer is $P^2$, and all orientation cylinders then have a positive ordinary link-reflection form.

The relative dot product $v_-\cdot v_+$ has a positive cylinder algebra at single-instruction epochs. Its linear value is odd on both arms, and its centered square lies in the $1/4$ eigenspace because both one-axis marginals vanish. Together with constants these span all functions of the dot-product label. Their span is closed under the transfer and under multiplication by label indicators, so conditioning any future cylinder on the boundary state yields a vector in the same positive subspace. The signed orientation and relative dot product are evaluated on the same finite two-copy carrier. [Ordinary native link reflection](#ou-native-pell-link-reflection-detail)
