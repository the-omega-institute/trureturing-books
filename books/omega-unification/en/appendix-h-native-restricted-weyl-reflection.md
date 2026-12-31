# Fixed-chirality reflection for the five-step Weyl fields {#sec-ou-apph-native-restricted-weyl-reflection}

Does keeping only the fixed negative chirality of the [Weyl column of H.4.2](appendix-h-h16-common-sources.md#sec-ou-apph-h16-null) and the fixed positive chirality of its independent row give reflection positivity on the strict halves of the thermal $5^4$ lattice? **No. Every constant Hermitian unitary spin exchange that reverses chirality acts on the actual half-algebras, but each gives a nonreal diagonal value already on gauge-invariant polynomials of fermion degree two.** This holds throughout the cutoff and power range of the [fluctuating gauge–Higgs law](appendix-h-native-higgs-positive-weight.md) [4], with the Higgs and Kato volume of [2,3].

The [closed-half argument](appendix-h-native-weyl-reflection-obstruction.md#sec-ou-apph-native-weyl-reflection-vanishing) uses the shared layer at time zero. On strict halves this layer remains in the integral but is unavailable to either half. The chirality restriction also removes the common nilpotent used for the full projected fields on strict halves [6]. We prove independence of the surviving coordinates on the four observed layers together. Two bilinears of the free singlet then isolate the effect of the fifth step. Their reflected values have the same spin determinant and the same coupled scalar factor. We prove that this factor can be made nonzero by a coefficient depending only on the positive half. At the chosen nonzero spatial momentum the exchange of the fourth and fifth angles shifts the center of the time-frequency sum. This puts the ratio of the two values on the open ray $e^{i\pi/5}(0,\infty)$.

## 1. The reflection and the result {#sec-ou-restricted-test}

Use $\Sigma=(\mathbb Z/5)^3$, $X=\Sigma\times\mathbb Z/5$ and representatives $0,\ldots,4$. Put

$$
 \vartheta(\mathbf x,t)=(\mathbf x,-t),\qquad
 X_+^\circ=\{t=1,2\},\quad X_-^\circ=\{t=4,3\},\qquad
 s(0)=1,\quad s(1)=\cdots=s(4)=-1 .
 \tag{1}
$$

A half sees its own site directions and the links with both endpoints there, denoted collectively by $y_\pm$. In particular time zero, all links touching it and the links from $2$ to $3$ are unavailable as coefficients. Reflection of $u=(U,n)$ takes $n_{\vartheta x}$ and $U_{\vartheta x,\vartheta y}$, with inversion on reversed links. For prescribed radii $r_x>0$ this sends $\phi_x=r_x n_x$ to $r_x\phi_{\vartheta x}/r_{\vartheta x}$. Direct exchange of the $\phi$ requires $r_x=r_{\vartheta x}$.

Let $P$ be the full positive Wilson projection of [§2](#sec-ou-restricted-data), $Q=(I+\chi)/2$ and $S=I-Q$. For the ranges of $P,Q$ in H.4.2, write $p_F,q_F$ for the orthonormal frames, reserving $q$ for the column readout. With independent odd coordinates $c,\bar c$, use

$$
 \psi=p_F c,\qquad \bar\psi=\bar c q_F^\dagger,\qquad
 q=S\psi,\qquad \bar q=\bar\psi=\bar\psi Q .
 \tag{2}
$$

All components of $q,\bar q$ on the indicated sites and all allowed complex scalar coefficients of $y_\pm$ generate $\mathcal A_\pm$. Multiply in **one** exterior algebra in each fibre. Take the image under (2) with either of two equality conventions.

* For continuous coefficients use pointwise equality on the support of (4).
* For bounded Borel coefficients use equality almost everywhere under (4).

The full projection can use every link. A coordinate read on a half does not compress $P$ to that half. The reflection is conjugate-linear, reverses products and is prescribed by

$$
\begin{aligned}
 C^\dagger&=C,\qquad C^2=I,\qquad C\chi C=-\chi,\\
 \Theta_C f&=\overline{f\circ\vartheta},\\
 \Theta_C q(x)&=s(t)(\bar q(\vartheta x)C)^t,\\
 \Theta_C\bar q(x)&=s(t)(Cq(\vartheta x))^t .
\end{aligned}
\tag{3}
$$

Here $C$ is a constant four-spin matrix acting trivially on matter, and the superscript $t$ denotes transpose.

::: {.theorem #thm-ou-apph-native-restricted-weyl-reflection title="A nonreal reflection value on strict halves" status="written-proof" proof="pf-ou-apph-native-restricted-weyl-reflection" repository="https://github.com/the-omega-institute/trureturing-books" source="Theorem 1" request="https://github.com/the-omega-institute/trureturing-requests/issues/4462"}

Take every choice in (4)–(5), including the upper cutoff endpoints, every finite real $p=\alpha\beta\ge63$ including $63$, and arbitrary prescribed $r_x>0$. Use the coefficient functional $\mathcal I$ of (10). In either quotient, (3) exchanges the halves onto one another, squares to the identity and restricts to the gauge-invariant algebras and their even parts. This holds in particular for $C=\gamma_4$.

For each such law there is a continuous invariant coefficient $f(y_+)$ such that the two invariant bilinears $F_0,F_k$ of (16), multiplied by this same $f$, have nonzero reflected values for **every** $C$ in (3), with

$$
 \frac{\mathcal I((\Theta_C(fF_k))\,fF_k)}
      {\mathcal I((\Theta_C(fF_0))\,fF_0)}
 \ \in\ e^{i\pi/5}(0,\infty) .
$$

Consequently no nonzero constant multiple of $\mathcal I((\Theta_C F)F)$ is nonnegative real for all invariant even $F\in\mathcal A_+$. This also excludes positivity on the entire polynomial algebra.

:::

::: {.proof #pf-ou-apph-native-restricted-weyl-reflection}

The proof follows Auric and Lexa, *Omega Unification*, [original English text, Theorem 1](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md#L41-L53), [§§2–5](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md#L55-L321) and [Appendices A and B](https://github.com/the-omega-institute/trureturing-books/blob/9b83a3fee8e5d62b9d9a91855e1a0ec4e14f091d/books/omega-unification/en/appendix-h-native-restricted-weyl-reflection.md#L348-L602).

## 2. The unchanged coupled functional {#sec-ou-restricted-data}

**Law and domain.** Put $G=G_6=S(U(3)\times U(2))$, $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$, $\mathcal R=D^*\oplus\Lambda^2D$, $R_{16}=\mathcal R\oplus\mathbf1$. A positive coordinate link $U_{xy}=(A_{xy},B_{xy})$ transports from $y=x+\hat i$ to $x$. A site change $h\in G^X$ acts by $h_xU_{xy}h_y^{-1}$ and $W(h_x)n_x$. Write $\rho(h)$ for its action on lattice spinors. Use independent probability Haar measures on the positive links and round probabilities on $n_x\in S^3\subset W$ with the full phase. Denote the product by $\lambda$. Count each coordinate plaquette once. With the unnormalized Hilbert–Schmidt norm use

$$
\begin{aligned}
 \epsilon_\square&=\|\mathcal R(U_\square)-I\|_{\rm HS},&
 d_e&=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e,\\
 L&=252,\quad u_0(v)=v-\log(1+v),\quad C_0=u_0(L),&
 w_p(v)&=(1-u_0(v)/C_0)_+^p,\qquad x_+=\max(x,0),\\
 W_p&=\prod_\square w_p(L\epsilon_\square/a)\prod_e w_p(Ld_e/d),&
 d\mu_p&=Z_p^{-1}W_p\,d\lambda,\qquad Z_p=\int W_p\,d\lambda .
\end{aligned}
\tag{4}
$$

For $\theta\in\mathbb T^4$ put $\theta_5=-\sum_{i=1}^4\theta_i$ and $\bar s=\frac15\sum_{i=1}^5\sin\theta_i$. The parameters are

$$
\begin{aligned}
 b_\theta&=61/40-\sum_{i=1}^5\cos\theta_i,\qquad
 h_\theta^2=b_\theta^2+\sum_{i=1}^5(\sin\theta_i-\bar s)^2,\qquad h_\theta\ge0,\\
 c_0&=\min_{\mathbb T^4} h_\theta,\quad
 0<c_*\le c_0,\qquad N=\lceil32\pi/c_*\rceil,\quad g_0=c_*/2,\\
 0&<a\le a_*=\frac{c_*}{48N},\qquad 0<d\le g_0/8,\qquad
 0<\alpha,\beta<\infty,\quad p=\alpha\beta\ge63 .
\end{aligned}
\tag{5}
$$

The free-symbol bound in [4, §2.2], verified in [§A below](#sec-ou-restricted-independence), gives $1/1000<c_0\le1/40$. Thus $c_*=1/1000$, $a=a_*$, $d=g_0/8$, $\alpha=63$, $\beta=1$ are allowed together. Since $u_0'(v)=v/(1+v)$, the positive-density set $\Omega$ has exactly the strict inequalities $\epsilon_\square<a$, $d_e<d$. The product probability has full support, the weight is continuous, and neighborhoods of the identity with constant directions and of a link taking a direction to its antipode give $0<Z_p<1$. Thus $\operatorname{supp}\mu_p=\overline\Omega$. Equality at a cutoff gives zero weight and belongs to the support only with simultaneous approximation by strict fields. Small independent changes of a color link and a local Higgs phase give curvature and relative phase fluctuations inside $\Omega$ [4, §2.1].

Gauge changes and geometric reflections preserve the law and its support by Haar and round invariance and conjugation or inversion of plaquettes. The bare action sums negative log factors of (4) at power $\alpha$, assigning $+\infty$ at zero. Since $u_0''(0)=1$, the bare plaquette Hessian on a Hermitian generator $Y$ is $\alpha L^2\operatorname{Tr}_{\mathcal R}(Y^2)/(C_0a^2)$. For the eigenvalues on $D$ with $\sum_i y_i=0$, the dual contributes $\sum y_i^2$ and the pair weights contribute $\sum_{i<j}(y_i+y_j)^2=3\sum y_i^2$. Thus $\operatorname{Tr}_{\mathcal R}(Y^2)=4\operatorname{Tr}_D(Y^2)$ and the sterile term is zero. The negative log density multiplies this Hessian by $\beta$, the quadratic coefficient is half the Hessian and the edge term is separate. The bosonic positivity theorem [4, Theorem 1, §§2.5–2.6] covers one site plane and one link plane at these powers, hence also the strict scalar tests for $\mu_p$.

**Five steps.** On $\mathbb C^4\otimes\ell^2(X,R_{16})$ use the $x,y,z$ Pauli matrices $X_1,X_2,X_3$ in that order, mass $139/40$ on all summands and

$$
\begin{aligned}
 (\gamma_1,\ldots,\gamma_4)&=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),
 \qquad \chi=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i&=\gamma_i-\tfrac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\quad(i\le4),\qquad
 v_5=-\sum_{i=1}^4v_i,\\
 (T_i w)(x)&=\eta_i^{\mathbf1_{x_i=4}}R_{16}(U_i(x))w(x+\hat i)\quad(i\le4),\\
 \eta&=(1,1,1,-1),\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H&=\tfrac{61}{40}\chi\otimes I+
 \sum_{i=1}^5\left(\tfrac12\chi(v_i-I)\otimes T_i+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad P=(I+\varepsilon)/2,\qquad Q=(I+\chi)/2,\\
 D_L&=q_F^\dagger(I+\chi\varepsilon)p_F=2q_F^\dagger p_F .
\end{aligned}
\tag{6}
$$

Here $61/40=5-139/40$. Internal gauge factors cancel along the ordered path and the fifth step retains every induced wrap sign. The kinetic identity uses $\varepsilon P=P$ and $Q\chi=Q$. The ambient dimension is $40000$ and $m=\operatorname{rank}Q=20000$. Keep $n_P=\operatorname{rank}P$ separate. The coefficient matrix of $v_1,\ldots,v_4$ squares to $I-\mathbf1\mathbf1^t/5$, so the five Clifford vectors have Gram matrix $(\delta_{ij}-1/5)$. For commuting phases this gives

$$
\begin{aligned}
 f_\theta&=\sum_{i=1}^5v_i\sin\theta_i,\qquad H(\theta)=\chi(b_\theta+i f_\theta),\\
 f_\theta^2&=|f_\theta|^2 I=(h_\theta^2-b_\theta^2)I,\qquad H(\theta)^2=h_\theta^2 I .
\end{aligned}
\tag{7}
$$

The forward and backward terms after multiplication by $\chi$ give $-\cos\theta_i+i v_i\sin\theta_i$. The symbol has trace zero, hence two eigenvalues of each sign. Compressing $\{H(\theta),\chi\}=2b_\theta I$ to the positive space gives $PQP=(1+b_\theta/h_\theta)P/2$ there.

**Volume and current.** Use [2, theorem part 2, §§4–6] and [3, §§1–4, 7] in the order $D^*,\Lambda^2D$ with the free paired volume appended. For the weak basis $e_1,e_2$ put

$$
\begin{aligned}
 R(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\qquad
 a'_x=(I_3,R(n_x)^{-1}),\qquad F_{\rm g}=\rho((a')^{-1}),\\
 B'&=R(n_x)^\dagger B_{xy}R(n_y),\qquad z=B'e_2,\\
 U'_s(xy)&=(A_{xy},\exp(s\log R(z))\operatorname{diag}(\det B',1)),\qquad
 P_s=P(U'_s),\quad 0\le s\le1 .
\end{aligned}
\tag{8}
$$

Indeed $R(z)e_2=z$, and $R(z)^\dagger B'$ fixes $e_2$, giving the aligned input at $s=1$. Write $\Delta$ for the minimum absolute Wilson eigenvalue over the two charged blocks. On the support, [4, (11)–(14)] gives $\Delta(U)>g_0$, $\delta\le d<1$ and

$$
 \min_s\Delta(U'_s)\ge\Delta(U)-b(\delta)>g_0-b(d)>0,\qquad
 b(v)=4v(1+\sqrt{1-v^2/4}).
$$

The function increases on $[0,1]$ and for $0<v\le1$ satisfies $b(v)<8v$, covering the case $8d=g_0$. The free gap follows from (5)–(7). The equality $R(z)+R(z)^\dagger=2\operatorname{Re}(z_2)I$ gives $\|I-R(z)\|=d_e$, excluding the antipode. We use the principal logarithm. The path is constant at $\delta=0$ and need not lie in the support at intermediate $s$. Vanishing radii and closing path gaps are excluded.

The input gap also follows from the window estimate in [§A below](#sec-ou-restricted-independence). For the path estimate, $R(z)$ has eigenangles $\pm\theta$ with $0\le\theta<\pi$. The weak link therefore changes by $2\sin((1-s)\theta/2)\le d_e$ from the aligned input. Only $W^*$ and $V\otimes W$ change since the weak determinant is fixed. Thus each coordinate step changes by at most $\delta$ in norm. For two consecutive steps, replace the factors one at a time on a unit vector. Each replacement subtends an angle at most $2\arcsin(\delta/2)$ on the real unit sphere. By the angular triangle inequality the total angle is at most twice this, less than $\pi$. The chord is at most $2\delta\sqrt{1-\delta^2/4}$. Group the four factors as $(1,2),(3,4)$, telescope and take adjoints for the fifth. Its change is at most $4\delta\sqrt{1-\delta^2/4}$. Each step's change bounds that of its hopping pair as shown before (33). Adding and using the reverse triangle inequality gives the stated path gap without commuting the shifts.

At $s=0$ the links belong to $H_2=\{(A,\operatorname{diag}((\det A)^{-1},1))\}$. Write $L_V=(\det V)^{-1}$, $E=V\oplus L_V$, $D=E\oplus\mathbb C e_2$. The antiunitary $j_m$ exchanges $E^*$ and $E\wedge e_2$ by Hermitian duality and conjugates both singlets. On $\Lambda^2E$ define it by $u\wedge j_m v=\langle v,u\rangle\operatorname{vol}_E$ in the ordered volume with inner product linear in the second argument. Complementary pairs give $j_m^2=I$ and $\det E=1$ gives $H_2$ equivariance. The spin factor $\gamma_2\gamma_4\,\mathrm{conj}$ commutes with the four $\gamma_i$ and squares to $-I$. Thus $J=(\gamma_2\gamma_4\,\mathrm{conj})\otimes j_m$ preserves $Q,P_0$ by the common mass and real signs.

Successive orthogonal complements give paired bases $v,Jv,\ldots$ of these spaces. Their unit wedges $q_0,p_0$ are independent of paired basis, since the eigenvalues of an intertwining unitary pair by conjugation and the real eigenspaces have even dimension. Use top exterior powers with $\det 0=\mathbb C$ and complex linear duals. Set

$$
\begin{aligned}
 \dot K_s&=[\dot P_s,P_s]K_s,\quad K_0=I,\quad p_1=(\bigwedge K_1)p_0,\quad p_1^\vee(p_1)=1,\\
 \mathscr L&=\det Q\otimes(\det P)^*,\qquad
 \sigma=F_{\rm g}\cdot(q_0\otimes p_1^\vee),\qquad \nabla\sigma=i j\sigma,\\
 i j(A)&=-\operatorname{Tr}(P_1 F_{\rm g}^\dagger(A F_{\rm g}))
 -\int_0^1\operatorname{Tr}(P_s[\dot P_s,A P_s])\,ds .
\end{aligned}
\tag{9}
$$

The generator is skew-Hermitian and traceless. Differentiating $P_s^2=P_s$ gives $[[\dot P_s,P_s],P_s]=\dot P_s$, so $K_s$ intertwines unitarily and $n_P$ is even. The residual change $a'(hu)h\,a'(u)^{-1}$ fixes $e_2$. Its weak block is $\operatorname{diag}(\det W(h_x),1)$, which conjugates $R(z)$ at the starting site in (8). Hence it intertwines the path, preserves paired volumes and intertwines transport by uniqueness. This proves equivariance of $\sigma$ including stabilizers.

For differentiation $A$, the last line of (9) retains the return to the original frames and the integrated curvature [3, (6)]. The paired endpoint connection vanishes, and the $Q$ frame trace vanishes by the determinant-one weak alignment. The current locality and loop identities of [3] apply at the above margins. A common phase $z\in U(1)$ gives $\sigma(U,zn)=z^\kappa\sigma(U,n)$ with $\kappa=r_{\mathbf1}+r_{V\otimes L_V}-r_{L_V}-r_V$ from the indicated positive ranks at the charged parallel endpoint [3, (18)]. The free summand adds no charge. A varying common phase $e^{i\xi}$ adds $\kappa\,d\xi$ to the current. Independent local phases still enter (8).

**Coefficient extraction.** In the order $\zeta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_m)^t$ let $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$. A ratio of line elements gives the coordinate in the denominator unit. For an insertion $T$ use

$$
\begin{aligned}
 \mathcal I_u(T)&=\frac{e_F}{\sigma(u)}[\zeta_1\cdots\zeta_{n_P+m}]
 e^{-\bar cD_L c}T(u,p_F c,\bar c q_F^\dagger),\\
 \mathcal I(T)&=\int\mathcal I_u(T)\,d\mu_p(u),\\
 \mathcal D(u)&=
 \begin{cases}
 (e_F/\sigma(u))\det(q_F^\dagger p_F),&n_P=m,\\
 0,&n_P\ne m ,
 \end{cases}
 \qquad \mathcal I_u(1)=2^m\mathcal D(u).
\end{aligned}
\tag{10}
$$

In a restricted insertion apply $S$ to the column as in (2). For the vacuum, each $-\bar c_i c_j$ becomes $c_j\bar c_i$. Collecting columns before rows gives $(-1)^{m(m-1)/2}=1$ for $m=20000$ and antisymmetrizing gives the determinant. Different counts cannot be saturated by pairs.

For independent left odd sources $s_i$ take $T=\exp(\sum_i s_i\zeta_i)$. The coefficient of $s_I^\uparrow$ before the line factor is

$$
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\zeta_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{11}
$$

In $\prod_i(1+s_i\zeta_i)$ move the sources left, then restore order from the two increasing lists. A change $\zeta=T_0\xi$ sends the source row to $s^tT_0$. For independent even densities in blocks of lengths $n_1,n_2$, the surviving second source term has parity $n_2$ and passes the first field block with sign $(-1)^{n_1n_2}$. Reordering to $Q_L,u_R^c,d_R^c,L_L,e_R^c,\nu^c$ of dimensions $6,3,3,2,1,1$ uses the actual permutations on both wedges and extraction [1, H.4.1, H.4.5]. Full site sources pull back through the frames and span the fibre dual. Restricted sources use only (2).

For $p_F\mapsto p_FA$, $q_F\mapsto q_FB$, substitute $A c_{\rm new},\bar c_{\rm new}B^\dagger$ for the old variables. The top coefficient gains $\det A/\det B$ and $e_F$ gains its reciprocal. For gauge transport let $A_p=p_F(hu)^\dagger\rho(h)p_F(u)$ and similarly $A_q$. The transported variables are $A_pc,\bar c A_q^\dagger$. The new coefficient of a transported insertion is the old one times $\det A_q/\det A_p$, the coordinate of $\rho(h)e_F(u)$ in $e_F(hu)$. Equation (9) cancels this factor. Replacing $\sigma$ by $e^{i\xi(u)}\sigma$ would multiply the integrand by $e^{-i\xi(u)}$. We keep (9).

At rank $\ell$ of the kinetic map, singular vector frames give $\prod_{j=1}^\ell(1-\sigma_j\bar c_j c_j)$ with $\sigma_j>0$. The kernel $\operatorname{ran}P\cap\ker Q$ contributes $n_P-\ell$ null columns and the adjoint kernel $\operatorname{ran}Q\cap\ker P$ contributes $m-\ell$ null rows. All must be inserted. Each remaining pair must come together from the density or together from the insertion. The least possible degree in the full coordinates is $n_P+m-2\ell$, with modulus $\prod_j\sigma_j$ for just the null variables, including the empty product one at rank zero. Column minus row counts equal the corresponding rank differences in each species block. The full top source always survives in a fibre. The vacuum survives precisely when $n_P=m=\ell$. Odd moments vanish by even total dimension. The gap gives smooth projections and locally constant ranks. Finitely many local frame charts on the compact support, $\|D_L\|\le2$ and finite expansions give coefficientwise integration for bounded Borel data and continuous scalars for continuous insertions. Only $Z_p$ normalizes (10).

## 3. Relations and descent {#sec-ou-restricted-descent}

We first establish the algebra on which (3) acts. The estimate proved in [§A below](#sec-ou-restricted-independence) is

$$
 \ker P(u)\cap\{w:Sw=w,\ w(\mathbf x,0)=0\ \forall\mathbf x\in\Sigma\}=\{0\}
 \qquad (u\in\overline\Omega).
 \tag{12}
$$

Its two inputs are the plaquette comparison of [4] and a separation property of the five angles under shifts of the time frequency. We use the missing layer to apply this separation. The adjoint of the map from $\operatorname{ran}P$ to the $S$ components on the four layers extends a test vector by zero and applies $P$. By (12) it is injective. Thus the readout map is onto, even with the two strict halves taken together. The row coordinates are independent because $Q$ acts sitewise, and the two kinds of coordinates use different odd variables. There are $4\cdot125\cdot16\cdot2=16000$ independent column coordinates and as many independent row coordinates. A linearly independent family extends to a basis, so its ordered exterior monomials are independent in every degree.

Consequently, after removing the redundant spin components in (2), a polynomial vanishes exactly when all its scalar coefficients vanish after pullback to the support, pointwise or almost everywhere as stipulated. For the latter assertion take the union of the finitely many exceptional sets. The two halves have no common nonzero element of positive homogeneous degree. These conclusions also apply to the actual sections when two different choices of frames are used, by the invertible changes in §2.

The redundant spin equations are preserved too. Indeed $CS=QC$, $\bar S=S^t$ and $\bar Q=Q^t$ give $\bar S(\bar q C)^t=(\bar q C S)^t=(\bar q C)^t$ and $(Cq)^t\bar Q=(Q C q)^t=(Cq)^t$. Let $E_+,E_-$ be orthonormal two-column spin frames for $Q,S$ respectively. Write $q_a^-=(E_-^\dagger q)_a$, $\bar q_b^+=(\bar q E_+)_b$ suppressing matter labels. Equation (3) gives

$$
\begin{aligned}
 U_C&=E_+^\dagger C E_-,\qquad U_C^\dagger U_C=U_C U_C^\dagger=I_2,\\
 \Theta_C q_a^-(x)&=s(t)\sum_b (U_C)_{ba}\bar q_b^+(\vartheta x),\\
 \Theta_C\bar q_b^+(x)&=s(t)\sum_a (U_C)_{ba}q_a^-(\vartheta x).
\end{aligned}
\tag{13}
$$

Conjugation of the frame coefficients gives the indicated entries in both formulas. Conversely every such unitary block has the Hermitian partner $U_C^\dagger$ and defines a $C$ in (3). The choice $\gamma_4=X_3\otimes X_2$ is Hermitian, squares to one and anticommutes with the three spatial matrices and with $\chi$. No covariance of $P$ under this spin operation is needed.

On the covering lattice $w(t+5)=-w(t)$. Evaluating $w(-t)$ gives (1), so $s(t)s(-t\bmod5)=1$. Pullback interchanges the time shift and the inverse reflected shift, including the wrap $4\to0$. The crossing $2\leftrightarrow3$ just reverses. Space is periodic, and the ordered fifth step transforms factor by factor. In (13) the second reflection conjugates the first matrix, giving the identity by both unitary identities. Reversal respects the exterior relations and reversing $j$ odd factors costs $(-1)^{j(j-1)/2}$ upon reordering. Invariance of the support and of $\mu_p$ preserves the respective scalar equalities. This proves descent and inverse images in both directions, also on the algebra generated by the two strict halves together.

For each site gauge matrix $g=R_{16}(h_x)$ we have $(\bar q g^\dagger)^t=\bar g\,\bar q^t$. This is exactly the conjugation of the column coefficients required by antilinearity. The reverse exchange follows by taking the adjoint action on rows. Thus (13) intertwines the gauge action with the reflected site action $h_x\mapsto h_{\vartheta x}$, including the pullback of scalar data. It preserves parity and maps the invariant subalgebras onto each other.

Write $\Theta_C\theta=M\theta'$ for the exchange on independent readout coordinates $\theta$. Use $\Theta_C s=-M^{-t}s'$ on their left sources, where $M^{-t}=(M^t)^{-1}$. Reversal puts the sources on the right. Moving them left cancels the minus, so $\sum s_i\theta_i$ goes to $\sum s'_i\theta'_i$. The dual transformation also squares to one since the reverse matrix is $\bar M^{-1}$. These sources are pulled back through (2) for (11). This defines no exchange on the unobserved full frame coordinates.

## 4. Two singlet polynomials {#sec-ou-restricted-singlet}

**The free coordinates.** In the sterile $\nu^c$ summand use spatial frequencies $k\in(2\pi\mathbb Z/5)^3$ modulo $2\pi$, and $\tau\in\mathcal T=\{\pi/5,-\pi/5,3\pi/5,-3\pi/5,\pi\}$. Write $\theta=(k,\tau)$. By (7) failure of injectivity of $Q$ on the positive space requires $f_\theta=0$, $b_\theta<0$. All five sines then agree. Modulo $2\pi$ write the angles as $w$ or $\pi-w$ with $|w|\le\pi/2$ and $j$ of the latter. Closure gives $(5-2j)w+j\pi=0\bmod2\pi$. The cosine sum $(5-2j)\cos w$ is at most one for $j\ge2$. For $j=1$ closure forces $w=\pm\pi/3$ and the sum is $3/2$. For $j=0$ the inequality $5(\sqrt5-1)/4>61/40$ shows that the possibilities $w=0,\pm2\pi/5$ all give a sum above $61/40$. They require $e^{5i\tau}=1$, whereas the thermal sign gives $-1$. Therefore $h_\theta+b_\theta>0$ and $Q$ is bijective on the sterile positive space at every frequency, independently of the background [1, H.4.2].

Use the unitary Fourier transform with factor $e^{-i(k\cdot\mathbf x+\tau t)}$ for columns and the opposite sign for rows, each divided by $\sqrt{625}$. Put $X_{k,\tau}=E_+^\dagger\widehat\psi_\nu(k,\tau)$, $\bar X_{k,\tau}=\widehat{\bar\psi}_\nu(k,\tau)E_+$. The lower row of the equation $H(\theta)\widehat\psi_\nu=h_\theta\widehat\psi_\nu$ gives

$$
 E_-^\dagger\widehat q_\nu(k,\tau)
 =\frac{-i E_-^\dagger f_\theta E_+}{h_\theta+b_\theta}\,X_{k,\tau}.
 \tag{14}
$$

This is a graph over the independent positive coordinates $X$. It also identifies a lost mode. At $(0,\pi)$ the fifth angle is $-\pi$, $f_\theta=0$ and $b_\theta=21/40>0$. The entire column readout vanishes at that frequency. An exchange on **all five** layers would send this zero Fourier combination to a nonzero row combination by (13) and independence of the rows. Our descent concerns exactly the four strict layers.

**The old witnesses.** The product $M_0$ of [5, (15)] uses all positive-chirality column components and all independent rows at time zero. At identity links the preceding free bijectivity applies to every matter component. The product is then nonzero and stays so on an open neighborhood of identity links and constant directions with positive measure by (4). Its time-zero rows cannot be generated by the strict readouts.

For the word $b_\circ$ of [6, (17)], take the positive spin basis used there. Denote the spatial zero mode of $E_+^\dagger\psi_\nu$ with normalization $125^{-1/2}$ by $x_a(t)$. The two factors of the word are $c_1'x_a(1)+c_2'x_a(2)$ for $a=1,2$, where $c_1'=k_2(k_1-k_2)$, $c_2'=k_1^2-k_2^2$. To check these constants, choose $E_-=(v_4-v_5)E_+/\sqrt2$ for this calculation. The square of the difference is $2I$ by the Gram matrix. For $\tau_1=\pi/5,\tau_2=3\pi/5$ write $b_j=-59/40-2\cos\tau_j$, $h_j^2=b_j^2+2\sin^2\tau_j$, $h_j>0$ and $L_j=h_j-b_j$. Pairing opposite frequencies in (14) at zero spatial momentum gives the time convolution coefficients of [6, (15)–(16)] at displacements $a=1,2$,

$$
 k_a=\frac{2}{5}\sum_{j=1}^2\frac{\sqrt2\sin\tau_j\sin(a\tau_j)}{h_j+b_j}
 =\frac{\sqrt2}{5}\sum_{j=1}^2 L_j\frac{\sin(a\tau_j)}{\sin\tau_j}.
$$

Here the mode at $\pi$ contributes zero. Use $\sin(2\tau_j)/\sin\tau_j=2\cos\tau_j$, $\cos\tau_{1,2}=(1\pm\sqrt5)/4$ and $\varphi=(1+\sqrt5)/2$ to get

$$
\begin{aligned}
 k_1&=\tfrac{\sqrt2}{5}(L_1+L_2),\qquad
 k_2=\tfrac{\sqrt2}{5}(\varphi L_1-\varphi^{-1}L_2),\\
 40L_{1,2}&=\sqrt{10241\pm2760\sqrt5}+79\pm20\sqrt5 .
\end{aligned}
$$

The upper signs are for $1$. From $20/9<\sqrt5<9/4$ we have $40L_1<253$, $40L_2>97$ and $\varphi^2>47/18>253/97$. Thus $L_1<\varphi^2 L_2$, giving $k_1-k_2=\sqrt2(\varphi L_2-\varphi^{-1} L_1)/5>0$ and $c_2'-c_1'=k_1(k_1-k_2)>0$. Set all independent variables except the two components of $X_{0,\pi}$ to zero. Then $x_a(t)=(-1)^t(X_{0,\pi})_a/\sqrt5$ and

$$
 b_\circ\ \longmapsto\ \frac{(c_2'-c_1')^2}{5}(X_{0,\pi})_1(X_{0,\pi})_2\ne0 .
$$

Every $q,\bar q$ vanishes under this specialization. Hence even allowing all sites could not regenerate $b_\circ$ from the restricted coordinates. This holds in every fibre and settles the image issue in both quotients.

**Extraction in the singlet.** In block frames the singlet exponent is $2\sum_i X_i\bar X_i$ by (6) and Fourier orthogonality, with $i$ ranging over $1250$ spin and momentum coordinates. Let $\omega_\nu$ extract with $\prod_i(1+2X_i\bar X_i)$ divided only by its own nonzero top coefficient. This gives $\omega_\nu(X_i\bar X_j)=\delta_{ij}/2$ and $\omega_\nu(\bar X_jX_i)=-\delta_{ij}/2$. For two distinct selected pairs the interlaced order $(X_i\bar X_i)(X_j\bar X_j)$ gives $1/4$ by deleting those two density factors. Repeated variables vanish, and all other orders follow by anticommutation and linearity.

For every even sterile word $T$, $\mathcal I_u(T)=2^m\mathcal D(u)\,\omega_\nu(T)$. Indeed, put the charged columns and rows first and the sterile columns and rows last. Moving the sterile columns past the charged rows costs $(-1)^{1250\cdot18750}=1$. In this order the extraction factors because the density is a product on the direct sum and the insertion is even. The charged top coefficient is unchanged. Both the sterile coordinate determinant and the sign $(-1)^{1250\cdot1249/2}=-1$ of grouping the sterile pairs cancel in the sterile ratio. If the charged variables cannot be saturated, both sides vanish, including at unequal ranks. This is an identity of top coefficients and never divides by the charged or integrated vacuum.

Write $r_a(k,t)$ and $\bar r_b(k,t)$ for the spatial transforms of $q^-_{\nu,a},\bar q^+_{\nu,b}$ with factors $125^{-1/2}e^{-ik\cdot\mathbf x}$ and $125^{-1/2}e^{ik\cdot\mathbf x}$ respectively. Equations (13)–(14) give

$$
\begin{aligned}
 \Theta_C r_a(k,2)&=-\sum_b (U_C)_{ba}\bar r_b(k,3),\\
 \omega_\nu(r_a(k,2)\bar r_b(l,3))&=\delta_{kl}\,\mathcal K(k)_{ab},\\
 \mathcal K(k)&=-\frac{i}{10}\sum_{\tau\in\mathcal T}
 e^{-i\tau}\frac{E_-^\dagger f_{(k,\tau)}E_+}{h_{(k,\tau)}+b_{(k,\tau)}} .
\end{aligned}
\tag{15}
$$

The phase is $e^{i\tau(2-3)}$ and the factor $1/10$ is $1/5$ from time and $1/2$ from the density. Suppressing time $2$, take the two invariant polynomials

$$
 k=(2\pi/5,0,0),\qquad
 F_0=r_1(0)r_2(0),\qquad
 F_k=r_1(0)r_2(k)-r_2(0)r_1(k).
 \tag{16}
$$

They are nonzero by (12) and spatial Fourier independence. Put $A=\mathcal K(0)U_C$, $B=\mathcal K(k)U_C$. For a product $r_i(0)r_j(k)$ against $r_a(0)r_b(k)$ the reflected rows occur in order $k,0$. Both minus signs in (15) occur. The surviving pairing of the four variables gives $A_{ai}B_{bj}$, since moving the last column next to its row crosses two variables and each row-first pair gives one minus. At coincident momenta the exchanged pairing has opposite sign. Therefore

$$
\begin{aligned}
 \omega_\nu((\Theta_C F_0)F_0)&=\det A,\\
 \omega_\nu((\Theta_C F_k)F_k)
 &=A_{11}B_{22}+A_{22}B_{11}-A_{21}B_{12}-A_{12}B_{21}\\
 &=\det A\,\operatorname{tr}(\mathcal K(k)\mathcal K(0)^{-1}).
\end{aligned}
\tag{17}
$$

The last line uses the adjugate identity for two by two matrices. In $BA^{-1}$ the common $U_C$ cancels. We verify invertibility and the phase next.

## 5. The phase and the coupled diagonal {#sec-ou-restricted-phase}

Let $v=v_4-v_5$, $G_v=E_-^\dagger v E_+$. The Gram matrix gives $v^2=2I$ and $G_v^\dagger G_v=G_vG_v^\dagger=2I_2$. At spatial momentum zero $f_{(0,\tau)}=v\sin\tau$ and the denominator in (15) is even in $\tau$. Pairing opposite frequencies gives

$$
 \mathcal K(0)=-a_0G_v,\qquad
 a_0=\frac1{10}\sum_{\tau\in\mathcal T}
 \frac{\sin^2\tau}{h_{(0,\tau)}+b_{(0,\tau)}}>0 .
$$

The unpaired frequency $\pi$ contributes zero. For every $C$ this gives $\det A\ne0$. For a real Clifford vector $f_\theta$, the two-spin and four-spin traces satisfy

$$
 \operatorname{tr}(E_-^\dagger f_\theta E_+G_v^\dagger)
 =\operatorname{Tr}(S f_\theta v)=2 f_\theta\cdot v
 =2(\sin\theta_4-\sin\theta_5).
$$

Indeed the Clifford anticommutator gives the full trace, and conjugating by a unit Clifford vector perpendicular to both factors negates $\chi$ while preserving their product, so the trace with $\chi$ vanishes.

For $k$ in (16) put $r=\sum_{j=1}^3 k_j=2\pi/5$ and $y=\tau+r/2$. The ordered inverse product in the free block gives $\theta_5=-\tau-r$. Thus $\sin\theta_4-\sin\theta_5=2\cos(r/2)\sin y$. The substitution $\tau\mapsto-\tau-r$ modulo $2\pi$ permutes $\mathcal T$, exchanges the fourth and fifth angles and sends $y$ to $-y$. It preserves $h+b$ by (5). Using $G_v^{-1}=G_v^\dagger/2$ we obtain

$$
\begin{aligned}
 \operatorname{tr}(\mathcal K(k)\mathcal K(0)^{-1})
 &=\frac{i\cos(r/2)}{5a_0}
   \sum_{\tau\in\mathcal T}\frac{e^{-i\tau}\sin y}{h_{(k,\tau)}+b_{(k,\tau)}}\\
 &=e^{ir/2}\frac{\cos(r/2)}{5a_0}
   \sum_{\tau\in\mathcal T}\frac{\sin^2 y}{h_{(k,\tau)}+b_{(k,\tau)}}
 \ \in\ e^{i\pi/5}(0,\infty).
\end{aligned}
\tag{18}
$$

The cosine part of $e^{-iy}\sin y$ cancels by the permutation, including zero contribution from a fixed angle. The positive denominators, $\cos(\pi/5)>0$ and the presence of nonzero sines give strictness. The phase comes from expressing the time separation in $\tau$ while the symmetry exchanges $\tau$ with $-\tau-r$.

It remains to exhibit a nonzero common factor for the integrated diagonals. The scalar statement from [6, §§4–6, (33)–(35)] needed here is

$$
 \operatorname{Re}\int f_-(y_-) f_+(y_+)\mathcal D(u)\,d\mu_p(u)>0
 \tag{19}
$$

for some continuous invariant $f_\pm$ at each fixed choice (5). [Section B below](#sec-ou-restricted-integral) proves (19) directly in the present conventions, including all hidden variables and the phase. This use of the scalar integral requires no occurrence of the old word in the restricted image.

Define $J_p(f,g)=\mathcal I((\Theta_C f)g)$ for invariant continuous positive-half scalars. It is sesquilinear and independent of $C$. For $f_1=\overline{f_-\circ\vartheta}$, $f_2=f_+$, (10) and (19) give $\operatorname{Re}J_p(f_1,f_2)>0$. At least one of $f_1,f_2,f_1+f_2,f_1+i f_2$ has $J_p(f,f)\ne0$. Otherwise expansion of the last two diagonals gives both the sum and difference of the cross terms zero. This step assumes no Hermitian symmetry of $J_p$.

For this $f$ and $j=0,k$, sterile extraction gives exactly

$$
 \mathcal I((\Theta_C(fF_j))\,fF_j)
 =J_p(f,f)\,\omega_\nu((\Theta_C F_j)F_j).
 \tag{20}
$$

The two common factors $J_p(f,f)$ and $\det A$ are nonzero. Equations (17)–(18) prove the asserted ratio. Two nonzero real values would give a real ratio, even after a common nonzero rescaling. At least one diagonal is therefore nonreal for each spin exchange. All tests used are continuous invariant even elements, and the nonzero integrals also certify their survival in the almost-everywhere quotient.

:::

## 6. Scope of the obstruction {#sec-ou-restricted-scope}

**Which earlier hypotheses apply?** In [5, Theorem 1, Lemma 1] the two closed halves share time zero. The even reflection is onto and sends the fixed-layer algebra into the intersection. The strict full-field proof [6, (12), (17)] needs the image to contain the common square-zero $b_\circ$. Section 4 excludes these witnesses from the present test. The second Chern character integral $15000$ in [5, Theorem 2, (26)–(29)] is on a four-torus of backgrounds for the full linear coordinate bundle. Orientation reversal obstructs a continuous conjugate-linear lift on that full algebra. Equation (13) acts on a smaller image. The ordered wall histories discussed in [1, H.4.1] and [5, §6] use a different product, and the bosonic integration in [4] omits $\mathcal D$. The four-axis positive determinant and the reciprocal positive determinant in the five-step relative line are distinguished also in [11].

Kikukawa and Usui [7, §§II–IV] use the free four-axis operator $D_{\rm ov}=(1+X_{\rm w}/\sqrt{X_{\rm w}^\dagger X_{\rm w}})/2$ with $X_{\rm w}=D_W-m_{\rm w}$, $0<m_{\rm w}\le1$. They sum signed images on $[-L+1,L]^4$ with periodic space and antiperiodic time, using link reflection $t\mapsto1-t$, conjugation, order reversal and $\gamma_0$ exchange. Their $e^{+A}$ expectation is normalized and the chiral bases can be chosen with unit Jacobian. For negative $\widehat\gamma_5=\gamma_5(1-2D_{\rm ov})$ columns and positive $\gamma_5$ rows the tests use $\psi_{-\alpha_-},\bar\psi_{-\alpha_+}$, $\alpha_-=3,4$, $\alpha_+=1,2$. They explicitly omit $\psi_{-\alpha_+}$. Their off-diagonal contractions reduce the test to free Dirac positivity. Their §V Yukawa extension has no fluctuating gauge field of (4). The component restriction motivates (2), while the phase in (18) uses the fifth step absent there.

Lu and Shao [8, §§1, 2, 3.2] distinguish the restricted readouts from the entire projected algebra. They use the free standard overlap on $\mathbb Z^d$, $d=2,4$, with $H_{\rm w}=\gamma_5(D_W-1)$ and $D_{\rm ov}=1+\gamma_5\operatorname{sgn}H_{\rm w}$. Their obstruction concerns relation-preserving antilinear involutions with reflection and translation covariance and linear kernels decaying exponentially about the reflected site. Commuting with $U(1)$ forces row-column exchange. In four dimensions their momentum-bundle obstruction also treats mixing without that symmetry. Exact exchange of halves is not required. This is compatible with their discussion of restricted positivity, and supplies no sign for (20).

Hsu [9, §1, F.5] works at fixed spacing and volume with even time extent, two site planes, antiperiodic time, arbitrary spatial spin structure, zero theta angle and zero Yukawa coupling. A fixed collar fraction in $(0,1/2)$ gives product connections near the planes while reproducing the links. The short transports and homotopy use $C\epsilon<1/8$, $C_{\rm box}\epsilon<1/8$, $C_{\rm vol}\epsilon<1/2$ in that paper's notation. A real reflection-invariant Wilson–Higgs measure with site cutoff and nonnegative inversion-symmetric admissible plaquette factors splits at fixed plane data. The Higgs enters there through the bosonic measure. The continuum operator $\nabla_t+i\sigma_j\nabla_j$ uses $(\mathbf{10}\oplus\overline{\mathbf5})^{\oplus3}$. Its determinant-line sources retain zero modes. The ordinary zeta–Quillen metric and a parallel Bismut–Freed frame use positive references for the twelfth power on weak doublets and for singlets. The tests use projected smooth interior profiles, continuous half coefficients and the degreewise uniform $L^2$ limits of Lemma 19. Conjugation and order reversal send normal variables to $-\bar q_L,-q_L$ on reflected profiles and keep the second antiperiodic gluing sign. The phase comparison and Gram argument yield unnormalized positivity without a boundary inverse. Strict positivity for normalization is separate. These continuum profiles and that phase have no established identification with (2), (9).

Liu [10, §§1, 2, 7, 8] takes exact links of prescribed smooth fields in a periodic frame of the trivial $SU(5)$ bundle on a fixed torus, with at least one antiperiodic direction. Spatial reversal matches chiralities at corresponding references. The massless standard overlap with Wilson mass parameter one and Craig's measure is compared to a parallel-frame continuum determinant as the spacing tends to zero. Theorems 1, 6 and 8(a) require a uniform continuum Dirac inverse bound and respectively a $\mathcal W_0$ bound with Fourier tail control, a $\mathcal W_3$ bound for logarithmic matching with a gauge counterterm, and a $\mathcal W_1$ bound for the collar phase. Theorem 8(b) matches the quadratic log modulus on bounded sets with fixed finite Fourier support. The gap of (6) supplies no continuum inverse bound or passage to a fluctuating integral.

The comparison is confined to the [passages cited below](#sec-ou-restricted-references). None of the results identified there gives both the four-layer independence in (12) and the coupled reflection result for (2)–(3).

**Physical scope.** The theorem tests the ordinary thermal box with the given light content, strict layers, product and constant spin exchange. It does not decide other images, field-dependent reflections, interacting replacements for the free singlet, other volumes or spin structures, or a continuum theory. It gives no sign or nonvanishing theorem for $\mathcal I(1)$. No temperature, volume or spacing limit was taken.

RH is supplied only as $\rho=1/2+i\gamma_\rho$ for nontrivial zeros. Counting with analytic multiplicity, isolation and explicit-formula estimates have separate premises. Neither RH nor an arithmetic clock enters the proof. The distinction between an underlying space and a readout is realized here by the lost Fourier mode and (12). The Hopf readout in [14] supplies no identity for these exterior coordinates. The argument uses ordinary finite-dimensional analysis and integration and asserts no kernel result of either kind discussed in [13].

Under the requirement of a single master connection without post hoc fitting the balance remains **4/4 MODEL, 0/4 first principles** [5, §7], [12]. All four requirements remain.

1. Derive gauge couplings, the absolute mass unit, the Higgs potential and mass and $v/M_P\sim10^{-17}$ from that action with continuum matching, heavy thresholds, higher loops and Planck-scale gravity.
2. Select exactly three interacting chiral generations, control mirror decoupling and obtain a strictly local gauge-invariant four-dimensional measure with a doubler-free continuum limit.
3. In the same vacuum derive transferable Yukawa matrices, CKM and PMNS mixing, CP laws and the neutrino mass operator with heavy-sector feedback. Decide all-order ultraviolet vanishing of dimension-six coefficients such as that of $qqq\ell/M_P^2$ and predict the proton lifetime.
4. Derive Lorentzian diffeomorphism-covariant four-dimensional propagation of massless helicities $\pm2$ and Newton normalization from deficits and common-clock loads. Obtain positive $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$ with electroweak potential and cutoff control, without assuming the cosmic horizon.

## A. Independence on all four observed layers {#sec-ou-restricted-independence}

**The free margin.** In (5) four angles $\pi/3$ and fifth angle $2\pi/3$ give $h_\theta=1/40$. For the other bound suppose $h_\theta\le e=1/1000$. Then $|b_\theta|\le e$ and $\sum_i|\sin\theta_i-\bar s|\le\sqrt5 e$. Some cosine exceeds $3/10$, and squared sines differ by at most $4e$. Hence all absolute cosines exceed $\sqrt{9/100-4e}>2/7$. Between the extreme sines the derivative of $\arcsin$ is at most $7/2$. Put $w=\arcsin\bar s$ and replace each angle by $w$ or $\pi-w$ according to its cosine sign. The sum of angular errors modulo $2\pi$ is less than $8e$. With $j$ negative cosines and $d'=5-2j$, Lipschitz continuity of cosine and closure give an integer $l$ with

$$
 |d'\cos w-61/40|<9e,\qquad |d'w+j\pi-2\pi l|<8e .
$$

The first bound forces $j=0,1$. The angle $w_*=(2\pi l-j\pi)/d'$ differs from $w\in[-\pi/2,\pi/2]$ by less than $8e/d'$, so its possibilities are $0,\pm2\pi/5$ or $\pm\pi/3$ respectively. Thus $d'\cos w_*$ is one of $5,5(\sqrt5-1)/4,3/2$. Each has distance from $61/40$ greater than $1/50$, using $\sqrt5>559/250$. Yet the two bounds give distance less than $17e<1/50$. Compactness now gives the strict lower bound.

**A consequence of the input gap.** We prove (12) uniformly, without an inverse for the charged Weyl map. Write $A_j=(T_j-T_j^\dagger)/(2i)$, $B_j=(T_j+T_j^\dagger)/2$, $D_b=61/40-\sum_j B_j$ and $F=\sum_j v_j A_j$, summing over all five steps. Then

$$
 H=\chi(D_b+iF),\qquad H^2=D_b^2+F^2+i[D_b,F].
$$

For distinct coordinate shifts the two orders have the same wrap signs and differ by a plaquette transport, so $\|[T_i,T_j]\|\le a$ by (4) [4, (11)]. Taking inverses preserves the bound by unitary multiplication. Commuting a coordinate step past the ordered fifth costs at most $3a$ by telescoping. These bounds apply also to $[B_i,A_j]$ by averaging, and the same-index terms vanish. Since $\|v_i\|=2/\sqrt5<1$ and the squares commute with $\chi$,

$$
 \|QH^2S\|\le(12+8\cdot3)a=36a .
$$

Let $D_+=Q|H|Q$, $D_-=S|H|S$ on their respective ranges, $Y=Q|H|S$. Both compressions are at least $g_0 I$. The equation $D_+Y+YD_-=QH^2S$ gives

$$
 Y=\int_0^\infty e^{-tD_+}(QH^2S)e^{-tD_-}\,dt,\qquad
 \|Y\|\le18a/g_0 .
$$

Differentiate $e^{-tD_+}Ye^{-tD_-}$ and use its vanishing limit. If $Pw=0$ and $Sw=w$ then $Hw=-|H|w$ and $QHw=iFw$, so

$$
 \|Fw\|\le (18a/g_0)\|w\|\le\frac{3}{4N}\|w\| .
 \tag{21}
$$

**Comparison with angles.** Center the integer window of [4, §2.3] to reduce the shift error. Take

$$
\begin{aligned}
 d_N(j)&=(N+1)^{-1/2}\sin\frac{\pi(j+N+1)}{2N+2}
 \quad(-N\le j\le N),\\
 w_N(n)&=\prod_{i=1}^4d_N(n_i),\qquad
 T^n=T_1^{n_1}T_2^{n_2}T_3^{n_3}T_4^{n_4},\\
 (\mathcal J w)(\theta)&=\sum_{n\in\mathbb Z^4} w_N(n)e^{-in\cdot\theta}T^n w .
\end{aligned}
\tag{22}
$$

Extend $d_N$ by zero. Summing squared sines by the geometric series gives norm one. Its two adjacent values sum to $2\cos(\pi/(2N+2))d_N(j)$ on the window, so the norm of its first difference is $2\sin(\pi/(4N+4))\le\pi/(2N+2)$. Character orthogonality for probability Haar measure on $\mathbb T^4$ and unitarity of $T^n$ make $\mathcal J$ isometric, even for repeated endpoints on the box.

For multiplication $M_i=e^{i\theta_i}$ the error $\mathcal J T_i-M_i\mathcal J$ has coefficient at $n$ given by

$$
 w_N(n)(T^nT_i-T^{n+\hat i})+
 (w_N(n)-w_N(n+\hat i))T^{n+\hat i}.
$$

Move the last step past at most $(4-i)N$ factors of either sign in the first term. By orthogonality separately for each term and then the triangle inequality, the error is at most $e_i=\pi/(2N+2)+(4-i)Na$. The inverse error has the same norm since it equals $-M_i^\dagger(\mathcal J T_i-M_i\mathcal J)T_i^\dagger$. The product and its inverse cost at most $\sum_{i=1}^4 e_i$. Taking each difference of forward and inverse steps divided by $2i$ preserves its bound. As $\mathcal J$ acts trivially on spin, multiplication by $f_\theta$ satisfies $\|f_\theta\mathcal J-\mathcal J F\|\le 2\sum_{i=1}^4 e_i$, counting the first four shifts and the fifth separately. Now (21) gives

$$
\begin{aligned}
 \|f_\theta\mathcal J w\|_2
 &\le \left(\frac{3}{4N}+2\sum_{i=1}^4e_i\right)\|w\|\\
 &\le\left(\frac{3}{4N}+\frac{4\pi}{N+1}+12Na\right)\|w\|
 \le\frac{49}{128}c_*\|w\| .
\end{aligned}
\tag{23}
$$

Here $3/(4N)<c_*/128$, $4\pi/(N+1)<c_*/8$ and $12Na\le c_*/4$. The comparison acts on the actual ordered steps, including the fifth. In particular the shift bounds from (22) are independent of (21). Applying them to the hopping pairs as before (33) gives $\|\mathcal J H-H(\theta)\mathcal J\|\le2\sum_{i=1}^4 e_i<3c_*/8$. By (7), $\|Hw\|\ge(c_0-2\sum_{i=1}^4e_i)\|w\|$ for arbitrary spinors, recovering the input gap used above.

**Separation on a time orbit.** Fix the spatial angles and let $l=0,\ldots,4$. Among the time angles $\tau+2\pi l/5$ at most one point has $|f_\theta|\le1/45$. Suppose two do. Order them and choose lifts so their time angles differ by $2\kappa$ with $\kappa=\pi/5$ or $2\pi/5$. Their fifth angles then differ by $-2\kappa$. Let $m_s$ be the mean of the three unchanged spatial sines. Each fourth or fifth sine $z$ at either point satisfies $|z-m_s|\le2/(45\sqrt3)$, since the coefficient vector of this difference has sum zero and norm $2/\sqrt3$ in (5). Each spatial sine differs from the fourth by at most $\sqrt2/45$ for the same reason.

Call the two midpoints $\mu_4,\mu_5$. The absolute sine difference in coordinate $i=4,5$ is $2|\cos\mu_i|\sin\kappa$. Bounding it through the shared mean gives

$$
 |\cos\mu_i|\le \frac{2}{45\sqrt3\sin\kappa}<\sin(1/20)
 \qquad(i=4,5).
$$

Here $\sin\kappa\ge\sin(\pi/5)>4/7$, $\sqrt3>5/3$ and $\sin(1/20)>49/1000$ by the cubic lower bound for sine. The distance of each midpoint from an odd multiple of $\pi/2$ is less than $1/20$. Subtracting or adding $\kappa$, an even multiple of $\pi/10$, puts the fourth and fifth angles of the first point within $1/20$ of odd multiples of $\pi/10$.

The two fourth sines average to $\sin\mu_4\cos\kappa$. This differs from a signed $\cos\kappa$ by at most $(1/20)^2/2$, using $1-\cos x\le x^2/2$. Each spatial sine is therefore within $\sqrt2/45+1/800<1/30$ of the same signed value. Throughout that interval the absolute sine is less than $\cos(\pi/5)+1/30<\sqrt3/2$, so the derivative of $\arcsin$ is at most two. Both branches at the comparison value give odd multiples of $\pi/10$ since $\pi/2-\kappa$ is such a multiple. Matching the cosine sign bounds each spatial angular error by $1/15$. The five comparison angles sum to an odd multiple of $\pi/10$, whose distance from $2\pi\mathbb Z$ is at least $\pi/10$. The actual sum belongs to $2\pi\mathbb Z$ and the discrepancy modulo $2\pi$ is less than $2/20+3/15=3/10<\pi/10$. This contradiction includes the threshold equality.

**Using the missing layer.** Suppose now $w$ also vanishes at time zero. Let $W_l=(\mathcal J w)(\theta_1,\theta_2,\theta_3,\tau+2\pi l/5)$. At time $t$, whenever $n_4=-t\bmod5$, the endpoint has time zero and $T^n w$ vanishes there. Character summation in (22) selects exactly these terms, giving

$$
 \sum_{l=0}^4 e^{-2\pi i lt/5}W_l(\mathbf x,t)=0.
$$

In particular the squared norm of any one $W_l$ is at most four times the sum of the other squared norms, by Cauchy–Schwarz at each site. Off the possible single small point at least a fifth of the total squared norm remains. By (7) multiplication by $f_\theta$ scales norms by $|f_\theta|$. Sum the squared norms on each orbit and integrate over the torus. Translation invariance counts each integral five times. Cancelling this multiplicity and taking square roots yields

$$
 \|f_\theta\mathcal J w\|_2\ge\frac{1}{45\sqrt5}\|\mathcal J w\|_2
 =\frac{1}{45\sqrt5}\|w\| .
$$

Since $\sqrt5<9/4$ we have $49c_*/128\le49/5120<1/(45\sqrt5)$. Together with (23) this proves (12).

## B. A nonzero scalar moment with all hidden data integrated {#sec-ou-restricted-integral}

We give the scalar part of the argument of [6, §§4–6] for (19). Fix (5) throughout. Write $y=(y_+,y_-)$ and let $z$ consist of all directions and spatial links at time zero and all positive time links starting at $0,2,4$. On $(y,z)$ we have $\lambda=\lambda_{\rm vis}\otimes\lambda_{\rm hid}$. We first constrain every possible completion at a boundary of the visible data, then evaluate the phase there. Only nearby interior data will be used for the nonzero integral.

### B.1. A family of visible fields {#sec-ou-restricted-family}

Use

$$
\begin{aligned}
 \xi&=\pi/10,\qquad \tau_d=2\arcsin(d/2),\\
 g(v,w)&=(e^{iv}I_3,\operatorname{diag}(e^{-i(3v+w)},e^{iw})),\\
 G_j(r)&=g(\xi+jr\omega,r\tau_d),\quad 0\le r\le1,\quad j=0,1,2,\\
 (j_0,j_1,j_2,j_3,j_4)&=(1,0,0,1,2).
\end{aligned}
\tag{24}
$$

The determinants multiply to one. In $\mathcal R$, negating the defining weights for the dual and adding pairs for the exterior square gives the following labels for $\exp(i(qv+\ell w))$. Here $q$ in a label denotes an integer.

$$
\begin{array}{c|rrrrrrr}
 &V^*&(\mathbb C e_1)^*&(\mathbb C e_2)^*&\Lambda^2 V&
 V\wedge e_1&V\wedge e_2&\Lambda^2 W\\ \hline
 q&-1&3&0&2&-2&1&-3\\
 \ell&0&1&-1&0&-1&1&0\\
 \dim&3&1&1&3&3&3&1
\end{array}
\tag{25}
$$

Choose $\omega$ from

$$
 a^2=\|\mathcal R(g(\omega,0))-I\|_{\rm HS}^2
 =4\big(6\sin^2(\omega/2)+6\sin^2\omega+2\sin^2(3\omega/2)\big).
 \tag{26}
$$

By (5), $a\le c_*^2/(1536\pi)<10^{-6}$, $d\le1/640$ and $0<\tau_d\le\pi d/2<1/100$. The right side increases strictly from zero on $[0,a]$. Since $\sin(a/2)\ge a/\pi$, its first term alone at $a$ exceeds $a^2$. Thus $0<\omega<a$ exists uniquely.

Take $n=e_2$, time links identity and all three spatial links on layer $t$ equal to $G_{j_t}(r)$. Keep their visible data $y(r)$. In this completion spatial plaquettes are flat and temporal plaquettes have zero defect or the defect in (26) at $r\omega$. Spatial edge defects equal $2\sin(r\tau_d/2)$ and temporal defects vanish. Thus for $r<1$ a strict completion exists. The displayed completion at $1$ belongs to the support by simultaneous approximation, with zero weight.

### B.2. Every completion over the endpoint {#sec-ou-restricted-completions}

Assume only the weak cutoff inequalities over $y(1)$. For each $x\in\Sigma$ apply a gauge change at $(x,0)$ by $U_4(x,0)^{-1}$, making $U_4(x,0)=I$ and leaving $y(1)$ fixed. Use

$$
 V_j=\mathcal R(G_j(1)),\quad S_i(x)=\mathcal R(U_i(x,0)),\quad
 K(x)=\mathcal R(U_4(x,2)),\quad R_x=\mathcal R(U_4(x,4)).
$$

For $x'=x+\hat i$, $i=1,2,3$, the two routes around the respective time plaquettes satisfy

$$
\begin{aligned}
 \|V_0 K(x')-K(x)V_1\|_{\rm HS}&\le a,\\
 \|S_i(x)-V_0\|_{\rm HS}&\le a,\qquad
 \|V_2 R_{x'}-R_x S_i(x)\|_{\rm HS}\le a .
\end{aligned}
\tag{27}
$$

Put $M(x)=K(x)$ or $R_x$ and $(b,e)=(0,1)$ or $(2,0)$ respectively. Let $u,v$ be the unit rows of $M(x)V_e,V_bM(x')$ at the same index $j$. Set $M_\Sigma=3|\Sigma|$, $\phi_{j,b}=q_j(\xi+b\omega)+\ell_j\tau_d$ with labels repeated by multiplicity. The spatial transform $\widehat M_{jh}(l)=125^{-1/2}\sum_x e^{-2\pi i l\cdot x/5}M_{jh}(x)$ gives

$$
\begin{aligned}
 \sum_{x,i}\operatorname{Re}\langle u,v\rangle
 &=\sum_{h,l}|\widehat M_{jh}(l)|^2
       \sum_{i=1}^3\cos(\phi_{j,b}-\phi_{h,e}+2\pi l_i/5)\\
 &\le M_\Sigma\cos((b-e)q_j\omega).
\end{aligned}
\tag{28}
$$

Indeed the squared Fourier coefficients sum to $|\Sigma|$. For matching labels $|(b-e)q_j\omega|\le6\omega<\pi/5$, so each cosine is uniquely maximal at $l_i=0$. Distinct labels mix only in $W^*$ or $V\otimes W$. There $|q_j-q_h|=3$, $|\ell_j-\ell_h|=2$, so the angular distance to $(2\pi/5)\mathbb Z$ is at least $\pi/10-2\tau_d-12\omega>1/4$. Equality in (28) therefore forces zero spatial frequency and matching labels in that row.

For $K$, summing $\|v-u\|^2$ over the rows and $x,i$ gives at least $M_\Sigma\sum_j2(1-\cos(q_j\omega))=M_\Sigma a^2$. The first line of (27) exhausts this bound, so every row realizes equality in (28).

For $R_x$, let $w$ be the row of $R_xS_i(x)$ at index $j$. Since $\|w\|=1$, (28) and Cauchy–Schwarz give

$$
\begin{aligned}
 \sum_{x,i}(\|w-u\|^2+\|w-v\|^2)
 &\ge4M_\Sigma-2\sum_{x,i}\|u+v\|\\
 &\ge4M_\Sigma-2M_\Sigma\sqrt{2+2\cos(2q_j\omega)}\\
 &=4M_\Sigma(1-\cos(q_j\omega)).
\end{aligned}
\tag{29}
$$

The first line maximizes $\operatorname{Re}\langle w,u+v\rangle$. For the second use $\sum\|u+v\|^2=2M_\Sigma+2\sum\operatorname{Re}\langle u,v\rangle$ and $\cos(q_j\omega)>0$. Summing over rows gives $2M_\Sigma a^2$, the full upper bound from the last two inequalities of (27) by unitarity of $R_x$. Thus every row of $R_x$ attains equality in (28). With constant, label-preserving $R_x$ we have $v=e^{2iq_j\omega}u$. Hence $u+v\ne0$ and equality in the first line forces $w=(u+v)/\|u+v\|=e^{iq_j\omega}u$. This gives $R_x S_i(x)=R_x V_1$. Faithfulness of $D^*$ recovers the spatial links $G_1(1)$ on the missing layer, and the two time transports are spatially constant with diagonal weak blocks because both dual weak lines are preserved.

Finally the weak spatial eigenangles at time zero are $-3(\xi+\omega)-\tau_d$ and $\tau_d$. The distance of the first from $(2\pi/5)\mathbb Z$ is at least $\pi/10-3\omega-\tau_d>\tau_d$. For the second the nearest shift is uniquely zero. In the spatial Fourier transform of $n(x,0)$ an eigenangle $\theta$ and frequency $l$ contribute the squared coefficient times $\sum_i|1-e^{i(\theta+2\pi l_i/5)}|^2$ to the sum of squared spatial edge defects. This multiplier has minimum $3d^2$, unique to the constant second component. The total squared norm is $|\Sigma|$, so the lower bound $3|\Sigma|d^2$ equals the cutoff upper bound. Thus $n(x,0)=e^{i\psi}e_2$ with a single phase. All temporal edge conditions still apply, and the color holonomies remain unrestricted beyond the stated conditions.

### B.3. No zero along the aligned path {#sec-ou-restricted-path}

At any completion over $y(1)$ in the support, perform the preceding gauge choice. Equation (10) is unchanged. Alignment in (8) is constant on each layer and diagonal in the weak block. A time link in the aligned input has second weak entry $e^{i\psi_t}$ with $|\psi_t|\le\tau_d$ by the temporal edge condition. Since $R(e^{i\psi_t}e_2)=\operatorname{diag}(e^{-i\psi_t},e^{i\psi_t})$, on the path that entry is $e^{is\psi_t}$, and the first entry is the weak determinant times $e^{-is\psi_t}$. This includes the temporal wrap, whose spin sign stays in $T_4$. All three spatial links on layer $t$ along the path are

$$
 g(\xi+j_t\omega,s\tau_d).
 \tag{30}
$$

The time step is spatially constant. Thus (25) gives preserved label spaces throughout.

We prove injection of $Q$ on $\operatorname{ran}P_s$. The sterile case was proved in §4. For the remaining $q=0$ label $(0,-1)$, the three spatial phases $-s\tau_d$ commute with the time step. At $s>0$, $2\pi k_i/5-s\tau_d$ cannot be one of the exceptional angles $0,\pm2\pi/5$ in §4. At $s=0$ the time links on this line are one, so antiperiodicity excludes those exceptions.

For the $q\ne0$ labels let $\widetilde H_s$ delete $j_t\omega$ from (30) and keep the time step unchanged. On each label the comparison spatial phases are scalar and constant, hence the four shifts commute even if the color transports at different times do not. On simultaneous eigenspaces the angles in (7) have

$$
 \theta_i=2\pi k_i/5+q\xi+\ell s\tau_d\quad(1\le i\le3),\qquad
 \theta_5=-\sum_{i=1}^4\theta_i ,
 \tag{31}
$$

with arbitrary time eigenangle. This is an operator comparison only.

We claim $b_\theta\le0$ implies $|f_\theta|>1/200$ in (31). Otherwise all sines are within $1/200$ of their mean and some cosine is at least $61/200$. Squared sines differ by at most $2/100$, so every absolute cosine exceeds $1/4$. The inverse sine derivative is at most four between the extreme sines. With $w_i=\arcsin(\sin\theta_i)$, $w=\arcsin\bar s$ we have $|w_i-w|\le1/50$. Modulo $2\pi$ write the angles as $w_i$ or $\pi-w_i$ with $j$ of the latter. Then

$$
 \left|\sum_i\cos\theta_i-(5-2j)\cos w\right|\le1/10,\qquad
 \operatorname{dist}((5-2j)w+j\pi,2\pi\mathbb Z)\le1/10 .
 \tag{32}
$$

For $j\ge2$ the sum is at most $11/10<61/40$. For $j=0$ the distance of each angle from $(2\pi/5)\mathbb Z$ is at most $1/25$, but since $1\le|q|\le3$, (31) gives spatial distance at least $\pi/10-\tau_d$. For $j=1$ the only possible centers of $w$ in the principal interval are $\pm\pi/3$. The distance of $w$ from its center is at most $1/30$. Modulo $2\pi$ the distance of each angle from $\pm\pi/3$ or $\pm2\pi/3$ would be at most $1/50+1/30$. The unperturbed spatial angles are multiples of $\pi/10$, at distance at least $\pi/30$ from that set, and $\pi/30-\tau_d>1/50+1/30$. This proves the claim.

After multiplication by $\chi$ each hopping pair has coefficients $(v_i-I)/2,-(v_i+I)/2$. On either eigenspace of $v_i$ with eigenvalue $\pm2/\sqrt5$ the absolute coefficients sum to one. Hence $h_\theta\le61/40+5<7$ and a change of a unitary step bounds the change of its pair in norm. For $b_\theta\le0$ rationalizing gives $(1+b_\theta/h_\theta)/2\ge |f_\theta|^2/(4h_\theta^2)$. For $b_\theta>0$ the left side exceeds $1/2$. With $\widetilde P_s$ the comparison positive projection, (7) and its compression identity give

$$
 \|Qv\|\ge\|v\|/2800\quad(v\in\operatorname{ran}\widetilde P_s),\qquad
 \|H_s-\widetilde H_s\|\le36\omega,\qquad H_s=H(U'_s).
 \tag{33}
$$

Indeed each of the three spatial shifts changes by at most $|q|j_t\omega\le6\omega$ uniformly and the ordered inverse product costs at most $18\omega$ more.

On these labels set $\widetilde R=I-\widetilde P_s$, $T=\widetilde R|_{\operatorname{ran}P_s}$, $A=-\widetilde H_s|_{\operatorname{ran}\widetilde R}\ge c_0 I$, $B=H_s|_{\operatorname{ran}P_s}>0$. Then $AT+TB=\widetilde R(H_s-\widetilde H_s)|_{\operatorname{ran}P_s}$. Integrating the derivative of $e^{-tA}Te^{-tB}$ as in [§A](#sec-ou-restricted-independence) gives

$$
 \|T\|\le36\omega/c_0
 <\frac{36c_*^2}{1536\pi c_0}
 \le\frac{36}{1536\pi\cdot40}<1/5000 .
 \tag{34}
$$

A unit vector in $\operatorname{ran}P_s$ has comparison projection of norm at least $1-\|T\|$. Its $Q$ norm is at least $(1-\|T\|)/2800-\|T\|>0$. This proves injection for every $s$ and all labels, a separate estimate beyond the Wilson gap.

### B.4. Sign in the prescribed volume {#sec-ou-restricted-sign}

Let $\mathcal S_{12}$ exchange the first two spatial coordinates, $\gamma_\perp=(\gamma_1-\gamma_2)/\sqrt2$ and $\mathcal U=i\chi\gamma_\perp\mathcal S_{12}$. This is a Hermitian unitary involution. Conjugation of a Clifford vector gives $-\gamma_\perp v\gamma_\perp=v-\{\gamma_\perp,v\}\gamma_\perp$. It interchanges $\gamma_1,\gamma_2$, fixes $\gamma_3,\gamma_4$, negates $\chi$ and exchanges $v_1,v_2$ with the remaining $v_i$ fixed. In (30) the spatial shifts commute and the time step is spatially constant. Exchanging $T_1,T_2$ without moving $T_4$ leaves the ordered $T_5$ unchanged. Thus

$$
 \mathcal U H_s\mathcal U=-H_s,\qquad
 \mathcal U P_s\mathcal U=I-P_s,\qquad \mathcal U Q\mathcal U=I-Q .
$$

By the gap, $P_s$ has rank $m$ and the injections of B.3 are bijections. This spatial symmetry is used only on the boundary family.

Choose paired frames $p^{(0)},q^{(0)}$ at the parallel endpoint and set $p^{(s)}=K_s p^{(0)}$. Conjugation by $\mathcal U$ fixes $[\dot P_s,P_s]$ because $[-\dot P_s,I-P_s]=[\dot P_s,P_s]$. Hence $K_s$ commutes with $\mathcal U$ by uniqueness and $\det K_s=1$ by tracelessness. The completed frames give a unitary

$$
\begin{aligned}
 A_s&=[q^{(0)},\mathcal U q^{(0)}]^\dagger[p^{(s)},\mathcal U p^{(s)}]
 =\begin{pmatrix}M_s&N_s\\N_s&M_s\end{pmatrix},\\
 M_s&=(q^{(0)})^\dagger p^{(s)},\qquad
 \det A_s=\det K_s\,\det A_0=\det A_0 .
\end{aligned}
\tag{35}
$$

Since $M_s$ is invertible, block elimination gives $\det A_s=\det M_s\det(M_s-N_sM_s^{-1}N_s)$. The inverse of the second matrix is the lower right block of $A_s^{-1}=A_s^\dagger$, namely $M_s^\dagger$. Thus $\det M_s=\det A_0\,\overline{\det M_s}$.

At $s=0$ the projection between the two spaces intertwines $J$. The positive factor of its polar decomposition has positive determinant. The unitary factor intertwines $J$ as well, since the positive square root of the squared modulus commutes with $J$, so it takes paired bases to paired bases. Hence $\det M_0>0$ and $\det A_0=1$. The continuous nonzero determinant stays real and positive. At $s=1$ return both frames by $F_{\rm g}$, giving $e_F=\sigma$ exactly by (9). Gauge invariance undoes the change on layer zero. We have proved

$$
 \mathcal D(y(1),z)>0\qquad ((y(1),z)\in\overline\Omega).
 \tag{36}
$$

### B.5. Integration and localization {#sec-ou-restricted-localization}

Impose $0\le r<1$ and $W_p(y(r),z)>0$ and take the compact closure of these pairs $(r,z)$. Its fibre at $1$ is nonempty by B.1 and maps into the support. The continuous $\operatorname{Re}\mathcal D$ has a strictly positive minimum on this fibre by (36). When $r<1$ is sufficiently close to $1$, half that minimum gives a uniform lower bound $\eta>0$ for $\operatorname{Re}\mathcal D(y(r),z)$ over every strict completion. Otherwise a convergent subsequence with $r\to1$ and values below half the minimum contradicts continuity.

Extend $W_p\mathcal D$ by zero outside the support. The extension is continuous on the full compact product since $\mathcal D$ is bounded on the support and $W_p$ vanishes on its boundary. Consequently

$$
\begin{aligned}
 J(y)&=\int W_p(y,z)\mathcal D(y,z)\,d\lambda_{\rm hid}(z),\\
 \operatorname{Re}J(y(r))&\ge\eta\int W_p(y(r),z)\,d\lambda_{\rm hid}(z)>0
\end{aligned}
\tag{37}
$$

for such $r$, and $J$ is continuous by uniform continuity of the integrand. Strictness follows from the open neighborhood of a strict completion in B.1 and full support of the reference probability. This integrates each hidden variable once. There is no conditioning on a zero-weight event.

Independent gauge changes on the two strict halves extend by the identity at time zero. The induced change of hidden variables preserves Haar and round probability. By (4), (9)–(10), $J$ is constant on products of the two half orbits. Fix $r<1$ as in (37). The points $y_\pm(r)$ have compact orbits $\mathcal O_\pm$. Use the invariant product Euclidean metric on matrices and directions. By continuity and compactness there is $\epsilon>0$ such that whenever both distances to the respective orbits are less than $\epsilon$ we have $\operatorname{Re}J>0$. Set

$$
 f_\pm(y_\pm)=\big(1-\operatorname{dist}(y_\pm,\mathcal O_\pm)/\epsilon\big)_+ .
$$

These continuous invariant coefficients have product positive in an open neighborhood of $y(r)$. Fubini and full support of the visible probability give

$$
 \operatorname{Re}\int f_- f_+\mathcal D\,d\mu_p
 =Z_p^{-1}\int f_- f_+\operatorname{Re}J(y)\,d\lambda_{\rm vis}(y)>0 .
$$

This proves (19). The neighborhoods may depend on the parameters. Only the visible argument approached the boundary. Neither the law nor its power nor any normalized fermionic expectation was taken to a limit.

Equation (19) completes the proof that the two reflected values in [§5](#sec-ou-restricted-phase) can have a nonzero common scalar factor. The free singlet here is a summand of the light fields. [H.5](appendix-h-h16-quadratic-factor.md) returns to the mirror wall itself and asks whether an independent free fermion mode can split off from its interactions.

## Sources and passage boundaries {#sec-ou-restricted-references}

Items 1–6 link to the full English texts on the five-step Weyl fields and their reflection tests. Items 1–5 and the contextual passages in 11–14 refer to the same edition. Item 6 refers to a separate original manuscript. The locators identify the passages used here.

1. *Omega Unification*, [H.4, common sources](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-h16-common-sources.md), H.4.1 (2)–(3), H.4.2, H.4.5–6.
2. Ibid., [A weak Higgs doublet and the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md), theorem part 2, §§4–6.
3. Ibid., [Exponential locality of the Higgs measure current on the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-native-higgs-current-locality.md), §§1–7, (6), (10)–(12), (18).
4. Ibid., [A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md), Theorem 1, §§2.1–2.6, (10)–(14), (21)–(25).
5. Ibid., [Reflection obstructions for five-step Weyl fields on closed half-lattices](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md), Theorems 1–2, §2, Lemma 1, (15)–(17), (26)–(29), §§6–7.
6. Ibid., [Failure of reflection positivity for five-step Weyl fields on strict half-lattices](https://github.com/the-omega-institute/trureturing-books/blob/44685a9c0bdbabd2d888d078a17b1d67af3aa13f/books/omega-unification/en/appendix-h-native-weyl-strict-half-obstruction.md), original manuscript, §§1–3, (12)–(18), §§4–6, (19)–(35). [Formalization request 4458](https://github.com/the-omega-institute/trureturing-requests/issues/4458).
7. Kikukawa and Usui, [Reflection Positivity of Free Overlap Fermions](https://arxiv.org/abs/1005.3751), complete [REVTeX source](https://arxiv.org/src/1005.3751), active §§II–V, especially IV, lines 791–887, exclusion at 869 and contractions at 877–885.
8. Lu and Shao, [On reflection positivity of lattice chiral fermions](https://arxiv.org/html/2611.20084v1), §§1, 2, 3.2 only, especially (2.12), (3.11)–(3.22).
9. Hsu, [The Standard Model on a finite bosonic lattice with continuum Weyl fermions](https://arxiv.org/html/2610.29019v2), §1 and Appendix F.5 only, especially Theorem 5, F.5.1–2, (F.14)–(F.20), (F.27), Lemma 19, F.5.15.
10. Liu, [Matching lattice and continuum chiral determinants at finite volume](https://arxiv.org/html/2611.16544v1), §§1, 2, 7, 8 only, especially (2.2), Theorems 1, 6, 8.
11. *Omega Unification*, [§7.2, lattice Weyl and taste matching](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L441-L475), lines 441–475 only.
12. Ibid., [Chapter 15, the four questions](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L23), lines 1–23 only.
13. *Omega Math*, [Chapter 1](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-math/en/ch01-axiom-omega-and-cic.md#L1-L90) and [Chapter 18](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/omega-math/en/ch18-zero-axiom-kernel-and-shadow-bridge.md#L1-L90), lines 1–90 of each only.
14. *Quantum Geometry*, [§38.18, Clifford–Hopf geometry and bilateral rotors](https://github.com/the-omega-institute/trureturing-books/blob/9db91de9a2c983be5a10da841443b2fbcb9da322/books/quantum-geometry/en/ch38-s18-taiji-clifford-hopf-and-sixty-four-hexagram-fractran-gates.md#L1-L80), lines 1–80 only.
