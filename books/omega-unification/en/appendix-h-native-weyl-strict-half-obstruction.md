# Failure of reflection positivity for five-step Weyl fields on strict half-lattices {#sec-ou-apph-native-weyl-strict-half-obstruction}

Does removing time zero from both observable halves restore mixed reflection positivity for the light Weyl fields of H.4 [2] on the ordinary thermal $5^4$ lattice? **No. For every admitted pair of cutoffs and every finite real $p\ge63$, positivity fails for every reflection onto the opposite complete even algebra described in §1.** This includes the corresponding test on gauge invariants when the image condition holds there. The two sets of sites are disjoint, yet the projected fields have a common nonzero polynomial whose square vanishes. Positivity would annihilate a mixed moment of this polynomial. We prove that the moment has strictly positive real part after integrating the entire gauge and Higgs background in the prescribed phase.

The closed-half argument of [1, Theorem 1] uses a word on the shared layer. Its hypothesis about the image of that layer has no counterpart here. Theorem 2 of [1] obstructs a continuous lift on the full exterior algebra by a Chern character on a torus of backgrounds. An even map between strict halves need not come with such an extension. Section 6 of [1] explicitly leaves the strict interiors open. The new steps are to find the intersection **after projection** and to control the integral even though neither test can see the missing layer.

## 1. The reflection test {#sec-ou-strict-test}

Use $\Sigma=(\mathbb Z/5)^3$, $X=\Sigma\times\mathbb Z/5$, representatives $0,\ldots,4$ and

$$
 \vartheta(\mathbf x,t)=(\mathbf x,-t),\qquad
 X_+^\circ=\{t=1,2\},\qquad X_-^\circ=\{t=4,3\}.
 \tag{1}
$$

On a background $u=(U,n)$, a half sees its own unit Higgs directions and links with both endpoints in that half. Write these data as $y_\pm$. In particular no link touching time zero or joining $2$ to $3$ is a coefficient variable. Reflection pulls back directions and transports by $\vartheta$, using the inverse on reversed links. On available scalars it acts by $f\mapsto\overline{f\circ\vartheta}$. Positive radii $r_x$ are prescribed. Reflecting directions sends the original column $\phi_x=r_x n_x$ to $r_x\phi_{\vartheta x}/r_{\vartheta x}$. A direct exchange of columns requires $r_{\vartheta x}=r_x$.

Generate the half-algebras by these scalar coefficients and **all** site components of the independent odd columns and rows on the indicated sites. In each fibre they are

$$
 \psi=p_F c,\qquad \bar\psi=\bar c q_F^\dagger .
 \tag{2}
$$

Here $p_F,q_F$ are orthonormal frames of the full ranges $P,Q$ in §2. Multiply in the same exterior algebra over each background. Quotient by equality after (2), either pointwise on the support for continuous coefficients or almost everywhere under (5) for bounded complex Borel coefficients. This is the image of substitution, so each half embeds in the common algebra of sections with the corresponding equality convention. Frame changes give the same relations. Reflection of scalars descends in both cases because (5) and its support are invariant. A projected column may depend on every link. Half coefficients still depend only on $y_\pm$, and $P$ acts on the full lattice.

::: {.theorem #thm-ou-apph-native-weyl-strict-half-obstruction title="Integrated obstruction on strict halves" proof="pf-ou-apph-native-weyl-strict-half-obstruction"}

Take any parameters (4)–(6) below, all $r_x>0$, and the unnormalized light-field functional $\mathcal I$ of (10). Use either coefficient convention above. Let $\mathcal B_\pm$ be the even parts of both strict half-algebras, or their gauge-invariant even parts on both sides. Suppose $\Theta:\mathcal B_+\to\mathcal B_-$ is a conjugate-linear surjection acting geometrically on the available scalars and satisfying $\Theta(FG)=(\Theta G)(\Theta F)$. For every constant $\lambda_0\in\mathbb C\setminus\{0\}$ it is impossible to have

$$
 B(F,F)\in[0,\infty)\quad(F\in\mathcal B_+),\qquad
 B(F,G)=\lambda_0\mathcal I((\Theta F)G).
 \tag{3}
$$

In fact it suffices that the image contain the single element $b_\circ$ of (17). The maps must be well defined on the stated quotients. We require neither a continuous family of maps, a bound on their norms, nor an involution identity. The result holds also with the halves exchanged and for their translates under every time reflection $t\mapsto b-t\bmod5$.

:::

For an invariant-only test the map must take invariants into invariants and have the stated image there. Inverse gauge-equivariant lifts exchanging the halves suffice. Surjectivity on all even elements alone is not an assertion about invariant preimages. This theorem concerns positivity. It does not infer nonexistence of a bare map between the quotients.

**Spin and sources.** On the cover, $f(t+5)=-f(t)$ and spatial wraps are periodic. Pullback by $f(-t)$ gives $s(0)=1$ and $s(t)=-1$ for $1\le t\le4$, with $s(t)s(-t\bmod5)=1$. Substitution on the cover takes the time shift to the inverse reflected shift and preserves the spatial shift directions. This accounts for the sign on $4\to0$ and reverses $2\leftrightarrow3$ without a wrap. The fifth shift transforms factor by factor. We assume no time covariance of its ordered path or of $P$.

In unprojected Dirac coordinates the usual time adjoint exchanges the column and row with $s(t)(\bar\psi(\vartheta x)\gamma_4)^t$ and $s(t)(\gamma_4\psi(\vartheta x))^t$, respectively, where the superscript denotes transpose. Hermiticity and $\gamma_4^2=I$ give the involution, and $\gamma_4$ anticommutes with the spatial matrices. This convention does not prove descent through (2). Reversing $j$ odd factors costs $(-1)^{j(j-1)/2}$ on restoring order. For an invertible linear exchange $\Theta\theta=M\theta'$ of independent odd variables use $\Theta s=-M^{-t}s'$ for the column of left sources. Reversal puts the sources on the right, and moving them left cancels the minus, giving $\sum s'_i\theta'_i$ from $\sum s_i\theta_i$. Any geometric graded reflection satisfying the theorem on restriction is covered, regardless of the spin frame. The proof uses only the even multiplication law.

## 2. The coupled coefficients {#sec-ou-strict-functional}

**The law.** Let $V=\mathbb C^3$, $W=\mathbb C^2$, $D=V\oplus W$ and

$$
 G=G_6=S(U(3)\times U(2)),\qquad
 \mathcal R=D^*\oplus\Lambda^2D,\qquad R_{16}=\mathcal R\oplus\mathbf1 .
 \tag{4}
$$

For $y=x+\hat i$, $U_{xy}=(A_{xy},B_{xy})$ transports from $y$ to $x$. The site action of $k\in G^X$ gives $k_xU_{xy}k_y^{-1}$ and $W(k_x)n_x$. Use independent probability Haar measures on positive links and round probabilities on $n_x\in S^3\subset W$, including the full phase. Denote their product by $\lambda$. Count each coordinate plaquette once and set

$$
\begin{aligned}
 \epsilon_\square&=\|\mathcal R(U_\square)-I\|_{\rm HS},&
 d_e&=\|n_x-B_{xy}n_y\|,\qquad \delta=\max_e d_e,\\
 L&=252,\quad u_0(v)=v-\log(1+v),\quad C=u_0(L),&
 w_p(v)&=(1-u_0(v)/C)_+^p,\\
 W_p&=\prod_\square w_p(L\epsilon_\square/a)\prod_e w_p(Ld_e/d),&
 d\mu_p&=Z_p^{-1}W_p\,d\lambda,\qquad Z_p=\int W_p\,d\lambda .
\end{aligned}
\tag{5}
$$

Use the unnormalized trace in the Hilbert–Schmidt norm. For $\theta_5=-\sum_{i=1}^4\theta_i$ and $\bar s=\frac15\sum_{i=1}^5\sin\theta_i$ put

$$
\begin{aligned}
 b_\theta&=61/40-\sum_{i=1}^5\cos\theta_i,\qquad
 h_\theta^2=b_\theta^2+\sum_{i=1}^5(\sin\theta_i-\bar s)^2,\qquad h_\theta\ge0,\\
 c_0&=\min_{\mathbb T^4}h_\theta,\quad 0<c_*\le c_0,\quad
 N=\lceil32\pi/c_*\rceil,\quad g_0=c_*/2,\\
 0&<a\le a_*=\frac{c_*}{48N},\qquad 0<d\le g_0/8,\qquad
 p=\alpha\beta\ge63,\quad 0<\alpha,\beta<\infty .
\end{aligned}
\tag{6}
$$

By [5, Theorem 1 and (13)–(14)], $1/1000<c_0\le1/40$, $0<Z_p<1$, and the support is $\overline\Omega$, where $\Omega$ is given by all $\epsilon_\square<a$ and $d_e<d$. It contains independent curvature and relative phase fluctuations. At equality the weight vanishes. Only simultaneous approximability by strict data places a boundary point in the support. Gauge transformations and coordinate reflections preserve the law. For a Hermitian generator $Y$ the bare gauge Hessian per plaquette is $\alpha L^2\operatorname{Tr}_{\mathcal R}(Y^2)/(Ca^2)$, with $\operatorname{Tr}_{\mathcal R}(Y^2)=4\operatorname{Tr}_D(Y^2)$ by summing the dual and pair weights at trace zero. The negative log density multiplies this by $\beta$, the quadratic coefficient is half the Hessian, and the edge action is separate. The one-site-plane, one-link-plane bosonic positivity theorem applies at every real power in (6), including $63$, also by restriction to the strict scalar tests.

For instance $c_*=1/1000$, $a=a_*$, $d=g_0/8$, $\alpha=63$, $\beta=1$ are admitted simultaneously. The proof below allows the entire range (6).

**Operator and volume.** On $\mathbb C^4\otimes\ell^2(X,R_{16})$ take the Pauli matrices $X_1,X_2,X_3$ in $x,y,z$ order and the common mass $139/40$, including the free sterile singlet. In the conventions of [2, H.4.2],

$$
\begin{aligned}
 (\gamma_1,\ldots,\gamma_4)&=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),
 \qquad \chi=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_i&=\gamma_i-\tfrac{1-1/\sqrt5}{4}\sum_{j=1}^4\gamma_j\quad(i\le4),
 \qquad v_5=-\sum_{i=1}^4v_i,\\
 (T_i f)(x)&=\eta_i^{\mathbf1_{x_i=4}}R_{16}(U_i(x))f(x+\hat i)\quad(i\le4),\\
 \eta&=(1,1,1,-1),\qquad T_5=(T_1T_2T_3T_4)^\dagger,\\
 H&=\tfrac{61}{40}\chi\otimes I+
 \sum_{i=1}^5\left(\tfrac12\chi(v_i-I)\otimes T_i+\mathrm{h.c.}\right),\\
 \varepsilon&=\operatorname{sign}H,\qquad P=(I+\varepsilon)/2,\qquad Q=(I+\chi)/2,\\
 D_L&=q_F^\dagger(I+\chi\varepsilon)p_F=2q_F^\dagger p_F .
