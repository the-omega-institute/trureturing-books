# A common-metric Schwinger limit of the original free projected native field {#sec-ou-apph-native-free-schwinger}

The unchanged identity-link ordered five-step theory at mass $139/40$ has a scaling limit of three independent massless Weyl fields in every one of its sixteen internal slots, with the original simplex metric and one common time reflection. This note proves convergence of all fixed-degree joint smeared Schwinger functions and reflection positivity on the entire limiting polynomial algebra, including both field types, odd sectors and internal contractions. The continuum assertion is made at the permitted infinite-volume Fourier endpoint. The exact original finite-volume source law, determinant-line orientation and zero-mode convention are retained below; no arbitrary short-quotient limit to $\mathbb R^4$ is asserted.

The native centers and their derivatives are existing [Chapter 7.2](ch07-s02-lattice-weyl-and-taste-matching.md) and native-family-index work. The source conventions are those of [H.4](appendix-h-h16-common-sources.md#sec-ou-apph-h16-null). Gaussian exterior-power positivity is established mathematics. Their specific contributions are credited in Section 7; none of these ingredients is claimed novel.

The [finite-source theorem](appendix-h-native-finite-source-schwinger.md#sec-ou-apph-native-finite-source-schwinger) proves the separate implication from the original finite source law to this same full Gaussian endpoint for cubes with any of the fifteen nontrivial common sign characters, even when the character varies with the side length. It requires exactly $a\to0$ and $aN\to\infty$, with no divisibility or additional rate condition. The present page retains the full endpoint convergence and positivity proof used by that implication.

## 1. Data and precise theorem

Let $J=\mathbf1\mathbf1^t$ on $\mathbb R^4$, and put
$$
 A=I-\frac{1-1/\sqrt5}{4}J,\quad B=A^{-1}=A(I+J),\quad
 d=\det A=1/\sqrt5.
 \tag{1}
$$
Thus $A^2=g=I-J/5$ and $B^2=g^{-1}=I+J$. Use exactly the printed matrices
$$
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 =(X\otimes I,Y\otimes I,Z\otimes X,Z\otimes Y),\quad
 \chi=\gamma_1\gamma_2\gamma_3\gamma_4=\operatorname{diag}(-1,1,1,-1),
 \quad Q=(1+\chi)/2,\quad S=1-Q.
 \tag{2}
$$
Here $X,Y,Z$ are the Pauli matrices. These Hermitian matrices obey
$\{\gamma_i,\gamma_j\}=2\delta_{ij}$; write $\gamma(w)=\sum_i\gamma_iw_i$.
Set $v_j=\gamma(Ae_j)$, $j\le4$, and $v_5=-\sum_{j\le4}v_j$.
Keep the full internal space, with the original determinant order,
$$
 E=D_5^*\oplus\Lambda^2D_5\oplus\mathbf1,\qquad
 D_5=\mathbb C^3\oplus\mathbb C^2,\qquad \dim E=16.
 \tag{3}
$$
At identity links the kernel is the identity on this internal space.
The summand notation in (3) specifies the representation, not a new species
order. For exterior coordinates and determinants use H.4's order
$(Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c)$, with dimensions
$(6,3,3,2,1,1)$, ordered coordinate and induced wedge bases, and
lexicographic sites. A change from the displayed summand presentation to
this order acts on both frame wedges and on coefficient extraction with
its actual permutation sign, as in (14)--(15); the relative line is unchanged.

On every finite $\Gamma=\mathbb Z^4/\Lambda$ and fixed common character
$\eta:\Lambda\to U(1)$, keep the original four coordinate translations and
$T_5=(T_1T_2T_3T_4)^*$, including every character seam. The Hermitian kernel,
overlap map and actual light spaces are
$$
 H=\frac{61}{40}\chi+\sum_{j=1}^5
 \left(\frac{\chi(v_j-I)}2T_j+\mathrm{h.c.}\right),\quad
 \varepsilon=\operatorname{sign}H,\quad P=(1+\varepsilon)/2,\quad
 D=1+\chi\varepsilon,\quad D_L=q^*Dp=2q^*p.
 \tag{4}
$$
Frames $p,q$ are orthonormal frames of $P,Q$; actual fields are
$\psi=pc,\ \bar\psi=\bar c q^*$. In particular, they are not independent
four-spin Dirac fields. Determinants denote top exterior powers, with
$\det0=\mathbb C$, and the original line is
$L=\det Q\otimes(\det P)^*$.

The three centers and constants are
$$
 t_0=0,\quad t_\pm=\pm2\pi/5,\quad \theta_r=t_r\mathbf1,\quad
 c_r=\cos t_r,\quad \mu_r=5c_r-61/40,\quad R_r=\mu_r/c_r>0.
 \tag{5}
$$
In particular
$$
 c_0=1,\quad\mu_0=139/40,\quad
 c_\pm=(\sqrt5-1)/4,\quad \mu_\pm=(50\sqrt5-111)/40>0.
$$
Use the same physical position for all tastes,
$$
 x_a(n)=aAn,\quad v_a=da^4,\quad \lambda_r=(dR_r)^{-1/2}.
 \tag{6}
$$
For Schwartz row profiles $f$ and column profiles $h$, with spin and internal
indices understood, define original site-source insertions
$$
 \begin{split}
 \Psi_{r,a}(f)&=\lambda_ra^{-3/2}v_a
   \sum_{n\in\mathbb Z^4}e^{-i\theta_r\cdot n}f(aAn)\psi(n),\\
 \overline\Psi_{r,a}(h)&=\lambda_ra^{-3/2}v_a
   \sum_{n\in\mathbb Z^4}e^{i\theta_r\cdot n}\bar\psi(n)h(aAn).
 \end{split}
 \tag{7}
$$
Section 4 establishes their Gaussian moment convergence, so the sums have an
unambiguous meaning. Smooth compactly supported profiles are included.

::: {.theorem #thm-ou-apph-native-free-schwinger title="A common-metric Schwinger limit of the original free projected field" status="written-proof" proof="pf-ou-apph-native-free-schwinger" repository="https://github.com/the-omega-institute/trureturing-books" source="§1, Theorem" request="https://github.com/the-omega-institute/trureturing-requests/issues/4645"}
At the original free infinite-volume Fourier endpoint, all
fixed-degree joint Schwinger functions of (7) converge as $a\downarrow0$.
The limiting normalized Gaussian functional $\omega_0$ has
$$
 \omega_0(\Psi_r(x)\overline\Psi_s(y))
 =\delta_{rs}\left[
 S\int\frac{d^4p}{(2\pi)^4}e^{ip\cdot(x-y)}
      \frac{-i\gamma(p)}{|p|^2}Q\right]\otimes I_E,
 \tag{8}
$$
zero same-type contractions, reversed contractions with the fermionic minus
sign, and Wick's rule. This holds for joint Schwartz profiles, not only
factorized smearings. Every $Q$-component of a column has zero limiting
joint moments; rows outside $Q^*$ are identically zero. No internal direction,
including the sterile direction, is omitted.

Let
$$
 \nu=(e_1-e_2)/\sqrt2,\quad t=\nu\cdot x,\quad
 \vartheta x=x-2\nu(\nu\cdot x),\quad\gamma_\nu=\gamma(\nu).
$$
Define, with conjugation of coefficients and reversal of products,
$$
 \Theta\Psi_r(x)=-[\overline\Psi_r(\vartheta x)\gamma_\nu]^t,\qquad
 \Theta\overline\Psi_r(x)=-[\gamma_\nu\Psi_r(\vartheta x)]^t.
 \tag{9}
$$
Then
$$
 \omega_0((\Theta F)F)\ge0
 \tag{10}
$$
on the full polynomial algebra generated by both fields in all tastes and slots
with Schwartz profiles supported in $t\ge0$, including its completed
Schwartz tensor test spaces at any finite degree. Equation (9) descends through
all null fields. This is a statement about the limiting algebra, not about
finite-spacing reflection positivity. No mass, kernel or taste-dependent clock
is introduced.
:::

::: {.proof #pf-ou-apph-native-free-schwinger}

## 2. Exact finite source law, signs and light inverse

At identity links the finite momentum set is literally
$$
 \mathcal K_{\Lambda,\eta}
 =\{\theta\bmod2\pi\mathbb Z^4:
        e^{i\theta\cdot\lambda}=\eta(\lambda)\ (\lambda\in\Lambda)\}.
 \tag{11}
$$
It has $|\Gamma|$ labels and unitary Fourier normalization
$|\Gamma|^{-1/2}$. This includes arbitrary short and skew periods without
changing coordinate directions. Write
$$
 \theta_5=-\sum_{j\le4}\theta_j\bmod2\pi,\quad
 b=61/40-\sum_{j=1}^5\cos\theta_j,\quad
 F=A((\sin\theta_j)_{j\le4}-\sin\theta_5\mathbf1),\quad f=\gamma(F),
 \quad \rho=\sqrt{b^2+|F|^2}.
$$
Expansion of the adjoints in (4) gives
$$
 H(\theta)=\chi(b+if),\qquad H(\theta)^2=\rho^2I,\qquad
 \operatorname{Tr}H(\theta)=0.
 \tag{12}
$$

Here is the complete zero enumeration, also fixing the gap and exceptional
cases. Since $A$ is invertible, $F=0$ means all five sines agree. Choose
$w\in[-\pi/2,\pi/2]$ for that sine, with $k$ angles equal to $\pi-w$
and the rest $w$, modulo $2\pi$. Then
$$
 (5-2k)w+k\pi=0\bmod2\pi,\qquad
 \sum_j\cos\theta_j=(5-2k)\cos w.
$$
For $k\ge2$ the sum is at most one. For $k=1$ the constraint gives
$w=\pm\pi/3$ and sum $3/2$. Thus $b>0$ in these cases, including
$b=1/40$ in the latter. For $k=0$, exactly $w=0,\pm2\pi/5$ occur,
with sums $5$ and $5(\sqrt5-1)/4$, both exceeding $61/40$.
The second inequality follows from $12500>12321$.
The endpoints $w=\pm\pi/2$ violate the product constraint, so no ambiguity
there adds a case. Hence $b,F$ never vanish together. Compactness gives
$\min_{\mathbb T^4}\rho>0$. Tracelessness and (12) give two positive
and two negative eigenvalues at every momentum. Consequently
$\dim P=\dim Q=32|\Gamma|$ at identity links, for every set (11).

Let $n=32|\Gamma|$, let $s_{\Gamma,\eta}$ be the prescribed unit in the
actual line $L$, and let
$e_F=(\bigwedge q)\otimes(\bigwedge p)^\vee$.
The exact raw source functional remains
$$
 I(T)=\frac{e_F}{s_{\Gamma,\eta}}
 [c_1\cdots c_n\bar c_1\cdots\bar c_n]\,
 e^{-\bar cD_Lc}T(pc,\bar c q^*).
 \tag{13}
$$
There is no phase replacement. With
$\xi=(c_1,\ldots,c_n,\bar c_1,\ldots,\bar c_n)$ and independent odd
sources $s_i$ placed on the left, its coefficient at $s_I^\uparrow$ is
$$
 \frac{e_F}{s_{\Gamma,\eta}}
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\xi_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{14}
$$
Expansion of $\prod_i(1+s_i\xi_i)$ proves this: moving sources left gives
the triangular exponent and concatenating complement and selected field
lists gives the permutation sign. Thus all independent sources, including
null directions, are specified.

When $D_L$ is invertible, normalization by $I(1)$ gives
$$
 I(1)=\frac{e_F}{s_{\Gamma,\eta}}(-1)^{n(n-1)/2}\det D_L,\qquad
 \frac{I(e^{uc+\bar c v})}{I(1)}=e^{uD_L^{-1}v}.
 \tag{15}
$$
The extraction sign is $+1$ for this $n$. For one pair the extracted
polynomial is $D+uv$; expansion over pairs gives (15). If the row source
is moved left, $\bar c v=-v\bar c$, matching (14).
For ambient sources substitute $u\mapsto up,\ v\mapsto q^*v$.
Under $p\mapsto pU,\ q\mapsto qV$, coordinates change as
$c_{\rm old}=Uc_{\rm new},\ \bar c_{\rm old}=\bar c_{\rm new}V^*$.
Top extraction gains $\det U/\det V$, while $e_F$ gains its inverse.
Thus the exact law is frame-independent with relative-dual orientation,
not its reciprocal. No assumption of positivity of $e_F/s_{\Gamma,\eta}$
is made. It cancels in normalized functions.

The overlap symbol is $D=1+(b+if)/\rho$. Diagonalization of the Hermitian
$f$ shows that its zeros are exactly $F=0,b<0$, hence the three centers
(5). Away from them $DP=QD=2QP$, so $D^{-1}Q$ takes values in $P$
and is the actual light inverse in ambient coordinates. Direct inversion gives
$$
 C(\theta)=pD_L^{-1}q^*=D^{-1}Q
   =\left(\frac12-\frac{if}{2(\rho+b)}\right)Q.
 \tag{16}
$$
At a heavy kinetic zero $F=0,b>0$, one has $\rho+b=2b>0$;
the full fractional denominator in (16) is $2(\rho+b)=4b>0$,
and $C=Q/2$, so no extra pole occurs. Only for $F\ne0$ may it also be written
$$
 C=\frac12Q-\frac{i\gamma(F)(\rho-b)}{2|F|^2}Q.
 \tag{17}
$$
Use (16), not the canceled expression (17), at a heavy zero.
In particular
$$
 QC=Q/2,\qquad SC=-\frac{if}{2(\rho+b)}Q.
 \tag{18}
$$
This contact is retained. The covariance is not simply an asserted
unprojected Dirac propagator. Same-type contractions vanish, and
$\omega(\bar\psi_j(y)\psi_i(x))=-C_{ij}(x-y)$.

At a finite sampled light center $P=S$ and the light block has two null
columns and two null rows per slot. At other momenta it is bijective.
At any singular finite matrix (13)--(14) still apply. In singular frames
the density is $\prod_{j=1}^\ell(1-\sigma_j\bar c_jc_j)$,
where $\sigma_j>0$ are the nonzero singular values. Every null column
and null row must be inserted. At a positive pair either both variables
are inserted, or neither is and the displayed density term supplies them.
Extraction gives the original ordering signs. The vacuum is zero exactly
when a null mode is present, and the top source always survives. The complex
coefficient for inserting just the null variables is the original extraction
sign times $\prod_j\sigma_j$ times the unit-line coordinate of modulus one.
The coefficient's modulus is the product, with empty product one. No inverse
or normalized vacuum is assigned at such a zero. For general complex characters,
the criterion for a light center to be present is exactly (11), not a
special real-spin criterion.

On the infinite lattice we use the normalized Gaussian functional with
Fourier covariance (16) and Wick signs. Section 3 proves local integrability
of its poles, which defines this endpoint without an infinite determinant,
a zero-mode deletion or an added mass. It is the original light inverse
on the original Brillouin torus. This permitted endpoint need not be
identified with any arbitrary sequence of finite quotients.

## 3. Residues and one original-simplex geometry

Differentiation at every $\theta_r$ gives
$$
 dF=c_rA(I+J)d\theta=c_rB\,d\theta,\qquad
 db=\sum_{j\le4}(\sin\theta_j-\sin\theta_5)d\theta_j=0.
 \tag{19}
$$
The derivative determinant is $\sqrt5\,c_r^4>0$, so all tastes have
the same chirality. Taylor's formula in fixed small neighborhoods yields
$$
 F(\theta_r+k)=c_rBk+O(|k|^2),\qquad
 b(\theta_r+k)=-\mu_r+O(|k|^2).
$$
Choose these neighborhoods disjoint and small enough that
$|F(\theta_r+k)|\ge c|k|$. The remainders are uniform because all functions
are smooth and $\rho$ has a positive lower bound. Equation (17) gives
$$
 C(\theta_r+k)
   =R_r\frac{-i\gamma(Bk)}{|Bk|^2}Q+O(1).
 \tag{20}
$$
For detail, the numerator error is $O(|k|^2)$, the denominator is of
order $|k|^2$, its difference from $c_r^2|Bk|^2$ is $O(|k|^3)$,
and $\rho-b=2\mu_r+O(|k|^2)$. These give a bounded remainder,
not only a directional expansion. On the compact complement $D$ is
invertible and $C$ is smooth. Thus
$$
 \|C(\theta)\|\le K\left(1+\sum_r
       \operatorname{dist}(\theta,\theta_r)^{-1}\right).
 \tag{21}
$$
This is integrable on $\mathbb T^4$. It controls every heavy zero and
the complete ultraviolet region; assigning values at the three isolated
poles does not change the Fourier distribution.

The five vectors $Ae_j$, $j\le4$, and $-A\mathbf1$ have Gram matrix
$\delta_{ij}-1/5$, including the fifth. Therefore the original coordinate
metric is exactly $g=A^2$. For the common physical position $x=aAn$,
Fourier duality gives $k=aAp$, whence
$$
 \frac a{R_r}C(\theta_r+aAp)\longrightarrow
       \frac{-i\gamma(p)}{|p|^2}Q\quad(p\ne0).
 \tag{22}
$$
The measure changes by $d^4k=da^4d^4p$. A native two-point field thus
has amplitude $da^3R_r$; the two positive factors $\lambda_r$ and
$a^{-3/2}$ in (7) remove it. These are residue-fixed field normalizations,
not predictions of physical units or couplings.

The normal in the theorem is geometrically
$$
 \nu=\frac{Ae_1-Ae_2}{|Ae_1-Ae_2|}=(e_1-e_2)/\sqrt2,\qquad
 t(aAn)=a(n_1-n_2)/\sqrt2.
 \tag{23}
$$
Reflection exchanges coordinates 1 and 2, commutes with $A$, is an isometry
of $g$, and fixes every $\theta_r$. Thus the carrier in (7), under
conjugate-linear reflection, becomes exactly the dual row carrier of the
same taste. One common metric, physical coordinate map and time suffice.
No time rescaling depends on $r$.

## 4. Full smeared convergence and discarded-component control

Use
$\widehat f(p)=\int e^{-ipx}f(x)\,d^4x$, with inverse measure
$d^4p/(2\pi)^4$. Poisson summation in precisely these coordinates says
$$
 v_a\sum_n f(aAn)e^{-ikn}
   =\sum_{\ell\in\mathbb Z^4}
       \widehat f\bigl(B(k+2\pi\ell)/a\bigr).
 \tag{24}
$$
It can be proved by periodizing the Schwartz function on the reciprocal
lattice: its Fourier coefficient at $n$ is $v_af(aAn)$, by
$k=aAp$. All Fourier and differentiated sums converge absolutely by
Schwartz decay. Thus no conditional summation or alias convention enters.

Choose smooth real cutoffs $\zeta_r$ supported in the fixed disjoint small
center neighborhoods and equal to one near their centers. Their Fourier
kernels decay faster than any power by repeated integration by parts.
They are fixed smooth local momentum readouts of original fields; a source
pulls back by the same multiplier. They change neither action nor field
content. First put them on both fields in a same-taste pairing.
Changing variables $\theta=\theta_r+aAp$ gives its exact integrand as
$$
 \begin{aligned}
 &\frac{d^4p}{(2\pi)^4}\,\zeta_r(\theta_r+aAp)^2\\
 &\quad\times\left(\sum_{\ell\in\mathbb Z^4}
 \widehat f(-p+2\pi B\ell/a)\right)
 \frac a{R_r}C(\theta_r+aAp)
 \left(\sum_{\ell'\in\mathbb Z^4}
 \widehat h(p+2\pi B\ell'/a)\right).
 \end{aligned}
 \tag{25}
$$
The factor $a/R_r$ follows from
$\lambda_r^2a^{-3}da^4=a/R_r$, including the cell determinant.
The opposite transform arguments follow from the ordered kernel
$e^{i\theta\cdot(n-m)}$: the column carrier gives $\widehat f(-p)$,
and the row carrier gives $\widehat h(p)$, before aliases.

The column transform is $\widehat f(-p)$ plus nonzero aliases at
$-p+2\pi B\ell/a$; the row transform is $\widehat h(p)$ plus nonzero
aliases at $p+2\pi B\ell'/a$. The following norm bounds apply to both
signs, relabeling reciprocal lifts when the sign changes.
On a sufficiently small centered lift of the cutoff
support there is $c>0$ such that
$$
 |p+2\pi B\ell/a|\ge c(|p|+|\ell|/a),\qquad \ell\ne0.
$$
This follows from invertibility of $B$ and
$|k+2\pi\ell|\ge c'(|k|+|\ell|)$ on that lift.
Summing Schwartz bounds with exponent greater than $N+4$ yields
$C_N(1+|p|)^{-N}$ for each whole sampled transform, uniformly for
$0<a\le1$. The nonzero aliases tend to zero at each fixed $p$.
Equations (20)--(21) give on this support
$$
 \|(a/R_r)C(\theta_r+aAp)\|\le K/|p|.
 \tag{26}
$$
The bounded term times $a$ is absorbed because $|p|\le K'/a$.
Extend the integrand by zero outside its support. It has majorant
$$
 K(1+|p|)^{-N}|p|^{-1},\qquad N>4.
 \tag{27}
$$
This is integrable at zero, since the radial integral is $r^2dr$,
and at infinity. Dominated convergence using (22)--(24) proves (8)
for same-taste pairs with readouts.

There is no loss of original smooth sources when the readouts are removed.
The sampled transform with positive displacement
$$
 F_{r,a}(\theta)=\sum_\ell
       \widehat f(B(\theta-\theta_r+2\pi\ell)/a)
$$
is uniformly bounded on the torus, and is $O(a^N)$ for every $N$
on a set separated from $\theta_r$. The same summation estimate proves
both assertions. The same bounds hold for negative displacement, as required
by the column transform in (25); reciprocal lifts can be relabeled after
changing the sign. Before the Brillouin integral a two-point pairing has
factor $\lambda_r\lambda_sa^{-3}$.
By (21) its covariance is integrable. For a same-taste pairing, outside
the region where $\zeta_r=1$, both transforms are $O(a^N)$;
removing the cutoff changes the pairing by at most $K_Na^{2N-3}$.
For different tastes at least one transform is $O(a^N)$ everywhere:
use disjoint center neighborhoods and their compact complement.
The mixed pairing is bounded by $K_Na^{N-3}\to0$, $N>3$.
These bounds include other poles, contacts and overlapping spacetime
test supports. With disjoint readouts the mixed pairing is zero exactly.
A carrier separated from all light centers, or a fixed smooth readout
vanishing near them, has null scaled moments by the same estimates.
In particular an original modulated source is its readout plus a
remainder proved null, not an insertion in a new theory.

Equation (18) also gives direct contact control. The $Q$-column native
covariance is $Q\delta_{nm}/2$. Its same-taste smeared pairing is
$$
 \frac{\lambda_r^2a^{-3}v_a^2}{2}
       \sum_n f(aAn)Qh(aAn)
 =\frac a{2R_r}\left(v_a\sum_n f(aAn)Qh(aAn)\right)\longrightarrow0.
 \tag{28}
$$
The bracket is bounded and tends to its continuum integral by (24) at
zero momentum, or by Schwartz Riemann sums. Mixed carriers are bounded
in absolute value by the same $O(a)$. Rows outside $Q^*$ are zero
exactly. Thus every ambient spin component has been accounted for.

For degree $2m$, the Gaussian rule is a finite sum of signed pairings.
Every contraction of (7) is bounded by the preceding estimates and converges.
Each finite product therefore converges, with exactly its original sign.
Odd-degree moments are zero. In a moment containing a null component,
every pairing has a factor tending to zero and the other factors bounded,
so the entire moment tends to zero. Internal contractions are finite sums
of these same moments. At identity links all sixteen slots have identical
covariance $C\otimes I_E$; cross-slot contractions are zero. The sterile
component has exactly the same limit as every other slot. No chirality
or internal truncation has been assumed.

For completeness this also proves genuinely joint Schwartz distribution
convergence. In a fixed pairing let $\epsilon_i=+1$ at a column endpoint
and $\epsilon_i=-1$ at a row endpoint, and let $j(i)$ identify its pair.
The continuum joint-transform arguments are $-\epsilon_i p_{j(i)}$,
one independent $p_j$ per pair: columns have $-p_j$ and rows $+p_j$.
A joint Schwartz transform
restricted to these variables has bound
$C_N\prod_j(1+|p_j|)^{-N}$, taking its original decay exponent sufficiently
large. Poisson summation in all $2m$ variables has the same absolutely
convergent reciprocal sum as (24), now in dimension $8m$, with arguments
$(-\epsilon_i p_{j(i)}+2\pi B\ell_i/a)_i$.
The same centered-lift argument bounds its aliases. In the center pieces
the majorant is
$$
 C_N\prod_{j=1}^m (1+|p_j|)^{-N}|p_j|^{-1},
$$
integrable on the product. Off-center pieces have arbitrarily large powers
of $a$, chosen greater than the fixed total normalization power;
$\|C\|^{\otimes m}$ is integrable by (21). Dominated convergence applies
to each pairing. The estimates involve only finitely many Schwartz
seminorms at every fixed degree, giving continuity also on completed
Schwartz tensor products. Compact $C^\infty$ profiles are included.
Unsmeared point products and delta-function time-plane insertions are
not part of this regularity class.

## 5. One-generator reflection forms with the correct sign

Write $\mathcal C$ for the spin covariance (8). Away from zero,
$$
 \mathcal C(z)=S\gamma(z)Q/(2\pi^2|z|^4).
 \tag{29}
$$
For example differentiate the scalar Fourier kernel
$1/(4\pi^2|z|^2)$; the Fourier distribution in (8), not an unspecified
contact extension, is used at zero. The partial Fourier calculation below
also determines all needed pairings directly.

Both minus signs in (9) are important for the density $e^{-\bar cD_Lc}$
and covariance $\omega(\psi\bar\psi)=C$. The convention with a plus
action, used in some overlap positivity literature, has a different
elementary-reflection sign. The one-field forms below check our sign
rather than importing it. Since $\gamma_\nu$ is Hermitian and squares
to one, (9) has $\Theta^2=1$. It exchanges the $S$-columns and
$Q^*$-rows since $\gamma_\nu S=Q\gamma_\nu$.
The kernel obeys
$$
 \gamma_\nu\mathcal C(-\vartheta z)\gamma_\nu=\mathcal C(z)^*,
 \tag{30}
$$
where star is the pointwise matrix adjoint. This follows from
$\gamma_\nu\gamma(w)\gamma_\nu=-\gamma(\vartheta w)$ and (29).
It is equally a Fourier distribution identity. Applying (9) to an ordered
column-row pair gives (30), and same-type contractions are zero.
Wick expansion consequently gives
$\omega_0(\Theta F)=\overline{\omega_0(F)}$ for every polynomial.
Kronecker factors in taste and internal space are real, so this includes
all linear combinations of slots and tastes.

Split $x=t\nu+z$, $z\perp\nu$, let $k\in\nu^\perp$ and $E_k=|k|$.
For $T\ne0,\ E_k>0$, elementary contour integration gives
$$
 \int\frac{dp_t}{2\pi}e^{ip_tT}
  \frac{-i(\gamma_\nu p_t+\gamma(k))}{p_t^2+E_k^2}
 =\frac{e^{-E_k|T|}}2
       \left(\operatorname{sgn}(T)\gamma_\nu
                    -i\gamma(k)/E_k\right).
 \tag{31}
$$
Indeed the scalar integral is $e^{-E_k|T|}/(2E_k)$ by its two poles;
differentiation in $T$ gives the numerator $p_t$ term.
The set $k=0$ has measure zero. Local integrability of the massless
four-dimensional multiplier gives the distributional identity under
these Schwartz smearings. Cross-half times have $|T|=t+s>0$
apart from a measure-zero boundary.

Set
$$
 U(k)=i\gamma_\nu\gamma(k)/E_k,\qquad M(k)=(1+U(k))/2.
$$
Then $U^*=U,\ U^2=1,\ [U,\chi]=0$. Thus $M$, $SMS$ and $QMQ$
are positive semidefinite contractions on their respective subspaces.
In the fixed real-diagonal chiral bases of (2), define scalar insertions
$\Psi(f)=\int f_a\Psi_a$, $\bar\Psi(h)=\int\bar\Psi_a h_a$
and the Laplace-Fourier profiles
$$
 L_f(k)=\int_{t\ge0}e^{-E_kt}e^{ikz}f(t,z)\,dt\,d^3z,\qquad
 L_h(k)=\int_{t\ge0}e^{-E_kt}e^{-ikz}h(t,z)\,dt\,d^3z.
$$
The two one-generator forms are
$$
 \begin{split}
 \omega_0((\Theta\Psi(f))\Psi(f))
 &=\int\frac{d^3k}{(2\pi)^3}L_f(k)^*[SM(k)S]^tL_f(k)\ge0,\\
 \omega_0((\Theta\bar\Psi(h))\bar\Psi(h))
 &=\int\frac{d^3k}{(2\pi)^3}L_h(k)^*QM(k)QL_h(k)\ge0.
 \end{split}
 \tag{32}
$$
To verify the ordering signs and transpose, the first component kernel is
$\omega_0((\Theta\Psi_a(x))\Psi_b(y))
=[\mathcal C(y-\vartheta x)\gamma_\nu]_{ba}$:
the reflection minus cancels the reversed row-column contraction minus.
Equation (31) gives $e^{-E_k(t_x+t_y)}[SMS]_{ba}$ and phase
$e^{ik(z_y-z_x)}$.
The second kernel is
$[-\gamma_\nu\mathcal C(\vartheta x-y)]_{ab}$, giving
$e^{-E_k(t_x+t_y)}[QMQ]_{ab}$ and phase $e^{ik(z_x-z_y)}$.
These are exactly (32). A transpose of a Hermitian positive matrix is
positive because
$w^*M^tw=\overline{\bar w^*M\bar w}\ge0$.
The profiles are bounded near $k=0$ and rapidly decreasing spatially,
so (32) has no massless infrared divergence.

The cross form between a column and a row generator is zero: after
reflection it is a row-row or column-column contraction. Different tastes
and slots are orthogonal as well. Therefore
$$
 K(u,v)=\omega_0((\Theta u)v)
 \tag{33}
$$
is a Hermitian positive semidefinite form on the full linear generator
space of both types, all tastes and all internal slots.

## 6. Full polynomial positivity, including internal contractions

A particle-number argument confined to one field type would not prove
the required claim for mixed polynomials: contractions can occur inside
either factor. We give the full finite Wick-ordering argument.

Let $b(u,v)=\omega_0(uv)$, the antisymmetric bilinear contraction.
On ordered exterior monomials define
$$
 \mathcal D(u_1\cdots u_n)=
 \sum_{i<j}(-1)^{j-i-1}b(u_i,u_j)
      u_1\cdots\widehat u_i\cdots\widehat u_j\cdots u_n,\qquad
 W=e^{-\mathcal D}.
 \tag{34}
$$
The sign moves $u_j$ next to $u_i$. Antisymmetry makes this well defined
on the exterior algebra. It lowers degree by two, so all exponentials
terminate at fixed degree; $W^{-1}=e^{\mathcal D}$.
It preserves positive-time polynomials since a contraction only removes
generators. Wick's rule is
$\omega_0=\varepsilon_0e^{\mathcal D}$, where $\varepsilon_0$ extracts
degree zero. Each complete pairing occurs once in this exponential:
the possible orders of its pair contractions cancel the factorial,
with its ordinary Wick permutation sign.

Reflection invariance (30) gives
$$
 W(\Theta F)=\Theta(WF).
 \tag{35}
$$
Termwise, reflection conjugates the contraction coefficient and reverses
the surviving word; the sign for the removed reflected pair is exactly
$(-1)^{j-i-1}$ in the reversed order. In particular no parity sign
is suppressed in (35).

In $\omega_0(WF\,WG)$, all same-half contractions cancel. For a fixed
collection of such disjoint pairs, each pair can come either from the
Gaussian contraction or from its negative Wick subtraction. Summing these
choices gives $(1-1)^j$, zero unless the collection is empty.
The expansion is finite. Thus only cross pairs remain, and
$$
 \omega_0\!\left(\Theta W(u_1\cdots u_n)\,W(v_1\cdots v_m)\right)
 =\begin{cases}
   \det[K(u_i,v_j)]_{i,j=1}^n,&n=m,\\
   0,&n\ne m.
  \end{cases}
 \tag{36}
$$
The determinant has precisely the plus overall sign: the reflected word
is $(\Theta u_n)\cdots(\Theta u_1)$. Reversing it to unreversed order
costs $(-1)^{n(n-1)/2}$, the same sign as the all-cross Wick formula in
that order; the two cancel. This check includes odd $n$.

Every positive semidefinite $K$ induces positive forms on its exterior
powers. Quotient its null space and complete to a Hilbert space; the
inner product of two decomposable wedge vectors is the determinant of
their $K$-pairings. For finite families this also follows by factoring
their positive Gram matrix as $V^*V$; the determinants in (36) are
Gram inner products of wedge columns of $V$. Consequently the Gram matrix
obtained from (36) by indexing rows and columns with the same finite family
of wedge monomials is positive semidefinite.

Given any positive-time polynomial $F$, write $F=WG$ with
$G=W^{-1}F$, and expand $G$ into its finitely many homogeneous
monomials. Equation (36) makes $\omega_0((\Theta F)F)$ a sum of
nonnegative exterior-power norms, including degree zero.
This proves (10) for mixed fields, sums of different degrees and parities,
and arbitrary internal contractions, all of which are finite linear
combinations of monomials in the same space (33). The original mixed
polynomial need not have a particle-number-diagonal form; its internal
contractions have been included by $W^{-1}$.

Columns in $Q$ have all joint moments zero by (28) and the pairing
argument in Section 4; rows outside $Q^*$ vanish exactly.
These generate a moment-null ideal. Equation (9) maps it into itself,
since $\gamma_\nu$ exchanges constant chiral subspaces and the carriers
are fixed by (23). Thus the reflection descends to the actual limiting
field quotient; it is not positivity on an artificially independent
four-spin enlargement.

For closed-half Schwartz supports one can use (32) directly, or multiply
a profile by a smooth cutoff zero for $t\le\epsilon$ and one for
$t\ge2\epsilon$. A smooth function vanishing for $t<0$ is flat at zero;
Taylor estimates of arbitrarily high order show convergence in every
Schwartz seminorm, including cutoff derivatives. The continuity estimates
of Section 4 pass positivity to that limit. Finite sums of decomposable
joint profiles are dense in completed Schwartz tensor spaces; the same
continuity estimates pass (36) and positivity there at every finite degree.
No sharp boundary Grassmann variable or singular time-plane test is added.

:::

## 7. Source credit, applicability and scope

The following are the exact sources read and their roles. The proof above
contains the actual convergence and Gaussian mixed-algebra dependencies;
it does not ask a reference to supply an unstated native convergence theorem.

1. Auric and Lexa, *Omega Unification*, [Chapter 7.2 at revision
2778dd839d35ba5756f5aec8d969f47bf1c080d4](https://github.com/the-omega-institute/trureturing-books/blob/2778dd839d35ba5756f5aec8d969f47bf1c080d4/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md),
§7.2.2 and its free-jet/taste discussion: the existing three-species window
and the distinction between native free data and modified finite-range
matching constructions. No modified construction is used here.

2. The same work, [H.4.1--2 and H.4.5 at that revision](https://github.com/the-omega-institute/trureturing-books/blob/2778dd839d35ba5756f5aec8d969f47bf1c080d4/books/omega-unification/en/appendix-h-h16-common-sources.md):
the all-source signs, actual $P,Q$, null saturation, full $R_{16}$
and line $\det Q\otimes(\det P)^*$.
Equations (13)--(18) preserve and verify the exact free specialization.

3. The same work, [*Integral family index of the ordered native five-step
kernel*, revision 320e9ccdcc988cb0fa902d11c300797adb115457](https://github.com/the-omega-institute/trureturing-books/blob/320e9ccdcc988cb0fa902d11c300797adb115457/books/omega-unification/en/appendix-h-native-integral-family-index.md),
§§1--3, especially (18)--(20): existing center and derivative calculations,
reproduced in Sections 2--3 here. Its integral family-index theorem has
compact parameter dimension at most two and eventual smooth-family scope.
That scope is not enlarged into source convergence.

4. The same work, [*A uniform admissible domain for the native relative
determinant line*, revision 30d272801930f9e7000b88faa6754cfc3cf6acfd](https://github.com/the-omega-institute/trureturing-books/blob/30d272801930f9e7000b88faa6754cfc3cf6acfd/books/omega-unification/en/appendix-h-native-uniform-admissible-line.md),
§§1,3,6--8: original finite quotients, common arbitrary characters, actual
line, components, stabilizers, site/Borel bundles and torsion.
Identity links lie in the single universal strict admissible domain;
no threshold here depends on volume, component or character.
The section-existence theorem is not used as an inverse bound: (16)--(21)
give the actual free inverse bound.

5. The same work, [*An absolute determinant current on original coordinate
quotients*, the same revision](https://github.com/the-omega-institute/trureturing-books/blob/30d272801930f9e7000b88faa6754cfc3cf6acfd/books/omega-unification/en/appendix-h-native-absolute-current.md),
§§1,8--9: the current and prescribed-unit context. This does not prove
Schwinger convergence or positivity. Its phase is not replaced in (13);
it cancels only when a normalized finite functional exists.

6. Arthur Jaffe and Gordon Ritter, [*Reflection Positivity and Monotonicity*,
arXiv:0705.0712v2](https://arxiv.org/pdf/0705.0712v2), §4, Theorem 5 and
§4.3: continuum Dirac/Clifford one-particle positivity on static geometries
and its Fourier mechanism. The flat geometry here is Euclidean
$\mathbb R^4$ with trivial connection, constant Clifford matrices,
finite spin/internal/taste multiplicity and isometric reflection (23).
Its resolvent theorem is not silently used as a bounded massless $L^2$
inverse: local integrability and (31)--(32) prove the required massless
statement directly.

7. Carl Handrack and Manfred Salmhofer, [*Reflection positivity in free
fermionic theories*, DOI 10.1007/s11005-026-02191-4](https://doi.org/10.1007/s11005-026-02191-4),
§§2,5 and Appendix A: the established covariance-to-Gaussian exterior-power
argument and Wick-ordering treatment of internal contractions.
Its rational classification assumes no poles on $i\mathbb R$, and
its basic §2 covariance has positive mass. The massless pole $1/z$
is therefore not asserted to be a direct instance of that classification.
Its §5 mechanism is reused, and (34)--(36) prove explicitly the needed
version with both field types and internal contractions, in the same
finite Wick-ordering spirit as its Appendix A. The continuity hypotheses
are proved in Section 4.

8. Yoshio Kikukawa and Kouta Usui, [*Reflection Positivity of Free Overlap
Fermions*, arXiv:1005.3751v3](https://arxiv.org/html/1005.3751v3), §§II--IV:
standard four-direction Wilson kernel, $0<m\le1$, normalization
$D=(1+X/\sqrt{X^*X})/2$, even rectangular lattice with antiperiodic time,
and its specified reflection and Weyl readouts.
These hypotheses are not the native mass, geometry, normalization or full
projected algebra here. That theorem is not invoked for (4).
Its action-sign distinction is matched directly by (32).

9. Zhiyao Lu and Shu-Heng Shao, [*On reflection positivity of lattice chiral
fermions*, arXiv:2611.20084v1](https://arxiv.org/html/2611.20084v1),
introduction and §3.2: the standard finite-spacing overlap-Weyl obstruction,
including its infinite-Brillouin formulation and restricted-observable
caveat. Its introduction explicitly does not rule out emergent continuum
positivity. The native [finite reflection-obstruction source at revision
2778dd839d35ba5756f5aec8d969f47bf1c080d4](https://github.com/the-omega-institute/trureturing-books/blob/2778dd839d35ba5756f5aec8d969f47bf1c080d4/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md),
§§1--2,5--6, keeps its finite-box/shared-layer and continuous-full-field
hypotheses. Neither is treated as a continuum counterexample. No
finite-spacing positive lift is required or asserted.

This is a free identity-link theorem at the permitted Fourier endpoint.
It gives no interacting continuum measure, mirror decoupling or physical
generation selection. Q1 still requires a common action, gauge/heavy
thresholds, absolute units and Higgs hierarchy. Q2 still requires exactly
three interacting chiral generations and the positive local gauge-invariant
doubler-free continuum measure with mirror decoupling. Q3 still requires
same-vacuum flavor, neutrino, proton and dimension-six conclusions.
Q4 still requires Lorentzian helicity-two propagation, Newton normalization
and dark energy. RH is unused. The accounting remains 4/4 MODEL,
0/4 first principles. No general linear-error or projection-equivalence
principle or novelty inference from a search miss is assumed.
