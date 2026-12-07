# Sparse Cauchy Acquisition and Cubic Simplicity Precision {#sec-om-appc-sparse-cauchy}

The [complete Cauchy matrix in C.2](appendix-c.md#sec-om-appc-sign-certificate) retains more information than an observation graph. This section compares two-anchor intensities with sparse complex triangle readings. All arguments are **manual derivations, not checked in Lean**. Fix $n\ge3$, $\alpha>0$ and a complete labelled real occurrence list $\lambda_0,\ldots,\lambda_{n-1}$, permitting repetitions. On observed edges use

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

Expand the squares to prove this: with $b=\lambda_q-\lambda_p$ and $x=\lambda_i-\lambda_p$, the numerator is $x^2+b^2-(x-b)^2=2bx$, so $t_i=x/b$, including the anchors. This recovers every labelled collision class without square roots. Another real source with the same readings has the same $d,t_i$ and anchor difference $b$ or $-b$, so differs exactly by translation or reflection. Intensities cannot select orientation; with a third distinct value, the cyclic-product formula in C.2 makes the imaginary part of $T_{pqi}$ nonzero, and its additionally known sign selects orientation. No edge-count optimality is claimed.

With at least three distinct values, sources in the same orbit therefore differ exactly by common translation. With at most two distinct values, reflection is also in the orbit: all triangles are real and moduli are unchanged, so the rooted-triangle criterion applies. This includes the all-equal case. The existing frozen declaration [`exists_real_rephasing_iff_triple_products_real`](lean:D5/S3/Quantum/PureState/BargmannRealRephasing.exists_real_rephasing_iff_triple_products_real) characterizes real rephasing for a Hermitian matrix with a nonzero row. Its manual specialization here says that a Cauchy source can be rephased to a real matrix exactly when it has at most two distinct values. The quantitative bounds here and in C.2 are outside that declaration.

This also supplies exact source membership. For a proposed nonzero Hermitian unit-diagonal $Z$, first apply the [centered rank-one distance criterion in C.2](appendix-c.md#sec-om-appc-sign-certificate) to $|Z_{ij}|^2$. If it passes, reconstruct both possible source orientations and compare rooted triangles entry by entry. At least one orientation passes exactly when $Z$ belongs to a real-source orbit. Approximate satisfaction of the equalities supplies no stable noisy reconstruction theorem.

**A connected tree still loses collision information.** In any tree with at least three vertices, choose a path $p-v-q$. Give a distinct source values $0,1,2$ there and different integers avoiding those values elsewhere. Delete edge $vq$ and replace every source value in the component containing $q$ by $2-\lambda_i$. Internal edge lengths are unchanged, as is the sole crossing edge $vq$, but $\nu_p=\nu_q=0$. The observed intensities agree exactly. Complex edge readings cannot repair unknown coherent vertex phases either: for nonzero Hermitian edge fields $Z,W$ of equal moduli, start with root phase one and recursively take $\overline{u_w}=Z_{vw}/(u_vW_{vw})$. Each ratio has modulus one and a tree has no further cycle constraints, so $Z_{vw}=u_vW_{vw}\overline{u_w}$ on every observed edge. For example, $\alpha=1$, $\lambda=(0,1,2)$, $\nu=(0,1,0)$ and $U=\operatorname{diag}(1,1,i)$ give equality on edges $01,12$. Only the observed restrictions are equivalent; the complete Cauchy matrices have different ranks. With calibrated phases, a connected tree recovers signed gaps from complex entries, a different information model.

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

The first source is simple with minimum gap $\delta$; the second repeats $\delta$. All six observed intensities agree exactly. The second triangle is reflected, so its products are conjugates and

$$
\operatorname{Im}T_{034}(\lambda)=-\frac{12\alpha^3\delta^3}{D},\qquad D=(\alpha^2+9\delta^2)(\alpha^2+16\delta^2)(\alpha^2+\delta^2).
$$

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
