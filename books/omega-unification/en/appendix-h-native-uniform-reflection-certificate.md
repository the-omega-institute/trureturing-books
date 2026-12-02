# A Uniform Negative Reflection Certificate on a Fixed Native Orbit

The [short-lag affine proof for ordinary elapsed-time reflection](appendix-h-native-reflection-and-elapsed-time.md#ou-native-source-holding-reflection-detail) already gives a negative two-time pairing for every specified stationary component mixture. The [registered-body argument](appendix-h-native-reflection-and-elapsed-time.md#ou-native-registered-body-reflection-detail) extends existence to polynomials in body coordinates, with times, coefficients, and degree allowed to depend on the preparation. Here we fix the same finite test on one known complete finite orbit before choosing the gain and weights. Select one distinguishable state, schedule four readings using the shortest holding time, and calibrate the coefficient using the longest holding time. This gives a strictly positive negative margin computable from the geometry.

The following is `ARGUED` written mathematics within the existing `MODEL`. The proved frozen classical RH declaration in [@thm-ou-ch03-imported-rh] supplies the critical-line identity of the actual zeros. We reuse the affine proof, arbitrary-mixture existence result, and Hurwitz witness cited above. The additional results are uniform constants on the fixed orbit, exact finite interpolation, and consequences for errors, statistics, and correspondence maps. Physical preparation, instrument calibration, data, and independent experimental repetitions are not supplied.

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
