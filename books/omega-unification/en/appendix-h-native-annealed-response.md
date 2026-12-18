# H.8 Mixed Responses of the Sixteen-Slot Matter Trace after Averaging over Native Backgrounds {#sec-ou-apph-native-annealed-response}

Reading the matter response separately on each background can reveal a persistent zero mark. Can we still detect it in a single reading if we average the traces first and then take the logarithm? On the first tree bond both probes distinguish the laws for generic priors and matter parameters. Pair transport directly across the bond gives the same fourth-order mean. At sixth order one particle can go straight across while the other takes the remaining three sides of the left square. With a single slice and the vertical matching applied first, the net coefficient of this detour is zero. A correlation between the two return tests then gives generic separation at eighth order.

[H.7.3](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-separation) compares the probabilities that the response on a given background crosses a threshold. That probability does not determine the amplitude dependence of $\mathbb E Z_M$. Even the quenched average $\mathbb E\log Z_M$ cannot simply be substituted for the annealed quantity $\log\mathbb E Z_M$ here. The latter gives greater relative weight to backgrounds with larger traces.

## H.8.1 Two probes and the comparison theorem {#sec-ou-apph-annealed-theorem}

Use the [stationary laws at instruction epochs in H.7.1](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-epochs). Take any probability prior giving positive mass to every zero occurrence, counting analytic multiplicities and separating signs, and take $0 < \kappa < \infty$. The law $\mathbb P$ keeps one mark throughout, while $\mathbb P_0$ mixes the transition rows using the posterior at each source. Both use the preparation in [H.7.2](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box) with the same $22$ instructions. Label the six sites $0,1,2,3,4,5$ in tree order. The other two bonds are $50,41$. On a path $P:j\to i$ put the last weak transport on the left. Using the columns before probing, define

$$
\begin{aligned}
X_P&=\rho^{-2}\operatorname{Re}(\phi_i^\dagger W(U_P)\phi_j),\\
X&=X_{01},\qquad Y=X_{0\to5\to4\to1},\\
\delta E&=E_{\mathbb P}-E_{\mathbb P_0},\qquad D_*=\delta E Y .
\end{aligned}
$$

$X_{ij}$ denotes direct alignment on a bond. Reversal preserves the real part. Take $\rho>0$ and use the ordinary static matter trace $Z_M$ for one generation at unit pair strength from [H.6.1 through H.6.4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-slots). Use identity temporal links, no insertions and zero sources. Retain all $192$ modes before Gauss projection and add no scalar energy. Fix history-independent data $g>0$, $t\in\mathbb R\setminus\{0\}$, an arbitrary complex sterile Majorana parameter $\mu_{\rm M}$ and complex Yukawa parameters satisfying

$$
m_1=|y_\nu|^2+|y_e|^2+3|y_u|^2+3|y_d|^2>0 .
$$

Multiply only the columns at $x=x_1,y=x_0$ by independent real amplitudes $p_x,p_y$, respectively. Let $\mathcal R$ extract $[p_xp_y]$ at the origin or act by $f\mapsto\tfrac14\sum_{a,b=\pm1}ab f(a,b)$. For either law $P$ write

$$
\begin{aligned}
\mathfrak Z_{P,M}&=E_P Z_M,\qquad \mathfrak F_{P,M}=\log\mathfrak Z_{P,M},\\
G_M^{\mathcal R}&=\mathcal R\mathfrak F_{\mathbb P,M}
                 -\mathcal R\mathfrak F_{\mathbb P_0,M},\\
v&=M^{-2},\qquad K_M=t^2m_1\rho^2(1+2v)/12 .
\end{aligned}
$$

The count $M$ ranges over all positive integers and exact evolution $\infty$, where $v=0$. Fix any matching order as in [H.6.4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-gates). In the forward hopping half the rightmost factor acts first. The horizontal matching in the table contains $01,45$ and the vertical one contains $05,14,23$. The other horizontal matching may intervene. Increasing axis then parity gives the first row.

| Application order | $d_M$ | $d_1$ |
| --- | --- | --- |
| Horizontal before vertical | $(2+5v+8v^2)/240$ | $1/16$ |
| Vertical before horizontal | $(1-v^2)/120$ | $0$ |

