# A gauge-invariant integrated reflection obstruction {#sec-ou-apph-native-gauge-invariant-reflection}

Original edition: [*A gauge-invariant integrated reflection obstruction*](https://github.com/the-omega-institute/trureturing-books/blob/872d77b0a2da926f072d4edb6b7019b2ad140ed2/books/omega-unification/en/appendix-h-native-gauge-invariant-reflection.md), Theorem, equations (15), (40)-(41), with the complete statement, proof and references reproduced below.

For the original finite gauge–Higgs law of [1] and the normal-antiperiodic, ordered-five-step Weyl source functional of [3] on its $M=9$ skew torus, is reflection positivity valid on the full gauge-invariant even fixed-point algebra of strict-half readouts? It is not. For every prescribed collection of positive radii, the two stipulated geometric constant spin exchanges preserve the actual fixed-point algebras, but the same gauge-invariant observable of fermion degree two has a reflected integral with strictly negative real part for both exchanges. The integral uses the original complex-linear-dual Kato phase and the original bosonic weight. All primitive bosonic variables and all fermions, including seam fermions, are integrated.

The new step is an invariant localization of the scalar multiplying the sterile determinant in [3]. Primitive Higgs mismatches give invariant half coefficients. Exact Haar disintegration in Higgs alignment coordinates leaves every color link integrated. On the limiting parallel-column configurations, the prescribed phase makes the vacuum coefficient nonnegative, and it is strictly positive on an open set. Uniform convergence then supplies an actual, positive-width coefficient for the original functional. No limiting functional is substituted for that functional.

The result is a finite-model obstruction for this action, algebra and spin class. It makes no continuum, all-volume or universal-reflection assertion. The four-question status remains $4/4$ MODEL and $0/4$ first principles [8]; the Riemann hypothesis is unused. This is a written proof, not a kernel-verified formalization.

## 1. The unchanged question and functional {#sec-ou-apph-native-gauge-invariant-functional}

Write $a=e_1,b=e_2,c=e_3,d=e_4$, $w=a+b,v=a-b,s=a+b+c+d$, and

$$
\Gamma=\mathbb Z(9w)+\mathbb Z(9v)+\mathbb Z(9c)+\mathbb Z(9d),\qquad
X=\mathbb Z^4/\Gamma,\qquad N=|X|=13122.
\tag{1}
$$

The real deck character on these four generators is $(+1,-1,+1,+1)$. Fermion sections on the cover satisfy $z(x+\gamma)=\chi(\gamma)z(x)$. The involution $r$ exchanges coordinates 1 and 2. Set $t=x_1-x_2\pmod {18}$. Fermion readouts in the positive and negative halves use respectively $1\le t\le8$ and $10\le t\le17$. Bosonic coefficients in the positive half may use every site direction and every primitive link with endpoints in $0\le t\le9$; the negative closed half is $9\le t\le18$. Both seams, $t=0,9$, are shared single sets of bosonic variables.

Let $G_6=S(U(3)\times U(2))$, $D=\mathbb C^3\oplus\mathbb C^2$, $\mathcal R=D^*\oplus\Lambda^2D$, and $R_{16}=\mathcal R\oplus\mathbf1$. There is one independent $U_e=(A_e,B_e)\in G_6$ on each positive coordinate edge $e=(x,x+e_i)$, with the inverse on the reverse edge, and one $n_x\in S^3\subset\mathbb C^2$ per site. Their reference probability $\lambda$ is the product of probability Haar and full round probabilities. The original columns are $\phi_x=r_xn_x$, where every $r_x>0$ is prescribed independently. Reflection on them is $\phi_x\mapsto(r_x/r_{rx})\phi_{rx}$.

For clarity the entire bosonic weight used below is specified here. With $y_+=\max(y,0)$, put

$$
\begin{gathered}
c_*=10^{-3},\quad J=\lceil32\pi/c_*\rceil,\quad
a_*={c_*\over48J},\quad d_*={c_*\over32},\quad p=L=252,\\
u(z)=z-\log(1+z),\quad C_u=u(L),\quad
w_q(z)=(1-u(z)/C_u)_+^q,\\
\epsilon(L';x)=\|\mathcal R(U(L';x))-I\|_{\rm HS},\qquad
D(P;x)=\|n_x-B(P;x)n_{x+q_P}\|,\\
Q_a(L';x)=-\log w_1(L\epsilon(L';x)/a_*),\qquad
Q_d(P;x)=-\log w_1(LD(P;x)/d_*).
\end{gathered}
\tag{2}
$$

Path transports send endpoint to base, and $q_P$ denotes the displacement of $P$. Concatenation translates the subsequent path; inversion reverses order and orientation. The Hilbert–Schmidt norm is unnormalized. With $\mathcal C(P,Q)=PQP^{-1}Q^{-1}$ as a word, use exactly

$$
\begin{aligned}
L_{ij}&=(i,j,-i,-j),\quad i<j,\\
P_o&=(1,2,1,3,4,2),\quad rP_o=(2,1,2,3,4,1),\quad L_o=P_o(rP_o)^{-1},\\
C_w^+&=\mathcal C((1,2),(3,4)),\\
C_3^+&=\mathcal C((3),(1,2,4)),\quad
C_4^+=\mathcal C((4),(1,2,3)),\quad C_j^-=rC_j^+,\\
H^+&=(1,2,3,4),\qquad H^-=(2,1,3,4).
\end{aligned}
\tag{3}
$$

