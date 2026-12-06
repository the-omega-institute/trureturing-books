# Recovering Native Path Mixtures from Clocks and Phases

The midpoint instrument and literal bilateral alphabet are described in the [common native readout](appendix-g-s-arc-common-native-readout.md).

## Detecting an idle midpoint in an unknown mixture of native paths

`MODEL / ARGUED` Use the one-gate versus two-gate equal-endpoint experiment with its independently mounted midpoint probe. Allow a probability mixture on the 65 alternatives, consisting of idle and all 64 possible first bilateral gates. The data at an analyzer are complete scalar projection laws of this mixture, measured by their phases at common frozen ordinates. In the signed model the midpoint spinors have their actual signs. In the projective model use absolute scalar overlaps.

Let $H$ be the 24 signed Hurwitz units and choose the 12 unoriented Hurwitz analyzer axes in the projective setting. A first gate acts as $T_{a,b}(q)=a q\bar b$, where $a,b$ are the eight positive-scalar half-units. Its pullback sends a probe axis $x$ to $\bar a x b$, which is again in $H$. Thus each native analyzer law is obtained by summing the unknown gate probabilities according to the pulled-back axis. For a probe $v$ with all the signed overlaps against $H$ distinct, the resulting laws determine precisely the matrix
$$
K=\sum_{g=0}^{64}p_g K_g
$$
on $H$, where $K_g$ is the permutation matrix of the pullback by gate $g$ and $K_0=I$. The analogous projective law gives the matrix on $H/\{\pm1\}$ when the twelve absolute overlaps are distinct. The integer probe $v=(1,2,4,17)$ has squared norm $310$, even coordinate sum, and permits every gate in the prefix test. Its native absolute-overlap values are the twelve distinct numbers
$$
\{1,2,4,5,6,7,8,9,10,11,12,17\}/\sqrt{310}.
$$
Its signed overlaps also distinguish the 24 signed axes.

The exact ranks of the native observation operators on the 65 mixture weights are 58 for signed analyzer laws and 40 for projective laws. These ranks are independent of the probe whenever the corresponding native overlaps are distinct. Indeed the observation operator is the fixed integer incidence matrix whose column $g$ is the vectorization of $K_g$. Forming these matrices using the integer doubled Hurwitz units and performing exact rational elimination gives ranks $58,40$, respectively, with gate-only ranks $57,39$. The kernels are therefore of dimensions seven and twenty-five. Since the mass sum is among the measured row sums, the kernels lie in the zero-mass subspace. Small positive and negative perturbations of a full-support gate distribution give genuine different probability mixtures with identical native analyzer laws.

Nevertheless the idle probability is determined even by the projective data. Identify $H/\{\pm1\}$ with $A_4$, and let $P$ be the orthogonal projection onto functions constant on the three cosets of the normal Klein four subgroup. Its entries are $1/4$ for two axes in the same coset and zero otherwise. For the identity action, $\operatorname{tr}(I-P)=9$. For a gate, the two trigram rotors project to nonidentity three-cycles in $A_4$. If they belong to the same quotient coset, they are conjugate and the bilateral action $x\mapsto a^{-1}xb$ fixes exactly three points, since the centralizer has size three. Its induced action on the three quotient cosets is the identity, so $\operatorname{tr}K_g=\operatorname{tr}(P K_g)=3$. If the two rotors belong to different cosets, the induced quotient action is a nontrivial cycle and neither trace has a fixed point contribution. In either case $\operatorname{tr}((I-P)K_g)=0$. Thus
$$
p_{\rm idle}=\frac{\operatorname{tr}K-\operatorname{tr}(PK)}9.
$$
This recovers the probability of the single-gate route being idle at the intermediate sample under the stated common external schedule, even if the distribution among the 64 first-gate labels is unknown and nonidentifiable.

### Finite phase measurements of the idle mixture weight

