# Haar moment denominators for equal-weight native gates

The denominators of Haar moments constrain equal-weight preparations.

`ARGUED` Let $\mu$ be normalized Haar measure on $SO(3)$. The least common denominator of the Haar integrals of integer-coefficient polynomials of degree at most $B\ge1$ in the rotation entries is

$$
H_B=\frac{\operatorname{lcm}(1,2,\ldots,B+1)}{2}.
$$

For constants, $H_0=1$.

The rotation entries are quadratic polynomials with integer coefficients in the coordinates of a unit quaternion. Sphere integration kills terms with an odd exponent. For $m=\sum_{i=0}^3 a_i\le B$, the remaining quaternion moments are

$$
\int_{S^3}\prod_{i=0}^3 q_i^{2a_i}\,d\sigma(q)
=\frac{\prod_{i=0}^3(2a_i-1)!!}{2^m(m+1)!},
$$

where $\sigma$ is normalized sphere measure and $(-1)!!=1$. For an odd prime power $q=p^r$, put $r_i=a_i\bmod q$. Rewriting the double factorials as $(2a_i)!/(2^{a_i}a_i!)$ and using Legendre's formula gives the contribution at $q$ to the denominator valuation

$$
\left\lfloor\frac{1+\sum_i r_i}{q}\right\rfloor
-\#\{i:r_i\ge(q+1)/2\}.
$$

If $t$ residues meet the threshold, then $1+\sum_i r_i\le1+(4+t)(q-1)/2<(t+2)q$, so the contribution is at most one. For $q>m+1$, the original denominator factorial contributes nothing and the net contribution is at most zero. The denominator exponent at an odd prime $p$ is therefore at most $\lfloor\log_p(B+1)\rfloor$. Under Haar measure $R_{33}$ is uniform on $[-1,1]$, so $\int R_{33}^{2j}\,d\mu=1/(2j+1)$. Taking $2j+1=p^r\le B+1$ attains each required odd prime power.

At the prime two, take $\omega^2+\omega+1=0$ and let $W$ have columns $(1,\omega,\omega^2)^{\mathsf T}$, $(1,\omega^2,\omega)^{\mathsf T}$, and $(1,1,1)^{\mathsf T}$. Then $W^{\mathsf T}W=3J$, where $J$ swaps the first two coordinates. Thus $W,W^{-1}$ have entries in $\mathbb Z[\omega,1/3]$. After dividing $W$ by $\sqrt3$, the basis has the same complex bilinear Gram matrix as the standard weight basis $(e_1+i e_2)/\sqrt2,(e_1-i e_2)/\sqrt2,e_3$. A complex orthogonal transformation relates the two. Reversing its overall sign if necessary gives determinant one and the same conjugation action. Zariski density of the real rotations extends conjugation invariance of Haar polynomial moments to this transformation. This lets us compute moments of $W^{-1}RW$ in the standard weight basis and return to the original entries with coefficients integral at two.

In the standard weight basis, the middle Euler rotation has matrix

$$
\begin{pmatrix}
x&x-1&s\\
x-1&x&s\\
-s&-s&2x-1
\end{pmatrix},
\qquad x=(1+\cos\theta)/2,\qquad s=\sqrt{2x(1-x)}.
$$

Averaging the two outer angles retains monomials whose total row weight and total column weight are both zero. A surviving monomial contains an even number of factors $s$, because the row and column counts of nonzero weights are each even. If any factors $s$ occur, the resulting polynomial has a factor $2$. With no factors $s$, the two weight constraints force even exponents for both $x$ and $x-1$, while $2x-1\equiv1\pmod2$. Thus the averaged polynomial has degree at most $B$, with even coefficients at odd powers. Integrating uniform $x\in[0,1]$ cancels at least one factor $2$ from each even denominator. Returning to the original matrix entries gives a denominator exponent at two of at most $\max(0,\lfloor\log_2(B+1)\rfloor-1)$.

If $r=\lfloor\log_2(B+1)\rfloor\ge2$, take $k=2^r-1$ and $a=(k-1)/2$. Take $a$ factors from each of the two charged diagonal entries and one from the zero-weight diagonal. Its Haar moment is

$$
\int_0^1x^{2a}(2x-1)\,dx=\frac{k-1}{k(k+1)}.
$$

The reduced denominator has $2$-part $2^{r-1}$. Since this moment is a linear combination of the original monomial moments with coefficients integral at two, at least one of those monomials attains that exponent.

