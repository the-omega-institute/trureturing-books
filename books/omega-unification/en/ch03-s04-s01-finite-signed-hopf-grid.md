# Finite Signed Hopf Transport from Two Comparisons

## Two unsigned phase readings recover the endpoints {#ou-finite-signed-hopf-grid}

Use the centered zero–π S arc and upper semicircle of radius $R=1/2$, with common arclength coordinate $s\in[0,L]$, $L=\pi R$. Put $m=L/2$, $c=R/(1+R^2)$, and

$$
a(s)=\frac{\operatorname{sgn}(s-m)R\sin^2((s-m)/R)}
           {1+R^2\sin^2((s-m)/R)}.
$$

In the oriented carrier plane the Hopf connection has arclength coefficients $a(s)$ on the S arc and $-c$ on the outer arc. Radial closures contribute zero. For a common history with endpoint coordinates $x,y$ the resulting angles are $I=\int_x^y a(s)\,ds$ and $-c(y-x)$. Their difference is $I+c(y-x)$. Retracing cancels in both integrals. A coherent transverse comparison of the two phases and the outer-arc comparison give the deficits

$$
D_J=\sin^2(I+c(y-x)),\qquad D_O=\sin^2(c(y-x)).
$$

**Endpoint recovery.** The two deficits determine $\{x,y\}$ whenever $x\ne y$. Indeed $a$ is strictly increasing and odd about $m$, and $c+a\ge0$. Its integral after adding $c$ over the whole carrier is $cL=\pi/5$. Thus the two absolute phase angles are $\arcsin\sqrt{D_J}$ and $\arcsin\sqrt{D_O}$ on their unique branches. Write $d=|y-x|$ and $l=\min(x,y)$. The outer comparison gives $d=\arcsin\sqrt{D_O}/c$. The coherent comparison gives

$$
\frac{\arcsin\sqrt{D_J}}{d}-c
 = A_d(l),\qquad A_d(l)=\int_0^1 a(l+du)\,du.
$$

The moving average is strictly increasing on $[0,L-d]$, so its value fixes $l$. At $d=L$ the endpoints are $0,L$. At $d=0$ both deficits vanish for every position.

**Time orientation.** For a grid whose first three positions are distinct, the first two unordered endpoint sets share exactly the middle position. This orders the first pair. Each later nonconstant interval then supplies the other endpoint of its reconstructed pair. A zero length identifies equal consecutive positions once either position is known. In the stationary folded Brownian model, every pair of coordinates at distinct deterministic times has a joint density, so a fixed grid with at least two intervals satisfies the distinctness condition almost surely. The reconstructed coordinates give the signed canonical tangent and radial-closure phases for every interval between grid times. One relative comparison channel on its own permits translation in the coordinate $Q(s)=\int_0^s(c+a(u))\,du$ for finite grids in the interior. These translations preserve every pairwise relative angle.

## Stability for short intervals {#ou-finite-signed-hopf-grid-stability}

For fixed $R$, the three zeros of $a'$ are $0,m,L$. The nonnegative derivative is bounded below by a positive constant times the distance to this set. Integrating over an interval of length $h$ gives $a(s+h)-a(s)\ge c_R h^2$ for a constant $c_R>0$. For example the subset of the interval within distance $t$ of the three zeros has length at most $6t$. The same bound under the moving average gives $A_e'(l)=[a(l+e)-a(l)]/e\ge c_R e$.

Suppose each comparator is estimated with $M$ conditionally independent Bernoulli shots on the fixed history. For success probability $\sin^2\theta$, the estimator $\arcsin\sqrt{\overline{Y}}$ has tail $2e^{-M\beta^2}$ at angle deviation $\beta$. The binomial Chernoff bound applies because the divergence to angle $\theta'$ is at least $-2\log\cos(\theta'-\theta)\ge|\theta'-\theta|^2$. The cosine is the affinity of the two Bernoulli laws. Hence an angle error $\beta$ at each comparison gives endpoint error at most $C_R\beta/d^2$ when $\beta\le cd/4$. To obtain this bound, estimate $d$ from the outer angle, divide the relative angle by the estimated length, and invert the estimated moving average using its derivative bound. Clip the length and moving average to their admissible ranges. Adjacent intervals can be matched by closest pair whenever the resulting position error is less than one quarter of the smallest separation in any consecutive triple.

