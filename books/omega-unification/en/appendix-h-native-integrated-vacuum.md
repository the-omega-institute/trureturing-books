# Eventual positivity of the prescribed-phase integrated five-step Weyl vacuum {#sec-ou-apph-native-integrated-vacuum}

The uninserted fermion integral left open in *Omega Unification*, “Reflection obstructions for five-step Weyl fields on closed half-lattices,” equations (12), (17) and the scope paragraph of §6 [3], is strictly positive for every sufficiently large finite real power of the original thermal gauge–Higgs weight. This holds on the original $5^4$ box, for every fixed legal positive cutoff pair, with the original Higgs alignment and Kato phase, all gauge and Higgs fluctuations, and all flat holonomies retained. The proof compares the weight under central holonomy shifts and proves a partition-function comparison that remains valid at singular flat fields. It neither assumes a limiting measure on flat fields nor replaces the finite-power integral by such a measure.

This section retains the complete written proof of Auric and Lexa, preserved in the [English original](https://github.com/the-omega-institute/trureturing-books/blob/2b3cdf40d80ec817a440c8be288713c619f33276/books/omega-unification/en/appendix-h-native-integrated-vacuum.md) and [Chinese original](https://github.com/the-omega-institute/trureturing-books/blob/2b3cdf40d80ec817a440c8be288713c619f33276/books/omega-unification/zh/appendix-h-native-integrated-vacuum.md); formalization is tracked in [request #4482](https://github.com/the-omega-institute/trureturing-requests/issues/4482).

## 1. The original integral and the result {#sec-ou-apph-native-integrated-vacuum-original}

Let $X=(\mathbb Z/5)^4$, with periodic space and antiperiodic time. Set

$$
G=S(U(3)\times U(2)),\qquad D=V\oplus W=\mathbb C^3\oplus\mathbb C^2,
\qquad \mathcal R=D^*\oplus\Lambda^2D,\qquad R_{16}=\mathcal R\oplus\mathbf1.
\tag{1}
$$

For every positive coordinate edge $e=(x,y)$, $y=x+\hat i$, let $U_e=(A_e,B_e)\in G$ transport from $y$ to $x$; reversal uses its inverse. At each site prescribe $r_x>0$ and write $\phi_x=r_xn_x$, with $n_x\in S^3\subset W$. The reference probability $\lambda$ is the independent product of link Haar probabilities and full round probabilities on the site spheres. In particular all direction phases are integrated. The site action is

$$
(U_{xy},n_x)\longmapsto(k_xU_{xy}k_y^{-1},W(k_x)n_x).
$$

Count each coordinate plaquette once and define

$$
\epsilon_\square=\|\mathcal R(U_\square)-I\|_{\rm HS},\qquad
 d_e=\|n_x-B_en_y\|,
\tag{2}
$$

All vector norms are Euclidean. For a matrix or operator, an unsubscripted norm is the induced operator norm; $\|M\|_{\rm HS}^2=\operatorname{Tr}(M^\dagger M)$ uses the unnormalized trace. In particular, on an $n$-dimensional domain, $\|M\|_{\rm HS}\le\sqrt n\|M\|$; squared Hilbert–Schmidt norms add over direct sums. Put $L=252$, $u(s)=s-\log(1+s)$, $C=u(L)$, and

$$
\begin{aligned}
 w_p(s)&=(1-u(s)/C)_+^p,\\
 W_p&=\prod_\square w_p(L\epsilon_\square/a)\prod_e w_p(Ld_e/d)
       =W_1^p,\\
 Z_p&=\int W_p\,d\lambda,\qquad d\mu_p=Z_p^{-1}W_p\,d\lambda .
\end{aligned}
\tag{3}
$$

Here $p=\alpha\beta$ with finite positive $\alpha,\beta$. To specify “legal,” write $\theta_5=-\sum_{i=1}^4\theta_i$, $\bar s=\frac15\sum_{i=1}^5\sin\theta_i$, and

$$
\begin{aligned}
 b_\theta&=61/40-\sum_{i=1}^5\cos\theta_i,\\
 h_\theta^2&=b_\theta^2+\sum_{i=1}^5(\sin\theta_i-\bar s)^2,
 \qquad c_0=\min_{\mathbb T^4}h_\theta,\\
 0<c_*&\le c_0,\quad N=\lceil32\pi/c_*\rceil,\quad g_0=c_*/2,\\
 0<a&\le c_*/(48N),\qquad 0<d\le g_0/8.
\end{aligned}
\tag{4}
$$

The inherited gap theorem [1, Theorem 1, proof §§2.2–2.3] proves $1/1000<c_0\le1/40$. It proves $0<Z_p<1$, positive-density set

$$
\Omega=\{\epsilon_\square<a\text{ for every plaquette},\ d_e<d\text{ for every edge}\},
\qquad \operatorname{supp}\mu_p=\overline\Omega.
\tag{5}
$$

At a cutoff the weight is zero. Equality belongs to the support precisely when simultaneous approximation from the strict inequalities is possible.

The Pauli matrices $X_1,X_2,X_3$ are in $x,y,z$ order. On $\mathcal H=\mathbb C^4\otimes\ell^2(X,R_{16})$, of dimension $40000$, use

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 &=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i&=\gamma_i-\frac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\quad(i\le4),
 \qquad v_5=-\sum_{i=1}^4v_i,\\
 (T_if)(x)&=\eta_i^{\mathbf1_{x_i=4}}R_{16}(U_i(x))f(x+\hat i),
 \qquad\eta=(1,1,1,-1),\\
 T_5&=(T_1T_2T_3T_4)^\dagger,\\
 H&=\frac{61}{40}\chi+
 \sum_{i=1}^5\left(\frac{\chi(v_i-I)}2\otimes T_i+\mathrm{h.c.}\right),\\
 P&=(I+\operatorname{sign}H)/2,\qquad Q=(I+\chi)/2,
 \qquad D_{\rm ov}=I+\chi\operatorname{sign}H.
\end{aligned}
\tag{6}
$$

The common mass is $139/40$, including the fixed free sterile singlet. The fifth step is always this ordered inverse product, including its induced spin signs. In particular it is not an independent fifth link. Write $m=\operatorname{rank}Q=20000$ and $n_P=\operatorname{rank}P$. For local orthonormal column frames $p_F,q_F$, the independent fields and kinetic matrix are

$$
\psi=p_Fc,\qquad \bar\psi=\bar c q_F^\dagger,
\qquad D_L=q_F^\dagger D_{\rm ov}p_F=2q_F^\dagger p_F.
\tag{7}
$$

We specify the phase, since it is part of the question. For a unit column set

$$
S(z)=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\quad
 a'_x=(I_3,S(n_x)^{-1}),\quad F_0=\rho((a')^{-1}).
