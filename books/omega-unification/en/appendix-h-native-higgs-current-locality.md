# Exponential locality of the Higgs measure current on the five-step Weyl determinant line {#sec-ou-apph-native-higgs-current-locality}

In the four-spin kernel of [Appendix H.3.2](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl), the fifth step closes the ordered path of the first four. Does the relative volume defined by a nowhere-zero weak Higgs doublet give a local measure current? Yes. Suppose the gap stays uniformly positive along the Higgs alignment path and each transported unit column stays a fixed distance from the antipode of the column at the receiving site. Then single-link and single-site current coefficients are uniformly bounded, and all their first derivatives with respect to another link or site decay exponentially in the separation. The same constants work on every periodic four-dimensional rectangular box with sides at least five, for all common real spin boundary signs.

The essential step is to compute the connection in this particular section. The quaternionic volume at the parallel Higgs endpoint has zero connection form. After integrating the curvature along the path, we must also differentiate the change back to the original frames. The reported periodic magnetic data in Section 7 illustrate how this term can carry a nonzero response to a common phase even for a constant path. We express both terms as traces with localized insertions and use exponential weights in the periodic distance to estimate propagation in both directions between two supports.

## 1. Fields, path and theorem {#sec-ou-apph-native-higgs-current-result}

Let $X=\prod_{\mu=1}^4\mathbb Z/\ell_\mu\mathbb Z$ with $\ell_\mu\ge5$. Take $G=G_6=S(U(3)\times U(2))$ and $D=V\oplus W=\mathbb C^3\oplus\mathbb C^2$. Each positive coordinate edge $e=(x,y)$, $y=x+\hat\mu$, carries transport $U_{xy}=(A_{xy},B_{xy})\in G$ from $y$ to $x$, with the inverse on the reverse edge. Give each site a periodic column $\phi_x=r_x n_x\in W$, $r_x>0$, $\|n_x\|=1$. For $k\in G^X$ the action and the direction defect are

$$
\begin{aligned}
 U_{xy}&\mapsto k_x U_{xy} k_y^{-1},\\
 \phi_x&\mapsto W(k_x)\phi_x,\\
 \delta&=\max_{xy}\|n_x-B_{xy}n_y\|.
\end{aligned}
$$

Unitarity makes $\delta$ gauge invariant. By the parallelogram identity the minimum distance to the receiving antipode is $\sqrt{4-\delta^2}$. This compares columns with their phases, also across the periodic boundary. The fermion signs do not enter this comparison.

For $R=D^*,\Lambda^2D$ use $\mathbb C^4\otimes\ell^2(X,R)$ with counting measure. Both representations use the same arbitrary signs $\eta_\mu=\pm1$. On the second factor set

$$
\begin{aligned}
 (T_\mu f)(x)&=\eta_\mu^{\mathbf1_{x_\mu=\ell_\mu-1}} R(U_{xy})f(y),\\
 T_5&=(T_1T_2T_3T_4)^\dagger .
\end{aligned}
$$

Use coordinate representatives $0,\ldots,\ell_\mu-1$. Each step is unitary. The fifth carries all signs induced by the ordered product. Let $X_1,X_2,X_3$ be the Pauli matrices in $x,y,z$ order. With common mass $m=139/40$ the kernel is

$$
\begin{aligned}
 (\gamma_1,\gamma_2,\gamma_3,\gamma_4)
  &=(X_1\otimes I,X_2\otimes I,X_3\otimes X_1,X_3\otimes X_2),\\
 \chi&=\gamma_1\gamma_2\gamma_3\gamma_4,\\
 v_\mu&=\gamma_\mu-\frac{1-1/\sqrt5}{4}\sum_{\nu=1}^4\gamma_\nu
 \quad(\mu\le4),\\
 v_5&=-\sum_{\mu=1}^4 v_\mu,\\
 H_R^W&=\frac{61}{40}\chi\otimes I+
 \sum_{\mu=1}^5\left(\frac{\chi(v_\mu-I)}2\otimes T_\mu+\mathrm{h.c.}\right).
\end{aligned}
\tag{1}
$$

Write $H(U)$ for the direct sum of the two kernels and $\rho$ for the corresponding site action. Adjacent endpoint matrices cancel along each path, giving $H(kU)=\rho(k)H(U)\rho(k)^\dagger$. Put $\Delta(U)=\min_{\|u\|=1}\|H(U)u\|$. On $\Delta>0$ take

$$
\begin{aligned}
 P_R&=(1+\operatorname{sign} H_R^W)/2,\qquad Q_R=(1+\chi)/2,\\
 P&=\bigoplus_R P_R,\qquad Q=\bigoplus_R Q_R,\\
 \mathscr L&=\bigotimes_R
 [\det\operatorname{im} Q_R\otimes(\det\operatorname{im} P_R)^*].
\end{aligned}
\tag{2}
$$

Here $\chi$ acts trivially off spin. The determinant is the top exterior power, with $\det 0=\mathbb C$. Wedge the direct summands in the order $D^*,\Lambda^2D$, then use ordinary tensor products of lines. The two sides may have different ranks. Pull the line and the relative determinant connection $\nabla$ induced by $Q\,d,P\,d$ back along the map forgetting the Higgs field.

**The section.** We use the construction in [Sections 4 and 5 of the proof](appendix-h-native-higgs-weyl-line.md#pf-ou-apph-native-higgs-weyl-line) of [@thm-ou-apph-native-higgs-weyl-line]. With $e_2$ the second weak basis vector put

$$
\begin{aligned}
 S(z)&=\begin{pmatrix}\bar z_2&z_1\\-\bar z_1&z_2\end{pmatrix},\\
 a_x&=(I_3,S(n_x)^{-1}),\qquad F=\rho(a^{-1}),\\
 B'&=S(n_x)^\dagger B_{xy} S(n_y),\\
 z&=B'e_2,\qquad D_{xy}=\operatorname{diag}(\det B',1),\\
 U_t'(xy)&=(A_{xy},\exp(t\log S(z))D_{xy}),\quad 0\le t\le1 .