For a short interval with fixed $d$ and $0\le l\le d$, the statistical order is sharp. There $c+a(s)$ is comparable to $s^2$, so the relative angle and the S-arc angle change by at most $C_R d^2|\Delta l|$ when $l$ varies. The product of their Bernoulli affinities stays bounded away from zero when $|\Delta l|$ is a sufficiently small constant times $\min(d,1/(d^2\sqrt M))$. The two-point testing bound then forces expected positional error at least a constant times that quantity, even if the S-arc comparator is also supplied.

These are geometric comparisons on one history. Using a Riemann-zero or native-gate channel to supply the coherent relative fidelity requires a calibration of that channel. The frozen [critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh) places every retained nontrivial zero on $\operatorname{Re}\rho=1/2$. The finite inverse uses the same connection angles for any retained mark when these comparisons have been calibrated.

## Memory variance and finite-frame resolution {#ou-finite-signed-hopf-memory-variance}

**Can two preparations agree in mean and differ in memory variance?** Choose $d\ge2$ independent uniform native gates and retain the words that preserve preparation-side clock equivalence. The right composite is uniform over the four even sign changes. Independently the left composite is uniform over signs conditional on its cyclic shift, whose zero residue has probability $[1+2(-1/2)^d]/3$. To see the uniformity, condition on a sequence of shifts. Each new independent uniform sign factor multiplies a permutation of the preceding signs within the same four-element group.

Let a rank-two memory projector be $P=I/2+\sum_{r,s}a_{rs}L_{e_r}R_{e_s}$, where $e_r,e_s$ run through $i,j,k$. The other six nonconstant basis operators are skew, so they have zero coefficient in $P$. Orthogonality of this basis and $\operatorname{tr}[(P-I/2)^2]=1$ give $\sum a_{rs}^2=1/4$. Write $M=R_q$ for a unit preparation $q$. The expectation of $L_{e_r}R_{e_s}$ on $q$ is $-M_{rs}$. The independent left and right signs cancel every mixed term in the variance. Averaging the remaining squared entry over the left shifts uses the unit norm of its column, giving
$
\operatorname{Var}\bigl(\|P A q\bar B\|^2\mid\text{compatible}\bigr)
 =\frac1{12}+\left(-\frac12\right)^d
 \left(\sum_{r,s}a_{rs}^2M_{rs}^2-\frac1{12}\right).
$
The mean is $1/2$ for every input. For $P=(I-L_jR_j)/2$, the preparations $1$ and $(1+i)/\sqrt2$ have the same Hopf direction $i$ and respective entries $M_{jj}=1,0$. Their two-step variances are $1/8$ and $1/16$. This fixed transverse probe detects a difference in the preparations.

Taking the nine projectors $(I-L_{e_r}R_{e_s})/2$ recovers all nine squares $M_{rs}^2$ from their variances. These squares classify the exact equivalence of all rank-two variance readings. Indeed, when two orthogonal matrices have the same entry squares, the squared complementary entry fixes the square of each two-by-two minor and hence the signed product around each rectangle of nonzero entries. Relative signs agree around every rectangle. In the bipartite graph of the common support, a chordless six-cycle would leave adjacent rows sharing exactly one nonzero entry, contradicting orthogonality. Every cycle is therefore a sum of rectangles, so the relative edge signs factor into row and column signs. For two rotations their sign matrices have equal determinants, and simultaneous negation makes both even if needed. For spinors the variance equivalence is the two-sided $Q_8$ orbit.

