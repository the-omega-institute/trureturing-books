# Pointwise Asymptotics of Native Source-Held Returns

When native instructions complete after their own actual durations, does stationary source return retain the logarithmic leading term of [epoch returns and Abel averages](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation)? It does. On one fixed complete orbit the coefficient is the same; the original Palm preparation multiplies it by the ratio of shortest to mean duration. The proof retains native triangles within each duration layer, controls matrix products at the completion count determined by the actual durations, and then squeezes the full persistent-mark prior uniformly across the layer thresholds. This covers lattice clocks and the length bias at a stationary cut.

The following is an `ARGUED` written deduction within the specified `MODEL`. The proved frozen classical RH input is [@thm-ou-ch03-imported-rh], with declaration [D5.S3.Zeros.GRH.riemannHypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis). It supplies the critical-line zero positions. The clock, conditional sampling and preparation below remain model contracts; the new deductions carry no Lean verification claim.

## Fixed orbit, exact cut, and pointwise conclusion {#ou-native-pointwise-return-law}

Fix one complete finite signed orbit or complete ray orbit $O$, with $d=|O|$; the source reading and the choice of $d$ must agree. Retain every literal address
$g_bq=s_\alpha q\bar s_\beta$, $\alpha,\beta\in\{\pm1\}^3$, with its original multiplicity whenever the strict signed guard $0<u_b(q)=q\cdot g_bq<1$ holds, including inverse addresses. Keep the original conditional address law

$$
\begin{aligned}
K_z(q,b)&=\frac{w(u_b(q))u_b(q)^z}{D_O(z)},\qquad z=\kappa\lambda,\\
D_O(z)&=\sum_{b\text{ legal at }q}w(u_b(q))u_b(q)^z,
\qquad 0<w(v)<\infty.
\end{aligned}
$$

with fixed weights and $0<\kappa<\infty$; orbit transitivity makes $D_O(z)$ independent of $q$. This law holds at every step conditional on the persistent mark and the entire epoch past; the mark is drawn once. The actual holding duration is $\tau_b(q)=-\log u_b(q)$. A process with matching one-edge marginals but a different conditional composition cannot be substituted here.

Order the distinct legal overlaps as $U=v_1>\cdots>v_k$ and put

$$
\begin{aligned}
\tau_i&=-\log v_i,\qquad
\delta=\tau_1>0,\qquad L=\tau_k<\infty,\\
b_i&=\log(U/v_i)=\tau_i-\delta,\qquad
n_0=d,\qquad \Delta_i=n_{i-1}-n_i.
\end{aligned}
$$

