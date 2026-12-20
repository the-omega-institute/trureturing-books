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