On a Hopf fiber write $M=[x\ y\ z]$. Replacing $q$ by $q e^{i\theta}$ fixes $x$ and sends the $j$ column to $y\cos2\theta+z\sin2\theta$. Its three squares equal $(1-x_r^2)/2+C_r\cos4\theta+D_r\sin4\theta$ with $C_r=(y_r^2-z_r^2)/2$ and $D_r=y_rz_r$. The determinant on rows $r,s$ is $(y_rz_s-z_ry_s)(y_ry_s+z_rz_s)/2=-\varepsilon_{rst}x_rx_sx_t/2$. Thus every phase on the fiber is uniquely determined modulo $\pi/2$ when all three coordinates of $x$ are nonzero. If a coordinate vanishes, the matrix with rows $(C_r,D_r)$ has rank one. Interior readings then leave a reflection ambiguity, and each extreme reading determines one phase. For full rank denote its least singular value by $\sigma_{\min}$. The linear gain from variance error to the two phase coordinates is $4\cdot2^d/\sigma_{\min}$. A compatible-word probability error $\Delta$ perturbs each conditional variance by $O(\Delta)$ for sufficiently small $\Delta$, since the ideal conditioning probability is at least $1/4$. The arithmetic word error $O(2^d/H+1/\log T)$ then yields phase-coordinate recovery on a fixed full-rank fiber when $4^d=o(H)$ and $H=O(\log T)$.

**Which Hopf directions minimize the phase inversion gain?** For the matrix $B$ with rows $(C_r,D_r)$, Cauchy–Binet gives $\det(B^{\mathsf T}B)=3x_1^2x_2^2x_3^2/4$. Squaring the row lengths gives $\operatorname{tr}(B^{\mathsf T}B)=(1+\sum_r x_r^4)/4$. The least squared singular value is at most the square root of the determinant, hence at most $1/6$ by the arithmetic–geometric mean inequality. Equality holds exactly at $x_r^2=1/3$ for all three coordinates. There both squared singular values are $1/6$, so the optimal linear gain is $4\sqrt6\,2^d$.

An integer quaternion gives a rational Hopf direction and cannot reach these diagonals exactly. In $D_4$, use $(0,A,B,-B)$ with $A$ even. Its squared norm is $N=A^2+2B^2$, and its direction has numerator $(A^2-2B^2,2AB,-2AB)$. Take $u+B\sqrt3=(1+\sqrt3)(2+\sqrt3)^k$ and $A=u+B$. The two coefficients stay odd and $u^2-3B^2=-2$, so the two distinct coordinate magnitudes differ by $2/N$. Unit length puts $1/\sqrt3$ between them. These preparations approach the best direction with error of order $1/N$.

For a finite calibration, $(0,8,3,-3)$ has $N=82$ and direction $(23,24,-24)/41$. Its least squared singular value is $529/3362$. An exact check of all $40{,}536$ nonzero labelled $D_4$ preparations with $N\le128$ finds no larger value. For $p=529/3362$ the test compares $\operatorname{tr}(B^{\mathsf T}B)-2p$ and $\det(B^{\mathsf T}B-pI)$ by rational arithmetic. Both would be strictly positive if both eigenvalues exceeded $p$. There are $96$ attainments, with least squared norm $82$.

**How far apart can two preparations be when the Hopf direction is also unknown?** Draw $d\ge2$ independent uniform native bilateral hexagram gates and retain the words that preserve preparation-side clock equivalence. Write $V$ for the nine rank-two conditional variances, $X(M)=(M_{rs}^2)$ for the squared entries, and $\mathcal D$ for the four even diagonal sign matrices. With maximum entrywise error $h=\|\Delta X\|_{\max}$, the formula $V_{rs}=1/12+(-1/2)^d(M_{rs}^2/4-1/12)$ gives the first equality below. For every pair of rotations $R,S$,

$$
h=4\cdot2^d\|\Delta V\|_{\max},\qquad d_{\mathcal D}(R,S)=\min_{D,E\in\mathcal D}\|R-DSE\|_F\le16h^{1/3}.
$$

