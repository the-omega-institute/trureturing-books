# Spin(n) Minimum Arcs, Clifford Lift Signs, and Sharp Probe Calibration

Let $n\ge2$, let $R\in\mathrm{SO}(n)$ be a known relative endpoint, and lift a shortest arc from $I$ to $R$ from a known coherent initial point of $\mathrm{Spin}(n)$. When $R$ lies in the cut locus, how many calibrated vector probes recover the endpoint lift sign uniformly over all minimizing arcs?

If $V=\ker(R+I)$ has dimension $2m>0$, every minimizing logarithm is the principal logarithm on $V^\perp$ and is $\pi J$ on $V$ for an orthogonal complex structure $J$. The two components of $\mathrm O(2m)/\mathrm U(m)$ give the two lift signs. A single measurement packet uses one and the same midpoint branch for all of its probe columns; the branch may change adversarially between packets. The signs are uniformly observable exactly when the probe projections span a subspace of $V$ of dimension at least $2m-1$. For the matrix $B$ of calibrated probe projections into $V$, the exact half-separations are

$$
\delta_{\mathrm F}(B)=\sqrt{\lambda _1+\lambda _2},
\qquad
\delta_{\mathrm{op}}(B)=\sqrt{\lambda _2},
$$

where $0\le\lambda _1\le\lambda _2$ are the two smallest eigenvalues of $BB^{\mathsf T}$ on $V$. These are closed-ball thresholds: an adversarial Frobenius (respectively operator) error radius must be strictly smaller than the displayed half-gap; at equality the closed balls meet. The formulas are attained. For the coordinate subgroup of even diagonal sign changes, uniform identification requires at least $n-1$ unit probes when $n$ is even and $n-2$ when $n$ is odd. At these minimum column counts, the optimal worst-case squared half-gaps are $1$ and $2/n$, respectively. Thus $n=3$ gives the earlier Hopf threshold $\sqrt{2/3}$.