The original costs and probability are

$$
\begin{aligned}
S_G=p\sum_x\{&\sum_{i<j}Q_a(L_{ij};x)+\tfrac12Q_a(L_o;x)
+\tfrac14[Q_a(C_w^+;x)+Q_a(C_w^-;x)]\\
&+\tfrac12\sum_{j=3,4}[Q_a(C_j^+;x)+Q_a(C_j^-;x)]\},\\
S_H=p\sum_x\{&\sum_{i=1}^4Q_d((i);x)+\tfrac12[Q_d(H^+;x)+Q_d(H^-;x)]\},\\
W&=e^{-S_G-S_H},\qquad Z=\int W\,d\lambda,\qquad d\mu=Z^{-1}W\,d\lambda.
\end{aligned}
\tag{4}
$$

At hard zeros, $W$ means the product of the actual factors at exponents $252,126,63$. All terms of (4), including its longer loop and Higgs words, remain present.

Use the usual Pauli matrices $\sigma_1,\sigma_2,\sigma_3$ in $x,y,z$ order and

$$
\begin{aligned}
(\gamma_1,\gamma_2,\gamma_3,\gamma_4)
&=(\sigma_1\otimes I,\sigma_2\otimes I,
\sigma_3\otimes\sigma_1,\sigma_3\otimes\sigma_2),\qquad
\chi_s=\gamma_1\gamma_2\gamma_3\gamma_4,\\
v_i&=\gamma_i-{1-1/\sqrt5\over4}\sum_{j=1}^4\gamma_j\quad(i\le4),\qquad
v_5=-\sum_{i=1}^4v_i,\\
T_i z(x)&=R(U_{x,i})z(x+e_i),\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
H_R&={61\over40}\chi_s+
\sum_{i=1}^5\left\{{\chi_s(v_i-I)\over2}T_i+\mathrm{h.c.}\right\},\\
P_R&={1+\operatorname{sign}H_R\over2},\qquad
Q_R={1+\chi_s\over2},\qquad S_R=1-Q_R.
\end{aligned}
\tag{5}
$$

The mass is $139/40$. There is no independent fifth edge. Every shift has the original deck character, including the signs induced by the ordered fifth product. Direct sums include the free sterile block; below they are denoted $P,Q,S$.

Here are the phase conventions. In weak-column formulas $e_2=(0,1)^t$ is the weak basis vector. Define

$$
\begin{aligned}
S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\qquad
a'_x=(I_3,S(n_x)^{-1}),\\
B'_{xy}&=S(n_x)^\dagger B_{xy}S(n_y),\qquad z_{xy}=B'_{xy}e_2,\\
U'_\tau(xy)&=(A_{xy},\exp(\tau\log S(z_{xy}))\operatorname{diag}(\det B'_{xy},1)),
\qquad0\le\tau\le1,\\
\dot K_\tau&=[\dot P_\tau,P_\tau]K_\tau,\quad K_0=I,\qquad
p_1=(\bigwedge K_1)p_0,\\
\sigma&=(a')^{-1}\cdot(q_0\otimes p_1^\vee),\qquad p_1^\vee(p_1)=1.
\end{aligned}
\tag{6}
$$

In (6), $P_\tau$ is the direct sum of the two charged positive projectors on $U'_\tau$; the appended sterile projector and its transport are constant. The logarithm is principal and the dual is complex linear. At the parallel endpoint the residual group is

$$
H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)):A\in U(3)\}.
\tag{7}
$$

Writing $F_0=\mathbb C^3\oplus(\det\mathbb C^3)^{-1}$, its matter antiunitary exchanges $F_0^*$ and $F_0\wedge e_2$ by Hermitian duality, conjugates the dual singlet, and on $\Lambda^2F_0$ is defined by $u\wedge j_2z=\langle z,u\rangle\Omega_0$. The inner product is linear in its second slot and $\Omega_0$ is the ordered unit volume. Tensor with $j_s=\gamma_2\gamma_4\mathrm{conj}$ to obtain $\mathcal J^2=-I$. The endpoint volumes $p_0,q_0$ are wedges of paired orthonormal bases $u_1,\mathcal Ju_1,\ldots$. Use the charged block order $D^*,\Lambda^2D$, ordinary tensor products of determinant lines, $\det0=\mathbb C$, and append the fixed free paired sterile volume last. The connection retained by (6) is

