# Native Nyman dimension growth and uniform cutoff control {#sec-appm-nyman-uniform-cutoffs}

The [envelope precision comparison](appendix-m-nyman-envelope-minimax.md#sec-appm-nyman-k31-minimax-obstruction) controls every cutoff in the fixed thirty-one-function space. Adding a function changes the cyclotomic product, moment vector and Gram geometry together, so the old midpoint cannot be substituted. This page treats the complete thirty-two-function construction: fix the $\Phi_{31}$ reciprocal order at $126$, use a first-order reciprocal for the new factor $\Phi_{32}$, and retain every inherited factor. The new complete squared direction error is strictly below $0.99694143$ at every integer $M\ge32$. This is a **manual derivation, not formalized in Lean**.

Adding $\Phi_{33}$ next raises the optimal robust squared error of the first-order reciprocal enclosure above $1.14379593$: no center controls the entire error class below one. The [thirty-three-function comparison](#sec-appm-nyman-s33-envelope) explains why increasing dimension preserves neither the old midpoint nor entrywise cutoff-kernel positivity; positivity of the actual inverse kernel still determines the exact minimax value.

[Cubic refinement](#sec-appm-nyman-s33-cubic-cutoff) lowers that optimal value below $0.96210327$, while the complete worst squared error at the first-cutoff center still exceeds $1.03820563$. An enclosure fine enough at the optimal center therefore need not make the current cutoff center accurate enough; with this cubic enclosure fixed, convergence controls all sufficiently large cutoffs.

The [signed comparison for thirty-four functions](#sec-appm-nyman-s34-signed-minimax) further separates positive semidefiniteness from entrywise positivity: the actual inverse kernel has negative entries, yet positive star connections control every cut's negative weight. The coherent endpoints still determine the exact minimax value, which now exceeds one again.

## From the new factor to the actual correlation moments {#sec-appm-nyman-s32-envelope}

Put $P_k(x)=1+x+\cdots+x^{k-1}$ and $R_k(x)=\sum_{j=1}^{k-1}(j/k)x^{j-1}$, and take

$$
S_{32}=S_{31}(1+x^{16})=\prod_{d=2}^{32}\Phi_d,
\qquad Q_k=R_kS_{32}/P_k\quad(2\le k\le32).
$$

Every quotient is a polynomial, $\deg S_{32}=323$, $\deg Q_k=322$, and $S_{32}(1)=144403552893600$. The factor $P_4$ already contains $\Phi_2\Phi_4$; neither is added twice.

For each factor $f$, put $z=1-f/c$, $h^-=(1/c)\sum_{a=0}^{\ell}z^a$ and $h^+=h^-+Cz^{\ell+1}$. The exact identities are $fh^-=1-z^{\ell+1}$ and $fh^+-1=(Cf-1)z^{\ell+1}$. The complete parameters follow; no inherited width is discarded.

| Factors | $\ell$ | $c$ | $C$ |
| --- | --- | --- | --- |
| $P_3,P_4,P_5,P_7$ | $1$ | corresponding index | $1$ |
| $P_{11}$ | $3$ | $11$ | $1$ |
| $P_{13}$ | $7$ | $13$ | $1$ |
| $P_{17},P_{19}$ | $31$ | corresponding index | $1$ |
| $P_{23}$ | $63$ | $23$ | $1$ |
| $P_{29}$ | $127$ | $29$ | $1$ |
| $P_{31}$ | $126$ | $31$ | $1$ |
| $\Phi_6,\Phi_{12},\Phi_{18}$ | $1$ | $1$ | $4/3$ |
| $\Phi_{24}$ | $3$ | $1$ | $4/3$ |
| $\Phi_8,\Phi_{16},\Phi_{32}$ | $1$ | $2$ | $1$ |
| $\Phi_9$ | $1$ | $3$ | $1$ |
| $\Phi_{27}$ | $15$ | $3$ | $1$ |
| $\Phi_{10},\Phi_{14},\Phi_{15}$ | $1$ | $1$ | $2$ |
| $\Phi_{20},\Phi_{22},\Phi_{26}$ | $3$ | $1$ | $2$ |
| $\Phi_{21}$ | $3$ | $1$ | $11/5$ |
| $\Phi_{25}$ | $7$ | $5$ | $1$ |
| $\Phi_{28},\Phi_{30}$ | $7$ | $1$ | $2$ |

The inherited factor bounds use the proofs in the envelope comparison. In particular, the $\Phi_{30}$ variable remains in $[-29/70,1/2]$, with its even remainder power $8$; the $\Phi_{31}$ variable lies in $[0,30/31]$, so the even order $126$ is admissible. The new $f_{32}=1+x^{16}$ gives

$$
\begin{aligned}
z_{32}&=(1-x^{16})/2\in[0,1/2],&
h_{32}^-&=(1+z_{32})/2,&h_{32}^+&=h_{32}^-+z_{32}^2,\\
f_{32}h_{32}^-&=1-z_{32}^2,&
f_{32}h_{32}^+-1&=x^{16}z_{32}^2\ge0.
\end{aligned}
$$

Products of positive factors therefore give $H^-\le1/S_{32}\le H^+$, with endpoint polynomial degrees $10669,10992$. Retain the two original quadrature factors and define

$$
\begin{aligned}
g^-(s)&=\tfrac12\sum_{a=0}^3((1-s)/2)^a,&g^+(s)&=g^-(s)+((1-s)/2)^4,\\
k_-(t)&=\tfrac12t(1+t+2t^2)g^-(t)g^-(t^2),&
k_+(t)&=\tfrac18(1+3t+5t^2+7t^3)g^+(t)g^+(t^2),\\
L(t)&=k_-(t)H^-(t^4),&U(t)&=k_+(t)H^+(t^4),\\
D(t)&=(U(t)-L(t))/2,&m(t)&=(U(t)+L(t))/2.
\end{aligned}
$$

These enclose the actual integral target. For $0<t<1$, convexity gives

$$
\frac{t+t^3}{2}\le I(t):=\int_0^1t^{4s}\,ds
\le\frac{1+2t+2t^2+2t^3+t^4}{8}.
$$

Put $K(x)=1/(-\log x)-x/(1-x)$ with continuous endpoint values. From $K(t^4)=(I(t)-t^4)/(1-t^4)$, cancel $1-t$ and use $g^{\pm}(s)$ to enclose $1/(1+s)$. This gives $k_-\le K(t^4)\le k_+$, hence $L\le K(t^4)/S_{32}(t^4)\le U$.

In real $L^2(0,\infty)$ take $\rho_k(u)=\{1/(ku)\}$, with columns $\rho_k-\rho_1/k$ in $V$. On the cell $u\in(1/(j+1),1/j)$ these columns form $v_j=((j\bmod k)/k)_{k=2}^{32}$. The integral weight of $\rho_1$ on that cell is $\log((j+1)/j)-1/(j+1)=\int_0^1x^{j-1}(1-x)K(x)\,dx$. The positive residue series is $\sum_{j\ge1}(j\bmod k)x^{j-1}/k=R_k(x)/(1-x^k)$. Tonelli and $1-x^k=(1-x)P_k$ therefore give the actual adjoint target

$$
q=V^*\rho_1=\int_0^1\frac{Q(x)K(x)}{S_{32}(x)}\,dx.
$$

Reconstruct the midpoint and width using this dimension's own $Q$, retaining the full Jacobian:

$$
\begin{aligned}
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\
\beta_i(x)&=\binom{322}{i}x^i(1-x)^{322-i},&Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le322),&b&=Z\omega.
\end{aligned}
$$

The degrees of $D,m$ are $43983$, with component integrands of degree at most $45274$. All $62$ component moments, $323$ power moments for each of midpoint and width, and $323$ positive Bernstein masses are reconstructed. Exact integration can use a middle convolution: if $H(x)=\sum_aH_ax^a$, precompute $W_j=\int_0^1 4t^{4j+3}k(t)\,dt$. The convolution of reversed $H$ with $W$ at index $\deg H+j$ is then $\sum_aH_aW_{a+j}$. The binomial transform gives the masses, and $b=Z\omega$ has exactly zero residual.

Define $\mathcal B=\{Z\eta:|\eta_i|\le\omega_i\}$ and let $\mathcal C$ contain all integrals $\int_0^1 4t^3\epsilon(t)Q(t^4)\,dt$ for real measurable $\epsilon$ with $|\epsilon|\le D$ almost everywhere. Nonnegative Bernstein weights give

$$
q-\widehat q\in\mathcal C\subseteq\mathcal B,
\qquad \pm b\in\mathcal C\quad(\epsilon=\pm D).
$$

Strictly positive masses follow from continuity, $D\ge0$, $D(0)=1/16$ and positivity of the Bernstein basis in the interior. Synthetic endpoints are not identified with actual moment error, nor do they require independently selectable reciprocal-factor errors.

## Retaining the native geometry and complete error {#sec-appm-nyman-s32-gram}

Take $A_M=\sum_{j=1}^{M-1}v_jv_j^{\top}/[j(j+1)]$ and $A=V^*V=\lim_M A_M$. The exact determinant of the first $31$ residue rows is $1/32$, so precisely the positive integer cutoffs $M\ge32$ are invertible. Put $J_M=A_M^{-1}$, $\Lambda=A^{-1}$ and $y_M=J_M\widehat q$. Directions satisfy the affine arithmetic normalization $\sum_kc_k/k=1$, not unit Hilbert norm. The complete squared error is

$$
\begin{aligned}
\mathcal F_M(e)&=y_M^{\top}Ay_M-2y_M^{\top}(\widehat q+e)
+(\widehat q+e)^{\top}\Lambda(\widehat q+e)\\
&=\lVert V[(J_M-\Lambda)\widehat q-\Lambda e]\rVert^2.
\end{aligned}
$$

Only at $e=q-\widehat q$ is the comparator $\rho_1-V\Lambda(\widehat q+e)$ the actual affine minimizing direction; $b^{\top}J_Mb$ cannot replace the complete error.

Recompute the native residue pairs at $N=4096$. The mean remains $\mu_{kl}=(k-1)(l-1)/(4kl)+(\gcd(k,l)^2-1)/(12kl)$. All $496$ unordered pairs and $961$ ordered terminal zero-sum checks have maximum period $992$. Phase prefixes and the finite Abel identity with its boundary term retained give

$$
\begin{aligned}
R_N&=\frac{15866902676770619}{146695672780800},&
A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,\\
A_-&\preceq A\preceq A_+,&
\Lambda_+&=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-.
\end{aligned}
$$

Each phase-prefix bound times $1/[N(N+1)]$ controls its entry's tail error; symmetric absolute row sums yield the matrix sandwich. Each endpoint has $31$ positive outward LDL pivots. All $104329$ first-cutoff kernel coefficients $(Z^{\top}J_{32}Z)_{ij}$ are positive, with exact minimum $2$; the sum of all ordered absolute weighted costs satisfies $0.93801341<b^{\top}J_{32}b<0.93801342$.

Put $\Delta=\Lambda_--\Lambda_+\succeq0$, with $z_i$ column $i$ of $Z$. Centered polarization, retaining diagonal uncertainty, gives

$$
(Z^{\top}\Lambda Z)_{ij}\ge
\frac{z_i^{\top}(\Lambda_++\Lambda_-)z_j
-\sqrt{(z_i^{\top}\Delta z_i)(z_j^{\top}\Delta z_j)}}2
>1.89461587.
$$

All $104329$ strict lower bounds hold, without assuming entrywise positivity of $Z$. Thus $H=Z^{\top}\Lambda Z$ is entrywise positive, $e^{\top}\Lambda e\le b^{\top}\Lambda b$, and both endpoints attain equality. The average complete error at the two endpoints for any center $y$ is $(y-\Lambda\widehat q)^{\top}A(y-\Lambda\widehat q)+b^{\top}\Lambda b$. Both error classes therefore have the same unique minimax center $\Lambda\widehat q$ and common optimal value satisfying

$$
0.91216904<b^{\top}\Lambda b<0.91223090.
$$

Prescribed cutoff centers also carry displacement, which needs separate control.

## The finite-cutoff worst endpoint and the infinite tail {#sec-appm-nyman-s32-all-cutoffs}

For all $992$ integers $32\le M\le1023$, put $g_M=Z^{\top}(J_M-\Lambda)\widehat q$. The same polarization gives

$$
(g_M)_i\ge z_i^{\top}\left(y_M-\frac{\Lambda_++\Lambda_-}{2}\widehat q\right)
-\frac12\sqrt{(z_i^{\top}\Delta z_i)(\widehat q^{\top}\Delta\widehat q)}>0.
$$

All $320416$ signs are positive. Expanding $\mathcal F_M(Z\eta)$ gives linear term $-2g_M^{\top}\eta$, quadratic term $\eta^{\top}H\eta$, and the complete center-displacement constant. Entrywise positivity bounds both terms simultaneously by their values at $\eta=-\omega$; the coherent choice $\epsilon=-D$ realizes that endpoint. Hence throughout the finite range

$$
\max_{e\in\mathcal B}\mathcal F_M(e)
=\sup_{e\in\mathcal C}\mathcal F_M(e)=\mathcal F_M(-b).
$$

Using the complete upper expression $y_M^{\top}A_+y_M-2y_M^{\top}(\widehat q-b)+(\widehat q-b)^{\top}\Lambda_-(\widehat q-b)$, the maximum of all finite upper bounds occurs at $M=32$, with

$$
\begin{aligned}
0.99676252&<\mathcal F_{32}(-b)<0.99694143,\\
0.87268018&<\mathcal F_{32}(b)<0.87309281.
\end{aligned}
$$

Every finite entry is checked; no error monotonicity is assumed. For all $M\ge T=1024$, define the positive self-adjoint operator $B_M=A^{1/2}(J_M-\Lambda)A^{1/2}$. Inverse order gives $0\preceq B_M\preceq B_T$, with spectrum in $[0,\tau]$, where $\tau=\operatorname{Tr}(A_+J_T)-31$. Spectral calculus for this single self-adjoint operator gives $B_M^2\preceq\tau B_M$, hence

$$
\lVert V(J_M-\Lambda)\widehat q\rVert^2
\le\tau\widehat q^{\top}(J_T-\Lambda_+)\widehat q.
$$

This does not square an order inequality between noncommuting matrices. Also, $\lVert V\Lambda e\rVert^2\le b^{\top}\Lambda_-b$ holds on the whole box. The full-vector triangle inequality therefore covers every mixed term. Outward computation and rational comparisons give

$$
\begin{aligned}
\tau&<\frac{31602529251}{50000000000},\\
\widehat q^{\top}(J_T-\Lambda_+)\widehat q&<\frac{896715149}{10^{12}},\\
b^{\top}\Lambda_-b&<\frac{456115446777}{5\cdot10^{11}}.
\end{aligned}
$$

Take $h=5951729447/(25\cdot10^{10})$ and $w=955107791589/10^{12}$. Exact rational comparison proves that $h^2$ exceeds the product of the first two rational upper bounds, and $w^2$ exceeds the third. Therefore

$$
\mathcal F_M(e)<(h+w)^2
=\frac{958274008234656371728129}{10^{24}}
<0.95827402<0.99694143
\quad(M\ge1024,\ e\in\mathcal B).
$$

Combining the finite range with the infinite tail yields

$$
\sup_{e\in\mathcal C}\mathcal F_M(e)
\le\max_{e\in\mathcal B}\mathcal F_M(e)<0.99694143<1
\quad(M\in\mathbb Z,\ M\ge32).
$$

This includes actual moment error. Every finite-table upper bound for $M\ge33$ is below $0.97840209$, whereas $\mathcal F_{32}(-b)>0.99676252$; the infinite-tail bound is smaller still. Thus the global robust worst error over all native cutoffs is attained precisely at $M=32$, $\epsilon=-D$. This locates the worst case of the prescribed error classes, not the maximizing cutoff for actual arithmetic error; no displacement sign or maximizing endpoint is required in the infinite tail.

**Evidence scope.** Exact reconstruction covers all $62$ component moments, $323$ positive masses and $104329$ ordered weighted kernel costs. Before reading producer outputs, independent replay reconstructs every component moment by quadrature of unexpanded factors, then recomputes native phases, every limiting-kernel sign, $320416$ finite displacement signs and all $992$ endpoint intervals. Both finite paths use native-cell Sherman–Morrison updates; the producer checks the final inverse against a fresh exact Gram, and the independent path does so at $512,1024$. Independent mass replay applies an exact binomial transform to producer width power moments; independent integration of every mass is not claimed. Both numerical paths share flint/Arb, rather than independent numerical kernels or Lean replay.

This certificate covers only the fixed $\Phi_{31}$ order $126$ and $\Phi_{32}$ order $1$. Higher orders change the midpoint, so this conclusion does not transfer automatically. It asserts no nesting of error boxes across dimensions, minimum order, growing-dimensional density, independent RH proof, zero simplicity or Hecke/Dedekind/Artin GRH. The original thirty-one-function certificate and every lower-dimensional midpoint-specific bound retain their own inputs and scope.

## Thirty-three functions: the new width changes the attainable threshold {#sec-appm-nyman-s33-envelope}

Retain every factor in the table, $\Phi_{31}$ order $126$, $\Phi_{32}$ order $1$ and both quadrature factors, adding only a first-order reciprocal for $\Phi_{33}$ with parameters $c=1,C=3$. This section redefines $S,Q,V,A,\widehat q,b,Z,\omega$ for the thirty-three-function construction; no thirty-two-function midpoint or error box is substituted. The exact identity

$$
(1+x+x^2)\Phi_{33}(x)=1+x^{11}+x^{22}
$$

gives $1/3\le\Phi_{33}(x)\le1$ on $0\le x\le1$: the numerator is at least $1$, the denominator at most $3$, and $x^{11}\le x$, $x^{22}\le x^2$. Consequently,

$$
\begin{aligned}
z_{33}&=1-\Phi_{33}\in[0,2/3],&
h_{33}^-&=1+z_{33},&
h_{33}^+&=1+z_{33}+3z_{33}^2,\\
\Phi_{33}h_{33}^-&=1-z_{33}^2,&
\Phi_{33}h_{33}^+-1&=(3\Phi_{33}-1)z_{33}^2\ge0.
\end{aligned}
$$

These are analytic bounds on the whole interval. All reciprocal factors are positive; the inherited signed $\Phi_{30}$ variable and eighth-power remainder remain intact. Take

$$
S=S_{32}\Phi_{33}=\prod_{d=2}^{33}\Phi_d,\qquad
Q_k=R_kS/P_k\quad(2\le k\le33).
$$

Every quotient remains a polynomial, $\deg S=343$, $\deg Q_k=342$, and $S(1)=144403552893600$. The complete reciprocal products $H^-,H^+$ have degrees $10689,11032$. With these products redefine $L=k_-H^-(t^4)$, $U=k_+H^+(t^4)$, $m=(U+L)/2$ and $D=(U-L)/2$; the convexity and quadrature argument above gives $L\le K(t^4)/S(t^4)\le U$, with $D\ge0,D(0)=1/16$. The degrees of $m,D$ are $44143$, and the largest component integrand degree is $45514$.

In the same real $L^2(0,\infty)$, $V$ now has $32$ columns $\rho_k-\rho_1/k$. The same cell integration, positive residue series and Tonelli argument give the actual target column by column:

$$
\begin{aligned}
q&=V^*\rho_1=\int_0^1Q(x)K(x)/S(x)\,dx,\\
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\
\beta_i(x)&=\binom{342}{i}x^i(1-x)^{342-i},&
Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0
\quad(0\le i\le342),&b&=Z\omega.
\end{aligned}
$$

Reconstruct all $64$ component moments, $343$ midpoint and width power moments each, and $343$ positive masses, retaining the $4t^3$ Jacobian. Exact middle convolution and the binomial transform give zero residual in $b=Z\omega$. Put

$$
\begin{aligned}
\mathcal B_{33}&=\{Z\eta:|\eta_i|\le\omega_i\},\\
\mathcal C_{33}&=\left\{\int_0^1 4t^3\epsilon(t)Q(t^4)\,dt:
\epsilon\text{ real measurable},\ |\epsilon|\le D\text{ a.e.}\right\}.
\end{aligned}
$$

Nonnegative Bernstein basis functions and the enclosure prove $q-\widehat q\in\mathcal C_{33}\subseteq\mathcal B_{33}$; continuity and $D(0)>0$ prove strict positivity of every mass. Coherent errors $\epsilon=\pm D$ realize $\pm b\in\mathcal C_{33}$. These are admissible synthetic envelope errors, not actual moment error, and do not require independently selectable reciprocal-factor errors.

## The cutoff kernel changes sign, but the actual inverse kernel fixes the exact obstruction {#sec-appm-nyman-s33-minimax}

Put $v_j=((j\bmod k)/k)_{k=2}^{33}$, $A_M=\sum_{j=1}^{M-1}v_jv_j^{\top}/[j(j+1)]$ and $A=V^*V=\lim_M A_M$. The first $32$ residue rows have determinant $+1/33$, so positive integer cutoffs are positive definite exactly when $M\ge33$. Write $\Lambda=A^{-1}$, $J_M=A_M^{-1}$ and $y_M=J_M\widehat q$. Directions retain the affine arithmetic normalization $\sum_kc_k/k=1$. At any center $y\in\mathbb R^{32}$ retain the complete squared direction error

$$
\begin{aligned}
\mathcal F_y(e)&=y^{\top}Ay-2y^{\top}(\widehat q+e)
+(\widehat q+e)^{\top}\Lambda(\widehat q+e)\\
&=\lVert V(y-\Lambda\widehat q-\Lambda e)\rVert^2.
\end{aligned}
$$

Only when $e=q-\widehat q$ is the comparator direction the actual affine minimizer; uncertainty energy alone cannot replace this complete expression.

At $N=4096$, recompute all $528$ unordered residue pairs and $1024$ ordered terminal-zero checks, with maximum pair period $1056$. Retain the boundary term in finite Abel summation before taking the terminal limit. Entrywise phase bounds and symmetric absolute row sums give

$$
\begin{aligned}
R_N&=\frac{18224868917093819}{146695672780800},&
A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,\\
A_-&\preceq A\preceq A_+,&
\Lambda_+&=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-.
\end{aligned}
$$

Here $\mu$ uses the same residue-mean formula in this dimension; each bounding matrix has $32$ positive outward LDL pivots. Exactly $688$ of the $117649$ ordered first-cutoff kernel coefficients $(Z^{\top}J_{33}Z)_{ij}$ are negative, with no zeros. Hence

$$
\sum_{i,j}|(Z^{\top}J_{33}Z)_{ij}|\omega_i\omega_j
>b^{\top}J_{33}b.
$$

Cutoff-kernel positivity in thirty-two functions does not transfer across dimensions, and the absolute weighted cost cannot here be replaced by coherent energy. The actual inverse kernel has a different sign pattern. Put $\Delta=\Lambda_--\Lambda_+\succeq0$ and $d_i=z_i^{\top}\Delta z_i$, with $z_i$ a column of $Z$. For all $117649$ ordered entries, centered inverse-interval polarization gives

$$
H_{ij}:=(Z^{\top}\Lambda Z)_{ij}
\ge\frac{z_i^{\top}(\Lambda_++\Lambda_-)z_j-\sqrt{d_id_j}}2
>1.89739364>0.
$$

No entrywise positivity of $Z$ is assumed. At $y_*=\Lambda\widehat q$,
$\mathcal F_{y_*}(Z\eta)=\eta^{\top}H\eta\le\omega^{\top}H\omega=b^{\top}\Lambda b$, with equality at both coherent endpoints. At every center,

$$
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2
=\lVert V(y-\Lambda\widehat q)\rVert^2+b^{\top}\Lambda b.
$$

Since $A$ is positive definite, both error classes have the same unique minimax center $y_*$. The complete conclusion is

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_{33}}\mathcal F_y(e)
&=\min_y\sup_{e\in\mathcal C_{33}}\mathcal F_y(e)
=E_{33}:=b^{\top}\Lambda b,\\
1.14379593&<E_{33}<1.14388741.
\end{aligned}
$$

The numerical enclosure follows from $b^{\top}\Lambda_+b\le E_{33}\le b^{\top}\Lambda_-b$. Thus every center, including every prescribed $y_M$ for integer $M\ge33$, has at least one coherent endpoint whose complete squared error exceeds $1$. Increasing the cutoff cannot repair an enclosure obstruction already present at the optimal center.

**The complete first-cutoff worst error.** At $M=33$, centered-polarization lower bounds for all $343$ displacement coefficients $g_i=z_i^{\top}(J_{33}-\Lambda)\widehat q$ exceed $0.01918022$. The full expansion has linear term $-2g^{\top}\eta$, quadratic term $\eta^{\top}H\eta$ and the center-displacement constant; every term is bounded by its value at $\eta=-\omega$. Therefore

$$
\max_{e\in\mathcal B_{33}}\mathcal F_{y_{33}}(e)
=\sup_{e\in\mathcal C_{33}}\mathcal F_{y_{33}}(e)
=\mathcal F_{y_{33}}(-b).
$$

Put $u_\pm=\widehat q\pm b$. The complete lower and upper expressions are respectively $y_{33}^{\top}A_-y_{33}-2y_{33}^{\top}u_\pm+u_\pm^{\top}\Lambda_+u_\pm$ and $y_{33}^{\top}A_+y_{33}-2y_{33}^{\top}u_\pm+u_\pm^{\top}\Lambda_-u_\pm$, yielding

$$
\begin{aligned}
1.23310702&<\mathcal F_{y_{33}}(-b)<1.23334902,\\
1.09572233&<\mathcal F_{y_{33}}(b)<1.09631313.
\end{aligned}
$$

Every diagonal, mixed and center-displacement term is retained. No maximizing endpoint at larger cutoffs or error monotonicity is asserted.

**Evidence and scope.** Exact rational reconstruction and outward interval arithmetic cover every moment, mass, ordered weighted kernel cost, actual inverse-kernel sign and first-cutoff displacement. Before reading producer outputs, independent replay reconstructs all $64$ component moments by integrating unexpanded factors, then independently checks every sign and complete endpoint interval. The $343$ masses are reconstructed from producer width power moments by a finite-difference triangle; independent mass integration is not claimed. Both paths share flint/Arb, so they are not independent numerical kernels or Lean verification. This is a **manual derivation, not formalized in Lean**.

The obstruction concerns fixed $\Phi_{31}$ order $126$, $\Phi_{32}$ order $1$ and $\Phi_{33}$ order $1$, $c=1,C=3$; it is not a lower bound on actual arithmetic error. A finer $\Phi_{33}$ reciprocal requires its own reconstructed midpoint and error class; the cubic refinement below supplies them before testing its prescribed cutoff center. The thirty-two-function all-cutoff bound $0.99694143$ and every preceding bound retain their own validity. No nesting of error boxes across dimensions, failure of the route, growing-dimensional density, independent RH proof, zero simplicity or Hecke/Dedekind/Artin GRH follows from this obstruction.

## Cubic refinement: repairing the optimal center still leaves a first-cutoff obstruction {#sec-appm-nyman-s33-cubic-cutoff}

The first-order obstruction comes from the width of the entire error class. Raise only the $\Phi_{33}$ reciprocal order from $1$ to $3$, retaining $c=1,C=3$, $\Phi_{31}$ order $126$, $\Phi_{32}$ order $1$, every inherited factor and both quadrature factors. Write $z=z_{33}\in[0,2/3]$. The new endpoints are

$$
\begin{aligned}
h_{33,3}^-&=1+z+z^2+z^3,&h_{33,3}^+&=h_{33,3}^-+3z^4,\\
\Phi_{33}h_{33,3}^-&=1-z^4,&
\Phi_{33}h_{33,3}^+-1&=(3\Phi_{33}-1)z^4\ge0,\\
h_{33,3}^--h_{33}^-&=z^2(1+z)\ge0,&
h_{33}^+-h_{33,3}^+&=z^2(1+z)(2-3z)\ge0.
\end{aligned}
$$

Thus the positive reciprocal endpoints nest on the whole interval. Multiplication by the other positive factors also nests the scalar enclosures; it does not preserve the midpoint or transfer the old center's complete error.

Use superscript $(3)$ for the new products and their redefined $L,U,m,D,\widehat q,b,\omega,\mathcal B,\mathcal C$. The native geometry $S,Q,V,A,Z,\Lambda,J_M$ is unchanged; $H^{-,(3)},H^{+,(3)}$ now have degrees $10729,11072$, the degrees of $m^{(3)},D^{(3)}$ are $44303$, and the largest component integrand degree is $45674$. Retain the full Jacobian and reconstruct

$$
\begin{aligned}
\widehat q^{(3)}&=\int_0^1 4t^3m^{(3)}(t)Q(t^4)\,dt,&
b^{(3)}&=\int_0^1 4t^3D^{(3)}(t)Q(t^4)\,dt,\\
\omega_i^{(3)}&=\int_0^1 4t^3D^{(3)}(t)\beta_i(t^4)\,dt>0,&
b^{(3)}&=Z\omega^{(3)}.
\end{aligned}
$$

This includes all $64$ component moments, $343$ midpoint and width power moments each, and $343$ positive masses; continuity of $D^{(3)}$ and $D^{(3)}(0)=1/16$ make every mass strictly positive. Define the new classes by $\mathcal B_{33}^{(3)}=\{Z\eta:|\eta_i|\le\omega_i^{(3)}\}$ and the integral image $\mathcal C_{33}^{(3)}$ of a common measurable scalar error $|\epsilon|\le D^{(3)}$. Thus $q-\widehat q^{(3)}\in\mathcal C_{33}^{(3)}\subseteq\mathcal B_{33}^{(3)}$, and both $\pm b^{(3)}$ arise from the common scalar error $\epsilon=\pm D^{(3)}$.

**Exact repair at the optimal center.** Let $\mathcal F_y^{(3)}$ be the complete error formula with $\widehat q$ replaced by $\widehat q^{(3)}$. The actual inverse kernel $H=Z^{\top}\Lambda Z$ is unchanged, with all $117649$ entries still strictly above $1.89739364$. The preceding positive-kernel estimate and endpoint-average identity give

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_{33}^{(3)}}\mathcal F_y^{(3)}(e)
&=\min_y\sup_{e\in\mathcal C_{33}^{(3)}}\mathcal F_y^{(3)}(e)
=E^{(3)}:=(b^{(3)})^{\top}\Lambda b^{(3)},\\
0.96202522&<E^{(3)}<0.96210327<1.
\end{aligned}
$$

The unique optimal center is $y_*^{(3)}=\Lambda\widehat q^{(3)}$. Both coherent endpoints attain the bound there; every other center strictly increases their average by $\lVert V(y-y_*^{(3)})\rVert^2$. The numerical enclosure bounds the energy using $\Lambda_+\preceq\Lambda\preceq\Lambda_-$.

**The prescribed first-cutoff center is still obstructed.** Put $y_M^{(3)}=J_M\widehat q^{(3)}$ and $\mathcal F_M^{(3)}=\mathcal F_{y_M^{(3)}}^{(3)}$. Recompute all $117649$ ordered weighted absolute costs; the cutoff kernel still has $688$ negative entries, so their sum remains strictly greater than $(b^{(3)})^{\top}J_{33}b^{(3)}$. The maximizing endpoint instead uses the actual inverse kernel $H$ and the new displacement coefficients

$$
\begin{aligned}
g_i^{(3)}&=z_i^{\top}(J_{33}-\Lambda)\widehat q^{(3)},\\
g_i^{(3)}&\ge z_i^{\top}\left(J_{33}-\frac{\Lambda_++\Lambda_-}{2}\right)\widehat q^{(3)}
-\frac{\sqrt{d_i(\widehat q^{(3)})^{\top}\Delta\widehat q^{(3)}}}{2}>0.
\end{aligned}
$$

Here $\Delta,d_i$ retain their definitions in the inverse-interval polarization formula; all $343$ strict signs are checked afresh. Consequently, the complete expansion

$$
\mathcal F_{33}^{(3)}(Z\eta)=\mathcal F_{33}^{(3)}(0)
-2(g^{(3)})^{\top}\eta+\eta^{\top}H\eta
\le\mathcal F_{33}^{(3)}(-b^{(3)})
$$

attains equality at $\eta=-\omega^{(3)}$. This endpoint belongs to the common scalar class. Put $u_\pm^{(3)}=\widehat q^{(3)}\pm b^{(3)}$. Retain the complete center displacement and mixed terms, evaluating the lower expression $(y_{33}^{(3)})^{\top}A_-y_{33}^{(3)}-2(y_{33}^{(3)})^{\top}u_\pm^{(3)}+(u_\pm^{(3)})^{\top}\Lambda_+u_\pm^{(3)}$ and upper expression $(y_{33}^{(3)})^{\top}A_+y_{33}^{(3)}-2(y_{33}^{(3)})^{\top}u_\pm^{(3)}+(u_\pm^{(3)})^{\top}\Lambda_-u_\pm^{(3)}$. This gives

$$
\begin{aligned}
\max_{e\in\mathcal B_{33}^{(3)}}\mathcal F_{33}^{(3)}(e)
&=\sup_{e\in\mathcal C_{33}^{(3)}}\mathcal F_{33}^{(3)}(e)
=\mathcal F_{33}^{(3)}(-b^{(3)}),\\
1.03820563&<\mathcal F_{33}^{(3)}(-b^{(3)})<1.03840999,\\
0.92158051&<\mathcal F_{33}^{(3)}(b^{(3)})<0.92208069.
\end{aligned}
$$

The positive coherent endpoint lies below one, but the maximum over the whole box and common scalar class exceeds one. Repairing the optimal center and repairing the current cutoff center are different conclusions.

**The least sufficient cutoff for the fixed cubic enclosure.** In finite dimensions, $A_M\to A\succ0$ implies $J_M\to\Lambda$. Put $d_M=\lVert V(J_M-\Lambda)\widehat q^{(3)}\rVert^2\to0$. The positive-kernel bound gives $\lVert V\Lambda e\rVert^2\le E^{(3)}$ throughout the box, so the triangle inequality yields

$$
\sup_{e\in\mathcal B_{33}^{(3)}}\mathcal F_M^{(3)}(e)
\le\left(\sqrt{d_M}+\sqrt{E^{(3)}}\right)^2.
$$

Since $E^{(3)}<1$, this first proves eventual success qualitatively. Retaining the same midpoint, every mass and every mixed term determines the least sufficient integer cutoff: exactly $55$.

First consider the finite range $33\le M\le2047$. Put $g_{M,i}^{(3)}=z_i^{\top}(J_M-\Lambda)\widehat q^{(3)}$. The same native $N=4096$ Gram enclosure and centered polarization give, entry by entry,

$$
g_{M,i}^{(3)}\ge z_i^{\top}\left(y_M^{(3)}-
\frac{\Lambda_++\Lambda_-}{2}\widehat q^{(3)}\right)
-\frac12\sqrt{d_i(\widehat q^{(3)})^{\top}\Delta\widehat q^{(3)}}>0.
$$

All $691145$ signs at all $2015$ cutoffs are positive. Together with entrywise positivity of the actual inverse kernel $H$, this makes $\eta=-\omega^{(3)}$ attain the bounds on both the linear and quadratic terms of the complete expansion. Hence

$$
\max_{e\in\mathcal B_{33}^{(3)}}\mathcal F_M^{(3)}(e)
=\sup_{e\in\mathcal C_{33}^{(3)}}\mathcal F_M^{(3)}(e)
=\mathcal F_M^{(3)}(-b^{(3)})
\quad(33\le M\le2047).
$$

Replace $y_{33}^{(3)}$ by $y_M^{(3)}$ in the preceding complete endpoint bounds and evaluate each finite row. Every negative-endpoint lower bound for $33\le M\le54$ strictly exceeds $1.00183012$; every whole-box upper bound for $55\le M\le2047$ is strictly below $0.99947485$. In particular,

$$
\begin{aligned}
1.00183012&<\mathcal F_{54}^{(3)}(-b^{(3)})<1.00198590,\\
0.99932503&<\mathcal F_{55}^{(3)}(-b^{(3)})<0.99947485.
\end{aligned}
$$

These finite decimals are exact rational bounds. The largest computed upper bound occurs at $55$, but adjacent intervals may overlap, so this does not identify the exact maximizing cutoff. Nor may cutoff monotonicity be assumed: already

$$
\mathcal F_{35}^{(3)}(-b^{(3)})<1.02835417
<1.02857328<\mathcal F_{36}^{(3)}(-b^{(3)}).
$$

For the infinite tail, take $T=2048$. Define $B_M=A^{1/2}(J_M-\Lambda)A^{1/2}$. Inverse order gives $0\preceq B_M\preceq B_T$, with $\operatorname{Tr}(B_T)\le\tau:=\operatorname{Tr}(A_+J_T)-32$. Spectral calculus for this single positive self-adjoint operator gives $B_M^2\preceq\tau B_M$. Substituting $r=A^{-1/2}\widehat q^{(3)}$ yields

$$
\begin{aligned}
d_M&=r^{\top}B_M^2r
\le\tau(\widehat q^{(3)})^{\top}(J_M-\Lambda)\widehat q^{(3)}\\
&\le\tau(\widehat q^{(3)})^{\top}(J_T-\Lambda_+)\widehat q^{(3)}.
\end{aligned}
$$

No order inequality between noncommuting matrices is squared. Outward computation gives

$$
\begin{aligned}
\tau&<\frac{3718887719}{10^{10}},\\
(\widehat q^{(3)})^{\top}(J_T-\Lambda_+)\widehat q^{(3)}
&<\frac{471018237}{10^{12}},\\
(b^{(3)})^{\top}\Lambda_-b^{(3)}&<\frac{601314543}{625000000}.
\end{aligned}
$$

Take $h=66175221/(5\cdot10^9)$ and $w=4904343149/(5\cdot10^9)$. Exact rational comparisons show that $h^2$ exceeds the product of the first two bounds and $w^2$ exceeds the third. The positive-kernel bound controls the width energy throughout the box, and the full-vector triangle inequality retains every mixed term. Therefore

$$
\mathcal F_M^{(3)}(e)<(h+w)^2
=\frac{247060528665074569}{250000000000000000}
<0.98824212<0.99947485
\quad(M\ge2048,\ e\in\mathcal B_{33}^{(3)}).
$$

Combining the finite table and infinite tail gives, for every integer $M\ge33$,

$$
\begin{aligned}
\max_{e\in\mathcal B_{33}^{(3)}}\mathcal F_M^{(3)}(e)<1
&\quad\Longleftrightarrow\quad M\ge55,\\
\sup_{e\in\mathcal C_{33}^{(3)}}\mathcal F_M^{(3)}(e)<1
&\quad\Longleftrightarrow\quad M\ge55.
\end{aligned}
$$

At every $M\ge55$, the complete squared error is uniformly below $0.99947485$, including the actual moment error. At every smaller invertible cutoff, the coherent negative endpoint belongs to the same scalar class. Thus $55$ is the least sufficient cutoff for both prescribed robust guarantees. The tail requires no displacement signs, maximizing endpoint or error monotonicity.

These are **manual derivations, not formalized in Lean**. Independent review of the cubic enclosure first reconstructs all $64$ component moments by integrating unexpanded factors, then checks the native geometry, inverse-kernel and new displacement signs, every ordered weighted cost and complete first-endpoint bounds; the $343$ masses are reconstructed from producer power moments by finite differences, without independent integration. Larger cutoffs reuse these exact moments and masses: one path uses $384$-bit outward balls and exact Gram inverse updates, while a second algorithm by the same researcher uses $512$-bit native cell accumulation and a fresh inverse at every cutoff, rechecking all $1024$ phase sums, $117649$ actual-kernel signs, $691145$ displacement signs and finite endpoint rows. A separate independent logical and transcription review reconstructs neither Grams nor moments. The numerical paths share flint/Arb and are not independent numerical kernels or Lean replay.

Minimality concerns only these two error guarantees for the fixed cubic enclosure and prescribed cutoff centers; synthetic endpoints are not lower bounds on actual arithmetic error. No minimum sufficient order, growing-dimensional density, independent RH proof, zero simplicity or Hecke/Dedekind/Artin GRH is claimed. The preceding first-order obstruction and all lower-dimensional bounds retain their own midpoints and scope.

## Thirty-four functions: exact minimax after the inverse kernel changes sign {#sec-appm-nyman-s34-signed-minimax}

Entrywise positivity is sufficient for coherent endpoints to be worst, but it is not necessary. Adding the thirty-fourth function makes some Bernstein directions form obtuse angles in the actual inverse Gram metric. Flipping one sign may increase that pair's energy while losing positive pairings with other directions. A positive weighted star accounts for every gain and loss below, proving that no sign cut exceeds the coherent endpoints. Everything that follows is a **manual derivation, not formalized in Lean**.

Retain every inherited factor in the table, order $126$ for $\Phi_{31}$, order $1$ for $\Phi_{32}$, the cubic enclosure for $\Phi_{33}$, and both quadrature factors. Add only the first-order reciprocal of $\Phi_{34}$ with $c=1,C=2$. All objects in this section are redefined in the thirty-four-function space; no old midpoint is substituted. The new factor satisfies

$$
\begin{aligned}
(1+x)\Phi_{34}(x)&=1+x^{17},&\tfrac12&\le\Phi_{34}(x)\le1,\\
z_{34}&=1-\Phi_{34}\in[0,1/2],&h_{34}^-&=1+z_{34},\\
h_{34}^+&=1+z_{34}+2z_{34}^2,\\
\Phi_{34}h_{34}^-&=1-z_{34}^2,&
\Phi_{34}h_{34}^+-1&=(2\Phi_{34}-1)z_{34}^2\ge0.
\end{aligned}
$$

The factor bounds follow from $1+x^{17}\ge1$, $1+x\le2$, and $x^{17}\le x$. Thus the two positive polynomials enclose the reciprocal. Set

$$
S=\prod_{d=2}^{34}\Phi_d,\qquad Q_k=R_kS/P_k\quad(2\le k\le34).
$$

Every quotient is polynomial, $\deg S=359$, $\deg Q_k=358$, and $S(1)=144403552893600$. The complete reciprocal products $H^-,H^+$ have degrees $10745,11104$; the inherited signed $\Phi_{30}$ variable and eighth-power remainder remain intact. Using the explicitly defined $k_-,k_+$ above, redefine

$$
\begin{aligned}
L(t)&=k_-(t)H^-(t^4),&U(t)&=k_+(t)H^+(t^4),\\
m&=(U+L)/2,&D&=(U-L)/2,\\
L(t)&\le K(t^4)/S(t^4)\le U(t),&D(0)&=1/16.
\end{aligned}
$$

The same convexity, quadrature, and positive reciprocal-product argument proves the enclosure and $D\ge0$. The degrees of $m,D$ are $44431$, and the largest component integrand degree is $45866$. Reconstruct all $66$ component moments and $359$ masses using this dimension's $Q$:

$$
\begin{aligned}
\widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&
b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\
\beta_i(x)&=\binom{358}{i}x^i(1-x)^{358-i},&Q&=Z\beta,\\
\omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le358),&b&=Z\omega.
\end{aligned}
$$

