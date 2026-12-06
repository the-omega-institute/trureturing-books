# H.7 Lorentz Metrics with a Prescribed Covariant Bel–Robinson Tensor {#sec-ou-apph-bel-robinson-compatible-metrics}

Let $V$ be a fixed labelled real vector space of dimension four. Given a real symmetric covariant four-tensor $T$, promised to be the quarter-normalized Bel–Robinson tensor of some real algebraic Weyl tensor for some metric of signature $(-+++)$, which other metrics realize the **identical** $T$? The answer has five branches. The direct contraction of $T$ has rank $9,4,1$, or $0$. Rank nine determines one positive conformal metric class. Rank four gives either exactly two classes, in the type-I case with vanishing cubic invariant, or an explicitly parametrized two-dimensional family, in type III. Rank one gives every Lorentz metric for which one determined covector line is null. Rank zero gives every Lorentz metric. Each nonzero realization has precisely one full duality circle of real Weyl tensors.

[H.4](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-observer-spectrum) and
[H.5](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-profile-fibres) fix the background metric, varying the observer or comparing tensors.
Here the background metric varies while every slot of the covariant $T$ stays fixed.
Ferrando–Sáez [FR] reconstruct the Weyl tensor on an already fixed Lorentz space, and Bergqvist–Lankinen [BL] characterize the algebraic Bel–Robinson image on that space.
We use those established results with their precise conventions and give the complete metric-family arguments, the uniqueness proof for the four fourth-power summands, and the null-affine parametrization in type III.
The argument is written (`ARGUED`); trace-freeness is used for necessity, and sufficiency is proved by a real Weyl candidate in each branch.
[H.6](appendix-h-weyl-relative-phases.md#sec-ou-apph-weyl-relative-phases) separately stipulates a smooth background and source-free equation for its differential comparison.

## H.7.1 The Classified Set and the Complete Answer {#sec-ou-apph-br-metric-answer}

For a metric $g$ of signature $(-+++)$, let $\mathcal W_{\mathbb R}(g)$ be its real covariant algebraic Weyl tensors: the curvature pair symmetries, algebraic Bianchi identity, and zero Ricci contraction are required. Put

$$
 \mathfrak B_g(C)_{abcd}
 =\frac14\left(C_a{}^e{}_c{}^f C_{bedf}
                  +(*_gC)_a{}^e{}_c{}^f(*_gC)_{bedf}\right).
 \tag{1}
$$

Both raised indices in each product are raised by $g$. An orientation can be chosen to define $*_g$; reversing it changes both dual factors' signs and leaves (1) unchanged. Time orientation is unnecessary. Define

$$
 \mathcal M(T)=
 \{g:\operatorname{inertia}(g)=(1,3),\
       \exists C\in\mathcal W_{\mathbb R}(g),\ \mathfrak B_g(C)=T\}
       /\mathbb R_{>0}.
 \tag{2}
$$

Here $[g]=\{\lambda g:\lambda>0\}$; the inertia pair counts negative and positive directions in that order. There is no quotient by a change of basis, a stabilizer of $T$, or negative metric scaling. We neither rescale $T$ nor identify metrics by observer relabelling. All forms in the formulas below are forms on the original labelled $V$.

The metric-free data used in the answer are

$$
\begin{aligned}
 P(x)&=T(x,x,x,x),\\
 L_T&:\operatorname{Sym}^2(V)\longrightarrow\operatorname{Sym}^2(V^*),
 \qquad L_T(K)_{ab}=T_{abcd}K^{cd},\\
 r&=\operatorname{rank}L_T.
\end{aligned}
 \tag{3}
$$

Since $T$ is fully symmetric, in any labelled linear coordinates $T_{abcd}=\partial_a\partial_b\partial_c\partial_dP/4!$. Thus equality of the quartic polynomials below means equality of the complete covariant tensors in their original slots.

For a realization, $I,J$ will denote the quadratic and cubic traces of its self-dual Weyl operator; their exact conventions are given in (10)–(15). They depend on that realization, whereas $P,L_T,r$ do not. For one-forms use the **unweighted** symmetric product

$$
 \alpha\odot\beta=\alpha\otimes\beta+\beta\otimes\alpha.
 \tag{4}
$$

Thus $(\alpha\odot\beta)(x,x)=2\alpha(x)\beta(x)$. Products in scalar polynomial formulas are ordinary products, and $\alpha^4$ means $\alpha^{\otimes4}$, or its diagonal polynomial as appropriate. This convention fixes, in particular, the coefficient in (7) below.

**Complete metric classification.** Under the realizability promise, exactly one row of the following table applies. The displayed set is exactly $\mathcal M(T)$.

| Intrinsic case | Complete set of positive conformal metric classes | Weyl type for every compatible metric |
| --- | --- | --- |
| $r=9$ | The single class $[K^{-1}]$, where $K$ is any generator of $\ker L_T$ whose inverse has signature $(-+++)$ | The reference type; I with $J\ne0$, II, or D |
| $r=4$, with no repeated polynomial factor in $P$ | Choose the normalized coframe in (5). Exactly $[u\odot v+w\odot\bar w]$ and $[-u\odot v+w\odot\bar w]$ | I, with $J=0,\ I\ne0$ |
| $r=4$, with a repeated polynomial factor in $P$ | Choose $l,H$ in (6). Exactly the family (7) | III |
| $r=1$ | Write $P=a l^4$, $a>0,\ l\ne0$. All signature-$(-+++)$ metrics $g$ with $g^{-1}(l,l)=0$, modulo positive scaling | N |
| $r=0$ | All signature-$(-+++)$ metrics, modulo positive scaling | O |

In the second row there exist real $u,v$ and a complex $w$, with $u,v,w,\bar w$ a complex coframe of $V^*_{\mathbb C}$, such that

$$
 P=u^4+v^4+w^4+\bar w^4.
 \tag{5}
$$

The unordered four complex covector lines are determined by $P$. The two real lines are the lines of $u,v$; the other two are conjugate. The normalized choices give the same unordered pair of metric classes. Those two classes are distinct on labelled $V$.

In the third row the factorization is

$$
 P=l^2H(x,x),\qquad l\in V^*\setminus\{0\},\qquad
 \operatorname{inertia}(H)=(1,3),\qquad H^{-1}(l,l)=0.
 \tag{6}
$$

The repeated real linear factor is unique up to a nonzero real multiplier. For any such choice,

$$
\begin{aligned}
 \mathcal M(T)&=\{[g_n]:n\in V^*,\ H^{-1}(l,n)=1,\ H^{-1}(n,n)=0\},\\
 g_n&=\frac13H-\frac43 l\odot n.
\end{aligned}
 \tag{7}
$$

Every $g_n$ has signature $(-+++)$. To give parameters without an equation to solve, choose one admissible $n_0$, and set

$$
 \begin{aligned}
 E&=\{z\in V^*:H^{-1}(l,z)=H^{-1}(n_0,z)=0\},\\
 n(z)&=n_0+z-\frac12 H^{-1}(z,z)l,\qquad z\in E.
 \end{aligned}
 \tag{8}
$$

$E$ is a positive definite real two-plane for $H^{-1}$. Formula (8) is a bijection onto the allowed $n$'s, and $z\mapsto[g_{n(z)}]$ is injective. There are no identifications of different finite $z$'s.

For the last two rows, (2) is already an exact parameter description. H.7.6 also gives an unrestricted matrix parametrization for the rank-one row, including its signature condition. Its dimension after positive scaling is eight; the rank-zero set has dimension nine. Thus the numbers of classes are, respectively, one, two, a two-dimensional family, an eight-dimensional family, and all Lorentz conformal classes.

**Complete real Weyl fibres.** For any representative $g$ of any class in the metric classification above, choose one real candidate $C_g$ constructed below, or reconstructed by [FR] in the rank-nine case. Then

$$
 \{C\in\mathcal W_{\mathbb R}(g):\mathfrak B_g(C)=T\}
 =
 \begin{cases}
 \{0\},&T=0,\\
 \{\cos\theta\,C_g+\sin\theta\,*_g C_g:
            \theta\in\mathbb R/(2\pi\mathbb Z)\},&T\ne0.
 \end{cases}
 \tag{9}
$$

For $T\ne0$ the parametrization in (9) has exact period $2\pi$: no other phases coincide as real tensors. In particular, no quadratic-invariant restriction reduces this circle, since the data here consist of $T$, rather than the unequally weighted observer profile. If $g$ is replaced by $\lambda g$, $\lambda>0$, the complete fibre is multiplied by $\lambda$. Reversing orientation reverses the phase parameter and changes neither the fibre nor the metric set.

## H.7.2 Fixed-Background Inputs and Their Precise Use {#sec-ou-apph-br-fixed-background}

We recall the pointwise facts needed from the cited sources. In an oriented orthonormal tetrad with $\varepsilon_{0123}=-1$, let

$$
\begin{aligned}
 E_{ij}&=C_{i0j0},\qquad
 B_{ij}=\frac12\epsilon_{jkl}C_{i0kl},\\
 Q&=E-iB,\qquad I=\operatorname{tr}Q^2,\quad J=\operatorname{tr}Q^3.
\end{aligned}
 \tag{10}
$$

$E,B$ are real symmetric trace-free matrices. Conversely every such pair determines one real algebraic Weyl tensor. The real reconstruction, established in [H.4.7](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction), is

$$
 \begin{aligned}
 C_{i0j0}&=E_{ij},\qquad C_{i0kl}=\epsilon_{klm}B_{im},\\
 C_{ijkl}&=\delta_{ik}E_{jl}+\delta_{jl}E_{ik}
              -\delta_{il}E_{jk}-\delta_{jk}E_{il},
 \end{aligned}
 \tag{11}
$$

with the curvature pair symmetries. Its hypotheses in every construction below are exactly that $Q$ is complex symmetric with trace zero, so $E=\operatorname{Re}Q$ and $B=-\operatorname{Im}Q$ meet these real conditions. For completeness, the Bianchi identities with one time index are the cyclic epsilon sums of $B$, zero by its symmetry and zero trace; the two-time ones use symmetry of $E$; the spatial ones cancel in the four delta terms. The $00$, mixed, and spatial Ricci contractions are respectively $\operatorname{tr}E$, an epsilon contraction of symmetric $B$, and $-E_{ij}+\sum_k C_{ikjk}$, all zero. Epsilon inversion gives the mixed part uniquely; a spatial curvature tensor has the form $\epsilon_{ijm}\epsilon_{kln}S_{mn}$, whose Ricci contraction is $\delta_{ij}\operatorname{tr}S-S_{ij}$, forcing $S=-E$. This also proves uniqueness in (11).

The self-dual operator whose matrix is $Q$ acts by

$$
 \mathscr C(F)_{ab}=-\frac14(C-i*C)_{ab}{}^{cd}F_{cd},\qquad *F=iF.
 \tag{12}
$$

For example its orthonormal self-dual basis is $F_i=\theta^0\wedge\theta^i-i*(\theta^0\wedge\theta^i)$, with bilinear metric $G_{\rm SD}(F,F')=-F^{ab}F'_{ab}/4$. Here $F_i^{ab}F_{j,ab}=-4\delta_{ij}$, and

$$
 C-i*C=\sum_{ij}Q_{ij}F_i\otimes F_j.
 \tag{13}
$$

Equations (11) and (13) identify a complex symmetric trace-free self-dual operator with a real Weyl tensor. They are the real component dictionary in H.4.7 and the pointwise dictionary in [H.6.2](appendix-h-weyl-relative-phases.md#sec-ou-apph-weyl-phase-algebra). No differential statement from H.6 is used.

In [FR], the real Weyl tensor $W$ is our $C$, the self-dual double form is

$$
 \mathcal W=\tfrac12(C-i*C),
 \tag{14}
$$

and its bivector action is $\mathcal W(F)_{ab}=\mathcal W_{ab}{}^{cd}F_{cd}/2$ [FR, Appendix A.2]. Its operator is consequently $-\mathscr C$. If its eigenvalues are $\rho_i$, then

$$
\begin{aligned}
 \rho_i&=-\lambda_i,\qquad a_{\rm FR}=I,\qquad b_{\rm FR}=-J,\\
 \det(x\operatorname{Id}-Q)&=x^3-\tfrac12Ix-\tfrac13J.
\end{aligned}
 \tag{15}
$$

$\lambda_i$ are the eigenvalues of $Q$. Both sources use signature $(-+++)$, self-duality $*F=iF$, and precisely the quarter in (1), which is [FR, (1), BR-1]. We choose the same Hodge orientation; reversal conjugates the complex expressions. The normalization $(A-i*A)/\sqrt2$ for FR's bivectors changes no tensor equality or operator type.

The Petrov conventions are those of [FR, §2.1]. Type I has three distinct eigenvalues. Types II and D have $(-2\lambda,\lambda,\lambda)$, $\lambda\ne0$, and minimal polynomials $(x+2\lambda)(x-\lambda)^2$ and $(x+2\lambda)(x-\lambda)$, respectively. Types III, N, O have minimal polynomials $x^3,x^2,x$, respectively. These descriptions include every self-dual Weyl operator on the present real Lorentz four-space. In particular no spectral trace test is being substituted for its minimal polynomial.

The algebraic facts from [FR, §2.2 and Appendix A.3] used below are complete symmetry and trace-freeness of (1), and the fact that its endomorphism $\mathscr T_g$ on the nine-dimensional space of $g$-trace-free symmetric two-tensors has the nine eigenvalues

$$
 \rho_i\bar\rho_j\qquad(1\le i,j\le3).
 \tag{16}
$$

This is a metric-dependent endomorphism; it is not the intrinsic $L_T$. In particular,

$$
 \operatorname{Tr}\mathscr T_g^2=|I|^2,\qquad
 \operatorname{Tr}\mathscr T_g^3=|J|^2.
 \tag{17}
$$

These trace formulas remain valid with Jordan blocks, since the trace of a power is the sum of the corresponding powers of all eigenvalues with algebraic multiplicity. They do not infer nilpotence from a vanishing trace.

The fixed-background uniqueness theorem used for (9) is [FR, Introduction, question (III), §5.1–§5.5]: two nonzero real algebraic Weyl tensors on this same oriented Lorentz space have the identical quarter tensor if and only if they differ by duality rotation. [H.5.4](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-uniform-uniqueness) also proves this uniqueness implication uniformly by its Weyl-quartic coefficient comparison. We use the uniqueness conclusion, rather than execute any of FR's explicit reconstruction formulas with their auxiliary vector choices. The case hypotheses are instantiated as follows:

| Candidate on a fixed compatible $g$ | Actual BR hypotheses | FR locator |
| --- | --- | --- |
| $IJ\ne0$, including II and D | $\operatorname{Tr}\mathscr T_g^2\ne0,\ \operatorname{Tr}\mathscr T_g^3\ne0$ | §5.1, theore-regular |
| N | $\mathscr T_g\ne0,\ \mathscr T_g^2=0$ | §5.2, theorem-N |
| III | $\mathscr T_g^3=0,\ \mathscr T_g^2\ne0$ | §5.3, theorem-III |
| I, $J=0,\ I\ne0$ | $\operatorname{Tr}\mathscr T_g^3=0,\ \operatorname{Tr}\mathscr T_g^2\ne0$ | §5.4, theorem-I-infinit |
| I, $I=0,\ J\ne0$ | $\operatorname{Tr}\mathscr T_g^2=0,\ \operatorname{Tr}\mathscr T_g^3\ne0$ | §5.5, theorem-I-6 |

The nilpotence assertions are the canonical-form classifications in [FR, §§2.2, 3.4–3.5], not consequences of (17) alone. If $J=0,I\ne0$, (15) has the distinct roots $0,\pm\sqrt{I/2}$. If $I=0,J\ne0$, it has three distinct cube roots of $J/3$. If both vanish, the possible minimal polynomials leave III, N, or O. Thus the table includes both exceptional type-I cases and every nonzero case. At every application the tensor is in the BR image because a real candidate has already been supplied or constructed. These are algebraic hypotheses on a Lorentz four-space; no source-free equation is required. This is also the exact fixed-background input isolated in [H.5.3](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-reconstruction-input).

At any unit timelike $e_0$, (1) and (10) give

$$
 T(e_0,e_0,e_0,e_0)=\frac14\bigl(\|E\|^2+\|B\|^2\bigr).
 \tag{18}
$$

The spatial norm is positive definite. By (11), a zero value in (18) is equivalent to $C=0$. In particular $T=0$ has no nonzero real Weyl preimages for any compatible metric, and a nonzero real candidate has $T\ne0$.

The literal algebraic theorem of [BL, §4, th:RaiBR, identity eq:Rai, and th:RaiBR2] says that a completely symmetric, $g$-trace-free rank-four tensor is a Weyl superenergy tensor **up to sign if and only if** it satisfies that displayed algebraic identity. It has no $T\cdot T\ne0$ hypothesis. Their unquartered expression is $4\mathfrak B_g(C)$; the identity is quadratic homogeneous in $T$, so a constant change of normalization preserves it. More explicitly, if their conclusion is $\pm T=CC+*C*C$, then it is $\pm T=\mathfrak B_g(2C)$ in (1). For a nonzero positive-branch real candidate, (18) fixes the plus sign. We construct that branch explicitly for each metric below, rather than leave a Rainich identity as a metric-selection condition. BL's differential theorem th:evenindexRainich and corollaries cor:d4, cor:Rai4, cor:Rai4s additionally require divergence and the displayed nonzero self-contraction; none is invoked here. In particular the type-I case $I=0,J\ne0$ is admitted: its $T\cdot T=|I|^2=0$ on that background does not invalidate the algebraic theorem or the FR reconstruction.

## H.7.3 The Intrinsic Rank and the Rank-Nine Answer {#sec-ou-apph-br-rank-nine}

The rank computations in this section, H.7.4.1, H.7.5.1, and the beginning of H.7.6 use only a chosen reference realization and the established canonical forms. Together they exhaust all possible reference types. The later necessity arguments then apply that rank list to each alternative realization, so they do not assume in advance that the reference type is preserved.

For a fixed reference realization $(g_0,C_0)$, trace-freeness gives $L_T(g_0^{-1})=0$. Such a reference can be chosen existentially from the promise; it is not an extra measured input. Raising both indices by $g_0$ identifies covariant symmetric two-tensors with contravariant ones. The decomposition into the metric line and its trace-free complement shows that

$$
 \operatorname{rank}L_T=\operatorname{rank}\mathscr T_{g_0}.
 \tag{19}
$$

Indeed the metric line maps to zero; on the complement, $L_T$ is exactly $\mathscr T_{g_0}$ after this invertible index identification. Its output is trace-free as well. Hence this statement equates ranks, not operators or metric-dependent spectra. Ranks may be computed after complexification, since complexification of a real matrix does not change its rank.

For type I with $J\ne0$, all three roots in (15) are nonzero. For types II and D they are $(-2\lambda,\lambda,\lambda)$, $\lambda\ne0$; again all are nonzero. Every product (16) is nonzero, so $\mathscr T_{g_0}$ is invertible even if it has Jordan blocks. These and only these cases have rank nine, as the remaining ranks will be computed directly below. In particular the exceptional type I with $I=0,J\ne0$ belongs here.

If $r=9$, rank-nullity on the ten-dimensional $\operatorname{Sym}^2(V)$ gives

$$
 \ker L_T=\mathbb R g_0^{-1}.
 \tag{20}
$$

Every other compatible metric $g$ must have $g^{-1}\in\ker L_T$, because its BR tensor is trace-free for that metric. Thus $g^{-1}=c g_0^{-1}$, $c\ne0$. The stipulated signature forces $c>0$: negative scaling changes $(-+++)$ into $(+---)$. Therefore $[g]=[g_0]$. Conversely every positive multiple of $g_0$ realizes the same $T$, by the scaling identity in H.7.7. This proves both metric-set inclusions in the first row. It also shows that the intrinsic one-dimensional kernel has exactly one allowed positive ray; the promise ensures its nondegeneracy and Lorentz signature.

The reference type does not change: multiplying the metric and its real candidate as in H.7.7 preserves the operator's Jordan type, and the remaining fixed-metric freedom is exactly the nonzero phase (9). No nonconformal alternative can enter this row.

We now compute the other ranks and their full metric converses, without trying to promote a trace-kernel condition to sufficiency.

## H.7.4 Rank Four with Vanishing Cubic Invariant: Exactly Two Metrics {#sec-ou-apph-br-two-metrics}

### H.7.4.1 The Normal Form with Its Amplitude {#sec-ou-apph-br-four-powers}

Suppose the reference candidate has type I with $J=0,I\ne0$. Its self-dual eigenvalues are $0,\lambda,-\lambda$, with $\lambda\ne0$. An orthonormal principal tetrad exists by the type-I canonical form [FR, §3.1, w-can1, and the associated orthonormal bivector and vector frames in Appendix B.1–B.2]. Write its real dual coframe as $t,x,y,z$, with the zero eigenvalue assigned to the first spatial axis. Thus $g_0=-t^2+x^2+y^2+z^2$, where here $t^2$ denotes $t\otimes t$, and similarly for the other squares.

The BR canonical form [FR, §3.1, BR-can1-infinit, together with Appendix B.3] gives

$$
 \begin{aligned}
 P/|\lambda|^2
 &=\Pi_2(x_*,x_*)^2+\Pi_3(x_*,x_*)^2
          -\Pi_{23}(x_*,x_*)^2-\Pi_{32}(x_*,x_*)^2\\
 &=\frac12\bigl(t^4+x^4+6t^2x^2+y^4+z^4-6y^2z^2\bigr)\\
 &=\frac14\bigl((t+x)^4+(t-x)^4+(y+iz)^4+(y-iz)^4\bigr).
 \end{aligned}
 \tag{21}
$$

In the first line $x_*\in V$ is the polynomial argument and the coframe symbols on the following lines mean their values on it. To see the middle line with no eigenvector convention hidden, the diagonal quadratics are

$$
 \Pi_2=\tfrac12(-t^2-x^2+y^2-z^2),\quad
 \Pi_3=\tfrac12(-t^2-x^2-y^2+z^2),
$$

and $\Pi_{23}=yz\pm itx,\ \Pi_{32}=yz\mp itx$. Their squared sum is $2(y^2z^2-t^2x^2)$; either allowed orientation gives exactly (21). The possible opposite sign of the FR eigenvalues in (15) changes nothing, since their products have amplitude $|\lambda|^2$.

Set

$$
\begin{aligned}
 b&=(|\lambda|^2/4)^{1/4}>0,\\
 u&=b(t+x),\quad v=b(t-x),\quad
 w=b(y+iz),\quad\bar w=b(y-iz).
\end{aligned}
 \tag{22}
$$

Then (5) holds and

$$
 -u\odot v+w\odot\bar w=2b^2 g_0=|\lambda|g_0.
 \tag{23}
$$

All nonzero complex $\lambda$, with arbitrary modulus and phase, were included in (21)–(23). The normalization in (5) absorbs its modulus into the covectors; its phase belongs to the Weyl fibre, not to additional metric data.

In the independent complex coordinates $u,v,w,\bar w$, the second derivatives of $P$ span precisely $u^2,v^2,w^2,\bar w^2$. Since

$$
 K^{ab}\partial_a\partial_bP=12L_T(K)(x_*,x_*),
 \tag{24}
$$

we have $r=4$. Also the projective complex quartic $P=0$ is smooth: its gradient in these coordinates is $4(u^3,v^3,w^3,\bar w^3)$, which vanishes only at the origin. In particular it has no repeated factor.

### H.7.4.2 Why Every Realization Has the Same Four Covector Lines {#sec-ou-apph-br-hessian-uniqueness}

We need a uniqueness fact about (5), not a uniqueness assertion about a chosen tetrad. Suppose over $\mathbb C$

$$
 P=\alpha_1^4+\alpha_2^4+\alpha_3^4+\alpha_4^4
   =\beta_1^4+\beta_2^4+\beta_3^4+\beta_4^4,
 \tag{25}
$$

where each list is a coframe. In any fixed linear coordinates, if $A$ is the matrix with rows $\alpha_i$, the Hessian is

$$
\begin{aligned}
 D^2P&=12 A^{\mathsf T}\operatorname{diag}(\alpha_1^2,\ldots,\alpha_4^2)A,\\
 \det D^2P&=12^4(\det A)^2\prod_i\alpha_i^2.
\end{aligned}
 \tag{26}
$$

The same identity holds for the $\beta$'s. Unique factorization of complex polynomials, and independence of the four forms in each coframe, imply equality of their unordered sets of lines. After a permutation write $\beta_i=c_i\alpha_i$. Substitution in (25), and independence of the four monomials in the $\alpha$ coordinates, give $c_i^4=1$ separately for all $i$. This proves the complete assertion, including its finite normalization freedom.

It also gives an intrinsic way to obtain (5): factor the Hessian determinant into its four squared linear factors, recover their lines, and expand $P$ in their fourth powers. Existence has been proved in (21). The coefficients on the two real lines are positive and the other two are conjugate, so normalize by fourth roots. No choice of a metric is needed in this extraction. A change of labelled coordinates multiplies the Hessian determinant by a nonzero scalar and does not change the recovered lines.

Now let $g'$ be **any** compatible metric. Its direct rank is still four. The rank alternatives proved here and in H.7.3, H.7.5 and H.7.6 leave only type I with $J'=0,I'\ne0$, or type III. A type-III polynomial has a repeated linear factor by (31) below, whereas the present polynomial is smooth; hence type III is impossible. Apply (21)–(23) to this type-I realization to obtain another normalized coframe $u',v',w',\bar w'$.

The only complex covector lines in (5) fixed by conjugation are $\mathbb C u,\mathbb C v$, with the displayed real generators; the lines of $w,\bar w$ are distinct and nonreal because (5) is a coframe. Consequently (25)–(26) force $u',v'$ to be $u,v$, in either order, each multiplied by a real fourth root of unity, namely $+1$ or $-1$. The other two forms are $w'=\zeta w$ or $w'=\zeta\bar w$, with $\zeta^4=1$, and the partner is its complex conjugate. In particular

$$
 u'\odot v'=\pm u\odot v,\qquad
 w'\odot\bar w'=w\odot\bar w.
 \tag{27}
$$

The scalar in (23) is positive, so $[g']$ is one of the two classes stated in the metric classification above. This proves necessity over all alternative real realizations, not just those sharing the first tetrad.

### H.7.4.3 Both Real Weyl Converses, Signature and Identifications {#sec-ou-apph-br-two-converses}

Let $h_-=-u\odot v+w\odot\bar w$. The real coframe

$$
\begin{aligned}
 \theta^0&=(u+v)/\sqrt2,\quad \theta^1=(u-v)/\sqrt2,\\
 \theta^2&=(w+\bar w)/\sqrt2,\quad
 \theta^3=(w-\bar w)/(i\sqrt2)
\end{aligned}
 \tag{28}
$$

is independent and $h_-=-(\theta^0)^2+(\theta^1)^2+(\theta^2)^2+(\theta^3)^2$. Choose the real Weyl tensor from (11) with

$$
 Q=E=\operatorname{diag}(0,1,-1),\qquad B=0.
 \tag{29}
$$

in that tetrad. It is real and algebraic by (11), and is type I with $I=2,J=0$. Substituting $t+x=\sqrt2u,\ t-x=\sqrt2v,\ y+iz=\sqrt2w,\ y-iz=\sqrt2\bar w$ into (21), with $|\lambda|=1$, gives exactly $P$, with no rescaling of $T$. Polarization of a symmetric quartic therefore gives $\mathfrak B_{h_-}(C)=T$.

For $h_+=u\odot v+w\odot\bar w$, replace $u$ by $-u$ in (28) and repeat (29). Its fourth power is unchanged, so the same calculation proves the second converse. Equivalently the real linear involution whose pullback negates $u$ and fixes $v,w,\bar w$ fixes $T$ and exchanges the two constructed metric–candidate pairs. This involution exhibits the two realizations; it does not identify their metrics in (2).

Both metrics have one negative and three positive directions, as is explicit in (28) and its version with $-u$. They are not positive multiples of each other: their restrictions to the positive screen $\ker u\cap\ker v$ agree and are nonzero, forcing a proportionality factor to be one, after which their $u\odot v$ coefficients disagree. All normal-form changes in (27) either preserve or exchange the displayed pair. These are exactly the parameter identifications. This completes both inclusions and all real converses in this branch.

## H.7.5 Type III: The Entire Two-Parameter Family {#sec-ou-apph-br-type-three}

### H.7.5.1 The Intrinsic Repeated Factor and Its Normalization {#sec-ou-apph-br-repeated-factor}

Use the type-III null canonical frame in [FR, §§3.4, Appendix B.2–B.3]. Denote the covectors by $l,k,m,\bar m$, with $l,k$ real and

$$
\begin{aligned}
 g_0&=-l\odot k+m\odot\bar m,\\
 g_0^{-1}(l,k)&=-1,\qquad g_0^{-1}(m,\bar m)=1,
\end{aligned}
 \tag{30}
$$

all other pairings zero. The nonzero type-III canonical double form is $\mathcal W=U\odot L$, with $U=(l\wedge k-m\wedge\bar m)/\sqrt2$, $L=l\wedge m$. FR's symmetric product is the unweighted one in (4).

The corresponding canonical BR tensor is $T=\Lambda\odot\Pi+N\odot\bar N$, with $\Lambda=-l^2,\ \Pi=-\tfrac12(l\odot k+m\odot\bar m)$, and $N=-l\odot\bar m/\sqrt2$. Hence, as scalar polynomials,

$$
 \begin{aligned}
 P&=2(-l^2)(-lk-m\bar m)
       +2(-\sqrt2l\bar m)(-\sqrt2lm)\\
  &=2l^3k+6l^2m\bar m
   =l^2H(x,x),\qquad H=l\odot k+3m\odot\bar m.
 \end{aligned}
 \tag{31}
$$

Thus $H$ is real, nondegenerate of signature $(-+++)$, and $H^{-1}(l,l)=0,\ H^{-1}(l,k)=1,\ H^{-1}(k,k)=0$. Its null two-plane has the opposite off-diagonal sign from $g_0$; its screen is positive. In particular

$$
 g_0=H/3-(4/3)l\odot k.
 \tag{32}
$$

This normalization loses no amplitude. If a canonical double form is initially $\gamma U\odot L$, $\gamma\ne0$, replace $l,k$ by $|\gamma|l,|\gamma|^{-1}k$. The metric and $U$ are unchanged, $L$ acquires $|\gamma|$, and the remaining unit phase is a duality rotation. Its BR polynomial is $|\gamma|^2$ times the original expression in (31), exactly as the rescaled $l^2H$ says. Thus every nonzero complex amplitude is covered, rather than being set equal to one as an additional premise.

In real coordinates $l,k,p,q$, with $m=(p+iq)/\sqrt2$, (31) is

$$
 P=2l^3k+3l^2(p^2+q^2).
 \tag{33}
$$

Its second derivatives span $l^2,lp,lq,2lk+p^2+q^2$, four independent quadratics. For example the $lk,pp,qq$ derivatives are multiples of $l^2$, the $lp,lq$ derivatives give $lp,lq$, and the $ll$ derivative is $6(2lk+p^2+q^2)$; the remaining derivatives are zero or in this span. By (24), $r=4$.

The rank-four quadratic $H$ is irreducible over $\mathbb C$: a product of two linear forms has quadratic matrix rank at most two. It is not divisible by $l$. Therefore the sole repeated irreducible factor of $P$ is $l^2$. The repeated real line and the factorization (6) are intrinsic. Any other real choice has exactly the form

$$
 l'=s l,\qquad H'=s^{-2}H,\qquad s\in\mathbb R\setminus\{0\}.
 \tag{34}
$$

This positive multiplier of $H$ preserves its signature and null condition.

### H.7.5.2 Necessity for Every Alternative Metric {#sec-ou-apph-br-type-three-necessity}

Let $g'$ be any metric realizing this $T$. Rank four again leaves only the exceptional type-I case or III. The former has the smooth quartic in H.7.4.1, whereas the present polynomial has its repeated linear factor. Thus every alternative realization has type III. Apply (30)–(32) to it, obtaining a canonical coframe $l',k',m',\bar m'$ and $P=(l')^2H'$. By (34), $l'=s l,\ H'=s^{-2}H$. Since $H'^{-1}(l',k')=1$ and $k'$ is $H'^{-1}$-null, the covector

$$
 n=s^3k'
 \tag{35}
$$

satisfies $H^{-1}(l,n)=1,\ H^{-1}(n,n)=0$. Multiplying its version of (32) by $s^2>0$ yields

$$
 s^2 g'=H/3-(4/3)l\odot n=g_n.
 \tag{36}
$$

This proves that every compatible positive conformal class belongs to (7). It also makes explicit why a negative scaling or an unspecified frame identification cannot enlarge the answer.

### H.7.5.3 Signature and a Real Weyl Tensor for Every Allowed Parameter {#sec-ou-apph-br-type-three-converse}

Conversely take any $n$ satisfying the two conditions in (7). The plane spanned by $l,n$ has $H^{-1}$ matrix $\bigl(\begin{smallmatrix}0&1\\1&0\end{smallmatrix}\bigr)$. Its orthogonal complement is positive definite. Choose real covectors $p,q$ in that complement with $H^{-1}(p,p)=H^{-1}(q,q)=1/3,\ H^{-1}(p,q)=0$, and put $m=(p+iq)/\sqrt2$. Inverting this coframe matrix gives

$$
 H=l\odot n+3m\odot\bar m,\qquad
 g_n=-l\odot n+m\odot\bar m.
 \tag{37}
$$

The latter has one negative and three positive directions; it is nondegenerate for every finite allowed $n$. Its inverse satisfies exactly (30), with $n$ replacing $k$. Choose the orientation making

$$
 U=(l\wedge n-m\wedge\bar m)/\sqrt2,\qquad L=l\wedge m
 \tag{38}
$$

self-dual. Set $\mathcal W=U\odot L$ and $C_n=2\operatorname{Re}\mathcal W$.

Here is an explicit check that this is a real Weyl converse, rather than an assumption about an arbitrary complex double form. The real orthonormal coframe

$$
\begin{aligned}
 \theta^0&=(l+n)/\sqrt2,\quad \theta^3=(l-n)/\sqrt2,\\
 \theta^1&=(m+\bar m)/\sqrt2,\quad
 \theta^2=(m-\bar m)/(i\sqrt2)
\end{aligned}
 \tag{39}
$$

has $g_n=-(\theta^0)^2+\sum_i(\theta^i)^2$. With the Hodge convention of H.7.2, $U=-F_3/\sqrt2$, $L=(F_1+iF_2)/2$. Thus $C_n-i*C_n=2\mathcal W$ has the matrix

$$
\begin{aligned}
 Q_n&=-\frac1{\sqrt2}(dc^{\mathsf T}+cd^{\mathsf T}),\\
 c&=(1,i,0)^{\mathsf T},\qquad d=(0,0,1)^{\mathsf T}.
\end{aligned}
 \tag{40}
$$

It is symmetric and trace-free. Consequently (11) proves all real algebraic Weyl identities for $C_n$. Moreover $c^{\mathsf T}c=c^{\mathsf T}d=0,\ d^{\mathsf T}d=1$, so $Q_n^2=cc^{\mathsf T}/2\ne0,\ Q_n^3=0$; the type is exactly III. Substitution in the BR canonical identity used in (31), now for the actual coframe (37), gives

$$
\begin{aligned}
 \mathfrak B_{g_n}(C_n)(x,x,x,x)
  &=l(x)^2\bigl(l\odot n+3m\odot\bar m\bigr)(x,x)\\
  &=l(x)^2H(x,x)=P(x).
\end{aligned}
 \tag{41}
$$

Both BR tensors are fully symmetric, so polarization gives equality with the identical covariant $T$ in every slot. All coefficients are those of (1). For example at the observer dual to $\theta^0$, (40) gives $\|E\|^2=\|B\|^2=1$, and (41) gives $l(e_0)^2H(e_0,e_0)=1/2$, in agreement with the quarter in (18). This proves the converse for every $n$, including $n=n_0$.

### H.7.5.4 Exact Parameters and Their Boundaries {#sec-ou-apph-br-null-affine-parameters}

An admissible $n_0$ always exists. Nondegeneracy gives $r_0$ with $H^{-1}(l,r_0)=1$; then $n_0=r_0-H^{-1}(r_0,r_0)l/2$ is null and still has that pairing. The complement $E$ in (8) is positive because the $l,n_0$ plane already has one negative and one positive direction. Every covector with $H^{-1}(l,n)=1$ has a unique expression $n=n_0+z+c l$, $z\in E$. Its square is $H^{-1}(z,z)+2c$, which proves exactly (8).

For injectivity in the quotient, suppose $g_{n'}=\lambda g_n$, $\lambda>0$. Restrict to $\ker l\subset V$. On this hyperplane $g_n=H/3$, independently of $n$, and this restriction is nonzero (indeed it is positive semidefinite of rank two). Therefore $\lambda=1$, and $l\odot(n'-n)=0$. If $d=n'-n$, evaluation on $x,x$ for $l(x)\ne0$ gives $d(x)=0$; evaluation on $x,y$ then gives $d(y)=0$ for every $y$. Thus $n'=n$. The two real parameters have no hidden equivalences. Under (34), the same class is described by $n'=s^{-3}n$, because $g'_{n'}=s^{-2}g_n$. Replacing $n_0$ just changes the coordinates in (8), not the set of actual $n$'s.

Every finite $z$, including zero, is admitted. There is no finite degeneracy or equality exception. For clarity about the unbounded end of the family, put $q(z)=H^{-1}(z,z)$. Formulas (7)–(8) give

$$
 g_{n(z)}=g_{n_0}-(4/3)l\odot z+(2/3)q(z)l\odot l.
 \tag{42}
$$

Since $q$ is positive definite on $E$, if $q(z_j)\to\infty$, then

$$
 q(z_j)^{-1}g_{n(z_j)}\longrightarrow(4/3)l\otimes l.
 \tag{43}
$$

The mixed term divided by $q$ tends to zero. This is a rank-one degenerate projective boundary, not another Lorentz class. Conversely bounded $z_j$ have convergent subsequences and finite parameter limits in (8). Hence there is no omitted Lorentz limit class at the unbounded end. This is a direct coefficient limit; no theorem at a singular metric is being inferred by continuity.

## H.7.6 Type N and Zero {#sec-ou-apph-br-null-and-zero}

For type N the nonzero canonical self-dual double form is $\mathcal W=L\otimes L$, $L=l\wedge m$ in a null coframe (30) [FR, §3.5, w-can-N, BR-canN]. Its BR tensor is $l^4$. For a nonzero complex multiplier $\gamma$, it is $|\gamma|^2l^4$; equivalently one can absorb $|\gamma|^{1/2}$ in $l$, with inverse scaling of the complementary null covector. Thus in complete generality

$$
 P=a l^4,\qquad a>0,\quad l\ne0.
 \tag{44}
$$

The direct map is $L_T(K)=aK(l,l)l^2$; it has rank one. The covector line and the amplitude relative to a chosen $l$ are intrinsic. Any compatible $g$ must satisfy $g^{-1}(l,l)=0$, by trace-freeness. Rank one cannot become I, II, D, or III, since their ranks are nine or four; it cannot become O since $T\ne0$.

For the converse take **any** signature-$(-+++)$ metric with $g^{-1}(l,l)=0$. Complete $l$ to a covector null coframe $l,n,m,\bar m$ with $g=-l\odot n+m\odot\bar m$, as follows. Choose $r$ with $g^{-1}(l,r)=-1$, and replace it by $n=r+g^{-1}(r,r)l/2$ to make it null. The orthogonal complement of the null pair is positive; choose its real orthonormal covectors and their complex combination $m$ to give $g^{-1}(m,\bar m)=1$. Choose an orientation so $L=l\wedge m$ is self-dual, and set

$$
 \mathcal W=\sqrt a\,L\otimes L,\qquad C_g=2\operatorname{Re}\mathcal W.
 \tag{45}
$$

In the orthonormal coframe (39), $L=(F_1+iF_2)/2$, so its matrix in (13) is $Q=\sqrt a\,cc^{\mathsf T}/2$, with $c=(1,i,0)^{\mathsf T}$. It is symmetric trace-free, nonzero, and square zero. Formula (11) therefore gives a real algebraic Weyl tensor of type N. The actual BR canonical identity, or direct substitution of (45) in [FR, (2)], gives

$$
 \mathfrak B_g(C_g)=a l^4=T.
 \tag{46}
$$

For a direct normalization check, $L_a{}^e\bar L_{be}=l_al_b$, and the self-dual form of (1) is $T_{abcd}=\mathcal W_a{}^e{}_c{}^f\bar{\mathcal W}_{bedf}$. The product in (45) is consequently exactly $a l_al_bl_cl_d$. At $e_0$ in (39), (18) gives $a/4=a l(e_0)^4$. There is no screen-shape, complementary-null, or timelike-direction constraint in addition to $g^{-1}(l,l)=0$.

An unrestricted real matrix parametrization makes the signature and all parameter boundaries especially transparent. Fix once and for all a splitting $V=\mathbb R e\oplus W$, where $W=\ker l$ and $l(e)=1$. The entire family before positive scaling is

$$
 g(e,e)=A\in\mathbb R,\qquad g(e,w)=b(w),\qquad g|_W=R,
 \tag{47}
$$

where $R$ is an arbitrary positive semidefinite form of rank two on the fixed three-space $W$, and $b\in W^*$ is arbitrary subject exactly to

$$
 b|_{\ker R}\ne0.
 \tag{48}
$$

To prove sufficiency, split $W=\ker R\oplus S$ with $R|_S>0$. Completing the square in the $S$ variables leaves a two-dimensional block on $e,\ker R$ of the form $\bigl(\begin{smallmatrix}A'&\beta\\\beta&0\end{smallmatrix}\bigr)$, $\beta\ne0$. Its determinant is $-\beta^2<0$, so it has one positive and one negative eigenvalue, in addition to the two positive screen eigenvalues. This proves both nondegeneracy and signature. The cofactor for the $ee$ entry of $g^{-1}$ is $\det R=0$, so $g^{-1}(l,l)=0$. Conversely, for a Lorentz metric with $l$ null, $W=(l^\sharp)^\perp$ has positive semidefinite restriction with radical exactly $\mathbb R l^\sharp$, of rank two. This follows by completing the nonzero null vector $l^\sharp$ to a null pair and a positive two-screen. Nondegeneracy then forces (48), proving necessity of (47)–(48).

The exact identification in these fixed coordinates is

$$
 (A,b,R)\sim(\lambda A,\lambda b,\lambda R),\qquad\lambda>0.
 \tag{49}
$$

There are no other identifications. The rank-two positive forms have dimension five: choosing their kernel line costs two dimensions and choosing a positive form on the two-dimensional quotient costs three. Thus (47) has $5+3+1=9$ parameters before this one-dimensional quotient. Both signs of the nonzero radical pairing are allowed; no time orientation has been supplied. If that pairing becomes zero, the metric is degenerate. A drop of $R$'s rank below two also makes the full matrix degenerate, since adding the first row and column can raise rank by at most two. These boundary forms do not belong to (2). Any nondegenerate Lorentz limit in this branch still has null $l$, since inversion is continuous on nondegenerate matrices, and is therefore already in (47). Thus the description includes all admissible finite limits as well.

Under $l\mapsto s l$, $a\mapsto a/s^4$, $s\ne0$, (44) and the metric set are unchanged. Choices of null complement or screen in (45) construct candidates in the same fixed-metric circle (9); they are not extra metric parameters or quotients.

Finally $r=0$ means $L_T=0$, and hence every component of $T$ is zero, by applying it to a basis of symmetric contravariant two-tensors. Conversely $T=0$ has rank zero. For every Lorentz metric, $C=0$ realizes it. Equation (18) proves that $C=0$ is its complete real Weyl fibre. This proves both inclusions and the fibre at zero, separately from every nonzero canonical form.

## H.7.7 Scaling, Full Fibres, and Exceptional or Limiting Values {#sec-ou-apph-br-fibres-and-limits}

For $\lambda>0$, the Hodge operator on two-forms in dimension four is invariant under $g\mapsto\lambda g$: the volume form acquires $\lambda^2$ and the two raised indices acquire $\lambda^{-2}$. The algebraic Weyl conditions are preserved by $C\mapsto\lambda C$. Equation (1), with two inverse metrics, therefore gives the exact covariance

$$
 \mathfrak B_{\lambda g}(\lambda C)=\mathfrak B_g(C).
 \tag{50}
$$

Conversely division by $\lambda$ transports any candidate for $\lambda g$ to one for $g$. This proves the scaling assertion about the complete fibres and validates every positive conformal converse used above. It keeps the given covariant $T$ exactly fixed. The self-dual operator eigenvalues scale by $\lambda^{-1}$, so $I,J$ scale by $\lambda^{-2},\lambda^{-3}$, respectively; all zero conditions and Petrov types in the table are well-defined on a positive metric ray.

For each nonzero compatible $g$, the established fixed-background theorem in H.7.2 now applies to its constructed candidate. It proves necessity of every phase in (9), in all five FR reconstruction cases. Sufficiency follows without a reference: $*^2=-1$, so for $C_\theta=\cos\theta C+\sin\theta*C$, its dual is $\cos\theta*C-\sin\theta C$; substitution into (1) cancels the cross terms and leaves $T$. The real Weyl space is closed under $*$, also clear from (11) with $(E,B)\mapsto(B,-E)$. Thus each displayed phase is a real Weyl tensor with the required identical $T$.

If $pC+q*C=0$, with $p,q$ real, applying $p\operatorname{Id}-q*$ gives $(p^2+q^2)C=0$. For $C\ne0$, $p=q=0$. Equality of two tensors on the circle hence forces equality of their sine and cosine coefficients, exactly $\theta-\theta'\in2\pi\mathbb Z$. The tensor at phase $\theta+\pi$ is its distinct negative, not a quotient representative. Neither phase, a stabilizer, nor an observer relabelling identifies the two metrics in H.7.4 or two parameters in H.7.5.

For clarity, the full reference-type coverage and invariant boundaries are:

| Reference Weyl class and parameter condition | Intrinsic rank | Metric answer |
| --- | --- | --- |
| I, $J\ne0,\ I\ne0$, arbitrary distinct roots summing to zero | 9 | Unique |
| I, $I=0,\ J\ne0$, the three distinct cube roots in (15), arbitrary nonzero amplitude | 9 | Unique; no $T\cdot T$ division |
| I, $J=0,\ I\ne0$, roots $0,\lambda,-\lambda$, arbitrary $\lambda\ne0$ | 4 | Exactly two |
| II, eigenvalues $(-2\lambda,\lambda,\lambda)$, nontrivial Jordan block, $\lambda\ne0$ | 9 | Unique |
| D, the same eigenvalues with diagonalizable operator, $\lambda\ne0$ | 9 | Unique |
| III, every nonzero canonical amplitude | 4 | The whole family (7)–(8) |
| N, every positive BR amplitude $a>0$ | 1 | Exactly (47)–(49), or equivalently null $l$ |
| O | 0 | All Lorentz conformal metrics, fibre $\{0\}$ |

This table is exhaustive because (15) and the Petrov minimal polynomials exhaust the self-dual Weyl operator, and the ranks for every row have been proved in H.7.3–H.7.6. It proves that no ranks other than $9,4,1,0$ occur under the promise. It also completes the alternative-realization argument: rank nine fixes the metric ray; rank four's two cases cannot exchange because of their intrinsic polynomial factors; rank one and zero have their forced types. Within a metric ray the phase does not change type.

All equalities and excluded endpoints used in the classification have been kept effective. In type I, setting $I=0$ with $J\ne0$ retains rank nine; setting $J=0$ with $I\ne0$ produces the different, separately proved, two-metric answer. They are not simultaneous type-I conditions. Coalescing nonzero eigenvalues into D, or retaining a nontrivial Jordan block in II, leaves all products (16) nonzero, so it introduces no unlisted metric ambiguity. In particular the rank-nine argument puts no restriction on the nonzero Jordan coefficient in II, or on any other canonical-frame parameter; at a zero Jordan coefficient the separately admitted D case has the same answer. If $I=J=0$, the nilpotent cases must be decided by the actual minimal polynomial: $x^3,x^2,x$ give III, N, O, with their separately established ranks and converses. Sending the type-N BR amplitude to zero yields $T=0$, whose full metric set is the last row; formula (44) with $a>0$ is not used at that endpoint. The same applies when a type-I or type-III amplitude vanishes: the normalized coframe or nondegenerate factor is then no longer the nonzero normal form, and the zero row applies directly.

More generally, no constant-rank or fixed-Petrov argument has been extended across a rank drop by a continuity assertion. If a family of realizable tensors has a realizable limiting tensor, the latter is classified afresh by its own rank and factorization. For a fixed $T$, every nondegenerate limiting metric in (2) is already in the stated set: this is immediate for the singleton or pair, proved by (42)–(43) for III and (47)–(49) for N, and tautological for zero. Degenerate forms are excluded by definition, rather than treated as further metrics. No zero, equality, or finite parameter boundary is being discarded.

## H.7.8 Source Attribution and Scope {#sec-ou-apph-br-metric-sources}

The fixed-background BR symmetry, quarter normalization, canonical forms, eigenvalues, and reconstruction up to duality are due to Ferrando and Sáez [FR]. Equations (21) and (31) are explicit contractions of their canonical tensors. The metric-set completeness arguments in H.7.3–H.7.6 supply the inverse-background step. The real component dictionary (11), normalization translation (15)–(17), and fixed-metric fibre statement agree with H.4.7 and H.5.3–H.5.5 of this book. Their weighted-profile restriction would impose an extra scalar condition; it is not imposed on the present input $T$. H.6 uses the same pointwise conventions; none of its connection, annihilator, integrability or source-free hypotheses is introduced here. BL's algebraic theorem is stated at its signed, denominator-free domain, as explained in H.7.2; its differential theorem is a separate result.

The input $T$ and its realizability promise are additional algebraic data on a labelled real four-space. The classification recovers neither a preferred time orientation nor physical units. It assumes no manifold, connection, Bianchi field equation, actual curvature realization, dynamics, coupling, or global geometry. In particular no acquisition of $T$ from native comparison data or from RH is established by this classification. Native AXIOM-Ω and S-arc constructions retain their own premises and interpretations and supply no Lorentz or physical premise here. RH retains its stipulated role as an arithmetic theorem input. Identifying an algebraic candidate with the actual Weyl or Riemann curvature of a metric, spacetime field equations, physical events, dynamics and coupling remain additional MODEL/OPEN questions. The book accounting remains **4/4 model witnesses, 0/4 first-principles derivations**.

### Primary References

[FR] Joan Josep Ferrando and Juan Antonio Sáez, *Obtaining the Weyl tensor from the Bel–Robinson tensor*, General Relativity and Gravitation **42** (2010), 1469–1490, DOI [10.1007/s10714-009-0921-8](https://doi.org/10.1007/s10714-009-0921-8), [arXiv:1010.1123v1](https://arxiv.org/abs/1010.1123v1). Exact uses: (1)–(2), §2.1–§2.2; §3.1, w-can1, BR-can1-infinit; §3.4, w-can-III, BR-canIII; §3.5, w-can-N, BR-canN; all five reconstruction cases in §5; Appendix A.2–A.3 and Appendix B.2–B.3. The real, self-dual, Hodge, operator-sign, and quarter conventions are instantiated in H.7.2 above.

[BL] G. Bergqvist and P. Lankinen, *Algebraic and differential Rainich conditions for symmetric trace-free tensors of higher rank*, [arXiv:gr-qc/0405004v2](https://arxiv.org/abs/gr-qc/0405004v2), §2, eq:w1–eq:w2, and §4, th:RaiBR, eq:Rai, th:RaiBR2. The differential results are distinguished by their actual extra hypotheses in H.7.2 above. The algebraic characterization restates their earlier *Unique characterization of the Bel–Robinson tensor*, Classical and Quantum Gravity **21** (2004), 3499–3503, as attributed in that primary source.

Book proof dependencies are the English [H.4.7 real reconstruction](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction),
[H.5.3 all-class reconstruction input](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-reconstruction-input),
[H.5.4 uniform uniqueness proof](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-uniform-uniqueness), and
[H.5.5 real phases and their exact period](appendix-h-weyl-profile-fibres.md#sec-ou-apph-weyl-phase).
