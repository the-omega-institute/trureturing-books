# Chapter 2 Dual Quaternion Clocks, Non-Commutative Inverse Spectra, and Zero-Driven Haar Integration {#sec-ou-ch02}

[Chapter 1](ch01-behrend-shell-and-frequencies.md) laid bare the static arithmetic chassis of the 19-point Behrend shell: $19$ integer vertices, $135$ edges, $529$ triangles, and $22$ rationally independent frequencies. As long as clock phases live on the ordinary complex unit circle $e^{i\theta} \in \mathrm{U}(1)$, however, every phase factor commutes with every other—traversing edge $A$ then edge $B$ is indistinguishable from traversing $B$ then $A$. Yet the very heartbeat of weak $\mathrm{SU}(2)_L$, strong $\mathrm{SU}(3)_C$, and three-dimensional spinor transport is **non-commutativity**.

This chapter therefore pushes the shell into non-commutative territory. When we promote the phases carried on the two clock-edge families ($d^2 = 724$ and $d^2 = 804$) from complex numbers to a **pair of unit quaternion clocks $(U, V) \in \mathrm{Sp}(1)^2$**, three sharp questions immediately confront us:

1. **Can a spectrum hear non-commutativity?** Handed only the full eigenvalue list (with multiplicities) of a two-component shell operator—with the internal quaternion axes hidden—can you uniquely reconstruct $(U, V)$ up to simultaneous conjugation? Can finitely many real determinant probes achieve global injectivity?
2. **Can Riemann zeros execute gauge-group integration?** Without a single pseudo-random number generator, can the $22$ rationally independent shell frequencies of Chapter 1, driven solely by positive Riemann zero ordinates $\gamma$, reproduce exact Haar integrals across the entire Standard Model gauge group $\mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3)$ as unweighted averages over a density-optimal zero subsequence?
3. **Where does an arithmetic integrator end and physical dynamics begin?** When we extend zero-driven sampling to interacting two-dimensional area laws and finite Wilson-loop diffusion tests, where does subsequence density collapse super-exponentially, and how sharply does equal-coupling diffusion collide with $1\,\mathrm{TeV}$ experimental inputs?

## 2.1 Dual Quaternion Clocks, the Bargmann–Gram Body, and Free-Group Rigidity {#sec-ou-2-1}

Two unit quaternions $U, V \in \mathrm{Sp}(1) \cong \mathrm{SU}(2)$ carry six real parameters, yet spectral observables depend only on their **simultaneous conjugacy class** $(U, V) \mapsto (g U g^{-1}, g V g^{-1})$. Quotienting by $\mathrm{SO}(3)$ conjugation leaves exactly three invariants: three real half-traces. We record this geometry together with the four-angle zero selection rule in our central definition.