Every integral retains the full Jacobian. Positivity of the masses follows from continuity, $D(0)>0$, and positivity of the Bernstein basis in the interior; $b=Z\omega$ follows by linearity, with zero residual in the exact rational reconstruction.

Let $\mathcal B_{34}=\{Z\eta:|\eta_i|\le\omega_i\}$, and let $\mathcal C_{34}$ consist of the integrals $\int_0^1 4t^3\epsilon(t)Q(t^4)\,dt$ for real measurable $|\epsilon|\le D$ almost everywhere. The same nonnegative-weight argument gives

$$
q-\widehat q\in\mathcal C_{34}\subseteq\mathcal B_{34},
\qquad\pm b\in\mathcal C_{34}\quad(\epsilon=\pm D).
$$

Here $q=V^*\rho_1=\int_0^1Q(x)K(x)/S(x)\,dx$, and the $33$ columns of $V$ remain $\rho_k-\rho_1/k$ in real $L^2(0,\infty)$. The cell-integral and Tonelli proof applies column by column; the target has not been replaced by an indicator function. The common scalar class does not allow independent choices of reciprocal-factor errors.

### Native inverse bounds and every sign

Put $v_j=((j\bmod k)/k)_{k=2}^{34}$, $A_M=\sum_{j=1}^{M-1}v_jv_j^{\top}/[j(j+1)]$, and $A=V^*V$. The first $33$ residue rows have determinant $1/34$, so $A_M$ is positive definite precisely for integer $M\ge34$. Write $\Lambda=A^{-1}$, $J_M=A_M^{-1}$, and $y_M=J_M\widehat q$. For any center $y\in\mathbb R^{33}$, the complete error remains