Suppose an equal-weight list of $N$ entries integrates these polynomials exactly and its node matrices have entries in $\mathcal O_K[1/D]$ for a fixed number field $K$. Multiplying each Haar moment by $N$ gives an element of $\mathcal O_K[1/D]\cap\mathbb Q=\mathbb Z[1/D]$, since clearing powers of $D$ leaves a rational algebraic integer, which is an integer. Hence $\prod_{p\nmid D}p^{v_p(H_B)}$ divides $N$. The count $N$ includes repetitions. For the unrounded rational native loops, take $D=5$.

This common denominator constrains the length of an equal-weight list. We first construct positive-weight cubature at one clock time, then turn rational weights into an equal-weight list.

## Rational cubature at one native clock time {#ou-native-haar-clock-cubature}

The prefixes, loop clock and frame distribution come from [equal-clock native prefix calibration](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-prefix-calibration). [Two-step mixing](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing) specifies the rational loop pair $g,h$, their averaging operator $P$, the two-step norm $q$, and the covering exponent $\beta$. The [finite common-frame test](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-finite-common-frame) gives the moment conditions for the band-limited space.

`ARGUED` For $L\ge1$, sufficiently dense prefix coverage lets us choose new weights so that native frames of exact word length $n$ integrate $V_{2L}$ exactly. Here $V_{2L}$ is the real space of spin at most $2L$, of dimension $d=d_{2L}=\sum_{\ell=0}^{2L}(2\ell+1)^2$. Start with Euler-angle cubature of bandwidth $2L$, which integrates the square of every readout in this space. Write $X_i,p_i$ for its nodes and positive normalized weights. Replace each node by a reachable frame $X_i'$ at distance at most $r$. The weighted derivative estimate gives