Here $n_j$ counts the connected components of the graph retaining overlaps at least $v_j$. Complete acute reachability gives $n_k=1$. The transitive overlap-preserving group action permutes its components, so each has size $d/n_j$. These are the [original native layer graphs](appendix-a-actual-body-transport.md#ou-boundary-native-acute-spectral-levels), rather than a physical model selected by deleting addresses.

The complete native duration count $c_i$ is independent of the source within the orbit. Set $a_i=c_iw(v_i)>0$ and write

$$
\begin{aligned}
Z(z)&=\sum_{i=1}^k a_i e^{-b_i z},\qquad
f_i(z)=\frac{a_i e^{-b_i z}}{Z(z)},\\
m_z&=\sum_i\tau_i f_i(z),\qquad
\bar m_O=\sum_\lambda p_\lambda m_{\kappa\lambda}.
\end{aligned}
$$

The orbit's relative row normalization $Z(z)$ is distinct from the zero-prior normalization $Z_a(u)$. Under the [original stationary preparations](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations), conditional on $z$, the cut source is uniform, the pending duration equals $\tau_i$ with probability $\tau_i f_i(z)/m_z$, and its residual time is uniform on $(0,\tau_i)$. Subsequent complete durations are IID with law $f_i(z)$. The source is held on half-open intervals, taking the arriving source at an epoch. The cut supplies no additional preview of the future endpoint.

Keep the [full signed Poisson prior with multiplicities](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation). If the positive ordinate $\lambda$ has multiplicity $m_\lambda$, then

$$
\begin{aligned}
p_\lambda&=\frac{a m_\lambda}{Z_a(u)}
\left[\frac1{a^2+(u-\lambda)^2}+\frac1{a^2+(u+\lambda)^2}\right],\\
q(T)&=\sum_{\lambda>T}p_\lambda
\sim A\frac{\log T}{T},\qquad A=\frac a{\pi Z_a(u)}.
\end{aligned}
$$

Here $a>0$ and $u\in\mathbb R$ are fixed. Both signs and all multiplicities are included in $p$; they are aggregated only because the conditional kernel depends on the absolute ordinate. The tail follows from the Riemann-von Mangoldt count with multiplicities and partial summation, as derived at the linked section. No zero simplicity, finite-window renormalization or ordinate moment is assumed.

Given $z$, let $r_z(t)$ be the actual stationary source-held return. The two time-mark laws and their returns are

$$
\begin{aligned}
r_z(t)&=\Pr_z(X(t)=X(0)\mid O),\\
\alpha_\lambda^p&=p_\lambda,\qquad
\alpha_\lambda^{\rm Palm}=\frac{p_\lambda m_{\kappa\lambda}}{\bar m_O},\\
R_\alpha(t)&=\sum_\lambda\alpha_\lambda r_{\kappa\lambda}(t).
\end{aligned}
$$

**Pointwise return conclusion.** Set $h(t)=\log\log t/\log t$ for $t>e$. As real time $t\to\infty$,

$$
\begin{aligned}
R_p(t)-\frac1d&=C_Oh(t)+o(h(t)),\\
R_{\rm Palm}(t)-\frac1d
&=\frac\delta{\bar m_O}C_Oh(t)+o(h(t)),\\
C_O&=\frac{a\kappa}{\pi Z_a(u)d}\sum_{i=1}^k\Delta_i b_i.
\end{aligned}
$$

The coefficient $C_O$ is positive exactly when the top-overlap graph is disconnected, namely $n_1>1$. If $n_1=1$, there are orbitwise constants $C,c>0$ such that every finite $z\ge0$ satisfies $|r_z(t)-1/d|\le Ce^{-ct}$; both full-prior mixtures satisfy the same bound. We prove the pointwise conclusion directly below. The Abel transform supplies no inference at this step.

## Triangles within each actual duration layer {#ou-native-duration-layer-triangles}

Let $A_i(x,y)$ count all legal addresses taking $x$ to $y$ with duration exactly $\tau_i$, and set $M_i=A_i/c_i$. The original joint kernel factors exactly as

$$
Q_z(\tau_i)=f_i(z)M_i,\qquad
P_z=\sum_i f_i(z)M_i.
$$

Conditioning on a duration cancels its common weight and mark factor, so $M_i$ is independent of $z,w$. Inverse addresses make $A_i$ symmetric, and constant row sums make $M_i$ stochastic. We need a layerwise spectral bound stronger than the bound on the averaged kernel.

For $s_\alpha=(1+\alpha_1i+\alpha_2j+\alpha_3k)/2$, one has $s_\alpha^3=-1$. Thus every bilateral letter $g=g_b$ satisfies $g^3=I$, and its literal inverse address is $(-\alpha,-\beta)$. Orthogonality gives

$$
x\cdot gx=gx\cdot g^2x=g^2x\cdot x.
$$

If the first edge is legal, the three points are distinct and all three edges and reversals share the same overlap and duration. Fixed points have overlap one and fail the strict guard. On the ray quotient there is no two-cycle either; a signed three-cycle identifying two points antipodally would contradict $g^3=I$ or strict acuteness. The same argument therefore applies to complete ray readings, without a free-action hypothesis.

For each inverse-address pair, let $T$ be the undirected adjacency matrix of each legal three-cycle, with degree two at its three vertices. Its eigenvalues are $2,-1,-1$, so $T\ge-\tfrac12\operatorname{diag}(\deg T)$. Sum these inequalities with all address multiplicities. The right side becomes $-c_iI/2$, giving

$$
-\tfrac12 I\le M_i\le I,\qquad
I-M_i^2\ge\tfrac12(I-M_i).
$$

The upper bound is contractivity of a symmetric stochastic matrix. The last inequality can also be checked eigenvalue by eigenvalue: $1-r^2\ge(1-r)/2$ for $-1/2\le r\le1$. Triangles are summed within the same duration layer here; this conclusion cannot be inferred backwards from $P_z\ge-I/2$ alone.

Finally, conditional on the complete duration sequence, the state transitions through completed instructions are exactly the ordered products of the corresponding $M_i$. Indeed, each one-step joint conditional probability is $f_i(z)M_i(x,y)$, with $f_i(z)$ independent of source and past. Multiplication and summation over states give the product duration law. At the exact stationary cut, conditional on current source $x$, the first-edge joint law is

$$
\Pr_z(\tau_0=\tau_i,\ X_{\rm next}=y,\ r\in dr\mid X(0)=x)
=\frac{Q_z(\tau_i)_{xy}}{m_z}\,dr,
\qquad 0<r<\tau_i.
$$

Summing over $y$ shows that the cut duration and residual law is independent of the uniform initial source; its conditional successor remains $M_i$. Later durations are sampled independently from the original $f_i(z)$, also independently of the pending duration and residual. These are consequences of the original conditional address law and stationary occupation formula, rather than an additional independent-update premise.

## Uniform products at the actual completion count {#ou-native-stopped-duration-product}

Fix a layer threshold $j$. For a proof comparison, retain all original durations, the pending residual and the completion times, replacing only **state moves** in layers $i>j$ by identity:

$$
B_i^{(j)}=\begin{cases}M_i,&i\le j,\\ I,&i>j.\end{cases}
$$

The claimed law remains the original process. Let $\Pi_j$ be the orthogonal projection averaging within each component of the first $j$ layer graphs, and set $H_j=I-\Pi_j$. Here $H_j$ is a projection, distinct from the generator $H_z$ in the final comparison. Every $B_i^{(j)}$ fixes component constants, commutes with $\Pi_j$, and is symmetric of norm at most one. Its mean Laplacian is

$$
\mathcal L_j(z)=\sum_{i\le j}f_i(z)(I-M_i).
$$

Put $a_*=\sum_i a_i$. Since $Z(z)\le a_*$ and $b_i\le b_j$ for $i\le j$, quadratic-form order gives

$$
\mathcal L_j(z)\ge e^{-b_jz}\mathcal L_j^0,
\qquad
\mathcal L_j^0=\sum_{i\le j}\frac{a_i}{a_*}(I-M_i).
$$

Its energy is a positive sum of squared edge differences, so $\ker\mathcal L_j^0=\operatorname{ran}\Pi_j$. Finite-dimensional compactness gives a smallest eigenvalue $\gamma_j>0$ on $\operatorname{ran}H_j$. Every nontrivial component contains a triangle; if the complement is empty, the comparison return already equals the projection and the bounds below have zero error. The layerwise triangle bound implies

$$
\sum_i f_i(z)(B_i^{(j)})^2
\le I-\tfrac12\mathcal L_j(z)
\le (1-\tfrac12\gamma_j e^{-b_jz})I
\quad\hbox{on }\operatorname{ran}H_j.
$$

Let $I_1,I_2,\ldots$ be the independent duration labels after the pending edge, with $\Pr(I_l=i)=f_i(z)$, and put
$Y_n=H_jB_{I_1}^{(j)}\cdots B_{I_n}^{(j)}$. For the unnormalized Hilbert-Schmidt norm, conditional on the first $n$ draws,

$$
\begin{aligned}
\mathbb E(\|Y_{n+1}\|_{\rm HS}^2\mid I_1,\ldots,I_n)
&=\operatorname{tr}\!\left[Y_n
\Big(\sum_i f_i(z)(B_i^{(j)})^2\Big)Y_n^*\right]\\
&\le(1-\tfrac12\gamma_j e^{-b_jz})\|Y_n\|_{\rm HS}^2,\\
\mathbb E\|Y_n\|_{\rm HS}^2
&\le(d-n_j)\exp(-\tfrac12\gamma_jn e^{-b_jz}).
\end{aligned}
$$

Every row lies in $\operatorname{ran}H_j$, licensing the quadratic-form bound. The matrices need not commute with each other; the new label is independent of the past.

Now keep the completion count determined by the actual durations. The pending residual is at most $L$, and every subsequent complete duration is also at most $L$. Hence by time $t$ at least
$n(t)=\max\{0,\lfloor t/L\rfloor-2\}$ post-pending instructions have completed. For $t\ge6L$, $n(t)\ge t/(2L)$. Given the entire duration sequence, the comparison transition consists of the pending factor, the first $n(t)$ factors, and the remaining completed factors. The factors on both sides are contractions preserving $\Pi_j$, so pathwise

$$
\|\text{comparison transition}-\Pi_j\|_{\rm HS}\le\|Y_{n(t)}\|_{\rm HS}.
$$

This uses a deterministic lower bound on the completion count; it treats neither the stopping index as independent nor the product by optional stopping. Let $F_z^{(j)}(t)$ be the averaged comparison transition and $r_z^{(j)}(t)=d^{-1}\operatorname{tr}F_z^{(j)}(t)$ its uniform-source return. Jensen, Cauchy-Schwarz and $\operatorname{tr}\Pi_j=n_j$ give

$$
\begin{aligned}
\left|r_z^{(j)}(t)-\frac{n_j}{d}\right|
&\le d^{-1/2}\mathbb E\|Y_{n(t)}\|_{\rm HS}\\
&\le C_j\exp(-c_jt e^{-b_jz}),\qquad t\ge6L.
\end{aligned}
$$

The constants depend only on this fixed orbit and its fixed weights, independently of every finite $z\ge0$. The native cut's length bias causes no difficulty because its first factor is also a contraction; its distribution has not changed.

## Weak-layer coupling and native-time plateaus {#ou-native-pointwise-layer-plateaus}

For $j<k$, the original epoch probability of drawing a weak layer satisfies

$$
\varepsilon_j(z)=\sum_{i>j}f_i(z)
\le\frac{\sum_{i>j}a_i}{a_1}e^{-b_{j+1}z},
$$

because $Z(z)\ge a_1$. The probability that the stationary pending edge is weak is at most $(L/\delta)\varepsilon_j(z)$, by its length bias and $m_z\ge\delta$. Couple the original and comparison processes using the same initial source, duration record, residual and strong-layer successor choices. Their states agree until the first completed weak-layer move.

Every subsequent complete duration is at least $\delta$, so only the first $\lfloor t/\delta\rfloor+2$ subsequent draws need consideration by time $t$. Although the actual completion count depends on these draws, a union bound on this deterministic prefix still gives

$$
|r_z(t)-r_z^{(j)}(t)|
\le\left[\frac L\delta+\lfloor t/\delta\rfloor+2\right]\varepsilon_j(z).
$$

We obtain the uniform estimate needed for the pointwise proof: for $t\ge6L,z\ge0$,

$$
\left|r_z(t)-\frac{n_j}{d}\right|
\le C_j\exp(-c_jt e^{-b_jz})
+C_j(1+t)e^{-b_{j+1}z}.
$$

For $j=k$, the comparison process is the original one and the second term is zero. This controls both waiting for weak layers at high marks and relaxation inside strong layers, retaining the original clock, conditional law and exact cut. It requires no uniform rate from a general renewal theorem.

## Squeezing the full prior across the thresholds {#ou-native-pointwise-full-prior}

If $k=1$, the exponential bound in the next section proves the conclusion directly. Otherwise, for $j\ge2$ put

$$
T_j(t)=\frac{\log t}{\kappa b_j},\qquad
S_t(\lambda)=\frac1d\sum_{j=2}^k\Delta_j
\mathbf1_{\{\lambda>T_j(t)\}}.
$$

Fix $0<\eta<1/4$ and exclude the closed bands
$[(1-\eta)T_j(t),(1+\eta)T_j(t)]$. At each remaining mark, the layers satisfying $\kappa b_i\lambda<\log t$ form a prefix $1,\ldots,j$, and $1/d+S_t(\lambda)=n_j/d$. If $j\ge2$, then $\kappa b_j\lambda<(1-\eta)\log t$; if $j<k$, then $\kappa b_{j+1}\lambda>(1+\eta)\log t$. For $j=1$, $b_1=0$ already gives the exponential bound for the first term. The plateau estimate yields uniformly

$$
\left|r_{\kappa\lambda}(t)-\frac1d-S_t(\lambda)\right|
\le C e^{-ct^\eta}+Ct^{-\eta}=o(h(t))
$$

at all unexcluded marks, taking common constants over the finitely many layers. Small marks are covered by the same bound; individual-mark limits are not substituted for a uniform rate.

On the excluded bands, both the actual return and $1/d+S_t$ belong to $[0,1]$, so the error is at most one. To include endpoint atoms, enlarge each closed band into the half-open band with $2\eta$; its total $p$ mass is at most

$$
\sum_{j=2}^k
\{q((1-2\eta)T_j(t))-q((1+2\eta)T_j(t))\}.
$$

The established tail gives, for every fixed $c>0$,

$$
\frac{q(cT_j(t))}{h(t)}\longrightarrow\frac{A\kappa b_j}{c}.
$$

Thus the limsup of the band mass divided by $h(t)$ is $O(\eta)$. Marks exactly at a threshold are included; no zero spacing or simplicity premise is needed. First let $t\to\infty$, then let $\eta\downarrow0$, to obtain

$$
\begin{aligned}
\sum_\lambda p_\lambda
\left(r_{\kappa\lambda}(t)-\frac1d\right)
&=\sum_\lambda p_\lambda S_t(\lambda)+o(h(t)),\\
\sum_\lambda p_\lambda S_t(\lambda)
&=\frac1d\sum_{j=2}^k\Delta_jq(T_j(t))
=C_Oh(t)+o(h(t)).
\end{aligned}
$$

This controls error relative to the leading scale. It follows neither from the Abel estimate nor from bounded convergence without a rate. Every sum uses the full prior.

For the Palm preparation, the finite positive duration law gives $\delta\le m_z\le L$ and $m_z\to\delta$. The latter follows directly from $f_i(z)$ since $b_1=0<b_i$ for $i>1$; convergence is uniform over $z\ge\kappa T$. Hence

$$
\left|\sum_{\lambda>T}\frac{p_\lambda m_{\kappa\lambda}}{\bar m_O}
-\frac\delta{\bar m_O}q(T)\right|
\le\frac{q(T)}{\bar m_O}
\sup_{\lambda>T}|m_{\kappa\lambda}-\delta|=o(q(T)).
$$

Repeat the same band squeeze with this Palm tail to obtain the second coefficient. Bounded returns $0\le r_z(t)\le1$ and normalization of both priors ensure the probability mixtures exist; the uniform plateaus and explicit band masses justify the sharp limiting passage. No limit has been exchanged across different orbits.

## Zero coefficient, phases, and strict boundaries {#ou-native-pointwise-boundaries}

Since $b_1=0$, $b_j>0$ for $j\ge2$, and
$\sum_{j=2}^k\Delta_j=n_1-1$, positive gain gives $C_O>0$ exactly when $n_1>1$. If $n_1=1$, $\Pi_1$ is already global averaging. For the original matrices, directly use

$$
I-\sum_i f_i(z)M_i^2
\ge\tfrac12(I-P_z)
\ge\tfrac12e^{-b_1z}\mathcal L_1^0
=\tfrac12\mathcal L_1^0
$$

on the orthogonal complement of constants, with a positive lower bound independent of the mark. Repeating the stopped-product proof gives the uniform exponential bound for the original process, and integration against either time-mark law preserves it. This proves the stronger zero-coefficient conclusion rather than just $o(h(t))$.

If all legal durations equal $\ell$, normalization makes the kernel $P$ independent of the mark and $m_z=\ell$. At $t/\ell=n+\theta$, $n=\lfloor t/\ell\rfloor$, $0\le\theta<1$, the exact stationary phase gives

$$
F_z(t)=(1-\theta)P^n+\theta P^{n+1}.
$$

The uniform initial phase makes the completion count exactly $n$ or $n+1$, with probabilities $1-\theta,\theta$; this includes the boundary $\theta=0$. The legal complete twelve-ray Hurwitz component has $\ell=\log2$ and [original spectrum](appendix-h-native-reflection-and-elapsed-time.md#ou-native-body-support-retention-detail) $1,-1/2,0$ with multiplicities $1,2,9$. For $n\ge1$,

$$
R(t)-\frac1{12}
=\frac16\left(-\frac12\right)^n
\left(1-\frac32\theta\right).
$$

There are actual phase oscillations and negative return excesses, but they decay exponentially. For $n=0$ use the full interpolation including $P^0=I$. The stopped-product bound already covers multiple lattice durations and nonlattice durations alike. It controls the source state, rather than the whole age, phase or persistent-mark process, and never assumes nonnegative return excess.

At the boundary $\kappa=0$, every mark gives the same fixed finite kernel. Applying the original matrix-product bound to the complete connected graph again gives exponential return relaxation. A finite set of finite marks likewise has positive gaps with a positive minimum, giving an exponential bound. These preparations have no positive full-tail threshold mechanism; the positive-gain formula is not asserted uniform as $\kappa\downarrow0$.

With multiple durations every layer has positive probability at every finite $z$, so $m_z>\delta$ and $\bar m_O>\delta$. Thus the positive Palm coefficient is strictly smaller than the component coefficient; the multiplier $\delta/\bar m_O$ equals one exactly when all legal durations coincide. If $C_O=0$, both logarithmic coefficients vanish even when the multiplier is less than one.

All constants may depend on the fixed orbit, duration bounds and finite positive weights. They need not be uniform as weights tend to zero or infinity. Zero weights, removal of inverse addresses or multiplicities, infinite gain, changed conditional sampling, a cut previewing the successor, and an arc-body quotient that hides state changes are outside the conclusion.

For a positive-coefficient example, the [complete signed Pell orbit](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) of $q=(1+2j+2k)/3$ has $d=288,n_1=24,n_2=1$, with $U=17/18,v_2=8/9$. Substitution of its proved layer counts gives

$$
R_p(t)-\frac1{288}
\sim\frac{23a\kappa}{288\pi Z_a(u)}\log\frac{17}{16}\,h(t).
$$

The Palm coefficient additionally has the multiplier $\log(18/17)/\bar m_O$. No 96-state integral-prefix count is used here.

## A shared slow leading term with a different prime outer clock {#ou-native-prime-pointwise-comparison}

Compare only within the published [prime-cluster contract on a complete ray orbit](appendix-h-actual-guarded-intrinsic-epoch.md#ou-original-prime-directed-clusters). It uses the component time-mark law $p$, the same $P_z$, and $H_z=(I-P_z)/m_z$. For fixed finite $N$ with $a_N>0$, the common rate calibration gives the conservative endpoint transfer

$$
e^{-tf_N(H_z)},\qquad
f_N(E)=\frac{\psi_N(E)}{a_N},\qquad
\psi_N(E)=\sum_s v_N(s)(1-e^{-sE}),\quad
a_N=\sum_s s v_N(s),
$$

with finitely many $s>0$, nonnegative rates $v_N(s)$, and at least one positive rate. This endpoint clock retains directed address words inside clusters, with several micro-events allowed at one time. It differs from native source holding.

For this fixed $N$, its component coefficient is also $C_O$. Indeed, $f_N(0)=0,f_N'(0)=1$, and $f_N(E)>0$ for $E>0$. On the common compact interval $[0,2/\delta]$, the ratio $f_N(E)/E$ extends continuously at zero and has finite positive upper and lower bounds. Since $\delta\le m_z\le L$, the [layer gaps](appendix-h-native-reflection-and-elapsed-time.md#ou-native-poisson-return-relaxation) $\nu_{j,l}(z)\sim c_{j,l}e^{-b_jz}$ retain their exponents and multiplicities after applying $f_N(\nu_{j,l}(z)/m_z)$. Every mode with $b_j>0$ has $e^{-tf_N(\nu/m_z)}$ uniformly approaching zero and one on the two sides outside its threshold band; modes with $b_j=0$ have a uniform positive energy bound and decay exponentially. Apply the preceding band-mass squeeze mode by mode and sum finitely many terms to get

$$
\sum_\lambda p_\lambda\frac1d\operatorname{tr}e^{-tf_N(H_{\kappa\lambda})}
-\frac1d=C_Oh(t)+o(h(t)).
$$

The lower bound on bounded mark intervals follows from finite-dimensional continuity and connectivity; the stated layer expansion handles high marks. Every constant may depend on this fixed $N$. No joint $N,t$ limit follows.

The two clocks already differ strictly at short times. For the native stationary cut, $0<t<\delta$ allows at most one completion, and every legal edge changes the source state or complete ray. The residual-time density gives

$$
\Pr_z(\hbox{one completion in }(0,t])
=\sum_i\frac{f_i(z)}{m_z}\int_0^t dr
=\frac t{m_z},\qquad
r_z^{\rm native}(t)=1-\frac t{m_z}.
$$

For the prime outer clock, $1-e^{-sE}<sE$ for $s,E>0$, so $0<f_N(E)<E$. The strict guard gives $P_z(x,x)=0$, hence $d^{-1}\operatorname{tr}H_z=1/m_z$. Connectivity gives $d-1$ positive energies. Consequently, using the exponential inequality for $t>0$,

$$
\begin{aligned}
\frac1d\operatorname{tr}e^{-tf_N(H_z)}
&>1-\frac t d\operatorname{tr}f_N(H_z)\\
&>1-\frac t{m_z}
=r_z^{\rm native}(t),\qquad 0<t<\delta.
\end{aligned}
$$

The first strict inequality uses $e^{-tx}>1-tx$ at positive energies; the second uses $f_N(E)<E$. Mixing termwise against the full $p$ remains strict, with every term bounded. Matching micro-event intensity counts the instructions inside clusters, while endpoint returns can hide closed words, so intensity matching does not force equal two-time returns.

The shared slow leading term does not even identify an absolute time scale: $h(ct)/h(t)\to1$ for every fixed $c>0$. The [exact recovery](appendix-h-actual-guarded-intrinsic-epoch.md#ou-original-prime-cluster-recovery) of the native source law still uses its specified density $W=\tau_0/m_z$ and independent phase seed; the separate [reflection and simultaneous-event contracts](appendix-h-actual-guarded-intrinsic-epoch.md#ou-original-prime-cluster-clock-choice) also remain in force. Source return relaxation remains compatible with [persistent-mark jump-window memory](appendix-h-native-reflection-and-elapsed-time.md#ou-native-window-memory). Selecting physical clocks, weights and gain, and a correspondence from native gate actions to the actual arc-body connection, remain questions for the unification objective.