For the explicit probe above, each projective analyzer law is supported on the same twelve integer-grid values $x_j=j/\sqrt{310}$ with $j\in J=\{1,2,4,5,6,7,8,9,10,11,12,17\}$. Let $c$ be the difference of two such row distributions and $F(u)=\sum_{j\in J}c_j e^{iux_j}$. At the equally spaced target frequencies $u_r=2\pi\sqrt{310}\,r/18$, discrete Parseval gives
$$
\|c\|_2^2=\frac1{18}\sum_{r=0}^{17}|F(u_r)|^2.
$$
The coordinates can be viewed as an 18-vector with zeros at the missing grid points. By periodicity and real coefficients it suffices to take targets $r=1,\ldots,9$, with zero-frequency defect known to be zero. Let $G$ be the fixed upper gap bound of the frozen positive ordinates, augmented by their negatives and zero. For each target choose a positive actual scaled ordinate $w\gamma_r$ within $Gw$, at sufficiently small $w$. The derivative of $F$ is bounded by $\sqrt3\|c\|_2$ on the real line, because $\sum_{j\in J} x_j^2=3$. If the actual selected phase defects are uniformly at most $\delta$, Parseval and the triangle inequality yield
$$
\|c\|_2\le\delta+\sqrt3 Gw\|c\|_2,\qquad
\|c\|_2\le\frac{\delta}{1-\sqrt3 Gw}
\quad(\sqrt3 Gw<1).
$$
No interpolation error floor occurs in this finite discrete estimate. For each row the coefficient vector of $I-P$ has one $3/4$, three $-1/4$'s and zeros elsewhere, with Euclidean norm $\sqrt3/2$. Consequently the two candidate idle probabilities obey
$$
|\Delta p_{\rm idle}|
\le\frac{2\sqrt3}{3}\frac{\delta}{1-\sqrt3 Gw}.
$$
Thus twelve native projective analyzers and nine selected positive ordinates per analyzer suffice for a finite comparison of the idle-route weight, with highest ordinate at most $(\pi\sqrt{310}+Gw)/w$. Exact phase agreement gives exact equality of that weight while leaving the proved gate-mixture kernel. Both the native finite geometry and the common spectral phase calibration enter the bound.

### Recovering the conditional mixture for a registered terminal gate

When the terminal signed operator is known, the admissible midpoint choices shrink to eleven. For a target $T_{a,b}$, there are ten two-step factorizations with the same full signed operator. On either side, three first trigrams can be followed by a second trigram to make the positive target rotor, and one makes its negative. The two sides must use a common sign, giving $3^2+1^2=10$ first-gate possibilities. Together with idle these define eleven columns of the 65-column incidence operator for every registered target.

In this conditional problem all eleven mixture weights can be recovered using native analyzer laws. Number the axes by $0,1,2,3$ for the four positive coordinate units and $4,\ldots,11$ for the half-coordinate units $(1,s_1,s_2,s_3)/2$ in lexicographic order of the sign triple. Require a single fixed analyzer set that works for all 64 registered targets. The exact minimum is three axes for signed laws and four for projective laws. The signed set $(0,4,5)$ and projective set $(0,1,4,5)$ attain these bounds. Exact enumeration of the incidence ranks over the axis subsets and all terminal targets gives 48 universal signed triples and 288 universal projective quadruples. No smaller fixed set is universal. For both displayed sets, the eleven-column restricted incidence matrix $C_T$ satisfies
$$
C_T^{\mathsf T}C_T\succ \frac3{10}I_{11}
$$
for every registered target $T$, as verified by exact rational elimination and positive pivots in the shifted Gram. This uniform certificate bounds the inverse gain for arbitrary conditional mixtures.

For the projective set keep the nine-frequency DFT measurement on each axis from the preceding section. If the phase discrepancies at all selected ordinates have modulus bounded by $\delta$, the four row-distribution errors together have Euclidean norm at most $2\delta/(1-\sqrt3Gw)$. Applying the certified restricted Gram gives
$$
\|\Delta p\|_2\le2\sqrt{10/3}\,
         \frac{\delta}{1-\sqrt3Gw}.
$$
Thus 36 selected positive phase readings suffice for stable recovery of all eleven conditional weights. For signed laws, the 24 values are $\{\pm j:j\in J\}/\sqrt{310}$, and the analogous DFT uses the 35-point integer grid $-17,\ldots,17$. Its seventeen positive frequencies, mass zero and conjugate values determine the row distribution. The sum of squared support values is six, so the perturbation estimate uses derivative constant $\sqrt6$. With the three signed axes, it gives
$$
\|\Delta p\|_2\le\sqrt{10}\,
          \frac{\delta}{1-\sqrt6Gw}
$$
using 51 selected positive phase readings. Both estimates are for the specified known-terminal mixture model and require the indicated positive denominators.
