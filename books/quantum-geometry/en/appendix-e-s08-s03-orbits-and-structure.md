# E.8.3 Orbits, observers, and complex structure {#sec-appendix-e-s08-s03-orbits-and-structure}

## E.8.3.1 Orbits: the Record of Comparisons of One Object along Time {#sec-appe-orbit-records}

[@rem-appe-sagitta-continuity] deals with a time-homogeneous family of objects $x_t$, $\mathrm{CMP}(x_s,x_t)=w(t-s)$. Keep its notation: $f(t)=\varphi\bigl(w(t)\bigr)$, $\xi_s=\pi\bigl(w(s)\bigr)\Omega$, $\mathcal{K}=\overline{\operatorname{span}}\{\xi_s\}$, $\langle\xi_r,\xi_s\rangle=f(s-r)$, and assume that the sagitta reading is continuous at zero, so that $U_t$ is strongly continuous on $\mathcal{K}$. By Stone's theorem and the spectral theorem (`Literature`) there are a self-adjoint $H$ and a probability measure $\mu$ (the energy distribution of $\Omega$ under $H$) with $f(t)=\int e^{-i\lambda t}\,d\mu(\lambda)$; $\mathcal{K}$ is unitarily equivalent to $L^2(\mu)$, and $\dim\mathcal{K}$ equals the number of points in the support of $\mu$. The three readings are the similarity reading $\varphi\bigl(S(x_0,x_t)\bigr)=\operatorname{Re}f(t)$, the difference reading $\varphi\bigl(A(x_0,x_t)\bigr)=i\operatorname{Im}f(t)$, and the Born weight of the ray returning to where it started, $\lvert f(t)\rvert^2$. The sagitta reading minimized over a global phase, $\min_\alpha\bigl(1-\operatorname{Re}(e^{i\alpha}f(t))\bigr)=1-\lvert f(t)\rvert$, is called the **ray sagitta**.

Sampling with a fixed step $\tau>0$, the table of the samples $\xi_0,\xi_\tau,\dots,\xi_{(n-1)\tau}$ is $G_{jk}=f\bigl((k-j)\tau\bigr)$, $j,k=0,\dots,n-1$. Its rank is computed by the following frozen theorem.

::: {.theorem #thm-appe-prony-hankel-rank title="A Hankel Section of a Finite Exponential Sum Has Rank Equal to the Number of Modes" lean="D5/S3/Analytic/GoldenTomography/FinitePronyHankelReconstruction.prony_hankel_rank"}
Let $K$ be a field, let $m\le n$ be natural numbers, let the nodes $z_1,\dots,z_m\in K$ be pairwise distinct and let the weights $w_1,\dots,w_m\in K$ all be nonzero. Then the $n\times n$ matrix over $K$

$$
H_{ij}=\sum_{l=1}^{m}w_l\,z_l^{\,i+j},\qquad i,j=0,1,\dots,n-1,
$$

has rank $m$.
:::

::: proof
$H$ factors as $V\operatorname{diag}(w)V^{\mathsf T}$ with the $n\times m$ Vandermonde matrix $V_{il}=z_l^{\,i}$. The factorization bounds the rank by $m$. The leading $m\times m$ block is a product of two square Vandermonde matrices and a diagonal matrix; distinct nodes and nonzero weights make its determinant nonzero, so the rank is at least $m$. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-appe-orbit-rank-and-recurrence title="The Rank of an Orbit's Table Counts Energy Levels; an Orbit with Finitely Many Levels Comes Back (Manual Derivation and Literature)"}
**Manual derivation.** Let $\mu=\sum_{l=1}^{m}p_l\delta_{\lambda_l}$ with pairwise distinct $\lambda_l$ and $p_l>0$, and assume that the nodes $z_l=e^{-i\lambda_l\tau}$ are pairwise distinct.

1. **Rank.** $\operatorname{rank}G=\min(n,m)$. Reversing the rows of $G$ gives $G_{n-1-j,\,k}=\sum_l\bigl(p_lz_l^{-(n-1)}\bigr)z_l^{\,j+k}$, which is the section of [@thm-appe-prony-hankel-rank] with $K=\mathbb{C}$ and weights $p_lz_l^{-(n-1)}\neq0$; reversing rows does not change the rank, so for $n\ge m$ the rank is $m$. For $n<m$, $G=V\operatorname{diag}(p)V^*$ where $V_{jl}=z_l^{-j}$ is an $n\times m$ Vandermonde matrix of rank $n$ and $\operatorname{diag}(p)$ is positive definite, so the rank is $n$. A general energy distribution can be read the same way: for $\alpha\in\mathbb{C}^n$, $\alpha^*G\alpha=\int\bigl\lvert\sum_j\alpha_je^{-ij\lambda\tau}\bigr\rvert^2d\mu(\lambda)$, and the sum is a polynomial of degree less than $n$ in $e^{-i\lambda\tau}$, so the rank of $G$ is the smaller of $n$ and the number of support points of the push-forward $(e^{-i\lambda\tau})_*\mu$.
2. **Residual.** The sample $\xi_{k\tau}$ has a nonzero orthogonal residual outside the span of $\xi_0,\dots,\xi_{(k-1)\tau}$ exactly when the table of the first $k+1$ samples has larger rank than that of the first $k$, that is, exactly when $k<m$. So in $\mathcal{K}$, the span $S_k$ of the first $k$ samples satisfies $S_k^\perp\neq\bot$ (the hypothesis of [`finite_layer_projection_escape`](lean:D5/S3/Quantum/Algebra/FiniteLayerProjectionEscape.finite_layer_projection_escape)) exactly when $k<m$; the sampled residual never runs dry exactly when the push-forward has infinitely many support points.
3. **Return.** For every $T>0$ and every integer $Q\ge2$ there is $t\in[T,\,Q^{m-1}T]$ with ray sagitta $1-\lvert f(t)\rvert\le2\sin^2\frac{\pi}{Q}$; for $Q\ge4$ this is equivalent to the return Born weight satisfying $\lvert f(t)\rvert^2\ge\cos^2\frac{2\pi}{Q}$. Derivation: apply Dirichlet's simultaneous approximation theorem to the $m-1$ reals $\alpha_l=(\lambda_l-\lambda_1)T/2\pi$, giving an integer $1\le q\le Q^{m-1}$ such that each $q\alpha_l$ lies within $\frac1Q$ of an integer (pigeonhole: the $Q^{m-1}+1$ points $k\alpha$, $k=0,\dots,Q^{m-1}$, taken modulo $1$, fall into $Q^{m-1}$ small cubes of side $\frac1Q$; take the difference of two points in the same cube). With $t=qT$, each $(\lambda_l-\lambda_1)t$ lies within $\frac{2\pi}{Q}\le\pi$ of $2\pi\mathbb{Z}$, so
$$
\lvert f(t)\rvert\ \ge\ \operatorname{Re}\left(e^{i\lambda_1t}f(t)\right)=\sum_lp_l\cos\bigl((\lambda_l-\lambda_1)t\bigr)\ \ge\ \cos\frac{2\pi}{Q}=1-2\sin^2\frac{\pi}{Q}.
$$
The same argument with the $m$ reals $\lambda_lT/2\pi$ gives $t\in[T,Q^mT]$ with sagitta reading $1-\operatorname{Re}f(t)\le2\sin^2\frac{\pi}{Q}$.
4. **Evidence of dimension.** If $1-\lvert f(t)\rvert>2\sin^2\frac{\pi}{Q}$ for all $t\in[T,Q^{m-1}T]$, then $\dim\mathcal{K}>m$: otherwise $\mu$ has exactly $m'\le m$ atoms, and item 3 gives a counterexample in $[T,Q^{m'-1}T]\subseteq[T,Q^{m-1}T]$. If there are $T$ and $\delta>0$ with $1-\lvert f(t)\rvert\ge\delta$ for all $t\ge T$, choose $Q$ with $2\sin^2\frac\pi Q<\delta$; the previous sentence applies to every $m$, so $\dim\mathcal{K}=\infty$. For example, a Gaussian energy distribution $N(0,\sigma^2)$ gives $f(t)=e^{-\sigma^2t^2/2}$, and the ray sagitta tends to $1$.

**Literature result.** Dirichlet's simultaneous approximation theorem (Dirichlet 1842); recurrence of quantum orbits with discrete spectrum (Bocchieri–Loinger 1957). The latter shows that the condition in item 4 is only sufficient: with infinitely many atoms the orbit still comes back, while $\dim\mathcal{K}=\infty$. Under aliasing (for example $\lambda_2=\lambda_1+2\pi/\tau$) two levels share a node and the sampled rank sees only one.
:::

So the "orthogonal residual never runs dry" of `H4` has a form that can be stated with the comparison readings of one object along time: **each increase of the rank of the table proves one more energy level; an object whose ray sagitta stays away from zero after some time cannot live in a finite-dimensional state space.** The first statement is a characterization, the second a sufficient condition. Neither derives `H4`: a model whose Hamiltonian has finitely many levels satisfies every clause.

The same record also answers a question left by E.8.2.2: to what extent the Hamiltonian is an input beyond the readings.