::: {.theorem #thm-ou-apph-native-annealed-response title="Mixed responses of the native average of the matter trace" status="written-proof" proof="pf-ou-apph-native-annealed-response" repository="https://github.com/the-omega-institute/trureturing-books" source="Omega Unification, Appendix H.8.1, native averaged matter response" request="https://github.com/the-omega-institute/trureturing-requests/issues/2226"}
For all these inputs, counts and orders, each response under either law has zero coefficients below degree four and at degrees five and seven. The fourth coefficient is $3K_M/4$ in every case. Both differences satisfy

$$
G_M^{\mathcal R}=-\beta^6 t^4 m_1\rho^2 d_M D_*
               +\beta^8 H_M^{\mathcal R}+O(\beta^9).
$$

Here $d_\infty=1/120$. The full formula in step 5 of the proof gives the eighth coefficient, including the fixed-background term and the first background covariance. At fixed box and matter data the remainder bound is uniform in law, prior, gain, order and slice count. Both responses converge to their exact values uniformly on compact real inverse-temperature intervals. There is no uniform positive margin of separation over priors.

At each fixed gain the following hold in the relative $\ell^1$ topology on full-support priors.

- The priors with $D_*\ne0$ form an open dense set. For each such prior and all allowed matter data both differences start in degree six wherever $d_M\ne0$. At that fixed input these counts and orders share an interval of strict separation for small positive $\beta$.
- Let $\Xi$ be the difference in covariance of $X_{05}$ with $X_{12}+X_{14}$, again persistent minus diagnostic. The priors with $D_*\Xi\ne0$ also form an open dense set. On this set, for every fixed $\rho,g,t,\mu_{\rm M}$, outside a proper real algebraic subset of the Yukawa coordinates, both differences start at degree eight for one slice with the vertical matching first. Both probes, all orders and all counts including exact evolution then admit a common interval of strict separation.
- One can also fix the matter data first. For each fixed $\rho,g,t,\mu_{\rm M}$ the exceptional Yukawa set can be taken to be a proper real algebraic subset independent of gain. Outside it, at each gain there is an open dense set of full-support priors on which the sixth-order and exceptional eighth-order conclusions and the common interval hold simultaneously.
- For arbitrary inputs the finite polynomial conditions in step 8 of the proof determine the first differing order or identical equality for each response using the exact native masses and matter data. They also cover all counts together. Step 9 gives a necessary and sufficient condition for a common strict interval when leading orders vary. No evaluation algorithm for arbitrary infinite priors is assumed.
:::

## H.8.2 Proof from ordered hops to all slice counts {#sec-ou-apph-annealed-proof}

::: {.proof #pf-ou-apph-native-annealed-response}
The original text of Appendix H.8 in *Omega Unification* gives the [theorem statement](https://github.com/the-omega-institute/trureturing-books/blob/b734808ef333f1da94f48e24f78694eef483b94a/books/omega-unification/en/appendix-h-native-annealed-response.md#L43) and [complete proof](https://github.com/the-omega-institute/trureturing-books/blob/b734808ef333f1da94f48e24f78694eef483b94a/books/omega-unification/en/appendix-h-native-annealed-response.md#L63).

**1. Reduce the readings to finitely many backgrounds while retaining the full law.** Keep signs on $Q=S^3\cap\mathbb Q^4$. Regard $\{\pm1\}^3$ as imaginary quaternions. Count all $64$ ordered addresses $a=(\alpha,b)$ separately and put

$$
\begin{aligned}
v_b&=(3+b)/\sqrt{12},\qquad u_b=v_b^2=(1+b)/2,\\
q'&=M_aq=v_\alpha q\bar v_b,\\
s&=q\cdot q'=(9+\alpha\cdot(qb\bar q))/12 .
\end{aligned}
$$

Impose $0 < s < 1$ at each principal half step. Since $s\ge1/2$, this removes only fixed slots. There is no further guard on the squared step. We use three inputs from [H.7.1](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-epochs).

- Write the least common denominator as $2^j3^m d_0$, with $(d_0,6)=1$. Set $h=3^m d_0$, $Z_0=\sum_Q h^{-6}$, $\mu(q)=h^{-6}/Z_0$ and $c(q)=d_0^{-6}/((400/3)Z_0)$. Put $e=\max(0,-\nu_3(s))$. For $e\ge1$ use $F(s)=27^{-e}$. Otherwise use $74/9$, doubled at $s=1/2$. The [height and overlap count](appendix-a-native-factor-halving.md#ou-factor-half-height) gives $0 < Z_0 < \infty$ and legal row sum $\sum_a F(s_a(q))=(400/3)3^{-6m}$. The squared norm of the primitive numerator equals the squared denominator, so we use the even level $2m$.
- Classical RH [@thm-ou-ch03-imported-rh] locates the zeros at $1/2+i\gamma_\ell$. The [occurrence convention](appendix-a-native-factor-halving.md#ou-factor-half-product) and [zero count with multiplicities](appendix-c-effective-zero-occurrence-sampling.md#ou-zero-occurrence-premises) supply the additional premises of countably infinitely many occurrences, $0 < |\gamma_\ell| < \infty$ and unbounded absolute heights.
- The legal edge flow $L(q,a)=c(q)F(s)$ has row sum $\mu(q)$. The inverse address $(-\alpha,-b)$ preserves $s$. The step and its inverse have entries in $\mathbb Z[1/6]$, so they preserve $d_0$, giving reversibility address by address. For each attained $s$ take its total mass $r_s$. Use prior $p_\ell$ and $z_\ell=\kappa|\gamma_\ell|$. Both countable probability margins are strictly positive and $s^{z_\ell}$ is positive and finite. Thus [existence for two margins](appendix-a-native-factor-halving.md#ou-factor-half-margins) and [uniqueness](appendix-h-native-weight-canonicality.md#ou-native-weight-unique) give the following array, with finite positive factors unique up to reciprocal scaling.

$$
\begin{aligned}
T_{s\ell}&=A_s B_\ell s^{z_\ell},\qquad w(s)=F(s)A_s/r_s,\\
\sum_\ell T_{s\ell}&=r_s,\qquad \sum_s T_{s\ell}=p_\ell .
\end{aligned}
$$

On legal slots put $E_\ell(q,a)=L(q,a)T_{s\ell}/r_s$, with zero mass on forbidden slots. These flows are reversible with respective masses $p_\ell$ and sum to $L$. Write $\Pi(q,\ell)=\sum_a E_\ell(q,a)$. Then

$$
\begin{aligned}
K_\ell(q,a)&=E_\ell(q,a)/\Pi(q,\ell)
=\frac{w(s)s^{z_\ell}}{\sum_{a'\ \mathrm{legal}} w(s_{a'}(q))s_{a'}(q)^{z_\ell}},\\
\bar K(q,a)&=L(q,a)/\mu(q)
=\sum_\ell\frac{\Pi(q,\ell)}{\mu(q)}K_\ell(q,a).
\end{aligned}
$$

The two masses for the initial state and legal word along $q_{i+1}=M_{a_i}q_i$ are respectively

$$
\sum_\ell\Pi(q_0,\ell)\prod_{i=0}^{21}K_\ell(q_i,a_i),
\qquad
\mu(q_0)\prod_{i=0}^{21}\bar K(q_i,a_i).
$$

Reversibility and row normalization give stationary probability laws. Their one-step masses agree address by address. Neither an unconditional prior redraw nor a duration weight enters.

As in [H.7.2](appendix-h-native-gauge-higgs-preparation.md#sec-ou-apph-native-box), use the open $3\times2\times1$ box with sites $(0,0),(1,0),(2,0),(2,1),(1,1),(0,1)$ in order, suppressing the last coordinate zero. At site $j$ use $q_{2j}$ and $\phi_j=\rho H(q_{2j})e_2$, where $H$ is the quaternion matrix of that section, preserving multiplication and adjoints. Over $[i,j)$ the left and right words $l_{ji},r_{ji}$ multiply the respective $v_\alpha,v_b$ with the last step on the left. Use inverses on reversal. Thus $q_j=l_{ji}q_i\bar r_{ji}$ and the link is $(I_3,H(l_{ji}))$. Use successive two-step blocks on the tree. Write

$$
I=\mathbf1_{\{q_{16}=q_0\}},\qquad
J=\mathbf1_{\{q_{16}=q_8,\ q_{22}=q_2\}} .
$$

For $5\to0$, if $I=1$ use $[10,16)$, otherwise reverse $[0,10)$. For $4\to1$, if $J=1$ use $[16,22)$, otherwise reverse $[2,8)$. Both tests compare signed endpoints.

At site $j$ apply the weak frame change $H(q_{2j})^\dagger$. All columns become $\rho e_2$ before probing. The endpoint equation gives $\bar q_{\rm end}l q_{\rm start}=r$ even at both joins. Using fields of radius $\rho$ at the endpoints would require another factor $\rho^{-2}$. The weak blocks become $H(r)$, so multiplying along a path and taking the real part of the second diagonal entry gives $X_P=\operatorname{Re}r_P$. Tree alignments are at least $1/2$. Thus given the links and the site labels modulo real sign, choosing positively aligned representatives from the root outward recovers all relative signs up to a common flip.

By [covariance in H.6.3](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-trace), the direct sum of exterior powers simultaneously conjugates every gate, also at vanishing amplitudes. Hence it suffices to retain the tuple $\xi\in\mathcal D$ of seven right transports. The right letters and two bits give $b_*=|\mathcal D|\le4\cdot8^{22}$. Every legal cylinder has positive mass under both laws, giving common support. The mass $\omega_P(\xi)$ sums the displayed weights over all starting points, left and right addresses, signs and multiplicity slots in that fiber. The native law remains untruncated.

**2. Direct bond and detour.** Negating both triples at one source preserves the guard and the weights. Even given the past and the fixed mark, the next $v_b$ has mean $\sqrt3/2$. This also holds for the diagnostic row. For an ordinary right word of length $n$, iterating from the last step gives quaternion mean $(\sqrt3/2)^n$ given its start. In particular $E_P r_{20}=3/4$. By [@thm-ou-apph-native-gauge-higgs-preparation], the mass differences for $X$ at $1,5/6,2/3,1/2$ are $(\Delta,-\Delta,-\Delta,\Delta)$. Here $\Delta>0$ comes from posterior variances of the right-address probabilities at the middle state. Thus $\delta E X^2=\Delta/9$ although $\delta E X=0$.

Write $A,B,C,D,E$ for the right products on the successive segments with endpoints $0,2,8,10,16,22$, distinct from the indexed scaling factors. Following the paths gives

$$
\begin{aligned}
X&=\operatorname{Re}A,\\
Y&=\operatorname{Re}\big[(\bar B+J(E-\bar B))\bar C\\
 &\hspace{5em}{}\cdot(CBA+I(\bar D-CBA))\big],\\
X_{05}&=\operatorname{Re}[CBA+I(D-CBA)],\\
X_{14}&=\operatorname{Re}[B+J(E-B)] .
\end{aligned}
$$

In the last two lines we may invert inside real parts. When both joins fall back to the tree, $Y=X$. Hence $D_*=\delta E[(Y-X)\mathbf1_{\{I+J>0\}}]$, with both substitutions active on the intersection. Also $E_P X_{14}=(\sqrt3/2)^6$. Indeed on $J=1$ the reversed $[2,8)$ and forward $[16,22)$ have the same signed endpoints. Fix the mark, these endpoints and the middle segment. Stationarity and normalization sum out the unconstrained prefix and suffix. The two segments independently follow the same conditional path law, since by reversibility reversing one segment introduces only a fixed endpoint mass ratio which cancels on normalization. Thus the $J$ correction has zero mean. The same holds for the diagnostic.

**3. The original trace, analytic bounds and order of averaging.** Denote the pair matrix of [H.6.2](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-pair) by $D(\phi,\mu_{\rm M})$, distinguished by its arguments from the right product $D$. That section uses the unitary from the negative grading to the sixteen slots. It takes the symmetric matrix of the Dirac block, its transpose and the sterile entry $\bar\mu_{\rm M}$ through a congruence and tensors it with the alternating spin matrix. Counting upper-triangular mode pairs once gives half the matrix trace inner product. The spin multiplicity cancels this half. Thus

$$
\begin{aligned}
\|D(\phi,\mu_{\rm M})\|_2^2&=2m_1\|\phi\|^2+|\mu_{\rm M}|^2,\\
\operatorname{Re}\langle D(\phi,0),D(\psi,0)\rangle_2
 &=2m_1\operatorname{Re}(\phi^\dagger\psi).
\end{aligned}
$$

Use $A_i,w,V_i,h_e,\mathcal H_m$ of [H.6.3](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-trace) on the exterior algebra ordered by lexicographic site, slot and spin, with $\tau=2^{-192}\operatorname{Tr}$. The site generator $V_i$ retains $-g(A_i+A_i^\dagger)$ and both pair creation and annihilation. Write the sixteen-slot spin weight there as $w_{16}$, keeping its two constants $36,1$. Store each undirected edge once by its lower coordinate, with $U_{ij}$ transporting from $j$ to $i$. Use that section's $32$-dimensional link representation and the [gates of H.6.4](appendix-h-h16-spectral-higgs.md#sec-ou-apph-h16-spectral-gates) to form

$$
\begin{aligned}
\delta&=\beta/M,\qquad
\mathcal D_g=\left(\prod_e^{\rm ordered}e^{-\delta t h_e/2}\right)
             \prod_i e^{-\delta V_i/2},\\
T(\delta)&=\mathcal D_g^\dagger\mathcal D_g,\qquad
Z_M=\tau(T(\delta)^M),\\
\mathcal H_m&=\sum_i V_i+t\sum_e h_e,\qquad
Z_\infty=\tau(e^{-\beta\mathcal H_m}).
\end{aligned}
$$

At real parameters Hermiticity and invertibility give positive traces. List the multipliers of $\beta$ in the exponents as $G_j$ in written multiplication order. Each half step uses $-t h_e/(2M)$ or $-V_i/(2M)$, including the reversed half and all repetitions. Exact evolution uses just $-\mathcal H_m$. On one tuple put $z_n=[\beta^n]Z_M$, $f_n=[\beta^n]\log Z_M$. Multiplying the exponentials and differentiating $Z_M=\exp(\log Z_M)$ give $z_0=1,f_0=0$ and for $n\ge1$

$$
\begin{aligned}
z_n&=\sum_{a_j\ge0,\ \sum a_j=n}
 \frac{\tau(G_1^{a_1}\cdots G_s^{a_s})}{\prod_j a_j!},\\
f_n&=z_n-\sum_{j=1}^{n-1}(j/n)f_j z_{n-j}.
\end{aligned}
$$

Using $E_P z_j$ in place of $z_j$ throughout the recurrence gives the coefficients of $\mathfrak F_{P,M}$. First write the adjoint at real parameters as a reversed product of Hermitian gates. Then continue both halves with the same complex $\beta,p_x,p_y$, multiplying the entire Dirac term including annihilation linearly by its amplitude. For $N=6$, $|E_{\rm box}|=7$ on the unit amplitude bidisc put

$$
\begin{aligned}
C_*={}&32|t||E_{\rm box}|+2gN\sum_s|w_{16}(s)|\\
 &+2N\left(|\mu_{\rm M}|+\sqrt{\binom{32}{2}2m_1}\,\rho\right),\\
R={}&\log(3/2)/C_* .
\end{aligned}
$$

Each CAR monomial has norm at most one. The sterile entry occurs once, and Cauchy-Schwarz with the pair norm bounds the absolute sum of upper-triangular Dirac entries. The one-particle edge matrix squares to the identity on its endpoints and has zero trace, with eigenvalues $\pm1$ of multiplicity $32$ each. Occupying eigenmodes gives $\|h_e\|=32$. The time fractions sum to one per generator, so $\sum_j\|G_j\|\le C_*$. Absolute expansion gives $|Z_M-1|\le e^{|\beta|C_*}-1$, also for the average. On larger bounded amplitude sets increase the radius factor in the bound accordingly. Traces and averages are entire, with absolutely and locally uniformly convergent cylinder sums.

On $|\beta|\le R$ both the individual and averaged traces lie within $1/2$ of one. Thus the log branches through zero have modulus at most $\log 2$. Cauchy extraction on the amplitude unit circles or the absolute sign weights summing to one preserve the bound. Applying Cauchy's estimate again in $\beta$ and summing bounds the response difference tail from degree $n$ by

$$
2\log 2\,\frac{(|\beta|/R)^n}{1-|\beta|/R},
\qquad |\beta| < R .
$$

The palindrome gives $T(-\delta)=T(\delta)^{-1}$ with linear term $-\delta\mathcal H_m$, so multiplication forces the quadratic term $\delta^2\mathcal H_m^2/2$. Comparing with $e^{-\delta\mathcal H_m}$, the two tails from degree three each have norm at most $(|\delta|C_*)^3 e^{|\delta|C_*}/6$. Replace the $M$ factors one by one. The remaining factors together have norm at most $e^{(M-1)|\delta|C_*}$, giving total error at most

$$
\frac{(|\beta|C_*)^3 e^{|\beta|C_*}}{3M^2}.
$$

Traces and averages inherit the estimate. Integrating along the segment in the trace disc gives Lipschitz constant two for the log. Both responses therefore converge uniformly on the stated closed disc, and Cauchy's formula gives convergence of each fixed coefficient. On compact real $\beta$ intervals and for real amplitudes in the bidisc, inverse evolutions have norm at most $e^{|\beta|C_*}$, so positive normalized traces and their averages are at least $e^{-|\beta|C_*}$. Cauchy's formula in the amplitudes gives convergence of trace derivatives at the origin. For $A=\mathfrak Z$ use $A_{xy}/A-A_x A_y/A^2$ (subscripts denote amplitude derivatives) and the four real logs to obtain uniform convergence of both responses on compact real intervals.

Conjugation by the number phase of each mode forces balance of creation and annihilation in that mode for a nonzero trace. Occupation parity on one sublattice forces an even hop count. Through degree eight an unmatched sixteen-vertex would need at least eight compensating pairs, requiring length at least nine. Thus the sixteen-vertices balance and then the pairs balance. Odd coefficients through seven vanish for the trace, its average and both logarithms. Set $p_i=1$ at unmarked sites. The palindrome expansion gives second coefficient $\tau(\mathcal H_m^2)/2$, namely

$$
\begin{aligned}
f_2=z_2={}&Ng^2 2^{-16}\sum_s|w_{16}(s)|^2+N|\mu_{\rm M}|^2/4\\
 &+(m_1\rho^2/2)\sum_i p_i^2+8t^2|E_{\rm box}|.
\end{aligned}
$$

Each creation monomial must meet its own adjoint. The two orders cancel the half and require all relevant modes empty or all full, each with probability $2^{-16}$ or $2^{-2}$ according to length. A hop requires a return on the same edge, contributing one quarter of the squared entry sum $32$ times $t^2$. Thus $f_2$ is independent of the history. Factoring $e^{\beta^2 f_2}$ out of the average and expanding the remaining exponential and log gives

$$
\begin{aligned}
\mathfrak F_{P,M}={}&\beta^2 f_2+\beta^4 E_P f_4+\beta^6 E_P f_6\\
 &+\beta^8\big(E_P f_8+\tfrac12\operatorname{Var}_P f_4\big)
 +O(\beta^9).
\end{aligned}
$$

The variance uses the algebraic square before taking the response. It is precisely the deterministic second coefficient that lets us use the mean fixed-background log coefficientwise through degree six.

**4. Which path survives in the sixth-order difference?** Both probes require odd powers of both amplitudes. With no hops the even site operators act on separate occupation factors, and the site traces are deterministic in our frames. The log adds and the mixed term vanishes. Two hops must use the same edge twice by site occupation parity. Now count weak doublet modes modulo two at each site. A Dirac pair changes this parity, while a sterile pair and a sixteen-vertex preserve it (the latter has eight doublet slots). Only a weak doublet hop changes it at both endpoints. Thus we need one weak doublet and one weak singlet hop on $01$. Singlet transport is the identity, so the term is real-linear in $r_{20}$ and has equal means under the two laws. Parities add across traced words in log subtractions, and the argument includes the higher odd powers selected by the four-point difference.

At fourth order we need the two marked Dirac vertices and two hops. At sixth order the four-hop sector again leaves just these two vertices, and six hops leave no probe. Normalizing the two-insertion trace by the pure hopping trace gives this part of the fixed-background log since a single insertion vanishes by number balance. This selects terms of the original trace. The recurrence of step 3 still applies to every other sector.

Let $Q_e$ be the one-particle matrix of $h_e$, let $B_h$ multiply the gates $e^{-\delta tQ_e/2}$ in forward half-step order, and put $S=B_h^\dagger B_h$. Differentiating in each wedge position and summing gives $h_e$, so the hopping evolution is the corresponding direct sum of exterior powers. In the cyclic trace neighboring site halves combine into full layers. In cyclic application order let $k=0,\ldots,M-1$ hopping periods separate creation from annihilation. For each $k$ there are $M$ creation layers with weight $\delta^2$ each, giving $\beta^2$ times the uniform average over $k$. At $k=0$ operators on distinct sites commute and the two orders cancel the factorial.

The two-particle transport is the exterior square of

$$
\begin{aligned}
F_k&=S^k(I+S^M)^{-1}=\frac{\exp(uD_h)}{2\cosh(D_h/2)},\\
D_h&=M\log S,\qquad u=k/M-1/2 .
\end{aligned}
$$

Indeed for real $\beta$ diagonalize the positive definite $S$. The two created modes $i,j$ must be exactly those annihilated. They start empty and contribute $\lambda_i^k\lambda_j^k$ with positive sign because annihilation uses the reversed adjoint order. The spectators contribute $\prod_{l\ne i,j}(1+\lambda_l^M)$. Dividing by the full hopping trace cancels the normalization factors and leaves the product of two eigenvalues of $F_k$. Changing back to the original basis gives the two by two minors.

$S$ preserves the doublet and singlet sectors. Ordering the doublet first at both ends turns the minor into a product of two propagation coefficients. In spectral coordinates a doublet path $P$ carries $H(r_P)$, a singlet path carries the identity, and spin and color are unchanged. Let $a,b$ be the two scalar path coefficients. The matrix $F_k$ is Hermitian and the palindrome gives real coefficients equal for reversed paths. By the real inner product in step 3, transporting the doublet column and combining the two conjugate directions gives the following contribution inside the $\beta^2$ average

$$
4m_1\rho^2\,a b\,X_P .
$$

The singlet line requires no further normalization.

Inversion symmetry makes $\log S$ odd near zero. In the ordered expansion of $S$ strip $(-\delta t)^3$ from the coefficient of a specified three-hop word and denote the resulting weight by $w_3$. Since $S$ agrees through degree two with the exponential of its linear term, subtract the cubic weight $1/6$ of that exponential. In $D_h$ this gives the word coefficient $(-\beta t)^3 v(w_3-1/6)$. Expansion yields

$$
\begin{aligned}
F_k={}&\tfrac12\big[1+uD_h+(u^2/2-1/8)D_h^2\\
 &\quad{}+(u^3/6-u/8)D_h^3\big]+O(\beta^4).
\end{aligned}
$$

Only odd walk lengths can connect adjacent sites. After stripping $-\beta t$ and $(-\beta t)^3$ respectively, the one-hop and specified three-hop coefficients are

$$
a_1=u/2,\qquad a_3=u^3/12-u/16+(u/2)v(w_3-1/6).
$$

Denote the uniform average by $\langle\cdot\rangle$. Taking successive differences of powers from $0$ to $M-1$ gives sums of $k,k^2,k^3,k^4$ equal to $M(M-1)/2$, $M(M-1)(2M-1)/6$, $M^2(M-1)^2/4$ and $(M-1)M(2M-1)(3M^2-3M-1)/30$ respectively. Substitution gives

$$
\langle u^2\rangle=(1+2v)/12,\qquad
\langle u^4\rangle=1/80+v/12-v^2/30.
$$

The fourth coefficient is therefore $4\langle a_1^2\rangle m_1\rho^2 t^2 X=K_M X$ with mean $3K_M/4$. At sixth order a three-hop singlet path still leaves $X$ on the weak line. A reversal on the weak path also reduces it to the direct link. Without retracing, a walk from $0$ reaching $1$ first cannot return to $1$ in two more steps. A walk starting toward $5$ must continue along $5,4,1$ to arrive on time. Its singlet partner goes straight across.

Retain just the horizontal and vertical matchings. With the horizontal one applied first its two halves surround the vertical gates. The sequence vertical, horizontal, vertical is absent, so $w_3=0$. With the vertical one first, each vertical half supplies one hop and the middle horizontal gate supplies a full hop, giving $w_3=1/4$. Other matchings contribute the identity. Thus the sixth coefficient of the difference is $4\langle a_1a_3\rangle t^4m_1\rho^2 D_*$ with

$$
\begin{aligned}
-4\langle a_1a_3\rangle
 &=\big(1/8+(1/6-w_3)v\big)\langle u^2\rangle
   -\langle u^4\rangle/6\\
 &=1/120+(1/48-w_3/12)v+(1/30-w_3/6)v^2 .
\end{aligned}
$$

Substitution gives the tabulated $d_M$, and convergence in step 3 gives the exact value. The two insertions carry just $p_xp_y$, which both probes send to one. Other powers in the two-hop terms need only cancel between laws. The two sixth-order readings within one law need not be equated.

**5. Eighth-order feedback.** In the recurrence of step 3 keep only the hopping terms and denote the resulting $f_4$ by $L_M$. It is homogeneous of degree four in $t$. Up to a deterministic polynomial the original $f_4$ is

$$
\begin{aligned}
&L_M+K_M(p_xp_y X+p_y U+p_x V+W_0),\\
&U=X_{05},\qquad V=X_{12}+X_{14},\\
&W_0=X_{23}+X_{34}+X_{45}.
\end{aligned}
$$

Two hops must use the same edge. If site letters touch only one endpoint, a frame change at the other removes the link. Sites off the edge must balance separately. With one letter at each endpoint, two hops can transfer only one pair, ruling out sixteen-vertices. Two sterile pairs use only singlet transport. A sterile and a Dirac pair violate weak parity. For two Dirac pairs apply step 4 on each edge. The zero-hop sector and $z_2^2$ are deterministic.

Denote persistent minus diagnostic covariance by $\delta\operatorname{Cov}$. Step 3 gives the complete coefficient

$$
\begin{aligned}
H_M^{\mathcal R}={}&\mathcal R\,\delta E f_8
 +K_M\delta\operatorname{Cov}(X,L_M)+K_M^2\,\Xi,\\
\Xi={}&\delta\operatorname{Cov}(U,V),\\
f_8={}&z_8-z_2z_6-z_4^2/2+z_2^2z_4-z_2^4/4 .
\end{aligned}
$$

The last line follows by expanding the log. Each later tree edge has conditional mean $3/4$ given the earlier word, so $\operatorname{Cov}(X,W_0)=0$. Both probes kill $(p_xp_y X)^2$ because of its even powers, so $\Delta/9$ itself supplies no such term. Only the two displayed cross terms survive in the half variance.

Regard each Yukawa parameter and its conjugate as variables, an invertible complex linear substitution from real and imaginary parts. At fixed $g,t,\rho,\mu_{\rm M}$ we have

$$
[y_e\bar y_e y_d\bar y_d]\,H_M^{\mathcal R}
=6\left(\frac{t^2\rho^2(1+2v)}{12}\right)^2\Xi .
$$

In $\mathcal R\,\delta E f_8$ zero hops are deterministic and two hops still cancel by step 4. Four Yukawa factors and at least four hops exhaust the eight places. Neither a sixteen-vertex nor a sterile insertion can occur. The subseries with just hopping and Dirac terms factors into lepton and quark traces. Indeed hopping preserves the two families. Ordering the lepton modes first cancels all preceding parity factors in each even quark term. Each exponential splits into two commuting parts and the normalized trace multiplies on the two occupation factors, also for exact evolution. The fixed-background log then adds and has no such cross coefficient. This factorization is used only for coefficient extraction. The covariance term involving $L_M$ is quadratic in Yukawas, and in $K_M^2$ the term $m_1^2$ supplies the factor six.

**6. Constructing a native prior where both moments are nonzero.** We need $D_*$ and $\Xi$ from one common weight. Fix the gain, set $s_0=1/2$, fix one occurrence $l$ and choose occurrences $h$ with $z_h\to\infty$. Given $0 < \lambda < 1$, choose column factors

$$
\begin{aligned}
B_h&=1,\qquad B_l=\frac{\lambda}{1-\lambda}s_0^{z_h-z_l},\\
B_i&>0\quad(i\ne h,l),\qquad
\sum_{i\ne h,l} B_i\le s_0^{2z_h}.
\end{aligned}
$$

Distribute the remaining factors by a geometric series. Set $A_s=r_s/\sum_i B_i s^{z_i}$ and take the resulting column sums as the prior. By uniqueness this is the actual scaling for a full-support prior. Every occurrence retains its own mass. For every attained $s$ the ratio of the $l,h$ terms is $\lambda(s_0/s)^{z_h-z_l}/(1-\lambda)$, and the ratio of all remaining terms together to the $h$ term is at most $s_0^{z_h}$. Thus $T_{sl}/r_s$ tends to $\lambda\mathbf1_{\{s=s_0\}}$, and the fraction for $h$ tends to its complement. The limiting persistent law adds the cylinder masses from two reversible subprobability flows

$$
\lambda L\mathbf1_{\{s=s_0\}},\qquad
L f_\lambda,\qquad f_\lambda=1-\lambda\mathbf1_{\{s=s_0\}} .
$$

For each flow use the row masses as initial masses and normalize positive rows to obtain the kernel. Each fraction is bounded by one, so dominated convergence against $L$ makes the remaining total mass tend to zero. In the first two flows each fixed cylinder converges by row normalization. If it visits a state of limiting mass zero, stationarity bounds its mass by the state mass, so it tends to zero. There are finitely many words per start, and $\mu$ dominates the sum over starts. Thus expectations converge for every bounded word function.

The first flow contributes linearly in $\lambda$. On an ordinary consecutive block of length $n$ the initial row factor cancels for the second flow, leaving the diagnostic cylinder mass multiplied by

$$
\frac{\prod_{i=0}^{n-1} f_\lambda(q_i,a_i)}
     {\prod_{i=1}^{n-1}(1-\lambda a(q_i))},
\qquad
a(q)=\sum_{a:\,s=s_0}\bar K(q,a).
$$

A minimum-overlap slot requires $m=0$, since $(400/3)3^{-6} < 148/9$. For each $b$ there is at most one such $\alpha=-qb\bar q$. Thus $a(q)$ is an integer from zero through eight times $(148/9)/(400/3)$, with maximum $a_*=74/75$ at $q=1$. At fixed length the multiplier takes only finitely many rational forms, with absolutely summable coefficients after grouping. The limiting expectation of any bounded block function is therefore rational in $\lambda$, and at $\lambda_*=1/a_*$ has pole order at most $n-1$. We use this point outside the probability interval solely to test nonidentity.

**Which words contribute at the highest pole?** Put $\mathcal G=\{q:a(q)=a_*\}$. This means precisely that conjugation permutes the cube of triples. It preserves the shortest edge differences and hence acts by a signed permutation of the coordinate axes. A minimum step from this set gives $q'=q\bar u_b$ and stays in it, since $u_b$ rotates by $2\pi/3$ about a body diagonal. The other legal steps have $s$ equal to $2/3,5/6$. If both endpoints belonged to $\mathcal G$, conjugation by $q'\bar q$ would have integer trace. For a unit quaternion of real part $s$ the trace is $1+2\cos(2\arccos s)=4s^2-1$, nonintegral at both values.

Multiply the limiting $D_*,\Xi$ by $(1-\lambda a_*)^{21}$ and evaluate each at $\lambda_*$. The diagnostic is fixed. Only the expectations of $Y$ and $X_{05}X_{14}$ respectively can contribute, since step 2 gives constant $E_P V$, and $U$ and $UX_{12}$ use at most the first $16$ steps. The multiplier requires all of $q_1,\ldots,q_{21}$ in $\mathcal G$, so steps $1$ through $20$ are minimum steps. For the two exterior steps use diagnostic reversibility to read the incoming step backward from $q_1$ and read the outgoing step forward from $q_{21}$. Both rows weighted by $f_{\lambda_*}$ sum to zero. The incoming weighted sum of $v_{b_0}$ also vanishes by simultaneous sign symmetry, since reversal just negates the triple and the real part is constant.

Expand in $I,J$. Terms without $J$ vanish on summing the last step. Terms with $J$ alone are real-linear in $v_{b_0}$, and $J$ does not involve $q_0$, so they vanish on summing the reversed first step. If $IJ=1$, then $q_0,q_{22}$ also belong to $\mathcal G$ and both exterior steps must be minimum steps. The two evaluations are therefore the same positive factor $\mu(\mathcal G)[a_*(1-\lambda_*)]^{22}$ times the respective averages of the two lines

$$
\begin{aligned}
&IJ\,\operatorname{Re}[(E-\bar B)\bar C(\bar D-CBA)],\\
&IJ\,(\operatorname{Re}D-\operatorname{Re}(CBA))
      (\operatorname{Re}E-\operatorname{Re}B).
\end{aligned}
$$

In $\mathcal G$ each right triple has exactly one minimum address of equal weight. After extracting $a_*(1-\lambda_*)$ per step the $22$ right triples here are independent and uniform, including the reversed incoming step. This uniform law is used only to calculate the pole coefficients.

For each segment put a hat on the product obtained by replacing $v_b$ by $u_b$. Minimum steps multiply the starting state on the right by the inverse hat product. Thus $IJ=1$ means $q_8=q_0$, $q_{16}=q_8$ and $q_{22}=q_2$, equivalently $\widehat B\widehat A=\widehat D\widehat C=1$ and $\widehat E=\widehat A$. Condition on any possible list

$$
\widehat A=a,\quad \widehat B=\bar a,\quad
\widehat C=c,\quad \widehat D=\bar c,\quad \widehat E=a,
$$

Each constraint now concerns just one segment, so the five segments remain independent. Write $\mathbb E_{a,c}$ for this conditional expectation. Reversing a word and negating each triple inverts both products and preserves probability. Hence $\bar B,E$ have the same distribution, with common mean $m$. The term with $\bar C\bar D$ in the first line has zero expectation. For the remainder use $\bar C C=\bar B B=1$ to obtain

$$
\mathbb E_{a,c}\operatorname{Re}[(1-EB)A]
=(1-|m|^2)\mathbb E_{a,c}\operatorname{Re}A\ge0 .
$$

The event $a=c=1$ has positive mass. For a six-step segment with hat product one, three inverse pairs give right product one while six repeats give minus one since $v_b$ has angle $\pi/6$. Thus $|m| < 1$ there and $\operatorname{Re}A\ge1/2$ always. The first average is strictly positive.

**Positivity of the second line.** The term with $D$ vanishes because $E,B$ have equal real means. The remainder is the conditional covariance of $\operatorname{Re}(CBA)$ with $\operatorname{Re}B$. Average over $c$ under the return constraint on $C,D$. These two segments are independent of the other three, and the quaternion mean of $C$ is real with $h\ge1/2$ denoting its value. Indeed conjugating all triples by $i$ or $j$ preserves their law and the return, killing each imaginary coordinate in the mean.

A two-step segment satisfies

$$
\begin{aligned}
x_a&=\operatorname{Re}A=(2+\operatorname{Re}a)/3,\\
\mathbb E[A\mid\widehat A=a]&=\frac{x_a}{1+\operatorname{Re}a}(1+a).
\end{aligned}
$$

Indeed for successive triples $b,b'$ the two real parts are $(9-b'\cdot b)/12$ and $(1-b'\cdot b)/4$. Using $u_b=v_b^2$ and cyclic invariance of the real part gives $\operatorname{Re}(A\bar a)=\operatorname{Re}A$. Also

$$
a=(1-b'\cdot b+b'+b+b'\times b)/4 .
$$

Opposite or identical triples give $1$ or $u_b^2$. With one mismatch the cross product has entries $\pm2$ on the two matching coordinates, agreeing in sign with the sum on one and opposing it on the other by orthogonality. With two mismatches the cross product has entries $\pm2$ there and zero elsewhere. Thus $a$ can only be one, a signed imaginary coordinate unit or a unit with coordinates $\pm1/2$. Minus one is excluded. For $a\ne1$ a nontrivial cube rotation about its imaginary axis preserves the conditional law, so the mean lies in the real span of $1,a$. Both real projections are $x_a$, giving the stated formula. For $a=1$ the steps cancel.

Given $\widehat B=\bar a$, put $s=\operatorname{Re}B$ and $r=\operatorname{Re}(Ba)$. They are equidistributed. To see this, start at one with a minimum word of general hat product $U_0$ and right product $R_0$. Its right sequence uniquely determines the left sequence, the endpoint is $\bar U_0$ and the left product is $\bar U_0R_0$. Conjugating all states exchanges the triples on the two sides and bijects these words onto minimum words of hat product $\bar U_0$. Reversing the resulting word with inverse addresses restores hat product $U_0$ and gives right product $\bar R_0 U_0$. The bijection preserves uniform mass on right sequences. Thus $\operatorname{Re}R_0$ and $\operatorname{Re}(\bar U_0R_0)$ have the same distribution. Take $U_0=\bar a$.

Given $a,B$ and the return for $C,D$, averaging $\operatorname{Re}(CBA)$ over $C,A$ gives $h x_a(s+r)/(1+\operatorname{Re}a)$. The conditional law of $s$ is independent of $c$, so averaging the covariance over $c$ gives

$$
\frac{h x_a}{1+\operatorname{Re}a}\operatorname{Cov}(s+r,s)
=\frac{h x_a}{2(1+\operatorname{Re}a)}\operatorname{Var}(s+r)\ge0 .
$$

At $a=1$ we have $s=r$ and the two six-step products above make the variance strictly positive. Thus both pole coefficients are strictly positive. Each rational function has at most finitely many zeros in $(0,1)$. Choose a common nonzero point. Convergence gives an actual full-support prior with both moments nonzero at this gain. This does not determine their signs on the probability interval.

**7. Open dense sets and fixing matter first.** Suppose full-support priors converge in $\ell^1$ to a full-support prior. The scaled arrays are uniformly tight since the two marginal tails bound the mass outside a finite rectangle, which we can enlarge to cover the finitely many initial exceptions. Every subsequence admits a coordinatewise convergent subsequence by diagonal extraction. Tightness gives $\ell^1$ convergence and the limit has the prescribed margins. After dividing the entries by $s^{z_\ell}$, all two by two minors still vanish in the limit. Minors through a positive pivot factor the quotient into row and column factors, both strictly positive by the margins. Uniqueness identifies the limit, so the entire sequence converges. Marked edge masses, row sums and kernels converge for each fixed state and mark. Marked cylinder masses converge pointwise and hence in total variation, since finite subsets carry mass arbitrarily close to one under the countable limiting probability. Both moments are continuous.

From any given prior to the witness of step 6, interpolate the column factors

$$
B_i(\theta)=(1-\theta)B_i^{(0)}+\theta B_i^{(1)},\qquad 0\le\theta\le1 .
$$

Normalize each row to $r_s$ and take column sums to obtain a full-support prior. Entrywise continuity with total mass one again gives $\ell^1$ continuity up to both endpoints. Near an interior $\theta_0$ allow complex $\theta$ and write $\eta=|\theta-\theta_0|/\min(\theta_0,1-\theta_0)$. Each factor and each sum $\sum_i B_i(\theta)s^{z_i}$ is finite and affine. Positivity at the endpoints bounds its relative change by $\eta$. For $\eta < 1$ the relative change of a scaled entry, of $E_i$ and of its row sum is thus at most $2\eta/(1-\eta)$, using positivity at the center for the sum. For $\eta\le1/10$ the denominators stay nonzero and each kernel ratio to its central value has modulus at most two. The holomorphic extension of a marked cylinder mass is bounded by $2^{23}$ times its central mass, giving locally uniform summation for bounded word functions. Thus $D_*\Xi$ is real analytic in the interior and nonzero near the witness endpoint by continuity. Zeros cannot accumulate in the interior. Simultaneous nonzero points therefore lie arbitrarily close to the given prior. This proves openness and density both for simultaneous nonvanishing and for $D_*$ alone.

For each prior where both moments are nonzero, the cross coefficient of step 5 makes $H_1^{\mathcal R}$ a nonzero real polynomial in real and imaginary Yukawa coordinates for each exceptional order and each probe. Their finite product is nonzero and its zero set has empty interior by successive one-variable polynomial uniqueness.

To fix matter first, start with the formula in step 5 for every exceptional order and probe and take the limit of step 6 coefficientwise in the Yukawa variables. The resulting polynomials have coefficients rational in $\lambda$. Both limiting flows are independent of $\kappa$. Multiplication by $(1-\lambda a_*)^{21}$ allows evaluation at $\lambda_*$ since each expectation has pole order at most $21$ and one factor of each product of expectations is constant ($E_P X$ or $E_P V$). Each evaluated polynomial is nonzero by the cross coefficient and the strictly positive pole coefficient of $\Xi$. Exclude the zero set of their product. For the remaining Yukawa data the limits of all exceptional eighth coefficients are nonzero rational functions. In $(0,1)$ avoid their zeros and those of both moments simultaneously. At each gain use convergence to obtain an actual witness, then apply the interpolation above to the product of the two moments and these eighth coefficients. This gives the required open dense set. The algebraic exception can be independent of gain while the set of priors may depend on it.

**No uniform positive margin.** Fix an occurrence $l$ and compare with the path starting at $\mu$ and using $K_l$ throughout. Share the start with the persistent law and share the entire path when the posterior draw gives $l$. This costs at most $1-p_l$ in total variation. Replace the diagnostic rows by $K_l$ from last step to first. Each unchanged prefix is stationary, and the $\mu$-mean of the row distance is at most $\sum_q\mu(q)(1-\Pi(q,l)/\mu(q))=1-p_l$. The two unmarked laws are therefore at distance at most $23(1-p_l)$. Full-support priors allow $p_l\to1$, bringing the tuple masses together. By the uniform bounds and real trace lower bound in step 3, every fixed coefficient difference tends to zero, as do the response differences uniformly on compact real intervals.

**8. Finite tests for cancellation.** In this step use $A=\sum_\xi\omega_{\mathbb P}(\xi)Z_M(\xi)$ and $B=\sum_\xi\omega_{\mathbb P_0}(\xi)Z_M(\xi)$. Evaluate the first line and its derivatives at zero amplitudes and use the four sign settings in the second. Define

$$
\begin{aligned}
N_T={}&(A A_{xy}-A_x A_y)B^2\\
 &-(B B_{xy}-B_x B_y)A^2,\\
N_S={}&A_{++}A_{--}B_{+-}B_{-+}\\
 &-B_{++}B_{--}A_{+-}A_{-+}.
\end{aligned}
$$

For every real $\beta$ each response difference has the sign of its numerator, including equality. The first difference is $N_T/(A^2B^2)$. The second is the log of the ratio of the two positive products times $1/4$. At $\beta=0$ the traces are one, so the first nonzero numerator coefficient gives the first coefficient of the difference with multiplier one or $1/4$, respectively. The products are of scalar averages. Differentiation also displays the feedback directly. The derivative of a normalized weight $\omega_P Z_M/\mathfrak Z_{P,M}$ is that weight times the centered derivative of $\log Z_M$. Thus the mixed derivative at zero amplitudes is the weighted mean of the fixed-background mixed log derivative plus the weighted covariance of its two first derivatives.

**One count or exact evolution.** Put $d=2^{192}$, $s_M=26M$ for finite counts and $s_\infty=1$. Each numerator vanishes identically if and only if all coefficients in the following range vanish

$$
0,\ldots,3J_M-1,\qquad J_M=(5 b_* d^{s_M})^4 .
$$

By step 3 and the numerator formulas these are polynomial conditions on the two exact mass vectors and real matter coordinates with fixed link constants.

Indeed at zero amplitudes or the four sign settings, each entry of the exponential of a Hermitian gate generator is a sum of exponentials with frequencies among its at most $d$ real eigenvalues. Amplitude derivatives of total order $j\le2$ allow polynomial factors in $\beta$ of degree at most $j$. Differentiate $U'=GU$, $U(0)=I$ in the amplitudes. Since $G$ is affine in them, positive-order derivatives have zero initial data and forcing terms given by constant matrices times lower derivatives. In an eigenbasis the integral from zero to $\beta$ has kernel $e^{\lambda(\beta-s)}$. Acting on $s^k e^{\eta s}$ it raises the degree by one if $\lambda=\eta$. Otherwise integration by parts gives degrees at most $k$, using only frequencies $\lambda,\eta$. This includes repeated eigenvalues.

Each slice has $2(7+6)$ gates. After multiplication and tracing, pooling all tuples and five settings gives at most $5b_*d^{s_M}$ summed frequencies for the individual traces. Each product has four scalar factors with at most two derivatives in total. Thus a numerator uses at most $J_M$ frequencies with degrees at most two. The product of $(\partial_\beta-\lambda)^3$ over distinct frequencies annihilates it. Differentiating this monic constant-coefficient equation determines all higher derivatives from the initial ones. Entirety proves the test.

**All counts.** Fix one order and one numerator $N$. It vanishes identically at every count if and only if the preceding tests pass for

$$
1\le M\le L,\qquad L=3(5b_*d)^4 .
$$

Fix a real step $\delta$ and consider the sequence $N(M\delta,M)$. At real probe settings $T(\delta)$ is positive definite. Entries of its powers are spanned by $\lambda^M$ for positive eigenvalues. Amplitude derivatives of total order $j\le2$ also allow polynomials in $M$ of degree at most $j$. Differentiate $U_{M+1}=T U_M$, $U_0=I$. In an eigenbasis the forcing involves only lower derivatives, hence combinations of $M^k\eta^M$ with $k\le j-1$. For homogeneous multiplier $\lambda$ seek a particular solution $\eta^M p(M)$. If $\eta\ne\lambda$ the operator $\eta p(M+1)-\lambda p(M)$ is triangular with nonzero diagonal on polynomials through degree $k$. At equality $\lambda>0$ and the forward difference maps degree at most $k+1$ onto degree at most $k$ by the leading coefficients. Add a homogeneous solution for the initial value.

Four-factor products have at most $(5b_*d)^4$ bases, each a product of four eigenvalues, with degrees at most two. Multiplying the forward shift factors $(\mathrm{shift}-\lambda)^3$ for these bases annihilates the sequence. Vanishing of the first $L$ values forces all later ones to vanish. This holds for every real $\delta$, and at fixed $M$ the variable $\beta=M\delta$ ranges over the real line. Exact evolution follows by the limit in step 3. Necessity is immediate.

If any test fails, let $r$ be the least nonzero degree found among the first $L$ counts. For steps $\delta$ near zero retain multiplicities among the pooled $5b_*d$ eigenvalues. Taking every ordered quadruple with repetition gives a monic recurrence of order $L$. Its coefficients are analytic in $\delta$ even at eigenvalue crossings. They are symmetric polynomials of the pooled eigenvalues, hence polynomials of the coefficients of the product of the characteristic polynomials, obtained from analytic matrix entries. For this last algebraic fact eliminate the lexicographically largest monomial in each homogeneous part. For its decreasing exponent list $a_i$, raise the $i$th elementary symmetric polynomial to the power $a_i-a_{i+1}$ with terminal zero. The product has the same leading monomial. Subtracting suitable multiples terminates in fixed degree. Thus if the first $L$ terms vanish in $\delta$ below degree $r$, the recurrence propagates this to every $M$, equivalently in $\beta$.

Each fixed numerator coefficient is polynomial in $v$ with constant term the exact coefficient. Palindromic inversion makes $\log T(\delta)$ odd near zero. Writing its coefficients as $C_{2j+1}$ gives

$$
\begin{aligned}
T(\beta/M)^M
 &=\exp\left(\sum_{j\ge0} C_{2j+1}\beta^{2j+1}v^j\right),\\
C_1&=-\mathcal H_m .
\end{aligned}
$$

For bounded amplitudes $T-I$ is uniformly small at small steps and the matrix log series converges. Absolute convergence also defines an analytic extension near $(\beta,v)=(0,0)$. Only finitely many terms enter each degree, and products and probe extraction preserve these properties. The degree-$r$ polynomial is nonzero and has only finitely many roots. All other counts start at degree $r$. Apply the individual test separately at counts corresponding to roots, possibly including $v=0$.

**9. A common interval of strict separation.** For a leading term $c\beta^j$ it suffices that the tail bound of step 3 from the next possible degree be strictly smaller than $|c|\beta^j$. Except for one slice with the vertical matching first, the table gives $d_M\ge1/128$ since $(1-2^{-4})/120=1/128$. For $D_*\ne0$ the following conditions then guarantee sign $-\operatorname{sgn}D_*$ at these orders and counts

$$
0 < \beta\le R/2,\qquad
4\log(2)\,\beta^2 < R^8 |t|^4 m_1\rho^2 |D_*|/128 .
$$

If $H_1^{\mathcal R}\ne0$ in an exceptional case, also require $4\log(2)\,\beta < R^9|H_1^{\mathcal R}|$. Take a common range over the finitely many exceptional orders and probes. Equality of the tail bound alone is inconclusive. More generally, if the degree-$r$ polynomial is nonzero at $v=0$, convergence and finiteness of the remaining counts bound its modulus away from zero at the nonexceptional counts. By the leading coefficient relation between numerator and difference, the same tail bound yields a common interval. Check the finitely many exceptions separately.

**If the order rises at exact evolution, how can we exclude positive roots tending to zero?** First exclude an identically vanishing numerator for any required order, probe and count, including exact evolution. Any such identity precludes a common strict interval. For each order and probe with a rise use the extension in step 8 to form $g(\beta,v)=N(\beta,v)/\beta^r$. Each coefficient polynomial below degree $r$ vanishes at infinitely many points and hence identically, so the quotient is analytic. Suppose $g(\beta,0)$ vanishes to order $k>0$ at zero. Take a small circle enclosing just this zero with none on the boundary. Compactness keeps the boundary free of zeros for $v$ near zero. Put

$$
s_j(v)=\frac{1}{2\pi i}\oint\beta^j
       \frac{\partial_\beta g(\beta,v)}{g(\beta,v)}\,d\beta,
\qquad j\ge0 .
$$

The integrals with positive orientation are analytic. The logarithmic derivative has residue equal to the multiplicity at each root. Thus these are power sums of the enclosed roots counted with multiplicity. The continuous integer $s_0$ remains $k$. Repeating the argument with arbitrarily small circles shows that all roots tend to zero. For sufficiently small positive $v$ none equals zero since $g(0,v)$ is a nonzero polynomial. For $a=0,1$ take the size-$k$ matrices $H_a=(s_{i+j+a})_{0\le i,j<k}$, real symmetric by conjugation. With signature defined as positive minus negative inertia, the necessary and sufficient condition for a common strict interval is that in every such case, for all sufficiently small positive $v$,

$$
\operatorname{signature}H_0+\operatorname{signature}H_1=0 .
$$

Indeed, on real polynomials $p$ of degree below $k$ the two forms are $\sum_z m_z z^a p(z)^2$ over distinct roots $z$ of multiplicities $m_z$. Interpolate values respecting conjugation at the distinct roots by a polynomial of degree below their number. Conjugating its coefficients preserves all prescribed values, so uniqueness makes the coefficients real. A nonreal conjugate pair gives $2m_z\operatorname{Re}(z^a w^2)$ on a complex coordinate $w$, with one sign of each kind by rotation. Each real root gives one direction of the sign of its weight and the kernel of evaluation contributes zeros. Thus the signatures sum to twice the number of distinct positive roots.

As $v\downarrow0$, for each matrix choose the largest order of an analytic minor that is not identically zero. Its leading term keeps it nonzero for sufficiently small positive $v$, and larger minors vanish identically. If all vanish the rank is zero. Thus rank is constant and continuity of eigenvalues gives constant inertia. If the sum is positive, positive roots approach zero along $v=M^{-2}$, ruling out a common interval. If the sum is zero, sufficiently large counts have no positive root inside the circle. The finitely many remaining counts and exact evolution have their own strict intervals, whose intersection suffices. This criterion concerns analytic functions. Pointwise separation alone does not settle it.
:::

## H.8.3 Equality and the common action {#sec-ou-apph-annealed-scope}

Both responses vanish at $\beta=0$. With either marked column missing, $\rho=0$ or $m_1=0$, at least one amplitude disappears. Normalized alignment is undefined at zero radius. At $t=0$ site traces are deterministic after framing and the log adds across sites even after averaging. If $C_*=0$ all generators vanish. With just one effective tilt $z$ (including the zero-gain extension), factorization and uniqueness give $T_{s\ell}=r_s p_\ell$ and $w(s)$ proportional to $F(s)s^{-z}$. Every row equals the diagnostic row and all orders agree. None of these degeneracies gives an identity example in the strict domain. A parity insertion would give zero trace at $\beta=0$ by equal even and odd dimensions and invalidate the log argument. A pure-link scalar energy has zero mixed derivative at fixed background but could change the weights inside the average.

For the full-support priors of this section, whether $D_*$ can vanish in the strict domain or can take both signs remains open. At $D_*=0$, or for one slice with the vertical matching first even when $D_*\ne0$, the next condition uses the full eighth coefficient. It remains open whether admissible masses and matter data can meet the identity conditions for either probe at a specified count or at every count. Openness and density put no probability distribution on priors or couplings.

With [equal weights on zero occurrences](appendix-h-native-zero-counting-limit.md#thm-ou-apph-native-zero-counting-limit) the law is recalibrated at each cutoff. Every fixed finite set of labels loses all its mass, so the open dense sets in step 7 do not determine the sign for this family. Write $\lambda=\lim T\kappa_T$, use $D(\lambda)$ for the corresponding $\delta E Y$ and let $\mathcal H$ denote the $24$ Hurwitz units. The [joint calculation of the two signed returns](appendix-h-native-counting-annealed-law.md#thm-ou-apph-native-counting-annealed-law) gives $D(\infty)<-\mu(\mathcal H)/25000$ and $D(\lambda)<-\mu(\mathcal H)/50000$ for $10^9\le\lambda<\infty$. The latter bound also holds at nonempty cutoffs with $T\kappa_T\ge10^9$ satisfying the [counting error bound in §6](appendix-h-native-counting-annealed-law.md#ou-counting-annealed-sign). Thus both differences have strictly positive sixth coefficients wherever $d_M\ne0$ in these regimes. At most finitely many finite positive products can be zeros of $D$. Whether any exist remains open. One vertical-first slice still requires the [full eighth coefficient](appendix-h-native-counting-annealed-law.md#ou-counting-annealed-trace). Nonvanishing of $\Xi$ for this family remains unresolved.

[Chapter 15](ch15-unified-verdict-and-open-roadmap.md) requires the common action to determine the joint weights. This written argument concerns instruction epochs, the first tree bond and the positive thermal trace in a finite box. Lattice incidence, blocking, weak embedding, radius, occurrence prior, gain, energy and time calibration, vacuum and independent four-dimensional dynamics remain model inputs. Identification of this thermal functional with the oscillatory sum over geometries and fields under the [master connection and stiffness postulate](https://github.com/the-omega-institute/trureturing-books/blob/13d502ecd799698cb051e864f6b054642b21760d/books/quantum-geometry/en/ch39-s11-af-gut-arc-field-grand-unification.md#L9-L51) remains open.

The four questions still have $4/4$ model witnesses and $0/4$ first-principles derivations. A common action without post-hoc fitting must determine gauge and heavy-threshold matching, the absolute scale, the Higgs mass and the electroweak hierarchy. It must select exactly three chiral generations and give a strictly local, gauge-invariant, doubler-free interacting four-dimensional measure. At the same vacuum transferable flavor dynamics must determine heavy-sector feedback, lepton and neutrino mixing and the ultraviolet dimension-six coefficients protecting the proton. The Lorentzian limit must yield massless spin two and Newton normalization, and derive a small positive cosmological constant noncircularly with the electroweak potential and cutoff dependence under control.
