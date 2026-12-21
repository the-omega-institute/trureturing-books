# Finite-station native Gram constraints

## Sharp four-station RH error for one native preparation

`ARGUED` Let $K$ be the complete corrected RH spectral kernel, $M=K(0)>0$, and take four equally spaced stations $0,h,2h,3h$. Set
$$
\delta_k(h)=1-K(kh)/M,\qquad k=1,2,3,
\qquad \Delta(h)=\delta_1(h)+\delta_2(h)-\delta_3(h).
$$
For every sufficiently small $h>0$, the optimal maximum signed Gram-entry error among trajectories of three original native gates from one common unit quaternion preparation is exactly
$$
\boxed{\ \varepsilon_{\mathrm{native},4}(h)=\frac{\Delta(h)}3=\frac{M-K(h)-K(2h)+K(3h)}{3M}\ }.
$$
The same optimum holds if every successive step may use an arbitrary word of original native gates. The minimum is attained by the fixed original address sequence $(2002,210,39)$ under one fixed physical mount, with all six minor arcs strictly regular. The exact cusp expansion gives
$$
\varepsilon_{\mathrm{native},4}(h)\sim\frac{3\log3-2\log2}{6M}h>0.
$$
Thus the finite native carrier has an exact four-station obstruction on the $h$ scale. The unrestricted four-station Gram data can be realized by real quaternions. The three-dimensional tangent carrier of the native gate family realizes the leading $h\log(1/h)$ path-distance term exactly.

### Reduction to a finite tetrahedral orbit

Write $A_h=h\log(1/h)/(2M)$. The local corrected-kernel cusp implies
$$
\delta_k(h)=kA_h-\frac{h}{2M}k\log k-\frac{c_0h}{M}k+O(h^2),
$$
uniformly for $k=1,2,3$ with the fixed cusp coefficient $c_0$. In particular $\delta_k/A_h\to k$ and $\Delta(h)=(3\log3-2\log2)h/(2M)+O(h^2)>0$ for sufficiently small $h$.

The left and right factors of every native word belong to the finite group of 24 Hurwitz units. Their adjoint rotations on the imaginary three-space form the tetrahedral rotation group $A_4$, represented by the even coordinate permutations with an even number of coordinate sign changes. Consider any sequence $h_j\downarrow0$ of four-station native configurations with error $O(h_j)$. Passing to a subsequence fixes all three cumulative left and right factors $L_i,R_i$ for $i=1,2,3$ and gives convergence of the initial unit quaternion to a unit $Q_*$. Put $L_0=R_0=1$. The overlaps tend to one, so all four states converge to $Q_*$ and hence $L_iQ_*=Q_*R_i$. Writing the preparation as $Q_*U_j$ with $U_j\to1$, the successive states become
$$
 Q_i(j)=Q_*R_iU_jR_i^*,\qquad \xi_j=\operatorname{Im}U_j,\qquad S_i=\operatorname{Ad}_{R_i}|_{\mathbb R^3}\in A_4.
$$
Their signed normal deficits are exactly
$$
 d_{ik}(j):=1-\langle Q_i(j),Q_k(j)\rangle=\tfrac12\|(S_i-S_k)\xi_j\|^2.
$$
Let $F$ be the common fixed subspace of $S_0,S_1,S_2,S_3$. The linear map $x\mapsto((S_i-I)x)_{i=1,2,3}$ has kernel $F$ and a positive norm lower bound on the unit sphere of $F^\perp$ whenever that complement is nonzero. The deficits depend only on the projection of $\xi_j$ onto $F^\perp$, and $d_{0i}=O(A_{h_j})$ bounds the norm of that projection by $O(\sqrt{A_{h_j}})$. Passing to another subsequence, its scaling by $1/\sqrt{A_{h_j}}$ converges to a vector $\nu\in F^\perp$. Since $h_j/A_{h_j}\to0$, the limiting orbit points $S_i\nu$ satisfy
$$
 \tfrac12\|(S_i-S_k)\nu\|^2=|i-k|.
$$
The three successive increments have length $\sqrt2$ and are pairwise orthogonal by the squared-distance polarization identities. Thus these four points have a three-dimensional affine span. As each $S_i$ preserves $F^\perp$, one must have $F=\{0\}$. In this case $\xi_j/\sqrt{A_{h_j}}\to\nu$ itself.

### Classification of every leading orbit

Write $e_i=S_i\nu-S_{i-1}\nu$ for $i=1,2,3$. The equal norms of all four orbit points and the orthogonal increments give $\nu\cdot e_i=-1$ for each $i$. They span three-space, so
$$
\nu=-(e_1+e_2+e_3)/2,\qquad S_3\nu=-\nu,\qquad \|\nu\|^2=3/2.
$$
Only a diagonal coordinate half-turn in the tetrahedral group has a nonzero $-1$ eigenspace. Conjugation by any signed coordinate permutation normalizes $A_4$, so choose coordinates with $S_3=D=\operatorname{diag}(-1,-1,1)$ and $\nu/\|\nu\|=(a,b,0)$, $a,b\ge0$. Its dot products with the two intermediate unit orbit points must be $1/3$ and $-1/3$, and their mutual dot product must be $1/3$. If one of $a,b$ were zero, the possible products would be $0,\pm1$, so both are positive.

An intermediate point with the same zero coordinate as $(a,b,0)$ has dot product in $\{\pm1,\pm(a^2-b^2)\}$. An intermediate point with a shifted zero coordinate has dot product $\pm ab$. If one intermediate point is in the original coordinate plane and the other has a shifted zero, the necessary equations $|a^2-b^2|=1/3$ and $ab=1/3$ contradict $(a^2+b^2)^2=(a^2-b^2)^2+4a^2b^2=1$. If both remain in the original plane, the four points have affine span at most two. Both must therefore have shifted zeros and $ab=1/3$. They cannot share the same shifted zero coordinate since then their mutual dot product has magnitude $1$ or $|a^2-b^2|=\sqrt5/3$, neither equal to $1/3$. Swapping the first two coordinates if necessary fixes distinct underlying cyclic permutations in the displayed order. The signs and determinant-one condition then force
$$
 S_1(x,y,z)=(s z,x,s y),\qquad S_2(x,y,z)=(-y,-s z,s x),\qquad s\in\{-1,1\}.
$$
The common reflection of the third coordinate makes $s=1$ and again normalizes the group. Thus every leading orbit is conjugate by a signed coordinate permutation to the single prototype
$$
S_0=I,\qquad S_1(x,y,z)=(z,x,y),\qquad S_2(x,y,z)=(-y,-z,x),\qquad S_3(x,y,z)=(-x,-y,z).
$$
Its normalized leading vectors are $(a,b,0),(0,a,b),(-b,0,a),(-a,-b,0)$ with $a^2+b^2=1$, $ab=1/3$. This classification accounts for every native word trajectory with error $O(h)$ in a sequence of arbitrarily short stations.

### Exact lower bound in the prototype

For the prototype let the actual imaginary vector be $(x,y,z)$, write $T=x^2+y^2$ and $B=xy$. Its six signed deficits satisfy the exact identities
$$
\begin{aligned}
d_{01}=d_{23}&=T+z^2-B-(x+y)z,\\
d_{12}&=T+z^2-B+(x+y)z,\\
d_{02}&=T+z^2+B+(y-x)z,\\
d_{13}&=T+z^2+B+(x-y)z,\\
d_{03}&=2T.
\end{aligned}
$$
Let $m_1=T+z^2-B$, $m_2=T+z^2+B$, $a_1=|(x+y)z|$ and $a_2=|(x-y)z|$. If the maximum overlap error is at most $\varepsilon$, the pairs of opposing deviations from $m_1$ and $m_2$ yield
$$
|m_1-\delta_1|\le\varepsilon-a_1,\qquad |m_2-\delta_2|\le\varepsilon-a_2,\qquad |2T-\delta_3|\le\varepsilon.
$$
This follows from $\max(|u+v|,|u-v|)=|u|+|v|$. Since $m_1+m_2-2T=2z^2$, we obtain
$$
\Delta(h)\le 3\varepsilon-a_1-a_2+2z^2.
$$
Suppose for arbitrarily short positive $h$ a native preparation had $\varepsilon<\Delta(h)/3$. Its error would be $O(h)$, so a subsequence has the finite-orbit reduction and leading classification above. After the fixed coordinate conjugation, $z/\sqrt{A_h}\to0$ while $x/\sqrt{A_h}$ and $y/\sqrt{A_h}$ both have nonzero limits. Thus eventually $|z|\le\max(|x|,|y|)$, giving
$$
a_1+a_2=2\max(|x|,|y|)|z|\ge2z^2.
$$
The preceding exact bound then forces $\varepsilon\ge\Delta(h)/3$, a contradiction. Therefore no trajectory in the finite native word carrier has smaller error for any sufficiently short positive $h$.

### Exact attainment by three original native letters

Take the real unit quaternion $Q_*=-i$. Each gate's left factor is the conjugate of its right factor by $Q_*$, so $Q_*$ is their common fixed point. The prototype's successive rotations $S_1$, $S_2S_1^{-1}$ and $S_3S_2^{-1}$ arise from the following original positive-scalar two-sided factors.

| Address | Left factor | Right factor |
|---|---|---|
| 2002 | $(1+i-j-k)/2$ | $(1+i+j+k)/2$ |
| 210 | $(1+i+j+k)/2$ | $(1+i-j-k)/2$ |
| 39 | $(1-i+j-k)/2$ | $(1-i-j+k)/2$ |

For a given sufficiently small $h>0$, set
$$
 T_*=(\delta_3+\Delta/3)/2,\qquad B_*=(\delta_2-\delta_1)/2,
$$
choose positive $x,y$ satisfying $x^2+y^2=T_*$, $xy=B_*$, put $z=0$, and take $w=\sqrt{1-T_*}$. Such values exist because $T_*\sim3A_h/2$, $B_*\sim A_h/2$ and hence $0<B_*<T_*/2<1/2$ for sufficiently small $h$. Apply the three displayed original gates to the mounted preparation $Q_*(w,x,y,0)$. The four states are precisely $Q_*(w,S_i(x,y,0))$ in the prototype. Their deficits equal
$$
 d_{01}=d_{12}=d_{23}=\delta_1-\Delta/3,\qquad d_{02}=d_{13}=\delta_2-\Delta/3,\qquad d_{03}=\delta_3+\Delta/3.
$$
The maximum signed Gram error is exactly $\Delta/3$, which attains the proved lower bound. At every mounted vertex the physical scalar height has absolute value at most $\sqrt{T_*}$. All six overlaps tend to one and are positive at sufficiently short $h$. The normalized minor chord's height has squared magnitude at most $2T_*$, which becomes strictly less than $1/2$. Thus all six corresponding actual inverse-Gauss minor arcs are strictly regular under this same mount.

The exact replay `rh-four-station-native-replay.py` checks the original letter addresses and left/right factors, the four normalized leading sign classes and their conjugation to the prototype, its six deficit forms, and the equal-ripple attainment formulas. Its proof of the four leading classes complements the analytic exclusion of the other possibilities above. The replay and algebraic record are stored in `rh-four-station-native-audit/`.

## Classification of four-station leading path data in a native orbit

`ARGUED` Let $0=z_0<z_1<z_2<z_3=1$ be four normalized times, with positive gaps $a_i=z_i-z_{i-1}$ for $i=1,2,3$. For the complete RH kernel set $A_H=H\log(1/H)/(2M)$ and $G_{ij}(H)=K(H(z_i-z_j))/M$. Consider the best maximum entrywise Gram error $e_{\mathrm{word}}(H,z)$ over a single initial unit quaternion and cumulative original native gate words at the three subsequent stations. Then the normalized error satisfies
$$
e_{\mathrm{word}}(H,z)/A_H\longrightarrow0
$$
for a fixed strict partition if and only if the three gap ratios are one of
$$
1:1:1,\qquad 1:2:1,\qquad 2:1:1,\qquad 1:1:2.
$$
With exactly one original native letter between each pair of consecutive stations, the sole allowed strict ratio is $1:1:1$. For all other strict ratios the leading Gram error is a positive multiple of $A_H$. These classifications concern the leading-order error, whereas the separate spectral obstruction determines subsequent orders.

### Uniform reduction to tetrahedral quadratic forms

The cusp gives
$$
1-G_{ij}(H)=A_H(z_j-z_i)+O(H),\qquad i<j,
$$
uniformly on the closed normalized station simplex by continuity of $x\log x$ at zero. The possible cumulative native word operators belong to the finite bilateral Hurwitz group. A fixed tuple of these operators $S_i(Q)=l_iQ\bar r_i$, $S_0=I$, either has a common fixed unit quaternion or the continuous function $\max_i(1-\langle Q,S_i(Q)\rangle)$ has a positive minimum on the unit sphere. Among the finitely many tuples in the latter class that minimum has a positive uniform lower bound. The constant station choice is available with conjugation words and realizes an $O(A_H)$ error. Hence sufficiently short optimal tuples must have a common fixed unit quaternion $Q_*$. In coordinates $Q=Q_*z$ with imaginary part $v$ of $z$, their deficits are exactly
$$
D_{ij}(v)=\tfrac12\|(R_i-R_j)v\|^2,\qquad R_i=\operatorname{Ad}(r_i),\quad R_0=I.
$$
The $R_i$ are tetrahedral rotations. The eight positive-scalar half-unit generators generate all twelve adjoint rotations, as verified by the exact group replay. Thus every tetrahedral tuple is available using conjugation words, by taking words for its successive relative rotations.

For a normalized partition define
$$
E_{\mathrm{word}}(z)=
\min_{\substack{R_0=I,\ R_1,R_2,R_3\in A_4\\ y\in\mathbb R^3}}
\max_{i<j}\left|\tfrac12\|(R_i-R_j)y\|^2-(z_j-z_i)\right|.
$$
Here $A_4$ denotes the twelve tetrahedral rotation matrices. The minimum exists and a minimizer can be uniformly bounded over all partitions. In fact for any fixed tuple, let $W$ be the common fixed subspace of its rotations. All its deficit forms depend only on the component in $W^\perp$. The sum of its three forms $D_{0i}$ is positive definite on $W^\perp$, unless that space is zero. Comparing with $y=0$ gives objective at most one. Any candidate in this sublevel has $\sum_iD_{0i}(y)\le6$, so the positive definite form bounds $\|y\|$ after projection to $W^\perp$. There are only finitely many tuples, giving a uniform bound and compact sublevel minimization.

