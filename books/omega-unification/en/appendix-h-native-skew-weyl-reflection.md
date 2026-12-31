# An integrated reflection obstruction for a finite gauge–Higgs Weyl law {#sec-ou-apph-native-skew-weyl-reflection}

Does reflection positivity of a finite gauge–Higgs law, with the principal geometry of its five-step Weyl operator, extend to the coupled fixed-chirality source functional under coordinate exchange? The answer is negative on the skew torus with $M=9$ and deck character $(\chi_w,\chi_v,\chi_3,\chi_4)=(+1,-1,+1,+1)$. For every prescribed collection of positive radii, the geometric constant spin exchanges descend to the actual strict-half algebras, yet one continuous closed-half bosonic coefficient times a sterile bilinear has a reflected integral with strictly negative real part for the entire spin class. The integral retains the prescribed complex phase and integrates all bosonic variables and all fermions, including the unobserved seam fermions, without division by a coupled vacuum.

The sign comes from an eighteen-frequency Hankel determinant and an elementary positive integral representation. Independence of the joint strict readouts establishes reflection on the substituted algebras. A coefficient supported near identity links then carries the negative sterile value through the full bosonic integral with the original phase.

## 1. The finite law and the main theorem {#sec-ou-apph-native-skew-weyl-result}

Write $a=e_1,b=e_2,c=e_3,d=e_4$, $w=a+b,v=a-b,s=a+b+c+d$, and

$$
\begin{aligned}
\Gamma=\mathbb Z(9w)+\mathbb Z(9v)+\mathbb Z(9c)+\mathbb Z(9d),
 \qquad X=\mathbb Z^4/\Gamma,\qquad N=|X|=2\,9^4=13122.
\end{aligned}
$$

Fix $M=9$ and the real deck character stated above. Sections satisfy
$z(x+\gamma)=\chi(\gamma)z(x)$. Reflection $r$ exchanges coordinates 1 and
2, and $t=x_1-x_2\pmod {18}$. The seams are $t=0,9$; positive fermion
sites are $1\le t\le8$, and negative ones $10\le t\le17$. Positive
bosonic data comprise every site and every primitive link whose endpoints
belong to $0\le t\le9$. Negative bosonic data are defined by $9\le t\le18$, with $18$ identified with $0$. Shared variables
are single variables, not copies.

The bosonic probability is the law of [1, §§1–4].
There is one independent $G_6=S(U(3)\times U(2))$ variable $U=(A,B)$ per
positive coordinate edge and one independent $n_x\in S^3\subset\mathbb C^2$
per site. Write $u=(U,n)$ for a bosonic configuration. Reverse edges use inverses. The reference probability $\lambda$
is the product of probability Haar and full round probabilities. Columns are
$\phi_x=r_xn_x$; reflection on them is
$\phi_x\mapsto(r_x/r_{rx})\phi_{rx}$.

Let $V=\mathbb C^3$ and $D=V\oplus\mathbb C^2$,
$\mathcal R=D^*\oplus\Lambda^2D$, and $R_{16}=\mathcal R\oplus\mathbf1$.
For an ordered coordinate word $P$, $U(P;x)$ transports its endpoint to
its base; $q_P$ is its displacement. Concatenation translates the subsequent
path, and inversion reverses both its order and orientation. The weak block
of a path transport is denoted by $B(P;x)$. For $y\in\mathbb R$, write $y_+=\max(y,0)$; the radial argument below is nonnegative. Put

$$
\begin{aligned}
 c_*=1/1000,\quad J=\lceil32\pi/c_*\rceil,\quad
 a_*={c_*\over48J},\quad d_*={c_*\over32},\quad L=252,\quad p=252,\\
 u(z)=z-\log(1+z),\quad C_u=u(L),\quad
 w_q(z)=(1-u(z)/C_u)_+^q,\\
 \epsilon(L';x)=\|\mathcal R(U(L';x))-I\|_{\rm HS},\qquad
 D(P;x)=\|n_x-B(P;x)n_{x+q_P}\|,\\
 Q_a(L';x)=-\log w_1(L\epsilon(L';x)/a_*),\qquad
 Q_d(P;x)=-\log w_1(LD(P;x)/d_*).
\end{aligned}                                                    \tag{1}
$$

The matrix norm in the first defect is the unnormalized Hilbert–Schmidt
norm. With $\mathcal C(A,B)=ABA^{-1}B^{-1}$, the words are

$$
\begin{aligned}
 L_{ij}&=(i,j,-i,-j),\quad 1\le i<j\le4,\\
 P_o&=(1,2,1,3,4,2),\quad rP_o=(2,1,2,3,4,1),\quad L_o=P_o(rP_o)^{-1},\\
 C_w^+&=\mathcal C((1,2),(3,4)),\\
 C_3^+&=\mathcal C((3),(1,2,4)),\quad
 C_4^+=\mathcal C((4),(1,2,3)),\quad C_j^-=rC_j^+\ (j=w,3,4),\\
 H^+&=(1,2,3,4),\qquad H^-=(2,1,3,4).
\end{aligned}                                                     \tag{2}
$$

The actual costs and law are

$$
\begin{aligned}
 S_G=p\sum_x\{&\sum_{i<j}Q_a(L_{ij};x)+\tfrac12Q_a(L_o;x)
 +\tfrac14[Q_a(C_w^+;x)+Q_a(C_w^-;x)]\\
 &+\tfrac12\sum_{j=3,4}[Q_a(C_j^+;x)+Q_a(C_j^-;x)]\},\\
 S_H=p\sum_x\{&\sum_{i=1}^4Q_d((i);x)
 +\tfrac12[Q_d(H^+;x)+Q_d(H^-;x)]\},\\
 W&=e^{-S_G-S_H},\qquad Z=\int W\,d\lambda,\qquad d\mu=Z^{-1}W\,d\lambda.
\end{aligned}                                                     \tag{3}
$$

At a hard zero this is the product of the displayed factors at powers
$252,126,63$. No infinite-cost arithmetic is needed. There is no independent
fifth link.

