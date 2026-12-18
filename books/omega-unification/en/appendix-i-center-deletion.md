# I.7 Center Deletion and Spectral Isolation of the Weil Prime Matrix {#sec-ou-appi-center-deletion}

Deleting one coordinate can separate an arithmetic matrix's possible exterior eigenvalues from its bulk. The useful cancellation is exact: removing the center subtracts a von Mangoldt term from each weighted row, and that term pays for the entire opposite arm. This gives a coefficient-one bound without RH, GRH, the prime number theorem, or a limiting spectral model.

The integer/reciprocal-grid construction and cancellation below come from the Weil-positivity research programme. We give the complete finite-matrix argument as a **manual derivation (`ARGUED`), not a Lean-compiled or frozen result**. The [compact-proof baseline and frozen Dirichlet-GRH boundary](appendix-i.md#sec-ou-appi-sota) remain separate. In particular, the finite matrix is not identified here with an operator whose spectrum is the zeta zeros.

## The Complete Prime-Power Matrix

Fix an integer $X\ge2$. Put $L=\log X$, $B=L+3$, and

$$
V_X=\{0\}\cup\{+n,-n:2\le n\le X\},\qquad d=2X-1.
$$

Here $+n$ and $-n$ label the cells centered at $+\log n$ and $-\log n$. Define $\Lambda(p^k)=\log p$ for a prime $p$ and $k\ge1$, and $\Lambda(n)=0$ otherwise, including $n=1$. Let $T_X$ be real symmetric with zero diagonal and entries

$$
\begin{aligned}
T_{0,\pm n}&=\frac{\Lambda(n)}{\sqrt n},\\
T_{+n,+m}=T_{-n,-m}&=
 \frac{\Lambda(n/m)}{\sqrt{n/m}}
 &&(m\mid n,\ 2\le m<n\le X),\\
T_{+n,-m}&=\frac{\Lambda(nm)}{\sqrt{nm}}
 &&(2\le n,m\le X).
\end{aligned}
$$

Symmetric entries are understood; all other entries vanish. The opposite-arm range includes products through $X^2$ and the edges $+n\leftrightarrow-n$. Thus the prime-square edge $+2\leftrightarrow-2$ remains present. Let $D_X$ be the principal matrix obtained by deleting only vertex $0$. We will derive

$$
\|D_X\|\le B,\qquad
-B\le\lambda_j(T_X)\le B\quad(2\le j\le d-1),
$$

where the eigenvalues are in decreasing order and counted with multiplicity. At most one lies above $B$ and at most one below $-B$.

## The Missing Root Edge Pays for the Other Arm

Use the strictly positive weights $w_{+n}=w_{-n}=n^{-1/2}$ and define

$$
H(u)=\sum_{2\le q\le u}\frac{\Lambda(q)}q,\qquad
C_X(n)=\sum_{m=2}^X\frac{\Lambda(nm)}m.
$$

At vertex $+n$ or $-n$, a downward same-arm neighbor $m=n/q\ge2$ contributes exactly $\Lambda(q)$ to $(D_Xw)_n/w_n$. The divisor identity $\sum_{q\mid n}\Lambda(q)=\log n$ therefore gives the downward sum $\log n-\Lambda(n)$. The subtracted term is precisely the deleted edge to the center. Upward neighbors $nq\le X$ contribute $H(X/n)$. Opposite-arm neighbors contribute $C_X(n)$, so

$$
\frac{(D_Xw)_{\pm n}}{w_{\pm n}}
=\log n-\Lambda(n)+H(X/n)+C_X(n).
$$

The product $nm$ is a prime power exactly when both factors are powers of the same prime. Consequently,

$$
\begin{aligned}
C_X(p^a)&=\log p\sum_{j=1}^{\lfloor\log X/\log p\rfloor}p^{-j}
 \le\frac{\log p}{p-1}\le\log p,\\
C_X(n)&=0\quad(\Lambda(n)=0).
\end{aligned}
$$

Thus $0\le C_X(n)\le\Lambda(n)$ and

$$
\frac{(D_Xw)_{\pm n}}{w_{\pm n}}
\le\log n+H(X/n).
$$

No prime power was discarded. Bounding the opposite-arm matrix separately would obscure the cancellation with the missing root edge.

## An Elementary Constant and the Weighted Schur Bound

For every real $u\ge1$, we need only $H(u)\le\log u+3$. Put $N=\lfloor u\rfloor\ge1$ and $\psi(t)=\sum_{q\le t}\Lambda(q)$. Summing the divisor identity over the integers up to $N$ gives

$$
\log(N!)=\sum_{q\le N}\Lambda(q)\lfloor N/q\rfloor,
\qquad NH(u)\le\log(N!)+\psi(N).
$$

The classical Chebyshev estimate recorded in [Mathlib's `Chebyshev.psi_le`][src-chebyshev] is

$$
\psi(t)\le(\log4)t+2\sqrt t\log t\qquad(t\ge1).
$$

Applying $\log v\le v-1$ at $v=\sqrt t/\mathrm e$ gives $\log t\le2\sqrt t/\mathrm e$. Hence $\psi(t)\le(\log4+4/\mathrm e)t<3t$. For the last strict inequality, $\mathrm e>\sum_{k=0}^3 1/k!=8/3$, while $\exp(7/5)>\sum_{k=0}^5(7/5)^k/k!>4$ gives $\log4<7/5$. Finally $\log(N!)\le N\log N$ proves the required bound, also when $N=1$.

Every weighted row is now at most $\log n+\log(X/n)+3=B$. To see why this controls the ordinary Euclidean operator norm, write $D=D_X$. For any complex vector $z$, weighted AM-GM and symmetry give

$$
\begin{aligned}
|z^*Dz|&\le\sum_{i,j}D_{ij}|z_i||z_j|\\
&\le\frac12\sum_{i,j}D_{ij}
 \left(\frac{w_j}{w_i}|z_i|^2+\frac{w_i}{w_j}|z_j|^2\right)\\
&=\sum_i\frac{(Dw)_i}{w_i}|z_i|^2
\le B\|z\|_2^2.
\end{aligned}
$$

Since $D$ is self-adjoint, this proves $\|D_X\|\le B$. It is a weighted quadratic-form argument; an unweighted row-sum estimate has not been substituted for it. The divisor identity used above is also recorded as [Mathlib's `ArithmeticFunction.vonMangoldt_sum`][src-mangoldt]. These library ingredients do not give the uncompiled composite argument a green badge.

## Spectral Isolation Does Not Mean Exact Spectral Pairing

Suppose two orthonormal eigenvectors of $T_X$ had eigenvalues greater than $B$. Their span contains a nonzero vector with center coordinate zero. Its Rayleigh quotient would exceed $B$, while on that hyperplane it equals a quotient of $D_X$, bounded by $B$. This is impossible. Applying the same argument below $-B$ proves the claimed bound for all $2X-3$ interior eigenvalues. Each eigenvalue strictly outside $[-B,B]$ is therefore simple. This argument does not assert that exterior eigenvalues exist for every $X$.

An exterior eigenvector cannot have zero center coordinate, since it would then give an eigenvalue of $D_X$ outside its norm bound. Exchanging the two arms commutes with $T_X$ and acts by $+1$ or $-1$ on a simple real eigenspace. The latter choice forces the center coordinate to vanish. Every exterior eigenvector is therefore arm symmetric.

Arm symmetry does not make the positive and negative extremes exact opposites. At $X=2$, in the order $(0,+2,-2)$,

$$
\frac{T_2}{\log2}=
\begin{pmatrix}
0&1/\sqrt2&1/\sqrt2\\
1/\sqrt2&0&1/2\\
1/\sqrt2&1/2&0
\end{pmatrix},\qquad
\operatorname{spec}\left(\frac{T_2}{\log2}\right)
=\left\{-\frac12,\frac{1-\sqrt{17}}4,\frac{1+\sqrt{17}}4\right\}.
$$

The triangle has a nonzero cube trace, $3/2$, so the complete prime-power matrix is not bipartite. Removing the $1/2$ edge would change the original matrix.

## The Remaining Native Weil Interface

For the proposed native test grid, take disjoint cells of radius $0<\varepsilon\le1/(64X^2)$ about $0$ and $\pm\log n$. If $f$ is supported in their union, let $F(t)$ collect its translated cell profiles for $|t|<\varepsilon$. Disjointness gives

$$
M(f)=\int_{\mathbb R}|f(x)|^2\,dx
=\int_{-\varepsilon}^{\varepsilon}\|F(t)\|_2^2\,dt.
$$

Transferring the matrix estimate to the actual prime part $P(f)$ of the Weil form requires the additional exact identity

$$
P(f)=\int_{-\varepsilon}^{\varepsilon}F(t)^*T_XF(t)\,dt.
$$

This arbitrary-profile localization, with the original convolution normalization, truncation and boundary conventions, is a separate written, uncompiled supplier. It has not been proved by the matrix calculation above. **Conditional on that identity**, a central profile $F_0=0$ almost everywhere gives

$$
|P(f)|\le(\log X+3)M(f).
$$

The conditional upper bound allows independent complex profiles within every cell; it does not require a common bump. For the complete expression $W(f)=\Pi(f)+G_{\mathrm{arch}}(f)-P(f)$, the Gamma and pole terms still need their own estimates. Nor does center deletion establish a Fock limit, an exact limiting constant, or concentration of near-maximizers. General Dedekind/Hecke/Artin GRH, zeta-zero simplicity, and an independent complete human proof remain the open frontiers stated in the [evidence ledger](appendix-i.md#sec-ou-appi-sota).

[src-chebyshev]: https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/Chebyshev.lean#L441
[src-mangoldt]: https://github.com/leanprover-community/mathlib4/blob/56a005855ea17e0b0958f73ec801ae140b0a1679/Mathlib/NumberTheory/ArithmeticFunction/VonMangoldt.lean#L103
