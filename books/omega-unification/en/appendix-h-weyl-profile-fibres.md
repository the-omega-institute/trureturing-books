# H.5 Exact Tensor Fibres of the Labelled Weyl Observer Profile {#sec-ou-apph-weyl-profile-fibres}

If every observer retains its label, how far do all the weighted tidal readings determine the Weyl tensor? The
answer is exact: the zero profile has only the zero tensor; a nonzero tensor with vanishing quadratic trace
invariant has its full duality circle as fibre; a nonzero invariant leaves two or four explicit real tensors. The
mechanism first extracts the Bel–Robinson tensor and the real part of the quadratic trace invariant, then solves one
real equation for the remaining duality phase.
[Ferrando–Sáez's reconstruction and uniqueness result](https://arxiv.org/abs/1010.1123v1) is prior work; the fibre
formula is its consequence for the $17:3$ weights. This section gives a complete written argument (`ARGUED`) and
directly verifies uniqueness in all algebraic types through a quartic-polynomial proof without an invariant
denominator.

## H.5.1 The Exact Fibre {#sec-ou-apph-weyl-exact-fibre}

Fix the same real Lorentz four-space $(V,g)$, spatial orientation, time orientation and observer domain
$\mathcal H^+$ as in [H.4.1](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-conventions). Retain its
conventions $*^2=-1$, $Q=E-iB$, $I_{\rm tr}=\operatorname{tr}Q^2$, $d=\operatorname{Re}I_{\rm tr}$ and the
quarter-normalized Bel–Robinson tensor $T_C$ of H.4, Eq. (10).

Define the labelled profile $\Phi_C:\mathcal H^+\to\mathbb R$ by
$\Phi_C(u)=\kappa_C(u)=(17\|E_C(u)\|^2+3\|B_C(u)\|^2)/10080$. All tensors in a fibre
below are real algebraic Weyl tensors on this same $(V,g)$, with its fixed orientation and time orientation, and
equality means equality at each identical observer $u$.

Put
$$
 \mathfrak F_C=\{D:\Phi_D=\Phi_C\},\qquad
 C_\theta=\cos\theta\,C+\sin\theta\,*C.
$$
When $I_{\rm tr}=a+ib\ne0$, define $K_C=(aC-b*C)/\sqrt{a^2+b^2}$; this symbol is used only in that case.
Then
$$
 \mathfrak F_C=
 \begin{cases}
 \{0\},&C=0,\\[1mm]
 \{C_\theta:\theta\in\mathbb R/(2\pi\mathbb Z)\},
       &C\ne0,\ I_{\rm tr}=0,\\[1mm]
 \{C,-C,K_C,-K_C\},
       &I_{\rm tr}=a+ib\ne0,
 \end{cases}
 \tag{F1}
$$
For every nonzero $C$, the real tensors $C,*C$ are linearly independent, so the tensor parametrization
$\theta\mapsto C_\theta$ has exact period $2\pi$. In the last line of (F1), the fibre has two elements precisely
when $b=0$, and otherwise has four distinct elements. More exactly, $K_C=C$ for $b=0,a>0$, and $K_C=-C$ for
$b=0,a<0$. If $a=0,b\ne0$, then $K_C=-\operatorname{sgn}(b)*C$ and the fibre is $\{C,-C,*C,-*C\}$. If $ab\ne0$,
then $K_C$ equals none of $C,-C,*C,-*C$. These are all coincidences. The proof in [H.5.5](#sec-ou-apph-weyl-phase)
establishes necessity in every Petrov type and the converse for every displayed tensor, using the extraction (36)
and duality calculation (37)–(38) proved in H.5.2.

For example, the purely electric type-D tensor in
[H.4, Eq. (34)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range-information) has only its sign
ambiguity. Rotating it by duality through $\pi/8$ gives four tensors, while a type-I tensor with distinct
eigenvalues $(1,\omega,\omega^2)$, where $\omega=e^{2\pi i/3}$, can have an entire circle. H.5.6 calculates these
examples explicitly.

## H.5.2 Extracting Tensor Data and Following Duality {#sec-ou-apph-weyl-extraction-duality}

By [H.4, Eq. (16)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range-proof),
$\kappa_C=\rho_C/252+d_C/1440$. The argument requires the entire function, rather than its range.

The entire scalar function retains the following exact tensor data. For two tensors $C,D$ on the same oriented,
time-oriented Lorentz space, with identical observer labels,
$$
 \kappa_C(u)=\kappa_D(u)\ \text{for every }u\in\mathcal H^+
 \quad\Longleftrightarrow\quad T_C=T_D\ \text{and}\ d_C=d_D.
\tag{36}
$$
Indeed, by H.4, Eq. (16) and homogeneity, equality on unit timelike vectors implies that the quartic polynomial
$$
 \frac{(T_C-T_D)(v,v,v,v)}{252}
       +\frac{d_C-d_D}{1440}\,g(v,v)^2
$$
vanishes on the open future timelike cone, and hence identically. A polynomial vanishing on an open subset of a real
vector space has all coefficients zero; alternatively differentiate it four times. Polarization gives the symmetric
tensor equality
$(T_C-T_D)/252+(d_C-d_D)g_{(ab}g_{cd)}/1440=0$, where symmetrization has unit weight, so
$g_{(ab}g_{cd)}=(g_{ab}g_{cd}+g_{ac}g_{bd}+g_{ad}g_{bc})/3$. Its trace uses complete trace-freeness of $T$ and
$g^{ab}g_{(ab}g_{cd)}=(4+1+1)g_{cd}/3=2g_{cd}$ in dimension four, so $d_C=d_D$, and then $T_C=T_D$. The converse
follows directly from H.4, Eq. (16). The sign example in
[H.4.6](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range-information) proves that these retained tensor
data still lose information about $C$; H.5.3–H.5.5 identify that loss completely.

Finally, unequal electric and magnetic weights make duality relevant. For
$$
 C_\theta=\cos\theta\,C+\sin\theta\,*C,
$$
one has, directly from $*^2=-1$,
$$
 E_\theta=\cos\theta E+\sin\theta B,\quad
 B_\theta=\cos\theta B-\sin\theta E,\quad
 Q_\theta=e^{i\theta}Q.
\tag{37}
$$
Thus $\rho_C$, $T_C$, and $\xi$ are duality invariant (for $T$, substitute in H.4, Eq. (10)), whereas
$$
 \kappa_{C_\theta}(u)=\frac{\rho_C(u)}{252}
             +\frac{\operatorname{Re}(e^{2i\theta}I_{\rm tr})}{1440},
 \qquad
 m_{C_\theta}=\frac\xi{252}
             +\frac{\operatorname{Re}(e^{2i\theta}I_{\rm tr})}{1440}.
\tag{38}
$$
Their excess [H.4, Eq. (33)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range-information), Petrov type,
and minimizer set are unchanged. For the last assertion either use that multiplication of $Q$ by a nonzero phase
preserves its algebraic type and real orthonormal eigentriad property, or compute
$[E_\theta,B_\theta]=[E,B]$.
The readout is invariant under all duality rotations exactly when $I_{\rm tr}=0$: this is sufficient in (38), and
necessary because a nonzero complex number has nonconstant real part under all rotations $e^{2i\theta}$. Over all
duality phases its endpoint ranges through
$$
 \left[\frac\xi{252}-\frac{|I_{\rm tr}|}{1440},
       \frac\xi{252}+\frac{|I_{\rm tr}|}{1440}\right].
\tag{39}
$$
This interval is nonnegative because $|I_{\rm tr}|\leq L=4\xi$; this inequality follows from the triangle
inequality in $\sum_i\lambda_i^2$. As a concrete check, the dual of the purely electric D example in H.4, Eq. (34)
has $E'=0$, $B'=-E_D$. Its endpoint is $3\cdot6/10080=1/560$, whereas the original endpoint is $17/1680$.
Therefore duality invariance of the equally weighted superenergy does not imply duality invariance of the weighted
reading in H.4, Eq. (1).

The extraction (36) reduces tensor identifiability to two questions: which real Weyl tensors have a given
Bel–Robinson tensor, and which of those have the prescribed value of $d$ ? The first question is the established
reconstruction result of [Ferrando–Sáez (FR), Introduction and section 5](https://arxiv.org/abs/1010.1123v1). We
state its precise algebraic content and match its conventions before imposing the additional scalar condition.

## H.5.3 The Established Reconstruction and All Its Cases {#sec-ou-apph-weyl-reconstruction-input}

For a nonzero real algebraic Weyl tensor on a fixed oriented Lorentz four-space, its Bel–Robinson tensor in the
quarter normalization of H.4, Eq. (10) determines it up to a duality rotation. In particular, for nonzero real
algebraic Weyl tensors $C,D$ on this same space,
$$
 T_D=T_C
 \quad\Longleftrightarrow\quad
 D=\cos\theta\,C+\sin\theta\,*C
 \text{ for some }\theta\in\mathbb R.
 \tag{F2}
$$
The forward implication is the uniqueness part of
[FR, Introduction, problem (III), and §5, all five reconstruction cases](https://arxiv.org/abs/1010.1123v1). The
reverse implication is the direct substitution in H.4, Eq. (10) already used in (37)–(38). This is a statement about
tensors with their slots identified, and carries no Lorentz quotient or relabelling of observers.

Here is the convention dictionary. The real Weyl tensor denoted $W$ in [FR] is our $C$, and
[FR, (1), source label `BR-1`](https://arxiv.org/abs/1010.1123v1) defines exactly (10), including the factor $1/4$.
Its self-dual tensor is
$$
 \widehat{\mathcal W}=\tfrac12(C-i*C)=\tfrac12\mathcal C,
$$
and its self-dual bivector made from a real two-form $A$ is $(A-i*A)/\sqrt2$. Both sources use $*F=iF$ for
self-duality and signature $(-+++)$; we take their Hodge operator with the fixed orientation of H.4.1. Reversing
that orientation conjugates all self-dual expressions and reverses the phase parameter, leaving (F2) and the real
fibre unchanged. The $1/\sqrt2$ bivector normalization changes neither eigendirections nor the real tensors being
compared.

In [FR, Appendix A.2](https://arxiv.org/abs/1010.1123v1) the action of a self-dual double two-form on a bivector is
$\widehat{\mathcal W}(F)_{ab}=\tfrac12\widehat{\mathcal W}_{ab}{}^{cd}F_{cd}$. Thus its operator is $-\mathscr C$,
with $\mathscr C$ defined in H.4, Eq. (5). Its eigenvalues $\widehat\lambda_i$ and trace invariants
$a_{\rm FR},b_{\rm FR}$ consequently satisfy
$$
 \widehat\lambda_i=-\lambda_i,\qquad
 a_{\rm FR}=I_{\rm tr},\qquad b_{\rm FR}=-J_{\rm tr}.
 \tag{F3}
$$
The ratio $M=a_{\rm FR}^3/b_{\rm FR}^2-6$ is therefore $I_{\rm tr}^3/J_{\rm tr}^2-6$ when $J_{\rm tr}\ne0$. The
opposite operator sign does not alter the zero conditions, Petrov type or the uniqueness assertion. Directly,
$\widehat{\mathcal W}(C_\theta)=e^{i\theta}\widehat{\mathcal W}(C)$, in agreement with (37).

To see explicitly that the cited reconstruction covers every nonzero tensor here, regard $T$ as the endomorphism
$\mathscr T$ of the nine-dimensional real space of trace-free symmetric two-tensors, with
$(\mathscr T X)_{ab}=T_{ab}{}^{cd}X_{cd}$. Its complex eigenvalues, counted with algebraic multiplicity, are the
nine products $\widehat\lambda_i\overline{\widehat\lambda_j}$, by
[FR, §2.2, eigenvalue lemma](https://arxiv.org/abs/1010.1123v1). Hence
$$
 \operatorname{Tr}\mathscr T^2=|I_{\rm tr}|^2,
 \qquad \operatorname{Tr}\mathscr T^3=|J_{\rm tr}|^2.
 \tag{F4}
$$
Indeed the sum of the $k$-th powers of these nine eigenvalues is $\bigl|\sum_i\widehat\lambda_i^k\bigr|^2$. Trace
equals the sum of the eigenvalue powers even with Jordan blocks, since the strictly upper triangular part of each
Jordan block contributes zero to the trace of every power. These are operator traces; $\mathscr T^2=0$ is a stronger
condition than its trace vanishing.

| Weyl case here | Bel–Robinson hypotheses | Reconstruction statement in [FR] |
| --- | --- | --- |
| $I_{\rm tr}J_{\rm tr}\ne0$, including all II and D and the remaining I cases | $\operatorname{Tr}\mathscr T^2\ne0$, $\operatorname{Tr}\mathscr T^3\ne0$ | §5.1, “Generic case”, source theorem `theore-regular` |
| N | $\mathscr T\ne0$, $\mathscr T^2=0$ | §5.2, “Type N”, source theorem `theorem-N` |
| III | $\mathscr T^3=0$, $\mathscr T^2\ne0$ | §5.3, “Type III”, source theorem `theorem-III` |
| I with $J_{\rm tr}=0$, $I_{\rm tr}\ne0$ | $\operatorname{Tr}\mathscr T^3=0$, $\operatorname{Tr}\mathscr T^2\ne0$ | §5.4, “Type $\mathrm{IM}^{\infty}$”, source theorem `theorem-I-infinit` |
| I with $I_{\rm tr}=0$, $J_{\rm tr}\ne0$ | $\operatorname{Tr}\mathscr T^2=0$, $\operatorname{Tr}\mathscr T^3\ne0$ | §5.5, “Type $\mathrm{IM}^{[-6]}$”, source theorem `theorem-I-6` |

For the fourth row, H.4, Eq. (7) has the distinct roots $0,\pm\sqrt{I_{\rm tr}/2}$, so this really is type I, with
one zero eigenvalue. For the fifth row it has three distinct cube roots of $J_{\rm tr}/3$; their common modulus and
ratios give $M=-6$. If both invariants vanish, H.4, Eq. (7) and the minimal-polynomial classification leave only
III, N and O. The nonzero cases III and N are separated by the BR nilpotence conditions in [FR, §§2.2, 3.4–3.5,
5.2–5.3]. Thus the table exhausts every nonzero case, including the two exceptional type-I classes; it does not
infer nilpotence merely from vanishing traces.

For the present application $T$ is already the Bel–Robinson tensor of an admitted real Weyl tensor. Moreover $C\ne0$
implies $T_C\ne0$ by H.4, Eqs. (9)–(11). The nonzero and image hypotheses of the reconstruction theorems are
therefore satisfied. Their proofs and canonical forms are pointwise algebra: no divergence condition, field
equation, or neighboring spacetime is required. We use their uniqueness conclusion (F2), rather than constructing a
general reconstruction algorithm anew.

## H.5.4 A Uniform Uniqueness Proof Without Invariant Denominators {#sec-ou-apph-weyl-uniform-uniqueness}

The uniqueness implication in (F2) can be verified uniformly by the usual Weyl quartic. Fix the tetrad of H.4.1, let
$z\in\mathbb C$, and put
$$
 t=1+|z|^2,\qquad
 n=\frac{(z+\bar z,\,-i(z-\bar z),\,1-|z|^2)}{t},
 \qquad k=t(e_0-n),
$$
$$
 v(z)=(1-z^2,\ i(1+z^2),\ -2z)^{\mathsf T},
 \qquad p_Q(z)=v(z)^{\mathsf T}Qv(z).
$$
Here $n$ is a real spatial unit vector, $k$ is future null, and the dot product for complex spatial vectors is
bilinear. Substitution gives $v\cdot v=0$, $v\cdot\bar v=2t^2$, $v\cdot n=0$, and
$\operatorname{Re}(v)\times\operatorname{Im}(v)=t^2n$. Thus $v=t(a+ib)$ for a properly oriented real orthonormal
triad $(a,b,n)$.

In the quarter normalization of H.4, Eq. (10), the exact identity is
$$
 T_C(k,k,k,k)=|p_Q(z)|^2.                         \tag{U1}
$$
To verify its sign and constant, first take $z=0$, so $k=e_0-e_3$ and $v=e_1+ie_2$. Set $S_{ab}=C_{acbd}k^ck^d$
and $\widetilde S_{ab}=(*C)_{acbd}k^ck^d$. Both annihilate $k$. For any symmetric tensor $S$ annihilating this $k$
, $S_{a0}=S_{a3}$; its Lorentzian squared norm therefore reduces to the squared norm of its $1,2$ screen block. Its
trace-free property gives $S_{22}=-S_{11}$. From
[H.4, Eq. (40)](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction),
$$
 S_{11}=\alpha=E_{11}-E_{22}+2B_{12},\qquad
 S_{12}=\beta=2E_{12}-B_{11}+B_{22}.
$$
Replacing $(E,B)$ by $(B,-E)$ gives $\widetilde S_{11}=-\beta$, $\widetilde S_{12}=\alpha$, and
$\widetilde S_{22}=\beta$. Hence H.4, Eq. (10) yields
$$
 T_C(k,k,k,k)=\tfrac14(S_{ab}S^{ab}
                 +\widetilde S_{ab}\widetilde S^{ab})
              =\alpha^2+\beta^2
              =|Q_{11}-Q_{22}+2iQ_{12}|^2.
$$
This proves (U1) at $z=0$ for arbitrary $Q$. A proper spatial rotation takes $(e_1,e_2,e_3)$ to $(a,b,n)$.
Applying the same identity in that frame and scaling $k$ by $t$ proves (U1) for every $z$, since $p_Q$ scales by
$t^2$.

The map $Q\mapsto p_Q$ on complex symmetric trace-free $3\times3$ matrices is injective. Its five coefficients, in
increasing powers of $z$, are
$$
 Q_{11}-Q_{22}+2iQ_{12},\quad
 -4(Q_{13}+iQ_{23}),\quad 6Q_{33},\quad
 4(Q_{13}-iQ_{23}),\quad Q_{11}-Q_{22}-2iQ_{12}.
 \tag{U2}
$$
They recover $Q_{33}$, $Q_{11}-Q_{22}$, and all off-diagonal entries; the trace condition then recovers
$Q_{11}+Q_{22}$.

If $T_C=T_D$, (U1) gives $|p_{Q_C}(z)|^2=|p_{Q_D}(z)|^2$ for every $z\in\mathbb C$. Write the coefficient vectors
as $(c_0,\ldots,c_4)$, $(d_0,\ldots,d_4)$. The equality implies $c_i\bar c_j=d_i\bar d_j$ for all $i,j$: after
$z=x+iy$, $\bar z=x-iy$, it is a polynomial identity in real $x,y$; the invertible complex linear substitution
$(x,y)\leftrightarrow(z,\bar z)$ makes the monomials $z^i\bar z^j$ independent. If $C\ne0$, H.4, Eq. (40), and (U2)
imply that some $c_j\ne0$. Then $|d_j|=|c_j|>0$, and comparison of the $j$-th column gives $d_i=\eta c_i$ for
every $i$, where $\eta=d_j/c_j$ has $|\eta|=1$. By (U2), $Q_D=\eta Q_C$. Write $\eta=e^{i\theta}$; (37) and the
uniqueness in H.4, Eq. (40) give $D=C_\theta$. This verifies precisely the established uniqueness implication of
(F2) for all algebraic types, including both exceptional type-I classes, without an invariant denominator.

## H.5.5 Necessity, Converse and All Phase Coincidences {#sec-ou-apph-weyl-phase}

First, $*C$ is again a real algebraic Weyl tensor. Left and right duality agree for Weyl tensors, and the Hodge
operator on either antisymmetric pair squares to $-1$. The same assertion also follows by applying the
reconstruction in H.4, Eq. (40) to the symmetric trace-free pair $(B,-E)$. Consequently every $C_\theta$ is
admitted. If $pC+q*C=0$ with real $p,q$, applying $p\operatorname{Id}-q*$ gives $(p^2+q^2)C=0$. For $C\ne0$ this
forces $p=q=0$. This proves the independence in the fibre formula (F1) and, by equality of the sine and cosine
coefficients, the exact tensor period $2\pi$.

If $C=0$ and $\Phi_D=\Phi_C$, then $\kappa_D(u)=0$ at any one finite observer. H.4, Eq. (9), forces $D=0$.
Conversely the zero tensor has zero profile. This proves the first line of (F1) separately, without dividing by a
vanishing invariant or applying a nonzero reconstruction theorem.

Now let $C\ne0$ and $\Phi_D=\Phi_C$. Equation (36) gives $T_D=T_C\ne0$ and $d_D=d_C$. By (F2), $D=C_\theta$ for
some real phase. Equations (37)–(38) show that the remaining condition is exactly
$$
 \operatorname{Re}(e^{2i\theta}I_{\rm tr})
       =\operatorname{Re}I_{\rm tr}.
 \tag{F5}
$$
If $I_{\rm tr}=0$, every phase satisfies (F5). Conversely every phase preserves $T$ and $d=0$, so (36) gives
equality of the whole labelled profile. Independence shows that this fibre is the full circle with no repeated
tensors except at phases differing by $2\pi$. This reasoning covers both nilpotent tensors and nonnilpotent type-I
tensors with $I_{\rm tr}=0$.

If $I_{\rm tr}=a+ib\ne0$, set $r=|I_{\rm tr}|>0$ and choose $\phi$ modulo $2\pi$ with $I_{\rm tr}=r e^{i\phi}$.
Condition (F5) becomes
$$
 \cos(2\theta+\phi)=\cos\phi
 \quad\Longleftrightarrow\quad
 \theta\in\pi\mathbb Z\ \cup\ (-\phi+\pi\mathbb Z).
 \tag{F6}
$$
For example, the equivalence follows by factoring the difference of the cosines as $-2\sin(\theta+\phi)\sin\theta$.
The first phase family gives $C,-C$; the second gives $K_C,-K_C$, because
$$
 C_{-\phi}=\cos\phi\,C-\sin\phi\,*C
       =\frac{aC-b*C}{r}=K_C.
 \tag{F7}
$$
Every one of these tensors conversely has the required profile: its BR tensor is $T_C$, and its quadratic trace
invariant is either $I_{\rm tr}$ or $\overline{I_{\rm tr}}$, whose real parts agree. Equation (36) then applies at
every identical observer. This establishes both inclusions of the fibre formula for every admitted tensor, without a
generic-invariant restriction.

Independence of $C,*C$ also settles all cardinalities and coincidences. The coefficient vector of $K_C$ in this real
basis is $(a/r,-b/r)$, of Euclidean length one. It is $(1,0)$ precisely when $b=0,a>0$, and $(-1,0)$ precisely
when $b=0,a<0$. It is $(0,1)$ precisely when $a=0,b<0$, and $(0,-1)$ precisely when $a=0,b>0$. If $b\ne0$,
neither $K_C$ nor $-K_C$ equals $C$ or $-C$; neither tensor equals its own negative, since it is nonzero. Thus
there are four distinct elements exactly for nonreal $I_{\rm tr}$, with the purely imaginary case giving
$\{\pm C,\pm*C\}$. For real nonzero $I_{\rm tr}$, the two phase families in (F6) coincide and leave exactly
$\{C,-C\}$. For $ab\ne0$, the four coefficient vectors also exclude $\pm*C$. There are no further cases. The
profile as a function of the duality phase has exact period $\pi$ when $I_{\rm tr}\ne0$, by (38), and is constant
when $I_{\rm tr}=0$; this differs from the exact $2\pi$ period of the nonzero tensor circle.

## H.5.6 Exact Fibre Examples {#sec-ou-apph-weyl-fibre-examples}

Let $C_0$ be the purely electric D tensor in H.4, Eq. (34), and write $A_\alpha=\cos\alpha\,C_0+\sin\alpha\,*C_0$.
Here the letter $A$ distinguishes the chosen family from a general $C$. Since $I_{\rm tr}(C_0)=6$, the complete,
observer-labelled formula is
$$
 \Phi_{A_\alpha}(u)=\frac{\rho_{C_0}(u)}{252}
                  +\frac{6\cos(2\alpha)}{1440},
 \quad I_{\rm tr}(A_\alpha)=6e^{2i\alpha},
 \quad K_{A_\alpha}=A_{-\alpha}.
 \tag{F8}
$$
The last equality follows by composing the duality rotations in (F7).

| Choice | Exact invariant | Fibre |
| --- | --- | --- |
| $A_0=C_0$ | $6$ | $\{C_0,-C_0\}$ |
| $A_{\pi/2}=*C_0$ | $-6$ | $\{*C_0,-*C_0\}$ |
| $A_{\pi/8}$ | $3\sqrt2(1+i)$ | $\{\pm A_{\pi/8},\pm A_{-\pi/8}\}$, four distinct tensors |
| $A_{\pi/4}$ | $6i$ | $\{\pm A_{\pi/4},\pm*A_{\pi/4}\}$, four distinct tensors, since $K_{A_{\pi/4}}=-*A_{\pi/4}$ |

For a nonzero type-I zero-invariant example, put $\omega=-\tfrac12+i\tfrac{\sqrt3}{2}$, so $\omega^3=1$ and
$1+\omega+\omega^2=0$, and use H.4, Eq. (40) to construct $C_Z$ from
$$
 Q_Z=\operatorname{diag}(1,\omega,\omega^2),\qquad
 E_Z=\operatorname{diag}(1,-\tfrac12,-\tfrac12),\quad
 B_Z=\operatorname{diag}(0,-\tfrac{\sqrt3}{2},\tfrac{\sqrt3}{2}).
 \tag{F9}
$$
Its eigenvalues are distinct, $I_{\rm tr}=1+\omega^2+\omega^4=0$, $J_{\rm tr}=3$, and $L=3$. Thus it is the
$\mathrm{IM}^{[-6]}$ case, and its entire duality circle is its fibre. At the displayed principal observer,
$E_Z^2=B_Z^2=3/2$, $\rho=3/4$, and $\kappa=m=1/336>0$. In particular a zero quadratic trace invariant does not
imply nilpotence, a zero endpoint, or a nonattained endpoint. The type-I purely electric tensor $C_I$ in H.4, Eq.
(34), on the other hand, has $I_{\rm tr}=6$ and $J_{\rm tr}=0$; the $\mathrm{IM}^{\infty}$ row of the
reconstruction input applies and gives its fibre exactly as $\{C_I,-C_I\}$.

Each of the N and III tensors in H.4, Eq. (35) also has its own full duality circle as fibre, since each is nonzero
with $I_{\rm tr}=0$. Those two circles are different fibres: multiplying $Q$ by a nonzero phase preserves its
nilpotence index, whereas H.4, Eq. (35) has indices two and three. Their equal values at the displayed observer and
their equal ranges therefore do not imply equality of their labelled profiles. The zero tensor has the singleton
fibre already proved. These examples illustrate the universal argument (36), (F2), and (F5)–(F7); they are not a
replacement for it.

## H.5.7 The Conditional Local Volume Interpretation {#sec-ou-apph-weyl-conditional-volume}

The algebraic theorem concerns the weighted reading as a defined functional. To interpret it as a local volume
coefficient, take separately a smooth time-oriented Lorentz four-manifold, a point $p$, and a fixed
$u\in\mathcal H^+_p$. Assume Ricci flatness on a neighborhood and a sufficiently small relatively compact, causally
convex convex normal neighborhood containing the closures of the intervals with tips
$p_\pm=\exp_p(\pm\tau u/2)$, for some $\tau_0>0$ and every $0<\tau<\tau_0$. Here $\tau$ is their full geodesic
proper-time separation. If the separate
[fixed-observer coefficient formula of H.3](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond)
is used under these hypotheses, it reads
$$
 \frac{24\,\operatorname{Vol}(I^+(p_-)\cap I^-(p_+))}{\pi\tau^4}
 =1+\tau^4\kappa_{C(p)}(u)+O_u(\tau^6).
\tag{41}
$$
For this interpretation (41) is the separate geometric input, not a consequence of the principal-observer results.
Dividing its remainder by $\tau^4$ and taking $\tau\to0^+$ for this fixed metric, point and observer gives
$$
 \lim_{\tau\to0^+}\tau^{-4}
 \left[\frac{24\,\operatorname{Vol}(I^+(p_-)\cap I^-(p_+))}{\pi\tau^4}-1\right]
 =\kappa_{C(p)}(u).
\tag{42}
$$
Only after taking this limit does the range classification in H.4 determine the range or infimum as $u$ varies. In
particular, the nonattaining endpoints in II, III and N are limits of the coefficients (42). Neither (41) with an
observer-dependent remainder nor the algebraic theorem supplies a uniform neighborhood size or remainder over
unbounded boosts. Exchanging the two limits, minimizing a finite-duration volume, or allowing $u=u(\tau)$ inside
(41) would require additional uniform geometric estimates. The local interpretation presupposes the stated
Lorentzian and vacuum hypotheses and supplies no derivation of them.

If the entire coefficient function (42) is known on this one identified tangent Lorentz space, the fibre formula
(F1) gives exactly its pointwise Weyl fibre. Its use still takes $\tau\to0$ separately at each fixed observer before
comparing observers. This tensor identification supplies no global metric or spacetime reconstruction or
first-principles derivation of the assumed Lorentzian model.

As in [H.3](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond), the book retains **4/4 model
witnesses and 0/4 first-principles derivations**.

## H.5.8 Primary Sources and Dependencies {#sec-ou-apph-weyl-fibre-sources}

[FR] Joan Josep Ferrando and Juan Antonio Sáez, *Obtaining the Weyl tensor from the Bel–Robinson tensor*, General
Relativity and Gravitation **42** (2010), 1469–1490, DOI
[10.1007/s10714-009-0921-8](https://doi.org/10.1007/s10714-009-0921-8),
[arXiv:1010.1123v1](https://arxiv.org/abs/1010.1123v1). The uses here are the Introduction's uniqueness statement;
§2's Weyl/BR classification and eigenvalue relation; §5's generic and four exceptional reconstruction cases; and
Appendix A's endomorphism conventions. The precise translation to the conventions of H.4.1 is (F3)–(F4). Its general
reconstruction is prior work; (F1) is the residual consequence of applying (36) and the scalar condition (F5).

- **FS and WCN.** The principal-observer densities, equality cases and loci use
[FS, arXiv:1111.2755v2, section 6](https://arxiv.org/abs/1111.2755v2) and
[WCN, arXiv:2007.15384v2, sections 3, 5.1 and 5.3](https://arxiv.org/abs/2007.15384v2). Full bibliographic details
and normalization matches are in [H.4.3](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-principal-input) and
[H.4.8](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-spectrum-sources).

- **Public book dependencies.** [H.4.1](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-conventions) fixes the
algebraic objects and trace conventions; [H.4.2–H.4.5](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-range)
give the six ranges and boost boundaries;
[H.4.7](appendix-h-weyl-observer-spectrum.md#sec-ou-apph-weyl-real-reconstruction) proves the real electric–magnetic
reconstruction; [H.3](appendix-h-vacuum-causal-diamond.md#sec-ou-apph-vacuum-causal-diamond) gives the separate
geometric coefficient and its full proof.

With the pointwise fibre determined, one can ask whether its phase can vary smoothly with position.
[H.6](appendix-h-weyl-relative-phases.md#sec-ou-apph-weyl-relative-phases) compares two already source-free
equal-profile candidates on an additionally stipulated smooth Lorentzian background, giving the complete real
annihilator, local integrability, global period and zero-boundary conditions for their relative phase.
