# H.2.2 A Randomized Hopf Readout with Positive Reflection Form

The information retained by a randomized readout depends on the observation clock and reflection cut. We first retain the epoch-link positivity result for the two-arm direction chain, then classify finite-output readings on a fixed complete native orbit. Under the specified stationary source-holding preparation and raw-time reflection, the full future cylinder algebra is positive exactly when every supported persistent mark has emission probabilities independent of the orbit state. Static emission-distribution information can survive; its strict-future reflection transfer is the identity.

## The exact condition on a signed readout {#ou-native-hopf-randomized-positive-orientation}

`ARGUED` Use the native two-copy direction chain of [the signed Hopf comparison](appendix-h-native-reflection-and-elapsed-time.md#ou-native-hopf-orientation-reflection). The fixed-axis orientation is $S\in\{-1,0,1\}$, and $g=|S|-2/9$. Let a finite readout label $Y$ have emission probabilities $e_y(S)$, with one draw at each epoch and draws independent conditional on the state path. Each emission function has a unique expansion $e_y=\alpha_y+\beta_yS+\gamma_yg$.

The full cylinder algebra of $Y$ has ordinary link reflection positivity exactly when
$$
e_y(0)=\frac{e_y(1)+e_y(-1)}2
$$
for every label $y$. Indeed the conditional mean of $\mathbf1_{\{Y_1=y\}}-\mathbf1_{\{Y_0=y\}}$ at the first state of the positive half is $(P-I)e_y$. The transfer $P$ kills $S$, and the odd-by-odd component $S$ is orthogonal to the even component of $g$. The reflected form is $-11\gamma_y^2/288$. When all $\gamma_y$ vanish, the emission functions lie in $\operatorname{span}(1,S)$. The transfer sends that span into constants, so applying an emission multiplication after each transfer keeps all conditional likelihoods in the same positive subspace.

In particular take a bit $B\in\{-1,1\}$ with $\Pr(B=b\mid S)=(1+b\lambda S)/2$ and $0\le\lambda\le1$. At $\lambda=1$ it records the orientation exactly whenever $S=\pm1$ and uses a fair bit at $S=0$. Two conditionally independent bits from the same state give a different record. Their product has conditional mean $\lambda^2 S^2$, whose successive time difference has reflected form $-11\lambda^4/288$.

The same one-bit record can retain the exact relative dot product $D=v_-\cdot v_+$. Here $SD=0$, $P D=P S=0$, and $P(D^2-1/3)=(D^2-1/3)/4$. Every joint emission $\mathbf1_{\{D=d\}}(1+b\lambda S)/2$ lies in $\operatorname{span}(1,D,D^2,S)$. The transfer sends that space into $\operatorname{span}(1,D^2)$, and $D^2=d^2$ on the support of the emission. All conditional likelihoods therefore stay in the positive span, which has transfer eigenvalues $1,1/4,0$.

The bit can choose the fixed prime-window lag $s(2b)$ with an independent spectral draw at the calibrated finite cutoff $Q\ge4096$. Using the critical-line frequencies and acceptance weights of the prime-two score, its conditional mean is
$$
\frac{R_Q(2)+R_Q(-2)}2
+\lambda S\,\frac{R_Q(2)-R_Q(-2)}2 .
$$
The two nonzero orientation signs have mean gap at least $4c\lambda$ by the positive secant bound for $R_Q$. The spectral draw and reported score are an independent postprocessing of the one-bit observation, so the reflected form remains positive on the resulting record. [Finite-height prime-two score](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock)

## The fixed orbit, raw clock and finite queries {#ou-native-finite-channel-contract}

The classification and proofs below are `ARGUED` written deductions within the existing `MODEL`. Classical RH is the proved frozen input [@thm-ou-ch03-imported-rh], supplying the critical-line identity of the actual zeros; the probability arguments added here have no new Lean verification. Fix the [known complete finite native ray orbit and preparation of the uniform negative certificate](appendix-h-native-uniform-reflection-certificate.md#ou-native-uniform-preparation), writing $O$ and $d=|O|$. Complete rays identify only $q$ and $-q$. Knowing the orbit means knowing all states, literal addresses and legal overlaps, rather than a finite observed path segment.

Keep all 64 bilateral addresses $b$ with their multiplicities, the original signed guard and actual holding times:

$$
0<u_b(x)=q\cdot g_bq<1,\qquad
\tau_b(x)=-\log u_b(x),\qquad x=[q]\in O.
$$

Taking an absolute value does not make a negative overlap legal. The finite nonempty legal-duration set $T_O$ gives $\delta=\min T_O>0$ and $L=\max T_O<\infty$. The weights $w(u)$ are finite and strictly positive at every attained legal overlap, with equal overlaps still sharing a weight; the gain $\kappa>0$ is finite.

Let $\xi$ index every original signed zero occurrence, including the separate occurrences counted by multiplicity. If its ordinate is $\gamma_\xi$, the full original prior is

$$
\rho_\xi=
\frac{a_0}{Z_{a_0}(u_0)\bigl(a_0^2+(u_0-\gamma_\xi)^2\bigr)},
\qquad \sum_\xi\rho_\xi=1,
\qquad z_\xi=\kappa|\gamma_\xi|,
$$

with the original $a_0>0$ and $u_0\in\mathbb R$. Each path draws $\xi$ once and retains it throughout, without truncation or refresh. Every instruction still composes the original conditional kernel at that same mark:

$$
K_{z_\xi}(x,b)=
\frac{w(u_b(x))e^{-z_\xi\tau_b(x)}}{D_O(z_\xi)},
\qquad
D_O(z)=\sum_{b\text{ legal at }x}w(u_b(x))e^{-z\tau_b(x)}.
$$

The complete duration histogram is constant on the orbit, so $D_O$ and the mean duration $m_\xi$ do not depend on the source, and $\delta\le m_\xi\le L$. Inverse-address symmetry gives both epoch endpoint marginals the uniform law $\pi_O(x)=1/d$. [Strict acute reachability](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits) makes the legal graph connected; every legal literal address has positive probability at every finite mark.

Let $Q_\xi$ be the two-sided stationary epoch law of that kernel and let $\Phi_r$ shift the raw-time phase. Use the specified component-normalized preparation

$$
P=\sum_\xi\rho_\xi P_\xi,\qquad
P_\xi(G)=\frac1{m_\xi}
\mathbb E_{Q_\xi}\int_0^{\tau_0}G(\Phi_r\omega)\,dr.
$$

Since $\mathbb E_{Q_\xi}\tau_0=m_\xi$, each $P_\xi$ is a probability law. The phase integral gives stationarity. Every source has the same mean duration, so the source law at a time cut remains $\pi_O$, and the mark law is exactly $\rho_\xi$. The reading $X(t)$ holds the source ray throughout each half-open interval and changes to the next source when the epoch completes. We have not substituted an age-zero start or a different Palm length bias. Aggregation by absolute ordinate into the existing $p_\lambda$ is notation only; the mark-dependent cases below must retain every original occurrence.

Let the output alphabet $\mathcal A$ be finite, with fixed emission probabilities

$$
e_y(x,\xi)\ge0,\qquad \sum_{y\in\mathcal A}e_y(x,\xi)=1.
$$

Start with a mark-blind channel, meaning $e_y(x,\xi)=e_y(x)$. Only a separately declared mark-dependent channel may use specified fields of $\xi$. Both are time-homogeneous pointwise memoryless channels: probabilities depend only on the current declared state and permitted persistent fields, not on holding age, a pending address, history, another dynamic arm or an external clock drive.

For every finite set $D\subset\mathbb R$ of distinct raw query times, define

$$
\Pr(Y_t=y_t\text{ for all }t\in D)
=\sum_\xi\rho_\xi\,
\mathbb E_{P_\xi}\prod_{t\in D}e_{y_t}(X(t),\xi).
$$

Thus emissions at distinct times are independent conditional on the original path and the same persistent mark. Summing any unused label restores the smaller-set law because $\sum_y e_y=1$, so the finite queries are consistent. This requires no càdlàg noisy output path, jointly measurable continuous-time version or implemented physical acquisition.

**One exposure has one label.** Merge functions at the same time first: $f(Y_t)g(Y_t)=(fg)(Y_t)$ has conditional mean $\sum_y e_y(x,\xi)f(y)g(y)$, generally not the product of the two conditional means. Two independently emitted bits from the same state constitute a different joint-label channel, whose entire joint emission probabilities must be tested. This convention also governs coincident times arising when products of different cylinders are expanded.

The future algebra $\mathcal C_+$ contains all bounded complex functions of labels at finitely many strictly positive times. Ordinary reflection sends a query $t$ to $-t$ and fixes the persistent mark, without a spatial reflection or twist. Write

$$
Q(F,G)=\mathbb E[\overline{F(\Theta Y)}G(Y)],\qquad
(\Theta Y)_t=Y_{-t}.
$$

This notation uses only finite-query laws. The positive and negative query sets are disjoint; no redraw at time zero is needed.

## Exact classification for the full future cylinder algebra {#ou-native-finite-channel-classification}

**Classification.** On this fixed orbit with the specified preparation, $Q$ is positive on all of $\mathcal C_+$ if and only if, for every label $y$ and every supported mark $\xi$, there is a probability vector $c(\xi)$ such that

$$
e_y(x,\xi)=c_y(\xi)\qquad\text{for every }x\in O.
$$

For a mark-blind channel this is one fixed vector $c$, independent of both $x$ and $\xi$. The condition erases dynamic state information; expressly permitted static mark information can survive. Necessity uses actual label cylinders and requires neither ray inversion from labels nor access to the hidden mark.

**Necessity.** Fix a label $y$, put $h_\xi(x)=e_y(x,\xi)$, and define

$$
\begin{aligned}
A_y&=\sum_\xi\rho_\xi\frac1d\sum_{x\in O}h_\xi(x)^2,\\
b_y&=\sum_\xi\frac{\rho_\xi}{2m_\xi d}
\sum_{x\in O}\sum_{b\text{ legal at }x}
K_{z_\xi}(x,b)
\bigl(h_\xi(g_bx)-h_\xi(x)\bigr)^2.
\end{aligned}
$$

The inner sum counts each original literal address separately, without first averaging transition kernels. The two epoch endpoints are uniform, and $h_\xi\ge0$, so

$$
\mathbb E_{Q_\xi}(h_\xi(x_1)-h_\xi(x_0))^2
\le 2\pi_O(h_\xi^2),\qquad
0\le b_y\le A_y/\delta\le1/\delta.
$$

This controls the full prior sum without an ordinate moment or exchange of an unbounded derivative. For $0<r<\delta$ the two exposures are distinct, and conditional emission independence gives the actual observed correlation

$$
C_y(r):=\mathbb E[\mathbf1_{\{Y_0=y\}}\mathbf1_{\{Y_r=y\}}]
=\sum_\xi\rho_\xi\mathbb E_{P_\xi}[h_\xi(X_0)h_\xi(X_r)].
$$

In each component's phase integral, an interval of length $r$ crosses at most one native jump; precisely the terminal phase segment of length $r$ on the current edge crosses that edge. The [source-holding affine identity](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-holding-reflection-detail), applied separately at every mark, therefore gives

$$
\begin{aligned}
\mathbb E_{P_\xi}(h_\xi(X_r)-h_\xi(X_0))^2
&=\frac r{m_\xi}\mathbb E_{Q_\xi}(h_\xi(x_1)-h_\xi(x_0))^2,\\
C_y(r)&=A_y-b_y r\qquad(0<r<\delta).
\end{aligned}
$$

The second equation expands the square and uses stationarity. It assumes neither independence of rays within a path nor a Markov source-holding process after hiding the mark. Here $A_y$ is the limit of the distinct-exposure correlation as $r\downarrow0$; the square at the same exposure is instead

$$
\mathbb E[\mathbf1_{\{Y_0=y\}}^2]
=\sum_\xi\rho_\xi\pi_O(h_\xi),
$$

which generally differs. All reflection lags below are strictly positive, so the two diagonals are not identified.

If $b_y>0$, then $A_y>0$. In any prescribed future window $(0,T)$, take $a=\min(\delta/8,T/4)$, $s=a$ and $t=2a$. The reflection matrix of the two actual label indicators is

$$
H_y=\begin{pmatrix}
A_y-2ab_y&A_y-3ab_y\\
A_y-3ab_y&A_y-4ab_y
\end{pmatrix},\qquad
\det H_y=-a^2b_y^2<0.
$$

The bound $b_y\le A_y/\delta$ gives $A_y-4ab_y\ge A_y/2>0$. Set

$$
c=\frac{A_y-3ab_y}{A_y-4ab_y},\qquad
F=\mathbf1_{\{Y_a=y\}}-c\mathbf1_{\{Y_{2a}=y\}}.
$$

Then $1<c\le5/4$, and completing the square gives

$$
Q(F,F)=-\frac{a^2b_y^2}{A_y-4ab_y}<0.
$$

It uses only the four distinct exposures $-2a,-a,a,2a$. Stationarity also permits translating the same four-point score to $0,a,3a,4a$, without changing the clock units or preparation.

Full positivity consequently requires every $b_y=0$. Every term defining $b_y$ is nonnegative; every original supported occurrence has $\rho_\xi>0$, every source has mass $1/d$, and every legal address has positive probability. Thus, for every such $\xi$, $h_\xi(g_bx)=h_\xi(x)$ on every legal edge. Connectivity propagates equality across all of $O$, giving the required constant vector. This inference remains valid when the mark is hidden: the observer has never been granted a direct reading of $h_\xi(X_t)$ or $\xi$.

**Sufficiency for arbitrary cylinders.** If $e_y(x,\xi)=c_y(\xi)$, then conditional on $\xi$ all labels at distinct queries are IID and independent of the native path. The original path is still integrated under its original $P_\xi$. For a cylinder $F=f(Y_{t_1},\ldots,Y_{t_n})$, first merge coincident times so that the $t_j>0$ are distinct, and put

$$
\Phi_F(\xi)=\sum_{y_1,\ldots,y_n\in\mathcal A}
f(y_1,\ldots,y_n)\prod_{j=1}^n c_{y_j}(\xi).
$$

Finite sums and products can be placed on the finite union of their query times and merged according to the single-exposure convention. Every function on a finite alphabet is a finite linear combination of label-tuple indicators, so this covers the entire cylinder algebra. The reflected negative query set is disjoint from the positive set and has the same conditional product law given $\xi$. Hence, for arbitrary $F,G\in\mathcal C_+$,

$$
Q(F,G)=\sum_\xi\rho_\xi\overline{\Phi_F(\xi)}\Phi_G(\xi),
\qquad Q(F,F)=\sum_\xi\rho_\xi|\Phi_F(\xi)|^2\ge0.
$$

This proves sufficiency for arbitrary finite products and complex functions; positivity of a two-point linear sector has not been taken as sufficient.

## Surviving static information and the reflection transfer {#ou-native-finite-channel-static-transfer}

For a mark-blind channel the entire finite-query law is IID with fixed law $c$, independent of the original path and its persistent mark. The known $O$ is not another random quantity to recover. Thus neither changing ray/body state information nor hidden mark information survives here.

With hidden mark dependence, let $\nu$ be the pushforward of the original prior by $\xi\mapsto c(\xi)$ onto the finite probability simplex. Two marks give identical complete finite-record laws exactly when their emission vectors agree: different vectors already differ in a one-label marginal, whereas equal vectors give equal product probabilities. The surviving static equivalence relation is therefore $c(\xi)=c(\xi')$. A finite output alphabet does not force finitely many static classes: one binary emission probability can take distinct values on a countable mark set. This does not imply perfect mark recovery from one finite record.

The square-sum formula identifies the reflection seminorm's null space exactly as $\Phi_F=0$ almost surely. Every cylinder mean is a polynomial in the $c_y$; conversely, reading a label tuple at distinct positive times realizes every monomial $\prod_jc_{y_j}$ as a conditional mean. These polynomials contain constants, are closed under complex conjugation and separate points on the compact probability simplex. Stone–Weierstrass and density of continuous functions in $L^2$ of a finite Borel measure give the completed reflection quotient

$$
\mathcal H_{\mathrm{refl}}\simeq L^2(\nu).
$$

Every raw-time forward shift $h\ge0$ changes query times but leaves $\Phi_F$ unchanged. It therefore preserves the null space and induces on this completion

$$
T_h=I,\qquad H_{\mathrm{refl}}=0.
$$

This follows directly from the finite-query formula, without assuming a continuous-path reconstruction of the noisy output. In the mark-blind case $\nu$ is a point mass and the reflection space is one-dimensional; hidden mark dependence adds static sectors only. If a persistent field $M(\xi)$ is separately visible, permitting bounded functions of it as cylinder coefficients, the same proof gives the $L^2$ space of the static pair $(M,c)$; if all of $\xi$ is visible, it is $L^2(\rho)$. An infinite visible mark is an additional static coordinate, not free information inside one finite output label. A detector permitted to use only $|\gamma_\xi|$ must also make $c$ depend only on that field; it cannot thereby distinguish signs or multiplicity occurrences at the same ordinate.

This is a Hilbert seminorm quotient. The map $F\mapsto\Phi_F$ is generally not an algebra homomorphism, and its null space need not be an ideal. For a fair IID bit, $[B_t]=0$ but $[B_t^2]=[1]\ne0$. Same-exposure products and noise variance remain in the original observation algebra; taking the quotient has not converted them into independent redraws.

**The alternative shared-time-zero boundary convention.** If the future algebra also contains $Y_0$, both reflected halves must share that exposure. Conditional on $(\xi,Y_0=y)$, the strictly positive and negative queries are independent. Put $\Psi_F(\xi,y)=\mathbb E[F\mid\xi,Y_0=y]$. Then

$$
Q(F,F)=\sum_\xi\rho_\xi\sum_y c_y(\xi)|\Psi_F(\xi,y)|^2\ge0.
$$

For hidden marks the means depend only on $(c(\xi),y)$; polynomial density again gives the $L^2$ space of that static pair. Every strictly positive shift moves the zero-time label to a new exposure, so its induced operator is the conditional projection onto $L^2(\nu)$, while $T_0=I$. If the cut label has nonzero conditional variance given $c$, this operator family is discontinuous at zero. With a declared visible field, include that field in the conditioning, with the same conclusion. The identity transfer on the strict-future space and this shared-cut noise boundary are separate conventions; neither produces nontrivial continuous native dynamics.

## Lawful body fibers, support and limits {#ou-native-finite-channel-domains}

For the [lawful full-imaginary registration](appendix-h-native-uniform-reflection-certificate.md#ou-native-uniform-body-polynomial) $\rho:\mathbb{RP}^3\to K$, a body channel must first factor as $e_y(x,\xi)=\widetilde e_y(\rho(x),\xi)$. The entire pure-imaginary ray plane collapses at the future tip; all other fibers are singletons. All tip preimages must share emission probabilities, while the original source masses and fiber multiplicities remain. Pulling the channel back to $O$, the classification forces $\widetilde e_y$ to be constant on $\rho(O)$. It recovers neither collapsed tip directions nor hidden address decompositions; the proof needs neither fiber inversion nor a Markov body process.

The original selected spindle is defined only on $E=\operatorname{span}(1,i,j)$, which contains no complete native orbit. For example, the existing legal address $L=(1+i+j+k)/2$, $R=(1+i+j-k)/2$ takes $i$ to $(1+i+j-k)/2$ at overlap $1/2$, leaving $E$. The [distinction between full orbits and registration](appendix-a-actual-body-transport.md#ou-boundary-full-acute-orbits) is therefore essential: a channel defined only on this spindle is not a channel on the original complete process. Projection, address restriction or discarded exits would change the process. A separately supplied lawful registration covering all of $O$ must be tested through its actual pullback.

Truly zero-mass marks and channel values outside the orbit are unconstrained. Every original supported occurrence has positive prior mass, and every source has mass $1/d$. If $A_y=0$, that label is absent at every supported state and mark. The condition $b_y=0$ is exactly markwise orbit constancy. In the positive class, $Q(F,F)=0$ exactly when $\Phi_F=0$ almost surely. Coincident test times also make the affine determinant zero, but that equality cannot establish full positivity.

The constant-duration reversible Hurwitz exception obeys the same classification: path reversibility does not make a nonconstant emission positive. A single supported mark, hidden signs or multiplicities, and $\kappa=0$ with the same positive edge support do not remove necessity. The formulas persist as finite positive parameters approach zero gain. Zero weights deleting edges, infinite tilts, a changed guard, age-dependent readouts, an external clock drive, state resets or mark refreshes require a different process contract. As emission probabilities approach orbit constancy, $b_y$ can tend to zero, so no uniform negative margin over all nonconstant channels is claimed here.

The fixed $O$'s positive duration floor is essential to controlling the full prior sum. In a separately specified multi-orbit ensemble, emission vectors depending only on invariant orbit and mark data remain sufficient by the same square-sum proof; retained orbit information is static. A global body channel must also agree on registration fibers shared across orbits. No necessity theorem for arbitrary hidden orbit mixtures is proved here. In particular, orbit localization readable from complete rays has not been treated as a label-readable event, nor has a uniform floor been supplied for mixtures with $\delta(O)\downarrow0$.

## The raw-time comparison with independently phased arms {#ou-native-hopf-independent-phase-raw-time}

Epoch-link positivity does not specify the two arms' phase relation at one common raw-time cut. For an explicit comparison use the original signed-Hurwitz two-arm carrier. Draw the same persistent mark from the full $\rho_\xi$ first; conditional on it, draw two independent two-sided stationary native epoch paths, keeping the original addresses and multiplicities. All holds on this carrier equal $\ell=\log2$, and a direction $v\in\{\pm i,\pm j,\pm k\}$ moves uniformly to the four perpendicular directions in one step. The original kernel here is mark independent, but the prior has not been deleted.

Independently draw $R_-,R_+\sim\operatorname{Unif}[0,\ell)$, also independently of the paths, and define

$$
v_a(t)=v_{a,\lfloor(t+R_a)/\ell\rfloor},\qquad a\in\{-,+\}.
$$

This is the product preparation of the original stationary holding suspensions, with independent phases. Pairing epoch states at the same integer $n$ gives the product chain above, but the actual arm times are $n\ell-R_-$ and $n\ell-R_+$, generally different. Jumps in a common raw-time record are not synchronized. This comparison declares a second persistent dynamic arm, so it is also not an undeclared substitution into the fixed single-source pointwise-channel classification.

At common raw times read $S(t)=k\cdot(v_-(t)\times v_+(t))$, emitting the bit above at each distinct exposure, with strength denoted $\eta=\lambda\in[0,1]$. Each coordinate of one arm is killed by a single epoch transition. For $r\ge0$, if $r<\ell$ the fraction of phases crossing no epoch is $1-r/\ell$; the coordinate correlation after at least one step is zero. Hence

$$
\begin{aligned}
\mathbb E[v_i(0)v_j(r)]&=\frac{\delta_{ij}}3(1-r/\ell)_+,\\
\mathbb E[S(0)S(r)]&=\frac29(1-r/\ell)_+^2,\\
R_B(r):=\mathbb E[B_0B_r]&=\frac{2\eta^2}{9}(1-r/\ell)_+^2\qquad(r>0).
\end{aligned}
$$

The second equation expands $S=v_{-,1}v_{+,2}-v_{-,2}v_{+,1}$ and uses arm independence and the first equation; the third uses conditional emission independence at distinct times. The same-exposure square is $R_B(0)=1$, which is not substituted into the third equation.

Take $s=\ell/8$ and $t=\ell/4$. The squared factors at the three reflection lags are $9/16,25/64,1/4$. The actual bit cylinder therefore has

$$
Q\left(B_s-\frac{25}{16}B_t,B_s-\frac{25}{16}B_t\right)
=\frac{2\eta^2}{9}\left(\frac9{16}-\frac{(25/64)^2}{1/4}\right)
=-\frac{49\eta^2}{4608}<0\qquad(\eta>0).
$$

At $\eta=0$ the bit-only record is fair IID and its reflection form is nonnegative. If the original dot product $D=v_-\cdot v_+$ is also retained, then $R_D(r)=(1-r/\ell)_+^2/3$, and the same calculation gives $Q(D_s-25D_t/16,D_s-25D_t/16)=-49/3072$. The joint record fails positivity even at $\eta=0$.

For independent postprocessing of the bit at each exposure, suppose some output label has different row probabilities $q_y(1),q_y(-1)$. Put $a_y=(q_y(1)+q_y(-1))/2$ and $d_y=(q_y(1)-q_y(-1))/2\ne0$. Its centered indicator $Z_t=\mathbf1_{\{Y_t=y\}}-a_y$ has distinct-time correlation $d_y^2R_B(r)$, multiplying the negative value above by $d_y^2$. This remains negative when $\eta>0$; equal rows for every output label erase that bit information. The original prime-score's nonzero orientation mean gap thus cannot supply a raw-time positivity bridge retaining that information; its epoch postprocessing positivity remains valid under its original contract.

Averaging a uniform arm at a single time makes the bit fair, but averaging its entire persistent path retains the displayed temporal correlations. Drawing a fresh uniform arm at each exposure changes the joint law and cannot be justified by the one-time average. All times here retain the original $-\log u$ units, without arm synchronization, phase resets or a clock change.

## Correspondence with the positive intrinsic prime-clock target {#ou-native-finite-channel-positive-target}

The [positive transfer on the intrinsic arc body](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-guarded-intrinsic-epoch) uses the two-leg epoch transfer $A_h^2$ with observation time $h^2/7$ and yields the scalar Friedrichs operator $H=-\Delta_F$ and tangent operator $K=\nabla^*\nabla$. Its prime-power random clock, the bounded-energy $O(N^{-1/2})$ error supplied by proved RH, and positive theta compensation retain their own probability, mass and clock contracts. [Prime-power clock](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-positive-prime-power-clock) · [Curvature gap](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-tangent-curvature-clock-gap)

An asserted exact correspondence must supply all joint finite-query laws preserving the specified probability and raw clock, compatible with ordinary reflection and time translation, and retaining same-exposure products. Matching emission means, one two-point sector, an endpoint registration or equal-time AXIOM-Ω Gram data does not meet that condition. A cylinder correspondence satisfying it preserves reflection inner products, hence induces an isometry $J$ on the corresponding completed reflection spaces and intertwines their transfers. Here $T_h=I$, so the target must satisfy

$$
S_{\mathrm{target}}(h)J=J\qquad(h>0).
$$

The image can lie only in the target transfer's fixed subspace, retaining no strictly positive-energy mode. For a declared probability-preserving intrinsic heat target, that space is $\ker H$; scalar zero-energy functions on the connected intrinsic body are constants. The original prime clock, however, includes a mass $m>0$: $\Phi_N(0)=m$, so $e^{-h\Phi_N(H)}1=e^{-hm}1$. This is a killed subprobability transfer, not fixing even constants, and cannot silently be treated as a normalized stationary probability transfer.

If a comparison separately declares removal of the mass factor, it must explicitly use $\psi(E)=\Phi(E)-\Phi(0)$. If the proposed image $Jv$ of a source quotient vector $v$ is a target eigenmode of energy $E>0$, this strictly increasing clock makes its correlation decay by $e^{-h\psi(E)}<1$, differing from the source's static correlation by $(1-e^{-h\psi(E)})\|Jv\|^2$. In particular, the existing $K\ge4+2\sqrt2$ gives $\|e^{-h\psi(K)}\|\le e^{-h\psi(4+2\sqrt2)}<1$, leaving no nonzero fixed vector to receive a static image. This is an obstruction under a specified correspondence contract. A dynamic correspondence from the native raw clock to the intrinsic target, and a physical realization, remain unsupplied; the full unification problem remains unresolved.

## Hidden randomized labels in the midpoint erasure experiment {#ou-native-midpoint-hidden-random-labels}

Use the eight numbered midpoint lines and the nonloop comparison graphs from the deterministic endpoint-label experiment. Let $0<t\le1/4$, $N=1+2t^2$, $C_*=(1-t)^2/(2N)$, and $C_i=(1-2t+3t^2)/(2N)$. The instrument now sees a label sampled from $p_e$ using the exact endpoint $e$. It receives the nominal midpoint $v$ and emits a report according to $K_v^\ell$, supported in the overlap cap $H_v$ at squared threshold $r$. The decoder receives $e$ and the report. It compares the mixed laws $\sum_\ell p_e(\ell)K_v^\ell$ on the edges of $e$. For $C_*<r\le C_i$, five labels suffice for exact erasure. With four hidden labels the optimal worst total variation lies strictly above $1/56$ and at most $1/5$. The deterministic four-label optimum is $1/3$. [Deterministic endpoint labels and comparison graphs](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#ou-native-midpoint-erasure-label-budget)

### A bound from the common report mass on trees

Let each law $P_v$ be supported in $H_v$ and write its density $f_v$ with respect to the sum of the laws on a tree. Root the tree at $z$. Follow a path from $z$ to a vertex of minimum density at each report value. The sum of the positive density decreases along that path bounds $f_z-\min_v f_v$. Integrating gives
$$
P_z\bigl((\bigcap_v H_v)^c\bigr)\le
\int(f_z-\min_v f_v)\le\sum_{u\to v}\operatorname{TV}(P_u,P_v).
$$
Here the minimum density vanishes outside the common cap. This also applies to mixture laws, because all labels at a nominal vertex respect its cap.

Write $K,J,I,O$ for $[k],[j],[i]$ and the identity. In each row below the two trees share the listed root and their vertices contain one of the forbidden cap sets $0137,0457,1236,2456$. The two edge lists belong to the corresponding two endpoint graphs. If a label has weights $w,z>0$ on the two endpoints and their trees have $A,B$ edges respectively, the root label law has mass outside the two cap intersections at most $A\delta/w$ and $B\delta/z$, with $\delta$ the worst edge variation. The two intersections are disjoint, so their mass bounds give $w\le A\delta/(1-B\delta/z)$ when the denominator is positive.

| Endpoints | Root | First tree | Second tree |
| --- | ---: | --- | --- |
| $K,J$ | 3 | $13$ | $23,26$ |
| $K,I$ | 2 | $26$ | $13,23$ |
| $K,O$ | 2 | $26,46$ | $25$ |
| $J,K$ | 1 | $01$ | $13,37$ |
| $J,I$ | 2 | $26$ | $13,23$ |
| $J,O$ | 0 | $04,45$ | $07$ |
| $I,K$ | 1 | $01$ | $13,37$ |
| $I,J$ | 3 | $13$ | $23,26$ |
| $I,O$ | 0 | $01,13$ | $07$ |
| $O,K$ | 2 | $25$ | $26,46$ |
| $O,J$ | 0 | $07$ | $04,45$ |
| $O,I$ | 0 | $07$ | $01,13$ |
| $3,J$ | 2 | $12$ | $23,26$ |
| $3,I$ | 4 | $24$ | $45,46$ |
| $4,K$ | 3 | $03$ | $13,37$ |
| $4,I$ | 5 | $05$ | $45,57$ |

Suppose $\delta\le1/56$. With four labels, each axial endpoint has a label of weight at least $1/4$. These labels are distinct, since a shared label of weight at least $1/4$ at both endpoints would give $1\le4(A+B)\delta=12\delta$. Let $\alpha_j,\beta_j$ bound the main label weights below for the half turns and the identity, starting at $\alpha_0=\beta_0=1/4$. The first twelve tree pairs bound the total weights outside the main labels by $a_{h,j}\delta,a_{o,j}\delta$, where
$$
a_{h,j}=\frac2{1-2\delta/\alpha_j}+\frac2{1-\delta/\beta_j},
\qquad
a_{o,j}=\frac3{1-2\delta/\alpha_j},
\qquad
(\alpha_{j+1},\beta_{j+1})=(1-a_{h,j}\delta,1-a_{o,j}\delta).
$$
Use $j=0,1$. Extracting the main label from an axial edge mixture bounds its edge variation by $h\delta$ for a half turn and $o\delta$ for the identity, with $h=(1+a_{h,1})/\alpha_2$ and $o=(1+a_{o,1})/\beta_2$. The last four tree pairs bound the two conflicting labels at either third-turn endpoint by total weight $u\delta=2\delta/(1-2\delta/\alpha_2)$.

For endpoint $3$, the $K$ label has variation at least $1-2h\delta$ on edge $12$, since it forms a forbidden tree with $K$ edges $13,26$. For endpoint $4$, the $J$ label obeys the same bound on edge $03$ via $J$ edges $01,37$. The other labels' edge variations are at most one. Extraction from the mixture bounds the $K$ weight at endpoint $3$ and the $J$ weight at endpoint $4$ by $p=(1+\delta)/(2-2h\delta)$. The identity label therefore has weight at least $1-p-u\delta$ on both endpoints. Edge $24$ of endpoint $3$ lies within a $K$ four-cycle at distance two, and edge $05$ of endpoint $4$ lies at distance two in a $J$ four-cycle. The identity label's variation on these two edges is at most $s\delta$, where $s=(1+2hp+u)/(1-p-u\delta)$.

The tree with edges $42,25,50,07$ covers the forbidden set $0457$. Its two identity edges $25,07$ each have variation at most $o\delta$ in the identity label. The tree inequality requires $(2s+2o)\delta\ge1$. The denominators above are positive up to $1/56$, and the upper bound is nondecreasing there. Evaluating it at $1/56$ gives $46805529597987700/47190406744058921<1$. The same argument applies to the finite laws obtained by reporting the set of caps that contain each report. The weights and finite laws then range over compact simplexes, so their minimum cannot have value $1/56$. This gives the strict bound for the original experiment as well.

### Four labels attaining worst variation $1/5$

Use six report directions, with columns of the following table in order $012467,013456,023567,123457,0123,4567$. The first four are the unit directions of $(0,1+t,1-t),(0,1-t,-1-t),(0,1-t,1+t),(0,-1-t,1-t)$. They serve the named sets at squared overlap $L=(1+t^2)/(2N)\ge C_i$. The last two are the directions of $(2t,t-1,1-t)$ and $(-2t,t-1,1-t)$. In the first of these two directions the dot products on vertices $0,2$ have squared overlap $C_i$, and those at $1,3$ have at least that size. Reflection of the first coordinate gives the last set. Each row entry is a six-digit vector of masses in units of $1/5$.

| Nominal vertex | $K$ | $J$ | $I$ | $O$ |
| --- | --- | --- | --- | --- |
| 0 | 410000 | 041000 | 000050 | 203000 |
| 1 | 100400 | 040100 | 000050 | 320000 |
| 2 | 400100 | 004010 | 000050 | 002300 |
| 3 | 001400 | 014000 | 000050 | 030200 |
| 4 | 400100 | 040001 | 000005 | 020300 |
| 5 | 000401 | 041000 | 000005 | 003200 |
| 6 | 410000 | 014000 | 000005 | 230000 |
| 7 | 100400 | 004001 | 000005 | 302000 |

The four axial endpoints each use their own label. Third-turn endpoints $3,6,8,9$ use $K,O$ with equal probabilities, and $4,5,7,10$ use $J,O$ with equal probabilities. Their edge unions are the complete graphs on $1247$ and $0356$ respectively. The largest half $L^1$ difference of the rows of each axial group is $1/5,1/5,0,1/5$, in order $K,J,I,O$. Each of the two mixed groups also has maximum $1/5$. The six support constraints and the row differences hold throughout $C_*<r\le C_i$. The exact four-label optimum within these bounds remains open.
