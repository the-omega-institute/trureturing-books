# Mirror contrast for finite gate programs and integer hubs

<a id="unit-contrast-at-a-hub-of-squared-norm-thirty"></a>

Compare the supremum from the [joint closure of the two mirror outputs](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-mirror-joint-reachability) with the contrast attained by a finite gate program.

## A rational ray with unattained unit contrast {#hub-ou-ray-congruence-obstruction}

`ARGUED` Within the same ternary model one can distinguish arbitrarily accurate approximation from exact finite attainment. Choose the hub

$$
h=\frac{1+2i+3j+5k}{\sqrt{39}},\qquad
2\cos(2\theta)=4/39-2 .
$$

Its three axis components are nonzero and the displayed rational number is nonintegral, so the preceding joint density result applies. The same program on both mirrors can give a projective gap arbitrarily close to one against the scalar ray. Divisibility gives a finite-word constraint.

Represent the hub by the integer quaternion $(1,2,3,5)$. Compute each ternary operation directly as $A\bar Q B$, retaining common factors. Generator squared norms are $1$ or $39$, so every output squared norm is a nonnegative power of $39$ and remains invertible modulo $5$. Use the common map $T(p)=kp\bar k$. In coordinates modulo $5$, the integer representatives of $T(h)$ and $\bar h$ agree since the final component vanishes. On each coordinate seed the corresponding representatives give the same ray as well. The map $T$ preserves the heap, inner products and norms. Thus for every finite program the two mirror readings are congruent modulo $5$, even if the reference is also synthesized by the same rule on both mirrors. An exact unit gap requires one reading to be one and the other zero, contradicting the congruence.

More explicitly, if the output and reference together use $m$ hub occurrences after full expansion, their two probabilities have a common denominator $39^m$. Consequently $1-|P_+-P_-|\geq39^{-m}$. Reuse of an intermediate preparation counts with its expanded multiplicity in $m$. This bounds finite expressions even in the absence of instrument noise.

`ARGUED` The expanded occurrence count also controls preparation error. Use projective angle distance $d(X,Y)=\arccos|\langle X,Y\rangle|$. Multiplication on either side by a unit rotor and inversion are isometries. Replacing operands separately and using the triangle inequality gives

