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

## Recovering a Cayley preparation from its Hopf coordinates {#ou-finite-signed-hopf-cayley-preparation}

`MODEL` Suppose the proxy input $z=1/2+u+ih$ with $h>0$ can directly prepare the complex projective spinor $[z:z-1]$. Put $S_z=u^2+h^2+1/4$ and take the unit complex pair $(a,b)=(z,z-1)/\sqrt{2S_z}$. In the frozen spinor convention, the corresponding quaternion is $q=a-jb$, with $ij=k$. A common complex phase on the pair multiplies $q$ by that phase on the right and leaves $H_i(q)=qi\bar q$ invariant. [Frozen spinor and Hopf coordinates](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_bornProbability_spinor)

`ARGUED` Report the coordinates of $H_i(q)$ in the order $(k,j,i)$. Since $\bar z(z-1)=S_z-1/2+ih$ and $|z|^2-|z-1|^2=2u$, the readout and its inverse are

$$
V(z)=\left(1-\frac{1}{2S_z},\frac{h}{S_z},\frac{u}{S_z}\right),\qquad
(u,h)=\frac{(V_3,V_2)}{2(1-V_1)}.
$$

The Hopf inner-product identity makes the squared chord between two readings equal to $4(1-|\langle(a,b),(a',b')\rangle|^2)$. The Gram determinant of the unit pairs is the squared modulus of their determinant, and the determinant of the unnormalized columns $(z,z-1)$ and $(w,w-1)$ is $w-z$. Thus

$$
\lVert V(z)-V(w)\rVert=\frac{|z-w|}{\sqrt{S_z S_w}}.
$$

**Worst-case inversion error for the full state.** `ARGUED` On the height box $[-H,H]\times[H,2H]$ with $H\ge1$, put $P=5H^2+1/4$ and suppose the three-coordinate report $p$ is within Euclidean distance $e$ of the true state. The optimal estimate is the center of the smallest circle enclosing all compatible inputs. For $0\le e\le H/P$, the exact worst-case input error is

$$
R_H(e)=\frac{Pe}{\sqrt{1-4(P-H^2)e^2}+2He}
      =Pe-2HPe^2+O_H(e^3).
$$

The compatible set is the height box intersected with a disk, a disk exterior, or a half-plane. Its enclosing radius is half its diameter. A pair whose report chord has length at most $2e$ can share the midpoint report. At input distances up to $2H$, the shortest chord comes from a horizontal pair on the top edge, with one point at an outer corner. At longer distances, the pair lies on opposite vertical sides, with the higher point at the top edge. With height difference $b$, its chord is $\sqrt{4H^2+b^2}/\sqrt{P(P-4Hb+b^2)}$, strictly increasing for $b\in[0,H]$. Solve for $b$ at chord length $2e$ to obtain risk $\sqrt{4H^2+b^2}/2$ until saturation. The full-box risk first reaches $\sqrt5H/2$ when opposite corners can share a report, at $e=\sqrt5H/[2\sqrt{(2H^2+1/4)P}]$. [Proof of the disk geometry, chord optimum, and saturation threshold](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7283139715)

By [@thm-ou-ch03-imported-rh], actual nontrivial zeros project to $u=0$. Put $P_0=4H^2+1/4$. Before saturation, the same midpoint test gives continuous-height error $P_0e/(\sqrt{1-e^2}+4He)$, reaching the saturation value $H/2$ at $e=H/[2\sqrt{P_0(H^2+1/4)}]$. For actual zeros, take half the largest height difference among zero pairs that can share a report.

On the height band $|u|\le H,\ H\le h\le2H$ with $H\ge1$, the ratio of chord to input distance is between $1/(5H^2+1/4)$ and $1/(H^2+1/4)$. The bounds are approached by coalescing inputs in the band at $(H,2H)$ and $(0,H)$, respectively. Use the [fixed-window score $R_Q$](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock) at $Q\ge4096$ with an independently prepared signed zero spectrum. Applying it to each coordinate preserves the quadratic order of the inverse gain. [Frozen Hopf inner-product identity](lean:D5/S3/Quantum/AURICOmega/QuaternionRayKernel.rayKernel_eq_hopf)

**Optimal axes at the original scale.** With the original preparation ($\lambda=1$), put $P=5H^2+1/4$, $g=H/P$, and $E=\sqrt{1-g^2}$. Set $c_0=1-1/(2P)$ and $c_1=2H/P$. The plane normal $n_*=(c_0,c_1,0)/E$ bisects the two outer-corner states $V(\pm H,2H)$. Take the orthogonal measurement axes $(c_1,-c_0,0)/E$ and $(0,0,1)$. Relative to Euclidean input distance, the sharp global lower coefficient is $E/P$ for Euclidean report distance and $E/[P\sqrt{1+E^2}]$ for the maximum norm on separate readings. Tangent planes at the outer corners give upper bounds for every pair of axes. The normal component is positive throughout the box. Projecting the spherical chord attains the Euclidean bound, and using the difference of the squared normal components gives the maximum-norm bound. Input pairs approaching an outer corner attain both coefficients in the limit. [Sharp two-axis bounds and rational secant replay](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7282805264)

**Optimal two-coordinate readout on the height band.** `MODEL` Suppose the full preparation can accept the rescaled proxy $1/2+(z-1/2)/\lambda$ for one known $\lambda>0$ fixed across the band. With $\zeta=u+ih$ the prepared ray is $[\zeta+\lambda/2:\zeta-\lambda/2]$. Set $S=u^2+h^2+\lambda^2/4$. The coordinate and chord formulas above give