$$
ij(A)=-\operatorname{Tr}(P_1E(A))
-\int_0^1\operatorname{Tr}(P_\tau[\dot P_\tau,A P_\tau])\,d\tau,
\quad E=\mathcal F^\dagger d\mathcal F,\quad\mathcal F=\rho((a')^{-1}).
\tag{8}
$$

In orthonormal frames $p_F,q_F$ of $P,Q$, use independent odd columns $c$ and rows $\bar c$, with

$$
\psi=p_Fc,\quad\bar\psi=\bar c q_F^\dagger,\quad
q=S\psi,\quad\bar q=\bar\psi Q,\quad D_F=2q_F^\dagger p_F.
\tag{9}
$$

Let $n_P=\operatorname{rank}P$, $m=\operatorname{rank}Q=32N=419904$, and $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$. The sourced functional is exactly

$$
\mathcal I_u(T)={e_F\over\sigma(u)}
[c_1\cdots c_{n_P}\bar c_1\cdots\bar c_m]
e^{-\bar cD_Fc}\,T(u,Sp_Fc,\bar c q_F^\dagger),\qquad
\mathcal I(T)=\int\mathcal I_u(T)\,d\mu(u).
\tag{10}
$$

For increasing left sources $s_I$ and $\zeta=(c,\bar c)$, the coefficient convention is

$$
(-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
[\zeta_{I^c}^{\uparrow}]e^{-\bar cD_Fc}
\tag{11}
$$

before the line factor. Neither source signs nor exterior multiplication are changed below.

Let $\mathcal A_\pm$ be the actual images of the strict-half readouts (9), with all bounded Borel closed-half bosonic coefficients, in the single fibre exterior algebra. Equality is almost everywhere under $\mu$ after substitution. In particular, the full projector is used before reading a site, and rows are not conjugates of columns. The periodic site group $\mathcal G=G_6^X$ acts simultaneously by

$$
U_{xy}\mapsto g_xU_{xy}g_y^{-1},\qquad n_x\mapsto B(g_x)n_x,
\qquad q(x)\mapsto R_{16}(g_x)q(x),\quad
\bar q(x)\mapsto\bar q(x)R_{16}(g_x)^\dagger.
\tag{12}
$$

Denote the fixed-point even parts by $\mathcal B_\pm=(\mathcal A_\pm^{\rm even})^{\mathcal G}$. This definition includes charged composites with compensating bosonic coefficients. It is not a generation prescription using only separately invariant generators.

The tested spin class and cover exchange are

$$
C^\dagger=C,\quad C^2=I,\quad C\chi_sC=-\chi_s,\quad
Cv_iC=-v_{r(i)},\quad r(5)=5,
\tag{13}
$$

$$
\Theta_Cf=\overline{f\circ r},\qquad
\Theta_Cq(x)=(\bar q(rx)C)^t,\qquad
\Theta_C\bar q(x)=(Cq(rx))^t,
\tag{14}
$$

extended conjugate-linearly and with reversed products. Deck signs in representatives are those of this cover formula.

::: {.theorem #thm-ou-apph-native-gauge-invariant-reflection status="written-proof" proof="pf-ou-apph-native-gauge-invariant-reflection" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem, equations (15), (40)-(41)" request="https://github.com/the-omega-institute/trureturing-requests/issues/4550"}

**Theorem.** With exactly (1)–(14), for every prescribed collection $r_x>0$, each exchange (13) gives an involutive parity-preserving anti-isomorphism $\mathcal B_+\to\mathcal B_-$. There are a continuous, real, nonnegative, gauge-invariant closed-positive-half coefficient $f$ and a nonzero sterile polynomial $F\in\mathcal B_+$ of fermion degree two such that, for both exchanges in (13),

$$
\mathcal I((\Theta_C(fF))fF)=dJ_f,\qquad
\mathcal I((\Theta_Cf)f)=J_f,\qquad
d<0,\quad\operatorname{Re}J_f>0.
\tag{15}
$$

The exact numbers $d,J_f$, including the full phase-weighted integral defining $J_f$, are given in (21), (36) below. Consequently reflection positivity fails on the entire $\mathcal B_+$. No nonzero common scalar rescaling makes all its even reflected diagonals nonnegative real.

:::

::: {.proof #pf-ou-apph-native-gauge-invariant-reflection}

## 2. Proof: prior results and matching hypotheses {#sec-ou-apph-native-gauge-invariant-prior-results}

We use [1, §§3–4, 6] for $0<Z<1$, continuity of $W$, its strict positive set $\Omega$, and $\operatorname{supp}\mu=K=\overline\Omega$. The original kernels have gap $>c_*/2$ throughout $K$, the alignment path has gap $>c_*/4$, and transported columns stay away from the antipode. The law, support and measure are gauge and reflection invariant. Its bosonic reflection positivity includes every bounded Borel closed-half coefficient and both shared seams. Here $M=9\ge9$, the four signs are real, the words and powers are exactly (2)–(4), and no radius is zero. These are precisely its hypotheses. Its bosonic positivity is not being assumed to imply positivity of (10).

[2, §§1–4, especially (2)–(6)] supplies the phase, its exact gauge equivariance, and the complex-linear dual convention. Its finite-dimensional endpoint and equivariance arguments on the present skew torus are supplied with the required gaps and real deck conventions by [1, §3.2, (12)–(17)]. We use that applicability, not a rectangular locality theorem. In particular $\sigma(gu)=g\sigma(u)$ on this domain, including stabilizers.

[3, sections “Support, spectral gaps, and the spin class” and “Independence of the joint strict-half readouts”, (12)–(19)] proves that the class (13) is exactly

$$
C=\pm C_0,\qquad C_0=(\gamma_1-\gamma_2)/\sqrt2,
\tag{16}
$$

and proves descent of (14) to these actual half-algebras. In particular, all reduced rows and columns on the sixteen strict layers together are linearly independent in every fibre of $K$. Every polynomial relation is therefore a scalar-coefficient relation after substitution, with the stated almost-everywhere convention. We retain this result, including its use of the ordered fifth step; no reflection covariance of that kernel is asserted. The source and extraction formulas in [3, (8)–(9)] are exactly (10)–(11).

We also use [3, “The exact free sterile determinant”, (20)–(30), and “A nonzero scalar with the prescribed phase and full integration”, (31)–(32), (36)] for the sterile identities recalled in §4. These use exactly the character in (1), $N=13122$, the mass $139/40$, the full generation, the paired sterile volume and the extraction order above. We will not reuse its gauge-variant localization coefficient (34). The gauge-invariant localization and the strictly positive real part of its integrated scalar are proved in §§5–7 here.

## 3. Gauge action and reflection on the actual fixed-point algebra {#sec-ou-apph-native-gauge-invariant-fixed-point}

First the gauge action in (12) is well defined after substitution. Endpoint cancellation gives

$$
T_i(gU)=\rho(g)T_i(U)\rho(g)^\dagger,
\qquad T_5(gU)=\rho(g)T_5(U)\rho(g)^\dagger.
\tag{17}
$$

The second identity follows by cancellation in the same ordered product and then taking its adjoint. Functional calculus gives the same covariance for $P$. The sitewise matter action commutes with $Q,S$. Thus (12) maps precisely the allowed substituted column and row spaces to their counterparts at $gu$; it uses independent rows and columns. Gauge invariance of $\mu$ preserves scalar null sets. This defines the gauge action on $\mathcal A_\pm$, not just on free labels.

Write $rg$ for the periodic site transformation $(rg)_x=g_{rx}$, and $\alpha_g$ for (12) acting on expressions, with $\alpha_g f(u)=f(gu)$. On generators and scalar coefficients,

$$
\Theta_C\alpha_g=\alpha_{rg}\Theta_C.
\tag{18}
$$

For a column, antilinearity conjugates the entries of $R_{16}(g_x)$. The reflected row transforms by the adjoint, and

$$
(\bar q(rx)R_{16}(g_x)^\dagger C)^t
=\overline{R_{16}(g_x)}(\bar q(rx)C)^t.
\tag{19}
$$

The matter and spin matrices commute. The row identity is the reverse exchange, with the same entrywise conjugation. For scalars, $r((rg)u)=g(ru)$, which proves (18). Reversal of products extends these identities to every expression.

These are cover identities. Periodicity of $g$ and $\chi(r\gamma)=\chi(\gamma)=\overline{\chi(\gamma)}$ make them compatible with every representative change. In particular, the normal antiperiodic minus is not assigned a separate gauge transformation. The source rule $\Theta s=-M^{-t}s'$ for a readout exchange $\Theta\theta=M\theta'$ is the unchanged dual rule of [3]: moving the reversed sources back to the left gives (11).

The descent established in [3] and (17) show that both sides of (18) preserve the actual null ideal, so (18) is an identity of the quotient algebras. For any class fixed by every $\alpha_g$, apply (18) with $rg$ to see that its reflected class is fixed by every $\alpha_g$. An almost-everywhere equality here is an equality of classes for each $g$; no uncountable common exceptional-set assumption is needed. Parity and the involution identity come from the descent in [3]. This proves the asserted map of the full fixed-point algebras, including expressions with compensating charged coefficients.

## 4. The retained sterile observable and scalar coefficient {#sec-ou-apph-native-gauge-invariant-sterile}

Choose an orthonormal two-column frame $E_-$ for $S$ on spin and set $E_+=C_0E_-$. In the representatives $x=(t+j,j,k,l)$, $0\le t<18$, $0\le j,k,l<9$, put

$$
\begin{aligned}
r_a(t)&=729^{-1/2}\sum_{j,k,l}
(E_-^\dagger q_\nu(t+j,j,k,l))_a,\\
\bar r_a(t)&=729^{-1/2}\sum_{j,k,l}
(\bar q_\nu(t+j,j,k,l)E_+)_a,\qquad
F=r_1(1)r_1(3).
\end{aligned}
\tag{20}
$$

Here $a=1,2$ is a reduced spin index, and $\nu$ denotes the sterile summand. The sterile representation is trivial. Hence $F$ is invariant under the entire periodic site group and has even degree. Its factors are independent actual strict-half readouts by [3], rather than merely formal symbols. The cover reflection gives $\Theta_{C_0}r_a(t)=-\bar r_a(18-t)$; for $-C_0$ its sign is reversed. The two exchanges therefore give the same reflected degree-four expression.

Here is the exact scalar from [3], with all eighteen frequencies retained:

$$
\begin{gathered}
\mathcal T=\{(2j+1)\pi/18:0\le j<18\},\qquad
b_\tau=-59/40-2\cos\tau,\qquad
h_\tau=\sqrt{b_\tau^2+2\sin^2\tau},\\
g_n={1\over18}\sum_{\tau\in\mathcal T}
{\sin(n\tau)\sin\tau\over h_\tau+b_\tau},\qquad
d={g_2g_6-g_4^2\over2}<0.
\end{gathered}
\tag{21}
$$

The strict inequality is [3, (26)–(30)]: its integral representation on

$$
A=(118-\sqrt{562})/80>1,\qquad B=(118+\sqrt{562})/80>A
$$

gives $h_1>0$, $h_3>h_5>0$ for its coefficients $h_n=18^{-1}\sum_{\tau\in\mathcal T}h_\tau\cos(n\tau)$, and $g_2g_6-g_4^2=g_2(h_5-h_3)-h_3^2<0$. That proof includes the antiperiodic alias signs and uniform convergence on $[A,B]$. Thus no periodic replacement of the finite-frequency sum is used here.

Define the frame-independent scalar on the gapped phase domain by

$$
\mathcal D(u)=
\begin{cases}
(e_F/\sigma(u))\det(q_F^\dagger p_F),&n_P=m,\\
0,&n_P\ne m.
\end{cases}
\tag{22}
$$

It is continuous there: ranks are locally constant, frames and the phase are locally smooth, and changes of frames cancel between the determinant and line factor. Its modulus is at most one because $q_F^\dagger p_F$ is a contraction and $e_F/\sigma$ is unit modulus. By exact equivariance of $\sigma$, choosing frames $\rho(g)p_F,\rho(g)q_F$ proves $\mathcal D(gu)=\mathcal D(u)$. This retains its complex phase.

The extraction identities in [3] give, without a charged inverse,

$$
\mathcal I_u(1)=2^m\mathcal D(u),\qquad
\mathcal I_u((\Theta_CF)F)=2^m\mathcal D(u)d.
\tag{23}
$$

The all-columns/all-rows vacuum sign is $+1$ because $m$ is a multiple of four. The sterile row rank $2N=26244$, the charged row rank $30N=393660$, and the individual charged row ranks $10N,20N$ give the positive block-crossing signs in [3, (36)]. At unequal ranks the charged vacuum is unsaturated and both sides of the second identity vanish. The only abbreviation by a nonzero fermion scalar in that prior identity is sterile extraction divided by its fixed, explicitly nonzero free top coefficient $2^{26244}$. Equivalently that identity is a product-extraction identity after multiplying by this constant. No charged or coupled vacuum is divided out.

At identity links and $n_x=e_2$, [3, (31)] proves $\mathcal D(u_0)>0$. It verifies bijectivity of $Q|_P$ at every free frequency with the present character, not only at spatial zero momentum.

## 5. Exact Haar disintegration by aligned columns {#sec-ou-apph-native-gauge-invariant-haar}

Let $E$ be the list of all positive coordinate edges. For $A\in U(3)$ set

$$
D_A=\operatorname{diag}((\det A)^{-1},1).
$$

There is a bijective smooth parametrization

$$
(A,z)\longmapsto(A,S(z)D_A),\qquad U(3)\times S^3\longrightarrow G_6.
\tag{24}
$$

Indeed, for $(A,B)\in G_6$, $V=BD_A^{-1}\in SU(2)$, and its second column $z=Ve_2=Be_2$ determines $V=S(z)$ uniquely. Let $d\eta$ be probability Haar on $U(3)$ and $d\nu_3$ full round probability on $S^3$. The pushforward of $d\eta(A)d\nu_3(z)$ in (24) is probability Haar on $G_6$. To check this without a Jacobian assumption, identify $d\nu_3$ with Haar on $SU(2)$ by $z\mapsto S(z)$. Left multiplication by $(A_0,B_0)$ sends

$$
A\mapsto A_0A,\qquad
V\mapsto B_0VD_{A_0}^{-1}
=(B_0D_{A_0}^{-1})(D_{A_0}VD_{A_0}^{-1}).
\tag{25}
$$

The first factor is in $SU(2)$; conjugation by the unitary $D_{A_0}$ preserves its Haar probability. The identification with round probability used here follows because the standard $SU(2)$ action on unit columns is simply transitive and preserves the real round metric. Thus the product measure is left invariant and normalized, proving the claim.

For each fixed tuple $n$, change the original weak link variables to $B'_e=S(n_x)^\dagger B_eS(n_y)$. This is left and right multiplication in $G_6$ by matrices with color block $I_3$ and weak determinant one. It preserves each original Haar probability and leaves $A_e$ unchanged. Now apply (24) independently on every edge. The exact reference measure becomes

$$
d\lambda=
\prod_xd\nu_3(n_x)\prod_{e\in E}d\eta(A_e)d\nu_3(z_e),
\qquad B'_e=S(z_e)D_{A_e}.
\tag{26}
$$

This is a change of variables for primitive Haar variables, not a claim that path holonomies are independent. Every primitive mismatch has the particularly simple expression

$$
D_e:=\|n_x-B_en_y\|=\|e_2-z_e\|.
\tag{27}
$$

To work uniformly even at zeros of $W$, choose the open gapped phase domain containing $K$, which exists by the strict margins in §2. On it let $H(u)=W(u)\mathcal D(u)$, and set $H=0$ off it. This defines a continuous function on the entire compact bosonic space. Indeed $\mathcal D$ is continuous and bounded there and $W=0$ off $K$; since $K$ is a compact subset of that open domain, this extension introduces no discontinuity. It is gauge invariant, because both factors are, and is zero on all configurations for which the original weight is zero.

Apply the periodic gauge transformation $a'(n)$ of (6). The transformed directions all equal $e_2$, with links as in (26). Hence $H$, when written in these coordinates, is independent of $n$. Define its continuous representative on $U(3)^E\times(S^3)^E$ by

$$
\Xi(A,z)=H\bigl(n_x=e_2,\ U_e=(A_e,S(z_e)D_{A_e})\bigr).
\tag{28}
$$

Where the weight is positive this is exactly $W\mathcal D$ with the original (6), not its real part or modulus. Elsewhere its zero extension is the value relevant to integration.

## 6. A strictly positive fully integrated limiting scalar {#sec-ou-apph-native-gauge-invariant-limiting-scalar}

Write $z^0=(e_2)_{e\in E}$. At these columns all aligned links are $(A_e,D_{A_e})\in H_2$. No restriction on the $U(3)$ links $A_e$ is imposed. In particular they may have curvature. If $W(A,z^0)>0$, the phase is defined and the alignment path (6) is constant: $S(z_e)=I$, $a'=I$, $K_1=I$. Its paired volumes are precisely $p_0,q_0$.

For every such residual-link configuration,

$$
\mathcal D(A,z^0)\ge0.
\tag{29}
$$

Here is the sign argument, including zeros. The endpoint antiunitary $\mathcal J$ commutes with every residual link, every real deck sign, the original ordered fifth product and the spin coefficients, as in [1, §3.2]. It therefore preserves $P,Q$, and the projection $M=Q|_{\operatorname{im}P}$ intertwines their antiunitaries. If ranks differ, (22) is zero. If ranks agree, choose paired orthonormal frames in both ranges, also using the prescribed paired sterile frames. Since the path is constant, $e_F=\sigma$ in these frames.

If $M$ is singular its determinant is zero. If it is invertible, its polar decomposition is $M=V(M^\dagger M)^{1/2}$. The positive factor commutes with the source antiunitary, and $V$ is a unitary intertwiner. In paired frames $V$ commutes with the same standard antiunitary squaring to $-I$. Its nonreal eigenvalues occur in conjugate pairs. Each real eigenspace is preserved by this antiunitary and has even complex dimension, since an antiunitary squaring to $-I$ has paired orthonormal bases. Consequently $\det V=1$. The positive factor has strictly positive determinant. Thus the determinant in (22) is positive when $M$ is invertible and zero exactly when it is singular, proving (29). This uses the prescribed paired volume rather than a newly chosen phase.

It follows that $\Xi(A,z^0)\ge0$ for all $A$: configurations with zero weight contribute zero even if they are outside the gapped domain. At $A_e=I_3$ for every edge, $W=1$ and $\mathcal D(u_0)>0$ by §4. Continuity supplies a product-open neighborhood on which $\Xi(A,z^0)>0$. Product Haar probability gives that set positive measure. Therefore the exact integral

$$
\mathscr L=\int_{U(3)^E}\Xi(A,z^0)\prod_{e\in E}d\eta(A_e)
\tag{30}
$$

is a strictly positive real number. This proves its sign; it is not a sign assumption about a vacuum. All residual links are integrated with their original weight, including every original loop factor.

## 7. An actual invariant half coefficient and its full value {#sec-ou-apph-native-gauge-invariant-coefficient}

Let $E_+,E_-$ be the primitive edge lists of the two closed halves. Every edge belongs to their union, since a primitive step changes $t$ by $0,1$ or $-1$. Their intersection $E_0$ consists of the coordinate 3 and 4 edges on the two seams. Thus

$$
|E|=52488,\quad |E_0|=2916,\quad |E\setminus E_0|=49572,
\qquad rE_+=E_-.
\tag{31}
$$

For $0<\varepsilon<\min(d_*,1)$, set

$$
k_\varepsilon(t)=(1-t/\varepsilon)_+,\qquad
f_\varepsilon(y_+)=\prod_{e\in E_+}k_\varepsilon(D_e).
\tag{32}
$$

Each $D_e$ is pointwise invariant under the full site group and uses only the link and its two endpoint directions. Hence $f_\varepsilon$ is an allowed continuous invariant positive-half coefficient. Because it is real and $rE_+=E_-$,

$$
(\Theta f_\varepsilon)f_\varepsilon
=\prod_{e\notin E_0}k_\varepsilon(D_e)
\prod_{e\in E_0}k_\varepsilon(D_e)^2.
\tag{33}
$$

In particular shared seam links are integrated once although their scalar factor is squared.

The following normalization concerns only known round probabilities:

$$
\begin{aligned}
\beta_j(\varepsilon)
&=\int_{S^3}k_\varepsilon(\|e_2-z\|)^j\,d\nu_3(z)\\
&={2\over\pi}\int_0^\varepsilon
(1-t/\varepsilon)^j t^2\sqrt{1-t^2/4}\,dt>0\qquad(j=1,2),\\
B_\varepsilon&=\beta_1(\varepsilon)^{49572}\beta_2(\varepsilon)^{2916},\qquad
\kappa_{j,\varepsilon}(z)={k_\varepsilon(\|e_2-z\|)^j\over\beta_j(\varepsilon)}.
\end{aligned}
\tag{34}
$$

The radial formula follows from the $S^3$ polar density $(2/\pi)\sin^2\theta\,d\theta$ and $t=2\sin(\theta/2)$. It also proves strict positivity of the finite normalizers directly. Let $j_e=2$ on $E_0$ and $j_e=1$ otherwise, and define

$$
V_\varepsilon=\int_{U(3)^E}\int_{(S^3)^E}
\Xi(A,z)\prod_{e\in E}\kappa_{j_e,\varepsilon}(z_e)
\prod_{e\in E}d\nu_3(z_e)\prod_{e\in E}d\eta(A_e).
\tag{35}
$$

Equations (23), (26)–(28) and (33) give the exact original integrated value

$$
\boxed{
J_\varepsilon:=\mathcal I((\Theta f_\varepsilon)f_\varepsilon)
={2^m\over Z}\,B_\varepsilon V_\varepsilon,
\qquad
\mathcal I((\Theta_C(f_\varepsilon F))f_\varepsilon F)
=d\,{2^m\over Z}\,B_\varepsilon V_\varepsilon.}
\tag{36}
$$

No phase has disappeared in $V_\varepsilon$: $\Xi=W\mathcal D$ uses (6), (10), (22) at every configuration that contributes. Integration over $n$ in (26) gives one by exact gauge invariance, not by fixing its value in the original integral. The residual-link integration and all aligned-column integrations in (35) are the disintegration of the original reference probability.

It remains to prove the sign of this full number at a finite $\varepsilon$. Uniform continuity of $\Xi$ on the compact space in (28) implies

$$
\omega(\varepsilon)=
\sup_{\substack{A\in U(3)^E\\\|z_e-e_2\|\le\varepsilon\ \forall e}}
|\Xi(A,z)-\Xi(A,z^0)|\longrightarrow0
\quad(\varepsilon\downarrow0).
\tag{37}
$$

The product kernels in (35) are probability densities supported where every column has chord distance at most $\varepsilon$. Integrating the pointwise difference in (37) therefore gives

$$
|V_\varepsilon-\mathscr L|\le\omega(\varepsilon).
\tag{38}
$$

This is a uniform error estimate for the full complex number, not just for its real part. In particular the limiting interchange is justified without a lower bound on a charged determinant or on a coupled vacuum.

For a completely specified existential choice, let $n_*$ be the least positive integer for which

$$
1/n_*<\min(d_*,1),\qquad
\omega(1/n_*)<\mathscr L/2,
\tag{39}
$$

and set $\varepsilon_*=1/n_*$, $f=f_{\varepsilon_*}$, $J_f=J_{\varepsilon_*}$. Such an integer exists by (30), (37); thus (39) imposes no unproved condition. Equations (34), (36), (38) give

$$
\operatorname{Re}J_f\ge
{2^m\over Z}B_{\varepsilon_*}
(\mathscr L-\omega(\varepsilon_*))
>{2^{m-1}\over Z}B_{\varepsilon_*}\mathscr L>0.
\tag{40}
$$

Combining with $d<0$ proves (15), for the same $f,F$ and both $C=\pm C_0$. In particular the full integrated fermionic value obeys the exact strict bound

$$
\operatorname{Re}\mathcal I((\Theta_C(fF))fF)
=d\,{2^m\over Z}B_{\varepsilon_*}\operatorname{Re}V_{\varepsilon_*}
<d\,{2^{m-1}\over Z}B_{\varepsilon_*}\mathscr L<0.
\tag{41}
$$

The coefficient has positive width. On a sufficiently small original product-open neighborhood of identity links and constant directions, every $D_e<\varepsilon_*$, $W>0$, and $f>0$. The strict-half independence from §2 makes $F\ne0$ in each fibre, so $fF$ is a nonzero actual almost-everywhere class. Alternatively its nonzero integral in (36), (40) proves this directly. It belongs to the full fixed-point algebra by (12), (20), (32). An element of that algebra disproves positivity asserted for every element; no assertion that sterile-generated elements exhaust the algebra has been made.

Finally $J_f\ne0$ and $dJ_f$ are opposite nonzero real multiples. If a nonzero scalar made both nonnegative real, its product with $J_f$ would be strictly positive and its product with $dJ_f$ strictly negative, a contradiction. This proves the rescaling assertion.

## 8. Boundaries and exact scope of the integration {#sec-ou-apph-native-gauge-invariant-scope}

Hard-cutoff zeros in (4) contribute zero, including those lying on $K$. The strict gap margins allow (22) and the reflection descent on every attainable support boundary. No claim that all simultaneous weak-cutoff configurations lie in $K$ is needed. The extension $H$ in §5 is a weighted zero extension, so it introduces neither a phase choice nor a projector on configurations where none is required.

At the parallel endpoint, (29) treats unequal ranks and singular kinetic maps as zeros. Strict positivity is used only on the proven open neighborhood of $u_0$; zeros elsewhere do not weaken (30). For each finite $\varepsilon_*>0$, the two numbers in (34) are strictly positive. Their tending to zero as $\varepsilon\downarrow0$ causes no division by a zero scalar: (35) uses only the finite reference normalizers, and (40) applies at a finite width. The limit establishes existence of an original test coefficient, rather than conditioning the original law on a zero-measure set.

All sums and Grassmann expansions are finite. Locally bounded frames on the compact support, the uniform gaps and $\|D_F\|\le2$ give the coefficientwise integrability stated in [3]. The bosonic integrands after zero extension are bounded; the spaces are finite products of compact probability spaces. Fubini in (26), (35) and integration after extraction are therefore valid. The only new limit is (37)–(38), justified by uniform continuity. All original phases, loop weights and primitive measures remain in $\Xi$.

More explicitly, the original bosonic variables can still be grouped as shared seam variables, positive interiors and negative interiors, with the product measure $d\lambda_0(b)d\lambda_+(z_+)d\lambda_-(z_-)$. Formula (33) uses a shared edge twice as a coefficient and once as an integration variable. There is no primitive edge connecting the two strict halves, hence no omitted crossing-link measure. Every fermionic coordinate, including all unobserved seam and other hidden coordinates, is integrated by the one extraction (10); (23) is its exact block identity. The proof never replaces this by a half-compressed projector, an ordered-history product or an unsourced charged inverse.

The residual connections of §6 are not required to be flat. More importantly, the final witness is at positive width and integrates the full original law with its independent primitive fluctuations. The action, mass, deck character, fifth-step ordering and phase have not changed. Prescribed positive radii enter only through $\phi_x=r_xn_x$ and its stated rescaled reflection, so the proof works for every such radius collection.

The full-even result of [3] is used with its established scope. The present additional conclusion settles the gauge-invariant-even question excluded there, for the stipulated geometric spin class. The thermal $5^4$ restricted-readout argument [4] and the earlier shared-layer and full-field obstructions [5] have different geometric or algebraic hypotheses. Kikukawa–Usui's free four-axis overlap positivity [6, §§II–IV] and Lu–Shao's full-field obstruction [7, §3.2] likewise do not decide this finite, coupled, restricted-readout fixed-point test. The present obstruction leaves other actions and reflection prescriptions, a positive interacting chiral continuum measure, generation selection and the remaining Q1–Q4 dynamics open.

:::

## References {#sec-ou-apph-native-gauge-invariant-references}

1. *A finite gauge–Higgs law with native principal geometry and reflection positivity*, §§1–4 and 6, especially (8), (12)–(18), (25)–(27), (36)–(37). [Immutable source](https://github.com/the-omega-institute/trureturing-books/blob/bc4627e37a86e9c169b37a9bafe687c7298e458a/books/omega-unification/en/appendix-h-native-metric-positive-law.md).
2. *Exponential locality of the Higgs measure current on the five-step Weyl determinant line*, §§1–4, especially (2)–(6), for the exact equivariant phase and paired endpoint conventions. [Immutable source](https://github.com/the-omega-institute/trureturing-books/blob/6b51b9d9003aeb6e84fd4e8c44a5deb084c101f2/books/omega-unification/en/appendix-h-native-higgs-current-locality.md).
3. *An integrated reflection obstruction for a finite gauge–Higgs Weyl law*, sections “Support, spectral gaps, and the spin class”, “Independence of the joint strict-half readouts”, “The exact free sterile determinant”, and “A nonzero scalar with the prescribed phase and full integration”, especially (12)–(32), (36). [Immutable original source](https://github.com/the-omega-institute/trureturing-books/blob/b3195d7b9b92bfe808b5cc7ab6570c6dcb7fec0a/books/omega-unification/en/appendix-h-native-skew-weyl-reflection.md).
4. *Fixed-chirality reflection for the five-step Weyl fields*, §§1–3, (2), (10)–(13), as supplied for comparison. [Immutable source](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md).
5. *Reflection obstructions for five-step Weyl fields on closed half-lattices*, §§1, 5–6, as supplied for comparison. [Immutable source](https://github.com/the-omega-institute/trureturing-books/blob/c8de8e2ea08946d7f3faa74d549465254d3edd91/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md).
6. Kikukawa and Usui, *Reflection Positivity of Free Overlap Fermions*, arXiv:1005.3751, supplied primary passages from §§II–IV. [Primary source](https://arxiv.org/src/1005.3751).
7. Lu and Shao, *On reflection positivity of lattice chiral fermions*, arXiv:2611.20084v1, supplied complete §3.2, (3.11)–(3.22). [Primary section](https://arxiv.org/html/2611.20084v1#S3.SS2).
8. *The Four-Question Balance Sheet, Five Structural Tensions, and the Open Roadmap*, §15.1 and Open Problem 2. [Immutable source](https://github.com/the-omega-institute/trureturing-books/blob/c8de8e2ea08946d7f3faa74d549465254d3edd91/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md).
