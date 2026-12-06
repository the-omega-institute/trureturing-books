# Native Nyman dimension growth and uniform cutoff control {#sec-appm-nyman-uniform-cutoffs}

The [envelope precision comparison](appendix-m-nyman-envelope-minimax.md#sec-appm-nyman-k31-minimax-obstruction) controls every cutoff in the fixed thirty-one-function space. Adding a function changes the cyclotomic product, moment vector and Gram geometry together, so the old midpoint cannot be substituted. This page treats the complete thirty-two-function construction: fix the $\Phi_{31}$ reciprocal order at $126$, use a first-order reciprocal for the new factor $\Phi_{32}$, and retain every inherited factor. The new complete squared direction error is strictly below $0.99694143$ at every integer $M\ge32$. This is a **manual derivation, not formalized in Lean**.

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