::: {.remark #rem-appe-orbit-record-channels title="What Each of the Three Readings of an Orbit Determines: Neither Channel Can Be Dropped (Manual Derivation and Literature)"}
**Manual derivation.** Write $\mu^{\mathrm r}(B)=\mu(-B)$ for the reflection of the energy distribution.

1. **Full comparison readings.** $f$ determines $\mu$, and with it $(\mathcal{K},H\vert_{\mathcal{K}},\Omega)$ up to unitary equivalence. In finite dimension this is visible directly: exponentials $e^{-i\lambda t}$ with distinct $\lambda$ are linearly independent, so the expression $f=\sum_lp_le^{-i\lambda_lt}$ is unique.
2. **Similarity readings only.** $\operatorname{Re}f(t)=\int\cos(\lambda t)\,d\mu$ determines only the symmetrization $\frac12(\mu+\mu^{\mathrm r})$, that is, the distribution of $\lvert\lambda\rvert$. Two levels already give a counterexample: $H=\operatorname{diag}(1,2)$ and $H'=\operatorname{diag}(1,-2)$ with initial state $\frac{1}{\sqrt2}(1,1)$ both have similarity reading $\frac12(\cos t+\cos2t)$, while their return Born weights are $\frac12(1+\cos t)$ and $\frac12(1+\cos3t)$.
3. **Born weights only.** $\lvert f(t)\rvert^2=\int\!\!\int e^{-i(\lambda-\lambda')t}\,d\mu(\lambda)\,d\mu(\lambda')$ determines only the autocorrelation of $\mu$. For two levels this is enough to fix $\mu$ up to translation and reflection: the autocorrelation of $\mu=p\delta_a+q\delta_b$ gives $pq$, $p^2+q^2$ and $\lvert b-a\rvert$. Three levels already give a genuine ambiguity: levels $0,1,2$ with populations $\frac1{12}(1,5,6)$ and $\frac1{12}(2,7,3)$, whose generating polynomials $1+5z+6z^2=(1+2z)(1+3z)$ and $2+7z+3z^2=(2+z)(1+3z)$ differ only in that the root $-\frac12$ is replaced by its reciprocal $-2$; both have Born weight $\frac{1}{144}(62+70\cos t+12\cos2t)$, yet the two distributions differ by no translation, are not reflections of each other, and have different similarity readings.
4. **Similarity readings and Born weights together.** For two distributions with finitely many levels each, the two together determine $\mu$ up to reflection. Derivation: $(\operatorname{Im}f)^2=\lvert f\rvert^2-(\operatorname{Re}f)^2$ is known; if $f$ and $f'$ give the same two readings, then $g=\operatorname{Im}f$ and $g'=\operatorname{Im}f'$ are finite trigonometric sums, hence real-analytic, and $(g-g')(g+g')\equiv0$; one factor vanishes at uncountably many points and so vanishes identically. Hence $f'=f$ or $f'=\bar f$, and the latter means $\mu'=\mu^{\mathrm r}$, the time reversal $H\mapsto-H$.

**Literature result.** Stone's theorem, the spectral theorem and Bochner's theorem; the root-flipping ambiguity of one-dimensional phase retrieval (Walther 1963; Hofstetter 1964) and homometric sets (Patterson 1944; Rosenblatt–Seymour 1982).
:::

The ledger of E.8.2.2 records the Hamiltonian $H$ as an input that remains. This remark makes the statement precise: **on the space spanned by an orbit, $H$ is not an input beyond the readings; the complete record of the orbit in both channels determines it up to unitary equivalence.** Reading only the similarity channel loses more than the direction of time: it loses the sign of every level. Reading only the Born weights of the ray already leaves a genuine ambiguity with three levels. Similarity readings and Born weights together leave exactly the overall sign of the difference channel, which is time reversal. Clause II splits comparison into a similarity channel and a difference channel, and in dynamics neither can be dropped. What remains an input is the choice of orbit and the action of $H$ outside $\mathcal{K}$.

## E.8.3.2 Comparisons between Observers: Time Order Selects the Hyperbolic Row {#sec-appe-observer-comparison}

Now let the objects of comparison be inertial observers in $1+1$ dimensions, each with its own coordinates $(t,x)$. For observers $o,o'$, let $\Lambda_{o\leftarrow o'}$ convert the coordinates of an event in $o'$ into its coordinates in $o$, and put $\mathrm{CMP}(o,o')=\Lambda_{o\leftarrow o'}$, with values in the real $*$-algebra $(M_2(\mathbb{R}),{}^\sharp)$ used in E.8.1.1, $a^\sharp=\operatorname{tr}(a)\mathbf{1}-a$, $aa^\sharp=\det(a)\mathbf{1}$. That coordinate changes are linear is an input here (`MODEL`); [@rem-appe-causal-order-linearity] shows that in $1+1$ dimensions it cannot be derived from the causal order.

Here Clause III says $\det\Lambda_{o\leftarrow o'}=1$, and then Clause II only says that the reverse change is the inverse; the similarity part $S=\frac12\operatorname{tr}(\Lambda)\mathbf{1}$ is always a real scalar, so the sagitta table of E.8.1.1 applies directly. Write $\Lambda_{o\leftarrow o'}=\begin{pmatrix}a&b\\c&d\end{pmatrix}$. The origin of $o'$, $(\tau,0)$, is $(a\tau,c\tau)$ in $o$, so for $a\neq0$ the velocity reading of $o'$ relative to $o$ is $v(o,o')=c/a$; from the inverse matrix, $v(o',o)=-c/d$ for $d\neq0$.

::: {.remark #rem-appe-frame-change-family title="The One-Parameter Family of Observer Comparisons: the Three Signs of K Are the Three Rows of the Sagitta Table (Manual Derivation and Literature)"}
**Manual derivation.** Let $V$ be the set of velocity readings of all pairs of observers. Assume:

1. Clause III: $\det\Lambda_{o\leftarrow o'}=1$ for every pair of observers;
2. antisymmetric velocity readings: for every pair, $a\neq0$ and $v(o',o)=-v(o,o')$;
3. one law: there is a map $L:V\to M_2(\mathbb{R})$ with $\Lambda_{o\leftarrow o'}=L(v(o,o'))$ for every pair, and $L(v)L(v')\in L(V)$ for $v,v'\in V$;
4. $V$ contains a nonzero element.

Then $0=v(o,o)\in V$, $L(0)=\mathbf{1}$, and there is a constant $K\in\mathbb{R}$ such that for every $v\in V$

$$
L(v)=\gamma(v)\begin{pmatrix}1&Kv\\v&1\end{pmatrix},\qquad \gamma(v)^2\left(1-Kv^2\right)=1;
$$

the sign of $\gamma(v)$ is not fixed by these assumptions. If $L(v)L(v')=L(w)$, then $1+Kvv'\neq0$, $w=\dfrac{v+v'}{1+Kvv'}$ and $\gamma(w)=\gamma(v)\gamma(v')(1+Kvv')$. Moreover

$$
S=\gamma\,\mathbf{1},\qquad A=\gamma\begin{pmatrix}0&Kv\\v&0\end{pmatrix},\qquad A^2=\gamma^2Kv^2\,\mathbf{1}=(\gamma^2-1)\,\mathbf{1},
$$

and the sagitta is $1-\gamma$. So for $v\neq0$, $K<0$, $K=0$ and $K>0$ fall in the elliptic, parabolic and hyperbolic rows of the table of E.8.1.1.

Derivation: take $v\in V$, $v\neq0$, $L(v)=\begin{pmatrix}a&b\\c&d\end{pmatrix}$, $c=av\neq0$. Since $v$ is the velocity reading of some pair of observers, item 2 applied to that pair gives $c/a=c/d$, so $a=d$. Item 1 gives $a^2-bc=1$, so $b=K(v)\,va$ with $K(v)=\dfrac{a^2-1}{a^2v^2}$, and $a^2(1-K(v)v^2)=1$. For $v,v'\in V\setminus\{0\}$, item 3 gives $L(v)L(v')=L(w)$ with $w\in V$, whose two diagonal entries are equal (by the previous step when $w\neq0$; it is $\mathbf{1}$ when $w=0$). These diagonal entries are $\gamma(v)\gamma(v')(1+K(v)vv')$ and $\gamma(v)\gamma(v')(1+K(v')vv')$, so $K(v)=K(v')$. The diagonal entries of $L(w)$ are nonzero, which is $1+Kvv'\neq0$; the composition law is the ratio of the first entry of the second row to the first entry of the first row of the product.

How the assumptions correspond to the classical derivation: linearity (homogeneity) is the value algebra $M_2(\mathbb{R})$; the relativity principle is item 3, where Clause IV gives only $\Lambda_{o\leftarrow o'}\Lambda_{o'\leftarrow o''}=\Lambda_{o\leftarrow o''}$, and closure also needs every velocity in $V$ to be available from every observer; the reciprocity principle is item 2, which says that velocity is a difference reading; "no dilation", which the classical derivation obtains from reciprocity and isotropy, is given here directly by Clause III, so isotropy does not appear.

**Literature result.** The family with one constant $K$, obtained from the relativity principle without using light: P. Frank and H. Rothe, *Ann. Phys.* **339**, 825–855 (1911); J.-M. Lévy-Leblond, *Am. J. Phys.* **44**, 271–277 (1976) (homogeneity, isotropy, group structure and causality leave only the Lorentz transformations and their Galilean limit); N. D. Mermin, *Am. J. Phys.* **52**, 119–124 (1984). Reciprocity derived from the relativity principle, homogeneity of space-time and isotropy of space: V. Berzi and V. Gorini, *J. Math. Phys.* **10**, 1518–1524 (1969).
:::

The sign of $K$ is still open. The next remark says what excludes $K<0$ and what separates $K=0$ from $K>0$.

::: {.remark #rem-appe-time-order-repetition title="Repeating a Comparison Never Reverses the Order in Time Exactly When the Similarity Reading Is at Least 1 (Manual Derivation)"}
**Manual derivation.** Let $\mathcal{A}$ be a real $*$-algebra and $uu^*=u^*u=\mathbf{1}$, with similarity reading $S=s\mathbf{1}$.

1. For every $n\ge0$, $S(u^n)=T_n(s)\,\mathbf{1}$.
2. $T_n(s)>0$ for every $n\ge1$ if and only if $s\ge1$. For $-1<s<1$, write $s=\cos\alpha$ with $0<\alpha<\pi$; the least $n$ with $T_n(s)<0$ is $\lfloor\frac{\pi}{2\alpha}\rfloor+1$.
3. In the family of [@rem-appe-frame-change-family], for $v\neq0$: $K>0$ if and only if $L(v)$ has two distinct real invariant lines; they are $x=\pm t/\sqrt{K}$, the same for every $v$. The line $t=0$ is invariant if and only if $K=0$. $A^2=0$ if and only if $K=0$.

Derivation: item 1 follows from [@rem-appe-bounded-recurrence], $u^n=T_n(s)\mathbf{1}+U_{n-1}(s)A$ and $(u^n)^*=u^{-n}=T_n(s)\mathbf{1}-U_{n-1}(s)A$, by averaging. Item 2: for $s=\cosh\eta\ge1$, $T_n(s)=\cosh n\eta\ge1$; for $s\le-1$, $T_1(s)=s<0$; for $-1<s<1$, $T_n(s)=\cos n\alpha$, which is not negative for $n\le\frac{\pi}{2\alpha}$, while $n_0=\lfloor\frac{\pi}{2\alpha}\rfloor+1$ satisfies $\frac\pi2<n_0\alpha\le\frac\pi2+\alpha<\frac{3\pi}2$. Item 3: the eigenvalues of $L(v)$ are $\gamma(1\pm\sqrt{K}\,v)$; for $K>0$ the eigenvectors are $(1,\pm1/\sqrt{K})^{\mathsf T}$; for $K<0$ the eigenvalues are not real; for $K=0$, $L(v)=\gamma(\mathbf{1}+vN)$ with $N=\begin{pmatrix}0&0\\1&0\end{pmatrix}$, $N^2=0$, and the only real invariant line is spanned by $(0,1)^{\mathsf T}$; in general $L(v)(0,1)^{\mathsf T}=\gamma(Kv,1)^{\mathsf T}$.

In the observer model (a `MODEL` reading), $S(\Lambda_{o\leftarrow o'})=a$ is the $o$-time of the event "one unit of $o'$-time has passed at the origin of $o'$". Say that the **time-order condition** holds if $S(u^n)>0$ for every comparison $u$ and every $n\ge1$: applying the same change of frame $n$ times, a later event at the origin is still later. By item 2 this is equivalent to $\gamma(v)\ge1$ for every $v$, that is, $K\ge0$ and $\gamma(v)>0$ for all $v$. For $K<0$ and $\gamma(v)>0$, put $\tan\alpha=\sqrt{-K}\,\lvert v\rvert$ with $0<\alpha<\frac\pi2$. In the coordinates $(t,\sqrt{-K}\,x)$, $L(v)$ is a rotation by $\alpha$, $S(L(v)^n)=\cos n\alpha$, and the first negative value occurs at $n=\lfloor\frac{\pi}{2\alpha}\rfloor+1$. If $n\alpha=\frac\pi2$ for some $n$, then $S(L(v)^n)=0$ and the velocity reading $c/a$ of that step is undefined; this is the case $1+Kvv'=0$ of the composition law.

By item 3, under the time-order condition the following are equivalent: $K>0$; there is a finite speed $1/\sqrt{K}$ that is invariant for all observers; for $v\neq0$ the difference part is not square-zero. $K=0$ is the Galilean case: simultaneity is invariant under comparison, and the difference part $\gamma vN$ is square-zero.
:::

So the time-order condition excludes the elliptic row (and comparisons with $s\le-1$), "the difference part is not square-zero" then excludes the parabolic row, and together they select the hyperbolic row with $s>1$. The difference part satisfies $A^*=-A$, so $A^2=0$ means $A^*A=0$; the second statement is therefore the special case, for difference parts, of "no nonzero $a$ satisfies $a^*a=0$" in [@rem-appe-positivity-invisible-part]. The algebra $(M_2(\mathbb{R}),{}^\sharp)$ has no states ($a=\operatorname{diag}(1,-1)$ gives $a^\sharp a=-\mathbf{1}$), so the conclusions about readings there do not apply here.

Item 2 of [@rem-appe-time-order-repetition] is frozen in the pinned repository, in the following form; items 1 and 3 and the reading in the observer model are not formalized.

::: {.proposition #prop-appe-chebyshev-positivity-threshold title="The Positivity Threshold of Chebyshev Values and the Index of the First Sign Change" lean="D5/S3/Analytic/Chebyshev/PositivityThreshold.forall_pos_eval_T_iff_one_le D5/S3/Analytic/Chebyshev/PositivityThreshold.eval_T_cos_floor_succ_neg_and_nonneg_before"}
Let $T_n$ be the Chebyshev polynomials of the first kind: $T_0=1$, $T_1(x)=x$, $T_{n+1}(x)=2xT_n(x)-T_{n-1}(x)$.

1. For a real number $s$: $T_n(s)>0$ for every natural number $n\ge1$ if and only if $s\ge1$.
2. Let $0<\alpha<\pi$ and $n_0=\lfloor\frac{\pi}{2\alpha}\rfloor+1$. Then $T_{n_0}(\cos\alpha)<0$, and $T_n(\cos\alpha)\ge0$ for every natural number $n<n_0$.
:::

::: proof
Item 2: $T_n(\cos\alpha)=\cos n\alpha$. By the definition of the floor, $n_0-1\le\frac{\pi}{2\alpha}<n_0$, so $\frac\pi2<n_0\alpha\le\frac\pi2+\alpha<\frac{3\pi}2$ and $\cos n_0\alpha<0$; for $n<n_0$ we have $n\le\frac{\pi}{2\alpha}$, hence $0\le n\alpha\le\frac\pi2$ and $\cos n\alpha\ge0$.

Item 1: for $s\ge1$, $T_n(s)\ge1$ (writing $s=\cosh\eta$, $T_n(s)=\cosh n\eta$); for $s\le-1$, $T_1(s)=s<0$; for $-1<s<1$ take $\alpha=\arccos s$, so that $0<\alpha<\pi$, and item 2 gives $T_{n_0}(s)<0$ with $n_0\ge1$. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-appe-rotor-boost-coexistence title="Bounded and Order-Preserving Are Complementary Selections: Rotations and Boosts Live in One Algebra (Manual Derivation and Literature)"}
**Manual derivation.** Let $u\neq\mathbf{1}$, $uu^*=u^*u=\mathbf{1}$, $S=s\mathbf{1}$. On $\mathbb{R}[A]=\operatorname{span}\{\mathbf{1},A\}$ one has $(x+yA)^*(x+yA)=\left(x^2-y^2(s^2-1)\right)\mathbf{1}$; together with [@rem-appe-bounded-recurrence] and [@rem-appe-time-order-repetition] this gives:

| Row | $s$ | positivity condition on $\mathbb{R}[A]$ (equivalent to bounded integer powers) | time-order condition | $A^2\neq0$ |
| :--- | :--- | :---: | :---: | :---: |
| elliptic | $-1<s<1$ | holds | fails | holds |
| parabolic | $s=1$, $A\neq0$ | fails | holds | fails |
| parabolic | $s=-1$, $A\neq0$ | fails | fails | fails |
| $u=-\mathbf{1}$ | $s=-1$, $A=0$ | holds | fails | — |
| hyperbolic | $s>1$ | fails | holds | holds |
| hyperbolic | $s<-1$ | fails | fails | holds |

So no $u\neq\mathbf{1}$ satisfies both conditions; the positivity condition alone selects the elliptic row (plus $-\mathbf{1}$); the time-order condition together with $A^2\neq0$ selects the hyperbolic row with $s>1$. `H2` and `H8` use the same three-way table but select different rows for different comparisons: comparisons between directions and states take the bounded row, comparisons between observers take the order-preserving row.

Both can live in one algebra.

1. In $\mathrm{Cl}(p,q)$ with orthonormal $e_i$, $(e_ie_j)^2=-e_i^2e_j^2$ for $i\neq j$: this is $-1$ when $e_i^2$ and $e_j^2$ have the same sign and $+1$ otherwise. With reversion as the involution, $B=e_ie_j$ satisfies $B^*B=-B^2$. So the positivity condition holds on coordinate planes inside a definite block and fails on mixed planes. Signature $(1,d)$ has $\frac{d(d-1)}2$ spatial coordinate planes (rotations, elliptic) and $d$ space-time coordinate planes (boosts, hyperbolic).
2. View $M_2(\mathbb{C})$ as a real $*$-algebra with the involution $\sharp$ of E.8.1.1; the elements with $uu^\sharp=\mathbf{1}$ form $\mathrm{SL}(2,\mathbb{C})$. On the quaternion subalgebra $\operatorname{span}_{\mathbb{R}}\{\mathbf{1},i\sigma_1,i\sigma_2,i\sigma_3\}$ one has $a^\sharp a=\lvert a\rvert^2\mathbf{1}$, so the positivity condition holds; $\sigma_3^\sharp\sigma_3=-\mathbf{1}$, so it fails as soon as one boost generator is added. Every $u\in\mathrm{SL}(2,\mathbb{C})$ is uniquely $u=kb$ with $k\in\mathrm{SU}(2)$, $\frac12\operatorname{tr}k\in[-1,1]$, and $b$ positive definite Hermitian with determinant $1$, $\frac12\operatorname{tr}b\ge1$. Repeating the rotation factor does not amplify; repeating the boost factor does not reverse the order in time.
3. One time direction only. On $\mathbb{R}^p\times\mathbb{R}^q$ take $Q(a,b)=\lvert a\rvert^2-\lvert b\rvert^2$. The open cone $\{Q>0\}$ deformation-retracts onto $\mathbb{R}^p\setminus\{0\}$ through $(a,(1-\lambda)b)$, $0\le\lambda\le1$, so it is connected for $p\ge2$ and has exactly two components for $p=1$, exchanged by $w\mapsto-w$. The "future and past" that the time-order condition needs exist only for $p=1$. For $p\ge2$ the plane spanned by two time directions is definite, its rotations are the elliptic comparisons of item 1, and repeating one turns the time axis around.

The step from null cone to quadratic form is carried by the frozen proposition [@prop-null-cone-rigidity]: as Chapter 17 explains after that proposition, a linear map $B$ that maps the null cone into itself satisfies $\operatorname{minkowski}_d(Bw)=\lambda\operatorname{minkowski}_d(w)$ with $\lambda=\operatorname{minkowski}_d(Be_0)$, for every $d\in\mathbb{N}$. Comparing Gram determinants gives $\det(B)^2=\lambda^{d+1}$. If $\det B=\pm1$: for $d\ge2$ a negative $\lambda$ would change the signature, so $\lambda=1$; for $d=1$, $\lambda=-1$ does occur (the rotation by $90^\circ$, with $\det B=1$), its similarity reading is $0$, and the time-order condition excludes it. The proposition does not say why a null cone exists (that is $K>0$), nor does it give linearity or the time orientation.

**Literature result.** The polar decomposition of matrices, and $\mathrm{SL}(2,\mathbb{C})$ as the spin cover of the Lorentz group.
:::

What remains is linearity.

::: {.remark #rem-appe-causal-order-linearity title="In 1+1 Dimensions the Causal Order Does Not Force Linearity (Manual Derivation and Literature)"}
**Manual derivation.** In $1+1$ dimensions use the null coordinates $p=t+x$, $q=t-x$. An event $Y$ lies in the closed future cone of $X$ ($t_Y-t_X\ge\lvert x_Y-x_X\rvert$) if and only if $p_Y\ge p_X$ and $q_Y\ge q_X$. Hence for any two strictly increasing bijections $f,g:\mathbb{R}\to\mathbb{R}$, the map $(p,q)\mapsto(f(p),g(q))$ preserves the causal order in both directions; it is affine if and only if $f$ and $g$ are, and $f(s)=s+\frac12\sin s$, $g(s)=s^3+s$ are not. So in $1+1$ dimensions the linearity in [@rem-appe-frame-change-family] is an input.

**Literature result.** E. C. Zeeman, *J. Math. Phys.* **5**, 490–493 (1964): the group of automorphisms of Minkowski space that preserve the causal partial order is generated by the inhomogeneous Lorentz group and dilations. The example above shows that this fails in $1+1$ dimensions; this book has not checked in which dimensions it holds.
:::

## E.8.3.3 Entropy Gain under Pinching: Exact Identities and Two-Sided Bounds {#sec-appe-pinching-entropy}

Item 4 of E.6 uses [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity) to show that a unit-preserving basis pinching makes the entropy gain a relative entropy, hence nonnegative. The question here is how large it is. Take projections $P_1,\dots,P_m$ on $\mathbb{C}^d$, pairwise orthogonal with sum $\mathbf{1}$, and put $\mathcal{P}(\rho)=\sum_kP_k\rho P_k$, $X=\rho-\mathcal{P}(\rho)$, the discarded coherence mass $c=\lVert X\rVert_2^2=\sum_{k\neq l}\lVert P_k\rho P_l\rVert_2^2$ ($\lVert\cdot\rVert_2$ the Hilbert–Schmidt norm), and the entropy gain $\Delta S=S(\mathcal{P}(\rho))-S(\rho)$, with entropies in natural logarithms. For a qubit in the standard basis, the Hilbert–Schmidt Pythagorean split and $c=\lvert\rho_{01}\rvert^2+\lvert\rho_{10}\rvert^2$ are frozen for every complex $2\times2$ matrix ([@thm-pinching-pythagorean]).

::: {.remark #rem-appe-pinching-exact-identities title="Three Exact Identities for Block Pinching (Manual Derivation and Literature)"}
**Manual derivation.** For every state $\rho$ and every block pinching:

1. The purity drops by exactly the discarded mass: $\operatorname{tr}\rho^2-\operatorname{tr}\mathcal{P}(\rho)^2=c$, and $\operatorname{tr}(\rho\,\mathcal{P}(\rho))=\operatorname{tr}\mathcal{P}(\rho)^2$.
2. $\Delta S=D(\rho\Vert\mathcal{P}(\rho))$.
3. The second-order Rényi entropy $S_2(\sigma)=-\log\operatorname{tr}\sigma^2$ increases by $S_2(\mathcal{P}(\rho))-S_2(\rho)=-\log\left(1-\dfrac{c}{\operatorname{tr}\rho^2}\right)$.

Derivation: item 1. $\mathcal{P}$ is idempotent and self-adjoint for $\langle A,B\rangle=\operatorname{tr}(A^*B)$, so $\langle\mathcal{P}(\rho),X\rangle=\langle\mathcal{P}(\rho),\rho\rangle-\langle\mathcal{P}(\rho),\mathcal{P}(\rho)\rangle=0$; expand $\langle\mathcal{P}(\rho)+X,\mathcal{P}(\rho)+X\rangle$. This is [@thm-pinching-pythagorean] in general dimension and for general blocks. Item 2: with $U_j=\sum_ke^{2\pi ijk/m}P_k$, orthogonality of roots of unity gives $\mathcal{P}(\rho)=\frac1m\sum_{j=0}^{m-1}U_j\rho U_j^*\ge\frac1m\rho$, so the support of $\rho$ lies in the support of $\mathcal{P}(\rho)$. Like $\mathcal{P}(\rho)$, $\log\mathcal{P}(\rho)$ (taken on the support) is block diagonal, and $\operatorname{tr}(\rho B)=\operatorname{tr}(\mathcal{P}(\rho)B)$ for block-diagonal $B$; hence $-\operatorname{tr}\rho\log\mathcal{P}(\rho)=S(\mathcal{P}(\rho))$, and it remains to substitute into $D(\rho\Vert\sigma)=-S(\rho)-\operatorname{tr}\rho\log\sigma$. Item 3 follows directly from item 1.

Item 2 is frozen for rank-one basis pinching: it is the step $k=0$ of [`entropy_production_coherence_deletion_identity`](lean:D5/S3/Quantum/Dynamics/EntropyProductionCoherenceDeletionIdentity.entropy_production_coherence_deletion_identity) with $U=\mathbf{1}$. There the entropy and relative entropy are defined with Mathlib's convention $\log0=0$; by the support inclusion above, this agrees with the usual definitions here.

**Literature result.** Under basis pinching, $\Delta S$ is the relative-entropy measure of coherence: T. Baumgratz, M. Cramer and M. B. Plenio, *Phys. Rev. Lett.* **113**, 140401 (2014). The inequality $\mathcal{P}(\rho)\ge\rho/m$ is the pinching inequality: M. Hayashi, *J. Phys. A* **35**, 10759–10773 (2002).
:::

On the purity side the statement is exact: the purity drops by exactly the coherence mass that is discarded. On the entropy side the gain is not a function of $c$, but $c$ bounds it from below.

::: {.remark #rem-appe-pinching-entropy-lower title="The Entropy Gain Is at Least the Discarded Coherence Mass; the Exact Range on a Qubit (Manual Derivation and Literature)"}
**Manual derivation.**

1. For every state and every block pinching,

$$
\Delta S\ \ge\ \tfrac12\lVert\rho-\mathcal{P}(\rho)\rVert_1^2\ \ge\ c .
$$

The constant $1$ in $\Delta S\ge c$ cannot be raised: for a qubit with $z=0$, $\Delta S/c\to1$ as $r\to0$.
2. Pure states: $\Delta S=H(p)\ge-\log(1-c)$ with $p_k=\operatorname{tr}(P_k\rho)$. This fails for mixed states: for a qubit with $z=0$, $\Delta S=\frac{r^2}2+\frac{r^4}{12}+O(r^6)$, while $-\log(1-c)=\frac{r^2}2+\frac{r^4}8+O(r^6)$.
3. For a qubit $\rho=\frac12(\mathbf{1}+\mathbf{r}\cdot\boldsymbol\sigma)$, $\mathbf{r}=(x,y,z)$, $r=\lvert\mathbf{r}\rvert\le1$, pinched in the eigenbasis of $\sigma_3$ (for $r=1$ the integral is a convergent improper integral):

$$
\Delta S=\int_{\lvert z\rvert}^{r}\operatorname{artanh}t\,dt,\qquad c=\frac{r^2-z^2}{2}=\int_{\lvert z\rvert}^{r}t\,dt,
$$

and for each $c\in(0,\frac12]$,

$$
\ln2-h\left(\frac{1+\sqrt{2c}}{2}\right)\ \le\ \Delta S\ \le\ h\left(\frac{1+\sqrt{1-2c}}{2}\right),
$$

where $h(q)=-q\ln q-(1-q)\ln(1-q)$; the lower end is attained by the state with $z=0$, the upper end by a pure state.

Derivation: the first inequality of item 1 is the quantum Pinsker inequality (`Literature`) combined with item 2 of [@rem-appe-pinching-exact-identities]. The second: $X$ is Hermitian and traceless; with eigenvalues $\lambda_i$, the sum of the positive eigenvalues and the sum of the absolute values of the negative ones both equal $\frac12\lVert X\rVert_1$, so $\sum\lambda_i^2\le\left(\sum_{\lambda_i>0}\lambda_i\right)^2+\left(\sum_{\lambda_i<0}\lvert\lambda_i\rvert\right)^2=\frac12\lVert X\rVert_1^2$, with equality exactly when $X$ has at most one positive and one negative eigenvalue. Item 2: $\mathcal{P}(\lvert\psi\rangle\langle\psi\rvert)=\sum_kp_k\lvert\psi_k\rangle\langle\psi_k\rvert$ with pairwise orthogonal $\psi_k$, so $\Delta S=H(p)$ and $c=1-\sum p_k^2$; then use $H(p)\ge-\log\sum p_k^2$ (Jensen's inequality). Item 3: with $g(t)=h(\frac{1+t}2)$ one has $S(\rho)=g(r)$, $S(\mathcal{P}(\rho))=g(\lvert z\rvert)$ and $g'(t)=-\operatorname{artanh}t$. Fix $c$ and let $F(z)=g(z)-g(\sqrt{z^2+2c})$ on $0\le z\le\sqrt{1-2c}$; then $F'(z)=z\left(\frac{\operatorname{artanh}r}{r}-\frac{\operatorname{artanh}z}{z}\right)\ge0$ because $t\mapsto\operatorname{artanh}t/t$ is increasing, and the values at the two ends are the two bounds.

**Numerical check (`NUM`).** On $6000$ random states of $d=2,3,4,5$ with random blocks and all ranks (fixed random seed), neither inequality of item 1 is violated, and the second holds with equality up to rounding in some cases; the closed form of item 3 agrees with numerical integration to $3\times10^{-14}$, and both ends are attained at $c=0.05,0.2,0.45$. The pure-state example of [§36.1.5.2](ch37-s05-future-selection-and-deja-vu.md#sec-ch37-p2g-dream-precompile) ($\theta=\frac\pi6$, $c=\frac38$) sits at the upper end: $\Delta S=h(\frac34)\approx0.5623$ (that is, $0.8113$ bits).

**Literature result.** The quantum Pinsker inequality $D(\rho\Vert\sigma)\ge\frac12\lVert\rho-\sigma\rVert_1^2$: F. Hiai, M. Ohya and M. Tsukada, *Pacific J. Math.* **96**, 99–109 (1981). The classical case is frozen as [`pinsker_inequality`](lean:D5/S3/TotalVariation/Pinsker.pinsker_inequality).
:::

On the upper side there is a frozen proposition for rank-one basis pinching.

::: {.proposition #prop-appe-l1-coherence-bound title="Relative-Entropy Coherence Is at Most ℓ1 Coherence" lean="D5/S3/Divergence/CoherenceL1RelativeEntropyBound.result"}
Let $n\in\mathbb{N}$ and let $\rho$ be a positive semidefinite complex $n\times n$ matrix with trace $1$. Put $S_{\mathrm{bit}}(\sigma)=-\operatorname{Re}\operatorname{tr}f(\sigma)$, where $f(x)=x\log_2x$, $f(0)=0$, and $f(\sigma)$ is given by the continuous functional calculus. Then

$$
S_{\mathrm{bit}}\left(\operatorname{diag}(\rho_{11},\dots,\rho_{nn})\right)-S_{\mathrm{bit}}(\rho)\ \le\ \sum_{i\neq j}\lvert\rho_{ij}\rvert .
$$
:::

::: proof
Split the basis pinching into $n$ steps; step $k$ is the binary pinching with the $k$-th coordinate projection $P$ and $\mathbf{1}-P$. A binary pinching is the average of $\sigma$ and its reflection $R\sigma R$ ($R=2P-\mathbf{1}$), so the entropy gain of the step is the quantum Jensen–Shannon divergence of the two; by the frozen binary Holevo bound it is at most $\frac12\lVert\sigma-R\sigma R\rVert_1=2\lVert P\sigma(\mathbf{1}-P)\rVert_1$. The matrix $P\sigma(\mathbf{1}-P)$ has rank one, and its trace norm is the Euclidean length of the piece of the row deleted in this step, which is at most the sum of the moduli of its entries; the factor $2$ accounts for row and column together. The entropy gains of the steps telescope to the left-hand side, and the right-hand sides add up to at most $\sum_{i\neq j}\lvert\rho_{ij}\rvert$. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-appe-pinching-entropy-upper title="Upper Bounds on the Entropy Gain, and Why None Is Linear in the Coherence Mass (Manual Derivation and Literature)"}
**Manual derivation.**

1. $\Delta S\le\log m$.
2. $\Delta S\le T\log(d-1)+h(T)$ with $T=\frac12\lVert X\rVert_1\le T':=\frac12\sqrt{\operatorname{rank}(X)\,c}$; if $T'\le1-\frac1d$, $T$ may be replaced by $T'$, because $T\mapsto T\log(d-1)+h(T)$ is increasing on $[0,1-\frac1d]$.
3. Rank-one basis pinching ($m=d$): by [@prop-appe-l1-coherence-bound] and the Cauchy–Schwarz inequality, $\dfrac{\Delta S}{\ln2}\le\sum_{i\neq j}\lvert\rho_{ij}\rvert\le\sqrt{d(d-1)\,c}$.
4. There is no upper bound of the form $\Delta S\le Kc$. The pure state $\psi=\sqrt{1-\epsilon}\,\lvert0\rangle+\sqrt\epsilon\,\lvert1\rangle$ has $c=2\epsilon(1-\epsilon)$ and $\Delta S=h(\epsilon)$; as $\epsilon\to0$, $\Delta S/c=\frac12\ln\frac2c+\frac12+o(1)\to\infty$.

Derivation: item 1 follows from $\mathcal{P}(\rho)=\frac1m\sum_jU_j\rho U_j^*$ in the derivation of item 2 of [@rem-appe-pinching-exact-identities] and $S(\sum_jq_j\rho_j)\le\sum_jq_jS(\rho_j)+H(q)$ (`Literature`). Item 2 is Audenaert's continuity bound (`Literature`) together with $\lVert X\rVert_1\le\sqrt{\operatorname{rank}X}\,\lVert X\rVert_2$. Item 3 compares the moduli of the $d(d-1)$ off-diagonal entries with their sum of squares $c$ by Cauchy–Schwarz.

So the lower bound is of the order of $c$, while the known general upper bounds are only of the order of $\sqrt{c}$. On a qubit, item 3 of [@rem-appe-pinching-entropy-lower] gives the exact upper end, which is $\frac c2\ln\frac2c+O(c)$ as $c\to0$; whether for $d\ge3$ the upper bound can be improved to the order of $c\log\frac1c$ is not treated in this book.

**Literature result.** K. M. R. Audenaert, *J. Phys. A* **40**, 8127–8136 (2007); the reverse inequality for concavity of the entropy used above is in M. A. Nielsen and I. L. Chuang, *Quantum Computation and Quantum Information* (Cambridge, 2000), Chapter 11. The inequality of [@prop-appe-l1-coherence-bound] was proposed as a conjecture by S. Rana, P. Parashar and M. Lewenstein, *Phys. Rev. A* **93**, 012110 (2016), Conjecture 7.
:::

So the item "a unit-preserving pinching does not decrease the entropy" of `H8` now has a quantitative form in finite dimension: the entropy gain is at least the discarded coherence mass $c$, the known general upper bounds are of the order of $\sqrt{c}$, and the purity drops by exactly $c$. What remains an input is the choice itself that coarse-graining is a unit-preserving pinching; the active-reset counterexample in item 4 of E.6 shows that it cannot be dropped.

::: {.remark #rem-appe-klein64-gate-depth title="How many steps let two gates replace 64? (MODEL / manual derivation)"}
In the [two-sheet model of §39.11](ch39-s41-octarcon-klein64-master-blueprint-and-holographic-dissector.md#sec-ch39-11-3), each sheet has quaternion basis $e=(1,i,j,k)$. One step applies the same gate $T_{u,v}(q)=uq\bar v$ on both sheets, with $u,v\in S=\{(1\pm i\pm j\pm k)/2\}$, swaps the sheets, applies $J(q)=\bar q i$ on each, and scales every off-diagonal entry in the eight-dimensional computational basis by $r=1-\eta$. Draw a gate independently from the same distribution $\mu$ at each step. How many gates must its support contain for the averaged state at step $n$ to agree with uniform sampling from all 64 gates for every real density input?

| Dephasing strength | $n=1$ | $n=2$ | $n=3$ | $n\ge4$ |
|---|---:|---:|---:|---:|
| $0\le\eta<1$ | 16 | 4 | 4 | 2 |
| $\eta=1$ | 4 | 1 | 1 | 1 |

**A lower bound from the cross-sheet block.** The uniform gate average sends each four-dimensional block $X$ to $E(X)=\operatorname{tr}(X)I_4/4$. Write $\Phi(X)=\mathbb E_\mu[GXG^\top]$ for the average conjugation by $G=JT_{u,v}$. Any real $X$ can be tested by adding $\epsilon X$ and $\epsilon X^\top$ to the two cross-sheet blocks of $I_8/8$ for sufficiently small $\epsilon>0$. After an odd number of swaps the upper block comes from the initial lower block, and after an even number it comes from the initial upper block, and dephasing scales these blocks by $r^n$. Thus equality for all inputs at depth $n$ requires $\Phi^n=E$ whenever $r>0$. Apply the two maps to the second factor of the projector onto the unit vector $\sum_{a=0}^3 e_a\otimes e_a/2$. Each gate word yields a rank-one projector, while $E$ gives $I_{16}/16$. With $m$ gates there are at most $m^n$ words, so $m^n\ge16$ and every word has probability at most $1/16$.

**What four gates erase in two steps.** Write $L_q,R_q$ for left and right multiplication by $q$. Fix $u$ and sample uniformly from the four $v$ whose imaginary signs have positive product. They form an orthonormal basis with the same second moment as the uniform law on $1,i,j,k$. Averaging conjugations by right multiplications therefore projects orthogonally onto the left multiplications $\mathcal L=\{L_q\}$, since a map commuting with all right multiplications is determined by its value at $1$. Conjugation by the fixed left factor preserves $\mathcal L$, and $J$ carries it onto the right multiplications $\mathcal R=\{R_q\}$. A symmetric within-sheet block is now scalar since $R_q^\top=R_{\bar q}$. A cross-sheet block stays in $\mathcal R$ and acquires the factor $r$. At the second step the projection sends $R_q$ to $\Re(q)I_4$, since averaging the conjugates of $q$ by $1,i,j,k$ removes its imaginary part. The within-sheet outputs are now $E(X)$ and the cross-sheet outputs are $r^2E(X)$. Every subsequent step acts on these scalar blocks exactly as the uniform model does. Sampling both labels independently from the same orthonormal quartet gives the one-step construction with 16 gates.

**Why three gates still fall short at three steps.** Suppose three gates of positive probabilities yield $E$ after three draws. Repeating the most likely gate gives $p_{\max}^3\le1/16$, so each probability is below $1/2$. Consider the two triples of skew-symmetric operators $(L_i,L_j,L_k)$ and $(R_i,R_j,R_k)$. The map $J$ exchanges their spans. After factoring out its fixed invertible action, the two averages are the mean rotations induced by conjugation on imaginary quaternions by $u$ and by $v$, respectively. Each rotation is a signed three-cycle with sign product $+1$. For example, if $u=(1+xi+yj+zk)/2$, then $ui\bar u=((xy+z)j+(xz-y)k)/2$, and cyclic permutation gives the other columns. If all three cycles run in the same direction, each occupied entry is a signed sum of the three probabilities and cannot vanish since each probability is below $1/2$. If weights $a,b$ share one direction and $c$ takes the other, only the two three-cycles can contribute to the determinant, and both are even permutations with sign $+1$. The three axis signs of each rotation also have product $+1$, so the determinant is $c^3+(a+b)^3$ when the two same-direction sign patterns agree and $c^3+(a+b)(a-b)^2$ when they differ in two places, giving a lower bound of $c^3>0$ in both cases. Both mean rotations are therefore invertible. Their exchange leaves $\Phi^3$ invertible on the six-dimensional skew-symmetric space, which $E$ sends to zero.

**Two gates in four steps.** Take $u=(1-i-j-k)/2$ and draw $v_0=u$ or $v_1=(1-i+j+k)/2$ with equal probability. Track conjugation in the matrix basis $B_{ab}=L_{e_a}R_{e_b}$. Put $p=(1\,3\,2)$ and $p(0)=0$. Both gates $G$ send $(a,b)$ to $(p(b),p(a))$ up to sign, as follows by applying $T_{u,v}B_{ab}T_{u,v}^{-1}=L_{u e_a\bar u}R_{v e_b\bar v}$ and then $J$ to each axis. Since $v_0^{-1}v_1=k$, the two signs agree exactly for $b\in\{0,3\}$, and all other terms cancel in the average. Each $B_{ab}$ is diagonal for $a=b$ and has zero diagonal otherwise, so intermediate dephasing only rescales its coefficient. Survival for four steps requires $b,p(a),p^2(b),a\in\{0,3\}$, leaving only $B_{00}=I_4$. Within-sheet traces are preserved and cross-sheet traces acquire $r^4$, giving the uniform output.

**Complete dephasing.** In one step, requiring a given output coordinate on a sheet to have probability $1/4$ for every pure input on that sheet forces the average of the pulled-back coordinate projectors to be $I_4/4$. Its rank requires at least four gates, and the quartet above suffices. For two steps choose $u=(1+i+j+k)/2$ and $v=\bar u$. All sixteen entries of $G$ are $\pm1/2$. The first full pinch makes each sheet diagonal, and at the second each output coordinate receives one quarter of its sheet mass. The same gate maintains this distribution thereafter.

**The cost of reading purity one step early.** Let $P_\mu(\rho)$ and $P_{64}(\rho)$ denote the purities of the one-step averaged states for the chosen and uniform laws. Applying $E$ blockwise to the actual output gives the uniform output, since only the swap and the cross-sheet attenuation affect block traces. The purity excess is therefore the squared Frobenius norm of the part removed by this orthogonal projection. For the normalized integer preparation $(1,i)/\sqrt2$ the sheets are orthogonal and equally weighted, so the uniform output is $I_8/8$. Before dephasing, any mixture of at most four gate outputs has rank at most four and purity at least $1/4$. Dephasing retains at least a fraction $r$ of each coordinate of the deviation from $I_8/8$, giving a purity excess of at least $r^2(1/4-1/8)=r^2/8$.

For the uniform quartet above and any normalized pure input $(x,y)$, projecting the cross-sheet block $xy^\top$ onto $\mathcal L$ gives $L_{x\bar y}/4$ by taking trace inner products with the four $L_{e_a}$. Only its traceless part and the transpose contribute to the excess, giving
$$
\frac{r^2}{2}\bigl(\|x\|^2\|y\|^2-\langle x,y\rangle^2\bigr)\le\frac{r^2}{8}.
$$
The squared norm of a linear residual is convex in the input, so the bound extends to mixed states. Maximizing the one-step excess over inputs and then minimizing over laws on at most four gates gives exactly $r^2/8$. The same integer preparation attains it for the quartet.
:::

## E.8.3.4 Finite-Step Path Products: Stationary Phase Is Exact for Quadratic Actions {#sec-appe-finite-step-path-product}

Item 3 of E.6 records $\delta S=0$ as a conditional result reached only through a continuum functional measure and the limit $\hbar\to0$. This subsection asks how much survives at a finite number of steps. Take $\hbar=m=1$, $H=\frac12p^2+\frac12\omega^2x^2$, $V=\frac12\omega^2x^2$, $\varepsilon=t/N$, and the single step

$$
U_\varepsilon=e^{-i\varepsilon V/2}\,e^{-i\varepsilon p^2/2}\,e^{-i\varepsilon V/2},
$$

whose kernel is the trapezoid short-time kernel $(2\pi i\varepsilon)^{-1/2}\exp i\left[\frac{(x-y)^2}{2\varepsilon}-\frac{\varepsilon\omega^2}{4}(x^2+y^2)\right]$; $U_\varepsilon^N$ is the $N$-step path product.

::: {.remark #rem-appe-oscillator-time-slicing title="The N-Step Sliced Product of the Oscillator Is an Oscillator with a Modified Frequency (Manual Derivation and Literature)"}
**Manual derivation.** Let $0<\varepsilon\omega<2$ and put

$$
\cos\theta=1-\frac{\varepsilon^2\omega^2}{2},\quad 0<\theta<\pi,\qquad \tilde\Omega=\omega\sqrt{1-\frac{\varepsilon^2\omega^2}{4}},\qquad \tilde H=\frac12p^2+\frac12\tilde\Omega^2x^2,
$$

so that $\sin\theta=\varepsilon\tilde\Omega$. Let $\tilde\varphi_n$ be the Hermite functions of frequency $\tilde\Omega$, $\tilde a=(\sqrt{\tilde\Omega}\,x+ip/\sqrt{\tilde\Omega})/\sqrt2$ and $\tilde n=\tilde a^\dagger\tilde a$.

1. $U_\varepsilon\tilde\varphi_n=e^{-i\theta(n+\frac12)}\tilde\varphi_n$ for all $n$. Hence, exactly on $L^2(\mathbb{R})$, $U_\varepsilon=\exp\left(-i\theta(\tilde n+\tfrac12)\right)=\exp\left(-i\frac{\theta}{\tilde\Omega}\tilde H\right)$.
2. For $\sin N\theta\neq0$ the kernel of $U_\varepsilon^N$ is the Mehler kernel of frequency $\tilde\Omega$ and angle $\Theta=N\theta$:

$$
K_N(x,y)=\left(\frac{\tilde\Omega}{2\pi\lvert\sin\Theta\rvert}\right)^{1/2}e^{-i\pi/4-i\pi\nu/2}\exp\left(\frac{i\tilde\Omega}{2\sin\Theta}\left[(x^2+y^2)\cos\Theta-2xy\right]\right),\qquad \nu=\left\lfloor\frac{\Theta}{\pi}\right\rfloor .
$$

3. The discrete action

$$
S_N=\sum_{k=0}^{N-1}\frac{(x_{k+1}-x_k)^2}{2\varepsilon}-\frac{\varepsilon\omega^2}{2}\sum_{k=1}^{N-1}x_k^2-\frac{\varepsilon\omega^2}{4}\left(x_0^2+x_N^2\right)
$$

with $x_0=y$, $x_N=x$ has a unique stationary point $\bar x$:

$$
\delta S_N=0\iff \bar x_k-\frac{\bar x_{k+1}+\bar x_{k-1}}{2}=(1-\cos\theta)\,\bar x_k,\qquad \bar x_k=\frac{y\sin((N-k)\theta)+x\sin(k\theta)}{\sin N\theta}.
$$

The Hessian $Q$ of $S_N$ in $x_1,\dots,x_{N-1}$ has $\det Q=\varepsilon^{-(N-1)}\dfrac{\sin N\theta}{\sin\theta}$ and $\nu$ negative eigenvalues, and

$$
K_N(x,y)=(2\pi\varepsilon)^{-N/2}e^{-i\pi N/4}\,(2\pi)^{(N-1)/2}\lvert\det Q\rvert^{-1/2}e^{i\pi\operatorname{sgn}Q/4}\,e^{iS_N(\bar x)} .
$$

The right-hand side is exactly the leading stationary-phase term at $\bar x$, including the prefactor $\lvert\det Q\rvert^{-1/2}$ and the Maslov phase $e^{-i\pi\nu/2}$. So **at every finite number of steps the path product equals the contribution of the stationary path exactly**, with zero remainder and without any limit $\hbar\to0$. The discrete Euler–Lagrange equation says that the sagitta of each step (its midpoint deviation) is $1-\cos\theta=\frac{\varepsilon^2\omega^2}2$ times the position.
4. Errors against continuous time:

$$
\frac{(\omega t)^3}{24N^2}\le\Theta-\omega t\le\frac{(\omega t)^3}{24N^2\left(1-(\omega t/2N)^2\right)},\qquad \frac{(\omega t)^2}{8N^2}\le1-\frac{\tilde\Omega}{\omega}\le\frac{(\omega t)^2}{4N^2},
$$

and for a Schwartz function $\varphi$, with $\varphi_s=e^{-isH}\varphi$,

$$
\lVert U_\varepsilon^N\varphi-e^{-itH}\varphi\rVert\le(\Theta-\omega t)\,\lVert(\tilde n+\tfrac12)\varphi\rVert+t\left[\left(\frac{\omega}{\tilde\Omega}-1\right)\sup_{0\le s\le t}\tfrac12\lVert p^2\varphi_s\rVert+\omega(\omega-\tilde\Omega)\sup_{0\le s\le t}\tfrac12\lVert x^2\varphi_s\rVert\right],
$$

and the right-hand side is $O(N^{-2})$.

Derivation: item 1. The Heisenberg actions of the three factors are $p\mapsto p-\frac{\varepsilon\omega^2}2x$, $x\mapsto x+\varepsilon p$ and $p\mapsto p-\frac{\varepsilon\omega^2}2x$; together $U_\varepsilon^*(x,p)^{\mathsf T}U_\varepsilon=M_\varepsilon(x,p)^{\mathsf T}$ with

$$
M_\varepsilon=\begin{pmatrix}\cos\theta&\varepsilon\\-\varepsilon\tilde\Omega^2&\cos\theta\end{pmatrix}=\begin{pmatrix}\cos\theta&\sin\theta/\tilde\Omega\\-\tilde\Omega\sin\theta&\cos\theta\end{pmatrix},
$$

which is the flow of $\tilde H$ for time $\theta/\tilde\Omega$. Hence $U_\varepsilon^*\tilde aU_\varepsilon=e^{-i\theta}\tilde a$, $U_\varepsilon$ maps $\ker\tilde a=\mathbb{C}\tilde\varphi_0$ into itself, and $U_\varepsilon\tilde\varphi_n$ carries one more factor $e^{-in\theta}$ than $U_\varepsilon\tilde\varphi_0$. The phase on the ground state: label $e^{-zx^2/2}$ ($\operatorname{Re}z>0$) by $z$. A kick maps $z$ to $z+\frac{i\varepsilon\omega^2}2$; a free step maps $e^{-zx^2/2}$ to $(1+i\varepsilon z)^{-1/2}e^{-\frac{z}{1+i\varepsilon z}x^2/2}$ (principal branch; Fourier transform of a Gaussian). Starting from $z_0=\tilde\Omega$: $z_1=\tilde\Omega+\frac{i\varepsilon\omega^2}2$ and $1+i\varepsilon z_1=\cos\theta+i\sin\theta=e^{i\theta}$. Expanding with $\tilde\Omega^2=\omega^2-\frac{\varepsilon^2\omega^4}4$ gives $z_1=(\tilde\Omega-\frac{i\varepsilon\omega^2}2)e^{i\theta}$, so the free step leads to $\tilde\Omega-\frac{i\varepsilon\omega^2}2$, the second kick returns to $\tilde\Omega$, and the total phase is $e^{-i\theta/2}$. Completeness of the Hermite functions gives the operator identity. Item 2 is Mehler's formula (`Literature`) for $\exp(-i\Theta(\tilde n+\frac12))$. Item 3: the stationarity equation is $\partial S_N/\partial x_k=0$. $Q=\frac1\varepsilon(2\cos\theta\,\mathbf{1}-J)$ with $J$ the adjacency matrix of the path graph, whose eigenvalues are $2\cos\frac{j\pi}N$ ($1\le j\le N-1$); this gives the determinant and the number $\#\{j:j\pi/N<\theta\}=\nu$ of negative eigenvalues. Integrate over $x_1,\dots,x_{N-1}$ with the Gauss–Fresnel integral (understood with Gaussian regularization; `Literature`: for a nondegenerate real quadratic form it equals the value at the stationary point times $(2\pi)^{n/2}\lvert\det Q\rvert^{-1/2}e^{i\pi\operatorname{sgn}Q/4}$), and use $(2\pi i\varepsilon)^{-1/2}=(2\pi\varepsilon)^{-1/2}e^{-i\pi/4}$. The modulus of the prefactor is $(2\pi)^{-1/2}\lvert\sin\theta/(\varepsilon\sin\Theta)\rvert^{1/2}=(\tilde\Omega/(2\pi\lvert\sin\Theta\rvert))^{1/2}$ and its phase is $e^{-i\pi N/4}e^{i\pi(N-1-2\nu)/4}=e^{-i\pi/4-i\pi\nu/2}$; the exponent agrees with item 2 because both are kernels of the same operator. Item 4: $f(u)=\arcsin u-u$ satisfies $\frac{u^2}2\le f'(u)\le\frac{u^2}{2(1-u^2)}$, and $\Theta-\omega t=2Nf(\frac{\omega t}{2N})$; also $1-\sqrt{1-y}\in[\frac y2,y]$. For the state bound insert $e^{-i\omega t(\tilde n+\frac12)}=e^{-i(\omega t/\tilde\Omega)\tilde H}$; the first difference is bounded by the spectral theorem and $\lvert e^{-ia}-e^{-ib}\rvert\le\lvert a-b\rvert$, the second by Duhamel's formula and $\frac{\omega}{\tilde\Omega}\tilde H-H=\left(\frac{\omega}{\tilde\Omega}-1\right)\frac{p^2}2-\omega(\omega-\tilde\Omega)\frac{x^2}2$.

**Numerical check (`NUM`).** With $U_\varepsilon$ implemented by fast Fourier transform on a $4096$-point grid: for $\varepsilon\omega=0.3,1,1.9$, $\lVert U_\varepsilon\tilde\varphi_n-e^{-i\theta(n+\frac12)}\tilde\varphi_n\rVert\le4\times10^{-15}$ ($n<6$), while the ground state of frequency $\omega$ is not an eigenvector (residuals $2.4\times10^{-3}$, $8.8\times10^{-2}$, $0.49$ after removing the best multiple); $U_\varepsilon^N$ applied to a Gaussian wave packet differs from the integral against the kernel of item 2 by at most $6\times10^{-15}$, for cases with $\nu$ from $0$ to $19$; the assembly of item 3 agrees with item 2 at random points to $2\times10^{-13}$, and every count of negative eigenvalues matches. For a coherent state centred at $x=1$ and $t=3$, $N^2\lVert U_\varepsilon^N\varphi-e^{-itH}\varphi\rVert$ stays at $1.51$ from $N=8$ to $128$ and is always below the bound of item 4 (for example $9.2\times10^{-5}\le5.3\times10^{-4}$ at $N=128$).

**Literature result.** The modified Hamiltonian of the Störmer–Verlet integrator for linear oscillators and the stability condition $\varepsilon\omega<2$: E. Hairer, C. Lubich and G. Wanner, *Geometric Numerical Integration*, 2nd ed. (Springer, 2006). The time-sliced oscillator and the angle $\theta$ with $2\sin\frac\theta2=\varepsilon\omega$: H. Kleinert, *Path Integrals in Quantum Mechanics, Statistics, Polymer Physics, and Financial Markets*, 5th ed. (World Scientific, 2009); the slicing convention there has not been checked term by term against the trapezoid convention used here. Background on the metaplectic representation: G. B. Folland, *Harmonic Analysis in Phase Space* (Princeton, 1989).
:::

The $1-\cos\theta$ of item 3 is exactly the sagitta of E.8.1.1, and it also decides how large a time step may be.

::: {.example #ex-appe-time-step-trichotomy title="The Sagitta of a Time Step: Elliptic, Parabolic and Hyperbolic Slicings (Manual Derivation and Numerical Check)"}
**Manual derivation.** The single-step matrix $M_\varepsilon=\begin{pmatrix}1-\frac{\varepsilon^2\omega^2}2&\varepsilon\\-\varepsilon\omega^2\left(1-\frac{\varepsilon^2\omega^2}4\right)&1-\frac{\varepsilon^2\omega^2}2\end{pmatrix}$ (with $\det M_\varepsilon=1$ for every $\varepsilon\omega>0$) has similarity reading $\frac12\operatorname{tr}M_\varepsilon=1-v$ with sagitta $v=\frac{\varepsilon^2\omega^2}2$. By the table of E.8.1.1: for $0<\varepsilon\omega<2$, $0<v<2$, elliptic, and $M_\varepsilon^n$ is bounded; for $\varepsilon\omega=2$, $v=2$, $M_\varepsilon=\begin{pmatrix}-1&\varepsilon\\0&-1\end{pmatrix}$, parabolic, and $M_\varepsilon^n=(-1)^n\begin{pmatrix}1&-n\varepsilon\\0&1\end{pmatrix}$ grows linearly; for $\varepsilon\omega>2$, $v>2$, hyperbolic, with exponential growth. $U_\varepsilon$ is always unitary; what grows is the spread in position and momentum, so the time step has to satisfy $\varepsilon\omega<2$ for the sliced product to keep it bounded.

**Numerical check (`NUM`).** With $\omega=1$: for $\varepsilon=1.9$, $\lVert M_\varepsilon^n\rVert$ at $n=10,100,1000$ is $1.10$, $2.26$, $1.95$; for $\varepsilon=2$ it is $20.05$, $200$, $2000$; for $\varepsilon=2.1$ it is $9.4\times10^2$, $3.9\times10^{27}$, $6.0\times10^{273}$.
:::

Beyond quadratic actions there is no such exact equality at a finite number of steps. What remains are one-dimensional cancellation bounds: a stretch without a stationary point contributes a bounded amount, however long it is.

::: {.remark #rem-appe-oscillatory-cancellation-bounds title="Stretches without a Stationary Point Cancel: Explicit Bounds for One-Dimensional Oscillatory Integrals and Sums (Manual Derivation and Literature)"}
**Manual derivation.** Let $\lambda>0$.

1. If $\varphi\in C^2[a,b]$, $\varphi'$ is monotone and $\lvert\varphi'\rvert\ge\mu>0$, then $\left\lvert\int_a^be^{i\lambda\varphi(s)}ds\right\rvert\le\dfrac{3}{\lambda\mu}$.
2. If $\varphi\in C^2[a,b]$ and $\lvert\varphi''\rvert\ge\mu>0$, then $\left\lvert\int_a^be^{i\lambda\varphi(s)}ds\right\rvert\le\dfrac{4\sqrt3}{\sqrt{\lambda\mu}}$.
3. If $A<B$ are integers, $f\in C^1[A,B]$, $f'$ is monotone, and $m+\delta\le f'\le m+1-\delta$ for an integer $m$ and some $0<\delta\le\frac12$, then $\left\lvert\sum_{n=A}^{B-1}e^{2\pi if(n)}\right\rvert\le\cot\dfrac{\pi\delta}{2}$, independently of the number of terms.

Derivation: item 1, integrate by parts: $\int e^{i\lambda\varphi}=\left[\frac{e^{i\lambda\varphi}}{i\lambda\varphi'}\right]_a^b-\int e^{i\lambda\varphi}\left(\frac{1}{i\lambda\varphi'}\right)'$; the boundary term is at most $\frac2{\lambda\mu}$, and by monotonicity the integral term is at most $\frac1\lambda\left\lvert\frac1{\varphi'(b)}-\frac1{\varphi'(a)}\right\rvert\le\frac1{\lambda\mu}$. Item 2: $\varphi'$ is strictly monotone, $\{\lvert\varphi'\rvert<\eta\}$ is an interval of length at most $\frac{2\eta}{\mu}$, and on the remaining at most two intervals $\lvert\varphi'\rvert\ge\eta$, each contributing at most $\frac3{\lambda\eta}$ by item 1; the total $\frac6{\lambda\eta}+\frac{2\eta}\mu$ is smallest at $\eta=\sqrt{3\mu/\lambda}$. Item 3: $g_n=f(n+1)-f(n)\in[m+\delta,m+1-\delta]$ is monotone in $n$. With $c_n=\left(e^{2\pi ig_n}-1\right)^{-1}=-\frac12-\frac i2\cot\pi g_n$ one has $e^{2\pi if(n)}=c_n\left(e^{2\pi if(n+1)}-e^{2\pi if(n)}\right)$. Abel summation gives the bound $\lvert c_A\rvert+\lvert c_{B-1}\rvert+\sum_{n=A+1}^{B-1}\lvert c_n-c_{n-1}\rvert$; here $\lvert c_n\rvert\le\frac1{2\sin\pi\delta}$, and by monotonicity the last sum telescopes to $\frac12\lvert\cot\pi g_{B-1}-\cot\pi g_A\rvert\le\cot\pi\delta$; in total $\frac{1+\cos\pi\delta}{\sin\pi\delta}=\cot\frac{\pi\delta}2$.

All three are one-dimensional; the $N$-step product is an $(N-1)$-dimensional integral, and how the constants behave with the dimension needs a separate estimate.

**Numerical check (`NUM`).** For random phases and random quadratic oscillatory sums, the largest ratio of the integral to the bound is $0.57$ for item 1 and $0.45$ for item 2, and the largest ratio of the sum to the bound of item 3 is $0.97$.

**Literature result.** Items 1 and 2 are van der Corput's lemma; for the constants see E. M. Stein, *Harmonic Analysis* (Princeton, 1993), Chapter VIII (where the constant of order $k$ is $5\cdot2^{k-1}-2$; here item 2 has $4\sqrt3<8$). Item 3 is the Kusmin–Landau inequality: L. J. Mordell, *Acta Arith.* **4**, 3–9 (1958); S. W. Graham and G. Kolesnik, *Van der Corput's Method of Exponential Sums* (Cambridge, 1991).
:::

What remains is the continuum-time limit.

::: {.remark #rem-appe-path-integral-remaining-inputs title="What the Continuum-Time Limit Still Needs (Literature Result, Not Formalized in This Book; OPEN)"}
**Literature result, not formalized in this book.**

1. At fixed $\hbar$, no path measure is needed at the level of operators: if $H_0=\frac12p^2$ and $V$ are such that $H_0+V$ is essentially self-adjoint on $D(H_0)\cap D(V)$, then $\left(e^{-itV/N}e^{-itH_0/N}\right)^N\to e^{-itH}$ strongly. H. F. Trotter, *Proc. Amer. Math. Soc.* **10**, 545–551 (1959); E. Nelson, *J. Math. Phys.* **5**, 332–343 (1964). The frozen [`trotter_product`](lean:D5/S3/Quantum/Analysis/TrotterProduct.trotter_product) is the version for bounded elements of a Banach algebra and does not cover $p^2$.
2. On path space there is no countably additive complex measure of bounded total variation that represents $e^{iS}\mathcal{D}x$: R. H. Cameron, *J. Math. and Phys.* **39**, 126–140 (1960). So the "continuum functional measure" of E.6 and E.7 should be read as "the limit of time-sliced oscillatory integrals", not as such a measure.
3. For non-quadratic potentials: convergence of the time-sliced integrals and construction of the fundamental solution, D. Fujiwara, *J. Analyse Math.* **35**, 41–96 (1979) and *Duke Math. J.* **47**, 559–600 (1980); stationary phase with a remainder estimate on spaces of large dimension, D. Fujiwara, *Nagoya Math. J.* **124**, 61–97 (1991); monograph *Rigorous Time Slicing Approach to Feynman Path Integrals* (Springer, 2017). The conditions these results impose on the potential have not been checked item by item in this book.

So the selection of paths by $\delta S=0$ is exact at a finite number of steps only for quadratic actions ([@rem-appe-oscillator-time-slicing]); for general actions there are only asymptotic statements in $\hbar$, with the explicit one-dimensional bounds of [@rem-appe-oscillatory-cancellation-bounds] and, in many dimensions, the literature of item 3.

**OPEN.** Interacting field theory in $3+1$ dimensions has no counterpart of any of these theorems; this item stays open, as `H9` in E.7.
:::

## E.8.3.5 Complex Structure, Exchange Sign and Valuation: The Exact Shape of Three Inputs {#sec-appe-complex-exchange-valuation}

After E.8.2.3 the ledger still lists three items as plain inputs: the central complex structure and the exchange sector of `H7`, and the choice of valuation in `H4`. This subsection writes the first as a condition on generators and readings, places the second in configuration space, and writes the third as a boundedness criterion. All three remain inputs under Clauses I–IV and the positivity condition alone.

The algebras below are finite direct sums $\mathcal{A}=M_{n_1}(F_1)\oplus\cdots\oplus M_{n_m}(F_m)$ with $F_k\in\{\mathbb{R},\mathbb{C},\mathbb{H}\}$, $n_k\ge1$, and blockwise conjugate transpose as involution. Write $\operatorname{Sa}(\mathcal{A})=\{a:a^*=a\}$ (similarity parts), $\operatorname{Skew}(\mathcal{A})=\{a:a^*=-a\}$ (difference parts) and $U(\mathcal{A})=\{u:u^*u=uu^*=\mathbf{1}\}$ (fair elements). The splitting $a=\frac12(a+a^*)+\frac12(a-a^*)$ is the $S$ and $A$ of E.8.1.1.

::: {.remark #rem-appe-agreement-difference-count title="Dimensions of Similarity and Difference Parts: In a Single Matrix Algebra They Are Equal Only in the Complex Case (Manual Derivation)"}
**Manual derivation.** Let $d=\dim_{\mathbb{R}}F\in\{1,2,4\}$. In $M_n(F)$ the diagonal entries of a self-adjoint matrix are real, those of a skew-adjoint matrix are purely imaginary ($d-1$ parameters each), and each pair $i<j$ carries one free entry of $F$ in both cases. Hence

$$
\dim\operatorname{Sa}=K_d(n)=n+d\cdot\frac{n(n-1)}{2},\qquad \dim\operatorname{Skew}=dn^2-K_d(n),\qquad \dim\operatorname{Sa}-\dim\operatorname{Skew}=(2-d)\,n,
$$

where $K_d$ is the counting function of [@rem-appe-tomography-count]. The difference is $n$, $0$ and $-2n$ for real, complex and quaternionic scalars, and it carries the same factor $2-d$ as the composite defect $\frac{d(2-d)}4a(a-1)b(b-1)$ there. For direct sums, equal dimensions no longer settle the matter: in $M_2(\mathbb{R})\oplus\mathbb{H}$ one has $\dim\operatorname{Sa}=3+1=4=1+3=\dim\operatorname{Skew}$, and neither summand is complex.
:::

In E.8.2.2 a family of fair elements is generated by a difference part (the chord rate $-iH$), and what is read is a similarity part ($H$); in complex quantum theory the two correspond one to one by multiplication with $i$, and the correspondence does not depend on the frame. [@rem-appe-generator-reading-dictionary] gives the condition for direct sums.

::: {.remark #rem-appe-three-cell-scalar-contrasts title="Complex Scalars and Real Contrasts in Three-Cell Models (Manual Derivation)"}
**Scalar selection for common gates acting factor by factor.** Take a finite-dimensional single matrix block and allow real, complex or quaternionic scalars. Assume that the common gates are the mother model's left $SU(2)$ translations and act separately on at least two nontrivial tensor factors of the complex carrier. For a real or quaternionic candidate, impose exteriorlessness by requiring the full commutant to equal the real span $\mathbb R\oplus\mathbb H$ of the mother-model points $(1,q)$. The action on the factors and this closure of the commutant are modeling assumptions.

The complexification of a real carrier has a conjugation $J$ with $J^2=I$. A quaternionic carrier restricted to a complex scalar field has an antilinear map $J$ with $J^2=-I$. In both cases $J$ commutes with the common gates. The commutant over the original scalars is the real form fixed by $A\mapsto JAJ^{-1}$ in the complex commutant. Complexifying it therefore gives $\mathbb C\oplus M_2(\mathbb C)$. The [composite classification in §30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) then forces the complex representation $[3/2]\oplus 2[1/2]$.

On the irreducible spin-$s$ representation, the $2s$th symmetric power of the defining representation's antilinear map $j$ has square $(-1)^{2s}I$. By Schur's lemma, $J$ also induces an antilinear map on the multiplicity space whose square has sign equal to the sign of $J^2$ times $(-1)^{2s}$. A real carrier would require an antilinear map with square $-I$ on the one-dimensional complex multiplicity space of spin $3/2$. Every antilinear map on a complex line has the form $z\mapsto a\bar z$ and squares to $|a|^2 I$, which excludes the real form. On a quaternionic carrier, both multiplicity spaces have a conjugation with square $+I$. The resulting commutant is $\mathbb R\oplus M_2(\mathbb R)$. It contains noncentral idempotents, whereas $\mathbb R\oplus\mathbb H$ has only central idempotents. The three-cell representation already given realizes the complex case.

Even without the composite assumption, a real carrier with this commutant faces a further constraint on the whole-space trace. The scalar sector comes from an integer spin and has odd real dimension. The quaternionic sector comes from a half-integer spin and has twice the complex irreducible dimension, a multiple of four. The normalized whole-space trace weights the sectors by their dimensions, which precludes equal weights.

The three arguments for a complex structure use different inputs. [@rem-appe-tomography-count] uses the local tomography count for composite systems. [@rem-ch39-axiom-omega-readings-classification] uses binarity to select a clock for the single-cell reading on the three-sphere, and [@rem-ch39-axiom-omega-one-clock-for-composites] uses the listed composite assumptions to obtain a common clock. The argument here uses a finite-dimensional single matrix block, closure of the mother-model commutant and common gates acting separately on the factors.

**If every class has exactly one orthogonal class, the hidden group consists of all unit scalars (manual derivation).** Let $V \neq 0$ be a finite-dimensional real inner product space, $K$ an arbitrary subgroup of $\mathrm{O}(V)$ and $s_K(x, y) = \sup_{k \in K}\langle kx, y\rangle$. Two $K$-orbits with $s_K = 0$ are called orthogonal. Assume that the orbit of every unit vector has exactly one orthogonal orbit.

If $K$ fixes a unit vector $f$, take $y$ orthogonal to it. Then $\langle f, y\rangle = 0$, and the two different classes of $f$ and $-f$ are both orthogonal to the class of $y$, a contradiction. So $K$ has no nonzero fixed vector. Haar averaging over the closure of $K$ therefore gives $\int kx\,dk = 0$. If $s_K(x, y) = 0$, the continuous function $\langle kx, y\rangle \le 0$ has average zero and vanishes identically. Write $W_x = \operatorname{span} Kx$. The unit vectors orthogonal to $x$ in this sense form the unit sphere of $W_x^\perp$, which by assumption is nonempty and a single $K$-orbit. For $z$ in it, $W_z = W_x^\perp$, and the same statement for $z$ shows that $K$ is also transitive on the unit sphere of $W_x$.

Fix one $x$ and put $V_1 = W_x$, $V_2 = W_x^\perp$. For nonzero $v_1 \in V_1$, $v_2 \in V_2$ let $W = W_{v_1 + v_2}$. The group $K$ is transitive on the unit sphere of $W$, and the orthogonal projection onto $V_i$ commutes with $K$. On $W$ this projection is therefore a nonzero constant times an isometry, and its image is a nonzero invariant subspace of $V_i$, that is, $V_i$. The two projections combine to a similarity $V_1 \to V_2$ that commutes with $K$ and takes $v_1$ to $v_2$. Identify $V_2$ with $V_1$ through one such isometry, so that $V = V_1 \oplus V_1$ with $K$ acting diagonally, and let $D$ be the algebra of linear operators on $V_1$ commuting with $K$. For all nonzero $v, w \in V_1$ there is then $d \in D$ with $dv = w$.

For a self-adjoint $S \in D$ the value $\langle Sv, v\rangle$ is constant on the unit sphere, so $S$ is a scalar. Hence $d + d^*$ and $d^*d$ are real scalars for every $d \in D$, every nonzero $d$ is a multiple of an isometry, and $D$ is a division algebra. Skew-adjoint unit elements square to $-1$, and orthogonal skew-adjoint elements anticommute. If there are two orthogonal skew-adjoint unit elements $i, j$, then $1, i, j, ij$ span $\mathbb{H}$, and a unit element $l$ orthogonal to $i, j, ij$ would both commute and anticommute with $ij$, which is impossible. So $D$ is $\mathbb{R}$, $\mathbb{C}$ or $\mathbb{H}$; this is the argument of Frobenius' theorem. For a unit vector $e \in V_1$ the map $d \mapsto de$ is an isometric isomorphism from $D$ to $V_1$. Writing $ke = \rho(k)e$ gives $k(de) = d\rho(k)e$, so $K$ acts by right multiplication by unit scalars, and by transitivity all unit scalars occur.

Conversely, let $K$ be right multiplication by all unit scalars on $D^2$ and $h = \bar{x}_1 y_1 + \bar{x}_2 y_2$. Then $\langle xq, y\rangle = \operatorname{Re}(\bar{q}h)$ and $s_K(x, y) = \lvert h\rvert$. The solutions $y$ of $h = 0$ form one right $D$-line, whose unit vectors are a single orbit. The map $H(x) = (2x_1\bar{x}_2, \lvert x_1\rvert^2 - \lvert x_2\rvert^2)$ takes the unit sphere onto the unit sphere of $D \oplus \mathbb{R}$, its fibres are the $K$-orbits, and $\langle H(x), H(y)\rangle = 2\lvert h\rvert^2 - 1$. With $\arccos s_K$ as distance the class space is therefore a sphere of radius $\frac{1}{2}$, and orthogonal classes are antipodal points.

For $V = \mathbb{R}^4$ this gives $D = \mathbb{C}$ and $K = \{\cos\chi + J\sin\chi\}$ with $J^2 = -1$, $J^{\mathsf T} = -J$. Write $L_a$, $R_b$ for left and right multiplication. A skew-symmetric matrix is uniquely $J = L_a + R_b$ with imaginary quaternions $a, b$, and $J^2 = -\lvert a\rvert^2 - \lvert b\rvert^2 + 2L_aR_b$. Since $L_aR_b$ has trace zero, $a = 0$ or $b = 0$, so $K$ is a circle subgroup of the right or of the left transports. The left transports do not normalise a circle of left transports, while they commute with every right transport, so condition [L] of [@rem-ch39-axiom-omega-readings-classification] ($K$ is normal under left transports) leaves only the circles of right transports.

**Balanced commutants for finite gates.** On $A\otimes B=\mathbb C^2\otimes\mathbb C^4$, let unitary gate pairs act factor by factor, with the same order of composition on both factors. Suppose the joint projective image $K\leq\mathrm{PU}(2)\times\mathrm{PU}(4)$ is finite and write $p:K\to G$ for the qubit projection. Compute tensor representations on the finite inverse image $\widehat K$ of $K$ in $\mathrm{SU}(2)\times\mathrm{SU}(4)$. Scalar phases leave conjugation unchanged. Call the full complex commutant balanced when it is $\mathbb C\oplus M_2(\mathbb C)$ and both minimal central projections have support rank 4. The normalized trace is then $\tau(z,M)=z/2+\operatorname{Tr}(M)/4$.

When $B$ has an invariant line, divide its action by that line's character so that it descends to $K$. For a doublet $L$, let $T_L=\operatorname{End}_0(L)$ with the trace-free conjugation action. Since $\mathrm{PU}(2)\cong\mathrm{SO}(3)$, the finite rotation groups exhaust the possible $G$. The rotational dihedral group $D_n$ has order $2n$. Its axial sign is $+1$ on the subgroup of rotations about the main axis and $-1$ on the other coset. Balance holds exactly in the following cases.

| Qubit projection $G$ | Four-cell $B$ after line normalization |
| --- | --- |
| Cyclic, including the trivial group | None |
| $D_n$, $n\ge2$ | $U\oplus1\oplus\chi$, with $U$ an irreducible doublet and $\operatorname{Hom}_K(T_A,T_U)=0$. For $n=2$, $\chi$ can be the pullback along $p$ of any character of $D_2$. For $n\ge3$, it can be the pullback of the trivial character or the axial sign. |
| $A_4,S_4,A_5$ | $U\oplus1\oplus1$, with $U$ an irreducible doublet and $\operatorname{Hom}_K(T_A,T_U)=0$. |
| Additional case for $S_4,A_5$ | $T_A\oplus1$, with $T_A$ pulled back along $p$. |

Balance requires exactly one four-dimensional irrep occurring once and one two-dimensional irrep occurring twice in the tensor representation. If $B$ is irreducible, any two-dimensional irrep $W$ has multiplicity $\dim\operatorname{Hom}_{\widehat K}(A^*\otimes W,B)$ at most 1 since both modules are four-dimensional. For cyclic $G$, $A$ splits into lines, so reducible $B$ supplies no four-dimensional irrep. For noncyclic $G$, $A$ is irreducible and four cell lines give only doublets. In the $2+1+1$ case the two lines yield equivalent doublets exactly when $\chi$ occurs in $1\oplus T_A$. The trace-free representations are self-dual and have no trivial summands, so $\dim\operatorname{End}_{\widehat K}(A\otimes U)=1+\dim\operatorname{Hom}_{K}(T_A,T_U)$. For $D_n$ with $n\ge3$, $T_A$ consists of the axial sign and an irreducible equatorial plane. For $D_2$, it consists of three nontrivial character lines. For the platonic rotation groups, $T_A$ is irreducible. [Irreducible dihedral classification and a two-gate witness](https://github.com/the-omega-institute/trureturing-experiments/blob/a1697eb79ce5ba2f092f929ace776c3ef4e238f3/experiments/ch39-omega-research/replay/ch39-dihedral-irreducible-four.md) · [Reducible platonic four-cells, proof and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a1697eb79ce5ba2f092f929ace776c3ef4e238f3/experiments/ch39-omega-research/replay/ch39-platonic-reducible-four.md)

In the $3+1$ case, the triplet must be equivalent to $T_A$ to supply a second copy of $A$. This requires a platonic projection. Then $A\otimes T_A=A\oplus\operatorname{Sym}^3 A$. The squared character norms of the symmetric cube on the binary lifts of $A_4,S_4,A_5$ are $2,1,1$, respectively. In the $2+2$ case some $U$ must give two copies of a single doublet in $A\otimes U$, requiring $\dim\operatorname{Hom}_K(T_A,T_U)=3$. The platonic $T_A$ is irreducible, so the dimension is at most 1. For $D_n$ with $n\ge3$, dimension 3 would require three copies of the axial sign in $T_U$. Their determinant is the axial sign, whereas the trace-free conjugation action has determinant 1. For $D_2$, dimension 3 forces $T_U\simeq T_A$. Match the three real character axes by an orientation-preserving orthogonal map and lift it to unitary conjugation. The two doublet actions then differ by a character, and $A\otimes U$ splits into four distinct lines. [Character computation for the platonic cases](https://github.com/the-omega-institute/trureturing-experiments/blob/a1697eb79ce5ba2f092f929ace776c3ef4e238f3/experiments/ch39-omega-research/replay/ch39-platonic-reducible-four.md) · [Octahedral and icosahedral three-plus-one witnesses](https://github.com/the-omega-institute/trureturing-experiments/blob/a1697eb79ce5ba2f092f929ace776c3ef4e238f3/experiments/ch39-omega-research/replay/ch39-polyhedral-three-plus-one.md)

For every noncyclic $G$, let its binary lift act on $A$ and an independent quaternion group $Q_8$ act on $U$. Take $B=U\oplus1\oplus1$. The trace-free representations come from different group factors, so their constituents are disjoint and give balance. Define $j(z_1,z_2)=(-\bar z_2,\bar z_1)$ so $j^2=-I$, and combine the two trivial lines into $\mathbb C^2$. Then $J=j\otimes(j\oplus j)$ commutes with these lifts and satisfies $J^2=I$. On the four-dimensional irrep, $J$ gives a real structure. On the multiplicity space of the repeated doublet, $j$ gives a quaternionic structure. The fixed carrier $(A\otimes B)^J$ on the whole tensor product is a real eight-space. Its full real commutant is $\mathbb R\oplus\mathbb H$, with real support ranks $4,4$ and trace weights $1/2,1/2$. Its complexification is the full complex commutant in the table. The real tensor-product tomography count requires specified real local factors. H7 still specifies the local observable tests and the exchange sector. The scalar-selection argument above uses connected common left $\mathrm{SU}(2)$ translations. [@rem-appe-tomography-count]

[Finite classification proof and exact replay](https://github.com/the-omega-institute/trureturing-experiments/blob/ca06af89b36be4170432e17b7abc4b2e7988b802/experiments/ch39-omega-research/replay/ch39-finite-balanced-2x4.md)

**Finite real orthogonal gates.** On the real carrier $\mathbb R^2\otimes\mathbb R^4$, let $S=\begin{pmatrix}0&-1\\1&0\end{pmatrix}$ and $Z=\operatorname{diag}(1,-1)$. The four gate pairs $(S,I_4)$, $(Z,I_2\oplus S)$, $(I_2,S\oplus I_2)$ and $(I_2,Z\oplus I_2)$ generate a finite group of signed permutations acting by tensor products. Their full real commutant is $\mathbb R\oplus\mathbb H$, with central support projections $P_{\mathbb R},P_{\mathbb H}$ of ranks $4,4$. The mother-model pairing uses the normalized trace $\tau=\operatorname{Tr}_{\mathbb R}/8$ on the whole carrier, which weights each support by its rank divided by eight. For the points $p(q)=(1,q)$ with $q$ a unit quaternion, $p(q)^{\mathsf T}p(-q)=P_{\mathbb R}-P_{\mathbb H}$, so a zero antipodal pairing under this trace is equivalent to equal support ranks. Here the weights are $1/2,1/2$ and the pairing $\tau(p(x)^{\mathsf T}p(y))=(1+\operatorname{Re}(\bar x y))/2$ has rank five.

On the full state space of real symmetric positive semidefinite matrices of trace one, local symmetric products span $3\cdot10=30$ of the $36$ global symmetric directions, including the identity. Their trace-orthogonal complement is $\operatorname{Skew}_2\otimes\operatorname{Skew}_4$ of dimension six. Fixing trace leaves $29$ of $35$ affine state parameters readable by those products. For $D=S\otimes(S\oplus0_2)$, the states $(I_8\pm D)/8$ agree on every local symmetric product and give expectations $\pm1/2$ on $D$. The gate-invariant symmetric observables are spanned by the two support projections, each a local symmetric product. H7 also has a separate exchange-representation hypothesis.

Three real two-dimensional factors have a determinant obstruction to the same balanced commutant. [Exact construction and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/57d2f5c0c700493e7d1b45c15d9097194b44671b/experiments/ch39-omega-research/replay/ch39-finite-balanced-real-orthogonal/README.md) · [Three-plane proof](https://github.com/the-omega-institute/trureturing-experiments/blob/57d2f5c0c700493e7d1b45c15d9097194b44671b/experiments/ch39-omega-research/replay/ch39-finite-balanced-real-orthogonal/THREE-PLANES.md)

**Real-coefficient rearrangements of complex cells.** Start with the [three complex two-level cells of §30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3). On one cell, set $j(z_1,z_2)=(-\overline{z_2},\overline{z_1})$. It commutes with $SU(2)$ and satisfies $j^2=-I$. The antilinear map $J=j^{\otimes3}$ again satisfies $J^2=-I$. Both spin sectors of the common gates, $3/2$ and $1/2$, have quaternionic type and occur with multiplicities $1$ and $2$. After choosing the standard quaternionic structure on each spin representation, the action of $J$ on its multiplicity space is a conjugation with square $+I$. The complex-linear operators commuting with both the common gates and $J$ therefore form $\mathbb R\oplus M_2(\mathbb R)$.

The six permutations of the cells commute with both actions. On the three-dimensional subspace with exactly one factor in the second basis state, they split into the constant line and the two-dimensional standard representation. On the standard plane, the identity, a three-cycle, a reflection and the product of the last two span all real two-by-two matrices. Averaging the permutations projects onto the constant line. The real permutation span thus fills the five-dimensional commutant. The original comparison points act as the identity on spin $3/2$ and by $SU(2)$ on the spin-$1/2$ multiplicity space. Requiring commutation with $J$ restricts the latter action to the real special unitary matrices, the circle group $SO(2)$.

**Three real two-level cells.** Use $(\mathbb R^2)^{\otimes3}$, with common gates acting cell by cell through $O(2)$. On restricting to planar rotations, the complex weights add in the tensor cube. The weights $\pm3$ occur once each, and $\pm1$ occur three times each. A reflection interchanges the positive and negative weights in each pair. Write $W_k$ for the real two-dimensional representation from the pair $\pm k$. This gives $W_3\oplus(W_1\otimes\mathbb R^3)$. On each $W_k$, real operators commuting with rotation have the form $aI+bJ_0$, where $J_0$ is a quarter-turn. Commutation with reflection forces $b=0$. The full commutant is thus the ten-dimensional algebra $\mathbb R\oplus M_3(\mathbb R)$.

Let each comparison point act as the identity on $W_3$ and as $R\in SO(3)$ on the multiplicity space of $W_1$. If $R_1^{\mathsf T}R_2$ has rotation angle $\theta$, the normalized trace pairing of the two points is
$$
\frac{1+\operatorname{Tr}(R_1^{\mathsf T}R_2)}4
=\frac{1+\cos\theta}2
=\cos^2\frac{\theta}2.
$$
For a unit-quaternion lift of the relative rotation, write $t$ for its real part. The reading is $t^2$ for either sign of the lift. The four diagonal sign matrices of determinant $1$ average to zero and span the diagonal matrices. Multiplying on the left by determinant-$1$ signed permutation matrices produces a span containing every matrix unit. The pairs $(1,R)$ therefore span ten dimensions, and the reading has feature rank $10$. On the antipodal quotient of the unit quaternions, $t^2$ is the projective reading. The same kernel's rank is recorded in [the round-trip remark in §39.1](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#rem-ch39-axiom-omega-round-trip-closing-law).
:::

[@rem-appe-three-cell-scalar-contrasts] fixes the carrier of the three-cell model. The last row of [@rem-ch39-world-operator-model-inputs] separately chooses a readout basis, a pinching rule and a strength. The next remark requires the record itself to be covariant under the common gates and asks what remains of these three choices.

::: {.remark #rem-appe-background-free-records title="Frame-Independent Records on Three Two-Level Cells (Manual Derivation and Numerical Check)"}
**Three axes.** Keep the three complex two-level cells of [§30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) and its notation $P,Q,\mathbf s,B_{ij},\chi$. The operator $S_{ij}=(I+B_{ij})/2$ swaps cells $i$ and $j$, $C=S_{12}S_{23}$ cycles the three cells, and $P=(S_{12}+S_{23}+S_{31})/3$. With $X_{ij}=S_{ij}-P$,

$$
X_{12}+X_{23}+X_{31}=0,\qquad X_{ij}^2=Q,\qquad X_{12}X_{23}+X_{23}X_{12}=-Q,
$$

and moreover $\chi=2i(C-C^{-1})$, $\chi^2=12Q$, and $\chi$ anticommutes with every $X_{ij}$. Hence $X_{ij}=\mathbf n_{ij}\cdot\mathbf s$, where $\mathbf n_{12},\mathbf n_{23},\mathbf n_{31}$ are coplanar unit vectors on the relational cell at $120^\circ$ to one another, and $\chi/(2\sqrt3)$ is the axis perpendicular to their plane. The operators $P,Q,X_{12},X_{23},\chi$ span the five-dimensional commutant. These identities use only $S_{12}^2=S_{23}^2=I$, $S_{12}S_{23}S_{12}=S_{23}S_{12}S_{23}$ and $I+C+C^{-1}=S_{12}+S_{23}+S_{31}$. The last one says that the total antisymmetrizer on three cells vanishes, that is, each cell has only two levels. The first three hold for cells with any number of levels, and $X_{12}+X_{23}+X_{31}=0$ needs no condition at all. Given the first three, each of $P^2=P$, $X_{12}^2=Q$ and $\chi^2=12Q$ is equivalent to the last one, so none of these three equalities holds when each cell has three or more levels. The action, described below, of the record comparing cells $(1,2)$ on $P$, the three axes and $\chi$ uses only $S_{12}^2=I$.

**Records covariant under the common gates.** Take a record to be a family $\{\Pi_k\}$ of pairwise orthogonal projections summing to $I$, with unread state $\sum_k\Pi_k\rho\Pi_k$. Let the common gates range over $SU(2)$. This pinching commutes with conjugation by every common gate if and only if every $\Pi_k$ lies in the commutant. The fixed points of the pinching form the commutant of $\{\Pi_k\}$, and the minimal projections in its center are exactly the $\Pi_k$. A covariant gate preserves the fixed-point algebra and therefore permutes these projections. Since $SU(2)$ is connected, the permutation is the identity. Projections in the commutant $\mathbb C P\oplus M_2(\mathbb C)$ have ranks $0,2,4,6,8$ only, so no orthonormal basis is covariant, and pinching in the computational basis is not covariant. The finest covariant record is $\{P,\ (Q+\mathbf n\cdot\mathbf s)/2,\ (Q-\mathbf n\cdot\mathbf s)/2\}$, with ranks $4,2,2$, and it is determined by one axis $\mathbf n$ on the relational cell. The record comparing one pair of cells, $\{(I+S_{ij})/2,\ (I-S_{ij})/2\}$, takes $\mathbf n=\mathbf n_{ij}$ and merges the first two members, giving ranks $6,2$.

**What records do to frame-independent readings.** For a state $\rho$ write $s=\operatorname{Tr}(P\rho)$, $d_{ij}=\operatorname{Tr}(X_{ij}\rho)$ and $h=\operatorname{Tr}(\chi\rho)$. Then $\operatorname{Tr}(S_{ij}\rho)=s+d_{ij}$ and $d_{12}+d_{23}+d_{31}=0$. The record comparing cells $(1,2)$ sends both $X_{23}$ and $X_{31}$ to $-X_{12}/2$ and sends $\chi$ to zero. It keeps $s$ and $d_{12}$, replaces $d_{23}$ and $d_{31}$ by $-d_{12}/2$, and sets $h$ to zero. After comparing $(1,2)$, $(2,3)$ and $(3,1)$ in turn, $d_{12}$ is $-1/8$ of its original value.

**A conserved quantity and the state law.** The spin-$1/2$ sector is the tensor product of the spin-$1/2$ representation with the relational cell. Taking the partial trace over the first factor, write the reduced operator of $Q\rho Q$ on the relational cell as $\bigl((1-s)I+\mathbf r\cdot\mathbf s\bigr)/2$ with $|\mathbf r|\le1-s$. Since $d_{ij}=\mathbf r\cdot\mathbf n_{ij}$ and $h$ is $2\sqrt3$ times the component of $\mathbf r$ perpendicular to the plane of the three axes,

$$
8\,(d_{12}^2+d_{23}^2+d_{31}^2)+h^2=12\,|\mathbf r|^2\le12\,(1-s)^2 .
$$

Equality holds if and only if the reduced operator has rank at most one. A frame-independent gate $e^{i\alpha}P+e^{i\beta}(x_0Q-i\,\mathbf x\cdot\mathbf s)$ rotates $\mathbf r$ on the relational cell and preserves $s$ and the left-hand side. The gate $e^{-i\theta S_{12}}$ preserves $d_{12}$ and rotates $(d_{23}-d_{31},\,h/2)$ through $2\theta$. The record comparing cells $(1,2)$ projects $\mathbf r$ onto $\mathbf n_{12}$, and the left-hand side becomes $12d_{12}^2$.

**Records induced by a third cell.** Let cells $(1,2)$ be in an arbitrary state and the third cell in $I/2$. Apply the frame-independent gate $U=e^{i\alpha}P+e^{i\beta}(x_0Q-i\,\mathbf x\cdot\mathbf s)$ and take the partial trace over the third cell. The resulting channel is covariant under the common gates on cells $(1,2)$ and preserves $I/4$. Write $x_\parallel=\mathbf x\cdot\mathbf n_{12}$ and $\mathbf x_\perp=\mathbf x-x_\parallel\mathbf n_{12}$, and set

$$
z=e^{i(\beta-\alpha)}(x_0-i\,x_\parallel),\qquad |z|^2=1-|\mathbf x_\perp|^2 .
$$

The reading $\operatorname{Tr}(B_{12}\rho)$ is multiplied by $\mu=(4|z|^2-1)/3$. Every symmetric trace-free correlation reading, the expectation of $\sigma_1^a\sigma_2^b+\sigma_1^b\sigma_2^a-\tfrac23\delta_{ab}B_{12}$, is multiplied by $\nu=(1+2\operatorname{Re}z)/3$. Both multipliers lie in $[-1/3,1]$, and the channel is the identity at $z=1$. The image of the singlet $(I-B_{12})/4$ has fidelity $|z|^2$ with the singlet. The projection onto $\lvert\Phi^+\rangle=(\lvert00\rangle+\lvert11\rangle)/\sqrt2$ is $I/4+B_{12}/12$ plus a symmetric trace-free term, and its image has fidelity $|2+z|^2/9$ with it. The gate $e^{-i\theta S_{23}}$ gives $\mu=\cos^2\theta$. The record comparing cells $(2,3)$ is the equal mixture of the identity and $S_{23}$, and it gives $\mu=1/2$ on cells $(1,2)$.

The derivation runs as follows. Since $B_{12}=2S_{12}-I$, we have $\mu=(\operatorname{Tr}(S_{12}US_{12}U^*)-2)/6$, and $S_{12}=P+X_{12}$ gives $\operatorname{Tr}(S_{12}US_{12}U^*)=4+4(1-2|\mathbf x_\perp|^2)$. A symmetric trace-free $T$, tensored with the identity on the third cell, is a spin-$2$ tensor operator under the common gates. It has no matrix elements within the spin-$1/2$ sector, so $QTQ=0$ and

$$
\operatorname{Tr}(T\,UTU^*)=\operatorname{Tr}(PTPT)+2\operatorname{Re}\bigl[e^{i\alpha}\operatorname{Tr}(QTPTQ\,U^*)\bigr].
$$

The operator $QTPTQ$ commutes with the common gates and with $S_{12}$ and annihilates the singlet of cells $(1,2)$, so it is a multiple of the projection onto the relational line with $X_{12}=+1$. For $U=S_{23}$ the output is zero, hence $\operatorname{Tr}(PTPT)=\operatorname{Tr}(QTPT)$, which gives $\nu$.

**Unbiased records.** Averaging over the frame-independent gates with Haar measure, or only over the six cell permutations, gives $1/3$ as the average of both $\mu$ and $\nu$. Of the six permutations, the identity and $S_{12}$ leave the pair in place, and the other four replace one of its cells by $I/2$. The singlet thus becomes $(I-B_{12}/3)/4$, and $\Phi^+$ becomes one third of $\Phi^+$ plus two thirds of $I/4$. The partial transpose of the former is $(I-\lvert\Phi^+\rangle\langle\Phi^+\rvert)/3$, whose smallest eigenvalue is zero, and the latter differs from the former only by a unitary on one cell. By the partial-transpose criterion for two two-level systems, both states are separable and lie on the boundary between separable and entangled states (Literature result, not formalized in this book: R. F. Werner, Phys. Rev. A 40, 4277 (1989), [10.1103/PhysRevA.40.4277](https://doi.org/10.1103/PhysRevA.40.4277); A. Peres, Phys. Rev. Lett. 77, 1413 (1996), [10.1103/PhysRevLett.77.1413](https://doi.org/10.1103/PhysRevLett.77.1413); M. Horodecki, P. Horodecki and R. Horodecki, Phys. Lett. A 223, 1 (1996), [10.1016/S0375-9601(96)00706-2](https://doi.org/10.1016/S0375-9601(96)00706-2)). With $N$ cells, the permutation average multiplies the correlations of the pair by $2/(N(N-1))$, which equals $1/3$ only for $N=3$.

**Finite Hurwitz gates.** Restrict the common gates to the 24 Hurwitz units. The representation on three cells becomes $2V\oplus V'\oplus V''$. Here $V$ is the two-dimensional faithful representation and fills the spin-$1/2$ sector, and the spin-$3/2$ sector splits into two two-dimensional representations $V'$ and $V''$. The commutant is six-dimensional. Orthonormal bases permuted by all 24 gates now exist. Take any such basis. The stabilizer of each line contains $-1$, and the character of the stabilizer on that line takes the value $-1$ at $-1$. The subgroups containing $-1$ are $Z_2,Z_4,Z_6,Q_8$ and the whole group, and the one-dimensional representations of the last two take $+1$ at $-1$. Orbit lengths can therefore only be $12,6,4$. The eight lines form two orbits of length four, and the stabilizers are the cyclic groups of order six about the four body diagonals. Among the representations induced from $Z_6$, the characters $e^{i\pi/3}$ and $e^{-i\pi/3}$ give $V\oplus V'$ and $V\oplus V''$ respectively (the labels may be interchanged), and the character $-1$ gives $V'\oplus V''$. The two orbits therefore carry the characters $e^{i\pi/3}$ and $e^{-i\pi/3}$ and span $(V\otimes\ell)\oplus V'$ and $(V\otimes\ell^\perp)\oplus V''$, where $\ell$ is a line in the relational cell. Once $\ell$ is given, each orbit retains one phase. These bases form a family with four real parameters, and each line puts half of its weight in each spin sector.

No basis in the family is preserved by a nontrivial cell permutation. A swap fixes only its two eigenlines in the relational cell and shifts the relative phase of the two components of one orbit by $\pi$. A cycle fixes only the two chirality eigenlines and shifts the relative phase by $\pm2\pi/3$. Nor does any line in the family have a projection with all matrix entries in $\mathbb Q(i)$. The map $\sqrt3\mapsto-\sqrt3$ fixes the matrices of the 24 gates but exchanges the projections onto $V'$ and $V''$, whereas each line has weights $1/2$ and $0$ on $V'$ and $V''$. The computational basis is permuted only by the eight gates of $Q_8$.

**Comparison with fixed-basis pinching.** The seed of [§39.12.2](ch39-s42-rfog-axioms-foveal-connection-and-rational-bell-tsirelson.md#sec-ch39-42-2) is $\lvert000\rangle+\lvert110\rangle$, that is, $\Phi^+$ on cells $(1,2)$ times $\lvert0\rangle$ on the third cell. Pinching of strength $\eta$ in the computational basis gives $\langle Z_1Z_2\rangle=1$, $\langle X_1X_2\rangle=1-\eta$ and the reading $(a+b)(2-\eta)/c$. Now apply a frame-independent gate to the same seed instead. The three common gates that turn half a revolution about the coordinate axes form, together with the identity, a four-element group. These gates preserve the projection onto $\Phi^+$ and every $\sigma_1^a\sigma_2^a$, and their average sends any state of the third cell to $I/2$. Frame-independent gates commute with them, so the three diagonal correlations do not depend on the state of the third cell and take the values found above with the third cell in $I/2$:

$$
\langle Z_1Z_2\rangle=\langle X_1X_2\rangle=\frac{\mu+2\nu}{3}=\frac{|1+2z|^2}{9},\qquad \langle Y_1Y_2\rangle=\frac{\mu-4\nu}{3}.
$$

When the third cell lies along the $Z$ axis, the half turn about $Z$ also makes $\langle Z_1X_2\rangle$ and $\langle X_1Z_2\rangle$ vanish, and the same settings read

$$
\langle\mathcal C\rangle=\frac{2(a+b)}{c}\cdot\frac{|1+2z|^2}{9}.
$$

The equality of the two in-plane correlations also holds for mixtures of frame-independent gates and for records covariant under the common gates. Starting from this seed, these operations therefore cannot produce the fixed-basis pinched state with $\eta>0$. Fixed-basis pinching leaves one correlation undamaged, so for $\eta<1$ a suitable choice of measurement directions on the second cell always exceeds $2$. Frame-independent operations single out no direction in the $Z$–$X$ plane. With both parties measuring in that plane, the largest reading is $2\sqrt2\,|1+2z|^2/9$, which exceeds $2$ exactly when $|1+2z|^2/9>1/\sqrt2$. For example, the $(3,4,5)$ settings read $14/9$ at $z=(3-i)/5$ and $146/63$ at $z=(6-i)/7$.

**Strengths given by Hurwitz gates.** As the gate ranges over $g(S^3)$, $z$ varies continuously. Now restrict the frame-independent gates to the 24 Hurwitz gates $g(x)$. [§30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) does not fix how $s_1,s_2,s_3$ sit relative to the three pair axes. Requiring the 24 gates, as a set, to be invariant under relabeling the cells fixes this placement. The rotations preserving the set of Hurwitz units form exactly the octahedral group, whose threefold axes are the body diagonals of the cube and whose perpendicular twofold axes are the face diagonals. Hence

$$
\sqrt2\,X_{12}=\pm(s_1-s_2),\qquad \sqrt2\,X_{23}=\pm(s_2-s_3),\qquad \sqrt2\,X_{31}=\pm(s_3-s_1),\qquad s_1+s_2+s_3=-\chi/2 ,
$$

with the same sign in all three places and otherwise at most up to a symmetry of the gate set itself. The cycle $C$ is then itself the Hurwitz gate $g\bigl((-1-i-j-k)/2\bigr)$, $z=x_0\mp i(x_1-x_2)/\sqrt2$, and the two in-plane correlations of the seed are

$$
\langle Z_1Z_2\rangle=\langle X_1X_2\rangle=\frac{(1+2x_0)^2+2(x_1-x_2)^2}{9}\in\Bigl\{1,\ \tfrac23,\ \tfrac49,\ \tfrac13,\ \tfrac29,\ \tfrac19,\ 0\Bigr\}.
$$

These seven values are taken by $1,4,4,4,4,3,4$ gates respectively, and only the identity gives $1$. Since $g$ preserves multiplication, any number of Hurwitz gates in succession is again one of these gates. In the measurement plane of §39.12.2, every Hurwitz gate other than the identity therefore keeps the largest reading at most $2\sqrt2\cdot\tfrac23<2$, and the $(3,4,5)$ settings read only $\tfrac{14}5,\tfrac{28}{15},\tfrac{56}{45},\tfrac{14}{15},\tfrac{28}{45},\tfrac{14}{45},0$.

With the third cell in $I/2$, the correlation matrix of cells $(1,2)$ is diagonal and both local expectations vanish. By the correlation-matrix criterion, every Hurwitz gate other than the identity keeps the largest reading over all measurement directions at most $2\sqrt{80}/9<2$ (Literature result, not formalized in this book: R. Horodecki, P. Horodecki and M. Horodecki, Phys. Lett. A 200, 340 (1995), [10.1016/0375-9601(95)00214-N](https://doi.org/10.1016/0375-9601(95)00214-N)). With the third cell along the $Z$ axis, the out-of-plane correlations can be larger. The gate $g\bigl((1+i-j+k)/2\bigr)$ gives $\langle X_1X_2\rangle=\tfrac23$, $\langle Y_1Y_2\rangle=-\tfrac23$ and $\langle X_1Y_2\rangle=\langle Y_1X_2\rangle=-\tfrac{\sqrt2}3$ (taking the $+$ sign above), and the largest reading in the $X$–$Y$ plane is at least $2\sqrt{4/3}$. When the gate ranges over the rational unit quaternions, the two in-plane correlations are still rational and their values are dense, so there is no such finite table.

**Where a record can be kept.** For a record to be checked, a second reading must take a value at the same time and agree with it after a gate. On three cells, the covariant operators commuting with $S_{12}$ are only the linear combinations of $I$, $P$ and $S_{12}$, and neither $S_{23}$ nor $S_{31}$ commutes with $S_{12}$. A covariant reading that can be read out together with the record comparing cells $(1,2)$ is therefore only a function of that record and of the total-spin sector, and $s$ is invariant under every frame-independent gate. Three cells offer no second place to keep this record.

Add one more cell. Then $S_{12}$ commutes with $S_{34}$, and the four joint projections have ranks $9,3,3,1$. Let $E_1$ project onto the triplet of cells $(1,2)$ and the singlet of cells $(3,4)$, and let $E_2$ project onto the states where both pairs are triplets and the total spin is $1$. Both have rank $3$. The operator $T=E_2S_{23}E_1$ satisfies $T^*T=E_1/2$ and $TT^*=E_2/2$, so

$$
W_\theta=I+(\cos\theta-1)(E_1+E_2)+\sqrt2\,\sin\theta\,(T-T^*)
$$

is a frame-independent gate on four cells. Let cells $(3,4)$ start in the singlet. The gate $W_\theta$ preserves the statistics of $S_{12}$. When $S_{12}=+1$ it turns $S_{34}$ into $+1$ with probability $\sin^2\theta$, and when $S_{12}=-1$ it leaves $S_{34}=-1$. As long as cells $(1,2)$ can be found in the triplet, the readings of the two pairs therefore always agree if and only if $\sin^2\theta=1$. The pair that keeps the record must start in the singlet. Starting from a triplet would require sending the rank-$3$ subspace of total spin $1$ into the rank-$1$ subspace of total spin $0$, which no frame-independent gate can do. The singlet is the only pure state of a pair invariant under the common gates.

Seen from cells $(1,2)$ alone, the channel induced by this gate preserves $\operatorname{Tr}(B_{12}\rho)$, multiplies the expectation of $\boldsymbol\sigma_1+\boldsymbol\sigma_2$ by $1-\tfrac12\sin^2\theta$, multiplies the expectations of $\boldsymbol\sigma_1-\boldsymbol\sigma_2$ and $\boldsymbol\sigma_1\times\boldsymbol\sigma_2$ by $\cos\theta$, and multiplies the symmetric trace-free correlation readings by $1-\tfrac32\sin^2\theta$. For the seed $\Phi^+$, $\langle Z_1Z_2\rangle=\langle X_1X_2\rangle=\cos^2\theta$, and the same settings read $2(a+b)\cos^2\theta/c$. For $\sin^2\theta\le1/2$ this number equals that of fixed-basis pinching with $\eta=2\sin^2\theta$, but the states differ, since here the two in-plane correlations are still equal. More than one frame-independent gate copies the record completely onto the other pair. They all induce the same channel on cells $(1,2)$, and then both in-plane correlations are zero. With the $(3,4,5)$ settings the reading exceeds $2$ exactly when $\sin^2\theta<2/7$.

**The copying gate is generated by chirality.** Write $C_{234}=S_{23}S_{34}$ for the cycle of cells $2,3,4$, $K_{234}=C_{234}-C_{234}^{-1}$ and $K_{134}=S_{12}K_{234}S_{12}$. Each is the chirality of one group of three cells, and the mother model's gates along the chirality axis of that group are $e^{aK}$. Direct computation gives

$$
(E_1+E_2)K_{234}(E_1+E_2)=\tfrac12\,(K_{234}+K_{134}),\qquad (K_{234}+K_{134})^2=-8\,(E_1+E_2),
$$

and therefore

$$
W_\theta=\exp\Bigl(-\frac{\theta}{2\sqrt2}\,(K_{234}+K_{134})\Bigr).
$$

The generator of the copying gate is the sum of two chiralities, and each of the two groups of three cells consists of the storing pair together with one cell of the recorded pair. On four cells, the antisymmetric real linear combinations of the $24$ relabeling operators form a $4$-dimensional space spanned by $K_{234}$, $K_{134}$ and their iterated commutators, and the only elements of it commuting with $S_{12}$ are the multiples of $K_{234}+K_{134}$. The frame-independent gates with real coefficients that preserve $S_{12}$ and are connected continuously to the identity are therefore exactly the family $W_\theta$. Real coefficients are equivalent to real matrix entries in the cell basis, and among the mother model's gates $g(x)$ the ones satisfying this are exactly the $e^{aK}$ along the chirality axis. The corresponding real space on three cells is zero-dimensional, in agreement with "no second place" above.

Without the restriction to real coefficients, the frame-independent gates commuting with $S_{12}$ have $8$ real parameters. The block of total spin $2$, the block with $S_{12}=-1$ and $S_{34}=+1$, the block where both pairs are singlets, and the block where both pairs are triplets with total spin $0$ each receive a phase, and the two blocks $E_1$ and $E_2$ are mixed by a $2\times2$ unitary matrix. When cells $(3,4)$ start in the singlet, the initial state lies only in the block where both pairs are singlets and in $E_1$. After the gate, the partial trace over cells $(3,4)$ has no cross terms between the part that enters $E_2$ and the part that stays in $E_1$, because cells $(3,4)$ are in the triplet in the former and in the singlet in the latter. The writing statistics are therefore still determined by the single number $\sin^2\theta$, and the channel the gate induces on cells $(1,2)$ is the channel of $W_\theta$ followed by a partial exchange $e^{i\varphi S_{12}/2}$ of that pair. Here $\cos\theta\,e^{i\varphi}$ is the coefficient of the gate on $E_1$ times the complex conjugate of the phase on the block where both pairs are singlets. The other parameters do not enter these two readings. The partial exchange is a gate of the comparison of cells $(1,2)$ itself and commutes with the record.

Neither chirality alone can write the record. When the gate and the reading both act only on cells $2,3,4$, both are frame-independent, and cells $(3,4)$ start in the singlet, the statistics of the reading do not depend on the state of cells $(1,2)$. The reading operator commutes with the common gates, so the reduced state of cell $2$ can be averaged over the common gates and becomes $I/2$. A product of gates from the two chiralities can write it:

$$
W_\theta=e^{aK_{234}}\,e^{bK_{134}}\,e^{bK_{234}}\,e^{aK_{134}},\qquad 6t_at_b-2t_a^2t_b^2+3t_a^2-3t_b^2=0,
$$

where $t_a=\tan(\sqrt3\,a/2)$ and $t_b=\tan(\sqrt3\,b/2)$. For $t_a=\sqrt3$ and $t_b=-1/\sqrt3$ the four factors are, in order, $C_{234}$, $2P_{134}-C_{134}$, $2P_{234}-C_{234}$ and $C_{134}$ ($P_{234}$ is the projection onto the spin-$3/2$ sector of cells $2,3,4$, and $P_{134}$, $C_{134}$ are obtained from $P_{234}$, $C_{234}$ by conjugation with $S_{12}$). All four are Hurwitz gates, and their product is $W_\theta$ with $\cos\theta=-7/9$, with writing probability $32/81$.

A single gate of the mother model can already copy part of the record. Apply $g(x)$ to cells $(1,2,3)$, with cells $3$ and $4$ starting in the singlet, and let $z=x_0-i\,x_\parallel$. If cells $(1,2)$ start in the triplet, then after the gate $(S_{12},S_{34})$ takes the values $(+,+)$, $(+,-)$ and $(-,+)$ with probabilities $\tfrac29\lvert1-z\rvert^2$, $\tfrac19\lvert2+z\rvert^2$ and $\tfrac13(1-\lvert z\rvert^2)$. If they start in the singlet, the values $(-,-)$ and $(+,+)$ occur with probabilities $\lvert z\rvert^2$ and $1-\lvert z\rvert^2$. The writing probability $\tfrac29\lvert1-z\rvert^2$ is at most $8/9$, attained only at $z=-1$. That gate is $g(-1)=2P_{123}-I$. It is a Hurwitz gate and commutes with $S_{12}$, and it writes nothing when cells $(1,2)$ are in the singlet. The sum of the seed's in-plane correlation $\lvert1+2z\rvert^2/9$ and the writing probability is $(1+2\lvert z\rvert^2)/3$, which is at most $1$, with equality exactly when the gate commutes with $S_{12}$.

Gates with rational matrix entries cannot copy the record completely. The ranges of $E_1$ and $E_2$ are each one copy of spin $1$, and $T$ spans the maps between them that commute with the common gates. Every frame-independent gate $U$ therefore satisfies $E_2UE_1=cT$ with $c=\tfrac23\operatorname{Tr}(T^*U)$, and the writing probability is $\lvert c\rvert^2/2$. When the matrix entries of $U$ are rational, $c$ is rational, and $c^2=2$ has no rational solution. With Gaussian rational entries $c=1+i$ is possible: $I-E_1-E_2+(1+i)T+(1-i)T^*$ is a frame-independent gate that copies completely, and it is not real. The $W_\theta$ with rational matrix entries are exactly those with $\cos\theta$ and $\sqrt2\sin\theta$ both rational. For example, $\cos\theta=\tfrac13,\tfrac1{17},\tfrac1{99}$ give writing probabilities $\tfrac89,\tfrac{288}{289},\tfrac{9800}{9801}$, which come arbitrarily close to $1$ without reaching it. The powers of the product of the four Hurwitz gates above are all distinct, since the reduced denominator of $2\cos n\theta$ is $9^n$, and their writing probabilities $\sin^2n\theta$ are dense in $[0,1]$. On three cells the Hurwitz gates give only seven strengths. On four cells, products of Hurwitz gates on different groups of three cells no longer give a finite table.

**Gates on rational rays never copy completely.** The two pairs' readings agree with certainty only if $\sin^2\theta=1$, and then the real-coefficient gate $W_{\pi/2}=I-(E_1+E_2)-\tfrac{\sqrt2}{4}(K_{234}+K_{134})$ has matrix entries involving $\sqrt2$. Four chirality gates with continuous parameters already reach this value: on the same branch of the curve above, $\cos\theta=\tfrac{113}{3249}$ at $t_a=7\sqrt3$, $t_b=\tfrac{7\sqrt3}{9}$ and $\cos\theta=-\tfrac{974287}{4297329}$ at $t_a=41\sqrt3$, $t_b=\tfrac{41\sqrt3}{57}$, so a point with $\cos\theta=0$ lies between them. When the gate is restricted to finite products of Hurwitz gates on the four groups of three cells, this value cannot be reached. Take as basis the four states with exactly one cell down, $e_1,\dots,e_4$. Relabeling the cells acts on them by permutation matrices. In this basis $E_1$ projects onto $u_1=e_3-e_4$ and $E_2$ onto $u_2=e_1+e_2-e_3-e_4$, and $Tu_1=u_2/2$. With the placement above and the plus sign, the Hurwitz gate on cells $a,b,c$ is

$$
g(x)=P+x_0Q-\frac{x_1+x_2+x_3}{3}\,(C-C^{-1})-\frac{\sqrt{-2}}{3}\,\bigl[(x_1-x_2)S_{ab}+(x_2-x_3)S_{bc}+(x_3-x_1)S_{ca}\bigr],
$$

where $C=S_{ab}S_{bc}$. For the minus sign, replace $\sqrt{-2}$ by $-\sqrt{-2}$. Its matrix entries in this basis all have the form $(m+n\sqrt{-2})/3$ with integers $m$ and $n$. Reduced modulo $\sqrt{-2}$, it becomes the identity, $C$ or $C^{-1}$, so every product reduces to an even permutation of the four cells.

Let $U$ be a product of $L$ Hurwitz gates and write $Uu_1=a\,u_1+b\,u_2+d\,(e_1-e_2)$. The writing probability is $w=2\lvert b\rvert^2$, and $\lvert a\rvert^2+2\lvert b\rvert^2+\lvert d\rvert^2=1$. The four coordinates of $Uu_1$, namely $b+d$, $b-d$, $a-b$ and $-a-b$, all have the form $(m+n\sqrt{-2})/3^L$. If $w=1$, then $a=d=0$ and $\lvert b\rvert^2=\tfrac12$, so the denominators of the coordinates $\pm b$ must contain $2$, a contradiction. Hence $w\ne1$, and $4(1-w)=\lvert2a\rvert^2+\lvert2d\rvert^2$ is a positive integer multiple of $9^{-L}$, so $1-w\ge\tfrac14\,9^{-L}$. If $U$ commutes with $S_{12}$, then $d=0$ and $U$ reduces to the identity or to $(12)(34)$, so $a\equiv1$ and $b\equiv0$. It follows that $1-w=\lvert a\rvert^2\ge9^{-L}$ and that the numerator of $w$ in lowest terms is divisible by $8$. Equality holds at $L=1$, for the gate $g(-1)$ above. There are $170$ products of at most four gates that commute with $S_{12}$, and their writing probabilities take only the values $0$, $\tfrac{32}{243}$, $\tfrac{64}{243}$, $\tfrac{200}{729}$, $\tfrac{32}{81}$, $\tfrac{1048}{2187}$, $\tfrac{1496}{2187}$, $\tfrac89$ and $\tfrac{6272}{6561}$. The product of five gates $g_{123}(-1)\,g_{134}(-k)\,g_{124}(-1)\,g_{134}(k)\,g_{123}(-1)$ gives $\tfrac{6536}{6561}$, where the subscripts name the three cells on which each gate acts. By the density shown in the previous paragraph, the supremum of the writing probability is $1$. Complete copying gates with matrix entries in $\mathbb{Q}(\sqrt{-2})$ do exist, for example $I-E_1-E_2+\sqrt{-2}\,(T+T^*)$, whose matrix entries in this basis have denominator $4$. What blocks the Hurwitz gates is their integrality at $2$, not the number field in which their entries lie.

This conclusion is not limited to Hurwitz gates. Let $x=q/\lvert q\rvert$, where $q$ is an integer quaternion with coprime components, and let $N=\lvert q\rvert^2$. When a sum of four integer squares is divisible by $8$, all four integers are even, so $N$ is odd, twice an odd number or four times an odd number. In the second case exactly two components are odd, and in the third all four are odd. Substituting each case into the formula above, the coefficients $1+2x_0$, $1-x_0\mp(x_1+x_2+x_3)$ and $\sqrt{-2}\,(x_i-x_j)$ of $3g(x)$ are algebraic numbers that are integral at $2$, that is, roots of monic polynomials whose coefficients are rational numbers with odd denominators. Hence the mother model's gates on rational rays, together with any finite products of them on the four groups of three cells, have matrix entries in this basis that are integral at $2$. Since $b$ is integral at $2$, so is its complex conjugate, and $\lvert b\rvert^2$ cannot equal $\tfrac12$, so $w\ne1$. The gates on rational rays are dense among all gates, so the supremum of the writing probability is $1$, but complete copying is not attained. With the $48$ gates of the binary octahedral group on each group of three cells ($N=1,2,4$), there are $438$ products of at most three gates that commute with $S_{12}$, and their largest writing probability is $\tfrac{80}{81}$. The lower bound $9^{-L}$ holds only for Hurwitz gates. The placement used here is the one above.

**More pairs of cells do not help.** Store the record in $m$ pairs of cells instead. Besides cells $1,2$, take $2m$ further cells paired off in singlets, call this blank state $R_0$, and note $\lvert R_0\rvert^2=2^m$. Every writing gate commutes with $S_{12}$. Such gates are of only two kinds: gates with $\lvert z\rvert=1$ on cells $(1,2,a)$, written $D_a(z)$ with $z=x_0-i\,x_\parallel$, and gates acting only within the $2m$ cells. Let $U$ be a finite product of them, let $\sigma_{12}$ be the singlet of cells $(1,2)$, write $U(\sigma_{12}\otimes R_0)=\sigma_{12}\otimes r$, and set

$$
A=\frac{\langle{\uparrow\uparrow}\otimes r\mid U\mid{\uparrow\uparrow}\otimes R_0\rangle}{\lvert R_0\rvert^2}.
$$

When cells $(1,2)$ start in the triplet, the reduced state of the $2m$ cells has weight $\lvert A\rvert^2$ in the direction of $r$. A reading of the $2m$ cells distinguishes $S_{12}=\pm1$ with certainty if and only if $A=0$. For $m=1$, $\lvert A\rvert^2=1-w$. For gates on rational rays, for every $m$ and every such product, $A-1$ lies in every prime ideal above $2$, so $A\ne0$. The proof has three steps.

Step one. Let $\mathcal O$ be the set of linear combinations of Pauli strings on these cells whose coefficients are algebraic numbers integral at $2$. Every gate $g$ on a rational ray satisfies $g\,\mathcal O\,g^{-1}=\mathcal O$. Expanded in Pauli strings, the gate on cells $a,b,c$ is

$$
g(x)=\frac{1+x_0}{2}+\frac{1-x_0}{6}\,\Sigma+\frac{i\,(x_1+x_2+x_3)}{6}\,\vec\sigma_a\cdot(\vec\sigma_b\times\vec\sigma_c)-\frac{i}{3\sqrt2}\,\bigl[(x_1-x_2)\,\vec\sigma_a\cdot\vec\sigma_b+(x_2-x_3)\,\vec\sigma_b\cdot\vec\sigma_c+(x_3-x_1)\,\vec\sigma_c\cdot\vec\sigma_a\bigr],
$$

where $\Sigma=\vec\sigma_a\cdot\vec\sigma_b+\vec\sigma_b\cdot\vec\sigma_c+\vec\sigma_c\cdot\vec\sigma_a$. Suppose $q_0$ is odd and $q_1,q_2,q_3$ are even. Then $(\sqrt N-q_0)(\sqrt N+q_0)=q_1^2+q_2^2+q_3^2$ is divisible by $4$ and the two factors differ by $2q_0$, so $(\sqrt N\pm q_0)/2$ are integral at $2$. The remaining coefficients are also integral at $2$ after multiplication by $\sqrt N$. Hence $\sqrt N\,g$ and $\sqrt N\,g^{*}$ both lie in $\mathcal O$, their product is the odd number $N$, and conjugation by $g$ preserves $\mathcal O$. The gates on rational rays form a group under multiplication. According to the parities of the components of $q$, each such gate is a product of gates of three kinds: the kind just treated, the $48$ gates of the binary octahedral group, and the gate on the ray $(0;1,1,1)$. The $49$ gates of the last two kinds are checked exactly one by one.

Step two. On $S_{12}=-1$ the gate $D_a(z)$ is the phase $\bar z$, and on $S_{12}=+1$ it is

$$
\frac{z+2}{3}\,\bigl(1+\kappa\,\vec J\cdot\vec\sigma_a\bigr),\qquad \vec J=\tfrac12(\vec\sigma_1+\vec\sigma_2),\qquad \kappa=\frac{1-z}{z+2}.
$$

On a rational ray $z=(q_0-\sqrt{-2}\,q_1)/\sqrt N$, where $q_0$ and $q_1$ are coprime and $N=q_0^2+2q_1^2$. Then $z-1$ lies in every prime ideal above $2$, hence so does $\kappa$, while $\tfrac{z+2}{3}$ is a unit at $2$.

Step three. The expectations of Pauli strings in $R_0$, divided by $\lvert R_0\rvert^2$, take only the values $0$, $1$ and $-1$: in one singlet the expectation of $\sigma^i\otimes\sigma^j$ is $-\delta_{ij}$, and that of $\sigma^i\otimes1$ is $0$.

Move the gates of $U$ that act only on the $2m$ cells, one after another, to the far left, and call their product $H$. On $S_{12}=-1$, $U$ is $\prod_j\bar z_j$ times $H$. On $S_{12}=+1$, step one gives $U=H\prod_j\tfrac{z_j+2}{3}\bigl(1+\kappa_j\sum_iJ_i\,Y_{j,i}\bigr)$ with $Y_{j,i}\in\mathcal O$. Since $U$ commutes with the common gates and $r$ and $R_0$ have total spin zero, $A$ equals the matrix element between $r$ and $R_0$ of one third of the trace over the spin $1$ of this pair, divided by $\lvert R_0\rvert^2$. The matrix entries of $J_i$ in the Cartesian basis are $0$, $i$ and $-i$, so traces of their products are Gaussian integers. Using step three again,

$$
A=\prod_j z_j\,\frac{z_j+2}{3}\cdot(1+\epsilon),
$$

where $\epsilon$ lies in every prime ideal above $2$. Every factor is a unit at $2$. When each pair is used by one gate $D_{a_k}(z_k)$, with $a_k$ taken from the $k$th pair, $\epsilon=0$. Writing $z_k=e^{i\varphi_k}$, we get $\lvert A\rvert^2=\prod_k\tfrac{5+4\cos\varphi_k}{9}$, which is at least $9^{-m}$, with equality if and only if every gate is $g(-1)$. In this case $r$ and $R_0$ differ only by a phase, so when cells $(1,2)$ are in the triplet, the probability that none of the $m$ pairs has taken the copy is exactly $9^{-m}$. With Hurwitz gates alone, $L$ gates in total, $9^LA$ is a nonzero element of $\mathbb{Z}[\sqrt{-2}]$, so $\lvert A\rvert^2\ge81^{-L}$. For $m=1,2,3,4$, exact computation on $600$, $600$, $400$ and $150$ random products respectively gives a positive valuation of $A-1$ at $\sqrt{-2}$ in every case. The placement used here is the one above, and the blank state is restricted to products of singlets. Products whose individual gates do not commute with $S_{12}$ while the product does are not covered.

**Two gates come arbitrarily close, and the bound is set by the height of the rays.** The previous paragraph shows $A\ne0$ but not how small $A$ can be. Suppose every writing gate is some $D_a(z)$. With the placement above, it is the gate $g(x)$ on cells $(1,2,a)$ with $x=q/\sqrt N$ and $q=(q_0;q_1,-q_1,0)$; we call $N$ the height of this ray. Suppose further that $N$ is a perfect square $n^2$, so that $x=q/n$ is itself rational; then $n$ is odd. Write $\lambda=q_0-\sqrt{-2}\,q_1$, so that $z=\lambda/n$. From the formula for $g(x)$ above,

$$
3n\,D_a(z)=(n+2q_0)+(n-q_0)\,(C+C^{-1})-\sqrt{-2}\,q_1\,(2S_{12}-S_{2a}-S_{a1}),\qquad C=S_{12}S_{2a},
$$

where every term on the right is a relabeling of the cells with coefficients in $\mathbb{Z}[\sqrt{-2}]$. Let $U$ be a product of $L$ such gates, and write $\lambda_j$, $n_j$, $N_j$ for the data of the $j$th gate. Then $r$ equals $R_0$ times $\prod_j\bar z_j$, and $n_j^2/\lambda_j=\bar\lambda_j$, so $2^m\,3^L\prod_j\bar\lambda_j\cdot A$ lies in $\mathbb{Z}[\sqrt{-2}]$. By the previous paragraph $A$ is integral at $2$ and nonzero, and the norm $N_j$ of $\bar\lambda_j$ is odd. Hence $3^L\prod_j\bar\lambda_j\cdot A$ is a nonzero element of $\mathbb{Z}[\sqrt{-2}]$, and its norm is at least $1$:

$$
\lvert A\rvert^2\ge\frac{1}{9^L\prod_jN_j}.
$$

For two gates on the same pair the computation can be carried through. Take $m=1$ and $U=D_3(z)\,D_4(z')$. Then

$$
A=\frac{zz'\,(2+4z+4z'-zz')}{9},\qquad 81\,nn'\,\lvert A\rvert^2=37\,nn'+8\,q_0n'+8\,q_0'n+28\,q_0q_0'+72\,q_1q_1'.
$$

The right-hand side of the second formula is an integer. Since $n$ and $n'$ are odd, $37\,nn'$ is odd and every other term is even, so the right-hand side is odd. It equals $81\,nn'\,\lvert A\rvert^2$ and is therefore nonnegative, so it is a positive odd integer and $\lvert A\rvert^2\ge\tfrac{1}{81\,nn'}$. As $z$ and $z'$ range over the unit circle, $A=0$ if and only if $z'=\bar z$ and $\operatorname{Re}z=-\tfrac18$: the equation $2+4z+4z'-zz'=0$ gives $z'=-(2+4z)/(4-z)$, and $\lvert z'\rvert=1$ requires $\lvert2+4z\rvert=\lvert4-z\rvert$. The imaginary part at this point is $\pm\tfrac{3\sqrt7}{8}$, so the point is not on a rational ray. Taking $z'=\bar z$, the right-hand side of the second formula becomes $(n+8q_0)^2$ and $A=\tfrac{n+8q_0}{9n}$. The conditions $n+8q_0=1$ and $q_0^2+2q_1^2=n^2$ together are equivalent to the Pell equation $X^2-126\,Y^2=1$ with $X=8-63\,q_0$ and $Y=q_1$, and every odd power of $449+40\sqrt{126}$ gives a solution. The first ray is $q=(-7;40,-40,0)$ with $n=57$, $A=\tfrac{1}{513}$ and writing probability $1-\tfrac{1}{263169}$. The second has $n=45977657$. Along this family $A=\tfrac{1}{9n}$, which tends to zero without reaching it, and the lower bound $\tfrac{1}{81\,nn'}$ is attained. The gap therefore has no lower bound that depends only on the numbers of gates and cells. Two gates on one pair already come arbitrarily close to a complete record, and on rays whose $N$ is a perfect square, $\lvert A\rvert\le\delta$ requires $\sqrt{nn'}\ge\tfrac{1}{9\delta}$. Among the $362$ rays with $n,n'\le400$, which form $131044$ pairs, only the pair above makes the right-hand side of the second formula equal to $1$. For $m=1,2,3$, exact computation on $300$, $300$ and $150$ random products respectively confirms the first inequality in every case. When $N$ is not a perfect square the approach is faster. For any rational ray, taking $z'=\bar z$ still gives $A=\tfrac{1+8\operatorname{Re}z}{9}=\tfrac{\sqrt N+8q_0}{9\sqrt N}$, and $(\sqrt N+8q_0)(\sqrt N-8q_0)=2q_1^2-63q_0^2$ is an integer, which we call $k$. Modulo $3$, $k$ can only be $0$ or $2$, so $k\ne1$; modulo $7$ it can only be $0$, $1$, $2$ or $4$, so $k\ne-1$; and $63q_0^2=2q_1^2$ has no nonzero integer solution, so $k\ne0$. Hence $\lvert k\rvert\ge2$ and $\lvert A\rvert=\tfrac{\lvert k\rvert}{9\sqrt N\,\lvert\sqrt N-8q_0\rvert}\ge\tfrac{2}{81N}$. The case $k=2$ occurs exactly when $q_0=\pm2t$, $q_1=\pm s$ and $s^2-126\,t^2=1$, and taking $q_0=-2t$, $9N\lvert A\rvert$ tends to $1$ along this family. Among the rays with $N\le3249$, the conjugate pair closest to zero is $q=(-5;28,-28,0)$ with $N=1593$ and $k=-7$. There $\lvert A\rvert^2=\tfrac{49}{81\cdot1593\,(\sqrt{1593}+40)^2}$, which lies between $\tfrac{49}{825811200}$ and $\tfrac{49}{805294953}$ and is about $5.9\times10^{-8}$, whereas the pair with $n=57$ above gives $\tfrac{1}{263169}$.

A lower bound remains when the two gates do not form a conjugate pair and $N$ and $N'$ need not be perfect squares. Write $B(z,z')=2+4z+4z'-zz'$, so that $A=zz'B(z,z')/9$, and put

$$
\Gamma=\bigl(4\bar\lambda\bar\lambda'+\lambda\lambda'-16\lambda\bar\lambda'-16\bar\lambda\lambda'\bigr)^2-1296\,NN'\ \in\ \mathbb{Z}[\sqrt{-2}].
$$

Substituting $z=\lambda/\sqrt N$ and $z'=\lambda'/\sqrt{N'}$ and expanding gives the polynomial identity

$$
N^2N'^2\,B(z,z')\,B(-z,z')\,B(z,-z')\,B(-z,-z')=\Gamma\,\lambda^2\lambda'^2 .
$$

The point $-z$ is also on a rational ray, the one obtained by replacing $q$ with $(-q_0;-q_1,q_1,0)$. As shown above, $B=0$ only at $z'=\bar z$ with $\operatorname{Re}z=-\tfrac18$, which is not on a rational ray. So all four factors are nonzero, $\Gamma$ is a nonzero element of $\mathbb{Z}[\sqrt{-2}]$, and $\lvert\Gamma\rvert\ge1$. Each $(\pm z)(\pm z')B(\pm z,\pm z')/9$ is the overlap amplitude of a pair of D gates and has modulus at most $1$, so each of the other three factors has modulus at most $9$. Since $\lvert\lambda\rvert^2=N$ and $\lvert\lambda'\rvert^2=N'$, this gives $\lvert B(z,z')\rvert\ge\tfrac{1}{729\,NN'}$ and

$$
\lvert A\rvert\ \ge\ \frac{1}{6561\,NN'} .
$$

The identity is checked by expansion in the four independent variables $\lambda,\bar\lambda,\lambda',\bar\lambda'$. In addition, $\Gamma\ne0$ is checked one by one on the $3920$ rays with $\lvert q_0\rvert,\lvert q_1\rvert\le40$, which form $1921780$ pairs up to an overall sign. The smallest $\lvert\Gamma\rvert^2$ is $85264$.

**When the register is not a perfect singlet.** Replace $R_0$ by any register state invariant under common rotations, normalized in the same way. Write $M=(1-2\langle S_{ab}\rangle)/3$ for the singlet content of the register pair $(a,b)$. It is $1$ for a singlet and $0$ for a maximally mixed pair. Two gates $D_a(z)\,D_b(z')$ give

$$
A=\frac{zz'\,[(2+z)(2+z')-2M(1-z)(1-z')]}{9},
$$

and for $M=1$ the bracket is $B(z,z')$. Two gates $g(-1)$ give $A=(1-8M)/9$, so $A=0$ exactly when $M=\tfrac18$. An unread comparison of one cell of a singlet pair with a maximally mixed cell halves $M$. After three such comparisons $M$ has taken the values $1,\tfrac12,\tfrac14,\tfrac18$, and the coherence factors left by two gates $g(-1)$ are $-\tfrac79,-\tfrac13,-\tfrac19,0$. In registers prepared from three singlet pairs by one Hurwitz gate, the values of $M$ that occur are only $-\tfrac13,0,\tfrac19,\tfrac29,\tfrac13,\tfrac49,\tfrac23,1$, without $\tfrac18$. The formula for general $z,z'$ and a general register is a manual derivation, and a program checks it exactly in $13800$ cases.

**Gate count.** Suppose the writing uses $L_D$ gates $g(-1)$ and the register uses $L_H$ further Hurwitz gates inside it, with $L=L_D+L_H$. Then $3^{L_D}9^{L_H}A$ is a nonzero element of $\mathbb{Z}[\sqrt{-2}]$, so $\lvert A\rvert\ge3^{-L_D}9^{-L_H}$, which refines the bound $\lvert A\rvert^2\ge81^{-L}$ above. For $L\ge2$ this gives $\lvert A\rvert\ge9^{-(L-1)}$. When $L_D\ge2$, the reason is $3^{-L_D}\ge9^{-(L_D-1)}$. When $L_D=1$, the register gates keep the total spin of the register at zero, so the reduced state of cell $a$ is maximally mixed, and the formula of the second step gives $A=-\tfrac13$ whatever the register state. When $L_D=0$ nothing is written and $\lvert A\rvert=1$. An exhaustive search over all gate words with three register pairs and $L\le5$ finds the smallest $\lvert A\rvert$ to be exactly $9^{-(L-1)}$. For $L=6,7,8$ an explicit gate word attains $9^{-(L-1)}$, and the replay checks only these three words. Whether the bound is attained for every $L$ is not proved.

**Integrality at $2$.** The gaps above are nonzero for one common reason: gates on rational rays preserve integrality at the prime ideals above $2$. A complete record needs $\lvert b\rvert^2=\tfrac12$, and CHSH reaches $2\sqrt2$ only with correlations $1/\sqrt2$. Neither is integral at the prime ideals above $2$. Written in lowest terms, the rotation matrix of an integer quaternion has odd denominators (this follows from [@thm-appe-quaternion-rotation-two-power-row] after this remark), so common gates preserve this integrality as well. Unread comparisons do not preserve it. In random samples each comparison loses at most one factor $2$, and the value $M=\tfrac18$ above comes from three comparisons. In the [replay](https://github.com/the-omega-institute/trureturing-experiments/tree/5eda9b35f18f3a520d478a9cc30bf587bcbde9e9/experiments/ch39-omega-research/replay/ch39-background-free-records) , `two_gate_bound.py` covers the two-gate bound, `medium_law.py` the singlet content, `gate_count.py` the gate count, and `two_adic.py` integrality at $2$.

**Classification.** The statements above are consequences of standard quantum mechanics applied to the three-cell model, so the model and standard quantum mechanics give the same numbers for the same construction. What they change is the shape of the last row of [@rem-ch39-world-operator-model-inputs]. If the record must be covariant under the continuous common gates, the readout basis and pinching rule reduce to one axis on the relational cell, and for a pair comparison this is the choice of pair. The strength is given by the complex number $z$ of a frame-independent gate. Neither the gate nor $z$ follows from the other inputs. Three cells have no second place to keep this record. With one more cell, the record is kept in the singlet of the other pair, and the strength is the $\sin^2\theta$ of the gate. For a frame-independent gate preserving $S_{12}$, the writing statistics and the channel on cells $(1,2)$ depend only on the angle $\theta$ and one partial exchange of that pair, and with real coefficients the generator of the gate can only be the sum of two chiralities. The two pairs' readings agree with certainty only if $\sin^2\theta=1$. Four chirality gates with continuous parameters already reach this value. Finite products of the mother model's gates on rational rays do not, and with Hurwitz gates alone, $L$ gates commuting with $S_{12}$ leave a gap of at least $9^{-L}$. The value is not reached either when the record is stored in the singlets of any number of pairs of cells and every writing gate commutes with $S_{12}$. With one gate per pair, $m$ pairs leave a gap of at least $9^{-m}$, and $m$ copies of $g(-1)$ attain it. The gap has no lower bound depending only on the number of gates: two gates $D_3(z)$ and $D_4(\bar z)$ copying to one pair, with $z$ on a rational ray of height $N$, leave $\lvert A\rvert\ge\tfrac{2}{81N}$, and $9N\lvert A\rvert$ tends to $1$ along one family of rays; two gates that do not form a conjugate pair leave $\lvert A\rvert\ge\tfrac{1}{6561\,NN'}$; so a positive lower bound exists only when the heights of the rays are bounded. Neither the class of gates nor whether the heights of the rays are bounded follows from the other inputs. The constructions on four or more cells use only the mother model's gates on each group of three cells and lie outside the reading by all order differences and the global trace with which [§30.11.3](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3) fixes three layers, so here the number of cells is an additional input. The fixed-basis pinching of Chapter 39 uses the computational basis. Among the Hurwitz gates it is covariant only under the gates of $Q_8$, and among the continuous common gates only under those that preserve the $Z$ axis. Frame-independent operations cannot obtain it from the seed. It is still specified by the choices listed in that row. [Exact construction and replay](https://github.com/the-omega-institute/trureturing-experiments/blob/a799b67342b8c741427260e263ce046aaec2b9b5/experiments/ch39-omega-research/replay/ch39-background-free-records/README.md)
:::

The step in [@rem-appe-background-free-records] that the rotation matrix of an integer quaternion is integral at $2$ is frozen in the pinned repository, in the following form. For integers $a,b,c,d$ write $N=a^2+b^2+c^2+d^2$, and let $R$ be the integer matrix

$$
R=\begin{pmatrix}
a^2+b^2-c^2-d^2 & 2(bc-ad) & 2(bd+ac)\\
2(bc+ad) & a^2-b^2+c^2-d^2 & 2(cd-ab)\\
2(bd-ac) & 2(cd+ab) & a^2-b^2-c^2+d^2
\end{pmatrix}.
$$

When $N\ne0$, $R/N$ is the matrix of the rotation $v\mapsto qvq^{-1}$ of the quaternion $q=a+bi+cj+dk$.

::: {.lemma #lem-appe-quaternion-norm-eight-even title="If 8 Divides a Sum of Four Squares, All Four Numbers Are Even" lean="D5/S3/Geometry/Rotations/QuaternionRotationTwoIntegrality.two_dvd_of_eight_dvd_normSq"}
Let $a,b,c,d$ be integers. If $8$ divides $a^2+b^2+c^2+d^2$, then $a,b,c,d$ are all even.
:::

::: proof
Squares of integers are $0$, $1$ or $4$ modulo $8$, and odd squares are $1$. If $4$ divides the sum, the four numbers have the same parity; if all four were odd, the sum would be $4$ modulo $8$, contradicting divisibility by $8$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-quaternion-rotation-two-power-row title="Each Row of the Rotation Numerators Carries the Same Power of 2 as N" lean="D5/S3/Geometry/Rotations/QuaternionRotationTwoIntegrality.two_pow_dvd_normSq_iff_row"}
Let $a,b,c,d$ be integers, with $N$ and $R$ as above. For every natural number $k$ and every row index $i\in\{1,2,3\}$, $2^k$ divides $N$ if and only if $2^k$ divides the three entries of row $i$ of $R$.
:::

::: proof
Forward direction: when $2$ or $4$ divides $N$, the nine entries are checked one by one. When $8$ divides $N$, [@lem-appe-quaternion-norm-eight-even] makes all four numbers even; halving them divides $N$ and every entry of $R$ by $4$, which reduces to a smaller $k$. Converse: the squares of the three entries of each row sum to $N^2$, so if $2^k$ divides the three entries of a row, then $2^{2k}$ divides $N^2$ and $2^k$ divides $N$. The full proof is checked by the Lean kernel.
:::

::: {.theorem #thm-appe-quaternion-rotation-two-power-col title="Each Column of the Rotation Numerators Carries the Same Power of 2 as N" lean="D5/S3/Geometry/Rotations/QuaternionRotationTwoIntegrality.two_pow_dvd_normSq_iff_col"}
Let $a,b,c,d$ be integers, with $N$ and $R$ as above. For every natural number $k$ and every column index $j\in\{1,2,3\}$, $2^k$ divides $N$ if and only if $2^k$ divides the three entries of column $j$ of $R$.
:::

::: proof
As for rows, with the converse using that the squares of the three entries of each column sum to $N^2$. The full proof is checked by the Lean kernel.
:::

One manual derivation follows. Let $2^k$ be the highest power of $2$ dividing $N$. By [@thm-appe-quaternion-rotation-two-power-row] every entry of $R$ is divisible by $2^k$, so for $q\ne0$ the entries of $R/N$ in lowest terms all have odd denominators. [@lem-appe-quaternion-norm-eight-even] also shows that $N$ is divisible by at most $4$ when the components are not all even. The same conclusion for primitive quaternions is Theorem 3.3 with Lemma 3.4 of Goswick, Kiss, Moussong and Simányi, "Sums of squares and orthogonal integral vectors", *J. Number Theory* **132**(1), 37–53, 2012, [10.1016/j.jnt.2011.07.001](https://doi.org/10.1016/j.jnt.2011.07.001) (numbering taken from the preprint arXiv:0806.3943v2, not checked against the journal version), and Proposition 3.2 of M. Baake, "Solution of the coincidence problem in dimensions $d\le4$", in R. V. Moody (ed.), *The Mathematics of Long-Range Aperiodic Order*, Kluwer, 1997, pp. 9–44, [10.1007/978-94-015-8784-6_2](https://doi.org/10.1007/978-94-015-8784-6_2): the denominator of $R(q)$ is the odd part of $\lvert q\rvert^2$. The two frozen theorems above hold for all integers $a,b,c,d$, primitive or not, and give the equivalence for powers of $2$ row by row and column by column.

::: {.remark #rem-appe-generator-reading-dictionary title="A Generator–Reading Dictionary Exists Exactly When the Center Contains a Right-Angle Comparison (Manual Derivation and Numerical Check)"}
**Manual derivation.** Call a real-linear bijection $\Phi:\operatorname{Skew}(\mathcal{A})\to\operatorname{Sa}(\mathcal{A})$ a **covariant dictionary** if $\Phi(uxu^*)=u\,\Phi(x)\,u^*$ for all $u\in U(\mathcal{A})$ and $x\in\operatorname{Skew}(\mathcal{A})$. The following are equivalent:

1. a covariant dictionary exists;
2. the center of $\mathcal{A}$ contains $J$ with $J^*=-J$ and $J^2=-\mathbf{1}$;
3. every $F_k=\mathbb{C}$;
4. in the center, the difference parts and the similarity parts have the same dimension.

When they hold, such $J$ are exactly $(\pm i\mathbf{1}_1,\dots,\pm i\mathbf{1}_m)$, $2^m$ of them, and $\Phi(x)=Jx$ is a covariant dictionary. For $\mathcal{A}=M_n(\mathbb{C})$ the covariant real-linear maps are exactly $\Phi(x)=J\bigl(\alpha x+\gamma\operatorname{tr}(x)\mathbf{1}\bigr)$ with $\alpha,\gamma\in\mathbb{R}$ and $\operatorname{tr}$ the complex trace; for $n\ge2$ such a map is bijective if and only if $\alpha\neq0$ and $\alpha+n\gamma\neq0$, and for $n=1$ if and only if $\alpha+\gamma\neq0$. For $m\ge2$ the dictionary is not unique: the central parts of different summands can be mixed by an arbitrary real-linear map.

Derivation. (a) The real span of $U(M_n(F))$ is $M_n(F)$: the span is closed under products and contains the diagonal matrices with unit entries of $F$ (these span all diagonal matrices) and the permutation matrices, and a permutation matrix times a diagonal matrix unit gives every $qE_{ij}$; in a direct sum, $(1,\dots,u_k,\dots,1)$ and $(-1,\dots,u_k,\dots,-1)$ average to $(0,\dots,u_k,\dots,0)$. So the elements commuting with every fair element are exactly the central ones. (b) The center of $M_n(F)$ is $Z(F)\mathbf{1}$, with $Z(\mathbb{R})=\mathbb{R}$, $Z(\mathbb{C})=\mathbb{C}$, $Z(\mathbb{H})=\mathbb{R}$; so the central similarity parts form an $m$-dimensional space, and the dimension of the central difference parts is the number of complex summands.

- **2⇒1.** If $J$ is central and $J^*=-J$, then $(Jx)^*=x^*J^*=xJ=Jx$, so $x\mapsto Jx$ sends difference parts to similarity parts, with inverse $y\mapsto-Jy$, and $J\,uxu^*=u\,Jx\,u^*$.
- **1⇒4.** By covariance, $\Phi(x)$ is fixed by every conjugation when $x$ is; the converse follows from injectivity. So $\Phi$ maps the two fixed subspaces onto each other, and by (a) these are the central parts.
- **4⇒3⇒2.** By (b), item 4 says that $m$ equals the number of complex summands; then take $J=(i\mathbf{1}_1,\dots,i\mathbf{1}_m)$. A central difference part has components in $i\mathbb{R}\mathbf{1}_k$, and $J^2=-\mathbf{1}$ forces each to be $\pm i$.
- **Covariant maps on $M_n(\mathbb{C})$.** Let $L(h)=\Phi(-Jh)$, a covariant map from $\operatorname{Sa}$ to itself. A real diagonal $D$ is fixed by the diagonal fair elements, so $L(D)$ commutes with all of them and is real diagonal; on real diagonals $L$ commutes with permutations, so $L(D)=\alpha D+\gamma\operatorname{tr}(D)\mathbf{1}$. Every $h$ is some $uDu^*$, hence $L(h)=\alpha h+\gamma\operatorname{tr}(h)\mathbf{1}$; $L$ multiplies the traceless part by $\alpha$ and $\mathbf{1}$ by $\alpha+n\gamma$.

**Numerical check (`NUM`).** Realizing each algebra as a real matrix algebra and writing the covariance condition with random fair elements and blockwise reflections, the solution space is $1$-dimensional for $M_1(\mathbb{C})$ and $2$-dimensional for $M_n(\mathbb{C})$, $n=2,3,4$, with invertible solutions; $M_n(\mathbb{R})$, $M_n(\mathbb{H})$ ($n\le4$), $\mathbb{R}\oplus\mathbb{C}$, $\mathbb{R}\oplus\mathbb{H}$, $M_2(\mathbb{R})\oplus\mathbb{H}$ and $M_3(\mathbb{R})\oplus\mathbb{H}\oplus\mathbb{H}$ have no invertible solution; for $\mathbb{C}\oplus\mathbb{C}$, $M_2(\mathbb{C})\oplus\mathbb{C}$ and $M_2(\mathbb{C})\oplus M_2(\mathbb{C})$ the solution space has dimension $4$, $5$ and $6$ and contains invertible solutions.
:::

So the "central complex structure" of `H7` can be restated (`MODEL`): **every difference part comes with a similarity reading, and this correspondence is linear, invertible and unchanged by a change of frame through a fair element.**

<a id="appe-operator-closure"></a>

In a single complex matrix block let $B$ be the commutant of the common gates and use the positive definite pairing $\langle a,b\rangle=\operatorname{Tr}(a^*b)/\dim H$. If all point pairings are real, the complex span of the points is the complexification of their real span. For $v,w$ in that real span, $\|v+iw\|^2=\|v\|^2+\|w\|^2$. Consequently real pairings of $v+iw$ with every point force $w=0$. This proves the converse in §39.4.4 and shows that the real feature rank equals the complex dimension of the point span. With a five-dimensional commutant, Laws (I) and (II), noncommutativity, chain connectedness, reading completeness, and spanning by the points give the hypotheses of the kernel-checked rank-five isomorphism. A reading-preserving extension in the same commutant that is a ternary comparison structure still has feature rank at most five, so the kernel-checked maximality theorem applies. [Rank-five isomorphism, Item 2](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#thm-ch39-axiom-omega-complete-rank-five-isomorphism) · [Maximality, Item 1](ch39-s27-self-contained-ternion-particle-and-no-exterior.md#thm-ch39-axiom-omega-quaternion-model-maximality)

| Space with common gates acting on each cell | Closure within the real point span | Points span the complex commutant | Complex commutant dimension | Feature rank |
| --- | --- | --- | ---: | ---: |
| Three two-level cells | Yes | Yes | 5 | 5 |
| Four two-level cells with the points below | Yes | No | 14 | 5 |
| Five two-level cells with the points below | No | Yes | 42 | 42 |

The four-cell total spins $2,1,0$ have multiplicities $1,3,2$. On their multiplicity spaces let the points act as $1,1\oplus x,x$, respectively, with $x$ a unit quaternion represented by a complex two-by-two matrix. The whole operator has eight identity dimensions and four copies of $x$, so the reading is $(1+t)/2$, with $t=\langle x,y\rangle$. A candidate in the point span with real readings has coordinates $(a,b)$. Nonnegativity and touching zero give $a=\|b\|$, and unit self-pairing gives $a^2+\|b\|^2=2$, so it is already a point. Let $P$ project onto the five-dimensional spin-$2$ space, and $Q$ onto the three dimensions of the spin-$1$ sector on which every point acts as the identity. The operator $3P-5Q$ is trace-orthogonal to every point and normalizes to a lawful zero-reading candidate. The four cells satisfy point closure and have extra commuting directions (manual derivation).

The five-cell total spins $5/2,3/2,1/2$ have multiplicities $1,4,5$. On these three multiplicity spaces let the points act by spins $0,3/2,2$, respectively. The matrix coefficients of the three inequivalent irreducibles are orthogonal, so the points span all $1+4^2+5^2=42$ dimensions of the commutant. The characters $U_3(t)=8t^3-4t$ and $U_4(t)=16t^4-12t^2+1$ give the normalized trace
$$
\kappa(x,y)=\frac{6+4U_3(t)+2U_4(t)}{32}=\frac{(1+t)^2(2t-1)^2}{4}.
$$
The point representation is faithful, so ternary transport inherits associativity, cancellation and noncommutativity from the unit quaternions. This real Gram kernel is bi-invariant, attains zero, and attains one only at $t=1$. Continuity gives chain connectedness, and compactness with separation gives reading completeness. Take $x=(1+\sqrt3\,i)/2$ and $y=\bar x$. Both read zero against the identity point and their mutual reading is $1/4$. Writing their operators as $g(x),g(y)$, the candidate $(g(x)+g(y))/\sqrt{5/2}$ has unit self-pairing, nonnegative readings and a zero reading. Its scalar on the trivial multiplicity block is $2/\sqrt{5/2}$, which excludes it from the unitary point set. Both examples are cell composites and each fails a different closure condition (manual derivation).

For a direct sum of two copies of the three-cell world, keep the diagonal points $(g_3(x),g_3(x))$ with $g_3(x)=I_4\oplus(I_2\otimes x)$ and take the normalized trace in each block. Closure can still hold. The two components of a candidate must read zero against the same old point. A normalized three-cell candidate with nonnegative readings and a zero against that point is its unique antipode, so the two components agree. The complex span of the points is the diagonal copy, while the full commutant is the direct sum of the two copies. With center-valued readings, an extra hypothesis is therefore needed to infer spanning of the full commutant from closure.

<a id="appe-private-factors"></a>

**Private factors with arbitrary common gates (manual derivation).** In the normalized-trace model above, take the common gates to form a given group. A factor $K$ is private if $H=H_0\otimes K$ with $\dim K>1$, every point has the form $p\otimes I_K$, and every common gate has the form $g\otimes h$. Point closure requires every lawful candidate in the real point span to be a point. Transformation closure requires the complex point span to equal the commutant of the common gates. In the first three rows the common gates act by left translations on each cell. The last row lets the gates act independently on the extra factor.

| Operator model | Point closure | Transformation closure | No private factor |
| --- | --- | --- | --- |
| Three two-level cells | Yes | Yes | Yes |
| Five-cell model above | No | Yes | Yes |
| Two spin-$1/2$ cells and one spin-$1$ cell | Yes | No | Yes |
| Three two-level cells with a $d>1$ dimensional factor and $U(d)$ in the gates | Yes | Yes | No |

In the third row, the total-spin $0,1,2$ sectors have dimensions $1,6,5$. A point acts by $x\in\mathrm{Sp}(1)$ on the multiplicity space of spin $1$, and by the identity in the other two sectors. The reading is again $(1+t)/2$, with the same point closure as for three two-level cells. The complex point span has dimension $5$, while the commutant is the six-dimensional algebra $\mathbb C\oplus M_2(\mathbb C)\oplus\mathbb C$. Its extra dimension distinguishes the two sectors on which every point acts as the identity. [Whole-space trace example](ch30-s11-lmax-three-halting-prime-gap-and-klein-throat-renormalization.md#sec-ch30-11-3)

To rule out private factors in the first three rows, use both the points and the gates. If the points act trivially on $K$, the multiplicity of every irreducible point representation is divisible by $\dim K$. The cellwise left translations are a representation of $\mathrm{SU}(2)$. If they act as products on the two factors, the projective factor actions lift through the covering $\mathrm{SU}(n)\to\mathrm{PU}(n)$ because $\mathrm{SU}(2)$ is simply connected. The spin-$1/2$ point representation in the three-cell row and the spin-$2$ point representation in the five-cell row each have multiplicity $2$, giving $\dim K=2$. On the sector where the points act trivially, the gates act irreducibly in dimensions four and six respectively. By angular-momentum addition, a tensor product of two $\mathrm{SU}(2)$ representations of dimension greater than one is reducible. In the third row the spin-$1/2$ point representation has multiplicity $3$, so $\dim K=3$ and the entire spin-$1$ action of the gates on that multiplicity space must come from $K$. The sector where the points act trivially has spins $0$ and $2$. A product of spin $1$ and a two-dimensional representation instead has spins $1/2$ and $3/2$, or two copies of spin $1$. [Model convention for reference points and backgrounds](ch39-s24-axiom-omega-origin-free-ternary-comparison-closure.md#sec-ch39-24-2)

In the last row the points are $p\otimes I_K$ and the common gates are $g\otimes h$, with $g$ a cellwise left translation and $h$ ranging over $U(d)$. By Schur's lemma the new commutant is $G_0'\otimes I_K$, where $G_0$ is the original three-cell gate group. The normalization cancels the dimension of the extra factor, preserving all point readings and both closures. With gates $g\otimes I_K$ alone, the commutant would have dimension $5d^2$. With arbitrary common gates, each condition can fail while the other two hold. [Zero readings in Level 4](ch39-s27-self-contained-ternion-particle-and-no-exterior.md#sec-ch39-27-4)

::: {.remark #rem-appe-dictionary-independence title="The Dictionary Does Not Follow from Clauses I–IV and Positivity, and It Gives the Complex Carrier of H4 (Manual Derivation and Literature)"}
**Manual derivation.**

1. **Models satisfying every clause without a dictionary.** For $F=\mathbb{R}$ or $\mathbb{H}$ take $X=U(M_n(F))$ (that is, $\mathrm{O}(n)$ or $\mathrm{Sp}(n)$), $\mathcal{A}=M_n(F)$ and $\mathrm{CMP}(x,y)=x^*y$. Clause II: $\mathrm{CMP}(x,y)^*=y^*x=\mathrm{CMP}(y,x)$; Clause III: $x^*y\,y^*x=\mathbf{1}$; Clause IV: $x^*y\,y^*z=x^*z$; Clause I: $\mathrm{CMP}(x,\mathbf{1})=\mathrm{CMP}(y,\mathbf{1})$ already gives $x=y$. Positivity: $\operatorname{Re}\operatorname{tr}(a^*a)=\sum_{i,j}\lvert a_{ij}\rvert^2$, so $a^*a=-t\mathbf{1}$ ($t\ge0$) forces $-tn\ge0$, $t=0$ and $a=0$. By [@rem-appe-generator-reading-dictionary] these models have no covariant dictionary.
2. **It is not "the count multiplies".** The commutative algebra $\mathbb{R}^n$ ($d=0$ in [@rem-appe-tomography-count]) has a multiplicative count, but $\operatorname{Skew}=0$ and there is no dictionary. Only within single matrix algebras ($n\ge2$) do the three conditions (the count multiplies, the two parts have equal dimension, a covariant dictionary exists) all select the complex numbers.
3. **Complex carrier.** Let the center of $\mathcal{A}$ contain $J$ with $J^*=-J$ and $J^2=-\mathbf{1}$, and let $\pi$ be a unital $*$-representation of $\mathcal{A}$ on a finite-dimensional real inner-product space $V$ ($\pi(a^*)=\pi(a)^{\mathsf T}$). Then $R=\pi(J)$ satisfies $R^{\mathsf T}=-R$ and $R^2=-I$ and commutes with every $\pi(a)$; so $V$ becomes a complex vector space with $R$ as $i$, $\pi(\mathcal{A})$ acts complex-linearly, and $(\det R)^2=(-1)^{\dim V}$ forces $\dim V$ to be even. This is the even real dimension and complex carrier of [@rem-appe-arithmetic-chain], item 3.
4. **The sign of $J$.** On each summand $J$ is fixed only up to sign: entrywise complex conjugation of $M_n(\mathbb{C})$ is a $*$-automorphism exchanging $i\mathbf{1}$ and $-i\mathbf{1}$. Item 5 of [@rem-appe-real-realizability-return-phase] uses the same complex conjugation: it keeps the pairwise similarity readings and changes the sign of $D$.

**Literature result.** Stueckelberg (1960, *Helv. Phys. Acta* 33, 727) argued from the uncertainty relations that quantum theory on a real Hilbert space must carry a complex structure commuting with every observable, which makes it equivalent to complex quantum theory; Moretti and Oppio obtain from Poincaré symmetry a complex structure that commutes with every observable and is unique up to sign (2017, *Rev. Math. Phys.* 29, 1750021; the quaternionic case in 2019, same journal 31, 1950013). In general probabilistic theories, the three postulates of Barnum, Müller and Ududec (2014, *New J. Phys.* 16, 123029) leave candidates that include real, complex and quaternionic quantum theory, and adding "observability of energy" leaves only complex quantum theory. That finite-dimensional real $C^*$-algebras are, up to $*$-isomorphism, exactly the direct sums above is a classical result; this remark uses only the given direct sums and does not depend on it. The network experiments that separate real from complex quantum theory (Renou et al. 2021, *Nature* 600, 625; Chen et al. 2022 and Li et al. 2022, *Phys. Rev. Lett.* 128, 040403 and 040402) compare real and complex tensor-product composition in networks with independent sources, see [Appendix D](appendix-d.md); they say nothing about a dictionary on a single system.
:::

The exchange sector has an exact place in configuration space. Two identical objects in $\mathbb{R}^d$, with the center of mass removed, are described by the relative vector $r\neq0$, with $r$ and $-r$ regarded as the same configuration.

::: {.remark #rem-appe-exchange-configuration-space title="The Exchange Loop Is Not Filled by Triangles: Configuration Space Leaves Only a Sign (Manual Derivation and Literature)"}
**Manual derivation.** Let $P_d=(\mathbb{R}^d\setminus\{0\})/\{r\sim-r\}$. The map $r\mapsto r/\lvert r\rvert$ is compatible with the antipodal map and deformation-retracts $P_d$ onto $S^{d-1}/\{\pm1\}=\mathbb{RP}^{d-1}$.

1. $d=1$: $P_1\cong(0,\infty)$ (take $\lvert r\rvert$), which is contractible; there is no exchange path without collision.
2. $d=2$: $\mathbb{RP}^1\cong S^1$ (angle doubling), with fundamental group $\mathbb{Z}$ generated by the half turn $\varphi\in[0,\pi]$; the one-dimensional unitary characters are $e^{i\alpha}$ with arbitrary $\alpha$.
3. $d\ge3$: $S^{d-1}$ is simply connected and the antipodal map has no fixed point, so $S^{d-1}\to\mathbb{RP}^{d-1}$ is the two-sheeted universal cover and the fundamental group is $\mathbb{Z}/2$. The exchange loop ($r$ moving along half a great circle to $-r$) lifts to a path that does not close, so it is the nontrivial element; doing it twice is a whole great circle, contractible in $S^{d-1}$. A one-dimensional unitary character satisfies $\chi^2=1$, so only $\pm1$ remain.

In the language of [@rem-appe-triangle-simple-connectivity] (`MODEL`): a $\mathrm{U}(1)$-valued comparison transported along paths is flat if it is trivial around every contractible loop; for $d\ge3$ the exchange loop is not contractible and is not filled by triangles, and flatness leaves its value $\pm1$ undetermined. This is the configuration-space form of "Clause I removes labels and does not choose a sector" ([@rem-appe-swap-sagitta]).

**Literature result.** That path-integral weights of identical particles form a one-dimensional representation of the fundamental group is due to Laidlaw–DeWitt (1971, *Phys. Rev. D* 3, 1375); arbitrary phases in two dimensions are due to Leinaas–Myrheim (1977, *Nuovo Cimento B* 37, 1). The fundamental group of $\mathbb{RP}^{d-1}$ is a standard covering-space computation. For three or more objects with $d\ge3$ the fundamental group is the symmetric group $S_N$, which also has higher-dimensional irreducible representations (parastatistics); this remark does not treat them.
:::

Can a construction select the sign? The following redoes a classical construction and shows at which step $(-1)^{2S}$ appears.

::: {.example #ex-appe-berry-robbins-transport title="A Transported Basis for Two Spins S: Where the Exchange Sign Appears (Manual Derivation and Numerical Check)"}
**Manual derivation.** Use Schwinger's representation: spin $S$ of object 1 uses $2S$ quanta in two oscillators $a_1,a_2$, and object 2 uses $2S$ quanta in $b_1,b_2$. On the space of $N=4S$ quanta in the four oscillators define the generators of the exchange $\mathrm{SU}(2)$:

$$
K_x=\frac12\sum_{i}\bigl(a_i^\dagger b_i+b_i^\dagger a_i\bigr),\qquad K_y=-\frac{i}{2}\sum_{i}\bigl(a_i^\dagger b_i-b_i^\dagger a_i\bigr),\qquad K_z=\frac12\sum_{i}\bigl(a_i^\dagger a_i-b_i^\dagger b_i\bigr).
$$

The physical two-spin space $\mathcal{P}$ is the part with $K_z=0$, of dimension $(2S+1)^2$. Let $E$ be the exchange $a_i\leftrightarrow b_i$, that is, the swap of the two spins.

1. **A rotation by $\pi$ is the swap times a number.** On each doublet $(a_i^\dagger,b_i^\dagger)$, $K_x$ acts as $\frac12\sigma_x$ and $e^{-i\pi\sigma_x/2}=-i\sigma_x$: every creation operator is swapped and multiplied by $-i$. So on $N$ quanta $e^{-i\pi K_x}=(-i)^NE$, and for $N=4S$ the number is $(-1)^{2S}$.
2. **Transported basis.** For $r=(\theta,\varphi)\in S^2$ put $n_\varphi=(-\sin\varphi,\cos\varphi,0)$, $U(r)=\exp(-i\theta\,n_\varphi\cdot K)$ and $\lvert M(r)\rangle=U(r)\lvert M\rangle$ for $\lvert M\rangle\in\mathcal{P}$. At $\theta=\pi$ the angle $\varphi$ is undetermined, but $U(r)\lvert M\rangle=e^{-i\gamma K_z}e^{-i\pi K_x}\lvert M\rangle$ with $\gamma=\varphi+\frac\pi2$, $e^{-i\pi K_x}\lvert M\rangle\in\mathcal{P}$, and rotations about $K_z$ act as the identity on $\mathcal{P}$; so $\lvert M(r)\rangle$ depends only on $r$.
3. **Exchange property.** $-r=(\pi-\theta,\varphi+\pi)$ and $n_{\varphi+\pi}=-n_\varphi$, so $U(r)^{-1}U(-r)=\exp(i\pi\,n_\varphi\cdot K)=e^{-i\gamma K_z}e^{i\pi K_x}e^{i\gamma K_z}$. On $\mathcal{P}$ both $K_z$ factors are the identity and $e^{i\pi K_x}=i^NE$, hence

   $$
   \lvert M(-r)\rangle=(-1)^{2S}\,\lvert EM(r)\rangle .
   $$

4. **Parallel transport.** $U^{-1}dU$ lies in $i\operatorname{span}\{K_x,K_y,K_z\}$; $K_x$ and $K_y$ change $K_z$ by $\pm1$, and $K_z$ vanishes on $\mathcal{P}$, so $\langle M'(r)\rvert d\lvert M(r)\rangle=0$.
5. **Single-valuedness gives the sign.** With $\Psi(r)=\sum_M\psi_M(r)\lvert M(r)\rangle$ and the requirement $\Psi(-r)=\Psi(r)$, one gets $\psi_{EM}(-r)=(-1)^{2S}\psi_M(r)$.

Two points need care. First, for $r\neq\pm\hat z$ the vectors $\lvert M(r)\rangle$ are in general not in $\mathcal{P}$: they live in the larger space of $4S$ quanta in four oscillators. Second, the factor $-i\sigma_x$ on each quantum squares to $-\mathbf{1}$, so it is a right-angle rotor, and the sign is the product of $4S$ such factors. It is not the half comparison $r(u)$ of [@rem-appe-half-comparison-holonomy]: $r(u)$ is defined only for similarity readings $s>-1$, and the similarity reading of $-\mathbf{1}$ is $-1$. The number $(-1)^{2S}$ equals the sign $e^{-2\pi iS_z}=(-1)^{2S}$ of a $2\pi$ rotation of one spin $S$; the construction does not derive this equality from anything else.

**Numerical check (`NUM`).** For $S=\frac12,1,\frac32$ ($N=2,4,6$): $\lVert e^{-i\pi K_x}-(-i)^NE\rVert_{\max}\le7\times10^{-16}$; on $200$ random directions the residual of item 3 is $\le1.3\times10^{-15}$, while the opposite sign leaves a residual $\ge0.9$; the central-difference residual of item 4 is $\le6\times10^{-10}$.
:::

::: {.remark #rem-appe-spin-statistics-inputs title="The Transported Basis Does Not Choose the Sign; Spin–Statistics Remains an Input (Literature Result, Not Formalized in This Book)"}
**Literature result, not formalized in this book.** [@ex-appe-berry-robbins-transport] is the construction of Berry–Robbins (1997, *Proc. R. Soc. Lond. A* 453, 1771): the axis of the exchange rotation is $e_3\times r$, the rotation acts on the larger space of the Schwinger representation, and it gives the exchange rule $\lvert M(-r)\rangle=(-1)^{2S}\lvert EM(r)\rangle$ together with the parallel-transport condition (the comparison here relies on the account of Papadopoulos and Reyes-Lega 2010, *Found. Phys.* 40, 829). Berry and Robbins (2000, *J. Phys. A* 33, L207) describe constructions that meet all their earlier requirements but give the opposite exchange sign, for instance replacing commutators by anticommutators in the Schwinger representation, and suggest why these might be unacceptable. Redoing item 1 of [@ex-appe-berry-robbins-transport] with fermionic oscillators for $S=\frac12$ gives $e^{-i\pi K_x}a_i^\dagger b_j^\dagger\lvert0\rangle=+a_j^\dagger b_i^\dagger\lvert0\rangle$, so the exchange rule has sign $+1$ (`NUM`). The single-valuedness requirement $\Psi(-r)=\Psi(r)$ in the form advocated by Berry and Robbins has itself been questioned (Reyes-Lega 2011, *J. Phys. A* 44, 325308). The connection between spin and statistics comes from relativistic local quantum field theory: Fierz (1939), Pauli (1940, *Phys. Rev.* 58, 716), Lüders–Zumino (1958, *Phys. Rev.* 110, 1450), Burgoyne (1958, *Nuovo Cimento* 8, 607). The comparison axiom does not derive it.
:::

So the exchange input now has an exact shape: for $d\ge3$ the exchange loop can carry only $\pm1$, and flat comparison does not choose between them; the Schwinger transported basis writes the sign as a product of $4S$ right-angle rotors, while constructions of the same kind also give the opposite sign.

Last, the valuation. E.8.1.1 characterizes the elliptic row by "integer powers are bounded" ([@rem-appe-bounded-recurrence]); the Ostrowski bifurcation has a criterion of the same form.

::: {.remark #rem-appe-bounded-integers-ultrametric title="Bounded Integer Multiples Exactly When Ultrametric: A Two-Row Table of Valuations (Manual Derivation and Literature)"}
**Manual derivation.** Let $\lvert\cdot\rvert$ be an absolute value on a field $K$ (multiplicative, satisfying the triangle inequality, zero only at $0$). The following are equivalent:

1. $\{\lvert n\cdot1\rvert:n\in\mathbb{Z}\}$ is bounded;
2. $\lvert n\cdot1\rvert\le1$ for every integer $n$;
3. the strong triangle inequality $\lvert x+y\rvert\le\max(\lvert x\rvert,\lvert y\rvert)$ holds for all $x,y$.

Derivation: 3⇒2 by induction on $n$, $\lvert n+1\rvert\le\max(\lvert n\rvert,1)$, together with $\lvert-1\rvert=1$. 2⇒1 is clear. 1⇒2: $\lvert n\rvert^k=\lvert n^k\rvert$ is bounded in $k$, which forces $\lvert n\rvert\le1$. 2⇒3: by the binomial expansion and item 2, $\lvert x+y\rvert^k\le\sum_{j=0}^{k}\lvert\binom kj\rvert\,\lvert x\rvert^j\lvert y\rvert^{k-j}\le(k+1)\max(\lvert x\rvert,\lvert y\rvert)^k$; take $k$-th roots and let $k\to\infty$.

Under the strong triangle inequality, if $\lvert x\rvert>\lvert y\rvert$, then $\lvert x+y\rvert\le\lvert x\rvert$, and $\lvert x\rvert\le\max(\lvert x+y\rvert,\lvert y\rvert)$ forces $\lvert x\rvert\le\lvert x+y\rvert$, so $\lvert x+y\rvert=\lvert x\rvert$. Hence in a triangle with sides $x-y$, $y-z$, $x-z$ the two longest sides are equal.

| Absolute values of integers | Triangle inequality | Nontrivial absolute values on $\mathbb{Q}$ |
| :--- | :--- | :--- |
| bounded ($\le1$) | strong; every triangle is isosceles | equivalent to some $\lvert\cdot\rvert_p$ |
| unbounded | ordinary | equivalent to $\lvert\cdot\rvert_\infty$ |

What this shares with [@rem-appe-bounded-recurrence] is only the form of the criterion: there, the difference part of a comparison satisfies the positivity condition exactly when its integer powers are bounded; here, an absolute value is ultrametric exactly when, for every integer, the absolute values of its powers are bounded. Three things differ. Multiplicativity makes $\lvert n^k\rvert=\lvert n\rvert^k$ either bounded or exponentially growing, so nothing corresponds to the linear growth of the parabolic row. On $\mathbb{Q}$, in the unbounded row the positive integers grow like a power, $\lvert n\rvert=n^\alpha$ with $0<\alpha\le1$. And the bounded row gives $\mathbb{Q}_p$, while the elliptic rotations of E.8.1.1 and $\mathbb{C}$ sit over the unbounded, archimedean row. So the two tables share the criterion, not an object.

**Literature result.** The equivalence 1⇔2⇔3 is classical; its part 2⇔3 (with $n$ ranging over the natural numbers) is `isUltrametricDist_iff_forall_norm_natCast_le_one` in Mathlib, for normed division rings (not frozen in the upstream library). The last column of the table comes from the frozen theorem [`rational_absolute_value_classification`](lean:D5/S3/Arith/AbsoluteValues/OstrowskiClassification.rational_absolute_value_classification) ([@thm-ch36-ostrowski-padic-ball-and-blind-spot]; Ostrowski 1916, *Acta Math.* 41, 271): a nontrivial absolute value on $\mathbb{Q}$ is equivalent to $\lvert\cdot\rvert_\infty$ or to exactly one $\lvert\cdot\rvert_p$; the former is unbounded on the integers, the latter is at most $1$ there, and equivalence preserves boundedness. The form $\lvert n\rvert=n^\alpha$ of the unbounded row is the classical statement of the same classification. The standard absolute values of both rows satisfy the product formula $\lvert x\rvert_\infty\prod_p\lvert x\rvert_p=1$ ($x\in\mathbb{Q}$, $x\neq0$), the frozen theorem [`rational_padic_product_formula`](lean:D5/S3/Factorization/Embeddings/RationalPadicProductFormula.rational_padic_product_formula) ([@thm-ch36-crt-and-adelic-product-formula]).
:::

None of the three reduces the number of inputs: real and quaternionic matrix algebras satisfy Clauses I–IV and the positivity condition without a dictionary; both characters of the exchange loop are compatible with flatness; both rows of valuations are given by the frozen classification, and the clauses on comparison do not choose between them.

## E.8.3.6 What Changes in the Ledger {#sec-appe-reduced-ledger}

::: {.remark #rem-appe-reduced-ledger title="The Ledger after E.8 (Supplement to [@rem-appe-master-audit-table])"}
**Supplementary audit (`MODEL` + `manual derivation`; the theorem boxes correspond to frozen theorems).** The table lists only the entries that change. For `H1` the processing mechanism is that of [@rem-appe-master-audit-table].

| Entry | Original treatment | Treatment in E.8 | Basis |
| :--- | :--- | :--- | :--- |
| `H2` positive self-pairing | explicit Layer-1 calibration | follows from Clause IV | [@rem-appe-anchoring-consequences], item 1 |
| `H2` elliptic negative square | `T3` bifurcation | follows from the positivity condition when the similarity readings are real scalars; in that case the positivity condition for the difference part of each comparison is equivalent to boundedness of its integer powers; fails otherwise; when readings are given by states (on a real algebra, states compatible with the involution) and at least one state exists, the positivity condition is equivalent to the absence of nonzero elements of square zero, and this part (which excludes the parabolic branch) cannot be derived from any condition on readings by states | [@rem-appe-involution-positivity], [@rem-appe-bounded-recurrence], [@rem-appe-positivity-invisible-part] |
| `H2` Gram positivity for any number of points | explicit Layer-1 condition | follows from Clause IV plus a positive functional, with the converse; for scalar similarity it follows from Clause IV plus the positivity condition; for scalar similarity with an opposite for every object it is equivalent to every ensemble having a nonnegative averaged similarity with itself, and without opposites this is not enough; an explicit lower bound away from flatness | [@thm-appe-chordal-gain-potential], [@rem-appe-gram-from-flatness], [@rem-appe-ensemble-positivity], [@rem-appe-near-flat-gram-bound] |
| `H3` parallelogram polarization | `T2` condition | the chord distance comes from the GNS inner product of a positive functional, so the input "inner product" becomes "positive reading"; completion remains `T1` | [@rem-appe-gram-from-flatness], item 2 |
| `H4` the orthogonal residual never runs dry | `T2/T4` input | for one time-homogeneous object: the rank of the sampled table equals the number of levels the sampling sees, and the residual never runs dry exactly when infinitely many levels are seen; an orbit with finitely many levels comes back, a ray sagitta that stays above a threshold throughout a finite window bounds the dimension from below, and one that stays away from zero after some time implies that the orbit space is infinite-dimensional; still an input | [@thm-appe-prony-hankel-rank], [@rem-appe-orbit-rank-and-recurrence] |
| `H4` complex carrier $R^2=-I$ | `T3` parity of the carrier dimension | if the center contains $J$ with $J^*=-J$ and $J^2=-\mathbf{1}$, then on every unital $*$-representation the image of $J$ is skew, squares to $-I$ and commutes with everything, and the carrier has even real dimension; the central complex structure itself remains an input (see `H7`) | [@rem-appe-dictionary-independence], item 3 |
| `H4` Ostrowski choice of valuation | `T3` bifurcation | a two-row criterion: an absolute value is bounded on the integers exactly when it satisfies the strong triangle inequality (then every triangle is isosceles); on $\mathbb{Q}$, by the frozen classification, the bounded row is equivalent to some $\lvert\cdot\rvert_p$ and the unbounded row to $\lvert\cdot\rvert_\infty$; same form as the boundedness criterion of E.8.1.1, but with no third row corresponding to the parabolic one, and the bounded row is not the row of the elliptic rotations; which row is chosen remains an input | [@rem-appe-bounded-integers-ultrametric], [@thm-ch36-ostrowski-padic-ball-and-blind-spot] |
| `H5` Born weight | `T2` additivity condition | only for rules that depend on pairwise comparison alone: for $d\ge3$, boundedness, normalization on every orthonormal basis and $f(1)=1$ already give the Born rule; for $d=2$ and continuous rules, full effect additivity can be replaced by "antipodal normalization, $f(1)=1$ and minimal tomographic rank", or, without continuity, by ensemble extensionality (read as Clause I applied to ensembles under `MODEL`); still a `T2` input | [@rem-appe-born-zonal-minimal-rank], [@rem-appe-ensemble-extensionality-born] |
| `H8` Lorentz signature | `T3` bifurcation | uses the same three-way table as `H2` but selects another row for comparisons between observers: in the $1+1$-dimensional observer model (with linearity of coordinate changes as an input), Clause III, antisymmetric velocity readings and one law give a family with one constant $K$ whose sign is the row of the sagitta table; the time-order condition (repeating the same comparison never reverses the order in time) excludes the elliptic row, and "the difference part is not square-zero" then excludes the parabolic row; for a single comparison the positivity condition and the time-order condition cannot both hold; the step from null cone to quadratic form is carried by a frozen proposition | [@rem-appe-frame-change-family], [@rem-appe-time-order-repetition], [@prop-appe-chebyshev-positivity-threshold], [@rem-appe-rotor-boost-coexistence], [@rem-appe-causal-order-linearity], [@prop-null-cone-rigidity] |
| `H8` projective holonomy of Layer 1 | native to Layer 1 | closed form in $\mathcal{Cl}_{3,0}$ as the three-point holonomy of the half comparison; in the Pauli-matrix model the product formula and the return phase are frozen | [@rem-appe-half-comparison-holonomy], [@thm-appe-bloch-triangle-return-phase] |
| `H8` entropy gain under unit-preserving pinching | `T2` condition | the purity drops by exactly the discarded coherence mass $c$; the entropy gain equals a relative entropy, and $\Delta S\ge\frac12\lVert\rho-\mathcal{P}(\rho)\rVert_1^2\ge c$; the exact range of $\Delta S$ at fixed $c$ on a qubit; the known general upper bounds are of the order of $\sqrt{c}$ (the $\ell_1$ bound for rank-one basis pinching is frozen), and no upper bound linear in $c$ exists; "coarse-graining is a unit-preserving pinching" remains an input | [@rem-appe-pinching-exact-identities], [@rem-appe-pinching-entropy-lower], [@prop-appe-l1-coherence-bound], [@rem-appe-pinching-entropy-upper] |
| `H6` two-sided invertibility | `T2` condition | the defect of one-sided fairness is a projection, and the unilateral shift as a comparison value violates Clause III; it can nevertheless arise as the induced evolution in a model satisfying Clauses I–IV and the positivity condition, even when the algebra carries a faithful trace; past completeness or a finite-dimensional state space is each sufficient | [@rem-appe-one-sided-fairness], [@ex-appe-bilateral-shift-model] |
| `H6` strong continuity | `T2` condition | for a time-homogeneous family, equivalent to continuity of the sagitta reading at zero; measurability alone is not enough; in finite dimension this connects with [@thm-calibrated-unitary-group] | [@rem-appe-sagitta-continuity] |
| `H6` generator | `T4` input $H$ | the chord rate tends to $-iH$ and the sagitta rate to $H^2/2$, with explicit errors; finite-step speed bounds; on the space spanned by an orbit, the record of the orbit in both channels determines $H$ up to unitary equivalence, while similarity readings alone or Born weights alone do not (two-level and three-level counterexamples); the choice of orbit and the action of $H$ outside it remain inputs | [@rem-appe-generator-chord-sagitta], [@rem-appe-orbit-record-channels] |
| `H6` Lüders conditioning | `T2` condition | the Lüders state is the state of largest fidelity among those certain to pass the test, and it is unique; the trace norm and the Hilbert–Schmidt distance among trace-one states do not give the Lüders state; the reading used remains an input | [@rem-appe-luders-nearest] |
| `H7` local tomography and exchange statistics | `T2` + `T3` | parameter count $K_d(ab)-K_d(a)K_d(b)=\frac{d(2-d)}4a(a-1)b(b-1)$; the swap is a fair involution with sagitta $0$ and $2$, and Clause I removes labels without choosing a sector; whether a given family of objects needs complex amplitudes, keeping its Gram matrix up to phases: when comparable triangles fill every cycle, exactly when some three-point Bargmann product is not real (frozen when one object is non-orthogonal to every other one), and on a qubit exactly when the Bloch vectors do not lie in one plane through the center; in finite direct sums of $M_n(\mathbb{R})$, $M_n(\mathbb{C})$ and $M_n(\mathbb{H})$ a central complex structure is equivalent to a covariant generator–reading dictionary (a real-linear bijection from difference parts to similarity parts that commutes with changes of frame by fair elements), which does not follow from Clauses I–IV and the positivity condition; for $d\ge3$ the exchange loop admits only the two characters $\pm1$, flat comparison does not choose between them, and the Schwinger transported basis writes the sign as a product of $4S$ right-angle rotors, while constructions of the same kind also give the opposite sign; under Clauses I–IV and positivity, the central complex structure and exchange sector each require an input. In the finite single-block three-cell model, the mother-model points span the full commutant and the common gates act factor by factor. These hypotheses select complex scalars | [@rem-appe-tomography-count], [@rem-appe-swap-sagitta], [@rem-appe-real-realizability-return-phase], [@prop-appe-real-rephasing-star], [@rem-appe-generator-reading-dictionary], [@rem-appe-dictionary-independence], [@rem-appe-exchange-configuration-space], [@ex-appe-berry-robbins-transport], [@rem-appe-spin-statistics-inputs], [@rem-appe-three-cell-scalar-contrasts] |
| `H9` continuum path integral and stationary action | `T4` input | for a quadratic action the $N$-step sliced product equals the contribution of the stationary path exactly at every finite $N$ (prefactor and Maslov phase included); for the oscillator the error is an explicit $O(N^{-2})$, and the time step has to lie in the elliptic row of the sagitta table; for general actions only explicit one-dimensional cancellation bounds remain; at fixed $\hbar$ the continuum limit at the level of operators is given by the Trotter–Nelson theorem and needs no path measure (no such complex measure of bounded variation exists); convergence of time slicing and stationary phase in large dimension for non-quadratic potentials are literature results; interacting field theory remains `OPEN` | [@rem-appe-oscillator-time-slicing], [@ex-appe-time-step-trichotomy], [@rem-appe-oscillatory-cancellation-bounds], [@rem-appe-path-integral-remaining-inputs] |

The two new inputs are Clause IV ([@def-appe-third-point-redundancy]) and the positivity condition ([@rem-appe-involution-positivity]); when readings are given by states and at least one state exists, the latter is equivalent to the absence of nonzero elements of square zero, and this part is invisible to every reading by a state ([@rem-appe-positivity-invisible-part]); when the similarity readings are not real scalars, positive semidefiniteness of the table needs a positive functional in addition. Clause IV need not hold for all triples: it is enough that comparable triangles fill every cycle, and over all groups this is exactly the condition that is enough ([@rem-appe-triangle-simple-connectivity]). Clause IV excludes every holonomy of full comparisons, so it describes the flat skeleton of Layer 1. A Layer-2 connection with genuine curvature has to give it up, and then [@thm-appe-chordal-gain-potential-stability], [@thm-appe-chordal-uniform-gain-potential] and [@rem-appe-near-flat-gram-bound] state the price of the deviation.

E.8.2.2 and E.8.2.3 add no clause: each of the invertibility and continuity items of `H6` gets a sufficient condition stated in terms of objects and readings (past completeness; continuity of the sagitta reading at zero), conditioning is recast as an optimization principle, and `H7` gets a one-line counting formula; these conditions remain inputs.

E.8.2.4 and E.8.3.1 add no clause either. E.8.2.4 applies comparison to ensembles: to obtain a positive semidefinite table, the positivity condition can be replaced by "every object has an opposite, and every ensemble has a nonnegative averaged similarity with itself", which still allows only parabolic pairs invisible to every similarity reading; the qubit Born rule follows from ensemble extensionality. E.8.3.1 reads the orbit of one object: `H4` gets a form in terms of readings that can be checked in finitely many steps, and on the orbit space the $H$ of `H6` can be read from the record in both channels.

E.8.3.2–E.8.3.4 add two inputs for comparisons between observers: the time-order condition, and "the difference part is not square-zero" (the special case, for difference parts, of the condition in [@rem-appe-positivity-invisible-part]); in $1+1$ dimensions the linearity of coordinate changes also remains an input. For a single comparison the positivity condition and the time-order condition cannot both hold, and this separates `H2` from `H8`: they select different rows of one table for different comparisons. E.8.3.3 does not change the input "coarse-graining is a unit-preserving pinching"; it quantifies its consequences. E.8.3.4 narrows the path-integral item of `H9`: quadratic actions are exact at a finite number of steps, general actions have only asymptotic statements, and the existence of the continuum limit at the level of operators is a literature result.

E.8.3.5 adds no clause. The central complex structure of `H7` becomes a covariant dictionary condition: every difference part is paired with a similarity reading, linearly, invertibly and independently of the frame; in finite direct sums of $M_n(\mathbb{R})$, $M_n(\mathbb{C})$ and $M_n(\mathbb{H})$ it is equivalent to a central complex structure and gives the complex carrier of `H4`, and real and quaternionic matrix algebras satisfy Clauses I–IV and the positivity condition without it. The exchange sector becomes a character of the fundamental group of configuration space, which for $d\ge3$ is $\pm1$. The choice of valuation in `H4` becomes "are integer multiples bounded". Each remains an input under Clauses I–IV and positivity. In the finite single-block three-cell model, closure of the mother-model commutant and factorwise action of the common gates select complex scalars. [@rem-appe-three-cell-scalar-contrasts] In the three-cell model, a record covariant under the continuous common gates reduces to one axis on the relational cell, and the strength of the record is absorbed into one complex number of a frame-independent gate. The gate and this number remain inputs ([@rem-appe-background-free-records]).
:::

This section does not bring the number of inputs down to zero. It changes their shape: when the similarity readings are real scalars, the three items of `H2` were three geometric statements about self-pairing, bivectors and Gram matrices, and they are now replaced by two conditions that can be stated with comparison alone. One says that a third party does not change the ratio of two. The other says that the round trip of a difference leaves a positive trace.
