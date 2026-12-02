# A Uniform Negative Reflection Certificate on a Fixed Native Orbit

The [short-lag affine proof for ordinary elapsed-time reflection](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-holding-reflection-detail) already gives a negative two-time pairing for every specified stationary component mixture. The [registered-body argument](appendix-h-native-reflection-and-elapsed-time.md#ou-native-registered-body-reflection-detail) extends existence to polynomials in body coordinates, with times, coefficients, and degree allowed to depend on the preparation. Here we fix the same finite test on one known complete finite orbit before choosing the gain and weights. Select one distinguishable state, schedule four readings using the shortest holding time, and calibrate the coefficient using the longest holding time. This gives a strictly positive negative margin computable from the geometry.

The following is `ARGUED` written mathematics within the existing `MODEL`. The proved frozen classical RH declaration in [@thm-ou-ch03-imported-rh] supplies the critical-line identity of the actual zeros. We reuse the affine proof, arbitrary-mixture existence result, and Hurwitz witness cited above. The additional results are uniform constants on the fixed orbit, exact finite interpolation, and consequences for errors, statistics, and correspondence maps. Finally, we construct a positive companion retaining the complete original addressed event law and recover the specified original time law exactly, explaining why this record correspondence still fails the full future-algebra intertwining requirement. Physical preparation, instrument calibration, data, and independent experimental repetitions are not supplied.

## The known orbit and the specified stationary preparation {#ou-native-uniform-preparation}

Fix a complete native projective orbit $O$, and write $d=|O|$. It is the ray image of a complete signed bilateral Hurwitz orbit: $q$ and $-q$ are identified, with no further ray identifications. Knowing the orbit means knowing all its states, literal address images, and legal overlaps, rather than having observed a finite path segment. For unit representatives $q$, the original literal addresses are

$$
g_bq=L_\alpha q\overline{R_\beta},\qquad
L_\alpha=\frac{1+\alpha_1i+\alpha_2j+\alpha_3k}{2},\qquad
R_\beta=\frac{1+\beta_1i+\beta_2j+\beta_3k}{2},
\quad \alpha_j,\beta_j\in\{-1,1\}.
$$

All 64 addresses and their multiplicities remain present. Legality is still the signed condition
$0<u_b(q)=q\cdot g_bq<1$, and the actual holding duration of each instruction is still
$\tau_b(q)=-\log u_b(q)$. Changing the signs of the input and its image together leaves $u_b$ unchanged. Taking an absolute value cannot turn a negative overlap into a legal edge. Every legal address changes the complete ray, since otherwise the overlap would be $1$ or $-1$.

Inverse addresses preserve overlaps and multiplicities, and group conjugation permutes all literal addresses. Thus the address-erased epoch kernel is symmetric, and the complete legal-duration histogram is constant on the orbit. Let $T_O$ be the nonempty finite set of legal durations, and let $n_O(v)$ be the address multiplicity of duration $v$ at each source. Put

$$
\delta=\min T_O>0,\qquad L=\max T_O<\infty.
$$

Both numbers come from the finite geometry with the actual signed guard. The parameter family includes every finite gain $\kappa>0$ and every assignment of finite, strictly positive values to the original overlap weight function $w(u)$ at the attained legal overlaps. Equal overlaps still share a weight; these are not arbitrary weights assigned separately to addresses. For effective mark $z=\kappa\lambda$, the original conditional kernel and duration law are

$$
\begin{aligned}
D_O(z)&=\sum_{v\in T_O}n_O(v)w(e^{-v})e^{-zv},\\
K_z(q,b)&=\frac{w(u_b(q))e^{-z\tau_b(q)}}{D_O(z)}
\quad(b\text{ legal}),\\
f_z(v)&=\frac{n_O(v)w(e^{-v})e^{-zv}}{D_O(z)},\qquad
m_z=\sum_{v\in T_O}v f_z(v).
\end{aligned}
$$

The denominator is finite and strictly positive. Each row's numerators sum to $D_O(z)$, so every row is normalized, and $\delta\le m_z\le L$. Paths use this conditional kernel at every step with the same mark and the original conditional composition law. The duration floor $\delta$ permits only finitely many instructions in a bounded time interval, so the two-sided raw clock and source-holding path are defined at every real time.

The full [signed Poisson prior](ch03-s04-poisson-preparations-and-clock-readouts.md) retains its original center $u_0\in\mathbb R$, width $a_0>0$, and every zero occurrence and multiplicity. Aggregate the positive and negative ordinates by absolute value only for notation: if $\lambda>0$ has multiplicity $m_\lambda$, then

$$
p_\lambda=\frac{a_0m_\lambda}{Z_{a_0}(u_0)}
\left(\frac1{a_0^2+(u_0-\lambda)^2}
+\frac1{a_0^2+(u_0+\lambda)^2}\right),\qquad
\sum_\lambda p_\lambda=1.
$$

Here $Z_{a_0}(u_0)$ is the normalizer of that full prior. Each record draws one mark from the original signed prior with multiplicities and keeps it throughout; $z$ uses its absolute ordinate. There is no truncation, refresh, or stepwise multiplication of a prior-averaged kernel.

Specify the member on this orbit of the [existing component-normalized preparation](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations):

$$
P_O^{\mathrm{comp}}=\sum_\lambda p_\lambda P_{O,\lambda},\qquad
P_{O,\lambda}(G)=\frac1{m_{\kappa\lambda}}
\mathbb E_{Q_{O,\lambda}}\int_0^{\tau_0}G(\Phi_r\omega)\,dr.
$$

Here $Q_{O,\lambda}$ is the two-sided stationary epoch law with uniform source rays and the original kernel, and $\Phi_r$ shifts the raw-clock phase. For the constant function one, the expected integral is $\mathbb E_Q\tau_0=m_{\kappa\lambda}$, so $P_{O,\lambda}$ and its full probability mixture are normalized. Read the source ray $X(t)$ throughout each half-open holding interval and change source immediately at the epoch. Equivalently, conditional on the mark, length-bias the current outgoing edge by its actual duration and choose a uniform phase in that interval. Every source has the same mean duration $m_{\kappa\lambda}$, so the time-cut source law remains $1/d$. The time-cut mark law is exactly $p_\lambda$.

The phase integral is stationary. Translating by $h\ge0$ changes it by an integral of length $h$ beyond the right endpoint minus one of length $h$ at the left endpoint. Beyond the current edge, an epoch shift and stationarity of $Q_{O,\lambda}$ make their expectations equal. Invertibility of the phase flow then gives all real translations. This is a different preparation from an age-zero epoch start or the global length bias of a specified epoch Palm law. Selecting this known-orbit member is part of the experimental definition. It does not claim to extract an orbit by conditioning an unknown population after observation, or to treat a Haar-null orbit as an ordinary conditioning event.

## Four readings and a uniform negative margin {#ou-native-uniform-certificate}

For any future window $(0,T)$, fix a ray $x_*\in O$ in advance, let $h(x)=\mathbf1_{\{x_*\}}(x)$, and set

$$
\begin{aligned}
a&=\min(\delta/8,T/4),& s&=a,&t&=2a,\\
c&=\frac{L-3a}{L-4a},&
v&=c-1=\frac{a}{L-4a},&
\Gamma&=\frac{a^2}{dL(L-4a)}>0.
\end{aligned}
$$

Then $0<s<t<T$, all reflection lags $2a,3a,4a$ are less than $\delta$, and $1<c\le5/4$. Ordinary time reflection is $\Theta X(t)=X((-t)-)$. A deterministic time has zero probability of being an epoch, so cylinder readings can also be written as $X(-t)$. No geometric past-future map $F$ or spatial twist is inserted. The future observable

$$
\mathcal F(X)=h(X_a)-c h(X_{2a})
$$

has the same uniform certificate throughout the family:

$$
Q(\mathcal F):=\mathbb E_{P_O^{\mathrm{comp}}}
[\mathcal F(\Theta X)\mathcal F(X)]\le-\Gamma<0.
$$

Times, coefficient, and margin depend only on the known orbit geometry and requested window $T$, independently of the gain, attained positive weights, or spectral moments. Read at $-2a,-a,a,2a$. Stationarity also allows the whole record to be shifted to $0,a,3a,4a$, with score

$$
Z=[h(X_a)-c h(X_0)]\,[h(X_{3a})-c h(X_{4a})],\qquad
\mathbb E Z=Q(\mathcal F).
$$

**Proof.** First fix the mark. Both epoch endpoint marginals are uniform, and a legal edge has no complete-ray self-loop. Hence

$$
\mathbb E_{Q_{O,\lambda}}(h(x_1)-h(x_0))^2
=\Pr(x_1=x_*)+\Pr(x_0=x_*)=\frac2d.
$$

For $0\le r<\delta$, an interval of length $r$ crosses at most one raw jump. In the stationary phase integral, precisely the terminal phase interval of length $r$ on each current edge crosses that edge. Thus

$$
\mathbb E_{P_{O,\lambda}}(h(X_r)-h(X_0))^2
=\frac{2r}{d m_{\kappa\lambda}}.
$$

By stationarity, both squared terms have expectation $1/d$. Expanding the square gives this specialization of the existing short-lag affine identity:

$$
R_\lambda(r)=\mathbb E[h(X_0)h(X_r)]
=\frac1d\left(1-\frac r{m_{\kappa\lambda}}\right).
$$

Sum over the full prior and put

$$
\beta=\sum_\lambda\frac{p_\lambda}{m_{\kappa\lambda}},\qquad
\frac1L\le\beta\le\frac1\delta,\qquad
R(r)=\frac{1-\beta r}{d}\quad(0\le r<\delta).
$$

The sum is controlled by $1/m_{\kappa\lambda}\le1/\delta$ and requires no spectral moment. Also, $\beta$ is the raw-epoch intensity of this preparation: each component has expected epoch count per unit time $1/m_{\kappa\lambda}$, by the phase integral or one-count-per-edge normalization. Consequently any deterministic interval of length $r$ has expected epoch count $\beta r$.

Stationarity alone now gives

$$
\begin{aligned}
Q(\mathcal F)&=R(2a)-2cR(3a)+c^2R(4a)\\
&=\frac{v^2-2\beta av(1+2v)}d.
\end{aligned}
$$

Since $av(1+2v)>0$, use $\beta\ge1/L$ and write $\epsilon=a/L\le1/8$. Then

$$
Q(\mathcal F)\le\frac{(1-4\epsilon)v^2-2\epsilon v}{d}
=-\frac{\epsilon^2}{d(1-4\epsilon)}=-\Gamma.
$$

This derives a prespecified uniform witness from the existing affine argument. Neither reversibility of the source-holding process nor its Markov property after hiding the mark was assumed.

**Equality and sharpness.** Equality holds exactly when $\beta=1/L$. Every positive-mass mark in the full prior and every duration layer has positive weight, so this is equivalent to all legal durations equaling $L$, or $\delta=L$. Otherwise every finite parameter member has pairing strictly below $-\Gamma$. For fixed $a$ and first coefficient one, completing the square above shows that $v=a/(L-4a)$ uniquely minimizes the worst upper bound among these two-time quadratic expressions using only $\beta\ge1/L$. This makes no optimality claim across all observables or sampling designs.

Let the weight on the longest-duration layer tend to infinity while fixing the other layer weights positive. For each finite mark, $m_{\kappa\lambda}\to L$. Dominated convergence, using $1/m\le1/\delta$ and the full probability prior, gives $\beta\to1/L$. Every approximating member still has finite positive weights and all addresses. Thus $-\Gamma$ is the exact supremum for this fixed witness over the parameter family, though it is not attained on an orbit with unequal durations. This sharpness limit does not define a replacement process.

On the Hurwitz ray orbit, $d=12$ and $\delta=L=\ell=\log2$. If $T\ge\ell/2$, then $a=\ell/8$, $c=5/4$, and $\Gamma=1/384$. Therefore
$Q(4\mathcal F)=16Q(\mathcal F)=-1/24$, recovering the existing $4,-5$ witness exactly. This exceptional path law is reversible and still has a negative OS pairing. Reversal invariance and OS positivity are different conditions.

**Boundaries.** The fixed finite orbit and $T>0$ make the margin strictly positive. Along varying orbits with $\delta\downarrow0$ or $L\uparrow\infty$, or as $T\downarrow0$, the margin can vanish. There is no uniform resolution claim across orbits or arbitrary orbit mixtures. At $s=t$, the original affine reflection determinant is zero. An orbit-constant reading likewise has zero edge energy, and its invariant algebra has $Q=\mathbb E|\mathcal F|^2$. Here the singleton has energy $2/d>0$ on the connected, nontrivial complete orbit. The formulas persist as finite gains approach zero and extend to $\kappa=0$. Zero weights that remove edges, infinite parameters, or limits changing the guard require a separately specified process and cannot automatically be identified with a finite parameter member. Every time uses the original $-\log u$ units; changing a physical clock scale also requires rescaling the sampling times and error budget.

## A finite coordinate polynomial on the lawful registered body {#ou-native-uniform-body-polynomial}

Complete-ray labels and actual-body readings have different observation contracts. Use the [already defined full-imaginary-space registration](appendix-a-actual-body-transport.md#ou-revolved-projective-reflection)
$\rho:\mathbb{RP}^3\to K\subset\mathbb R^4$, with ambient coordinates $(U,W_1,W_2,W_3)$. For an ordinary ray choose a unit representative $q=q_0+b$, $q_0>0$, $r=\|b\|>0$. Then

$$
U=\frac{1+r-q_0}{2},\qquad
W=\frac{q_0+r-1}{2}\frac b r.
$$

The scalar ray is the past tip, and the entire pure-imaginary projective plane registers to the future tip $C$. Every fiber except $C$ is a singleton. This pointwise reading is defined at every native state. It does not require addresses to descend to deterministic body gates or require $Y=\rho(X)$ to be Markov.

To realize the same singleton on the body, choose a non-pure-imaginary $x_*$ from $O$ in advance. For example, maximize $q_0^2$ among unit representatives, with a fixed choice in a finite tie. Such a ray exists: the complete orbit allows left multiplication by coordinate units, which can move any nonzero coordinate into the scalar position. The existing strict-acute reachability result puts that endpoint in the complete legal orbit. Thus $y_*=\rho(x_*)\ne C$, with a singleton fiber. For a different registration, the exact requirements are that $\rho$ be defined on all of $O$ and that
$\rho^{-1}(y_*)\cap O=\{x_*\}$. A fiber merging two orbit states cannot recover this singleton from body coordinates.

The known finite body support is $B=\rho(O)$, listing distinct points only. Put $M=|B|$ and $n=M-1\ge1$. Each source ray has mass $1/d$, so the time-cut mass of a body point $y$ is exactly $|\rho^{-1}(y)\cap O|/d$; tip multiplicities are retained. Define the real polynomial in ambient coordinates

$$
p(y)=\prod_{b\in B\setminus\{y_*\}}
\frac{(y_*-b)\cdot(y-b)}{\|y_*-b\|^2}.
$$

Every denominator is a known positive geometric number. Each factor is one at $y_*$ and zero at its corresponding $b$. Thus $p(y_*)=1$, it vanishes at every other support point, and

$$
p(\rho(x))=h(x)\quad(x\in O),\qquad \deg p\le M-1.
$$

Each linear factor is nonconstant, and the product of its highest-degree parts is nonzero. Hence this product actually has degree $M-1$, without claiming that this is the minimum interpolation degree. Replacing $\mathcal F$ by $p(Y_a)-c p(Y_{2a})$ gives identical scores on every record and preserves the same $\Gamma$. The polynomial can take other values off the support; it is not claimed to be an indicator throughout $K$. This is an explicit finite product, rather than an unevaluated positive minimum over parameters or a density approximation of unknown degree.

**Effective coordinate accuracy.** Write $d_b=\|y_*-b\|$ and $D=\operatorname{diam}B$. Suppose the Euclidean coordinate error satisfies $\|\widetilde y-y\|_2\le\zeta$. On the segment from a true support point to the reading, each affine factor has absolute value at most $(D+\zeta)/d_b$ and gradient norm $1/d_b$. The product rule gives

$$
L_p(\zeta)=\frac{n(D+\zeta)^{n-1}}{\prod_{b\ne y_*}d_b},\qquad
|p(\widetilde y)-p(y)|\le L_p(\zeta)\zeta.
$$

Including numerical evaluation error $e_{\rm num}$, the scalar reading clipped to $[0,1]$ has error relative to the ideal $h$ at most
$e=\min\{1,L_p(\zeta)\zeta+e_{\rm num}\}$. Clipping is bounded estimator processing; it changes neither the ideal polynomial nor the probability or dynamics. Closely spaced support points can make this explicit requirement expensive. Finite degree does not supply achievable instrument accuracy.

For discrete labels, complete rays can be measured through projector matrices $P_x=q_xq_x^{\mathsf T}$. Frobenius error strictly below
$\tfrac12\min_{x\ne x'}\|P_x-P_{x'}\|_{\rm F}$ guarantees correct nearest-label decoding: the true label is closer than every other label. For body labels, use half the minimum Euclidean separation of distinct points in $B$. All tip preimages still receive the same $C$ label. A single Hopf reading that fails to separate rays cannot supply the complete-ray contract. Correct labels or coordinate error bounds are additional measurement premises.

**The original selected spindle and tip loss.** The original transverse blind plane $V=\operatorname{span}(i,j)$ only admits rays in $E=\operatorname{span}(1,i,j)$. A complete native orbit is not closed in this domain: coordinate-unit left multiplication by a native word can move any nonzero coordinate into the missing $k$ position. More explicitly, the legal address
$A=(1+i+j+k)/2$, $B=(1+i+j-k)/2$ sends $i$ to $(1+i+j-k)/2$, with signed overlap $1/2$, already outside $E$. The existing classification also gives no globally compatible single letter among the 64 on that selected spindle. Restricting addresses, projecting back to $E$, or discarding records that leave the domain changes the contract. The full-imaginary-space registration must be used with its actual identity.

Even on this lawful larger body, $C$ loses pure-imaginary directions and can merge several raw instructions into one body holding interval. Our polynomial selects an uncollapsed fiber and is zero on every tip preimage. It recovers neither the lost directions nor hidden instructions, duration decompositions, or predictive states. Epoch counts in the error analysis always count raw instructions.

## Readout error, timing jitter, and whole records {#ou-native-uniform-acquisition}

Fix the orbit, preparation, labels or polynomial, $a,c$, error tolerances, and confidence level before collecting confirming records. The four nominal raw times are $-2a,-a,a,2a$. Ideal scalar readings are $h\in\{0,1\}$. At each actual read time, the clipped scalar must approximate that ideal value with absolute error at most $e$. These bounds refer to actual read times; timing error is accounted for separately.

Let every timestamp offset have absolute value at most $\eta<a/2$. Even when offsets depend on that record's path, the four timestamps keep their order and have total span at most $4a+2\eta<5a\le5\delta/8<\delta$. Thus the four clean, correctly labelled readings cross at most one raw jump. Their binary sequence is constant, changes once from zero to one, or changes once from one to zero. Let $V$ be the score formed from exact $h$ at these actual times. Substituting the possible jump positions gives

$$
V\in\{-v,0,v^2\},\qquad R_0=v+v^2.
$$

For example, a $0\to1$ jump between the first two times gives $1\cdot(1-c)=-v$. A constant-one record gives $(1-c)^2=v^2$, a central jump makes a factor zero, and the reversed changes give the same three possibilities. This narrower range requires correct singleton labels, timestamp order, and short span. It does not hold for arbitrary binary quadruples.

Let $Z$ be the ideal score at nominal times. If no raw epoch lies within distance $\eta$ of any nominal time, then $V=Z$. Stationary intensity $\beta\le1/\delta$ and a union bound give

$$
\Pr(V\ne Z)\le\min(1,8\eta/\delta),\qquad
|\mathbb E V-Q(\mathcal F)|\le B_t,
\quad B_t=R_0\min(1,8\eta/\delta).
$$

This bound allows adaptive offsets within a record. If each offset is fixed or independent of the path, condition on it and check only the one-sided interval between nominal and actual times. Their total length is at most $4\eta$, so $8$ can be replaced by $4$. A small time offset gives no pathwise Lipschitz bound for a jump reading. The bounds here concern probability and expectation under the stationary preparation. Discarding records near jumps would change that preparation.

With coefficient $c$ used exactly, scalar error at most $e$ changes either linear factor by at most $(1+c)e$. Factors formed from both clipped and ideal readings lie in $[-c,1]$. The product identity therefore gives the pathwise score bound

$$
|\widehat Z-V|\le E_r=2c(1+c)e.
$$

If the implemented coefficient also satisfies $|\widehat c-c|\le e_c$, first change the coefficient on the same clipped readings. This adds at most $2ce_c+e_c^2$; include it in $E_r$. The total expectation bias is consequently bounded by

$$
|\mathbb E\widehat Z-Q(\mathcal F)|\le B_{\rm err}:=E_r+B_t.
$$

These scalar errors may be arbitrarily correlated within and across records as long as the pathwise bounds hold. Guaranteed strictly negative observed expectation requires $B_{\rm err}<\Gamma$. No measured calibration meeting this inequality is supplied here.

## Confidence and comparison from independent complete preparations {#ou-native-uniform-confidence}

Assume $N$ independent complete preparations. Each record independently draws its stationary phase, original conditional path, and one full-prior mark according to $P_O^{\mathrm{comp}}$, keeping that mark throughout the record. Timestamp rules must be deterministic rules local to each record or use independent record-local randomness. The clean actual scores $V_j$ are then independent; the four readings within each record may be completely dependent. Adjacent windows, a single long path, shared hidden marks, or conditionally IID durations do not establish independent complete records. Scalar instrument errors use pathwise bounds and need no additional independence assumption.

For $0<\alpha<1$, let $\overline Z=N^{-1}\sum_j\widehat Z_j$ and put

$$
r_N(\alpha)=R_0\sqrt{\frac{\log(1/\alpha)}{2N}}.
$$

Each of the following has coverage probability at least $1-\alpha$:

$$
Q(\mathcal F)\le\overline Z+B_{\rm err}+r_N(\alpha),\qquad
Q(\mathcal F)\ge\overline Z-B_{\rm err}-r_N(\alpha).
$$

For simultaneous coverage, use $\alpha/2$ at each endpoint. The proof is the whole-record Hoeffding bound. For a variable in an interval of length $R_0$, the second derivative of its centered log moment-generating function is a tilted variance, at most $R_0^2/4$. Integrating twice from zero bounds the log moment-generating function by $\theta^2R_0^2/8$. Independence and optimization of the Chernoff parameter bound either mean deviation of size $r$ by $\exp(-2Nr^2/R_0^2)$. Combine this with
$|N^{-1}\sum_j\mathbb E V_j-Q|\le B_t$ and $|\overline Z-N^{-1}\sum_jV_j|\le E_r$. The timing error distributions may differ among records.

Three uses must be distinguished.

- **Sign detection.** Under this model, if $B_{\rm err}<\Gamma$, then
  $\Pr(\overline Z\ge0)\le\exp[-2N(\Gamma-B_{\rm err})^2/R_0^2]$. This predicts detectability of a negative mean. A negative sample mean alone does not exclude a nonnegative ideal pairing at a specified confidence level.
- **Confidence rejection of a nonnegative pairing.** If the upper endpoint $\overline Z+B_{\rm err}+r_N(\alpha)<0$, one can reject $Q\ge0$ at level $\alpha$ under the full contract used to construct that endpoint. For missed-detection probability at most $\xi$ under the negative model, a sufficient condition is $\Gamma>2B_{\rm err}$ and

  $$
  N>\frac{R_0^2}{2(\Gamma-2B_{\rm err})^2}
  \left(\sqrt{\log(1/\alpha)}+\sqrt{\log(1/\xi)}\right)^2.
  $$

  This sufficient sample bound adds the two tail-error budgets. It is not an observed sample count.
- **Model falsification.** If the lower endpoint $\overline Z-B_{\rm err}-r_N(\alpha)>-\Gamma$, the records are incompatible at level $\alpha$ with the asserted $Q\le-\Gamma$. The tested assertion is the conjunction of this `MODEL`, the specified stationary preparation, and the observation contracts. It does not by itself identify which physical premise failed. One positive score cannot falsify a mean theorem.

**Comparing a broader OS-positive model.** The sharp range above comes from native one-jump records. It cannot be transferred to a comparator without that support contract. For any four binary readings, or readings clipped to $[0,1]$, each factor with coefficient $c$ lies in $[-c,1]$. Their product therefore lies in $[-c,c^2]$, with generic range length

$$
R_g=c+c^2.
$$

To test $Q\ge0$ in a broader comparator, separately establish independent complete records, the correspondence between its ordinary reflection pairing and record score, and readout and timing bias bounds $B_g$. The event-window shortcut is valid only under the additional contract that the ideal comparator readout is constant between all counted raw events, every nominal-to-actual readout change is covered by a counted event in the corresponding timing window, and the expected number of counted events in every timing window used by the argument is at most $J_g$ times its length (for path-dependent offsets, this bound must be part of the contract for the resulting windows). Under that contract, the same four-window argument gives safe timing bias
$R_g\min(1,8J_g\eta)$, or coefficient $4$ for fixed or path-independent offsets. Continuous readout variation, or any other variation not covered by counted events, is outside this shortcut and requires a separately proved $B_g$, including its continuous-variation contribution. Without such an intensity contract, its timing bound cannot be borrowed from this model's $\delta$. Use
$R_g\sqrt{\log(1/\alpha)/(2N)}$ and $B_g$ before interpreting a negative upper endpoint as a confidence rejection under the broader comparison contract.

If labels can also be wrong, calibrated error probabilities $\varepsilon_j$ for each reading are required. Complete scores from erroneous binary labels use the generic range. A union bound gives additional expectation bias at most
$R_g\min(1,\sum_{j=1}^4\varepsilon_j)$, and concentration must apply to independent complete records including their label-error mechanisms. Label errors within a record need not be independent. Incorrect labels, reordered timestamps, or uncontrolled span do not retain the three-value range. All these probability statements are conditional theorems; no data, accuracy, or independence evidence is supplied.

## A quantitative restriction on a target correspondence {#ou-native-uniform-correspondence}

The [existing body-path intertwining obstruction](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations) can now be quantified at this witness. Suppose a target with probability $P'$ requires ordinary OS positivity. If a correspondence preserves the selected probability $P_O^{\mathrm{comp}}$, identifies actual raw-clock readings with target time readings, intertwines ordinary time reflection, and supplies a target future observable $G$ whose pullback is exactly $\mathcal F$, then

$$
Q_{P'}(G)=Q_{P_O^{\mathrm{comp}}}(\mathcal F)\le-\Gamma<0,
$$

contradicting target positivity. The proof changes variables using the preserved probability and uses reflection intertwining to pull back the reflected factor. Coverage of this one prespecified witness suffices; no surjectivity onto the whole ray or body-polynomial algebra is needed. The body version requires the domain, singleton-fiber, and coordinate-polynomial contracts established above.

An approximate correspondence is also excluded if its certified total error in this pairing is strictly below $\Gamma$. For example, after preserving probability, clock, and reflection, suppose the pullbacks of the target observable and its reflected partner are within source $L^2$ distance $\varepsilon$ of $\mathcal F$ and $\mathcal F\circ\Theta$, respectively. Both ideal factors have absolute value at most $c$. Cauchy-Schwarz and expansion of the product give

$$
|Q_{P'}(G)-Q(\mathcal F)|\le2c\varepsilon+\varepsilon^2.
$$

Thus $2c\varepsilon+\varepsilon^2<\Gamma$ suffices. Approximate probability, raw-clock, or reflection preservation requires its own proved errors for this same pairing, added to the total budget. Coordinate closeness alone cannot replace these contracts.

Coarser observable algebras omitting the witness, other preparations, age-zero starts, other clocks, geometric $F$ or spatially twisted reflections, and targets without OS positivity pose different correspondence questions. AXIOM-$\Omega$ equal-time Gram positivity is likewise a different condition from elapsed-time reflection positivity. This result quantitatively excludes a specified unification route. A viable target correspondence, with an explicit account of which observable structures it preserves, still needs to be constructed and tested. The [randomized Hopf reading with positive reflection form](appendix-h-randomized-hopf-readout.md) and [positive transfer on the intrinsic body](appendix-h-actual-guarded-intrinsic-epoch.md) provide comparisons with different preparations and dynamics. They do not replace the unchanged original process here. This finite certificate does not complete physical unification.

## A positive companion retaining the original event law, with exact recovery {#ou-native-marked-companion}

Can complete event records survive in an auxiliary continuous-time process with ordinary reflection positivity? On the known finite orbit above, they can. Use the same original addressed kernel, replace actual holding durations by exponential waits, and match both the original event intensity and the complete normalized Palm word law. A change of time-cut preparation and a random clock then recover the entire $P_O^{\mathrm{comp}}$. We specify the probability, reflection, decoder, and clock below. Recovering original records and simultaneously preserving probability, the raw clock, ordinary reflection, and the full future algebra are different contracts.

Keep the finite positive weights and finite gain above. To keep signs and multiplicities explicit, expand the original prior into the countable set $\Xi$ of all signed zero occurrences. Index each multiplicity copy separately, with ordinate $\gamma_\xi$ and original probability

$$
\rho_\xi=\frac{a_0}{Z_{a_0}(u_0)}
\frac1{a_0^2+(u_0-\gamma_\xi)^2},\qquad
\sum_{\xi\in\Xi}\rho_\xi=1.
$$

Summing over $|\gamma_\xi|=\lambda$ gives exactly the earlier $p_\lambda$. Draw $\xi$ once per path and keep it throughout. Below we extend $P_O^{\mathrm{comp}}$ to retain this static occurrence record; for functions not reading $\xi$, the summation identity gives exactly the original law above. Write $K_\xi=K_{\kappa|\gamma_\xi|}$, $Q_\xi=Q_{O,|\gamma_\xi|}$, and $m_\xi=m_{\kappa|\gamma_\xi|}$ without changing the original kernel. The [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis) supplies the critical-line identity of these actual zeros; prior normalization uses Chapter 3's zero-counting argument. The companion probability and cut choices below are separately declared `MODEL` assumptions. All new deductions are `ARGUED`, with no new Lean result.

### Lossless event coordinates and the actual probability {#ou-native-marked-companion-law}

For an original literal address $b=(\alpha,\beta)$, put $b^\dagger=(-\alpha,-\beta)$, so $g_{b^\dagger}=g_b^{-1}$. A legal directed event and its inverse are

$$
e=(x,b,y,\tau_b(x)),\qquad
e^\dagger=(y,b^\dagger,x,\tau_b(x)),\qquad y=g_bx.
$$

The inverse edge has the same signed positive overlap, hence the same duration and weight. Use the unordered pair $c(e)=\{e,e^\dagger\}$ as the event mark, together with the complete ray state path. Since every legal edge has $x\ne y$, the ordered states immediately before and after a jump select exactly one member of the pair. This recovers every original literal address, actual duration, and parallel-address multiplicity, without averaging addresses. The token is the whole edge pair; distinct addresses with the same endpoints need not be merged into one mark.

Conditional on $\xi$, take the two-sided stationary addressed skeleton $Q_\xi$ and an independent stationary two-sided Poisson event set of rate

$$
r_\xi=\frac1{m_\xi},\qquad \frac1L\le r_\xi\le\frac1\delta.
$$

Pair the skeleton and event set in order, with $T_0<0<T_1$. On $[T_n,T_{n+1})$ hold $Z(s)=x_n$; at $T_{n+1}$ report $c(e_n)$. The resulting state paths are càdlàg jump paths. This defines the stationary probability $\widetilde P_\xi$; put $\widetilde P=\sum_\xi\rho_\xi\widetilde P_\xi$. The source/mark law at the cut is $\pi(x)\rho_\xi$, where $\pi(x)=1/d$. Exponential gaps are auxiliary waiting times. Each event's $\tau_b(x)$ remains the original $-\log u_b$ datum, retained separately.

Let $\mathsf P_\xi(x,y)=\sum_{b:g_bx=y}K_\xi(x,b)$. The state generator is $r_\xi(\mathsf P_\xi-I)$, with nonnegative Hamiltonian and transfer

$$
\mathcal H_\xi=\frac{I-\mathsf P_\xi}{m_\xi},\qquad
0\le\mathcal H_\xi\le\frac2\delta I,\qquad
\widetilde T_\xi(s)=e^{-s\mathcal H_\xi}.
$$

Inverse-address balance gives self-adjointness, and the Markov contraction gives the spectral bound. Uniformly bounded rates ensure nonexplosion and norm continuity after taking the direct sum over the full prior, without an ordinate moment. Original acute reachability makes the graph connected. For every nonconstant $f$,

$$
\langle f,\mathcal H_\xi f\rangle_\pi
=\frac1{2dm_\xi}\sum_{x,b\ {\rm legal}}
K_\xi(x,b)|f(g_bx)-f(x)|^2>0.
$$

The companion therefore has nontrivial state dynamics. The exponential clock and generator use standard Poissonization, as in Kyle Siegrist's [*Chains Subordinate to the Poisson Process*, construction and generator sections](https://www.randomservices.org/random/markov/Poisson.html#int3). Full marked positivity and recovery of the specified original law still require proof; neither follows from the state-generator formula alone.

### Ordinary reflection positivity on the full marked future algebra {#ou-native-marked-companion-rp}

Define ordinary reflection $\widetilde\Theta$ by $Z(s)\mapsto Z((-s)-)$ and event time $s\mapsto-s$, fixing $c(e)$, $\xi$, its sign, and its occurrence index. No spatial $F$ is inserted, and $\xi$ is not exchanged with its conjugate zero; that exchange could alter the original prior when $u_0\ne0$. In decoded directed coordinates the reflection is exactly

$$
(s,x,b,y,\tau,\xi)\longmapsto
(-s,y,b^\dagger,x,\tau,\xi).
$$

Word order reverses and every address is inverted. A reflection fixing the numerical directed address is a different contract. Since $L_\alpha^3=R_\beta^3=-1$, these letters satisfy $g_b^3=I$; if the same letter also sent $y$ back to $x$, its projective action would fix $x$, contradicting the fact that a legal edge changes its ray. Thus fixing $b$ cannot replace inverse-address reflection.

Let $\widetilde{\mathscr F}_+$ be generated by static $\xi$, state readings at $s\ge0$, and restrictions of the event-mark measure to bounded windows in $(0,\infty)$, as a $\sigma$-algebra. The admitted future algebra is $\mathscr A_+=L^\infty(\widetilde{\mathscr F}_+)$, including joint address/duration event functions and bounded functions of any event counts. Almost surely there is no event at the cut. The whole exponential interval spanning the cut, past age, a held previous-address register, and a pending-edge register are not additionally supplied in $\mathscr A_+$.

Addresswise balance gives

$$
\pi(x)r_\xi K_\xi(x,b)
=\pi(y)r_\xi K_\xi(y,b^\dagger).
$$

In a finite window of length $t$, a marked route with $k$ events has density equal to its starting mass times $e^{-r_\xi t}r_\xi^k$ and the product of its $K_\xi$ factors. Reversal leaves the exponential factor unchanged, and the displayed balance telescopes edge by edge, proving reversal invariance of complete marked routes. This is marked detailed balance; for the state reversibility criterion see also Siegrist's [*Time Reversal in Continuous-Time Chains*, reversible-chain section](https://www.randomservices.org/random/markov/TimeReversal2.html#rev1).

More strongly, given the boundary $B=(\xi,Z(0))$, the Poisson half-lines are independent, and the addressed Markov skeleton's past and future are conditionally independent. Inverse-address balance identifies the reflected negative-half conditional law with the positive-half conditional law. For $F,G\in\mathscr A_+$, write $M_F(\xi,x)=\mathbb E_{\widetilde P}[F\mid B=(\xi,x)]$. Then

$$
\mathbb E_{\widetilde P}[\overline{F\circ\widetilde\Theta}\,G]
=\sum_\xi\rho_\xi\sum_x\pi(x)
\overline{M_F(\xi,x)}M_G(\xi,x).
$$

Taking $G=F$ proves ordinary OS positivity on the full marked future. The conditional-independence argument includes all finite marked cylinders. Conditional expectations on increasing windows and finite readings converge in $L^2$; their contraction property extends the identity to the entire future $L^2$ space. The reflection null space is exactly $M_F=0$ almost everywhere. Hiding $\xi$ or applying measurable processing within one half restricts the algebra and preserves positivity. This does not authorize adding registers spanning the cut.

### Exact matching of original intensity and the complete Palm word law {#ou-native-marked-companion-palm}

Use the [existing component/Palm occupation formulas](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations). The original $P_O^{\mathrm{comp}}$, conditional on $\xi$, has event intensity $1/m_\xi$, and the companion has $r_\xi=1/m_\xi$. Both therefore have

$$
J=\sum_\xi\frac{\rho_\xi}{m_\xi}=\beta\in[1/L,1/\delta],\qquad
\widehat\rho_\xi=\frac{\rho_\xi}{m_\xi J}.
$$

The normalized event-Palm occurrence law is $\widehat\rho$; the time-cut occurrence law is $\rho$. Conditional on occurrence $\xi$, the entire two-sided addressed skeleton has law $Q_\xi$ in both processes. Thus the complete normalized event-Palm word laws of original states, literal addresses, multiplicities, and native-duration annotations agree, rather than merely their one-edge marginals. Auxiliary exponential gaps between events have not been identified with original inter-event gaps.

Within the exponential companion family whose rate is constant at each $\xi$ and whose waits are independent of addresses, general rates $r_\xi>0$ give Palm occurrence weights proportional to $\rho_\xi r_\xi$. Matching the normalized Palm law above forces $r_\xi=c/m_\xi$; matching total intensity $J$ then forces $c=1$. This is uniqueness within the selected record-calibration contract, not a derivation of physical time. If instead the prescribed epoch-Palm prior were $\rho$, the original suspension would require time weights proportional to $\rho_\xi m_\xi$, the different preparation $P^{\mathrm{Palm}}$ described earlier.

### A bounded change of cut recovers the entire original law {#ou-native-marked-companion-recovery}

At a stationary cut under $\widetilde P_\xi$, set

$$
A=-T_0,\qquad R=T_1,\qquad D_0=A+R,\qquad U=A/D_0.
$$

The variables $A,R$ are independent $\operatorname{Exp}(r_\xi)$ variables, independent of the two-sided addressed skeleton rooted at $x_0=Z(0)$. The change $(A,R)=(uD,(1-u)D)$ has Jacobian $D$, giving joint density

$$
r_\xi^2D e^{-r_\xi D}\,dD\,du,
\qquad D>0,\quad 0<u<1.
$$

Thus $U$ is uniform and independent of the skeleton, $D_0$, and $\xi$. The gap $D_0$, conditional on $\xi$, has a Gamma law with shape two. Let $e_0$ be the current original outgoing edge, and change preparation by

$$
d\nu=W\,d\widetilde P,\qquad
W=\frac{\tau_0}{m_\xi},\qquad
\frac\delta L\le W\le\frac L\delta,\qquad
\mathbb E_{\widetilde P}[W\mid\xi]=1.
$$

This is a normalized probability change preserving each original occurrence weight $\rho_\xi$, without resampling. Every source has the same conditional mean duration, so the cut source/mark marginal under $\nu$ is still $\pi\rho$, while the current outgoing edge becomes length biased.

Define native epochs by $S_0=-U\tau_0$ and, for every integer $n$, $S_{n+1}-S_n=\tau_n$. The decoder $\mathcal R$ assigns to $[S_n,S_{n+1})$ the state $x_n$; at $S_{n+1}$ it reports original $b_n,\tau_n$ and retains $\xi$. Since $\tau_n\ge\delta$, epoch sums diverge in both directions, giving records on the whole real line. For every bounded measurable functional $G$ of the complete native record, uniform phase gives

$$
\begin{aligned}
\mathbb E_\nu[G\circ\mathcal R]
&=\sum_\xi\frac{\rho_\xi}{m_\xi}
\mathbb E_{Q_\xi}\left[\tau_0\int_0^1
G(\Phi_{u\tau_0}\omega)\,du\right]\\
&=\sum_\xi\frac{\rho_\xi}{m_\xi}
\mathbb E_{Q_\xi}\int_0^{\tau_0}G(\Phi_a\omega)\,da
=P_O^{\mathrm{comp}}(G).
\end{aligned}
$$

Thus $\mathcal R_*\nu=P_O^{\mathrm{comp}}$ is an identity of complete record laws. It uses the existing suspension's length bias and uniform phase while preserving every occurrence identity and address exactly. It is neither an age-zero start nor the preparation with a prescribed global Palm prior. We have $W=1$ almost surely exactly when $T_O$ contains one duration, because every legal address has positive probability at every finite mark. In general the positivity proof applies to $\widetilde P$, not to the changed probability $\nu$.

### A random clock with the same origin, and future information {#ou-native-marked-companion-clock}

Write $D_n=T_{n+1}-T_n$. On each auxiliary interval define

$$
C_\omega(s)=S_n+\frac{\tau_n}{D_n}(s-T_n),
\qquad T_n\le s\le T_{n+1}.
$$

This map is continuous at endpoints, has strictly positive finite slopes, and satisfies $C_\omega(0)=0$. Both Poisson and native epochs diverge in both directions, so $C_\omega:\mathbb R\to\mathbb R$ is an increasing homeomorphism. It obeys $\mathcal R\omega(C_\omega(s))=Z(s)$ and matches events one by one. For time translation $\sigma_s\omega(t)=\omega(s+t)$, with records reindexed at the new cut,

$$
C_{\sigma_s\omega}(t)=C_\omega(s+t)-C_\omega(s),\qquad
\mathcal R(\sigma_s\omega)
=\sigma_{C_\omega(s)}\mathcal R(\omega).
$$

The new root's phase fraction is exactly $(s-T_n)/D_n$; substitution proves both path identities. This is a random clock cocycle with the same origin. Its slope requires the whole auxiliary interval and the corresponding outgoing edge. It is neither a physical clock adapted to the auxiliary past nor an intertwiner by a constant time rescaling.

The cut speed $V=C_\omega'(0)=\tau_0/D_0$ can be unbounded but is integrable. The Gamma density above gives $\mathbb E[D_0^{-1}\mid\xi]=r_\xi$, hence $\mathbb E[V\mid\xi]=r_\xi m_\xi=1$. The decoder $\mathcal R$ uses the skeleton and $U$, not $D_0$, so

$$
\mathbb E_{\widetilde P}[V\,G\circ\mathcal R]
=\mathbb E_{\widetilde P}[W\,G\circ\mathcal R].
$$

The bounded density $W$ is precisely the preparation after integrating out the irrelevant auxiliary gap. An unbounded speed need not be added as a register.

This particular decoder fails measurability even with respect to the entire auxiliary future. Fix $0<2h<\delta$ and take the actual native future cylinder

$$
F(X)=\mathbf1_{\{X(h)\ne X(2h)\}},\qquad
F\circ\mathcal R=\mathbf1_{\{h<R_{\rm raw}\le2h\}},\qquad
R_{\rm raw}=\frac{\tau_0R}{A+R}.
$$

Since $2h<\delta$, the native window crosses at most one instruction, which changes the ray. Given the whole auxiliary future and $\xi$, the variables $R,\tau_0$ are known, while $A$ remains independent $\operatorname{Exp}(r_\xi)$. This also holds under $\nu$, since $W$ depends only on that future outgoing edge and $\xi$. Therefore

$$
\Pr_\nu(F\circ\mathcal R=1\mid\widetilde{\mathscr F}_+)
=e^{-r_\xi R(\tau_0/(2h)-1)}
-e^{-r_\xi R(\tau_0/h-1)}\in(0,1).
$$

The two thresholds are finite and strictly ordered, so the conditional probability is neither zero nor one. The pullback of this native two-time cylinder is therefore not auxiliary-future measurable. This failure persists for constant durations.

### Reflection, the constant-duration boundary, and another phase preparation {#ou-native-marked-companion-contracts}

Ordinary auxiliary reflection exchanges $A,R$, so $U\mapsto1-U$. The current state's next original outgoing edge becomes the inverse of its preceding edge. Thus the first native residual under $\mathcal R\widetilde\Theta$ is $U\tau_{-1}$, whereas under $\Theta\mathcal R$ it is $U\tau_0$, and

$$
W\circ\widetilde\Theta=\frac{\tau_{-1}}{m_\xi}.
$$

If $T_O$ contains two durations, durations conditional on $\xi$ have the original nondegenerate IID law: the conditional duration histogram is the same at each step, so successive conditioning gives the product law. Adjacent unequal durations therefore have positive probability. Since $\nu$ and $\widetilde P$ are equivalent, both reflection intertwining and reflection invariance of the density fail. If $T_O=\{\ell\}$, then $m_\xi=\ell$, $r_\xi=1/\ell$, and $W=1$. This decoder does commute with ordinary reflection, including inverse-address events, while its future-measurability failure and random-clock distinction remain.

Even after matching event intensity, the raw clocks are directly distinguishable. For $0<t<\delta$, the probabilities of no completed event are respectively

$$
\Pr_{P_O^{\mathrm{comp}}}(N(0,t]=0)=1-Jt,\qquad
\Pr_{\widetilde P}(\widetilde N(0,t]=0)
=\sum_\xi\rho_\xi e^{-t/m_\xi}>1-Jt.
$$

The native formula comes from the remaining length $\tau_0-t$ in each occupation integral; the strict inequality follows from $e^{-v}>1-v$. Under $\nu$, the auxiliary no-event probability is still the latter expression, since $W$ is independent of auxiliary waiting conditional on the persistent occurrence $\xi$, and the conditional mean-one normalization $\mathbb E_{\widetilde P}[W\mid\xi]=1$ preserves the mixture weights $\rho_\xi$. Finite native durations and exponential waits cannot be identified as one clock, even for constant native duration.

**An independent visible phase gives a valid alternative decoder.** Enlarge $\widetilde P$ by an independent static seed $U_*\sim\operatorname{Unif}(0,1)$, fixed by reflection. The boundary becomes $(\xi,Z(0),U_*)$, so the same conditional square-norm proof applies. Keep the density $W$ and replace only $S_0$ by $-U_*\tau_0$, obtaining $\mathcal R^{\rm seed}$. The same phase integral proves $(\mathcal R^{\rm seed})_*(W\widetilde P\,du)=P_O^{\mathrm{comp}}$.

Now every native future pullback belongs to the full auxiliary future $\sigma$-algebra: $U_*$, $x_0$, and the positive event sequence suffice for decoding. A finite native horizon needs at most $\lfloor t/\delta\rfloor+2$ future events, but the corresponding auxiliary horizon is random and unbounded. Restrict to $[0,H]$ and let $H\to\infty$. The Poisson waiting tail tends to zero, and bounded $W$ gives $L^2$ approximation by finite-window functions. This is inclusion in the full future algebra, not a correspondence between fixed windows. The previous decoder's future failure cannot be extended to all decoders.

This alternative has different reflection and clock contracts. The first residual under $\Theta\mathcal R^{\rm seed}$ is $U_*\tau_0$, while that under $\mathcal R^{\rm seed}\widetilde\Theta$ is $(1-U_*)\tau_{-1}$. Given the edges, equality holds at just one value of $U_*$, so the residuals differ almost surely, even for constant duration. Changing reflection to $U_*\mapsto1-U_*$ would give the static future function $f(U_*)=U_*-1/2$ pairing $-1/12$, destroying positivity on the full visible-seed algebra. One can map $T_n$ to the alternative $S_n$, interpolating separately on $[T_0,0]$ and $[0,T_1]$ to preserve zero, to obtain a path homeomorphism. Since static $U_*$ does not update to the current gap fraction under translation, this is not the preceding clock cocycle with the same origin.

### The full prior, existing positive models, and the unification boundary {#ou-native-marked-companion-boundaries}

Every sum retains the entire signed occurrence prior. Nonnegative quantities use Tonelli's theorem. Bounded record functionals are controlled by $\sum\rho_\xi=1$, $\delta\le m_\xi\le L$, and bounded $W$; dominated convergence handles limits of finite occurrence subsets. No ordinate cutoff, spectral moment, stepwise mark refresh, or uniform positive spectral gap is used. Hiding the occurrence register leaves a positive subalgebra and the correctly recovered marginal, but a state kernel depending only on $|\gamma_\xi|$ cannot identify hidden signs or equal-ordinate multiplicity copies.

The OS null space was characterized exactly by the boundary conditional mean. At each $\xi$, zero state energy means a constant function on the connected orbit; in the full direct sum these constants may depend on static $\xi$. A single mark, $\kappa=0$, and finite-gain limits retaining positive weights use the same construction. Zero weights removing edges, infinite tilts, or a changed guard require a newly specified process. The boundaries $U=0,1$, $U_*=0,1$, and deterministic-time event coincidences have probability zero; half-open intervals and left-limit reversal settle their conventions.

Broader original-orbit mixtures may use these formulas componentwise only under the [established measurable orbit disintegration and normalization conditions](appendix-a-actual-body-transport.md#ou-native-raw-clock-preparations). They require measurable kernels, measurable $m_i$, and $0<m_i<\infty$. Comparing normalized global Palm laws additionally requires $0<J_\alpha=\int m_i^{-1}\alpha(di)<\infty$. A single orbit's $\delta,L$ imply no cross-orbit rate bound, globally bounded density, or finite global intensity. A selected Haar-null orbit is not treated as an ordinary post hoc conditioning event.

The construction reuses component/Palm suspensions and standard Poisson theory. Its additional content is lossless marked positivity for the original 64 addresses, matching intensity and complete word laws, exact cut recovery of the specified original law, and explicit failures of the maps. The [positive spectral and two-step blocked models](appendix-h-native-reflection-and-elapsed-time.md), [intrinsic Friedrichs and positive theta clocks](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-guarded-friedrichs-limit), [equal-clock four-vertex signed comparison](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-theta-minimal-spin-carrier), [positive RH resonance clock](appendix-h-actual-guarded-intrinsic-epoch.md#ou-actual-positive-rh-resonance), and [normal-frame refresh/path Grams](appendix-a-actual-normal-frame-dynamics.md#ou-marked-normal-frame-rh) each retain their own graph, dynamics, preparation, and clock contracts. The [endpoint-clock characterization](appendix-a-actual-body-transport.md#ou-conformal-right-join-clock) concerns additive scalar readings on all local orthogonal broken paths; it does not select these auxiliary exponential waits either.

The uniform negative certificate still excludes a positive target correspondence simultaneously preserving the specified probability, raw clock, ordinary reflection, and coverage of its future witness. Here the two-sided decoder recovers the original law using a bounded cut change and a random clock but fails future inclusion. The independent-phase decoder preserves full future inclusion but fails ordinary-reflection intertwining. Event/Palm record retention and exact original-law recovery have been achieved within this `MODEL`. Physical selection of clocks, weights, and gains, and a complete correspondence with actual arc-body connection dynamics, require independent arguments.
