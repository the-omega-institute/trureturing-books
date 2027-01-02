# I.24 How Many Comparisons a Spectrum Symmetric about Its Mean Needs {#sec-appendix-i-24}

This page proves the statements of [§38.12](ch38-s12-spacetime-motion-equivalence-and-memory-schur-split.md#rem-ch38-least-comparisons-for-a-gate) of Chapter 38 about the least number of comparisons in the case that item 4 of the remark leaves out: the spectrum is symmetric about its mean and the mean is $0$, or $0$ is not strictly between the extreme eigenvalues. I.24.1 states the results, I.24.2 proves the upper bound $D+1$, I.24.3 to I.24.5 decide when parity excludes $D$, and I.24.6 to I.24.8 treat the small cases.

## I.24.1 The Statements {#sec-appendix-i-24-1}

Let $\mathbb K=\mathbb R$ and $n\ge3$, or $\mathbb K=\mathbb C$ and $n\ge2$. Let $H$ be a self-adjoint operator on $\mathbb K^n$, not a multiple of the identity, with mean eigenvalue $\bar\lambda$, and let $\mathcal M$ be the compact manifold of all orthogonal or unitary conjugates of $H$, with dimension $D$. Readings $r_H(x)=x^\ast Hx/x^\ast x$, comparisons and mismatches are as in the remark. Throughout this page the spectrum with multiplicities is symmetric about $\bar\lambda$, and $\bar\lambda=0$ or $0$ is not strictly between the smallest and the largest eigenvalue. Then $H'\mapsto2\bar\lambda-H'$ maps $\mathcal M$ to itself and changes no mismatch. We say that $k$ comparisons have a **linear inverse** if $H$ satisfies all of them and there is a constant $C$ such that, for every $H'\in\mathcal M$, the distance from $H'$ to the nearer of $H$ and $2\bar\lambda-H$ is at most $C$ times the largest mismatch. Let $N(H)$ be the least such $k$.

1. $N(H)$ is $D$ or $D+1$ (`manual derivation`).
2. If $N(H)=D$, then for some $d>0$ the eigenvalues are $\bar\lambda-d$ and $\bar\lambda+d$, each once, and $\bar\lambda$ with multiplicity $n-2$, and $n-1$ is a power of $2$. For every other spectrum $N(H)=D+1$ (`manual derivation`). In the exceptional family $D=2n-3$ over $\mathbb R$ and $D=4n-6$ over $\mathbb C$.
3. In this family with $\lvert\bar\lambda\rvert\ge d$, $N(H)=D$ for $n=2$ over $\mathbb C$ and for $n=3$ over $\mathbb R$ and over $\mathbb C$ (`manual derivation`), and for $n=5$ over $\mathbb R$ (computer-assisted proof).
4. In this family with $\bar\lambda=0$, $N(H)=D=2$ for $n=2$ over $\mathbb C$ and $N(H)=D+1=4$ for $n=3$ over $\mathbb R$ (`manual derivation`), and $N(H)=D=6$ for $n=3$ over $\mathbb C$ (computer-assisted proof).

Undecided (`OPEN`) are $n=5$ over $\mathbb R$ with $\bar\lambda=0$ ($7$ or $8$), $n=5$ over $\mathbb C$ ($14$ or $15$), and the family for $n=9,17,33,\dots$. The parity argument excludes nothing there. The constants $C$ are not computed.

The same parity occurs in phase retrieval. For $n=2^k+1$ the complex matrices of rank at most $2$ form a variety of odd degree, and this is why fewer than $4n-4$ intensities never determine a vector of $\mathbb C^n$ up to phase (`literature result`: A. Conca, D. Edidin, M. Hering and C. Vinzant, "An algebraic characterization of injectivity in phase retrieval", *Appl. Comput. Harmon. Anal.* 38, 346-356, 2015, [doi:10.1016/j.acha.2014.06.005](https://doi.org/10.1016/j.acha.2014.06.005), Proposition 5.4 and Lemma 5.5). Topological lower bounds on the number of measurements for states of fixed spectrum are in M. Kech, P. Vrana and M. M. Wolf, "The role of topology in quantum tomography", *J. Phys. A* 48, 265303, 2015, [doi:10.1088/1751-8113/48/26/265303](https://doi.org/10.1088/1751-8113/48/26/265303).

**Notation.** Write $H'=\bar\lambda+K$ and $H=\bar\lambda+K_0$. All $K$ have trace $0$, and they form the orbit $O$ of $K_0$. Since $-K\in O$ for $K\in O$, we may speak of odd functions on $O$ and of pairs $\pm K$. The tangent vectors of $O$ at $K$ are the commutators $[A,K]$ with $A$ skew-adjoint. They have trace $0$ and $\operatorname{tr}([A,K]K)=0$.

## I.24.2 At Least $D$ and at Most $D+1$ {#sec-appendix-i-24-2}

**From comparisons to odd functions.** Let $k$ comparisons $(x_i,y_i)$ have a linear inverse. If $\bar\lambda\ne0$, all readings on $\mathcal M$ have the same weak sign, so the mismatch is $\lvert L_i(K)\rvert$ with $L_i(K)=r_K(x_i)-r_K(y_i)$. If $\bar\lambda=0$, choose signs $e_i$ with $r_{K_0}(x_i)=e_ir_{K_0}(y_i)$ and put $L_i(K)=r_K(x_i)-e_ir_K(y_i)$; the mismatch is at most $\lvert L_i(K)\rvert$. In both cases the $L_i$ are odd functions on $O$ that vanish at $K_0$, and $\max_i\lvert L_i(K)\rvert\ge c\operatorname{dist}(K,\pm K_0)$ with a constant $c>0$. So $\pm K_0$ are the only common zeros, and following a curve through $K_0$ with velocity $\tau\ne0$ shows that no $\tau\ne0$ is annihilated by all differentials. Hence $k\ge D$. For $k=D$ we obtain $D$ odd functions with exactly one pair of common zeros, at which the differential is invertible.

**Lemma 1.** Let $K$ be self-adjoint, and for every $x\in\mathbb K^n$ let $x,K_0x,Kx$ be linearly dependent over $\mathbb R$. Then $K=\alpha K_0+\beta$ with real $\alpha,\beta$.

*Proof.* Let $K_0e=\lambda e$ with $\lvert e\rvert=1$, let $w$ be any vector, and take $x=e+\varepsilon w$. Subtract $\lambda x$ from $K_0x$, divide by $\varepsilon$ and let $\varepsilon\to0$: the vectors $e$, $(K_0-\lambda)w$, $Ke$ are dependent over $\mathbb R$. Let $b$ be the part of $Ke$ orthogonal to $e$. Since $(K_0-\lambda)w$ is orthogonal to $e$, $b$ is a real multiple of every nonzero vector of the image of $K_0-\lambda$. This image has real dimension at least $2$; otherwise $\mathbb K=\mathbb R$ and $\lambda$ has multiplicity $n-1\ge2$, which a symmetric spectrum does not allow. So $b=0$. Thus every eigenvector of $K_0$ is an eigenvector of $K$, and $K$ is a real scalar $\mu_\lambda$ on each eigenspace of $K_0$. For three different eigenvalues take $x$ to be the sum of three eigenvectors. The dependence says that the three points $(\lambda,\mu_\lambda)$ lie on a line. So all these points lie on one line. $\square$

**Lemma 2.** Let $S$ be the unit sphere of $\mathbb K^n$, let $s$ be its dimension, and let $P\subset S\times S$ be the set of pairs $(x,y)$ with $r_{K_0}(x)=r_{K_0}(y)$ at which neither $x$ nor $y$ is an eigenvector of $K_0$. This is a manifold of dimension $2s-1$. Let $K\ne0$ be self-adjoint with trace $0$, let $\sigma=\pm1$, and let $r_K(x)=\sigma r_K(y)$ on a nonempty open subset of $P$. Then $\sigma=1$ and $K$ is a multiple of $K_0$.

*Proof.* The critical points of $r_{K_0}$ on $S$ are its eigenvectors, so $P$ is a manifold of the stated dimension, and $r_{K_0}$ is a submersion near both entries of a pair in $P$. Fixing $y$ shows that near some $x_0$ the function $r_K$ is constant on the level sets of $r_{K_0}$. So at each $x$ near $x_0$ the gradient of $r_K$ on $S$ is a real multiple of that of $r_{K_0}$, and $x,K_0x,Kx$ are dependent over $\mathbb R$. This is a system of polynomial equations in $x$ that holds on an open set, so it holds for all $x$. By Lemma 1 and because the traces vanish, $K=\alpha K_0$ with $\alpha\ne0$. If $\sigma$ were $-1$, then $r_{K_0}(x)=-r_{K_0}(y)=-r_{K_0}(x)$ would vanish near $x_0$, which is not a critical point. $\square$

**$D+1$ comparisons suffice.** Choose $(x_i,y_i)\in P$ for $i=1,\dots,D+1$. All sets below are semialgebraic (for their dimension see J. Bochnak, M. Coste and M.-F. Roy, *Real Algebraic Geometry*, Springer, 1998, [doi:10.1007/978-3-662-03718-8](https://doi.org/10.1007/978-3-662-03718-8), §2.8). By Lemma 2, for each $K\in O$ other than $\pm K_0$ and each sign $\sigma$ the pairs of $P$ with $r_K(x)=\sigma r_K(y)$ form a set of dimension at most $2s-2$. So the choices for which some $K\in O\setminus\{\pm K_0\}$ satisfies $r_K(x_i)=\pm r_K(y_i)$ for all $i$ form a set of dimension at most $D+(D+1)(2s-2)$, which is less than $(D+1)(2s-1)$. A nonzero tangent vector $\tau$ at $K_0$ is not a multiple of $K_0$, because $\operatorname{tr}(\tau K_0)=0$. So the choices for which some unit tangent vector $\tau$ satisfies $r_\tau(x_i)=r_\tau(y_i)$ for all $i$ also form a set of smaller dimension. Avoid both sets and the pairs with $r_{K_0}(x_i)=0$. Then $H$ satisfies all comparisons, and all mismatches vanish only at $\pm K_0$. Near $\pm K_0$ the mismatches are $\lvert r_K(x_i)-r_K(y_i)\rvert$, also for $\bar\lambda=0$, and the differential of these functions is injective. So near $\pm K_0$ the largest mismatch is at least a positive constant times the distance to $\pm K_0$, and by compactness this holds on all of $O$ with another constant. This proves statement 1.

The last step is used again below: **if $\bar\lambda\ne0$, and $D$ functions $L_i$ with $L_i(K_0)=0$ have only the common zeros $\pm K_0$ on $O$ and an injective differential at $K_0$, then the $D$ comparisons have a linear inverse.** If $\bar\lambda=0$, the same holds if for every $e\in\{1,-1\}^D$ the functions $r_K(x_i)-e_ir_K(y_i)$ have these two properties. For the mismatch is $\lvert r_K(x_i)-e_ir_K(y_i)\rvert$ for some $e$ depending on $K$, and the finitely many constants have a positive minimum.

## I.24.3 Parity {#sec-appendix-i-24-3}

Let $Q$ be the quotient of $O$ by $K\sim-K$. It is a closed manifold of dimension $D$. The odd functions on $O$ are the sections of a real line bundle $\Lambda$ on $Q$. Let $\omega\in H^1(Q;\mathbb F_2)$ be its first Stiefel–Whitney class. Call a common zero of $D$ odd functions transverse if their differential there is invertible.

**Fact.** If $D$ odd functions have only transverse common zeros, then the number of pairs $\pm K$ of common zeros has the parity of $\omega^D[Q]$. In particular this parity is the same for all such $D$-tuples.

This is the classical statement that the zeros of a transverse section represent the top Stiefel–Whitney class, here of $\Lambda^{\oplus D}$ (`literature result`: J. W. Milnor and J. D. Stasheff, *Characteristic Classes*, Princeton University Press, 1974, [doi:10.1515/9781400881826](https://doi.org/10.1515/9781400881826)). The independence can be seen directly: a generic homotopy through odd functions joins two such $D$-tuples, its zeros form a compact curve in $Q\times[0,1]$, and a compact curve has an even number of end points.

By I.24.2, $D$ comparisons with a linear inverse give $D$ odd functions with exactly one transverse pair of zeros. So

$$
N(H)=D\ \Longrightarrow\ \omega^D[Q]=1. \tag{1}
$$

*Example.* Let $H=\operatorname{diag}(-3,-1,1,3)$ on $\mathbb R^4$, so $D=6$. The six entries $K_{ij}$ with $i<j$ are odd functions. They vanish together exactly at the $24$ diagonal matrices of $O$, which form $12$ pairs. At $\operatorname{diag}(l_1,\dots,l_4)$ the tangent vectors have the entries $A_{ij}(l_j-l_i)$, so the zeros are transverse. Since $12$ is even, $N(H)=7$.

## I.24.4 Spectra outside the Family {#sec-appendix-i-24-4}

Assume that the spectrum is not of the form $\bar\lambda-d$, $\bar\lambda$ ($n-2$ times), $\bar\lambda+d$. We show $\omega^D[Q]=0$. By (1) and statement 1 this gives $N(H)=D+1$.

The group $E=\{1,-1\}^n$ acts on $O$ by $K\mapsto gKg$ with the diagonal matrices $g$. The action commutes with $K\mapsto-K$, so $E$ acts on $Q$ and on $\Lambda$.

*Fixed points.* Let $\pm K$ be fixed, that is, $gKg=\chi(g)K$ with a character $\chi$ of $E$. If $\chi=1$, then $K$ is diagonal. If $\chi\ne1$, all diagonal entries vanish, and $K_{ij}\ne0$ forces $g_ig_j=\chi(g)$ for all $g$. Different sets $\{i,j\}$ give different characters, so $K$ has only one nonzero entry above the diagonal, say $c$. Its eigenvalues are $\lvert c\rvert$, $-\lvert c\rvert$ and $0$ ($n-2$ times), which was excluded. So the fixed points in $Q$ are the finitely many pairs $\pm K$ with $K$ diagonal, and $E$ acts trivially on the fibre of $\Lambda$ over them.

*A relation.* Let $H_E^\ast$ be equivariant cohomology with coefficients in $\mathbb F_2$. It is a module over $H^\ast(BE)=\mathbb F_2[t_1,\dots,t_n]$, where the nonzero linear forms in the $t_i$ correspond to the nontrivial characters of $E$. Let $\omega_E\in H_E^1(Q)$ be the class of $\Lambda$ with its $E$-action. Disjoint small invariant balls around the fixed points form an open set $V$ on which $\omega_E$ vanishes, since $E$ acts trivially on the fibres over their centres. Every other point of $Q$ has a stabilizer $\Gamma\ne E$ and an invariant open neighbourhood, a union of disjoint small balls, that maps equivariantly to $E/\Gamma$. There is a nonzero linear form that vanishes on $\Gamma$, that is, in $H_E^\ast(E/\Gamma)=H^\ast(B\Gamma)$; so it is $0$ on this neighbourhood. By compactness $V$ and finitely many such neighbourhoods $U_1,\dots,U_q$ with forms $\ell_1,\dots,\ell_q$ cover $Q$. A product of classes that vanish on the members of an open cover is $0$. So $\ell_1\cdots\ell_q\,\omega_E=0$ in $H_E^\ast(Q)$, and hence $\ell_1\cdots\ell_q\,\omega_E^D=0$.

*Integration.* Integration over the fibre $Q$ of the Borel construction $Q_E\to BE$ is a map $H_E^D(Q)\to H^0(BE)=\mathbb F_2$ that is linear over $H^\ast(BE)$ and sends $\omega_E^D$ to $\omega^D[Q]$ (for equivariant cohomology and this map see T. tom Dieck, *Transformation Groups*, de Gruyter, 1987, [doi:10.1515/9783110858372](https://doi.org/10.1515/9783110858372), Chapter III). Applied to the relation it gives $\ell_1\cdots\ell_q\cdot\omega^D[Q]=0$ in the polynomial ring $\mathbb F_2[t_1,\dots,t_n]$. The product of the $\ell_j$ is not zero there, so $\omega^D[Q]=0$.

## I.24.5 The Family {#sec-appendix-i-24-5}

Let the eigenvalues be $\bar\lambda-d$, $\bar\lambda$ ($n-2$ times), $\bar\lambda+d$. Scale so that $d=1$. Then $K=ab^\ast+ba^\ast$ with orthogonal unit vectors $a,b$: if $u,v$ are unit eigenvectors of $K$ for $1$ and $-1$, take $a=(u+v)/\sqrt2$ and $b=(u-v)/\sqrt2$. We show that $\omega^D[Q]$ is the parity of $\frac12\binom{2n-2}{n-1}$.

**Over $\mathbb R$.** The pair $\pm K$ corresponds to the unordered pair of orthogonal lines $\{\mathbb Ra,\mathbb Rb\}$, and $r_K(z)=2(a\cdot z)(b\cdot z)/\lvert z\rvert^2$. Choose $z_1,\dots,z_{2n-2}\in\mathbb R^n$, any $n$ of them linearly independent. After applying $(\sum z_iz_i^{\mathsf T})^{-1/2}$ we may assume $\sum z_iz_i^{\mathsf T}=1$. Consider the $D=2n-3$ odd functions $r_K(z_i)-r_K(z_{i+1})$.

- At a common zero all $r_K(z_i)$ equal one number $c$, and $0=\operatorname{tr}K=\sum z_i^{\mathsf T}Kz_i=c\sum\lvert z_i\rvert^2$. So $c=0$ and $(a\cdot z_i)(b\cdot z_i)=0$ for all $i$. Each of $a$ and $b$ is orthogonal to at most $n-1$ of the $2n-2$ vectors, so $a$ is orthogonal to exactly $n-1$ of them and $b$ to the others. Conversely, each splitting of the vectors into two sets of $n-1$ determines $\mathbb Ra$ and $\mathbb Rb$, and $a\cdot b=\sum(a\cdot z_i)(b\cdot z_i)=0$. So there are $\frac12\binom{2n-2}{n-1}$ pairs of zeros.
- They are transverse. Let $a'\perp a$ and $b'\perp b$ be velocities with $a'\cdot b+a\cdot b'=0$ on which the differential vanishes. The velocity of $K$ has trace $0$, so as before $(a'\cdot z_i)(b\cdot z_i)+(a\cdot z_i)(b'\cdot z_i)=0$ for all $i$. Where $a\cdot z_i=0$ we have $b\cdot z_i\ne0$, so $a'\cdot z_i=0$. These $n-1$ vectors span the orthogonal complement of $a$, so $a'=0$. Likewise $b'=0$.

**Over $\mathbb C$.** Write $K=R+\mathrm iA$ with $R$ real symmetric and $A$ real antisymmetric. Here $D=2(2n-3)$. Take $2n-3$ generic real linear forms $f_j(R)$ and $2n-3$ generic real linear forms $g_j(A)$ as the odd functions. Complex conjugation maps $O$ and the set of common zeros to itself. It fixes the pair $\pm K$ exactly if $A=0$ or $R=0$.

- The $K$ with $R=0$ form a manifold of dimension $2n-4$ (oriented planes in $\mathbb R^n$). The $2n-3$ generic forms $g_j$ have no common zero there.
- The $K$ with $A=0$ form the real orbit, of dimension $2n-3$. For generic $f_j$ the common zeros there are finite in number and transverse in the real orbit, and by the real case the number of their pairs has the parity of $\frac12\binom{2n-2}{n-1}$. The tangent space of $O$ at such a $K$ is the real tangent space plus $\mathrm i$ times a space of antisymmetric matrices of dimension $2n-3$. Generic $g_j$ are jointly injective on these finitely many spaces. So the zeros are transverse in $O$.
- If $A\ne0$ and $R\ne0$, then for fixed $K$ the values $f_j(R),g_j(A)$ can be prescribed arbitrarily by the choice of the forms. So by the parametric transversality theorem (V. Guillemin and A. Pollack, *Differential Topology*, Prentice-Hall, 1974, Chapter 2, §3) the zeros of this kind are transverse for almost all choices.

So all zeros are transverse and, by compactness, finite in number. Conjugation exchanges the pairs of the third kind in twos, so the total has the parity found over $\mathbb R$.

**The binomial coefficient.** The exponent of $2$ in $N!$ is $N$ minus the number of binary digits $1$ of $N$. So the exponent of $2$ in $\binom{2N}{N}$ is the number of binary digits $1$ of $N$, and $\frac12\binom{2N}{N}$ is odd exactly if $N$ is a power of $2$. With $N=n-1$, (1) and I.24.4 this proves statement 2.

## I.24.6 Small Sizes with $\lvert\bar\lambda\rvert\ge d$ {#sec-appendix-i-24-6}

Scale so that $d=1$. By the end of I.24.2 we have to exhibit $D$ comparisons whose functions $L_i(K)=r_K(x_i)-r_K(y_i)$ vanish at $K_0$, have only the common zeros $\pm K_0$ on $O$, and have an injective differential at $K_0$.

**$n=2$ over $\mathbb C$.** Let $K_0=\operatorname{diag}(1,-1)$. Compare $(1,1)$ with $(1,-1)$ and $(1,\mathrm i)$ with $(1,-\mathrm i)$. The functions are $2\operatorname{Re}K_{12}$ and $-2\operatorname{Im}K_{12}$. Both vanish only if $K$ is diagonal, that is $K=\pm K_0$, and a tangent vector at $K_0$ is determined by its entry $12$.

**$n=3$ over $\mathbb R$.** Let $K_0=\operatorname{diag}(1,0,-1)$. Compare $(1,1,0)$ with $(1,-1,0)$, $(0,1,1)$ with $(0,1,-1)$, and $(1,0,-1)$ with $(1,-4,1)$. All three functions vanish at $K_0$. Let them vanish at $K\in O$. The first two give $K_{12}=K_{23}=0$. Put $K_{22}=q$, so $K_{11}+K_{33}=-q$. The third says $\frac{-q-2K_{13}}2=\frac{15q+2K_{13}}{18}$, that is $K_{13}=-\frac65q$. Now $q$ is an eigenvalue of $K$. If $q=\pm1$, the entries $11,13,33$ form a block with eigenvalues $0$ and $-q$, so $K_{11}K_{33}=K_{13}^2=\frac{36}{25}$ and $K_{11}+K_{33}=-q$; this is impossible for real numbers, because $1-4\cdot\frac{36}{25}<0$. So $q=0$, $K$ is diagonal with $K_{22}=0$, and $K=\pm K_0$. A tangent vector at $K_0$ has diagonal $0$, and the same equations give $K'_{12}=K'_{23}=0$ and $K'_{13}=0$.

**$n=3$ over $\mathbb C$.** Add the comparisons of $(1,\mathrm i,0)$ with $(1,-\mathrm i,0)$, of $(0,1,\mathrm i)$ with $(0,1,-\mathrm i)$, and of $(1,0,\mathrm i)$ with $(1,0,-\mathrm i)$. They say that $K_{12}$, $K_{23}$ and $K_{13}$ are real. So the real case applies, to $K$ and to the tangent vectors.

**$n=5$ over $\mathbb R$.** Let $K_0=e_1e_2^{\mathsf T}+e_2e_1^{\mathsf T}$. The seven comparisons are

| | $x$ | $y$ |
| --- | --- | --- |
| 1 | $(0,2,0,3,2)$ | $(2,0,-1,-3,-1)$ |
| 2 | $(1,0,-3,-1,1)$ | $(0,2,-2,1,1)$ |
| 3 | $(2,0,0,-3,1)$ | $(0,1,-1,3,2)$ |
| 4 | $(3,0,-2,-3,-2)$ | $(1,0,0,-2,3)$ |
| 5 | $(0,3,-3,2,2)$ | $(2,0,-2,-1,1)$ |
| 6 | $(3,0,-1,-2,-3)$ | $(1,0,0,-2,3)$ |
| 7 | $(1,0,1,-1,-3)$ | $(0,1,-1,-1,3)$ |

In every vector the first or the second entry is $0$, so all readings of $K_0$ vanish. That $\pm K_0$ are the only zeros is shown in I.24.8.

## I.24.7 Mean Eigenvalue Zero {#sec-appendix-i-24-7}

**The reference readings vanish.** Let $\bar\lambda=0$ and let $D$ comparisons have a linear inverse. For *every* $e\in\{1,-1\}^D$ the $D$ odd functions $L_i^e(K)=r_K(x_i)-e_ir_K(y_i)$ have no common zero outside $\pm K_0$, because a common zero satisfies all comparisons. If they had no common zero at all, $\omega^D[Q]$ would be $0$, contrary to (1). So $L_i^e(K_0)=0$ for every $e$, and therefore

$$
r_{K_0}(x_i)=r_{K_0}(y_i)=0\quad\text{for all }i. \tag{2}
$$

The mismatch is at most $\lvert L_i^e\rvert$, so as in I.24.2 the differential of $L^e$ at $K_0$ is injective, for every $e$.

**$n=2$ over $\mathbb C$: two comparisons.** Let $K_0=\operatorname{diag}(1,-1)$. The elements of $O$ are the matrices with $K_{11}=-K_{22}=v_3$ and $K_{12}=v_1-\mathrm iv_2$, where $v$ is a real unit vector. Compare $(1,1)$ with $(1,\mathrm i)$ and $(1,1)$ with $(5,3+4\mathrm i)$. The readings of the three vectors are $v_1$, $v_2$ and $\frac{3v_1+4v_2}5$. If both mismatches vanish, then $v_2=\pm v_1$ and $\lvert v_1\rvert$ equals $\frac75\lvert v_1\rvert$ or $\frac15\lvert v_1\rvert$, so $v_1=v_2=0$ and $K=\pm K_0$. The largest mismatch is a continuous function of $(v_1,v_2)$, positive outside $0$ and homogeneous of degree $1$, so it is at least a positive constant times $\lvert(v_1,v_2)\rvert$, and hence times the distance from $K$ to $\pm K_0$.

**A criterion for $n=3$.** Let $K_0=\operatorname{diag}(1,0,-1)$, and let $D$ linear forms on the self-adjoint matrices of trace $0$ vanish at $K_0$ ($D=3$ over $\mathbb R$, $D=6$ over $\mathbb C$). If they are independent, their common kernel is spanned by $K_0$ and one further matrix $K_1$, which we normalize by $K_{11}=K_{33}=-\frac y2$; let $y=K_{22}$, $u=K_{12}$, $v=K_{23}$, $z=K_{13}$ be its entries. Then **$\pm K_0$ are their only common zeros on $O$ and the differential at $K_0$ is injective if and only if the forms are independent and**

$$
y\ne0,\qquad 2\lvert yz-uv\rvert>y^2+\lvert u\rvert^2+\lvert v\rvert^2. \tag{3}
$$

Indeed the tangent space at $K_0$ consists of the matrices with diagonal $0$ and has dimension $D$. So injectivity means that the forms are independent and $y\ne0$. A nonzero matrix of trace $0$ is a positive multiple of an element of $O$ exactly if its determinant is $0$. Now $\det(tK_0+K_1)=-yt^2+(\lvert u\rvert^2-\lvert v\rvert^2)t+\frac{y^3}4+\frac y2(\lvert u\rvert^2+\lvert v\rvert^2)+2\operatorname{Re}(uv\bar z)-y\lvert z\rvert^2$. Its discriminant in $t$ is $(y^2+\lvert u\rvert^2+\lvert v\rvert^2)^2-4\lvert yz-uv\rvert^2$. There is no further zero exactly if this is negative.

**$n=3$ over $\mathbb C$: six comparisons.** Take

| | $x$ | $y$ |
| --- | --- | --- |
| 1 | $(1,-2\mathrm i,-\mathrm i)$ | $(1,1-2\mathrm i,-1)$ |
| 2 | $(1,0,1)$ | $(1,\mathrm i,-1)$ |
| 3 | $(1,1+\mathrm i,-1)$ | $(1,2\mathrm i,-\mathrm i)$ |
| 4 | $(1,1+\mathrm i,-1)$ | $(1,-2\mathrm i,-1)$ |
| 5 | $(1,-1-\mathrm i,-1)$ | $(1,1+\mathrm i,-1)$ |
| 6 | $(1,3,-\mathrm i)$ | $(1,1-2\mathrm i,-1)$ |

All entries in the first and the third place have modulus $1$, so (2) holds. For each of the $64$ sign vectors $e$ the forms $L_i^e$ are independent and (3) holds. This is a finite computation with rational numbers, described in I.24.8. So the six comparisons have a linear inverse.

**$n=3$ over $\mathbb R$: three comparisons never suffice.** Suppose three comparisons have a linear inverse. By (2) each of the six vectors satisfies $x_1^2=x_3^2$, and for each $e\in\{1,-1\}^3$ the forms $L_i^e$ satisfy the criterion. Let $k(e)$ be their common zero modulo $K_0$, with entries $y,u,v,z$ as above, and put $p=u+v$, $q=u-v$.

*Readings.* Up to a factor a vector is $(1,t,1)$ (type $+$), $(1,t,-1)$ (type $-$) or $(0,1,0)$. Up to positive factors the readings of $K_1$ are

$$
(t^2-1)y+2z+2tp\ \text{ for type }+,\qquad (t^2-1)y-2z+2tq\ \text{ for type }-,\qquad y\ \text{ for }(0,1,0).
$$

Count $(0,1,0)$ as type $-$ if its partner has type $+$, and as type $+$ if its partner has type $-$. Both vectors of a comparison cannot be $(0,1,0)$, since $e_i=1$ would give the form $0$. Since $y\ne0$, scale $k(e)$ so that $y=1$. Then (3) says that $k(e)$ lies in one of the two regions

$$
R_+:\ 2z>1+p^2,\qquad R_-:\ -2z>1+q^2.
$$

Because $t^2-1+2z+2tp=(2z-1-p^2)+(t+p)^2$, **on $R_+$ all readings of type $+$ are positive, and likewise on $R_-$ all readings of type $-$**. Call a comparison pure if its two vectors have the same type, otherwise mixed. The reflection $x_3\mapsto-x_3$ exchanges the types and $R_+$ with $R_-$.

- *One pure comparison of each type.* Take $e_i=-1$ for both. On $k(e)$ the sum of the two readings is $0$ in each. In $R_+$ this contradicts positivity for type $+$, in $R_-$ for type $-$. So we may assume that all pure comparisons have type $+$.
- *Three pure comparisons.* No form contains $q$, so $y=z=p=0$, $q=1$ is a common zero with $y=0$. Contradiction.
- *Two pure comparisons.* Take $e=-1$ on the first. Then $k(e)$ is in $R_-$. The first two forms are independent and contain only $y,z,p$, so they determine $(z,p)$ at $y=1$, whatever $e_3$ is. Let $c$ be the reading of the type $+$ vector of the mixed comparison there. Its type $-$ reading is a positive multiple of $e_3c$, which would have to be positive for $e_3=1$ and for $e_3=-1$. Contradiction.
- *One pure comparison.* Take $e_1=-1$. All four points $k(e)$ with this $e_1$ are in $R_-$, and their $(z,p)$ lie on the line $l$ on which the first form vanishes at $y=1$. At them the type $+$ readings $A_2,A_3$ of the mixed comparisons have the signs $e_2,e_3$. So two affine functions on a line would take all four pairs of signs. But each of them changes sign at most once, so at most three pairs occur. Contradiction.

*Three mixed comparisons.* Let $A_i$ be the type $+$ and $C_i$ the type $-$ reading of comparison $i$, with their factors, so that $L_i^e=\pm(A_i-e_iC_i)$. Say that a vertex $e$ of the cube $\{1,-1\}^3$ is of type $\pm$ if $k(e)\in R_\pm$.

Step 1. Choose the representative $k(e)$, not scaled, by $l(k(e))=\det(l,A_1-e_1C_1,A_2-e_2C_2,A_3-e_3C_3)$ for all linear forms $l$ in $y,z,p,q$. Then $C_i(k(e))$ does not depend on $e_i$, because in the determinant with $l=C_i$ the form $A_i-e_iC_i$ may be replaced by $A_i$. Let $Y(e)$ be the sign of $y$ at $k(e)$. Since $A_i=e_iC_i$ at $k(e)$, the sign of $C_i(k(e))$ is $e_iY(e)$ if $e$ has type $+$, and $Y(e)$ if $e$ has type $-$. Let $e,e'$ be joined by an edge on which $e_i$ changes. Then $Y(e)Y(e')$ is $1$ if both have type $-$, it is $-1$ if both have type $+$, and for different types it is the value of $e_i$ at the end of type $+$. The product of these numbers around a square of the cube is $1$. For a square on which $e_i$ and $e_j$ vary this has two consequences:

- It is impossible that two neighbouring vertices have type $+$ and the other two type $-$: the product would be $-1$.
- If exactly one vertex $g$ of the square has a type different from the other three, then $g_i=g_j$. For $g$ of type $+$ the product is $g_ig_j$; for $g$ of type $-$ it is $(-1)^2(-g_i)(-g_j)$.

Step 2. If $e$ has type $-$, then $C_i>0$ at $k(e)$ scaled to $y=1$, so $A_1,A_2,A_3$ have the signs $e$ at a point of the plane with coordinates $(z,p)$. So a sign pattern $e$ that $(A_1,A_2,A_3)$ does not take on this plane is a vertex of type $+$. *There is such a missing pattern with exactly one $+$.* If some $A_i$ is the reading $y=1$, every pattern with $e_i=-1$ is missing. If two comparisons have the same $t_i=t_j$, every pattern with $e_i\ne e_j$ is missing. Otherwise the lines $A_i=0$ and $A_j=0$ meet at $p=-\frac{t_i+t_j}2$, $2z=1+t_it_j$, where $A_k$ is a positive multiple of $(t_k-t_i)(t_k-t_j)$. This is negative for the middle one of the three values and positive for the other two. So the three lines bound a triangle, inside which exactly one sign is $-$. Three lines in general position cut the plane into seven regions, and the missing eighth pattern is opposite to that of the triangle. It has exactly one $+$. In the same way, with $(z,q)$ in place of $(z,p)$, there is a vertex of type $-$ with exactly one $+$.

Step 3. Let $a$ have type $+$ and $c$ type $-$, each with exactly one $+$, at the places $i$ and $j$. Then $i\ne j$, and $a$ and $c$ are opposite vertices of the square on which $e_i$ and $e_j$ vary. If the other two vertices have different types, two neighbouring vertices have type $+$ and the other two type $-$, which Step 1 excludes. If they have the same type, then $a$ or $c$ is the one vertex whose type differs from the other three, and its signs at $i$ and $j$ differ, which Step 1 also excludes. Contradiction.

So three comparisons never have a linear inverse, and $N(H)=4$ by statement 1.

## I.24.8 The Two Finite Computations (computer-assisted proof) {#sec-appendix-i-24-8}

Each computation was carried out by two independently written programs. They are not formally verified.

**Six comparisons on $\mathbb C^3$.** For each of the $64$ vectors $e$, solve the six linear equations $L_i^e=0$ for the seven real unknowns $y,u,v,z$ over $\mathbb Q$. The solution space has dimension $1$ each time, and a solution $K_1$ satisfies (3). The smallest value of $\frac{4\lvert yz-uv\rvert^2}{(y^2+\lvert u\rvert^2+\lvert v\rvert^2)^2}$ over the $64$ cases is $6.69\ldots$; it has to exceed $1$.

**Seven comparisons on $\mathbb R^5$.** A nonzero real symmetric matrix with trace $0$ and rank at most $2$ is a positive multiple of an element of $O$. The seven functions and the trace are eight independent linear forms on the $15$-dimensional space of symmetric matrices. Let $W$ be their common kernel, of dimension $7$, and let $R_m$ be the space of homogeneous polynomials of degree $m$ on $W$. We need the common zeros in $W\setminus0$ of all $3\times3$ minors. Let $I_m\subset R_m$ be spanned by the products of these minors with monomials of degree $m-3$, and let $I_m^\perp$ be the space of linear functionals on $R_m$ that vanish on $I_m$. In exact arithmetic one finds $\dim I_4^\perp=\dim I_5^\perp=35$. A linear form $l$ on $W$ defines $T_l\colon I_5^\perp\to I_4^\perp$ by $(T_l\varphi)(f)=\varphi(lf)$. If $w\in W$ is a nonzero common zero of all minors, the evaluations $\epsilon_m(f)=f(w)$ are nonzero elements of $I_m^\perp$, and $T_l\epsilon_5=l(w)\epsilon_4$. Choose $l$ with $T_l$ invertible; then $l(w)\ne0$ for every such $w$. For a second form $l'$ the quotient $\frac{l'(w)}{l(w)}$ is a root of the polynomial

$$
\chi(t)=\det\bigl(T_l^{-1}T_{l'}-t\bigr)\in\mathbb Q[t]
$$

of degree $35$, and $\epsilon_5$ is an eigenvector for it. In the coordinates used, $\chi$ has the root $t_0=\frac{l'(K_0)}{l(K_0)}$ with multiplicity $1$, and by Sturm's theorem, applied in exact arithmetic, the quotient of $\chi$ by $t-t_0$ has no real root. So every real $w$ has the value $t_0$, its $\epsilon_5$ is proportional to that of $K_0$, and $w$ is a multiple of $K_0$. The matrix of the differential at $K_0$ on the seven-dimensional tangent space has rank $7$. This proves the claim of I.24.6.

The second program argues differently. It isolates, in integer arithmetic, $35$ different complex zeros up to scaling, of which only $K_0$ is real. This is all of them, because the symmetric $5\times5$ matrices of rank at most $2$ form a projective variety of dimension $8$ and degree $35$ (`literature result`: J. Harris and L. W. Tu, "On symmetric and skew-symmetric determinantal varieties", *Topology* 23, 71-84, 1984, [doi:10.1016/0040-9383(84)90026-0](https://doi.org/10.1016/0040-9383%2884%2990026-0)) and for eight hyperplanes the degrees of the irreducible components of the intersection with such a variety add up to at most $35$ (W. Fulton, *Intersection Theory*, 2nd ed., Springer, 1998, [doi:10.1007/978-1-4612-1700-8](https://doi.org/10.1007/978-1-4612-1700-8), §8.4). The $35$ points are isolated, so they are the whole intersection.