$$
\begin{aligned}
\mathcal F_y(e)&=y^{\top}Ay-2y^{\top}(\widehat q+e)
+(\widehat q+e)^{\top}\Lambda(\widehat q+e)\\
&=\lVert V(y-\Lambda\widehat q-\Lambda e)\rVert^2.
\end{aligned}
$$

The direction's arithmetic constraint is $\sum_kc_k/k=1$, not a unit Hilbert norm. Only at $e=q-\widehat q$ is the reference direction the actual affine minimum direction.

At $N=4096$, reconstruct all $1089$ ordered phase prefixes. The largest pair period is $1122$, and every centered full-period sum is zero. Use this dimension's mean matrix and largest row sum of radii:

$$
\begin{aligned}
\mu_{kl}&=\frac{(k-1)(l-1)}{4kl}+\frac{\gcd(k,l)^2-1}{12kl},&
R_N&=\frac{19166256037825019}{146695672780800},\\
A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,&A_-&\preceq A\preceq A_+,\\
\Lambda_+&=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-.
\end{aligned}
$$

Explicitly, put $a_j=(v_j)_k(v_j)_l-\mu_{kl}$, $P_j=\sum_{r=N}^ja_r$, and $w_j=1/[j(j+1)]$. Finite Abel summation gives $\sum_{j=N}^Ta_jw_j=P_Tw_T+\sum_{j=N}^{T-1}P_j(w_j-w_{j+1})$. The periodic prefixes are bounded, so the finite boundary term vanishes in the limit, and the tail error is at most the pair's prefix radius divided by $N(N+1)$; the constant tail is exactly $\mu_{kl}/N$. Symmetric absolute row sums prove the matrix enclosure. Each endpoint has $33$ outward-certified positive LDL pivots, proving invertibility and the displayed inverse order.

