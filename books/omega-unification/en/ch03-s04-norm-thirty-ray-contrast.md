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
