# J.5.19 The general $(k+1)$-slot family: the threshold $\tfrac1{k+1}$ and the $7+1$ split of eight cells {#sec-klein64-k-slot-family}

The five-slot family of Section 1 of [J.5.13](appendix-j-s05-s13-klein64-lead-constant.md#sec-klein64-lead-constant) consists of states whose first share has four cells and whose second share has one. This page replaces the four cells of the first share by $k$ cells ($k\ge2$); a beat is still "decohere in the cell basis with retention $c$, then square", and the result is a family on $k+1$ cells (Section 1). For $k\le4$ the family fits into the two-share model of J.5; for $k\ge5$ it is not part of the $4+4$ split of J.5: it is the same kind of beat acting on $k+1$ cells, and $k=7$ splits eight cells as $7+1$, so the results for $k=7$ are not results about the two-share model of J.5. The four quadrants, the quadrant theorem, the existence theorem and the entry theorem of [J.5.18](appendix-j-s05-s18-klein64-family-orbits.md#sec-klein64-family-orbits) hold for every $k\ge2$, with proofs that change only a few constants; along orbits of the third kind the ratio of the weights tends to $k$ (Section 2). The threshold is $\tfrac1{k+1}$: the first share wins when the top eigenvalue of the block $W$ is simple, its unit eigenvector has weight less than $\tfrac1{k+1}$ on the second share and $d\ge0$, or when the single cell of the second share is less than $\tfrac1{k+1}$ of the top eigenvalue of the whole state; in both forms $\tfrac1{k+1}$ cannot be raised (Section 3). The trapping region $\mathfrak T$ is forward invariant for every $k$, and the trap theorem holds for every $k\ge2$ and every $0<c<1$ (hand derivation, without a rate); the version with a rate has a hand proof for $c<1/\sqrt k$ and a computer-assisted proof for every $0<c<1$ when $k=2,3,4,5,7$, while for $k\ge20$ the family of potentials of J.5.13 fails, for every choice of constant, on some range of $c$ (Section 4). The saddle-node retention on the symmetric line is $c_{\mathrm{sn}}(k)=2\sqrt k/(\sqrt k+1)^2$, and the double fixed point there is, for every $k$, exactly the state whose top eigenvalue is half of the trace (Section 5). For $k=7$ several quantities of the $7+1$ split of eight cells correspond algebraically to quantities of the eight-cell picture of Chapter 39 (Section 6). The only directions that keep the shape "several cells of equal amplitude" in all three vertex frames of J.5 are those on $1$, $2$ or $4$ cells (Section 7).

Evidence. Section 1, Section 2, Section 3, the forward invariance, the trap theorem, the rate for $c<1/\sqrt k$, the reduction and the paragraph on large $k$ in Section 4, and everything in Section 5 except the table of multipliers are hand derivations; their identities (the beat, (E1) to (E6), the characteristic polynomial, the form with $J$, the formula linking $\chi$ to the weight, the solution in Lemma L, $\Upsilon$ and $c_{\mathrm{sn}}$, the three determinants of the transverse block, the recursion on $\mathfrak T$ and the formula for $\delta'-qh'$) were also checked in sympy with $k$ as a symbol, the beat was also checked by squaring explicit matrices for $k=2,\dots,8$, and the positivity of the four witness states of the existence theorem for every $k\ge2$ and $0<c<1$ was also checked by symbolic simplification. The per-beat factor of Section 4 for $k=2,3,5,7$ (the trap theorem with a rate) is a computer-assisted proof, proved separately by two independently written programs using exact rational numbers only; it is not a formal verification, and the programs are not in the book repository. The version with a rate for $k=4$ is the result of Section 3 of J.5.13. The statement "the second share wins" that follows from the trap theorem (the second kind in the quadrant theorem, the entry theorem) holds for every $k\ge2$ and every $0<c<1$. The counterexample past the bound, the counterexamples for spoiled constants and the obstructions for $k=12$ and $k=20,30,100$ in Section 4 are exact computations (exact rational arithmetic); Section 7 is an exact finite enumeration. The bad ranges in Section 4, the decimals in the table of Section 5 and all of Section 8 are numerics only (`NUM`). Section 6 and the last paragraph of Section 7 are interpretation. For $k\le4$ the results of this page all start from the gate-label reading of J.5 (`MODEL`) and are read with signed permutation gates only; for $k\ge5$ they are statements about this beat only. Section 9 lists what is not proved; within it, the statement about the two exceptional classes of Proposition C3 in the item on $b<0$ is a hand derivation, with the two inequalities for the multipliers given by symbolic computation (with $k$ as a symbol), and it also uses the stable manifold theorem.

**Notation.** From J.5, with unchanged meaning: $c=1-\eta$, the three vertex frames (the axis frame, the even half-integer frame and the odd half-integer frame) and the three root frames. From J.5.13, with unchanged meaning: from Section 1, $a,b,g,\delta$, $h=a+b$, $q=\delta/h$, $d=h-\delta$, the block $W$ with $\lambda_W\ge\lambda_W^-$, the unit eigenvector $(\upsilon_1,\upsilon_2)$ (taken with $\upsilon_1,\upsilon_2\ge0$), the symmetric line and the flipped symmetric line, $x=b/h$ and $\Upsilon$, $x_\pm$, $\mathcal G_1,\mathcal G_2,\mathcal G$, the trapping region $\mathfrak T=\{\delta\ge h,\ g\ge\lvert b\rvert\}$, the seven steps of (ii), $\varpi$, $V$ and $L(x)$; from Section 3, $\mathfrak s=\delta-h$, $\mathfrak n=g^2-b^2$, $\mathfrak P$, $\kappa_{\mathfrak T}$, $\mathfrak m$, $\bar{\mathfrak m}$, $\mathfrak R$ and $\varphi$; from Section 8, $\Lambda=\lambda_{\max}(\rho)$ and $U=\operatorname{Tr}D/\Lambda$ (in this family $\operatorname{Tr}D=\delta$). From J.5.18, with unchanged meaning: the four quadrants $\mathrm I$ to $\mathrm{IV}$ and $\operatorname{int}\mathrm I,\operatorname{int}\mathrm{III}$, $\xi=\chi/g$, $\omega=(b-g)/\mathfrak s$, Lemmas Q0 to Q4, Lemma L, Lemma R, B1 to B5, $\mathcal B_{\mathrm I},\mathcal B_{\mathrm{III}},\mathcal C,\mathcal S_{\mathrm{II}},\mathcal S_{\mathrm{IV}}$, $\Phi_{\mathrm{lo}}=d/\delta$ and $m_{\mathrm{lo}}$, $J$ and $\psi$. What changes with $k$: $J_k$ is the all-ones matrix of order $k$, $\mathbf 1=\mathbf 1_k$, the flat state (the corner) is $I_{k+1}/(k+1)$, $\alpha=h+(k-1)b$, $\chi=d+(k-1)(b-g)$, $J=\operatorname{diag}(I_k,-k)$, $\psi=(\mathbf 1;1)$, $m_{\mathrm{lo}}=\tfrac{2(1-c^2)}{1+kc^2}$, the formulas for $\kappa_{\mathfrak T}$ and $\mathfrak m$ are in Section 4, and the formulas for the block $W$, $\Upsilon$, $x_\pm$, $V$, $L(x)$, $\varphi$ and $P_\mp$ of Section 4 also contain $k$ and are given in the sections where they occur; for $k=4$ all of these return to their earlier meaning. "The first share wins" means $q_n\to0$ along the orbit, and "the second share wins" means $q_n\to\infty$; the ratio of the weights of the two shares is $kh/\delta=k/q$. A prime denotes the value after one beat (unnormalized), and a subscript $n$ the value at beat $n$. On this page $k$ is the number of cells of the first share. Symbols introduced on this page are local to it and unrelated to letters of the same name in J.5, J.5.13 and J.5.18: $K=h+(k-1)cb+\delta$, $\bar h_k$ in Section 3, $\mathfrak q_1,\mathfrak q_2$, $\kappa_{\mathrm{lo}},\kappa_{\mathrm{hi}}$, $Z_k$, $Y_k$ in Section 4 and $\mathcal Z$, $Q$, $Q_c$, $\gamma$, $n_0$, $n_1$ in the proof of the trap theorem, $M$ and $c_{\mathrm{sn}}(k)$ in Section 5, the mixing parameter $\nu$ in Section 6, the number of cells $m$ in Section 7, and $b_-$ and $q^*$ in Section 9. The quantities $k_1,k_2,k_3$ of Section 4 of J.5.18 and the other potentials of its Section 6 are not used here.

## The family, the beat and two quantities

**The family and the beat (definition).** Let $k\ge2$. Consider real symmetric states on $k+1$ cells

$$
\rho=\begin{pmatrix}A&B\\ B^{\!\top}&D\end{pmatrix},\qquad A=aI_k+bJ_k,\qquad B=g\,\mathbf 1,\qquad D=\delta .
$$

A beat decoheres in the cell basis with retention $c$ (off-diagonal entries are multiplied by $c$) and then squares. The family is closed under the beat, and unnormalized

$$
h'=h^2+(k-1)c^2b^2+c^2g^2,\qquad b'=c\bigl(2hb+(k-2)cb^2+cg^2\bigr),\qquad g'=cg\bigl(h+(k-1)cb+\delta\bigr),\qquad \delta'=\delta^2+kc^2g^2 .
$$

The beat is homogeneous of degree two in $(h,b,g,\delta)$, so normalizing or not changes neither $q$ nor the ratio $kh/\delta$ of the weights of the two shares. Changing the sign of the single cell of the second share gives $g\ge0$. For $k=4$ this is the five-slot family of Section 1 of J.5.13 and its beat.

**Where the family lives (interpretation).** The states of J.5 are $8\times8$ matrices with two shares of four cells each; the five-slot family of J.5.13 uses the four cells of the first share and one cell of the second, and arises from the two-share reading of J.5 and the signed permutation gates. For $k\le4$, placing the first share on $k$ of its four cells and setting the other cells to zero gives a state of the two-share model; zero cells stay zero under decoherence and squaring, so the beat of this page is the beat of the axis frame there. For $k\ge5$ the first share does not fit in four cells, and the family is not part of the $4+4$ split of J.5: it is the same kind of beat acting on $k+1$ cells, split into $k$ cells and one cell. For $k=7$ eight cells are split as $7+1$, which differs from the $4+4$ of J.5; the results of this page for $k=7$ are not results about the two-share model of J.5.

**Positive semidefiniteness (hand derivation).** The characteristic polynomial is $(a-x)^{k-1}\bigl((\alpha-x)(\delta-x)-kg^2\bigr)$: on $\mathbf 1^\perp$ (of dimension $k-1$) $\rho$ acts as $a$, and on the plane spanned by $\mathbf 1/\sqrt k$ and the cell of the second share it is the block

$$
W=\begin{pmatrix}\alpha&\sqrt k\,g\\ \sqrt k\,g&\delta\end{pmatrix},\qquad \alpha=h+(k-1)b .
$$

So $\rho\succeq0$ if and only if $b\le h$ (that is, $a\ge0$), $\alpha\ge0$, $\delta\ge0$ and $kg^2\le\alpha\delta$. The condition $\delta\ge0$ cannot be dropped: when $\alpha=0$, $kg^2\le\alpha\delta$ only gives $g=0$ and says nothing about the sign of $\delta$. Consequences used below: $-\tfrac1{k-1}h\le b\le h$; $\alpha\le kh$, so $g^2\le h\delta$, $2g\le h+\delta$, and $g\le h$ when $\delta\le h$.

**Positivity (hand derivation).** Write $K=h+(k-1)cb+\delta$, so that $g'=cgK$. Let $0<c<1$ and let the state be nonzero. For $b\ge0$, $K\ge h+\delta>0$ ($h=\delta=0$ forces the zero state); for $b<0$, $h+(k-1)cb=\alpha+(k-1)(1-c)\lvert b\rvert>0$. So $K>0$, and $g>0$ implies $g'>0$. For $c=1$, $K=\alpha+\delta\ge0$, and $K=0$ happens exactly when $\alpha=\delta=g=0$ (for example $h=1$, $b=-\tfrac1{k-1}$, $g=\delta=0$); such a state has $\chi=0$, and after one beat $d'=h'>0$. When $g>0$, positive semidefiniteness gives $\alpha,\delta>0$, so $K>0$ also for $c=1$.

**Two quantities and four quadrants.** Write $d=h-\delta$ and $\chi=d+(k-1)(b-g)=\alpha-\delta-(k-1)g$. The four quadrants $\mathrm I$ to $\mathrm{IV}$ and $\operatorname{int}\mathrm I,\operatorname{int}\mathrm{III}$ are defined by the signs of $(d,\chi)$ as in Section 1 of J.5.18, and $\mathrm I=\mathcal G_1$. The symmetric line is $\delta=h$, $b=g$ ($d=\chi=0$, including the corner), where positive semidefiniteness requires $-\tfrac1k\le x\le1$ (with $g\ge0$, $0\le x\le1$); the flipped symmetric line is $\delta=h$, $b=-g$, where $\chi=-2(k-1)g$ and positive semidefiniteness requires $-\tfrac1k\le x\le0$. With $g\ge0$, $\mathrm I\cap\mathrm{III}$ is exactly the symmetric line, and a state off it lies in exactly one quadrant. Since $\tfrac1k\operatorname{Tr}A=h$, $d\ge0$ says that every cell of the first share is at least as heavy as the cell of the second share.

**$\chi$ and the weight of the top eigenvector (hand derivation).** $\upsilon_2^2$ is the weight on the second share of the unit eigenvector of $W$ for $\lambda_W$. From

$$
\bigl\langle(1,-\sqrt k),\,W(\sqrt k,1)\bigr\rangle=\sqrt k\,\chi=(\lambda_W-\lambda_W^-)\,(\upsilon_1-\sqrt k\,\upsilon_2)(\sqrt k\,\upsilon_1+\upsilon_2),
$$

as long as $\lambda_W>\lambda_W^-$, $\chi\ge0$ is equivalent to $\upsilon_2^2\le\tfrac1{k+1}$. Equality $\lambda_W=\lambda_W^-$ happens exactly when $g=0$ and $\alpha=\delta$; then $\chi=0$ and the eigenvector is not unique.

**In terms of $J$ (hand derivation).** With $J=\operatorname{diag}(I_k,-k)$ and $\psi=(\mathbf 1;1)$,

$$
d=\tfrac1k\operatorname{Tr}(\rho J),\qquad \chi=\tfrac1k\,\psi^{\!\top}\rho J\psi=\tfrac1{2k}\,\psi^{\!\top}(\rho J+J\rho)\psi,\qquad \psi^{\!\top}J\psi=0 .
$$

So $d\ge0$ says that the trace of $\rho$ against $J$ is nonnegative, and $\chi\ge0$ says that the same quantity is nonnegative along the isotropic vector $\psi$ of $J$. For $k=4$ these $J$ and $\psi$ are those of (c) in Section 7 of J.5.18, restricted to the five cells.

**Identities (hand derivation).** From the beat above:

- (E1) $d'=(h+\delta)d+(k-1)c^2(b^2-g^2)=\bigl(h+\delta-c^2(b+g)\bigr)d+c^2(b+g)\chi$.
- (E2) $\chi'=K\bigl(d+(k-1)c(b-g)\bigr)=K\bigl((1-c)d+c\chi\bigr)$.
- (E3) For $g>0$, $\xi'=\xi+\dfrac{1-c}{c}\cdot\dfrac dg$.
- (E4) $\mathfrak s'=(h+\delta)\mathfrak s-(k-1)c^2(b-g)(b+g)$, $(b-g)'=c\bigl[(b-g)\bigl(2h+(k-2)cb-cg\bigr)-g\,\mathfrak s\bigr]$.
- (E5) $a'=h'-b'=(h-cb)^2$; for $b<0$ this is $(h+c\lvert b\rvert)^2$, and $g$ drops out.
- (E6) On $d=-(k-1)c(b-g)$ (the states with $\chi'=0$), $d'=(k-1)c(b-g)\bigl(c(b+g)-(h+\delta)\bigr)$.

(E3) is (E2) divided by $g'=cgK$; the others are direct expansions. Combining the second form of (E1) with (E2),

$$
\begin{pmatrix}d'\\ \chi'\end{pmatrix}=V\begin{pmatrix}d\\ \chi\end{pmatrix},\qquad V=\begin{pmatrix}h+\delta-c^2(b+g)&c^2(b+g)\\ (1-c)K&cK\end{pmatrix}.
$$

## The quadrant theorem holds for every $k$

The proofs in Sections 1 to 4 of J.5.18 use only the identities of the previous section, three consequences of positive semidefiniteness ($b\le h$, $2g\le h+\delta$, and $g\le h$ when $\delta\le h$) and positivity; these hold for every $k\ge2$, so the arguments there apply step by step, and only the constants in the table below change with $k$. The only places that use $k\ge2$ are Q0 (for $k=1$, $(k-2)cb^2<0$) and $\alpha\le kh$.

| Place | $k=4$ (J.5.18) | General $k$ |
| --- | --- | --- |
| $b'$ in Q0 | $c(2hb+2cb^2+cg^2)$ | $c\bigl(2hb+(k-2)cb^2+cg^2\bigr)$ |
| Coefficient of $b-g$ in Q3, Q4 | $3$ and $\tfrac13$ | $k-1$ and $\tfrac1{k-1}$ |
| Domain of $\Upsilon$ | $[-\tfrac14,1]$ | $[-\tfrac1k,1]$ |
| Endpoint in Lemma L | $b=-\tfrac13$ | $b=-\tfrac1{k-1}$ |
| Range of $\omega$ in the third quadrant | $(0,\tfrac13]$ | $(0,\tfrac1{k-1}]$ |
| Consequence of B3 | $g<2(1+c)\,\omega h$ | $g<\bigl(2+(k-2)c\bigr)\omega h$ |
| Denominator in B4 | $1+4c^2$ | $1+kc^2$ |
| Denominator in B5 | $1+3c^2b^2+c^2g^2$ | $1+(k-1)c^2b^2+c^2g^2$ |
| Split in (i) of the entry theorem | $q-1\ge6$, denominator at most $4.002$, factor at least $1.739$ | $q-1\ge2k$, denominator at most $k+0.002$, factor greater than $2$ |
| Limit of the weight ratio, third kind | $4$ | $k$ |

**Lemmas Q0 to Q4 (hand derivation).** The statements are those of Sections 1 and 2 of J.5.18. Q0: $b\ge0$ implies $b'\ge0$, and if also $g>0$ then $b'\ge c^2g^2>0$, so $b\ge0$ persists. The key step of Q3 (a) is that $\chi'\ge0$ means $(k-1)(b-g)\ge-d/c$, hence $\lvert\chi\rvert\le\tfrac{1-c}cd$, a constant independent of $k$; (b) is symmetric, with $(k-1)(b-g)=\chi-d>\lvert d\rvert$ in $\mathrm{IV}$. In Q4, $g-b=(d-\chi)/(k-1)$, and staying in $\mathrm{II}$ requires $(k-1)c^2(g_n^2-b_n^2)<(h_n+\delta_n)d_n$, which again forces $g_n\to0$; the map $\Upsilon$ used for convergence to a fixed point is in Section 5, it is strictly increasing on $[-\tfrac1k,1]$, and it has finitely many fixed points.

**Lemma L (hand derivation).** Let $0<c<1$. A state off the symmetric line is still off it after one beat. The proof is that of J.5.18: $\chi'=0$, $d'=0$ and $b\ne g$ give $c(b+g)=h+\delta$; normalizing $h=1$, the two equations give $g=\dfrac{2+(k-2)cb}{kc}$ and $\delta=\dfrac{(2-k)+2(k-1)cb}{k}$, and $2g\le1+\delta$ requires $2-c+cb\bigl((k-2)-(k-1)c\bigr)\le0$. The left side is linear in $b$; at $b=1$ it is $(1-c)\bigl(2+(k-1)c\bigr)>0$, and at $b=-\tfrac1{k-1}$ it is $\dfrac{(k-1)c^2-(2k-3)c+2(k-1)}{k-1}$, whose numerator has discriminant $(2k-3)^2-8(k-1)^2=-4k^2+4k+1<0$ and is therefore always positive; so the left side is positive on $[-\tfrac1{k-1},1]$, a contradiction. ∎ For $c=1$ equality holds only at $b=1$, where $g=\delta=1$ and the state is on the symmetric line.

**Lemma R (one beat; hand derivation).** Let $0<c<1$. (a) For any $b$, a state in $\mathrm I$ off the symmetric line enters $\operatorname{int}\mathrm I$ in one beat. (b) For $b\ge0$, a state in $\mathrm{III}$ off the symmetric line enters $\operatorname{int}\mathrm{III}$ in one beat.

Proof of (a). $(d,\chi)\ne(0,0)$ and $c<1$ give $(1-c)d+c\chi>0$, so $\chi'>0$ by (E2) and positivity. If $\lvert b\rvert\ge g$, the first form of (E1) gives $d'\ge(h+\delta)d$: for $d>0$ this is already positive; for $d=0$, $\chi>0$ gives $b>g\ge0$ and $d'=(k-1)c^2(b^2-g^2)>0$. If $g>\lvert b\rvert$, $\chi\ge0$ gives $d\ge(k-1)(g-b)>0$, and $0<b+g<2g\le h+\delta$, so the second form of (E1) gives $d'\ge(1-c^2)(h+\delta)d>0$. Proof of (b). In the same way $\chi'<0$. In $\mathrm{III}$, $h\le\delta$, $b\le h\le\tfrac12(h+\delta)$ and $g\le\tfrac12(h+\delta)$, so the coefficient of the first term in the second form of (E1) is at least $(1-c^2)(h+\delta)>0$: for $d<0$ one term is negative and the other nonpositive, so $d'<0$; for $d=0$, $\chi<0$, and $b+g=0$ would give $\chi=0$, so $b+g>0$ and $d'=c^2(b+g)\chi<0$. ∎

**Quadrant theorem (hand derivation; for the sentence "the second share wins" in the second kind see Section 4).** Let $k\ge2$ and $0<c<1$, and let the state have $b\ge0$, $g>0$ and lie off the symmetric line, with only the beat of this page. The orbit is of exactly one of the following three kinds.

1. At some beat it enters $\mathrm I$, off the symmetric line; from then on the first share wins (Section 3).
2. At some beat it enters $\mathrm{III}$, off both lines; within finitely many further beats it enters $\mathfrak T$, again off both lines; the second share then wins (the trap theorem of Section 4).
3. It stays in $\mathrm{II}$ forever, or in $\mathrm{IV}$ forever. Then the normalized state converges to a point $(1,x^*,x^*,1)$ of the symmetric line with $\Upsilon(x^*)=x^*$, and the orbit never reaches the line; $q_n\to1$, the ratio of the weights tends to $k$, and neither share wins. The limit: for $\tfrac12<c<1$ it is $x_+$; for $0<c<c_{\mathrm{sn}}(k)$ it is the corner (Section 5); for $c_{\mathrm{sn}}(k)\le c\le\tfrac12$ it is not proved.

The proof is that of Section 2 of J.5.18: by Q0, positivity and Lemma L, $b_n\ge0$ and $g_n>0$, and the orbit never reaches either line; Q1 and Q2 make $\mathrm I$ and $\mathrm{III}\cap\{b\ge0\}$ absorbing, and Q3 rules out a one-beat jump between $\mathrm{II}$ and $\mathrm{IV}$; the third kind is Q4, and the second kind is the entry theorem below. The ratio of the weights is $k/q$. ∎

**Existence theorem (hand derivation; the positivity of the witness states was also checked by symbolic simplification).** For every $k\ge2$ and every $0<c<1$, the family contains states with $b\ge0$, $g>0$ that stay in $\mathrm{II}$ forever, and states with $b\ge0$, $g>0$ that stay in $\mathrm{IV}$ forever.

The proof follows Section 3 of J.5.18. Normalize $h=1$; $\mathcal S_{\mathrm{II}}=\{0\le b\le1,\ g>0,\ kg^2\le(1+(k-1)b)\delta,\ \delta<1,\ \chi<0\}$ and the set $\mathcal S_{\mathrm{IV}}$ obtained by replacing $\delta<1$, $\chi<0$ with $\delta>1$, $\chi>0$ are both convex; $\mathcal B_{\mathrm I}$ and $\mathcal B_{\mathrm{III}}$ are relatively open in them and disjoint by Q1, Q2 and Lemma L. It suffices that each set contains a state that enters $\operatorname{int}\mathrm I$ in one beat and one that enters $\operatorname{int}\mathrm{III}$ in one beat. The witness states of J.5.18 cannot be copied: the first has full coherence ($4g^2=\delta$), which violates positive semidefiniteness $kg^2\le\alpha\delta$ for $k>4$, and its $g$ is irrational; the fourth has $b-g=\tfrac1{600}c(1+c)$, which does not shrink with $k$, so for $k\ge7$ we have $(1-c)d+c\chi>0$ and one beat does not enter $\operatorname{int}\mathrm{III}$ (for $k=2$ and $c>\tfrac15$ it is not even in $\mathrm{IV}$); the four below are rational states chosen depending on $k$ ($h=1$).

| Witness | $(b,g,\delta)$ | Quadrant | After one beat |
| --- | --- | --- | --- |
| First | $\bigl(0,\ \tfrac1{2k},\ 1-\tfrac{c^2}{16k^2}\bigr)$ | $\mathrm{II}$ | $\operatorname{int}\mathrm{III}$ |
| Second | $\bigl(0,\ \tfrac1{4k},\ 1-\tfrac{(k-1)(1+c)}{8k}\bigr)$ | $\mathrm{II}$ | $\operatorname{int}\mathrm I$ |
| Third | $\bigl(\tfrac12,\ \tfrac14,\ 1+\tfrac{c^2}{32}\bigr)$ | $\mathrm{IV}$ | $\operatorname{int}\mathrm I$ |
| Fourth | $\bigl(\tfrac{c^2}{100k}+\tfrac{(1+c)c}{200k(k-1)},\ \tfrac{c^2}{100k},\ 1+\tfrac{c^2}{100k}\bigr)$ | $\mathrm{IV}$ | $\operatorname{int}\mathrm{III}$ |

First: $\chi=\tfrac{c^2}{16k^2}-\tfrac{k-1}{2k}<0$, $(1-c)d+c\chi=\tfrac{c^2}{16k^2}-\tfrac{(k-1)c}{2k}<0$, $d'\le\tfrac{c^2}{8k^2}-\tfrac{(k-1)c^2}{4k^2}=\tfrac{c^2(3-2k)}{8k^2}<0$. Second: $d=\tfrac{(k-1)(1+c)}{8k}$, $\chi=-\tfrac{(k-1)(1-c)}{8k}<0$, $(1-c)d+c\chi=\tfrac{(k-1)(1-c)}{8k}>0$, $d'>0$. Third: $d=-\tfrac{c^2}{32}$, $\chi>0$, $(1-c)d+c\chi>0$, $d'=c^2\bigl(\tfrac{3(k-1)}{16}-\tfrac1{32}(2+\tfrac{c^2}{32})\bigr)>0$. Fourth: $d=-\tfrac{c^2}{100k}$, $\chi=\tfrac{(1-c)c}{200k}>0$, $(1-c)d+c\chi=-\tfrac{(1-c)c^2}{200k}<0$, $d'<0$. The margins of positive semidefiniteness, the quadrants and the signs after one beat were also simplified with $k-2\ge0$ and $c/(1-c)>0$ as variables: every factor has positive coefficients, so they hold for every $k\ge2$ and $0<c<1$. A connected set cannot be covered by two disjoint nonempty relatively open sets, so $\mathcal S_{\mathrm{II}}$ contains a state in neither $\mathcal B_{\mathrm I}$ nor $\mathcal B_{\mathrm{III}}$, and by the quadrant theorem and Q3 it stays in $\mathrm{II}$ forever; the same holds for $\mathrm{IV}$. ∎ The third witness of J.5.18 takes $\delta=1+\tfrac{c^2}8$; for $k=2$ it gives $d'=c^2\bigl(\tfrac3{16}-\tfrac14-\tfrac{c^2}{64}\bigr)<0$ and does not enter $\operatorname{int}\mathrm I$, which is why it is changed to $\tfrac{c^2}{32}$ here.

**Entry theorem (hand derivation; for "the second share wins" see Section 4).** Let $0<c<1$, and let the state have $b\ge0$ and lie in $\mathrm{III}$ off the symmetric line. (i) If $g>0$, the orbit enters $\mathfrak T$ within finitely many beats, off both lines; the second share then wins (the trap theorem of Section 4). (ii) If $g=0$, the orbit never enters $\mathfrak T$ unless $b=0$ (when it is already in $\mathfrak T$), but $q_n\to\infty$ and the second share wins.

The proof follows Section 4 of J.5.18, with B1 to B5 using the constants of the table above. For $\omega'\le c\,\omega$ in B2 one uses $\omega\le\tfrac1{k-1}$: after substituting $b=g+\omega\mathfrak s$, the left side to be compared is $\omega\mathfrak s\bigl[(k-2)c\omega+(k-1)c^2\omega^2\bigr]+g\bigl[(k-3)c\omega+2(k-1)c^2\omega^2-1\bigr]$; the first bracket is at most $\tfrac{c(k-2+c)}{k-1}<1$, and the second is convex in $\omega$ with endpoint values $-1$ and $\tfrac{(k-3)c+2c^2-(k-1)}{k-1}<0$. The end of (i): for $q-1\ge2k$ the numerator of B5 is at least $q-1+0.96$ and the denominator at most $k+0.002$, so the factor is at least $\tfrac{2k+0.96}{k+0.002}>2$; for $q-1\le2k$, $b\le g+2k\omega\to0$ and the factor tends to $2$. For $k=4$ the split at $2k$ is larger than the $6$ of J.5.18; both work. (ii): $q'=q^2/\bigl(1+(k-1)c^2b^2\bigr)$, and $q\ge1+(k-1)b$ in $\mathrm{III}$; the rest is as in J.5.18. ∎

## The threshold $\tfrac1{k+1}$

**Off the lines in $\mathcal G_1$ the first share wins (hand derivation).** Let $0<c<1$. In $\mathcal G_1=\mathrm I$, a state off the symmetric line (with $b$ of either sign) has the first share winning. The proof follows the seven steps of (ii) in Section 1 of J.5.13, with these changes. Step two: $\varpi=\upsilon_2/\upsilon_1=\sqrt k\,g/(\lambda_W-\delta)$; after decoherence the block is $W_c=cW+(1-c)\operatorname{diag}(h,\delta)$, and by the Rayleigh quotient $\lambda_{W_c}-\delta\ge c(\lambda_W-\delta)+(1-c)\upsilon_1^2d$, while in $\mathcal G_1$ one has $\upsilon_1^2\ge\tfrac k{k+1}$ and $\lambda_W-\delta\le\alpha\le kh$, so $\varpi'\le\varpi/\bigl(1+(1-c)(1-q)/((k+1)c)\bigr)$. Step three: $\sqrt k\,g\le kh\varpi$ and $q'\le q^2+k^2c^2\varpi^2$. Step five: the compact set is $[-\tfrac1{k-1},1]\times[0,1]\times[0,1]$; at a limit point $d=0$ and $b-g=\chi/(k-1)\ge0$, and $0=d'=(k-1)c^2(b+g)(b-g)$ gives $b=g$. Step six uses $\Upsilon$ from Section 5. Step seven: $V$ tends to $L(x^*)/(1+kc^2x^{*2})$, where

$$
L(x)=\begin{pmatrix}2-2c^2x&2c^2x\\ (1-c)\bigl(2+(k-1)cx\bigr)&c\bigl(2+(k-1)cx\bigr)\end{pmatrix};
$$

at a fixed point $1+kc^2x^2=c\bigl(2+(k-1)cx\bigr)$, and $\det\bigl(c(2+(k-1)cx)I-L(x)\bigr)=-2c^2x(1-c)\bigl(2+(k-1)cx\bigr)<0$ (for $x>0$), so the Perron root exceeds $1$; when $x^*=0$ the factor of $d$ tends to $2$. ∎

**A factor per beat (hand derivation).** Let $(k+2)c^2<1$. For states in $\mathcal G_1$ with $d>0$ and $\delta>0$, $\Phi_{\mathrm{lo}}'\ge m_{\mathrm{lo}}\Phi_{\mathrm{lo}}$ with $m_{\mathrm{lo}}=\tfrac{2(1-c^2)}{1+kc^2}>1$. Proof ($h=1$): for $b+g\ge0$ the second form of (E1) and $\chi\ge0$ give $d'\ge(1+\delta-2c^2)d$; for $b+g<0$, $\lvert b\rvert>g$ and the first form gives $d'\ge(1+\delta)d$; $g^2\le\delta$ gives $\delta'\le\delta(\delta+kc^2)$. The derivative in $\delta$ of the ratio $\tfrac{1+\delta-2c^2}{\delta+kc^2}$ has the sign of $(k+2)c^2-1$, so on $0<\delta\le1$ its minimum is at $\delta=1$, where it equals $m_{\mathrm{lo}}$, and $m_{\mathrm{lo}}>1$ is exactly $(k+2)c^2<1$. From $\Phi_{\mathrm{lo}}=(1-q)/q$, $q_n\le1/(1+m_{\mathrm{lo}}^n\Phi_{\mathrm{lo},0})$; a state with $d=0$ first takes one beat; for $\delta=0$, $q$ stays zero. For $k=4$ this is the factor of the first segment in Section 6 of J.5.18; for $k=7$ the condition is $c<\tfrac13$, and for example $m_{\mathrm{lo}}=\tfrac{182}{163}$ at $c=\tfrac3{10}$. The criterion $u<u_*$ used there belongs to the two-share model of J.5 and is not used for general $k$.

**$\mathcal G_2$ (hand derivation).** The set $\mathcal G_2=\{b\le0,\ \delta\le h,\ g^2\le\lvert b\rvert(a-\delta)\}$ of Section 1 of J.5.13 is $\{\delta\le h\}\cap\{aI_2\succeq W\}$ (the diagonal entries of $aI_2-W$ are $-kb$ and $a-\delta$, and its determinant is $k\bigl(\lvert b\rvert(a-\delta)-g^2\bigr)$), and it is forward invariant for every $k\ge2$ and $0<c\le1$: after decoherence $W_c\preceq(h-cb)I_2$, after squaring $W'\preceq a'I_2$, and $b^2-g^2\ge-\lvert b\rvert d$ gives $d'\ge\bigl(h+\delta-(k-1)c^2\lvert b\rvert\bigr)d\ge0$. Reading with $h=1$ and $b=-\beta$, $\delta'-qh'=-q(1-q)+c^2\bigl(g^2(k-q)-(k-1)\beta^2q\bigr)$; for $q\le k\beta$ use positive semidefiniteness $g^2\le(1-(k-1)\beta)q/k$, and for $q>k\beta$ use the condition of $\mathcal G_2$; both give $\delta'-qh'\le-(1-c^2)q(1-q)$. Moreover $h'\le\bar h_k=1+\tfrac1{k-1}+\tfrac1k\le\tfrac52$, so

$$
q'\le q-\frac{(1-c^2)\,q(1-q)}{\bar h_k},
$$

and hence, for $0<c<1$, a state with $q<1$ has $q_n\to0$ and the first share wins. At $q=1$ this inequality gives no decrease: the whole flipped symmetric line lies in $\mathcal G_2$, with $q\equiv1$ on it, and neither share wins there. A state of $\mathcal G_2$ with $q=1$ off that line has $g<\lvert b\rvert$ (there $a-\delta=\lvert b\rvert$, the condition of $\mathcal G_2$ reads $g^2\le b^2$, and equality holds exactly on the line), so by (E4), $\mathfrak s'=(k-1)c^2(g^2-b^2)<0$, and $q<1$ after one beat. Hence for $0<c<1$ the first share wins for every state of $\mathcal G_2$ off the flipped symmetric line. For $k=4$, J.5.13 uses $h'<2$.

**Threshold theorem, block form (hand derivation).** Let $k\ge2$ and $0<c<1$. If the top eigenvalue of the block $W$ is simple, its unit eigenvector has weight $\upsilon_2^2<\tfrac1{k+1}$ on the second share, and $d\ge0$, then the first share wins. Proof: by Section 1, $\chi>0$, so the state lies in $\mathcal G_1$ off both lines ($\chi=0$ on the symmetric line and $\chi\le0$ on the flipped one), and the first share wins by the first paragraph of this section. ∎

**Neither simplicity nor $\tfrac1{k+1}$ can be relaxed (hand derivation).** Simplicity: when $g=0$ and $\alpha=\delta$, $W=\delta I_2$ and an eigenvector of weight zero can be chosen; with $d=0$ this is the corner $I_{k+1}/(k+1)$, which lies on the symmetric line, and neither share wins. So the condition should be read as "every top eigenvector has weight less than $\tfrac1{k+1}$". The value $\tfrac1{k+1}$ cannot be raised: a state on the symmetric line with $b>0$ has $W(\sqrt k,1)^{\!\top}=(h+kb)(\sqrt k,1)^{\!\top}$ and other eigenvalue $a<h+kb$, so the top eigenvalue is simple, the weight is exactly $\tfrac1{k+1}$, $d=0$, and the ratio of the weights stays $k$. For $\tfrac12<c<1$ it cannot be raised even if $d>0$ is also required: the orbits of the existence theorem that stay in $\mathrm{II}$ forever have $d_n>0$ and $\chi_n<0$, so weight greater than $\tfrac1{k+1}$; by Lemma Q4 and the repulsion of the corner for $c>\tfrac12$ (Section 5), the normalized state converges to $(1,x_+,x_+,1)$ on the symmetric line with $x_+>0$, where the top eigenvalue is simple with weight $\tfrac1{k+1}$, so by continuity the weight tends to $\tfrac1{k+1}$; none of these states wins, so for every $t>\tfrac1{k+1}$ there are states with $d>0$ and weight less than $t$ for which neither share wins. For $c\le\tfrac12$ this strengthening is not proved: the limit of an orbit of the third kind may be the corner, where the two eigenvalues of $W$ coincide.

**Threshold theorem, form with $U$ (hand derivation).** Let $k\ge2$, $0<c<1$ and $U=\delta/\Lambda$. $U<\tfrac1{k+1}$ implies that the first share wins, and $\tfrac1{k+1}$ cannot be raised. Proof: $\Lambda=\max(a,\lambda_W)$. (i) $\lambda_W\ge a$: $(k+1)\delta<\lambda_W\le\alpha+\delta$, so $k\delta<\alpha\le kh$, $d>0$, $\alpha\ne\delta$ and $\lambda_W>\lambda_W^-$; by (a) in Section 7 of J.5.18 (whose proof uses only the block structure and positive semidefiniteness and holds for any number of cells), every top eigenvector has weight at most $\delta/\Lambda=U<\tfrac1{k+1}$ on the second share, and the first share wins by the block form. (ii) $a>\lambda_W$: $W\preceq aI_2$ gives $b\le0$, and $\alpha\ge0$ gives $\lvert b\rvert\le a/k$, so $h\ge\tfrac{k-1}ka$; then $\delta<\tfrac a{k+1}\le\tfrac{k-1}ka\le h$ (using $k\le k^2-1$), so $q<1$, the state lies in $\mathcal G_2$, and $q_n\to0$. For $\delta=0$, $q$ stays zero. Sharpness: $\psi\psi^{\!\top}/(k+1)$ has $U=\tfrac1{k+1}$, lies on the symmetric line, and neither share wins. ∎

## The trapping region

**The trapping region is forward invariant (hand derivation).** $\mathfrak T$ is forward invariant for every $k\ge2$ and $0<c\le1$. Reading with $h=1$, $\delta'-h'=\delta^2-1+(k-1)c^2(g^2-b^2)\ge0$; moreover $g'\mp b'=c\,P_\mp$ with

$$
P_-=g(1+\delta)-2b-c(g-b)\bigl(g-(k-2)b\bigr),\qquad P_+=g(1+\delta)+2b+c(g+b)\bigl(g+(k-2)b\bigr),
$$

both affine in $c$, so it suffices to look at $c=0$ and $c=1$. At $c=0$ both are at least $2(g-\lvert b\rvert)\ge0$. At $c=1$: for $b\ge0$ and $g\le1$, $P_-\ge(g-b)\bigl(2-g+(k-2)b\bigr)\ge0$; for $b\ge0$ and $g>1$, $\delta\ge g^2$ gives $P_-\ge(1-b)\bigl(1+(k-2)b\bigr)\ge0$; for $b=-\beta<0$, $\delta\ge\max(1,kg^2)\ge g$ and $P_-=g\bigl(1-(k-1)\beta\bigr)+\beta\bigl(2-(k-2)\beta\bigr)+g(\delta-g)\ge0$. For $b\ge0$ every term of $P_+$ is nonnegative; for $b=-\beta<0$ and $g\ge(k-2)\beta$ every factor is nonnegative, and for $\beta\le g<(k-2)\beta$, $P_+\ge(g-\beta)\bigl(2-(k-3)\beta\bigr)\ge\tfrac{k+1}{k-1}(g-\beta)\ge0$. For $k=4$ this is the proof in Section 1 of J.5.13.

**Trap theorem (hand derivation).** Let $k\ge2$ and $0<c<1$, and let the state have $h>0$ and lie in $\mathfrak T$ off both lines (including boundary points with $\delta=h$ and $g>\lvert b\rvert$), with only the beat of this page. Then $q_n\to\infty$, and the second share wins. This proof gives no rate; the versions with a rate come later in this section: for $c<1/\sqrt k$ a hand derivation, for $k=2,3,5,7$ and every $0<c<1$ a computer-assisted proof, and for $k=4$ Section 3 of J.5.13.

Proof. Read with $h=1$, so $q=\delta$. By forward invariance, $\mathfrak s\ge0$ and $g\ge\lvert b\rvert$ at every beat.

(a) States with $g=0$: $g\ge\lvert b\rvert$ gives $b=0$, and lying off the lines gives $q>1$ ($b=g=0$ with $q=1$ is the corner); then $h'=1$ and $q'=q^2$, so $q_n=q^{2^n}\to\infty$. From now on let $g>0$; by positivity $g_n>0$ at every beat.

(b) Lying off both lines persists, and $\mathfrak s_n>0$ for $n\ge1$. In $\mathfrak T$, (E4) reads $\mathfrak s'=(h+\delta)\mathfrak s+(k-1)c^2\mathfrak n$, with both terms nonnegative: if $\mathfrak s>0$ then $\mathfrak s'>0$; if $\mathfrak s=0$ and the state is off the lines then $g>\lvert b\rvert$, so $\mathfrak n>0$ and again $\mathfrak s'>0$. Normalizing divides by $h'>0$ and does not change the sign of $\mathfrak s$; on both lines $\mathfrak s=0$.

(c) $\xi_n$ does not increase. In $\mathfrak T$, $\chi=-\mathfrak s-(k-1)(g-b)\le0$, with equality exactly on the symmetric line, so $\xi_0<0$; (E3) reads $\xi'=\xi-\tfrac{1-c}c\cdot\tfrac{\mathfrak s}g\le\xi$, with equality exactly when $\mathfrak s=0$. So $\xi_n\le\xi_0<0$, and $\lim\xi_n$ exists (it may be $-\infty$).

(d) $q_n$ is unbounded. Suppose not, so that $q_n\le Q$ at every beat. The normalized states $(b_n,g_n,q_n)$ stay in the compact set $-\tfrac1{k-1}\le b\le1$, $0\le g\le\sqrt Q$, $1\le q\le Q$ (as $g^2\le q$). Let $\mathcal Z$ be the set of limit points of this sequence of states: it is nonempty, compact and contained in $\mathfrak T$; the normalized beat is continuous ($h'\ge1$), so it maps $\mathcal Z$ into $\mathcal Z$. We show that every point of $\mathcal Z$ lies on the flipped symmetric line (corner included).

A point $p$ of $\mathcal Z$ with $g>0$: $\xi$ is continuous at $p$ and $\xi_n$ is monotone, so $\xi(p)=\lim\xi_n$, and in this case the limit is finite. The image of $p$ is also in $\mathcal Z$ and, by positivity, also has $g>0$, so $\xi$ takes the same value at $p$ and at its image, and by (c) $\mathfrak s(p)=0$; applying this once more to the image gives $\mathfrak s=0$ there too, and (E4) gives $\mathfrak n(p)=0$. So $p$ lies on one of the two lines; on the symmetric line $\xi=0$, while $\xi(p)\le\xi_0<0$, so $p$ lies on the flipped line.

Points of $\mathcal Z$ with $g=0$: then $b=0$, the point is $(0,0,q)$, and its image is $(0,0,q^2)$. These points form a compact set; taking the one with the largest $q$, $q^2\le q$ gives $q=1$, so the only such point is the corner. If $\mathcal Z$ has no point with $g>0$, $\lim\xi_n$ may be $-\infty$; then this paragraph alone shows that $\mathcal Z$ consists of the corner only, and the conclusion is the same.

On the flipped line $h'=1+kc^2g^2\le1+c^2/k$ (positive semidefiniteness gives $g\le\tfrac1k$, Section 1), so $(1+q)/h'\ge2/(1+c^2/k)>1$. This segment is compact and $(1+q)/h'$ is continuous, so there are an open neighbourhood of it and $\gamma>1$ with $(1+q)/h'\ge\gamma$ on the neighbourhood. All limit points lie on this segment, so there is $n_0\ge1$ such that the orbit is in the neighbourhood for $n\ge n_0$ (otherwise the compact set outside the neighbourhood would contain a limit point); after normalizing, (E4) gives $\mathfrak s_{n+1}\ge\dfrac{1+q_n}{h'_n}\,\mathfrak s_n\ge\gamma\,\mathfrak s_n$, and $\mathfrak s_{n_0}>0$ by (b), so $\mathfrak s_n\to\infty$, contradicting $\mathfrak s_n=q_n-1\le Q-1$.

(e) $q$ can decrease only in a bounded range. $\delta'-qh'=q(q-h')+kc^2g^2$, so $q'<q$ implies $q<h'\le1+(k-1)c^2+c^2q$ (as $b^2\le1$ and $g^2\le q$), that is, $q<Q_c=\dfrac{1+(k-1)c^2}{1-c^2}$. So $q_{n+1}\ge q_n$ whenever $q_n\ge Q_c$. By (d), for every $Q\ge Q_c$ there is a beat $n_1$ with $q_{n_1}>Q$, and by induction $q_n\ge q_{n_1}>Q$ from then on. So $q_n\to\infty$. ∎

**The rate for $c<1/\sqrt k$ (hand derivation).** Reading with $h=1$, $q=\delta$ and

$$
\delta'-q\,h'=(\delta-1)(\delta-kc^2g^2)+(k-1)c^2\delta\,(g^2-b^2).
$$

In $\mathfrak T$ the second term is nonnegative; $g^2\le\delta$ gives $\delta-kc^2g^2\ge\delta(1-kc^2)$, and $b^2\le g^2\le\delta$ gives $h'\le1+kc^2\delta$, so $q'-q\ge\varphi(q)=\dfrac{(q-1)q(1-kc^2)}{1+kc^2q}$. When $kc^2<1$, $\varphi$ is positive for $q>1$ and increasing on $q\ge1$ (the numerator of its derivative is $(1-kc^2)(kc^2q^2+2q-1)$), and $q$ does not decrease and grows by at least $\varphi(q_0)$ per beat, so $q_n\ge q_0+n\varphi(q_0)$; a boundary point with $\delta=h$ has $\mathfrak s'=(k-1)c^2\mathfrak n>0$ after one beat, and the count starts from that beat. This paragraph gives the rate; the trap theorem itself is already given by the proof above. For $k=4$ this is the proof for $c<\tfrac12$ in Section 3 of J.5.13.

**Past the bound (exact computation).** For $kc^2=1$, $\varphi\equiv0$ and this argument gives no increment; for $kc^2>1$, $q$ can actually decrease: for $(b,g,\delta)=(1,1,1+t)$ with $0<t<kc^2-1$, the numerator of $q'-q$ is $t(1+t-kc^2)<0$. For example, $k=7$, $c=\tfrac12$ and $(1,1,\tfrac32)$ give $q=\tfrac32$ and $q'=\tfrac{16}{11}$. So for $c>1/\sqrt k$, $q$ is not monotone; but by (e) in the proof of the trap theorem, $q$ can decrease only while $q<Q_c$ (in this example $Q_c=\tfrac{10}3$). The potential $\mathfrak P$ is needed only for a per-beat factor.

**Per-beat factor for $k=7$ (computer-assisted proof).** Let $0<c<1$. Take $\mathfrak P=\mathfrak s/h+\kappa_{\mathfrak T}(c)\,\mathfrak n/h^2$ from Section 3 of J.5.13, with the constants replaced by

$$
\begin{aligned}
\kappa_{\mathfrak T}(c)&=\tfrac34(k-1)c^2,\quad \mathfrak m(c)=\tfrac{13}{12}\qquad\bigl(0<c\le\tfrac12\bigr),\\
\kappa_{\mathfrak T}(c)&=\tfrac{k-1}4(4c-c^2-1),\quad \mathfrak m(c)=1+\tfrac16\eta\qquad\bigl(\tfrac12\le c<1\bigr),
\end{aligned}
$$

which for $k=7$ gives $\kappa_{\mathfrak T}=\tfrac92c^2$ and $\tfrac32(4c-c^2-1)$; the two pieces meet at $c=\tfrac12$ ($\kappa_{\mathfrak T}=\tfrac98$, $\mathfrak m=\tfrac{13}{12}$). For $k=7$, every state in $\mathfrak T$ with $h>0$ satisfies $\mathfrak P'\ge\mathfrak m(c)\,\mathfrak P$ after one beat. In $\mathfrak T$, $0\le\mathfrak P\le(1+\kappa_{\mathfrak T})q-1$, and $\mathfrak P=0$ exactly on the two lines, so a state off the lines has $q_n\ge(\mathfrak m^n\mathfrak P_0+1)/(1+\kappa_{\mathfrak T})$: this is the trap theorem with a rate, $q_n$ grows at least like $\mathfrak m^n$, and it yields an explicit bound on the number of beats; "the second share wins" itself does not rest on it and is already given by the trap theorem above.

**Reduction (hand derivation).** This is as in Section 3 of J.5.13, with other constants. Positive semidefiniteness reads $k\mathfrak n\le\bigl(1+(k-1)b\bigr)\mathfrak s+(1-b)(1+kb)$, which gives $\mathfrak n\le\tfrac1k\bigl(1+(k-1)b\bigr)q-b^2\le q$ (the difference of the last two is $\tfrac{k-1}k(1-b)q+b^2$), so $\mathfrak P\le(1+\kappa_{\mathfrak T})q-1$. Reading with $h=1$,

$$
\mathfrak s'=\mathfrak s(\mathfrak s+2)+(k-1)c^2\mathfrak n,\qquad \mathfrak n'=c^2\Bigl(\mathfrak n\bigl((2+(k-1)cb)(2+(k-3)cb)-c^2\mathfrak n\bigr)+g^2\mathfrak s\bigl(2(2+(k-1)cb)+\mathfrak s\bigr)\Bigr).
$$

$\mathfrak R=h'^2(\mathfrak P'-\mathfrak m\mathfrak P)$ is quadratic in $\mathfrak s$ with $\mathfrak s^2$ coefficient $h'+\kappa_{\mathfrak T}c^2g^2>0$, so it suffices to prove $\mathfrak R\ge0$ and $\partial_{\mathfrak s}\mathfrak R\ge0$ at the endpoints. Three pieces: the first piece $-\tfrac1k\le b\le1$, $0\le k\mathfrak n\le(1-b)(1+kb)$, endpoint $\mathfrak s=0$; the second piece $-\tfrac1k\le b\le1$, equality in positive semidefiniteness, $\mathfrak s\ge0$; the strip $-\tfrac1{k-1}<b<-\tfrac1k$, equality in positive semidefiniteness. Two ranges of $c$, three pieces and two inequalities per piece give twelve polynomial inequalities.

**Certificate (computer-assisted proof).** The twelve polynomial inequalities were proved separately by two independently written programs. The first replaces the bounded variables by variables on $[0,\infty)$ ($c=\tfrac w{2(1+w)}$ or $\eta=\tfrac w{2(1+w)}$, $b=1-\tfrac{(k+1)v}{k(1+v)}$, on the strip $b=-\tfrac1k-\tfrac v{k(k-1)(1+v)}$, on the first piece $k\mathfrak n=\tfrac z{1+z}(1-b)(1+kb)$) and multiplies by a denominator that is positive on the region; the resulting twelve polynomials have $75$ to $204$ terms; eleven have only nonnegative coefficients, and the twelfth ($\partial_{\mathfrak s}\mathfrak R$ on the first piece for $\tfrac12\le c<1$) has two negative coefficients, and after splitting $v$ at $1$ both parts have only nonnegative coefficients (after multiplying by $(1+v)^2$ all coefficients are nonnegative as well). The second builds the polynomials directly from the beat, expands them in Bernstein coefficients (exact fractions) with linear parameters on $[0,1]^3$, and bisects at midpoints with de Casteljau where needed: eleven need no bisection, and the same twelfth one needs three leaves. Both check, at random rational points, that the substitutions agree before and after. Dependencies: the hand reduction above (recursion, convexity and the cover by three pieces), and the programs implementing the stated algorithms correctly; the arithmetic is exact rational arithmetic only, with no floating point; this is not a formal verification, and the programs are not in the book repository.

**Spoiled constants (exact computation).** Raising $\mathfrak m$, or multiplying $\kappa_{\mathfrak T}$ by $3$ or dividing it by $10$, makes both programs fail; each row of the table below has an exact rational counterexample state ($k=7$, $h=1$) that really violates the inequality after one beat, so the failure is not due to a weak method.

| Change | $c$ | Counterexample $(b,g,\delta)$ | $\mathfrak P'/(\mathfrak m\mathfrak P)$ after one beat (rounded up) |
| --- | --- | --- | --- |
| $\mathfrak m=1+\tfrac14\eta$ | $\tfrac12$ | $(1,1,1+10^{-8})$ | $0.97705$ |
| $\mathfrak m=1+\tfrac14\eta$ | $\tfrac35$ | $(1,1,1+10^{-8})$ | $0.97803$ |
| $\mathfrak m=\tfrac{23}{20}$ | $\tfrac12$ | $(1,1,1+10^{-8})$ | $0.95581$ |
| $\kappa_{\mathfrak T}$ times $3$ | $\tfrac9{10}$ | $(\tfrac{99999}{10^5},\tfrac{999991}{10^6},1)$ | $0.83112$ |
| $\kappa_{\mathfrak T}$ divided by $10$ | $\tfrac9{10}$ | $(1,1,1+10^{-8})$ | $0.36610$ |
| $\kappa_{\mathfrak T}$ times $3$ | $\tfrac25$ | $(\tfrac{99999}{10^5},\tfrac{999991}{10^6},1)$ | $0.71405$ |
| $\kappa_{\mathfrak T}$ divided by $10$ | $\tfrac25$ | $(1,1,1+10^{-8})$ | $0.89165$ |

**Other values of $k$ (computer-assisted proof; exact computation).** The same formulas (with the same $\tfrac{13}{12}$ and $\tfrac16$) also give the per-beat factor $\mathfrak P'\ge\mathfrak m\mathfrak P$ for $k=2,3,5$, proved by both programs; for $k=4$, with the constants of Section 3 of J.5.13, both programs also succeed. For $k=12$ these formulas fail: at $c=\tfrac12$ the quantity $\mathfrak q_1$ below is $\tfrac{1007}{1024}<1$; other constants were not tried.

**Limits of this family of potentials (exact computation).** Replace $\kappa_{\mathfrak T}$ by an arbitrary positive number $\kappa$. Along the two paths approaching $\psi$ from "How good can the constants be" in Section 3 of J.5.13, the one-beat ratio $\mathfrak P'/\mathfrak P$ tends to

$$
\mathfrak q_1(\kappa)=\frac{2Z_k+\kappa c^2\bigl(4+2(k-1)c\bigr)}{Z_k^2},\qquad \mathfrak q_2(\kappa)=\frac{(k-1)c^2Z_k/\kappa+c^2\bigl(2+(k-3)c\bigr)\bigl(2+(k-1)c\bigr)}{Z_k^2},\qquad Z_k=1+kc^2,
$$

the first increasing and the second decreasing in $\kappa$. Their common value where they are equal is $\bar{\mathfrak m}(c)=1+\tfrac2{k+1}\eta+O(\eta^2)$ (for $k=4$ this agrees with J.5.13, and for $k=7$ it is $1+\tfrac14\eta+\tfrac1{32}\eta^2+O(\eta^3)$), so the first-order coefficient of $\mathfrak m$ cannot exceed $\tfrac2{k+1}$; for $k=7$ the $\tfrac16$ used here is below this bound $\tfrac14$. $\mathfrak q_1\ge1$ if and only if $\kappa\ge\kappa_{\mathrm{lo}}=\dfrac{Z_k(kc^2-1)}{c^2(4+2(k-1)c)}$; with $Y_k=1+(2k-4)c^2-4(k-2)c^3+(4k-3)c^4$, when $Y_k>0$, $\mathfrak q_2\ge1$ if and only if $\kappa\le\kappa_{\mathrm{hi}}=(k-1)c^2Z_k/Y_k$. At a $c$ where $\kappa_{\mathrm{lo}}>\kappa_{\mathrm{hi}}$, every potential of this family has states in $\mathfrak T$ where it decreases in one beat, let alone grows by a factor greater than $1$. Exact examples:

- $k=20$, $c=\tfrac{17}{50}$: $Y_{20}=\tfrac{21004317}{6250000}>0$ and $\kappa_{\mathrm{lo}}=\tfrac{30176}{13583}>\kappa_{\mathrm{hi}}=\tfrac{5051720}{2333813}$; for $\kappa=\tfrac1{10},1,2,3,10,1000$, for $\kappa_{\mathrm{lo}}$, for $\kappa_{\mathrm{hi}}$ and for their midpoint there are exact rational states in $\mathfrak T$ with $\mathfrak P'<\mathfrak P$ after one beat (for example, for $\kappa=1$ the state $(1,1,\tfrac{101}{100})$ has ratio less than $0.7854$).
- $k=30$, $c=\tfrac3{10}$: $\kappa_{\mathrm{lo}}=\tfrac{3145}{963}>\kappa_{\mathrm{hi}}=\tfrac{96570}{39637}$.
- $k=100$, $c=\tfrac14$: $\kappa_{\mathrm{lo}}=\tfrac{1218}{107}>\kappa_{\mathrm{hi}}=\tfrac{11484}{2221}$.

**Large $k$ (hand derivation).** When $Y_k>0$, $\kappa_{\mathrm{lo}}-\kappa_{\mathrm{hi}}$ has the sign of $(kc^2-1)Y_k-(k-1)c^4\bigl(4+2(k-1)c\bigr)$, whose leading term as a polynomial in $k$ is $2k^2c^4(1-2c)(1-c)$. So for each fixed $0<c<\tfrac12$, $\kappa_{\mathrm{lo}}>\kappa_{\mathrm{hi}}$ once $k$ is large enough, and this family of potentials fails at that $c$. Taking $c=\tfrac{17}{50}$ shows this directly for every $k\ge20$: then $Y_k=\tfrac{199121k}{1562500}+\tfrac{5074637}{6250000}>0$, and the expression above times $15625000000$ equals $88198176k^2-1075878507k-11993368200$, which is positive at $k=20$ and increasing for $k\ge20$; so for every $k\ge20$, $\kappa_{\mathrm{lo}}>\kappa_{\mathrm{hi}}$ at $c=\tfrac{17}{50}$; for $k\ge9$ we have $\tfrac{17}{50}>1/\sqrt k$, so this $c$ is outside the range of the argument with $\varphi$.

**Remark.** This only rules out the family of potentials of J.5.13; it does not affect the trap theorem (proved in this section). The limits along the two paths are only necessary conditions: for $k\le19$ they are no obstruction (Section 8), but that does not guarantee that the family works either. What is missing is a per-beat factor for $c\ge1/\sqrt k$ and $k\notin\{2,3,4,5,7\}$ (Section 9).

## Fixed points on the symmetric line and the saddle-node

**The map on the lines (hand derivation).** The symmetric line and the flipped symmetric line are invariant under the beat. Normalizing $h=1$, a state on them is given by $x=b/h$ (with $g=-b$ on the flipped line), and the beat is

$$
\Upsilon(x)=\frac{cx\bigl(2+(k-1)cx\bigr)}{1+kc^2x^2},\qquad \Upsilon'(x)=\frac{2c(1-cx)(1+kcx)}{(1+kc^2x^2)^2},
$$

with domain $[-\tfrac1k,1]$ ($[-\tfrac1k,0]$ on the flipped line), where $1+kcx\ge1-c>0$, so $\Upsilon$ is strictly increasing. Nonzero fixed points satisfy $kc^2x^2-(k-1)c^2x+(1-2c)=0$, so

$$
x_\pm=\frac{(k-1)c\pm\sqrt{(k-1)^2c^2+8kc-4k}}{2kc}.
$$

At $c=\tfrac12$ the two roots are $0$ and $\tfrac{k-1}k$; at $c=1$ they are $1$ and $-\tfrac1k$.

**The saddle-node (hand derivation).** Nonzero fixed points exist if and only if $(k-1)^2c^2+8kc-4k\ge0$, that is $c\ge c_{\mathrm{sn}}(k)=\dfrac{2\sqrt k}{(\sqrt k+1)^2}$; $\tfrac12-c_{\mathrm{sn}}(k)=\dfrac{(\sqrt k-1)^2}{2(\sqrt k+1)^2}>0$. For example $c_{\mathrm{sn}}(4)=\tfrac49$ and $c_{\mathrm{sn}}(7)=\tfrac{4\sqrt7-7}9=0.398111\ldots$. For $c_{\mathrm{sn}}(k)<c<\tfrac12$, $0<x_-<x_+$; for $\tfrac12<c<1$, $x_-$ lies on the flipped line with $-\tfrac1k<x_-<0$ (the quadratic equals $(1-c)^2>0$ at $-\tfrac1k$ and $1-2c<0$ at $0$). At $c=c_{\mathrm{sn}}(k)$ the double root is $x=\tfrac{k-1}{2k}$. On the symmetric line with $x\ge0$ the top eigenvalue is $h+kb$, a fraction $\Lambda/\operatorname{Tr}\rho=\tfrac{1+kx}{k+1}$ of the trace, which equals $\tfrac12$ exactly at the double root: for every $k$, the double fixed point at the saddle-node is the state whose top eigenvalue is half of the trace.

**The corner (hand derivation).** At the corner, the Jacobian of the normalized beat in $(b,g,\delta)$ is $\operatorname{diag}(2c,2c,2)$, independent of $k$: the multiplier along the line is $\Upsilon'(0)=2c$, and the two transverse ones are $2c$ and $2$. So for $\tfrac12<c<1$ the corner repels, orbits with $g>0$ do not converge to it, and the limit of an orbit of the third kind is $x_+$, the only nonzero fixed point in $(0,1]$; for $0<c<c_{\mathrm{sn}}(k)$ the only fixed point in $[0,1]$ is $0$, and the limit is the corner.

**Transverse multipliers (hand derivation).** $d$ and $\chi$ vanish on the symmetric line and $(d',\chi')=V(d,\chi)$ (Section 1), so at a fixed point $x\ne0$ the transverse linearization is $M=L(x)/(1+kc^2x^2)$, with $L(x)$ from Section 3. At a fixed point

$$
\det(I-M)=-\frac{2x(1-c)}{2+(k-1)cx},\qquad \det L(x)=2c(1-cx)\bigl(2+(k-1)cx\bigr),\qquad \det M=\frac{2-2cx}{c\bigl(2+(k-1)cx\bigr)}.
$$

For $x_\pm>0$ on the symmetric line: $\det(I-M)<0$, so the two eigenvalues of $M$ are real and lie on opposite sides of $1$, and $\det L(x)>0$ makes both positive; one exceeds $1$ and the other is below $1$, a transverse saddle for every $k$. For $x_-<0$ on the flipped line ($\tfrac12<c<1$): $\det(I-M)>0$, $\det M>1$, and the trace is positive. If the eigenvalues are complex, their squared modulus is $\det M>1$; if they are real, their product and sum are positive, so both are positive, and they lie on the same side of $1$ with product greater than $1$, so both exceed $1$. So the transverse directions repel there.

**Multipliers for $k=7$ (`NUM`).** The decimals in the table are exact values truncated to six places; for points on the flipped line the column shows "—", since there the top eigenvalue is not $h+kb$. The transverse multipliers were also checked against the eigenvalues of the full $3\times3$ Jacobian and agree.

| $c$ | Fixed point | $x$ | $\Lambda/\operatorname{Tr}\rho$ | $\Upsilon'$ along the line | Transverse multipliers |
| --- | --- | --- | --- | --- | --- |
| $\tfrac3{10}$ | corner | $0$ | $\tfrac18$ | $0.6$ | $0.6$, $2$ |
| $\tfrac9{20}$ | corner | $0$ | $\tfrac18$ | $0.9$ | $0.9$, $2$ |
| $\tfrac9{20}$ | $x_+=\tfrac{27+\sqrt{449}}{63}$ | $0.764914$ | $0.794300$ | $0.601299$ | $0.505433$, $1.418496$ |
| $\tfrac9{20}$ | $x_-=\tfrac{27-\sqrt{449}}{63}$ | $0.092228$ | $0.205699$ | $1.086894$ | $0.954206$, $1.985058$ |
| $\tfrac12$ | corner | $0$ | $\tfrac18$ | $1$ | $1$, $2$ |
| $\tfrac12$ | $x_+=\tfrac67$ | $0.857142$ | $\tfrac78$ | $\tfrac7{16}$ | $0.383408$, $1.304091$ |
| $\tfrac35$ | corner | $0$ | $\tfrac18$ | $1.2$ | $1.2$, $2$ |
| $\tfrac35$ | $x_+=\tfrac{9+2\sqrt{29}}{21}$ | $0.941444$ | $0.948763$ | $0.247408$ | $0.227890$, $1.181001$ |
| $\tfrac35$ | $x_-=\tfrac{9-2\sqrt{29}}{21}$ (flipped line) | $-0.084301$ | — | $0.785924$ | $1.040397$, $1.984044$ |
| $\tfrac9{10}$ | corner | $0$ | $\tfrac18$ | $1.8$ | $1.8$, $2$ |
| $\tfrac9{10}$ | $x_+=\tfrac{27+\sqrt{1289}}{63}$ | $0.998454$ | $0.998647$ | $0.030063$ | $0.029656$, $1.027841$ |
| $\tfrac9{10}$ | $x_-=\tfrac{27-\sqrt{1289}}{63}$ (flipped line) | $-0.141311$ | — | $0.179658$ | $1.023341$, $1.978882$ |

## $k=7$: the $7+1$ split of eight cells and the quantities of Chapter 39

**This is an algebraic correspondence only (interpretation).** In the table below the left column gives quantities of this page at $k=7$, the middle column gives quantities with the same formula or the same value on Chapter 39, [§39.14](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-indra-taiji-klein64-monad-complete-geometric-picture), and the right column gives the subsection where they appear. The results of this page do not depend on Chapter 39, and these correspondences do not raise the evidence level of any claim in Chapter 39. The family with $k=7$ is not part of the two-share reading of J.5 (Section 1), so the eight cells here are the $7+1$ split of this page, not the $4+4$ of J.5. The table is normalized by $\operatorname{Tr}\rho=7h+\delta=1$; $\nu$ is the mixing parameter on the symmetric line and is unrelated to $\eta=1-c$ of J.5.

| This page ($k=7$) | Chapter 39 | Subsection |
| --- | --- | --- |
| $J=\operatorname{diag}(I_7,-7)=I_8-8e_8e_8^{\!\top}$, $\operatorname{Tr}J=0$: eight cells split as $7+1$ | the `7 + 1 = 8` broken trunk of Organ 4 | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2) |
| $\mathfrak s=\delta-h=\tfrac{8\delta-1}7$, hence $\max(0,\mathfrak s)=\hat g(\delta)$ | $\hat g(\kappa)=\max\bigl(0,\tfrac{8\kappa-1}7\bigr)$ | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2) |
| On the symmetric line with $x\ge0$, $x=\tfrac{8\Lambda-1}7=\hat g(\Lambda)$ | the same $\hat g$ | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2) |
| The state $\rho=(1-\nu)\tfrac18\psi\psi^{\!\top}+\nu\tfrac18I_8$ on the symmetric line ($0\le\nu\le1$, $x=1-\nu$) has eigenvalues $1-\tfrac78\nu$ (simple) and $\tfrac\nu8$ (sevenfold) | $\lambda_{\min}\bigl(\mathbf\Omega_{\mathrm{uni}}(\eta)\bigr)=\tfrac\eta8$ ($\eta\in(0,1]$), equal to $\tfrac1{24}$ at $\eta=\tfrac13$ | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2), [§39.14.3](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-3) |
| The corner $\nu=1$: $\rho=I_8/8$, $\operatorname{Tr}\rho^2=\tfrac18$, $1-\operatorname{Tr}\rho^2=\tfrac78$ | at $\eta=1$, $\mathcal P_{\min}=\tfrac18$ and $S_{\max}=\tfrac78$, floor $\mathcal P(1)=\tfrac18$ | [§39.14.2](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-2), [§39.14.3](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-3) |
| The double fixed point of the saddle-node $x=\tfrac37$ ($\nu=\tfrac47$): $\Lambda=\tfrac12=1-\Lambda$ | the self-dual core $\kappa^*=1-\kappa^*=\tfrac12$ | [§39.14.1](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-1), [§39.14.3](ch39-s44-indra-taiji-klein64-monad-complete-geometric-picture.md#sec-ch39-44-3) |

The second and third rows apply one affine map $t\mapsto\tfrac{8t-1}7$ to two different quantities: it sends $\tfrac18$ (the value of each cell of the flat eight-cell state) to $0$ and $1$ to $1$. The fourth to sixth rows all lie on the symmetric line of this page, which is where orbits of the third kind converge (Section 2), and for $k=7$ the saddle-node occurs at $c=c_{\mathrm{sn}}(7)=0.398111\ldots$. Every entry of the table is an algebraic identity or an equality of values; the definitions of the quantities of Chapter 39 and their evidence are as given on that page.

## Equal-amplitude vectors in the three vertex frames

**Equal-amplitude vectors in the three frames (exact enumeration).** In one sheet of J.5 (four dimensions), the axis frame, the even half-integer frame and the odd half-integer frame are three orthonormal frames. Call a unit vector "equal on $m$ cells" in a frame if exactly $m$ of its coordinates in that frame are nonzero and they have equal absolute values. Checked one by one, exactly:

- (i) Each of the twenty-four vertex vectors (the members of the three vertex frames) is equal on $1$ cell in its own frame and equal on $4$ cells in the other two.
- (ii) The twenty-four root vectors $(\pm e_a\pm e_b)/\sqrt2$ (the members of the three root frames) are equal on $2$ cells in all three frames.
- (iii) There are $8+24+32+16=80$ unit vectors equal on $m$ cells in the axis frame ($m=1,2,3,4$); exactly $48$ of them are also "equal on some cells, zero elsewhere" in each of the other two frames, namely all $8+24+16$ with $m=1,2,4$. None of the $32$ with $m=3$ is: their inner products with $\tfrac12(\pm1,\pm1,\pm1,\pm1)$ are $\pm\tfrac1{2\sqrt3}$ or $\pm\tfrac3{2\sqrt3}$, never zero, and when all four coordinates in a frame are nonzero, equal amplitude requires each coordinate to have square $\tfrac14$. If the same $m$ is required in all three frames, only the $24$ vectors of (ii) remain.

**What this means for this page (interpretation).** The family of this page puts the direction $\mathbf 1/\sqrt k$ of the first share on $k$ cells of the axis frame. By (iii), the only cases that fit into the two-share model of J.5 ($k\le4$) and keep the shape "several cells of equal amplitude" in all three vertex frames are $k=1,2,4$, with thresholds $\tfrac1{k+1}$ equal to $\tfrac12$, $\tfrac13$ and $\tfrac15$; $k=1$ is outside the theorems of this page (they require $k\ge2$), and the direction for $k=3$ is no longer of equal amplitude in the other two frames. This is only a count of shapes: the theorems of this page concern only the beat of the axis frame and say nothing about what the beats of the other frames do to these families.

## Numerics (`NUM`)

- One-beat inequalities (Sections 1 to 4): exact rational sampling biased toward boundaries for $k=2,3,5,7,12$ ($b=0,1$, $b\to-\tfrac1{k-1}$, $b=-\tfrac1k$, $d=0$, $\chi=0$, full coherence, near $g=\lvert b\rvert$, near $\psi$, targeted at the quadrants, $\mathfrak T$ and $\mathcal G_2$; $c$ down to $10^{-9}$ and up to $1-10^{-9}$, near $\tfrac12$, near $1/\sqrt k$ and $1/\sqrt{k+2}$), with a main run of six hundred thousand states per $k$: the inequalities in Q0 to Q4, Lemma L, B1 to B4, forward invariance of $\mathfrak T$ and $\mathcal G_2$, the bound by $\varphi$, the factor $m_{\mathrm{lo}}$, the bound on $q$ in $\mathcal G_2$, "$U<\tfrac1{k+1}$ implies membership in $\mathcal G$, $d>0$ and lying off both lines", the four witness states, and $\mathfrak P'\ge\mathfrak m\mathfrak P$ for $k=2,3,5,7$ were never violated. Spoiled versions (dropping $b\ge0$ from Q2, replacing $U<\tfrac1{k+1}$ by $U<\tfrac1k$, adding $\tfrac12$ to $m_{\mathrm{lo}}$, replacing Lemma L by "$\chi'=0$ implies $d'>0$", and others) were caught for every $k$. The arithmetic is exact, but this is still sampling.
- A second, separately written exact sampling, for $k=2,3,4,7,12,50$ with two seeds: every inequality was triggered at least $20859$ times for every $k$ with no violation (including the one-beat version of Lemma R); $\mathfrak P'\ge\mathfrak m\mathfrak P$ was violated $4784$ and $17529$ times for $k=12$ and $k=50$, consistent with Section 4 (no claim is made there). Changing $\mathfrak m$ to $1+2.4\eta/(k+1)$ (above the first-order coefficient of $\bar{\mathfrak m}$) gave $394$, $337$ and $637$ violations for $k=2,3,7$. A third, smaller sampling ($k=2,3,4,7,12$, four thousand boundary-biased states per $k$) found no violation either.
- Witness states of the existence theorem: for $k=2,3,4,7,12,50$, $85000$ rational values of $c$ each (including $10^{-9}$ and $1-10^{-9}$); all four witness states have the stated properties.
- Transverse multipliers: $2022$ fixed points for $k=2,3,4,5,7,12,50,200$ agree with the argument of Section 5 (one above $1$ and one below $1$ at $x>0$, both above $1$ on the flipped line).
- Bad ranges in Section 4: a floating-point scan of twenty thousand values of $c$ in $[1/\sqrt k,1)$ finds no point with $\kappa_{\mathrm{lo}}>\kappa_{\mathrm{hi}}$ for $k\le19$; for $k=20$ such $c$ lie roughly in $[0.3060,0.3762]$, for $k=40$ roughly in $[0.1770,0.4593]$, and there are such points for $k=60$ and $k=100$ too.

## What remains unproved

- Orbits with $b<0$ for general $k$: Propositions C1 and C2 of Section 5 of J.5.18 are not generalized. The two exceptional classes of Proposition C3 exist for every $k\ge2$ and $\tfrac12<c<1$ as well (hand derivation, with the two inequalities for the multipliers given by symbolic computation, and also using the stable manifold theorem, which is a literature result): one class is the states on the flipped symmetric line; the other comes from the fixed point $(b,g,q)=(b_-,0,q^*)$ on the face $g=0$ ($h=1$), where $b_-$ is the negative root of $(k-1)c^2b^2-(k-2)c^2b+(1-2c)=0$, $-\tfrac1{k-1}<b_-<0$ (the left-hand side is $(1-c)^2$ at $b=-\tfrac1{k-1}$ and $1-2c<0$ at $b=0$), $q^*=1+(k-1)c^2b_-^2>1$, and the three multipliers of the normalized beat at this point are two numbers in $(0,1)$ and $2$; on its two-dimensional local stable surface the states with $g>0$ have $b_n<0$ and $q_n\to q^*$, and neither share wins. Apart from these two classes, where the orbits on which $b$ stays negative go is not proved.
- For $c_{\mathrm{sn}}(k)\le c\le\tfrac12$, whether the limit of the third kind in the quadrant theorem is the corner or $x_\pm$; in the same range, whether the threshold of the block form can be raised when $d>0$ is also required.
- The trap theorem with a rate (a per-beat factor, an explicit bound on the number of beats) for $c\ge1/\sqrt k$: $k=6$ and $8\le k\le19$ were not tried; for $k=12$ the constants of this page fail and other constants were not tried; for $k\ge20$ this family of potentials fails on some range of $c$, and another potential (for example one spanning several beats) is needed and was not found.
- The number of beats below the threshold: for $k\ne4$ and $(k+2)c^2\ge1$ ($c\ge\tfrac13$ for $k=7$) there is no factor per beat, and the other two potentials of Section 6 of J.5.18 with their certificates are not generalized; the explicit bound of Section 4 of J.5.18 on the number of beats until entry into $\mathfrak T$ is not generalized either.
- States outside the family: the threshold for general states on $k+1$ cells is not treated, and the problems of Section 9 of J.5.17 arise here as well; Section 7 only counts shapes and does not study the beats of the other frames.
- The analogue of $\varrho_{\mathfrak T}=\varrho_{\mathrm{crit}}$ of Section 10 of J.5.13 for general $k$.