$$
d([A,Q,B],[A',Q',B'])\leq d(A,A')+d(Q,Q')+d(B,B').
$$

If only the hub has angular error at most $\delta$ and the other seeds and gates are exact, an output with $m$ expanded hub occurrences has angular error at most $m\delta$. If the reference is synthesized, include its hub occurrences in $m$. Since $|\cos^2u-\cos^2v|\leq|u-v|$, the absolute error of each projective probability is also at most $m\delta$. If both mirrors have this preparation tolerance, the predicted gap can change by at most $2m\delta$.

The angular bound linear in expanded multiplicity can be attained. Start with $W_0=h$ and execute $W_{r+1}=[W_r,1,W_r]$, giving $W_r=h^{2^r}$. Shift $h$ by spinor angle $\delta$ along the same axis. While $2^r\delta<\pi/2$, the final ray distance is exactly $2^r\delta$. A fixed external gate preserves the distance between two inputs. Reusing the same intermediate state can accumulate many aligned errors in few instructions. The counts measure gate application and actual input multiplicity, respectively.

`ARGUED` For an integer-coordinate hub $(w,x,y,z)$ and the four labeled coordinate rays, all odd primes coprime to its squared norm can be treated together. Take any intrinsic ternary program and compare its output with a reference prepared by the same rule on both mirrors. Let $m$ count all hub occurrences in the fully expanded output and reference. The difference of their projective probabilities has the following form, for a program-dependent polynomial $C$,

$$
P_+-P_-=\frac{wxyz}{N^m}\,C(w^2,x^2,y^2,z^2),\qquad
N=w^2+x^2+y^2+z^2,\quad C\in\mathbb Z[X_0,X_1,X_2,X_3].
$$

Computing with integer quaternions gives an integer polynomial in the numerator. Changing the sign of one hub coordinate reflects four-space and fixes the four coordinate rays. Two reflections compose to a proper map preserving the heap and all projective comparisons. One reflection exchanges the roles of the original and mirror catalogue. Thus the numerator of the difference is odd separately in every coordinate. Each nonzero monomial contains all four coordinates to odd powers, leaving an integer polynomial in their squares after division by $wxyz$.

When all four coordinates are nonzero and an odd prime $p\nmid N$, every finite program's nonzero probability difference has $p$-adic valuation at least $v_p(wxyz)$. The two-operation conjugation test gives $16wxyz/N^2$, attaining the common lower bound. In particular take integer hub $(1,1,1,p)$ for prime $p\geq5$. Its squared norm is $p^2+3$ and its angle satisfies $2\cos(2\theta)=4/(p^2+3)-2$, a nonintegral rational number. The joint outputs are therefore dense, yet every finite program's gap vanishes modulo $p$. This gives infinitely many preparations with arbitrarily close approximation and no exact unit gap.

`CERT` For the particular hub of squared norm $39$, finite-step gaps give a direct check against the universal congruence. With reusable preparations and a terminal comparison to an original catalogue ray, the maximum gap in at most two ternary operations is $160/507$, rising to $661120/771147$ in at most three. The reduced denominators are coprime to $5$ and both numerators are divisible by $5$. Joint search on the two mirrors retaining simultaneously preparable intermediates gives $200$ output pairs within two operations and $3364$ within three. The preceding closure and congruence arguments govern density and finite nonattainment at greater lengths.

## Can a hub of squared norm thirty attain unit contrast? {#hub-ou-norm30-mod-four}

The calculation tests whether a hub of squared norm thirty attains unit contrast.

`ARGUED` Return to $h=(1+2i+3j+4k)/\sqrt{30}$. [Joint density](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-mirror-joint-reachability) gives a supremum of one. To decide finite attainment, use the spatial rotation $R_h$ induced by the unit spinor. Its denominator is odd, so its entries admit reduction modulo $4$. With $D$ the coordinate half-turn about $i$, direct calculation gives

$$
R_h=\frac1{15}\begin{pmatrix}-10&2&11\\10&-5&10\\5&14&2\end{pmatrix},
\qquad D=\operatorname{diag}(1,-1,-1),\qquad R_h^\top\equiv D R_h D\pmod 4 .
$$

The conjugate mirror has hub rotation $R_h^\top$. The four coordinate seeds have diagonal rotations, equal on both mirrors and commuting with $D$. Thus the two rotations output by the same program always satisfy this fixed conjugacy modulo $4$, which is preserved by multiplication and inversion. Include the inverse reference in the output to obtain relative rotations $S,\widetilde S$. They still obey $\widetilde S\equiv D S D\pmod4$. The projective probability satisfies $4P=1+\operatorname{tr}S$.

If one reading is one, its relative rotation is the identity and the other relative rotation satisfies $\widetilde S\equiv I\pmod4$. For its reading to be zero it must be a half-turn, making $\Pi=(I+\widetilde S)/2$ a rank-one orthogonal projector. The congruence gives odd denominators for the entries of $\Pi$ and implies $\Pi\equiv I\pmod2$. Its determinant would be one modulo two, although rank one forces determinant zero. This rules out unit contrast for every finite program.

With $m$ expanded hub occurrences in the output and reference together, both relative rotations have a common matrix denominator $15^m$. Their trace difference vanishes modulo $4$, so $15^m(P-\widetilde P)$ is an integer. Finite nonattainment then gives $1-|P-\widetilde P|\geq15^{-m}$.

`CERT` For the hub $h=(1+2i+3j+4k)/\sqrt{30}$, the maximum gap is $27008/28125$ with at most three ternary operations and $94392704/94921875$ with at most four, approximately $0.994425$. An attaining program with an original catalogue reference is

$$
U=[h,k,h],\quad V=[j,U,k],\quad W=[V,h,V],\quad X=[W,i,W],
$$

followed by comparison of $X$ with the coordinate ray $i$. The original and mirror probabilities are $7086104041/7119140625$ and $6651241/7119140625$, respectively. Allowing any previously prepared intermediate ray as the reference gives the same four-step optimum.

The enumeration first selects intermediates that can be prepared together, representing each by its pair of mirror outputs. There are $71432$ unordered sets of three distinct new states obtainable in the first three steps. For each set of intermediates used as operands in the fourth operation, take the union of references that can coexist with those operands. Then enumerate ordered operands, including reuse of one state. This gives $98984$ outputs and $3052944$ distinct combinations of an output with a feasible reference. Exact integer-quaternion comparisons give the same stated maximum for both reference conventions.

`ARGUED` For a primitive integer hub $(w,x_1,x_2,x_3)$, exact unit contrast by a finite program requires all four coordinates to be odd. Write $N=w^2+\sum_i x_i^2$. If $N$ is odd, the integer quaternion seeds of the two mirrors agree modulo two, hence so do all output and reference computations. The probability denominator $N^m$ is odd, so the two probabilities agree modulo two, precluding zero and one.

If $N$ is even and some coordinate is even, primitivity forces exactly two odd coordinates. Then $n=N/2$ is odd and each rotation matrix entry admits denominator $n$. For distinct axis indices $i,j,\ell$ one has

$$
(R_h)_{ij}=(x_i x_j-\epsilon_{ij\ell}w x_\ell)/n,\qquad
(R_h)_{ji}=(x_i x_j+\epsilon_{ij\ell}w x_\ell)/n,\qquad n=N/2 .
$$

where $\epsilon_{ij\ell}$ is the permutation sign. For even $w$, transposition changes each off-diagonal numerator by $\pm 2\epsilon_{ij\ell}w x_\ell$, giving $R_h^\top\equiv R_h\pmod4$. For odd $w$, precisely one spatial coordinate is odd, at index $k$. Choose a diagonal half-turn $D$ about either of the other two coordinate axes. For the entry between these other two axes the diagonal signs of $D$ are opposite. The numerators after transposition and conjugation differ by a signed $2x_ix_j$, divisible by four. On the remaining entries the same-sign test uses $2wx_\ell$ and the opposite-sign test uses $2x_ix_j$, each with an even coordinate in the relevant product. Thus $R_h^\top\equiv D R_h D\pmod4$. The rank-one projector determinant argument rules out unit contrast at any finite length. This necessary condition can be combined with the odd-prime divisibility tests.

`CERT` Four odd coordinates can indeed yield exact finite contrast. Take $h=(1+i+j+3k)/\sqrt{12}$. At most two ternary operations give a largest gap of $1/3$, allowing the final ray to be compared with any available reference. Three attain one. Take

$$
U=[k,h,k],\qquad V=[1,h,U],\qquad W=[i,V,U],
$$

then compare with the hub ray. On the original catalogue $W$ has integer representative $(3,1,-1,-1)$, orthogonal to $(1,1,1,3)$. On the mirror its representative is $(1,-1,-1,-3)$, the mirrored hub itself. The two-operation bound comes from selecting every first output, using that output together with all seeds at the second step, then checking all available references.

`ARGUED` The same example has joint density since its hub axis has three nonzero components and $2\cos(2\theta)=4/12-2=-5/3$ is a nonintegral rational number. For the same observation model, the dense preparations of squared norms $12$ and $30$ have the same limiting optimal gap. Finite attainment depends on the hub.

## Which integer hubs can only approach unit contrast? {#hub-integer-hub-height}

`MODEL` Give each tuple in the positive integer box $1\leq w,x,y,z\leq H$ equal weight, set $N=w^2+x^2+y^2+z^2$, and normalize the tuple to a hub ray. Alternatively count only primitive tuples, giving each direction one representative. Density then means the limiting proportion in these boxes as $H$ increases.

`ARGUED` Under either convention a density-one set of hubs has supremum one for the mirror gap, with every finite program giving absolute gap strictly below one. For finite attainment, fix a prime $p\geq7$. A tuple with exactly one coordinate divisible by $p$ and $p\nmid N$ cannot yield a gap of $\pm1$, by the integer polynomial formula above. Write $b_p$ for the fraction of residue classes of this type. Choose the zero coordinate and two nonzero entries. At most two values of the remaining nonzero entry make the sum of squares vanish. Hence

$$
\frac{4(p-1)^2(p-3)}{p^4}\leq b_p\leq \frac4p .
$$

For any finite set of primes $S\subseteq\{p\geq7\}$, the Chinese remainder theorem gives limiting proportion $\prod_{p\in S}(1-b_p)$ for avoiding all these obstructions. This product can be made arbitrarily small because the prime reciprocal sum diverges. To see divergence, expand the Euler product $\prod_{p\leq H}(1-1/p)^{-1}$. It covers at least the harmonic sum $\sum_{n\leq H}1/n$, whereas convergence of $\sum_p1/p$ would bound the product.

For approximation, a rational multiple $\theta$ of $\pi$ would make $2\cos(2\theta)=4w^2/N-2$ both rational and an algebraic integer. For fixed $w,x,y$, the condition $4w^2/N\in\{1,2,3\}$ allows at most three positive values of $z$, hence at most $3H^3$ exceptional tuples. The remaining hubs have three nonzero axis components and satisfy the joint density criterion above. Finally the fraction of nonprimitive tuples is at most $\sum_{d\geq2}d^{-4}\leq5/48$. Conditioning on primitivity retains a positive fraction, so both exceptional sets still have density zero.

The count also applies to angular neighborhoods shrinking to the identity ray. Take integers $H,L$, restrict $H/2\leq w\leq H$ and $1\leq x,y,z\leq L$, and let $L\to\infty$ with $L/H\to0$. Every hub lies within angular distance $\arctan(2\sqrt3\,L/H)$ of the identity ray. Each of the four coordinate intervals still grows in length, so every residue class modulo any fixed integer occurs with the same limiting frequency. The finite prime sieve above therefore makes the fraction attaining unit contrast in finitely many operations tend to zero. Meanwhile, eventually **every** hub in these boxes satisfies $1<4w^2/N-2<2$ and has three nonzero axis components. All can approximate unit contrast arbitrarily closely.

To count primitive directions alone, let $W$ be the number of admissible $w$ values. The fraction with all coordinates divisible by $d$ is at most $(1/d+1/W)d^{-3}$ and vanishes for $d>L$. Summing over $2\leq d\leq L$ bounds the nonprimitive fraction by $5/48+O(1/W)$. The same conclusion thus holds for primitive directions. This small-arc limit counts integer directions and uses a transverse sampling width $L$ that tends to infinity.

## What does it cost to distinguish mirrors on a shrinking arc? {#hub-shrinking-arc-cost}

`ARGUED` Take a prime $p\geq5$ and hub $h_p=(p+i+j+k)/\sqrt{p^2+3}$ at angular distance $\theta_p=\arctan(\sqrt3/p)$ from the identity ray. The prime $p$ divides the product of the hub coordinates and is coprime to $p^2+3$, so every finite program has absolute mirror gap strictly below one. An explicit program approaches one with a calculable cost. Compare the ray $h_p^k i h_p^{-k}$ with $j$ on both mirrors. After rotation about $(1,1,1)/\sqrt3$ through $t=2k\theta_p$, the $j$ component of $i$ is $(1-\cos t)/3+\sin t/\sqrt3$. The mirror reverses the sine term. The difference of the squared components is

$$
f(t)=\frac{4}{3\sqrt3}(1-\cos t)\sin t,\qquad
f(2\pi/3)=1,\qquad f'(2\pi/3)=0 .
$$

Choose the integer $k$ nearest to $\pi/(3\theta_p)$. Then $|t-2\pi/3|\leq\theta_p$, and $|f''|\leq4/\sqrt3$ gives $1-f(t)\leq 2\theta_p^2/\sqrt3$. This program uses $2k=O(p)$ expanded hub occurrences and comes within $O(p^{-2})$ of unit contrast. Conversely, the mirror hubs lie exactly $2\theta_p$ apart. With $m$ expanded occurrences across the output and its reference, the angular distance bound above gives $|P_+-P_-|\leq2m\theta_p$. The minimum expanded count needed to maintain any fixed gap $0<c<1$ thus has order $\Theta(p)$.

With reusable intermediates, binary powering by $[u,1,v]=uv$ constructs $h_p^k$ in at most $2\lfloor\log_2 k\rfloor$ operations. Two more implement the conjugation. Conversely, any output and reference produced with at most $d$ ternary operations together have at most $2\cdot3^d$ expanded hub occurrences. The minimum operation count for fixed $c$ therefore has order $\Theta(\log p)$. These counts assume ideal reuse. Converting them into elapsed physical time requires assumptions about the duration and availability of the operations.

Let $C_d(p)$ denote the maximum absolute contrast attainable with at most $d$ operations. For fixed $d$, shrinking the arc sends all these contrasts to zero. For fixed $p$, the rational number $2\cos(2\theta_p)=4p^2/(p^2+3)-2$ lies strictly between one and two, so $\theta_p/\pi$ is irrational. The angles $2k\theta_p$ are dense modulo $2\pi$, and the formula for $f$ gives $C_d(p)\to1$ as the budget increases. Taking the limits along primes yields

$$
\lim_{d\to\infty}\lim_{p\to\infty}C_d(p)=0,\qquad
\lim_{p\to\infty}\lim_{d\to\infty}C_d(p)=1 .
$$

`MODEL` When the instrument receives unknown pure-state copies of either $h_p$ or $\bar h_p$, the discrimination cost can be computed separately. Give the candidates equal priors, prepare the copies independently and allow a joint projective measurement. Put $s_p=(p^2-3)/(p^2+3)$. The two pure tensor products on $n$ copies have inner product $s_p^n$. On their span the difference of their trace-one projectors has trace zero and determinant $-(1-s_p^{2n})$. Its positive and negative eigenvalues give optimal binary success probability $(1+\sqrt{1-s_p^{2n}})/2$. For required success at least $(1+a)/2$, with fixed $0<a<1$, this gives

$$
n_{\min}=\left\lceil\frac{\log(1-a^2)}{2\log s_p}\right\rceil
\sim\frac{-\log(1-a^2)}{12}\,p^2 .
$$

A fixed §38.18 gate with a scalar reference measured on each copy already achieves the same order. Use the analyzer $(1+i+j+k)/2$ from above. The two click probabilities are $(p\pm3)^2/[4(p^2+3)]$, with gap $3p/(p^2+3)$. Threshold the sample mean of $n$ independent bits halfway between the probabilities. Its variance is at most $1/(4n)$, so Chebyshev's inequality bounds the error by $1/[n(3p/(p^2+3))^2]$. The copy requirement for fixed success thus also has order $\Theta(p^2)$. The binary powering budget assumed reusable spinor preparations. The copy budget describes an instrument supplied with unknown inputs.

For this fixed gate the limiting success probability can be computed directly. Let the copy count $n$ increase along with the prime $p$, with $n/p^2\to t>0$. The two click probabilities above both approach $1/4$. Subtract the midpoint of the two predicted means from the total click count and divide by $\sqrt{3n}/4$. Under the two candidates the limiting distributions are normal with respective means $\pm2\sqrt{3t}$ and unit variance, by the central limit theorem for bounded independent Bernoulli variables. The midpoint decision thus has limiting success $\Phi(2\sqrt{3t})$, where $\Phi$ is the standard normal distribution function. With joint measurements, $s_p^{2n}\to e^{-12t}$ gives limiting success $(1+\sqrt{1-e^{-12t}})/2$. For the same growth of the copy count as $p^2$, these limits predict distinct success curves for the stated native per-copy reading and the joint measurement.

## Can a hub attaining unit contrast in finitely many operations lie arbitrarily near the identity? {#hub-finite-unit-contrast}

`ARGUED` Fix the axis $n=(i+j+3k)/\sqrt{11}$ and write $h(t)=\cos t+n\sin t$, with ray angles taken modulo $\pi$. For $t_*=\arccos(1/\sqrt{12})$, the hub $h(t_*)$ admits the three-operation unit-gap program above. For any positive integer $q$ and integer $a$, put

$$
t=\frac{t_*+a\pi}{q}.
$$

Raising $h(t)$ to the power $q$ recovers the ray of $h(t_*)$. The same program on the mirror recovers the conjugate ray. Use this prepared ray everywhere the three-operation construction calls for its hub, including the final reference. The resulting gap is exactly one. For a fixed $q$ these angles are spaced by $\pi/q$, so increasing $q$ approximates any point on this arc. Choosing $a=0$ in particular gives unit-gap examples tending to the identity ray. Each constructed $t/\pi$ is irrational because $t_*/\pi$ is irrational. Hence all these examples also satisfy the joint density criterion.

The set of hubs on this arc that attain unit contrast in finitely many operations is at most countable. Fix any finite program of ternary operations and a choice of reference. Its signed gap $D(t)$ is a finite trigonometric polynomial because unit quaternion multiplication, conjugation and the squared projective inner product are polynomial in the coordinates. At $t=0$ the catalogues agree ray by ray, so $D(0)=0$ and $D(t)^2=1$ has only finitely many solutions per period. Taking the union over the countably many finite programs gives the claim. In every open angle interval on this fixed axis, hubs attaining unit contrast in finitely many operations are dense and have measure zero. Almost every angle permits arbitrarily close approximation to unit contrast. Finite-resolution angular calibration by itself cannot decide whether the gap can reach one.

How sensitive is an exactly separating preparation to calibration error? Suppose the program and reference contain a total of $m$ expanded hub occurrences. Let the angular error of each mirror hub be at most $\delta$, with exact auxiliary seeds and operations. On the side giving ideal probability one, the perturbed output and reference lie at most $m\delta$ apart. On the side giving zero, they remain at least $\pi/2-m\delta$ apart. For $m\delta\leq\pi/4$ the observed gap is at least $\cos(2m\delta)$. Angular error can accumulate to first order, while the loss in probability contrast at its maximum is at most $2\sin^2(m\delta)$.

The quadratic term can be computed on the fixed axis above. Set $x=\tan(t)/\sqrt{11}$ and use the representative $(1,x,x,3x)$. For the three-operation program $U,V,W$ with the hub as reference, the signed gap, taking the mirror probability minus the original one after normalization, is

$$
D(t)=\frac{3456x^5(7x^2-1)}{(11x^2+1)^4}.
$$

At $t=t_*$ we have $x=1$. As a function of $x$, the expression on the right has first and second derivatives $0,-2$ there, and $dx/dt=12/\sqrt{11}$. In the program that first takes a power $q$, shifting the root angle by $\epsilon$ along the same axis gives contrast

$$
D(t_*+q\epsilon)=1-\frac{144}{11}(q\epsilon)^2+O(|q\epsilon|^3).
$$

This expansion holds as $q|\epsilon|\to0$. For angular errors in arbitrary directions the preceding lower bound applies with $m=4q$. The three-operation output contains three expanded hub occurrences and the reference adds one more. Along $t_*/q$ approaching the identity ray, a sufficiently small fixed relative angular tolerance still allows a uniform positive contrast. If the absolute angle interval includes zero, it contains the identity hub, where every program gives zero contrast.

Return to the [catalogue of integer hubs](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-norm30-mod-four).

## Fixed and redrawn native gate words {#hub-native-word-queries}

<a id="hub-word-native-one-two-random-channel"></a>

**Which observations can tell one random hexagram gate from two independent ones?** `MODEL` In the [bilateral instructions of §38.18](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-luders-gate-process-test), draw the two rotors $L,R$ independently and uniformly from $T=\{(1+\sigma_1 i+\sigma_2 j+\sigma_3 k)/2:\sigma_i=\pm1\}$. One instruction implements $U_{L,R}(x)=Lx\bar R$. Give equal priors to one instruction and a composition of two independent instructions. Prepare any input on the four complexified quaternion modes, with any reference. First, use one sampled complete word once and discard its address record.

`ARGUED` Both samplers induce the same channel $\rho\mapsto I_4\operatorname{tr}(\rho)/4$. Let $e_a$ range over $1,i,j,k$. The sixteen $U_{e_a,e_b}$ are an orthonormal matrix basis under $\operatorname{tr}(V^\dagger W)/4$. On a maximally entangled probe the Choi vector of a gate therefore has coordinates $L\otimes R$ in this basis. Independent signs give $\mathbb E[LL^{\mathsf T}]=I_4/4$, and likewise on the right. The Choi state is $I_{16}/16$, giving the completely depolarizing channel. Drawing an independent second gate composes that channel with itself.

If the observer receives the exact compiled rotation, the two distributions have total variation $27/32$. On one side the real part of a two-rotor product is $(1-\sum_i\sigma_i\tau_i)/4$. It takes values $-1/2,0,1/2,1$ with probabilities $1/8,3/8,3/8,1/8$. For the rotation to belong to the original $64$ gates, the two real parts must both be $1/2$ or both be $-1/2$, giving probability $(3/8)^2+(1/8)^2=5/32$. Each specific rotation has probability at most $1/64$ under the two-step sampler since fixing the first instruction and the product determines the second instruction. Total variation thus equals the two-step probability outside the one-step support. If the record identifies rotations differing by an overall sign, both real parts need only have magnitude $1/2$, an event of probability $1/4$. The same argument gives total variation $3/4$. A compiler record, a projective rotation record and a single process measurement thus give different operational meanings to equivalence.

<a id="hub-word-native-one-two-fixed-word-two-probes"></a>

**Can two uses of the same hidden word reveal how many instructions it contains?** `MODEL` Use the two preparations from the [one- and two-instruction sampler](#hub-word-native-one-two-random-channel). In each trial select a word length and draw one complete word, then apply it separately to two independently prepared four-level maximally entangled probes. Withhold the address record and allow the receiver any joint terminal measurement. Both probes in a trial share the same sampled word.

`ARGUED` The Choi coordinates are $L\otimes R$. Regrouping the two left copies and the two right copies gives the joint output density operator under each hypothesis as $\Sigma_j\otimes\Sigma_j$. Here $\Sigma_j$ is the one-sided average $\mathbb E[|q\otimes q\rangle\langle q\otimes q|]$ for two uses of rotor ray $q$. One instruction gives eight equally likely half-integral rays. Among the $64$ equiprobable ordered one-sided products, each half-integral ray occurs four times and each coordinate ray eight times. Quaternion multiplication and rotational symmetry of the three imaginary axes give the counts. Half the products have real part of magnitude $1/2$ and occupy the eight half-integral rays equally. Eight products have real part of magnitude one, and the remaining twenty-four split equally among the three imaginary axes.

Put $D=(\sum_{i=0}^3|ii\rangle)/2$. Split the symmetric subspace into the span of $D$, the six symmetric off-diagonal directions and the three diagonal directions orthogonal to $D$. Expanding $q\otimes q$ for half-integral rotors, distinct nonconstant sign monomials have zero averaged product. For the coordinate distribution simply average the four projectors onto $|ii\rangle$. This gives the eigenvalue on each direction in the table.

| Subspace | Dimension | One instruction $\Sigma_1$ | Two instructions $\Sigma_2$ |
| --- | ---: | ---: | ---: |
| Span of $D$ | $1$ | $1/4$ | $1/4$ |
| Symmetric off-diagonal | $6$ | $1/8$ | $1/16$ |
| Traceless diagonal | $3$ | $0$ | $1/8$ |

Both hypotheses give zero weight to the antisymmetric subspace. On the support of $\Sigma_1\otimes\Sigma_1$, each of its weights is at least the corresponding weight under $\Sigma_2\otimes\Sigma_2$. The two-instruction probability of staying in the one-instruction support on one side is $5/8$. Thus the trace distance between the complete outputs is $1-(5/8)^2=39/64$. Declare two instructions if either side clicks in its traceless diagonal subspace, and one otherwise. On these two fixed probes with equal priors, the optimal single-trial success is $103/128$, about $80.47\%$. Redrawing a complete word afresh for each probe sends the two inputs independently through the completely depolarizing channel and gives identical outputs again.

<a id="hub-word-native-optimal-two-query-word-length"></a>

**Can a joint choice of the two inputs extract all the information about the hidden word length?** `MODEL` Reuse the [same sampled word twice](#hub-word-native-one-two-fixed-word-two-probes) and assign equal priors to the two lengths. The four complexified quaternion modes can be represented by complex two-by-two matrices acted on by $X\mapsto LXR^\dagger$. Vectorization gives a spin-$1/2$ unitary factor on the left and a conjugate spin factor on the right. Write $C$ for the four coordinate quaternion rays and $T$ for the eight half-integral rays.

`ARGUED` On the two left spins from the two uses, select the symmetric three-dimensional subspace and maximally entangle it with a three-dimensional reference. Prepare the right spins and their reference the same way. For two rotors on one side, let $t$ be the real part of their relative rotor. The normalized trace of its symmetric-square representation is $(4t^2-1)/3$. Indeed, its spin eigenvalues are $e^{\pm i\theta}$ with $t=\cos\theta$, so its symmetric-square eigenvalues are $e^{2i\theta},1,e^{-2i\theta}$. A relative rotor between $C$ and $T$ has real part of magnitude $1/2$. The corresponding probe outputs have zero overlap. Their spans are orthogonal, so each side can resolve the coordinate and half-integral classes.

One instruction always gives $(T,T)$. Two instructions put each side in $T$ independently with probability $1/2$, giving $(T,T)$ on just $1/4$ of trials. Declaring one instruction on $(T,T)$ and two otherwise gives equal-prior success $7/8$. This attains the [projective rotation record bound](#hub-word-native-one-two-random-channel). The rotation laws have total variation $3/4$, and conditional on a rotation all ordinary channel-query statistics depend only on that rotation. Thus further uses cannot improve on $(1+3/4)/2$. One use gives optimal success $1/2$, and two uses with triplet references recover all available word-length information.

<a id="hub-word-native-three-uses-projective-rotation"></a>

**How many uses are needed to identify the entire projective rotation implemented by a hidden word?** `MODEL` In the [shared-word experiment](#hub-word-native-one-two-random-channel), allow any rotation generated by the §38.18 instructions. Every use accesses the same ordinary four-mode unitary channel. Overall phase is unobservable. Each side admits twelve quaternion rays, yielding $144$ distinct channels.

`ARGUED` Three parallel uses suffice. Take three spin-$1/2$ factors on one side. The singlet of the first two spins tensored with the third spin supplies a spin-$1/2$ subspace, with normalized trace $t=\Re p$ for a relative rotor $p$. The symmetric cube has dimension four. For spin eigenvalues $e^{\pm i\theta}$ its eigenvalues are $e^{3i\theta},e^{i\theta},e^{-i\theta},e^{-3i\theta}$ and its normalized trace is $2t^3-t$. Prepare a maximally entangled probe on each of these orthogonal subspaces, attach orthogonal reference labels, and coherently superpose the branches with squared amplitudes $1/3,2/3$. The output inner product for two rotor candidates is

$$
 f(t)=\tfrac13 t+\tfrac23(2t^3-t)=\frac{t(4t^2-1)}{3}.
$$

Distinct one-sided Hurwitz rays have relative real part $0$ or $\pm1/2$, precisely the roots of $f$. Apply this preparation on both sides. The overlap for two bilateral candidates is the product of their two one-sided factors, so the $144$ outputs are mutually orthogonal and one joint measurement distinguishes them perfectly.

Two uses cannot achieve this goal. The two-copy representation on one side splits into a one-dimensional antisymmetric block and a three-dimensional symmetric block. Its matrices lie in a linear space of dimension at most $1^2+3^2=10$, giving at most $100$ bilaterally. Known operations and adaptive controls between calls can be dilated to known isometries with all records retained. The final pure state then depends by a fixed linear map on the entries of the unknown tensor $U\otimes U$. The candidate outputs span at most $100$ dimensions, which cannot accommodate $144$ orthogonal states. Three is therefore the minimum number of uses for complete projective-rotation readout.

<a id="hub-word-native-estimate-word-reuse"></a>

**If the device sometimes redraws its word, can one measure reuse frequency separately from the word-length mixture?** `MODEL` Use the [two-use triplet probe](#hub-word-native-optimal-two-query-word-length). With probability $a$ both calls share one sampled instruction. With probability $b$ they share a two-instruction word. With probability $f=1-a-b$ the calls redraw words independently. The fresh words use the uniform sampler for their respective lengths. Within each new word the two rotor factors of each instruction are independent and uniform. The instructions in a two-instruction word are independent. Conditional on the mechanism, the draws are independent of the input.

`ARGUED` Measure two disjoint events. Let $E$ mean that the two physical spins on at least one side land in the antisymmetric singlet, and $TT$ that both sides click in the triplet Choi subspace for half-integral rotors. A reused word preserves the physical triplet on each side, so $E$ comes solely from the redraw branch. Both calls on that branch are completely depolarizing. On each side the two physical spins and their reference end in $I_{12}/12$, independently across sides. Each side thus lands in its physical triplet with probability $3/4$, giving $\Pr(E)=7f/16$.

In a real rotation basis for the triplet, the four coordinate rotors have diagonal sign matrices spanning the three-dimensional diagonal space. The eight half-integral rotors have nonzero entries on one of two inverse three-cycles. The four sign patterns for either permutation span three dimensions. Their normalized Choi vectors thus span the six-dimensional off-diagonal space. The redraw probability of clicking there on one side is $6/12$. Both the redraw and the reused two-instruction branches give $TT$ with probability $1/4$. A reused single instruction always gives $TT$. The same measurement setting therefore yields

$$
 f=\frac{16}{7}\Pr(E),\qquad
 a=\frac{4\Pr(TT)-1}{3},\qquad b=1-a-f .
$$

The two readouts recover the weights of all three mechanisms. The two possible lengths within the redraw branch give identical outputs here. The information about length comes from correlations retained across calls.

<a id="hub-word-native-singlet-redraw-comparison"></a>

**How reliably can a change of rotation be detected when two gate draws may be arbitrarily correlated?** `MODEL` Use the [left and right spins of the complexified four modes](#hub-word-native-optimal-two-query-word-length). Two ordinary channel calls supply projective rotations $g,h$ from the group generated by §38.18. The pair may be correlated and its marginals biased. Prepare the left spins across the two slots in a singlet and do the same on the right. Check whether both pairs return to their respective singlets. Flag a change when either leaves its singlet.

`ARGUED` Let $t_L,t_R$ be the real parts of the one-sided relative quaternions, with signs depending on the lifts. A common spin rotation preserves the singlet, so the return amplitude on one side is the relative spin matrix's normalized trace $t$. The conjugate representation on the right gives the same return probability. Conditional on the gate pair the sides are independent, giving flag probability $1-t_L^2t_R^2$. Equal projective rotations have zero false-alarm probability. For unequal rotations at least one side has $|t|=0$ or $1/2$, so detection probability is at least $3/4$. If the population flag probability is $F$ and the actual projective rotations differ with probability $p$, then

$$
 F\le p\le\min(1,4F/3).
$$

The worst-case detection guarantee is optimal with one ordinary call per slot. Any zero-false-alarm test must handle an identity first slot and a second slot differing from identity only by a left half-integral rotor. Purify all auxiliary and intermediate operations and let $\rho$ be the reduced left-spin state just before the second slot. The overlap of the two output purifications before processing is $\operatorname{tr}(\rho U)$, with $U=tI+i\,v\cdot\sigma$ and $t=1/2$, so its modulus is at least $1/2$. A zero-false-alarm test can use only the component orthogonal to the identity output, giving detection probability at most $3/4$. Thus the singlet experiment attains the optimum. A zero population flag probability forces equality of the two implemented projective rotations almost surely. Multiple instruction histories can implement that rotation.

<a id="hub-word-native-indistinguishable-redraw-populations"></a>

**If every single-use readout is available, how much narrower can the interval for the change probability become?** In the [singlet comparison](#hub-word-native-singlet-redraw-comparison), let $F$ denote the flag probability and $p$ the probability that the projective rotations differ. `ARGUED` For each $F\in[0,1]$ there are realizable full single-use statistics compatible with every $p$ in $[F,\min(1,4F/3)]$.

Fix the first slot to identity and the right side of the second slot to identity as well. Draw the remaining left rotor uniformly from the four coordinate rays $C=\{1,i,j,k\}$ or uniformly from the eight half-integral rays $T$. Both single-use left channels send $\rho$ to $I_2\operatorname{tr}(\rho)/2$. For $C$ this is the average of the four Pauli conjugations. For $T$ it follows from the rotor-coefficient second moment $I_4/4$. With one call per slot these populations thus agree for every input, reference and readout. The coordinate population has equal slots on $1/4$ of trials. The half-integral population always gives different slots. Both flag with probability $3/4$.

For any lower $F$, mix each population with the same identity pair, giving the original population weight $4F/3$. The two mismatch rates become $F$ and $4F/3$. For $F>3/4$, instead mix each with the same always-flagged pair, for example identity against a pure imaginary coordinate rotation on the left. Give the always-flagged pair weight $4F-3$. The mismatch rates become $F$ and $1$. In either case, mixing the two observationally identical populations attains every intervening rate. The construction bounds what single-use data can guarantee in the worst case. Additional device calibrations may constrain a particular population further.

<a id="hub-word-native-unbiased-equal-rotation-rate"></a>

**Can the fraction of equal rotations be measured without a prior model for the gate draws?** `MODEL` In each trial draw a possibly correlated pair of projective rotations $g,h$ and hold each fixed for that trial. Independently prepare two copies of the [cross-slot singlet comparison](#hub-word-native-singlet-redraw-comparison). Each comparison calls $g,h$ once each and reads singlet return separately on the left and right. Conditional on the pair, the two return bits $S_1,S_2$ on one side are independent with probability $z=t^2\in\{0,1/4,1\}$, and the sides are conditionally independent as well.

`ARGUED` The two one-sided rotor rays agree exactly at $z=1$. On the three allowed values, the indicator equals $(4z^2-z)/3$. Give each side the score

$$
 W=\frac{4S_1S_2-(S_1+S_2)/2}{3}.
$$

Zero, one and two returns score $0,-1/6,1$, respectively. The conditional mean is exactly the indicator that this side agrees. Multiplying the scores gives $Y=W_LW_R$, whose population mean is the probability of equal projective rotations. An individual trial can have a negative score. For $n$ independent identically distributed trials the range is $[-1/6,1]$. Thus $n\ge49\log(2/\delta)/(72\epsilon^2)$ suffices for the sample mean to be within $\epsilon$ of the truth with probability at least $1-\delta$.

Three ordinary queries per trial cannot identify this population parameter in general if access order is selected classically. Fix the right side to identity. Use the [uniform distributions $C,T$](#hub-word-native-indistinguishable-redraw-populations), and, given both slot types, draw the left rotors independently from their respective classes. One population chooses $(C,C)$ or $(T,T)$ with equal probability. The other equally chooses $(C,T)$ or $(T,C)$. Their joint law difference is $(C-T)\otimes(C-T)/2$. On every classical branch with at most three calls, at least one slot occurs at most once. Its one-use mean channel agrees for $C$ and $T$, so that branch has zero probability difference. Adaptive classical slot choices preserve this equality after summing the unnormalized branch probabilities. The equality rates are $(1/4+1/8)/2=3/16$ and zero. Four calls suffice for an unbiased estimate, whereas a cap of three calls on every trial prevents universal identification even with arbitrarily many independent trials.

<a id="hub-word-native-six-uses-certain-equality"></a>

**How many calls certify that two fixed words implement the same rotation on this trial?** `MODEL` Each slot supplies a fixed bilateral Hurwitz rotation channel. A protocol may retain quantum references and select the next slot using classical records. Equality concerns projective rotations, so different words may qualify. Apply [three-call projective rotation identification](#hub-word-native-three-uses-projective-rotation) to each slot and compare the labels. Six calls decide equality for every pair.

`ARGUED` With a cap of five calls, a device that never declares unequal rotations equal cannot declare equality even once with positive probability on two identity inputs. Group accepting records by their slot schedule. In each group some slot appears $k\le2$ times. Hold the other slot at identity, keep the right factor of the chosen slot at identity, and vary its left rotor $q$. In the Choi representation of the quantum network this group of records defines a positive tester operator $E$. Writing $u(q)$ for the vectorized $U(q)$, the acceptance probability of the group is $\|E^{1/2}u(q)^{\otimes k}\|^2$, with any normalization absorbed into $E$. This vector amplitude is homogeneous of degree $k$ in the four real coordinates of $q$. Zero acceptance probability makes the vector vanish. Intermediate measurements and feedback within the group are already included in $E$. [Quantum network testers](https://arxiv.org/abs/0904.4483)

For $k=2$, the uniform coordinate units $C=\{e_0,e_1,e_2,e_3\}$ and the uniform half-integral representatives $H=\{(1,\pm1,\pm1,\pm1)/2\}$ have the same second moment $I_4/4$. Thus the two averages of the accepting amplitude agree. Every term for $H$ vanishes, as does every term for $C$ except possibly the identity $e_0$. Its amplitude must vanish too. For $k=1$, $H$ spans the four-dimensional space. For $k=0$ the amplitude is constant. Summing the accepting groups proves the bound. Fixed representatives supply phase conventions in this calculation. Vanishing on a record of fixed degree $k$ is invariant under a change of representative sign.

This explains the negative scores in the [four-call population estimator](#hub-word-native-unbiased-equal-rotation-rate). A nonnegative single-trial score unbiased for every population would vanish almost surely on each unequal input and would have to be positive with nonzero probability on two identities. Declaring equality whenever the score is positive would contradict the five-call bound.

<a id="hub-word-native-rh-spectral-gate-score"></a>

**Can two harmonic readouts of a paired-zero clock test whether a phase path fits the native rotation overlaps?** `MODEL` Choose finitely many conjugate zero pairs on the critical line supplied by the [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis), with symmetric probability weights on their signed ordinates $\gamma$. Couple one path clock difference $s$ to the rotation angle $s\gamma$. Take the reference rotation to be identity. The tested rotation has left rotor $\cos(s\gamma/2)+i\sin(s\gamma/2)$ and right rotor identity. Draw the ordinate once per trial. Use the same rotor in two independently prepared singlet comparisons. The coupling and the sampling weights specify the experiment.

`ARGUED` Write $M(s)=\mathbb E\cos(s\gamma)$. At fixed $\gamma$ the singlet return probability is $z=(1+\cos(s\gamma))/2$. The [signed score of two singlet returns](#hub-word-native-unbiased-equal-rotation-rate) has conditional mean $P(z)=(4z^2-z)/3$. The double-angle formula gives
$$
m(s)=\mathbb E P(z)=\frac{2+3M(s)+M(2s)}6,\qquad P(z)=\frac43(z-1/8)^2-\frac1{48}.
$$
The three native Hurwitz overlap values $z=0,1/4,1$ contribute $0,0,1$, respectively. If the population mean is $m<0$, at least a fraction $-48m$ of the trials fall outside those three values. The coefficient is sharp. Use a single pair $\pm\gamma_0$ with $\gamma_0>0$ and set $s=\arccos(-3/4)/\gamma_0$. Every trial gives $z=1/8$ and the mean is $-1/48$. Mixing this setting with trials using a native rotor of overlap $z=0$ realizes equality in the fraction bound for every negative mean in the allowed range. An individual score can already be negative on native data. The test uses the population mean and concerns the compatibility of the specified phase coupling with the native overlap spectrum.

If the second measurement redraws the ordinate independently with the same weights, sharing the draw increases the mean by $\frac43\operatorname{Var}(z)$. Both signs of a single pair give the same $z$, so the two sampling schemes agree in that example. The fraction bound is sharp as the population of rotations varies. Attainability for a fixed catalogue and delay depends on the available overlaps. For instance, $q=1/2+i\sqrt3/2$ lies outside the discrete group and still has $z=1/4$. The two harmonics may also be measured at two separate delay settings with identical weights. The single-pair example defines its ideal delay using the exact ordinate.

<a id="hub-word-native-four-uses-overlap-alphabet"></a>

**How can one decide whether an unknown population of phase paths uses only the three native overlap values?** `MODEL` Use identity as a known reference, keep the tested rotor fixed within a trial, and let $z\in[0,1]$ be its squared real part. The scalar alphabet of Hurwitz units is $A=\{0,1/4,1\}$. The target is the support of $z$ with unknown rotation axes. Independently prepare four [singlet comparisons with the same rotor](#hub-word-native-rh-spectral-gate-score). Their return bits $X_1,\ldots,X_4$ each have probability $z$ conditional on that rotor.

`ARGUED` The population mean of $X_1(1-X_2)(X_3-1/4)(X_4-1/4)$ is
$$
G=\mathbb E\!\left[z(1-z)(z-1/4)^2\right].
$$
The integrand is nonnegative on $[0,1]$ and vanishes precisely on $A$. Thus the exact population mean is zero if and only if $z$ belongs to $A$ almost surely. A finite sample estimates this mean, and an individual score can be negative.

Two finite populations show what three calls can resolve. The first assigns weights $(21,56,1)/78$ to $0,1/4,1$, respectively. The second assigns weights $(64,14)/78$ to $1/8,1/2$. Substitution gives identical moments through degree three. The first population's fourth moment exceeds the second's by $7/1664$. Their respective values of $G$ are therefore $0$ and $7/1664$.

Even with reference systems and adaptive controls, the two populations can give identical data through three calls. Conditional on $z$, draw the rotor $q=\sqrt z\pm i\sqrt{1-z}$ with a fair sign and hold it fixed throughout the trial. The probability of a classical record with $k$ calls is homogeneous of degree $2k$ in the real rotor coordinates: its amplitude and conjugate amplitude each contain $k$ rotor factors. Averaging the sign removes terms of odd imaginary degree. Every surviving term is proportional to $z^{k-j}(1-z)^j$. When $k\le3$ the two populations consequently agree on every record probability. The lower bound concerns the scalar overlap alphabet. Identifying specific gate axes also requires directional information. Each call here applies the same unknown rotor once at the prescribed setting. The known identity reference costs no unknown call. Changing the delay of a phase clock supplies a different setting.

<a id="hub-word-native-body-axis-shared-frame"></a>

**When can several third-turn paths seen from different directions all belong to one native gate frame?** `MODEL` For a one-sided projective rotor whose squared overlap with identity is $1/4$, choose the positive-real representative $q=(1+\sqrt3\,n)/2$ with $n$ a unit imaginary quaternion. The unoriented axes of the half-integral native units are the four body diagonals of a cube. Both senses of rotation are allowed on every line. One common change of frame is available for the entire list. A phase clock driven by a nonzero conjugate pair $\pm\gamma_0$, with $\gamma_0>0$ and ideal delay $s=\arccos(-1/2)/\gamma_0$, realizes the same angle class. Reversing the ordinate reverses the rotation and preserves the axis line. The ordinates lie on the critical line furnished by the [frozen classical RH declaration](lean:D5/S3/Zeros/GRH.riemannHypothesis). The drive and the choice of axis specify the preparation.

`ARGUED` Merge coincident lines and choose arbitrary unit representatives $n_j$. The entire list fits one frame exactly when every distinct pair satisfies $|n_i\cdot n_j|=1/3$ and every distinct triple satisfies
$$
(n_i\cdot n_j)(n_j\cdot n_k)(n_k\cdot n_i)=-1/27 .
$$
The vertex directions of a regular tetrahedron can all be oriented to have pairwise dot product $-1/3$, proving necessity. Conversely, orient each remaining line to have dot product $-1/3$ with the first. The triple condition then forces each remaining pair to have the negative sign too. For $m$ lines the Gram matrix is $(4I-J)/3$, where $J$ is the all-ones matrix. Positivity gives $m\le4$. An orthogonal map can take the representatives to $m$ of the tetrahedral directions. If it reverses orientation, negate all the target representatives to obtain a proper rotation of the same lines. The empty and single-line cases hold directly.

For example, three unit axes can have all three pairwise dot products $+1/3$: their Gram eigenvalues are $5/3,2/3,2/3$. Each pair fits some native frame, while the triple has no common frame. For the axis projections $P_j=n_jn_j^{\mathsf T}$, the three-axis readout $\operatorname{tr}(P_iP_jP_k)$ is the product above and is independent of sign conventions. The Gram determinants are $20/27$ for the positive product and $16/27$ for the negative one. Both give the same squared projection overlap $1/9$ on every pair.

<a id="hub-word-native-three-uses-hurwitz-membership"></a>

**In a calibrated rotor frame, how can one test whether an unknown transport belongs to the native set?** `MODEL` Start with one rotor factor. The four coordinate rays and eight half-integral rays form the projective Hurwitz units $H$. Reuse the same unknown unit rotor $q$ three times on independent maximally entangled probes. In a fixed Pauli basis the joint normalized Choi vector is $q^{\otimes3}$. Measure its projection onto the orthogonal complement of the span of the twelve native cubes $h^{\otimes3}$.

`ARGUED` Write $x_j=q_j^2$. The probability of a flag from this projection is
$$
F(q)=\sum_j x_j\!\!\sum_{\substack{i<k\\i,k\ne j}}(x_i-x_k)^2
=5\sum_jx_j^2-4\sum_jx_j^3-1 .
$$
In the twenty-dimensional symmetric cube the coordinate units supply the four pure cubes. Remove the pure-cube components of the half-integral representatives $(1,\pm1,\pm1,\pm1)/2$. Their eight sign characters give eight independent directions. Four correspond to monomials with three distinct coordinates. Each of the other four combines with equal weight the three monomials $q_i^2q_j$ at a fixed $j$ and $i\ne j$. In the normalized symmetric basis their entries are $\sqrt3\,q_i^2q_j$. Subtracting each triple's mean and summing the squared residuals gives the first expression. Expanding with $\sum_jx_j=1$ gives the second. If two or three coordinates are nonzero, there is a positive $x_j$ for which the remaining triple contains both a positive entry and a zero. If all four are positive, vanishing forces all entries in every triple to agree, so all four equal $1/4$. Thus $F$ vanishes precisely on $H$. For example, $q=(1+\sqrt3\,i)/2$ has squared overlap $1/4$ with identity and still flags with probability $3/8$.

Two calls do not suffice to test the property for arbitrary populations. The uniform law on $H$ has second moment $I_4/4$. Its fourth moments are $\mathbb E q_i^4=1/8$, $\mathbb E q_i^2q_j^2=1/24$ for $i\ne j$, and zero for the remaining entries. These second and fourth moments equal those of the uniform sphere in $\mathbb R^4$. Multiplying the entire set on the left by $a=(3+4i)/5$ applies an orthogonal map and preserves the moments. The coset $aH$ is disjoint from $H$. On a fixed call schedule each outcome probability with its intermediate records is homogeneous of degree $2k$ in the coordinates after $k$ ordinary channel calls, with $k$ factors each from the amplitude and its conjugate. Thus every observation through two calls agrees for the two populations.

For a bilateral gate, project the left and right Choi factors in the same three calls and flag when either side flags. Even for correlated factors, zero population flag probability is equivalent to almost-sure membership in the native bilateral set. A finite sequence of trials without a flag still carries sampling uncertainty.

## Resolving a shared delay at finite budget {#hub-native-delay-budget}

<a id="hub-word-native-two-delay-prime-four"></a>

**Does a change of observation slice separate two prime-power echoes at the same setting?** `MODEL` In the equal superposition of the histories $|0,1\rangle$ and $|2,2\rangle$, use delay $s$ on the first probe and $t$ on the second. Their phase difference is $s\Gamma_0+t\Gamma_1-(s+t)\Gamma_2$. Use the two earlier unit-visibility preparations whose three pair rates are $1/4$ and whose all-shared fractions are respectively $1/4$ and zero. Let $P_+,P_0$ be their joint projection probabilities. Put $x=M(s)$, $y=M(t)$, $z=M(s+t)$ for the centered width-one signed Poisson law. Independent draws between partition blocks give
$$
 A(s,t)=8(P_+-P_0)=1-x^2-y^2-z^2+2xyz.
$$
Indeed the five partition contrasts are $1,z^2,y^2,x^2,xyz$ in the order (all, only $01$, only $02$, only $12$, independent). The same expression is the Gram determinant of $1,e^{is\Gamma},e^{i(s+t)\Gamma}$ in the spectral probability space. [Same-trial joint projection](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-mode-joint-phase)

`ARGUED` Take the complete spectrum and put $r=\log2$, $a=M(r)$, $b=M(2r)$, $J_2=\log2/(\sqrt2 Z)$ and $J_4=\log2/(2Z)$. Let $D_+$ and $D_-$ be the right-minus-left slope jumps at $u=0$ along $(s,t)=(r+u,r+u)$ and $(r+u,r-u)$. Reversing the direction of a scalar argument preserves its slope-jump sign. The two terms from lag $r$ therefore agree on the two slices. The sum $s+t$ crosses $\log4$ at speed two on the first slice and stays fixed on the second. This gives
$$
 D_-=-4a(1-b)J_2,\qquad D_+-D_-=4(a^2-b)J_4.
$$
Enclose the first $10142$ zero pairs at $r,2r$ and bound the omitted numerator at each delay by $0.04614-Z_{10142}$ as in the earlier prime-power calculation. This yields $-0.38255<a<-0.36856$, $-0.05208<b<-0.04003$ and $5.28<D_+-D_-<6.00$. The subtraction isolates the response of the combined delay even while both individual delays encounter the first prime. [Tabulated heights and tail enclosure](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="hub-word-native-prime-four-square-readout"></a>

**Can finite delay settings detect the isolated echo?** `CERT` Use the [two-delay probability contrast](#hub-word-native-two-delay-prime-four) at $r=\log2$. Put $r_\pm=r\pm h$ and measure
$$
 R_h=\frac{A(r_+,r_+)+A(r_-,r_-)-2A(r_+,r_-)}{h}.
$$
Symmetry combines two opposite corners into one setting. The resulting mixed difference cancels each term that depends on only one of the two delays. At $h=1/20000$, measure both preparations at all three settings with absolute error at most $10^{-6}$ in each of the six probabilities. The measured $R_h$ exceeds $3$ for the full Poisson spectrum and is below $3$ when only the first two conjugate pairs are retained and renormalized. This comparison assumes the indicated phase settings and unit visibility.

To bound the finite-step error, use $a_\pm=M(r_\pm)$, $a=M(r)$, $b=M(2r)$ and $e_\pm=M(2r\pm2h)-b$. Direct expansion gives
$$
 hR_h=2(a^2-b)(e_++e_-)+2b(a_+-a_-)^2
 -(e_+^2+e_-^2)+2\sum_{\sigma=\pm}(a_\sigma^2-a^2)e_\sigma.
$$
For the full spectrum on the relevant arcs on either side of $r,2r$, the explicit formula gives $|M''|<100$. Indeed, away from the atoms and within $[0.58,1.51]$, its bound is $(Z+2\cosh(1.51/2)+(1-e^{-1.16})^{-1})/Z$. A one-sided secant of length $0.1$ taken away from the nearby atom stays in the same smooth interval and gives $|M'|\le2/0.1+100(0.1)/2=25$. Thus $|a_\pm-a|\le25h$, $|e_\pm|\le50h$ and $|(e_++e_-)-2hJ_4|\le100(2h)^2$. With $|a^2-b|<0.21$ and $|b|<0.053$, substitution in the expansion gives $|R_h-4(a^2-b)J_4|<16000h$. Using $A=8(P_+-P_0)$, the raw probability errors add at most $64\times10^{-6}/h=1.28$. Hence the measured full-spectrum result exceeds $5.28-0.8-1.28=3.20$.

For a cutoff at the second positive height $\gamma_2<22$, $|M'|\le22$ and $|M''|\le22^2$ everywhere. Differentiating the Gram polynomial gives $|\partial_s\partial_t A|\le12\cdot22^2$. Its integral over the square is $hR_h$, so the measured finite-spectrum result has magnitude at most $48\cdot22^2 h+1.28<2.45$. Higher cutoffs need their own finite-step bound. [First positive ordinates and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="hub-word-native-fixed-budget-sharing"></a>

**Which shared labels can be read at a fixed total delay?** `MODEL` Give the two distinguishable probes in the histories $|0,1\rangle$, $|2,2\rangle$ positive delays $s,t$ with $s+t=L=\log2$. Let $p_A,p_{01},p_{02},p_{12},p_I$ be the five partition probabilities (all labels shared, just the indicated pair shared, or all drawn independently). Use the same mixture for every setting, independent draws between partition blocks and unit visibility. With $M$ the centered width-one signed Poisson characteristic function, put $x=M(s)$, $y=M(t)$, $z=M(L)$. The return probability gives the contrast
$$
 C(s,t)=2P(s,t)-1=p_A+z^2p_{01}+y^2p_{02}+x^2p_{12}+zxy\,p_I.
$$
Swapping the two delays gives $C(s,t)-C(t,s)=(y^2-x^2)(p_{02}-p_{12})$. At $s=L/128$ the coefficient lies between $-0.502$ and $-0.466$. Thus errors of at most $\eta$ in each of the two probabilities change the inferred difference of fractions by at most $8.59\eta$ for calibrated spectral coefficients. The common budget refers to the sum of phase delays with equal gains on the two probes. [Two-probe histories and partition contrasts](#hub-word-native-two-delay-prime-four)

`CERT` Four settings recover the complete mixture. Take $s=kL/128$ in the order $k=1,127,4,16$ and let $R$ have rows $(1,y_k^2,x_k^2,x_ky_k)$. Solve $R(\alpha,\beta,\chi,\omega)^\top=(C_k)_k$. Then $p_{02}=\beta$, $p_{12}=\chi$, $p_I=\omega/z$, $p_{01}=(1-\alpha-\beta-\chi-\omega/z)/(1-z^2)$ and $p_A=\alpha-z^2p_{01}$. Four is minimal for fixed scalar probability settings of this mixture. Each gives an affine functional on its four-dimensional simplex, and a nonzero kernel direction through the interior gives indistinguishable preparations.

For a reproducible rank check put $u_k=(y_k^2+x_k^2)/2$, $v_k=x_ky_k$ and $d_1=y_1^2-x_1^2$. The determinant is $-2d_1$ times the oriented two-dimensional determinant of the differences of $(u_4,v_4),(u_{16},v_{16})$ from $(u_1,v_1)$. Evaluate the same oriented area with cyclic choices of the base point and intersect the enclosures. Use interval cosines at the first $10142$ positive ordinates with radius $3\cdot10^{-9}$ and weights $2/(1+\gamma^2)$. Their weight sum $Z_H$ and the upper bound $Z<0.04614$ enclose the absolute omitted numerator by $0.04614-Z_H$. Division by $Z\in[Z_H,0.04614]$ gives $-0.383<z<-0.368$ and $-0.0161<\det R<-0.0037$ for the full spectrum. [Paired heights, normalization and tail bound](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

<a id="hub-word-native-fixed-budget-visibility"></a>

**Can the same total delay calibrate an unknown visibility?** `MODEL` Suppose a common visibility $0<V\le1$ multiplies every contrast, so $C_{\rm obs}=2P_{\rm obs}-1=VC$. Write $q_\pi=Vp_\pi$. Applying the four-setting inversion to the observed contrasts gives $q_{02},q_{12},q_I$ and $\alpha=q_A+z^2q_{01}$. With $K=q_{02}+q_{12}+q_I$, the complete set of compatible visibilities for feasible data is
$$
 V\in[K+\alpha,\ K+\alpha/z^2]\cap(0,1].
$$
Indeed $0\le q_{01}\le\alpha/z^2$, $q_A=\alpha-z^2q_{01}$ and $V=K+\alpha+(1-z^2)q_{01}$. Every such choice gives the same contrast at *every* split of $L$ using the original histories. For example, an all-shared preparation of visibility $z^2$ and a preparation sharing only $01$ at visibility one both give $C_{\rm obs}=z^2$. [Fixed-budget readouts](#hub-word-native-fixed-budget-sharing)

`CERT` Keep the source labels and their joint law fixed. At $s=127L/128$, $t=L/128$, switch the addressed histories from $|0,1\rangle,|2,2\rangle$ to $|0,2\rangle,|1,1\rangle$, using the same detector visibility. The phase difference now reads $s\Gamma_0+t\Gamma_2-L\Gamma_1$. The roles of the coefficients for $01$ and $02$ exchange. Subtracting the already measured contrast at this split gives
$$
 C'_{\rm obs}-C_{\rm obs}=(q_{01}-q_{02})\bigl(M(L/128)^2-z^2\bigr).
$$
The preceding interval calculation gives $0.7702<M(L/128)<0.7866$ and $|z|<0.383$, so the coefficient exceeds $0.44$. If each probability has absolute error at most $\eta$, the inferred difference $q_{01}-q_{02}$ has error at most $4\eta/0.44$ with calibrated spectral coefficients. This fifth setting recovers $q_{01}$, then $q_A$, $V=\sum q_\pi$ and $p_\pi=q_\pi/V$. Five settings are minimal for fixed scalar probabilities in this common-visibility model. The feasible $q_\pi$ have a five-dimensional interior and each contrast is linear in them. At $V=0$ every observed probability is $1/2$. A separate unknown visibility for the permuted histories would introduce another parameter.

<a id="hub-word-native-unordered-delay-splits"></a>

**How often must the clock split change if the source labels can be addressed in any order?** `MODEL` Keep $L=\log2$ fixed. Count an unordered pair $\{s,t\}$ as one split. Changing the labels addressed by the histories leaves the source law fixed. Write $w=(z^2,y^2,x^2)$ for the three pair coefficients, $h=zxy$ and $\bar w=(w_1+w_2+w_3)/3$. At each split a permutation of the labels permutes only the entries of $w$. Write the visible pair weights as $q_{\rm pair}=S(1,1,1)/3+r$ with $\sum_i r_i=0$. Then all readings at this split consist of the same scalar $\mu=q_A+\bar w S+h q_I$ plus known linear functionals of the same two unknown coordinates in $r$. Consequently all readings at $m$ unordered splits have rank at most $m+2$, even when all six permutations are measured. The interior has dimension four at known positive visibility and five at unknown common visibility. Thus at least two or three distinct splits, respectively, are necessary.

`CERT` Both minima can be attained together with the minimum count of probabilities. For known visibility divide it out and use $q=p$. At $s=L/128$, measure the three cyclic permutations and subtract their mean. This determines $r$ because the cyclic coefficient matrix on the plane $\sum r_i=0$ has determinant $\tfrac12\sum_{i<j}(w_i-w_j)^2>0.208$ (choose the cyclic order giving a circulant matrix). At $s=16L/128$ a single reading suffices. Subtract its now known contribution from $r$ to obtain the second $\mu$. At both splits $p_A=1-S-p_I$ gives
$$
 \mu-1=(\bar w-1)S+(h-1)p_I.
$$
The full-spectrum intervals from the four-setting experiment enclose the determinant of these two rows, in the indicated order, between $-0.155$ and $-0.124$. This recovers every fraction from four probabilities at two unordered splits. For unknown visibility the five-setting construction already uses just the three splits represented by $s/L=1/128,4/128,16/128$. [Four-setting spectral bounds](#hub-word-native-fixed-budget-sharing) · [Fifth visibility setting](#hub-word-native-fixed-budget-visibility)

## Distinguishing finite spectral cutoffs {#hub-finite-spectral-cutoff-tests}

<a id="hub-probe-native-cutoff-mixture-collision"></a>

**Can the four fixed-budget probabilities distinguish a change in spectral cutoff from a change in sharing?** `CERT` Use unit visibility and the four delay splits $s=kL/128$ with $L=\log2$ and $k=1,127,4,16$. On retaining the first $n$ signed zero pairs, normalize their weights anew and denote the three cosine means at $s,L-s,L$ by $x,y,z$. Let $B_n$ have a first row of five ones and four contrast rows $(1,z^2,y^2,x^2,zxy)$. For the seven- and eight-pair cutoffs, both matrices have full rank. Nevertheless the seven-pair preparation $p=(1,1,1,1,1)^\top/5$ and the eight-pair preparation $p'=B_8^{-1}B_7p$ give exactly the same four probabilities. In the order (all, $01$, $02$, $12$, independent), the entries of $p'$ lie respectively within $0.00002$ of $0.17775,0.27632,0.24903,0.24903,0.04787$. They are all positive, and the first row gives their exact sum of one. [Fixed-budget partition contrasts](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-fixed-budget-sharing)

To reproduce the certificate, give each of the first eight tabulated heights radius $3\cdot10^{-9}$ and weight $2/(1+\gamma^2)$. At each delay divide the weighted cosine sum by the matching partial weight sum. Interval determinant expansion gives $-0.0059570<\det B_7<-0.0059568$ and $-0.010345<\det B_8<-0.010344$. Replacing column $j$ of $B_8$ by $B_7p$ and dividing its determinant by $\det B_8$ encloses each entry of $p'$. For an instrument known to use one of these two cutoffs, add one pure $01$ reference preparation at either original split. Its return probability $(1+z^2)/2$ lies between $0.66381$ and $0.66382$ for seven pairs, and between $0.64608$ and $0.64609$ for eight. A threshold of $0.655$ identifies the cutoff with probability-estimation error at most $0.008$ and lets one select the corresponding inverse. Four-dimensional rank controls recovery after calibration. The exact collision concerns this particular four-reading design. [Tabulated positive ordinates and accuracy](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="hub-probe-native-cutoff-swap-calibration"></a>

**Which asymmetry survives an unknown cutoff and unknown visibility?** `MODEL` Keep the same nonempty signed-height prefix, or the full spectrum, and the same positive visibility $V$ across both preparations. Put $s=(\log2)/128$, $t=127s$. From the measured contrasts $2P-1$ form the difference $D$ between the settings $(s,t)$ and $(t,s)$. On the unknown mixture it equals $Vd_n a$, where $a=p_{02}-p_{12}$ and $d_n=M_n(t)^2-M_n(s)^2$. On a second preparation known to share only $02$, the corresponding difference is $D_{\rm ref}=Vd_n$. Thus $D/D_{\rm ref}=a$. The same two clock settings and four probabilities suffice for this directional fraction difference, even when the height prefix and the common visibility are both hidden. [Fixed-budget swap law](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-fixed-budget-sharing)

`CERT` The first signed pair gives $-0.079310<d_1<-0.079308$. All prefixes of two or more pairs, and the full spectrum, give $-0.747<d_n<-0.419$. To check the range, enclose each of the first $10142$ tabulated positive ordinates within $3\cdot10^{-9}$. Accumulate both weighted cosine numerators and the common denominator after each pair. The smallest lower endpoint and greatest upper endpoint for $2\le n\le10142$ exceed $-0.746326$ and fall below $-0.419875$, respectively. For every longer prefix use the same omitted-weight allowance $0.04614-\inf Z_{10142}$ in both numerators and a denominator between $\inf Z_{10142}$ and $0.04614$. This encloses $d_n$ between $-0.502$ and $-0.466$. The sign of $D$ therefore already determines the opposite sign of $a$ at every allowed cutoff. [Full-spectrum and tail calibration](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

If every probability estimate has absolute error at most $\eta$, each contrast difference has error at most $4\eta$. For $V|d_n|>4\eta$ the ratio of the measured differences then has absolute error at most $8\eta/(V|d_n|-4\eta)$, using $|a|\le1$. One can use the observed $|\widehat D_{\rm ref}|$ directly as the denominator in the error bound $8\eta/|\widehat D_{\rm ref}|$ whenever it is nonzero. This last certificate uses only the observed reference and the stated probability error.

<a id="hub-probe-native-adjacent-cutoff-resolution"></a>

**How expensive is it to resolve two adjacent high cutoffs?** `MODEL` Keep the partition probabilities $p_\pi$ fixed. Compare the first $n$ signed height pairs with the first $n+1$, writing $\tau=w_{n+1}/Z_{n+1}$ for the weight of the added pair in the longer prefix. Suppose its ordinate is new. Under a partition $\pi$ with $b_\pi$ independent blocks, the longer-prefix law on triplets having only old heights is exactly $(1-\tau)^{b_\pi}$ times the shorter-prefix law for that partition. The longer law on the old support is therefore pointwise dominated by the shorter law, also after mixing. Its missing mass equals the probability of seeing a new height. The total variation distance of the entire signed triplets is exactly
$$
 \delta=\sum_\pi p_\pi\bigl(1-(1-\tau)^{b_\pi}\bigr),\qquad
 b_A=1,\quad b_{01}=b_{02}=b_{12}=2,\quad b_I=3.
$$
Every fixed-budget phase readout of these triplets changes its click probability by at most $\delta\le 1-(1-\tau)^3$. The bound also follows by coupling without any distinct-height assumption. As $\gamma_{n+1}$ grows, $\tau\to0$, so no fixed positive probability tolerance separates every pair of adjacent cutoffs, even with the partition law known. [Calibration with a bounded choice of cutoffs](#hub-probe-native-cutoff-mixture-collision)

`CERT` For $m$ independent trials and equal prior probabilities for the two cutoffs, the optimal error with access to the signed triplets is $(1-\delta)^m/2$. Indeed the product longer law is dominated on all-old records, and seeing any new ordinate identifies the longer prefix. Postprocessing into phase readings preserves this lower bound on error. Compare $n=10141$ and $n+1=10142$. Enclosing each tabulated height to $3\cdot10^{-9}$ and normalizing the pair weights $2/(1+\gamma^2)$ gives $4.36120743\cdot10^{-7}<\tau<4.36120744\cdot10^{-7}$. Three independent labels maximize $\delta$. In that case the minimum number of complete triplets for a mean error of at most $5\%$ is $\lceil\log(0.1)/(3\log(1-\tau))\rceil=1{,}759{,}899$. Every three-label phase experiment in this sampling model needs at least this many independent trials for these two cutoffs. [Tabulated heights and precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

<a id="hub-probe-native-randomized-cutoff-drift"></a>

**Can a drifting detector distinguish the seven- and eight-pair cutoffs?** `MODEL` Prepare only the partition $12$ and keep $s+t=L=\log2$ in each trial. Its ideal contrast is $M_n(s)^2$ for cutoff $n$. Choose between settings $s_+=483L/512$ and $s_-=100L/512$ by an independent fair sign $B$ on each trial. Allow either realized first delay to differ from its nominal setting by up to $0.0002$, with the second delay completing the same total. On these two bands the contrast difference $d_n=M_n(s_++e_+)^2-M_n(s_-+e_-)^2$ is bounded by
$$
 -0.04012<d_7<-0.03010,\qquad 0.03008<d_8<0.03952 .
$$
For verification give each of the first eight tabulated positive heights radius $3\cdot10^{-9}$. Split each delay band into 64 equal closed intervals, evaluate the weighted cosine mean on each with normalized weights $2/(1+\gamma^2)$ for the chosen prefix, square, and take the interval hull before subtracting the two band enclosures. The two errors $e_\pm$ may vary independently within their bands. [Seven- and eight-pair calibration](#hub-probe-native-cutoff-mixture-collision) · [Zero-table precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/)

Let a click be $X\in\{0,1\}$. Conditional on the past, allow a common additive contrast offset $b_j$ and common positive visibility $V_j$ to drift between trials. Both must be chosen before the fair setting, and the two conditional click probabilities must lie in $[0,1]$. Thus the conditional contrast at the realized setting is $b_j+V_j M_n(s)^2$. Score $Y_j=B_j(2X_j-1)$. Conditional averaging over the two possible settings cancels $b_j$ and yields a mean at most $-0.015V_j$ for seven pairs and at least $0.015V_j$ for eight. Random jitter within the stated bands obeys the same inequalities. A baseline allowed to follow the chosen address could cancel its entire contrast by setting $b_{j,B}=-V_jM_n(s)^2$ at zero jitter, producing a fair click at either cutoff.

`ARGUED` For a fixed $N$ use the sign of $\sum_jY_j$, with positive sign indicating eight pairs. If $\sum_{j\le N}V_j\ge vN$ almost surely for known $v>0$, the wrong-decision probability under either cutoff is at most $\exp(-N(0.015v)^2/2)$, including a tie in the error bound. Indeed a $[-1,1]$ score centered by its conditional mean satisfies the conditional Hoeffding exponential-moment bound $\exp(\lambda^2/2)$. Iteration and exponential Markov with $\lambda=0.015v$ give the stated one-sided probability. At $v=0.8$, $41{,}608$ trials suffice for a $5\%$ error bound under either cutoff.

<a id="hub-probe-native-sequential-cutoff-stopping"></a>

**When can the randomized cutoff test stop early?** `ARGUED` Suppose now that each trial has visibility $V_j\ge v>0$, with the same predictable-offset and delay-error conditions. Write $a=0.015v$, $r=(1+a)/(1-a)$ and $S_k=\sum_{j=1}^kY_j$. Start at zero and stop upon reaching either $+A$ (eight pairs) or $-A$ (seven pairs), for a positive integer $A$. Under either cutoff the mean stopping time is at most $A/a$, and the probability of choosing the wrong cutoff is at most $1/(1+r^A)$. [Randomized settings and score](#hub-probe-native-randomized-cutoff-drift)

To see this, take the signed score $W_k=S_k$ under eight pairs and $W_k=-S_k$ under seven. Each increment equals $+1$ or $-1$ and its conditional mean is at least $a$. If $\tau$ is the stopping time, summing the conditional drift through $\tau\wedge k$ gives $a\,\mathbb E(\tau\wedge k)\le\mathbb E W_{\tau\wedge k}\le A$. Passing to the limit proves the mean bound and almost sure termination. The conditional probability of a $+1$ step of $W$ is at least $(1+a)/2$, so $r^{-W_k}$ is a supermartingale. Its stopped values are bounded by $r^A$. If $q$ denotes the wrong-exit probability, taking the limit gives $qr^A+(1-q)r^{-A}\le1$, as claimed.

With $v=0.8$ one has $a=3/250$ and $r=253/247$. Choosing $A=123$ bounds the error by $0.049636$ and the expected number of trials by $10{,}250$. The trial count is random. These guarantees use the visibility floor at every trial so that measurements taken before stopping have the required conditional drift.

## Prime harmonics of a rotor flag {#hub-choi-prime-harmonics}

<a id="hub-probe-native-choi-prime-harmonics"></a>

**Where do the prime powers enter a three-use rotor flag?** `MODEL` Draw one signed zero ordinate $\gamma$ from the centered width-one Poisson law, with total pair weight $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counting multiplicities. At a calibrated unit imaginary axis $u$ use the same rotor $q=\cos(s\gamma/2)+u\sin(s\gamma/2)$ in all three Choi probes in a trial. With $M(t)=Z^{-1}\sum_{\gamma>0}2\cos(t\gamma)/(1+\gamma^2)$, the mean flag probabilities on a coordinate axis and on a body diagonal satisfy
$$
 P_i(s)=\frac{1-M(2s)}4,\qquad
 P_{(i+j+k)/\sqrt3}(s)=\frac{1-M(3s)}9.
$$
Indeed substitute the squared rotor coordinates in $F=5\sum q_j^4-4\sum q_j^6-1$. At angle $\theta=s\gamma$ this gives $(\sin^2\theta)/2$ on $i$ and $(1-\cos3\theta)/9$ on the body diagonal. The latter is the axis of the native factor $(1+i+j+k)/2$. The delay sweep assumes a source with a continuously adjustable angle about that calibrated axis. [Three-use Hurwitz flag](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-uses-hurwitz-membership)

`ARGUED` For $k=2,3$ the corresponding curve is $(1-M(ks))/k^2$. The full-spectrum explicit formula gives a right-minus-left jump of $\Lambda(n)/(Z\sqrt n)$ in $M'$ at $\log n$ for each prime power $n$. Thus at $s=(\log n)/k$ the first derivative of the measured probability jumps **downward** by magnitude $\Lambda(n)/(kZ\sqrt n)$. Away from these points at positive delays the curve is smooth. In particular the first prime appears at $(\log2)/2$ on the coordinate axis and at $(\log2)/3$ on the body diagonal. Any finite catalogue gives a finite trigonometric polynomial with continuous derivative. The jump describes the full-spectrum population mean. [Explicit formula and derivative convention](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="hub-probe-native-choi-selecting-harmonics"></a>

**Which harmonics can an axis suppress, and how can one read the fundamental?** `ARGUED` With $r_j=u_j^2$ the three squared components of the rotation axis, put $E=r_1r_2+r_2r_3+r_3r_1$ and $D=r_1r_2r_3$. In the three-use flag, substitution of the four squared rotor coordinates $(1-t,tr_1,tr_2,tr_3)$ with $t=(1-\cos(s\gamma))/2$ gives
$$
 P_u(s)=\sum_{k=1}^3 a_k(1-M(ks)),\qquad
 (a_1,a_2,a_3)=\left(\frac{5(E-9D)}8,\frac{1-4E+9D}{4},\frac{3(E-D)}8\right).
$$
All three weights are nonnegative. For positive $r_j$, $E/D=\sum_j1/r_j\ge9$, and the boundary follows directly. The numerator $1-4E+9D$ equals $\sum_j r_j(r_j-r_\ell)(r_j-r_m)$ where $\ell,m$ are the other indices. For $r_1\ge r_2\ge r_3$, the first two terms sum to $(r_1-r_2)^2(r_1+r_2-r_3)$ and the last is nonnegative. Finally $3(E-D)=1-\sum_jr_j^3$. Thus overlapping prime-power jumps add with the same downward sign. A pure second harmonic requires a coordinate axis, since only there does $a_3$ vanish. A pure third harmonic requires a body diagonal, since $a_1$ vanishes only at coordinate axes or equal $r_j$. No single axis or fixed probabilistic mixture of axes yields the fundamental alone. [Coordinate and body-diagonal responses](#hub-probe-native-choi-prime-harmonics)

With access to the calibrated face diagonal $f=(i+j)/\sqrt2$ and the body diagonal $b=(i+j+k)/\sqrt3$, two separately measured probabilities give a signed estimate. On $f$ the weights are $(5/32,0,3/32)$, and on $b$ only $a_3=1/9$ survives. At the same delay and with the same spectral law they give
$$
 \frac{32P_f(s)-27P_b(s)}5=1-M(s).
$$
Its right-minus-left slope jump at $s=\log n$ is $-\Lambda(n)/(Z\sqrt n)$. A probability-estimation error of at most $\varepsilon$ on each axis gives absolute error at most $59\varepsilon/5$ in the combined reading. The signed combination is calculated after the two flag probabilities have been measured.

<a id="hub-probe-native-choi-fixed-delay-optimum"></a>

**What is the smallest worst-case error for a linear recovery at the same delay?** `ARGUED` Recover $1-M(s)$ for all delays by a finite fixed real linear combination $\sum_j c_jP_{u_j}(s)$ of axis flags. In the error model allowing a separate additive perturbation in $[-\varepsilon,\varepsilon]$ for each axis, the amplification is $\sum_j|c_j|$. Its minimum is $59/5$. For the full Poisson law the three functions $1-M(ks)$, $k=1,2,3$, are linearly independent. In a vanishing combination the first prime jump at $(\log2)/3$ forces the third coefficient to vanish. The jumps at $(\log2)/2$ and then $\log2$ force the other two coefficients to vanish in turn. Hence recovery requires the net harmonic weights to be $(1,0,0)$. [Single-axis weights and two-axis recovery](#hub-probe-native-choi-selecting-harmonics)

The individual weights satisfy $a_1\le5/32$, $a_3\ge3a_1/5$ and $a_3\le1/9$. For the first bound maximize $E-9D$ on the triangle of axis squares. On its edges the maximum is $1/4$. At an interior stationary point the difference of the $i,j$ partial derivatives is $(r_j-r_i)(1-9r_k)$, so at least two coordinates coincide. On $(t,t,1-2t)$ the expression is $2t(1-3t)^2$, whose maximum on $[0,1/2]$ is $1/4$ (the interior critical points are $1/9$ and $1/3$). The second bound follows from $5a_3-3a_1=15D$. The third follows from $\sum r_j^3\ge1/9$.

The positive coefficients must total at least $32/5$ to supply one unit of the fundamental. They contribute at least $3/5$ to the third harmonic, so the absolute sum of the negative coefficients must be at least $27/5$ to cancel it. The face- and body-diagonal combination attains both bounds. If the instrument can change the delay, the coordinate-axis reading $4P_i(s/2)$ also recovers $1-M(s)$ and incurs error at most $4\varepsilon$ with the delay calibrated exactly.

## Reading a shared frame with three probes {#hub-common-frame-three-probes}

<a id="hub-probe-native-complete-common-frame"></a>

**Can both hands use one observation frame when a record contains half-turns and third-turns?** `MODEL` Write each projective unit rotor in real and imaginary components. Squared overlap $z=(\operatorname{Re}q)^2=1$ gives identity. The remaining native candidates are half-turns at $z=0$ and third-turns at $z=1/4$. Put their unoriented axis lines into $C,D$, respectively, merging coincident lines within each type. The three coordinate axes are unlabeled.

`ARGUED` The whole record fits one Hurwitz frame under the following conditions. Distinct lines in $C$ are perpendicular. The collection $D$ passes the [pair and triple body-diagonal test](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-body-axis-shared-frame). Each mixed pair $a\in C,\ b\in D$ satisfies $(a\cdot b)^2=1/3$ for unit representatives. A cube gives these necessary conditions directly.

Two coordinate axes fix their common perpendicular as the third. Each $b\in D$ has squared components $1/3$ along the first two and hence along the third. If two distinct body diagonals are available, orient representatives $b,c$ to have $b\cdot c=-1/3$. Take $u,v$ along the normalized sum and difference $b+c,b-c$, respectively, and put $w=u\times v$. Since $b=u/\sqrt3+\sqrt{2/3}\,v$ and $c=u/\sqrt3-\sqrt{2/3}\,v$, a unit line $a$ obeying both mixed constraints has $(a\cdot u)(a\cdot v)=0$. Substitution gives exactly the three lines
$$
u,\qquad (v+w)/\sqrt2,\qquad(v-w)/\sqrt2 .
$$
These are the coordinate axes of the cube fixed by those two diagonals. The triple test already puts all of $D$ into one tetrahedron, giving compatibility with the other diagonals. Finally, for just one mixed pair, project $b$ into $a^\perp$ and normalize the projection to $v$. The other two coordinate axes are $(v\pm a\times v)/\sqrt2$. With only one line, rotating the frame about it preserves the data. Thus any compatible pair of distinct lines already determines the full unlabeled coordinate triad.

For bilateral transport $LqR^{-1}$, separate left and right calibrations permit applying the criterion independently to each list. When the apparatus uses one spatial change of frame for both hands, apply it to the union. For example, let the left half-turn have axis $i$ and the right half-turn have axis $(i+j)/\sqrt2$. Each hand separately admits a native frame. Their two half-turn axes have squared dot product $1/2$, excluding a shared native frame.

<a id="hub-probe-native-acute-triple-frame-distance"></a>

**How far must the three pairwise compatible axes move to fit one native frame?** `MODEL` Put the unit representatives with all three pairwise dot products $+1/3$ from the [three-axis test](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-body-axis-shared-frame) into the columns of $N$. Fit three unoriented body diagonals of a single rotated cube. Multiple axes may fit the same diagonal. Measure root mean square chord distance, minimizing over the sign of each representative. The minimum is
$$
\delta=\sqrt{2-\frac{2}{9}\left(2\sqrt2+\sqrt{21+4\sqrt{10}}\right)}
       \simeq0.287049 .
$$
This threshold uses chord distances between unit direction vectors.

`ARGUED` Fix the target columns and their signs in a matrix $D$. Expanding the squared distances reduces optimal alignment to maximizing the sum of three dot products. A singular value decomposition gives the orthogonal maximum $\|ND^{\mathsf T}\|_*$, the sum of its singular values. If the transformation reverses orientation, negating all three target representatives gives a proper rotation with the same score. Write $A=N^{\mathsf T}N=(2I+J)/3$ and $G=D^{\mathsf T}D$. The eigenvalues of $AG$ give the squared singular values.

For three distinct target lines, the three dot products are either all negative or have exactly one negative entry. With all signs negative the two Gram matrices share eigenvectors, giving singular-value sum $(\sqrt5+4\sqrt2)/3$. With one negative pair, the difference of its two index vectors gives eigenvalue $8/9$. The other two eigenvalues have sum $7/3$ and product $40/81$, since $\operatorname{tr}(AG)=29/9,\ \det A=20/27,\ \det G=16/27$. The singular-value sum is $S=(2\sqrt2+\sqrt{21+4\sqrt{10}})/3>2.876$. With exactly two coincident target lines the rank is at most two and $\operatorname{tr}(AG)\le37/9$, so the sum is at most $\sqrt{74}/3<2.868$. If all three coincide the sum is at most $\sqrt5$. Maximizing over these cases gives $\delta^2=2-2S/3$. If the instrument's RMS chord error is strictly below $\delta/2$, the error neighborhoods of this triple and of the entire common-native-frame family are disjoint.

<a id="hub-probe-native-cyclic-test-three-path-frames"></a>

**Can an observer read the obstruction to a shared frame without an absolute direction reference?** `MODEL` Compare the [two triples with squared pair overlaps $1/9$](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-body-axis-shared-frame). The native triple has dot-product cycle $B=-1/27$ and the other has $B=+1/27$. In each trial apply the same uniformly random spatial rotation to all three axes. Choose each path's sense of rotation independently and fairly. Hold the frame and senses fixed within the trial and redraw them in the next trial. Each path acts on a spin through a third-turn.

`ARGUED` Access to two paths gives the same joint channel law in both models. The two unoriented axes have the same angle, so a proper rotation can map one pair of lines to the other. The uniform frame absorbs that rotation and the independent senses absorb any sign changes of the representatives. Thus even repeated measurements of the two chosen paths have identical outcome laws when every classical branch visits at most two distinct labels in a trial. The argument uses the refreshed frame protocol.

Use each path once on one of three maximally entangled spin pairs to produce three Choi states. In the scalar and imaginary quaternion basis state $j$ is $\frac12|0\rangle\pm\frac{\sqrt3}{2}|n_j\rangle$. Project each state onto the imaginary subspace. All three pass with probability $27/64$. The remaining product of pure axis states is insensitive to the separate representative signs. Let $V$ cyclically permute the three surviving qutrits and measure the projection $(I+V+V^{-1})/3$ onto its fixed subspace. Since $\langle V\rangle=B$, the joint probability of passing the filters and clicking in the fixed subspace is
$$
\frac{27}{64}\frac{1+2B}{3}=
\begin{cases}
25/192,& B=-1/27,\\
29/192,& B=+1/27 .
\end{cases}
$$
Only a known permutation of the three outputs is required for this readout. Independent repetitions distinguish the two proposed preparations through a click-rate gap of $1/48$. Keeping the frame fixed for calibration across trials would change what could be learned by observing two paths at a time.

<a id="hub-probe-three-axis-helstrom"></a>

**With the three probes fixed, which joint readout best distinguishes the signs of the axis cycle in three calls?** `MODEL` Keep the [cyclic-permutation experiment](#hub-probe-native-cyclic-test-three-path-frames). Both preparations have axes $a,b,c$ with pairwise absolute dots $1/3$. The cycles $B=(a\cdot b)(b\cdot c)(c\cdot a)=\pm1/27$ have equal priors. All three paths use one Haar-random spatial frame per trial, with an independent fair choice of rotation sense on each path. Each path acts once on a separately prepared maximally entangled spin pair. Averaging the senses removes the off-diagonal terms between the scalar and imaginary parts. All three Choi outputs pass their imaginary-subspace filters with probability $27/64$. Every other block contains at most two axes and has the same state under both hypotheses.

`ARGUED` On three passes, measure total angular momentum $J$ of the three spin-one axis states and their symmetry under permutations of the slots. Choose axis representatives so that all three dots equal $\operatorname{sgn}(B)/3$. Every slot permutation now corresponds to an orthogonal frame transformation, with a simultaneous axis reversal if its determinant is negative. Both averaged states therefore commute with $SO(3)$ rotations and $S_3$ permutations. Coupling three spin-one representations gives multiplicities $1,3,2,1$ at $J=0,1,2,3$. Symmetric cubic tensors contain $J=3$ and one $J=1$, and alternating tensors give $J=0$. Each remaining $J$ carries one two-dimensional standard representation of the permutations. Each of the five joint sectors occurs once, so each averaged state is scalar on each sector.

| Permutation symmetry | $J$ | Dimension | Sector probability given three passes |
|---|---:|---:|---|
| Symmetric | 3 | 7 | $1/5-B/15$ |
| Symmetric | 1 | 3 | $1/45+2B/5$ |
| Alternating | 0 | 1 | $1/9+B/3$ |
| Mixed | 1 | 6 | $1/9-B$ |
| Mixed | 2 | 10 | $5/9+B/3$ |

The symmetric and alternating averages of the six permutation expectations give the total weights $(1+1/3+2B)/6$ and $(1-1/3+2B)/6$. To separate the $J=1$ sectors write $v_1=(b\cdot c)a,\ v_2=(c\cdot a)b,\ v_3=(a\cdot b)c$. Pairing a vector with the metric tensor $\delta$ in the three possible slots gives three embeddings into $J=1$. Their Gram matrix on the slot index has diagonal entries three and off-diagonal entries one. Projection with its inverse $I/2-\mathbf1\mathbf1^\mathsf T/10$ gives total weight $\sum_i\|v_i\|^2/2-\|\sum_i v_i\|^2/10$, of which the symmetric part is $\|\sum_i v_i\|^2/15$. Substituting $\|\sum_i v_i\|^2=1/3+6B$ gives the table.

`CERT` The optimal click for $B>0$ requires all three passes and one of symmetric $J=1$, alternating $J=0$, or mixed $J=2$. These are exactly the sectors with larger weight under the positive-cycle hypothesis. A tie on an uninformative output can always be decided in favor of the negative cycle. The unconditional click rates for $B<0,B>0$ are $263/960,295/960$, giving equal-prior success **$31/60$**. The best decision from the previous cyclic projection gives $49/96$, a difference of $1/160$. Selecting the larger likelihood on each sector attains the Helstrom bound on these three fixed Choi outputs. A numerical check integrated over $7\times4\times7$ Euler rotation nodes and diagonalized the difference of the two $27$-dimensional axis states directly. In table order the eigenvalues were $-2/2835,4/405,2/81,-1/81,1/405$, with the displayed sector dimensions as multiplicities.

<a id="hub-probe-native-redrawn-frame-three-path-law"></a>

**Can a three-path readout identify the intrinsic axis cycle if the paths sometimes use different observation frames?** `MODEL` Randomly partition the three labels of the [cyclic experiment](#hub-probe-native-cyclic-test-three-path-frames). Draw independent uniform spatial rotations for the blocks and apply the same rotation to all paths within each block. The three rotation senses are independent and fair, and trials use fresh preparations. Before any frame changes the pairwise squared axis overlaps are $1/9$ and the intrinsic cycle is $b_0=\pm1/27$. Write $a$ for the probability of a single block, $r_{ij}$ for the probability that $i,j$ share a block, and $R=\sum_{i<j}r_{ij}$.

`ARGUED` Let $P_i$ project onto the rotated axis line. The pair overlap is $1/9$ in a shared frame and averages $1/3$ in independent frames, giving mean $1/3-2r_{ij}/9$. For a single block, exactly one shared pair, and three separate blocks, the conditional means entering $B=\mathbb E\operatorname{tr}(P_1P_2P_3)$ are $b_0,1/27,1/9$, respectively, since an independently uniform axis has $\mathbb E P_i=I/3$. The three weights are $a,R-3a,1-R+2a$. Thus
$$
27B-3+2R=(3+27b_0)a .
$$

An exact ambiguity follows. Take a native triple with $b_0=-1/27$ and put half the mass on a single block and half on three separate blocks. For the triple with $b_0=+1/27$, give the single block and each of the three partitions with one shared pair weight $1/4$. Both laws give $r_{ij}=1/2$ and $B=1/27$. In fact they agree on all joint data from one ordinary use per slot. Independent senses remove the scalar-to-imaginary cross terms from each Choi state. Blocks of the averaged joint Choi state then contain only fixed factors and the corresponding subset moments $\mathbb E\bigotimes_{i\in S}P_i$. Each moment is rotationally invariant and has an even number of real coordinate indices, making it reflection invariant too. Orthogonally invariant tensors are spanned by pairings of indices. For at most three projectors, contracting any pairing gives a constant, a pair overlap or a three-axis cycle, since each projector has two indices. The two moment tensors agree against every such pairing, hence the blocks coincide. [Orthogonal integration and pairings, Collins and Śniady](https://arxiv.org/abs/math-ph/0402073)

If the same partition law can be applied to a known native reference triple, it supplies $a=(27B_{\rm ref}-3+2R)/2$. For $a>0$ the sample gives $b_0=((27B-3+2R)/a-3)/27$. This calibration requires independent justification that the partition protocol transfers to the reference. Equal pair marginals alone leave $a$ undetermined. For $a=0$ every frame contains at most two of the three axes, and the full joint data of both reference and sample are independent of the intrinsic cycle.

## Serial, parallel and two-stage gate measurements {#hub-two-stage-gate-discrimination}

<a id="hub-protocol-three-axis-serial-bell-return"></a>

**Can an observer read the common-frame relation at the endpoint of a spin transported along all three paths?** `MODEL` Use the [three-axis preparations](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-cyclic-test-three-path-frames). Rotate the three axes $n_j$ together. Both candidates have $(n_i\cdot n_j)^2=1/9$ for every pair. Write $q_j=c+\epsilon_j h n_j$, where $c^2+h^2=1$ and the signs $\epsilon_j$ are independent and fair. Send one spin of a maximally entangled pair through the three gates in sequence with direct transmission between gates. At the endpoint measure return to the original Bell state.

`ARGUED` Write $z=c^2$ and $G_{ij}=n_i\cdot n_j$. For fixed senses the return probability is the squared real part of the three-rotor product. Its real part has constant term $c^3$, three pair-sign coefficients $-ch^2G_{ij}$, and a triple-sign coefficient of magnitude $|h|^3|\det(n_1,n_2,n_3)|$. Averaging over the eight sign choices makes the distinct sign terms orthogonal, giving
$$
p=z^3+z(1-z)^2\sum_{i<j}G_{ij}^2+(1-z)^3\det G .
$$
For third-turns, $z=1/4$. The native triple has $\det G=16/27$ and $p=5/16$. The triple whose three pairwise dot products can all be positive has $\det G=20/27$ and $p=3/8$. With equal priors, choose the latter on a click and the former otherwise. The success probability is $17/32$. Reversing the order of all three gates changes the sign of the triple-sign coefficient and preserves this endpoint probability after the sign average.

The stated success probability is optimal for this composite serial channel with endpoint access. The common uniform rotation makes the vector part of the product rotor isotropic. Its averaged conjugation channel can be implemented by four Pauli operations with probabilities $p,(1-p)/3,(1-p)/3,(1-p)/3$. Conditional on the Pauli label, the operation is identical under the two hypotheses. The total variation of the label laws therefore bounds every endpoint experiment, and a Bell-pair readout attains that bound. Changing the probe route makes a measurable difference here. The optimal equal-prior success probability for [three independent Choi probes](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-three-axis-helstrom) was $31/60$.

<a id="hub-protocol-three-axis-adaptive-success"></a>

**How much can controls between the three gates improve the serial spin measurement?** `MODEL` In the [three-axis experiment](#hub-protocol-three-axis-serial-bell-return), each labeled spin channel is available once. The two signs of the axis product $B=\pm1/27$ have equal prior probabilities. The spatial frame is common and Haar distributed, and each gate takes an independent fair rotation sense. Allow an arbitrary input, auxiliary quantum memory, intermediate instruments, and a final decision. The time order is definite on every trial. The labels are exchangeable under each hypothesis, so a classical choice of which unused label to call next can be implemented by relabeling the unused slots. A coherent superposition of gate orders requires a different model.

`CERT` Write $p_*$ for the best single-trial success probability. The certificate encloses it between two rational numbers,
$$
\frac{112682188401179}{210000000000000}\ \le p_*\le\
\frac{214632771581}{400000000000}.
$$
The interval has width below $8\times10^{-8}$. Its lower end already exceeds the endpoint-only serial value $17/32$ by more than $0.00533$.

`ARGUED` Order the qubits as $Y_3X_3Y_2X_2Y_1X_1$, with outputs $Y_i$ and inputs $X_i$. Let $\Delta$ be the difference of the two mean **unnormalized** Choi operators, positive-axis-product hypothesis first. The positive decision operators $E,F$ of a tester satisfy $E+F=I_{Y_3}\otimes S_2$, $\operatorname{Tr}_{X_3}S_2=I_{Y_2}\otimes S_1$, $\operatorname{Tr}_{X_2}S_1=I_{Y_1}\otimes S_0$, and $\operatorname{Tr}S_0=1$. Every such tester is physically realizable. Its success is $(1+\operatorname{Tr}E\Delta)/2$. For an upper bound take $U\succeq0,\ U\succeq\Delta$, $\operatorname{Tr}_{Y_3}U\preceq I_{X_3}\otimes V$, $\operatorname{Tr}_{Y_2}V\preceq I_{X_2}\otimes W$, and $\operatorname{Tr}_{Y_1}W\preceq uI_{X_1}$. Success is at most $(1+u)/2$ by tracing through the three constraints. [Tester realization and normalization, Theorem 12](https://arxiv.org/abs/0904.4483)

To reproduce the bounds, run `python3 books/omega-unification/replay/three-axis-comb-certificate.py` in the book repository. The script constructs $\Delta$ using the fifteen pairings of the six axis indices $(a,a,b,b,c,c)$. Contracting a pairing against the contrast gives $2/27$ when all three pairs link different axes and zero otherwise. The Haar average is an even isotropic tensor, so these contractions determine it in the span of the pairing tensors. After averaging the two rotation senses, each gate has weight $3/4$ in the imaginary sector of its unit quaternion, giving the three-gate factor $27/64$. Integer elimination checks the positive definiteness of the rational tester blocks and their dual slacks. [Replay source](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-comb-certificate.py) · [Integer witnesses](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-comb-witness.json)

<a id="hub-protocol-three-axis-parallel-success"></a>

**Can entangling the three parallel inputs reproduce the serial advantage?** `MODEL` Use the same three [labeled gates and equal priors](#hub-protocol-three-axis-adaptive-success). Prepare all three inputs jointly with an arbitrary reference before calling the gates. Make one joint measurement on the outputs and reference. `CERT` The optimum is $101/192$. It exceeds the independent-pair optimum $31/60$ by $3/320$. Feeding the output of one gate into the next already achieves $17/32$, a further $1/192$ above the optimum of every parallel preparation.

`ARGUED` Group the output qubits before the input qubits in the Choi contrast $\Delta$. Let $P_s=\frac16\sum_{\pi\in S_3}U_\pi$ project onto the symmetric subspace of the inputs, and put $P_m=I-P_s$, of rank four. A parallel decision effect satisfies $0\preceq E\preceq I_{\rm out}\otimes\rho$ for an input density matrix $\rho$ in the tester convention. Its click difference is at most $\operatorname{Tr}[(I_{\rm out}\otimes\rho)\Delta_+]$, with
$$
\operatorname{Tr}_{\rm out}\Delta_+=\frac{7}{480}P_s+\frac5{96}P_m.
$$
Hence the largest possible gap is at most $5/96$. Prepare a purification of $P_m/4$. Before division by four, the compressed contrast $(I_{\rm out}\otimes P_m)\Delta(I_{\rm out}\otimes P_m)$ has positive eigenvalues $1/240,1/36,1/12$ of multiplicities $10,3,1$. Their sum after division by four is $5/96$, attained by projecting onto the positive eigenspace. Equal priors convert this gap to $(1+5/96)/2=101/192$.

For rational replay, the distinct eigenvalues of $\Delta$ are $S=\{-1/24,-1/420,0,1/120,1/30,1/12\}$. For each $a\in S$, apply $\prod_{b\in S\setminus\{a\}}(\Delta-bI)/(a-b)$ to the identity. Summing these projectors with weights $\max(a,0)$ yields $\Delta_+$ and its displayed partial trace. For the compressed matrix the two remaining eigenvalues are $-5/144$ and $0$, with multiplicities $6$ and $44$. The same interpolation computes each multiplicity by a trace. [Exact Choi matrix construction](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-comb-certificate.py)

<a id="hub-protocol-three-axis-two-stages"></a>

**With one opportunity to act between calls, should the parallel pair go first or last?** `MODEL` In the [three-axis experiment](#hub-protocol-three-axis-adaptive-success), allot the three ordinary gate calls to two time stages. Gates in the same stage take separate inputs prepared before either output is available. Across the two stages, the experimenter can store quantum information and apply an arbitrary instrument. The shared random frame and the independent rotation senses have the same distributions in both schedules.

`CERT` Outward rounding of rational certificates gives the following single-trial success intervals for equal priors.

| Gates in the first stage | Gates in the second stage | Optimal success probability |
| --- | --- | --- |
| 2 | 1 | $[0.5365818493,\ 0.5365819181]$ |
| 1 | 2 | $[0.5336671926,\ 0.5336672511]$ |

The two-first schedule wins by more than $0.00291459$. It attains the general [three-stage upper bound](#hub-protocol-three-axis-adaptive-success) to within $8\times10^{-8}$. The enclosures leave exact equality of the two-first and unrestricted three-stage optima open.

`ARGUED` Group the qubits in each stage into one input register and one output register. Their dimensions $(d_1,d_2)$ are $(4,2)$ or $(2,4)$ in temporal order. In the order $Y_2X_2Y_1X_1$, the decision effects and auxiliary operators satisfy $E+F=I_{Y_2}\otimes S$, $\operatorname{Tr}_{X_2}S=I_{Y_1}\otimes R$, $\operatorname{Tr}R=1$. An upper witness takes $U\succeq0,\ U\succeq\Delta$, $\operatorname{Tr}_{Y_2}U\preceq I_{X_2}\otimes V$, and $\operatorname{Tr}_{Y_1}V\preceq uI_{X_1}$. Only the register grouping changes. From the book repository run `python3 books/omega-unification/replay/three-axis-two-stage-certificate.py` to verify both feasible tests and both upper bounds by integer elimination. [Replay source](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-two-stage-certificate.py) · [Integer witnesses](https://github.com/the-omega-institute/trureturing-books/blob/main/books/omega-unification/replay/three-axis-two-stage-witness.json)

## Reading prime frequencies with a serial Bell probe {#hub-serial-prime-contrast}

<a id="hub-protocol-serial-bell-prime-aliases"></a>

**Can overlapping prime powers erase or reverse the slope of the serial Bell contrast?** `MODEL` Compare the acute and native triples using the same serial three-rotation endpoint measurement. Draw one signed Poisson zero ordinate $\gamma$ per trial and use angle $s\gamma$ in all three rotations, with independent fair rotation senses. At $z=\cos^2(s\gamma/2)$ the difference of the two Gram determinants is $4/27$. The acute-minus-native Bell return difference is therefore $\Delta(s)=(4/27)\mathbb E\sin^6(s\gamma/2)$. The sixth-power identity yields
$$
 216\Delta(s)=10-15M(s)+6M(2s)-M(3s),
$$
where $M$ is the normalized width-one zero cosine mean. [Serial Bell return](#hub-protocol-three-axis-serial-bell-return) · [Sixth-power identity in three registered cuts](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-shared-spectral-draw)

`ARGUED` For the full spectrum, write $J(s)=\Delta'(s+)-\Delta'(s-)$. An individual harmonic $M(ks)$ contributes a slope jump $k\log p/(Zp^{m/2})$ at $ks=m\log p$. Unique factorization implies that every possible jump has the unique form $s=(a/b)\log p$ for a prime $p$ and coprime positive integers $a,b$ with $b=1,2,3$. Set $y=p^{-a/2}$. The net jumps are

| Reduced denominator $b$ | Contributing harmonic orders | $72ZJ(s)/\log p$ |
|---|---|---:|
| $1$ | $1,2,3$ | $-y(5-4y+y^2)$ |
| $2$ | $2$ | $4y$ |
| $3$ | $3$ | $-y$ |

Indeed a harmonic contributes precisely when $b$ divides its order. At integral multiples of $\log p$, all three overlap and $5-4y+y^2=(2-y)^2+1$ keeps the net jump strictly downward. At $s=(\log n)/2$ an integer $n>1$ gives an upward jump for an odd prime-power exponent, a downward jump for an even prime-power exponent, and zero otherwise. Thus $n=2,4,6$ give all three outcomes even though the probability difference $\Delta$ is nonnegative throughout. Finite spectral prefixes are analytic and have zero derivative jump. [Poisson explicit formula and slope convention](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="hub-protocol-serial-bell-spectrum-inversion"></a>

**Does the serial Bell contrast determine the original zero cosine mean?** `ARGUED` Use the same two path preparations at several delays and keep their spectral law fixed. Write $G(s)=1-M(s)$ and $Tf(s)=(2/5)f(2s)-(1/15)f(3s)$. The measured difference obeys $G=(72/5)\Delta+TG$. On bounded functions $\|T\|_\infty\le7/15$, and $0\le G\le2$. Iterating and collecting the orders of doubling and tripling gives, at each $s>0$,
$$
 G(s)=\frac{72}{5}\sum_{j,k\ge0}
 \binom{j+k}{j}\left(\frac25\right)^j
 \left(-\frac1{15}\right)^k\Delta(2^j3^k s).
$$
Thus the serial contrast at these delays determines the bounded solution uniquely. The calculation holds for finite catalogues as well as the full spectrum. [Three harmonics of the serial Bell contrast](#hub-protocol-serial-bell-prime-aliases)

Keeping $j+k<h$ for a positive integer $h$ uses exactly $h(h+1)/2$ distinct delays and the longest is $3^{h-1}s$. The omitted term is $T^hG$, of magnitude at most $2(7/15)^h$. If each measured difference $\Delta$ has absolute error at most $\eta$, the total error is at most
$$
 2(7/15)^h+27\bigl(1-(7/15)^h\bigr)\eta .
$$
The finite coefficients have absolute sum $(72/5)\sum_{\ell<h}(7/15)^\ell$. Unique factorization makes the delays distinct, so independent additive errors aligned with their coefficient signs attain this noise term. For the infinite linear inversion the corresponding amplification is $27$. Each difference comes from two probabilities, so an error bound $\varepsilon$ on each of those probabilities allows $\eta=2\varepsilon$.

<a id="hub-protocol-serial-bell-three-prime-readings"></a>

**Can finite-delay measurements separate an upward, downward and absent jump?** `CERT` In the full-spectrum serial Bell experiment take $s_n=(\log n)/2$ for $n=2,4,6$ and $h=0.001$. At each center use the two path preparations to estimate $\Delta$ at $s_n-h,s_n,s_n+h$. Let
$$
 Q_n=\frac{\Delta(s_n+h)-2\Delta(s_n)+\Delta(s_n-h)}h .
$$
With calibrated delays and absolute error at most $10^{-5}$ in each of the six probability estimates per center, the observed values satisfy $Q_2>0.2$, $Q_4<-0.2$, and $|Q_6|<0.2$. [Prime-power slope classification](#hub-protocol-serial-bell-prime-aliases)

For the error bound all harmonic arguments $k(s_n\pm h)$, $1\le k\le3$, lie between $0.34$ and $2.70$. The only prime powers whose logarithms meet one of the corresponding intervals occur exactly at the centers. For $n=2$ only $k=2$ meets $2$, for $n=4$ the three harmonics meet $2,4,8$, and for $n=6$ none meets a prime power. Away from these atoms the width-one explicit formula and $0.0458<Z<0.04614$ give
$$
 |M''|\le1+\frac{2\cosh(1.35)+(1-e^{-0.68})^{-1}}{0.0458}<140 .
$$
Consequently $|\Delta''|<(15+6\cdot4+9)140/216<32$ on both open sides. Integrating the two one-sided Taylor remainders gives $|Q_n-J(s_n)|<32h$ before measurement error. The six probability errors add at most $8\cdot10^{-5}/h=0.08$. The exact jump classification gives $J(s_2)>0.590$, $J(s_4)<-0.394$ and $J(s_6)=0$, which proves the three measurement thresholds. [Local explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) · [Normalization bounds](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-paired-heights-at-log-four)

## Calibrating shared frames from finite samples {#hub-frame-sharing-sample-counts}

<a id="hub-protocol-three-axis-four-call-frame-calibration"></a>

**Can the sample itself reveal how often three paths share an observation frame?** `MODEL` Use the [random frame partition](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-redrawn-frame-three-path-law). Let $a$ be the probability of a single block, $r_{ij}$ the probability that $i,j$ share a block, and $R=\sum_{i<j}r_{ij}$. Redraw the partition and its independent uniform block rotations between trials. A repeated label within one trial supplies the same rotor with the same rotation sense. The intrinsic squared pair overlaps are $1/9$, and the intrinsic three-axis cycle $b_0$ is $+1/27$ or $-1/27$.

`ARGUED` Call slot one twice and each remaining slot once. All four independent Choi probes pass their imaginary-sector filters with probability $81/256$. On passing trials measure a swap between the first copy of slot one and slot two, and a swap between its second copy and slot three. The conditional mean of the product of the two swap signs measures
$$
K=\mathbb E[(n_1\cdot n_2)^2(n_1\cdot n_3)^2]
$$
for the rotated unit axes. For one block, only $12$ shared, only $13$ shared, only $23$ shared, and all separate, the five means are $1/81,1/27,1/27,11/135,1/9$, respectively. The fourth uses the uniform unit axis moment $\mathbb E[(u\cdot v)^2(u\cdot w)^2]=(1+2(v\cdot w)^2)/15$ for unit $v,w$. Weighting the five means by their partition probabilities gives
$$
32a=405K-45+30(r_{12}+r_{13})+12r_{23}.
$$
The pair swap readouts already determine the $r_{ij}$. The probability of sharing only $ij$ is then $r_{ij}-a$, and that of three separate blocks is $1-R+2a$. For $a>0$ the cyclic readout $B$ gives $b_0=((27B-3+2R)/a-3)/27$. For $a=0$ every block contains at most two paths. The full joint channel laws then agree for the two intrinsic triples even under repeated queries to the fixed gates within a trial.

Four is the minimum worst-case per-trial call cap for identifying all five partition probabilities over unrestricted partition laws. When the all-shared probability $a>0$, these readings together with the cyclic readout also determine the intrinsic cycle $b_0$. At $a=0$ the two values of $b_0$ induce identical full data laws for any number of calls. In the earlier collision all three $r_{ij}$ equal $1/2$, but $K$ is $5/81$ for the native triple and $17/405$ for the acute one. With at most three calls, a record visiting all labels uses each exactly once, where the joint Choi states coincide. For a record visiting at most two labels the sampled channels already have the same joint law, including under repeated use. For adaptive schedules one can compare unnormalized record probabilities for each full label schedule. The four-call procedure identifies the five partition probabilities across trials. Individual signed swap scores fluctuate from trial to trial.

<a id="hub-protocol-three-axis-rare-frame-sample-cost"></a>

**How many trials distinguish the intrinsic three-axis cycles when a shared frame is rare?** `MODEL` Use [four-call self-calibration](#hub-protocol-three-axis-four-call-frame-calibration) with independent preparations and classical records between trials. Suppose the all-shared probability satisfies $a\ge a_0>0$. Let $S$ average the pair overlap for a uniformly chosen pair, $K$ the four-call swap product for a uniformly chosen repeated label, and $B$ the three-path cycle. All three are read after the corresponding imaginary filters pass. The Hermitian real part of the cyclic permutation measures $B$.

`ARGUED` Average the calibration equation over the three repeated labels and substitute $R=9/2-27S/2$. This gives a decision statistic without division by $a$,
$$
3+108S+864B-1215K=32a(27b_0).
$$
Since $b_0=\pm1/27$, the sign of the left side gives the intrinsic sign. If each sample mean has absolute error at most $e<32a_0/2187$, classification succeeds. Each accepted score is in $[-1,1]$. With $n$ accepted trials per setting the probability of any mean exceeding that error is at most $6\exp(-ne^2/2)$. Each setting passes with probability at least $81/256$, so the expected preparation cost per accepted score is bounded by a constant.

For fixed target error the order $a_0^{-2}$ also has a lower bound allowing quantum ancillas and classical feedback within a trial. Take a subfamily with $a=a_0<1$ where all three frames agree with probability $a$ and otherwise all are independently uniform. Write $s_+,s_-,p_0$ for the two all-shared record laws and the independent-frame law. With at most four ordinary calls, any record visiting at most two labels has $s_+=s_-$. Records that see all three labels have schedules with counts $1+1+1$ or a permutation of $2+1+1$. On these records $s_\pm\le144p_0$.

To see this domination, write $v=q^{\otimes k}$ for the $k$ normalized Choi vectors of one label and $\mu_k=\mathbb E vv^*$ for their uniform-frame moment. By transitivity on the orbit, $v^*\mu_k^+v$ is constant, where $+$ denotes the inverse on the support. Averaging gives the constant $\operatorname{rank}\mu_k$, hence $vv^*\le(\operatorname{rank}\mu_k)\mu_k$. The one-use rank is $4$. The two-use rank is at most $9$ because $q_0^2=1/4$ and $\sum_{i=1}^3q_i^2=3/4$ impose a symmetric quadratic relation. Taking tensor products over labels and applying the positive tester of the schedule gives the factor $9\cdot4\cdot4=144$, including intermediate records within that trial.

The single-trial mixtures $p_\pm=(1-a)p_0+a s_\pm$ thus obey $\mathrm{KL}(p_+\Vert p_-)\le\chi^2(p_+\Vert p_-)\le288a^2/(1-a)$. On records where the laws differ, use $(s_+-s_-)^2\le s_+^2+s_-^2$, apply domination, and integrate. The relative-entropy chain rule for classical inter-trial records and Pinsker's inequality then require at least $(1-a)(1-2\delta)^2/(144a^2)$ independent preparations for equal-prior average error at most $\delta<1/2$. This lower bound uses a fixed trial cap and allows each trial's measurement to depend on its classical history.

<a id="hub-protocol-three-axis-fixed-trial-frame-sign"></a>

**How should a fixed trial budget be divided among the three settings for the frame-sign decision?** `MODEL` Use the [sign statistic for rare shared frames](#hub-protocol-three-axis-rare-frame-sample-cost). Keep every trial. For the pair swap, the real part of the three-path cycle, and the four-call swap product, score a failed filter as zero. Denote the three independent sample means by $\bar X_2,\bar X_3,\bar X_4$. The pass rates are $9/16,27/64,81/256$, respectively. The statistic
$$
D=3+192\bar X_2+2048\bar X_3-3840\bar X_4
$$
therefore has mean $32a(27b_0)=\pm32a$. Choose the sign of $D$, breaking a tie randomly.

`ARGUED` The three raw score ranges have lengths $2,3/2,2$ because the real part of the cyclic permutation has eigenvalues $1$ and $-1/2$. Weighting the ranges gives lengths $384,3072,7680$. The denominator in Hoeffding's exponent for independent trials involves the sum of their squared lengths divided by their respective sample counts. For a fixed total count, Cauchy–Schwarz minimizes that sum at the allocation $1:8:20$. With $N=29m$ trials, take $m,8m,20m$ in the three settings. The one-sided error probability is at most
$$
\exp\!\left(-\frac{2N(32a)^2}{(384+3072+7680)^2}\right)=\exp(-Na^2/60552).
$$
Completing every scheduled call takes $106m$ unknown-gate invocations. The allocation optimizes this bounded-range guarantee for a fixed number of preparations.

## Finite harmonic kernels for singlet probes {#hub-finite-singlet-kernels}

<a id="hub-test-singlet-fejer-harmonic-difference"></a>

**Which single spectral harmonic can adjacent singlet spin orders recover at the same delay?** `MODEL` Compare identity with $q_\gamma=\cos(s\gamma/2)+i\sin(s\gamma/2)$. In each trial reuse one draw of the signed Poisson ordinate $\gamma$ for all $N$ calls on that side. Prepare and test the singlet between the two spin-$N/2$ representations. Write $P_N(s)$ for its averaged return and $M(t)=\mathbb E\cos(t\gamma)$. The relative diagonal phases in this representation are $e^{i(N/2-j)s\gamma}$, $0\le j\le N$. Squaring the modulus of their normalized sum and counting pairs with index difference $k$ gives the Fejér weights
$$
 A_N=(N+1)^2P_N=(N+1)+2\sum_{k=1}^N(N+1-k)M(ks).
$$
Set $P_0=A_0=1$, $A_{-1}=0$. For every $N\ge1$, second differencing the triangular weights gives $2M(Ns)=A_N-2A_{N-1}+A_{N-2}$. The same identity holds for a truncated catalogue normalized to total probability one. [Spin-singlet return amplitude](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-parallel-angle-comparator)

`ARGUED` If each measured probability has additive error of magnitude at most $\varepsilon$, the largest error in this reconstruction is $C_N\varepsilon$, where $C_1=2$, $C_2=17/2$ and $C_N=2N^2+1$ for $N\ge3$. These constants are the sums of the absolute coefficients of the measured probabilities. The zero-call reading is exact. No further finite collection of same-delay orders improves the coefficient sum of an affine identity valid for the full Poisson law at every delay. Indeed $1,M(s),\ldots,M(Ks)$ are linearly independent as functions on positive delays. The highest nonconstant harmonic is the only one with a slope jump at $(\log2)/K$. Descending through the remaining orders forces each coefficient to vanish in a zero relation. The triangular formula then makes each order's coefficient in the recovery unique, with the constant term fixed by $P_0$. [Full-spectrum slope jumps](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="hub-test-singlet-positive-law-minimax"></a>

**Can positivity of an unknown phase law or nonlinear processing improve the same-delay error bound?** `ARGUED` At one fixed nonzero delay let the common phase have any even probability law on the circle. Suppose every singlet order can be read, with a separate absolute error at most $\varepsilon$ per return probability. For $N\ge3$ and $0<\varepsilon\le1/[4(3N^2+2)]$, the smallest worst-case error in estimating its $N$th cosine moment is exactly $(2N^2+1)\varepsilon$, also among nonlinear estimators. The upper bound follows from the [three adjacent orders](#hub-test-singlet-fejer-harmonic-difference).

To exhibit the ambiguity, start from the uniform phase law, with returns $1/(j+1)$. Set $d_N=d_{N-2}=\varepsilon$, $d_{N-1}=-\varepsilon$, and all other $d_j=0$. Put $D_j=(j+1)^2d_j$ and $b_k=(D_k-2D_{k-1}+D_{k-2})/2$ for $k\ge1$, extending $D_j$ by zero to negative indices. Only $k\le N+2$ can contribute. The two even densities
$$
 \frac{1\pm2\sum_{k=1}^{N+2}b_k\cos(k\theta)}{2\pi}
$$
are normalized and nonnegative since $2\sum_k|b_k|\le4\varepsilon(3N^2+2)\le1$. Cosine orthogonality gives their moments $\pm b_k$. Summing the second differences against the triangular weights recovers $D_j$, so their return probabilities differ from the uniform law by exactly $\pm d_j$ at every order. The uniform readings fit both, whereas their $N$th moments are $\pm(2N^2+1)\varepsilon$. This lower bound concerns uncertainty over arbitrary even phase laws. For a specified zero catalogue its moment can also be calculated from its weights.

<a id="hub-test-singlet-fejer-prime-scaling"></a>

**What happens to the prime-power corners when the per-call delay shrinks as the spin order grows?** `ARGUED` First keep the order $N\ge1$ fixed. Use the [frozen critical-line theorem](https://github.com/the-omega-institute/trureturing/blob/ff409e59b8acf5f6afc39e42e69426c07693a0bf/D5/S3/Zeros/GRH.lean#L18) and the centered width-one signed spectrum $M=F_1$, with total pair weight $Z=\sum_{\gamma>0}2/(1+\gamma^2)$ counted with multiplicity. The right-minus-left slope jump of the singlet return at $s=(a/b)\log p$, with $p$ prime and $a,b$ coprime positive integers, is
$$
 J_N(s)=\frac{2b\log p}{(N+1)^2Z}
 \sum_{\ell=1}^{\lfloor N/b\rfloor}\ell(N+1-b\ell)p^{-a\ell/2}.
$$
Indeed only harmonic orders $k=b\ell$ meet prime powers there. Every term is positive and this list exhausts the positive-delay jumps. The first is at $s=(\log2)/N$ with height $2N\log2/((N+1)^2 Z\sqrt2)$. [Singlet spectral weights](#hub-test-singlet-fejer-harmonic-difference) · [Full-spectrum prime jumps](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

Now hold $x=(N+1)s>0$ fixed as $N$ grows. Continuity of $M$ lets the normalized Fejér weights converge as a Riemann sum, giving
$$
 H(x)=\lim_{N\to\infty}P_N(x/(N+1))
 =2\int_0^1(1-u)M(xu)\,du
 =\frac{2}{x^2}\int_0^x(x-t)M(t)\,dt.
$$
Thus $(x^2H)''=2M$ and $H$ has two continuous derivatives on positive delays. At $x=\log n$ for a prime power $n$, the one-sided third derivatives of $H$ differ by $2\Lambda(n)/(Z\sqrt n\,(\log n)^2)$, right minus left. This follows by differentiating $x^2H$ on each open side and using continuity of the lower derivatives. The finite-order first corner occurs at $x=(1+1/N)\log2$ and its first-derivative jump in the $x$ coordinate is $2N\log2/((N+1)^3 Z\sqrt2)$. The limiting third-derivative reading follows from the integrated formula. For a finite zero catalogue the same integral is smooth on $x>0$.

## Gate-order tests with a reference spinor {#hub-conditional-order-probes}

<a id="hub-test-native-third-turn-order-reference"></a>

**When does the endpoint reveal that two native gates were concatenated in reverse order?** `MODEL` Choose two distinct body-diagonal lines on one hand and a third-turn about each. Denote the unit rotors by $A,B$ and compare the algebraic products $AB,BA$ on this one-qubit factor. Applying $B$ before $A$ gives $AB$. In a fixed Pauli basis the normalized Choi overlap equals the real inner product of the two quaternion representatives, with sign convention irrelevant to its absolute value.

`ARGUED` For spatial rotation angles $\alpha,\beta$ and unit axes $n,m$, one has
$$
\langle AB,BA\rangle
=1-2\sin^2(\alpha/2)\sin^2(\beta/2)\bigl(1-(n\cdot m)^2\bigr).
$$
The two products have the same real part. Their vector parts differ by $2\operatorname{Im}(A)\times\operatorname{Im}(B)$, so the chord identity for two unit vectors gives the formula. For native third-turns both squared sines equal $3/4$, and distinct body diagonals give $(n\cdot m)^2=1/9$. The overlap vanishes exactly. With the two rotations and their senses calibrated in the laboratory frame, one call to the promised word produces orthogonal Choi states for the two orders. Two half-turns about orthogonal axes instead give overlap $-1$. Their projective channels agree and the lift retains the sign.

Use the same sampling law for the oriented pair under both hypotheses. Draw a common uniform spatial rotation independently, keep it unrecorded and give the observer only the compiled word. The complete random channel laws of $AB$ and $BA$ agree. For every original pair their scalar parts and vector lengths match, and the common frame makes each nonzero vector direction uniform. Reusing that fixed compiled word still probes the same distribution. If a reference $AB$ made from the same oriented gates in the same trial is available, call the reference and the sample once each. The antisymmetric projection of the two Choi outputs never clicks for matching order. For reversed order it clicks with probability $(1-|\langle AB,BA\rangle|^2)/2=1/2$. The matched reference retains the shared frame and the rotation senses. Preparing a [spin singlet across the two word inputs](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-singlet-redraw-comparison) instead gives singlet return probability $|\langle AB,BA\rangle|^2$ under reversal. In this example one matched-reference call and one sample call then decide the order with certainty.

<a id="hub-test-native-order-class-bit-reference"></a>

**How much can one extra bit of observer memory improve detection of a reversed word?** `MODEL` Use a [matched forward reference and a sample of unknown order](#hub-test-native-third-turn-order-reference), with one independent maximally entangled probe per word. The two body diagonals are distinct, the original rotation senses are independent and fair, and the frame undergoes a common uniform rotation. The forward and reverse Choi vectors $q,r$ have $q\cdot r=0$. Choose the original third-turn representatives with positive real parts. Their product has the same real part $c$ in both orders, equally likely to be $0$ or $1/2$. Require zero false flags on matching order.

`ARGUED` Given $c=1/2$, the matching states are $q\otimes q$ for $q=(1/2,\sqrt3\,n/2)$ and arbitrary unit $n$. They span nine dimensions of the ten-dimensional symmetric space. Comparing opposite $n$ gives the three linear spherical coordinates. Traceless quadratics give five more independent directions, and the constant contributes one. The missing symmetric direction is
$$
w=\frac{3|00\rangle-\sum_{j=1}^3|jj\rangle}{\sqrt{12}},
$$
where $|0\rangle$ is the scalar Choi basis vector. The reversed state has weight $1/2$ in the antisymmetric subspace. Since $q_0r_0=1/4$ and the imaginary inner product is $-1/4$, its weight on $w$ is $1/12$. Flagging either of these orthogonal events detects reversal with probability $7/12$. A zero-false-flag effect must vanish on the whole matching span, proving optimality.

For $c=0$ both rotors are purely imaginary. The matching states span the full symmetric square of the three-dimensional imaginary space, giving optimal detection probability $1/2$. If both classes occur and the class record is unavailable, the purely imaginary matching states have nonzero projection on $w$. Together the two matching spans fill the ten-dimensional symmetric space, again giving optimal zero-false-flag detection probability $1/2$. Retaining the class bit permits a class-dependent measurement with mean detection probability $(7/12+1/2)/2=13/24$. These optima use the two stated Choi probes in the common random frame.

## How accurately do short rotations reveal gate order? {#hub-calibrated-short-order-risk}

<a id="hub-arc-short-order-calibration-noise"></a>

**How precisely can endpoint counts predict a small order defect?** Use the [forward and inverse-leg calibration](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-inverse-leg-calibrates-order) with known equal short angles $t$ and an unknown fixed axis inner product $d\in(-1,1)$. Put $u=\sin^2(t/2),\ C=1-u$. The quantity to estimate is the separation $D=1-r=2u^2(1-d^2)$ between the two possible orders. Each group makes $n$ independent Bell measurements per setting. The frequencies $\hat p_\pm$ estimate $p_\pm=(C\mp ud)^2$.

`ARGUED` Direct substitution gives the unbiased estimate $1+\cos^2 t-\hat p_+-\hat p_-$. Its variance is $V/n$, where $V=p_+(1-p_+)+p_-(1-p_-)=4u+O(u^2)$. The quantity of interest is of order $u^2$. To maintain a fixed relative root mean square error, this estimator needs a number of shots per setting of order $u^{-3}$, or $t^{-6}$.

Alternatively, use the difference $Z=\hat p_--\hat p_+$. Its mean $\mu=4Cud$ carries the axis inner product, and its variance is again $V/n$. Take $Z_1,Z_2$ from two independent groups. Independence gives

$$
\widehat D=2u^2-\frac{Z_1Z_2}{8C^2},\qquad
\mathbb E\widehat D=D,\qquad
\operatorname{Var}(\widehat D)=\frac{2\mu^2 V/n+(V/n)^2}{64C^4}.
$$

For each fixed $|d|<1$, choosing $n$ to be a sufficiently large constant times $u^{-1}$ attains the specified relative root mean square precision. This costs order $t^{-2}$ shots as $t$ shrinks. Within this independent Bell measurement scheme the order is necessary if one estimator must attain relative root mean square error at most $1\%$ at both $d=0$ and $d=1/2$. The target values are $2u^2$ and $3u^2/2$. Thresholding at their midpoint discriminates them reliably by the second-moment bound. Yet if $nu\to0$, each shot fails to return with probability $O(u)$, and both settings yield the identical all-returns record with probability tending to one. These counts estimate a property of the two fixed gates. The [order test](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-unknown-axis-short-order-budget) addresses the separate task of identifying the route taken by an unknown sample.

<a id="hub-arc-native-unknown-angle-minimax"></a>

**How should an observer allocate spin weights if only a range of relative rotation angles is calibrated?** `MODEL` Use the [parallel comparator](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-parallel-angle-comparator) with $k$ ordinary calls per slot and zero false flags on every projectively equal pair. The alternative half-angle lies in $[\theta_0,\pi/2]$. Put $x=\cos\theta$ and $c=\cos\theta_0$. For the Chebyshev polynomial $U_\ell$ of the second kind, $f_\ell(x)=U_\ell(x)/(\ell+1)$ is the normalized spin character.

`ARGUED` With arbitrary parallel reference systems and endpoint measurements, the minimum worst-case miss probability is
$$
\min_{\substack{w_\ell\ge0,\ \sum w_\ell=1\\ \ell=k,k-2,\ldots}}
\ \max_{0\le x\le c}\left|\sum_\ell w_\ell f_\ell(x)\right|^2.
$$
Hold the first slot at identity and purify the input. Zero false flags give the miss effect eigenvalue one on the identity output. Its expectation on the alternative is at least the squared output overlap. Averaging over the unknown axis bounds the mean squared overlap below by the squared modulus of its mean. The latter amplitude is the character sum above, with weights equal to the input probabilities of the spin sectors. The same weights apply for every candidate angle. Conversely, coherently combine the corresponding cross-slot spin singlets with these weights and test for return to the input. For every axis and angle the return probability equals the squared character sum. The optimization thus supplies an attainable performance bound.

At $k=2$ the amplitude is $1-t(1-x^2)$, with $0\le t=4w_2/3\le4/3$. It is monotone in $x^2$, so the endpoints determine its largest absolute value. For $c^2\le1/2$, taking $t=2/(2-c^2)$ gives opposite endpoint values of equal magnitude and optimal miss probability $[c^2/(2-c^2)]^2$. For $c^2>1/2$, take $t=4/3$, giving $[(4c^2-1)/3]^2$. For a single nonzero half-angle with $(k+1)\theta<\pi$, all characters are positive and $\sin y/y$ decreases on $(0,\pi)$. The highest-spin singlet alone then minimizes misses.

<a id="hub-arc-native-angle-band-chebyshev-threshold"></a>

**When can a spin preparation attain the best polynomial error bound over a continuous band of rotation angles?** `MODEL` Use the [zero-false-flag parallel comparator](#hub-arc-native-unknown-angle-minimax) with $N\ge2$ calls per side and $c=\cos\theta_0\in(0,1)$. Let $T_N(\cos t)=\cos(Nt)$ be the first-kind Chebyshev polynomial. Among real polynomials of degree at most $N$ with $A(1)=1$, the unique minimizer of $\max_{[-c,c]}|A|$ is
$$
A_*(x)=\frac{T_N(x/c)}{T_N(1/c)} .
$$
Interpolate at the descending nodes $x_i=c\cos(i\pi/N)$. The sign of the $i$th Lagrange basis function at $1$ is $(-1)^i$. Interpolation of $A(1)$ together with $T_N(x_i/c)=(-1)^i$ gives $1\le\max|A|\,T_N(1/c)$. Equality fixes the value at every node and hence the whole polynomial. Spin amplitudes have parity $N$, so their maximum modulus is the same on $[0,c]$.

`ARGUED` A physical amplitude must also be a convex combination of the normalized characters $U_\ell(x)/(\ell+1)$. This holds for $A_*$ exactly when
$$
N(1-c^2)=N\sin^2\theta_0\ \ge1 .
$$
Write $\lambda=1/c$. At $\lambda=1$, the identity $T_N=(U_N-U_{N-2})/2$ leaves just the $U_{N-2}$ coefficient negative. Every character coefficient of $T_N(\lambda x)$ is nondecreasing in $\lambda\ge1$. Indeed the derivative is $NxU_{N-1}(\lambda x)$. To verify its coefficient signs expand the generating function $(1-2x\lambda t+t^2)^{-1}$ as
$$
\sum_{m\ge0}(\lambda^2-1)^m t^{2m}
\left(\sum_{\ell\ge0}U_\ell(x)(\lambda t)^\ell\right)^{m+1}.
$$
The product formula $U_iU_j=\sum_{r=0}^{\min(i,j)}U_{i+j-2r}$ preserves coefficient positivity, as does multiplication by $x=U_1/2$. Comparing the two highest powers in $T_N(\lambda x)$ gives the $U_{N-2}$ coefficient $\lambda^{N-2}((N-1)\lambda^2-N)/2$. Its nonnegativity is the stated threshold. Since $U_\ell(1)=\ell+1$, normalization at $1$ converts the nonnegative coefficients to probability weights.

At and above the threshold the optimal worst-case miss probability is exactly $\operatorname{sech}^2(N\operatorname{arcosh}(1/c))$. Below it the feasible weights form a compact set and the unique alternating polynomial is infeasible, so the optimal miss probability is strictly larger. For a fixed nondegenerate angle band this also gives the eventual exponential decay rate with the call count.

<a id="hub-arc-native-narrow-angle-confidence"></a>

**How many parallel calls resolve short arcs when both the smallest angle and the tolerated miss probability shrink?** `MODEL` Use the [angle-band comparator](#hub-arc-native-angle-band-chebyshev-threshold) on all relative half-angles $\theta\in[\theta_0,\pi/2]$, allowing zero false flags on equal gates. Put $c=\cos\theta_0\in(0,1)$, $\eta=\operatorname{arcosh}(1/c)$, and let $N_{\min}$ be the minimum per-slot parallel count for worst-case miss probability at most $\delta\in(0,1)$. The first-kind Chebyshev extremal bound gives $N_{\min}\eta\ge\operatorname{arcosh}(\delta^{-1/2})$.

`ARGUED` An alternative preparation available at every $N$ has amplitude $U_N(x/c)/U_N(1/c)$, since dilation preserves nonnegative character coefficients for the second-kind polynomial. On $0\le x\le c$ the largest modulus of $U_N(x/c)$ is $N+1$, attained at $x=c$. The worst-case miss probability of this preparation is therefore
$$
\left(\frac{(N+1)\sinh\eta}{\sinh((N+1)\eta)}\right)^2 .
$$
Write $L=\log(1/\sqrt\delta)$ and $y=(N+1)\eta$. For $\eta\le1,\ y\ge1$, the return amplitude is bounded by $6y e^{-y}$. For sufficiently large $L$, choosing $y\ge L+2\log L+4$ and rounding the call count up makes this at most $e^{-L}$. The lower bound and $\eta/\theta_0\to1$ then give, along every joint limit $\theta_0\downarrow0,\ \delta\downarrow0$,
$$
N_{\min}\sim\frac{\log(1/\sqrt\delta)}{\theta_0}.
$$
For instance, suppose both legs have small spatial angle $t$ and their axes stay at least a fixed $\beta_{\min}\in(0,\pi/2]$ away from both parallel and antiparallel alignment. A universal instrument for testing reversed order may use the half-angle floor $\theta_0=2\arcsin(\sin^2(t/2)\sin\beta_{\min})$. Covering the entire band from this floor to $\pi/2$ takes asymptotically $\log(1/\delta)/(t^2\sin\beta_{\min})$ calls on each side.

## Three interference settings for rational clocks {#hub-three-rational-clock-fringes}

<a id="hub-arc-three-rational-clock-fringes"></a>

**Can a full fringe scan tell the observer how much weight each equal-budget path carries?** `MODEL` Choose three arcs $\nu=(1/2,1/3,0)$ with the same master beat. Their [rational equatorial clock readings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget) are $q=(3/5,4/5,1)$. Prepare a pure state with probabilities $p_j$ on three orthogonal path labels, apply phases $\theta q_j$ and project back onto the prepared state. The return probability is $|A_p(\theta)|^2$, with $A_p(\theta)=\sum_jp_j e^{i\theta q_j}$. This specifies both the phase coupling and the output measurement.

`ARGUED` Compare the preparations $p=(1,5,6)/12$ and $w=(3,7,2)/12$. Set $z=e^{i\theta/5}$. Removing the common factor $e^{3i\theta/5}$ from the amplitudes leaves

$$
F(z)=\frac{(1+2z)(1+3z)}{12},\qquad
G(z)=\frac{(1+2z)(3+z)}{12}.
$$

On the unit circle $|1+3z|=|3+z|$, so the return probabilities coincide at **every** $\theta$. Yet the middle clock has respective weights $5/12$ and $7/12$. Reading the middle path directly at the equator on separately prepared trials resolves the ambiguity. An alternative endpoint test requires a calibrated coherent phase reference. Apply the identity on one arm of a control qubit and the phase evolution on the other. Its bright-port probability is $(1+\operatorname{Re}A)/2$. At $\theta=5\pi$ the original return probability is $1/36$ in both cases, while the reference gives bright-port probabilities $5/12$ and $7/12$. The local clocks and the global beat are the same throughout. The additional measurement distinguishes the path populations hidden behind the coincident fringes.

<a id="hub-arc-three-rational-clock-phase-inversion"></a>

**Which single phase setting resolves all three path weights best?** `MODEL` Keep the [three rational clocks](#hub-arc-three-rational-clock-fringes) and read two referenced quadratures at the same $\theta$. They give the complex amplitude $A=\sum_jp_jv_j$, where $v_j=e^{i\theta q_j}$. One real quadrature is an affine function on the probability triangle and leaves indistinguishable interior populations. The two quadratures together locate the weighted centroid of the three phase points $v_j$.

`ARGUED` At $\theta=10\pi/3$ the three phase points in order are $1,e^{2\pi i/3},e^{4\pi i/3}$. Inversion and error conversion then take the form

$$
p_j=\frac{1+2\operatorname{Re}(A\overline{v_j})}{3},
\qquad \|\Delta p\|_2=\sqrt{2/3}\,|\Delta A|.
$$

The design maximizes the smallest amplitude response $|\Delta A|/\|\Delta p\|_2$ over real zero-sum perturbations. To bound this response, subtract their mean $\bar v$ from the three phase columns. The two squared singular values of the resulting real map on the zero-sum plane sum to $\sum_j|v_j-\bar v|^2=3-|\sum_jv_j|^2/3\le3$. The smaller squared value is at most $3/2$. The equilateral setting attains $3/2$ in both directions, giving the stated conversion. Equality requires the three unit phases to have zero sum, so they form an equilateral triangle. All optimal settings therefore satisfy $\theta/5\equiv\pm2\pi/3\pmod{2\pi}$. This criterion concerns errors in calibrated complex amplitude. With finite quadrature counts their sampling variances must be propagated separately.

## A one-qubit memory for six-beat experiments {#hub-six-beat-quantum-memory}

<a id="hub-sequence-sixbeat-minimal-quantum-memory"></a>

**Can a qubit in arbitrary orientations carry more six-beat schedule information than one intermediate classical bit?** `MODEL` Use the [four rows of intermediate records](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-sixbeat-one-bit-memory). Once the same ideal projections have produced two classical outcomes, prepare a memory state $\rho_j$ for $j=00,01,10,11$. The encoding rule is common to both schedules. During the final segment the memory and route system evolve independently. At the endpoint allow any joint measurement of the memory and the four route modes. The receiver obtains the encoded memory with no side record or preshared entanglement.

`ARGUED` For $h=\sqrt{11}/1331$, the trace distance of the two outputs divided by $h$ is

$$
 \|80\rho_{00}-10\rho_{01}-10\rho_{10}+10\rho_{11}\|_1+35\|\rho_{00}-\rho_{11}\|_1 .
$$

In the angular basis of each terminal plane the difference has two identical off-diagonal blocks and zero diagonal blocks. Taking half the trace norm leaves the trace norm of one block. The objective is convex in the memory states, so some maximizing encoding uses pure states. For a two-dimensional memory, let $u,v$ be the unit Bloch vectors of $\rho_{00},\rho_{11}$ and set $x=|u-v|$. The trace norm of $(sI+w\cdot\sigma)/2$ is $\max(|s|,|w|)$. Taking both remaining vectors opposite to $80u+10v$ maximizes the first norm. The resulting sum is

$$
 20+\sqrt{8100-800x^2}+35x,\qquad 0\le x\le2 .
$$

The derivative is at least $35-1600/70>0$, so the maximum is $160$ at $u=-v$. This optimum assigns a distinct state to $00$ and one orthogonal state to the other three labels. Even with a joint final measurement, a two-dimensional memory has optimal single-trial success probability $(1+160h)/2$. Three orthogonal memory states for $00$, $11$ and $\{01,10\}$ attain the full-history distance $180h$. In this record-then-encode experiment, the least Hilbert-space dimension preserving all schedule discrimination is precisely three.

<a id="hub-sequence-sixbeat-loss-reveals-qubit-advantage"></a>

**If the terminal device frequently misses outside signals, do one classical bit and a qubit still perform equally well?** `MODEL` In the [six-beat record-then-encode experiment](#hub-sequence-sixbeat-minimal-quantum-memory), transmit every inside signal and independently transmit an outside signal with probability $k$. Count every lost signal as a common erasure flag. Each intermediate history assigns the same outside probability under both schedules, so the flag cancels in the difference even when read together with the memory. Every trial enters the statistics. Put $h=\sqrt{11}/1331$.

`ARGUED` The optimal binary classical trace distance in units of $h$ is $\max(110,90+70k)$. Putting $00,11$ in one group cancels the outside term. Grouping by the sign of the inside term attains $110$. Separating those labels yields outside contribution $70k$ and inside contribution at most $90$, attained by isolating $00$. For a qubit, let $x$ be the distance between the Bloch vectors for $00,11$. The outside contribution acquires a factor $k$, so the objective becomes $20+\sqrt{8100-800x^2}+35kx$. For $k\ge32/49$ the maximum remains at $x=2$. For $k<32/49$, substituting $z=\sqrt{800}\,x$ reduces the maximum to that of a linear functional on the circle of radius $90$, giving

$$
 \frac{D_{\rm qubit}(k)}{h}=
 \begin{cases}
 20+90\sqrt{1+1225k^2/800},&0\le k<32/49,\\
 90+70k,&32/49\le k\le1.
 \end{cases}
$$

The advantage is strict exactly for $0<k<32/49$, where the optimal $x$ lies in the interior. At $k=2/7$ the two optimal classical partitions tie at $110h$. A qubit gives $(20+135/\sqrt2)h$, with equal-prior success probability equal to one half of one plus the trace distance. Outside transmission therefore controls which parts of the intermediate record the final measurement can use.

## A parallel test of the rotation angle {#hub-parallel-rotation-angle}

<a id="hub-sequence-native-parallel-angle-comparator"></a>

**Can an observer identify a change in the order of two short arcs when their relative rotation is small?** `MODEL` Use two fixed one-spin channels $U,V$ in parallel, $N$ times each. They either implement the same projective rotation or have calibrated $|\operatorname{tr}(U^\dagger V)|/2=\cos\theta$, where $0<\theta\le\pi/2$ is half the relative spatial rotation angle. The axis is unknown. Preparation may entangle the two sets of inputs, and a joint measurement reads the outputs.

`ARGUED` Select a spin-$j$ representation within each group of $N$ spins and prepare the normalized singlet between these representations. The amplitude to return to that singlet is the normalized trace of the relative rotation,
$$
f_{2j}(\theta)=\frac{\sin((2j+1)\theta)}{(2j+1)\sin\theta}.
$$
Common rotations preserve the singlet and its one-sided marginal is $I/(2j+1)$. The formula uses the positive-trace representative. Changing the lift multiplies all the amplitudes at fixed $N$ by a common sign. Put $N=\lceil\pi/\theta\rceil-1$. If $(N+1)\theta=\pi$, the highest-spin singlet alone makes the two possibilities orthogonal. Otherwise $N\ge2$ and $f_N<0<f_{N-2}$. Coherently combine the spin-$N/2$ and spin-$(N-2)/2$ singlets, assigning the former probability weight $f_{N-2}/(f_{N-2}-f_N)$. Both subspaces are invariant. The relative-rotation amplitudes cancel in a projection back onto this preparation. Return is certain for equal gates and impossible at the specified angle.

This is the minimum per-slot count for a universal parallel comparator over all axes. Hold one slot at identity and use the other $k$ times, purifying the input and any references. Perfect discrimination requires zero overlap with the identity output at every alternative axis. Averaging the axis makes the overlap a convex combination of $f_k,f_{k-2},\ldots$, with the input probabilities of the spin sectors as weights. Each term is strictly positive if $(k+1)\theta<\pi$. Interchanging slots gives the same lower bound on the other side. For instance, two arcs of spatial angle $\pi/3$ about perpendicular axes give $\cos\theta=7/8$ when their orders are compared. The universal protocol uses six calls per slot with highest-spin weight $6832/10095$.

For axes at angle $\beta$ and small equal leg angles $t$, reversing the order gives $\theta=2\arcsin(\sin^2(t/2)|\sin\beta|)$. At fixed $|\sin\beta|>0$ this yields $N\sim2\pi/(t^2|\sin\beta|)$. On independently prepared Choi states of the forward and tested words, the probability of a swap-test flag for reversal is only $\sin^2\theta/2\sim t^4\sin^2\beta/8$. The comparison assumes the same word is available throughout a block of calls.

## Transverse excursion and the reunion clock {#hub-transverse-clock-excursion}

<a id="hub-scale-minimal-arc-clock-transverse-excursion"></a>

**How far off the direct line could the outward clock have travelled if only its reunion reading is known?** `MODEL` In the [three-event rational equatorial budget](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-rational-equatorial-budget), each leg lasts $D=T/2$ in the laboratory. The outward displacement along the axis is $rcD$, and the return leg ends at the origin. Take $0<r<1$, put $q=\sqrt{1-r^2}$, and let $BT$ be the reunion clock reading, with $0\le B\le q$. Allow piecewise causal motion, ideal turns and at least one transverse dimension. At outward time $uD$, $0<u<1$, let $ycD$ be the distance from the endpoint axis. The axial position at that instant is free.

`ARGUED` Write $p=\max(2B-q,0)$, $a=\sqrt{r^2+p^2}$ and $v=\min(u,1-u)$. The greatest attainable transverse distance is given by

$$
 y_{\max}(u)=
 \begin{cases}
 v, & a^2\le |1-2u|,\\[2pt]
 \dfrac{\sqrt{(1-a^2)\,[a^2-(1-2u)^2]}}{2a}, & a^2>|1-2u|.
 \end{cases}
$$

The return leg can contribute at most $qD$ proper time, so the outward leg must contribute at least $pD$. For a sample at transverse distance $y$, put $s_1=\sqrt{u^2-y^2}$ and $s_2=\sqrt{(1-u)^2-y^2}$. Write the two axial displacements in units of $cD$ as $x_1,x_2$, with sum $r$. The largest proper time in each segment is achieved by uniform straight motion and equals $D\sqrt{s_i^2-x_i^2}$. The two vectors $(x_i,\sqrt{s_i^2-x_i^2})$ have lengths $s_i$. Their triangle inequality bounds the outward proper time by $D\sqrt{(s_1+s_2)^2-r^2}$. Choosing $x_i=rs_i/(s_1+s_2)$ aligns the vectors and attains the bound. Thus $y$ is feasible exactly when $0\le y\le v$ and $s_1+s_2\ge a$. Every smaller nonnegative clock reading down to zero is attainable with these events fixed. On each straight segment, add opposite velocity increments perpendicular to the segment on two equal subintervals. This preserves the mean velocity and raises the common speed continuously from the direct speed to the speed of light.

The sum $s_1+s_2$ decreases with $y$ and equals $\sqrt{|1-2u|}$ at $y=v$. If this is below $a$, solving $s_1+s_2=a$ gives the second branch. Attaining the first branch requires lightlike motion in the shorter sampling interval. On the second branch with $p=0$, both outward segments are lightlike at the bound. For positive readings and strictly timelike motion, the first-branch bound and the second-branch bound with $p=0$ are unattained suprema. In the second branch with $p>0$, the two straight outward segments above and a straight return attain the bound. Zero proper time represents a piecewise lightlike limit. In particular, at laboratory time $T/4$ the bound reduces to $y_{\max}=\tfrac12\sqrt{q^2-p^2}$. For rational extent $\nu=1/3$ we have $r=3/5$ and $q=4/5$. A reunion reading of $3T/5$ allows at most $(\sqrt3/5)cD$ off axis at that instant, attained by an ideal polygonal route. At $4T/5$ the bound vanishes at every outward time. An endpoint clock and one time-stamped position reading can thus check one another.

## Recovering spinor sign at a reunion {#hub-reunion-spin-reference}

<a id="hub-scale-s-arc-reunion-spin-reference"></a>

**How can the spinor sign after a full rotation be read when the recombiner has an unknown common phase?** `MODEL` In the [equal-time two-path experiment](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-s-arc-reunion-spin-fringe), suppose the same complex contrast factor $A=\eta e^{i\varphi_0}$, $0<\eta\le1$, applies across preparations. Scan with a common phase reference and polarize the spin along the positive or negative normal to the loop plane. The two complex fringe coefficients are $C_+=A e^{-i\Delta/2}$ and $C_-=A e^{i\Delta/2}$. A transverse polarization gives their mean $(C_++C_-)/2$.

`ARGUED` The ratio $C_-/C_+=e^{i\Delta}$ cancels the common factor and identifies the vector angle modulo $2\pi$. The transformation $(\Delta,A)\mapsto(\Delta+2\pi,-A)$ preserves every reading above, leaving two possible spinor signs even with all three preparations. Add a control run that gives both arms the same spin evolution while retaining the same apparatus factor $A$. It reads $C_0=A$. Then $C_-/C_0=e^{i\Delta/2}$ determines the angle modulo $4\pi$ and distinguishes the gate endpoints $+1$ and $-1$.

If each polarized reading has absolute error at most $\epsilon<\eta$ in the complex plane, the phase estimate from $C_-/C_+$ has circle error at most $2\arcsin(\epsilon/\eta)$ modulo $2\pi$. The tangent from the origin to an error disk of radius $\epsilon$ centered at modulus $\eta$ subtends a half-angle $\arcsin(\epsilon/\eta)$. Deviations along opposite tangents attain the bound. If the control reading has an independent error allowance $\epsilon_0<\eta$, using $C_-/C_0$ recovers the angle with circle error at most $2[\arcsin(\epsilon/\eta)+\arcsin(\epsilon_0/\eta)]$ modulo $4\pi$. A bound strictly below $\pi$ guarantees a correct choice between two candidate lifts separated by $2\pi$. Phase drift between scans must be included in the errors or measured independently.
