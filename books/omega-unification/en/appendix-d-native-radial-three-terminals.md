# D.8.2 Radial Graphs and Three-Terminal Orthogonality on the Twelve Native Rays

## Which probe erasures still allow quaternion ray recovery? {#ou-native-ray-probe-erasures}

`MODEL` Represent an unknown real quaternion ray by a unit vector $u\in\mathbb R^4$. Each known surviving unit probe $a$ reports its exact fidelity $(a\cdot u)^2$ separately. The twelve probes split into the four coordinate axes and two groups of vectors $(1,\epsilon_1,\epsilon_2,\epsilon_3)/2$ according to the product of the three signs. Distinct sign vectors in the same group differ in two positions, and vectors from opposite sign groups differ in one or three. Each group is therefore an orthonormal basis, with fidelity $1/4$ between probes from different groups.

`ARGUED` The surviving reports determine every input ray exactly when each group loses at most one probe. The reports in each basis sum to one, so a single missing entry can be recovered. For two unit inputs $u,v$, set $D=uu^{\mathsf T}-vv^{\mathsf T}$. The sum of squared differences at the axis probes is $\sum_iD_{ii}^2$. Since $\operatorname{tr}D=0$, putting $\epsilon_0=1$ gives the difference $\tfrac12\sum_{i<j}D_{ij}\epsilon_i\epsilon_j$ at a half-integral probe. Over all eight sign triples, distinct sign monomials have zero product sum, and each monomial has squared sum eight. The total squared difference is thus $\operatorname{tr}(D^2)=2[1-(u\cdot v)^2]$, which vanishes exactly when the rays coincide. If a group loses two probes, use those two orthogonal rays as alternative inputs. The surviving probes in their group all report zero, and the other groups all report $1/4$.

In each group one can erase no probe or choose one of four to erase. The generating polynomial by erasure count is $(1+4t)^3$, giving $125$ labelled patterns that allow recovery. The minimum is nine surviving probes, attained by exactly $64$ designs. A recovered difference is the negative sum of the other three differences in its basis. By Cauchy–Schwarz, the completed sum of squares in each basis is at most four times its surviving sum. The surviving squared differences therefore sum to at least $[1-(u\cdot v)^2]/2$. The optimal weighted constants for individual erasure patterns remain to be determined. [Erasure criterion, count and stability bound](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7359713021)

## Why two-terminal elimination preserves the radial cone {#ou-native-radial-two-terminal-proof}

The native quaternion rays form the twelve tetrahedral rotations. Partition them into the three cosets of the Klein four subgroup. Equal rays have rotation distance zero, rays in different cosets are $2\pi/3$ apart, and distinct rays in one coset are $\pi$ apart. On each edge of a finite undirected multigraph give these pairs weights $x\ge y\ge z\ge0$, respectively. Sum over uniformly counted internal rays, leaving two distinct terminals. If every edge also satisfies $x+z\ge2y$, then the effective terminal weights obey $X\ge Y\ge Z$ and $X+Z\ge2Y$. The condition is necessary for an edge type to preserve the distance ordering on every graph that uses it.

**Can two orthogonal complements recover the plane of two inputs from the twelve gate readings?** For two distinct inputs in the same frame, the two remaining rays in that frame span the normal plane. For inputs in different frames, the first orthogonal complement within the twelve native rays is empty. Taking the complement again admits all twelve rays, whereas the true plane contains only three. For example, the normal plane to $[1]$ and $[(1+i+j+k)/2]$ in coordinates $1,i,j,k$ has equations $x_0=0,x_1+x_2+x_3=0$. Adding the normals $[i-j],[j-k]$ recovers the whole plane of this input pair. Orthogonality here means zero squared-overlap fidelity, corresponding to a reading of $1/2$ for the signed kernel $\kappa=(1+x\cdot y)/2$.

A fixed probe catalogue covering every input pair requires at least eight additional directions, even if arbitrary real rays are available. The 48 cross-frame pairs span 16 distinct planes, and each normal plane contains exactly three long-root rays $[e_i\pm e_j]$. Every long root belongs to four normal planes. Every other direction belongs to at most one. These incidences can be verified by taking third-order minors of the coordinates of two input pairs. Each normal plane requires two independent probes, giving the lower bound $32/4=8$. Remove any complete orthogonal long-root frame from the twelve long roots. The eight that remain supply at least two directions in every normal plane. An apparatus that can prepare the additional rational projective seed $[1+i]$ can generate the required directions from that seed with the native bilateral gates. [Integer verification of normal planes, minimal probe banks and common frame changes](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351382099)

How far from the input plane could the target be if every probe reports a small positive reading? Let $P$ be the orthogonal complement of the input plane. Mark the installed unit normals on its projective circle. If $G$ is the largest gap between successive marks, the hardest direction to detect lies at its midpoint. Suppose the normals span $P$ and every true squared overlap with the unit target is at most $\varepsilon$. The length of its orthogonal projection onto $P$ is then at most $\sqrt{\varepsilon}/\cos(G/2)$. With the minimal bank of eight long roots, some cross-frame plane has a gap of $2\pi/3$, giving an error factor of $2$. All twelve long roots give three evenly spaced marks in each cross-frame plane and reduce this factor to $2/\sqrt3$.