$$
\begin{aligned}
n&=(1-\lambda^2/(2S))k+(\lambda h/S)j+(\lambda u/S)i,\\
\|n-n'\|&=\frac{\lambda|\zeta-\zeta'|}{\sqrt{SS'}}.
\end{aligned}
$$

`ARGUED` Over all scales and all fixed pairs of orthogonal unit readout axes, the largest infimum of the secant gains is $2/(5H)$, so the best inverse Lipschitz constant is $5H/2$. The choice $\lambda=2\sqrt{5}H$ attains it with the signed $i,k$ coordinates. To read these, compare the same $H_i$ vector by signed inner products with $H_i(1)=i$ and $H_i(g^2)=k$, where $g=(1+i+j+k)/2$ and native address $30$ sends the reference spinor $1$ to $g^2$.

Let $P$ be the orthogonal projection onto the $i,k$ plane, $D=n-n'$ and $M=(n+n')/2$. Since $D\perp M$ and $\|M\|\le1$, resolving $j$ along and perpendicular to $M$ gives $\|PD\|\ge M_j\|D\|$. At the chosen scale, $h/S^2\ge1/(50H^3)$. At fixed $h$ the minimum is at $|u|=H$, where $h/(6H^2+h^2)^2$ can have only an interior maximum, with endpoint values $1/(49H^3)$ and $1/(50H^3)$. Thus $M_j\ge\lambda(S+S')/(100H^3)$. Using $S+S'\ge2\sqrt{SS'}$ and the chord formula gives $\|PD\|\ge2|\zeta-\zeta'|/(5H)$.

For any readout plane let $e$ be its unit normal. The chord formula gives the local gain $\lambda/S$ in every tangent direction. Removing the $e$ component of a unit tangent vector loses at most $1-(e\cdot n)^2$ of its squared length, so the projection's minimum gain is $|e\cdot n|$. By taking interior limits at $(\pm H,2H)$ the infimum of the secant gains is therefore at most the smaller of the two local minimum gains. The Hopf vectors at these corners are $n_\pm=n_0\pm s i$, with $s=\lambda H/(5H^2+\lambda^2/4)\le1/\sqrt{5}$ and $n_0\perp i$. Hence the smaller gain satisfies

$$
\frac{s}{H}\min_{\pm}|e\cdot n_\pm|
\le\frac{s\sqrt{1-s^2}}{H}\le\frac{2}{5H}.
$$

The first inequality uses $\min(|a+b|,|a-b|)=\big||a|-|b|\big|$ and $\|n_0\|=\sqrt{1-s^2}\ge s$. The second uses the increase of $s\sqrt{1-s^2}$ on this interval. Equality requires $s=1/\sqrt{5}$, hence $\lambda=2\sqrt{5}H$. Then $n_0=2j/\sqrt{5}$, so equality in the first inequality also requires $e=\pm j$. With the independently prepared signed zero spectrum and calibrated lag control above, applying $R_Q$ to each coordinate gives an inverse Lipschitz constant at most $5H/(2c)$ on the score image, where $c$ is the existing lower bound on the score's secant slopes.

**Choosing the scale for separate coordinate errors (hand derivation).** With separate absolute error bounds on the two readings, measure their displacement in the maximum norm. At the Euclidean-optimal scale $\lambda=2\sqrt5 H$ and in the $i,k$ plane, every orthonormal basis has infimum secant gain below $73/(250H)$. At $\lambda=21H/5$, the axes $i$ and $(k-(3/50)j)/\sqrt{1+(3/50)^2}$ give a global gain of at least $59/(200H)$. The lower bound follows from the difference of squared normal components on the sphere and a rational interval cover. Across all scales and pairs of axes, the gain is at most $2/(3\sqrt5 H)$ by the local inverse estimates at the two outer corners. [Secant bounds, exact replay, and the all-scale upper bound](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7284175823)

For actual nontrivial zeros, [@thm-ou-ch03-imported-rh] gives $u=0$. The third coordinate then vanishes, while $V_1+iV_2=(z-1)/z$ retains height. For $h\ge1/2$, insert the recovered height into the original [right-corner calibration](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-right-frame-rh-clock). Its half-angle parameter is $V_2/(1+V_1)=1/(2h)$ with $V$ at $\lambda=1$. Its square equals $\tan\theta$ for the relative spinor phase $\theta$, which is read as $(\cos 2\theta,\sin 2\theta)$. The full Cayley preparation adds an input to the minimal-arc comparison of endpoints and scalar clocks. [Frozen classical RH](lean:D5/S3/Zeros/GRH.riemannHypothesis)

For a rational proxy height on $u=0$, put $c_z=(z-1)/z$ and take $a=(1+i)/2$ and $b=ac_z$. Since $|c_z|=1$, this gives a rational unit quaternion $q$ in the same projective state. Clear denominators in $(1+q_0,q_1,q_2,q_3)$ and apply the stereographic lift. The identity $\sum_{\ell=1}^3q_\ell^2=1-q_0^2$ with $q_0=1/2$ makes the lifted integer numerator divided by its positive radius equal to $q$, giving an exact `PythSpinor` representative. The rational proxy $(u,h)=(1/2,1)$ has unnormalized squared norm $3$. A rational unit representative would require a common multiplier whose inverse lies in $\mathbb Q(i)$ and has squared modulus $3$. Clearing denominators would give a primitive integer solution to $p^2+r^2=3s^2$, but reduction modulo $3$ forces all three integers to be divisible by $3$. [Frozen lift norm identity](lean:D5/S3/Quantum/AURICOmega/OmegaTernionHeap.lift_normSq)

For any rational proxy, set $N=2S_z$. A rational unit representative exists exactly when $N$ has even valuation at every prime $p\equiv3\pmod4$, since the common multiplier $\mu\in\mathbb Q(i)$ must satisfy $|\mu|^2=1/N$. Liftable and nonliftable rational proxies are both dense. Stereographic projection gives dense rational unit quaternions, hence dense liftable proxies. For the nonliftable family, choose $z=(B_1+iB_2)/B_0$ with all three integers congruent to $1\bmod9$, which gives $v_3(N)=1$. [Norm criterion and density](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7282894624)

## Quartic Hopf readouts after random hexagram gates {#ou-finite-random-gate-quartic-detector}

The [four-center signed preparation](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-poisson-delay-cusp) fixes the law used below. The [prime-sensitive clock filter](ch03-s04-s04-prime-frequency-clock-filters.md) specifies which labeled records enter the conditional experiment.

How much hidden Hopf phase survives independent random hexagram gates? Compare inputs $q=1$ and $q'=\exp(i\pi/8)$. Both have initial Hopf direction $i$ under $h(q)=qi\bar q$. At every step choose each of the two trigrams independently and uniformly, then discard the gate labels. After $n\ge1$ steps the output laws of the two Hopf directions have total variation distance

$$
d_{\rm TV}=\frac23\bigl[1-(-1/2)^n\bigr].
$$

Here total variation is the largest difference in probability assigned to a measured set of directions. It equals $1$ after one step, $1/2$ after two, and tends to $2/3$.

To see which event distinguishes the inputs, follow the inverse right rotation acting on $i$. Each trigram sends a coordinate axis to either of the other two axes, each with probability $1/2$ after erasing signs. The probability of returning to the initial unoriented axis after $n$ steps is $p_n=[1+2(-1/2)^n]/3$. On this event the hidden phase has no effect. Otherwise $q'$ rotates a transverse axis by $\pi/4$ to a face diagonal, while $q$ retains a coordinate axis. All left rotations permute signed axes and face diagonals separately. The total mass on the face diagonals is therefore $1-p_n$, and the common return event gives the matching upper bound.

Lower moments conceal this difference. For any signed coordinate input a fresh uniform left trigram gives zero mean and covariance equal to half the projection onto the perpendicular plane. For a general input, averaging over the four compatible sign choices for each cyclic axis permutation cancels the mixed quadratic terms. The two preparations differ only by a rotation in the transverse plane, whose two unsigned axes have equal probability. The resulting second moments agree, and antipodal output symmetry kills the odd moments. For $v=(x,y,z)$ the degree-four reading $x^4+y^4+z^4$ has mean $1$ from $q$ and $1-d_{\rm TV}/2$ from $q'$. Thus the first separating polynomial degree is four. The hidden phase sensitivity is a prediction for the specified random gates and readout.

What does the probability gap at small phase mean for finite angular resolution? Compare $q=1$ and $q'=\exp(i\theta/2)$, and put $\delta=\min_{k\in\mathbb Z}|\theta-k\pi/2|\in[0,\pi/4]$. Write $w_n=2[1-(-1/2)^n]/3$ for the transverse probability after the preceding $n$-step preparation. For $\delta>0$ the total variation stays at $w_n$, while for $\delta=0$ the two output laws coincide. If the cost of a displacement is its spherical angle, the Wasserstein distances are

$$
W_p=\delta\, w_n^{1/p},\qquad 1\le p<\infty .
$$

Here $W_p$ minimizes the mean angular error to the power $p$ over all couplings, then takes the $p$th root. Every off-axis output is at least $\delta$ from the nearest coordinate axis, giving a lower bound. Before applying the common left rotation, pair each transverse output with the nearest signed axis. The two transverse axes are equally probable with equally likely signs, so the paired axes have the original law. At a tie, choose one nearest quarter turn consistently. Common left rotation preserves the distances, attaining the lower bound. An event with unlimited angular resolution can thus detect arbitrarily small phase offsets, while the angular displacement cost tends continuously to zero with $\delta$.

[Memory-variance measurements](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-signed-hopf-memory-variance) determine a preparation up to even sign changes on the left and right.

The two-sided sign equivalence of the preparation is compatible with every native gate. Each even-sign group is normal in its tetrahedral rotation group. Applying a gate to both preparations conjugates the two witness sign changes within these groups. The induced action on squared matrix entries is the cyclic permutation of rows and columns specified by the two gate factors.

### The fourth harmonic of the arithmetic clock {#ou-finite-random-gate-fourth-harmonic}

A fourth-order Hopf detector can read the arithmetic clock directly. Start with spinor $q_t=\exp(i\gamma t/2)$, using the complete signed four-center Poisson preparation from this chapter. Choose $n\ge1$ independent uniform bilateral hexagram gates as above, independently of the sampled ordinate $\gamma$. For the final Hopf direction $v=(x,y,z)$ read $P(v)=x^4+y^4+z^4$. On an axial return $P=1$. On the transverse event the phase rotates the axis by $\gamma t$, giving $P=\cos^4(\gamma t)+\sin^4(\gamma t)$, unchanged by the final signed axis permutation. Consequently the deficit is

$$
1-\mathbb E P(v)=\frac{w_n}{4}[1-\Re F(4t)],\qquad
w_n=\frac23[1-(-1/2)^n].
$$

The factor $4$ in the argument identifies the harmonic accessible to this detector. A phase offset by any multiple of $\pi/2$ gives the same instantaneous quartic reading. The phase-to-spinor conversion and the independence of gate selection specify the physical model.

For $n=1$ and $t=\pi/8$, retaining the four central atoms and bounding every omitted signed ordinate puts the deficit between $0.4504875732$ and $0.4504875736$. Near zero the earlier paired-zero expansion gives a leading deficit $(w_n A/2)|t|\log(1/|t|)$, with $A=\sum_j p_j a/Z_j$. For the same detector at a single fixed height $\gamma$, the leading deficit is $2w_n\gamma^2 t^2$. The full signed distribution has an infinite second ordinate moment, as follows from the zero count and the inverse-square kernel tail. Averaging the fixed-height quadratic coefficient would therefore miss the observed small-time law.

`MODEL` Can the experiment test whether the material shell and its clock share the same sampled ordinate? Use the [four-center gauge and flavor preparation](ch14-624-channels-and-memory-rank.md). In each record take the rescaled gauge reading $H=h(\Gamma_M)$, where $h(x)=c/(c+x^2)$ and $c=1/4+30+2/15$. Retain a record with the model's $b\to u$ probability $|V_{ub}(\Gamma_M)|^2$, and denote acceptance by $B$. The clock ordinate $\Gamma_C$ has the same marginal law as $\Gamma_M$. At programmed delay $|v|/4$ the one-gate quartic signal $C_v=4P-3$ has conditional mean $\cos(v\Gamma_C)$. Require gate and timing choices independent of the material tag and both ordinates. Draw independent symmetric Laplace delays $T,S$ of rate $\sqrt c$. Their characteristic function is $h$, so the three conditional means give

$$
\mathbb E[H^2-2H C_T+C_{T+S}\mid B]
=\mathbb E[(h(\Gamma_M)-h(\Gamma_C))^2\mid B].
$$

Each term can be sampled on a separate set of identically prepared tagged records. Shared ordinates give zero. With independent material and clock draws, a `CERT` lower bound for this residual is $0.29065\,[h(\gamma_{11431})-h(\gamma_{11831})]^2$, or more than $5.937\times10^{-17}$ in the stated normalization. Keep both draws at their respective component centers and sum the nonnegative contributions of the ordered pairs. Bound the total tag probability from above by allowing acceptance probability one in the unresolved tail. A positive residual witnesses a mismatch of ordinate magnitudes on tagged records. Opposite signs at the same magnitude remain indistinguishable to this test. Recording both the gauge response and flavor tag on matching trials is an experimental assumption.

### Sign tests with a phase reference {#ou-finite-random-gate-oriented-reference}

An oriented phase reference can test the remaining sign ambiguity. Assume equal material and clock magnitudes on every trial and the same signed marginal law for both. Resolve a magnitude $r>0$ from the gauge reading and retain the binary flavor tag $B$ on all those trials, including rejections. At delay $\pi/(2r)$ assume that the signed quadrature $S_C$ has mean $\operatorname{sgn}\Gamma_C$ conditional on both ordinates and is conditionally independent of the flavor tag given those ordinates. Put $p_\pm=|V_{ub}(\pm r)|^2$ and let $u$ be the positive-sign probability at this magnitude. The shared-sign prediction for $\mathbb E[B S_C\mid r]$ is $U_r=up_+-(1-u)p_-$. If the tag is drawn from the material response alone, then

$$
U_r-\mathbb E[B S_C\mid r]=(p_+-p_-)\Pr(\operatorname{sgn}\Gamma_M\ne\operatorname{sgn}\Gamma_C\mid r).
$$

Indeed, equal sign marginals force the two opposite-sign cells of the conditional joint table to have equal mass. The largest attainable mismatch probability is $2\min(u,1-u)$.

`CERT` For the four central magnitudes in the native preparation, $p_+-p_-<-0.000047$ at each one. The sign mismatch is therefore identifiable with exact conditional data. The small negative-sign mass sharply limits the signal. At $r=\gamma_{11431}$ the maximum attainable mismatch lies between $4.78\times10^{-19}$ and $4.79\times10^{-19}$. At each of the four central magnitudes the change in the tag–quadrature mean is below $7.48\times10^{-22}$ even for the largest possible mismatch. These bounds use both signed atom weights from all four mixture components and the fixed local flavor response at each sign. They assume magnitude resolution and a signed phase reference on the same trials.

How many ideal records could resolve that change? Give the experimenter a choice of the four central magnitudes on each trial. Compare two equally likely models. The first model shares the material and clock signs within each trial. The second attains the largest possible mismatch at the chosen magnitude. Under either model, conditional on the history and the chosen magnitude, draw a fresh record from that model’s joint law at that magnitude. Observe the flavor tag and the clock sign without readout error. For their four possible joint outcomes let $P_k,Q_k$ be the probabilities under the two models and $A=\sum_k\sqrt{P_kQ_k}$ their affinity. At each central magnitude a `CERT` computation gives $1-A<6.507\times10^{-23}$. For example, among records of negative clock sign, of mass $1-u$, the tag probability changes from $p_-$ to $p_+$.

Even when each next magnitude is selected from earlier outcomes, the affinity of the two $n$-record histories is at least $(\min_r A_r)^n$. At each history node the policy is common to both hypotheses, so summing over the next outcomes retains at least this same one-step factor. Total variation is at most the square root of one minus squared affinity. An equal-prior success probability of $3/4$ therefore requires more than $2.21\times10^{21}$ ideal records. Restricting every record to $\gamma_{11431}$ raises the necessary count above $5.98\times10^{22}$. These are lower bounds for these specified tag and sign observations, using the critical line from [@thm-ou-ch03-imported-rh] and the stipulated flavor action. They already grant the choice of a record's magnitude without a selection cost.

### Recovering the ordinate and testing spectral positivity {#ou-finite-random-gate-ordinate}

Which part of a sampled ordinate can these quartic readings identify? After one random hexagram gate the transverse event is certain. On each record the measured value $P$ gives $4P-3=\cos(4\gamma t)$. At a single delay, indistinguishability is exactly the relation $4t\gamma'=\pm4t\gamma+2\pi k$ for some integer $k$. The moments of this bounded readout determine its distribution on $[-1,1]$. For every positive integer $m$, averaging the Chebyshev readout $T_m(4P-3)$ gives $\Re F(4mt)$. The first three positive zero ordinates have distinct values at $t=\pi/8$, while each negative partner gives the same reading.

Suppose repeated clock experiments can retain the same ordinate while changing the delay. On the full real line, three positive delays with pairwise irrational ratios determine $|\gamma|$ on every record. Indeed, each matching cosine chooses a sign in the preceding relation. Two of the three signs agree, and irrationality of the corresponding delay ratio forces $\gamma'=\pm\gamma$. Two delays can leave an alias even when their ratio is irrational. At delays $1,\sqrt2$, the ordinates $\pi(1+1/\sqrt2)/4$ and $\pi(-1+1/\sqrt2)/4$ agree in both readings and have different absolute values. Using the third delay $\sqrt3$ separates them. The example tests recovery on the real line. Recovery on a specified list of zero ordinates may require fewer delays. Joint readings require the physical ability to retain the ordinate across trials.

How accurate must the three readings be on a finite spectral window? On the first $128$ positive Riemann zero ordinates, use delays $1,\sqrt2,\sqrt3$ and take the maximum absolute difference across the three quartic readings. The closest pair has labels $37,92$, with separation between $0.00536122685$ and $0.00536122686$. Thus an absolute error below $0.0026806134$ in each reading suffices for unique nearest-neighbor recovery on this list. Half the minimum separation is the sharp threshold for adversarial coordinate errors, since the midpoint of the closest two signatures is equally distant from both.

There is no uniform inverse error bound on the unbounded real line, even with these three delays. Let $n^2-3m^2=1$ along the positive Pell solutions, and take the two positive heights $\alpha=m\pi(1+1/\sqrt2)/4$ and $\beta=m\pi(1-1/\sqrt2)/4$. Their first two readings agree exactly. Their third readings differ by at most $\pi/[2(n+\sqrt3\,m)]$, since $\sqrt3\,m$ approaches the integer $n$ with error $1/(n+\sqrt3\,m)$. Yet $|\alpha-\beta|=m\pi/(2\sqrt2)$ grows without bound. This construction uses unrestricted real heights. The finite-window certificate concerns the listed zero ordinates.

A phase reference lets the same quartic detector read the prime-sensitive conditional clock described earlier. Use its center-labeled acceptance rule and retain the earlier frequencies $\omega$ and $2\omega$. For each accepted ordinate $\gamma$, make one uniform hexagram step after preparing phase angle $\gamma t+\delta$. The measured quartic value satisfies $4P-3=\cos(4\gamma t+4\delta)$. At $t=\omega/2$, use the two settings $\delta=0,-\pi/8$. After averaging over accepted records, the two calibrated readings $4\mathbb E P-3$ are the real and the imaginary parts, respectively, of the accepted harmonic at $2\omega$.

For the four-center preparation, the first reading lies between $0.01069$ and $0.01072$, and the second between $-0.01857$ and $-0.01853$. The Guinand–Weil formula isolates the prime-power frequency $\log 2$ in that window and bounds the pole and gamma terms as above. At half the delay, $t=\omega/4$, the window has no prime term and the magnitude of either calibrated reading is below $1.09\times10^{-8}$. The conditional acceptance fraction is about $3.853\times10^{-11}$. Access to the preparation label for selection and to a phase reference for the two detector settings are independent experimental assumptions.

The phase-sensitive quartic detector also gives a test of spectral positivity. Set $z=\exp(i\pi\gamma/2)$ and form the $d$-channel Gram matrix $G_d=\mathbb E[v_d v_d^\dagger]$ for $v_d=(1,z,\ldots,z^{d-1})^T$ in the original four-center preparation, using its full distribution before the prime-sensitive acceptance step. Repeating the preceding quartic measurements with two phase references supplies the real and imaginary parts of each required harmonic. The `CERT` bounds give $\lambda_{\min}(G_4)>0.00130884$, whereas $\lambda_{\min}(G_5)<2.744\times10^{-9}$. Thus adding one harmonic yields a combination of clock channels with very little mean-square signal.

For the lower bound retain only the four designated central atoms, each with its own component weight. The determinant of this positive contribution is the product of those weights times the squared Vandermonde product of their phases. Its trace is at most $4$, so the product of the three largest eigenvalues is at most $(4/3)^3$. The omitted positive contribution can only increase the least eigenvalue. For $d=5$ a unit vector orthogonal to the four central phase vectors receives contributions only from the omitted mass. Its mean-square signal is at most $5$ times that mass. These bounds resolve an effective change of rank at the stated sensitivity. They use the specific width, center weights and clock delay.

A fifth channel retains a strictly positive signal. Take the $12$ neighboring positive zeros on each side of every center. With the centers included, the overlapping lists give $77$ distinct terms. Keeping their full mixture weights gives a lower bound for the least eigenvalue. For the upper bound, take the monic quartic that vanishes at the four central phases and normalize its coefficient vector. The uncounted tail adds at most $5$ per unit of omitted mass. The `CERT` enclosure for this four-center preparation is $5.3254\times10^{-10}<\lambda_{\min}(G_5)<6.3861\times10^{-10}$ for the weakest mean-square signal attainable by a unit coefficient vector.

`ARGUED` Strict positivity extends to any finite channel count $d$ and fixed delay $t\ne0$. The positive-zero phases $e^{it\gamma}$ are equidistributed on the circle and visit every open arc. The preparation gives each zero positive mass. A nonzero polynomial of finite degree has only finitely many roots on the circle, so its expected squared modulus is strictly positive. Equidistribution determines the support in this argument. The numerical bounds use the actual Poisson weights. [Ford and Zaharescu on equidistribution and discrepancy](https://arxiv.org/abs/math/0405459)

<a id="finite-phase-native-three-axis-coherent-cut"></a>

**If two orthogonal arcs have the clock time of the direct arc, can reading the path label at the junction change the final probability?** `MODEL` Use the [logarithmic arc clock on three axis labels](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-native-three-axis-clock-semigroup). Two equal acute arcs meet at a right angle, so the direct arc satisfies $\cos c=\cos^2a$ and $T(c)=2T(a)$. Supply three orthogonal coherent modes for the axis labels $0,1,2$. Let $S$ shift the label forward and $S^{-1}=S^2$ shift it backward. A step $uS+vS^{-1}$ with complex amplitudes for the two shifts is unitary only if $u\bar v=0$ and $|u|^2+|v|^2=1$. This follows by expanding its adjoint product in the linearly independent matrices $I,S,S^2$. An amplitude for retaining the label allows both directions to occur in a coherent step on these three modes.

`ARGUED` The equal-mode projector is $\Pi=(I+S+S^2)/3$. Choose a coupling frequency $\omega>0$ and propagator $U(t)=I+(e^{-i\omega t}-1)\Pi$. Taking $\cos a=e^{-\pi/(K\omega)}$ gives each leg clock time $T(a)=-K\log\cos a=\pi/\omega$. The half-time propagator is the rational matrix $I-2\Pi$, and the full propagator is the identity. Starting in mode $0$, the amplitudes at the junction are $1/3,-2/3,-2/3$. With coherence preserved, the three contributions to the return amplitude sum to one. If an ideal label measurement is made and its result discarded at the junction, the conditional probability of returning from each label on the second leg equals its probability of arrival on the first leg. The final return probability is

$$
\left(\frac19\right)^2+2\left(\frac49\right)^2=\frac{11}{27}.
$$

A junction channel $\rho\mapsto\lambda\rho+(1-\lambda)\operatorname{diag}\rho$, $0\le\lambda\le1$, gives return probability $(11+16\lambda)/27$. The clock time, both propagators, and endpoint probes are fixed throughout. This finite sum of path amplitudes uses the specified three-mode coupler and junction operation. The native gates supply the cyclic labels.

<a id="finite-phase-native-three-mode-prime-visibility"></a>

**Can a prime echo separate spectral phase averaging from a midpoint record?** `MODEL` Use the equal-time three-mode coupler above. Its return-amplitude weights are $w=(1,4,4)/9$. At the junction phase mode $j$ by $e^{id_j\Gamma_j}$, with signed ordinates drawn from the centered width-one Poisson law. Write $M(s)=\mathbb E\cos(s\Gamma)=Y(s)/Z$. Within each trial the randomly chosen sharing partition assigns one draw to each block, independently between blocks. Let $c_{ij}$ be the probability that modes $i,j$ share a draw. An additional unread label measurement occurs independently with probability $1-\lambda$. Take $(d_0,d_1,d_2)=(0,s,-s)$, keeping the geometric clock fixed while scanning the phase gain. The midpoint channel multiplies each off-diagonal entry by $\lambda\mathbb E e^{i(d_i\Gamma_i-d_j\Gamma_j)}$. Thus the return probability is
$$
 P(s)=\frac{11}{27}+\frac{\lambda}{81}
 \left(16M(s)+32\bigl(c_{12}M(2s)+(1-c_{12})M(s)^2\bigr)\right).
$$
The value $P(0)=(11+16\lambda)/27$ calibrates the residual visibility. If the apparatus retains the actual draws, applying the inverse phases within that trial before the second leg restores this value at every delay. A fully recorded and discarded label gives $11/27$ even after this phase reversal. [Equal-time coupler and junction measurement](#finite-phase-native-three-axis-coherent-cut)

`ARGUED` At $s_*=\log(2)/2$, only the shared-pair term reaches the first prime. The right-minus-left slope jump is $(64/81)\lambda c_{12}J$, where $J=\log(2)/(\sqrt2 Z)$. More generally, phase modes $i,j$ oppositely and leave the third unphased. The jump is $4\lambda w_iw_j c_{ij}J$. Three choices recover all three pairwise sharing rates for $\lambda>0$. Draws that coincide by chance contribute to the independent term. [Paired-zero explicit formula and its slope jumps](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`CERT` For modes $1,2$, take $d=10^{-3}$ and estimate the jump by $(P(s_*+d)-2P(s_*)+P(s_*-d))/d$. If each probability has absolute error at most $10^{-4}$, the jump error is below $0.93$. In fact $0.04586<Z<0.04614$ and the explicit formula gives $|M''|<110$ away from the prime on $[0.28,0.73]$, using $(Z+2\cosh(0.365)+(1-e^{-0.56})^{-1})/Z$. Within $0.01$ of $s_*$, a centered secant of half-width $0.05$ and $|M|\le1$ give $|M'|\le20+110(0.05)/2<23$. The formula for $P$ then gives $|P''|<527$ on either side of $s_*$ in this neighborhood. The three-point jump error is bounded by $527d+4\times10^{-4}/d$. At $\lambda=1$ the jump is zero for $c_{12}=0$ and exceeds $8$ for $c_{12}=1$, so a threshold of $4$ distinguishes these two models. [Full-spectrum normalization bounds](appendix-g-native-population-clock-calibration.md#jump-clock-prime-fractions-rational-certificate)

A single application of this diagonal phase channel on one three-mode input depends only on the pairwise rates, even if all delays and output measurements are varied. When $\lambda=0$, the averaged channel completely dephases the mode for every partition mixture. From this channel alone the three-way sharing fraction $q$ can be anywhere in $[0,1]$. At positive visibility the channel determines the pairwise rates. For fixed feasible pairwise rates the exact compatible interval is
$$
\max\!\left(0,\frac{c_{01}+c_{02}+c_{12}-1}{2}\right)\le q\le\min_{i<j}c_{ij}.
$$
Indeed, the three pair-only fractions are $c_{ij}-q$, and the independent fraction is $1-\sum_{i<j}c_{ij}+2q$. For instance, $1/4$ all shared and $3/4$ independent gives the same entire channel as assigning $1/4$ to each of the three pair-only partitions and $1/4$ to the independent one. This ambiguity concerns one use of the phase channel. The [three-detector experiment](ch03-s04-s09-s01-prime-jump-calibration.md#jump-clock-triple-prime-fractions) also measures a joint three-click probability.

<a id="finite-phase-native-three-mode-joint-phase"></a>

**Can two probes in the same trial determine the remaining three-way sharing fraction?** `MODEL` Prepare two distinguishable three-mode probes in $(|0,1\rangle+|2,2\rangle)/\sqrt2$. Apply the same diagonal phase unitary to each probe, with phase $s\Gamma_j$ on mode $j$ and with the **same realized triplet** $(\Gamma_0,\Gamma_1,\Gamma_2)$ throughout that trial. A projection back onto the prepared superposition has probability $(1+C)/2$, where $C=\mathbb E\cos(s(\Gamma_0+\Gamma_1-2\Gamma_2))$. This requires coherent preparation and joint readout. If the two-history coherence has a known constant visibility $v>0$, the observed contrast is $vC$ and zero delay calibrates $v$.

`ARGUED` Put $a=M(s)$ and $b=M(2s)$. The five partitions (all shared, only $01$, only $02$, only $12$, independent) have contrasts $1,b^2,a^2,a^2,a^2b$. Using the [pairwise sharing rates](#finite-phase-native-three-mode-prime-visibility), we obtain
$$
 C=a^2b+c_{01}(b^2-a^2b)+(c_{02}+c_{12})(a^2-a^2b)+qA,\qquad
 A=(1-b)(1+b-2a^2).
$$
Because $1+b=2\mathbb E\cos^2(s\Gamma)$, the coefficient is $2(1-b)\operatorname{Var}(\cos(s\Gamma))$. This formula gives the exact nondegeneracy condition for this probe. Redrawing the whole triplet independently for the second probe gives a product of one-use channels, which preserves the one-use ambiguity.

`CERT` At $s=1/20$ the [full-spectrum interpolation](appendix-g-native-population-clock-calibration.md#jump-clock-prime-fractions-rational-certificate) yields $0.0892<a<0.1021$ and $-0.1566<b<-0.1440$. Use $h=1/10$ and evaluate the stated bound for $1-M$ at $h/2,h$, with the same calibrated $Z$ and $Y(h)$ intervals. Endpoint substitution gives $0.94<A<0.98$. For exact pairwise rates and spectral calibration, an absolute error $\eta$ in $C$ gives an error at most $\eta/0.94$ in $q$. The two preparations with $c_{01}=c_{02}=c_{12}=1/4$ and $q=1/4$ or $0$ differ in joint projection probability by $vA/8>0.1175v$. Together with the three pair rates, this one joint setting determines the weights of all five partitions.

<a id="finite-phase-native-three-mode-partition-visibility"></a>

**How many probes identify sharing fractions if each partition has its own unknown visibility?** `MODEL` In each trial draw the partition $\pi$ with probability $p_\pi$ and its three signed ordinates as above. All probes in that trial use the same triplet. Given $\pi$, each probe retains its coherence with probability $v_\pi$ and otherwise its mode is fully dephased. These events are independent between probes and independent of the ordinates given $\pi$. The visibility is the same for every mode pair and every delay, including zero. For two mode histories differing on exactly $r$ probes, their off-diagonal entry is multiplied by the sum of the partition phase factors weighted by $p_\pi v_\pi^r$. A single surviving off-diagonal factor is required on each differing probe.

`CERT` Even strictly positive visibilities allow two preparations to agree on **every** experiment with at most two parallel probes. In the order (all shared, only $01$, only $02$, only $12$, independent) choose either $m=(4,2,2,2,5)$ or $m=(2,4,4,4,1)$, and set
$$
p_\pi=m_\pi^2/53,\qquad v_\pi=1/m_\pi.
$$
For $r=1$ the weight sum is $15/53$, and the weight on partitions sharing any specified pair is $6/53$ in both models. These numbers fix every one-coordinate coherence for arbitrary delays. For $r=2$ every partition has weight $1/53$ in both models. The diagonal entries agree as well, so arbitrary parallel input states and output measurements give identical results. At zero delays take the three-probe superposition $(|0,0,0\rangle+|1,1,1\rangle)/\sqrt2$ and project back onto it. Its contrast is $\sum_\pi p_\pi v_\pi^3$. The two projection probabilities now differ by exactly $3/1060$.

`ARGUED` Three parallel probes also suffice in general for positive visibilities. For each $r=2,3$ reconstruct the five weights $x_\pi=p_\pi v_\pi^r$ using five settings. Use an equal superposition of two histories differing on **all** $r$ probes. To extend a shorter phase test, append a distinct pair of mode labels at zero delay on each additional probe. Those probes still undergo dephasing. Zero delays throughout give the total $X=\sum x_\pi$ from the contrast $2P-1$. For each of the three mode pairs put opposite delays $s,-s$ on the first probe's two labels and zero delays on the others. With $a=M(s)$, $b=M(2s)$ and $B_{ij}=\sum_{\pi:i\sim_\pi j}x_\pi$, the contrast is $a^2X+(b-a^2)B_{ij}$. Finally apply the [two-history setting](#finite-phase-native-three-mode-joint-phase) to two probes, using zero delay on any remaining probe. Its contrast is
$$
 a^2bX+B_{01}(b^2-a^2b)+(B_{02}+B_{12})(a^2-a^2b)
       +(1-b)(1+b-2a^2)x_{\rm all}.
$$
At $s=1/20$ the full-spectrum bounds give $|b-a^2|>0.15$ and $(1-b)(1+b-2a^2)>0.94$. The three pair totals and $x_{\rm all}$ determine all five weights by subtraction. For the resulting $y_\pi=p_\pi v_\pi^2$ and $z_\pi=p_\pi v_\pi^3$, each positive $y_\pi$ yields $v_\pi=z_\pi/y_\pi$ and $p_\pi=y_\pi^3/z_\pi^2$. With all visibilities positive the ten settings determine every partition probability and each populated partition’s visibility. For $y_\pi=0$ the probability then vanishes and the data allow any positive visibility for that unpopulated partition. If zero visibility is allowed, the residual mass $1-\sum_{y_\pi>0}p_\pi$ can be distributed arbitrarily over the classes with $y_\pi=0$. Each such class receiving positive mass must have zero visibility.

<a id="finite-phase-native-three-mode-dictionary-tags"></a>

**If different draws can be correlated, can an observed coincidence establish shared sampling?** `MODEL` Take a finite dictionary of signed ordinates with common marginal $\mu(g)>0$, and suppose the entire triplet law $P$ is known. A fraction $q$ uses one draw from $\mu$ for all three modes. In the remaining trials three separately assigned draws may have any coupling with those marginals. The exact compatible interval is
$$
 0\le q\le\min_g P(g,g,g)/\mu(g).
$$
Subtracting $q\mu(g)$ from each diagonal atom must leave a nonnegative measure. Conversely, for $q<1$ divide the residual by $1-q$ to obtain a coupling with the required marginals. At $q=1$ the diagonal law is forced. For a concrete spectral example condition the signed Poisson law on the first pair $\pm\gamma_1$. Three independent fair signs give the same triplet law as sharing a fair sign in $1/4$ of trials and otherwise drawing uniformly from the six nonconstant sign triples. The compatible interval is $[0,1/4]$. Any number of phase probes using that triplet and responding only to its values has identical statistics in the two preparations.

`ARGUED` A source calibration can identify all five sharing fractions even when the numerical ordinates assigned to distinct blocks are correlated. Give each actual draw a fresh independent Bernoulli tag of known bias $p$, independent of the ordinates and of the sharing partition. Copy the tag to every mode assigned to that draw. On every calibration trial record all three source tags $T_i$, without selecting trials on spectral or port outcomes. Put $X_i=T_i-p$. If modes $i,j$ use one draw with probability $c_{ij}$ and all three use one draw with probability $q$, then
$$
 \mathbb E(X_iX_j)=p(1-p)c_{ij},\qquad
 \mathbb E(X_0X_1X_2)=p(1-p)(1-2p)q.
$$
In a pair-only or all-separate partition the triple product contains an independent centered singleton. In the all-shared partition it has the third central moment of a Bernoulli variable. Taking the logical AND of two fresh fair bits per draw implements $p=1/4$, with coefficients $3/16$ and $3/32$. The three pair-only fractions are $c_{ij}-q$, and the all-separate fraction is $1-\sum_{i<j}c_{ij}+2q$. This calibration requires access to the draw assignment at the source and works without measuring the occupied mode on the coherent path.

For a fair tag, set $S_i=2T_i-1$. Simultaneous sign reversal preserves the entire tag law, giving
$$
 \Pr(S=s)=\frac18\left(1+\sum_{i<j}c_{ij}s_i s_j\right),\qquad s_i\in\{-1,1\}.
$$
Thus fair tags with the same pairwise sharing rates also have identical three-tag records. Bias supplies the missing third moment. [Single-use ambiguity at fixed pair rates](#finite-phase-native-three-mode-prime-visibility)

<a id="finite-phase-native-paired-heights-at-log-four"></a>

**How many zero pairs keep the sharing measurement identifiable at a prime-power delay?** `MODEL` Use the [same-trial probes](#finite-phase-native-three-mode-joint-phase) with independent draws across partition blocks and unit visibility. Condition the width-one signed Poisson law on the first $H$ positive ordinates and their conjugates, counting multiplicity, with $H=\infty$ for the complete law. Put $a=M_H(s)$, $b=M_H(2s)$ and $U=\cos(s\Gamma)$. Give a selected pair of modes **equal** delays $s$. Its contrast is $a^2+(1-a^2)c_{ij}$, since one shared phase cancels between those two histories. The two-probe measurement has coefficient $A_H$ on the all-shared fraction at fixed pair rates. Write
$$
 B_H=1-a^2=S_H+V_H,\qquad A_H=(1-b)(1+b-2a^2)=4S_HV_H,\qquad
 S_H=\mathbb E(1-U^2),\quad V_H=\operatorname{Var}(U).
$$
At $H=1$ the ordinate sign is fair and $U$ is constant. Even the entire triplet of signed ordinates then has the [fair-tag law](#finite-phase-native-three-mode-dictionary-tags), which depends only on the three pair rates. Additional probes using that same triplet retain the ambiguity.

`CERT` For **every** $2\le H\le\infty$ and $|s-\log4|\le0.001$ one has $B_H>0.90$ and $A_H>0.80$. Thus at the same actual delay the two earlier mixtures with $c_{ij}=1/4$ and all-shared fractions $1/4,0$ differ in joint projection probability by $A_H/8>0.10$. This includes finite calibration error in a common delay. Individual preparations with different delay errors require a separate comparison.

To reproduce the bound, divide the stated delay interval into eight equal intervals. For the first $256$ positive heights $\gamma_j$ give each table entry radius $3\times10^{-9}$, set $w_j=2/(1+\gamma_j^2)$, $u_j=\cos(s\gamma_j)$, and accumulate $Z_n=\sum w_j$, $F_n=\sum w_ju_j$, $G_n=\sum w_ju_j^2$ over each prefix. Outward-rounded interval substitution of $a=F_n/Z_n$, $S_n=1-G_n/Z_n$, $V_n=G_n/Z_n-a^2$ gives $B_n>0.9057$ and $A_n>0.8024$ for $2\le n\le256$. For any larger prefix its mass on these $256$ pairs is at least $r=Z_{256}/0.04614$. Nonnegativity and the law of total variance give $S_H\ge rS_{256}$ and $V_H\ge rV_{256}$. On the eight intervals $rB_{256}>0.9209$ and $r^2A_{256}>0.8286$. [Tabulated heights and their precision](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/) · [Full-spectrum mass bound](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#ou-native-rh-area-cosine-inversion)

`ARGUED / CERT` At $s_0=\log4$ the complete-spectrum curves also have actual slope jumps. Let $a=M_\infty(s_0)$, $b=M_\infty(2s_0)$, $Z=Z_\infty$ and $J=\log2/(2Z)$. The prime powers $4,16$ give the same right-minus-left jump $J$ for the slopes of $M_\infty(s)$ and $M_\infty(2s)$ as functions of $s$. The doubled argument contributes a factor of two. Hence
$$
 [B'_\infty]=-2aJ\in(0.60,0.79),\qquad
 [A'_\infty]=J\bigl(-4a(1-b)+2(a^2-b)\bigr)\in(1.03,1.62).
$$
Sum the first $10142$ pair weights times the two cosines, enlarging each numerator by $\pm(0.04614-Z_{10142})$, and divide by $Z\in[Z_{10142},0.04614]$. This gives $-0.05208<a<-0.04003$ and $-0.000038<b<0.01177$. Each finite-height cosine sum is analytic. If the omitted mass fraction is $t$, then $\sup_s|M_H(s)-M_\infty(s)|\le2t$ by conditioning and $\sup_s|A_H(s)-A_\infty(s)|\le24t$ by the displayed polynomial. At any fixed positive amplitude tolerance, sufficiently high finite cutoffs therefore fit the complete curve even though their exact slope jumps vanish. [Prime-power jumps of the paired explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

<a id="finite-phase-native-prime-four-independent-drift"></a>

**Can the two laboratories use different cutoffs and still apply a single probability threshold?** `CERT` Keep the unit-visibility two-probe projection, and allow each laboratory to choose any prefix containing at least two zero pairs and its own delay $|s-\log4|\le0.001$. All three pairwise sharing rates are $1/4$. For the preparation with all-shared fraction $1/4$ the joint projection probability is $P_+=(1+(1+3a^2b)/4)/2$. For all-shared fraction zero it is $P_0=(1+(b^2+2a^2+a^2b)/4)/2$. Here $a=M_H(s)$ and $b=M_H(2s)$ refer to the laboratory making that measurement. Over all allowed cutoffs and delays,
$$
 P_+>0.62400,\qquad P_0<0.52414.
$$
Consequently a single threshold $0.574$ distinguishes the preparations with an absolute probability error up to $0.0498$ even if the two cutoff heights and timing offsets are unreported.

Use the [eight delay intervals and first 256 pairs](#finite-phase-native-paired-heights-at-log-four). For each prefix with $2\le n\le256$ accumulate both cosine numerators directly, using $\cos(s\gamma_j)$ and $\cos(2s\gamma_j)$. Divide by $Z_n$, substitute the resulting intervals into the two probability polynomials and take the least lower endpoint of $P_+$ and the greatest upper endpoint of $P_0$ independently. For larger cutoffs, add $\pm(0.04614-Z_{256})$ to each of the two numerators and use a denominator in $[Z_{256},0.04614]$. This includes the full spectrum and makes no assumption on the phases in the omitted tail. The resulting global bounds before rounding outwards are respectively above $0.6240019$ and below $0.5241364$. The error budget is for an estimate of the population probability and can include finite-sample and instrumental errors.

<a id="finite-phase-native-tetra-record-phase-threshold"></a>

**How much uniform loss of coherence lets scalar phase noise explain four tetrahedral records?** `MODEL` Four paths with matched clocks leave records $e_1=(1,0)$ and $e_{2+k}=(1/\sqrt3,\sqrt{2/3}\,e^{2\pi ik/3})$ for $k=0,1,2$ in the same two-level environment. Write $G_{ij}=e_i^*e_j$. Mixing this preparation with complete dephasing gives $C(p)=pG+(1-p)I$ for $0\le p\le1$. Measure the pairwise complex overlaps in a common phase reference with normalized diagonal. Tetrahedral records in phase damping are studied by [Kayser, Luoma and Strunz](https://doi.org/10.1103/PhysRevA.92.052117).

`ARGUED` Direct calculation gives $\sum_j e_je_j^*=2I_2$, hence $G^2=2G$, and $|G_{ij}|=1/\sqrt3$ for $i\ne j$. Put $P=G/2$ and measure $F(C)=\operatorname{tr}(PC)/4$. Then $P$ is a projector and $F(C(p))=(1+p)/2$. Maximizing over unit scalar phases $z_j$ aligns the four summands for each two-level unit vector $\psi$, giving

$$
\max_{|z_j|=1}F(zz^*)=\frac18\left(\max_{\|\psi\|=1}\sum_j|e_j^*\psi|\right)^2
=\frac{2+\sqrt3}{4}.
$$

To evaluate the last maximum let $x_j=|e_j^*\psi|^2$. The four unit Bloch vectors $n_j$ are vertices of a regular tetrahedron, so $\sum n_j=0$ and $\sum n_j n_j^\top=4I_3/3$. Writing $u$ for the unit Bloch vector of $\psi$ gives $x_j=(1+n_j\cdot u)/2$, hence $\sum x_j=2$ and $\sum x_j^2=4/3$. If one entry is zero or one, the other three must be equal. At any constrained extremum with $0<x_j<1$, $1/(2\sqrt{x_j})$ is affine in $x_j$. Strict convexity allows at most two distinct values. If one value occurs only once, the two constraints put that entry on the boundary. In the remaining interior case the values $(1\pm1/\sqrt3)/2$ each occur twice. Here $\bigl(\sum\sqrt{x_j}\bigr)^2=4+4\sqrt{2/3}$. The two boundary cases give $6$ and $4+2\sqrt3$. The maximum is attained at $\psi=e_1$.

Conversely let $A=\sqrt3G+(1-\sqrt3)I$. All entries of its four columns have modulus one. Sampling those columns equally gives $AA^*/4=C(\sqrt3/2)$. Independent fair signs have correlation matrix $I$, and mixing with them covers all $0\le p\le\sqrt3/2$. Thus precisely those $p$ admit a mixture of arbitrarily correlated scalar phases in this family. If every complex off-diagonal overlap has absolute error at most $\epsilon$, their twelve contributions to $F$ give total error at most $\sqrt3\,\epsilon/2$. An observed value above $(2+\sqrt3)/4$ by more than that margin excludes the entire scalar phase model.

<a id="finite-phase-native-three-record-phase-mixtures"></a>

**If all overlaps of three path records are known, can a single use of the junction identify the mechanism that produced them?** `MODEL` At the [equal-clock three-mode junction](#finite-phase-native-three-axis-coherent-cut), label $j$ is retained while the environment enters a unit state $e_j$. The path may be prepared and measured arbitrarily, and the environment is discarded after that use. For $G_{jk}=\langle e_j,e_k\rangle$ linear in its second argument, the $jk$ entry of the path density matrix is multiplied by $G_{kj}$. Applying random scalar phases $z_j$ of unit magnitude to the paths and averaging also gives this form, with $G_{jk}=\mathbb E(\bar z_j z_k)$.

`ARGUED` Every positive semidefinite complex correlation matrix with three labels and unit diagonal admits a probability mixture of unit phases. Take the decomposition given earlier. On each matrix unit $|j\rangle\langle k|$ the random phase channel and the environment model both act by multiplying by $G_{kj}$. These matrix units span the full operator space. Tensoring the identical maps with an identity channel also preserves equality for arbitrary ancillary inputs. [Three-label phase decomposition](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-omega-phase-correlation)

Consequently a suitable random phase model reproduces every path experiment using this junction once, including a probe entangled with an auxiliary system. Measured overlaps can still rule out a particular specified phase distribution. Reusing the same environment introduces correlations across uses that require separate observations. [Li and Tam on extreme correlation matrices](https://doi.org/10.1137/S0895479892240683) · [Buscemi et al. on low-dimensional decoherence channels](https://doi.org/10.1103/PhysRevLett.95.090501)

## Recovering a gate action from phase samples {#ou-finite-hopf-phase-sample-identification}

Keep the [four labeled axis-pair settings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings), $(i,i),(j,j),(j,k),(i,j)$, fixed across the following phase samples.

**What gate action can three constant-rate phases identify?** Start from a known spinor $q_*$ and use $q(t)=q_*\exp(it/2)$ for preparation about the fixed axis $i$. At each phase repeat these four labelled readings on the same unknown bilateral Hurwitz action. Here $t$ is the rotation angle. Every imbalance has the form $A+B\cos t+C\sin t$ because the right factor rotates the last two columns of $R_{q_*}$ about its first column. Three equally spaced phases $t_k=\phi+2\pi k/3$ recover this function with weights $(1+2\cos(t-t_k))/3$. The weights sum to one, at most one is negative, and each is at least $-1/3$, giving maximum error amplification $5/3$. For known common phase $\phi$, a four-reading imbalance gap $\Delta_*$ at $q_*$ gives a gap of at least $3\Delta_*/5$ across all twelve readings.

**Why use equal phase intervals?** For three distinct sampling points $t_j$, the weights for interpolating an affine first harmonic are
$$
\ell_j(t)=
\frac{\sin((t-t_k)/2)\sin((t-t_l)/2)}
{\sin((t_j-t_k)/2)\sin((t_j-t_l)/2)},\qquad \{j,k,l\}=\{1,2,3\}.
$$
The product of sines has a constant term and first harmonics, and its values at the three nodes give the required interpolation. With separate bounded errors in the samples, the maximum amplification at $t$ is $\sum_j|\ell_j(t)|$. Take the largest consecutive circular gap $\Delta\ge2\pi/3$. Move its midpoint to zero so the endpoints are $\pm\Delta/2$. At the midpoint the third node has a negative weight of magnitude at least $\tan^2(\Delta/4)\ge1/3$. Its numerator has magnitude $\sin^2(\Delta/4)$, and the denominator is at most $\cos^2(\Delta/4)$. Since the weights sum to one, the maximum amplification is at least $5/3$. Unequal intervals force a strictly larger gap and hence a strictly larger lower bound. Equal spacing uniquely attains the minimum up to a common rotation. The optimum concerns interpolation error across all affine first harmonics.

**How much does extra phase sampling reduce the worst error?** For $n\ge3$ distinct phases, suppose each sample of $f(t)=a+b\cos t+c\sin t$ has absolute error at most $\epsilon$. The sharp worst-phase prediction error is $\epsilon K$, where $K$ is the largest $\|f\|_\infty$ among first harmonics with all sample magnitudes at most one. At zero observed data, opposite extremizing signals are both feasible. For any observed data, the difference of two feasible signals has sample magnitudes at most $2\epsilon$, so predicting the midpoint of the feasible values at the requested phase attains the bound.

Let $x$ and $y$ be the distances from a direction $\phi$ and its antipode to their nearest samples. A reading $a+r\cos(t-\phi)$ with $r\ge0$ has all samples in $[-1,1]$ precisely when $a+r\cos x\le1$ and $a-r\cos y\ge-1$. Maximizing $a+r$ gives

$$
K=\max_{\phi} F(x,y),\qquad F(x,y)=1+\frac{2(1-\cos x)}{\cos x+\cos y}.
$$

For an equally spaced design, put $L=\pi/n$. With even $n$, the two distances agree, so the maximum is $F(L,L)=\sec L$. With odd $n$ they satisfy $x+y=L$, and $F(x,L-x)$ increases with $x$, reaching $F(L,0)=1+2\tan^2(L/2)$. The derivative has positive sign for $x>0$ because $\cot(x/2)>\tan((L-x)/2)$.

To compare arbitrary designs take the midpoint of a largest gap $2x$, so $x\ge L$. For odd $n$, $F(x,0)$ is a lower bound and is strictly larger than $F(L,0)$ if $x>L$. For even $n$, set $y_0=\max(0,\pi-(n-1)x)$. Number the nodes from $t_0=0$ to $t_1=2x$ and onward around the circle. When $y_0>0$, the antipode $\pi+x$ lies between $t_{n/2}\le nx$ and $t_{n/2+1}\ge 2\pi-(n-2)x$, so $y\ge y_0$. For $L\le x\le\pi/(n-1)$, $F(x,\pi-(n-1)x)$ is strictly increasing because

$$
\cot(x/2)\ge\sqrt3>4(\sqrt2-1)\ge(n-1)\tan(y_0/2).
$$

The last inequality follows from convexity of $\tan$ on $[0,\pi/8]$. For larger $x$, the increasing bound $F(x,0)$ takes over. Hence equal spacing uniquely minimizes the gain, up to common rotation, for each $n$. Here the error is for predicting an individual phase of the affine first harmonic.

For unknown common phase, let $x=R_{q_*}i$ and suppose its three absolute coordinates are positive and distinct. The four settings cover all three columns. Sample means identify the constant column and hence the right cyclic permutation. The magnitude of any constant reading then identifies the left cyclic permutation. Matching records require equal harmonic coefficients after applying the relative left and right signs, so the phase difference is $0$ or $\pi$ modulo $2\pi$. The four pairs determine the corresponding axis signs uniquely. At difference $\pi$, the right factor changes from $B$ to $Bi$, since $q(t+\pi)=q(t)i$. The readings identify the gate and phase up to this equivalence.

Put $\mu=\min_r|x_r|$, $\eta=\min_{r\ne s}\bigl||x_r|-|x_s|\bigr|$, and $m=\sqrt{1-\max_r|x_r|^2}$. The imbalance gap between distinct gate classes is at least $\min(\mu,\eta,\sqrt{3/2}\,m)$ even when the two candidates have different offsets. When the constant columns or left cyclic permutations differ, sample means give the first two bounds, respectively. When both agree and the constant signs agree, distinct classes require both a positive and a negative relative sign among the oscillating readings. One amplitude difference is then at least $\sqrt2\,m$, and one of the three samples reads at least $\sqrt3/2$ of that amplitude. A mismatched constant sign separates the sample means by at least $2\mu$. This positive gap concerns the finite gate classes. The common phase itself varies continuously.

Take $q_*=(2,-13,-5,-2)/\sqrt{202}$, whose three absolute constant coordinates are $(144,122,72)/202$. In the ideal model, a per-reading memory-fraction error below $11/404$ identifies the gate class. To prepare on $D_4$, round the ideal input at scale $N>1$. When the nearest integers have odd total, move the coordinate with the largest rounding error to the nearest integer of opposite parity. If the largest error is $d\le1/2$, the squared Euclidean error is at most $4d^2+1-2d\le1$. Normalization then changes a memory fraction by at most $1/N$.

**How can we recover the gate class with unknown common phase?** Choose one representative of each of the $72$ gate classes. Its twelve ideal memory fractions have the form $a_\ell+b_\ell\cos\phi+c_\ell\sin\phi$. For measured fractions $m_\ell$ and total per-reading error bound $\epsilon$, seek $(x,y)$ on the unit circle satisfying the closed inequalities
$$
m_\ell-\epsilon\le a_\ell+b_\ell x+c_\ell y\le m_\ell+\epsilon.
$$
Check the constant inequalities, then test $(1,0)$ and all intersections of the remaining boundary lines with the unit circle. There are at most $49$ points per candidate. If the feasible set is nonempty and omits $(1,0)$, it has a boundary point on the circle, where a nonconstant inequality is tight. The enumeration therefore includes tangencies and isolated solutions. Integer calibration and exact thirds of a phase give coefficients in $\mathbb Q(\sqrt3)$. Rational readings and error bounds allow exact sign comparisons in a quadratic extension of this field for each intersection. With total error below a quarter of the imbalance gap between classes, exactly one class passes.

Retain the same actual ordinate $\gamma$ and prescribe the phase law $t=\phi+\gamma s$. For $\widehat\gamma>0$, use delays $s_k=2\pi k/(3\widehat\gamma)$ for $k=0,1,2$. An estimate with $|\gamma-\widehat\gamma|\le d_\gamma$ perturbs a memory fraction by at most $2\pi d_\gamma/(3\widehat\gamma)$. The midpoint of the [zero interval in the appendix](appendix-b-cm-arithmetic-tests.md#sec-ou-appb-cm-smoothed-formula) permits $d_\gamma\le10^{-13}$. Scale $N=64$ and instrument error $1/128$ stay below $11/404$ with this timing error included. Physical application requires repeatable preparations, transport and observations realizing the specified model.

One native right trigram always cycles the unoriented coordinate axes. On the preparation side, two opposite cycles restore the fixed-axis clock equivalence, which holds for exactly half the ordered double gates. A general ternary transport has a latitude of possible outputs under one axis, and a relative-rotation probe can resolve that ambiguity. [Double-gate clock equivalence and Hopf transport](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-hopf-clock-equivalence)

Read two fixed bilateral gates in a common oriented frame. If the shorter arc between the preparation phases is strictly less than a half-turn, the two readings recover the weights of the two nonzero residue classes modulo three. When the starting phases of the two rounds are only approximately shared, the allowed preparation angles determine the error gain. [Directed weight readings with two native gates](ch03-s04-s04-prime-frequency-clock-filters.md#ou-two-gate-directed-weight-readout)

<a id="finite-phase-native-four-path-phase-witness"></a>

**Can a fourth coherent reference path rule out all random scalar phases with a finite error margin?** `MODEL` Prepare four modes with matched timing at the junction. Measure pairwise fringes in a common phase reference to obtain the complex overlaps of four unit environment records, using $G_{jk}$ linear in the second argument. The fourth mode and its phase calibration are additional instrument requirements. Combine the overlaps into

$$
W=\left\|e_3-\frac{e_1+e_2}{\sqrt2}\right\|^2+
  \left\|e_4-\frac{e_1+i e_2}{\sqrt2}\right\|^2 .
$$

Choose $e_1,e_2$ orthonormal in a two-level environment and prepare $e_3,e_4$ as the two indicated superpositions. This four-path coupling gives $W=0$. [Four-state example of Buscemi et al.](https://doi.org/10.1103/PhysRevLett.95.090501)

`ARGUED` Here $W$ is half the four-path witness derived earlier. Every mixture of correlated scalar phases therefore obeys $W\ge 3-2\sqrt2$, with equality attainable. With the diagonal normalized and absolute complex error at most $\epsilon$ per overlap, the first squared norm has error contributions of at most $\epsilon,\sqrt2\epsilon,\sqrt2\epsilon$ from the real parts of $G_{12},G_{31},G_{32}$. The second norm uses the other quadrature of $G_{12}$. Its combined error coefficient therefore has modulus $\sqrt2$, as does each of the four remaining overlap coefficients. A reading $\widehat W+5\sqrt2\,\epsilon<3-2\sqrt2$ excludes every scalar phase mixture at this precision. Other noise mechanisms require separate controls. [Derivation of the four-path phase bound](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-four-path-psd-obstruction)

<a id="finite-phase-native-three-axis-record-tomography"></a>

**Does a probability of $11/27$ for returning to the original port after two intervals establish that the observer stored a path label at the midpoint?** `MODEL` At the [equal-clock three-mode junction](#finite-phase-native-three-axis-coherent-cut), let mode $j$ leave a unit environment record $e_j$ while retaining its label. The three contributions to the return port have positive amplitudes $w=(1,4,4)/9$. Use an inner product linear in its second argument and set $G_{jk}=\langle e_j,e_k\rangle$. Orthogonal records give return probability $11/27$. An alternative preparation takes $e_0=e_1=e$ and $e_2=e^{i\phi}e$, with $\cos\phi=-1/5$. Its return probability is also $|5+4e^{i\phi}|^2/81=11/27$. All three environment states in the latter preparation occupy one ray, and correcting the third-arm phase restores unit return.

`ARGUED` Add calibrated phase plates applying $0,t,3t$ to the three labels, and repeat with the same record preparation. Put $m=(0,1,3)$. The return probability becomes

$$
P(t)=\left\|\sum_{j=0}^2 w_j e^{im_jt}e_j\right\|^2
=\frac{11}{27}+2\operatorname{Re}\sum_{j<k}w_jw_kG_{jk}e^{i(m_k-m_j)t}.
$$

The positive difference frequencies $1,2,3$ each occur once. Set $t_r=2\pi r/7$. Measure the settings $r=1,\ldots,6$ and supply the missing value using $P(0)=7(11/27)-\sum_{r=1}^6P(t_r)$. The discrete Fourier average at frequency $m_k-m_j$, divided by $w_jw_k$, then yields the complex entry $G_{jk}$. If each measured probability has absolute error at most $\eta$, substitution of the missing value gives error coefficients $(e^{-i(m_k-m_j)t_r}-1)/(7w_jw_k)$. Each complex entry therefore has error at most $12\eta/(7w_jw_k)$.

Six preset scalar readings are necessary to identify an arbitrary three-record matrix in this class. Its three off-diagonal complex entries have six real coordinates. All sufficiently small Hermitian zero-diagonal perturbations of the identity remain positive definite correlation matrices. Each setting reads an affine function of these six coordinates. With fewer than six rows, small displacements along the common kernel give distinct record matrices with identical readings.

<a id="finite-phase-tetra-three-phase-threshold"></a>

**At what visibility can three equally spaced phase settings reproduce four tetrahedral path records?** `MODEL` In the [tetrahedral record coordinates](#finite-phase-native-tetra-record-phase-threshold) restrict the scalar phase on each path to $1,\omega,\omega^2$, with $\omega=e^{2\pi i/3}$. The three-setting switch is an additional instrument calibration. Let $C_{jk}=\mathbb E(\bar z_jz_k)$ and remove the common phase so that $z_1=1$. The target $C(p)=(1-p)I+pG$ has three off-diagonal first-row entries equal to $t=p/\sqrt3$. Its directed correlations $23,34,42$ all equal $it$. Define two averages on each draw,

$$
X=(z_2+z_3+z_4)/3,\qquad D=(\bar z_2z_3+\bar z_3z_4+\bar z_4z_2)/3.
$$

`ARGUED` Every three-phase preparation satisfies $L=2\operatorname{Re}X+\operatorname{Im}D/\sqrt3-\operatorname{Re}D\le1$. If the last three phases are equal then $D=1$ and $\operatorname{Re}X\le1$. If exactly two coincide then $D=0$ and $\operatorname{Re}X\le1/2$. If all differ then $X=0$ and $D$ is $\omega$ or $\omega^2$. Substitution proves the bound in each case. Averaging and inserting the target matrix gives $(2+1/\sqrt3)t\le1$, or $p\le p_3=3/(1+2\sqrt3)$.

To attain the bound put $b=1/(1+2\sqrt3)$. With probability $b$ use $(z_2,z_3,z_4)=(1,1,1)$. With probability $1-3b$ sample uniformly from the cyclic shifts of $(1,1,\omega)$ and their conjugates. With probability $2b$ sample uniformly from the three cyclic shifts of $(1,\omega,\omega^2)$. Cyclic symmetry gives each first-row correlation as $\mathbb E X=(1-b)/2$ and each oriented edge correlation as $\mathbb E D=b+2b\omega=i\sqrt3 b$. Since $(1-b)/2=\sqrt3 b$, this attains the entire target matrix. Mixing with $I$, generated by independent uniform phases from the same three settings, covers $[0,p_3]$. Numerically $p_3\simeq0.67203$. If each of the six complex correlations has absolute error at most $\epsilon$, the error of $\mathbb E L$ is at most $(2+2/\sqrt3)\epsilon$. A measured value above one after subtracting this margin excludes the three-phase model.

<a id="finite-phase-tetra-single-use-distance"></a>

**How reliably can one identify tetrahedral records after one passage through the junction?** `MODEL` For the [tetrahedral record preparation](#finite-phase-native-tetra-record-phase-threshold) put $C(p)=(1-p)I+pG$, $P=G/2$ and $p_*=\sqrt3/2$. Fix the phases of the arms so that the path matrix unit $|j\rangle\langle k|$ acquires the factor $C_{jk}$. Conjugate the measurement projector as well if the wiring reads the conjugate matrix. Assign equal prior probabilities to the specified preparation at $p$ and an alternative allowing any mixture of correlated scalar phases. The input probe is initially independent of the apparatus.

`ARGUED` Prepare the four arms with equal amplitudes and phases and measure $\{P,I-P\}$ at the output. The target gives probability $(1+p)/2$ at the first port, while scalar phases give at most $(1+p_*)/2$. For $p>p_*$ this gives worst-case success probability $1/2+(p-p_*)/4$. It is optimal even with an auxiliary system. Take the boundary preparation $C(p_*)$ as an admissible scalar phase alternative. Write any pure joint input as $\sum_j\sqrt{d_j}|j\rangle|u_j\rangle$, where $\sum d_j=1$ and each occupied $u_j$ is normalized. The vectors $|j\rangle|u_j\rangle$ are orthogonal, so on their span the output difference is $(p-p_*)D^{1/2}(G-I)D^{1/2}$ with $D=\operatorname{diag}(d_j)$. Since $G^2=2G$, $G-I$ is unitary. The Hilbert–Schmidt inequality gives

$$
\|D^{1/2}(G-I)D^{1/2}\|_1\le \|D^{1/2}\|_2\,\|(G-I)D^{1/2}\|_2=1 .
$$

Convexity extends the bound to mixed inputs. Optimal binary discrimination with equal priors succeeds with probability one half plus one quarter of the trace norm of the output difference. This bounds every single-use test by the success probability of the stated two-port measurement. For $p\le p_*$ scalar phases reproduce the entire channel, giving worst-case success probability $1/2$. Even at $p=1$ the optimum is about $53.35\%$. Estimating a port probability across many preparations is a separate statistical task. [Watrous, state and channel discrimination, Chapter 3](https://cs.uwaterloo.ca/~watrous/TQI/)

<a id="finite-phase-tetra-native-mask-weights"></a>

**When four matched paths attain the scalar phase bound, which mixtures remain possible?** `ARGUED` Use the [tetrahedral scalar phase bound](#finite-phase-native-tetra-record-phase-threshold), put $P=G/2$ and $A=\sqrt3G+(1-\sqrt3)I$, and denote its columns by $a_k$. Use the matrix convention $\rho=zz^*/4$, conjugating the mask vector if the apparatus stores correlations $\bar z_j z_k$. The scalar mixtures attaining $\operatorname{tr}(P\rho)=(2+\sqrt3)/4$ are exactly the mixtures of the four pure states $R_k=a_ka_k^*/4$. In the preceding maximization the two-pair interior case and the boundary with a zero overlap both fall strictly below the maximum. Equality therefore forces $|e_k^*\psi|=1$ for some $k$, making $\psi$ parallel to $e_k$. All four overlaps are nonzero, and equality in phase alignment fixes the relative phases to $a_k$. A mixture attains the bound only if its components attain it with probability one.

Measure one binary projector $R_k$ per setting, obtaining click probability $s_k=\operatorname{tr}(R_k\rho)$. For a scalar mixture known to attain the bound, the four probabilities recover its mask weights uniquely. Indeed $A^*A/4=(\sqrt3/2)G+(1-\sqrt3/2)I$, so $\operatorname{tr}(R_jR_k)=1/4$ for $j\ne k$. For $\rho=\sum_k w_kR_k$ this gives $w_k=(4s_k-1)/3$. At the symmetric boundary $C(\sqrt3/2)/4$ every weight is $1/4$. [Tetrahedral phase-damping preparation](https://doi.org/10.1103/PhysRevA.92.052117)

`MODEL` In the specified tetrahedral coordinates $G_{23}=G_{34}=G_{42}=i/\sqrt3$ and $G_{1j}=1/\sqrt3$ for $j=2,3,4$. Thus the four masks use only $1,i,-i$. The §38.18 gate word $(1,330)$ supplies the fiber reference for right multiplication by $i$, and three repetitions give $-i$. An instrument that can additionally coherently control these rotations on the labeled paths in a common phase reference can synthesize the boundary masks. Random real signs, even with arbitrary fixed path-dependent calibration phases, cannot reproduce $C(p)$ for any $p>0$. The cyclic product of three pair correlations for real signs is real, and the fixed phases cancel on the cycle, while $C_{12}C_{23}C_{31}=i(p/\sqrt3)^3$. [Native reference preparation](appendix-a-hopf-fiber-clocks.md#ou-fiber-right-corner-two-lifts)

<a id="finite-phase-native-first-overlapping-slices"></a>

**What perpendicular tolerance first lets two native directions enter the same memory window?** `MODEL` Take the [24 signed native units](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octant-native-endpoint-length) of §38.18. An unoriented pure unit axis $n$ defines the plane $V_n=\operatorname{span}_{\mathbb R}(1,n)$, with Euclidean orthogonal projector $P_n$. Admit reference states satisfying $\|q-P_nq\|\le\epsilon$. Both real units lie in every window, so consider the distinct imaginary axes of the nonreal units.

`ARGUED` For $q=a+v$ the residual is $|v|\sin\beta$, where $\beta\in[0,\pi/2]$ is the angle of the unoriented lines through $v$ and $n$. Coordinate-axis units have $|v|=1$ and body-diagonal units have $|v|=\sqrt3/2$. For two lines at distance $\theta$, their angles $x,y$ from the window satisfy $x+y\ge\theta$. A window on the shortest projective arc can attain $x+y=\theta$. The smallest possible maximum of the two residuals therefore occurs on this arc with both residuals equal. Two coordinate axes are separated by $\pi/2$, giving minimum $1/\sqrt2$. Distinct body diagonals are separated by $\arccos(1/3)$, giving $1/2$. A coordinate axis and a body diagonal have separation $\theta=\arccos(1/\sqrt3)$. The optimal angle from the coordinate axis satisfies

$$
\sin x=\frac{\sqrt3}{2}\sin(\theta-x),\qquad
\tan x=\frac{\sqrt2}{3},\qquad \epsilon_*=\sqrt{2/11}.
$$

Every window with $\epsilon<\epsilon_*$ thus admits at most one nonreal axis family. At first contact take $n=(3i+j+k)/\sqrt{11}$. The native references $i$ and $(1+i+j+k)/2$ each have perpendicular residual $\sqrt{2/11}$. If the detector measures the plane projector and uses squared norms for probabilities, both references have probability $2/11$ outside the window. The tolerance is an amplitude and must be squared for this probability comparison.

<a id="finite-phase-tetra-repeated-binary-readout"></a>

**If one passage gives only a small discrimination advantage, how many are needed for a mean error below one percent?** `MODEL` In the [tetrahedral record experiment](#finite-phase-native-tetra-record-phase-threshold) put $p_*=\sqrt3/2$, $p>p_*$, $q=(1+p)/2$ and $q_*=(1+p_*)/2$. The target implements its channel independently on each use. The alternative applies a scalar phase mask to the four paths on each use, allowing classical correlations across uses. The alternatives have equal priors. Use the preceding phase and projector conventions. Each round sends a fresh equal-amplitude probe and records a binary click at $P=G/2$.

`ARGUED` Both $G$ and $2I-G$ are positive semidefinite with unit diagonal, so each defines a channel by entrywise multiplication of the path density matrix. Since $G^2=2G$, their equal-amplitude outputs $G/4$ and $(2I-G)/4$ have orthogonal supports. For every $p$ the target matrix is exactly $C(p)=qG+(1-q)(2I-G)$. A bit equal to one with probability $q$ can thus select the channel component in a round, and the port projection reads that bit exactly.

Write $B_{n,x}(k)=\binom nk x^k(1-x)^{n-k}$. After $n$ rounds with $k$ clicks, choose the target if $B_{n,q}(k)>B_{n,q_*}(k)$ and resolve ties arbitrarily. The rule chooses the target at the upper end of the click count. Every scalar mask gives click probability at most $q_*$ on every round. Even with correlated masks, the next fresh probe has click probability at most $q_*$ conditional on the previous outcomes. Generating each click and a coin of bias $q_*$ from the same fresh uniform random number keeps the total clicks below or equal to the coin count. An alternative repeating the boundary channel $C(p_*)$ independently attains the binomial law $B_{n,q_*}$. Thus the rule's worst-case mean error with equal priors is

$$
e_n=\frac12\sum_{k=0}^{n}\min\{B_{n,q}(k),B_{n,q_*}(k)\}.
$$

Even adaptive operations and auxiliary systems cannot reduce this worst-case error. Against the boundary channel, conditioning on the full bit string leaves exactly the same sequence of component channels under either hypothesis. Anyone given the string could simulate the strategy. The displayed error is optimal even with the entire string. At $p=1$ the target always clicks, giving $e_n=q_*^n/2$. The errors at $56$ and $57$ rounds are about $0.0102961$ and $0.0096064$, so the first count below one percent is $57$.

<a id="finite-phase-native-fiber-slice-phase-threshold"></a>

**Which phase circle cut from the same rotor orbit can reproduce higher four-path visibility?** `MODEL` Take the $24$ signed Hurwitz units reachable from $1$ in §38.18. Fix a pure unit axis $n$ and retain the reference states on its circle $S^1_n=\{\cos\theta+n\sin\theta\}$. Identify $n$ with the positive imaginary direction of a common complex analyzer, keep the four arms' phase offsets fixed, and allow independent application of the selected phases to the labeled paths. This uses the states preparable from $1$ together with an additional path control. [Signed native endpoint orbit](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-octant-native-endpoint-length)

`ARGUED` The orbit consists of $\{\pm1,\pm i,\pm j,\pm k\}$ and the sixteen units $(\pm1\pm i\pm j\pm k)/2$. Its intersection with a coordinate-axis circle gives the fourth roots of unity on each of three unoriented lines. Each of the four body diagonals gives the sixth roots. Every other line gives only real signs. For the [tetrahedral target](#finite-phase-native-tetra-record-phase-threshold) $C(p)$, the first row's three off-diagonal entries equal $t=p/\sqrt3$ and the three directed correlations $23,34,42$ equal $it$. The four-phase palette realizes the four boundary masks above, so its highest $p$ is $\sqrt3/2$. Real signs have real correlations and reach only $p=0$.

The six-phase threshold is $p_6=3/(2+\sqrt3)\simeq0.80385$. Remove the common phase and write the last three as $\zeta^{a_1},\zeta^{a_2},\zeta^{a_3}$ for $\zeta=(1+i\sqrt3)/2$. Let $X$ be their mean and let $D$ be the mean of the directed edges $\bar z_2z_3,\bar z_3z_4,\bar z_4z_2$. Each mask satisfies $\operatorname{Re}X+2\operatorname{Im}D/\sqrt3\le1$. The enumeration below uses integers. With zero-based arrays $c=(2,1,-1,-2,-1,1)$ and $s=(0,1,1,0,-1,-1)$, take $a_1,a_2,a_3=0,\ldots,5$ and compute $m=\sum_j c_{a_j}=6\operatorname{Re}X$ and $k=\sum_j s_{(a_{j+1}-a_j)\bmod6}=6\operatorname{Im}D/\sqrt3$, where $a_4=a_1$.

| $k$ | $-3$ | $-2$ | $-1$ | $0$ | $1$ | $2$ | $3$ |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Number of triples | 6 | 36 | 18 | 96 | 18 | 36 | 6 |
| Maximum $m$ | 0 | 2 | 4 | 6 | 4 | 2 | 0 |

Thus $m+2k\le6$. Averaging on the target gives $t(1+2/\sqrt3)\le1$. To attain the bound set $b=2-\sqrt3$, select exponent triples $(0,0,0),(0,1,4),(0,2,4)$ with probabilities $b,\ 3-9b,\ 8b-2$, and apply a uniform cyclic shift. Their triples $(6\operatorname{Re}X,6\operatorname{Re}D,k)$ are $(6,6,0),(2,-2,2),(0,-3,3)$, respectively, with $X$ real in each case. All first-row correlations therefore equal $\sqrt3 b$ and all directed edges equal $i\sqrt3 b$, attaining $p=3b=p_6$. Mixing with independent uniform six-phase masks covers all lower $p$. For example, $p=5/6$ is achievable on a coordinate-axis slice and exceeds the body-diagonal bound.

## Native references for signed spinor comparisons {#finite-hopf-native-signed-reference}

`ARGUED` If a separately prepared reference spinor is available, two native instructions attain the most sensitive signed comparison. Let $U,V$ be the two ordered completions and put $p=\sin a\sin b>0$. For a unit reference $E$ the absolute difference of its two $\kappa_\Omega$ readings is at most $|U-V|/2=p$, attained by taking $E$ parallel to $U-V$. The physical fourth corner $C$ gives a difference of $p^2$. Changing the reference can thus change the leading order of a short-edge measurement.

On $q_+=e^{iu}e^{jv}$ the difference vector is perpendicular to $Q,A,B$, by cross-product orthogonality after translating $Q$ to the unit spinor. The vector $iQj$ is also perpendicular to all three. Indeed, the four coordinates of $e^{iu}e^{jv}$ are products of the two circle-coordinate pairs $(\cos u,\sin u),(\cos v,\sin v)$. In $iQj$ each factor has been rotated through a right angle. The spinors $Q,A,B$ retain both original factors, the first factor, and the second factor, respectively, so the three inner products vanish. They are linearly independent, so $iQj$ spans the normal line. The addresses $(1,39)$ implement $Q\mapsto-iQj$ and attain the optimum. On $q_-$ the factors exchange roles and $(1,55)$ gives the reference $-jQi$. This uses a reproducible input and knowledge of which multiplication order prepared it.

`CERT` Restricting the reference to the native orbit of $q=(4+2i+2j+k)/5$, enumeration of the $288$ spinors gives a largest signed gap of $16/25$, with $256/625$ at the fourth corner. For projective overlap on the same orbit the largest gap is $377856/390625$, attained by the physical fourth corner itself.

`ARGUED` If the preparation does not disclose the multiplication order, a catalogue of reference words can still be fixed in advance. On every acute rectangle the coordinates give

$$
iQj=(z,-y,-x,w),\qquad jQi=(-z,-y,-x,-w),\qquad
|\langle iQj,jQi\rangle|=\cos a\cos b .
$$

Here $1-2(x^2+y^2)=\cos a\cos b$. Using only $(1,39)$ therefore gives the optimal gap $p=\sin a\sin b$ on one preparation and $p\cos a\cos b$ on the other. In the shrinking-edge limit the gap of this single fixed word approaches the optimal gap in relative terms on both preparations. For an exact optimum at every positive finite scale, use $(1,39)$ and $(1,55)$ on reproducible inputs and take the larger absolute reading difference.

Two is the smallest fixed catalogue attaining this pointwise optimum. Each reference word acts as a real linear orthogonal map $Q\mapsto H Q$, with $H$ its four-dimensional matrix. On the open $q_+$ parameter domain equality requires $HQ=\pm iQj$. Both unit vectors vary continuously, so the sign is constant on the connected domain. Choose two distinct $u$ values and two distinct $v$ values. The four inputs are products of two bases of circle-coordinate vectors and span the full real four-dimensional space. Such an $H$ must therefore equal $Q\mapsto iQj$ up to one fixed sign on the whole space. On $q_-$ the required normal has absolute inner product $\cos a\cos b<1$ with this vector, preventing equality. The minimality concerns fixed linear gate words for these two unlabeled preparations.

`ARGUED` The same orientation sign serves a whole catalogue of signed spinors. Given all pairwise $\kappa_\Omega$ readings on a finite labeled set of preparations, convert them to the real Gram matrix $G$. If the span is four-dimensional, choose an ordered quadruple $I$ maximizing the principal minor $\det G_{I,I}$. Let $M_I$ consist of those four coordinate rows. After one ordered ternary comparison selects the sign of $D_I$, every other ordered quadruple $J$ satisfies

$$
D_I=\det M_I,\qquad D_J=\frac{\det G_{I,J}}{D_I},\qquad
|D_I|=\sqrt{\det G_{I,I}} .
$$

Indeed the cross submatrix is $G_{I,J}=M_I M_J^\top$. The pairwise readings and that one sign determine all ordered ternary endpoint readings. If the span has dimension less than four, the oriented volumes vanish and no orientation choice is needed.

Suppose $G$ is known exactly and each ordered reading has absolute error at most $\delta$. Then $\delta<|D_I|/2$ guarantees separation of the mirror catalogues from this single measurement. When $2\delta\geq |D_I|$, both mirror predictions for any original quadruple differ by at most $2\delta$. Reporting their midpoint at each query remains consistent with both catalogues even when the next query is chosen adaptively. This is the exact separation threshold for quadruples taken from the catalogue and arbitrary bounded error at each query.

### Spinor Readout with Labeled Gates {#finite-hopf-labeled-gate-spinor}

A labeled gate can turn the Clifford-torus split of §38.18 of *Quantum Geometry* into a probe of the hidden spinor. For a unit quaternion $q$ let $R_q$ act on imaginary quaternions by conjugation. The signed imbalance between the two solid tori is $2\kappa_+(q)-1=i\cdot R_q i$. A setting $q\mapsto a q\bar b$ gives the reading $(R_a^{-1}i)\cdot R_q(R_b^{-1}i)$. For a single hexagram each of the two probe axes runs independently through $\pm j,\pm k$. All single-gate settings therefore give the four entries of the transverse submatrix of $R_q$, with known signs. These readings leave a real ambiguity. The trigrams $u_{+++}$ and $u_{+--}$ have the same transverse submatrix and are distinct even up to sign.

If each setting may apply two labeled gates to a fresh copy of the same input, either probe axis can be any of $\pm i,\pm j,\pm k$. This follows by composing the inverse trigram axis permutations twice, with independent choices on the two sides. The signed readings can now recover all nine matrix entries and hence $q$ up to sign. For the preceding ambiguous pair, applying code $30030$ followed by $2310$ gives imbalances $+1$ and $-1$. Two gates per setting are sufficient and one per setting is insufficient for this detector. This experiment requires known gate labels, preparation of repeat copies, and measurement of the signed continuous imbalance. A separate experiment uses a probe spin and draws a gate address $(a,b)$ uniformly. Only the right trigram acts on this spin, by conjugation $R_b$. Measure along $i$, transport by $R_b$, then measure along a transverse axis $n$, discarding both signs. If the input is rotated by $R_b^{-1}$ before the first measurement, the final state averaged over gate labels retains half the polarization along $n$. Omitting the input rotation gives zero mean polarization. [Unread states, gate labels and reference spins](appendix-a-native-gate-calibration-and-clocks.md#ou-unread-spin-input-registration)

**Six fixed coordinate readings suffice and five leave a collision.** Each setting here applies two labeled gates to a fresh copy of the same spinor and reads one signed imbalance. After correcting the known sign, each setting reads an entry of $R_q$. Read the two columns indexed by $j,k$. Their cross product gives the column indexed by $i$ because $R_q$ preserves orientation. For a lower bound, any five settings omit at least four cells. Among four cells there must be two in different rows and columns. Indeed, a set with every pair sharing a row or column is contained in one row or one column. Complete the two omitted cells to a permutation matrix and choose signs on its three nonzero entries for determinant $+1$. Reversing the signs in those two omitted cells preserves the determinant and every recorded entry. These are two distinct rotations and therefore two distinguishable spinors when compared up to sign.

How many right-trigram rotations remain distinguishable if every reading carries the same unknown offset? Take two arcs of equal length and make successive spin measurements along two fixed orthogonal axes. Prepare the spin so that the first sign is equally likely to be positive or negative, independently of the gate label. Between measurements the right trigram acts by conjugation $R$. Known gates before and after it select a signed coordinate entry $c_j(R)$ as the correlation of the two signs. Each setting reports a clock expectation with bounded absolute error, written as $b+Kc_j(R)+e_j$, where the offset $b$ is common to all settings, the gain $K$ is known, and $|e_j|\le\eta$ at each setting. For two candidates $R,S$ put $d_j=c_j(R)-c_j(S)$. They can produce the same record exactly when $|K|(\max_j d_j-\min_j d_j)\le4\eta$. The best common offset for the differences $Kd_j$ is the midpoint of their range, leaving a maximum residual of half that range.

The 12 rotations generated by the right trigrams have three cyclic permutation patterns, each with four possible sign assignments. With every coordinate available in both probe orientations, the range of the differences is $2$ for different permutations and $4$ for different signs on the same permutation. Take the symmetric prime-power trace $P_v$ with Gaussian variance $v=1/64$. Use the prime address $t=\log 2$ and convert each arc length to a clock budget $h$ at the common speed. In the unbiased preparation above, each of the total increments $+2h$ and $-2h$ has probability $(1+c_j(R))/4$, and the remaining probability is at zero. The expected heat trace then gives $K=[P_v(t+2h)+P_v(t-2h)-2P_v(t)]/4$. Fix $\eta=10^{-3}$. For step budgets $1/128,1/256,1/512$, the magnitudes $|K|$ are approximately $0.00569304,0.00142823,0.00035737$. The largest subsets that can be distinguished without error therefore contain 12, 4 and 1 rotations, respectively. Restricting to the eight right rotations represented by the 64 native gates gives 8, 4 and 1. [Probe settings, interval calculations and the short-arc bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7277817259)

`MODEL` How many tag values must the experimenter retain to find which short-arc split each gate favors? In this preparation model, $g$ runs over the 64 bilateral gates, with right rotor $q_g=(1+xi+yj+zk)/2$ and $x,y,z=\pm1$. Gate $g$ has known total duration $0<S_g\le1/32$. The absolute difference between the two leg durations is drawn from at least two distinct values $d_\ell$ shared by every gate, with $0\le d_\ell<\min_g S_g$. The unknowns are the joint probabilities $p_{g\ell}$ of gate and split. Each gate has a known positive marginal probability. Conditional on $(g,\ell)$, measure an unbiased spin along $i$, transport it, and measure along a transverse axis $n$. A known channel $K_{\tau g}$ generates a tag $\tau$ from the gate, independently of the split and spin conditional on the gate. Every setting uses the same preparation and channel.

`ARGUED` Write $u_g=q_g i\bar q_g$ and let $Y_n(t)$ be the direct-minus-broken reading in one trial at position $t$ on the symmetric prime-power heat trace. The tag frequency $\pi_\tau=\Pr(\tau)=\sum_g K_{\tau g}\sum_\ell p_{g\ell}$ is determined by the channel and the known gate marginals. For $\pi_\tau>0$, multiply the conditional mean for tag $\tau$ by its frequency to obtain the joint curve $G_{\tau,n}(t)=\pi_\tau\,\mathbb E[Y_n(t)\mid\tau]$. Set $G_{\tau,n}(t)=0$ when $\pi_\tau=0$. Uniqueness of the short-arc convolution recovers the mass at each inner endpoint magnitude $d_\ell$ from the full joint curve. Combine the masses at $\pm d_\ell$, counting zero once. Negating this inner mass for each $(\tau,n)$ gives the vector $A p_{\cdot\ell}$, with $A_{(\tau,n),g}=K_{\tau g}(1-n\cdot u_g)/2$. The outer endpoints $S_g$ are separated from every $d_\ell$. Full column rank then recovers the preparation one column at a time. If $Az=0$ for some $z\ne0$, add a sufficiently small $\delta z$ to one column of a strictly positive preparation and subtract it from another. Every gate marginal and every reading is preserved. [Uniqueness for the signed short-arc heat trace](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284871034)

`ARGUED` The 64 gates send $i$ to $\pm j,\pm k$, with 16 gates per direction. Measuring only along $j$ gives no opposite signs for the 16 gates ending at $j$. Even their full labels leave their split probabilities undetermined. With settings $j,-j$, each tag contributes at most two independent equations, so at least 32 tags are needed. Pair each gate ending at $\pm k$ with one ending at $\pm j$ to attain 32. Adding setting $k$ lowers the minimum to 22. Three gates with distinct transported directions can share a tag. Their endpoints are noncollinear, and these settings read the total mass and its two coordinate moments. Omit each of the four directions in turn to form five triples per omission, then pair the four remaining gates. Even with more transverse settings, each tag contributes at most these three moments, so 21 tags cannot suffice. This count assumes exact ensemble readings. [Tag construction and exact rational ranks](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7285046989)

`ARGUED` What does the rank calculation imply for an instrument with finite precision? Give each gate two known inner endpoint magnitudes $d_0<d_1$, and let $x_g$ be the joint probability of gate $g$ and $d_1$. On the prime-power heat trace with variance $v=192^{-2}$, read just the center $t=\log2$. Divide the joint curve value $G_{\tau,n}(t)$ by the prime-two peak height $H=\log2/\sqrt{4\pi v}$ and write $F(d)=[P_v(t+d)+P_v(t-d)]/(2H)$. On the allowed short-arc range, $F$ is strictly decreasing, so $\Delta=F(d_0)-F(d_1)>0$. From the normalized joint reading, subtract the known baseline in which every gate takes $d_0$, then divide by $\Delta$. In the 22-tag construction above, each tag group $B$ then reads $\sum_{g\in B}(1-n\cdot u_g)x_g/2$. At $d_0=0,\ d_1=1/192$, Arb interval bounds on the Gaussian tails other than the centered prime-two term give $|\Delta-(1-e^{-1/2})|<2\cdot10^{-800}$ (`CERT`). [Bounds for the full prime-power peak](https://github.com/the-omega-institute/trureturing-books/issues/1671#issuecomment-7284548887)

`ARGUED` For the 22 groups above, write $z_g$ for the difference in $x_g$ between two preparation tables. In each group put $C=\sum z_g$ and $(J,K)=\sum z_g u_g$. The difference in calibrated readings for that group is $(C-n_jJ-n_kK)/2$. Let $D$ be the largest absolute reading difference across groups and settings. With settings $\pm j,\pm k$, each group's maximum is exactly $(|C|+\max(|J|,|K|))/2$. For instance, in the $+j,+k,-k$ group the probability differences are $J,(C-J+K)/2,(C-J-K)/2$, giving $|z_g|\le2D$ for each gate. Choosing these three differences in the ratio $1:-1/2:-1/2$ gives equality even with all transverse axes available. Keeping only $j,-j,k$ raises the worst ratio to 4, attained in the $+j,-j,+k$ group with differences proportional to $1:1:-4$. Let $\eta$ bound the absolute error in each peak-normalized joint reading $G_{\tau,n}(t)/H$ before baseline subtraction and division by $\Delta$. If the same peak normalization gives an error bound $\eta_{\rm cond}$ for the conditional mean within a tag, multiplying by the known $\pi_\tau$ gives a joint reading error of at most $\pi_\tau\eta_{\rm cond}$ for that tag. Two preparations compatible with the same report satisfy $D\le2\eta/\Delta$, so they can differ in one joint probability by at most $4\eta/\Delta$ and $8\eta/\Delta$, respectively. Both bounds can be attained for sufficiently small noise. As the inner endpoints approach one another, the peak separation $\Delta$ shrinks and the same reading precision allows a larger difference in split probability. [Single-center derivation, required settings and exact error bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7285185754)

**Five adaptive settings recover the spinor (hand derivation, `ARGUED`).** Read the entire first column $u$ and choose an index $\ell$ with largest absolute coordinate. Read the two entries of the second column $v$ with indices different from $\ell$. Orthogonality determines $v_\ell$ from $u_\ell v_\ell=-\sum_{s\ne\ell}u_s v_s$, and $|u_\ell|\ge1/\sqrt3$. Their cross product recovers the last column.

The same rule gives a uniform linear error bound near zero noise. Choose $\ell$ from the observed first column, and suppose two candidate rotations fit all five readings within error $\eta$. For each first column, $|u_\ell|\ge1/\sqrt3-2\eta$. Subtracting the two orthogonality equations bounds the missing coordinate by
$$
|v_\ell-v'_\ell|\le\frac{2(\sqrt2+\sqrt3)\eta}{1/\sqrt3-2\eta}
\qquad \left(0\le\eta<\frac1{2\sqrt3}\right).
$$
The numerator uses the Euclidean differences of the two measured entries of $v$ and all three entries of $u$. Together with the cross product, the estimate controls the projective spinor distance by a constant times $\eta$ as $\eta\to0$.

Four adaptive settings cannot always recover the spinor. Restrict the input rotations to signed permutation matrices of determinant $+1$. Give zero to the first query. If the second query uses a different row and column from the first, a second zero leaves three permutation patterns, with four sign assignments apiece. Two further ternary answers cannot separate twelve candidates. If the second query shares a row or column with the first, a second zero leaves two patterns sharing the forced nonzero entry of that row or column. Any third query has an answer that leaves at least four candidates. A cell present in both patterns has either sign in four of the eight candidates. A cell missing from at least one pattern has four or more zero answers. A fourth ternary answer cannot separate four candidates. Repeating either query also leaves ambiguity.

The fixed protocol measuring both complete columns has a uniform error bound in the projective spinor distance $\min(\|q-q'\|,\|q+q'\|)$. For two candidate spinors let $d=|\langle q,q'\rangle|$, and let $n$ be a unit rotation axis of $R_q^{\mathsf T}R_{q'}$. The sum of squared differences of the two recorded columns is $4(1-d^2)(1+(n\cdot i)^2)\ge4(1-d^2)$. It follows that if the six entries of the two candidates differ by at most $\varepsilon$ each, their projective distance is at most $\sqrt3\,\varepsilon$, using $2(1-d)\le 2(1-d^2)$. These statements use the signed readout on a calibrated pair of axes and two repetitions of the gate alphabet per setting.

**Sharp noise bound for the six fixed readings (hand derivation, `ARGUED`).** The common observation consists of six scalars. Each can be perturbed independently by an absolute error of at most $\eta\ge0$. Two candidates can produce a common observation exactly when their clean readings differ by at most $\varepsilon=2\eta$ in each entry. The midpoint of each pair of readings gives such an observation. The sharp projective distance is
$$
\sqrt{2\left(1-\sqrt{\max(0,1-\tfrac32\varepsilon^2)}\right)}.
$$
The bound follows by combining the sum of the six squared entry differences with $4(1-d^2)$. To attain it, let $n=(j+k)/\sqrt2$, and choose a common rotation $U$ taking $i$ to $(i+j+k)/\sqrt3$. Take the two candidate rotations $U\operatorname{Rot}_n(\alpha)$ and $U\operatorname{Rot}_n(-\alpha)$, with $0\le\alpha\le\pi/2$. In the $j,k$ columns their difference is $2\sin\alpha$ times the images of $n\times j,n\times k$ under $U$. Every recorded entry differs in magnitude by $\sqrt{2/3}\sin\alpha$, and the spinor distance is $\sqrt{2(1-\cos\alpha)}$. The distance saturates at $\sqrt2$ for $\varepsilon\ge\sqrt{2/3}$. For small $\varepsilon$ the slope is $\sqrt{3/2}$. When each reading can err separately by at most $\eta$, a common record for two candidates exists exactly when their six clean readings differ by at most $2\eta$ in every coordinate.

## Three Calibrated Frames for Squared Readings {#finite-hopf-three-frame-calibration}

`ARGUED` A fixed common frame $F$ measures the nine labelled entrywise squares of $F^{\mathsf T}RF$, using the same basis for input and output. The three frames induced by normalizing the quaternion numerators $(1,0,0,0),(1,2,3,4),(1,2,4,6)$ recover every proper rotation $R$, hence every unit spinor up to sign. The uniform two-point inverse has sharp exponent $1/3$ in maximum squared-entry error.

For two frames, choose an axis $n$ perpendicular to one basis vector from each and take the two rotations about $n$ through angles $\pm\theta$, with $0<\theta<\pi$. In frame $F$, write $u=F^{\mathsf T}n$. Rodrigues' formula gives zero difference on the diagonal and an absolute squared-entry difference of the following magnitude at every off-diagonal entry.
$$
4(1-\cos\theta)|\sin\theta|\,|u_1u_2u_3|.
$$
Both chosen frames give zero. In every common frame $|u_1u_2u_3|\leq1/(3\sqrt3)$, so the difference is at most of order $\theta^3$ as $\theta\to0$. The distance of the two spinor lifts modulo sign is $2\sin(\theta/2)$ for small positive $\theta$. Even observing more common frames leaves this cubic obstruction to a greater inverse exponent.

For sufficiency use the rotations induced by the normalized quaternion numerators $(1,0,0,0)$, $(1,2,3,4)$ and $(1,2,4,6)$. For every pair of distinct frames the absolute dot products of their axes lie strictly between zero and one. Also, each choice of one axis per frame spans the imaginary quaternions. To check these conditions with integers, use the columns of the identity and the matrices with rows $(-10,2,11),(10,-5,10),(5,14,2)$ and $(-47,4,32),(28,-23,44),(16,52,17)$, with denominators $1,15,57$. Take the minimum and maximum absolute column dot products for each pair. The intervals are $[4,28]/30$, $[4,52]/57$ and $[20,1702]/1710$, in pair order $01,02,12$. In the 27 column triples the minimum absolute determinant is $40/1710$. This follows by taking each cross product of the last two unnormalized columns, taking the smallest absolute coordinate of each product, and dividing the smallest such value by $15\cdot57$.

Let $p,q$ lift two preparations with equal tables. The [one-frame bilateral sign classification](ch03-s04-s01-finite-signed-hopf-grid.md#ou-finite-signed-hopf-memory-variance) gives a match $U(b_j)=a_j$ at each frame $j$, where $U(z)=p zq^{-1}$. The signed unit quaternions $a_j,b_j$ are real or a frame axis. Indeed, determinant-preserving diagonal sign changes lift to scalar units or the half-turn quaternions on the frame axes. The map $U$ is orthogonal. For each pair of different frames the absolute inner product of selected vectors is $1$, $0$ or strictly between, according as the pair has zero, one or two imaginary vectors. Equality of the three pairwise counts fixes the individual types on both sides. A real match forces $U(1)=\pm1$. If all three matches are imaginary, their vectors on both sides span the imaginary quaternions, so their orthogonal complement again gives $U(1)=\pm1$. Thus $p=\pm q$.

For table error $h$ over all three frames, the one-frame inverse gives signed choices with $\|U(b_j)-a_j\|\leq\epsilon=8h^{1/3}$. Here the distance between two unit spinors modulo sign is at most half their rotation matrices' Frobenius distance. Pairwise absolute inner products change by at most $2\epsilon$. As long as $2\epsilon<4/855$, the intervals above separate the three types and force the same types on both sides. A real match gives distance at most $\epsilon$. In the all-imaginary case the dot product of $U(1)$ with each $a_j$ is at most $\epsilon$ in absolute value. The inverse of the matrix with rows $a_j$ has Frobenius norm at most $\sqrt3/(4/171)$ by the cofactor formula. Hence $\|\operatorname{Im} U(1)\|\leq3\epsilon/(4/171)$. The distance of $p$ from $\{q,-q\}$ is at most $\sqrt2$ times this norm. The spinor diameter modulo sign covers larger $h$. The bound therefore holds uniformly, including zero entries and half-turns.

The [double-return gate experiment](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-right-route-variance) reads these tables by preparing $f_j^{-1}qf_j$ for each known frame lift $f_j$. When the two recorded cyclic shifts are zero, every retained word gives the corresponding squared entry as four times the square of the memory share's difference from $1/2$. If the measured and exact shares lie in $[0,1]$ and differ by at most $\eta$, the squared-entry error is at most $4\eta$. The ideal retention probability is at least $1/16$ at depth $d\geq2$. The six-prime gate law bounds the absolute difference between this ideal probability and the actual retained mass for zeros through height $T$ by $O((2^d+1)/\log T)$. The record identity is exact conditional on retention. This experiment assumes a fixed preparation at each known calibration and recorded gate shifts. An interpretation for general minimal circular arcs also requires a calibrated transport and clock.

A separate reference experiment uses the [hidden-gate preparations](ch03-s04-poisson-preparations-and-clock-readouts.md). Conjugation by the right-trigram spinor $R$ sends $i$ to $RiR^{-1}$. Each of the four directions $+j,-j,+k,-k$ occurs at 16 of the 64 addresses. Secretly remove one gate on the $j$ axis and one on the $k$ axis. The removed signs agree in preparation A and disagree in B, with fair marginals. Sample uniformly from all $62\cdot61$ ordered pairs of distinct remaining gates. For each gate prepare an independent unbiased spin and first measure along $i$. After the first result $a=\pm1$, the calibrated transport for the second measurement sends the signed axis $a i$ to $aRiR^{-1}$, so the conditional response is $\mathbb E[U\mid R,n]=n\mathbin{\cdot}(RiR^{-1})$ at second axis $n$. A known reference specimen supplies the doubled-angle correlation direction needed for classification and fixes the physical angle modulo $\pi$. Use a transverse laboratory direction $n$ as the second axis of the first gate and its quarter turn $Jn$ for the second gate. Let $U_1,U_2$ be the products of the two signs at each gate. At laboratory angle $\theta$, preparations A and B give $\mathbb E[U_1U_2]=\pm c\cos2\theta$, respectively, with $c=1/(62\cdot61)$. Turn both axes through $\pi/4$ and repeat to obtain $\mp c\sin2\theta$. If the two explanations can choose their own frame, a quarter turn interchanges them. If a known specimen of A and the unknown specimen share the same frame, their two-dimensional readings are either $(v,v)$ or $(v,-v)$ with $\|v\|_2=c$. At an actual zeta ordinate $\gamma$, setting both leg lengths to $h=\pi/(2\gamma)$ makes these correlations directly observable as expectations of the cosine of the phase associated with the total signed clock increment.

Divide the two correlations by $c$ and write them as a unit complex direction $z$. On the rational unit circle $S^1\cap\mathbb Q^2$, Laws I and II from the first chapter of *OMEGA MATH* can be verified. Take $[x,y,z]=x\bar y z$ and $\kappa(x,y)=(1+\Re(x\bar y))/2$. Common translation on either side preserves $\kappa$. Equal directions give one and opposite directions give zero. The Gram quadratic form is $((\sum_i t_i)^2+|\sum_i t_i z_i|^2)/2$, a nonnegative rational number for directions in this carrier and rational weights. Arbitrary physical angles use the same real-valued formula on the real unit circle, retaining translation invariance and Gram positive semidefiniteness. Binary classification remains possible with an unknown common angle. If the absolute error in each of the four reported coordinates is strictly below $1/7564$, the two preparations can always be distinguished. At this threshold their error boxes first touch. [Rational comparison kernel, common reference and sharp threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7283095780)

If the physical frame can drift by at most $\delta$ between reference and specimen, the correlation direction can drift by up to $2\delta$. For $0\le\delta<\pi/4$, the absolute error bound on each of the four raw correlations must be strictly smaller than $c(\cos\delta-\sin\delta)/2$ to guarantee discrimination. The two explanations differ in relative phase by at least $\pi-4\delta$, so at least one of the two cross-model pairs, reference or specimen, spans half this angle or more. Equal-length difference vectors along the two coordinate diagonals attain the corresponding chord bound. At a drift allowance of $\pi/4$, the two explanations can rotate through $+\pi/4$ and $-\pi/4$ respectively and agree even on exact readings. [Sharp frame-drift angle and error threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7283613489)

### Error amplification near the identity {#finite-hopf-calibration-near-identity}

`ARGUED` In the same three frames, let $h$ be the maximum squared-entry discrepancy. Write the positive-scalar lifts as $q=(w,v)$ and $p=(t,z)$, and put $r=\max(\|v\|,\|z\|)$. For $0<r\leq1/2$, their distance modulo sign is at most $C h/r^2$. When $h < c r^3$ for a fixed $c>0$, it is at most $C' h/r$. Both constants are uniform over the preparations.

Every rotation diagonal in this range is at least $1/2$, so corresponding diagonal entries differ by at most $h$. In an orthonormal frame a squared spinor component is one quarter of one plus its matching rotation diagonal minus the other two diagonals. For each frame axis $a$ it follows that $|(a\cdot(v-z))(a\cdot(v+z))|\leq 3h/4$. Every triple chosen from the six axes of frames zero and one has absolute determinant at least $2/15$. The mixed triples use one of the inter-frame dot products above. By the cofactor bound, at most two of the six absolute projections of a unit direction can be less than $2/45$. After normalizing the nonzero vectors $v-z$ and $v+z$, at least two of the six axes give projections of absolute value at least $2/45$ for both directions. Since the larger of those two vector norms is at least $r$, the smaller is at most $Kh/r$, where $K=6075/16$. A zero vector already satisfies this bound.

Suppose the smaller vector is $v+z$ and take $\|v\|=r$. In each frame take the axis with smallest absolute $v$ projection. The three chosen axes have determinant magnitude at least $4/171$, so the cofactor bound gives a frame where all three projections of $v$ have magnitude at least $\rho r$, with $\rho=4/513$. If $\|v+z\|\geq\rho r/2$, the bound just proved gives $h\geq(\rho/(2K))r^3$. Otherwise each component of $z$ has opposite sign from its counterpart in $v$. In that frame the oriented entry-square difference $R_{21}^2-R_{12}^2=16w v_1v_2v_3$ then has opposite signs for the two lifts. Since $w\geq\sqrt3/2$, this gives $h\geq4\sqrt3\rho^3r^3$. Thus below the smaller cubic threshold the close pair is $v,z$ in their actual orientation. Passing from imaginary coordinates to positive lifts costs at most a factor $2/\sqrt3$, by differentiating $\sqrt{1-\|v\|^2}$. If the opposite orientation occurs, the lift distance is at most $4r/\sqrt3$, giving the uniform $h/r^2$ estimate.

The weight $r^{-2}$ is sharp as $r$ tends to zero. Opposite vectors $z=-v$ have lift distance $2r$ and squared-entry gap of order $r^3$, with a lower bound from the selected frame and an upper bound from the cubic entry formula. If one endpoint is held at the identity, the gap instead satisfies $2r^2\leq h\leq4r^2$. For the lower bound choose a diagonal axis having $|a\cdot v|^2\leq r^2/3$ and use the factor $1+R_{ii}\geq3/2$. For the upper bound, the diagonal deficits satisfy $1-R_{ii}^2\leq4r^2$ and each off-diagonal square is at most its row's diagonal deficit. Thus the sharp fixed-identity inverse exponent is $1/2$.

## Fixed Analyzers with Error Bounds at Every Word Length {#finite-hopf-rounded-stable-axis}

`ARGUED` Take the two free rounded loops at $m=2$. Their rotation matrices lie in a totally real degree-eight field and have common algebraic-integer denominator $D=5^4\cdot2251879892501^8$. For distinct $n$-letter positive words, write $W,V$ for their rotations and set $Q_\pm=\operatorname{Sym}(W\pm V)$. Freeness rules out equal and inverse rotations, so $Q_-\ne0$. Multiplication by $2D^n$ makes the entries of $Q_-$ algebraic integers, and each entry before scaling has conjugates of magnitude at most $2$. Taking the field norm of a nonzero entry gives $\|Q_-\|_{\mathrm{op}}\ge 2^{-15}D^{-8n}$.

Rodrigues' formula gives $Q_+=cI+H$, where $c=\cos\theta_W+\cos\theta_V$ and $H$ is positive semidefinite with rank at most $2$ and trace $2-c$. Thus $c$ is an eigenvalue and the largest eigenvalue is at least $1+c/2$, giving $\|Q_+\|_{\mathrm{op}}\ge\max(|c|,1+c/2)\ge2/3$. Rotations about two orthogonal axes with both angle cosines equal to $-1/3$ attain this bound in $SO(3)$.

For any nonzero real symmetric matrix $Q$, a uniform axis $a$ on $S^2$ satisfies $\Pr(|a^{\mathsf T}Qa|\le\epsilon\|Q\|_{\mathrm{op}})\le C\sqrt{\epsilon}$, where $C=4\sqrt{6/\pi}$. Write $a$ as the normalized direction of a standard three-dimensional Gaussian $G$. Its radius and direction are independent, and $\Pr(\|G\|^2\le6)\ge1/2$. The intersection of the small quadratic form event with this radius event implies $|G^{\mathsf T}QG|\le6\epsilon\|Q\|_{\mathrm{op}}$. In an eigenbasis, fix the other two coordinates. The square of the Gaussian coordinate for an eigenvalue of largest magnitude must lie in an interval of length at most $12\epsilon$. The allowed coordinate values have total length at most $2\sqrt{12\epsilon}$. Bound their probability by the maximum standard Gaussian density times this length and divide by the probability of the radius event.

At depth $n$ there are at most $4^n$ quadratic forms. Put $c_0=1/(4C)$ and $\epsilon_n=c_0^2 2^{-4n}n^{-4}$. The total probability of the excluded events is at most $C c_0\sum_{n\ge1}n^{-2}<1/2$. Fix any axis outside those events, and write $M(W)=a^{\mathsf T}Wa$. At every positive depth the gaps satisfy

$$
\begin{aligned}
|M(W)-M(V)| &> 2^{-15}c_0^2D^{-8n}2^{-4n}n^{-4},\\
|M(W)^2-M(V)^2| &> \frac{2}{3}\,2^{-15}c_0^4D^{-8n}2^{-8n}n^{-8}.
\end{aligned}
$$

The second gap is the product of the readouts of $Q_-$ and $Q_+$. Both gaps strictly exceed their displayed bounds, so nearest-reading decoding identifies the word uniquely with absolute error up to and including half the corresponding right-hand side.

## Identifying a gate action from four scalar readings {#finite-hopf-four-scalar-gate}

**How many continued scalar readings distinguish a gate action?** On fresh copies of the same input, apply an unknown bilateral action $g(q)=Aq\bar B$, then a known continuation, and read the fixed memory fraction $\kappa_i=(1+i\cdot R_q i)/2$. The continuation selects a left and right axis pair $(x,y)$. Its imbalance $2\kappa_i-1$ is $(R_A^{-1}x)\cdot R_q(R_B^{-1}y)$. Equality of these functions on all unit spinors identifies the two pulled-back axes up to a simultaneous sign. Their quadratic form is a bilateral involution, whose factors are determined up to a common central sign.

Draw one edge per selected pair between the left and right coordinate axes. If two actions agree at each setting, their relative rotations act by a sign on the tested axes, with equal signs at the endpoints of each edge. The current reading tests $(i,i)$. All native one-step continuations offer four further unoriented pairs in $\{j,k\}\times\{j,k\}$. The graph has two components. The signs at the $i$ vertices must be positive by determinant, while the other component can flip together. The remaining ambiguity is a half-turn about $i$ on both sides. Among $144$ projective actions the counts of scalar response classes are $18$ at depth zero and $72$ through depth one.

Four settings distinguish all $144$ actions. Use $(i,i),(j,j),(j,k),(i,j)$. With $a=u_{---}$, $b=u_{-+-}$ and $c=u_{--+}$, these come from the empty word, $(a,a)$, $(a,b)$, and $(a,c)$ followed by $(b,c)$. The last word connects the two components. The three observed right axes force the common sign positive by determinant. Two left axes already determine the left rotation. Three settings leave an ambiguity. If one side sees only one axis, it can turn about it. With two axes on each side, flip both on each side. With two axes on one side and three on the other, flip the degree-two vertex, its two neighbors and the unobserved axis. With three axes on both sides, the three edges form a matching and two edges can flip. These are Hurwitz half-turns. This proves the depth-two and four-setting bounds for the labeled probe functions.

Exact integer replay on the calibrated spinor $q_*=(1,6,11,13)/\sqrt{327}$ gives $144$ different four-reading tuples. The least maximum-coordinate difference of the imbalance tuples is $26/327$. Thus per-reading imbalance errors below $13/327$ permit unique decoding, or below $13/654$ for the memory fractions themselves. This is a finite certificate. For integer execution, start with $(2,12,22,26)\in D_4$ for each trial. It represents the same unit direction, and native prefixes preserve the lattice. The experiment identifies an unknown projective gate action using known continuations of one known input.

If we change the calibration, how close can the four-reading records of two different actions come? Prepare four copies of the same unit spinor $q$, set $M=R_q$, and number the axes $i,j,k$ by $0,1,2$. Two distinct actions whose one-step readings agree for every unit input differ by a half-turn about $i$ on both sides. A two-step continuation can select $i$ on one side and $j$ or $k$ on the other, giving opposite readings. If that entry vanishes, the two candidates still agree at this setting.

`ARGUED` Of the choices of four distinct edges among the nine axis pairs, exactly $81$ distinguish the projective actions as functions of the input. Of the other $45$, $9$ form rectangles and $36$ contain a three-edge matching covering all six axes. Each allows an undetectable choice of axis sign reversals. For any separating design $E$, keep the settings in order and form nine tuples of magnitudes

$$
t_{ab}=\bigl(|M_{r+a,s+b}|\bigr)_{(r,s)\in E},
\qquad a,b\in\{0,1,2\},
$$

with indices added modulo three. Two independent axis signs on each side allow the four reading signs to vary independently. Within one tuple of magnitudes the closest pair flips a smallest entry. Between two tuples, matching corresponding signs attains the closest distance. Thus the least maximum-coordinate distance between imbalance records of distinct actions is

$$
\Delta=\min\left\{2\min_{r,s}|M_{rs}|,\
\min_{(a,b)\ne(c,d)}\|t_{ab}-t_{cd}\|_\infty\right\}.
$$

One calibrated input identifies all $144$ actions exactly when all nine entries are nonzero and the nine ordered tuples of magnitudes are distinct. Individual magnitudes may repeat. In the preceding example the two candidate gaps are $26/327$ and $52/327$. With an error of at most $\epsilon$ in each imbalance, recovery is guaranteed exactly when $2\epsilon<\Delta$. At equality the midpoint between two closest records fits both actions. Applying the calculation to physical arcs requires a calibration relating arc operations, preparations and instrument readings. A preparation using actual zero phases also requires a specified phase encoding and a margin calculation for the resulting preparation.

**Denominator bounds and the precision of a rational rotation reading (hand derivation).** The preceding example used four numbers to identify a gate. Suppose the apparatus reports the entire rotation matrix and we wish to recover one arithmetic bit. Represent a rational rotation in three dimensions by conjugation with a nonzero rational quaternion $q$. Write $N(q)=q\bar q$ and set $b_2(R_q)=v_2(N(q))\bmod 2$. Rescaling $q$ by a nonzero rational multiplies its norm by a square, so the bit depends only on the rotation. Bound the least positive integer $n$ such that $nR_q$ has integer entries by the same integer $D\ge1$ for every candidate. Write $\delta_D$ for the minimum Frobenius distance between matrices of opposite bits.

For a primitive integral representative $q=(c,\mathbf v)$ the matrix denominator is the odd part of $N(q)$. A relative rotation with odd bit therefore has norm $2M$, where $M$ is its denominator. Its squared distance from the identity is $4(2M-c^2)/M$. The relative denominator divides the product of the original denominators and so can be written $mn$ for odd $m,n\le D$. Conversely, choose $c=\lfloor\sqrt{2mn}\rfloor$. The remainder $2mn-c^2$ is one or two modulo four, so the three-square theorem supplies a vector part of that squared norm. After dividing out common factors, Euclidean factorization in the Hurwitz quaternions allocates the odd factors to the two rotations within their individual denominator caps. This attains the corresponding distance and gives the finite formula

$$
\delta_D^2=4\min_{\substack{1\le m,n\le D\\m,n\ {\rm odd}}}\frac{2mn-\lfloor\sqrt{2mn}\rfloor^2}{mn}.
$$

For $D=3,13,29$ the squared distances are $8/9,8/99,4/841$. The numerator is a positive integer, so $\delta_D\ge2/D$, with equality precisely when $2D^2-1$ is a square. Across all integer caps, $D\delta_D\to2$. Fix consecutive convergents $p/q,p^\prime/q^\prime$ to $\sqrt2$. For even $j>0$ the plane vectors $(q,jq+q^\prime)$ and $(p,jp+p^\prime)$ have determinant of absolute value one. The first squared length is odd and the second is twice an odd integer. Their matrix denominators are $M=q^2+(jq+q^\prime)^2$ and $N=(p^2+(jp+p^\prime)^2)/2$, and their squared distance is $4/(MN)$. For each sufficiently large $D$ take the largest even $j$ with $\max(M,N)\le D$. Successive values of this maximum have ratio tending to one, so $\max(M,N)/D\to1$. Since $N/M\to p^2/(2q^2)$, this gives $\limsup D\delta_D\le2\max(p/(\sqrt2 q),\sqrt2 q/p)$. Advancing the convergents gives the claimed limit. If the instrument can report any real matrix, error strictly below $\delta_D/2$ always distinguishes the bit. At half that distance a midpoint between nearest matrices can be a common report. [Factorization, asymptotic construction and exact enumeration](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7286731524)

## Reflection of the visible constant-rate phase {#ou-visible-rh-clock-reflection}

`MODEL` Use one stationary reflected Brownian arclength $H_t$ on $[0,\pi/2]$ for the centered zero–π S arc and the upper semicircle. Brownian increments before reflection have variance equal to elapsed time. Their planar tangent half-angle quadratic clocks have rates $4$ and $1$, from the respective tangent-angle slope magnitudes $4$ and $2$. Independently retain a signed critical-line ordinate $\Gamma$ with the centered full Poisson occurrence law of width $1/2$. Start a uniform circle phase $Z_0$ and evolve it by $Z_t=Z_0\exp(i3\kappa\Gamma t)$, where $\kappa$ is a fixed nonzero gain. Ordinary time reflection pairs the same observable at opposite times and conjugates its first value. [Critical-line input](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

`CERT` At $h=7/(150|\kappa|)$ the reflected form of the real phase reading at $h/2$ is $\tfrac12\mathbb E\cos(7\Gamma/50)<-19/1000$. For a positive ordinate $\gamma_j$, its two signs have combined probability $[\lambda_1(1/4+\gamma_j^2)]^{-1}$ with $\lambda_1<0.023096$. For each of the first 64 tabulated centers $u_j$ use $\epsilon=3\cdot10^{-9}$ and the weight lower bound $w_j=[0.023096(1/4+(u_j+\epsilon)^2)]^{-1}$. At $x_j=7u_j/50$ bound the cosine from above by $\sum_{k=0}^{50}(-1)^k x_j^{2k}/(2k)!+x_j^{101}/101!+7\epsilon/50$. The added terms bound the Taylor remainder and the ordinate error. Multiplying the nonnegative deficit lower bounds by $w_j$ and summing gives a rational number greater than $519/500$. Every omitted zero pair adds a nonnegative deficit. The same partial sum of deficits has delay Lipschitz bound $\sum_j w_j(u_j+\epsilon)<37$, so the full cosine mean stays below $-39/2000$ within $1/2000$ of phase delay $7/50$. [First positive ordinate table](https://www-users.cse.umn.edu/~odlyzko/zeta_tables/zeros1) · [Poisson normalization and ordinate error](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md)

`ARGUED` The entire same-time algebra of $H$ and the static mark is reflection positive in this product model. Inserting any square-integrable $f(H,Z,\Gamma)$ in an ordinary reflected Hankel test at all positive times is possible precisely when $f$ is independent of $Z$ up to null sets. Expand $f$ in the Neumann modes of $H$ and circle characters of $Z$, with coefficients $f_{j,n}(\gamma)$. The autocorrelation at time difference $u$ is

$$
C_f(u)=\sum_{j\ge0} e^{-2j^2u} A_j(u),\qquad A_j(u)=\sum_{n,\gamma}\Pr(\Gamma=\gamma)|f_{j,n}(\gamma)|^2e^{i3\kappa n\gamma u}.
$$

The coefficients are summable by Parseval. If $C_f(s+t)$ has nonnegative matrices on all positive time sets, the representation theorem for exponentially convex functions gives a positive mixture of real exponentials. Boundedness of the autocorrelation excludes positive growth exponents, so $C_f$ is a Laplace transform of a finite positive measure. It has a limit at large $u$. All $j>0$ terms vanish there, giving a limit for $A_0(u)$. Averaging $A_0(u)$ against each nonzero conjugate character on long intervals shows that every weight at a nonzero frequency is zero. These weights are sums of nonnegative squares, and $\gamma\ne0$, so the $n\ne0$ coefficients at $j=0$ vanish.

Subtract the resulting atom of the Laplace measure at energy zero. At each next energy $2j^2$, the remaining transform is $O(e^{-2j^2u})$, excluding measure below that energy. After scaling by $e^{2j^2u}$ it tends to its mass at $2j^2$. This forces $A_j$ to have a limit, eliminating its nonzero frequencies by the same averaging. Induction proves that $f$ is independent of the visible phase. Conversely the remaining reflected Brownian position and static mark form a stationary reversible Markov process. Conditional expectation at the reflection time expresses all positive-time pairings of its observable algebra as squared norms. The canonical planar relative tangent phase is a position observable in this algebra, and a shared marked phase can also cancel before the signed route comparison is recorded.

An interval probe can remove the initial phase and retain the drifting increment. For $s>0$, $t=s+h/2$, the probe $\Im(Z_t\bar Z_s)$ equals $\sin(3\kappa\Gamma h/2)$. Ordinary reflection of the times reverses the increment while keeping the static mark. Its pairing is $-\mathbb E\sin^2(3\kappa\Gamma h/2)<-519/1000$ at the certified delay. The positive geometric algebra includes the probes computed from $H$ and the static mark using their own time reflection law.

For a coarsened static label $M=m(\Gamma)$ and a finite interval label $Y$ computed from $M$ and relative phases alone, let $Y_+,Y_-$ denote its evaluations on forward and reversed phases. Conditional on $M=m$, use the matrix $J_m(i,j)=\Pr(Y_-=i,Y_+=j\mid M=m)$. The cylinder algebra of $H,M,Y$ is reflection positive exactly when each positive-mass $m$ has $J_m$ positive semidefinite. The two geometric halves have independent identical laws conditional on $H_0,M$. Their two conditional mean vectors, indexed by the phase label, give the pairing $v^*J_m v$ averaged over $H_0,M$. Label indicators on each $m$ test every constant vector $v$. For sign-even $M$ and a binary label, let $p=\Pr(Y_+=1\mid m)$ and $q=\Pr(Y_-\ne Y_+\mid m)$. The centered law makes $J_m$ symmetric, its off-diagonal entries are $q/2$, and its determinant is $p(1-p)-q/2$. The positivity criterion is $q\le 2p(1-p)$.

Two such labels can have positive marginal forms and a negative joint form under the actual zero law. Keep $M$ constant, choose one conjugate pair of mass $p_0\in(0,1)$ and a different pair of small mass $w>0$. On the first pair set both labels to 1. On the small pair set their vector to $(0,1)$ on its positive sign and $(1,0)$ on its negative sign. All other labels are $(0,0)$. Each assignment can use its own elapsed interval with phase injective on signed ordinates. The excluded durations form a countable set. Each marginal has $p=p_0+w/2$ and $q=w$, giving positivity for sufficiently small $w$. The joint matrix has zero diagonal and off-diagonal $w/2$ on the two states $(0,1),(1,0)$. Their contrast has reflection pairing $-w$.

## Which signs are missing from a catalogue of rays? {#hopf-ray-ou-ray-gram-cycle-signs}

For two labeled mirror catalogues in distinct oriented classes, the [one- and two-operation criterion](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-ternary-depth-classification) gives the minimum operation count for a nonzero separation. The [finite congruence obstruction](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-ou-ray-congruence-obstruction) addresses whether the separation can reach one.

`ARGUED` With only projective overlaps $P_{ab}=G_{ab}^2$, the signed Gram matrix used above needs additional information. Join labels whose overlap is nonzero. Changing a spinor representative's sign switches all adjacent edge signs, while the product around any cycle stays fixed. Choose a spanning forest and choose representatives along its trees to make all tree inner products positive. Each remaining edge sign then equals the sign of its fundamental cycle with the tree. Thus the pairwise magnitudes and these cycle signs determine the catalogue up to an overall orthogonal map and individual representative signs. For an actual catalogue of rank at most four this supplies a sufficient set of additional readings. [Chien & Waldron](https://arxiv.org/abs/1312.5393)

Pairwise projective data can genuinely miss a sign. Take three spinors with all three pairwise inner product magnitudes equal to $1/4$. The positive and negative cycle choices give Gram determinants $1-3/16+2/64$ and $1-3/16-2/64$. Both Gram matrices are positive definite and realizable in a real three-dimensional subspace, with identical projective overlaps.

If the recovered catalogue spans real four-space, one can also decide whether an orientation-preserving map identifies it with its mirror. An orthogonal map fixing each labeled ray must multiply each representative by a sign. Preservation of inner products makes that sign constant on each connected component of the nonzero-overlap graph. The component spans are mutually orthogonal. Negating a component of rank $r$ multiplies the ambient orientation by $(-1)^{r}$. Thus a component of odd rank lets an orientation-preserving map identify the mirror. If all ranks are even, one orthogonal equivalence class splits into two oriented classes. Below full rank, reflection in a direction perpendicular to the total span adjusts the orientation.

`ARGUED` On four linearly independent inputs, permuting the labeled operands sometimes suffices to detect orientation. Put $x=G_{12}G_{34},y=G_{13}G_{24},z=G_{14}G_{23}$. Under permutations the scalar $S$ in the preceding formula can take the values $x+y-z,x+z-y,y+z-x$. These three vanish together exactly when $x=y=z=0$. Thus two specified mirror catalogues admit a distinguishing test with one ternary operation and projective comparison to a catalogue ray exactly when four linearly independent inputs can be partitioned into two pairs, each with nonzero inner product. A repeated label gives $D=0$ and cannot witness the distinction in this test.

Take five native rays from §38.18, represented by $1,i,j,k,H$, where $H=(1+i+j+k)/2$. The nonzero-overlap graph joins the center $H$ to four mutually orthogonal rays. It is connected and the span has dimension four, so quaternion conjugation gives a labeled mirror in a different oriented class. No four labels can supply the two nonorthogonal pairs. Every one-operation test against a catalogue ray therefore agrees on the mirrors.

With two ternary operations form $U=[H,1,i]$ and then $V=[U,H,1]=Hi\bar H$. Compare the result projectively with $j$. Conjugation by $H$ cycles $i,j,k$, giving $V=j$ and reading one on the original catalogue. On the mirror, the same labeled program gives $\bar H(-i)H=-k$ and reads zero against the mirrored $-j$. Independent sign changes of the inputs preserve the ray at every step. Thus for this catalogue exactly two ternary operations suffice in a model that starts with catalogue preparations, uses the given heap operation, and compares the synthesized output with an original ray.

`ARGUED` Replace the central ray by any unit spinor $h=w+xi+yj+zk$, retaining the labeled rays $1,i,j,k$. The pairwise projective readings now give $w^2,x^2,y^2,z^2$. If all four are nonzero, any realization of the same data can only choose coordinate signs once the four coordinate rays are fixed. The product of the four sign changes determines the orientation of that transformation and is invariant under an overall sign change of $h$. The two oriented classes thus differ by the sign of $wxyz$. If a coordinate vanishes, its axis can be reflected while fixing the entire catalogue, placing the mirror in the same oriented class.

The same two-operation conjugation $hi\bar h$ compared projectively to $j$ gives the following readings on the original catalogue and its conjugate mirror,

$$
P_+=4(xy+wz)^2,\quad P_-=4(xy-wz)^2,\quad
P_+-P_-=16wxyz .
$$

since the $j$ component of $hi\bar h$ is $2(xy+wz)$, while for the inverse rotation it is $2(xy-wz)$. The known squared coordinates give the average prediction $4(x^2y^2+w^2z^2)$. The sign of a terminal reading's displacement from this average therefore determines the orientation. With all four coordinates nonzero, two ternary operations are necessary and sufficient. When any coordinate vanishes this catalogue has no distinct mirror class to resolve. By the arithmetic–geometric mean inequality, the full gap $|16wxyz|=1$ is attained exactly when all four coordinate magnitudes are $1/2$.

Using the orthogonal-rectangle input $h=q_\pm$ as the central ray gives gap magnitude $\sin^2a\sin^2b$, with leading term $a^2b^2$ for two short edges. With the other calibrations exact, absolute error strictly below $8|wxyz|$ suffices to separate the two specified mirrors using this single reading. At that value the midpoint becomes consistent with both.

`ARGUED` The star catalogue's labels are part of the observation. Let the four orthogonal leaf rays be $e_i$ and the nonzero hub coordinates be $h_i$. Their weights $h_i^2$ are available from projective overlap. Given a pair of mirror preparations, erasing some leaf labels permits exchanges only when the weights and all retained labels agree. An orthogonal map $T$ preserving the resulting catalogue and the hub ray is a signed permutation satisfying

$$
Te_i=\epsilon_i e_{\sigma(i)},\qquad
\epsilon_i=\delta\,h_{\sigma(i)}/h_i,\qquad
\det T=\operatorname{sgn}(\sigma).
$$

Here $Th=\delta h$ with $\delta=\pm1$. The product of the $\epsilon_i$ is one because the four coordinate ratios have product one. Conversely the formula realizes every allowed permutation by a choice of signs. The mirror catalogues therefore remain in distinct oriented classes precisely when every interchangeable equal-weight class is a singleton. For a three-leaf star, use the orthogonal complement as a fixed fourth coordinate line and the same argument applies.

For a class of $m$ previously indistinguishable equal-weight leaves, giving individual names to $m-1$ of them is both necessary and sufficient. Two unnamed equal-weight leaves still admit a transposition, which reverses orientation. At $H=(1+i+j+k)/2$ all four leaf weights equal $1/4$. At least three leaves must be identifiable to retain the mirror distinction tested by the two ternary operations. If all four weights are different, they already identify the leaves.

`MODEL` The two ternary operations above use the actually prepared hub as an operand. With externally oriented gate addresses from §38.18 one can specify a different experiment explicitly. Fix a laboratory frame and take the candidate inputs to be $h=w+xi+yj+zk$ and $\bar h$. Apply the same gate $p\mapsto Lp\bar R$ to both and compare with the laboratory scalar ray. Its projective reading is $\langle v,p\rangle^2$ with $v=\bar L R$. A coordinate ray $v$ gives identical readings. For $v=(1,\epsilon_x,\epsilon_y,\epsilon_z)/2$ the difference is $w(\epsilon_x x+\epsilon_y y+\epsilon_z z)$.

`CERT` Among the $64$ gates each of the eight half-integral rays appears as a reference $4$ times, and each of the four coordinate rays $8$ times. Thus the largest absolute gap for this calibrated scalar readout is $|w|(|x|+|y|+|z|)$. For the hub $H$ above, address $30$ implements $p\mapsto HpH$. The original candidate gives $H^3=-1$ and the mirror candidate gives $H\bar H H=H$. The projective readings are one and $1/4$, separated by $3/4$. This single-address experiment uses the same external rotors and scalar reference on both preparations. The intrinsic experiment assembles $hi\bar h$ from the actual input.

`ARGUED` The classification by a single sufficient operation is sensitive to exact orthogonality, and its precision requirement can be tracked continuously. Keep $1,i,k,H$ fixed in the five-ray example and replace the comparison leaf $j$ by $j_\theta=j\cos\theta+i\sin\theta$, with $0<\theta<\pi/4$. The only new edge between leaves is $i,j_\theta$. A matching for a one-operation mirror test must consist of this edge and an edge from $H$ to $1$ or $k$. On these quadruples $|S|=\sin\theta/2$ and $|D|=\cos\theta/2$, since the other two matching products vanish and only the $j$ component contributes to the determinant. The largest projective gap over all one-operation tests is therefore $\sin\theta\cos\theta$.

The two-operation conjugation $Hi\bar H$ compared with $j_\theta$ reads $\cos^2\theta$ on the original catalogue and zero on its conjugate mirror. Suppose each probability reading has absolute error bounded by $\delta$ with arbitrary sign. In the range

$$
\tfrac12\sin\theta\cos\theta\leq\delta<\tfrac12\cos^2\theta
$$

this nested test separates the two specified mirrors, while every one-operation catalogue comparison has overlapping error intervals. As $\theta$ decreases to zero the ratio of the optimum one-operation gap to this two-operation gap is $\tan\theta$. The allowed synthesis depth and the instrument's absolute resolution must therefore be specified together when testing observational equivalence near native orthogonality.

## How much separation can one extra ternary operation give? {#hopf-ray-ou-ray-three-step-optimum}

`MODEL` Take the star catalogue with rational ray representative $h=(1+2i+3j+4k)/\sqrt{30}$ and the four coordinate rays. Each operation may take any three reproducible preparations already available, including repeated selections. Compare the final ray with an original catalogue ray. The two inputs are the catalogue and its quaternion conjugate. Count the total number of ternary operations, allowing a prepared intermediate ray to be reused in subsequent steps.

`CERT` At most two operations give a largest absolute projective gap of $32/75$. At most three raise it to $27008/28125$. One attaining program is

$$
U=[1,h,j],\qquad V=[k,h,U],\qquad W=[V,h,V],
$$

followed by comparison with $h$. Although two operations already distinguish the mirrors, the third raises the gap from about $0.427$ to about $0.960$ in this example.

To check optimality, record each available state as a pair of rays, one output of the same program on each mirror. A nonzero integer quaternion represents a ray, with common coordinate factors and the overall sign removed for exact deduplication. One operation produces $26$ new state pairs beyond the original five. Enumerating pairs of new states that can coexist after two operations gives $1051$ possibilities up to storage order. For each possibility use both states with the original catalogue and scan every triple of operands for the third operation and every terminal comparator. The numbers of distinct reachable output pairs within two and three operations are $200$ and $3364$. This enumeration retains whether two intermediates can be prepared jointly within the program budget.

## Joint closure of the two mirror outputs {#hopf-ray-ou-mirror-joint-reachability}

`ARGUED` Allow reproducible exact inputs and any finite number of ternary operations. The joint closure of the outputs on both mirrors can then be determined. Based at the scalar ray, spinor rays form the rotation group $SO(3)$ with product and inverse realized by $[X,1,Y]$ and $[1,X,1]$. Regard the hub $h=\cos\theta+n\sin\theta$ as a spatial rotation $R$ of angle $2\theta$ about unit axis $n$. Suppose all three coordinates of $n$ are nonzero and $\theta/\pi$ is irrational. The group of output pairs attainable by the same program on the two mirrors has closure equal to the whole of $SO(3)\times SO(3)$.

Indeed, the seeds include pairs of identical coordinate half-turns and the hub pair $(R,R^{-1})$. Integer powers of the latter are dense in a one-parameter subgroup, so the Lie algebra of the closure contains an anti-diagonal direction. Under the usual identification of infinitesimal rotations with vectors one has

$$
(n,-n),\qquad
[(u,-u),(v,-v)]=(u\times v,u\times v)
$$

where the second expression gives diagonal directions from anti-diagonal brackets. Conjugating the first pair simultaneously by the coordinate half-turns negates any two coordinates of $n$. Since its three coordinates are nonzero, these vectors span three-space. This gives the full anti-diagonal subspace, and its brackets give the full diagonal algebra. Together they span the six-dimensional Lie algebra of the product. Connectedness of the product gives the claimed closure by the closed subgroup theorem. [MIT 18.755](https://live.ocw.mit.edu/courses/18-755-lie-groups-and-lie-algebras-ii-spring-2024/mit18_755_s24_lec_full.pdf)

For $h=(1+2i+3j+4k)/\sqrt{30}$ one has $2\cos(2\theta)=-28/15$. If $\theta/\pi$ were rational, this rational algebraic integer would have to be an integer, proving irrationality in this example. For each positive tolerance there is a finite program with outputs close to the scalar ray and to the $i$ ray, respectively. Its projective gap against the scalar reference approaches one. The required operation count and the existence of exact unit contrast require further analysis.

## Exact unit contrast at the native tetrahedral hub {#hopf-ray-ou-ray-native-joint-subgroup}

`ARGUED` The native hub $H=(1+i+j+k)/2$ permits an exact description of every output pair. In the ray group write $K=\{1,i,j,k\}$, identifying overall signs. This is the Klein four-group. The tetrahedral rotation group is $G=K\rtimes\langle H\rangle$, with cyclic quotient $G/K$ of order three. Each seed pair has inverse components in this quotient, so all output pairs lie in

$$
\{(g_1,g_2)\in G^2:\ g_1K=(g_2K)^{-1}\}.
$$

Conversely the seeds contain the diagonal pairs $(v,v)$ for $v\in K$. Conjugation by $(H,H^{-1})$ gives $(\sigma v,\sigma^{-1}v)$, where $\sigma$ cycles the three nonidentity elements. The latter subgroup meets the diagonal only at the identity since $\sigma v=\sigma^{-1}v$ requires $\sigma^2v=v$. Both lie in the abelian group $K\times K$, so they generate all $16$ pairs. Multiplying by the three powers of the hub pair gives all $48$ pairs in the displayed set. Each mirror separately has $12$ reachable outputs. The quotient condition specifies exactly which can be reached together by the same program.

`CERT` Starting at the same input $1$, the §38.18 addresses $(1,6,15,10,42)$ applied individually prepare the rays $1,i,j,k,H$, respectively. Exact quaternion traversal from these labeled rays and their mirrors gives the stated $48$ pairs. In particular every pair in $K\times K$ is exactly reachable and a scalar reference can separate outcomes one and zero.

## Which four-dimensional ray catalogues require the second operation? {#hopf-ray-ou-ray-ternary-depth-classification}

`ARGUED` Fix a finite labeled set of rays and collapse repeated rays to single vertices. Compare this catalogue with its specified mirror by applying ternary operations to available preparations and testing the output against an original ray. If the span is four-dimensional and the mirrors belong to different oriented classes, one operation suffices except for **one hub incident to three or four mutually orthogonal leaves**. This exceptional shape requires exactly two operations. Incidence here means nonzero real inner product.

First suppose the graph is disconnected. Distinct mirror classes require every component to have even rank, so there must be two rank-two components. Choose two distinct adjacent rays from each. The pairs lie in orthogonal subspaces and together form a basis with the required matching, giving a one-operation test. Now consider a connected spanning graph. Take the two-plane spanned by the endpoints of each edge. Two planes with zero intersection again provide a basis with the required matching. Otherwise every two edge planes meet nontrivially.

Choose distinct edge planes. They meet in a line $L$ and span a three-space $E$. Since the edge planes together span four-space, some edge plane lies outside $E$. Its intersections with the two chosen planes must be the same line, since otherwise they would span it inside $E$. Its intersection with $E$ is thus exactly $L$. The same argument puts $L$ in every edge plane outside $E$. Each edge plane inside $E$ must intersect the one outside and therefore also contains $L$.

Group rays other than $L$ by the plane they span with $L$. Rays in different groups must be orthogonal, since an edge between them would span a plane containing $L$ and the groups would coincide. Full rank gives at least two groups, so connectedness requires $L$ itself to be a catalogue ray. If a group contained two distinct rays, they would span its entire plane including $L$. All other groups would then be orthogonal to $L$, contradicting connectedness. Thus every group is a single leaf nonorthogonal to $L$. Full rank requires three or four such leaves. Send any three to $1,i,j$ by an orientation-preserving map. The hub has nonzero components along these three directions. Full rank or its nonzero overlap with a fourth leaf gives a nonzero fourth component. The preceding two-operation conjugation test therefore has a positive separation. An oriented orthogonal change of four-dimensional coordinates acts by left and right unit rotors, preserving the heap and the projective readings.

`CERT` For a finite replay take all $12$ Hurwitz unit rays, four coordinate axes and eight half-integral units modulo overall sign. Among all their spanning subsets, $3410$ admit a one-operation test, $120$ require two operations, and $3$ are properly congruent to their mirrors.

## Spin lifts of the twelve-ray graph {#grid-twelve-ray-spin-lifts}

<a id="grid-twelve-ray-flat-frame-spin-defects"></a>

**When the spatial frame closes on every triangular face, can one choose a spinor on each edge that also closes on every face?** `MODEL` Assign a three-dimensional rotation to each directed edge of the twelve-ray graph, with the inverse on reversal. Suppose the frame returns to its starting orientation around all $48$ genuine triangular faces. The net rotation around a generator of the fundamental group squares to the identity, so it is either the identity or a half-turn. Changing the starting frame can align any two half-turn axes. Lift each edge to a unit quaternion $U_{pq}$, with $U_{qp}=U_{pq}^{-1}$. Its ordered product on each face is $+1$ or $-1$. Both project to the identity spatial rotation.

`ARGUED` In the identity class all face products can be $+1$. In the half-turn class the minimum number of faces with product $-1$ is **three**. With no negative faces the spinor transports too would represent the fundamental group. The image of its generator would square to $+1$. The only such unit quaternions are $\pm1$, both projecting to the identity rotation. A half-turn actually lifts to one of two opposite unit imaginary quaternions, each squaring to $-1$ when the same loop is repeated using the same edge lifts. The doubled loop is contractible in the face complex. With negative faces its ordered spin product still depends on the path. Now restrict to an octahedral cell boundary. This sphere is simply connected, so vertex frame changes can make its projected edge transports the identity. Lifting those changes makes the edge spinors central signs while preserving the face signs. Multiplying the eight faces then cancels every edge with its inverse. Each octahedron therefore meets an even number of negative faces. These faces form an even-degree subgraph of the simple dual graph, containing a cycle if nonempty. Every cycle of a simple graph has at least three edges.

To attain the bound, use the three-face winding above. Take real edge angles $a_e$ with face sum $2\pi$ on $003,112,221$ and zero elsewhere, and with sum $\pi$ on $000$. Choose a unit imaginary quaternion $I$ and set $U_e=\exp(Ia_e/2)$. Precisely those three faces give $-1$, and the spatial holonomy of $000$ is a half-turn. Every flat frame table in this class is related to this example by vertex frame changes. Fix the frames along a spanning tree and align the half-turn axes at the root. Lifting those changes preserves the central face products, so the minimum applies to each such frame table.

<a id="grid-twelve-ray-defect-gate-word-cost"></a>

**Which hexagram addresses produce a negative spinor on the three faces?** Fix the axis $I=i$ in the [three-face construction](#grid-twelve-ray-flat-frame-spin-defects). The primes $2,3,5$ specify the left trigram signs, and $7,11,13$ the right signs, with a positive sign when the corresponding prime divides the address. Each instruction acts by $q\mapsto Lq\bar R$. Executing the addresses in the displayed order gives these actions for every input $q$. The empty word costs zero instructions.

| Action | Addresses in execution order | Composed $(L,R)$ | Minimum |
| --- | --- | --- | ---: |
| $q\mapsto q$ | empty | $(1,1)$ | 0 |
| $q\mapsto iq$ | $2,10010$ | $(i,1)$ | 2 |
| $q\mapsto-iq$ | $1,3003$ | $(-i,1)$ | 2 |
| $q\mapsto-q$ | $1,6,10$ | $(1,-1)$ | 3 |

`ARGUED` Every single gate has a right trigram of scalar part $1/2$, so none acts by pure left multiplication on every input. The smallest scalar part of a product of two trigrams is $-1/2$. Both factor pairs $(1,-1),(-1,1)$ for the antipodal action require a factor $-1$, proving the three-step lower bound. To implement $\operatorname{Ad}(i)=\operatorname{Ad}(-i)$ directly on labelled spatial vectors, the word $1,33$ gives the pair $(-i,-i)$. A single bilateral gate implementing this half-turn on the three imaginary basis vectors would also have to fix $1$, since it preserves four-dimensional orientation and the half-turn preserves spatial orientation. This gives $L=R$, and conjugation by a single trigram has order three. The half-turn thus requires two steps. Both $\operatorname{Ad}(\pm1)$ take the empty word.

`CERT` A reproducible edge table uses row and column indices from $0$ through $3$. The three matrices record exponents $e$ on the forward edges $A_iB_j,B_jC_k,A_iC_k$, respectively. The lift is $i^e$ and the reverse edge takes its inverse.
$$
E_{AB}=\begin{pmatrix}0&0&0&0\\0&2&1&1\\0&1&2&1\\0&1&1&0\end{pmatrix},\quad
E_{BC}=\begin{pmatrix}1&0&0&2\\0&-1&0&0\\0&0&-1&0\\0&0&0&1\end{pmatrix},\quad
E_{AC}=\begin{pmatrix}0&0&0&0\\1&1&0&2\\1&0&1&2\\1&0&0&1\end{pmatrix}.
$$
Around $A,B,C,A$, add the first two edge exponents and subtract the third. Among the $48$ genuine faces, $003,112,221$ give $2$ and the others give $0$. The additional loop $000$ gives $1$, so its spatial transport is a half-turn. On a negative face the final spinor $-q$ has signed inner product $-1$ with the input $q$. The other faces give $+1$. A spatial frame returns to its starting orientation on all of them.

Executing every edge separately once requires $27$ identities, $14$ left multiplications by $i$, two by $-i$ and five antipodal actions. The total is $47$ instructions for the signed table or $32$ for spatial conjugations. The minimum signed total remains $47$ under central sign changes at the vertices. Fix $\sigma_{A_0}=0$, enumerate the other eleven binary labels and replace every exponent by $e_{pq}+2(\sigma_p-\sigma_q)\bmod 4$. Sixteen edges always have odd exponent. Among the $2048$ labellings, the least number of edges with exponent $2$ is five, attained by five labellings. The edge table also gives a direct lower bound. The three negative triangles and the two six-edge loops $A_0B_1C_3A_1B_0C_1A_0$ and $A_0B_2C_3A_2B_0C_2A_0$ share no edges. Each uses only central edges and has product $-1$, so each must retain a negative central edge. These totals count independent prescribed inputs and outputs on each edge. If only the final action of a negative face is required, the three-step word in the table suffices.

<a id="grid-twelve-ray-central-lift-twist"></a>

**Which lifts remain possible with the same spatial edge table and the same three negative faces?** Fix each spatial rotation and each signed face product from the [native gate table](#grid-twelve-ray-defect-gate-word-cost). Any two admissible lifts differ on each edge by a central sign. These relative signs multiply to $+1$ on every face, so their products around loops define a homomorphism from $\pi_1(\mathbb{RP}^3)$ to $\{\pm1\}$. Fix the sign at $A_0$. Changing signs at the other eleven vertices gives distinct tables. The relative sign around a generating loop can be $+1$ or $-1$, and any two tables in the same class can be matched by propagating vertex signs along a spanning tree. There are exactly two classes of $2^{11}$ tables each.

`ARGUED` Write the edge lift as $U_e=i^{e}$. Inverting every edge exchanges the two classes. Indeed $U_e^{-1}=(-1)^e U_e$, every face has an even exponent sum, and the sum around loop $000$ is odd. Corresponding edges have the same minimum instruction count. Inversion fixes $\pm1$ and exchanges $i$ with $-i$, each costing two instructions. This pairs all $4096$ tables with costs preserved on every edge. In the preceding enumeration of vertex signs, if $n_2$ edges have exponent $2\bmod4$, the table costs $32+3n_2$ instructions. Five tables in each class attain the minimum of $47$, and one per class attains the maximum of $104$.

One traversal of the oriented loop $A_0B_0C_0A_0$ distinguishes the classes. Calibrate the signed $i$ axis at the root and prepare any unit spinor $q$. The two outputs are $iq$ and $-iq$. Their real inner products with the reference $iq$ are $+1$ and $-1$, giving AXIOM-Ω readings $1$ and $0$. In the two tree-gauge representatives the native words $2,10010$ and $1,3003$ implement the respective transports. Comparison with the input $q$ itself gives zero in both cases. Traversing the loop twice ends at $-q$ in either class. The single traversal and signed reference axis supply the distinction.

<a id="grid-twelve-ray-signed-loop-coherent-port"></a>

**How well does one interference measurement identify the lift when the signed reference axis is known within an angular cap?** `MODEL` Give the [two lifts of the generating loop](#grid-twelve-ray-central-lift-twist) equal prior probabilities and write $\sigma=\pm1$ for their sign. A balanced splitter takes the same unknown unit input $q$ into both arms. Express the relative calibration error in a common real four-dimensional frame. The signal arm returns $\sigma w$ with $\angle(w,iq)\le\varepsilon$, and the reference arm executes a hexagram word $G$. Phase-lock the arms with calibrated path visibility $v\in[0,1]$. Read a binary output port after recombination and retain the setting used. Its probability is
$$
\Pr(+\mid\sigma,G,q,w)=\tfrac12[1+\sigma v\langle w,Gq\rangle].
$$
At full coherence this is one quarter of the squared norm of the sum of the two amplitudes. Partial coherence scales the interference term by $v$. A projective reading confined to the signal arm gives the same projector for both signs. The physical measurement also requires a coherent splitter, phase lock and recombiner in addition to the native gates.

`ARGUED` Fix the input and the relative calibration error before the reader privately chooses a setting. The reader knows the cap, the setting and the port. Write $c_\varepsilon=\max(0,\cos\varepsilon)$ for $0\le\varepsilon\le\pi$. Express the discrimination bias as $2P_{\rm correct}-1$. With two reference gates, $2,10010$ give $Gq=iq$ and the optimal worst-case bias is $v c_\varepsilon$. For one fixed gate the worst-case bias is zero. Indeed for $G(q)=Lq\bar R$ one has $\langle iq,Gq\rangle=\Re(-iLq\bar R\bar q)$. Varying $q$ makes $q\bar R\bar q$ range over the sphere with real part $1/2$ and imaginary radius $\sqrt3/2$. The overlap therefore ranges over an interval centered at $\pm1/4$ with half-width $3/4$. Even at $w=iq$ some input makes the port independent of the sign.

With a single reference gate and a randomized setting, the optimal bias is exactly $v c_\varepsilon/4$. Draw the addresses $30,30030,15,15015$ with equal probabilities, reversing the port labels for the last two. Adding the bilateral trigram actions with these signs gives the following identity for every $q$.
$$
G_{30}q+G_{30030}q-G_{15}q-G_{15015}q=iq .
$$
The resulting mean signed port contrast is $v\langle w,iq\rangle/4$. For optimality, draw $q$ uniformly on the unit spinor sphere and $w$ uniformly at angle $\min(\varepsilon,\pi/2)$ from $iq$. Then $\mathbb E[w\mid q]=c_\varepsilon\,iq$. Every single native gate satisfies $|\mathbb E_q\langle iq,Gq\rangle|=1/4$ because the imaginary part of $q\bar R\bar q$ averages to zero. A binary decoder depending on the labelled gate multiplies that setting's contrast by a number in $[-1,1]$. The resulting average bounds the worst case from above for every randomized one-gate strategy. With any two-gate word, the same argument uses $|\langle iq,Gq\rangle|\le1$ to give the two-gate upper bound. Once the cap reaches the equator, a fair guess attains zero bias. At $\varepsilon=\pi/3,\ v=4/5$, the worst-case single-shot success probabilities are $7/10$ for two gates, $11/20$ for one randomized gate and $1/2$ for one fixed gate.

<a id="grid-twelve-ray-spin-defect-zero-spectrum"></a>

**After randomizing the edge lift signs, does counting the negative faces distinguish the two frame classes?** `MODEL` Fix a face-flat spatial frame table. Use $b=0,1$ for identity or half-turn frame transport around the generator. Independently choose either spin lift with equal probability on each of the $48$ undirected edges, using its inverse on reversal. Let $W$ count the faces with spin product $-1$ among the $48$ faces. One trial uses the same edge sign in every face that contains it.

`ARGUED` On the dual graph the negative faces form an edge set with even degree at each vertex. Let $M$ be the sixteen faces in the identity for twice the $000$ loop. The parity of the negative faces in $M$ equals $b$, since the spin transport around the generator squares to $(-1)^b$. First gauge the flat frame table to the common-axis representative above and apply the sixteen-face identity to its commuting lifts. Flipping one edge lift preserves the parity since each edge occurs an even number of times in the doubled boundary. Vertex frame changes also preserve central face signs. This condition and eleven independent even-degree conditions at dual vertices give all constraints. Indeed, after fixing a spanning tree the integer face matrix on the remaining edges has $36$ unit factors and one factor of $2$, giving rank $36$ modulo two. All $2^{36}$ defect patterns in a class are equally likely.

Put $F_b(t)=\mathbb E_b e^{itW}$. Take a dual vertex subset $S$ up to complementation, and let $d_S$ be the size of the symmetric difference of $M$ with the edge cut $\partial S$. Averaging sign characters for the twelve parity constraints gives
$$
F_0(t)-F_1(t)=2^{-47}\sum_{S\ {\rm mod}\ S^c}
(1+e^{it})^{48-d_S}(1-e^{it})^{d_S}.
$$
To reproduce the count, keep one dual vertex outside $S$ and vary membership of the other eleven. For each face compare the memberships of its two neighboring cells and take the exclusive-or of that bit with membership in $M$. The values $d_S=16,18,20,22,24,26,28,30$ occur $96,96,288,96,672,288,480,32$ times, respectively. The first fifteen moments of $W$ therefore agree between the classes.

`MODEL` Accumulate one calibrated delay $\tau$ per negative face. Draw independently from an equally weighted pair of actual zero ordinates $\pm\gamma$, $\gamma>0$, retaining one ordinate throughout the accumulation. At gain $g$ the paired reading is $\Re F_b(t)$ with $t=g\gamma\tau$. The difference of the two readings at small delay is $3t^{16}/1024+O(t^{18})$. At $t=\pi/2$ the difference is exactly $1/8192$. This spectral readout uses the total number of negative faces in the table. Recording their positions also permits direct measurement of the intersection parity on the sixteen faces. [Frozen critical-line theorem](ch03-riemann-zeros-fejer-and-landau.md#thm-ou-ch03-imported-rh)

<a id="grid-twelve-ray-noisy-spin-face-readouts"></a>

**Can a single incorrect face sign hide the global frame class?** `MODEL` Continue to randomize the edge lift signs fairly, with equal class priors. Now let each of the $48$ face detectors independently report the wrong sign with probability $0<q<1/2$. On the dual graph each erroneous face toggles degree parity at its two incident cells. A single erroneous face is identified by these two odd vertices, after which the intersection parity on the sixteen faces $M$ can be corrected.

`ARGUED` Let $A_v(k)$ be the joint probability that the erroneous edges have odd vertex set $v$ and intersection parity $k$ with $M$. When all $48$ signs are recorded, the smallest class error probability is
$$
\sum_v \min\{A_v(0),A_v(1)\}.
$$
The true configurations are uniform within each class. The likelihood of a reported configuration thus depends only on its odd vertex set and its sixteen-face parity. For reported parity $j$ and true class $b$, the error parity is $j\mathbin{\oplus}b$. To compute $A$, start with unit mass at $(\varnothing,0)$ and process one face at a time. Retain the state with weight $1-q$. With weight $q$, toggle the two incident vertices and the parity bit if the face lies in $M$.

The error probability at small $q$ is $336q^2+O(q^3)$. Group pairs of distinct erroneous faces by their odd vertices to reproduce the coefficient. There are $48$ boundaries consisting of adjacent vertices. In each case one two-edge path through the third part gives parity opposite to the single edge. There are $18$ same-part pairs, each with eight two-edge paths split four to four between the parities. Among four-vertex boundaries, $216$ have two matchings of opposite parity, and $180$ have two matchings of the same parity. Thus the second-order coefficient is $48+18\cdot4+216$. At $q=1/100$, the optimal error from all faces is about $0.026611$. Reading only the fixed sixteen faces gives parity error $[1-(1-2q)^{16}]/2$, about $0.138101$.

<a id="grid-twelve-ray-spin-count-optimal-gain"></a>

**If the probe sees only the total defect count, which zero-clock gain best resolves the frame class?** `MODEL` Keep the independent fair edge lifts. Prepare the two frame classes with equal prior probabilities and measure the paired-ordinate phase at a balanced output port. Given the count $W$, the port clicks with probability $(1+\cos(tW))/2$, where $t=g\gamma\tau$. The optimal gain settings satisfy $t=\pi/2\bmod\pi$. Even then the one-trial success probability is only $1/2+1/32768$.

`ARGUED` Set $x=\cos t$. Inserting the eight cut counts above gives $F_0-F_1=e^{24it}f(x)$, with
$$
8192 f(x)=(1-x)^8(1+x)^9 P(x),\qquad
P(x)=2x^7-2x^6+6x^5+2x^4+x^3+3x^2-x+1 .
$$
To check the maximum, write $f'=3x(x-1)^7(x+1)^8Q(x)/2048$ with $Q=4x^7-4x^6+10x^5+4x^4-x^3+4x^2-2x+1$. In the degree-seven Bernstein basis on $[-2/3,0]$ and $[0,2/3]$, the minimum coefficients of $P$ are $1,55/63$ and those of $Q$ are $1,91/135$, respectively. Both polynomials are positive on these intervals. Thus $f$ increases up to its maximum at zero and then decreases within this range. For $2/3\le|x|\le1$, $|P|\le18$ gives $8192|f(x)|\le36(5/9)^8<1$. Therefore $|F_0-F_1|$ attains $1/8192$ only at $x=0$, where $e^{24it}=1$ and the real part attains the same value.

The difference in click probabilities is half this real part. The optimal one-trial success with equal priors is one half plus half the absolute difference in click probabilities. Reading the integer $W$ directly and comparing the two count polynomials coefficient by coefficient instead gives optimal success $8590515233/17179869184$, about $0.500034$. Discarding the defect locations leaves only a small statistical difference from a globally distinguishable sign.

<a id="grid-twelve-ray-spin-face-erasure-budget"></a>

**How many face detectors must be chosen in advance to tolerate a missing report?** `MODEL` The task is to identify the global frame class from one static sign table, allowing any valid configuration in the class. Every functioning detector reports its sign correctly. With no fault the minimum is $16$ faces. Allowing one flagged missing report requires $32$. Two flagged missing reports or one unflagged sign reversal require all $48$.

`ARGUED` The sixteen nontrivial three-edge loops of the dual graph partition the faces into disjoint triples. Each triple can support the difference of two allowed tables in opposite classes. To tolerate one erasure each triple must be covered at least twice. Two erasures require all three. With one unflagged error the two projected classes must be separated by distance at least three, again requiring all three faces in every triple. Conversely the full interclass distance is three, enough for either of the latter two faults.

For one erasure there is an explicit layout with $32$ faces. The dual vertices are the rays of the coordinate normals $e_i\pm e_j$. Partition them into the following three blocks, choosing the displayed representatives.
$$
\begin{aligned}
&\{e_0-e_1,e_0-e_2,e_0-e_3,-e_1-e_2,-e_1-e_3,-e_2-e_3\},\\
&\{e_0+e_1,e_0+e_2,e_1-e_3,e_2-e_3\},\qquad
\{e_0+e_3,e_1-e_2\}.
\end{aligned}
$$
Monitor only the edges between blocks. The blocks contain $12,4,0$ internal edges. The chosen representatives have positive dot product across each internal edge, so every loop within a block closes on its signed lift. On a dual cycle $C$ its lift sign is $(-1)^{|M\cap C|}$. To check this directly, first orient each normal by its first nonzero coordinate. The set of negative-dot-product edges then differs from $M$ by the cut of the six vertices $[e_i+e_j]$, which meets each cycle evenly. After one crossing edge goes unreported, at most one unobserved edge joins distinct blocks. No simple cycle can use that edge. The difference of two opposite-class sign tables must therefore appear in the surviving reports.

<a id="grid-twelve-ray-spin-face-tag-redraw"></a>

**What happens if the count clock draws a new zero sign at every negative face?** `MODEL` Fix one randomly lifted table per trial and add the same delay $\tau$ at each negative face. Previously the whole trial shared one zero ordinate. Now redraw independently with equal weights from the same pair $\pm\gamma$ at every negative face, reading phase at the end as before. Write $t=g\gamma\tau$. Given $W$, the complex mean phase is $(\cos t)^W$, with unit phase when the count is zero.

`ARGUED` Let $P_0,P_1$ be the count polynomials for the two classes, with $P_b(1)=2^{36}$. Redrawing gives contrast $[P_0(\cos t)-P_1(\cos t)]/2^{36}$. The dual cut formula now takes the real argument $x=\cos t$, so every term is nonnegative. The smallest symmetric difference has size $16$ and $1-\cos t=t^2/2+O(t^4)$. The first term near zero delay is therefore $3t^{32}/2^{26}$ with remainder $O(t^{34})$. Sharing an ordinate gives first term $3t^{16}/1024$. At the common setting $t=\pi/2$, redrawing retains only $W=0$, giving contrast $2^{-36}$. Sharing the sign gives $2^{-13}$, a factor of $2^{23}$ larger.

Even after retuning the gain, the maximum contrast with redraws is only about $1.67628\times10^{-11}$. To reproduce the maximum, differentiate the cut polynomial for the unnormalized $P_0-P_1$ and divide by $48x^2(x-1)^{15}(x+1)^{17}$. The remaining polynomial has degree thirteen. Its Sturm sequence has $7,7,6,6$ sign variations at the four rational points $-1,0.25373187,0.25373189,1$, respectively. Apart from the known stationary point zero and the endpoints, the unique root in the indicated interval gives the optimum. Both preparations have the same one-face ordinate distribution. The difference comes from whether a trial retains its sampled sign.
