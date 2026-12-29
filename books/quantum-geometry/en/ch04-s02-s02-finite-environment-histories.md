# J.1 Finite-environment histories and saturation obstructions {#sec-ch04-s02-s02-finite-environment-histories}


> Leaked amplitude does not come back, not because it has vanished, but because the environment that meets the system is always a fresh one.

Finite histories can be read as finite sums of spectral frequencies. A useful algebraic fact is that these sums always obey a recurrence, even when the weights are complex.

::: {.lemma #lem-finite-prony-annihilation title="Annihilating Recurrence of Finite Spectral Moments" lean="D5/S3/Analytic/GoldenTomography/FinitePronyHankelReconstruction.prony_moment_linear_recurrence"}
Let the nodes $\omega_\ell$ and weights $\alpha_\ell$ belong to a field, indexed by $\ell=1,\ldots,K$, and put $f_n=\sum_\ell\alpha_\ell\omega_\ell^n$ for $n\ge0$. Write $q(X)=\prod_\ell(X-\omega_\ell)$ and let $q_j$ be its coefficients. Then for every $n\ge0$,

$$
\sum_{j\in\operatorname{supp}q}q_j f_{n+j}=0,
$$

where $\operatorname{supp}q$ is the finite set of indices of nonzero coefficients. Distinctness of the nodes and positivity of the weights are not assumed.
:::

::: proof
Swap the finite sum over coefficient indices with the finite sum over nodes. Each term contains $q(\omega_\ell)=0$, so the sum vanishes. The full proof is checked by the Lean kernel.
:::

::: {.remark #rem-arbitrary-density-prefix title="An Exact Prefix Bound for an Arbitrary Initial Environment Density (Manual Application)"}
**Manual application, not formalized in this book.** Recurrence over all time leaves room for finite windows. Yet if two pure states remain fixed while their mutual coherence follows an exact geometric sequence with ratio of modulus less than one, the dimension of a fixed environment also limits the window. The argument below follows [the source, §§9–10, proof of Theorem 10.1](https://github.com/the-omega-institute/trureturing/blob/3476ce98dd3c4326181683b37fc2ddad3e33a743/docs/develop/theory/RECURSIVE_RELATIONAL_OBSERVATION_MINIMAL_RECORD_DILATIONS.md#L980-L1058). That theorem concerns a balanced ten-dimensional channel: in a fixed frame, it identifies orthonormal states $h_+,h_-$, verifies that their pure projectors are fixed and their coherence multiplier is $\lambda=1-4p$ with $|\lambda|<1$, and then uses branch histories and finite Prony annihilation. Here $a,b$ take the roles of $h_+,h_-$, and the same part of the proof applies to a model satisfying those two-state conditions. The generic two-state formulation below is an application of that proof; the source theorem itself concerns its ten-dimensional channel.

Fix integers $m\ge2,d\ge1$, a natural number $N$, a real number $-1<\lambda<1$, and orthonormal vectors $a,b\in\mathbb C^m$. Let $E=\mathbb C^d$ and let the initial environment density $\sigma\in M_d(\mathbb C)$ be positive semidefinite with $\Tr\sigma=1$, allowing arbitrary rank and coherences in any basis. One fixed unitary $W$ acts on $\mathbb C^m\otimes E$, with actual reduced maps

$$
\Psi_n(X)=\Tr_E\bigl(W^n(X\otimes\sigma)W^{*n}\bigr).
$$

The environment is initially independent of the system input. The data $W,E,\sigma,a,b,\lambda$ stay fixed throughout the window, with no reset, intermediate intervention, external clock control, or replacement of the environment. Write $P_a=\lvert a\rangle\langle a\rvert$, $P_b=\lvert b\rangle\langle b\rvert$, and $O=\lvert a\rangle\langle b\rvert$. If, for every $0\le n\le N$,

$$
\begin{aligned}
\Psi_n(P_a)&=P_a,\qquad \Psi_n(P_b)=P_b,\\
\langle a,\Psi_n(O)b\rangle&=\lambda^n,
\end{aligned}
$$

then $N+1\le d^2$: counting the zeroth sample, at most $d^2$ such exact geometric-coherence samples can agree. Although $O$ is not a density matrix, the displayed definition of the maps acts on all system matrices. Equality of entire channels on density matrices also determines their action on $O$ by linearity.

**Pure outputs reveal the actual branches.** For $N=0$ the conclusion is simply $1\le d^2$; hence take $N\ge1$. Diagonalize $\sigma$ on its positive support $S=\operatorname{supp}\sigma$:

$$
\sigma=\sum_{j=1}^r s_j\lvert e_j\rangle\langle e_j\rvert,
\qquad s_j>0,\quad \sum_j s_j=1,
$$

where $r=\dim S$ and the $e_j$ form an orthonormal basis of $S$. The pure output $\Psi_n(P_a)=P_a$ means that the total probability of leaving the $a$ direction vanishes:

$$
\begin{aligned}
0&=\Tr\bigl((I-P_a)\Psi_n(P_a)\bigr)\\
&=\sum_j s_j\bigl\|((I-P_a)\otimes I_E)W^n(a\otimes e_j)\bigr\|^2.
\end{aligned}
$$

Every term is nonnegative and $s_j>0$, so each term vanishes. By linearity, for every $e\in S$,

$$
\begin{aligned}
W^n(a\otimes e)&=a\otimes T_{a,n}e,\\
W^n(b\otimes e)&=b\otimes T_{b,n}e
\qquad(0\le n\le N).
\end{aligned}
$$

Unitarity makes each $T_{a,n},T_{b,n}:S\to E$ an isometry; $T_{a,0}$ and $T_{b,0}$ are the support inclusion. This diagonalizes the given arbitrary $\sigma$, without assuming it is diagonal in a prescribed basis or increasing the environment dimension by purification.

**One actual evolution makes the histories compatible.** Set

$$
F_a=\operatorname{span}\{T_{a,n}S:0\le n<N\}.
$$

On each generating vector the actual $W$ satisfies

$$
W(a\otimes T_{a,n}e)=a\otimes T_{a,n+1}e.
$$

Thus $W$ maps $a\otimes F_a$ into $a\otimes E$, defining a single linear isometry $L_a:F_a\to E$ with $L_aT_{a,n}e=T_{a,n+1}e$. Any linear combination of history vectors that vanishes still vanishes after applying the actual linear operator $W$. The assignment therefore respects every linear relation; compatibility of histories chosen independently at different times is not an extra assumption. Since $F_a$ and $L_a(F_a)$ have equal dimensions, their orthogonal complements in $E$ also have equal dimensions. Choosing an isometric bijection between these complements extends $L_a$ to a unitary $A$ on $E$. The same construction on the $b$ branch gives a unitary $B$. Induction yields

$$
A^ne=T_{a,n}e,\qquad B^ne=T_{b,n}e
\quad(e\in S,\ 0\le n\le N).
$$

These auxiliary operators reproduce only the occupied support histories within the window; they do not supply a global controlled decomposition of $W$.

**Coherence becomes a finite sum of unit-circle frequencies.** Define the auxiliary sequence $f_n=\Tr(A^n\sigma B^{-n})$ for $n\ge0$. Within the window, the partial trace of the actual off-diagonal input gives

$$
\begin{aligned}
\langle a,\Psi_n(O)b\rangle
&=\sum_j s_j\langle B^ne_j,A^ne_j\rangle\\
&=\Tr(A^n\sigma B^{-n})=f_n=\lambda^n.
\end{aligned}
$$

Outside the window this auxiliary sequence need not equal the actual readings from $W$. Spectrally decompose $A=\sum_i u_iP_i$ and $B=\sum_j v_jQ_j$, with $|u_i|=|v_j|=1$. Then

$$
\begin{aligned}
f_n&=\sum_{i,j}c_{ij}(u_i\overline{v_j})^n,\\
c_{ij}&=\Tr(P_i\sigma Q_j).
\end{aligned}
$$

These weights can be complex and cannot be treated as nonnegative probabilities. For arbitrary densities one also cannot directly reuse the positive Gram matrix and orthogonal-innovation argument for a maximally mixed state. Combine equal frequencies and discard terms whose combined weight is zero to obtain $f_n=\sum_{\ell=1}^K\alpha_\ell\omega_\ell^n$, where $|\omega_\ell|=1$. Each unitary has at most $d$ distinct eigenvalues, and $f_0=\Tr\sigma=1$ ensures at least one term remains. Hence $1\le K\le d^2$.

Finite Prony annihilation needs only the polynomial

$$
q(z)=\prod_{\ell=1}^K(z-\omega_\ell)=\sum_{j=0}^K q_jz^j.
$$

By [@lem-finite-prony-annihilation] at $n=0$, padding its coefficient support by zero terms gives $\sum_{j=0}^Kq_jf_j=0$, without positive weights. If $N\ge K$, the geometric values within the window would give $q(\lambda)=0$. This is impossible: all roots of $q$ lie on the unit circle, whereas $|\lambda|<1$. Thus $N<K\le d^2$, or $N+1\le d^2$. Zero and negative $\lambda$ are included: the zeroth power is always $1$, and at $\lambda=0$ one has $q(0)=(-1)^K\prod_\ell\omega_\ell\ne0$. The endpoints $\lambda=\pm1$ violate strict contraction, so this contradiction does not apply there.

For qubit dephasing take $m=2,a=e_0,b=e_1$: the diagonal pure states stay fixed and the off-diagonal entries acquire the factor $\lambda^n$, exactly as required. Consequently, at $d=2$ one has $N\le3$: no initial environment density can support an exact common prefix through the fourth step. This is a necessary bound for the stated autonomous model; qutrit attainment for four steps is given separately in [@rem-four-step-qutrit], and parameters at which the bound is attained in [@rem-general-density-saturated-window]. The bound alone supplies no exact minimum environment dimension for general windows, general attainability, approximate error bound, or physical realization of arbitrary spectral moment data, and it is not a universal physical law. Unperturbed marginal channel identities likewise do not determine the full joint-state histories of a retained environment or a process tensor with intermediate interventions. The formal status of this generic application remains unsettled; verification of its components does not make it a Lean-verified statement.
:::

Take the qubit model above at $\lambda=0$. Complete dephasing $\mathcal D_0$ keeps the computational-basis diagonal and sets the two off-diagonal entries to zero. The time-$n$ reduced map remains $\Psi_n$ for the same initial density $\sigma$ and the same joint unitary $W$.

::: {.theorem #thm-complete-dephasing-prefix title="Exact dimension for a complete dephasing window" lean="D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.prefix_bound D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.prefix_iff D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.clock_step_periodic"}
Let $d\ge1$ be the environment dimension and $N\ge0$ the window length. There is a positive semidefinite trace-one $\sigma$ and a fixed joint unitary $W$ with $\Psi_n(X)=\mathcal D_0(X)$ for every $1\le n\le N$ and every qubit matrix $X$ if and only if $N+1\le d^2$. The smallest environment dimension is $\lceil\sqrt{N+1}\rceil$.

For given $d$, take $\sigma=I_d/d$ and a primitive $d^2$-th root of unity $\zeta$. Let the two computational-basis branches use the environment unitaries $Ae_j=\zeta^j e_j$ and $Be_j=e_{j+1\bmod d}$. The resulting $\Psi_n$ is the identity at multiples of $d^2$ and equals $\mathcal D_0$ at all other times. In dimension three this gives eight steps of complete dephasing and the identity at step nine.
:::

During the complete dephasing window, the branch histories give a unitary $T(Y)=AYB^*$ on the environment matrix space with $\operatorname{Tr}(\sigma)=1$ and $\operatorname{Tr}(T^n\sigma)=0$ for $1\le n\le N$. In any linear relation of the first $N+1$ orbit vectors, apply $T^{-j}$ for the position $j$ of the first nonzero coefficient, then take the trace. That leaves exactly the nonzero coefficient and proves the dimension bound. In the construction, the shift $B^{-n}$ has no fixed coordinate if $d\nmid n$. At $n=dq$, the trace sums a geometric progression with ratio $(\zeta^d)^q$, so coherence returns only when $d^2\mid n$. The later Fourier-basis construction gives the same zero-parameter example.

::: {.theorem #thm-complete-dephasing-revival title="Reduced dynamics after a saturated window" lean="D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.saturated_prefix_revival D5/S3/Quantum/Decoherence/CompleteDephasingPrefix.dimension_one_next_channel"}
Let $d\ge2$. If the fixed initial density and joint unitary realize $d^2-1$ steps of complete dephasing, the joint unitary is controlled by the two computational-basis branches on the entire environment. At time $d^2$ there is a diagonal qubit unitary $D$ such that $\Psi_{d^2}(X)=DXD^*$ for every $X$. Each off-diagonal entry regains its initial modulus with a phase. For $d=1$ the maximal window is empty, and the first reduced map can be any qubit unitary conjugation.
:::

At saturation, $\sigma,T(\sigma),\ldots,T^{d^2-1}(\sigma)$ form a basis of the environment matrix space. This forces each physical branch history to span the environment. In this basis, the coefficient of $\sigma$ in $T^{d^2}(\sigma)$ is $\det T$ up to a sign, so its modulus is one. The trace reads out that coefficient.

::: {.remark #rem-four-step-qutrit title="Four Common Steps with a Qutrit Environment (Written Derivation)"}

**Ordinary written derivation, not formalized in this book.** The bound in [@rem-arbitrary-density-prefix] excludes a two-level environment for four steps. The following three-level construction handles all real parameters in the stated range. Split the environment into a stationary line and a rotating two-dimensional block. The line contributes a constant; the trace overlap of two conditional rotations contributes two cosines. With suitable angles and weights, the first four nontrivial powers of one six-dimensional unitary produce the required geometric coherence. The rotating block is a complex two-dimensional subspace, and the trace overlap is an algebraic mechanism; no random environment is refreshed over time.

**Objects and quantifiers.** Fix any real $-1<\lambda<1$, with system $S=\mathbb C^2$ and environment $E=\mathbb C^3$. For every complex matrix $X=(x_{ij})\in M_2(\mathbb C)$, define

$$
\mathcal D_\lambda(X)=
\begin{pmatrix}x_{00}&\lambda x_{01}\\\lambda x_{10}&x_{11}\end{pmatrix},
\qquad \mathcal D_\lambda^0=\operatorname{id}.
$$

This map is also $\frac{1+\lambda}{2}X+\frac{1-\lambda}{2}Z_SXZ_S$, where $Z_S=\operatorname{diag}(1,-1)$, so zero and negative $\lambda$ also define channels. For each fixed $\lambda$, we choose $W,\sigma$ once, then cover every input and all $n=0,1,2,3,4$ simultaneously. The realization is not chosen anew for each input or time. The zeroth power is $1$, including at $\lambda=0$.

**Explicit parameters.** All parameters below depend only on $\lambda$:

$$
\begin{aligned}
D&=\sqrt{\lambda^2+2\lambda+5},&
p&=\frac{1+\lambda}{5-3\lambda},\\
k&=\frac{2\lambda}{D},&r&=\sqrt{1-k^2},\\
x_+&=\frac{\lambda-1+D}{4},&x_-&=\frac{\lambda-1-D}{4},\\
\theta_+&=\arccos x_+,&\theta_-&=\arccos x_-,\\
\alpha&=\frac{\theta_++\theta_-}{2},&
\beta&=\frac{\theta_--\theta_+}{2}.
\end{aligned}
$$

Every denominator and square root has a specified domain. Since $D^2=(\lambda+1)^2+4>0$ and $5-3\lambda>2$,

$$
\begin{aligned}
0<p<1,\qquad 1-p&=\frac{4(1-\lambda)}{5-3\lambda}>0,\\
1-k^2&=\frac{(\lambda+1)(5-3\lambda)}{D^2}>0.
\end{aligned}
$$

Thus $-1<k<1$ and $r>0$. The nodes are the roots of $q(x)=x^2-\frac{\lambda-1}{2}x-\frac{\lambda+1}{4}$. The signs $q(-1)=(\lambda+1)/4>0$, $q(0)=-(\lambda+1)/4<0$, and $q(1)=(5-3\lambda)/4>0$ give $-1<x_-<0<x_+<1$. Both inverse cosines therefore lie in $(0,\pi)$, with $\alpha-\beta=\theta_+$ and $\alpha+\beta=\theta_-$.

**Fixed matrices.** On the two-dimensional environment block, write the Pauli matrices as $Z,X_P$ to distinguish them from the arbitrary system input $X$:

$$
Z=\begin{pmatrix}1&0\\0&-1\end{pmatrix},\qquad
X_P=\begin{pmatrix}0&1\\1&0\end{pmatrix},\qquad
H=kZ+rX_P.
$$

On $E=\mathbb C\oplus\mathbb C^2$, take

$$
\begin{aligned}
A&=1\oplus A_2,\qquad A_2=\cos\alpha\,I_2+\mathrm i\sin\alpha\,Z,\\
B&=1\oplus B_2,\qquad B_2=\cos\beta\,I_2+\mathrm i\sin\beta\,H,\\
A&=\begin{pmatrix}
1&0&0\\0&e^{\mathrm i\alpha}&0\\0&0&e^{-\mathrm i\alpha}
\end{pmatrix},\\
B&=\begin{pmatrix}
1&0&0\\
0&\cos\beta+\mathrm i k\sin\beta&\mathrm i r\sin\beta\\
0&\mathrm i r\sin\beta&\cos\beta-\mathrm i k\sin\beta
\end{pmatrix},\\
\sigma&=\operatorname{diag}\left(p,\frac{1-p}{2},\frac{1-p}{2}\right).
\end{aligned}
$$

Let $P_0=\lvert0\rangle\langle0\rvert$ and $P_1=\lvert1\rangle\langle1\rvert$ be system projections, and define the single joint unitary used throughout:

$$
W=P_0\otimes A+P_1\otimes B
=\begin{pmatrix}A&0_3\\0_3&B\end{pmatrix}
\quad\text{on }\mathbb C^2\otimes\mathbb C^3.
$$

Here $W$ is a $6\times6$ matrix. The identities $Z^*=Z$, $X_P^*=X_P$, $Z^2=X_P^2=I_2$, and $ZX_P+X_PZ=0$ give $H^*=H$ and $H^2=(k^2+r^2)I_2=I_2$. Every self-adjoint involution $K$ satisfies $(\cos t\,I+\mathrm i\sin t\,K)(\cos t\,I-\mathrm i\sin t\,K)=I$, so $A,B,W$ are unitary. The three diagonal entries of $\sigma$ are strictly positive and sum to $1$. Thus $\sigma$ is a full-rank density and commutes with $A,B$. Full rank is a choice for this witness, not a hypothesis on all realizations; the controlled form is likewise this construction, not a restriction on arbitrary $W$ in the preceding necessary bound.

**How the common powers produce two cosines.** Multiplication and the angle addition formulas give, by induction for a self-adjoint involution,

$$
\begin{aligned}
A_2^n&=\cos(n\alpha)I_2+\mathrm i\sin(n\alpha)Z,\\
B_2^{-n}&=\cos(n\beta)I_2-\mathrm i\sin(n\beta)H
\qquad(n\ge0).
\end{aligned}
$$

Using $\Tr Z=\Tr H=0$ and $\Tr(ZH)=2k$, the actual coherence multiplier is

$$
\begin{aligned}
f_n&=\Tr(A^n\sigma B^{-n})=p+(1-p)g_n,\\
g_n&=\tfrac12\Tr(A_2^nB_2^{-n})\\
&=\cos(n\alpha)\cos(n\beta)+k\sin(n\alpha)\sin(n\beta)\\
&=w\cos(n\theta_+)+(1-w)\cos(n\theta_-),\\
w&=\frac{1+k}{2}=\frac12+\frac{\lambda}{D}\in(0,1).
\end{aligned}
$$

This keeps the order $A^nB^{-n}$; it does not replace that product by $(AB^{-1})^n$ or require $A,B$ to commute. Let $T_n$ be the first-kind Chebyshev polynomial, with $T_n(\cos\theta)=\cos(n\theta)$. Then $g_n=wT_n(x_+)+(1-w)T_n(x_-)$.

**Exact moments for the first four steps.** Put $M_j=wx_+^j+(1-w)x_-^j$. The quadratic equation for the nodes gives

$$
\begin{aligned}
M_0&=1,\qquad M_1=\frac{3\lambda-1}{4},\\
M_{j+2}&=\frac{\lambda-1}{2}M_{j+1}
+\frac{\lambda+1}{4}M_j\qquad(j\ge0).
\end{aligned}
$$

Substituting the recurrence into $T_0=1$, $T_1=x$, $T_2=2x^2-1$, $T_3=4x^3-3x$, and $T_4=8x^4-8x^2+1$ gives each value explicitly:

$$
\begin{aligned}
g_0&=1,\\
g_1&=\frac{3\lambda-1}{4},\\
g_2&=\frac{3\lambda^2-2\lambda-1}{4},\\
g_3&=\frac{3\lambda^3-2\lambda^2-2\lambda-1}{4},\\
g_4&=\frac{3\lambda^4-2\lambda^3-2\lambda^2-2\lambda-1}{4}.
\end{aligned}
$$

For $1\le n\le4$, these have the common expression $4g_n=3\lambda^n-2\sum_{j=1}^{n-1}\lambda^j-1$, with an empty sum equal to zero. Using $(1-\lambda)\sum_{j=1}^{n-1}\lambda^j=\lambda-\lambda^n$, without dividing by $\lambda$, yields

$$
\begin{aligned}
f_0&=p+(1-p)=1,\\
f_n&=\frac{1+\lambda+4(1-\lambda)g_n}{5-3\lambda}
=\lambda^n\qquad(1\le n\le4).
\end{aligned}
$$

For example, at $\lambda=0$ one has $p=1/5$, $k=0$, $r=1$, and $x_\pm=(-1\pm\sqrt5)/4$. The same formulas give $(f_0,f_1,f_2,f_3,f_4)=(1,0,0,0,0)$ directly. Negative $\lambda$ uses the same formulas and identities, with no separate change in the dynamics.

**From the scalar to the entire channel.** Write $E_{ij}=\lvert i\rangle\langle j\rvert$. Orthogonality of the system projections gives $W^n=P_0\otimes A^n+P_1\otimes B^n$. The environmental trace on each diagonal matrix unit is $1$; the off-diagonal units acquire $f_n$ and $\overline{f_n}$. Hence for every $X\in M_2(\mathbb C)$,

$$
\begin{aligned}
\Psi_n(X)&:=\Tr_E\bigl(W^n(X\otimes\sigma)W^{-n}\bigr)\\
&=\begin{pmatrix}x_{00}&f_nx_{01}\\\overline{f_n}x_{10}&x_{11}\end{pmatrix}\\
&=\mathcal D_\lambda^n(X)=\mathcal D_{\lambda^n}(X)
\qquad(0\le n\le4).
\end{aligned}
$$

For any positive integer $s$ and finite untouched reference $R=\mathbb C^s$, expand an arbitrary system–reference matrix as $Y=\sum_{a,b}X_{ab}\otimes F_{ab}$, where $F_{ab}$ are reference matrix units. In the $S\otimes R\otimes E$ order used by $Y\otimes\sigma$, explicitly define the canonical unitary permutation and the actual evolution:

$$
\begin{aligned}
J&:S\otimes R\otimes E\longrightarrow S\otimes E\otimes R,\\
J(u\otimes v\otimes z)&=u\otimes z\otimes v,\\
\widehat{W}&=J^{-1}(W\otimes I_R)J,\\
\widehat{W}^{\,n}&=J^{-1}(W^n\otimes I_R)J.
\end{aligned}
$$

The permutation fixes the tensor notation; $\widehat{W}$ acts as the identity on the reference and always uses the same $W$. Applying the preceding identity to each $X_{ab}$ gives

$$
\begin{aligned}
&\Tr_E\bigl[\widehat{W}^{\,n}(Y\otimes\sigma)
\widehat{W}^{-n}\bigr]\\
&\qquad=(\mathcal D_\lambda^n\otimes\operatorname{id}_R)(Y)
\qquad(0\le n\le4).
\end{aligned}
$$

This includes every possibly entangled system–reference density. The initial environment must be independent of the system–reference input. It is prepared once, and the same $W,E,\sigma$ serves every time, with no intermediate intervention, reset, environment replacement, or external clock control. No later refactorization of the joint state is assumed.

**Known scalar method and realization limits.** The nodes $1,x_+,x_-$ and weights $p,(1-p)w,(1-p)(1-w)$ are related to the three-node Gauss–Radau endpoint rule for Poisson–Chebyshev moments: these three nodes match every polynomial moment of degree at most four. This is a known scalar moment method. The evidence here is the direct formulas and the $1+2$ block realization above, rather than an unchecked quadrature theorem. Arbitrary scalar quadrature nodes and weights need not be realizable by common unitary powers in a prescribed environment dimension. See the [account of Radau quadrature](https://mathworld.wolfram.com/RadauQuadrature.html) for the known method; no worldwide mathematical novelty is claimed for this construction.

Combining this construction with the arbitrary-density bound in [@rem-arbitrary-density-prefix], still unformalized for general $\lambda$, $N=4$ gives $5\le d^2$, excluding $d\le2$, while the construction attains $d=3$. Thus, for every $-1<\lambda<1$, the minimum four-step environment dimension, allowing any initial environment density, is $3$ at the level of ordinary written derivation in this precisely defined autonomous qubit dephasing model. At $\lambda=0$ this minimum is already given by [@thm-complete-dephasing-prefix], which uses different matrices. For other $\lambda$ it is not a Lean minimality result. The full channel and reference identities of the present construction remain unformalized and rest on the written derivation above.

Continuing the same recurrence to $T_5=16x^5-20x^3+5x$ gives

$$
\begin{aligned}
g_5&=\frac{3\lambda^5-2\lambda^4-2\lambda^3-5\lambda^2+4}{4},\\
f_5-\lambda^5&=1-\lambda^2>0.
\end{aligned}
$$

Thus these matrices fail at the fifth step; with another pair of qutrit matrices and another initial state, [@rem-general-density-saturated-window] carries the window through the eighth step for every $0<|\lambda|<1$. For longer windows, the same remark gives the exact minimum environment dimension up to $224$ steps when $|\lambda|$ is small enough; for $|\lambda|$ that is not small, the exact minimum dimension with environments of four or more levels, the realization of general compatible trace moments, and the full approximate resource–error tradeoff remain unresolved; the next remark preserves the weighted history interface under small leakage. This construction does not extend to the balanced ten-dimensional source channel. It supplies neither a full retained-environment joint-history identity nor a process-tensor identity with inserted interventions, and it establishes no experimental support or model universality.

**What finite unitary dilation still leaves to prove.** Literature result, not formalized in this book. Farenick's [finite-power unitary dilation theorem, Corollary 3.2](https://doi.org/10.1007/s44146-024-00170-6), represents any prescribed finite window of powers of a contraction as compressions of the powers of one unitary on a containing space. If the original space is finite-dimensional, the dilating space can also be chosen finite-dimensional. The theorem permits a choice of dilating space; it does not fix the three-dimensional environment required here or supply one pair of branch unitaries and one positive semidefinite initial state. Finite-power dilatability therefore does not by itself answer the fifth-step question. A construction must preserve these common-realization constraints, beyond the existence of scalar moments; [@rem-general-density-saturated-window] builds one directly for every $0<|\lambda|<1$, without the dilation theorem.

:::

::: {.remark #rem-weighted-history-stability title="Weighted histories under small leakage with fixed unitaries (written derivation)"}

**Ordinary written derivation, not formalized in this book.** View the joint evolution as motion between two system branches. Compression back into a branch can shorten a vector; the escaped part remains in the actual joint history and may return later. Polar decomposition separates this compression into a positive shortening and a unitary motion. Even with zero directions, the unitary motion can be completed within the original environment. A single such motion follows the actual history, with errors accumulating additively in the number of steps. The argument below is a complete written derivation, not a formal result.

**Objects, norms, and quantifiers.** Let $d,N\ge1$ be arbitrary integers, take a unitary on $\mathbb C^2\otimes\mathbb C^d$, denoted $W\in M_{2d}(\mathbb C)$, and let $\sigma\in M_d(\mathbb C)$ be any positive semidefinite matrix of trace one. A star denotes the adjoint. For any rectangular complex matrix $M$, the Hilbert–Schmidt and operator norms mean, respectively,

$$
\begin{aligned}
\|M\|_{\mathrm{HS}}^2&=\Tr(M^*M)=\sum_{i,j}|M_{ij}|^2,\\
\|M\|_{\mathrm{op}}&=\sup_{\|v\|_2\le1}\|Mv\|_2.
\end{aligned}
$$

The operator norm measures the largest amplification of a vector. Calling a block a contraction below means that its operator norm is at most one, rather than imposing a bound of one on its Hilbert–Schmidt norm. With $e_0,e_1$ the standard system basis, define

$$
\begin{aligned}
S&=\sqrt{\sigma}\in M_d(\mathbb C),\qquad S^*=S,\quad S^2=\sigma,\\
J_b&:\mathbb C^d\longrightarrow\mathbb C^2\otimes\mathbb C^d,
\qquad J_bv=e_b\otimes v,\\
P_b&=J_bJ_b^*,\qquad Q_b=I_{2d}-P_b
\qquad(b\in\{0,1\}),\\
L_N&=\max_{\substack{b\in\{0,1\}\\0\le k\le N}}
\|Q_bW^kJ_bS\|_{\mathrm{HS}}^2,\qquad
\epsilon=\sqrt{L_N}.
\end{aligned}
$$

Here $k$ is an integer. The matrices $P_b,Q_b\in M_{2d}(\mathbb C)$ are orthogonal projections, $J_b^*J_b=I_d$, and $\|S\|_{\mathrm{HS}}^2=\Tr\sigma=1$. The quantity $L_N$ uses the **actual weighted history** of the same $W,\sigma$ on both branches from time zero through time $N$. It is neither one-step leakage, a collection of separately chosen realizations, nor an unweighted operator norm. For every set of these data, the original $\mathbb C^d$ admits unitaries $A_0,A_1$ that, once chosen, simultaneously satisfy for every integer $0\le n\le N$

$$
\max_{\substack{b\in\{0,1\}\\0\le n\le N}}
\|W^nJ_bS-J_bA_b^nS\|_{\mathrm{HS}}
\le4N\sqrt{L_N}.
$$

The constant $4$ is independent of $d,N,W,\sigma$; no optimality is claimed. The full derivation follows.

**Compression and one polar completion.** Fix either branch $b\in\{0,1\}$, abbreviate $J=J_b,P=P_b,Q=Q_b$, and define blocks on the original spaces by

$$
\begin{aligned}
K&=J^*WJ\in M_d(\mathbb C),&
R&=QWJ\in M_{2d\times d}(\mathbb C),\\
B&=J^*WQ\in M_{d\times2d}(\mathbb C),&
E&=QWQ\in M_{2d}(\mathbb C).
\end{aligned}
$$

Since $J$ is an isometry, $Q$ an orthogonal projection, and $W$ unitary, the operator norms of $K,R,B,E$ are at most one. In particular, left multiplication by either of $B,E$ cannot increase the Hilbert–Schmidt norm of a matrix with compatible rows: apply vector contraction to each column and sum the squared norms. Direct block multiplication gives

$$
\begin{aligned}
K^*K+R^*R
&=J^*W^*(P+Q)WJ\\
&=J^*W^*WJ=I_d.
\end{aligned}
$$

Finite-dimensional square polar decomposition admits a unitary completion even in the singular case:

$$
K=AH,\qquad A^*A=AA^*=I_d,\qquad
H=(K^*K)^{1/2},\qquad 0\le H\le I_d.
$$

Here $A,H\in M_d(\mathbb C)$. Each of the eigenvalues of $H$, denoted $h$, is nonnegative and satisfies $h^2\le1$, hence satisfies $h\in[0,1]$. Choose $A$ once from the fixed matrix $K$. The static polar step is supported by Higham, *Computing the Polar Decomposition—with Applications*, DOI [10.1137/0907079](https://doi.org/10.1137/0907079), [full text](https://eprints.maths.manchester.ac.uk/694/1/high86p.pdf), Theorem 1.1 and Lemma 2.1. These supply square unitary completion and identify the positive square root; they do not supply the weighted history bound below.

**Polar error for any rectangular weight.** In a unitary eigenbasis of $H$, the eigenvalues of $2H(I_d-H)$ are $2h(1-h)\ge0$, so

$$
D:=(I_d-H^2)-(I_d-H)^2=2H(I_d-H)\ge0.
$$

For every natural number $r$ and every rectangular matrix $X\in M_{d\times r}(\mathbb C)$, congruence gives $X^*DX\ge0$, with nonnegative trace equal to the sum over columns $x_j$ of their quadratic forms $\sum_j x_j^*Dx_j$. Thus, without requiring $X$ to commute with $H$, we obtain

$$
\begin{aligned}
\|(K-A)X\|_{\mathrm{HS}}^2
&=\Tr\bigl(X^*(I_d-H)^2X\bigr)\\
&\le\Tr\bigl(X^*(I_d-H^2)X\bigr)\\
&=\Tr(X^*R^*RX)=\|RX\|_{\mathrm{HS}}^2.
\end{aligned}
$$

The first equality uses $K-A=A(H-I_d)$ and $A^*A=I_d$; the last uses $I_d-H^2=R^*R$. Traces of the positive semidefinite matrices here are real. In particular, set $T_k=J^*W^kJ\in M_d(\mathbb C)$ and substitute the actual weight $X=T_kS$. Since $S^2=\sigma$, cyclicity of trace gives

$$
\begin{aligned}
\|(K-A)T_kS\|_{\mathrm{HS}}^2
&=\Tr\bigl(\sigma T_k^*(I_d-H)^2T_k\bigr)\\
&\le\Tr\bigl(\sigma T_k^*(I_d-H^2)T_k\bigr)\\
&=\|RT_kS\|_{\mathrm{HS}}^2.
\end{aligned}
$$

This comparison uses positive semidefinite congruence followed by trace. Factors are moved only cyclically inside the trace; $\sigma,T_k,H$ are never commuted, and no eigenvalue of $\sigma$ is divided out.

**Recurrence along the actual trajectory.** For every integer $0\le k\le N$, define

$$
\begin{aligned}
x_k&=J^*W^kJS=T_kS\in M_d(\mathbb C),\\
y_k&=QW^kJS\in M_{2d\times d}(\mathbb C),\\
W^kJS&=Jx_k+y_k,\qquad Qy_k=y_k,\\
x_0&=S,\qquad y_0=0,\qquad
\|y_k\|_{\mathrm{HS}}\le\epsilon.
\end{aligned}
$$

Apply the same $W$ to this decomposition and project onto its two components. For every integer $0\le k<N$ this gives

$$
\begin{aligned}
x_{k+1}&=Kx_k+By_k,\\
y_{k+1}&=Rx_k+Ey_k,\\
\|Rx_k\|_{\mathrm{HS}}
&=\|y_{k+1}-Ey_k\|_{\mathrm{HS}}\\
&\le\|y_{k+1}\|_{\mathrm{HS}}+\|y_k\|_{\mathrm{HS}}
\le2\epsilon.
\end{aligned}
$$

Put $r_k=x_{k+1}-Ax_k\in M_d(\mathbb C)$. Apply the rectangular comparison to the actual matrix $X=x_k$ and use contraction by $B$ to obtain

$$
\begin{aligned}
r_k&=(K-A)x_k+By_k,\\
\|r_k\|_{\mathrm{HS}}
&\le\|(K-A)x_k\|_{\mathrm{HS}}+\|By_k\|_{\mathrm{HS}}\\
&\le\|Rx_k\|_{\mathrm{HS}}+\|y_k\|_{\mathrm{HS}}
\le3\epsilon.
\end{aligned}
$$

**Additive telescoping with a fixed unitary.** Fix an integer $1\le n\le N$ and put $f(k)=A^{n-k}x_k$ for $0\le k\le n$. For $k<n$, we have

$$
\begin{aligned}
f(k+1)-f(k)&=A^{n-1-k}(x_{k+1}-Ax_k)
=A^{n-1-k}r_k,\\
x_n-A^nS&=f(n)-f(0)
=\sum_{k=0}^{n-1}A^{n-1-k}r_k,\\
\|x_n-A^nS\|_{\mathrm{HS}}
&\le\sum_{k=0}^{n-1}\|r_k\|_{\mathrm{HS}}
\le3n\epsilon.
\end{aligned}
$$

This sums consecutive matrix differences in the additive group and uses invariance of the Hilbert–Schmidt norm under unitary left multiplication. Finally, the isometry $J$ and the triangle inequality give

$$
\begin{aligned}
\|W^nJS-JA^nS\|_{\mathrm{HS}}
&=\|J(x_n-A^nS)+y_n\|_{\mathrm{HS}}\\
&\le3n\epsilon+\epsilon=(3n+1)\epsilon\\
&\le4N\epsilon\qquad(1\le n\le N).
\end{aligned}
$$

The last step uses $3n+1\le3N+1\le4N$; at $n=0$ the error is exactly zero. Choose the two polar completions $A_0,A_1$ independently and use their common $\epsilon=\sqrt{L_N}$ to obtain the stated maximum bound.

**Scope and remaining boundary.** If $L_N=0$, all errors are exactly zero; the argument never divides by $\epsilon$. It includes rank-deficient $\sigma$ and $\sigma$ with arbitrarily small positive eigenvalues: it uses only $S=\sqrt\sigma$, with no inverse, full-rank condition, or spectral gap. The environment remains the original $\mathbb C^d$, with no purification, enlargement, reset, intervention, or time-dependent $A_b$, and no assumption of later factorization of the joint state. The compression $K$ need not be normal. No identification of $T_k$ with $K^k$ is made; excursions and returns remain in the actual $y_k$.

Static polar completion and positivity of positive semidefinite trace pairing are reusable supplies in the existing sources and are not counted here as new mathematics. A complete Lean formalization of the result has not been verified; the ordinary derivation does not constitute Lean verification. This history interface also supplies no uniform quantitative comparison with the target dephasing channel in diamond norm or over arbitrary finite untouched references, and no quantitative lower bound or realizing upper construction for actually realizable common-power frequency histories. The full resource–error tradeoff for general windows remains open. No successor event is selected or proved here, and no worldwide novelty or physical universality is claimed.

:::

::: {.remark #rem-maxmixed-saturation-obstruction title="A capacity obstruction to saturated moments for a maximally mixed environment (ordinary derivation)"}

**Ordinary derivation, not formalized in this book.** The preceding dimension bound allows the number of samples to equal the dimension of the matrix space, but does not guarantee that this boundary is attainable. The obstruction is one of capacity: a first moment close to one requires almost all the probability to lie in a short arc of the unit circle. Saturation of the moment conditions allows at most two nodes in that arc, while a maximally mixed initial state caps the probability at each node. The following gives the full finite-dimensional argument.

**Objects and the proposed saturation.** Fix an integer $d\ge2$ and a real number $0<r<1$, and put $m=d^2$. On the same $\mathbb C^d$, let $A,B\in U(d)$ be any two unitaries; they need not commute. Define the normalized trace sequence of their common powers, and suppose that it matches the saturated window:

$$
f_n=\frac1d\operatorname{Tr}(A^nB^{-n})=r^n
\qquad(0\le n\le m-1).
$$

All step indices here and below are integers. The aim is a necessary inequality for this condition and an explicit parameter that violates it, rather than a classification of optimal dimensions for all windows.

**Spectral weights and support.** Diagonalize each unitary, allowing repeated eigenvalues:

$$
\begin{aligned}
A&=V\operatorname{diag}(a_0,\ldots,a_{d-1})V^*,\\
B&=W\operatorname{diag}(b_0,\ldots,b_{d-1})W^*,\qquad U=V^*W,\\
z_{ij}&=a_i\overline{b_j},\qquad |z_{ij}|=1,\\
w_{ij}&=\frac{|U_{ij}|^2}{d},\qquad
0\le w_{ij}\le\frac1d,\qquad
\sum_{i,j=0}^{d-1}w_{ij}=1,\\
\mu&=\sum_{i,j=0}^{d-1}w_{ij}\delta_{z_{ij}},\qquad
f_n=\int z^n\,\mathrm d\mu(z).
\end{aligned}
$$

The star denotes conjugate transpose, and $\delta_z$ is unit point mass at $z$. Expanding the trace gives the last identity. The squared moduli in each row of a unitary sum to one, giving both the total weight and the bound on each entry. Thus $\mu$ is a positive probability measure supported on at most $m$ points. At this stage, however, coincident ratios could merge into an atom of mass larger than $1/d$. Distinctness must be proved before applying the node capacity. Since the weights are real and nonnegative, conjugation determines the negative moments:

$$
\int z^q\,\mathrm d\mu(z)=r^{|q|}
\qquad(-(m-1)\le q\le m-1).
$$

**Saturation forces every node to be present and distinct.** Use the measure-induced positive semidefinite pairing $\langle p,q\rangle_\mu=\int\overline{p(z)}q(z)\,\mathrm d\mu(z)$. The monomial Gram matrix is

$$
T_{jk}=\langle z^j,z^k\rangle_\mu=r^{|j-k|}
\qquad(0\le j,k\le m-1).
$$

Replace the basis by the constant $1$ and $g_k(z)=z^k-rz^{k-1}$ for $1\le k\le m-1$. This triangular change of basis has ones on its diagonal. Direct substitution of the known moments gives

$$
\begin{aligned}
\langle1,g_k\rangle_\mu&=r^k-r\,r^{k-1}=0,\\
\langle g_j,g_k\rangle_\mu
&=r^{k-j}-r\,r^{k-j-1}-r\,r^{k-j+1}
+r^2r^{k-j}=0\quad(1\le j<k\le m-1),\\
\|1\|_\mu^2&=1,\qquad
\|g_k\|_\mu^2=1-2r^2+r^2=1-r^2>0.
\end{aligned}
$$

Thus $T$ is positive definite and has rank $m$. If merging coincident atoms and removing zero masses leaves $K$ support points, the Gram matrix factors through evaluation at those points and has rank at most $K$. Hence $m\le K\le m$. There were only $m$ index pairs to begin with, so every $w_{ij}>0$ and all the $z_{ij}$ are distinct. Each actual atom now has its original mass $w_{ij}\le1/d$. Repeated eigenvalues or zero overlaps provide no hidden exception: they would reduce the support and are excluded by full rank.

**The node polynomial uses only the given moment orders.** Write these $m$ nodes as $\zeta_1,\ldots,\zeta_m$, and define the monic annihilating polynomial and the linear functionals

$$
\begin{aligned}
P(z)&=\prod_{\ell=1}^{m}(z-\zeta_\ell),\\
L_k(F)&=\int z^{-k}F(z)\,\mathrm d\mu(z)
\qquad(1\le k\le m-1,\ \deg F\le m).
\end{aligned}
$$

Since $P$ vanishes on the support, every $L_k(P)=0$. On $\operatorname{span}(z,\ldots,z^{m-1})$, the matrix of these functionals is the corresponding positive definite principal submatrix of $T$, so their joint rank is $m-1$. The space of polynomials of degree at most $m$ has dimension $m+1$, and the common kernel therefore has dimension two. Two linearly independent polynomials in it are

$$
\begin{aligned}
Q(z)&=z^m-rz^{m-1},\qquad R(z)=1-rz,\\
L_k(Q)&=r^{m-k}-r\,r^{m-1-k}=0,\\
L_k(R)&=r^k-r\,r^{k-1}=0
\qquad(1\le k\le m-1).
\end{aligned}
$$

Their different degrees make them linearly independent. Comparing leading coefficients gives $P=Q+cR$. Since every root has modulus one, the constant term satisfies $|c|=|P(0)|=\prod_{\ell=1}^m|\zeta_\ell|=1$. Each node therefore satisfies

$$
z^{m-1}\frac{z-r}{1-rz}=\tau,\qquad
\tau=-c,\qquad |\tau|=1.
$$

The denominator is nonzero because $|rz|=r<1$. In particular, although $Q$ has degree $m$, the highest moment order in $L_k(Q)$ is only $m-1$. No moment of order $m$ or higher has been used.

**A short closed arc contains at most two nodes.** Set

$$
\theta=\frac{\pi}{2(m-1)},\qquad
\mathcal A_\theta=\{e^{\mathrm it}: -\theta\le t\le\theta\}.
$$

On this arc choose the following continuous argument; the half-angle identity directly verifies that its exponential equals the indicated quotient:

$$
\begin{aligned}
\beta(t)&=2\arctan\left(\frac{1+r}{1-r}\tan\frac t2\right),\\
e^{\mathrm i\beta(t)}&=\frac{e^{\mathrm it}-r}{1-re^{\mathrm it}},\\
\beta'(t)&=\frac{1-r^2}{1-2r\cos t+r^2}>0
\qquad(-\theta\le t\le\theta).
\end{aligned}
$$

Since $d\ge2$, the whole arc lies strictly within $-\pi<t<\pi$, where this tangent is continuous. The real arctangent takes values strictly between $-\pi/2$ and $\pi/2$, so $\beta(\theta)-\beta(-\theta)<2\pi$. Put $h(t)=(m-1)t+\beta(t)$. Then

$$
\begin{aligned}
h'(t)&=m-1+\beta'(t)>0,\\
h(\theta)-h(-\theta)
&=2(m-1)\theta+\beta(\theta)-\beta(-\theta)<3\pi.
\end{aligned}
$$

For $\tau$, fix any argument $\alpha$. The node equation becomes $h(t)=\alpha+2\pi k$, with $k\in\mathbb Z$. Strict monotonicity assigns distinct integers to distinct nodes. Three nodes would require a phase difference of at least $4\pi$ between the first and last, contradicting the variation bound. This count includes both endpoints of the arc. Consequently,

$$
\mu(\mathcal A_\theta)\le\frac2d,\qquad
\mu(\mathbb T\setminus\mathcal A_\theta)\ge1-\frac2d,
\qquad \mathbb T=\{z\in\mathbb C:|z|=1\}.
$$

**The necessary capacity inequality and an exact counterexample.** Outside the arc, $1-\operatorname{Re}z\ge1-\cos\theta$; on the whole circle this integrand is nonnegative. The first moment gives

$$
\begin{aligned}
1-r&=\int(1-\operatorname{Re}z)\,\mathrm d\mu(z)\\
&\ge\left(1-\frac2d\right)(1-\cos\theta)\\
&=\left(1-\frac2d\right)
\left(1-\cos\frac{\pi}{2(d^2-1)}\right).
\end{aligned}
$$

For each $d\ge3$, this is a nontrivial necessary condition for saturation with a maximally mixed state. Take $d=3$ and $r=999/1000$, so $m=9$ and $\theta=\pi/16$. Concavity of sine on $[0,\pi/2]$ places it above the chord between the endpoints: $\sin x\ge2x/\pi$. Hence

$$
\begin{aligned}
\sin\frac{\pi}{32}&\ge\frac1{16},\\
1-\cos\frac{\pi}{16}
&=2\sin^2\frac{\pi}{32}\ge\frac1{128},\\
1-r&\ge\frac13\cdot\frac1{128}=\frac1{384},\\
1-r&=\frac1{1000}<\frac1{384}.
\end{aligned}
$$

This is a contradiction. The same calculation can be read directly as a shortage of capacity:

$$
\begin{aligned}
\mu(\mathcal A_{\pi/16})
&\ge1-\frac{1-r}{1-\cos(\pi/16)}
\ge1-\frac{128}{1000}=\frac{109}{125},\\
\frac{109}{125}-\frac23&=\frac{77}{375}>0.
\end{aligned}
$$

Thus no pair $A,B\in U(3)$ satisfies $f_n=r^n$ for $0\le n\le8$. This excludes every unitary pair, including noncommuting pairs; it is not a failed parametrization or numerical optimization. The argument does not even use all the compatibility conditions imposed by the grid of spectral ratios and weights that are squared moduli of a unitary.

**Zero and negative parameters, and a two-level environment.** Replacing $A$ by $-A$ replaces $f_n$ by $(-1)^nf_n$, so the parameter $r=-999/1000$ is also impossible in the same dimension. Zero has a different boundary: a saturated window exists for every positive integer $d$. Set

$$
\begin{aligned}
m&=d^2,\qquad \omega=e^{2\pi\mathrm i/m},\\
a_i&=\omega^i,\qquad b_j=\omega^{-dj},\\
F_{ij}&=\frac1{\sqrt d}e^{2\pi\mathrm i\,ij/d}
\qquad(0\le i,j<d),\\
A&=\operatorname{diag}(a_0,\ldots,a_{d-1}),\qquad
B=F\operatorname{diag}(b_0,\ldots,b_{d-1})F^*.
\end{aligned}
$$

A finite geometric sum shows that the columns of the Fourier matrix $F$ are orthonormal, so it is unitary. Each squared modulus in the relative eigenbasis is $1/d$, giving weights $1/d^2=1/m$. The ratios $a_i\overline{b_j}=\omega^{i+dj}$ run through all the $m$th roots of unity. This also covers $d=1$, whose window has no positive step. Therefore,

$$
f_0=1,\qquad
f_n=\frac1m\sum_{q=0}^{m-1}\omega^{qn}=0
\qquad(1\le n\le m-1).
$$

At zero the zeroth power is taken to be one. For $d=2$, the capacity inequality is trivial because $1-2/d=0$, consistent with the existing three-step construction using a maximally mixed two-level environment. Its proof need not be repeated here.

**From trace moments to actual channels, and the converse reduction.** To distinguish the joint unitary from the eigenbasis matrix above, denote it by $\mathcal W$. Let the system be $\mathbb C^2$ and fix the initial environment state $\sigma=I_d/d$, independent of the input. For a controlled joint unitary and system matrix units, write

$$
\begin{aligned}
E_{ab}&=|a\rangle\langle b|\quad(a,b\in\{0,1\}),\\
\mathcal W&=E_{00}\otimes A+E_{11}\otimes B,\\
\Psi_n(X)&=\operatorname{Tr}_E\bigl(\mathcal W^n(X\otimes I_d/d)\mathcal W^{*n}\bigr),\\
\Psi_n(E_{00})&=E_{00},\qquad \Psi_n(E_{11})=E_{11},\\
\Psi_n(E_{01})&=f_nE_{01},\qquad
\Psi_n(E_{10})=\overline{f_n}E_{10}.
\end{aligned}
$$

Both diagonal coefficients are one, by unit trace; the off-diagonal identities follow directly from the environment partial trace. Matrix units form a linear basis of all system matrices, so these identities determine the entire map. For any finite untouched reference $R$, write any system–reference matrix as $Y=\sum_{a,b=0}^1E_{ab}\otimes Y_{ab}$. Each reference block $Y_{ab}$ is unchanged, while its system block acquires the coefficient above. This includes inputs entangling the system and reference, provided the environment is independent of the entire input. After the standard reordering of tensor factors, the actual common evolution acts on the system and environment and as the identity on the reference.

Conversely, this exclusion for a maximally mixed state is not confined to an assumed controlled form. Write any joint unitary as a two-by-two matrix of environment blocks $\mathcal W=(C_{ab})_{a,b=0}^1$. If the one-step map exactly preserves both basis-state projectors, its wrong-output populations are

$$
\begin{aligned}
0&=\langle1,\Psi_1(E_{00})1\rangle
=\frac1d\operatorname{Tr}(C_{10}C_{10}^*)
=\frac1d\|C_{10}\|_{\mathrm{HS}}^2,\\
0&=\langle0,\Psi_1(E_{11})0\rangle
=\frac1d\operatorname{Tr}(C_{01}C_{01}^*)
=\frac1d\|C_{01}\|_{\mathrm{HS}}^2.
\end{aligned}
$$

The squared Hilbert–Schmidt norm is the sum of the squared moduli of all entries, so $C_{10}=C_{01}=0$. Joint unitarity then makes $C_{00},C_{11}$ unitary, giving a pair $A,B$. Full rank of the maximally mixed state makes the zero-leakage constraint apply to the entire environment space. Thus, if an actual channel with the same three-dimensional maximally mixed environment were to realize, at $0\le n\le8$, the dephasing powers with parameter $r=999/1000$ for all inputs, the counterexample already excludes it on $E_{01}$. An untouched reference cannot restore feasibility.

**Scope.** The argument uses one joint unitary and one initial preparation throughout, with no environment reset, replacement, enlargement, time-dependent control, or intermediate intervention. It does not assume that later system–environment states factorize. For a general initial density $\sigma$, the spectral coefficients are $\operatorname{Tr}(P_i\sigma Q_j)$, where $P_i,Q_j$ are the respective spectral projections of the two unitaries. Those coefficients may be complex and have neither the positive-probability interpretation nor the node capacity used here. This remark therefore does not refute dimension-attainability claims that allow arbitrary initial densities; [@rem-general-density-saturated-window] shows that the saturated window of a three-level environment is then attained for every $0<|\lambda|<1$. The inequality is necessary only; sufficiency and optimality have not been proved. It does not classify feasibility for general windows, supply an approximation lower bound, or determine full joint-state histories or laws under intermediate interventions.

Orthogonal polynomials on the unit circle provide a neighboring classical framework: see Barry Simon, [arXiv:math/0405111](https://arxiv.org/abs/math/0405111), §1 for the recurrence and §2.1(c) for the Bernstein–Szegő case. Those passages are not cited as a theorem supplying this entire obstruction to the restricted realization. All node, phase, and capacity arguments needed here have been given explicitly. No worldwide novelty or physical universality is claimed. No complete Lean proof of this conclusion is available for citation in the book; this ordinary derivation does not constitute kernel verification.

:::

::: {.theorem #thm-positive-interior-grid-algebraic-obstruction title="An algebraic obstruction for an interior spectral grid" lean="D5/S3/Quantum/Analysis/PositiveInteriorGridObstruction.positive_interior_grid_algebraic_obstruction"}
Fix $0<r<1$, take complex numbers $u,v$, and take real numbers $s,t$. The following relations are incompatible:

$$
\begin{aligned}
u+v&=2,\\
us+vt+st+3-3(s+t)&=0,\\
s&=|u|^2,\qquad t=|v|^2,\qquad |uv|^2=r^2.
\end{aligned}
$$

The Lean statement splits the first two complex equations into real and imaginary parts and expresses each squared modulus as a sum of squares in real coordinates.
:::

::: {.proof #pf-positive-interior-grid-algebraic-obstruction}
If $\operatorname{Im}u\ne0$, then $v=2-u$ and the imaginary part of the second equation give $s=t$. Equal squared moduli force $\operatorname{Re}u=1$, so $r=|uv|=s>1$. If $u$ is real, then $v$ is real as well. Set $q=uv$ and use $u+v=2$ to write $s+t=4-2q$, $us+vt=u^3+v^3=8-6q$, and $st=q^2$. The second equation reduces to $q^2=1$, contradicting $r<1$.

The full proof is checked by the Lean kernel.
:::

In the maximally mixed spectral grid above, suppose saturation identifies nine distinct ratio nodes as the roots of $P(z)=z^9-rz^8+\eta(1-rz)$. Newton's identities give the unweighted grid sums $S_k=r^k$ for $k=1,2,3$. Write the two triples of unit-circle factors as $a_i,d_j$, with $d_j=b_j^{-1}$, and set $x=\sum_i a_i$, $y=\sum_j d_j$, $\alpha=\prod_i a_i$, and $\beta=\prod_j d_j$. Since $xy=r$, we can set $u=x^2/(\alpha\overline{x})$ and $v=y^2/(\beta\overline{y})$. The two second power sums are $x^2-2\alpha\overline x$ and $y^2-2\beta\overline y$. The third power sums are $x^3-3\alpha|x|^2+3\alpha$ and $y^3-3\beta|y|^2+3\beta$. Set $s=|x|^2$ and $t=|y|^2$, so $s=|u|^2$, $t=|v|^2$, and $|uv|=r$. Dividing $S_2=r^2$ by $x^2y^2$ gives $(1-2/u)(1-2/v)=1$, hence $u+v=2$. Dividing $S_3=r^3$ by $x^3y^3$ and multiplying by $uvst$ gives

$$
(us-3s+3)(vt-3t+3)=uvst.
$$

Expanding and substituting $u+v=2$ in the term $st(u+v)$ gives $us+vt+st+3-3(s+t)=0$, the other complex equation in [@thm-positive-interior-grid-algebraic-obstruction].

The Lean reference covers the contradiction from the reduced equations. The passage from trace moments of one pair of qutrit unitaries to saturated nodes, the grid, and the reduced equations remains a written derivation. Feasibility for arbitrary initial densities and shorter windows requires separate arguments.

::: {.remark #rem-general-density-saturated-window title="Saturated windows with a general initial density (written derivation and a computer-assisted proof)"}

**Written derivation and a computer-assisted proof, not formalized in this book.** [@rem-maxmixed-saturation-obstruction] and [@thm-positive-interior-grid-algebraic-obstruction] show that a three-level environment prepared in the maximally mixed state cannot reach the eighth step. The obstruction there sits in the weights: for the maximally mixed state the spectral weights are positive probabilities, which pins the nine nodes to a quadrature rule that no grid satisfies. With another initial state the weights may be complex, and the nodes only have to make every row sum and every column sum of the weights real. The argument below first gives a criterion: as soon as there is a complex Hadamard matrix of order $d$ with defect zero, the saturated window is attained for small parameter. The Fourier matrices of prime order and seven matrices of composite order satisfy it; at order four the criterion cannot be used, and a separate real construction takes its place. For the three-level environment there is, in addition, a realization by two rotations that is valid for all $0<|\lambda|<1$.

**Notation and conclusions.** Put $f_n=\operatorname{Tr}(A^n\sigma B^{-n})$ with $A,B\in U(d)$, an arbitrary density matrix $\sigma$ and $-1<\lambda<1$; for $\sigma=I_d/d$ this is the trace moment of [@rem-maxmixed-saturation-obstruction]. The window reaches step $N$ when $f_n=\lambda^n$ for $0\le n\le N$. A complex matrix $H$ of order $d$ is a complex Hadamard matrix when every $|H_{jk}|=1$ and $HH^*=dI_d$. For such an $H$ define, on the Hermitian matrices $Z$ of order $d$, the real-linear map $W_H(Z)=\operatorname{Im}\bigl((HZ)\circ\overline H\bigr)$, where $\circ$ is the entrywise product; its rank is at most $(d-1)^2$ (see the second step of item 1), and $H$ has defect zero when the rank equals $(d-1)^2$.

1. Suppose there is a complex Hadamard matrix of order $d$ with defect zero. Then there is $\varepsilon>0$ such that for every $|\lambda|<\varepsilon$ there are a positive definite $\sigma$ and $A,B\in U(d)$ whose window reaches step $d^2-1$ (`manual derivation`); the necessary bound $N+1\le d^2$ of [@rem-arbitrary-density-prefix] is attained at these parameters. For prime $d$ the Fourier matrix has defect zero (`manual derivation`); for each of $d=6,8,9,10,12,14,15$ there is a matrix with defect zero, listed in the paragraph on matrices with defect zero (a computer-assisted proof: two programs that share no code verify in exact arithmetic that the listed matrices are complex Hadamard matrices and prove that the rank of $W_H$ equals $(d-1)^2$).
2. Take $d=3$. For every $\lambda$ with $0<|\lambda|<1$ there are real orthogonal matrices $A,B$ and a real symmetric positive definite $\sigma$ whose window reaches the eighth step (a computer-assisted proof: two programs that share no code use interval arithmetic with outward rounding to prove, on the whole parameter range, that the equations listed in the paragraph on item 2 have a solution and that the inequalities listed there hold).
3. Take $d=4$. There is $\varepsilon>0$ such that for every $|\lambda|<\varepsilon$ there are real orthogonal matrices $A,B$ and a real symmetric positive definite $\sigma$ whose window reaches the fifteenth step (`manual derivation`). Every complex Hadamard matrix of order four has positive defect, so item 1 cannot be used here; the grounds are given in the paragraph on item 3.
4. Hence for every $-1<\lambda<1$ the minimum environment dimension of the five-step to eight-step windows is exactly $3$, with [@thm-complete-dephasing-prefix] for $\lambda=0$; the fifth step, which the matrices of [@rem-four-step-qutrit] cannot reach, is realized by another pair of qutrit matrices and another initial state. By items 1 and 3 there is $\varepsilon_0>0$ such that, for $|\lambda|<\varepsilon_0$ and every $1\le N\le224$, the minimum environment dimension of the $N$-step window is exactly $\lceil\sqrt{N+1}\rceil$: the lower bound is the necessary bound, and the upper bound takes the first $N$ steps of the saturated window with $d=\lceil\sqrt{N+1}\rceil\le15$. Whether the necessary bound is attained for $d\ge4$ when $|\lambda|$ is not small is undetermined; for composite $d\ge16$ this remark exhibits no matrix with defect zero, and the small-parameter case is undetermined as well.

**Spectral weights.** Take an eigenbasis of $A$ as the computational basis, $A=\operatorname{diag}(a_j)$, and write $B=V\operatorname{diag}(b_k)V^*$ with $V$ unitary. Expanding the trace,

$$
\begin{aligned}
f_n&=\sum_{j,k}M_{jk}\,\omega_{jk}^{\,n},\qquad
\omega_{jk}=a_j\overline{b_k},\qquad
M_{jk}=(\sigma V)_{jk}\overline{V_{jk}},\\
\sum_kM_{jk}&=\sigma_{jj},\qquad
\sum_jM_{jk}=(V^*\sigma V)_{kk},\qquad
\sum_{j,k}M_{jk}=1 .
\end{aligned}
$$

Suppose the $d^2$ nodes $\omega_{jk}$ are pairwise distinct, and let $L_{jk}$ be the Lagrange basis polynomial of these nodes: degree $d^2-1$, value $1$ at $\omega_{jk}$ and $0$ at every other node. A polynomial of degree at most $d^2-1$ equals its own interpolant, so $\sum_{j,k}L_{jk}(\lambda)\omega_{jk}^{\,n}=\lambda^n$ for $0\le n\le d^2-1$; the Vandermonde matrix is invertible, so the window reaches step $d^2-1$ if and only if $M_{jk}=L_{jk}(\lambda)$. The nodes determine the weights, and the remaining question is which node grids give weights $L_{jk}(\lambda)$ of the form $(\sigma V)_{jk}\overline{V_{jk}}$. A necessary condition is that all row sums and column sums are real.

**Item 1, first step: choosing the nodes.** Put $n_0=d^2$ and $\zeta=e^{2\pi\mathrm i/n_0}$. Take

$$
a_j=\zeta^{\,j}e^{\mathrm ix_j},\qquad
b_k=\zeta^{-dk}e^{\mathrm iy_k}\qquad(0\le j,k<d),\qquad x_0=y_0=0,
$$

so that $\omega_{jk}=\zeta^{\,j+dk}e^{\mathrm i(x_j-y_k)}$; for $x=y=0$ these are exactly the $n_0$-th roots of unity. Write $m_{jk}=L_{jk}(\lambda)$, number the nodes as $\omega_a$, and let $\varphi_a$ be the phase shift, that is, $\varphi_{jk}=x_j-y_k$. At $\lambda=0$ one has $m_a=\prod_{b\ne a}(1-\omega_a/\omega_b)^{-1}$, which at the roots of unity equals $\prod_{l=1}^{n_0-1}(1-\zeta^{\,l})^{-1}=1/n_0$. Differentiating in the phases and using that the real part of $(\zeta^{\,l}-1)^{-1}$ is always $-\frac12$ gives, at $x=y=0$ and $\lambda=0$,

$$
\begin{aligned}
\operatorname{Im}\delta m_a&=\frac1{2n_0}\Bigl(\sum_b\varphi_b-n_0\varphi_a\Bigr),\\
\operatorname{Im}\delta\Bigl(\sum_km_{jk}\Bigr)&=\frac{X-dx_j}{2},\qquad
\operatorname{Im}\delta\Bigl(\sum_jm_{jk}\Bigr)=\frac{dy_k-Y}{2},
\end{aligned}
$$

where $X=\sum_jx_j$ and $Y=\sum_ky_k$. The sum of all weights is identically $1$, so the imaginary parts of the $d$ row sums add up to zero, and likewise for the columns; it suffices to make the $2d-2$ imaginary parts with $j,k\ge1$ vanish, in the unknowns $x_1,\dots,x_{d-1},y_1,\dots,y_{d-1}$. The Jacobian matrix given by the display is block diagonal with blocks $\frac12(J-dI)$ and $\frac12(dI-J)$, where $J$ is the all-ones matrix of order $d-1$; their eigenvalues are $-\frac12,-\frac d2$ and $\frac12,\frac d2$, none of them zero. The implicit function theorem gives smooth $x(\lambda),y(\lambda)$ near $0$ for which all row sums and column sums of $M(\lambda)=(m_{jk})$ are real, and every entry of $M(0)$ equals $1/n_0$.

**Item 1, second step: realizing the weights.** Let $K(\sigma,V)=(\sigma V)\circ\overline V$ on Hermitian matrices of trace one and unitary matrices. By the three sums of the previous paragraph it takes values in the real affine space $\mathcal A$ of complex matrices whose row sums and column sums are real and whose entries add up to one. The $2d^2$ real coordinates are subject to $2d-1$ independent conditions on imaginary parts and one condition on the total, so $\dim_{\mathbb R}\mathcal A=2d^2-2d$. Let $H$ be a complex Hadamard matrix with defect zero; then $V_0=H/\sqrt d$ is unitary and $K(I_d/d,V_0)=M(0)$. The image of the differential of $K$ at $(I_d/d,V_0)$ is the sum of two parts.

- Varying $\sigma$: a Hermitian $\delta\sigma$ of trace zero gives $(\delta\sigma V_0)\circ\overline{V_0}$. Since $V_0$ has no zero entry, this map is injective, and the image has real dimension $d^2-1$.
- Varying $V$: along $V=V_0e^{\mathrm iZ}$ with $Z$ Hermitian one obtains $\frac1d\delta|V_{jk}|^2=-\frac2{d^2}W_H(Z)_{jk}$. The sum of row $j$ of $W_H(Z)$ is $\operatorname{Im}(HZH^*)_{jj}=0$ and the sum of column $k$ is $\operatorname{Im}(H^*HZ)_{kk}=d\operatorname{Im}Z_{kk}=0$, so the image of $W_H$ lies in the real matrices with zero row sums and zero column sums, a space of dimension $(d-1)^2$; defect zero says that the image is this whole space.

Next, the kernel of $W_H$. For real diagonal matrices $D,D'$ the matrix $Z=D+H^*D'H$ satisfies $(HZ)_{jk}\overline{H_{jk}}=D_k+dD'_j$, which is real, so every such $Z$ lies in the kernel; $D+H^*D'H=0$ holds if and only if $D=c_0I_d$ and $D'=-\frac{c_0}dI_d$, so these matrices form a space $\mathcal G$ of dimension $2d-1$. The Hermitian matrices form a space of dimension $d^2$; with defect zero the kernel has dimension $d^2-(d-1)^2=2d-1$, and the kernel is $\mathcal G$.

The two parts meet only in zero. Let $(\delta\sigma V_0)\circ\overline{V_0}$ be a real matrix with zero row sums and zero column sums. Put $Z'=H^*\delta\sigma H$; it is Hermitian, and $(HZ')\circ\overline H=d^2(\delta\sigma V_0)\circ\overline{V_0}$ is real, hence $Z'\in\mathcal G$ and $(HZ')_{jk}\overline{H_{jk}}=D_k+dD'_j$. Zero row sums make $D'_j$ independent of $j$, and zero column sums make $D_k$ independent of $k$; therefore $D=c_0I_d$, $D'=-\frac{c_0}dI_d$, $Z'=0$ and $\delta\sigma=0$. Adding dimensions, $d^2-1+(d-1)^2=2d^2-2d=\dim_{\mathbb R}\mathcal A$: the differential is onto, and every matrix in a neighborhood of $M(0)$ in $\mathcal A$ has the form $K(\sigma,V)$ with $(\sigma,V)$ near $(I_d/d,V_0)$, where $\sigma$ is positive definite.

For $|\lambda|$ small enough the nodes are still pairwise distinct and $M(\lambda)$ lies in this neighborhood. Take such a pair $(\sigma,V)$ and put $A=\operatorname{diag}(a_j)$, $B=V\operatorname{diag}(b_k)V^*$; the paragraph on spectral weights gives $f_n=\lambda^n$ for $0\le n\le d^2-1$. This proves the criterion.

**Item 1: matrices with defect zero.** For prime $d$ take the Fourier matrix $H_{jk}=\xi^{\,jk}$, $\xi=e^{2\pi\mathrm i/d}$. For $l\ne k$ and a complex number $\kappa$ take $Z=-\mathrm i(\kappa E_{lk}-\overline\kappa E_{kl})$; then $W_H(Z)=u\otimes(e_l-e_k)$ with $u_j=\operatorname{Re}(\xi^{\,j(l-k)}\kappa)$. Fix $m=l-k\not\equiv0$: as $\kappa$ runs over the complex numbers, $u$ runs over the real combinations of $\cos(2\pi jm/d)$ and $\sin(2\pi jm/d)$; since $d$ is a prime, the vectors $e_k-e_{k+m}$, with $k$ running over $\mathbb Z_d$, span all vectors whose entries add up to zero. Summing over $m$, the image consists of all real matrices with zero row sums and zero column sums, so the defect is zero. Primality is used only for the span of the vectors $e_k-e_{k+m}$.

Defect zero in this sense agrees with the definition of W. Tadej and K. Życzkowski, *Defect of a unitary matrix*, Linear Algebra Appl. **429**, 447–481 (2008), DOI [10.1016/j.laa.2008.02.036](https://doi.org/10.1016/j.laa.2008.02.036): there the defect of a unitary matrix $U$ is $(d-1)^2$ minus the dimension of the image of the differential at $U$ of the map $U\mapsto(|U_{jk}|^2)$, and for $U=V_0$ the derivative along $V_0e^{\mathrm iZ}$ is $-\frac2dW_H(Z)$, so the defect equals $(d-1)^2-\operatorname{rank}W_H$. `literature result`: Theorem 5.3 of the same paper proves that the Fourier matrix of order $N$ has defect $\sum_{l=1}^{N-1}(\gcd(N,l)-1)$, which is positive for composite $N$, so composite orders need other matrices.

At composite orders the following seven matrices have defect zero. This is a computer-assisted proof: two programs that share no code each verify in exact arithmetic that every $|H_{jk}|=1$ and that $HH^*=dI_d$, and prove that $\operatorname{rank}W_H=(d-1)^2$; the lower bound on the rank comes from exact elimination over a cyclotomic field or over $\mathbb Q(\sqrt2)$, or from reduction modulo a prime, and the upper bound is the one of the second step. The entries of $S_6,S_9,S_{10},L_{12},L_{14A}$ are $e^{2\pi\mathrm i\,e_{jk}/q}$; the exponents are listed row by row, each digit being one $e_{jk}$.

- $S_6$, $q=3$: $000000$, $001122$, $010221$, $012012$, $022101$, $021210$.
- $S_9$, $q=6$: $000000000$, $024024402$, $042042420$, $000222444$, $024240240$, $042204204$, $022400533$, $040424131$, $004442113$.
- $S_{10}$, $q=5$: $0000000000$, $0123440123$, $0241313024$, $0314214203$, $0432143210$, $0322301441$, $0204432311$, $0131024342$, $0013122434$, $0440231132$.
- $L_{12}$, $q=6$: $000000000000$, $000002233344$, $000234400233$, $004321524402$, $022505544222$, $024042402420$, $024240235140$, $024414202053$, $040325142420$, $042044220402$, $042242053104$, $042412420035$.
- $L_{14A}$, $q=4$: $00000000000000$, $00022032213210$, $00111303232022$, $00133321120132$, $00302123001222$, $01232231032010$, $01310223323101$, $02002111233302$, $02031202311133$, $02120022002331$, $02201320210320$, $02323013121013$, $03210101023223$, $03223200201201$.

The entries of $A_8$ are taken from $\pm1,\pm\theta,\pm\overline\theta,\pm\theta^2$ with $|\theta|=1$; the entries of $S_{15}$ are $e^{2\pi\mathrm i\,e_{jk}/30}$, and the matrix of exponents $(e_{jk})$ is displayed after $A_8$.

$$
A_8=\begin{pmatrix}
1&1&1&1&1&1&1&1\\
1&-\theta^2&-1&\theta^2&\theta&-\theta&-\theta&\theta\\
1&-1&-1&-\theta&\overline\theta&1&-\overline\theta&\theta\\
1&\theta^2&-\theta&\theta&-1&\theta&-\theta&-\theta^2\\
1&\theta&\overline\theta&-1&1&-1&-\overline\theta&-\theta\\
1&-\theta&1&\theta&-1&\overline\theta&-\overline\theta&-1\\
1&-\theta&-\overline\theta&-\theta&-\overline\theta&-\overline\theta&1&-\theta\\
1&\theta&\theta&-\theta^2&-\theta&-1&-\theta&\theta^2
\end{pmatrix},\qquad \theta=\frac{1-2\sqrt2\,\mathrm i}3 .
$$

$$
(e_{jk})=\begin{pmatrix}
0&0&0&0&0&0&0&0&0&0&0&0&0&0&0\\
0&6&12&18&24&18&24&0&6&12&24&0&6&12&18\\
0&12&24&6&18&12&24&6&18&0&6&18&0&12&24\\
0&18&6&24&12&12&0&18&6&24&6&24&12&0&18\\
0&24&18&12&6&18&12&6&0&24&24&18&12&6&0\\
0&24&6&6&24&25&13&7&7&13&5&17&23&23&17\\
0&6&0&12&12&19&1&19&13&13&23&11&23&29&29\\
0&18&24&18&0&1&7&19&7&1&17&11&29&11&17\\
0&0&18&24&18&1&1&7&19&7&17&17&11&29&11\\
0&12&12&0&6&19&13&13&19&1&23&29&29&23&11\\
0&12&18&18&12&5&11&29&29&11&10&28&22&22&28\\
0&18&0&6&6&29&23&29&17&17&16&28&16&10&10\\
0&24&12&24&0&11&23&17&23&11&4&10&22&10&4\\
0&0&24&12&24&11&11&23&17&23&4&4&10&22&10\\
0&6&6&0&18&29&17&17&29&23&16&10&10&16&28
\end{pmatrix}.
$$

Sources: $S_6$ appears in T. Tao, *Math. Res. Lett.* **11**, 251–258 (2004), DOI [10.4310/MRL.2004.v11.n2.a8](https://doi.org/10.4310/MRL.2004.v11.n2.a8); $A_8$ is due to W. Bruzda, *Math. Comput. Sci.* **12**, 459–464 (2018), DOI [10.1007/s11786-018-0379-8](https://doi.org/10.1007/s11786-018-0379-8); $S_9$, $S_{10}$ and $S_{15}$ are due to D. McNulty and S. Weigert, *J. Math. Phys.* **53**, 122202 (2012), DOI [10.1063/1.4764884](https://doi.org/10.1063/1.4764884), where $S_{15}$ is written out from the block formula of that paper and then normalized so that its first row and first column consist of ones; $L_{14A}$ is due to P. H. J. Lampio, F. Szöllősi and P. R. J. Östergård, *Discrete Math.* **313**, 189–206 (2013), DOI [10.1016/j.disc.2012.10.001](https://doi.org/10.1016/j.disc.2012.10.001); $L_{12}$ is line 8159 of the file `matrices/BH-12-6.txt` in the data set of P. H. J. Lampio, P. R. J. Östergård and F. Szöllősi, *Dataset for Orderly Generation of Butson Hadamard Matrices* (Zenodo, 2019, DOI [10.5281/zenodo.2585766](https://doi.org/10.5281/zenodo.2585766)). `literature result`: that $S_6$, $S_9$, $S_{15}$ and $L_{14A}$ have defect zero is already stated in these papers or in W. Tadej and K. Życzkowski, *A concise guide to complex Hadamard matrices*, Open Syst. Inf. Dyn. **13**, 133–177 (2006), DOI [10.1007/s11080-006-8220-2](https://doi.org/10.1007/s11080-006-8220-2); the evidence for this item is the two programs above.

**Item 2: the rotation form for three levels.** Take real $\alpha,\beta$ for which $1,e^{\pm\mathrm i\alpha},e^{\pm\mathrm i\beta},e^{\pm\mathrm i(\alpha+\beta)},e^{\pm\mathrm i(\alpha-\beta)}$ are pairwise distinct, put $a=(e^{\mathrm i\alpha},1,e^{-\mathrm i\alpha})$, $\overline b=(e^{\mathrm i\beta},1,e^{-\mathrm i\beta})$ and $M=(L_{jk}(\lambda))$. The node grid is symmetric under conjugation, so $M_{4-j,4-k}=\overline{M_{jk}}$ and $w=M_{22}$ is real. Write $p=M_{11}$, $q=M_{12}$, $r=M_{13}$, $t=M_{21}$ and assume

$$
\begin{aligned}
&\operatorname{Im}(p+q+r)=0,\qquad \operatorname{Im}(p+t-r)=0,\\
&c^2+2c\operatorname{Re}(r-p)-w=0,\qquad 0<|c|<1,\qquad s=\sqrt{1-c^2}.
\end{aligned}
$$

The first two equations say that the first row sum and the first column sum are real. Put

$$
V=\begin{pmatrix}
(1+c)/2&s/\sqrt2&(1-c)/2\\
-s/\sqrt2&c&s/\sqrt2\\
(1-c)/2&-s/\sqrt2&(1+c)/2
\end{pmatrix},\qquad
\sigma=\widetilde MV^{\mathsf T},\qquad \widetilde M_{jk}=\frac{M_{jk}}{V_{jk}}.
$$

$V$ is a real orthogonal matrix, so $\sigma V=\widetilde M$, $K(\sigma,V)=M$ and $\operatorname{Tr}\sigma=\sum_{j,k}M_{jk}=1$. Entry by entry,

$$
\begin{aligned}
\sigma&=\begin{pmatrix}\rho&z&y\\ z'&\eta&-\overline{z'}\\ \overline y&-\overline z&\overline\rho\end{pmatrix},\qquad
\rho=p+q+r,\qquad \eta=w+2\operatorname{Re}t,\\
y&=p\,\frac{1-c}{1+c}-q+r\,\frac{1+c}{1-c},\qquad
z=\sqrt2\Bigl(-\frac{ps}{1+c}+\frac{qc}{s}+\frac{rs}{1-c}\Bigr),\\
z'&=\frac1{\sqrt2}\Bigl(\frac{\overline t(1-c)-t(1+c)}{s}+\frac{ws}{c}\Bigr).
\end{aligned}
$$

$\sigma$ is Hermitian if and only if $\rho$ is real and $z'=\overline z$. The imaginary part of $z'=\overline z$ holds automatically under the first two assumptions, by $\frac s{1+c}+\frac cs=\frac1s=\frac s{1-c}-\frac cs$; its real part, multiplied by $\sqrt2\,sc$ and combined with $2\operatorname{Re}(p+q+r)+2\operatorname{Re}t+w=1$, is exactly the quadratic equation for $c$. Under the assumptions above $\sigma$ is therefore Hermitian with trace one; if it is also positive semidefinite, then $A=\operatorname{diag}(e^{\mathrm i\alpha},1,e^{-\mathrm i\alpha})$, $B=V\operatorname{diag}(e^{-\mathrm i\beta},1,e^{\mathrm i\beta})V^{\mathsf T}$ and $\sigma$ give $f_n=\lambda^n$ for $0\le n\le8$. Reading the three coordinates as the spherical basis $-(x+\mathrm iy)/\sqrt2$, $z$, $(x-\mathrm iy)/\sqrt2$ of $\mathbb R^3$, $A$ is the rotation by the angle $-\alpha$ about the $z$ axis, $B$ is the rotation by the angle $\beta$ about an axis at angle $\gamma=\arccos c$ from the $z$ axis, and $\sigma$ is a real symmetric matrix in the basis $x,y,z$. Replacing $A$ by $-A$ turns $f_n$ into $(-1)^nf_n$ and gives the window for the parameter $-\lambda$.

For $-\frac{99}{100}\le\lambda<0$ the programs split the parameter range into small pieces and prove by interval arithmetic, on each piece: for every $\lambda$ in it there is a pair $(\alpha,\beta)$ satisfying the first two equations, the nine nodes are pairwise distinct, the root $c=-\operatorname{Re}(r-p)+\sqrt{\operatorname{Re}(r-p)^2+w}$ lies in $(0,1)$, and the first two leading principal minors of $\sigma$ are positive; on $-\frac{99}{100}\le\lambda\le-\frac1{100}$ they also prove $\det\sigma>0$ directly. The two ends need a separate treatment: as $\lambda\to0$ one has $\det\sigma\to0$, and as $\lambda\to-1$ two nodes merge. At $\lambda=0$ all nine weights equal $\frac19$, the angles $\alpha=40^\circ$, $\beta=120^\circ$ satisfy the first two equations, $c=\frac13$ and

$$
\sigma=\frac16\begin{pmatrix}2&1&1\\1&2&-1\\1&-1&2\end{pmatrix},
$$

with eigenvalues $0,\frac12,\frac12$ (`manual derivation`). On $-\frac1{100}\le\lambda\le0$ the programs prove that the solution $(\alpha,\beta)$ is unique in the chosen box, that it traces a differentiable curve in $\lambda$ through the point above, and that the derivative of $\det\sigma$ with respect to $\lambda$ along this curve is negative; since $\det\sigma=0$ at $\lambda=0$, the mean value theorem gives $\det\sigma>0$ for $-\frac1{100}\le\lambda<0$.

Now the end $\lambda\to-1$. Put $\lambda=-1+\tau^2$ with $\tau>0$ and $\beta=\pi-\alpha-\tau e$; the nodes $e^{\pm\mathrm i(\alpha+\beta)}=-e^{\mp\mathrm i\tau e}$ merge at $-1$ as $\tau\to0$. The first two equations are equivalent to $\operatorname{Im}(p+q+r)/\tau=0$ and $\operatorname{Im}(q+2r-t)/\tau^2=0$. Near $\alpha=45^\circ$, $e=\frac12$ one has $p\to\frac12$, $\operatorname{Im}p$ carries a factor $\tau$, and the weights $q,r,t,w$, the difference $1-c$ and the last two leading principal minors of $\sigma$ all carry a factor $\tau^2$; the two functions above, $(1-c)/\tau^2$ and the two minors divided by $\tau^2$ extend continuously to $\tau=0$. At $\tau=0$ the first function equals $2e-\frac1{2e}$; at $e=\frac12$, $\alpha=45^\circ$ the other seven nodes are the eighth roots of unity other than $-1$, the limits of $q,r,t,w$ divided by $\tau^2$ are real, and both functions vanish; there $(1-c)/\tau^2=\frac32$, and the two minors divided by $\tau^2$ equal $\frac{21+8\sqrt2}{96}$ and $\frac1{24}$ (`manual derivation`). On $0\le\tau\le\frac{13}{128}$ the programs give the same interval proof for these rescaled quantities: for every $\tau$ there is a solution $(\alpha,e)$ with $e>0$, the nodes other than the merging pair are pairwise distinct, $(1-c)/\tau^2>0$, $c>0$, and the three leading principal minors, the last two divided by $\tau^2$, are positive. For $\tau>0$ the merging pair is at distance $2\sin(\tau e)>0$ and the factors divided out are positive, so this piece gives all the conclusions for $-1<\lambda\le-1+\frac{169}{16384}$, and $-1+\frac{169}{16384}>-\frac{99}{100}$.

So $\sigma$ is positive definite for every $-1<\lambda<0$; positive $\lambda$ follow from the sign change above. For example, at $\lambda=-\frac12$ one finds $\alpha\approx39.1131^\circ$, $\beta\approx124.9708^\circ$, $c\approx0.4581$ ($\gamma\approx62.7346^\circ$), and the three leading principal minors of $\sigma$ are about $0.3544,\ 0.1022,\ 0.0216$.

**Item 3: a real construction with four levels.** Write $Q(\phi)=\begin{pmatrix}\cos\phi&-\sin\phi\\ \sin\phi&\cos\phi\end{pmatrix}$. Let $A$ act as $Q(\alpha_1)$ on $(e_1,e_2)$ and as $Q(\alpha_2)$ on $(e_3,e_4)$; let $B_0$ act as $Q(\beta_1)$ on $(e_1,e_3)$ and as $Q(\beta_2)$ on $(e_2,e_4)$; put $B=CB_0C^{\mathsf T}$ with $C=\exp\bigl(g_1(E_{41}-E_{14})+g_2(E_{23}-E_{32})\bigr)$, and let $\sigma$ be real symmetric of trace one. The eigenvectors of $A$ are $u_{1\pm}=(e_1\mp\mathrm ie_2)/\sqrt2$ and $u_{2\pm}=(e_3\mp\mathrm ie_4)/\sqrt2$, with eigenvalues $e^{\pm\mathrm i\alpha_1}$ and $e^{\pm\mathrm i\alpha_2}$; those of $B_0$ are $v_{1\pm}=(e_1\mp\mathrm ie_3)/\sqrt2$ and $v_{2\pm}=(e_2\mp\mathrm ie_4)/\sqrt2$, with eigenvalues $e^{\pm\mathrm i\beta_1}$ and $e^{\pm\mathrm i\beta_2}$. Row and column indices are ordered as $1+,1-,2+,2-$. In the eigenbasis of $A$ the unitary matrix of the paragraph on spectral weights is $V_{jk}=\langle u_j,Cv_k\rangle$, and the nodes are $e^{\mathrm i(s\alpha_i-s'\beta_l)}$, where $s,s'=\pm1$ are the signs of the row index and the column index; for $C=I_4$,

$$
V_0=\frac12\begin{pmatrix}1&1&\mathrm i&\mathrm i\\1&1&-\mathrm i&-\mathrm i\\-\mathrm i&\mathrm i&1&-1\\-\mathrm i&\mathrm i&-1&1\end{pmatrix}.
$$

Let $\iota$ be the permutation that exchanges $+$ and $-$ in an index. Complex conjugation takes $u_j$ to $u_{\iota j}$ and $v_k$ to $v_{\iota k}$, while $\sigma$ and $C$ are real, so $M_{\iota j,\iota k}=\overline{M_{jk}}$; the nodes satisfy $\omega_{\iota j,\iota k}=\overline{\omega_{jk}}$, hence $L_{\iota j,\iota k}(\lambda)=\overline{L_{jk}(\lambda)}$.

First choose the nodes. Take $\alpha_1=\frac\pi{16}+x_1$, $\alpha_2=\frac{3\pi}{16}+x_2$, $\beta_1=\frac\pi4+y_1$, $\beta_2=\frac{3\pi}4+y_2$. For $x=y=0$ the sixteen nodes are exactly the roots of $z^{16}=-1$, and at $\lambda=0$ every weight equals $\frac1{16}$. The formula for $\operatorname{Im}\delta m_a$ in the first step of item 1 holds here as well, with $n_0=16$: its derivation only uses that $\omega_a/\omega_b$, for $b\ne a$, runs over the $n_0$-th roots of unity other than $1$. The phase offset of a node is $sx_i-s'y_l$; all offsets add up to zero, the offsets in row $i+$ add up to $4x_i$, and those in column $l+$ add up to $-4y_l$. So the first-order change of the imaginary part of the sum of row $i+$ is $-2x_i$, and that of column $l+$ is $2y_l$; the sums of row $i-$ and of column $l-$ are their conjugates. The Jacobian matrix $\operatorname{diag}(-2,-2,2,2)$ is invertible, and the implicit function theorem gives smooth $x(\lambda),y(\lambda)$ near $0$ for which all row sums and column sums of $M(\lambda)$ are real.

Next realize the weights. On these real data $K$ takes values in $\mathcal A_{\mathbb R}=\{M\in\mathcal A:\ M_{\iota j,\iota k}=\overline{M_{jk}}\}$: the eight complex entries of rows $1+$ and $2+$ are coordinates on it, subject to two conditions on the imaginary parts of row sums, two on those of column sums and one on the total, so $\dim_{\mathbb R}\mathcal A_{\mathbb R}=16-5=11$. At $\sigma=I_4/4$, $C=I_4$ one has $K=M(0)$, and the image of the differential there is again the sum of two parts. A real symmetric $\delta\sigma=(\sigma'_{mn})$ of trace zero becomes the matrix $T$ below in the eigenbasis of $A$, and $\delta C=g_1(E_{41}-E_{14})+g_2(E_{23}-E_{32})$ gives $\delta V=\mathrm iV_0Z$:

$$
\begin{aligned}
T&=\begin{pmatrix}t_0&t_1&\mu&\nu\\ \overline{t_1}&t_0&\overline\nu&\overline\mu\\ \overline\mu&\nu&-t_0&t_2\\ \overline\nu&\mu&\overline{t_2}&-t_0\end{pmatrix},\qquad
Z=\begin{pmatrix}0&0&h_1&h_2\\0&0&-h_2&-h_1\\h_1&-h_2&0&0\\h_2&-h_1&0&0\end{pmatrix},\\
t_0&=\tfrac12(\sigma'_{11}+\sigma'_{22}),\qquad t_1=\tfrac12(\sigma'_{11}-\sigma'_{22})+\mathrm i\sigma'_{12},\qquad t_2=\tfrac12(\sigma'_{33}-\sigma'_{44})+\mathrm i\sigma'_{34},\\
\mu&=\tfrac12\bigl(\sigma'_{13}+\sigma'_{24}+\mathrm i(\sigma'_{23}-\sigma'_{14})\bigr),\qquad \nu=\tfrac12\bigl(\sigma'_{13}-\sigma'_{24}+\mathrm i(\sigma'_{14}+\sigma'_{23})\bigr),\\
h_1&=\tfrac12(g_1-g_2),\qquad h_2=-\tfrac12(g_1+g_2).
\end{aligned}
$$

Here $t_0$ is real and $t_1,t_2,\mu,\nu$ are arbitrary complex numbers, nine real parameters in all. Write $\chi_0=(1,1,1,1)$, $\chi_1=(1,1,-1,-1)$, $\chi_2=(1,-1,1,-1)$, $\chi_3=(1,-1,-1,1)$.

- Varying $\sigma$ gives $(TV_0)\circ\overline{V_0}$; four times its rows $1+$ and $2+$ are $t_0\chi_0+t_1\chi_1-\mathrm i\mu\chi_2-\mathrm i\nu\chi_3$ and $-t_0\chi_0+t_2\chi_1+\mathrm i\overline\mu\chi_2+\mathrm i\nu\chi_3$. Since $V_0$ has no zero entry, this part is injective, of dimension $9$.
- Varying $C$ gives $-\frac12\operatorname{Im}\bigl((V_0Z)\circ\overline{V_0}\bigr)$; rows $1+$ and $2+$ of $4\operatorname{Im}\bigl((V_0Z)\circ\overline{V_0}\bigr)$ are $h_1\chi_3+h_2\chi_2$ and $h_1\chi_3-h_2\chi_2$, and this part has dimension $2$.

In both parts the other two rows are determined by the symmetry $M_{\iota j,\iota k}=\overline{M_{jk}}$. If an element of the first part equals an element of the second, compare the coefficients of $\chi_0,\chi_1,\chi_2,\chi_3$ in rows $1+$ and $2+$. The second part contains neither $\chi_0$ nor $\chi_1$, so $t_0=t_1=t_2=0$. The coefficient of $\chi_3$ is the same in the two rows of the second part, so $-\mathrm i\nu=\mathrm i\nu$ and $\nu=0$. The coefficients of $\chi_2$ in the two rows of the second part are a pair of opposite real numbers, so $-\mathrm i\mu$ is real and $\mathrm i\overline\mu=\mathrm i\mu$; $\mu$ is both purely imaginary and real, hence $\mu=0$. The two parts meet only in zero, $9+2=11=\dim_{\mathbb R}\mathcal A_{\mathbb R}$, and the differential is onto. So for $|\lambda|$ small enough there are a real symmetric positive definite matrix $\sigma$ near $I_4/4$ and a $C$ near $I_4$ with $K=M(\lambda)$; $A$ and $B=CB_0C^{\mathsf T}$ are real orthogonal, and $f_n=\lambda^n$ for $0\le n\le15$.

Item 1 cannot be used at order four. `literature result`: every complex Hadamard matrix of order four can be brought, by permuting rows and columns and multiplying rows and columns by numbers of modulus one, to a member of the one-parameter family $F_4^{(1)}(a)$ (§5.4 of *A concise guide to complex Hadamard matrices*, cited above), and the defect is unchanged by these operations (Lemmas 3.1 and 3.2 of *Defect of a unitary matrix*, cited above). The first row and the first column of every matrix of the family consist of ones and the phases of the other entries are linear in $a$, so $\partial_aH=\mathrm iR\circ H$ with a nonzero real matrix $R$ whose first row and first column vanish. Differentiating $HH^*=4I_4$ shows that $(R\circ H)H^*$ is Hermitian, and so is $Z=H^*(R\circ H)$; moreover $(HZ)\circ\overline H=4R$ is real, hence $Z\in\ker W_H$. If $Z\in\mathcal G$, then $4R_{jk}=D_k+4D'_j$, and the vanishing first row and first column force $R=0$. Therefore $\ker W_H\ne\mathcal G$, and every matrix of the family has positive defect (`manual derivation`).

**From trace moments to the actual channel, and scope.** Take the joint unitary $\mathcal W=E_{00}\otimes A+E_{11}\otimes B$ and the initial environment state $\sigma$ above. By the same computation as in [@rem-maxmixed-saturation-obstruction], $\Psi_n(E_{00})=E_{00}$, $\Psi_n(E_{11})=E_{11}$, $\Psi_n(E_{01})=f_nE_{01}$ and $\Psi_n(E_{10})=\overline{f_n}E_{10}$; inside the window $f_n=\lambda^n$ is real, so $\Psi_n=\mathcal D_\lambda^n$ holds for every $n$ in the window, every system matrix and every input with an untouched reference. The environment is prepared once and the same joint unitary is used throughout. Items 1 and 3 do not give numerical values of $\varepsilon$. Nothing is claimed beyond the window: the necessary bound requires the trace moment at step $d^2$ to differ from $\lambda^{d^2}$.

:::

## J.1.1 Which Channel Snapshots Have No Memoryless Past {#sec-appendix-j-memoryless-origin}

[§38.33](ch38-s33-triad-radix-hexadecimal-4096-yilin-superoperator-and-von-staudt-2730.md) writes the eight addresses as three-bit numbers and lets each XOR class $m\ne0$ lose coherence at its own rate $r_m$. We show that for $r_1=\cdots=r_6=1$ and $r_7>2$ no memoryless evolution reaches the snapshot at any instant after the start, even at instants when it is a valid channel (`manual derivation`). Memoryless here means that the evolution starts at the identity, is continuous in time, and has a valid channel leading from each instant to every later one.

Put $r_0=0$, take retention factors $C_{ij}=q^{r_{i\oplus j}}$ with $0<q<1$, and write the snapshot as the entrywise product $\Phi(\rho)=C\circ\rho$. Suppose the channels $T_s$, $0\le s\le1$, depend continuously on $s$, with $T_0=\mathrm{id}$ and $T_1=\Phi$, and that for all $s\le u$ there is a channel $V_{u,s}$ with $T_u=V_{u,s}T_s$. We show that $r_7\le2$.

First, the basis states stay distinguishable. $\Phi$ fixes every $E_{ii}$ and channels do not increase trace distance, so the states $T_s(E_{ii})$ keep pairwise trace distance $2$ and have pairwise orthogonal supports. Eight dimensions leave room only for eight rank-one projections. Hence $T_s(E_{ii})=W_sE_{ii}W_s^*$ with unitaries $W_s$ that can be chosen continuous in $s$, where $W_0=I$ and $W_1$ is diagonal. In the basis that turns with $W_s$, all $T_s$ and $V_{u,s}$ fix every $E_{ii}$, and the multipliers of $T_1$ still have moduli $C_{ij}$. Any rotation caused by Hamiltonians or jumps has been absorbed in $W_s$.

Second, all intermediate channels are entrywise multipliers. If Kraus operators $K_a$ satisfy $\sum_aK_aE_{ii}K_a^*=E_{ii}$, each $K_a$ sends the $i$-th basis vector to a multiple of itself, so every $K_a$ is diagonal. Thus $V_{u,s}$ multiplies entrywise by a positive semidefinite matrix $A^{u,s}$ with unit diagonal. The multiplier of $T_1$ has no zero entry, hence neither has that of any $T_s$. So $A^{u,s}$ is their quotient, is continuous for $s\le u$, and tends uniformly to the all-ones matrix as $u-s\to0$.

Third, add up logarithms. Choose $j\ne i,i\oplus7$ and let $v$ be $1$ at $i,i\oplus7$, $-1$ at $j,j\oplus7$ and $0$ elsewhere. Cut $[0,1]$ into $M$ equal parts and let $p^{(k)}$ hold the squared moduli of the multiplier of the $k$-th part. By the Schur product theorem $p^{(k)}$ is positive semidefinite, and $\sum_av_a=0$, so $\sum_{a,b}v_av_b(p^{(k)}_{ab}-1)\ge0$. Let $\delta_M$ be the largest value of $1-p^{(k)}_{ab}$ over all parts and entries; then $\delta_M\to0$. For $\tfrac12\le p\le1$ we have $\lvert\log p-(p-1)\rvert\le(1-p)^2$, and $\sum_k(1-p^{(k)}_{ab})\le-2\log C_{ab}$. After summing over $k$, passing to logarithms therefore costs at most a constant times $\delta_M$. Letting $M\to\infty$ gives $\sum_{a,b}v_av_b\log C_{ab}\ge0$. On the left, four terms inside the two pairs equal $r_7\log q$ each, and eight terms between the pairs equal $-\log q$ each. The total is $4(2-r_7)(-\log q)$, so $r_7\le2$. Conversely, for $0\le r_7\le2$ the matrices $(q^{s\,r_{i\oplus j}})$, $s\ge0$, themselves define a continuous semigroup of channels.
