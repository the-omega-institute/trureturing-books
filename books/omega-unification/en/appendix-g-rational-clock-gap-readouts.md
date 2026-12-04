# Denominators, frequencies and signed readings of rational clock gaps

<a id="mirror-arc-rational-clock-phase-sign-decoder"></a>

**Does the magnitude of the local speed gap identify the faster segment?** `ARGUED` In the [native reversal-gate experiment](appendix-g-native-population-clock-calibration.md#measurement-arc-native-clock-spectrum-height-doubling), the signed difference is $v_B^2-v_A^2=4\mu^2F$. For any rational unit spinor, write the observed dimensionless gap as a positive reduced fraction $|F|=u/v$. Both integers are odd, and

$$
F=+u/v\quad\Longleftrightarrow\quad u\equiv-v\pmod4 .
$$

Every preparation has an odd-height representative giving the same vector. At such a height $h$, the signed numerator $N=h^2F$ satisfies $N\equiv3\bmod4$. If $F>0$ then $h^2u=Nv$, giving $u\equiv-v\bmod4$. For $F<0$ one obtains $u\equiv v\bmod4$. The reduced denominator divides the odd square $h^2$, and the numerator is odd, so the two tests are mutually exclusive. The exact unsigned reading suffices even when the preparation height is unknown.

If the observer knows the odd height $h$, possible magnitudes are odd integers divided by $h^2$. Distinct values are separated by at least $2/h^2$, so absolute error strictly below $1/h^2$ permits nearest-value decoding. At $h=3$ both $N=-9$ and $N=11$ occur. An error radius of $1/9$ admits their common midpoint. If heights are unrestricted, the magnitudes of positive and negative readings are both dense in $(0,3)$. Indeed rational stereographic parameters give a dense set of unit spinors, and the continuous function $q\mapsto\ell\cdot R_q\ell$ ranges over $[-3,3]$. The ordering recovered from exact rational data therefore has no uniform positive error tolerance over unbounded heights.

<a id="mirror-arc-exact-sharp-height-factorization"></a>

**For a given odd height, can integer arithmetic decide whether the lower bound on the local squared-speed gap is attainable and produce a preparation?** `ARGUED` Let $H$ be positive and odd, and set $n=(3H^2-1)/2$. In the [bilateral reversal readout](appendix-g-native-population-clock-calibration.md#measurement-arc-rational-height-prime-obstruction), write $|F|=|v_B^2-v_A^2|/(4\mu^2)$ for the normalized squared-speed gap of the two segments. The two four-tick routes have equal accumulated proper times on each timelike run. Some start of least denominator $H$ attains $|F|=1/H^2$ precisely when every prime $p\equiv2\pmod3$ in the factorization of $n$ has even exponent.

First reduce the preparation condition to $n=S^2+3a^2$. Attainment forces $H^2F=-1$, so such a representation is necessary. Conversely, given a representation, choose the sign of $S$ so that $S\equiv1\pmod3$, possible since $n\equiv1\bmod3$. Set $d=(S-1)/3$, $b+c=(2S+1)/3$ and $b-c=H$. The sum and difference are odd, so $b,c,d$ are integral and sum to $S$. Squaring gives $b^2+c^2+d^2=H^2/2+(2S^2+1)/6=H^2-a^2$. Thus $(a+bi+cj+dk)/H$ is a unit spinor whose reading is $-1/H^2$. A common divisor of the denominator and all four numerators would have its square divide the integer expansion of $H^2F=-1$, proving that this preparation has the required least denominator.

It remains to decide the binary representation. The integer $n$ is odd and prime to three. The preceding modular argument forces every prime divisor $p\equiv2\bmod3$ of $S^2+3a^2$ to divide both $S$ and $a$. Iteration gives an even exponent.

For sufficiency work in the Euclidean ring $\mathbb Z[\omega]$, where $\omega^2+\omega+1=0$. If $p\equiv1\bmod3$, choose a nontrivial cube root $r$ modulo $p$. Then $\gcd(p,r-\omega)$ has norm $p$. Indeed both elements lie in the kernel of evaluation at $\omega\mapsto r\bmod p$, so their gcd is a nonunit. Since $p$ does not divide $r-\omega$, the gcd’s norm is a nontrivial proper divisor of $p^2$. Multiply these norm-$p$ elements with the required exponents, and use the integer $p^e$ for an inert prime of exponent $2e$. The resulting element has norm $n$. Modulo two the ring is the field of four elements, whose nonzero classes are represented by $1,\omega,\omega^2$. Multiplication by a unit therefore makes the resulting $x+y\omega$ congruent to one modulo two. Now $y$ is even and $n=(x-y/2)^2+3(y/2)^2$, supplying $S,a$ for the construction. Among the 500 odd heights $1\le H\le999$, the criterion selects 299 sharp heights.

<a id="mirror-arc-native-clock-divisor-multiplicity"></a>

**Can prime factorization count all preparations giving a specified clock reading?** `ARGUED` Extend the [odd-height attainment criterion](#mirror-arc-exact-sharp-height-factorization) to a signed reading $F=N/H^2$. Fix odd $H>0$, $|N|<3H^2$ and $N\equiv3$ or $11\bmod12$. Put $M=(3H^2+N)/2$ and $K=(3H^2-N)/4$. Let $f(t)=\sum_{d\mid t}\chi_{-3}(d)$, where $\chi_{-3}$ takes values $0,1,-1$ on $0,1,2\bmod3$. First count all signed integer quadruples of squared norm $H^2$, allowing common factors. The number producing this reading is

$$
C(H,N)=
\begin{cases}
12f(M)f(K),&3\mid N,\\
6f(M)f(K),&3\nmid N .
\end{cases}
$$

Write $s=b+c+d$, $u=b-c$ and $v=c-d$. The reading and normalization become $s^2+3a^2=M$ and $u^2+uv+v^2=K$. Reconstruction requires only that $c=(s-u+v)/3$ be integral, giving $b=c+u$ and $d=c-v$. The two norm equations give $s^2\equiv(u-v)^2\bmod3$. When $3\mid N$ both residues are zero and every pair is compatible. Otherwise $(u,v)\mapsto(-u,-v)$ leaves exactly half the pairs compatible for each $s$.

By unique factorization in the Eisenstein integers, the number of norm representations of a positive integer $t$ is $6f(t)$. The six units supply the factor six. Exponent $e$ at a split prime can be distributed between its conjugate factors in $e+1$ ways, an inert prime needs even exponent, and the ramified prime three allows one choice. The second equation has $6f(K)$ solutions directly. Since $M$ is odd, there are three equally represented nonzero classes modulo two, and the class of one corresponds exactly to the signed solutions of $s^2+3a^2=M$. This gives $2f(M)$ solutions of the first equation. Multiplication with the modulo-three compatibility factor gives the formula.

Set $C=0$ for readings outside the allowed congruence classes. For preparations of least denominator exactly $H$, the count is $\sum_{e\mid H,\,e^2\mid N}\mu(e)\,C(H/e,N/e^2)$, where $\mu$ denotes the arithmetic Möbius function. Dividing all four numerators by $e$ divides the height by $e$ and the integer reading numerator by $e^2$, giving the inversion. For example $H=3,N=-1$ gives $24$ signed preparations and $H=13,N=11$ gives $48$. An observer identifying $q$ with $-q$ as one rotation divides every count by two.

<a id="mirror-arc-zero-density-sharp-rational-heights"></a>

**How often does the optimal local speed gap occur if preparation heights are sampled uniformly?** `ARGUED` Sample $H$ uniformly from the positive odd integers up to $X$. Call a height sharp if a rational unit spinor of least denominator $H$ gives $|F|=1/H^2$. The [inert-prime obstruction](appendix-g-native-population-clock-calibration.md#measurement-arc-rational-height-prime-obstruction) shows that the sharp heights form an infinite set of relative natural density zero among odd integers.

Every prime $p\equiv11\pmod{12}$ is $2\bmod3$, while quadratic reciprocity gives $(3/p)=1$. Thus $3H^2-1$ has two nonzero simple roots modulo $p$, and precisely one of the $p$ lifts of each root still vanishes modulo $p^2$. Sharpness requires $H^2F=-1$, so $H$ must avoid the $2(p-1)$ residue classes modulo $p^2$ on which $v_p(3H^2-1)=1$. For any finite set $P$ of such primes, the Chinese remainder theorem gives the relative density of odd integers passing all these tests as

$$
\prod_{p\in P}\left(1-\frac{2(p-1)}{p^2}\right).
$$

This bounds the upper density of sharp heights. The fixed-modulus Mertens formula for modulus twelve gives $\sum_{p\le y,\ p\equiv11\bmod12}1/p=\tfrac14\log\log y+O(1)$, as in [Languasco and Zaccagnini](https://arxiv.org/abs/0906.2132). The product therefore tends to zero as $P$ exhausts the primes in this class. Here $X$ first tends to infinity for fixed finite $P$. Each height in the explicit Pell sequence still attains the floor exactly. The density describes uniform sampling over heights.

<a id="mirror-arc-fixed-quadratic-speed-precision-density"></a>

**Does allowing a constant factor in the error give a positive proportion of heights with quadratic precision?** `ARGUED` Fix a real $B>0$. Among the positive odd heights $H$, the set admitting a rational unit spinor of least denominator $H$ with $|F|\le B/H^2$ still has relative natural density zero. This extends the [zero density of exact attainment](#mirror-arc-zero-density-sharp-rational-heights) to every fixed precision constant.

There are only finitely many possible nonzero integers $N=H^2F$ with $|N|\le B$ and $N\equiv3$ or $11\pmod{12}$. None is a rational square, since both classes are $3\bmod4$. Fix one such $N$. We seek a reduced prime progression in which $p\equiv2\pmod3$ and $-3N$ is a nonzero quadratic residue, dropping finitely many primes dividing $6N$.

If $-3N$ is an integer square, take $p\equiv5\pmod6$. Otherwise take the quadratic character $\chi$ of $\mathbb Q(\sqrt{-3N})$ and the character $\psi$ of $\mathbb Q(\sqrt{-3})$. Both are nontrivial on the units modulo the least common multiple of the absolute fundamental discriminants. They are distinct because the ratio of the two square classes is $N$, a nonsquare. Some unit class in $\ker\chi$ therefore has $\psi=-1$, since otherwise the two index-two kernels, and hence the characters, would coincide. For the primes in that class, $\psi(p)=-1$ gives $p\equiv2\bmod3$ and $\chi(p)=1$ gives the required quadratic residue.

For each such prime the congruence $3H^2+N\equiv0\bmod p$ has two simple roots, since $(3H)^2\equiv-3N\bmod p$. If $p$ divides $3H^2+N$ exactly once, the identity $s^2+3a^2=(3H^2+N)/2$ is impossible. The reciprocal prime sum in the chosen fixed progression diverges, so the preceding finite Chinese remainder sieve gives upper density zero for this $N$. Take the finite union over the allowed $N$. The Pell preparations still give the exact reading $1/H^2$ at infinitely many heights. Under uniform sampling over heights, the success proportion tends to zero for every fixed $B$.

<a id="mirror-arc-native-speed-cubic-prime-readout"></a>

**Can local clock rates of the same two four-tick routes read a prime-power frequency?** `MODEL` Use the signed reading $F=(v_B^2-v_A^2)/(4\mu^2)$ from the [native bilateral reversal experiment](#mirror-arc-rational-clock-phase-sign-decoder), with a common tick length $D>2\pi/3$. Take all $24$ permutations and $16$ sign choices of the four real coordinates of a unit spinor as equally weighted initial preparations. Run the same two routes each time, counting coordinate repetitions with their multiplicity. Write $\mathbb E$ for the average over these $384$ preparations.

`ARGUED` Put $p_j=\sum_{r=0}^3 q_r^{2j}$, so $p_1=1$. Then

$$
\mathbb EF=0,\qquad \mathbb EF^2=3,\qquad
\mathbb EF^3=30-120p_2+96p_3.
$$

To check this, write the permuted coordinates as $(a,b,c,d)$. The reading is $F=4a^2-1+4K$ with $K=bc+bd+cd$. Keep the absolute coordinates and scalar position fixed while averaging over signs. The first three moments of $K$ are $0$, $b^2c^2+b^2d^2+c^2d^2$ and $6b^2c^2d^2$. Substitute in the first three powers of $F$ and then average over the four possible scalar positions. This gives the displayed identities. For an axial seed $q=\cos(\theta/2)+k\sin(\theta/2)$ set $u=\cos^2(\theta/2)\sin^2(\theta/2)$. Then $p_2=1-2u$, $p_3=1-3u$ and $\mathbb EF^3=6\cos(2\theta)$.

Fix an integer $m\ge2$. Prescribe $\theta=\gamma\log(m)/2$ on the row indexed by each positive zero ordinate $\gamma$, counting analytic multiplicity. The [repository's frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis) and the [explicit formula of Appendix C.1](appendix-c.md) give

$$
\frac1T\sum_{0<\gamma\le T}\frac{\mathbb E_\gamma F^3}{6}
=-\frac{\Lambda(m)}{2\pi\sqrt m}+O_m\!\left(\frac{\log^2 T}{T}\right).
$$

The two routes have equal accumulated proper times on every run. The instrument reads within-tick differences of squared segment speeds, using externally supplied zero ordinates and preparation angles.

<a id="mirror-arc-cubic-clock-rational-feedback"></a>

**How can one rational axial seed per zero control the accumulated preparation error?** `MODEL` Each row of the [cubic-moment experiment](#mirror-arc-native-speed-cubic-prime-readout) still uses all $384$ signed coordinate preparations of its selected seed. Reduce the externally supplied $\theta=\gamma\log(m)/2$ to $[-\pi,\pi)$ and put $t=\tan(\theta/4)$. A grid point $x=k/Q$ gives the rational seed $q(x)=(1-x^2+2xk_0)/(1+x^2)$, where $k_0$ is the third quaternion unit and $Q$ is a positive integer. Its reading is $f(x)=\cos(8\arctan x)$, also evaluated exactly by the cubic-moment polynomial in rational coordinates.

`ARGUED` Put $j=\lfloor Qt\rfloor$ and compute the readings $L,R$ at the two neighboring grid points $j/Q,(j+1)/Q$. Round the interpolation weight $Qt-j$ to a nearest multiple $w$ of $1/Q$ and put $\bar C=(1-w)L+wR$. Since $|f'|\le8$ and $|f''|\le80$, linear interpolation with the original weight differs from the target by at most $10/Q^2$. Rounding the weight adds at most $4/Q^2$. Every selected seed has least denominator at most $2Q^2$.

Keep a rational register $\Delta$, initially zero. If $\Delta>0$ choose the seed with the lower reading, otherwise choose the higher, allowing either in a tie. After reading $C$, update $\Delta\gets\Delta+C-\bar C$. Since $\bar C$ lies between the endpoint readings, the increment opposes the accumulated error or is zero, and has magnitude at most $8/Q$. Thus $|\Delta|\le8/Q$ at every step. Processing the $N(T)$ rows with $0<\gamma\le T$ in order of increasing ordinate and counting analytic multiplicity gives

$$
\left|\frac1T\sum_{\gamma}(C_\gamma-\cos(\gamma\log m))\right|
\le\frac{14N(T)}{TQ^2}+\frac8{TQ}.
$$

This guarantee uses calibrated endpoint responses and grid locations and weights set by external zero ordinates. If $Q/\sqrt{\log T}\to\infty$, then $N(T)=O(T\log T)$ gives the same prime-power limit as the ideal readings.

`CERT` For the 128 zeros through $T=284$ and $Q=16$, the height-normalized readings for $m=2,4,6$ are approximately $-0.072603,-0.054323,0.000619$. The absolute discrepancies from the corresponding ideal finite sums are approximately $0.001240,0.000933,0.000241$.

<a id="mirror-arc-cubic-clock-sharp-axial-trough"></a>

**Can rational starts reach both the positive and negative peaks of the cubic clock waveform?** `ARGUED` For the [cubic clock reading](#mirror-arc-native-speed-cubic-prime-readout), put $C=\mathbb EF^3/6$ and $y_i=q_i^2$. The four nonnegative $y_i$ sum to one and $C=5-20\sum_i y_i^2+16\sum_i y_i^3$. Its range is $[-1,1]$. The maximum occurs at permutations of $(1,0,0,0)$ or $(1/4,1/4,1/4,1/4)$ in squared coordinates, both admitting rational preparations. The minimum occurs only at permutations of $(1/2,1/2,0,0)$, whose nonzero spinor coordinates have magnitude $1/\sqrt2$.

To check the endpoints, use a Lagrange multiplier on the relative interior of each simplex face. Every positive coordinate satisfies the same equation $48y^2-40y=\lambda$. When all $k$ positive coordinates are equal, $k=1,2,3,4$ gives $C=1,-1,1/9,1$, respectively. If two distinct values occur, their sum is $5/6$. The unit sum and the multiplicities then allow only permutations of $(2/3,1/6,1/6)$ and $(3/4,1/12,1/12,1/12)$ among the positive coordinates, giving $-1/9$ and $1/9$. Continuity supplies the full range.

For a rational axial seed $q=(a+bk)/H$ of least denominator $H$, let $d=\bigl||a|-|b|\bigr|$. The two legs of a primitive Pythagorean preparation have opposite parity, so $1\le d\le H$. The double-angle identity gives

$$
1+C=\frac{2(a^2-b^2)^2}{H^4}=\frac{2d^2(2H^2-d^2)}{H^4}\ \ge\ \frac4{H^2}-\frac2{H^4}.
$$

The inequality uses monotonicity of $d^2(2H^2-d^2)$ on this range. Infinitely many heights attain equality. Write $s+H\sqrt2=(1+\sqrt2)(3+2\sqrt2)^n$, and take $a=(s+1)/2$, $b=(s-1)/2$. Then $s^2-2H^2=-1$ gives $a^2+b^2=H^2$ and the consecutive integers are coprime with $d=1$. The first three nontrivial heights are $5,29,169$. Thus a continuous target waveform can take the value $-1$ while every finite-height rational axial preparation has a quantified deficit there.

<a id="mirror-arc-two-unsigned-speed-reads-prime-signal"></a>

**Which preparations suffice for an observer using unsigned clock rates to read the prime-power signal of an axial angle?** `MODEL` Use an axial seed $q=a+bk$ in the [cubic-moment experiment](#mirror-arc-native-speed-cubic-prime-readout), with $a=\cos(\theta/2)$, $b=\sin(\theta/2)$, $x=\cos\theta$ and $y=\sin\theta$. Moving either of the two designated coordinates to the scalar position gives signed segment-speed readings $1+2x$ and $1-2x$. Putting both in imaginary positions with either relative sign gives $-1+2y$ and $-1-2y$. Each of the four cases has weight one quarter when preparations are counted with multiplicity, including zero coordinates and coincident readings. Representatives are $a+bk$, $b+ak$, $ai+bj$ and $ai-bj$.

`ARGUED` Suppose the instrument reports only the magnitude of the normalized local squared-speed gap. Retain the first two settings and write $E_1=|1+2x|$, $E_2=|1-2x|$. Then

$$
\cos(2\theta)=\frac{E_1^2+E_2^2-6}{4}.
$$

Even the unordered pair therefore determines each summand in the height average. If each reading has absolute error at most $\eta$, the error in this formula is at most $2\eta+\eta^2/2$ because $E_1+E_2\le4$. This holds for all real axial angles without supplying $\theta$ to the decoder.

One setting does not suffice when the instrument must choose from these four in advance, sees only a magnitude, and the unknown angle can vary continuously. At setting $|1+2x|$, the values $x=0,-1$ both give one, while the targets $\cos(2\theta)$ are $-1,1$. For $|1-2x|$ take $x=0,1$. For $|-1\pm2y|$ take $y=0,\pm1$ with the corresponding sign. Two settings are therefore minimal for this instrument. With a known rational start and an exact reading, the [modulo-four test](#mirror-arc-rational-clock-phase-sign-decoder) recovers the signed $1+2x$ from $E_1$, so a single setting suffices in that domain.

<a id="mirror-arc-unsigned-axial-phase-collision"></a>

**Can unsigned clock readings recover the full axial angle?** `MODEL` Use the [four unsigned settings](#mirror-arc-two-unsigned-speed-reads-prime-signal). Write $x=\cos\theta,\ y=\sin\theta$ and retain the setting labels on $U=|1+2x|$ and $V=|1+2y|$. Angles are taken modulo $2\pi$.

`ARGUED` The pair determines the point on the unit circle except for $(-1,0)$ and $(0,-1)$, which both give $(U,V)=(1,1)$. Equal readings require $x'=x$ or $x'=-1-x$, and $y'=y$ or $y'=-1-y$. Reflecting a single coordinate while preserving the circle forces that coordinate to stay fixed. Reflecting both and subtracting the two unit-circle equations gives $x+y=-1$. Substitution gives $xy=0$. Only the reading $(1,1)$ needs a third setting. At the two candidates $|1-2x|$ gives three and one respectively.

Even an adaptive choice of the second setting requires three readings in the worst case over all real angles. Coordinate and sign symmetry allow the first setting to be $U$. After $U=1$, the candidates are $(-1,0),(0,-1),(0,1)$. Each remaining setting takes only two distinct values on these three points. If the axial unit spinor $a+bk$ has rational coefficients, $x=a^2-b^2$ cannot vanish, since this would give $a^2=1/2$. The pair of readings then determines every realized direction exactly. Finite precision changes this conclusion. Rational axial unit spinors are dense on the unit circle, so their doubled angles approach the missing direction $(0,-1)$. The corresponding readings approach those of the realized direction $(-1,0)$ while the distance between directions tends to $\sqrt2$. Consequently no uniform direction-recovery error bound over all rational seeds tends to zero with the error bound on the two readings.

## Additional octant metric readings and prime frequencies

<a id="mirror-arc-octant-clock-optimal-diagonal-recovery"></a>

**Which two extra clock directions minimize the error in the diagonal metric components?** `MODEL` In the [octant clock calibration](appendix-a-native-transverse-probe-resolution.md#mirror-arc-eight-octant-clock-metric), take the rest clock and eight original squared clock rates as exact. The remaining parameter is a perturbation $h=(h_1,h_2,h_3)$ of the spatial diagonal with $h_1+h_2+h_3=0$. Both additional velocities have fixed laboratory magnitude $s>0$. Allow every direction and take $s$ small enough that all are timelike. The vector of the two additional squared rates has Euclidean error at most $\epsilon$. Measure the reconstruction error in $h$ in Euclidean norm.

`ARGUED` For one unit direction $u$ put $\alpha_i=u_i^2$. The other gives $\beta_i$, so both rows are probability vectors. The reading perturbations are $-s^2(\alpha\cdot h,\beta\cdot h)$. The minimum gain on unit vectors in the traceless plane is at most $s^2/\sqrt3$. Each probability vector has at most one coordinate strictly greater than $2/3$, leaving an index $j$ for which both entries are at most $2/3$. For the unit traceless vector $h=(3e_j-\mathbf1)/\sqrt6$, each inner product has magnitude at most $1/\sqrt6$. Two distinct coordinate axes attain the bound. For example, for axes one and two the basis $(1,-1,0)/\sqrt2,(1,1,-2)/\sqrt6$ gives singular values $1,1/\sqrt3$ after removing the factor $s^2$.

Thus the best inverse error factor over all two-direction designs is $\sqrt3/s^2$. Using the axes and inverting guarantees error at most $\sqrt3\,\epsilon/s^2$. Two sufficiently small opposite metric perturbations along the least singular direction have error balls meeting at their reading midpoint, making the local bound sharp. Tilted optima also exist. Choose squared coordinates $(0,t,1-t)$ and $(0,1-t,t)$ with $0\le t\le1$. Their singular values on the traceless plane, in units of $s^2$, are $1/\sqrt3,|2t-1|$. They attain the same optimal accuracy whenever $|2t-1|\ge1/\sqrt3$.

<a id="mirror-arc-prime-clock-octant-design-frequency"></a>

**Do conjugate zeros and orthogonal directions supply the same information in a two-clock metric calibration?** `MODEL` In the [two extra directions for the octant clocks](#mirror-arc-octant-clock-optimal-diagonal-recovery), take the rest and eight original readings as exact and fix the magnitude $s$ of the two added velocities. Only the traceless part of the spatial diagonal remains unknown. For a positive nontrivial zero ordinate $\gamma$ and prime $p$ put $\theta=\gamma\log p$ and use the unit direction $u(\theta)=(0,\cos\theta,\sin\theta)$. Pairing it with $u(-\theta)$ from the conjugate ordinate leaves the squared coordinates identical, yielding at most one independent additional equation. Pairing it with the orthogonal direction $u(\theta+\pi/2)$ in the same plane interchanges the two squared coordinates.

`ARGUED` The orthogonal pair has singular values $s^2/\sqrt3$ and $s^2|\cos(2\theta)|$. It attains the best possible two-direction inverse error factor $\sqrt3/s^2$ exactly when $\cos^2(2\gamma\log p)\ge1/3$. Count positive ordinates with analytic multiplicity. The [book’s classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis) and [fixed-frequency prime-clock equidistribution](appendix-g-finite-clock-calibration.md#mirror-arc-proper-time-prime-snapshot-probability) give limiting optimal fraction $P=2\arccos(1/\sqrt3)/\pi$ for one fixed prime. Two distinct prime phases are jointly uniform and the angular boundary has zero measure. Choosing the better pair for primes two and three from the known ordinate before taking the readings still takes only two additional readings per row. Its limiting optimal fraction is $1-(1-P)^2$, about $0.84647$.

`CERT` At 128-bit working precision in python-flint, `acb.zeta_zeros(1, 129)` places exactly the first 128 positive ordinates below height 284. On those 128 rows and for $p=2,3$, enclose $\cos^2(2\gamma\log p)-1/3$. All 256 intervals are separated from zero by more than $0.00247$. Both primes give optimal pairs on 44 rows, only prime two on 32, only prime three on 36, and neither on 16. Thus 112 rows permit an optimal pair. The zero phase selects the directions while the local metric supplies the clock rates.