$$
\left(\sum_i p_i|G(X_i')-G(X_i)|^2\right)^{1/2}
\le\kappa\|G\|_2,\qquad
\kappa=e^{r\sqrt{(2L)(2L+1)}}-1 .
$$

Point evaluation has norm $\sqrt{d-1}$ on the mean-zero subspace. Indeed, the sum of the squared values of any orthonormal basis of that subspace is translation invariant, and its Haar average is $d-1$. Take any nonzero mean-zero readout $G\in V_{2L}$. If all $G(X_i')\ge0$, then $G(X_i')^2\le \sqrt{d-1}\|G\|_2G(X_i')$. The weighted root mean square at the original nodes is $\|G\|_2$ and their weighted mean is zero. The perturbation bound therefore gives

$$
\frac{(1-\kappa)^2}{\sqrt{d-1}}\|G\|_2
\le \sum_i p_iG(X_i')
\le\kappa\|G\|_2 .
$$

For $\kappa\le1/(4\sqrt{d-1})$, we have $\kappa\le1/4$ and $(1-\kappa)^2\ge9/16>1/4$, so the bounds contradict each other. Applying the same argument to $-G$ shows that every nonzero mean-zero readout takes both signs at the moved nodes.

Choose a basis of monomials in the rotation entries that includes the constant $1$. Map each reachable frame to the vector of its remaining basis values. If the Haar moment vector lay on the boundary or outside the convex hull of these vectors, a hyperplane through it would place all nodes in one closed half-space. The affine functional defining that hyperplane would give a nonzero mean-zero band-limited readout, contradicting the sign condition. The Haar moment vector is therefore in the interior of the convex hull. Carathéodory's theorem gives at most $d$ nodes. A smallest subset whose convex hull still contains the Haar moment vector is affinely independent with strictly positive barycentric weights. In coordinates based at the reference frame, rational native rotation entries give rational weights, since the Haar moments are rational and the barycentric equations have a unique solution. For the fixed physical rounded loops, the weights likewise belong to the real algebraic field of the rotation entries.

A sufficient radius threshold is

$$
r_*=\frac{\log(1+1/(4\sqrt{d-1}))}{\sqrt{(2L)(2L+1)}}\asymp L^{-5/2}.
$$

Depth $n=(15/(2\beta))\log L+O(1)$ therefore suffices to obtain the required native prefix coverage. For prefixes selected by zeros, $\log T$ at least a sufficiently large constant times $L^{(15/2)(1+\log 2/\beta)}$ also suffices for this radius. All three suffixes at each frame reuse that frame's prefix. For a readout $F\in V_L$, both squared pair differences belong to $V_{2L}$, so the new weights give their exact Haar root-mean-square values.

Exact quadrature is also possible when every frame must be prepared by rational loops at the same depth. For $L\ge1$, write $D=d_{2L}-1$, $E=d_{4L}-1$ and use $s_n=q^{\lfloor n/2\rfloor}$ from the two-step mixing bound. Let $S$ consist of the frames of all length-$n$ words, or of the frames actually reached by the zero-ordinate words through height $T$. Set $\varepsilon=0$ in the first case and use the word-law total variation bound derived using the critical-line theorem [@thm-ou-ch03-imported-rh], $\varepsilon=\varepsilon_{n,T}$ in the second. If
$$
\bigl(D+\sqrt{E(D-1)}\bigr)s_n+2D\varepsilon<1,
$$
then at most $d_{2L}$ frames from $S$ with positive rational weights suffice for exact quadrature. The common preparation depth gives the selected paths the same endpoint and clock reading. For $L=0$, any available frame suffices.

To test whether the Haar moment vector is interior to the convex hull of these frames, take any real $f\in V_{2L}$ of Haar mean zero and unit $L^2$ norm. The sum of squares of an orthonormal basis of the mean-zero subspace is invariant under left translation and integrates to $D$. Therefore $|f|\le\sqrt D$. In the same way, the point-evaluation norm on the mean-zero part of $V_{4L}$ is $\sqrt E$. Let $\nu_n$ be the frame distribution of fair length-$n$ words. For any mean-zero function $H$ in either space, $\int H\,d\nu_n=(P^nH)(I)$, with $P$ the fair right average above. The spectral gap therefore gives $\left|\int f\,d\nu_n\right|\le\sqrt D\,s_n$. Also $f^2-1$ belongs to the mean-zero part of $V_{4L}$ and $\|f^2-1\|_2^2=\int f^4\,d\mu-1\le D-1$, so
$$
\int(f^2-\sqrt D\,f)\,d\nu_n\ge 1-\bigl(D+\sqrt{E(D-1)}\bigr)s_n.
$$
If $f$ is nonnegative throughout $S$, then $f^2-\sqrt D\,f$ is at most zero on $S$ and at most $2D$ on the whole group. Since $\nu_n(S^c)\le\varepsilon$, the integral is at most $2D\varepsilon$, contradicting the threshold. Applying this to $-f$ as well gives both signs of every nonzero linear direction on $S$. The separating hyperplane theorem gives the required convex-hull interior. The rational moment equations above then give at most $d_{2L}$ nodes with positive rational weights. In the full-word case one can increase $n$ until the threshold holds. At any fixed sufficiently large depth, the RH word-law error tends to zero as $T$ increases.

Both $D$ and $E$ grow cubically with $L$. An even depth $n=(3/\beta)\log L+O(1)$ with a sufficiently large additive constant makes the spectral-gap term at most $1/2$. It then suffices to have $\varepsilon<1/(4D)$. By the zero-word estimate above, taking $\log T$ to be a sufficiently large constant times $L^{3(1+\log 2/\beta)}$ gives this bound.

To compute a depth bound, only the two-step operators on spins $1,\ldots,4L$ are needed. With $\rho_\ell$ the spin-$\ell$ representation, put $A_\ell=((\rho_\ell(g)+\rho_\ell(h))/2)^2$. Use the two-dimensional complex matrices of the unit quaternions acting on the symmetric power of degree $2\ell$. In the monomial basis the Gram matrix is $G_\ell=\operatorname{diag}_{0\le j\le2\ell}\binom{2\ell}{j}^{-1}$. All operator entries belong to $\mathbb Q(i)$, so positive definiteness of $q_*^2G_\ell-A_\ell^*G_\ell A_\ell$ can be checked by exact principal minors. Once every check passes, the condition can use $s_n=q_*^{\lfloor n/2\rfloor}$.

`CERT` Take $L=1$ for the [rational loop pair used for two-step mixing](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-native-holonomy-mixing). Realifying the Hermitian matrices for $\ell=1,2,3,4$ gives rational symmetric matrices of orders $6,10,14,18$. Successive elimination in the monomial order above gives positive pivots throughout. The rational loops pass all four spin tests with $q_*=97/100$. With $D=34$ and $E=164$, depth $n=354$ gives $(D+\sqrt{E(D-1)})(97/100)^{177}<1/2$. Thus at this depth the full word set supplies exact quadrature, and $\varepsilon<1/136$ suffices for the RH sample.

### Exact Equal-Weight Cubature at One Native Clock Time {#ou-native-haar-equal-weight-clock-cubature}

`ARGUED` For the unrounded rational loop pair and the fixed algebraic rounded pair, put $B=2L$ with $L\ge1$. Existing positive rational cubature integrates $V_B$ exactly at one prefix depth $n=O(\log(L+1))$. The rational pair uses a construction over $\mathbb Q$. The rounded construction obtains a common positive solution across all eight real embeddings. Averaging over the subgroup of order four that fixes $\mathbb Q(\sqrt{42})$ gives weights in that quadratic subfield. Symmetrized convolution with the remaining conjugate gives rational weights. Here $n$ is the final prefix depth. Let $K$ be the corresponding number field, and fix a positive integer $D$ such that multiplying either generator matrix by $D$ makes its entries algebraic integers.

Take a basis of monomials in the rotation entries that includes the constant $1$. Expand the nonconstant evaluations in a fixed integral basis of $K$ to obtain rational moment equations, keeping a normalization row of ones. Eliminate support points by moving the weights along rational affine dependencies until a weight reaches zero. The remaining support is affinely independent and has size $s\le 1+k(d_B-1)$, where $k=[K:\mathbb Q]$ and $d_B=\dim V_B$. Thus $s=O(L^3)$. Select $s$ independent rows including normalization. Multiply each nonconstant row of degree $b_i\ge1$ by $D^{nb_i}$ to obtain an integer matrix $A$. Every native word is a rotation under every embedding. Thus the integer coordinates in that row have absolute value at most $C_K D^{nb_i}$, where $C_K$ depends only on the fixed integral basis and embedding matrix.

The least common denominator of Haar moments of integer-coefficient polynomials in the rotation entries of degree at most $j\ge1$ is $H_j=\operatorname{lcm}(1,\ldots,j+1)/2$. Put $H_B^{(D)}=\prod_{p\nmid D}p^{v_p(H_B)}$. The integral-basis coordinates of a rational Haar moment are that rational number times the integer coordinates of $1$. Since $v_p(H_{b_i})\le\lfloor\log_p(b_i+1)\rfloor\le b_i$, the scaling factor $D^{nb_i}$ clears the entire denominator at each $p\mid D$ when $n\ge1$. The remaining denominator divides $H_B^{(D)}$, and the normalization row has right-hand side $1$. By Cramer’s rule, $N=H_B^{(D)}|\det A|$ makes every positive weight times $N$ a positive integer. Repeating each node that many times gives exactly $N$ list entries. Hadamard’s inequality yields

$$
N\le H_B^{(D)}s^{s/2}C_K^{s-1}D^{n\sum_{i=1}^{s-1}b_i}.
$$

Thus both loop pairs admit exact equal-weight cubature of $V_{2L}$ at one clock time with $\log N=O(L^4\log(L+1))$. The localized common denominator $H_{2L}^{(D)}$ must divide $N$. For the two specified models the integer-valued binomials give stronger asymptotic lower bounds on $\log N$, namely $2L\log L-O(L)$ for the rational loops and $\tfrac{1}{4} L\log L-O_{K,D}(L)$ for the fixed rounded loops. Here $N$ counts all prefixes with repetition. [Denominator tests on the same prefix list](appendix-a-rational-orthogonal-gates.md#ou-s3-native-padic-binomial)

A zero ordinate can select each complete route in the equal-weight list. Let $w$ be a length-$n$ prefix from the list. For either same-clock loop pair, the three routes $wgg,wgh,whg$ share this prefix and have complete length $d=n+2$. The condition $\log T\ge C2^{n+2}$ suffices to find a representative ordinate through height $T$ for every such binary word. Applying the whole-word total variation bound to a single word gave the sufficient condition $\log T\ge C_0 4^{n+2}$. The improvement comes from the first-prime binary selector. The equal duration of the two loops follows from their geometric construction. [Zero heights for individual native words](appendix-a-rational-orthogonal-gates.md#ou-s3-native-single-word-zero-height) · [Positive rational cubature for rounded loops](ch03-s04-s01-isotropic-arc-pair-observations.md#ou-s3-rounded-positive-rational-cubature)

Return to the [native gate preparations](appendix-a-rational-orthogonal-gates.md#ou-s3-native-haar-moment-denominators).

Return to the [equal-clock cubature overview in G.7](appendix-a-native-gate-calibration-and-clocks.md#ou-app-exact-native-prefix-cubature).