The physical unit sphere imposes $\|v\|\le1$. With $v=\sqrt{A_H}y$ the bound just established ensures this restriction is satisfied by the minimizing $y$ for all sufficiently short $H$. Conversely each physical preparation in the common-fixed tuple gives a candidate for $E_{\mathrm{word}}$ after rescaling. Thus
$$
e_{\mathrm{word}}(H,z)/A_H=E_{\mathrm{word}}(z)+O(1/\log(1/H))
$$
uniformly on the closed station simplex. With one native letter per interval, use the same minimum restricted to tuples for which each relative rotation $R_i R_{i-1}^{-1}$ has order three. Every native letter's right factor has this adjoint order, and each order-three tetrahedral rotation is represented by a native positive-scalar half-unit. All such tuples are therefore available with conjugation of one letter per interval. The same uniform proof applies to the restricted minimum $E_{\mathrm{letter}}$.

### Necessary gap ratios

Suppose $E_{\mathrm{word}}(z)=0$ for a strict partition. Put $x_i=R_i y$. Then
$$
\tfrac12\|x_i-x_j\|^2=z_j-z_i\qquad(i<j).
$$
The three consecutive increments are nonzero and mutually orthogonal. This follows from the path additivity of the squared distances by expanding the squared norm of the sums of consecutive increments. Consequently the four points are affinely independent. They all lie on the sphere of radius $\|y\|$ about zero. The midpoint $(x_0+x_3)/2$ is equidistant from all four points, since the three orthogonal increments give each point a sum of independently signed half-increments relative to that midpoint. The circumcenter is unique by affine independence, so $x_3=-x_0$.

Since $x_0=y\ne0$ and $R_3y=-y$, $R_3$ has order two. In the standard quaternion imaginary coordinates the twelve tetrahedral rotations are the signed cyclic permutations of the three coordinates with an even number of sign reversals. The three rotations of order two are the nonidentity diagonal sign rotations. A cyclic change of coordinates places the fixed axis of $R_3$ on the third coordinate. Diagonal sign rotations then let us write $x_0=(a,b,0)$ with $a,b\ge0$. Its orbit consists of arbitrary signs of the two nonzero entries of
$$
(a,b,0),\qquad (0,a,b),\qquad (b,0,a).
$$
If one of $a,b$ is zero, the orbit is contained in the six signed coordinate-axis points. Since $x_0,x_3$ are opposite, the two distinct intermediate points must both be orthogonal to $x_0$, and their inner product after normalization is at most zero. They cannot satisfy the required squared-distance addition. Thus $a,b>0$.

Write
$$
r^2=a^2+b^2,\qquad k=ab/r^2,\qquad \delta=(a^2-b^2)/r^2,
$$
so $0<k\le1/2$ and $\delta^2+4k^2=1$. Define the three normalized dot products
$$
A=x_0\cdot x_1/r^2,\quad B=x_1\cdot x_2/r^2,\quad C=x_0\cdot x_2/r^2.
$$
The three consecutive deficits are $r^2(1-A)$, $r^2(1-B)$ and $r^2(1+C)$. Their sum must be $2r^2$, the endpoint deficit, so
$$
A+B-C=1,\qquad a_1:a_2:a_3=(1-A):(1-B):(1+C).
$$
Call the zero-coordinate plane of $x_0$ the original plane and the other two planes shifted planes.

If both intermediate points lie in distinct shifted planes, all three normalized dot products belong to $\{k,-k\}$. The only possible value one for $A+B-C$ requires $A=B=k$, $C=-k$, $3k=1$, because $k\le1/2$. It gives the equal ratio.

If both intermediate points lie in the same shifted plane then $A,C$ belong to $\{k,-k\}$, and $B$ belongs to $\{\delta,-\delta,-1\}$ by distinctness. If $A-C\le0$ the equality is impossible since $B<1$. It therefore requires $A=k$, $C=-k$, $B=1-2k$. The last term is nonnegative and must equal $|\delta|$. Squaring gives $1-4k^2=(1-2k)^2$, hence $k=1/2$, $\delta=0$, and the ratio $1:2:1$.

If $x_1$ lies in the original plane and $x_2$ in a shifted plane, $A$ belongs to $\{\delta,-\delta\}$ since $x_1$ is distinct from both endpoints. The other two dot products belong to $\{k,-k\}$. Since $A<1$, the equality forces $B=k$, $C=-k$ and $A=1-2k=|\delta|$. Again $k=1/2$, $\delta=0$, and the ratio is $2:1:1$. Path reversal gives $1:1:2$ when the order of the planes is reversed. Finally both intermediate points in the original plane contradict affine independence. This exhausts all strict leading zeros.

An order-three rotation acts by a nontrivial cyclic permutation of the coordinate planes. All these configurations have exactly two nonzero coordinates at each station. Thus a single native letter cannot connect stations in the same zero-coordinate plane. Each of the three asymmetric cases has a consecutive pair in a common plane. The equal-ratio case has no such pair.

### Explicit sufficiency, word addresses and regularity

For $1:1:1$, use $a=(3+\sqrt5)/2$, $b=1$ and the four points
$$
(a,b,0),\quad (0,a,b),\quad (-b,0,a),\quad (-a,-b,0).
$$
For $1:2:1$, $2:1:1$, and $1:1:2$, use respectively
$$
\begin{aligned}
&(1,1,0),\ (0,1,1),\ (0,-1,1),\ (-1,-1,0);\\
&(1,1,0),\ (-1,1,0),\ (-1,0,1),\ (-1,-1,0);\\
&(1,1,0),\ (1,0,-1),\ (1,-1,0),\ (-1,-1,0).
\end{aligned}
$$
Each configuration lies in one tetrahedral orbit with the stated normalized squared-distance ratios. Dividing the coordinates of that configuration by $\sqrt{2}r$ makes its endpoint deficit $\tfrac12\|x_3-x_0\|^2$ equal one. Thus each attains zero for the corresponding leading minimization.

Use the fixed mount of left multiplication by $\bar i$ and prepare the scaled imaginary vector $\sqrt{A_H}x_0$ in the unit quaternion chart. The following exact original native word addresses realize the successive desired rotations on the quaternion before that mount, conjugated to the mounted carrier. Each parenthesized list is the chronological word for one interstation segment.

| Gap ratios | First word | Second word | Third word |
|---|---|---|---|
| $1:1:1$ | $(2002)$ | $(210)$ | $(39)$ |
| $1:2:1$ | $(2002)$ | $(15,210)$ | $(770)$ |
| $2:1:1$ | $(15,39)$ | $(143)$ | $(39)$ |
| $1:1:2$ | $(770)$ | $(210)$ | $(15,39)$ |

The replay verifies all pairwise squared-distance identities and the word actions using exact rational and quadratic arithmetic. This mount conjugates the native left factor by a coordinate unit, preserving the original eight positive-scalar one-sided factors. All reached states, including intermediate word states, remain within $O(\sqrt{A_H})$ of $\bar i$, so their scalar heights are $O(\sqrt{A_H})$ and pairwise overlaps tend to one. On every prescribed nontrivial minor arc the squared scalar height is bounded by $2\max(a_0^2,b_0^2)/(1+P)$ for endpoint heights $a_0,b_0$ and overlap $P>0$. The arcs therefore lie in the strict physical regular belt for sufficiently short $H$. The target overlaps on these four-station witnesses have uniform error $O(H)$.

Finally the minimum $E_{\mathrm{word}}(z)$ is the distance to a fixed set of matrices in the maximum-entry norm, and hence depends continuously on $z$. The same holds for $E_{\mathrm{letter}}$. On any compact subset of the strict normalized simplex disjoint from the corresponding classified zero set, the minimum of this continuous positive function is strictly positive. The uniform short-limit formula gives a corresponding positive lower bound proportional to $A_H$ for all sufficiently short horizons. This includes arbitrary variation of the clock gaps within such compact subsets.

## Sharp native four-station minimax for nonuniform gap ratios

`ARGUED / CERT` Use the same corrected full RH kernel $K$, mass $M=K(0)$ and positive loss $U=M-K$. For three consecutive positive station gaps $h(g_1,g_2,g_3)$ let $m_{ij}$ be the corresponding pairwise separation in units of $h$, and let $e_g(h)$ be the minimum possible maximum absolute error of the six Gram entries using one unit-quaternion preparation and three arbitrary finite native words as chronological blocks. For the nonuniform leading-admissible ratios there are sharp next-order laws

$$\begin{aligned}
e_{(1,2,1)}(h)&=\frac{h}{2M}\left[\frac{12}{7}\log(4/3)+o(1)\right],\\
e_{(2,1,1)}(h)=e_{(1,1,2)}(h)&=\frac{h}{2M}\left[\frac45\log4+o(1)\right].
\end{aligned}$$

In particular all three patterns have strictly positive native error throughout some sufficiently short positive interval, even with arbitrary finite words. The projective absolute-overlap model has the same sharp asymptotics.

Write $L=\log(1/h)$ and $\alpha=1/(2M)$. The target pair deficits have expansion $U(mh)/M=\alpha h[mL-m(\log m+2c_0)]+O(h^2)$ for the finitely many fixed pair lengths $m$. As in the equal-station theorem, finiteness of the native Hurwitz action group localizes any sequence of $O(h)$ errors along $h\to0$ to fixed cumulative actions admitting a common fixed preparation $Q_*$. In coordinates $Q=Q_*(w+v)$ their action on imaginary vectors is by tetrahedral rotations $R_i$, with $R_0=I$. The exact native deficit forms are

$$q_{ij}(v)=\tfrac12\|(R_i-R_j)v\|^2.$$

The four rotations are distinct because each target deficit is asymptotic to a positive multiple of $hL$. Their common invariant subspace is zero since four distinct tetrahedral rotations cannot share a fixed nonzero vector. Thus the sum of the three forms $q_{0j}$ is positive definite and $v=O(\sqrt{hL})$. Passing to a subsequence, $u=v/\sqrt{\alpha hL}$ converges to $u_0$ with $q_{ij}(u_0)=m_{ij}$.

The consecutive increments $R_i u_0-R_{i-1}u_0$ are an orthogonal basis with squared lengths $2g_i$, by the additive leading squared distances. The equal vertex radii imply that the first vertex is minus one half of the sum of these increments, and the final vertex is its negative. Hence $R_3$ is a tetrahedral half-turn. Signed-coordinate permutation conjugation normalizes the tetrahedral rotation group and permits $R_3=D=\operatorname{diag}(-1,-1,1)$ and $u_0=(x,y,0)$ with $x,y\ge0$.

The exact finite replay `rh-four-station-nonuniform-minimax/replay.py` enumerates $R_1,R_2$ among the twelve signed cyclic-coordinate permutations with positive sign product. The six leading equations are linear in $(x^2,y^2,xy)$. For both patterns their only consistent triples are $(1,1,\pm1)$. Thus sign normalization gives $u_0=(1,1,0)$ and exactly four normalized rotation schedules for each pattern. They are the conjugates of the following prototypes by swapping the first two coordinates and reflecting the third coordinate. Define $P(x,y,z)=(z,x,y)$, $Q(x,y,z)=(-z,-x,y)$, $E=\operatorname{diag}(-1,1,-1)$ and $T(x,y,z)=(-y,-z,x)$. Use rotations $(I,P,Q,D)$ for $1:2:1$ and $(I,E,T,D)$ for $2:1:1$. The associated leading vertices are respectively

$$(1,1,0),(0,1,1),(0,-1,1),(-1,-1,0),\qquad (1,1,0),(-1,1,0),(-1,0,1),(-1,-1,0).$$

In pair order $(01,12,23,02,13,03)$ the derivatives of the exact homogeneous quadratic deficit maps at $u_0$, on perturbations $(X,Y,Z)$ and with $S=X+Y$, are

$$\begin{aligned}
J_{121}(X,Y,Z)&=(S-2Z,4X,S-2Z,3S,3S,4S),\\
J_{211}(X,Y,Z)&=(4X,S+2Z,S-2Z,3S,4Y,4S).
\end{aligned}$$

Both maps have rank three and all normalized schedule conjugates have the same respective tangent images. Since $q(u)-q(u_0)=O(1/L)$ for a sequence with $O(h)$ error, full column rank and the quadratic Taylor expansion imply $\|u-u_0\|=O(1/L)$. The secondary residual in units $\alpha h$ is therefore $J(L(u-u_0))+(m_{ij}(\log m_{ij}+2c_0))_{ij}+O(1/L)$. Homogeneity gives $Ju_0=2(m_{ij})_{ij}$, so the shared linear cusp coefficient $c_0$ is absorbed by a radial perturbation. The sharp coefficient is the maximum-norm distance from $(-m_{ij}\log m_{ij})_{ij}$ to the corresponding tangent image. Compactness of the finite schedules gives a lower bound for the full native minimax through these localizations. Conversely every tangent vector $Jz$ is attained asymptotically by $u_h=u_0+(z-c_0u_0)/L$, $v_h=\sqrt{\alpha hL}u_h$, $w_h=\sqrt{1-\|v_h\|^2}$ and the displayed reachable rotations.

For $1:2:1$, the pair lengths are $(1,2,1,3,3,4)$. Given $S$, choose $Z=S/2$, $X=-\log2/2$ and $Y=S-X$, exactly matching the length-one and length-two correction rows. The remaining maximum error is $\max(|3S+3\log3|,|4S+4\log4|)$. Every perturbation is bounded below by this maximum from the corresponding rows. Its minimum has opposite equal errors at $S=-(3\log3+4\log4)/7$ and equals $(12/7)\log(4/3)$.

For $2:1:1$ the pair lengths are $(2,1,1,3,2,4)$. Averaging the two length-one errors and the two length-two errors gives the lower bound $\min_S\max_{j=1,2,3,4} j|S+\log j|$. It is attained for fixed $S$ by $Z=0$ and $X=Y=S/2$. The first and fourth terms give the lower bound $(4/5)\log4$ with equality at $S=-(4/5)\log4$. At this point the middle two errors lie strictly below the bound, using the exact integer inequalities $4^4>3^5$ and $4^8<3^{15}$ for the length-three comparison. Reversal of the station order gives $1:1:2$ with the same arbitrary-word optimum.

