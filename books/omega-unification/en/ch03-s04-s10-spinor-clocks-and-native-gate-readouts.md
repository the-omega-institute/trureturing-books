# D.7 Spinor Clocks and Native Gate Readouts {#spinor-ou-order-erased-spinor-gap}

Can one clock-only spinor fit both orders of the legs?

`ARGUED` In the [continuous calibration of native orthogonal directions](ch03-s04-s03-native-directions-and-loop-calibration.md#ou-native-orthogonal-turn-clock), make turns about the coordinate axes $i,j$ with positive acute spinor angles $a,b$. From the identity the two orders give $Q_\pm=e^{ia}e^{jb},e^{jb}e^{ia}$. Both have real part $C=\cos a\cos b$ and hence both direct arcs from the identity have clock time $h=-\log C$. Now ask for one order-independent direct prediction fitting both **signed endpoints**, with real part also equal to $C$. The least possible maximum chord error is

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

The error budget must control a joint quantity too. For $\kappa$ bits at setting $r$, suppose the two conditional click-rate errors are at most $a_{1r},a_{2r}$ and residual conditional covariance is at most $\gamma_r$ in absolute value. The actual product mean then differs from its ideal by at most $b_r=a_{1r}+a_{2r}+\gamma_r$, because the product of two $[0,1]$ probabilities changes by at most the sum of their errors. Include preparation bias in these bounds or in a joint-preparation-law error; marginal calibration alone cannot bound covariance. Set $b=(\sum_r b_r^2/12)^{1/2}$ and suppose the reported $h$ has error at most $s$. Cauchy-Schwarz and contractivity of clipping to $[0,1]$ give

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

`ARGUED` The same depth of four readings also recovers an arbitrary random endpoint law on the native orbit. Use each of the $24$ signed Hurwitz units as a reference $e$. For every possible endpoint $q$, the score coordinate $x=\langle q,e\rangle$ takes only the values $-1,-1/2,0,1/2,1$, with $x=1$ exactly at $q=e$. On these five values the point indicator is the polynomial

$$
\mathbf{1}_{q=e}=\frac23(x+1)x(x^2-1/4).
$$

For four conditionally independent signed binary readings $Y_1,\ldots,Y_4$ of a shared endpoint, the conditional mean of the product of the first $k$ outcomes is $x^k$. Substitute these products in the expanded polynomial and average over independently prepared records to estimate the point mass $\Pr(q=e)$ without bias. If two clocks differ by at most $\eta$ in each product mean at every reference, each point mass differs by at most $5\eta/3$ and their total variation distance is at most $20\eta$. This propagates errors deterministically. Finite samples also require statistical error bounds on the product means. When only signed binary readings with linear conditional mean $\langle q,e\rangle$ are allowed, the preceding pair of native jump clocks shows that recovering an arbitrary signed endpoint law requires four readings of the same endpoint in the worst case.

`ARGUED` How are the displacement $X$ and the native spinor $Q$ coupled in the same trial? For each signed reference $e$, the target is the measure $\nu_e(A)=\Pr(X\in A,Q=e)$, or the difference of two such measures when comparing routes. Smooth the displacement with a centered Gaussian density $G$ of variance $g>0$ and write $m(\xi)=e^{-g\xi^2/2}$. Given $(X,Q)$, take conditionally independent binary readings with conditional mean $\langle Q,e\rangle$. With the [two calibrated prime weights](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-mangoldt-probe-stability) $\beta\in\{a,b\}$, measure the complex amplitudes at every real frequency,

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

A rational preparation outside the native orbit allows one input to label every bilateral action. Measure preparation cost by the height $\max_\ell|m_\ell|$ of a primitive integer representative $m$, and take the signed unit spinor $z=(i+2j+2k)/3$. `CERT` Its orbit has $288$ distinct outputs with minimum pairwise chord distance $1/3$. A full signed endpoint with chord error strictly below $1/6$ therefore identifies the gate in an individual record by nearest-point decoding. Gate frequencies over repeated records then estimate the random gate law. This experiment calls for an off-orbit preparation and full endpoint readings.

`CERT` Height $2$ is minimal for this single-input design. Among the $80$ primitive vectors of height $1$, there are $48$ with orbit size $24$ and the remaining $32$ have orbit size $96$. Among primitive vectors of height exactly $2$, orbit sizes $96,144,288$ occur $224,144,96$ times, respectively. All $96$ preparations that distinguish the full group have the same minimum chord distance $1/3$. To reproduce the count with integers, form the $288$ distinct integer matrices $M_g$ whose columns are $2$ times the images of $1,i,j,k$ under each action $g$. Deduplicating $M_gm$ gives the orbit size for each $m$. Transitivity of the isometric action makes the minimum squared pairwise chord equal to $\min_{M_gm\ne2m}\|M_gm-2m\|^2/(4\|m\|^2)$.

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

## A positive native law that needs eight shots {#ou-native-eight-counts}

`MODEL / CERT` Fix the signed Hurwitz unit group $H$, the seed $q=(2,5,10,20)/23$ and the 288 signed native roots $F=HqH$. Draw $X,Y$ independently from one law on $F$ and retain the signed endpoint $z=XY^{-1}$. At each of $1,i,j,k$, take $K$ conditionally independent signed shots on that same endpoint with positive probability $(1+z_j)/2$. Eight shots per reference recover the signed autocorrelation for every strictly positive root law on this seed. Seven can give identical counts for distinct autocorrelations even at a common small positive fundamental readout.

The count probabilities span the tensor Bernstein polynomials of degree at most $K$ in each coordinate. Interchanging $X,Y$ inverts $z$, so the output law is symmetric under quaternion conjugation. Its observations are the moments of the monomials in that box whose total imaginary exponent is even. The 3192 relative endpoints merge into 1597 inversion classes. At $K=8$ the corresponding moment matrix has rank 1597 modulo 65521, using integer endpoint numerators. This minor proves recovery of all real inversion-symmetric output laws on the stated support.

For the lower bound take the midpoint $w_x=(1+1_{x\in Hq})/312$. Let $D_{z,x}$ count $1+1_{y\in Hq}$ for all $y\in F$ whose relative endpoint $xy^{-1}$ belongs to the inversion class $z$. Then $D$ is a positive scalar multiple of the derivative of the inversion-class masses at $w$. Let $N_K$ be that matrix preceded by the inversion-even moment evaluation. Since $w_{-x}=w_x$, the central-odd moment rows vanish. In integer arithmetic the full ranks are

| Matrix | $D$ | $N_5$ | $N_6$ | $N_7$ | $N_8$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| Rank | 129 | 59 | 96 | 123 | 129 |

For a reproducible calculation, enumerate the 24 vectors of norm two in quaternion coordinates given by $(\pm1,\pm1,\pm1,\pm1)$ and the four signed coordinate axes scaled by two. Form the 288 root numerators $a(2,5,10,20)b$ over 92, with $a$ one representative per central pair and $b$ any of the 24 vectors. For each pair $x,y$ compute $x\bar y$ using these numerators and merge it with its conjugate. Build $D$ by starting each root weight at one and adding one to roots with $b=2$. For $N_K$ use the inversion-even monomials that also have even total degree. Removing any common scale from a moment row preserves its rank. The ranks up to $N_7$ are exact integer-matrix ranks and agree with reduction modulo 65521. At $K=8$ the rank-129 derivative minor modulo that prime matches the upper bound from $D$. The full rank 1597 at $K=8$ uses every inversion-even monomial, including central-odd monomials for the arbitrary output law.

Both $D$ and $N_K$ observe total mass. Their rank gap at $K=7$ therefore gives a rational zero-mass vector $v$ in $\ker N_7$ outside $\ker D$. One may take $v$ even under the central sign, since the odd direction has zero derivative at $w$. For small rational $\epsilon>0$, both $p_\pm=w\pm\epsilon v$ are strictly positive. The quadratic difference of their autocorrelations equals $2\epsilon$ times the derivative in direction $v$. Thus the seven-count laws agree while the signed autocorrelations differ.

To give this pair a common positive fundamental readout, add odd root weights $4\eta w_x\langle x,q\rangle$ to both laws, with $0<\eta<1/4$, and choose $\epsilon$ small enough to retain positivity. The added weights sum to zero. The second moment of $w$ is the identity divided by four, because it is invariant under left multiplication by $1,i,j,k$ and the four left images of each unit root form an orthonormal basis. Thus the added weights give each root law mean $\eta q$. Convolution of a centrally even measure and a centrally odd measure vanishes in either order, because the averaging and differencing idempotents of the central involution have zero product. The common odd part therefore preserves the difference of the two autocorrelations. Each autocorrelation has quaternion mean $\eta^2$, which permits every positive scalar calibration below $1/16$ in the stated native model. Both laws can have rational weights when $\eta$ is rational. The zero coordinates for the retained-mark calibration use the frozen critical-line input. [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)