Set $C_0=(\Lambda_++\Lambda_-)/2$, $\Delta=\Lambda_--\Lambda_+$, and let $z_i$ be column $i$ of $Z$. The centered bilinear bound gives

$$
\begin{aligned}
H&=Z^{\top}\Lambda Z,\\
\ell_{ij}&=z_i^{\top}C_0z_j-\tfrac12\sqrt{(z_i^{\top}\Delta z_i)(z_j^{\top}\Delta z_j)}
\le H_{ij}\\
&\le z_i^{\top}C_0z_j+\tfrac12\sqrt{(z_i^{\top}\Delta z_i)(z_j^{\top}\Delta z_j)}.
\end{aligned}
$$

This follows from $-\Delta/2\preceq\Lambda-C_0\preceq\Delta/2$, congruence on the range of $\Delta$, and Cauchy--Schwarz. It does not square an order inequality between noncommuting matrices.

Among all $128881$ ordered entry intervals, $128733$ are strictly positive, $132$ strictly negative, and $16$ have signs unresolved by this enclosure. An unresolved sign is not a zero; increasing floating-point precision alone cannot remove the width of these Gram bounds. The first-cutoff kernel $Z^{\top}J_{34}Z$ has exactly $1268$ negative entries and no zero entries; its complete weighted absolute cost strictly exceeds $b^{\top}J_{34}b$. Both actual and cutoff inverse kernels have lost entrywise positivity while remaining positive semidefinite.