$$

In aligned frames put $B'_e=S(n_x)^\dagger B_eS(n_y)$ and use the original path

$$
U'_s(e)=\left(A_e,\exp(s\log S(B'_ee_2))
                    \operatorname{diag}(\det B'_e,1)\right),
\quad 0\le s\le1,\qquad e_2=(0,1)^t.
\tag{8}
$$

The logarithm is principal. On the support [1, (13)–(14)] gives, for the two charged blocks,

$$
\Delta>g_0,\qquad
\min_s\Delta(U'_s)>g_0-b(d)>0,\qquad
 b(t)=4t(1+\sqrt{1-t^2/4}).
\tag{9}
$$

This includes the upper endpoints in (4), because $b(d)<8d$ for $0<d<1$. The singlet has the free gap. The path need not remain inside the bosonic support.

At $s=0$ the links lie in

$$
H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)):A\in U(3)\}.
\tag{10}
$$

Let $E=V\oplus(\det V)^{-1}$, so $D=E\oplus\mathbf1$, $\det E=1$, and

$$
R_{16}|_{H_2}=E^*\oplus\mathbf1\oplus\Lambda^2E\oplus E\oplus\mathbf1.
\tag{11}
$$

The fixed matter antiunitary $j_m$ exchanges $E^*,E$ by Hermitian duality, conjugates both singlets, and on $\Lambda^2E$ is defined by
$u\wedge j_mv=\langle v,u\rangle\operatorname{vol}_E$, with the ordered coordinate volume and the inner product linear in the second argument. In the fixed dual and wedge bases $j_m=M\,\mathrm{conj}$, where $M$ is a real involution. Set

$$
J=(\gamma_2\gamma_4\otimes M)\,\mathrm{conj},\qquad J^2=-I.
$$

It commutes with the endpoint operator and preserves $Q$. Let $p_0,q_0$ be the canonical unit wedges of paired orthonormal bases $u_1,Ju_1,\ldots$ of $P_0,Q$. Such a wedge is independent of paired basis, including rank zero: a unitary commuting with $J$ has determinant one. Take direct sums in order $D^*,\Lambda^2D,\mathbf1$, with the free paired sterile volume. For $P_s=P(U'_s)$, define

$$
\dot K_s=[\dot P_s,P_s]K_s,\quad K_0=I,\quad
p_1=(\det K_{1|P_0})p_0,\qquad
\sigma=F_0\cdot(q_0\otimes p_1^\vee),\quad p_1^\vee(p_1)=1.
\tag{12}
$$

These are top exterior powers and the complex linear dual. The construction, including smoothness, gauge equivariance and preservation of the original phase, is [2, theorem part 2 and proof §§4–6; 3, (9)–(11)]. It is valid on an open neighborhood of the compact support by (9).

Order columns before rows, $\theta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_m)$, and put $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$. The exact sourced integral is

$$
\begin{aligned}
\mathcal I_u(T)&=\frac{e_F}{\sigma(u)}
 [c_1\cdots c_{n_P}\bar c_1\cdots\bar c_m]
 e^{-\bar cD_Lc}T(u,p_Fc,\bar c q_F^\dagger),\\
\mathcal I_p(T)&=Z_p^{-1}\int W_p(u)\mathcal I_u(T)\,d\lambda(u).
\end{aligned}
\tag{13}
$$

This includes bosonic normalization only. There has been no division by the fermion vacuum. Products with $W_p$ are defined to be zero off its support; no section outside the gapped domain is needed. Define the continuous, gauge-invariant scalar on the support

$$
D(u)=
\begin{cases}
\displaystyle \frac{e_F}{\sigma(u)}\det(q_F^\dagger p_F),&n_P=m,\\
0,&n_P\ne m.
\end{cases}
\tag{14}
$$

The letter $D(u)$ here is a scalar, distinct from the defining representation $D$ in (1). Frame changes cancel in (13)–(14). Since both volumes are unit and the projection is a contraction, $|D(u)|\le1$. Local constancy of the positive rank makes the zero definition continuous on the unequal-rank components.

Exactly as in [3, (17)], the column-first extraction gives

$$
\mathcal I_u(1)=(-1)^{m(m-1)/2}2^mD(u)=2^mD(u),
\qquad
\mathcal I_p(1)=\frac{2^m}{Z_p}\int W_pD\,d\lambda.
\tag{15}
$$

