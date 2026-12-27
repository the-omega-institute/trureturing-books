# Haar Moments of Bilateral Gates and Denominators for Equal-Weight Preparations

## Full sixth moments from the identity spinor {#ou-native-projective-sixth-moment}

`MODEL` Start each run at the unit spinor $1$ and draw one ordered address $(a,b)$ to produce $q=a\bar b$. The eight native labels are $u_\alpha=(1+\alpha_1 i+\alpha_2 j+\alpha_3 k)/2$, with $\alpha\in\{-1,1\}^3$. The readout is the four-dimensional spinor line $\mathbb R q$, so $q$ and $-q$ give the same result. The gate acts by ternary transport $[a,z,b^{-1}]=az\bar b$. The AXIOM-Ω comparison between unit representatives is $\kappa(s,q)=\langle s,q\rangle^2$. A directed readout in three dimensions has its own input and probe. For example, start at $k$ and take a half turn about $i$ followed by a half turn about $j$. Taking both turns returns $k$, and taking just one gives $-k$. All four choices give the same three-dimensional line. The four-dimensional spinor line retains the entire rotation, while a three-dimensional direction line records the image of one probe. [OMEGA MATH §1.3](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/en/ch01-axiom-omega-and-cic.md#sec-ch01-mother-laws)

`ARGUED` Let $T$ be the twelve Hurwitz lines and let $V$ be the four coordinate lines. Under quaternion multiplication modulo sign, $T$ is the tetrahedral rotation group and $V$ is its Klein four subgroup. The other eight lines have half-integral representatives. Let $M=\mathbb E[q^{\otimes6}]$, and let $M_H$ be the same tensor for normalized Haar measure on $S^3$. Use the tensor norm induced by the Euclidean inner product on four coordinates. **The minimum squared defect for the native addresses is $1/64$, with equality exactly when the twelve endpoint lines each have probability $1/12$.** The bound also applies to every finite native gate word from $1$. The addresses may be correlated across steps or chosen using a shared zero ordinate because all gate factors belong to the Hurwitz unit group.

Write $w_s$ for the mass on line $s$ and use unit representatives in inner products. The coordinate lines form one orthogonal group of four. The half-integral representatives with positive real part form two further orthogonal groups, distinguished by the product of the three imaginary signs. Across groups the absolute inner product is $1/2$. Thus each row of the Gram matrix $K_{st}=\kappa(s,t)^3$ has one $1$, three zeros and eight entries of $1/64$, for a row sum of $9/8$. The Haar sixth moment of a single coordinate is $5/64$. Rotation invariance gives $\langle s^{\otimes6},M_H\rangle=\|M_H\|^2=5/64$, so the squared defect is $w^{\mathsf T}Kw-5/64$. [OMEGA MATH §11.2, the factorial Haar functional](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/en/ch11-pi-free-haar-integration.md#sec-ch11-intrinsic-functional-and-recurrence)

Set $d_s=w_s-1/12$ and let $S_j$ be the sum of the differences in group $j$. Since $\sum_j S_j=0$ and $S_j^2\le4\sum_{s\text{ in group }j}d_s^2$, the row structure gives

$$
\|M-M_H\|^2=\frac1{64}+\sum_s d_s^2-\frac1{64}\sum_{j=1}^3S_j^2
\ \ge\ \frac1{64}+\frac{15}{16}\sum_s d_s^2.
$$

Addresses at even Hamming distance hit $V$, with eight preimages per line. Those at odd distance hit $T\setminus V$, with four per line. The existing reweighting assigns $1/96$ to each even address and $1/48$ to each odd address. Every row and column has four addresses of each parity, so both marginals are uniform at $1/8$ and $p(a,b)=p(b,a)$. With all 64 addresses equally likely, each coordinate line has mass $1/8$ and each remaining line has mass $1/16$. Substitution gives squared defect $13/512$. Concentrating all the mass on any one line gives squared defect $59/64$. Under uniform line weights, $\mathbb E q_i^4=1/8$ and $\mathbb E q_i^2q_j^2=1/24$ for $i\ne j$. Sign symmetry kills every quartic term with an odd exponent. This matches the full fourth tensor and gives mean square $1/3$ for each entry of the conjugation rotation. The joint moments of three sections in §38.18.3 use meridional directions on $S^2$. [The Geometric Intuition of Quantum Computing §38.18.3, reweighting and section moments](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#sec-ch38-18-native-joint-curvature-moments)

The squared fidelities of the same endpoint to the twelve reference lines give the scalar reading

$$
F(q)=\frac1{12}\sum_{t\in T}\kappa(t,q)^3-\frac5{64}.
$$

Summing sixth powers of the projections onto the twenty-four doubled Hurwitz units counts each line twice and multiplies each term by $2^6$. Thus $F$ is the source definition `moment` divided by $1536$, with $5/64$ subtracted. The existing kernel proof gives invariance under finite native words and enters the comparison of the direct and broken routes [@thm-ou-hurwitz-endpoint-coincidence]. The row sum above gives $F=1/64$ on every native endpoint line. Its Haar mean is zero. [Invariant for native gate words](https://github.com/the-omega-institute/trureturing/blob/856829aa1fd7065ff79300b7768a5ad7afc00f4f/D5/S3/Geometry/UnitQuaternions/HurwitzEndpointMoment.lean#L88).

`MODEL` Suppose each squared fidelity in the same calibrated frame has absolute error at most $\eta$. Clip the readings to $[0,1]$ and the error in $F$ is at most $3\eta$. Clipping can only shrink the error, and the cube has derivative at most $3$ on that interval. The two-window formula in C.10 recovers the prime-power masses $\Lambda(8)/\sqrt8$ and $\Lambda(9)/3$ with maximum-norm inverse gain $7/4$. Using these two masses as input to a gate preparation requires a specified and calibrated map to address probabilities. Any such map that produces native words from $1$ obeys the same defect bound. A physical readout error bound, elapsed arc-body times and orthogonal joins each require their own evidence. [Two-window readings and their error bound](ch03-s04-s11-composable-smoothing-windows.md#window-composable-prime-windows)

### Why one additional rational unit label cannot suffice {#ou-native-one-label-sixth-moment}

`ARGUED` Keep the original eight labels and add the same rational unit quaternions on both sides. Apply one bilateral gate with $p(a,b)=p(b,a)$. In the group argument, identify each quaternion line with its conjugation rotation in $SO(3)$. Let $\rho$ be the orthogonal action of rotations on harmonic cubics in three variables and let $v$ be the normalization of $xyz$. A rotation fixing $v$ must permute the three coordinate planes in its zero set and preserve the product of the coordinate signs. Its stabilizer is therefore $T$. The matrix coefficients of $\rho$ are homogeneous sextics in the quaternion coordinates, since the rotation entries are quadratic and the substitutions act on cubics. Haar averaging projects onto the rotation-invariant subspace, which is zero because rotations are transitive on the unit two-sphere and cubics are odd. Matching the full sixth tensor therefore requires $\mathbb E[\rho(q)]v=0$.

Suppose the sole new label is $g$. If $g\in T$, all endpoints still lie in $T$. If $g\notin T$, the intersection $T\cap g^{-1}Tg$ has order at most $3$. Indeed, $T\cong A_4$ is generated by three-cycles, so it has no subgroup of index two. The possible larger orders are $4$ and $12$, both of which force the intersection to contain $V$. Since the three nonidentity elements of order two in $T$ are the three half turns in $V$, $g$ must normalize $V$ and permute their axes. A signed rotation with an even axis permutation belongs to $T$. An odd permutation swaps two axes and fixes the third. If the sign on the fixed axis is positive, the trace is $1$. Then $\operatorname{tr}R=4q_0^2-1$ gives $q_0^2=1/2$. If the sign is negative, the trace is $-1$ and the fixed diagonal entry is $-1$. Here $q_0=0$ and the swapped axes have zero diagonal entries, so $R_{jj}=2q_j^2-1$ gives $q_j^2=1/2$ on either swapped axis. Both cases rule out a rational unit lift.

Old–old addresses and $(g,g)$ fix $v$. For an old label $u$ write $\lambda_u=p(g,u)=p(u,g)$. Set $c=\langle v,\rho(g)v\rangle$, $s=\rho(g)v-cv$ and $r=\rho(g^{-1})v-cv$. Projection onto $v^\perp$ gives

$$
\sum_u\lambda_u\rho(u)r=-\left(\sum_u\lambda_u\right)s.
$$

The norms satisfy $\|r\|=\|s\|>0$. If both vanished, $g$ would send $v$ to $\pm v$ and hence normalize $T$, contradicting the bound on the intersection. If the mixed addresses have positive total weight, equality in the triangle inequality forces $\rho(u)r=-s$ for each positively weighted $u$. Fix one such label $u_0$. Then $u_0^{-1}u$ fixes $r$. Within $T$, fixing $r$ is equivalent to fixing $\rho(g^{-1})v$, so $u_0^{-1}u\in T\cap g^{-1}Tg$. At most three $u$ can have positive weights. The support therefore has at most $12+2\cdot3=18$ lines. With zero total weight on mixed addresses, the support lies on at most twelve lines.

The space of homogeneous cubics in four variables has dimension twenty. Every support line imposes one linear vanishing condition. With fewer than twenty lines, a nonzero cubic $f$ vanishes at all the nodes. Homogeneity implies that $f$ is nonzero on an open subset of the unit sphere, so $\int f^2\,d\mathrm{Haar}>0$. Yet $f^2$ is a sextic and its weighted sum on the support is zero. This proves that at least two labels must be added, even with arbitrary nonnegative real address weights.

### Four labels that reproduce the Haar moments {#ou-native-four-label-sixth-moment}

`ARGUED` Take $g=(4+3i)/5$ and $h=(1+i+j+k)/2$. Add $g,gh,g^{-1},g^{-1}h$ on both sides. In coordinate order $(1,i,j,k)$ these four labels are

$$
\frac{(4,3,0,0)}5,\quad \frac{(1,7,1,7)}{10},\quad
\frac{(4,-3,0,0)}5,\quad \frac{(7,1,7,1)}{10}.
$$

Put $U=T\setminus V$. Since $U^{-1}=U$ and left multiplication by $h$ cycles the three cosets of $V$, one has $U^{-1}\cup hU^{-1}=T$. The new left labels $(g,gh)$ with old right labels cover the lines in $gT$. The pair $(g^{-1},g^{-1}h)$ with old right labels covers $g^{-1}T$. Swapping the addresses inverts the output lines in each set. Use the component masses below. Divide each mass equally among its twelve target lines and divide each line's mass equally among its address preimages within that component. Give every new–new address zero weight. Swapping the addresses pairs each line with its inverse and preserves the number of preimages, so the address law is symmetric.

| Addresses | Target lines | Component mass |
| --- | --- | ---: |
| Old left, old right | $T$ | $527/1152$ |
| $g,gh$ on the left, old right | $gT$ | $625/4608$ |
| $g^{-1},g^{-1}h$ on the left, old right | $g^{-1}T$ | $625/4608$ |
| Addresses of the second row swapped | $(gT)^{-1}$ | $625/4608$ |
| Addresses of the third row swapped | $(g^{-1}T)^{-1}$ | $625/4608$ |

On the harmonic polynomial spaces of spins $1,2,3$, the group averages over $T$ are $0,0,vv^{\mathsf T}$, respectively. Flipping pairs of signs eliminates every linear invariant. Cycling the axes leaves only the sum of squares at degree two, whose harmonic part is zero. The only cubic invariant is $xyz$. Thus only spin three needs cancellation. Conjugation by $g$ turns about $i$ with cosine $7/25$ and sine $24/25$. Averaging the forward and inverse turns cancels the $x(y^2-z^2)$ terms and gives the coefficient $(7/25)^2-(24/25)^2=-527/625$ on $xyz$. Write $P=vv^{\mathsf T}$ and $A=(\rho(g)+\rho(g^{-1}))/2$. The four mixed components contribute $(625/2304)(AP+PA)$ in spin three. Since $Av=-(527/625)v$ and $A$ is self-adjoint, this cancels the old component $(527/1152)P$. On $S^3$, the restrictions of homogeneous sextics are spanned by harmonics of degrees $0,2,4,6$. These are the matrix coefficients of integer spins $0,1,2,3$ on $SU(2)$. All the nonconstant averages vanish and the constant moment is $1$. [OMEGA MATH §10.1, Peter–Weyl decomposition](https://github.com/the-omega-institute/trureturing-books/blob/55c2934605de31d0e542b91c17f199a389f8ba3d/books/omega-math/en/ch10-peter-weyl-rational-spin-shells.md#sec-ch10-flat-fourier-pathology)

To reproduce the example with fractions, enumerate the $144$ ordered pairs of labels, multiply $a\bar b$, and choose the sign making the first nonzero coordinate positive. For each line in a mixed component, count its preimages $n$ and give each the corresponding row mass divided by $12n$. Each mixed component has eight lines with $n=1$ and four with $n=2$. The resulting law gives positive weight to $128$ addresses, including all $64$ original ones, on a combined support of $52$ lines. For each nonnegative integer tuple with $m_0+m_1+m_2+m_3=6$, sum $\sum_{a,b}p(a,b)\prod_{j=0}^3(a\bar b)_j^{m_j}$ and compare with

$$
H_m=\begin{cases}
0 & \text{any odd exponent},\\
\displaystyle\frac{\prod_j m_j!}{4^3\,4!\,\prod_j(m_j/2)!} & \text{all exponents even}.
\end{cases}
$$

All $84$ differences are zero. For the original addresses, summing the squares of these differences with multiplicities $6!/\prod_j m_j!$ recovers the full squared tensor defects above. Matching the sixth moments also matches lower even moments, since a homogeneous polynomial of lower even degree can be raised to degree six using $\|q\|^2=1$.

`ARGUED / CERT` Without the rationality requirement two labels already suffice. Take $g=(1+i)/\sqrt2$ and $h=(1+j)/\sqrt2$. Conjugation by them turns through a right angle about the $i$ and $j$ axes, and together with $T$ they generate the rotation group $O$ of the octahedron. The $100$ addresses of the ten labels end exactly on the $24$ lines of $O$. Give each line mass $1/24$ and divide it equally among the addresses that end on it. The resulting address law is symmetric. The averages over $T$ already vanish in spins $1$ and $2$. In spin $3$, $\rho(g)$ sends $xyz$ to $-xyz$, so the average over $O$, which is $\tfrac12(1+\rho(g))vv^{\mathsf T}$, vanishes as well. All $84$ equations therefore hold. However, $1+i$ has norm $2$, which is not a square, so neither $g$ nor $h$ is a rational unit spinor.

`CERT` On the rational side the general case has only computational evidence so far. The rational unit spinors with common denominator at most $16$ lie on $4316$ lines. For each pair $(g,h)$ of them, form the matrix whose columns are the sextic monomial vectors of all lines that the ten labels can reach, and test by exact integer rank whether the Haar vector $(H_m)$ lies in the span of these columns. It never does: no pair satisfies the $84$ equations, even with signed, non-symmetric real address weights. Conjugation by the rotations of the octahedron preserves the eight original labels, so $g$ only needs to run over $192$ conjugacy representatives, which gives $828672$ pairs. The same test rejects the eight original labels alone and accepts the four labels above. [Verification program](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/two-label-sixth-moment-certificate.py) An independently written program recomputed the part with common denominator at most $10$ by exact rational rank, with the same outcome. Whether two rational labels are always impossible has not been proved. Three rational labels are treated at the end of this paragraph. `ARGUED / CERT` One family is excluded as a whole: if $h=v_1gv_2$ with $v_1,v_2\in\{1,i,j,k\}$ not both $1$, then for every nonzero real quaternion $g$, rational or not, no real address weights satisfy the $84$ equations, signed and asymmetric weights included. The proof gives a sextic form with coefficients depending on $g$ that vanishes at all $100$ addresses while its Haar average is nonzero. [Proof and certificates](https://github.com/the-omega-institute/trureturing-experiments/blob/00a28e1e0540fe20760acbc47da2b102ddbd4ee2/experiments/ch39-omega-research/replay/haar-six-moment-involution-strata.md) `ARGUED / CERT` The twelve further maps $h=eg\bar e\,u$ are decided as well, where $e$ is one of $i\pm j$, $i\pm k$, $j\pm k$ and $u$ is $1$ or the imaginary unit orthogonal to $e$. For a nonzero real quaternion $g$, real address weights satisfying the $84$ equations exist exactly when $g$ lies on one of the eight lines $ec$, with $c$ one of the eight original labels; signed and asymmetric weights are included. The pair $g=(1+i)/\sqrt2$, $h=(1+j)/\sqrt2$ above is one instance. At every rational point of these eight lines $\|g\|^2$ is twice the square of a rational number, so none of them has a rational unit representative. Together the two families cover the $27$ projective involutions among the maps $g\mapsto og\bar o\,v$, where $o$ runs over the $24$ lines of $O$ and $v\in\{1,i,j,k\}$: none of them yields two rational labels. The proof is a written derivation that two readers worked through independently, and programs check its identities and certificates exactly. [Proof](https://github.com/the-omega-institute/trureturing-experiments/blob/0ef3dd147861eda02dd02d4f347cdecba2ad3747/experiments/ch39-omega-research/replay/haar-six-moment-twelve-maps.md) · [Review](https://github.com/the-omega-institute/trureturing-experiments/blob/0ef3dd147861eda02dd02d4f347cdecba2ad3747/experiments/ch39-omega-research/replay/haar-six-moment-twelve-maps-review.md) `ARGUED / CERT` The remaining $69$ of these $96$ maps are decided as well, and one statement covers all $96$. Write $V=\{1,i,j,k\}$. The twelve lines $1\pm i$, $1\pm j$, $1\pm k$, $i\pm j$, $i\pm k$, $j\pm k$ fall into the three sets $(1+i)V$, $(1+j)V$, $(1+k)V$ of four lines each. For a nonzero real quaternion $g$ and $h=og\bar o\,v$, real address weights satisfying the $84$ equations exist exactly when $g$ and $h$ lie in two different sets; signed and asymmetric weights are included. At every rational point of these twelve lines $\|g\|^2$ is twice the square of a rational number, so none of the $96$ maps yields two rational labels; the unordered pairs of lines with a solution number $3\cdot4\cdot4=48$. The proof is a written derivation that two readers worked through independently, and programs check its certificates exactly. [Proof](https://github.com/the-omega-institute/trureturing-experiments/blob/3ab3c5ddad70e82fbe994e608fafc8e3382c28e7/experiments/ch39-omega-research/replay/haar-six-moment-remaining-maps.md) · [Review](https://github.com/the-omega-institute/trureturing-experiments/blob/3ab3c5ddad70e82fbe994e608fafc8e3382c28e7/experiments/ch39-omega-research/replay/haar-six-moment-remaining-maps-review.md) `ARGUED / CERT` Without assuming any relation between $g$ and $h$, several further positions are excluded, signed and asymmetric weights included: $g$ on one of the twelve lines of $T$ with $h$ an arbitrary nonzero real quaternion; and $g$ and $h$ each on one of the sixteen lines $(\mathbb R+\mathbb Rs)w$, where $s=\pm i\pm j\pm k$ and $w\in V$, the two lines being allowed to differ. These lines carry infinitely many rational unit spinors, for example $(1+4i+4j+4k)/7$, so this exclusion does not rest on a denominator bound. When $g$ and $h$ lie in one finite rotation group containing $T$, the pairs with a solution are exactly the $48$ pairs above. The proof is a written derivation that two readers worked through independently, and programs check it exactly. [Proof](https://github.com/the-omega-institute/trureturing-experiments/blob/bee94fd61e3b8922e837bc309d224244a4c9b744/experiments/ch39-omega-research/replay/haar-six-moment-two-label-slices.md) · [Review](https://github.com/the-omega-institute/trureturing-experiments/blob/bee94fd61e3b8922e837bc309d224244a4c9b744/experiments/ch39-omega-research/replay/haar-six-moment-two-label-slices-review.md) `ARGUED` A single added label never suffices, rational or not: setting the weights to zero on every address that involves $h$ turns address weights on nine labels into address weights on the ten labels with $h=ig$, which the first family excludes. Without the rationality requirement the minimum is therefore exactly two added labels. `ARGUED / CERT` Three rational labels can carry real address weights that satisfy the $84$ equations, but every known example has negative values. Write $\tau=(1+i+j+k)/2$, take three rational unit spinors $g_x=a_x+b_xi$ about the $i$ axis with $a_xb_x\ne0$, and let the three labels be $g_x\tau^{e_x}$ with $e_x\in\{0,1,2\}$. Real address weights satisfying the equations exist exactly when the three exponents are pairwise distinct and the angles of the three conjugation rotations are pairwise distinct modulo $\pi$; signed and asymmetric weights are included. The example with the smallest denominators is $(12+5i)/13$, $(1+7i+j+7k)/10$, $(1-7i-7j-k)/10$. In that case the angles fix, for every solution, the total weight on each of six groups of lines, and one of the six totals is always negative ($-28561/207360$ for one group in the example), so this family yields no probability law. Multiplying each label on the right by one of $i,j,k$ and then applying one and the same of the $96$ maps above to all three labels does not change the conclusion. The proof is a written derivation, each part of which at least two readers worked through independently, and programs check the certificates exactly. [Proof](https://github.com/the-omega-institute/trureturing-experiments/blob/bee94fd61e3b8922e837bc309d224244a4c9b744/experiments/ch39-omega-research/replay/haar-six-moment-three-labels.md) · [Review](https://github.com/the-omega-institute/trureturing-experiments/blob/bee94fd61e3b8922e837bc309d224244a4c9b744/experiments/ch39-omega-research/replay/haar-six-moment-three-labels-review.md) `ARGUED / CERT` Probability laws are excluded on a larger set as well. Let each of the three labels have the form $(\cos\theta+\ell\sin\theta)\,t$ with $\ell\in\{i,j,k\}$, $t\in T$ and $\theta$ an arbitrary real number, where $\ell$, $\theta$ and $t$ may differ from label to label. If none of the three lies on one of the twelve lines $1\pm i$, $1\pm j$, $1\pm k$, $i\pm j$, $i\pm k$, $j\pm k$, they carry no probability law, symmetric or not. A rational unit spinor never lies on any of these twelve lines. A further necessary condition does not need the labels to have this form: if three real unit labels carry a probability law, then for at least one of them the matrix of its conjugation rotation in the basis $i,j,k$ has permanent at most $\frac{\sqrt6}2-1$. Both proofs are written derivations that a second reader worked through independently, and two separately written sets of programs check their computations exactly. `CERT` Any three rational labels whose common denominators all have odd part at most $13$, which covers every common denominator up to $14$, carry no probability law either. In this range, real address weights satisfying the equations, signed and asymmetric ones included, occur only for the family about the $i$ axis above and for the labels obtained from it by the right multiplications and the $96$ maps mentioned there (exact rank test, with the same result from two independently written programs). Whether three rational labels in general can carry a probability law is undecided. [Proof and review](https://github.com/the-omega-institute/trureturing-experiments/blob/9f959d681c05716281a731831ee3a865c2c3a099/experiments/ch39-omega-research/replay/haar-six-moment-three-labels-nonnegative.md)

::: {.problem #prob-ou-native-two-label-sixth-moment title="Minimum label expansion for one bilateral preparation"}
Start at $1$ and keep the original eight labels. Add the same rational unit spinors on both sides and require the address law $p$ to be nonnegative with $p(a,b)=p(b,a)$. Can exactly two new labels reproduce the full sixth Haar moment tensor? If two are impossible, do three suffice?
:::

### A cubic pointer reading from native preparations {#ou-native-cubic-pointer-preparations}

`MODEL / ARGUED` Mount a unit pointer on a Hurwitz frame. A cubic reading on its sphere of directions gives another measurement that can be prepared with the native gates. Observe the two three-dimensional frames. Native words can apply any of the twelve rotations in the tetrahedral group $T$ independently on each side. For a positive zero ordinate $\gamma$, put $\theta=2\arctan(1/(2\gamma))$. Repeat a single additional circuit that rotates each frame about its own calibrated axis. If both angles belong to $(0,2\theta]$, the reachable frame pairs have closure $SO(3)\times SO(3)$. On a side where the angle vanishes, the closure is exactly $T$. A tetrahedral rotation can take the axis of any small turn to a different line. Two such small turns about distinct axes generate a dense rotation group on that side, and a commutator with a one-sided native gate isolates its motion. [Small rotations, frame projections and the cubic sensor](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363209035)

`MODEL / ARGUED / CERT` To measure the change, express a unit pointer $x$ in native coordinates and use the sensor $f(x)=x_1x_2x_3$. Every native gate preserves this reading. Distribute the input uniformly on the sphere and compare each reading before and after rotating that same input. Divide the root mean square of the difference by the root mean square of the initial reading. For an additional turn of angle $\theta$, the minimum change is $\tfrac43\sin(3\theta/2)$ about a body diagonal, and the maximum is $2\sin\theta$ about a coordinate axis. Expanding the three rotated coordinates in the inner product, sign symmetry cancels the terms having an odd power of any coordinate. The remaining six products of matrix entries give the two bounds. At the first positive zero the range is approximately $[0.14117142,0.14131867]$.

`ARGUED / CERT` A finite set of initial directions can reproduce the spherical average exactly. Allow two independently mounted seed pointers and apply each of the twelve native rotations on one side with equal weight after each mounting. Let $a<b<c$ be the three roots of $t^3-t^2+t/5-1/105$. Give the seeds $(\sqrt a,\sqrt b,\sqrt c)$ and $(\sqrt b,\sqrt a,\sqrt c)$ equal weight. For a monomial of even total degree, the native sign changes give mean zero whenever a coordinate has odd exponent. Swapping the mountings supplies every permutation of the squared coordinates. Their sum is one, their pairwise products sum to $1/5$, and their product is $1/105$. The 24 directions therefore reproduce the even spherical moments of orders four and six exactly. A single seed allows only cyclic permutations of its squared coordinates. The signed product of their three pairwise differences stays fixed along its native orbit. Its spherical mean is zero, while the other two moment conditions force the squared coordinates to be distinct. Two seeds are necessary even for the normalized change in the cubic reading at a single actual zero angle when every rotation axis is tested. The preparation itself can be checked with fewer settings. First measure the initial mean square $M=\mathbb{E}[f(x)^2]$. If $M=0$, this moment already differs from the spherical sixth moment $1/105$. For a preparation invariant under native rotations with $M>0$, at the same zero angle use $e_1$, $(1,1,1)/\sqrt3$ and the opposite of the latter as directed axes. Agreement with the spherical mean in all three normalized squared responses certifies all even moments through degree six. The difference of the two diagonal readings detects the handedness of the coordinate ordering, and their sum gives an independent moment constraint. At the first positive zero, if each squared response has additive error at most $\varepsilon$, the error in the reconstructed reciprocal of the initial mean square can be as large as about $719832\varepsilon$. [Three calibration axes, error model and decoder](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363624243) · [Lower bound on native preparations and exact moment calculation](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363551993)

<a id="ou-native-cubic-prime-averaging"></a>

`ARGUED / CERT` Access to readings at higher zeros does not improve that local worst-case gain. At each positive zero, turn through the corresponding Cayley angle and allow absolute error at most $\varepsilon$ in each normalized squared response. Near the uniform preparation, estimating $1/M$ at the first zero with the three directed axes above attains the optimal gain $719831.8583\ldots$. The lower bound uses two different preparations that can produce the same noisy readings at every height and axis. For each height the unsigned axis coefficients are bounded by their coordinate-axis and body-diagonal values, and the ratios used in the lower bound increase with the Cayley angle. The first zero therefore controls the full labeled record.

If each axis instead reports one mean across heights, give the zeros weights proportional to $(\gamma^2+1/4)^6/(\gamma^2+64)^7$, counting multiplicity and normalizing to total weight one. Positivity preserves the axis bounds, and the same three axes attain an error gain about $14.01458$ times larger. The frozen classical RH places the paired zeros at $1/2\pm i\gamma$. With $v_\gamma=(64+\gamma^2)^{-1}$, the weight cancels the Cayley denominators in the three axis coefficients. Both the averaged coefficients and the weight normalization then use only the seven sums $S_k=\sum_{\gamma>0}v_\gamma^k$ for $1\le k\le7$. The paired product for the completed function gives $S_k=-k[z^k]\log\xi(1/2+\sqrt{64-z})$. On $|z|=32$, the real part of $1/2+\sqrt{64-z}$ exceeds six, so the Euler series tail past prime powers $1024$ is bounded by $1/(5\cdot1024^5)$. Applying Cauchy's estimate to those seven coefficients and propagating their intervals gives the averaged gain $10088140.26\pm0.00544$. The prime-side calculation gives the error gain for estimating the reciprocal sixth moment $1/M$ of the preparation from the three pointer readings. [All-axis lower bound and finite prime-power calculation](https://github.com/the-omega-institute/trureturing-books/issues/6172#issuecomment-7363987637)

## Haar moment denominators for equal-weight native gates

The denominators of Haar moments constrain equal-weight preparations.

`ARGUED` Let $\mu$ be normalized Haar measure on $SO(3)$. The least common denominator of the Haar integrals of integer-coefficient polynomials of degree at most $B\ge1$ in the rotation entries is

$$
H_B=\frac{\operatorname{lcm}(1,2,\ldots,B+1)}{2}.
$$

For constants, $H_0=1$.

The rotation entries are quadratic polynomials with integer coefficients in the coordinates of a unit quaternion. Sphere integration kills terms with an odd exponent. For $m=\sum_{i=0}^3 a_i\le B$, the remaining quaternion moments are

$$
\int_{S^3}\prod_{i=0}^3 q_i^{2a_i}\,d\sigma(q)
=\frac{\prod_{i=0}^3(2a_i-1)!!}{2^m(m+1)!},
$$

where $\sigma$ is normalized sphere measure and $(-1)!!=1$. For an odd prime power $q=p^r$, put $r_i=a_i\bmod q$. Rewriting the double factorials as $(2a_i)!/(2^{a_i}a_i!)$ and using Legendre's formula gives the contribution at $q$ to the denominator valuation

$$
\left\lfloor\frac{1+\sum_i r_i}{q}\right\rfloor
-\#\{i:r_i\ge(q+1)/2\}.
$$

If $t$ residues meet the threshold, then $1+\sum_i r_i\le1+(4+t)(q-1)/2<(t+2)q$, so the contribution is at most one. For $q>m+1$, the original denominator factorial contributes nothing and the net contribution is at most zero. The denominator exponent at an odd prime $p$ is therefore at most $\lfloor\log_p(B+1)\rfloor$. Under Haar measure $R_{33}$ is uniform on $[-1,1]$, so $\int R_{33}^{2j}\,d\mu=1/(2j+1)$. Taking $2j+1=p^r\le B+1$ attains each required odd prime power.

At the prime two, take $\omega^2+\omega+1=0$ and let $W$ have columns $(1,\omega,\omega^2)^{\mathsf T}$, $(1,\omega^2,\omega)^{\mathsf T}$, and $(1,1,1)^{\mathsf T}$. Then $W^{\mathsf T}W=3J$, where $J$ swaps the first two coordinates. Thus $W,W^{-1}$ have entries in $\mathbb Z[\omega,1/3]$. After dividing $W$ by $\sqrt3$, the basis has the same complex bilinear Gram matrix as the standard weight basis $(e_1+i e_2)/\sqrt2,(e_1-i e_2)/\sqrt2,e_3$. A complex orthogonal transformation relates the two. Reversing its overall sign if necessary gives determinant one and the same conjugation action. Zariski density of the real rotations extends conjugation invariance of Haar polynomial moments to this transformation. This lets us compute moments of $W^{-1}RW$ in the standard weight basis and return to the original entries with coefficients integral at two.

In the standard weight basis, the middle Euler rotation has matrix

$$
\begin{pmatrix}
x&x-1&s\\
x-1&x&s\\
-s&-s&2x-1
\end{pmatrix},
\qquad x=(1+\cos\theta)/2,\qquad s=\sqrt{2x(1-x)}.
$$

Averaging the two outer angles retains monomials whose total row weight and total column weight are both zero. A surviving monomial contains an even number of factors $s$, because the row and column counts of nonzero weights are each even. If any factors $s$ occur, the resulting polynomial has a factor $2$. With no factors $s$, the two weight constraints force even exponents for both $x$ and $x-1$, while $2x-1\equiv1\pmod2$. Thus the averaged polynomial has degree at most $B$, with even coefficients at odd powers. Integrating uniform $x\in[0,1]$ cancels at least one factor $2$ from each even denominator. Returning to the original matrix entries gives a denominator exponent at two of at most $\max(0,\lfloor\log_2(B+1)\rfloor-1)$.

If $r=\lfloor\log_2(B+1)\rfloor\ge2$, take $k=2^r-1$ and $a=(k-1)/2$. Take $a$ factors from each of the two charged diagonal entries and one from the zero-weight diagonal. Its Haar moment is

$$
\int_0^1x^{2a}(2x-1)\,dx=\frac{k-1}{k(k+1)}.
$$

The reduced denominator has $2$-part $2^{r-1}$. Since this moment is a linear combination of the original monomial moments with coefficients integral at two, at least one of those monomials attains that exponent.

Suppose an equal-weight list of $N$ entries integrates these polynomials exactly and its node matrices have entries in $\mathcal O_K[1/D]$ for a fixed number field $K$. Multiplying each Haar moment by $N$ gives an element of $\mathcal O_K[1/D]\cap\mathbb Q=\mathbb Z[1/D]$, since clearing powers of $D$ leaves a rational algebraic integer, which is an integer. Hence $\prod_{p\nmid D}p^{v_p(H_B)}$ divides $N$. The count $N$ includes repetitions. For the unrounded rational native loops, take $D=5$.

This common denominator constrains the length of an equal-weight list. We first construct positive-weight cubature at one clock time, then turn rational weights into an equal-weight list.

## Rational cubature at one native clock time {#ou-native-haar-clock-cubature}

The prefixes, loop clock and frame distribution come from [equal-clock native prefix calibration](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-prefix-calibration). [Two-step mixing](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing) specifies the rational loop pair $g,h$, their averaging operator $P$, the two-step norm $q$, and the covering exponent $\beta$. The [finite common-frame test](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-finite-common-frame) gives the moment conditions for the band-limited space.

`ARGUED` For $L\ge1$, sufficiently dense prefix coverage lets us choose new weights so that native frames of exact word length $n$ integrate $V_{2L}$ exactly. Here $V_{2L}$ is the real space of spin at most $2L$, of dimension $d=d_{2L}=\sum_{\ell=0}^{2L}(2\ell+1)^2$. Start with Euler-angle cubature of bandwidth $2L$, which integrates the square of every readout in this space. Write $X_i,p_i$ for its nodes and positive normalized weights. Replace each node by a reachable frame $X_i'$ at distance at most $r$. The weighted derivative estimate gives

$$
\left(\sum_i p_i|G(X_i')-G(X_i)|^2\right)^{1/2}
\le\kappa\|G\|_2,\qquad
\kappa=e^{r\sqrt{(2L)(2L+1)}}-1 .
$$

Point evaluation has norm $\sqrt{d-1}$ on the mean-zero subspace. Indeed, the sum of the squared values of any orthonormal basis of that subspace is translation invariant, and its Haar average is $d-1$. Take any nonzero mean-zero readout $G\in V_{2L}$. If all $G(X_i')\ge0$, then $G(X_i')^2\le \sqrt{d-1}\|G\|_2G(X_i')$. The weighted root mean square at the original nodes is $\|G\|_2$ and their weighted mean is zero. The perturbation bound therefore gives

$$
\frac{(1-\kappa)^2}{\sqrt{d-1}}\|G\|_2
\le \sum_i p_iG(X_i')
\le\kappa\|G\|_2 .
$$

For $\kappa\le1/(4\sqrt{d-1})$, we have $\kappa\le1/4$ and $(1-\kappa)^2\ge9/16>1/4$, so the bounds contradict each other. Applying the same argument to $-G$ shows that every nonzero mean-zero readout takes both signs at the moved nodes.

Choose a basis of monomials in the rotation entries that includes the constant $1$. Map each reachable frame to the vector of its remaining basis values. If the Haar moment vector lay on the boundary or outside the convex hull of these vectors, a hyperplane through it would place all nodes in one closed half-space. The affine functional defining that hyperplane would give a nonzero mean-zero band-limited readout, contradicting the sign condition. The Haar moment vector is therefore in the interior of the convex hull. Carathéodory's theorem gives at most $d$ nodes. A smallest subset whose convex hull still contains the Haar moment vector is affinely independent with strictly positive barycentric weights. In coordinates based at the reference frame, rational native rotation entries give rational weights, since the Haar moments are rational and the barycentric equations have a unique solution. For the fixed physical rounded loops, the weights likewise belong to the real algebraic field of the rotation entries.

A sufficient radius threshold is

$$
r_*=\frac{\log(1+1/(4\sqrt{d-1}))}{\sqrt{(2L)(2L+1)}}\asymp L^{-5/2}.
$$

Depth $n=(15/(2\beta))\log L+O(1)$ therefore suffices to obtain the required native prefix coverage. For prefixes selected by zeros, $\log T$ at least a sufficiently large constant times $L^{(15/2)(1+\log 2/\beta)}$ also suffices for this radius. All three suffixes at each frame reuse that frame's prefix. For a readout $F\in V_L$, both squared pair differences belong to $V_{2L}$, so the new weights give their exact Haar root-mean-square values.

Exact quadrature is also possible when every frame must be prepared by rational loops at the same depth. For $L\ge1$, write $D=d_{2L}-1$, $E=d_{4L}-1$ and use $s_n=q^{\lfloor n/2\rfloor}$ from the two-step mixing bound. Let $S$ consist of the frames of all length-$n$ words, or of the frames actually reached by the zero-ordinate words through height $T$. Set $\varepsilon=0$ in the first case and use the word-law total variation bound derived using the critical-line theorem [@thm-ou-ch03-imported-rh], $\varepsilon=\varepsilon_{n,T}$ in the second. If
$$
\bigl(D+\sqrt{E(D-1)}\bigr)s_n+2D\varepsilon<1,
$$
then at most $d_{2L}$ frames from $S$ with positive rational weights suffice for exact quadrature. The common preparation depth gives the selected paths the same endpoint and clock reading. For $L=0$, any available frame suffices.

To test whether the Haar moment vector is interior to the convex hull of these frames, take any real $f\in V_{2L}$ of Haar mean zero and unit $L^2$ norm. The sum of squares of an orthonormal basis of the mean-zero subspace is invariant under left translation and integrates to $D$. Therefore $|f|\le\sqrt D$. In the same way, the point-evaluation norm on the mean-zero part of $V_{4L}$ is $\sqrt E$. Let $\nu_n$ be the frame distribution of fair length-$n$ words. For any mean-zero function $H$ in either space, $\int H\,d\nu_n=(P^nH)(I)$, with $P$ the fair right average above. The spectral gap therefore gives $\left|\int f\,d\nu_n\right|\le\sqrt D\,s_n$. Also $f^2-1$ belongs to the mean-zero part of $V_{4L}$ and $\|f^2-1\|_2^2=\int f^4\,d\mu-1\le D-1$, so
$$
\int(f^2-\sqrt D\,f)\,d\nu_n\ge 1-\bigl(D+\sqrt{E(D-1)}\bigr)s_n.
$$
If $f$ is nonnegative throughout $S$, then $f^2-\sqrt D\,f$ is at most zero on $S$ and at most $2D$ on the whole group. Since $\nu_n(S^c)\le\varepsilon$, the integral is at most $2D\varepsilon$, contradicting the threshold. Applying this to $-f$ as well gives both signs of every nonzero linear direction on $S$. The separating hyperplane theorem gives the required convex-hull interior. The rational moment equations above then give at most $d_{2L}$ nodes with positive rational weights. In the full-word case one can increase $n$ until the threshold holds. At any fixed sufficiently large depth, the RH word-law error tends to zero as $T$ increases.

Both $D$ and $E$ grow cubically with $L$. An even depth $n=(3/\beta)\log L+O(1)$ with a sufficiently large additive constant makes the spectral-gap term at most $1/2$. It then suffices to have $\varepsilon<1/(4D)$. By the zero-word estimate above, taking $\log T$ to be a sufficiently large constant times $L^{3(1+\log 2/\beta)}$ gives this bound.

To compute a depth bound, only the two-step operators on spins $1,\ldots,4L$ are needed. With $\rho_\ell$ the spin-$\ell$ representation, put $A_\ell=((\rho_\ell(g)+\rho_\ell(h))/2)^2$. Use the two-dimensional complex matrices of the unit quaternions acting on the symmetric power of degree $2\ell$. In the monomial basis the Gram matrix is $G_\ell=\operatorname{diag}_{0\le j\le2\ell}\binom{2\ell}{j}^{-1}$. All operator entries belong to $\mathbb Q(i)$, so positive definiteness of $q_*^2G_\ell-A_\ell^*G_\ell A_\ell$ can be checked by exact principal minors. Once every check passes, the condition can use $s_n=q_*^{\lfloor n/2\rfloor}$.

`CERT` Take $L=1$ for the [rational loop pair used for two-step mixing](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing). Realifying the Hermitian matrices for $\ell=1,2,3,4$ gives rational symmetric matrices of orders $6,10,14,18$. Successive elimination in the monomial order above gives positive pivots throughout. The rational loops pass all four spin tests with $q_*=97/100$. With $D=34$ and $E=164$, depth $n=354$ gives $(D+\sqrt{E(D-1)})(97/100)^{177}<1/2$. Thus at this depth the full word set supplies exact quadrature, and $\varepsilon<1/136$ suffices for the RH sample.

### Exact Equal-Weight Cubature at One Native Clock Time {#ou-native-haar-equal-weight-clock-cubature}

`ARGUED` For the unrounded rational loop pair and the fixed algebraic rounded pair, put $B=2L$ with $L\ge1$. Existing positive rational cubature integrates $V_B$ exactly at one prefix depth $n=O(\log(L+1))$. The rational pair uses a construction over $\mathbb Q$. The rounded construction obtains a common positive solution across all eight real embeddings. Averaging over the subgroup of order four that fixes $\mathbb Q(\sqrt{42})$ gives weights in that quadratic subfield. Symmetrized convolution with the remaining conjugate gives rational weights. Here $n$ is the final prefix depth. Let $K$ be the corresponding number field, and fix a positive integer $D$ such that multiplying either generator matrix by $D$ makes its entries algebraic integers.

Take a basis of monomials in the rotation entries that includes the constant $1$. Expand the nonconstant evaluations in a fixed integral basis of $K$ to obtain rational moment equations, keeping a normalization row of ones. Eliminate support points by moving the weights along rational affine dependencies until a weight reaches zero. The remaining support is affinely independent and has size $s\le 1+k(d_B-1)$, where $k=[K:\mathbb Q]$ and $d_B=\dim V_B$. Thus $s=O(L^3)$. Select $s$ independent rows including normalization. Multiply each nonconstant row of degree $b_i\ge1$ by $D^{nb_i}$ to obtain an integer matrix $A$. Every native word is a rotation under every embedding. Thus the integer coordinates in that row have absolute value at most $C_K D^{nb_i}$, where $C_K$ depends only on the fixed integral basis and embedding matrix.

The least common denominator of Haar moments of integer-coefficient polynomials in the rotation entries of degree at most $j\ge1$ is $H_j=\operatorname{lcm}(1,\ldots,j+1)/2$. Put $H_B^{(D)}=\prod_{p\nmid D}p^{v_p(H_B)}$. The integral-basis coordinates of a rational Haar moment are that rational number times the integer coordinates of $1$. Since $v_p(H_{b_i})\le\lfloor\log_p(b_i+1)\rfloor\le b_i$, the scaling factor $D^{nb_i}$ clears the entire denominator at each $p\mid D$ when $n\ge1$. The remaining denominator divides $H_B^{(D)}$, and the normalization row has right-hand side $1$. By Cramer’s rule, $N=H_B^{(D)}|\det A|$ makes every positive weight times $N$ a positive integer. Repeating each node that many times gives exactly $N$ list entries. Hadamard’s inequality yields

$$
N\le H_B^{(D)}s^{s/2}C_K^{s-1}D^{n\sum_{i=1}^{s-1}b_i}.
$$

Thus both loop pairs admit exact equal-weight cubature of $V_{2L}$ at one clock time with $\log N=O(L^4\log(L+1))$. The localized common denominator $H_{2L}^{(D)}$ must divide $N$. For the two specified models the integer-valued binomials give stronger asymptotic lower bounds on $\log N$, namely $2L\log L-O(L)$ for the rational loops and $\tfrac{1}{4} L\log L-O_{K,D}(L)$ for the fixed rounded loops. Here $N$ counts all prefixes with repetition. [Denominator tests on the same prefix list](appendix-a-rational-orthogonal-gates.md#ou-s3-native-padic-binomial)

A zero ordinate can select each complete route in the equal-weight list. Let $w$ be a length-$n$ prefix from the list. For either same-clock loop pair, the three routes $wgg,wgh,whg$ share this prefix and have complete length $d=n+2$. The condition $\log T\ge C2^{n+2}$ suffices to find a representative ordinate through height $T$ for every such binary word. Applying the whole-word total variation bound to a single word gave the sufficient condition $\log T\ge C_0 4^{n+2}$. The improvement comes from the first-prime binary selector. The equal duration of the two loops follows from their geometric construction. [Zero heights for individual native words](appendix-a-rational-orthogonal-gates.md#ou-s3-native-single-word-zero-height) · [Positive rational cubature for rounded loops](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-positive-rational-cubature)

Return to the [native gate preparations](appendix-a-rational-orthogonal-gates.md#ou-s3-native-haar-moment-denominators).

Return to the [equal-clock cubature overview in G.7](appendix-a-native-gate-calibration-and-clocks.md#ou-app-exact-native-prefix-cubature).

## Exact two-call risk with a coordinate reference axis {#ou-native-coordinate-reference-exact-risk}

`MODEL / ARGUED` The tetrahedral and Haar laws have different full moments, yet the same discrimination experiment can have the same optimum. This section proves the exact identity in [two-call risk with a native coordinate reference axis](appendix-a-endpoint-axis-and-trace-noise.md#ou-body-native-coordinate-reference-risk). Fix $u=-e_z$, a unit axis $v=(X,Y,Z)$, $\kappa=-Z$, and $w,a\ge0$ with $w^2+a^2=1$. The routes are $U=wI+\mathrm ia\sigma_u$ and $V=wI+\mathrm ia\sigma_v$. The hidden common frame is exactly uniform on the twelve tetrahedral rotations $T$, independent of the hypothesis and incoming memory, with no frame-correlated side information. Under each equal-prior hypothesis there is exactly one ordinary reference call and one ordinary test call, in a preselected order. Allow arbitrary ancillas, quantum memory and hypothesis-independent interposed CPTP processing retaining all outcomes; controlled routes, inverse routes and coherent call order are excluded.

The subscript $H$ denotes the normalized Haar frame law in the same model. Write $D_T^*$ for the optimal output half trace distance, $R_T^*=(1-D_T^*)/2$ for the risk, and $p=1-(w^2+a^2\kappa)^2$. If

$$
\sqrt3\,a|XY|\le w(1-\kappa)=w(1+Z),
$$

then either preselected order satisfies

$$
D_T^*=D_H^*=p,\qquad R_T^*=R_H^*=\frac{(w^2-a^2Z)^2}{2}.
$$

This also holds when $wa=0$. The sufficient condition includes its equality boundary and holds for every unit $v$ throughout $0\le a\le1/2$. What follows is a finite-dimensional written argument: the route and readout resources are `MODEL`, and the mathematical conclusion is `ARGUED`.

**The Choi difference and its four-dimensional blocks.** Order the output and input legs of the two calls as $(B_2,A_2,B_1,A_1)$. For a matrix $M$, use the unnormalized vector $\lvert M\rangle\!\rangle=\sum_{b,a}M_{ba}\lvert b,a\rangle$ and $J(M)=\lvert M\rangle\!\rangle\langle\!\langle M\rvert$. Put $\sigma_0=I$, $(\sigma_1,\sigma_2,\sigma_3)=(\sigma_x,\sigma_y,\sigma_z)$, and use the orthonormal basis

$$
\lvert ij\rangle=\frac{\lvert\sigma_i\rangle\!\rangle_{B_2A_2}\otimes
\lvert\sigma_j\rangle\!\rangle_{B_1A_1}}2,
\qquad 0\le i,j\le3.
$$

On a single Choi pair, abbreviate $\lvert i\rangle=\lvert\sigma_i\rangle\!\rangle/\sqrt2$. For reference-first order, put $r=Ru,t=Rv$, $U_r=wI+\mathrm ia\sigma_r$ and $V_t=wI+\mathrm ia\sigma_t$. The two process Choi matrices are $J_0=\mathbb E_T[J(U_r)\otimes J(U_r)]$ and $J_1=\mathbb E_T[J(V_t)\otimes J(U_r)]$. Define

$$
\begin{aligned}
\lambda&=\frac{4w^2a^2(1-\kappa)}3,&
\mu_x&=\frac{4a^4X^2}3,&\mu_y&=\frac{4a^4Y^2}3,\\
\mu&=\mu_x+\mu_y,&\nu&=\frac{4wa^3XY}3,&
p&=\frac{3\lambda}2+\frac{3\mu}4.
\end{aligned}
$$

The last identity uses $X^2+Y^2=1-\kappa^2$ and $w^2+a^2=1$: namely, $p=2w^2a^2(1-\kappa)+a^4(1-\kappa^2)$. Every cyclic sum below runs over $(i,j,k)=(1,2,3),(2,3,1),(3,1,2)$. The complete list of potentially nonzero entries of $\Delta J=J_1-J_0$ is

$$
\begin{aligned}
(\Delta J)_{00,ii}&=(\Delta J)_{ii,00}=\lambda,\\
(\Delta J)_{i0,0i}&=(\Delta J)_{0i,i0}=-\lambda,\\
(\Delta J)_{ii,ii}&=-\mu,\\
(\Delta J)_{ji,ji}&=\mu_x,\qquad (\Delta J)_{ki,ki}=\mu_y,\\
(\Delta J)_{i0,jk}&=(\Delta J)_{i0,kj}=\mathrm i\nu,\\
(\Delta J)_{jk,i0}&=(\Delta J)_{kj,i0}=-\mathrm i\nu.
\end{aligned}
$$

These entries can be recomputed directly from the source section's conditional moments: each $r=\epsilon e_i$ has weight $1/6$; conditional on it, $t_i=\kappa\epsilon$, both transverse means vanish, and $t_j^2=X^2,t_k^2=Y^2,t_jt_k=-\epsilon XY$. Substitute $\lvert U_r\rangle\!\rangle=\sqrt2(w\lvert0\rangle+\mathrm ia\sum_i r_i\lvert i\rangle)$ and the corresponding expression for $V_t$ into the two product Choi matrices and average to obtain the listed coefficients. The matrix splits into $\{00,11,22,33\}$ and three $\{i0,0i,jk,kj\}$ blocks, each four-dimensional.

**Two positive semidefinite factorizations.** First assume $\lambda>0$. Define vectors and projectors by

$$
\begin{aligned}
\lvert d\rangle&=\sum_i\lvert ii\rangle,&
\lvert D_i\rangle&=\lvert jk\rangle+\lvert kj\rangle,&
\lvert q_i^\pm\rangle&=\lvert i0\rangle\pm\lvert0i\rangle,\\
P_d&=\sum_i\lvert ii\rangle\langle ii\rvert-\frac{\lvert d\rangle\langle d\rvert}3,&
P_s&=\frac12\sum_i\lvert D_i\rangle\langle D_i\rvert,&
h&=\frac{2\nu^2}{\lambda}.
\end{aligned}
$$

Let $Z_0$ be diagonal, with the following complete list of potentially nonzero entries:

$$
\begin{aligned}
(Z_0)_{00,00}&=3\lambda,&(Z_0)_{ii,ii}&=\lambda+\mu,\\
(Z_0)_{i0,i0}&=(Z_0)_{0i,0i}=\lambda,\\
(Z_0)_{ji,ji}&=\mu_x,&(Z_0)_{ki,ki}&=\mu_y.
\end{aligned}
$$

Set

$$
\begin{aligned}
Z_c&=-\mathrm i\nu\sum_i\lvert0i\rangle\langle D_i\rvert
+\mathrm i\nu\sum_i\lvert D_i\rangle\langle0i\rvert,\\
Z_{\mathrm{dual}}&=Z_0-\lambda P_d+hP_s+Z_c.
\end{aligned}
$$

The physical coordinate $Z=v_z$ is a real number; $Z_0,Z_c,Z_{\mathrm{dual}}$ are certificate operators. Writing $\lvert x\rangle\langle x\rvert$ for the outer product of a vector that need not be normalized, direct expansion gives

$$
\begin{aligned}
Z_{\mathrm{dual}}-\Delta J
={}&\frac\lambda3(3\lvert00\rangle-\lvert d\rangle)(3\langle00\rvert-\langle d\rvert)
+2\mu\sum_i\lvert ii\rangle\langle ii\rvert\\
&+\lambda\sum_i\left(\lvert q_i^+\rangle+\frac{\mathrm i\nu}{\lambda}\lvert D_i\rangle\right)
\left(\langle q_i^+\rvert-\frac{\mathrm i\nu}{\lambda}\langle D_i\rvert\right),\\
Z_{\mathrm{dual}}+\Delta J
={}&\frac\lambda3(3\lvert00\rangle+\lvert d\rangle)(3\langle00\rvert+\langle d\rvert)\\
&+2\sum_{\mathrm{cyc}}\left(\mu_x\lvert ji\rangle\langle ji\rvert+\mu_y\lvert ki\rangle\langle ki\rvert\right)\\
&+\lambda\sum_i\left(\lvert q_i^-\rangle-\frac{\mathrm i\nu}{\lambda}\lvert D_i\rangle\right)
\left(\langle q_i^-\rvert+\frac{\mathrm i\nu}{\lambda}\langle D_i\rvert\right).
\end{aligned}
$$

Every outer-product coefficient is nonnegative, so $Z_{\mathrm{dual}}\ge\pm\Delta J$. This step does not yet require the small-angle condition.

**Checking the partial trace in groups.** Apply a Pauli-$y$ change of basis on both input legs: put $\mathsf Y=I_{B_2}\otimes(\sigma_y)_{A_2}\otimes I_{B_1}\otimes(\sigma_y)_{A_1}$, and use a tilde for conjugation by $\mathsf Y$. On the remaining factors $(A_2,B_1,A_1)$, define

$$
\begin{aligned}
A&=\sum_i\sigma_i\otimes\sigma_i\otimes I,\\
B&=\sum_i\sigma_i\otimes I\otimes\sigma_i,\\
D&=\sum_i I\otimes\sigma_i\otimes\sigma_i.
\end{aligned}
$$

Using $\sigma_y\sigma_i^{\mathsf T}\sigma_y=-\sigma_i$ for $i=1,2,3$, together with

$$
\operatorname{Tr}_{B}\!\left(\frac{\lvert\sigma_i\rangle\!\rangle
\langle\!\langle\sigma_j\rvert}{2}\right)
=\frac{(\sigma_j\sigma_i)^{\mathsf T}}2,
$$

one can check the table by multiplying Pauli matrices term by term. Each row gives its contribution to the coefficients of $\operatorname{Tr}_{B_2}\widetilde Z_{\mathrm{dual}}$; $I$ is the eight-dimensional identity.

| Certificate part | $I$ | $A$ | $B$ | $D$ |
| --- | ---: | ---: | ---: | ---: |
| $Z_0$ | $p$ | $0$ | $0$ | $\mu/4-\lambda/2$ |
| $-\lambda P_d$ | $-\lambda/4$ | $-\lambda/12$ | $-\lambda/12$ | $-\lambda/12$ |
| $hP_s$ | $3h/8$ | $h/8$ | $h/8$ | $h/8$ |
| $Z_c$ | $0$ | $0$ | $0$ | $0$ |

For each outer product, first apply the identity to its first Choi pair and then make the Pauli-$y$ changes on both input legs to obtain the corresponding row. Let $S$ be the unitary swapping the two Choi pairs. Test-first order uses $S\Delta J S^\dagger$ and $SZ_{\mathrm{dual}}S^\dagger$. Applying the same operations separately to the four swapped parts gives exactly the same table. Thus both call orders have the exact partial trace

$$
\begin{aligned}
N&=pI+\left(\frac\mu4-\frac\lambda2\right)D+e(3I+A+B+D),\\
e&=-\frac\lambda{12}+\frac{\nu^2}{4\lambda}.
\end{aligned}
$$

The operator $3I+A+B+D$ is positive. Explicitly, Pauli multiplication gives $A^2=3I-2A$, likewise for $B,D$, and $AB+BA=2D$, $AD+DA=2B$, $BD+DB=2A$. Hence $H=A+B+D$ satisfies $H^2=9I$, so $P=(3I+H)/6$ is self-adjoint and $P^2=P$. It is the fully symmetric total-spin-$3/2$ projector for three spin-$1/2$ systems: $\mathbf S_{\mathrm{tot}}^2=9I/4+H/2$ equals $15/4$ on its range and $3/4$ on its orthogonal complement. In particular, $3I+H=6P\ge0$.

**Deriving normalization and the bound from a physical strategy.** Purify the preparation as $\psi_{a_1,m}$ and retain every output of an intermediate Stinespring isometry $V_{a_2,n;b_1,m}$. Here $m$ denotes memory before the first call, and $n$ includes the intermediate environment and every record. Define the linear map from the sixteen-dimensional Choi space to the final joint output by

$$
L\lvert b_2,a_2,b_1,a_1\rangle
=\lvert b_2\rangle\otimes\sum_{m,n}
V_{a_2,n;b_1,m}\psi_{a_1,m}\lvert n\rangle.
$$

For any product Choi vector $\lvert U_2\rangle\!\rangle\otimes\lvert U_1\rangle\!\rangle$, its image under $L$ is exactly the joint pure state obtained by applying $U_1,V,U_2$ in sequence. The averaged hypothesis difference is therefore $L\Delta J L^\dagger$. Put $W=L^\dagger L$. Orthogonality of the $b_2$ outputs and the isometry property of $V$ give

$$
\begin{aligned}
W&=I_{B_2}\otimes\Xi,\qquad \Xi\ge0,\\
\operatorname{Tr}_{A_2}\Xi&=I_{B_1}\otimes\rho_{A_1}^{\mathsf T},
\qquad \operatorname{Tr}\rho_{A_1}=1.
\end{aligned}
$$

Here $\rho_{a,a'}=\sum_m\psi_{a,m}\overline{\psi_{a',m}}$. For example, tracing the entries of $\Xi$ over $A_2$ uses $\sum_{a_2,n}\overline{V_{a_2,n;b_1,m}}V_{a_2,n;b'_1,m'}=\delta_{b_1b'_1}\delta_{mm'}$, giving precisely the displayed transpose. The Pauli-$y$ input change replaces $L$ by $L\mathsf Y^\dagger$ without changing the output. It conjugates the density matrix on the constraint's right-hand side to $\sigma_y\rho^{\mathsf T}\sigma_y$, preserving the normalization form. Use the transformed $L,W,\Xi$ below. It follows that

$$
\operatorname{Tr}\Xi=2,\qquad
\operatorname{Tr}(\Xi D)=0.
$$

For the second identity, trace out $A_2$ and use the zero trace of each $\sigma_i$. If $\nu^2\le\lambda^2/3$, then $e\le0$, and $\Xi\ge0$ together with $3I+A+B+D\ge0$ yields

$$
\operatorname{Tr}(W\widetilde Z_{\mathrm{dual}})
=\operatorname{Tr}(\Xi N)\le2p.
$$

The positive factorizations also give $L\widetilde Z_{\mathrm{dual}}L^\dagger\ge\pm L\widetilde{\Delta J}L^\dagger$. In general, if $K\ge\pm H$ with $H$ self-adjoint, tracing on the positive and negative spectral subspaces of $H$ gives $\|H\|_1\le\operatorname{Tr}K$; $K\ge0$ ensures that the remaining kernel cannot reduce the right-hand side. Thus

$$
\frac12\|L\widetilde{\Delta J}L^\dagger\|_1
\le\frac12\operatorname{Tr}(W\widetilde Z_{\mathrm{dual}})\le p.
$$

Discarding intermediate environment or memory can only contract trace distance. Every interposed instrument and its feedback can be purified in this way while retaining its records, so the bound covers all allowed strategies. Swapping the Choi pairs and using the same partial-trace table covers the other order.

**Attainment, boundaries and the source branch.** The [ordinary two-call singlet comparison](appendix-a-endpoint-axis-and-trace-noise.md#ou-body-shared-frame-ordinary-pair) has $\langle\Psi^-\rvert(U_r\otimes V_t)\lvert\Psi^-\rangle=w^2+a^2\kappa$ at every frame. The nonsinglet probability is zero when both calls are $U_r$ and is $p$ when the test is $V_t$. This binary measurement already gives half trace distance at least $p$ and can be executed in either order. Combining it with the upper bound proves the native value; the cited ordinary two-call argument supplies the Haar value.

For $\lambda>0$, $\nu/\lambda=aXY/[w(1-\kappa)]$, so canceling positive factors shows that $\nu^2\le\lambda^2/3$ is exactly the opening sufficient condition. On its equality boundary $e=0$, so the proof still applies. If $\lambda=0$, then $a=0$, $w=0$ or $\kappa=1$; the last case has $X=Y=0$. In each case the source section's interval $p\le D_T^*\le p+2wa^3|XY|$, which needs no dual condition, gives equality directly without using the certificate containing $1/\lambda$. Also,

$$
2|XY|\le X^2+Y^2=1-\kappa^2,
\qquad 1+\kappa\le2,
$$

so $\sqrt3\,a\le w$, equivalently $a\le1/2$, implies $\sqrt3\,a|XY|\le w(1-\kappa)$; $\kappa=1$ was handled directly. This range allows a nonzero transverse cubic term. At general larger angles, the condition is sufficient and supplies no full classification of the optimum outside it.

For the [actual matched waist branch calibrated by classical RH and Cayley](appendix-a-waist-equal-time-designs.md#ou-body-waist-double-null-relative), use the [fixed source mounting calculation](appendix-a-endpoint-axis-and-trace-noise.md#ou-body-native-equivalent-marginals): $u=-e_z$ holds exactly, $g=\gamma^{-2}$, $a=(\sqrt2/384)g^2+O(g^3)$, $X/g\to-\sqrt2/24$, $Y\to1$ and $Z=O(g)$. Thus $a\le1/2$ at every sufficiently large source zero height, giving

$$
R_T^*(\gamma)=R_H^*(\gamma)
=\frac12-\frac{\gamma^{-8}}{73728}+O(\gamma^{-10}).
$$

The leading term follows from $p=2a^2(1-\kappa)+O(a^4)$ and $\kappa=O(g)$. The source section's $O(\gamma^{-14})$ risk interval remains available without the dual condition; at these sufficiently large heights, exact zero risk gap supersedes it. The available asymptotic remainders give no explicit numerical height threshold. The frozen classical-RH input and the physical route calibration retain their respective evidence status.

## Coherent hexagram programs and signed inputs

<a id="mirror-hexagram-coherent-path-sum"></a>

**What endpoints do one and two rounds of the [64 gates](appendix-a-complementary-calibration-design.md#mirror-pole-marking-hexagram-hours) give when the gate labels remain coherent and are then erased?** `MODEL` Use the 12 projective Hurwitz rotor classes, forming the tetrahedral group $A_4$, as an orthonormal program basis. Start at its identity. At each step prepare a fresh control in the uniform superposition of the 64 left and right trigram labels, apply the controlled update $q\mapsto lqr^{-1}$ and project that control back onto its initial superposition. Read the program conditioned on success at every projection. The unnormalized one-step operator is $K=(1/64)\sum_{l,r}U_{l,r}$.

`ARGUED` Let $H$ be the Klein four subgroup of $A_4$. The eight projective trigram rotors uniformly fill the two nonidentity cosets of $A_4/H$. For $m\ge1$ put $t=4^{-m}$. The sums of amplitudes in the three cosets are $\pi_0=(1+2t)/3$ and $\pi_1=\pi_2=(1-t)/3$. Amplitudes add over ordered gate histories. The one-step quotient increment has mean $1/4$ under either nontrivial character, and the four program labels within each coset have equal weight. Each actual label has amplitude $\pi_j/4$. The probability of successful erasure at every step is therefore
$$
S_m=\frac14\sum_j\pi_j^2=\frac{1+2\cdot16^{-m}}{12}.
$$
In the retained subensemble, the three Hopf coordinate-line probabilities are $\pi_j^2/\sum_k\pi_k^2$. One step gives $S_1=3/32$ and line probabilities $(2/3,1/6,1/6)$. Two steps give $S_2=43/512$ and probabilities $(18/43,25/86,25/86)$. Tracing out the gate labels without coherent projection gives a probability mixture of label histories with line probabilities $\pi_j$. The specified gate weights and control readout define this finite path sum.

<a id="mirror-hexagram-one-two-same-program-ray"></a>

**Can one and two updates in the [finite 64-gate path sum](#mirror-hexagram-coherent-path-sum) give exactly the same program ray?** `MODEL` Apply a calibrated phase to the controlled gate label. Use a minus sign when the left and right trigrams have the same image in $A_4/H$ and a plus sign otherwise. Keep the uniform control preparation and projection at every step. Starting from the identity program, the signed one-step amplitude sums in the three cosets are $(-1/2,1/4,1/4)$.

`ARGUED` This convolution kernel has eigenvalue zero on constants and $-3/4$ on each nontrivial character. For $m\ge1$ the coset amplitude sums therefore form the vector
$$
\frac{(-3/4)^m}{3}(2,-1,-1).
$$
Its amplitude in each coset is shared equally among four program labels. The probability of obtaining the uniform control output at every step is $S_m=(9/16)^m/6$. Conditional on those outcomes, the full normalized program changes only by a global sign, and its three line probabilities stay at $(2/3,1/6,1/6)$. Reading only the retained program therefore gives exact equivalence of one and two steps. Recording all success flags instead gives $S_2/S_1=9/16$. A coherent comparison of step counts with aligned reference arms, clocks and other phases can also read the relative minus sign supplied by the extra step.

<a id="mirror-hexagram-signed-lift-parity"></a>

**What remains of the [coincident one- and two-step rays](#mirror-hexagram-one-two-same-program-ray) if the observer can compare separate labels for $q$ and $-q$ coherently?** `MODEL` Use the twenty-four Hurwitz unit rotors as orthogonal program labels and start at $|+1\rangle$. Each of the 64 bilateral gates still receives a minus sign for quotient increment zero and a plus sign otherwise. Project every control back onto its uniform state. Measure the parity of central inversion $J|q\rangle=|-q\rangle$.

`ARGUED` The calculation uses quaternion multiplication. Write $T$ for the eight trigrams and $\epsilon_{lr}$ for the sign on a gate address. A step sends an amplitude array $f$ to $(Kf)(q)=\sum_{l,r\in T}\epsilon_{lr} f(l^{-1}qr)/64$. Take $f=K|+1\rangle$, $e=(f+Jf)/2$ and $o=(f-Jf)/2$. In order of $\operatorname{Re}q=-1,-1/2,0,1/2,1$, the values of $64e$ per label are $(-4,2,-4,2,-4)$, and those of $64o$ are $(4,-1,0,1,-4)$. Substitution in the same sum gives $Ke=-3e/4$ and $Ko=-3o/16$. At step $m\ge1$, the success probability and the conditional probability of odd parity are therefore
$$
S_m=\frac{(9/16)^m}{12}(1+4\,16^{-m}),\qquad
P_m(J=-1\mid\text{success})=\frac{4\,16^{-m}}{1+4\,16^{-m}}.
$$
Odd parity occurs in one fifth of accepted one-step trials and one in 65 accepted two-step trials. Preparing $(|+1\rangle+|-1\rangle)/\sqrt2$ instead keeps the evolution in the even subspace and recovers the twelve-label program. The step-count distinction depends on the signed information in the preparation.

<a id="mirror-hexagram-input-odd-weight-optimum"></a>

**Which preparation of the two signs at the starting rotor best distinguishes [one successful step from two](#mirror-hexagram-signed-lift-parity)?** `MODEL` Use the minus sign for quotient increment zero. Prepare a coherent superposition of the even state $(|+1\rangle+|-1\rangle)/\sqrt2$ and the odd state $(|+1\rangle-|-1\rangle)/\sqrt2$ with even probability $E$. Use the same relative preparation phase in the two runs. Compare each program conditional on its success.

`ARGUED` The surviving eigenvalues of the filter in the even and odd sectors are $-3/4$ and $-3/16$. The [two rational amplitude arrays](#mirror-hexagram-signed-lift-parity) give squared projections $1/6$ and $2/3$ from the pure even and odd inputs onto their respective surviving eigenspaces. Set $\rho=4(1-E)/E$. After $m$ successful steps the odd-to-even odds are $\rho/16^m$. The ray within either sector is fixed, so the pure-state trace distance between one and two steps is
$$
D=\frac{12\sqrt{\rho}}{\sqrt{(\rho+16)(\rho+256)}}.
$$
Differentiating $D^2$ gives the maximum at $\rho=64$, or $E=1/17$. The conditional odd probabilities are then $4/5$ and $1/5$. A parity measurement alone attains the maximum distance $D=3/5$. A pure parity input gives coincident accepted rays at the two depths. This comparison is per accepted preparation. The number of trials needed also depends on the erasure success rates.

<a id="mirror-hexagram-one-two-rh-swap-prime"></a>

**How can a zeta-zero clock reveal a phase error when the [one- and two-step program rays coincide](#mirror-hexagram-one-two-same-program-ray)?** `MODEL` Start two programs at the identity label. Apply one step to the first and two to the second. Each step gives quotient increment zero a phase $-e^{i\delta}$ and gives the other two increments a positive sign. Each program has fresh independent controls. The same $\delta$ applies to the whole pair. When all control erasures succeed, measure the swap of the two programs. Let $Q$ be the probability per attempted pair of both successful erasure and an antisymmetric outcome.

`ARGUED` The three Fourier coefficients are $x=(1-e^{i\delta})/2$ and $y=-(1+2e^{i\delta})/4$ with multiplicity two. Set $a=|x|^2=\sin^2(\delta/2)$ and $b=|y|^2=(9-8a)/16$. Including the normalization of the inverse Fourier transform and the four equal-amplitude labels per coset gives success probabilities $(a+2b)/12$ and $(a^2+2b^2)/12$ at one and two steps. The Gram determinant of the two unnormalized outputs is $2ab|x-y|^2/12^2$. The antisymmetric projection takes half this value. Since $x-y=3/4$,
$$
Q(\delta)=\frac{ab}{256}=\frac{3-\cos\delta-2\cos(2\delta)}{8192}.
$$
At the calibrated sign $\delta=0$, the accepted programs give zero antisymmetric outcomes. Now draw one signed ordinate $\gamma$ with the book's normalized Poisson weights and set $\delta=g\gamma$. The mean per attempt is $[3-F_\eta(g)-2F_\eta(2g)]/8192$. By the [classical RH zero clock and explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes), the first positive prime corner occurs at $g=(\log2)/2$. Only the doubled frequency reaches the prime two there. The right derivative minus the left is $-\eta\log2/(2048Z\sqrt2)$. This corner belongs to the full spectrum. A finite table gives a smooth cosine sum.

<a id="mirror-hexagram-all-equal-one-two-phase-masks"></a>

**Which phase choices for the [uniformly controlled 64 gates](#mirror-hexagram-one-two-same-program-ray) give the same program ray after one and two steps?** `MODEL` Start at the identity label and read the program when every control erasure has succeeded. The phase depends only on the gate's increment $r=0,1,2$ in the cyclic quotient of order three and is the same at every step. Write $a_r$ for the three complex amplitudes. Their magnitudes are $1/2,1/4,1/4$, in that order. The comparison uses the whole ray on the twelve projective program labels.

`ARGUED` Put $\omega=e^{2\pi i/3}$ and $\lambda_k=\sum_{r=0}^2 a_r\omega^{-kr}$. Amplitudes are uniform within each coset. The one- and two-step outputs thus define the same ray exactly when $\lambda_k^2=c\lambda_k$ for every $k$ and a common nonzero $c$. Every nonzero Fourier coefficient must equal $c$. A single nonzero coefficient gives three amplitudes of equal magnitude by Fourier inversion. Three nonzero coefficients give $a_1=a_2=0$. Both possibilities contradict the gate weights. Exactly one coefficient therefore vanishes. Calling its index $j$, inversion gives
$$
a_0=2c/3,\qquad a_r=-c\omega^{jr}/3\quad(r=1,2),\qquad |c|=3/4.
$$
Conversely every $j=0,1,2$ gives the required ray. Up to a common phase these are the three possible settings. In each one an additional step multiplies the success-branch amplitude by $c$, giving a two-to-one-step success probability ratio of $9/16$. Recording successes and failures distinguishes the step counts statistically.

<a id="mirror-hexagram-signed-phase-fidelity-bound"></a>

**Can retuning the three gate phases erase the step-count difference in the [twenty-four-label program](#mirror-hexagram-signed-lift-parity)?** `MODEL` Start at $|+1\rangle$. Allow arbitrary phases depending only on the increment in the quotient of order three and reuse the setting at each step. Let $F_{\rm s}$ and $F_{\rm p}$ denote the fidelities between the accepted one- and two-step states in the signed and projective programs, respectively. Fidelity is the squared modulus of the normalized inner product.

`ARGUED` The eight trigrams occupy two conjugacy classes of size four. Their class averages act as $\omega^{\pm j}$ in the quotient characters $\chi_j$ and as $\omega^{\pm j}/2$ in the defining two-dimensional rotor representation twisted by $\chi_j$. Each trigram has real part $1/2$, so its two-dimensional trace is one. Its trace in the three-dimensional rotation representation is zero. The three characters, three doublets and one triplet exhaust the irreducible representations of the binary tetrahedral group, with squared dimensions summing to twenty-four. Each step uses one left class average and one inverse right class average. Consequently a one-dimensional step coefficient $\lambda_j$ is paired with $\lambda_j/4$ in the corresponding doublet. The triplet coefficient vanishes.

Starting from the identity label gives each representation a norm weight equal to its squared dimension divided by the group order. Relative to the projective program, the squared unnormalized norm at step $m\ge1$ gains a factor $(1+4/16^m)/2$. The unnormalized overlap at steps one and two gains a factor $(1+4/64)/2$. Normalization gives
$$
F_{\rm s}=\frac{289}{325}\,F_{\rm p}\ \le\ \frac{289}{325}.
$$
Each of the [three projective phase settings](#mirror-hexagram-all-equal-one-two-phase-masks) attains the bound. Even at the optimum the trace distance between the two pure signed programs is $6/\sqrt{325}$. The bound is sharp over all three phases with the specified gate weights, input and success readout.

## Testing rotor averages with endpoint moments

<a id="mirror-hexagram-discrete-haar-endpoint-test"></a>

**How can an endpoint measurement test whether the [64-gate path sum](#mirror-hexagram-coherent-path-sum) reproduces a continuous rotor average?** `MODEL` Start at $+1$ and write a unit quaternion as $q=(q_0,q_1,q_2,q_3)$. Take normalized round Haar measure on $S^3$ as the continuous benchmark. Read the program's endpoint label and evaluate
$$
A(q)=q_2^2(q_0^2-q_1^2)^2.
$$
The bilateral gates preserve the group of Hurwitz units. Its twenty-four points consist of eight signed coordinate vectors and sixteen points with all coordinates $\pm1/2$. In the first set either $q_2=0$ or $q_0=q_1=0$. In the second $q_0^2=q_1^2$. Every endpoint thus reads zero for any number of steps, gate weights or postselection on gate labels. The observable is invariant under $q\mapsto-q$, so it also works on projective labels.

`ARGUED` Under the round measure, distinct-coordinate moments give $\mathbb E(q_0^4q_2^2)=3/192$ and $\mathbb E(q_0^2q_1^2q_2^2)=1/192$. Expanding gives $\mathbb E A=1/48$. Six is the least degree of any polynomial vanishing at all twenty-four Hurwitz endpoints with nonzero continuous mean. Give each of the twenty-four Hurwitz endpoints probability $1/24$. Coordinate sign symmetry makes every monomial with an odd exponent average to zero under this endpoint measure. At degrees two and four the remaining moments are $\mathbb E q_i^2=1/4$, $\mathbb E q_i^4=1/8$ and $\mathbb E q_i^2q_j^2=1/24$ for $i\ne j$, all equal to their round values. The test distinguishes the specified endpoint measures. An integral on whole paths also needs path weights and a readout.

<a id="mirror-hexagram-two-rotor-cuts-seventh-moments"></a>

**Can two readings of the same endpoints at different orientations remove the [sixth-degree discrepancy](#mirror-hexagram-discrete-haar-endpoint-test) from the continuous average?** `MODEL` Prepare $q$ uniformly on the twenty-four Hurwitz endpoints $G$. Add a calibrated reference rotation $h=(1+i)/\sqrt2$. With equal probability read $q$ or $hq$ and average in a common coordinate system. The uniform preparation and the extra reference rotation are experimental settings. Left multiplication by $h$ sends $G$ onto the twenty-four points with exactly two nonzero coordinates, each $\pm1/\sqrt2$.

`ARGUED` Each set is invariant under coordinate permutations and sign changes. Its second and fourth moments agree with the round measure. For distinct $i,j,k$, summing over the points gives the sixth moments below.

| Endpoint reading | $G$ | $hG$ | Equal mixture | Round Haar mean |
| --- | ---: | ---: | ---: | ---: |
| $q_i^6$ | $3/32$ | $1/16$ | $5/64$ | $5/64$ |
| $q_i^4q_j^2$ | $1/96$ | $1/48$ | $1/64$ | $1/64$ |
| $q_i^2q_j^2q_k^2$ | $1/96$ | $0$ | $1/192$ | $1/192$ |

Every polynomial endpoint average through degree seven is therefore exact. The first row also forces equal weights on the two settings to reproduce the round sixth moment. At degree eight the combined mean of $q_i^8$ is $15/256$ and the round mean is $7/128$, a difference of $1/256$. Two orientations of one endpoint set cancel a discrepancy of known degree, and the same coordinate reveals its next failure.

## Preparing uniform gate endpoints and measuring cut errors

<a id="mirror-hexagram-uniform-two-step-source"></a>

**The [two-orientation endpoint average](#mirror-hexagram-two-rotor-cuts-seventh-moments) needs a uniform rotor input. How many native gate steps suffice?** `MODEL` Start at $+1$. At each step draw an independent uniform left and right trigram pair, update $q\mapsto lqr^{-1}$ and record the ordered address. Accept or discard a trial on the basis of its address history. The target is to make all twenty-four signed endpoint labels equiprobable among accepted trials.

`ARGUED` Set $N_0(+1)=1$ and all other initial counts to zero. Count recursively by $N_{m+1}(q)=\sum_{l,r}N_m(l^{-1}qr)$. The gate-word counts below are **per individual endpoint**.

| $\operatorname{Re}q$ | $-1$ | $-1/2$ | $0$ | $1/2$ | $1$ |
| --- | ---: | ---: | ---: | ---: | ---: |
| Number of endpoints | 1 | 8 | 6 | 8 | 1 |
| One step $N_1(q)$ | 0 | 1 | 4 | 3 | 8 |
| Two steps $N_2(q)$ | 144 | 140 | 192 | 180 | 240 |

One step cannot reach $-1$. Among the $4096$ equally likely two-step words, at least $140$ lead to each endpoint. Fix an address ordering and retain the first $140$ words at each endpoint. Acceptance is $24\cdot140/4096=105/128$. Independent retries yield uniform samples. Any two-step filter that keeps the endpoint and accepts equal mass there is limited by the mass of $140$ words at the least frequent endpoint. This proves optimality for the specified filter. If only projective labels are read, a single step suffices. Pooling $q$ and $-q$ supplies at least four addresses per label. Keeping four at each gives acceptance $3/4$.

<a id="mirror-hexagram-rational-cut-signed-error"></a>

**If a rational unit rotor approximates the [second reading orientation](#mirror-hexagram-two-rotor-cuts-seventh-moments), how large does the angular error look to an observer?** `MODEL` Mix the two settings equally and take the second left rotor to be $h=(c,s,0,0)$ with $c=\cos\theta$, $s=\sin\theta$. Write $x,y$ for the first two observed coordinates. Use the round average as reference and measure the axial bias $B=\mathbb E x^6-5/64$ and the signed mixed moment $M=\mathbb E(x^5y)$. Both readings are invariant under a global rotor sign change.

`ARGUED` In the rotated half the first two coordinates become $cx-sy,sx+cy$. Expanding with the original moments $\mathbb E x^6=3/32$ and $\mathbb E(x^4y^2)=1/96$ gives $B=(c^2-s^2)^2/64$. Differentiation in $\theta$ gives $B'=-6M$ because the unrotated mixed moment vanishes. Hence
$$
M=\frac{cs(c^2-s^2)}{48},\qquad 144M^2=B(1-64B).
$$
Put $\theta=\pi/4+\epsilon$. The leading axial bias is $\epsilon^2/16$, while the mixed moment starts at $-\epsilon/48$ and resolves the direction of a small misalignment. For a rational $r\in[0,1]$, take $c=(1-r^2)/(1+r^2)$ and $s=2r/(1+r^2)$. Both readings then use exact fractions and their errors can be made arbitrarily small by taking $r$ close to $\sqrt2-1$. The two orders of error come from reading the same endpoints in different ways. The calibrated homogeneous direction $[1:1:0:0]$ itself has an exact rational description.

<a id="mirror-hexagram-rotor-readout-paired-zero-corners"></a>

**If a zeta-zero clock turns the observer's cut, how do the [axial and mixed moments](#mirror-hexagram-rational-cut-signed-error) locate the reference orientation?** `MODEL` Draw a signed zero ordinate $\gamma$ with the [Poisson weights of the explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes). Set the second reading orientation to $\theta=\pi/4+e+g\gamma$, where $e$ is a fixed offset and $g$ is the gain. Conditional on $\gamma$, read a uniform endpoint or its left-rotated image with equal probability. Let $\overline B,\overline M$ include averaging over the clock.

`ARGUED` Using $B=\cos^2(2\theta)/64$, $M=\sin(4\theta)/192$ and the pairing of positive and negative ordinates gives
$$
1-128\overline B-i\,192\overline M=e^{4ie}F_\eta(4g).
$$
At $g=0$ the two real readings together determine the fixed offset modulo $\pi/2$. Set the calibrated offset $e=0$. The mean mixed moment vanishes at every gain. To read its fluctuations, prepare two independent endpoints and two independent choices of orientation conditional on a single common $\gamma$, then multiply the two observed values of $x^5y$. Conditional independence gives the expectation $\mathbb E_\gamma[M(\gamma)^2]$. Hence
$$
\overline B=\frac{1-F_\eta(4g)}{128},\qquad
\mathbb E_\gamma[M(\gamma)^2]=\frac{1-F_\eta(8g)}{73728}.
$$
In the full-spectrum explicit formula the first positive prime corners of these readings occur at $(\log2)/4$ and $(\log2)/8$, respectively. Drawing the two zeros independently would give mean product $\overline M^2=0$. Seeing the second corner thus depends on sharing a clock across the two observations.

<a id="mirror-hexagram-heat-endpoint-positive-time"></a>

**Starting at the same unit rotor, how soon can an endpoint distinguish the [finite gate paths](#mirror-hexagram-discrete-haar-endpoint-test) from continuous diffusion?** `MODEL` In the continuous experiment use Brownian paths on the unit $S^3$ starting at $q=(1,0,0,0)$, with generator $\Delta_{S^3}/2$, and read the unrestricted endpoint at heat time $t$. This specifies a Euclidean-time path measure. In the discrete experiment read the same endpoint observable $A(q)=q_2^2(q_0^2-q_1^2)^2$. Every allowed gate path gives zero.

`ARGUED` Let $L$ be the Euclidean Laplacian in the four ambient coordinates. For a homogeneous polynomial $P$ of degree $d$, restriction to the unit sphere gives $\Delta_{S^3}P=LP-d(d+2)P$. Direct differentiation gives $LA=2(q_0^2-q_1^2)^2+8q_2^2(q_0^2+q_1^2)$, $L^2A=32(q_0^2+q_1^2+q_2^2)$ and $L^3A=192$. Set $b_j(t)=\mathbb E[(L^j A)(q_t)]$, with initial values $(0,2,32,192)$. Solving the heat equation in ascending degree gives $b_1=1+\tfrac12e^{-4t}+\tfrac12e^{-12t}$ and
$$
b_0(t)=\frac1{48}+\frac{e^{-4t}}{80}+\frac{e^{-12t}}{48}-\frac{13e^{-24t}}{240}.
$$
Since $b_0'+24b_0=b_1/2>0$ and $b_0(0)=0$, the integrating factor gives $b_0(t)>0$ for every $t>0$. Its initial slope is one and its long-time limit is the uniform endpoint value $1/48$. In these fixed endpoint coordinates, arbitrarily long gate words, reweighting and selection by gate history therefore cannot give weak convergence to the heat-kernel law at any fixed positive time. The bounded continuous observable $A$ separates the distributions.

## First-hit readings and clock sharing between registers

<a id="mirror-hexagram-first-hit-pulse-reads-order"></a>

**The routes through $i,j$ and $j,i$ share their bisector. Can one operation during travel reveal their order?** `MODEL` Both paths run from $p=1$ to $-p$ along three quarter circles at speed $3/5$, taking coordinate time $5\pi/2$ and proper time $2\pi$. Their endpoint pointer, spin and zero clocks coupled only to total proper time agree. Trigger an ideal pulse on the first equator hit that reverses the phase of the pointer component along $p$, acting as $I-2pp^\mathsf T$. At each equator point $p$ is a unit tangent, so the pulse requires no prior identification of the first waypoint.

`ARGUED` Let $u$ be that first waypoint and $P_u$ the transport from the north pole to $u$. The first leg sends $P_uu=-p$, so the pulse pulled back to the input frame is $P_u^{-1}(I-2pp^\mathsf T)P_u=I-2uu^\mathsf T$. Removing the common known transport $H_w$ at the endpoint leaves exactly this operation. Prepare $x=(i+k)/\sqrt2$. A first hit at $i$ gives $(-i+k)/\sqrt2$ and a first hit at $j$ gives $(i+k)/\sqrt2$. These states are orthogonal, permitting a single ideal readout to distinguish the two orders. The additional observable comes from the pulse at first passage. On the real tangent space the pulse has determinant minus one. Its negative is a spatial half-turn about the polar tangent, producing the same two orthogonal final rays.

<a id="mirror-hexagram-first-hit-rh-order-clock"></a>

**With both paths synchronized in total proper time, can a [first-equator pulse](#mirror-hexagram-first-hit-pulse-reads-order) driven by the zero clock distinguish the waypoint order?** `MODEL` Compare first $i$ then $j$ with first $j$ then $i$. Set $\delta=g\gamma$, drawing a signed ordinate with the [zero clock using the frozen classical RH](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes) and normalized characteristic function $F_\eta$. At first passage multiply the polar component of the pointer by $e^{i\delta}$. Path lengths, speeds, total proper times and endpoint calibration agree. Prepare $x=(i+k)/\sqrt2$ and detect $y=(-i+k)/\sqrt2$ in the calibrated output.

`ARGUED` A first hit at $i$ gives $(e^{i\delta}i+k)/\sqrt2$ after calibration. A first hit at $j$ always gives $x$. Pairing makes $F_\eta(g)$ real. Averaging over the hidden ordinate makes the first output diagonal in $x,y$ with weights $(1+F_\eta(g))/2,(1-F_\eta(g))/2$. The $y$ port therefore never falsely reports first $i$ on the other order, and detects first $i$ with probability $[1-F_\eta(g)]/2$. This is the best such rate for the specified input since a zero-false-alarm effect must annihilate $x$. For equally likely orders with a guess required every time, the optimal correctness is $(3-F_\eta(g))/4$. The full-spectrum port probability has its first positive prime corner at $g=\log2$, with right-minus-left derivative jump $-\eta\log2/(2Z\sqrt2)$. The location of the pulse produces the distinction although the total clock difference vanishes.

<a id="mirror-hexagram-first-hit-all-ordered-classes"></a>

**How finely does a [first-hit phase pulse](#mirror-hexagram-first-hit-pulse-reads-order) resolve the twenty-four ordered waypoint pairs?** `MODEL` Multiply the polar component by a known $z=e^{i\delta}$ on first passage. Repeat the same unknown route and reconstruct its full three-dimensional endpoint pointer operation up to a common phase. In the $i,j$ plane let $s=\pm1$ be the product of the two waypoint coordinate signs. The spectator axis $k$ stays fixed.

`ARGUED` The endpoint operation is $H_w[I+(z-1)uu^\mathsf T]$, where $u$ is the first waypoint. Fix the common phase using the spectator component. In the $i,j$ plane the orders starting on the $i$ and $j$ axes give respectively
$$
-s\begin{pmatrix}0&1\\z&0\end{pmatrix},\qquad
-s\begin{pmatrix}0&z\\1&0\end{pmatrix}.
$$
The unique nonzero diagonal entry identifies the spectator and separates the three coordinate planes. Within a plane, for $z\ne\pm1$ the two off-diagonal entries identify both $s$ and the first axis. This gives twelve distinct processes, each retaining only the ambiguity of reversing both waypoints. For $z=1$ only the sign product is visible within a plane. For $z=-1$, reversing that product and swapping the order leave the matrix unchanged. Both cases give six processes. The half-cycle phase that cleanly separates a known pair of orders thus merges other routes in the full catalogue.

<a id="mirror-hexagram-two-hit-echo-clock-sharing"></a>

**If the [zero-clock pulse](#mirror-hexagram-first-hit-rh-order-clock) is applied on entering and leaving the equator, does the second pulse strengthen or erase the order reading?** `MODEL` The route first hits the equator at $u$ and starts leaving it at $v$. Both events add a phase to the polar component $p$. Throughout the equatorial leg from $u$ to $v$, $p$ is the same parallel tangent vector. Pulling the two pulses back to the initial frame makes both act on $u$, so their phases add. Continue reading the $y$ port on the first-$i$ route. The corresponding first-$j$ port stays dark.

`ARGUED` With a common $\gamma$ and gains of the same sign, the port probability is $[1-F_\eta(2g)]/2$. Opposite gains on the same draw cancel the phase in every trial. Independent draws give $[1-F_\eta(g)^2]/2$ with either sign choice. Let $\alpha$ be the fraction of common-clock same-sign trials, $\beta$ the fraction of common-clock opposite-sign trials and $q=1-\alpha-\beta$ the independent fraction. Then
$$
P(g)=\frac{1-\alpha F_\eta(2g)-\beta-qF_\eta(g)^2}{2}.
$$
The right-minus-left derivative jump of the full-spectrum curve at $g=(\log2)/2$ is $-\alpha\eta\log2/(Z\sqrt2)$ because the independent term is smooth there. This jump fixes $\alpha$. At any gain with $F_\eta(g)^2\ne1$, divide the measured $2P(g)-\alpha[1-F_\eta(2g)]$ by $1-F_\eta(g)^2$ to obtain $q$, hence all three fractions. The comparison uses a known first-$i$ route and the specified phase intervention at both waypoints.

<a id="mirror-hexagram-first-hit-quarter-phase-catalogue"></a>

**Which equator pulse best distinguishes the [twelve ordered-route classes](#mirror-hexagram-first-hit-all-ordered-classes) in one traversal?** `MODEL` Use a uniform prior and a pointer maximally entangled with a three-dimensional reference. Apply $z=e^{i\delta}$ on the first equator hit. Different coordinate planes have disjoint matrix-entry support, so the plane can be identified exactly. The four normalized process vectors for one plane are $(1,-s,-sz)/\sqrt3$ and $(1,-sz,-s)/\sqrt3$ with $s=\pm1$.

`ARGUED` Put $c=\cos\delta$. Distinct outputs have overlap magnitudes within a plane of $1/3,|1+2c|/3$ or $|1-2c|/3$. Taking $c=0$ minimizes the largest overlap. Every within-plane pair then has trace distance $2\sqrt2/3$. The frame operator, the sum of the four state projectors, has eigenvalues $4/3,4(1+c)/3,4(1-c)/3$. Swapping the off-diagonal coordinates and flipping their signs together permute the inputs transitively. The [symmetric square-root measurement](appendix-a-complementary-calibration-design.md#mirror-hexagram-k-successful-bisector-memories) therefore attains the best guessing probability
$$
P(\delta)=\frac{\bigl(1+\sqrt{1+c}+\sqrt{1-c}\bigr)^2}{12}.
$$
A quarter-cycle pulse $z=\pm i$ gives $P=3/4$. The four process states in each three-dimensional plane subspace form an equiangular tight frame. The information about waypoint order changes with the phase applied at the same cut. At $z=1$ or $z=-1$ there are six distinct processes for twelve equally likely route labels. The formula includes the ambiguity between labels sharing a process.

<a id="mirror-hexagram-all-inputs-first-hit-bound"></a>

**The [quarter-cycle pulse](#mirror-hexagram-first-hit-quarter-phase-catalogue) achieves $3/4$ correctness with a maximally entangled pointer. Can an arbitrary reference improve on this in one traversal?** `MODEL` The sole trigger is still the first equator hit, with one preset phase applied to the polar component. The twelve route classes are equally likely. The observer must guess one full class label and may prepare any joint pointer–reference state.

`ARGUED` Even if the plane is supplied in advance, its four full process matrices belong to one three-dimensional operator space. One matrix entry is the spectator diagonal and the other two are the opposite transfers within the plane. Acting on any one purified input produces four states spanning at most three dimensions. Their average correct-label probability is bounded by the sum of the four measurement effects' traces on that space divided by four, hence by $3/4$. Increasing the reference dimension leaves the bound unchanged. The [constructed readout](#mirror-hexagram-first-hit-quarter-phase-catalogue) attains $3/4$ on every class and therefore also maximizes worst-case correctness. Reversing both waypoints still gives the same process label.

## Two-traversal readings, input correlations and common reversal

<a id="mirror-hexagram-two-traversals-exact-order-class"></a>

**If the same unknown route can be used twice, can all twelve classes be decoded exactly beyond the [one-traversal bound of $3/4$](#mirror-hexagram-all-inputs-first-hit-bound)?** `MODEL` Send one three-dimensional pointer on each traversal. Apply the first-equator phases $+\mathrm i$ and $-\mathrm i$, where $\mathrm i$ denotes the imaginary unit. Prepare the two inputs and a reference as $\sum_{a,b}\sqrt{W_{ab}}\,|a,b\rangle|a,b\rangle_R$, indexed by the three coordinate axes. Give every diagonal pair $W_{aa}=1/12$ and each of the six off-diagonal pairs weight $1/8$. The weights sum to one. Keep the reference until the joint endpoint measurement.

`ARGUED` Within a plane give the two plane axes values $e=1,-1$ and the spectator value zero. By the [two order matrices](#mirror-hexagram-first-hit-all-ordered-classes), the four classes relative to one fixed class have input phases $\mathrm i^{m e(a)}$ for $m=0,1,2,3$. The second pulse is conjugated, so the two uses together give $\mathrm i^{m(e(a)-e(b))}$. The difference is uniform modulo four: the three diagonal cells give residue zero total weight $1/4$, the two ordered cells between the plane axes give residue two weight $1/4$, and the remaining four cells give residues one and three weight $1/4$ each. The four characters are orthogonal, so the four joint outputs in a plane are pairwise orthogonal.

Different coordinate planes implement different transpositions. Their output labels differ on every common input basis vector, and retaining the reference makes the corresponding joint states orthogonal as well. Thus one endpoint projection decodes all twelve classes when the same unknown class is used twice with calibrated phases and reference. Simultaneous reversal of the two waypoints still belongs to the same class.

<a id="mirror-hexagram-two-cut-required-input-correlations"></a>

**Are the correlated input weights in the [exact two-traversal readout](#mirror-hexagram-two-traversals-exact-order-class) necessary?** `MODEL` Keep the conjugate quarter-cycle pulses at first equator passage and allow a general parallel input. Purify it with a reference. Let $W_{ab}$ be the joint probabilities of the two pointers' coordinate labels. Perfect decoding of all twelve classes requires four mutually orthogonal joint outputs within each plane.

`ARGUED` Within a plane every relative process is diagonal in the input basis, so orthogonality depends only on $W$. Vanishing of the nonconstant Fourier coefficients is equivalent to uniformity of $e(a)-e(b)$ modulo four. For plane axes $i,j$ and spectator $k$, residue zero gives $\sum_a W_{aa}=1/4$, residue two gives $W_{ij}+W_{ji}=1/4$, and residue one gives $W_{ik}+W_{kj}=1/4$. Apply these equations in all three planes. Put $D_{ab}=W_{ab}-1/8$ for $a\ne b$. Then $D_{ab}=-D_{ba}$, and the remaining equations give $D_{ik}=D_{jk}$, $D_{ij}=-D_{jk}$ and $D_{ij}=D_{ik}$. Every off-diagonal cell is thus exactly $1/8$. The diagonal cells may be nonnegative with total $1/4$. These weights suffice when orthogonal reference labels record the input pair coherently.

Independent preparations would give $W_{ab}=p_aq_b$. Equal positive values for all off-diagonal cells force both marginals to be uniform, giving $1/9$ in each cell, incompatible with $1/8$. This proves a cross-traversal correlation requirement for this parallel readout.

<a id="mirror-hexagram-controlled-spin-lifts-common-reversal"></a>

**The [two pointer traversals](#mirror-hexagram-two-traversals-exact-order-class) identify twelve classes. How can the observer distinguish the two histories obtained by reversing both waypoints?** `MODEL` Common reversal preserves the pulsed pointer transport and sends the oriented bisector $w$ to $-w$. In a fixed spin frame the spin operations $S_w=-w$ and $S_{-w}=-S_w$ differ by an overall sign. If only the endpoint channel is available, every fixed number of channel calls with an auxiliary system gives identical statistics, since a channel is insensitive to the operator's common phase.

`ARGUED` Add a calibrated spin bypass during the first traversal. For control zero, send the spin through an identity reference arm. For control one, transport it along the unknown route. In both arms the pointer traverses the prescribed route and receives its pulse. Start the control in equal superposition and align the branch clocks and auxiliary records. For spin input $\psi$ the additional state at the end is $(|0\rangle\psi+|1\rangle S_w\psi)/\sqrt2$ and can be held alongside the pointer outputs. Once the twelve-class label has been decoded, select a representative orientation $w_0$ and apply $S_{w_0}^\dagger$ on control one. The control then reads plus for the representative and minus for common reversal. The two outcomes are orthogonal, resolving all twenty-four signed histories within the same two traversals in this reference setting. An unknown fixed bypass phase can absorb a change of orientation by shifting by $\pi$, so the result requires phase calibration.

## Rejection rates with fixed and moving zero cutoffs

<a id="mirror-hexagram-two-quarter-pulse-rh-noise"></a>

**When the [two-traversal decoder](#mirror-hexagram-two-traversals-exact-order-class) sees two imperfect pulses driven by a common zero clock, which labels can be confused?** `MODEL` Keep the ideal weights and endpoint projections, and apply the conjugate pulses $\mathrm i e^{i\delta}$ and $-\mathrm i e^{-i\delta}$ with $\delta=g\gamma$. Draw a signed zero with the [full-spectrum Poisson weights](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes). Phases preserve each plane's support, so no event moves to a different plane.

`ARGUED` Take the route starting on the $i$ axis. Group the nine input cells by $e(a)-e(b)$ modulo four. Their noise-weighted amplitude sums are
$$
\frac14,\qquad \frac{1+e^{i\delta}}8,\qquad \frac{\cos\delta}4,\qquad \frac{1+e^{-i\delta}}8 .
$$
The four in-plane readout amplitudes are the discrete Fourier transform of these entries. The label two positions from the true one has zero amplitude in every trial because the even and odd groups have equal sums. Pairing positive and negative zeros makes the two neighbors equiprobable. Put $F_1=F_\eta(g),F_2=F_\eta(2g)$. The per-trial probabilities are
$$
P_{\mathrm{correct}}=(3+4F_1+F_2)/8,\quad
P_{\text{each neighbor}}=(1-F_1)/8,\quad
P_{\mathrm{opposite}}=0,\quad P_{\mathrm{reject}}=(3-2F_1-F_2)/8 .
$$
They sum to one. The correct and rejection probabilities meet their first positive prime corner at $g=(\log2)/2$, with derivative jumps $+\eta\log2/(4Z\sqrt2)$ and its negative. The neighboring labels first meet a positive corner at $\log2$. These gain locations use the full-spectrum explicit formula. A finite zero table gives smooth readings.

<a id="mirror-hexagram-neighbor-rejection-region"></a>

**Which noise models can be checked from one gain setting in the [two conjugate-pulse experiment](#mirror-hexagram-two-quarter-pulse-rh-noise)?** `MODEL` Allow an arbitrary symmetric calibration phase $\delta$. Write $N$ for the summed probability of the two neighbors, $R$ for rejection and $X=1-\cos\delta\in[0,2]$. The port formulas give
$$
\mathbb E X=4N,\qquad \mathbb E X^2=4(3N-R).
$$

`ARGUED` The moment bounds $(\mathbb EX)^2\le\mathbb EX^2\le2\mathbb EX$ place every readout in
$$
0\le N\le\tfrac12,\qquad N\le R\le3N-4N^2 .
$$
Both boundaries are attainable. For the lower boundary take phases zero and $\pi$ with probability $2N$ on $\pi$. For the upper boundary keep the cosine equal to $1-4N$ and choose opposite phases symmetrically. Mixing the two laws at the same $N$ fills the entire interval between the boundaries. The ports therefore measure the cosine-deficit variance $4(3N-R-4N^2)$, although multiple phase laws can give the same interior probability pair. The paired zero clock obeys this feasibility test at every gain.

<a id="mirror-hexagram-only-rejection-recovers-zero-clock"></a>

**Can the observer recover the zero clock using only the rejection flag of the [two-traversal reader](#mirror-hexagram-two-quarter-pulse-rh-noise)?** `MODEL` Keep the same symmetric frequency law at every gain and set $D(g)=1-F(g)$. The rejection probability $R(g)=[2D(g)+D(2g)]/8$ is common to all twelve true route labels. The identity of a wrong neighboring label may be discarded.

`ARGUED` Solve for $D(g)=4R(g)-D(2g)/2$ and iterate to obtain
$$
D(g)=4\sum_{j=0}^{m-1}(-1/2)^j R(2^jg)+(-1/2)^m D(2^m g).
$$
The last term has magnitude at most $2^{1-m}$. With absolute error at most $\epsilon$ on every measured rejection probability, omitting the last term gives error at most $8(1-2^{-m})\epsilon+2^{1-m}$ and requires gains through $2^{m-1}g$. Exact rejection probabilities at all positive gains recover $F$. A symmetric probability law is uniquely determined by its characteristic function.

For the [full-spectrum Poisson zero clock](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes), take an integer $n\ge2$. At $g=\log n$ the fundamental and doubled frequencies sample $n$ and $n^2$. The rejection curve's right-minus-left derivative jump is $-\eta[\Lambda(n)/\sqrt n+\Lambda(n^2)/n]/(4Z)$. Both terms can be checked with the same arithmetic function. If $n$ is not a prime power the derivative is continuous there.

<a id="mirror-hexagram-rejected-fraction-small-gain"></a>

**At small gain the [two-traversal reader](#mirror-hexagram-two-quarter-pulse-rh-noise) rarely errs. Among the erroneous trials, does a fixed zero table give the same rejection share as the full zero clock?** `MODEL` Let $N$ be the total probability of either neighboring label and $R$ the rejection probability. Put $D(g)=1-F(g)$. The port probabilities give $N=D(g)/4$ and $R=[2D(g)+D(2g)]/8$. Wherever $D(g)>0$, the rejection share among errors is
$$
\frac{R}{R+N}=\frac{2+r}{4+r},\qquad r=\frac{D(2g)}{D(g)} .
$$

`ARGUED` For any symmetric phase sampling, $1-\cos(2x)=2(1-\cos x)(1+\cos x)$ implies $0\le r<4$. The upper bound is strict when $D(g)>0$ since every sample contributing positive weight has $\cos x<1$. For a fixed finite table with positive second moment $V$, $D(g)=Vg^2/2+O(g^4)$, so the rejection share tends to $3/4$ as the gain vanishes. The full Poisson-weighted paired spectrum has the small-gain cusp $D(g)\sim c_\eta |g|\log(1/|g|)$, giving $r\to2$ and a rejection share of $2/3$. The total error probabilities vanish in both cases while their internal proportions retain the effect of truncation.

<a id="mirror-hexagram-moving-zero-cutoff-crossover"></a>

**Can the [finite-table and full-spectrum rejection shares](#mirror-hexagram-rejected-fraction-small-gain) be joined by a computable limit as the zero table grows?** `MODEL` Keep signed ordinates through height $H$, normalize by their total mass $Z_H$, and fix the Poisson width $\eta>0$. Take $g\downarrow0$ with $gH\to a$ for $0<a<\infty$. Compare $g$ and $2g$ using the same table. Define
$$
J(a)=\int_0^a\frac{1-\cos u}{u^2}\,du .
$$

`ARGUED` Pairing gives $D_H(g)=1-F_{\eta,H}(g)$ as $2\eta/Z_H$ times the positive-ordinate sum $\sum_{\gamma\le H}(1-\cos(g\gamma))/(\eta^2+\gamma^2)$. The leading Riemann–von Mangoldt count is $T\log T/(2\pi)$. Restrict $u=g\gamma$ to $[\epsilon,a]$. The rescaled counting measure $g\,dN(u/g)/\log(1/g)$ converges weakly there to $du/(2\pi)$. Near zero, $1-\cos(g\gamma)\le g^2\gamma^2/2$ bounds the omitted part by $O(\epsilon)$ in the upper limit after division by $g\log(1/g)$. Take $g$ to zero and then $\epsilon$ to zero, using $Z_H\to Z$. Thus
$$
\frac{D_H(g)}{g\log(1/g)}\ \longrightarrow\ \frac{\eta}{\pi Z}J(a),\qquad
\frac{D_H(2g)}{D_H(g)}\ \longrightarrow\ r(a)=\frac{2J(2a)}{J(a)} .
$$
The rejection share among errors tends to $(2+r(a))/(4+r(a))$. As $a\downarrow0$, $J(a)\sim a/2$ gives the limit $3/4$. As $a\to\infty$, $J(\infty)=\pi/2$ gives $2/3$. Each finite positive $a$ yields a share strictly between them.

## Complete polynomial invariants for native bilateral orbits {#ou-hurwitz-native-orbit-invariants}

Let $H$ be the 24 Hurwitz units, acting bilaterally by $q\mapsto a q\bar b$ for $a,b\in H$. Simultaneous negation of the two factors gives the same action. The resulting group $\Gamma$ has order $288$. Put $P_d(q)=\sum_{h\in H}\langle h,q\rangle^d$ for $d=2,6,8,12$, and take the two degree-twelve polynomials

$$
\Delta_S=wxyz\prod_{\epsilon\in\{\pm1\}^3}(w+\epsilon_1 x+\epsilon_2y+\epsilon_3z)/2^8,\qquad
\Delta_L=\prod_{0\le i<j\le3}(q_i^2-q_j^2).
$$

Two spinors belong to one native orbit if and only if all six values agree. The same criterion applies to normalized rays because $-I\in\Gamma$. The power sum $P_6$ retains the sixth-moment reading already used above.

The short roots $H$ and the long roots $\{\pm e_i\pm e_j:i<j\}$ form the $F_4$ root system. Each reflection changes the sign of the discriminant for its own root type and preserves the other. The sign follows by crossing its reflecting hyperplane away from all other hyperplanes. The joint character is surjective onto $\{\pm1\}^2$, so its kernel in the Weyl group has order $1152/4=288$.

To identify the kernel, note that the pair of short reflections at $h$ and $1$ has bilateral action $(h,h^{-1})$. Combining these pairs and comparing with the pair for a product produces commutators in either factor. The Hurwitz commutator group is the eight coordinate units $Q_8$. The quotient $H/Q_8$ is cyclic of order three, and conjugation by $u=(1+i+j+k)/2$ cycles $i,j,k$, giving commutators that generate $Q_8$. The short reflection pairs therefore give $Q_8\times Q_8$ and the anti-diagonal in $(H/Q_8)^2$. The two long reflections with normalized axes $(1+i)/\sqrt2$ and $(1+j)/\sqrt2$ give the pair $((1+i-j-k)/2,(1-i+j-k)/2)$. Both factors are conjugates of $u$, giving the diagonal in $(H/Q_8)^2$. Together they generate all native actions inside the kernel, whose order proves equality.

The four $P_d$ are Weyl-invariant because the Weyl group permutes $H$. Their Jacobian determinant at $(1,2,3,5)$ is $329986597248000000$. They are algebraically independent, and their degrees match the four basic invariant degrees of $F_4$. The polynomial invariant theorem for reflection groups and equality of graded dimensions show that they generate the Weyl invariants $A=\mathbb R[P_2,P_6,P_8,P_{12}]$. [Exact Jacobian, reflection signs and Hilbert series](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-native-orbit-invariants.py)

Decompose a $\Gamma$-invariant polynomial by the four characters of the quotient. A polynomial transforming by the short-root sign vanishes on every short reflecting hyperplane, so their distinct linear factors divide it. After dividing by $\Delta_S$ it is Weyl-invariant. The same argument for the long-root sign and the product sign gives

$$
\mathbb R[q]^\Gamma=A\oplus A\Delta_S\oplus A\Delta_L\oplus A\Delta_S\Delta_L.
$$

This proves the six-generator invariant algebra. For orbit separation, the $P_d$ determine the Weyl orbit because polynomial invariants separate finite group orbits. If $gq=q'$ and both discriminant values agree, any nonzero discriminant forces the corresponding sign of $g$ to be positive. For each vanishing discriminant, a reflection of that type fixes $q$ and can correct its sign on the right. The corrected transformation lies in $\Gamma$. Accordingly a Weyl orbit splits into four native orbits away from both mirror sets, into two when exactly one discriminant vanishes, and into one when both vanish.

The Jacobian of the four $P_d$ is $-55987200\,\Delta_S\Delta_L$. Its determinant has degree $24$ and changes sign under every root reflection, so it is divisible by the product of the 24 reflecting factors. The constant follows from the same evaluation at $(1,2,3,5)$. At a point on exactly one reflecting hyperplane the determinant has a simple zero. The Jacobian has rank three there because rank at most two would make its determinant derivative vanish. Its kernel is the normal line by reflection symmetry. The differential of the vanishing discriminant is nonzero on this line. The six invariant coordinates therefore have full differential rank both off the mirrors and at points on a single mirror.

Degree twelve is also the least degree cap for polynomial orbit separation. Below it every invariant lies in $A$ and is constant on a whole Weyl orbit, which has four native orbits off the mirrors. At a rank-two intersection the joint reflection signs identify the exact transverse equivalence. The Weyl stabilizer is generated by the reflections through the point. For two orthogonal mirrors of different types its stabilizer is $A_1\times A_1$ and the kernel is trivial. For an $A_2$ subsystem the three mirrors have one type and the native stabilizer is the order-three rotation group on the normal plane. For $B_2$ the four mirrors alternate types and the native stabilizer is the order-two rotation group. The normal complex coordinate is identified under the corresponding rotations, with $z^3$ or $z^2$ as a separating normal coordinate in the two nontrivial cases.

The differential rank of the six readings at $q$ equals the dimension fixed by the native stabilizer. Every invariant gradient there is fixed. Conversely, let $\ell$ be a fixed covector. Multiply $\ell(x-q)$ by $\prod_{y\ne q}\|x-y\|^2/\|q-y\|^2$, using the other points of the native orbit. The gradient at $q$ is $\ell$ and vanishes at every other orbit point. Averaging the polynomial over the native group yields an invariant with gradient a positive multiple of $\ell$. Since the six coordinates generate the algebra, their differentials span the fixed covectors. Thus the mixed orthogonal case has full rank, while $A_2$ and $B_2$ lose the two transverse directions at linear order.

### Native equivalence from four squared spatial readings

Write $R_q$ for the unit spinor's spatial frame and $B_{ij}=(R_q)_{ij}^2$. The native spatial rotations are cyclic coordinate permutations with even sign flips. Thus equivalent spinors have squared matrices related by independent row and column cycles. The converse holds, including zero entries.

After the cycles, take two proper rotations $R,S$ with identical magnitudes and put the sign $S_{ij}/R_{ij}$ on each nonzero entry of their bipartite row-column support graph. Two rows can share zero, two or three nonzero columns by orthogonality. With two, their signed products have opposite signs. With three, the largest positive magnitude is the sum of the other two, so the signed product pattern is determined up to an overall sign. Therefore every four-cycle in the support graph has sign product one. A chordless six-cycle would leave two rows with just one shared column, which is impossible. Signs on edges thus factor into vertex signs, giving $S=\operatorname{diag}(r)R\operatorname{diag}(c)$. The two sign matrices have equal determinant, since both frames are proper. If both determinants are negative, negate both sign vectors to make both matrices proper. These are native even sign flips, and their lifts leave at most a central spin sign, which is also native.

The upper left $2\times2$ block of $B$ determines all other entries by the row and column sums. Four is minimal among fixed placements of squared entries. Up to arbitrary row and column permutations and transposition, triples have four shapes. Using one-based entry indices, quaternions $(2,2,2,2)$ and $(2,1,2,1)$ agree on $(11,12,13)$ and on $(11,12,23)$. Quaternions $(2,2,0,0)$ and $(2,1,0,0)$ agree on $(11,12,21)$. Quaternions $(2,2,2,1)$ and $(2,2,2,-1)$ agree on $(11,22,33)$. Each is normalized separately and no pair has equal row-column cyclic signatures. Arbitrary index permutations normalize the cyclic groups. They preserve proper frames after sign corrections, which preserve all squares. [Exact replay for all 84 placements](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-native-squared-frame-equivalence.py)

Each product $q_iq_j$ of unit quaternion coordinates is an affine expression in the signed entries of $R_q$. Pairing factors expresses the five nonradial invariant polynomials on the unit sphere with degree at most six in the signed spatial entries. This cap is least for polynomial invariant separation, since degree at most five would pull back to degree at most ten in quaternion coordinates.

### Sharp stability of the squared readings

Let $\delta$ be the smallest maximum entrywise difference of the squared matrices after row and column cycles, and let $d$ be the minimum Frobenius distance of the frames after native bilateral actions. Then $d\le C\delta^{1/3}$ for an absolute constant. The same power holds from the four-entry reconstruction since row and column sums amplify errors by only a bounded factor.

It suffices to prove the bound locally near each common limiting frame. Compactness reduces any failure to pairs with equal limiting squares. The exact sign factorization aligns these limits by fixed native sign matrices. For connected support there is at most one zero entry. Two zeros in the same row or column split off a coordinate. Two in different rows and columns force further zeros by orthogonality. The differential of the squared-entry map therefore has kernel supported on at most one entry. A rank-one variation cannot lie in the tangent space, since multiplying it by the transpose of the frame would give a nonzero rank-one skew matrix. The local inverse is Lipschitz in this case.

For a nontrivial $2\times2$ block and a single coordinate, change common axes to write the limiting quaternion as $(w,0,0,z)$ with $wz\ne0$ and nonzero frame diagonals. Nearby squared diagonals determine the four squared spin coordinates to $O(\delta)$, with the known diagonal signs. In particular $w,z$ are determined to $O(\delta)$. The squared entry $R_{13}^2=4(xz+wy)^2$ also determines $xy$ to $O(\delta)$. These data determine the rank-one tensor of $(x,y)$ to $O(\delta)$. Its vector is determined up to simultaneous sign to $O(\delta^{1/2})$. Indeed $\|uu^{\mathsf T}-vv^{\mathsf T}\|_F^2=(\|u\|^2-\|v\|^2)^2+2(\|u\|^2\|v\|^2-(u\cdot v)^2)$. The common sign flip is native.

For a signed permutation limit, change common axes to the identity and choose the lifts with positive $w$. The squared diagonals again give the squared spin coordinates to $O(\delta)$. The relation $R_{21}^2-R_{12}^2=16wxyz$ determines $xyz$ to $O(\delta)$. If all three imaginary magnitudes exceed a sufficiently large multiple of $\delta^{1/3}$ in both frames, their product signs agree and an even sign flip aligns all three. Otherwise align the other two signs by an even flip. The unmatched coordinate is $O(\delta^{1/3})$ in both frames. This proves the uniform bound via the three local cases.

For sharpness take opposite rotations of small angle $t$ about $(1,2,3)/\sqrt{14}$. Their square readings differ by $O(t^3)$, as the quadratic terms agree. A native bilateral action that can bring the frames close must fix the identity in the limit, so it acts by tetrahedral conjugation on the axis. No such rotation reverses this axis, since the distinct coordinate magnitudes would require three sign changes with no permutation. Finiteness gives $d\gg t$, excluding any exponent larger than $1/3$.

### Acute gates realize the full native equivalence relation {#ou-hurwitz-acute-orbit}

For every calibrated unit spinor $q$, each member of its native orbit is reachable in at most three of the 64 literal gates with overlap in $(0,1)$. With the stronger overlap bound $c\ge1/4$, the sharp uniform gate count is four and the elapsed time is at most $4K\log4$ for the common gate clock $-K\log c$.

Write a gate as the pair $(L,R)$ with $L=(1+\sqrt3\,l)/2$ and $R=(1+\sqrt3\,r)/2$ for unit cube diagonals $l,r$. Its overlap at $q$ is $1/4+(3/4)l\cdot R_q r$. At the root keep all literal gates for which the dot product lies in $[0,1)$. Their inverses meet the same condition. After a prefix with action $F$, a root gate $H$ is implemented by the literal conjugate $FHF^{-1}$. Conjugation by Hurwitz units preserves the real parts of both factors, and the overlap at $Fq$ equals the overlap of $H$ at $q$. The new action is $FH$.

Fix the right factor and choose a left diagonal with nonnegative dot product from each antipodal pair. If $R_qr$ is itself a diagonal, discard its antipodal pair. The remaining three choices then have dot product $1/3$ and all lie in one parity tetrahedron. Otherwise all four pairs contribute and no chosen dot is one. Three chosen left factors of the same parity have distinct quotients along two coordinate axes, since same-parity quotients belong to $Q_8$ and the original factors have real part $1/2$. If two factors of each parity are chosen, the selection is a cube face. On the face with first coordinate positive, the two same-parity pairs give quotients $k$ and $-j$. Proper signed cyclic symmetries carry this calculation to each face. [Exact finite selections](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-acute-orbit-equivalence.py)

A quotient with a shared right factor takes two literal gates. Two distinct coordinate-axis quotients and their inverses generate every element of $Q_8$ in at most two quotient steps. The same proof with a fixed left factor gives the right coordinate units. Thus any pair of coordinate units takes at most eight literal gates.

If some $R_q r$ is outside the cube diagonals, each parity tetrahedron has a vertex with strictly positive dot product, since its vertices span and sum to zero. These two gates with the same right factor have independent residues in $(H/Q_8)^2$. Each residue pair takes at most two gates, followed by an eight-gate coordinate correction. If all diagonals are preserved as a set, $R_q$ is a proper signed permutation. Write $\epsilon=1$ for preserving the diagonal parities and $\epsilon=-1$ for exchanging them. Allowed root residues lie on the line $a=-\epsilon b$. The stabilizer pairs $(qb\bar q,b)$ give the complementary residue line $a=\epsilon b$. Multiply the desired action on the right by a stabilizer element to transfer its residue to the allowed line. One gate supplies its nonzero residue and at most eight more give the coordinate correction. These words establish acute reachability on every native orbit.

To obtain the sharp bound, take the four diagonals of one parity tetrahedron on each side and form their $4\times4$ dot-product table. Its row and column sums are zero. No row or column vanishes because the tetrahedral vertices span. Each row and column therefore contains both signs. Assign either sign to a zero entry. Each entry selects a pair of inverse literal gates, with the same parity on the two sides for a positive entry and opposite parities for a negative entry. An aligned pair of diagonal lines gives dot product $\pm1$ and must be omitted. Its other entries in that row and column all have the opposite sign. If there are two aligned pairs, a proper signed coordinate permutation agrees with $R_q$ on the two nonparallel diagonals. Such permutations act transitively on ordered pairs of cube vertices with a prescribed nonparallel inner product. Agreement on two directions fixes the rotation, so all diagonal lines then align.

The finite replay checks all $22874$ sign tables with mixed rows and columns, and all $8480$ choices of such a table with one possible aligned entry omitted. The group ball of radius two contains at least $164$ of the $288$ actions in every case. Since $164>144$, it intersects each translate of its inverse, so every group action is a product of at most four selected gates. For fully aligned frames there are two native orbits, represented by $1$ and $(1+i)/\sqrt2$. Both have radius three with the same overlap threshold. Finally the normalized states with representatives $(3,3,2,2)$ and $(-3,-2,-2,-3)$ are in one native orbit, and the second has distance four from the first at this threshold. The replay checks all shorter words by breadth-first search in the fixed-root action graph. [Exact sign-table and distance replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-acute-diameter-screen.py)

For strictly acute gates, a dot-product entry of modulus less than $1/3$ adds the other inverse gate pair. Consider first a frame with no aligned diagonal. If a row or column has one sign opposite to the other three, at least one of those three entries has modulus less than $1/3$. Otherwise their common sign forces the minority entry to have modulus at least one by the zero sum. The replay checks every minimal selection of extra pairs meeting all such rows and columns and closes all cases of this type within three steps.

For a balanced sign table, there is also an entry of modulus less than $1/3$. Let $D$ be the dot-product matrix and let $J$ be the all-ones matrix. By the tetrahedral inner products, $(3D+J)/4$ is orthogonal and has row sums one. If every modulus were at least $1/3$, each row would have two entries at least $1/2$ and two nonpositive entries. Two rows with equal positive supports would have strictly positive inner product. Two with disjoint positive supports could be orthogonal only if all nonpositive entries of both rows were zero. The positive entries would then both be $1/2$ by the row sum, violating the unit row norm. Four different two-element supports on four indices cannot be pairwise intersecting. This proves the existence of an extra pair. For the $90$ balanced tables, the replay checks that any extra pair gives three-step coverage.

For exactly one aligned diagonal, signed coordinate permutations on the two sides take the aligned pair to a fixed oriented common diagonal. They preserve the palette under conjugation. The rotation about that diagonal has a cyclic $3\times3$ dot-product pattern on the other three axes, with just three signs to choose. The spinor commutes with the order-three spatial rotation about the same diagonal, so the corresponding diagonal bilateral pair is in the spinor's stabilizer. The replay checks all eight sign patterns and covers every right coset of that subgroup in three steps. The fully aligned cases already have radius three. No two strictly acute edges connect antipodal spinors, because the two overlaps at their common vertex have opposite signs. Hence the unrestricted acute bound of three is sharp.

The three-gate bound has unbounded worst-case clock cost. Normalize $q_t=(5+t,0,3,2)$ for $t>0$ small and let $g$ be the root product with addresses $(1,390,3)$. The point $q_t$ lies on exactly one $F_4$ reflecting hyperplane, so its native stabilizer is trivial by the two reflection characters. At $t=0$, the three-step ball of the root palette with overlap $c>0$, including gates with $c=1$, misses the action $g$. Therefore every acute path of at most three gates to $gq_t$ uses an edge whose limiting overlap is zero. Its overlap is $O(t)$ by the quadratic overlap formula. Conversely, the displayed root word has normalized overlaps

$$
\frac{t^2+10t+31}{t^2+10t+38},\qquad
\frac{3t+19}{t^2+10t+38},\qquad
\frac{t(t+6)}{2(t^2+10t+38)}.
$$

These give total time $K\log(1/t)+O(1)$ for fixed $K$. Together with the lower bound, this is the asymptotic minimum under the three-gate cap. The uniform four-gate clock bound stays finite on this family.

### Exact common clocks within one native orbit

Take any finite collection of ordered start and end pairs on the same native orbit. They admit native paths with a shared elapsed overlap-clock time. Use one root representative $q$ and compile paths from the several starts by the same root conjugation rule. Choose each initial path with at most four gates and overlaps at least $1/4$.

Each literal gate $H$ satisfies $H^3=1$ on signed spinors because each of its two unit factors cubes to $-1$. Replace every gate in a route by two copies of its inverse. This keeps the root action and doubles its clock contribution, since the inverse has the same overlap at $q$. After that route reaches its endpoint, append a root gate and its inverse for each original gate occurrence in every other route. These loops preserve the endpoint and contribute twice the other routes' original clock times. All routes now have exactly twice the sum of the original clock times. For two routes this takes at most sixteen gates per route and total time at most $16K\log4$. The construction preserves the prescribed signed endpoints. [Exact two-route replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-native-optimal-equal-clock.py)

Join successive unit spinors by their shorter great-circle arcs and project to the spatial frames in $SO(3)$. A closed spatial route has its winding sign determined by whether the lift ends at $q$ or $-q$. The gate replacements and return loops preserve these lift endpoints. Since the two signed endpoints are in one native orbit, one can therefore synchronize a pair of closed spatial routes with either choice of winding sign on each.

### Minimum common time for the orthogonal pair

The third-stage pair of the [split-pulse schedule](appendix-g-zero-pis-signed-pointer.md#ou-zero-pis-registered-native-steering-obstruction) has integer representatives $q=(2,5,3,16)$ and $q'=(-11,8,10,-3)$. From $q$, the word $(385,22,22,7,22)$ returns to $q$ and $(385,22,35,30030,429)$ reaches $q'$. Their overlaps, arranged in the same multiset, are $128/147$ twice, $41/42$ twice and $85/98$ once. The common elapsed time is

$$
K\log\!\left(\frac{466948881}{292628480}\right).
$$

This is the least common elapsed time over strictly acute native words from this preparation. In the $288$-action root graph, assign each allowed root gate the exact rational overlap at $q$. To maximize a path product, settle prefixes in descending order of product. Because every factor belongs to $(0,1)$, a prefix that has been settled cannot be improved by an unsettled prefix and further edges. The first settled action mapping $q$ to $q'$ has product $292628480/466948881$. The return word attains the same product, proving optimality of the pair. [Exact optimal-clock replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/hurwitz-native-optimal-equal-clock.py)

## Dark ports and observer memory on antipodal windings

<a id="mirror-arc-antipodal-winding-dark-readout"></a>

**When do opposite windings from a point on a circle to its antipode give a perfectly dark output?** `MODEL` On the unit circle let the integer $k$ label the lift from $0$ to $(2k+1)\pi$. Choose heat time $s>0$ and assign the orthogonal winding labels weights $h_k=(4\pi s)^{-1/2}\exp[-\pi^2(2k+1)^2/(4s)]$. Prepare the normalized superposition with amplitudes $\sqrt{h_k/\sum_l h_l}$, imprint the phase $e^{i\alpha(k+1/2)}$, and project back onto the prepared state. Adjacent windings acquire a relative phase $e^{i\alpha}$. The heat weights specify the preparation. [Path weights and action phases on a compact circle](ch03-s04-poisson-preparations-and-clock-readouts.md#ou-native-compact-rational-path-integral)

`ARGUED` Put $q=e^{-\pi^2/s}$. The return amplitude and probability are

$$
A_s(\alpha)=\frac{\sum_{k\in\mathbb Z}q^{(k+1/2)^2}e^{i\alpha(k+1/2)}}{\sum_{k\in\mathbb Z}q^{(k+1/2)^2}}
=\frac{\vartheta_2(\alpha/2,q)}{\vartheta_2(0,q)},\qquad P_s=|A_s|^2 .
$$

At $\alpha=\pi$, the labels $k$ and $-k-1$ have equal weights and opposite phases, so each pair cancels. This step holds for any normalizable nonnegative weights with that symmetry. For the specified heat weights, every factor in the Jacobi product apart from $\cos(\alpha/2)$ is strictly positive on the real axis and their product converges to a nonzero value. Thus the dark settings are exactly $\alpha=\pi\bmod 2\pi$, all simple zeros of the amplitude. Increasing $\alpha$ by $2\pi$ reverses the amplitude's sign and preserves the return probability. Even with common endpoints, the measurement depends on the winding preparation, the relative phases and the state used for the final projection. [NIST, Jacobi product for the second theta function](https://dlmf.nist.gov/20.5.E2)

<a id="mirror-arc-antipodal-winding-observer-memory"></a>

**If the observer remembers only the winding number modulo $d$, how much of the [antipodal half-flux dark port](#mirror-arc-antipodal-winding-dark-readout) survives?** `MODEL` Write $p_k=h_k/\sum_l h_l$. Reversibly copy $k\bmod d$ to $d$ orthogonal memory states, imprint the phase at $\alpha=\pi$, project the winding register back onto its prepared state, and ignore the memory. Amplitudes add within a residue class, and probabilities add across classes.

`ARGUED` Summing within each class and applying finite Fourier orthogonality gives the return probability

$$
P_d=\sum_{r=0}^{d-1}\left|\sum_{k\equiv r\bmod d}p_k e^{i\pi(k+1/2)}\right|^2
=\frac1d\sum_{j=0}^{d-1}|A_s(\pi+2\pi j/d)|^2 .
$$

Thus $P_1=0$, while recording parity gives $P_2=1/2$ at every heat time $s$. For any even $d$ the sum contains one angle equal to zero modulo $2\pi$, with squared amplitude one, so $P_d\ge1/d$. As $s\downarrow0$ the two shortest lifts $k=0,-1$ have limiting weights one half each. For every $d\ge2$ the return probability then tends to $1/2$.

As $s\to\infty$, even $d$ gives the limit $1/d$, while for fixed odd $d\ge3$, $P_d\sim(2/d)e^{-s/(2d^2)}$. Indeed, Gaussian Poisson summation gives

$$
A_s(\alpha)=
\frac{\sum_{n\in\mathbb Z}(-1)^n e^{-s(\alpha-2\pi n)^2/(4\pi^2)}}
{\sum_{n\in\mathbb Z}(-1)^n e^{-sn^2}} .
$$

For odd $d\ge3$ exactly two sampled angles lie at distance $\pi/d$ from the nearest multiple of $2\pi$, and the others are farther away. The specified observer memory is an orthogonal register entangled with the winding label. Each probability refers to the same final projection.

### A prime-power correction for two native-invariant frame readings {#ou-native-frame-prime-order}

For three distinct fixed primes $p_1,p_2,p_3$ and each actual positive ordinate $\gamma\le T$, put $a=\gamma\log p_1$, $b=\gamma\log p_2$, and $c=\gamma\log p_3$. Compare the spatial products

$$
R_{XYZ}=R_i(a)R_j(b)R_k(c),\qquad
R_{XYX}=R_i(a)R_j(b)R_i(c).
$$

They use the same three registered angles. The fourth-degree reading $J_4(R)=\sum_{r,s}R_{rs}^4$ is invariant under bilateral native rotations, since each factor acts by signed coordinate permutations. With independent uniform angles both mean readings are $243/128$. Haar measure on $SO(3)$ gives $9/5$, because each of the nine entries has fourth moment $1/5$.

The entire limiting law on native orbits is the same for the two schedules. The level coordinate is $R_{13}=\sin b$ for $XYZ$ and $R_{11}=\cos b$ for $XYX$. At each regular level, the left rotation about $i$ moves the chosen column arbitrarily with its fixed projection. The right rotation about the chosen column axis completes any frame with that column. Uniform $a,c$ therefore give the Haar conditional law on each level. The level density is $1/2$ on $(-1,1)$ under Haar and $1/(\pi\sqrt{1-t^2})$ for uniform $b$. The two frame densities relative to Haar are $2/(\pi\sqrt{1-R_{13}^2})$ and $2/(\pi\sqrt{1-R_{11}^2})$. Bilateral native cycling is transitive on the nine entry positions. Averaging either density over those cycles gives the same invariant density $\frac{2}{9\pi}\sum_{i,j}(1-R_{ij}^2)^{-1/2}$.

The actual zero averages with multiplicities satisfy

$$
\frac{1}{N(T)}\sum_{0<\gamma\le T}
\bigl(J_4(R_{XYZ})-J_4(R_{XYX})\bigr)
=\frac{7\log p_2}{16p_2}\frac{T}{2\pi N(T)}
 +o((\log T)^{-1}).
$$

Expand the frame entries and integrate over two of the angular variables to obtain the pure Fourier modes of the third. For either outer angle $\theta$, both schedules give $243/128+(21/128)\cos(4\theta)$. On the middle angle they give $243/128\mp(7/32)\cos(2b)+(49/128)\cos(4b)$ respectively. These are exact circular moment identities. [Fourier coefficient replay](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/native-frame-prime-order-correction.py)

Every term has a fixed frequency $u=\sum_j k_j\log p_j$. The sharp Landau formula with the imported RH gives the normalized mean at $u>0$ as $-\Lambda(e^u)e^{-u/2}T/(2\pi N(T))+o((\log T)^{-1})$, with conjugation for $u<0$. By prime factorization the main terms of all mixed frequencies vanish. In the difference the constants and outer pure modes cancel, and the middle pure difference is $-(7/16)\cos(2b)$. Its Landau term at $p_2^2$ gives the stated correction. [Sharp Landau formula](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

Degree four is the least degree of a native-invariant polynomial frame reading that separates these two means at order $(\log T)^{-1}$. Through degree three, pullback to unit spinors and the native invariant algebra give only the constant and the sextic spinor invariant. On proper frames the sextic is the permanent of $R$, up to a constant and normalization. The replay checks that all three pure-angle projections of this permanent vanish for both schedules. Its actual-zero mean is therefore $o((\log T)^{-1})$ under the same fixed-frequency Landau estimate.

### Actual prime phases near a native orbit {#ou-native-prime-orbit-small-balls}

Fix distinct primes $p_1,\ldots,p_d$. Using the critical-line location from [the frozen classical RH theorem](lean:D5/S3/Zeros/GRH.riemannHypothesis), let $\mu_T$ be the empirical law of the angular phases $\gamma\log p_j\bmod 2\pi$ on $(0,T]$, with multiplicity, let $m$ be uniform torus measure, and put $a_T=T/(2\pi N(T))$. The analytic first correction has density

$$
f(\theta)=\sum_j\log p_j\bigl(1-P_{p_j^{-1/2}}(\theta_j)\bigr),\qquad
P_r(t)=\frac{1-r^2}{1-2r\cos t+r^2}.
$$

For fixed $s>d/2$ the angular Sobolev estimate is

$$
\|\mu_T-(1+a_T f)m\|_{H^{-s}}
\ll T^{-3/4}+(\log T)^{d/2-s}.
$$

Indeed, write $L=\log T$, take $M=\lfloor L/(8\sum_j\log p_j)\rfloor$ and consider modes $0<|k|_\infty\le M$. The exponential of the positive frequency is a rational $x=A/B>1$ with numerator and denominator at most $H=T^{1/8}$. Then $\log x\ge1/(2H)$, and any retained prime power $q\ne x$ has $|\log(x/q)|\ge1/(2H^2)$. The normalized sharp Landau remainder and the nonresonant sinc term are therefore $O(T^{-3/4})$ in the whole box. Exact resonance occurs only on a pure axis and gives the corresponding Fourier coefficient of $a_Tf$. Bounded coefficients outside the box cost $O(M^{d/2-s})$ in the negative Sobolev norm. At $s=d/2+1$, pairing with a fixed test also gives $o(1/L)$, since its high-frequency Sobolev tail tends to zero. [Sharp Landau formula](appendix-c.md#the-landau-sum-with-a-sharp-height-cutoff)

For either three-prime frame schedule above, take a fixed spatial frame $R_0$ with $m_0$ distinct points in its native orbit. Let $s_0$ be its number of entries of modulus one and $D(R)=\frac{2}{9\pi}\sum_{ij}(1-R_{ij}^2)^{-1/2}$ the common orbit density. In the rotation-angle metric, the actual fraction within distance $r$ of the orbit is asymptotic to

$$
\begin{cases}
m_0s_0r^2/(36\pi),&s_0>0,\\
m_0D(R_0)r^3/(6\pi),&s_0=0
\end{cases}
\qquad (r\to0,\ r\log T\to\infty).
$$

To compute the uniform-phase mass, write a nearby frame as $R_0\exp([v]_\times)$, $|v|<r$. Normalized Haar has density $(1+O(|v|^2))/(8\pi^2)$ in these coordinates. For an entry of modulus one the Rodrigues formula gives $1-R_{ij}^2=|v_\perp|^2(1+O(r^2))$, with $v_\perp$ perpendicular to its column axis. The integral of $1/|v_\perp|$ over the ball is $\pi^2r^2$. A nonsingular term has smooth density and contributes at order $r^3$. The distinct orbit balls are disjoint at small $r$ and have equal mass under the invariant density. The identity orbit has $m_0=12$, $s_0=3$, and coefficient $1/\pi$ at order $r^2$.

For transfer to the actual phase law, the phase preimage of a regular frame ball consists locally of two ellipsoidal regions to leading order. The middle-angle derivative of the selected entry is nonzero and the two outer circles act freely on that level. For a target whose selected column is parallel to the first axis, let $b_0$ be the middle angle at that level and let $\sigma$ be the alignment sign. The ball is determined by two angular variables $u=b-b_0$ and $v=\sigma a+c-c_0$. The relative frame has angle $2\arccos|\cos(u/2)\cos(v/2)|$, by conjugating the aligned axis and multiplying the two perpendicular rotations. Thus the phase preimage is a disk to leading order in $(u,v)$ with the remaining angle free.

For a fixed relative mesh, sandwich each scaled disk or ellipsoid by boxes. An interval of length $O(r)$ has degree-$M$ Vaaler bounds with integral gap $O(1/M)$. Multiply upper bounds for boxes, and subtract the sum of individual gaps times the remaining upper bounds for a lower bound. The box integral gap is $o(r^j)$ in dimension $j=2$ or $3$ since $Mr\to\infty$. Both bounding polynomials have $L^1$ norm $O(r^j)$. Composition with the indicated angular coordinates stays in a fixed multiple of the phase frequency box, absorbed by a smaller fixed constant in $M$. The low-mode error is then $O(T^{-3/4}M^3r^j)$ and the analytic correction is $O(a_Tr^j)$. Sending the mesh size to zero after the height limit proves the stated local probabilities. [Vaaler bounds in Chapter 3](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-4-3)

## Two moments and inverse gains of orthogonal averaging

Use the [equal-mean criterion at every start](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout) to test the second moment and the stability of inversion.

<a id="mirror-arc-two-moments-all-starts"></a>

**If the same instrument records both mean and variance, can one and two orthogonal steps agree everywhere?** `MODEL` In the [experiment with a fixed readout at every start](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout), measure the endpoint with one continuous real-valued instrument $f$ and repeat the preparation to estimate its mean and variance. At each start perform separate one-step and two-step trials. If both statistics agree at every start, $f$ must be constant. Every nonconstant continuous readout thus reveals the extra step through either its mean or its variance at some start.

`ARGUED` Equality of the two means at every start gives $f=c+h$ with $h(-x)=-h(x)$ by the parity criterion for one and two equatorial averages. If the variances also agree, so do the second raw moments. Applying the same criterion to $f^2$ makes its even part constant. That even part is $c^2+h(x)^2$. If $h$ were nonzero at any point, continuity along an arc to its antipode would force a zero of $h$, contradicting a positive constant value of $h^2$. Hence $h$ vanishes. Since two moments suffice, the conclusion also applies if the full readout distributions coincide at every start.

A discontinuous direction bit behaves differently. In a fixed coordinate order, let $\sigma(x)$ be the sign of the first nonzero coordinate of a unit quaternion. Then $\sigma(-x)=-\sigma(x)$ at every point. The one-step and two-step endpoint distributions are each antipodally symmetric. At every start, both give precisely half their mass to each of $+1$ and $-1$. This sign slice gives a nonconstant instrument with identical full readout laws and shows the role of continuity.

<a id="mirror-arc-exact-triad-prime-fourth-gap"></a>

**Once three orthogonal windows are installed, which hidden axis is hardest to distinguish from a uniform sphere?** `ARGUED` In the [three-window experiment](appendix-a-native-transverse-probe-resolution.md#measurement-arc-three-windows-test-hidden-prime-axis), let $w_i$ be the squared coordinate of the hidden unit axis along window $i$, and let $p(w)=(-3+30w-35w^2)/10$ be that window's fourth-moment deviation. Read the largest absolute deviation over the three windows. Set

$$
u=\frac{11-2\sqrt{11}}{35},\qquad v=1-2u,\qquad e_*=p(u)\simeq0.01981144 .
$$

The equation $p(u)+p(1-2u)=0$ reduces to $175u^2-110u+11=0$. Its smaller root gives $p(v)=-e_*$. A coordinate with $|p(w)|<e_*$ must satisfy either $w<u$ or $1/2<w<v$. Indeed, $p$ is concave on $[u,1/2]$ with $p(1/2)>p(u)$, and on $[v,1]$ it decreases strictly from $-e_*$. At most one of the three coordinates can exceed $1/2$ because they sum to one. If all three deviations had magnitude strictly below $e_*$, their squared axis coordinates would sum to strictly less than $2u+v=1$. The axis $(\sqrt u,\sqrt u,\sqrt v)$ attains deviations $(e_*,e_*,-e_*)$.

Thus $e_*$ is the exact fourth-moment separation at the hardest orientation. Under coordinatewise absolute measurement error at most $\eta$ in each window, the sets of possible readings of the two models are disjoint for all axis orientations precisely when $2\eta<e_*$. At equality their coordinatewise midpoint for the hardest orientation is compatible with both models.

<a id="mirror-arc-one-two-orthogonal-inverse-gain"></a>

**When does orthogonal averaging suppress an error, and how much can reconstruction amplify it?** `MODEL` In the [one-step and two-step endpoint experiment](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout), write $D=(P-P^2)f$ for the difference of the mean readings at each start. Measure errors across all starts in $L^2$ for normalized spherical measure. Reconstruct an even readout with its constant term removed and a prescribed maximum even harmonic degree $N\ge2$. Each retained degree can then be recovered from $D$.

`ARGUED` In positive even degree $n$, put $\lambda_n=(-1)^{n/2}/(n+1)$. The magnitude of the multiplier for the difference of means is $a_n=|\lambda_n(1-\lambda_n)|$. The sharp forward norm is $4/9$, attained in degree two. The sharp inverse error factor is $1/\min_{2\le n\le N,\ n\ {\rm even}} a_n$. This is $9/4$ at $N=2$. For $N=4j$ or $4j+2$ with $j\ge1$, the factor is $(4j+1)^2/(4j)$. Extending from degree four to degree six therefore leaves the worst inverse error factor at $25/4$. Including degree eight raises it to $81/8$.

Indeed, for $n=4j>0$ we have $a_n=n/(n+1)^2$ and $a_{n+2}=(n+4)/(n+3)^2$. Subtracting the former from the latter over a common denominator gives numerator $4$. The first value of each pair, $n/(n+1)^2$, decreases strictly for $n\ge4$. The separate degree-two value is $4/9$, larger than every higher-degree value. Distinct degrees are orthogonal in $L^2$, so an error supported in one extremizing degree attains each bound. In this experiment the forward linear average comparison contracts perturbations. Reconstructing finer spatial variation from the difference produces an inverse error that grows with bandwidth.

<a id="mirror-arc-quarter-turn-detector-resolution"></a>

**When the one- and two-arc means nearly agree, how much directional structure can the observer's slice retain?** `MODEL` The [all-start equatorial experiment](appendix-a-native-transverse-probe-resolution.md#mirror-arc-all-starts-even-readout) gives two means at each starting point $p\in S^3$. Let $g$ be the even part of the common endpoint readout minus its spherical mean, and let $Dg=(P-P^2)g$ be the difference of the two means. Errors below are root mean squares over all starts with normalized spherical measure. For the degree-$d$ spherical harmonic component $g_d$, write $\|g\|_{H^{-1}}^2=\sum_{d\ge2}\|g_d\|_2^2/(d+1)^2$. This is the standard norm defined by $1-\Delta$ on the unit three-sphere.

`ARGUED` The mean discrepancy measures one negative derivative, with optimal bounds

$$
\frac45\|g\|_{H^{-1}}\ \le\ \|Dg\|_2\ \le\ \frac43\|g\|_{H^{-1}}.
$$

Indeed, for $d=2r$ and $n=d+1$, one-step sampling has multiplier $\lambda=(-1)^r/n$, so the magnitude of the multiplier of $D$ is $(1-\lambda)/n$. On positive even degrees the minimum and maximum of $1-\lambda$ are $4/5$ and $4/3$, attained at degrees four and two respectively. Summing the squared norms of orthogonal components gives the bounds. With only $\|g\|_2=1$ prescribed, single even harmonics of increasing degree make $\|Dg\|_2$ tend to zero.

For an instrument with a specified highest even degree, the [finite-band inverse bound](#mirror-arc-one-two-orthogonal-inverse-gain) gives the optimal factor for recovering the centered even readout from the mean discrepancy.

## Return protocols and coherent ports for two-tick gates

<a id="mirror-arc-prime-clocks-reused-trigram-returns"></a>

**When one zeta zero drives two native gate ticks, what returns to its starting value if the trigrams swap sides?** `MODEL` Use the book’s [frozen classical RH result](lean:D5/S3/Zeros/GRH.riemannHypothesis). For a positive ordinate $\gamma$ and the first twelve primes $p=2,3,\ldots,37$, record the sign $2(\lfloor\gamma\log(p)/\pi\rfloor\bmod2)-1$. Group the primes in increasing order in triples to obtain four trigram rotors $L,R,U,V$. Three signs $(a,b,c)$ encode $(1+ai+bj+ck)/2$. Start at $q=1$ and apply one [native bilateral gate](appendix-a-complementary-calibration-design.md#mirror-arc-native-fractional-clock-gate-law) $q\mapsto lqr^{-1}$ per tick. Use $(L,R)$ first. Test three returns in order: the projective endpoint is in the four-element identity coset $H$, the projective endpoint is $[1]$, and the signed spinor is $+1$. Each gate takes one tick of the program clock.

| Second address | Three return counts among 4096 equally weighted tuples | Three return counts for the first 128 positive ordinates |
| --- | --- | --- |
| $(U,V)$ | $1536,\ 384,\ 240$ | $48,\ 11,\ 6$ |
| $(L,V)$ | $1024,\ 256,\ 64$ | $35,\ 10,\ 1$ |
| $(L,R)$ | $2048,\ 512,\ 512$ | $62,\ 11,\ 11$ |
| $(R,L)$ | $4096,\ 1024,\ 1024$ | $128,\ 24,\ 24$ |

`ARGUED` For the first count column enumerate all $8^4$ tuples, including unused rotors. With second address $(A,B)$ form the integer quaternion $W=(2A)(2L)\overline{(2R)}\,\overline{(2B)}$. The output is $W/16$. The three tests require, respectively, exactly one nonzero coordinate of $W$, three zero imaginary coordinates, and $W=(16,0,0,0)$. For the second count column use the first 128 positive ordinates in increasing order with analytic multiplicity as the loop inputs. At 128-bit working precision `acb.zeta_zeros(1, 129)` encloses ordinates 128 and 129 on opposite sides of 284 and certifies a unique integer in each floor operation above. By [joint equidistribution of the prime clocks](appendix-g-finite-clock-calibration.md#mirror-arc-proper-time-prime-snapshot-probability), these address cells are products of half-period intervals with boundaries of zero measure. The counts divided by 4096 therefore also give limiting frequencies along the positive zeros. [Zero enclosure routine](https://python-flint.readthedocs.io/en/latest/acb.html#flint.acb.zeta_zeros)

Swapping addresses gives the commutator $RLR^{-1}L^{-1}$. The three cosets form the abelian group $A_4/H$, so the coset always returns. The signed spinor returns to $+1$ precisely when the trigrams commute, which requires parallel imaginary vectors. For every $L$ exactly two of the eight choices for $R$ qualify. A return to $-1$ would require anticommutation. As both real parts equal $1/2$, this would force opposite imaginary vectors, in which case their product is $1$. Projective and signed identity thus coincide for the swapped protocol. Its coset closes on every input, while the spinor closes on one quarter of the equally weighted inputs.

From the experiment repository root, run `python3 experiments/ch39-omega-research/replay/trigram-prime-clock-returns.py` to reproduce the three return counts for each two-tick protocol, every conjugate-endpoint difference vector, and the minimum gap attained by the optimal one-axis probe. To replay the first 128 positive zero rows and enclose the two mean return probabilities under smooth sign sampling, install `python-flint==0.8.*` and append `--zeros` to the command. The calculation uses 128-bit interval arithmetic. [Replay source](https://github.com/the-omega-institute/trureturing-experiments/blob/9403463037979b584a1bdd30331b23ac304d3377/experiments/ch39-omega-research/replay/trigram-prime-clock-returns.py)

<a id="mirror-arc-swapped-gates-dark-port"></a>

**When every path takes two ticks, can all 64 addresses cancel at one detection port?** `MODEL` Use the spinor $C(L,R)=RLR^{-1}L^{-1}$ from the [swapped-address protocol](#mirror-arc-prime-clocks-reused-trigram-returns). Give each row its own orthogonal address label $|j\rangle$. Assign orthogonal computational register labels $|C_j\rangle$ to the seven possible endpoints $1,\pm i,\pm j,\pm k$. Prepare $N$ rows with equal amplitudes, assign path phases $w_j=\pm1$, and form $N^{-1/2}\sum_j w_j|j\rangle|C_j\rangle$. Project the address register onto its uniform state $N^{-1/2}\sum_j|j\rangle$, counting a successful projection as a detection. The uniformly weighted address table has $N=64$. In a zero-driven preparation each positive ordinate keeps its own row label, including rows that select the same address.

`ARGUED` Let $n_q$ count the rows ending at $q$ and put $b_q=\sum_{j:C_j=q}w_j$. The unnormalized successful amplitude is $\sum_q(b_q/N)|q\rangle$, giving detection probability $\sum_q b_q^2/N^2$. Bypassing the address projection and reading just the endpoint instead gives probability $n_q/N$ for $q$. Even with equal gate durations along all paths, these readings depend on how the experiment treats the address record and the path phases.

Order the labels as $(1,+i,-i,+j,-j,+k,-k)$. Quaternion multiplication over the 64 addresses gives $n_q=(16,8,8,8,8,8,8)$. With all phases positive the address projection succeeds with probability $5/32$. Among successes the endpoint equals $1$ with probability $2/5$. Now take $w_j$ to be the product of the six signs in the imaginary coordinates of the two trigrams. All seven $b_q$ vanish, giving a dark port. This can be checked in the same enumeration by adding the sign product of each trigram pair to the bin for its commutator.

For the addresses chosen by the first six primes at the first 128 positive ordinates, $n_q=(24,16,25,21,18,9,15)$. The sign-product weights give $b_q=(-2,6,-1,-1,2,1,-9)$ and detection probability $1/128$. All-positive phases give $79/512$. This finite path sum specifies its amplitudes, phases and projection. Relating its readout to a spacetime detector would require a physical implementation of those operations.