### A weighted star cut replaces entrywise positivity

Choose Bernstein hub index $h=327$, counting from zero. All $358$ bounds $\ell_{ih}$ with $i\ne h$ are positive. Set $a_{ij}=\max(0,-\ell_{ij})$; outward rational bounds prove each row inequality

$$
\sum_j a_{ij}\omega_j
<\frac{49}{1000}\ell_{ih}\omega_h
\qquad(i\ne h).
$$

All $148$ negative or unresolved ordered lower bounds contribute to the liability, with both orientations retained. To see why this suffices, put $K_{ij}=\omega_iH_{ij}\omega_j$ and $N_{ij}=\max(0,-K_{ij})$. The actual matrix $K$ is symmetric, and the displayed bounds imply $K_{ih}>\sum_jN_{ij}$. Every star connection is positive, with weight exceeding the full negative-edge liability at its vertex.

For any vertex signs $s_i\in\{-1,1\}$, let $\delta_{ij}$ be one when $s_i\ne s_j$ and zero otherwise. If two signs differ, at least one differs from the hub, so $\delta_{ij}\le\delta_{ih}+\delta_{jh}$. Count each undirected negative edge once and charge it along the paths from its endpoints to the hub. Then

$$
\sum_{i<j}K_{ij}\delta_{ij}
\ge\sum_{i\ne h}\left(K_{ih}-\sum_{j\ne h}N_{ij}\right)\delta_{ih}\ge0.
$$

Other positive edges are dropped only in this lower estimate; every mixed term remains in the original energy. Thus, for $\eta_i=s_i\omega_i$,

$$
b^{\top}\Lambda b-\eta^{\top}H\eta
=4\sum_{i<j}K_{ij}\delta_{ij}\ge0.
$$

Since $H$ is positive semidefinite, the quadratic is convex in each coordinate separately, and its box maximum occurs at a vertex. Moving interior coordinates to endpoints extends the inequality to the whole real box. Hence the exact maximum anchor energy is still $E_*=b^{\top}\Lambda b$, attained by the coherent endpoints; this conclusion does not require $H_{ij}\ge0$.

### The every-center obstruction and complete first-cutoff maximum

Both coherent endpoints belong to the common scalar class. For any center, their complete errors have average

$$
\frac{\mathcal F_y(b)+\mathcal F_y(-b)}2
=(y-\Lambda\widehat q)^{\top}A(y-\Lambda\widehat q)+E_*\ge E_*.
$$

At $y_*=\Lambda\widehat q$, the star-cut bound controls the entire box by $E_*$, with equality at both endpoints. Positive definiteness makes the endpoint average strictly larger at every other center. Therefore

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_{34}}\mathcal F_y(e)
&=\min_y\sup_{e\in\mathcal C_{34}}\mathcal F_y(e)=E_*,\\
1.03009515&<E_*<1.03018512.
\end{aligned}
$$

The unique optimal center is $y_*$, and the numerical interval follows from $b^{\top}\Lambda_+b\le E_*\le b^{\top}\Lambda_-b$. Every center has a coherent endpoint whose complete squared error exceeds $1.03009515>1$, including every invertible cutoff center, without an error-monotonicity assumption.

The first-cutoff displacement must still be evaluated. The same centered bilinear bound certifies that all $359$ coordinates of $g=Z^{\top}(J_{34}-\Lambda)\widehat q$ are positive. Throughout the box, use the star-cut bound for the quadratic term and $\eta_i\ge-\omega_i$ for the linear term to obtain

$$
\mathcal F_{34}(Z\eta)=\mathcal F_{34}(0)-2g^{\top}\eta+\eta^{\top}H\eta
\le\mathcal F_{34}(0)+2g^{\top}\omega+E_*=\mathcal F_{34}(-b).
$$

Since $-b\in\mathcal C_{34}$, the right side is both the exact box maximum and the common scalar supremum. Put $u=\widehat q-b$ and retain the identical mixed term:

$$
\begin{aligned}
y_{34}^{\top}A_-y_{34}-2y_{34}^{\top}u+u^{\top}\Lambda_+u
&\le\mathcal F_{34}(-b)\\
&\le y_{34}^{\top}A_+y_{34}-2y_{34}^{\top}u+u^{\top}\Lambda_-u,\\
1.10246206&<\mathcal F_{34}(-b)<1.10265061.
\end{aligned}
$$

### A cubic reciprocal repairs the optimal center but not the first cutoff {#sec-appm-nyman-s34-cubic}

The first-order enclosure above remains too wide even at its optimal center. Now raise only the reciprocal order for $\Phi_{34}$ from $1$ to $3$, retaining $c=1,C=2$, every inherited factor, and both quadrature factors. This narrows the error box while moving the midpoint, so the optimal and prescribed cutoff centers require separate checks. The following remains a **manual derivation, not formalized in Lean**.

Write $z=z_{34}\in[0,1/2]$. The new positive reciprocal endpoints satisfy

$$
\begin{aligned}
h_{34,3}^-&=1+z+z^2+z^3,&h_{34,3}^+&=h_{34,3}^-+2z^4,\\
\Phi_{34}h_{34,3}^-&=1-z^4,&
\Phi_{34}h_{34,3}^+-1&=(2\Phi_{34}-1)z^4\ge0,\\
h_{34,3}^--h_{34}^-&=z^2(1+z)\ge0,&
h_{34,3}^+-h_{34}^+&=z^2(2z-1)(1+z)\le0.
\end{aligned}
$$

Multiplication by the other positive factors gives $L\le L^{(3)}\le K(t^4)/S(t^4)\le U^{(3)}\le U$. Reconstruct all $66$ component moments and $359$ masses using $m^{(3)}=(U^{(3)}+L^{(3)})/2$ and $D^{(3)}=(U^{(3)}-L^{(3)})/2$. The integrals retain the $4t^3$ Jacobian, and $b^{(3)}=Z\omega^{(3)}$ holds exactly. The complete reciprocal-product degrees become $10777,11136$, the degrees of $m^{(3)},D^{(3)}$ are $44559$, and the largest component integrand degree is $45994$. We have $D^{(3)}(0)=1/16$, every mass remains strictly positive, and $0\le D^{(3)}\le D$, $\omega_i^{(3)}\le\omega_i$.

Define $\widehat q^{(3)},\mathcal B_{34}^{(3)},\mathcal C_{34}^{(3)}$ from these new objects, and write $\mathcal F_y^{(3)}$ for the complete error formula with the new midpoint replacing $\widehat q$. Then the actual error satisfies $q-\widehat q^{(3)}\in\mathcal C_{34}^{(3)}\subseteq\mathcal B_{34}^{(3)}$, and $\epsilon=\pm D^{(3)}$ realizes both coherent endpoints $\pm b^{(3)}$. The objects $S,Q,Z,A,A_\pm,\Lambda_\pm,H$ and all their sign bounds are unchanged. Smaller component widths with a signed kernel alone do not establish monotonicity of coherent energy or prescribed cutoff error.