For explicit attainment take diagonal bilateral factors $r$ on both sides from the eight original half-units. Their adjoint rotations, and their six-prime addresses from the original signed-component rule, give the following chronological blocks, with one Gram station after each block.

| Gap pattern | Original address blocks |
|---|---|
| $1:2:1$ | $(30030)$, $(1,14)$, $(462)$ |
| $2:1:1$ | $(1,65)$, $(2145)$, $(65)$ |

Exact multiplication recovers the stated cumulative rotation matrices. Each normalized leading schedule contains a half-turn step, between its second and third stations for $1:2:1$ and between its first and second stations for $2:1:1$. Each individual native letter localized at a common fixed preparation has order-three adjoint rotation, so the half-turn needs at least two letters. Thus four total letters are minimal with three nonempty blocks and the displayed words attain this bound. The phase-sign lifts in the projective model make all pairwise overlaps positive near the common limit, reduce its error to signed Gram error, and preserve membership in the finite enlarged Hurwitz action group. This establishes the stated projective version and exact short-interval exclusion. [Original six-prime address](lean:D5/S3/Quantum/AURICOmega/HurwitzPrimeRegisterSplice.address)


The same sharp upper constructions admit the fixed physical mount of left multiplication by $\bar i$. Conjugate each diagonal left factor by $\bar i$ while retaining its right factor. This permutes the original six-prime addresses, and the mounted chronological blocks are $(2002),(15,210),(770)$ for $1:2:1$ and $(15,39),(143),(39)$ for $2:1:1$, verified in the supplementary exact replay. All intermediate word states approach $\bar i$, with scalar heights $O(\sqrt{hL})$ and overlaps tending to one. The normalized minor arcs therefore have squared height bounded by twice the maximal squared endpoint height and are strictly regular for sufficiently short $h$.

### Height obstruction for two body-metric right joins anywhere in the regular belt {#ou-rh-belt-double-right-heights}