Use the Pauli matrices in their usual $x,y,z$ order and exactly

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
 =(\sigma_1\otimes I,\sigma_2\otimes I,
   \sigma_3\otimes\sigma_1,\sigma_3\otimes\sigma_2),\quad
 \chi_s=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i=\gamma_i-{1-1/\sqrt5\over4}\sum_{j=1}^4\gamma_j\ (i\le4),
 \qquad v_5=-\sum_{i=1}^4v_i,\\
 T_i z(x)=R(U_{x,i})z(x+e_i),\quad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H_R={61\over40}\chi_s+
 \sum_{i=1}^5\left\{{\chi_s(v_i-I)\over2}T_i+\mathrm{h.c.}\right\},\\
 P_R={1+\operatorname{sign}H_R\over2},\qquad Q_R={1+\chi_s\over2},
 \qquad S_R=1-Q_R .
\end{aligned}                                                     \tag{4}
$$

The representation $R$ in the shifts is the block under consideration. The mass is $139/40$. The singlet has the same free operator and character.
Spin tensors and shifts in (4) act on their respective factors. Below $P,Q,S$
mean their direct sums over the generation, unless a block is specified.

Here are the phase and source conventions being retained. In the following
weak-column formulas, $e_2=(0,1)^t$ is the weak basis vector, distinguished
from the coordinate vector by its domain. On the path $U'_\tau$ below,
let $P_\tau$ be the direct sum of the two charged-block projectors. The
appended sterile projector and its transport are constant. Let $p_0,q_0$
denote the paired volumes at the parallel endpoint, described below. Set