The new masses require a new star witness. Choose hub $h=324$, counting from zero. All $358$ bounds $\ell_{ih}$ are positive, and each row satisfies

$$
\sum_j\max(0,-\ell_{ij})\omega_j^{(3)}
<\frac{52}{1000}\ell_{ih}\omega_h^{(3)}\qquad(i\ne h).
$$

All $148$ negative or unresolved ordered entries are charged, including the $16$ unresolved signs; no mixed term is removed. The preceding star-cut argument and separate convexity give the whole-box maximum anchor energy $E_*^{(3)}=(b^{(3)})^{\top}\Lambda b^{(3)}$, attained by both coherent endpoints. Their average and positive definiteness then give

$$
\begin{aligned}
\min_y\max_{e\in\mathcal B_{34}^{(3)}}\mathcal F_y^{(3)}(e)
&=\min_y\sup_{e\in\mathcal C_{34}^{(3)}}\mathcal F_y^{(3)}(e)=E_*^{(3)},\\
0.97198339&<E_*^{(3)}<0.97206889<1.
\end{aligned}
$$

The unique optimal center is $y_*^{(3)}=\Lambda\widehat q^{(3)}$. The interval again follows from the quadratic bounds using $\Lambda_+,\Lambda_-$. Thus the cubic enclosure repairs the optimal-center obstruction.

The first-cutoff center $y_{34}^{(3)}=J_{34}\widehat q^{(3)}$, however, differs from this optimal center. Re-certify that all $359$ coordinates of $g^{(3)}=Z^{\top}(J_{34}-\Lambda)\widehat q^{(3)}$ are positive. The same linear-term and star-cut estimates prove

$$
\max_{e\in\mathcal B_{34}^{(3)}}\mathcal F_{34}^{(3)}(e)
=\sup_{e\in\mathcal C_{34}^{(3)}}\mathcal F_{34}^{(3)}(e)
=\mathcal F_{34}^{(3)}(-b^{(3)}).
$$

Put $u^{(3)}=\widehat q^{(3)}-b^{(3)}$ and $y=y_{34}^{(3)}$. Retaining the new midpoint, displacement, and every mixed term gives

$$
\begin{aligned}
y^{\top}A_-y-2y^{\top}u^{(3)}+(u^{(3)})^{\top}\Lambda_+u^{(3)}
&\le\mathcal F_{34}^{(3)}(-b^{(3)})\\
&\le y^{\top}A_+y-2y^{\top}u^{(3)}+(u^{(3)})^{\top}\Lambda_-u^{(3)},\\
1.04074219&<\mathcal F_{34}^{(3)}(-b^{(3)})<1.04092020.
\end{aligned}
$$

Even the complete absolute width cost at the first cutoff is below one:

$$
\begin{aligned}
0.99468060&<(b^{(3)})^{\top}J_{34}b^{(3)}<0.99468061,\\
0.99468899&<\sum_{i,j}|(Z^{\top}J_{34}Z)_{ij}|\omega_i^{(3)}\omega_j^{(3)}
<0.99468900<1.
\end{aligned}
$$

The absolute cost strictly exceeds the coherent cutoff energy because the cutoff kernel has $1268$ negative entries. Both quantities omit the center displacement and mixed terms in the complete error, so their subunit values do not certify the whole-box guarantee at $M=34$. For this fixed enclosure, $J_M\to\Lambda$ and compactness of the error box ensure eventual success at sufficiently large cutoffs. Retaining the same midpoint, every mass, and all mixed terms determines the least sufficient integer cutoff as $83$ below.

**From finite endpoints to the sharp cutoff.** For each invertible cutoff, put $y_M^{(3)}=J_M\widehat q^{(3)}$ and write $\mathcal F_M^{(3)}=\mathcal F_{y_M^{(3)}}^{(3)}$. With the preceding $C_0,\Delta$ and the new midpoint, the component bounds are

$$
\begin{aligned}
(g_M^{(3)})_i
&=z_i^{\top}(J_M-\Lambda)\widehat q^{(3)}\\
&\ge z_i^{\top}(y_M^{(3)}-C_0\widehat q^{(3)})
-\tfrac12\sqrt{(z_i^{\top}\Delta z_i)
((\widehat q^{(3)})^{\top}\Delta\widehat q^{(3)})}>0\\
&\hspace{2em}(34\le M\le2047,\ 0\le i\le358).
\end{aligned}
$$

This retains all $723026$ displacement signs across $2014$ cutoffs. The same signed-star cut bound maximizes the quadratic term at the coherent endpoints, while the negative endpoint maximizes the linear term. Therefore

$$
\max_{e\in\mathcal B_{34}^{(3)}}\mathcal F_M^{(3)}(e)
=\sup_{e\in\mathcal C_{34}^{(3)}}\mathcal F_M^{(3)}(e)
=\mathcal F_M^{(3)}(-b^{(3)})\qquad(34\le M\le2047).
$$

Using $y=y_M^{(3)}$, the same $u^{(3)}$, and the complete endpoint quadratic gives

| Cutoff range | Strict rational bound |
| --- | --- |
| $34\le M\le81$ | $\mathcal F_M^{(3)}(-b^{(3)})>1.00012466$ |
| $M=82$ | $1.00000943<\mathcal F_{82}^{(3)}(-b^{(3)})<1.00001883$ |
| $83\le M\le2047$ | $\mathcal F_M^{(3)}(-b^{(3)})<0.99983418$ |

All cutoffs except $82$ use the original $N=4096$ bounds. Among $34\le M\le81$, the smallest computed lower bound occurs at $81$; among $83\le M\le2047$, the largest upper bound occurs at $83$. In particular,

$$
0.99967627<\mathcal F_{83}^{(3)}(-b^{(3)})<0.99983418.
$$

The original enclosure at $82$ crosses one and cannot decide success or failure. Rebuild the native Gram and every phase prefix only for this boundary, taking

$$
\begin{aligned}
N&=16384,&R_N&=\frac{386099293846670711}{3080609128396800},\\
A_{\pm,N}&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I.
\end{aligned}
$$

Each new endpoint has $33$ positive LDL pivots. The same Abel argument gives $A_{-,N}\preceq A\preceq A_{+,N}$. Replace $A_-,A_+,\Lambda_+,\Lambda_-$ in the complete endpoint expression by these new endpoints and their inverses, retaining the original $y_{82}^{(3)},u^{(3)}$, to obtain the table's interval strictly above one. This excludes $82$ without treating an overlapping interval as an obstruction. The finite table also demonstrates nonmonotonicity:

$$
\mathcal F_{35}^{(3)}(-b^{(3)})<1.03801938
<1.03816552<\mathcal F_{36}^{(3)}(-b^{(3)}).
$$

**One self-adjoint operator controls the entire infinite tail.** Set $T=2048$. For every $M\ge T$, inverse order gives $\Lambda\preceq J_M\preceq J_T$. Define

$$
\begin{aligned}
B_M&=A^{1/2}(J_M-\Lambda)A^{1/2},&0&\preceq B_M\preceq B_T,\\
\tau&=\operatorname{Tr}(A_+J_T)-33,&
\operatorname{Tr}(B_T)&\le\tau.
\end{aligned}
$$

Every eigenvalue of the single positive self-adjoint operator $B_M$ is at most $\tau$, so $B_M^2\preceq\tau B_M$. No inequality between two noncommuting matrices is squared. For $r=A^{-1/2}\widehat q^{(3)}$,

$$
\begin{aligned}
\lVert V(J_M-\Lambda)\widehat q^{(3)}\rVert^2
&=r^{\top}B_M^2r\\
&\le\tau(\widehat q^{(3)})^{\top}(J_M-\Lambda)\widehat q^{(3)}\\
&\le\tau(\widehat q^{(3)})^{\top}(J_T-\Lambda_+)\widehat q^{(3)}.
\end{aligned}
$$

Here $A_+,\Lambda_\pm$ still use the original $N=4096$ bounds. Outward arithmetic supplies strict rational witnesses

$$
\begin{aligned}
\tau&<\frac{1012748189}{2500000000},\\
(\widehat q^{(3)})^{\top}(J_T-\Lambda_+)\widehat q^{(3)}
&<\frac{1797773}{3906250000},\\
(b^{(3)})^{\top}\Lambda_-b^{(3)}&<\frac{1944137777}{2000000000}.
\end{aligned}
$$

Choose $h=1066739/78125000$ and $w=4929677699/5000000000$. Exact comparisons show that $h^2$ exceeds the product of the first two bounds and $w^2$ exceeds the third. The star-cut proof bounds $\lVert V\Lambda e\rVert^2\le(b^{(3)})^{\top}\Lambda_-b^{(3)}$ throughout the box. The full-vector triangle inequality controls every mixed term, giving

$$
\mathcal F_M^{(3)}(e)<(h+w)^2
=\frac{999179766264860401}{1000000000000000000}
<0.99917977<0.99983418<1
\quad(M\ge2048,\ e\in\mathcal B_{34}^{(3)}).
$$

Combining the finite table and infinite tail yields, for every integer $M\ge34$,

$$
\begin{aligned}
\max_{e\in\mathcal B_{34}^{(3)}}\mathcal F_M^{(3)}(e)<1
&\quad\Longleftrightarrow\quad M\ge83,\\
\sup_{e\in\mathcal C_{34}^{(3)}}\mathcal F_M^{(3)}(e)<1
&\quad\Longleftrightarrow\quad M\ge83.
\end{aligned}
$$

For every $M\ge83$, the complete squared direction error is uniformly below $0.99983418$, including at the actual moment error. Every smaller invertible cutoff has a coherent negative endpoint in the same scalar class whose complete error exceeds $1.00000943$. Thus $83$ is the least sufficient integer cutoff for this fixed enclosure, the prescribed centers, and the two robust guarantees. The tail requires no displacement signs, maximizing endpoint, or cutoff-error monotonicity. The actual direction error still differs from the full approximation residual:

$$
\lVert\rho_1-Vy_M^{(3)}\rVert^2
=\lVert\rho_1-V\Lambda q\rVert^2
+\mathcal F_M^{(3)}(q-\widehat q^{(3)}).
$$

**Evidence and scope.** Each enclosure's exact rational reconstruction retains every factor, moment, mass, and all $128881$ ordered weighted cutoff-kernel costs. For each enclosure, a second algorithm run by the same calculator reconstructs all $66$ component moments by integrating unexpanded factors before reading producer outputs, then checks phases, inverse bounds, signs, and complete endpoints. All $359$ masses are reconstructed by finite differences from the respective producer power moments; independent integration of every mass is not claimed. Every ordered cost is separately reconstructed exactly. The cubic producer's matrix bounds use $384$-bit outward balls; the star-cut replay uses $256$-bit outward balls and charges every negative and unresolved sign. A separate independent logical and rational-arithmetic review checks the star witnesses, complete endpoints, and analytic argument, without reintegrating all S34 inputs. The numerical paths share flint/Arb and are neither independent numerical kernels nor Lean replays. Strict decimal bounds are compared as exact rational numbers.

