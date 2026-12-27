# O.2.6 Tridiagonal localization and open-chain spectral distance {#sec-ch39-s05-s08-s06-open-chain-spectrum}

::: {.remark #rem-ch39-p2e-tridiagonal-localization title="Localizing the Lower Norm of a Tridiagonal Operator with Both Boundary Residuals"}
Let $A$ be a bounded complex-linear operator on $H=\ell^2(\mathbb Z;\mathbb C)$. Assume only that its matrix entries $A_{ij}=(Ae_j)_i$ vanish for $|i-j|>1$, where $e_j$ is the coordinate unit vector at $j$. Even an input on a single site $j$ can produce output on all three sites $j-1,j,j+1$. For each integer $n\ge1$ and $k\in\mathbb Z$, let $E_{n,k}$ be the subspace of vectors supported on $k+1,\ldots,k+n$. The restriction $A|_{E_{n,k}}$ still takes values in $H$. Its $(n+2)\times n$ matrix retains rows $k$ and $k+n+1$ in the output norm. Taking the $n\times n$ principal submatrix would discard both rows.

Read the three coefficient sequences directly from $A$ as $a_i=A_{i,i-1}$, $b_i=A_{ii}$ and $c_i=A_{i,i+1}$. All three are bounded because $|A_{ij}|\le\|Ae_j\|\le\|A\|$. Write $M_-=\sup_i|a_i|$ and $M_+=\sup_i|c_i|$, with both suprema over $\mathbb Z$. Let $(Ux)_i=x_{i-1}$ and let $M_f$ denote coordinatewise multiplication by $f$. The bilateral shift $U$ preserves the norm (`updateLinearIsometryEquiv`), and the multiplication operator has norm equal to the supremum norm of its coefficients (`diagonalOperator_norm`). The three terms agree with $A$ on every $e_j$. By `lp.ext_continuousLinearMap` in the pinned Mathlib, the identity extends to all of $H$,

$$
\begin{aligned}
A &= M_a U+M_b+M_c U^{-1},\\
(Ax)_i &= a_i x_{i-1}+b_i x_i+c_i x_{i+1}.
\end{aligned}
$$

For a bounded operator $B$ with nonzero domain, write $\nu(B)=\inf_{\|x\|=1}\|Bx\|$ for its lower norm. Each window contains the unit vector $e_{k+1}$. For a given window length $n$, the lower norms satisfy

$$
\begin{aligned}
\inf_{k\in\mathbb Z}\nu(A|_{E_{n,k}})&\le \nu(A)+\delta_n,\\
\delta_n&=2(M_-+M_+)\sin\frac{\pi}{2(n+1)}.
\end{aligned}
$$

For fixed $A$, the error bound is $O(1/n)$. The sine factor measures the cost of shifting the window weights by one site. Put $\theta=\pi/(n+1)$ and take $w_j=\sin(j\theta)$ for $1\le j\le n$, with $w_j=0$ elsewhere. Multiply the sine recurrence $w_{j-1}+w_{j+1}=2\cos(\theta)w_j$ (`sine_reference_eigenvector`) by $w_j$ and sum over the window. Writing $S=\|w\|^2>0$ and expanding the squared differences gives

$$
\begin{aligned}
T=\|Uw-w\|^2 &= \sum_{j=0}^{n}(w_{j+1}-w_j)^2\\
&=2(1-\cos\theta)S=4\sin^2(\theta/2)S .
\end{aligned}
$$

For $n=1$ the weights rise from $0$ to $1$ and fall back to $0$, so each end contributes one squared difference. For any $x\in H$, form the windowed vectors $(D_kx)_i=w_{i-k}x_i$. At fixed $i$, summing over $k$ gives a total squared mass of $S|x_i|^2$. Hence $\sum_k\|D_kx\|^2=S\|x\|^2$, even for $x$ of infinite support. In $AD_kx-D_kAx$ the diagonal terms cancel. By the shift-difference formula in [@thm-observer-read-update-commutator] and its bounded-operator factorization `readout_update_commutator_factorization`, the two off-diagonals contribute backward and forward differences of the weights. Both differences have norm $\sqrt T$. Applying the triangle inequality to the entire family of outputs in $\ell^2(\mathbb Z;H)$ gives

$$
\left(\sum_k\|AD_kx\|^2\right)^{1/2}
\le \sqrt S\,\|Ax\|+(M_-+M_+)\sqrt T\,\|x\|.
$$

Given any $\eta>0$, choose a unit vector $x$ with $\|Ax\|<\nu(A)+\eta/2$ and put $q=\|Ax\|+\delta_n+\eta/2$. If $\|AD_kx\|\ge q\|D_kx\|$ held for every window, the left side would be at least $q\sqrt S$, while the right side equals $(q-\eta/2)\sqrt S$. Thus some integer $k$ satisfies the strict reverse inequality and $D_kx\ne0$. Normalizing $D_kx$ gives a specific $u\in E_{n,k}$ with $\|u\|=1$ and $\|Au\|<\nu(A)+\delta_n+\eta$. Taking the infimum over positions and letting $\eta$ tend to zero gives the stated bound. The argument applies when an infimum is unattained, when $A$ is nonselfadjoint, and when either or both off-diagonals vanish identically.

This scalar complex Hilbert-space application uses the localization estimate of Chandler-Wilde, Chonchaiya and Lindner (§5.1, Proposition 5.1 and Corollary 5.2, pp. 765–766, with the sine window on p. 767). Spectral inclusion and optimality of the error constant each require a separate argument. [*On spectral inclusion sets and computing the spectra and pseudospectra of bounded linear operators*, *J. Spectr. Theory* **14**, 719–804](https://doi.org/10.4171/JST/514)

A gap estimate for finite Tribonacci open chains via this route would still require proving that $0$ belongs to the spectrum of the corresponding whole-line model, transplanting the actual word interval together with one neighboring site on each side into the specified finite open prefixes, and checking length ratios and small scales. The proof of [@thm-ch39-p2e-tribonacci-open-chain-zero-gap] works directly with finite matrices. The relation between the physical cut of the chain and the internal window geometry remains to be established. Spatial entanglement scaling of the chain's Slater state is posed in [@prob-ch39-p2e-fractal-horizon].
:::

A second finite-matrix route uses an odd repeated block. An odd shift exchanges even and odd bonds, allowing two strings of hopping ratios from forward substitution to be paired. The following bound expresses that cancellation in entries of the actual inverse matrix.

::: {.theorem #thm-ch39-p2e-odd-repeat-inverse-mass title="Inverse-Mass Bound for an Odd Repeated Block" lean="D5/S3/Quantum/Dynamics/OddSquareGreenMass.odd_square_inverse_paired_mass"}
Let $q\in\mathbb{N}$ and $t:\mathbb{N}\to\mathbb{R}$ satisfy $0<t(i)\le1$ for every $i\in\mathbb{N}$, and assume

$$
t(i+2q+1)=t(i)\qquad(0\le i<2q).
$$

Set $n=2q+1$. Index the lower bidiagonal matrix $L\in\mathbb{R}^{n\times n}$ from zero, with entries

$$
\begin{aligned}
L_{i,i}&=t(2i) &&(0\le i<n),\\
L_{i+1,i}&=-t(2i+1) &&(0\le i<n-1).
\end{aligned}
$$

All other entries vanish. Write $G=L^{-1}$ and, for $0\le l<q$ and $0\le d<q-l$, define the paired mass

$$
\begin{aligned}
P_{l,d}&=G_{l+d+1,l}\\
&\quad+G_{q+l+d+1,q+l+1}.
\end{aligned}
$$

Every displayed matrix index lies in $0,\ldots,2q$, and

$$
q(q+1)\le\sum_{l=0}^{q-1}\sum_{d=0}^{q-l-1}P_{l,d}.
$$

For $q=0$, both sums are empty and have value zero.
:::

::: proof
The positive diagonal lets forward substitution produce the actual inverse. Odd repetition makes the product of the two positive entries in each pair exactly $1/[t(2l)t(2(l+d+1))]\ge1$, so their sum is at least $2$. The triangular index domain has $q(q+1)/2$ pairs, giving the bound. The full proof is checked by the Lean kernel.
:::

If $m=2q+1$, $s$ is even, $W_{s+i+m}=W_{s+i}$ for $0\le i<m-1$, and $s+2m\le N_j$, setting $t(i)=t_{W_{s+i}}$ matches this matrix model and a $2m$-site window inside the prefix. The following theorem constructs the required windows from the substitution word itself and compares their lengths uniformly with the prefix length.

::: {.theorem #thm-ch39-p2e-aligned-tribonacci-windows title="Uniform Odd Repetition Windows in Actual Tribonacci Prefixes" lean="D5/S1/Words/TribonacciAlignedWindows.aligned_windows"}
For the actual word $W$ above, the substitution lengths $L_j=|\sigma^j(A)|$, and the even prefix lengths $N_j=2\lfloor L_j/2\rfloor$, there are natural constants $K>0$ and $J\ge1$ such that every natural $j\ge J$ admits natural numbers $m,s$ satisfying

$$
\begin{aligned}
m&\ge3,\qquad m\text{ is odd},\quad s\text{ is even},\\
N_j&\le Km,\qquad s+2m\le N_j,\\
W_{s+i+m}&=W_{s+i}\qquad(0\le i<m-1).
\end{aligned}
$$

The last line holds for every natural $i$ in the displayed range; the constants $K,J$ do not vary with $j$.
:::

::: proof
The formal proof takes $K=128$ and $J=4$. The two copies of $ABA$ in the fourth iterate supply the repeated blocks. Four substitution steps preserve oddness of all three letter-image lengths, giving an odd block length and an even starting position. A nonempty tail keeps the whole window inside the prefix after even rounding, and seven length-growth steps give the factor $128$. The example below spells out this construction; the full proof is checked by the Lean kernel.
:::

::: {.example #ex-ch39-p2e-aligned-tribonacci-windows title="An Explicit Odd Repetition Window"}
For each $j\ge4$, set $r=\lfloor(j-4)/4\rfloor$ and $k=4r$, so $k+4\le j\le k+7$. Split the fourth iterate into four pieces:

$$
\sigma^4(A)=ABAC\,\vert\,ABA\,\vert\,ABA\,\vert\,CAB.
$$

Write $a=\sigma^k(A)$, $b=\sigma^k(B)$, and $c=\sigma^k(C)$; the vertical bars indicate concatenation, not additional letters. Applying $k$ further substitutions gives

$$
\sigma^{k+4}(A)=(abac)\,(aba)\,(aba)\,(cab).
$$

Take $s=|abac|$ and $m=|aba|$. At every level divisible by four, the lengths of $a,b,c$ are all odd: at level zero each length is $1$, and the fourth images of the three letters contain $13,11,7$ letters, respectively, so four substitution steps preserve this oddness. Thus $s$ is even, $m\ge3$ is odd, and the two copies of $aba$ supply the required equality. The nonempty tail $cab$ ensures that rounding the prefix length down to an even number preserves the entire repeated window. Each substitution at most doubles length, giving

$$
\begin{aligned}
N_j&\le L_j\le L_{k+7}\le128L_k\le128m,\\
s+2m&\le N_j,\\
W_{s+i+m}&=W_{s+i}\qquad(0\le i<m-1).
\end{aligned}
$$

Here $s,m$ are nonnegative integers, and the constant $128$ is independent of $j$ and the hopping parameter $\rho$. This gives explicit choices of the constants and windows in [@thm-ch39-p2e-aligned-tribonacci-windows].
:::

::: {.example #ex-ch39-p2e-full-inverse-euclidean title="From Local Mass to a Euclidean Estimate for the Full Inverse"}
Take a positive hopping sequence $t$ bounded above by $1$, and let $G=L(t,n)^{-1}$ be the full inverse of the bidiagonal block above. Suppose integers $q\ge1$ and $a\ge0$ satisfy $a+2q+1\le n$ and

$$
t\bigl(2a+i+(2q+1)\bigr)=t(2a+i)\qquad(0\le i<2q).
$$

Set $x=(1,\ldots,1)\in\mathbb R^n$ and $v=x/\sqrt n$. With Euclidean norms throughout,

$$
\|v\|_2=1,\qquad q(q+1)\le 2n\|Gv\|_2.
$$

This inverse retains all exterior sites on both sides of the window. The forward-substitution inverse formula shows that shifting both indices of the local inverse by $a$ gives exactly the corresponding entry of $G$. All entries of $G$ are nonnegative, so each of the two triangular regions in [@thm-ch39-p2e-odd-repeat-inverse-mass] embeds into the full matrix, giving

$$
q(q+1)\le2\sum_{i,j=0}^{n-1}G_{ij}.
$$

The factor $2$ lets us bound the two regions separately without an additional disjointness argument. Meanwhile, Cauchy–Schwarz gives

$$
\begin{aligned}
\sum_{i,j=0}^{n-1}G_{ij}&=\langle x,Gx\rangle,\\
&\le\|x\|_2\|Gx\|_2,\\
&=n\|Gv\|_2.
\end{aligned}
$$

Combining the inequalities proves the estimate. For the preceding window, the parameter correspondence is $m=2q+1$, $s=2a$, $N_j=2n$. This is an application of the existing inverse-mass result, the forward-substitution formula and Euclidean inequalities. It introduces no new formal declaration, and this example carries no separate Lean verification badge.
:::

::: {.example #ex-ch39-p2e-open-chain-residual title="From the Full Inverse to a Spectral Residual Bound for a Finite Open Chain"}
For an integer $n\ge1$, take a real hopping sequence $t:\mathbb N\to\mathbb R$ with $t_k>0$ for every $k\in\mathbb N$. On $2n$ sites indexed by natural numbers starting at zero, define the actual open-chain matrix $H\in\mathbb R^{2n\times2n}$ by

$$
H_{ij}=\begin{cases}
t_i,&i+1=j,\\
t_j,&j+1=i,\\
0,&\text{otherwise},
\end{cases}
\qquad 0\le i,j<2n.
$$

Its diagonal is zero, its last physical bond is $t_{2n-2}$, and there is no closing bond. When $n=1$, it consists of two sites joined only by $t_0$. The same entrywise formula defines a Hermitian matrix on $\mathbb C^{2n}$. A real orthonormal eigenbasis of the symmetric matrix is also a complex orthonormal eigenbasis, with the same real eigenvalues. The spectral-distance estimates below therefore apply to the complex open chain defined earlier. Let $B=L(t,n)$ be the lower bidiagonal block above, so

$$
\begin{aligned}
B_{i,i}&=t_{2i} &&(0\le i<n),\\
B_{i,i-1}&=-t_{2i-1} &&(1\le i<n),
\end{aligned}
$$

with all other entries zero. Lower triangularity gives $\det B=\prod_{i=0}^{n-1}t_{2i}>0$, so the ordinary matrix inverse $G=B^{-1}$ exists. For every Euclidean unit vector $v\in\mathbb R^n$, there are a real number $\lambda$ and a nonzero real vector $z\in\mathbb R^{2n}$ such that

$$
\begin{aligned}
Hz&=\lambda z,\\
|\lambda|\,\|Gv\|_2&\le1.
\end{aligned}
$$

To see this, reorder coordinates into even sites followed by odd sites, and write $C_{ij}=H_{2i,2j+1}$. The diagonal entries of $C$ are $t_{2i}$, its subdiagonal entries are $t_{2i-1}$, and all other entries vanish. Set $D=\operatorname{diag}((-1)^i)_{i=0}^{n-1}$. Then $D^2=I$, and entrywise calculation gives

$$
\begin{aligned}
H&=\begin{pmatrix}0&C\\C^{\mathsf T}&0\end{pmatrix},\\
DCD&=B,\qquad CD=DB.
\end{aligned}
$$

The first line denotes the reordered matrix. Construct an auxiliary vector $u$ by setting $u_{\mathrm{even}}=0$ and $u_{\mathrm{odd}}=DGv$. Since $BG=I$,

$$
\begin{aligned}
(Hu)_{\mathrm{even}}&=CDGv=DBGv=Dv,\\
(Hu)_{\mathrm{odd}}&=0,\\
\|u\|_2&=\|Gv\|_2,\qquad \|Hu\|_2=1.
\end{aligned}
$$

Here $D$ only changes coordinate signs, preserving the Euclidean norm; $BGv=v\ne0$ also ensures $u\ne0$. Since $H$ is a finite real symmetric matrix, take a real orthonormal eigenbasis $e_k$ with real eigenvalues $\lambda_k$ ($0\le k<2n$). Set $\alpha=\min_{0\le k<2n}|\lambda_k|$ and substitute $u=\sum_k c_ke_k$ into Parseval's identity to obtain

$$
\begin{aligned}
\alpha^2\|u\|_2^2
&=\alpha^2\sum_{k=0}^{2n-1}c_k^2,\\
&\le\sum_{k=0}^{2n-1}\lambda_k^2c_k^2
=\|Hu\|_2^2=1.
\end{aligned}
$$

The finite nonempty set of eigenvalues contains an index $k_0$ with $|\lambda_{k_0}|=\alpha$. Choose $\lambda=\lambda_{k_0}$ and $z=e_{k_0}$; taking square roots gives the claimed inequality. The selected $z$ is an eigenvector; the auxiliary vector $u$ generally is not. This example requires no upper bound on the hoppings.

If the upper-bound and repeated-window hypotheses of [@ex-ch39-p2e-full-inverse-euclidean] also hold, use the same unit vector $v$ as in that example to obtain

$$
\begin{aligned}
|\lambda|q(q+1)
&\le2n|\lambda|\,\|Gv\|_2\le2n,\\
\delta:=\min_{\mu\in\operatorname{Spec}(H)}|\mu|
&=|\lambda|\le\frac{2n}{q(q+1)}.
\end{aligned}
$$

This converts the mass estimate for the full inverse into a bound on the spectral distance to zero energy for the same finite open chain.
:::

::: {.example #ex-ch39-p2e-tribonacci-prefix-rate title="A paper spectral bound for the specified even open prefixes"}
Return to the actual word $W$. Fix $0<\rho<1$ and set $t(i)=t_{W_i}$, with $t_A=\rho^2$, $t_B=\rho$ and $t_C=1$. These hoppings satisfy $0<t(i)\le1$ at every position. For each $j\ge4$, use the explicit window in [@ex-ch39-p2e-aligned-tribonacci-windows] and write

$$
\begin{aligned}
m&=2q+1,\qquad s=2a,\qquad N_j=2n,\\
q&\ge1,\qquad a+m\le n,\qquad N_j\le128m.
\end{aligned}
$$

Here $q,a,n$ are natural numbers. Equal letters have equal hoppings, so the word identity inside the window gives

$$
t\bigl(2a+i+(2q+1)\bigr)=t(2a+i)\qquad(0\le i<2q).
$$

The preceding two examples therefore apply to this same $N_j$-site open chain: the local matrix is the block for the shifted hoppings $t(2a+\cdot)$, while the full inverse remains $L(t,n)^{-1}$ for the entire prefix. No external sites are removed and no closing bond is added. Use their common unit vector $v$ to obtain $\delta_{\rho,j}q(q+1)\le N_j$. Since $q\ge1$,

$$
\begin{aligned}
9q(q+1)-2(2q+1)^2&=(q-1)(q+2)\ge0,\\
N_j\delta_{\rho,j}
&\le\frac{N_j^2}{q(q+1)}
\le\frac{128^2(2q+1)^2}{q(q+1)}
\le73728.
\end{aligned}
$$

The constant $73728=128^2\cdot9/2$ is independent of both $j$ and $\rho$; no optimality is claimed. Every substitution iterate starts with $A$. The substitution erases no letter, and this initial letter adds at least one letter, so $L_{j+1}\ge L_j+1$ and $L_j\ge j+1$. Hence $N_j\ge L_j-1\ge j$, and $\delta_{\rho,j}\le73728/N_j\to0$. This tail conclusion needs no separate estimate for $j=1,2,3$.

The bound also gives uniform convergence in the hopping parameter. For any $\varepsilon>0$, take

$$
J=\max\left\{4,\left\lfloor\frac{73728}{\varepsilon}\right\rfloor+1\right\}.
$$

Since $N_j\ge j$, every $j\ge J$ and every $0<\rho<1$ satisfy

$$
0\le\delta_{\rho,j}\le\frac{73728}{N_j}\le\frac{73728}{j}<\varepsilon.
$$

Here $J$ is independent of $\rho$. The conclusion covers the entire open interval; it does not include the degenerate endpoint model at $\rho=0$.

This is a paper application of the displayed window construction, full-inverse mass estimate and finite-dimensional spectral conversion, with no separate Lean verification badge; its full-inverse estimate is derived in [@ex-ch39-p2e-full-inverse-euclidean] from the local theorem [@thm-ch39-p2e-odd-repeat-inverse-mass], and the parameter correspondence is written out above. This finite open-chain spectral bound neither constructs a many-body ground state nor determines entanglement across a spatial cut or the dimension of the Rauzy boundary.
:::

::: {.remark #rem-ch39-p2e-tribonacci-zero-energy-asymptotic title="Zero-Energy Spectral Distance for Every Even Tribonacci Open Chain"}
**Manual derivation.** Fix $0<\rho<1$ and take any even $N\ge2$ and start $s\ge0$. Use the $N-1$ bonds of the actual factor $W_{[s,s+N-1)}$ to form the zero-diagonal open chain $H$ on $N$ sites, with hopping $t_i=\rho^{w(W_{s+i})}$ at bond $i$ and $(w(A),w(B),w(C))=(2,1,0)$. Write $\delta_\rho(s,N)=\min_{\lambda\in\operatorname{Spec}(H)}|\lambda|$. Let $\beta\in(1,2)$ solve $\beta^3=\beta^2+\beta+1$ and set $\Lambda=\beta^4$. For sufficiently large even $N$,

$$
\log\frac1{\delta_\rho(s,N)}
=\frac{2\log(1/\rho)}{(\log\Lambda)^2}(\log N)^2
 +O_\rho(\log N).
$$

All logarithms are natural. Both the error constant and the length threshold can be chosen independently of $s$.

**Intervals in the inverse matrix.** Use the even–odd block decomposition of [@ex-ch39-p2e-open-chain-residual]. The positive diagonal makes the lower bidiagonal block $C$ invertible, and $\delta_\rho(s,N)^{-1}=\|C^{-1}\|_{2\to2}$ because the full-chain energies are the singular values of $C$ and their negatives. Forward substitution gives

$$
\begin{aligned}
\bigl|(C^{-1})_{ij}\bigr|
&=\frac{\prod_{r=j}^{i-1}t_{2r+1}}{\prod_{r=j}^i t_{2r}}\\
&=\rho^{-F(W_{[s+2j,s+2i+1)})},
\qquad 0\le j\le i<N/2.
\end{aligned}
$$

The entries above the diagonal vanish. Each nonzero entry corresponds to an interval of an odd number of bonds starting at a bond $2j$ even in the chain's local numbering. Let $M(s,N)$ be the maximum $F$ over these intervals, with signs starting at plus in each interval. The maximum absolute entry is $\rho^{-M(s,N)}$. The operator norm is at least this absolute entry and at most the Frobenius norm, which is at most $N/2$ times the maximum absolute entry. Thus, with $\alpha=\log(1/\rho)$,

$$
0\le \log\frac1{\delta_\rho(s,N)}-\alpha M(s,N)
\le\log(N/2).
$$

This holds for every even $N\ge2$. At $N=2$, $M(s,2)=w(W_s)$ and $\delta_\rho(s,2)=t_0$, so the error is zero. The zero-site chain has empty spectrum.

**Substitution levels and the upper charge bound.** Use $\tau=\sigma^4$ from Appendix O.2.5. Assign the letters $A,B,C$ length weights $1,\beta-1,\beta^{-1}$, distinct from the charge weights $w$. By $\beta^3=\beta^2+\beta+1$, applying $\sigma$ multiplies the total length weight by $\beta$. Each weight lies between $\beta^{-1}$ and $1$, so for each letter $X$,

$$
\Lambda^j/\beta\le |\tau^j(X)|\le\beta\Lambda^j.
$$

Since $W=\tau^j(W)$, these images partition $W$ into consecutive blocks in word order. Let $P_j$ be the maximum absolute charge of any prefix of a level-$j$ block. Each level-$(j+1)$ prefix has a sequence of complete level-$j$ children and at most one child's prefix. All children have odd length, so the signs for complete children alternate. In the three literal images $\tau(X)$, the zero-based $C$ positions are $3,10$ or just $3$. The signed count of $C$ in any literal prefix therefore has absolute value at most $1$, and the complete $C$ children contribute at most $|c_j|\le 2j+4$ in absolute value. The $A,B$ children have charges $a_j=2$, $b_j=2-(-1)^j$, and there are at most $13$ children altogether. The contribution from $A,B$ children is thus $O(1)$. Consequently,

$$
P_0=2,\qquad P_{j+1}\le P_j+2j+O(1),
\qquad P_j\le j^2+O(j+1).
$$

Choose the least $j\ge0$ with $\Lambda^j/\beta>N-1$. Then $j=\log N/\log\Lambda+O(1)$. Every bond interval in the chain meets at most two level-$j$ blocks. Inside one block, the difference of two prefix charges bounds the absolute charge by $2P_j$. Across a block boundary, the interval is a suffix followed by a prefix. Express the suffix charge using the whole left block and its omitted prefix. The concatenation identity then gives the upper bound $2P_j+2j+4$. Therefore $M(s,N)\le2j^2+O(j+1)$ independently of the start.

**A matching lower bound in every chain.** Take the largest $n\ge0$ with $2\beta\Lambda^{n+1}\le N-1$. For sufficiently large $N$, $n\ge2$ and $n=\log N/\log\Lambda+O(1)$. From any starting bond, the remainder of its level-$(n+1)$ block and the whole next block take at most $2\beta\Lambda^{n+1}$ bonds. The chain therefore contains a complete level-$(n+1)$ block. Every $\tau(X)$ begins with $A$, so this complete block begins with $\tau^n(A)$. Write $b$ for the starting bond of that $A$ block in local coordinates.

Appendix O.2.5 constructs a prefix $U_i$ of $\tau^i(A)$ with length $m_i$ and charge $q_i=1-(-1)^i(i^2+3i+1)$. Since $\tau(A)$ begins with $A$, the words $\tau^i(A)$ form a nested sequence of prefixes. For $1\le k\le n$, both $U_{k-1}$ and $U_k$ are prefixes of the same $\tau^n(A)$ block. The recursion gives $m_k-m_{k-1}=|\tau^k(C)|$, which is positive and odd, so $m_i\equiv i\pmod 2$. The interval $v_k$ between these two prefix ends has odd length and starts at bond $b+m_{k-1}$. Resetting the sign to plus at that bond gives

$$
F(v_k)=(-1)^{k-1}(q_k-q_{k-1})=2k(k+2).
$$

For example, $m_0=0$, $m_1=7$, $m_2=88$ and $q_0=0$, $q_1=6$, $q_2=-10$, so the two intervals have charges $6$ and $16$. Choose $k$ from $n-1,n$ so that $b+k-1$ is even. The resulting $v_k$ starts at a locally even bond and its right endpoint site is in the chain. Thus $M(s,N)\ge2k(k+2)=2n^2+O(n)$. Substituting the levels from the two bounds into the inverse estimate gives the stated leading coefficient.

The existence and value of a limit for the remainder divided by $\log N$, uniformly over starts, remain open here. The maximum $M(s,N)$ selects both a start and an allowed odd length inside a fixed chain, while $E(m)$ in Appendix O.2.5 takes the supremum over starts at a prescribed length $m$. Spatial entropy at half filling depends on the compression of the negative-energy projection to a spatial interval. See [@rem-ch39-p2e-tribonacci-half-filled-interval].

For each fixed $\rho$, the spectral distance decays faster than any inverse power. The preceding example gives the bound $73728/N_j$ for the specified prefixes uniformly over $0<\rho<1$. As $\rho$ tends to $1$, the leading coefficient tends to zero. At $\rho=1$, the sine eigenvectors of the equal-hopping chain give the smallest absolute energy $2\sin(\pi/[2(N+1)])$. By continuity of the finite-matrix eigenvalues, the faster-than-power decay at fixed coupling cannot give a parameter-uniform $o(1/N)$ bound as $\rho$ approaches $1$.
:::

::: {.remark #rem-ch39-p2e-tribonacci-near-zero-mode-fraction title="Fraction of Near-Zero Modes in Finite Tribonacci Open Chains"}
**Manual derivation.** Fix $0<\rho<1$. For integers $N\ge1$ and $s\ge0$, take the actual Tribonacci open chain $H$ with hopping $t_i=\rho^{w(W_{s+i})}$ on bond $i$ for $0\le i<N-1$. Use the weights $w$, substitution $\tau=\sigma^4$, and length multiplier $\Lambda=\beta^4$ from [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]. Let $p_{N,s}(\varepsilon)$ be the number of energies in the closed window $[-\varepsilon,\varepsilon]$, counted with multiplicity and divided by $N$. Put $\alpha=\log(1/\rho)$ and $a_\rho=2\alpha/(\log\Lambda)^2$. For $0<\varepsilon<1$, define using natural logarithms

$$
u=\log\Lambda\sqrt{\frac{\log(1/\varepsilon)}{2\alpha}}.
$$

There are $\varepsilon_0(\rho)\in(0,1)$ and positive constants $c_\rho,C_\rho,K_\rho$ such that for every $0<\varepsilon<\varepsilon_0(\rho)$, every $N\ge1$, and every $s\ge0$,

$$
c_\rho e^{-u}-\frac{3}{N}
\ \le\ p_{N,s}(\varepsilon)\
\le\ C_\rho e^{-u}+\frac{1}{N}.
$$

If $N\ge K_\rho e^u$, then $p_{N,s}(\varepsilon)>0$ and $\log(1/p_{N,s}(\varepsilon))=u+O_\rho(1)$, with the remainder uniform in $N,s,\varepsilon$.

For the lower bound, start with an odd integer $k\ge3$. In the decomposition $W=\tau^{k+2}(W)$, each complete block $\tau^{k+2}(X)$ begins with $\tau^{k+1}(A)$. Write $j$ for its first bond in chain coordinates and use the sites $b=j+m_{k-1}$, $d=j+m_k$, and $c=j+m_{k+1}$. Here $m_i=|U_i|$, where $U_i$ is a prefix of $\tau^i(A)$ with alternating charge $q_i=1-(-1)^i(i^2+3i+1)$. Since the words $\tau^i(A)$ are nested, all three $U_i$ are prefixes of the initial $\tau^{k+1}(A)$ block. The prefix recursion above gives $m_{i+1}-m_i=|\tau^{i+1}(C)|>0$, and a nonempty suffix follows $U_{k+1}$. Hence $b<d<c$ lie in the block's bond index range and are all physical sites. Since $m_i\equiv i\pmod 2$, $d-b$ is odd and $c-b$ is even, for either parity of $j$. The proof of [@thm-ch39-p2e-tribonacci-prefix-log-refutation] supplies the prefixes and their charges.

Write $F([v,z))$ for the alternating charge of chain bonds $v,\ldots,z-1$, starting with a plus sign. Since $m_{k-1}$ is even, resetting the sign at $b$ gives

$$
\begin{aligned}
F([b,d))&=q_k-q_{k-1}=2k(k+2),\\
F([b,c))&=q_{k+1}-q_{k-1}=-4k-6.
\end{aligned}
$$

Take a trial vector $x$ supported on $b+1,b+3,\ldots,c-1$. Set $x_{b+1}=1/t_b$ and, for $i=b+1,b+3,\ldots,c-3$, set

$$
x_{i+2}=-\frac{t_i}{t_{i+1}}x_i.
$$

All rows of the same parity as the support vanish. The two hopping terms cancel at each intermediate site $i+1$ in the recurrence. The initial value and recurrence give $|x_i|=\rho^{-F([b,i))}$ at every site in the support. Only $b,c$ can contribute to $Hx$. Their components are $t_bx_{b+1}=1$ and $t_{c-1}x_{c-1}$, whose absolute value is $\rho^{-F([b,c))}=\rho^{4k+6}$. Thus

$$
\|x\|_2\ge |x_d|=\rho^{-2k(k+2)},\qquad
\frac{\|Hx\|_2}{\|x\|_2}\le\sqrt{2}\,\rho^{2k(k+2)}.
$$

Choose the least odd integer $k$ at least $\max\{3,u/\log\Lambda\}$. For sufficiently small $\varepsilon$, $k<u/\log\Lambda+2$ and $\sqrt{2}\,\rho^{2k(k+2)}\le\varepsilon\sqrt{2}\,e^{-4\alpha k}\le\varepsilon$. Normalize the vector from each complete block. Their supports are disjoint, and the images under $H$ also have disjoint supports because each image lies within its own block's bond index range. Every $y$ in the span therefore satisfies $\langle y,H^2 y\rangle=\|Hy\|_2^2\le\varepsilon^2\|y\|_2^2$. The min–max principle gives at least one eigenvalue of $H^2$ in $[0,\varepsilon^2]$ per complete block. This counts eigenvalues of $H$ in the closed window with their multiplicities.

Each block has at most $\beta\Lambda^{k+2}\le\beta\Lambda^4 e^u$ bonds, and at most two partial blocks meet the ends of the $N-1$ bond word. There are at least $(N-1)/(\beta\Lambda^4 e^u)-2$ complete blocks, which gives the lower bound with $c_\rho=1/(\beta\Lambda^4)$. The block length estimate comes from [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic].

For the upper bound, the spectral distance estimate gives a constant $B_\rho>0$ such that $\log(1/\delta_\rho(s,m))\le a_\rho(\log m)^2+B_\rho\log m$ for all sufficiently large even lengths $m$, with a threshold independent of $s$. For the remaining even lengths $m\ge2$, there are finitely many possible bond words and positive hopping makes each even chain invertible. These short chains have a common positive lower bound on the spectral distance. Choose $D_\rho>B_\rho/(2a_\rho)$ and let $L$ be $e^{u-D_\rho}$ rounded down to an even integer. For sufficiently small $\varepsilon$, $L\ge e^{u-D_\rho}/2$, and for even $m\le L$ in the range of the spectral distance estimate,

$$
\begin{aligned}
\log(1/\delta_\rho(s,m))&\le a_\rho(u-D_\rho)^2+B_\rho(u-D_\rho)\\
&<a_\rho u^2=\log(1/\varepsilon).
\end{aligned}
$$

The strict inequality follows because expansion gives $B_\rho-2a_\rho D_\rho<0$ as the coefficient of $u$ after subtracting $a_\rho u^2$. Taking $\varepsilon$ below the common lower bound for short chains gives $\delta_\rho(s,m)>\varepsilon$ for every even $2\le m\le L$. See [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic].

For even $N$, partition the sites into blocks of length $L$ and a possibly empty even remainder. The direct sum after cutting the bonds between blocks has no energies in the closed window. Each cut changes the matrix by rank at most two, and there are at most $N/L$ cuts. For two Hermitian matrices of the same size with difference of rank $r$, intersecting the spectral subspace for a cumulative count with the kernel of the difference loses at most $r$ dimensions. Applying min–max in both directions bounds the absolute difference of cumulative counts by $r$, for both strict and inclusive thresholds. The closed-window count is $\#\{\lambda\le\varepsilon\}-\#\{\lambda<-\varepsilon\}$, so restoring the bonds adds at most $4N/L$ energies to the window. If $N$ is odd, deleting the last site gives an even principal submatrix. By interlacing, each of the two cumulative counts for the full chain exceeds the corresponding count for the submatrix by zero or one, so the closed-window count increases by at most one. The one-site chain has just one zero energy. It follows that $C_\rho=8e^{D_\rho}$ suffices.

Take $K_\rho\ge6/c_\rho$. For $N\ge K_\rho e^u$, the bounds give $(c_\rho/2)e^{-u}\le p_{N,s}(\varepsilon)\le(C_\rho+1/K_\rho)e^{-u}$, and taking logarithms yields the stated estimate. In an even chain the energies pair with opposite signs and zero is absent, so $p_{N,s}(\varepsilon)$ is also the fraction of occupied negative energies in $[-\varepsilon,0)$ at half filling.
:::

On the planar patches, the proximity graph state has gap $1$ and entropy $\Theta(R_n^{D_F})$ across the subtile cut under one local rule independent of the cut. See [Appendix O.2.2](ch39-s05-s08-s02-maximal-entropy.md#sec-ch39-s05-s08-s02-maximal-entropy). The half-filled chain has the interval entropy bound derived below, and for each fixed threshold the half-lengths $n$ whose $2n$-site midpoint entropy exceeds it have natural density one. [@rem-ch39-p2e-tribonacci-half-filled-interval] At every start the midpoint entropy stays bounded on a subsequence. [@rem-ch39-p2e-tribonacci-bounded-midpoints] At typical half-lengths the midpoint entropy has logarithmic order. [@rem-ch39-p2e-tribonacci-typical-midpoint-order] Stationary moments determine the typical coefficient. [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient] Stricter interaction rules remain open. [@prob-ch39-p2e-fractal-horizon]

The following full-sequence convergence theorem needs only the actual prefixes constructed in the proof of [@thm-ch39-p2e-tribonacci-prefix-log-refutation]: their charge is positive and unbounded at odd levels, making one entry of the full inverse sufficiently large.

::: {.theorem #thm-ch39-p2e-tribonacci-open-chain-zero-gap title="Vanishing Spectral Distance for Actual Positive Tribonacci Open Chains" lean="D5/S3/Quantum/Dynamics/TribonacciOpenPathGap.gap_tendsto_zero"}
Let $W$ be the actual fixed word starting from $A$ for $\sigma(A)=AB$, $\sigma(B)=AC$, $\sigma(C)=A$, with weights $w(A)=2$, $w(B)=1$, $w(C)=0$. For each fixed real $0<\rho<1$, set $t_i=\rho^{w(W_i)}$. For integers $j\ge1$, define

$$
\begin{aligned}
L_j&=|\sigma^j(A)|,\qquad N_j=2\lfloor L_j/2\rfloor,\\
(h_{\rho,j})_{ab}&=\begin{cases}
t_a,&a+1=b,\\
t_b,&b+1=a,\\
0,&\text{otherwise},
\end{cases}\quad 0\le a,b<N_j,\\
\delta_{\rho,j}&=\min\{|\lambda|:\lambda\in\operatorname{Spec}(h_{\rho,j})\}.
\end{aligned}
$$

The matrix acts on $\mathbb C^{N_j}$, has zero diagonal and only the nearest-neighbor physical bonds $t_0,\ldots,t_{N_j-2}$, and has no closing bond between the endpoints. All its eigenvalues are real. Then

$$
\lim_{j\to\infty}\delta_{\rho,j}=0.
$$

Equivalently, for every $\varepsilon>0$ there is an integer $J\ge1$ such that every integer $j\ge J$ satisfies $0\le\delta_{\rho,j}<\varepsilon$.
:::

::: {.proof #pf-ch39-p2e-tribonacci-open-chain-zero-gap}
This proof follows the statement and argument of [the source declaration `gap_tendsto_zero`](lean:D5/S3/Quantum/Dynamics/TribonacciOpenPathGap.gap_tendsto_zero).

First fix an actual prefix of odd length, then use that same prefix in every sufficiently long open chain. Recall $\tau=\sigma^4$, $F$, and the words from the proof of [@thm-ch39-p2e-tribonacci-prefix-log-refutation]:

$$
U_0=\varepsilon,\qquad U_{n+1}=\sigma^{4(n+1)}(C)U_n,\qquad m_n=|U_n|.
$$

That proof established the literal prefix identity $U_n=W_{[0,m_n)}$ and $F(U_n)=1-(-1)^n(n^2+3n+1)$. Each prepended block $\sigma^{4(n+1)}(C)$ has odd length, so $m_{n+1}\equiv1+m_n\pmod2$. Starting from $m_0=0$, induction gives $m_n\equiv n\pmod2$. Thus for every odd $n$ we can write

$$
m_n=2q+1,\qquad F(U_n)=(n+1)(n+2)>0.
$$

Suppose $N_j\ge m_n+1$ and put $M=\lfloor L_j/2\rfloor$, so $N_j=2M$ and $q<M$. Take the entire physical open chain $H=h_{\rho,j}$. Use the bidiagonal block $B=L(t,M)$, positive block $C$, and $D=\operatorname{diag}((-1)^r)_{r=0}^{M-1}$ from [@ex-ch39-p2e-open-chain-residual]. They satisfy

$$
\begin{aligned}
B_{r,r}&=t_{2r},\qquad B_{r,r-1}=-t_{2r-1},\\
D^2&=I,\qquad DCD=B.
\end{aligned}
$$

The second entry formula applies for $1\le r<M$. Every $t_i>0$, so $B$ has nonzero diagonal, its ordinary inverse $G=B^{-1}$ exists, and $C^{-1}=DGD$. Ordering the sites as evens $2r$ followed by odds $2r+1$ gives the full chain and its inverse as

$$
\begin{aligned}
H&=\begin{pmatrix}0&C\\C^{\mathsf T}&0\end{pmatrix},\\
H^{-1}&=\begin{pmatrix}0&(C^{-1})^{\mathsf T}\\C^{-1}&0\end{pmatrix}.
\end{aligned}
$$

Both displays use the permuted coordinates; they also establish invertibility of $H$. Forward substitution starts the first column at $G_{0,0}=1/t_0$ and gives $t_{2r}G_{r,0}=t_{2r-1}G_{r-1,0}$ for $1\le r<M$. Hence

$$
G_{q,0}=\frac{\prod_{r=0}^{q-1}t_{2r+1}}{\prod_{r=0}^{q}t_{2r}}>0.
$$

This is the preceding Green-entry formula at start zero, with empty numerator product $1$ when $q=0$. Returning to physical sites, the signs in $D$ give $(H^{-1})_{2q+1,0}=(-1)^qG_{q,0}$. Substituting the actual hoppings $t_i=\rho^{w(W_i)}$, and retaining the final even bond $t_{2q}$ in the denominator, yields

$$
\begin{aligned}
|(H^{-1})_{2q+1,0}|&=G_{q,0}\\
&=\rho^{-\sum_{i=0}^{2q}(-1)^iw(W_i)}\\
&=\rho^{-F(U_n)}=\rho^{-(n+1)(n+2)}.
\end{aligned}
$$

The physical bonds used are exactly those with indices $0,\ldots,2q$, and site $2q+1<N_j$ is present. The condition $N_j\ge|U_n|+1$ retains this last bond and its right endpoint. This is an entry of the inverse of the full $N_j$-site matrix: all outside sites remain, no inverse of a local compression replaces it, and no boundary bond is added.

The spectral step uses the induced operator norm on complex Euclidean space, $\|T\|_{2\to2}=\sup_{\|v\|_2=1}\|Tv\|_2$. Testing on the unit coordinate vector $e_0$ gives

$$
|(H^{-1})_{2q+1,0}|\le\|H^{-1}e_0\|_2\le\|H^{-1}\|_{2\to2}.
$$

This is not the maximum-entry norm. The invertible Hermitian matrix $H$ has a Hermitian inverse whose eigenvalues are the reciprocals of its own. By the finite-dimensional spectral theorem, the Euclidean operator norm of $H^{-1}$ is its largest absolute eigenvalue. Therefore some real eigenvalue $\lambda$ of the original matrix satisfies

$$
\begin{aligned}
|\lambda|&=\|H^{-1}\|_{2\to2}^{-1},\\
0\le\delta_{\rho,j}&\le|\lambda|\le\rho^{(n+1)(n+2)}.
\end{aligned}
$$

Finally, given $\varepsilon>0$, choose a natural number $k$ with $\rho^k<\varepsilon$, which is possible since $0<\rho<1$, and fix the odd integer $n=2k+1$. Since $(n+1)(n+2)\ge k$, the bound above is below $\varepsilon$. The actual iterate lengths satisfy $L_j\ge j+1$, hence $N_j\ge L_j-1\ge j$. Thus there is $J\ge1$ such that every $j\ge J$ satisfies $N_j\ge m_n+1$ and admits the estimate from this same prefix. The level $n$ is chosen once from $\rho,\varepsilon$; every subsequent $j\ge J$ then satisfies $0\le\delta_{\rho,j}<\varepsilon$. This proves convergence along all indices, rather than just a selected subsequence.

The source declaration defines `gap` at $j=0$ to be $0$ to avoid the empty eigenvalue set of a zero-dimensional matrix. For $j\ge1$, $L_j\ge2$, and its definition is precisely the minimum absolute value of the nonempty finite real spectrum used here. This single-value convention does not affect the limit.

The full proof is checked by the Lean kernel.
:::

This standalone convergence theorem states only the full-sequence limit for each fixed positive $\rho$; its single-inverse-entry argument supplies no $1/N_j$ rate. The preceding [@ex-ch39-p2e-tribonacci-prefix-rate] already gives the stronger paper bound $73728/N_j$ and convergence uniform in the parameter, using actual repeated windows and full-inverse mass. The sharp asymptotic for fixed coupling and arbitrary starts is given in [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic]. The relation between this open chain's cuts and its internal window geometry remains to be established.

**Strong-$C$ filling (manual application of the area law).** Take a nonempty open chain with a contiguous bond word from $W$, hoppings $(\rho^2,\rho,1)$ for $A,B,C$ and fixed $0<\rho<(\sqrt5-1)/2$. Set $b=\rho+\rho^2$ and let $k$ count $C$ bonds. Every substitution image starts with $A$ and any non-$A$ letter is terminal, so non-$A$ letters are never adjacent. The factor $CAC$ would require adjacent $AC$ images of consecutive $B$ letters and is therefore absent. The odd–even hopping block $T$ has nonincreasing singular values $\sigma_i$. Its positive values give energy pairs $\pm\sigma_i$. Selecting rows and columns at $C$ dimer endpoints gives a permuted identity. A bond between dimers would be the middle bond of $CAC$, $CBC$, or $CCC$, all excluded. Singular-value min–max gives $\sigma_k\ge1$ for $k>0$.

After removing the rank-$k$ matching, each site meets at most two bonds, at most one of them $B$. The absolute row and column sums thus give remainder norm at most $b$, so $\sigma_{k+1}\le b$ whenever defined. At $\mu=-(1+b)/2$, exactly $k$ levels lie below $\mu$, with zero modes above it. Filling these levels gives the unique Slater ground state of $\sum_i(\varepsilon_i-\mu)n_i$ (vacuum if $k=0$). Each occupation change costs at least $(1-b)/2$, bounding the Fock gap.

The finite open-chain Jordan–Wigner map in the site occupation basis gives uniformly bounded nearest-neighbor spin terms and on-site fields. Hastings uniformly bounds the gapped state's prefix entropy at fixed $\rho$. Purity and subadditivity bound every interval's entropy by the sum for its complementary end segments.

The specified even prefixes start with $A$, leaving the first site unmatched, so $k<N_j/2$. For $N_3=6$, the bond word $ABACA$ gives one occupied mode at strong-$C$ filling and three at half filling. [Hastings, *An area law for one-dimensional quantum systems*](https://doi.org/10.1088/1742-5468/2007/08/P08024)

**Filling all $B,C$ dimers (manual derivation).** On an actual finite open chain, let $k$ be the number of bonds of type $B$ or $C$. They form a matching. For $0<\rho<1/(2\sqrt2)$, the chemical potentials $\mu=\mp\rho/2$ select respectively $k$ and $N-k$ particles on $N$ sites. Both grand-canonical ground states are unique, with a gap at least $\rho/2-\sqrt2\,\rho^2$ uniformly over the chains. For a contiguous site interval $I$, let $S(I)$ be the spatial entropy of the corresponding fixed-particle-number ground state and let $\nu(I)\in\{0,1,2\}$ count matching bonds with exactly one endpoint in $I$. At either filling,

$$
S(I)=\nu(I)\log 2+O\!\left(\rho^2\log(1/\rho)\right)\qquad(\rho\downarrow0).
$$

The error is uniform in chain length, starting site, and interval, and its order is sharp. For each fixed $0<\rho<1/(2\sqrt2)$, the interval entropies are bounded uniformly in the same variables. For the bulk gap throughout $0<\rho<1$ and the role of a physical open end, see [Appendix O.2.6.1](ch39-s05-s08-s06-s01-dimer-bulk-bands.md).

Keep just the $B,C$ hoppings in $H_0$. Its nonzero eigenvalues are one pair $\pm\rho$ or $\pm1$ per dimer. The remaining sites are singletons at energy zero. The perturbation $V=H-H_0$ contains only $A$ bonds and obeys $\|V\|\le\sqrt2\,\rho^2$. Indeed a run $AAA$ would require two consecutive one-letter images $\sigma(C)=A$ before the third $A$. The preimage has no $CC$. Thus the nonzero components of $V$ are paths of one or two bonds, of norms $\rho^2$ or $\sqrt2\,\rho^2$. Weyl's bound along $H_0+tV$, $0\le t\le1$, preserves the stated gap about either chemical potential and the number of occupied levels. Occupying all levels below it gives the unique Fock ground state. Along growing actual factors, $k/N\to1-\beta^{-1}$ uniformly in the starting site. The letter frequencies are proportional to $(1,\beta^{-1},\beta^{-2})$ and sum to one after division by $\beta$. To see uniformity, first divide a long factor into complete blocks of a fixed substitution depth and two partial end blocks. Primitivity and the Perron eigenvector give the same limiting frequencies in each of the three long block types. Taking the factor length limit first makes the two end blocks negligible.

For the small-$\rho$ estimate use $\mu=-\rho/2$, $P=\mathbf1_{(-\infty,\mu)}(H)$ and the corresponding $P_0$ for $H_0$. Put $q=2\sqrt2\,\rho<1$. At $z=\mu+it$ the block diagonal resolvent $R_0(z)=(z-H_0)^{-1}$ has norm at most $(t^2+(\rho/2)^2)^{-1/2}$. In the vertical-line integral for $P-P_0$ only terms $(R_0 V)^jR_0$, $j\ge1$, occur. For each eigenvalue $E$, the symmetric scalar integral of $(\mu+it-E)^{-1}/(2\pi)$ is $\tfrac12\operatorname{sgn}(\mu-E)$. The constant cancels between the two projections. The norm integral of the $j$th term, including the factor $1/(2\pi)$, is bounded by

$$
\frac{q^j}{2\pi}\int_{-\infty}^{\infty}(1+y^2)^{-(j+1)/2}\,dy
\le \tfrac12q^j .
$$

This integrable geometric series justifies termwise integration. Order the singleton and dimer blocks along the chain. Each factor $V$ connects only neighboring blocks. A matrix block of $P-P_0$ between blocks at distance $r$ therefore has norm at most $q^{\max(1,r)}/[2(1-q)]$.

For a prefix cut, at most one block meets both sides, and at block distance $r\ge1$ at most $r+1$ ordered block pairs straddle the cut. Each restricted block has trace norm at most twice its operator norm because its dimensions are at most two. For an interval, split its complement into the two end segments and apply this estimate at each boundary. Let $Q$ project onto $I$, and put $U=1-2P$, $U_0=1-2P_0$, $Z=QU(1-Q)$ and $Z_0=QU_0(1-Q)$. The resolvent series gives $\delta=\|U-U_0\|\le q/(1-q)$, and the block sum gives $\epsilon=\|Z-Z_0\|_1=O(\rho)$ uniformly for $0<\rho\le1/8$. The block sum is finite throughout $q<1$.

The fixed-number argument below applies to these Slater states. When $I$ is moved before the left segment, the two amplitudes in each nonzero term of the site partial trace have the same interval occupation count, so their exchange signs cancel. The ordinary site entropy is therefore $\operatorname{Tr}h(QPQ|_{\operatorname{ran}Q})$. As in O.2.8, this equals $\sum_j\varphi(z_j)$, where $z_j$ are the singular values of $Z$ in decreasing order and $\varphi(z)=h((1-\sqrt{1-z^2})/2)$ is $1$-Lipschitz. The singular values of $Z_0$ are $1$ for each of the $\nu=\nu(I)$ split dimers and zero otherwise. [@rem-ch39-p2e-tribonacci-maximal-entropy-coefficient]

On the span of the $\nu$ split-dimer endpoints in $I$, $QU_0x=0$. Since $U$ is unitary, $\|Z^*x\|^2=\|x\|^2-\|QUx\|^2\ge(1-\delta^2)\|x\|^2$ there. For $\delta<1$, min–max gives $z_j\ge\sqrt{1-\delta^2}$ for $j\le\nu$, so these terms lose at most $\nu\delta^2$ from $\nu\log 2$. Trace-norm variation of singular values gives $\sum_{j>\nu}z_j\le\epsilon$. The bounds $p=(1-\sqrt{1-z^2})/2\le z^2/2$ and $h(p)\le p\log(e/p)$ give $\varphi(z)\le z^2\log(e/z)$. As $z\log(e/z)$ increases on $[0,1]$, for $\epsilon\le1$ we obtain

$$
-\nu\delta^2\le S(I)-\nu\log 2\le\epsilon^2\log(e/\epsilon),
$$

with the right side taken as zero at $\epsilon=0$. This gives the uniform error. For every fixed $q<1$, $\varphi(z)\le z$ also gives $S(I)\le\|Z\|_1\le 2+\epsilon$.

The alternating site-sign operator $D$ satisfies $DHD=-H$. The occupied projection at $\mu=+\rho/2$ is $1-DPD$. Its interval occupations are complementary to those at $\mu=-\rho/2$, giving exactly the same entropy.

For sharpness, take the actual prefix $ABA$ as the bond word of a four-site chain and let $I=\{0\}$ be the first site. Here $k=1$ and $\nu(I)=0$. The energy $E=(\rho+\sqrt{\rho^2+4\rho^4})/2$ has eigenvector proportional to $(u,1,1,u)$, where $u=\rho^2/E$. Applying $D$ gives the sole occupied mode at $\mu=-\rho/2$, of energy $-E$. The first-site occupation is $p=u^2/[2(1+u^2)]=\rho^2/2+O(\rho^4)$, so $S(I)=h(p)=\rho^2\log(1/\rho)+O(\rho^2)$. This attains the error order at both fillings.

**The common chemical-potential interval.** Fix $0<\rho<1$ and put $a=\rho^2$. For $w\in\{BCB,BCBCB,BCBBCB\}$, let $D_w$ be upper bidiagonal with diagonal $\rho$ at $B$ and $1$ at $C$, and superdiagonal $a$. Write $L(\rho)=\min_w\sigma_{\min}(D_w)$. The chemical potentials $\mu=-\eta$ and $+\eta$, with $\eta>0$, select the unique $k$- and $(N-k)$-particle ground states with a common positive gap over every actual nonempty finite open chain exactly when

$$
\sqrt2\,a<\eta<L(\rho).
$$

For all even site counts $N\ge2$ and all starts, the exact interval is $a<\eta<L(\rho)$. The latter interval also applies exactly to the family with $k\ge1$, with either parity. For each family and admissible $\eta$, the infimum of the Fock gaps is $\min\{\eta-E,L(\rho)-\eta\}$, where $E$ is the lower endpoint.

To reconstruct the bond words, use $\sigma(A)=AB$, $\sigma(B)=AC$, $\sigma(C)=A$. Every image starts with $A$, and $B$ and $C$ occur only at image ends, so the words between consecutive $A$'s are empty, $B$, or $C$. Substituting each gap and appending the initial $A$ of the next image gives $A,ACA,AA$ between consecutive $B$'s. Repeating gives $ABA,ABAABA,ABABA$ between consecutive $C$'s. Each $AA$ consists of $\sigma(C)$ and the first $A$ of the next image. Thus if $v$ lies between consecutive $C$'s, the marked word is $A\sigma(v)AA$. Stripping both $AA$ markers gives $BACAB,BACABABACAB,BACABACAB$. In the order $BCB,BCBCB,BCBBCB$ of their dimer lists, the complete marked words start at zero-based bond positions $43,19,6$ in $\sigma^7(A)$. Primitivity gives recurrent copies of every finite factor with a complete marker on either side.

Order the eigenvalues of $H$ as $\lambda_1\ge\cdots\ge\lambda_N$. For $k\ge1$, compress to the $2k$ dimer endpoints. An $AA$ gap disconnects this compression. Its components have odd–even blocks $D_w$ or their transposes, with possible contiguous truncations at the physical ends. The inverse of a contiguous bidiagonal truncation is the corresponding principal block of the full inverse, so truncation can only increase the least singular value. Interlacing gives $\lambda_k\ge L(\rho)$. Each stripped word is itself an actual even chain with $N=2k$, so the minimizing word attains equality.

For the other edge with $k\ge1$, retain every site outside the dimers and one endpoint per dimer. Keep all right endpoints if there is no trailing $AA$, and all left endpoints if there is a trailing but no leading $AA$. With $AA$ at both ends, keep the right endpoint of the first dimer and the left endpoints of all later dimers. The switch crosses a single $A$, since the first complete word between markers has at least three dimers joined by single $A$'s. An internal $AA$ then meets at most one retained dimer endpoint, and a boundary $AA$ retains just its bond between sites outside the dimers. The compression consists of isolated sites and isolated bonds of weight $a$, so interlacing gives $\lambda_{k+1}\le a$. For $k=0$ the only bond words are empty, $A$, and $AA$, with largest energies $0,a,\sqrt2\,a$. The two-site $A$ and three-site $AA$ occur at positions $0$ and $6$ in $\sigma^4(A)$ and attain the respective lower endpoints. The five-site $AABA$ at position $6$ attains the lower endpoint $a$ among chains with dimers. It has eigenvalue $a$ with vector $(1,1,0,-a/\rho,-a/\rho)$ and $\lambda_1\ge\rho>a$. Alternating site signs pair the energies. The Fock gap is the distance to the one-particle spectrum, and each active endpoint gives a zero excitation energy on its witness. Crossing it changes the prescribed count there. In particular, the original $\eta=\rho/2$ works exactly for $\rho<1/(2\sqrt2)$ over all chains and $\rho<1/2$ over even chains, since $L(\rho)\ge\rho-a$.

The even-chain interval is nonempty exactly for $\rho<(\sqrt5-1)/2$. The all-chain interval is nonempty exactly for $\rho<\rho_*$, where $\rho_*$ is the unique solution of $L(\rho_*)=\sqrt2\,\rho_*^2$ and

$$
\frac{509071787}{10^9}<\rho_*<\frac{509071788}{10^9}.
$$

Indeed, put $m_j=1$ at $B$ and $m_j=2$ at $C$. After alternating diagonal sign conjugation, the inverse of $D_w/a$ has entries $\rho^{m_i+\cdots+m_j}$ for $i\le j$. Increasing $\rho$ to $\rho'$ multiplies each nonzero entry by at least $\rho'/\rho>1$. Testing on nonnegative vectors shows that the operator norm strictly increases, so $L(\rho)/a$ decreases strictly and continuously. For $x=\rho^{-2}$, the leading minors of $(D_w/a)^*(D_w/a)-cI$ obey

$$
p_0=1,\quad p_1=x^{m_1}-c,\quad
p_j=(x^{m_j}+1-c)p_{j-1}-x^{m_{j-1}}p_{j-2}.
$$

At $c=1$ and $x=(3+\sqrt5)/2$, use $x^2=3x-1$. All three lists start with $x-1,4x-2,5x-2$. The lists for $BCBCB$ and $BCBBCB$ continue with $24x-9,29x-11$ and $3x-1,8x-3,0$, respectively. Positive preceding pivots and the last zero give $L/a=1$. At $c=2$ the lower rational bound gives all positive minors. The upper rational bound changes only the last minor for $BCBBCB$ to a negative sign, certifying the bracket.

On every two-sided chain with factors from $W$, $a<\eta<L(\rho)$ suffices for the one-particle gap bound $g=\min\{\eta-a,L(\rho)-\eta\}$ at $\pm\eta$. Place a finitely supported vector and its nearest neighbors inside an even finite window and pass $\|(H-\mu)v\|\ge g\|v\|$ to the full operator by density. Approximate a continuous cutoff agreeing with the Fermi step on the gapped spectra by polynomials to obtain local convergence from these windows. For a fixed polynomial, the bulk and window diagonals agree away from a bounded collar at each end. Applying the finite dimer counts to the normalized traces gives bulk densities $1-\beta^{-1}$ and $\beta^{-1}$. At $z=\mu+it$, the interval-to-complement resolvent block has rank at most two and norm bounded by $\min\{g^{-1},2/t^2\}$ by the block resolvent identity. Integrating on the vertical line bounds $\|Z\|_1$ uniformly, and $S(I)\le\|Z\|_1$. Local convergence also transfers the small-$\rho$ split-dimer estimate above. The sharp two-sided gap endpoints remain open.

::: {.remark #rem-ch39-p2e-tribonacci-half-filled-interval title="Interval Entropy at Half Filling in Actual Tribonacci Open Chains"}
**Manual derivation.** Fix $0<\rho<1$. Let $W$ be the Tribonacci fixed word starting from $A$, with substitution $A\mapsto AB$, $B\mapsto AC$, $C\mapsto A$. For every even $N\ge2$ and start $s\ge0$, use the $N-1$ bonds of the actual factor $W_{[s,s+N-1)}$. The full single-particle Hamiltonian $H$ on sites $0,\ldots,N-1$ has zero diagonal and hopping $t_{W_{s+i}}$ across $(i,i+1)$, where $(t_A,t_B,t_C)=(\rho^2,\rho,1)$. There is no closing bond between the physical ends. The bidiagonal block below makes this even open chain invertible, and the alternating site signs pair positive and negative energies. Filling the $N/2$ modes of the negative-energy projection $P_-$ therefore gives the unique Slater ground state at $\mu=0$. For a set of sites $I$, let $S(I)$ be the entropy of its reduced state in the site occupation tensor product, using natural logarithms. For every interval $I$,

$$
S(I)\le C_\rho\bigl[\log(2+\min\{|I|,N-|I|\})\bigr]^2 .
$$

The constant $C_\rho$ is independent of $N$, $s$, and the position of $I$. Odd intervals have $S(I)\ge\ln 2$, and a single site has entropy exactly $\ln 2$.

Let $J:\mathbb C^{|I|}\to\mathbb C^N$ include the interval coordinates, $Q=JJ^*$ project onto them, and $C_I=J^*P_-J$ be the interval correlation matrix. The Slater entropy is $S(I)=\operatorname{Tr}h(C_I)$, with $h(x)=-x\log x-(1-x)\log(1-x)$ and $h(0)=h(1)=0$. To apply the prefix formula to an interior interval, move $I$ ahead of the left segment, keeping the order within each of the three segments. This multiplies a Slater determinant amplitude by $(-1)^{n_L n_I}$, where $n_L,n_I$ are the occupation counts of the left segment and interval. Each product in the partial trace holds the exterior occupation string fixed. The full state has fixed particle number, so the two nonzero amplitudes in the product have the same $n_I$ and the signs cancel. The ordinary prefix partial trace in the new order is thus exactly the original interval reduced state. [Appendix O.2.3 derives the Slater prefix formula and cites Peschel's original calculation.](ch39-s05-s08-s03-slater-prefix.md#rem-ch39-p2e-physical-tribonacci-interface)

The alternating site-sign matrix $D=\operatorname{diag}((-1)^i)$ satisfies $DHD=-H$, so $DP_-D=1-P_-$. Its restriction $D_I=J^*DJ$ gives $D_IC_ID_I=1-C_I$. The correlation eigenvalues pair as $x,1-x$. An odd-dimensional compression has at least one eigenvalue $1/2$, contributing $\ln 2$. For a single site $i$, $(P_-)_{ii}=1-(P_-)_{ii}$, so its empty and occupied states each have probability $1/2$, and its entropy is $h(1/2)=\ln 2$.

For a nonempty even interval $I$, write $\ell=|I|$ and let $a$ be its first site. Deleting the cut bonds gives the local open-chain matrix $H_I=J^*HJ$, with internal hoppings $u_r=t_{W_{s+a+r}}$ for $0\le r\le\ell-2$. In local even–odd site order its off-diagonal block $T$ is lower bidiagonal, with diagonal $u_{2i}$ and subdiagonal $u_{2i-1}$. The positive diagonal makes the block invertible, including when $I$ is the full chain. Bidiagonal substitution gives, for $0\le j\le i<\ell/2$,

$$
\bigl|(T^{-1})_{ij}\bigr|
=\frac{\prod_{r=j}^{i-1}u_{2r+1}}{\prod_{r=j}^{i}u_{2r}}
=\rho^{-F(v)},\qquad v=W_{[s+a+2j,s+a+2i+1)} .
$$

The entries above the diagonal vanish. The factor $v$ has $2(i-j)+1$ bonds, and $F(v)$ is its alternating charge with weights $(2,1,0)$ and an initial plus sign. The frozen charge bound gives $|F(v)|\le C_0[\log(|v|+2)]^2$, with one constant $C_0$ for all factors. [@thm-ch39-p2e-tribonacci-uniform-log-squared]

The off-diagonal blocks of $H_I^{-1}$ are $T^{-1}$ and its adjoint in reversed positions, so the entry bound yields

$$
\|H_I^{-1}\|\le \ell\,\rho^{-C_0[\log(\ell+2)]^2},
\qquad
\delta:=\min_{\lambda\in\operatorname{Spec}H_I}|\lambda|=\|H_I^{-1}\|^{-1}>0 .
$$

Here $\|\cdot\|$ is the operator norm. The maximum absolute row sum is at most $2$, so all absolute energies of $H_I$ lie in $[\delta,2]$. The same block decomposition for the full open chain appears in [@ex-ch39-p2e-open-chain-residual].

Let $b$ count the physical bonds from $I$ to its complement within the chain, so $0\le b\le2$. Each cut bond contributes a rank-one term to $K=HJ-JH_I$, giving $\operatorname{rank}K\le b$. Write $P_\pm$ and $R_\pm$ for the positive and negative spectral projections of $H$ and $H_I$, respectively. For either sign, let $X_\pm=P_\mp J R_\pm$ act from the $R_\pm$ subspace to the $P_\mp$ subspace. If $A,B$ are the full and local absolute-energy operators on those respective target and source subspaces, then for $X=X_\pm$,

$$
AX+XB=\mp P_\mp K R_\pm,\qquad A\ge0,\quad \delta\le B\le2 .
$$

For $t>0$, set $M_t(U)=(U-t)(U+t)^{-1}$, where scalars in operator expressions stand for multiples of the identity. Multiplication gives

$$
X-M_t(A)X M_t(B)
=2t(A+t)^{-1}(AX+XB)(B+t)^{-1}.
$$

The difference has rank at most $b$ and norm at most $2$, since $\|X\|\le1$ and both transforms are contractions. Use $k=1+\lfloor\log_2(2/\delta)\rfloor$ shifts $t_j=2^j\delta$ for $0\le j<k$. Each eigenvalue $\lambda$ of $B$ lies in $[t_j,2t_j]$ for some $j$. Its transform for that shift has absolute value at most $1/3$, and every other factor has absolute value at most $1$. The product on the $B$ side has norm at most $1/3$, and the product on the $A$ side has norm at most $1$. Telescope the difference between $X$ and the result of multiplying in all the factors on both sides. Each summand is a difference of rank at most $b$ as above, multiplied on both sides by contractions. Writing $\|\cdot\|_1$ for the trace norm (the sum of singular values) gives $\|X\|_1\le2bk+\|X\|_1/3$, hence $\|X_\pm\|_1\le3bk$. The lower bound $\delta$ enters only on the local side.

Set $Y=J^*P_-(1-Q)$, the block of the occupied projection from the complement to the interval, extended to the full domain. Since $J^*(1-Q)=0$ and $P_-+P_+=1$, we have $R_+Y=X_+^*(1-Q)$ and $R_-Y=-X_-^*(1-Q)$, so $\|Y\|_1\le6bk$. The identity $P_-^2=P_-$ gives $YY^*=C_I(1-C_I)$. For $0<x<1$, apply Jensen's inequality for the logarithm to $x^{-1/2},(1-x)^{-1/2}$ with weights $x,1-x$ to obtain

$$
h(x)\le 2\log(\sqrt{x}+\sqrt{1-x})
=\log(1+2\sqrt{x(1-x)})\le2\sqrt{x(1-x)}.
$$

Continuity covers the endpoints. Thus $S(I)\le2\|Y\|_1\le12bk$. The local inverse estimate gives $\log(2/\delta)\le\log(2\ell)+C_0\log(1/\rho)[\log(\ell+2)]^2$, so $S(I)=O_\rho([\log(\ell+2)]^2)$.

For an odd interval, remove one endpoint. Subadditivity bounds its entropy by that of the remaining even interval plus $\ln 2$. The single-site case was computed above, and an empty interval or the full chain has zero entropy. Finally, purity gives $S(I)=S(I^c)$. The complement consists of two end segments $L,R$, either of which may be empty, so $S(I^c)\le S(L)+S(R)$. Each length is at most $N-|I|$. Combining this with the direct estimate in $|I|$ proves the stated bound in the smaller size.

**Midpoint entropy.** The upper bound allows the entropy to grow with chain length. To prove that actual open chains reach arbitrarily high entropy, take a short segment on either side of the cut and sum the squared entries of the negative-energy projection between them. A large enough sum on these two segments gives a lower bound for the entropy of the whole finite-chain cut.

Fix $0<\rho<1$. Write $E_s(n)$ for the entropy of the left $n$ sites in the actual half-filled open chain of length $2n$ starting at $s$. For every finite $M$,

$$
\lim_{L\to\infty}\sup_{s\ge0}
\frac{1}{L}\#\{1\le n\le L:E_s(n)\le M\}=0.
$$

At each start, including the prefix start $s=0$, the half-lengths $n$ for which the midpoint entropy of the $2n$-site chain exceeds any fixed threshold have natural density one. This rules out a uniform area-law bound for the actual half-filled open chains.

**Parity phases of the substitution.** Let $X$ be the set of two-sided words whose finite factors all occur in $W$, with left shift $(Tx)_j=x_{j+1}$. Use $\tau=\sigma^4$ from Appendix O.2.5. Its images are $ABACABAABACAB$, $ABACABAABAC$, and $ABACABA$, of lengths $13,11,7$. Each contains every letter, so $\tau$ is primitive. Its language is exactly the factor language of $W$ because the prefixes $\tau^k(A)$ tend to $W$, and every $\tau^k(a)$ appears in $\tau^{k+1}(A)$. The standard primitive-substitution theorem gives the two-sided hull $X$ its unique invariant probability measure $\mu$ and cylinder frequencies that are uniform over starting positions. Every prefix of $W$ recurs arbitrarily far along $W$, so taking a diagonal limit of shifts to such occurrences gives a two-sided extension $w\in X$ of $W$. [Queffélec, substitution dynamical systems](https://doi.org/10.1007/BFb0081894) and [Damanik, Proposition 2.8 and Theorem 2.21](https://arxiv.org/abs/math/0509197)

Use letters $(a,p)$ with $p\in\{0,1\}$. If $\tau(a)=a_0\cdots a_{\ell-1}$, label entry $i$ of its decorated image by $(a_i,p+i\bmod 2)$. All image lengths are odd, so expanding a word with alternating labels preserves alternation across image boundaries. In both the $A$ and $B$ images, each letter appears in both parities. Counting from zero, $B$ appears at $1,8$, $C$ at $3,10$, and $A$ at $0,7$. The $C$ image contains a decorated $A$, so every image of the squared decorated substitution contains all six letters. The decorated substitution commutes with flipping all parity labels. Each factor of $W$ appears in some $\tau^k(A)$, so both alternating lifts of the factor occur in the decorated language. Every word in that language is alternating and projects to a factor of $W$. The decorated two-sided hull is therefore $X\times\{0,1\}$ with shift $(x,p)\mapsto(Tx,1-p)$.

Primitivity makes the decorated hull uniquely ergodic. For any $T^2$-invariant probability measure $\nu$, placing half of $\nu$ on phase $0$ and half of $T_*\nu$ on phase $1$ gives an invariant measure for the decorated shift. Uniqueness forces $\nu=\mu$. In particular, $\mu$ is ergodic under $T^2$.

**Squared mass of the projection across the whole-line cut.** On $\ell^2(\mathbb Z)$ define

$$
(H_x\psi)_j=t_{x_{j-1}}\psi_{j-1}+t_{x_j}\psi_{j+1},
\qquad (t_A,t_B,t_C)=(\rho^2,\rho,1).
$$

This is self-adjoint with norm at most $2$. All hoppings are positive, so two adjacent components determine a solution of the zero-energy recurrence and $\dim\ker H_x\le2$. Let $K_x=1_{\{0\}}(H_x)$. The map $x\mapsto H_x$ is strongly continuous by finite support and the uniform norm bound. Matrix entries of the kernel projection and sign operator are measurable by bounded pointwise approximation of the spectral functions by continuous functions and the spectral theorem. For $Re_j=e_{j+1}$ we have $H_{Tx}=R^*H_xR$. Thus all diagonal entries of $K_x$ have the same expectation $a\ge0$. Tonelli's theorem gives $\sum_{j\in\mathbb Z}a=\int\operatorname{Tr}K_x\,d\mu(x)\le2$. Hence $a=0$. The diagonal entries of the positive projection $K_x$ are all zero almost surely, so $K_x=0$ on a shift-invariant set of full measure.

On that set $S_x=\operatorname{sgn}(H_x)$ is a self-adjoint unitary. The alternating site signs $D$ give $DH_xD=-H_x$, so $S_x$ only connects sites of opposite parity. In odd–even order,

$$
S_x=\begin{pmatrix}0&U_x^*\\ U_x&0\end{pmatrix},
\qquad U_x:\ell^2(2\mathbb Z+1)\longrightarrow\ell^2(2\mathbb Z)
\ \text{is unitary}.
$$

Index the two spaces by $m\in\mathbb Z$ using $e_{2m+1}$ and $e_{2m}$, respectively. In both spaces the physical cut between $j<0$ and $j\ge0$ corresponds to the projection $q=1_{\{m\ge0\}}$. Suppress $x$ briefly and write $A=qUq$, $B=(1-q)Uq$, and $C=qU(1-q)$. The whole-line negative projection is $P_{-,x}=(1-S_x)/2$, so its squared mass from the left half-line to the right is $(\|B\|_2^2+\|C\|_2^2)/4$, where $\|\cdot\|_2^2$ denotes the squared Hilbert–Schmidt norm, possibly infinite. The event $\mathcal F$ on which both norms are finite is measurable since each squared norm is the increasing limit of finite sums of squared matrix entries.

On $\mathcal F$, unitarity gives $1-A^*A=B^*B$ and $1-AA^*=CC^*$, with $1$ the identity on the $q$ subspace. Both defects are trace class, so $A^*$ is a two-sided inverse modulo compact operators and $A$ is Fredholm. The polar decomposition gives a unitary from $(\ker A)^\perp$ onto $(\ker A^*)^\perp$ intertwining the defects on those subspaces. Their traces cancel there, leaving the difference of the kernel dimensions.

$$
\begin{aligned}
k(x)&=\|B_x\|_2^2-\|C_x\|_2^2\\
&=\operatorname{Tr}(1-A_x^*A_x)-\operatorname{Tr}(1-A_xA_x^*)\\
&=\dim\ker A_x-\dim\ker A_x^*=\operatorname{ind}A_x\in\mathbb Z .
\end{aligned}
$$

This gives a measurable integer index. [Avron, Seiler, and Simon, Proposition 2.4 and Eq. (2.16) on unitary compressions](https://arxiv.org/abs/physics/9803014)

In these coordinates $R$ takes even site $2m$ to odd site $2m+1$ and odd site $2m+1$ to even site $2(m+1)$. Thus $U_{Tx}=U_x^*S_+$, where $S_+e_m=e_{m+1}$, and $(U_{Tx})_{ij}=\overline{(U_x)_{j+1,i}}$. The block $B_{Tx}$ has $i<0,\ j\ge0$, so after transposing back to $U_x$ it uses the rows of $C_x$ numbered at least $1$. The block $C_{Tx}$ has $i\ge0,\ j<0$, so it uses all rows of $B_x$ and the right part of row $0$. Therefore $\mathcal F$ is $T$-invariant. In the difference of squared block norms the omitted and added parts together contribute the squared norm of row $0$ of $U_x$:

$$
k(Tx)=-k(x)-\sum_{i\in\mathbb Z}|(U_x)_{0i}|^2=-k(x)-1 .
$$

Consequently $k(T^2x)=k(x)$. If $\mu(\mathcal F)>0$, ergodicity under $T^2$ gives $\mu(\mathcal F)=1$ and makes the measurable integer $k$ almost surely constant. The shift identity would force that constant to equal $-1/2$. Thus the squared mass of the whole-line negative projection across the cut is infinite almost surely.

**Finite chains and density of lengths.** Use the finite-chain $C_I$ and $Y$ above. The inequality $-\log u\ge1-u$ and continuity at the endpoints give $h(u)\ge2u(1-u)$. Hence

$$
S(I)\ge2\operatorname{Tr}\bigl(C_I(1-C_I)\bigr)
=2\|Y\|_2^2.
$$

Fix $M$. For almost every $x$, there is an $r$ for which the squared projection mass between sites $[-r,-1]$ and $[0,r-1]$ strictly exceeds $M/2$. There is a $b\ge r$ such that this strict inequality persists in every open chain on $[-n,n-1]$ with $n>b$ whose bonds agree with $x$ on $[-b,b-1]$. Otherwise choose a counterexample for each $b$ and extend each operator by zero outside its chain. On every finitely supported vector these bounded self-adjoint operators eventually agree with $H_x$. The uniform norm bound then gives strong convergence. Because $K_x=0$, their negative spectral projections converge strongly to $P_{-,x}$. The extra zero modes from the extension leave the negative projection unchanged. The sum on the fixed $r\times r$ block therefore converges to a value strictly above $M/2$, contradicting the choice of counterexamples. The finite negative projection is exactly the one used at half filling. Each such cylinder therefore certifies $E_s(n)>M$ at a matching midpoint once the chain is sufficiently wide. [Teschl, Mathematical Methods in Quantum Mechanics, Lemmas 6.36 and 6.39](https://www.mat.univie.ac.at/~gerald/ftp/book-schroe/schroe.pdf)

The witness cylinders are countable and cover a full-measure set. For any $\varepsilon>0$, take a finite union $\mathcal C$ with $\mu(\mathcal C)>1-\varepsilon$ and let $b_0$ be its largest cylinder half-width. In midpoint coordinates the actual chain has sites $[-n,n-1]$, with bond $j$ read from $w_{s+n+j}$. Thus $n>b_0$ and $T^{s+n}w\in\mathcal C$ imply $E_s(n)>M$. The indicator $1_{\mathcal C}$ is continuous, so unique ergodicity gives an average visit frequency converging to $\mu(\mathcal C)$ uniformly in the start. At most $b_0$ initial lengths need separate counting, so the upper limit of the low-entropy fraction, with the supremum over starts, is at most $\varepsilon$. Letting $\varepsilon$ tend to zero proves the limit.

A subsequence with bounded midpoint entropy exists at every start. [@rem-ch39-p2e-tribonacci-bounded-midpoints] At typical half-lengths the midpoint entropy has logarithmic order. [@rem-ch39-p2e-tribonacci-typical-midpoint-order] On the prescribed even lengths $N_j$ of Appendix O.2.3, the midpoint entropy grows logarithmically for even substitution index $j$ and stays bounded for odd $j$. [@rem-ch39-p2e-tribonacci-prefix-midpoint-parity] The even levels share the logarithmic coefficient computed in [@rem-ch39-p2e-tribonacci-prefix-entropy-coefficient]. The two subsequential limits at odd levels differ by $\log 2$. [@rem-ch39-p2e-tribonacci-odd-prefix-entropy-limits] [@prob-ch39-p2e-fractal-horizon]

The next argument uses the count of near-zero modes to sharpen this bound to a single logarithm of the smaller size. [@rem-ch39-p2e-tribonacci-log-interval-entropy]
:::

::: {.remark #rem-ch39-p2e-tribonacci-log-interval-entropy title="Uniform Logarithmic Bound on Half-Filled Interval Entropy"}
**Manual derivation.** In the half-filled ground state of an actual Tribonacci open chain, even as the spectral distance to zero decays faster than any inverse power of chain length, the entanglement across a spatial interval grows at most logarithmically in the smaller side. Use the hoppings, site tensor product, and entropy of [@rem-ch39-p2e-tribonacci-half-filled-interval]. For each fixed $0<\rho<1$, there is a finite constant $C_\rho$ such that every actual open chain with even $N\ge2$ and start $s\ge0$, and every contiguous site interval $I$, satisfy

$$
S(I)\le C_\rho\log(2+\min\{|I|,N-|I|\}).
$$

The local count of near-zero modes controls the sites near each cut, and the Green function on the imaginary axis controls the sites farther away. All logarithms are natural.

**Length and energy scales.** Write $\Lambda=\beta^4$ and $a_\rho=2\log(1/\rho)/(\log\Lambda)^2>0$. For the finite actual open chain $H_A$ (the principal submatrix on a contiguous site interval $A$ obtained by deleting its exterior bonds), let $n_A(\varepsilon)$ count eigenvalues of absolute energy at most $\varepsilon$, with multiplicity. By [@rem-ch39-p2e-tribonacci-near-zero-mode-fraction], there are $\varepsilon_0(\rho)\in(0,1)$ and $C_\rho'>0$ such that for every nonempty $A$ and every $0<\varepsilon<\varepsilon_0(\rho)$,

$$
n_A(\varepsilon)\le C_\rho' |A|
 \exp\!\left(-\sqrt{\log(1/\varepsilon)/a_\rho}\right)+1.
$$

This upper count includes odd lengths and single sites. The additive one in particular accommodates the zero mode of an odd chain. An empty block has zero count and trace. The upper estimate used here holds for every length. The two-sided relative scale estimate in that near-zero count requires $|A|\ge K_\rho\exp(\sqrt{\log(1/\varepsilon)/a_\rho})$. By [@rem-ch39-p2e-tribonacci-zero-energy-asymptotic], there are $B_\rho>0$ and a length threshold such that the spectral distance $\delta_B=\min_{\lambda\in\operatorname{Spec}H_B}|\lambda|>0$ of each sufficiently long even site block $B$ satisfies

$$
\log(1/\delta_B)\ge a_\rho(\log|B|)^2-B_\rho\log|B|.
$$

The length threshold and constants are uniform in the start. Reversing the site order in a block gives a permutation-similar matrix, so both estimates also apply to actual blocks read in reverse order.

Choose a constant $D_\rho>1+B_\rho/(2a_\rho)$ and define an energy and an even length at each integer scale $j$ by

$$
T_j=e^{-a_\rho j^2},\qquad m_j=2\left\lceil e^{j+D_\rho}/2\right\rceil .
$$

There is an integer $j_0\ge1$, depending only on $\rho$, such that $m_j$ exceeds the length threshold for every $j\ge j_0$. The function $x\mapsto a_\rho x^2-B_\rho x$ is increasing for $x\ge j+D_\rho$ when $j$ is sufficiently large, and

$$
a_\rho(j+D_\rho)^2-B_\rho(j+D_\rho)\ge a_\rho(j+1)^2.
$$

Indeed, the coefficient of $j$ in the difference between the two sides is $2a_\rho(D_\rho-1)-B_\rho>0$. Increasing $j_0$ if necessary, every actual even block of length $m_j$ has $\delta_B\le T_{j+1}$.

**From the count to the trace norm.** Fix $0<\varepsilon_*<\varepsilon_0(\rho)/2$ and further require $T_{j_0}<\varepsilon_*$. For every contiguous interval $A$, including short and odd blocks,

$$
\operatorname{Tr}\!\left[T_j(H_A^2+T_j^2)^{-1/2}\right]
\le C_\rho''(1+|A|e^{-j}),\qquad j\ge j_0.
$$

To prove this, sum over the eigenvalues $\lambda$. The part with $|\lambda|\le T_j$ is bounded by $n_A(T_j)$. In the energy shell $2^kT_j<|\lambda|\le2^{k+1}T_j$, $k\ge0$, we need only count levels with $|\lambda|\le\varepsilon_*$. The upper end of each such shell is at most $2\varepsilon_*<\varepsilon_0(\rho)$, and each summand has weight at most $2^{-k}$. Using $\sqrt{j^2-d}\ge j-\sqrt d$ ($0\le d\le j^2$), the contribution of each such shell is at most

$$
2^{-k}\!\left[C_\rho' |A|e^{-j}
 \exp\!\left(\sqrt{(k+1)\log 2/a_\rho}\right)+1\right].
$$

The series multiplying $|A|e^{-j}$ converges, since the linear negative term in $-k\log 2+\sqrt{(k+1)\log 2/a_\rho}$ dominates the square-root term. The remaining levels $|\lambda|>\varepsilon_*$ contribute at most $|A|T_j/\varepsilon_*$, and $e^jT_j$ is bounded for $j\ge j_0$. This proves the trace estimate with a constant independent of the start, length, and parity of $A$.

The full chain $H$ is real symmetric and invertible, with $\|H\|\le2$. Write $G(t)=(H-it)^{-1}$ ($t>0$), where $\operatorname{Re}G=(G+G^*)/2=H(H^2+t^2)^{-1}$. Since $G$ is symmetric, this is also its entrywise real part. For an integration interval $\mathcal B\subset(0,T]$ on the positive imaginary axis, define

$$
F_{\mathcal B}=\frac{2}{\pi}\int_{\mathcal B}\operatorname{Re}G(t)\,dt,
\qquad \operatorname{sgn}H=\frac{2}{\pi}\int_0^\infty\operatorname{Re}G(t)\,dt.
$$

On a nonzero energy $\lambda$, the latter integral equals $\operatorname{sgn}\lambda$. The absolute value of the former is at most $(2/\pi)\arctan(T/|\lambda|)$, and at $\lambda=0$ the integrand is zero. For $\theta=\arctan(T/|\lambda|)\in[0,\pi/2]$, concavity of the sine gives $(2/\pi)\theta\le\sin\theta$. Thus

$$
F_{\mathcal B}^2\le T^2(H^2+T^2)^{-1}.
$$

Let $J_A$ include the coordinates of $A$ into the full space, and $Q_A=J_AJ_A^*$. For any set of sites $E$ disjoint from $A$ and its coordinate projection $Q_E$, use adjoints, contractive projections, and the operator inequality above to compare Gram matrices and obtain

$$
\|Q_A F_{\mathcal B}Q_E\|_1
\le\|F_{\mathcal B}J_A\|_1
\le\|T G(T)J_A\|_1.
$$

The last inequality follows from $(F_{\mathcal B}J_A)^*F_{\mathcal B}J_A\le (TG(T)J_A)^*TG(T)J_A$ by comparing eigenvalues individually, taking square roots, and summing.

After isolating $A$, write $G_A(T)=(H_A-iT)^{-1}$ and let $b_A$ denote the number of physical bonds connecting $A$ to its exterior. The resolvent identity gives

$$
G(T)J_A-J_A G_A(T)
=-G(T)(HJ_A-J_AH_A)G_A(T).
$$

Each cut bond contributes just one rank-one term to the matrix in parentheses, so the difference has rank at most $b_A$. By the min–max principle for singular values, two matrices $X,Y$ differing by rank at most $b_A$ satisfy $s_{k+b_A}(X)\le s_k(Y)$ (in decreasing order, extended by zeros). This follows by intersecting the subspace in the min–max characterization with the kernel of the difference. Using $\|TG(T)J_A\|\le1$, bound the at most $b_A$ extra singular values by one each to get

$$
\|Q_A F_{\mathcal B}Q_E\|_1
\le b_A+\operatorname{Tr}\!\left[T(H_A^2+T^2)^{-1/2}\right].
$$

In particular, for an interval $A$ of near-cut rows of length at most $m_j$, we have $b_A\le2$ and $m_je^{-j}\le e^{D_\rho}+2e^{-j}$. For $T=T_j$, the trace norm across the cut on these rows for any integration interval ending at or below $T_j$ is bounded by a constant depending only on $\rho$.

**Mass far from one physical cut.** Choose any actual bond of the full chain as the cut. Denote the sending side by $L$ and the receiving side by $R$, with the sites of $R$ numbered $0,\ldots,d-1$ from the cut to the physical endpoint. Write its internal hoppings as $b_i>0$ ($0\le i<d-1$). Let $c>0$ be the unique hopping between the two sides and let $e$ be the site of $L$ at the cut. Write $G_{RL}$ for the block of the full $G(t)$ from $L$ to $R$. The corresponding block equation of $(H-it)G(t)=1$ gives

$$
G_{RL}=-c(H_R-it)^{-1}e_0 e_e^*G_{LL}.
$$

Here $e_0,e_e$ are the corresponding unit coordinate vectors. Thus $G_{RL}$ has rank at most one, with $\|G_{RL}\|_1=\|G_{RL}\|\le1/t$. Its receiving vector is proportional to the endpoint Green function column $(H_R-it)^{-1}e_0$ of the isolated side.

To compute the relative tail mass of this column, take the diagonal phase matrix $U=\operatorname{diag}((-i)^r)_{r=0}^{d-1}$. Since $(H_R-it)^{-1}=i(t+iH_R)^{-1}$, the matrix $U^*(t+iH_R)U$ has diagonal $t$, upper off-diagonal $+b_r$, and lower off-diagonal $-b_r$. The column is then $iUv$, where the real vector $v$ satisfies

$$
\begin{aligned}
tv_0+b_0v_1&=1,\\
b_{r-1}v_{r-1}&=tv_r+b_rv_{r+1},\qquad 1\le r<d.
\end{aligned}
$$

Set $b_{d-1}=0$ and $v_d=0$ (for $d=1$ the first equation is $tv_0=1$). Starting with any positive value of $v_{d-1}$, backward substitution in the second equation gives positive values at every site. Divide by the positive left-hand side of the first equation to normalize it to one. This also covers short sides near the physical ends. Define

$$
\Phi_r=t\sum_{k=r}^{d-1}v_k^2
=(tv_r+b_rv_{r+1})v_r.
$$

The identity follows by multiplying the second equation by $v_r$, summing from $r+1$ to the last site, telescoping using the endpoint condition, and adding $tv_r^2$. For $r\ge1$, the right-hand side also equals $b_{r-1}v_{r-1}v_r$.

Let $B=[p,q]$ be an even site block in the receiving side, with $0\le p<q<d-1$. Put $\Pi=\prod_{r=p}^{q-1}b_r$ and $B^\circ=[p+1,q-1]$. For any subblock $[r,z]$, write

$$
D_{[r,z]}(t)=\det(t+iH_{[r,z]}),\qquad
D_\varnothing(t)=1,\qquad D_{[r,r]}(t)=t.
$$

Expanding the tridiagonal determinant along the first row, the product of the adjacent off-diagonal entries is $-b_r^2$, yielding the recurrence $D_{[r,z]}(t)=tD_{[r+1,z]}(t)+b_r^2D_{[r+2,z]}(t)$ ($r<z$). These determinants are polynomials with nonnegative coefficients and strictly positive for $t>0$. Write $D_B=D_{[p,q]}$. Applying the recurrence for the receiving vector backward from $q$ to $p$ gives

$$
\begin{pmatrix}tv_p+b_pv_{p+1}\\v_p\end{pmatrix}
=\frac{1}{\Pi}
\begin{pmatrix}
D_{[p,q]}(t)&D_{[p,q-1]}(t)\\
D_{[p+1,q]}(t)&D_{[p+1,q-1]}(t)
\end{pmatrix}
\begin{pmatrix}v_q\\b_qv_{q+1}\end{pmatrix}.
$$

Specifically, a backward step uses the matrix $b_r^{-1}\begin{pmatrix}t&b_r^2\\1&0\end{pmatrix}$ acting on $(tv_{r+1}+b_{r+1}v_{r+2},v_{r+1})^{\mathsf T}$, starting with the column $(tv_q+b_qv_{q+1},v_q)^{\mathsf T}$ at $q$. The product coefficients obey the determinant recurrence above, with initial values given by the single-site and empty blocks, which proves the formula. Every term is nonnegative. Retain the first term of the first row and the second term of the second row, multiply the resulting inequalities, and use $\Phi_{q+1}=b_qv_qv_{q+1}$ to obtain

$$
\Phi_p\ge
\frac{D_B(t)D_{B^\circ}(t)}{\Pi^2}\Phi_{q+1}.
$$

At $t=0$, the recurrence on an even path must select a pair of adjacent sites at every step. The products $D_B(0)$ and $D_{B^\circ}(0)$ use squared hoppings at $p,p+2,\ldots,q-1$ and at $p+1,p+3,\ldots,q-2$, respectively. Thus $D_B(0)D_{B^\circ}(0)=\Pi^2$, including the empty interior of a two-site block. The nonnegative polynomial coefficients give $D_{B^\circ}(t)\ge D_{B^\circ}(0)>0$. The even block has nonzero energy pairs $\pm\lambda$, the smallest positive energy being $\delta_B$, so

$$
\frac{\Phi_{q+1}}{\Phi_p}
\le\frac{D_B(0)}{D_B(t)}
=\prod_{\lambda>0,\ \lambda\in\operatorname{Spec}H_B}
 \frac{\lambda^2}{\lambda^2+t^2}
\le\frac{1}{1+t^2/\delta_B^2}.
$$

The product counts multiplicities. Now take $p=0$ and let $B$ consist of the first $m_j$ sites from the cut, with $q=m_j-1$, assuming there are receiving sites beyond it. Since $\Phi_{q+1}/\Phi_0$ is exactly the ratio of the squared norm of the receiving column on the tail to its full squared norm, the tail coordinate projection $Q_{\mathrm{tail}}$ satisfies

$$
\|Q_{\mathrm{tail}} G_{RL}\|_1
\le \frac{1}{t}\sqrt{\frac{\Phi_{q+1}}{\Phi_0}}
\le\frac{\delta_B}{t^2}.
$$

This uses the rank-one factorization and the fact that the unitary $iU$ preserves coordinate magnitudes. If there are no sites beyond the first block, the far projection is zero. Because the full chain is real symmetric, the corresponding block of $\operatorname{Re}G$ is the average of the complex matrix block and its entrywise conjugate, so the trace norm obeys the same bound. Further restricting the tail to any subset of sites can only reduce the trace norm.

**Summing the integrals.** First bound a nonempty proper contiguous interval $I$ in terms of $\ell=|I|$. Its complement consists of at most two end segments $E$. For each nonempty $E$, use its physical bond to $I$ as the cut, take the sending side $L=E$, and take the receiving side $R$ to be the entire chain segment on the other side of the cut. In each case restrict the receiving rows to $I$, so there are at most two cross-cut blocks. Write

$$
J=\max\{j_0,\lceil\log(2+\ell)\rceil\}.
$$

For each $j_0\le j<J$, divide the receiving rows of $I$ into the first $\min\{\ell,m_j\}$ sites $A$ from the cut and the remaining rows, on the integration band $\mathcal B=[T_{j+1},T_j]$. The trace estimate above controls the entire band integral on the near rows at a cost of $O_\rho(1)$. If far rows remain, the first $m_j$ sites form an actual even block $B$ with $\delta_B\le T_{j+1}$. Integrate the Green function bound for the far rows. Omitting the common factor $2/\pi$, their contribution is at most

$$
\int_{T_{j+1}}^{T_j}\frac{\delta_B}{t^2}\,dt
=\delta_B(1/T_{j+1}-1/T_j)\le1.
$$

Counting to the left from the right-hand cut uses the reversed block order, which preserves the spectral distance. Each integration band thus contributes a constant for each of at most two cuts.

For the lowest range $(0,T_J]$, take $A=I$ and $E=I^c$ in the trace estimate. The bounds $b_I\le2$ and $\ell e^{-J}\le1$ give a constant trace-norm bound. In the highest range $[T_{j_0},\infty)$, the cross block $G_{RL}$ has rank at most one per cut, so the corresponding block of $\operatorname{Re}G$ has rank at most two. Moreover, $\|\operatorname{Re}G(t)\|\le\|H\|/t^2\le2/t^2$. The integral trace norm per cut is therefore at most $(2/\pi)\int_{T_{j_0}}^\infty 4/t^2\,dt=8/(\pi T_{j_0})$, which depends only on the fixed $\rho$. Combine the ranges by the triangle inequality for the trace norm to obtain

$$
\|Q_I(\operatorname{sgn}H)Q_{I^c}\|_1
\le C_\rho'''(1+J-j_0).
$$

The full chain is even and invertible, so $P_-=(1-\operatorname{sgn}H)/2$. Since $Q_IQ_{I^c}=0$, the entropy inequality $S(I)\le2\|Q_IP_-Q_{I^c}\|_1$ of [@rem-ch39-p2e-tribonacci-half-filled-interval] gives $S(I)=O_\rho(\log(2+\ell))$. This argument directly covers odd intervals and single sites.

The full state is pure, so $S(I)=S(I^c)$. Write the complement as two possibly empty end segments $L,R$. By subadditivity, $S(I^c)\le S(L)+S(R)$, and both segments have length at most $N-\ell$. Combining their logarithmic bounds with the bound in $\ell$ and absorbing a factor of at most two into the constant gives the uniform bound in $\min\{\ell,N-\ell\}$. Empty intervals, the full chain, and empty end segments have zero entropy. All constants and scale thresholds depend only on the fixed $\rho$. Determining sharp growth requires corresponding lower bounds, as discussed in [@prob-ch39-p2e-fractal-horizon].

Every sufficiently long actual even chain has a cut in its middle third that attains this logarithmic order. [@rem-ch39-p2e-tribonacci-log-entropy-lower]
:::

We can now gather all eight concepts of [§35.6](ch39-s05-pisot-clifford-rauzy.md) and Appendix O into a single line-break-free epistemic alignment table so that the formal core, classical literature, numerical evaluations, and interpretive boundaries of every link stand side by side:

| Eight-Concept Link | Exact Mathematical Object & Representative Frozen Declarations | Epistemic Status & Scope Boundary |
| :--- | :--- | :--- |
| **1. Zeckendorf Forbidden Language** | $K = 2$ `NoAdjacentOnes` automaton [`base_success_iff_noAdjacentOnes`](lean:D5/S0/Automata/BinaryZeckendorfLanguage.base_success_iff_noAdjacentOnes) (Conjunct 3 of [@thm-ch39-fiber-reconstruction-and-zeckendorf-thread]), exact admissible-word count [`dbonacci_name_card`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card) ($F_{Q+2}$), and short-prefix full power [`dbonacci_name_card_of_lt`](lean:D5/S0/Tower/DBonacci/Names.dbonacci_name_card_of_lt) | `LEAN ✓` (with explicit carrier conversion between `List (Fin 2)` and `Fin Q → Bool`) |
| **2. $K$-Bonacci Pisot Spectrum** | Polynomial irreducibility over $\mathbb{Z}$ and $\mathbb{Q}$ [`dbonacci_irreducible`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacci_irreducible), Perron identity $2-\beta_K=\beta_K^{-K}$ [`two_sub_dbonacciPerronRoot_eq_inv_pow`](lean:D5/S0/Tower/DBonacci/PerronRoot.two_sub_dbonacciPerronRoot_eq_inv_pow), limit $\beta_K \to 2$ [`dbonacciPerronRoot_tendsto_two`](lean:D5/S0/Tower/DBonacci/PerronRoot.dbonacciPerronRoot_tendsto_two), and unit-disk conjugate contraction [`dbonacci_complex_root_location`](lean:D5/S0/Tower/DBonacci/Irreducibility.dbonacci_complex_root_location) ([@thm-ch39-p2e-kbonacci-pisot]) | `LEAN ✓` (algebraic root-location theorem); decimals such as $\beta_3 \approx 1.839287$ are `NUM` |
| **3. $p$-adic Residue Tree & Ultrametric** | Mod-$p^k$ least distinguishing precision $v_p(x-y)+1$ [`first_distinguishing_precision`](lean:D5/S3/Arith/Congruence/PadicPrecisionBlindSpot.first_distinguishing_precision), valuation distance [`observation_distance_eq_padic_valuation`](lean:D5/S3/Arith/Congruence/PadicObservationDistance.observation_distance_eq_padic_valuation), congruence-fiber intersection [`congruenceFiber_eq_closedBall_inter_range`](lean:D5/S3/Arith/Congruence/PadicBallFiberCorrespondence.congruenceFiber_eq_closedBall_inter_range), and finite-horizon refinement ultrametric [`refinementDistance_ultrametric`](lean:D5/S3/ConceptDynamics/RefinementGeometry/RefinementUltrametric.refinementDistance_ultrametric) ([@thm-ch39-p2e-padic-readout]) | `LEAN ✓` (as separate formal objects); cross-system identification of $p$-adic and $K$-Bonacci trees is `MODEL` |
| **4. $K=3$ Rauzy Internal Window** | Exponent-zero nonempty interior [`rauzyFractal_interior_nonempty`](lean:D5/S3/Geometry/Rauzy/TribonacciInterior.rauzyFractal_interior_nonempty), regular closure [`rauzyFractal_closure_interior`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_closure_interior), exact three-branch prefix cover [`rauzyFractal_prefix_cover`](lean:D5/S3/Geometry/Rauzy/TribonacciRegularClosure.rauzyFractal_prefix_cover) ([@thm-ch39-p2e-rauzy-regular-window]), and zero planar boundary area [`rauzyFractal_frontier_volume_zero`](lean:D5/S3/Geometry/Rauzy/TribonacciNullBoundary.rauzyFractal_frontier_volume_zero) ([@thm-ch39-p2e-rauzy-null-boundary]) | `LEAN ✓` (set topology & zero 2D area); tiling, disk homeomorphism, and $\dim_H \partial\mathcal{R}_3 \approx 1.09336$ are `Literature` + `NUM` ([@rem-ch39-p2e-rauzy-literature]) |
| **5. Clifford Line–Plane Split** | Cubic Minkowski real-linear coordinate embedding $E_\parallel^1 \oplus E_\perp^2$ and internal damped rotor $\beta_3^{-1/2}(\cos\vartheta + B_\perp\sin\vartheta)$ | `manual derivation` (requires declared basis/metric; multiplication by $\beta_3$ acts on the internal plane as multiplication by the conjugate root $\alpha = \beta_3^{-1/2}e^{i\vartheta}$, whose modulus follows from the product of the roots $\beta_3\alpha\overline{\alpha} = 1$) + `MODEL` (observer line–plane dictionary, [@rem-ch39-p2e-unification-model]) |
| **6. Self-Referential Scale Comparison** | Positive cosine fixed-point endpoint $\cos\theta^* = \theta^*$ [`rational_inverse_endpoint`](lean:D5/S3/Analytic/PowerSeries/DottieInverseSeries.rational_inverse_endpoint) alongside Tribonacci conjugate norm $|\alpha| = \beta_3^{-1/2}$ [`tribonacci_secondary_root_mul_conjugate`](lean:D5/S3/Constants/Irrationality/TribonacciTraceLattice.tribonacci_secondary_root_mul_conjugate) | `LEAN ✓` (separate identities) + `Literature` (transcendence of $\theta^*$) + `NUM` ($\approx 0.234\%$ proximity, strictly unequal) + `MODEL` ($\psi=\psi(\psi)$ motif, [@ex-ch39-p2e-pisot-dottie-numerics]) |
| **7. Cross-Cut Direct-Encoder Ranks** | Attainable page-rank rectangle $1 \le r_b \le R_b$ and sharp entropy bound $\ln R_b$ under $\tau(x)+\iota(y)<K$ [`complete_original_direct_rank_entropy`](lean:D5/S3/Quantum/Entanglement/KBonacciDirectRankEntropy.complete_original_direct_rank_entropy) ([@thm-ch39-p2e-direct-encoder-ranks]) with spectral necessity [`actual_encoder_spectral_obstruction`](lean:D5/S3/Quantum/Entanglement/KBonacciDirectSupportObstruction.actual_encoder_spectral_obstruction) | `LEAN ✓` (rank $K$ conditional on $K \le R_b$, not universal) + `NUM` (e.g. $R_0=6, R_1=5$) + `Literature` (golden chain & Rydberg arrays, [@rem-ch39-p2e-rydberg-anyon-literature]) |
| **8. Parry Law, Escape Pairs & Entropy** | Signed reset-chain Parry stationary law [`parry_stationary_law`](lean:D5/S3/TotalVariation/ParryResetLaw.parry_stationary_law) ([@thm-ch39-p2e-parry-escape-laws]), actual bilateral law and cylinders ([@thm-ch39-p2e-native-bilateral-parry-law]), boundary cylinder bound [`parry_boundary_cylinder_bound`](lean:D5/S3/TotalVariation/ParryBoundaryCylinderBound.parry_boundary_cylinder_bound), and finite escape-pair criterion [`lowersEscape_iff_uniqueCaptureCount_pos`](lean:D5/S3/ConceptDynamics/InformationEscape/ExactRate.lowersEscape_iff_uniqueCaptureCount_pos) | cited probability laws and counts + [@thm-ch39-p2e-parry-ks-entropy] (KS bound and attainment for the same unsigned law) + [@thm-ch39-p2e-parry-ks-maximizer] (uniqueness of the maximizing law) + `Literature` (topological-entropy identification & first-return Abramov formula, [@rem-ch39-p2e-abramov-literature]) + `manual derivation` (interval ceiling, planar Bell pairs, a cut-independent graph state, the strong-$C$ band gap with the one-dimensional area-law bound, and the logarithmic interval bound [@rem-ch39-p2e-tribonacci-log-interval-entropy], odd-interval lower bound, and density-one divergence of midpoint entropy among even chain lengths at half filling, [@rem-ch39-p2e-tribonacci-half-filled-interval], and the stationary moment formula for the typical midpoint coefficient, [@rem-ch39-p2e-tribonacci-typical-entropy-coefficient]) + `OPEN` (existence and value of a leading entropy coefficient in the other Pisot cut-and-project realizations, the correction at a prescribed grid offset or with a one-step guard in the strictly translation-invariant two-site model, a closed form for the typical midpoint coefficient, spatial entanglement at the remaining fillings whose chemical potential lies in the bulk spectrum, general anisotropic Pisot windows with $K\ge4$, and criteria for area-law failure, [@prob-ch39-p2e-fractal-horizon]) |

Stepping the order dial from $K = 2$ to $K = 3$ and beyond in the [full laboratory in §35.6.7](ch39-s05-s09-entanglement-entropy-sandtable.md) brings the multi-facet geometry of carry-free self-referential table expansion into immediate visual focus: at $K = 2$, the transverse contracting space is still a one-dimensional segment; the instant $K$ reaches $3$, complex conjugate roots spin out the three-branch self-covering, null-boundary Rauzy fractal window in the orthogonal plane; and across every order, kernel-verified counts, unit-disk root bounds, refinement ultrametrics, attainable rank rectangles, and Parry stationary weights form the green formal backbone supporting clearly demarcated classical literature, numerical experiments, and geometric synthesis. Beyond this discrete self-referential sandtable, we step into Chapter 35's closing section, [§35.7 `trureturing`'s "Golden Cut-and-Project" Formal Primitives and the Geometric Interpretation of Soul–Ruin Attractors](coda-s03-golden-cut-observers.md), completing the chapter across Minkowski model sets and bounded-gap torus returns before entering [Chapter 36](ch38-observer-memory-pointer-and-ontological-qram.md) on dream quantum erasure and ontological QRAM.
