# Appendix D Support Differences and Rank Bounds for Fourier Bases

[Chapter 8 §8.1](ch08-flavor-hierarchy-and-ckm.md#sec-ch08-cyclic-obstruction) uses cyclic differences in the support of the first readout to bound the minimum rank of a shared state. It also characterizes when a second readout can force that rank to equal the support size. Difference sets can attain the resulting dimension threshold. A subset with repeated differences can yield a tighter upper bound.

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

## D.2 Bounds from Subsets (Hand Derivation) {#sec-ou-appd-subsets}

A subset with more collisions can tighten the bound. For nonempty $T\subseteq S$, let $m(T)$ count its distinct nonzero directed differences. Take an extreme point of the feasible set of rank $r$. Its range intersects the coordinate space on $T$ in dimension at least $r-(k-|T|)$. A nonzero invisible Hermitian perturbation on the intersection would violate extremality. Thus the same extreme point satisfies

$$
r\le\min_{\varnothing\ne T\subseteq S}\left(k-|T|+\left\lfloor\sqrt{|T|+m(T)}\right\rfloor\right).
$$

For $S=\{0,1,3,6,9\}$ modulo $12$, the subset $T=\{0,3,6,9\}$ lowers the bound from four to three. There are readouts with a unique shared state of rank three. [Subset bound and explicit witness](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7233048570)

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

When $c=0$ and $b>0$, the zero population forces row and column $2$ to vanish. Then $\alpha=M_{01}$ and $\beta=M_{13}$. Take the Schur complement at the pivot $b$ of coordinate $1$. The endpoint diagonals become $U=A^2-|\alpha|^2/b$ and $V=D^2-|\beta|^2/b$. The off-diagonal entry becomes $z=M_{03}-\alpha\beta/b$. A common state exists exactly when

$$
U,V\ge0,\qquad \bigl(\delta-\operatorname{Re}(\alpha\beta/b)\bigr)^2\le UV.
$$

The readout fixes the real part of $z$. Its imaginary part can be chosen so that $|z|^2=UV$, giving a complement of rank at most one. Including the pivot $b$ gives rank at most two, with rank one attainable exactly when $U=V=0$. For example, with $A=D=b=1$ and $\alpha=\beta=\delta=0$, the choice $M_{03}=i$ gives a rank-two state with a uniform readout. In $d\ge7$, a uniform readout on the same three-site support also forces $M_{03}$ to vanish, giving minimum rank three. In dimension six, the choice $\alpha=\beta=1$ and $\delta=0$ is infeasible even though all Fourier probabilities $(7,3,1,3,1,3)/18$ are positive. These criteria and witnesses are hand derivations for the finite model.

## D.4 Fourteen- and Fifteen-Site Supports {#sec-ou-appd-fourteen-fifteen}

The smallest cyclic dimension for fourteen sites is $183$. Fourteen sites need $14\cdot13$ distinct nonzero differences, and the support $\{0,1,8,24,37,41,59,107,119,128,134,139,153,181\}$ in $\mathbb Z_{183}$ realizes them all. For fifteen sites, the smallest dimension lies in $[223,255]$. The upper witness in $\mathbb Z_{255}$ is $\{0,13,22,38,45,59,87,142,143,154,162,214,220,224,250\}$, with $210$ distinct directed differences.

The count already excludes dimensions below $211$ for fifteen sites. In dimension $211$ the missing-difference set is empty. At every nontrivial root in characteristic two, inversion is the $2^{105}$ Frobenius power, so the group-ring identity forces the support polynomial to vanish at every such root. A fifteen-term support polynomial of degree at most $210$ cannot do so. Evaluation at $-1$ excludes $212$ and $214$ by giving nonsquare integers. At $213=3\cdot71$, the two missing differences are $\pm a$. For one of the primes $3,71$ not dividing $a$, the cyclotomic norm has odd valuation at a prime acting as inversion, which is impossible.

For $215$ and $216$, project the group-ring identity to $\mathbb Z_{43}$ and $\mathbb Z_{27}$, respectively. For each missing-difference type, recover every binary occupancy option with finite-field norm equations, then check its integer lifts. All $13$ and $17$ types are impossible. At $217$, the projection to $\mathbb Z_{31}$ leaves only two missing-difference types. One fails the characteristic-three autocorrelation on $\mathbb Z_7$. For the other, a linear combination of projected difference sums forces two identical directed differences in $\mathbb Z_{31}\times\mathbb Z_7$. [Witnesses, group-ring obstructions, and complete finite certificates](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7236858851)

At $218$, the parity classes of a fifteen-site support would have sizes nine and six. The directed differences between the two classes would use all $108$ available odd residues. Projecting to $\mathbb Z_{109}$ and identifying each pair of opposite residues gives a necessary exact cover of $54$ classes by nine rows of size six. An exhaustive search over the $55{,}129$ affine classes of six-site projections with pairwise distinct internal undirected difference classes finds no such cover. [Parity reduction and executable certificate](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237141232)

The next two moduli are also excluded. At $219$, the three residue rows modulo $3$ have sizes $(7,5,3)$, $(7,4,4)$, or $(6,6,3)$. Write the normalized rows in cyclic order as $C,A,B$. Over $\mathbb Z_{73}$, disjointness of $A-C$ and $B-A$ forces $B\cap(A+A-C)=\varnothing$. The three complete enumerations leave just one candidate before the final shift test, and all $73$ shifts give repeated differences. At $220$, parity forces a $6+9$ split. Lifting the autocorrelation counts from modulus $11$ through $22$ to $44$ leaves no occupancy vector after testing $5{,}973{,}000$ candidates in the last lift. [Complete row and occupancy replays](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237283786)

At $221$, the projections modulo $13$ and $17$ give $88{,}867$ possible affine classes for the five omitted difference pairs. The first two moments across the rows leave six systems with a possible subset in every row. In each system, points forced by the row options give a repeated directed difference. At $222$, parity permits only $(10,5)$ and $(9,6)$. After projection to $\mathbb Z_{111}$, neither split admits two rows whose combined collection of within-row unordered point pairs has pairwise distinct undirected circular difference classes. Modulus $225$ is excluded separately. Its balanced three-row case contradicts the sum of all differences congruent to $1$ modulo $3$. The six other size profiles give $93{,}350$ complete candidates after row screening, each with a repeated directed difference. [Modulus 221 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237424635) · [Modulus 222 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237402293) · [Modulus 225 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237431075)

Three further moduli are excluded. At $224$, affine occupancy lifting along $7,14,28,56,112$ leaves a single orbit at $56$, whose $24{,}576$ final lifts all fail. At $226$, parity gives three possible row-size splits. After projection to $mathbb Z_{113}$, each of the $21{,}328$ pairs passing the internal-distance test has a cross-row difference set $S$ with $S+S=mathbb Z_{113}$, which prevents every relative shift. At $228$, the projections modulo $19$, $38$, and $76$ leave zero occupancies after the last $7{,}829{,}504$ lifts. [Modulus 224 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237505734) · [Modulus 226 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237532770) · [Modulus 228 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237606610)

Three higher moduli are also excluded. At $232$, lifting occupancies through $29,58,116$ leaves no admissible occupancy modulo $116$. At $234$, the chain $13,39,78$ leaves nine parent classes, and none lifts. At $240$, the chain $15,30,60,120$ leaves one affine class. Three repeated distances give incompatible parity conditions for a lift. [Modulus 232 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237738003) · [Modulus 234 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237977966) · [Modulus 240 replay](https://github.com/the-omega-institute/trureturing-books/issues/1676#issuecomment-7237961827)