Larger cutoffs reuse these reconstructed exact moments and masses. One path uses $384$-bit outward balls and exact Gram inverse updates. A second algorithm run by the same calculator uses $512$-bit native cell accumulation and fresh inverses at every cutoff, recomputing every finite endpoint, displacement sign, and star liability. The boundary at $82$ is separately checked with an exact common-denominator rational Gram and fresh phase bounds. An independent reader audits the analytic argument, finite table, and rational witnesses without reintegrating all inputs or supplying an independent numerical kernel. The sharp cutoff remains a **manual derivation, not formalized in Lean**.

The results concern the two fixed S34 enclosures and their respective midpoints. Synthetic endpoints do not lower-bound the actual arithmetic error. The first-order every-center obstruction, cubic first-cutoff obstruction, and least sufficient cutoff $83$ do not determine the minimum reciprocal order, refute the Nyman route, or prove growing-dimensional density, an independent RH proof, zero simplicity, or Hecke/Dedekind/Artin GRH. The cubic thirty-three-function enclosure and its least sufficient cutoff $55$, together with all preceding bounds, retain their own inputs and scope.


## Thirty-five functions: reciprocal order and the optimal center {#sec-appm-nyman-s35-signed-minimax}

The cubic $\Phi_{34}$ enclosure retains its cutoff $83$ guarantee in its own dimension and at its own midpoint. Adding $\Phi_{35}$ requires valid reciprocal bounds followed by a reconstruction in the new space. This comparison remains a **manual derivation, not formalized in Lean**; it tests the width of a fixed error class rather than lower-bounding the actual arithmetic error. Put $f=\Phi_{35}$. Exact polynomial division gives the identity below. Since $P_7(x)>0$ and $P_7(x^5)\le P_7(x)$ on $[0,1]$, it implies $0<f\le1$.

$$
\begin{aligned} f(x)P_7(x)&=P_7(x^5),&f(4/5)&=\frac{22427157526100461}{59604644775390625}<\frac12,\\ \min_{0\le i\le24}[3f-1]_{i,24}&=\frac{103}{1771},&f(x)&\ge\frac{1874}{5313}>\frac13. \end{aligned}
$$

Here $[p]_{i,24}$ denotes the degree-$24$ Bernstein coefficient of $p$; all coefficients are positive, with the minimum at $i=19$. The basis is nonnegative and sums to one, proving the lower bound. Thus $C=2$ is invalid, whereas $c=1,C=3$ is valid. With $z=1-f\in[0,2/3]$, define both orders $\ell\in\{1,3\}$ by

$$
\begin{aligned} h_\ell^-&=\sum_{j=0}^\ell z^j,&h_\ell^+&=h_\ell^-+3z^{\ell+1},\\ fh_\ell^-&=1-z^{\ell+1},&fh_\ell^+-1&=(3f-1)z^{\ell+1}\ge0,\\ 0<h_\ell^-&\le1/f\le h_\ell^+. \end{aligned}
$$

The cubic endpoints tighten the first-order endpoints because

$$
\begin{aligned} h_3^--h_1^-&=z^2(1+z)\ge0,\\ h_3^+-h_1^+&=z^2(3z-2)(1+z)\le0. \end{aligned}
$$

The same Bernstein bound also permits $C_*=5313/1874$ for the cubic enclosure: put $h_{3,*}^+=h_3^-+C_*z^4$, so $fh_{3,*}^+-1=(C_*f-1)z^4\ge0$, with the lower endpoint unchanged. This is a sufficient constant, not asserted optimal. Set $\delta=3-C_*=309/1874$, let $H_{\mathrm{other}}^+$ be the product of all other upper reciprocal factors, and put $T(t)=k_+(t)H_{\mathrm{other}}^+(t^4)z(t^4)^4\ge0$. Subscripts $3$ and $*$ denote the cubic enclosures with constants $3$ and $C_*$, respectively. Then

$$
\begin{aligned} U_3-U_*&=\delta T,\\ m_3-m_*&=D_3-D_*=\delta T/2,\\ \widehat q_3-\widehat q_*&=b_3-b_*. \end{aligned}
$$

Thus $\widehat q_*-b_*=\widehat q_3-b_3$ is exactly invariant. Every Bernstein mass difference is nonnegative, but the midpoint moves too; neither the old center nor coordinatewise monotonicity of inverse-Gram energy may be assumed.

At the same $C_*$, raise only the new reciprocal order to five:

$$
\begin{aligned} h_{5,*}^-&=\sum_{j=0}^5z^j,&h_{5,*}^+&=h_{5,*}^-+C_*z^6,\\ h_{5,*}^--h_3^-&=a,&h_{3,*}^+-h_{5,*}^+&=a(C_*f-1),\qquad a=z^4(1+z). \end{aligned}
$$

The identity $fh_{5,*}^-=1-z^6$ and $fh_{5,*}^+-1=(C_*f-1)z^6\ge0$ enclose $1/f$. Both endpoint improvements are strictly positive on $(0,1)$: $z>0$ there, and the nonnegative Bernstein coefficients of $C_*f-1$ are not all zero. This proves sufficiency, without asserting the least order.

Retain every factor of the cubic S34 enclosure: order $126$ for $\Phi_{31}$, order $1$ for $\Phi_{32}$, order $3$ for $\Phi_{33},\Phi_{34}$, the signed $\Phi_{30}$ variable with its even eighth-power remainder, and both quadrature factors. Multiply the reciprocal products $H^\pm$ only by the new $h_\ell^\pm$ or $C_*$ endpoints of order three or five. Reconstruct all objects below separately for the four enclosures, suppressing enclosure superscripts and using each enclosure's own midpoint:

$$
\begin{aligned} S&=\prod_{d=2}^{35}\Phi_d,&Q_k&=R_kS/P_k\quad(2\le k\le35),\\ L(t)&=k_-(t)H^-(t^4),&U(t)&=k_+(t)H^+(t^4),\\ m&=(U+L)/2,&D&=(U-L)/2,\\ \widehat q&=\int_0^1 4t^3m(t)Q(t^4)\,dt,&b&=\int_0^1 4t^3D(t)Q(t^4)\,dt,\\ \beta_i(x)&=\binom{382}{i}x^i(1-x)^{382-i},&Q&=Z\beta,\\ \omega_i&=\int_0^1 4t^3D(t)\beta_i(t^4)\,dt>0\quad(0\le i\le382),&b&=Z\omega. \end{aligned}
$$

Every quotient is polynomial, with $\deg S=383$, $\deg Q_k=382$ and $S(1)=144403552893600$. Both cubic constants give the same degrees, with midpoint and half-width of degree $44943$; the quintic degree is $45135$. For $\ell=1,3,5$, the triples $(\deg H^-,\deg H^+,\text{largest component integrand degree})$ are $(10801,11184,46282)$, $(10849,11232,46474)$ and $(10897,11280,46666)$, respectively.

Positive products give $L\le K(t^4)/S(t^4)\le U$; continuity, $D(0)=1/16$ and interior Bernstein positivity prove positivity of every mass. Each reconstruction retains the $4t^3$ Jacobian, all $68$ component moments and all $383$ masses. Positivity of the unchanged factors transfers endpoint nesting to $L_3\ge L_1$, $U_3\le U_1$ and $D_3\le D_1$, but the midpoint also changes; complete cutoff-error monotonicity does not follow. For the order change at $C_*$, put $\delta_L=L_{5,*}-L_{3,*}>0$ and $\delta_U=U_{3,*}-U_{5,*}>0$ in the interior. Then $m_{5,*}-m_{3,*}=(\delta_L-\delta_U)/2$ and $D_{3,*}-D_{5,*}=(\delta_L+\delta_U)/2$. All $34$ lower target endpoints strictly increase and all $34$ upper endpoints strictly decrease because every $Q_k>0$ in the interior. The constant-only invariant $\widehat q-b$ no longer applies.

As before, let $\mathcal B_{35}=\{Z\eta:|\eta_i|\le\omega_i\}$ and let $\mathcal C_{35}$ consist of the integrals $\int_0^1 4t^3\epsilon(t)Q(t^4)\,dt$ with real measurable $|\epsilon|\le D$. Nonnegative weights and $\epsilon=\pm D$ give $q-\widehat q\in\mathcal C_{35}\subseteq\mathcal B_{35}$ and $\pm b\in\mathcal C_{35}$. The actual target remains $q=V^*\rho_1=\int_0^1QK/S$, where $V=(\rho_k-\rho_1/k)_{k=2}^{35}$ lies in real $L^2(0,\infty)$; the constraint remains $\sum_kc_k/k=1$.

Temporarily restore order labels $3,5$ at $C_*$. Width nesting gives $\mathcal C_5\subseteq\mathcal C_3$ and $\mathcal B_5\subseteq\mathcal B_3$. The pointwise inequality $|m_5-m_3|+D_5\le D_3$ also gives $\widehat q_5+\mathcal C_5\subseteq\widehat q_3+\mathcal C_3$. Integrating the midpoint shift against each nonnegative Bernstein basis function bounds its coefficient by $\omega_{i,3}-\omega_{i,5}$, proving $\widehat q_5+\mathcal B_5\subseteq\widehat q_3+\mathcal B_3$. Thus the complete worst error cannot increase at one fixed center; the prescribed centers themselves move.

Put $v_j=((j\bmod k)/k)_{k=2}^{35}$, $A_M=\sum_{j=1}^{M-1}v_jv_j^\top/[j(j+1)]$, $A=V^*V$, $\Lambda=A^{-1}$ and $J_M=A_M^{-1}$. The first $34$ rows have determinant $1/35$, so precisely the integer cutoffs $M\ge35$ are invertible. At $N=4096$, reconstruct all $1156$ ordered phase prefixes using this dimension's $\mu_{kl}$ and the preceding finite Abel identity. Their periods are at most $1190$, and every centered full-period sum vanishes. The maximum row sum of prefix radii gives

$$
\begin{aligned} R_N&=\frac{140198027079817853}{1026869709465600},&A_\pm&=A_N+\mu/N\pm\frac{R_N}{N(N+1)}I,\\ A_-&\preceq A\preceq A_+,&\Lambda_+&=A_+^{-1}\preceq\Lambda\preceq A_-^{-1}=\Lambda_-. \end{aligned}
$$

Retain the Abel boundary term until the limit; $34$ positive LDL pivots at each endpoint justify inverse order. Among all $146689$ ordered intervals for $H=Z^\top\Lambda Z$, $146471$ are strictly positive, $204$ strictly negative and $14$ unresolved. Use outward lower bounds from the preceding centered bilinear formula, symmetrizing them by $\max(\ell_{ij},\ell_{ji})$. This remains a lower bound, decreases liabilities and increases hub-edge lower bounds. For each enclosure, use the zero-based hub $h$ and liability ratio $r$ listed below; all $382$ nonhub rows satisfy

$$
\ell_{ih}>0,\qquad
\sum_j\max(0,-\ell_{ij})\omega_j
<r\ell_{ih}\omega_h\qquad(i\ne h).
$$