The arguments below are written proofs. For minimizing orthogonal-group geodesics and principal skew logarithms, see Dolcetti–Pertici, Theorem 4.11 and Theorem 3.3 (DOI [10.1515/advgeom-2018-0012](https://doi.org/10.1515/advgeom-2018-0012), open text [arXiv:1611.00588](https://arxiv.org/abs/1611.00588)). Their paper uses the trace/Frobenius metric; our squared lengths are half theirs, so the minimizers coincide. Holmes–Paulsen, Proposition 2.1 (DOI [10.1016/j.laa.2003.07.012](https://doi.org/10.1016/j.laa.2003.07.012)), provides the one-erasure background for Parseval frames. We prove the half-gap upper bounds directly for arbitrary unit columns and attain them with the familiar orthonormal and equal-row constructions.

The sign threshold above concerns midpoint measurements. For periodic expected Gram matrices a different distinction appears: two orthogonal Hopf readings can agree with the signed readout under shortest lifts, while three force constancy. The final section gives an exact lag classification for the two-axis case.

## Setting and the midpoint branch {#ou-spin-setting}

Write $\mathfrak{so}(n)$ for real skew matrices and use

$$
\langle X,Y\rangle=-\tfrac12\operatorname{tr}(XY),
\qquad
\|X\|_{\mathrm F}^2=\operatorname{tr}(X^{\mathsf T}X)=-\operatorname{tr}(X^2).
$$

Translate this inner product to the bi-invariant metric on $\mathrm{SO}(n)$. Geodesics from $I$ are $\gamma_A(t)=\exp(tA)$; on $0\le t\le1$ their length is $\|A\|_{\mathrm F}/\sqrt2$. Shortest arcs therefore correspond exactly to skew logarithms of minimum norm. At constant speed their midpoint is $M_A=\exp(A/2)$; equivalently, use the half-arclength point. A known initial frame may be put on the left or right of this expression; transporting every calibrated vector by that known orthogonal frame changes neither rank nor either report norm. We work in this common frame.

The packet model is part of the statement. Put $P=(x_1,\ldots,x_r)$, with calibrated unit columns. One packet uses a common minimizing midpoint branch and has ideal report $Y_A=M_AP$. With analogue error the observation is $Y_A+N$, where $\|N\|_{\mathrm F}\le\eta$ or $\|N\|_{\mathrm{op}}\le\eta$. Write $P_V$ for orthogonal projection onto $V$ and $B=P_VP$ for the projected probe matrix. The branch is fixed for the packet and may vary adversarially between permitted packets. A full vector packet counts as one digital parity query even when it contains several simultaneous columns; choosing a separate branch for each column is outside this model.

When the negative block is empty, $V=0$ (equivalently $m=0$, the $E=0$ case in the sign ledger), the minimizer is unique and there is one coherent lift sign. Such a query carries no hidden sign and is excluded uniformly, independently of the hidden endpoint. The first nontrivial case is $m=1$.

## Exact minimal logarithms {#ou-spin-minimal-logarithms}

::: {.remark #rem-ou-spin-minimal-logarithms title="The exact cut-locus logarithm"}
**Theorem.** Let $R\in\mathrm{SO}(n)$ and $V=\ker(R+I)$ with $\dim V=2m$. Every shortest logarithm $A\in\mathfrak{so}(n)$ with $\exp A=R$ commutes with $R$. On $V^\perp$ it is the unique principal skew logarithm, with rotation angles in $(-\pi,\pi)$. On $V$ it is exactly

$$
A|_V=\pi J,
\qquad J^{\mathsf T}=-J,
\qquad J^2=-I_V.
$$

If $m=0$ this gives one logarithm. If $m>0$, the minimizing set is the compact space of orthogonal complex structures on $V$, with two components represented by the two orientations of a complex basis. Every minimum is attained.
:::

Decompose $\mathbb R^n$ orthogonally into $V_+=\ker(R-I)$, $V$, and the real spectral subspaces grouped by distinct angles $0<\theta<\pi$:

$$
V_\theta=\ker(R^2-2\cos\theta\,R+I).
$$

Since $A$ commutes with $\exp A=R$, it preserves these polynomial kernels. It preserves the whole repeated-angle subspace $V_\theta$, but need not preserve arbitrarily chosen individual rotation planes inside it. On $V_\theta$ define

$$
K=\frac{R-\cos\theta\,I}{\sin\theta}.
$$

The identity $R^{\mathsf T}=R^{-1}$ and the spectral relation on this subspace give $K^{\mathsf T}=-K$ and $K^2=-I$, so $K$ is an orthogonal complex structure. Since $A$ commutes with $K$, it is a complex skew-Hermitian operator on $(V_\theta,K)$. Its exponential is the complex scalar $e^{i\theta}I$, so the complex spectral theorem gives eigenvalues $i(\theta+2\pi\ell_j)$ with $\ell_j\in\mathbb Z$. Each contributes $2(\theta+2\pi\ell_j)^2$ to the real Frobenius norm squared. Because $0<\theta<\pi$, this sum is minimized uniquely when every $\ell_j=0$, giving $A|_{V_\theta}=\theta K$.

On $V_+$, the real skew rotation frequencies belong to $2\pi\mathbb Z$, so minimization sets them all to zero. On $V$, they belong to $(2\mathbb Z+1)\pi$, so minimization requires every frequency to have absolute value $\pi$. Since $\det R=1$, $\dim V=2m$ is even. Equality is exactly $A|_V=\pi J$ with $J^{\mathsf T}=-J$ and $J^2=-I_V$. Conversely, any such $J$, combined with the principal logarithms on the other spectral subspaces, exponentiates to $R$ and attains every norm bound. The geodesic length formula above therefore gives all shortest arcs.

For $m>0$, the space of $J$ is the compact homogeneous space $\mathrm O(2m)/\mathrm U(m)$. The stabilizer $\mathrm U(m)$ is connected and lies in $\mathrm{SO}(2m)$, so there are exactly two components, corresponding to the two real orientations of a complex basis. At the midpoint, $\exp(\pi J/2)=J$ on $V$, while the action on $V^\perp$ is fixed. Thus the variable part of the ideal report is exactly $JB$.

## Clifford lifts and the two signs {#ou-spin-clifford-lifts}

Fix $e_i^2=-1$ in the real Clifford algebra $\mathrm{Cl}_{0,n}$. On an oriented plane with orthonormal basis $(u,v)$, the positive $\pi$ block has lift

$$
\exp\!\left(\frac\pi2uv\right)=uv,
$$

because conjugation by $\exp(\theta uv/2)$ sends $u$ toward $v$ through positive angle $\theta$. Choose an oriented reference volume on $V$. If $J$ is written as $m$ oriented $\pi$-planes, the product of their bivectors is the Clifford volume element of $V$, multiplied by the fixed lift from $V^\perp$. Reversing the complex orientation reverses that product and hence multiplies the endpoint lift by the central element $-1$. No arithmetic or availability condition depends on which sign is hidden: both branches are permitted whenever the same endpoint and coherent initial lift are registered.

For the coordinate subgroup, let $D_A$ be the diagonal matrix with $-1$ on the coordinates in an even subset $A\subset\{1,\ldots,n\}$. The subgroup's preimage in $\mathrm{Spin}(n)$ consists of the signed even Clifford monomials $\pm e_A$, where $e_A=\prod_{i\in A}e_i$ with the factors in increasing coordinate order. Quotienting by the covering kernel $\{1,-1\}$ gives $2^{n-1}$ colors, indexed by even subsets. For even $A,B$ the lifts have the central commutator

$$
 e_Ae_B=(-1)^{|A\cap B|}e_Be_A.
$$

This is the coordinate sign ledger used below. For $n=3$ the subgroup is the quaternion group $Q_8$, the preimage of the four diagonal rotations; the same central sign is the quaternionic lift sign.

## Uniform observability of the lift sign {#ou-spin-observability}

::: {.remark #rem-ou-spin-observability title="The sharp rank threshold"}
**Theorem.** Let $m>0$ and let $W\subseteq V$ be the span of the calibrated probe projections. The two complex orientations of the midpoint branch give different vector reports for every pair of branches, uniformly over all permitted minimizing arcs, if and only if

$$
\dim W\ge 2m-1.
$$

The statement is packetwise: all columns in one packet use one branch. It does not assert observability when an adversary can choose a new branch for each column.
:::

For sufficiency, let $J$ and $J'$ be opposite-orientation complex structures that agree on $W$. For every $w\in W$,

$$
J'Jw=J'^2w=-w=J^2w.
$$

They therefore agree on $JW$, hence on $U=W+JW$, which is invariant under both structures. If $\dim W\ge2m-1$, then $U$ cannot be a proper complex subspace: a proper $J$-invariant subspace has even codimension at least two. Thus $U=V$ and $J=J'$, contradicting the opposite orientations.

For necessity, if $\dim W\le2m-2$, first choose a real subspace $U$ containing $W$ with $\dim U=2m-2$. Choose orthogonal complex structures $J_U,J_E$ on $U$ and its two-dimensional orthogonal complement $E=U^\perp\cap V$, and set $J=J_U\oplus J_E$ and $J'=J_U\oplus(-J_E)$. For $m=1$ take $U=0$. The structures differ only on $E$, so their complex orientations are opposite, but they agree on every probe. The two lift signs therefore produce the same packet. If two branches were fixed in advance, a smaller family could distinguish those particular choices.

## Exact Frobenius and operator gaps {#ou-spin-norm-gap}

::: {.remark #rem-ou-spin-norm-gap title="Sharp norm gaps and arbitrary calibration"}
**Theorem.** Let $J,J'$ be opposite-orientation orthogonal complex structures on $V$. For a probe matrix $B$ whose columns are the calibrated projections into $V$, put

$$
C=BB^{\mathsf T},
\qquad 0\le\lambda _1\le\lambda _2
$$

for the two lowest eigenvalues of $C$ on $V$. Then the minimum separation of the stacked vector reports over all opposite-orientation branches is

$$
\min\|(J-J')B\|_{\mathrm F}=2\sqrt{\lambda _1+\lambda _2},
\qquad
\min\|(J-J')B\|_{\mathrm{op}}=2\sqrt{\lambda _2}.
$$

The minima are attained by choosing $J$ to preserve the two-plane spanned by the two lowest covariance eigenvectors and flipping it only there. On all of $V$ with orthonormal probes, the Frobenius gap is $2\sqrt2$ and the operator gap is $2$. On an orthonormal codimension-one probe space, both gaps are $2$.
:::

First, opposite orientations force $J+J'$ to be singular. Suppose instead that $J+J'$ is invertible, and consider the skew matrices

$$
H_t=(1-t)J+tJ',\qquad 0\le t\le1.
$$

The endpoints $H_0=J$ and $H_1=J'$ are invertible. If $H_tv=0$ for $v\ne0$ and $0<t<1$, then

$$
(1-t)\|Jv\|=t\|J'v\|.
$$

Orthogonality gives $\|Jv\|=\|J'v\|=\|v\|$, forcing $t=1/2$. But then $(J+J')v=0$, a contradiction. Thus the whole path is invertible, and $-H_t^2=H_t^{\mathsf T}H_t$ is positive definite. Its positive square root varies continuously with $t$ and commutes with $H_t$. Hence the polar factor $S_t=H_t(-H_t^2)^{-1/2}$ is continuous and satisfies $S_t^{\mathsf T}=-S_t$ and $S_t^2=-I$, giving $S_t^{\mathsf T}S_t=I$. It joins $J$ to $J'$, giving the endpoints the same complex orientation, a contradiction.

We may therefore choose $0\ne v$ with $J'v=-Jv$. Since $v$ and $Jv$ are orthogonal, $E=\operatorname{span}\{v,Jv\}$ is two-dimensional. The identity $J'Jv=v$ makes $E$ invariant under both structures. Skew-symmetry also makes $E^\perp\cap V$ invariant, and $(J-J')|_E=2J|_E$. Thus $P_E(J-J')B=2JP_EB$, whose contribution cannot be canceled by the orthogonal complement.

For any such $E$,

$$
\|(J-J')B\|_{\mathrm F}^2\ge4\operatorname{tr}(P_EC),
\qquad
\|(J-J')B\|_{\mathrm{op}}\ge2\|P_EB\|_{\mathrm{op}}.
$$

The two-dimensional trace min--max principle gives $\operatorname{tr}(P_EC)\ge\lambda _1+\lambda _2$, and the operator min--max principle gives $\|P_EB\|_{\mathrm{op}}\ge\sqrt{\lambda _2}$. To attain equality, take $E$ to be the span of the two lowest covariance eigenvectors and choose orthogonal complex structures on $E$ and $E^\perp\cap V$. Flip only the structure on $E$. Then $(J-J')B=2JP_EB$, and both inequalities become equalities.

A closed adversarial error ball of radius $\eta$ can classify two ideal report sets exactly when $2\eta$ is strictly smaller than their separation. At equality the two closed balls meet at their midpoint, and larger radii also defeat a uniform guarantee. Thus the exact half-gaps are $\sqrt{\lambda _1+\lambda _2}$ for Frobenius reports and $\sqrt{\lambda _2}$ for operator reports. For a nonorthonormal calibration these formulas are the complete answer; orthonormal controls are a later optimization choice.

## Coordinate calibration and the global sharp radius {#ou-spin-coordinate-calibration}

Take $R$ in the even diagonal coordinate subgroup. Then $V$ is the coordinate subspace on which $R$ has sign $-1$, and its dimension is an even number $2m$. The coordinate colors are the $2^{n-1}$ even sign patterns. A known signed diagonal action changes probe row signs, preserving each coordinate projection's rank and covariance eigenvalues.

A common calibration requires $\operatorname{rank}(P_VP)\ge\dim V-1$ on every nonzero coordinate negative space; projections onto smaller subspaces may also have full rank. The largest negative space has dimension $n$ for even $n$ and $n-1$ for odd $n$. Since $\operatorname{rank}(P_VP)\le r$, the necessary column counts are respectively $r\ge n-1$ and $r\ge n-2$. We optimize the worst-case half-gap at these minimum column counts.

### Even $n$

Use $r=n-1$ unit probe columns. For the largest coordinate plane $V=\mathbb R^n$, the covariance $C=BB^{\mathsf T}$ has trace $n-1$ and rank at most $n-1$. Its second-smallest eigenvalue is at most $1$: if the rank is smaller this is immediate, while at rank $n-1$ the average of its positive eigenvalues is $1$. The Frobenius half-gap squared is $\lambda _1+\lambda _2=\lambda _2\le1$, and the operator half-gap squared is also at most $1$. Orthonormal columns attain equality. Their covariance is an orthogonal projection with spectrum $0,1,\ldots,1$; by principal-submatrix interlacing, every smaller even coordinate plane has its second-smallest covariance eigenvalue at least $1$. Thus the sharp worst-case squared half-gap is

$$
\boxed{\eta_{\mathrm F,*}^2=\eta_{\mathrm{op},*}^2=1,
\qquad r_*=n-1\quad(n\text{ even}).}
$$

Equality in the full-plane trace bound forces all $n-1$ positive covariance eigenvalues to equal $1$, hence $B^{\mathsf T}B=I_{n-1}$. This characterizes the Parseval equality case here.

For $n=2$, the only nontrivial coordinate endpoint has $V=\mathbb R^2$. One unit probe has rank one, which is the threshold $2m-1=1$, and both norms have gap $2$ and half-gap $1$. This is the degenerate even case, with one coordinate plane and one probe.

### Odd $n$

Now the largest even coordinate plane has dimension $n-1$. Set $r=n-2$ and let $P$ be an arbitrary $n\times r$ matrix with unit columns. Write $p_i$ for its rows and $G=P^{\mathsf T}P$, so $\operatorname{tr}G=r$. Deleting row $i$ gives a maximal negative plane. Its smallest covariance eigenvalue is zero, and its second-smallest is

$$
\lambda_{\min}(G-p_i^{\mathsf T}p_i).
$$

Let $t$ be the minimum of these values, the worst-case squared half-gap on maximal negative planes. If $t=0$, the desired upper bound already holds. If $t>0$, then $H=G-tI$ is positive definite. Indeed, $G-p_i^{\mathsf T}p_i\succeq tI$ gives $H\succeq p_i^{\mathsf T}p_i\succeq0$. If $Hw=0$ for some $w\ne0$, these inequalities force every $p_iw=0$, hence $Gw=0$, contradicting $Gw=tw$. Congruence by $H^{-1/2}$ in the same inequalities gives

$$
 p_iH^{-1}p_i^{\mathsf T}\le1.
$$

Summing over $i$ yields

$$
 n\ge\operatorname{tr}(H^{-1}G)
 =\sum_{j=1}^{r}\frac{g_j}{g_j-t}
 \ge\frac{r}{1-t},
$$

where $g_j>t$ are the eigenvalues of $G$. Their mean is $1$, so $t<1$; the last inequality uses convexity of $g\mapsto g/(g-t)$ on $g>t$. Consequently $t\le1-r/n=2/n$. This is an upper bound on the achievable worst-case squared half-gap for every unit-column calibration.

For equality, take $P$ with orthonormal columns spanning the orthogonal complement of

$$
 c_i=\sqrt{\frac2n}\cos\frac{2\pi i}{n},
 \qquad
 s_i=\sqrt{\frac2n}\sin\frac{2\pi i}{n},
 \qquad 0\le i<n.
$$

The two displayed columns are orthonormal, every row of $P$ has squared norm $r/n$, and
$G-p_i^{\mathsf T}p_i$ has smallest eigenvalue $1-r/n=2/n$. Equality in the convexity step forces all positive $g_j$ to equal $1$; equality in the row bounds forces the row norms to be equal. Thus the equality family is Parseval with equal row energy, up to the natural orthogonal changes of probe coordinates.

The exact odd-dimensional calibration is therefore

$$
\boxed{\eta_{\mathrm F,*}^2=\eta_{\mathrm{op},*}^2=\frac2n,
\qquad r_*=n-2\quad(n\text{ odd}).}
$$

Smaller even coordinate planes lie in one of these maximal planes. Principal-submatrix interlacing can only increase their two lowest covariance eigenvalues, so the maximal planes control the worst case. The rank condition $\operatorname{rank}(P_VP)\ge\dim V-1$ is both necessary and sufficient for noiseless uniform sign identification.

## What two identical half steps preserve {#ou-spin-factor-halving}

We excluded queries with no hidden sign. Their unique minimizing midpoint lets us ask a different question. When the operator travels halfway along its group arc, does it take the probe halfway along the shorter spherical arc?

Consider a four-dimensional native gate. Here $A$ denotes the gate itself, and $\alpha,\beta$ are imaginary sign triples. At each of the 64 addresses the proposed `MODEL` halves both factor angles from $\pi/3$ to $\pi/6$, replacing $A$ by $M$,

$$
\begin{aligned}
Aq&=\frac{(1+\alpha)q(1-\beta)}4,\\
Mq&=\frac{(3+\alpha)q(3-\beta)}{12}.
\end{aligned}
$$

**Manual argument `ARGUED`.** The gate $A$ fixes a two-plane and rotates its orthogonal complement by $2\pi/3$, so it has no eigenvalue $-1$. By the [classification of minimizing logarithms](#ou-spin-minimal-logarithms), $M$ is the unique group midpoint, and $M^2q=Aq$ preserves even the sign. Take $q=1$, $\alpha=i+j+k$ and $\beta=-i+j+k$. The first step gives $(5+3i+j-k)/6$, whereas the round midpoint is $(3+i+j-k)/\sqrt{12}$. The pair takes time $2\log(6/5)$ and the original step takes $\log2$.

On every legal original edge, the probe's signed states differ halfway through the two paths' respective durations. Let $x$ be the squared length of the unit probe's projection onto the rotating plane. The original overlap is $c=1-3x/2$ and both legs have overlap $s=1-x/2$. The strict guard $0<c<1$ is equivalent to $0<x<2/3$. There $2s^2-1<c$ while $s^2>c$, so

$$
\begin{aligned}
2\arccos s&>\arccos c,\\
-2\log s&<-\log c.
\end{aligned}
$$

The fixed component takes the path off the great circle. Multiplying overlaps makes the longer broken path take less time. The [comparison of three midpoints](appendix-a-native-factor-halving.md#ou-factor-half-midpoints) explains when these distinct states register at the same tip of the body. The [rational boundaries and clock](appendix-a-native-factor-halving.md#ou-factor-half-clock) also show that both half steps remain legal for $2/3\le x\le1$, where the original gate is forbidden.

If we draw an address at each step using fresh randomness at the current state, the second draw can return by the inverse address. On the signed rational unit sphere the half steps enlarge finite orbits into countably infinite dense classes. The [total-degree criterion](appendix-a-native-factor-halving.md#ou-factor-half-degree) excludes stationary probability for constant weights, yet the [denominator construction](appendix-a-native-factor-halving.md#ou-factor-half-height) recovers the original per-point height law $\mu$ at a prescribed tilt.

**Can we preserve the same height law whether we count instructions or measure elapsed time?** Draw one mark from the full zero law $p$, retaining signs and multiplicities. Fix a finite positive gain and use one overlap weight for all marks. At instruction epochs [no independent product is stationary](appendix-a-native-factor-halving.md#ou-factor-half-product). For every admissible zero preparation and gain, however, we can choose a weight for which [a correlated preparation preserves both marginals](appendix-a-native-factor-halving.md#ou-factor-half-margins) $\mu,p$.

In [ordinary time](appendix-a-native-factor-halving.md#ou-factor-half-suspension) each legal half step displays its source $q$ throughout $[0,-\log s)$. Take any admissible weight and any stationary joint law with epoch marginals $\mu,p$. Weighting all paths together by duration necessarily changes the source marginal. Each source mass is multiplied by the mean duration $d(q)$ from that point and divided by the same global mean. Preserving $\mu$ would therefore require all the $d(q)$ to agree.

At $1$ the shorter instructions all lead to points of height at least three. In stationarity each such point can receive at most $1/729$ of the mass $\mu(1)$, keeping the mean duration close to $\log2$. One step away at $q_*=(2+i+2j)/3$, even the longest instruction lasts only $\log(27/14)$. The [calculation over all addresses](appendix-a-native-factor-halving.md#ou-factor-half-global-clock) gives $d(q_*)\le\log(27/14)<d(1)$. The source marginal alone rules out preserving both.

**What if the probe reports only the absolute ordinate of the zero?** Under the same global clock, for every such joint law at epochs, the probability of reading $|\gamma_\ell|\ge y/\kappa$ is strictly smaller than at epochs for every sufficiently high finite $y$. Here $\kappa$ is the fixed positive gain, and the threshold may depend on the common weight. [This mark reading](appendix-a-native-factor-halving.md#ou-factor-half-mark-clock) counts both signs and all multiplicities in the tail. The [proof](appendix-h-native-mark-tails.md#ou-mark-tail-law) compares the mean duration in the tail directly with the global mean, without observing the source.

**How can we single out the epoch probability of one occurrence?** Suppose the reading distinguishes signs and multiplicity slots and also gives the full duration $r$ of the current instruction. Choose one slot in advance. Set $I=1$ if we see that slot and $I=0$ otherwise. With expectations taken in ordinary time, $\mathbb E(I/r)/\mathbb E(1/r)$ [recovers the slot's epoch probability exactly](appendix-h-native-mark-tails.md#ou-mark-duration-recovery). Take one reading from each of $N\ge1$ independent copies of the same stationary suspension. Replacing the two expectations by sample means gives [mean squared error](appendix-h-native-mark-tails.md#ou-mark-duration-risk) at most $45(\log 2)/N$. Repeated readings along one path still give only one mark.

**What if we can tell only which bin contains the duration?** Fix $0<\epsilon\le\log 2$ in advance. Read only the occurrence $\ell$ and the full duration rounded up to $u=\epsilon\lceil r/\epsilon\rceil$. Write $p_*$ for the epoch probability of the same prespecified slot. Since that slot alone is an event, the [population error](appendix-h-native-mark-tails.md#ou-mark-rounded-loss) with weights $1/u$ satisfies

$$
\left|\frac{\mathbb E(I/u)}{\mathbb E(1/u)}-p_*\right|
<\frac{45\epsilon}{4+45\epsilon}.
$$

Take one reading from each independent copy of the same stationary suspension. Dividing $\sum_i I_i/u_i$ by $\sum_i 1/u_i$ gives [mean squared error](appendix-h-native-mark-tails.md#ou-mark-rounded-risk) at most $45(\log 2)/N+4(45\epsilon/(4+45\epsilon))^2$. With just one bin this is the ordinary-time hit frequency. To approach the probability under sampling by count, let the bin width tend to zero and the number of copies to infinity [at any relative rates](appendix-h-native-mark-tails.md#ou-mark-rounded-limits).

Returning to probe calibration, in three dimensions we can read the midpoint directly through the Hopf map.

## Spin(3), Hopf midpoints, and the TFT boundary {#ou-spin-hopf-tft}

For $n=3$, a maximal negative plane has dimension two, so $m=1$ and one unit probe is enough. The equal-row construction is the single column $(1,1,1)/\sqrt3$, and both exact half-gaps are $\sqrt{2/3}$. If $R_t$ is the rotation through angle $2t$ under quaternion conjugation, its constant-speed half-arclength midpoint sends the calibrated vector to the same Hopf midpoint vector used in [the preceding midpoint analysis](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-axis-midpoint-budgets). The ordered-target count is the one in [the preceding ordered-sign section](ch15-s05-s01-one-zero-gate-and-seed.md#ou-one-zero-axis-midpoint-targets). The factor of two between the $\mathrm{SO}(3)$ angle and the unit-round $\mathrm{Spin}(3)$ length changes lengths only; it does not change the midpoint vector or the threshold.

The Clifford mechanism also makes the TFT comparison precise. For $n\ge3$, set the following in $\mathrm{Cl}_{0,n}$.

$$
 a=e_1e_2,\qquad b=e_2e_3,\qquad c=e_1e_3.
$$

Then $ab=-c$, $ba=c$, $c^2=-1$, and hence $abc=1$ while $bac=-1$. The coordinate rotation images commute in $\mathrm{SO}(n)$, but their chosen Clifford lifts retain the central occurrence sign. In a native ternary word $XY^{-1}Z$, inverse signs still have order two, so the central sign is the same occurrence-parity row as for $XYZ$. This is an order calculation, not a claim that every native higher-dimensional dynamics realizes the minimizing-arc model.

The digital target transfer uses the preceding prefix-potential setup, a common calibrated family, and legal singleton witnesses for every terminal cut used by the target. Every queried nonzero coordinate negative space must satisfy $\operatorname{rank}(P_VP)\ge\dim V-1$. With analogue noise, each packet's closed-ball error radius must also be strictly below the corresponding $\delta_{\mathrm F}(P_VP)$ or $\delta_{\mathrm{op}}(P_VP)$. These conditions allow the lift sign to be classified before the packet is read as a digital parity query. Complete multipartite visibility and the legal witnesses then give the target-only budget

$$
q\,\max(s,\text{largest terminal color class}),
$$

Here $e,f$ are the allowed numbers of erroneous and erased packets in the preceding digital model, and $q=2e+f+1$. Without legal singleton witnesses the lower bound is not transferred. This transfer concerns the target matching budget; four-color noisy full recovery, higher-dimensional native zero support, and physical realization each require their own proof. The frozen native RH statement supplies the previously established support condition wherever its hypotheses apply.

## Shortest lifts and common Hopf correlations {#ou-shortest-lift-hopf-correlations}

Fix the initial signed quaternion $x$ and the next rotation in $\mathrm{SO}(3)$. The two representatives $y,-y$ are at spherical distances from $x$ of $\arccos c$ and $\arccos(-c)$, where $c=\langle x,y\rangle$. The chosen representative is shortest precisely when $c\ge0$. Half-turns give a tie at $c=0$. This comparison concerns two projected endpoints and applies separately to each sampled pair.

Write $\bar x y=c+w$ with $w$ imaginary. For a unit axis $a$, quaternion conjugation has correlation $2c^2-1+2(w\cdot a)^2$. If $a,b$ are orthogonal with normal $n$, the mean of their Hopf deficits minus the signed deficit is $c(1-c)+(w\cdot n)^2$. With a shortest representative this is nonnegative. Equality allows $x=y$, or a half-turn with its imaginary axis in $\operatorname{span}(a,b)$. The mean deficit over three orthogonal axes is $\frac43(1-c^2)\ge\frac43(1-c)$, so three-axis equality with the signed deficit forces $x=y$ almost surely. This conclusion already follows from testing adjacent samples. [Two-axis construction and three-axis comparison](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/shortest-lifts.md)

::: {.theorem #thm-ou-shortest-hopf-binary title="The exact binary lag set under pairwise shortest lifts" status="written-proof" proof="pf-ou-shortest-hopf-binary" repository="https://github.com/the-omega-institute/trureturing-experiments" source="The exact lag set for two-axis matching with pairwise shortest lifts" request="https://github.com/the-omega-institute/trureturing-requests/issues/4576"}
Let $\mathbb P$ be one stationary probability law on periodic histories of a single native table using the original guarded alphabet, with tagged period at most $41$. Stationary means invariant under integer time shifts; equivalently, mix periodic orbits with a uniform initial phase on each. Write $X_t$, $t\in\mathbb Z$, for the normalized signed quaternion values. Use this same law for the signed readout and the two Hopf maps $H_i(x)=xi\bar x$, $H_j(x)=xj\bar x$. Define the expected lag deficits, independently of the origin $t$, by
$$
\begin{aligned}
d_\ell&=\mathbb E_{\mathbb P}[1-\langle X_t,X_{t+\ell}\rangle],\\
d_\ell^a&=\mathbb E_{\mathbb P}[1-\langle H_a(X_t),H_a(X_{t+\ell})\rangle],\qquad a\in\{i,j\}.
\end{aligned}
$$
Separately, require pairwise shortest representatives: $\langle X_t,X_{t+\ell}\rangle\ge0$ almost surely for every $t\in\mathbb Z$ and $1\le\ell\le23$, covering every phase of a uniformly spaced $24$-station window. Among such laws with $d_\ell=d_\ell^i=d_\ell^j$ at these lags, the exact set of common vectors $(d_1,\ldots,d_{23})$ is the convex hull of the cyclic binary mismatch columns
$$
\begin{gathered}
m_\ell(w)=p^{-1}\#\{t\in\{0,\ldots,p-1\}:w_t\ne w_{(t+\ell)\bmod p}\},\qquad 1\le\ell\le23,\\
w=(w_0,\ldots,w_{p-1})\in\{0,1\}^p,\qquad 1\le p\le41 .
\end{gathered}
$$
Here $p$ is the word length, which need not be the least period of its bits. The hull ranges over all such native tables and stationary laws.
For the frozen Gram target with spacing $T/41$, namely $d_\ell(T)=1-K(\ell T/41)/K(0)$, the first positive common matching span is attained. It lies strictly between $\tau_{24}+10^{-9}$ and $0.059999999$, where $\tau_{24}$ is the first span for the unrestricted Fourier relaxation and lies in $(0.006212,0.006214)$.
:::

::: {.proof #pf-ou-shortest-hopf-binary}
Stationarity permits uniform phase averaging on each supporting periodic orbit. Equality in the nonnegative two-axis difference then holds for almost every history at every enforced phase and lag. Every unordered pair of phases has circular separation at most $20$. Hence any two unequal signed values have a pure imaginary relative quaternion in the plane of the two axes.

If three distinct values $x,y,z$ occur, put $u=\bar x y$ and $v=\bar x z$. Both are in that plane. Since $\bar y z=u\cdot v-u\times v$ must also be a pure imaginary unit in the plane, $u\cdot v=0$ and $u\times v$ is a unit normal. This is impossible. Every history contributes a binary mismatch column or the zero column.

For the converse, let the constant orbit supply the zero column. Realize each nonconstant binary word twice, with endpoints $(j,k)$ and $(k,i)$ and equal weights for the two copies. The two relative rotations at a bit change average to $\operatorname{diag}(0,0,-1)$, giving both axes $i,j$ the signed mismatch deficit. The identity realizes unchanged bits and the original alphabet realizes both directions of each change. Give every phase a distinct odd prime $q_t$, use an integer payload of squared norm $4$, denoted by $v_t$, and take the full tagged state $q_tv_t$. The original gate and the scale $q_{t+1}/q_t$ send this state to $q_{t+1}v_{t+1}$, so its row passes. A wrong row's denominator prime divides neither tag in the numerator and cannot divide all coordinates of the doubled gate image, which has squared norm $16$. At the untagged state $1$, every addressed row fails by the same odd prime test, since its doubled gate image has squared norm $4$. The final identity gives a constant orbit. The distinct tags give the specified first return and allow any finite mixture of these uniformly phased cycles in a single native table.

For the bracket, write $b_j(T)=(K(0)-K(jT/41))/(T/41)$. The order-$11$ frequency $5/11$ on the first Fourier face can come only from periods $11,22,33$. At those periods, within each residue class modulo $11$, count the bits equal to $1$. Reindex to the pair $\pm1$, subtract a minimum, and rotate the resulting zero to coordinate zero. These operations preserve the powers being compared. The remaining ten entries range from $0$ to $3$. With counts $n_t$ and Fourier sums $A_h=\sum_{t=0}^{10}n_t e^{2\pi i ht/11}$, the selected pair has power $2|A_1|^2$ and the total nonconstant primitive power is $11\sum_t n_t^2-(\sum_t n_t)^2$. The [integer enumeration and outward cosine bounds](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/README.md#an-order-11-leakage-bound-for-the-binary-hull) check all $4^{10}-1$ nonzero count vectors and bound the selected power by $50/51$ of that total. Every nonzero Fourier coefficient of a signed binary history is the bit coefficient multiplied by the same endpoint difference vector, so the power ratio is unchanged. If $s$ is mass on the selected pair and $e$ mass off the face, this gives $e\ge s/50$; constant residue counts have $s=0$, and mixtures preserve the inequality. The pinned Fourier normal $C$ and the readout functional $L$ for native deficits $U$ satisfy $C\cdot U\ge e/250$ and $L(U)\le s+2\|L\|_1e$. Thus $C-L/[250(50+2\|L\|_1)]$ is nonnegative on their hull. The interval replay uses $L(b(T))>1/100$ and the derivative bound for $H=C\cdot b$, namely $H'(T)<100$, and gives a strictly negative pairing at the target through $\tau_{24}+10^{-9}$. The Fourier normal excludes all earlier positive spans. Strictness at the right endpoint persists by continuity.

The [1,421-row witness](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/shortest-lifts.md#an-exact-two-axis-witness) uses $23$ cyclic words with positive probabilities throughout $[0.059999999,0.060000001]$. Their periods sum to $710$, so two copies plus the hold give $2\cdot710+1=1421$ rows. The earlier seven-pair deficit columns were $6/5$ times the binary columns. Multiply the word probabilities by $6/5$ and split each equally over its two copies. The old total was below $3/4$, so the new total is below $9/10$. The strictly positive weights and remaining constant mass persist just below the left endpoint. The finite hull is compact and the arithmetic target is continuous on the resulting positive bracket. The infimum is therefore a minimum inside the stated strict bounds.
:::

Allowing longer lifts, the one-step cost is also explicit. For a nonidentity original letter $x\mapsto ax\bar b$, write $a=1/2+\sqrt3\,u/2$, $b=1/2+\sqrt3\,v/2$ with unit imaginary $u,v$. Left multiplication by $u$ and right multiplication by $v$ give commuting skew-adjoint matrices $U,V$ with square $-I$. The symmetric part of the letter is $I/4-3UV/4$. Since $UV$ is a self-adjoint involution, every adjacent signed overlap satisfies $-1/2\le c\le1$. The identity has overlap one. With $h=1-c$ one has $h^2-h\le(3/4)\mathbf1_{\{c<0\}}$. Thus, for expected signed deficit $d$, mean three-axis Hopf deficit $d_H$ and negative-step probability $p_-$,
$$
d_H=\tfrac43(2d-\mathbb E h^2)\ge\tfrac43d-p_-.
$$
If all three Hopf reads match the signed readout, $p_-\ge d/3$. The seven-pair law has, conditional on a bit change, probabilities $3/5,2/5$ for $c=0$ and $c=-1/2$ respectively, and $c=1$ otherwise. It attains this bound for the same arithmetic interval. The minimum negative-step probability there is $(1-K(T/41)/K(0))/3$. This cost uses adjacent original letters. [Sharp cost and exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/shortest-lifts.md#sharp-probability-of-a-negative-step-in-the-original-alphabet)

The condition on all pairs matters. A four-period native example has shortest adjacent representatives but an antipodal pair at lag two. The common deficit sequence is $(1,1,1,0)$ on the first four lags. No mixture of binary sequences can have both $m_1=m_2=1$, because $m_1=1$ forces alternation and $m_2=0$. [Four-period control and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/8deab2a3a865aa1c5cd42f45764c31c914072ae5/experiments/omega-native-shortest-lift-hopf/README.md#adjacent-and-pairwise-shortest-lifts)
