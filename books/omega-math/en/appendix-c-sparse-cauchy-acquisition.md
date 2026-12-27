# Sparse Cauchy Acquisition and Cubic Simplicity Precision {#sec-om-appc-sparse-cauchy}

The [complete Cauchy matrix in C.2](appendix-c.md#sec-om-appc-sign-certificate) retains more information than an observation graph. This section first compares two-anchor intensities with sparse complex triangle readings, then considers acquisition through a complete trace resolvent: the latter puts unknown spectral values in the columns of a Cauchy matrix and complex probes in its rows. Apart from the frozen citations given where they are used, all arguments are **manual derivations**. The cited declarations on determinants and divided differences hold over every commutative ring (with carrier in the lowest universe, `Type` in Lean). Those on distances and windows treat only rational positions and rational reports, and are stated for integer positions after clearing denominators. On the strict backend these declarations use only `OmegaInit` and `OmegaMath`, and their axiom record is `[]`. On the official backend it is also `[]` for the quotient determinant and the divided-difference identity, while the others record `propext`. For graph observations fix $n\ge3$, $\alpha>0$ and a complete labelled real occurrence list $\lambda_0,\ldots,\lambda_{n-1}$, permitting repetitions. On observed edges use

$$
C_{ij}=\frac{\alpha}{\alpha-i(\lambda_i-\lambda_j)},\qquad Z_{ij}=u_iC_{ij}\overline{u_j},\qquad |u_i|=1.
$$

The vertex phases must be coherent across edges; independent unknown edge phases destroy cyclic products. Reverse edges are conjugates. The real-source class, fixed height and complete labels are hypotheses, not facts certified by a numerical report.

## Two anchors and the tree obstruction

**Sparse acquisition with two anchors (manual derivation).** All squared moduli need not be read. Choose anchors $p,q$ with separated source values and read only edge $pq$ and the two edges from them to every other label: $2n-3$ edges. Put $R_{ij}=|C_{ij}|^2$ and $D_{ij}=\alpha^2(1/R_{ij}-1)=(\lambda_i-\lambda_j)^2$. Then

$$
\begin{aligned}
d&=D_{pq}>0,&t_p&=0,&t_q&=1,\\
t_i&=\frac{D_{pi}+d-D_{qi}}{2d}\quad(i\ne p,q),\\
(\lambda_i-\lambda_j)^2&=d(t_i-t_j)^2\qquad(i,j\text{ arbitrary}).
\end{aligned}
$$

Expand the squares to prove this: with $b=\lambda_q-\lambda_p$ and $x=\lambda_i-\lambda_p$, the numerator is $x^2+b^2-(x-b)^2=2bx$, so $t_i=x/b$, including the anchors. This recovers every labelled collision class without square roots. Another real source with the same readings has the same $d,t_i$ and anchor difference $b$ or $-b$, so differs exactly by translation or reflection. For rational source values Lean verifies that [two anchors determine all squared distances](lean:D5/S3/Geometry/Distances/LineAnchorDistances.distances_from_two_anchors) and that [the source is unique up to translation or reflection](lean:D5/S3/Geometry/Distances/LineAnchorDistances.positions_up_to_shift_and_reflection). Intensities cannot select orientation; with a third distinct value, the cyclic-product formula in C.2 makes the imaginary part of $T_{pqi}$ nonzero, and its additionally known sign selects orientation. No edge-count optimality is claimed.

With at least three distinct values, sources in the same orbit therefore differ exactly by common translation. With at most two distinct values, reflection is also in the orbit: all triangles are real and moduli are unchanged, so the rooted-triangle criterion applies. This includes the all-equal case. The existing frozen declaration [`exists_real_rephasing_iff_triple_products_real`](lean:D5/S3/Quantum/PureState/BargmannRealRephasing.exists_real_rephasing_iff_triple_products_real) says that a Hermitian matrix having a row with no zero entry can be rephased to a real matrix if and only if all its three-point cyclic products are real. Its manual specialization here says that a Cauchy source can be rephased to a real matrix exactly when it has at most two distinct values. The quantitative bounds here and in C.2 are outside that declaration.

This also supplies exact source membership. For a proposed entrywise nonzero Hermitian unit-diagonal $Z$, first apply the [centered rank-one distance criterion in C.2](appendix-c.md#sec-om-appc-sign-certificate) to $|Z_{ij}|^2$. If it passes, reconstruct both possible source orientations and compare rooted triangles entry by entry. At least one orientation passes exactly when $Z$ belongs to a real-source orbit. Approximate satisfaction of the equalities supplies no stable noisy reconstruction theorem.

**A connected tree still loses collision information.** In any tree with at least three vertices, choose a path $p-v-q$. Give it distinct source values $0,1,2$ there and different integers avoiding those values elsewhere. Delete edge $vq$ and replace every source value in the component containing $q$ by $2-\lambda_i$. Internal edge lengths are unchanged, as is the sole crossing edge $vq$, but $\nu_p=\nu_q=0$. The observed intensities agree exactly. [Every tree with at least three vertices has such a pair of integer sources](lean:D5/S3/Geometry/Distances/LineAnchorDistances.tree_distances_hide_repetition): one takes distinct values, the other repeats a value, and the squared distances along every edge agree. Complex edge readings cannot repair unknown coherent vertex phases either: for nonzero Hermitian edge fields $Z,W$ of equal moduli, start with root phase one and recursively take $\overline{u_w}=Z_{vw}/(u_vW_{vw})$. Each ratio has modulus one and a tree has no further cycle constraints, so $Z_{vw}=u_vW_{vw}\overline{u_w}$ on every observed edge. For example, $\alpha=1$, $\lambda=(0,1,2)$, $\nu=(0,1,0)$ and $U=\operatorname{diag}(1,1,i)$ give equality on edges $01,12$. Only the observed restrictions are equivalent; the complete Cauchy matrices have different ranks. With calibrated phases, a connected tree recovers signed gaps from complex entries, a different information model.

## Sparse triangles recover oriented coordinates

Instead of two anchors joined to every label, observe selected triangles rooted at label $0$. In one triangle $(0,i,j)$ put $x=\lambda_i-\lambda_0$, $y=\lambda_j-\lambda_0$ and define

$$
\begin{aligned}
R_{kl}&=|Z_{kl}|^2,&D_{kl}&=\alpha^2(1/R_{kl}-1),\\
H&=(D_{0i}+D_{0j}-D_{ij})/2,&T&=Z_{0i}Z_{ij}Z_{j0},\\
B&=\alpha^3\operatorname{Im}T/|T|^2.
\end{aligned}
$$

Phases cancel in $T$, and squared moduli give $D_{0i}=x^2$, $D_{0j}=y^2$, $D_{ij}=(x-y)^2$. Multiplying the three denominators in this orientation gives

$$
\frac1T=1+\frac{x^2+y^2-xy}{\alpha^2}-i\frac{xy(x-y)}{\alpha^3},\qquad H=xy,\qquad B=xy(x-y).
$$

The last identity uses $\operatorname{Im}(1/T)=-\operatorname{Im}T/|T|^2$. If an observed gap is zero, a repetition is already known. Otherwise $x,y,x-y$ are nonzero and rational operations recover orientation without a square root:

$$
v=B/H=x-y,\qquad s=(D_{0i}-D_{0j})/v=x+y,\qquad x=(s+v)/2,\quad y=(s-v)/2.
$$

For $n=2k+1$, choose $(0,2r-1,2r)$, $1\le r\le k$, with disjoint edge sets. For $n=2k+2$, use those triangles on the first $2k+1$ labels and add $(0,1,2k+1)$, sharing edge $01$. The counts are $3k$ and $3k+2$, both $\lceil3(n-1)/2\rceil$. If no observed gap vanishes, these triangles reconstruct every coordinate relative to $\lambda_0$; all-pairs comparison then detects even collisions between different triangles. Overlapping coordinates agree because each equals the same actual source coordinate. Another source with the same readings up to coherent rephasing has the same $R,T$, hence the same coordinates and differs only by translation. When an observed gap vanishes, both candidates are nonsimple; reconstruction of every degenerate collision class is not asserted.

The edge count is below $2n-3$ for odd $n\ge5$ and even $n\ge6$. These are complex edges, with two real quadratures each; the fan reads real intensities. Fewer edges therefore proves no lower total scalar acquisition cost or optimal graph.

## Noisy separation retaining every denominator

**Finite separation with complete denominator errors.** Assume the readings come from the specified real-source class with complete occurrence labels. On each fan edge take $\varepsilon_e\ge0$; real reports satisfy $|\widehat R_e-R_e|\le\varepsilon_e$, and require $\widehat R_e>\varepsilon_e$. Compute

$$
\begin{aligned}
\widehat D_e&=\alpha^2(1/\widehat R_e-1),&
E_e&=\frac{\alpha^2\varepsilon_e}{\widehat R_e(\widehat R_e-\varepsilon_e)},\\
\widehat d&=\widehat D_{pq},&d_-&=\widehat d-E_{pq}>0.
\end{aligned}
$$

The reciprocal-difference identity gives $|\widehat D_e-D_e|\le E_e$, since $R_e\ge\widehat R_e-\varepsilon_e>0$. Thus $d\ge d_->0$ and $\widehat d>0$, certifying actual anchor separation. For nonanchor labels put

$$
\begin{aligned}
\widehat t_i&=\frac{\widehat D_{pi}+\widehat d-\widehat D_{qi}}{2\widehat d},&
F_i&=\frac{E_{pi}+E_{pq}+E_{qi}+2|\widehat t_i|E_{pq}}{2d_-}.
\end{aligned}
$$

Set $\widehat t_p=0$, $\widehat t_q=1$ and $F_p=F_q=0$. Writing $N_i=D_{pi}+d-D_{qi}$ and $\widehat N_i=2\widehat d\widehat t_i$ gives $2d(t_i-\widehat t_i)=(N_i-\widehat N_i)-2\widehat t_i(d-\widehat d)$; the triangle inequality proves $|t_i-\widehat t_i|\le F_i$. Hence

$$
\kappa=\min_{i<j}(|\widehat t_i-\widehat t_j|-F_i-F_j)>0
\quad\Longrightarrow\quad
\min_{i<j}(\lambda_i-\lambda_j)^2\ge d_-\kappa^2>0.
$$

The reverse triangle inequality gives $|t_i-t_j|\ge\kappa$; the exact gap formula proves the conclusion. Require $\kappa>0$ before squaring: overlapping intervals or failed input margins are inconclusive. If complex edge errors are initially $\eta_e$, true entries have modulus at most one, giving $\varepsilon_e=2\eta_e+\eta_e^2$. Orientation signs still require the cyclic-product budget that follows; this separation certificate needs none. It does not verify arbitrary reports' source membership or supply noncircular actual-$\Xi$ acquisition or arithmetic simplicity.

**Triangle reports.** Now let complex reports satisfy $|\widehat z_e-Z_e|\le\eta_e$, $\eta_e\ge0$, on each selected triangle edge. All following quantities use reports and proved errors. Set $m_e=|\operatorname{Re}\widehat z_e|+|\operatorname{Im}\widehat z_e|$ and

$$
\begin{aligned}
\widehat R_e&=|\widehat z_e|^2,&E_{R,e}&=(2m_e+\eta_e)\eta_e,\\
\widehat D_e&=\alpha^2(1/\widehat R_e-1),&
E_{D,e}&=\frac{\alpha^2E_{R,e}}{\widehat R_e(\widehat R_e-E_{R,e})}.
\end{aligned}
$$

Require $\widehat R_e>E_{R,e}$. Subtracting squared moduli gives $|\widehat R_e-R_e|\le E_{R,e}$; the reciprocal-difference proof above then gives $|\widehat D_e-D_e|\le E_{D,e}$. Form the oriented product $\widehat T$ of the three reports and put

$$
\begin{aligned}
\tau&=\prod_{e\in\triangle}(1+\eta_e)-1,&m_T&=|\operatorname{Re}\widehat T|+|\operatorname{Im}\widehat T|,\\
\widehat q&=|\widehat T|^2,&E_q&=(2m_T+\tau)\tau,&q_-&=\widehat q-E_q>0,\\
\widehat B&=\alpha^3\operatorname{Im}\widehat T/\widehat q,&E_B&=\frac{\alpha^3\tau+|\widehat B|E_q}{q_-}.
\end{aligned}
$$

Expanding the product of true entries plus errors retains every nonempty error term. True entries have modulus at most one, so $|\widehat T-T|\le\tau$ and $|\widehat q-|T|^2|\le E_q$. With $q=|T|^2\ge q_->0$, the identity $B-\widehat B=[\alpha^3(\operatorname{Im}T-\operatorname{Im}\widehat T)+\widehat B(\widehat q-q)]/q$ proves $|B-\widehat B|\le E_B$. For each triangle continue with

$$
\begin{aligned}
\widehat H&=(\widehat D_{0i}+\widehat D_{0j}-\widehat D_{ij})/2,&
E_H&=(E_{D,0i}+E_{D,0j}+E_{D,ij})/2,\\
H_-&=|\widehat H|-E_H>0,&\widehat v&=\widehat B/\widehat H,&
E_v&=\frac{E_B+|\widehat v|E_H}{H_-},\\
v_-&=|\widehat v|-E_v>0,&\widehat Q&=\widehat D_{0i}-\widehat D_{0j},&E_Q&=E_{D,0i}+E_{D,0j},\\
\widehat s&=\widehat Q/\widehat v,&E_s&=\frac{E_Q+|\widehat s|E_v}{v_-},\\
\widehat x_i&=(\widehat s+\widehat v)/2,&\widehat x_j&=(\widehat s-\widehat v)/2,&F_i=F_j&=(E_s+E_v)/2.
\end{aligned}
$$

The quotient identity $v-\widehat v=[(B-\widehat B)-\widehat v(H-\widehat H)]/H$ gives $|v-\widehat v|\le E_v$. Applying the same identity to $s=Q/v$ gives $|s-\widehat s|\le E_s$, hence $|x_i-\widehat x_i|\le F_i$ and $|x_j-\widehat x_j|\le F_j$. Designate one triangle per nonroot label and set $\widehat x_0=F_0=0$; overlapping estimates need not be averaged. Finally test

$$
\kappa=\min_{i<j}(|\widehat x_i-\widehat x_j|-F_i-F_j)>0\quad\Longrightarrow\quad\min_{i<j}(\lambda_i-\lambda_j)^2\ge\kappa^2>0.
$$

The reverse triangle inequality proves the conclusion. A failed denominator margin or overlapping intervals is inconclusive. Rational height, report parts and error bounds make the entire test rational. For any fixed simple finite source, the true edge intensities and product moduli are positive, and every selected $H,v$ is nonzero. As all $\eta_e\to0$, errors tend to zero and coordinates converge, so sufficiently accurate reports pass. The auxiliary moduli are bounded uniformly over coherent phases. This is an existence result for sufficient precision, not a source-membership or actual-$\Xi$ acquisition algorithm.

## Cubic simplicity ambiguity and matching sufficient precision

Missing cross-triangle edges can turn the earlier orientation ambiguity into actual simplicity ambiguity. Use triangles $012,034$ and the two genuine sources

$$
\lambda=\delta(0,1,2,3,-1),\qquad\nu=\delta(0,1,2,-3,1),\qquad\delta>0.
$$

The first source is simple with minimum gap $\delta$; the second repeats $\delta$. [The squared distances on the six observed edges all agree](lean:D5/S3/Geometry/Distances/LineAnchorDistances.triangle_distances_hide_repetition), and so do the intensities. The second triangle is reflected, so its products are conjugates and

$$
\operatorname{Im}T_{034}(\lambda)=-\frac{12\alpha^3\delta^3}{D},\qquad D=(\alpha^2+9\delta^2)(\alpha^2+16\delta^2)(\alpha^2+\delta^2).
$$

For rational $\alpha,\delta$ the step that computes the imaginary part is a [frozen declaration](lean:D5/S3/Geometry/Distances/LineAnchorDistances.triangle_orientation_of_third_order). Multiply the three factors $\alpha+i(\lambda_k-\lambda_l)$ around the second triangle: the imaginary parts for the two sources are $-12\delta^3$ and $12\delta^3$, and the real parts agree. For $0\le\delta\le\alpha/4$ one also has $\alpha^6\le D\le\tfrac{425}{128}\alpha^6$.

Let $d_G(\lambda,\nu)$ be the infimum, over diagonal unitary rephasings of the second source, of the maximum complex-entry difference on these six edges. Telescoping three factors of modulus at most one gives the lower bound $d_G\ge2|\operatorname{Im}T_{034}|/3$. For an upper bound take $u_0=1$, $u_j=\overline{C(\lambda)_{0j}/C(\nu)_{0j}}$. Equal root-edge moduli make these unit phases, and all four root edges align exactly. Labels $1,2$ have phase one, so edge $12$ agrees too. Only edge $34$ remains; dividing the difference of triangle products by their common root-edge product gives

$$
r_\delta=\frac{24\alpha\delta^3}{(\alpha^2+16\delta^2)\sqrt{(\alpha^2+9\delta^2)(\alpha^2+\delta^2)}},\qquad d_G\le r_\delta.
$$

For $0<\delta\le\alpha/4$, put $t=\delta/\alpha$. The factors of $D/\alpha^6$ are at most $25/16,2,17/16$, whose product is $425/128$. Hence

$$
\frac{1024}{425}t^3\le d_G(\lambda,\nu)\le r_\delta\le24t^3.
$$

The attained upper bound $r_\delta$ is not asserted to be the exact infimum. The midpoint of the explicitly aligned restrictions is compatible with both sources at radius $r_\delta/2$. Thus no procedure receiving only that report and radius can decide simplicity correctly for both candidates. The report need not be a source. Unlike the complete-matrix mirror example, this ambiguity includes a repeated source.

**A sufficient cubic radius for every compatible report.** Normalize $\alpha=1$ and use the displayed simple source with $0<\delta\le1/4$. Suppose all $\eta_e\le\eta\le\delta^3/10^6$. The deliberately conservative bounds below verify the entire triangle certificate, uniformly over coherent true phases.

All observed true intensities are at least $1/2$. Since $\eta\le1/1024$, reports have modulus at most $1+\eta$, so $m_e<3$, $E_{R,e}\le7\eta$, $\widehat R_e\ge7/16$ and $\widehat R_e-E_{R,e}\ge3/8$. Substitution gives $E_{D,e}\le48\eta$, $E_H\le72\eta$, $E_Q\le96\eta$. Both triangles have $|T|\ge1/2$: their denominator products are at most $425/128<4$ and $(17/16)^2(5/4)<4$. Hence $\tau\le4\eta$, $m_T<3$, $|\widehat T|\ge7/16$, $E_q\le28\eta$ and $q_-\ge1/8$. Since $|B|\le12\delta^3$ and $|\operatorname{Im}T|=|B||T|^2\le12\delta^3$,

$$
|\widehat B|\le8(12\delta^3+4\eta)\le97\delta^3,\qquad E_B\le8(4+97\cdot28/64)\eta<400\eta.
$$

The true $|H|$ equals $2\delta^2$ or $3\delta^2$, while $|v|$ equals $\delta$ or $4\delta$ and $|Q|\le8\delta^2$. Thus $|\widehat H|,H_-\ge\delta^2$. Direct quotient subtraction and the certificate formulas yield

$$
\begin{aligned}
|\widehat v-v|&\le(400+4\delta\cdot72)\eta/\delta^2\le472\eta/\delta^2,\\
|\widehat v|&\le5\delta,&E_v&\le500\eta/\delta^2,&v_-&\ge\delta-972\eta/\delta^2\ge\delta/2,\\
|\widehat Q|&\le9\delta^2,&|\widehat s|&\le18\delta,\\
E_s&\le192\eta/\delta+18000\eta/\delta^2\le18048\eta/\delta^2,&F_i&\le10000\eta/\delta^2.
\end{aligned}
$$

Here $|\widehat v|\ge\delta/2$ bounds $\widehat s$. Every true gap is at least $\delta$; coordinate errors enter once to compare centers and once to subtract interval widths. Consequently

$$
\kappa\ge\delta-4\max_iF_i\ge\delta-40000\eta/\delta^2\ge24\delta/25>0.
$$

Every required margin therefore passes. These true-source bounds prove performance; the implemented certificate itself uses only reports and proved errors. For general $\alpha$, scale the coordinates by $\alpha$: the sufficient dimensionless error is $(\delta/\alpha)^3/10^6$, and coordinate errors acquire a factor $\alpha$. The ambiguity and sufficient radius match the cubic exponent for this sparse family, not optimal constants or every graph. Noncircular acquisition, complete multiplicity counts, all exterior zeros and normalization errors remain separate obligations. Nothing here proves arithmetic zero simplicity or supplies an independent RH route.

## Complete Trace Resolvents: Probes, a Mass Row and Simplicity {#sec-om-appc-resolvent-acquisition}

Graph observations compare specified occurrence labels individually; another reading sums over all spectral values. Let $s\ge1$ and let $\mu=\sum_{j=1}^r w_j\delta_{\lambda_j}$ have $r\le s$ distinct real support values and positive weights. Define

$$
F_\mu(z)=\sum_{j=1}^r\frac{w_j}{\lambda_j-z},\qquad
W=\sum_{j=1}^r w_j,\qquad \operatorname{Im}z>0.
$$

For a complete finite counting trace $\operatorname{Tr}(A-zI)^{-1}$, the weights $w_j$ are positive integer eigenvalue multiplicities and $W=M$ is the full dimension. A vector spectral reading $v^*(A-zI)^{-1}v$ instead has weights $\|P_jv\|^2$; these may vanish and need not equal multiplicities. The identification result below applies to positive weights; the simplicity consequence additionally requires a complete counting source.

### Why Exact Identification Needs a Support-Count Bound

Any $s$ distinct upper-half-plane probes $z_1,\ldots,z_s$ uniquely identify a real measure with at most $s$ atoms through its exact complex readings. To prove this, combine common support values in the difference of two candidates. Its $t\le2s$ real poles give a real rational function $N(z)/D(z)$ with $\deg N\le t-1$. The denominator does not vanish at nonreal probes. Equal readings make all probes and their conjugates roots of $N$, giving $2s$ distinct roots and hence $N=0$. Multiplication by $\lambda-z$ and passage to the limit at each real support value recovers equal weights. An empty support difference is already zero. This uniqueness proof only needs real weights; the support bound must constrain both candidates. It establishes exact identification, not a stable inversion algorithm.

Even with the same positive total mass fixed in advance, any prescribed $s-1$ probes fail to identify the measure uniformly. Choose $2s$ strictly increasing real numbers $x_1<\cdots<x_{2s}$ and put

$$
\begin{aligned}
P(z)&=\prod_{k=1}^{s-1}(z-z_k)(z-\overline{z_k}),&
D(z)&=\prod_{j=1}^{2s}(z-x_j),\\
c_j&=\frac{P(x_j)}{D'(x_j)},&
\frac{P(z)}{D(z)}&=\sum_{j=1}^{2s}\frac{c_j}{z-x_j}.
\end{aligned}
$$

For the last identity, multiply by $D$: both sides have degree at most $2s-1$ and agree at every $x_j$. On the real axis $P>0$, while $D'(x_j)$ has sign $(-1)^{2s-j}$, so exactly $s$ coefficients $c_j$ are positive and $s$ are negative. Since $\deg P=2s-2$, the coefficient of $1/z$ at infinity is zero, giving $\sum_jc_j=0$. Taking the positive coefficients and the negatives of the negative coefficients as weights gives two disjointly supported measures, each with $s$ atoms and equal positive mass. Their $F$-difference is $-P/D$, which vanishes at all probes. A common positive scaling gives any prescribed positive total mass. This includes the empty probe bank when $s=1$.

Rational support values and Gaussian rational probes give rational weights; clearing denominators yields positive integer weights. For example,

$$
\mu=6\delta_1+10\delta_3,\qquad
\nu=\delta_0+15\delta_2,\qquad W=16,\qquad F_\mu(i)=F_\nu(i)=6+4i.
$$

Integer weights and known mass do not eliminate this ambiguity. The sharp threshold here concerns identification of the whole measure at prescribed probes. It is neither an adaptive-query lower bound nor a minimum-probe theorem for distinguishing simple from repeated counting spectra in a fixed dimension. One complex reading contains two real quadratures.

### One Row for the Same Mass Saves a Probe

Take $q\ge0$ distinct upper-half-plane probes, write $f_i=F_\mu(z_i)$ and $f=(f_i)_{i=1}^q$, and form

$$
K_{ik}=\frac{f_i-\overline{f_k}}{z_i-\overline{z_k}},\qquad
G=\begin{pmatrix}W&f^*\\f&K\end{pmatrix},\qquad
V_{ij}=\frac1{\lambda_j-z_i}.
$$

[Direct subtraction](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.weighted_quotients_divided_difference) gives $K=V\operatorname{diag}(w_j)V^*$. Adjoin a constant first row of ones to $V$, obtaining $B$; then $G=B\operatorname{diag}(w_j)B^*$. In particular, $K_{ii}=\operatorname{Im}f_i/\operatorname{Im}z_i$ and

$$
\operatorname{rank}K=\min(q,r),\qquad
\operatorname{rank}G=\min(q+1,r).
$$

These rank formulas do not assume that unknown support separation is already measurable. To prove them, put $Q(x)=\prod_{i=1}^q(x-z_i)$. Multiplying column $j$ of $B$ by the nonzero value $Q(\lambda_j)$ turns its rows into evaluations of $Q(x)$ and $Q(x)/(x-z_i)$ on the support. The latter $q$ polynomials have degree less than $q$ and are independent: evaluation at $z_k$ leaves only polynomial $k$, with value $Q'(z_k)\ne0$. Together with the monic degree-$q$ polynomial $Q$, they form a basis through degree $q$. Evaluation at $q+1$ distinct real values is invertible because a nonzero polynomial of degree at most $q$ cannot have $q+1$ roots. With fewer support values, select the constant row and the required probe rows; with more, select any $q+1$ columns. Positive weights preserve rank in the Gram factorization. The same denominator-clearing argument without the constant row proves the ordinary Cauchy rank formula. For $q=0$, $G=[W]$.

When $r=q+1$, this also gives [the explicit determinant](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.bordered_weighted_determinant)

$$
\det G=
\frac{\displaystyle\prod_jw_j\prod_{i<k}|z_i-z_k|^2
                 \prod_{j<\ell}(\lambda_j-\lambda_\ell)^2}
     {\displaystyle\prod_{i,j}|\lambda_j-z_i|^2}.
$$

Its constant follows from the polynomial basis above. The squared modulus of the coefficient determinant of its last $q$ rows is the probe Vandermonde modulus squared: evaluation at all $z_i$ is diagonal, with determinant $\prod_iQ'(z_i)$; division by the evaluation Vandermonde gives squared modulus $\prod_{i<k}|z_i-z_k|^2$. The monic highest-degree row contributes modulus one, support evaluation contributes the real Vandermonde squared, and clearing column denominators supplies the denominator. Empty products are included. The cited declaration is stated over a commutative ring for two families of probes $z_i$ and $z_i'$ such that every $\lambda_j-z_i$ and $\lambda_j-z_i'$ is invertible; here $z_i'=\overline{z_i}$. Without the constant row and for $r=q$, $\det V$ is the [Cauchy determinant](lean:D5/S3/LinearAlgebra/Matrix/WeightedGramDeterminants.quotient_matrix_determinant).

Now require a complete $M\ge1$-occurrence counting measure, with positive integer weights and $W=M$. Using $q=M-1$ probes makes $G$ a positive-semidefinite matrix of size $M$, so

$$
G\succ0\quad\Longleftrightarrow\quad r=M
\quad\Longleftrightarrow\quad w_j=1\ \text{for every }j.
$$

This follows directly from the rank formula and $\sum_jw_j=M$. For $M=1$ there are no probes and $G=[1]$. For general positive weights, $G\succ0$ only implies at least $q+1$ visible support values, not unit weights. Even vector readings at every nonreal probe can miss multiplicity: $A=\operatorname{diag}(1,2,3)$, $A'=\operatorname{diag}(1,2,2)$ and $v=(1,1,0)$ give identical vector resolvents in equal dimensions, although only the first spectrum is simple. Their complete traces differ.

### Optimal Fixed Banks for Complete Unit-Count Spectra {#sec-om-appc-optimal-fixed-probes}

Reading full Pick rank directly is not the only use of the same data. **All arguments here are manual derivations, not checked in Lean.** Fix a known integer $M\ge2$, real $c$ and $L>0$. The unknown source is a complete list of $M$ real occurrences in $[c-L,c+L]$, each with weight one, allowing repetitions. Choose the probes before observing the source and read both real quadratures of the complete complex resolvent $F(z)=\sum_{i=1}^M(\lambda_i-z)^{-1}$. A suitably designed fixed bank of $q=\lceil M/2\rceil$ readings recovers the entire counting polynomial and all multiplicities. Conversely, every prescribed smaller bank admits, in every nonempty real open interval, a simple spectrum and a spectrum with exactly one double value having identical readings. The lower-bound sources may depend on the bank; this is no adaptive or randomized lower bound. For $M=1$, simplicity needs no reading, although identifying the unknown location still needs one.

**Design a bank, then reconstruct a polynomial.** Put $n=2q$, choose $R>(M+1)L$, and use all roots of $t^n+1$. Query only the $q$ upper-half-plane points; the remaining readings follow by conjugation for real sources and require no new observations. Normalize by

$$
\begin{aligned}
\zeta_k&=\exp((2k+1)\pi i/n),&z_k&=c+R\zeta_k\quad(0\le k<n),\\
\mu_i&=(\lambda_i-c)/R,&r&=L/R,\\
g(t)&=\prod_{i=1}^M(t-\mu_i),&s(t)&=R F(c+Rt)=-g'(t)/g(t).
\end{aligned}
$$

Since $n$ is even, no probe is real and $g$ vanishes at none of them. The minus sign follows by differentiating the product, including repeated factors. For $h(t)=\sum_{j=0}^{M-1}h_jt^j$ of degree less than $M$, define a discrete norm and an operator $D$:

$$
\begin{aligned}
\|v\|_n^2&=\frac1n\sum_{k=0}^{n-1}|v(\zeta_k)|^2,&Dh&=th'-Mh,\\
\|h\|_n^2&=\sum_{j=0}^{M-1}|h_j|^2,&\|Dh\|_n^2&=\sum_{j=0}^{M-1}(M-j)^2|h_j|^2\ge\|h\|_n^2.
\end{aligned}
$$

Expand the squared modulus to prove these identities. The coefficient of a cross term is the average of $\zeta_k^{j-\ell}$: one for $j=\ell$, and zero otherwise by the geometric sum, since $0<|j-\ell|<n$. The offset phase has modulus one and leaves diagonal terms unchanged. At the unit-circle nodes, meanwhile,

$$
e(t)=tg'(t)/g(t)-M=\sum_i\frac{\mu_i}{t-\mu_i},\qquad
|e(t)|\le\frac{Mr}{1-r}=\varepsilon<1.
$$

If another real monic degree-$M$ polynomial has the same defined logarithmic-derivative readings, let $h$ be the difference. Its degree is less than $M$, and $Dh=eh$ at all nodes. Thus $\|h\|_n\le\|Dh\|_n\le\varepsilon\|h\|_n$, forcing $h=0$. The competitor need not even have its roots in the given interval; the location bound on the true $g$ suffices.

Write $g=t^M+p$ and recover the real coefficients of $p$, of degree less than $M$, from the linear equations

$$
(tp'+tsp)(\zeta_k)=-(Mt^M+ts t^M)(\zeta_k).
$$

Conjugate rows express the same real data. The homogeneous operator has lower bound $1-\varepsilon$, giving uniqueness; the true source supplies consistency. For odd $M$, there are $M+1$ real constraints on $M$ real coefficients. Recover multiplicities using $\gcd(g,g')$ or complete real-root isolation. For example, $M=4$ needs two probes about $c$ at radius $R>5L$ and angles $\pi/4,3\pi/4$; reading full mass-augmented Pick rank directly used three. The saving uses complete unit counts and the location bound and does not transfer to arbitrary positive weights.

**Every smaller prescribed bank loses simplicity information.** Fix $q$ distinct upper-half-plane probes $z_j$ with $2q<M$ and a nonempty real open interval $I$. For $q=0$, choose any simple and exactly-double lists in the interval. Assume $q\ge1$. The following $2q$ real functions are linearly independent on $I$:

$$
\operatorname{Re}\frac1{(x-z_j)^2},\quad
\operatorname{Im}\frac1{(x-z_j)^2}\qquad(1\le j\le q).
$$

Otherwise express a real linear relation as a rational function with double poles at $z_j,\overline{z_j}$ and clear denominators. The resulting polynomial vanishes throughout the interval and hence identically. The principal coefficient at each distinct double pole vanishes, forcing every original real coefficient to be zero. The evaluation vectors therefore span $\mathbb R^{2q}$, so successive basis selection gives $2q$ distinct evaluation points with an invertible matrix. Removing finitely many previously selected points cannot destroy spanning: a relation on the remaining points extends throughout the interval by continuity. Fill out to $M-1$ distinct points $x_j\in I$, put $a=x_1$, and define

$$
\begin{aligned}
G(z)&=(z-a)^2\prod_{j=2}^{M-1}(z-x_j),&m_1&=2,\quad m_j=1\ (j>1),\\
T_k(z)&=-m_kG(z)/(z-x_k)\quad(1\le k\le2q),&W_G(H)&=H'G-HG'.
\end{aligned}
$$

Each $T_k$ is a real polynomial of degree $M-1$ with $T_k(a)=0$. Differentiating $T_k/G$ gives

$$
\frac{W_G(T_k)(z)}{G(z)^2}=\frac{m_k}{(z-x_k)^2}.
$$

The invertible evaluation matrix above, positive column factors $m_k$, and nonzero row factors $G(z_j)^2$ show that the real linear map from $2q$ real coefficients $u_k$ to the values $W_G(\sum_k u_kT_k)(z_j)$ is invertible. Choose its unique coefficients cancelling the probe values of $W_G(1)$, obtaining

$$
H=1+\sum_{k=1}^{2q}u_kT_k,\qquad H(a)=1,\qquad
\deg H<M,\qquad W_G(H)(z_j)=0.
$$

This is a finite linear solve and needs no implicit-function theorem. Put $A=G/(z-a)^2$, so $A(a)\ne0$. Choose small disjoint closed brackets about each $x_j$ inside $I$. At the two endpoints $a-h,a+h$, $G$ has the sign of $A(a)$; every other bracket has opposite endpoint signs. No endpoint is a root. Choose nonzero $\tau$ of sign opposite $A(a)$ with

$$
0<|\tau|<\min_{\text{endpoints }x}\frac{|G(x)|}{1+|H(x)|},\qquad P=G+\tau H.
$$

All endpoint signs persist, while $P(a)=\tau$ has the opposite sign to both neighboring endpoints. The intermediate value theorem supplies a root in each of $(a-h,a)$, $(a,a+h)$ and the other $M-2$ brackets. These $M$ distinct real roots exhaust the monic degree-$M$ polynomial, so they are all simple and inside $I$; $G$ has exactly its specified double value and other simple values. Also $W_G(P)=\tau W_G(H)$ vanishes at every prescribed probe. Both polynomials have only real roots, so their denominators there are nonzero. Thus $P'/P=G'/G$ and their complete unit-count resolvents agree exactly, proving the lower bound. The auxiliary coefficients $u_k$ are not spectral weights.

For example, at the already prescribed probe $i$, take $G(t)=t^3-t^2$ and $H(t)=1-t+4t^2$. Substitution gives $W_G(H)(i)=0$; the repeated list $\{0,0,1\}$ has reading $(1+5i)/2$. For $\tau=1/1000$, the values of $P=G+\tau H$ at $-1/10,0,1/10,9/10,1$ are respectively $-493/50000,1/1000,-806/100000,-7766/100000,1/250$. Its three roots therefore lie in $(-1/10,0)$, $(0,1/10)$ and $(9/10,1)$, are all simple, and retain the same reading at $i$. With Gaussian rational probes, the general construction also permits rational nodes, coefficients and $\tau$; the simple spectral values are real algebraic numbers and need not be rational.

**A coefficient bound is not a simplicity tolerance.** For the designed bank above, suppose each upper report has $|\widehat F-F|\le\eta$. Fill conjugates, put $\delta=R\eta$, and require $\varepsilon+\delta<1$. The reported operator $\widehat A h=th'+t\widehat s h$ has lower bound $1-\varepsilon-\delta$. Let the real monic polynomial $\widehat g$ be the least-squares fit of the displayed equations; the strict lower bound gives existence and uniqueness. The reported residual at the true $g$ is at most $\delta\|g\|_n$, and least-squares minimality gives the same bound for the fitted residual. Subtracting the residuals and using $|g|\le(1+r)^M$ on the unit circle gives

$$
\|\operatorname{coeff}(\widehat g-g)\|_2
\le\frac{2\delta\|g\|_n}{1-\varepsilon-\delta}
\le\frac{2\delta(1+r)^M}{1-\varepsilon-\delta}.
$$

These coefficients use the normalized $t$ coordinate; returning to the original coordinate requires the affine scale factors. A noisy fit need not be real-rooted; a positive simplicity certificate still needs root isolation and strict sign or discriminant margins. Even with compact support, let two simple values $a\pm d$ approach a double value $a$, keeping every other occurrence fixed. The difference below tends to zero:

$$
F_{\mathrm{simple}}(z)-F_{\mathrm{repeated}}(z)
=\frac{2d^2}{(a-z)((a-z)^2-d^2)}.
$$

There is therefore no uniform positive simplicity noise tolerance over all nearly colliding sources. The radius condition $R>(M+1)L$ is sufficient, not claimed optimal in radius or conditioning. No complete actual-$\Xi$ window count, correct coordinate conversion, or full exterior-zero, centering and background errors have been acquired here, and no arithmetic simplicity is proved.

### Sharp Clustered Precision at Fixed Heights {#sec-om-appc-clustered-resolvent-precision}

The fewest exact readings do not determine the precision needed for reliable acquisition. **The following arguments remain manual derivations, not checked in Lean.** Retain the complete $M\ge2$ occurrences, unit weights, known interval and designed bank above. If a simple source has minimum gap $\Delta>0$, that bank separates it from every admissible repeated source by an explicit positive constant times $\Delta^M$. This exponent is sharp in the worst case: every nonempty fixed finite upper-half-plane bank has actual simple/repeated counting sources in the same interval with reading distance $\Theta(\Delta^M)$. Constants depend on $M$, the interval and probe geometry and are not claimed optimal. Simplicity is automatic for $M=1$, which is excluded here.

**Compare coefficients of two actual sources.** Let $p,\widetilde p$ be the monic counting polynomials of two admissible sources in $t=(z-c)/R$, put $h=\widetilde p-p$, and set $s_p(t)=RF_p(c+Rt)=-p'(t)/p(t)$. Let $E$ be the maximum modulus of the difference of their exact $F$ readings on the queried upper bank. Conjugation for real coefficients supplies the same bound on the lower bank. In the preceding discrete norm,

$$
\begin{aligned}
A_ph&=th'+ts_ph=Dh-e_ph,&|e_p|&\le\varepsilon,\\
A_ph&=t(s_p-s_{\widetilde p})\widetilde p,&
\|A_ph\|_n&\ge(1-\varepsilon)\|h\|_n,\\
\|\operatorname{coeff}(\widetilde p-p)\|_2
&\le\frac{RE(1+r)^M}{1-\varepsilon}.
\end{aligned}
$$

The first line substitutes $e_p=tp'/p-M$; the second uses both logarithmic-derivative identities. Discrete Parseval and the reverse triangle inequality give the lower bound. The nodewise estimate $|\widetilde p|\le(1+r)^M$ proves the last line. Both comparison sources must obey the acquisition contract; this is stronger than treating an arbitrary noisy fit as an actual source, and declares no unknown power moments measured.

**Exclude every repeated source with sign brackets.** Order the normalized simple roots of $p$ as $\mu_1<\cdots<\mu_M$, put $d=\Delta/R$, and surround them with disjoint open intervals $I_i=(\mu_i-d/3,\mu_i+d/3)$. At either endpoint, its own root factor has modulus $d/3$ and every other factor has modulus at least $2d/3$, so

$$
|p(x)|\ge b_M(d)=\frac{2^{M-1}d^M}{3^M},\qquad
|h(x)|\le\sqrt{\sum_{j=0}^{M-1}|x|^{2j}}\,
\|\operatorname{coeff}h\|_2\le\sqrt M\|\operatorname{coeff}h\|_2.
$$

For the last step, $d\le2r$ and $r<1/(M+1)$ put all endpoints at $|x|\le5r/3<1$. Each bracket contains exactly one simple root of $p$, so its endpoint signs are opposite. Therefore, if

$$
E<\tau_M(\Delta),\qquad
\tau_M(\Delta)=
\frac{(1-\varepsilon)2^{M-1}(\Delta/R)^M}
{3^M\sqrt M\,R(1+r)^M}.
$$

then $|h|<|p|$ preserves both signs. The intermediate value theorem gives a root of $\widetilde p$ in every $I_i$. These $M$ distinct roots exhaust degree $M$, forcing each root to be simple. Every admissible repeated source consequently has reading distance at least $\tau_M(\Delta)$ from the reference source.

If a common complex report has maximum absolute error at most $\eta$ from each source, the triangle inequality gives $E\le2\eta$. Thus $\eta<\tau_M(\Delta)/2$ excludes a repeated source sharing that report. This is separation relative to a certified simple reference, or between classes with a known minimum-gap promise. A practical fit still needs a proved coefficient enclosure and sign brackets; an arbitrary noisy least-squares output need not be real-rooted. If a real monic fit separately has coefficient-error bound $B$, the same sign argument applies when $\sqrt M B<b_M(d)$, without assuming that the fit is real-rooted.

**Actual counting sources attaining the exponent.** For $0<a\le L$, use the first-kind Chebyshev polynomial $T_M(\cos\theta)=\cos(M\theta)$ and define in the original coordinate

$$
\begin{aligned}
C_M&=2^{1-M},&K_a&=C_Ma^M,\\
P_a(x)&=C_Ma^M T_M((x-c)/a),&Q_a(x)&=P_a(x)+K_a,\\
\Delta_a&=\alpha_Ma,&\alpha_M&=2\sin(\pi/M)\sin(\pi/(2M))>0.
\end{aligned}
$$

Both polynomials are monic of degree $M$. The simple roots of $P_a$ are $c+a\cos((2j-1)\pi/(2M))$, $1\le j\le M$. Consecutive gaps are $2a\sin(j\pi/M)\sin(\pi/(2M))$, whose minimum is exactly $\Delta_a$. The roots of $Q_a$ correspond to $\cos(k\pi/M)$ for odd $k\in\{1,\ldots,M\}$. At an interior value, differentiating the cosine identity gives $T_M'(\cos\theta)\sin\theta=M\sin(M\theta)=0$, so each interior root has multiplicity at least two. Even $M$ gives $M/2$ interior values; odd $M$ gives $(M-1)/2$ and the endpoint $c-a$. These minimum multiplicities exhaust the degree. Thus every interior root is exactly double and the odd endpoint is simple. Both sources count exactly $M$ occurrences in $[c-a,c+a]$, and $Q_a$ has repetitions; exactly one double value is not claimed when $M>3$.

Only the constant coefficient changes. Newton's identities therefore give identical power sums through order $M-1$ and

$$
\sum_{Q_a(\nu)=0}\nu^M-\sum_{P_a(\lambda)=0}\lambda^M=-MK_a.
$$

Roots in these sums are counted with occurrence multiplicity; the zero-order counts agree too. This connects the trace-moment comparison to the present reading model without claiming that the probes acquired those moments.

From $F_P=-P'/P$ and $Q_a'=P_a'$, each upper-half-plane probe satisfies

$$
\begin{aligned}
F_{Q_a}(z)-F_{P_a}(z)&=\frac{K_aP_a'(z)}{P_a(z)Q_a(z)},\\
|F_{Q_a}(z)-F_{P_a}(z)|&\le\frac{MC_Ma^M}{(\operatorname{Im}z)^{M+1}},\\
\lim_{a\to0^+}\frac{F_{Q_a}(z)-F_{P_a}(z)}{a^M}
&=\frac{MC_M}{(z-c)^{M+1}}\ne0.
\end{aligned}
$$

Real root factorization gives $|Q_a(z)|\ge(\operatorname{Im}z)^M$ and $|P_a'/P_a|\le M/\operatorname{Im}z$, proving the bound. Coefficientwise convergence of $P_a,Q_a$ to $(x-c)^M$ and of $P_a'$ to $M(x-c)^{M-1}$ proves the limit. On a fixed finite nonempty bank $Z$, the normalized maximum therefore has a positive limit:

$$
\lim_{a\to0^+}\frac{\max_{z\in Z}|F_{Q_a}(z)-F_{P_a}(z)|}{a^M}
=\max_{z\in Z}\frac{MC_M}{|z-c|^{M+1}}>0.
$$

Together with $\Delta_a=\alpha_Ma$, this gives reading distance $\Theta(\Delta_a^M)$. The componentwise midpoint report approximates both sources with maximum error exactly half that distance. This rules out a uniform positive tolerance without a gap promise and, with the sufficient designed-bank bound, proves worst-case sharpness of exponent $M$. It does not make every spectrum this ill-conditioned.

Fixed height matters. Put $y_*=\min_{z\in Z}\operatorname{Im}z>0$; if probes approach the real axis with $a$, the factor $y_*^{-(M+1)}$ grows as $y_*\to0$, so the bound is no longer an $a^M$ precision budget with fixed constant. Adding probes to a fixed bank does not remove this family's exponent. Adaptive banks, heights scaled with the gap, relative errors, arbitrary real weights and unknown counts have different contracts. The cases $M=2,3$ give quadratic and cubic orders; an isolated two-root collision with the other roots held separated is a different local regime. No actual-$\Xi$ window counts, coordinate conversion, or complete exterior-zero, centering, background and complex-reading errors have been acquired here. Arithmetic zero simplicity remains open.

### A Reference-Free Simplicity Certificate from Near-Real Scalar Readings {#sec-om-appc-near-real-scalar-certificate}

Ill-conditioning at fixed heights leaves another acquisition design available: move a probe close to each candidate window and read only the imaginary part. Each unit occurrence contributes a positive peak; an empty window bounds the sum of all distant peaks. **All arguments below are manual derivations, not checked in Lean.** Finding the centers and acquiring the near-real readings are separate inputs, not outputs of this certificate.

**Exclude empty cells, then exhaust the complete occurrence count.** Fix an integer $M\ge2$. The unknown source is a complete list of $N\le M$ real occurrences $\lambda_j$, each with weight one, allowing repetitions. Choose $M$ pairwise disjoint open intervals $I_i=(x_i-r_i,x_i+r_i)$, with $r_i>0$, and heights $h_i>0$. At the nominal probes define

$$
\begin{aligned}
f(z)&=\sum_{j=1}^N\frac1{\lambda_j-z},\\
u_i&=h_i\operatorname{Im}f(x_i+ih_i)
=\sum_{j=1}^N\frac{h_i^2}{(\lambda_j-x_i)^2+h_i^2},\\
B_i&=\frac{Mh_i^2}{r_i^2+h_i^2}.
\end{aligned}
$$

Real reports satisfy proved bounds $|\widehat u_i-u_i|\le\epsilon_i$, with $\epsilon_i\ge0$. The certificate requires, for every $i$,

$$
\widehat u_i-\epsilon_i>B_i.
$$

If $I_i$ were empty, all $|\lambda_j-x_i|\ge r_i$, so each summand would be at most $h_i^2/(r_i^2+h_i^2)$ and $u_i\le B_i$. But the report gives $u_i\ge\widehat u_i-\epsilon_i>B_i$, a contradiction. Thus each cell contains an occurrence. Select one occurrence index from each cell; disjointness makes this selection injective, so $M\le N$. The input $N\le M$ forces $N=M$ and makes the selection surjective. A second occurrence in any cell, or one outside all cells, would leave an unselected index. Hence each cell contains exactly one occurrence and none lies outside. Equal values cannot occupy disjoint cells, so the entire source is simple. Soundness assumes neither a simple reference spectrum nor compact support; arbitrary centers may make the test inconclusive.

Strictness is necessary: with centers $-1,1$, open radius-one cells and a double occurrence at zero, both readings equal $B_i=2h^2/(1+h^2)$, yet both cells are empty. The complete occurrence bound is also essential: one occurrence at each center passes at sufficiently small heights; adding a duplicate increases every positive reading and still passes. An arbitrary positive-mass bound cannot replace unit occurrence counts: splitting one unit atom into two coincident half-weight atoms leaves all readings unchanged.

**Designed heights and a passing guarantee.** If the centers have separation at least $\Delta>0$, choose

$$
r=\Delta/3,\qquad h=\frac{r}{\sqrt{2M-1}},\qquad B_i=\frac12.
$$

The open cells are disjoint; substitution of $h^2=r^2/(2M-1)$ gives the threshold. Thus $\widehat u_i-\epsilon_i>1/2$ is sound for every complete unit source with at most $M$ occurrences. To show that it can pass, separately assume one occurrence at each center. Its own contribution is one and all others are nonnegative, so $u_i\ge1$. Every report with error at most $\epsilon<1/4$ satisfies $\widehat u_i-\epsilon\ge1-2\epsilon>1/2$. Raw imaginary-part error $\eta$ gives $\epsilon=h\eta$, so $\eta<1/(4h)$ suffices.

If an occurrence lies within $ah$ of each center, where $0\le a<1$, its contribution is at least $1/(1+a^2)$. The same argument gives the sufficient condition

$$
\epsilon<\frac12\left(\frac1{1+a^2}-\frac12\right).
$$

For $a=1/2$ this is $\epsilon<3/20$. This conditional performance guarantee concerns supplied centers; it does not discover them. Since $ah<r$, the same occurrence cannot serve two cells. Each probe acquires one real scalar; no optimal query count or spectral reconstruction is asserted.

**Matching-scale separation for actual simple and repeated sources.** Fix a complete simple source $p=(x_1,\ldots,x_M)$ exactly at the centers, with minimum gap $\Delta$, and write $U(p)$ for its $M$ normalized readings. Any repeated complete $M$-occurrence source $q$ has at most $M-1$ distinct values, leaving some cell empty. There $U_i(q)\le1/2$, whereas $U_i(p)\ge1$. Conversely, choose a closest adjacent pair in $p$ and move both occurrences to their midpoint, leaving all others fixed. No other value lies between the pair, so the result has exactly one double value and preserves the total count and any compact interval containing the original spectrum. Each normalized peak lies in $[0,1]$; at every probe only two peaks change, and their old and new sums both lie in $[0,2]$. Thus, writing $D(p)$ for the infimum of distances to all repeated complete $M$-occurrence reading vectors,

$$
\frac12\le D(p)=\inf_{q\ \mathrm{repeated}}\|U(p)-U(q)\|_\infty\le2.
$$

The corresponding raw imaginary-reading distance lies between $1/(2h)$ and $2/h$. Two real vectors admit a common report of error radius $\epsilon$ exactly when their distance is at most $2\epsilon$: necessity is the triangle inequality, and sufficiency uses the componentwise midpoint. The certificate therefore permits $\epsilon<1/4$, while the constructed same-count simple/repeated sources share a report at radius at most one. This matches the precision scale without claiming optimal general constants.

**The exact two-occurrence distance.** Take $p=(-\Delta/2,\Delta/2)$, probe at both centers at height $h$, and put $t=\Delta^2/h^2>2$. Both simple-source readings equal $A=(t+2)/(t+1)$. Every repeated two-occurrence source is $q=(v,v)$. Its distance to at least one center is at least $\Delta/2$, so that reading is at most $C=8/(t+4)$. Since $A-C>0$, the maximum coordinate discrepancy is at least $A-C$. At $v=0$ both coordinates equal $C$, attaining the bound. Consequently

$$
\begin{aligned}
D_2(t)&=\inf_{v\in\mathbb R}\|U(p)-U((v,v))\|_\infty
=\frac{t(t-2)}{(t+1)(t+4)},\qquad t>2,\\
D_2(27)&=\frac{675}{868}.
\end{aligned}
$$

The designed height for $M=2$ gives $t=27$. A midpoint report has exact ambiguity radius $675/1736$; every smaller radius excludes any repeated two-occurrence source sharing a report with this reference. This is report-class separation relative to that reference, distinct from the conservative certificate's $1/4$ passing guarantee. No formula for $t\le2$ is asserted here.

**Include position errors in the nominal reading.** Let the nominal probe be $z=x+ih$, the actual probe satisfy $|z'-z|\le d<h$, and the acquired imaginary reading at $z'$ have raw additive error at most $\eta$. Normalize the report by the nominal height $h$. For each real occurrence, $|\lambda-z|\ge h$ and $|\lambda-z'|\ge h-d$, so

$$
\begin{aligned}
\left|\frac1{\lambda-z'}-\frac1{\lambda-z}\right|
&\le\frac{d}{h(h-d)},\\
|\widehat u-u|&\le h\eta+\frac{Md}{h-d}.
\end{aligned}
$$

The first line follows by subtracting reciprocals. Sum, multiply by $h$ and add the measurement error to obtain the second. Choosing its right-hand side as $\epsilon$ covers both real and imaginary probe displacements. Making the position term smaller than a given $b>0$ is equivalent for this bound to $d<bh/(M+b)$. Actual-height normalization needs an additional height-change term; proved nominally normalized errors from exterior-zero or background subtraction must also be added.

For fixed $M$, scaling source and probe coordinates by $s>0$ multiplies $h$ by $s$, divides the raw resolvent by $s$, and leaves $u$ unchanged. The constant scale here is therefore an error normalized to a unit occurrence's peak, with raw imaginary scale $1/h$. It is not an $M$-uniform relative-error bound for the whole transform, since $u$ can reach $M$. There is no contradiction with the fixed-height $\Delta^M$ obstruction: now $h$ shrinks with the gap, center knowledge must reach accuracy $ah$, and the uniform position budget can demand registration of order $h/M$.

Actual-zero applications still require independently certified complete finite-window occurrence bounds, residues equal to unit zero multiplicities, the real-ordinate coordinate and every chain-rule factor, scalar acquisition at the required small shifts, and errors from every exterior zero, centering term and analytic background at each probe. The infinite centered $s$-coordinate $\Xi$ resolvent is not this finite uncentered ordinate transform. RH and Dirichlet GRH supply neither these acquisition data nor zero simplicity; general Hecke/Dedekind/Artin GRH remains a separate frontier. This finite certificate gives no new independent RH proof or arithmetic simplicity theorem.

### A Predetermined Grid Certificate Without Counts or Source Centers {#sec-om-appc-count-free-grid}

The empty-cell test needs a complete occurrence-count upper bound. Asking instead whether any peak is too high gives another use of positivity: a repeated value must leave a reading above the single-peak scale nearby. **All arguments below are manual derivations, not checked in Lean.** Retain the finite real unit-occurrence source and $f$ above, but do not supply its total count $N$ to the observer. Given a tested closed interval $[A,B]$, width $W=B-A>0$ and design scale $\Delta>0$, choose in advance

$$
\begin{aligned}
h&=\Delta/8,&n&=\lceil W/h\rceil,&x_i&=A+iW/n\quad(0\le i\le n),\\
U_h(x)&=h\operatorname{Im}f(x+ih)
=\sum_{j=1}^N\frac{h^2}{(\lambda_j-x)^2+h^2},&k&=n+1\le8W/\Delta+2.
\end{aligned}
$$

The grid depends only on the interval and design scale; $n\ge1$ and its mesh $W/n\le h$. Including both endpoints puts every interval value within $h/2$ of a center. Let real reports have proved errors $|\widehat U_i-U_h(x_i)|\le\epsilon_i$, with $\epsilon_i\ge0$. Require **every** center to pass the strict upper-peak test

$$
\widehat U_i+\epsilon_i<\frac85\qquad(0\le i\le n).
$$

If some $t$ in the interval occurs at least twice, those two terms sum to at least $2/(1+1/4)=8/5$ at a nearest center; all other terms are nonnegative. Hence that center has $U_h(x_i)\ge8/5$, contradicting the upper error bound. Every occurrence value in the interval is therefore simple; whole-source simplicity follows only with whole-source support in that interval. Soundness needs no count upper bound and allows arbitrary positive occurrences outside the interval.

Strictness is necessary: when adjacent grid points have spacing exactly $h$, a double occurrence at their midpoint gives exactly $8/5$ at those nearest points and less at all others. Unrestricted positive occurrence weights cannot replace this unit-occurrence contract either: splitting a unit atom into two coincident half-weight atoms preserves every reading. An unbudgeted signed background can even cancel the whole double peak with a coincident weight $-2$ atom. A failed test is inconclusive; two close but distinct values can also make a high peak. The certificate neither reconstructs the source, estimates an unknown minimum gap nor certifies that the chosen $\Delta$ is a true gap.

**Why separated sources pass uniformly.** Separately assume the complete source is pairwise $\Delta$-separated. For any real $x$, order the distances as $d_1\le\cdots\le d_N$. The first $r$ values lie in an interval of length $2d_r$ and their consecutive gaps are at least $\Delta$, so $d_r\ge(r-1)\Delta/2$. The nearest term is at most one. Bound the others using this inequality and a finite telescoping sum: for an integer $L\ge1$,

$$
\begin{aligned}
\sum_{r=1}^L\frac1{r^2}
&\le1+\sum_{r=2}^L\frac1{r(r-1)}=2-\frac1L\le2,\\
U_h(x)&\le1+\frac{4h^2}{\Delta^2}\sum_{r=1}^{N-1}\frac1{r^2}
\le1+\frac{8h^2}{\Delta^2}=\frac98.
\end{aligned}
$$

For $N=0$ the reading is zero; for $N=1$ only the nearest-term bound is needed, without applying the telescoping formula to an empty sum. Every report with errors at most $\epsilon<19/80$ therefore passes, since $\widehat U_i+\epsilon_i\le9/8+2\epsilon<8/5$. The factor two allows the report to overestimate once and the test to add the error once more. Soundness has no gap hypothesis; uniform passing needs the complete-source separation promise. Error is absolute in unit-peak normalization, and these constants are not claimed optimal.

**Arbitrary fixed heights cannot remove the query order.** Fix normalized error $\epsilon=1/10$ and consider any predetermined $k$ real centers $c_i$ with positive heights $h_i$. They may depend on the interval and $\Delta$, but not on the unknown source. For each candidate $p$, the reading is $U_i(p)=h_i\operatorname{Im}f_p(c_i+ih_i)$, where $f_p$ is its complete unit-occurrence transform. If $W>\Delta$ and

$$
6k\Delta<W-\Delta,
$$

there are a simple source $p_t=(t-\Delta/2,t+\Delta/2)$ and a double source $q_t=(t,t)$ inside the interval sharing a report of error at most $1/10$ at every probe. Both sources have exactly two unit occurrences, and the simple source has gap exactly $\Delta$.

To prove this, the allowed midpoint interval $J=[A+\Delta/2,B-\Delta/2]$ has length $W-\Delta$. The union of the $k$ closed intervals $[c_i-3\Delta,c_i+3\Delta]$ has length at most $6k\Delta$; sorting, merging intersecting intervals and summing their lengths proves this finite bound directly. Thus choose $t\in J$ outside their union, with every $|t-c_i|>3\Delta$. Put $a=\Delta/2$, $d=t-c_i$ and $K_h(s)=h^2/(s^2+h^2)$. Direct differentiation and $(s^2+h^2)^2\ge4s^2h^2$ give

$$
\begin{aligned}
K_h''(s)&=\frac{2h^2(3s^2-h^2)}{(s^2+h^2)^3},\\
|K_h''(s)|&\le\frac{6h^2}{(s^2+h^2)^2}\le\frac3{2s^2}\quad(s\ne0),\\
K_h(d+a)+K_h(d-a)-2K_h(d)
&=\int_{-a}^a(a-|v|)K_h''(d+v)\,dv.
\end{aligned}
$$

The last identity follows by applying the fundamental theorem of calculus twice. Since $|d|>3\Delta\ge2a$, throughout the integral $|d+v|\ge|d|/2$, so the second derivative is at most $6/d^2$ in modulus. The triangular weight has integral $a^2$. Uniformly over every $h_i>0$,

$$
|U_i(p_t)-U_i(q_t)|\le\frac{6a^2}{d^2}
=\frac{3\Delta^2}{2d^2}<\frac16<\frac15.
$$

The componentwise midpoint report has error less than $1/12<1/10$ from each vector. Any nonadaptive scalar bank distinguishing all complete $\Delta$-separated simple sources from sources with an in-window repetition at this error must therefore have $k\ge(W-\Delta)/(6\Delta)$. Together with the grid upper bound, this gives query order $\Theta(W/\Delta)$ as $W/\Delta\to\infty$. It optimizes no constant and bounds no adaptive procedure, full complex reading, derivative, integral or query encoding many readings into one. It supplies no uniform passing guarantee for simple sources with arbitrarily small gaps.

**Probe registration can also avoid the count.** Let nominal probes be $z_i=x_i+ih$, actual probes satisfy $|z_i'-z_i|\le d_i<h$, and put $\tau_i=d_i/h$. Keep the nominal $h$ in the actual scalar normalization. Let the report's complete additive error relative to that actual scalar be $\epsilon_i$; raw imaginary measurement error $\eta_i$ contributes $h\eta_i$. Define

$$
\begin{aligned}
L(\tau)&=\frac{1-\tau}{(1+\tau)^2},&R(\tau)&=\frac{1+\tau}{(1-\tau)^2},\\
L(\tau_i)U_h(x_i)&\le U_i'=h\operatorname{Im}f(z_i')\le R(\tau_i)U_h(x_i).
\end{aligned}
$$

For each real atom, $|\lambda-z_i|\ge h$. The triangle inequality puts both the distance ratio $|\lambda-z_i'|/|\lambda-z_i|$ and the height ratio $\operatorname{Im}z_i'/h$ in $[1-\tau_i,1+\tau_i]$. Its actual-to-nominal positive term ratio is exactly $(\operatorname{Im}z_i'/h)|\lambda-z_i|^2/|\lambda-z_i'|^2$, hence lies in $[L,R]$. Summing atomwise proves the displayed bounds without dividing by a possibly zero total reading; the empty source is included.

The sound certificate now requires $\widehat U_i+\epsilon_i<L(\tau_i)8/5$ for every $i$. For a complete separated source, a sufficient uniform passing condition is

$$
R(\tau_i)\frac98+2\epsilon_i<L(\tau_i)\frac85.
$$

For example, $\tau_i\le1/100$ and $\epsilon_i\le1/10$ suffice: $L$ decreases and $R$ increases on $[0,1)$, and rational comparison at the endpoint gives the strict inequality. This is a sufficient position budget of order $h=\Delta/8$, independent of $N$, without an optimality claim for registration.

Additional nonnegative exterior terms at the actual probes only raise peaks and preserve soundness. Uniform passing still needs a proved upper bound $T_i$ for those terms, added to the left side of the last inequality. Include every signed analytic background or subtraction error in $\epsilon_i$, since it could otherwise erase a repeated peak. Actual-zero applications still lack identification of the positive unit-multiplicity ordinate transform, every coordinate factor, small-height acquisition, grid registration and complete exterior/analytic errors. The finite argument supplies none of these data and proves neither arithmetic simplicity nor independent RH. First consider choosing the next query from the reports, before returning to bad banks with fixed counts and exact complex readings.

### Adaptive Bisection: Refine Only Windows That Have Not Passed {#sec-om-appc-adaptive-scalar-certificate}

A predetermined grid pays for fine resolution even where there is no peak. The upper-peak certificate instead allows a broad first query, bisecting only windows that have not passed. The following is a complete **manual derivation**. For rational data its soundness and the two outcomes at a given depth are also verified in Lean, as linked where they are stated; termination without a depth limit, the depth bound and the query counts remain manual derivations. The source remains a complete finite real occurrence list $\lambda_1,\ldots,\lambda_N$, each of weight one, permitting repetitions and $N=0$; $N$ is not an algorithm input. Test the closed interval $I=[A,B]$, of width $W=B-A>0$. Each query returns a real report $\widehat U$ and a proved error $e$ satisfying

$$
|\widehat U-U_h(c)|\le e,\qquad 0\le e\le\frac1{10}.
$$

Reports and errors may depend adversarially on the entire earlier transcript. Errors are absolute in nominal unit-peak normalization. Start with the single window $I$ and process unresolved closed windows $J=[a,b]$ breadth first. Set length $\ell=b-a$, center $c=(a+b)/2$ and height $h=\ell$. Accept the window exactly when

$$
\widehat U+e<\frac85
$$

Otherwise replace it by its two closed halves. Once all windows have been accepted, return SIMPLE ON $I$. With a finite depth budget the procedure always ends: [either every position in $I$ lies in some accepted window, or some window of the deepest level was not accepted](lean:D5/S3/Analysis/PeakWindowBisection.halving_ends_with_cover_or_refusal), and in the second case it returns INCONCLUSIVE. Rational endpoints, reports and error bounds make windows, probes and strict comparisons rational operations; actual transform readings are still supplied by the acquisition contract.

**Soundness and endpoints.** Each occurrence in $J$ satisfies $|\lambda-c|\le\ell/2$, contributing at least $4/5$ to $U_\ell(c)$. Two occurrences, equal or distinct, force $U_\ell(c)\ge8/5$. [Every accepted window therefore contains at most one occurrence](lean:D5/S3/Analysis/PeakWindowBisection.at_most_one_occurrence), counting multiplicity in the complete list. [A finite accepted cover excludes every repeated value in $I$](lean:D5/S3/Analysis/PeakWindowBisection.successful_run_excludes_repetition); whole-source simplicity additionally needs whole-source support in $I$. The closed halves overlap at their midpoint without compromising coverage or the conclusion: one occurrence can belong to both, but a repeated endpoint cannot belong to any accepted window.

Strict inequality also protects the stronger at-most-one-occurrence invariant: exactly one occurrence at each endpoint gives true reading $8/5$ and cannot be accepted. Failure is no repetition witness, since two distinct close values can fail too. Positive unit occurrences, complete readings and proved errors remain indispensable.

**Qualitative termination without a known gap.** The procedure with unbounded depth terminates if and only if every value in the closed interval $I$ is simple in the complete finite source. Necessity follows from soundness. For sufficiency, the empty source gives $\widehat U+e\le2e\le1/5$, so the root passes. Otherwise the repeated support values form a finite set $E$, disjoint from compact $I$ under local simplicity. Choose $r>0$ smaller than the distance from $E$ to $I$ and half the minimum distance between distinct support values; omit the corresponding constraints for an empty set or fewer than two distinct values. At most one occurrence is within distance $r$ of any $c\in I$: two distinct values violate separation, while equal occurrences violate the distance from $E$. Every other term is at most $\ell^2/r^2$, giving uniformly

$$
U_\ell(c)\le1+\frac{N\ell^2}{r^2}.
$$

Dyadic lengths tend to zero, making this bound at most $9/8$ at some finite depth. Every subsequent allowed report satisfies $\widehat U+e\le9/8+1/5=53/40<8/5$, so all windows accept after finitely many queries. Repeated values outside $I$ are allowed. Conversely, an in-window repeated value always belongs to an unaccepted child, preventing termination. This is a **semidecision**: it supplies finite positive certificates; nontermination is no finite negative answer. Nor has the transcript supplied an effective termination depth.

**Separated-source depth and charging queries by level.** Separately assume the complete source is pairwise $\Delta$-separated, $\Delta>0$. The preceding distance ordering and finite telescoping sum give $U_h(c)\le1+8h^2/\Delta^2$ at any height. Define

$$
D=\min\{d\in\mathbb N:W2^{-d}\le\Delta/8\}.
$$

Every reached window at depth $D$ passes; $D=0$ is allowed. The unbounded algorithm does not read $\Delta$. The key is that query count need not equal the full depth-$D$ grid size. Nominal centers at depth $d$ have spacing $\ell=W2^{-d}$. Fix one occurrence $\lambda$ and order its distances to that level's queried center set $\mathcal C_d$ as $s_1\le\cdots\le s_K$. The first $k$ centers span at least $(k-1)\ell$ and at most $2s_k$, so $s_k\ge(k-1)\ell/2$. The nearest peak is at most one; the same finite reciprocal-square sum bounds the rest, giving, for $K\ge1$,

$$
\sum_{c\in\mathcal C_d}
\frac{\ell^2}{(\lambda-c)^2+\ell^2}\le1+4\sum_{k=1}^{K-1}\frac1{k^2}\le9.
$$

The empty center set gives zero. Sum over all $N$ occurrences and interchange the two finite sums: the level's total true reading is at most $9N$. This step **needs no source separation**; repeated and exterior occurrences are charged with their full counts. A failed window has $\widehat U+e\ge8/5$, whereas $\widehat U+e\le U+2e\le U+1/5$, so its true reading is at least $7/5$. The failure count $F_d$ and query count $Q$ consequently satisfy

$$
F_d\le\min(2^d,45N/7),\qquad
Q\le1+2\sum_{d=0}^{D-1}\min(2^d,45N/7).
$$

Every queried node is exactly the root or one of two children of a failed node below depth $D$; this proves the second bound, including queries at depth-$D$ leaves. For $D=0$ the empty sum gives $Q=1$; for $N=0$ the root accepts, also giving one. For $N\ge1$, put $C_N=45N/7$ and $d_0=\lceil\log_2 C_N\rceil$. The geometric sum below $d_0$ is less than $2C_N$, and each subsequent level costs at most $C_N$. Thus

$$
\begin{aligned}
Q&\le1+2C_N\bigl(2+\max(0,D-d_0)\bigr),\\
Q&=O\!\left(N\left[1+\log_+\!\frac{W}{N\Delta}\right]\right),
\qquad \log_+t=\max(0,\log_2t).
\end{aligned}
$$

To check positive parts and boundaries, $W/\Delta<1/8$ gives $D=0$. Otherwise $D\le1+\log_2(8W/\Delta)$ and $d_0\ge\log_2 C_N$, so $D-d_0\le1+\log_2((56/45)W/(N\Delta))$; its positive part is at most $2+\log_+(W/(N\Delta))$. Constants are absolute, and $N$ is only an analysis parameter.

**A finite version fairly comparable with the nonadaptive lower bound.** Supply a design $\Delta$ solely to set the depth budget $D$, perform no further subdivision there, and return SIMPLE or INCONCLUSIVE. The level charge never required separation, so this finite query bound holds for every complete finite source, including repetitions. Only under the explicit promise “the complete source is globally $\Delta$-separated, or a repeated value lies in $I$” may INCONCLUSIVE be interpreted as the repeated branch: separated sources pass everywhere, whereas a repeated value leaves an unresolved leaf. Outside the promise it remains inconclusive.

In particular, restrict both classes to complete two-occurrence sources inside $I$, with $W>\Delta$. This finite promise decision uses $O(1+\log(W/\Delta))$ queries for every allowed report. The preceding section proved that, at the same normalized error $1/10$, every nonadaptive scalar bank needs at least $(W-\Delta)/(6\Delta)$ queries. This gives a logarithmic-versus-linear adaptive advantage, without an optimal adaptive lower bound. A query is one scalar; query count does not include height/position certification, bit complexity, runtime, actual $\Xi$ evaluation or full complex acquisition cost.

**Position errors and positive tails.** Retain nominal normalization $h=\ell$ and allow actual probe displacement at most $\tau h$, $0\le\tau\le1/100$. Error $e$ now refers to the actual scalar. Reuse the preceding atomwise proof of $L(\tau)U\le U'\le R(\tau)U$ and accept when $\widehat U+e<L(\tau)8/5$. Two in-window occurrences still prevent acceptance. The function $L$ decreases and $R$ increases; the two exact endpoint margins are

$$
\begin{aligned}
L(1/100)\frac85-R(1/100)\frac98-\frac15
&=\frac{21492197}{111088890}>0,\\
\frac{L(1/100)8/5-1/5}{R(1/100)}-\frac{13}{10}
&=\frac{6563549}{515150500}>0.
\end{aligned}
$$

Separated sources therefore still pass at depth $D$, and a failed node has nominal reading at least $13/10$. Replace $45N/7$ by $90N/13$ in the level bound. Qualitative termination survives too, since $U\le1+N\ell^2/r^2$ eventually enters the same strict passing margin. Position certification at each shrinking height remains an acquisition obligation.

Unknown additional nonnegative exterior terms preserve soundness but can keep windows failing, so neither termination nor query charging transfers automatically. Here $N$ includes every exterior occurrence in the complete finite list; further tails need separate pointwise and per-level budgets before passing and complexity guarantees transfer. Signed background or subtraction errors belong in the complete additive error. Next use a finite local count and positive tail bound for infinite sources, before returning to exact-complex-reading bad banks with another input contract.

### Infinite Occurrence Spectra: Summability and the Query Price of Tails {#sec-om-appc-infinite-adaptive-certificate}

An infinite total count cannot enter the $9N$ level bound, but the readings can still be finite. What matters is the number of local occurrences and the exterior contribution at the current height. The following is a complete **manual derivation, not checked in Lean**; it supplies neither arithmetic-zero acquisition nor simplicity. Let $J$ be a countable occurrence index set, possibly finite or empty, with $\lambda_j\in\mathbb R$. Each occurrence has unit weight; equal values retain their separate indices. Begin with nonnegative extended sums:

$$
S=\sum_{j\in J}\frac1{1+\lambda_j^2},\qquad
U_h(c)=\sum_{j\in J}\frac{h^2}{(\lambda_j-c)^2+h^2},\quad h>0.
$$

**The exact reading-finiteness condition.** The condition $S<\infty$ is equivalent to finiteness of one positive-height reading, and to finiteness of all such readings. Fix $c,h$ and put $L=\max(2,2c^2+h^2)$ and $K=\max(2,(1+2c^2)/h^2)$. The inequalities $(\lambda-c)^2\le2\lambda^2+2c^2$ and $\lambda^2\le2(\lambda-c)^2+2c^2$ give

$$
\frac{h^2/L}{1+\lambda^2}
\le\frac{h^2}{(\lambda-c)^2+h^2}
\le\frac{h^2K}{1+\lambda^2}.
$$

Both comparison constants are strictly positive; comparing finite partial sums proves the equivalence. A default real-valued sum for an unsummable series cannot represent a reading. Henceforth assume $S<\infty$. It also implies finitely many occurrence indices in every bounded interval, including all multiplicities: each term in $[-M,M]$ contributes at least $(1+M^2)^{-1}$ to $S$. Conversely, local finiteness is insufficient: the all-simple spectrum $\lambda_n=\sqrt n$ has $S=\sum_{n\ge1}(n+1)^{-1}=\infty$, so every positive-height reading is infinite. Dyadic harmonic blocks directly verify this divergence.

The complete complex transform must retain compensation:

$$
F(z)=\sum_j\left(\frac1{\lambda_j-z}-\frac{\lambda_j}{1+\lambda_j^2}\right),\qquad
h\operatorname{Im}F(c+ih)=U_h(c).
$$

To justify this as more than formally taking the imaginary part of a divergent resolvent, write the summand as $(1+\lambda_jz)/((\lambda_j-z)(1+\lambda_j^2))$. On a compact set off the real axis with $|z|\le M$, its modulus is at most $2(1+M)/(1+\lambda_j^2)$ when $|\lambda_j|\ge\max(1,2M)$. There are only finitely many remaining terms, whose denominators stay uniformly away from zero on that compact set. Thus the series converges absolutely and locally uniformly, independently of enumeration, and its sum is holomorphic. The subtraction is real, so termwise imaginary parts give the identity. The uncompensated series need not converge: for $\lambda_n=n$, its real terms at $z=i$ are $n/(n^2+1)\ge1/(2n)$, although the positive reading is finite.

**A padded window and the complete exterior budget.** Fix a closed interval $I=[A,B]$, of width $W=B-A>0$, and $R>0$. Put $K_R=[A-R,B+R]$ and let $N_R$ be its finite occurrence count. The exterior coefficient satisfies

$$
\begin{aligned}
C_R&=\sum_{\lambda_j\notin K_R}\operatorname{dist}(\lambda_j,I)^{-2}<\infty,\\
0&\le U_h(c)-U_{h,\mathrm{local}}(c)\le h^2C_R\quad(c\in I).
\end{aligned}
$$

Indeed, put $M=\max(|A|,|B|)$. An exterior distance $d>R$ obeys $|\lambda_j|\le d+M$, hence $(1+\lambda_j^2)/d^2\le2+(1+2M^2)/R^2$. This constant times the exterior part of $S$ bounds $C_R$. The termwise inequality $|\lambda_j-c|\ge d$ gives the second line. Repeated exterior values retain their full multiplicities; exterior simplicity or separation is unnecessary.

Use the preceding bisection rule with nominal-reading error $|\widehat U-U_h(c)|\le e\le1/10$, $e\ge0$, accepting when $\widehat U+e<8/5$. Each in-window occurrence still contributes at least $4/5$, so local soundness and the closed-endpoint conclusions persist. The unbounded-depth procedure **halts exactly when every value in the closed interval $I$ is simple**, without requiring simplicity of the entire infinite source. Soundness proves necessity. For sufficiency, use only the finite occurrence list in $K_R$: its repeated values stay away from $I$, and distinct support values have positive minimum separation. Choose $r>0$ less than the distance of repeated values from $I$ and half the distinct-value separation, omitting vacuous restrictions. Every $c\in I$ then has at most one local occurrence within distance $r$, so

$$
U_h(c)\le1+h^2(N_R/r^2+C_R).
$$

At sufficiently deep levels the added term is at most $1/8$, and every allowed report satisfies $\widehat U+e\le53/40<8/5$. All windows therefore accept after finitely many levels. The empty local list is included. Conversely, an in-window repeated value belongs to a failed child at every depth, including shared endpoints, preventing termination. This remains a semidecision: nontermination is no finite negative answer, and existence of $r,C_R$ does not compute them from reports.

**An executable depth needs an effective tail bound.** Separately supply $\Delta>0$, a promise that the occurrences in $K_R$ are pairwise $\Delta$-separated, and a finite real certified upper bound $T\ge C_R$. The preceding finite distance-ordering proof gives $U_{h,\mathrm{local}}\le1+8h^2/\Delta^2$. Take the least nonnegative integer $D$ with

$$
h_D=W2^{-D}\le\Delta/8,\qquad h_D^2T\le1/8.
$$

Every reached depth-$D$ window then satisfies $U\le5/4$ and $\widehat U+e\le29/20<8/5$. Both $D=0$ and $T=0$ are allowed. Computing the depth by rational comparisons requires rational $A<B$, a positive rational design value $\Delta$ and a rational certified bound $T$, or other effective bounds, or an integer $D$ already proved to satisfy the inequalities. Arbitrary real parameters do not constitute executable data. The finite-budget version may identify an unresolved leaf with repetition only under the explicit promise "the local $K_R$ occurrences are pairwise $\Delta$-separated, or a value in $I$ is repeated." A simple source outside the promise can remain inconclusive.

**Charging levels to a local count and a tail.** At depth $d$ put $h_d=W2^{-d}$. The preceding center-spacing argument bounds one local occurrence's total contribution over queried centers by $9$, without source separation. There are at most $2^d$ centers, so the complete exterior contribution is at most $2^dh_d^2C_R=Wh_dC_R$. Nonnegative sums may be interchanged with the finite center sum; no infinite total count is used. Every failed query has true reading at least $7/5$. Setting $a=45N_R/7$ and $b=(5/7)W^2T$ therefore gives, for any finite depth budget $D$,

$$
\begin{aligned}
F_d&\le\min(2^d,a+b2^{-d}),\\
Q_D&=1+2\sum_{d<D}F_d
\le1+2\sum_{d<D}\min(2^d,a+b2^{-d}).
\end{aligned}
$$

The tree identity counts exactly two children for each failed node below depth $D$. This query bound does not require local separation. More precisely, $\min(x,a+y)\le\min(x,a)+\min(x,y)$ reduces the tail addition to square-root order:

$$
Q_D\le1+2\sum_{d<D}\min(2^d,45N_R/7)
+\min\left(\frac{20}{7}W^2T,\,6\sqrt{5/7}\,W\sqrt T\right).
$$

It suffices to bound $H(b)=\sum_{d\ge0}\min(2^d,b2^{-d})$. Always $H(b)\le2b$, with equality for $0\le b<1$. For $b\ge1$, put $k=\lfloor\log_2\sqrt b\rfloor$ and $t=2^k/\sqrt b\in(1/2,1]$. The two geometric sums give

$$
H(b)=2^{k+1}-1+b2^{-k}
=\sqrt b(2t+1/t)-1\le3\sqrt b-1,
$$

where the last inequality is equivalent to $(2t-1)(t-1)\le0$. For $b<1$, use $2b\le2\sqrt b$, treating $b=0$ separately. Thus $2H(b)\le\min(4b,6\sqrt b)$, proving the query formula. The local part retains the preceding logarithmic-depth bound, with no additional tail logarithm. In particular, when $N_R=0$, qualitative termination already holds; applying the formula at the actual terminal depth bounds the entire unbounded-depth run by $1+\min(4b,6\sqrt b)$, without a depth input. Only scalar queries are counted, excluding acquisition of the tail bound, bit complexity, runtime and actual-function evaluation.

**This strategy does require square-root tail cost.** For each integer $L\ge0$, take $I=[0,1]$ and $R=1$. Put $m=32\cdot4^L$, with one occurrence at each $3+k/m$, $0\le k<m$, and at every integer $5,6,\ldots$. The whole infinite source is simple and weighted-summable, with $N_R=0$, so every local separation promise is vacuous. Yet, for any $c\in I$ and $2^{-L}\le h\le1$, every cloud distance is less than $4$, giving

$$
U_h(c)\ge\frac{mh^2}{16+h^2}
\ge\frac{32}{16+4^{-L}}\ge\frac{32}{17}>\frac85,\qquad
\frac m9\le C_R\le\frac m4+\frac13.
$$

The first bound uses monotonicity of $x/(16+x)$. The second uses cloud distances to $I$ in $[2,3)$ and the integer tail $\sum_{k\ge4}k^{-2}\le\sum_{k\ge4}[k(k-1)]^{-1}=1/3$. Every allowed report fails at every node through depth $L$, already requiring $2^{L+1}-1$ queries, while $C_R$ has order $4^L$. This matches the square-root tail order for this upper-reading bisection strategy; it is no lower bound for arbitrary adaptive algorithms. Without a quantitative tail bound, $W,R,N_R$ and a local design gap alone cannot give a uniform stopping depth, even for globally simple sources.

If the complete reading additionally contains a nonnegative background $\beta h^2$, $\beta\ge0$, replace $C_R,T$ with $C_R+\beta,T+\beta$ in the stopping and query bounds; quantitative use still needs a certified upper bound. Signed backgrounds, truncation and subtraction errors must enter the complete error and cannot erase repeated peaks. The constants above refer to nominal-position readings. Actual position errors must be certified and transferred into that error, or the preceding $L(\tau),R(\tau)$ rule must adjust thresholds and budgets. Its atomwise position comparison extends by nonnegative summation to infinite sources, but supplies no position or error certificate.

The [actual-xi study](appendix-c-actual-xi-acquisition.md#sec-om-appc-actual-xi-acquisition) supplies a complete mathematical scalar supplier from the existing compensated expansion, explicit theta-integral errors and terminating quotient refinement. It needs no tail-bound input for each reading or for qualitative semidecision. Effective finite-depth guarantees still require the quantitative promise above; an implemented evaluator, runtime bounds and physical position certificates remain separate. Proved RH and Dirichlet GRH supply no simplicity conclusion; general Hecke/Dedekind/Artin GRH and the independent RH routes' realization, positivity and global transfer obligations remain separate.

### Bad Banks Still Admit Exact Simple-versus-Repeated Ambiguity {#sec-om-appc-counting-probe-ambiguity}

The guarantee for any $M-1$ distinct probes cannot uniformly be reduced to $M-2$. **Manual derivation:** for every $M\ge3$ and every nonempty real open interval $I$, there are two complete $M$-occurrence spectra supported inside $I$: one is simple, and the other has exactly one double value with all others simple. There are also $M-2$ distinct upper-half-plane probes at which their complete counting resolvents agree exactly. Every occurrence has weight one, and both masses equal $M$. The probes depend on the spectra; this does not prove failure for every prescribed bank, an optimal fixed bank or an adaptive procedure. Counterexamples with arbitrary positive weights do not settle this distinction.

This is consistent with the optimal design above: for $M\ge4$, this bad bank already has at least $\lceil M/2\rceil$ probes. The same probe count can permit a good design and a design that loses simplicity information.

**A polynomial pencil producing identical readings.** Put $k=M-2$, take integers $b_j=j$ and positive rational numbers $c_j$, with $c_1=1$, and define

$$
\begin{aligned}
Q(z)&=\prod_{j=1}^k(z-b_j),&q(z)&=z^2Q(z),\\
h(z)&=-Q(z)+\sum_{j=1}^kc_jz^2\frac{Q(z)}{z-b_j},&
r(z)&=\frac{h(z)}{q(z)}=-\frac1{z^2}+\sum_{j=1}^k\frac{c_j}{z-b_j},\\
\mathcal W(z)&=h'(z)q(z)-h(z)q'(z)=q(z)^2r'(z),&p_t(z)&=q(z)+t h(z).
\end{aligned}
$$

The expression for $h$ is polynomial, of degree $M-1$ and leading coefficient $C=\sum_jc_j>0$. Both $q,p_t$ are monic of degree $M$, while $\mathcal W$ has degree $2M-2$ and leading coefficient $-C$. For a real-rooted monic polynomial $p=\prod_j(z-\lambda_j)$, differentiating the product gives the complete counting reading $F_p=-p'/p$, including repeated roots. Hence

$$
F_{p_t}(z)-F_q(z)=-\frac{t\mathcal W(z)}{p_t(z)q(z)}.
$$

It remains to give $\mathcal W$ exactly $M-2$ distinct upper-half-plane zeros and make all roots of $p_t$ real and simple.

**Exactly two real critical zeros.** Away from the real poles,

$$
r'(x)=\frac2{x^3}-\sum_j\frac{c_j}{(x-b_j)^2}.
$$

For $x<0$ this is strictly negative. On $(0,1)$, we have $r''(x)=-6/x^4+2\sum_jc_j/(x-b_j)^3<0$, and the endpoint limits are positive and negative infinity, respectively, so there is exactly one simple zero $a$. For $x>1$ away from the poles, retaining just $c_1=1$ gives $r'(x)\le2/x^3-1/(x-1)^2<0$: the polynomial $x^3-2(x-1)^2$ equals one at $x=1$, and its derivative $3x^2-4x+4$ is everywhere positive. At each $b_j$, we have $\mathcal W(b_j)=-c_jq'(b_j)^2<0$. At zero, $\mathcal W(z)=2Q(0)^2z+O(z^2)$, so zero is simple. Thus the real zeros of $\mathcal W$ are exactly $0,a$, both simple.

Nonreal repeated roots must still be excluded; a real-root count alone does not make the probes distinct. For $k=1$, direct calculation gives

$$
q=z^2(z-1),\qquad h=z^2-z+1,\qquad
\mathcal W=-z(z^3-2z^2+4z-2).
$$

The cubic factor has discriminant $-76$ and is nonzero at zero, so all critical zeros are simple.

**A finite parameter choice excludes every nonreal repetition.** For $k\ge2$, first use only poles $1,\ldots,k-1$, all with coefficient one, and denote the resulting objects by $q_0,h_0,\mathcal W_0$ and $Q_0=q_0/z^2$. Adding pole $b=k$ with coefficient $c>0$ gives, by direct expansion,

$$
\begin{aligned}
q&=q_0(z)(z-b),&h&=h_0(z)(z-b)+c q_0(z),\\
\mathcal W&=(z-b)^2\mathcal W_0-cq_0^2=z(A-cB),\\
A&=(z-b)^2\mathcal W_0/z,&B&=q_0^2/z=z^3Q_0^2.
\end{aligned}
$$

Both $A,B$ have degree $d=2M-3$ and are coprime over the complex numbers. Indeed, the only zeros of $B$ are zero and the old integer poles; $A(0)=2b^2Q_0(0)^2\ne0$, while at an old pole $j$ we have $A(j)=(j-b)^2\mathcal W_0(j)/j\ne0$. Put $D=A'B-AB'$; the highest terms cancel, so $\deg D\le2d-2=4M-8$, whereas

$$
[z^2]D=-3A(0)Q_0(0)^2=-6b^2Q_0(0)^4\ne0.
$$

If $A-cB$ had a repeated complex root $u$, coprimality would give $B(u)\ne0$, and the two root equations would imply $D(u)=0$ and $c=A(u)/B(u)$. Each root of $D$ excludes at most one parameter, so there are at most $4M-8$ bad values. One can therefore choose a positive integer $c$ from $1,\ldots,4M-7$ for which $A-cB$ is squarefree; it is also nonzero at zero. Thus $\mathcal W$ is squarefree. No squarefreeness of the old $\mathcal W_0$ is needed. This finite choice can be made by computing $\gcd(A-cB,(A-cB)')$ for each candidate; it does not assume that all $c_j=1$ always work. The $c_j$ are coefficients of the auxiliary ratio $h/q$; actual spectral occurrences still have weight one.

The degree, the two simple real zeros and conjugation symmetry now give exactly $M-2$ distinct upper-half-plane zeros of $\mathcal W$. Use these as probes; the other spectrum must still be shown simple.

**Splitting the double value into a completely simple real spectrum.** Consider the disjoint open intervals

$$
(-1/4,0),\quad(0,1/4),\quad
(b_j-1/4,b_j+1/4)\quad(1\le j\le k).
$$

On the set $E$ of their nonzero endpoints, every value of $q$ is nonzero. Choose rational $t>0$ so that $t|h(x)|\le|q(x)|/2$ at every endpoint. For example, take the minimum of $1/100$ and all positive rational numbers $|q(x)|/(2|h(x)|)$ for which $h(x)\ne0$. Then $p_t$ has the same signs as $q$ there, whereas $p_t(0)=-tQ(0)$ has the opposite sign to $q(\pm1/4)$. Each of the first two intervals contains a root; the opposite endpoint signs around each $b_j$ give a root in its interval too. These $M$ disjoint intervals produce $M$ distinct real roots, exhausting the degree and all multiplicities of the monic polynomial. Thus the spectrum of $p_t$ is real and simple, while $q$ has exactly a double value at zero. Also $p_t(b_j)=tc_jq'(b_j)\ne0$, so they have no common roots. Every probe is nonreal, neither denominator vanishes there, and the earlier identity proves exact equality of the complete counting readings.

Both spectra lie inside $(-1/4,k+1/4)$, their coefficients are rational, and their roots are real algebraic numbers. A common rational affine change with $A>0,B$, taking $\lambda\mapsto A\lambda+B$, places both spectra inside any prescribed nonempty open interval $I$; move the probes to $Az+B$ too. The readings acquire the same factor $A^{-1}$, preserving equality. This preserves compact location, without preserving a probe bank fixed in advance.

**An explicit three-occurrence example.** Take $t=1/100$, giving

$$
p_t=z^3-\frac{99}{100}z^2-\frac1{100}z+\frac1{100}.
$$

At $-1/4,0,1/4,3/4,5/4$ its values are respectively $-13/200,1/100,-31/800,-53/400,323/800$, so its three distinct real roots lie in the three intervals above. The repeated spectrum is $\{0,0,1\}$. Take the unique upper-half-plane root $z_*$ of $z^3-2z^2+4z-2$. The complete counting readings agree there, giving the same mass-augmented matrix for both spectra, with

$$
\det G=\frac2{|z_*|^2|1-z_*|^2}>0.
$$

The general construction behaves the same way: $M-2$ probes give a matrix $G$ of size $M-1$; the repeated spectrum has exactly $M-1$ distinct support values, so the rank formula above gives $G\succ0$. The simple spectrum has identical readings and mass, hence the same positive matrix. Complete counting, compact location and strict positivity of an undersized matrix therefore still cannot uniformly exclude repetition. Any subset of the bank retains ambiguity. Additional data can distinguish this pair, however: the first power trace of $p_t$ is $\sum_jb_j-tC$, while that of $q$ is $\sum_jb_j$. No minimum simple gap was fixed, no indistinguishability after adding that trace is claimed, and no actual arithmetic zeros have been constructed.

### Certifying Strict Positivity from Reports and Complete Errors

Keep the same source's $W$ exact. Suppose complex reports satisfy $|\widehat f_i-f_i|\le\varepsilon_i$ with $\varepsilon_i\ge0$. Form the Hermitian matrix $\widehat G$ from the reports, put $y_i=\operatorname{Im}z_i>0$, and define

$$
\begin{aligned}
b_{00}&=0,&b_{0i}=b_{i0}&=\varepsilon_i,\\
b_{ik}&=\frac{\varepsilon_i+\varepsilon_k}{y_i+y_k}\quad(i,k\ge1),&
\rho&=\max_{0\le i\le q}\sum_{k=0}^q b_{ik}.
\end{aligned}
$$

Since $|z_i-\overline{z_k}|\ge y_i+y_k$, subtracting difference quotients gives $|\widehat G_{ik}-G_{ik}|\le b_{ik}$. Set $E=\widehat G-G$. Symmetry $b_{ik}=b_{ki}$ gives, for every complex vector $u$,

$$
|u^*Eu|\le\sum_{i,k}b_{ik}|u_i||u_k|
\le\frac12\sum_{i,k}b_{ik}(|u_i|^2+|u_k|^2)
\le\rho\|u\|^2.
$$

Thus $\widehat G-\rho I\succ0$ implies $G\succ0$. Under the complete counting hypotheses with $W=M$, taking $q=M-1$ distinct probes therefore certifies finite-source simplicity. For general $q$ it certifies only at least $q+1$ distinct support values. For Gaussian rational probes and reports, rational mass and rational error bounds, strictly positive $LDL^*$ pivots provide an exact rational check. No unknown minimum spectral gap is an input to this criterion. If mass is also estimated, its proved error must enter $b_{00}$. Failure is inconclusive and does not prove repetition.

### Exact Uniqueness Supplies No Unconditional Positive Noise Floor

Fix a finite probe bank with $|z_i|\le R$. Compare complete two-occurrence sources $\{T-\delta,T+\delta\}$ and $\{T,T\}$ with the same mass and $\delta>0$. Writing $u=T-z$, direct subtraction gives

$$
F_{\mathrm{simple}}(z)-F_{\mathrm{repeated}}(z)
=\frac{2\delta^2}{u(u^2-\delta^2)}.
$$

If $T>R$ and $\delta\le(T-R)/2$, then $|u|\ge T-R$ and $|u^2-\delta^2|\ge3|u|^2/4$, so

$$
\max_i|F_{\mathrm{simple}}(z_i)-F_{\mathrm{repeated}}(z_i)|
\le\frac{8\delta^2}{3(T-R)^3}.
$$

The midpoint of the reading vectors is compatible with both sources at half the displayed upper radius. Even fixing the simple gap $2\delta$, sending $T\to\infty$ defeats every positive uniform error tolerance without a support-location restriction. With one probe the determinant above becomes

$$
\det G_{\mathrm{simple}}=
\frac{4\delta^2}{|T-\delta-z|^2|T+\delta-z|^2},\qquad
\det G_{\mathrm{repeated}}=0.
$$

This is consistent with exact identification and strict posterior positive certificates. Spectral location and probe geometry are also acquisition information.

**Return to the arithmetic source.** An actual $\Xi$ application of this finite mass-row test first needs the logarithmic derivative in the correct ordinate coordinate, centered and background corrections, a complete finite-window count $M$ including multiplicities, and proved errors for every exterior-zero and background contribution at every probe. RH alone supplies real ordinates, not these readings or simplicity. Infinite support can make every finite Pick matrix strict even when every support value is repeated; infinite total mass cannot serve as the finite mass row above. Alpöge's theta-lift size estimates and the Masullo, Weil, Connes, Burnol or de Branges routes still need their own actual-source realization, positivity and global transfer proofs. This finite acquisition comparison supplies none of those obligations and settles no general Hecke, Dedekind or Artin GRH.