| $(\ell,C)$ | $h$ | $r$ |
| --- | --- | --- |
| $(1,3)$ | $355$ | $83/1000$ |
| $(3,3)$ | $348$ | $91/1000$ |
| $(3,C_*)$ | $348$ | $23/250$ |
| $(5,C_*)$ | $347$ | $0.093567065$ |

The largest outward upper bound for the cubic $C=3$ liability ratio is below $0.090459325$. For $C_*$, the recomputed conservative ratio lies in $(91/1000,0.091204064)$, below $23/250$. Narrower masses do not preserve the old $91/1000$ witness; this does not assert that the actual kernel requires a larger budget. At order five the new hub is $347$ and the recomputed ratio is below $0.093567065$; every liability is retained.

All $218$ negative or unresolved ordered entries are charged. The preceding star-cut inequality $\delta_{ij}\le\delta_{ih}+\delta_{jh}$ and separate convexity give $\max_{e\in\mathcal B_{35}}e^\top\Lambda e=b^\top\Lambda b$; the same endpoints belong to the scalar class. With $\mathcal F_y$ denoting the complete error in this dimension at this midpoint,

$$
\begin{aligned} \frac{\mathcal F_y(b)+\mathcal F_y(-b)}2 &=\lVert V(y-\Lambda\widehat q)\rVert^2+b^\top\Lambda b,\\ \min_{y\in\mathbb R^{34}}\max_{e\in\mathcal B_{35}}\mathcal F_y(e) &=\min_{y\in\mathbb R^{34}}\sup_{e\in\mathcal C_{35}}\mathcal F_y(e)=b^\top\Lambda b. \end{aligned}
$$

The minimax intervals below follow from each enclosure's $b^\top\Lambda_+b$ and $b^\top\Lambda_-b$. Each unique optimal center is its own $\Lambda\widehat q$. The first three lower bounds exceed one, so the coherent-pair identity alone excludes their uniform squared-error bound below one at every center, hence at every invertible cutoff $M\ge35$, without assuming cutoff-error monotonicity. The quintic minimax $E=b^\top\Lambda b<0.98354926<1$ repairs this optimal-center obstruction, while its complete first-cutoff maximum remains above $1.04952871$.

At the first cutoff, recertify positivity of all $383$ components of $g=Z^\top(J_{35}-\Lambda)\widehat q$ separately for each enclosure. Keeping the complete linear term gives $\mathcal F_{35}(Z\eta)\le\mathcal F_{35}(0)+2g^\top\omega+b^\top\Lambda b=\mathcal F_{35}(-b)$. With $y=J_{35}\widehat q$ and $u=\widehat q-b$, sandwich the endpoint by $y^\top A_\pm y-2y^\top u+u^\top\Lambda_\mp u$. The complete maximum and absolute width cost are

$$
\begin{aligned} \max_{e\in\mathcal B_{35}}\mathcal F_{35}(e) &=\sup_{e\in\mathcal C_{35}}\mathcal F_{35}(e)=\mathcal F_{35}(-b),\\ C_{35}^{\mathrm{abs}}&=\sum_{i,j}|(Z^\top J_{35}Z)_{ij}|\omega_i\omega_j. \end{aligned}
$$

| Strict open interval for | $(\ell,C)=(1,3)$ | $(3,3)$ | $(3,C_*)$ | $(5,C_*)$ |
| --- | --- | --- | --- | --- |
| $b^\top\Lambda b$ | $(1.17133850,1.17143737)$ | $(1.02208252,1.02216927)$ | $(1.01028055,1.01036648)$ | $(0.98346535,0.98354926)$ |
| $\mathcal F_{35}(-b)$ | $(1.24855626,1.24877323)$ | $(1.09049381,1.09068123)$ | $(1.07788820,1.07807400)$ | $(1.04952871,1.04970997)$ |
| $\mathcal F_{35}(b)$ | $(1.12704408,1.12763974)$ | $(0.98314206,0.98365978)$ | $(0.97186192,0.97237483)$ | $(0.94605631,0.94655679)$ |
| $\mathcal F_{35}(0)$ | $(0.01646166,0.01676911)$ | $(0.01473541,0.01500124)$ | $(0.01459451,0.01485794)$ | $(0.01432715,0.01458413)$ |
| $b^\top J_{35}b$ | $(1.19761929,1.19761930)$ | $(1.04468162,1.04468163)$ | $(1.03258485,1.03258486)$ | $(1.00509693,1.00509694)$ |
| $C_{35}^{\mathrm{abs}}$ | $(1.19763509,1.19763510)$ | $(1.04469079,1.04469080)$ | $(1.03259400,1.03259401)$ | $(1.00510576,1.00510577)$ |

A positive endpoint below one cannot certify the whole error class, for either cubic or quintic order. The cutoff kernel has $1500$ negative entries and no zeros, so the last two quantities differ; both also differ from complete displaced-center error and minimax energy. Each exact rational reconstruction retains every moment, mass and all $146689$ ordered weighted costs. A second algorithm first reconstructs $68$ components by validated integration of unexpanded factors, then rebuilds the native Gram, phases, signs and star liabilities. All masses are reconstructed from producer power moments by integer finite differences, and all ordered costs are separately replayed. Independent logical and rational-arithmetic review checks the endpoint polynomial, analytic argument and certificate. The numerical paths share flint/Arb; they are not independent numerical kernels and do not independently integrate all masses.

**The least sufficient cutoff for the fixed quintic enclosure.** Retain its own midpoint and all masses. Write $y_M=J_M\widehat q$, $\mathcal F_M=\mathcal F_{y_M}$, $C_0=(\Lambda_++\Lambda_-)/2$, $\Delta=\Lambda_--\Lambda_+$ and let $z_i$ be column $i$ of $Z$. The centered bilinear bound gives

$$
\begin{aligned} c_{i,M}&=z_i^\top(y_M-C_0\widehat q),& r_i&=\frac12\sqrt{(z_i^\top\Delta z_i)(\widehat q^\top\Delta\widehat q)},\\ |g_{i,M}-c_{i,M}|&\le r_i,&g_M&=Z^\top(J_M-\Lambda)\widehat q,\\ \mathcal F_M(Z\eta)&=\mathcal F_M(0)-2g_M^\top\eta+\eta^\top H\eta,\\ \sup_{e\in\mathcal B_{35}}\mathcal F_M(e)&\le\mathcal F_M(0)+2\sum_i(|c_{i,M}|+r_i)\omega_i+E. \end{aligned}
$$

Here $E=b^\top\Lambda b$ is the signed-star maximum. If every $c_{i,M}-r_i>0$, the negative coherent endpoint attains both the linear and quadratic maxima, so the complete maximum in both classes is $\mathcal F_M(-b)$. Otherwise the displayed whole-box upper retains the entire linear term without identifying a maximizing endpoint. For computation, replace $\mathcal F_M(0)$ and $E$ by their outward upper bounds from $A_+,\Lambda_-$. The earlier endpoint sandwich still supplies lower failure witnesses regardless of signs.

All $4061$ integers $35\le M\le4095$ are strictly classified: each of $35\le M\le110$ has $\mathcal F_M(-b)>1.00039629$, while each of $111\le M\le4095$ has complete whole-box upper below $0.99996228$. Every displacement sign is certified positive at $35\le M\le1915$. At $1916\le M\le4095$, the general bound above replaces unresolved sign certificates; its largest upper is below $0.98440450$. An unresolved bound is not a negative actual sign. At the boundary the exact maxima have strict rational outer intervals:

| $M$ | $\mathcal F_M(-b)$ |
| --- | --- |
| $110$ | $(1.00039629,1.00051778)$ |
| $111$ | $(0.99984289,0.99996228)$ |
| $112$ | $(0.99932843,0.99944630)$ |

For the infinite tail, put $T=4096$ and take any $M\ge T$. Inverse order gives $\Lambda\preceq J_M\preceq J_T$. Hence

$$
\begin{aligned} B_M&=A^{1/2}(J_M-\Lambda)A^{1/2},&0\preceq B_M&\preceq B_T,\\ \operatorname{tr}(B_T)&=\operatorname{tr}(AJ_T)-34\le\tau:=\operatorname{tr}(A_+J_T)-34,&B_M^2&\preceq\tau B_M,\\ d_M&:=\lVert V((J_M-\Lambda)\widehat q)\rVert^2\le\tau\widehat q^\top(J_T-\Lambda_+)\widehat q,\\ \sup_{e\in\mathcal B_{35}}\mathcal F_M(e)&\le(\sqrt{d_M}+\sqrt E)^2. \end{aligned}
$$

Each eigenvalue of the single positive self-adjoint matrix $B_M$ is at most $\tau$, which proves the square inequality. Applying it to $A^{-1/2}\widehat q$ gives the direction bound. The full-vector triangle inequality then retains every mixed term. Use the original $N=4096$ Gram bounds and exact rational witnesses

$$
\begin{aligned} t_0&=262283973577/10^{12},&d_0&=243179778/10^{12},&E_0&=983549253806/10^{12},\\ h&=7986373299/10^{12},&w&=991740517377/10^{12},\\ (h+w)^2&=\frac{62465865996293928483561}{62500000000000000000000}<0.99945386<0.99996228<1. \end{aligned}
$$

Outward arithmetic proves $\tau<t_0$, $\widehat q^\top(J_T-\Lambda_+)\widehat q<d_0$ and $E<E_0$; exact rational comparison gives $h^2>t_0d_0$ and $w^2>E_0$. Thus every tail cutoff has complete worst squared error below $(h+w)^2$. Together with the finite table, for every integer $M\ge35$,

$$
\begin{aligned} \max_{e\in\mathcal B_{35}}\mathcal F_M(e)<1&\quad\Longleftrightarrow\quad M\ge111,\\ \sup_{e\in\mathcal C_{35}}\mathcal F_M(e)<1&\quad\Longleftrightarrow\quad M\ge111. \end{aligned}
$$

Consequently $111$ is the least sufficient cutoff for both robust guarantees, with complete squared direction error uniformly below $0.99996228$ at every $M\ge111$, including the actual moment error. This is neither cutoff-error monotonicity nor a least cutoff for the actual arithmetic error. The finite certificate retains all $1555363$ displacement bounds. A second algorithm by the same calculator uses $512$-bit native cells and a fresh inverse at every cutoff, reproducing all $4061$ classifications and the tail; separate independent analytic and rational review checks the two proof cases and witnesses. These paths share flint/Arb and do not independently integrate every mass or supply Lean verification.

The four fixed $c=1$ enclosures retain their own midpoints and scopes. Tightening the cubic constant lowers the minimax interval but leaves it above one; the quintic order crosses that threshold. Synthetic endpoints do not determine the size of the actual error; the actual residual remains $\lVert\rho_1-Vy_M\rVert^2=\lVert\rho_1-V\Lambda q\rVert^2+\mathcal F_M(q-\widehat q)$. These fixed-dimensional bounds do not prove growing-dimensional density, an independent RH proof, zero simplicity or Hecke/Dedekind/Artin GRH. Earlier dimensions, midpoints and cutoff certificates retain their own scopes. See [the actual-target comparison](appendix-m-nyman-actual-moments.md#sec-appm-nyman-actual-moments) for the actual moments and full projection residual.
