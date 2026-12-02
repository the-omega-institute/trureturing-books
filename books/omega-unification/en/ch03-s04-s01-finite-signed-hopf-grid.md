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

## Recovering a gate action from phase samples {#ou-finite-hopf-phase-sample-identification}

`MODEL` Keep the [four labeled axis-pair settings](ch03-s04-s08-ray-catalogues-and-mirror-contrast.md#mirror-four-projective-continuation-readings), $(i,i),(j,j),(j,k),(i,j)$, fixed across the following phase samples.

`MODEL` **What gate action can three constant-rate phases identify?** Start from a known spinor $q_*$ and use $q(t)=q_*\exp(it/2)$ for preparation about the fixed axis $i$. At each phase repeat these four labelled readings on the same unknown bilateral Hurwitz action. Here $t$ is the rotation angle. For $(A,B)\in A_4\times A_4$, write $M=R_{q_*}$ and read the chosen entries of $AMR_i(t)B^{\mathsf T}$ as signed imbalances $2\kappa-1$.

`ARGUED` Every imbalance has the form $a+b\cos t+c\sin t$ because the right factor rotates the last two columns of $R_{q_*}$ about its first column. Three equally spaced phases $t_k=\phi+2\pi k/3$ recover this function with weights $(1+2\cos(t-t_k))/3$. The weights sum to one, at most one is negative, and each is at least $-1/3$, giving maximum error amplification $5/3$. For known common phase $\phi$, a four-reading imbalance gap $\Delta_*$ at $q_*$ gives a gap of at least $3\Delta_*/5$ across all twelve readings.

`ARGUED` **Why use equal phase intervals?** For three distinct sampling points $t_j$, the weights for interpolating an affine first harmonic are
$$
\ell_j(t)=
\frac{\sin((t-t_k)/2)\sin((t-t_l)/2)}
{\sin((t_j-t_k)/2)\sin((t_j-t_l)/2)},\qquad \{j,k,l\}=\{1,2,3\}.
$$
The product of sines has a constant term and first harmonics, and its values at the three nodes give the required interpolation. With separate bounded errors in the samples, the maximum amplification at $t$ is $\sum_j|\ell_j(t)|$. Take the largest consecutive circular gap $\Delta\ge2\pi/3$. Move its midpoint to zero so the endpoints are $\pm\Delta/2$. At the midpoint the third node has a negative weight of magnitude at least $\tan^2(\Delta/4)\ge1/3$. Its numerator has magnitude $\sin^2(\Delta/4)$, and the denominator is at most $\cos^2(\Delta/4)$. Since the weights sum to one, the maximum amplification is at least $5/3$. Unequal intervals force a strictly larger gap and hence a strictly larger lower bound. Equal spacing uniquely attains the minimum up to a common rotation. The optimum concerns interpolation error across all affine first harmonics.

`ARGUED` **How much does extra phase sampling reduce the worst error?** For $n\ge3$ distinct phases, suppose each sample of $f(t)=a+b\cos t+c\sin t$ has absolute error at most $\epsilon$. The sharp worst-phase prediction error is $\epsilon K$, where $K$ is the largest $\|f\|_\infty$ among first harmonics with all sample magnitudes at most one. At zero observed data, opposite extremizing signals are both feasible. For any observed data, the difference of two feasible signals has sample magnitudes at most $2\epsilon$, so predicting the midpoint of the feasible values at the requested phase attains the bound.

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

`ARGUED` For unknown common phase, let $x=R_{q_*}i$ and suppose its three absolute coordinates are positive and distinct. The four settings cover all three columns. Sample means identify the constant column and hence the right cyclic permutation. The magnitude of any constant reading then identifies the left cyclic permutation. Matching records require equal harmonic coefficients after applying the relative left and right signs, so the phase difference is $0$ or $\pi$ modulo $2\pi$. The four pairs connect the two measured rows to all three columns. Once the common offset difference is absorbed, the relative row and column signs agree on every edge. The three column signs have product $+1$, so all relative signs are positive. A phase shift of $\pi$ has the same effect as replacing the right rotation $B$ by $BR_i(\pi)$, since $R_i(\pi)$ is its own inverse. The readings identify the gate and phase up to this equivalence.

`ARGUED` Put $\mu=\min_r|x_r|$, $\eta=\min_{r\ne s}\bigl||x_r|-|x_s|\bigr|$, and $m=\sqrt{1-\max_r|x_r|^2}$. The imbalance gap between distinct gate classes is at least $\min(\mu,\eta,\sqrt{3/2}\,m)$ even when the two candidates have different offsets. When the constant columns or left cyclic permutations differ, sample means give the first two bounds, respectively. When both agree and the constant signs agree, distinct classes require both a positive and a negative relative sign among the oscillating readings. At least one difference harmonic then has amplitude at least $\sqrt2\,m$, and at least one of its three samples has absolute value at least $\sqrt3/2$ of that amplitude. Indeed, for an offset difference $\Delta$, the squares of $|1-e^{i\Delta}|$ and $|1+e^{i\Delta}|$ sum to $4$. Modulo $\pi$ the three sample phases are equally spaced, so a sample lies within $\pi/6$ of an absolute cosine peak. A mismatched constant sign separates the sample means by at least $2\mu$. This positive gap concerns the finite gate classes. The common phase itself varies continuously. [Relative-sign and sampling bounds](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334263044) [Absolute-value bound for three samples](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7336339728)

`ARGUED` For a unit direction with three nonzero coordinates whose magnitudes are not all equal, oscillation amplitudes distinguish left cycles even when two magnitudes coincide. Write the sorted values of $a_r=\sqrt{1-x_r^2}$ as $a_{(1)}\le a_{(2)}\le a_{(3)}$ and let $\delta=\max(a_{(2)}-a_{(1)},a_{(3)}-a_{(2)})$. If the right cycles agree and the left cycles differ, each measured row has an oscillating setting. Comparing the two rows uses distinct edges of the three-cycle. The three edge differences in absolute value are the two adjacent gaps and their sum, so at least one of the two measured differences is at least $\delta$. The difference harmonic has at least that amplitude, and one of its three samples has absolute value at least $\sqrt3/2$ times its amplitude. The mean and sign tests above still apply. The $144$ gates form $72$ pairs, and the minimum maximum-coordinate distance between records from distinct pairs is at least $D=\min(\mu,\sqrt3\,\delta/2,\sqrt{3/2}\,a_{(1)})>0$. [Pairing proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334086279) [Separation proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334263044) [Correction for the absolute value of the difference harmonic](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7336339728)

`CERT` For the integer quaternion seed $(5,0,-1,2)$, the direction is $x=(2,2,1)/3$ and the sorted squared amplitudes are $(5,5,8)/9$. The smallest term of $D$ is $\sqrt3\,\delta/2$. (`ARGUED`) The quarter-gap criterion gives a sufficient per-reading memory-fraction error strictly below $D/4=\sqrt3(2\sqrt2-\sqrt5)/24$ for this seed and the twelve ideal readings. [Exact seed calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334263044)

`ARGUED` Rational directions with nonzero coordinates can approach a body diagonal arbitrarily closely from outside that diagonal, driving the actual separation in this experiment to zero. Let $d$ be the unit body-diagonal direction in the same octant as $x$, and let $P$ be a nontrivial tetrahedral three-cycle fixing $d$. Away from the diagonal, the gates $(I,I)$ and $(P,I)$ lie in distinct classes because their left cycles differ. After adjustment of the common phase, the gates $(I,I)$ and $(P,I)$ differ in each signed-imbalance reading by at most $\|x-Px\|=\sqrt3\sin\angle(x,d)$. Indeed, after the minimal rotation taking $x$ to $Px$ acts on the whole frame, the two preparations differ only by a rotation about their first column. [Derivation of the upper bound on the actual gap](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334263044)

`MODEL` Extend the same labelled readings to a real preparation frame whose first column is the unit body diagonal $x=d$.

`ARGUED` At $x=d$, the phase absorbs $P$ itself. The means still fix the right cycle. A right multiplication by a power of $(P,I)$ aligns the left cycles, and the constant and harmonic sign tests then leave only the common right half-turn. Each class consists of the six gates obtained by right multiplication by the subgroup generated by $(P,I)$ and $(I,R_i(\pi))$. The resulting $24$ distinct phase curves are compact and disjoint, so the gap between classes at the exact diagonal is positive. [Body-diagonal classification](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334108632)

`CERT` For the representative $x=(1,1,1)/\sqrt3$, the finite check records relative harmonic phases modulo $12$ and gives $24$ classes of six. (`ARGUED`) The stabilizer argument gives the classification at every unit body diagonal. [Exact modulo-$12$ calculation](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334108632)

`CERT` For the calibration seed $q_*=(2,-13,-5,-2)/\sqrt{202}$, conjugating $i$ gives the numerator $(202-2(25+4),2(65-4),2(26+10))=(144,122,72)$. Multiplying the three terms of the general-position bound by $202$ gives $72,22,\sqrt{3(202^2-144^2)/2}$, of which $22$ is the smallest. (`ARGUED`) For this seed at the four settings and three equally spaced phases, the sufficient per-reading memory-fraction error is strictly below $11/404$. [General-position calculation](https://github.com/the-omega-institute/trureturing-books/blob/5872a9ddbe31a1848008b33c0b3e31cf913de44a/books/omega-unification/en/ch03-s04-s01-finite-signed-hopf-grid.md#L269)

`MODEL` For a $D_4$ preparation at scale $N>1$, round the ideal input to the nearest integers. If their sum is odd, change the coordinate with the largest rounding error to its nearest integer of opposite parity. (`ARGUED`) If the largest error is $d\le1/2$, the squared Euclidean error is at most $4d^2+1-2d\le1$. Let $Nq$ be the ideal scaled unit spinor and $p\ne0$ the rounded vector. The sine of the angle between $q$ and $p$ is the distance from $Nq$ to the line through $p$ divided by $N$, hence at most $1/N$. Each memory fraction is the squared projection of the unit spinor onto a fixed plane. The operator norm of the difference of the two unit spinors' rank-one projections is that same sine, and the difference in probabilities of a plane projection is at most that norm.

`ARGUED` **How can we recover the gate class with unknown common phase?** Group the gates for the known direction of preparation and choose one representative per class. Use the $72$ pairs when all coordinates are nonzero and their magnitudes are not all equal. At a real unit body diagonal use the $24$ classes of six. The twelve ideal memory fractions for each representative have the form $a_\ell+b_\ell\cos\phi+c_\ell\sin\phi$. For measured fractions $m_\ell$ and total per-reading error bound $\epsilon$, seek $(x,y)$ on the unit circle satisfying the closed inequalities
$$
m_\ell-\epsilon\le a_\ell+b_\ell x+c_\ell y\le m_\ell+\epsilon.
$$
`ARGUED` Check the constant inequalities, then test $(1,0)$ and all intersections of the remaining boundary lines with the unit circle. There are at most $49$ points per candidate. If the feasible set is nonempty and omits $(1,0)$, it has a boundary point on the circle, where a nonconstant inequality is tight. The enumeration therefore includes tangencies and isolated solutions. For an integer quaternion seed and exact thirds of a phase, the coefficients lie in $\mathbb Q(\sqrt3)$. For a real body diagonal, one may use the reference frame with columns $(1,1,1)/\sqrt3$, $(2,-1,-1)/\sqrt6$, $(0,1,-1)/\sqrt2$, adjusted by row signs and, if required, a flip of its last column to preserve orientation. For that frame the coefficients lie in $\mathbb Q(\sqrt2,\sqrt3)$, since changing the reference frame about its first column only shifts the unknown phase. With rational readings and error bounds each circle intersection can be tested by exact sign comparisons after adjoining its square root to the corresponding field. If a candidate gate generates the record with a common phase in the stated model and the total per-reading error is below a quarter of the signed-imbalance gap at the chosen direction, exactly one class passes. Two passing ideal records would be within $2\epsilon$ per memory fraction and hence within $4\epsilon$ per imbalance.

`MODEL` Retain the first positive zero ordinate $\gamma$ across the readings and prescribe the phase law $t=\phi+\gamma s$. Use delays $s_k=2\pi k/(3\widehat\gamma)$ for $k=0,1,2$, with $\widehat\gamma$ taken as a calibrated positive estimate.

`ARGUED` If $|\gamma-\widehat\gamma|\le d_\gamma$, the phase error is at most $4\pi d_\gamma/(3\widehat\gamma)$, so the fraction changes by at most $2\pi d_\gamma/(3\widehat\gamma)$, using its derivative bound $1/2$.

<a id="ou-hopf-first-ordinate-certificate"></a>

`CERT` At 128-bit precision with FLINT 3.6.0, take the exact decimal rationals $a=14.1347251417346$ and $b=14.1347251417348$. At each $t=a,b$, compute $Z(t)=\operatorname{Re}(e^{i\theta(t)}\zeta(1/2+it))$, with $\theta(t)=\operatorname{Im}\log\Gamma(1/4+it/2)-(t/2)\log\pi$ and analytic log gamma. The signs are negative and positive, respectively. Call `arb.zeta_nzeros()` in Python-FLINT 0.9.0 at heights $a$ and $b$. The respective counts with multiplicity are $0$ and $1$. This encloses the first positive ordinate in $(a,b)$. [FLINT 3.6.0](https://github.com/flintlib/flint/releases/tag/v3.6.0)

~~~python
from flint import acb, arb, ctx, fmpq
ctx.prec = 128

def check_height(numerator):
    t = arb(fmpq(numerator, 10**13))
    theta = acb(arb(1)/4, t/2).lgamma().imag - t * arb.pi().log()/2
    value = (acb(0, theta).exp() * acb(arb(1)/2, t).zeta()).real
    return value, t.zeta_nzeros()

za, na = check_height(141347251417346)
zb, nb = check_height(141347251417348)
assert za < 0 < zb and (na, nb) == (0, 1)
assert 2 * arb.pi() < 3 * arb(fmpq(141347251417347, 10**13))
budget = fmpq(1, 64) + fmpq(1, 128) + fmpq(1, 10**13)
assert budget == fmpq(234375000001, 10**13) < fmpq(11, 404)
~~~

`CERT` Take the midpoint $\widehat\gamma=(a+b)/2$. Then $d_\gamma\le10^{-13}$ and $2\pi/(3\widehat\gamma)<1$. (`MODEL`) Take scale $N=64$ and per-reading instrument error at most $1/128$. (`CERT`) The combined per-reading bound for rounding, timing and instrument error is $234375000001/10^{13}<11/404$. (`ARGUED`) For this integer calibration seed, the three target phases and the twelve modeled readings, that budget satisfies the criterion for unique gate-class identification. [First-ordinate certificate](#ou-hopf-first-ordinate-certificate)

`MODEL` Physical use assumes repeatable preparations, transport and observations. If a finite sample estimates a memory fraction, its sampling error counts toward the total per-reading error.

`ARGUED` One native right trigram always cycles the unoriented coordinate axes. For the directions above with nonzero coordinates whose magnitudes are not all equal, two opposite preparation-side cycles restore the fixed-axis clock equivalence, which holds for exactly half the ordered double gates. A general ternary transport has a latitude of possible outputs under one axis, and a relative-rotation probe can resolve that ambiguity. [Double-gate clock equivalence and Hopf transport](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-hopf-clock-equivalence) [Preparation-side word count](https://github.com/the-omega-institute/trureturing-books/blob/5872a9ddbe31a1848008b33c0b3e31cf913de44a/books/omega-unification/en/appendix-a-native-gate-calibration-and-clocks.md#L855-L857) [Pairing and insertion criterion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7334086279)

`MODEL` Use the two bilateral gates specified in the linked protocol at a shared arithmetic cutoff. Record each round's three-component report in a common oriented frame. (`ARGUED`) If the shorter arc between the preparation phases is strictly less than a half-turn, the two readings recover the weights of the two nonzero residue classes modulo three. When the starting phases of the two rounds are only approximately shared, the allowed preparation angles determine the error gain. [Directed weight readings with two native gates](ch03-s04-s04-prime-frequency-clock-filters.md#ou-two-gate-directed-weight-readout)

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