$$
\begin{aligned}
 S(z)=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\quad
 a'_x=(I_3,S(n_x)^{-1}),\quad
 B'=S(n_x)^\dagger B_{xy}S(n_y),\quad z=B'e_2,\\
 U'_\tau(xy)=(A_{xy},\exp(\tau\log S(z))\operatorname{diag}(\det B',1)),
 \quad 0\le\tau\le1,\\
 \dot K_\tau=[\dot P_\tau,P_\tau]K_\tau,\quad K_0=I,\quad
 p_1=(\bigwedge K_1)p_0,\quad
 \sigma=(a')^{-1}\cdot(q_0\otimes p_1^\vee),\quad p_1^\vee(p_1)=1.
\end{aligned}                                                     \tag{5}
$$

The logarithm is principal, and the dual is complex linear. The Hermitian
inner product is linear in its second slot. More explicitly,
there the residual group is
$H_2=\{(A,\operatorname{diag}((\det A)^{-1},1))\}$.
Writing $F_0=V\oplus(\det V)^{-1}$, the matter antiunitary exchanges
$F_0^*,F_0\wedge e_2$ by Hermitian duality, conjugates the dual singlet, and
on $\Lambda^2F_0$ uses
$u\wedge j_2z=\langle z,u\rangle\Omega_0$, where $\Omega_0$ is the ordered unit volume.
Tensoring the matter antiunitary with $j_s=\gamma_2\gamma_4\mathrm{conj}$
defines $\mathcal J$, with $\mathcal J^2=-I$. Wedges of paired orthonormal bases
$u_1,\mathcal Ju_1,\ldots$ define $p_0,q_0$. Wedge the two charged
blocks in the order $D^*,\Lambda^2D$, use ordinary tensor products of lines,
and append the fixed free paired singlet volume last; $\det0=\mathbb C$.
Let $A$ be a field-direction derivative and $\rho$ the site action on the
charged spinors. The retained connection is

$$
\begin{aligned}
i j(A)=-\operatorname{Tr}(P_1E(A))
 -\int_0^1\operatorname{Tr}(P_\tau[\dot P_\tau,A P_\tau])\,d\tau,
 \quad E=\mathcal F^\dagger d\mathcal F,
 \quad\mathcal F=\rho((a')^{-1}).
\end{aligned}
\tag{6}
$$

This is the prescribed phase connection [1, §3.2; 2, §§1–4].

In orthonormal frames $p_F,q_F$ for $\operatorname{im}P,\operatorname{im}Q$,
respectively, use independent odd coordinates $c,\bar c$
and actual readouts

$$
\begin{aligned}
\psi=p_Fc,\quad\bar\psi=\bar c q_F^\dagger,\quad
 q=S\psi,\quad\bar q=\bar\psi Q,\quad
 D_F=2q_F^\dagger p_F.
\end{aligned}
\tag{7}
$$

Let $n_P=\operatorname{rank}P$ and
$m=\operatorname{rank}Q=32N=419904$. Put
$e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$. The functional is

$$
\begin{aligned}
\mathcal I_u(T)={e_F\over\sigma(u)}
 [c_1\cdots c_{n_P}\bar c_1\cdots\bar c_m]
 e^{-\bar cD_Fc}
 T(u,Sp_Fc,\bar c q_F^\dagger),\qquad
 \mathcal I(T)=\int\mathcal I_u(T)\,d\mu(u).
\end{aligned}
\tag{8}
$$

This also fixes every source coefficient. With all odd coordinates ordered
as $\zeta=(c,\bar c)$, the coefficient of increasing left sources $s_I$
in $\exp(\sum s_i\zeta_i)$ is, before the line factor,

$$
\begin{aligned}
(-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\zeta_{I^c}^{\uparrow}]e^{-\bar cD_Fc}.
\end{aligned}
\tag{9}
$$

Moving the sources left supplies the first sign and restoring the two
increasing lists supplies the second. Thus (8) uses the original exterior
product and source signs, not an ordered-history product.

The half-algebras $\mathcal A_\pm$ are the images of these readouts on the strict halves with
all bounded Borel closed-half bosonic coefficients, multiplied in a single
exterior algebra in each fibre. Rows and columns are independent odd variables;
the full projector is used before restricting the sites of the readouts. Equality is almost
everywhere after substitution. The argument also covers continuous
coefficients with pointwise equality on the support.

The constant matrix $C$ acts on the four-spin factor. The spin class and the
cover exchange tested in the theorem are exactly

$$
\begin{aligned}
C^\dagger=C,\quad C^2=I,\quad C\chi_sC=-\chi_s,\quad
 Cv_iC=-v_{r(i)}\ (1\le i\le5),\quad r(5)=5,
\end{aligned}
$$

$$
\begin{aligned}
\Theta_Cf=\overline{f\circ r},\qquad
 \Theta_Cq(x)=(\bar q(rx)C)^t,\qquad
 \Theta_C\bar q(x)=(Cq(rx))^t.
\end{aligned}
$$

The exchange is conjugate-linear and reverses products. Representative signs
are induced by this cover formula and the same real character, not assigned
independently at coordinate wraps.

::: {.theorem #thm-ou-apph-native-skew-weyl-reflection status="written-proof" proof="pf-ou-apph-native-skew-weyl-reflection" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem, equations (10)-(11)" request="https://github.com/the-omega-institute/trureturing-requests/issues/4519"}
**Theorem.** For every $r_x>0$, each stipulated constant geometric spin
exchange descends to these actual half-algebras, interchanges them, preserves
parity, and squares to the identity. There exist one continuous real
nonnegative positive-half coefficient $f$ and a nonzero sterile polynomial
$F$ of fermion degree two such that, for every such exchange,

$$
\begin{aligned}
\operatorname{Re}\mathcal I((\Theta_C(fF))fF)<0.
\end{aligned}
\tag{10}
$$

The same $f,F$ work for the whole spin class. In fact, for an exact real
number $d<0$,

$$
\begin{aligned}
\mathcal I((\Theta_C(fF))fF)=d\,\mathcal I((\Theta_Cf)f),
 \qquad \operatorname{Re}\mathcal I((\Theta_Cf)f)>0.
\end{aligned}
\tag{11}
$$

Consequently even a common nonzero rescaling of the functional cannot make
all its even reflected diagonals nonnegative real.

:::

::: {.proof #pf-ou-apph-native-skew-weyl-reflection}

## 2. Support, spectral gaps, and the spin class {#sec-ou-apph-native-skew-weyl-support}

The support and gap results of [1, §§3–4] apply to (1)–(5) with exactly $M=9$, the stated real deck signs, the powers $252,126,63$, and arbitrary positive radii. In the present notation they give the following facts:

* $0<Z<1$, $W$ is continuous, $W>0$ precisely on the simultaneous
  strict-cutoff set $\Omega$, and $\operatorname{supp}\mu=\overline\Omega$.
* On that support, primitive plaquettes give
  $\|[T_i,T_j]\|\le a_*$, the original kernels have gap $>c_*/2$, and
  the entire original alignment path has gap $>c_*/4$ with transported
  columns separated from the antipode. Projectors and (5) are consequently
  smooth locally on a neighborhood of every support point.
* Reflection preserves $\lambda,W,\mu$ and the support. These statements
  include attainable cutoff boundaries and all zeros of the weight.

These are bosonic/gap/phase facts, not a fermionic reflection theorem. Their
hypotheses are unchanged here. The strict gaps also make (8) coefficientwise
bounded and integrable: on finitely many local frame charts of the compact
support, $\|D_F\|\le2$, the line factor is unit modulus and the Grassmann
expansion is finite. Ranks are locally constant; no equality of ranks is
assumed away from the neighborhood later used.

Let

$$
\begin{aligned}
C_0={\gamma_1-\gamma_2\over\sqrt2}={v_1-v_2\over\sqrt2}.
\end{aligned}
$$

Clifford multiplication shows $C_0^\dagger=C_0$, $C_0^2=I$,
$C_0\chi_sC_0=-\chi_s$, and
$C_0v_iC_0=-v_{r(i)}$, including $i=5$. Conversely, if $C$ has the
required properties, $CC_0$ commutes with all $v_i$, hence with all four
$\gamma_i$. Their sixteen Clifford products span the full $4\times4$
matrix algebra (their traces give the usual orthogonal Clifford basis), so
its commutant is scalar. Hermiticity then gives

$$
\begin{aligned}
C\in\{C_0,-C_0\}.
\end{aligned}
\tag{12}
$$

The two reflections agree on even degree. Choose any orthonormal frame $E_-$
for $S$ on spin and put $E_+=C_0E_-$ for $Q$. Write
$q_a^-=(E_-^\dagger q)_a$ and $\bar q_a^+=(\bar qE_+)_a$. In these reduced
spin coordinates the cover reflection for $C_0$ is simply
$q_a^-(x)\mapsto\bar q_a^+(rx)$,
$\bar q_a^+(x)\mapsto q_a^-(rx)$, conjugate-linearly and reversing order.
For $-C_0$ both generator images acquire a minus.

Deck descent at this preliminary level is exact: $r(9w)=9w$,
$r(9v)=-9v$, and the other generators are fixed. Thus
$\chi(r\gamma)=\chi(\gamma)=\overline{\chi(\gamma)}$. Rows have the
same real dual character. Applying the exchange twice gives $C^\dagger C=I$.
What remains is descent through the actual projected readout relations; this
requires the next argument.

## 3. Independence of the joint strict-half readouts {#sec-ou-apph-native-skew-weyl-readouts}

We prove, uniformly on the entire support, the assertion

$$
\begin{aligned}
Pw=0,\quad Sw=w,\quad w|_{t=0,9}=0
                         \quad\Longrightarrow\quad w=0.
\end{aligned}
\tag{13}
$$

It applies to the direct sum including the singlet. All estimates below use
the original full projector. There is no half-compressed projector.

Write $a=a_*$, $g_0=c_*/2$, and define

$$
\begin{aligned}
A_i={T_i-T_i^\dagger\over2i},\quad
 B_i={T_i+T_i^\dagger\over2},\quad
 D_b={61\over40}-\sum_{i=1}^5B_i,\quad F_b=\sum_{i=1}^5v_iA_i.
\end{aligned}
$$

Then $H=\chi_s(D_b+iF_b)$ and
$H^2=D_b^2+F_b^2+i[D_b,F_b]$. The first two terms preserve chirality.
Commuting a coordinate step past the ordered fifth step costs at most $3a$,
by replacing its three other coordinate factors successively. Adjoints give
the same bound. Consequently

$$
\begin{aligned}
\|QH^2S\|\le(12+8\cdot3)a=36a.
\end{aligned}
\tag{14}
$$

Indeed $\|v_i\|<1$, the twelve distinct coordinate pairs cost $a$, the
eight ordered pairs involving 5 cost $3a$, and the same-index commutators
vanish.

Put $Y=Q|H|S$, $D_+=Q|H|Q$, $D_-=S|H|S$, with each compression
restricted to its range. The last two are at least $g_0I$ and
$D_+Y+YD_-=QH^2S$. Differentiating $e^{-zD_+}Ye^{-zD_-}$ and integrating
from zero to infinity gives

$$
\begin{aligned}
Y=\int_0^\infty e^{-zD_+}(QH^2S)e^{-zD_-}\,dz,
 \qquad \|Y\|\le18a/g_0.
\end{aligned}
$$

For the first two conditions in (13), $Hw=-|H|w$ and $QHw=iF_bw$.
It follows that

$$
\begin{aligned}
\|F_bw\|\le {3\over4J}\|w\|.
\end{aligned}
\tag{15}
$$

Use the finite centered sine window

$$
\begin{aligned}
d_J(j)=(J+1)^{-1/2}\sin{\pi(j+J+1)\over2J+2}
 \quad(-J\le j\le J),\qquad \omega(n)=\prod_{i=1}^4d_J(n_i),
\end{aligned}
$$

zero outside its indicated range. For probability Haar measure on an
auxiliary angle torus, put

$$
\begin{aligned}
(\mathcal Vw)(\theta)=\sum_n\omega(n)e^{-in\cdot\theta}T^nw,
 \qquad T^n=T_1^{n_1}\cdots T_4^{n_4},
\end{aligned}
$$

and define

$$
\begin{aligned}
f_\theta=\sum_{i=1}^5v_i\sin\theta_i,\qquad
 \theta_5=-\theta_1-\theta_2-\theta_3-\theta_4.
\end{aligned}
\tag{16}
$$

Orthogonality of distinct integer angle characters makes $\mathcal V$
isometric even when distinct integer shifts reach the same lattice site.
The window has norm one, and its first difference has norm
$2\sin(\pi/(4J+4))\le\pi/(2J+2)$. For multiplication by $e^{i\theta_i}$,
the corresponding shift error is at most

$$
\begin{aligned}
e_i={\pi\over2J+2}+(4-i)Ja.
\end{aligned}
$$

To see this, the coefficient at $n$ is
$\omega(n)(T^nT_i-T^{n+e_i})+ (\omega(n)-\omega(n+e_i))T^{n+e_i}$;
in the first term at most $(4-i)J$ coordinate factors are commuted. Here
$e_i$ inside a multi-index denotes the coordinate unit vector; the scalar
error is the displayed $e_i$. Character orthogonality and the triangle
inequality give the bound. Adjoint errors are equal, and replacement of the
four factors in the fifth step costs $\sum_{i=1}^4e_i$. Equations (15)–(16)
therefore imply

$$
\begin{aligned}
\|f_\theta\mathcal Vw\|_2
 \le\left({3\over4J}+{4\pi\over J+1}+12Ja\right)\|w\|
 <{49c_*\over128}\|w\|.
\end{aligned}
\tag{17}
$$

The last inequality uses $J\ge32\pi/c_*$, $\pi>3$, and $12Ja=c_*/4$.

The following separation argument uses the skew geometry. On every
nine-point angle orbit

$$
\begin{aligned}
(\theta_1+2\pi l/9,\theta_2-2\pi l/9,\theta_3,\theta_4),
 \qquad 0\le l<9,
\end{aligned}
\tag{18}
$$

at most one point has $|f_\theta|\le\delta$, where $\delta=1/400$ and
$f_\theta^2=|f_\theta|^2I$. Put $\overline s=\frac15\sum_{i=1}^5\sin\theta_i$.
The five-vector Gram matrix gives
$|f_\theta|^2=\sum_i(\sin\theta_i-\overline s)^2$.
Suppose two points were small. Choose their separation as $2\kappa$,
$\kappa=\pi j/9$, $1\le j\le4$. The moving angles have midpoints
$\mu_1,\mu_2$, with opposite increments. The other three sines are
unchanged. If their mean is $m_3$, the Cauchy–Schwarz inequality for a
zero-sum contrast gives, at either point,

$$
\begin{aligned}
|\sin\theta_i-m_3|\le2\delta/\sqrt3\quad(i=1,2).
\end{aligned}
$$

Thus $|\cos\mu_i|\le2\delta/(\sqrt3\sin\kappa)<9/1000 <\sin(1/100)$, using $\sin(\pi/9)>1/3$ and $\sqrt3>5/3$.
Each midpoint is within $1/100$ of an odd multiple of $\pi/2$.
For any unchanged sine, its difference from the average of the two values
of the first moving sine is at most $\sqrt2\delta$. Its difference from a signed
$\cos\kappa$ is consequently less than
$\sqrt2/400+1/20000<1/250$.
On this interval the inverse sine has derivative less than 4: indeed
$\cos(\pi/9)<19/20$ and $19/20+1/250<\sqrt{15}/4$.
Choosing the branch with the same cosine sign puts each unchanged angle within $1/50$ of
an angle of the form odd $\pi/2$ plus or minus $\kappa$.
The two moving angles have this form to error $1/100$.

The sum of the five comparison angles is
an odd multiple of $\pi/2$ plus an odd multiple of $\pi j/9$. Its distance
from $2\pi\mathbb Z$ is at least $\pi/18$: after multiplication by
$18/\pi$ its numerator is odd. The actual five angles sum to zero modulo
$2\pi$, while their total error is less than
$2/100+3/50=2/25<\pi/18$, a contradiction. The elementary trigonometric
bounds used here follow, for example, from
$31/10<\pi<22/7$, $\sin x\ge x-x^3/6$, and
$\cos x\le1-x^2/2+x^4/24$ on this interval. The proof includes equality
at the threshold $|f_\theta|\le\delta$.

Finally let
$W_l(x)=(\mathcal Vw)(\theta_1+\pi l/9,\theta_2-\pi l/9,\theta_3,\theta_4)(x)$,
$0\le l<18$. If $w$ vanishes on both seams, finite character summation
selects shifts with endpoint on each seam and gives, at $t=t(x)$,

$$
\begin{aligned}
\sum_l e^{-i\pi lt/9}W_l(x)=0,\qquad
 \sum_l(-1)^l e^{-i\pi lt/9}W_l(x)=0.
\end{aligned}
\tag{19}
$$

In fact $T^nw(x)$ reads $w$ at $t+n_1-n_2$; transport and any deck
sign do not change its zero value there. Adding and subtracting (19) gives
separate zero sums on the even and odd nine-point orbits. Each has at most
one point satisfying $|f_\theta|\le\delta$ by (18). In a zero sum of nine vectors with unit-modulus
coefficients, the squared norm of any one vector is at most eight times the
sum of the others. At least one ninth of the total squared norm therefore
lies off a possible small point. Sum over sites and both orbits and integrate
over the auxiliary angles. Translation invariance counts each integral
eighteen times, yielding

$$
\begin{aligned}
\|f_\theta\mathcal Vw\|_2\ge{\delta\over3}\|\mathcal Vw\|_2
 ={1\over1200}\|w\|.
\end{aligned}
$$

This contradicts (17), since $49/128000<1/1200$, unless $w=0$.
This proves (13).

The adjoint of the map from $\operatorname{im}P$ to the $S$ components
on all sixteen strict layers extends a test vector by zero on the seams and
applies $P$. By (13) it is injective. The readout map is therefore onto.
The $Q$ row coordinates are independent sitewise and use independent odd
variables. Thus all reduced column and row readouts on the two strict halves
together are linearly independent in every fibre. Their exterior monomials
are independent in every degree: extend them to a linear coordinate basis.

A polynomial relation now says precisely that its finitely many scalar
coefficients vanish after pullback to the support, pointwise or almost
everywhere in the respective convention. Reflection preserves these scalar
relations because it preserves the measure and support. It preserves the
redundant spin equations since $CS=QC$. Hence the cover exchange really
descends, maps the actual halves onto one another, and squares to one. This
does not assert any covariance of the ordered kernel under $r$.

For completeness, if reduced readout generators obey
$\Theta\theta=M\theta'$, their independent left sources transform by
$\Theta s=-M^{-t}s'$, conjugate-linearly. Reversal sends $s_i\theta_i$
to $(\Theta\theta_i)(\Theta s_i)$; putting the source back on the left
cancels the minus. The source pairing is consequently preserved. The reverse
matrix is $\bar M^{-1}$, so this source rule also squares to one. It applies
to (9) after pullback and defines no exchange on hidden full-frame coordinates.

## 4. The exact free sterile determinant {#sec-ou-apph-native-skew-weyl-determinant}

Use representatives

$$
\begin{aligned}
x=(t+j,j,k,l),\quad 0\le t<18,\quad 0\le j,k,l<9.
\end{aligned}
$$

The independent periods in these coordinates are $(18,0,0,0)$, with sign
$-1$, and three length-nine spatial periods with sign $+1$. Indeed
$18e_1=9w+9v$, so the first sign is $-1$. Reflection on the cover sends
$(t,j,k,l)$ to $(-t,j+t,k,l)$. For $1\le t\le17$, reduction to these
representatives gives exactly one antiperiodic minus, irrespective of $j$.
At $t=0$ the sign is plus; at $t=9$ it is minus. Thus both seams and the
normal antiperiodicity are accounted for, although seam fermions are unobserved.

Let $L_s=9^3=729$; the subscript $\nu$ will denote the sterile singlet.
Define the spatial-zero sterile readouts

$$
\begin{aligned}
r_a(t)=L_s^{-1/2}\sum_{j,k,l}(E_-^\dagger q_\nu(t+j,j,k,l))_a,
 \quad
 \bar r_a(t)=L_s^{-1/2}\sum_{j,k,l}(\bar q_\nu(t+j,j,k,l)E_+)_a.
\end{aligned}
$$

Here $a=1,2$ is a reduced spin index. Consequently

$$
\begin{aligned}
\Theta_{C_0}r_a(t)=-\bar r_a(18-t),\qquad 1\le t\le8.
\end{aligned}
\tag{20}
$$

For $-C_0$ the right side has the opposite sign.

In this spatial sector the four angles are
$(\tau,-\tau,0,0)$, and the fifth is zero, with

$$
\begin{aligned}
\tau\in\mathcal T=\{(2j+1)\pi/18:0\le j<18\}.
\end{aligned}
$$

Write $a_0=59/40$, $c=\cos\tau$, and let $h$ denote the positive square root.
The original symbol is

$$
\begin{aligned}
b=-a_0-2c,\quad f=\sqrt2 C_0\sin\tau,\quad
 h^2=b^2+2\sin^2\tau
       =2c^2+{59\over10}c+{6681\over1600}.
\end{aligned}
\tag{21}
$$

At these frequencies $\sin\tau\ne0$, so $h+b>0$. In fact the sterile
kinetic map is invertible at every spatial frequency, as proved in the next section.
Use the unitary time Fourier transform with column factor
$18^{-1/2}e^{-i\tau t}$ and the opposite sign for rows, after the spatial
transform already specified. Use its positive-chirality coordinates
$X=E_+^\dagger\widehat\psi_\nu$ and $\bar X=\widehat{\bar\psi}_\nu E_+$.
In these sterile coordinates, the lower row of $H\psi=h\psi$ and the sterile
density give

$$
\begin{aligned}
\widehat q^-_\nu={-iE_-^\dagger fE_+\over h+b}X,
 \qquad e^{-\bar cD_Fc}=e^{2\sum X_i\bar X_i}.
\end{aligned}
\tag{22}
$$

As an algebraic abbreviation only, let $\omega_\nu$ be sterile top
extraction divided by its own explicitly nonzero top coefficient. Then
$\omega_\nu(X_i\bar X_j)=\delta_{ij}/2$,
$\omega_\nu(\bar X_jX_i)=-\delta_{ij}/2$. This follows directly by deleting
the corresponding factor in $\prod_i(1+2X_i\bar X_i)$. There are $2N=26244$
sterile pairs, so its top coefficient in all-columns/all-rows order is
$(-1)^{26244\cdot26243/2}2^{26244}=2^{26244}>0$. This is not a division
by a charged or coupled vacuum. Equivalently every formula below can be
multiplied by that fixed nonzero sterile coefficient.

From (20)–(22), with $u,v\in\{1,3\}$,

$$
\begin{aligned}
\omega_\nu((\Theta_{C_0}r_a(u))r_b(v))
       =\delta_{ab}\,\kappa_{u+v},\qquad
 \kappa_n=-{g_n\over\sqrt2},\quad
 g_n={1\over18}\sum_{\tau\in\mathcal T}
           {\sin(n\tau)\sin\tau\over h+b}.
\end{aligned}
\tag{23}
$$

Here the row-first contraction contributes a minus, the deck reflection in
(20) contributes a minus, and $e^{-18i\tau}=-1$ is retained in the
Fourier covariance. More explicitly the column-row covariance at displacement
$z$ is
$-i\sqrt2\,\sum e^{i\tau z}\sin\tau/[36(h+b)]$.
At $z=u+v-18$ it is
$i\sqrt2\sum e^{i\tau(u+v)}\sin\tau/[36(h+b)]$, which equals
$-g_{u+v}/\sqrt2$. This verifies every sign in (23).

Take

$$
\begin{aligned}
F=r_1(1)r_1(3).
\end{aligned}
\tag{24}
$$

It is a sterile, hence gauge-invariant, even polynomial on the strict positive
half. Its two linear factors are independent by (13) and the readout-surjectivity argument. Reflection reverses their
order. Direct four-variable extraction gives

$$
\begin{aligned}
\omega_\nu((\Theta_C F)F)
 =\kappa_2\kappa_6-\kappa_4^2
 ={1\over2}(g_2g_6-g_4^2)=:d.
\end{aligned}
\tag{25}
$$

For example the reflected order is row-at-3, row-at-1, column-at-1,
column-at-3. The direct matching gives the positive diagonal product and the
exchanged matching its negative. For $-C_0$ both reflected generators change
sign, leaving (25) unchanged.

We prove $d<0$ exactly. For a function of $c=\cos\tau$ write angle brackets
for its average over $\mathcal T$, and put
$h_n=\langle h(c)\cos(n\tau)\rangle$. Finite character orthogonality and
$h^2-b^2=2\sin^2\tau$ give

$$
\begin{aligned}
 g_n&=\tfrac12\langle(h+a_0+2c)
                       {\sin(n\tau)\over\sin\tau}\rangle,\\
 g_2&=1+h_1,\qquad g_4=g_2+h_3,\qquad g_6=g_2+h_3+h_5.
 \end{aligned}                                                    \tag{26}
$$

The last two identities use
$\sin((n+2)\tau)/\sin\tau-\sin(n\tau)/\sin\tau =2\cos((n+1)\tau)$; all constant and $c$ terms at frequencies 3 and 5
have zero average.

Set

$$
\begin{aligned}
A={118-\sqrt{562}\over80},\qquad B={118+\sqrt{562}\over80}.
\end{aligned}
$$

Then $1<A<B$, $(A+B)/2=a_0$, and
$h(c)=\sqrt2\sqrt{(c+A)(c+B)}$. For $-1\le c\le1$,

$$
\begin{aligned}
h(c)=\sqrt2(c+a_0)-{\sqrt2\over\pi}
       \int_A^B{\sqrt{(\rho-A)(B-\rho)}\over c+\rho}\,d\rho.
\end{aligned}
\tag{27}
$$

One elementary derivation puts $\rho=a_0+d_0\cos\theta$,
$d_0=(B-A)/2$. The integral without its prefactor is
$d_0^2\int_0^\pi\sin^2\theta/(c+a_0+d_0\cos\theta)\,d\theta$.
Using
$\int_0^\pi (z+d_0\cos\theta)^{-1}d\theta =\pi/\sqrt{z^2-d_0^2}$, obtained by $y=\tan(\theta/2)$, and dividing
$\cos^2\theta$ by its denominator evaluates it as
$\pi(z-\sqrt{z^2-d_0^2})$, with $z=c+a_0>d_0$. This is (27).

For $\rho>1$, put $q=\rho-\sqrt{\rho^2-1}\in(0,1)$. The Poisson series

$$
\begin{aligned}
{1\over\rho+\cos\tau}
 ={1\over\sqrt{\rho^2-1}}
       \sum_{m\in\mathbb Z}(-q)^{|m|}e^{im\tau}
\end{aligned}
$$

is absolutely convergent. Since
$\langle e^{im\tau}\rangle=0$ unless $18\mid m$, in which case it is
$(-1)^{m/18}$, its exact finite-frequency coefficients for $1\le n<18$
are

$$
\begin{aligned}
R_n(\rho):=\left\langle{\cos(n\tau)\over\rho+\cos\tau}\right\rangle
 ={(-1)^n(q^n-q^{18-n})\over
                \sqrt{\rho^2-1}(1+q^{18})}.
\end{aligned}
\tag{28}
$$

This follows by summing aliases $m=18k-n$; the antiperiodic alias has its
minus, not a periodic plus. For $n=1,3,5$, $R_n<0$, and

$$
\begin{aligned}
q^3-q^{15}-(q^5-q^{13})=(1-q^2)(q^3+q^{13})>0.
\end{aligned}
$$

The density in (27) is positive on $A<\rho<B$. Hence (27)–(28) imply

$$
\begin{aligned}
h_1>0,\qquad h_3>h_5>0.
\end{aligned}
\tag{29}
$$

For $h_1$, the linear term contributes $\sqrt2/2>0$; for $h_3,h_5$
it contributes zero. These are strict positive integrals on a nonempty
interval, not numerical signs. Substitution in (26) now gives

$$
\begin{aligned}
g_2g_6-g_4^2=g_2(h_5-h_3)-h_3^2<0,\qquad d<0.
\end{aligned}
\tag{30}
$$

The endpoints $A,B$ cause no singularity: $A>1$, and the numerator density
vanishes there. The Poisson series is uniformly absolutely convergent for
$\rho\in[A,B]$, justifying the averages and integration in (27)–(29).

## 5. A nonzero scalar with the prescribed phase and full integration {#sec-ou-apph-native-skew-weyl-integration}

Let $u_0$ be identity links and $n_x=e_2$ at every site. Every word defect
in (1)–(3) vanishes, so $W(u_0)=1$ and $u_0\in\Omega$. We first prove
nonvanishing and the sign of the *fibre* vacuum there, without assuming
anything about the coupled vacuum integral.

The commuting free shifts have the angles of the stated deck character. On
each momentum block $H=\chi_s(b+if)$, $H^2=h^2I$, with two eigenvalues of
each sign. Compressing $\{H,\chi_s\}=2bI$ to its positive subspace gives
$PQP=(1+b/h)P/2$. Thus projection $Q:\operatorname{im}P\to\operatorname{im}Q$
fails to be bijective only if $f=0$ and $b<0$.

At $f=0$, all five sines agree. Choose their common principal angle
$\alpha\in[-\pi/2,\pi/2]$; every angle is $\alpha$ or $\pi-\alpha$
modulo $2\pi$. If $j$ cosines are negative, $b<0$ requires
$(5-2j)\cos\alpha>61/40$, forcing $j=0,1$. For $j=1$, closure gives
$3\alpha+\pi=0\pmod{2\pi}$, so $\alpha=\pm\pi/3$; its cosine sum is
$3/2<61/40$, a contradiction. For $j=0$, all angles equal $\alpha$
and closure gives $\alpha=0,\pm2\pi/5$. In particular
$e^{9i(\theta_1-\theta_2)}=1$, contradicting $\chi_v=-1$.
The cases of zero cosine cannot give $b<0$. Therefore $h+b>0$ at all
free frequencies and $Q$ is bijective on the entire positive space. This
also proves the sterile invertibility used in (22), at every spatial momentum.

At $u_0$, $a'=I$, the alignment path is constant and $K_1=I$. Hence in
the prescribed paired frames $e_F=\sigma(u_0)$, not its modulus. Projection
$Q|_P$ commutes with the endpoint antiunitary $\mathcal J$. Its polar
positive factor has strictly positive determinant. Its unitary factor takes
paired bases to paired bases and has determinant one: nonreal eigenvalues
pair by conjugation and real eigenspaces have even dimension. Thus

$$
\begin{aligned}
\mathcal D(u_0):={e_F\over\sigma(u_0)}\det(q_F^\dagger p_F)>0.
\end{aligned}
\tag{31}
$$

This includes the fixed free paired sterile volume. The total rank is
$n_P=m=32N$ there. Because $m$ is a multiple of four, extraction in the
all-columns-then-all-rows order has vacuum sign
$(-1)^{m(m-1)/2}=+1$: each term
$-\bar c_i(D_F)_{ij}c_j$ is $c_j\bar c_i(D_F)_{ij}$, and grouping the pairs
produces precisely that sign. Define on the support

$$
\begin{aligned}
\mathcal D(u)=
 \begin{cases}
 (e_F/\sigma(u))\det(q_F^\dagger p_F),&n_P=m,\\
 0,&n_P\ne m.
 \end{cases}
 \qquad \mathcal I_u(1)=2^m\mathcal D(u).
\end{aligned}
\tag{32}
$$

This is frame independent. Under $p_F\mapsto p_FA$, $q_F\mapsto q_FB$,
the determinant changes by $\det A/\det B$, and $e_F$ by its reciprocal.
The same cancellation applies to inserted coefficients in (8). At unequal
ranks a bilinear density cannot saturate the vacuum, proving the zero in
(32), rather than dividing through it. Near $u_0$, ranks stay equal and
(5), (7), (32) are continuous. There is consequently an open neighborhood
$\mathcal U\subset\Omega$ of $u_0$ such that

$$
\begin{aligned}
\operatorname{Re}\mathcal D(u)>\mathcal D(u_0)/2>0
                       \quad(u\in\mathcal U).
\end{aligned}
\tag{33}
$$

This statement uses the full complex Kato/linear-dual section at each $u$.
It does not make the phase constant on $\mathcal U$.

Every primitive edge changes $t$ by $+1,-1,0$; none joins the two strict
halves. Thus every primitive bosonic variable belongs to at least one closed
half. The only shared ones are seam directions and tangential 3,4 links.
Use any reflection-invariant maximum metric on the finitely many primitive
matrices and directions. Let $y_+(u)$ be the tuple of closed-positive-half
bosonic data and let $\mathscr V_+$ denote its list of primitive variables. In the positive
half choose the continuous bump

$$
\begin{aligned}
f(y_+)=\prod_{z\in\mathscr V_+}
             (1-\operatorname{dist}(z,z_0)/\varepsilon)_+ .
\end{aligned}
\tag{34}
$$

Here $z_0$ is the corresponding identity link or $e_2$, and all distances
are ordinary matrix or vector distances. A sufficiently small *fixed*
$\varepsilon>0$ ensures that
$f(y_+(u))f(y_+(ru))\ne0$ implies $u\in\mathcal U$, because the two
closed-half lists cover all primitive variables. The product is strictly
positive on an open neighborhood of $u_0$, where $W>0$.
The coefficient $f$ need not be gauge invariant; it belongs to the full
closed-half coefficient algebra. The theorem concerns that full even algebra
and makes no assertion of failure on its smaller gauge-invariant even algebra.

Consequently the exact scalar

$$
\begin{aligned}
J_f:=\mathcal I((\Theta f)f)
 ={2^m\over Z}\int f(y_+(ru))f(y_+(u))W(u)\mathcal D(u)\,d\lambda(u)
 \qquad \operatorname{Re}J_f>0.
\end{aligned}
\tag{35}
$$

All factors outside $\mathcal D$ are nonnegative, (33) applies wherever
they are nonzero, and the integrand has strictly positive real part on a
nonempty product-open set. Haar and round probabilities have full support,
so this set has positive measure. Both $Z>0$ and the strictness in (35)
are thus justified without a fermionic normalization.

In particular (35) is a full integral, not a conditional or fixed-background
value. Writing the variables as shared seams $b$, positive interiors
$z_+$, negative interiors $z_-$, its measure is exactly
$d\lambda_0(b)d\lambda_+(z_+)d\lambda_-(z_-)$. A shared variable appears
in both coefficients in (35), but its measure appears only once. There is no
omitted crossing-link measure; no such primitive link exists. All seam and
other fermion coordinates are already saturated or integrated by the single
full coefficient extraction (8).

Finally, for every even sterile insertion $T$, exact block extraction gives

$$
\begin{aligned}
\mathcal I_u(T)=2^m\mathcal D(u)\,
                                              \omega_\nu(T).
\end{aligned}
\tag{36}
$$

Here the singlet is independent of all bosonic variables and the charged
phase remains in $\mathcal D(u)$. The sterile row rank is $2N=26244$, the
charged row rank $30N=393660$, both multiples of four. Moving sterile
columns past charged rows therefore has sign $+1$. The individual charged
row ranks $10N,20N$ are also even, so moving their column blocks past the
preceding row block introduces no further sign. The densities are even,
block diagonal, and ordinary tensor line products use the prescribed order.
If the charged vacuum cannot be saturated, both sides of (36) are zero.
Otherwise its top coefficient factors and the nonzero sterile top
coefficient cancels inside the abbreviation $\omega_\nu$. Thus (36)
requires no charged inverse and no division by $\mathcal D(u)$ or $J_f$.
The sterile pair contractions (22)–(25) retain the signs in the
original all-columns/all-rows extraction.

Apply (36) to $(\Theta_CF)F$, whose constant sterile value is $d<0$ by
(25)–(30), and then integrate with (34). This proves (11), and (35) gives
(10). Both $f$ and $fF$ survive the actual almost-everywhere quotient,
as their reflected integrals are nonzero. Since their diagonals are nonzero
opposite real multiples, no nonzero common scalar can place both in $[0,\infty)$. This completes the theorem.

:::

## 6. Boundaries, related results, and reconstruction scope {#sec-ou-apph-native-skew-weyl-scope}

The descent argument holds on all of $\operatorname{supp}\mu$, including attainable hard-cutoff boundaries, by the strict gap and closed commutator bounds of [1, §4]. Weight-zero configurations contribute zero; the support is $\overline\Omega$, without an identification with every simultaneous weak-cutoff configuration. The nonzero integral uses an open subset of the original positive-density set with its exact weight at $p=252$. Identity links establish (31), after which a fixed open neighborhood of independent primitive fluctuations is integrated. There is no conditioning on flat fields and no replacement of the weight. No power, volume, spacing, concentration, thermodynamic, or continuum limit is taken. All radii may be independently prescribed and positive: the model, path, and readouts use the full unit directions, and the rescaled reflection of $\phi$ is exactly reflection of $n$.

The coefficient convention and the strategy of proving independence before reflection also occur in *Fixed-chirality reflection for the five-step Weyl fields* [3, §§1–3]. Its thermal five-layer separation, complex-ratio witness, and hidden-variable completion are not dependencies of this proof. Here (18)–(19), (21)–(30), and (33)–(35) supply the skew-torus separation, determinant sign, and full integration. The determinant-line conventions are those of *Exponential locality of the Higgs measure current on the five-step Weyl determinant line* [2, §§1–4]; their applicability on these skew tori follows from [1, §3], rather than from a rectangular locality conclusion.

Kikukawa and Usui's *Reflection Positivity of Free Overlap Fermions* [5, §§II–IV] concerns the standard four-axis free overlap with Wilson mass $0<m\le1$, link reflection, and its specified normalization. It supplies no positivity statement for (21). Lu and Shao's *On reflection positivity of lattice chiral fermions* [6, §3.2, (3.11)–(3.22)] distinguishes the full projected algebra from the restricted readouts used here. Its full-field topological obstruction proves neither (13) nor (30). The shared-seam nilpotent and continuous full-field obstruction in *Reflection obstructions for five-step Weyl fields on closed half-lattices* [4, §§1, 5–6] concern a different algebra: seam fermions are absent from the present observables.

For the problem of constructing an interacting chiral lattice measure [7, Open Problem 2], the consequence is precise. A native bosonic principal geometry and a positive bosonic reflection law do not give mixed reflection positivity for the retained ordered-five-step Weyl source law under the entire stipulated class of geometric constant spin exchanges. The declared bosonic family contains the member treated here. This leaves other fermionic models and reflection prescriptions undecided. Dynamical selection of three generations, action, vacuum, and scales; mirror decoupling; a positive interacting chiral continuum measure; continuum and Lorentzian reconstruction; gravity; and flavor remain open. The Riemann hypothesis is unused. The four-question common-action objective still has model-level constructions for all four questions and first-principles completion for none [7, §15.1].

## 7. References {#sec-ou-apph-native-skew-weyl-references}

1. *A finite gauge–Higgs law with native principal geometry and reflection positivity*, §§1–4 and §6, especially (8), (12)–(18), and (25)–(27). [Commit-pinned source](https://github.com/the-omega-institute/trureturing-books/blob/bc4627e37a86e9c169b37a9bafe687c7298e458a/books/omega-unification/en/appendix-h-native-metric-positive-law.md).
2. *Exponential locality of the Higgs measure current on the five-step Weyl determinant line*, §§1–4, especially (2)–(6), for the prescribed phase conventions. [Commit-pinned source](https://github.com/the-omega-institute/trureturing-books/blob/6b51b9d9003aeb6e84fd4e8c44a5deb084c101f2/books/omega-unification/en/appendix-h-native-higgs-current-locality.md).
3. *Fixed-chirality reflection for the five-step Weyl fields*, §§1–3, especially (2), (10)–(13). [Commit-pinned source](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md).
4. *Reflection obstructions for five-step Weyl fields on closed half-lattices*, §§1, 5–6, especially (26)–(29). [Commit-pinned source](https://github.com/the-omega-institute/trureturing-books/blob/c8de8e2ea08946d7f3faa74d549465254d3edd91/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md).
5. Kikukawa and Usui, *Reflection Positivity of Free Overlap Fermions*, §§II–IV, arXiv:1005.3751. [Primary source](https://arxiv.org/src/1005.3751).
6. Lu and Shao, *On reflection positivity of lattice chiral fermions*, §3.2, (3.11)–(3.22), arXiv:2611.20084v1. [Primary section](https://arxiv.org/html/2611.20084v1#S3.SS2).
7. *The Four-Question Balance Sheet, Five Structural Tensions, and the Open Roadmap*, §15.1 and Open Problem 2. [Commit-pinned source](https://github.com/the-omega-institute/trureturing-books/blob/c8de8e2ea08946d7f3faa74d549465254d3edd91/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md).