\end{aligned}
\tag{3}
$$

Take the principal logarithm on $\delta<2$. Define $H_t=H(U_t')$ and $\gamma=\min_{0\le t\le1}\Delta(U_t')$. For $\gamma>0$ write $P_t$ for its positive spectral projector, so $P=F P_1 F^\dagger$. Take the paired unit volumes $q_0,p_0$ of Section 3 in the determinants of $Q,P_0$, respectively. Transport $p_0$ along $P_t$ by Kato parallel transport to obtain $p_1$. Our section and current convention are

$$
\begin{aligned}
 \sigma&=a^{-1}\cdot(q_0\otimes p_1^\vee),\quad p_1^\vee(p_1)=1,\\
 \nabla\sigma&=i j\,\sigma .
\end{aligned}
\tag{4}
$$

The dot denotes the induced line action, $p_1^\vee$ is the complex linear dual unit and $j$ is the real measure current. Equations (1) through (4) extend the original $5^4$ definitions to general boxes as a mathematical family.

**Local variations.** A single-link direction $\alpha$ has flow $U_e\mapsto e^{sX_\alpha}U_e$ with $X_\alpha\in\mathfrak g$ of operator norm at most one on $D$. At a single site take $n_x\mapsto e^{sY_\alpha}n_x$ with $Y_\alpha\in\mathfrak{su}(2)$ and $\|Y_\alpha\|\le1$. All other variables stay fixed. Every such $Y$ satisfies $Y^\dagger Y=\|Y\|^2 I$, so $Y\mapsto Yn$ is an isometry between real spaces of dimension three, covering the full tangent space of the unit sphere, including $in$. Write $D_\alpha$ for differentiation and $j_\alpha=j(D_\alpha)$. In $D_\beta j_\alpha$ keep the generators fixed. This includes the variation of the tangent itself at coincidence, with the indicated order of derivatives. The support $S_\alpha$ consists of the two endpoints of the link or the single site. Use the minimum periodic graph distance $d(\alpha,\beta)$ between supports, minimizing the sum of the shortest cyclic coordinate distances.

