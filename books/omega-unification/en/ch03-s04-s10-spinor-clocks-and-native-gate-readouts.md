# D.7 Spinor Clocks and Native Gate Readouts {#spinor-ou-order-erased-spinor-gap}

Can one clock-only spinor fit both orders of the legs?

`ARGUED` In the [continuous calibration of native orthogonal directions](ch03-s04-s06-periodic-probes-and-rotation-axes.md#periodic-ou-native-orthogonal-turn-clock), make turns about the coordinate axes $i,j$ with positive acute spinor angles $a,b$. From the identity the two orders give $Q_\pm=e^{ia}e^{jb},e^{jb}e^{ia}$. Both have real part $C=\cos a\cos b$ and hence both direct arcs from the identity have clock time $h=-\log C$. Now ask for one order-independent direct prediction fitting both **signed endpoints**, with real part also equal to $C$. The least possible maximum chord error is

$$
d_* = r\sqrt{\frac{2S}{S+\rho}},\qquad
S=\sqrt{1-C^2},\quad r=\sin a\sin b,\quad \rho=\sqrt{S^2-r^2}.
$$

The endpoints are $Q_\pm=C+P\pm rk$, with $P=i\sin a\cos b+j\cos a\sin b$ and $\|P\|=\rho$. Write the prediction as $C+Su$ for a unit imaginary vector $u$. The smaller of the two inner products is bounded above by their mean $C^2+S\,u\cdot P\le C^2+S\rho$. Choosing $u=P/\rho$ attains both bounds. The squared chord on the unit sphere is $2$ times one minus the inner product, which gives the formula.

Fix the fractions of time on the two legs at $p,1-p$, with $0<p<1$, so $\cos a=e^{-ph},\cos b=e^{-(1-p)h}$. As $h\downarrow0$, the ratio $d_*/h$ tends to $2\sqrt{p(1-p)}$, with limit $1$ at an equal split. Reading only the shared clock and erasing the order thus leaves an unavoidable linear-order error on signed endpoints. Keeping the order allows separate direct endpoints $Q_+$ and $Q_-$. The real-displacement composition and the spinor prediction can be tested separately in the same experiment.

`CERT` The preceding direct reading uses a negative logarithm. Now sum the arc lengths of the individual legs. Can this clock distinguish two preparations that have the same initial Hopf reading and receive the same ordered gates? Write $G_N(q)=Lq\bar R$, where both scalar parts are $1/2$ and each imaginary component is $\pm1/2$. Order the three left signs before the three right signs. The label $N$ is the product of the primes among $2,3,5,7,11,13$ at positive sign positions. Set $p_0=(31,8,0,8)/33$ and start simultaneously from $m=G_{15015}p_0$ and $n=G_{165}p_0=mi$, using the rational linear actions of the 64 bilateral gates on the signed unit sphere. Each route traverses shortest great-circle arcs at the same constant speed $v>0$, taking $\arccos(t)/v$ on a leg with unit-endpoint overlap $t$, and starts its second leg as soon as its first ends. A leg at a fixed point takes zero time. Of the $64^2$ ordered pairs, 128 give the same total time. Among these 128 equal-time pairs, the terminal oriented $H_i(q)=qi\bar q$ readings agree for 64 pairs and are antipodal for 64. Requiring all four leg overlaps to lie in $(0,1)$ leaves 400 pairs. Of these, 40 give equal times, with 20 of each terminal type. On this acute domain, summing the negative logarithms of the overlaps selects the same 40 pairs. Changing the preparation to $p_0=1$ gives 1280 equal-time pairs, or 1152 if every leg must have positive duration. [Exact gate-pair enumeration](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7291066153)

`ARGUED` At a single zero ordinate $\gamma$, read the sign of $\cos(k\gamma\log\ell)$ for each of the six primes $\ell$ above. The settings $k=1,2$ give the two successive gates, with a zero cosine assigned the positive sign. The classical critical-line theorem [@thm-ou-ch03-imported-rh] writes each nontrivial zero as $1/2+i\gamma$. Sample $0<\gamma\le T$ uniformly with analytic multiplicity. The [individual word frequency](ch03-s04-s16-individual-gate-word-frequencies.md#ou-six-prime-individual-gate-words) gives each ordered pair the same leading mass $1/4096$ and a uniform relative error $O(1/\log T)$. Taking the original $p_0=(31,8,0,8)/33$ and summing over each class of 64 words gives a limiting equal-time probability of $1/32$. Conditional on equal times, agreement and antipodality each have limiting probability $1/2$. Classifying the printed ordinates and allowing a perturbation of $\pm10^{-6}$ at each row gives the same counts for both classes. In Odlyzko’s [table 4](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros4) and [table 5](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros5), 323 entries with indices $10^{21}+1$ through $10^{21}+10^4$ give equal times, as do 316 entries with indices $10^{22}+1$ through $10^{22}+10^4$. [Sampling law, table precision and independent interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7291479149)

`ARGUED` Two fixed native bilateral gates can read the prime-power weights separately from a shared unknown pose. Start each run at the same reproducible full pose $Q\in SO(3)$, counting the initial state as beat zero. Use the same calibrated right-handed orthonormal coordinates $i,j,k$ for the gates and the directed readings. Each run repeats its own gate $q\mapsto a q\bar b_\pm$. Fix the left spinor $a$ to any native spinor $(1,\pm1,\pm1,\pm1)/2$, and take $b_+=(1-i-j-k)/2$ and $b_-=(1+i+j-k)/2$ on the right. Write $A,R_\pm$ for their conjugation rotations. The directed $i$ reading at beat $n$ is $A^n Q R_\pm^{-n}i$. Direct multiplication gives $R_\pm^{-1}i=j$ and $R_\pm^{-2}i=\pm k$. The cube of each native spinor is $-1$, so the cube of each rotation is the identity. At residues $1,2\bmod 3$ the two runs read the unit vectors $d=AQj$ and $\pm e=\pm A^2Qk$, respectively.

Fix $x\ge1$. Multiply the direction at beat $n$ by the von Mangoldt weight $\Lambda(n)$ and sum over $n\le x$, with $\Lambda(p^m)=\log p$ and zero weight elsewhere. Let $U,V$ be the total weights at residues $1,2\bmod 3$. The prime powers at residue zero are exactly the powers of $3$, with total weight $B=\lfloor\log_3 x\rfloor\log 3$. Omit these powers from the sum, or measure the initial direction $Qi$ and subtract $BQi$ from each full record. Write $Z_\pm$ for the noiseless corrected records. Since $U,V\ge0$, take the norms of their sum and difference to obtain

$$
Z_\pm=Ud\pm Ve,\qquad
U=\tfrac12\|Z_++Z_-\|,\qquad V=\tfrac12\|Z_+-Z_-\|.
$$

This recovers the total weight $\psi=B+U+V$ and the imbalance for the nonprincipal real character modulo three $T=U-V$, even when $d,e$ are collinear. If the corrected records carry additive errors $\epsilon_\pm$, estimate with the same formulas. The reverse triangle inequality and the parallelogram identity give

$$
|\widehat\psi-\psi|^2+|\widehat T-T|^2
=2\bigl(|\widehat U-U|^2+|\widehat V-V|^2\bigr)
\le\|\epsilon_+\|^2+\|\epsilon_-\|^2.
$$

All norms are Euclidean. If the same initial direction reading with error $\eta$ is used to subtract the powers of $3$, raw record errors $\delta_\pm$ yield $\epsilon_\pm=\delta_\pm-B\eta$. Comparing the noiseless records for two nonnegative weight pairs at a fixed common pose attains equality, so the constant $1$ is sharp.

A shared initial direction can hide a rotation about that direction. Set $x=2$ and $a=b_+$, and start the two runs with unit quaternions $1$ and $(3+4i)/5$, respectively. Write $Q_+,Q_-$ for the two poses. Both have initial direction $Q_\pm i=i$. The records are $i\log 2$ and $(7i+24k)\log 2/25$, respectively. Applying the formulas would return $(4\log 2/5,3\log 2/5)$ for the true weights $(0,\log 2)$. The shared preparation requires the same full $Q$, so the initial unit quaternions may differ by an overall sign. [Derivation and exact replay](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7298958292)

<a id="spinor-ou-native-ternary-descent"></a>

`ARGUED` Before applying a composition estimate to observation classes, check that the classes themselves compose. The [arithmetic comparison of native Hopf fibers](https://github.com/the-omega-institute/trureturing-books/blob/5014938e7227297907de2855c8fd98e628851299/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L201) uses the signed rational unit-quaternion group $G$, its three coordinate circles $T_i,T_j,T_k$, and their generated subgroup $K$. It gives the equivalence $x\sim y\iff x^{-1}y\in K$, preserved by every native bilateral gate. This is a quotient for the gate action. For AXIOM-Ω transport $[x,y,z]=xy^{-1}z$ also to be independent of representatives, the necessary and sufficient condition is $K\triangleleft G$. Sufficiency follows from quotient-group operations. For necessity, fix the middle slot at $1$ to recover multiplication, then multiply $n\sim1$ on the left by $g$ and on the right by $g^{-1}$ to get $gng^{-1}\sim1$. This is the [normality criterion in OMEGA MATH §1.3, “Identifying points with the same row”](https://github.com/the-omega-institute/trureturing-books/blob/5014938e7227297907de2855c8fd98e628851299/books/omega-math/en/ch01-axiom-omega-and-cic.md?plain=1#L310).

In this unrestricted rational group $G$, the subgroup $K$ is not normal. Reduction modulo $3$ in a primitive coordinate-circle equation $A^2+B^2=C^2$ shows that each generator has coordinate denominators prime to $3$. Quaternion multiplication preserves that property, so every element of $K$ has it. Take

$$
r=(1+2i+2j)/3,\qquad N(r)=1,\qquad
r^{-1}ir=(i+8j+4k)/9\notin K.
$$

Since $i\in K$, one has $1\sim i$. Nevertheless $[1,1,r]=r$ and $[i,1,r]=ir$ are inequivalent: their relative spinor is the displayed conjugate. Replacing an input by an equivalent representative therefore changes the output class. Ordered sewing cannot repair this algebraic ambiguity; the product to be compared has not yet been defined on these classes. Nor can a fidelity have exactly these row classes and remain invariant under all left and right translations, since the normality criterion would then force $K$ to be normal.

The carrier boundary matters. On the real unit-spinor carrier $G_{\mathbb R}$, let $K_{\mathbb R}$ be generated by the three real coordinate circles. Euler decomposition gives $K_{\mathbb R}=G_{\mathbb R}$, leaving one class and losing Law III noncommutativity. On the rational subgroup with denominators prime to $3$, the [three-class quotient modulo $3^n$](https://github.com/the-omega-institute/trureturing-books/blob/5014938e7227297907de2855c8fd98e628851299/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L201) comes from the normal kernel $\rho_1^{-1}(A_3)$ containing $K$ and does carry ternary composition; it does not assert normality of the original $K$. On the projective group of all nonzero rational quaternions, the [reduced-norm character $\chi_3$](https://github.com/the-omega-institute/trureturing-books/blob/5014938e7227297907de2855c8fd98e628851299/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md?plain=1#L186) instead gives a two-element quotient. Both finite quotients are abelian and lose information needed for noncommutative transport. RH and its zero-based gate distributions do not change these deterministic algebraic facts. Identifying spectral smoothing and minimal-arc transport as one composable observation still requires a map retaining enough information, together with its preparation and error assumptions.

<a id="spinor-ou-twelve-reference-composition"></a>

**Which readout classes compose when twelve references are retained?** `ARGUED` The [RH mean-score table on twelve native references](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout) $F$ is injective on $\mathcal P=\mathbb H(\mathbb Q)^\times/\mathbb Q^\times$. Its identifications are central scalar multiples, so its image carries the operation

$$
\mathcal T(F(x),F(y),F(z))=F(xy^{-1}z).
$$

Replacing representatives by $ax,by,cz$, with $a,b,c\in\mathbb Q^\times$, multiplies the output by $ac/b$, leaving its ray unchanged. Decode the projectors, form the projective product, and re-encode; the twelve numerical coordinates are not multiplied componentwise. This complete projective observation avoids the representative ambiguity of the $qK$ quotient above.

`ARGUED` On native endpoints, the [sharp reference budget](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-sharp-native-reference-budget) determines when one can decode the projective group $H/\{\pm1\}$ of Hurwitz units $H$ exactly and then compose by $xy^{-1}z$. The record classes of any nonempty fixed exact observation subset carry this ternary operation if and only if its record map is injective. Decoding proves sufficiency. If distinct $x,y$ have equal records, choose a measured reference $s$. Left multiplication by $sx^{-1}$ sends them to $s$ and $sx^{-1}y\ne s$. The former alone has fidelity $1$ against $s$, so the output records differ, contradicting descent of the operation to record classes. Retaining just the endpoint clock gives a concrete ambiguity. For $u=(1+i+j+k)/2$, both $u,u^{-1}$ have $|\operatorname{Re}|=1/2$ and clock $\log2$. Native address $30$, acting by $q\mapsto uqu$ with $L=u,R=u^{-1}$, sends them to $-1,u$, whose fidelities against reference $1$ are $1,1/4$. The [Bell process realization in D.6](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout) supplies the preparation and control contract for these squared comparisons.

Group cancellation gives $[x,x,z]=z$ and $[x,z,z]=x$. Associativity gives $[[x,y,z],u,v]=[x,y,[z,u,v]]=xy^{-1}zu^{-1}v$, proving Law I. The decoded kernel $\kappa(x,y)=\operatorname{tr}(P_xP_y)$ is rational, symmetric and in $[0,1]$, equals one exactly on equal rays, and reaches zero at $1,i$. Left and right multiplication by any nonzero quaternion are Euclidean similarities, so both sides of ternary transport preserve $\kappa$. For any finite set of rational coefficients $c_j$,

$$
\sum_{j,k}c_jc_k\kappa(x_j,x_k)
=\left\|\sum_jc_jP_{x_j}\right\|_{\rm F}^2\ge0.
$$

This supplies Law II's Gram positivity; the arithmetic means $F$ themselves are not the rational fidelity. Order also survives: for $u=(1+i+j+k)/2$, the products $ui=(-1+i+j-k)/2$ and $iu=(-1+i-j+k)/2$ are orthogonal. Thus $[u,1,i]\ne[i,1,u]$, and their output tables are $D/\sqrt6$ apart. This proves the order-sensitive clause of Law III. Its additional minimality of degrees of freedom and feature rank remains a separate question; twelve settings are not claimed minimal.

Composition controls errors in the same RMS score metric. The projector identity gives

$$
\delta(x,y):=\sqrt{1-\kappa(x,y)}
=\frac{\|P_x-P_y\|_{\rm F}}{\sqrt2},\qquad
d_F(x,y)=\frac D{\sqrt6}\delta(x,y).
$$

The Frobenius triangle inequality makes $\delta$ a metric on projective space. The similarity property makes it bi-invariant; inversion acts projectively by quaternion conjugation and also preserves it. Replacing the three inputs of $xy^{-1}z$ one at a time therefore gives

$$
d_F([x,y,z],[x',y',z'])
\le d_F(x,x')+d_F(y,y')+d_F(z,z').
$$

With the other two inputs fixed, each slot is in fact an isometry, so every one-slot Lipschitz constant is exactly one. This agrees with native continuation acting by a permutation of the fixed table labels and preserving its existing RMS error.

For input $j$, suppose both the true table and a chosen feasible projective fit lie within RMS radius $\varepsilon_j$ of the same report. Feasibility means that the fitted table belongs to $F(\mathcal P)$; an arbitrary noisy twelve-tuple need not. The triangle inequality first bounds each input's $d_F$ error by $2\varepsilon_j$. The composition bound then gives output-table error at most $2\sum_{j=1}^3\varepsilon_j$, or $6\varepsilon$ for equal radii. This deterministic implication assumes the reporting-error bounds. It supplies neither existence of a feasible fit nor sampling confidence nor the error of an additional output measurement. Calibration and preparation errors must also enter the reporting budget.

For two specified distinct candidate rays, closed RMS error balls are disjoint exactly when $2\varepsilon<d_F(x,y)$; at equality the midpoint of their tables is compatible with both. Orthogonal rays attain the maximum distance $D/\sqrt6$, and equal rays give zero; this diameter also caps the output-error bound above. The rays $[1+ti]$ approach $[1]$ as nonzero rational $t\to0$, so no positive common error radius distinguishes every distinct input.

This composition recovers projective endpoints. Squared comparisons always identify $q$ with $-q$ and cannot replace the sign test for signed transport below. Different paths with the same projective endpoint still require clock or attitude readings along the route. We now separate the means that survive resampling from the joint information that must be retained.

**Random-ray means and purity.** `ARGUED` Suppose every reference uses the same reference-independent classical random-ray law $\mu$, and put $\rho=\mathbb E P_X$. These bounded-projector expectations exist for every probability law on $\mathcal P$. Use the [two comparator normalizations](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout): $B=A,G=D$ for Bell, or $B=A+D/3,G=2D/3$ for Pauli means. Write $m_r=B+G p_r$ and $p_r=r^{\mathsf T}\rho r$. The fourth-moment identity and $\sum_r p_r=3$ give

$$
\rho=\sum_r p_r rr^{\mathsf T}-I_4/2,\qquad
t:=\operatorname{tr}(\rho^2)=\frac14+\sum_r(p_r-1/4)^2.
$$

Apply the fourth-moment formula to $\rho$ for the first identity. Trace pairing with $\rho$ yields $\sum_r p_r^2=t+1/2$; expanding the centered square gives the second. The real symmetric matrix $\rho$ is positive semidefinite with trace one, so its nonnegative eigenvalues give $1/4\le t\le1$. The lower equality holds exactly at $\rho=I_4/4$, attained by the uniform coordinate-ray law. The upper equality holds exactly when the projective ray is almost surely constant, since

$$
\mathbb E\|P_X-\rho\|_{\rm F}^2=1-t.
$$

Random signs do not change the ray. Native bilateral transport acts by orthogonal conjugation on $\rho$ and preserves $t$. The mean table still need not determine the full law: the uniform laws on the four axial rays and on the eight octant rays both give $\rho=I_4/4$. With the other two inputs fixed at $1$, their three-input product laws remain different.

**One unsigned Hopf axis setting completes the native law.** `ARGUED` Restrict $q$ to the twelve projective Hurwitz rays with the same law across all probes. On the imaginary basis $(e_0,e_1,e_2)=(i,j,k)$ in this passage, write $O_{r,s}e_i=s_i e_{i+r}$ for $r\in\mathbb Z/3\mathbb Z$, $s\in\{\pm1\}^3$ and $\prod_i s_i=1$. Let $\pi_{r,s}$ be its probability, $c_r=\sum_s\pi_{r,s}$ its cyclic class mass and $M=\mathbb E O_q$. Write $u_{r,s}=(m_{r,s}-B)/G$ for the normalized RH mean at the corresponding reference. The existing rotation trace identity gives

$$
4u_{r,s}-1=\langle O_{r,s},M\rangle_{\rm F}
=\sum_i s_iM_{i+r,i},\qquad
M=\sum_{r,s}u_{r,s}O_{r,s}.
$$

The inverse follows from $\sum_s s_i=0$, $\sum_s s_i s_j=4\delta_{ij}$ and the disjoint cyclic supports. The four normalized means in each of [D.6's three orthonormal bases](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-sharp-native-reference-budget) still sum to $1$ under mixing. Thus three exact means per basis complete the table, so nine settings suffice to recover the mixed mean $M$.

`MODEL` Assume in addition that an instrument reports the unsigned Hopf line $\mathbb R(qi\bar q)=\mathbb R(O_qe_0)$ in the registered frame on fresh repeatable samples with the same law. The report $\mathbb R e_r$ labels exactly class $r$, with population probability $c_r$. This is one three-category setting, with population probabilities obtained over repeated trials. `ARGUED` For fixed $r$, one has $M_{i+r,i}=\sum_t\pi_{r,t}t_i$ and $\sum_i s_it_i=4\mathbf1_{s=t}-1$. Hence [D.13's four-character inversion](ch03-s04-s16-individual-gate-word-frequencies.md#ou-native-triplet-transfer) gives

$$
\pi_{r,s}=\frac{c_r+\sum_i s_iM_{i+r,i}}4
=u_{r,s}-\frac{1-c_r}4.
$$

The two category indicator means $c_0,c_1$ suffice, since $c_2=1-c_0-c_1$. They are the minimum number of additional scalar linear expectations for recovery of every law. Indeed, the inverse shows that a law difference $h$ of total mass zero satisfies $M(h)=0$ exactly when $h_{r,s}=a_r/4$ with $\sum_r a_r=0$, giving a two-dimensional kernel. Any one further linear expectation leaves a nonzero kernel direction. Sufficiently small opposite perturbations along it at the uniform interior give distinct probability laws with the same mean table and extra expectation. Adaptive selection based on the prior mean table still fixes the same setting for that table.

For mutually independent native inputs $X,Y,Z$, one has $O_{XY^{-1}Z}=O_XO_Y^{\mathsf T}O_Z$, and the cyclic class label satisfies $r(xy^{-1}z)=r(x)-r(y)+r(z)$. Independence factors the matrix expectation and the class probabilities, giving the three-input composition on complete statistics

$$
(M_{XY^{-1}Z},c_{XY^{-1}Z})
=\bigl(M_XM_Y^{\mathsf T}M_Z,\ c_X*\check c_Y*c_Z\bigr),\qquad
(a*b)_r=\sum_{t\in\mathbb Z/3\mathbb Z}a_t b_{r-t},\quad
\check c_r=c_{-r}.
$$

Applying the inverse above recovers the full output law.

**Two ordinary calls read the cyclic class exactly.** `MODEL` Reuse [D.6's Bell realization](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-twelve-native-rh-readout), with known Pauli controls $P_a=-\mathrm i U(e_a)$ for the imaginary axes $(e_0,e_1,e_2)=(i,j,k)$, where $\mathrm i$ is the complex unit. In each ideal trial retain the same sampled endpoint unitary $U=U(q)$, up to phase, across two ordinary qubit-channel calls.
`ARGUED` Prepare $(P_0\otimes I)\lvert\psi^-\rangle$, where $\lvert\psi^-\rangle=(\lvert01\rangle-\lvert10\rangle)/\sqrt2$, and apply $U$ to each qubit. The singlet identity $(U\otimes U)\lvert\psi^-\rangle=\det(U)\lvert\psi^-\rangle$ gives

$$
(U\otimes U)(P_0\otimes I)\lvert\psi^-\rangle=\det(U)(UP_0U^\dagger\otimes I)\lvert\psi^-\rangle.
$$

In native class $r$, $UP_0U^\dagger=s_0P_r$. The three states $(P_r\otimes I)\lvert\psi^-\rangle$ are orthogonal Bell states, since their inner products are $\operatorname{tr}(P_r^\dagger P_t)/2=\delta_{rt}$. Sign and global phase leave the Bell label unchanged, so it gives $r$ with certainty.
Fresh independent rays across trials give category frequencies estimating $c_r$. Each ideal trial uses two calls. Repeated sampling estimates the population probabilities. Coherently controlled calls to unknown $U$ are outside the definition of ordinary channel access.

`ARGUED` For the one-call lower bound, let $K$ be the projective Pauli/Klein four subgroup. Choose a representative $V_r$ of cyclic class $r$ and sample uniformly on the four rays of $[V_r]K$, whose category is always $r$. Write $X=x_0I+\sum_a x_a\sigma_a$. Pauli conjugation preserves the scalar term and cancels every Pauli term in the four-term average, so

$$
\begin{aligned}\mathcal T(X):=\frac14\sum_{P\in\{I,\sigma_x,\sigma_y,\sigma_z\}}PXP&=\operatorname{tr}(X)I/2,\\ V_r\mathcal T(X)V_r^\dagger&=\operatorname{tr}(X)I/2.\end{aligned}
$$

All three averaged channels coincide, also after tensoring with any ancilla's identity channel. Thus every one-call protocol with known preparation and readout fails to recover the category universally. Mixtures of these coset-uniform laws give arbitrary category laws $c$ with the same averaged channel, so arbitrarily many independent draws queried once each cannot determine $c$. Exact category readout therefore requires exactly two calls in this ideal model retaining the same endpoint within a trial.

**Three ordinary calls identify all twelve native rays exactly.** `ARGUED` In the ideal model above, the minimum number of calls needed to identify any deterministic native projective Hurwitz endpoint is exactly three. Three parallel calls suffice. The lower bound allows arbitrary ancillas and adaptive known preparation, processing and measurement, with ordinary qubit-channel calls in fixed ordered slots, each applying the same unknown $U(q)$ to one designated qubit.

First construct a pure three-call probe. On the three queried qubits, let $P$ be the orthogonal projection onto

$$
S=\operatorname{Sym}^3(\mathbb C^2)
\oplus\bigl(\lvert\psi^-\rangle_{12}\otimes\mathbb C^2\bigr).
$$

The two blocks are symmetric and antisymmetric, respectively, on the first two qubits, so they are orthogonal, with dimensions $4$ and $2$. Both are invariant under $U^{\otimes3}$, so $P$ has rank six. Choose a known orthonormal basis $s_1,\ldots,s_6$ of $S$ and prepare a purification with a six-dimensional ancilla

$$
\lvert\Omega\rangle=\frac1{\sqrt6}\sum_{j=1}^6
\lvert s_j\rangle\otimes\lvert j\rangle_A,\qquad
\operatorname{tr}_A\lvert\Omega\rangle\langle\Omega\rvert=P/6.
$$

Choose a unit Hurwitz representative of each ray and represent its channel by D.6's $U(q)\in\mathrm{SU}(2)$. Three parallel calls produce $\lvert\Omega_q\rangle=(U(q)^{\otimes3}\otimes I_A)\lvert\Omega\rangle$. Put $V=U(q)^\dagger U(q')$ and $t=\operatorname{tr}V$. If $V$ has eigenvalues $z,z^{-1}$, its symmetric cube has trace $z^3+z+z^{-1}+z^{-3}=t^3-2t$. The singlet is invariant under $V\otimes V$, so the second block has trace $t$, giving

$$
\langle\Omega_q\mid\Omega_{q'}\rangle
=\frac{\operatorname{tr}(PV^{\otimes3})}{6}
=\frac{t^3-t}{6}.
$$

For distinct native rays, the relative Hurwitz unit $q^{-1}q'$ is noncentral, with real part $0$ or $\pm1/2$. Thus $t=2\operatorname{Re}(q^{-1}q')\in\{0,\pm1\}$ and the overlap vanishes. The same representative gives $t=2$ and overlap one. Hence the twelve output states are orthogonal, and the known projective measurement onto these twelve states and their orthogonal complement identifies the endpoint exactly. Replacing $q$ by $-q$ changes only the sign of the output vector. Any overall unitary phase likewise becomes an overall phase of the three-call output, leaving the projective label unchanged.

For the two-call lower bound, purify the known operations, retain outcome records and environments, and defer readout. In any branch that stops early, use known controlled swaps to route the remaining calls to dummy qubits, which are discarded at the end. This pads every deterministic protocol using at most two calls to two fixed ordered ordinary call slots while preserving its observed output. The swapped systems and routing are known, and every slot always calls $U$, so this padding requires no controlled unknown $U$. Write the unit quaternion as $q=q_0+q_1i+q_2j+q_3k$. The matrix $U(q)$ is linear in these four real coordinates, and each slot contributes one linear factor. The final pure dilation therefore has the form

$$
\lvert\Psi_q\rangle
=\sum_{0\le a\le b\le3}q_aq_b\lvert v_{ab}\rangle,
\qquad
\dim\operatorname{span}\{\lvert\Psi_q\rangle\}\le\binom52=10,
$$

with ten coefficient vectors fixed by the protocol. Perfectly distinguishable observed outputs have mutually orthogonal supports, so any purifications of them are mutually orthogonal too. Twelve labels would therefore require twelve nonzero orthogonal pure vectors, contradicting the dimension bound of ten. This proves the two-call impossibility with arbitrary ancillas and adaptive known operations.

**The minimum ancillary dimension for three parallel calls is two.** `ARGUED` The six-dimensional ancilla above can be reduced to one ancillary qubit, giving four qubits in total. The lower bound also covers mixed probes and any fixed postprocessing. Without an ancilla, the three queried qubits span an eight-dimensional space, which cannot contain twelve pairwise orthogonal nonzero density-operator supports. Exact identification requires these supports to be orthogonal, and any fixed postprocessing followed by readout pulls back to a measurement on the original outputs. Thus the ancillary dimension is at least two.

On the 24-element Hurwitz unit group $H$, put $t(q)=\operatorname{tr}U(q)$ and define $\chi(q)=e^{2\pi\mathrm i r(q)/3}$ from the cyclic class quotient $r\colon H\to\mathbb Z/3\mathbb Z$. The fundamental representation $U$ is irreducible because two coordinate Pauli generators have no common eigenline. The representations $U,\chi U,\bar\chi U$ are pairwise inequivalent because a half-unit in cyclic class one has $t(q)\ne0$ and the three distinct character values $t(q),\chi(q)t(q),\bar\chi(q)t(q)$. On class zero, $t\in\{\pm2,0\}$, and on the other two classes, $t\in\{\pm1\}$. These values give the character identity

$$
t^3=(2+\chi+\bar\chi)t,\qquad
U^{\otimes3}\cong U^{\oplus2}\oplus\chi U\oplus\bar\chi U.
$$

The decomposition follows from uniqueness of complex finite-group representations with a given character. In the three queried qubits, choose one invariant copy equivalent to $\alpha U$ for each $\alpha\in\{1,\chi,\bar\chi\}$, with a known orthonormal basis $e_{\alpha,0},e_{\alpha,1}$. These copies are mutually orthogonal. Prepare

$$
\lvert\Phi\rangle=\frac1{\sqrt6}
\sum_{\alpha\in\{1,\chi,\bar\chi\}}\sum_{j=0}^1
\lvert e_{\alpha,j}\rangle\otimes\lvert j\rangle_A.
$$

The six summands are orthogonal, so $\|\Phi\|^2=6/6=1$. Put $\lvert\Phi_q\rangle=(U(q)^{\otimes3}\otimes I_A)\lvert\Phi\rangle$. For the relative unit $g=q^{-1}q'$, orthogonality of the invariant copies and the trace on each block give

$$
\langle\Phi_q\mid\Phi_{q'}\rangle
=\frac{t(g)(1+\chi(g)+\bar\chi(g))}{6}
=\frac{t(g)^3-t(g)}6.
$$

This is zero off the center and equals $1,-1$ at $g=1,-1$, respectively. Hence the twelve projective labels still give twelve orthogonal pure states, and projection onto these known states identifies the endpoint exactly. One ancillary qubit is therefore necessary and sufficient for three parallel calls in the ideal ordinary-channel model with the same retained endpoint, known input preparation and known output measurement.

For a normalized pure probe $\lvert\psi\rangle$ on the three queried qubits and any finite ancilla $A$, let $R=\operatorname{tr}_A\lvert\psi\rangle\langle\psi\rvert$ be the reduced density matrix of the queried qubits. Write the decomposition above as $U^{\otimes3}=\bigoplus_\alpha(I_{M_\alpha}\otimes D_\alpha)$, where $D_\alpha=\alpha U$, $M_\alpha$ is the multiplicity space, and $\Pi_\alpha$ is the orthogonal projection onto the corresponding isotypic block. Compress $R$ to that block, then take the partial trace over the multiplicity space to define $R_\alpha=\operatorname{tr}_{M_\alpha}(\Pi_\alpha R\Pi_\alpha)$. Then $f(g)=\operatorname{tr}(R U^{\otimes3}(g))=\sum_\alpha\operatorname{tr}(R_\alpha D_\alpha(g))$.

The output inner product is $f(q^{-1}q')$, so the Gram matrix for the twelve projective labels is the identity exactly when $f(\pm1)=\pm1$ and $f$ vanishes off the center. Finite-group matrix coefficient orthogonality gives

$$
R_\alpha=\frac2{24}\sum_{g\in H}f(g)D_\alpha(g)^\dagger=\frac2{24}\bigl(I_2+(-1)(-I_2)\bigr)=\frac{I_2}{6}.
$$

Conversely, if all three $R_\alpha$ equal $I_2/6$, then $f(g)=t(g)(1+\chi(g)+\bar\chi(g))/6=(t(g)^3-t(g))/6$, which satisfies precisely these Gram conditions.

For a random native-ray law, retain the same draw across all three calls within each ideal trial. The measurement returns that trial's full ray label with certainty. Fresh independent draws across trials then give label frequencies estimating the complete twelve-ray law. This extends the preceding cyclic-class readout to the full endpoint. The resource count belongs to the stated ideal channel model, with hardware realization requiring experimental validation of preparation, control and detection.

This real random-ray carrier cannot be replaced by arbitrary CPTP processes. The qubit reset channel $\mathcal E(\sigma)=\lvert0\rangle\langle0\rvert\operatorname{tr}\sigma$ has normalized Choi state $\lvert0\rangle\langle0\rvert\otimes I_2/2$ and purity $1/2$. The completely depolarizing channel has Choi state $I_4/4$ and purity $1/4$. Every unitary Choi vector has both marginals $I_2/2$, so both channels have acceptance $1/4$ against every unitary Choi projector. The twelve-reference inverse returns $I_4/4$ for both and cannot measure arbitrary process purity. For the classical unitary mixtures here, the Choi matrix in the $J(e_a)$ basis is exactly the real matrix $\rho$, which is why the purity formula applies.

**Independent means still compose.** `ARGUED` Take quaternion coordinate basis $e_0=1,e_1=i,e_2=j,e_3=k$, let $L_a$ be the real matrix of left multiplication by $e_a$, and set $C=\operatorname{diag}(1,-1,-1,-1)$. For second moments $R,S$ realizable by random rays define

$$
R\star S=\sum_{a,b=0}^3 R_{ab}L_a S L_b^{\mathsf T}.
$$

Unit real representatives serve only to expand homogeneous formulas. For independent $X,Y$, expand the outer product of $XY=\sum_a X_a L_aY$ and factor $\mathbb E(X_aX_bYY^{\mathsf T})$ by independence to obtain $\mathbb E P_{XY}=\rho_X\star\rho_Y$. This also proves positivity and trace one of the output. Three mutually independent inputs therefore satisfy

$$
\rho_{[X,Y,Z]}=(\rho_X\star C\rho_Y C)\star\rho_Z.
$$

Using three independent realizations, quaternion associativity proves associativity of $\star$, with identity $P_1$. When one input law is fixed, the map on the other input is an average of orthogonal conjugations from unit-quaternion left or right multiplication. Each term preserves Frobenius norm, so the triangle inequality makes its average contractive. Middle-slot conjugation $R\mapsto CRC$ is an isometry too. The twelve moments applied to a traceless difference give the mean-table metric

$$
d_{B,G}(R,S)=\frac G{\sqrt{12}}\|R-S\|_{\rm F}.
$$

Successively replacing the three independent inputs thus bounds output mean-table error by the sum of input mean-table errors. If both true tables and feasible mixed fits lie within reporting radii $\varepsilon_j$, the bound is again $2\sum_j\varepsilon_j$. Feasibility here means realizability by a probability law on the carrier. Fit existence and physical synthesis of the computed mean composition do not follow. Ordered associativity of means survives; identification of full laws and heap cancellation require separate checks.

**Cancellation depends on the joint sampling law.** `ARGUED` For every joint preparation $(X,Y,Z)$, bi-invariance gives the pathwise identity

$$
\kappa(XY^{-1}Z,Z)=\kappa(X,Y).
$$

Exact cancellation in this fidelity therefore holds if and only if $P_X=P_Y$ almost surely, irrespective of correlation with $Z$. If $X,Y$ are independent with common law $\mu$, their mean cancellation fidelity is $\mathbb E\operatorname{tr}(P_XP_Y)=t$, with mean score $B+Gt$ and deficit $G(1-t)$. Independent resets preserve exact cancellation precisely for a projectively deterministic preparation. Let $X$ be uniform on $[1],[i]$ and $Z=[1]$. Shared $Y=X$, independent $Y$, and $Y$ obtained by swapping $[1]\leftrightarrow[i]$ have identical marginal mean tables but cancellation fidelities $1,1/2,0$, respectively. Their outputs are, respectively, always $[1]$, uniform on the two rays, and always $[i]$. These are explicit constructed examples.

How does finite reporting error affect the independent-cancellation prediction? For RMS error at most $\varepsilon$, put $\eta=\varepsilon/G$ and

$$
\widehat t=\frac14+\sum_r\left(\frac{\widehat m_r-B}{G}-\frac14\right)^2.
$$

The ideal centered vector $p_r-1/4$ has squared norm $t-1/4\le3/4$, and the error vector has squared norm at most $12\eta^2$. Expanding the square and applying Cauchy-Schwarz yields $|\widehat t-t|\le6\eta+12\eta^2$. The corresponding score error is at most $6\varepsilon+12\varepsilon^2/G$; any additional output measurement needs its own budget. A certified upper bound strictly below one detects mixing. Finite nonzero error generally cannot certify exact purity.

**One joint scalar tests the retained bridge.** `ARGUED` Choose one of the twelve references uniformly, independently of $(X,Y)$, and use that same reference on both legs, retaining the outcome pair. `MODEL` Conditional on $X,Y,r$, comparator bits $B_X,B_Y$ are independent with click probabilities $\kappa(X,r),\kappa(Y,r)$. This requires repeatable access to the same classical realizations and the comparator resources. For $h=\mathbb E(B_XB_Y)$,

$$
c_\pi:=\mathbb E\kappa(X,Y)=12h-\frac12.
$$

Contract the fourth moment with $P_X,P_Y$ to obtain $\sum_r\kappa(X,r)\kappa(Y,r)=1/2+\kappa(X,Y)$, then take expectations. The three joint laws above give $h=1/8,1/12,1/24$. Reference labels may be erased after matching the reference within each pair. If the two legs instead redraw references independently and erase them, the product mean is always $1/16$ for every joint law. This statistic uses raw $\kappa$ comparator bits. For Pauli bits, independently randomize the six inputs and detection on the two legs conditional on $X,Y,r$. The ideal product mean $h_{\rm P}$ instead obeys $h_{\rm P}=2/9+4h/9$, hence $c_\pi=27h_{\rm P}-13/2$. Expand $(1+2\kappa(X,r))(1+2\kappa(Y,r))/9$ and use mean $\kappa=1/4$ on each leg to get this separate calibration.

`ARGUED` Return to the raw $\kappa$ comparison bits. When a native word of finite depth $d\ge1$ selects the reference line, the coordinate lines carry extra weight. Fix real unit inputs $x,y$. In each trial draw a fresh word from the six-prime phase Haar law and apply it to both inputs. Let $G$ be the orthogonal action of that word. Each detector performs one raw projection test against the fixed state $1=e_0$. Retain the two results as a pair. Conditional on their common [reference line in input coordinates](appendix-a-shell-projection.md#sec-ou-appa-hurwitz-angular-depth) $[G^{\mathsf T}e_0]$, the clicks are independent. Write $C_d$ for the probability that both detectors click, $\kappa=(x\cdot y)^2$, and $J=\sum_i x_i^2y_i^2$. The relative probe law mixes the uniform law on twelve lines with the uniform law on the four coordinate lines, the latter with weight $4^{-d}$. The mean click product on the coordinate basis is $J/4$, giving

$$
 C_d=(1-4^{-d})\frac{1+2\kappa}{24}+4^{-d}\frac J4,\qquad
 \kappa=16C_{d+1}-4C_d-\frac12 .
$$

Even exact probabilities at a single depth can conflate different inputs. At depth one the preparations $((e_0+e_1)/\sqrt2,(e_0-e_1)/\sqrt2)$ and $(e_0,(e_0+e_1+e_2+e_3)/2)$ have fidelities $0$ and $1/4$, respectively. Both give double clicks with probability $1/16$ and each detector clicks with probability $1/4$, so all four outcome probabilities agree. At depth two the double-click probabilities are $3/64$ and $1/16$, respectively. Repeating the paired preparation at each depth estimates the two probabilities used in the inversion. If the two double-click frequencies differ from their expectations by at most $\varepsilon_d,\varepsilon_{d+1}$, respectively, the absolute inversion error is at most $4\varepsilon_d+16\varepsilon_{d+1}$. [Two comparison bits at finite depth](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7325180006)

For the uniform twelve-line mean $h$, the error budget must control a joint quantity too. For $\kappa$ bits at setting $r$, suppose the two conditional click-rate errors are at most $a_{1r},a_{2r}$ and residual conditional covariance is at most $\gamma_r$ in absolute value. The actual product mean then differs from its ideal by at most $b_r=a_{1r}+a_{2r}+\gamma_r$, because the product of two $[0,1]$ probabilities changes by at most the sum of their errors. Include preparation bias in these bounds or in a joint-preparation-law error; marginal calibration alone cannot bound covariance. Set $b=(\sum_r b_r^2/12)^{1/2}$ and suppose the reported $h$ has error at most $s$. Cauchy-Schwarz and contractivity of clipping to $[0,1]$ give

$$
|\operatorname{clip}_{[0,1]}(12\widehat h-1/2)-c_\pi|\le12(b+s).
$$

For $n$ IID paired trials the product bit lies in $[0,1]$, so Hoeffding gives $s=\sqrt{\log(2/\xi)/(2n)}$ at confidence at least $1-\xi$. Pauli pairs use their own $b_{\rm P},s_{\rm P}$ with coefficient $27$. Multiplying by $G$ converts the recovered $c_\pi$ error to score error for $B+Gc_\pi$; add offset and gain uncertainties separately. Comparing it with the independent-cancellation prediction from twelve means requires adding both error budgets. Predeclare the uniform $\{[1],[i]\}$ preparation, coupling and total budget. Shared and independent bridges predict scores $B+G$ and $B+G/2$, whose intervals separate at common total radius strictly below $G/4$. An interval excluding the prescribed prediction refutes that preparation/control/readout contract. No hardware experiment is claimed here.

A retained classical draw label together with available inverse controls can specify reuse. Unknown Choi samples alone supply neither cloning nor inverse-process access. Signed lifts, paths, arbitrary bilateral processes and reference frames retain their own resource contracts. This raw-bit statistic shares no spectral sample; replacing it by a product of two RH spectral scores requires an additional conditional-correlation budget. The shared-endpoint repeated readings below address the separate task of recovering a full random law; this one joint scalar tests cancellation fidelity.

`ARGUED` Retaining the gate order allows a composition test on the spinor group itself. Fix an oriented path and its geometric time parameter. For every subinterval $[u,v]$ let $A_{u,v}$ be a measured unit quaternion, take $A_{u,u}=1$, and use chord distance $d(P,Q)=\|P-Q\|$. Suppose that for all $u<v<w$,

$$
d(A_{u,w},A_{v,w}A_{u,v})\le L(w-u)^q,\qquad q>1.
$$

As the largest step of an ordered partition tends to zero, its route product then converges to the unique transport $U_{u,w}$ satisfying $U_{u,w}=U_{v,w}U_{u,v}$ and $d(A_{u,w},U_{u,w})\le 2^q\zeta(q)L(w-u)^q$. Here $\zeta(q)$ comes from the convergent series $\sum_{k\ge1}k^{-q}$. This uses ordered refinement as in the noncommutative sewing lemma. [Original paper by Feyel, de La Pradelle and Mokobodzki](https://arxiv.org/abs/0706.0202)

On a segment of duration $h$ with $m\ge2$ subintervals, the combined lengths of the $m-1$ neighboring pairs sum to at most $2h$. One internal point can therefore be removed while merging two lengths totaling at most $2h/(m-1)$. Left and right multiplication by the remaining unit spinors are isometries. The whole ordered product changes by at most $L[2h/(m-1)]^q$. Repeated removal and summation give the stated constant. In any refinement of a partition of mesh $\delta$, summing this estimate on its subintervals bounds the total change by $2^q\zeta(q)Lh\delta^{q-1}$. Two partitions admit a common refinement, so all ordered products have the same limit on the complete unit spinor sphere. Splitting at any prescribed internal point and passing to the two limits gives exact composition. Any exact transport differing locally from $A$ by $O(h^q)$ has the same limit by successive replacement. This test requires a defect bound on ordered spinor readings. The prime-power observation of a scalar clock supplies a defect bound on its real displacement.

`ARGUED` A finite set of observation settings can test the ordered transport assumption. For one comparison of a direct interval with its two subintervals put $P=A_{u,w}$ and $Q=A_{v,w}A_{u,v}$. Measure both output directions using the [four calibrated Hopf gate settings](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-four-native-hopf-gain) and write $\Delta$ for the largest of the four vector chord differences. Also take an AXIOM-Ω reading $\kappa_\Omega(P,Q)=(1+\langle P,Q\rangle)/2$. If its error interval lies entirely above $1/2$, the chord distance of the two **signed** spinors obeys

$$
d(P,Q)\le \sqrt{3/2}\,\Delta .
$$

The projective angle $\theta=\arccos|\langle P,Q\rangle|$ in body coordinates satisfies $\sin\theta\le\sqrt3\,\Delta/2$. The scalar reading fixes the positive sign of the inner product, so $d(P,Q)=\sin\theta/\cos(\theta/2)\le\sqrt2\sin\theta$. If each vector reading has chord error at most $\epsilon$, use the largest measured difference plus $2\epsilon$ in place of $\Delta$. If this observational upper bound is at most $M(w-u)^q$ across all subinterval comparisons, with $q>1$ and the positive signs certified throughout, the preceding ordered-composition estimate holds with $L=\sqrt{3/2}\,M$. All four vector settings give identical outputs for $P$ and $-P$. The scalar test resolves this ambiguity in signed transport.

`ARGUED` On small arcs the required instrument precision can be compared directly for scores and directions. Fix a known reference $P$ and use measurements to choose between candidate endpoints $P,Q$. Suppose their inner product is nonnegative and their signed chord difference is $d\in(0,\sqrt2]$. An AXIOM-Ω score against the reference alone predicts $1$ and $1-d^2/4$. With arbitrary additive scalar errors, the two intervals of radius $\epsilon$ are disjoint exactly when $\epsilon<d^2/8$.

For the four Hopf vector settings above, allow each measured vector to lie in a three-dimensional Euclidean error ball. At least one setting separates the predicted vectors by $2d\sqrt{1-d^2/4}/\sqrt3$ or more, since $\sin\theta=d\sqrt{1-d^2/4}$. A per-setting error radius below $d\sqrt{1-d^2/4}/\sqrt3$ therefore distinguishes the candidates for every choice of axes. The attaining axes for the four settings make the worst-case threshold exact. Once all corresponding error balls meet, the midpoints of the predicted vector pairs give a record compatible with both candidates. To resolve an endpoint difference $d\asymp h^q$, the admissible error of a score alone scales as $h^{2q}$, while the four vector error radii on a known hemisphere scale as $h^q$.

`ARGUED` Can two splits identify the full signed transport of a spinor clock that depends only on duration? In a common calibrated frame, read a continuous unit quaternion $U(t)$ or a continuous lifted pair $U(t)=(L(t),R(t))$ for the bilateral action $z\mapsto Lz\bar R$ of §38.18. Take $U(0)=1$. Use quaternion chord distance in each factor and the maximum for a pair, denoting this bi-invariant metric by $d$. Suppose at every $0<h\le T$ the distances from $U(h)$ to both $U(h/2)^2$ and $U(2h/3)U(h/3)$ are at most $Hh^q$ with $q>1$. Then there is a unique constant generator $A$, a pure imaginary quaternion in each spinor factor, such that

$$
d(U(t),e^{tA})\le E_t,\qquad E_t=Ht^q/(1-2^{1-q}).
$$

In each factor every nontrivial rotation of the exact clock is about a fixed axis. The two bilateral generators can have different axes and rates. At any durations $s,t\in[0,T]$, the measured values must also satisfy $d(U(s)U(t),U(t)U(s))\le2(E_s+E_t)$, since replacing both readings in each product by their exact values gives equal products. If each arm specifies its own axis, the reading depends on the arm label as well as the duration.

Bi-invariance gives $d(P^n,Q^n)\le n d(P,Q)$. Consecutive terms of $U(t/2^j)^{2^j}$ therefore differ by at most $Ht^q2^{-j(q-1)}$. They converge uniformly on $[0,T]$ to a continuous $V(t)$ with error bound $E_t$, and $V(2u)=V(u)^2$. The two splits give $d(U(3u),U(u)^3)\le H[(3u)^q+(2u)^q]$. Apply this at $u/2^j$ and take the $2^j$th powers. As $j\to\infty$ this yields $V(3u)=V(u)^3$, with all arguments within the horizon. Near the origin take the principal logarithm $X(t)=\log V(t)$ in each factor. Shorten the interval so that $3\|X(t)\|<\pi$. Then $X(nu)=nX(u)$ for $n=2,3$ when $nu$ lies in this interval. As a continuous function of $\log t$, the ratio $X(t)/t$ extends to the line by its period $\log 2$. Its incommensurate period $\log 3$ then forces a constant value $A$. Repeated doubling gives $V(t)=e^{tA}$ on the entire horizon. Any one-parameter subgroup within $O(t^q)$ of $U(t)$ has the same dyadic limit and hence the same generator.

`ARGUED` Comparing only real parts can miss a changing axis throughout this experiment. Choose angular units with $0<T\le1$ and set $U(0)=1$. For positive durations put

$$
U(t)=\cos t+n(t)\sin t,\qquad
n(t)=i\cos\phi(t)+j\sin\phi(t),\qquad
\phi(t)=2\pi\log_2(t/T).
$$

The axis varies with scale while $U$ stays continuous at zero. Since $n(2u)=n(u)$, the equal split holds exactly for the spinors. The product in the $1:2$ split has the same real part $\cos(3u)$ as the direct reading. Both tests thus agree in their real parts and squared real parts at every duration. Yet $U(T)$ and $U(2^{-1/4}T)$ rotate about $i,-j$ respectively, giving chord distance $2\sin T\sin(2^{-1/4}T)>0$ between their two product orders. A continuous record of the entire rotation action can be lifted with its signs along the interval once the lift at the identity has been chosen. This recovery uses the full rotation reading.

## D.7.1 How do shared-endpoint readings recover the endpoint law and its coupling to displacement? {#spinor-ou-native-random-clock-moments}

`ARGUED` Allow a run to produce a random spinor. Use gate words from §38.18 to implement left multiplications $z\mapsto qz$, start at the identity, and take independent jumps at Poisson times of rate $\lambda>0$. Each word is a prepared operation and the rate is measured in geometric clock time. The first clock samples its jump uniformly from $Q_8=\{\pm1,\pm i,\pm j,\pm k\}$. The second samples uniformly from the other $16$ Hurwitz units $(\pm1\pm i\pm j\pm k)/2$. Both clocks obey exact independent convolution at every split. The [native gate generators and their quotient group](ch03-s04-poisson-preparations-and-clock-readouts.md) give the finite group used by these operations.

Both jump laws have zero coordinate means and zero cubic moments, and both second-moment matrices are $I_4/4$. Every coordinate polynomial of degree at most three therefore has the same expectation. Conditional on the jump count, the total product is linear in the coordinates of each factor separately. Integrating one factor at a time and then averaging over the count gives the same moment equalities at any terminal time. These include the mean of every signed AXIOM-Ω score and every mean Hopf direction. Suppose an instrument makes at most three conditionally independent binary measurements of one random endpoint, with positive-outcome probability $(1+\langle q,e\rangle)/2$ for each chosen unit reference $e$. The conditional probability of a specified outcome history is a polynomial of degree at most three. The references may depend on earlier outcomes because a specified history fixes those choices. Three such readings therefore leave the two clocks indistinguishable.

Four readings of the same endpoint suffice. Put $P(q)=\sum_{\ell=0}^3 q_\ell^4$. Choose one of the four coordinate references uniformly and take four conditionally independent $\pm1$ readings against it. The conditional mean of their product, averaged also over the chosen reference, is $P(q)/4$. On $Q_8$ one has $P=1$, while on the other Hurwitz units $P=1/4$. The first clock stays in $Q_8$. In the three-element quotient each jump of the second clock moves equally often to either other state. The probability of the identity coset satisfies $p'_0=\lambda(1-3p_0)/2$, $p_0(0)=1$. Hence the difference between the mean values of $P$ for the two clocks at time $t$ is

$$
\frac{1-e^{-3\lambda t/2}}2 .
$$

This gap is positive at every $t>0$. If the endpoint is independently redrawn before each binary measurement, the joint law of the four outcomes is again determined by the individual means. Thus four readings of the same random endpoint are minimal for distinguishing these two exactly composable clocks in the stated readout model.

<a id="ou-native-sampled-lift-kernel"></a>

**How much of a hidden lift survives a gap in the ray record?** `MODEL` Start at a signed Hurwitz unit $x$. At each step draw uniformly among native addresses whose action has signed overlap $1/2$ with the current state. The $24$ units are the eight signed coordinate vectors and the sixteen vectors $(\pm1,\pm1,\pm1,\pm1)/2$. Each vertex has eight neighbors of overlap $1/2$. Trying the $64$ bilateral gates shows that exactly three addresses reach each neighbor. Every accepted step costs $K\log2$. For a reachable ray $[y]$ after $m\ge1$ steps, the signed output is $\sigma y$ for a chosen representative $y$. Its conditional mean sign is
$$
\mathbb E[\sigma\mid x,[y],m]=2^{2-m}\,x\cdot y.
$$
In particular a return to $[x]$ after three steps has probability $1/4$ of ending at $-x$. After $m\ge2$ steps this conditional probability is $(1-2^{2-m})/2$. The signed start, sampling rule and elapsed step count are part of this inference.

`ARGUED` Let $A$ be the adjacency matrix of the overlap-$1/2$ graph and $J$ exchange antipodes. For fixed $x,y$, let $S_m,D_m$ be the sum and difference of the entries of $A^m$ from $x$ to $y,-y$. The ray graph has three parts of four vertices each. The coordinate rays form one part. Among rays with all components $\pm1/2$, their sign product gives the other two parts. A ray has one lifted neighbor over each ray outside its part and none inside. For $m\ge1$, diagonalizing this complete tripartite adjacency gives $S_m=(8^m+2(-4)^m)/12$ within a part, and $S_m=(8^m-(-4)^m)/12$ across parts. Indeed the constant mode has eigenvalue $8$, the two independent differences of part means have eigenvalue $-4$, and vectors with zero mean in every part are killed in one step.

For the signed difference, counting two-step neighbors gives $(A^2-2A-8I)(I-J)=0$. This identity can be checked from the displayed $24$ vertices by counting their common neighbors: the differences between targets $y$ and $-y$ are $8,2,0,-2,-8$ for $x\cdot y=1,1/2,0,-1/2,-1$, respectively. Hence $D_{m+2}=2D_{m+1}+8D_m$ with the directly known $D_0,D_1$. At $y=x$ this yields $(4^m+2(-2)^m)/3$, at $x\cdot y=1/2$ it gives $(4^m-(-2)^m)/6$, and at $x\cdot y=0$ it gives zero. Negating $y$ changes the sign. Division by $S_m$ gives the conditional mean.

If exact rays are retained at several gate boundaries, choose representatives $y_0=x,y_1,\ldots,y_k$ and let $m_j$ be the positive number of steps across gap $j$. For a record of positive probability the final sign, relative to $y_k$, has conditional mean $\prod_{j=1}^k 2^{2-m_j}(y_{j-1}\cdot y_j)$. The chance of the next ray is the same from either starting lift, so successive conditional sign means multiply by the Markov property. Changing any intermediate representative changes two signs in this expression. In particular one observed pair of orthogonal rays erases the terminal sign bias, while observing every boundary recovers the lift exactly.

**Where should the available ray snapshots be placed?** Fix a total of $M$ steps and exactly $k$ positive gaps in this random walk. Require an exact ray reading at the last step. The objective is the probability of correctly predicting its lift sign, averaged over all runs. For a single gap of $j\ge1$ steps, let $b_j$ be the mean absolute conditional sign bias after reading the endpoint ray. The tripartite counts give
$$
b_j=2^{2-j}\frac{5-2(-1/2)^j}{12}.
$$
The absolute inner product with the initial state is $1$ on its own ray, zero on the three others in its part and $1/2$ on each of the eight outside. Weighting these values by $S_j/8^j$ gives the formula, independent of the starting ray. For prescribed gaps $m_1,\ldots,m_k$, successive conditioning gives mean absolute terminal bias $\prod_j b_{m_j}$. The optimal mean success probability is therefore $(1+\prod_j b_{m_j})/2$, achieved by predicting the more probable sign.

The best schedule has $k-1$ single-step gaps and one gap of length $M-k+1$. Put $F(j)=5-2(-1/2)^j$. If $m,n\ge2$, replacing those two gaps by $1,m+n-1$ preserves the powers of two in the product. Its remaining factors increase strictly since $F(m)F(n)\le(21/4)^2<6(39/8)\le F(1)F(m+n-1)$. Iterating gives the claim. Allowing the next waiting time to depend on past ray readings gives the same optimum under the fixed time and snapshot budgets. Given the record so far, the expected absolute bias factor from the next gap of length $j$ is always $b_j$. Backward induction makes the best remaining factor a function only of the remaining steps and gaps. For six steps and three gaps, the evenly spaced schedule $(2,2,2)$ gives mean absolute bias $27/512$, while $(1,1,4)$ gives $52/512$. This is a mean-success criterion for the specified transition probabilities and observation times.

<a id="ou-native-return-checkpoint-placement"></a>

**When should the rays be sampled if only returns to the starting ray are scored?** Use the [random walk with a hidden lift](#ou-native-sampled-lift-kernel). Fix $M\ge2$ total steps and $k$ positive gaps, start at the known lift $x$ and retain runs ending on $[x]$. Let $B$ be the adjacency matrix of the complete tripartite graph with four rays per part, writing $x$ for the ray index $[x]$. After a gap of $m$ steps, the absolute differences between positive and negative lift counts form the matrix
$$
K_m=d_m I+n_m B,\qquad
d_m=\frac{4^m+2(-2)^m}{3},\qquad n_m=\frac{4^m-(-2)^m}{6}.
$$
For fixed gaps $m_1+\cdots+m_k=M$, write $A$ for the mean absolute sign bias conditional on returning. Multiplying the gap counts and summing over intermediate rays gives $A=(K_{m_1}\cdots K_{m_k})_{xx}/(B^M)_{xx}$. The denominator counts every return path. The numerator sums the absolute difference of terminal sign counts separately for each visible record. Predicting the more probable sign gives mean accuracy $(1+A)/2$.

With one intermediate sample, every placement gives $A=2^{2-M}$, the same accuracy as the endpoint alone. The intermediate ray can change the confidence of a prediction, but the product of the two inner products is a square and one may always predict a positive sign. For $k\ge3$, the optimal gaps are precisely $k-1$ single steps and one gap of length $M-k+1$, in any order. For example, at $M=6$ the gaps $(1,1,4)$ give accuracy $6/11$, and the evenly spaced $(2,2,2)$ give $47/88$.

`ARGUED` Replacing gaps $m,n$ by $1,m+n-1$ gives
$$
B K_{m+n-1}-K_mK_n=\tfrac18 d_m d_n (B^2-2B-8I).
$$
Replace $B$ temporarily by a variable $z$. Both polynomials vanish at $z=4,-2$ since $d_j+n_j z=z^j$ at those two points. The constant coefficient gives the identity. The matrix in parentheses is zero on the diagonal, $8$ between distinct rays of the same part and $2$ across parts. The replacement therefore increases or preserves each entry. With exactly two gaps the diagonal always equals $8n_{M-1}=d_M$. If there is at least one other gap and $m,n\ge2$, the remaining factors give positive weight to a walk from the starting ray to a different part. The replacement then strictly increases the return diagonal. Repeating it determines all optimal fixed schedules.

The same fixed schedule attains the highest accuracy when the next waiting time can depend on the rays seen so far. For the specified terminal ray $[x]$, let $V(t,r)$ be the column of optimal unnormalized numerators with $t$ steps and $r$ gaps remaining. Each past record scales the future signed count difference by a common factor. The last gap gives $V(t,1)=K_t e_x$. Backward induction takes the componentwise maximum of $K_jV(t-j,r-1)$ for $1\le j\le t-r+1$. The matrix inequality and commutation of the factors give $V(t,r)=B^{r-1}K_{t-r+1}e_x$ by induction. Taking a single step each time until the last gap attains this value at every intermediate ray.

<a id="ou-native-return-single-snapshot-confidence"></a>

**When does a single intermediate reading reveal the most about the terminal sign?** Use the same [return-conditioned experiment](#ou-native-return-checkpoint-placement) with $M\ge4$. Read the ray after $m$ steps, leaving $n=M-m\ge1$ steps. Every path takes $M$ steps and costs $MK\log 2$ on the clock. Put $\beta=2^{2-M}$, $W_j=(B^j)_{xx}=[8^j+2(-4)^j]/12$ and $a=W_mW_n/W_M$. When the intermediate ray is $[x]$, one of the three other rays in its part, or one of the eight outside its part, the posterior sign means are $4\beta,0,\beta$, respectively. These cases have conditional probabilities $a,3a,1-4a$. This follows from the squared intermediate overlap and the two gap counts. The mean prediction accuracy is constant across schedules and the variance of the posterior mean is $12a\beta^2$.

Put $\lambda=4a$. With probability $\lambda$ the reading splits the original mean $\beta$ into $4\beta$ and $0$ in proportions $1:3$. Thus a larger $\lambda$ can simulate any smaller one. Report either split outcome as neutral with probability $1-\lambda_{\text{small}}/\lambda_{\text{large}}$. The erased outcomes together have sign mean $\beta$. To reproduce the individual output ray, draw uniformly inside the reported category. Distinct values of $\lambda$ give a strict ordering because random processing of a reading cannot increase the variance of its posterior mean.

At fixed $M$, $a$ is proportional to $(1+2r^m)(1+2r^n)$ for $r=-1/2$, so it suffices to maximize $r^m+r^n$. For even $M$, two even gaps give a positive sum maximized at the outer pair $(2,M-2)$ by strict convexity of $2^{-m}+2^{m-M}$. For odd $M$, writing $j$ for the even gap gives $2^{-j}-2^{j-M}$, strictly decreasing in $j$. The most informative reading is therefore exactly two steps from either end. One step from either end gives $a=0$. For example, at $M=6$ the gaps $(1,5),(3,3),(2,4)$ give $\lambda=0,2/11,6/11$, respectively. All three have mean prediction accuracy $17/32$. These probabilities count equally likely paths. A coherent path integral requires assigning a complex amplitude with a specified phase to each path and summing those amplitudes.

<a id="ou-native-spectral-midpoint-lift"></a>

**When can a midpoint ray help a spectral detector read the lift sign?** `MODEL` In the fixed-overlap native walk above, retain records that return to their initial ray $[x]$ after four steps, at clock time $T=4K\log 2$. Let $\sigma$ be the final sign relative to the signed start. Read the midpoint ray $[y]$ from the same realized classical gate word, for example by replaying the recorded gates on a separately prepared copy of the initial state. At fixed word the midpoint readout acts on a separate system from the final coherent probe. [Equal-time loops and the two-sector readout](ch03-s04-s02-four-leg-orthogonal-routes.md)

`ARGUED` The ray graph is complete tripartite with four vertices per part. There are $8$ two-step routes to each vertex in the starting part and $4$ to each vertex outside it. Multiplying counts for the outward and return legs gives $4\cdot8^2+8\cdot4^2=384$ returns. The midpoint is the starting ray, another ray in its part, or a ray outside it with probabilities $1/6,1/2,1/3$. Multiplying the two-step lift kernels gives a conditional mean sign $b=\langle x,y\rangle^2$, hence $1,0,1/4$ in these three cases. Knowing only the terminal ray gives $b=1/4$.

`MODEL` Give a balanced two-sector probe relative phase $\sigma e^{igT\Gamma}$. Draw a signed zero ordinate $\Gamma$ independently of the gate word in each trial, and put $F=\mathbb E e^{igT\Gamma}$ and $c=|F|$. Conditional on $\sigma$, the probe has diagonal entries $1/2$ and lower off-diagonal entry $\sigma F/2$. The difference of the two sign states weighted by their prior probabilities has eigenvalues $(b\pm c)/2$. Projecting onto its positive eigenspace gives optimal sign success $(1+\max(b,c))/2$. Averaging over the three midpoint classes and subtracting the success with the terminal probe alone gives the gain

$$
G(c)=
\begin{cases}
c/4,&0\le c\le 1/4,\\
(1-c)/12,&1/4\le c\le1.
\end{cases}
$$

With the midpoint alone one may always guess the positive sign, giving mean success $5/8$. At every intermediate coherence $0<c<1$ the midpoint helps decide when to trust the spectral probe. An equally weighted pair of actual zero ordinates $\pm\gamma$ with $\gamma>0$ and gain $g=\arccos(1/4)/(T\gamma)$ gives joint success $11/16$, compared with $5/8$ for the probe alone. The frozen theorem locates the zeros on the critical line. The choice of ordinate, its preparation weights and the phase coupling belong to the experiment. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

`ARGUED` The [four readings of a shared endpoint](#spinor-ou-native-random-clock-moments) also recover an arbitrary random endpoint law on the native orbit. Use each of the $24$ signed Hurwitz units as a reference $e$. For every possible endpoint $q$, the score coordinate $x=\langle q,e\rangle$ takes only the values $-1,-1/2,0,1/2,1$, with $x=1$ exactly at $q=e$. On these five values the point indicator is the polynomial

$$
\mathbf{1}_{q=e}=\frac23(x+1)x(x^2-1/4).
$$

For four conditionally independent signed binary readings $Y_1,\ldots,Y_4$ of a shared endpoint, the conditional mean of the product of the first $k$ outcomes is $x^k$. Substitute these products in the expanded polynomial and average over independently prepared records to estimate the point mass $\Pr(q=e)$ without bias. If two clocks differ by at most $\eta$ in each product mean at every reference, each point mass differs by at most $5\eta/3$ and their total variation distance is at most $20\eta$. This propagates errors deterministically. Finite samples also require statistical error bounds on the product means. When only signed binary readings with linear conditional mean $\langle q,e\rangle$ are allowed, the preceding pair of native jump clocks shows that recovering an arbitrary signed endpoint law requires four readings of the same endpoint in the worst case.

`ARGUED` How are the displacement $X$ and the native spinor $Q$ coupled in the same trial? For each signed reference $e$, the target is the measure $\nu_e(A)=\Pr(X\in A,Q=e)$, or the difference of two such measures when comparing routes. Smooth the displacement with a centered Gaussian density $G$ of variance $g>0$ and write $m(\xi)=e^{-g\xi^2/2}$. Given $(X,Q)$, take conditionally independent binary readings with conditional mean $\langle Q,e\rangle$. With the [two calibrated prime weights](ch03-s04-s09-s01-prime-jump-calibration.md#jump-mangoldt-probe-stability) $\beta\in\{a,b\}$, measure the complex amplitudes at every real frequency,

$$
H_{\beta,k}(\xi)=P_\beta(\xi)m(\xi)\,\mathbb E\!\left[e^{i\xi X}\prod_{j=1}^kY_j\right],
\qquad 0\le k\le4 .
$$

Order zero uses the empty product. The displacement phase and the binary readings come from one record, with an independent prime probe. Let $(c_1,c_2,c_3,c_4)=(-1/6,-1/6,2/3,2/3)$ be the coefficients of the preceding point indicator. After conditional averaging, the polynomial retains the displacement phase exactly on records with $Q=e$. Hence

$$
\widehat{G*\nu_e}(\xi)=
\frac{\sum_{k=1}^4c_k(2H_{b,k}(\xi)-H_{a,k}(\xi))}
     {2P_b(\xi)-P_a(\xi)} .
$$

Fourier inversion gives each of the $24$ smoothed components. The formula also applies to differences between route readings. For a fixed $e$, suppose the sum of the squared $L^2(d\xi/(2\pi))$ norms of the errors in $H_{\beta,k}$ is at most $E^2$. Then the $L^2(dx)$ error in $G*\nu_e$ is at most $\sqrt{85/18}\,E/0.02629$ by Plancherel, the two-prime response bound and $5\sum_k c_k^2=85/18$.

For example, let $N_t$ count Poisson jumps of rate $\lambda>0$ and let $X_t$ be the sum of independent fair $\pm1$ displacements at those jumps. One clock uses $Q_t=(-1)^{N_t}$. The other uses $Q_t=(-1)^{N'_t}$, where $N'_t$ is a Poisson count of the same rate independent of the entire displacement process. Each clock has stationary independent joint increments across arbitrary splits. Their displacement marginals agree at every duration, as do their spinor marginals. At $\xi=\pi$ and $e=1$, however, $e^{i\pi X_t}=(-1)^{N_t}$. The mixed moment $\mathbb E[e^{i\pi X_t}Y_1]$ is $1$ for the first clock and $e^{-4\lambda t}$ for the second because the mean Poisson parity sign is $e^{-2\lambda t}$. The joint readings therefore distinguish these couplings for every $t>0$.

`ARGUED` Even when both marginal experiments pass exactly at every split, joint readings can have two distinct refinement limits. Denote the preceding shared-count and independent-count joint laws by $A_t,B_t$. For an increment of duration $0<t\le T$, choose $A_t$ with probability $w(t)=[1+\cos(\pi\log_2(t/T))]/2$ and $B_t$ otherwise. Make these choices independently on different legs. This increment family is weakly continuous and tends to the identity increment at zero. Both marginals are independent of $w$. Hence every broken route has the same complete prime-displacement readout and the same readings in every separate spinor setting as the direct path. On a path of total duration $T$, take $2^j$ equal increments. At even levels each increment uses $A$, so the joint terminal law is exactly $A_T$. At odd levels each uses $B$, giving exactly $B_T$. Combining the displacement phase at $\xi=\pi$ with a signed spinor reading on the same record leaves a mixed-moment gap of $1-e^{-4\lambda T}$ between the two subsequences. Gaussian displacement smoothing of variance $g$ multiplies this difference by $e^{-g\pi^2/2}$ and it stays positive. Joint observations thus supply a separate condition when testing equivalence under path refinement.

`ARGUED` Let $H$ be the group of $24$ native spinors and $K_t$ the joint law on $\mathbb R\times H$ at duration $t$, with $K_0=\delta_{(0,1)}$. For independent legs the displacements add and the later spinor multiplies the earlier one on the left. From the component readings above define $d_g(K,J)^2=\sum_{e\in H}\|G*(K_e-J_e)\|_2^2$. Convolution on either side by any probability law contracts this distance. Each left or right group translation shifts the real coordinate and permutes the spinor components, preserving the norm. Probability convolution averages these isometries, and Gaussian smoothing on the real coordinate commutes with each translation.

On $0\le t\le T$, assume centered displacement of variance at most $Dt$ and weak continuity of the joint law at zero. If $d_g(K_h,K_t*K_s)\le Ch^q$ for every $s,t>0$ with $h=s+t\le T$, where $q>1$, then a unique exact joint convolution clock $\bar K$ lies within $O(t^q)$ of $K$ near zero, with

$$
d_g(K_t,\bar K_t)\le \frac{Ct^q}{1-2^{1-q}} .
$$

If $K$ is weakly continuous on the entire interval, it suffices to test the equal split and the short-leg-first $1:2$ split at **every** total duration.

Put $A_j(t)=K_{t/2^j}^{*2^j}$. Contraction on both sides bounds the change between successive levels by $Ct^q2^{-j(q-1)}$. The real coordinate of each convolution power has variance at most $Dt$, and $H$ is finite, so the powers are uniformly tight. Along any weakly convergent subsequence their component densities after Gaussian smoothing converge to the same $L^2$ limit, by Gaussian-weighted dominated convergence of the Fourier transforms. The Gaussian multiplier is everywhere nonzero, identifying a unique limiting joint law $\bar K_t$. Summing the level errors gives the bound. Substitution of the $2^j$ short increments of another exact clock costs $O(t^q2^{-j(q-1)})$, proving uniqueness.

When all splits are tested, merge adjacent legs in their original order. Among $n$ legs of total duration $h$ some adjacent pair has combined duration at most $2h/(n-1)$. Successive mergers down to a single leg cost at most $C_qCh^q$, where $C_q=2^q\sum_{m\ge1}m^{-q}$. A partition of total duration $t$ and maximum step $\delta$ therefore differs from any refinement by at most $C_qCt\delta^{q-1}$. Comparing through common refinements gives the same dyadic limit for all vanishing meshes. Refining the two legs separately gives $\bar K_{s+t}=\bar K_t*\bar K_s$. The approximation bound at zero, tightness and weak continuity of $K_t$ give $\bar K_t\Rightarrow\delta_{(0,1)}$.

For the two-ratio test, the $A_j(t)$ are continuous in $d_g$ and converge uniformly. Tightness and injectivity of Gaussian smoothing make $\bar K_t$ weakly continuous. Halving gives $\bar K_{2u}=\bar K_u^{*2}$. Splitting into $u,2u$ and halving the longer leg costs at most $C[(3u)^q+(2u)^q]$. Replacing $2^j$ factors this way at scale $u/2^j$ costs a vanishing amount, giving $\bar K_{3u}=\bar K_u^{*3}$. Fix a real frequency $\xi$, let $L_Q$ permute the basis indexed by $H$ by left multiplication, and put $M(t)=\mathbb E_{\bar K_t}[e^{i\xi X}L_Q]$. This continuous matrix starts at $M(0)=I$ and satisfies $M(nu)=M(u)^n$ for $n=2,3$ and $nu\le T$. Take the principal matrix logarithm near zero and shorten the interval so that $3\|\log M(u)\|<\pi$. Then $\log M(nu)=n\log M(u)$. In logarithmic time the continuous ratio $\log M(u)/u$ extends by its period $\log 2$ and has the incommensurate period $\log 3$, so it is a constant matrix $A_\xi$. Repeated doubling gives $M(t)=\exp(tA_\xi)$ throughout the interval. Applying this matrix to the basis vector at the identity recovers all component Fourier transforms. Thus $M(s+t)=M(t)M(s)$ identifies the ordered joint convolution at each split.

`ARGUED` If binary Hopf direction measurements are available as well, the required depth on one endpoint drops to two. Fix a signed reference $e$ and retain $x=\langle q,e\rangle$. Choose a body axis $u$ uniformly from $i,j,k$. Analyze $q u\bar q$ along the reference output $e u\bar e$ with a binary reading $Y$ whose conditional mean is the dot product of the two directions. [Three native settings](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#ou-four-native-hopf-gain) implement these body axes using input axis $i$, the empty instruction and $30030,462$, with the known left rotation undone. Averaging over the chosen axis gives one third of the trace of the relative rotation,

$$
\mathbb E(Y\mid q)=(4x^2-1)/3.
$$

Thus $V=(1+3Y)/4$ estimates $x^2$ without bias. Use the direction reading $Y$ first. For the second reading flip an independent fair coin. Either repeat the direction reading of the same endpoint with a fresh random axis and set $W=V'$, or take a signed AXIOM-Ω reading of that endpoint and let $W=\pm1$ have conditional mean $x$. The measurements are independent given the endpoint and the settings. Hence

$$
\mathbb E(YW\mid q)=\frac{(4x^2-1)(x^2+x)}6=\mathbf{1}_{q=e}.
$$

Each reference requires the mean of just one product taking values in $[-1,1]$. The two jump clocks above give identical outcome probabilities for any single signed score or binary direction measurement, since these depend on the spinor coordinates through polynomials of degree at most one or two respectively. Thus two readings of a shared endpoint are necessary and sufficient for recovering arbitrary native endpoint laws in this enlarged readout model.

`ARGUED` The preceding experiment recovers sampling information from spinor endpoints. If the instrument can also record a label derived from the random gate, how many bits suffice to distinguish two measurement routes of equal duration? Compare one unread Lüders weak measurement along $i$ with two in succession along $i,j$. Each measurement retains a fraction $0\le\lambda\le1$ of the transverse Bloch components. Both routes then use the same sampling rule, choosing uniformly among the eight native right rotors $q_s=(1+s_1 i+s_2 j+s_3 k)/2$ and applying $R_s:w\mapsto q_s w\bar q_s$ to the spin. The left trigram is also sampled independently and uniformly. The classical label is a fixed function of the gate identifier, independent of the spin input. With at most $b$ retained bits, the maximum unhalved diamond distance between the joint output channels is

$$
D_0=0,\qquad D_1=\frac{1-\lambda}{\sqrt2},\qquad D_2=1-\lambda.
$$

Before the random gate, the first route minus the second annihilates the identity and has Bloch matrix $(1-\lambda)M$, where $M=\operatorname{diag}(1,0,\lambda)$. The eight rotations form two groups that cycle the three coordinate axes in opposite directions. Within each group, the four sign patterns come from composing the same cycle with the four orientation-preserving coordinate sign changes, so each group has mean zero. For $w=(x,0,z)$ the off-diagonal products also cancel within each group. The two group averages have diagonals $(z^2,x^2,0)$ and $(0,z^2,x^2)$, giving

$$
\mathbb E_s[(R_sw)(R_sw)^{\mathsf T}]=\tfrac12\operatorname{diag}(z^2,x^2+z^2,x^2).
$$

With zero bits the average difference vanishes. Write a one-bit label as $f\in\{-1,1\}$, allowing it to depend on both trigrams. Since the unlabelled average vanishes, the two classical output blocks have Bloch matrices $\pm(1-\lambda)A/2$, where $A=\mathbb E[f R_s M]$ and the expectation is over both trigrams. For any unit input direction $v$ and unit analyzer $n$, apply Cauchy–Schwarz and the displayed identity with $w=Mv$ to obtain $|n\cdot Av|\le\lVert w\rVert/\sqrt2\le1/\sqrt2$.

This matrix bound also controls discrimination with an ancillary system. A real Bloch matrix of rank at most two can be brought to $\operatorname{diag}(a,c,0)$ by input and output rotations, with $a\ge|c|$. For a difference map that annihilates the identity, this diagonal map is a signed sum of the identity and the three Pauli conjugations with respective coefficients $(a+c,a-c,-a+c,-a-c)/4$. Their absolute values sum to $a$, and a pure state along the first axis attains $a$. Thus the diamond norm equals the largest singular value. The trace norms of the two classical output blocks add, yielding the one-bit upper bound $(1-\lambda)/\sqrt2$. The same argument gives the pre-gate difference norm $1-\lambda$. Drawing the gate and attaching its label is shared channel postprocessing, so this bounds every label budget.

For input polarized along $i$, the direction $R_s i$ takes the values $\pm j,\pm k$ with equal probabilities. One bit records the sign of its projection on $(j+k)/\sqrt2$. Measuring along that axis and correcting the outcome by the recorded sign gives a polarization difference of $(1-\lambda)/\sqrt2$. Two bits record the signed direction itself, and measuring along it gives $1-\lambda$. With equal priors, the optimal single-trial success probability is therefore $1/2+D_b/4$. [Hand derivation for random right gates and classical labels](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7289078969)

`ARGUED` Once all gate labels are discarded, can two output spins alone distinguish the equal-duration routes? Prepare each input independently in the $+i$ eigenstate. For a given right rotor, the output is $\rho_t(n)=(I+t\sigma_n)/2$, where $\sigma_n$ is the Pauli observable along $n=R_s i$. The one- and two-measurement routes have $t=1,\lambda$, respectively. Averaging over the four equally likely directions $n\in\{\pm j,\pm k\}$ gives $I/2$ for either single output.

For the second input, reuse the first gate with probability $q$ and otherwise draw a fresh gate independently and uniformly. Independent draws give $I/4$. When the gate is reused, expanding $\rho_t(n)^{\otimes 2}$ and averaging over directions cancels the linear terms, leaving $I/4+t^2(\sigma_j\otimes\sigma_j+\sigma_k\otimes\sigma_k)/8$. The Pauli products commute and their sum has spectrum $2,0,0,-2$, so the trace norm of the difference between the two averaged states is $q(1-\lambda^2)/2$. The optimal equal-prior success probability is $1/2+q(1-\lambda^2)/8$. Separate measurements of both spins along $j$ attain it. The expected product of the signs is $q/2$ for the first route and $q\lambda^2/2$ for the second, so choose the one-measurement route when the signs agree and the two-measurement route when they differ. For example, $\lambda=4/5$ and $q=3/5$ give success probability $527/1000$. For $q>0$ and $\lambda<1$, two copies are the minimum needed to beat random guessing with these fixed preparations.

If all $N$ inputs reuse a single unknown gate, test whether the total spin lies in the fully symmetric subspace and choose the one-measurement route when it does. The pure tensor power from that route always passes. Write $p=(1+\lambda)/2$ and $h=(1-\lambda)/2$. In the eigenbasis along $n$, each product state with $k$ minus signs has projection weight $1/\binom Nk$ in the symmetric subspace, which cancels the number of such states. The pass probability for the two-measurement route is therefore $\sum_{k=0}^N p^{N-k}h^k$. Even with $n$ revealed, the routes can be confused only on the all-plus outcome, where the optimal choice is the one-measurement route. Thus the optimal equal-prior error probability with the direction hidden satisfies

$$
\frac12 p^N\le P_{\rm err}^*(N)\le\frac12\sum_{k=0}^N p^{N-k}h^k\le\frac{N+1}{2}p^N.
$$

The bounds give the same error exponent $\lim_{N\to\infty}-N^{-1}\log P_{\rm err}^*(N)=-\log p$. [Derivation of the two-copy states and the symmetry test for a reused gate](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7290445116)

### Four paired-parity readings with shared zeros {#ou-shared-haar-parity-quadratures}

When two records share zeros, their paired parity can distinguish the routes after Haar averaging over the private phases. Compare the unit-sphere routes $D=e_3\to e_1$ and $B=e_3\to e_1\to e_2$, with the detector normal fixed at $n=(\sqrt{19/200},\sqrt{19/200},9/10)$. In the oriented orthonormal frame $(a_1,a_2,n)$, put $z_j=(a_1+ia_2)\cdot e_j$. Each record draws a fresh uniform cyclic index $j$, independently of both ordinates, its private delay, and the other record’s index. The two probes in that record share $j$. Use $w_j=z_j^{18}$ on the direct route or $w_j=(z_jz_{j+1})^9$ on the broken route.

Use [@thm-ou-ch03-imported-rh] for the critical-line input. Draw two positive zero ordinates in $(2^{4096},2^{4097}]$ with equal weight per multiplicity and any coupling, and put $A_i=e^{2i\gamma_i\log13}$. Each record has two two-click probes, using $A_1,A_2$ respectively. In this calibrated model the four interval shutters have widths $(\pi/3,\pi/3,\pi,\pi/3)$ and Fejér degrees $(2,3,2,3)$. A ninth-root average followed by a phase shift and complement retains the coefficient $c=\sqrt3/(2592\pi^4)$. Draw the common coordinate sign gate independently of the slip, index, ordinates, and delays. Conditional on this gate and $j,A_i,T_i$, both probes use the same fixed $\eta$. The mean of the product of the two click signs, with the coordinate sign factor removed, is $4\operatorname{Re}(\eta w_j A_iT_i)$, with unit delay phase $T_i$ and $\eta=-2ic^2e^{6i\alpha}\beta_6$. Here $\alpha$ is the common phase origin and $\beta_k=\mathbb E[\sigma e^{ikU}]$ uses a Haar phase $U$ and a slip sign $\sigma$, with $\beta_0=\beta_3=0$ and $|\beta_6|\ge1/2$. The probes share the orientation-preserving coordinate sign gate. Given the shared variables, the probes use independent private randomness, and their coordinate sign factors multiply to one. Each route fit may choose its own coupling, phase origin, slip law, and gain $g\in[1/4,1]$, held fixed across the four settings. Independently replacing each record with four independent fair signs with probability $1-g$ implements the gain.

Each setting retains one number $W=\mathbb E[\Pi\Pi']/256$, where $\Pi,\Pi'$ are the products of four click signs in the two records. The records share the same two ordinates. Given those ordinates, they use the same delay rule with independent private randomness. Using a private Haar phase $V$, take $(T_1,T_2)=(V,V),(V,-iV),(V,\bar V),(V,i\bar V)$ in turn. The first two settings measure the mean squares of the two orthogonal components of the difference phase. The last two do the same for the sum phase. Put $G=\mathbb E_j|w_j|^2$, $J=\mathbb E_j w_j^2$, and $K=|J|/G$. Conditional independence gives the square of the conditional mean before averaging over the ordinates. The squared real and imaginary parts of a unit complex number sum to one, so

$$
\begin{aligned}
W_1+W_2&=F,\\
W_3+W_4&=FK^2,\qquad F=4c^8|\beta_6|^4g^2G^2.
\end{aligned}
$$

The square root of the ratio of the two totals gives $K$. The identity holds for each pair of circle phases, including draws with exact Haar marginals. At this mounting $K_D\approx0.31664832115$ and $K_B\approx0.99999712934$. Let $F_{D,\min}=c^8G_D^2/64$. Multiply the first total by $K_B^2$ and subtract the second. The resulting score is zero on the broken route and at least $F_{D,\min}(K_B^2-K_D^2)$ on the direct route. A cutoff halfway across this gap separates the routes when the absolute error in each normalized population reading is strictly below

$$
\epsilon_*=\frac{F_{D,\min}(K_B^2-K_D^2)}{4(1+K_B^2)}
\approx 1.053459923\times10^{-46}.
$$

On this actual zero window the sharp-cutoff Landau estimate allows a coupling for which the two routes' error regions touch at $\epsilon_*$. If the Hopf endpoint is the unit state, the memory line is $\operatorname{span}(e_1)$, and these are the two possible routes, the memory and orthogonal-complement shares are $(1,0)$ for the direct route and $(0,1)$ for the broken one. [Shutter calculation, sharp error bound, and numerical check](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7307172792)

<a id="spinor-ou-labeled-gate-spinor-readout"></a>[Spinor Readout with Labeled Gates](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-labeled-gate-spinor-readout)

<a id="spinor-ou-three-common-calibrations"></a>[Three Calibrated Frames for Squared Readings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-three-common-calibrations)

<a id="spinor-ou-three-common-frames-near-identity"></a>[Error amplification near the identity](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-common-frames-near-identity)

<a id="spinor-ou-four-projective-continuation-readings"></a>[Identifying a gate action from four scalar readings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings)

## D.7.2 Which native or rational inputs identify a random bilateral gate? {#spinor-ou-bilateral-gate-shared-inputs}

`ARGUED` To test the bilateral action of §38.18, draw a gate $g:z\mapsto Lz\bar R$ and reuse it on two known inputs. Write $H$ for the $24$ Hurwitz units. The group $\mathcal G=(H\times H)/\{\pm(1,1)\}$ has $288$ distinct actions. Read signed endpoints. Simultaneously reversing $L,R$ gives the same action. In each record use an input pair $(1,a)$ with $a=i,j,k$ and redraw the gate between records. Write $C_a:z\mapsto az\bar a$. An action fixing $1$ must be a conjugation. Fixing $a$ as well forces the conjugating factor into $\{\pm1,\pm a\}$. Thus a specified output pair in the orbit has precisely two possible gates. If $p(g)$ is a gate mass, the probability of observing the output pair predicted by $g$ is $S_a(g)=p(g)+p(gC_a)$.

The three conjugations $C_i,C_j,C_k$ are involutions with $C_jC_i=C_k$. From the output distributions for the three input pairs, each gate mass is

$$
p(g)=\big[S_j(g)+S_k(g)-S_i(gC_j)\big]/2 .
$$

An error of at most $\eta$ per paired event gives mass error at most $3\eta/2$. The inversion uses the same random gate acting on both inputs. Under conditionally independent instrumentation the preceding point indicators for the two signed outputs can be multiplied to estimate their joint event probability.

Single-input measurements can miss two different transports even when every native input is tested in turn. At Poisson times of rate $\lambda>0$, independently draw uniform $u\in H$. One clock always multiplies by $u$ on the left and the other always multiplies on the right. Both compose exactly at arbitrary time splits. For every $z\in H$ the output in either clock is uniform on $H$ after a jump, and remains at $z$ if there are no jumps. If the same gate at time $t$ supplies both $y_1=g(1)$ and $y_i=g(i)$, the left clock always gives $\bar y_1y_i=i$. Conditional on at least one jump, the right clock meets this test with probability $4/24$. The difference in the two event probabilities is exactly $5(1-e^{-\lambda t})/6$. Hence two inputs sharing a gate suffice to identify an arbitrary bilateral action law with native inputs and signed outputs, and one input can fail in the worst case.

`ARGUED` Three fixed input settings are also minimal when each record reuses just two native inputs. Take any $x,y\in H$. Put $w=\bar x y$ and write $L_u(z)=uz$. First apply $L_{\bar x}$ to send $(x,y)$ to $(1,w)$. For nonreal $w$, conjugation $C_w(z)=wz\bar w$ fixes $(1,w)$. Apply $L_x$ to return to the original coordinates. The resulting action $L_x C_w L_{\bar x}$ sends $z$ to $xw\bar x\,z\bar w$ and is a nonidentity action fixing $(x,y)$. If $w=\pm1$, every conjugation fixes $(1,w)$, so use $C_i$ in place of $C_w$. Each setting therefore groups the gates into fibers of size at least two and has at most $144$ possible outputs. Two fixed settings yield at most $2(144-1)=286$ independent probabilities, whereas an arbitrary law on $288$ gates has $287$ degrees of freedom. The observations are linear in the gate law, so there is a nonzero kernel vector of total mass zero. A small perturbation of the uniform law along it produces two positive gate laws with identical observations.

For the three coordinate settings above the pointwise stability constant $3/2$ is attainable. On any right-multiplication orbit $gK$ of the four-element subgroup $K=\{1,C_i,C_j,C_k\}$, assign a mass difference $3\eta/2$ to $g$ and $-\eta/2$ to each of the other three gates. Give all remaining gates zero difference. The total difference vanishes and is attainable starting from the uniform law for sufficiently small $\eta>0$. Each event of the three settings collects a pair in a single orbit. Thus every event probability changes by at most $\eta$, while the mass at $g$ changes by exactly $3\eta/2$.

`MODEL / ARGUED` When the experiment only needs to distinguish one gate from two, the preparation may vary randomly on the Clifford divider. Use the same preparation law for both depths and draw independently and uniformly from the 64 gates at each step, independently of the preparation. Read the two oriented Hopf axes $i,k$ of the endpoint at the same external time. The cross product of the third column with the first recovers the second, so the report determines a rotation matrix $Q$ and hence the spinor up to sign. Let $V$ consist of the identity and the three coordinate half-turns. The eight native factors on either side are uniform on the two nonidentity cosets of the coordinate half-turn group in the projective tetrahedral group. Both endpoint laws are invariant under $Q\mapsto LQR^{\mathsf T}$ for $L,R\in V$. Passing to the masses of these orbits preserves total variation, since spreading each mass uniformly within its orbit recovers the endpoint law. The preparation and the bilateral action come from [*Quantum Geometry*, §38.18.1](https://github.com/the-omega-institute/trureturing-books/blob/66d5e8ed691871cdcdb807a1f78129e8494af993/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1) and [§38.18.3](https://github.com/the-omega-institute/trureturing-books/blob/66d5e8ed691871cdcdb807a1f78129e8494af993/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-3).

The divider condition is $Q_{11}=0$. If an orthogonal matrix has two zeros, either they are already in one row or column or the inner product of their rows forces another zero. The remaining $2\times2$ orthogonal block has either all nonzero entries or the form of a signed permutation. The only possible zero counts are therefore $1,4,6$, and the bilateral gates preserve that count. On either side the coordinate-cycle law is $(0,1/2,1/2)$ after one step and $(1/2,1/4,1/4)$ after two. With one zero, the probability that it remains in the first row or the first column rises from $0$ to $3/4$. With four zeros, the unique entry of modulus one starts in exactly one of the first row and the first column. The probability that it moves to the top-left entry rises from $0$ to $1/8$.

Six zeros give a signed permutation. Each permutation parity has three position cells, two of which permit preparation. If the two admissible cells have conditional masses $p,1-p$, combine the left and right cycle shifts by addition or subtraction according to the relative position. The one-step law minus the two-step law on the three cells is $(3p-1,2-3p,-1)/16$. Half its absolute sum is $1/16+(3/16)\operatorname{dist}(p,[1/3,2/3])$. Thus the total variation distance $\Delta$ between the endpoint laws is at least $1/16$. Equality holds exactly when the preparation is almost surely a signed permutation and $1/3\le p\le2/3$ in every parity orbit of positive mass.

The bound also constrains the preparation. Let $s$ be the combined preparation mass with one or four zeros, and let $t$ be the sum over the two six-zero parity orbits of each orbit mass times $\operatorname{dist}(p,[1/3,2/3])$. The endpoint supports of the strata are disjoint, so $16(\Delta-1/16)\ge s+3t$. Adjust the original parity orbits by moving at most mass $t$, then add mass $s$ equally to a pair of admissible cells in one orbit. This gives a preparation law on the quotient that attains equality. The total variation distance from the preparation law on the quotient to the family attaining equality is therefore at most $16(\Delta-1/16)$. The constant $16$ is attained. In a four-zero orbit, give equal mass to the four admissible positions of the entry of modulus one. The two-step law minus the one-step law on the nine cells is $1/8$ at the center, zero at the four axis cells, and $-1/32$ at each corner. Here $\Delta=1/8$ and every preparation attaining equality is on the six-zero stratum, so the preparation distance is $1$. If each reported law has total variation error at most $\epsilon$, the measured gap differs from $\Delta$ by at most $2\epsilon$.

A rational preparation outside the native orbit allows one input to label every bilateral action. Measure preparation cost by the height $\max_\ell|m_\ell|$ of a primitive integer representative $m$, and take the signed unit spinor $z=(i+2j+2k)/3$. `CERT` Its orbit has $288$ distinct outputs with minimum pairwise chord distance $1/3$. A full signed endpoint with chord error strictly below $1/6$ therefore identifies the gate in an individual record by nearest-point decoding. Gate frequencies over repeated records then estimate the random gate law. This experiment calls for an off-orbit preparation and full endpoint readings.

`CERT` Height $2$ is minimal for this single-input design. Among the $80$ primitive vectors of height $1$, there are $48$ with orbit size $24$ and the remaining $32$ have orbit size $96$. Among primitive vectors of height exactly $2$, orbit sizes $96,144,288$ occur $224,144,96$ times, respectively. All $96$ preparations that distinguish the full group have the same minimum chord distance $1/3$. To reproduce the count with integers, form the $288$ distinct integer matrices $M_g$ whose columns are $2$ times the images of $1,i,j,k$ under each action $g$. Deduplicating $M_gm$ gives the orbit size for each $m$. Transitivity of the isometric action makes the minimum squared pairwise chord equal to $\min_{M_gm\ne2m}\|M_gm-2m\|^2/(4\|m\|^2)$.

**Gate depth with two axes.** `MODEL` Suppose the instrument reports two oriented axes at a common endpoint readout time. Prepare $q_*=(1+7i+5j+5k)/10$ on the Clifford divider and allow arbitrary successive applications of the 64 bilateral addresses from §38.18. Identify gates that act identically on all spinor rays. The depth is the length of the shortest address word realizing that action. The report $A(q)=(qi\bar q,qk\bar q)$ has two orthogonal unit columns. It determines the third axis $qj\bar q=(qk\bar q)\times(qi\bar q)$, so it retains attitude and identifies antipodal spinors. A single-axis reading is constant under right multiplication by phases about that axis.

`CERT` At $q_*$, depths zero, one and two give disjoint sets of $1,64,79$ frames, respectively, covering every projective action generated by these gates. If the instrument can return any six-vector, depths one and two first admit a common report at joint Euclidean error $\sqrt{53}/25$. If every report is an ordered pair of orthogonal unit axes, the first common report for these depths occurs at error
$$
r_*=\sqrt{4-\frac{\sqrt{4788+2\sqrt{5723136}}}{25}}.
$$
In this frame error model, error strictly below $r_*$ determines the shortest gate depth. Gate $2$ and the successive addresses $(1,2)$ attain the bound. Multiply their two reports by $25$ to obtain the columns $(-16,-15,-12),(-15,0,20)$ and $(-20,-9,-12),(-15,12,16)$, respectively. The ordinary midpoint fails the unit-length condition.

`ARGUED` For true frames $A,B$, the mean squared error of any valid report $F$ is $4-\operatorname{tr}[F^{\mathsf T}(A+B)]$. When $A+B$ has full column rank, its orthogonal polar factor $F=(A+B)[(A+B)^{\mathsf T}(A+B)]^{-1/2}$ minimizes the mean. The two squared errors are then equal because $(A-B)^{\mathsf T}(A+B)$ is skew-symmetric. This factor is therefore the common report at the bound. For the enumeration, write the conjugation actions of the left and right spinors as signed cyclic permutations. There are $32$ cross-depth pairs with squared chord $212/625$. The Gram matrix of $25(A+B)$ for each has trace $4788$ and determinant $5723136$. Every other pair between depths one and two has squared chord at least $232/625$. The empty word has minimum squared chord distances $232/625$ and $820/625$ to depths one and two, respectively. By the triangle inequality all these pairs require a common-report radius of at least $\sqrt{58}/25>r_*$. The shared clock here specifies the readout time. Applying this bound to two paths on the actual arc body requires a calibration of how the paths realize address words and clock readings.

How much of a native gate word must an observer identify to detect a fair random sign applied to its output? Fix the word length $k\ge1$ and use distinct prime phases for the six address bits at every step, with fresh primes for each step. The [classical Riemann hypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) places each nontrivial zero at $1/2+i\gamma$. In the height limit over positive zeros counted with multiplicity, the fixed-frequency formula and Weyl's criterion give independent uniform native instructions. Let $T$ be the signed real four-dimensional transformation and put $a=4^{-k}$ and $\tau=\operatorname{tr}T$. `ARGUED` The likelihood ratio of the native preparation to the preparation with a fair output sign is exactly $1+4a\tau$. Within a one-sided projective class, the probability difference of its two lifts divided by their total mass is $4\,2^{-k}\operatorname{Re}(u)$ for the chosen lift $u$. Independence multiplies these signed ratios on the two sides, and the trace of the bilateral action is $4\operatorname{Re}(u)\operatorname{Re}(v)$. The signed trace therefore retains the full likelihood for the two preparations. Taking its absolute value combines $T$ and $-T$ into one reading with identical probabilities under both preparations. This equality holds even for a finite zero catalogue because the fair sign only redistributes probability between those two transformations. An error of at most $\epsilon$ in the trace gives an error of at most $4a\epsilon$ in the inferred likelihood ratio. Under the fair law the trace has mean zero and variance one. Under the native law its mean is $4a$. If each error probability must be at most $\alpha\in(0,1/2)$ and each sample draws a fresh independent word, the minimum sample size divided by $16^k$ tends to $\Phi^{-1}(1-\alpha)^2/4$, where $\Phi$ is the standard normal distribution function. For one binary measurement of a signed linear score per fresh word, use the unit input $q$ as its own reference. The probability of a click is $1/2$ under the fair law and $(1+a)/2$ under the native law. Each uniform one-sided spinor has mean $1/2$, so independence gives the native mean transformation $aI$. Any unit reference $e$ gives the same law as using $q$ and then flipping the outcome with probability $(1-\langle e,q\rangle)/2$. The optimal constant for this binary experiment is sixteen times that of the signed trace. At $\alpha=0.05$, the constants are about $0.676386$ and $10.822174$, respectively. A test based on the sample mean attains the limit by the central limit theorem. The second-order expansion of the log likelihood rules out a smaller constant. [Sample constants for independent long words and reproducible checks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313827323)

One signed inner product can identify the trace. `CERT` Normalize the integer input $q=(0,1,1,5)$. Across all bilateral transformations, readings $\langle q,Tq\rangle/\lVert q\rVert^2$ with different traces are separated by at least $1/54$. With the affine fidelity, absolute error below $1/216$ still permits exact trace decoding. Every primitive integer input of squared norm below $27$ merges different traces, and the fair preparation has full support from $k=2$ onward. [Coset recurrence, chi-square sample bound, and minimum squared norm enumeration](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313513478)

If the unit input itself must have rational coordinates, take $X=(0,4,4,7)/9$. Its affine fidelity readings for different traces are separated by at least $1/324$. None of the $1000$ primitive inputs with smaller denominator preserves the full total variation. All $864$ inputs of denominator $9$ preserve total variation, and $96$ of them also preserve the full likelihood. [Minimum denominator and error margin for rational unit inputs](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313951877)

How much information does the trace retain at finite height? Take the first twelve primes in increasing order for the left and right trigrams of the first step, then those of the second step. The same zero ordinate selects all twelve signs. With equal mass on the first $512$ positive zeros, total variation is $65/256$ for the complete transformation and $65/1024$ for its trace. Left multiplication by $\mathbf i$ occurs only at zero number $502$. Left multiplication by $-\mathbf i$ occurs at positions $43,134,168,356,425,443$. Both gates have trace zero, yet their likelihood ratios are $2/7$ and $12/7$. Even with positive nonincreasing weights on the successive heights, the second group has strictly larger total weight. The finite catalogue thus locates a measurable difference within a single trace level. [Interval signs at actual zeros and weighted gate counts](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313869815)

How many zeros does a measurement need before it can reproduce the gate distribution induced by all $4096$ equally likely addresses? With positive weights that do not increase with height, the absolute trace first matches its target distribution at the $3110$th positive zero. Retaining the sign of the trace moves this threshold to the $3870$th. Each window is a convex combination of uniform prefixes. For each readout an integer score on its bins has mean strictly above target on every shorter prefix, so mixing those prefixes cannot reach the target. Observing the whole gate changes the answer again. The $4132$nd zero completes the set of $287$ possible actions. Splitting the target mass of each action equally among the heights that produce it then reproduces the full law. If the weights must still decrease or stay constant with height, the last action to appear has mass at most $5/7263$ through the first $8192$ zeros, below its target of $3/2048$. The same preparation can therefore match the target on a trace instrument while leaving a measurable discrepancy in the full gate experiment. [Interval zeros, prefix mixtures, and minimality certificates](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314869915)

The shape of the spectral window also leaves a measurable difference. Write $x_j=\gamma_j^2$. Require the window to be continuous, nonnegative, nonincreasing and convex in squared height, and to vanish from $x_{8193}$ onward. Over this class, the smallest total variation distance from the target is about $0.000632762$ for the signed trace and $0.000388084$ for its absolute value. Taking successive differences of the secant slopes expresses each sampled window as a nonnegative combination of $(x_{m+1}-x_j)_+$. Each minimum has both an attaining window and a matching lower bound from a score valid over the whole class. [Convex decomposition, attaining coefficients, and interval verification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7315550080)

Weighting all positive zeros by $e^{-t x_j}$ brings the classical Riemann hypothesis into the tail estimate. Each conjugate pair contributes $1/(x_j+1/4)$ to the first Li coefficient. Subtracting the first $8192$ pairs bounds the Gaussian tail and extends the score argument to the full preparation. For $t\ge1.6\times10^{-7}$ the total variation distance from the target exceeds $0.00048249$ for the signed trace and $0.00024054$ for the absolute trace. [First Li coefficient, tail estimate, and lower bounds for the full Gaussian](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7315550080)

A common change of basis for the input and output frames preserves the trace for every viewing direction. If the output frame receives an additional transformation $A:X\mapsto aX\bar b$, the detector reads $\operatorname{tr}(AT)$. Bound the spherical angle from each of $a,b$ to the unit quaternion by $\delta$. Under the preparation with a fair output sign, for $k\ge2$ the original traces have seven levels $0,\pm1,\pm2,\pm4$. Two levels can first give the same reading at $\delta=\arctan((\sqrt{15}-2\sqrt3)/3)\approx7.76124^\circ$. Take $u=(1+\mathbf i+\mathbf j+\mathbf k)/2$. The native actions with left and right factors $(u,u)$ and $(1,\bar u)$ have traces $1$ and $2$. Setting both frame offsets along $-(\mathbf i+\mathbf j+\mathbf k)/\sqrt3$ at this spherical angle makes the same instrument report $3/2$ for both. For a word of length one the same fair-sign preparation gives only two opposite traces, and their first common reading occurs at $30^\circ$. [Intervals for all trace levels and their first collision under a shared frame offset](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313705749)

`ARGUED` For the same height-$2$ preparation $z=(i+2j+2k)/3$, suppose only signed binary score measurements are available. Recovering all $288$ gate masses then requires a minimum shared-endpoint depth of $10$. At step $j$, the reference $e_j$ may be chosen from past outcomes. Given the endpoint, the past outcomes and the current reference, the next reading obeys $\Pr(Y_j=s\mid q,Y_1,\ldots,Y_{j-1},e_j)=(1+s\langle q,e_j\rangle)/2$ for $s=\pm1$. For example, use a reference perpendicular to $q$ for both initial readings and choose a particular third reference exactly when their signs agree. Among records with that third reference, the probability of two positive signs is $1/2$, while the product of their conditional marginal probabilities is $1/4$. The probability of a given history is the product of its successive probabilities with the reference chosen at each step. The probability of any specified history of length $d$ is a coordinate polynomial of degree at most $d$. Conversely, successive coordinate references and products of outcomes on the same endpoint give every monomial of degree at most $d$ in expectation. The evaluation matrix of these polynomials on the orbit therefore determines which gate masses can be recovered.

`CERT` Multiply every output coordinate by $6$ to obtain an integer vector $(x,y,z',w)$ of length $6$. Choose one representative from each of the $144$ antipodal pairs. For a fixed parity and maximum degree $d$, enumerate monomials of that parity through degree $d$. It suffices to retain powers of $w$ below $2$ because $w^2=36-x^2-y^2-(z')^2$. At $d=8,9,10$ the resulting integer evaluation matrices on the representatives have rational ranks $135,144,144$, respectively. Antipodal reflection splits coordinate functions into even and odd parts. Nine readings resolve the entire odd part, but $144-135=9$ even directions remain invisible. The visible subspace contains the constants, so a small perturbation of the uniform law along any invisible direction gives two indistinguishable positive gate laws. Ten readings span both parts, each of dimension $144$. This depth assumes a shared endpoint within a record and the stated binary measurements of linear scores.

`ARGUED` If each binary measurement may use a signed score or a calibrated Hopf direction, the same single-input experiment has minimum shared-endpoint depth $5$. For $u,v\in\{i,j,k\}$ the directional mean is $v\cdot(q u\bar q)$. The nine means are the nine rotation-matrix entries. Together with the constant $\|q\|^2=1$ they span the homogeneous quadratics in the four real spinor coordinates. The diagonal entries and the squared norm separate the four coordinate squares. Sums and differences of paired off-diagonal entries separate the six cross terms. Factor an even-degree monomial into quadratics, using an additional signed linear reading for an odd-degree monomial. Taking conditionally independent products on the same endpoint and combining their means linearly gives every monomial through degree $10$ with at most $5$ readings. Conversely, any specified outcome history of four measurements has probability of degree at most eight, where the rank calculation above already gives invisible gate-mass directions. The depth comparison uses the same rational preparation, the same signed endpoint orbit and the same unknown gate law.

`ARGUED` If only one reference is retained for a particular gate mass, the amplification of measurement error can be computed explicitly. Fix any one output $e$ of this height-$2$ preparation and retain only the raw moments of $x=\langle q,e\rangle$. `CERT` Across the $288$ outputs, $x$ attains every level $k/18$, $-18\le k\le18$, and the output at $x=1$ is unique. The mass of this gate is therefore $\mathbb E P(x)$, where

$$
P(x)=\frac{1}{36!}\prod_{k=-18}^{17}(18x-k)=\sum_{j=1}^{36}c_jx^j .
$$

The indicator vanishes at the other $36$ levels, so this mass alone requires moments through degree $36$ if only this reference is used. In detail, the lower-degree polynomial space omits the point indicator. A small perturbation in its orthogonal complement can preserve all lower moments while changing the target mass.

If every nonconstant raw moment has error at most $\epsilon$, the mass error is at most $K\epsilon$. `CERT` The absolute coefficient sum is $K=1273764408881859402001/1861926758393856$, between $684110$ and $684111$. It is locally optimal for this raw-moment error model. The Vandermonde matrix on the $37$ levels is invertible. Starting from positive mass on every level, leave the zeroth moment fixed and change each remaining moment by $\epsilon\,\mathrm{sign}(c_j)$. For sufficiently small $\epsilon$ the recovered level masses stay positive. The target mass then changes by exactly $K\epsilon$. In this experiment the retained projection and its measurement precision determine the size of the error amplification.

`ARGUED` The single-reference experiment can also be analyzed directly from the binary count. Make $n=36$ conditionally independent readings of the same endpoint and let $J$ count the positive outcomes. Given the endpoint, $J$ is binomial with success probability $p=(1+x)/2$. The allowed values are exactly $p=r/36$, $0\le r\le36$. The target is the mass of the top level $p=1$. Expand $L(p)=\prod_{r=0}^{35}(36p-r)/36!=\sum_{k=0}^{36}a_k p^k$ and set

$$
B_j=\sum_{k=0}^j a_k\,\binom{j}{k}/\binom{36}{k},\qquad 0\le j\le36.
$$

The binomial factorial-moment identity gives $\mathbb E(B_J\mid p)=L(p)=\mathbf{1}_{p=1}$. This is the unique unbiased count statistic at the fixed depth. The conditional expectation of any count statistic is a Bernstein polynomial of degree at most $36$, and its values at the $37$ distinct choices of $p$ determine all coefficients. Averaging any unbiased order-sensitive statistic conditional on $J$ again gives $B_J$ and can only decrease variance.

`CERT` Exact rational evaluation puts the smallest coefficient $B_{19}$ between $-5288,-5287$ and the largest $B_{20}$ between $5278,5279$. At the allowed middle level $p=1/2$ the target mass is zero, yet the standard deviation of $B_J$ lies between $4333,4334$. Under the requirement of unbiasedness for every endpoint law, this is the minimum standard deviation at the middle level with exactly $36$ readings per record at the fixed reference. The raw-moment error bound and the binary sampling noise quantify two separately reproducible precision costs.

`ARGUED` An instrument allowing controlled bias can use a bounded binary decision directly. Retain the fixed reference above and make $n\ge1$ readings of a shared endpoint per record. The target gate always gives a positive outcome, and the largest positive-outcome probability for any other gate is $35/36$. Set $r=(35/36)^n$. Return $1/(1+r)$ if every outcome is positive and zero otherwise. At the target gate the conditional mean falls short of $1$ by $r/(1+r)$. At every other gate it is at most $r/(1+r)$. Thus the worst absolute bias for estimating the target mass under an arbitrary gate law is $r/(1+r)$.

This is the smallest worst-case bias among all single-record estimators taking values in $[0,1]$. Write $b$ for the mean return on the all-positive record. A clock concentrated on the target has bias magnitude $1-b$. A clock concentrated on the nearest nontarget level generates the same record with probability $r$. Nonnegativity then gives bias at least $rb$. Minimizing the larger lower bound gives the choice above. Requiring bias at most $0<\epsilon<1/2$ takes depth

$$
n\ge\left\lceil\frac{\log((1-\epsilon)/\epsilon)}{\log(36/35)}\right\rceil .
$$

Averaging over $N$ independent records has standard deviation at most $1/[2(1+r)\sqrt N]$. The depth of one record controls a calculable bias, while the number of independent records controls the sampling fluctuation.

`ARGUED` Can an instrument identify the target gate when it has only an upper bound on independent sign errors? Let the unknown flip probability at a fixed calibration be $\eta\in[0,\eta_0]$, with $0\le\eta_0<1/2$. Given the endpoint, assume that the flips are independent of each other and of the ideal readings. An ideal positive-outcome probability $p$ becomes $\eta+(1-2\eta)p$. The target has success probability at least $a=1-\eta_0$, and every other gate has success probability at most $b=35/36$. If $\eta_0\ge1/36$, a pure target with flip probability $1/36$ gives exactly the same Bernoulli records as a nearest nontarget with zero flips. Without additional calibration data the worst absolute bias for estimating the target mass is at least $1/2$ at any depth, attained by the constant estimate $1/2$.

If $\eta_0<1/36$, then $a>b$. Make $n$ readings of a shared endpoint. Write $A_j,B_j$ for the count probabilities at $j$ under the binomial laws with parameters $a,b$, and $A_{>j},B_{>j}$ for their upper tails. Choose a critical integer $j$ such that the following value belongs to $[0,1]$,

$$
v=\frac{1-A_{>j}-B_{>j}}{A_j+B_j}.
$$

Return one above $j$, return $v$ at $j$, and return zero below it. The worst absolute bias is exactly $B_{>j}+vB_j$. This is optimal among all $[0,1]$-valued single-record estimators. The likelihood ratio $A_k/B_k$ increases with the count $k$, using the limiting rule at $a=1$. For a fixed nontarget false-positive budget, assigning return weight first to counts with the largest ratio maximizes the target's expected return. The displayed choice balances the target miss and nontarget false-positive rates. Stochastic monotonicity in the binomial parameter controls all remaining calibrations and gates. Thresholding the observed frequency halfway between $a,b$ and applying the law of large numbers shows that the optimal bias tends to zero as $n$ increases. `CERT` At $\eta_0=1/72$ and $n=144$, the critical count is $141$ and the optimal bias lies between $0.2804$ and $0.2805$.

`ARGUED` A known target endpoint measured under the same calibration makes sign attenuation observable. On each record take $n$ independent readings each of the unknown endpoint and the known one, assuming the two groups share some $\eta\le\eta_0<1/2$. Subtract the unknown positive-outcome frequency from the known one. Its mean is zero for a target, and at every other endpoint it is at least

$$
\gamma=(1-2\eta_0)/36.
$$

Classify the endpoint as the target when the difference is strictly below $\gamma/2$. Applying Hoeffding's bound to the $2n$ independent Bernoulli variables, each with range length $1/n$ in the frequency difference, bounds each endpoint's misclassification probability by $e^{-n\gamma^2/4}$. This holds uniformly in $\eta$. The calibration may change between records if each paired measurement shares a calibration within the stated bound. The mean decision estimates the target mass of any endpoint law with the same bias bound.

The quadratic depth cost is necessary near random flipping. Fix $\eta=\eta_0$ and compare a pure target with a nearest nontarget. The unknown readings have success probabilities $c=1-\eta_0$ and $c-\gamma$, respectively. The known-endpoint records have the same law in both experiments. Let $D=\sqrt{c(c-\gamma)}+\sqrt{(1-c)(1-c+\gamma)}$. For $n$ independent unknown readings the square-root overlap between the two record laws is $D^n$. Cauchy–Schwarz applied to the sum and difference of their square roots bounds total variation by $\sqrt{1-D^{2n}}$. The worst absolute bias of any $[0,1]$-valued estimate at these two endpoints is therefore at least $D^{2n}/4$. As $\eta_0\uparrow1/2$, Taylor expansion of the square roots gives $-2\log D\sim\gamma^2$. For $0<\epsilon<1/4$, the necessary depth is at least $\log(1/(4\epsilon))/(-2\log D)$, giving the same order $\gamma^{-2}$ as the upper bound.
### How many native triangle measurements select the three flavor windows? {#ou-native-six-triangle-count}

`MODEL` Fix the positive Riemann ordinate throughout each trial. For each exposure independently pick one of Chapter 8's six dual-clock triangles with equal probability. Compare its unit holonomy with an equal-amplitude identity path and record which interference output appears. The constructive output has probability $p=(1+C\cos\phi)/2$, with $C=816/\sqrt{667443}$ and $\phi$ the difference of the two physical clock angles. Accept one prescribed pair of counts, $s$ constructive and $r$ destructive in arbitrary order. The limiting flavor density is proportional to $p^s(1-p)^r$ on the common-zero clock. The exposure count and acceptance rule are experimental design inputs. [Six shell triangles](ch08-flavor-hierarchy-and-ckm.md) · [Calibrated transition probabilities](ch12-shared-arithmetic-clock.md)

`CERT` In this single-count model the least number of exposures that places both transition RMS moduli and signed CP in their three quoted windows is $1689$. The unique count through that length is $(s,r)=(1679,10)$. Its limiting acceptance probability is $0.0025677302747849\ldots$. The RMS up and charm moduli are $0.0037321038813\ldots$ and $0.04182970075685\ldots$, and the mean signed Jarlskog invariant on the positive reference branch is $0.00003079132355156372\ldots$. The signed reading exceeds its lower endpoint by more than $1.3235\times10^{-9}$. [Complete count search and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7305756341)

For fixed $r$, each additional constructive output reweights by an increasing function of $\cos\phi$. The calibrated cubic approximation to the up probability decreases strictly with that cosine. Another destructive output reverses the ordering. Its full error enclosure already exceeds the up ceiling at $(1678,11)$, excluding every row through the stated budget with at least eleven destructive outputs. For each smaller $r$ the monotone cubic bounds isolate the finite list whose up enclosure meets the window. A $2048$-point trigonometric sum exactly integrates the first three moments of these count weights. An $8192$-point sum with the analytic strip bound encloses the signed CP mean. At the adjacent count $(1678,10)$ the up RMS is $0.0037330042529\ldots$, strictly above the ceiling. [Fourier error of the reference CP calibration](https://github.com/the-omega-institute/trureturing-experiments/blob/b3c89c59e6df582a7b2ab315d78eda88dca66c8e/experiments/ch39-omega-research/replay/ch39-six-face-flavor-degree.py)

If a trial must pass every exposure, a fair coin choosing $88$ or $89$ exposures before the trial gives both RMS moduli in range, with mean signed CP $0.000026583987921006\ldots$. Every distribution of all-pass lengths independent of the ordinate obeys the same exclusion. Write $U_n,J_n$ for the mean squared up modulus and signed CP after $n$ successes and $u_+=(0.003733)^2$. Direct interval integration gives $J_n-U_n+u_+<0.000026611$ through length $256$. Thereafter the increasing first cosine mean exceeds $0.99610662$. The calibrated three-sine approximation with $|\sin(k\beta)|\le k\sin\beta$ and $\beta=\arccos(C\cos\phi)$ gives $J_n-U_n+u_+<0.000030424$. Convex mixtures obey that bound. It keeps signed CP below its target lower endpoint whenever the up RMS is within its window. [All-pass bound and fair-coin calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7305640031)

### A radial response from the logarithmic Hopf clock {#spinor-ou-haar-logarithmic-radial-clock}

Which time scale does the direct spinor clock assign to a uniformly prepared sphere? Fix the reference Hopf fibre $C=\{\exp(i\theta)\}$ and write $q=z_1+z_2j$ on the real unit sphere $S^3$. Its polar Hopf reading is $U=\operatorname{rayKernel}(1,q)=|z_1|^2$. The closest point on $C$ has positive real overlap amplitude $\sqrt U$ wherever $U>0$. The [direct clock for positive amplitudes](ch03-s04-s05-integer-squares-and-spinor-reconstruction.md#square-ou-native-clock-prime-rank) then assigns the time $h=-K\log\sqrt U$, with $K>0$.

`ARGUED` Under normalized round Haar measure, $U$ is uniform. In the coordinates $(z_1,z_2)=(\sqrt u\,e^{i\phi},\sqrt{1-u}\,e^{i\chi})$, the round metric has diagonal entries $1/[4u(1-u)],u,1-u$, giving normalized volume $du\,d\phi\,d\chi/(2\pi)^2$. The survival law and the median on the Clifford torus are therefore

$$
\Pr(h>t)=e^{-At}\quad(t\ge0),\qquad A=\frac2K,\qquad h_{\rm med}=\frac K2\log 2.
$$

The normalized amplitude clock has $K=1$ and $A=2$. Taking the logarithm of the squared reading would give $A=1/K$. The geodesic length $a=\arccos\sqrt U$ has density $\sin(2a)$ on $[0,\pi/2]$. Its constant-speed traversal and the finite constant-speed Taiji S-arc both give bounded times. For bounded $D$, $c(z)=\mathbb E e^{izD}$ is entire. If $c(z)c(-z)$ agreed with $A^2/(A^2+z^2)$ on a real interval of positive length, analytic continuation of $(A^2+z^2)c(z)c(-z)=A^2$ to $z=iA$ would give $0=A^2$. [Taiji split, S-arc and bilateral gates](https://github.com/the-omega-institute/trureturing-books/blob/da9d638cb6f963fd637f6849bd6c1a265c67940c/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-1)

`MODEL / ARGUED` Let the reading $h$ control a phase rotation on the same Hopf fibre, $F_s(q)=q\exp(ish(q))$. Set $h=0$ on the Haar-null fibre $U=0$. In the two angular coordinates this translates by $(s h,-s h)$ at fixed $u$, so $F_s$ gives a measure-preserving group and its pullback $V_s$ acts orthogonally on real $L^2(S^3,dq;\mathbb H)$. Use the unit state $\Psi(q)=q$ and project onto the fixed orthonormal pair $\Psi,\Psi i$ with projection $P$. Integrating the two quadratures before squaring gives

$$
\langle\Psi,V_\gamma\Psi\rangle+i\langle\Psi i,V_\gamma\Psi\rangle
=\frac A{A-i\gamma},\qquad
\|P V_\gamma\Psi\|^2=d_A(\gamma)=\frac{A^2}{A^2+\gamma^2}.
$$

Indeed, the left-hand amplitude integrates $e^{i\gamma h}$ against the clock law. The raw probability uses the same preparation and projection for all real $\gamma$. Measuring the two quadratures as a ray probability at each $q$ before averaging gives one on every fibre. The experiment therefore requires coherence across the spinors and a global projection. The finite Hurwitz gates preserve Haar, while the words acting on any fixed input have a finite orbit. The continuum preparation and the unbounded phase speed near the opposite fibre are additional controls.

The preparation determines which rate the action displays. With any $\alpha>0$, the normalized state $\Psi_\alpha=\sqrt\alpha\,U^{(\alpha-1)/2}\Psi$ has squared-norm density $\alpha u^{\alpha-1}\,du$. Its two-quadrature return under the same flow is $d_{2\alpha/K}$. Alternatively, use $n$ independent Haar registers with constant pointwise norm and the first arrival $h_n=\min_j h(q_j)$. Its survival probability is $e^{-2nt/K}$. Rotating the first spinor by $\exp(is h_n)$ preserves product Haar and gives $d_{2n/K}$ with all preparations counted.

If a system supplies a self-adjoint frequency generator $H$, apply $e^{ih(q)H}$ coherently and project a constant Haar ancilla back onto the constants. The spectral theorem gives the success operator $A(A-iH)^{-1}$ and the probability operator $A^2(A^2+H^2)^{-1}$. Obtaining the Riemann-zero frequencies from a physical $H$ remains a separate requirement. [Proof and source conventions](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308552002) · [Finite approximations and the delay required on zero ordinates](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308728133)

Earlier, the book obtained $(1-d_A(\gamma))/2$ as a bit mean under a classical exponential gain at $A=(\lambda|\Delta|)^{-1}$ for a nonzero clock defect $\Delta$ and $d_A$ as a centered Laplace phase average. The Hopf experiment obtains $d_A$ as the probability of one coherent projection. [Exponential gain](https://github.com/the-omega-institute/trureturing-books/blob/da9d638cb6f963fd637f6849bd6c1a265c67940c/books/omega-unification/en/appendix-a-rational-orthogonal-gates.md#L183) · [Laplace phase mean](https://github.com/the-omega-institute/trureturing-books/blob/da9d638cb6f963fd637f6849bd6c1a265c67940c/books/omega-unification/en/ch12-shared-arithmetic-clock.md#L60)

**Finite delay registers.** For any $k$ prescribed positive frequencies, at most $2k+1$ planar registers suffice to match the complex amplitudes exactly. Take the exponential expectation of the curve $t\mapsto(\cos\gamma_jt,\sin\gamma_jt)_{j=1}^k$. A proper supporting affine functional cannot vanish at this expectation, since its nonnegative values on the curve would then have zero integral against a strictly positive density and thus vanish on the entire curve. The expectation belongs to the relative interior of the convex hull, so Carathéodory gives positive weights on actual finite delays. These delays may depend on the prescribed finite spectrum at design time. A spectrum-independent mesh yields absolute probability error at most $\eta$ throughout $|\gamma|\le T$, for $T>0$ and $0<\eta<1$, using at most $1+\lceil2T\log(8/\eta)/(A\eta)\rceil$ planes. Capping the exponential time at $L$ and rounding to a nearest mesh point of spacing at most $\delta$ bounds the error by $4e^{-AL}+T\delta$.

For a circuit with fixed orthogonal controls and queries $\exp(\gamma K_j)$ with bounded skew-adjoint generators, put $\tau=\sum_j\|K_j\|$. Its probability extends to an entire $p(z)$ with $|p(z)|\le e^{2\tau|\operatorname{Im}z|}$ by complex bilinear extension. If it matches $k$ distinct positive ordinates up to $T$, Jensen's formula centered at $iA$ for $(A^2+z^2)p(z)-A^2$, at radius $2R$ with $R=\sqrt{T^2+A^2}$, gives

$$
\tau\ge\frac{k\log2-\log(2+(1+2R/A)^2)}{2(A+2R)}.
$$

The positive proportion of simple critical-line zeros and the Riemann–von Mangoldt count force $\tau$ to grow at least proportionally to $\log T$ for fixed $A$ when all ordinates through $T$ are matched. For the simpler coherent mixture of $m$ distinct fixed delay planes with weights $p_j$, the sharp-cutoff Landau estimate, using the book's critical-line input, bounds every nonzero fixed-frequency phase sum by $O_\lambda(T)$, including prime-power resonances. Dividing by the zero count of order $T\log T$ gives limiting mean signed excess $\sum_j p_j^2\ge1/m$ over positive ordinates with multiplicity. The phase vectors equidistribute on the closure of the one-parameter subgroup of the delay torus, since each nontrivial character averages to zero. Neighbourhoods of its identity have positive measure, so the limsup of the absolute error is one. [Earlier clock-subdivision argument](https://github.com/the-omega-institute/trureturing-books/blob/da9d638cb6f963fd637f6849bd6c1a265c67940c/books/omega-unification/en/ch03-s04-s02-four-leg-orthogonal-routes.md#L187) · [Simple-zero density, Theorem 1.1](https://arxiv.org/pdf/1002.4127) · [Fixed-frequency estimate](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

### How much of a frequency source does one angular cut retain? {#ou-angular-sector-frequency-source}

`MODEL / ARGUED` Let the clock delay $H$ have exponential rate $A>0$, independent of a positive frequency $\gamma$. Starting from a calibrated direction on the right Hopf circle, record which of $2n$ equal sectors contains $\gamma H\bmod2\pi$. Each endpoint uses a fresh frequency and delay unless a block explicitly retains the frequency. With $\Delta=\pi/n$, $r=\exp(-A\Delta/\gamma)$ and $B(r)=\sum_{j=0}^{2n-1}r^j$, the conditional probability of sector $j$ is $r^j/B(r)$. Indeed for $k=0,1,2,\ldots$ the delays reaching it occupy intervals $[(2\pi k+j\Delta)/\gamma,(2\pi k+(j+1)\Delta)/\gamma)$, and summing their exponential masses gives this expression. The source law $\nu$ in the $r$ coordinate therefore appears through the first $2n$ moments of $d\nu/B$, starting at order zero. Fix the clock rate $A$ and allow the replacement source to use any positive frequencies. Write $P_j$ for the probability of sector $j$. The $n\times n$ Hankel matrix $(P_{i+j})_{0\le i,j<n}$ has rank $\min(m,n)$ for a source with $m$ distinct frequencies and rank $n$ for infinite support. This rank is the minimum number of replacement frequencies. Each frequency contributes at most one to the rank, giving the lower bound. Gaussian quadrature for the measure $d\nu/B$ supplies nodes $r_\ell$ and positive weights $b_\ell$. Taking frequencies $-A\Delta/\log r_\ell$ with probabilities $b_\ell B(r_\ell)$ attains the bound. These frequencies may lie between the original spectral lines. [Finite angular resolution and its inverse](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7318033714)

With the imported critical-line theorem [@thm-ou-ch03-imported-rh], count positive zero ordinates with multiplicity, set $S_2=\sum_i\gamma_i^{-2}=\xi''(1/2)/(2\xi(1/2))$, and draw $\gamma_i$ with probability $1/(S_2\gamma_i^2)$ at clock rate $A=S_2^{-1/2}$. A 192-bit interval calculation encloses the four quarter-turn sector probabilities in $(0.381,0.383)$, $(0.265,0.267)$, $(0.196,0.198)$ and $(0.154,0.156)$ in order. Gaussian quadrature gives the unique two-frequency mixture, up to exchange of the nodes, that reproduces all four probabilities exactly. The calculation places one frequency in $(15,17)$, between the first two positive zero ordinates, and the other in $(81,100)$. Subdividing every quadrant in half increases the minimum to four. When the labeled population probabilities for every dyadic subdivision are known at a common origin, orientation, and known rate $A$, they determine the full law of $\gamma$. The wrapped-density formula gives the Laplace transform of the mixing measure on $A/\gamma$ multiplied by a known positive weight. For angular position $0<\theta<2\pi$ and $\lambda=A/\gamma$, this weight is $\lambda/(1-e^{-2\pi\lambda})$ and the transform kernel is $e^{-\lambda\theta}$. Its values on that open interval uniquely determine the measure. If the absolute rate is unknown, the data determine the law of $A/\gamma$ and hence the frequency law up to joint scaling of $A$ and all frequencies. [Two-frequency substitute](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317818016) · [Dyadic inverse and intervals](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7318033714)

There is a second way to distinguish sources while keeping the four sectors fixed. Draw the frequency once, retain it for $s$ trials and independently reset the delay each time. For the four quadrants, put $r=\exp(-A\pi/(2\gamma))$ and $B(r)=1+r+r^2+r^3$. The conditional probability of a word of sectors $k_1,\ldots,k_s$ is $r^{\sum k_j}/B(r)^s$. The word probabilities give the moments of $d\nu/B(r)^s$ through degree $3s$. At the fixed rate the minimum number of freely chosen positive frequencies is $\min(m,\lfloor3s/2\rfloor+1)$ for $m$ distinct source frequencies and $\lfloor3s/2\rfloor+1$ for infinite support. The population joint law of two retained-frequency trials from the zero-ordinate source requires four frequencies and thus excludes the two-frequency substitute. For every block length $s$, the probability that all $s$ trials land in the first quadrant is the $s$th moment of $v=1/B(r)$. These moments determine the distribution of $v$ on $[1/4,1]$. At known $A$, $v$ is strictly decreasing in $\gamma$, so they determine the full frequency law. With unknown $A$, they determine the law of $A/\gamma$. These exact population conclusions depend on the specified source, oriented arc partition, common scale and sharing of the hidden frequency. [Measurements at a shared frequency](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7318132127)

`ARGUED` How much ambiguity remains if each trial records only whether the endpoint lands in the first quadrant? Fix the known rate $A$, retain the same positive frequency throughout each block, and draw fresh independent delays. Let the maximum block length be an integer $m\ge1$. A word of length $s$ with $k$ hits has probability $\mathbb E[v^k(1-v)^{s-k}]$, and the all-hit word gives $\mathbb E[v^s]$. Thus the exact word laws through length $m$ carry the same information as the first $m$ moments of $v$. As the finite positive frequency varies freely, $v=1/B(r)$ ranges over $(1/4,1)$.

Take a closed interval of length $L<3/4$ inside $(1/4,1)$. Set $n=m+1$ and place $n+1$ nodes $v_j$, $0\le j\le n$, at spacing $h=L/n$ across the interval. One source uses only the even nodes and the other only the odd nodes, with mass $2^{1-n}\binom nj$ at each occupied node. The binomial identities give total mass $1$ for each source. The $n$th finite difference of any polynomial of degree at most $m$ vanishes, so the two sources give identical word laws.

With transport cost $|v-v'|$, the first Wasserstein distance equals the integral of the absolute difference of the two cumulative distribution functions. Since $\sum_{i=0}^{j}(-1)^i\binom ni=(-1)^j\binom{n-1}{j}$, the absolute difference on each successive node interval is $2^{1-n}\binom{n-1}{j}$. Integrating over all the intervals gives exactly $h$. Letting $L$ approach $3/4$ shows that the supremum of distances between sources with identical word laws is at least $3/[4(m+1)]$. This lower bound applies in the hit-probability coordinate when frequencies may be chosen freely. Classical RH remains an input to the earlier preparation from actual zeros. [Moments and the distance lower bound for finite binary records](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7318921816)

### How many actual zero ordinates reproduce the four quadrants? {#ou-quadrant-actual-zero-support}

`ARGUED / CERT` Return to a single exponential delay at the same rate $A$, with the same oriented origin and the inverse-square reference law on the positive zero ordinates. Suppose each replacement frequency must now be an actual positive ordinate and its sampling probability may be chosen freely. Exactly four distinct ordinates are needed to reproduce the four labeled quadrant probabilities. One choice is given by ordinals $1,3,10,100$, with sampling probabilities approximately $0.2236,0.2431,0.2384,0.2949$. Count ordinates with their analytic multiplicities when assigning the ordinals. [Four-ordinate certificate and interval replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7318756297)

For the lower bound, use $u=1-r$, $B(r)=1+r+r^2+r^3$ and the tilted moments $h_j=\int u^j\,d\nu/B(r)$ for $0\le j\le3$. These are equivalent to the four quadrant probabilities by the binomial change of basis. The [preceding rank calculation](#ou-angular-sector-frequency-source) gives a Hankel matrix of rank two, excluding a one-ordinate source. The unique two-node Gaussian rule has nodes $\sigma<\tau$ in the $u$ coordinate. Its monic quadratic $p(U)=(U-\sigma)(U-\tau)$ is orthogonal to $1,U$. Only the first ordinate gives $u_i>\tau$, and $u_2<\tau$, so $\tau$ is absent from the spectrum. Thus two actual ordinates cannot reproduce the four probabilities either. For any positive three-node rule on $x>y>z$, the values of $p$ multiplied by the three tilted weights are proportional to $(y-z,z-x,x-y)$. A nonzero quadratic cannot vanish at all three nodes. The signs must alternate, giving $x>\tau>y>\sigma>z$ and $x=u_1$. The integral of $(U-x)(U-y)(U-z)$ vanishes, forcing

$$
z=\frac{h_3-(x+y)h_2+xyh_1}{h_2-(x+y)h_1+xyh_0}.
$$

A 192-bit interval calculation, including a bound on the full inverse-square tail, confines $y$ to ordinals 2 through 23. The denominator excludes zero for every candidate. Each resulting interval for $z$ either misses $(0,\sigma)$ or lies above $u_{12000}$ and misses every earlier eligible ordinate. Monotonicity excludes all later ordinates. For the upper bound, form the degree-three Lagrange cardinal polynomial at each of $u_1,u_3,u_{10},u_{100}$. Integrate it against $d\nu/B(r)$ and multiply by $B(1-u_i)$ to get the corresponding frequency probability. All four weights lie strictly between $0.22$ and $0.32$. They sum to one because interpolation is exact on the cubic $B(1-u)$, and the same exactness matches all four quadrant probabilities. [Interlacing, interval elimination and positive interpolation weights](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7318756297)

### Can a finite sum over prime powers resolve the small-arc difference? {#ou-prime-power-small-arc}

The prime-power calculation encloses the quadratic coefficient using the absolute convergence of the Euler product. [Prime calculation](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-small-arc-prime-calibration)

### Which readings agree on a direct arc and two orthogonal legs? {#ou-single-arc-orthogonal-order}

The direct arc and the two-leg route share a clock reading. A fixed Hurwitz reference distinguishes the two preparations through their endpoint probabilities. [Route comparison](ch03-s04-s10-s01-small-arc-order-and-prime-clocks.md#ou-small-arc-order-comparison)

<a id="ou-variable-scale-native-observer"></a>

[Total leg length and the native gate dictionary](appendix-a-rational-orthogonal-gates.md#ou-variable-scale-native-observer-details)

### Which rotor symmetries select a preparation? {#spinor-ou-gate-invariant-radial-preparations}

`MODEL / ARGUED` Let $R(q)$ be the three-dimensional rotation induced by the unit quaternion $q$. Each of the 64 bilateral gates acts on $R$ by signed permutations of rows and columns. Hence they all preserve the smooth preparation with density $1+\epsilon(\sum_{a,b}R_{ab}^4-9/5)$ relative to Haar, for $|\epsilon|<5/6$. A Haar matrix entry has fourth moment $1/5$, giving total mass one. Averaging over the left and right circles fixing the first axis gives the density $1+(7\epsilon/10)P_4(2u-1)$ for the Hopf reading $U=u$, with $P_4$ the fourth Legendre polynomial. Using the same delay, the same controlled rotation of an internal real plane and the same coherent projection onto its constant modes, the return probability at $K\gamma/2=1$ is approximately $0.492358597285$ for $\epsilon=1/2$ and $0.508195701357$ for $\epsilon=-1/2$. Haar gives $1/2$.

If the preparation is also invariant under a fixed left rotation $e^{i\theta}$ with $\theta/\pi$ irrational, it must be Haar. The powers of this rotation are dense in the first-axis circle. Composing two native gates with the same right rotor and inverting one supplies a pure left rotation that carries the first axis to the second. The two axis circles generate the unit quaternions. Whether the physical action imposes this extra invariance remains open. [Density, coherent probabilities and exact gate calculation](https://github.com/the-omega-institute/trureturing-experiments/blob/914c4e1312970c43a7d7f52c85c8af4e78c434dc/experiments/ch39-omega-research/replay/ch39-hopf-gate-invariance.md)

### Stationarity of the same arc flow and the first-arrival register count {#spinor-ou-stationary-hopf-first-arrival}

Suppose the preparation is invariant under every native bilateral gate and stationary under the logarithmic Hopf fibre flow at every real time. Its probability law must be round Haar, even when singular measures are initially allowed. For a preparation absolutely continuous with respect to Haar, stationarity at any one nonzero step already suffices. On almost every nonstationary fibre an invariant conditional law is uniform on the circle. The gates supply a second rotation axis. Under all-time stationarity even the two exceptional fibres have zero mass: their images under a change of axis meet each regular fibre in at most two points, and invariance rules out atoms. A single resonant step can instead preserve the finite Hurwitz orbit when singular preparations are allowed.

Take the [six-face Yukawa flavor windows](ch08-flavor-boundaries-and-gates.md) and the [reference xi clock](ch12-shared-arithmetic-clock.md). The imported critical-line theorem [@thm-ou-ch03-imported-rh] places the paired zeros at $1/2\pm i\gamma$. In the paired xi product their inverse-square sum is $S_2=\xi\,^{\prime\prime}(1/2)/(2\xi(1/2))$, so the reference mass of each positive occurrence is $1/(S_2\gamma^2)$. At integer time $j$, the expected deficit averages $j^2/((\gamma/A)^2+j^2)$, compared with the unit-scale inverse-square reference law. In the normalized $K=1$ clock, the first arrival among $n$ independent stationary registers has exponential rate $A=2n$. If the zero weights may be chosen freely but must be shared by all four flavor means and the first three xi times, the least number of registers is **eight**. The scale floor rules out one to three registers, the three-time forbidden band rules out five, and interval inequalities on the entire spectrum exclude four, six and seven. At eight registers, a strictly positive probability on the zero occurrences numbered 37, 93, 96, 164, 5946 and 6320 satisfies all seven conditions. For all integer times the [bounded-dilation test](appendix-a-shell-projection.md#ou-all-ticks-scaled-ordinates) requires at least 501 registers. Uniqueness of the reference radius law requires $A\gamma_1$ to be a positive zero ordinate. At $n=501$, $A=1002$. The 128-bit Arb enclosures give $\gamma_{15149}<14162.219<14162.99459<1002\gamma_1<14162.99460<14163.037<\gamma_{15150}$. These consecutive ordinates exclude 501. Thus at least 502 registers are needed, and attainment remains open. [Stationarity proof, three separators and strict six-ordinate law](https://github.com/the-omega-institute/trureturing-experiments/blob/fa1d6034fb5906b130921c5e2b81b495e547011c/experiments/ch39-omega-research/replay/ch39-hopf-stationary-haar.md)

At this minimal register count, six is the exact length of the joint prefix. On the same eight independent registers, one distribution supported on ordinates numbered 93, 95, 96, 164, 238, 396, 752 and 5330 gives the first six reference clock values exactly and puts all four calibrated flavor means inside their open windows. If any distribution matches those six and even just the closed up and signed CP windows, its seventh deficit exceeds the reference by more than $1.0579\times10^{-12}$. A rational function in the span of the constant and the first seven clock readings has reference mean above 101.66. The two flavor windows give an upper bound of 61 on the whole actual spectrum, including the tail above the first 1024 ordinates. The explicit eight-point preparation has seventh excess $3.59650085136\times10^{-11}$. [Full-spectrum proof and interval certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/8a9b3752d28cceae6a0e02dd09e76532d53c3096/experiments/ch39-omega-research/replay/ch39-six-of-seven-arrival-times.md)

For seven clock times together with all four flavor windows, the least number of independent stationary registers is sixteen. Seven rational bounds exclude the remaining smaller scales on the whole positive zero spectrum. A single distribution on ten actual ordinates realizes scale 32. For three times one can test the independence assumption experimentally within the model. Four physical registers suffice if all four are prepared independently with probability $3/5$, and the first two share one Haar spinor otherwise. This choice is independent of zero height. One distribution supported on the first, 34th, 37th, 164th and 238th ordinates attains all seven readings. Coherent preparation gives the same response when the probability of four blocks is $\sqrt{66/5}-3$. Three physical registers cannot attain even the first clock with the four windows under either block protocol. Thus a successful four-register test would exclude independent preparation under this calibration. [Weights and whole-spectrum bounds](https://github.com/the-omega-institute/trureturing-experiments/blob/8f1e2961659d2372864a31d6b27a9ede0401ed96/experiments/ch39-omega-research/replay/ch39-seven-clock-register-minimum.md)

In that four-register experiment the sharing frequency is constrained on both sides. When the two branches are measured separately and averaged, the probability that the first two registers share their spinor must lie between 4.4% and 44.2%. Every value in the closed range from 4.51% to 44.16% is attained. Fifty-five intervals of positive Bernstein coefficients certify the entire inner range; the exterior bound includes the infinite zero tail. For each sharing frequency one law over heights serves all three times and four flavor means. A fixed height law fits at most one frequency because the first clock increases strictly with the independent-branch weight. [Full-spectrum bounds and continuous witnesses](https://github.com/the-omega-institute/trureturing-experiments/blob/ed9892a67d6ef1eb26d13166148d53bd6cd2b644/experiments/ch39-omega-research/replay/ch39-four-register-probability.md)

Can the shared spinor observations instead come from two readers that share only one inverse-square zeta ordinal and sample independently conditional on it? Divide each Haar marginal into the same even number of equal cells, and measure agreement of the two cell labels. For the two four-register preparations above, this common-input model gives the target agreement at every coarser even resolution until 186 cells in the separately measured case and 246 cells for the block weights used by the coherent case. At and above those thresholds the target exceeds the maximum. For example, at 186 cells the maximum is 0.40305260 and the separately measured target is 0.40322581. These predictions concern one agreement statistic. The full joint table contains further constraints. [Finite packing and the sharp asymptotic for the shared zero ordinal](https://github.com/the-omega-institute/trureturing-experiments/blob/f1a31eec5681998db5ad31a7d34684a5ccdd5d13/experiments/ch39-omega-research/replay/ch39-xi-common-ordinal.md)

Suppose two readheads share only a label $H$, are conditionally independent given $H$, and each select one of $M$ cells uniformly. The maximum agreement depends on the label masses $w_i$. Let $T_{ij}$ be the joint mass of label $i$ and cell $j$, with row sums $w_i$ and column sums $c=1/M$. Using the same optimal conditional law at both heads attains $S^*_M=\max_T\sum_{ij}T_{ij}^2/w_i$. Write $w_i=k_ic+s_i$ with $0\le s_i<c$. Row $i$ contributes at most $(k_ic^2+s_i^2)/w_i$. All rows attain their bounds precisely when the remainders $s_i$ fit unsplit into $M-\sum k_i$ cells of capacity $c$. Privately mixing the optimal kernel of the second head with a uniform readout gives every agreement rate from $1/M$ to $S^*_M$.

The four-register copy weights $2/5$ and $4-\sqrt{66/5}$ give target agreement rates $\lambda+(1-\lambda)/M$. With the prescribed masses on zero indices $(1,34,37,164,238)$ the first rate is attainable exactly for $2\le M\le6$ and the second for $2\le M\le7$. The five-point optimum at 64 cells is $0.0611806052335129158$. Using the imported critical-line theorem, using all positive zero occurrences distinguished by multiplicity and weighted by inverse square raises the two cutoffs to $185$ and $244$. Its 64-cell optimum of $0.55838057049733026$ contains both target rates in the attainable interval. [Agreement theorem and checks at each resolution](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7311921369)

Recording both ordered labels yields a stronger test. If the target copies the same Haar cell with probability $\lambda$ and otherwise draws two independent uniform cells, the sharp attainable copy probability using a single shared inverse-square ordinal is asymptotic to $4Mw_M$, including when both readers must use the same conditional kernel. The rank bound excludes the two four-register weights from 83 and 99 cells onward, respectively. These sufficient bounds leave the first failures undetermined. Both full tables are feasible at 64 cells, as the next construction shows. [Rank obstruction and constructive sharp asymptotic](https://github.com/the-omega-institute/trureturing-experiments/blob/7396dafefe1835c1bf84aea96d69d260ceba0447/experiments/ch39-omega-research/replay/ch39-xi-common-table.md)

Recording both readheads at 64 cells gives 4,096 joint probabilities. Given the shared label $H$, draw independently at the two heads from the same cell probability vector $p_H$. Using the imported critical-line theorem, the normalized inverse-square weights of all positive zero occurrences, counted with multiplicity, permit a uniform marginal and the complete copy table $J_\lambda=(1-\lambda)uu^\top+(\lambda/64)I$ at $\lambda=2/5$, where $u$ is uniform. Assign zero occurrences 5 through 22 to 18 designated cells and use equal-mass tail groups for the other 46 cells. Another tail group of mass $0.00275$ goes to the signal cell of occurrence 5 with signal coefficient one. Occurrence 5 supplies the remaining $0.00625-0.00275$ of that cell’s signal-coefficient second moment. Its total and the corresponding total for every other signal cell equal $\lambda/64$. The background leaves a rank-one covariance deficit. Opposite shifts on the first four occurrences and on a separate tail mass of $0.0054$ supply this covariance while preserving the mean. Scaling every $p_H-u$ by $\sqrt{\lambda'/(2/5)}$ then realizes the full table for every $0\le\lambda'\le2/5$, including the second copy weight $4-\sqrt{66/5}$.

With the five fixed weights of the four-register preparation, even two different conditional kernels give shorter ranges for the complete table. Among $M\ge2$, the table at $2/5$ is attainable only at $M=2$ and the table at $4-\sqrt{66/5}$ only at $M=2,3$. At three cells the two largest atoms weigh more than $84/150$ and $33/150$. Each diagonal cell of the first target can hold only $30/150$, and each off-diagonal cell $10/150$. An interval certificate for the four conditional probability vectors excludes every allocation satisfying these nine capacities. The second target has an explicit construction that groups the five labels into three classes. [64-cell construction and five-weight proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312568453) · [Construction and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/b7769c25ab1aa191c77424549a916a13d9dda30b/experiments/ch39-omega-research/replay/ch39-sixty-four-copy-table.md)

For the complete inverse-square law on the positive ordinates of [@thm-ou-ch03-imported-rh], the third reader gives a quantitative population test at 64 cells. Given the shared zero ordinal, all three readers independently sample from the same cell law, and every single-reader marginal is uniform. Let $D=(1-2/64)\Pr(X_1\ne X_2)-\Pr(X_1,X_2,X_3\text{ all distinct})$. The target that copies a common cell on one branch and draws independent uniform cells on the other has $D=0$. If the two-reader table matches $J_\lambda$ exactly, then $D>0.05132$ for $\lambda=2/5$ and $D>0.03001$ for $\lambda=4-\sqrt{66/5}$. If its operator-norm error is at most $10^{-4}$ and the one-reader marginals are still exactly uniform, the respective lower bounds are $0.04302$ and $0.02365$. Applying these bounds to a finite sample requires a sampling-error estimate. [Proof and interval replay](https://github.com/the-omega-institute/trureturing-experiments/blob/4086f9015c94ff2a17510cfbfb03586cd3822064/experiments/ch39-omega-research/replay/ch39-three-reader-noise.md) · [Population discrepancy at finite precision](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313243278)

Consider a new preparation in which **all** readers copy the same cell on the shared branch. Given one common ordinal, the readers sample independently from the same conditional distribution, with uniform marginals over $M\ge3$ cells. Let $C_2$ be the probability that the first two labels differ and $C_3$ the probability that the first three are all distinct. Equality $C_3=(1-2/M)C_2$ forces every conditional law of positive weight to be uniform or concentrated in one cell. The two readings then determine the joint law at every length. For the full inverse-square ordinal law, the copy weight $2/5$ is attainable at exactly 3 through 25 cells among $M\ge3$, and $4-\sqrt{66/5}$ at exactly 3 through 31. The earlier four-register preparation shares only its first pair. [Collision identity and finite packing certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/0801ce37c6c397131cd80240fb00a60be78b8883/experiments/ch39-omega-research/replay/ch39-three-common-readers.md)

At trureturing revision `3c2b40898227cb21e1bb59aaa3060dec83c488d8`, external Lean compilation of the strict OmegaInit/OmegaMath declarations `Omega.ThreeHeadGap.tripleGap` and `Omega.ThreeHeadGap.collisionGap` verify the triple-sum identities under the commutative ring laws and congruence assumptions of `Omega.CommRingOps`. Both printed axiom closures are empty. For real probabilities the pointwise inequality uses `propext`, `Classical.choice` and `Quot.sound` in the official backend. For a normalized vector of nonnegative real probabilities and $M\ge3$, `Omega.ThreeHeadGap.collisionEqualityIff` proves both directions of the equality classification on the same backend with the same three axioms. Equality holds exactly for a uniform vector or a point mass. [Lean source and printed axiom closures](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312352964) · [Probability model and equality cases](https://github.com/the-omega-institute/trureturing-experiments/blob/0801ce37c6c397131cd80240fb00a60be78b8883/experiments/ch39-omega-research/replay/ch39-three-common-readers.md) · [Pointwise Lean equality classification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312555518)

For a hidden input $x$ on any probability space, let $p(x)$ be a measurable, normalized vector of $M\ge3$ nonnegative probabilities. Given $x$, all readers sample independently using this same vector. With $C_2$ and $C_3$ denoting the all-distinct probabilities above, $C_3=(1-2/M)C_2$ forces $p(x)$ to be uniform or a point mass for almost every $x$. If each one-letter marginal is also uniform, set $\alpha=C_2/(1-1/M)$. Then $0\le\alpha\le1$ and every nonempty ordered word $w$ of length $L$ has probability

$$
\Pr(w)=\alpha M^{-L}+\mathbf{1}_{\{w\text{ is constant}\}}\frac{1-\alpha}{M}.
$$

At the same trureturing revision, external Lean compilation reports that the declarations `ThreeReaderProbability.aeShape`, `ThreeReaderProbability.allWordProbabilities` and `ThreeReaderProbability.uniformMixtureWeight_mem` each have axiom closure `propext`, `Classical.choice`, and `Quot.sound` on the standard real-number backend. [Lean proof of the conditional classification and finite-word law](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312783440)

For $M\ge2$, including a binary alphabet, a four-reader measurement can recover the same law under uniform one-letter marginals. Write $a=\Pr(X_1=X_2)$ and $b=\Pr(X_1=X_2,\ X_3=X_4)$, allowing the two pairs to carry different labels. Conditional independence gives $a=E q$ and $b=E q^2$ for $q=\sum_i p_i^2\in[1/M,1]$. The relation $Mb+1=(M+1)a$ says that the nonnegative gap $(1-q)(Mq-1)$ has zero mean. Its vanishing forces the same uniform or point-mass alternatives, with $\alpha=(1-a)/(1-1/M)$. Four readers can be necessary. On two labels there are common-input preparations with identical laws for every ordered triple and four-letter total variation $1/8$. [Four-reader theorem and sharp binary example](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312958504)

For arbitrary one-letter marginals $\pi_a=\Pr(X_1=a)$, the same extremal observations fix the mass on the uniform vector to $\alpha$ and the mass on the deterministic vector at $a$ to $\pi_a-\alpha/M$. Thus a nonempty word beginning in $a$ has probability $\alpha M^{-L}+\mathbf1_{\{w\text{ constant}\}}(\pi_a-\alpha/M)$. In particular $\alpha\le M\min_a\pi_a$. [Lean proof for arbitrary marginals and endpoint masses](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313129020)

By [@thm-ou-ch03-imported-rh], the zeros with positive ordinate have the form $1/2+i\gamma_j$. In this preparation the readers share only the sampled index $j$, with probability $w_j=\gamma_j^{-2}/\sum_{k\ge1}\gamma_k^{-2}$, counting multiplicity. At equality the ordinals must split into groups of masses $v=(\alpha,\pi_1-\alpha/M,\ldots,\pi_M-\alpha/M)$, one for the uniform kernel and one for each deterministic label. For $M=2,3$, every choice $0\le\alpha\le M\min_i\pi_i$ is attainable. For $M=4,5,6$, the exact additional condition is $\max_jv_j\ge w_1$, where $0.21663040965<w_1<0.21663040966$. To see this, write $R_j=\sum_{k\ge j}w_k$. Whenever $R_j\ge (M+1)w_j$, at least one remaining target has room for $w_j$. If this holds throughout a tail, each remaining capacity tends to zero. The enclosed ratios satisfy $R_j/w_j>4.61615$ for every $j$ and $R_j/w_j>7.99875$ for $j\ge2$. Thus for four to six labels, placing the first atom is both necessary and sufficient. [Zero-ordinal partition theorem, Lean source and spectral enclosures](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313296248)

### Which preparations are stationary under one Hopf clock step? {#ou-sampled-hopf-stationary-laws}

Keep the same preparation under each of the 64 bilateral rotors and under one fixed nonzero step $F_t(q)=q\exp(ith(U(q)))$. Here $U=|z_1|^2$, $h(u)=-(K/2)\log u$ for $u>0$, and $h(0)$ is any common finite value. The two relevant angles are the turn on the Clifford torus and the turn on the opposite Hopf fibre,

$$
\theta_1=\tfrac12Kt\log2,\qquad \theta_0=t h(0).
$$

`MODEL / ARGUED` Every stationary probability is a convex combination of Haar and the uniform laws on the [finite orbits classified by the two turn angles](appendix-a-hopf-fiber-clocks.md#ou-log-hopf-stationary-laws). In particular any stationary preparation without atoms is Haar.

To see why a singular continuous law cannot survive, conjugate the sampled step by the bilateral gates. Their two independent Hurwitz factors carry the left polar axis and the right fibre axis of the Hopf reading independently through the six signed coordinate axes. For a chosen right axis $b$, the conditional law on a fibre of $q\mapsto qbq^{-1}$ is invariant under six rotations. Unless all six turn angles are rational multiples of $2\pi$, that law is uniform. The exceptional fibres are countable because all three Cartesian coordinates of their base point must come from a countable set of logarithmic resonances. A fibre about another coordinate axis intersects any one of them in at most two points. Disintegrate about that other axis. Its regular fibres have uniform conditional laws, so the intersections have conditional mass zero. Its countably many exceptional fibres meet the fixed fibre in a countable set of points, which has mass zero under the atomless preparation. The resulting pure right rotations about $i$ and $j$ generate the full right quaternion group, which forces Haar.

Any atom of positive mass belongs to a finite orbit. Put $x=\exp(-4\pi/(K|t|))$. On a finite orbit, conjugated steps at opposite polar axes make every interior pair $u,1-u$ positive rational powers of $x$. One such pair suffices to make $x$ algebraic. Choose a valuation over $2$ in a number field containing these entries. If $v(x)\ge0$, all entries $2u-1$ of the rotation matrix $\operatorname{Ad}_q$ reduce to $1$ in characteristic two. Two distinct columns would have dot product $1+1+1=1$, contradicting orthogonality. If $v(x)<0$, two distinct rational powers have distinct negative valuations, so their sum cannot equal one. Thus $u=1/2$ for every interior pair. The matrix is a signed permutation rotation, and $q$ belongs to its quaternion double cover, the 48-element binary octahedral group. Apply the two-coset calculation in the [finite-orbit classification](appendix-a-hopf-fiber-clocks.md#ou-log-hopf-stationary-laws) to this group.

For the extension $h(0)=0$, the exceptional steps are exactly the nonzero integer multiples of $\pi/(2K\log 2)$. Requiring the same preparation to be invariant under every real step as well as all 64 gates therefore forces Haar. Its direct logarithmic clock has rate $A=2/K$ in the two-quadrature return measurement. [Proof, including the zero-amplitude fibre](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310238760) · [Coherent return measurement](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7308552002)

### What synchronization permits between Haar registers {#ou-synchronous-hopf-joinings}

Apply each of the 64 bilateral gates, and a fixed nonzero step $F_t$ of the logarithmic Hopf clock, in exactly the same way to all $n$ registers. Suppose each individual spinor is Haar and the joint preparation is invariant under every such simultaneous operation. How much dependence can survive? For any finite $n$, every admissible joint law is a unique mixture of the following preparations. Partition the sites into blocks. For each block draw one independent Haar spinor and put a signed copy at every site in that block, fixing the representative's sign to be positive. Both the partition and the relative signs may be random.

`MODEL / ARGUED` For two registers the possibilities are mixtures of independent Haar spinors, $(q,q)$ and $(q,-q)$ for Haar $q$. In particular a fixed relative rotation with a deterministic second spinor can only produce the identity or the antipodal map almost everywhere. If a joint density with respect to product Haar is required, only independent registers survive for any $n$. At each right axis, the angle vector of a conjugated step under product Haar has independent continuous coordinates. Almost every vector generates a dense subgroup of the full angular torus. Stationarity makes its fibre conditionals uniform. Two right axes then force independent quaternion rotations in every register.

For a singular coupling of two Haar registers, failure of angular density at a fixed right axis $b$ requires an integer character $(k,l)$ annihilating all six polar-axis translations. If either index vanishes, one Haar marginal makes this a null event. Otherwise at a polar axis and its opposite the two registers' squared amplitudes $u,v$ must satisfy $v=cu^r$ and $1-v=d(1-u)^r$, where $r=-k/l$ and $c,d$ lie in a countable set. Since $u$ is uniform, $cu^r+d(1-u)^r=1$ can hold on a set of positive measure only as an analytic identity. Twice differentiating gives $r=1$, and comparison of coefficients gives $c=d=1$. Taking the three coordinate polar axes forces equal Hopf images along $b$. Thus the relative quaternion lies on the $b$-axis circle. On a full angular torus about a different axis $e$, varying the second angle gives a circle meeting the $b$-circle in at most two points. Hence positive mass on the exceptional set must lie on both axis circles, whose intersection is $\{1,-1\}$. On removing the two sign graphs, independent rotations about both axes force joint product Haar.

For more registers, condition on the exact partition into signed coincidences. Conditioning preserves stationarity, and each representative marginal is still Haar by the single-register result for densities. Distinct representatives almost surely differ even up to sign. Inductively each proper subtuple of representatives is independent. A nonzero integer resonance with every coefficient nonzero would express $u_n$ and $1-u_n$ as $f=c\prod_{j<n}u_j^{s_j}$ and $g=d\prod_{j<n}(1-u_j)^{s_j}$ for nonzero rational $s_j$. The first $n-1$ amplitudes are independent uniform, so a positive probability forces $f+g=1$ throughout the open cube. Differentiation at coordinate $j$ yields $f/u_j=g/(1-u_j)$, or $f=u_j$. When $n\ge3$ this cannot hold for two independently varying coordinates. A resonance with a zero coefficient is already excluded by the proper subtuple. This completes the classification.

`MODEL / ARGUED` In the coherent first-arrival experiment put $D=\min_j h(U(q_j))$, $A=2/K$, and multiply every spinor on the right by $\exp(i\gamma D)$. This preserves each block relation and the independent representatives' Haar law. Project the evolved unit state $\Psi(q_1,\ldots,q_n)=q_1$ onto the fixed real span of $\Psi,\Psi i$. In a partition with $r$ independent blocks the minimum is exponential with rate $rA$. If $p_r$ is the probability of exactly $r$ blocks, the amplitude and raw probability are

$$
B(\gamma)=\sum_{r=1}^{n}p_r\,\frac{rA}{rA-i\gamma},\qquad P(\gamma)=|B(\gamma)|^2.
$$

Two independent registers give $d_{2A}$. Two signed copies of one register give $d_A$ with the same controls. A coherent mixture with independent-pair weight $p$ gives $[4A^4+(1+p)^2A^2\gamma^2]/[(4A^2+\gamma^2)(A^2+\gamma^2)]$. If the preparation randomly chooses a component and measures it separately, its probability is $p\,d_{2A}+(1-p)d_A$. At known $A$ the entire ideal coherent curve determines all block-count probabilities. Indeed $L(z)=\sum_r p_r rA/(rA+z)$ has positive real part on the closed right half-plane. In $L(z)L(-z)$ every left pole and zero belongs to $L$, and $L(0)=1$ fixes its scale. The residues give the weights. The same block counts can correspond to different site assignments and signs. [Joint-law classification and proof of identifiability](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310639050)

For known $A$, the visible probabilities $p_r$ of the block count are determined by any $n-1$ distinct positive frequencies. This count is sharp for fixed noiseless readings. A classical mixture with weights $w_r=2p_rL(rA)$ reproduces the whole coherent curve for $p$. [Residue formula, interlacing inversion and sharp sample bound](ch02-quaternion-clocks-and-haar-zeros.md#sec-ou-2-2)

### The information cost of shared registers at finite resolution {#ou-quantized-synchronous-information}

Measure each of $n$ stationary Haar registers with the same quantizer. Give its $M=2m$ oriented cells equal Haar mass and pair antipodal cells. Write $Y$ for the joint record, $\Pi$ for the latent signed partition, $p_\pi$ for its probabilities, and $R$ for its block count. Conditional on the whole partition, the $R$ representative cell labels are independent uniform. Each appears in the record. The total correlation in nats therefore satisfies

$$
 I_M=n\log M-H(Y)=(n-\mathbb E R)\log M-H(\Pi)+H(\Pi\mid Y).
$$

The final term measures ambiguity when independent representatives land in the same antipodal pair. Read off the signed equality pattern $\sigma$ of the observed cells, with $s$ blocks. Write $\pi\preceq\sigma$ when $\sigma$ respects all signed relations in $\pi$. There are $2^s(m)_s$ records of type $\sigma$, where $(m)_s$ is the falling factorial. Any one of these records has likelihood $M^{-|\pi|}$ when $\pi\preceq\sigma$ and zero otherwise. A positive-probability type thus determines the posterior probabilities, proportional to $p_\pi M^{-|\pi|}$ over the compatible partitions. If $m\ge n$, the resulting triangular matrix has positive diagonal, so the exact frequencies of the types identify all signed-partition weights. If $m<n$, there are fewer observable types than unrestricted prior weights, and their linear map has a null direction in the probability simplex.

The chance of at least one collision is $e=\mathbb E[1-(m)_R/m^R]\le\mathbb E\binom R2/m$. If $J$ partitions have positive weight, the ambiguity is at most $h_2(e)+e\log J$, where $h_2$ is binary entropy in nats. More precisely, let $d_\pi$ count supported signed patterns obtained by merging exactly two blocks of $\pi$ with either relative sign. For a fixed prior,

$$
 H(\Pi\mid Y)=\Big(\sum_\pi p_\pi d_\pi\Big)\frac{\log M}{M}+O_{n,p}(M^{-1}).
$$

For any supported merged pattern, the finer pattern contributing through one accidental signed collision has joint probability $p_\pi/M+O(M^{-2})$ and posterior of order $1/M$. Unsupported merged patterns have probability $O(1/M)$ and bounded conditional entropy. This gives the stated coefficient. If orientations are erased, use the $m$ ray cells and the ordinary partition $\bar\Pi$ with one possible relative placement per merged pair. A single ray cell gives zero cost. The difference between the oriented and ray total correlations tends to $(n-\mathbb E R)\log2-H(\Pi\mid\bar\Pi)$, which is nonnegative because a partition with $r$ blocks admits $2^{n-r}$ sign choices.

For a fixed stationary preparation, a uniform finite budget on total correlation at arbitrarily fine resolution forces $\mathbb E R=n$ and hence product Haar. At one finite resolution, even an arbitrarily small positive budget permits sufficiently rare sharing. A physical rule imposing a resolution-independent budget would be an additional premise. The common rotor action already permits stationary copies. The first-arrival clock determines the block-count weights with its readout protocol fixed, so it determines the leading information cost. The constant also depends on block assignments and signs. [Block-count readouts](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310709667)

In the four-register calibration for three integer times and four flavour windows, with probability $\lambda$ sites 1 and 2 share one spinor and otherwise all four registers are independent. The classical witness uses $\lambda=2/5$, while its coherent counterpart fitting the same radial curve uses $\lambda=4-\sqrt{66/5}$. At finite resolution the first two oriented labels agree with probability $s_M=\lambda+(1-\lambda)/M$. Conditional on agreement or disagreement each pair is uniform in that class, and the other two sites are independent. The cost for either preparation is exactly

$$
 I_M=s_M\log(Ms_M)+(1-s_M)\log\frac{1-s_M}{1-1/M}.
$$

The coefficient of $\log M$ is $\lambda$ and the constant is $-h_2(\lambda)$. With $M=64$ the two equality rates are $0.409375$ and $0.3767130192\ldots$, and the costs are $1.03521387\ldots$ and $0.9140891\ldots$ nats. With 8,635 independent trials, thresholding the observed equality fraction at the midpoint bounds the error under either preparation by one percent using Hoeffding's inequality. [Finite-resolution proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7311096990) · [Four-register calibration](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310811935)

### Optimal registration averages that preserve change-of-line parity {#ou-native-parity-registration-averaging-details}

Use the [change-of-line registration and character decomposition modulo $16$](appendix-a-native-gate-calibration-and-clocks.md#ou-native-gate-shell-residues).

For an arithmetic sample with residue $r$ modulo $16$, draw $j=0,1,2,3$ independently and look up the address at $5^jr$. The registration probabilities are $\nu_j$, and each registration preserves change-of-line parity modulo $4$. The averaged fidelity is $\nu_j$ at $r=5^{-j}$ and $1/4$ on the odd shells. Subtract $1/4$ to obtain a function $g$ which takes values $\nu_j-1/4$ on the four residues with even change-of-line parity and zero elsewhere. Thus $g$ is orthogonal to the principal character and $\chi_4$.

For an arbitrary address law, let $\mathcal E$ be the Euclidean norm of its six character expectations other than the principal and parity characters. For the smoothed prime-power law these are $W_\chi/W_0$. The deviation of the averaged fidelity from $1/4$ is at most $\mathcal E\,\sqrt{(\sum_j\nu_j^2-1/4)/8}$. This is the product of the norm of $g$ in the uniform inner product and the norm of the six modes of the address law. On the eight residues modulo $16$, probabilities $(1+\varepsilon g(r))/8$ attain equality for all sufficiently small nonzero real $\varepsilon$. With at most $k$ registrations, $\sum_j\nu_j^2\ge1/k$ gives the smallest universal coefficient

$$
\sqrt{\frac{4-k}{32k}},\qquad 1\le k\le4.
$$

Equal weights on any $k$ distinct registrations attain this coefficient. With four equal weights the mean is $1/4$ pointwise, for every finite $X$. For the other fixed registrations, the arithmetic error is $O(X^{-1/2})$ by the frozen classical RH and Dirichlet GRH used in the calibration appendix. When the address law is known in advance, the four pure-registration means average to $1/4$. Weighting the smallest and largest of those means also gives $1/4$ exactly.

Square the fidelity after one random registration and then take its expectation. With four equally weighted registrations this second moment still differs from $5/32$ by $(3/32)\mathbb E[\chi_4(r)]$. To give both uniform-registration moments for every address law, all seven nonprincipal character expectations of the registration law must vanish, since the two moments together contain all seven modes. Character inversion then requires equal weights on all eight units modulo $16$. Multiplication here changes the gate address selected by an arithmetic sample. Both moments refer to the address statistics on the identity seed. [Sharp bounds for registration averaging and exact checks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7309900369)

### Joint registration for signed scalar and squared fidelity {#ou-native-joint-registration-averaging-details}

On the identity seed the signed scalar part $\sigma=1-d_H/2$ is $1/2$ on the one-line-change shell and $-1/2$ on the three-line-change shell. Squared fidelity $\kappa=\sigma^2$ agrees on these two shells. Use the same independent registration $r\mapsto5^jr$ and put $e_j=\nu_j-1/4$. After averaging over the registration and subtracting the uniform baseline $(1/4,1/4)$, the two readouts $(\sigma,\kappa)$ give $(e_j,e_j)$ at $5^{-j}$ and $(-e_j,0)$ at $3\cdot5^{-j}$.

Both columns are orthogonal to the principal character and $\chi_4$. Write $D^2=(\sum_j\nu_j^2-1/4)/8$. The Gram matrix in the uniform inner product and its largest eigenvalue are

$$
D^2\begin{pmatrix}2&1\\1&1\end{pmatrix},\qquad
\lambda_{\max}=D^2\frac{3+\sqrt5}{2}.
$$

The Euclidean norm of the joint mean error is at most $\tfrac{1+\sqrt5}{2}D\mathcal E$, with $\mathcal E$ the same norm of the six character expectations. The address law with probabilities $(1+\varepsilon f(r))/8$ attains equality. Here $f$ is the real linear readout in the top eigenvalue direction and $\varepsilon$ is nonzero and small enough to keep the probabilities nonnegative. With at most $k$ registrations for $1\le k\le4$, equal weights on any $k$ distinct registrations give the minimum $D=\sqrt{(4-k)/(32k)}$.

For $X>3$, weight odd prime powers $m\le X$ by $\Lambda(m)(1-m/X)$ and normalize. The six modes lie in the nonprincipal spectrum modulo $128$, so $\mathcal E\le E_X=O(X^{-1/2})$. The earlier estimate uses Ethan S. Lee’s integrated explicit formula in §4 before equation (22). Frozen classical RH controls the principal zeta term and frozen Dirichlet GRH controls the nonprincipal terms. [Smoothed weights and their remainder bounds](https://github.com/the-omega-institute/trureturing-books/blob/c52de86154cad97450819d0bf852782fa3c80bbf/books/omega-unification/en/appendix-a-native-gate-calibration-and-clocks.md#ou-smoothed-prime-power-native-scheduling)

When the address law is known, write $M=\mu(K)$, $x_j=\mu(5^{-j})-M/4$ and $y_j=\mu(3\cdot5^{-j})-(1-M)/4$. The four pure-registration deviations $(x_j-y_j,x_j)$ average to zero with equal weights. By planar convexity, at most three registrations balance both readouts. For $M=1/2$, take $64x=(3,-1,-1,-1)$ and $64y=(1,2,-2,-1)$. All eight probabilities are positive and no two deviation vectors are collinear. This law needs at least three registrations, and weights $(4,5,7,0)/16$ give exact balance. [Sharp joint mean bound and three-registration witness](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310247896)

### How do three registrations recover the signed address law? {#spinor-ou-signed-residue-law}

`ARGUED` At the identity seed, record the four categories of the signed scalar $\sigma=1-d_H/2$. Each batch samples the same address law $\mu$ modulo $16$ and keeps the index $j$ of the registration $r\mapsto5^jr$. Write $K=\langle5\rangle$, $M=\mu(K)$, $a_j=\mu(5^{-j})$, and $b_j=\mu(3\cdot5^{-j})$. In the order $1,0,-1/2,1/2$, the probabilities are

$$
P_j(\mu)=(a_j,M-a_j,b_j,1-M-b_j).
$$

The first two categories sum to the even change-of-line mass $M$. Any three distinct registrations read six address masses directly and recover the two unmeasured masses from their parity totals. With two registrations, a transfer between two unmeasured addresses of the same parity leaves the signed reports identical. [Change-of-line registration modulo sixteen and the signed scalar](#ou-native-joint-registration-averaging-details)

For two candidate laws, write $T=M-M'$, $A_j=a_j-a'_j$, and $B_j=b_j-b'_j$. Let $\delta$ be the maximum total variation between corresponding reports at the three registrations. Parity is an event in each report, so $|T|\le\delta$. The unmeasured differences are $\sum_j(T-A_j)-2T$ and $\sum_j(-T-B_j)+2T$, summing only the three measured indices. Thus

$$
\operatorname{TV}(\mu,\mu')\le
\sum_j\operatorname{TV}(P_j(\mu),P_j(\mu'))+2|T|\le5\delta.
$$

The factor $5$ is attained. For sufficiently small $t>0$, take $A_j=t,B_j=-t$ at the three measured positions and $T=t$. The unmeasured differences are $(-2t,2t)$, giving address total variation $5t$ and report total variation $t$ at each registration. When both laws share a known parity mass, $T=0$ gives the sharp factor $3$. Take $A_j=t$ at the measured positions, $A_*=-3t$ at the remaining position and all $B_j=0$. Both witnesses are small perturbations of the uniform address law.

Keeping all four registrations lowers the sharp factor to $2$, including when the two parity masses differ. Exchange the laws so $T\ge0$. Each report TV equals $T$ plus the distances of $A_j$ and $-B_j$ from $[0,T]$. Group the eight entries by sign and use the distance budget $\delta-T$ in each row to obtain $\operatorname{TV}(\mu,\mu')\le2\delta$. With $T=0$, $A=(t,t,-t,-t)$, and $B=0$, every report has TV $t$ and the address TV is $2t$. [Sign decomposition and the sharp four-registration bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310843240)

Squaring gives the probabilities $(a_j,M-a_j,1-M)$ for $1,0,1/4$. Even with all four registrations, the odd classes containing the one-line and three-line changes contribute a single total. Redistributing mass within those classes leaves every squared readout unchanged. The recovery concerns the law modulo $16$. With the smoothed prime-power preparation, reducing addresses modulo $128$ to these eight classes gives that law. [Inversion, sharp factors, and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7310764063)

### How can three settings use four registrations? {#spinor-ou-mixed-residue-settings}

For setting $i=1,2,3$, use the common baseline registration $0$ with probability $a$, and registration $i$ with probability $1-a$. The choice is independent of the address. Each record consists of setting $i$ and the signed scalar. The internal registration choice is unrecorded. Exchange the candidate laws so $T\ge0$. Put $e_j=A_j$ and $f_j=-B_j$, so both columns sum to $T$. The two report entries are $y_i=ae_0+(1-a)e_i$ and $z_i=af_0+(1-a)f_i$. Each report TV is $T$ plus the distances of $y_i,z_i$ from $[0,T]$. Invert the first column from its three $y_i$

$$
e_0=\frac{\sum_i y_i-(1-a)T}{4a-1},
\qquad e_i=\frac{y_i-ae_0}{1-a}.
$$

The second column has the same inverse. The choices $a=1/4$ and $a=1$ allow nonzero invisible redistributions. With $a=1/2$, clip $y_i,z_i$ to $[0,T]$. Invert the clipped part with parity difference $T$ and the residual part with parity difference $0$. The worst clipped part occurs at vertices of the two $[0,T]^3$ cubes and has TV at most $4T$. The two residuals in each row have absolute values summing to at most $\delta-T$. Checking the vertices of the three diamonds bounds the residual TV by $4(\delta-T)$, so the address TV is at most $4\delta$. Taking $T=t$ and all three $y_i=z_i=t$ gives the same inverse column $(5t,-t,-t,-t)/2$ twice and attains factor $4$.

The weight $a=1/2$ is uniquely optimal within this family of mixtures with a common baseline. Normalize the maximum report TV to $1$ and take $T=1$. For invertible $a<1/2$, set all $y_i=z_i=1$. The inverse gives address TV greater than $4$. For $1/2<a<1$, take both columns to be $(1,1,0)$ to get the same strict lower bound. With arbitrary parity masses, equal mixing lowers the sharp factor from $5$ for three pure registrations to $4$ for three mixed settings. For laws of equal parity mass, the respective sharp factors are $3$ and $4$. [Mixture inversion, optimal weight, and rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7311075311)

### How can we test any three mixtures of registrations? {#spinor-ou-general-mixed-residue-settings}

`ARGUED / CERT` For each setting, draw the internal registration independently of the address. Let the three rows of $P$ give the probabilities on the four registrations. Retain the difference columns $e,f$, each summing to $T\ge0$. The three reports yield $Pe,Pf$ and $T$. Form $H$ with an all-ones first row followed by the rows of $P$. If $H$ is singular, use a nonzero kernel vector for the first difference column and zero for the second to obtain identical reports. If $H$ is invertible, write $L(t,w)=H^{-1}(t,w)^{\mathsf T}$.

Normalize the maximum report total variation to $1$. Clip each entry of $Pe,Pf$ to $[0,T]$. The clipped columns lie in a cube scaled by $T$, and the two residuals in each row have absolute values summing to at most $1-T$. Thus only the vertices for $T=1$ and $T=0$ need to be compared. Let $\mathcal D=\{(1,0),(-1,0),(0,1),(0,-1)\}$. The two maxima are

$$
\begin{aligned}
C_1&=\max_{w\in\{0,1\}^3}\|L(1,w)\|_1,\\
C_0&=\frac12\max_{(y_i,z_i)_{i=1}^3\in\mathcal D^3}
       \bigl(\|L(0,y)\|_1+\|L(0,z)\|_1\bigr).
\end{aligned}
$$

Both endpoint maximizers can be scaled to differences of strictly positive probability laws. The sharp factor is $C(P)=\max(C_1,C_0)$ for arbitrary parity masses and $C_0$ for equal parity masses.

Suppose each setting draws uniformly from its own nonempty registration support. Repeated supports make $H$ singular. Choosing three distinct supports from the 15 possible supports gives 455 unordered designs, of which 232 are invertible. Exact rational evaluation of the 8 cube vertices and 64 diamond-product vertices gives minimum factor $4$, attained by four designs. In each, a common registration is paired at equal weights with each of the other three. For arbitrary probabilities, at most one entry per row exceeds $1/2$, so some column $j$ has all entries at most $1/2$. Take both difference columns to be $-2$ at that coordinate and $1$ elsewhere. The address total variation is $5$ and the maximum report total variation is at most $2$. This gives the universal lower bound $5/2$ for arbitrary probability rows. [Vertex proof and exact rational replay](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7312498727)

Let $D_P$ be the maximum report total variation, $\mu_X$ the address law of the smoothed prime powers modulo $16$, and $U$ the uniform law. Stochastic contraction and finite inversion give $D_P(\mu_X,U)\le\operatorname{TV}(\mu_X,U)\le C(P)D_P(\mu_X,U)$. The seven nontrivial characters modulo $16$ lift to distinct nonprincipal characters modulo $128$. Character orthogonality and Cauchy–Schwarz yield $\operatorname{TV}(\mu_X,U)\le E_X/2$. The explicit formula in the appendix applies the frozen classical RH and Dirichlet GRH theorems to obtain $E_X=O(X^{-1/2})$. The matrix inversion uses the calibrated finite signed readout. [Smoothed prime powers and their remainder](appendix-a-native-gate-calibration-and-clocks.md#ou-smoothed-prime-power-native-scheduling)

**At most two registrations per setting.** With arbitrary weights in each setting, the minimum factor remains $4$. The attaining designs use three pairs with a common registration and equal weights within each pair. Write $a_i,1-a_i$ for the common and private weights in row $i$. When every $a_i<1$, put $r_i=a_i/(1-a_i)$ and $R=\sum_i r_i$. On the cube with $T=1$, the common coordinate is $e_0=(\sum_i(1+r_i)y_i-1)/(R-1)$. The matrix is singular at $R=1$. Compare the cube vertex with all three readings equal to $1$ and the vertex with a $0$ in the row with largest $r_i$. These bounds give $C_1\ge4$, with equality requiring $r_i=1$ for all three rows. The other invertible designs have $C_1\ge5$. An unseen registration can be given coordinate $-2$. On a four-vertex path, fixing both end readings to $1$ and requiring $C_1<5$ forces the middle reading to vary by strictly less than $1$, so its cube endpoints cannot both be inverted. Disconnected support patterns also give $C_1\ge5$. Three pure registrations attain $5$. [Proof for arbitrary weights on pairs](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313461864)

**A local bound with more registrations.** Let $P_*$ be the equal-weight common-registration matrix and use the maximum absolute row sum $h=\|P-P_*\|_\infty$. Four cube vertices attain $C_1=4$ at $P_*$. In any feasible direction, at least one of their linear increments is at least $6h/19$. The inverse-matrix expansion has a remainder bounded by $45h^2/(1-3h)$. Thus $C(P)\ge4+3h/19$ for $0<h\le1/300$. The equal-weight design is a strict local minimizer in the full family of stochastic matrices. [Four vertex increments and their remainder](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313461864)

The global search can be restricted to at most three nonzero weights in each row and to supports with no containment between rows. For a row with all weights positive, subtract its smallest weight from every entry and renormalize. Its old readings follow from the new readings and the known parity total, with contraction of the maximum report total variation. If one row's support contains another's, subtract the largest feasible multiple of the second row from the first and renormalize. The old report is a convex mixture of the two new reports. Each operation preserves rank, reduces the number of nonzero weights and can only improve the inverse factor. [Support reduction](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313461864)

Up to relabeling, three incomparable supports including a triple have sizes $(2,2,3)$, $(2,3,3)$, or $(3,3,3)$. In the $(2,2,3)$ case, the two pairs share the registration omitted by the triple. Write the supports as $\{0,3\},\{1,3\},\{0,1,2\}$, and let $w$ be the third row's weight at registration $2$. For $w\le1/3$, the column $(1,1,-2,1)$ has all three readings in the unit cube and gives $C_1\ge5$. For $w>1/3$, eliminate the two pair readings and the total to leave one scalar equation. Comparing the all-ones vertex with vertices having one zero gives the same lower bound. As the private weights in the first two rows approach $1$ with equal weights in the third row, both $C_1$ and $C_0$ approach $5$. Thus the infimum of the full inverse factor for these supports is $5$. [Three support patterns and the infimum proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7313986608)

**The global optimum for three settings.** The infimum for support sizes $(2,3,3)$ is also $5$. For $\{2,3\},\{0,1,2\},\{0,1,3\}$, take all 250 half-integer columns with sum $1$ and $\ell_1$ norm $5$. Partition each row's probability simplex where the readings reach $0$ or $1$. Exact rational checks show that for every triple of regions, one candidate column places all three readings in the unit cube. Hence $C_1\ge5$. As the three rows approach pure readings of registrations $2,0,1$, the full inverse factor tends to $5$.

For support sizes $(3,3,3)$, use half-integer columns of norm $4$. On each of the 88 remaining products of polygons, apply Cramer's rule to express the lower bound at a fixed cube vertex using the signs of determinants and of sums over coordinate subsets. Each expression is affine in each row separately, so it suffices to check combinations of polygon vertices. Exact subdivision gives 2596 products certified by these sign conditions and 72 products within the proved neighborhoods of equal-weight pairs. This yields $C_1\ge4$. Support reduction extends the lower bound to arbitrary probability rows, and three equal-weight pairs have $C(P)=4$. Thus the global minimum is $4$. For the smoothed prime-power address law above, this design gives $\operatorname{TV}(\mu_X,U)\le4D_P(\mu_X,U)$. [Global bound, sharpness and replay code](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7314623962)

**The optimum with matching parity masses.** At $T=0$, any three-row probability matrix has a column $j$ whose three weights are at most $1/2$. Take $e=\mathbf1-4\delta_j$ and $f=0$, with $\delta_j$ the $j$th coordinate unit column. The address total variation is $3$, and each report has $|(Pe)_i|\le1$. Scaling the difference column realizes the witness at any prescribed parity mass. When the first class has zero mass, put the same difference in the second class. Three distinct pure registrations attain the upper bound $3$. Thus the optimum over all probability rows with known parity mass is $3$.

For the smoothed prime-power address law $\mu_X$, use $U_X(r)=(1+\eta_X\chi_4(r))/8$ as the reference, where $\eta_X=W_{\chi_4}/W_0$ is the parity character expectation. The laws have matching parity masses, and $U_X$ is uniform within each parity class. With three distinct pure registrations, $D_P(\mu_X,U_X)\le\operatorname{TV}(\mu_X,U_X)\le3D_P(\mu_X,U_X)$. Parseval and Cauchy–Schwarz also give $\operatorname{TV}(\mu_X,U_X)\le\bigl(\sum_{\chi\notin\{1,\chi_4\}}|\mathbb E_{\mu_X}\chi|^2\bigr)^{1/2}/2$, with the sum over the six remaining characters modulo $16$. [Sharp bound with matching parity and the reference law](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7315081797)

**Inversion with an inexact parity match.** For the same two address laws, let $D$ be the largest report total variation for the design being used, and set $t=|T|/D$ when $D>0$. At fixed $t$, three pure registrations have sharp factor $3+2t$ and the three equal-weight pairs have sharp factor $\max\{4-t/2,3+t\}$. The latter formula comes from expanding the two inverse columns against sign vectors. Each pair of signs gives one affine function of $t$ from the clipped square and residual diamond. The two designs have equal factors at $t=2/5$. [Exact factors at a fixed ratio](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317962620)

If only $0\le t\le\tau\le1$ is known, the optimal factor over all designs with independently chosen row probabilities is exactly $\min\{3+2\tau,4\}$. Pure registrations attain it for $\tau\le1/2$, and equal-weight pairs attain it for $\tau\ge1/2$. The lower bound uses the two endpoint constants. When $C_1\ge5$, the sum of the opposite support values of the same sign vector gives the lower bound $3+2\tau$. When $C_0\ge4$, a parity-matched input already gives $4$. Row reduction preserves both endpoint lower bounds. For the remaining pattern of three distinct triple supports, rational certificates cover all $14,574$ closed terminal cells and give one endpoint bound on each cell. [Proof and replay for all stochastic designs](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7319226084)

Suppose the smoothed prime-power reference uses an estimate $\widehat\eta\in[-1,1]$. Let $\Delta=|\eta_X-\widehat\eta|/2$ and let $\mathcal E_6$ be the Euclidean norm of the six character expectations above. For three pure registrations, write $D$ for the maximum report total variation against this estimated reference. Then

$$
D\le\operatorname{TV}(\mu_X,U_{\widehat\eta})
 \le\min\left\{3D+2\Delta,\ \frac12\sqrt{\mathcal E_6^2+4\Delta^2}\right\}.
$$

The second bound uses the seven Fourier differences against the same reference. If only $|\eta_X-\widehat\eta|\le\epsilon$ is known, the first bound can be written as $3D+\min(\epsilon,2D)$. [Error bound for an estimated reference](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7317962620)

<a id="ou-native-eight-counts"></a>

<a id="ou-native-eight-counts-generic"></a>

[Sharp eight-shot threshold for signed native laws](appendix-a-rational-orthogonal-gates.md#ou-native-eight-counts-details) · [Generic seeds](appendix-a-rational-orthogonal-gates.md#ou-native-eight-counts-generic-details)