Making every gap strictly shorter than $\pi/3$ requires at least 52 added directions for the cross-frame inputs alone. Covering all 66 input pairs requires at least 60. The latter minimum has a direct gate construction. Prepare the twelve long roots from $[1+i]$ and a further 48 directions from $[2+i+j]$. These extra directions bisect the three gaps in each of the sixteen cross-frame normal planes. Each preparation takes at most one selected bilateral gate acting on its seed. The largest gap is now $\pi/4$ in a same-frame normal plane and $\pi/6$ in a cross-frame plane. These counts take the twelve native rays as freely available and use the same real inner product for probes and inputs. [Gap counts, minimum probe banks and gate addresses](https://github.com/the-omega-institute/trureturing-books/issues/3967#issuecomment-7351901403)

To prove sufficiency, call two cosets $+$ and $-$ and label each of their four rays by $a\in\mathbb F_2^2$. Fix all internal vertices in the third coset and their labels; their edges to the other cosets have weight $y$. For two remaining spins with signs $\sigma_i,\sigma_j$, twice the edge weight is $A+\sigma_i\sigma_j B$. With $I=1_{a_i=a_j}$ and $H=2I-1$, expand $A=(z+y)1+(x-z)I$ and $B=(y-z)H+(x+z-2y)I$. The coefficients are nonnegative. Subtract opposite terminal signs from equal terminal signs at fixed terminal labels $0,d$. Summing the internal signs selects the $B$-edge sets odd at the terminals and even elsewhere. Contract equality edges and discard constant edges. The surviving $H$-edges have just these terminal parities after contraction.

Write $Q(p,q)=p+q+pq$ over $\mathbb F_2$, so $H(a,b)=(-1)^{Q(a+b)}$. For distinct terminal vertices, take $d=0$ or $d=(1,0)$ by symmetry. Expanding the exponent leaves $Q(d)+p^TMq+1_{d\ne0}v^Tq$, where $M$ is the interior adjacency matrix modulo two with loops omitted, and $v$ gives the second terminal's interior edge multiplicities modulo two. Summing the $m$ interior $p$-coordinates imposes $Mq=0$. At $d=0$ the result is $C=2^m|\ker M|$. At $d\ne0$ it is $-C$ or zero by character orthogonality. Contracting the terminals together gives zero for unequal labels and a nonnegative count for equal labels. Thus each nonnegative expansion term contributes $(C,-C)$ or $(C,0)$ to $(X-Y,Z-Y)$, proving the inequalities. [Full proof](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304253090)

For necessity, normalize a single edge so $x+8y+3z=1$. Uniform averaging over the full group and over the Klein subgroup gives nested orthogonal projections. On the two nonconstant summands the eigenvalues are $s=x+3z-4y$ and $t=x-z$. At depth two, the difference between the one-ray weights at $2\pi/3$ and $\pi$ is $(t^2-s^2)/4$. Thus $x+z<2y$ reverses the ordering in two steps. An actual selection among the 64 bilateral labels realizes $x=y=1/9$, $z=0$. At each native input retain every order-three relative increment and four of the eight identity labels by one fixed right-letter sign. The acceptance probability is $36/64$. After two independent accepted steps the three per-ray weights are $9/81,6/81,8/81$. Fresh positions of a fixed-depth six-prime word have the required independent Haar bits in the positive-zero limit. The preparation includes the half-integer branch of the bilateral rotors. [Label counts and squared-angle action threshold](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7304035913)

## Two stars with the same pair marginals {#ou-native-radial-three-terminal-forests}

`MODEL` Assign a native ray to each vertex of a finite undirected multigraph. The weight of an assignment is the product of its edge weights. Normalize by the positive partition sum to obtain a probability law. Every edge lies in the radial cone above. There are no additional vertex weights. Take three distinct terminals $A,B,C$ and prescribe the full $12\times12$ joint table of each pair to be $P/12$. In the conditional kernel $P$, the **per-ray** probabilities for an equal ray, a different coset, and a distinct ray of the same coset are respectively

$$
\left(\frac{23}{200},\frac{33}{400},\frac{3}{40}\right).
$$

The three classes contain $1,8,3$ rays in each row, so the row sums to one. We ask for the probability $q$ that the three terminal rays are pairwise orthogonal, with $A=[1]$ as the common reference.

`ARGUED` Take integer representatives $2e_0,\ldots,2e_3$ and the eight vectors $(1,\pm1,\pm1,\pm1)$, all of squared norm $4$. The absolute integer dot products in the three classes above are $4,2,0$, respectively. The coordinate axes form one coset. The product of the last three signs distinguishes the other two. Let $G$ be the Gram matrix of **real inner products** between the three unit representatives. By the equality condition in Hadamard's inequality, $\det G=1$ precisely when the labels are distinct and belong to the same coset. Reversing a representative changes the signs in its row and column together and preserves the determinant.

In the quaternion ray model, cancellation in AXIOM-Ω lets us choose $[1]$ as the identity for the comparison, and bilateral fidelity preserves the pair readings under a common change of reference. The fidelity $\kappa$ here is the squared real inner product and takes the three values $1,1/4,0$. Law II uses $\kappa$ as the entries of its fidelity kernel, whereas $G$ uses the signed inner products. The frozen Gram result gives nonnegativity of the normalized determinant. The equality condition and the graph probabilities follow from the arguments on this page. Graph weights are invariant under simultaneous permutations of the cosets and of their labels, so $A$ is uniform and conditioning on $A=[1]$ leaves $q$ equal to the unconditioned probability. [The three laws of AXIOM-Ω](https://github.com/the-omega-institute/trureturing-books/blob/e43ef0c8359992a70823bcabd3949387b1b5bd5e/books/omega-math/en/ch01-axiom-omega-and-cic.md#def-ch01-axiom-omega) · [Normalized Gram determinant](https://github.com/the-omega-institute/trureturing-books/blob/e43ef0c8359992a70823bcabd3949387b1b5bd5e/books/omega-math/en/ch06-bargmann-gram-spherical-trigonometry.md#def-ch06-bargmann-and-gram3) · [Frozen Gram nonnegativity theorem](https://github.com/the-omega-institute/trureturing-books/blob/e43ef0c8359992a70823bcabd3949387b1b5bd5e/books/omega-math/en/ch06-bargmann-gram-spherical-trigonometry.md#thm-ch06-detgram3-nonneg)

The bilateral gates of §38.18 supply native labels for these rays. The pi-free S-arc clock divides arclength by a prescribed constant speed. The graph model assigns weights to projective endpoints. Equal travel time and Hopf projection each have their own observation conditions. [Constant-speed arcs and bilateral gates in *Quantum Geometry*, §38.18](https://github.com/the-omega-institute/trureturing-books/blob/e43ef0c8359992a70823bcabd3949387b1b5bd5e/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md)

In the two-step example using pure quaternion conjugation with initial axis $k$, both $(1,1)$ and $(i,j)$ end at $+k$, while $(i,1)$ and $(1,j)$ end at $-k$. The directed endpoints $+k$ and $-k$ have different readings and lie on the same ray under RayEquiv. [Half-turn example in D.10](https://github.com/the-omega-institute/trureturing-books/blob/7e9b989f3197386b713925ebe7a3e1fe5e98b0df/books/omega-unification/en/appendix-a-cayley-label-information.md#L953)

First join the terminals to one hidden vertex. With $(30,9,6)$ on each arm, $q=129/4000$. With $(26,11,2)$ on each arm, $q=457/12000$. Both stars give the three prescribed joint tables. Given $A=[1]$, there are six eligible ordered labels for the other two terminals. For any such pair, the three hidden labels agreeing with a terminal contribute $3xz^2$, the fourth label in the same coset contributes $z^3$, and the eight labels in the other cosets contribute $8y^3$. Both arm weights have row sum $120$, giving $q=6(3xz^2+z^3+8y^3)/120^3$.

These two values exhaust the possible readings on forests. Separate components would give independent uniform marginals. Since $P$ is nonuniform, all three terminals belong to one tree. Eliminating branches outside the minimal subtree joining the terminals contributes only label-independent row sums. Divide each remaining edge weight matrix by $d=x+8y+3z$. Its eigenvalues on constants, on vectors summing to zero within each coset, and on contrasts between cosets, respectively, are

$$
1,\qquad \lambda=\frac{x-z}{d},\qquad \mu=\frac{x+3z-4y}{d}.
$$

All edges share these three spaces, so their eigenvalues multiply in series. Number the effective arms at the junction of the three terminal paths by $1,2,3$. The pair kernel $P$ gives $\lambda_i\lambda_j=1/25$ and $\mu_i\mu_j=1/100$ for every distinct pair of arms. The $\lambda_i$ are nonnegative, hence all are $1/5$. The $\mu_i$ have a common sign and absolute value $1/10$. A zero-length arm would have $\lambda_i=1$, so the junction is hidden. The row sum and the two eigenvalues determine the arm weights. The positive sign gives $(30,9,6)/120$, and the negative sign gives $(26,11,2)/120$. Multiplying two arm kernels also verifies the joint tables directly.

## A triangle with the same pair marginals {#ou-native-radial-three-terminal-triangle}

`ARGUED` Use only the three terminals and give each edge weights $(x,1,z)$. Let $i$ count equal-ray pairs and $j$ count distinct-ray pairs within a coset. The table counts ordered triples.

| $(i,j)$ | $(3,0)$ | $(1,2)$ | $(1,0)$ | $(0,3)$ | $(0,1)$ | $(0,0)$ |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| $n_{ij}$ | 12 | 108 | 288 | 72 | 864 | 384 |

For example, there are $3\cdot4\cdot3\cdot2=72$ ways to choose three distinct rays in the same coset. Put $Z=\sum_{i,j}n_{ij}x^iz^j$. By exchangeability of the terminals, the two pair probabilities are $\mathbb E i/3$ and $\mathbb E j/3$. Simultaneous relabeling acts transitively on ordered ray pairs in each class, so setting these probabilities to $23/200$ and $9/40$ fixes all three joint tables to $P/12$. The equations are

$$
\begin{aligned}
F(x,z)&=\sum_{i,j}(200i-69)n_{ij}x^iz^j=0,\\
H(x,z)&=\sum_{i,j}(40j-27)n_{ij}x^iz^j=0.
\end{aligned}
$$

`CERT` The combination $F+(59/3)H$ eliminates $x^3$ and gives $x=(11z^3+14z-20)/(10-11z^2)$. At the rational endpoints $0.91284322586273099$ and $0.91284322586273100$ for $z$, the values of $H(x(z),z)$ are positive and negative, respectively. Throughout the interval the numerator of $x(z)$ is positive and increasing, and its denominator is positive and decreasing. The box satisfies $x>1>z>0$ and $x+z>2$. Continuity gives a root. Bounding the positive-coefficient polynomial $Z$ at the interval endpoints yields

$$
0.030791813311668<q_\triangle=\frac{72z^3}{Z}<0.030791813311670<\frac{129}{4000}.
$$

Run the program from this edition with Python 3 to enumerate the $12^3$ triples, check the full joint tables of both stars, and reproduce the rational root interval and reading bounds. [Exact arithmetic certificate](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/ch39-omega-research/replay/native-three-terminal-radial-certificate.py)

`ARGUED` The triangle reading also applies whenever the hidden vertices can be eliminated one at a time with at most two neighbors at elimination, leaving only the three terminals. Self-loops contribute constants and parallel edges can be combined before counting neighbors. A hidden vertex with at most one neighbor contributes a constant. A hidden vertex with two neighbors contributes an effective edge between them. Two-terminal closure keeps these operations in the radial cone. Fill in missing terminal edges with constant weights. The joint tables have positive entries throughout, so every remaining edge gives positive weight to all three pair classes.

On each edge divide by its weight for different cosets. Take the logs of the equal-ray and distinct-ray same-coset weights as the two parameters. The gradient of the log partition sum gives the means of the two indicators per edge. Its Hessian is the strictly positive definite covariance matrix of the six indicators. With the terminals in three different cosets all six indicators vanish. For each terminal pair, placing that pair in one coset and the third terminal in another makes it possible to set either indicator of that pair to one with the rest zero. Thus every nonzero linear combination has positive variance, and distinct parameter vectors have distinct gradients. The three tables uniquely fix the normalized edge weights. Hence this elimination gives the same three-terminal law as the equal-weight triangle. For example, it applies to one hidden vertex with three arms whenever one arm has positive constant weight.

For any three given hidden arms with positive different-coset weights, the six terminal-edge parameters admit a unique fit among positive weights. Indeed, the weight $s_\tau$ left by the hidden vertex is positive for every terminal triple $\tau$. If the terminals occupy at most two cosets, put the hidden vertex in an unused coset. If they occupy all three, give it the same ray as the first terminal. Both choices work even when an arm gives zero weight to distinct rays in the same coset.

Let $T(\tau)$ collect the six indicators above and let $m$ be their target mean. The positive triangle law expresses $m$ as a strictly positive weighted average over all $T(\tau)$. For each unit vector $e$, the maximum of $\langle e,T(\tau)-m\rangle$ over triples is positive, since the support contains zero and all six unit vectors. By compactness of the unit sphere this maximum has a uniform lower bound $\eta>0$. Thus $f(\lambda)=\log\sum_\tau s_\tau e^{\langle\lambda,T(\tau)-m\rangle}$ is at least $\log\min_\tau s_\tau+\eta\|\lambda\|$ and attains a finite minimum. The positive definite Hessian makes the minimizer unique, and its vanishing gradient gives the three target tables. To decide whether the given arms admit a graph in the prescribed class, it remains to check $x\ge1\ge z>0$ and $x+z\ge2$ for each fitted terminal edge $(x,1,z)$. [Positive fits and the radial cone condition](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7351468775)

The cone condition excludes some strong arms. Divide each terminal edge by its equal-ray weight. The product of the terminal factors is then one when all three rays agree and at most one on every other assignment. Adding the terminal edges can only increase the probability of complete agreement or leave it unchanged. In the bare star the terminals are independent given the hidden ray. Its arms must therefore satisfy the following necessary condition for a fit in the cone.

$$
\frac{\prod_a x_a+8\prod_a y_a+3\prod_a z_a}{\prod_a(x_a+8y_a+3z_a)}<\frac{23}{200}.
$$

The numerator counts the three possible relations of the common terminal ray to the hidden ray. The strict upper bound follows because the prescribed $\Pr(A=B)=23/200$ also counts $A=B\ne C$, which has positive probability. For example, three arms of weight $(11,1,1)$ give $61/484>23/200$ on the left. No choice of terminal edges in the cone can fit the prescribed tables for this star.

**Which way do three weak hidden arms move the reading?** `ARGUED` Add one hidden vertex to the triangle and normalize its three arm weights to $(1+u_a,1,1-v_a)$ with $0\le v_a\le u_a$. There is an $\epsilon>0$ such that whenever all three $u_a$ lie in $(0,\epsilon)$, the six normalized terminal-edge parameters can be fitted uniquely to preserve the three tables exactly, and $q>q_\triangle$. The arms may approach constant weights at different rates.

For fixed arms the Jacobian from terminal log weights to the six pair probabilities is again the covariance matrix above. Its invertibility at constant arms gives an analytic fit by the implicit function theorem. The initial triangle weights lie in the interior of the cone, so the fitted weights stay in the cone for small perturbations. Strict convexity for positive weights gives uniqueness. Under the triangle law let $R$ be the residual after projecting the orthogonality indicator $O$ onto the constant and six pair indicators by least squares. For a log-weight perturbation $f$, refitting removes its projection onto the pair statistics to first order, giving a response $\mathbb E[Rf]$ at fixed marginals. Permuting the terminals preserves the triangle law and $O$, so projecting onto $1,i,j$ suffices to compute $R$.

For hidden label $d$, let $E_a(d)$ indicate equality with terminal $a$ and $D_a(d)$ a distinct ray in the same coset. Eliminating the hidden vertex averages $\prod_a(1+u_a E_a-v_a D_a)$ over $d$. The linear terms are constant and each two-arm term depends on the relation of just one terminal pair. The normalization and terminal weights absorb all of them. Taking the logarithm adds only terms of these same forms through degree three. Thus the first possible nonzero term in $q-q_\triangle$ is

$$
\frac1{12}\,\mathbb E\!\left[R\sum_d\prod_{a=1}^3 (u_a E_a(d)-v_a D_a(d))\right].
$$

`CERT` All eight cubic monomials have positive coefficients. Their signs can be recovered from the six rows of the table. Fix a monomial and, within each row $(i,j)$, average the number of hidden labels satisfying its three selected relations. Multiply by $(-1)^{\#v}$, where $\#v$ counts the factors $v_a$, and call the result $g$. Write $w_{ij}=n_{ij}x^iz^j$ and let $B_f$ have rows $(1,i,j,f)$. The Schur complement in the least-squares normal equations gives the coefficient the sign of $\det(B_O^T\operatorname{diag}(w)B_g)$, since the Gram determinant of the first three columns and the normalization are positive. Expand over four-row subsets. Each term is a product of two minors and four weights $w_{ij}$. On the rational root interval above, use lower weight endpoints for positive terms and upper endpoints for negative terms. All eight resulting lower bounds are strictly positive. [Label enumeration and rational lower bounds](https://github.com/the-omega-institute/trureturing-experiments/blob/931ae465d626bbb0ab098250eecdbbe4afaa32a2/experiments/ch39-omega-research/replay/native-three-terminal-radial-certificate.py)

When any arm is constant, two-neighbor elimination gives $q=q_\triangle$. Every nonzero term in the analytic expansion therefore contains a variable from each arm. Since $v_a\le u_a$, the terms of degree four and higher sum to $O(u_1u_2u_3\max_a u_a)$. The positive coefficient of $u_1u_2u_3$ alone dominates this remainder.

Strong arms can make the three tables impossible to fit simultaneously. Give each arm of a hidden star the weights $(14,5,2)$. If a positive fit exists, uniqueness and terminal symmetry force all three terminal edges to have the same normalized weights $(x,1,z)$. Let $i,j$ count terminal pairs on the same ray and on distinct rays in the same coset. In the order $(3,0),(1,2),(1,0),(0,3),(0,1),(0,0)$, summing over the hidden label and dividing by twelve gives $314,122,170,98,110,125$. Multiply each class by its multiplicity $12,108,288,72,864,384$, respectively, and by $x^iz^j$. The targets are $\mathbb E i=69/200$ and $\mathbb E j=27/40$. Clear the partition function in $200\mathbb E i-69$ and $40\mathbb E j-27$. Taking three times the first equation plus fifty-nine times the second gives $(1700-1342z^2)x=1078z^3+1540z-2500$. In the cone $0<z\le1$, so $x\le59/179$, contradicting $x\ge1$. [Integer enumeration and marginal equations](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7366863806)

**Arms that reward only exact agreement.** `ARGUED` For three arms $(1+u_a,1,1)$ with $u_a\ge0$, the direction persists at every finite strength for which terminal edges in the cone fit the three tables. Set $D=12+\sum_a u_a$, $E=\sum_{a<b}u_au_b$ and $P=u_1u_2u_3$. Summing out the hidden ray gives $D$ for three distinct rays, $D+u_au_b$ when just $a,b$ agree, and $D+E+P$ for full agreement. Absorb the three pair factors $1+u_au_b/D$ into their respective terminal edges. Only full agreement receives a residual multiplier $r$, with

$$
r=\frac{1+(E+P)/D}{\prod_{a<b}(1+u_au_b/D)},\qquad
(r-1)D^3\prod_{a<b}(1+u_au_b/D)=P(12D-P).
$$

The bare star has full-agreement probability $p=(D+E+P)/\prod_a(12+u_a)$, so $(12p-1)\prod_a(12+u_a)=11(P-12D)$. Adding terminal edges in the cone can only increase $p$ or leave it unchanged. The component bound below gives $p\le9/200<1/12$, hence $P<12D$. Thus $r>1$ whenever all three arms are nonconstant.

For each intermediate $r>0$, the positive fit exists and is unique by the same convexity argument as for the triangle. Terminal symmetry makes its six class weights $w_k=n_{ij}x^iz^j r^{I_k}$, where $I$ indicates full agreement. Eliminating the full-agreement term from the two mean equations again gives $x(10-11z^2)=11z^3+14z-20$, which forces $z>4/5$ since $x>0$. At fixed means, the derivative of $q$ with respect to $\log r$ has the sign of the projected determinant above with $g=I$. Number the six table rows from zero. The four nonzero products of minors for row sets $0123,0134,0135,0234$ have coefficients $8,8,18,-4$. Inserting the table counts gives the determinant

$$
214990848\,r x^4 z^4(xz+3z^2+3z-4)>0.
$$

Indeed $3(4/5)^2+3(4/5)-4=8/25$. The reading therefore increases strictly from its triangle value at $r=1$. Equality holds exactly when some arm is constant. For arms that distinguish different cosets from distinct rays within a coset, the paragraphs on three identical arms at the end of this section settle the direction when the three arms are equal; for three different arms the general finite-strength question remains open. [Elimination and the fixed-marginal derivative](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7356321136)

A reward for matching rays can also propagate along a chain of three hidden vertices. Give the nine terminal arms and the two chain edges weights $1+u_e\mathbf1_{=}$ with $u_e\ge0$. Expand the edge factors. Write $D$ for the terms in which all terminals are separate, $B_{ij}$ for those joining only the indicated pair, and $F$ for those joining all three. Each component without a terminal can choose any of twelve labels. Put $B=\sum B_{ij}$. When the three terminal edges fit the prescribed marginals, the probability that all three labels agree in the bare hidden graph is at most $9/200$, giving $191F\le1096D-92B$. The all-equal multiplier becomes $r=(D+B+F)D^2/\prod_{i<j}(D+B_{ij})$. Subtracting its denominator from its numerator gives $H+(6D-F)M$, where $H$ and $M$ have nonnegative integer coefficients. Since $F<6D$, monotonicity gives $q\ge q_\triangle$. Equality holds exactly when each hidden component connected by positive chain increments has positive arms to at most two terminals. [Coefficient decomposition and equality test](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7362649919)

Weak terminal arms extend this comparison to any finite hidden graph, including graphs with cycles. Let $H$ count hidden edges and $A$ count terminal arms, give each edge only a reward for matching rays, and put $C=12^H2^A$. If every nonnegative terminal-arm increment is less than $1/(24C^3)$, then fitting the prescribed marginals with terminal edges in the cone gives $q\ge q_\triangle$. To see when the inequality is strict, write $\theta=u/(12+u)$ for a hidden edge of strength $u$. In the resulting random-cluster expansion each component receives an independent uniform ray. In the numerator of the all-equal multiplier minus one, the cubic term sums over one arm from each terminal, weighting the probability that the three attachment vertices lie in one component. The support of every nonzero higher-order monomial must connect all three terminals, so it contains such a triple and at least one additional arm factor. The strength bound ensures that the cubic term determines the sign. Thus $q>q_\triangle$ exactly when a component of positive hidden edges is joined to all three terminals by positive arms. [Random-cluster expansion, remainder bound and equality criterion](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7364300107)

**Three identical arms on the cone boundary.** `ARGUED` When an arm also penalizes distinct rays in the same coset, the direction can still be determined along $(1+t,1,1-t)$ for $0\le t\le1$. Sum out the hidden ray and divide by $12-6t$. The six class factors are $S=(1+3c+2b,1+c,1+c+b,1+b,1,1)$, where $c=t^2/3$ and $b=t^3/[3(2-t)]$. Set $f_k=S'_k/S_k$, $U=f_0-3f_1$, $V=3f_2-f_0$, $W=f_2-f_1$ and $T=f_3$. In the projected determinant for the fixed-marginal derivative, the nine nonzero products of minors have coefficients that are positive multiples of $U+2T,V+T,W+T,3W+2T,T$. For $0<t\le1$, the inequality $(3-t)(1+c)\ge2t(2-t)$ gives $U\ge0$. Also $S_0\ge S_2$ and $S'_0\le3S'_2$ give $V\ge0$. Since $b/(1+c)$ increases, $W\ge0$, and $T>0$. Thus the positive fit has a strictly increasing reading, including wherever terminal edges in the cone realize that fit. [Class factors and all minor coefficients](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357499941)

**Three identical arms.** `ARGUED` The previous paragraph stays on the boundary of the cone. Now let the three arms all equal $(x,1,z)$ anywhere in the cone: $x\ge1\ge z\ge0$ and $x+z\ge2$. If terminal edges in the cone fit the three tables exactly, then $q\ge q_\triangle$, with equality exactly at $(x,z)=(1,1)$, the constant arm. More precisely, for $x\ge4$ no fit lies in the cone; for $x\le4$ the positive fit always has $q>q_\triangle$ unless $(x,z)=(1,1)$, and this half does not require the terminal edges to lie in the cone.

By uniqueness and terminal symmetry the three terminal edges all equal $(X,1,Z)$. Number the six classes of the table above $0,\dots,5$ in order. Summing out the hidden ray gives the class factors

$$
\begin{aligned}
s_0&=x^3+3z^3+8,& s_1&=x^2z+xz^2+2z^3+8,\\
s_2&=x^2+x+3z^2+3z+4,& s_3&=3xz^2+z^3+8,\\
s_4&=2xz+x+2z^2+3z+4,& s_5&=3(x+3z).
\end{aligned}
$$

The class weights are $w_k=n_ks_kX^iZ^j$, and the reading $q$ is the probability of class $3$. Put $A=s_0s_5^2/s_2^3$, $B=s_1s_5^2/(s_2s_4^2)$ and $C=s_3s_5^2/s_4^3$. Then $w_k=s_5\,n_km_k\tilde X^i\tilde Z^j$ with $m=(A,B,1,C,1,1)$, $\tilde X=Xs_2/s_5$ and $\tilde Z=Zs_4/s_5$. Hence the six fitted class probabilities depend only on $(\log A,\log B,\log C)$: they are what one gets by multiplying the six class weights of the triangle by the $m_k$ and fitting again. Write $Q(\log A,\log B,\log C)$ for this reading, so that $Q(0,0,0)=q_\triangle$. At fixed marginals, the partial derivative of $Q$ with respect to $\log m_k$ is $p_kR_k$, where $p$ is the current fitted law and $R$ is the residual of the indicator of the orthogonal event after projection on $1,i,j$ under that law. Let $W=\sum_kw_k$ and let $\Delta>0$ be the Gram determinant of $1,i,j$ with weights $w_k$. Then $p_kR_k=N_k/(W\Delta)$ for $k=0,1,3$, where

$$
\begin{aligned}
N_0&=2w_0w_3(4w_1w_2+4w_1w_4+9w_1w_5-2w_2w_4),\\
N_1&=-2w_1w_3(12w_0w_2+12w_0w_4+27w_0w_5+2w_2w_4+3w_2w_5),\\
N_3&=w_3(16w_0w_1w_2+16w_0w_1w_4+36w_0w_1w_5+4w_0w_2w_4+9w_0w_4w_5\\
&\qquad{}+4w_1w_2w_4+4w_1w_2w_5+w_1w_4w_5+w_2w_4w_5).
\end{aligned}
$$

For all positive weights $N_1<0<N_3$, and moreover $-N_1-3N_0=2w_2w_3(6w_0w_4+2w_1w_4+3w_1w_5)>0$ and $3N_3+2N_1=w_3w_4(12w_0w_2+27w_0w_5+4w_1w_2+3w_1w_5+3w_2w_5)>0$. Writing $\rho_0,\rho_1,\rho_3$ for the partial derivatives of $Q$ with respect to $\log A,\log B,\log C$, we get $\rho_1<0$, $\rho_0<\frac13\lvert\rho_1\rvert$ and $\rho_3>\frac23\lvert\rho_1\rvert$.

`CERT` On the part of the cone with $x\le4$ there are three sign facts, in which $P_a$ and $P_b$ are the polynomial quotients. First, $s_2s_4^2-s_1s_5^2=(1-z)P_a$ with $P_a\ge0$, so $\log B\le0$. Second, $s_3s_5^2-s_4^3=(1-z)^2P_b$ with $P_b\ge0$, so $\log C\ge0$. Third, $s_0s_3^2-s_1^3=(x-z)^3T$ with $T=64+40z^3+24xz^2+5z^6+9xz^5+3x^2z^4-x^3z^3$; here $T>0$ whenever $xz\le4$, and in the cone $x=z$ occurs only at $(1,1)$, so away from that point $\log A-3\log B+2\log C=\log\frac{s_0s_3^2}{s_1^3}>0$. Two more facts: every arm with $A>1$ satisfies $A\le\frac{13}{10}$, $B\ge\frac{17}{20}$ and $C\le\frac{13}{10}$; and for every triple of multipliers $(A,B,C)$ in $[1,\frac{13}{10}]\times[\frac{17}{20},1]\times[1,\frac{13}{10}]$ the fitted values satisfy $B(\tilde X\tilde Z+3\tilde Z^2+3\tilde Z)-4>\frac35$. Substituting $w_k=n_km_k\tilde X^i\tilde Z^j$ turns the bracket of $N_0$ into $124416\,\tilde X\tilde Z\,\bigl(B(\tilde X\tilde Z+3\tilde Z^2+3\tilde Z)-4\bigr)$, so $\rho_0>0$ on this box; this extends the factor $xz+3z^2+3z-4$ found above to the model with multipliers.

`ARGUED` Let $(x,z)\ne(1,1)$ lie in the cone with $x\le4$, and put $L=(\log A,\log B,\log C)$. Differentiating along the segment $tL$, $0\le t\le1$, gives $\frac d{dt}Q(tL)=\rho_0\log A+\rho_1\log B+\rho_3\log C$ with the partial derivatives taken at $tL$. If $\log A\le0$, the comparison of the three partial derivatives and $\log B\le0\le\log C$ show that the right side is at least $\frac13\lvert\rho_1\rvert\,(\log A-3\log B+2\log C)>0$. If $\log A>0$, the multipliers $(A^t,B^t,C^t)$ stay in the box above, so $\rho_0>0$, and the three terms on the right are nonnegative with the first one positive. In both cases the derivative is positive, and integration gives $q=Q(L)>Q(0,0,0)=q_\triangle$.

Now take $x\ge4$. A fit in the cone has $X\ge1\ge Z$, so every $X^iZ^j$ is at most $X^3$, and $\sum_kn_ks_k=12(x+3z+8)^3$; hence the all-equal class has probability $p_0\ge s_0/(x+3z+8)^3$, while the equal-ray marginal $3p_0+p_1+p_2=\frac{69}{200}$ gives $p_0<\frac{23}{200}$. For $x\ge11$ we have $200s_0-23(x+3z+8)^3\ge200x^3-23(x+11)^3>0$, a contradiction. `CERT` For $4\le x\le11$ and $0\le z\le1$, split this rectangle into $814$ boxes; on each box the fitted terminal edge satisfies $Z>1$ or $X+Z<2$, so it lies outside the cone. One program recomputes the identities used here, the expansions of the $N_k$, the nonnegativity of $P_a$ and $P_b$ (Bernstein coefficients in rational arithmetic), the multiplier box (rational boxes) and the two enclosures of the fitted root (ball arithmetic with outward rounding and the Krawczyk test). For three different arms that distinguish all three relations the direction is still undecided. [Recomputation for identical arms](https://github.com/the-omega-institute/trureturing-experiments/blob/32ec6d11f9a42d7c59ecec256c9c19b7063da476/experiments/ch39-omega-research/replay/native-symmetric-arm-certificate.py)

## Strict bounds for all finite graphs {#ou-native-radial-three-terminal-bound}

`ARGUED` Split each edge into three nonnegative terms and let $T$ record the edges on which the final term is chosen.

$$
z\,1_{\{\text{same coset}\}}+y\,1_{\{\text{different cosets}\}}+(x-z)\,1_{\{\text{same ray}\}}.
$$

Expanding the product of the edge weights gives a joint law on the labels and $T$. Given $T$ and the coset of each vertex, every connected component of $T$ independently chooses one of its four labels uniformly. Two terminals $U,V$ in the same $T$ component have equal rays. If they share a coset and belong to distinct components, their rays agree with probability $1/4$. The prescribed table gives an equal-ray probability of $23/200$ and a same-coset probability of $17/50$, so

$$
\Pr(U\leftrightarrow_T V)=
\frac43\left(\frac{23}{200}-\frac14\cdot\frac{17}{50}\right)=\frac1{25}.
$$

Pairwise orthogonality requires all three terminals to share a coset and to occupy three distinct $T$ components. Then the three independent labels are all distinct with probability $3/8$. Requiring only $A,B$ to share a coset and to be in distinct components gives $q\le(3/8)(17/50-1/25)=9/80$.

Both inequalities are strict even for graphs with zero weights. Positivity of the partition sum gives $x>0$ on every edge. If $y=0$ then $z=0$, so contract all edges forcing equal rays. The terminals stay distinct, since a contraction identifying two would contradict their joint table. Discard the self-loops, which have positive constant weight. Every remaining edge directly joining two terminals has $z>0$, because their table assigns positive probability to distinct rays in the same coset. Assign the three terminals distinct labels in one coset and give every other vertex the same label from a second coset. Edges between terminals then carry positive $z$, edges from terminals to hidden vertices carry positive $y$, and edges between hidden vertices carry positive $x$. Thus $q>0$.

For strictness at the upper end, assign $A,B$ distinct labels in the first coset, put $C$ in the second, and give every other vertex the same label in the third. Use the positive $y$ term across cosets, the positive $z$ term on any $A,B$ edge, and a positive term from $z$ and $x-z$ between hidden vertices. This term has positive weight. Here $A,B$ share a coset and occupy different $T$ components, while $C$ lies in a different coset. The bound counting only $A,B$ therefore counts an extra event of positive probability.

Allowing direct mixtures of coset and component patterns attains the bound. With probabilities $1/25,3/10,33/50$, choose all terminals in one coset and one component, in one coset and three components, or in three different cosets, respectively. Choose the cosets symmetrically and the labels independently and uniformly per component. Each pair has equal-ray probability $1/25+(3/10)/4=23/200$ and same-coset probability $17/50$, reproducing all three full tables. The resulting orthogonality probability is $(3/10)(3/8)=9/80$. This is a probability relaxation of the component law.

**Which component mixtures can a graph realize?** `ARGUED` Every finite graph with the prescribed tables satisfies

$$
\frac1{60}<q<\frac{167}{3600}.
$$

Average the laws obtained from the six terminal permutations. Each comes from a graph in the same class with the same tables and the same $q$. The inequalities applied to each graph below are linear in its terminal law. Let $a,b,t$ be the probabilities that all three terminals share a coset and occupy one, two, or three $T$ components, respectively, so $q=3t/8$. Write $p_1,\ldots,p_6$ for the masses of the six classes in the order of the triangle count above. Independent ray choices per component and the two prescribed pair marginals give

$$
\begin{aligned}
p_1&=a+b/4+t/16,&p_2&=3b/4+9t/16,&p_4&=q,\\
p_3&=69/200-3p_1-p_2,&p_5&=27/40-2p_2-3q,&p_6&=1-\sum_{i=1}^5p_i .
\end{aligned}
$$

Within each class the probability of an ordered triple is its class mass divided by its count. First add an edge with weights $(1,0,0)$ to require that the first two terminals agree, then sum out the second terminal. The per-ray weights on the remaining pair are $X=p_1/12,\ Y=p_3/288,\ Z=p_2/108$, up to common normalization. Two-terminal closure gives $Y-Z\ge0$ and $X+Z-2Y\ge0$.

Return to the original graph and fix the two active cosets in the two-terminal proof. Split the sum according to whether the second terminal lies in the third coset. The proof first fixes the set of all vertices in the third coset and their labels, so the termwise inequality $Y-Z\ge0$ holds in each part. When the second terminal lies in the third coset, each summand for a different-coset pair belongs to class six, and each for distinct rays in one coset belongs to class five. There are four labels to sum in either case. This part contributes $d=4(p_6/384-p_5/864)$ to the difference. The prescribed pair table fixes the total difference, giving $0\le d\le1/1600$. In order, the four inequalities become

$$
\begin{aligned}
69-600a-700b-1200q&\ge0,&-69+3000a+1100b+1200q&\ge0,\\
-12+75a+100b+300q&\ge0,&57-300a-400b-1200q&\ge0 .
\end{aligned}
$$

Add seven times the lower left inequality to the upper left, and ten times the lower right to the upper right. This gives $q\ge1/60+a/12$ and $q\le167/3600-29b/108$. [Derivation of the four linear constraints](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7351862019)

The three direct terminal edges constrain which graphs can approach either endpoint. Combine parallel edges, fill missing edges with constants, and put $h_e=(x_e-z_e)/z_e$. Full support of the tables gives $z_e>0$. Let $e_1,e_2,e_3$ be the elementary symmetric functions of the three $h_e$. In a term counted by $t$, the three terminals share a coset and occupy three different components, so each direct edge contributes $z_e$. Switch one edge to its equal-ray term. Two components merge and the number of ray assignments falls by a factor of four. Switching two or three edges reduces that count by a factor of sixteen. The resulting term records which edges were switched, and switching them back recovers the original term. Thus $b\ge te_1/4$ and $a\ge t(e_2+e_3)/16$. Substituting $t=8q/3$ gives

$$
\left(1-\frac{e_2+e_3}{72}\right)q\ge\frac1{60},\qquad
\left(1+\frac{29e_1}{162}\right)q\le\frac{167}{3600}.
$$

Approaching the upper endpoint requires all three direct-edge contrasts $h_e$ to tend to zero. Approaching the lower endpoint requires the second largest to tend to zero. These restrictions allow arbitrarily many hidden vertices. [Termwise direct-edge comparison](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7357499941)

The number $N$ of vertices gives an explicit gap above the lower endpoint. Divide each edge by $x_e>0$ and draw an independent uniform number on $[0,1]$ for each edge. Given the ray assignment, include an edge in $T$ exactly when its endpoints agree and its number is less than $1-z_e/x_e$. This samples the conditional law in the expansion above. Assigning every vertex the same ray and reusing the numbers retains every edge selected under the original assignment. Under this constant assignment, the probabilities of connecting $A$ to $B$ and $B$ to $C$ are therefore each at least $1/25$. Both events are increasing in the independent edge indicators, so their intersection has probability at least $1/625$. Positive correlation follows by induction on the edges. Conditioning on an edge of inclusion probability $p$ gives a covariance of conditional means equal to $p(1-p)(f_1-f_0)(g_1-g_0)\ge0$. Every normalized assignment has weight at most one, and the twelve constant assignments each have weight one. Thus $a\ge12^{1-N}/625$, giving
$$
q\ge\frac1{60}+\frac{1}{625\cdot12^N}.
$$
Any sequence of graphs approaching $1/60$ must have its vertex count tend to infinity.

Equality at the upper endpoint requires $b=0$. Contract edges with $y=0$ and discard loops and constant edges. Every remaining edge has $x>z$ and $y>0$. Call an edge with $z=0$ hard. The tables exclude hard edges directly between terminals. Suppose a path between two terminals avoids the third terminal and all its hard neighbors. Give the path and the third terminal one ray and all other vertices a ray of another coset. Select equality on the path and the positive $z$ term on edges from the third terminal to the path. This gives positive weight to exactly two connected terminals in one coset. If $b=0$, the shortest path between any two terminals thus has length $d\ge2$, and an interior vertex must have a hard edge to the third terminal. Hence $d\le1+\lfloor d/2\rfloor$, forcing $d=2$. Applying the path argument to each route through the midpoint $s$ to the third terminal forces all three terminals to have hard edges to $s$.

Delete one such arm and let $X,Y,Z$ be the effective weights between its endpoints. Restoring the arm gives equal-ray probability $xX/(xX+8yY)\ge1/5$ since $x\ge2y$ and $X\ge Y$. Condition on one terminal agreeing with $s$, contract them, and apply the same estimate at a second terminal. When both agree with $s$, the hard arms connect them in $T$. Their connection probability is exactly $1/25$, so both estimates are equalities. Rotating the terminal order gives $x=2y$ on every arm and $X=Y$ after each deletion. Two-terminal closure then gives $X=Y=Z$. A uniform table has zero $T$-connection probability, whereas any alternate path could be selected with positive weight by giving every vertex the same ray. Thus all three arms are bridges. The remaining branches sum to constants, leaving three $(2,1,0)$ arms. Given the central ray, each terminal chooses the three cosets with probabilities $1/5,2/5,2/5$. Two terminals share a coset with probability $9/25$, contradicting the prescribed $17/50$. Hence $b>0$. [Excluding the upper endpoint](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7353890847)

With at most $N$ vertices, both extrema are attained. Divide each edge by $x$ and combine parallel edges by entrywise multiplication. The cone condition survives because $2yy'\le(1+z)(1+z')/2\le1+zz'$. Add isolated vertices and constant edges to obtain $K_N$. Each pair of edge parameters lies in the closed triangle $0\le z\le y\le1,\ 2y\le1+z$. The twelve constant assignments ensure that the partition sum $Z$ is at least twelve. The three prescribed tables give closed constraints on this compact set, and $q$ is continuous. Thus approaching either outer endpoint requires the vertex count to tend to infinity. For fixed $N$, attainability of a rational threshold $r$ is decidable. Multiplying the marginal constraints and $q\ge r$ or $q\le r$ by the positive $Z$ gives a rational polynomial system to which real closed field quantifier elimination applies. Both extrema are therefore computable real algebraic numbers. [Attained extrema at fixed vertex count](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7354794564)

The vertex count also gives an explicit gap below the upper endpoint. Set $M=\binom N2$, $\alpha=1/(1000M)$, $d=(\alpha/12)^{N-1}$ and $\beta=d/(1000N)$. Normalize the edge weights to $(1,y,z)$ and combine parallel edges. If $y<\beta$, the effective weights $X\ge Y\ge Z$ of the graph with that edge removed show that the edge lies outside $T$ with probability at most $12\beta$. Condition on its selection and contract it. At most $N-1$ contractions cost at most $\eta=12N\beta$ in probability. Every remaining different-coset weight is at least $\beta$.

Call an edge strong if $1-z\ge\alpha$ and hard if $z\le\beta$. Deleting all weak edges changes the joint law of rays and selected edges by at most $2M\alpha=1/500$ in total variation. Suppose a strong path joins two terminals while avoiding the third and all its hard neighbors. Give the path and the third terminal one ray, and give every other vertex a ray of a different coset. Select the path and close every edge from the third terminal to the path. Each specified factor has weight at least $\beta$. The twelve choices of common ray give $b\ge(1-\eta)12^{1-N}\beta^M$.

Such a path must exist. Otherwise the shortest-path argument forces three hard arms with a common center. If removing one arm leaves a strong alternate path, the constant-ray assignments connect its endpoints along the path with probability at least $d$. Restore the arm and contract it conditional on selection. The probability of selecting both this arm and a second arm is at least $(1/5+2d/5-3\beta)(1/5-3\beta)>1/25+\eta$, contradicting the prescribed connection probability. Thus all three arms are bridges in the strong graph. After deleting weak edges their selection probabilities satisfy $p_i\ge1/5-3\beta$ and $p_ip_j\le1/25+1/500+\eta$. Each terminal shares the central coset with probability $c_i=p_i(1+3z_i)/(1-z_i)<0.211$. Two terminals then share a coset with probability at least $0.211^2+0.789^2/2>17/50+1/500+\eta$, again a contradiction. Substituting the lower bound on $b$ into the linear estimate gives $q\le167/3600-(29/216)12^{1-N}\beta^M$. [Contraction error and hard-arm probabilities](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7365145053)

The same split also excludes weaker hidden arms. When the second terminal lies in the third coset, $X+Z-2Y\ge0$ gives $p_3/288+p_5/864-2p_6/384\ge0$, or $3-30a-25b-60q\ge0$. Let $c$ be the probability that exactly two terminals share a coset and that this pair is connected. Counting the three possible connections gives $3a+b+c=3/25$. The probability of complete ray agreement therefore satisfies
$$
p_1=a+b/4+q/6\le 9/200-b/8-11c/36\le9/200.
$$
A bare star with three $(6,1,1)$ arms already has $p_1=227/4913>9/200$. Terminal edges can only maintain or increase this probability, so these arms cannot fit the tables either. [Vertex count and the exclusion of strong arms](https://github.com/the-omega-institute/trureturing-books/issues/4069#issuecomment-7352876909)

::: {.problem #prob-ou-native-radial-three-terminal-extrema title="Sharp Bounds over All Graphs with Three Prescribed Pair Tables"}
What are the infimum and supremum of $q$ over finite field-free radial-cone graphs with these three joint tables? In particular, can a four-vertex graph with three nonconstant hidden arms and three terminal edges lower the triangle reading? With three identical arms it cannot, by the section on [a triangle with the same pair marginals](#ou-native-radial-three-terminal-triangle); for three different arms this is undecided.
:::

## Switching a smooth prime readout on the orthogonality event {#ou-native-radial-three-terminal-prime-switch}

C.9.4 asks what information survives along a whole route when its shorter subpath marginals are fixed. In the field-free radial graph, all three full terminal pair tables are fixed and the three-terminal orthogonality event can still distinguish preparations. [Shorter subpaths and whole-route readings](ch03-s04-s09-zero-readouts-and-prime-smoothing.md#readout-ou-native-proper-route-marginals)

`ARGUED` Take the smooth bump $\phi(v)=\exp(1-1/(1-v^2))$ for $|v|<1$ and zero elsewhere, so $\phi(0)=1$. For $p=2,3$, set $g_p(u)=\phi(10(u-\log p))$ and $G_p(s)=\int_{\mathbb R}g_p(u)e^{su}\,du$. Each window contains only one logarithm of a positive integer, $\log p$. The actual von Mangoldt sum is therefore exactly $\log p$. Testing the positive-lag identity with $e^{u/2}g_p(u)$ gives the same value in spectral form. For $u>0$ the background $2\cosh(u/2)-e^{-u/2}/(1-e^{-2u})$ equals $e^{u/2}-e^{-5u/2}/(1-e^{-2u})$. Multiplying by $e^{u/2}$ gives $e^u-\sum_{k\ge1}e^{-2ku}$, so

$$
\sum_{n\ge2}\Lambda(n)g_p(\log n)
 = G_p(1)-\sum_{\gamma}G_p(1/2+i\gamma)-\sum_{k\ge1}G_p(-2k).
$$

The frozen RH result [@thm-ou-ch03-imported-rh] puts every nontrivial zero on $\Re s=1/2$. The sum includes both signs of the ordinates with analytic multiplicity, and the formula retains the pole contribution and the negative-even background. Smooth compact support gives decay faster than any inverse power along the critical line. Together with zero counting, this makes the zero sum absolutely convergent. [Positive-lag explicit formula](ch03-s04-s07-clocked-rectangles-and-observer-readouts.md#clock-ou-native-rectangle-prime-slopes)

`MODEL` Record the orthogonality event first, then use a calibrated conditional switch to read $g_3$ on that event and $g_2$ otherwise. The mean is $\log 2+q\log(3/2)$, so a probability error $\delta q$ becomes an absolute readout error $|\delta q|\log(3/2)$. The mean on any forest exceeds the triangle mean by at least $(129/4000-q_\triangle)\log(3/2)>0.0005912$. Mean errors smaller than $0.0002956$ for each preparation give disjoint readout ranges. A physical instrument must implement this conditional switch and establish its error budget.