::: {.theorem #thm-ou-apph-native-higgs-current-locality title="Measure current and exponential locality of the Higgs section on the five-step Weyl line" status="written-proof" proof="pf-ou-apph-native-higgs-current-locality" repository="https://github.com/the-omega-institute/trureturing-books" source="Native Higgs-section current theorem, §1" request="https://github.com/the-omega-institute/trureturing-requests/issues/2317"}

On every such box with every choice of signs, (4) defines a smooth unit section equivariant under the full site group on the open set $\mathcal D=\{\delta<2,\ \gamma>0\}$. The combined positive rank is even. In particular, on the original domain defined by

$$
\begin{aligned}
 b(u)&=4u(1+\sqrt{1-u^2/4}),\\
 \mathcal N&=\{\delta<1,\ b(\delta)<\Delta(U)\}
\end{aligned}
\tag{5}
$$

we have $\gamma\ge\Delta(U)-b(\delta)>0$. This includes $8\delta\le\Delta(U)$ with $\Delta(U)>0$. Formula (3) preserves the original path and phase on $\mathcal N$. Throughout $\mathcal D$, with $E=F^\dagger dF$ and $E_\alpha=E(D_\alpha)$,

$$
 i j_\alpha=-\operatorname{Tr}(P_1 E_\alpha)
 -\int_0^1\operatorname{Tr}\bigl(P_t[\dot P_t,D_\alpha P_t]\bigr)\,dt .
\tag{6}
$$

This current satisfies the curvature, loop and site gauge identities in Section 4. Fix margins

$$
 0\le\delta\le d_*<2,\qquad \gamma\ge g>0 .
\tag{7}
$$

Section 5 gives finite constants $C_0,C_1$, depending solely on $d_*,g$ and the fixed data of (1), such that

$$
\begin{aligned}
 |j_\alpha|&\le C_0,\\
 |D_\beta j_\alpha|&\le C_1 e^{-2\mu (d(\alpha,\beta)-8)_+},\\
 \mu&=\tfrac14\log(1+g/20).
\end{aligned}
\tag{8}
$$

Here $u_+=\max(u,0)$. Each direction can independently be a link or a site. On $\mathcal N$ one may always take $d_*=1$. Section 2 gives a common choice of positive margins for which (7) holds on a full-dimensional open set for every volume and choice of boundary signs. Section 6 also bounds the effect of finite changes far away without requiring a connecting path between the fields.

:::

::: {.proof #pf-ou-apph-native-higgs-current-locality}

The argument follows Auric and Lexa, *Omega Unification*, ["Exponential locality of the Higgs measure current on the five-step Weyl determinant line," original English text, §1 and complete proof in §§2–7](https://github.com/the-omega-institute/trureturing-books/blob/6b51b9d9003aeb6e84fd4e8c44a5deb084c101f2/books/omega-unification/en/appendix-h-native-higgs-current-locality.md).

**2. The gap and nonempty domains**

A unit column $z$ determines the unique $SU(2)$ matrix $S(z)$ with that second column. Thus $B'=S(z)D_{xy}$. Since $S(z)+S(z)^\dagger=2\operatorname{Re}z_2\,I$,

$$
 \|I-S(z)\|=\|e_2-z\|=\|n_x-B_{xy}n_y\|\le\delta .
$$

The eigenangles are $\pm\theta$, $0\le\theta<\pi$, so the principal logarithm is smooth, skew-Hermitian and traceless, including at the identity. The path stays in $G$ and runs from links fixing $e_2$ to the aligned input. The weak block has distance $2\sin((1-t)\theta/2)\le\delta$ from its final value. Only $W^*$ in $D^*$ and $V\otimes W$ in $\Lambda^2D$ change, because the weak determinant stays fixed. Conjugating entries or tensoring with a unitary preserves the norm of a difference. Each coordinate step is block multiplication composed with a fixed signed permutation, so its change has norm at most $\delta$.

The alignment $a'$ after a gauge change $k$ satisfies $a'k=h a$. Here $h_x$ has color block $V(k_x)$ and weak block $\operatorname{diag}(\det W(k_x),1)$ since the latter fixes $e_2$ and has the given determinant. Thus $D_{xy}$ transforms by the two weak endpoint matrices, and $S(z)=B'D_{xy}^{-1}$ by conjugation at $x$. The whole path (3) transforms by the same $h$, independent of $t$. This proves gauge invariance of $\gamma$. It is continuous since the least singular value is $1$-Lipschitz in operator norm and the time interval is compact.

The Pauli relations give Hermitian Clifford generators. Their product $\chi$ is a Hermitian involution anticommuting with each generator. The real coefficient matrix of the first four $v_\mu$ squares to $I-\mathbf1\mathbf1^t/5$, where $\mathbf1$ is the column of four ones. Including their negative sum gives the five-vector Gram matrix $(\delta_{\mu\nu}-1/5)_{\mu,\nu=1}^5$. Thus $v_\mu^2=4I/5$ for every step. If the forward and backward shifts in a hopping pair change by $M_+,M_-$, left multiplication by $\chi$ turns the change into

$$
 \frac{v_\mu-I}{2}\otimes M_+-\frac{v_\mu+I}{2}\otimes M_- .
$$

On each eigenspace of $v_\mu$ the absolute coefficients sum to one, giving the bound $\max(\|M_+\|,\|M_-\|)$. This also works when the two terms are weighted separately. In particular $\|H_t\|\le M=261/40$.

For $\delta<1$ change a product of two consecutive steps to its final value one factor at a time. Apply the three successive products to the same unit vector. Consecutive outputs have chord lengths at most $\delta$. In the real inner product $\operatorname{Re}\langle\cdot,\cdot\rangle$ the corresponding angles $a,b$ are each at most $\alpha_0=2\arcsin(\delta/2)$. Resolving along the middle vector and its orthogonal complement bounds the outer inner product below by $\cos a\cos b-\sin a\sin b=\cos(a+b)$. Since $2\alpha_0<\pi$, the outer chord has length at most $2\sin\alpha_0=2\delta\sqrt{1-\delta^2/4}$. Take the supremum, replace the pairs $(1,2),(3,4)$ in turn and take adjoints. The fifth step thus changes by at most $4\delta\sqrt{1-\delta^2/4}$. This proves $\|H_t-H_1\|\le b(\delta)$, giving the gap estimate after (5) by the reverse triangle inequality. If $8\delta\le\Delta(U)$ then $\delta\le261/320<1$. For $\delta>0$ we have $b(\delta)<8\delta$, and for $\delta=0$ the path is constant. This proves the simple test including equality for gapped inputs. More precisely, if $8\delta\le g_0\le\Delta(U)$ with fixed $g_0>0$, we may take $g=g_0-b(g_0/8)>0$. Indeed $g_0\le M$ and $b'(u)=4+4(1-u^2/2)/\sqrt{1-u^2/4}>0$ on $0\le u<1$.

**An open set at every volume.** At identity links the four signed translations commute. Their joint eigenvalues are $e^{ip_\mu}$ with $e^{i\ell_\mu p_\mu}=\eta_\mu$, by solving the translation eigenvalue equation along each coordinate. Set $p_5=-\sum_{\mu=1}^4p_\mu$. Expanding (1) gives $\chi$ times $61/40-\sum\cos p_\mu$ plus $\sum i\chi v_\mu\sin p_\mu$. The Gram matrix gives a scalar square. Summing over the five steps, its value is

$$
\begin{aligned}
 h(p)^2&=\left(61/40-\sum_\mu\cos p_\mu\right)^2\\
 &\quad+\sum_\mu\left(\sin p_\mu-\tfrac15\sum_\nu\sin p_\nu\right)^2 .
\end{aligned}
\tag{9}
$$

At a zero all sines would agree and all cosines would have the same modulus, nonzero since the cosine sum is nonzero. Choose $\alpha\in(-\pi/2,\pi/2)$ with this common sine. Each angle is $\alpha$ or $\pi-\alpha$ modulo $2\pi$. If $k$ angles are of the first kind, $(2k-5)\cos\alpha=61/40$ forces $k=4,5$. The angles sum to zero modulo $2\pi$. For $k=4$ we get $3\alpha+\pi=0\bmod 2\pi$, giving cosine sum $3/2$. For $k=5$ we get $5\alpha=0\bmod 2\pi$, giving $5$ or $5(\sqrt5-1)/4$, the latter by summing fifth roots of unity. None equals the required value. Hence on the entire compact four-torus of angles $c_0=\min h(p)>0$, with $h$ the nonnegative root. Each momentum block is traceless since $\gamma_1$ exchanges the eigenspaces of $\chi$ and conjugation by $\chi$ negates $i\chi v_\mu$. Thus the free positive rank is $30|X|$.

Take $0<\epsilon<\min(1/3,c_0/80)$ and require $\|U_e-I\|<\epsilon$ on each edge and $\|n_x-e_2\|<\epsilon$ at each site. Then $\delta<3\epsilon$. The dual changes by at most $\epsilon$. Restrict the tensor square to the exterior square and replace one factor at a time to obtain $2\epsilon$. Replacing the four steps in the closing path gives $8\epsilon$, so the input kernel is within $16\epsilon$ of the free kernel. Hence $\Delta-b(\delta)>c_0-40\epsilon>c_0/2$. These independent open neighborhoods satisfy (7) in all boxes with $d_*=1,\ g=c_0/2$. At any fixed positive radii they have positive measure in each finite box for product probability Haar on the links and uniform sphere probabilities at the sites. Finitely many translates or rotations of each nonempty open factor cover its compact space. This gives no volume-independent probability lower bound.

**3. Paired volumes and transport**

Let $\mathcal C$ be coordinate conjugation on spin. Exactly $\gamma_2,\gamma_4$ are imaginary. Their product is real and unitary, squares to $-I$ and anticommutes with precisely those two generators. Thus $j_s=\gamma_2\gamma_4\mathcal C$ is antiunitary, squares to $-I$ and commutes with all $\gamma_\mu,\chi,v_\mu$. Take the inner product linear in the second slot. For a unitary representation $B$ the Hermitian duality map $c_B:u\mapsto\langle u,\cdot\rangle$ is antiunitary and intertwines $B,B^*$. Hence $j_s\otimes c_B$ intertwines the corresponding kernels with equal mass and common real boundary signs. In particular their positive ranks agree.

Both the initial links of (3) and the residual site action take values in

$$
 H_2=\{(A,\operatorname{diag}((\det A)^{-1},1)): A\in U(3)\}.
$$

Set $L=(\det V)^{-1}$ and $F_0=V\oplus L$. The ordered axes of this determinant-one representation fix an invariant unit volume $\Omega$. From $D=F_0\oplus\mathbb C e_2$ we obtain

$$
 D^*\oplus\Lambda^2D=(F_0^*\oplus\mathbf1^*)\oplus
 (\Lambda^2 F_0\oplus(F_0\wedge e_2)).
$$

Identify the last term with $F_0$ by $u\wedge e_2\mapsto u$. Exchange $F_0,F_0^*$ by $c_{F_0}$ and its inverse, and conjugate the singlet in the dual basis. On $\Lambda^2 F_0$ define $j_2$ by $u\wedge j_2 v=\langle v,u\rangle\Omega$. It conjugates coefficients and sends each pair of basis vectors to the complementary pair with the orientation sign. Exchanging two pairs has positive sign, so this is an antiunitary involution. Invariance of both the inner product and the volume proves equivariance. Together the maps give a matter antiunitary involution $j_m$.

Take $J=j_s\otimes j_m$ sitewise. A scalar moved to either factor is conjugated, defining an antilinear map on the complex tensor product with $J^2=-I$. It commutes with residual site transformations, the initial coordinate shifts, their ordered product and adjoints, and the spin coefficients. The real signs and common mass ensure compatibility even when summands from different representations are exchanged. Thus this fixed $J$ preserves $P_0,Q$.

In either subspace antiunitarity and $J^2=-I$ give $u\perp Ju$, and the complement of their span is invariant under $J$. Induction gives an orthonormal basis $u_1,Ju_1,\ldots,u_l,Ju_l$. The unitary relating two paired bases commutes with $J$. Its nonreal eigenvalues come in conjugate pairs and its real eigenspaces have even dimension. Thus its determinant is one. The ordered wedges define $p_0,q_0$ uniquely, with value $1$ at rank zero. Locally one can project fixed vectors and orthonormalize in pairs, smoothly since independence persists nearby. Crucially, in any field direction each pair contributes

$$
 \langle u,du\rangle+\langle Ju,Jdu\rangle
 =2\operatorname{Re}\langle u,du\rangle=0 .
$$

Thus $p_0$ is parallel for the determinant connection. The unit $q_0$ is fixed, and every site transformation has determinant one on each reference space. Indeed positive chirality has dimension two and $\det D^*=1$, $\det\Lambda^2D=(\det D)^4=1$, the latter by counting each eigenvalue in four pairs.

Solve $\dot K_t=[\dot P_t,P_t]K_t$, $K_0=I$. The generator is skew-Hermitian, so $K_t$ is unitary. Differentiating $P_t^2=P_t$ gives $P_t\dot P_t P_t=0$ and $[[\dot P_t,P_t],P_t]=\dot P_t$. Hence $K_t^\dagger P_t K_t=P_0$ and $P_t\dot K_t P_0=0$. Thus $p_t=(\bigwedge^{\rm top} K_t|_{\operatorname{im}P_0})p_0$ is parallel in time. The positive rank stays even and so does its difference from the free rank. Near each input the gap is bounded below by a positive constant along the compact time interval. A fixed resolvent contour gives smooth projectors even at coincidences of eigenvalues of the same sign. Iterating the transport integral equation gives a bound $C^l/l!$ on term $l$ on compact neighborhoods. Each fixed derivative order costs a polynomial in $l$ and a larger $C$, giving smoothness. The difference of two solutions satisfies the integral equation with zero initial value. After $l$ iterations its supremum norm is bounded by itself times $C^l/l!$, proving uniqueness. The transformation $h$ of Section 2 respects the pairing and intertwines the two paths, hence also their transports by uniqueness. Now $a'k=h a$ gives $\sigma(kU,k\phi)=k\cdot\sigma(U,\phi)$, including stabilizers.

**4. Relative connection, gauge identity and loops**

For a local orthonormal column frame $Z$ of a projector $\Pi$, differentiating the wedge column by column gives the connection form of the determinant of the positive space $\operatorname{Tr}(Z^\dagger dZ)$. Its exterior derivative is $\operatorname{Tr}(\Pi\,d\Pi\wedge d\Pi)$. Indeed the part of $\operatorname{Tr}(dZ^\dagger\wedge dZ)$ with $\Pi=ZZ^\dagger$ inserted vanishes as the trace of a commutator, using $dZ^\dagger Z=-Z^\dagger dZ$. For the rest use $(1-\Pi)dZ=d\Pi\, Z$. Both forms change sign on the dual.

On the product of time and field space the time component in $p_t$ vanishes, and the field component vanishes at $t=0$. Since $D_\alpha$ commutes with time differentiation, the time derivative of the field component is the curvature on $(\partial_t,D_\alpha)$. Integrate and then apply $F$. By the product rule its connection form acquires $\operatorname{Tr}(P_1 E_\alpha)$, and the reference acquires $\operatorname{Tr}(Q E_\alpha)=0$ by the determinant identity of Section 3. Subtracting as in (2) proves (6). Here $D_\alpha P_t$ already includes the Higgs variations at both ends in (3). Applying the curvature formula directly to the original fields gives, for vector fields $A,B$,

$$
 i\{A j(B)-B j(A)-j([A,B])\}
 =-\operatorname{Tr}(P[A P,B P]).
\tag{10}
$$

Here $A P$ denotes the derivative along $A$. If one direction varies only the Higgs field, the right hand side vanishes, although the corresponding coefficient of (6) can be nonzero under the numerical premises of the periodic example in Section 7.

A fixed gauge transformation acts by a constant unitary on the ambient space and preserves the connection. Equivariance thus gives $k^*j=j$. For $\xi=(\xi_x)\in\mathfrak g^X$ write $\xi_x^W=dW(\xi_x)$ and let $\rho_*(\xi)$ denote the infinitesimal site action. Along $\exp(s\xi)$ the section moves by the line action. Differentiating the columns and projecting gives

$$
\begin{aligned}
 &\sum_{xy}j_{xy}(\xi_x-\operatorname{Ad}_{U_{xy}}\xi_y)
   +\sum_x j_x(\xi_x^W n_x)\\
 &\hspace{12mm}= -i\operatorname{Tr}((Q-P)\rho_*(\xi))
   =i\operatorname{Tr}(P\rho_*(\xi)).
\end{aligned}
\tag{11}
$$

Sum over positive coordinate edges. The link coefficient takes a generator acting by left multiplication and the site coefficient takes the actual tangent vector. Indeed $\dot U_{xy}=\xi_x U_{xy}-U_{xy}\xi_y$ and the radii stay fixed. A generator supported at $x$ gives the Ward identity at that site, reading only $P(x,x)$ on the right. For an infinitesimal stabilizer the left side is zero. For a field-dependent transformation $k$, the product rule along a curve adds the value of (11) at the transformed field for $\dot k k^{-1}$.

Let $c$ be a piecewise smooth path in $\mathcal D$ from $b_0$ to $k b_0$, and $P_{\rm in}=P(b_0)$. Solve the same transport equation as in Section 3 along the original projectors $P(c)$, with final value $K_c$. In (4) a parallel coefficient satisfies $\dot f=-i j(\dot c) f$. Identifying the endpoints by $k^{-1}$ gives

$$
 \exp\left(-i\int_c j\right)=
 \frac{\det(\rho(k)^{-1}|_{\operatorname{im} Q})}
 {\det(1-P_{\rm in}+P_{\rm in}\rho(k)^{-1}K_c)} .
\tag{12}
$$

Indeed $\rho(k)^{-1}K_c$ preserves the initial positive space. The denominator takes its determinant there with contribution one on the complement. The numerator is one. Taking $k=1$ covers all loops, including noncontractible ones. Along any two paths with common endpoints, transport divided by the respective exponential factor takes the initial section to the final one. This is the required integrability. This condition does not require trivial bare holonomy.

**5. Current coefficients and all first derivatives**

**Link derivatives and supports**

At points satisfying (7) we estimate derivatives on the open domain, even at equality in a margin. No restriction to tangents of a level set is needed. Put

$$
 s_*=(1-d_*^2/4)^{-1/2},\qquad c_*=8s_*^2 .
$$

The first and ordered second derivatives of a single input matrix or unit column have norm at most one. At coincidence $D_\beta D_\alpha n=Y_\alpha Y_\beta n$, with the same ordering on a link. The map $S$ is real linear in the column and $S(w)^\dagger S(w)=\|w\|^2 I$. Thus the first and second derivative bounds for $B'$ and $S(z)$ are $3,9$. The determinant $\det B'=\det B_{xy}$ depends on that link alone. The weak trace of its generator has modulus at most two, giving bounds $2,4$ for $D_{xy}$.

Write $Y=S(z)-I$ and $Z_u=(I+uY)^{-1}$. Integrating the scalar logarithmic derivative on the segment from one to each eigenvalue gives

$$
 \log S(z)=\int_0^1 Y Z_u\,du,\qquad
 \|Z_u\|\le s_* .
$$

Indeed $|1-u+ue^{i\theta}|^2=1-u(1-u)|1-e^{i\theta}|^2$ keeps the denominator uniformly away from zero. The first derivative of the integrand is $Z_u(D_\alpha Y)Z_u$. Each inverse contributes $-u Z_u(D_\beta Y)Z_u$ on further differentiation. Since $\int_0^1 2u\,du=1$, the logarithm has first derivative bound $3s_*^2$ and second derivative bound $9s_*^2+9s_*^3$.

Allow either derivative to be $\partial_t$. For $T=t\log S(z)$ the bound $\|\log S(z)\|\le\pi$ gives first and second derivative bounds $4s_*^2,18s_*^3$. For the exponential use

$$
 D_\alpha e^T=\int_0^1 e^{(1-u)T}(D_\alpha T)e^{uT}\,du .
$$

This follows by expanding the absolutely convergent power series and integrating termwise. Both exponentials are unitary. When differentiated again their weights sum to one, giving bounds $4s_*^2,18s_*^3+16s_*^4$. Multiplication by $D_{xy}$ raises these to at most $6s_*^2,54s_*^4$. Thus $c_*,c_*^2$ suffice for the entire defining link.

Each transport follows one coordinate link or the four links in the specified order, or the reverse path. The dual conjugates entries and the exterior square restricts a tensor square, so there are at most eight defining factors. The ordered product rule of order $j$ has at most $8^j$ terms for $j=1,2$, giving $(8c_*)^j$ for the transport derivative. This also bounds the operator norm for the whole step because each such family of paths permutes the endpoints. Repeated differentiation leaves the permutation and the real signs intact.

Let $N_\alpha$ be the closed four-neighborhood of $S_\alpha$ and $\Pi_{N_\alpha}$ its site projection. Multiplying any derivative of $H_t$ containing $D_\alpha$ on both sides by $\Pi_{N_\alpha}$ leaves it unchanged. The path must use the specified link or visit the specified site, so both endpoints lie in $N_\alpha$. A time derivative preserves this property. Two field derivatives on the same $H_t$ require a path meeting both supports, so this term vanishes for $d(\alpha,\beta)>4$. Wrapping can only shorten graph distance, and the radius-four ball about one site is covered by the image of a product of nine consecutive integers per axis. Thus

$$
 \operatorname{rank}\Pi_{N_\alpha}\le r=60\cdot2\cdot9^4 ,
$$

with $4(5+10)=60$ components per site. For a link direction $E_\alpha$ vanishes, and for a site direction it is supported at that site. The derivative $D_\beta E_\alpha$ can be nonzero only at the same site. A site block of $F$ contains at most two defining factors, giving derivative bounds $2,4$. Thus $\|E_\alpha\|\le2$ and $\|D_\beta E_\alpha\|\le8$.

**Exponential weights and resolvents**

P. Hernández, K. Jansen and M. Lüscher, [*Locality properties of Neuberger's lattice Dirac operator*](https://arxiv.org/abs/hep-lat/9808010) (1998, §§2.1–2.3 and Appendix B), use a positive spectral lower bound, finite range and bounded derivatives to control the polynomial expansion of the inverse square root. Here $\operatorname{sign} H_t=H_t(H_t^2)^{-1/2}$ with $g^2 I\le H_t^2\le M^2 I$, and we may enlarge the upper bound to separate the bounds strictly. We use the same locality principle and prove the periodic estimates directly by weighted resolvents. Their nearest-neighbor kernel and small plaquette condition do not supply (7).

For a real $1$-Lipschitz function $f$ on the graph let $W_f=e^{\mu f}$ act by site multiplication and set $[B]_f=W_f B W_f^{-1}$. Each hop acquires $e^{\mu(f(x)-f(y))}$ with exponent of modulus at most $4\mu$. The forward and backward coefficient estimate of Section 2 and the derivative bounds above give

$$
\begin{aligned}
 \|[H_t]_f-H_t\|&\le5(e^{4\mu}-1)=g/4,\\
 \|[D^j H_t]_f\|&\le B_j=5e^{4\mu}(8c_*)^j,\qquad j=1,2 .
\end{aligned}
\tag{13}
$$

Here $D^j$ denotes any of the ordered derivatives above, including time derivatives. Take the counterclockwise rectangle $\Gamma$ with real range $[g/2,M+g/2]$ and imaginary range $[-g/2,g/2]$. It encloses the entire positive spectrum and stays at least $g/2$ from the spectrum. Hence $R_z=(z-H_t)^{-1}$ has norm at most $2/g$. By (13) the resolvent times the perturbation has norm at most $1/2$. The geometric series and spectral projection formula give

$$
\begin{aligned}
 \|[R_z]_f\|&\le R_*=4/g,\\
 P_t&=\oint_\Gamma R_z\,\frac{dz}{2\pi i},\\
 h_*&=\frac{|\Gamma|}{2\pi}=\frac{M+g}{\pi}.
\end{aligned}
$$

The contour formula follows by integrating on each eigenspace. Near every point under consideration the contour still separates the two parts of the spectrum, so we can differentiate under the integral. Suppress the time subscript temporarily and write $H_\alpha=D_\alpha H_t$, $H_{\beta\alpha}=D_\beta D_\alpha H_t$ and $R=R_z$. The first derivative integrand is $R H_\alpha R$ and the second is

$$
 R H_{\beta\alpha}R+
 R H_\beta R H_\alpha R+
 R H_\alpha R H_\beta R .
\tag{14}
$$

This follows by differentiating the inverse and using the ordered product rule. For each term of orders zero through two replace each factor by its uniform weighted norm bound, multiply, sum and integrate with absolute contour length. The respective bounds are

$$
\begin{aligned}
 L_0&=h_*R_*,\\
 L_1&=h_*R_*^2 B_1,\\
 L_2&=h_*(R_*^2 B_2+2R_*^3 B_1^2).
\end{aligned}
\tag{15}
$$

In particular, taking $f$ to be distance from $y$ gives $\|P_t(x,y)\|\le L_0 e^{-\mu d(x,y)}$.

**Two supports in a trace**

For a product $B$ whose factors have these bounds for every $f$, let $b_B$ be the product of the bounds. For site sets $A,C$ take $f$ to be distance from $C$. Then $B=W_f^{-1}[B]_f W_f$ gives

$$
 \|\Pi_A B\Pi_C\|\le b_B e^{-\mu d(A,C)} .
$$

Here $\Pi_A,\Pi_C$ project onto the indicated sets. As soon as one insertion in a trace is flanked by $\Pi_{N_\alpha}$, cyclic permutation restricts the trace to a space of rank at most $r$. Thus the modulus is bounded by $r$ times the product of the factor bounds. If another insertion is flanked by $\Pi_{N_\beta}$, apply the last inequality to both intervening products, using distance from the respective source set on each. This works even for an empty product. This gives the factor

$$
 e^{-2\mu d(N_\alpha,N_\beta)}\le e^{-2\mu(d(\alpha,\beta)-8)_+}.
$$

If the derivatives hit the same insertion, a nonzero term requires $d(\alpha,\beta)\le4$, where the right hand side is one and the single-support estimate suffices. This argument applies termwise to the contour integrands. **It requires no uniform rank bound on derivatives of the projector itself.**

Expand (6). The frame term contains $E_\alpha$ and each commutator term contains $D_\alpha H_t$. Applying $D_\beta$ to the frame term gives contributions from $(D_\beta P_1)E_\alpha$ and $P_1 D_\beta E_\alpha$. In the integral the derivative can hit $P_t,\dot P_t,D_\alpha P_t$, giving product bounds $L_1^3,L_0L_2L_1,L_0L_1L_2$, respectively. Formula (14) includes both joint and separate insertions. The commutator costs a factor of two and the time interval has length one. Thus (8) holds with

$$
\begin{aligned}
 C_0&=r(2L_0+2L_0 L_1^2),\\
 C_1&=r\{2L_1+8L_0+2(L_1^3+2L_0L_1 L_2)\}.
\end{aligned}
\tag{16}
$$

Each link and each site coefficient therefore obeys the estimate under either a link or a site variation, including contact at the same link or site and across the boundary. It controls the full ordered derivatives, hence also their symmetric part. Multiplying $C_1$ by $e^{16\mu}$ allows the decay to be written as $e^{-2\mu d(\alpha,\beta)}$. This proves the theorem.

**6. Distant changes and Higgs radii**

Fix the same box, boundary signs and generators. For two fields satisfying (7), let $S$ be the union of the sites with different directions and both endpoints of every link that differs. If $S$ is empty the current coefficients coincide. Otherwise put $D_0=d(S_\alpha,S)$. Then

$$
\begin{aligned}
 |j_\alpha'-j_\alpha|&\le C_2 e^{-2\mu(D_0-8)_+},\\
 C_2&=2C_0+r\{2L_0(2M R_*)\\
 &\qquad+2L_0L_1^2(10M R_*+2)\}.
\end{aligned}
\tag{17}
$$

For $D_0\le8$ use (8). At greater separations $E_\alpha,D_\alpha H_t$ are unchanged because a path meeting $S_\alpha$ cannot meet $S$. The differences $H_t'-H_t,\dot H_t'-\dot H_t$ are supported in the four-neighborhood of $S$ and have norms at most $2M,2B_1$. On the same contour telescope the products one factor at a time, writing each resolvent difference as $R'_z(H_t'-H_t)R_z$. Every term retains the insertion at $\alpha$ and gains one distant insertion. Thus the two-support estimate of Section 5 still applies, with the rank restriction needed only at $\alpha$. The frame term has one resolvent and each product in the integral has five. Replacing one adds a factor $2M R_*$ to the product bound. Replacing $\dot H_t$ costs a factor of two. This proves (17) without a gap requirement on any interpolation between the two fields.

In radius and direction coordinates the section and current are pulled back from the unit columns, and the radial components vanish. For a fixed unit variation $u$ of the original column viewed as a real vector, write $n=\phi/r$. Then

$$
 dn[u]=(u-n\operatorname{Re}\langle n,u\rangle)/r .
$$

The first derivative has norm at most $1/r$. The numerator is a real orthogonal projection applied to $u$. Its derivative has norm at most $2/r$, and $|dr[u]|\le1$, so the second derivative has norm at most $3/r^2$. Set $w_\alpha$ to one for a link and $1/r_x$ for an original column. The generator realizing $dn[u]$ is $S(dn[u])S(n)^\dagger$, obtained by differentiating $S(n)$ and lying in $\mathfrak{su}(2)$. Its derivative in another original unit direction has norm at most $4/r_x^2$ at the same site and vanishes at other sites. By linearity and the product rule the original variables have coefficient bound $C_0 w_\alpha$ and derivative bound

$$
 (C_1+4C_0)w_\alpha w_\beta e^{-2\mu(d(\alpha,\beta)-8)_+}.
$$

Thus one may impose $r_x\ge r_{\min}>0$ for uniform bounds in the original coordinates. Unit columns need no radius margin.

**7. Common phase and domain boundaries**

The constant central element $Z(t)=(t^{-2}I_3,t^3 I_2)$, $|t|=1$, fixes all links. Conversely both blocks of a central element are scalars $a,b$ with $a^3b^2=1$, so take $t=ab$. Write its line action as $t^{q(U)}$. Within each central weight space the positive rank is a continuous integer on gapped paths. Alignment preserves the weight spaces, so we may compute the exponent at $P_0$. On $V^*,W^*,\Lambda^2V,V\otimes W,\det W$ the weights are $2,-3,-4,1,6$, respectively. Let $r_B$ denote the positive rank for coefficient representation $B$ at the parallel endpoint, distinct from the site radius $r_x$. By the conjugation of Section 3 and the wedge pairing $\Lambda^2V\simeq(V\otimes L)^*$, the exponent on the positive determinant is

$$
\begin{aligned}
 &2r_V-3(r_L+r_{\mathbf1})-4r_{V\otimes L}\\
 &\quad+r_{V\otimes L}+r_V+6r_L=-3\kappa,\\
 &\kappa=r_{\mathbf1}+r_{V\otimes L}-r_L-r_V .
\end{aligned}
$$

Hence $q(U)=3\kappa$. For any $z=t^3$, equivariance and (4) give

$$
 \sigma(U,z\phi)=z^\kappa\sigma(U,\phi),\qquad
 \sum_x j_x(i n_x)=\kappa .
\tag{18}
$$

The projector is fixed along this phase rotation, so the connection there is ordinary differentiation. The three roots give the same answer. Independence of the common phase is equivalent to $\kappa=0$. This does not decide dependence on arbitrary direction changes. For fixed $z$ the current is invariant under pullback. If the common phase varies with the fields, write $z=e^{i\theta}$ locally. The pulled-back current gains $\kappa\,d\theta$ since $\kappa$ is locally constant. No such rephasing was used in (8).

**A periodic magnetic test.** The next examples use the [periodic inertia data of Appendix H.3.2](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-weyl) and their [computational sources](appendix-h-h16-euclidean-regulator.md#sec-ou-apph-h16-sources) as numerical premises (`NUM`) solely on $5^4$ with periodic spin. Put $\zeta=e^{2\pi i/5}$. On axis $i$ use diagonal entries $1,\zeta^{d_i x_1},1,\zeta^{d_i x_3}$ in the four directions, with $\sum_i d_i=0$. For magnetic charge $k$ nonzero modulo five, Fourier decomposition in directions $2,4$ gives $25$ blocks. Since $k$ is invertible modulo five, translations in $x_1,x_3$ absorb the offsets and give the cited 100-dimensional blocks including the ordered fifth step. Let $n_+$ count the positive eigenvalues in one block with multiplicity. For $k=1,2,3,4$ the reported $50-n_+$ values are $2,1,1,2$, with matching counts at cuts $\pm1/100$. On this input the charged blocks are gapped. For each such weight the full-box rank difference is $I(k)=\operatorname{rank}Q_k-\operatorname{rank}P_k=25(50-n_+)$ since each block has positive chirality dimension $50$. Together with the neutral block of (9) this gives $I(0)=0,I(\pm1)=50,I(\pm2)=25$, with arguments reduced modulo five. The dual negates the weights and the exterior square adds them in pairs, so

$$
\begin{aligned}
 q&=(-2,-2,-2,3,3)\cdot C,\\
 C_i&=-I(-d_i)+\sum_{j\ne i}I(d_i+d_j).
\end{aligned}
$$

For $d=(1,1,1,-3,0)$ we get $C=(75,75,75,75,175)$ and $q=300$. Taking $n_x=e_2$ gives $\delta=0$. The integral in (6) vanishes, leaving the frame term alone to give $\kappa=100$. As all radii shrink to zero, common phases with different hundredth powers give distinct limits in the same fiber. By (18) some site has a nonzero phase coefficient, so the coefficient there in the original unit direction $i n_x$ grows as $1/r_x$. For $d=(1,1,-2,1,-1)$ we get $C=(50,50,150,50,-25)$ and $q=-425$. Now $Z(e^{2\pi i/3})$ fixes every doublet and acts nontrivially on the line, precluding any equivariant unit at that field. These numbers are not assigned to twisted spin or other volumes. The [sign averaging argument in the original construction](appendix-h-native-higgs-weyl-line.md#pf-ou-apph-native-higgs-weyl-line) treats other spin structures separately on the same $5^4$ box.

When $\delta<1$ and $b(\delta)=\Delta(U)$ the estimate from (5) gives only zero as a lower bound. One can still test $\gamma$ directly. The logarithm in (3) includes $\delta=1$. At $\delta=2$ some link gives $-I$, where the principal logarithm fails. At $\gamma=0$ the required gapped path breaks down, and at $\Delta=0$ the input itself fails the gap condition. A zero column has no normalized direction. As $g\downarrow0$ the rate in (8) tends to zero. As $d_*\uparrow2$ the derivative estimates of Section 5 lose uniformity. These bounds decide neither extension to the limit nor failure of locality there.

:::

## 8. Relation to earlier measure currents {#sec-ou-apph-native-higgs-current-scope}

In [§7.2.2 of *Omega Unification*](ch07-s02-lattice-weyl-and-taste-matching.md#ou-higgs-frame-wilson-section), Auric and Lexa use the positive determinant of the standard four-direction Wilson kernel at mass $-1$ with matter $D\oplus(\Lambda^2D)^*$. For an input gap bound $g_{\rm in}>0$ with $4\delta<g_{\rm in}$, the gap stays at least $g_{\rm in}-4\delta$ as the paired volume is transported from the parallel endpoint. At fixed Higgs directions the calculation of Sections 3 and 4 applies. The paired volume has zero connection form and the Kato frame has zero time component. Thus the positive determinant has link connection form $\int_0^1\operatorname{Tr}(P_t[\dot P_t,D_\alpha P_t])\,dt$, with $P_t$ here the four-direction projector. The same section uses the common-phase character to test descent to links alone when the directions come from a simple lowest Laplacian eigenline.

Chapter 7 illustrates the roles of two localized insertions in [transport between thresholds](https://github.com/the-omega-institute/trureturing-books/blob/82305ee98cea13b6682a831fb6445072b67ebacf/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L155-L161) and of frame derivatives in the [local color frame](https://github.com/the-omega-institute/trureturing-books/blob/82305ee98cea13b6682a831fb6445072b67ebacf/books/omega-unification/en/ch07-s02-lattice-weyl-and-taste-matching.md#L364-L370). For the relative dual orientation of the five-step kernel we apply both operations to independently supplied Higgs columns and links, obtaining (6) through (8) for the specified section itself. Choosing an eigenvector from the links would require separate control of its spatial dependence.

Which local weights supply the margins in (7)? For the gauge–Higgs measure of [@thm-ou-apph-native-higgs-positive-weight], the plaquette cutoff and the cutoff $d$ on unit-column mismatch give $d_*=d$ and $g=g_0-b(d)>0$ on the entire support, including attainable cutoff points. See [the gap estimates and their use in the current bounds](appendix-h-native-higgs-positive-weight.md#pf-ou-apph-native-higgs-positive-weight), (13)–(14) and (25).

This is a written finite-matrix proof. It bounds local coefficients without assuming a uniform bound on the full extensive form. Exponential decay does not imply strict finite range. We take no infinite-volume or Lorentzian continuum limit. A Wilson gap allows zero modes of the massless Weyl map, which still require source insertions. Support of Gauss-projected states, the trace of the two-spin mirror wall and a physical measure weight are distinct objects. For [Question 2 in Chapter 7](ch07-chiral-three-generations.md#prob-ou-ch07-chiral-selection) a common action must still select the Higgs field, field domain, vacuum, cutoff and three generations, establish mirror decoupling and yield a local interacting chiral continuum theory. The frozen classical Riemann hypothesis retains its arithmetic scope and enters none of the arguments here. The [four-question balance](ch15-unified-verdict-and-open-roadmap.md#sec-ch15) remains **4/4 MODEL, 0/4 first principles**. The first-principles requirements for gauge and electroweak scales, flavor and proton stability, and gravity and dark energy also remain in force.