\end{aligned}
\tag{7}
$$

The last identity uses $\varepsilon P=P$ and $Q\chi=Q$. Internal gauge factors cancel along the ordered path, including all real spin signs. Denote the site representation by $\rho$. The ambient dimension is $40000$, $m=\operatorname{rank}Q=20000$, and $n_P=\operatorname{rank}P$ may initially differ from $m$.

Use [3, theorem part 2, §§4–6] and [4, §§1–4, 7] in the order (4), with the paired free volume appended. Write $e_1,e_2$ for the weak coordinate vectors. Align the directions and interpolate by

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\qquad
 a'_x=(I_3,S(n_x)^{-1}),\qquad F_0=\rho((a')^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy}S(n_y),\\
 U'_s(xy)&=(A_{xy},\exp(s\log S(B'e_2))\operatorname{diag}(\det B',1)),\qquad 0\le s\le1 .
\end{aligned}
\tag{8}
$$

For the minimum absolute Wilson eigenvalue $\Delta$ on the two charged blocks, [5] gives $\Delta(U)>g_0$, $\delta\le d<1$ on the support and $\min_s\Delta(U'_s)\ge\Delta(U)-b(\delta)>g_0-b(d)>0$, where $b(v)=4v(1+\sqrt{1-v^2/4})$. It increases on $[0,1]$ and is strictly below $8v$ for $0<v\le1$, covering $8d=g_0$. The sterile gap follows from (6). The logarithm is principal. At $\delta=0$ the path is constant. The path need not remain in the support. Zero radii, antipodes and closing path gaps are outside these hypotheses.

At $s=0$ the links are in $H_2=\{(A,\operatorname{diag}((\det A)^{-1},1))\}$. Write $E=V\oplus L_V$, $L_V=(\det V)^{-1}$, so $D=E\oplus\mathbb C e_2$. The matter antiunitary $j_m$ exchanges $E^*$ with $E\wedge e_2$ by Hermitian duality, conjugates both singlets and on $\Lambda^2E$ satisfies $u\wedge j_m v=\langle v,u\rangle\operatorname{vol}_E$ in the ordered volume, with inner product linear in the second argument. It squares to one by complementary pairs and commutes with $H_2$ since $\det E=1$. The spin factor $\gamma_2\gamma_4\,\mathrm{conj}$ commutes with each $\gamma_i$ and squares to $-I$. Hence $J=(\gamma_2\gamma_4\,\mathrm{conj})\otimes j_m$ preserves $Q,P_0$, where $P_s=P(U'_s)$, using the common mass and real wraps.

Use paired orthonormal bases $v,Jv,\ldots$ and denote their unit wedges by $q_0,p_0$. They exist by taking successive invariant orthogonal complements. Paired changes of basis have determinant one since nonreal eigenvalues pair by conjugation and real eigenspaces have even dimension. With $\det 0=\mathbb C$ for the top exterior power of the zero space, put

$$
\begin{aligned}
 \dot K_s&=[\dot P_s,P_s]K_s,\qquad K_0=I,\qquad p_1=(\bigwedge K_1)p_0,\\
 \mathscr L&=\det Q\otimes(\det P)^*,\qquad
 \sigma=F_0\cdot(q_0\otimes p_1^\vee),\qquad p_1^\vee(p_1)=1 .
\end{aligned}
\tag{9}
$$

The dual is complex linear. The generator is skew-Hermitian and traceless, and $[[\dot P_s,P_s],P_s]=\dot P_s$ gives unitary intertwining. In particular $n_P$ is even. After alignment a gauge change acts through $H_2$, intertwines (8) and preserves the paired volumes. Uniqueness of transport gives equivariance of $\sigma$ including stabilizers. For directional differentiation $A$ the current $\nabla\sigma=i j\sigma$ satisfies [4, (6)]

$$
 i j(A)=-\operatorname{Tr}(P_1 F_0^\dagger(A F_0))
 -\int_0^1\operatorname{Tr}(P_s[\dot P_s,A P_s])\,ds .
$$

The curvature, loop and locality results of [4] apply at these margins. A common unit phase $z$ gives $\sigma(U,zn)=z^\kappa\sigma(U,n)$ with $\kappa=r_{\mathbf1}+r_{V\otimes L_V}-r_{L_V}-r_V$ from positive ranks at the charged parallel endpoint [4, (18)]. The free summand adds no charge. A variable common phase $e^{i\xi}$ adds $\kappa\,d\xi$ to the current. This formula does not evaluate independent local phases.

**All coefficients.** Let $\theta=(c_1,\ldots,c_{n_P},\bar c_1,\ldots,\bar c_m)^t$, $e_F=(\bigwedge q_F)\otimes(\bigwedge p_F)^\vee$. A ratio of line elements is the coordinate in the denominator unit. Extraction in the indicated order gives

$$
 \mathcal I_u(T)=\frac{e_F}{\sigma(u)}[\theta_1\cdots\theta_{n_P+m}]
 e^{-\bar cD_L c}T(u,p_F c,\bar c q_F^\dagger),\qquad
 \mathcal I(T)=\int\mathcal I_u(T)\,d\mu_p(u).
 \tag{10}
$$

For independent odd sources on the left use $T=\exp(\sum s_i\theta_i)$. Before the line factor, the coefficient of $s_I^\uparrow$ is

$$
 (-1)^{|I|(|I|-1)/2}\operatorname{sgn}(I^c,I)
 [\theta_{I^c}^\uparrow]e^{-\bar cD_Lc}.
 \tag{11}
$$

Expand $\prod(1+s_i\theta_i)$, move sources left and concatenate the two increasing lists. For $\theta=T_0\xi$ the source row becomes $s^tT_0$. Concatenating independent even densities on field blocks of lengths $n_1,n_2$ costs $(-1)^{n_1 n_2}$ as the second surviving source coefficient passes the first field block. Changing to the species order $Q_{\rm quark},u^c,d^c,L_{\rm lep},e^c,\nu^c$ of dimensions $6,3,3,2,1,1$ permutes both wedges and extraction with the actual permutation signs [2, H.4.1, H.4.5]. Site sources pull back by (2) and span the dual in each fibre.

For $p_F\mapsto p_FA,\ q_F\mapsto q_FB$ the old variables become $A c_{\rm new},\bar c_{\rm new} B^\dagger$. The top coefficient gains $\det A/\det B$ and $e_F$ the reciprocal. For gauge transport set $A_p=p_F(ku)^\dagger\rho(k)p_F(u)$ and likewise $A_q$. New coordinates are $A_pc,\bar c A_q^\dagger$, giving the new coefficient as the old one times $\det A_q/\det A_p$, exactly the coordinate of $\rho(k)e_F(u)$ in $e_F(ku)$. Equivariance of (9) thus makes transported moments invariant. Actually replacing $\sigma$ by $e^{i\xi(u)}\sigma$ would multiply the integrand by $e^{-i\xi(u)}$. No rephasing is used.

At rank $\ell$ of $D_L$, singular frames give $\prod_{j=1}^{\ell}(1-\sigma_j\bar c_j c_j)$, $\sigma_j>0$. Insert all $n_P-\ell$ null columns in $P\cap\ker Q$ and $m-\ell$ null rows identified with $Q\cap\ker P$. Each positive pair must come together from the insertion or together from the density. The minimum degree is $n_P+m-2\ell$, with modulus $\prod_j\sigma_j$ for just the null variables, including the empty product one. Column minus row counts equal the corresponding rank differences specieswise. The top source survives in each fibre, odd moments vanish, and a nonzero vacuum requires and suffices that $n_P=m=\ell$. The gap gives smooth projectors and locally constant ranks. Compactness gives finitely many frame charts, $\|D_L\|\le2$, and finite expansions integrate coefficientwise for bounded Borel data. Continuous insertions yield continuous scalars. Only $Z_p$ normalizes (10).

::: {.proof #pf-ou-apph-native-weyl-strict-half-obstruction}

## 3. Two disjoint readings of one polynomial {#sec-ou-strict-intersection}

**What positivity forces.** Suppose $b_\circ\in\mathcal B_+\cap\mathcal B_-$, $b_\circ^2=0$ and $\Theta A=b_\circ$. Under (3), polarization makes $B$ Hermitian and every null vector is orthogonal to all vectors, by varying a complex coefficient in the diagonal inequality. For $F\in\mathcal B_+$ set $Y=b_\circ A F$. Then

$$
 B(Y,Y)=\lambda_0\mathcal I((\Theta F)b_\circ(\Theta b_\circ)b_\circ A F)=0,\qquad
 B(AF,AF)=B(F,Y)=0 .
$$

We used commutativity of even elements. Applying null-vector orthogonality twice gives

$$
 \mathcal I((\Theta F)b_\circ G)=0\qquad(F,G\in\mathcal B_+).
 \tag{12}
$$

Compared with [1, Lemma 1], we start from the **image** in the intersection. We need neither $A^2=0$ nor any condition on $\Theta b_\circ$ beyond belonging to the target.

**The free slot.** The first four Clifford vectors have coefficient matrix $I-(1-1/\sqrt5)\mathbf1\mathbf1^t/4$ whose square is $I-\mathbf1\mathbf1^t/5$. Appending the negative sum gives Gram matrix $(\delta_{ij}-1/5)_{1\le i,j\le5}$. For commuting shifts with eigenvalues $e^{i\theta_i}$, expansion of (7) gives

$$
 H(\theta)=\chi(b_\theta+i f_\theta),\qquad
 f_\theta=\sum_{i=1}^5v_i\sin\theta_i,\qquad
 H(\theta)^2=h_\theta^2 I,\qquad
 P Q P=\tfrac12(1+b_\theta/h_\theta)P .
 \tag{13}
$$

Indeed the forward and backward terms give $-\cos\theta_i+i v_i\sin\theta_i$ after multiplying by $\chi$. The Gram matrix gives $f_\theta^2=|f_\theta|^2 I$ with $|f_\theta|^2=h_\theta^2-b_\theta^2$. The symbol is traceless with two eigenvalues of each sign. Compress $\{H,\chi\}=2b_\theta I$ to the positive space for the last equality.

The only zeros of $Q|_P$ in (13) require $f_\theta=0,\ b_\theta<0$. All five sines then agree. Write the angles as $w$ or $\pi-w$ modulo $2\pi$ with $|w|\le\pi/2$ and $j$ of the latter. Then $(5-2j)w+j\pi=0\bmod2\pi$ and the cosine sum is $(5-2j)\cos w$. For $j\ge2$ it is at most one, for $j=1$ it is $3/2$, and for $j=0$ precisely $w=0,\pm2\pi/5$ qualify since $5(\sqrt5-1)/4>61/40$. Each would require $e^{5i\theta_4}=1$. The sterile block has $e^{5i\theta_4}=-1$, so its projection to $Q$ is bijective on every background [2, H.4.2].

Take an orthonormal spin basis $u_1,u_2$ of $\chi=+1$ and put $\Gamma=(v_4-v_5)/\sqrt2$. Then $\Gamma^2=I$ and $\Gamma u_1,\Gamma u_2$ form the negative basis. For $\alpha=1,2$ define the spatial zero modes of the singlet $\nu^c$ by

$$
 (x_\alpha(t),z_\alpha(t),\bar x_\alpha(t))=
 125^{-1/2}\sum_{\mathbf x\in\Sigma}
 (u_\alpha^\dagger\psi_\nu,u_\alpha^\dagger\Gamma\psi_\nu,\bar\psi_\nu u_\alpha)(\mathbf x,t).
 \tag{14}
$$

Suppress $\alpha$. Use $\widehat x(q)=5^{-1/2}\sum_t e^{-iqt}x(t)$, and likewise for $z$, with $q=\pm\pi/5,\pm3\pi/5,\pi$. Orthogonality gives the inverse with the opposite sign. The fifth angle is $-q$, so $b(q)=-59/40-2\cos q$, $h(q)^2=b(q)^2+2\sin^2 q$. In the basis $u_\alpha,\Gamma u_\alpha$ the lower row of $H$ is $(-i\sqrt2\sin q,-b(q))$. The positive eigenvector relation reads

$$
 \widehat z(q)=\frac{-i\sqrt2\sin q}{h(q)+b(q)}\widehat x(q),\qquad
 z(t)=\sum_{v=0}^4 k(t-v)x(v),\qquad
 k(j)=\frac25\sum_{q=\pi/5,3\pi/5}
 \frac{\sqrt2\sin q\sin(jq)}{h(q)+b(q)} .
 \tag{15}
$$

Pair the two signs of $q$ in the inverse transform. At $\pi$ the numerator vanishes and $b(\pi)=21/40>0$. Elsewhere the denominator is positive by the sine term. In particular $k$ is odd, $k(j+5)=-k(j)$ and $k(5-j)=k(j)$.

Put $k_i=k(i)$ for $i=1,2$, $\varphi=(1+\sqrt5)/2$ and $L_j=h(q_j)-b(q_j)$ for $q_1=\pi/5,q_2=3\pi/5$. Rationalizing in (15) and using $\sin q_2=\varphi\sin q_1$, $\sin(2q_1)=\sin q_2$, $\sin(2q_2)=-\sin q_1$ gives

$$
\begin{aligned}
 k_1&=\tfrac{\sqrt2}{5}(L_1+L_2),\qquad
 k_2=\tfrac{\sqrt2}{5}(\varphi L_1-\varphi^{-1}L_2),\\
 40L_{1,2}&=\sqrt{10241\pm2760\sqrt5}+79\pm20\sqrt5 .
\end{aligned}
\tag{16}
$$

The signs are upper for $1$. Indeed $\cos q_{1,2}=(1\pm\sqrt5)/4$ and $\sin^2 q_{1,2}=(5\mp\sqrt5)/8$. Thus $L_1>L_2>0$. From $20/9<\sqrt5<9/4$ the two radicals are respectively below $129$ and above $63$, so $40L_1<253$, $40L_2>97$. Since $\varphi^2>47/18$ and $47\cdot97>18\cdot253$, we get $L_1<\varphi^2 L_2$. Hence $k_1>k_2>0$.

Now $z(3)+k_1x(4)=k_2x(0)+k_2x(1)+k_1x(2)$ and $z(4)-k_1x(3)=k_1x(0)+k_2x(1)+k_2x(2)$. Eliminating $x(0)$ separately for each spin gives

$$
\begin{aligned}
 c_1'&=k_2(k_1-k_2),\qquad c_2'=k_1^2-k_2^2>0,\\
 \ell_\alpha&=c_1'x_\alpha(1)+c_2'x_\alpha(2)\\
 &=k_1(z_\alpha(3)+k_1x_\alpha(4))-k_2(z_\alpha(4)-k_1x_\alpha(3)),\\
 b_\circ&=\ell_1\ell_2,\qquad R_\circ=\bar x_2(2)\bar x_1(2).
\end{aligned}
\tag{17}
$$

Both readings of $\ell_\alpha$ use only their indicated half. They agree pointwise by the actual projection. The $x$ coordinates are independent by sterile bijectivity, so $b_\circ$ is nonzero, invariant, even, common to the two halves and square-zero. $R_\circ$ belongs to the invariant positive even part. No reading uses a coefficient at time zero.

**Extraction.** For the continuous invariant scalar $\mathcal D$ defined on the left we claim the insertion identity on the right,

$$
 \mathcal D(u)=
 \begin{cases}
 (e_F/\sigma(u))\det(q_F^\dagger p_F),&n_P=m,\\
 0,&n_P\ne m .
 \end{cases}
 \qquad
 \mathcal I_u(b_\circ R_\circ)=2^{m-2}(c_2')^2\mathcal D(u).
 \tag{18}
$$

To prove the identity, first extract the vacuum. Moving $-\bar c_i c_j$ to $c_j\bar c_i$ and collecting all columns before all rows gives $(-1)^{m(m-1)/2}2^m\mathcal D=2^m\mathcal D$ at equal rank, zero otherwise. Choose block frames and a sterile $Q$ basis including the spatially constant spin vectors on each layer in (14). In this block the exponent is $2\sum_i X_i\bar X_i$, where $X_i$ are the $Q$ readings of the columns and $\bar X_i$ their independent row partners. This follows by resolving $Q$ in (7). These are valid coordinates by the free calculation. In $\prod_i(1+2X_i\bar X_i)$ each row in $R_\circ$ forces the matching column to come from $b_\circ$. Only the two time-$2$ terms survive. The word $x_1 x_2\bar x_2\bar x_1$ there equals $(x_1\bar x_1)(x_2\bar x_2)$ with positive sign. Thus $(c_2')^2$ replaces $2^2$ in the same ordered extraction, with the same coordinate determinant. Unsaturated charged null variables kill both extractions, including at unequal ranks. This proves (18) without a charged inverse or division by a vacuum.

## 4. All hidden fields at the cutoff boundary {#sec-ou-strict-boundary}

It remains to find two scalar tests with a nonzero integral of (18). Write $y=(y_+,y_-)$ and let $z$ comprise **all** directions and spatial links on layer $0$ and all positive time links starting at $0,2,4$. Write $d\lambda=d\lambda_{\rm vis}(y)d\lambda_{\rm hid}(z)$. We construct visible data approaching a boundary where every possible limiting completion has $\mathcal D>0$. The boundary itself carries zero weight.

Set $\xi=\pi/10$, $\tau=2\arcsin(d/2)$ and define

$$
\begin{aligned}
 g(v,w)&=(e^{iv}I_3,\operatorname{diag}(e^{-i(3v+w)},e^{iw})),\\
 G_j(r)&=g(\xi+jr\omega,r\tau),\qquad 0\le r\le1,\quad j=0,1,2,\\
 (j_0,j_1,j_2,j_3,j_4)&=(1,0,0,1,2).
\end{aligned}
\tag{19}
$$

These links lie in $G$. Negating fundamental weights for the dual and adding them for pairs gives the labels of the phase $e^{i(qv+\ell w)}$ in $\mathcal R$,

$$
\begin{array}{c|rrrrrrr}
 & V^*&(\mathbb C e_1)^*&(\mathbb C e_2)^*&\Lambda^2 V&
 V\wedge e_1&V\wedge e_2&\Lambda^2 W\\ \hline
 q&-1&3&0&2&-2&1&-3\\
 \ell&0&1&-1&0&-1&1&0\\
 \dim&3&1&1&3&3&3&1
\end{array}
\tag{20}
$$

Choose $\omega$ by

$$
 a^2=\|\mathcal R(g(\omega,0))-I\|_{\rm HS}^2
 =4\big(6\sin^2(\omega/2)+6\sin^2\omega+2\sin^2(3\omega/2)\big).
 \tag{21}
$$

There is a unique solution in $(0,a)$ since the right side increases there from zero and its first term at $a$ exceeds $a^2$ by $\sin(a/2)\ge a/\pi$. Here and below

$$
 a\le c_*^2/(1536\pi)<10^{-6},\qquad
 d\le1/640,\qquad 0<\tau\le\pi d/2<1/100 .
 \tag{22}
$$

Take $n=e_2$, all time links identity, and all spatial links on layer $t$ equal to $G_{j_t}(r)$. Retain just the visible part $y(r)$ as the argument of the hidden integral. In this displayed completion the spatial plaquettes are flat. Every temporal plaquette is either flat or has the defect (21) with $\omega$ replaced by $r\omega$. Spatial edges have defect $2\sin(r\tau/2)$ and temporal edges zero. Thus for $r<1$ there is a strictly allowed completion and for $r=1$ a point of the support by simultaneous approximation.

**Rigidity at $y(1)$.** Assume only the weak inequalities $\epsilon_\square\le a$, $d_e\le d$. At each $x\in\Sigma$ use the inverse of $U_4(x,0)$ as a gauge change on layer zero alone, so that $U_4(x,0)=I$. In this gauge we will show that the spatial links at zero are $G_1(1)$, the time links starting at $2,4$ are each spatially constant with diagonal weak block, and $n(x,0)$ is a constant phase times $e_2$.

Write $V_j=\mathcal R(G_j(1))$, $S_i(x)=\mathcal R(U_i(x,0))$, $K(x)=\mathcal R(U_4(x,2))$, $R(x)=\mathcal R(U_4(x,4))$. The two paths around each temporal plaquette give, for $y'=x+\hat i$, $1\le i\le3$,

$$
\begin{aligned}
 \|V_0 K(y')-K(x)V_1\|_{\rm HS}&\le a,\\
 \|S_i(x)-V_0\|_{\rm HS}&\le a,\qquad
 \|V_2 R(y')-R(x)S_i(x)\|_{\rm HS}\le a .
\end{aligned}
\tag{23}
$$

We give the Fourier estimate used for both crossings. Take $M(x)$ equal to $K(x)$ or $R(x)$, with $(b,e)=(0,1)$ or $(2,0)$ respectively. Write $u,v$ for row $j$ of $M(x)V_e$ and $V_b M(y')$, respectively. Each has norm one. Define $\phi_{j,b}=q_j(\xi+b\omega)+\ell_j\tau$ from (20), with row multiplicities repeated. With Fourier convention $\widehat M_{jk}(l)=125^{-1/2}\sum_x e^{-2\pi i l\cdot x/5}M_{jk}(x)$,

$$
\begin{aligned}
 \sum_{x,i}\operatorname{Re}\langle u,v\rangle
 &=\sum_{k,l}|\widehat M_{jk}(l)|^2
 \sum_{i=1}^3\cos(\phi_{j,b}-\phi_{k,e}+2\pi l_i/5)\\
 &\le 3|\Sigma|\cos((b-e)q_j\omega).
\end{aligned}
\tag{24}
$$

Indeed $\sum_{k,l}|\widehat M_{jk}(l)|^2=|\Sigma|$. For matching labels the cosine is uniquely maximal at $l_i=0$ since $|(b-e)q_j\omega|\le6\omega<\pi/5$. Distinct labels can mix only within $W^*$ or $V\otimes W$. In either case $|q_j-q_k|=3$, $|\ell_j-\ell_k|=2$. The angular distance to $(2\pi/5)\mathbb Z$ is at least $\pi/10-2\tau-12\omega>1/4$ by (22), strictly worse. Equality in (24) therefore requires only matching labels and zero spatial frequency.

For $K$, sum $\|v-u\|^2$ over $x,i$ and rows. Formula (24) bounds this below by $3|\Sigma|\sum_j 2(1-\cos(q_j\omega))=3|\Sigma|a^2$, attaining the sum of the upper bounds in the first line of (23). Thus $K$ has exactly the stated constancy and block preservation.

For $R$, let $w$ be the row of $R(x)S_i(x)$ corresponding to $u,v$. Put $M_\Sigma=3|\Sigma|$. Cauchy–Schwarz and (24) for $(2,0)$ give, row by row,

$$
\begin{aligned}
 \sum_{x,i}(\|w-u\|^2+\|w-v\|^2)
 &\ge4M_\Sigma-2\sum_{x,i}\|u+v\|\\
 &\ge4M_\Sigma-2M_\Sigma\sqrt{2+2\cos(2q_j\omega)}\\
 &=4M_\Sigma(1-\cos(q_j\omega)).
\end{aligned}
\tag{25}
$$

The first inequality maximizes $\operatorname{Re}\langle w,u+v\rangle$ over unit vectors. The square root uses $\sum\|u+v\|^2=2M_\Sigma+2\sum\operatorname{Re}\langle u,v\rangle$ and $\cos(q_j\omega)>0$. Summing (25) gives $2M_\Sigma a^2$, the full budget of the last two bounds in (23). Hence (24) is an equality for every row of $R$, and $w=(u+v)/\|u+v\|$ everywhere. Now $R$ is constant and preserves labels, so $v=e^{2iq_j\omega}u$ and $w=e^{iq_j\omega}u$. Thus $R S_i(x)=R V_1$. Faithfulness of $D^*$ gives the asserted links, with diagonal weak blocks for both time transports since the two dual weak lines are preserved.

Finally the two eigenangles of the weak spatial link at zero are $-3(\xi+\omega)-\tau$ and $\tau$. The first has distance at least $\pi/10-3\omega-\tau>\tau$ from $(2\pi/5)\mathbb Z$. In the second, the unique nearest shift is zero. For the same unitary spatial Fourier transform of $n(x,0)$, each frequency of either component contributes its squared modulus times $\sum_i|1-e^{i(\theta+2\pi l_i/5)}|^2$ for its eigenangle $\theta$. The minimum is $3d^2$, unique to the constant second component. Parseval gives a lower bound $3|\Sigma|d^2$ on the sum of squared spatial defects, also the upper bound. The unit directions are therefore $e^{i\psi}e_2$ with a single phase. The remaining temporal edge conditions are retained. We have not restricted the color holonomies to the identity.

## 5. Strict sign in the transported volume {#sec-ou-strict-sign}

Work at any completion over $y(1)$ in the support. The gauge choice in §4 preserves $\mathcal D$. After alignment (8), all time links are spatially constant with diagonal weak block. If the second weak entry of a time link in the aligned input is $e^{i\psi_t}$, take $|\psi_t|\le\tau$ by the edge bound. Its entry on the path is $e^{is\psi_t}$ because $S(e^{i\psi_t}e_2)=\operatorname{diag}(e^{-i\psi_t},e^{i\psi_t})$. The first entry is the weak determinant times $e^{-is\psi_t}$. The alignment is constant on each layer and diagonal, so the three spatial links at $t$ along the path are all

$$
 g(\xi+j_t\omega,s\tau).
 \tag{26}
$$

This follows from the principal logarithm including at the temporal wrap. The minus sign for spin remains in $T_4$. We first exclude zeros along the entire path, then fix the phase.

### 5.1 A lower bound for the Weyl projection {#sec-ou-strict-projection}

Use (20) and add the sterile label $(0,0)$. The label spaces are preserved along the path because all weak blocks are diagonal. On the dual of the second weak line, $(0,-1)$, the three spatial phases are $-s\tau$ everywhere. They commute with the time shift. For $s>0$ the spatial angles $2\pi k/5-s\tau$ cannot be any of the exceptional angles in (13). For $s=0$ the temporal link on this line is one and antiperiodicity excludes the exceptions. The free singlet was checked in §3.

For $q\ne0$ only, compare $H_s=H(U'_s)$ to $\widetilde H_s$ with $j_t\omega$ deleted from (26) and with **exactly the same temporal step**. In each label space the comparison spatial phases are scalar and independent of time, so the four signed steps commute even for noncommuting color transports at different times. Diagonalize the spatial translations and the unitary time step. The angles in (13) now satisfy

$$
 \theta_i=2\pi k_i/5+q\xi+\ell s\tau\quad (1\le i\le3),
 \qquad \theta_5=-\sum_{i=1}^4\theta_i,
 \tag{27}
$$

with no restriction needed on $\theta_4$. The comparison is an operator estimate only. No field in the integration law has been changed.

We claim that $b_\theta\le0$ implies $|f_\theta|>1/200$ in (27). Otherwise each sine is within $1/200$ of its mean. Some cosine is at least $61/200$, and any two squared sines differ by at most $2/100$. Hence every cosine has absolute value greater than $1/4$. With $w_i=\arcsin(\sin\theta_i)$ and $w=\arcsin\bar s$, the inverse sine derivative between the extreme sines is at most four, so $|w_i-w|\le1/50$. Write each angle as $w_i$ or $\pi-w_i$ modulo $2\pi$, counting $j$ of the latter. Then

$$
 \left|\sum_i\cos\theta_i-(5-2j)\cos w\right|\le1/10,\qquad
 \operatorname{dist}((5-2j)w+j\pi,2\pi\mathbb Z)\le1/10 .
 \tag{28}
$$

For $j\ge2$ the sum is at most $11/10<61/40$. For $j=0$ each angle is within $1/25$ of $(2\pi/5)\mathbb Z$, whereas (27) gives distance at least $\pi/10-\tau$ since $1\le|q|\le3$. For $j=1$, $w$ is within $1/30$ of $\pm\pi/3$, the only possible centers in the principal range. Each angle is then within $1/50+1/30$ of one of $\pm\pi/3,\pm2\pi/3$ modulo $2\pi$. The unperturbed spatial angles $2\pi k_i/5+q\xi$ are multiples of $\pi/10$, at distance at least $\pi/30$ from this set. The perturbation by at most $\tau$ still leaves distance greater than $1/50+1/30$. This proves the claim.

After left multiplication by $\chi$, a hopping pair acts as $(v_i-I)T_i/2-(v_i+I)T_i^\dagger/2$. On each eigenvalue $\pm2/\sqrt5$ of $v_i$ the two absolute coefficients sum to one. Thus $h_\theta\le61/40+5<7$, and the norm of a change of step bounds the change in its hopping pair. For $b_\theta\le0$, (13) gives $(1+b_\theta/h_\theta)/2\ge |f_\theta|^2/(4h_\theta^2)$. For $b_\theta>0$ the coefficient exceeds $1/2$. Consequently

$$
 \|Qv\|\ge\|v\|/2800\quad(v\in\widetilde P_s),\qquad
 \|H_s-\widetilde H_s\|\le36\omega ,
 \tag{29}
$$

where $\widetilde P_s$ is the comparison positive space on these labels. Each spatial step changes by at most $|q|j_t\omega\le6\omega$ uniformly in $t$. Telescoping the ordered inverse product gives at most $18\omega$ more.

To transfer the estimate, on the same labels write $\widetilde R=I-\widetilde P_s$, $T=\widetilde R|_{P_s}$, $A=-\widetilde H_s|_{\widetilde R}\ge c_0 I$ and $B=H_s|_{P_s}>0$. Then $AT+TB=\widetilde R(H_s-\widetilde H_s)|_{P_s}$. Integrating the derivative of $e^{-vA}T e^{-vB}$ from zero to infinity, with vanishing upper endpoint, gives

$$
 \|T\|\le 36\omega/c_0
 <\frac{36c_*^2}{1536\pi c_0}\le\frac{36}{1536\pi\cdot40}<1/5000 .
 \tag{30}
$$

For a unit vector of $P_s$, its projection to $\widetilde P_s$ has norm at least $1-\|T\|$, so its $Q$ norm is at least $(1-\|T\|)/2800-\|T\|>0$. This is a Weyl estimate beyond the Wilson gap. We have injectivity on every label and every $s$.

### 5.2 Why the phase cannot turn {#sec-ou-strict-phase}

Let $\mathcal S_{12}$ exchange the first two spatial coordinates and put

$$
 \mathcal U=i\chi\,\frac{\gamma_1-\gamma_2}{\sqrt2}\,\mathcal S_{12}.
 \tag{31}
$$

This is a Hermitian unitary involution. For $\gamma_\perp=(\gamma_1-\gamma_2)/\sqrt2$ the spin conjugation on a Clifford vector $v$ is $-\gamma_\perp v\gamma_\perp=v-\{\gamma_\perp,v\}\gamma_\perp$, exchanging $\gamma_1,\gamma_2$ and fixing $\gamma_3,\gamma_4$. It negates $\chi$, exchanges $v_1,v_2$ and fixes $v_3,v_4,v_5$. In (26) the spatial shifts commute and the time step is spatially constant. The exchange of $T_1,T_2$ therefore preserves the **ordered** $T_5$, without moving $T_4$. Thus $\mathcal U H_s\mathcal U=-H_s$, $\mathcal U P_s\mathcal U=I-P_s$ and $\mathcal U Q\mathcal U=I-Q$. In particular the ranks equal $m$, giving bijectivity in §5.1. This spatial symmetry is needed only on the boundary family.

Choose paired frame matrices $p^{(0)},q$ with wedges $p_0,q_0$ at the parallel endpoint and put $p^{(s)}=K_s p^{(0)}$. The generator $[\dot P_s,P_s]$ is fixed by conjugation with $\mathcal U$, so $K_s$ commutes with $\mathcal U$ and $\det K_s=1$. The two completed frames give a unitary matrix

$$
 A_s=[q,\mathcal U q]^\dagger[p^{(s)},\mathcal U p^{(s)}]
 =\begin{pmatrix}M_s&N_s\\N_s&M_s\end{pmatrix},
 \qquad M_s=q^\dagger p^{(s)},\qquad \det A_s=\det A_0 .
 \tag{32}
$$

Since $M_s$ is invertible, block elimination gives $\det A_s=\det M_s\det(M_s-N_s M_s^{-1}N_s)$. The inverse of the second factor's matrix is the lower right block of $A_s^{-1}=A_s^\dagger$, namely $M_s^\dagger$. Hence $\det M_s=\det A_0\,\overline{\det M_s}$.

At $s=0$ the projection $Q|_{P_0}$ intertwines $J$. Its positive polar factor has positive determinant and its unitary factor carries paired bases to paired bases, so $\det M_0>0$. This forces $\det A_0=1$. The continuous nonzero determinant $\det M_s$ is therefore real and positive throughout. At $s=1$ the frames in the original gauge are obtained by applying $F_0$ to $q,p^{(1)}$, so $e_F=\sigma$ exactly by (9). Undoing the time-zero gauge choice preserves (18). We have proved

$$
 \mathcal D(y(1),z)>0
 \qquad ((y(1),z)\in\overline\Omega).
 \tag{33}
$$

Local Higgs phases and all allowed holonomies are included in this sign. No common-phase reduction was used.

## 6. A nonzero moment under the full law {#sec-ou-strict-integration}

Consider the compact closure of the pairs $(r,z)$ with $0\le r<1$ and $W_p(y(r),z)>0$. It lies over backgrounds in the support. Its fibre at $1$ is nonempty by (19)–(22), and the continuous function $\operatorname{Re}\mathcal D$ has a strictly positive minimum there by (33). Hence for some $\eta>0$ and all $r<1$ sufficiently close to one, every strictly allowed completion satisfies $\operatorname{Re}\mathcal D(y(r),z)>\eta$. Otherwise a convergent subsequence would contradict that minimum. This step is for the fixed admitted parameters. It requires no estimate on how fast the allowed volume shrinks.

Extend $W_p\mathcal D$ by zero outside the support. This is continuous on the full compact product since $\mathcal D$ is bounded on the support and $W_p$ vanishes at the boundary. Therefore

$$
\begin{aligned}
 J_p(y)&=\int W_p(y,z)\mathcal D(y,z)\,d\lambda_{\rm hid}(z),\\
 \operatorname{Re}J_p(y(r))&\ge
 \eta\int W_p(y(r),z)\,d\lambda_{\rm hid}(z)>0
\end{aligned}
\tag{34}
$$

for such $r$, and $J_p$ is continuous. Strictness follows from an open neighborhood of the strict completion in §4 and full support of the product reference measure. This integrates all hidden directions and links jointly, once each. There is no conditioning at $r=1$.

The two half gauge groups act independently on $y$. Their actions extend to a single site transformation by choosing the identity on layer zero. The induced change of hidden variables preserves product Haar and round probabilities. Equations (5), (9) and (18) give invariance of $J_p$. Fix one $r<1$ as in (34), let $\mathcal O_\pm$ be the compact half gauge orbits of $y_\pm(r)$, and use invariant product Euclidean distances on matrices and directions. Then $\operatorname{Re}J_p$ is strictly positive on $\mathcal O_+\times\mathcal O_-$. By compactness there is some $\epsilon>0$ such that it stays positive whenever both distances to the respective orbits are less than $\epsilon$. Set

$$
 f_\pm(y_\pm)=\big(1-\operatorname{dist}(y_\pm,\mathcal O_\pm)/\epsilon\big)_+ .
$$

These continuous invariant coefficients have product positive on an open neighborhood of $y(r)$. Using (18), Fubini and full support of $\lambda_{\rm vis}$ gives

$$
 \operatorname{Re}\mathcal I(f_- b_\circ R_\circ f_+)
 =\frac{2^{m-2}(c_2')^2}{Z_p}
 \int f_- f_+\operatorname{Re}J_p(y)\,d\lambda_{\rm vis}(y)>0 .
 \tag{35}
$$

Take $F=\overline{f_-\circ\vartheta}$ and $G=R_\circ f_+$ in (12). Then $\Theta F=f_-$, contradicting (35). This proves failure on both quotient conventions, including the invariant version under its own image hypothesis. The integral uses positive cutoffs throughout. Only a family of visible arguments tends to a boundary, with no limit of the law, power or normalized expectations. The sign argument uses $p>0$ alone. The range (6) keeps the established bosonic positivity on the same box.

**Other choices of the time origin.** For the reverse orientation use (15) to write

$$
 k_2(z_\alpha(1)+k_1 x_\alpha(2))-k_1(z_\alpha(2)-k_1 x_\alpha(1))
 =c_2'x_\alpha(3)+c_1'x_\alpha(4).
 \tag{36}
$$

Indeed the two parentheses have $x_\alpha(0)$ coefficients $k_1,k_2$ and the negative-time coefficients $(-k_2,-k_2)$ and $(-k_1,-k_2)$. Use the product over the two spins in (36) as the common image element and the reversed row pair on layer $3$. Formula (18) is unchanged, so (35) applies with the scalar roles exchanged.

For translation by $l$ use ordinary bosonic translation $\tau_l$ and the real signed permutation $(S_l f)(\mathbf x,t)=f(\mathbf x,t-l)$ on the antiperiodic cover. Substitution intertwines the four steps and hence their ordered inverse product. Alignment translates sitewise, $S_l$ commutes with $J$ and maps paired wedges to paired wedges, and uniqueness intertwines Kato transport. Thus $\sigma(\tau_l u)=S_l\cdot\sigma(u)$, with rows transformed by the inverse. Equations (5) and (10) are invariant under the simultaneous translation of directions, links and insertions. The translated scalar reflection is $t\mapsto2l-t$, covering all residues modulo five. Use the translated common image element in each case. This proves the theorem.

:::

## 7. Which reconstruction is excluded? {#sec-ou-strict-comparison}

The obstruction uses multiplication in one exterior algebra with the actual linear relations, and the full coupled integral. The ordered histories of H.3.1, discussed in [1, §6] and [2, H.4.1], use an open spatial box, a two-spin wall and heat kernels. Their adjoint gluing for an ordinary trace does not identify that product with (10). The parity-inserted closure is a separate test. The bosonic coupling in [5] lacks the determinant in (18). In [1, Theorem 2, (26)–(29)] the integral of the second Chern character of the full linear coordinate bundle is $15000$, while reflection reverses the parameter torus orientation. This excludes a continuous fibrewise conjugate-linear anti-isomorphism on the specified neighborhood even without positivity. No implication from a strict even map to such a bundle map was used here.

Kikukawa and Usui [6, §§II–IV] use $[-L+1,L]^4$, periodic space, antiperiodic time, reflection $t\mapsto1-t$, and the free four-axis operator $D=(1+X/\sqrt{X^\dagger X})/2$ with $X=D_W-m$ and $0<m\le1$. Their kernel sums signed temporal images. They use a normalized $e^{+A}$ expectation, chiral bases allowing unit Jacobian, and conjugation with order reversal and $\gamma_0$ exchange. For columns of negative $\widehat\gamma_5=\gamma_5(1-2D)$ chirality and rows of positive $\gamma_5$ chirality they retain $\psi_{-\alpha_-},\bar\psi_{-\alpha_+}$, with $\alpha_-=3,4$ and $\alpha_+=1,2$. Their off-diagonal contractions omit $\psi_{-\alpha_+}$ from the observable algebra. Equation (17) needs both spin projections of the column. The Yukawa extension in §V has no dynamical gauge integration of type (5).

Lu and Shao [7, §§2, 3.2, (2.12), (3.11)–(3.22)] distinguish the restricted $P_-\psi,\bar\psi P_+$ from the full projected algebra. Their free standard overlap on $\mathbb Z^d$, $d=2,4$, uses $H_{\rm w}=\gamma_5(D_W-1)$ and $D=1+\gamma_5\operatorname{sgn}H_{\rm w}$. Their momentum-torus obstruction concerns relation-preserving antilinear involutions with reflection-translation covariance and linear kernels decaying exponentially about reflected sites. With $\mathrm U(1)$ symmetry the fields exchange rows and columns. In four dimensions they also rule out the indicated mixing without this symmetry. They do not require exact exchange of half-algebras. Here (12) needs an actual half image and no Fourier regularity of a lift.

Hsu [8, Appendix F.5, Theorem 5, (F.14)–(F.20)] uses two site planes, even time extent, antiperiodic time, arbitrary spatial spin structure, fixed spacing and volume, zero Yukawa coupling and zero theta. The collar fraction is fixed in $(0,1/2)$. The short transports are defined with $C\epsilon<1/8$, and the homotopy uses $C_{\rm box}\epsilon<1/8$, $C_{\rm vol}\epsilon<1/2$ for the projection and volume normalizations. The real reflection-invariant Wilson–Higgs measure with site cutoff and nonnegative inversion-symmetric plaquette factors splits at fixed plane data. Only this bosonic measure uses the Higgs field.

In [8, F.5.1–2, (F.27)] the continuum operator is $P_A=\nabla_t+i\sigma_j\nabla_j$ in $(\mathbf{10}\oplus\overline{\mathbf5})^{\oplus3}$. The determinant-line sources retain zero modes, with projected smooth interior smearings, continuous half coefficients and the profile limits of Lemma 19. Reflection conjugates coefficients, reverses order and sends $q,\bar q$ to $-\bar q_L,-q_L$ in normal variables on reflected profiles, retaining the antiperiodic minus at the second plane. Scalarization uses the ordinary zeta–Quillen metric and a parallel Bismut–Freed trivialization with positive twelfth-power orientation on the weak doublets and positive singlet factors at the references. The resulting unnormalized positivity needs no Weyl or boundary inverse and leaves strict vacuum positivity separate. This collar construction gives no identification with (9) or the projected site algebra.

Liu [9, §§2, 7, 8] compares the standard massless overlap determinant (Wilson mass parameter one, Craig measure) with a continuum parallel-frame determinant on prescribed smooth fields in a periodic frame of the trivial $SU(5)$ bundle, with at least one antiperiodic direction on the fixed torus. As the spacing tends to zero, Theorems 1, 6 and 8(a) assume a bounded continuum Dirac inverse and respectively the stated Fourier tail control with a $\mathcal W_0$ bound, a $\mathcal W_3$ bound and a $\mathcal W_1$ bound. The spatial pullback in (2.2) aligns chiralities at corresponding phase references. The collar modulus statement in Theorem 8(b) concerns the quadratic coefficient on fixed finite Fourier support. A Wilson gap supplies no continuum inverse bound. These comparisons do not integrate (10).

## 8. Scope for a common action {#sec-ou-strict-scope}

Equations (17) and (35) rule out this reconstruction of the light sector on the fixed thermal box. They leave open smaller images missing the common element, restricted readouts, other products, other spins and volumes, and the continuum theory. The localized mixed moment gives no sign or nonvanishing assertion for the integrated fermion vacuum. No zero-temperature or thermodynamic limit has been taken. The common trace stiffness in (5) is a prescription. The proof does not select an action, a cutoff, an absolute scale or a vacuum.

As in [1, §7] and [10], RH is supplied at its critical-line scope $\rho=1/2+i\gamma_\rho$ for nontrivial zeros. Counting with analytic multiplicity, isolation and estimates in explicit formulas need separate input. No use of RH, an arithmetic clock or a new kernel assertion enters this proof. The distinction between a projection and what survives its relations is concrete here in (17). It supplies no identification of the Euclidean weight with a fundamental common action.

Under the single-master-connection requirement without post hoc fitting, all four requirements remain **4/4 MODEL, 0/4 first principles** [1, §7].

1. Derive the gauge couplings, absolute mass unit, Higgs potential and mass and $v/M_P\sim10^{-17}$ from the same action, including continuum matching, heavy thresholds, higher loops and Planck-scale gravity.
2. Select exactly three interacting chiral generations, control mirror decoupling and construct a strictly local gauge-invariant four-dimensional measure with a doubler-free continuum limit.
3. In the same vacuum derive transferable Yukawa matrices, CKM and PMNS mixing, CP laws and the neutrino mass operator with heavy-sector feedback. Decide whether the ultraviolet coefficients of dimension-six terms such as $qqq\ell/M_P^2$ vanish to all orders and predict the proton lifetime.
4. Obtain Lorentzian diffeomorphism-covariant four-dimensional propagation of massless helicities $\pm2$ and Newton normalization from deficits and common-clock loads. Derive positive $\Lambda_{\rm cos}\ell_P^2\sim10^{-122}$ with control of the electroweak potential and cutoff sensitivity, without assuming the cosmic horizon.

## 9. Sources and locators {#sec-ou-strict-references}

1. *Omega Unification*, [Reflection obstructions for five-step Weyl fields on closed half-lattices](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-native-weyl-reflection-obstruction.md), §§1–2, Lemma 1, (17), (23)–(25), §5 and §§6–7.
2. Ibid., [H.4.1–2, H.4.5–6](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-h16-common-sources.md), (2)–(3), the free symbol, null insertions and the volume cocycles.
3. Ibid., [A weak Higgs doublet and the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-native-higgs-weyl-line.md), theorem part 2 and proof §§4–6.
4. Ibid., [Exponential locality of the Higgs measure current on the five-step Weyl determinant line](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-native-higgs-current-locality.md), §§1–7, (6), (10)–(12), (18).
5. Ibid., [A reflection-positive gauge–Higgs measure with a uniform five-step Wilson gap](https://github.com/the-omega-institute/trureturing-books/blob/60bbcc05ed46ebab7e841f44b9d9670564e59829/books/omega-unification/en/appendix-h-native-higgs-positive-weight.md), Theorem 1, §§2.1–2.6.
6. Kikukawa and Usui, [Reflection Positivity of Free Overlap Fermions](https://arxiv.org/abs/1005.3751), §§II–V.
7. Lu and Shao, [On reflection positivity of lattice chiral fermions](https://arxiv.org/html/2611.20084v1), §§2, 3.2.
8. Hsu, [The Standard Model on a finite bosonic lattice with continuum Weyl fermions](https://arxiv.org/html/2610.29019v2), §1 and Appendix F.5, especially F.5.1 and Theorem 5.
9. Liu, [Matching lattice and continuum chiral determinants at finite volume](https://arxiv.org/html/2611.16544v1), §§2, 7, 8.
10. *Omega Unification*, [§15.1, opening statement of scope](https://github.com/the-omega-institute/trureturing-books/blob/0d97fd43ad1b1c1456cd8c820d0a4c759599349f/books/omega-unification/en/ch15-unified-verdict-and-open-roadmap.md#L1-L27).