For either short RH schedule, the exact product-Gram repair cannot preserve all four spectral heights while keeping both body-metric right joins, even with a freely chosen initial height. The infimum of the spectral inverse-Gram height deficit is asymptotic to $3\log 2/(4\ell)$ on the comparable schedule. On the thin schedule the minimum is asymptotic to $e^2/18$. Here $e=1-K(T)/M$, $\ell=\log(1/a)$, and the paths are the inverse-Gauss images of minor normal arcs. [The two schedules and the waist case](appendix-a-native-rh-spectral-realization.md#ou-rh-waist-double-right-heights)

In the adapted frame $Q_0,E_1,E_2,E_3$, write the unit height axis as $(k_0,k_1,k_2,k_3)$. The joining height derivatives are $D_1=-s_1k_0+c_1k_1,k_2$ and $D_2=-s_2(c_1k_0+s_1k_1)+c_2k_2,k_3$. The body-metric condition is $D_1k_2=D_2k_3=0$. It restricts the axis to four planes. The conditions $D_1=D_2=0$, $D_1=k_3=0$, and $k_2=k_3=0$ each force the tangent part $(k_1,k_2,k_3)$ asymptotically onto a single coordinate axis. The regular belt gives $|k_0|<1/\sqrt2$.

The inverse-Gram deficit is one minus the required spectral height energy. In the normalized chord coordinates the initial row and column of the Gram difference are $o(1/\ell)$. Both Grams tend to identity, so the same bounds apply to the inverse difference, with the leading sign reversed. Each increment diagonal of the spectral Gram minus the repair Gram is $H/\ell+o(1/\ell)$, with $H=3\log 2/2$ on the comparable branch and $H=\log2$ on the thin branch. Thus on the three planes just listed the deficit is $H(1-k_0^2)/\ell+o(1/\ell)$ uniformly.

The fourth plane has $k_2=D_2=0$, exactly the condition that both interior heights vanish. On the comparable branch its tangent increment form on $(k_1,k_3)$ has common diagonal $H$ and off-diagonal $3\log 3-5\log 2$. This off-diagonal entry is half the outer-pair coefficient in the unnormalized increment form. Its magnitude is less than $H/2$, and $h_1=0$ gives $k_0=O(\sqrt e)$. Thus the fourth plane has a deficit strictly larger at leading order than $H/(2\ell)$. To attain the sharp comparable infimum asymptotically, take $k_2=k_3=0$ and $k_0=1/\sqrt2-C\sqrt e$ for a fixed sufficiently large $C$. The total normal path angle is $O(\sqrt e)$ and bounds the possible height gain, so the entire mounted path stays inside the belt.

For the fourth plane on the thin branch use the Schur complement over the two zero interior heights. Reversal diagonalizes it on the symmetric and antisymmetric endpoint directions. With spectral outer, crossed, and middle overlaps $p=K(a)/M$, $q=K(a+b)/M$, $w=K(b)/M$ and direct overlap $c=1-e$, the two eigenvalues are $\sigma_\pm=1\pm c-(p\pm q)^2/(1\pm w)$. The product repair, with outer overlap $u$, middle $v$, crossed $uv$ and $c=u^2v$, has both eigenvalues equal to $1-u^2$.

The symmetric difference is $\sigma_+-(1-u^2)=2(u^2-p^2)+O(e^3)>0$, since $u-p\sim(\log2)e/(2\ell)$. The antisymmetric difference is exactly $u^2(1-v)-(p-q)^2/(1-w)$. The thin cusp has $1-w\sim1-v\sim e^3/16$ and $(p-q)/(1-w)\to1/3$, so this difference is asymptotic to $8(1-v)/9$. For a unit mounted axis the spectral height deficit is the weighted average of the two deficits $(\sigma_\pm-(1-u^2))/\sigma_\pm$. The symmetric deficit has order $1/\ell$, while the antisymmetric one is asymptotic to $e^2/18$. The latter is attained by $h_0=-h_3=\sqrt{(1-u^2)/2}$ and $h_1=h_2=0$, a regular mounting since all heights and normal angles tend to zero. The other three planes have larger deficits of order $1/\ell$.

### Signed Spin of a waist-start one-join route {#ou-rh-waist-one-join-spin}

Fix signed normal endpoints $A,D$ with overlap $c\in(0,1)$, and let $f$ be the unit height axis with $f\cdot A=0$. Set $s=\sqrt{1-c^2}$, $n=(D-cA)/s$, $H=f\cdot D$, $h=H/s$, and assume $0<|h|<1$. In the oriented tangent frame at $A$ put $m=(f-hn)/\sqrt{1-h^2}$, $u=m\times n$ and $\gamma=h/\sqrt{1-h^2}$. Write the signed Spin return of $A\to B\to D\to A$ as $(w,\mathbf v)$ with positive scalar part and set $S=\mathbf v/w$. A positive acute split $x=A\cdot B,\ y=B\cdot D$ has the same direct reset clock exactly when $xy=c$. This equality makes the two normal tangents at $B$ orthogonal. For $B$ in the regular belt the inverse-Gauss metric makes them orthogonal in the body precisely when the first or second tangent has zero height derivative. The respective conditions are $f\cdot B=0$ and $f\cdot B=H/y$.

The attainable one-join returns have $S\cdot n=0$. Write $q=S\cdot u$, $p=S\cdot m$. The first-angular and second-angular orders have the respective exact descriptions
$$
\begin{array}{c|c|c}
 & q & \text{range of }y\\ \hline
\text{first angular} & -\gamma(y-c)/(1+y) & c<y\le\sqrt{1-H^2}\\
\text{second angular} & \gamma(1-y)/(y+c) & \sqrt{c^2+H^2}\le y<1 .
\end{array}
\qquad
p=\pm\sqrt{\frac{(1-x)(1-y)}{(1+x)(1+y)}-q^2},\quad x=c/y.
$$
For sufficiently short spans this describes the entire set because every acute split and both minor arcs stay in the regular belt. The sign of $q/\gamma$ determines the order. With $b=|q/\gamma|$, the inverse split is $y=(c+b)/(1-b)$ in the first order and $y=(1-cb)/(1+b)$ in the second. The sign of $p$ then distinguishes the reflected waypoints except at a zero radicand, where they coincide.

To verify the formulas, identify $A$ with the unit quaternion $1$. Write the imaginary part of $B$ as $an+v$, with $a=(y-cx)/s$ and $v\perp n$. The triangle Hamilton factor has projective vector
$$
S=\frac{s\,v\times n}{1+x+y+c},\qquad
s^2|v|^2=(1-x^2)(1-y^2).
$$
In the two orders the coefficient $v\cdot m$ is $(f\cdot B-ha)/\sqrt{1-h^2}$ with the two prescribed values of $f\cdot B$. Substitution gives $q$ and the stated radicand. The respective inequalities $H^2\le 1-y^2$ and $H^2\le y^2-c^2$ are exactly nonnegativity of that radicand. They also follow by intersecting the split circle with the required height. This construction gives both signs of $p$.

For the comparable RH repair let $e=1-c$ and $(r_1,r_2,r_3)=(1/4,1/2,1/4)$ be the limiting fractions of squared normal leg angles. Take one of the six waist body-right mounts with height axis $\pm E_j$. The least relative principal angle from this repair to any jointly right one-join route with the same signed endpoints and direct clock is asymptotic to $C_j e$, where
$$
C_1=C_3=0.185898435442381\ldots,\qquad C_2=0.310053043823842\ldots .
$$
Here is an exact definition of the coefficients. Let $a=1-h_0^2$ and $\gamma_0=|h_0|/\sqrt a$, where $h_0^2=r_j$. Let $\mathcal E_j$ be the ellipse centered at $(\gamma_0 a/2,0)$ with semiaxes $(\gamma_0 a/2,\sqrt a/2)$. Set $z_1=z_3=(\sqrt3/4,\sqrt6/8)$ and $z_2=(0,3/(4\sqrt2))$. Then
$$
C_j=\sqrt{1/32+\operatorname{dist}(z_j,\mathcal E_j)^2}.
$$
Indeed, scale the projective triangle coordinates by $2/e$. With $X$ the squared angular leg angle divided by $2e$, the limit is $q=\pm\gamma_0 X$, $p=\pm\sqrt{X-X^2/a}$ for $0\le X\le a$. The exact feasibility endpoints converge and the coordinate formulas converge uniformly after parametrizing each interval by its fractional position. The closed limiting set consists of the two reflected ellipse boundaries. The same limit applies to the infimum over positive splits since the endpoints with a zero-length leg are limits of positive splits.

In the same scaling, the four-station projective vector tends to
$$
(\sqrt{r_2r_3},-\sqrt{r_1r_3},\sqrt{r_1r_2}),\qquad
n\to(\sqrt{r_1},\sqrt{r_2},\sqrt{r_3}).
$$
This follows by splitting the loop into two triangles based at $A$ and using their cross-product numerators. Its axial coordinate has magnitude $1/(4\sqrt2)$. Its other coordinates, after reflections of the two transverse axes, are the stated $z_j$. For the target with nonnegative $q$, the positive ellipse is at least as close as its reflected copy. If the center and semiaxes of that ellipse are $(q_0,0)$ and $(A_1,A_2)$, write $k=z_j-(q_0,0)$. The target lies outside. Its nearest point has displacement $(A_i^2 k_i/(A_i^2+\lambda))_i$ from the center, where $\lambda>0$ is the unique root of $\sum_i A_i^2 k_i^2/(A_i^2+\lambda)^2=1$. The root is unique by strict decrease. The strictly convex squared distance plus $\lambda$ times the defining ellipse constraint attains its minimum there, which proves the distance formula. The relative principal angle is $2|\Delta S|(1+o(1))$ uniformly as all returns tend to identity, giving the factor $e$.

For the thin RH repair with equal outer angles $\alpha$ and middle angle $\beta\asymp\alpha^3$, take the middle height axis $\pm E_2$. The sharp least relative principal angle is $\alpha\beta/2+o(\alpha\beta)$. To prove this, put $\epsilon=\beta/\alpha$ and use $E_1,E_2,E_3$ as the oriented basis. For positive height axis the imaginary parts of the three successive vertices are
$$
(\sin\alpha,0,0),\quad
(\sin\alpha\cos\beta,\sin\beta,0),\quad
(\sin\alpha\cos\beta\cos\alpha,\sin\beta\cos\alpha,\sin\alpha).
$$
The two triangle factor formulas give a smooth extension of the target projective vector divided by $\alpha^2$ to $(\alpha,\epsilon)=(0,0)$. On $\alpha=0$ the vector is $(\epsilon,-1,\epsilon)/4$, while $n=(1,\epsilon,1)/\sqrt{2+\epsilon^2}$. Reflection of $E_2$ sends $\epsilon$ to $-\epsilon$. As a result the target's $u$-coordinate is odd and its $m$-coordinate is even in $\epsilon$. In the smooth extension the limiting $u$-coordinate vanishes for every small $\epsilon$, and the axial coordinate has derivative $1/(4\sqrt2)$ there at $\epsilon=0$. Thus the unscaled $u$-coordinate is $o(\alpha\beta)$, the axial coordinate has magnitude $\alpha\beta/(4\sqrt2)+o(\alpha\beta)$, and the $m$-coordinate differs by $O(\beta^2)$ from its exact balanced value at $\beta=0$.

Every competitor at distance $O(\alpha\beta)$ must have an asymptotically balanced split, since its leading transverse radius must attain the balanced maximum. Here $h\sim\beta/(\sqrt2\alpha)$, so its forced $|q|$ is $\alpha\beta/(4\sqrt2)+o(\alpha\beta)$ in either order. The axial and $u$ gaps give the lower bound. For the upper bound take $x=y=\sqrt c$, feasible in both orders, and choose the matching sign of $p$. The change of $c$ from $\beta=0$ is $O(\beta^2)$. The loss of $|p|$ from the balanced radius is $O(q^2/\alpha^2)=O(\beta^2)$. This gives the matching angle. The argument uses the fixed signed endpoints and the shared height axis throughout.

For either outer height axis the sharp angle is $\alpha\beta/(2\sqrt2)+o(\alpha\beta)$. The axial lower bound is unchanged. At $\epsilon=0$ the balanced shortcut is at the feasibility endpoint with $p=0$. It uses the second-angular order for $E_1$ and the first-angular order for $E_3$. Under reflection of $E_2$, the target's $q$ is even and $p$ is odd in $\epsilon$ because the height axis is now fixed by the reflection. The target's $q$ therefore moves by $O(\beta^2)$ and its $p$ is $O(\alpha\beta)$. At the continuing feasibility endpoint, $q$ also changes by $O(\beta^2)$, since $c$ and $H$ are even in $\epsilon$. In the appropriate order use $X=(1-\cos(\text{angular leg angle}))/(1-c)$ as the split variable. The radicand for $p^2$ divided by $\alpha^4$ has a simple zero at the feasibility endpoint uniformly for small $\alpha,\epsilon$. Indeed, its smooth extension at $\alpha=\epsilon=0$ is $(X-2X^2)/4$, with derivative $-1/4$ at $X=1/2$. Moving $X$ inward by $O(\epsilon^2)$ attains the target's exact $p$ with the appropriate sign. The $q$ coordinate then still agrees to $O(\beta^2)$. Thus the axial gap gives the full leading coefficient for both outer mounts.

### Actual zero addresses that distinguish one and two waist joins {#ou-rh-waist-one-join-prime-panel}

Keep the same signed endpoints, height axis and direct reset clock as above. Calibrate the two instruments in a common frame with third axis $n$ along the signed departure chord. A common roll of the two instruments about $n$ is free. This rotates the registered difference without independently rotating the routes relative to the height axis. Let $U=w\mathbf v=S/(1+|S|^2)$ for a signed Spin lift $(w,\mathbf v)$. Write $d=|U_{\mathrm{double}}\cdot n|$ and let $g$ be the least transverse norm of $U_{\mathrm{double}}-U_{\mathrm{single}}$ over the two acute split orders. Every single-join return has zero axial coordinate. The full odd collision radius is exactly
$$
\Phi(d,g)=\begin{cases}
2d&g\le d,\\
d+\sqrt{2g^2-d^2}&g>d .
\end{cases}
$$
Indeed at transverse norm $G$ a common roll gives $(G\cos\psi,G\sin\psi)$. The four signed corners and the three doubled coordinates from $5,12,18,19,13,22,142$ give the exact envelope $\max(2|X|,2|Y|,2d,|X|+|Y|+d)$. Minimizing over rotations gives $\Phi(d,G)$ by balancing the larger doubled transverse term against the corner term when $G>d$. Monotonicity in $G$ allows minimization over the split. [Actual zero rows and collision convention](appendix-g-matched-clock-prime-readouts.md)

For comparable legs, $2d/e\to 1/(4\sqrt2)$ and $2g/e$ tends to the distance from the target to the corresponding ellipse above. For the outer height axes this distance is $0.0575172000\ldots<1/(4\sqrt2)$. For the middle height axis it is $0.2547212005\ldots>1/(4\sqrt2)$, and the full radius divided by $e$ tends to $0.2453244652\ldots$. The strict inequalities also follow geometrically. For an outer axis the point with $X=3/5$ on the positive ellipse lies at distance less than $1/(4\sqrt2)$. For the middle axis the maximum ordinate is $1/(2\sqrt2)$, attained only at the nonzero abscissa $1/4$. The target's ordinate exceeds that maximum by $1/(4\sqrt2)$.

For the thin branch let $\epsilon=\beta/\alpha$. On both outer axes $g=O(\beta^2)=o(d)$ by the split that matches the transverse $m$ coordinate. On the middle axis the leading transverse and axial gaps agree, and the strict comparison at the next scale is
$$
g=d\left(1-\frac34\epsilon^{2/3}+o(\epsilon^{2/3})\right),
\qquad
\frac12-\frac{\tau_{\rm angular}}{-\log c}
=\left(\frac12+o(1)\right)\epsilon^{2/3}
$$
for every transverse minimizer. Here $\tau_{\rm angular}$ is the log clock of the leg whose height derivative vanishes at the join.

To see the correction, put $L=-\log c\sim\alpha^2$ and $\delta=1/2-\tau_{\rm angular}/L$. In the middle mount $d=L\epsilon(1+O(L+\epsilon^2))/(4\sqrt2)$. The target $u$ coordinate is $O(Ld)$ because its normalized extension is even in $\alpha$, odd in $\epsilon$ and vanishes at $\alpha=0$. The magnitude of its $m$ coordinate differs from the balanced triangle radius at the same $c$ by $O(L\epsilon^2)$ by the even reflection parity and the exact match when $\beta=0$. In either split order the exact rational $q$ formula therefore gives a weighted $u$ discrepancy of magnitude $d(1-2\delta+O(L+\epsilon^2))$ uniformly near $\delta=0$. Near that split the matched sign of $p$ minimizes the discrepancy.

The squared projective radius of the triangle is
$$
\rho^2=\tanh\!\left(\frac L2(1/2-\delta)\right)
        \tanh\!\left(\frac L2(1/2+\delta)\right).
$$
Its weighted radius is $\rho/(1+\rho^2)$. The loss from the balanced weighted radius is $L\delta^2(1+O(L^2+\delta^2))/2$ by the even Taylor expansion in $\delta$. Passing to the magnitude of the $m$ coordinate adds only $O(L\epsilon^2)$, since the weighted $u$ coordinate is $O(L\epsilon)$ and the radius is of order $L$. Thus the squared transverse gap divided by $d^2$, evaluated at $\delta=k\epsilon^{2/3}$, is
$$
1+\epsilon^{2/3}(-4k+8k^4)+o(\epsilon^{2/3}),
$$
uniformly for bounded $k$. The estimate uses $L=o(\epsilon^{2/3})$, which holds because $\beta\asymp\alpha^3$.

Every minimizing split tends to balance at leading order because its transverse vector must approach the maximal balanced radius in scale $L$. If $|\delta|/\epsilon^{2/3}$ were unbounded along such a split, the squared $m$ discrepancy divided by $d^2$ would be at least a constant times $\delta^4/\epsilon^2$. This dominates the possible improvement of order $|\delta|+L+\epsilon^2$ in the squared $u$ term. It contradicts the upper bound from $\delta=\epsilon^{2/3}/2$, which is feasible in both orders because $H=o(\sqrt{1-c^2})$. The expansion on the bounded scale now applies. The quartic $-4k+8k^4$ has unique global minimum $-3/2$ at $k=1/2$. Taking the square root proves both correction formulas.

On both outer axes and on the thin middle axis, the single address $142$ attains the exact full radius $2d$ for the odd and paired raw panels. Its two gate factors are a pure axial quaternion and the identity, so the even term vanishes. Choose a transverse-minimizing split and roll its transverse difference onto the first coordinate. All other row types then have odd half-gap at most $\max(2g,d+g)$. The margin to $2d$ is at least $d-g$. The even half-gap is $O(e\|U_{\mathrm{double}}-U_{\mathrm{single}}\|)=O(ed)$ uniformly over the finite gate family. This follows by differentiating the even trace in the chart $U$, where its derivative vanishes at the identity. The margin dominates the even term, including on the thin middle axis since $e\asymp L=o(\epsilon^{2/3})$.

The shortest exact prefix on these three cases is $142$, since the same rolled witness gives a strictly smaller radius on every earlier prefix. On either outer axis, $142$ is also the shortest prefix at leading order. On the thin middle axis, the shortest leading prefix is $19$. The four corners by $19$ give the lower bound $d+g\sim 2d$, even with paired traces. By $18$, the corner at $19$ is absent. Choose the signs of $(X,Y,d)$ to match that missing corner and set $|X|=|Y|=g/\sqrt2$. The three present corners and all other rows through $18$ have limiting half-gap at most $\sqrt2\,d$. The even terms have lower order on this witness.

For the comparable middle axis the shortest prefix is $22$ for the exact odd radius and at leading order for paired traces. Before $22$, aligning the transverse difference on the first coordinate gives at most $d+g<\Phi(d,g)$ in the odd panel. At $22$ the four corners and both doubled transverse coordinates give the full radius because $g>d$. These six row types are necessary for exact odd attainment and for leading paired attainment. If one doubled transverse type is absent, align along its coordinate. If a corner is absent, choose the signs at a minimizing roll so the missing corner is the unique largest corner. At that roll one doubled transverse term ties it. Moving toward equal transverse magnitudes reduces the larger doubled term while the retained rows are still strictly below the optimum. All even half-gaps on these witnesses have lower order. The ordinal witnesses and the pure axial trace at $142$ are checked with interval arithmetic.

#### The two retained-station shortcuts on the thin middle axis

If the waypoint is required to be one of the two original interior stations, let $g_*$ be the lesser of the resulting transverse differences. Both shortcuts have
$$
\frac{g_*}{d}=1+\frac12\epsilon^2+o(\epsilon^2).
$$
Their angular leg has clock $\tau_\alpha=-\log\cos\alpha$, so the normalized split displacement is $\delta=\tau_\beta/(2L)=O(\epsilon^2)$. With this waypoint constraint the shortest exact odd prefix is $22$. Its full odd radius exceeds $2d$ by $d\epsilon^2+o(d\epsilon^2)$, and the shortest leading prefix is still $19$.

To get the sign of the shortcut correction, first fix $\alpha$ and differentiate at $\beta=0$. Write $C=\cos\alpha$, $s_\alpha=\sin\alpha$, $D_0=\sqrt{1+C^2}$, $\rho_0=(1-C)/(1+C)$ and $F=s_\alpha/[2D_0(1+\rho_0^2)]$. The weighted $u$ derivatives of the target and the two shortcuts, divided by $F$, are respectively
$$
\frac{1-C}{1+C},\qquad
-\frac{2C^2}{(1+C)^2},\qquad
\frac{2}{(1+C)^2}.
$$
The target derivative follows by multiplying the two triangle factors. Its projective vector derivative before weighting is $(s_\alpha,0,s_\alpha)/[2(1+C)]$ and $u=(1,0,-C)/D_0$ has zero derivative. The shortcut derivatives follow from the rational split formulas. The target axial derivative divided by $F$ is $(1+C^2)/(1+C)^2$, using the derivative of $n$ as well. Each transverse derivative difference has exactly this magnitude, since the $m$ component is even. Thus the squared transverse-to-axial ratio equals one at $\epsilon=0$ for all small $\alpha$ after removing their common squared zero. This ratio extends smoothly and is even in $\epsilon$. On $\alpha=0$, the scaled target minus shortcut vectors are $(\epsilon,0,0)/4$ and $(0,0,\epsilon)/4$ respectively, with $n=(1,\epsilon,1)/\sqrt{2+\epsilon^2}$. Each squared ratio there is exactly $1+\epsilon^2$. Taylor expansion in $\epsilon$ now gives the positive correction along the thin branch for each shortcut.

### Arc length at the axial odd-panel radius {#ou-rh-waist-one-join-time-price}

On the thin middle-axis mount keep the signed endpoints, height axis, direct clock and common roll convention. Let $L_{\max}$ be the greatest induced body length of a jointly right one-join route. Let $L_{2d}$ be the greatest such length among routes whose odd panel can attain radius $2d$ under common roll. Let $L_*$ be the greater length of the two retained-station shortcuts. Put $\epsilon=\beta/\alpha$, $\lambda=1/\sqrt2$, $\mu=\lambda-1/2$ and $R=(\lambda/\mu)^2$. As $\beta\asymp\alpha^3$,
$$
L_{\max}-L_{2d}=\left(\frac{\mu(R+1)^2}{16}+o(1)\right)\alpha\epsilon^4,
\qquad
L_{\max}-L_*=\left(\frac{\mu R^2}{16}+o(1)\right)\alpha\epsilon^4 .
$$
The two retained-station shortcuts have odd radius strictly greater than $2d$. For each order, the angular clock deficit below its balanced share, $\delta=1/2-\tau_{\rm angular}/(-\log c)$, has the respective asymptotics
$$
\delta_{\max}=-\frac{R-1}{4}\epsilon^2+o(\epsilon^2),\qquad
\delta_{2d}=\frac12\epsilon^2+o(\epsilon^2),\qquad
\delta_*=\frac14\epsilon^2+o(\epsilon^2).
$$
For a constant induced body speed and common fixed ultrastatic arrival time $\mathcal T$, the least proper-time difference from the double-join route in the class of odd radius $2d$ exceeds the unconstrained least difference by
$$
\left(\frac{\mu^2(R+1)^2}{8\mathcal T}+o(1)\right)\alpha^2\epsilon^4 .
$$
Here the one-join clock records the larger proper time. This comparison uses the constant-speed traversal of the prescribed inverse-Gauss arcs.

Let $\mathcal L(\delta)$ denote the one-join length in one specified order, let $K=-\log c$, and write the angular fraction as $1/2-\delta$. The two angles are $\arccos \exp(-K(1/2\mp\delta))$. Near balance their ratios to $\alpha$ extend smoothly, with values
$$
A_\pm=\sqrt{(1+\epsilon^2/2)(1\pm2\delta)}
$$
at $\alpha=0$. In that limit the heights divided by $\alpha$ change by $\epsilon$ on the height-carrying leg and by zero on the angular leg. This holds in the second-angular order too, where the waypoint height is $H/y$ and $y\to1$. To obtain the length limit, use sine interpolation of the normal height on a fixed unit integration interval. The metric at the waist is $\mu^2$ on the angular directions and $\lambda^2$ on the meridional direction. Thus $\mathcal L/\alpha$ at $\alpha=0$ is
$$
\mu A_-+\sqrt{\mu^2 A_+^2+(\lambda^2-\mu^2)\epsilon^2}.
$$
The extension is smooth near balance in $(\alpha,\epsilon,\delta)$ and even in $\epsilon$. For this, the scaled heights and angles have smooth extensions, the sine interpolation quotients extend smoothly, and the scaled speed stays positive on the fixed integration interval. At any $\alpha$ and $\epsilon=0$ both legs stay on the waist and balance is stationary. Differentiating the limiting expression therefore gives, uniformly near balance,
$$
\frac{\mathcal L'(\delta)}{\alpha}
=-2\mu\delta-\frac{\lambda^2-\mu^2}{2\mu}\epsilon^2
+o(|\delta|+\epsilon^2),\qquad
\frac{\mathcal L''(\delta)}{\alpha}\to-2\mu .
$$
The normalized sum of the normal angles has its strict maximum at balance in the short-span limit. Across the feasible interval the body length differs from $\mu$ times this sum by $O(|H|)$, using the metric and the height variation along sine interpolants. Thus a length maximizer lies near balance and in the interior for both orders. Strict local concavity gives the unique maximizer in each order and its stated expansion. Uniformly for $\delta=O(\epsilon^2)$ the length loss from that order's maximum is $(\mu+o(1))\alpha(\delta-\delta_{\max})^2$. Conversely, any route within $O(\alpha\epsilon^4)$ of that maximum lies on this split scale by strict concavity.

For the exact panel condition let $g(\delta)$ be the transverse discrepancy with the matching sign of the $m$ coordinate. For both orders on $\delta=O(\epsilon^2)$,
$$
\frac{g(\delta)}d=1+\epsilon^2-2\delta+o(\epsilon^2),
\qquad
\partial_\delta\big(g(\delta)/d\big)=-2+o(1).
$$
Indeed the magnitude of the $u$ discrepancy divided by $d$ has derivative $-2+o(1)$ by the exact rational $q$ formula. The $m$ discrepancy and its derivative on this scale are both $O(\alpha^2\epsilon^2)$ by the weighted radius expansion. After division by $d\asymp\alpha^2\epsilon$ their product contributes $O(\epsilon^2)$ to the derivative of the squared norm. The reference value at $\delta_*=-\log(\cos\beta)/(2K)$ is the retained-station result $g(\delta_*)/d=1+\epsilon^2/2+o(\epsilon^2)$. The matching sign minimizes the transverse discrepancy. Thus the unique threshold $g=d$ near $\delta=\epsilon^2/2$ is admissible in either order, and $g\le d$ on its increasing-$\delta$ side. By the odd envelope, this is exactly the local condition for attaining radius $2d$.

Each order has a threshold witness within $O(\alpha\epsilon^4)$ of its length maximum. Every competitor that could improve it must lie on the same $\delta=O(\epsilon^2)$ scale, where length decreases to the right of $\delta_{\max}$ and $g\le d$ first occurs at the threshold. This proves the cost $\mu(R+1)^2/16$ in each order. Evaluating instead at $\delta_*$ gives $\mu R^2/16$ in each order. Taking the better order preserves both coefficients because the two orderwise estimates are uniform. For proper time the identity
$$
\sqrt{\mathcal T^2-L_{2d}^{\,2}}-\sqrt{\mathcal T^2-L_{\max}^{\,2}}
=\frac{(L_{\max}-L_{2d})(L_{\max}+L_{2d})}
{\sqrt{\mathcal T^2-L_{2d}^{\,2}}+\sqrt{\mathcal T^2-L_{\max}^{\,2}}}
$$
and $L_{\max},L_{2d}\sim 2\mu\alpha$ give the asserted additional delay. In a fixed signed gate orbit where the retained-station classification applies, its two admissible one-join waypoints therefore have the shortcut cost and the strictly larger odd radius.

### Exact raw-panel radius and its length cost {#ou-rh-waist-one-join-raw-price}

In the thin middle-axis mount use the same fixed endpoints, height axis, direct clock and common roll. Include both raw traces at each selected zero address. Write $K=-\log c\sim\alpha^2$, $\epsilon=\beta/\alpha\asymp K$, and $\delta=1/2-\tau_{\rm angular}/K$. The full paired panel still has least radius $2d$. The longest one-join route that attains it has
$$
\delta_{\rm raw}=(1/4+o(1))K,\qquad
L_{\max}-L_{\rm raw}=(\mu/16+o(1))\alpha^5.
$$
For the prefix through zero $142$, the corresponding split is $(1/8+o(1))K$ and the cost is $(\mu/64+o(1))\alpha^5$. This prefix price holds through zero $445$. Zero $446$ is the first prefix to attain the full leading price. At constant body speed with a common fixed ultrastatic arrival $\mathcal T$, the extra least proper-time difference for the full paired panel is $(\mu^2/(8\mathcal T)+o(1))\alpha^6$.

For $\delta=O(K)$ the transverse gap at the matching waypoint sign satisfies $g/d=1-2\delta+o(K)$. Indeed the signed rational $q$ formula gives slope $-2+o(1)$ in its normalized discrepancy on this scale. The $m$ discrepancy is $O(K(\epsilon^2+\delta^2))$, so its square contributes $O(K^2)$ after division by $d^2$, using $d\asymp K\epsilon$. At the retained-station split $\delta_* = O(\epsilon^2)$ the ratio is $1+O(\epsilon^2)$. The opposite waypoint sign gives a transverse discrepancy of order $K$ and is excluded by the doubled transverse rows.

For a gate with unit factors $a=(a_0,\mathbf a)$ and $b=(b_0,\mathbf b)$, the paired half-gap is
$$
|b_j\cdot\Delta U|+
\left|2\big(\mathbf a^{\mathsf T}M\mathbf b-a_0b_0\operatorname{tr}M\big)\right|,
\qquad
M=\mathbf v_{\rm double}\mathbf v_{\rm double}^{\mathsf T}
 -\mathbf v_{\rm single}\mathbf v_{\rm single}^{\mathsf T}.
$$
Here $b_j=-2(a_0\mathbf b+b_0\mathbf a)$ and $\Delta U$ is the weighted Spin difference. Write its rotated coordinates as $(X,Y,d)$ with positive axial sign. Since the four odd corners are present by zero $19$, a roll achieving radius $2d$ must have $|X|+|Y|\le d$. With $g/d=1+O(K)$ it follows that the smaller transverse coordinate is $O(Kd)$ and the larger has magnitude $g+O(K^2d)$. Suppose the larger coordinate is the first. The leading common Spin vector is $\pm r e_2$, where $r=(1/4+o(1))K$. Its direction follows from the $m$ component in the fixed height frame and $\Delta U_{\perp}$ being within $O(K)$ of the perpendicular $u$ axis. The same argument applies with the two transverse axes exchanged. Since the lift is near identity, replacing imaginary differences by weighted differences changes the leading covariance by $o(Kd)$. Thus the leading entries of $M$ are the mixed entries between the second direction and the two active coordinates, with magnitudes $rd$ and $\operatorname{tr}M=o(Kd)$.

Among the rows whose odd half-gap approaches $2d$, the doubled coordinates are purely odd. A real factor paired with a half-unit gives a corner with even half-gap $o(Kd)$. Two half-units with the same signed normalized imaginary direction $\mathbf a/a_0=\mathbf b/b_0$ give a corner. If its signs agree on the two active coordinates up to an overall sign, its even half-gap is $(1/2+o(1))Kd$. Indeed its even term is, up to sign, $\tfrac12(\mathbf s^{\mathsf T}M\mathbf s-\operatorname{tr}M)$ with three signs in $\mathbf s$. The two mixed entries then add. Two half-units that agree on the two active signs and disagree on the other give a two-coordinate row and their mixed contributions cancel. These cases exhaust the active rows. The two-beat factor family has only real units, pure coordinate units and half-units. A pure coordinate unit paired with a half-unit has just a single odd coefficient of absolute value one. The remaining inactive rows have a leading gap below $2d$ and even terms $O(Kd)$.

The actual corner witnesses with both factors half-units occur first, modulo an overall corner sign, at
$$
(1,1,1)\!:\!48,\quad (1,-1,-1)\!:\!82,\quad
(1,1,-1)\!:\!88,\quad (1,-1,1)\!:\!446 .
$$
The four real-factor corners already occur at $5,12,18,19$. The address $142$ is the purely odd doubled axial coordinate. The replay verifies all phase signs through $446$ with interval arithmetic and checks the active even coefficients over the full finite two-beat family.

For the full panel, whichever axis and sign the larger transverse coordinate has, both signs on the smaller coordinate occur among the active half-unit corners. Choose the sign adding its magnitude to the odd half-gap. The resulting lower bound is $d+g+(1/2+o(1))Kd$. Conversely, align the transverse difference with one coordinate. The same bound, to $o(Kd)$, is then an upper bound on the active corner half-gaps. The doubled axes are bounded by $2d$ whenever $g\le d$. It follows that $\delta\ge (1/4+o(1))K$ is necessary on this scale, and $\delta=(1/4+\eta)K$ achieves the exact radius $2d$ for every fixed $\eta>0$ and all sufficiently short spans. The exact axial row gives equality.

For every prefix from $142$ through $445$, exactly one of the four half-unit corner classes is absent. Set $Y$ to be the smaller transverse coordinate. The real-factor corners give the lower bound $d+g+|Y|+o(Kd)$, and at least one active half-unit corner gives $d+g-|Y|+(1/2+o(1))Kd$. Their maximum is at least $d+g+(1/4+o(1))Kd$. For the upper bound choose the axis and its sign to make the missing corner active. Roll toward its sign on the smaller coordinate with $|Y|=(1/4+o(1))Kd$. The surviving half-unit corner loses $|Y|$ and the real-factor corner gains it. The two-coordinate rows have no leading even term. This gives the same upper bound to $o(Kd)$ and the threshold $(1/8+o(1))K$. All phase addresses beyond $446$ obey the full-family upper bound, so the full price already holds at that prefix.

In either angular order the length expansion near balance gives loss $(\mu+o(1))\alpha(\delta-\delta_{\max})^2$ with $\delta_{\max}=O(\epsilon^2)=o(K)$. The explicit feasible splits give loss $O(\alpha K^2)$, so any longer competitor must have $\delta=O(K)$ by strict concavity and the unique leading length maximum. The necessary thresholds and the witnesses with arbitrarily small positive slack give the two sharp prices. Taking the longer of the two orders preserves their leading coefficients. Earlier prefixes have at most the $142$-prefix price because removing observations enlarges the feasible class at radius $2d$. Finally the rationalized proper-time difference multiplies the length price by $(2\mu/\mathcal T+o(1))\alpha$.

### Length cost with only the forward trace {#ou-rh-waist-one-join-forward-price}

On the thin middle-axis mount, use the same signed endpoints, height axis, direct clock and common roll. For each prefix through zero $J\ge142$, let $L_J^{\mathrm f}$ be the greatest length of a jointly right one-join route whose forward panel can attain radius $2d$. Put $K=-\log c\sim\alpha^2$ and $\delta=1/2-\tau_{\rm angular}/K$. The full forward panel has the length price of the full paired panel, $(\mu/16+o(1))\alpha^5$. The first attaining prefixes differ. For the forward traces the whole transition is
$$
\begin{array}{c|c|c}
J & \delta/K\ \text{at maximum length} & (L_{\max}-L_J^{\mathrm f})/\alpha^5\\ \hline
142\text{--}286 & o(1) & o(1)\\
287\text{--}729 & 1/8+o(1) & \mu/64+o(1)\\
730\text{ and later} & 1/4+o(1) & \mu/16+o(1).
\end{array}
$$
The purely odd axial trace at $142$ fixes the least attainable radius at $2d$ on all these prefixes. The length price concerns attainment of that radius.

For unit gate factors $a,b$ the forward half-gap is the absolute value of the odd term plus the signed even term. The doubled coordinate traces are purely odd. The real-factor corners give the odd corner bound up to $o(Kd)$ in this calculation because their even term is a scalar multiple of $\operatorname{tr}M=o(Kd)$, with $M$ the difference of imaginary outer products. For $\delta=O(K)$, the transverse radius satisfies $g/d=1-2\delta+o(K)$. A roll that can give radius $2d$ therefore has one dominant transverse coordinate with magnitude $g+O(K^2d)$ and the other of size $O(Kd)$. Call the corresponding axes $a$ and $b$. Write $\sigma$ for the sign on axis $a$ and $\zeta$ for the sign of the common leading Spin component on axis $b$. The latter has magnitude $r\sim K/4$. Choosing the angular leg first or second reverses the transverse discrepancy in the fixed height frame to leading order and preserves the leading common Spin. With common roll, the two orders realize every choice $a\in\{1,2\}$, $\sigma,\zeta\in\{-1,1\}$.

For a half-unit corner with both factors having the same normalized imaginary signs $\mathbf s$, its odd term is $-4a_0b_0\,\mathbf s\cdot\Delta U$ and its even term is $2a_0b_0(\mathbf s^{\mathsf T}M\mathbf s-\operatorname{tr}M)$. It is active on the leading odd bound when $s_a=\sigma s_3$. In this case the leading scalar product of $\mathbf s$ with the common imaginary vector is $\zeta s_b r$. Consequently the even term increases the absolute forward half-gap by $(1/2+o(1))Kd$ when $s_b=-\zeta$, and decreases it by that amount when $s_b=\zeta$. The sign of $a_0b_0$ changes both terms at once. In particular the two directed corners with signs $\mathbf s$ and $-\mathbf s$ have opposite even corrections to their absolute forward half-gaps. The active two-coordinate rows have vanishing leading even term by the mixed-term cancellation, and the remaining row types have a strict leading margin or are purely odd.

For a given $a,\sigma,\zeta$ there are exactly two amplifying directions. They satisfy $s_a=\sigma s_3$ and $s_b=-\zeta$ with the two choices of $s_3$. Their contributions from the small transverse coordinate have opposite signs. The first occurrences of the eight directed half-unit corners are
$$
\begin{array}{c|rrrrrrrr}
\mathbf s & --- & +++ & +-- & ++- & -++ & --+ & -+- & +-+\\ \hline
J &48&56&82&88&286&287&446&730 .
\end{array}
$$
The last first occurrence among the eight pairs of amplifying directions is $730$. The last first occurrence of *at least one member* of each pair is $287$. Both claims follow by taking the maximum of the two-address maxima and minima respectively over $a,\sigma,\zeta$. The replay verifies each actual phase sign through $730$ with interval arithmetic.

If a configuration has no amplifying corner, roll onto the dominant coordinate axis. The active rows then fit below $2d$ at $\delta=\eta K$ for every fixed $\eta>0$ and all sufficiently short spans. If every configuration has at least one amplifying corner, and one has exactly one, call the small transverse coordinate $Y$. The real-factor corners give $d+g+|Y|+o(Kd)$ and an amplifying corner gives at least $d+g-|Y|+(1/2+o(1))Kd$. Their maximum is bounded below by $d+g+(1/4+o(1))Kd$. A configuration with exactly one amplifier attains that bound to $o(Kd)$ by taking $|Y|\sim Kd/4$ with the sign that lowers its odd term. A possible second active half-unit corner is attenuating and stays below the bound at this roll. Finally, if every configuration contains both amplifiers, one of them has the increasing sign on the small coordinate. The lower bound becomes $d+g+(1/2+o(1))Kd$, attained to that order by axis alignment. In the last two cases the axial radius is achieved by taking $\delta/K$ above $1/8$ or $1/4$ with any fixed positive slack. The pure doubled horizontal traces fit under $2d$ at these splits.

The one-join length loss in either order is $(\mu+o(1))\alpha(\delta-\delta_{\max})^2$ near the maximum, with $\delta_{\max}=o(K)$. The feasible splits with positive slack localize every better competitor to $\delta=O(K)$. The three forward thresholds then give the stated prices. This argument also covers the full forward panel, since all further actual phase addresses belong to the same finite two-beat family.

### The smaller forward price through zero 286 {#ou-rh-waist-one-join-forward-short-price}

Keep the thin middle-axis mount with fixed signed endpoints, height axis and direct clock. For every forward prefix $142\le J\le286$, attaining radius $2d$ costs
$$
\delta_{\mathrm f}=\tfrac12\epsilon^2+d+o(\epsilon^2),\qquad
L_{\max}-L_J^{\mathrm f}=(\mu+o(1))\alpha
\left(\tfrac{R+1}{4}\epsilon^2+d\right)^2 ,
$$
where $R=(\lambda/\mu)^2$, $\lambda=1/\sqrt2$ and $d\sim K\epsilon/(4\sqrt2)$. Here $\delta_{\mathrm f}$ belongs to a maximum-length route for that prefix. On the exact cubic-middle native schedule $\beta/\alpha^3\to1/(2\sqrt2)$, so $\delta_{\mathrm f}\sim\epsilon^2$ and the price is $(\mu(R+3)^2/1024+o(1))\alpha^9$. At constant body speed and common arrival time $\mathcal T$, the additional least proper-time difference on that schedule is $(\mu^2(R+3)^2/(512\mathcal T)+o(1))\alpha^{10}$.

For $\delta=O(\epsilon^2)$ the minimum transverse gap at the fixed split is $g/d=1+\epsilon^2-2\delta+o(\epsilon^2)$. Let $M$ again be the difference of imaginary outer products in the raw trace, and choose the signed frame with positive axial difference. At this split scale,
$$
\operatorname{tr}M=2d^2+o(d^2).
$$
To check the trace, scale the projective Spin vectors by $\alpha^{-2}$. Their squared norms extend smoothly and evenly in $\epsilon$ and agree at $\epsilon=\delta=0$ for all small $\alpha$. The first split derivative of each norm vanishes at balance, since the target is fixed and the triangle norm is even in $\delta$. At $\alpha=0$ the target squared norm is $(1+2\epsilon^2)/16$. The balanced triangle squared norm is $(1+\epsilon^2/2)^2/16$. Their difference is $\epsilon^2/16+o(\epsilon^2)$, while $d^2/\alpha^4\sim\epsilon^2/32$. Normalization to the imaginary part leaves the difference unchanged to leading order because the derivative of the squared-norm normalization tends to one. It follows also that the difference of squared transverse norms is $d^2+o(d^2)$, since only the target has an axial component.

All eight directed real-factor corners are present by $118$. For those with normalized third sign $+1$, the odd and even terms have the same sign when the two transverse signs maximize the corner. The exact half-gap at this selected row is $d+|X|+|Y|+\operatorname{tr}M$, for $(X,Y,d)$ the rotated weighted difference. This yields the lower bound $d+g+(2+o(1))d^2$ at any roll and hence the necessary split $\delta\ge\epsilon^2/2+d+o(\epsilon^2)$ for radius $2d$.

For attainment, place the transverse difference on the negative second coordinate and take the height-carrying leg first. Then the large common component is on the positive first coordinate. The two amplifying half-unit directions are $(-1,-1,1)$ and $(-1,1,-1)$, whose first addresses are $287$ and $446$. This roll is available throughout the prefix range and all active half-unit corners present there have a negative correction of order $Kd$. The surviving active two-coordinate rows have even half-gap $(1+o(1))d^2$. In fact let $e$ be the signed direction of the transverse difference and put $D=e+n$. The projection of the mean imaginary vector onto $\operatorname{span}(e,n)$ is $(d/2+o(d))D$. This follows from the transverse squared-norm difference and from the zero axial component of the triangle. At the aligned roll the mixed entries between that plane and its orthogonal axis cancel in the even term of each active two-coordinate row. On the plane $M=d^2 DD^{\mathsf T}+o(d^2)$. Each normalized sign vector has inner product $2$ or $-2$ with $D$, with the same sign for both factors. Subtracting the trace leaves an even half-gap of $d^2+o(d^2)$. The inactive rows have a strict leading margin, and the doubled coordinate rows are purely odd. Thus the real-factor bound is attained up to $o(d^2)$ among the nonaxial rows at this roll. Any split exceeding $\epsilon^2/2+d$ by a fixed positive multiple of $\epsilon^2$ attains exact radius $2d$ at sufficiently short spans.

At near-balanced splits the height-carrying-first route is longer than the angular-first route by $(\lambda/(4\mu)+o(1))\alpha H^2$, with $H=\cos\alpha\sin\beta$. To verify this sign, write $a$ for the angular leg angle and $b$ for the height-carrying leg angle. The height profile on the carrying leg scales by $\sec a$ when that leg comes first. The length of an arc with small height profile $h(t)$ has quadratic correction
$$
\int\left(-h(t)^2/4+\frac{\lambda^2-\mu^2}{2\mu}h'(t)^2\right)\,dt .
$$
It follows from the regular inverse-Gauss metric. For the carrying leg the dominant correction is $(\lambda^2-\mu^2)H^2/(2\mu b)$, so its change under scaling is asymptotic to $(\lambda^2-\mu^2)\alpha H^2/(2\mu)$. The angular leg in the height-carrying-first order has near-constant height $H$ and costs $-\alpha H^2/4$ in this difference. The integrated quartic remainder is $O(\alpha\epsilon^4)=o(\alpha H^2)$. The two coefficients combine to $\lambda/(4\mu)$. This comparison holds on both orderwise maximizing splits, placing the global length maximum in the order that supplies the attaining roll.

An attaining split within $O(\epsilon^2)$ of that order's maximum has length loss $O(\alpha\epsilon^4)$. Every better candidate must therefore lie on the same split scale by strict local concavity, and in the same order by the larger interorder gap. The length Hessian and $\delta_{\max}=-(R-1)\epsilon^2/4+o(\epsilon^2)$ now give the sharp price. For the native asymptotic, the chord formulas on the cubic-middle branch give $\alpha\sim\sqrt2\,x$ and $\beta\sim x^3$. The proper-time conversion multiplies the length price by $(2\mu/\mathcal T+o(1))\alpha$.

The smallest subset preserving both the exact axial radius and the sharp leading length price has five addresses. One such subset is $12,18,79,118,142$. The first four are the real-factor directions with third sign $+1$, giving the full length lower bound for every roll through their maximum. The address $142$ fixes the radius, and the full-prefix witness works for the subset. A subset without a doubled axial row has strictly smaller optimum radius. Indeed the split minimizing the transverse gap and a coordinate-aligned roll give all nonaxial rows a margin of order $d\epsilon^{2/3}$, which dominates their $O(Kd)$ even terms. With a doubled axial row and fewer than four corner classes up to sign, use the length-maximizing split and roll the transverse difference to the diagonal whose signs select a missing class. The three other corner types, doubled transverse rows and two-coordinate rows all have leading half-gap strictly below $2d$. Their even terms are lower order, leaving zero length price for that subset. These two obstructions prove minimality throughout the stated prefix range.

### Common-frame tilt and the five-address length price {#ou-rh-waist-one-join-tilt-price}

Keep the thin middle-axis geometry with fixed signed endpoints, height axis and direct clock. Allow both instruments to use one common frame whose measured third axis is within angle $\eta$ of the departure chord $n$, with free roll. Hold the attainable-error budget at the calibrated value $2d$, where $d>0$ is the projection of the weighted Spin difference on the true chord. The tilt is a choice of common calibration and the question is feasibility at that fixed budget.

Let $L_{5,\eta}$ be the greatest one-join length attainable at this budget with the five forward addresses $12,18,79,118,142$. For $\eta=O(\epsilon)$, its length price is
$$
L_{\max}-L_{5,\eta}
=\mu\alpha
\left(\tfrac{R+1}{4}\epsilon^2+d-\tfrac12\eta^2\right)_+^2
+o(\alpha\epsilon^4),
$$
where $(x)_+=\max(x,0)$, $\epsilon=\beta/\alpha$ and $R=(\lambda/\mu)^2$. On the cubic-middle native schedule, where $d/\epsilon^2\to1/2$, a tilt budget with $\eta/\epsilon>\sqrt{(R+3)/2}$ by a fixed positive amount allows the longest one-join route itself. If $\eta=o(\epsilon)$ the calibrated ninth-order price persists.

The forward prefix through $142$, and every prefix through $286$ containing it, retains the calibrated length price even when the common frame may rotate freely. The eleven addresses $5,12,13,18,19,20,22,59,79,118,142$ suffice for this conclusion.

For a fixed split let $\Delta U$ be the weighted Spin difference, with axial component $d$ and transverse norm $g$ at the matching waypoint sign. Set $\rho=|\Delta U|$ and $T=\operatorname{tr}M$ for the difference of the two imaginary outer products. In a common frame with measured axial component $z$, the four real-factor directions with third sign $+1$ have maximum absolute forward half-gap $|X|+|Y|+|z+T|$. The axial address gives $2|z|$. For a fixed measured third axis, roll attains $|X|+|Y|=\sqrt{\rho^2-z^2}$. The axial projections reachable under a sufficiently small tilt budget form the interval
$$
I_\eta=[d\cos\eta-g\sin\eta,\ d\cos\eta+g\sin\eta].
$$
This follows by rotating the measured third axis toward or away from the transverse difference in its plane with $n$. Thus the five-address radius for the split is exactly
$$
\min_{z\in I_\eta}\max\{2|z|,\sqrt{\rho^2-z^2}+|z+T|\}.
$$
Both the trace and the norm in this formula are invariant under common rotation.

The calibrated witness already gives length loss $O(\alpha\epsilon^4)$. Any better competitor therefore has $\delta=O(\epsilon^2)$ by the length Hessian near the unique leading maximum. The opposite waypoint sign creates transverse gap of order $K\asymp\alpha^2$, which the four corner rows exclude at budget $2d=O(K\epsilon)$. For the matching sign on the localized scale,
$$
\frac gd=1+\epsilon^2-2\delta+o(\epsilon^2),
\qquad T=2d^2+o(d^2),\qquad d\asymp\epsilon^2.
$$
For $\eta=O(\epsilon)$ the axial component remains positive, and admissibility at radius $2d$ requires $z\le d$. The function $\sqrt{\rho^2-z^2}+z+T$ is concave, so its minimum on $[d\cos\eta-g\sin\eta,d]$ occurs at an endpoint. The left endpoint gives
$$
(d+g)\cos\eta+(d-g)\sin\eta+T
=d+g+T-d\eta^2+o(d\epsilon^2).
$$
The other endpoint gives $d+g+T$. The two-endpoint test therefore gives the split threshold $\delta=\epsilon^2/2+d-\eta^2/2+o(\epsilon^2)$, with strict feasibility above it by any fixed positive multiple of $\epsilon^2$. The maximizing split is at this threshold or at the unconstrained length maximum $\delta_{\max}=-(R-1)\epsilon^2/4+o(\epsilon^2)$. The loss $(\mu+o(1))\alpha(\delta-\delta_{\max})^2$ in each order gives the stated positive-part formula. The leading coefficients are the same in both orders.

For the eleven-address bound, the eight directed real-factor corners have maximum absolute forward half-gap $\|\Delta U\|_1+|T|$ in every common frame. The three doubled coordinate rows force each component to have absolute value at most $d$. Near the length maximum, $T>0$ and $T=o(d)$. If the radius is at most $2d$, the three component magnitudes have sum at most $2d-T$. Their squared sum is therefore at most
$$
d^2+(d-T)^2.
$$
To maximize the squared sum under the coordinate cap and sum bound, move mass from a smaller positive component to a larger one until the latter reaches $d$ or the smaller vanishes. This gives the extremal component magnitudes $(d,d-T,0)$ up to permutation. Since $\rho^2=d^2+g^2$ in the true frame, the bound implies $g\le d-T$. The calibrated witness at the fine split threshold attains the leading price under the full prefix, so the lower bound is sharp even with unrestricted common tilt. The replay certifies the eleven actual addresses with interval arithmetic and evaluates the tilted five-address formula on both sides of its predicted threshold.

### Minimal forward panel under unrestricted common rotation {#ou-rh-waist-one-join-rotation-minimum}

On the thin middle-axis geometry with fixed signed endpoints, height axis and clock, let both instruments use any common oriented frame. Keep the attainable-error budget at $2d$ for the true axial difference $d$. For each prefix from $142$ through $286$, the minimum number of selected addresses preserving the calibrated leading length price is eleven. Every such subset must contain each of the three pure doubled coordinate types and each of the eight directed real-factor corner types. An attaining set is $5,12,13,18,19,20,22,59,79,118,142$.

The eleven-address lower bound on length comes from the trace and difference norm. Write $g$ for the transverse gap, $\rho^2=d^2+g^2$, and $T=\operatorname{tr}M$ for the difference of the imaginary outer products. The eight directed real-factor rows bound $\|\Delta U\|_1+|T|$, and each doubled coordinate row imposes a coordinate cap $d$. Thus for radius at most $2d$, in the fine split regime $T>0$ one has $\rho^2\le d^2+(d-T)^2$ and $g\le d-T$. The calibrated witness in the fine split regime works for the entire prefix. This proves sufficiency.

If a doubled coordinate type is absent, take the longest one-join route and orient the difference along the missing axis. Its norm is $(\sqrt2+o(1))d$. Every remaining row is either doubled in a different coordinate or has coefficient magnitude at most one on the selected axis. All even half-differences are $O(Kd)=o(d)$, since the two lifts are near the identity with imaginary parts $O(K)$ and difference $O(d)$. Thus the radius is strictly below $2d$ on this route, at zero length price.

Now suppose a directed real-factor corner $\mathbf s=(s_1,s_2,s_3)$ is absent. Choose the height-carrying-first order, which supplies the unrestricted length maximum. For any fixed $\gamma>0$ choose a split
$$
\delta=\tfrac12\epsilon^2+\left(\tfrac34+\tfrac\gamma2\right)d .
$$
For the matching waypoint sign, $g=d-(3/2+\gamma)d^2+o(d^2)$ and $T=2d^2+o(d^2)$. Rotate the weighted difference so that its first two components are $s_1a,s_2a$ and its third component is $s_3d^2/2$, with $a=\sqrt{(\rho^2-d^4/4)/2}$. Thus
$$
a=d-\left(\tfrac34+\tfrac\gamma2\right)d^2+o(d^2).
$$
The caps on the first two coordinates are satisfied with a strict margin at scale $d^2$. The third coordinate is $o(d)$.

Use the remaining freedom to rotate the part of the common mean imaginary vector $V=(\mathbf v_{\rm double}+\mathbf v_{\rm single})/2$ perpendicular to $\Delta U$ along $(s_1,-s_2,0)$. That direction is exactly orthogonal to the chosen difference. An oriented rotation exists because the unit difference and the unit perpendicular component of the mean extend to an oriented orthonormal basis. In this frame set $D=(s_1,s_2,0)$. With $K=-\log c$, the imaginary difference is $\Delta U+O(K^2d)$, since the imaginary norms are $O(K)$ and their squared-norm difference is $T=O(d^2)$. Consequently $V\cdot\Delta U=T/2+o(d^2)$ and the component of $V$ along the difference is $(d/2+o(d))D$. At the $d^2$ scale, the even matrix
$$
M=V(\Delta U)^{\mathsf T}+\Delta U V^{\mathsf T}+o(d^2)
$$
has contribution $d^2 DD^{\mathsf T}$ from this parallel mean component. The remaining mixed contribution comes from the rotated perpendicular mean.

Every row whose leading odd half-gap is $2d$ is either a pure doubled coordinate, a real-factor corner, or a pair of half-units whose normalized imaginary signs agree on the first two coordinates with $\pm(s_1,s_2)$. For real-factor rows the even term uses only the trace. For the active half-unit pairs the normalized directions are orthogonal to the perpendicular mean, so the mixed contribution vanishes. Evaluating the surviving $d^2 DD^{\mathsf T}$ and subtracting $T$ gives an absolute even correction of at most $(1+o(1))d^2$ for these pairs. The same bound applies when they disagree on the third sign and give a two-coordinate row. Pure doubled coordinates have no even term.

The only active directed real-factor corner that receives both the positive trace correction $T$ and the positive small-coordinate contribution $d^2/2$ is $\mathbf s$. It is absent. The other active real-factor rows contribute at most $(3/2+o(1))d^2$ in addition to $2a$. A half-unit pair contributes at most the same amount, since its small-coordinate term is at most $d^2/2$ and its absolute even correction at most $(1+o(1))d^2$. All inactive rows retain a strict leading margin. Thus the rotated witness fits budget $2d$ on every remaining row. The replay checks the finite active-row coefficients with exact integer arithmetic and evaluates this rotation after omitting each directed real corner from the actual prefix through $286$.

The leading length price of the witness is
$$
\mu\alpha\left(\tfrac{R+1}{4}\epsilon^2+
   \left(\tfrac34+\tfrac\gamma2\right)d\right)^2+o(\alpha\epsilon^4).
$$
Taking, for instance, $\gamma=1/4$ makes this strictly smaller at leading order than the full-prefix price, since $d\asymp\epsilon^2$. Thus a missing directed real-factor corner cannot preserve the length price under common rotation. Together with the necessity of the three doubled coordinate types, this proves minimality.

### Minimum address counts for a bounded common tilt {#ou-rh-waist-one-join-bounded-tilt}

On the thin middle-axis mount fix the geometry, direct clock and error budget $2d$ as above. Allow one common calibration within angle $\eta$ of the departure chord and free roll. For each forward prefix from $142$ through $286$, the minimum address count preserving the calibrated leading length price is
$$
\begin{array}{c|c|l}
\text{tilt regime}&\text{minimum}&\text{one attaining set}\\ \hline
\eta=o(\epsilon)&4&12,18,79,118\\
\liminf\eta/\epsilon>0,\ \limsup\eta<\pi/4
 &7&12,13,18,22,79,118,142\\
\liminf\eta>\pi/4
 &11&5,12,13,18,19,20,22,59,79,118,142 .
\end{array}
$$
The count concerns the length attainable at the fixed budget. For the first range, a fifth address is needed if one also requires the calibrated optimum half-gap to equal $2d$ at zero tilt.

Every preserving set needs all four odd corner classes modulo overall sign. Otherwise take the longest one-join route and use the calibrated frame with roll placing its transverse difference on the diagonal selected by a missing corner. With $(|X|,|Y|,z)\sim(d/\sqrt2,d/\sqrt2,d)$, every remaining corner is strictly below $2d$ at leading order. The doubled coordinate rows, if present, fit the budget, since the transverse entries are below $d$ and the calibrated axial entry equals $d$ exactly. The doubled rows are purely odd. Every other row has at most two nonzero odd coefficients of magnitude one, and its even term is lower order. This rotation gives zero length price. The four real-factor corners with third sign $+1$ suffice at $\eta=o(\epsilon)$, since their minimum half-gap alone is $d+g+T+o(d\epsilon^2)$ on the fine split scale. This follows from the same concave endpoint calculation for the axial projection interval. The correction is $o(d\epsilon^2)$ even if the axial doubled row is absent and either endpoint is allowed.

For the middle range use the same four real-factor corners and all three doubled coordinates. A near-optimal route has $g/d\to1$ and the observed axial projection is positive for any tilt bounded away from $\pi/4$ on the lower side. Hence the four corners bound $\|\Delta U\|_1+T$. Combining with the three coordinate caps gives $g\le d-T$ as in the unrestricted eleven-row proof. Calibrated witnesses establish equality at leading order.

For necessity in the middle range it suffices to use arbitrarily small fixed positive multiples of $\epsilon$ as feasible tilt angles. Work with the height-carrying leg first, the order supplying the longest route. At transverse axis alignment, if $\sigma$ is the sign of the dominant transverse difference, the larger common mean component has sign $\sigma$ on the other axis for $X$ alignment and $-\sigma$ for $Y$ alignment. This follows from the transverse difference pointing along $-u$, the common Spin along $-m$, and $n\times u=m$. The amplifying half-unit corners present by $286$ for this order are
$$
\begin{array}{c|rrrr}
\text{dominant direction}&+X&-X&+Y&-Y\\ \hline
\text{first addresses of amplifiers}&48&88,286&56,82&\varnothing .
\end{array}
$$
In particular there is no amplifier at $-Y$ for any prefix in the stated range.

Consider an axis alignment with no selected amplifier. When the doubled row for the dominant transverse axis is absent, tilt in that axis and $n$ plane to lower the measured axial projection by order $d\epsilon$. When the doubled axial row is absent, tilt in the opposite direction. In either case all remaining coordinate caps hold for sufficiently small spans. Rotate in the same plane, keeping the other transverse difference zero. The active real-factor rows are bounded by
$$
(d+g)\cos\theta+|d-g|\sin\theta+T
=d+g+T-d\theta^2+o(d\epsilon^2),
$$
where $\theta=\kappa\epsilon$ with a sufficiently small fixed $\kappa>0$. The active half-unit corners are attenuating at order $Kd$. For the active two-coordinate rows the leading mixed contribution cancels, including after the planar tilt, because the two half-unit directions agree on the active plane and disagree on its orthogonal axis. Their remaining corrections have magnitude at most $(1+o(1))d^2$ as at zero tilt. The real-factor bound therefore controls the fine upper estimate. For instance at $\delta=\epsilon^2/2+d-\theta^2/4$ it is strictly below $2d$ by a multiple of $d\epsilon^2$. This improves the calibrated length price at leading order. Using the $-Y$ configuration shows that both the doubled $Y$ row and the doubled axial row are necessary, even with every other row in the prefix present.

A preserving set with at most six addresses must therefore consist of those two doubled rows and one row per corner class. In the $-Y$ configuration the active corners with positive fine trace correction are the real-factor directions $(+,-,+)$ and $(-,-,+)$ at $79,118$. Both must be selected. If either is absent, rotate by a small common roll about $n$ to give the smaller transverse coordinate magnitude $d^2/2$ with sign toward the missing real corner. The other real corner's correction then has upper bound $(3/2+o(1))d^2$ on top of $d+g$. Any active half-unit corner attenuates at order $Kd$, and the opposing real directions have negative fine trace corrections. For $g=d-(7/4+o(1))d^2$, the remaining rows fit below $2d$ except for the pure axial equality. This lowers the length price.

With $79,118$ selected, the two remaining corner classes would need to block both signs of $X$ using amplifiers, since the doubled $X$ row is absent. The table forces $48$ for $+X$, and forces $286$ for $-X$ because $88$ belongs to the class already represented by $118$. When available, these four choices are $48,79,118,286$. At $+Y$, the two active corners, $48$ and $286$, both attenuate. The calibrated roll at $+Y$ then permits $g=d-(1+o(1))d^2$ and exact budget $2d$, again with a strictly smaller leading price. Thus seven addresses are necessary. The replay checks the actual first occurrences and the ninety-six four-corner selections at the largest prefix.

For the upper tilt range take the omission witnesses from the unrestricted proof. When a coordinate cap is missing, align the weighted difference along that axis on the longest route. Since $d/\rho\to1/\sqrt2$, one can realize this alignment with measured third axis making angle $\pi/4+o(1)$ with $n$. For a missing directed real-factor corner, the two-axis witness puts the weighted difference and the perpendicular part of the mean imaginary vector asymptotically in the measured transverse plane. Their original unit directions have inner products with $n$ tending to $1/\sqrt2$ and zero, respectively. Choose the sign of the rotated perpendicular part so that the remaining component of $n$ points along the positive measured third axis. The resulting tilt is $\pi/4+o(1)$. This sign choice preserves the cancellation in the active even terms. Both omission witnesses are therefore available when the cap is bounded above $\pi/4$ by a fixed positive amount. The unrestricted eleven-address necessity proof then applies, and the same eleven suffice.

### The half-right-angle boundary for the minimum address count {#ou-rh-waist-one-join-quarter-turn}

Fix the thin middle-axis mount, the true chord direction, and the forward budget $2d$ as above. Write the common tilt cap in radians as $\eta=\pi/4+\nu d+o(d)$, with fixed $\nu\in\mathbb R$. For every prefix from $142$ through $286$, the minimum number of addresses preserving the calibrated leading length price is seven for $\nu\le1$ and eleven for $\nu>1$. For the seven-address set $12,13,18,22,79,118,142$, the length price at this cap is
$$
\mu\alpha\left(\frac{R+1}{4}\epsilon^2+\frac{u_\nu d}{2}\right)^2
+o(\alpha\epsilon^4),\qquad
u_\nu=\min\left(2,\max\left(0,\frac{2-\sqrt2\,\nu}{1-1/\sqrt2}\right)\right).
$$
The eleven-address set retains the calibrated price for all caps.

For near-optimal splits put $u=(d-g)/d^2$, which is bounded on the fine split scale. The trace of the imaginary outer-product difference is $T=2d^2+o(d^2)$, and the squared difference norm is $\rho^2=d^2+g^2$. The seven rows impose
$$
|X|,|Y|,|z|\le d,\qquad |X|+|Y|+|z+T|\le2d .
$$
If the measured axial component $z$ is nonnegative, the sum of the three coordinate magnitudes is at most $2d-T$, so the coordinate-cap bound forces $g\le d-T$, or $u\ge2+o(1)$. The calibrated frame attains this threshold to leading order.

For a negative $z$, the smallest attainable projection is
$$
z_-=d\cos\eta-g\sin\eta
   =\left(u/\sqrt2-\sqrt2\,\nu\right)d^2+o(d^2).
$$
Thus any such negative $z$ is $O(d^2)$. The two horizontal coordinate caps require $g\le d+o(d^2)$, or $u\ge o(1)$. In this regime the minimal horizontal sum for fixed norm is $d+\sqrt{g^2-z^2}=d+g+o(d^2)$. It is attained by saturating one horizontal cap and taking the other coordinate to supply the remaining norm. The best negative projection is the permitted value closest to $-T$. Up to $o(1)$ at the $d^2$ scale, the feasibility test is therefore
$$
u\ge0,\qquad u\ge\left(2+u/\sqrt2-\sqrt2\,\nu\right)_+ .
$$
If the lower axial endpoint lies above zero, there is no negative projection and the calibrated alternative applies. Whenever the displayed condition improves the calibrated threshold, the endpoint is strictly negative, with positive fixed slack in the split sufficient for the finite-span inequalities. Minimizing between the two projection cases gives $u_\nu$. Substitution of $\delta=\epsilon^2/2+ud/2+o(\epsilon^2)$ into the length Hessian gives the price. As in the calibrated proof, a calibrated witness localizes every better route to this fine split scale.

The bounded-tilt lower bound of seven applies on both sides of this boundary because a fixed small multiple of $\epsilon$ is available. When $\nu>1$, all three doubled coordinate types remain necessary. The small planar witnesses already force the axial and $Y$ rows. When the doubled $X$ row is absent, align the difference of the longest route along $X$. Its transverse gap satisfies $g>d$, by the fine split expansion at the length maximum. This alignment can be done at tilt $\arctan(d/g)<\pi/4$, and the remaining rows are strictly below the budget at leading order.

Suppose a directed real-factor corner with signs $(s_1,s_2,s_3)$ is absent. Work in the height-carrying-first order. In the missing-corner construction use any sufficiently small fixed $h>0$, set $u=2-h/2$, and rotate the difference to
$$
(s_1 a,s_2 a,s_3h d^2),\qquad a=\sqrt{(\rho^2-h^2d^4)/2}.
$$
Rotate the perpendicular part of the common imaginary mean in the measured transverse plane. The available real-factor corners add at most $(2-h+o(1))d^2$ above $2a$. The active half-unit pairs add at most $(1+h+o(1))d^2$. For $h<1/4$ both are below the chosen deficit $ud^2$. The pure coordinate caps hold. Thus the remaining rows accept a split of strictly lower leading length price.

To compute the witness tilt, write $E=\Delta U/\rho$ and let $P$ be the unit component of the mean imaginary vector perpendicular to $E$. Along the true chord that mean has component $d/2+o(d)$. Its component along $E$ is $T/(2\rho)+o(d)$, by the squared-norm identity. Since $n\cdot E=d/\rho$, the perpendicular component has inner product $o(d)$ with $n$. Its norm is of order $K$, so $n\cdot P=o(\epsilon)$. Choose the sign of the rotated $P$ so that the remaining component of $n$ points toward the positive measured third axis. The new third components of $E,P$ are $s_3h d^2/\rho,0$. The remaining true-chord component has size $g/\rho+o(d)$, since $(n\cdot P)^2=o(d)$. The resulting tilt is
$$
\frac{\pi}{4}+\left(\frac{u}{2}-\frac{s_3h}{\sqrt2}\right)d+o(d).
$$
For every $\nu>1$ one can choose a fixed $h>0$ small enough that this lies within the cap for either third sign. Omitting any directed real-factor corner therefore lowers the leading price. This proves eleven-address necessity in this interval. The replay evaluates the axial-endpoint test and the tilt of the two missing-corner signs on the finite-spin formulas.

### Exact onset and saturation of the seven-address length price {#ou-rh-waist-one-join-exact-tilt}

Keep the thin middle-axis mount, forward budget $2d$, and seven addresses $12,13,18,22,79,118,142$. For a fixed split in the fine regime let $g$ be the transverse gap at the matching waypoint sign, $\rho^2=d^2+g^2$, and $T$ the trace of the imaginary outer-product difference. Assume the span is sufficiently short, so $0<T<d/2$. For this split the least common tilt cap that allows the seven rows to fit budget $2d$ is
$$
\begin{cases}
0,&g\le d-T,\\[2pt]
\displaystyle\arctan(d/g)+\arcsin\!\left(
\frac{\sqrt{2g^2-(d-T)^2}-(d-T)}{2\rho}\right),
&d-T<g\le\sqrt{d^2+T^2}.
\end{cases}
$$
For $g>\sqrt{d^2+T^2}$ the budget is infeasible for every common rotation.

Write $\delta_{\mathrm{cal}}$ and $\delta_{\mathrm{sat}}$ for the unique fine splits solving $g=d-T$ and $g^2=d^2+T^2$ in the height-carrying-first order. The length-maximizing split is $\delta_{\mathrm{cal}}$ up to the onset cap $\eta_{\mathrm{on}}=\arctan(d/g(\delta_{\mathrm{cal}}))$. Between onset and saturation it is the unique split on the second branch whose required tilt equals the cap. From the saturation cap $\eta_{\mathrm{sat}}$ onward it is $\delta_{\mathrm{sat}}$. On the cubic-middle native schedule the two cap angles satisfy, in radians,
$$
\eta_{\mathrm{on}}=\frac{\pi}{4}+d+\frac{19}{2}d^2+o(d^2),
\qquad
\eta_{\mathrm{sat}}=\frac{\pi}{4}+\sqrt2\,d+
\left(\frac5{\sqrt2}-1\right)d^2+o(d^2).
$$

The seven rows bound each coordinate magnitude by $d$ and impose $|X|+|Y|+|z+T|\le2d$ in the measured frame. A nonnegative $z$ implies $g\le d-T$ by the coordinate-cap inequality. Conversely, if $g\le d-T$, the true axial direction and a roll aligned with the transverse difference meet all the bounds. For $g>d-T$ a feasible projection is therefore $z=-x<0$ with $x\le d$. When $x\le g$, the least horizontal sum at the required squared norm is $d+\sqrt{g^2-x^2}$, provided the two horizontal caps can be met. Thus the test is
$$
\sqrt{g^2-x^2}+|T-x|\le d.
$$
This inequality includes the horizontal caps. For $0\le x\le T$ we have $x<g$ in the fine regime. The test is equivalent there to $g^2\le x^2+(d-T+x)^2$. The right side strictly increases with $x$. It yields the least negative-projection depth
$$
x_*=\frac{\sqrt{2g^2-(d-T)^2}-(d-T)}2
$$
whenever $d-T<g\le\sqrt{d^2+T^2}$. If $g>\sqrt{d^2+T^2}$ then $g>d$, so $x<g$ throughout the possible interval. For $T\le x\le d$ the squared upper bound is $x^2+(d+T-x)^2$, whose maximum on that interval is $d^2+T^2$. This proves infeasibility above saturation. Rotating the measured axis away from the transverse direction in its plane with the true axis gives projection $\rho\sin(\arctan(d/g)-\eta)$. The least cap reaching $-x_*$ therefore gives the displayed formula.

Any route longer than the calibrated witness lies on the fine scale by the length Hessian. The opposite waypoint sign is excluded by the three coordinate caps. The length advantage of the height-carrying-first order relative to the other is of order $\alpha^3\epsilon^2$, greater than the calibrated loss of order $\alpha\epsilon^4$. In the surviving order length strictly decreases on the relevant split range, which is to the right of its length maximum. The gap satisfies $g'(\delta)=-2d+o(d)$ there. The triangle scalar is even in $\delta$ and $T'(\delta)=O(K^2|\delta|)$ with $K=-\log c$. The two scalar equations for $\delta_{\mathrm{cal}}$ and $\delta_{\mathrm{sat}}$ consequently have unique nearby roots. On the second branch the partial derivative of required tilt with respect to $g$ is $(1/\sqrt2-1/2+o(1))/d$, while that with respect to $T$ is $O(1/d)$. As a function of $\delta$ the required tilt is strictly decreasing. This proves the piecewise length-maximizing rule at finite span.

For the angle coefficients let $C=\cos\alpha$, $B=\cos\beta$, $t=1-C^2$, and $c=C^2B$. The squared scalar part of the ordered return and its squared weighted axial coordinate are
$$
w_{\mathrm D}^2=\frac{(1+C)^2(1+B)}{4(1+c)},\qquad
d^2=\frac{t^2(1-B^2)}{16(1-c^2)}.
$$
These follow from its endpoint-axis determinant and the product-Gram scalar formula. The balanced triangle has squared scalar $(1+\sqrt c)^2/[2(1+c)]$. Writing $k=1-B$, the difference $T_{\mathrm{bal}}$ between the latter scalar and $w_{\mathrm D}^2$ satisfies
$$
\frac{T_{\mathrm{bal}}}{d^2}
=\frac4{2-k}\left(1+\frac{C^2 k}{t}\right)
\left(1-\frac{2Ck}{t(1+\sqrt B)^2}\right)
=2+\tfrac12\epsilon^2+o(\epsilon^2).
$$
Here $k/t\sim\epsilon^2/2$. The exact triangle radius formula gives
$T(\delta)-T_{\mathrm{bal}}=(K^2/4)\delta^2(1+o(1))$. Since $d\sim K\epsilon/(4\sqrt2)$, this contributes $8\delta^2/\epsilon^2$ to the quotient $T/d^2$ at leading order. The native scale has $d/\epsilon^2\to1/2$, $\delta_{\mathrm{cal}}\sim\epsilon^2$, and $\delta_{\mathrm{sat}}\sim\epsilon^2/2$. Therefore
$$
\frac{T_{\mathrm{cal}}}{d^2}=2+17d+o(d),\qquad
\frac{T_{\mathrm{sat}}}{d^2}=2+5d+o(d).
$$
At onset the angle is $\arctan(d/(d-T_{\mathrm{cal}}))$. At saturation it is $\arctan(d/\sqrt{d^2+T_{\mathrm{sat}}^2})+\arcsin(T_{\mathrm{sat}}/\sqrt{2d^2+T_{\mathrm{sat}}^2})$. Taylor expansion gives the two coefficients. The replay checks the scalar and determinant formulas, the intermediate threshold equation, and both angle coefficients with high-precision finite Spin.

### Forward calibration by the physical departure tangent {#ou-rh-waist-one-join-body-axis}

Use the thin middle-axis native clock, the same signed endpoints, and the prescribed inverse-Gauss images of all minor normal arcs, including the return edge. Let $n$ be the normal-sphere departure tangent of the direct arc and $b$ the actual unit departure tangent of its inverse-Gauss image. Hold the forward budget at $2d$, where $d=\Delta U\cdot n$ is the calibrated axial difference, and permit free common roll with the measured third axis fixed to $b$. For each prefix from $142$ through $286$, the longest feasible one-join route has fine split and length price
$$
\delta_b=\left(\frac{R+3}{8}+o(1)\right)\epsilon^2,\qquad
L_{\max}-L_b
=\left(\frac{\mu(3R+1)^2}{4096}+o(1)\right)\alpha^9 .
$$
Here $\epsilon=\beta/\alpha$, $\mu=1/\sqrt2-1/2$, $\lambda=1/\sqrt2$ and $R=(\lambda/\mu)^2$.

By the ambient tangent-plane connection formula, the exact Levi-Civita transport on each prescribed inverse-Gauss arc is the orthogonal minimal normal-plane rotation. Along the normal great circle the generator $N'N^{\mathsf T}-N(N')^{\mathsf T}$ has constant plane and coefficient equal to angular speed. The tangent hyperplane at the body point and at its normal-sphere image is the same Euclidean space $N^\perp$. The ordered rotation products therefore agree as tangent maps under this ambient identification. The chosen near-identity Spin lifts agree, and $\Delta U$ is also the actual weighted Spin difference. [Bilateral rotors for the actual normal connection](appendix-a-arc-body-transport.md#ou-body-normal-bilateral-rotor-transport)

At the waist the inverse-Gauss differential has eigenvalues $\mu$ in the angular directions and $\lambda$ along the height axis $f$. With $h=n\cdot f$ and $m=(f-hn)/\sqrt{1-h^2}$, its normalized image of $n$ is
$$
b=\frac{\mu n+(\lambda-\mu)h f}{\sqrt{\mu^2(1-h^2)+\lambda^2 h^2}}
=\cos\vartheta\,n+\sin\vartheta\,m .
$$
For positive middle height, $h\sim\epsilon/\sqrt2$ and $\vartheta\sim(\sqrt R-1)\epsilon/\sqrt2$. The opposite height choice follows by the waist reflection. Fine splits near the length maximum have true transverse gap $g/d=1+\epsilon^2-2\delta+o(\epsilon^2)$ and trace $T=2d^2+o(d^2)$. In the $(u,m,n)$ coordinates of the signed Spin locus, the two $u$ coordinates are respectively $o(d)$ and $\pm(d+o(d))$. The squared transverse norm difference is $d^2+o(d^2)$. It follows that the difference of the two squared $m$ coordinates is $2d^2+o(d^2)$. Since their sum is asymptotic to $-K/2$ with $K=-\log c$, the actual difference of those coordinates is
$$
\Delta U\cdot m=-4d^2/K+o(d\epsilon)
             =-\left(1/\sqrt2+o(1)\right)d\epsilon .
$$
Write $J=(R-1)/4$, $d_b=\Delta U\cdot b$, and $g_b^2=d^2+g^2-d_b^2$. The angle and difference formulas give
$$
d_b/d=1-J\epsilon^2+o(\epsilon^2),\qquad
g_b/d=1+(1+J)\epsilon^2-2\delta+o(\epsilon^2).
$$
The two individual axial readings change at order $d$, since their common $m$ component is of order $K$. Their difference keeps the axial coefficient and changes at the smaller order $d\epsilon^2$.

For every allowed roll, the four positive-third real-factor corners bound $|X|+|Y|+d_b+T$, because $d_b,T>0$. At budget $2d$ their bound implies $|X|+|Y|\le d+O(d\epsilon^2)$. Since $X^2+Y^2=g_b^2$ and $g_b/d\to1$, the smaller coordinate is $O(d\epsilon^2)$. Each horizontal doubled row imposes its coordinate cap $d$. Hence $g_b\le d+o(d\epsilon^2)$, which gives $\delta\ge(1+J)\epsilon^2/2+o(\epsilon^2)$. On the native schedule $2d/\epsilon^2\to1$ and $J>1$. At this threshold the sum $d_b+g_b+T$ has slack at scale $d\epsilon^2$ because it is $2d+(1-J+o(1))d\epsilon^2$.

For attainment choose the height-carrying-first order and align the transverse difference along $-Y$ in the frame with third axis $b$. The common leading Spin component points along $+X$. The two potentially amplifying directed half-unit corners in this alignment first occur at $287,446$, so all active half-unit corners in these prefixes attenuate at order $Kd$. The active two-coordinate rows have even half-gap at most $(1+o(1))d^2$. To see this, let $e_b$ be the direction of the projected difference and let $V$ be the mean imaginary vector. Its projections on $b,e_b$ sum to $d+o(d)$, using $V\cdot\Delta U=T/2+o(d^2)$ and $d_b\sim g_b\sim d$. Each projection is $O(d)$. In an active two-coordinate row the two half-unit sign vectors agree on the $(e_b,b)$ plane and disagree on its perpendicular axis. They therefore cancel the off-plane mixed term. Evaluating the in-plane term and subtracting the trace leaves the stated bound. Thus the real-factor slack controls all active nondoubled rows. The pure doubled rows fit at any split above $(1+J)\epsilon^2/2$ by a fixed positive multiple of $\epsilon^2$ for sufficiently short spans.

The feasible witnesses localize every longer candidate to the fine split scale. The opposite waypoint sign has a much larger transverse gap, and the height-carrying-first order gives the longer unconstrained route by a gap of order $\alpha^3\epsilon^2$. The length loss in that order is $(\mu+o(1))\alpha(\delta+J\epsilon^2)^2$. Substituting the sharp split yields $(\mu+o(1))\alpha\epsilon^4(3R+1)^2/64$. The native relation $\epsilon\sim\alpha^2/(2\sqrt2)$ gives the ninth-order coefficient. The replay evaluates the ambient rotation products and all actual forward gate factors through zero $286$ on both sides of the threshold.