`ARGUED` The distance is taken between bilateral $Q_8$ preparation orbits. One of the six signed terms in $\det R=1$ is at least $1/6$. Apply the same orientation-preserving signed column permutation to both matrices so that this term becomes the product of three positive diagonal entries of $R$. Each is at least $1/6$. For any rotation $M$, the cofactor identity gives $2M_{11}M_{22}M_{33}=M_{11}^2M_{22}^2+M_{33}^2-M_{12}^2M_{21}^2$. Its right side changes by at most $5h$.

For $h\le1/30$ the diagonal product of $S$ is positive too. An even row sign change makes its diagonal positive, and corresponding diagonal entries now differ by at most $6h$. Take unit quaternion lifts $q=(w,x,y,z)$ with positive scalar part. The four coordinate squares are $(1+\sum_i s_iM_{ii})/4$ for the four even sign triples $s$. Thus $w\ge1/2$ and the two vectors of coordinate magnitudes differ by at most $\sqrt{18h}$ in Euclidean norm.

Conjugation by $Q_8$ can flip any two imaginary signs. Equal sign products allow every sign to match, and a zero coordinate can take either sign. For opposite products, $16wxyz=M_{21}^2-M_{12}^2$ gives $|wxyz|\le h/8$ for either lift. Leave only its smallest imaginary coordinate mismatched. This adds at most $2(h/4)^{1/3}$ to the chord bound. Now $\|R_q-R_p\|_F^2=8(1-\langle q,p\rangle^2)\le8\|q-p\|^2$ gives the estimate. For $h>1/30$ use the rotation diameter $2\sqrt2$. The argument allows the two points to cross between alignment strata.

Take $q_\pm=(w,t,t,\pm t)$ with $w=\sqrt{1-3t^2}$ and $0<t\le1/2$. All six off-diagonal squared entries differ by $16wt^3$ in absolute value and the diagonals agree. For the sixteen choices $a,b\in\{1,i,j,k\}$ the values of $|\langle q_+,a q_-\bar b\rangle|$ are $w^2+t^2,|w^2-3t^2|,2t^2,2wt$, with maximum $1-2t^2$. Hence $d_{\mathcal D}=4\sqrt2\,t\sqrt{1-t^2}$. As both points approach the identity, every exponent greater than $1/3$ fails. Common multiplication by any orientation-preserving signed permutation gives the same witness there. At $(w,t)=(13/14,3/14)$ the entrywise gap is $351/2401$, and enumeration of all sixteen sign pairs gives $d_{\mathcal D}^2=3366/2401$.

Away from axis alignments, orthogonality allows at most one zero entry. Pick two rows with all entries nonzero. Nearby, their signs are fixed and each entry error is its squared-entry error divided by a sum of magnitudes bounded away from zero. The cross product supplies the third row, giving local linear recovery.

At exactly one alignment, choose axes so the base rotates about the first axis by $0<|\theta|\le\pi/4$. Nearby, the diagonal is positive and $w|x|\ge c>0$. For opposite sign products, $|yz|\le h/(8c)$, so the chord bound improves to $O(\sqrt h)$. Mix rows one and two of the base by a small angle $s$. Their disjoint supports give $h=\sin^2 s$, and the distance to the base orbit is $2\sqrt2|\sin(s/2)|$. Thus $1/2$ is optimal.

With one endpoint fixed at a signed permutation, move it to $I$. Nearby, $\|I-S\|_F^2=2\sum_i(1-S_{ii})\le6h$, and a coordinate-plane rotation attains square-root order. At a permutation the fixed-endpoint exponent is therefore $1/2$, while two moving endpoints have exponent $1/3$.

Reading the oriented Hopf vectors of two orthogonal axes in a common calibrated frame gives the global linear bound $d_{\mathcal D}\le\sqrt2 E$ in their joint Euclidean error $E$. The finite gate argument is independent of the zero spectrum. Transfer to actual zeros uses the six-prime word encoding and its error bound for the conditional distribution, with [@thm-ou-ch03-imported-rh] supplying the critical-line input. Identifying the preparation orbit with spacetime equivalence of one- and two-orthogonal routes on minimal circular arcs requires a route-to-preparation map and a calibrated clock and readout.
