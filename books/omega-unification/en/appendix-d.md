# Appendix D Support Differences and Rank Bounds for Fourier Bases

[Chapter 8 §8.1](ch08-flavor-hierarchy-and-ckm.md#sec-ch08-cyclic-obstruction) uses cyclic differences in the support of the first readout to bound the minimum rank of a shared state and characterizes when a second readout forces that rank to equal the support size. Sections D.1–D.4 establish modular Golomb-ruler and Fourier dual-basis rank bounds, while child sections [D.5](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md)–[D.10](appendix-a-cayley-label-information.md) gather ray-catalogue mirror contrast, integer-square spinor tomography, individual 64-gate frequencies, three-time path memory under spectral cutoffs, and minimum mutual information for finite Cayley labels—anchoring the quantum measurement, state tomography, and quantum-information track (see [Appendix B.5](appendix-b-known-physics-atlas.md)). [The Chapter 8 experiment and film](ch08-flavor-hierarchy-and-ckm.md) illustrate the rational rotation used in mixing reconstruction.

## D.1 Distinct Differences and Modular Golomb Rulers {#sec-ou-appd-golomb}

For a support of size $k$, forcing rank $k$ requires the $k(k-1)$ directed differences to occupy distinct nonzero residues of $\mathbb Z_d$. There are only $d-1$ such residues, so $d\ge k(k-1)+1$. The supports $\{0,1,3\}$ modulo $7$ and $\{0,1,3,9\}$ modulo $13$ attain the threshold. More generally, when $k=q+1$ for a prime power $q$, Singer's cyclic difference set gives a support at the threshold. Take the trace-zero projective points in $\mathbb F_{q^3}^\times/\mathbb F_q^\times$. Each nontrivial translate meets the original set in exactly one point. For prime $q$ and a generator $\alpha$ of $\mathbb F_{q^3}^\times$, [SingerTracePlane.result](lean:D5/S3/Geometry/FiniteGeometry/SingerTracePlane.result) gives exactly $q+1$ indices with $\operatorname{Tr}(\alpha^i)=0$ in one projective period $0\le i<q^2+q+1$, with multiplicity one for every nonzero cyclic difference. The prime-power construction is due to [James Singer, *A theorem in finite projective geometry and some applications to number theory* (1938), pp. 377–385](https://doi.org/10.1090/S0002-9947-1938-1501951-4).

**Seven-site and eleven-site supports.** A support with distinct nonzero directed differences is a modular Golomb ruler. Buratti and Stinson's classification gives every dimension $d\ge48$ for seven supported sites. A witness modulo $48$ is $\{0,1,3,15,20,38,42\}$. The eleven-site dimensions are $120$, $133$, and every $d\ge135$. The support $\{0,1,4,9,23,30,41,43,58,68,74\}$ modulo $120$ gives $110$ distinct nonzero differences, omitting exactly $12,24,\ldots,108$. [Buratti and Stinson, *New Results on Modular Golomb Rulers, Optical Orthogonal Codes and Related Structures* (2020), Theorem 2.3(5), (9), and Table 1](https://arxiv.org/abs/2007.01908v2)

**Thirteen-site supports.** Rank thirteen can be forced in cyclic dimensions $168$, $183$, and every $d\ge193$. The Bose–Chowla construction modulo $168$ gives the support

$$
\{0,16,20,21,33,39,96,99,107,134,136,143,158\},
$$

with $156$ distinct directed differences, omitting exactly $14,28,\ldots,154$. Any first readout supported on exactly these thirteen sites, together with a uniform second readout, uniquely specifies a diagonal state of rank thirteen. Deleting one site from a fourteen-site Singer support gives a witness modulo $183$. There are explicit integer witnesses for $193$ through $212$. For $d\ge213$, use a thirteen-mark integer Golomb ruler of length $106$. Its positive differences are distinct and the sum of any two is at most $212$, so they remain distinct from the negative differences modulo $d$.

Counting excludes $d<157$. Group-ring arguments and a computation modulo a prime square exclude $157$ through $159$. Exhaustive backtracking normalized by a shortest adjacent gap rules out $160$ through $167$. The search with a fixed unit gap rules out $169$ through $182$ and $184$ through $192$. Each new circular distance must be distinct and, in even dimension, avoid the half-circumference. A lower bound from the smallest unused distances limits the total length of the remaining gaps. [Minimum-gap search `Search::extend`](https://github.com/the-omega-institute/trureturing-experiments/blob/1e9df81133f2fb709e3919702455672b5874d7c5/experiments/ch39-omega-research/replay/ch08-thirteen-golomb-minimum-gap.cpp#L36) · [Unit-gap search `Search::extend`](https://github.com/the-omega-institute/trureturing-experiments/blob/1e9df81133f2fb709e3919702455672b5874d7c5/experiments/ch39-omega-research/replay/ch08-thirteen-golomb-unit-gap.cpp#L45) · [Witnesses and exclusion records](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7234902039)

**How close to uniform must the second readout be?** Fix the first probabilities on such a support $S$, ordered as $p_1\ge\cdots\ge p_k>0$. Let $q$ be the Fourier probabilities of a compatible state $\rho$, and let $u=(1/d,\ldots,1/d)$. For $1\le r<k$, set $\sum_{i=1}^r\max(p_i,\tau)=1$, which uniquely fixes $\tau>p_r$. The smallest Euclidean distance $\|q-u\|_2$ at rank at most $r$ is

$$
R_r(p)=\sqrt{\frac{\sum_{i=1}^r\max(p_i,\tau)^2-\sum_{i=1}^k p_i^2}{d}}.
$$

To see where the radius comes from, positivity gives $|\rho_{xy}|^2\le p_xp_y$, so the matrix vanishes outside $S\times S$. At each nonzero frequency, the unnormalized Fourier coefficient of $q-u$ sums entries with the corresponding directed difference. The distinct-difference condition leaves at most one entry in each sum. Parseval then gives $d\|q-u\|_2^2=\operatorname{tr}(\rho^2)-\sum_i p_i^2$. By Schur–Horn, the decreasing eigenvalues of $\rho$ majorize its diagonal $p$, and every majorizing probability spectrum is attained. Among spectra with at most $r$ positive entries, the least in this order has first $r$ entries $\max(p_i,\tau)$ and zeros thereafter. Indeed, the prefix-sum inequalities retain the entries above $\tau$. For longer prefixes, decreasing order bounds their sums below by the line joining the last retained prefix to total mass one at $r$. The stated spectrum attains these bounds, hence minimizes purity. [Horn, *Doubly stochastic matrices and the diagonal of a rotation matrix*](https://doi.org/10.2307/2372705)

For a first readout uniform on its $k$ sites this gives $R_r=\sqrt{(1/r-1/k)/d}$. On $\{0,1,3\}$ modulo $7$, for example, an exact Fourier readout at distance less than $1/\sqrt{42}$ from $u$ forces rank three. A rank-two state attains equality. More generally, if the observed readout $y$ has error $\|y-q\|_2\le\epsilon$, then $\|y-u\|_2+\epsilon<R_r(p)$ excludes every rank up to $r$. The distinct-difference hypothesis is essential. On the opposite sites $\{0,2\}$ modulo $4$, the pure state $(1,0,i,0)/\sqrt2$ has an exactly uniform second readout because the two off-diagonal terms at difference $2$ cancel.

If the first probabilities can vary by total variation distance $\delta$ while remaining supported in $S$, form $p^\star$ by moving up to $\delta$ probability from the smallest entries to the largest one, stopping when it reaches one. The exact radius becomes $R_r(p^\star)$, taken as zero when at most $r$ entries survive. This is the minimum if zero entries are allowed and the infimum if all $k$ entries must stay positive. If a fraction $t<1$ of the diagonal probability instead lies outside $S$ and its conditional distribution on $S$ is $p$, a sufficient exclusion test is $\|y-u\|_2+\epsilon+\sqrt{2t}<R_r(p)$. Projecting onto $S$ and normalizing gives a state of at most the original rank. Its trace distance from $\rho$ is at most $\sqrt t$ by projecting a purification. Measurement then changes the probability vector by at most $\sqrt{2t}$ in Euclidean norm. [Proof, diagonal uncertainty and exact examples](https://github.com/the-omega-institute/trureturing-experiments/blob/77503f687e48ad1db010979488f5e93eb7f671be/experiments/ch39-omega-research/replay/ch08-fourier-rank-radius.md)

**The largest edge harmonic on a pentagon (hand derivation).** Distinct differences also let us measure coherences one edge at a time. Put probability $1/5$ at each of the sites $(0,1,4,14,16)$ modulo $21$, joining them in the listed order. The circular edge distances are $1,3,10,2,5$, leaving distances $4,6,7,8,9$ for the chords. Suppose all chord harmonics vanish. On the support, $G=5\rho$ has unit diagonal and zero chord entries. The unnormalized Fourier transform of the second readout gives one fifth of the corresponding edge entry at each edge frequency. If the state has rank at most three, at least one edge harmonic has modulus at least $(\sqrt5-1)/10$.

To see the bound, let $M$ be the largest edge modulus in $G$. Four consecutive vertices form a path. If its edge moduli are $a,b,c$ in order, the rank constraint makes its principal determinant zero. Expanding gives $b^2=(1-a^2)(1-c^2)$. Positivity gives $M\le1$, so $M\ge b\ge1-M^2$ and hence $M\ge t=(\sqrt5-1)/2$. For the cycle adjacency matrix $A$, the five Fourier eigenvalues of $I+tA$ are $1+2t\cos(2\pi j/5)$. Two vanish and the other three are positive, so dividing this matrix by five attains the bound. At equality each edge can serve as the middle edge of the path, forcing all five moduli to equal $t$. Let $z$ be the product of their unit phases oriented around the cycle. Only the two five-cycles in the determinant expansion depend on $z$, giving a change of $2t^5(\operatorname{Re}z-1)$ from the determinant of $I+tA$. Positivity forces $z=1$, in which case rephasing the vertices recovers the displayed witness.

How much edge coherence must survive if each chord harmonic is merely small? Let $L(\eta)$ be the minimum, over feasible matrices $G$ of rank at most three with chord moduli at most $\eta$, of the largest edge modulus. For $0<\eta\le1/20$,

$$
\frac{\sqrt{5-2\eta-3\eta^2}-1-\eta}{2}<L(\eta)\le t-t^2\eta .
$$

Delete one vertex and order the remaining four along the path. In a nonzero kernel vector of this singular principal block, let $u$ be the largest component modulus at the two ends and $v$ the largest at the two inner vertices. If $M$ is the largest edge modulus, the row equations give $(1-\eta)u\le(M+\eta)v$ and $(1-M)v\le(M+\eta)u$. For $M<1$ both maxima are positive. Multiplication gives $(1-\eta)(1-M)\le(M+\eta)^2$, whose positive root gives the displayed lower bound. For $M=1$ the bound already holds strictly.

Equality would force equality in the triangle inequality in each maximizing row of every deleted block. All weight caps are positive, so every neighbor of such a row attains its component maximum, forcing equality in every row. Rephasing by the kernel vector then makes every off-diagonal entry of the block negative real with saturated modulus. Each triangle belongs to such a block, so its oriented product is negative real. Rephase the four entries incident to one vertex to be negative real. The triangle products now force every remaining entry off the diagonal to be negative real. The constant vector would have eigenvalue $1-2(M+\eta)<0$ (the lower-bound equality gives $M+\eta>1/2$), contradicting positivity. Compactness of the nonempty feasible set makes the lower bound strict at the minimum.

Let $B$ be the chord adjacency matrix and put $m=t-t^2\eta$. The eigenvalues of $I+mA-\eta B$ on the constant mode and the frequency pairs $\pm1,\pm2$ are respectively $1+2m-2\eta>0$, $1+tm+\eta/t>0$ and $1-m/t-t\eta=0$. This realizes edge modulus $m$ at rank three. In the probability readout, a chord harmonic cap of $\eta/5$ thus gives a minimum largest edge harmonic modulus of $L(\eta)/5$. Whether a general complex Gram matrix can improve on the circulant witness at positive leakage remains open.

How far must the two zero modes of the circulant move to reduce the largest edge modulus? Fix $h=\eta=1/20$ and suppose a feasible $G$ has edge cap $M=m-\delta$ with $\delta>0$. Put $F=5+10(M^2+h^2)$. Summing squared entries gives $\operatorname{tr}(G^2)\le F<25/2$ since $M<t<5/8$. A matrix of rank at most two and trace five would have $\operatorname{tr}(G^2)\ge25/2$, so the kernel is exactly two-dimensional. For any diagonal unitary $D$ of vertex phases, set $H=D^*GD$. Let $P$ project onto the pentagon Fourier modes $\pm2$, and let $\theta$ be the larger principal angle between that plane and $\ker H$.

The entries of $P$ are $2\cos(4\pi(i-j)/5)/5$, giving $2/5,-1/(5t),t/5$ on the diagonal, edges and chords, respectively. Counting both orientations of the five edges and five chords gives $\operatorname{tr}(PH)\ge2(1-M/t-th)=2\delta/t$. Equality would force every edge to equal $M$ and every chord to equal $-h$. The resulting circulant has eigenvalues $1+2M-2h$, $1+tM+h/t$ and $\delta/t$ on the three Fourier mode groups above. All are positive, contradicting rank three.

Write $a=\sin^2\theta\ge b$ for the two squared principal sines. Let $R$ project onto the range of $H$ and let $W$ be the restriction of $RPR$ to that range. On the Fourier plane, $PRP$ has eigenvalues $a,b$ because the complementary compression $P(I-R)P$ has the squared principal cosines as eigenvalues there. Thus $W$ has spectrum $(a,b,0)$. Put $c=\sqrt{6F-50}$, where trace five and rank three give $F\ge25/3$. Then

$$
\frac{2\delta}{t}<\operatorname{tr}(PH)\le
\frac{5(a+b)+c\sqrt{a^2-ab+b^2}}{3}.
$$

For the upper bound, subtract the mean eigenvalue from each of $H$ and $W$ on the three-dimensional range. Their squared Hilbert–Schmidt norms are at most $F-25/3$ for the first and exactly $2(a^2-ab+b^2)/3$ for the second. Cauchy–Schwarz gives the displayed bound. Under the trace and squared-trace constraints alone this upper bound is attained. Put $Z=W-(a+b)I/3$. For $Z\ne0$, take $H=5I/3+\sqrt{F-25/3}\,Z/\|Z\|_{\mathrm{HS}}$ on the range. This operator is positive definite because a nonpositive eigenvalue in dimension three and trace five would force the other two eigenvalues to have squared sum at least $25/2>F$. For $Z=0$ the overlap vanishes identically.

For fixed $a$, the right side is largest at $b=a$ since $a^2-ab+b^2\le a^2$, giving $a>6\delta/[t(10+c)]$. If the kernel shares a line with the Fourier plane, then $b=0$ and $a>6\delta/[t(5+c)]$. For example, $\delta=1/1000$ corresponds to a decrease of $1/5000$ in the largest edge harmonic. Using $t<15451/25000$ gives $M<299/500$ and $c<127/100$. Hence $a>43/50000$ at every vertex rephasing, and $a>3/2000$ if a direction is shared. The existence of an improving preparation and the optimal angle bound under all edge and chord caps remain open.

## D.2 Bounds from Subsets (Hand Derivation) {#sec-ou-appd-subsets}

A subset with more collisions can tighten the bound. For nonempty $T\subseteq S$, let $m(T)$ count its distinct nonzero directed differences. Take an extreme point of the feasible set of rank $r$. Its range intersects the coordinate space on $T$ in dimension at least $r-(k-|T|)$. A nonzero invisible Hermitian perturbation on the intersection would violate extremality. Thus the same extreme point satisfies

$$
r\le\min_{\varnothing\ne T\subseteq S}\left(k-|T|+\left\lfloor\sqrt{|T|+m(T)}\right\rfloor\right).
$$

For $S=\{0,1,3,6,9\}$ modulo $12$, the subset $T=\{0,3,6,9\}$ lowers the bound from four to three. There are readouts with a unique shared state of rank three. [Subset bound and explicit witness](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7233048570)

**Odd clock schedules on a finite pole catalog (MODEL).** Moving from coordinate support to the spectral support of a port, prescribing a catalog of allowed poles also changes the minimum memory. Fix a known real visible entry $A$ in the finite-dimensional self-adjoint single-port operator $K=\left(\begin{smallmatrix}A&B^*\\ B&H\end{smallmatrix}\right)$, with $\|K\|_{\rm op}<1$. The active hidden poles lie in a strictly increasing finite catalog $t_1,\ldots,t_n\in(-1,1)$ with nonnegative residues $r_i$. Read $S(z)=B^*(zI-H)^{-1}B$ at all $d=2m+1\ge5$ solutions of $z^d=1$. One choice of catalog coordinate comes from the [shared arithmetic clock in Chapter 12](ch12-shared-arithmetic-clock.md#def-ou-ch12-shared-clock). Fix $A_*>0$ and distinct positive zero ordinates $\gamma_i$ and set $t_i=1-2A_*^2/(\gamma_i^2+A_*^2)$. The frozen classical RH theorem supplies the real part $1/2$ of the selected zeros. This port model uses the affine spectral coordinate $t=1-2y$ of Chapter 12 and specifies its own root-of-unity observations and free nonnegative residues. [@thm-ou-ch03-imported-rh]

**Endpoint tests (ARGUED).** Put $w_i=r_i/(1-t_i^d)$. Multiplying $z-t_i$ by $\sum_{j=0}^{d-1}z^{d-1-j}t_i^j$ gives $1-t_i^d$ at $z^d=1$. Thus the inverse discrete Fourier transform fixes $M_j=d^{-1}\sum_{z^d=1}z^{j+1}S(z)=\sum_i w_i t_i^j$ for $0\le j<d$. All moments must be real. There is no solution for $M_0<0$, or for $M_0=0$ with a nonzero higher moment. The all-zero data admit a zero-state realization exactly when $|A|<1$. For $M_0>0$, first seek a nonnegative moment representation. Eliminating the positive definite hidden blocks of $I-K$ and $I+K$ gives two strict conditions

$$
R=1-A-\sum_{j=0}^{d-1}M_j>0,\qquad
1+A-F(w)>0,\qquad
F(w)=\sum_i w_i f(t_i),\quad f(t)=\frac{1-t^d}{1+t}.
$$

Each positive weight needs one hidden direction with eigenvalue $t_i$ and coupling $\sqrt{(1-t_i^d)w_i}$. Any remaining directions at that pole are inactive in the single-port response. The minimum memory is the smallest number of positive entries in a weight vector that passes both endpoint tests.

For $n<d$ the Vandermonde columns are independent. Test the sole possible weight vector and both endpoint inequalities. For $n\ge d$, write $v_i=(t_i,\ldots,t_i^{d-1})$ and $p=(M_1,\ldots,M_{d-1})/M_0$. First check $p\in\operatorname{conv}\{v_i\}$. To minimize $F(w)$, choose a simplex containing $p$ whose candidate nodes are $t_n$ and $m$ disjoint pairs of adjacent catalog entries. Solve the moment equations at these $d$ nodes. Coefficients on simplex boundaries may vanish, and only positive entries count toward the support. The interpolation step follows the five-node quadrature in Chapter 11 of *OMEGA Mathematics*. Here the spectral weights are nonnegative, and the endpoint cost imposes an additional constraint. [Five-node quadrature](https://github.com/the-omega-institute/trureturing-books/blob/003983004d71aa981e26737dd6e1f12ee52d0e06/books/omega-math/en/ch11-pi-free-haar-integration.md#ex-ch11-rational-five-node-completion)

For ordered candidates $a_1,\ldots,a_d$, let $g$ interpolate $f$ in degree at most $d-1$. The polynomial $(1+t)(f-g)$ vanishes at the candidates and takes the value $2$ at $-1$. It follows that

$$
f(t)-g(t)=-\frac{2\prod_{j=1}^d(t-a_j)}{(1+t)\prod_{j=1}^d(1+a_j)}.
$$

The product is positive precisely in $(a_1,a_2),\ldots,(a_{d-2},a_{d-1}),(a_d,\infty)$. Hence $g\le f$ on the catalog exactly when these open intervals contain no catalog entries. These interpolation planes support the lifted points $(v_i,f(t_i))$ from below. For $n>d$, the remainder is nonzero at every extra node, so any $d+1$ lifted points are affinely independent. Above each interior point of the projection, the lowest point of the convex hull meets a lower facet, since otherwise it could move down. The finitely many closed projected simplices therefore also cover the boundary. For $n=d$, the single simplex already covers the projection. The nonnegative weights in a simplex containing $p$ attain the least cost $F$. Strict feasibility further requires that minimum to be below $1+A$. Once both endpoint tests pass, enumerate supports of at most $d$ nodes by size and test all moments, positivity of each weight, and the endpoints to find the minimum memory. The weight vector that minimizes the cost is unique because the supporting plane has strict slack at every other node and the Vandermonde equations fix the weights on its nodes.

If poles may move within $(-1,1)$, use $u=[(I+H)(I-H^d)]^{-1/2}B$ in any strict realization. Compress $H$ to the span of $u,Hu,\ldots,H^mu$ and call the compression $T$. This preserves moment inner products through order $2m$ and the form $\langle H^mu,H H^mu\rangle$. With coupling $[(I+T)(I-T^d)]^{1/2}u$, all original samples and the reading at $-1$ are combinations of moments through degree $d$, so both endpoint margins are preserved. The compression dimension is the Gram rank of these columns. It equals the rank of $G=(M_{i+j})_{i,j=0}^m$ because the two moment weights are positive on the same support and differ by the factor $1+t$. Each active pole contributes at most one rank-one term, so the free-pole minimum is exactly $\operatorname{rank}G$.

**Exact five-clock calculation (CERT).** <span id="ou-five-root-catalog-rank"></span> Take the synthetic rational catalog $(-5,-3,-1,1,3,5)/8$ and initial weights $w_0=(1,0,1,0,1,1)/256$. The five moments are $(1/64,1/1024,15/4096,13/65536,333/262144)$. Fifth finite differences give the complete family $w=w_0+u(-1,5,-10,10,-5,1)$ because the Vandermonde rank is five. Nonnegativity is equivalent to $0\le u\le1/2560$. There are four positive entries at the left endpoint, five at the right endpoint, and six in the interior. Substitution gives endpoint costs $F_4=16428413/787218432$ and $F_5=34904149/1686896640$, with slope $-4096/9009$ in $u$. The positive endpoint requires $A<1-S(1)=256447/262144$. There is no strict realization for $A\le F_5-1$ or $A\ge256447/262144$. For $F_5-1<A\le F_4-1$ the minimum is five states, and above that range it is four until the positive endpoint bound is reached. At $A=-1+(F_4+F_5)/2$ the four- and five-state left margins are $\mp4/45045$, and their common right margin is $2889319247/1476034560$. The $3$-by-$3$ matrix $G$ has determinant $199/8589934592$, so the free-pole minimum at this $A$ is exactly three. On the same catalog, take $A=0$ and $256w=(1,2,4,8,0,16)$ instead. The five moments are $(31/256,73/2048,455/16384,1825/131072,10799/1048576)$. Enumeration of positive supports of up to five nodes yields exactly two, both of size five. The best left margin is $3845500697/4293918720$, and the right margin is $829705/1048576$. The order-three Hankel matrix has determinant $9063/2147483648>0$. The catalog-constrained and free-pole minima are again exactly five and three states, respectively.

For a fixed catalog with each complex clock reading satisfying $|\widehat S(z)-S(z)|\le\epsilon$, inverse Fourier transformation gives error at most $\epsilon$ in each moment. In the other direction the maximum norm can grow by a factor of at most $d$. For $n>d$, let $c_I$ denote the interpolation coefficients of a lower facet. On the attainable moment cone $F_{\min}(M)=\max_I c_I\cdot M$, so the error in the best left endpoint margin is at most $\epsilon\max_I\|c_I\|_1$. The right margin has error at most $\epsilon$ directly. On a fixed candidate support, the sum of absolute coefficients of the corresponding Lagrange polynomial controls the error in each weight. For $n\le d$ the left endpoint cost follows directly from the Lagrange linear formula for the sole weight vector. Exact rank can still jump at zero weights or zero margins.

### D.2.1 Four-Dimensional Fourier Readouts and Minimum Rank {#sec-ou-appd-four-site-readouts}

**The four-dimensional Fourier pair (hand derivation).** For a shared state in four dimensions, use $F_4=(i^{jk}/2)_{j,k=0}^3$, with $p=\operatorname{diag}(\rho)$ and $q=\operatorname{diag}(F_4^*\rho F_4)$. For $u=(2,-1,2,-1)^T$ and $v=(4,i,-4,-i)^T$, the state $\rho=(uu^*+vv^*)/44$ gives
$$
p=(10,1,10,1)/22,\qquad q=(1,25,9,9)/44.
$$
This pair has a unique shared state, of rank two. For fixed $p$ in four dimensions, mixed states can therefore give a strictly larger set of second readouts than the convex hull of the pure-state readouts with that same $p$.

Let $A$ be the Hermitian circulant with first row $(0,5+2i,2,5-2i)$. Then $F_4^*AF_4=\operatorname{diag}(c)$ for $c=(12,-6,-8,2)$. Put $S=\operatorname{diag}(3,18,3,18)+A$. Its blocks on the positive and negative eigenspaces of the two-step shift are
$$
\begin{pmatrix}5&10\\10&20\end{pmatrix},\qquad
\begin{pmatrix}1&4i\\-4i&16\end{pmatrix}.
$$
Both blocks are positive semidefinite of rank one, and $u,v$ span the kernel. Every state $X$ realizing $p,q$ satisfies $\operatorname{tr}(SX)=3(p_0+p_2)+18(p_1+p_3)+c\cdot q=0$, so $X=UHU^*$ with $U=[u\ v]$. Equal diagonal entries at positions $0,2$ and $1,3$ force the real and imaginary parts of the off-diagonal entry of $H$ to vanish, respectively. The two remaining diagonal equations give $H=I_2/44$. If a convex combination of pure states with first readout $p$ gave $q$, each state with positive weight would attain zero for the nonnegative functional $\operatorname{tr}(SX)$. The only state in the kernel with that $p$ has rank two. [Exact four-dimensional counterexample](https://github.com/the-omega-institute/trureturing-books/issues/1657#issuecomment-7232238573)

**Which first readouts give a gap?** Let $E=(p_0+p_2)/2$, $O=(p_1+p_3)/2$, $\delta_e=(p_0-p_2)/2$, and $\delta_o=(p_1-p_3)/2$. For the four-dimensional Fourier pair and fixed $p$, the mixed-state readouts extend strictly beyond the convex hull of pure-state readouts with that same $p$ exactly when
$$
EO>0,\qquad E\ne O,\qquad
\left(\frac{\delta_e}{E}\right)^2+\left(\frac{\delta_o}{O}\right)^2<1.
$$
A zero entry restricts the state to a support of size at most three. The phase Gram maximum theorem in [Section 8.1](ch08-flavor-hierarchy-and-ckm.md#sec-ch08-cyclic-obstruction) then supplies a pure maximizer for every linear functional of the second readout.

For fully supported $p$, a linear functional separating the two readout sets corresponds to a Hermitian circulant objective. The diagonal matrix with entries $p$ is strictly feasible. The dual slack $S$ adjusts only the diagonal, and optimal states are supported on $\ker S$. Slacks of ranks zero and three always permit a pure optimum. For rank one, the kernel condition gives a closed sum of vectors with lengths determined by $p$ and $S$. The same lengths form a closed planar polygon, giving the desired phases. For rank two, if diagonal unitary conjugation makes the slack real, take the real part of an optimal state. Its at most two real outer-product factors give the real and imaginary parts of a single vector with the same first readout.

The even principal block and its Schur complement reduce the remaining rank-two slacks to the two eigenspaces of the two-step shift. The kernel has basis $(1,r,1,r)^T$, $(1,is,-1,-is)^T$ for nonzero real $r,s$. The opposite entries of the slack being equal forces $r^2,s^2$ to lie on the same side of $1$ or both equal $1$. When the squares coincide, every feasible first readout in the kernel admits a rank-one representative there. For distinct squares, $p$ determines the Hermitian coefficient matrix $\begin{pmatrix}a&z\\\bar z&b\end{pmatrix}$ in the kernel basis uniquely. A gap requires this matrix to be positive definite. Then $E=a+b$ and $O=r^2a+s^2b$ give $E\ne O$, and $E^2\ge4ab$, $O^2\ge4r^2s^2ab$, and $|z|^2<ab$ give the strict ellipse inequality. Conversely, inside this region take $a=b=E/2$ and choose distinct squares sufficiently close to $O/E$ with that mean. The diagonal equations give a positive definite coefficient matrix, and two rank-one blocks assemble into a slack with circulant off-diagonals. Its kernel contains exactly one optimal state at this $p$, of rank two. [Full derivation of the criterion](https://github.com/the-omega-institute/trureturing-books/issues/1663)

**Minimum rank for prescribed readouts (hand derivation).** Write the state as $XX^*$ with rows $x_0,\ldots,x_3$ in $X$. Set $A=x_0+x_2$, $B=x_0-x_2$, $C=x_1+x_3$, and $D=x_1-x_3$. The four Fourier vectors are $(A+C,B-iD,A-C,B+iD)/2$. Write $a,b,c,d$ for the squared norms of $A,B,C,D$. For given $p,q$, search over $a$ alone, with $b=2(p_0+p_2)-a$, $c=2(q_0+q_2)-a$, and $d=2(p_1+p_3)-c$. All four numbers must be nonnegative. Write

$$
g=(p_0-p_2,\ q_1-q_3,\ p_1-p_3,\ q_0-q_2),\qquad m=(ab,bd,dc,ca).
$$

The $g_j$ are real overlaps along the cycle $A,B,D,C,A$, with an extra factor $i$ on the second edge. Every realization satisfies $g_j^2\le m_j$. If a norm vanishes, removing that vertex and its incident edges leaves paths on which phases can be assigned one edge at a time. The inequalities then suffice for a pure state.

If $abcd>0$, the phase differences for a pure state cancel around the cycle, leaving the second edge's factor $i$. Thus a pure state exists exactly when some choice $\epsilon_j\in\{-1,1\}$ satisfies

$$
\prod_{j=1}^4\bigl(g_j+i\epsilon_j\sqrt{m_j-g_j^2}\bigr)=i\,abcd.
$$

Divide each factor by $\sqrt{m_j}$ and multiply the second by $-i$ to recover the successive phase ratios. Invert the sums and differences to obtain the $x_j$.

When $abcd>0$, denote $g_j/\sqrt{m_j}$ in order by $r,w,t,s$. Regard the complex vectors as real vectors. Along $B,A,C$, the two known normalized inner products put the normalized $B,C$ inner product in the interval with center $rs$ and half-width $\sqrt{(1-r^2)(1-s^2)}$. Along the other path, the normalized $B,-iD$ inner product is $w$, so the normalized $B,D$ inner product can range over $[-T,T]$, where $T=\sqrt{1-w^2}$. Combining this with the known $C,D$ inner product $t$ gives the $B,C$ interval $[-M,M]$, with $M=1$ if $|t|\le T$ and $M=T|t|+|w|\sqrt{1-t^2}$ otherwise. The endpoint is the maximum of $ht+\sqrt{(1-h^2)(1-t^2)}$ over $|h|\le T$. If the intervals intersect, one can place $B,D$ in real dimension four, then place $C$ and $A$ in that space. This gives a witness in complex dimension two. The minimum rank is one if some $a$ passes the pure-state test, using the edge inequalities for a zero norm and the phase product for positive norms. Every other feasible pair has minimum rank two. If no $a$ passes a feasibility test, the pair is infeasible. [Interval endpoints and reconstruction](https://github.com/the-omega-institute/trureturing-books/issues/1667)

### D.2.2 Rank Bound When the Constraint Count Is a Square {#sec-ou-appd-square-constraint-rank}

Let the coordinate support have $k$ sites and $m$ distinct nonzero directed differences. If $k+m=r^2$ and $r<k$, every feasible readout admits a realization of rank at most $r-1$. The bound in Chapter 8 gives a realization of rank at most $r$. If its rank is $r$, choose an $(r+1)$-dimensional space $V$ containing its image and a coordinate vector $e_j$ with positive population. The set $\mathcal F$ of realizations supported in $V$ is compact because the populations fix the trace.

Suppose $\mathcal F$ contains no matrix of rank below $r$. The unit vectors $w\in V$ that lie in the kernel of some matrix in $\mathcal F$ form a nonempty closed set. Each such $w$ comes from a rank-$r$ matrix supported on $V\cap w^\perp$. Any nonzero Hermitian perturbation on this $r$-dimensional space that preserves the measurements would reach a lower rank at the positive semidefinite boundary. The measurement map on this space is therefore injective. Its domain has $r^2$ real dimensions, matching the number of measurements, so it is invertible. For nearby $w$, choose orthonormal bases of $V\cap w^\perp$ continuously. The maps stay invertible, and their solutions for the same readouts vary continuously and stay positive definite on their supports. The set of kernel directions is therefore open. The unit sphere of $V$ is connected, yet the set excludes $e_j$ because its population is positive. This gives the contradiction.

Suppose $s$ sites within a $k$-site support have distinct nonzero directed differences. One can force rank at least $s$ while assigning positive weight to every site. Give the $s$ sites weight $1$, all others weight $\epsilon\in(0,1]$, and require a uniform Fourier readout. The diagonal matrix gives a realization. Every off-diagonal entry in the $s$-site block is its lag's sole contribution from inside the block. The remaining entries at that lag must cancel it. There are at most $k-1$ of them, each with at least one endpoint of weight $\epsilon$, so Cauchy–Schwarz bounds the modulus of the entry by $(k-1)\sqrt\epsilon$. At $\epsilon=[1+(s-1)(k-1)]^{-2}$, the block has positive diagonal and is strictly diagonally dominant, hence positive definite.

The lower rank bound also holds for some nonuniform readouts. With the same unnormalized weights, if the nonzero lag coefficients have modulus at most $\eta$, each off-diagonal bound in the block increases by $\eta$. The rank stays at least $s$ whenever $(s-1)((k-1)\sqrt\epsilon+\eta)<1$. For $k\ge2$, any conjugate-compatible set of coefficients at lags present in the support is feasible when their moduli are below $\epsilon/(k-1)$. Choose one coordinate pair per pair of opposite lags and assign the coefficient and its conjugate to the two corresponding entries. At a self-inverse lag assign half its real coefficient to each direction. Every off-diagonal absolute row sum is below $\epsilon$, so the constructed matrix is positive definite.

Six consecutive coordinates give at most ten nonzero directed differences. When $m<10$, the bound in Chapter 8 gives rank at most three. When $m=10$, the square case above gives the same bound. For any $d\ge7$, take weights $(1,1,\epsilon,1,\epsilon,\epsilon)$ with $\epsilon=1/49$ and use the block on $\{0,1,3\}$. At each lag $\ell=1,2,3$, the ordinary difference $\ell$ and the wrapped difference $\ell-d$ together contribute at most three pairs with one weight $\epsilon$ and one pair with two such weights, besides the sole pair in the block. Each off-diagonal modulus in the block is at most $3\sqrt\epsilon+\epsilon$, so the row sums are at most $6\sqrt\epsilon+2\epsilon=44/49$. The uniform Fourier readout therefore forces minimum rank three.

When the Fourier probabilities satisfy $q_\ell=q_{-\ell}$, average a realization with its complex conjugate to work first with a real symmetric matrix. The populations and real lag coefficients give at most $k+\lfloor d/2\rfloor$ constraints. The real symmetric perturbations on a support of rank $r$ have $r(r+1)/2$ free entries. If that number exceeds the constraint count, a perturbation preserving the readouts lowers rank. The kernel-direction argument also applies at equality when $r<k$. In the real $(r+1)$-dimensional space containing the image and a coordinate vector with positive population, the restricted maps again have equal domain and target dimensions. The set of kernel directions is open and closed on a connected sphere, yet it excludes that coordinate vector.

If the remaining real matrix has rank $r$, write it as $YY^{\mathsf T}$ with $r$ independent real columns. For a Hermitian perturbation $iYKY^{\mathsf T}$, a real skew-symmetric $K$ has $r(r-1)/2$ free entries. It preserves the populations and real lag coefficients. Only the imaginary parts of at most $\lfloor(d-1)/2\rfloor$ lag coefficients constrain it, because a self-inverse lag has no imaginary part. A nonzero perturbation lowers rank once more when the number of free entries exceeds this count.

In $d=6$, at most nine real constraints give rank at most three in the real step. At rank three, the three skew-symmetric entries face only two conditions from lags one and two, so the rank drops to at most two. Exchanging the two bases changes the inverse Fourier transform to a Fourier transform with reflected indices, so the six-dimensional rank-two bound also applies when the coordinate probabilities have reflection symmetry.

Even a uniform readout can require rank two in dimension six. Take weights $(1,1,\epsilon,\epsilon,\epsilon,\epsilon)$ with $\epsilon=1/16$. Besides $M_{01}$, lag one contains two pairs with one weight $\epsilon$ and three pairs with two such weights. Uniformity therefore implies $|M_{01}|\le2\sqrt\epsilon+3\epsilon=11/16$. The two diagonal entries are both $1$, so this principal block is positive definite and every realization has rank at least two. Put $z=(-1+i\sqrt{63})/8$. Assign amplitudes $(1,z/4,z/4)$ on the even sites along one direction and on the odd sites along an orthogonal direction. Each group's contribution at lag two is $(z+\bar z)/4+1/16=0$, and all odd lags have zero contribution.

**Symmetric readouts on arbitrary coordinate supports (hand derivation).** Let $L$ be the space of real skew-symmetric matrices satisfying the imaginary lag constraints above. A nonzero $K\in L$ has skew-symmetric blocks on mutually orthogonal two-planes, with one positive rotation frequency per block. Let $\|K\|$ be its operator norm, the largest frequency. The matrix $Y(I+iK/\|K\|)Y^{\mathsf T}$ is positive semidefinite and preserves both readouts. Each plane attaining the largest frequency contributes one zero eigenvalue to the middle factor. Two such planes lower the rank by at least two.

Assume $\dim L\ge r\ge4$ and put $n=\dim L-1$. If every nonzero $K$ has just one plane of largest frequency, it varies continuously as the isolated top eigenspace of $-K^2$. The planes form a real bundle $E$ of rank two over $\mathbb{RP}^n$. The unit representatives $K$ and $-K$ give opposite orientations, so the orientation double cover is $S^n\to\mathbb{RP}^n$ and the first Stiefel–Whitney class is the generator $a$.

The pullback of $E$ to $S^n$ admits a global oriented orthonormal frame. An oriented plane bundle over the sphere is described by a gluing map $S^{n-1}\to SO(2)$ between the hemispheres. Since $n\ge3$, this map to the circle $SO(2)$ is homotopic to a constant. In this frame the deck transformation from $x$ to $-x$ acts by a reflection $A(x)$. Applying the transformation twice is the identity, so $A(-x)=A(x)^{-1}=A(x)$. Its two eigenlines therefore descend to line subbundles of $E$. Their first Stiefel–Whitney classes belong to $\{0,a\}$ and sum to $a$, so their product vanishes. Hence $w(E)=1+a$. The trivial sum $E\oplus E^\perp$ gives $w(E^\perp)=(1+a)^{-1}$, and in degree $r-1\le n$ this means $w_{r-1}(E^\perp)=a^{r-1}\ne0$. This contradicts the complementary rank $r-2$, so some perturbation lowers the rank by at least two. [Vector bundles and Stiefel–Whitney classes](https://pi.math.cornell.edu/~hatcher/VBKT/VBpage.html)

For $7\le d\le12$, at most $18$ real constraints give real rank at most five. At rank five, $\dim L\ge10-5=5$ gives a drop to rank three. At rank four, $\dim L\ge6-5=1$ allows a single drop. For $13\le d\le19$, there are at most $28$ real constraints. Only full support at $d=19$ can reach $28=7\cdot8/2$, where the real equality argument still gives rank at most six. At rank six, $\dim L\ge15-9=6$ gives a drop to rank four. At rank five, $\dim L\ge10-9=1$ allows a single drop.

For $20\le d\le24$, there are at most $36$ real constraints. Only full support at $d=24$ can reach $36=8\cdot9/2$, where the real equality argument still gives rank at most seven. At rank seven, $\dim L\ge21-11=10$ gives a drop to rank five. At rank six, $\dim L\ge15-11=4$ allows a single drop. At $d=20$ with $k\le18$, there are at most $28$ real constraints, with equality only at $k=18$. The real rank is then at most six and the nine imaginary constraints again allow rank four. Exchanging the two bases gives these same bounds when the coordinate probabilities have reflection symmetry.

**Rank bounds with zero Fourier probabilities (hand derivation).** Suppose the reflection-symmetric $q$ is positive on $s$ reflection orbits, of which $b$ contain two frequencies. Zeros confine the state's range to the complexification of the real space $W$ of vectors vanishing on the zero coordinates and zero Fourier frequencies. There are at most $k+s-1$ real constraints on symmetric matrices supported in $W$, since both readouts sum to the same trace. The skew perturbations have at most $b$ constraints, one for the difference within each occupied pair. At frequencies fixed by reflection the perturbation's readout vanishes automatically.

If $d\le22$, $k+s\le29$, and $b\le9$, rank four suffices. With fewer than $28$ real constraints, one can first take real rank at most six. If the count reaches $28$, then $k+s=29$ and the real dimension of $W$ is at least $k+2s-2-d\ge s+5>7$, since there are at most two fixed frequencies. Apply the real equality argument inside $W$, using the projection of a coordinate vector with positive population in place of the coordinate vector itself. This again gives real rank at most six. At rank six the skew space has dimension at least $15-9=6$, giving a drop of two. At rank five it has dimension at least $10-9=1$, giving a drop of one. Thus in dimension twenty, rank four suffices even with full coordinate support when $q$ is positive on at most nine reflection orbits.

**When both readouts have reflection symmetry (hand derivation).** If $p_j=p_{-j}$ and $q_\ell=q_{-\ell}$, average a state under conjugation and index reflection to obtain real symmetric blocks on the even and odd reflection subspaces of $W$. Let $u$ count the occupied reflection orbits of $p$. There are at most $u+s-1$ real constraints, so a real extreme point has even and odd block ranks $r_+,r_-$ satisfying

$$
\frac{r_+(r_++1)}{2}+\frac{r_-(r_-+1)}{2}\le u+s-1.
$$

Concatenate the real Gram factors of the two blocks into $D$ and perturb to $D(I+iK)D^{\mathsf T}$ with real skew-symmetric $K$. Real even vectors have real Fourier coefficients, and real odd vectors have purely imaginary coefficients. Thus the within-block parts of $K$ preserve both readouts. Two-dimensional rotations of equal frequency reduce each block to half its original rank rounded up. For $d\le22$, we have $u+s-1\le23$. The only rank pairs whose rounded halves sum to more than four are $(3,5)$ and $(5,3)$.

In those cases put the five-column factor first. The $5\times3$ cross block $B$ of $K$ faces at most ten real constraints, one for each pair of opposite nonfixed Fourier indices. The coordinate populations are preserved automatically, so admissible $B$ form a real space of dimension at least five. Choose a five-dimensional subspace. If the smallest singular value were simple throughout its projective space $\mathbb{RP}^4$, its right singular line $\ell$ would form a line bundle. Write $\gamma$ for the tautological line and $x=w_1(\gamma)$. Each matrix is injective on $\ell^\perp$ and changes sign when the representative changes sign, giving a bundle injection $\ell^\perp\to\gamma^{\oplus5}$. The rank-three quotient has total Stiefel–Whitney class $(1+x)^5w(\ell)$. Its degree-four part is $x^4\ne0$ since $\binom{5}{4}$ is odd and $\binom{5}{3}$ is even. The rank-three quotient cannot have this class, so some nonzero $B$ has its two smallest singular values equal.

Scale that $B$ to singular values $1,t,t$ with $0\le t\le1$. In singular-vector coordinates use a quarter-turn on the two directions corresponding to singular value one. With $J=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$, use the following block on the four directions corresponding to $t,t$.

$$
\begin{pmatrix}\sqrt{1-t^2}\,J&tI_2\\-tI_2&-\sqrt{1-t^2}\,J\end{pmatrix}.
$$

Use $J$ on the two remaining directions of the five-dimensional block. The resulting $K$ has the prescribed cross block and satisfies $K^2=-I_8$. This makes $I+iK$ positive semidefinite of rank four. Thus with reflection symmetry in both readouts, the rank-four bound holds on arbitrary coordinate supports for $d\le22$.

A uniform Fourier readout can force rank three in dimensions $7$ through $12$ with large weights on $\{0,1,3\}$, and rank four in dimensions $13$ through $19$ with large weights on $\{0,1,4,6\}$. In dimensions $21$, $23$, and $24$, the cores $\{0,1,4,14,16\}$, $\{0,1,3,8,14\}$, and $\{0,1,3,9,20\}$, respectively, force rank five because each core has twenty distinct nonzero directed differences. The principal-block argument permits sufficiently small positive weights on any additional sites. For seven, eight, or nine consecutive coordinates, the largest minimum rank that a uniform readout can force rises from three to four at dimension thirteen. For those three consecutive supports with $d\ge13$, $k+m$ is at most $19$, $22$, and $25$, respectively. The rank bound with the square case at $25$ keeps the largest minimum rank at four.

**Half-periodic readouts in dimensions twenty and twenty-two (hand derivation).** Let $d=2n$ with $n=10$ or $11$, and suppose $q_\ell=q_{-\ell}=q_{\ell+n}$. The half-period condition sets every odd lag coefficient to zero. Average a realization with its conjugate and retain its principal blocks on the even and odd coordinates. Each real block gives a reflection-symmetric Fourier readout on a copy of $\mathbb Z_n$. Apply the rank-three bound above to each block, keeping its own populations and Fourier coefficients. Write the resulting blocks as $UU^*$ and $VV^*$ with three columns in each factor after padding. A block of trace zero uses the zero factor.

Put $B=\operatorname{diag}(U,V)$ and couple the two factors by taking

$$
B\begin{pmatrix}I_3&C\\ C^*&I_3\end{pmatrix}B^*,
\qquad C\in\mathbb C^{3\times3}.
$$

The diagonal blocks alone determine the coordinate populations and the even lag coefficients. The odd lags give at most $n$ real homogeneous constraints on $C$. There are $n$ odd lags, opposite lags have conjugate coefficients, and a self-inverse lag contributes one real condition. Thus the real dimension of the solution space is at least $18-n\ge7$.

Every seven-dimensional real subspace of $\mathbb C^{3\times3}$ contains a nonzero $C$ with at least two largest singular values equal. If the top singular value were simple throughout the unit sphere $S^6$ of such a subspace, its top right singular lines would form a complex line bundle. Since $H^2(S^6;\mathbb Z)=0$, choose a continuous unit vector $v(C)$ in that line. The right singular lines at $C$ and $-C$ coincide, so $v(-C)=e^{i\theta(C)}v(C)$, with a continuous real phase $\theta$ by simple connectivity. Applying this relation twice gives $\theta(C)+\theta(-C)=2\pi k$ for a fixed integer $k$. Then $w(C)=e^{i\theta(C)/2}v(C)$ has antipodal sign $(-1)^k$, and its left singular vector $Cw(C)/\|C\|$ has the opposite sign. One of these unit vectors gives a continuous odd map $S^6\to S^5$, contradicting the Borsuk–Ulam theorem.

Take such a $C$ in the solution space and scale its operator norm to one. The middle matrix has eigenvalues $1\pm\sigma_j(C)$, so it is positive semidefinite with at least two zero eigenvalues. Rank at most four therefore suffices. In particular, the largest minimum rank that a uniform Fourier readout can force is four in both dimensions twenty and twenty-two, since the distinct directed differences of $\{0,1,4,6\}$ force rank four.

Rank four also suffices if $p_j=p_{j+n}$ and $q_\ell=q_{-\ell}$. Exchanging the bases makes $q$ the coordinate populations and reflects the indices of $p$, which retains its half-period as the new Fourier readout. Retain the two principal blocks of a realization in the new coordinates $j=2u+r$ for $r=0,1$. In each block the coordinate populations on $\mathbb Z_n$ are invariant under $u\mapsto-u-r$. Once the smaller rank-three bound allows a shifted reflection, the same coupling keeps the odd lag coefficients zero.

On $\mathbb Z_n$, suppose the Fourier populations are invariant under $t\mapsto a-t$. With $F_{jt}=e^{2\pi ijt/n}/\sqrt n$ and diagonal $M_a$ with entries $e^{2\pi iaj/n}$, the antiunitary $x\mapsto M_a\bar x$ preserves coordinate populations and exchanges Fourier indices $t,a-t$. Averaging a realization under that involution gives a real symmetric matrix in the coordinates $M_{a/2}\mathbb R^n$. In these coordinates the Fourier vectors in each pair are conjugate. Each orbit thus gives one constraint on the real matrix, and each pair gives one constraint on imaginary skew perturbations. The perturbations give zero readout at fixed indices.

For $n=11$ there are six reflection orbits, five of them pairs. At most seventeen real constraints give real rank at most five. At rank five, the space of allowable skew perturbations has dimension at least five and gives a drop of two. For $n=10$ there are at most six reflection orbits. The common trace leaves at most fifteen real constraints. Equality requires full coordinate support, so the real equality argument gives real rank at most four. In either dimension at rank four, at most five conditions constrain the six skew entries, giving a drop of one. Exchanging the two bases within either block gives the rank-three bound when the coordinate populations have shifted reflection symmetry.

**Proper periods in dimension twenty (hand derivation).** If the reflection-symmetric $q$ has period four, only lag coefficients at multiples of five can be nonzero. Take a real realization and retain its five principal blocks on the residue classes modulo five. Each block has at most six real constraints on $\mathbb Z_4$. Full support allows the equality argument, while smaller support gives at most five constraints. Thus each block has a real realization of rank at most two. Write it as $Y_aY_a^{\mathsf T}$, padding each factor to two columns. Replace the blocks by $Y_a(I_2+it_aJ)Y_a^{\mathsf T}$ with $|t_a|\le1$, where $J$ is a real quarter-turn. The real parts stay fixed, and only lag one within each block has an independent imaginary part. The total readout therefore imposes one homogeneous linear equation on the five $t_a$. The intersection with the cube contains the origin. A vertex has at most one coordinate in $(-1,1)$, since two interior coordinates allow a two-sided perturbation. The resulting block ranks are bounded, in some order, by $2,1,1,1,1$.

Collect the five factors in a block-diagonal matrix $B$ and use a realization $BHB^*$ with $H$ positive semidefinite and identity diagonal blocks. These blocks impose eight real constraints, and zero lag coefficients outside the multiples of five impose at most sixteen more. The choice $H=I$ is feasible and the fixed trace makes this slice compact. An extreme point of rank $r$ satisfies $r^2\le24$, so rank four suffices. The other proper periods $1,2,5,10$ all divide ten and are covered by the half-period argument. Give each of $\{0,1,4,6\}$ population $1/4$ and use $\rho_{1,6}=\rho_{6,1}=c$ as the sole nonzero off-diagonal pair, with $0<|c|<1/4$. The Fourier probabilities are $q_\ell=(1+2c\cos(\pi\ell/2))/20$ with least period four. The directed differences are distinct, so the readouts uniquely determine this rank-four realization.

**Half-periodic readouts in dimensions twenty-four, twenty-six, and twenty-eight (hand derivation).** Let $d=2n$ with $n=12,13,14$ and again suppose $q_\ell=q_{-\ell}=q_{\ell+n}$. Retain the even and odd principal blocks of a real realization. The smaller blocks have at most $18,19,21$ real constraints, respectively. The last count equals $6\cdot7/2$ and requires full support, so the equality argument gives real rank at most five in both blocks. Pad their real factors $Y_1,Y_2$ to five columns.

Use $Y_j(I_5+iK_j)Y_j^{\mathsf T}$ in the two blocks, with real skew-symmetric $K_j$ of operator norm at most one. This preserves all populations. Only the sum of the two Fourier readouts needs to stay fixed. Each pair of reflected frequencies gives at most one homogeneous equation, for a total of at most $h=\lfloor(n-1)/2\rfloor\le6$. If a Fourier row in a block is $u+iv$, that block contributes a term $2uK_jv^{\mathsf T}$. Each block has ten skew parameters and can satisfy the equations on its own along a nonzero direction, which can be scaled to norm one. This gives a unit rotation plane in each block. A second plane in either block would give the required ranks three and four.

Suppose no feasible perturbation has a third unit rotation plane. After prescribing one oriented unit rotation plane $P_j$ in each block, the remaining skew operators act on their three-dimensional orthogonal complements and have three free parameters each. For a feasible pair of planes, both remaining norms are strictly below one. The map from the six remaining parameters to the $h$ equations must be injective, since a kernel direction could be followed until a norm reaches one. Thus $h=6$ and the map is invertible. The unique solution varies continuously near each feasible pair and stays strictly contractive. The feasible pairs therefore form an open subset of the product of the two oriented Grassmannians. It is closed by compactness of the skew contractions. The product is connected, so every pair would be feasible. Choose a nonzero equation and, in each block where its term is nonzero, prescribe $P_j=\operatorname{span}(u,v)$ oriented so that the term is positive. The remaining skew operator on the orthogonal complement cannot change that term. The sum is positive, contradicting the equation.

Pad and order the resulting factors to four and three columns. The cross block is now $C\in\mathbb C^{4\times3}$. Vanishing odd lags still impose at most $n$ real constraints, leaving dimension at least $24-n\ge10$. The singular-vector phase argument above applies on the sphere $S^8$ of any nine-dimensional real subspace. Simplicity of the largest singular value would give a continuous odd map to $S^5$ or $S^7$. Thus one can scale a nonzero allowed $C$ so that its two largest singular values equal one. The seven-dimensional middle matrix is then positive semidefinite with rank at most five.

In each of these three dimensions, take support $\{0,1,4,9,11\}$ with population $1/5$ at each site and sole nonzero off-diagonal pair $\rho_{9,11}=\rho_{11,9}=c$, where $0<|c|<1/5$. The Fourier probabilities are $q_\ell=(1+2c\cos(4\pi\ell/d))/d$ with least period $d/2$. The ten positive differences are distinct and at most eleven. All twenty directed differences are therefore distinct, so the readouts uniquely determine this rank-five realization.

**A rank-five witness in dimension twenty-two (hand derivation).** On $S=\{0,1,2,6,9,11\}$ take populations $(1,1,1,1,1,4)/9$ in that order. Let the first five rows of $Y$ be the five orthonormal coordinate vectors and let the sixth row be $-2$ times the first. The state $YY^{\mathsf T}/9$ has just one nonzero off-diagonal pair, joining $0$ to $11$ and giving the lag-eleven coefficient $-4/9$. Its Fourier probabilities $q_\ell=(1-4(-1)^\ell/9)/22$ are strictly positive and reflection symmetric.

In every realization, only the pair $0,11$ contributes to lag eleven. The real part of its entry must be $-2/9$, reaching the Cauchy–Schwarz bound on its modulus. Thus in any Gram decomposition the row for site eleven is $-2$ times the row for site zero. Write the realization as $YHY^{\mathsf T}$ with $H$ indexed by $0,1,2,6,9$ and diagonal entries $1/9$. Lags three, four, six, seven, eight, and ten force $H_{96},H_{62},H_{60},H_{92},H_{91},H_{01}$, respectively, to vanish. Lag one then gives $H_{21}=0$, and lag five gives $H_{61}=0$. Lags two and nine give $H_{20}-2H_{09}=0$ and $H_{90}-2H_{02}=0$, respectively. Hermitian symmetry gives $H_{02}=H_{90}=0$. Thus $H=I_5/9$, and the unique realization has rank five.

Reflection-symmetric readouts therefore force minimum rank five in each dimension from $21$ through $24$. For general reflection-symmetric readouts in dimension $20$, the largest minimum rank over arbitrary supports is between four and five. A rank-five witness would need a Fourier readout of least period twenty.

**Restrictions on tight certificates in dimension twenty (hand derivation).** Let $D$ be real diagonal and $C$ real symmetric circulant, with both nonscalar. If $S=D-C$ is positive semidefinite and a pair with reflection-symmetric Fourier readout gives $\operatorname{tr}(S\rho)=0$, every realization is supported in $E=\ker S$. Let $P$ project onto $E$. The real measurement span has dimension $20+11-1=30$. It contains two matrices whose compressions to $E$ vanish, namely $S$ and $T=D^2-C^2$. The second relation follows because $Dx=Cx$ for all $x\in E$, so their images on $E$ have the same Gram matrix.

These relations are independent. If $T=\alpha S$, then $D^2-\alpha D=C^2-\alpha C$ is both diagonal and circulant, hence scalar. Thus $D$ and $C$ have the same two eigenvalues $u<v$. Write each as $uI$ plus $v-u$ times its high-eigenvalue projector. Positivity of $S$ forces the high eigenspace of $C$ into that of $D$. This is impossible because the former contains a Fourier vector with every coordinate nonzero, while the latter is a proper coordinate subspace.

Hence the compressed measurement span has dimension at most $28$. If $\dim E<7$, real rank at most six suffices. If $\dim E>7$, the real equality argument again gives real rank at most six, using the projection of a positive-population coordinate to exclude a kernel direction. Any readout pair forcing rank five with such a tight certificate must therefore have $\dim E=7$, with the compressed measurements spanning every real symmetric matrix on $E$. The kernel of compression is then spanned by $S,T$. Another independent positive semidefinite tight certificate would also annihilate $E$, implying $TE=0$. For $x\in E$, $Tx=SDx$, so $D$ preserves $E$ and $C$ agrees with it there. All compressed measurements would commute with the restriction of $D$, forcing that restriction to be scalar. If this eigenvalue has multiplicities $a,b$ in $D,C$, its two eigenspaces intersect in precisely $E$, giving $a+b\le27$. Only those $a$ coordinates and $b$ Fourier frequencies measure states in $E$. The common trace leaves at most $26$ independent measurements, a contradiction. Thus the tight certificate is unique up to scale in the real measurement span, and both readouts have full support because a zero readout would give an independent projector certificate.

In particular, a circulant $C$ with only one nonzero lag pair $\pm h$ cannot certify rank five. If $h$ is coprime to twenty, a second-order recurrence gives $\dim E\le2$. If $h$ is even, the kernel splits across even and odd sites. Full support makes both block dimensions positive, so total dimension seven gives at least six cross-block entries, while only five odd real lags can measure them. The remaining case $h=\pm5$ splits the kernel into five nonzero blocks, with at least eighteen cross-block entries and at most ten nonzero real lags. Neither split permits the required compressed measurement span.

If $D_j=D_{a-j}$, then $S$ commutes with that coordinate reflection and $E$ splits into its two reflection eigenspaces. The symmetric Fourier measurements commute with the reflection, so only population differences within reflected coordinate pairs can measure cross-block entries. There are at most ten such differences, while a $3+4$ split has twelve cross-block entries. If one block has dimension at most one, the within-block real symmetric entries number at least twenty-two. The reflection-invariant measurements supply at most $11+11-1=21$ constraints, counting the two sets of reflection orbits and their common trace. Only a $2+5$ split can span all the real symmetric matrices on $E$. This count allows arbitrary coordinate populations.

Suppose the real realization has rank seven, since real rank at most six already gives the rank-four bound. Change basis within each reflection eigenspace so that its real coefficient matrix is $\bigl(\begin{smallmatrix}I_2&X\\X^{\mathsf T}&I_5\end{smallmatrix}\bigr)$. If $X=0$, pair the real Gram columns within each block to form complex columns. The two block ranks are then at most one and three. Otherwise put $\sigma=\|X\|_{\rm op}<1$ and $A=I_2+i\sqrt{1-\sigma^2}J$, where $J=\bigl(\begin{smallmatrix}0&-1\\1&0\end{smallmatrix}\bigr)$. Then $A$ is positive definite and $\operatorname{Re}A^{-1}=I_2/\sigma^2$. The real matrix $I_5-X^{\mathsf T}X/\sigma^2$ is positive semidefinite with rank at most four. Pairing its real Gram columns gives a positive semidefinite matrix $B$ with this real part and rank at most two. The completion is

$$
\begin{pmatrix}A&X\\X^{\mathsf T}&X^{\mathsf T}A^{-1}X+B\end{pmatrix}.
$$

Its Schur complement is $B$, so it is positive semidefinite and has rank at most four. Its real part preserves all coordinate populations, and the imaginary changes occur only within blocks. For a real vector $x$ of reflection parity $\varepsilon=\pm1$, its Fourier coefficients satisfy $\varepsilon\widehat x_t=e^{-2\pi iat/20}\overline{\widehat x_t}$. At each frequency $t$, coefficients from the same reflection eigenspace are real multiples of one phase. An imaginary skew term within that block therefore gives zero contribution to the readout. Both readouts are preserved, so a tight certificate with a reflection-invariant diagonal cannot force rank five.

Pairwise distinct diagonal entries also impose a cyclic order condition. For any nonzero shift $h$, put $\Delta_h=\operatorname{diag}(D_{j+h}-D_j)$. Since $C$ is circulant, $S+\Delta_h$ is unitarily conjugate to $S$. Hence the quadratic form of $\Delta_h$ is positive semidefinite on $E$. If $x\in E$ gives zero in that form, then $(S+\Delta_h)x=0$, so $\Delta_h x=0$. Distinctness makes $\Delta_h$ invertible, so its form is positive definite on $E$. The positive index of inertia bounds $\dim E$ by the number of sites with $D_{j+h}>D_j$. Applying the same argument to $-h$ gives the bound by the number of descents. A seven-dimensional kernel therefore requires at least seven rises and seven descents at every nonzero shift.

**Spectral restrictions on an interior rank-five witness (hand derivation).** If some reflection-symmetric readouts in dimension twenty force rank five, there is also such a witness in the interior of the readout set. One can choose it to have a real realization $\rho=R+tuu^{\mathsf T}$ with $R$ positive semidefinite of rank six, $u$ a unit vector, and $t>0$. There are a real diagonal $D$ and a real symmetric circulant $C$ for which $S=D-C$ satisfies $Su=-u$ and $SR=0$, with $S$ positive semidefinite on $u^\perp$.

Allow unnormalized trace for the proof. Let the real measurement map $\mathcal A$ record the two readouts in thirty independent coordinates. Its adjoint range consists of the matrices $D-C$. Adding a small positive multiple of the identity to a real realization gives interior readouts. The reflection-symmetric readouts realizable with complex rank at most four form a closed set, since the traces of realizations are bounded along a convergent sequence of readouts. Thus any rank-five witness gives an open set of interior readouts requiring rank five. By Sard's theorem, choose one of these readouts as a regular value of $\Phi(Y)=\mathcal A(YY^{\mathsf T})$ for $Y\in\mathbb R^{20\times7}$. The real rank bound makes the fiber nonempty, and every $Y$ in it has rank seven. Put $E=\operatorname{ran}Y$. A nonzero kernel direction of the measurement map on real symmetric matrices supported in $E$ would give real rank at most six and then complex rank at most four. Thus the image of those real symmetric matrices has dimension twenty-eight, leaving a quotient of dimension two.

The readouts fix the trace, so the fiber is compact. On it minimize $\sum_i w_i\|y_i\|^2$, writing $y_i$ for the columns of $Y$. Take nondecreasing weights with at least the first three zero. The first-order multiplier condition gives $Sy_i=-w_i y_i$. The second-order condition requires every tangent vector $\dot Y$ to satisfy

$$
\sum_i \dot y_i^{\mathsf T}(S+w_i I)\dot y_i\ge0.
$$

If $E^\perp$ has a negative eigenvector $z$, put $\dot y_i=h_i z$ in the zero-weight columns. At least three coefficients $h_i$ face only the two quotient constraints, so a nonzero solution gives a strictly negative second variation. Cancel the remaining derivative by adding to each $\dot y_i$ a vector in $\operatorname{span}(y_i,\ldots,y_7)$. The Gram derivatives of these corrections span the symmetric matrices supported in $E$, since each symmetric entry can be supplied by varying the earlier column toward the later one. Their second variation is nonpositive, with cross terms against $z$ equal to zero. This gives a tangent vector violating the second-order condition. Thus $E^\perp$ has no negative eigenvalue. Set the first six weights to zero and the last to one, then normalize the trace to obtain the claimed realization. On the same regular readout pair, any list of up to four strictly negative eigenvalues, counted with multiplicity, can be prescribed as the full negative spectrum of $S$ by taking their opposites as the positive weights.

With a single negative eigenvalue, write $d_j=D_{jj}$, let $c_k$ be the Fourier eigenvalues of $C$, and let $\widehat u$ be the Fourier coordinates of $u$. The identity $\operatorname{tr}(S\rho)=-t$ gives $t=\sum_k c_kq_k-\sum_j d_jp_j$. Removing $tuu^{\mathsf T}$ leaves $p'_j=p_j-tu_j^2$ and $q'_k=q_k-t|\widehat u_k|^2$. These satisfy $\sum_j d_j^h p'_j=\sum_k c_k^h q'_k$ for $h=1,2$, by comparing the inner products and squared norms using $Dx=Cx$ on the range of $R$.

The cyclic order condition also holds for these indefinite matrices. Let $k$ be the negative index of inertia of $S$ and $r=\dim\ker S$. The nonpositive spectral subspace of $S$ has dimension $k+r$. The nonnegative spectral subspace of $S+\Delta_h$ has dimension $20-k$. Their intersection has dimension at least $r$, and the quadratic form of $\Delta_h$ is positive semidefinite there. If it vanishes at a vector $x$ in the intersection, the two original forms both vanish, giving $Sx=(S+\Delta_h)x=0$. Pairwise distinct diagonal entries make $\Delta_h$ invertible, so its form is positive definite on the intersection. Using $h$ and $-h$ shows that every nonzero cyclic shift still needs at least $r$ rises and $r$ descents.

**Translation symmetry of a real rank-seven support (hand derivation).** Suppose reflection-symmetric Fourier readouts in dimension twenty force rank five, and let $E$ be the image of a real rank-seven realization. The measurements must distinguish all twenty-eight dimensions of real symmetric matrices supported in $E$. An unmeasured direction would allow a reduction to real rank at most six. The rank-four bound already covers Fourier readouts with positive probability on at most nine reflection orbits, so a rank-five witness can have zero probability at at most two frequencies.

If a cyclic translation of order $m$ preserves $E$, take $U$ to be translation by $20/m$ sites, which generates the same subgroup. Let $d_r$ be the dimension of its eigenspace indexed by $r\pmod m$ in the complexification of $E$. This eigenspace lies on Fourier frequencies $\ell\equiv r\pmod m$, and $d_r=d_{-r}$. For $m=2,4,5$ each frequency class contains at least four frequencies, so every $d_r$ is positive. The action on real symmetric perturbations is $A\mapsto UAU^{\mathsf T}$. After complexification, symmetric tensors of two eigenspaces carry the sum of their indices. The invariant part therefore has real dimension

$$
b=\sum_{2r=0\bmod m}\frac{d_r(d_r+1)}{2}
  +\sum_{1\le r<m/2}d_r^2.
$$

Every Fourier projector is invariant under this action. Only the coordinate populations can therefore measure the $28-b$ noninvariant dimensions. Cyclic averaging on the twenty coordinate readouts keeps $20/m$ orbit means, leaving at most $20-20/m$ noninvariant measurement dimensions.

For $m=4$, $d_1=d_3$ is one or two and $d_0+d_2=7-2d_1$. The formula gives $b\le12$, so at least sixteen noninvariant dimensions must be measured with at most fifteen coordinate readouts. For $m=5$, $d_0+2d_1+2d_2=7$ gives $b\le8$, leaving at least twenty dimensions for at most sixteen measurements. Thus neither translation permits a rank-five witness. If a translation of order ten or twenty preserves $E$, a power of it gives a translation of order five.

For $m=2$, the product of the eigenspace dimensions is at most ten, ruling out $3+4$. The invariant readouts have at most twenty independent entries from ten coordinate means and eleven Fourier orbits with a common trace. This rules out $1+6$, which has twenty-two invariant dimensions. Only the $2+5$ split remains. The two blocks lie on the even and odd Fourier frequencies. For imaginary skew perturbations, cross-block entries leave the Fourier populations unchanged. The two-dimensional block gives at most one independent constraint, and the five-dimensional block gives at most five from reflection pairs of frequencies. The total is at most six.

Write the real realization as $YY^{\mathsf T}$ with seven independent columns. On its coefficient space $\mathbb R^7$, use the imaginary octonion cross product to define $K_x y=x\times y$. The operator $K_x$ is real skew-symmetric and satisfies $K_x^2=xx^{\mathsf T}-\|x\|^2 I_7$. The identity follows from $xy=-\langle x,y\rangle+x\times y$ and the octonion alternative law $x(xy)=(xx)y$. Thus $x\mapsto K_x$ gives seven dimensions of perturbations, and each nonzero $x$ gives three rotation planes of frequency $\|x\|$. The imaginary perturbation $iY K_xY^{\mathsf T}$ preserves the coordinate populations, while the six linear Fourier constraints leave a nonzero $x$. Normalize it to unit length. Then $Y(I_7+iK_x)Y^{\mathsf T}$ is positive semidefinite, with each rotation plane supplying one zero eigenvalue of the middle factor. Its rank is at most four.

Every nonidentity cyclic translation is therefore excluded for the real rank-seven support of a rank-five witness. A period of the diagonal $D$ in a positive semidefinite tight certificate would preserve $\ker(D-C)$ under the corresponding translation. Such a diagonal must have least period twenty. In the one-negative-eigenvalue representation above, a six-dimensional kernel would make the nonpositive spectral subspace equal to $E$ and subject to the same restriction. A proper period of $D$ in that representation thus requires a kernel of dimension at least seven.

**Imaginary constraints on a real rank-seven support (hand derivation).** Factor the real realization as $YY^{\mathsf T}$ and let $M$ be the span of the bivectors that measure imaginary skew perturbations on the seven-dimensional coefficient space. Each reflected pair of Fourier indices gives at most one measurement. If the corresponding Fourier row of $Y$ is $v+iw$, the measurement is represented by the decomposable bivector $v\wedge w$. Thus $M$ is generated by decomposable bivectors and has dimension at most nine.

The cross-product construction already covers $\dim M\le6$. If $\dim M=7$, consider $f=\sigma_1-\sigma_2-\sigma_3$ on its unit sphere, where $\sigma_1\ge\sigma_2\ge\sigma_3\ge0$ are the three rotation frequencies. A nonzero decomposable generator gives $f>0$. Applying the repeated-largest-frequency argument above to $M$ itself gives a point with $\sigma_1=\sigma_2$, hence $f\le0$. Continuity on the connected sphere gives a nonzero $A\in M$ with $\sigma_1=\sigma_2+\sigma_3$.

Choose bases of the three orthogonal rotation planes of $A$ with signed frequencies $\sigma_1,-\sigma_2,-\sigma_3$, and take a unit vector $e$ perpendicular to them. Choose octonion coordinates so that $K_e$ is a positive unit rotation in each of these oriented planes. For each oriented orthonormal pair $v,K_ev$, one has $v\times K_ev=e$. The corresponding entries of $K_x$ are therefore all $\langle x,e\rangle$. The signed frequencies sum to zero, so $A$ is orthogonal to the entire cross-product space. The remaining measurements impose at most six independent conditions on that seven-dimensional space. A nonzero allowed $K_x$ then gives rank four.

For eight or nine measurements, rank four still suffices if there is a unit vector $u$ with $\dim(Mu)\le1$, where $Mu=\{Au:A\in M\}$. The space of skew operators on $u^\perp$ has dimension fifteen, so its subspace satisfying all measurements has dimension at least six. The repeated-frequency argument gives an operator $B$ with frequencies $1,1,t$ for $0\le t\le1$. Extend $B$ by zero on $u$. In its third rotation plane take a unit vector $v$ perpendicular to $Mu$, and add $\sqrt{1-t^2}\,u\wedge v$. The added term is orthogonal to $M$. On the three-dimensional space spanned by the third plane and $u$, the two orthogonal rotation terms give a frequency of $\sqrt{t^2+(1-t^2)}=1$. The first two frequencies remain one.

Thus if a rank-five witness exists in dimension twenty, every real rank-seven realization has eight or nine independent imaginary constraints, with $\dim(Mu)\ge2$ for every nonzero direction $u$.

**Repeated diagonal values in tight certificates (hand derivation).** If a positive semidefinite tight certificate $S=D-C$ forces rank five in dimension twenty, each value of $D$ occurs at most twelve times.

Suppose $D=d_0$ outside $A$ with $t=|A|\le7$. Write $S=B+V$ with $B=d_0I-C$ and $V=D-d_0I$, invertible on $A$ and zero elsewhere. Let $R$ be the set of resonant Fourier frequencies where $B$ is zero, put $m=|R|$, and let $r=\operatorname{rank}F_{A,R}$, where $F_{A,R}$ restricts those Fourier modes to $A$. Let $\nu$ be the rank of the coordinate restriction from the seven-dimensional kernel $E$ to $A$. For $x\in E$, the equation $Bx=-Vx$ makes $Vx$ orthogonal to the resonant modes, so $\nu\le t-r$. The kernel vectors vanishing on $A$ are precisely the vectors supported on $R$ in the Fourier basis and vanishing on $A$. Hence $7=m-r+\nu$.

If $m>0$, then $r\ge1$, since $D$ is nonscalar and all Fourier matrix entries are nonzero. Let $s_R$ be the number of reflection orbits in $R$. Every nonresonant Fourier coefficient of $x\in E$ is determined by $x|_A$. The $t$ coordinate measurements on $A$ and the $11-s_R$ real nonresonant Fourier measurements therefore compress to the same $\nu$-dimensional real subspace. These measurements are independent before compression. A matrix that is both diagonal and circulant is scalar, and the coordinate part is zero outside $A$. Since the compression has a two-dimensional kernel, we get

$$
t+11-s_R\le\frac{\nu(\nu+1)}2+2 .
$$

The bounds $s_R\le(m+2)/2$ and $m\le7+t-2\nu$ give $t+9+\nu\le\nu^2$. With $t\ge\nu+1$, this forces $\nu\ge5$. For $t\le6$ the only case left is $t=6,\nu=5,r=1,m=3$. Rank one of $F_{A,R}$ forces every difference of two frequencies in $R$ to annihilate the subgroup generated by differences of $A$, by its vanishing two-by-two minors. This subgroup contains at least six elements, so its order in $\mathbb Z_{20}$ must be ten or twenty. Thus $R$ contains at most two frequencies, ruling out $m=3$.

For $t=7$ with resonance, the same rank-one argument rules out $\nu=5,r=1$. The remaining tuples $(\nu,r,m)$ are $(6,1,2)$ and $(5,2,4)$. The nonresonant imaginary measurements also act within the same $\nu$-dimensional subspace. If $R$ has at most one nonfixed reflection pair, take a nonzero direction orthogonal to that subspace. Only the one resonant pair can act nontrivially in that direction. The condition $\dim(Mu)\le1$ above gives rank four. Thus the only remaining case is $(5,2,4)$ with two nonfixed reflection pairs.

In the remaining resonant case, write $R=\{\pm a,\pm b\}$. The sampling rows $\big(e^{2\pi i aj/20},e^{2\pi i bj/20}\big)$ for $j\in A$ span a real plane $L\subset\mathbb C^2$. The subspace $Z=E\cap\ker V$ corresponds to $L^\perp$ and has dimension two. If the projection of $L$ onto either frequency plane has rank at most one, $L$ intersects the other plane nontrivially. The projection of $Z$ onto that other plane then has rank at most one. A nonzero coefficient direction corresponding to $Z$ can thus annihilate both real components of that pair. The nonresonant measurements also vanish in this direction, giving $\dim(Mu)\le1$.

If both projections are invertible, $L$ is the graph of a real-linear map $T\colon\mathbb C\to\mathbb C$. If $T$ is orthogonal, it has the form $Tz=e^{i\theta}z$ or $Tz=e^{i\theta}\bar z$. The sampling relation makes $e^{2\pi i(b\mp a)j/20}$ constant on $A$. Since $b\ne\pm a$ and $|A|=7$, the sites lie in a parity class of size ten. All sampling rows of that parity lie in $L$, so $Z$ vanishes on those ten sites. The symmetric perturbations involving $Z$ have ten cross-block entries and three entries within $Z$. Only the remaining ten coordinates and the two resonant Fourier orbits can measure them. Twelve measurements cannot distinguish thirteen dimensions.

If $T$ is nonorthogonal, the unit vectors satisfying $\|Tz\|=1$ comprise at most two antipodal pairs. Put $g=\gcd(20,a,b)$, so each sampling row occurs exactly $g$ times around the cycle. Two distinct nonfixed frequency pairs allow only $g=1,2,4$. For $g=1$, four row types cannot cover seven sites. For $g=4$, the phases are fifth roots of unity, so there are no antipodal rows. There must be two independent row types on $A$. Their span of real sampling columns contains the constant function. For $g=2$, seven sites require all four row types in two antipodal pairs. Both frequencies, after dividing by two, must be odd for simultaneous antipodes to occur. Modulo ten the antipodal rows are five sites apart. The Nyquist mode $(-1)^j$ is constant on each row type and changes sign on antipodal rows, so it is linear in the two independent row representatives. Thus the Fourier mode at $0$ or $10$, respectively, lies in the span of the resonant samples on $A$. Both frequencies lie outside $R$. Since $Vx$ is orthogonal to those samples and $Bx=-Vx$, the corresponding Fourier probability vanishes, contradicting full support of the tight rank-five witness.

If $m=0$, then $E$ is spanned by the columns of $G=B^{-1}$ on $A$, so $t=7$ is necessary. Its principal block is $G_{A,A}=-V_A^{-1}$, hence $G$ vanishes on all nonzero differences of $A$. For each missing unoriented lag $h$, let $L_h$ be the corresponding real symmetric circulant lag matrix. The matrix $B L_h B$ has zero compression on $E$ because $L_h$ vanishes on $A\times A$. These matrices are independent because $B$ is invertible. The two-dimensional compression kernel already contains the noncirculant matrix $S$, so at most one unoriented lag is missing. Each column of $G$ on $A$ therefore has at most three nonzero sites. Full coordinate support requires these seven columns to cover all twenty sites. There are at most twenty-one column-site incidences, so at most one site is covered by two columns. In this basis all other coordinate projections are diagonal. The coordinate measurements span at most eight dimensions. With the eleven real Fourier measurements, the total is at most nineteen, contradicting the required twenty-eight.

### D.2.3 Gram interval and orientation for a two-port response with three poles {#sec-ou-appd-three-pole-gram-trace}

**Hand derivation.** Fourier readings add matrix entries with the same index difference. The unordered spectrum of a three-pole response has a related collision, this time between Gram entries with the same index sum. Use the two complex ports and zero visible block $A=0$ of Chapter 14, and fix three distinct active poles $t_j\in(-1,1)$. Put $D(w)=\prod_j(w-t_j)$ and write $M(w)=D(w)S(w)$ as $a(w)I+(Ve(w))\cdot\sigma$, with $\sigma=(\sigma_x,\sigma_y,\sigma_z)$, $e(w)=(1,w,w^2)^{\mathsf T}$, and a real three-by-three matrix $V$. Five distinct real clocks away from the poles determine the half-trace polynomial $a$ of degree at most two and the squared half-gap polynomial of degree at most four $Q(w)=\|Ve(w)\|^2$. Write $Q(w)=\sum_{j=0}^4 q_jw^j$. Comparing coefficients gives
$$
G=V^{\mathsf T}V=
G_0+hN=
\begin{pmatrix}q_0&q_1/2&h\\q_1/2&q_2-2h&q_3/2\\h&q_3/2&q_4\end{pmatrix},
\qquad
N=\begin{pmatrix}0&0&1\\0&-2&0\\1&0&0\end{pmatrix}.
$$
Here $G_0$ is obtained at $h=0$. With indices starting at zero, the only merged coefficient is $q_2=G_{11}+2G_{02}$.

Suppose the five-clock data come from a strictly contractive self-adjoint realization. Whenever $G_0+hN\succeq0$, the corresponding $h$ yields a response by taking a Gram factor $V$. The spectrum of each residue $R_j=M(t_j)/D'(t_j)$, as well as the spectra of $I-S(1)$ and $I+S(-1)$, depend only on $a,Q$. They therefore retain the nonzero positive semidefinite residues and positive definite endpoints of the original realization. Factor each residue as $R_j=B_j^*B_j$, take the hidden block $H=\bigoplus_j t_j I_{\operatorname{rank}R_j}$, and stack the blocks $B_j$ to form $B$. Schur complementation over $I\mp H$ makes positivity at the two endpoints equivalent to strict contraction of the propagation block. The hidden eigenspaces for distinct poles are orthogonal, so this realization has minimum memory dimension $\sum_j\operatorname{rank}R_j$, constant across the entire isospectral family. [Response model in Chapter 14](ch14-624-channels-and-memory-rank.md#sec-ch14)

The feasible values of $h$ form a closed interval, possibly a singleton. Positive semidefiniteness is a convex constraint, and $|h|\le\sqrt{q_0q_4}$. If a strict convex combination of two feasible matrices has a kernel vector, both matrices annihilate that vector. Their difference is a nonzero multiple of the invertible matrix $N$, so every interior point of a nondegenerate interval is positive definite. Both endpoints must be singular, since positive definiteness would extend the interval. Two factors with the same $G$ are related by an isometry of their images. At full rank the sign of $\det V$ determines whether the isometry preserves orientation. At lower rank it can be extended using the orthogonal complement to preserve orientation. The action of $SO(3)$ on Pauli vectors is the conjugation action of a single $SU(2)$ matrix on the ports. Thus there are two orbits of opposite orientation at every interior point and one orbit at each singular point.

Take $1\le x<y<z$ and read $T=\operatorname{tr}(S(x)S(y)S(z))$ in a shared port frame. Write $P=D(x)D(y)D(z)$ and $W=(y-x)(z-x)(z-y)$, with the cyclic sum over $(x,y,z),(y,z,x),(z,x,y)$. Pauli multiplication and $e(u)^{\mathsf T}Ne(w)=(u-w)^2$ give
$$
\begin{aligned}
(P/2)\operatorname{Re}T&=a(x)a(y)a(z)+
 \sum_{\rm cyc}a(x)e(y)^{\mathsf T}G_0e(z)+Ch,\\
C&=\sum_{\rm cyc}a(x)(y-z)^2>0,\\
(P/2)\operatorname{Im}T&=W\det V.
\end{aligned}
$$
At each clock to the right of the spectrum, $S$ is nonzero and positive semidefinite, and $D>0$, so $a>0$. The last line expands the oriented volume of the three vectors $Ve(w)$ using the Vandermonde determinant. The two components recover $h$ and $\det V$, respectively. With the exact unordered spectra and poles held fixed, absolute errors bounded by $\eta_{\rm re},\eta_{\rm im}$ in the two components give errors at most $P\eta_{\rm re}/(2C)$ in $h$ and $P\eta_{\rm im}/(2W)$ in $\det V$. The operator-norm error of the Gram matrix is $2|\delta h|$.

For the worked example take $t_j=-1/2,0,1/2$, $a(w)=(3w^2-1/4)/32$, and $Q(w)=(w^2+1/4)^2/32^2$. Put $s=16384h$. The diagonal of $16384G$ is $(1,8-2s,16)$, and its only possibly nonzero off-diagonal entries are the two symmetric entries $s$. Positive semidefiniteness gives exactly $-4\le s\le4$. The jointly diagonal and non-jointly diagonal examples from Chapter 14 have $s=4,-4$, respectively. Their raw complex traces at $1,2,3$ are $741/1433600$ and $431/860160$. At the interior point $s=28/25$, take the two Gram factors
$$
Ve(w)=\frac1{128}\bigl(1+(28/25)w^2,\ \pm(12/5)w,\ (96/25)w^2\bigr)^{\mathsf T}.
$$
Every residue has spectrum $(0,1/16)$. Substituting $w=1,2,3$ in the triple-product formula gives $T=18321/35840000\pm i/8400000$. Recording just the real part or just the modulus therefore merges these two mirror responses. With residue $I/32$ at each pole instead, $Q=0$ and positivity forces $G=0$. Both endpoint Schur complements are $85I/96$. This strict contraction has a singleton set of feasible Gram matrices.

<a id="sec-ou-appd-four-clock-absolute-chord"></a>

**The absolute chord after four clocks (ARGUED).** In the labeled two-port model of §14.3, the four exact full readings at $1,-1,\omega,\bar\omega$ fix $N_0,N_1,N_2$ and $C=A+N_3$. Assume the readings already have a finite self-adjoint strictly contractive realization. Then impose the additional diagonal calibration and affine mask. Write $P_\pm=N_0\pm N_1$ and $Q_\pm=N_1\pm N_2$. Eliminating the positive support of $P_\pm$ in the first block of $G_4\pm J_4$ gives $A_+-A$ and $A-A_-$, respectively, where $A_+=C+N_2-Q_+P_+^\dagger Q_+$ and $A_-=C-N_2+Q_-P_-^\dagger Q_-$. The first block equation has solutions $v=-P_\pm^\dagger Q_\pm w+v_0$ with $v_0\in\ker P_\pm$. The range of $Q_\pm$ lies in the range of $P_\pm$, so substitution into the last block equation gives the two residual blocks.

Put $A_c=(A_++A_-)/2$, $W=(A_+-A_-)/2$ and $\Delta=A-A_c$. In the original compatible realization, both $G_4\pm J_4$ have kernel $\ker G_4$. The two residual blocks therefore have a common kernel given by projecting $\ker G_4$ onto its second coordinate. This is $L=\ker[(I-P_{\operatorname{ran}U})HU]$. Thus $W\succeq0$, $\ker W=L$, and $\operatorname{rank}W=q-\operatorname{rank}N_0$. A candidate $A$ is feasible exactly when $\Delta L=0$ and $W\pm\Delta$ are strictly positive on $L^\perp$. Then $G_4\pm J_4$ retain their original kernel. Take a full-row-rank factor $G_4=X^*X$ with column blocks $X=[U,X_1]$. The relation $X^*TX=J_4$ gives a strictly contractive self-adjoint hidden block $T$, with $TU=X_1$ for the two column blocks. The coupling $p_4(T)^{1/2}U$ reproduces all four readings. The endpoint Schur margins of the full propagator are the observed $I\mp\Phi(\pm1)\succ0$, and the minimum memory dimension is still $q$.

Write $d_j=A_{jj}-(A_c)_{jj}$ for the diagonal offsets and $z=A_{12}-(A_c)_{12}$ for the chord offset. Full rank requires $W_{jj}\pm d_j>0$ and $|W_{12}\pm z|^2<(W_{11}\pm d_1)(W_{22}\pm d_2)$ for both consistent signs. Apply the mask to the actual chord $A_{12}=(A_c)_{12}+z$. At rank one $\Delta=tW$. Compute $t=d_j/W_{jj}$ from an entry with $W_{jj}>0$, then check $|t|<1$, the other diagonal and the actual chord $(A_c)_{12}+tW_{12}$. At rank zero, check $A_c$ alone. On a rank-one support fixed by exact clocks, invert from the diagonal with larger $W_{jj}$. The amplification factors for the chord's absolute error and the operator-norm error in $A$ are $|W_{12}|/W_{jj}\le1$ and $\operatorname{tr}W/W_{jj}\le2$, respectively. A rank-one half-width with equal diagonals attains both uniform bounds.

**Rational replay (CERT).** Set $U=[I_2;0]/4$ and $H_{13}=H_{31}=1/2$, with all other entries of $H$ zero. Give $A$ two zero diagonal entries and $A_{12}=i/128$. Multiply out $p_4(H)=I+H-H^3-H^4$, solve $(sI-H)X=p_4(H)U$ at each clock, and record $A+U^*X$. The chord in all four readings is $i/128$. Their diagonals are $(3/32,1/16)$, $(-1/16,-1/16)$, $\omega^2(3/64,1/16)$ and $\omega(3/64,1/16)$, in that order. Both hidden endpoint blocks are strictly positive. The leading principal minors of order one in the two visible endpoint Schur margins are $29/32,15/16$, and their determinants are $13919/16384,14399/16384$. Here $q=3$, $W=\operatorname{diag}(3,0)/256$ and $A_c=A$. Fixing both diagonals at zero forces $t=0$, so the unique feasible chord is $i/128$. Forcing the chord to zero makes both eliminated residual determinants $-1/16384$.

### D.2.4 Single-port memory rank from squared moduli {#sec-ou-appd-scalar-intensity-rank}

`MODEL` Use the finite self-adjoint propagation block of [Chapter 14](ch14-624-channels-and-memory-rank.md#sec-ch14), with a fixed calibrated real visible term $|A|<1$, and require strict contraction of the full block. The instrument measures the squared modulus of the spectral term $S(z)=B^*(zI-H)^{-1}B$ on the unit circle. A measurement of $|A+S(z)|^2$ alone generally does not yield $|S(z)|^2$.

`ARGUED` Each active pole $t_j$ has a positive residue $w_j=\|P_{t_j}B\|^2$. Compressing the hidden space to the orthogonal lines spanned by the $P_{t_j}B$ preserves strict contraction and the full response. The minimum memory dimension is therefore the active pole count $m$. The full response determines this minimal realization up to a common unitary change of hidden coordinates.

Suppose $m>0$. Order the poles on the real axis. In each gap between consecutive poles, $S'(z)<0$, and $S$ decreases from positive infinity to negative infinity. Thus the $m-1$ numerator zeros $c_j$ strictly interlace the poles. Use $x=\operatorname{Re}z$ for the clock coordinate and set $L_a(x)=1+a^2-2ax$. Then
$$
|S(z)|^2=\frac{P(x)}{Q(x)}
=\left(\sum_j w_j\right)^2\frac{\prod_j L_{c_j}(x)}{\prod_j L_{t_j}(x)}.
$$
For nonzero $a\in(-1,1)$, the root $X(a)=(a+a^{-1})/2$ of $L_a$ lies outside $[-1,1]$. The map $X$ is strictly decreasing on each half-interval and their images are disjoint. The poles and zeros are distinct, so the fraction is reduced. Since $L_0=1$ and $a=0$ can occur at most once in the two lists combined, $\max(\deg Q,1+\deg P)=m$. Given $m\le r$ for an integer $r\ge1$, cross-multiplication and subtraction for two different positive ranks give a polynomial of degree at most $2r-2$. It cannot vanish at $2r-1$ distinct real parts, since the two reduced fractions would then coincide and give the same rank. Any circular reading distinguishes the zero response from a positive rank. For $r=1$, one clock suffices and zero clocks do not.

For $r\ge2$, prescribe any $2r-2$ distinct clock real parts $x_i\in[-1,1]$ and let $V(x)=\prod_i(x-x_i)$. Choose a strictly feasible response with $r-1$ poles in $(0,1/2)$ and sufficiently small positive residues. Write its intensity as $P_0/Q_0$ of degrees $r-2,r-1$, with each factor a positive multiple of $b-x$. Fix $t_*<1$ larger than every old pole and put $\xi=X(t_*)$, smaller than every old intensity factor root. At the $r-1$ roots $b$ of $Q_0$, interpolate
$$
R(b)=-\frac{V(b)}{(\xi-b)P_0(b)},\qquad \deg R\le r-2.
$$
For small positive $\epsilon$ set
$$
Q_\epsilon=(\xi-x)(Q_0+\epsilon R),\qquad
P_\epsilon=\frac{P_0Q_\epsilon+\epsilon V}{Q_0}.
$$
The numerator vanishes at every $b$, so $P_\epsilon$ is a polynomial of degree at most $r-1$. The cross-difference is exactly $\epsilon V$, giving identical readings at the prescribed clocks. The old roots are simple and strictly interlaced, so a small perturbation preserves their order. The new denominator root stays at $\xi$. The new numerator root has velocity at $\epsilon=0$ equal to $V(\xi)/(P_0(\xi)Q_0(\xi))>0$ and enters the first denominator gap. Applying $X^{-1}$ returns strictly interlaced poles and zeros in $(0,1)$. Choose a positive total residue to match the intensity scale. At each pole the response numerator and denominator derivative have the same number of negative factors, giving a positive residue. The new residue tends to zero, and all old poles and residues return continuously to their original values. With the positive square roots of the residues as coupling entries, the full propagation matrix converges to the old strictly contractive matrix in direct sum with the fixed dark state $[t_*]$. The limit has norm strictly below one, so all sufficiently small perturbations are strictly contractive. For fewer than $2r-2$ distinct real parts, complete the list and use the same construction.

`CERT` For example, take $A=0$, $r=3$, and $x_i=-1,-1/2,0,1/2$. Use $P_0=(17/8-x)/256$, $Q_0=(5/3-x)(13/5-x)$, $\xi=5/4$, and $\epsilon=10^{-8}$. Substitution gives numerator roots in $(5/4,13/10)$ and $(21/10,11/5)$, and denominator roots in $(8/5,17/10)$ and $(5/2,27/10)$ in addition to the fixed root $\xi$. Opposite signs at the endpoints certify these roots, and the brackets exhaust both degrees. Every spectral pole is at most $1/2$. Both intensities at $x=1$ are below $1/16$. The full block has norm at most $1/2+\sqrt{\sum_jw_j}$, with $\sum_jw_j\le S(1)<1/4$, so both blocks are strictly contractive. The squared-modulus gap at the fifth clock $x=1$ is $141075/2676283277312$.

For clocks chosen from distinct positive zeta zero heights $\gamma$, classical RH [@thm-ou-ch03-imported-rh] gives the critical-line identity, placing $z=1-1/(1/2+i\gamma)$ on the unit circle. Its real part $(\gamma^2-1/4)/(\gamma^2+1/4)$ is strictly increasing at positive heights. Conjugate clocks coincide in this readout, and multiplicity at a single height supplies only one independent real part. If both models have $|t|\le1-\delta$, the normalization $Q=\prod L_t$ gives $\delta^{2m}\le Q\le(2-\delta)^{2m}$. For different positive ranks $m,n\le r$, interpolate the cross-difference polynomial at $2r-1$ clocks. Put $\Lambda=\max_{[-1,1]}\sum_i|\ell_i(x)|$ for the Lagrange basis $\ell_i$. The maximum intensity difference on the whole circle is at most the largest sampled difference times $\Lambda((2-\delta)/\delta)^{2(m+n)}$. This bounds extrapolation of the difference. In the construction above the added residue tends to zero. Different ranks can thus approach each other uniformly around the circle even with poles bounded away from the endpoints.

#### An all-time intensity ambiguity on four signed zero ordinates {#sec-ou-appd-four-signed-zero-intensity}

**Worked model (ARGUED).** Even with a fixed spectrum and port, a complete squared-modulus trace can leave two memory windows indistinguishable. Classical RH puts the nontrivial zeros on the critical line. Conjugate symmetry and the Riemann–von Mangoldt zero count let us choose four actual frequencies $(-b,-a,a,b)$ with $b>3a>0$. Take the clock generator $H=\operatorname{diag}(-b,-a,a,b)$ and the unit port vector $m=(1,1,1,1)/2$. [@thm-ou-ch03-imported-rh]

Tilt from the pole to $(1/5,0,\sqrt{24}/5)$, then turn a quarter revolution about the polar axis to $(0,1/5,\sqrt{24}/5)$. Use one calibrated real linear isometric embedding to send the two endpoints to $x=(15,20,36,48)/65$ and $y=(20,15,48,36)/65$, respectively. Both pairs consist of unit vectors with inner product $24/25$. The two-vector Gram matrices agree, so the isometry between the spans extends to the required embedding. This calibration uses the continuous sphere. In the norm-five rotor model, even with the memory readout fixed, real Gram rank can vary within an orbit or agree across distinct orbits. [Two counterexamples for real Gram rank and rotor orbits](appendix-g-waist-spin-calibration.md#ou-waist-real-gram-rotor-orbits)

Write $f_c(t)=m^*e^{itH}c$ for $c=x,y$. Set $z=e^{i(b-a)t}$ and $w=e^{i(b+a)t}$. Removing the common factor $e^{-ibt}/130$ gives $(3+4z)(5+12w)$ and $(4+3z)(5+12w)$, respectively. On the unit circle $|3+4z|=|4+3z|$, so the intensities $|f_c(t)|^2$ agree at every real time. With the shared moving probe $e^{-itH}m$, these are also the shares in the rank-one memory windows $P_c=cc^*$. The complementary shares $1-|f_c(t)|^2$ agree as well. On the span of the two vectors, the difference of the projections has eigenvalues $\pm\sqrt{1-|\langle x,y\rangle|^2}$, giving $\|P_x-P_y\|_{\rm op}=7/25$.

Keeping a common phase reference at time zero gives the additional reading $\overline{f_c(0)}f_c(t)$. Both initial amplitudes $f_c(0)$ equal $119/130$. At $t=\pi/(b-a)$, we have $z=-1$, so the two amplitudes are opposite and their complex distance is $|5+12w|/65\ge7/65$. The coherent readings are therefore at least $833/8450$ apart. If the absolute error in the complex reading under each hypothesis is below $833/16900$, the two error disks remain disjoint. The bound takes the frequencies, sampling time and port calibration as given. [Intensity identity and coherent-readout calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7290419650)

## D.3 Pure-State Radius on Three Sites and Minimum Rank on Four Consecutive Sites {#sec-ou-appd-three-site-radius}

Fix positive coordinate probabilities $p_1,p_2,p_3$ on three sites of $\mathbb Z_d$, with zero probability elsewhere. Let $R$ be the smallest Euclidean distance from the uniform Fourier probability vector $u$ to a pure state's Fourier readout $q$ at these fixed probabilities. Label the edges around the triangle and set $A=\sqrt{p_1p_2}$, $B=\sqrt{p_2p_3}$, $C=\sqrt{p_3p_1}$. In a progression, site 2 is the midpoint. Write $T=\max(0,2\max(A,B,C)-A-B-C)$.

| Arrangement of the three sites | $dR^2$ |
|---|---|
| All six directed differences distinct | $2(A^2+B^2+C^2)$ |
| Only edge $C$ is antipodal, all other directed differences distinct | $2(A^2+B^2)$ |
| Progression with step of order at least five | $2(A-B)^2+2C^2$ |
| Progression with step of order four | $2(A-B)^2$ |
| Coset of the order-three subgroup | $2T^2$ |

To see why the list closes, follow the edges in cyclic order. Their differences sum to zero. Two of them can be negatives of one another only if the third vanishes, which distinct sites exclude. An equality between different edges therefore makes the triple a progression. When the step has order three, all three directed edges coincide. At order four the endpoint edge is antipodal. Without a progression the only remaining collision is an edge equal to its own negative.

Parseval expresses $d\|q-u\|_2^2$ as the sum over nonzero differences of the squared moduli of their coherence sums. The coherences of a pure state have lengths $A,B,C$ and their three phases multiply to one. A lone antipodal edge can be made imaginary so that its two orientations cancel. In a progression the two step phases can be chosen opposite. At order four, choosing them as $e^{i\pi/4}$ and $-e^{i\pi/4}$ also makes the endpoint coherence imaginary. In the order-three coset all three lengths occur in one sum and its conjugate. Their smallest resultant has length $T$ by the triangle inequality. Rotating all three summands by a common phase can enforce product one for their unit phases while preserving that length. The minima in the table are thus all attained.

For an exactly uniform second readout, the minimum shared rank is three in the first row. In the other rows it is one when $R=0$ and two when $R>0$. Indeed the positive diagonal state always gives a uniform Fourier readout. Any repeated directed difference reduces the count of real constraints to $3+m\le8$, so the extreme-point bound in Chapter 8 gives a representative of rank at most two.

In the order-three coset, let the third coordinate receive a fraction $t$ while the original two retain relative probabilities $\alpha$ and $1-\alpha$. For $0<\alpha,t<1$, set $s=\sqrt{\alpha(1-\alpha)}$. After dividing the three lengths by $\sqrt{t(1-t)}$, two of them are $\sqrt{\alpha}$ and $\sqrt{1-\alpha}$. The third, $s\sqrt{(1-t)/t}$, must lie between their absolute difference and their sum. Squaring and solving for $t$ gives

$$
\left(\frac{s}{1+s}\right)^2\le t\le\left(\frac{s}{1-s}\right)^2 .
$$

These are exactly the fractions for which a pure state can give the uniform readout. For equal original populations the lower endpoint is $1/9$. The amplitudes $(2,2,-1)/3$ on $\{0,4,8\}\subset\mathbb Z_{12}$ attain it. For unequal populations the upper endpoint is strictly below one, so increasing the third population can also destroy exact flatness. [Three-site radius and phase witnesses](https://github.com/the-omega-institute/trureturing-experiments/blob/ec341972d75f6058bb3708e3692873997fd76d34/experiments/ch39-omega-research/replay/ch08-three-site-pure-radius.md)

**Adding the missing site (hand derivation).** In $\mathbb Z_d$ with $d\ge7$, the three sites $\{0,1,3\}$ have distinct directed differences. Filling site $2$ lets several coherences cancel at the same difference. Which weights then permit rank two? Take unnormalized weights $(A^2,b,c,D^2)$ on $0,1,2,3$, with $A,D>0$, $b,c\ge0$, and zero elsewhere. Divide by their sum to obtain the coordinate probabilities and prescribe an exactly uniform cyclic Fourier readout. The minimum rank is two precisely when the following cubic has a real root in the indicated closed interval. Otherwise the minimum is three.

$$
G(s)=(A-Ds)^2(b-A^2s^2)-(D+As)^2(c-D^2s^2)=0,
\qquad |s|\le\min(\sqrt b/A,\sqrt c/D).
$$

Write the unnormalized Gram matrix as $M=XX^*$. For each column of $X$, the squared modulus of its Fourier polynomial expands into its pairwise autocorrelation. Summing over columns and using character orthogonality recovers the sums of $M_{ij}$ at fixed $j-i$. The six residues $\pm1,\pm2,\pm3$ are distinct, so flatness is equivalent to $M_{03}=M_{02}+M_{13}=M_{01}+M_{12}+M_{23}=0$. The end rows are nonzero and orthogonal, ruling out rank one. The diagonal matrix is feasible, and the support bound in Chapter 8 gives a representative of rank at most $\lfloor\sqrt{4+6}\rfloor=3$. [Finite autocorrelation identity](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq)

In rank two choose the end rows $(A,0),(0,D)$. The lag-two equation then gives the middle rows $(\bar u,Av),(-D\bar v,z)$. The lag-one equation reads $Au+Dz=v(D\bar u-A\bar z)$. At $t=|v|$, put $U(t)=\sqrt{b-A^2t^2}$ and $Z(t)=\sqrt{c-D^2t^2}$, the magnitudes of $u,z$. The triangle inequalities give

$$
|AU(t)-DZ(t)|\le t\bigl(DU(t)+AZ(t)\bigr).
$$

At $t=0$ the left side is nonnegative and the right side is zero. By continuity equality holds at some $r\in[0,t]$. One of $s=\pm r$ therefore satisfies $(A-Ds)U(r)=(D+As)Z(r)$, giving $G(s)=0$. Conversely, at any admissible root choose real $u,z$ of magnitudes $U(|s|),Z(|s|)$ with $(A-Ds)u=-(D+As)z$. The squared equality in $G$ guarantees such signs even if a magnitude vanishes. Taking $v=s$ constructs real Gram rows realizing both readouts. The fourth-degree terms in $G$ cancel.

For weights $(1,1,h,1)$, $h\ge0$, the cubic factors as $(1+s)[4s^2-3s+1-h(1+s)]$. The root $s=-1$ is admissible for $h\ge1$. For $-1<s\le1$ the other factor gives

$$
h=s^2+\frac{(1-s)^3}{1+s}
  =8\sqrt2-11+\frac{4(1+s-\sqrt2)^2}{1+s}.
$$

Here $s^2\le h$ automatically. On $(-1,\sqrt2-1]$ the expression takes every value in $[8\sqrt2-11,\infty)$. Thus the minimum rank drops from three to two exactly when the probability $h/(3+h)$ at the added site reaches $(5-3\sqrt2)/8$. At equality put $s=\sqrt2-1$ and $u=\sqrt{1-s^2}$. The middle rows $(u,s),(-s,-su)$ give the boundary state explicitly. [Exact phase elimination and boundary checks](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7247934901)

### D.3.1 Feasibility and Minimum Rank at a Saturated Third Fourier Coefficient {#sec-ou-appd-saturated-third-fourier}

For a nonuniform second readout, retain $d\ge7$ and the unnormalized weights $(A^2,b,c,D^2)$ on four consecutive sites. Write $S=A^2+b+c+D^2$ for the normalization of the first readout and $(q_k)$ for the second. Define the coefficient at lag $\ell$ by $S\sum_k q_k e^{-2\pi i k\ell/d}$. Denote the coefficients for positive lags one, two, and three by $\alpha,\beta,\gamma$. The negative coefficients are their conjugates, and all other nonzero lags must have zero coefficients. The saturated case $|\gamma|=AD$ admits a direct criterion (hand derivation). Multiplying row $j$ by the $j$th power of a common phase rotates $\gamma$ to $AD$ and rotates the other coefficients according to their lags. Equality in Cauchy–Schwarz then gives end rows $Ae,De$ for a common unit row $e$.

Write the middle rows as $ue+r$ and $\bar\zeta e+s$, with $r,s$ orthogonal to $e$. Lag two fixes $\zeta=(\beta-Du)/A$. Lag one and the diagonal weights give
$$
B=b-|u|^2,\qquad C=c-|\zeta|^2,\qquad
h=\alpha-A\bar u-D\bar\zeta-u\zeta .
$$
The Gram matrix of the residual rows has diagonal $B,C$ and off-diagonal entry $h$. The two readouts therefore have a common state exactly when the intersection of the disks $B,C\ge0$ contains a point with
$$
\Delta(u)=BC-|h|^2\ge0.
$$
The $|u\zeta|^2$ terms cancel, so $\Delta$ has degree at most three in the two real coordinates of $u$. For equal end weights, $A\bar u+D\bar\zeta=\bar\beta$, and the degree is at most two.

Rank one is attainable if a feasible point has $B=C=0$. Every other feasible pair has minimum rank two. At a point with $\Delta=0$, the residual Gram matrix has rank at most one. From a point with $\Delta>0$, follow a line to the boundary of the disk intersection. At least one of $B,C$ vanishes there, so $\Delta\le0$. Continuity gives a feasible point with $\Delta=0$. Combining the residual Gram factor with the common end direction realizes both readouts with rank at most two.

With all four weights equal to $1$, $\beta=0$, and $\gamma=1$, the determinant becomes $1-|\alpha|^2-2|u|^2-2\operatorname{Re}(\bar\alpha u^2)$ on the disk $|u|\le1$. Maximizing its last term over phase and then maximizing over radius shows that a common state exists exactly when $|\alpha|\le1$. The minimum rank is two for strict inequality and one at equality. For $d=8$ and $\alpha=11i/10$, all eight probabilities in the second readout are positive, while the maximum of $\Delta$ on the intersection is $-1/100$. Hence the two readouts have no common state. [Derivation, rank witnesses, and exact reproduction](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7248124984)

### D.3.2 Feasibility and Minimum Rank for Nonsaturated Fourier Readouts {#sec-ou-appd-nonsaturated-fourier}

If $|\gamma|>AD$, the endpoint principal minor rules out a common state. For $|\gamma|<AD$, put $g=\gamma/A$ and $t=\sqrt{D^2-|g|^2}>0$. The end Gram rows can be taken as $(A,0,0)$ and $(\bar g,t,0)$. Write the middle rows as $(u,v,r)$ and $(p,q,s)$, with $r,s$ orthogonal to the endpoint plane. Lag two fixes $A\bar p=\beta-gu-tv$. Put
$$
B=b-|u|^2-|v|^2,\qquad C=c-|p|^2,\qquad
h=\alpha-A\bar u-u\bar p-gp .
$$
Lag one requires $rs^*=h-tq-v\bar q$. In real coordinates $x,y$ for $q,h$, the map $q\mapsto tq+v\bar q$ is represented by
$$
L=\begin{pmatrix}
t+\operatorname{Re}v&\operatorname{Im}v\\
\operatorname{Im}v&t-\operatorname{Re}v
\end{pmatrix}.
$$
The orthogonal residual is realizable when $B,C\ge0$ and some $x$ has $|x|^2\le C$ and $|y-Lx|^2\le B(C-|x|^2)$. Eliminating $x$ gives the following equivalent test. There must be a choice of $u,v$ with $B,C\ge0$ and
$$
\begin{pmatrix}
LL^{\mathsf T}+B I_2&y\\
y^{\mathsf T}&C
\end{pmatrix}\succeq0 .
$$

For $B>0$, the normal equations give the minimum of $|y-Lx|^2+B|x|^2$ as $B\,y^{\mathsf T}(LL^{\mathsf T}+BI_2)^{-1}y$. The matrix condition requires this minimum to be at most $BC$. For $B=0$, the same condition requires $y$ to lie in the range of $L$ and the shortest solution of $Lx=y$ to have squared norm at most $C$. This covers singular $L$.

Rank two requires the orthogonal residual to vanish. This holds exactly when one can choose $B=0$ and solve $Lx=y,\ |x|^2=C$. For invertible $L$, check the norm of the unique solution. For singular $L$, the shortest solution is orthogonal to the kernel, so a kernel vector can raise its norm to $\sqrt C$. Every other feasible pair has minimum rank three. For $B=0$, the residual Gram matrix already has rank at most one. For $B>0$, move from a feasible $x$ toward the boundary of the disk. The residual determinant is nonpositive at the boundary, so it vanishes somewhere along the segment. If the disk consists of a single point, the determinant already vanishes. Joining the resulting residual factor to the two independent end rows constructs a state of rank at most three.

For example, with $A=D=b=1,\ c=0,\ \beta=0,\ \gamma=1/2$, the residual diagonal is $B=1-4|\alpha|^2/3$. Thus the minimum rank is three for $|\alpha|<\sqrt3/2$ and two at equality. Above that threshold there is no common state. For $d=8$ and $\alpha=19/20$, all eight Fourier probabilities are positive, while $B=-61/300$. These criteria and examples are hand derivations for the finite model. [Derivation, singular witnesses, and exact reproduction](https://github.com/the-omega-institute/trureturing-books/issues/1649#issuecomment-7248348825)

### D.3.3 Aliasing at Lag Three in Dimension Six {#sec-ou-appd-six-dimensional-fourier}

In $\mathbb Z_6$, lag three and lag minus three coincide for four consecutive coordinates. Write $\alpha,\beta$ for the unnormalized coefficients at lags one and two and $2\delta$ for the real coefficient at lag three. The Gram matrix of trace $S$ must satisfy $\operatorname{Re}M_{03}=\delta$. To test feasibility, seek a realization of $\alpha,\beta,\gamma$ for some $\gamma$ on the chord

$$
\operatorname{Re}\gamma=\delta,\qquad |\gamma|\le AD.
$$

Apply D.3.2 where $|\gamma|<AD$ and D.3.1 where $|\gamma|=AD$. The minimum over the feasible candidates gives the minimum rank for the six-dimensional readout. This follows from Fourier inversion because all other nonzero lags retain distinct indices.

The rank-one test for arbitrary populations has finitely many phase candidates. Take $\gamma=\delta\pm i\sqrt{A^2D^2-\delta^2}$ and rotate it to $AD$ by a phase ramp. Use $\alpha',\beta'$ for the rotated coefficients. Rank one in D.3.1 requires $|u|^2=b$, $|\beta'-Du|^2=A^2c$, and $h=0$. When $\beta'\ne0$, write $u=(\beta'/|\beta'|)(x+iy)$ to obtain

$$
x=\frac{|\beta'|^2+D^2 b-A^2c}{2D|\beta'|},
\qquad y^2=b-x^2.
$$

Check $h=0$ for the at most two real values of $y$. When $\beta'=0$, first require $A^2c=D^2b$. If $b>0$, check the roots of $D u^3+A\alpha' u+(D^2-A^2)b=0$ on the circle of radius $\sqrt b$. This is $h=0$ multiplied by $Au$. If $b=0$, check $\alpha'=0$ directly.

When all four sites are populated, $k=4$ and $m=5$, so the rank bound for nine measurements is two. With a zero population, at most three population constraints and five lag constraints give the same bound. Hence for feasible readouts, failure of the finite phase test gives minimum rank two. [Rank bound in D.2.2](#sec-ou-appd-square-constraint-rank)

When $c=0$ and $b>0$, the zero population forces row and column $2$ to vanish. Then $\alpha=M_{01}$ and $\beta=M_{13}$. Take the Schur complement at the pivot $b$ of coordinate $1$. The endpoint diagonals become $U=A^2-|\alpha|^2/b$ and $V=D^2-|\beta|^2/b$. The off-diagonal entry becomes $z=M_{03}-\alpha\beta/b$. A common state exists exactly when

$$
U,V\ge0,\qquad \bigl(\delta-\operatorname{Re}(\alpha\beta/b)\bigr)^2\le UV.
$$

The readout fixes the real part of $z$. Its imaginary part can be chosen so that $|z|^2=UV$, giving a complement of rank at most one. Including the pivot $b$ gives rank at most two, with rank one attainable exactly when $U=V=0$. For example, with $A=D=b=1$ and $\alpha=\beta=\delta=0$, the choice $M_{03}=i$ gives a rank-two state with a uniform readout. In $d\ge7$, a uniform readout on the same three-site support also forces $M_{03}$ to vanish, giving minimum rank three. In dimension six, the choice $\alpha=\beta=1$ and $\delta=0$ is infeasible even though all Fourier probabilities $(7,3,1,3,1,3)/18$ are positive. These criteria and witnesses are hand derivations for the finite model.

For mirror-symmetric populations $(a,b,b,a)$ with $a>0$ and $b\ge0$, the first two lag coefficients can be arbitrary complex numbers. Let $R$ reflect the coordinates by $j\mapsto3-j$. The operation $M\mapsto R\bar M R$ both reverses the directed lags and conjugates them, preserving the measured lags and the mirror-symmetric populations. Averaging a common state with its image gives a real symmetric matrix in the basis

$$
\frac{e_0+e_3}{\sqrt2},\quad\frac{e_1+e_2}{\sqrt2},\quad
\frac{i(e_0-e_3)}{\sqrt2},\quad\frac{i(e_1-e_2)}{\sqrt2}.
$$

In the original coordinates, write $x=M_{01}=M_{23}$, $y=M_{02}=M_{13}=\beta/2$, $z=M_{12}=\alpha-2x$, and $\tau=\operatorname{Im}M_{03}$. A common state exists exactly when some complex $x$ and real $\tau$ make the following matrix positive semidefinite.

$$
\begin{pmatrix}
a+\delta & \operatorname{Re}(x+y)& \tau & -\operatorname{Im}(x-y)\\
\operatorname{Re}(x+y)&b+\operatorname{Re}z&\operatorname{Im}(x+y)&\operatorname{Im}z\\
\tau&\operatorname{Im}(x+y)&a-\delta&\operatorname{Re}(x-y)\\
-\operatorname{Im}(x-y)&\operatorname{Im}z&\operatorname{Re}(x-y)&b-\operatorname{Re}z
\end{pmatrix}\succeq0 .
$$

To test rank one, use the at most two endpoint phases with $|v|=1$ and $\operatorname{Re}v=\delta/a$. For $\beta=0$, the test is $|\alpha|=b$. For $\beta\ne0$, it requires $|\beta|\le2\sqrt{ab}$ and at least one candidate with

$$
\alpha v-\bar\beta v^2=b\,\beta/\bar\beta .
$$

The equal-modulus condition of D.3.1 gives this test. With $\lambda^3=v$, the sum of the middle amplitudes in that condition is $\beta\bar\lambda^2/\sqrt a$. Their product is $b$ times the ratio of that sum to its conjugate. Substituting the product into the lag-one equation yields the identity. For $a=b=1$, $\delta=0$, $\alpha=1+i$, and $\beta=i$, the phase $v=i$ passes. With $\omega=e^{2\pi i/3}$, the scalar rows $(1,-\omega,i\omega,-i)$ give a pure-state witness. Changing $\alpha$ to zero excludes both candidate phases, and the Gram rows $(1,0),(0,-i\omega),(i\omega,0),(0,1)$ give a rank-two witness.

If $\alpha,\beta$ are real, a further average with ordinary conjugation permits real $x,y,z$ and $\tau=0$. The two blocks then have diagonals $(a\pm\delta,b\pm z)$ and off-diagonal $x\pm y$. A common state exists exactly when these three intervals intersect. A negative squared radius denotes an empty interval.

$$
\begin{aligned}
&[(\alpha-b)/2,(\alpha+b)/2],\\
&-y-(a+\delta)\ \pm\sqrt{(a+\delta)(a+\delta+b+\alpha+2y)},\\
&y+(a-\delta)\ \pm\sqrt{(a-\delta)(a-\delta+b-\alpha+2y)}.
\end{aligned}
$$

The first interval enforces $|z|\le b$. The other two follow by completing the square in the two determinant inequalities. At $|\delta|=a$, the first interval still enforces both diagonal bounds and the zero-radius interval fixes the corresponding off-diagonal.

Rank one requires endpoint coherence $\gamma=a v$ with $|v|=1$ and $\operatorname{Re}v=\delta/a$. Choose $\lambda^3=v$ and use the phase ramp to rotate $\gamma$ to $a$. The rank-one condition of D.3.1 requires two complex numbers $u,\zeta$ of modulus $\sqrt b$ with

$$
u+\zeta=\beta\bar\lambda^2/\sqrt a,\qquad
u\zeta=\alpha\bar\lambda-\beta\lambda^2.
$$

For $\beta=0$ this gives $|\alpha|=b$. For $\beta\ne0$, two numbers of equal modulus $\sqrt b$ and nonzero sum $s$ have product $bs/\bar s$, and such a sum is possible exactly when $|s|\le2\sqrt b$. Substituting and multiplying by $\lambda^4$ gives $\alpha v-\beta v^2=b$. Thus rank one requires and is attained by $|\beta|\le2\sqrt{ab}$, $\alpha=(\beta+b)\delta/a$, and either $\beta=b$ or $|\delta|=a$. The remaining feasible readouts have minimum rank two.

When $\beta=0$, the feasible range of $\alpha$ simplifies to $[-H(-\delta),H(\delta)]$, where

$$
H(\delta)=
\begin{cases}
b+a-\delta, & b(a+\delta)\ge a(a-\delta),\\
-b\delta/a+2\sqrt{b(a^2-\delta^2)/a}, & b(a+\delta)<a(a-\delta).
\end{cases}
$$

The determinants require $x^2\le\min((a+\delta)(b+z),(a-\delta)(b-z))$. To maximize $\alpha=2x+z$, increase $z$ up to the crossing $z_0=-b\delta/a$ on its left, then maximize $z+2\sqrt{(a-\delta)(b-z)}$ on its right. The maximizer is $z=\max(z_0,b-a+\delta)$, giving $H(\delta)$. Multiplying row $j$ by $(-1)^j$ flips both $\alpha$ and $\delta$, yielding the other endpoint. Convexity fills the interval. For example, with populations $(1,3,3,1)$ and $\delta=0$, the Gram rows $(1,0),(1+i,i),(i,1+i),(0,1)$ attain the upper endpoint $\alpha=4$.

When only lag three remains, any $A,D>0$ and $b,c\ge0$ admit exactly the range $|\delta|\le AD$. The endpoint principal minor excludes larger $|\delta|$. In the feasible range, choose $\gamma=\delta+i\sqrt{A^2D^2-\delta^2}$. Multiplying Gram row $j$ by the $j$th power of a unit phase rotates $\gamma$ to $AD$ and preserves the two zero lags. In the disk criterion of D.3.1, $u=0$ gives residual diagonals $b,c$ and zero off-diagonal entry, giving a realization.

A pure state must have $|\gamma|=AD$. After rotating to $\gamma=AD$, rank one requires $|u|^2=b$, $c=D^2b/A^2$, and $(D^2-A^2)\bar u+D u^2=0$. Thus a pure state exists exactly when $b=c=0$, or when $b,c>0$ and

$$
A^2c=D^2b,\qquad D\sqrt b=|D^2-A^2|.
$$

In the second case the real choice $u=(A^2-D^2)/D$ satisfies the phase equation. All other populations require rank two. For example, $(4,9,9/4,1)$ admits the scalar rows $(2,3,-3/2,1)$ at $\delta=2$. Multiplying row $j$ by $i^j$ then gives the uniform readout $\delta=0$. For $(1,2,2,1)$, the real rows $(1,0),(1,1),(-1,1),(1,0)$ give rank-two witnesses under the same two phase choices. These are hand derivations for the finite model.

### D.3.4 Lag-Two Aliasing and the Rank-Two Bound in Dimension Five {#sec-ou-appd-five-dimensional-fourier}

In $\mathbb Z_5$, lag minus three contributes to lag two. For four consecutive coordinates, the independent nonzero-lag coefficients are $\alpha=M_{01}+M_{12}+M_{23}$ and $\beta=M_{02}+M_{13}+\bar M_{03}$. Conjugation determines the other two. These coefficients and the four diagonal populations give at most eight real constraints. The rank bound in Chapter 8 therefore gives a realization of rank at most two for every feasible readout.

When $c=0$ and $b>0$, put $a=A^2$. Then $\alpha=M_{01}$ and $\beta=M_{13}+\bar M_{03}$. Let $P$ be the Gram principal block on coordinates $0,1$, with diagonal $a,b$ and upper off-diagonal $\alpha$. A positive semidefinite extension requires $P\succeq0$ and an endpoint column $v=(M_{03},M_{13})^{\mathsf T}$ of the form $P^{1/2}u$ with $\|u\|\le D$. Set $\eta=(\operatorname{Re}\beta,\operatorname{Im}\beta)^{\mathsf T}$. A common state exists exactly when $P\succeq0$ and

$$
K=\begin{pmatrix}
a+b+2\operatorname{Re}\alpha&-2\operatorname{Im}\alpha\\
-2\operatorname{Im}\alpha&a+b-2\operatorname{Re}\alpha
\end{pmatrix},\qquad
\begin{pmatrix}K&\eta\\ \eta^{\mathsf T}&D^2\end{pmatrix}\succeq0 .
$$

Here $K=LL^{\mathsf T}$, where $L$ is the real matrix of the map from $u$ to $v_2+\bar v_1$. The positive semidefinite test requires $\eta$ to be in the image of $L$ and its shortest preimage to have norm at most $D$, including when $K$ is singular. If $P$ has full rank, the minimum rank is two. If $P=ss^*$ has rank one, take $s=(A,\bar\alpha/A)^{\mathsf T}$. Rank one occurs exactly when $s_2 z+A\bar z=\beta$ has a solution of modulus $D$. All other feasible readouts have minimum rank two.

For instance, with $A=D=b=1$, $\alpha=0$, and $\beta=7/5$, take $M_{03}=4/5$ and $M_{13}=3/5$ for a rank-two realization. All five Fourier probabilities are positive because the inverse Fourier numerator is bounded below by $3-2|\beta|=1/5$. In dimension six, the same populations and lag-two coefficient would require $M_{13}=7/5$, exceeding the Cauchy–Schwarz bound of $1$. These are hand derivations for the finite model.

For a uniform readout in dimension five, suppose $a=A^2,b,c,d_0=D^2$ are all positive. A pure state exists exactly when $\sqrt{ab},\sqrt{bc},\sqrt{cd_0}$ form a possibly degenerate triangle and

$$
ac+bd_0+bc=ab+cd_0+ad_0.
$$

The three edge phases of a pure state along the coordinate path $0,1,2,3$ are independent. Write $L_1=\sqrt{ab}$, $L_2=\sqrt{bc}$, and $L_3=\sqrt{cd_0}$. Lag one vanishes exactly when these three lengths can close. Remove a common phase and take unit phases $e_1=1,e_2,e_3$ with $L_1+L_2e_2+L_3e_3=0$. Restoring the common phase $\lambda$ gives lag two as

$$
\lambda^2 U+\bar\lambda^3 V,\qquad
U=e_2(\sqrt{ac}+\sqrt{bd_0}\,e_3),\quad
V=\sqrt{ad_0}\,\overline{e_2e_3}.
$$

This vanishes exactly when $|U|=|V|$, in which case choose $\lambda^5=-V/U$. Since $|L_1+L_3e_3|=L_2$ and $\sqrt{ac}\sqrt{bd_0}=L_1L_3$, we have $|U|^2=ac+bd_0+bc-ab-cd_0$. Two positive populations give a single pair whose contribution cannot cancel. For three positive populations, each of the two undirected lag classes forms a five-cycle. The three pairs cannot all belong to one class, so one class contains a single contribution, again ruling out a pure state. A single populated site gives a pure state. The diagonal matrix always gives a uniform readout, so the rank bound above makes two the minimum in all other cases.

For example, $(a,b,c,d_0)=(1,t,1/t,1)$ satisfies the equality for every $t>0$. The triangle condition gives the pure-state interval $[(3-\sqrt5)/2,(3+\sqrt5)/2]$. At $t=1$, with $\omega=e^{2\pi i/3}$, the scalar rows $(1,\omega,\omega,1)$ make both lags vanish directly. These are hand derivations for the finite model.

### D.3.5 Feasibility and the Pure-State Bound in Dimension Four {#sec-ou-appd-four-dimensional-fourier}

In $\mathbb Z_4$, take populations $(a,b,c,d_0)$ and keep the unnormalized Gram matrix $M$. Put $u=M_{02}$ and $v=M_{13}$. The measured lags are $\alpha=M_{01}+M_{12}+M_{23}+M_{30}$ and $\beta=2\operatorname{Re}(u+v)$. Group the even and odd coordinates into pairs and take normalized sums and differences within each pair. Denote the transformed even and odd principal blocks by $P,Q$ and the even-to-odd block by $X$. With $x=\operatorname{Re}\alpha/2$ and $y=\operatorname{Im}\alpha/2$, we have $x=\operatorname{Re}X_{11}$ and $y=\operatorname{Im}X_{22}$, using block indices starting at $1$.

A common state exists exactly when some $u,v$ satisfy $|u|^2\le ac$, $|v|^2\le bd_0$, $2\operatorname{Re}(u+v)=\beta$, and the three real inequalities

$$
\begin{aligned}
m&=P_{11}Q_{11}-x^2\ge0,\\
n&=P_{22}Q_{22}-y^2\ge0,\\
\bigl|xy+\operatorname{Im}(P_{12}\bar Q_{12})\bigr|
 &\le \sqrt{\det P\,\det Q}+\sqrt{mn}.
\end{aligned}
$$

With $P,Q$ fixed, positivity is equivalent to $X=P^{1/2}KQ^{1/2}$ for a contraction $K$, including singular principal blocks. For real $\xi,\eta$, the support function in direction $(\xi,\eta)$ is the trace norm of $P^{1/2}\operatorname{diag}(\xi,i\eta)Q^{1/2}$. The linear image of the contraction ball is compact, convex, and centrally symmetric, so the support inequalities can be squared. The squared trace norm of a two-by-two matrix is the sum of its squared singular values plus twice the modulus of its determinant. Expanding for the two signs of $\xi\eta$ gives two conditions of the form $m r^2+2h rs+n s^2\ge0$ for $r,s\ge0$. Together they yield the displayed inequalities.

The two imaginary parts can be eliminated, leaving a search over the real number $r=\operatorname{Re}u$ with $s=\operatorname{Re}v=\beta/2-r$. Impose $|r|\le\sqrt{ac}$ and $|s|\le\sqrt{bd_0}$ and put

$$
R=\sqrt{ac-r^2},\quad T=\sqrt{bd_0-s^2},\quad
f=(a-c)/2,\quad g=(b-d_0)/2.
$$

The first two quantities $m,n$ depend only on $r,s$. When $m,n\ge0$, the third inequality holds for some allowed imaginary parts exactly when $|xy|\le\sqrt{mn}+\Phi$, where

$$
\Phi=
\begin{cases}
\sqrt{(R^2+f^2)(T^2+g^2)}, & |fg|\le RT,\\
|f|T+|g|R, & |fg|>RT.
\end{cases}
$$

For imaginary parts $u_1,v_1$, the third inequality permits $xy$ in an interval centered at $g u_1-f v_1$ with radius $\sqrt{mn}+\sqrt{(R^2-u_1^2)(T^2-v_1^2)}$. The centers fill an interval, and each permitted interval contains its center, so their union is an interval. Symmetry determines one endpoint from the other. At fixed $|u_1|=t$, Cauchy–Schwarz reduces the maximum defining $\Phi$ to maximizing $|g|t+T\sqrt{R^2+f^2-t^2}$ for $0\le t\le R$. Its unconstrained maximizer lies in this interval when $|fg|\le RT$. In the other case the maximum occurs at $t=R$. The formulas also hold when a radius or coefficient vanishes.

The four populations and three real Fourier constraints give a realization of rank at most two whenever feasible. To test rank one, use the same real search interval with both $P,Q$ of rank at most one. This restricts the imaginary parts to $\pm R$ and $\pm T$. If both blocks are nonzero, write $P=pp^*$ and $Q=qq^*$ and check whether $X=zpq^*$ for some $|z|=1$ gives the prescribed $x,y$. If one block vanishes, the test requires $x=y=0$ and rank one for the other block.

For strictly positive populations and a uniform Fourier readout, a pure state exists exactly when $|(a-c)(b-d_0)|\le4\sqrt{abcd_0}$. Here $x=y=\beta=0$. When both blocks have rank one, the real-linear map from $z$ to $(\operatorname{Re}X_{11},\operatorname{Im}X_{22})$ has a unit vector in its kernel exactly when $\operatorname{Re}(P_{12}\bar Q_{12})=0$. This real part is $(a-c)(b-d_0)/4+\operatorname{Im}u\,\operatorname{Im}v$. Let $r=\operatorname{Re}u=-\operatorname{Re}v$. As $r$ increases from $0$ to $\min(\sqrt{ac},\sqrt{bd_0})$, the absolute product of the imaginary parts decreases continuously from $\sqrt{abcd_0}$ to zero, with either sign available. For example, $(9,9,1,1)$ exceeds the pure-state bound. Taking $u=v=3i$ and a zero even-to-odd block gives a rank-two witness with uniform readout. These are hand derivations for the finite model.

### D.3.6 Unknown independent factors of the complete Cayley law {#ou-cayley-finite-unknown-factors}

`ARGUED` The [complete Cayley law](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#ou-cayley-independent-factor-obstruction) cannot be a sum of two independent fluctuating phases. Nevertheless, every finite harmonic prefix has such a realization, even with symmetric factors. A quantitative lower bound on the spread of both factors changes this conclusion: some finite prefix then separates every allowed independent model. These statements concern scalar addition modulo $2\pi$.

Write $\widehat\sigma(n)=\int e^{in\phi}\,d\sigma(\phi)$ for a probability measure on the circle. The target is the symmetric Li-weighted law $\mu$ with moments $t_n=\widehat\mu(n)$, $t_0=1$, defined in the linked passage. The frozen declaration [D5/S3/Zeros/GRH.riemannHypothesis](lean:D5/S3/Zeros/GRH.riemannHypothesis) puts the zeros on the critical line and hence their Cayley phases on this circle. Its support is infinite with unique accumulation point $0$. All deductions here are written arguments.

**Exact finite feasibility.** For $H\ge1$, put $a_0=b_0=1$, $a_{-n}=\bar a_n$, $b_{-n}=\bar b_n$, and $T_H(a)=(a_{k-j})_{j,k=0}^H$. A complex prefix $c_1,\ldots,c_H$ is the sum-law prefix of two independent circle phases exactly when there exist $a,b$ such that

$$
T_H(a)\succeq0,\qquad T_H(b)\succeq0,\qquad
 a_nb_n=c_n\quad(1\le n\le H).
$$

Necessity follows by integrating polynomial squares and multiplying the two characteristic functions. Conversely, the [finite Toeplitz realization](ch03-s04-s02-four-leg-orthogonal-routes.md#ou-finite-clock-resolution) produces a probability measure for each positive semidefinite matrix with zeroth moment one; take the product of those measures to impose independence. Equivalently use the classical full-circle Vandermonde decomposition in [Yang and Xie, arXiv:1605.02431v3, Theorem 1](https://arxiv.org/pdf/1605.02431v3): a positive semidefinite Toeplitz matrix has an atomic representing measure, unique when the matrix is rank deficient. Their $a(f)a(f)^*$ convention corresponds to our angle $-2\pi f$; diagonal entry one normalizes the masses. No interval-support constraint or full-rank uniqueness is used. If symmetric factors are required, impose real $a_n,b_n$; symmetrizing their representing measures preserves these moments. This criterion includes all consequences of the retained moments, including the existing Fejér-window readings, without imposing any unobserved higher moments. For cosine-only observations impose $\Re(a_nb_n)=c_n$ instead. Arbitrary asymmetric factors can have complex moments even when every reported $c_n$ is real.

A factor is non-Dirac exactly when $|a_1|<1$: equality in $|\int e^{i\phi}d\sigma|\le1$ forces $e^{i\phi}$ to be constant almost surely. Thus both strict inequalities $|a_1|,|b_1|<1$ make the finite feasibility criterion exact for two fluctuating factors too. Positive semidefiniteness alone also allows deterministic factors.

**Why every finite target prefix is ambiguous.** The matrix $T_H(t)$ is positive definite. Its quadratic form is $\int|\sum_{j=0}^H v_j e^{ij\phi}|^2d\mu$; a nonzero polynomial has finitely many roots and cannot vanish on the infinite support of $\mu$. Choose a sufficiently small $0<\varepsilon<\pi/(2H)$ and set

$$
\nu_\varepsilon=\tfrac12(\delta_\varepsilon+\delta_{-\varepsilon}),
\qquad a_n=\cos(n\varepsilon),\qquad
b_n=\frac{t_n}{\cos(n\varepsilon)}\quad(0\le n\le H).
$$

As $\varepsilon\downarrow0$, $T_H(b)\to T_H(t)$, so $T_H(b)$ remains positive definite. Its real moments have a symmetric representing law $\eta_\varepsilon$. Both factors are non-Dirac: $\nu_\varepsilon$ has two distinct atoms, and positive definiteness of the principal two-by-two block gives $|b_1|<1$. Their convolution matches all the retained complex moments exactly. The factors depend on $H$; there is no fixed pair of non-Dirac factors matching every order. In this construction the first factor's spread tends to zero, which is the boundary excluded next.

**A rotation-invariant calibration.** Define $s(\sigma)=1-|\widehat\sigma(1)|\in[0,1]$. Rotation changes the phase of the moment but leaves $s$ unchanged, and $s=0$ exactly for a deterministic phase. Suppose an independent calibration guarantees $s(\nu),s(\eta)\ge\kappa$ for a specified $0<\kappa\le1$. Let

$$
 d_H(\kappa)=\min_{\substack{\nu,\eta\text{ probability measures}\\
 s(\nu),s(\eta)\ge\kappa}}
 \max_{1\le n\le H}|\widehat\nu(n)\widehat\eta(n)-t_n|.
$$

The same minimum is obtained by minimizing $\max_{1\le n\le H}|a_nb_n-t_n|$ over $T_H(a),T_H(b)\succeq0$, $a_0=b_0=1$, and $|a_1|,|b_1|\le1-\kappa$. The feasible set is compact: its coordinates have modulus at most one, its inequalities are closed, and the Toeplitz realization supplies actual factors. The minimum is attained and $d_H$ is nondecreasing in $H$.

Some finite $H$ has $d_H(\kappa)>0$. Otherwise select exact-prefix factors for $H\to\infty$. Weak compactness of probability measures on the compact circle gives a subsequence of both factors converging to $\nu,\eta$. Fourier moments and the spread floor pass to the limit. Every moment of $\nu*\eta$ equals that of $\mu$; uniqueness of circle Fourier coefficients gives $\nu*\eta=\mu$. The support argument in the linked passage then forces one factor to be deterministic, contradicting its positive spread floor. If each hypothesis permits complex moment error at most $e$, their report sets are disjoint whenever $2e<d_H(\kappa)$. At equality the closed error balls can meet at the midpoint of a minimizing pair of moment vectors.

For cosine-only data define $d_H^{\rm cos}$ by replacing the absolute difference with $|\Re(\widehat\nu(n)\widehat\eta(n))-t_n|$. It satisfies $d_H^{\rm cos}\le d_H$, and it too is positive for some finite horizon. To see this, a putative limiting convolution $\rho=\nu*\eta$ would satisfy $(\rho+\rho^-)/2=\mu$, where $\rho^-$ is reflection through zero. Positivity forces $\operatorname{supp}\rho\subseteq\operatorname{supp}\mu$. Its support is infinite, since its symmetrization has infinite support, and it has unique accumulation point $0$. The same support-sum proof forces a deterministic factor. This does not equate the two finite horizons or determine the missing sine moments. With symmetric factors the two criteria coincide. The [two-reference readout](ch02-quaternion-clocks-and-haar-zeros.md#ou-norm17-finite-heading-law-confidence) supplies complex harmonic intervals with its stated calibration and small-denominator costs.

At $\kappa=0$, $(\delta_0,\mu)$ fits every order, so every $d_H(0)=0$. Requiring non-Dirac factors without a fixed positive floor still leaves $d_H$ with infimum zero, by the explicit finite-prefix construction. Floors greater than one are impossible. For each fixed $H$, the constructed factors have two positive spreads, so $d_H(\kappa)=0$ for every $\kappa$ up to their smaller spread. No fixed horizon separates all positive floors.

**The exact one-harmonic boundary.** Put $r=1-\kappa$. The attainable products $a_1b_1$ fill the disk $|z|\le r^2$; each factor first moment fills $|z|\le r$. Since $0<t_1<1$,

$$
 d_1(\kappa)=d_1^{\rm cos}(\kappa)
 =\max\{0,t_1-r^2\},\qquad
 \kappa_*=1-\sqrt{t_1}.
$$

For $t_1\le r^2$, take both first moments equal to $\sqrt{t_1}$, realized by equal masses at $\pm\arccos\sqrt{t_1}$. For $t_1>r^2$, first moments $r,r$ attain the nearest point $r^2$. These examples are symmetric. Thus the first harmonic separates exactly when $\kappa>\kappa_*$; equality is feasible. At $\kappa=1$ both first moments vanish and the distance is $t_1$.

For a rational illustration use the already cited $\gamma_1>14$. Every target angle obeys

$$
\cos\theta_\gamma=1-\frac{2}{1+4\gamma^2}>\frac{783}{785},
\qquad
 d_1(1/500)>\frac{783}{785}-\left(\frac{499}{500}\right)^2
 =\frac{56843}{39250000}>\frac{14}{10000}.
$$

Thus error at most $7/10000$ in each hypothesis's first complex moment, or its cosine alone, leaves disjoint reports. The rational gap is approximately $0.00144823$. The calibration must guarantee the spread floors for both actual marginals after its own uncertainty is included. This is an arithmetic noise illustration, not a measured apparatus calibration.

**What makes a finite noise certificate effective?** Compactness does not give a numerical $H$ or noise radius. For any specified rational $\kappa>0$, arbitrarily accurate certified moment enclosures do give a terminating finite search. At precision $\delta=2^{-j}$ let rational $q_n$ satisfy $|q_n-t_n|\le\delta$ for $n\le H$. Test whether the finite Toeplitz and spread constraints admit

$$
 |a_nb_n-q_n|\le3\delta\quad(1\le n\le H).
$$

Infeasibility certifies distance greater than $2\delta$ from the true target prefix, hence disjoint report sets for per-hypothesis error at most $\delta$. This is finite real polynomial feasibility: express complex coordinates in real and imaginary parts, square moduli, and use all principal minors for positive semidefiniteness. It needs no new moment relaxation. An elementary certificate search can cover the bounded coordinate cube by rational boxes. Discard a box only when interval bounds violate a product constraint, a spread cap, or a Toeplitz quadratic form at a vector with rational real and imaginary parts. When the closed feasible set is empty every point has a strict violation of one such condition, so compactness supplies a finite covering by discardable boxes. Enumerating boxes and vectors eventually finds it. Dovetail the searches over $(H,j)$; at a horizon with $d_H>0$, choosing $\delta<d_H/4$ guarantees infeasibility. For a computable positive nonrational floor, any certified smaller positive rational floor suffices. The cosine version uses real products in the same argument.

The arithmetic inputs can be bounded explicitly. Write $N(U)$ for the positive-zero count with analytic multiplicity and $\lambda_->0$ for a certified lower bound on $\lambda_1$. Given explicit $C,T_0$ with $N(U)\le CU\log(eU)$ for $U\ge T_0$, a complete finite zero enclosure through $T\ge T_0$ gives the uniform moment-tail bound

$$
\left|t_n-\frac1{\lambda_1}\sum_{0<\gamma\le T}
 \frac{m_\gamma\cos(n\theta_\gamma)}{\gamma^2+1/4}\right|
 \le\frac{2C}{\lambda_-}\frac{\log(eT)+1}{T}.
$$

Indeed, partial summation bounds $\sum_{\gamma>T}m_\gamma/\gamma^2$ by $2\int_T^\infty N(U)U^{-3}dU$ after dropping its nonpositive endpoint term; the count bound gives $N(U)/U^2\to0$ at infinity. Integrating $\log(eU)/U^2$ gives $(\log(eT)+1)/T$. Enclose the finite terms, multiplicities and normalization as well; use $z_\gamma=(\rho-1)/\rho$ and $\cos(n\theta_\gamma)=\Re z_\gamma^n$ to avoid any angle-branch ambiguity. The identity $\lambda_1=1+\gamma_{\rm E}/2-\log(4\pi)/2$ supplies a computable normalization: differentiate $\log\xi(s)$ at $s=1$, using $\xi(s)=s(s-1)\pi^{-s/2}\Gamma(s/2)\zeta(s)/2$, $\zeta(s)=(s-1)^{-1}+\gamma_{\rm E}+O(s-1)$ and $\Gamma'(1/2)/\Gamma(1/2)=-\gamma_{\rm E}-2\log2$. For explicit count constants one may use [Trudgian, arXiv:1208.5846v2, Corollary 1](https://arxiv.org/pdf/1208.5846v2), which bounds the difference from $U\log(U/(2\pi e))/(2\pi)+7/8$ by $0.111\log U+0.275\log\log U+2.450+0.2/T_0$ for $U\ge T_0\ge e$. Taking limits from above covers endpoint zeros with full multiplicity. For example, this implies $N(U)\le U\log(eU)$ for $U\ge10$: use $2\pi>6$, $\log\log U\le\log U$, and $7/8+2.450+0.2/10<4$ to bound the count by $(U/6+0.386)\log U+4$, which is smaller than $U\log(eU)$.

This gives effective finite certification conditional on a quantified calibration, certified complete finite zero enclosures and explicit arithmetic error bounds. The frozen RH statement by itself and an unspecified $O(U\log U)$ constant do not constitute a numerical certificate. Apart from the one-harmonic illustration, no horizon or noise margin for an arbitrary calibration has been computed here. The [specified symmetric Lévy-clock tests](ch03-s04-s11-composable-smoothing-windows.md#ou-window-finite-harmonics) retain their own jump-support hypotheses. Scalar convolution here does not identify native bilateral spinor composition or transfer a calibration to a physical instrument.

For any four-site readout with nonnegative populations and positive trace, the one-empty-parity branch with occupied parity populations $c_1,c_2$ is settled directly by $x=y=0$ and $(\beta/2)^2\le c_1c_2$, while with both parities occupied a monic degree-$16$ polynomial in the real even-pair coherence $r$ (formula and tests in the tracking supplement, §3.1) decides pure-state feasibility. Its real roots are tested with $R^2=ac-r^2\ge0$, $s=\beta/2-r$, $T^2=bd_0-s^2\ge0$, $m,n\ge0$, and the original sign equations for the two imaginary parts. The remaining relative phase solves a real-linear system on the unit circle, yielding all isolated pure states and any phase circles. For uniform readout at populations $(9,9,1,1)/20$, every compatible state has trace-norm distance greater than $21/1000$ from every pure state. [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

### D.3.7 Marked minors and route identification {#ou-cayley-marked-route-minors}

A detector can pool phase readings into moments and then take a determinant at selected lags. For a signal law $\mu$, a fixed marker $\nu$ and gain $g$, the mixture $(g\mu+\nu)/2$ gives $G_{jk}=\int z^{j-k}\,d((g\mu+\nu)/2)$, with diagonal $(1+g)/2$. Its quadratic form integrates the squared modulus of a polynomial, so principal minors on finite sets of monomials provide scalar readings. In the examples below, additive error is bounded separately on each raw scalar. Two records admit a common report exactly when each aligned difference is at most twice the error radius, in which case the entrywise midpoint attains it. The spectral input uses classical RH. There is also a separate Lean result for positivity of the circle moment matrix. [Critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) · [Positive semidefiniteness of the circle moment matrix](lean:D5/S3/Weil/TestFunctions/LiCurvatureCriterion.circle_moment_toeplitz_posSemidef)

#### Four marker atoms and the sharp resolution radius {#ou-cayley-four-atom-marker}

`MODEL` In the shared arrival frame $(e_2,-e_1)$ of the octant routes, the broken route applies $z\mapsto iz$ relative to the direct one. Antipodal symmetry makes the odd signal moments vanish. Write the second moment as $m_2=\pm u e^{i\phi}$, using the plus sign on the direct route and the minus sign on the broken route, with $L=1/410\le u\le1$ and $|\phi|\le\beta=\arccos(12/13)$. Each route can fit its own preparation and gain $g\in[a,b]=[0.9899,1.0101]$, held fixed across settings. At each setting choose a marker law for which the distribution of the squared phase $z^2$ is invariant under negation. [Arrival transport on the octant routes](ch03-s04-s18-orthogonal-gate-paths-and-endpoint-readouts.md#orthogonal-octant-frame-routes)

`ARGUED` For odd $k\ge3$ take the $\{0,2,k,k+2\}$ minor. Put $b_j=\int z^j\,d\nu$, $H=b_{k-2}\bar b_k+b_k\bar b_{k+2}$ and $J=b_{k-2}\bar b_{k+2}$. Set $p=1+a$, $d=aL\cos\beta$, $y=aL\sin\beta$ and $v=y/p$. With $X=gm_2$, the orientation-dependent terms in the minor are $(1+g)\operatorname{Re}(HX)/4-\operatorname{Re}(JX^2)/8$. For the reflected corners $X=d+iy,-d+iy$, the half-gap at any marker is at most

$$
r_k=\frac{pd}{4}\max_\nu\bigl|\operatorname{Re}H+v\operatorname{Im}J\bigr|.
$$

At error $r_k$ the corner readings can therefore report their midpoint at every setting, even when earlier reports determine the next marker. Take a marker maximizing the signed expression inside the absolute value, together with its quarter turn, its conjugate, and their composition. The largest absolute difference over these four settings is at least $2r_k$ for any pair of opposing fits. The bound uses $\lvert\operatorname{Re}X\rvert\ge d$ and the sector chord $\lvert\operatorname{Im}X\rvert\ge y-5(\lvert\operatorname{Re}X\rvert-d)$. An error strictly below $r_k$ on every entry distinguishes the routes.

The antipodal square-phase condition decomposes the marker into a mixture of equal-weight pairs $(z,\pm iz)$. The Bessel bound for the moments confines the first-variation maxima for the two kinds of pairs to strictly concave regions, with a unique maximizing pair for each kind. The upper bound for a single square-phase pair is strictly below the value witnessed by a mixture of two pairs. Every optimal marker thus has exactly four atoms in two distinct antipodal square-phase pairs, for every odd $k\ge3$. With at most three atoms at each setting, the error radius drops by at least $2.36\times10^{-18}$ even under adaptive choice of settings. For $k=3$ the rational enclosure is $0.000554353346478140<r_3<0.000554353346478145$.

Rotating the signal and marker together conjugates the Gram matrix by a diagonal unitary. The separation above comes from moving the signal relative to the marker. The corner moments $(\pm12+5i)/5330$ can be made from actual zero phases $(8-i\gamma)/(8+i\gamma)$ with $|\gamma|\le1024$. Start with weights $w_\gamma=(64+\gamma^2)^2\operatorname{sinc}^{10}(\gamma/80)$, where $\operatorname{sinc}(x)=\sin(x)/x$. Use two spline windows of half-width $1/8$ at $\log 2$ and $\log(5/2)$. With $\lambda\in(0,1)$ the ratio of their smooth background values, allocate each weight in proportions $(1\pm r_\gamma)/2$ between the original phase and its quarter turn, where $r_\gamma=[-\cos(\gamma\log2)+\lambda\cos(\gamma\log(5/2))]/(1+\lambda)$. The smooth backgrounds cancel in the full spectral sum, leaving the prime $2$ term. Bounding the tail and normalizing by the truncated weights gives a real second moment greater than $49/20000$. Split the weights between antipodes, mix the resulting law with a quarter-turned copy and rotate into the calibrated sector to reach the desired corners. [First variation, minimax proof and prime-window enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7297148457)

#### Same-setting diagonals and gain drift {#ou-cayley-labelled-gain-diagonals}

`MODEL` Keep the signal sectors and gain interval above. Use one preparation at two settings, now with gain drift $|g_+-g_-|\le\Delta=41/100000$. A common marker puts half its mass at each of $e^{\pm i\pi/4}$. The settings use $\{0,2,5\}$ and $\{0,2,3\}$, each paired with its own diagonal. With $m=m_2$, determinant expansion gives

$$
Y_\pm=B(g_\pm,u)\pm \frac{g_\pm\operatorname{Re}m}{8},
\qquad B(g,u)=\frac{g(1+g)[2+g(1-u^2)]}{8},
\qquad A_\pm=\frac{1+g_\pm}{2}.
$$

`ARGUED` Take $t=a$, $h=a+\Delta$ and $u=L$. Choose the direct moment's real part to be $8[B(h,L)-B(t,L)]/(t+h)=18291842684605349/8118861000000000000$, within the sector. Start both routes from that preparation and use gains $(t,h)$ and $(h,t)$, respectively. The determinants agree setting by setting and the unordered diagonals agree. Each labelled diagonal differs by $41/200000$.

Put $x_0=L\cos\beta$, $C(t,d)=(2t+d)x_0/8-B(t+d,L)+B(t,L)$, and $F(d)=\min\{C(a,d),C(b-d,d)\}$. Compare the routes at the setting where the route of smaller second-moment modulus has a positive signal contribution. If its gain is lower by $d$, its determinant difference is at least $F(d)$ and its diagonal differs by $d/2$. This uses the decrease of $B$ with $u$ and the concavity of $C(t,d)$ in $t$. If its gain is at least as large, the determinant gap is at least $F(0)$. The decreasing $F$ meets the increasing $d/2$ at $0<d_0<\Delta$. The minimum raw distance is attained there, with sharp error radius $R_*=d_0/4\approx7.4895011757683\times10^{-5}$. Take $u=L$, $\phi=\beta$ and use gains $(a,a+d_0)$ and $(a+d_0,a)$, respectively. The entrywise midpoint is reachable at $R_*$. Both examples use the zero preparation with $|\gamma|\le1024$ and the phase calibration above. [Sharp bound and rational enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299475156)

#### Distributional overlap with labelled ports at two stations {#ou-cayley-two-station-tangency}

`MODEL` Four raw scalars can also come from departure and arrival stations. Each route fit shares one antipodal preparation and gain across the stations, with second-moment modulus $r\in[L_0,H_0]\subset(0,1)$ and $g\in[a_0,b_0]$, $a_0>0$. The launch analyzer angle $\theta$ is uniform modulo $\pi$ and independent of the preparation. Register the arrival frame by direct transport and allow the fits separate arrival analyzer slips $\alpha/2,\beta/2$, with $\alpha,\beta\in[\delta_-,\delta_+]\subset(0,\pi/2)$. Rotate the launch signal by $-\theta-\pi/4$ relative to the marker and include the analyzer slip at arrival. The marker is equally weighted at $1,-i$. Keep the labelled $\{0,2,5\}$ and $\{0,2,3\}$ minors at both stations. Their mean is $B(g,r)$ and their half-difference has amplitude $p=gr/8$. The broken route's quarter turn reverses the arrival half-difference.

`ARGUED` The launch and arrival half-differences $(x,y)$ have the forms $(p\cos t,p\cos(t-\alpha))$ and $(q\cos t,-q\cos(t-\beta))$, with $t$ uniform modulo $2\pi$ in each law. In coordinates $(X,Y)=((x+y)/2,(y-x)/2)$ the ellipses have semiaxes $(p\cos(\alpha/2),p\sin(\alpha/2))$ and $(q\sin(\beta/2),q\cos(\beta/2))$. The raw maximum-norm distance is $|\Delta B|+|\Delta X|+|\Delta Y|$. Errors of size at most $\varepsilon$ may depend on the ideal record and be randomized conditionally. The maximum common mass $1-\mathrm{TV}$ of the reported laws equals the mass that can be coupled between ideal records within distance $2\varepsilon$. The matched portion can report the entrywise midpoint.

Let $R$ be the largest ratio of the larger to the smaller amplitude among equal-mean fits, and put $k=\cot(\delta_+/2)$. If $R<k$, intersections can only be transverse and the maximal common mass is $\Theta(\varepsilon)$. If $R\ge k$, tangency is possible and the maximal common mass is $\Theta(\sqrt{\varepsilon})$. At a horizontal contact, let $w,h$ be the horizontal and vertical semiaxes of the smaller ellipse and let $J>h$ be the outer ellipse's vertical semiaxis. Near contact, pairing points at the same ordinate attains the minimum distance. The outer ellipse has the smaller ordinate density there. The horizontal gap grows against $Y^2$ with slope $(w/2)(h^{-2}-J^{-2})$. Shortening the outer horizontal semiaxis by $2\varepsilon$ at constant mean doubles the leading length of the eligible interval in $Y^2$, improving the leading mass coefficient by $\sqrt2$ over fixed tangency. Let $p_*$ be the smallest amplitude that can be paired with $kp_*$ at equal mean, and set $c=\cos(\delta_+/2)$. Using the upper slip bound for both routes attains the optimal leading term $4\sqrt{\varepsilon}/[\pi\sqrt{(p_*c/2)(k^4-1)}]$. With zero error the finite intersections have zero mass. A shared preparation and gain give $R=1$, the transverse regime.

`NUM` Set $[a_0,b_0]=[9/10,1]$, $[L_0,H_0]=[1/3,\sqrt{303/500}]$ and $\tan^2(\delta_+/2)=15/101$. At the upper slip bound take $(g,r)=(9/10,1/3)$ and $(1,\sqrt{303/500})$ for the two routes. Both have mean $1197/2000$ and the ellipses touch on the horizontal axis. Write $w$ for the direct horizontal semiaxis and fix the raw-scalar error at $\varepsilon=10^{-6}w$. For this fixed tangent pair, maximizing over couplings of the reports gives common mass between $191$ and $192$ parts per million. Keep the direct fit, slip and common mean fixed and choose the broken fit whose horizontal semiaxis is $w-2\varepsilon$. For this second fixed pair the coupling maximum lies between $270$ and $271$ parts per million. The preceding asymptotic coefficient optimizes over fits. A conjugate zero pair with $|\gamma|\ge64$, weighted equally with its antipodal copies, gives a real second moment at least $7/8$. Mixtures with a quarter-turned copy supply the required moduli. [Tangency, inward displacement and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7301963605)

#### Unknown gains across original and conjugate acquisitions {#ou-cayley-conjugate-gain-collision}

`MODEL` Use sixth powers of $z=(\rho-1)/\rho$ from the first two zero pairs as labels, with arrival-to-launch ratio $V=u_A\bar u_D$. The original and conjugate acquisitions share one joint table per route with mismatch mass at most $3/4$. Their signals are $e^{i\alpha}V$ and $e^{i\alpha}\bar V$. In acquisition $s$, both polarities share a gain $g_s\in[4/5,1]$. The signal has mass $g_s/2$, and the marker of mass $1/2$ is placed at $+i$ or $-i$. Record all four $\{0,1\}$ minors $R_{s,\pm}$ with both acquisition and polarity labels. For the short routes with and without a right join, use the oriented midpoint of their arrival directions as zero and double the terminal angles. This calibrates the route offsets to $\pm J$, where $0<J<1/10000$. [Short routes with and without the right join](appendix-a-arc-body-transport.md#ou-actual-body-holonomy-transport) · [Prime-power calibration of the first two positive ordinates](ch03-s04-s04-prime-frequency-clock-filters.md#ex-ou-first-two-ordinates-prime-certificate)

`ARGUED` Take $\tan\eta=1/20000$ and use the exact moments $Z^+=0.943+0.04245i$, $Z^-=0.97534+0.04136i$ for $\mathbb E V$ at offsets $\alpha=\pm\eta$. The second conjugate pair alone realizes both moments. Its directed swaps yield $e^{\pm i\omega}$ with $\omega=24\arctan(1/(2\gamma_2))$. For a moment $u+iv$, set $m=(1-u)/(1-\cos\omega)$, assign $(m\pm v/\sin\omega)/2$ to the two swap cells, and split the remaining mass evenly over the diagonal cells. The four entries are nonnegative and $m<3/4$.

Let $U_s$ be the signal mean in acquisition $s$ and $h=1-|Z|^2$. The polarity mean is $M_s=g_s/2+hg_s^2/4$ and the contrast is $d_s=R_{s,-}-R_{s,+}=g_s\operatorname{Im}U_s$. With $k_s=\operatorname{Im}U_s^+/\operatorname{Im}U_s^-$, set $g_s^+=2(k_s-1)/(h^+-h^-k_s^2)$ and $g_s^-=k_sg_s^+$. The fits agree in every $M_s$ and $d_s$, so all four minors coincide exactly. The first diagonals are approximately $0.984827590882$ and $0.998745482950$. Such zero-error collisions can be constructed throughout $0<\tan\eta\le1/9999$. [Exact collision and interval bounds](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7319349579)

One extra exact diagonal $(1+g_1)/2$ gives $g_1$. Use $M_1$ to find $h$ and strict monotonicity of $M_2$ in $g_2$ to recover the second gain. Then $(d_1/g_1+d_2/g_2)/2=\operatorname{Re}Z\sin\alpha$. All label differences have positive cosine, so the sign gives the direction of the offset. This recovery uses exact minors and an exact diagonal.

#### Phase jitter when averaging matrix entries {#ou-cayley-jitter-fourth-harmonic}

`MODEL` On the equal-time routes with common endpoints and actual length, use the common closing arc and oriented endpoint axis to measure the axial transport component. Centering the readings and scaling by $1/100$ gives offsets $-a,+a$ on the one-turn and two-turn routes, where $a=\sqrt{810000/19379421721}/200$. The following applies for $0<a\le10^{-4}$. Use the sixth-power phases $\theta_i$ of the first two zero pairs and write $P_{ij}$ for the ordered coupling. Each route shares its coupling and gain $g\in[4/5,1]$ across the four lags. Each station marginal has total variation at most $\sin(a)/4$ from the nominal Li weights. [Axial difference of the equal-clock routes](appendix-a-arc-body-transport.md#ou-equal-clock-route-frame-details)

Put $m_n=\sum_{ij}P_{ij}e^{in(\alpha+\theta_i-\theta_j)}$ for $\alpha=\pm a$. At lag $n$ add a marker of mass $1/2$ whose $n$th power is $\pm i$. Signal and marker rotate together by $J$ with $|J|\le\pi/6$. The jitter is independent of the labels and has the same law across all four signal settings and marker-only calibrations. Average matrix entries before taking the $\{0,n\}$ minor $D_{n,\pm}$. The attenuation $\kappa_n=|\mathbb E e^{inJ}|^2$ gives

$$
D_{n,\pm}=\frac{(1+g)^2-\kappa_n|gm_n\pm i|^2}{4},
\qquad C_n=\frac{1-\kappa_n}{4},
$$

where $C_n$ is the marker-only minor.

`ARGUED` Equal weights at $J=\pm\pi/6$ give attenuations $(3/4,1/4,0,1/4)$. Order the four labels from largest to smallest phase and start from the product table $P_{ij}=w_iw_j$ of nominal Li weights. Add mass along each directed triangle $(1,2,4)$ and $(2,3,4)$ and subtract the matching mass on its reverse edges. Solve two linear equations to set $\operatorname{Im}m_1=\operatorname{Im}m_2=0$ while preserving both marginals. For $0<a\le0.000033$ the ordinate enclosures ensure positive table entries. For the opposite offset transpose the table to conjugate the moments. All six entries at the first three lags coincide exactly. In the exact example with rational ordinate centers $(14.134725142,21.022039639)$ and $\tan(a/2)=1/61872$, the two labelled entries at the fourth lag exchange distinct values. In general $0\le\cos(3J)$ and $\cos(4J)+1/2\le3\cos(3J)/2$. Taking expectations shows that the real part of the third moment is at least $1/5$ or that of the fourth is at most $-1/5$. Thus $\max(\kappa_3,\kappa_4)\ge1/25$. The law with mass $1/5$ at $0$ and mass $2/5$ at each of $\pm\pi/6$ attains equality.

A measured marker-only value gives $\widehat\kappa_n=1-4\widehat C_n$. Choose $j$ from $3,4$ by the larger estimate and take $L=(1,2,j)$. Choose weights $r_n$ with positive first entry and absolute values summing to one, so that $\sum_{n\in L}r_n\sin(n(\theta_i-\theta_k))$ sums to zero around every directed triangle. The edge sum is then a difference of label potentials, whose expectation depends only on the difference of the marginals. Compute

$$
\sum_{n\in L}\frac{r_n(\widehat D_{n,-}-\widehat D_{n,+})}{\cos(na)\widehat\kappa_n}.
$$

The ordinate enclosures give a noiseless margin greater than $(4/5)\,0.295\sin(a)$ for either choice. With error at most $\varepsilon$ on the signal minors and $\delta$ on the marker-only minors, the statistic's error is at most $2(\varepsilon+2\delta)\,2.39$ under the budget $\varepsilon+2\delta<0.049\sin(a)$. The statistic therefore gives the route sign. For the specified equal-time routes, $\varepsilon+2\delta<1.5839\times10^{-6}$ suffices. The attenuation floor is sharp and the decoding budget is sufficient. [Coupling construction, contrast weights and error enclosures](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7323347608)

#### Keeping one positive marker in a sorted eight-entry record {#ou-cayley-single-tag-contacts}

`MODEL` Take the equal-length waist routes with common endpoints and one or two turns, with leg half-angle tangents $(1/3,3/14)$ and $(1/18,1/21,11/24)$. Choose the mirror placement with the smaller squared pointer separation $17056900/1895470369$. In the ultrastatic product metric, simultaneous departure at the same constant subluminal speed and instantaneous turns give the same arrival time and proper time. Transport the same unit pointer along both routes. Place the analyzer along the difference of the terminal pointers and center it at their midpoint. Calibrate its outputs to $\pm t$, where $t=18/\sqrt{19379421721}$. The exposure offsets require a separate phase-transfer calibration. [Equal-length waist routes and the two mirror pointer separations](appendix-a-actual-normal-frame-dynamics.md#ou-waist-turn-count-by-transport)

Draw $X,Y$ independently from the 24th-power Cayley phases $\pm A_*,\pm B_*$ of the first two zero pairs, with $A_*=48\arctan(1/(2\gamma_1))$ and $B_*=48\arctan(1/(2\gamma_2))$. The weight per sign at ordinate $\gamma_j$ is proportional to $(1/4+\gamma_j^2)^{-1}$. Reduce $h=X-Y$ modulo $\pi$ to $(-\pi/2,\pi/2]$ and put $\kappa=\arctan(1/100)$. Draw $(q_1,q_2)$ uniformly on $[h-\kappa/2,h+3\kappa/2]^2$ subject to $|q_1-q_2|\le D$. Independently draw $(g_1,g_2)$ uniformly on $[4/5,1]^2$ subject to $|g_1-g_2|\le\sigma\le1/5$. At $\sigma=0$ use one shared uniform gain.

Use four synchronized exposures with offsets $t(-1,-1,-1,7)$ and $t(-3,1,1,5)$, respectively. The exposures on each route share its $q_i,g_i$. At exposure angle $\phi$, place masses $g/2$ and $1/2$ at one fourth root each of $e^{i\phi}$ and $ji$, with $j=\pm1$. The $\{0,4\}$ minor is $g(1-j\sin\phi)/2$. Either sort all eight entries or assign an exposure in advance, retain its positive-marker port and sort the other seven. A common report is possible exactly when the maximum aligned difference is at most $2\varepsilon$, with $\varepsilon$ the absolute error allowed on each raw minor.

`ARGUED` Put $H=\pi-2B_*+3\kappa/2$, $V=\sin(2t)$ and $S=V\cos(H-t)$, and choose $D=4t-\arcsin(V+S)$. The sharp radius is $S/5\approx3.320915\times10^{-5}$ for full sorting and all four tag choices. For full sorting let $u,v$ be the sorted lists of four absolute sines on the two routes. Pairing the extreme ranks of the eight entries gives twice the maximum gap as $|g_1-g_2|+\|g_1u-g_2v\|_\infty$. The minimum occurs at just two states, both with gains $4/5$. One is at the upper edge of the positive-lag strip, $(q_1,q_2)=(t+\arcsin(\sin(H-t)\cos(2t)),H)$, where each tagged port keeps its aligned rank. The other is on the zero-lag strip at $(D-3t,-3t)$. There, tagging the second or third exposure preserves the radius $S/5$. Tagging the first or fourth raises the radius for this pair to $(\sin(4t+D)-V)/5\approx7.023169\times10^{-5}$.

Just above the critical radius only neighborhoods of these two contacts contribute. All tags keep their ranks near the first contact, while only the two middle tags do so near the second. The phase sublevel areas at both contacts start quadratically in the excess error. Integrating over a shared gain gives cubic onset, and integrating over a gain strip of fixed positive width gives quartic onset. Across the full range of widths, tagging the first or fourth exposure keeps just the positive-lag contribution, with leading compatibility probability between $0.0075701\%$ and $0.0075704\%$ of the fully sorted probability. This is the probability that the paired draws admit a common report. [Rank contacts and gain-strip integration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7338982887)

### D.3.8 Identifying finite spectra from pair readings and filter responses {#sec-ou-appd-reweighted-pair-readings}

**Recovering a four-point spectrum from reweighted pair readings (`ARGUED`).** In the complete pair observation of §3.2, let $d_k=\Pr(Y-X=k)$ for independent draws from one preparation. On the synthetic frequencies $0,1,2,3$, the weights $p=(1,2,2,4)/9$ and $q=(2,1,4,2)/9$ give the same $(d_0,d_1,d_2,d_3)=(25,14,10,4)/81$. The negative lags follow from $d_{-k}=d_k$. Reflecting $p$ on this support reverses its weights and gives a third sequence. At $t=\pi$, the coherent sum $K_w(t)=\sum_j w_j e^{ijt}$ gives $-1/3$ and $1/3$, respectively. [§3.2](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-2) When weights are assigned to conjugate pairs of actual zeros, [a three-pair short-lag example](appendix-f-finite-cap-heat-traces.md#ou-short-lag-three-pair-heat) shows that almost identical short-window power curves can yield distinguishable quadratic-energy heat readings. The carrier power obtained from a difference law can also quantify error tolerance for coherent measurements. For equal-duration waist routes, [two delayed ports](appendix-a-waist-design-corrections.md#ou-waist-delayed-coherent-ports) with a common frequency origin distinguish the route assignments using four complex readings.

Retain frequency $j$ with probability $2^{j-3}$, then take two independent draws from the retained law. The new weights are $2^jw_j/Z$, where $Z=\sum_j2^jw_j$. Write $e_k$ for the new lag masses. The largest lag comes from the two endpoints alone, so $e_3=8d_3/Z^2$. For $p$ and $q$, $(e_2,e_3)$ equals $(136,32)/2025$ and $(4,2)/81$, respectively. The value of $e_3$ gives $Z=5$ and $4$.

With positive endpoint masses, the next lag gives $x=w_0w_2$ and $y=w_1w_3$ from $x+y=d_2$ and $4x+16y=Z^2e_2$. The ratios $r=y/d_3$ and $s=x/d_3$ give $w_1=rw_0$ and $w_2=sw_3$. Solve $(1+r)w_0+(1+s)w_3=1$ and $(1+2r)w_0+(8+4s)w_3=Z$ for the endpoints. The average tilt factors lie in $[1,2]$ and $[4,8]$, so the two equations are independent. For $p$ this gives $r=2$, $s=1/2$, $w_0=1/9$, $w_3=4/9$, and $K_p(\pi)=-1/3$. [Exact replay and proof for finite spectra](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7298974415)

On a known grid $0,\ldots,n$ with $n\ge1$, assume $w_0w_n>0$ and allow zero interior weights. Fix a known $\rho>1$. For each lag $\ell>n/2$, measure the exact probabilities $d_\ell$ and $e_\ell$ using two independent draws from each law. The original law is $w$ and the tilted law is $\widetilde w_j=\rho^jw_j/Z$, where $Z=\sum_j\rho^jw_j$. The largest lag gives $h=d_n=w_0w_n$ and $Z=\sqrt{\rho^nh/e_n}$. Set $a_i=w_i/w_0$ and $b_i=w_{n-i}/w_n$, so $a_0=b_0=1$.

For $1\le k<n/2$, suppose $a_i,b_i$ are known for $i<k$. At lag $n-k$ the pair from $i$ to $n-k+i$ contributes $h a_i b_{k-i}$ before the tilt and gains a factor $\rho^{n-k+2i}/Z^2$ after it. Thus the known interior products form $P_k(z)=\sum_{i=1}^{k-1}z^i a_i b_{k-i}$. Removing them gives $d_{n-k}/h-P_k(1)=b_k+a_k$ and $Z^2e_{n-k}/(h\rho^{n-k})-P_k(\rho^2)=b_k+\rho^{2k}a_k$. Subtracting the two equations determines $a_k$ since $\rho^{2k}-1>0$. Substitution gives $b_k$.

For odd $n$ the two groups cover the grid. Total mass and tilted mass determine the endpoint weights because every tilt factor on the left is smaller than every factor on the right. For $n=2m$, eliminating the center gives $Z-\rho^m=-Lw_0+Rh/w_0$ for known $L,R>0$. The right side decreases strictly through all real values as $w_0$ runs from zero to infinity, determining all weights. The strictly positive normalized weights form an open $n$-dimensional simplex. If fewer than $n$ continuous scalar measurements distinguished all points, padding their vector with zeros would contradict invariance of domain. For even $n$ the construction attains this bound. For odd $n$ it uses $n+1$ readings. [Reconstruction on every grid span and dimension bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7299293711)

Calibrate the two synchronized equal-length waist routes to reach fractions $5/12$ and $7/12$, respectively, at the midpoint reading. An ordered difference of cosines distinguishes the routes under the specified marginal drift and reading errors when the midpoint and arrival lags persist on at least $99\%$ of trials. [Measurement and derivation](appendix-d-agreement-counts-and-height-reuse.md#ou-waist-ordered-persistent-lag)

#### The two-level half-cycle threshold {#sec-ou-appd-two-level-half-cycle}

**Two levels with an unknown gap (`ARGUED`).** In a synthetic preparation, translate the two frequencies to $0,d$ with $0<d\le W$, and give the upper level probability $p$. Expanding the power $P=|(1-p)+pe^{i\tau d}|^2$ at lag $\tau$ gives $1-P=4p(1-p)\sin^2(\tau d/2)$. [Finite autocorrelation identity](lean:D5/S0/Asymptotics/Interference/FiniteAutocorrelation.finite_autocorrelation_normSq)

Reweight the base probabilities by $e^{-aX}$ and normalize, with $X$ the calibrated frequency and $p$ evaluated at the operating filter rate $a$. Then $\partial_a p=-dp(1-p)$ and the signed reading $Q=-\partial_aP/W$ is $(2p-1)(d/W)(1-P)$. At $d=W,\ \tau W=\pi/2$, both $p=1/4$ and $p=3/4$ give $P=5/8$, while their responses are $-3/16$ and $3/16$, respectively.

Now balance the weights so that $Q$ vanishes at the operating rate. Reduce the gap from $W$ to $W(1-h)$ and write $b=\tau W$. For $0<b<\pi$ the linear term in the power increase is $(b\sin b)h/2$. At $b=\pi$ the increase is $\sin^2(\pi h/2)$, while the centered amplitude at half the lag changes from $\cos(\pi/4)$ to $\cos(\pi(1-h)/4)$, a change of first order in $h$.

Readings can also agree at every integer multiple of the lag. Set $\tau=2\pi/W$. The balanced gaps $W/4$ and $3W/4$ both give $P=1/2,\ Q=0$. The cosines of their gap phases agree at every positive integer multiple of the lag, so both the powers and filter responses coincide. At half the lag their centered amplitudes are $\cos(\pi/8)$ and $\cos(3\pi/8)$, a difference greater than $1/2$. [Two-level half-cycle threshold and independent computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7272926088)

#### Frequency calibration error and the fourth pair moment {#sec-ou-appd-four-frequency-calibration}

**Frequency calibration with four synthetic levels (`ARGUED`).** On a common frequency scale with mean zero, give the four frequencies $\pm1/2,\pm9/16$ equal weights. Lower the smaller magnitude by $1/16$ and raise the larger by $1/16$ to obtain $\pm7/16,\pm5/8$. Give those two pairs total weights $55/102,47/102$, splitting each weight equally between the two signs. For the difference $D=X-X'$ of two independent draws, both preparations give $\mathbb E[D^2]/2=\mathbb E[X^2]=145/512$. With three independent draws, $X_1+X_2-2X_3$ is symmetric about zero in both preparations, so the signed closure reading $\mathbb E[\sin(t(X_1+X_2-2X_3))]$ vanishes at every time.

Both return amplitudes $K(t)=\mathbb E[e^{itX}]$ are weighted sums of cosines. The alternating series bounds the amplitude gap at time $1$ (second minus first) in $(0.0003545008,0.0003545009)$. A fourth pair moment distinguishes the preparations. The polynomial $(X^2-1/4)(X^2-81/256)$ vanishes on the first support and has expectation $287/32768$ under the second preparation. The common second moment makes this expectation equal to the gap in $\mathbb E[X^4]$, which is half the gap in $\mathbb E[D^4]$. [Calibration error derivation and exact computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7275973173)

## D.4 Fourteen- and Fifteen-Site Supports {#sec-ou-appd-fourteen-fifteen}

For sixteen sites whose directed nonzero differences are all distinct, the minimum cyclic dimension satisfies $245\le v_{16}\le255$. Prime-quotient equations exclude $241,242,244$, and integer occupancy lifting of projections from ambient modulus $243$ through modulus $27$ under the projected ambient missing-pair stabilizer excludes $243$. The support $\{1,3,16,25,41,48,62,90,145,146,157,165,217,223,227,253\}$ in $\mathbb Z_{255}$ has $240$ distinct directed differences. [#3814](https://github.com/the-omega-institute/trureturing-books/issues/3814#issuecomment-7338716255)

The smallest cyclic dimension for fourteen sites is $183$. The support $\{0,1,8,24,37,41,59,107,119,128,134,139,153,181\}$ in $\mathbb Z_{183}$ realizes all $14\cdot13$ required differences. For fifteen sites, Gordon's affine backtracking classification gives exactly $\{255\}\cup\{v:v\ge267\}$ as the feasible cyclic dimensions. At the minimum, the support $\{0,13,22,38,45,59,87,142,143,154,162,214,220,224,250\}$ in $\mathbb Z_{255}$ has $210$ distinct directed differences. The following paragraphs record independent local checks of selected moduli in this range. [Gordon, Section III](https://arxiv.org/abs/2408.16721v3) · [#3611](https://github.com/the-omega-institute/trureturing-books/issues/3611#issuecomment-7255525434)

The count already excludes dimensions below $211$ for fifteen sites. In dimension $211$ the missing-difference set is empty. At every nontrivial root in characteristic two, inversion is the $2^{105}$ Frobenius power, so the group-ring identity forces the support polynomial to vanish at every such root. A fifteen-term support polynomial of degree at most $210$ cannot do so. Evaluation at $-1$ excludes $212$ and $214$ by giving nonsquare integers. At $213=3\cdot71$, the two missing differences are $\pm a$. For one of the primes $3,71$ not dividing $a$, the cyclotomic norm has odd valuation at a prime acting as inversion, which is impossible.

For $215$ and $216$, project the group-ring identity to $\mathbb Z_{43}$ and $\mathbb Z_{27}$, respectively. For each missing-difference type, recover every binary occupancy option with finite-field norm equations, then check its integer lifts. All $13$ and $17$ types are impossible. At $217$, the projection to $\mathbb Z_{31}$ leaves only two missing-difference types. One fails the characteristic-three autocorrelation on $\mathbb Z_7$. For the other, a linear combination of projected difference sums forces two identical directed differences in $\mathbb Z_{31}\times\mathbb Z_7$. [Witnesses, group-ring obstructions, and complete finite certificates](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7236858851)

At $218$, the parity classes of a fifteen-site support would have sizes nine and six. The directed differences between the two classes would use all $108$ available odd residues. Projecting to $\mathbb Z_{109}$ and identifying each pair of opposite residues gives a necessary exact cover of $54$ classes by nine rows of size six. An exhaustive search over the $55{,}129$ affine classes of six-site projections with pairwise distinct internal undirected difference classes finds no such cover. [Parity reduction and executable certificate](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237141232)

The next two moduli are also excluded. At $219$, the three residue rows modulo $3$ have sizes $(7,5,3)$, $(7,4,4)$, or $(6,6,3)$. Write the normalized rows in cyclic order as $C,A,B$. Over $\mathbb Z_{73}$, disjointness of $A-C$ and $B-A$ forces $B\cap(A+A-C)=\varnothing$. The three complete enumerations leave just one candidate before the final shift test, and all $73$ shifts give repeated differences. At $220$, parity forces a $6+9$ split. Lifting the autocorrelation counts from modulus $11$ through $22$ to $44$ leaves no occupancy vector after testing $5{,}973{,}000$ candidates in the last lift. [Complete row and occupancy replays](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237283786)

At $221$, the projections modulo $13$ and $17$ give $88{,}867$ possible affine classes for the five omitted difference pairs. The first two moments across the rows leave six systems with a possible subset in every row. In each system, points forced by the row options give a repeated directed difference. At $222$, parity permits only $(10,5)$ and $(9,6)$. After projection to $\mathbb Z_{111}$, neither split admits two rows whose combined collection of within-row unordered point pairs has pairwise distinct undirected circular difference classes. Modulus $225$ is excluded separately. Its balanced three-row case contradicts the sum of all differences congruent to $1$ modulo $3$. The six other size profiles give $93{,}350$ complete candidates after row screening, each with a repeated directed difference. [Modulus 221 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237424635) · [Modulus 222 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237402293) · [Modulus 225 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237431075)

Three further moduli are excluded. At $224$, affine occupancy lifting along $7,14,28,56,112$ leaves a single orbit at $56$, whose $24{,}576$ final lifts all fail. At $226$, parity gives three possible row-size splits. After projection to $\mathbb Z_{113}$, each of the $21{,}328$ pairs passing the internal-distance test has a cross-row difference set $S$ with $S+S=\mathbb Z_{113}$, which prevents every relative shift. At $228$, the projections modulo $19$, $38$, and $76$ leave zero occupancies after the last $7{,}829{,}504$ lifts. [Modulus 224 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237505734) · [Modulus 226 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237532770) · [Modulus 228 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237606610)

Three higher moduli are also excluded. At $232$, lifting occupancies through $29,58,116$ leaves no admissible occupancy modulo $116$. At $234$, the chain $13,39,78$ leaves nine parent classes, and none lifts. At $240$, the chain $15,30,60,120$ leaves one affine class. Three repeated distances give incompatible parity conditions for a lift. [Modulus 232 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237738003) · [Modulus 234 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237977966) · [Modulus 240 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237961827)

## Equally spaced reports at the critical suffix partition {#ou-critical-grid-finite-suffix}

`ARGUED` In the [two-state click model of D.9](appendix-a-window-cutoffs-and-path-memory.md#ou-post-click-prediction), the first images just touch when $r=(1+h^2)/2$ with $0<h<1$, and $A=h^2$. Write the predicted probability as $p=(1+Az)/2$. The two updates on $[-1,1]$ are $F_t(z)=r(z+t)/(1+tAz)$ for $t=\pm1$, dividing that interval into its left and right halves. The depth-$n$ suffix images therefore partition the interval, and their interior endpoints are exactly the images of $0$ under fewer than $n$ updates. With a full history, the minimum worst-case absolute error for $N$ reports is $A/(2N)$. At that radius the $N$ reporting intervals have total length exactly $A$, so they must meet end to end in an equally spaced grid. A finite suffix attains that error if and only if each interior cut $c_j=2j/N-1$ is a suffix endpoint. Then each suffix image fits in a grid cell. A suffix image that straddles a cut extends outside either of the two adjacent reporting intervals.

Replace $r$ by the variable $X$. The endpoints are $U(X)/V(X)$ starting from $0/1$, and one sign $t$ sends numerator and denominator to $X(U+tV)$ and $V+t(2X-1)U$. Thus $U(0)=0,V(0)=1$, and both degrees are at most the word length. For $N\ge3$, if the first two interior cuts occur, $c_2-2c_1=1$ gives $G(r)=0$ for $G=U_2V_1-2U_1V_2-V_1V_2$, with $G(0)=-1$. Reversing the coefficients gives a monic integer polynomial $-Y^{\deg G}G(1/Y)$ with root $1/r$. Hence $1/r$ must be an algebraic integer. A rational reciprocal $1/r$ strictly between one and two cannot meet this condition, which rules out equality for every rational calibration with $N\ge3$. If a word shorter than $n$ hits a nonzero rational cut $a/b$, the nonzero polynomial $bU-aV$ annihilates $r$, so the algebraic degree of $r$ is at most $n-1$. [Integrality and memory depth](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351986199)

`ARGUED` A calibration where four reports require exactly four bits of suffix is $A=(\sqrt{17}-3)/4$. Direct substitution gives $F_+\!\circ F_-\!\circ F_+(0)=(1+A)(3+A)/[2(4+A-A^2)]=1/2$, and reversing all signs gives $-1/2$. Through depth three the only positive interior endpoints are $r,F_+(r),F_+(-r)$. The first two exceed $1/2$ and the last is less than $1/2$. Thus depth four is the first with all three cuts $0,\pm1/2$ for a four-report grid. [A quadratic calibration at depth four](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7349858347)

Calibrations attaining the full-history optimum with a finite suffix are dense for three reports and for four reports. Also dense are calibrations for which the reciprocal retention is a cubic algebraic unit and every nonzero rational interior cut is excluded. [Periodic coding for three reports](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351792391) · [Analytic coding for four reports](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351514654) · [The cubic-unit obstruction modulo two](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7353105373)