::: {.definition #def-ou-ch02-dual-clocks title="Dual Quaternion Clocks, Commutator Defect, and Four-Angle Zero Selection"}
Let $U = x + \mathbf{u}$ and $V = y + \mathbf{v}$ be two unit quaternions ($x, y \in [-1, 1]$ real parts, $\mathbf{u}, \mathbf{v} \in \mathbb{R}^3$ pure imaginary parts with $x^2 + |\mathbf{u}|^2 = y^2 + |\mathbf{v}|^2 = 1$). Define their three simultaneous-conjugation-invariant half-traces and their **commutator defect** $E$ by

$$
x := \operatorname{Re} U, \qquad y := \operatorname{Re} V, \qquad z := \operatorname{Re}(UV^{-1}) = xy + \mathbf{u}\cdot\mathbf{v},
$$

$$
E := 1 + 2xyz - x^2 - y^2 - z^2 = |\mathbf{u}\times\mathbf{v}|^2 \ge 0.
$$

In the standard two-dimensional complex representation, $x, y, z$ are matrix half-traces, and the group commutator and additive commutator satisfy the exact identities

$$
\operatorname{Re}(UVU^{-1}V^{-1}) = 1 - 2E, \qquad |UV - VU|^2 = 4E.
$$

The admissible domain $\{(x, y, z) \in [-1, 1]^3 : |z - xy| \le \sqrt{(1 - x^2)(1 - y^2)}\}$ is a compact three-dimensional convex body of Euclidean volume $\pi^2 / 2$ whose boundary is precisely the commuting locus $E = 0$.

On the 19-point Behrend shell of [@def-ou-ch01-behrend-shell], for each positive Riemann zero ordinate $\gamma > 0$, retain the dual-clock angles $p := (\theta_{724} - \theta_{244})\gamma$ and $q := (\theta_{804} - \theta_{244})\gamma$, introduce a third relative-axis angle $v := \theta_{12}\gamma$ from the **shortest native arc** $d^2 = 12$, and define

$$
U(\gamma) := \cos p + \mathbf{i}\sin p, \qquad V(\gamma) := \cos q + (\mathbf{i}\cos v + \mathbf{j}\sin v)\sin q.
$$

Using the fourth native chord $d^2 = 200$, define the fractional selection angle $u := \{\theta_{200}\gamma / (2\pi)\} \in [0, 1)$. The parameter-free **Haar zero selection rule** retains all actual positive Riemann zeros satisfying

$$
u < \sin^2 p\,\sin^2 q\,|\sin v|.
$$

:::

If an observer retains only the antipodal class of each unit quaternion, write $P_a=aa^{\mathsf T}$ for its rank-one projector in a common real four-dimensional frame. This connects the two-axis Hopf readout in Quantum Geometry §38.18 to the dual-clock comparison. With $e=\mathbf 1$ as the common reference, the pairwise readings $\operatorname{tr}(P_eP_U)$, $\operatorname{tr}(P_eP_V)$ and $\operatorname{tr}(P_UP_V)$ are $x^2,y^2,z^2$, respectively. They come from one Frobenius Gram kernel. The triple reading

$$
\operatorname{tr}(P_eP_UP_V)=xyz
$$

is invariant under changing the sign of any representative. These four readings recover the commutator deficit by $E=1+2xyz-x^2-y^2-z^2$.

Use $U=(1+i+j+k)/2$ from the Taiji gate dictionary and take $V_+=(1+i+j-k)/2$ or $V_-=\bar U$ as the second clock. Both pairs give the squared readings $(1/4,1/4,1/4)$. Their triple readings are $1/8$ and $-1/8$, giving $E=1/2$ and $E=0$, respectively. Given only the three squared readings, any estimate has worst-case error at least $1/4$ on these two inputs. The same bound is attainable over the entire exact readout model. Write $S=x^2+y^2+z^2$ and $p=|xyz|$. Both signs are feasible exactly when $1-S-2p\ge0$, the determinant condition for the unit-diagonal three-by-three Gram matrix. In that case $S\ge3p^{2/3}$, so $3p^{2/3}+2p\le1$ and $p\le1/8$. The midpoint of the two deficits $1-S\pm2p$ has error at most $2p\le1/4$. If only one deficit is feasible, return that value. If the observables supply the projectors in a common calibrated frame and the reconstructed rank-one orthogonal projectors have Frobenius errors at most $\eta_e,\eta_U,\eta_V$, then the recovered $E$ has error at most $(\eta_e+\eta_U+\eta_V)/\sqrt2$. With two vectors fixed, the Schur complement expresses $E$ as their two-vector Gram determinant times the squared distance of the third vector from their span. When only the third projector varies, the two possible nonzero eigenvalues of the projector difference are $\pm\eta/\sqrt2$, where $\eta$ is the Frobenius error of that replacement. The projector onto the orthogonal complement has quadratic values between $0$ and $1$ on both unit eigenvectors, so the squared distance changes by at most $\eta/\sqrt2$. Replacing each projector in turn gives the stated bound. Two fixed orthogonal vectors and a third moving from their orthogonal complement into their span attain the coefficient. The calculation applies to the supplied rotors independently of classical RH.

To distinguish the two spinors $j,-j$ behind a single projector, place one signed reference in the $(1,i)$ plane and one in the $(j,k)$ plane. Read their overlaps with a spinor $x$ as $(1+w\cdot x)/2$. The first reference is perpendicular to $j$, giving probability $1/2$ for either sign. Start the second at $(j+3k)/\sqrt{10}$. Its two probabilities differ by $1/\sqrt{10}$. Choose a positive ordinate $\gamma$ of a zero on the critical line and turn each reference through $\gamma t$ in its plane. At $\gamma t=\arctan(1/3)$ the second reference points along $k$. Both instruments now read $1/2$ for either spinor. Recording the clock phase lets us turn the references back through the same angle and recover the original separation. [Hand derivation and replay for the 24 Hurwitz outputs](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265215821)

Four traces give the same comparison when the observables are rotation matrices. Suppose the reference and both clocks are represented by $T_e,T_U,T_V$ in a shared pair of input and output frames. Set $X=T_e^{-1}T_U$ and $Y=T_e^{-1}T_V$. The output frame cancels in the relative matrices, and changing the input frame simultaneously conjugates $X,Y,XY^{-1},XY$. Applying $a(R)=(1+\operatorname{tr}R)/4$ to these matrices gives $x^2,y^2,z^2,w^2$, where $w$ is the real part of the product of the two relative quaternions. Quaternion multiplication gives $z+w=2xy$, hence

$$
xyz=x^2y^2+\frac{z^2-w^2}{4},
\qquad
E=1-x^2-y^2-\frac{z^2+w^2}{2}+2x^2y^2 .
$$

The first three traces agree for the two Taiji rotor pairs above. The fourth reading $w^2$ is $0$ for one pair and $1$ for the other. For reconstructed matrices in $\mathrm{SO}(3)$ with Frobenius errors $\delta_e,\delta_U,\delta_V$, the defect error is at most $(\delta_e+\delta_U+\delta_V)/(2\sqrt2)$. The Frobenius distance between rotation matrices is twice that between the corresponding rank-one projectors. Taking $(e,U,V)=(1,i,j)$ and replacing $V$ by $i$ changes the defect by $1$ and the only perturbed rotation by $2\sqrt2$, attaining the coefficient.

The four scalars also test whether the clocks are compatible with a common reference. Write the readings in order as $(a,b,c,d)$, set $p=ab+(c-d)/4$, and write the deficit above as $E(a,b,c,d)$. A point of the cube $[0,1]^4$ comes from an ordered rotation pair exactly when it satisfies both conditions

$$
p^2=abc,\qquad E(a,b,c,d)\ge0 .
$$

The first follows from $p=xyz$. The second requires a nonnegative Gram determinant for $1$ and the two unit quaternions. Conversely, if $ab>0$, take $x=\sqrt a$, $y=\sqrt b$, and $z=p/\sqrt{ab}$. Then $z^2=c$ and $(2xy-z)^2=d$. If $ab=0$, then $p=0$ and $c=d$, so take $x=\sqrt a$, $y=\sqrt b$, and $z=\sqrt c$. The three-by-three Gram matrix has order-two principal minors $1-a,1-b,1-c$ and determinant $E$. It is therefore positive semidefinite. Three unit vectors in real four-space realize it, with the first chosen to be $1$. Each reading also determines a simultaneous conjugacy class. The squared half-traces and their triple product align the signs of the two sets of lifts. The imaginary vector pairs then have identical Gram data and span at most two dimensions, so one proper rotation can align them. [Derivation of the orbit and global error bound](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7265153816)

If the Euclidean error of the raw readings is at most $\eta$, choose a closest feasible reading. Compactness gives existence, and the corrected reading is within $2\eta$ of the true one. The recovered conjugacy class has error $O(\eta^{1/3})$ in the minimum product Frobenius distance between the rotation pairs under common conjugation. The cube-root order is globally sharp. Take the feasible half-traces $(h,h,h)$ and $(h,h,-h)$ for $0<h\le1/4$. Only their fourth readings differ, by $8h^3$, while the classes are at distance at least $2\sqrt2\,h$. Their midpoint can therefore arise from either pair under the same noise budget. To recover $E$ alone, clip each raw reading to $[0,1]$ and evaluate the polynomial. Clipping cannot increase the distance to the true reading, and $\|\nabla E\|_2\le\sqrt{5/2}$, giving error at most $\sqrt{5/2}\,\eta$. These bounds apply to rotation readings in a common frame independently of classical RH and AXIOM-Ω.

The same reading applies to the bilateral operators $H_{a,b}(q)=a q\bar b$ of Quantum Geometry §38.18. For an ordered pair $X=H_{U_L,U_R}$, $Y=H_{V_L,V_R}$, take four adjoint rotation traces on each side. Negating either $X$ or $Y$ preserves all eight readings. Deciding whether two ordered pairs can be aligned by a common proper four-dimensional frame change also requires comparing these central signs. Write $(x_s,y_s,z_s)$ for the signed half-traces on side $s$, and use the ordinary complex numbers

$
C_s=(x_s+i y_s z_s,\ y_s+i x_s z_s,\ z_s+i x_s y_s),
\qquad Z_j=C_{L,j}\overline{C_{R,j}}\quad(j=1,2,3).
$

Changing the lift signs of $X,Y$ by $(\epsilon,\delta)$ multiplies the corresponding entries on both sides by $\epsilon,\delta,\epsilon\delta$, respectively, so each $Z_j$ is invariant. A central sign change of the operators themselves can be implemented in one side only, and the three $Z_j$ then carry those same signs.

With the eight traces fixed, the signed half-traces on each side differ at most by this sign action. Conjugation preserves the half-traces, and identical Gram data for the two imaginary vectors give a proper rotation aligning them. Thus a sign change can be realized by conjugation on one side exactly when it fixes every nonzero half-trace there. A sign factor is constrained on that side exactly when its own half-trace is nonzero or the other two are both nonzero. These are precisely the conditions for the corresponding $C_{s,j}$ to be nonzero. Sign changes that either side can absorb give the same four-dimensional conjugacy class. The jointly constrained factors are the ones detected by the nonzero $Z_j$. There are zero, one, or three such factors, leaving one, two, or four conjugacy classes, respectively. [Full sign criterion and error calculation](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7265963148)

For example, set $U_L=V_R=i$ and $V_L=U_R=(1+i+j+k)/2$. The four ordinary traces $\operatorname{tr}X,\operatorname{tr}Y,\operatorname{tr}(XY^{-1}),\operatorname{tr}(XY)$ are $(0,0,1,1)$ for both $(X,Y)$ and $(-X,-Y)$, while the signs of $Z_1,Z_2$ reverse. With the eight traces held fixed and Euclidean noise in the three complex readings, nearest-class recovery is guaranteed for noise strictly below half the minimum class separation. For two classes this is the only nonzero $|Z_j|$. For four classes every nontrivial sign change reverses exactly two entries, so the radius is the square root of the sum of squares of the two smallest $|Z_j|$. At that radius a midpoint between two class readings makes them indistinguishable. This finite comparison in the calibrated bilateral rotation model is independent of RH and AXIOM-Ω.

When all the readings carry noise, one can keep the eight normalized adjoint traces, add the three products $x_Lx_R$, $y_Ly_R$, $z_Lz_R$, and read the real and imaginary parts of the ordinary complex number

$
W=(x_L+i x_R)(y_L+i y_R)(z_L+i z_R).
$

This gives thirteen real readings. Each lift-sign change affects two of the three complex factors, so their product is invariant. The first eleven readings determine the rank-one Gram matrix of each real two-vector $(x_L,x_R)$, $(y_L,y_R)$, $(z_L,z_R)$. Let $0<\delta\le1$ be the Euclidean distance between the complete readings. Each rank-one matrix has error $O(\delta)$, so independent sign alignments give vector errors $O(\sqrt{\delta})$. An odd alignment reverses $W$ for one state. If each factor has magnitude greater than a sufficiently large constant times $\delta^{1/3}$, the aligned products differ by less than half the original product magnitude. The two original $W$ readings would then differ by more than $\delta$, contradicting the distance of the complete readings. Thus an odd alignment can be corrected by reversing a factor of size $O(\delta^{1/3})$. At zero discrepancy any required reversal has a zero factor.

The resulting common lift signs give errors $O(\delta^{1/3})$ in the six signed half-traces. On each side the imaginary Gram matrix also has its trace and determinant controlled directly by the four squared readings. The positive two-by-two square root carries the estimate to the two imaginary vectors in a common plane, including at a rank loss. When the Gram trace is small the signed half-traces stay away from zero, giving the stronger scalar estimate needed there. The two proper plane alignments lift to a common four-dimensional conjugation. In the minimum product Frobenius distance over such conjugations, the orbit error is $O(\delta^{1/3})$. For an arbitrary noisy reading with Euclidean error at most $\eta$, any nearest feasible reading is within $2\eta$ of the truth.

For the matching lower bound, use half-traces $(h,h,h)$ on both sides of one state and $(h,h,-h)$ on both sides of the other, with $0<h\le1/4$. The fourth squared reading on each side changes by $8h^3$, and $W$ changes by magnitude $4\sqrt{2}h^3$. The thirteen readings are therefore $4\sqrt{10}h^3$ apart, while the four-dimensional orbit distance is at least $2h$. Their reading midpoint is compatible with both states at half the reading separation. The optimal worst-case orbit error has order $\eta^{1/3}$. This comparison uses calibrated quaternion rotations and holds independently of RH and AXIOM-Ω. [Derivation and exact checks](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7266058607)

The shortest native arc sets the axis angle $v$. How short can the edges be if changing their transport is to shift the two scalar clock phases? Fix the background edge transports at unit charge, allow rephasing at every vertex, and let $D$ bound the squared chord length of any edge that can be changed. Vertex phases cancel in the phase product around a cycle. For $D<372$ neither clock can shift (the shortest chords have squared length $12$). For $372\le D<724$ the two clocks must shift by the same angle, which can be chosen freely, and for $D\ge724$ they can shift independently. At the same unit charge, the two positive zeta zeros used in [Chapter 7](ch07-chiral-three-generations.md) give unequal clock shifts, so the minimum bound is $724$ and at that bound exactly $42$ undirected shell edges need to change in an optimal realization. [Cycles and the minimum number of edge changes](https://github.com/the-omega-institute/trureturing-experiments/blob/78d69c0ea72a7e4e1b8b63562031d5bf35e5e655/experiments/ch39-omega-research/replay/%E5%8D%81%E4%B9%9D%E7%82%B9%E5%A3%B3%E4%B8%A4%E9%92%9F%E8%81%94%E7%BB%9C%E7%9A%84%E5%B1%80%E9%83%A8%E5%BC%A6%E9%95%BF%E9%98%88%E5%80%BC.md)

**Edge changes at the critical chord length (hand derivation, `ARGUED`).** The minimum can also be computed for every target pair of clock shifts. Write $\alpha,\beta$ for the shifts on the $724$ and $804$ edge classes, and put $\delta=\alpha-\beta$. Angles are taken modulo $2\pi$. At the bound $D=724$, the exact counts are

| Target condition | Fewest undirected edge changes |
| --- | ---: |
| $\beta=\delta=0$ | $0$ |
| $\beta=0$ and $\delta\ne0$ | $6$ |
| $\delta=0$ and $\beta\ne0$ | $36$ |
| $\beta=\delta=\pi$ | $40$ |
| All other points with both $\beta$ and $\delta$ nonzero | $42$ |

At the double half turn, bundles between the three main components favor a half turn between their endpoints. Giving exactly one main component that phase saves more edges there than it costs on edges to the singletons, lowering the optimum from $42$ to $40$. For the Chapter 7 up-sector zero $2\,345\,666$ and down-sector zero $964\,890$, the shift from down to up gives $\beta\approx0.09687$ and $\delta\approx2.93212$ radians. These values select the $42$-edge row. [Counting argument in Appendix A.5](appendix-a.md#sec-ou-appa-clock-bundle-count)

The short edges of the nineteen-site Voronoi graph determine the two geometric clock frequencies and can carry their phase ratio. In three-dimensional real space, fix the common sphere center and squared radius $867$. The real lengths of the $42$ labeled short edges uniquely determine the Gram matrix of all nineteen sites, including the angle differences used by the two clocks. Given the zero ordinate $\gamma$ before reduction modulo any period, one can then compute $z_{724}=e^{i\gamma(\theta_{724}-\theta_{244})}$ and $z_{804}=e^{i\gamma(\theta_{804}-\theta_{244})}$. Multiply the transport on three directed spokes from the pole by $r=z_{804}/z_{724}$ and apply height-independent geometric corrections on three other short edges. Products along fixed short-edge paths then reproduce the transports on all twelve native long clock edges exactly, up to one consistent choice of endpoint phases across the graph, for all integer charges simultaneously. [Geometric reconstruction from short-edge lengths](https://github.com/the-omega-institute/trureturing-experiments/blob/c2cb235e1e5eb82bce1b343c73af71a532cec3fa/experiments/ch39-omega-research/replay/%E5%9B%9B%E5%8D%81%E4%BA%8C%E6%9D%A1%E7%9F%AD%E8%BE%B9%E9%95%BF%E5%BA%A6%E5%94%AF%E4%B8%80%E7%A1%AE%E5%AE%9A%E5%8E%9F%E4%B8%89%E7%BB%B4%E5%A3%B3%E7%9A%84%E4%B8%A4%E7%A7%8D%E9%92%9F%E9%A2%91.md) · [Local construction of the two clock transports](https://github.com/the-omega-institute/trureturing-experiments/blob/5f41aae25793096d158f27f0bf9a99eb99f11bdd/experiments/ch39-omega-research/replay/%E4%B8%89%E6%9D%A1%E5%B1%80%E9%83%A8%E8%BE%90%E8%BE%B9%E7%B2%BE%E7%A1%AE%E4%BC%A0%E9%80%92%E5%8D%81%E4%BA%8C%E6%9D%A1%E9%95%BF%E8%BE%B9%E7%9A%84%E9%9B%B6%E7%82%B9%E9%92%9F.md) At a supplied zero ordinate, launch waves of unit angular speed separately from the two endpoints of each of the eighteen oriented great circles. The wave from the outer site reaches the inner site along the short arc, and the wave from the inner site reaches the outer site along the complementary arc. The channels remain independent at crossings. Using the travel time for squared chord length $244$ as the reference in each direction and calibrating the spin-$1/2$ Berry sign $-1$ for a full turn, first arrivals recover the unit-charge transports of both clocks, $B(x,y)z_d$ and its inverse in the two directions, where $B(x,y)$ is bare Berry transport on the short arc. To generate the ordinates as eigenfrequencies of the graph, the total travel time and the fixed scattering law at the junctions also matter. With equal-admittance Kirchhoff junctions and no added junction phase, each of the positive zeros numbered $11430$ through $11432$ lies more than $0.005$ from the nearest eigenfrequency. [Great-circle return and spin transport](https://github.com/the-omega-institute/trureturing-experiments/blob/590041ce4d224ab5a06e6eaf4c250ef6ae99dca5/experiments/ch39-omega-research/replay/%E5%AF%B9%E8%B7%96%E8%BF%94%E5%9B%9E%E7%9A%84%E8%87%AA%E6%97%8B%E7%8E%AF%E9%87%8F%E4%B8%8E%E5%AE%9A%E5%90%91%E5%A4%A7%E5%9C%86%E7%9A%84%E6%9C%AC%E5%BE%81%E9%A2%91%E7%8E%87.md) · [Delay bound for fixed scattering](https://github.com/the-omega-institute/trureturing-experiments/blob/3c2ab48d631152d8e2b93bedd38db52cc72c39e5/experiments/ch39-omega-research/replay/%E4%B8%AD%E9%80%94%E4%BB%BB%E6%84%8F%E9%85%89%E6%95%A3%E5%B0%84%E4%B8%8B%E5%AE%9A%E5%90%91%E5%BC%A7%E8%B0%B1%E5%AF%B9%E5%AE%9E%E9%99%85%E9%9B%B6%E7%82%B9%E7%9A%84%E8%A6%86%E7%9B%96%E4%B8%8A%E9%99%90.md) · [Equal-admittance junction readouts](https://github.com/the-omega-institute/trureturing-experiments/blob/1635f3226692dc5b29a9f1caf2236ee1854da5ff/experiments/ch39-omega-research/replay/%E7%AD%89%E5%AF%BC%E7%BA%B3%E7%BB%93%E7%82%B9%E7%9A%84%E5%8D%81%E5%85%AB%E5%9C%88%E9%A2%91%E8%B0%B1%E4%B8%8E%E5%8D%81%E5%85%AD%E5%80%8D%E5%B0%8F%E7%AA%97%E5%BE%8B.md)

In the same equal-admittance model of eighteen circles (MODEL/NUM), decompose the branch amplitudes at each junction into a common amplitude and a component whose entries sum to zero. Each component has one scalar passive response shared across the graph, with any finite number of nonnegatively weighted poles at internal frequencies in $[0,M]$, where $M\approx164.40083$ is the nineteen-site squared-mass bound. Center closed windows of half-width $0.005$ on the positive zeta zero ordinates. The least coupling norm for which the windows at zeros $11430$ through $11432$ each contain a propagation eigenfrequency is approximately $286.16627858$. The norm is the larger of the square roots of the total pole weights for the two components. Taking a single pole at $M$ for both, with common-amplitude coupling $107.5$ and zero-sum coupling equal to the minimum norm, attains the bound. These strengths are calibrated on the three windows. Every choice of poles and strengths that still hits all three misses both adjacent windows, at zeros $11429$ and $11433$. If each junction instead reads the sum of its branch amplitudes, the same local coupling gives the degree-six inner junctions twice the squared common-amplitude gain of the degree-three outer junctions. With a shared zero-sum gain this can hit all four windows at zeros $11430$ through $11433$. Even when the inner and outer junctions have independently chosen responses for both components, at most four of the five windows at zeros $11429$ through $11433$ can be hit together. [Minimum passive coupling and exclusion of the neighboring windows](https://github.com/the-omega-institute/trureturing-experiments/blob/c514f219452f135830236d424ce818cea3d5ad08/experiments/ch39-omega-research/replay/%E4%B8%A4%E7%A7%8D%E5%85%A8%E5%9B%BE%E5%85%AC%E5%85%B1%E7%AB%AF%E5%8F%A3%E5%93%8D%E5%BA%94%E7%9A%84%E4%B8%89%E7%AA%97%E9%94%90%E8%8C%83%E6%95%B0%E4%B8%8E%E4%B8%A4%E4%BE%A7%E6%95%B4%E7%AA%97%E6%8E%92%E9%99%A4.md) · [Four-window bound for degree-dependent responses](https://github.com/the-omega-institute/trureturing-experiments/blob/95d846e4fbcb8f131e788741d2e466bb71557b45/experiments/ch39-omega-research/replay/%E5%86%85%E5%A4%96%E7%AB%99%E5%88%86%E5%88%AB%E5%93%8D%E5%BA%94%E6%97%B6%E4%BA%94%E4%B8%AA%E8%BF%9E%E7%BB%AD%E9%9B%B6%E7%82%B9%E7%AA%97%E6%9C%80%E5%A4%9A%E5%91%BD%E4%B8%AD%E5%9B%9B%E4%B8%AA.md)

The interpretation of a five-window measurement also depends on whether the instrument resolves quark flavor (MODEL/NUM). Require each flavor field to be continuous at every junction and use the same normalized, lossless passive load rule at every site. If one flavor has a propagating mode in each of the windows at zeros $11431$ and $11432$, a load pole with positive weight must lie between the two hit frequencies. An instrument that records the union of the flavor spectra can register a different flavor in each window. With the $1\,\mathrm{TeV}$ Yukawa inputs used here, two flavors sharing the junction mass, spring and Higgs gain $g$, with contact weight $g^2y_j^2$ for flavor $j$, can cover all five windows at zeros $11429$ through $11433$, even with every internal frequency set to 1. Calibrating the load with charm and top leaves both neighboring windows at zeros $11428$ and $11434$ empty in the union of all six spectra. The load is calibrated on the target zero windows. Deriving the zero ordinates and the high-energy crossing scale independently from the matter action remains open. [Two-flavor coverage and six-flavor neighboring windows](https://github.com/the-omega-institute/trureturing-experiments/blob/ce16e8d25e9c2c59073868baada497f5e957ab13/experiments/ch39-omega-research/replay/%E4%BD%8E%E5%86%85%E9%A2%91%E6%97%B6%E4%B8%A4%E4%B8%AA%E5%A4%B8%E5%85%8B%E5%91%B3%E7%9A%84%E5%B9%B6%E8%B0%B1%E5%8D%B3%E5%8F%AF%E8%A6%86%E7%9B%96%E4%BA%94%E4%B8%AA%E7%9B%B8%E9%82%BB%E9%9B%B6%E7%82%B9%E7%AA%97.md) · [Higgs vertex and flavor contact weights](https://github.com/the-omega-institute/trureturing-experiments/blob/9c257eb5a02d1e71c647868c9cd98c53553091fe/experiments/ch39-omega-research/replay/%E5%90%8C%E4%B8%80%E5%B8%8C%E6%A0%BC%E6%96%AF%E6%B1%A4%E5%B7%9D%E9%A1%B6%E8%A7%92%E5%9C%A8%E4%BA%94%E4%B8%AA%E9%9B%B6%E7%82%B9%E7%AA%97%E6%9C%80%E5%A4%9A%E5%AE%B9%E7%BA%B3%E4%B8%80%E4%B8%AA%E5%A4%B8%E5%85%8B%E5%91%B3%E9%80%9A%E9%81%93.md)

The two directed segments on each of the eighteen circles have total time $2\pi$. For arbitrary fixed unitary scattering, eigenphase counting gives a Weyl slope of $18$ per unit height. Diagonal through scattering with static channel phases can place all five target ordinates in the spectrum exactly. Interval checks with rigorously indexed zero ordinates certify that the unshifted Kirchhoff junctions miss the three central windows. For a continuous field with a single normalized common-channel Foster load, a fixed reflected difference channel, and freely located positive internal frequencies (distinct from the bounded-frequency two-response model above), the minimum number of poles inside the five-window span is one for a single flavor and zero for a pooled pair, while a single flavor needs exactly two positive-frequency poles in total. [#3596](https://github.com/the-omega-institute/trureturing-books/issues/3596#issuecomment-7255416279)

Can the other arc clocks supply that input? Including site pairs beyond the cutoff gives thirty distinct arc angles, whose rational linear relations are all generated by $\theta_{136}=\theta_{12}+\theta_{68}$. The external formal theorem `riemannHypothesis` puts each nontrivial zero of positive ordinate in the form $\rho=1/2+i\gamma$. Substitution into Landau’s explicit formula followed by the Weyl criterion gives joint equidistribution of the thirty arc clocks on the twenty-nine-dimensional torus defined by that relation, along the positive zero ordinates counted with multiplicity. Let a fixed continuous rule predict $r$ using only the twenty-eight arc clocks $e^{i\gamma\theta_d}$ with $d$ other than $724$ and $804$, where $\gamma$ is the zero ordinate. For any $0\le\epsilon\le\pi$, the limiting proportion with angular error at most $\epsilon$ is exactly $\epsilon/\pi$. How an action could select these angle differences and the zero ordinate remains open. [Prediction bound from the other twenty-eight arc clocks](https://github.com/the-omega-institute/trureturing-experiments/blob/51c36e18488f3e53061d6b9ba91b111878368583/experiments/ch39-omega-research/replay/%E5%85%B6%E4%BD%99%E4%BA%8C%E5%8D%81%E5%85%AB%E7%A7%8D%E5%BC%A7%E9%92%9F%E4%B8%8D%E8%83%BD%E8%BF%9E%E7%BB%AD%E9%A2%84%E6%B5%8B%E4%B8%A4%E6%9D%A1%E5%8E%9F%E9%9B%B6%E7%82%B9%E9%92%9F.md) · [External RH declaration](https://github.com/the-omega-institute/riemann-hypothesis/blob/b14f2bd19e5e12a4ba6b1d207e3c5fbb06e49ed6/src/Main.lean) · [Independent verification](https://math.mit.edu/~drew/grh/audit.log)

Look closely at the commutator defect $E = 1 + 2xyz - x^2 - y^2 - z^2$: it is no ad hoc polynomial, but the $3 \times 3$ Bargmann–Gram determinant of the three comparison anchors $(1, U, V)$. Whenever the two imaginary axes pull apart from collinearity, $E > 0$ registers the non-vanishing squared bivector area and the constant unit sectional curvature $K \equiv +1$ of $S^3$. The following Lean 4 frozen theorem establishes both geometric laws directly in exact integer and rational arithmetic:

::: {.theorem #thm-ou-ch02-bargmann-gram title="Nonnegativity of the Three-Anchor Bargmann–Gram Determinant and Unit Sectional Curvature" lean="D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_unit_sectional_curvature"}
1. **Bargmann–Gram nonnegativity** ([`detGram3_nonneg`](lean:D5/S3/Quantum/AURICOmega/OmegaBargmannHaarHecke.detGram3_nonneg)): for any three nonzero integer quaternions $a, b, c \in \mathrm{Quad4}$ ($a \neq 0, b \neq 0, c \neq 0$), in the signed integer-ratio type `Omega.IntRatio` ordered by `IntRatio.Le`, the normalized $3 \times 3$ Bargmann–Gram closure determinant satisfies

   $$
   0 \;\le\; \det\mathbf{G}_3(a, b, c) \;=\; 1 + 2B(a, b, c) - \bigl(\kappa(a, b) + \kappa(b, c) + \kappa(c, a)\bigr).
   $$

2. **Constant unit sectional curvature of the Lie triple bracket** ([`lieTriple_unit_sectional_curvature`](lean:D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.lieTriple_unit_sectional_curvature)): for all integer three-vectors $u, v : \mathrm{Vec3}$, with Lie triple bracket $\{u, v, w\} := \langle u, w\rangle v - \langle v, w\rangle u$ and Gram area squared $\operatorname{gramAreaSq}(u, v) := \langle u, u\rangle\langle v, v\rangle - \langle u, v\rangle^2$,

   $$
   \bigl\langle \{u, v, u\},\, v \bigr\rangle \;=\; \operatorname{gramAreaSq}(u, v).
   $$

:::

::: proof
For part 1, project $b$ and $c$ orthogonally to $a$ without division by setting $w := \|a\|^2 b - \langle a, b\rangle a$ and $v := \|a\|^2 c - \langle a, c\rangle a$. Expanding $\|w\|^2 \|v\|^2 - \langle w, v\rangle^2$ cancels the quartic cross-terms and leaves the pure integer sum of squares $\|a\|^6 \det G_{\mathrm{raw}}(a, b, c) = \frac{1}{2}\sum_{i,j=1}^4 (w_i v_j - w_j v_i)^2 \ge 0$; since $a, b, c$ are nonzero, all squared norms and the common denominator are strictly positive, yielding nonnegativity in `IntRatio.Le`. For part 2, direct expansion gives $\langle \langle u, u\rangle v - \langle v, u\rangle u,\, v\rangle = \langle u, u\rangle\langle v, v\rangle - \langle u, v\rangle^2 = \operatorname{gramAreaSq}(u, v)$. The full proof is checked by the Lean kernel.
:::

Even without continuous angles, pure integer quaternions already generate dense non-commutative rotation groups with zero hidden relations. Taking the six norm-$5$ Hurwitz generators $(1, \pm 2, 0, 0)$, $(1, 0, \pm 2, 0)$, and $(1, 0, 0, \pm 2)$, their rational adjoint rotations $\operatorname{Ad}(p)(v) = p v \bar{p} / \|p\|^2 \in \mathrm{SO}(3, \mathbb{Q})$ freely generate the free group $F_3$: merely testing two reduced words on the $x$- and $y$-axes already forces them to be identical letter for letter:

::: {.theorem #thm-ou-ch02-free-group-f3 title="Adjoint Injectivity of Reduced Words in Norm-5 Hurwitz Generators" lean="D5/S3/Quantum/AURICOmega/OmegaLieTripleAndFreeGroup.reduced_words_adjoint_injective"}
Let $u, v : \mathrm{Word}$ be two reduced words (`IsReduced u` and `IsReduced v`, meaning no adjacent letters are conjugate inverses) over the six norm-$5$ Hurwitz generators, with integer quaternion evaluation $\operatorname{evalQuat}(w)$, rational adjoint action $\operatorname{Ad}$, and standard axes $\mathrm{axisX} := (1, 0, 0)$ and $\mathrm{axisY} := (0, 1, 0)$. If both axis images agree under `RatVec3.Equiv`,

$$
\operatorname{Ad}\bigl(\operatorname{evalQuat}(u)\bigr)(\mathrm{axisX}) \equiv \operatorname{Ad}\bigl(\operatorname{evalQuat}(v)\bigr)(\mathrm{axisX}), \qquad \operatorname{Ad}\bigl(\operatorname{evalQuat}(u)\bigr)(\mathrm{axisY}) \equiv \operatorname{Ad}\bigl(\operatorname{evalQuat}(v)\bigr)(\mathrm{axisY}),
$$

then the two reduced words are equal: $u = v$.
:::

::: proof
Set $p := \operatorname{evalQuat}(u)$ and $q := \operatorname{evalQuat}(v)$; multiplicativity gives $\|p\|^2 = 5^{|u|} > 0$ and $\|q\|^2 = 5^{|v|} > 0$. Clearing denominators and multiplying on the left by $\bar{p}$ and on the right by $q$ shows that $\bar{p}q$ commutes with both $\mathbf{i}$ and $\mathbf{j}$, hence $\bar{p}q$ is an integer scalar quaternion. Stripping a common prefix of length $k$ by induction on $u$ divides out a scalar factor of $5^k$ from $\bar{p}q$; any remaining inequality between $u$ and $v$ produces a nonempty reduced word (obtained by reversing and inverting the remainder of $u$ before appending the remainder of $v$) whose evaluation is the reduced integer scalar $\bar{p}q / 5^k$. Yet the mod-$5$ rank-one outer-product splitting proves that no reduced word has all four coordinates divisible by $5$, contradicting $m^2 = 5^L$ for $L \ge 1$. Hence $u = v$. The full proof is checked by the Lean kernel.
:::

Returning to concrete geometric axes on the 19-point shell (`CERT / ARGUED`; see the [dual-clock study](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%9B%9B%E5%85%83%E6%95%B0%E5%8F%8C%E6%97%B6%E9%92%9F%E4%B8%8E%E6%9E%81%E5%B0%8F%E5%9C%86%E5%BC%A7.md)): instead of rotating the axis by $v = \theta_{12}\gamma$, one can fix the two rotation axes by the oriented edge-normal cross products at $P = (1, 5, 29)$, taking $n_1 \parallel P \times (13, 23, 13)$ and $n_2 \parallel P \times (23, 13, 13)$ with inner product $c = \sqrt{8741547 / 12563572}$. At the $35$-th positive zero ($\gamma_{35} \approx 111.87466$), this gives $E = (1 - c^2)\sin^2 p_1 \sin^2 p_2 \approx 0.17056379$, commutator half-trace $1 - 2E \approx 0.65887242$, and a five-anchor comparison set $\{1, U, U^{-1}, V, UV\}$ of exact feature rank $5$ (five-by-five Gram determinant $(1 - x)^2 E^2 / 8 \approx 0.00844423$). A subtle conceptual distinction also governs open-arc operations: if the shortest-arc spin lift $T$ ($\sin(\theta/2) = 1/17$ along $d^2 = 12$) acts independently on the same register alongside two coaxial clocks, it generates dense $\mathrm{Sp}(1)$ at every positive height; if instead arcs act solely as parallel transport between distinct vertex fibers ($T_{ij} n_j T_{ij}^{-1} = n_i$), every based loop still stabilizes the base radial axis inside a single abelian circle. Extracting observable non-commutativity from minimal arcs therefore requires an explicit fiber identification (`ARGUED`).

## 2.2 Hearing Non-Commutativity: Inverse Spectral Uniqueness and Three-Probe Global Injectivity {#sec-ou-2-2}

We now answer our first physical question: **from the two-component spectrum of the 19-point shell alone, can one tell whether $(U, V)$ commute—and recover $(x, y, z)$ uniquely?**

First suppose that each zero supplies a single angle measured in isolation. Under classical RH, the zero $\rho_n=1/2+i\gamma_n$ at positive height $\gamma_n$ has Cayley phase $e^{i\alpha_n}=(\rho_n-1)/\rho_n$, where $\alpha_n=2\arctan(1/(2\gamma_n))$. Place this angle on a unit imaginary quaternion axis $v_n$ to obtain $q_n=\cos\alpha_n+v_n\sin\alpha_n$. Every choice of axes gives the same individual eigenvalues $e^{\pm i\alpha_n}$. Form all iterated ternary comparisons $[x,y,z]=xy^{-1}z$ of the rotors and take the usual topological closure. Collinear axes generate a full circle. Two nonparallel axes suffice to generate all of $\mathrm{SU}(2)$ after closure (hand derivation).

In the dual-clock comparison, if both supplied heights are at least $3/2$, the Cayley angles $\alpha,\beta$ are both less than $\pi/4$. Let $A=\sin\alpha\sin\beta$ and $m=\cos(\alpha+\beta)>0$, and let $c$ be the cosine of the angle between the axes. Then $z=\cos\alpha\cos\beta+Ac\ge m$, and the squared reading $s=z^2$ determines $z$. With the Cayley angles fixed, the optimal absolute error factor from $s$ to the normalized commutator defect $E/A^2=1-c^2$ is $1/(Am)$. For two admissible readings with associated values $z,z'$ and $c,c'$, factoring the squared differences gives

$$
\frac{|c^2-c'^2|}{|s-s'|}=\frac{|c+c'|}{A(z+z')}\le\frac{1}{Am}.
$$

As $c,c'$ approach $-1$ from within the admissible interval, the ratio approaches the bound. Since $\sin\alpha=4\gamma_1/(4\gamma_1^2+1)$, the normalized error factor grows like $\gamma_1\gamma_2$ as both heights increase, while the unnormalized defect's factor $A/m$ decays at the reciprocal rate. RH supplies the unit Cayley angles of the zeros. The chosen geometry supplies the angle between the axes.

The angles satisfy $\alpha_n\to0$. Choose a subsequence $v_{n_j}\to A$ and raise $q_{n_j}$ to the integer nearest $u/\alpha_{n_j}$. The resulting powers converge to $e^{uA}$. These powers belong to the closure because $1$ is already a limit and ternary comparison then gives multiplication and inversion. If another rotor $q$ has an axis not parallel to $A$, conjugation gives a second circle, with axis $B=qAq^{-1}$ not parallel to $A$ since each conjugation angle lies in $(0,\pi)$. Rotate $B$ through a right angle about $A$ to obtain a third axis $C$. The product of the three circles has three independent tangent directions at the identity. It contains a neighborhood there and generates the entire connected group. The relative axes are additional geometric data in this lift. [Closure argument and check at actual zeros](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7264337592)

How many steps make the difference visible at finite precision? Starting with collinear axes, turn only the axis at index $N\ge2$ through a right angle. Each step applies one rotor or its inverse, and the observation is the half-trace of the product. Replacing one occurrence of rotor $N$ changes that factor by a chord of length $\sqrt2\sin\alpha_N$. Left and right multiplication by unit rotors preserve distance, so any word of length $L$ has a half-trace difference of at most $L\sqrt2\sin\alpha_N$. For the word $q_1^{22}q_N^k$, the difference is $|\sin(22\alpha_1)\sin(k\alpha_N)|$. Choosing $k=\lceil\arcsin(1/(2\sin(22\alpha_1)))/\alpha_N\rceil$ makes it at least $1/2$. Since $\alpha_N\sim1/\gamma_N$, the minimum number of steps needed for this fixed separation grows on the order of $\gamma_N$. The shell operator below probes a relative axis by putting both clocks on the same closed walk. [Word-length bounds and checks at three heights](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7264364446)

A readout in a fixed frame illustrates what it means to distinguish two motions. The bilateral gates of §38.18 of *The Geometric Intuition of Quantum Computing* act by $G_{ab}(q)=u_a q\bar u_b$, where $u_a=(1+a_1i+a_2j+a_3k)/2$ and each sign is $\pm1$. Take $a=(+,+,+)$ and $b=(+,-,-)$. Starting at $1$, two successive steps reach $k$ and then $-j$. The three points are pairwise orthogonal in real four-space, yet the fixed Hopf readout $P_i(q)=qiq^*$ gives $-i$ at both endpoints. Changing $b$ to $(-,+,-)$ gives $i$ and then $-k$, so the readout flips from $+i$ to $-i$. Whenever exactly two signs differ, the endpoints occupy the two corresponding coordinate axes, one on each. Among the $24$ such gates, the $8$ whose first signs agree give identical readings. The other $16$ give opposite readings. To identify the stage, take $n=(i+k)/\sqrt2$ as the Hopf axis and $m=(-i+k)/\sqrt2$ as the analyzer. The probability $(1+m\cdot qnq^*)/2$ reads $0,1/2,1$ on the three endpoint axes $i,j,k$, respectively. With the gate address known, this single number distinguishes the two stages. If the address is hidden and each gate has the same weight as its inverse, the endpoint distributions for one and two steps coincide because $G_{ab}^2=G_{-a,-b}$. [Readout separation and address symmetry](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265404635)

To vary the clock phase continuously, use the same formula to extend $G_{ab}$ real-linearly to $\mathbb{H}(\mathbb{R})$. Assume classical RH, choose a positive zero ordinate $\gamma$, and prepare the real unit quaternion $q=\exp(i\phi/2)$ with $\phi=\gamma t$. Let $A,B$ denote conjugation by $u_a,u_b$ and write $n=Ai$, $w=AB^{-1}i$. The reading is $w\cos\phi+(n\times w)\sin\phi$. The normal $n$ takes the four values $\pm j,\pm k$. Each admits four signed coordinate axes $w$ perpendicular to it. Thus the $64$ gate labels produce $16$ trajectories on this clock, four labels to a trajectory. The tangent angle of the S arc in §38.18 gives another way to set the dial. Its signed curvature changes from $-4$ to $+4$ at the join, so the tangent turns through $4|s|$ relative to the join at signed arclength $s$. Points equally far from the join on opposite sides give the same reading.

To identify every gate label, read two axes at the same preparation $q$. Let $M$ be conjugation by the output $u_a q\bar u_b$ and record the six real coordinates of $(Mi,Mk)$. For the rational unit spinor $q=(i+2j+2k)/3$, enumeration of the 64 gates gives a squared Euclidean distance of $44/81$ between the two closest readings. Over the entire unit sphere of preparations, a computer-assisted proof puts the greatest possible value of this minimum squared distance between $0.830637492803591$ and $0.830637492803592$. At an optimal preparation the label can therefore be decoded uniquely for six-dimensional errors below approximately $0.45569658$. The value depends on the two axes measured and on the Euclidean error metric. [Separation bound and independent computation](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7265027859)

For the shell energy levels the observation is the entire two-component spectrum, and the object to be distinguished is the simultaneous conjugacy class of the two clocks.

Equip every vertex and continuous arc of the $R = 867$ shell graph with two internal complex components; moving inward from outer to inner orbits, multiply every $d^2 = 724$ edge by $U$ and every $d^2 = 804$ edge by $V$ (with inverses in reverse), while endpoint potentials, inertias, and scalar spin factors act diagonally on the two components. Two sharp inverse-spectral results hold (`ARGUED / CERT`; see the [dual-clock study](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E5%9B%9B%E5%85%83%E6%95%B0%E5%8F%8C%E6%97%B6%E9%92%9F%E4%B8%8E%E6%9E%81%E5%B0%8F%E5%9C%86%E5%BC%A7.md)):

1. **Full-spectrum inverse uniqueness up to simultaneous conjugation:** Two operators in this two-component class have identical spectra (counting multiplicities) **if and only if their clock pairs $(U, V)$ and $(U', V')$ are simultaneously conjugate**. The proof expands the negative-energy boundary determinant in closed walks: below total arc length $0.016810$, any closed walk contains at most two clock edges (three shortest clock edges already exceed $0.0203$). Among all certified simple cycles, the first three winding classes to appear carry, in strict length order, (i) one $724$-edge, (ii) one $724$-edge and one opposite $804$-edge, and (iii) one $804$-edge. Comparing leading negative-energy asymptotics extracts $2(x - x')$, $2(z - z')$, and $2(y - y')$ sequentially, forcing $(x, y, z) = (x', y', z')$. In particular, the two-component spectrum is an exact double copy of the scalar complex-line spectrum **if and only if $E = 0$ (commuting clocks)**.
2. **Global injectivity of three shifted determinant probes:** Define the normalized real determinant readout

   $$
   Y_u(x, y, z) := \frac{\det D_{U, V}^{(2)}(-u)}{\det D_{I, I}^{(2)}(-u)} - 1.
   $$

   Eliminating all vertices outside the inner $3$-cycle $(13, 13, 23)$ by Schur complement and applying a $3$-point discrete Fourier transform in the pole-centered spin frame decomposes the reduced operator into three $2\times 2$ blocks $b I + \sum_{j=1}^3 (c_j Z_j + \bar{c}_j Z_j^{-1})$ with $(Z_1, Z_2, Z_3) = (U, V, U^{-1}V)$. Consequently, every $Y_u$ is a **real polynomial of total degree at most $6$** in $X = (x, y, z)$. Stacking three shifts $(u_1, u_2, u_3)$ into $A_1 X + R(X)$ and bounding $\operatorname{Lip}_\infty(A_1^{-1} R)$ over $[-1, 1]^3$ by certified interval arithmetic yields two explicit schemes:

| Dimensionless Shifts $(u_1, u_2, u_3)$ | Upper Bound on $\operatorname{Lip}_\infty(A_1^{-1} R)$ | Error Amplification Factor to $(x, y, z)$ |
| :--- | :---: | :---: |
| $(15000,\; 20000,\; 60000)$ | $\le 0.400$ | $\le 1.187 \times 10^{16}$ |
| $(-1000,\; -204000,\; -215000)$ | $\le 0.331$ | $\le 5.196 \times 10^{10}$ |

Because $\operatorname{Lip}_\infty(A_1^{-1} R) \le 0.331 < 1$, the triangle inequality guarantees **global injectivity** over the entire compact three-dimensional conjugacy space! By invariance of domain, no continuous map from a three-dimensional open interior into $\mathbb{R}^2$ can be injective, so **three real probes are strictly minimal**. At a fixed zero height such as zero #35, even a single zero-shift comparison separates coaxial from geometric dual axes by $+0.0154019\ldots$ (lying strictly in $(0.0146267, 0.0161849)$ across the $\pm 0.01$ phase box), and this zero-shift readout is exactly invariant under arbitrary arc subdivisions that preserve edge-transport products.

## 2.3 Optimal Density-$1/(2\pi)$ Zero-Driven Haar Integration on the Standard Model Group {#sec-ou-2-3}

We now unleash all $22$ rationally independent shell frequencies from [Chapter 1](ch01-behrend-shell-and-frequencies.md) to build a deterministic arithmetic integrator for the Standard Model gauge group $G = \mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3)$.

The analytic cornerstone for compact-group character integrals and heat-kernel normalizations is Schur orthogonality of irreducible matrix coefficients, anchored directly in Lean 4:

::: {.theorem #thm-ou-ch02-schur-orthogonality title="Schur Orthogonality of Irreducible Compact-Group Matrix Coefficients" lean="D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_eq_zero D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_self"}
Let $G$ be a compact topological group equipped with a finite left-invariant Haar measure $\mu$.

1. **Vanishing across inequivalent irreducible representations** ([`integral_dual_mul_dual_inv_eq_zero`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_eq_zero)): let $\mathbb{k}$ be $\mathbb{R}$ or $\mathbb{C}$ (`[RCLike 𝕜]`), let $V$ be a finite-dimensional normed space over $\mathbb{k}$, let $W$ be a $\mathbb{k}$-vector space, and let $\rho$ on $V$ and $\sigma$ on $W$ be inequivalent irreducible representations of $G$ (`IsEmpty (ρ.Equiv σ)`) such that $g \mapsto \rho(g)v$ is continuous for all $v \in V$. For fixed $\varphi \in V^*$ and $\psi \in W^*$ such that $g \mapsto \psi(\sigma(g)w)$ is continuous for all $w \in W$, every $v \in V$ and $w \in W$ satisfy

   $$
   \int_G \varphi\bigl(\rho(g)v\bigr)\,\psi\bigl(\sigma(g^{-1})w\bigr)\,d\mu(g) \;=\; 0.
   $$

2. **Self-orthogonality for complex irreducible representations** ([`integral_dual_mul_dual_inv_self`](lean:D5/S3/Quantum/Analysis/CompactGroups/SchurOrthogonality.integral_dual_mul_dual_inv_self)): let $V$ be a finite-dimensional complex normed space and $\rho$ a continuous irreducible complex representation of $G$ on $V$. Then for all $\varphi, \psi \in V^*$ and $v, w \in V$,

   $$
   \int_G \varphi\bigl(\rho(g)v\bigr)\,\psi\bigl(\rho(g^{-1})w\bigr)\,d\mu(g) \;=\; \frac{\mu(G)}{\dim_{\mathbb{C}} V}\,\varphi(w)\,\psi(v).
   $$

:::

::: proof
For fixed $v \in V$ and $\psi \in W^*$, define the intertwiner $T(w) := \int_G \psi(\sigma(g^{-1})w)\,\rho(g)v\,d\mu(g)$. Left invariance of $\mu$ implies $\rho(h)T(w) = T(\sigma(h)w)$ for all $h \in G$. In part 1, Schur's lemma forces $T = 0$ because $\rho$ and $\sigma$ are irreducible and inequivalent, so applying $\varphi$ gives zero. In part 2, Schur's lemma over $\mathbb{C}$ forces $T = c\,I_V$ for a scalar $c \in \mathbb{C}$; taking the trace of both sides and using $\operatorname{Tr}(\rho(g)\circ (v\otimes\psi)\circ\rho(g^{-1})) = \psi(v)$ yields $c\,\dim_{\mathbb{C}} V = \mu(G)\,\psi(v)$, and evaluating $\varphi(T(w))$ gives the stated formula. The full proof is checked by the Lean kernel.
:::

The four-angle rule of [@def-ou-ch02-dual-clocks] selects positive zeta zeros whose unweighted averages converge to Haar integrals (`ARGUED`, see the [gauge-integration study](https://github.com/the-omega-institute/trureturing-experiments/blob/ba0ac9539cdb641744054bf3a0398494f4cba1c8/experiments/ch39-omega-research/replay/ch39-%E9%9B%B6%E7%82%B9%E4%B8%8E%E6%A0%87%E5%87%86%E6%A8%A1%E5%9E%8B%E8%A7%84%E8%8C%83%E7%BE%A4%E7%A7%AF%E5%88%86.md)):

1. **Constant Haar volume density on the $(x, y, z)$ body:** For two independent Haar-random unit quaternions $U, V$, each scalar part has semicircle density $\frac{2}{\pi}\sqrt{1 - x^2}\,dx$; given $x$ and $y$, the two unit imaginary axes are independent and uniform on $S^2$, so their inner product $\cos\psi$ is uniform on $[-1, 1]$. Under $z = xy + \sqrt{(1-x^2)(1-y^2)}\cos\psi$, the square-root factors cancel completely, leaving a **constant volume density $2/\pi^2$** over the entire admissible convex body!
2. **Optimal relative density $1/(2\pi)$:** When $p, q, v$ are uniform angles, $x = \cos p$, $y = \cos q$, and $\cos v$ follow arcsine laws. Converting them to the constant Haar density requires the normalized Jacobian weight

   $$
   w(p, q, v) = 2\pi\sin^2 p\,\sin^2 q\,|\sin v| = 2\pi\sqrt{1 - x^2}\sqrt{1 - y^2}\sqrt{E}.
   $$

   The fourth independent chord angle $u = \{\theta_{200}\gamma / (2\pi)\}$ converts this weight into a parameter-free rejection threshold: $u < w/(2\pi) = \sin^2 p\,\sin^2 q\,|\sin v|$. For a fixed nonzero integer Fourier mode, let $\lambda$ be its dot product with the [shell frequency basis](ch01-behrend-shell-and-frequencies.md#sec-ou-1-2), measured in radians. Linear independence over $\mathbb{Q}$ gives $\lambda\ne0$. The number $e^{i\lambda}$ is a product of integer powers of the algebraic arc phases. Hence $X=e^{|\lambda|}$ is transcendental. If $X$ were algebraic, the Gelfond–Schneider theorem would make the power $X^i=e^{i|\lambda|}$, taken using the real logarithm, transcendental. This value equals $e^{i\lambda}$ or its inverse, both algebraic. The prime-power main term in Landau's formula therefore vanishes. [Gelfond's paper, p. 630](https://www.mathnet.ru/eng/im4924)

   Write $W_X(T)=\sum_{0<\gamma\le T}X^\rho$ and $S_\lambda(T)=\sum_{0<\gamma\le T}e^{i\lambda\gamma}$, where $\rho=\beta+i\gamma$ runs over nontrivial zeros through the upper endpoint, counted with multiplicity. For fixed $\lambda$, Landau's formula gives $W_X(T)=O_\lambda(\log T)$. Applying [@thm-ou-ch07-zeta-density-transfer] with Selberg's zero-density estimate bounds the difference between $W_X(T)/\sqrt X$ and $S_{|\lambda|}(T)$ by $O_\lambda(T/\log T)$. Thus $S_\lambda(T)=O_\lambda(T/\log T)$ unconditionally, with negative frequencies handled by conjugation. Under RH, $W_X(T)/\sqrt X=S_{|\lambda|}(T)$, giving the sharper ordinate bound $O_\lambda(\log T)$. [Ford and Zaharescu, equations (1.1), (1.6), (3.8) and Lemma 2](https://arxiv.org/pdf/math/0405459v2) · [External formalization of RH](ch03-riemann-zeros-fejer-and-landau.md)

   Recovering the zero count from the hard-cutoff sum gives a logarithmic lower bound. Put $M(U)=\sup_{U\le t\le 2U}|S_\lambda(t)|$. Stieltjes integration by parts with $e^{-i\lambda t}$ and the step function $S_\lambda(t)$ on $(U,2U]$ writes the zero count $N(2U)-N(U)$ as two endpoint terms and an integral, whose sum has magnitude at most $(2+|\lambda|U)M(U)$. By the Riemann–von Mangoldt formula, $N(2U)-N(U)\sim U\log U/(2\pi)$, so

   $$
   \liminf_{U\to\infty}\frac{M(U)}{\log U}\ge\frac{1}{2\pi|\lambda|}.
   $$

   For $W_X$, the same integration by parts gives $\sum_{U<\gamma\le2U}X^\beta$ on the left. Each pair reflected at the same height contributes $X^\beta+X^{1-\beta}\ge2\sqrt X$, and each zero on the critical line contributes $\sqrt X$. The analogous lower bound has constant at least $\sqrt X/(2\pi|\lambda|)$. This makes the logarithmic order sharp for $W_X$ unconditionally and for $S_\lambda$ under RH.

   Dividing each fixed nonzero mode sum by $N(T)$ gives joint equidistribution on $\mathbb{T}^{22}$ by Weyl's criterion. The boundary of the selection region lies in the seam of the threshold coordinate and the graph of the continuous threshold, both of measure zero. Integrating the threshold gives the subsequence **exact relative density**

   $$
   \rho_{\max} = \frac{1}{2\pi} \approx 0.159154943091895\ldots
   $$

   This density is strictly **optimal** under this parameterization: any subsequence of density $r$ converging to Haar measure must satisfy $r\,w \le 1$ almost everywhere against nonnegative continuous test functions, and $\operatorname{ess\,sup} w = 2\pi$ forces $r \le 1/(2\pi)$. In direct numerical replay without offsets, the first $128$ positive zeros yield $16$ hits, beginning at indices **$8, 15, 28, 31, 38, 50$** (`CERT`).

   **Zero-ordinate moments for Taiji gate targets (hand derivation).** Write the four-trace reading from §2.1 as $F(\gamma)$. For two same-side body-diagonal rotors in Quantum Geometry §38.18 whose sign triples differ in $k$ positions, the reading is $F_k=(1/4,1/4,(1-k/2)^2,(k/2-1/2)^2)$. The zero clocks come arbitrarily close to these targets because the three clock angles are jointly equidistributed along the positive ordinates. Each target has a torus preimage at $p=q=\pi/3$ and $\cos v=(3-2k)/3$. An exact hit would require $\cos^2 p=\cos^2 q=1/4$, making $p/\pi$ and $q/\pi$ nonzero rationals. This contradicts the rational independence of the two frequency differences. [Shell frequency basis](ch01-behrend-shell-and-frequencies.md#sec-ou-1-2)

   The squared distance $\|F(\gamma)-F_k\|_2^2$ measures approach to a target. More generally, take a fixed real polynomial of the raw four-trace readings that varies on their image, and write $f(\gamma)$ for its value after subtracting its uniform torus mean. Its nonzero Fourier support is finite, so under RH the Landau estimate above gives $S_f(T):=\sum_{0<\gamma\le T}f(\gamma)=O_f(\log T)$. For a lower bound on the same error, apply Stieltjes integration by parts to $f$ and its cumulative sum $S_f$. Writing $M_f(U)=\sup_{U\le t\le2U}|S_f(t)|$ gives

   $$
   \sum_{U<\gamma\le2U} f(\gamma)^2
   \le \bigl(2\|f\|_\infty+U\|f'\|_\infty\bigr)\,M_f(U).
   $$

   By equidistribution and the zero-counting formula, the left side is $(V/(2\pi)+o(1))U\log U$, where $V>0$ is the torus mean of the squared centered polynomial. Under RH the maximum cumulative mean error $|S_f(t)|/N(t)$ on each $[U,2U]$ therefore has order $\Theta_f(1/U)$. This uses the full sequence of positive ordinates before rejection, with multiplicity. The four traces describe one rotation comparison. A common calibration for both sides of the gate remains open. [Derivation and dependencies](https://github.com/the-omega-institute/trureturing-books/issues/4090#issuecomment-7265597913)

   **How long can the gate stay closed? (Hand derivation.)** Apply the same selection rule at every positive real height. The gate stays closed throughout $[7980,7992]$. The supremum of such interval lengths is one turn of the fourth phase, $P=2\pi/\theta_{200}=12.95415029\ldots$. At $t=nP$ for every positive integer $n$, the fourth coordinate resets to zero and all three sine factors are nonzero. A vanishing factor would give a rational relation among the native arc angles of Chapter 1. Thus every interval longer than $P$ contains an accepted height.

   To see how the gate can stay closed for almost a turn, write $t=(n+x)P$ with $0\le x<1$, and put $\Delta=P(\theta_{804}-\theta_{724})<3/4$ and $\nu=P\theta_{12}<31/20$. Fix $0<\varepsilon<1$. Suppose $n\nu$ lies within $\varepsilon/8$ of $\pi\mathbb Z$ and $(n+1/2)\Delta$ within $1/8$ of $\pi/2+\pi\mathbb Z$. Then $q-p=(n+x)\Delta$ stays within $1/8+\Delta/2<1/2$ of the latter set throughout the turn. Product-to-sum gives $|\sin p\sin q|\le(1+|\cos(q-p)|)/2<3/4$. For $x\ge\varepsilon$ we have $|\sin v|\le\varepsilon/8+\nu x$, so the acceptance threshold is at most $(603/640)x<x$.

   At the start of each turn the two phases advance by $(\Delta,\nu)$ modulo $\pi$. An integer relation $h\Delta+k\nu=m\pi$ would give $2h(\theta_{804}-\theta_{724})+2k\theta_{12}=m\theta_{200}$, forcing all three integers to vanish. The orbit is therefore dense in the full two-torus. By [Haar equidistribution of powers on their closed subgroup](lean:D5/S3/Fourier/Asymptotics/TorusOrbitEquidistribution.result), the limiting fraction of turns meeting both conditions is $\varepsilon/(16\pi^2)$, the area of a rectangle with null boundary. Every starting phase reaches this open rectangle. Its inverse translates cover the compact torus, and a finite subcover bounds the waiting time for each fixed $\varepsilon$. The turn $n=616$ with $\varepsilon=1/125$ gives the example above. For $\varepsilon=1/16$, a rational grid calculation guarantees a rejected interval longer than $12$ in every block of $51{,}172$ turns. [Finite covering and interval calculation](https://github.com/the-omega-institute/trureturing-books/issues/1637#issuecomment-7253350170)

   **A two-point law for short height windows.** Choose the real starting height $t$ uniformly on $[X,2X]$. Let $D$ count the ordinates of all positive nontrivial zeros in $(t,t+h]$ and let $A$ count those that pass the same fixed gate, both with multiplicity. Put $Z=A/D$, with $Z=0$ for an empty window. For sufficiently large $X$ and $0<h\le1$, set $m=h\log X/(2\pi)$. A direct derivation gives the following bound (`ARGUED`).

   $$
   d_{\mathrm{TV}}\bigl(\operatorname{Law}(Z),\operatorname{Bernoulli}(\rho_{\max})\bigr)
   \ll h+\frac{1}{\log X}+\frac{\log(2+m)}{m^2}.
   $$

   Let $W=\{u<\sin^2p\sin^2q\,|\sin v|\}$ and let $I$ indicate whether the starting phase lies in $W$. The gate boundary lies in the seam of the fourth coordinate and the threshold graph. Both have Haar measure zero by integration along $u$. Integrating along $u$ leaves the threshold function. The two squared-sine factors each have normalized circle mean $1/2$, and the absolute-sine factor has mean $2/\pi$, so $\mu(W)=(1/2)^2(2/\pi)=\rho_{\max}$. [Circle moments in *OMEGA Mathematics*, §11.1](https://github.com/the-omega-institute/trureturing-books/blob/34201fefd63dc910601f9b9ffc0409b22e4f396f/books/omega-math/en/ch11-pi-free-haar-integration.md#sec-ch11-pi-cancellation-miracle)

   Take bandwidth $K=\lfloor\log X/500\rfloor$. The frequency lower bound $|\lambda_k|\ge2^{-31}e^{-240\|k\|_\infty}$ from [Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums) and the single-mode integral bound $2/(X|\lambda_k|)$ for real heights give an averaging error $O(K^4X^{-0.52})$ for trigonometric polynomials with bounded coefficients. Applying the brackets from that appendix to $W$ gives $\Pr(I=1)=\rho_{\max}+O(1/\log X)$. The same product $J$ of squared Fejér kernels has at least $3/4$ of its mass in the box of radius $1/n$, where $n=\lfloor K/2\rfloor+1$. Convolving the indicator of a boundary tube enlarged by $1/n$ with $J$ and multiplying by $4/3$ gives a pointwise majorant for the original tube. A tube of radius $r$ thus has probability $O(r+1/n)$ under real-height sampling. The phase speed is bounded, so a window of length $h$ meets the boundary with probability $O(h+1/\log X)$.

   The Riemann–von Mangoldt formula and Fujii's unconditional mean-square estimate give $\mathbb E(D-m)^2\ll\log(2+m)$. Thus an empty window has probability at most $\mathbb E(D-m)^2/m^2$. On a nonempty window that misses the gate boundary, $Z=I$. Comparing the two readings at the same starting height on any measurable event, and comparing $\operatorname{Law}(I)$ with the Bernoulli law of parameter $\rho_{\max}$, gives the total variation bound. In particular, if $h\to0$ and $h\log X\to\infty$, the accepted fraction in a short window approaches a distribution supported on $0$ and $1$. The randomness here comes from averaging over real starting heights. [Fujii's second moment in Goldston et al., arXiv:2503.15449v4, Proposition 2, Eq. (5.6)](https://arxiv.org/pdf/2503.15449v4#page=4)
3. **Full 22-frequency allocation to $G = \mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3)$:** Every single one of the $22$ shell frequencies earns its keep. Four angles build $(U, V)$ and the selection threshold $u$; $\theta_{32}$ and $\theta_{52}$ furnish two independent $\mathrm{U}(1)$ phases; the remaining **$16$ native frequencies** (squared chords $56, 68, 72, 152, 172, 216, 224, 244, 292, 296, 372, 392, 504, 512, 544, 632$) split into two $8$-tuples, each generating an independent Haar-distributed $\mathrm{SU}(3)$ matrix via simplex weights $(1-\sqrt{1-s}, \sqrt{1-s}\,t, \sqrt{1-s}(1-t))$, three phases forming a uniform unit column $v \in S^5 \subset \mathbb{C}^3$, conjugate cross-product completion $S(v) \in \mathrm{SU}(3)$, and right multiplication by a Haar stabilizer $\operatorname{diag}(1, H)$ ($H \in \mathrm{SU}(2)$). Thus for every continuous simultaneously conjugation-invariant $F : G^2 \to \mathbb{C}$ (and any finite central quotient such as $G/\mathbb{Z}_6$), unweighted averages along this **same density-$1/(2\pi)$ zero subsequence** converge to $\int_{G^2} F(g, h)\,dg\,dh$.
4. **Odd-center-twisted 2D $\mathrm{SU}(2)$ heat-kernel weights:** By [@thm-ou-ch02-schur-orthogonality], $\int \chi_n(UVU^{-1}V^{-1})\,dU\,dV = 1/(n+1)$, so the one-plaquette odd-center-twisted heat kernel $K_t(-[U, V])$ (where $K_t(g) = \sum_{n\ge 0}(n+1)e^{-n(n+2)t}\chi_n(g)$) has partition function and identity peak

   $$
   Z_-(t) = \sum_{n \ge 0} (-1)^n e^{-n(n+2)t}, \qquad K_t(I) = \sum_{n \ge 0} (n + 1)^2 e^{-n(n+2)t}.
   $$

   Tightening the selection inequality to $u < w K_t(-[U, V]) / (2\pi K_t(I))$ produces unweighted zero samples of this interacting measure at maximum relative density $Z_-(t) / (2\pi K_t(I))$, scaling by Poisson summation as $(t/\pi)^{3/2}$ as $t \downarrow 0$ (`ARGUED / CERT`):

| Dimensionless Heat Time $t$ | Odd-Twisted Partition Integral $Z_-(t)$ | Max Achievable Zero Density $Z_-(t)/(2\pi K_t(I))$ |
| :---: | :---: | :---: |
| $1/4$ | $0.64177727725\ldots$ | $0.02244015826\ldots$ |
| $1$ | $0.95054808840\ldots$ | $0.12584254589\ldots$ |
| $2$ | $0.99752136036\ldots$ | $0.15720164049\ldots$ |

The value $1/(2\pi)$ is an asymptotic relative density as the height cutoff tends to infinity. In the supremum metric the volume within $r$ of the acceptance boundary is at most $(6+16/\pi)r$, with equality to first order as $r$ tends to zero. Each nondegenerate vertical slice contains a single arc. A steep part of the threshold graph also contributes jumps to horizontal slices. When the Fourier degree in each of the four coordinates is at most $K$, the liminf of $K$ times the mean error exceeds $1.73005$ for both pointwise majorants and minorants. [Appendix C.2](appendix-c.md#bounds-for-the-brackets-and-fourier-sums)

Averaging over the origin of the fourth phase isolates one contribution to the counting error. For $\tau\in[0,1)$ use the gate $\{u+\tau\}<F(p,q,v)$. Write $A_\tau(T)$ for the number accepted through height $T$, with multiplicity, and $N(T)$ for the full count. Each zero is accepted on a half-open arc of shifts of length $F=\sin^2p\sin^2q\,|\sin v|$, so $\int_0^1 A_\tau(T)\,d\tau=\sum_{0<\gamma\le T}F(p,q,v)$. The averaged count unconditionally satisfies

$$
\int_0^1 A_\tau(T)\,d\tau=\frac{N(T)}{2\pi}+o(T).
$$

For $|\sin v|$, the optimal one-sided mean errors at degree $n$ in $e^{2iv}$ are $\frac{2}{\pi}-\frac1m\cot\frac{\pi}{2m}$ and $\frac1m\csc\frac{\pi}{2m}-\frac{2}{\pi}$, where $m=n+1$. Hermite interpolation at the uniform grid and its half-step translate gives the brackets, and exact grid quadrature proves optimality. Each sine square contributes three modes, leaving the nine frequency progressions $2(ia+jb+k\theta_{12})$ with $a=\theta_{724}-\theta_{244}$, $b=\theta_{804}-\theta_{244}$, and $i,j\in\{-1,0,1\}$. In the zero count, a self-contained Gelfond–Hermite–Vandermonde lower bound (on the degree-$32$ field generated by $i$ and the four native arc phases) controls the first $O(\log\log T)$ modes in each of these nine near-prime-power sequences, and exponential decay controls their tails. The second derivatives of the squared Fejér brackets are concentrated near the cusp. The uniform Landau estimate controls the sum over the zeros of a nonnegative trigonometric polynomial bounding that concentration, so reflection via [@thm-ou-ch07-zeta-density-transfer] transfers the bracket sums as a whole. With $n\asymp\log T/\log\log T$ and a sufficiently small bandwidth constant, the phase average has unconditional error $O(T(\log\log T)^2/\log T)$. The count at the original phase origin also involves the nonzero modes in the fourth phase. [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

Convolution in the fourth phase with the unit-mass Fejér kernel of degree $K$ preserves the shift average and retains only the fourth-phase modes $|m|\le K$. Take synthetic phases $p=\pi/4$, $q=\pi/3$, and $v=\pi/2$, so the threshold is $3/8$. Use fourth phases $1/16+j/4$ in one sample and $3/16+j/4$ in the other, with $j=0,1,2,3$. At $\tau=0$ the sharp counts are $2$ and $1$, respectively. Both equally spaced grids cancel modes one through three, so degree-three smoothing gives $4\cdot(3/8)=3/2$ at every shift.

At degree four, the gate coefficient is $\int_0^{3/8}e^{-8\pi it}\,dt=1/(4\pi i)$. The Fejér kernel multiplies it by $1/5$, and the two fourth-mode grid sums are $4i$ and $-4i$. Combining positive and negative frequencies gives the two readings $3/2+(2/(5\pi))\cos(8\pi\tau)$ and $3/2-(2/(5\pi))\cos(8\pi\tau)$, respectively. [Derivation and numerical check for phase smoothing](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7262566752)

For the gate at a fixed origin, one can still check the window condition zero by zero at a specified height and bound the remaining tail by the full spectrum. Chapter 12 uses this method to bound the inverse-square weighted clock reading at $H=100$ and derives its signed first-order bias averaged over logarithmic cutoff heights ([@rem-ou-ch12-windowed-rate], [@prob-ou-ch12-windowed-haar-rate]).

## 2.4 Splitting Primes on the Shortest Arc and Area-Law Density Collapse {#sec-ou-2-4}

Twenty-two frequencies suffice for two Standard Model group elements. To integrate over an arbitrarily large finite lattice gauge graph, must we abandon the 19-point shell?

No—**the single shortest native arc $d^2 = 12$ between $P = (11, 11, 25)$ and $Q = (13, 13, 23)$ already contains infinitely many new rational subdivision angles $\mathbb{Q}$-linearly independent of one another and of all $22$ original frequencies** (`ARGUED / CERT`).

The construction is a miniature gem of algebraic number theory. In the symmetry plane $x_1 = x_2$, represent shell points by $z + x\sqrt{-2}$ with norm $z^2 + 2x^2 = 867$. The ring $\mathbb{Z}[\sqrt{-2}]$ is norm-Euclidean (nearest-integer rounding leaves remainder norm at most $1/4 + 2/4 = 3/4 < 1$). Pick any $m$ rational primes $p_j \equiv 1 \pmod 8$ ($p_j \neq 17$); every such prime splits in $\mathbb{Z}[\sqrt{-2}]$ as $p_j = \pi_j \bar{\pi}_j$. For any mesh cap $h > 0$, set $K = \lceil 4\pi\max(m, h^{-1})/\theta_{12}\rceil$. By Dirichlet pigeonhole approximation on the circle, there exist nonzero integers $|k_j| \le K$ such that each unit-norm rational phase $(\pi_j / \bar{\pi}_j)^{k_j}$ has positive argument at most $2\pi/K$, summing to at most $\theta_{12}/2$ so every rotated rational point stays strictly inside the arc $PQ$. Because the denominators of the original $22$ shell phases involve only the primes $2, 3, 17$, each new phase $(\pi_j / \bar{\pi}_j)^{k_j}$ has valuation $+k_j$ at $(\pi_j)$, $-k_j$ at $(\bar{\pi}_j)$, and zero at every other prime ideal; testing one prime ideal $(\pi_j)$ above each distinct rational prime $p_j$ therefore forces full $\mathbb{Q}$-linear independence! Recursively choosing infinitely many splitting primes supplies a countable independent frequency table capable of generating product Haar measures on any finite lattice graph. For each fixed finite set of angles, integer modes still have algebraic phases, so the unconditional equidistribution argument of Section 2.3 applies. The exact integer coordinate cost is nevertheless steep: for $m = 12$ and $h = 0.01$, the $12$ new segments consume just $2.30222\%$ of the arc $PQ$, yet clearing denominators demands a common integer scale factor with **$360{,}297$ decimal digits**.

A far sharper physical boundary emerges when we impose an **interacting two-dimensional heat-kernel area law** on a disk tiled by $N$ equal-area plaquettes of total heat time $t$, with normalized plaquette weight $\prod_{f=1}^N K_{t/N}(g_f)$:

- **Fixed-coordinate rejection sampling collapses super-exponentially:** If we keep the independent Haar plaquette coordinates fixed and merely filter zeros to obtain the interacting density, the maximum attainable relative density is $\rho_N = K_{t/N}(I)^{-N}$. Poisson summation for $\mathrm{SU}(2)$ yields

  $$
  \log \rho_N \;=\; -\frac{3}{2} N\log N \;+\; N\log\!\left(\frac{4t^{3/2}}{\sqrt{\pi}}\right) \;-\; t \;+\; o(1).
  $$

  As $N \to \infty$, the surviving zero density plunges at leading logarithmic scale like $N^{-3N/2}$ (with the explicit exponential prefactor $e^{N\log(4t^{3/2}/\sqrt{\pi}) - t}$ above): **no positive-density zero subsequence can simultaneously realize arbitrarily fine interacting marginals on fixed Haar coordinates** (`ARGUED`).
- **Conditional heat-kernel subdivision preserves the area law zero by zero:** Conversely, encoding the area action directly into the map from new independent angles to sub-plaquettes—sampling the root plaquette from $K_t(g)\,dg$ and subdividing any face of heat time $s + s'$ using three fresh angles drawn from the exact conditional law

  $$
  h \sim \frac{K_s(h)\,K_{s'}(h^{-1}g)}{K_{s+s'}(g)}\,dh, \qquad (g_1, g_2) = (h,\; h^{-1}g)
  $$

  —preserves the exact convolution law, enforces $g_1 g_2 = g$ **at every single zero**, yields consistent cylinder laws across all finite dyadic subdivisions, and reproduces the exact Wilson-loop area law $e^{-n(n+2)\tau A}$ in every irreducible representation $n$. The zeros and these algebraic phases provide the deterministic unweighted sampler. The string tension $\tau$ and the 2D lattice action remain external inputs (`MODEL`).

## 2.5 Finite Wilson Diffusion Criteria: Testing $D = 0$ Unification Against $1\,\mathrm{TeV}$ Inputs {#sec-ou-2-5}

We close this chapter by testing how finitely many Wilson-loop observables constrain unification dynamics on the quotient group $G = (\mathrm{U}(1)\times\mathrm{SU}(2)\times\mathrm{SU}(3))/\mathbb{Z}_6$ (with integer hypercharge $q = 6Y$). Consider any conjugation- and inversion-invariant convolution semigroup of plaquette distributions converging weakly to the identity as area $A \downarrow 0$. Every irreducible representation $R$ obeys $W_R(A) = \exp(-A\lambda_R)$.

Take the faithful quark doublet $Q = (q = 1, \mathbf{2}, \mathbf{3})$ ($\dim Q = 6$), write $\phi_Q := \operatorname{Re}\operatorname{tr} Q / 6$, and inspect the fourth-order test function $f := (1 - \phi_Q)^2$, which is strictly positive off the identity and whose derivatives through order three vanish at the identity. Decomposing $Q \otimes Q$ and $Q \otimes \bar{Q}$ into their eight irreducible summands yields the nonnegative **jump-defect functional** (`ARGUED`):

$$
D \;:=\; \lim_{a \downarrow 0} \frac{\mathbb{E}_a[f]}{a} \;=\; 2\lambda_Q - \frac{1}{72}\sum_{R \subset Q\otimes Q\text{ or }Q\otimes\bar{Q}} (\dim R)\,\lambda_R \;\ge\; 0.
$$

This single finite combination acts as a precision stethoscope for gauge dynamics:

1. **$D = 0$ uniquely forces pure quadratic Casimir diffusion:** Faithfulness of $Q$ implies $1 - \phi_Q \asymp |X|^2$ in Lie-algebra coordinates near the identity. Hence $D = 0$ kills both finite jumps and fourth moments at $o(a)$, locking the entire semigroup to three quadratic diffusion coefficients $(a_Y, a_2, a_3)$: for every admissible representation $(q, j; p, r)$ (satisfying $q + 6j + 2(p + 2r) \equiv 0 \pmod 6$),

   $$
   \lambda_{q, j; p, r} \;=\; a_Y q^2 \;+\; a_2\,j(j + 1) \;+\; \frac{a_3}{3}(p^2 + r^2 + pr + 3p + 3r).
   $$

   Conversely, any jump measure $\nu$ gives $D = \int f\,d\nu$ and bounds jumps of Hilbert–Schmidt amplitude $\|Q(g) - I\|_{\mathrm{HS}} \ge u$ by at most $144 D / u^4$.
2. **Finite Wilson unification identities vs. $1\,\mathrm{TeV}$ running-coupling inputs:** Let $C, W, e$ denote the hypercharge-zero color adjoint, the hypercharge-zero weak adjoint, and the $q = 6$ singlet lepton, whose decay rates are $3a_3$, $2a_2$, and $36a_Y$. Under the canonical normalization $g_1^2 = \frac{5}{3}g_Y^2$, equal gauge couplings correspond to $a_Y : a_2 : a_3 = 1/60 : 1 : 1$. Under $D = 0$ and $\lambda_W > 0$ (excluding the trivial semigroup, where both power identities hold with undefined ratios), **coupling unification is equivalent to two parameter-free Wilson identities**:

   $$
   W_C(A)^2 = W_W(A)^3, \qquad W_e(A)^{10} = W_W(A)^3 \qquad \Longleftrightarrow \qquad \frac{\lambda_C}{\lambda_W} = 1.5, \quad \frac{\lambda_e}{\lambda_W} = 0.3.
   $$

   Plugging the $1\,\mathrm{TeV}$ Standard Model running-coupling input pair directly into this two-dimensional heat-diffusion ansatz gives

   $$
   \frac{\lambda_C}{\lambda_W} \approx 4.1259\;\;(4.12589\ldots), \qquad \frac{\lambda_e}{\lambda_W} \approx 0.1610\;\;(0.160993\ldots),
   $$

   far outside $(1.5,\; 0.3)$! The Haar integrator itself lets $(a_Y, a_2, a_3)$ vary freely; it never hands us high-scale unification for free, nor can it replace four-dimensional renormalization-group running (the subject of [Volume II](ch04-gauge-crossings-and-monotone-barriers.md)). Moreover, when pure jumps or unified bare diffusion ($a \ge 0$, $a_Y : a_2 : a_3 = 1/60 : 1 : 1$) are allowed at these fixed $1\,\mathrm{TeV}$ ratios (normalized to $\lambda_W = 1$), separate small axial jumps drive the jump defect arbitrarily close to zero while keeping $D > 0$: $D_{\inf} = 0$ is **unattained** (tracking issue `#2646`).
3. **Sharp color-weak correlation cone and exact equality classification (`ARGUED`):** Letting $CW$ denote the outer tensor product of the color and weak adjoints and setting $K := \lambda_C + \lambda_W - \lambda_{CW}$, $u := |\operatorname{tr}_3|/3$, $v := |\cos\alpha|$, and $h := \phi_Q$, the exact pointwise identity

   $$
   (1 - h)^2 - (1 - u^2)(1 - v^2) \;=\; (u - v)^2 + (uv - h)(2 - h - uv) \;\ge\; 0
   $$

   proves $(1 - \phi_C)(1 - \phi_W) \le \frac{3}{2}(1 - \phi_Q)^2$ and shows that the projected joint cone in $(C, W, K, D)$ is the exact four-ray simplicial cone generated by $(1,0,0,0)$, $(0,1,0,0)$, $(0,0,0,1)$, and $(9/8, 4/3, 3/2, 1)$:

   $$
   K \;\ge\; 0, \qquad C \;\ge\; \frac{3}{4}K, \qquad W \;\ge\; \frac{8}{9}K, \qquad D \;\ge\; \frac{2}{3}K.
   $$

   The constant $3/2$ in $K \le \frac{3}{2}D$ is saturated **if and only if** the Lévy measure $\nu$ is supported almost everywhere on the phase-aligned equal-magnitude classes $u = v$ and $h = uv$ off the identity (with arbitrary bare Gaussian diffusion permitted, and even infinite-activity aligned measures allowed—not solely zero-fundamental-trace compound Poisson jumps: for instance, $\theta = 0$, $\cos\alpha = 1/2$, $\cos\beta = 1/4$ with color lift $\operatorname{diag}(1, e^{i\beta}, e^{-i\beta})$ has nonzero fundamental traces $1$ and $3/2$, lepton rate $0$, and $C = 27/32, W = 1, K = 27/32, D = 9/16 = \frac{2}{3}K$). At the fixed $1\,\mathrm{TeV}$ ratios ($\lambda_W = 1$), both pure jumps and unified bare diffusion ($a \ge 0$) realize precisely $0 \le K \le 9/8$ with strict inequality $D > \frac{2}{3}K$ (equality would force $C/W \le 3/2$; $K = 9/8$ forces $a = 0$, while $D \downarrow \frac{2}{3}K$ remains sharp; tracking issue `#2646`).

The lepton-rate projection adds the independent Gaussian coordinate $e=\lambda_e$ to this cone. For the external tensor-product correlation defects $K_{eW}=\lambda_e+\lambda_W-\lambda_{eW}$ and $K_{eC}=\lambda_e+\lambda_C-\lambda_{eC}$ the sharp bounds are $K_{eW}\le24D$ and $K_{eC}\le81D/4$. The sharp joint bound is $(2/3)K+K_{eW}/24+4K_{eC}/81\le(4/3)D$. Equality in any of these bounds requires a zero Lévy measure. The constants are approached by small jumps with equal squared lengths in the hypercharge and weak directions, the hypercharge and normalized color directions, or all three directions, respectively, with any remaining direction negligible. [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

Write the fixed normalized running-coupling rates as $(r_C,1,r_e)$. A unified bare diffusion is feasible exactly for $0\le a\le5r_e/3$. At fixed $a$ the realized pairs satisfy $0\le K\le9(1-2a)/8$ and $D>2K/3$. With a minimum jump gap $u_0$, a positive lower bound is $D\ge u_0^2(r_C-3a)/27$ whenever a measure is feasible. For each feasible positive gap a mixed color–weak jump strictly improves the best allocation of pure axial jumps. The endpoint $u_0=2\sqrt6$ is infeasible at these rates. [#3679](https://github.com/the-omega-institute/trureturing-books/issues/3679#issuecomment-7258772530)

::: {.example #ex-ou-ch02-commutator-and-wilson title="Hand Check of D = 0 on the Eight-Summand Quark Decomposition"}
Substitute the quadratic Casimir law $\lambda_{q,j;p,r}$ directly into $D$ to verify exact cancellation across all three gauge factors. For the quark doublet $Q = (1, \frac{1}{2}; 1, 0)$, we have $\lambda_Q = a_Y + \frac{3}{4}a_2 + \frac{4}{3}a_3$, so $2\lambda_Q = 2a_Y + \frac{3}{2}a_2 + \frac{8}{3}a_3$. Meanwhile $Q \otimes Q$ splits into $(q = 2,\; \mathbf{1}\oplus\mathbf{3},\; \bar{\mathbf{3}}\oplus\mathbf{6})$ (dimensions $3 + 6 + 9 + 18 = 36$) and $Q \otimes \bar{Q}$ splits into $(q = 0,\; \mathbf{1}\oplus\mathbf{3},\; \mathbf{1}\oplus\mathbf{8})$ (dimensions $1 + 8 + 3 + 24 = 36$), totaling $72$. Averaging sector by sector:

- **$a_Y$ sector:** only $Q \otimes Q$ carries $q^2 = 4$, giving $\frac{36 \times 4}{72} = 2$;
- **$a_2$ sector:** weak triplets ($j(j+1) = 2$) total $(9 + 18) + (3 + 24) = 54$ dimensions, giving $\frac{54 \times 2}{72} = \frac{3}{2}$;
- **$a_3$ sector:** color Casimirs are $0$ ($\mathbf{1}$), $\frac{4}{3}$ ($\bar{\mathbf{3}}$, dim $12$), $\frac{10}{3}$ ($\mathbf{6}$, dim $24$), and $3$ ($\mathbf{8}$, dim $32$), giving $\frac{12\cdot(4/3) + 24\cdot(10/3) + 32\cdot 3}{72} = \frac{16 + 80 + 96}{72} = \frac{192}{72} = \frac{8}{3}$.

All three coefficients match $2\lambda_Q$ identically, so $D \equiv 0$; every nonzero Lévy measure pushes $D$ strictly positive.
:::

We have seen how dual quaternion clocks and $22$ independent shell frequencies turn Riemann zeros into a non-commutative spectral probe and an optimal Standard Model Haar integrator.

The film below derives the limiting density using RH. Section 2.3 gives an unconditional derivation of the same density.

::: {.film src="two-quaternion-clocks"}
**Two quaternion clocks: the commutator defect, the Gram body, Hurwitz words and zeros as dice (2 min 48 s).** The cyan axis of $U = (1 + 2i)/\sqrt{5}$ and the magenta axis of $V = (1 + 2j)/\sqrt{5}$ span a white parallelogram, and the amber normal $u \times v$ marks the commutator defect $E = 16/25$; the ledger shows $x = y = 1/\sqrt{5}$, $z = 1/5$ and $|UV - VU|^2 = 4E = 64/25$ (computed on screen). The cyan wireframe is the admissible $(x, y, z)$ body, its skin $E = 0$ is where the clocks commute, and the amber dot is the sample; the green labels are the nonnegative three-anchor Gram determinant and the Lie-triple curvature identity ([@thm-ou-ch02-bargmann-gram]), with the worked values $16/25$ and $16$ computed on screen. The dots on the sphere are the images of the $x$-axis under the $186$ reduced Hurwitz words of length at most $3$, whose $186$ frames are all distinct (computed on screen); the green label is adjoint injectivity of reduced words ([@thm-ou-ch02-free-group-f3]). The violet panels are inverse spectral uniqueness and the doubling of the spectrum exactly when $E = 0$ (written argument); the closed-walk triangles and the shell ring are schematic, and the cyan panel is the three-probe interval certificate $\operatorname{Lip}_\infty \le 0.331$. The bar chart shows the first $128$ positive Riemann zeros: cyan bars of height $\sin^2 p\,\sin^2 q\,|\sin v|$, amber dots at $u$, and $16$ kept zeros beginning $8, 15, 28, 31, 38, 50$ (computed on screen); the limit density $1/(2\pi)$ in the violet panel rests on classical RH, an external Lean proof. The $22$ frequency tiles split $4 + 2 + 16$; the green labels are Schur orthogonality ([@thm-ou-ch02-schur-orthogonality]), from which the commutator character averages $1/(n+1)$ are argued and then recomputed exactly for $n = 0, 1, 2, 3$; the closing violet strip repeats that the zeros give a sampler, while couplings and lattice actions remain inputs (`MODEL`).
:::

Yet every equidistribution limit in this chapter relied on *asymptotic averages*. What can the Lean kernel prove *quantitatively* about harmonic phase sums, Fejér collisions, and Landau contour integrals—and which concrete finite zero windows (zeros #11431, #8236, and #8359) actually survive the physical selection cuts? That brings us to the closing chapter of Volume I: [Chapter 3](ch03-riemann-zeros-fejer-and-landau.md).
