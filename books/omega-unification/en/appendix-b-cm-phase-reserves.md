# CM Normalized Phase Reserves and Magnetic Quotients {#sec-ou-appb-cm-phase-reserves}

The [phase-network and support-parity discussion](appendix-b-cm-phase-cycles.md) separates supports that universally preserve positivity. Here the question is quantitative: how much spectral reserve does modulus cost for one source? Single-entry squared-Gram cancellation first gives strict half-chord and squared-sine bounds; a common weighted energy then controls all phases together. All added arguments are complete manual derivations (`ARGUED`), without Lean verification.

The background remains the [76,149-line `grh-compact` proof and the Brox and Rubinstein simplifications](ch03-riemann-zeros-fejer-and-landau.md#sec-ou-3-1-1-rallis-bridge), with frozen classical RH and Dirichlet GRH. These finite-matrix arguments extend neither that scope nor general Dedekind, Hecke or Artin GRH, zero simplicity, or an independent complete human RH proof.

## Sharp phase reserves in every dimension {#sec-ou-appb-cm-phase-edge-reserves}

The factor two for unequal diagonals need not remain optimal after normalization. This complete manual derivation (`ARGUED`, without Lean verification) uses equal magnitudes to cancel a diagonal entry in the squared Gram difference. It gives a half-chord bound in every dimension and, with one residual phase in a fixed gauge, a squared-sine modulus bound. The sharp minimum-edge bound for four-cycles follows.

Let $A=\begin{pmatrix}I_h&B\\B^*&I_k\end{pmatrix}$, $B\in\mathbb C^{h\times k}$, $h,k\ge1$, and $M(A)_{ij}=|A_{ij}|$. All norms remain Euclidean operator norms. Singular value decomposition gives eigenvalues $1\pm\sigma_j(B)$, with extra eigenvalues $1$ when the dimensions differ, so

$$
\begin{aligned}
\lambda_{\min}A&=1-\|B\|,&\lambda_{\min}M(A)&=1-\|\,|B|\,\|,\\
\delta:=\lambda_{\min}A-\lambda_{\min}M(A)&=\|\,|B|\,\|-\|B\|\ge0.
\end{aligned}
$$

The last inequality follows from coordinatewise $|Bx|\le|B||x|$ and requires no $A\succeq0$.

**The squared Gram difference acts on two orthogonal directions.** Let $X,Y\in\mathbb C^{h\times k}$ differ only at $(i,j)$, with $|X_{ij}|=|Y_{ij}|=t$. Put $d=X_{ij}-Y_{ij}$, $q=\|X\|$, $p=\|Y\|$, and define $r,c\ge0$ by $r^2=\sum_{\ell\ne j}|X_{i\ell}|^2,\quad c^2=\sum_{a\ne i}|X_{aj}|^2,\quad \alpha=\min(r,c),\quad\beta=\max(r,c)$.

Take the coordinate unit vector $e=e_j$ and set $w_j=0$, $w_\ell=\overline{X_{i\ell}}$ for $\ell\ne j$. Then $w\perp e$ and $\|w\|=r$. Entrywise expansion gives $H:=X^*X-Y^*Y=dwe^*+\bar d ew^*,\qquad \|H\|=|d|r$.

The $(j,j)$ entry cancels because the magnitudes agree. For every vector $v$, orthogonality gives $\|Hv\|^2=|d|^2(r^2|v_j|^2+|w^*v|^2)\le|d|^2r^2\|v\|^2$, using Cauchy–Schwarz only on the off-$j$ coordinates of $v$. Equality holds at $v=e$, including when $r=0$. From $\|X^*X\|=q^2$ and the reverse triangle inequality, $|q^2-p^2|\le|d|r$. Repeating on the adjoints gives the bound $|d|c$. Both norms dominate the Euclidean lengths of their selected row and column, so $q,p\ge\sqrt{t^2+\beta^2}$. If $d\ne0$, then $t>0$, hence

$$
|q-p|\le\frac{|d|\alpha}{q+p}\le\frac{|d|\alpha}{2\sqrt{t^2+\beta^2}}<\frac{|d|}{2}=t\sin(\vartheta/2),\qquad0<\vartheta\le\pi,
$$

where $\vartheta$ is the principal phase separation. If $d=0$, the norms agree. If $r=0$ or $c=0$, the squared Gram calculation also gives $q=p$, including every one-dimensional side. No nonnegativity of the other entries, positive source or simple top singular value is needed.

**One residual phase saves another sine factor for modulus.** First fix row and column unit phases making $B$ nonnegative real outside $(i,j)$, and write $B_{ij}=te^{i\theta}$, $P=|B|$. Define $r,c,\alpha,\beta$ using the row and column of $B$, and put $q=\|P\|$, $p=\|B\|$. There is a real nonnegative unit vector $v$ with $\|Pv\|=q$: finite-dimensional compactness gives a maximizing vector, and taking coordinatewise absolute values cannot decrease its image norm. Thus

$$
q^2-p^2\le\|Pv\|^2-\|Bv\|^2=2t(1-\cos\theta)v_j\sum_{\ell\ne j}P_{i\ell}v_\ell\le t(1-\cos\theta)r.
$$

The last step uses Cauchy–Schwarz and $2v_j\|v_{\ne j}\|\le1$; the imaginary part cancels because $v$ is real. Repeating on the adjoints gives $c$, and division by the same positive denominator yields

$$
0\le\delta\le\frac{t(1-\cos\theta)\alpha}{q+p}<E:=t\sin^2(\theta/2)=\frac{|B_{ij}-t|^2}{4t}\qquad(E>0).
$$

Define $E=0$ when $t=0$. If $E=0$, then $B=P$ and $\delta=0$. Consequently $A\succeq\mu I$ implies $M(A)\succ(\mu-E)I$ for $E>0$; already $\mu\ge E>0$ guarantees positive definiteness, including threshold equality. A zero budget preserves the reserve. The angle and magnitude belong to this same gauge. When all four cycle edges are nonzero, choose any edge and gauge along the other three edges to obtain $\delta<t$. If an edge is missing, the support is a forest and all phases switch away, giving $\delta=0$. The loss is therefore at most the smallest of the four edge magnitudes, including singular sources.

**Repair several phases in succession.** Fix row and column phases making all entries outside a finite set $F$ nonnegative. Replace entries in $F$ by their magnitudes one at a time, with principal phase separations $\vartheta_{ij}$, assigning angle zero to zero entries. Apply only the generic half-chord bound at each step and sum:

$$
T=\sum_{(i,j)\in F}|B_{ij}|\sin(\vartheta_{ij}/2),\qquad0\le\delta<T,\qquad M(A)\succ(\mu-T)I\quad(A\succeq\mu I,\ T>0).
$$

When $T=0$ the loss is zero. Thus $\mu\ge T>0$ guarantees positive definiteness, whereas $\mu=T=0$ guarantees only PSD. Since $T\le T_0:=\sum_F|B_{ij}|$, the earlier magnitude budget also survives: $\delta<T_0$ when $T_0>0$. If deleting one edge leaves balanced cycle phases, use the single-phase squared-sine bound; every chordless even cycle qualifies because deletion leaves a path. Intermediate targets generally retain other phases, so the squared-sine terms cannot simply replace the terms of $T$. Both budgets are weighted magnitude sums, not tail operator norms. On general masks a magnitude sum can exceed twice the tail norm and does not replace the factor two for arbitrary tails.

**One rational family gives sharpness at two scales.** For integers $m\ge2$, put $d=m^2+1$, $u=(m^2-1)/d$, $v=2m/d$, so $u^2+v^2=1$. Let $B_r=r\begin{pmatrix}u&-v\\v&u\end{pmatrix}$, $0<r<1$, and form $A_r$ from it. Since $B_r^TB_r=r^2I_2$, the source minimum eigenvalue is exactly $\mu_r=1-r$. The modulus minimum is $1-r(u+v)$, attained on $(1,1,-1,-1)$. Delete edge $03$, with $t_r=rv$. Then

$$
\frac{\mu_r-\lambda_{\min}M(A_r)}{t_r}
=\frac{u+v-1}{v}=1-\frac1m.
$$

For any $c<1$, choose an integer $m>1/(1-c)$. This vector makes the quadratic form of $M(A_r)-(\mu_r-ct_r)I$ negative. Thus the factor one is the supremum, with no equality when all four edges are positive. Two radial scales distinguish different phenomena.

Take $r=u$. Then $\mu_r=2/d$, and

$$
\lambda_{\min}M(A_u)=-\frac{2m(m^2-2m-1)}{d^2}<0\qquad(m\ge3).
$$

Every proper induced support is a forest, so it switches to its own modulus and all proper principal modulus blocks remain positive definite. An integer Gram certificate is explicit: set $D=d^2$ and take

$$
C_m=\begin{pmatrix}
D&0&(m^2-1)^2&-2m(m^2-1)\\
0&D&2m(m^2-1)&(m^2-1)^2\\
0&0&2md&0\\0&0&0&2md
\end{pmatrix},\qquad C_m^TC_m=D^2A_u.
$$

Indeed, $C_m/D=\begin{pmatrix}I_2&B_u\\0&vI_2\end{pmatrix}$, which gives the identity by multiplication. The first indefinite modulus in this family, $m=3$, has source gap $1/5$ and modulus gap $-3/25$. Its source is the column Gram matrix of the matrix with integer rows $(25,0,16,-12)$, $(0,25,12,16)$, $(0,0,15,0)$, $(0,0,0,15)$, divided by $625$.

Instead take $r=3/5$. The source gap remains $2/5$, its maximum eigenvalue remains $8/5$, and its condition number remains $4$, while the loss ratio is still $1-1/m$. The modulus stays positive definite because $u+v\le\sqrt2<5/3$. An integer Gram factor has rows $(5d,0,3(m^2-1),-6m)$, $(0,5d,6m,3(m^2-1))$, $(0,0,4d,0)$, $(0,0,0,4d)$. Its Gram matrix is $(5d)^2A_{3/5}$: the corresponding rational factor has lower-right block $(4/5)I_2$. Sharpness therefore does not depend on approaching a singular source. The first scale exhibits indefinite moduli; the second gives optimal loss at a fixed positive source gap. Embedding $B_r$ by zeros in any rectangle with $h,k\ge2$ preserves both norms and the changed-entry magnitude, while adding only unit eigenvalues to the Gram source. Thus the factor one is optimal in every fixed rectangular dimension; this asserts no optimal constant for each individual longer chordless cycle.

**Half-chord sharpness at every fixed nonzero angle.** In the family above with $r=3/5$, replace the negative entry $-rv$ by $-rve^{i\vartheta}$ to obtain $Y$, and write $X=B_r$. Set $s=\sin(\vartheta/2)>0$. Multiplication gives $\|X\|=r$, $\|Y\|=r\sqrt{1+2uvs}$, hence $\frac{\|Y\|-\|X\|}{rv s}=\frac{2u}{\sqrt{1+2uvs}+1}\longrightarrow1\qquad(m\longrightarrow\infty)$.

The source gap is still exactly $2/5$ with condition number $4$. The target is positive definite too, since $\|Y\|\le r\sqrt2<1$. Zero embeddings give sharpness in every fixed rectangle with $h,k\ge2$. Except at $\vartheta=\pi$, however, $Y$ is not $|X|$; this family does not establish angle-wise modulus sharpness.

**Modulus sharpness at every fixed nonzero angle.** For integers $m\ge2$, set $R=m^3$, $X_\theta=\begin{pmatrix}R&e^{i\theta}\\m&R\end{pmatrix}$, $P=|X_\theta|$. Put $s^2=\sin^2(\theta/2)>0$ and $D_\theta=4R^2(m^2+1+2m\cos\theta)+(m^2-1)^2,\qquad q_\theta=\sqrt{\frac{2R^2+m^2+1+\sqrt{D_\theta}}2}$.

The characteristic equation gives $\|X_\theta\|=q_\theta$, $\|P\|=q_0$. Since $D_0-D_\theta=16R^2ms^2$, rationalizing twice gives

$$
\frac{q_0-q_\theta}{s^2}=\frac{8R^2m}{(\sqrt{D_0}+\sqrt{D_\theta})(q_0+q_\theta)}\ge\frac{2R^2m}{(2R(m+1)+m^2-1)(R+m)}\longrightarrow1.
$$

Here $D_\theta\le D_0$, $\sqrt{D_0}\le2R(m+1)+m^2-1$, and $q_\theta\le q_0\le R+m$; the last bound follows by splitting off $RI$ and bounding the off-diagonal matrix by its norm $m$. The strict upper bound is already one, proving the squared-sine coefficient optimal at every nonzero phase. Scaling both matrices by $(3/5)/(R+m)$ gives bipartite Gram matrices with gap at least $2/5$ and condition number at most $4$. Zero embeddings give every fixed $h,k\ge2$. This asserts neither an exact gap $2/5$ nor an explicit integer Gram factor for this second family.

**Which metric does diagonal normalization preserve?** For a bipartite source $H$ with diagonal $d_i>0$, put $D_0=\operatorname{diag}(d_i)$ and $A=D_0^{-1/2}HD_0^{-1/2}$; within each part all off-diagonal entries vanish. Positive diagonal congruence commutes with entrywise modulus. If deleting edge $ij$ leaves balanced cycle phases, first fix a gauge making the remaining entries nonnegative. Set $t=|H_{ij}|/\sqrt{d_id_j}$ and let $\theta$ be that normalized edge's residual phase. Then $H\succeq\mu D_0$ implies

$$
M(H)\succ(\mu-t\sin^2(\theta/2))D_0\qquad(t\sin^2(\theta/2)>0).
$$

A zero budget preserves the reserve. The weaker $M(H)\succeq(\mu-t)D_0$ and the four-cycle minimum-normalized-edge bound also survive. This is a relative bound in the $D_0$ metric. It does not preserve the numerical unnormalized Euclidean gap or tail norm, and is consistent with factor-two sharpness above. The block singular-value argument does not apply to general nonbipartite unit-diagonal sources. These rational families assert no native CM realization, fixed-width range acceptance for arbitrary parameters, eleven-sector result or fourth-power improvement. Controlling several phases together instead requires the magnitudes and singular-vector weights of the same source.

## Joint phase energy in one common gauge {#sec-ou-appb-cm-joint-phase-energy}

Intermediate matrices in successive repairs can retain other phases, so their squared-sine bounds cannot simply be added. Keeping the maximizing singular vectors of the complete modulus instead gives a quadratic energy certificate in one common gauge. This needs additional source weights, and the new bound is nonstrict.

Put $P=|B|$, $\sigma=\|P\|$. Empty dimensions or $P=0$ give zero loss. Otherwise choose nonnegative real unit vectors $u,v$ satisfying

$$
Pv=\sigma u,\qquad P^Tu=\sigma v,\qquad u^TPv=\sigma.
$$

Such vectors always exist without irreducibility: compactness of the unit sphere gives a maximizing right vector, and coordinatewise modulus cannot decrease its image norm, so take $v\ge0$ and set $u=Pv/\sigma$. Since $\|P^T\|=\sigma$ and $v^TP^Tu=\sigma$, equality in Cauchy–Schwarz gives the second equation. Zero coordinates are allowed.

At nonzero entries set $z_{ij}=B_{ij}/P_{ij}$; at zero entries set $z_{ij}=1$. Put $w_{ij}=P_{ij}u_iv_j$. Then $|z_{ij}|=1$ and $\sum_{ij}w_{ij}=\sigma$. For any unit row phases $r_i$ and column phases $c_j$, define

$$
\begin{aligned}
E(r,c)&=\sum_{ij}w_{ij}|\bar r_i z_{ij}c_j-1|^2
       =\sum_{ij}w_{ij}|r_i-z_{ij}c_j|^2,\\
0\le\delta&=\sigma-\|B\|\le E(r,c)/2.
\end{aligned}
$$

**Complete proof and angle bound.** Set $x_i=u_ir_i$, $y_j=v_jc_j$; both are unit vectors. Expanding $|q-1|^2=2-2\Re q$ for $|q|=1$ gives $\Re(x^*By)=\sigma-E(r,c)/2\le|x^*By|\le\|B\|$, proving the upper bound. The lower bound still follows from entrywise modulus domination. A finite product of unit circles is compact, so the continuous function $E$ attains a minimum $E_*$ and the same bound holds with $E_*/2$. An explicit passing gauge suffices in applications; finding this optimizer is unnecessary.

If the principal residual angles in this common gauge are $\psi_{ij}$, then

$$
\delta\le\sum_{ij}w_{ij}(1-\cos\psi_{ij})
\le\tfrac12\sum_{ij}w_{ij}\psi_{ij}^2.
$$

In particular, $|\psi_{ij}|\le\eta\le\pi$ gives $\delta\le\sigma(1-\cos\eta)$. Forest support permits phase propagation along edges with $E=0$, as does one row or column. More generally, $E_*=0$ means precisely balanced phases on the positive-weight support: at a minimizing gauge every summand is nonnegative. Zero weights can omit actual source entries, so this need not imply balance of the complete source.

**Sharpness and an equality threshold that cannot be accepted.** Take $a>0$, $-\pi\le\theta\le\pi$, $t=\theta/4$, and set

$$
B=a\begin{pmatrix}1&1\\1&e^{i\theta}\end{pmatrix},\quad
u=v=(1,1)/\sqrt2,\quad
r=(1,e^{2it}),\quad c=(e^{it},e^{-it}).
$$

The gauged phases are $\begin{pmatrix}e^{it}&e^{-it}\\e^{-it}&e^{it}\end{pmatrix}$ and every edge weight is $a/2$, so $E=4a(1-\cos t)$. Multiplication gives singular values $2a\cos t$ and $2a|\sin t|$; the former is largest for $|t|\le\pi/4$. Thus $\delta=2a(1-\cos t)=E/2$. Together with the proved bound, this shows the gauge also attains $E_*$. Any nonzero principal angle proves the coefficient $1/2$ optimal; cosine expansion gives small-angle loss $a\theta^2/16+O(\theta^4)$. This rank-one-modulus family does not strengthen the earlier arbitrary-completion single-entry constant.

For the bipartite Gram source above the joint certificate gives

$$
A\succeq\mu I\quad\Longrightarrow\quad M(A)\succeq(\mu-E/2)I.
$$

A sufficient condition for positive definiteness is $\mu>E/2$. Equality can indeed be singular: take $a=1/2$, $q=(12+5i)/13$, $e^{i\theta}=q^4=(-239+28560i)/28561$. Here $t=\arg q\in(0,\pi/4)$, so $\|P\|=1$, $\|B\|=12/13$, the source gap is $\mu=1/13=E_*/2$, and $\lambda_{\min}M(A)=0$. This nonstrict bound cannot inherit the accepting equality threshold of the earlier strict single-phase bound.

## When does the magnetic quotient equal the loss? {#sec-ou-appb-cm-magnetic-quotient}

Maximizing singular vectors can have zero coordinates and omit part of the complete source. Choose positive weights on every coordinate and retain their diagonal residual potential to recover it. This standard finite-dimensional transform remains a manual argument (`ARGUED`), without additional Lean verification.

Keep $P=|B|$ and the phases $z_{ij}$, but choose arbitrary real weights $p_i,q_j>0$ and any real $S$. For complex vectors $f,g$, define

$$
\begin{aligned}
W_{ij}&=P_{ij}p_iq_j,\\
d_i&=Sp_i^2-\sum_jW_{ij},\qquad
e_j=Sq_j^2-\sum_iW_{ij},\\
N(f,g)&=\sum_i p_i^2|f_i|^2+\sum_jq_j^2|g_j|^2,\\
F_z(f,g)&=\sum_{ij}W_{ij}|f_i-z_{ij}g_j|^2
 +\sum_i d_i|f_i|^2+\sum_j e_j|g_j|^2,\\
C_B&=\begin{pmatrix}0&B\\B^*&0\end{pmatrix},\qquad
\xi=(p\mathbin{\cdot}f,q\mathbin{\cdot}g),\\
F_z(f,g)&=\xi^*(SI-C_B)\xi,\qquad N(f,g)=\|\xi\|^2.
\end{aligned}
$$

The dot denotes coordinatewise multiplication. Expand $|f-zg|^2=|f|^2+|g|^2-2\Re(\bar fzg)$: adding $d_i$ makes the row coefficient $Sp_i^2$, and the column coefficient follows in the same way. The cross term is exactly $-2\Re\sum_{ij}W_{ij}\bar f_i z_{ij}g_j$. This proves the identity with zero entries, isolated vertices, disconnected support and arbitrary $S$. Residuals may have either sign. Under $Pq\le Sp$ and $P^Tp\le Sq$, they are all nonnegative, so $F_z$ is magnetic edge energy plus nonnegative vertex potential. The identity always permits $p=q=\mathbf1$; taking $S$ at least the maximum absolute row and column sum then gives nonnegative residuals.

**Attain the minimum directly.** Positive weights make $(f,g)\mapsto\xi$ onto the entire coordinate space, with inverse given by division by $p_i,q_j$. For $\xi=(x,y)$,

$$
2\Re(x^*By)\le2\|B\|\|x\|\|y\|
\le\|B\|(\|x\|^2+\|y\|^2),
$$

so $F_z\ge(S-\|B\|)N$. If $B\ne0$, compactness of the unit sphere gives a unit $y$ with $\|By\|=\|B\|$; take $x=By/\|B\|$. Then $x$ is unit too, and both inequalities are equalities. Dividing by the weights produces minimizing $f,g$. If $B=0$, directly $F_z=SN$. Let $F_1$ replace every phase by one, keeping the same $P,p,q,S,d,e$. Thus

$$
\begin{aligned}
\lambda_z&:=\min_{N(f,g)>0}\frac{F_z(f,g)}{N(f,g)}=S-\|B\|,\\
\lambda_1&:=\min_{N(f,g)>0}\frac{F_1(f,g)}{N(f,g)}=S-\|P\|,\\
\delta&=\lambda_z-\lambda_1\ge0.
\end{aligned}
$$

No Perron theorem or spectral decomposition is needed. Changing weights reparametrizes the same full quadratic form; changing $S$ shifts both minima equally and leaves the loss unchanged. With nonnegative residuals the formulas also prove the Schur upper bound $S\ge\|P\|\ge\|B\|$. If exactly one side is empty, there are no edges and $F_z=F_1=SN$, so both minima equal $S$. If both sides are empty, the loss is zero but $N>0$ is an empty set: no attained minimum is asserted.

A single shifted minimum is not the loss either. With $B=P=[1]$, $p=1,q=2,S=2$, one has $W=2,d=0,e=6$ and $F_z=F_1=2|f-g|^2+6|g|^2$. Both quotients attain $1$ at $f=1,g=1/2$, while the loss is zero. For this page's Gram source the full accounting is $\lambda_{\min}A=1-S+\lambda_z$, $\lambda_{\min}M(A)=1-S+\lambda_1$.

Subtraction must stay outside the two minima. Indeed $F_z-F_1=\xi^*C_{P-B}\xi$, hence

$$
\min_{N>0}\frac{F_z-F_1}{N}=-\|P-B\|.
$$

The same operator bound gives the lower bound, attained by a norm-maximizing pair after reversing one side's sign. This value can be negative while the actual loss is nonnegative: the scalar $B=[-1]$, $P=[1]$ has zero loss, but this minimum is $-2$.

**Recovering an omitted component.** If the maximizing singular vectors $u,v$ above are strictly positive, take $p=u,q=v,S=\sigma$. Then $d=e=0$, recovering the pure magnetic quotient $\delta=\min_{N>0}Q/N$, where $Q=\sum_{ij}w_{ij}|f_i-z_{ij}g_j|^2$. With zero coordinates the quadratic identity $Q=\xi^*(\sigma I-C_B)\xi$ still holds, but the substitution is not onto and the minimum formula can fail. Take $P=\operatorname{diag}(2\mathbf1_{2\times2},3)$, $B=\operatorname{diag}(2\begin{pmatrix}1&1\\1&-1\end{pmatrix},3)$ and $u=v=(1,1,0)/\sqrt2$. Then $\sigma=4$, $\|B\|=3$ and the complete loss is $1$; the old quotient sees only the first block, with minimum $4-2\sqrt2>1$, where the strict inequality follows from $9>8$. A simple largest singular value of the modulus cannot recover omitted coordinates.

Instead take full positive weights $p=q=(1,1,1)$ and $S=4$. Both residual vectors are $(0,0,1)$. At $f=g=(0,0,1)$ the edge energy is zero, the potential is $2$ and $N=2$, so $\lambda_z=1$; also $\lambda_1=0$, giving exactly the complete loss $1$. Dropping the potential makes the pure edge quotient zero on the third component and falsely returns $\|B\|=4$. Replacing zero weights by positive ones without adding residuals does not repair the old quotient.

**One balanced maximal component suffices for norm equality.** Regard $P_{ij}>0$ as edges of the bipartite support graph and decompose $P,B$ by connected components. Write $\tau_c=\|P_c\|$, $\nu_c=\|B_c\|$, both zero for an isolated vertex. A direct sum's norm is the maximum block norm, so when the total dimension is nonzero,

$$
\sigma=\max_c\tau_c,\qquad
\delta=\min_c\bigl[(\sigma-\tau_c)+(\tau_c-\nu_c)\bigr].
$$

On a connected component with an edge, the preceding construction gives nonnegative maximizing singular vectors $p,q$ satisfying $P_cq=\tau_cp$, $P_c^Tp=\tau_cq$. A zero coordinate forces all neighbors to vanish; propagation through the connected graph contradicts unit norm, so the vectors are strictly positive. Set $S=\tau_c$, making the residuals zero. If $\nu_c=\tau_c$, an attained minimizing edge energy is zero, so $f_i=z_{ij}g_j$ on every edge. Connectivity makes all vertex amplitudes equal and nonzero. Dividing by that amplitude gives unit phases $r_i,c_j$ with $z_{ij}=r_i\bar c_j$. Conversely $B_c=\operatorname{diag}(r)P_c\operatorname{diag}(\bar c)$ preserves the norm by unitary invariance. Such phases exist exactly when every oriented support-cycle phase product is one: propagate along a spanning tree, then each remaining edge is consistent exactly when its cycle product is one.

Every summand in the component formula is nonnegative. For $P\ne0$, therefore, $\|B\|=\|P\|$ holds exactly when there **exists** a balanced component with $\tau_c=\sigma$; all maximal components need not be balanced. For example, $P=\operatorname{diag}(\mathbf1_{2\times2},2)$, $B=\operatorname{diag}(\begin{pmatrix}1&1\\1&-1\end{pmatrix},2)$ both have norm $2$: the tied maximal scalar component is balanced, but the four-cycle is not. Conversely the preceding norm-$4$ versus norm-$3$ example shows that a balanced subdominant component is insufficient. For $P=0$, norm equality is immediate.

**Phase-only minimization remains an upper bound.** For positive unit maximizing singular vectors set $p=u,q=v,S=\sigma$, then restrict $f=r,g=c$ to unit phases. This forces $N=2$ and only recovers the $E/2$ upper bound; the exact quotient also allows amplitudes to vary.

Even when every weight is strictly positive, phase-only optimization need not be exact. Take $B=\begin{pmatrix}1&1&1\\1&1&-1\end{pmatrix}$, so $P=\mathbf1_{2\times3}$, $\sigma=\sqrt6$, $\|B\|=2$, $u=(1,1)/\sqrt2$, $v=(1,1,1)/\sqrt3$. For fixed relative row phase $\alpha$, optimizing each column phase gives maximum real overlap $(2|1+e^{i\alpha}|+|1-e^{i\alpha}|)/\sqrt6=(4|\cos(\alpha/2)|+2|\sin(\alpha/2)|)/\sqrt6$. Cauchy–Schwarz gives its attained maximum $\sqrt{10/3}<2$, hence $E_*/2=\sqrt6-\sqrt{10/3}>\sqrt6-2=\delta$. This modulus is entrywise positive and its support connected.

**A rational certificate of strict full-source loss.** The minimum formula above uses the actual operator norms. If the available inputs are a rational upper bound and a magnetic determinant, the spectral bracket width must be debited. The following is still a manual argument (`ARGUED`). Let $B$ be $m\times n$, with $m,n\ge1$, $d=m+n$ and $\nu=\|B\|$. The actual modulus $P=|B|$ need not be rational: supply nonnegative real matrices $L,U$ satisfying $L\le P\le U$ entrywise. For Gaussian-rational $B$, rational enclosures can be checked using rational squares alone:

$$
0\le L_{ij},U_{ij},\qquad
L_{ij}^2\le(\Re B_{ij})^2+(\Im B_{ij})^2\le U_{ij}^2.
$$

Supply $S>0$ and positive weights $p,q$ covering every coordinate, with $Uq\le Sp$ and $U^Tp\le Sq$; also supply a nonzero real vector $b$ and a lower bound $Q_0$ for the complete-source determinant:

$$
\begin{aligned}
\Lambda&=\frac{\|Lb\|^2}{\|b\|^2},\qquad
Q_S=\det(SI-C_B),\qquad 0\le Q_0\le Q_S,\\
\eta&=\frac{Q_0}{S^{d-2}}-(S^2-\Lambda),\qquad
\delta\ge\frac{\max(\eta,0)}{2S}.
\end{aligned}
$$

Thus $Q_0>S^{d-2}(S^2-\Lambda)$ proves strict loss; for a requested $h\ge0$, the condition $Q_0\ge S^{d-2}(S^2-\Lambda+2Sh)$ proves $\delta\ge h$. Taking $L=U=P$ recovers the exact-magnitude certificate. For Gaussian-rational $B$ and rational inputs, the determinant of $SI-C_B$ is both Gaussian-rational and real, hence $Q_S\in\mathbb Q$. The comparisons can therefore be computed entirely rationally even when $P$ is irrational.

**Proof and a stronger algebraic bound.** For any real or complex vector $x$, the coordinatewise inequalities $|Lx|\le L|x|\le P|x|$ give $\|Lx\|\le\sigma\|x\|$. Similarly $\|P\|\le\|U\|$, so the weighted Schur bound for $U$ gives $\nu\le\sigma\le S$ and $0\le\Lambda\le\sigma^2$. This allows negative coordinates in $b$, but does not assert the same-vector comparison $\|Lb\|\le\|Pb\|$: for $L=(1,0)$, $P=(1,1)$ and $b=(1,-1)^T$, the two image norms are $1$ and $0$.

If $m\ge n$, elimination at $SI_m$ gives $Q_S=S^{m-n}\det(S^2I_n-B^*B)$; for the other dimensions use $BB^*$. Put $k=\min(m,n)$. The smaller Gram matrix has eigenvalues $\lambda_1=\nu^2\ge\cdots\ge\lambda_k\ge0$, all at most $S^2$. Hence

$$
\begin{aligned}
0\le Q_S&=S^{|m-n|}\prod_{\ell=1}^k(S^2-\lambda_\ell)
 \le(S^2-\nu^2)S^{d-2}\le S^d,\\
\eta&\le\Lambda-\nu^2\le\sigma^2-\nu^2
 =(\sigma-\nu)(\sigma+\nu)\le2S\delta.
\end{aligned}
$$

This proves the bound, including singular boundaries. Retaining square roots gives the stronger bound

$$
\delta\ge\max\left(0,\sqrt\Lambda-
 \sqrt{S^2-Q_0/S^{d-2}}\right).
$$

Both radicands are nonnegative. When the difference is positive, rationalizing it gives a denominator at most $2S$, recovering the rational bound above. The bipartite positive/negative spectral pairing retains the exponent $d-2$.

**Supplying $Q_0$ through rooted trees and unicycles.** This expansion still uses $W,d,e$ from the actual $P$. The inequalities $Uq\le Sp$ and $U^Tp\le Sq$ ensure nonnegative actual residuals, without replacing them by enclosure-matrix residuals. Retain every row and column vertex, and put $w=(p,q)$, $D=\operatorname{diag}(w)$ and $r=(d_i,e_j)$. For a support edge $e=(i,m+j)$ take the column $a_e=\mathbf e_i-\bar z_{ij}\mathbf e_{m+j}$, and collect these columns in $J$. The preceding quadratic identity gives

$$
L_S=J\operatorname{diag}(W)J^*+\operatorname{diag}(r)
 =D(SI-C_B)D.
$$

For a spanning subgraph with edge set $F$ and root set $R$, require each connected component to be a tree with exactly one root, or a rootless unicycle with possible attached trees. An isolated vertex must also be rooted. Along a cycle use $\bar z_{ij}$ from row to column and $z_{ij}$ in reverse, with product $H_C$. Then

$$
\begin{aligned}
T(F,R)&=\prod_{e\in F}W_e\prod_{v\in R}r_v
 \prod_C|1-H_C|^2,\\
Q_S&=\frac{\sum_{(F,R)}T(F,R)}{\prod_i p_i^2\prod_jq_j^2}.
\end{aligned}
$$

To prove the expansion, apply Cauchy–Binet to $[J,I]\operatorname{diag}(W,r)[J,I]^*$: each selection of $d$ columns contributes its weight product times the squared modulus of its minor determinant. A nonzero minor requires equal column and vertex counts in each component. A connected graph has at least one fewer edge than vertices, leaving exactly the two stated types. Leaf expansion reduces a rooted tree's squared determinant modulus to $1$. Removing attached trees from a unicycle leaves two cycle permutation terms; up to a unit factor their difference is $1-H_C$. This proves the full expansion, without an extra cycle-orientation factor. With nonnegative residuals, any one complete spanning term divided by the normalization product supplies $Q_0$. Signed residuals preserve the identity but do not permit dropping terms for a lower bound.

**Rational strict-loss certificates are complete.** For every finite Gaussian-rational $B$, without requiring rational actual magnitudes, $\nu<\sigma$ holds exactly when some such rational inputs pass the strict threshold with $Q_0=Q_S$. To construct certificates, take nonnegative rational enclosures $L_t\le P\le U_t$ converging entrywise to $P$, for example dyadic floors and ceilings of each magnitude, retaining zero entries exactly. Squared comparisons check the enclosures. In finite dimension, Frobenius-norm convergence implies operator-norm convergence, so $\|U_t\|\to\sigma$. Choose rational $S_t$ with $\|U_t\|<S_t<\|U_t\|+1/t$. Replacing $B$ by $U_t$ defines the nonnegative symmetric block matrix $C_{U_t}$, of operator norm $\|U_t\|$, so

$$
w_t=(S_tI-C_{U_t})^{-1}\mathbf1
 =\sum_{j\ge0}S_t^{-j-1}C_{U_t}^j\mathbf1>0.
$$

The inverse of an invertible rational matrix is rational, and the first series term is strictly positive. Splitting into $p_t,q_t$ gives $S_tp_t-U_tq_t=S_tq_t-U_t^Tp_t=\mathbf1$, including disconnected support and isolated vertices. Nonzero rational $b_t$ can approach a real unit maximizing right singular vector of $P$; since $L_t\to P$, this gives $\Lambda_t\to\sigma^2$. Strict loss gives $\sigma>0$ and positive Gram factors at $S=\sigma$, so $Q_\sigma>0$. The determinant is a fixed polynomial in $S$. Thus $Q_{S_t}\to Q_\sigma>0$ while $S_t^{d-2}(S_t^2-\Lambda_t)\to0$, eventually passing strictly. Soundness proves the reverse direction. This proves certificate existence, without a precision bound, enumeration efficiency, termination guarantee at equality or native acquisition method.

If the actual $P$ is also rational, take $L=U=P$. Completeness still holds when only one complete spanning term is allowed: the support fixes a finite number $K\ge1$ of terms, and some normalized term is at least $Q_S/K$, still exceeding the vanishing threshold. This rational assertion does not extend directly to irrational magnitudes. For example, $B=\begin{pmatrix}1&1\\1&1+i\end{pmatrix}$ has the irrational complete four-cycle term $2\sqrt2-2$, whereas $Q_S=S^4-5S^2+1$ is rational. Using a single term then requires a separately certified rational lower enclosure; general completeness uses the full determinant.

**A rational example and indispensable inputs.** Take $B=\begin{pmatrix}1&1\\1&-2\end{pmatrix}$, $P=\begin{pmatrix}1&1\\1&2\end{pmatrix}$, $S=8/3$, $p=q=(15,24)$ and $b=(3,5)$. Direct multiplication gives $Sp-Pq=Sq-P^Tp=(1,1)$ and $Pb=(8,13)$, so

$$
\Lambda=233/34,\qquad Q_S=S^4-7S^2+9=793/81,\qquad
\eta=1217/1088,\qquad \delta\ge3651/17408>0.
$$

The full four-cycle term alone gives $Q_0=8$, still proving $\delta\ge1061/6528>0$. For an input with irrational magnitudes, take

$$
\begin{aligned}
B&=\begin{pmatrix}1&1+i\\1-i&-2\end{pmatrix},&
L&=\begin{pmatrix}1&7/5\\7/5&2\end{pmatrix},&
U&=\begin{pmatrix}1&3/2\\3/2&2\end{pmatrix},\\
S&=31/10,&p=q&=(5,7),&b&=(1,1).
\end{aligned}
$$

The squared comparison is $49/25\le2\le9/4$. Direct multiplication gives $Sp-Uq=Sq-U^Tp=(0,1/5)$ and $Lb=(12/5,17/5)$, hence

$$
\Lambda=433/50,\qquad Q_S=S^4-9S^2+16=218621/10000,\qquad
\eta=63663/48050,\qquad \delta\ge63663/297910>1/5.
$$

This example also has an independent check: $\Lambda>(29/10)^2$, while the two leading principal minors of $(64/9)I-B^*B$ are $37/9$ and $208/81$. Thus $\nu<8/3$ and $\sigma>29/10$, giving $\delta>7/30>63663/297910$.

A positive shifted determinant alone is insufficient: $B=P=[1]$, $S=2$ gives $Q_S=3$ and $\Lambda=1$, with the debit yielding exactly $\eta=0$. Substituting the magnitude envelope $[2]$ in the lower reading would give the false $\Lambda=4$ and positive loss. Nor can a principal block replace the complete source. In the preceding direct sum of a four-cycle and a tied scalar $2$, take $S=5/2$ and $b$ supported on the scalar column. Then $\Lambda=4$ and actual loss is zero. The complete $Q_S=(S^2-2)^2(S^2-4)$ gives $\eta=-756/625$; using only the four-cycle and its smaller dimension gives the false $\eta=16/25$.

Adding an isolated vertex multiplies $Q_S$ by $S$ and increases $d$ by one, preserving the normalized certificate, but its root cannot be deleted. The zero matrix gives $\Lambda=0$, $Q_S=S^d$ and $\eta=0$; an empty side is a separate zero-loss branch. The complete determinant remains useful when only spanning-term data are available. When a full Gram upper bound can be supplied directly, one can omit the upper magnitude enclosure and spectral-bracket debit and certify any requested strict loss margin.

**Certify a strict margin with a full rational Gram factor.** Keep the complete $B\in\mathbb Q(i)^{m\times n}$, $m,n\ge1$, with $P=|B|$, $\sigma=\|P\|$ and $\nu=\|B\|$. For a rational target $h\ge0$, supply a nonnegative rational matrix $L$, a nonzero real rational vector $x$, a positive rational $c$, a Gaussian-rational matrix $Z$ and rationals $a_j\ge0$. Check entrywise and in full that

$$
\begin{aligned}
L_{ij}^2&\le(\Re B_{ij})^2+(\Im B_{ij})^2,\\
H_c:=c^2I_n-B^*B&=Z\operatorname{diag}(a)Z^*,\\
\|Lx\|^2&>(c+h)^2\|x\|^2.
\end{aligned}
$$

These checks use only rational equalities and inequalities and imply $\delta=\sigma-\nu>h$. Indeed, the entry comparisons give $0\le L\le P$; the earlier operator-norm argument gives $\|Lx\|\le\sigma\|x\|$, including signed $x$. The complete factor identity gives $y^*H_cy=\sum_j a_j|(Z^*y)_j|^2\ge0$, hence $\|By\|\le c\|y\|$, so $\nu\le c$. The strict lower reading then gives $\sigma>c+h$; subtraction proves the claim. Soundness requires neither invertible $Z$, nonsingular $B$, connected support nor a simple top singular value. Allowing $a_j=0$ still requires the strict comparison: $B=L=[1]$, $c=1$, $h=0$ and $a=0$ pass the weak comparison at zero loss.

**Supplying the factor rationally.** If $c>\nu$, then $H_c$ is positive definite, and unpivoted $LDL^*$ elimination works entirely in $\mathbb Q(i)$. To prove this, induct on dimension. Write

$$
H_c=\begin{pmatrix}\alpha&r^*\\r&K\end{pmatrix},\qquad
S_0=K-rr^*/\alpha.
$$

Positive definiteness gives a positive rational $\alpha$. Testing the quadratic form on $(-r^*z/\alpha,z)$ shows that $S_0$ is positive definite with Gaussian-rational entries. If induction gives $S_0=Z_1\operatorname{diag}(a_1)Z_1^*$, take

$$
Z=\begin{pmatrix}1&0\\r/\alpha&Z_1\end{pmatrix},\qquad
\operatorname{diag}(a)=\operatorname{diag}(\alpha,a_1).
$$

Block multiplication proves the required identity; in dimension one take $Z=[1]$. Thus $Z$ is unit lower-triangular and every pivot is positive rational, with no square roots. A supplier encountering a nonpositive pivot may reject; the final certificate still checks the complete identity and every pivot sign. A positive determinant alone cannot replace this check: for $B=2I_2$ and $c=1$, $H_c=-3I_2$ has determinant $9>0$ but is not positive semidefinite.

**Construct the certificate without a maximizing-vector oracle.** The strict-target converse is constructive: exact symmetric elimination supplies a nonnegative integer $x$, without a simple top singular value or an internal spectral gap. We first prove the algebraic alternative used to find it. For any symmetric rational $Q$, clear a positive common denominator $D$ to obtain the integer matrix $N=DQ$, and put $M=\max(1,\max_{ij}|N_{ij}|)$. The algorithm returns either a rational identity $N=T\operatorname{diag}(d)T^T$ with $d_j\ge0$, or a nonzero integer vector with

$$
x^TNx<0,\qquad \max_i|x_i|\le2n!M^n.
$$

To prove this, examine the current symmetric Schur residual $S$. A negative diagonal supplies a negative coordinate vector. Otherwise pivot on any positive diagonal $a$, permuting it first, and use

$$
S=\begin{pmatrix}a&r^T\\r&K\end{pmatrix},\qquad
S_1=K-rr^T/a,\qquad
(t,y)^TS(t,y)=a(t+r^Ty/a)^2+y^TS_1y.
$$

This identity lifts a negative vector to $(-r^Ty/a,y)$ and extends a nonnegative factor by the column $(1,r/a)^T$. If no diagonal is positive or negative, all are zero. A nonzero $S_{ij}$ then gives $z=e_i-\operatorname{sign}(S_{ij})e_j$ with $z^TSz=-2|S_{ij}|<0$; if no such entry exists, $S=0$ gives the zero factor. Each pivot removes one coordinate, so these cases terminate after at most $n$ pivots. Permutations are included in $T$. Zero and singular positive semidefinite matrices return the factor alternative.

The integer bound follows directly from the original matrix, without accumulating lifting denominators. Let $F$ be the positive definite principal block selected by the positive pivots, of size $p$, and write

$$
N=\begin{pmatrix}F&C\\C^T&E\end{pmatrix},\qquad
S=E-C^TF^{-1}C,\qquad \Delta=\det F>0.
$$

The terminal negative vector $z$ above has at most two nonzero coordinates, each in $\{-1,1\}$. Take

$$
x_F=-\operatorname{adj}(F)Cz,\qquad x_{\mathrm{rest}}=\Delta z,
\qquad x^TNx=\Delta^2z^TSz<0.
$$

By Cramer's rule, every entry of $\operatorname{adj}(F)C$ is a determinant obtained by replacing one column of $F$ with a column of $C$. All its entries come from $N$. The Leibniz formula bounds these determinants and $\Delta$ by $p!M^p\le n!M^n$. At most two terms enter each coordinate of $x_F$, proving the asserted bound. If $F$ is empty, use $\Delta=1$ and $x=z$. The factor alternative is independently checked by multiplication; the other alternative needs only the strict quadratic comparison.

Apply this procedure to $Q=(c+h)^2I-L^TL$. A negative integer vector gives $\|Lx\|^2>(c+h)^2\|x\|^2$. Since $L\ge0$, replacing $x$ by $|x|$ preserves this inequality and the coordinate bound: $|Lx|\le L|x|$ and $\||x|\|=\|x\|$. Thus the witness may be nonnegative. This relies on the special Gram comparison; a general indefinite rational form need not have a nonnegative negative vector, as $\begin{pmatrix}0&1\\1&0\end{pmatrix}$ shows. Conversely, if $\|L\|>c+h$, a real negative direction exists, so the algorithm cannot return a nonnegative factor.

**Strict upper caps and the improved precision bound.** Choose a rational $R\ge\|B\|_F$, for example $R=1+\sum_{ij}(|\Re B_{ij}|+|\Im B_{ij}|)$, and a power $2^\ell>R$ with integer $\ell\ge0$. For $t\ge0$, the complete $H_t=t^2I-B^*B$ is positive definite exactly when $t>\nu$. The preceding rational $LDL^*$ procedure decides this by requiring every leading pivot to be positive, rejecting immediately at a zero or negative pivot. Bisection starts with endpoints $0,2^\ell$ and retains $\mathrm{lower}\le\nu<\mathrm{upper}$: accept a midpoint as the upper endpoint only when $H_t$ is positive definite. After $\ell+k$ bisections, set $\varepsilon=2^{-k}$ and $c=\mathrm{upper}$. Then

$$
\nu<c\le\nu+\varepsilon.
$$

This remains strict when $\nu$ lies exactly on the grid, and the accepted cap supplies the full positive rational factor. For each entry, write $|B_{ij}|^2=u/v$ with integers $u\ge0$, $v>0$, and compute

$$
a_{ij}=\left\lfloor\sqrt{\left\lfloor2^{2k}u/v\right\rfloor}\right\rfloor,
\qquad L_{ij}=2^{-k}a_{ij},\qquad
 a_{ij}^2v\le2^{2k}u<(a_{ij}+1)^2v.
$$

Integer square root therefore certifies $0\le P_{ij}-L_{ij}<\varepsilon$ without an irrational-root oracle. If $g=\delta-h>0$, then

$$
\begin{aligned}
\varepsilon&\le\frac{g}{2(mn+1)},\\
\|L\|-(c+h)&\ge g-(\sqrt{mn}+1)\varepsilon
 \ge g-(mn+1)\varepsilon\ge g/2>0.
\end{aligned}
$$

The norm estimate uses $\|P-L\|\le\|P-L\|_F\le\sqrt{mn}\varepsilon$. Symmetric elimination now produces the required integer $x$. Trying $k=0,1,2,\ldots$ and reusing the cap bracket gives a deterministic semidecision procedure: every strict target acquires a certificate by

$$
k_* =\max\left(0,\left\lceil\log_2\frac{2(mn+1)}{g}\right\rceil\right)
$$

The algorithm does not need $g$ as input. When $\delta\le h$, one has $\|L\|\le\sigma\le\nu+h<c+h$ at every stage, so it never falsely certifies; no termination at equality or below the target is asserted. Singular matrices, disconnected supports and tied maximal components require no additional branch beyond the complete factor test.

Compute $B^*B$ once, then form $L^TL$ and perform both eliminations at each stage. After the initial $\ell$ bisections, each new stage needs only one further cap bisection. Through $k_*$ the dense arithmetic count is $O((k_*+\ell+1)(mn^2+n^3))$, plus $O(mn(k_*+1))$ integer-square-root calls. These are operation counts, not measured times. Reduced rational or fraction-free arithmetic also has polynomial bit cost in the input encoding and $k_*+\ell$: clearing at most $n^2$ denominators adds at most their total bit length, and each Schur entry is a bordered minor divided by a principal determinant. The same Leibniz bounds control both integers and the output witness; the Hermitian elimination uses the corresponding Gaussian-integer minors. Integer gcd and square root have polynomial bit cost. This does not bound an unreduced expression tree, the margin precision by source length alone, or native-source acquisition. The integer height bound replaces a search for an unknown maximizing vector; it does not remove the cap-format obstruction below.

**Decide equality as well: an input-derived separation precision.** The successive strict certificates above do not themselves decide equality. For a complete Gaussian-rational source, an algebraic-integer conjugate bound supplies sufficient precision; two rational norm intervals then decide $\delta<h$, $\delta=h$ or $\delta>h$. This remains a complete manual argument (`ARGUED`), without Lean verification.

Choose a positive integer $d$ clearing all real and imaginary entry denominators of $B$ and the denominator of the target $h$. Define

$$
\begin{aligned}
C&=dB,&H&=dh\in\mathbb Z_{\ge0},&A&=|C|,\\
s&=\min(m,n),&N&=mn,&
R&=\max\left(1,\sum_{ij}(|\Re C_{ij}|+|\Im C_{ij}|)\right),\\
T&=2R+H,&D&=4s^2\,2^{b_0},&\mathrm{sep}&=T^{-(D-1)}.
\end{aligned}
$$

Here $q_{ij}=|C_{ij}|^2$, and $r$ counts the distinct nonzero nonsquare integers among them. Form the bipartite support graph $G$ with separate row and column vertices and one edge per nonzero entry, retaining isolated vertices. Choose any spanning forest. Each omitted edge gives a fundamental cycle $Z_j$; their number is $\beta=|E(G)|-m-n+c(G)$, where $c(G)$ counts connected components. For each nonzero edge put $q_e=|C_e|^2>0$, and define

$$
Q_j=\prod_{e\in Z_j}q_e,\qquad
t=\#\{Q_j:Q_j\text{ nonsquare}\},\qquad b_0=\min(r,t)\le\beta.
$$

The set count removes duplicate integers. Integer square root, deduplication and forest paths compute these quantities without prime factorization or an assumption of independent square classes. Any spanning forest gives a valid bound; an optimal forest is not required. Then

$$
\delta\ne h\quad\Longrightarrow\quad
 |\delta-h|\ge\mathrm{sep}/d.
$$

**Why only cycle radicals are needed.** Put $K=\mathbb Q(\sqrt{q_e}:e\in E(G))$ and $F=\mathbb Q(\sqrt{Q_j}:1\le j\le\beta)$, taking positive roots in the original real embedding. Removing squares and duplicate integers gives $[K:\mathbb Q]\le2^r$ and $[F:\mathbb Q]\le2^t$. Since $\sqrt{Q_j}=\prod_{e\in Z_j}\sqrt{q_e}$, we have $F\subseteq K$ and therefore $[F:\mathbb Q]\le2^{b_0}$.

An edge set $S$ with even degree at every vertex is a symmetric difference of fundamental cycles. Specifically, select the cycles whose omitted edge belongs to $S$. Their symmetric difference with $S$ has only forest edges and still has even degrees. A nonempty finite forest has a leaf, a contradiction, so this difference is empty. If $k_e$ counts occurrences of edge $e$ in the selected cycles, then

$$
\prod_{j\text{ selected}}\sqrt{Q_j}
 =\left(\prod_{e\in S}\sqrt{q_e}\right)
   \prod_e q_e^{\lfloor k_e/2\rfloor}.
$$

The last integer factor is nonzero, proving $\prod_{e\in S}\sqrt{q_e}\in F$. This proves field membership; division here does not establish integrality.

Transpose $A$ if necessary so that it has $s$ columns. In the smaller Gram's characteristic polynomial $\chi_A(X)=\det(XI-A^TA)$, the coefficient of $X^{s-k}$ is $(-1)^k$ times the sum of its principal minors of size $k$. For a principal column set $J$, expand first by permutations $\pi$, then expand each Gram entry. Apart from its permutation sign, each resulting monomial is

$$
\prod_{j\in J}A_{f(j),j}A_{f(j),\pi(j)},
\qquad f:J\longrightarrow\{\text{rows}\}.
$$

Each column occurs twice, and row $i$ occurs $2|f^{-1}(i)|$ times; row choices need not be distinct. Monomials containing a zero entry vanish. In every other term, collect even edge-root powers into integer powers. The edges of odd exponent have even incidence at every vertex, placing the displayed monomial in $F$. The empty principal minor is $1$. Thus every characteristic coefficient lies in $F$, without cancellation between different monomials. Independently, each entry of $A$ satisfies the monic integer equation $X^2-q_{ij}=0$, with $q_{ij}=0$ at zero entries. Determinants and finite sums preserve integrality, so these coefficients lie in the ring of integers of $F$.

Substituting $X^2$ gives $\chi_A(X^2)$, a monic degree-$2s$ polynomial with root $\sigma_C:=\|A\|$ and coefficients in the ring of integers of $F$. Hence $\sigma_C$ is an algebraic integer and $[F(\sigma_C):F]\le2s$. The smaller Hermitian Gram of $C$ has Gaussian-integer characteristic coefficients. Conjugation sends this matrix to its transpose, preserving the characteristic polynomial, so the coefficients are also real and hence lie in $\mathbb Z$. Substitution of $X^2$ likewise gives a monic integer degree-$2s$ polynomial with root $\nu_C:=\|C\|$. Transitivity of integrality and the tower-degree formula give

$$
E=F(\sigma_C,\nu_C),\qquad [E:\mathbb Q]\le D,
\qquad \alpha=\sigma_C-\nu_C-H=d(\delta-h)
$$

with $\alpha$ an algebraic integer. The field $E$ need not contain all entries of $A$. For any embedding $\tau:E\to\mathbb C$, extend its restriction on $F$ to $\widetilde\tau:K\to\mathbb C$; finite algebraic extensions in characteristic zero allow this extension. Each edge root goes to a real signed value, so $\widetilde\tau(A)$ is real and its Gram is positive semidefinite. Since the characteristic coefficients lie in $F$, the number $\tau(\sigma_C)^2$ is an eigenvalue of this Gram. Its Frobenius bound $\|\widetilde\tau(A)\|_F=\|A\|_F\le R$ gives $|\tau(\sigma_C)|\le R$. This requires neither preservation of entrywise nonnegativity nor a map from the largest singular value to the largest singular value. All roots of the integer polynomial used for $\nu_C$ are signed singular values of $C$, so $|\tau(\nu_C)|\le R$ too. Thus $|\tau(\alpha)|\le T$. If $\alpha\ne0$, its field norm is a nonzero rational integer. Isolating the factor at the original real embedding gives

$$
1\le|\operatorname{Norm}_{E/\mathbb Q}(\alpha)|
 \le|\alpha|T^{[E:\mathbb Q]-1}
 \le|\alpha|T^{D-1}.
$$

This proves the separation bound, including zero matrices, repeated singular values and singular Grams. Embeddings are counted with their actual multiplicities; no normal-extension assumption is needed.

Now acquire a deciding interval using rational arithmetic throughout. Take

$$
k=\left\lceil\log_2(2(N+2))\right\rceil
 +(D-1)\left\lceil\log_2T\right\rceil,
\qquad \varepsilon=2^{-k}\le\frac{\mathrm{sep}}{2(N+2)}.
$$

For an integer $u\ge2$, $\lceil\log_2u\rceil$ is the binary bit length of $u-1$, so this is not a floating-point stopping rule. Take the complete nonnegative rational lower matrix $L_{ij}=\varepsilon\lfloor|C_{ij}|/\varepsilon\rfloor$, checking its entry bounds by integer square root; here $L$ applies to the scaled source $C$. With $\lambda=\|L\|$, entrywise norm domination and the Frobenius bound give

$$
\lambda\le\sigma_C\le\lambda+N\varepsilon.
$$

Run the preceding strict positive-definite Gram bisection separately on $C$ and $L$, starting at $0$ and a power of two greater than $R$, until the width is $\varepsilon$. A zero or negative pivot rejects the midpoint as an upper endpoint. The resulting rational caps satisfy

$$
\nu_C<c_C\le\nu_C+\varepsilon,\qquad
\lambda<c_L\le\lambda+\varepsilon.
$$

Consequently

$$
\begin{aligned}
a&=c_L-c_C-H-\varepsilon\le\alpha,\\
\alpha&\le b=c_L-c_C-H+(N+1)\varepsilon,\\
b-a&=(N+2)\varepsilon\le\mathrm{sep}/2.
\end{aligned}
$$

If $a>0$, return $\delta>h$; if $b<0$, return $\delta<h$. Otherwise $a\le0\le b$, so $|\alpha|\le\mathrm{sep}/2<\mathrm{sep}$; separation forces $\alpha=0$, and the answer is $\delta=h$. Equality follows from the proved separation precision, not merely from an interval containing zero.

The above-target outcome still supplies the original positive certificate. In that case $\alpha\ge\mathrm{sep}$, hence $\lambda-(c_C+H)\ge\alpha-(N+1)\varepsilon>\mathrm{sep}/2$. Symmetric elimination of $(c_C+H)^2I-L^TL$ supplies a nonnegative integer direction. Divide $c_C,L$ by $d$ and the complete upper factor's diagonal entries by $d^2$ to obtain a certificate for $B,h$. The scaled entries need not remain on the original dyadic grid, so this does not alter the sharp bounds for the specified grid format below. Equality and below-target outcomes use the separator and the full interval; the earlier strict positive checker cannot be relabeled an equality checker.

For example, $B=\begin{pmatrix}3&4\\4&-3\end{pmatrix}$ has $B^*B=25I$, while $|B|$ has eigenvalues $7,-1$, so $\delta=2$. At $h=2$, the formulas give $d=1$, $R=14$, $T=30$, $r=0$, $D=16$, $k=79$; the deciding interval proves equality by separation. A coarse positive semidefinite comparison is insufficient: for the same source take $h=3/2$, $L=|B|$ and the valid cap $c=6$. Then $(c+h)^2I-L^TL=\begin{pmatrix}125/4&-24\\-24&125/4\end{pmatrix}\succ0$, although the actual loss still has $\delta>h$. The denominator factor is essential too: divide this source by $d$ and take $h=0$, $d=4\cdot28^{15}$. The scaled integral matrix still gives $R=14$, $T=28$, $D=16$, but $\delta=2/d<28^{-15}$.

**Cycle rank controls precision; the coefficient field need not contain singular values.** A support forest admits a direct branch: start at one vertex in each component and choose unit vertex phases recursively along tree edges so that $C=D_{\mathrm{row}}AD_{\mathrm{column}}$, with diagonal unitaries on both sides. Without cycles there is no phase consistency obstruction, so $\delta=0$; return equality for $h=0$ and below target for $h>0$. Singular values can still be irrational. For example,

$$
C=\begin{pmatrix}1+i&2+i\\0&3+2i\end{pmatrix},\qquad
A^TA=\begin{pmatrix}2&\sqrt{10}\\\sqrt{10}&18\end{pmatrix},\qquad
\chi_A(X)=X^2-20X+26.
$$

Here $F=\mathbb Q$, but $\sigma_C^2=10+\sqrt{74}$ and $\sigma_C$ satisfies $X^4-20X^2+26=0$. Thus membership of the characteristic coefficients in $F$ does not justify removing the two degree-$2s$ adjoining factors.

A single-cycle example with strict loss is

$$
C=\begin{pmatrix}1+i&1+2i\\2+3i&1+4i\end{pmatrix},\qquad h=0,
\qquad(q_e)=(2,5,13,17),\qquad Q_1=2210.
$$

Both Grams have trace $37$, while their determinants are $\det(C^*C)=5$ and $\det(A^TA)=99-2\sqrt{2210}<5$, using $2210>47^2$. At fixed trace, a smaller determinant of a two-dimensional Gram gives a larger top eigenvalue, so $\delta(C)>0$. Here $R=15$, $T=30$, $r=4$, $t=\beta=b_0=1$, $D=32$ and $k=159$; counting individual edge radicals instead gives $D=256$ and $k=1279$. These are proved conservative precision horizons, not minimal required precision or a native runtime measurement.

The cycle coefficient field can have exponential degree. For any $\beta\ge1$, choose distinct primes $p_j\equiv1\pmod4$ and Gaussian integers $z_j$ with $|z_j|^2=p_j$, and take the direct sum of blocks $\begin{pmatrix}1&1\\1&z_j\end{pmatrix}$. Each block contributes one support cycle and the polynomial $X^2-(p_j+3)X+p_j+1-2\sqrt{p_j}$. In the product polynomial, the coefficient of $X^{2\beta-2}$ is an integer minus $2\sum_j\sqrt{p_j}$. Prime valuations show that the distinct prime square classes are independent, giving all $2^\beta$ independent sign automorphisms; taking the difference under a single-root sign switch also proves linear independence of these roots. Hence that coefficient has $2^\beta$ distinct conjugates, and the full coefficient field has degree exactly $2^\beta$. This establishes sharpness only for the coefficient-field degree, not an exponential lower bound on top singular-value degree or decision complexity; a direct sum's top norm can come from just one block.

All interval computations are rational and need not construct the number field in the proof. Denominator clearing, the forest and cycle products have polynomial input bit length and construction cost; each product has at most the sum of the input edge bit lengths. Under reduced or fraction-free exact arithmetic, the preceding minor bounds make Grams, positive-definiteness tests and integer square roots polynomial in the full input $(B,h)$ and $k$. Thus $k=O(2^{b_0}s^2\log T+\log(N+2))$ already gives a polynomial bound at fixed global cycle rank. Disconnected support strengthens this condition to fixed maximum local cycle rank.

**A disconnected source needs only one local cycle field.** If the support has no edges, compare $h$ directly with $\delta=0$, including empty dimensions. Otherwise split into blocks $C_j$ along nontrivial connected components, retaining isolated rows and columns as zero coordinates of the complete source. Row and column permutations are isometries, and cross-block entries are exactly zero. Put

$$
\begin{aligned}
s_j&=\min(m_j,n_j),&N_j&=m_jn_j,&
R_j&=\max\left(1,\sum_{ab\in C_j}(|\Re C_{ab}|+|\Im C_{ab}|)\right),\\
b_j&=\min(r_j,t_j),&s_*&=\max_j s_j,&N_*&=\max_jN_j,\\
R_*&=\max_jR_j,&D_*&=4s_*\max_j(s_j2^{b_j}),&
T_*&=2R_*+H,\qquad \mathrm{sep}_*=T_*^{-(D_*-1)}.
\end{aligned}
$$

Here $r_j,t_j$ are computed separately within each component by the preceding square tests and fundamental-cycle products. Set $\sigma_j=\||C_j|\|$, $\nu_j=\|C_j\|$. For any column-block decomposition of $x$, one has $\|Cx\|^2=\sum_j\|C_jx_j\|^2\le(\max_j\nu_j)^2\|x\|^2$. Extending a unit maximizing vector of a maximal block by zeros attains the bound; the same holds for the modulus matrix. Hence

$$
\sigma_C=\max_j\sigma_j,\qquad \nu_C=\max_j\nu_j,
\qquad \sigma_C=\sigma_{j_+},\quad \nu_C=\nu_{j_-}
$$

selects two winners, which need not coincide. This is a choice in the proof; the algorithm need not identify the winners among irrational norms exactly.

Apply the cycle-field expansion only to the modulus winner. Its coefficient field $F_{j_+}$ satisfies $[F_{j_+}:\mathbb Q]\le2^{b_{j_+}}$, and $\sigma_{j_+}$ satisfies a monic polynomial of degree $2s_{j_+}$ over its ring of integers. The signed winner instead has a Gaussian-integer Hermitian Gram whose real characteristic coefficients are integers. Thus $\nu_{j_-}$ satisfies a monic integer polynomial of degree $2s_{j_-}$, requiring no second component's cycle field. Consequently

$$
M=F_{j_+}(\sigma_{j_+},\nu_{j_-}),\qquad
[M:\mathbb Q]\le4s_{j_+}s_{j_-}2^{b_{j_+}}\le D_*.
$$

Both norms and $\alpha=\sigma_{j_+}-\nu_{j_-}-H$ are algebraic integers. Extend any embedding of $M$, restricted to $F_{j_+}$, to that component's full edge-radical field. Edge sign changes still give a real matrix's PSD Gram, so $|\tau(\sigma_{j_+})|\le R_{j_+}$. All roots of the signed integer polynomial are signed singular values, giving $|\tau(\nu_{j_-})|\le R_{j_-}$. No embedding is required to preserve a maximal norm or positivity ordering. Every conjugate of $\alpha$ is therefore bounded by $T_*$; its nonzero integer norm gives

$$
1\le|\operatorname{Norm}_{M/\mathbb Q}(\alpha)|
\le|\alpha|T_*^{D_*-1},\qquad
\delta\ne h\Longrightarrow |\delta-h|\ge\mathrm{sep}_*/d.
$$

This constructs no compositum of all component cycle fields and removes neither singular-value extension factor.

The rational algorithm processes every component. Take

$$
k=\left\lceil\log_2(2(N_*+2))\right\rceil
 +(D_*-1)\left\lceil\log_2T_*\right\rceil,
\qquad \varepsilon=2^{-k}\le\frac{\mathrm{sep}_*}{2(N_*+2)}.
$$

For every $C_j$, construct $L_j$ on this common grid by entrywise integer square root, leaving cross-block and isolated coordinates exactly zero. Each block error norm is at most $\sqrt{N_j}\varepsilon\le N_*\varepsilon$; orthogonal blocking makes the full error norm the maximum block error. For $\lambda=\|L\|=\max_j\|L_j\|$, this gives $\lambda\le\sigma_C\le\lambda+N_*\varepsilon$. Starting from zero and a power of two strictly greater than $R_*$, bisect each $C_j,L_j$ to strict rational caps $\nu_j<c_j\le\nu_j+\varepsilon$, $\|L_j\|<\ell_j\le\|L_j\|+\varepsilon$. Taking maxima of rational numbers suffices:

$$
\begin{aligned}
c_C&=\max_jc_j,&\nu_C&<c_C\le\nu_C+\varepsilon,\\
c_L&=\max_j\ell_j,&\lambda&<c_L\le\lambda+\varepsilon,\\
a&=c_L-c_C-H-\varepsilon\le\alpha,&
\alpha&\le b=c_L-c_C-H+(N_*+1)\varepsilon,\\
b-a&=(N_*+2)\varepsilon\le\mathrm{sep}_*/2.
\end{aligned}
$$

Strictness follows from the cap of a true maximal block exceeding its norm; every block cap is also at most the full maximal norm plus $\varepsilon$. Tied winners cause no difficulty. Use the same three branches $a>0$, $b<0$, or an interval containing zero; separation proves exact equality in the last branch.

The positive branch also satisfies $\lambda-(c_C+H)\ge\alpha-(N_*+1)\varepsilon>\mathrm{sep}_*/2$. Eliminating $(c_C+H)^2I-L_j^TL_j$ block by block therefore returns a nonnegative integer strict witness in at least one block; extension by zeros gives a witness for the complete $L$. Upper factors must instead cover every signed block at the same global cap $c_C$, since $c_C>\nu_j$. Assemble the positive factors of all $c_C^2I-C_j^*C_j$ and the $c_C^2$ diagonal factors on isolated columns into the full Gram. Finally apply the preceding $d,d^2$ scaling. A lower witness occupying one block does not permit the upper certificate to omit other blocks.

Why not take extrema of the block losses directly? Let $U=\begin{pmatrix}1&1\\1&-1\end{pmatrix}$, $B=U\oplus[3/2]$. The modulus norm is $2$, the signed norm is $3/2$, and $\delta=1/2$. The block losses are $2-\sqrt2$ and zero; neither their maximum nor their minimum equals the full loss. Replacing the scalar by $2$ makes the full loss zero despite a strict-loss block. The exact identity is

$$
\delta(C)=\min_j\bigl[(\sigma_C-\sigma_j)+(\sigma_j-\nu_j)\bigr].
$$

Both terms are nonnegative, so zero loss is equivalent to the existence of a zero-loss block attaining the full modulus norm, consistent with the preceding balanced-component criterion.

Each block in the independent-prime family above has $s_j=2$, $N_j=4$, $b_j=1$, giving $D_*=32$ regardless of the number of blocks. Write $z_j=a_j+iv_j$, so $R_j=3+|a_j|+|v_j|$. Since $v_j\ne0$, each signed determinant $p_j+1-2a_j$ strictly exceeds its modulus determinant $p_j+1-2\sqrt{p_j}$ at equal trace, proving $\sigma_j>\nu_j$ in every block. Evaluating at the signed winner gives the full $\sigma_C>\nu_C$. This is a strict-loss family, rather than a zero-loss forest shortcut around separation.

For a concrete instance take

$$
(z_j)=(1+2i,2+3i,1+4i,2+5i,1+6i,4+5i),\qquad
(p_j)=(5,13,17,29,37,41),\qquad H=0.
$$

Here $R_*=12$, $T_*=24$, $N_*=4$, so the local bound is $k=4+31\cdot5=159$. The global bound uses $s=12$, $b_0=6$, $R=54$, $N=144$, giving $D=36864$, $k=9+36863\cdot7=258050$. These compare proved sufficient precision bounds, not minimal precision or measured speed.

In general, $k=O(s_*\max_j(s_j2^{b_j})\log T_*+\log(N_*+2))$. Blocking, square tests and cycle products remain polynomial in the input; each block needs $O(\log R_*+k)$ exact positive-definiteness tests, with the preceding integer-minor bounds controlling intermediate bit lengths. Thus fixed maximum local $b_j$, in particular fixed maximum local support cycle rank, gives polynomial total bit cost in the full input even with unbounded component count and total cycle rank. Component count still contributes input/output and arithmetic cost, and target denominators remain part of the input; no prime factorization or winning-block oracle is needed. General polynomial complexity or an exponential lower bound is still not claimed. This improvement requires exactly disconnected support: small nonzero cross-block entries can merge all components. Approximate blocking requires a separate error debit and does not justify deleting weak native entries. Every source coordinate and all-conjugate bound remain, without acquiring native entries, continuous tails or the upper loss reserve needed for positive definiteness.

**Sharp precision for the dyadic cap format.** For integers $q\ge0$, put $t=2^{-q}$, $z=(1-t^2+2it)/(1+t^2)$ and $B=\begin{pmatrix}1&1\\1&z\end{pmatrix}$. Then $P$ is the all-ones matrix and $\sigma=2$. Writing $r=\sqrt{1+t^2}$, the Gram eigenvalues are $2\pm2/r$, hence

$$
\nu=\sqrt{2+2/r},\qquad
\frac{\delta}{t^2}=\frac{2}{r(r+1)(2+\nu)},\qquad
\frac{t^2}{8}<\delta<\frac{t^2}{4}.
$$

The last bounds can be checked directly: $1<r\le\sqrt2<3/2$ and $\nu\le2$ make the denominator less than $15$, so the ratio exceeds $2/15>1/8$. Also $\nu\ge2/r$, because $2+2/r\ge4/r^2$, so the denominator is at least $2(r+1)^2>8$. For $h=0$, any passing certificate with $c$ a multiple of $2^{-k}$ has $\nu\le c<2$, giving

$$
2^{-k}\le2-c\le\delta<2^{-2q-2},\qquad k\ge2q+3.
$$

This bound is attained: take $k=2q+3$, $c=2-t^2/8$, $L=P$ and $x=(1,1)^T$. Then $\nu<c<2$, the lower comparison is strict, and elimination supplies positive pivots. This is sharpness of the dyadic norm-cap format, not a complexity lower bound for all rational representations or native-source acquisition.

**A stronger reading of the same irrational-magnitude example.** For the earlier $B=\begin{pmatrix}1&1+i\\1-i&-2\end{pmatrix}$ and $L=\begin{pmatrix}1&7/5\\7/5&2\end{pmatrix}$, instead take $x=(5,7)^T$, $c=18/7$ and $h=2/5$. Direct multiplication gives

$$
\begin{aligned}
Lx&=(74/5,21)^T,&\|x\|^2&=74,&
\frac{\|Lx\|^2}{\|x\|^2}&=\frac{16501}{1850}>\left(\frac{104}{35}\right)^2=(c+h)^2,\\
H_c&=\begin{pmatrix}177/49&1+i\\1-i&30/49\end{pmatrix},&
Z&=\begin{pmatrix}1&0\\49(1-i)/177&1\end{pmatrix},&
a&=(177/49,508/8673).
\end{aligned}
$$

Since $49/25<2$, both pivots are positive and $H_c=Z\operatorname{diag}(a)Z^*$, the full rational certificate gives $\delta>2/5$, strengthening the same example's $7/30$ bound.

The same example also acquires a witness entirely by the algorithm at $k=4$, $h=2/5$:

$$
\begin{aligned}
L&=\begin{pmatrix}1&11/8\\11/8&2\end{pmatrix},&c&=41/16,&x&=(26400,37669)^T,\\
\frac{\|Lx\|^2}{\|x\|^2}&=\frac{1188958817297}{135418467904}
 >\left(\frac{237}{80}\right)^2=(c+h)^2.
\end{aligned}
$$

The two leading pivots of the complete $H_c$ are $913/256$ and $1313/233728$, both positive; $121/64<2$ certifies the magnitude lower enclosure. Larger integer coordinates trade against a coarser dyadic grid, without a hand-selected vector or the tighter $7/5$ lower bound. No optimal witness height is claimed.

The complete source is still essential: for $B=\operatorname{diag}(\begin{pmatrix}1&1\\1&-1\end{pmatrix},2)$, the four-cycle block alone permits $c=3/2$, but the last full $H_c$ pivot is $-7/4$ and the actual full-source loss is zero. Adding zero rows leaves $B^*B$ unchanged. Adding a zero column requires extending the factor to include the new $c^2$ diagonal entry and appending zero to $x$. An empty side or zero matrix has no strict certificate for $h\ge0$. Both routes certify a lower loss bound, which cannot replace the upper loss bound needed for a positive-definiteness reserve. They still require the actual complete source and supply neither missing native entries, continuous tails nor additional Lean verification.

**A certificate with supplied approximate weights.** Now choose arbitrary nonnegative real vectors $u,v$, without unit or maximizing conditions, reset $w_{ij}=P_{ij}u_iv_j$, and compute $E$ from the same formula. Given a separately certified upper bound $S\ge\|P\|$, put $N=\|u\|^2+\|v\|^2>0$, $K=\sum_{ij}w_{ij}$. The test vector $h=(u\mathbin{\cdot}r,v\mathbin{\cdot}c)$ satisfies $h^*C_Bh=2K-E$, $\|h\|^2=N$, so

$$
0\le\delta\le S-\frac{2K}{N}+\frac{E}{N}.
$$

The right side is nonnegative because $2K\le\|P\|N\le SN$. If one entire vector vanishes, this returns only the trivial bound $S$. Approximate weights do not themselves certify $S$. One sufficient supplier is the weighted Schur test: if $u_i,v_j>0$, $S\ge0$, and $Pv\le Su$, $P^Tu\le Sv$ coordinatewise, then weighted $2ab\le a^2+b^2$ gives, for arbitrary $x,y$,

$$
2\sum_{ij}P_{ij}|x_i||y_j|
\le\sum_i|x_i|^2\frac{(Pv)_i}{u_i}
 +\sum_j|y_j|^2\frac{(P^Tu)_j}{v_j}
\le S(\|x\|^2+\|y\|^2).
$$

Unit $x,y$ then give $\|P\|\le S$. When the magnitudes permit, rational weights and rational phase coordinates can check these finite conditions entry by entry. This does not assert that the actual native source has supplied them.

For a bipartite source $H$ with positive diagonal, normalize first and apply the joint bound to obtain $M(H)\succeq(\mu-E/2)D_0$ when $H\succeq\mu D_0$. Compute the energy in this normalized metric. The old Euclidean gap and tail norm do not transfer unchanged. General nonbipartite support, missing native rounded-fourth entries, the complete $5632$-dimensional operator and the continuous $17/2$ target retain their original obligations. Phase control of a finite source does not remove the [global cycle obstruction](appendix-b-cm-phase-cycles.md#sec-ou-appb-cm-global-cycle-obstruction).