Indeed $-\bar c_ic_j=c_j\bar c_i$, and grouping the $m$ column-row pairs has sign $(-1)^{m(m-1)/2}=1$ at $m=20000$. With unequal ranks the density cannot exhaust both independent sets. With equal ranks but singular $D_L$, the determinant is zero.

::: {.theorem #thm-ou-apph-native-integrated-vacuum title="Eventual positivity of the prescribed-phase integrated vacuum" status="written-proof" proof="pf-ou-apph-native-integrated-vacuum" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4482"}
For every fixed pair (4) and every prescribed positive radius array, the integral $\mathcal I_p(1)$ in the original paired phase is real for every finite real $p\ge63$. There are constants $p_0\ge63$ and $\delta_*>0$, finite and dependent on the fixed cutoffs and box, such that

$$
\mathcal I_p(1)\ge\delta_*\qquad\text{for every finite real }p\ge p_0.
\tag{16}
$$

Thus also the vacuum with no bosonic normalization, $Z_p\mathcal I_p(1)$, is strictly positive in this tail. No positive lower bound for that latter quantity is asserted. The constants in (16) are existential; no numerical threshold, rate, uniformity as the cutoffs tend to zero, or volume or continuum uniformity is claimed. In this unit-column law the integral itself is independent of the prescribed positive radii.

:::

The new ingredients are §§3–5. The local reference-vacuum result [5] alone does not imply (16). Nor does the localized inserted moment in [3, (24)–(25)].

::: {.proof #pf-ou-apph-native-integrated-vacuum}

## 2. Reality in the prescribed phase {#sec-ou-apph-native-integrated-vacuum-reality}

Let $\bar u=(\bar U,\bar n)$ denote coordinate conjugation. On the full coefficient space define

$$
\mathfrak C=(\gamma_2\gamma_4\otimes I)\,\mathrm{conj}.
\tag{17}
$$

The real matrix $\gamma_2\gamma_4$ squares to $-I$. It commutes with the real $\gamma_1,\gamma_3$ and anticommutes with the imaginary $\gamma_2,\gamma_4$. Consequently $\mathfrak C$ fixes every spin coefficient in (6). The real wrap signs and $R_{16}(\bar U)=\overline{R_{16}(U)}$ give

$$
H(\bar U)=\mathfrak C H(U)\mathfrak C^{-1},\qquad
P(\bar U)=\mathfrak C P(U)\mathfrak C^{-1},\qquad
\mathfrak C Q\mathfrak C^{-1}=Q.
$$

This checks each factor of the ordered fifth step as well. The identity $S(\bar z)=\overline{S(z)}$, conjugation covariance of the principal logarithm, and (8) show that the entire aligned path conjugates in this way. The Kato equation therefore does too, by uniqueness.

At the endpoint $J=(\gamma_2\gamma_4\otimes M)\mathrm{conj}$, with $M$ real. Thus $\mathfrak C J=J\mathfrak C$. The image under $\mathfrak C$ of any paired basis is a paired basis at the conjugate endpoint. It carries $p_0$ to the canonical conjugate-endpoint volume and fixes $q_0$. Transport and return from aligned frames consequently give
$\sigma(\bar u)=\mathfrak C\cdot\sigma(u)$, with the induced anti-linear action on the determinant line and its dual. Choosing $p_F(\bar u)=\mathfrak C p_F(u)$ and $q_F(\bar u)=\mathfrak C q_F(u)$ in (14) now proves

$$
D(\bar u)=\overline{D(u)}.
\tag{18}
$$

The zero cases have the same property. Coordinate conjugation preserves Haar and round probabilities, (2), and (3). Changing variables in (15) proves reality. This proof in fact works for all $p>0$. An additional constant phase on the sterile volume would rotate every integral by its inverse; (16) uses precisely the paired volume fixed above.

## 3. A comparison of partition functions at singular minima {#sec-ou-apph-native-integrated-vacuum-partition}

We first prove a finite-dimensional integration fact. It supplies the control absent from concentration alone.

**Lemma.** Let $M$ be the connected compact real locus of a smooth real affine algebraic variety, with a smooth positive density $d\nu$. Let $f\ge0$ be a regular function, not identically zero on $M$, with nonempty zero set $K$. Suppose $w:M\to[0,1]$ is continuous, $w=1$ exactly on $K$, and on a neighborhood of $K$

$$
0<b_-f\le -\log w\le b_+f\quad\text{off }K,
\qquad 0<b_-\le b_+<\infty.
\tag{19}
$$

For every fixed $A\ge1$, writing $Z(p)=\int w^p\,d\nu$, there is $\zeta_A>0$ such that

$$
Z(Ap)\ge\zeta_A Z(p)\qquad(p\text{ sufficiently large, real}).
\tag{20}
$$

The probabilities $w^pd\nu/Z(p)$ concentrate in every open neighborhood of $K$. No smoothness or fixed dimension of $K$ is assumed.

*Proof.* Put $J(p)=\int_M e^{-pf}\,d\nu$. We use the characteristic-zero principalization theorem in the precise form of [6, §3, Definition 22 and Theorem 26]: for the ideal $(f)$ on the smooth real variety there is a proper composition $\pi:\widetilde M\to M$ of smooth blowups, an isomorphism away from $f=0$, for which the inverse-image zero divisor and exceptional divisors have normal crossings in real local coordinates. Its restriction over the compact real locus is compact. Real blowups are surjective on real points: over a real point of a smooth center the fibre is a nonempty real projective space.

In sufficiently small coordinate boxes about the inverse image of $K$, the theorem gives

$$
f\circ\pi=|y_1^{a_1}\cdots y_r^{a_r}|\,u(y),\qquad
\pi^*d\nu=|y_1^{b_1}\cdots y_r^{b_r}|\,v(y)\,dy,
\tag{21}
$$

with nonnegative integer exponents, at least one $a_i>0$, and $u,v$ bounded above and below by positive constants. The assertion for the density includes the full Jacobian. To see its form, a blowup of a coordinate center of codimension $k$ has Jacobian factor $y_1^{k-1}$ in a blowup chart. The composite Jacobian is a unit times powers of the exceptional divisors. Those divisors are among the normal-crossing coordinate divisors in (21); multiplication by the pulled-back smooth positive density leaves a positive bounded factor. Nonnegativity of $f$ permits the absolute-value form. Definition 22 in [6] uses actual local coordinates at real points, so no splitting of complex conjugate branches is being assumed.

Take finitely many closed coordinate boxes $Q_j$ whose interiors cover $\pi^{-1}K$. Each is centered at a point of this set and small enough for (21); in each box select an index with $a_i>0$, called $1$. Write $I_j(p)$ for the integral of the pulled-back density times $e^{-pf\circ\pi}$ over $Q_j$. Given $B\ge1$, let $u_-,u_+,v_-,v_+$ be positive bounds in that box and choose

$$
s=(u_-/(Bu_+))^{1/a_1}\in(0,1].
$$

The change $(y_1,y')=(s x_1,x')$ maps the box into itself and satisfies
$Bf(\pi(sx_1,x'))\le f(\pi(x))$. Including the Jacobian and (21) gives

$$
I_j(Bp)\ge s^{b_1+1}(v_-/v_+)I_j(p).
\tag{22}
$$

There is no limit interchange in this inequality.

The zero set of a nonzero regular function on this connected smooth real locus has zero volume; locally this follows by analytic expansion in one coordinate and induction with Fubini. Its inverse image is a union of coordinate divisors and also has zero pulled-back mass by (21). Off these zero sets $\pi$ is an isomorphism, so ordinary change of variables loses no mass. Write $d\widetilde\nu=\pi^*d\nu$; its total mass is $\nu(M)$. For the $q$ boxes, their multiplicity $\sum_{j=1}^q\mathbf1_{Q_j}$ is at most $q$, even on overlaps. Consequently

$$
\sum_{j=1}^q I_j(p)\le qJ(p).
$$

The interiors of the boxes cover $\pi^{-1}K$, so their compact complement has $f\circ\pi\ge\eta>0$. The integral outside their union is therefore at most $\nu(M)e^{-\eta p}$, giving

$$
J(p)\le\sum_{j=1}^q I_j(p)+\nu(M)e^{-\eta p}.
$$

Let $\kappa_B>0$ be the minimum of the finitely many constants on the right of (22). Using the multiplicity bound at $Bp$, then (22) and the preceding upper bound at $p$, gives

$$
qJ(Bp)\ge\sum_{j=1}^q I_j(Bp)
\ge\kappa_B\sum_{j=1}^q I_j(p)
\ge\kappa_B\big(J(p)-\nu(M)e^{-\eta p}\big).
$$

Thus, with the explicit positive choice $c_B=\kappa_B/q$,

$$
J(Bp)\ge c_B\big(J(p)-\nu(M)e^{-\eta p}\big).
\tag{23}
$$

There is a polynomial lower bound for $J(p)$. At a zero of a smooth nonnegative $f$, its first derivative is zero and $f(x)\le C_1|x|^2$ in a local chart. The ball of radius $p^{-1/2}$ has positive density bounded below, so $J(p)\ge C_2p^{-\dim M/2}$ for large $p$. For all sufficiently large real $p$, the exponential term in (23) is at most $J(p)/2$. Hence $J(Bp)\ge c'_B J(p)$ with $c'_B=c_B/2$.

Choose a neighborhood where (19) holds, containing $\{f<\varepsilon\}$. On its complement $w\le e^{-\eta'}<1$. Hence

$$
J(b_+p)-\nu(M)e^{-b_+\varepsilon p}
\le Z(p)\le J(b_-p)+\nu(M)e^{-\eta' p}.
\tag{24}
$$

Set $B=b_+A/b_-\ge1$ and apply the preceding comparison at $b_-p$. For all sufficiently large real $p$, (24) at $Ap$ and $p$, respectively, and the polynomial lower bounds give

$$
\begin{aligned}
Z(Ap)&\ge J(b_+Ap)-\nu(M)e^{-b_+\varepsilon Ap}
       \ge (c'_B/2)J(b_-p),\\
Z(p)&\le 2J(b_-p).
\end{aligned}
$$

Thus (20) holds, for example with $\zeta_A=c'_B/4=\kappa_B/(8q)>0$. In particular the finite-cover overlap is included in this constant. Also (24) gives $Z(p)\ge J(b_+p)/2$ for sufficiently large $p$, hence the same type of polynomial lower bound. Finally, the maximum of $w$ on the complement of any open neighborhood of $K$ is less than one. Its mass divided by this polynomial lower bound tends to zero. This proves concentration. The proof treats arbitrary real $p$, all singularities of $K$, and the measure factors of the resolution. ∎

## 4. Flat fields, their zeros and central holonomy shifts {#sec-ou-apph-native-integrated-vacuum-flat}

We now reduce the original integral by an exact coordinate change. For fixed directions perform the site transformation $a'(n)$ in (8). Haar bi-invariance on every link and gauge invariance of $W_p,D$ give

$$
\int W_p(U,n)D(U,n)\,d\lambda(U,n)
=\int_{G^{E_+}}W_p(U,e_2)D(U,e_2)\,d\lambda_G(U),
\tag{25}
$$

and the same identity for $Z_p$. Here $E_+$ is the set of all $2500$ positive coordinate edges and $\lambda_G$ its product Haar probability. The full round integral is one after this change, since its integrand is independent of the original $n$. For each fixed $n$, the link change has Jacobian one; dependence on $n$ does not change the conditional Haar integral. This is a global alignment of the sphere variables, not division by any residual gauge orbit. All residual gauge variables and all their stabilizers remain integrated with Haar measure. No Faddeev–Popov or orbit-volume factor has been discarded.

On the compact smooth real algebraic manifold $M=G^{E_+}$, set

$$
f(U)=\sum_\square\epsilon_\square(U)^2/a^2
       +\sum_e\|e_2-B_ee_2\|^2/d^2,
\qquad K=\{f=0\}.
\tag{26}
$$

The function is regular in real matrix coordinates: duals and inverses of unitary matrices use conjugate entries and all exterior-square entries are polynomial. The determinant map $U(3)\times U(2)\to U(1)$ has surjective differential, so its kernel $G$ is a smooth real affine algebraic group. The factorization used in §4.3 identifies it smoothly with $U(3)\times SU(2)$, proving connectedness; thus $M$ is connected and smooth. Haar measure is a smooth positive density. A single weak link $-I_2$, with color block $I_3$, gives a nonzero Higgs defect, so $f$ is not identically zero. Faithfulness of $D^*$ shows

$$
K=\{\text{all coordinate plaquettes flat and every link in }H_2\}.
\tag{27}
$$

This is the entire maximum set of $W_1$. It is nonempty and compact, with no regular-stratum restriction. Write $S=-\log W_1$ for the unit-power negative logarithm: the original bare action at power $\alpha$ is $\alpha S$, and its original Boltzmann factor is $e^{-\beta\alpha S}=e^{-pS}$. The exact profile has

$$
-\log(1-u(Lt)/C)=\frac{L^2}{2C}t^2+O(t^3),\qquad
S(U)=\frac{L^2}{2C}f(U)+O(f(U)^{3/2})
\tag{28}
$$

near $K$. The second estimate follows by summing finitely many terms and using $\sum t_j^3\le(\sum t_j^2)^{3/2}$. Consequently the lemma applies to the original $W_1$, despite the nonanalytic radial cubic term of this profile. In particular, for each fixed $A\ge1$,

$$
Z_{Ap}/Z_p\ge\zeta_A>0\quad\text{for sufficiently large real }p.
\tag{29}
$$

Here $\zeta_A=\kappa_B/(8q)$ may be chosen as in §3 for this $f$, $w=W_1$, $d\nu=d\lambda_G$ and $B=b_+A/b_-$; the finite-cover multiplicity is retained in the original partition-function comparison.

### 4.1 Sign and possible zeros on the whole maximum set {#sec-ou-apph-native-integrated-vacuum-flat-sign}

On $K$, $n=e_2$, $B_ee_2=e_2$, and the path (8) is constant. Thus $\sigma=q_0\otimes p_0^\vee$ in paired frames, and $Q|_P$ commutes with $J$. Its determinant is nonnegative when the dimensions agree: if it is invertible its positive polar factor has positive determinant and its unitary polar factor, commuting with $J$, has determinant one. If singular its determinant is zero.

The dimensions do agree at every flat field. For completeness, a flat $U(3)$ lattice connection is periodically gauge equivalent to four constant commuting links. Lift it to $\mathbb Z^4$, let $g(0)=I$ and $U_i(x)=g(x)g(x+\hat i)^{-1}$ by flat parallel transport. Its commuting holonomies $H_i$ give $g(x+5\hat i)=g(x)H_i^{-1}$. Choose commuting unitary fifth roots $C_i^5=H_i$ by simultaneous diagonalization. Then $\widetilde g(x)=g(x)\prod_i C_i^{x_i}$ is periodic and the gauge transformation $\widetilde g^{-1}$ gives links $C_i$. The embedding $U(3)\to H_2$ in (10) is a homomorphism, so this construction stays in $H_2$. Repeated eigenvalues cause no difficulty for existence of the roots; no smoothly varying diagonalization is needed.

After simultaneous diagonalization and Fourier transformation, every internal weight gives the four-spin symbol

$$
H_\theta=\chi(b_\theta+i f_\theta),\qquad
f_\theta=\sum_{i=1}^5v_i\sin\theta_i,\qquad
H_\theta^2=h_\theta^2 I.
\tag{30}
$$

It is traceless and has two positive eigenvalues because $h_\theta\ge c_0>0$. Thus $n_P=2\cdot625\cdot16=m$ at every point of $K$, and

$$
D(k)\ge0\qquad(k\in K).
\tag{31}
$$

The exact zero condition is also needed. Independence of the first four $v_i$ shows $f_\theta=0$ exactly when all five sines agree. Write each angle as $w$ or $\pi-w$, with $|w|\le\pi/2$, the latter occurring $j$ times. Closure gives

$$
(5-2j)w+j\pi=0\pmod{2\pi},\qquad
\sum_i\cos\theta_i=(5-2j)\cos w.
$$

For $j\ge2$ the sum is at most one. For $j=1$ closure gives $w=\pm\pi/3$ and sum $3/2$. For $j=0$ the three possibilities are $w=0,\pm2\pi/5$, each with sum greater than $61/40$. Hence the massless symbol $I+(b_\theta+i f_\theta)/h_\theta$ vanishes exactly at

$$
(\theta_1,\ldots,\theta_4)=(w,w,w,w),\qquad
w=0,\ 2\pi/5,\ -2\pi/5.
\tag{32}
$$

It is invertible elsewhere. One can also see the latter directly by diagonalizing the Hermitian Clifford matrix $f_\theta$: $1+(b_\theta\pm i|f_\theta|)/h_\theta=0$ requires $|f_\theta|=0$ and $b_\theta<0$. The projection map $2Q|_P$ is singular exactly in these cases. This agrees with [4, H.4.2].

### 4.2 A measure-preserving comparison family {#sec-ou-apph-native-integrated-vacuum-shifts}

For $t=(t_1,\ldots,t_4)\in\mathbb T^4$, put

$$
h_i(t)=\left(e^{it_i}I_3,\operatorname{diag}(e^{-3it_i},1)\right)\in H_2,
\qquad (\tau_tU)_i(x)=U_i(x)h_i(t).
\tag{33}
$$

These central elements of $H_2$ fix $e_2$. Every $\tau_t$ preserves the full product Haar probability on $M$, and $\tau_tK=K$. This is a family of changes of the original gauge links, with the original operator (6) recomputed on those links. It neither changes spin signs nor changes the phase prescription. The weight is generally not invariant under this family; its distortion is estimated below.

On (11) the central charges of $E,E^*,\Lambda^2E$ are respectively

$$
(1,1,1,-3),\quad(-1,-1,-1,3),\quad
(2,2,2,-2,-2,-2).
\tag{34}
$$

Only the two displayed singlets have charge zero, and both have the free antiperiodic-time operator, which is invertible by (32). For any fixed $k\in K$, the diagonalization above gives charged angles of the form
$\theta_i=\kappa_i+\lambda_i+q t_i$, where $e^{5i\kappa_i}=\eta_i$, $\lambda_i$ is the corresponding constant-link weight angle, and $q\ne0$ is one of the charges in (34). For each of the finitely many weights, Fourier modes and points (32), the bad $t$'s form a finite set: multiplication by the nonzero integer $q$ on $\mathbb T^4$ has finite fibres. Therefore

$$
D(\tau_tk)>0\quad\text{for almost every }t,\quad\text{for every }k\in K.
$$

This intermediate statement is used inside a full-integral estimate, not as a generic-background answer. With probability Haar $dt$ on $\mathbb T^4$, compactness and continuity now give

$$
h_*:=\min_{k\in K}\int_{\mathbb T^4}D(\tau_tk)\,dt>0.
\tag{35}
$$

The integral is a continuous function of $k$, since the integrand is continuous on the compact product. It is positive at every $k$ by (31) and the preceding strictness. The minimum is consequently positive, including at singular holonomies and vacuum zeros. No measure on $K$, induced or otherwise, has been asserted here.

### 4.3 Distortion of the actual weight {#sec-ou-apph-native-integrated-vacuum-distortion}

For each aligned link write uniquely

$$
U_e=(A_e,S(z_e)D_e),\quad z_e=B_ee_2,\quad
D_e=\operatorname{diag}((\det A_e)^{-1},1),\quad
U_e^0=(A_e,D_e)\in H_2.
$$

The norm convention in §1 is essential here. Since $S(z_e)$ is unitary and $S(z_e)+S(z_e)^\dagger=2\operatorname{Re}(z_{e,2})I_2$,

$$
\begin{aligned}
(S(z_e)-I)^\dagger(S(z_e)-I)&=d_e^2I_2,\\
\|S(z_e)-I\|&=\|z_e-e_2\|=d_e,\qquad
\|S(z_e)-I\|_{\rm HS}=\sqrt2d_e.
\end{aligned}
$$

The difference of the defining five-dimensional matrices is $0_3\oplus(S(z_e)-I)D_e$, with operator norm $d_e$. Duality preserves that norm, so the dimension-five bound gives
$\|D^*(U_e)-D^*(U_e^0)\|_{\rm HS}\le\sqrt5d_e$. The exterior square is the restriction of the tensor square to the antisymmetric subspace. Telescoping the two unitary tensor factors gives operator-norm difference at most $2d_e$, hence Hilbert–Schmidt norm at most $2\sqrt{10}d_e$ on that dimension-ten subspace. Since $\mathcal R$ is their direct sum,

$$
\|\mathcal R(U_e)-\mathcal R(U_e^0)\|_{\rm HS}^2
\le (5+40)d_e^2=45d_e^2\le49d_e^2.
$$

Thus

$$
\|\mathcal R(U_e)-\mathcal R(U_e^0)\|_{\rm HS}\le7d_e.
$$

Inversion and common right multiplication preserve the Hilbert–Schmidt distance between unitary matrices, so the same estimate holds on reversed links and after (33). Each right multiplier fixes $e_2$, preserving $d_e$. Moreover it is central in $H_2$, so its factors cancel around every plaquette of $U^0$, giving the same plaquette for $\tau_tU^0$. Telescope once between $U$ and $U^0$, and once between $\tau_tU$ and $\tau_tU^0$. The two errors are each bounded by $7\sum_{e\in\partial\square}d_e$. Hence, uniformly in $t$,

$$
\epsilon_\square(\tau_tU)
\le\epsilon_\square(U)+14\sum_{e\in\partial\square}d_e(U),
\qquad d_e(\tau_tU)=d_e(U).
\tag{36}
$$

Each edge belongs to six coordinate plaquettes. Squaring (36) using $(x+y)^2\le2x^2+2y^2$ and $(\sum_{1}^{4}d_e)^2\le4\sum_1^4d_e^2$ gives

$$
\epsilon_\square(\tau_tU)^2
\le2\epsilon_\square(U)^2+1568\sum_{e\in\partial\square}d_e^2.
$$

Summing and adding the unchanged Higgs term yields
$f(\tau_tU)\le2\sum_\square\epsilon_\square^2/a^2+(1+9408d^2/a^2)\sum_e d_e^2/d^2$, since $1568\cdot6=9408$. Therefore

$$
f(\tau_tU)\le B_f f(U),\qquad
B_f=\max\{2,1+9408d^2/a^2\}<\infty.
\tag{37}
$$

Choose $0<\rho<1$ such that $\{f<\rho\}$ lies in the neighborhood where (19), as supplied by (28), holds. This sublevel lies in $\Omega$, because every individual squared normalized defect is at most $f<1$. Choose $0<r<\rho/B_f$ and put $N_r=\{f<r\}$. Equation (37) places all its images in $\{f<\rho\}$, uniformly in $t$. For $U\in N_r$,
$S(\tau_tU)\le b_+f(\tau_tU)\le b_+B_ff(U)\le(b_+B_f/b_-)S(U)$, also at $K$, where both sides vanish. With $A=\max\{1,b_+B_f/b_-\}$, the exact, finite-action inequality is

$$
S(\tau_tU)\le A S(U)\qquad(U\in N_r,\ t\in\mathbb T^4).
\tag{38}
$$

The constants can be large when the fixed cutoffs are very unequal, but are finite for every permitted positive pair. No invariance of the weight or positivity of an induced holonomy measure has been substituted for (38).

## 5. Noncancellation in the full finite-power integral {#sec-ou-apph-native-integrated-vacuum-noncancellation}

Write $D_+=(\operatorname{Re}D)_+$ and $D_-=(-\operatorname{Re}D)_+$. These are bounded and continuous on the support. By (31), $D_-=0$ on $K$. Concentration from §3 therefore gives

$$
Z_p^{-1}\int W_pD_-\,d\lambda_G\longrightarrow0.
\tag{39}
$$

To justify this without assuming any limit law, for any $\varepsilon>0$ continuity gives a neighborhood of $K$ on which $D_-<\varepsilon$; outside it the normalized mass tends to zero and $D_-\le1$.

By (35) and continuity, shrink $r>0$ if necessary so that

$$
\int_{\mathbb T^4}D_+(\tau_tU)\,dt\ge h_*/2\qquad(U\in N_r).
\tag{40}
$$

All the arguments of $D$ in this formula are inside $\Omega$, by the choice made for (38). Put $P_p=\int_M W_pD_+\,d\lambda_G$, with the integrand zero off the support. For each $t$, Haar invariance and (38) imply

$$
\begin{aligned}
P_p
&\ge\int_{N_r}e^{-pS(\tau_tU)}D_+(\tau_tU)\,d\lambda_G(U)\\
&\ge\int_{N_r}e^{-ApS(U)}D_+(\tau_tU)\,d\lambda_G(U).
\end{aligned}
$$

Average this inequality over $t$ and use (40). On the compact complement of $N_r$ the maximum of $W_1$ is some $s_r<1$, so

$$
P_p\ge\frac{h_*}{2}\int_{N_r}W_{Ap}\,d\lambda_G
\ge\frac{h_*}{2}\big(Z_{Ap}-s_r^{Ap}\big).
\tag{41}
$$

These are inequalities for the entire original positive-part integral. They do not condition or replace the law. Use in (29) the positive $\zeta_A$ from §3, including its overlap factor $1/q$. The polynomial lower bound for $Z_p$ makes $s_r^{Ap}/Z_p\le\zeta_A/2$ for all sufficiently large finite real $p$. Dividing (41) by $Z_p$ then gives $(h_*/2)(\zeta_A-\zeta_A/2)$, that is,

$$
P_p/Z_p\ge h_*\zeta_A/4>0.
\tag{42}
$$

By (39), increase this finite threshold until the negative-part integral divided by $Z_p$ is at most $h_*\zeta_A/8$. Then

$$
\operatorname{Re}\int D\,d\mu_p
\ge h_*\zeta_A/8>0.
\tag{43}
$$

Reality (18), the exact alignment identity (25) and (15) prove (16), with for example the existential constant $\delta_*=2^m h_*\zeta_A/8=2^m h_*\kappa_B/(64q)>0$, using the choice in (29), and $p_0$ enlarged to at least $63$. Every estimate holds for real $p$; no integer-power argument or sequence of temperatures was used. This completes the proof.

The role of (29) is essential: concentration and positivity at one minimum would not establish (42). It is the combination of a uniform positive holonomy average at every minimum, a measure-preserving comparison on the full link space, and the partition-function comparison that controls possible global cancellation. The proof never interchanges a singular flat-field limit with a normalized fermion integral.

:::

## 6. Normalized insertions and boundary scope {#sec-ou-apph-native-integrated-vacuum-scope}

For $p\ge p_0$ define

$$
\langle T\rangle_p=\mathcal I_p(T)/\mathcal I_p(1).
\tag{44}
$$

This is well defined for every gauge-invariant finite Grassmann polynomial in the actual projected site readouts $\psi(x),\bar\psi(y)$, with bounded Borel bosonic coefficients on the original support. It includes bounded gauge-invariant bosonic functions and products of finitely many fermion readouts with gauge-covariant tensors contracted to an invariant. Site readouts have bounded coefficient maps; finite exterior expansions and $\|D_L\|\le2$ give bounded scalar extractions in finitely many frame charts. Thus their integrals are finite. Continuous coefficients are included. No inverse kinetic matrix is needed on a zero-mode stratum.

The original selection rules remain exact. If $\ell=\operatorname{rank}D_L$, an insertion must supply all $n_P-\ell$ null columns and $m-\ell$ null rows; its least possible degree is $n_P+m-2\ell$. Specieswise column minus row count equals $\operatorname{rank}P-\operatorname{rank}Q$. Odd total degree vanishes. These are the singular-frame extraction facts of [3, §2; 4, H.4.2], not additional assumptions. Unequal-rank components and massless zeros have stayed in (13) throughout. In (15) their vacuum contribution is exactly zero. Near the full minimum set the ranks equal $m$ by compactness and the Wilson gap; other rank sectors are covered by the complement estimates, with no deletion of their sourced moments.

All cutoff boundaries are retained with their original zero weight, and the projectors and phase extend smoothly around the attainable support boundaries by (9). The estimates allow $a=c_*/(48N)$ and $d=g_0/8$. The reflection-positive bosonic range includes $p=63$, but the present proof does not establish vacuum strict positivity at that particular power unless it exceeds the existential threshold. The excluded values $a=0,d=0$, zero radii, and $p=\infty$ are not substitutions into the theorem. For fully periodic spin the free sterile vacuum vanishes identically [4, H.4.2]; that is a different spin structure, not an exception to the thermal result.

A positive scalar denominator does not make the fieldwise fermion weight a nonnegative probability density. It supplies neither reflection positivity nor a physical vacuum. In particular the closed-half reflection obstruction of [3] is unaffected by division by a nonzero constant. We take no thermodynamic or continuum limit and make no vacuum-selection or Lorentzian reconstruction claim. The supplied Riemann hypothesis, at its critical-line scope, is unused.

The four first-principles requirements remain at **4/4 MODEL, 0/4 first principles**: a common action must still determine physical gauge couplings, absolute and Higgs scales and their hierarchy; select exactly three interacting chiral generations with a local gauge-invariant doubler-free four-dimensional continuum; derive same-vacuum flavor, neutrino and proton predictions; and yield Lorentzian helicity-two gravity with Newton normalization and a small positive cosmological constant while controlling the potential and cutoffs. Finite-volume normalization is a prerequisite to correlators, not a solution of any one of those requirements.

## References {#sec-ou-apph-native-integrated-vacuum-references}

1. Auric and Lexa, *Omega Unification*, [A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap](https://github.com/the-omega-institute/trureturing-books/blob/331f0915fd3f84ad240f738ef1310c2bdedf2cf1/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md), Theorem 1, proof §§2.1–2.3, §2.6 and finite-volume boundaries in §3. The support, uniform gap and original finite-real-power profile are used here.
2. Auric and Lexa, *Omega Unification*, [A weak Higgs doublet and the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/331f0915fd3f84ad240f738ef1310c2bdedf2cf1/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md), theorem part 2, complete construction in proof §§4–6. Only its written, inertia-table-independent construction is used.
3. Auric and Lexa, *Omega Unification*, [Reflection obstructions for five-step Weyl fields on closed half-lattices](https://github.com/the-omega-institute/trureturing-books/blob/331f0915fd3f84ad240f738ef1310c2bdedf2cf1/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md), §2, especially (8)–(13), §3 equation (17), and the comparison and scope in §6. Equations (24)–(25) there concern localized inserted moments, rather than the vacuum in (15).
4. *Omega Unification*, [Common sources, H.4.2](https://github.com/the-omega-institute/trureturing-books/blob/331f0915fd3f84ad240f738ef1310c2bdedf2cf1/books/omega-unification/en/appendix-h-h16-common-sources.md), original lines 174–265: the ordered operator, rank/null selection and free-symbol zero classification.
5. Auric and Lexa, *Omega Unification*, [Vacuum polarization of the ordered five-step Weyl field](https://github.com/the-omega-institute/trureturing-books/blob/0973257acacbd5b6853337be6278c8ed8b7f957e/books/omega-unification/en/appendix-h-native-weyl-quantum-response.md), §1 theorem and its normalization. Its local reference-vacuum statement is distinguished from the integrated conclusion; its polarization formulas are not used as proof dependencies.
6. János Kollár, [Resolution of Singularities—Seattle Lecture](https://arxiv.org/html/math/0508332v1), arXiv:math/0508332v1, §3, Definitions 22–23 and Theorem 26 (Principalization III). Applied over $\mathbb R$ to the principal ideal of the regular function (26) on the smooth affine group variety $G^{E_+}$. The normal-crossing form and the complete Jacobian consequence used here are spelled out in §3.

The closest determinant and reflection comparisons available in [3, §6] concern the reconstructed continuum phase of Hsu and the standard-overlap comparison of Liu. They do not identify this ordered finite-lattice operator and Higgs/Kato phase, and none of their positivity or continuum-limit conclusions is transferred here. No priority or exhaustive-literature claim is made. All arguments here are written proofs; no new kernel verification or numerical evidence is claimed.
